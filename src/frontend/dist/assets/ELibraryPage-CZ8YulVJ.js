import { u as useTranslation, j as jsxRuntimeExports, L as Link, S as Skeleton } from "./index-KnhBsJW7.js";
import { B as Button } from "./button-DGcz0U6E.js";
import { L as Layout } from "./Layout-Ct4I93Vc.js";
import { w as useELibraryPortal, E as ExternalLink } from "./useBackend-DAxSqeDc.js";
import { H as House } from "./house-CQnhP8BR.js";
import { B as BookOpen } from "./book-open-ByzdfoYW.js";
import { L as Library } from "./library-ddib6cU9.js";
import { C as Clock } from "./clock-DKi5g1Pf.js";
import "./index-BzM1XxH1.js";
import "./x-BFiRA8Rf.js";
import "./index-vInzXVBI.js";
import "./phone-B7PIUdCo.js";
import "./school-D6vQrKpx.js";
const PUBLIC_LIBRARIES = [
  {
    name: "NCERT ePathshala",
    url: "https://epathshala.nic.in/process.php?id=students&type=eTextbooks&ln=en",
    desc: "Free NCERT textbooks for Classes 1–12, flipbooks, audio-visual resources in multiple languages"
  },
  {
    name: "NCERT Official eBooks",
    url: "https://ncert.nic.in/ebooks.php?ln=",
    desc: "Official NCERT PDF and ePub books for all classes and subjects, free to download"
  },
  {
    name: "National Digital Library of India (NDLI)",
    url: "https://www.ndl.gov.in/",
    desc: "Over 2 crore educational resources — books, videos, audiobooks, question papers across all subjects and languages"
  },
  {
    name: "DIKSHA — Digital Infrastructure for Knowledge Sharing",
    url: "https://diksha.gov.in/exploreasstudent",
    desc: "National platform for school education — textbooks, videos, courses and interactive content for all boards"
  },
  {
    name: "CBSE Academic",
    url: "https://cbseacademic.nic.in/",
    desc: "CBSE curriculum resources, sample papers, study material and academic documents for students"
  },
  {
    name: "e-PG Pathshala",
    url: "https://epgp.inflibnet.ac.in/",
    desc: "Post-Graduate level e-content, modules and study material across disciplines — free access"
  },
  {
    name: "SWAYAM — Free Online Courses",
    url: "https://swayam.gov.in/",
    desc: "Free online courses by top Indian teachers — school to university level, multiple subjects available"
  },
  {
    name: "PM eVIDYA",
    url: "https://www.pmvidya.gov.in/",
    desc: "Government of India initiative for free digital education through TV, radio and online channels"
  },
  {
    name: "Open Library (Internet Archive)",
    url: "https://openlibrary.org/",
    desc: "Millions of free books available to read online or borrow — classic and modern literature for all ages"
  },
  {
    name: "Project Gutenberg",
    url: "https://www.gutenberg.org/",
    desc: "Over 75,000 free eBooks — classic literature, fiction, history and science, no registration needed"
  },
  {
    name: "Rashtriya e-Pustakalaya (NCERT)",
    url: "https://ncert.nic.in/",
    desc: "Free digital library by NCERT — textbooks, supplementary materials and resources for teachers and students"
  },
  {
    name: "KVS e-Granthalaya",
    url: "https://eg4.nic.in/kvs/OPAC/",
    desc: "Kendriya Vidyalaya library network — NCERT books, free internet resources and study material"
  }
];
function ELibraryPage() {
  var _a, _b;
  const { data: portal, isLoading } = useELibraryPortal();
  const { t } = useTranslation();
  const portalUrl = ((_a = portal == null ? void 0 : portal.url) == null ? void 0 : _a.trim()) ?? "";
  const portalName = ((_b = portal == null ? void 0 : portal.name) == null ? void 0 : _b.trim()) || "School E-Library";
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
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-white", children: "Gyan" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-4 mb-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: "flex-shrink-0 w-14 h-14 rounded-full flex items-center justify-center",
                style: { background: "rgba(201,168,76,0.2)" },
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(BookOpen, { className: "w-7 h-7", style: { color: "#c9a84c" } })
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-3xl md:text-4xl font-display font-bold text-white leading-tight", children: "Gyan" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "p",
                {
                  className: "text-sm md:text-base font-semibold",
                  style: { color: "#c9a84c" },
                  children: "Gyan the Knowledge"
                }
              )
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "w-16 h-1 rounded mb-4",
              style: { background: "#c9a84c" }
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-white/80 text-base md:text-lg max-w-2xl", children: "Free Educational Resources for Students — curated digital libraries, government eBooks and open-access knowledge platforms" })
        ] })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-background py-12 md:py-16", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto px-4 max-w-5xl space-y-14", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-6", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Library,
            {
              className: "w-6 h-6 flex-shrink-0",
              style: { color: "#1a3a6b" }
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "h2",
            {
              className: "font-display font-bold text-xl",
              style: { color: "#1a3a6b" },
              children: "School E-Library"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "flex-1 h-0.5 ml-3 rounded",
              style: { background: "#c9a84c" }
            }
          )
        ] }),
        isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-28 w-full rounded-xl" }) : portalUrl ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "rounded-xl p-7 border-2 flex flex-col sm:flex-row items-center gap-6",
            style: {
              background: "linear-gradient(135deg, rgba(26,58,107,0.07), rgba(201,168,76,0.06))",
              borderColor: "rgba(201,168,76,0.5)"
            },
            "data-ocid": "elibrary-portal",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  className: "flex-shrink-0 w-16 h-16 rounded-full flex items-center justify-center",
                  style: { background: "rgba(26,58,107,0.1)" },
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(Library, { className: "w-8 h-8", style: { color: "#1a3a6b" } })
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 text-center sm:text-left", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "h3",
                  {
                    className: "text-lg font-display font-bold mb-1",
                    style: { color: "#1a3a6b" },
                    children: portalName
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mb-4", children: "Access the school's digital library — textbooks, resources and study material selected by GMSSS Sector 27C." }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "a",
                  {
                    href: portalUrl,
                    target: "_blank",
                    rel: "noopener noreferrer",
                    "data-ocid": "elibrary-portal-btn",
                    children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      Button,
                      {
                        className: "font-semibold text-sm",
                        style: { background: "#c9a84c", color: "#1a3a6b" },
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(ExternalLink, { className: "w-4 h-4 mr-2" }),
                          "Open School E-Library"
                        ]
                      }
                    )
                  }
                )
              ] })
            ]
          }
        ) : /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "rounded-xl p-7 border-2 flex flex-col sm:flex-row items-center gap-6",
            style: {
              background: "linear-gradient(135deg, rgba(26,58,107,0.05), rgba(201,168,76,0.04))",
              borderColor: "rgba(201,168,76,0.35)"
            },
            "data-ocid": "elibrary-portal-pending",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  className: "flex-shrink-0 w-16 h-16 rounded-full flex items-center justify-center",
                  style: { background: "rgba(201,168,76,0.12)" },
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "w-8 h-8", style: { color: "#c9a84c" } })
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 text-center sm:text-left", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "h3",
                  {
                    className: "text-lg font-display font-bold mb-2",
                    style: { color: "#1a3a6b" },
                    children: "School E-Library — Coming Soon"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm mb-1", style: { color: "#7a6020" }, children: "The school e-library link will appear here when published by the admin." }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm", style: { color: "#7a6020" }, children: "You can use the public libraries below for reading." })
              ] })
            ]
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { id: "public-libraries", "data-ocid": "elibrary-public-links", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-6", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            BookOpen,
            {
              className: "w-6 h-6 flex-shrink-0",
              style: { color: "#1a3a6b" }
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "h2",
            {
              className: "font-display font-bold text-xl",
              style: { color: "#1a3a6b" },
              children: "Public Libraries & Free Resources"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "flex-1 h-0.5 ml-3 rounded",
              style: { background: "#c9a84c" }
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5", children: PUBLIC_LIBRARIES.map((lib, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "flex flex-col rounded-xl border-2 overflow-hidden transition-shadow duration-200 hover:shadow-lg",
            style: {
              borderColor: "#1a3a6b",
              borderTopWidth: "4px"
            },
            "data-ocid": `public-lib-${idx + 1}`,
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 px-4 pt-4 pb-3", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "p",
                  {
                    className: "font-bold text-sm leading-snug mb-2",
                    style: { color: "#1a3a6b" },
                    children: lib.name
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground leading-relaxed", children: lib.desc })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-4 pb-4 pt-1", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                "a",
                {
                  href: lib.url,
                  target: "_blank",
                  rel: "noopener noreferrer",
                  className: "block w-full",
                  children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "button",
                    {
                      type: "button",
                      className: "w-full flex items-center justify-center gap-2 py-2 px-3 rounded-lg text-xs font-semibold transition-all hover:opacity-90 active:scale-95",
                      style: {
                        background: "#c9a84c",
                        color: "#1a3a6b"
                      },
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(ExternalLink, { className: "w-3.5 h-3.5" }),
                        "Visit Library"
                      ]
                    }
                  )
                }
              ) })
            ]
          },
          lib.url
        )) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "rounded-lg p-4 text-sm border",
          style: {
            background: "rgba(201,168,76,0.08)",
            borderColor: "rgba(201,168,76,0.3)",
            color: "#5a4010"
          },
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: "Note:" }),
            " All public library links above are external government and open-access platforms. For any library-related queries, please contact the school office at",
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Link,
              {
                to: "/contact",
                style: { color: "#1a3a6b" },
                className: "underline font-medium",
                children: "our Contact page"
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
  ELibraryPage as default
};
