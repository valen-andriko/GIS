import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const geojson = JSON.parse(
  fs.readFileSync(path.join(root, "public", "data", "grid.geojson"), "utf8"),
);

const r6 = (n) => Number(n.toFixed(6));

const rows = geojson.features.map((f) => {
  const p = f.properties;
  const ring = f.geometry.coordinates[0]
    .map(([x, y]) => `${r6(x)} ${r6(y)}`)
    .join(", ");
  const kec = p.kecamatan.replace(/'/g, "''");
  return `(${p.id}, '${kec}', ${p.pm25}, ${p.pm10}, ${p.builtup}, ${p.pop}, ST_GeomFromText('POLYGON((${ring}))', 4326))`;
});

const sql =
  "truncate table grid_cells;\n" +
  "insert into grid_cells (id, kecamatan, pm25, pm10, builtup, pop, geom) values\n" +
  rows.join(",\n") +
  ";\n";

fs.writeFileSync(path.join(root, "scripts", "seed.sql"), sql);
console.log("Wrote scripts/seed.sql with", rows.length, "rows");
