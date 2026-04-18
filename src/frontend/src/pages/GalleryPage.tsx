import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { ArrowLeft, ChevronLeft, ChevronRight, Images, X } from "lucide-react";
import { useState } from "react";
import type { GalleryAlbum, GalleryPhoto } from "../backend.d.ts";
import { Layout } from "../components/Layout";
import { useAlbums, usePhotosByAlbum } from "../hooks/useBackend";
import { useI18n, useTranslation } from "../i18n/index";
import { pick } from "../utils/lang";

// ── Lightbox ──────────────────────────────────────────────────────────────────

function Lightbox({
  photos,
  index,
  lang,
  onClose,
  onPrev,
  onNext,
}: {
  photos: GalleryPhoto[];
  index: number;
  lang: "en" | "hi" | "pa";
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}) {
  const photo = photos[index];
  if (!photo) return null;
  const caption = pick(photo.captionEn, photo.captionHi, photo.captionPa, lang);

  return (
    <dialog
      open
      className="fixed inset-0 z-50 flex items-center justify-center p-4 m-0 w-full h-full max-w-none max-h-none border-0"
      style={{ background: "rgba(0,0,0,0.92)" }}
      aria-label="Photo viewer"
    >
      <button
        type="button"
        onClick={onClose}
        className="absolute top-4 right-4 p-2 rounded-full text-white hover:bg-white/20 transition-smooth"
        aria-label="Close lightbox"
        data-ocid="lightbox-close"
      >
        <X className="w-6 h-6" />
      </button>

      {index > 0 && (
        <button
          type="button"
          onClick={onPrev}
          className="absolute left-4 top-1/2 -translate-y-1/2 p-2 rounded-full text-white hover:bg-white/20 transition-smooth"
          aria-label="Previous photo"
          data-ocid="lightbox-prev"
        >
          <ChevronLeft className="w-7 h-7" />
        </button>
      )}

      {index < photos.length - 1 && (
        <button
          type="button"
          onClick={onNext}
          className="absolute right-4 top-1/2 -translate-y-1/2 p-2 rounded-full text-white hover:bg-white/20 transition-smooth"
          aria-label="Next photo"
          data-ocid="lightbox-next"
        >
          <ChevronRight className="w-7 h-7" />
        </button>
      )}

      <div className="max-w-4xl max-h-[80vh] flex flex-col items-center gap-3">
        <img
          src={photo.imageUrl}
          alt={caption}
          className="max-h-[70vh] max-w-full rounded-lg object-contain no-save"
          style={{ boxShadow: "0 0 40px rgba(0,0,0,0.5)" }}
          onContextMenu={(e) => e.preventDefault()}
          onDragStart={(e) => e.preventDefault()}
        />
        {caption && (
          <p className="text-white/80 text-sm text-center px-4">{caption}</p>
        )}
        <p className="text-white/40 text-xs">
          {index + 1} / {photos.length}
        </p>
      </div>
    </dialog>
  );
}

// ── Album card ────────────────────────────────────────────────────────────────

function AlbumCard({
  album,
  lang,
  onClick,
}: {
  album: GalleryAlbum;
  lang: "en" | "hi" | "pa";
  onClick: () => void;
}) {
  const name = pick(album.nameEn, album.nameHi, album.namePa, lang);
  const description = pick(
    album.descriptionEn,
    album.descriptionHi,
    album.descriptionPa,
    lang,
  );

  return (
    <button
      type="button"
      onClick={onClick}
      className="group text-left rounded-lg border overflow-hidden bg-card transition-smooth hover:shadow-md hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 w-full"
      data-ocid="gallery-album-card"
    >
      <div
        className="relative aspect-[4/3] overflow-hidden"
        style={{ background: "rgba(26,58,107,0.06)" }}
      >
        {album.coverImageUrl ? (
          <img
            src={album.coverImageUrl}
            alt={name}
            className="w-full h-full object-cover transition-smooth group-hover:scale-105 no-save-interactive"
            onContextMenu={(e) => e.preventDefault()}
            onDragStart={(e) => e.preventDefault()}
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <Images className="w-12 h-12 text-muted-foreground" />
          </div>
        )}
      </div>
      <div className="p-4">
        <h3
          className="font-display font-bold text-sm md:text-base leading-snug"
          style={{ color: "#1a3a6b" }}
        >
          {name}
        </h3>
        {description && (
          <p className="text-xs text-muted-foreground mt-1 line-clamp-2">
            {description}
          </p>
        )}
      </div>
    </button>
  );
}

// ── Album detail ──────────────────────────────────────────────────────────────

function AlbumDetail({
  album,
  lang,
  onBack,
}: {
  album: GalleryAlbum;
  lang: "en" | "hi" | "pa";
  onBack: () => void;
}) {
  const { data: photos, isLoading } = usePhotosByAlbum(album.id);
  const { t } = useTranslation();
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const photoList = photos ?? [];
  const albumName = pick(album.nameEn, album.nameHi, album.namePa, lang);

  return (
    <div>
      <div className="flex items-center gap-3 mb-6 flex-wrap">
        <Button
          variant="ghost"
          size="sm"
          onClick={onBack}
          style={{ color: "#1a3a6b" }}
          data-ocid="gallery-back"
        >
          <ArrowLeft className="w-4 h-4 mr-1" /> {t("gallery.backToAlbums")}
        </Button>
        <div className="h-4 w-px bg-border" />
        <h2
          className="font-display font-bold text-lg"
          style={{ color: "#1a3a6b" }}
        >
          {albumName}
        </h2>
        <Badge
          variant="outline"
          style={{ borderColor: "#c9a84c", color: "#7a5f1a" }}
        >
          {photoList.length}{" "}
          {photoList.length !== 1
            ? t("gallery.photosPlural")
            : t("gallery.photos")}
        </Badge>
      </div>

      {isLoading ? (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {["p1", "p2", "p3", "p4", "p5", "p6"].map((k) => (
            <Skeleton key={k} className="aspect-square rounded-lg" />
          ))}
        </div>
      ) : photoList.length === 0 ? (
        <div
          className="text-center py-16 rounded-lg border"
          style={{ background: "#f0f4f9" }}
          data-ocid="album-empty"
        >
          <Images className="w-12 h-12 mx-auto mb-3 text-muted-foreground" />
          <p className="font-semibold" style={{ color: "#1a3a6b" }}>
            {t("gallery.noPhotosYet")}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
          {photoList.map((photo, idx) => {
            const caption = pick(
              photo.captionEn,
              photo.captionHi,
              photo.captionPa,
              lang,
            );
            return (
              <button
                key={photo.id.toString()}
                type="button"
                onClick={() => setLightboxIdx(idx)}
                className="group relative aspect-square rounded-lg overflow-hidden focus-visible:outline-none focus-visible:ring-2 transition-smooth"
                style={{ background: "rgba(26,58,107,0.06)" }}
                aria-label={`View photo: ${caption || `Photo ${idx + 1}`}`}
                data-ocid="gallery-photo"
              >
                <img
                  src={photo.imageUrl}
                  alt={caption}
                  className="w-full h-full object-cover transition-smooth group-hover:scale-105 no-save-interactive"
                  onContextMenu={(e) => e.preventDefault()}
                  onDragStart={(e) => e.preventDefault()}
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-smooth flex items-end">
                  {caption && (
                    <p className="text-white text-xs p-2 opacity-0 group-hover:opacity-100 transition-smooth truncate w-full">
                      {caption}
                    </p>
                  )}
                </div>
              </button>
            );
          })}
        </div>
      )}

      {lightboxIdx !== null && (
        <Lightbox
          photos={photoList}
          index={lightboxIdx}
          lang={lang}
          onClose={() => setLightboxIdx(null)}
          onPrev={() =>
            setLightboxIdx((i) => (i !== null && i > 0 ? i - 1 : i))
          }
          onNext={() =>
            setLightboxIdx((i) =>
              i !== null && i < photoList.length - 1 ? i + 1 : i,
            )
          }
        />
      )}
    </div>
  );
}

// ── Main page ─────────────────────────────────────────────────────────────────

export default function GalleryPage() {
  const { data: albums, isLoading } = useAlbums();
  const { t } = useTranslation();
  const { lang } = useI18n();
  const [selectedAlbum, setSelectedAlbum] = useState<GalleryAlbum | null>(null);

  const selectedAlbumName = selectedAlbum
    ? pick(
        selectedAlbum.nameEn,
        selectedAlbum.nameHi,
        selectedAlbum.namePa,
        lang,
      )
    : null;
  const selectedAlbumDesc = selectedAlbum
    ? pick(
        selectedAlbum.descriptionEn,
        selectedAlbum.descriptionHi,
        selectedAlbum.descriptionPa,
        lang,
      )
    : null;

  return (
    <Layout>
      {/* ── Page Header ───────────────────────────────────────────────────── */}
      <div
        className="py-10 md:py-14 text-center"
        style={{
          background: "linear-gradient(135deg, #1a3a6b 0%, #0f2347 100%)",
        }}
      >
        <h1 className="text-3xl md:text-4xl font-display font-bold text-white mb-2">
          {selectedAlbumName ?? t("gallery.pageTitle")}
        </h1>
        <div
          className="w-16 h-1 mx-auto rounded"
          style={{ background: "#c9a84c" }}
        />
        <p className="text-white/70 text-sm mt-3">
          {selectedAlbum
            ? selectedAlbumDesc || t("gallery.photosFromAlbum")
            : t("gallery.pageSubtitle")}
        </p>
      </div>

      {/* ── Content ───────────────────────────────────────────────────────── */}
      <section className="bg-background py-10 md:py-14">
        <div className="container mx-auto px-4">
          {selectedAlbum ? (
            <AlbumDetail
              album={selectedAlbum}
              lang={lang}
              onBack={() => setSelectedAlbum(null)}
            />
          ) : isLoading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {["a1", "a2", "a3", "a4", "a5", "a6"].map((k) => (
                <Skeleton key={k} className="h-56 rounded-lg" />
              ))}
            </div>
          ) : (albums ?? []).length === 0 ? (
            <div
              className="text-center py-20 rounded-lg border"
              style={{ background: "#f0f4f9" }}
              data-ocid="gallery-empty"
            >
              <Images className="w-14 h-14 mx-auto mb-4 text-muted-foreground" />
              <p
                className="font-display font-bold text-xl mb-2"
                style={{ color: "#1a3a6b" }}
              >
                {t("gallery.noAlbumsYet")}
              </p>
              <p className="text-sm text-muted-foreground">
                {t("gallery.albumsWillAppear")}
              </p>
            </div>
          ) : (
            <div
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
              data-ocid="albums-grid"
            >
              {(albums ?? []).map((album) => (
                <AlbumCard
                  key={album.id.toString()}
                  album={album}
                  lang={lang}
                  onClick={() => setSelectedAlbum(album)}
                />
              ))}
            </div>
          )}
        </div>
      </section>
    </Layout>
  );
}
