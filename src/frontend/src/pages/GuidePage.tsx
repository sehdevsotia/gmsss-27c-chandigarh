import { Skeleton } from "@/components/ui/skeleton";
import { Link } from "@tanstack/react-router";
import { Home } from "lucide-react";
import { Layout } from "../components/Layout";
import { useGuideInfo } from "../hooks/useBackend";
import { useI18n, useTranslation } from "../i18n/index";
import { pick } from "../utils/lang";

function PhotoPlaceholder({ label }: { label: string }) {
  return (
    <div
      className="w-full h-48 rounded flex items-center justify-center"
      style={{ background: "rgba(26,58,107,0.09)" }}
    >
      <span className="text-xs font-medium" style={{ color: "#1a3a6b" }}>
        {label}
      </span>
    </div>
  );
}

export default function GuidePage() {
  const { data: guideInfo, isLoading } = useGuideInfo();
  const { t } = useTranslation();
  const { lang } = useI18n();

  const description = guideInfo
    ? pick(
        guideInfo.descriptionEn,
        guideInfo.descriptionHi,
        guideInfo.descriptionPa,
        lang,
      )
    : "";

  return (
    <Layout>
      {/* Page header */}
      <div
        className="py-10 md:py-14"
        style={{
          background: "linear-gradient(135deg, #1a3a6b 60%, #1e4a8a 100%)",
        }}
      >
        <div className="container mx-auto px-4">
          <nav className="flex items-center gap-2 text-white/60 text-sm mb-4">
            <Link
              to="/"
              className="hover:text-white transition-colors flex items-center gap-1"
            >
              <Home className="w-3 h-3" /> {t("common.home")}
            </Link>
            <span>/</span>
            <span className="text-white">{t("guide.breadcrumb")}</span>
          </nav>
          <h1 className="text-3xl md:text-4xl font-display font-bold text-white mb-3">
            {t("guide.pageTitle")}
          </h1>
          <div
            className="w-16 h-1 rounded mb-4"
            style={{ background: "#c9a84c" }}
          />
          <p className="text-white/80 text-base">{t("guide.pageSubtitle")}</p>
        </div>
      </div>

      {/* Guide content */}
      <section className="bg-background py-12 md:py-16">
        <div className="container mx-auto px-4 max-w-4xl">
          {isLoading ? (
            <div className="space-y-4">
              <Skeleton className="h-6 w-full" />
              <Skeleton className="h-6 w-3/4" />
              <div className="grid grid-cols-2 gap-4 mt-6">
                <Skeleton className="h-48 w-full rounded-xl" />
                <Skeleton className="h-48 w-full rounded-xl" />
              </div>
            </div>
          ) : (
            <div data-ocid="guide-content">
              {description && (
                <p
                  className="text-base text-foreground leading-relaxed mb-8"
                  style={{ color: "#374151" }}
                >
                  {description}
                </p>
              )}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {guideInfo?.photo1Url?.trim() ? (
                  <img
                    src={guideInfo.photo1Url}
                    alt="Scouts and Guides activity 1"
                    className="w-full h-48 object-cover rounded-xl shadow-sm"
                  />
                ) : (
                  <PhotoPlaceholder label="Guides Activity 1" />
                )}
                {guideInfo?.photo2Url?.trim() ? (
                  <img
                    src={guideInfo.photo2Url}
                    alt="Scouts and Guides activity 2"
                    className="w-full h-48 object-cover rounded-xl shadow-sm"
                  />
                ) : (
                  <PhotoPlaceholder label="Guides Activity 2" />
                )}
              </div>
            </div>
          )}
        </div>
      </section>
    </Layout>
  );
}
