import { b as useNavigate, j as jsxRuntimeExports, L as Link, S as Skeleton } from "./index-KnhBsJW7.js";
import { B as Button } from "./button-DGcz0U6E.js";
import { P as ProtectedRoute } from "./ProtectedRoute-Dg0SAADh.js";
import { a as useNews, b as useEvents, g as useAlbums, B as usePhotos, C as useHomework, j as useStaff, U as Users, E as ExternalLink } from "./useBackend-DAxSqeDc.js";
import { u as useAuthStore } from "./authStore-B2vkxk9u.js";
import { S as Shield } from "./shield-C42GcRwv.js";
import { L as LogOut, a as LayoutDashboard, I as Image, U as UsersRound, C as Compass, b as LayoutList, S as Share2, M as Megaphone, c as Settings } from "./users-round-BoLox22d.js";
import { N as Newspaper } from "./newspaper-BDAFzHZh.js";
import { C as CalendarDays } from "./calendar-days-DNAE0or_.js";
import { B as BookOpen } from "./book-open-ByzdfoYW.js";
import { S as School } from "./school-CaoSFwYZ.js";
import { S as Star, N as Network, I as IndianRupee } from "./star-7Ks2CAM2.js";
import { B as Building2 } from "./building-2-CvN8pQHz.js";
import { F as FileText } from "./file-text-BcKJIG_f.js";
import { L as Library } from "./library-ddib6cU9.js";
import { F as FolderOpen } from "./folder-open-BV_Qx-nY.js";
import "./index-BzM1XxH1.js";
const adminSections = [
  {
    label: "School Info",
    href: "/admin/school-info",
    icon: School,
    desc: "Update address, contact, about"
  },
  {
    label: "Principal's Message",
    href: "/admin/principal",
    icon: Shield,
    desc: "Edit principal's message & photo"
  },
  {
    label: "School Highlights",
    href: "/admin/highlights",
    icon: Star,
    desc: "Manage homepage highlight cards (founded, classes, etc.)"
  },
  {
    label: "News & Notices",
    href: "/admin/news",
    icon: Newspaper,
    desc: "Manage news, notices & circulars"
  },
  {
    label: "Events",
    href: "/admin/events",
    icon: CalendarDays,
    desc: "Upcoming & past events"
  },
  {
    label: "Gallery",
    href: "/admin/gallery",
    icon: Image,
    desc: "Albums & photos"
  },
  {
    label: "Homework",
    href: "/admin/homework",
    icon: BookOpen,
    desc: "Assignments by class (5–12)"
  },
  {
    label: "Staff Directory",
    href: "/admin/staff",
    icon: Users,
    desc: "Teachers & non-teaching staff"
  },
  {
    label: "CBSE Links",
    href: "/admin/cbse-links",
    icon: ExternalLink,
    desc: "Manage footer CBSE links"
  },
  {
    label: "Infrastructure & Safety",
    href: "/admin/infrastructure",
    icon: Building2,
    desc: "Labs, workshops, E-Magazine & safety docs"
  },
  {
    label: "Clubs",
    href: "/admin/clubs",
    icon: Star,
    desc: "Manage school clubs with photos"
  },
  {
    label: "NSS",
    href: "/admin/nss",
    icon: UsersRound,
    desc: "National Service Scheme info & photos"
  },
  {
    label: "Scouts & Guides",
    href: "/admin/guide",
    icon: Compass,
    desc: "Scouts & Guides info & photos"
  },
  {
    label: "Mandatory Public Disclosure",
    href: "/admin/mandatory-disclosure",
    icon: FileText,
    desc: "Upload & manage up to 15 PDF documents"
  },
  {
    label: "School as Cluster Head",
    href: "/admin/cluster-head",
    icon: Network,
    desc: "Cluster school list with principal & contact"
  },
  {
    label: "Class-wise Enrolment",
    href: "/admin/enrolment",
    icon: Users,
    desc: "Update boys, girls & total by class"
  },
  {
    label: "Fee Structure",
    href: "/admin/fee-structure",
    icon: IndianRupee,
    desc: "Set lumpsum fees for Classes 9–12 by category"
  },
  {
    label: "E-Library",
    href: "/admin/e-library",
    icon: Library,
    desc: "Manage digital library resources and links"
  },
  {
    label: "Quick Links Order",
    href: "/admin/quick-links",
    icon: LayoutList,
    desc: "Reorder and enable/disable quick link tabs"
  },
  {
    label: "Miscellaneous",
    href: "/admin/miscellaneous",
    icon: FolderOpen,
    desc: "Manage miscellaneous links and content"
  },
  {
    label: "Social Media Links",
    href: "/admin/social-media",
    icon: Share2,
    desc: "Update Instagram, YouTube, Facebook, X links"
  },
  {
    label: "Notice",
    href: "/admin/notice",
    icon: Megaphone,
    desc: "Manage the notice popup shown to site visitors"
  },
  {
    label: "Settings / Change Password",
    href: "/admin/settings",
    icon: Settings,
    desc: "Change admin username and password"
  }
];
function StatCard({
  label,
  value,
  loading,
  icon: Icon,
  href
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    Link,
    {
      to: href,
      className: "bg-card border border-border rounded p-4 flex items-center gap-3 hover:border-accent/40 transition-smooth card-shadow group",
      "data-ocid": `stat-${label.toLowerCase().replace(/\s+/g, "-")}`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-10 h-10 bg-primary/10 rounded flex items-center justify-center flex-shrink-0 group-hover:bg-accent/15 transition-colors", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "w-5 h-5 text-primary group-hover:text-accent transition-colors" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          loading ? /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-6 w-8 mb-1" }) : /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-2xl font-display font-bold text-primary leading-none", children: value }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5", children: label })
        ] })
      ]
    }
  );
}
function AdminDashboard() {
  const logout = useAuthStore((s) => s.logout);
  const navigate = useNavigate();
  const { data: news, isLoading: newsLoading } = useNews();
  const { data: events, isLoading: eventsLoading } = useEvents();
  const { data: albums, isLoading: albumsLoading } = useAlbums();
  const { data: photos, isLoading: photosLoading } = usePhotos();
  const { data: homework, isLoading: hwLoading } = useHomework();
  const { data: staff, isLoading: staffLoading } = useStaff();
  function handleLogout() {
    logout();
    navigate({ to: "/" });
  }
  const publishedNews = (news ?? []).filter((n) => n.isPublished).length;
  const upcomingEvents = (events ?? []).filter(
    (e) => e.status === "upcoming"
  ).length;
  return /* @__PURE__ */ jsxRuntimeExports.jsx(ProtectedRoute, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-h-screen bg-muted/30", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "header",
      {
        className: "bg-primary text-primary-foreground border-b border-primary/80 shadow-subtle",
        "data-ocid": "admin-header",
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto px-4 py-3 flex items-center justify-between", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Shield, { className: "w-6 h-6 text-accent" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display font-bold text-lg leading-none", children: "Admin Panel" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-primary-foreground/70", children: "GMSSS Sector 27C, Chandigarh" })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Link,
              {
                to: "/",
                className: "text-xs text-primary-foreground/70 hover:text-accent transition-colors",
                children: "View Site"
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
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto px-4 py-8", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-1", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(LayoutDashboard, { className: "w-5 h-5 text-accent" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-2xl font-bold text-primary", children: "Admin Dashboard" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm mb-8", children: "Welcome back. Manage all website content from here." }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-8", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-semibold text-sm text-muted-foreground uppercase tracking-wider mb-3", children: "Quick Stats" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3",
            "data-ocid": "admin-stats-grid",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                StatCard,
                {
                  label: "Published News",
                  value: publishedNews,
                  loading: newsLoading,
                  icon: Newspaper,
                  href: "/admin/news"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                StatCard,
                {
                  label: "Upcoming Events",
                  value: upcomingEvents,
                  loading: eventsLoading,
                  icon: CalendarDays,
                  href: "/admin/events"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                StatCard,
                {
                  label: "Albums",
                  value: (albums ?? []).length,
                  loading: albumsLoading,
                  icon: Image,
                  href: "/admin/gallery"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                StatCard,
                {
                  label: "Gallery Photos",
                  value: (photos ?? []).length,
                  loading: photosLoading,
                  icon: Image,
                  href: "/admin/gallery"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                StatCard,
                {
                  label: "Homework Items",
                  value: (homework ?? []).length,
                  loading: hwLoading,
                  icon: BookOpen,
                  href: "/admin/homework"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                StatCard,
                {
                  label: "Staff Members",
                  value: (staff ?? []).length,
                  loading: staffLoading,
                  icon: Users,
                  href: "/admin/staff"
                }
              )
            ]
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-semibold text-sm text-muted-foreground uppercase tracking-wider mb-3", children: "Manage Content" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: "grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4",
          "data-ocid": "admin-sections-grid",
          children: adminSections.map(({ label, href, icon: Icon, desc }) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Link,
            {
              to: href,
              className: "flex items-center gap-4 bg-card border border-border rounded p-5 card-shadow hover:border-accent/40 hover:shadow-card-lg transition-smooth group",
              "data-ocid": `admin-section-${href.replace("/admin/", "")}`,
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-11 h-11 bg-primary/10 rounded flex items-center justify-center flex-shrink-0 group-hover:bg-accent/15 transition-colors", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "w-5 h-5 text-primary group-hover:text-accent transition-colors" }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold text-foreground text-sm", children: label }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5 leading-tight", children: desc })
                ] })
              ]
            },
            href
          ))
        }
      )
    ] })
  ] }) });
}
export {
  AdminDashboard as default
};
