import { useState } from "react";
import { LAYERS, CRITERIA } from "../utils/score";

export default function LayerPanel({
  layer,
  onLayerChange,
  weights,
  onWeightChange,
  onReset,
}) {
  const [open, setOpen] = useState(false);
  const total = Object.values(weights).reduce((s, w) => s + w, 0) || 1;

  return (
    <div className="flex flex-col items-end gap-2">
      <button
        onClick={() => setOpen(!open)}
        className="rounded-lg bg-white px-3 py-2 text-sm font-medium shadow-md hover:bg-gray-50"
      >
        {open ? "Close" : "Layers & weights"}
      </button>

      {open && (
        <div className="w-64 rounded-lg bg-white p-4 shadow-md">
          <p className="mb-2 text-sm font-semibold">Map layer</p>
          {LAYERS.map((l) => (
            <label
              key={l.key}
              className="flex cursor-pointer items-center gap-2 py-0.5 text-sm"
            >
              <input
                type="radio"
                name="layer"
                checked={layer === l.key}
                onChange={() => onLayerChange(l.key)}
              />
              {l.label}
            </label>
          ))}

          <p className="mb-1 mt-4 text-sm font-semibold">
            Weights (final score)
          </p>
          {CRITERIA.map((c) => (
            <div key={c.key} className="mb-2">
              <div className="flex justify-between text-xs">
                <span>{c.label}</span>
                <span>{Math.round((weights[c.key] / total) * 100)}%</span>
              </div>
              <input
                type="range"
                min="0"
                max="100"
                step="5"
                value={Math.round(weights[c.key] * 100)}
                onChange={(e) =>
                  onWeightChange(c.key, Number(e.target.value) / 100)
                }
                className="w-full"
              />
            </div>
          ))}

          <button
            onClick={onReset}
            className="mt-2 w-full rounded border py-1 text-sm hover:bg-gray-50"
          >
            Reset
          </button>
        </div>
      )}
    </div>
  );
}
