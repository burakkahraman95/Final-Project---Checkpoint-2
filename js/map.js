// ── Map Page ───────────────────────────────────────────────
const countryCache = {};
let countryChart = null;

// ── Leaflet Map Init ───────────────────────────────────────
const map = L.map('map', {
  center: [10, 20],
  zoom: 2,
  minZoom: 2,
  worldCopyJump: true,
});

L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
  attribution: '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
  maxZoom: 10,
}).addTo(map);

// ── Group coffees by country ───────────────────────────────
const byCountry = {};
coffees.forEach(c => {
  if (!byCountry[c.country]) byCountry[c.country] = [];
  byCountry[c.country].push(c);
});

// Custom coffee marker icon
function makeCoffeeIcon(count) {
  return L.divIcon({
    className: '',
    html: `<div style="
      background: #4a2200;
      color: #f0dfc0;
      border-radius: 50%;
      width: 36px;
      height: 36px;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 0.75rem;
      font-weight: 700;
      box-shadow: 0 2px 8px rgba(0,0,0,0.35);
      border: 2px solid #d4a76a;
      font-family: Inter, sans-serif;
    ">${count > 1 ? count : '☕'}</div>`,
    iconSize: [36, 36],
    iconAnchor: [18, 18],
    popupAnchor: [0, -20],
  });
}

// Add markers for each country
Object.entries(byCountry).forEach(([country, cList]) => {
  const first = cList[0];
  const avgScore = cList.reduce((s, c) => s + c.totalScore, 0) / cList.length;
  const marker = L.marker([first.lat, first.lng], { icon: makeCoffeeIcon(cList.length) });

  const coffeeRows = cList
    .sort((a,b) => b.totalScore - a.totalScore)
    .map(c => `<div class="map-popup-score">• ${c.name} — <strong>${c.totalScore.toFixed(2)}</strong></div>`)
    .join('');

  marker.bindPopup(`
    <div style="min-width:200px;">
      <div class="map-popup-title">${getFlag(country)} ${country}</div>
      <div style="font-size:0.78rem;color:#8b4513;margin-bottom:0.4rem;">
        ${cList.length} coffee${cList.length>1?'s':''} · Avg score: ${avgScore.toFixed(2)}
      </div>
      ${coffeeRows}
    </div>
  `);

  marker.on('click', () => showCountryDetail(country, cList));
  marker.addTo(map);
});

// ── Country detail panel ───────────────────────────────────
function showCountryDetail(country, cList) {
  const box = document.getElementById('country-detail-box');
  const content = document.getElementById('country-detail-content');
  document.getElementById('country-detail-title').textContent =
    `${getFlag(country)} ${country} — ${cList.length} Specialty Coffee${cList.length>1?'s':''}`;

  const sorted = [...cList].sort((a,b) => b.totalScore - a.totalScore);
  content.innerHTML = `
    <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(240px,1fr));gap:1rem;margin-bottom:1rem;">
      ${sorted.map(c => `
        <div style="background:var(--cream);border-radius:8px;padding:1rem;border:1px solid var(--brown-100);">
          <div style="font-family:'Playfair Display',serif;font-size:1rem;font-weight:600;color:var(--brown-900);margin-bottom:0.25rem;">${c.name}</div>
          <div style="font-size:0.78rem;color:var(--warm-gray);margin-bottom:0.4rem;">${c.region} · ${c.processingMethod} · ${c.variety}</div>
          <div style="font-size:1.25rem;font-weight:700;color:var(--brown-700);font-family:'Playfair Display',serif;">${c.totalScore.toFixed(2)}</div>
          <div style="margin-top:0.4rem;display:flex;flex-wrap:wrap;gap:0.25rem;">
            ${c.flavorNotes.map(f => `<span class="card-flavor-chip">${f}</span>`).join('')}
          </div>
        </div>
      `).join('')}
    </div>
    <div id="country-api-info" class="modal-country-info">Loading country info from REST Countries API…</div>
  `;
  box.style.display = 'block';
  box.scrollIntoView({ behavior: 'smooth', block: 'nearest' });

  fetchCountryInfo(country).then(info => {
    const el = document.getElementById('country-api-info');
    if (!el) return;
    if (info) {
      el.innerHTML = `<strong>${info.flag} ${info.name}</strong> — ${info.region}, ${info.subregion}<br>Capital: ${info.capital} · Population: ${info.population.toLocaleString()} · Currency: ${info.currency}`;
    } else {
      el.textContent = 'Country info unavailable.';
    }
  });
}

// ── REST Countries API ─────────────────────────────────────
async function fetchCountryInfo(name) {
  if (countryCache[name] !== undefined) return countryCache[name];
  try {
    const query = name === 'USA' ? 'united states' : name === 'Réunion' ? 'reunion' : name;
    const res = await fetch(`https://restcountries.com/v3.1/name/${encodeURIComponent(query)}?fields=name,capital,region,subregion,population,currencies,flags`);
    if (!res.ok) throw new Error();
    const data = await res.json();
    const c = data[0];
    const currency = c.currencies ? Object.values(c.currencies).map(x => `${x.name} (${x.symbol||'?'})`).join(', ') : 'N/A';
    const result = {
      name: c.name.common,
      capital: c.capital?.[0] || 'N/A',
      region: c.region,
      subregion: c.subregion || '',
      population: c.population,
      currency,
      flag: c.flags?.emoji || ''
    };
    countryCache[name] = result;
    return result;
  } catch {
    countryCache[name] = null;
    return null;
  }
}

// ── Country grid (sidebar list) ────────────────────────────
async function buildCountryGrid() {
  const statusEl = document.getElementById('api-status');
  const gridEl   = document.getElementById('country-grid');

  const uniqueCountries = Object.keys(byCountry).sort();
  let loaded = 0;
  let failed = 0;

  gridEl.innerHTML = '';

  await Promise.allSettled(uniqueCountries.map(async country => {
    const cList  = byCountry[country];
    const info   = await fetchCountryInfo(country);
    const chip   = document.createElement('div');
    chip.className = 'country-chip';
    chip.innerHTML = `
      <span class="chip-flag">${getFlag(country)}</span>
      <span class="chip-name">${country}</span>
      <span class="chip-count">${cList.length} coffee${cList.length>1?'s':''}</span>
    `;
    chip.style.cursor = 'pointer';
    chip.title = info ? `${info.name} — ${info.region} · Pop. ${info.population.toLocaleString()}` : country;
    chip.addEventListener('click', () => {
      const first = cList[0];
      map.setView([first.lat, first.lng], 5, { animate: true });
      showCountryDetail(country, cList);
    });
    gridEl.appendChild(chip);
    if (info) loaded++; else failed++;
  }));

  statusEl.className = failed === uniqueCountries.length ? 'api-status error' : 'api-status success';
  statusEl.textContent = failed === uniqueCountries.length
    ? '❌ REST Countries API unavailable — offline mode'
    : `✅ REST Countries API — ${loaded} of ${uniqueCountries.length} countries loaded`;
}

// ── Country avg score bar chart ────────────────────────────
function buildCountryChart() {
  const sorted = Object.entries(byCountry)
    .map(([country, cList]) => ({
      country,
      avg: cList.reduce((s,c) => s + c.totalScore, 0) / cList.length,
      count: cList.length
    }))
    .sort((a,b) => b.avg - a.avg);

  const ctx = document.getElementById('country-chart').getContext('2d');
  countryChart = new Chart(ctx, {
    type: 'bar',
    data: {
      labels: sorted.map(r => `${getFlag(r.country)} ${r.country}`),
      datasets: [{
        label: 'Average CQI Score',
        data: sorted.map(r => +r.avg.toFixed(2)),
        backgroundColor: sorted.map((r,i) =>
          i === 0 ? '#3d7a4a' : '#a0522d'
        ),
        borderRadius: 5,
        borderSkipped: false,
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { display: false },
        tooltip: {
          callbacks: {
            label: ctx => ` Avg: ${ctx.raw} (${sorted[ctx.dataIndex].count} coffee${sorted[ctx.dataIndex].count>1?'s':''})`,
          }
        }
      },
      scales: {
        y: {
          min: 86,
          max: 94,
          grid: { color: '#f0dfc0' },
          ticks: { font: { family: 'Inter', size: 11 } }
        },
        x: {
          grid: { display: false },
          ticks: { font: { family: 'Inter', size: 11 } }
        }
      }
    }
  });
}

buildCountryChart();
buildCountryGrid();
