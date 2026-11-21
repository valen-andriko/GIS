import { useLang } from "../i18n/context";

export default function LanguageSwitch() {
  const { lang, setLang } = useLang();

  return (
    <div
      className="flex overflow-hidden rounded-lg bg-white shadow-md"
      role="group"
      aria-label="Language"
    >
      {["en", "id"].map((code) => (
        <button
          key={code}
          onClick={() => setLang(code)}
          aria-pressed={lang === code}
          className={`px-3 py-1.5 text-sm font-medium ${
            lang === code ? "bg-gray-800 text-white" : "hover:bg-gray-50"
          }`}
        >
          {code.toUpperCase()}
        </button>
      ))}
    </div>
  );
}
