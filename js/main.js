// ── State ──────────────────────────────────────────────────
let selectedCountry = 'all';
let selectedProcess = 'all';
let selectedFlavors = [];
let sortBy = 'score';
let currentRadarChart = null;
let leaderboardChart = null;

// ── Init ───────────────────────────────────────────────────
const countries  = [...new Set(coffees.map(c => c.country))].sort();
const processes  = [...new Set(coffees.map(c => c.processingMethod))].sort();
const allFlavors = [...new Set(coffees.flatMap(c => c.flavorNotes))].sort();

function init() {
  populateStats();
  populateCountryFilter();
  populateProcessFilter();
  populateFlavorTags();
  render();
  renderLeaderboard();
}

// ── Stats ──────────────────────────────────────────────────
function populateStats() {
  document.getElementById('stat-total').textContent = coffees.length;
  document.getElementById('stat-countries').textContent = countries.length;
  const avg = coffees.reduce((s, c) => s + c.totalScore, 0) / coffees.length;
  document.getElementById('stat-avg').textContent = avg.toFixed(1);
  const best = [...coffees].sort((a,b) => b.totalScore - a.totalScore)[0];
  document.getElementById('stat-highest').textContent = best.name;
}

// ── Filters ────────────────────────────────────────────────
function populateCountryFilter() {
  const sel = document.getElementById('country-select');
  sel.innerHTML = '<option value="all">All Countries</option>';
  countries.forEach(c => {
    const opt = document.createElement('option');
    opt.value = c; opt.textContent = `${getFlag(c)} ${c}`;
    sel.appendChild(opt);
  });
  sel.addEventListener('change', () => { selectedCountry = sel.value; render(); });
}

function populateProcessFilter() {
  const sel = document.getElementById('process-select');
  sel.innerHTML = '<option value="all">All Methods</option>';
  processes.forEach(p => {
    const opt = document.createElement('option');
    opt.value = p; opt.textContent = p;
    sel.appendChild(opt);
  });
  sel.addEventListener('change', () => { selectedProcess = sel.value; render(); });
}

function populateFlavorTags() {
  const container = document.getElementById('flavor-tags');
  allFlavors.forEach(f => {
    const btn = document.createElement('button');
    btn.className = 'flavor-tag';
    btn.textContent = f;
    btn.addEventListener('click', () => {
      btn.classList.toggle('active');
      if (selectedFlavors.includes(f)) {
        selectedFlavors = selectedFlavors.filter(x => x !== f);
      } else {
        selectedFlavors.push(f);
      }
      render();
    });
    container.appendChild(btn);
  });
}

document.getElementById('sort-select').addEventListener('change', e => {
  sortBy = e.target.value;
  render();
});

// ── Render ─────────────────────────────────────────────────
function getFiltered() {
  let list = coffees.filter(c => {
    if (selectedCountry !== 'all' && c.country !== selectedCountry) return false;
    if (selectedProcess !== 'all' && c.processingMethod !== selectedProcess) return false;
    if (selectedFlavors.length > 0 && !selectedFlavors.every(f => c.flavorNotes.includes(f))) return false;
    return true;
  });
  if (sortBy === 'score')   list.sort((a,b) => b.totalScore - a.totalScore);
  if (sortBy === 'country') list.sort((a,b) => a.country.localeCompare(b.country));
  if (sortBy === 'name')    list.sort((a,b) => a.name.localeCompare(b.name));
  return list;
}

function render() {
  const list = getFiltered();
  document.getElementById('result-count').textContent = `${list.length} Coffee${list.length !== 1 ? 's' : ''} Found`;
  const grid = document.getElementById('cards-grid');
  grid.innerHTML = '';

  if (list.length === 0) {
    grid.innerHTML = '<p style="color:var(--warm-gray);grid-column:1/-1;text-align:center;padding:3rem;">No coffees match your filters.</p>';
    return;
  }

  list.forEach(coffee => {
    const card = document.createElement('div');
    card.className = 'coffee-card';
    const scoreClass = coffee.totalScore >= 91 ? 'score-high' : coffee.totalScore >= 89 ? 'score-med' : '';
    card.innerHTML = `
      <div class="card-header">
        <span class="card-flag">${getFlag(coffee.country)}</span>
        <span class="score-badge ${scoreClass}">${coffee.totalScore.toFixed(2)}</span>
      </div>
      <div class="card-name">${coffee.name}</div>
      <div class="card-origin">${coffee.region}, ${coffee.country}</div>
      <div class="card-process">${coffee.processingMethod} · ${coffee.variety}</div>
      <div class="card-flavors">
        ${coffee.flavorNotes.map(f => `<span class="card-flavor-chip">${f}</span>`).join('')}
      </div>
    `;
    card.addEventListener('click', () => openModal(coffee));
    grid.appendChild(card);
  });
}

// ── Leaderboard ────────────────────────────────────────────
function renderLeaderboard() {
  const top10 = [...coffees].sort((a,b) => b.totalScore - a.totalScore).slice(0, 10);
  const ctx = document.getElementById('leaderboard-chart').getContext('2d');
  leaderboardChart = new Chart(ctx, {
    type: 'bar',
    data: {
      labels: top10.map(c => c.name),
      datasets: [{
        label: 'CQI Score',
        data: top10.map(c => c.totalScore),
        backgroundColor: top10.map((c, i) =>
          i === 0 ? '#3d7a4a' : i < 3 ? '#6b3500' : '#a0522d'
        ),
        borderRadius: 6,
        borderSkipped: false,
      }]
    },
    options: {
      indexAxis: 'y',
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { display: false },
        tooltip: {
          callbacks: {
            label: ctx => ` Score: ${ctx.raw.toFixed(2)}`,
            afterLabel: ctx => ` ${top10[ctx.dataIndex].country}`
          }
        }
      },
      scales: {
        x: {
          min: 85,
          max: 95,
          grid: { color: '#f0dfc0' },
          ticks: { font: { family: 'Inter', size: 11 } }
        },
        y: {
          grid: { display: false },
          ticks: {
            font: { family: 'Inter', size: 11 },
            callback: (v, i) => top10[i].name.length > 22 ? top10[i].name.slice(0,22)+'…' : top10[i].name
          }
        }
      }
    }
  });
}

// ── Modal ──────────────────────────────────────────────────
const overlay = document.getElementById('modal-overlay');
document.getElementById('modal-close').addEventListener('click', closeModal);
overlay.addEventListener('click', e => { if (e.target === overlay) closeModal(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });

function openModal(coffee) {
  document.getElementById('modal-flag').textContent    = getFlag(coffee.country);
  document.getElementById('modal-name').textContent    = coffee.name;
  document.getElementById('modal-origin').textContent  = `${coffee.region}, ${coffee.country}`;
  document.getElementById('modal-score').textContent   = coffee.totalScore.toFixed(2);
  document.getElementById('modal-variety').textContent = coffee.variety;
  document.getElementById('modal-process').textContent = coffee.processingMethod;
  document.getElementById('modal-flavors').innerHTML   =
    coffee.flavorNotes.map(f => `<span class="card-flavor-chip">${f}</span>`).join('');

  // Country info
  const infoEl = document.getElementById('modal-country-info');
  infoEl.textContent = 'Loading country data from REST Countries API…';
  fetchCountryInfo(coffee.country).then(info => {
    if (info) {
      infoEl.innerHTML = `
        <strong>${info.name}</strong><br>
        Capital: ${info.capital || 'N/A'}<br>
        Region: ${info.region} · ${info.subregion}<br>
        Population: ${info.population.toLocaleString()}<br>
        Currency: ${info.currency}
      `;
    } else {
      infoEl.textContent = 'Country data unavailable.';
    }
  });

  // Radar chart
  if (currentRadarChart) { currentRadarChart.destroy(); currentRadarChart = null; }
  const ctx = document.getElementById('radar-chart').getContext('2d');
  currentRadarChart = new Chart(ctx, {
    type: 'radar',
    data: {
      labels: ['Aroma','Flavor','Aftertaste','Acidity','Body','Balance'],
      datasets: [{
        label: coffee.name,
        data: [coffee.aroma, coffee.flavor, coffee.aftertaste, coffee.acidity, coffee.body, coffee.balance],
        backgroundColor: 'rgba(107,53,0,0.15)',
        borderColor: '#6b3500',
        borderWidth: 2,
        pointBackgroundColor: '#6b3500',
        pointRadius: 4,
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: { legend: { display: false } },
      scales: {
        r: {
          min: 7.0,
          max: 9.5,
          ticks: { stepSize: 0.5, font: { size: 10 } },
          pointLabels: { font: { family: 'Inter', size: 11 } },
          grid: { color: '#f0dfc0' }
        }
      }
    }
  });

  overlay.classList.add('open');
}

function closeModal() {
  overlay.classList.remove('open');
  if (currentRadarChart) { currentRadarChart.destroy(); currentRadarChart = null; }
}

// ── REST Countries API ─────────────────────────────────────
const countryCache = {};

async function fetchCountryInfo(countryName) {
  if (countryCache[countryName]) return countryCache[countryName];
  try {
    const query = countryName === 'USA' ? 'united states' : countryName === 'Réunion' ? 'reunion' : countryName;
    const res = await fetch(`https://restcountries.com/v3.1/name/${encodeURIComponent(query)}?fields=name,capital,region,subregion,population,currencies`);
    if (!res.ok) throw new Error('not ok');
    const data = await res.json();
    const c = data[0];
    const currency = c.currencies ? Object.values(c.currencies).map(x => x.name).join(', ') : 'N/A';
    const result = {
      name: c.name.common,
      capital: c.capital ? c.capital[0] : 'N/A',
      region: c.region,
      subregion: c.subregion || '',
      population: c.population,
      currency
    };
    countryCache[countryName] = result;
    return result;
  } catch {
    countryCache[countryName] = null;
    return null;
  }
}

init();
