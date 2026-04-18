import { a as useI18n, r as reactExports, j as jsxRuntimeExports, u as useTranslation, L as Link, e as useRouterState } from "./index-KnhBsJW7.js";
import { c as createLucideIcon, a0 as useNotice, a1 as useSocialMediaLinks, E as ExternalLink, z as useActor, U as Users, A as createActor } from "./useBackend-DAxSqeDc.js";
import { X } from "./x-BFiRA8Rf.js";
import { S as SiX, a as SiFacebook, b as SiYoutube, c as SiInstagram } from "./index-vInzXVBI.js";
import { P as Phone } from "./phone-B7PIUdCo.js";
import { N as NAV_LINKS } from "./school-D6vQrKpx.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$3 = [
  ["rect", { width: "20", height: "14", x: "2", y: "5", rx: "2", key: "ynyp8z" }],
  ["line", { x1: "2", x2: "22", y1: "10", y2: "10", key: "1b3vmo" }]
];
const CreditCard = createLucideIcon("credit-card", __iconNode$3);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  ["path", { d: "m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7", key: "132q7q" }],
  ["rect", { x: "2", y: "4", width: "20", height: "16", rx: "2", key: "izxlao" }]
];
const Mail = createLucideIcon("mail", __iconNode$2);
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
      d: "M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0",
      key: "1r0f0z"
    }
  ],
  ["circle", { cx: "12", cy: "10", r: "3", key: "ilqhr7" }]
];
const MapPin = createLucideIcon("map-pin", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M4 12h16", key: "1lakjw" }],
  ["path", { d: "M4 18h16", key: "19g7jn" }],
  ["path", { d: "M4 6h16", key: "1o0s65" }]
];
const Menu = createLucideIcon("menu", __iconNode);
function pick(en, hi, pa, lang) {
  if (lang === "hi") return (hi == null ? void 0 : hi.trim()) ? hi : en;
  if (lang === "pa") return (pa == null ? void 0 : pa.trim()) ? pa : en;
  return en;
}
const SESSION_KEY = "notice_dismissed";
const FONT_SIZE_MAP = {
  small: "0.875rem",
  medium: "1rem",
  large: "1.125rem",
  "extra-large": "1.3rem"
};
const FONT_FAMILY_MAP = {
  "sans-serif": "system-ui, sans-serif",
  serif: "Georgia, serif",
  monospace: "'Courier New', monospace",
  cursive: "cursive"
};
const CANVAS_SIZE_MAP = {
  small: { maxWidth: "380px", minHeight: "260px" },
  medium: { maxWidth: "595px", minHeight: "380px" },
  large: { maxWidth: "760px", minHeight: "500px" }
};
function NoticePopup() {
  const { data: notice } = useNotice();
  const { lang } = useI18n();
  const [visible, setVisible] = reactExports.useState(false);
  const dialogRef = reactExports.useRef(null);
  reactExports.useEffect(() => {
    if (!notice) return;
    if (!notice.isEnabled) return;
    const dismissed = sessionStorage.getItem(SESSION_KEY);
    if (dismissed) return;
    setVisible(true);
  }, [notice]);
  reactExports.useEffect(() => {
    if (!visible) return;
    function onKeyDown(e) {
      if (e.key === "Escape") handleClose();
    }
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [visible]);
  function handleClose() {
    sessionStorage.setItem(SESSION_KEY, "1");
    setVisible(false);
  }
  if (!visible || !(notice == null ? void 0 : notice.isEnabled)) return null;
  const fontSize = FONT_SIZE_MAP[notice.fontSize ?? "large"] ?? "1.125rem";
  const fontColor = notice.fontColor ?? "#1a1a1a";
  const isBold = notice.isBold ?? true;
  const isItalic = notice.isItalic ?? false;
  const isUnderline = notice.isUnderline ?? false;
  const fontFamily = FONT_FAMILY_MAP[notice.fontFamily ?? "sans-serif"] ?? "system-ui, sans-serif";
  const textAlign = notice.textAlign ?? "left";
  const canvasSize = CANVAS_SIZE_MAP[notice.canvasSize ?? "medium"] ?? CANVAS_SIZE_MAP.medium;
  const imageUrl = notice.imageUrl ?? "";
  const noticeTitle = pick(
    notice.titleEn || notice.title || "Notice",
    notice.titleHi,
    notice.titlePa,
    lang
  );
  const noticeContent = pick(
    notice.contentEn || notice.content || "",
    notice.contentHi,
    notice.contentPa,
    lang
  );
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "fixed inset-0 z-[9998] bg-black/60 backdrop-blur-sm",
        "aria-hidden": "true",
        "data-ocid": "notice.backdrop"
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "dialog",
      {
        ref: dialogRef,
        open: true,
        "aria-labelledby": "notice-title",
        className: "fixed z-[9999] inset-0 m-auto flex items-start justify-center p-4 bg-transparent border-0 w-full overflow-y-auto",
        style: { maxWidth: `calc(${canvasSize.maxWidth} + 2rem)` },
        "data-ocid": "notice.dialog",
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "relative w-full flex flex-col rounded-lg overflow-hidden shadow-2xl my-auto",
            style: { minHeight: canvasSize.minHeight, maxHeight: "92vh" },
            onClick: (e) => e.stopPropagation(),
            onKeyDown: (e) => e.stopPropagation(),
            role: "presentation",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  className: "flex-shrink-0 flex flex-col items-center pb-4 pt-5 px-5",
                  style: { backgroundColor: "#1a3a6b" },
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "div",
                      {
                        className: "w-16 h-16 rounded-full bg-white/90 border-2 overflow-hidden flex items-center justify-center mb-3 shadow-md",
                        style: { borderColor: "#c9a84c" },
                        children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "img",
                          {
                            src: "/assets/images/school-logo.jpeg",
                            alt: "GMSSS 27C School Logo",
                            className: "w-full h-full object-contain",
                            onContextMenu: (e) => e.preventDefault(),
                            onDragStart: (e) => e.preventDefault()
                          }
                        )
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "p",
                      {
                        className: "text-center font-display font-black text-lg leading-tight",
                        style: { color: "#ffffff" },
                        children: "Govt. Model Sr. Sec. School"
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "p",
                      {
                        className: "text-center text-xs font-semibold mt-0.5 tracking-wide",
                        style: { color: "#c9a84c" },
                        children: "Sector 27C, Chandigarh – 160019"
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      "div",
                      {
                        className: "w-full mt-4 pt-3 border-t flex items-center justify-between gap-3",
                        style: { borderColor: "rgba(201,168,76,0.4)" },
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(
                            "h2",
                            {
                              id: "notice-title",
                              className: "text-white font-bold text-base leading-tight font-display pr-2 flex-1",
                              children: noticeTitle
                            }
                          ),
                          /* @__PURE__ */ jsxRuntimeExports.jsx(
                            "button",
                            {
                              type: "button",
                              onClick: handleClose,
                              "aria-label": "Close notice",
                              "data-ocid": "notice.close_button",
                              className: "flex-shrink-0 flex items-center justify-center rounded w-10 h-10 transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-white hover:scale-110 active:scale-95",
                              style: { backgroundColor: "#c9a84c" },
                              children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "w-5 h-5 text-white", strokeWidth: 2.5 })
                            }
                          )
                        ]
                      }
                    )
                  ]
                }
              ),
              imageUrl && /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  className: "flex-shrink-0 bg-white px-6 pt-4",
                  "data-ocid": "notice.image",
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "img",
                    {
                      src: imageUrl,
                      alt: "Notice illustration",
                      className: "w-full rounded object-contain mx-auto",
                      style: { maxHeight: "180px" },
                      onContextMenu: (e) => e.preventDefault(),
                      onDragStart: (e) => e.preventDefault(),
                      onError: (e) => {
                        e.target.style.display = "none";
                      }
                    }
                  )
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1 overflow-y-auto bg-white px-6 py-5", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                "p",
                {
                  className: "leading-relaxed whitespace-pre-wrap",
                  style: {
                    fontSize,
                    color: fontColor,
                    fontWeight: isBold ? 700 : 400,
                    fontStyle: isItalic ? "italic" : "normal",
                    textDecoration: isUnderline ? "underline" : "none",
                    fontFamily,
                    textAlign
                  },
                  "data-ocid": "notice.content",
                  children: noticeContent
                }
              ) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  className: "flex items-center justify-between px-5 py-3 flex-shrink-0 border-t",
                  style: { backgroundColor: "#f0f4fa", borderColor: "#d0daea" },
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "span",
                      {
                        className: "text-xs font-semibold tracking-wide",
                        style: { color: "#1a3a6b" },
                        children: "GMSSS Sector 27C, Chandigarh"
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "button",
                      {
                        type: "button",
                        onClick: handleClose,
                        "data-ocid": "notice.dismiss_button",
                        className: "text-xs font-semibold px-4 py-1.5 rounded transition-all hover:opacity-90 active:scale-95",
                        style: {
                          backgroundColor: "#1a3a6b",
                          color: "#c9a84c"
                        },
                        children: "Close"
                      }
                    )
                  ]
                }
              )
            ]
          }
        )
      }
    )
  ] });
}
const staticQuickLinks = [
  { labelKey: "footer.links.home", href: "/" },
  { labelKey: "footer.links.about", href: "/about" },
  { labelKey: "footer.links.principal", href: "/principal" },
  { labelKey: "footer.links.news", href: "/news" },
  { labelKey: "footer.links.events", href: "/events" },
  { labelKey: "footer.links.gallery", href: "/gallery" },
  { labelKey: "footer.links.homework", href: "/homework" },
  { labelKey: "footer.links.staff", href: "/staff" },
  { labelKey: "footer.links.infrastructure", href: "/infrastructure" },
  { labelKey: "footer.links.clubs", href: "/clubs" },
  { labelKey: "footer.links.nss", href: "/nss" },
  { labelKey: "footer.links.guide", href: "/guide" },
  { labelKey: "footer.links.disclosure", href: "/mandatory-disclosure" },
  { labelKey: "footer.links.clusterHead", href: "/cluster-head" },
  { labelKey: "footer.links.enrolment", href: "/enrolment" },
  { labelKey: "footer.links.feeStructure", href: "/fee-structure" },
  { labelKey: "footer.links.eLibrary", href: "/e-library" },
  { labelKey: "footer.links.eMagazine", href: "/e-magazine" },
  { labelKey: "footer.links.safety", href: "/safety" },
  { labelKey: "footer.links.cbse", href: "/cbse-links" },
  { labelKey: "footer.links.miscellaneous", href: "/miscellaneous" },
  { labelKey: "footer.links.alumni", href: "/alumni-register" },
  { labelKey: "footer.links.contact", href: "/contact" }
];
const cbseLinks = [
  { label: "CBSE Official", href: "https://cbse.gov.in" },
  { label: "CBSE Results", href: "https://cbseresults.nic.in" },
  { label: "CBSE Academic", href: "https://cbseacademic.nic.in" },
  { label: "DigiLocker", href: "https://digilocker.gov.in" }
];
const defaultSocialLinks = [
  {
    platform: "instagram",
    url: "https://www.instagram.com/gmsss27c_chandigarh",
    displayName: "Instagram"
  },
  {
    platform: "youtube",
    url: "https://youtube.com/@gmsss-27cchd85?si=l2TB8HSSokb02PlZ",
    displayName: "YouTube"
  },
  {
    platform: "facebook",
    url: "https://www.facebook.com/gmsss27cchandigarh",
    displayName: "Facebook"
  },
  {
    platform: "x",
    url: "https://x.com/gmsss27chd",
    displayName: "X (Twitter)"
  }
];
const platformStyle = {
  instagram: {
    bg: "linear-gradient(45deg, #f09433, #e6683c, #dc2743, #cc2366, #bc1888)",
    icon: SiInstagram,
    label: "Instagram"
  },
  youtube: { bg: "#FF0000", icon: SiYoutube, label: "YouTube" },
  facebook: { bg: "#1877F2", icon: SiFacebook, label: "Facebook" },
  x: { bg: "#000000", icon: SiX, label: "X (Twitter)" }
};
const footerLogos = [
  {
    src: "/assets/images/education-dept-logo.jpg",
    alt: "Education Department Chandigarh",
    label: "Education Dept, Chandigarh",
    href: "https://www.schooleducation.chd.gov.in"
  },
  {
    src: "/assets/chandigarh-admin-logo.png",
    alt: "Chandigarh Administration",
    label: "Chandigarh Administration",
    href: "https://www.schooleducation.chd.gov.in"
  }
];
function formatCount(n) {
  return n.toLocaleString("en-IN");
}
function VisitorCounter() {
  const { actor, isFetching } = useActor(createActor);
  const [count, setCount] = reactExports.useState(null);
  reactExports.useEffect(() => {
    if (!actor || isFetching) return;
    const alreadyCounted = sessionStorage.getItem("gmsss-visited");
    async function fetchCount() {
      try {
        if (!alreadyCounted) {
          const newCount = await actor.incrementAndGetVisitors();
          setCount(Number(newCount));
          sessionStorage.setItem("gmsss-visited", "1");
        } else {
          const current = await actor.getVisitorCount();
          setCount(Number(current));
        }
      } catch {
      }
    }
    fetchCount();
  }, [actor, isFetching]);
  if (count === null) return null;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "flex items-center gap-2 px-4 py-2 rounded-lg text-xs",
      style: {
        background: "rgba(201,168,76,0.10)",
        border: "1px solid rgba(201,168,76,0.25)"
      },
      "data-ocid": "visitor-counter",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Users, { className: "w-3.5 h-3.5 text-accent flex-shrink-0" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-primary-foreground/70", children: "Site Visitors:" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-bold text-accent tracking-wide", children: formatCount(count) })
      ]
    }
  );
}
function Footer() {
  const year = (/* @__PURE__ */ new Date()).getFullYear();
  const { data: socialLinksData } = useSocialMediaLinks();
  const { t } = useTranslation();
  const activeSocialLinks = socialLinksData && socialLinksData.length > 0 ? socialLinksData : defaultSocialLinks;
  const mid = Math.ceil(staticQuickLinks.length / 2);
  const col1 = staticQuickLinks.slice(0, mid);
  const col2 = staticQuickLinks.slice(mid);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "footer",
    {
      className: "bg-primary text-primary-foreground",
      "data-ocid": "main-footer",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-1 bg-accent" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto px-4 py-10", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "lg:col-span-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-lg font-bold text-accent", children: t("footer.schoolTitle") }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-accent/80 mb-4 leading-relaxed", children: t("footer.schoolDesc") }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2 text-sm text-primary-foreground/80", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { className: "w-4 h-4 mt-0.5 text-accent flex-shrink-0" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Sector 27 C, Chandigarh – 160019" })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Phone, { className: "w-4 h-4 text-accent flex-shrink-0" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "0172-2679014" })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Mail, { className: "w-4 h-4 text-accent flex-shrink-0" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "gmsss27c-chd@chd.gov.in" })
                ] })
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-semibold text-accent mb-4 text-sm uppercase tracking-wider", children: t("footer.quickLinks") }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "space-y-2", children: col1.map((link) => /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: link.href.startsWith("http") ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "a",
                {
                  href: link.href,
                  target: "_blank",
                  rel: "noopener noreferrer",
                  className: "flex items-center gap-1 text-sm text-primary-foreground/75 hover:text-accent transition-colors duration-200",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(ExternalLink, { className: "w-3 h-3 flex-shrink-0" }),
                    t(link.labelKey)
                  ]
                }
              ) : /* @__PURE__ */ jsxRuntimeExports.jsx(
                Link,
                {
                  to: link.href,
                  className: "text-sm text-primary-foreground/75 hover:text-accent transition-colors duration-200",
                  children: t(link.labelKey)
                }
              ) }, link.labelKey)) })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-semibold text-accent mb-4 text-sm uppercase tracking-wider", children: " " }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "space-y-2 mt-0 md:mt-[1.625rem]", children: col2.map((link) => /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: link.href.startsWith("http") ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "a",
                {
                  href: link.href,
                  target: "_blank",
                  rel: "noopener noreferrer",
                  className: "flex items-center gap-1 text-sm text-primary-foreground/75 hover:text-accent transition-colors duration-200",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(ExternalLink, { className: "w-3 h-3 flex-shrink-0" }),
                    t(link.labelKey)
                  ]
                }
              ) : /* @__PURE__ */ jsxRuntimeExports.jsx(
                Link,
                {
                  to: link.href,
                  className: "text-sm text-primary-foreground/75 hover:text-accent transition-colors duration-200",
                  children: t(link.labelKey)
                }
              ) }, link.labelKey)) })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-semibold text-accent mb-4 text-sm uppercase tracking-wider", children: t("footer.cbsePortals") }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "space-y-2", children: cbseLinks.map((link) => /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "a",
                {
                  href: link.href,
                  target: "_blank",
                  rel: "noopener noreferrer",
                  className: "flex items-center gap-1.5 text-sm text-primary-foreground/75 hover:text-accent transition-colors duration-200",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(ExternalLink, { className: "w-3 h-3 flex-shrink-0" }),
                    link.label
                  ]
                }
              ) }, link.href)) })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-8 pt-8 border-t border-primary-foreground/15", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-semibold text-accent mb-5 text-sm uppercase tracking-wider text-center", children: t("footer.studentParentPortals") }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-2xl mx-auto", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "a",
                {
                  href: "https://www.schooleducation.chd.gov.in",
                  target: "_blank",
                  rel: "noopener noreferrer",
                  className: "flex items-start gap-3 p-4 rounded-lg border border-primary-foreground/20 hover:border-accent/60 bg-primary-foreground/5 hover:bg-primary-foreground/10 transition-all duration-200 group",
                  "data-ocid": "footer-smis-portal",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "div",
                      {
                        className: "flex-shrink-0 w-9 h-9 rounded-full flex items-center justify-center mt-0.5",
                        style: { background: "rgba(201,168,76,0.18)" },
                        children: /* @__PURE__ */ jsxRuntimeExports.jsx(ExternalLink, { className: "w-4 h-4 text-accent" })
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold text-sm text-accent group-hover:underline leading-tight", children: t("footer.smisTitle") }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-primary-foreground/65 mt-0.5 leading-snug", children: t("footer.smisDesc") })
                    ] })
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "a",
                {
                  href: "https://www.schooleducation.chd.gov.in",
                  target: "_blank",
                  rel: "noopener noreferrer",
                  className: "flex items-start gap-3 p-4 rounded-lg border-2 hover:opacity-90 transition-all duration-200 group",
                  style: {
                    borderColor: "#c9a84c",
                    background: "rgba(201,168,76,0.12)"
                  },
                  "data-ocid": "footer-fee-payment",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "div",
                      {
                        className: "flex-shrink-0 w-9 h-9 rounded-full flex items-center justify-center mt-0.5",
                        style: { background: "rgba(201,168,76,0.28)" },
                        children: /* @__PURE__ */ jsxRuntimeExports.jsx(CreditCard, { className: "w-4 h-4 text-accent" })
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "p",
                        {
                          className: "font-bold text-sm group-hover:underline leading-tight",
                          style: { color: "#c9a84c" },
                          children: t("footer.feePayTitle")
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-primary-foreground/65 mt-0.5 leading-snug", children: t("footer.feePayDesc") })
                    ] })
                  ]
                }
              )
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-8 pt-8 border-t border-primary-foreground/15 flex flex-col sm:flex-row items-center justify-center gap-8", children: footerLogos.map((logo) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "a",
            {
              href: logo.href,
              target: "_blank",
              rel: "noopener noreferrer",
              className: "flex flex-col items-center gap-2 group",
              "data-ocid": `footer-logo-${logo.label.toLowerCase().replace(/[\s,]+/g, "-")}`,
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-16 h-16 rounded-full bg-white/90 border-2 border-white/70 overflow-hidden flex items-center justify-center shadow-md group-hover:border-accent transition-colors duration-200", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "img",
                  {
                    src: logo.src,
                    alt: logo.alt,
                    className: "w-full h-full object-contain"
                  }
                ) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-primary-foreground/65 text-center max-w-[100px] leading-snug group-hover:text-accent transition-colors duration-200", children: logo.label })
              ]
            },
            logo.label
          )) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "border-t border-primary-foreground/15", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto px-4 py-5 flex flex-col items-center gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-primary-foreground/50 uppercase tracking-widest font-semibold", children: t("footer.followUs") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center gap-4", "data-ocid": "social-links", children: activeSocialLinks.map((link) => {
            const style = platformStyle[link.platform];
            if (!style) return null;
            const Icon = style.icon;
            return /* @__PURE__ */ jsxRuntimeExports.jsx(
              "a",
              {
                href: link.url,
                target: "_blank",
                rel: "noopener noreferrer",
                "aria-label": link.displayName || style.label,
                "data-ocid": `social-${link.platform.toLowerCase().replace(/[^a-z0-9]/g, "-")}`,
                className: "w-9 h-9 rounded-full flex items-center justify-center text-white border border-white/20 hover:opacity-85 transition-all duration-200 shadow-sm",
                style: { background: style.bg },
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "w-4 h-4" })
              },
              link.platform
            );
          }) })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "border-t border-primary-foreground/15", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "container mx-auto px-4 py-4 flex justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(VisitorCounter, {}) }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "border-t border-primary-foreground/15", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto px-4 py-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-primary-foreground/60", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
            "© ",
            year,
            " ",
            t("footer.copyright")
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-center", children: [
            t("footer.designCredit"),
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-primary-foreground/80 font-medium", children: t("footer.designPerson") }),
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-primary-foreground/50", children: t("footer.designRole") })
          ] })
        ] }) })
      ]
    }
  );
}
const LANG_CYCLE = ["en", "hi", "pa"];
const LANG_LABELS = {
  en: "EN",
  hi: "हिं",
  pa: "ਪੰਜਾ"
};
const LANG_ARIA = {
  en: "Switch to Hindi",
  hi: "ਪੰਜਾਬੀ ਵਿੱਚ ਬਦਲੋ",
  pa: "Switch to English"
};
function LanguageToggle() {
  const { lang, setLang } = useI18n();
  function handleClick() {
    const currentIdx = LANG_CYCLE.indexOf(lang);
    const nextIdx = (currentIdx + 1) % LANG_CYCLE.length;
    setLang(LANG_CYCLE[nextIdx]);
  }
  const isActive = lang !== "en";
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "button",
    {
      type: "button",
      onClick: handleClick,
      "aria-label": LANG_ARIA[lang],
      "data-ocid": "language-toggle",
      className: "flex items-center gap-0.5 px-2 py-0.5 rounded-full text-xs font-bold transition-all duration-200 select-none",
      style: {
        background: isActive ? "#c9a84c" : "rgba(201,168,76,0.18)",
        color: isActive ? "#0f2040" : "#c9a84c",
        border: "1px solid #c9a84c",
        letterSpacing: "0.02em",
        lineHeight: 1.4
      },
      children: LANG_CYCLE.map((l, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
        i > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "mx-0.5 opacity-50", children: "|" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { opacity: lang === l ? 1 : 0.55 }, children: LANG_LABELS[l] })
      ] }, l))
    }
  );
}
function Header() {
  const [menuOpen, setMenuOpen] = reactExports.useState(false);
  const routerState = useRouterState();
  const currentPath = routerState.location.pathname;
  const { t } = useTranslation();
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "header",
    {
      className: "bg-card border-b border-border shadow-subtle",
      "data-ocid": "main-header",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-[#0f2040] text-xs py-1 px-4", "data-ocid": "info-bar", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto flex items-center justify-between gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-body", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-white/80", children: [
              t("header.schoolCode"),
              " "
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[#c9a84c] font-semibold", children: "24233" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(LanguageToggle, {}),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-body", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-white/80", children: [
              t("header.schoolAffiliation"),
              " "
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[#c9a84c] font-semibold", children: "2620019" })
          ] })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-primary text-primary-foreground", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto px-4 py-3 flex items-center gap-3 md:gap-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-shrink-0 w-12 h-12 md:w-16 md:h-16 rounded-full bg-accent/20 border-2 border-accent overflow-hidden flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            "img",
            {
              src: "/assets/images/school-logo.jpeg",
              alt: "GMSSS 27C School Logo",
              className: "w-full h-full object-contain no-save",
              onContextMenu: (e) => e.preventDefault(),
              onDragStart: (e) => e.preventDefault()
            }
          ) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0 flex-1 text-center", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "h1",
              {
                className: "font-display text-2xl md:text-3xl font-black leading-tight tracking-tight truncate text-center",
                style: { color: "#ffffff", fontWeight: 900 },
                children: t("header.schoolName")
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-primary-foreground/80 text-sm font-body tracking-wide text-center", children: t("header.sector") })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "hidden lg:flex flex-col items-end text-right text-xs text-primary-foreground/70", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold text-accent text-sm", children: t("header.cbseAffiliated") }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: t("header.estd") })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "a",
            {
              href: "https://www.schooleducation.chd.gov.in",
              target: "_blank",
              rel: "noopener noreferrer",
              className: "flex-shrink-0 flex flex-col items-center gap-1 group",
              title: t("header.eduDeptTitle"),
              "data-ocid": "header-edu-dept-logo",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-12 h-12 md:w-16 md:h-16 rounded-full bg-white/90 border-2 border-white/80 overflow-hidden flex items-center justify-center shadow-sm group-hover:border-accent transition-colors duration-200", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                "img",
                {
                  src: "/assets/images/education-dept-logo.jpg",
                  alt: "Education Department Chandigarh Logo",
                  className: "w-full h-full object-contain no-save",
                  onContextMenu: (e) => e.preventDefault(),
                  onDragStart: (e) => e.preventDefault()
                }
              ) })
            }
          )
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "nav",
          {
            className: "bg-card border-b border-border",
            "aria-label": "Main navigation",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "container mx-auto px-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between h-11", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "hidden md:flex items-center gap-0.5", children: NAV_LINKS.map(({ label, href }) => {
                  const navKey = `nav.${label.toLowerCase()}`;
                  const translatedLabel = t(navKey);
                  return /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Link,
                    {
                      to: href,
                      className: `nav-link px-3 py-2 text-foreground hover:text-primary ${currentPath === href ? "text-primary active" : ""}`,
                      "data-ocid": `nav-${label.toLowerCase().replace(/\s+/g, "-")}`,
                      children: translatedLabel !== navKey ? translatedLabel : label
                    },
                    href
                  );
                }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "button",
                  {
                    type: "button",
                    className: "md:hidden p-2 rounded text-foreground hover:text-primary transition-colors",
                    onClick: () => setMenuOpen(!menuOpen),
                    "aria-label": menuOpen ? t("nav.closeMenu") : t("nav.openMenu"),
                    "aria-expanded": menuOpen,
                    "data-ocid": "mobile-menu-toggle",
                    children: menuOpen ? /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "w-5 h-5" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Menu, { className: "w-5 h-5" })
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "md:hidden font-display text-sm font-semibold text-primary", children: t("header.shortName") })
              ] }) }),
              menuOpen && /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  className: "md:hidden border-t border-border bg-card animate-fade-in",
                  "data-ocid": "mobile-nav",
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "container mx-auto px-4 py-2 flex flex-col gap-0.5", children: NAV_LINKS.map(({ label, href }) => {
                    const navKey = `nav.${label.toLowerCase()}`;
                    const translatedLabel = t(navKey);
                    return /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Link,
                      {
                        to: href,
                        className: `block px-3 py-2.5 text-sm font-medium rounded transition-colors duration-200 ${currentPath === href ? "bg-primary/10 text-primary" : "text-foreground hover:bg-muted hover:text-primary"}`,
                        onClick: () => setMenuOpen(false),
                        "data-ocid": `mobile-nav-${label.toLowerCase().replace(/\s+/g, "-")}`,
                        children: translatedLabel !== navKey ? translatedLabel : label
                      },
                      href
                    );
                  }) })
                }
              )
            ]
          }
        )
      ]
    }
  );
}
function Layout({ children, noFooter, noHeader }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-h-screen flex flex-col bg-background", children: [
    !noHeader && /* @__PURE__ */ jsxRuntimeExports.jsx(Header, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx("main", { className: "flex-1 bg-background", children }),
    !noFooter && /* @__PURE__ */ jsxRuntimeExports.jsx(Footer, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx(NoticePopup, {})
  ] });
}
export {
  Layout as L,
  MapPin as M,
  Mail as a,
  pick as p
};
