import { useI18n } from "../i18n/index";
import type { Language } from "../i18n/index";

/**
 * Language toggle button — placed in the info bar between
 * School Code and School Affiliation.
 * Cycles through EN → हिं → ਪੰਜਾ → EN.
 */

const LANG_CYCLE: Language[] = ["en", "hi", "pa"];

const LANG_LABELS: Record<Language, string> = {
  en: "EN",
  hi: "हिं",
  pa: "ਪੰਜਾ",
};

const LANG_ARIA: Record<Language, string> = {
  en: "Switch to Hindi",
  hi: "ਪੰਜਾਬੀ ਵਿੱਚ ਬਦਲੋ",
  pa: "Switch to English",
};

export function LanguageToggle() {
  const { lang, setLang } = useI18n();

  function handleClick() {
    const currentIdx = LANG_CYCLE.indexOf(lang);
    const nextIdx = (currentIdx + 1) % LANG_CYCLE.length;
    setLang(LANG_CYCLE[nextIdx]);
  }

  const isActive = lang !== "en";

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-label={LANG_ARIA[lang]}
      data-ocid="language-toggle"
      className="flex items-center gap-0.5 px-2 py-0.5 rounded-full text-xs font-bold transition-all duration-200 select-none"
      style={{
        background: isActive ? "#c9a84c" : "rgba(201,168,76,0.18)",
        color: isActive ? "#0f2040" : "#c9a84c",
        border: "1px solid #c9a84c",
        letterSpacing: "0.02em",
        lineHeight: 1.4,
      }}
    >
      {LANG_CYCLE.map((l, i) => (
        <span key={l}>
          {i > 0 && <span className="mx-0.5 opacity-50">|</span>}
          <span style={{ opacity: lang === l ? 1 : 0.55 }}>
            {LANG_LABELS[l]}
          </span>
        </span>
      ))}
    </button>
  );
}
