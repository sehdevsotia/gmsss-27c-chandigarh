import { u as useTranslation, a as useI18n, j as jsxRuntimeExports, L as Link, S as Skeleton } from "./index-KnhBsJW7.js";
import { L as Layout, p as pick } from "./Layout-Ct4I93Vc.js";
import { o as useClubs } from "./useBackend-DAxSqeDc.js";
import { H as House } from "./house-CQnhP8BR.js";
import "./x-BFiRA8Rf.js";
import "./index-vInzXVBI.js";
import "./phone-B7PIUdCo.js";
import "./school-D6vQrKpx.js";
function PhotoPlaceholder() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      className: "w-full h-36 rounded flex items-center justify-center",
      style: { background: "rgba(26,58,107,0.09)" },
      children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-medium", style: { color: "#1a3a6b" }, children: "Photo" })
    }
  );
}
function ClubsPage() {
  const { data: clubs, isLoading } = useClubs();
  const { t } = useTranslation();
  const { lang } = useI18n();
  const sorted = [...clubs ?? []].sort(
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
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-white", children: t("clubs.breadcrumb") })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-3xl md:text-4xl font-display font-bold text-white mb-3", children: t("clubs.pageTitle") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "w-16 h-1 rounded mb-4",
              style: { background: "#c9a84c" }
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-white/80 text-base md:text-lg max-w-2xl", children: t("clubs.pageSubtitle") })
        ] })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-background py-12 md:py-16", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "container mx-auto px-4", children: isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-6", children: [1, 2, 3, 4].map((k) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-64 w-full rounded-xl" }, k)) }) : sorted.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-center py-16", children: t("clubs.comingSoon") }) : /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "grid grid-cols-1 md:grid-cols-2 gap-6",
        "data-ocid": "clubs-grid",
        children: sorted.map((club) => {
          var _a, _b;
          const name = pick(club.nameEn, club.nameHi, club.namePa, lang);
          const description = pick(
            club.descriptionEn,
            club.descriptionHi,
            club.descriptionPa,
            lang
          );
          return /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "bg-card rounded-xl shadow-sm overflow-hidden border",
              style: { borderTop: "4px solid #c9a84c" },
              "data-ocid": "club-card",
              children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "h3",
                  {
                    className: "text-lg font-display font-bold mb-2",
                    style: { color: "#1a3a6b" },
                    children: name
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground leading-relaxed mb-4", children: description }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-3", children: [
                  ((_a = club.photo1Url) == null ? void 0 : _a.trim()) ? /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "img",
                    {
                      src: club.photo1Url,
                      alt: `${name} activity 1`,
                      className: "w-full h-36 object-cover rounded"
                    }
                  ) : /* @__PURE__ */ jsxRuntimeExports.jsx(PhotoPlaceholder, {}),
                  ((_b = club.photo2Url) == null ? void 0 : _b.trim()) ? /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "img",
                    {
                      src: club.photo2Url,
                      alt: `${name} activity 2`,
                      className: "w-full h-36 object-cover rounded"
                    }
                  ) : /* @__PURE__ */ jsxRuntimeExports.jsx(PhotoPlaceholder, {})
                ] })
              ] })
            },
            club.id.toString()
          );
        })
      }
    ) }) })
  ] });
}
export {
  ClubsPage as default
};
