import { u as useTranslation, a as useI18n, j as jsxRuntimeExports, L as Link, S as Skeleton } from "./index-KnhBsJW7.js";
import { L as Layout, p as pick } from "./Layout-Ct4I93Vc.js";
import { r as useDisclosureDocs } from "./useBackend-DAxSqeDc.js";
import { H as House } from "./house-CQnhP8BR.js";
import { F as FileText } from "./file-text-BcKJIG_f.js";
import { D as Download } from "./download-Dj8oc7jU.js";
import "./x-BFiRA8Rf.js";
import "./index-vInzXVBI.js";
import "./phone-B7PIUdCo.js";
import "./school-D6vQrKpx.js";
function MandatoryDisclosurePage() {
  const { data: docs, isLoading } = useDisclosureDocs();
  const { t } = useTranslation();
  const { lang } = useI18n();
  const sorted = [...docs ?? []].sort(
    (a, b) => Number(a.order) - Number(b.order)
  );
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(Layout, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "py-10 md:py-14",
        style: {
          background: "linear-gradient(135deg, #1a3a6b 60%, #1e4a8a 100%)"
        },
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto px-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("nav", { className: "flex items-center gap-2 text-white/60 text-sm mb-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Link,
              {
                to: "/",
                className: "hover:text-white transition-colors flex items-center gap-1",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(House, { className: "w-3 h-3" }),
                  " ",
                  t("common.home")
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "/" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-white", children: t("disclosure.breadcrumb") })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-3xl md:text-4xl font-display font-bold text-white mb-3", children: t("disclosure.pageTitle") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "w-16 h-1 rounded mb-4",
              style: { background: "#c9a84c" }
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-white/80 text-base md:text-lg max-w-2xl", children: t("disclosure.pageSubtitle") })
        ] })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-background py-12 md:py-16", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "container mx-auto px-4 max-w-4xl", children: isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", children: ["d1", "d2", "d3", "d4", "d5", "d6"].map((k) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-14 w-full rounded" }, k)) }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "rounded-xl overflow-hidden border shadow-sm",
        "data-ocid": "disclosure-table",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "grid grid-cols-[3rem_1fr_10rem] gap-4 px-5 py-3 text-sm font-semibold text-white",
              style: { background: "#1a3a6b" },
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: t("disclosure.serialNo") }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: t("disclosure.documentName") }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-center", children: t("disclosure.download") })
              ]
            }
          ),
          sorted.map((doc, idx) => {
            var _a;
            const docLabel = pick(
              doc.docLabelEn,
              doc.docLabelHi,
              doc.docLabelPa,
              lang
            );
            return /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                className: "grid grid-cols-[3rem_1fr_10rem] gap-4 px-5 py-3.5 items-center border-b last:border-b-0 text-sm transition-colors",
                style: {
                  background: idx % 2 === 0 ? "#ffffff" : "#f7f9fc"
                },
                "data-ocid": "disclosure-row",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground font-medium", children: idx + 1 }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 min-w-0", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      FileText,
                      {
                        className: "w-4 h-4 flex-shrink-0",
                        style: { color: "#1a3a6b" }
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "span",
                      {
                        className: "font-medium truncate",
                        style: { color: "#1a3a6b" },
                        children: docLabel
                      }
                    )
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex justify-center", children: ((_a = doc.pdfUrl) == null ? void 0 : _a.trim()) ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "a",
                    {
                      href: doc.pdfUrl,
                      target: "_blank",
                      rel: "noopener noreferrer",
                      className: "inline-flex items-center gap-1.5 px-3 py-1.5 rounded text-xs font-semibold transition-all duration-200 hover:opacity-90",
                      style: { background: "#c9a84c", color: "#1a3a6b" },
                      "data-ocid": "download-pdf-btn",
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(Download, { className: "w-3 h-3" }),
                        t("disclosure.downloadBtn")
                      ]
                    }
                  ) : /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground", children: t("disclosure.notUploaded") }) })
                ]
              },
              doc.id.toString()
            );
          }),
          sorted.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-5 py-10 text-center text-muted-foreground text-sm", children: t("disclosure.comingSoon") })
        ]
      }
    ) }) })
  ] });
}
export {
  MandatoryDisclosurePage as default
};
