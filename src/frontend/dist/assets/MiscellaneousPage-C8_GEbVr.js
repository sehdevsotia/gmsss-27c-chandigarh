import { u as useTranslation, a as useI18n, j as jsxRuntimeExports, S as Skeleton } from "./index-KnhBsJW7.js";
import { p as pick, L as Layout } from "./Layout-Ct4I93Vc.js";
import { y as useMiscellaneous, E as ExternalLink } from "./useBackend-DAxSqeDc.js";
import { F as FolderOpen } from "./folder-open-BV_Qx-nY.js";
import { L as Link2 } from "./link-2-B2m2jiYF.js";
import "./x-BFiRA8Rf.js";
import "./index-vInzXVBI.js";
import "./phone-B7PIUdCo.js";
import "./school-D6vQrKpx.js";
function MiscellaneousPage() {
  const { data, isLoading } = useMiscellaneous();
  const { t } = useTranslation();
  const { lang } = useI18n();
  const description = data ? pick(data.descriptionEn, data.descriptionHi, data.descriptionPa, lang) : "";
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(Layout, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "py-10 md:py-14",
        style: {
          background: "linear-gradient(135deg, #1a3a6b 0%, #0f2040 100%)"
        },
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto px-4 text-center", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "inline-flex items-center justify-center w-16 h-16 rounded-full mb-4",
              style: {
                background: "rgba(201,168,76,0.18)",
                border: "2px solid #c9a84c"
              },
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(FolderOpen, { className: "w-8 h-8", style: { color: "#c9a84c" } })
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "h1",
            {
              className: "font-display text-3xl md:text-4xl font-bold mb-2",
              style: { color: "#c9a84c" },
              children: t("miscellaneous.pageTitle")
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-white/70 text-base max-w-xl mx-auto", children: t("miscellaneous.pageSubtitle") })
        ] })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-background py-12 md:py-16", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "container mx-auto px-4 max-w-3xl", children: isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-5 w-full" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-5 w-4/5" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-5 w-3/5" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-8 space-y-3", children: ["a", "b", "c"].map((k) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-14 w-full rounded-lg" }, k)) })
    ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      description && description.trim() !== "" ? /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: "mb-10 text-foreground leading-relaxed text-base border-l-4 pl-4",
          style: { borderColor: "#c9a84c" },
          children: description.split("\n\n").filter(Boolean).map((para, i) => (
            // biome-ignore lint/suspicious/noArrayIndexKey: paragraph order is stable
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mb-3 last:mb-0", children: para }, i)
          ))
        }
      ) : /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground italic mb-10", children: t("miscellaneous.noDescription") }),
      (data == null ? void 0 : data.links) && data.links.length > 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "h2",
          {
            className: "font-display text-xl font-bold mb-5 flex items-center gap-2",
            style: { color: "#1a3a6b" },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Link2, { className: "w-5 h-5", style: { color: "#c9a84c" } }),
              t("miscellaneous.usefulLinks")
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "space-y-3", "data-ocid": "misc-links-list", children: data.links.map((link, i) => (
          // biome-ignore lint/suspicious/noArrayIndexKey: link order is stable
          /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "a",
            {
              href: link.url,
              target: "_blank",
              rel: "noopener noreferrer",
              className: "flex items-center gap-3 p-4 rounded-lg border-2 transition-all duration-200 hover:shadow-md group",
              style: {
                borderColor: "#c9a84c",
                background: "rgba(201,168,76,0.06)"
              },
              "data-ocid": `misc-link-${i}`,
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "div",
                  {
                    className: "flex-shrink-0 w-9 h-9 rounded-full flex items-center justify-center",
                    style: { background: "rgba(201,168,76,0.18)" },
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                      ExternalLink,
                      {
                        className: "w-4 h-4",
                        style: { color: "#1a3a6b" }
                      }
                    )
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0 flex-1", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "p",
                    {
                      className: "font-semibold text-sm leading-tight group-hover:underline",
                      style: { color: "#1a3a6b" },
                      children: link.linkLabel
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5 truncate", children: link.url })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  ExternalLink,
                  {
                    className: "flex-shrink-0 w-4 h-4 opacity-40 group-hover:opacity-80 transition-opacity",
                    style: { color: "#1a3a6b" }
                  }
                )
              ]
            }
          ) }, i)
        )) })
      ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "flex flex-col items-center py-14 text-center rounded-lg border-2 border-dashed",
          style: { borderColor: "#c9a84c30" },
          "data-ocid": "misc-empty-state",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              FolderOpen,
              {
                className: "w-12 h-12 mb-3 opacity-30",
                style: { color: "#1a3a6b" }
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "p",
              {
                className: "font-semibold text-base",
                style: { color: "#1a3a6b" },
                children: t("miscellaneous.noLinks")
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm mt-1", children: t("miscellaneous.resourcesWillAppear") })
          ]
        }
      )
    ] }) }) })
  ] });
}
export {
  MiscellaneousPage as default
};
