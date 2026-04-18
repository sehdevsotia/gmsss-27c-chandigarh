import { u as useTranslation, j as jsxRuntimeExports, L as Link, S as Skeleton } from "./index-KnhBsJW7.js";
import { L as Layout } from "./Layout-Ct4I93Vc.js";
import { t as useEnrolment } from "./useBackend-DAxSqeDc.js";
import { H as House } from "./house-CQnhP8BR.js";
import "./x-BFiRA8Rf.js";
import "./index-vInzXVBI.js";
import "./phone-B7PIUdCo.js";
import "./school-D6vQrKpx.js";
function EnrolmentPage() {
  const { data: enrolment, isLoading } = useEnrolment();
  const { t } = useTranslation();
  const sorted = [...enrolment ?? []].sort(
    (a, b) => Number(a.id) - Number(b.id)
  );
  const totals = sorted.reduce(
    (acc, row) => ({
      boys: acc.boys + Number(row.boys),
      girls: acc.girls + Number(row.girls),
      total: acc.total + Number(row.total)
    }),
    { boys: 0, girls: 0, total: 0 }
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
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-white", children: t("enrolment.breadcrumb") })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-3xl md:text-4xl font-display font-bold text-white mb-3", children: t("enrolment.pageTitle") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "w-16 h-1 rounded mb-4",
              style: { background: "#c9a84c" }
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-white/80 text-base md:text-lg max-w-2xl", children: t("enrolment.pageSubtitle") })
        ] })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-background py-12 md:py-16", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "container mx-auto px-4 max-w-3xl", children: isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", children: ["e1", "e2", "e3", "e4", "e5", "e6", "e7", "e8"].map((k) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-12 w-full rounded" }, k)) }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "rounded-xl overflow-hidden border shadow-sm",
        "data-ocid": "enrolment-table",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "grid grid-cols-[1fr_1fr_6rem_6rem_6rem] gap-4 px-5 py-3 text-sm font-semibold text-white",
              style: { background: "#1a3a6b" },
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: t("enrolment.class") }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: t("enrolment.section") }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-right", children: t("enrolment.boys") }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-right", children: t("enrolment.girls") }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-right", children: t("enrolment.total") })
              ]
            }
          ),
          sorted.map((row, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "grid grid-cols-[1fr_1fr_6rem_6rem_6rem] gap-4 px-5 py-3 items-center border-b text-sm transition-colors",
              style: { background: idx % 2 === 0 ? "#ffffff" : "#f7f9fc" },
              "data-ocid": "enrolment-row",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium", style: { color: "#1a3a6b" }, children: row.className }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground", children: row.section }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-right text-foreground tabular-nums", children: Number(row.boys) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-right text-foreground tabular-nums", children: Number(row.girls) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "span",
                  {
                    className: "text-right font-semibold tabular-nums",
                    style: { color: "#1a3a6b" },
                    children: Number(row.total)
                  }
                )
              ]
            },
            row.id.toString()
          )),
          sorted.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "grid grid-cols-[1fr_1fr_6rem_6rem_6rem] gap-4 px-5 py-3.5 items-center text-sm font-bold",
              style: {
                background: "rgba(201,168,76,0.15)",
                borderTop: "2px solid #c9a84c"
              },
              "data-ocid": "enrolment-total-row",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { color: "#1a3a6b" }, children: t("enrolment.grandTotal") }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", {}),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "span",
                  {
                    className: "text-right tabular-nums",
                    style: { color: "#1a3a6b" },
                    children: totals.boys
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "span",
                  {
                    className: "text-right tabular-nums",
                    style: { color: "#1a3a6b" },
                    children: totals.girls
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "span",
                  {
                    className: "text-right tabular-nums",
                    style: { color: "#1a3a6b" },
                    children: totals.total
                  }
                )
              ]
            }
          ),
          sorted.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-5 py-10 text-center text-muted-foreground text-sm", children: t("enrolment.comingSoon") })
        ]
      }
    ) }) })
  ] });
}
export {
  EnrolmentPage as default
};
