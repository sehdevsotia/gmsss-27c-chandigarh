import { u as useTranslation, j as jsxRuntimeExports, L as Link, S as Skeleton } from "./index-KnhBsJW7.js";
import { L as Layout } from "./Layout-Ct4I93Vc.js";
import { v as useFeeStructure } from "./useBackend-DAxSqeDc.js";
import { H as House } from "./house-CQnhP8BR.js";
import "./x-BFiRA8Rf.js";
import "./index-vInzXVBI.js";
import "./phone-B7PIUdCo.js";
import "./school-D6vQrKpx.js";
const FLAT_CLASSES = ["9", "10"];
const STREAM_CLASSES = ["11", "12"];
const STREAMS = ["Arts", "Science", "Vocational"];
const BASE_CATEGORIES = [
  "Gen Boy",
  "SC Boy",
  "OBC Boy",
  "Gen Girl",
  "SC Girl",
  "OBC Girl"
];
function groupByClass(entries) {
  const map = {};
  for (const e of entries) {
    const cls = e.class;
    if (!map[cls]) map[cls] = {};
    map[cls][e.category] = Number(e.amount);
  }
  return map;
}
function FlatFeeTable({
  cls,
  clsData,
  t
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 mb-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: "w-2 h-8 rounded-full",
          style: { background: "#c9a84c" }
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "h2",
        {
          className: "text-xl font-display font-bold",
          style: { color: "#1a3a6b" },
          children: [
            t("feeStructure.class"),
            " ",
            cls
          ]
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "rounded-xl overflow-hidden border shadow-sm",
        "data-ocid": `fee-table-class-${cls}`,
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "flex items-center text-sm font-semibold text-white",
              style: { background: "#1a3a6b" },
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1 px-4 py-3", children: t("feeStructure.category") }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-4 py-3 text-right w-36", children: t("feeStructure.annualFee") })
              ]
            }
          ),
          BASE_CATEGORIES.map((cat, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "flex items-center justify-between px-4 py-3 text-sm border-b transition-colors",
              style: { background: idx % 2 === 0 ? "#ffffff" : "#f7f9fc" },
              "data-ocid": `fee-row-${cls}-${cat.replace(/\s+/g, "-").toLowerCase()}`,
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium", style: { color: "#1a3a6b" }, children: cat }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "span",
                  {
                    className: "font-bold tabular-nums text-base",
                    style: { color: "#1a3a6b" },
                    children: [
                      "₹",
                      (clsData[cat] ?? 0).toLocaleString("en-IN")
                    ]
                  }
                )
              ]
            },
            cat
          ))
        ]
      }
    )
  ] });
}
function StreamFeeTable({
  cls,
  clsData,
  t
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 mb-5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: "w-2 h-8 rounded-full",
          style: { background: "#c9a84c" }
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "h2",
        {
          className: "text-xl font-display font-bold",
          style: { color: "#1a3a6b" },
          children: [
            t("feeStructure.class"),
            " ",
            cls
          ]
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-6", "data-ocid": `fee-table-class-${cls}`, children: STREAMS.map((stream) => {
      const streamKey = stream.toLowerCase();
      const streamLabel = t(`feeStructure.streams.${streamKey}`);
      return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "flex items-center gap-2 mb-0 px-3 py-2 rounded-t-lg",
            style: {
              background: "rgba(201,168,76,0.15)",
              borderLeft: "3px solid #c9a84c"
            },
            children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "span",
              {
                className: "font-semibold text-sm",
                style: { color: "#7a5f1a" },
                children: [
                  streamLabel,
                  " ",
                  t("feeStructure.streams.stream")
                ]
              }
            )
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-b-xl overflow-hidden border shadow-sm", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "flex items-center text-sm font-semibold text-white",
              style: { background: "#1a3a6b" },
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1 px-4 py-2.5", children: t("feeStructure.category") }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-4 py-2.5 text-right w-36", children: t("feeStructure.annualFee") })
              ]
            }
          ),
          BASE_CATEGORIES.map((cat, idx) => {
            const streamKey2 = `${stream} - ${cat}`;
            const amount = clsData[streamKey2] !== void 0 ? clsData[streamKey2] : clsData[cat] ?? 0;
            return /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                className: "flex items-center justify-between px-4 py-3 text-sm border-b transition-colors",
                style: {
                  background: idx % 2 === 0 ? "#ffffff" : "#f7f9fc"
                },
                "data-ocid": `fee-row-${cls}-${stream.toLowerCase()}-${cat.replace(/\s+/g, "-").toLowerCase()}`,
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "span",
                    {
                      className: "font-medium",
                      style: { color: "#1a3a6b" },
                      children: cat
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "span",
                    {
                      className: "font-bold tabular-nums text-base",
                      style: { color: "#1a3a6b" },
                      children: [
                        "₹",
                        amount.toLocaleString("en-IN")
                      ]
                    }
                  )
                ]
              },
              cat
            );
          })
        ] })
      ] }, stream);
    }) })
  ] });
}
function FeeStructurePage() {
  const { data: entries, isLoading } = useFeeStructure();
  const { t } = useTranslation();
  const grouped = groupByClass(entries ?? []);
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
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-white", children: t("feeStructure.breadcrumb") })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-3xl md:text-4xl font-display font-bold text-white mb-3", children: t("feeStructure.pageTitle") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "w-16 h-1 rounded mb-4",
              style: { background: "#c9a84c" }
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-white/80 text-base md:text-lg max-w-2xl", children: t("feeStructure.pageSubtitle") })
        ] })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-background py-12 md:py-16", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto px-4 max-w-5xl", children: [
      isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-8", children: ["9", "10", "11", "12"].map((c) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-8 w-40 mb-3" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-48 w-full rounded" })
      ] }, c)) }) : (entries ?? []).length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "text-center py-16 text-muted-foreground",
          "data-ocid": "fee-empty-state",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-medium text-base", children: t("feeStructure.comingSoon") }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm mt-1", children: t("feeStructure.contactOffice") })
          ]
        }
      ) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-10", "data-ocid": "fee-structure-tables", children: [
        FLAT_CLASSES.map((cls) => {
          const clsData = grouped[cls];
          if (!clsData) return null;
          return /* @__PURE__ */ jsxRuntimeExports.jsx(FlatFeeTable, { cls, clsData, t }, cls);
        }),
        STREAM_CLASSES.map((cls) => {
          const clsData = grouped[cls] ?? {};
          return /* @__PURE__ */ jsxRuntimeExports.jsx(StreamFeeTable, { cls, clsData, t }, cls);
        })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "mt-10 rounded-lg p-4 text-sm border",
          style: {
            background: "rgba(201,168,76,0.08)",
            borderColor: "rgba(201,168,76,0.3)",
            color: "#5a4010"
          },
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: "Note:" }),
            " ",
            t("feeStructure.note"),
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "a",
              {
                href: "https://www.schooleducation.chd.gov.in",
                target: "_blank",
                rel: "noopener noreferrer",
                className: "underline font-medium",
                style: { color: "#1a3a6b" },
                children: t("feeStructure.smisPortal")
              }
            ),
            "."
          ]
        }
      )
    ] }) })
  ] });
}
export {
  FeeStructurePage as default
};
