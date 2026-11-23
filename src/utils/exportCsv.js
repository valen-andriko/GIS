import { MIN_PLANTABLE_HA, CRITERIA, getClassKey } from "./score";

// Column names and text values follow the app language (via t).
// Numbers always use a dot as decimal separator, whatever the language.
const COLUMN_KEYS = [
  "rank",
  "kecamatan",
  "status",
  "score",
  "priorityClass",
  "scoredCells",
  "totalCells",
  "pm25",
  "builtup",
  "pop",
  "plantable",
  "basedOn",
  "wPm25",
  "wBuiltup",
  "wPop",
  "minHa",
];

// Quotes a text value, and stops spreadsheets from reading it as a formula
function text(value) {
  let s = String(value);
  if (/^[=+\-@\t\r]/.test(s)) s = `'${s}`;
  return /[",\r\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
}

// Numbers always use a dot as decimal separator
function num(value, digits) {
  return value === null || value === undefined ? "" : value.toFixed(digits);
}

// One row per kecamatan: ranked ones first, then the ones without enough plantable land.
// The weights and the threshold are repeated on every row, so every row can be traced back.
export function buildCsv(areas, weights, t) {
  const total = Object.values(weights).reduce((s, w) => s + w, 0) || 1;
  const percent = {};
  CRITERIA.forEach((c) => {
    percent[c.key] = Math.round((weights[c.key] / total) * 100);
  });

  const rows = areas.map((a) => {
    const className = a.lowSpace
      ? ""
      : t(getClassKey(a.score).replace("class.", "csv."));
    return [
      a.rank ?? "",
      text(a.name),
      text(a.lowSpace ? t("csv.lowLand") : t("csv.ranked")),
      num(a.score, 4),
      text(className),
      a.cellCount,
      a.totalCells,
      num(a.pm25, 2),
      num(a.builtup, 2),
      num(a.pop, 0),
      num(a.plantable_ha, 2),
      text(a.lowSpace ? t("csv.allCellsVal") : t("csv.scoredCellsVal")),
      percent.pm25,
      percent.builtup,
      percent.pop,
      MIN_PLANTABLE_HA,
    ].join(",");
  });

  // BOM so Excel reads the file as UTF-8; CRLF line endings as spreadsheets expect
  return "\uFEFF" + [COLUMN_KEYS.map((k) => text(t(`csv.${k}`))).join(","), ...rows].join("\r\n") + "\r\n";
}

export function downloadCsv(areas, weights, t) {
  const blob = new Blob([buildCsv(areas, weights, t)], {
    type: "text/csv;charset=utf-8",
  });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `greengis-kecamatan-ranking-${new Date().toISOString().slice(0, 10)}.csv`;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}
