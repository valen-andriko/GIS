import { CRITERIA, getLabel } from "../utils/score";

const fmt = (n) =>
  Number(n).toLocaleString(undefined, { maximumFractionDigits: 1 });

export default function CalcBox({ info, weights, ranges, onClose }) {
  const totalWeight = Object.values(weights).reduce((s, w) => s + w, 0) || 1;

  const rows = CRITERIA.map((c) => {
    const { min, max } = ranges[c.key];
    const value = info.values[c.key];
    const normalized = (value - min) / (max - min || 1);
    const share = weights[c.key] / totalWeight;
    return {
      ...c,
      value,
      min,
      max,
      normalized,
      share,
      contribution: share * normalized,
    };
  });

  const total = rows.reduce((s, r) => s + r.contribution, 0);

  return (
    <div className="absolute bottom-2 left-2 right-2 z-[1000] max-h-[70vh] overflow-y-auto rounded-lg bg-white p-4 shadow-md sm:bottom-6 sm:left-auto sm:right-[320px] sm:max-h-none sm:w-[28rem]">
      <div className="mb-2 flex items-center gap-2">
        <button
          onClick={onClose}
          aria-label="Close"
          className="rounded px-2 py-1 text-lg hover:bg-gray-100"
        >
          ‹
        </button>
        <p className="font-semibold">How the score is calculated</p>
      </div>

      <p className="mb-3 text-xs text-gray-600">
        Each value is converted to a 0–1 scale: (value − min) ÷ (max − min),
        using the lowest and highest value across all cells. Each result is
        multiplied by its weight, then everything is added up.
      </p>

      <table className="w-full text-xs">
        <div className="overflow-x-auto">
          <table className="w-full text-xs">
            <thead>
              <tr className="text-left text-gray-500">
                <th className="pb-1">Criterion</th>
                <th className="pb-1 text-right">Value</th>
                <th className="pb-1 text-right">Min – Max</th>
                <th className="pb-1 text-right">0–1</th>
                <th className="pb-1 text-right">Weight</th>
                <th className="pb-1 text-right">Points</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.key} className="border-t">
                  <td className="py-1">{r.label}</td>
                  <td className="py-1 text-right">{fmt(r.value)}</td>
                  <td className="py-1 text-right">
                    {fmt(r.min)} – {fmt(r.max)}
                  </td>
                  <td className="py-1 text-right">{r.normalized.toFixed(2)}</td>
                  <td className="py-1 text-right">
                    {Math.round(r.share * 100)}%
                  </td>
                  <td className="py-1 text-right">
                    {r.contribution.toFixed(3)}
                  </td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr className="border-t font-semibold">
                <td className="pt-1" colSpan={5}>
                  Final score ({getLabel(total)})
                </td>
                <td className="pt-1 text-right">{total.toFixed(2)}</td>
              </tr>
            </tfoot>
          </table>
        </div>
      </table>
    </div>
  );
}
