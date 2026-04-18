import { u as useTranslation, a as useI18n, j as jsxRuntimeExports, S as Skeleton } from "./index-KnhBsJW7.js";
import { p as pick, L as Layout } from "./Layout-Ct4I93Vc.js";
import { d as usePrincipalMessage } from "./useBackend-DAxSqeDc.js";
import { C as CircleUserRound } from "./circle-user-round-DojDVOeT.js";
import "./x-BFiRA8Rf.js";
import "./index-vInzXVBI.js";
import "./phone-B7PIUdCo.js";
import "./school-D6vQrKpx.js";
function PrincipalPage() {
  const { data: principal, isLoading } = usePrincipalMessage();
  const { t } = useTranslation();
  const { lang } = useI18n();
  const principalName = principal ? pick(principal.nameEn, principal.nameHi, principal.namePa, lang) : "Principal";
  const principalDesignation = principal ? pick(
    principal.designationEn,
    principal.designationHi,
    principal.designationPa,
    lang
  ) : "Principal";
  const principalMessage = principal ? pick(principal.messageEn, principal.messageHi, principal.messagePa, lang) : "";
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(Layout, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "py-10 md:py-14 text-center",
        style: {
          background: "linear-gradient(135deg, #1a3a6b 0%, #0f2347 100%)"
        },
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-3xl md:text-4xl font-display font-bold text-white mb-2", children: t("principal.pageTitle") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "w-16 h-1 mx-auto rounded",
              style: { background: "#c9a84c" }
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-white/70 text-sm mt-3", children: t("principal.pageSubtitle") })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-background py-12 md:py-16", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "container mx-auto px-4 max-w-4xl", children: isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col md:flex-row gap-8 items-center md:items-start", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "w-48 h-48 rounded-full flex-shrink-0" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 space-y-4 w-full", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-8 w-48" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-32" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-full" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-full" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-3/4" })
      ] })
    ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col md:flex-row gap-8 md:gap-12 items-center md:items-start", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-shrink-0 flex flex-col items-center text-center", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "w-44 h-44 rounded-full overflow-hidden border-4 shadow-md",
            style: { borderColor: "#c9a84c" },
            children: (principal == null ? void 0 : principal.photoUrl) ? /* @__PURE__ */ jsxRuntimeExports.jsx(
              "img",
              {
                src: principal.photoUrl,
                alt: `Principal ${principalName}`,
                className: "w-full h-full object-cover no-save",
                onContextMenu: (e) => e.preventDefault(),
                onDragStart: (e) => e.preventDefault()
              }
            ) : /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: "w-full h-full flex items-center justify-center",
                style: { background: "rgba(26,58,107,0.08)" },
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                  CircleUserRound,
                  {
                    className: "w-20 h-20",
                    style: { color: "#1a3a6b" }
                  }
                )
              }
            )
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "p",
          {
            className: "mt-4 font-display font-bold text-lg",
            style: { color: "#1a3a6b" },
            children: principalName
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-1", children: principalDesignation }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "p",
          {
            className: "text-xs font-medium mt-1 uppercase tracking-widest",
            style: { color: "#c9a84c" },
            children: t("principal.schoolName")
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "h2",
          {
            className: "text-2xl md:text-3xl font-display font-bold mb-1 gold-underline inline-block",
            style: { color: "#1a3a6b" },
            children: t("principal.greeting")
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "mt-6 space-y-4 text-foreground leading-relaxed border-l-4 pl-5",
            style: { borderColor: "#c9a84c" },
            children: [
              principalMessage.split("\n\n").filter(Boolean).map((para, i) => (
                // biome-ignore lint/suspicious/noArrayIndexKey: paragraph order is stable
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm md:text-base", children: para }, i)
              )),
              (!principalMessage || principalMessage.trim() === "") && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm md:text-base text-muted-foreground italic", children: t("principal.noMessage") })
            ]
          }
        )
      ] })
    ] }) }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "py-8 text-center", style: { background: "#f0f4f9" }, children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground italic max-w-xl mx-auto px-4", children: t("principal.quote") }) })
  ] });
}
export {
  PrincipalPage as default
};
