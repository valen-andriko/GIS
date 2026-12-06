import { useEffect, useRef } from "react";
import { getColor, getClassKey, MIN_PLANTABLE_HA, CELL_HA } from "../utils/score";
import { useLang } from "../i18n/context";
import { formatNumber, formatFixed } from "../i18n/format";

const ROWS = ["pm25", "builtup", "pop", "plantable_ha"];

export default function InfoCard({
  info,
  view,
  onDetail,
  onBack,
  onCalc,
  onHeightChange,
}) {
  const { t, locale } = useLang();
  const ref = useRef(null);
  const visible = !!info;

  // Tells the page how tall the card is, so the tools on the right can stay above it
  useEffect(() => {
    const el = ref.current;
    if (!visible || !el || !onHeightChange) return;
    const report = () => onHeightChange(el.offsetHeight);
    report();
    const observer = new ResizeObserver(report);
    observer.observe(el);
    return () => {
      observer.disconnect();
      onHeightChange(0);
    };
  }, [visible, onHeightChange]);

  if (!info) return null;
  const { score } = info.values;
  const lowSpace = info.lowSpace;

  // total land the plantable area is measured against: one cell, or all cells of the kecamatan
  const totalHa = (info.values.totalCells ?? 1) * CELL_HA;

  return (
    <div ref={ref} className="absolute bottom-2 left-2 right-2 z-[1000] max-h-[45vh] overflow-y-auto rounded-lg bg-white p-4 shadow-md sm:bottom-6 sm:left-auto sm:right-4 sm:max-h-none sm:w-72">
      {view === "detail" && (
        <div className="mb-2 flex items-center justify-between">
          <button
            onClick={onBack}
            aria-label={t("common.back")}
            className="rounded px-2 py-1 text-lg hover:bg-gray-100"
          >
            ‹
          </button>
          {!lowSpace && (
            <button
              onClick={onCalc}
              className="text-xs font-medium text-blue-600 hover:underline"
            >
              {t("info.calc")}
            </button>
          )}
        </div>
      )}

      <p className="font-semibold">{info.title}</p>
      <p className="text-xs text-gray-500">{info.subtitle}</p>

      {lowSpace ? (
        <p className="mt-2 rounded bg-gray-100 p-2 text-xs text-gray-700">
          {t("info.lowSpaceNote", { min: MIN_PLANTABLE_HA })}
        </p>
      ) : (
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
      )}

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
                <td className="py-1 text-gray-600">
                  {key === "plantable_ha" && info.values.totalCells
                    ? t("info.plantableTotal")
                    : t(`layer.${key}`)}
                  <span className="block text-[11px] leading-tight text-gray-500">
                    {t(`source.${key}`)}
                  </span>
                </td>
                <td className="py-1 text-right">
                  {formatNumber(
                    info.values[key],
                    locale,
                    key === "plantable_ha" ? 2 : 1,
                  )}{" "}
                  {t(`unit.${key}`)}
                  {key === "plantable_ha" &&
                    ` ${t("info.plantableOf", { total: formatNumber(totalHa, locale, 0) })}`}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
