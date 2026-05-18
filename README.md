# Coffee World Explorer — Prototype v2

## Project Concept
A multi-page data exploration web app for coffee enthusiasts, baristas, and home brewers. Discover and compare specialty coffees from around the world using real CQI (Coffee Quality Institute) scoring data, interactive charts, a live world map, and real-time country info from the REST Countries API.

---

## HOW TO RUN

1. Unzip the folder
2. Open `index.html` in a web browser (Chrome or Firefox recommended)
3. No server or build tools required — runs entirely in the browser
4. **Note:** The REST Countries API requires an internet connection for live country data

---

## PAGES (3 Routes)

| Page | File | Description |
|------|------|-------------|
| **Explorer** | `index.html` | Main page — filter/search coffee cards, detail modal with radar chart, Top 10 leaderboard |
| **Compare** | `pages/compare.html` | Side-by-side comparison of any 2 coffees with radar + bar charts |
| **World Map** | `pages/map.html` | Interactive Leaflet.js map with coffee origin pins; country breakdown + avg score chart |

---

## FRAMEWORKS, APIs, and DATA SOURCES (4 total)

| # | Name | Type | Where Used |
|---|------|------|-----------|
| 1 | **Chart.js** | JavaScript Framework | Radar charts (flavor profile), bar charts (leaderboard, comparison, country scores) — all 3 pages |
| 2 | **Leaflet.js** | JavaScript Framework | Interactive world map with coffee-origin markers — Map page |
| 3 | **REST Countries API** | Live REST API | Real country data (capital, region, population, currency) fetched on demand — all 3 pages |
| 4 | **CQI Coffee Quality Database** | Dataset | 25 specialty coffees with cupping scores (aroma, flavor, acidity, body, balance) from Kaggle |

**Data Source:** https://www.kaggle.com/datasets/volpatto/coffee-quality-database-from-cqi  
**REST Countries API:** https://restcountries.com  

---

## USER STORIES

**User Story 1:**
> "As a coffee enthusiast, I want to explore coffee beans by country of origin so I can discover new flavors to try."

**User Story 2:**
> "As a barista, I want to compare quality scores and flavor profiles of different beans so I can recommend the best options to my customers."

**User Story 3:**
> "As a home brewer, I want to filter coffees by flavor notes so I can find beans that match my taste preferences."

---

## ACCEPTANCE CRITERIA & FEATURE STATUS

### FUNCTIONING FEATURES ✅

| Feature | Description |
|---------|-------------|
| ✅ Country filter | Dropdown filters cards to selected country |
| ✅ Processing method filter | Filter by Washed, Natural, Honey, Wet-Hulled, etc. |
| ✅ Flavor tag toggles | Multi-select flavor filters (fruity, floral, chocolate, etc.) |
| ✅ Sort options | Sort by score, country A-Z, or name A-Z |
| ✅ Coffee cards grid | Cards show flag, score badge, origin, variety, flavor chips |
| ✅ Detail modal | Click any card to see full details + radar chart (Chart.js) |
| ✅ REST Countries API (modal) | Live country data loads in modal for each coffee |
| ✅ Top 10 leaderboard | Horizontal bar chart (Chart.js) on Explorer page |
| ✅ Stats bar | Total coffees, countries, avg score, highest rated |
| ✅ Compare page | Pick any 2 coffees; see side-by-side stats + radar + bar chart |
| ✅ Winner badge | Compare page highlights the higher-scoring coffee |
| ✅ Country info (compare) | REST Countries API data fetched for both selected countries |
| ✅ Leaflet map | Interactive world map; pins sized by number of coffees per country |
| ✅ Map popups | Click a pin to see coffee list for that country |
| ✅ Country detail panel | Clicking a pin or country chip shows detailed breakdown |
| ✅ Avg score by country chart | Bar chart (Chart.js) on Map page |
| ✅ API status indicator | Shows whether REST Countries API loaded successfully |
| ✅ Responsive design | Works on desktop and mobile |

### NON-FUNCTIONING / PLANNED FEATURES ❌

| Feature | Status |
|---------|--------|
| ❌ REST Countries API — Réunion | Island territory, may not resolve correctly |
| ❌ User accounts / saved favorites | Planned for final submission (requires backend) |
| ❌ Full CQI dataset (1,339 coffees) | Currently using curated 25-coffee subset; full dataset import planned |
| ❌ Search by name | Text search not yet implemented |
| ❌ Export / share results | Planned for final submission |

---

## FILE STRUCTURE

```
coffee_world_explorer_v2/
├── index.html          ← Page 1: Explorer (main)
├── README.md
├── css/
│   └── style.css       ← Global styles
├── js/
│   ├── data.js         ← CQI dataset (25 coffees) + helpers
│   ├── main.js         ← Explorer page logic
│   ├── compare.js      ← Compare page logic
│   └── map.js          ← Map page logic
└── pages/
    ├── compare.html    ← Page 2: Compare
    └── map.html        ← Page 3: World Map
```

---

## GIT REPOSITORY

_(Paste your team's GitHub repo link here)_

---

## TEAM CONTRIBUTIONS

_(Each team member should list the files they committed directly from their account)_
