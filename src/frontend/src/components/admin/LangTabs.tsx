import { useState } from "react";

type Lang = "en" | "hi" | "pa";

const TABS: { lang: Lang; label: string }[] = [
  { lang: "en", label: "English" },
  { lang: "hi", label: "हिंदी" },
  { lang: "pa", label: "ਪੰਜਾਬੀ" },
];

interface LangTabsProps {
  children: (lang: Lang) => React.ReactNode;
}

/** Renders EN/HI/PA tabs. Passes the active language to children as a render prop. */
export function LangTabs({ children }: LangTabsProps) {
  const [active, setActive] = useState<Lang>("en");

  return (
    <div>
      <div className="flex gap-0 mb-4 border-b border-border">
        {TABS.map((tab) => (
          <button
            key={tab.lang}
            type="button"
            onClick={() => setActive(tab.lang)}
            className="px-4 py-2 text-sm font-semibold transition-all rounded-t-md -mb-px border border-b-0"
            style={
              active === tab.lang
                ? {
                    background: "#1a3a6b",
                    color: "#c9a84c",
                    borderColor: "#1a3a6b",
                  }
                : {
                    background: "transparent",
                    color: "#555",
                    borderColor: "transparent",
                  }
            }
            data-ocid={`lang-tab-${tab.lang}`}
          >
            {tab.label}
          </button>
        ))}
      </div>
      {children(active)}
    </div>
  );
}

/** Helper: returns placeholder text for a given lang */
export function langPlaceholder(lang: Lang, field: string): string {
  if (lang === "en") return `Required — enter ${field} in English`;
  if (lang === "hi") return `Optional — enter ${field} in Hindi (हिंदी)`;
  return `Optional — enter ${field} in Punjabi (ਪੰਜਾਬੀ)`;
}

export type { Lang };
