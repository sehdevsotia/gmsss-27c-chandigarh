import { b as useNavigate, j as jsxRuntimeExports, L as Link } from "./index-KnhBsJW7.js";
import { B as Button } from "./button-DGcz0U6E.js";
import { $ as $e } from "./index-C13oSouj.js";
import { u as useAuthStore } from "./authStore-B2vkxk9u.js";
import { S as Shield } from "./shield-C42GcRwv.js";
import { L as LogOut, a as LayoutDashboard, I as Image, U as UsersRound, C as Compass, M as Megaphone, b as LayoutList, S as Share2, c as Settings } from "./users-round-BoLox22d.js";
import { S as School } from "./school-CaoSFwYZ.js";
import { N as Newspaper } from "./newspaper-BDAFzHZh.js";
import { C as CalendarDays } from "./calendar-days-DNAE0or_.js";
import { B as BookOpen } from "./book-open-ByzdfoYW.js";
import { U as Users, E as ExternalLink } from "./useBackend-DAxSqeDc.js";
import { B as Building2 } from "./building-2-CvN8pQHz.js";
import { S as Star, N as Network, I as IndianRupee } from "./star-7Ks2CAM2.js";
import { F as FileText } from "./file-text-BcKJIG_f.js";
import { L as Library } from "./library-ddib6cU9.js";
import { S as ShieldCheck } from "./shield-check-BkZo2ANb.js";
import { F as FolderOpen } from "./folder-open-BV_Qx-nY.js";
import { G as GraduationCap } from "./graduation-cap-CgX-bNv6.js";
const adminNav = [
  { label: "Dashboard", href: "/admin", icon: LayoutDashboard },
  { label: "School Info", href: "/admin/school-info", icon: School },
  { label: "Principal", href: "/admin/principal", icon: Shield },
  { label: "News", href: "/admin/news", icon: Newspaper },
  { label: "Events", href: "/admin/events", icon: CalendarDays },
  { label: "Gallery", href: "/admin/gallery", icon: Image },
  { label: "Homework", href: "/admin/homework", icon: BookOpen },
  { label: "Staff", href: "/admin/staff", icon: Users },
  { label: "CBSE Links", href: "/admin/cbse-links", icon: ExternalLink },
  {
    label: "Infrastructure & Safety",
    href: "/admin/infrastructure",
    icon: Building2
  },
  { label: "Clubs", href: "/admin/clubs", icon: Star },
  { label: "NSS", href: "/admin/nss", icon: UsersRound },
  { label: "Scouts & Guides", href: "/admin/guide", icon: Compass },
  {
    label: "Public Disclosure",
    href: "/admin/mandatory-disclosure",
    icon: FileText
  },
  { label: "Cluster Head", href: "/admin/cluster-head", icon: Network },
  { label: "Enrolment", href: "/admin/enrolment", icon: Users },
  { label: "Fee Structure", href: "/admin/fee-structure", icon: IndianRupee },
  { label: "E-Library", href: "/admin/e-library", icon: Library },
  { label: "E-Magazine", href: "/admin/e-magazine", icon: Newspaper },
  { label: "School Safety", href: "/admin/safety", icon: ShieldCheck },
  { label: "Notice", href: "/admin/notice", icon: Megaphone },
  { label: "Quick Links Order", href: "/admin/quick-links", icon: LayoutList },
  { label: "Miscellaneous", href: "/admin/miscellaneous", icon: FolderOpen },
  { label: "Alumni Register", href: "/admin/alumni", icon: GraduationCap },
  { label: "Social Media", href: "/admin/social-media", icon: Share2 },
  { label: "School Highlights", href: "/admin/highlights", icon: Star },
  { label: "Settings", href: "/admin/settings", icon: Settings }
];
function AdminLayout({ title, children }) {
  const logout = useAuthStore((s) => s.logout);
  const navigate = useNavigate();
  function handleLogout() {
    logout();
    navigate({ to: "/" });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-h-screen flex flex-col bg-muted/30", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx($e, { position: "top-right", richColors: true }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "header",
      {
        className: "bg-primary text-primary-foreground border-b border-primary/80 shadow-subtle flex-shrink-0",
        "data-ocid": "admin-header",
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-4 py-3 flex items-center justify-between", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Shield, { className: "w-6 h-6 text-accent" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display font-bold text-base leading-none", children: "Admin Panel" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-primary-foreground/70", children: "GMSSS Sector 27C" })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Link,
              {
                to: "/",
                className: "text-xs text-primary-foreground/70 hover:text-accent transition-colors hidden sm:block",
                children: "← View Site"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Button,
              {
                variant: "outline",
                size: "sm",
                onClick: handleLogout,
                className: "text-xs border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10",
                "data-ocid": "admin-logout",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(LogOut, { className: "w-3.5 h-3.5 mr-1.5" }),
                  "Logout"
                ]
              }
            )
          ] })
        ] })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-1 overflow-hidden", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "aside",
        {
          className: "w-56 bg-card border-r border-border flex-shrink-0 hidden md:flex flex-col py-4 overflow-y-auto",
          "data-ocid": "admin-sidebar",
          children: /* @__PURE__ */ jsxRuntimeExports.jsx("nav", { className: "px-2 space-y-0.5", children: adminNav.map(({ label, href, icon: Icon }) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Link,
            {
              to: href,
              className: "admin-sidebar-link text-foreground hover:bg-muted hover:text-primary [&.active]:bg-primary/10 [&.active]:text-primary [&.active]:font-semibold",
              "data-ocid": `sidebar-${href.replace("/admin/", "").replace("/admin", "dashboard")}`,
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "w-4 h-4 flex-shrink-0" }),
                label
              ]
            },
            href
          )) })
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx("main", { className: "flex-1 overflow-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-6 max-w-5xl", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-2xl font-bold text-primary mb-6 gold-underline inline-block", children: title }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-5", children })
      ] }) })
    ] })
  ] });
}
export {
  AdminLayout as A
};
