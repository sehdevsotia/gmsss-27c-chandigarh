import { u as useTranslation, a as useI18n, j as jsxRuntimeExports, S as Skeleton } from "./index-KnhBsJW7.js";
import { C as Card, b as CardHeader, c as CardTitle, a as CardContent } from "./card-Dk0ZuZPv.js";
import { c as createLucideIcon, u as useSchoolInfo } from "./useBackend-DAxSqeDc.js";
import { L as Layout } from "./Layout-Ct4I93Vc.js";
import { B as BookOpen } from "./book-open-ByzdfoYW.js";
import { E as Eye } from "./eye-CXpZobxo.js";
import { A as Award } from "./award-CxgoANol.js";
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
const __iconNode = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["circle", { cx: "12", cy: "12", r: "6", key: "1vlfrh" }],
  ["circle", { cx: "12", cy: "12", r: "2", key: "1c9p78" }]
];
const Target = createLucideIcon("target", __iconNode);
function AboutSkeleton() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-12", children: ["ab1", "ab2", "ab3"].map((k) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-7 w-48" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-full" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-full" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-3/4" })
  ] }, k)) });
}
function AboutPage() {
  var _a;
  const { data: school, isLoading } = useSchoolInfo();
  const { t } = useTranslation();
  const { lang } = useI18n();
  const cap = lang.charAt(0).toUpperCase() + lang.slice(1);
  const achievements = ((_a = (school == null ? void 0 : school[`achievements${cap}`]) ?? (school == null ? void 0 : school.achievementsEn) ?? "") == null ? void 0 : _a.split("\n").map((a) => a.trim()).filter(Boolean)) ?? [];
  const DEFAULT_ACHIEVEMENTS = [
    "Consistently achieved 95%+ pass percentage in Class 10 and Class 12 CBSE Board Examinations",
    "National merit scholarship recipients every year from Classes 8 through 12",
    "State-level winners in Science Olympiad and Mathematics competitions",
    "Best Government School Award by Chandigarh Administration for academic excellence",
    "Outstanding performance in sports — winners at inter-school athletics championships",
    "School has produced engineers, doctors, administrators, and national-level athletes"
  ];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(Layout, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "py-10 border-b border-border",
        style: { background: "oklch(var(--primary))" },
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto px-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-3xl font-bold text-white mb-1", children: t("about.pageTitle") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm", style: { color: "oklch(var(--accent))" }, children: t("about.pageSubtitle") })
        ] })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-background", children: isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "container mx-auto px-4 py-12", children: /* @__PURE__ */ jsxRuntimeExports.jsx(AboutSkeleton, {}) }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "py-12 bg-background", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto px-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 mb-6", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "h-10 w-10 rounded-lg flex items-center justify-center shrink-0",
              style: { background: "oklch(var(--primary) / 0.1)" },
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                BookOpen,
                {
                  className: "h-5 w-5",
                  style: { color: "oklch(var(--primary))" }
                }
              )
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "h2",
            {
              className: "font-display text-2xl font-bold gold-underline",
              style: { color: "oklch(var(--primary))" },
              children: t("about.schoolHistory")
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-w-4xl", children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-foreground leading-relaxed whitespace-pre-line", children: (school == null ? void 0 : school.aboutText) || t("about.defaultHistory") }) })
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "section",
        {
          className: "py-12",
          style: { background: "oklch(var(--muted) / 0.4)" },
          children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto px-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 mb-8", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  className: "h-10 w-10 rounded-lg flex items-center justify-center shrink-0",
                  style: { background: "oklch(var(--primary) / 0.1)" },
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Eye,
                    {
                      className: "h-5 w-5",
                      style: { color: "oklch(var(--primary))" }
                    }
                  )
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "h2",
                {
                  className: "font-display text-2xl font-bold gold-underline",
                  style: { color: "oklch(var(--primary))" },
                  children: t("about.visionMission")
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Card,
                {
                  className: "card-shadow border-t-4",
                  style: { borderTopColor: "oklch(var(--primary))" },
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(CardHeader, { className: "pb-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardTitle, { className: "flex items-center gap-2 text-lg", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        Eye,
                        {
                          className: "h-5 w-5 shrink-0",
                          style: { color: "oklch(var(--primary))" }
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "span",
                        {
                          className: "font-display",
                          style: { color: "oklch(var(--primary))" },
                          children: t("about.ourVision")
                        }
                      )
                    ] }) }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground leading-relaxed text-sm", children: ((school == null ? void 0 : school[`vision${cap}`]) ?? (school == null ? void 0 : school.visionEn)) || t("about.defaultVision") }) })
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Card,
                {
                  className: "card-shadow border-t-4",
                  style: { borderTopColor: "oklch(var(--accent))" },
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(CardHeader, { className: "pb-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardTitle, { className: "flex items-center gap-2 text-lg", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        Target,
                        {
                          className: "h-5 w-5 shrink-0",
                          style: { color: "oklch(var(--accent))" }
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "span",
                        {
                          className: "font-display",
                          style: { color: "oklch(var(--primary))" },
                          children: t("about.ourMission")
                        }
                      )
                    ] }) }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground leading-relaxed text-sm", children: ((school == null ? void 0 : school[`mission${cap}`]) ?? (school == null ? void 0 : school.missionEn)) || t("about.defaultMission") }) })
                  ]
                }
              )
            ] })
          ] })
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "py-12 bg-background", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto px-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 mb-8", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "h-10 w-10 rounded-lg flex items-center justify-center shrink-0",
              style: { background: "oklch(var(--accent) / 0.15)" },
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                Award,
                {
                  className: "h-5 w-5",
                  style: { color: "oklch(var(--accent))" }
                }
              )
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "h2",
            {
              className: "font-display text-2xl font-bold gold-underline",
              style: { color: "oklch(var(--primary))" },
              children: t("about.achievements")
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "max-w-3xl space-y-3", children: (achievements.length > 0 ? achievements : DEFAULT_ACHIEVEMENTS).map((item) => /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { className: "flex items-start gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "span",
            {
              className: "mt-2 h-2 w-2 rounded-full shrink-0",
              style: { background: "oklch(var(--accent))" }
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground leading-relaxed", children: item })
        ] }, item)) })
      ] }) })
    ] }) })
  ] });
}
export {
  AboutPage as default
};
