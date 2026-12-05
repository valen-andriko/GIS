import { useState } from "react";
import { getClassKey } from "../utils/score";
import { useLang } from "../i18n/context";

export default function SearchBox({ areas, selectedInfo, onSelect, onBack }) {
  const { t } = useLang();
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);

  // After a location is chosen: small box in the top-left corner with a back button
  if (selectedInfo) {
    return (
      <div className="absolute left-2 right-2 top-2 z-[1000] flex items-center gap-3 rounded-lg bg-white p-3 shadow-md sm:right-auto sm:left-4 sm:top-4 sm:w-72">
        <button
          onClick={() => {
            setQuery("");
            onBack();
          }}
          aria-label={t("common.back")}
          className="rounded px-2 py-1 text-lg hover:bg-gray-100"
        >
          ‹
        </button>
        <div>
          <p className="font-semibold">{selectedInfo.title}</p>
          <p className="text-xs text-gray-500">{selectedInfo.subtitle}</p>
        </div>
      </div>
    );
  }

  // Before choosing: search box in the center of the screen
  const q = query.trim().toLowerCase();
  const suggestions = q
    ? areas.filter((a) => a.name.toLowerCase().includes(q))
    : areas.slice(0, 10);

  const choose = (name) => {
    setQuery("");
    setOpen(false);
    onSelect(name);
  };

  return (
    <div
      data-tour="search"
      className="absolute left-1/2 top-1/2 z-[1000] w-[calc(100vw-2rem)] max-w-xs -translate-x-1/2 -translate-y-1/2 sm:w-80"
    >
      <div className="mb-3 rounded-lg bg-white/90 px-4 py-2 text-center shadow-md">
        <p className="font-semibold">{t("search.title")}</p>
        <p className="text-xs text-gray-500">{t("search.subtitle")}</p>
      </div>

      <input
        type="text"
        value={query}
        placeholder={t("search.placeholder")}
        onChange={(e) => setQuery(e.target.value)}
        onFocus={() => setOpen(true)}
        onBlur={() => setOpen(false)}
        onKeyDown={(e) => {
          if (e.key === "Enter" && suggestions.length > 0)
            choose(suggestions[0].name);
        }}
        className="w-full rounded-lg bg-white px-4 py-3 shadow-md outline-none"
      />

      {open && (
        <ul className="absolute mt-1 max-h-64 w-full overflow-y-auto rounded-lg bg-white shadow-md">
          {!q && (
            <li className="px-4 pt-2 text-xs text-gray-400">
              {t("search.top", { count: suggestions.length })}
            </li>
          )}
          {suggestions.length === 0 && (
            <li className="px-4 py-2 text-sm text-gray-500">
              {t("search.none")}
            </li>
          )}
          {suggestions.map((a) => (
            <li
              key={a.name}
              onMouseDown={(e) => {
                e.preventDefault();
                choose(a.name);
              }}
              className="flex cursor-pointer justify-between px-4 py-2 text-sm hover:bg-gray-100"
            >
              <span>{a.name}</span>
              <span className="text-xs text-gray-500">
                {a.lowSpace
                  ? t("search.lowSpace")
                  : `#${a.rank} · ${t(getClassKey(a.score))}`}
              </span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
