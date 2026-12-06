// Default weights come from an AHP pairwise comparison (see the technical brief):
// built-up 63.7%, population 25.8%, PM2.5 10.5%. Rounded to whole percents here.
export const DEFAULT_WEIGHTS = { pm25: 0.1, builtup: 0.64, pop: 0.26 };

// Cells with less plantable land than this (in hectares) are not scored.
// One cell is 1 km x 1 km = 100 ha. This threshold is an assumption.
export const MIN_PLANTABLE_HA = 1;
// One hexagon cell is about 1 km² = 100 ha (used for the "of … ha" line in the info card).
export const CELL_HA = 100;

// All layers the user can show on the map (names and units are in src/i18n/translations.js)
export const LAYERS = [
  { key: "score" },
  { key: "pm25" },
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

// Color of cells that have too little plantable land to be scored
export const LOW_SPACE_COLOR = "#b0b0b0";

export function getColor(value) {
  const match = COLOR_CLASSES.find((c) => value >= c.min);
  return match ? match.color : COLOR_CLASSES[COLOR_CLASSES.length - 1].color;
}

// Translation key of the color class, for example "class.high"
export function getClassKey(score) {
  const match = COLOR_CLASSES.find((c) => score >= c.min);
  return `class.${match ? match.key : "veryLow"}`;
}

// True when a cell has enough plantable land to be scored
export function isEligible(feature) {
  return feature.properties.plantable_ha >= MIN_PLANTABLE_HA;
}

// Min and max of each criterion.
// onlyEligible = true: only cells that get a score (used for the score itself)
// onlyEligible = false: all cells (used to color the single-criterion layers)
export function getRanges(
  geojson,
  keys = Object.keys(DEFAULT_WEIGHTS),
  onlyEligible = true,
) {
  const features = onlyEligible
    ? geojson.features.filter(isEligible)
    : geojson.features;
  const ranges = {};
  keys.forEach((k) => {
    const values = features.map((f) => f.properties[k]);
    ranges[k] = { min: Math.min(...values), max: Math.max(...values) };
  });
  return ranges;
}

// Adds "eligible" and "score" (0 to 1) to every cell.
// Cells without enough plantable land get score = null.
export function computeScores(geojson, weights = DEFAULT_WEIGHTS) {
  const keys = Object.keys(weights);
  const ranges = getRanges(geojson, keys, true);
  const totalWeight = keys.reduce((sum, k) => sum + weights[k], 0) || 1;

  const scored = geojson.features.map((f) => {
    const eligible = isEligible(f);
    let score = null;
    if (eligible) {
      score = 0;
      keys.forEach((k) => {
        const { min, max } = ranges[k];
        const normalized = (f.properties[k] - min) / (max - min || 1);
        score += (weights[k] / totalWeight) * normalized;
      });
    }
    return { ...f, properties: { ...f.properties, eligible, score } };
  });

  return { ...geojson, features: scored };
}
