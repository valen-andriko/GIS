# Method: from raw data to the ranking

This file explains how the hexagon layer behind GreenGIS was made in QGIS (3.40 LTR), and how the app turns it into a score. Follow it top to bottom to reproduce the project.

## 1. Inputs

| Input | File/source | Used for |
| --- | --- | --- |
| Kecamatan boundaries (30 polygons) | `public/data/kecamatan.geojson` (from tryfatur/geojson-bandung) | study area, kecamatan names |
| Land cover | ESA WorldCover v200 (2021, 10 m), tile covering Bandung | built-up share, plantable land |
| PM2.5 | GHAP (GlobalHighAirPollutants), dataset GlobalHighPM2.5, annual mean 2022 (1 km raster). Wei et al. (2023), [Nature Communications 14, 8349](https://doi.org/10.1038/s41467-023-43862-3) | air pollution |
| Population density | Open Data Kota Bandung, "Jumlah Kepadatan Penduduk di Kota Bandung", rows for 2025 (CSV, people/km² per kecamatan) | population |

Work in a metric CRS: **EPSG:32748** (WGS 84/UTM zone 48S). Reproject the rasters and boundaries to it first.

## 2. Build the hexagon grid

1. Processing Toolbox > **Create grid**. Grid type: *Hexagon (polygon)*. Extent: the kecamatan boundary layer. Horizontal spacing: **1075 m**. CRS: EPSG:32748. This gives 336 hexagons of about 999,633 m² (roughly 1 km²) each.
2. Keep only the hexagons that touch the city (for example *Extract by location*, predicate *intersect*, against the kecamatan layer). **210** hexagons remain.
3. Add an `area_m2` field (field calculator: `$area`).

## 3. Attach the values to each hexagon

1. **Land cover:** *Zonal histogram* with the WorldCover raster, prefix `lc_`. Each hexagon gets one column per land-cover class with the number of 10 m pixels (`lc_10`, `lc_30`, `lc_40`, `lc_50`, `lc_60`, ...). `lc_0` counts the pixels without a land-cover value ("no data"); it is ignored in all calculations below.
2. **PM2.5:** *Zonal statistics* with the PM2.5 raster, statistic *mean*, prefix `pm25_` (column `pm25_mean`).
3. **Kecamatan:** make a centroid for each hexagon, then *Join attributes by nearest* with the kecamatan layer. Each hexagon takes the name of the kecamatan nearest to its centroid (column `nama_kecamatan`). A hexagon can overlap several kecamatan, so it is assigned to exactly one.
4. **Population:** keep only the rows with `tahun = 2025` in the density table, then join it to the hexagons by kecamatan name. The joined column is called `kepadatan_2025_kepadatan_penduduk`. Watch the spelling: the same kecamatan is written differently across sources and years (for example `ASTANAANYAR` and `ASTANA ANYAR`), so compare names without spaces and ignoring upper/lower case, and check that all 30 kecamatan found a value.
5. Export the final layer as GeoJSON in **EPSG:4326** (`hex_final.geojson`).

## 4. Derived values

`make_seed_hex.py` computes these from the exported columns:

| Value | Formula |
| --- | --- |
| total pixels | sum of all `lc_*` columns except `lc_0` |
| valid share | total pixels / (`area_m2` / 100) |
| built-up (%) | `lc_50` / total pixels x 100 |
| plantable (%) | (`lc_30` + `lc_40` + `lc_60`) / total pixels x 100 |
| plantable (ha) | plantable (%) x `area_m2` / 10,000 / 100 |

Hexagons with a **valid share below 0.3** are dropped (they lie mostly outside the city, so most of their area has no data). 210 become **180**.

Plantable land means grassland (30), cropland (40) and bare/sparse vegetation (60). Tree cover (10), shrubland (20), built-up (50) and water are not counted. Plantable land is scaled from the valid pixels, so hexagons on the city edge are estimates.

## 5. Load the database

```
python scripts/make_seed_hex.py hex_final.geojson scripts/seed_hex.sql
```

Then run `scripts/seed_hex.sql` and `scripts/schema_hex.sql` in the Supabase SQL editor (see the README).

## 6. Score (runs in the browser, `src/utils/score.js`)

1. **Eligible cells:** `plantable_ha >= 1`. This 1 ha cutoff is an assumption. 106 of the 180 hexagons are eligible.
2. **Normalisation:** for each criterion, `(value - min) / (max - min)`, with min and max taken over the eligible cells only.
3. **Weighted sum:** `score = w_builtup x built-up + w_pop x population + w_pm25 x PM2.5`.
4. **Kecamatan score:** the mean score of its eligible cells. A kecamatan with no eligible cell is not ranked (3 of 30: Bandung Wetan, Bojongloa Kaler, Coblong).

Result with the default weights: 27 kecamatan ranked. Top five: Sukajadi 0.88, Astanaanyar 0.86, Cibeunying Kidul 0.84, Batununggal 0.82, Bandung Kulon 0.78.

## 7. Weights (AHP)

Pairwise comparison on Saaty's 1-9 scale: built-up is 5 times as important as PM2.5, population is 3 times as important as PM2.5, and built-up is 3 times as important as population.

| Criterion | Weight |
| --- | --- |
| Built-up area | 0.637 |
| Population density | 0.258 |
| PM2.5 | 0.105 |

Consistency ratio 0.033, using Saaty's random index of 0.58 for three criteria (the usual limit is 0.1). The app uses the rounded values 64/26/10 and lets the user change them with sliders. The weights are the authors' own judgement and have not been reviewed by experts.

PM10 is not a criterion: there is no PM10 monitoring station in Kota Bandung with usable ground data, and an estimate from PM2.5 would repeat the same information.

## 8. Sensitivity checks

- **Weights:** changing each weight randomly by up to +-30% (5000 draws) keeps Sukajadi first in 99.96% of the draws and the same top three in 98%.
- **1 ha cutoff:** with a 0 or 2 ha cutoff, 3 of the top five stay; with 3 ha, 2 stay. The cutoff matters more than the weights.
- **Grid shape:** an earlier version used a 1 km square grid (see `scripts/archive/`) and gave a different top five, so the ranking depends on how the city is divided (the modifiable areal unit problem).

## 9. Known limits

Few scored cells in many kecamatan (between 1 and 10, with 7 of the 27 ranked kecamatan having just one), one population value per kecamatan, a satellite PM2.5 estimate that has not been compared with ground sensors, data years from 2021 to 2025, and no check of the results in the field. See the README for the short list.

## 10. Checkpoints

Use these numbers to check that a rebuild gives the same result.

| Stage | Expected |
| --- | --- |
| Hexagons created | 336 |
| Hexagons touching the city | 210 |
| Hexagons with a valid share of at least 0.3 (rows in `seed_hex.sql`) | 180 |
| Hexagons with at least 1 ha of plantable land (scored) | 106 |
| Kecamatan ranked/not ranked | 27/3 |
| First place | Sukajadi, 0.88 |
