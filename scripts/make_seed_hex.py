"""Builds scripts/seed_hex.sql from the final hexagon layer exported from QGIS.

Usage:
    python scripts/make_seed_hex.py hex_final.geojson scripts/seed_hex.sql

Input: GeoJSON in EPSG:4326 with these attributes per hexagon (see docs/METHOD.md):
    id, nama_kecamatan, pm25_mean, area_m2,
    kepadatan_2025_kepadatan_penduduk,
    lc_<class> = pixel counts of each WorldCover class (lc_0 = no data)
Only the standard library is needed.
"""
import json
import sys

MIN_VALID = 0.3  # a cell needs at least 30% of its area covered by land-cover pixels
PIXEL_M2 = 100   # one WorldCover pixel is 10 m x 10 m


def load_cells(path):
    cells = []
    for f in json.load(open(path, encoding="utf-8"))["features"]:
        q = f["properties"]
        lc = {k: v for k, v in q.items() if k.startswith("lc_") and k != "lc_0"}
        total_px = sum(lc.values())
        area_m2 = q["area_m2"]
        if total_px == 0:
            continue
        valid = total_px / (area_m2 / PIXEL_M2)
        builtup_pct = q["lc_50"] / total_px * 100
        plantable_pct = (q["lc_30"] + q["lc_40"] + q["lc_60"]) / total_px * 100
        cells.append({
            "id": q["id"],
            "kecamatan": q["nama_kecamatan"],
            "pm25": q["pm25_mean"],
            "builtup": builtup_pct,
            "pop": q["kepadatan_2025_kepadatan_penduduk"],
            "plantable_ha": plantable_pct * (area_m2 / 10000) / 100,
            "valid": valid,
            "ring": f["geometry"]["coordinates"][0],
        })
    return cells


def main(src, out):
    cells = [c for c in load_cells(src) if c["valid"] >= MIN_VALID]
    cells.sort(key=lambda c: c["id"])
    rows = []
    for i, c in enumerate(cells, 1):
        ring = ", ".join("%.6f %.6f" % (x, y) for x, y in c["ring"])
        kec = c["kecamatan"].replace("'", "''")
        rows.append(
            "(%d, '%s', %.2f, %.2f, %d, %.3f, ST_GeomFromText('POLYGON((%s))', 4326))"
            % (i, kec, c["pm25"], c["builtup"], round(c["pop"]), c["plantable_ha"], ring)
        )
    sql = (
        "-- GreenGIS seed hex: %d hexagon cells (about 1 km2 each), only cells with a valid-pixel share >= 0.3.\n"
        "-- plantable_ha = plantable land in hectares (WorldCover classes 30 + 40 + 60).\n"
        "-- The 1 ha eligibility rule is applied in the app, not in the database.\n"
        "create table if not exists grid_cells_hex (\n"
        "  id integer primary key,\n"
        "  kecamatan text not null,\n"
        "  pm25 numeric not null,\n"
        "  builtup numeric not null,\n"
        "  pop integer not null,\n"
        "  plantable_ha numeric not null,\n"
        "  geom geometry(Polygon, 4326) not null\n"
        ");\n"
        "truncate table grid_cells_hex;\n"
        "insert into grid_cells_hex (id, kecamatan, pm25, builtup, pop, plantable_ha, geom) values\n"
    ) % len(rows) + ",\n".join(rows) + ";\n"
    open(out, "w", encoding="utf-8").write(sql)
    print(len(rows), "rows written to", out)


if __name__ == "__main__":
    if len(sys.argv) != 3:
        sys.exit(__doc__)
    main(sys.argv[1], sys.argv[2])
