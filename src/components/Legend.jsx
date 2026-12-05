import {
  COLOR_CLASSES,
  LOW_SPACE_COLOR,
  MIN_PLANTABLE_HA,
} from "../utils/score";
import { useLang } from "../i18n/context";
import { formatNumber } from "../i18n/format";

export default function Legend({ layer, ranges, hideOnMobile }) {
  const { t, locale } = useLang();
  const unit = t(`unit.${layer}`);

  const rows = COLOR_CLASSES.map((c, i) => {
    let text = t(`class.${c.key}`);
    if (layer !== "score") {
      const { min, max } = ranges[layer];
      const upper = i === 0 ? 1 : COLOR_CLASSES[i - 1].min;
      const lo = min + c.min * (max - min);
      const hi = min + upper * (max - min);
      text = `${formatNumber(lo, locale, 0)} – ${formatNumber(hi, locale, 0)} ${unit}`;
    }
    return { color: c.color, text };
  });

  // the grey class only exists on the score layer
  if (layer === "score") {
    rows.push({
      color: LOW_SPACE_COLOR,
      text: t("legend.lowSpace", { min: MIN_PLANTABLE_HA }),
    });
  }

  return (
    <div
      data-tour="legend"
      className={`absolute bottom-2 left-2 z-[1000] rounded-lg bg-white p-3 shadow-md sm:bottom-6 sm:left-4 ${
        hideOnMobile ? "hidden sm:block" : ""
      }`}
    >
      <p className="mb-2 text-sm font-semibold">
        {layer === "score" ? t("legend.title") : t(`layer.${layer}`)}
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
