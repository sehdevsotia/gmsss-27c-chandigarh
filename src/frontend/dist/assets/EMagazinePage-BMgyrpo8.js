import { u as useTranslation, a as useI18n, j as jsxRuntimeExports, S as Skeleton } from "./index-KnhBsJW7.js";
import { L as Layout, p as pick } from "./Layout-Ct4I93Vc.js";
import { x as useMagazineVolumes } from "./useBackend-DAxSqeDc.js";
import { B as BookMarked, M as Monitor } from "./monitor-CN5_JfGF.js";
import { D as Download } from "./download-Dj8oc7jU.js";
import "./x-BFiRA8Rf.js";
import "./index-vInzXVBI.js";
import "./phone-B7PIUdCo.js";
import "./school-D6vQrKpx.js";
function extractGoogleDriveFileId(url) {
  if (!url) return null;
  const fileMatch = url.match(/\/file\/d\/([a-zA-Z0-9_-]+)/);
  if (fileMatch) return fileMatch[1];
  const idMatch = url.match(/[?&]id=([a-zA-Z0-9_-]+)/);
  if (idMatch) return idMatch[1];
  return null;
}
function getReadOnlineUrl(url) {
  const fileId = extractGoogleDriveFileId(url);
  return fileId ? `https://drive.google.com/file/d/${fileId}/preview` : url;
}
function getDownloadUrl(url) {
  const fileId = extractGoogleDriveFileId(url);
  return fileId ? `https://drive.google.com/uc?export=download&id=${fileId}` : url;
}
function VolumeCard({
  id,
  title,
  url
}) {
  const { t } = useTranslation();
  const readUrl = getReadOnlineUrl(url);
  const downloadUrl = getDownloadUrl(url);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "flex flex-col items-center justify-between gap-4 p-6 rounded-xl border-2 text-center",
      style: {
        borderColor: "#c9a84c",
        background: "rgba(201,168,76,0.06)"
      },
      "data-ocid": `magazine-volume-${id}`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "w-14 h-14 rounded-full flex items-center justify-center",
            style: { background: "rgba(26,58,107,0.1)" },
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(BookMarked, { className: "w-7 h-7", style: { color: "#1a3a6b" } })
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "p",
          {
            className: "font-display font-bold text-base leading-snug",
            style: { color: "#1a3a6b" },
            children: title
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col sm:flex-row gap-2 w-full justify-center", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "a",
            {
              href: readUrl,
              target: "_blank",
              rel: "noopener noreferrer",
              className: "inline-flex items-center justify-center gap-1.5 text-xs font-semibold px-3 py-2 rounded-full transition-all duration-200 hover:opacity-85 active:scale-95",
              style: { background: "#c9a84c", color: "#1a3a6b" },
              "data-ocid": `vol-read-${id}`,
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Monitor, { className: "w-3.5 h-3.5" }),
                t("eMagazine.readOnline")
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "a",
            {
              href: downloadUrl,
              target: "_blank",
              rel: "noopener noreferrer",
              className: "inline-flex items-center justify-center gap-1.5 text-xs font-semibold px-3 py-2 rounded-full transition-all duration-200 hover:opacity-85 active:scale-95",
              style: { background: "#1a3a6b", color: "#ffffff" },
              "data-ocid": `vol-download-${id}`,
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Download, { className: "w-3.5 h-3.5" }),
                t("eMagazine.download")
              ]
            }
          )
        ] })
      ]
    }
  );
}
function EMagazinePage() {
  const { data: volumes, isLoading } = useMagazineVolumes();
  const { t } = useTranslation();
  const { lang } = useI18n();
  const enabledVolumes = (volumes ?? []).filter((v) => v.enabled);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(Layout, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "py-10 md:py-14", style: { background: "#1a3a6b" }, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto px-4 text-center", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: "inline-flex items-center justify-center w-16 h-16 rounded-full mb-4",
          style: { background: "rgba(201,168,76,0.2)" },
          children: /* @__PURE__ */ jsxRuntimeExports.jsx(BookMarked, { className: "w-8 h-8", style: { color: "#c9a84c" } })
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-3xl md:text-4xl font-display font-bold text-white mb-2", children: t("eMagazine.pageTitle") }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: "w-16 h-1 mx-auto mb-4 rounded",
          style: { background: "#c9a84c" }
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-white/80 text-base max-w-xl mx-auto", children: t("eMagazine.pageSubtitle") })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-background py-12 md:py-16", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "container mx-auto px-4 max-w-4xl", children: isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6", children: [1, 2, 3].map((k) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-52 w-full rounded-xl" }, k)) }) : enabledVolumes.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "text-center py-20 rounded-xl border",
        style: { background: "rgba(26,58,107,0.04)" },
        "data-ocid": "emagazine-empty-state",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            BookMarked,
            {
              className: "w-12 h-12 mx-auto mb-4 opacity-40",
              style: { color: "#1a3a6b" }
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "p",
            {
              className: "text-lg font-semibold mb-1",
              style: { color: "#1a3a6b" },
              children: t("eMagazine.noVolumes")
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: t("eMagazine.volumesWillAppear") })
        ]
      }
    ) : /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6",
        "data-ocid": "emagazine-volumes-list",
        children: enabledVolumes.map((vol) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          VolumeCard,
          {
            id: vol.id,
            title: pick(vol.titleEn, vol.titleHi, vol.titlePa, lang),
            url: vol.url
          },
          vol.id.toString()
        ))
      }
    ) }) })
  ] });
}
export {
  EMagazinePage as default
};
