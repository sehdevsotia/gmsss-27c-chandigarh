import { Skeleton } from "@/components/ui/skeleton";
import { Link } from "@tanstack/react-router";
import { Download, FileText, Home } from "lucide-react";
import { Layout } from "../components/Layout";
import { useDisclosureDocs } from "../hooks/useBackend";
import { useI18n, useTranslation } from "../i18n/index";
import { pick } from "../utils/lang";

export default function MandatoryDisclosurePage() {
  const { data: docs, isLoading } = useDisclosureDocs();
  const { t } = useTranslation();
  const { lang } = useI18n();
  const sorted = [...(docs ?? [])].sort(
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
            <span className="text-white">{t("disclosure.breadcrumb")}</span>
          </nav>
          <h1 className="text-3xl md:text-4xl font-display font-bold text-white mb-3">
            {t("disclosure.pageTitle")}
          </h1>
          <div
            className="w-16 h-1 rounded mb-4"
            style={{ background: "#c9a84c" }}
          />
          <p className="text-white/80 text-base md:text-lg max-w-2xl">
            {t("disclosure.pageSubtitle")}
          </p>
        </div>
      </div>

      {/* Documents table */}
      <section className="bg-background py-12 md:py-16">
        <div className="container mx-auto px-4 max-w-4xl">
          {isLoading ? (
            <div className="space-y-3">
              {["d1", "d2", "d3", "d4", "d5", "d6"].map((k) => (
                <Skeleton key={k} className="h-14 w-full rounded" />
              ))}
            </div>
          ) : (
            <div
              className="rounded-xl overflow-hidden border shadow-sm"
              data-ocid="disclosure-table"
            >
              {/* Table header */}
              <div
                className="grid grid-cols-[3rem_1fr_10rem] gap-4 px-5 py-3 text-sm font-semibold text-white"
                style={{ background: "#1a3a6b" }}
              >
                <span>{t("disclosure.serialNo")}</span>
                <span>{t("disclosure.documentName")}</span>
                <span className="text-center">{t("disclosure.download")}</span>
              </div>

              {/* Rows */}
              {sorted.map((doc, idx) => {
                const docLabel = pick(
                  doc.docLabelEn,
                  doc.docLabelHi,
                  doc.docLabelPa,
                  lang,
                );
                return (
                  <div
                    key={doc.id.toString()}
                    className="grid grid-cols-[3rem_1fr_10rem] gap-4 px-5 py-3.5 items-center border-b last:border-b-0 text-sm transition-colors"
                    style={{
                      background: idx % 2 === 0 ? "#ffffff" : "#f7f9fc",
                    }}
                    data-ocid="disclosure-row"
                  >
                    <span className="text-muted-foreground font-medium">
                      {idx + 1}
                    </span>
                    <div className="flex items-center gap-2 min-w-0">
                      <FileText
                        className="w-4 h-4 flex-shrink-0"
                        style={{ color: "#1a3a6b" }}
                      />
                      <span
                        className="font-medium truncate"
                        style={{ color: "#1a3a6b" }}
                      >
                        {docLabel}
                      </span>
                    </div>
                    <div className="flex justify-center">
                      {doc.pdfUrl?.trim() ? (
                        <a
                          href={doc.pdfUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded text-xs font-semibold transition-all duration-200 hover:opacity-90"
                          style={{ background: "#c9a84c", color: "#1a3a6b" }}
                          data-ocid="download-pdf-btn"
                        >
                          <Download className="w-3 h-3" />
                          {t("disclosure.downloadBtn")}
                        </a>
                      ) : (
                        <span className="text-xs text-muted-foreground">
                          {t("disclosure.notUploaded")}
                        </span>
                      )}
                    </div>
                  </div>
                );
              })}

              {sorted.length === 0 && (
                <div className="px-5 py-10 text-center text-muted-foreground text-sm">
                  {t("disclosure.comingSoon")}
                </div>
              )}
            </div>
          )}
        </div>
      </section>
    </Layout>
  );
}
