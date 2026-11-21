export const DEFAULT_WEIGHTS = { pm25: 0.3, pm10: 0.2, builtup: 0.2, pop: 0.3 };

// All layers the user can show on the map (names and units are in src/i18n/translations.js)
export const LAYERS = [
  { key: "score" },
  { key: "pm25" },
  { key: "pm10" },
  { key: "builtup" },
  { key: "pop" },
];

// Only the layers that feed into the score
export const CRITERIA = LAYERS.filter((l) => l.key !== "score");

// Color classes: used by the map and the legend
export const COLOR_CLASSES = [
  { min: 0.8, color: "#7f0000", key: "veryHigh" },
  { min: 0.6, color: "#d7301f", key: "high" },
  { min: 0.4, color: "#fc8d59", key: "medium" },
  { min: 0.2, color: "#fdcc8a", key: "low" },
  { min: 0.0, color: "#fef0d9", key: "veryLow" },
];

export function getColor(value) {
  const match = COLOR_CLASSES.find((c) => value >= c.min);
  return match ? match.color : COLOR_CLASSES[COLOR_CLASSES.length - 1].color;
}

// Translation key of the color class, for example "class.high"
export function getClassKey(score) {
  const match = COLOR_CLASSES.find((c) => score >= c.min);
  return `class.${match ? match.key : "veryLow"}`;
}

// Min and max of each criterion over all cells
export function getRanges(geojson, keys = Object.keys(DEFAULT_WEIGHTS)) {
  const ranges = {};
  keys.forEach((k) => {
    const values = geojson.features.map((f) => f.properties[k]);
    ranges[k] = { min: Math.min(...values), max: Math.max(...values) };
  });
  return ranges;
}

// Adds a "score" (0 to 1) to every cell
export function computeScores(geojson, weights = DEFAULT_WEIGHTS) {
  const keys = Object.keys(weights);
  const ranges = getRanges(geojson, keys);
  const totalWeight = keys.reduce((sum, k) => sum + weights[k], 0) || 1;

  const scored = geojson.features.map((f) => {
    let score = 0;
    keys.forEach((k) => {
      const { min, max } = ranges[k];
      const normalized = (f.properties[k] - min) / (max - min || 1);
      score += (weights[k] / totalWeight) * normalized;
    });
    return { ...f, properties: { ...f.properties, score } };
  });

  return { ...geojson, features: scored };
}
