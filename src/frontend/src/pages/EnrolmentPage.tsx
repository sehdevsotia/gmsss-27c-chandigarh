import { Skeleton } from "@/components/ui/skeleton";
import { Link } from "@tanstack/react-router";
import { Home } from "lucide-react";
import { Layout } from "../components/Layout";
import { useEnrolment } from "../hooks/useBackend";
import { useTranslation } from "../i18n/index";

export default function EnrolmentPage() {
  const { data: enrolment, isLoading } = useEnrolment();
  const { t } = useTranslation();
  const sorted = [...(enrolment ?? [])].sort(
    (a, b) => Number(a.id) - Number(b.id),
  );

  const totals = sorted.reduce(
    (acc, row) => ({
      boys: acc.boys + Number(row.boys),
      girls: acc.girls + Number(row.girls),
      total: acc.total + Number(row.total),
    }),
    { boys: 0, girls: 0, total: 0 },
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
            <span className="text-white">{t("enrolment.breadcrumb")}</span>
          </nav>
          <h1 className="text-3xl md:text-4xl font-display font-bold text-white mb-3">
            {t("enrolment.pageTitle")}
          </h1>
          <div
            className="w-16 h-1 rounded mb-4"
            style={{ background: "#c9a84c" }}
          />
          <p className="text-white/80 text-base md:text-lg max-w-2xl">
            {t("enrolment.pageSubtitle")}
          </p>
        </div>
      </div>

      {/* Enrolment table */}
      <section className="bg-background py-12 md:py-16">
        <div className="container mx-auto px-4 max-w-3xl">
          {isLoading ? (
            <div className="space-y-3">
              {["e1", "e2", "e3", "e4", "e5", "e6", "e7", "e8"].map((k) => (
                <Skeleton key={k} className="h-12 w-full rounded" />
              ))}
            </div>
          ) : (
            <div
              className="rounded-xl overflow-hidden border shadow-sm"
              data-ocid="enrolment-table"
            >
              {/* Table header */}
              <div
                className="grid grid-cols-[1fr_1fr_6rem_6rem_6rem] gap-4 px-5 py-3 text-sm font-semibold text-white"
                style={{ background: "#1a3a6b" }}
              >
                <span>{t("enrolment.class")}</span>
                <span>{t("enrolment.section")}</span>
                <span className="text-right">{t("enrolment.boys")}</span>
                <span className="text-right">{t("enrolment.girls")}</span>
                <span className="text-right">{t("enrolment.total")}</span>
              </div>

              {/* Data rows */}
              {sorted.map((row, idx) => (
                <div
                  key={row.id.toString()}
                  className="grid grid-cols-[1fr_1fr_6rem_6rem_6rem] gap-4 px-5 py-3 items-center border-b text-sm transition-colors"
                  style={{ background: idx % 2 === 0 ? "#ffffff" : "#f7f9fc" }}
                  data-ocid="enrolment-row"
                >
                  <span className="font-medium" style={{ color: "#1a3a6b" }}>
                    {row.className}
                  </span>
                  <span className="text-foreground">{row.section}</span>
                  <span className="text-right text-foreground tabular-nums">
                    {Number(row.boys)}
                  </span>
                  <span className="text-right text-foreground tabular-nums">
                    {Number(row.girls)}
                  </span>
                  <span
                    className="text-right font-semibold tabular-nums"
                    style={{ color: "#1a3a6b" }}
                  >
                    {Number(row.total)}
                  </span>
                </div>
              ))}

              {/* Total row */}
              {sorted.length > 0 && (
                <div
                  className="grid grid-cols-[1fr_1fr_6rem_6rem_6rem] gap-4 px-5 py-3.5 items-center text-sm font-bold"
                  style={{
                    background: "rgba(201,168,76,0.15)",
                    borderTop: "2px solid #c9a84c",
                  }}
                  data-ocid="enrolment-total-row"
                >
                  <span style={{ color: "#1a3a6b" }}>
                    {t("enrolment.grandTotal")}
                  </span>
                  <span />
                  <span
                    className="text-right tabular-nums"
                    style={{ color: "#1a3a6b" }}
                  >
                    {totals.boys}
                  </span>
                  <span
                    className="text-right tabular-nums"
                    style={{ color: "#1a3a6b" }}
                  >
                    {totals.girls}
                  </span>
                  <span
                    className="text-right tabular-nums"
                    style={{ color: "#1a3a6b" }}
                  >
                    {totals.total}
                  </span>
                </div>
              )}

              {sorted.length === 0 && (
                <div className="px-5 py-10 text-center text-muted-foreground text-sm">
                  {t("enrolment.comingSoon")}
                </div>
              )}
            </div>
          )}
        </div>
      </section>
    </Layout>
  );
}
