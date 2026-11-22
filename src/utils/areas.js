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

const KEYS = ["pm25", "builtup", "pop"];

function mean(features, key) {
  const sum = features.reduce((s, f) => s + f.properties[key], 0);
  return sum / features.length;
}

// Groups cells by kecamatan and ranks them by the average score of their scored cells.
// A kecamatan without any scored cell (all cells have too little plantable land)
// is not ranked: rank = null, score = null, lowSpace = true. It is listed after the ranked ones.
export function buildAreas(data) {
  const groups = {};
  data.features.forEach((f) => {
    const name = f.properties.kecamatan;
    if (!groups[name]) groups[name] = [];
    groups[name].push(f);
  });

  const areas = Object.entries(groups).map(([name, features]) => {
    const scored = features.filter((f) => f.properties.eligible);
    const lowSpace = scored.length === 0;
    const source = lowSpace ? features : scored;

    const area = {
      name,
      lowSpace,
      cellCount: scored.length,
      totalCells: features.length,
      plantable_ha: features.reduce((s, f) => s + f.properties.plantable_ha, 0),
      bounds: getBounds(features),
      score: lowSpace ? null : mean(scored, "score"),
    };
    KEYS.forEach((k) => {
      area[k] = mean(source, k);
    });
    return area;
  });

  const ranked = areas
    .filter((a) => !a.lowSpace)
    .sort((a, b) => b.score - a.score)
    .map((a, i) => ({ ...a, rank: i + 1 }));
  const unranked = areas
    .filter((a) => a.lowSpace)
    .sort((a, b) => a.name.localeCompare(b.name))
    .map((a) => ({ ...a, rank: null }));

  return [...ranked, ...unranked];
}
