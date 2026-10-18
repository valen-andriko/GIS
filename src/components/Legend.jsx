import { COLOR_CLASSES, LAYERS } from "../utils/score";

const fmt = (n) => Math.round(n).toLocaleString();

export default function Legend({ layer, ranges, hideOnMobile }) {
  const meta = LAYERS.find((l) => l.key === layer);

  const rows = COLOR_CLASSES.map((c, i) => {
    let text = c.label;
    if (layer !== "score") {
      const { min, max } = ranges[layer];
      const upper = i === 0 ? 1 : COLOR_CLASSES[i - 1].min;
      const lo = min + c.min * (max - min);
      const hi = min + upper * (max - min);
      text = `${fmt(lo)} – ${fmt(hi)} ${meta.unit}`;
    }
    return { color: c.color, text };
  });

  return (
    <div
      className={`absolute bottom-2 left-2 z-[1000] rounded-lg bg-white p-3 shadow-md sm:bottom-6 sm:left-4 ${
        hideOnMobile ? "hidden sm:block" : ""
      }`}
    >
      <p className="mb-2 text-sm font-semibold">
        {layer === "score" ? "Planting priority" : meta.label}
      </p>
      {rows.map((r) => (
        <div key={r.text} className="flex items-center gap-2 text-xs">
          <span
            className="inline-block h-3 w-5 rounded-sm"
            style={{ backgroundColor: r.color }}
          />
          {r.text}
        </div>
      ))}
    </div>
  );
}
