import { getColor, getClassKey } from "../utils/score";
import { useLang } from "../i18n/context";
import { formatNumber, formatFixed } from "../i18n/format";

const ROWS = ["pm25", "pm10", "builtup", "pop"];

export default function InfoCard({ info, view, onDetail, onBack, onCalc }) {
  const { t, locale } = useLang();
  if (!info) return null;
  const { score } = info.values;

  return (
    <div className="absolute bottom-2 left-2 right-2 z-[1000] max-h-[45vh] overflow-y-auto rounded-lg bg-white p-4 shadow-md sm:bottom-6 sm:left-auto sm:right-4 sm:max-h-none sm:w-72">
      {view === "detail" && (
        <div className="mb-2 flex items-center justify-between">
          <button
            onClick={onBack}
            aria-label={t("common.back")}
            className="rounded px-2 py-1 text-lg hover:bg-gray-100"
          >
            ‹
          </button>
          <button
            onClick={onCalc}
            className="text-xs font-medium text-blue-600 hover:underline"
          >
            {t("info.calc")}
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
          {t("info.priority", {
            label: t(getClassKey(score)),
            score: formatFixed(score, locale, 2),
          })}
        </span>
      </div>

      {view === "summary" ? (
        <button
          onClick={onDetail}
          className="mt-3 text-sm font-medium text-blue-600 hover:underline"
        >
          {t("info.detail")}
        </button>
      ) : (
        <table className="mt-3 w-full text-sm">
          <tbody>
            {ROWS.map((key) => (
              <tr key={key} className="border-t">
                <td className="py-1 text-gray-600">{t(`layer.${key}`)}</td>
                <td className="py-1 text-right">
                  {formatNumber(info.values[key], locale, 1)} {t(`unit.${key}`)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
