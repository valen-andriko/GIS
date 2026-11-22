import { CRITERIA, MIN_PLANTABLE_HA, getClassKey } from "../utils/score";
import { useLang } from "../i18n/context";
import { formatNumber, formatFixed } from "../i18n/format";

export default function CalcBox({ info, weights, ranges, onClose }) {
  const { t, locale } = useLang();
  const fmt = (n) => formatNumber(n, locale, 1);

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
          aria-label={t("common.close")}
          className="rounded px-2 py-1 text-lg hover:bg-gray-100"
        >
          ‹
        </button>
        <p className="font-semibold">{t("calc.title")}</p>
      </div>

      <p className="mb-3 text-xs text-gray-600">{t("calc.intro", { min: MIN_PLANTABLE_HA })}</p>

      <div className="overflow-x-auto">
        <table className="w-full text-xs">
          <thead>
            <tr className="text-left text-gray-500">
              <th className="pb-1">{t("calc.criterion")}</th>
              <th className="pb-1 text-right">{t("calc.value")}</th>
              <th className="pb-1 text-right">{t("calc.range")}</th>
              <th className="pb-1 text-right">{t("calc.normalized")}</th>
              <th className="pb-1 text-right">{t("calc.weight")}</th>
              <th className="pb-1 text-right">{t("calc.points")}</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.key} className="border-t">
                <td className="py-1">{t(`layer.${r.key}`)}</td>
                <td className="py-1 text-right">{fmt(r.value)}</td>
                <td className="py-1 text-right">
                  {fmt(r.min)} – {fmt(r.max)}
                </td>
                <td className="py-1 text-right">
                  {formatFixed(r.normalized, locale, 2)}
                </td>
                <td className="py-1 text-right">
                  {Math.round(r.share * 100)}%
                </td>
                <td className="py-1 text-right">
                  {formatFixed(r.contribution, locale, 3)}
                </td>
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr className="border-t font-semibold">
              <td className="pt-1" colSpan={5}>
                {t("calc.final", { label: t(getClassKey(total)) })}
              </td>
              <td className="pt-1 text-right">
                {formatFixed(total, locale, 2)}
              </td>
            </tr>
          </tfoot>
        </table>
      </div>
    </div>
  );
}
