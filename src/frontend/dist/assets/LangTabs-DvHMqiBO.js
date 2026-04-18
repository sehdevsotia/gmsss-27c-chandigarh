import { r as reactExports, j as jsxRuntimeExports } from "./index-KnhBsJW7.js";
const TABS = [
  { lang: "en", label: "English" },
  { lang: "hi", label: "हिंदी" },
  { lang: "pa", label: "ਪੰਜਾਬੀ" }
];
function LangTabs({ children }) {
  const [active, setActive] = reactExports.useState("en");
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-0 mb-4 border-b border-border", children: TABS.map((tab) => /* @__PURE__ */ jsxRuntimeExports.jsx(
      "button",
      {
        type: "button",
        onClick: () => setActive(tab.lang),
        className: "px-4 py-2 text-sm font-semibold transition-all rounded-t-md -mb-px border border-b-0",
        style: active === tab.lang ? {
          background: "#1a3a6b",
          color: "#c9a84c",
          borderColor: "#1a3a6b"
        } : {
          background: "transparent",
          color: "#555",
          borderColor: "transparent"
        },
        "data-ocid": `lang-tab-${tab.lang}`,
        children: tab.label
      },
      tab.lang
    )) }),
    children(active)
  ] });
}
function langPlaceholder(lang, field) {
  if (lang === "en") return `Required — enter ${field} in English`;
  if (lang === "hi") return `Optional — enter ${field} in Hindi (हिंदी)`;
  return `Optional — enter ${field} in Punjabi (ਪੰਜਾਬੀ)`;
}
export {
  LangTabs as L,
  langPlaceholder as l
};
