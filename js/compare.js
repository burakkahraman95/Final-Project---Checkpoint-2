// ── Compare Page ───────────────────────────────────────────
let radarChart = null;
let barChart   = null;
const countryCache = {};

function populateSelects() {
  const selA = document.getElementById('coffee-a');
  const selB = document.getElementById('coffee-b');
  coffees.forEach((c, i) => {
    const makeOpt = () => {
      const o = document.createElement('option');
      o.value = c.id;
      o.textContent = `${getFlag(c.country)} ${c.name} (${c.country})`;
      return o;
    };
    selA.appendChild(makeOpt());
    selB.appendChild(makeOpt());
  });
  // Default: show first and last
  selA.value = coffees[0].id;
  selB.value = coffees[coffees.length - 1].id;

  selA.addEventListener('change', updateCompare);
  selB.addEventListener('change', updateCompare);

  updateCompare();
}

function getCoffee(id) {
  return coffees.find(c => c.id === parseInt(id));
}

function updateCompare() {
  const a = getCoffee(document.getElementById('coffee-a').value);
  const b = getCoffee(document.getElementById('coffee-b').value);
  renderCards(a, b);
  renderRadar(a, b);
  renderBar(a, b);
  fetchAndRenderCountryInfo(a, b);
}

// ── Cards ──────────────────────────────────────────────────
function renderCards(a, b) {
  const winner = a.totalScore > b.totalScore ? 'a' : b.totalScore > a.totalScore ? 'b' : null;
  document.getElementById('compare-cards').innerHTML = `
    ${makeCard(a, winner === 'a')}
    ${makeCard(b, winner === 'b')}
  `;
}

function makeCard(coffee, isWinner) {
  const attrs = [
    { label: 'CQI Score', val: coffee.totalScore.toFixed(2) },
    { label: 'Aroma',     val: coffee.aroma.toFixed(2) },
    { label: 'Flavor',    val: coffee.flavor.toFixed(2) },
    { label: 'Aftertaste',val: coffee.aftertaste.toFixed(2) },
    { label: 'Acidity',   val: coffee.acidity.toFixed(2) },
    { label: 'Body',      val: coffee.body.toFixed(2) },
    { label: 'Balance',   val: coffee.balance.toFixed(2) },
    { label: 'Process',   val: coffee.processingMethod },
    { label: 'Variety',   val: coffee.variety },
  ];
  return `
    <div class="compare-card">
      <div class="compare-card-header">
        <span class="flag">${getFlag(coffee.country)}</span>
        <div class="info">
          <div class="name">${coffee.name}${isWinner ? '<span class="winner-badge">Winner</span>' : ''}</div>
          <div class="origin">${coffee.region}, ${coffee.country}</div>
        </div>
        <div class="score">${coffee.totalScore.toFixed(2)}</div>
      </div>
      ${attrs.map(r => `
        <div class="compare-stat-row">
          <span class="compare-stat-label">${r.label}</span>
          <span class="compare-stat-val">${r.val}</span>
        </div>
      `).join('')}
      <div style="margin-top:0.75rem;display:flex;flex-wrap:wrap;gap:0.3rem;">
        ${coffee.flavorNotes.map(f => `<span class="card-flavor-chip">${f}</span>`).join('')}
      </div>
    </div>
  `;
}

// ── Radar Chart ────────────────────────────────────────────
function renderRadar(a, b) {
  if (radarChart) { radarChart.destroy(); radarChart = null; }
  const ctx = document.getElementById('compare-radar').getContext('2d');
  radarChart = new Chart(ctx, {
    type: 'radar',
    data: {
      labels: ['Aroma','Flavor','Aftertaste','Acidity','Body','Balance'],
      datasets: [
        {
          label: a.name,
          data: [a.aroma, a.flavor, a.aftertaste, a.acidity, a.body, a.balance],
          backgroundColor: 'rgba(107,53,0,0.12)',
          borderColor: '#6b3500',
          borderWidth: 2,
          pointBackgroundColor: '#6b3500',
          pointRadius: 4,
        },
        {
          label: b.name,
          data: [b.aroma, b.flavor, b.aftertaste, b.acidity, b.body, b.balance],
          backgroundColor: 'rgba(61,122,74,0.12)',
          borderColor: '#3d7a4a',
          borderWidth: 2,
          pointBackgroundColor: '#3d7a4a',
          pointRadius: 4,
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          position: 'bottom',
          labels: { font: { family: 'Inter', size: 12 } }
        }
      },
      scales: {
        r: {
          min: 7.0,
          max: 9.5,
          ticks: { stepSize: 0.5, font: { size: 10 } },
          pointLabels: { font: { family: 'Inter', size: 12 } },
          grid: { color: '#f0dfc0' }
        }
      }
    }
  });
}

// ── Bar Chart ──────────────────────────────────────────────
function renderBar(a, b) {
  if (barChart) { barChart.destroy(); barChart = null; }
  const labels = ['Aroma','Flavor','Aftertaste','Acidity','Body','Balance'];
  const dataA = [a.aroma, a.flavor, a.aftertaste, a.acidity, a.body, a.balance];
  const dataB = [b.aroma, b.flavor, b.aftertaste, b.acidity, b.body, b.balance];
  const ctx = document.getElementById('compare-bar').getContext('2d');
  barChart = new Chart(ctx, {
    type: 'bar',
    data: {
      labels,
      datasets: [
        {
          label: a.name,
          data: dataA,
          backgroundColor: 'rgba(107,53,0,0.75)',
          borderRadius: 4,
        },
        {
          label: b.name,
          data: dataB,
          backgroundColor: 'rgba(61,122,74,0.75)',
          borderRadius: 4,
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { position: 'bottom', labels: { font: { family: 'Inter', size: 12 } } }
      },
      scales: {
        y: {
          min: 7.0,
          max: 9.5,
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

// ── REST Countries API ─────────────────────────────────────
async function fetchCountryInfo(name) {
  if (countryCache[name] !== undefined) return countryCache[name];
  try {
    const query = name === 'USA' ? 'united states' : name === 'Réunion' ? 'reunion' : name;
    const res = await fetch(`https://restcountries.com/v3.1/name/${encodeURIComponent(query)}?fields=name,capital,region,subregion,population,currencies,flags`);
    if (!res.ok) throw new Error();
    const data = await res.json();
    const c = data[0];
    const currency = c.currencies ? Object.values(c.currencies).map(x => `${x.name} (${x.symbol || '?'})`).join(', ') : 'N/A';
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

async function fetchAndRenderCountryInfo(a, b) {
  const elA = document.getElementById('country-a-info');
  const elB = document.getElementById('country-b-info');
  elA.textContent = 'Loading…';
  elB.textContent = 'Loading…';

  const [infoA, infoB] = await Promise.all([
    fetchCountryInfo(a.country),
    fetchCountryInfo(b.country)
  ]);

  const format = (info, coffee) => info
    ? `<strong>${info.flag} ${info.name}</strong><br>
       Capital: ${info.capital}<br>
       Region: ${info.region} — ${info.subregion}<br>
       Population: ${info.population.toLocaleString()}<br>
       Currency: ${info.currency}<br>
       <em>Coffee origin: ${coffee.region}</em>`
    : `Country data unavailable for ${coffee.country}.`;

  elA.innerHTML = format(infoA, a);
  elB.innerHTML = format(infoB, b);
}

populateSelects();
