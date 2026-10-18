import fs from "node:fs";

const lon0 = 107.56;
const lat0 = -6.82;
const step = 0.006;
const n = 25;
const kecamatanList = [
  "Andir",
  "Sukajadi",
  "Coblong",
  "Cicendo",
  "Astana Anyar",
];

const features = [];
let id = 1;

for (let r = 0; r < n; r++) {
  for (let c = 0; c < n; c++) {
    const x = lon0 + c * step;
    const y = lat0 - r * step;
    const westBias = 1 - c / n;
    const rnd = () => Math.random();

    features.push({
      type: "Feature",
      properties: {
        id,
        kecamatan: kecamatanList[Math.min(Math.floor(c / 5), 4)],
        pm25: Math.round(10 + 30 * (0.6 * westBias + 0.4 * rnd())),
        pm10: Math.round(20 + 50 * (0.6 * westBias + 0.4 * rnd())),
        builtup: Math.round(100 * (0.5 * westBias + 0.5 * rnd())),
        pop: Math.round(20000 * (0.4 * westBias + 0.6 * rnd())),
      },
      geometry: {
        type: "Polygon",
        coordinates: [
          [
            [x, y],
            [x + step, y],
            [x + step, y - step],
            [x, y - step],
            [x, y],
          ],
        ],
      },
    });
    id++;
  }
}

fs.mkdirSync("public/data", { recursive: true });
fs.writeFileSync(
  "public/data/grid.geojson",
  JSON.stringify({ type: "FeatureCollection", features }),
);
console.log("Done:", features.length, "cells");
