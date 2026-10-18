// Finds the rectangle that contains a list of cells (used to zoom the map)
export function getBounds(features) {
  let south = Infinity;
  let west = Infinity;
  let north = -Infinity;
  let east = -Infinity;

  features.forEach((f) => {
    f.geometry.coordinates[0].forEach(([lng, lat]) => {
      south = Math.min(south, lat);
      north = Math.max(north, lat);
      west = Math.min(west, lng);
      east = Math.max(east, lng);
    });
  });

  return [
    [south, west],
    [north, east],
  ];
}

const KEYS = ["score", "pm25", "pm10", "builtup", "pop"];

// Average of each value over a list of cells
function average(features) {
  const result = {};
  KEYS.forEach((k) => {
    const sum = features.reduce((s, f) => s + f.properties[k], 0);
    result[k] = sum / features.length;
  });
  return result;
}

// Groups cells by kecamatan and ranks them by average score
export function buildAreas(data) {
  const groups = {};
  data.features.forEach((f) => {
    const name = f.properties.kecamatan;
    if (!groups[name]) groups[name] = [];
    groups[name].push(f);
  });

  return Object.entries(groups)
    .map(([name, features]) => ({
      name,
      cellCount: features.length,
      bounds: getBounds(features),
      ...average(features),
    }))
    .sort((a, b) => b.score - a.score)
    .map((area, i) => ({ ...area, rank: i + 1 }));
}
