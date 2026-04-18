import { u as useTranslation, j as jsxRuntimeExports, S as Skeleton } from "./index-KnhBsJW7.js";
import { B as Button } from "./button-DGcz0U6E.js";
import { C as Card, b as CardHeader, a as CardContent, c as CardTitle } from "./card-Dk0ZuZPv.js";
import { k as useCbseLinks, E as ExternalLink } from "./useBackend-DAxSqeDc.js";
import { L as Layout } from "./Layout-Ct4I93Vc.js";
import { G as GraduationCap } from "./graduation-cap-CgX-bNv6.js";
import { L as Link2 } from "./link-2-B2m2jiYF.js";
import "./index-BzM1XxH1.js";
import "./x-BFiRA8Rf.js";
import "./index-vInzXVBI.js";
import "./phone-B7PIUdCo.js";
import "./school-D6vQrKpx.js";
const DEFAULT_LINKS = [
  {
    id: BigInt(1),
    order: BigInt(1),
    title: "CBSE Official Website",
    url: "https://www.cbse.gov.in",
    description: "Central Board of Secondary Education official portal for circulars, notifications, and exam information."
  },
  {
    id: BigInt(2),
    order: BigInt(2),
    title: "CBSE Results Portal",
    url: "https://cbseresults.nic.in",
    description: "Check Class 10 and Class 12 board examination results and mark sheets."
  },
  {
    id: BigInt(3),
    order: BigInt(3),
    title: "CBSE Academic Website",
    url: "https://cbseacademic.nic.in",
    description: "Curriculum, syllabus, sample papers, and academic resources for all CBSE classes."
  },
  {
    id: BigInt(4),
    order: BigInt(4),
    title: "DigiLocker",
    url: "https://www.digilocker.gov.in",
    description: "Access your digital mark sheets, certificates, and government documents securely."
  },
  {
    id: BigInt(5),
    order: BigInt(5),
    title: "CBSE Pariksha Sangam",
    url: "https://parikshasangam.cbse.gov.in",
    description: "CBSE's integrated examination management portal for schools and students."
  },
  {
    id: BigInt(6),
    order: BigInt(6),
    title: "National Scholarship Portal",
    url: "https://scholarships.gov.in",
    description: "Apply for national scholarships and check scholarship status for eligible students."
  }
];
function LinkCardSkeleton() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "card-shadow", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(CardHeader, { className: "pb-2", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-6 w-48" }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "space-y-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-full" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-3/4" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-9 w-24" })
    ] })
  ] });
}
function CbseLinkCard({ link }) {
  const { t } = useTranslation();
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    Card,
    {
      className: "card-shadow hover:shadow-md transition-smooth border border-border border-t-[3px]",
      style: { borderTopColor: "oklch(var(--accent))" },
      "data-ocid": "cbse-link-card",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(CardHeader, { className: "pb-2", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardTitle, { className: "flex items-center gap-2 text-base", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Link2,
            {
              className: "h-4 w-4 shrink-0",
              style: { color: "oklch(var(--accent))" }
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "span",
            {
              className: "font-display font-semibold leading-tight",
              style: { color: "oklch(var(--primary))" },
              children: link.title
            }
          )
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "space-y-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground leading-relaxed", children: link.description }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { asChild: true, size: "sm", "data-ocid": "cbse-link-visit", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "a",
              {
                href: link.url,
                target: "_blank",
                rel: "noopener noreferrer",
                className: "flex items-center gap-1.5",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(ExternalLink, { className: "h-3.5 w-3.5" }),
                  t("cbse.visit")
                ]
              }
            ) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground truncate max-w-[200px]", children: link.url })
          ] })
        ] })
      ]
    }
  );
}
function CbseLinksPage() {
  const { data: links, isLoading } = useCbseLinks();
  const { t } = useTranslation();
  const sorted = [...links ?? []].sort((a, b) => Number(a.order - b.order));
  const displayLinks = sorted.length > 0 ? sorted : DEFAULT_LINKS;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(Layout, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "py-10 border-b border-border",
        style: { background: "oklch(var(--primary))" },
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto px-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-3xl font-bold text-white mb-1", children: t("cbse.pageTitle") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm", style: { color: "oklch(var(--accent))" }, children: t("cbse.pageSubtitle") })
        ] })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-background", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto px-4 py-10", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "rounded-lg p-5 mb-8 flex items-start gap-4 border",
          style: {
            background: "oklch(var(--primary) / 0.04)",
            borderColor: "oklch(var(--primary) / 0.2)"
          },
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: "h-10 w-10 rounded-full flex items-center justify-center shrink-0 mt-0.5",
                style: { background: "oklch(var(--primary) / 0.1)" },
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                  GraduationCap,
                  {
                    className: "h-5 w-5",
                    style: { color: "oklch(var(--primary))" }
                  }
                )
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-semibold text-foreground mb-1", children: t("cbse.aboutResources") }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground leading-relaxed", children: t("cbse.aboutDesc") })
            ] })
          ]
        }
      ),
      isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6", children: ["l1", "l2", "l3", "l4", "l5", "l6"].map((k) => /* @__PURE__ */ jsxRuntimeExports.jsx(LinkCardSkeleton, {}, k)) }) : /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6",
          "data-ocid": "cbse-links-grid",
          children: displayLinks.map((link) => /* @__PURE__ */ jsxRuntimeExports.jsx(CbseLinkCard, { link }, link.id.toString()))
        }
      )
    ] }) })
  ] });
}
export {
  CbseLinksPage as default
};
