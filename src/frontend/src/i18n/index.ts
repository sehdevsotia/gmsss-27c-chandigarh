// Lightweight i18n — no external packages required
import { createContext, useContext } from "react";

export type Language = "en" | "hi" | "pa";

const STORAGE_KEY = "gmsss-lang";

export interface I18nContextValue {
  lang: Language;
  setLang: (lang: Language) => void;
  t: (key: string) => string;
}

export const I18nContext = createContext<I18nContextValue>({
  lang: "en",
  setLang: () => {},
  t: (k) => k,
});

export function useI18n() {
  return useContext(I18nContext);
}

export function useTranslation() {
  const { t, lang, setLang } = useI18n();
  return { t, i18n: { language: lang, changeLanguage: setLang } };
}

export function getInitialLang(): Language {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored === "en" || stored === "hi" || stored === "pa")
      return stored as Language;
  } catch {
    // ignore
  }
  return "en";
}

export function saveLang(lang: Language) {
  try {
    localStorage.setItem(STORAGE_KEY, lang);
  } catch {
    // ignore
  }
}

export { STORAGE_KEY };
