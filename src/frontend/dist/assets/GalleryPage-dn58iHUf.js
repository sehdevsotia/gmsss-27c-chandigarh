import { u as useTranslation, a as useI18n, r as reactExports, j as jsxRuntimeExports, S as Skeleton } from "./index-KnhBsJW7.js";
import { B as Badge } from "./badge-B8iNt5_k.js";
import { B as Button } from "./button-DGcz0U6E.js";
import { p as pick, L as Layout } from "./Layout-Ct4I93Vc.js";
import { c as createLucideIcon, g as useAlbums, h as usePhotosByAlbum } from "./useBackend-DAxSqeDc.js";
import { I as Images } from "./images-usfgHy6U.js";
import { X } from "./x-BFiRA8Rf.js";
import { C as ChevronLeft } from "./chevron-left-BkcnyYZ-.js";
import { C as ChevronRight } from "./chevron-right-Cp2q_CUZ.js";
import "./index-BzM1XxH1.js";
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
  ["path", { d: "m12 19-7-7 7-7", key: "1l729n" }],
  ["path", { d: "M19 12H5", key: "x3x0zl" }]
];
const ArrowLeft = createLucideIcon("arrow-left", __iconNode);
function Lightbox({
  photos,
  index,
  lang,
  onClose,
  onPrev,
  onNext
}) {
  const photo = photos[index];
  if (!photo) return null;
  const caption = pick(photo.captionEn, photo.captionHi, photo.captionPa, lang);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "dialog",
    {
      open: true,
      className: "fixed inset-0 z-50 flex items-center justify-center p-4 m-0 w-full h-full max-w-none max-h-none border-0",
      style: { background: "rgba(0,0,0,0.92)" },
      "aria-label": "Photo viewer",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            onClick: onClose,
            className: "absolute top-4 right-4 p-2 rounded-full text-white hover:bg-white/20 transition-smooth",
            "aria-label": "Close lightbox",
            "data-ocid": "lightbox-close",
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "w-6 h-6" })
          }
        ),
        index > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            onClick: onPrev,
            className: "absolute left-4 top-1/2 -translate-y-1/2 p-2 rounded-full text-white hover:bg-white/20 transition-smooth",
            "aria-label": "Previous photo",
            "data-ocid": "lightbox-prev",
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronLeft, { className: "w-7 h-7" })
          }
        ),
        index < photos.length - 1 && /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            onClick: onNext,
            className: "absolute right-4 top-1/2 -translate-y-1/2 p-2 rounded-full text-white hover:bg-white/20 transition-smooth",
            "aria-label": "Next photo",
            "data-ocid": "lightbox-next",
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "w-7 h-7" })
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-4xl max-h-[80vh] flex flex-col items-center gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "img",
            {
              src: photo.imageUrl,
              alt: caption,
              className: "max-h-[70vh] max-w-full rounded-lg object-contain no-save",
              style: { boxShadow: "0 0 40px rgba(0,0,0,0.5)" },
              onContextMenu: (e) => e.preventDefault(),
              onDragStart: (e) => e.preventDefault()
            }
          ),
          caption && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-white/80 text-sm text-center px-4", children: caption }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-white/40 text-xs", children: [
            index + 1,
            " / ",
            photos.length
          ] })
        ] })
      ]
    }
  );
}
function AlbumCard({
  album,
  lang,
  onClick
}) {
  const name = pick(album.nameEn, album.nameHi, album.namePa, lang);
  const description = pick(
    album.descriptionEn,
    album.descriptionHi,
    album.descriptionPa,
    lang
  );
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "button",
    {
      type: "button",
      onClick,
      className: "group text-left rounded-lg border overflow-hidden bg-card transition-smooth hover:shadow-md hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 w-full",
      "data-ocid": "gallery-album-card",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "relative aspect-[4/3] overflow-hidden",
            style: { background: "rgba(26,58,107,0.06)" },
            children: album.coverImageUrl ? /* @__PURE__ */ jsxRuntimeExports.jsx(
              "img",
              {
                src: album.coverImageUrl,
                alt: name,
                className: "w-full h-full object-cover transition-smooth group-hover:scale-105 no-save-interactive",
                onContextMenu: (e) => e.preventDefault(),
                onDragStart: (e) => e.preventDefault()
              }
            ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-full h-full flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Images, { className: "w-12 h-12 text-muted-foreground" }) })
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "h3",
            {
              className: "font-display font-bold text-sm md:text-base leading-snug",
              style: { color: "#1a3a6b" },
              children: name
            }
          ),
          description && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-1 line-clamp-2", children: description })
        ] })
      ]
    }
  );
}
function AlbumDetail({
  album,
  lang,
  onBack
}) {
  const { data: photos, isLoading } = usePhotosByAlbum(album.id);
  const { t } = useTranslation();
  const [lightboxIdx, setLightboxIdx] = reactExports.useState(null);
  const photoList = photos ?? [];
  const albumName = pick(album.nameEn, album.nameHi, album.namePa, lang);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 mb-6 flex-wrap", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Button,
        {
          variant: "ghost",
          size: "sm",
          onClick: onBack,
          style: { color: "#1a3a6b" },
          "data-ocid": "gallery-back",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { className: "w-4 h-4 mr-1" }),
            " ",
            t("gallery.backToAlbums")
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-4 w-px bg-border" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "h2",
        {
          className: "font-display font-bold text-lg",
          style: { color: "#1a3a6b" },
          children: albumName
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Badge,
        {
          variant: "outline",
          style: { borderColor: "#c9a84c", color: "#7a5f1a" },
          children: [
            photoList.length,
            " ",
            photoList.length !== 1 ? t("gallery.photosPlural") : t("gallery.photos")
          ]
        }
      )
    ] }),
    isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4", children: ["p1", "p2", "p3", "p4", "p5", "p6"].map((k) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "aspect-square rounded-lg" }, k)) }) : photoList.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "text-center py-16 rounded-lg border",
        style: { background: "#f0f4f9" },
        "data-ocid": "album-empty",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Images, { className: "w-12 h-12 mx-auto mb-3 text-muted-foreground" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold", style: { color: "#1a3a6b" }, children: t("gallery.noPhotosYet") })
        ]
      }
    ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3", children: photoList.map((photo, idx) => {
      const caption = pick(
        photo.captionEn,
        photo.captionHi,
        photo.captionPa,
        lang
      );
      return /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "button",
        {
          type: "button",
          onClick: () => setLightboxIdx(idx),
          className: "group relative aspect-square rounded-lg overflow-hidden focus-visible:outline-none focus-visible:ring-2 transition-smooth",
          style: { background: "rgba(26,58,107,0.06)" },
          "aria-label": `View photo: ${caption || `Photo ${idx + 1}`}`,
          "data-ocid": "gallery-photo",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "img",
              {
                src: photo.imageUrl,
                alt: caption,
                className: "w-full h-full object-cover transition-smooth group-hover:scale-105 no-save-interactive",
                onContextMenu: (e) => e.preventDefault(),
                onDragStart: (e) => e.preventDefault()
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-smooth flex items-end", children: caption && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-white text-xs p-2 opacity-0 group-hover:opacity-100 transition-smooth truncate w-full", children: caption }) })
          ]
        },
        photo.id.toString()
      );
    }) }),
    lightboxIdx !== null && /* @__PURE__ */ jsxRuntimeExports.jsx(
      Lightbox,
      {
        photos: photoList,
        index: lightboxIdx,
        lang,
        onClose: () => setLightboxIdx(null),
        onPrev: () => setLightboxIdx((i) => i !== null && i > 0 ? i - 1 : i),
        onNext: () => setLightboxIdx(
          (i) => i !== null && i < photoList.length - 1 ? i + 1 : i
        )
      }
    )
  ] });
}
function GalleryPage() {
  const { data: albums, isLoading } = useAlbums();
  const { t } = useTranslation();
  const { lang } = useI18n();
  const [selectedAlbum, setSelectedAlbum] = reactExports.useState(null);
  const selectedAlbumName = selectedAlbum ? pick(
    selectedAlbum.nameEn,
    selectedAlbum.nameHi,
    selectedAlbum.namePa,
    lang
  ) : null;
  const selectedAlbumDesc = selectedAlbum ? pick(
    selectedAlbum.descriptionEn,
    selectedAlbum.descriptionHi,
    selectedAlbum.descriptionPa,
    lang
  ) : null;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(Layout, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "py-10 md:py-14 text-center",
        style: {
          background: "linear-gradient(135deg, #1a3a6b 0%, #0f2347 100%)"
        },
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-3xl md:text-4xl font-display font-bold text-white mb-2", children: selectedAlbumName ?? t("gallery.pageTitle") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "w-16 h-1 mx-auto rounded",
              style: { background: "#c9a84c" }
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-white/70 text-sm mt-3", children: selectedAlbum ? selectedAlbumDesc || t("gallery.photosFromAlbum") : t("gallery.pageSubtitle") })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-background py-10 md:py-14", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "container mx-auto px-4", children: selectedAlbum ? /* @__PURE__ */ jsxRuntimeExports.jsx(
      AlbumDetail,
      {
        album: selectedAlbum,
        lang,
        onBack: () => setSelectedAlbum(null)
      }
    ) : isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6", children: ["a1", "a2", "a3", "a4", "a5", "a6"].map((k) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-56 rounded-lg" }, k)) }) : (albums ?? []).length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "text-center py-20 rounded-lg border",
        style: { background: "#f0f4f9" },
        "data-ocid": "gallery-empty",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Images, { className: "w-14 h-14 mx-auto mb-4 text-muted-foreground" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "p",
            {
              className: "font-display font-bold text-xl mb-2",
              style: { color: "#1a3a6b" },
              children: t("gallery.noAlbumsYet")
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: t("gallery.albumsWillAppear") })
        ]
      }
    ) : /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6",
        "data-ocid": "albums-grid",
        children: (albums ?? []).map((album) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          AlbumCard,
          {
            album,
            lang,
            onClick: () => setSelectedAlbum(album)
          },
          album.id.toString()
        ))
      }
    ) }) })
  ] });
}
export {
  GalleryPage as default
};
