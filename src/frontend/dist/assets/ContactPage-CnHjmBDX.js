import { u as useTranslation, j as jsxRuntimeExports, S as Skeleton } from "./index-KnhBsJW7.js";
import { C as Card, a as CardContent } from "./card-Dk0ZuZPv.js";
import { u as useSchoolInfo } from "./useBackend-DAxSqeDc.js";
import { L as Layout, M as MapPin, a as Mail } from "./Layout-Ct4I93Vc.js";
import { P as Phone } from "./phone-B7PIUdCo.js";
import "./x-BFiRA8Rf.js";
import "./index-vInzXVBI.js";
import "./school-D6vQrKpx.js";
function ContactSkeleton() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 lg:grid-cols-2 gap-8", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-4", children: ["c1", "c2", "c3"].map((k) => /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { className: "card-shadow", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "p-5 flex items-start gap-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-10 w-10 rounded-lg shrink-0" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 space-y-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-20" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-5 w-48" })
      ] })
    ] }) }, k)) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-80 rounded-lg" })
  ] });
}
function ContactCard({ icon: Icon, label, value, href }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Card,
    {
      className: "card-shadow border border-border hover:shadow-md transition-smooth",
      "data-ocid": "contact-info-card",
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "p-5 flex items-start gap-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "h-10 w-10 rounded-lg flex items-center justify-center shrink-0",
            style: { background: "oklch(var(--primary) / 0.1)" },
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              Icon,
              {
                className: "h-5 w-5",
                style: { color: "oklch(var(--primary))" }
              }
            )
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-0.5", children: label }),
          href ? /* @__PURE__ */ jsxRuntimeExports.jsx(
            "a",
            {
              href,
              className: "text-sm font-medium break-words transition-colors duration-200 hover:underline",
              style: { color: "oklch(var(--primary))" },
              children: value
            }
          ) : /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium text-foreground leading-relaxed break-words", children: value })
        ] })
      ] })
    }
  );
}
function ContactPage() {
  const { data: school, isLoading } = useSchoolInfo();
  const { t } = useTranslation();
  const address = (school == null ? void 0 : school.address) || "Sector 27C, Chandigarh – 160027";
  const phone = (school == null ? void 0 : school.phone) || "0172-2655320";
  const email = (school == null ? void 0 : school.email) || "gmsss27c@gmail.com";
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(Layout, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "py-10 border-b border-border",
        style: { background: "oklch(var(--primary))" },
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto px-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-3xl font-bold text-white mb-1", children: t("contact.pageTitle") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm", style: { color: "oklch(var(--accent))" }, children: t("contact.pageSubtitle") })
        ] })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-background", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "container mx-auto px-4 py-10", children: isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(ContactSkeleton, {}) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 lg:grid-cols-2 gap-8 items-start", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-6", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: "w-1 h-6 rounded",
                style: { background: "oklch(var(--accent))" }
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "h2",
              {
                className: "font-display text-xl font-bold",
                style: { color: "oklch(var(--primary))" },
                children: t("contact.getInTouch")
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground ml-3 mt-1", children: t("contact.getInTouchDesc") })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          ContactCard,
          {
            icon: MapPin,
            label: t("contact.address"),
            value: address
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          ContactCard,
          {
            icon: Phone,
            label: t("contact.phone"),
            value: phone,
            href: `tel:${phone}`
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          ContactCard,
          {
            icon: Mail,
            label: t("contact.email"),
            value: email,
            href: `mailto:${email}`
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Card,
          {
            className: "card-shadow border",
            style: {
              borderColor: "oklch(var(--accent) / 0.3)",
              background: "oklch(var(--accent) / 0.05)"
            },
            children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "p-5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "h3",
                {
                  className: "font-display font-semibold text-sm uppercase tracking-wider mb-3",
                  style: { color: "oklch(var(--primary))" },
                  children: t("contact.officeHours")
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5 text-sm", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: t("contact.monFri") }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium text-foreground", children: "8:00 AM – 2:30 PM" })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: t("contact.saturday") }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium text-foreground", children: "8:00 AM – 12:30 PM" })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: t("contact.sundayHolidays") }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium text-foreground", children: t("contact.closed") })
                ] })
              ] })
            ] })
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-6", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "w-1 h-6 rounded",
              style: { background: "oklch(var(--accent))" }
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "h2",
            {
              className: "font-display text-xl font-bold",
              style: { color: "oklch(var(--primary))" },
              children: t("contact.ourLocation")
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "rounded-lg overflow-hidden border border-border card-shadow",
            style: { height: "360px" },
            "data-ocid": "map-placeholder",
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              "iframe",
              {
                title: "School Location Map",
                src: "https://maps.google.com/maps?q=Government+Model+Senior+Secondary+School+Sector+27C+Chandigarh&output=embed&z=15",
                className: "w-full h-full",
                loading: "lazy",
                referrerPolicy: "no-referrer-when-downgrade"
              }
            )
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "rounded-lg p-4 border",
            style: {
              background: "oklch(var(--primary) / 0.04)",
              borderColor: "oklch(var(--primary) / 0.15)"
            },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "p",
                {
                  className: "font-display font-bold text-base mb-0.5",
                  style: { color: "oklch(var(--primary))" },
                  children: (school == null ? void 0 : school.name) || "Govt. Model Sr. Sec. School, Sector 27C, Chandigarh"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: address })
            ]
          }
        )
      ] })
    ] }) }) })
  ] });
}
export {
  ContactPage as default
};
