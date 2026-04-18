import { Skeleton } from "@/components/ui/skeleton";
import { Link } from "@tanstack/react-router";
import { Home } from "lucide-react";
import { Layout } from "../components/Layout";
import { useClubs } from "../hooks/useBackend";
import { useI18n, useTranslation } from "../i18n/index";
import { pick } from "../utils/lang";

function PhotoPlaceholder() {
  return (
    <div
      className="w-full h-36 rounded flex items-center justify-center"
      style={{ background: "rgba(26,58,107,0.09)" }}
    >
      <span className="text-xs font-medium" style={{ color: "#1a3a6b" }}>
        Photo
      </span>
    </div>
  );
}

export default function ClubsPage() {
  const { data: clubs, isLoading } = useClubs();
  const { t } = useTranslation();
  const { lang } = useI18n();
  const sorted = [...(clubs ?? [])].sort(
    (a, b) => Number(a.order) - Number(b.order),
  );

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
            <span className="text-white">{t("clubs.breadcrumb")}</span>
          </nav>
          <h1 className="text-3xl md:text-4xl font-display font-bold text-white mb-3">
            {t("clubs.pageTitle")}
          </h1>
          <div
            className="w-16 h-1 rounded mb-4"
            style={{ background: "#c9a84c" }}
          />
          <p className="text-white/80 text-base md:text-lg max-w-2xl">
            {t("clubs.pageSubtitle")}
          </p>
        </div>
      </div>

      {/* Clubs grid */}
      <section className="bg-background py-12 md:py-16">
        <div className="container mx-auto px-4">
          {isLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[1, 2, 3, 4].map((k) => (
                <Skeleton key={k} className="h-64 w-full rounded-xl" />
              ))}
            </div>
          ) : sorted.length === 0 ? (
            <p className="text-muted-foreground text-center py-16">
              {t("clubs.comingSoon")}
            </p>
          ) : (
            <div
              className="grid grid-cols-1 md:grid-cols-2 gap-6"
              data-ocid="clubs-grid"
            >
              {sorted.map((club) => {
                const name = pick(club.nameEn, club.nameHi, club.namePa, lang);
                const description = pick(
                  club.descriptionEn,
                  club.descriptionHi,
                  club.descriptionPa,
                  lang,
                );
                return (
                  <div
                    key={club.id.toString()}
                    className="bg-card rounded-xl shadow-sm overflow-hidden border"
                    style={{ borderTop: "4px solid #c9a84c" }}
                    data-ocid="club-card"
                  >
                    <div className="p-5">
                      <h3
                        className="text-lg font-display font-bold mb-2"
                        style={{ color: "#1a3a6b" }}
                      >
                        {name}
                      </h3>
                      <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                        {description}
                      </p>
                      <div className="grid grid-cols-2 gap-3">
                        {club.photo1Url?.trim() ? (
                          <img
                            src={club.photo1Url}
                            alt={`${name} activity 1`}
                            className="w-full h-36 object-cover rounded"
                          />
                        ) : (
                          <PhotoPlaceholder />
                        )}
                        {club.photo2Url?.trim() ? (
                          <img
                            src={club.photo2Url}
                            alt={`${name} activity 2`}
                            className="w-full h-36 object-cover rounded"
                          />
                        ) : (
                          <PhotoPlaceholder />
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </section>
    </Layout>
  );
}
