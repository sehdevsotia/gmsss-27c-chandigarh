import { type ReactNode, useCallback, useState } from "react";
import enTranslations from "./en.json";
import hiTranslations from "./hi.json";
import { I18nContext, type Language, getInitialLang, saveLang } from "./index";
import paTranslations from "./pa.json";

type TranslationDict = Record<string, unknown>;

function flattenObj(obj: TranslationDict, prefix = ""): Record<string, string> {
  const result: Record<string, string> = {};
  for (const [k, v] of Object.entries(obj)) {
    const key = prefix ? `${prefix}.${k}` : k;
    if (typeof v === "string") {
      result[key] = v;
    } else if (typeof v === "object" && v !== null) {
      Object.assign(result, flattenObj(v as TranslationDict, key));
    }
  }
  return result;
}

const translations: Record<Language, Record<string, string>> = {
  en: flattenObj(enTranslations as TranslationDict),
  hi: flattenObj(hiTranslations as TranslationDict),
  pa: flattenObj(paTranslations as TranslationDict),
};

function translate(lang: Language, key: string): string {
  const flat = translations[lang][key];
  if (flat !== undefined) return flat;
  const en = translations.en[key];
  if (en !== undefined) return en;
  return key;
}

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Language>(getInitialLang);

  const setLang = useCallback((l: Language) => {
    setLangState(l);
    saveLang(l);
  }, []);

  const t = useCallback((key: string) => translate(lang, key), [lang]);

  return (
    <I18nContext.Provider value={{ lang, setLang, t }}>
      {children}
    </I18nContext.Provider>
  );
}
