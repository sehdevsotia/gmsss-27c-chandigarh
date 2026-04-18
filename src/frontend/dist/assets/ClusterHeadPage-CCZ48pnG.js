import { u as useTranslation, j as jsxRuntimeExports, L as Link, S as Skeleton } from "./index-KnhBsJW7.js";
import { L as Layout } from "./Layout-Ct4I93Vc.js";
import { s as useClusterSchools } from "./useBackend-DAxSqeDc.js";
import { H as House } from "./house-CQnhP8BR.js";
import { S as School } from "./school-CaoSFwYZ.js";
import { P as Phone } from "./phone-B7PIUdCo.js";
import "./x-BFiRA8Rf.js";
import "./index-vInzXVBI.js";
import "./school-D6vQrKpx.js";
function ClusterHeadPage() {
  const { data: schools, isLoading } = useClusterSchools();
  const { t } = useTranslation();
  const sorted = [...schools ?? []].sort(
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
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-white", children: t("clusterHead.breadcrumb") })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-3xl md:text-4xl font-display font-bold text-white mb-3", children: t("clusterHead.pageTitle") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "w-16 h-1 rounded mb-4",
              style: { background: "#c9a84c" }
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-white/80 text-base md:text-lg max-w-2xl", children: t("clusterHead.pageSubtitle") })
        ] })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-background py-12 md:py-16", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "container mx-auto px-4 max-w-5xl", children: isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", children: ["s1", "s2", "s3", "s4", "s5"].map((k) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-14 w-full rounded" }, k)) }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "rounded-xl overflow-hidden border shadow-sm",
        "data-ocid": "cluster-table",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "grid grid-cols-[3rem_1fr_1fr_1fr] gap-4 px-5 py-3 text-sm font-semibold text-white",
              style: { background: "#1a3a6b" },
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: t("clusterHead.serialNo") }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: t("clusterHead.schoolName") }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: t("clusterHead.principalName") }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: t("clusterHead.contactNo") })
              ]
            }
          ),
          sorted.map((school, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "grid grid-cols-[3rem_1fr_1fr_1fr] gap-4 px-5 py-4 items-center border-b last:border-b-0 text-sm transition-colors",
              style: { background: idx % 2 === 0 ? "#ffffff" : "#f7f9fc" },
              "data-ocid": "cluster-school-row",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground font-medium", children: idx + 1 }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-2 min-w-0", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    School,
                    {
                      className: "w-4 h-4 mt-0.5 flex-shrink-0",
                      style: { color: "#1a3a6b" }
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "span",
                    {
                      className: "font-medium leading-snug",
                      style: { color: "#1a3a6b" },
                      children: school.schoolName
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground", children: school.principalName }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Phone, { className: "w-3.5 h-3.5 flex-shrink-0 text-muted-foreground" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground", children: school.contactNo })
                ] })
              ]
            },
            school.id.toString()
          )),
          sorted.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-5 py-10 text-center text-muted-foreground text-sm", children: t("clusterHead.comingSoon") })
        ]
      }
    ) }) })
  ] });
}
export {
  ClusterHeadPage as default
};
