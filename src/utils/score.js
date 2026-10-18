export const DEFAULT_WEIGHTS = { pm25: 0.3, pm10: 0.2, builtup: 0.2, pop: 0.3 };

// All layers the user can show on the map
export const LAYERS = [
  { key: "score", label: "Final priority score", unit: "" },
  { key: "pm25", label: "PM2.5", unit: "µg/m³" },
  { key: "pm10", label: "PM10", unit: "µg/m³" },
  { key: "builtup", label: "Built-up area", unit: "%" },
  { key: "pop", label: "Population density", unit: "people/km²" },
];

// Only the layers that feed into the score
export const CRITERIA = LAYERS.filter((l) => l.key !== "score");

// Color classes: used by the map and the legend
export const COLOR_CLASSES = [
  { min: 0.8, color: "#7f0000", label: "Very high" },
  { min: 0.6, color: "#d7301f", label: "High" },
  { min: 0.4, color: "#fc8d59", label: "Medium" },
  { min: 0.2, color: "#fdcc8a", label: "Low" },
  { min: 0.0, color: "#fef0d9", label: "Very low" },
];

export function getColor(value) {
  const match = COLOR_CLASSES.find((c) => value >= c.min);
  return match ? match.color : COLOR_CLASSES[COLOR_CLASSES.length - 1].color;
}

export function getLabel(score) {
  const match = COLOR_CLASSES.find((c) => score >= c.min);
  return match ? match.label : "Very low";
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
