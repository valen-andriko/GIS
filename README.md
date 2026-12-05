# GreenGIS

GreenGIS is a web map that shows **where trees should be planted first in Kota Bandung**. It ranks the kecamatan by planting priority, using three criteria (air pollution, built-up area, population density) combined with an AHP-weighted overlay, and only scores places that still have open land to plant on. Of the 30 kecamatan, 27 get a rank; the other 3 have too little open land and are shown as "not ranked".

It is a first screening tool, not a final planting plan. Choosing real sites needs **a field survey**.

Live app: https://live-green-gis.vercel.app

## What the app does

- Colours every kecamatan by planting priority (5 classes) and lists the top priority areas.
- A **Kecamatan | Cells** switch shows either the 30 kecamatan or the 180 hexagon cells behind them; click a cell to see its own values and score calculation.
- Search for a kecamatan; click one to see its rank, values and how its score was calculated.
- Switch the map layer: final score, PM2.5, built-up area, population density.
- Change the three weights with sliders; the ranking updates immediately in the browser.
- Download the ranking as a CSV file (it repeats the weights and threshold on every row).
- English and Indonesian, a short guided tour, and an "About" window with method, data and limitations.

## How the score works (short version)

1. The city is covered by about 1 km² hexagons. Each hexagon gets three values: PM2.5, built-up share, and population density of its kecamatan. It also gets the amount of **plantable land** (grassland, cropland, bare land) in hectares.
2. Hexagons with less than **1 ha** of plantable land are not scored. The 1 ha cutoff is our assumption.
3. Each criterion is rescaled to 0-1 (lowest scored cell = 0, highest = 1) and combined with the weights: built-up 0.637, population 0.258, PM2.5 0.105 (from an AHP pairwise comparison, consistency ratio 0.033; the app uses the rounded 64/26/10).
4. A kecamatan's score is the average of its scored hexagons. A kecamatan with no scored hexagon is shown in grey and is not ranked.

The full workflow, including every QGIS step, is in [docs/METHOD.md](docs/METHOD.md).

## Data sources

| Criterion | Dataset | Year | Resolution |
| --- | --- | --- | --- |
| PM2.5 | GHAP (GlobalHighAirPollutants), dataset GlobalHighPM2.5, annual mean. Wei et al. (2023), [Nature Communications 14, 8349](https://doi.org/10.1038/s41467-023-43862-3) | 2022 | 1 km |
| Built-up area and plantable land | [ESA WorldCover v200](https://esa-worldcover.org) land cover. Built-up = class 50. Plantable = grassland (30), cropland (40), bare/sparse vegetation (60) | 2021 | 10 m |
| Population density | [Jumlah Kepadatan Penduduk di Kota Bandung](https://opendata.bandung.go.id/dataset/jumlah-kepadatan-penduduk-di-kota-bandung), Open Data Kota Bandung, produced by Dinas Kependudukan dan Pencatatan Sipil (people/km² per kecamatan) | 2025 | kecamatan |
| Kecamatan boundaries | [tryfatur/geojson-bandung](https://github.com/tryfatur/geojson-bandung) | - | 30 polygons |

## Tech stack

React 19, Vite, Tailwind CSS 4, Leaflet/react-leaflet, Supabase (PostgreSQL with PostGIS). The cells are stored in Supabase and fetched through one function (`get_grid_hex`); scoring, ranking and CSV export run in the browser.

## Run it locally

You need Node.js (a current LTS version) and a free Supabase project.

1. **Create the database.** In Supabase, enable the `postgis` extension (Database > Extensions). Then open the SQL editor and run, in this order:
   1. `scripts/seed_hex.sql` creates the table `grid_cells_hex` and loads the 180 hexagons.
   2. `scripts/schema_hex.sql` turns on read-only public access and creates `get_grid_hex()`.
2. **Add your keys.** Copy `.env.example` to `.env` and fill in the project URL and the publishable key (Project Settings > API).
3. **Start the app.**

   ```
   npm install
   npm run dev
   ```

   Other scripts: `npm run build` (production build in `dist/`), `npm run preview`, `npm run lint`.

Supabase free projects pause after a week without activity. If the map stays on "Loading", open the Supabase dashboard and restore the project.

## Deploy

The live app runs on Vercel, deployed from a fork of this repository. To deploy your own copy, import the repository in Vercel and add the same two variables as in `.env` (`VITE_SUPABASE_URL`, `VITE_SUPABASE_PUBLISHABLE_KEY`). Build command: `npm run build`. Output directory: `dist`.

## Rebuild the data from scratch

`docs/METHOD.md` lists the QGIS steps that produce the hexagon layer. The last step turns the exported layer into the SQL seed:

```
python scripts/make_seed_hex.py hex_final.geojson scripts/seed_hex.sql
```

The script only needs the Python standard library. `scripts/archive/` keeps the first version of the project, which used a 1 km square grid, for reference only.

## Project structure

```
src/
  App.jsx               page layout and state (weights, layer, selection)
  components/           map, search box, info card, legend, layer panel, calculation box, tour, about window
  utils/score.js        weights, 1 ha threshold, normalisation and score
  utils/areas.js        groups cells by kecamatan and ranks them
  utils/exportCsv.js    CSV export
  i18n/                 English and Indonesian texts
public/data/            kecamatan boundaries (GeoJSON)
scripts/                SQL schema and seed, seed generator
docs/METHOD.md         data processing and scoring workflow
```

## Limitations

- Ranked kecamatan have between 1 and 10 scored cells (7 of the 27 have only one), so a single cell can move an average. Read the top ranks as a priority group, not an exact order.
- The ranking depends on the 1 ha cutoff, the weights (our own AHP judgement) and the grid shape.
- Population density is one value per kecamatan, not per cell.
- PM2.5 is a satellite estimate (1 km), not checked against ground sensors. Data years differ (2021 to 2025).
- Plantable land is the total area of suitable land classes in a cell, not one contiguous plot.
- The ranking is based on satellite and statistical data only and has not been checked in the field.
