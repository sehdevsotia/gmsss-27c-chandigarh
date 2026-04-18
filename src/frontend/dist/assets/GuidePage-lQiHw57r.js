import { u as useTranslation, a as useI18n, j as jsxRuntimeExports, L as Link, S as Skeleton } from "./index-KnhBsJW7.js";
import { p as pick, L as Layout } from "./Layout-Ct4I93Vc.js";
import { q as useGuideInfo } from "./useBackend-DAxSqeDc.js";
import { H as House } from "./house-CQnhP8BR.js";
import "./x-BFiRA8Rf.js";
import "./index-vInzXVBI.js";
import "./phone-B7PIUdCo.js";
import "./school-D6vQrKpx.js";
function PhotoPlaceholder({ label }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      className: "w-full h-48 rounded flex items-center justify-center",
      style: { background: "rgba(26,58,107,0.09)" },
      children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-medium", style: { color: "#1a3a6b" }, children: label })
    }
  );
}
function GuidePage() {
  var _a, _b;
  const { data: guideInfo, isLoading } = useGuideInfo();
  const { t } = useTranslation();
  const { lang } = useI18n();
  const description = guideInfo ? pick(
    guideInfo.descriptionEn,
    guideInfo.descriptionHi,
    guideInfo.descriptionPa,
    lang
  ) : "";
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
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-white", children: t("guide.breadcrumb") })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-3xl md:text-4xl font-display font-bold text-white mb-3", children: t("guide.pageTitle") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "w-16 h-1 rounded mb-4",
              style: { background: "#c9a84c" }
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-white/80 text-base", children: t("guide.pageSubtitle") })
        ] })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-background py-12 md:py-16", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "container mx-auto px-4 max-w-4xl", children: isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-6 w-full" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-6 w-3/4" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-4 mt-6", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-48 w-full rounded-xl" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-48 w-full rounded-xl" })
      ] })
    ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-ocid": "guide-content", children: [
      description && /* @__PURE__ */ jsxRuntimeExports.jsx(
        "p",
        {
          className: "text-base text-foreground leading-relaxed mb-8",
          style: { color: "#374151" },
          children: description
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-4", children: [
        ((_a = guideInfo == null ? void 0 : guideInfo.photo1Url) == null ? void 0 : _a.trim()) ? /* @__PURE__ */ jsxRuntimeExports.jsx(
          "img",
          {
            src: guideInfo.photo1Url,
            alt: "Scouts and Guides activity 1",
            className: "w-full h-48 object-cover rounded-xl shadow-sm"
          }
        ) : /* @__PURE__ */ jsxRuntimeExports.jsx(PhotoPlaceholder, { label: "Guides Activity 1" }),
        ((_b = guideInfo == null ? void 0 : guideInfo.photo2Url) == null ? void 0 : _b.trim()) ? /* @__PURE__ */ jsxRuntimeExports.jsx(
          "img",
          {
            src: guideInfo.photo2Url,
            alt: "Scouts and Guides activity 2",
            className: "w-full h-48 object-cover rounded-xl shadow-sm"
          }
        ) : /* @__PURE__ */ jsxRuntimeExports.jsx(PhotoPlaceholder, { label: "Guides Activity 2" })
      ] })
    ] }) }) })
  ] });
}
export {
  GuidePage as default
};
