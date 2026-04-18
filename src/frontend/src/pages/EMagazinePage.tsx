import { Skeleton } from "@/components/ui/skeleton";
import { BookMarked, Download, Monitor } from "lucide-react";
import { Layout } from "../components/Layout";
import { useMagazineVolumes } from "../hooks/useBackend";
import { useI18n, useTranslation } from "../i18n/index";
import { pick } from "../utils/lang";

// ── Google Drive URL helpers ──────────────────────────────────────────────────
function extractGoogleDriveFileId(url: string): string | null {
  if (!url) return null;
  const fileMatch = url.match(/\/file\/d\/([a-zA-Z0-9_-]+)/);
  if (fileMatch) return fileMatch[1];
  const idMatch = url.match(/[?&]id=([a-zA-Z0-9_-]+)/);
  if (idMatch) return idMatch[1];
  return null;
}

function getReadOnlineUrl(url: string): string {
  const fileId = extractGoogleDriveFileId(url);
  return fileId ? `https://drive.google.com/file/d/${fileId}/preview` : url;
}

function getDownloadUrl(url: string): string {
  const fileId = extractGoogleDriveFileId(url);
  return fileId
    ? `https://drive.google.com/uc?export=download&id=${fileId}`
    : url;
}

// ── Volume Card ───────────────────────────────────────────────────────────────
function VolumeCard({
  id,
  title,
  url,
}: { id: bigint; title: string; url: string }) {
  const { t } = useTranslation();
  const readUrl = getReadOnlineUrl(url);
  const downloadUrl = getDownloadUrl(url);

  return (
    <div
      className="flex flex-col items-center justify-between gap-4 p-6 rounded-xl border-2 text-center"
      style={{
        borderColor: "#c9a84c",
        background: "rgba(201,168,76,0.06)",
      }}
      data-ocid={`magazine-volume-${id}`}
    >
      {/* Icon */}
      <div
        className="w-14 h-14 rounded-full flex items-center justify-center"
        style={{ background: "rgba(26,58,107,0.1)" }}
      >
        <BookMarked className="w-7 h-7" style={{ color: "#1a3a6b" }} />
      </div>

      {/* Title */}
      <p
        className="font-display font-bold text-base leading-snug"
        style={{ color: "#1a3a6b" }}
      >
        {title}
      </p>

      {/* Action buttons */}
      <div className="flex flex-col sm:flex-row gap-2 w-full justify-center">
        <a
          href={readUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-1.5 text-xs font-semibold px-3 py-2 rounded-full transition-all duration-200 hover:opacity-85 active:scale-95"
          style={{ background: "#c9a84c", color: "#1a3a6b" }}
          data-ocid={`vol-read-${id}`}
        >
          <Monitor className="w-3.5 h-3.5" />
          {t("eMagazine.readOnline")}
        </a>
        <a
          href={downloadUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-1.5 text-xs font-semibold px-3 py-2 rounded-full transition-all duration-200 hover:opacity-85 active:scale-95"
          style={{ background: "#1a3a6b", color: "#ffffff" }}
          data-ocid={`vol-download-${id}`}
        >
          <Download className="w-3.5 h-3.5" />
          {t("eMagazine.download")}
        </a>
      </div>
    </div>
  );
}

// ── Page ──────────────────────────────────────────────────────────────────────
export default function EMagazinePage() {
  const { data: volumes, isLoading } = useMagazineVolumes();
  const { t } = useTranslation();
  const { lang } = useI18n();
  const enabledVolumes = (volumes ?? []).filter((v) => v.enabled);

  return (
    <Layout>
      {/* Page Header */}
      <section className="py-10 md:py-14" style={{ background: "#1a3a6b" }}>
        <div className="container mx-auto px-4 text-center">
          <div
            className="inline-flex items-center justify-center w-16 h-16 rounded-full mb-4"
            style={{ background: "rgba(201,168,76,0.2)" }}
          >
            <BookMarked className="w-8 h-8" style={{ color: "#c9a84c" }} />
          </div>
          <h1 className="text-3xl md:text-4xl font-display font-bold text-white mb-2">
            {t("eMagazine.pageTitle")}
          </h1>
          <div
            className="w-16 h-1 mx-auto mb-4 rounded"
            style={{ background: "#c9a84c" }}
          />
          <p className="text-white/80 text-base max-w-xl mx-auto">
            {t("eMagazine.pageSubtitle")}
          </p>
        </div>
      </section>

      {/* Volumes List */}
      <section className="bg-background py-12 md:py-16">
        <div className="container mx-auto px-4 max-w-4xl">
          {isLoading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
              {[1, 2, 3].map((k) => (
                <Skeleton key={k} className="h-52 w-full rounded-xl" />
              ))}
            </div>
          ) : enabledVolumes.length === 0 ? (
            <div
              className="text-center py-20 rounded-xl border"
              style={{ background: "rgba(26,58,107,0.04)" }}
              data-ocid="emagazine-empty-state"
            >
              <BookMarked
                className="w-12 h-12 mx-auto mb-4 opacity-40"
                style={{ color: "#1a3a6b" }}
              />
              <p
                className="text-lg font-semibold mb-1"
                style={{ color: "#1a3a6b" }}
              >
                {t("eMagazine.noVolumes")}
              </p>
              <p className="text-sm text-muted-foreground">
                {t("eMagazine.volumesWillAppear")}
              </p>
            </div>
          ) : (
            <div
              className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6"
              data-ocid="emagazine-volumes-list"
            >
              {enabledVolumes.map((vol) => (
                <VolumeCard
                  key={vol.id.toString()}
                  id={vol.id}
                  title={pick(vol.titleEn, vol.titleHi, vol.titlePa, lang)}
                  url={vol.url}
                />
              ))}
            </div>
          )}
        </div>
      </section>
    </Layout>
  );
}
