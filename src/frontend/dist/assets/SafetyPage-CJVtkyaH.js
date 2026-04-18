import { u as useTranslation, a as useI18n, j as jsxRuntimeExports, S as Skeleton } from "./index-KnhBsJW7.js";
import { B as Button } from "./button-DGcz0U6E.js";
import { C as Card, a as CardContent } from "./card-Dk0ZuZPv.js";
import { L as Layout, p as pick } from "./Layout-Ct4I93Vc.js";
import { n as useSafetyDocuments, m as useSafetyPledge, E as ExternalLink } from "./useBackend-DAxSqeDc.js";
import { c as convertGoogleDriveUrl } from "./driveUtils-ZA6i_EB4.js";
import { S as ShieldCheck } from "./shield-check-BkZo2ANb.js";
import { F as FileText } from "./file-text-BcKJIG_f.js";
import { D as Download } from "./download-Dj8oc7jU.js";
import "./index-BzM1XxH1.js";
import "./x-BFiRA8Rf.js";
import "./index-vInzXVBI.js";
import "./phone-B7PIUdCo.js";
import "./school-D6vQrKpx.js";
function driveToDownload(url) {
  try {
    const converted = convertGoogleDriveUrl(url, "pdf");
    const idMatch = converted.match(/(?:\/d\/|id=)([-\w]{25,})/);
    if (idMatch)
      return `https://drive.google.com/uc?export=download&id=${idMatch[1]}`;
  } catch {
  }
  return url;
}
function extractTitleAndYear(doc, lang) {
  const localizedTitle = pick(doc.titleEn, doc.titleHi, doc.titlePa, lang);
  if (doc.year) return { baseTitle: localizedTitle, year: doc.year };
  const m = localizedTitle.match(/^(.*)\s+\((\d{4})\)$/);
  if (m) return { baseTitle: m[1], year: m[2] };
  return { baseTitle: localizedTitle, year: "" };
}
function SafetyPage() {
  const { t } = useTranslation();
  const { lang } = useI18n();
  const { data: docs, isLoading: docsLoading } = useSafetyDocuments();
  const { data: pledge, isLoading: pledgeLoading } = useSafetyPledge();
  const enabledDocs = (docs ?? []).filter((d) => d.enabled);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(Layout, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-primary text-primary-foreground py-10", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto px-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 mb-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(ShieldCheck, { className: "w-8 h-8 text-accent" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-3xl font-bold", children: t("infrastructure.schoolSafety") })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-primary-foreground/75 text-lg", children: t("infrastructure.safetySubtitle") })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-background py-12", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto px-4 max-w-3xl space-y-10", children: [
      pledgeLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-28 w-full" }) : (pledge == null ? void 0 : pledge.enabled) && pledge.text ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "rounded-xl p-6 border-l-4",
          style: {
            background: "rgba(26,58,107,0.05)",
            borderColor: "#c9a84c"
          },
          "data-ocid": "safety.pledge_section",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                ShieldCheck,
                {
                  className: "w-5 h-5 flex-shrink-0",
                  style: { color: "#1a3a6b" }
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "h2",
                {
                  className: "font-display font-bold text-lg",
                  style: { color: "#1a3a6b" },
                  children: t("infrastructure.safetyPledge")
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-foreground leading-relaxed whitespace-pre-line text-sm", children: pledge.text })
          ]
        }
      ) : null,
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-6", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            FileText,
            {
              className: "w-6 h-6 flex-shrink-0",
              style: { color: "#1a3a6b" }
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "h2",
            {
              className: "font-display font-bold text-2xl",
              style: { color: "#1a3a6b" },
              children: t("infrastructure.safetyDocs")
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "flex-1 h-0.5 ml-3 rounded",
              style: { background: "#c9a84c" }
            }
          )
        ] }),
        docsLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", children: [1, 2, 3].map((k) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-20 w-full" }, k)) }) : enabledDocs.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { "data-ocid": "safety.empty_state", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "py-12 text-center", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(ShieldCheck, { className: "w-12 h-12 mx-auto mb-3 text-muted-foreground/30" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground font-medium", children: t("infrastructure.noDocs") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-1", children: "Safety documents will appear here once published by the admin." })
        ] }) }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", "data-ocid": "safety.docs_list", children: enabledDocs.map((doc, idx) => {
          const { baseTitle, year } = extractTitleAndYear(doc, lang);
          return /* @__PURE__ */ jsxRuntimeExports.jsx(
            Card,
            {
              className: "border hover:shadow-md transition-shadow duration-200",
              "data-ocid": `safety.item.${idx + 1}`,
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { className: "py-4 px-5", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-4", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "div",
                  {
                    className: "flex-shrink-0 w-12 h-12 rounded-full flex items-center justify-center",
                    style: { background: "rgba(26,58,107,0.08)" },
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                      FileText,
                      {
                        className: "w-5 h-5",
                        style: { color: "#1a3a6b" }
                      }
                    )
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 flex-wrap", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "p",
                      {
                        className: "font-semibold text-sm md:text-base",
                        style: { color: "#1a3a6b" },
                        children: baseTitle
                      }
                    ),
                    year && /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "span",
                      {
                        className: "text-xs font-bold px-2 py-0.5 rounded-full flex-shrink-0",
                        style: {
                          background: "rgba(201,168,76,0.15)",
                          color: "#7a5000",
                          border: "1px solid rgba(201,168,76,0.45)"
                        },
                        children: year
                      }
                    )
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground mt-0.5", children: [
                    "Safety Document #",
                    idx + 1
                  ] })
                ] }),
                doc.url ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2 flex-shrink-0", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Button,
                    {
                      asChild: true,
                      size: "sm",
                      variant: "outline",
                      className: "text-xs border-primary/30 text-primary hover:bg-primary/5",
                      "data-ocid": `safety.view_button.${idx + 1}`,
                      children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                        "a",
                        {
                          href: doc.url,
                          target: "_blank",
                          rel: "noopener noreferrer",
                          children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsx(ExternalLink, { className: "w-3.5 h-3.5 mr-1.5" }),
                            "View"
                          ]
                        }
                      )
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Button,
                    {
                      asChild: true,
                      size: "sm",
                      className: "text-xs",
                      style: {
                        background: "#1a3a6b",
                        color: "#fff"
                      },
                      "data-ocid": `safety.download_button.${idx + 1}`,
                      children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                        "a",
                        {
                          href: driveToDownload(doc.url),
                          target: "_blank",
                          rel: "noopener noreferrer",
                          children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsx(Download, { className: "w-3.5 h-3.5 mr-1.5" }),
                            t("common.download")
                          ]
                        }
                      )
                    }
                  )
                ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground italic", children: t("infrastructure.notUploaded") })
              ] }) })
            },
            doc.id.toString()
          );
        }) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "p",
        {
          className: "text-sm text-muted-foreground text-center mt-4",
          "data-ocid": "safety.note",
          children: t("infrastructure.safetyContactNote")
        }
      )
    ] }) })
  ] });
}
export {
  SafetyPage as default
};
