import { Skeleton } from "@/components/ui/skeleton";
import { Link } from "@tanstack/react-router";
import { Home, Phone, School } from "lucide-react";
import { Layout } from "../components/Layout";
import { useClusterSchools } from "../hooks/useBackend";
import { useTranslation } from "../i18n/index";

export default function ClusterHeadPage() {
  const { data: schools, isLoading } = useClusterSchools();
  const { t } = useTranslation();
  const sorted = [...(schools ?? [])].sort(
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
            <span className="text-white">{t("clusterHead.breadcrumb")}</span>
          </nav>
          <h1 className="text-3xl md:text-4xl font-display font-bold text-white mb-3">
            {t("clusterHead.pageTitle")}
          </h1>
          <div
            className="w-16 h-1 rounded mb-4"
            style={{ background: "#c9a84c" }}
          />
          <p className="text-white/80 text-base md:text-lg max-w-2xl">
            {t("clusterHead.pageSubtitle")}
          </p>
        </div>
      </div>

      {/* Cluster schools table */}
      <section className="bg-background py-12 md:py-16">
        <div className="container mx-auto px-4 max-w-5xl">
          {isLoading ? (
            <div className="space-y-3">
              {["s1", "s2", "s3", "s4", "s5"].map((k) => (
                <Skeleton key={k} className="h-14 w-full rounded" />
              ))}
            </div>
          ) : (
            <div
              className="rounded-xl overflow-hidden border shadow-sm"
              data-ocid="cluster-table"
            >
              {/* Table header */}
              <div
                className="grid grid-cols-[3rem_1fr_1fr_1fr] gap-4 px-5 py-3 text-sm font-semibold text-white"
                style={{ background: "#1a3a6b" }}
              >
                <span>{t("clusterHead.serialNo")}</span>
                <span>{t("clusterHead.schoolName")}</span>
                <span>{t("clusterHead.principalName")}</span>
                <span>{t("clusterHead.contactNo")}</span>
              </div>

              {/* Rows */}
              {sorted.map((school, idx) => (
                <div
                  key={school.id.toString()}
                  className="grid grid-cols-[3rem_1fr_1fr_1fr] gap-4 px-5 py-4 items-center border-b last:border-b-0 text-sm transition-colors"
                  style={{ background: idx % 2 === 0 ? "#ffffff" : "#f7f9fc" }}
                  data-ocid="cluster-school-row"
                >
                  <span className="text-muted-foreground font-medium">
                    {idx + 1}
                  </span>
                  <div className="flex items-start gap-2 min-w-0">
                    <School
                      className="w-4 h-4 mt-0.5 flex-shrink-0"
                      style={{ color: "#1a3a6b" }}
                    />
                    <span
                      className="font-medium leading-snug"
                      style={{ color: "#1a3a6b" }}
                    >
                      {school.schoolName}
                    </span>
                  </div>
                  <span className="text-foreground">
                    {school.principalName}
                  </span>
                  <div className="flex items-center gap-1.5">
                    <Phone className="w-3.5 h-3.5 flex-shrink-0 text-muted-foreground" />
                    <span className="text-foreground">{school.contactNo}</span>
                  </div>
                </div>
              ))}

              {sorted.length === 0 && (
                <div className="px-5 py-10 text-center text-muted-foreground text-sm">
                  {t("clusterHead.comingSoon")}
                </div>
              )}
            </div>
          )}
        </div>
      </section>
    </Layout>
  );
}
