import { getColor, getLabel } from "../utils/score";

const ROWS = [
  { key: "pm25", label: "PM2.5", unit: "µg/m³" },
  { key: "pm10", label: "PM10", unit: "µg/m³" },
  { key: "builtup", label: "Built-up area", unit: "%" },
  { key: "pop", label: "Population density", unit: "people/km²" },
];

export default function InfoCard({ info, view, onDetail, onBack, onCalc }) {
  if (!info) return null;
  const { score } = info.values;

  return (
    <div className="absolute bottom-2 left-2 right-2 z-[1000] max-h-[45vh] overflow-y-auto rounded-lg bg-white p-4 shadow-md sm:bottom-6 sm:left-auto sm:right-4 sm:max-h-none sm:w-72">
      {view === "detail" && (
        <div className="mb-2 flex items-center justify-between">
          <button
            onClick={onBack}
            aria-label="Back"
            className="rounded px-2 py-1 text-lg hover:bg-gray-100"
          >
            ‹
          </button>
          <button
            onClick={onCalc}
            className="text-xs font-medium text-blue-600 hover:underline"
          >
            See calculation ›
          </button>
        </div>
      )}

      <p className="font-semibold">{info.title}</p>
      <p className="text-xs text-gray-500">{info.subtitle}</p>

      <div className="mt-2 flex items-center gap-2">
        <span
          className="inline-block h-4 w-4 rounded-sm"
          style={{ backgroundColor: getColor(score) }}
        />
        <span className="text-sm">
          Priority: {getLabel(score)} ({score.toFixed(2)})
        </span>
      </div>

      {view === "summary" ? (
        <button
          onClick={onDetail}
          className="mt-3 text-sm font-medium text-blue-600 hover:underline"
        >
          Detail ...
        </button>
      ) : (
        <table className="mt-3 w-full text-sm">
          <tbody>
            {ROWS.map((r) => (
              <tr key={r.key} className="border-t">
                <td className="py-1 text-gray-600">{r.label}</td>
                <td className="py-1 text-right">
                  {Number(info.values[r.key]).toLocaleString(undefined, {
                    maximumFractionDigits: 1,
                  })}{" "}
                  {r.unit}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
