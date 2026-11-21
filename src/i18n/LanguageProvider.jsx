import { useEffect, useMemo, useState } from "react";
import { LanguageContext } from "./context";
import { translations } from "./translations";

const STORAGE_KEY = "greengis-lang";

function getInitialLang() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === "en" || saved === "id") return saved;
  } catch {
    // storage not available, use the browser language instead
  }
  return navigator.language?.toLowerCase().startsWith("id") ? "id" : "en";
}

export default function LanguageProvider({ children }) {
  const [lang, setLang] = useState(getInitialLang);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      // ignore
    }
    document.documentElement.lang = lang;
  }, [lang]);

  const value = useMemo(() => {
    const t = (key, vars = {}) => {
      const text = translations[lang][key] ?? translations.en[key] ?? key;
      return text.replace(/\{(\w+)\}/g, (_, name) =>
        vars[name] !== undefined ? vars[name] : `{${name}}`,
      );
    };
    return { lang, setLang, t, locale: lang === "id" ? "id-ID" : "en-US" };
  }, [lang]);

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}
