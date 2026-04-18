import { r as reactExports, u as useTranslation, j as jsxRuntimeExports, L as Link, S as Skeleton } from "./index-KnhBsJW7.js";
import { B as Badge } from "./badge-B8iNt5_k.js";
import { B as Button } from "./button-DGcz0U6E.js";
import { L as Layout } from "./Layout-Ct4I93Vc.js";
import { c as createLucideIcon, l as useFacilities, m as useSafetyPledge, n as useSafetyDocuments } from "./useBackend-DAxSqeDc.js";
import { F as FlaskConical } from "./flask-conical-BzgDeSaD.js";
import { S as ShieldCheck } from "./shield-check-BkZo2ANb.js";
import { H as House } from "./house-CQnhP8BR.js";
import { C as ChevronRight } from "./chevron-right-Cp2q_CUZ.js";
import { B as Building2 } from "./building-2-CvN8pQHz.js";
import { D as Download } from "./download-Dj8oc7jU.js";
import { G as GraduationCap } from "./graduation-cap-CgX-bNv6.js";
import { F as FileText } from "./file-text-BcKJIG_f.js";
import "./index-BzM1XxH1.js";
import "./x-BFiRA8Rf.js";
import "./index-vInzXVBI.js";
import "./phone-B7PIUdCo.js";
import "./school-D6vQrKpx.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  [
    "path",
    {
      d: "M7 16.3c2.2 0 4-1.83 4-4.05 0-1.16-.57-2.26-1.71-3.19S7.29 6.75 7 5.3c-.29 1.45-1.14 2.84-2.29 3.76S3 11.1 3 12.25c0 2.22 1.8 4.05 4 4.05z",
      key: "1ptgy4"
    }
  ],
  [
    "path",
    {
      d: "M12.56 6.6A10.97 10.97 0 0 0 14 3.02c.5 2.5 2 4.9 4 6.5s3 3.5 3 5.5a6.98 6.98 0 0 1-11.91 4.97",
      key: "1sl1rz"
    }
  ]
];
const Droplets = createLucideIcon("droplets", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  [
    "path",
    {
      d: "M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z",
      key: "96xj49"
    }
  ]
];
const Flame = createLucideIcon("flame", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  [
    "path",
    {
      d: "m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3",
      key: "wmoenq"
    }
  ],
  ["path", { d: "M12 9v4", key: "juzpu7" }],
  ["path", { d: "M12 17h.01", key: "p32p05" }]
];
const TriangleAlert = createLucideIcon("triangle-alert", __iconNode);
function PhotoPlaceholder({ label }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "w-full h-36 rounded flex flex-col items-center justify-center gap-2",
      style: { background: "rgba(26,58,107,0.10)" },
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(FlaskConical, { className: "w-8 h-8", style: { color: "#1a3a6b" } }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-medium", style: { color: "#1a3a6b" }, children: label })
      ]
    }
  );
}
function isPlaceholderOrEmpty(url) {
  return !url || url === "/placeholder-lab.jpg" || url.trim() === "";
}
const DOC_ICONS = {
  water: Droplets,
  fire: Flame,
  cbse: GraduationCap,
  affiliation: GraduationCap
};
function getDocIcon(docType) {
  const key = docType.toLowerCase();
  for (const [k, icon] of Object.entries(DOC_ICONS)) {
    if (key.includes(k)) return icon;
  }
  return FileText;
}
function InfrastructurePage() {
  const [activeTab, setActiveTab] = reactExports.useState("labs");
  const { t } = useTranslation();
  const { data: facilities, isLoading: facilitiesLoading } = useFacilities();
  const { data: pledge, isLoading: pledgeLoading } = useSafetyPledge();
  const { data: safetyDocs, isLoading: docsLoading } = useSafetyDocuments();
  const sorted = [...facilities ?? []].sort(
    (a, b) => Number(a.order) - Number(b.order)
  );
  const TABS = [
    {
      key: "labs",
      label: t("infrastructure.labsWorkshops"),
      icon: FlaskConical
    },
    {
      key: "safety",
      label: t("infrastructure.schoolSafety"),
      icon: ShieldCheck
    }
  ];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(Layout, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "py-10 md:py-14",
        style: {
          background: "linear-gradient(135deg, #1a3a6b 60%, #1e4a8a 100%)"
        },
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto px-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("nav", { className: "flex items-center gap-1.5 text-xs text-white/60 mb-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Link,
              {
                to: "/",
                className: "hover:text-white/90 transition-colors flex items-center gap-1",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(House, { className: "w-3.5 h-3.5" }),
                  " ",
                  t("common.home")
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "w-3 h-3" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-white/90", children: t("infrastructure.breadcrumb") })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 mb-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: "w-11 h-11 rounded-full flex items-center justify-center flex-shrink-0",
                style: { background: "rgba(201,168,76,0.20)" },
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(Building2, { className: "w-6 h-6", style: { color: "#c9a84c" } })
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-2xl md:text-4xl font-display font-bold text-white", children: t("infrastructure.pageTitle") })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-white/70 text-sm md:text-base max-w-2xl mt-2", children: t("infrastructure.pageSubtitle") })
        ] })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "border-b sticky top-0 z-10 bg-background",
        style: { borderColor: "rgba(26,58,107,0.15)" },
        children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "container mx-auto px-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-0", children: TABS.map(({ key, label, icon: Icon }) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            type: "button",
            onClick: () => setActiveTab(key),
            className: `flex items-center gap-2 px-5 py-3.5 text-sm font-semibold border-b-2 transition-colors duration-200 ${activeTab === key ? "border-[#c9a84c] text-[#1a3a6b]" : "border-transparent text-muted-foreground hover:text-[#1a3a6b]"}`,
            "data-ocid": `infra-tab-${key}`,
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "w-4 h-4" }),
              label
            ]
          },
          key
        )) }) })
      }
    ),
    activeTab === "labs" && /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-background py-10 md:py-14", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto px-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "h2",
        {
          className: "text-xl md:text-2xl font-display font-bold mb-2",
          style: { color: "#1a3a6b" },
          children: t("infrastructure.labsTitle")
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: "w-14 h-1 rounded mb-8",
          style: { background: "#c9a84c" }
        }
      ),
      facilitiesLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid sm:grid-cols-2 gap-6", children: [1, 2, 3, 4].map((k) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-72 w-full rounded-lg" }, k)) }) : sorted.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center py-16 text-muted-foreground", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(FlaskConical, { className: "w-12 h-12 mx-auto mb-3 opacity-30" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-medium", children: t("infrastructure.noFacilities") })
      ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: "grid grid-cols-1 sm:grid-cols-2 gap-6",
          "data-ocid": "facilities-grid",
          children: sorted.map((facility) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "rounded-lg border overflow-hidden card-shadow",
              "data-ocid": `facility-card-${facility.id}`,
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "div",
                  {
                    className: "px-5 py-4 flex items-center justify-between gap-3",
                    style: { background: "#1a3a6b" },
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-bold text-white text-base leading-tight", children: facility.title }),
                      facility.category && /* @__PURE__ */ jsxRuntimeExports.jsx(
                        Badge,
                        {
                          className: "text-xs flex-shrink-0",
                          style: {
                            background: "rgba(201,168,76,0.25)",
                            color: "#c9a84c",
                            border: "1px solid rgba(201,168,76,0.4)"
                          },
                          children: facility.category
                        }
                      )
                    ]
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-4 bg-card", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-3 mb-4", children: [
                    isPlaceholderOrEmpty(facility.photo1Url) ? /* @__PURE__ */ jsxRuntimeExports.jsx(PhotoPlaceholder, { label: "View 1" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "img",
                      {
                        src: facility.photo1Url,
                        alt: `${facility.title} — View 1`,
                        className: "w-full h-36 object-cover rounded"
                      }
                    ),
                    isPlaceholderOrEmpty(facility.photo2Url) ? /* @__PURE__ */ jsxRuntimeExports.jsx(PhotoPlaceholder, { label: "View 2" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "img",
                      {
                        src: facility.photo2Url,
                        alt: `${facility.title} — View 2`,
                        className: "w-full h-36 object-cover rounded"
                      }
                    )
                  ] }),
                  facility.description && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground leading-relaxed", children: facility.description })
                ] })
              ]
            },
            facility.id.toString()
          ))
        }
      )
    ] }) }),
    activeTab === "safety" && /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-background py-10 md:py-14", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto px-4 max-w-3xl", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-10", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "h2",
          {
            className: "text-xl md:text-2xl font-display font-bold mb-2",
            style: { color: "#1a3a6b" },
            children: t("infrastructure.safetyPledge")
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "w-14 h-1 rounded mb-6",
            style: { background: "#c9a84c" }
          }
        ),
        pledgeLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-40 w-full rounded-lg" }) : (pledge == null ? void 0 : pledge.enabled) && pledge.text ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "rounded-lg p-6 border-2",
            style: {
              borderColor: "#1a3a6b",
              background: "rgba(26,58,107,0.04)"
            },
            "data-ocid": "safety-pledge-box",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-4", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  ShieldCheck,
                  {
                    className: "w-5 h-5 flex-shrink-0",
                    style: { color: "#c9a84c" }
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "span",
                  {
                    className: "font-bold text-sm uppercase tracking-wider",
                    style: { color: "#1a3a6b" },
                    children: t("infrastructure.safetyPledge")
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "p",
                {
                  className: "text-sm leading-loose whitespace-pre-wrap",
                  style: { color: "#1a3a6b" },
                  children: pledge.text
                }
              )
            ]
          }
        ) : /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "rounded-lg p-6 border text-center text-muted-foreground",
            "data-ocid": "safety-pledge-empty",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(TriangleAlert, { className: "w-8 h-8 mx-auto mb-2 opacity-30" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm", children: t("infrastructure.pledgeNotPublished") })
            ]
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "h2",
          {
            className: "text-xl md:text-2xl font-display font-bold mb-2",
            style: { color: "#1a3a6b" },
            children: t("infrastructure.safetyDocs")
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "w-14 h-1 rounded mb-6",
            style: { background: "#c9a84c" }
          }
        ),
        docsLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-4", children: [1, 2, 3].map((k) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-20 w-full rounded-lg" }, k)) }) : (safetyDocs ?? []).length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm text-center py-8", children: t("infrastructure.noDocs") }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-4", "data-ocid": "safety-docs-list", children: (safetyDocs ?? []).map((doc) => {
          const DocIcon = getDocIcon("");
          return /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "flex items-center justify-between gap-4 rounded-lg border bg-card p-4 card-shadow",
              "data-ocid": `safety-doc-${doc.id}`,
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 min-w-0", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "div",
                    {
                      className: "w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0",
                      style: { background: "rgba(26,58,107,0.10)" },
                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                        DocIcon,
                        {
                          className: "w-5 h-5",
                          style: { color: "#1a3a6b" }
                        }
                      )
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "p",
                      {
                        className: "font-semibold text-sm",
                        style: { color: "#1a3a6b" },
                        children: doc.titleEn
                      }
                    ),
                    !doc.enabled && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: t("infrastructure.notAvailable") })
                  ] })
                ] }),
                doc.enabled && doc.url ? /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Button,
                  {
                    asChild: true,
                    size: "sm",
                    className: "flex-shrink-0 font-semibold",
                    style: {
                      background: "#c9a84c",
                      color: "#1a3a6b"
                    },
                    "data-ocid": `download-doc-${doc.id}`,
                    children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      "a",
                      {
                        href: doc.url,
                        target: "_blank",
                        rel: "noopener noreferrer",
                        download: true,
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(Download, { className: "w-3.5 h-3.5 mr-1.5" }),
                          t("infrastructure.downloadPdf")
                        ]
                      }
                    )
                  }
                ) : /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground flex-shrink-0", children: doc.enabled ? t("infrastructure.notUploaded") : t("infrastructure.unavailable") })
              ]
            },
            doc.id.toString()
          );
        }) })
      ] })
    ] }) })
  ] });
}
export {
  InfrastructurePage as default
};
