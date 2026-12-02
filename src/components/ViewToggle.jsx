import { useLang } from "../i18n/context";

// Switches the map between kecamatan boundaries and grid cells
export default function ViewToggle({ mode, onChange }) {
  const { t } = useLang();
  const options = ["kecamatan", "cells"];

  return (
    <div
      role="group"
      aria-label={t("view.label")}
      className="flex overflow-hidden rounded-lg bg-white text-sm font-medium shadow-md"
    >
      {options.map((o) => (
        <button
          key={o}
          onClick={() => onChange(o)}
          aria-pressed={mode === o}
          className={`px-3 py-2 ${
            mode === o ? "bg-gray-800 text-white" : "hover:bg-gray-50"
          }`}
        >
          {t(`view.${o}`)}
        </button>
      ))}
    </div>
  );
}
