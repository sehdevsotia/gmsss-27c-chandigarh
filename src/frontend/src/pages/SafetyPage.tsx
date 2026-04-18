import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Download, ExternalLink, FileText, ShieldCheck } from "lucide-react";
import { Layout } from "../components/Layout";
import { useSafetyDocuments, useSafetyPledge } from "../hooks/useBackend";
import { useI18n, useTranslation } from "../i18n/index";
import { convertGoogleDriveUrl } from "../lib/driveUtils";
import { type Lang, pick } from "../utils/lang";

function driveToDownload(url: string): string {
  try {
    const converted = convertGoogleDriveUrl(url, "pdf");
    const idMatch = converted.match(/(?:\/d\/|id=)([-\w]{25,})/);
    if (idMatch)
      return `https://drive.google.com/uc?export=download&id=${idMatch[1]}`;
  } catch {
    // ignore
  }
  return url;
}

/** Extract year from title if it ends with " (YYYY)" */
function extractTitleAndYear(
  doc: {
    titleEn: string;
    titleHi: string;
    titlePa: string;
    year?: string;
  },
  lang: Lang,
): {
  baseTitle: string;
  year: string;
} {
  const localizedTitle = pick(doc.titleEn, doc.titleHi, doc.titlePa, lang);
  if (doc.year) return { baseTitle: localizedTitle, year: doc.year };
  const m = localizedTitle.match(/^(.*)\s+\((\d{4})\)$/);
  if (m) return { baseTitle: m[1], year: m[2] };
  return { baseTitle: localizedTitle, year: "" };
}

export default function SafetyPage() {
  const { t } = useTranslation();
  const { lang } = useI18n();
  const { data: docs, isLoading: docsLoading } = useSafetyDocuments();
  const { data: pledge, isLoading: pledgeLoading } = useSafetyPledge();

  const enabledDocs = (docs ?? []).filter((d) => d.enabled);

  return (
    <Layout>
      {/* Hero banner */}
      <div className="bg-primary text-primary-foreground py-10">
        <div className="container mx-auto px-4">
          <div className="flex items-center gap-3 mb-2">
            <ShieldCheck className="w-8 h-8 text-accent" />
            <h1 className="font-display text-3xl font-bold">
              {t("infrastructure.schoolSafety")}
            </h1>
          </div>
          <p className="text-primary-foreground/75 text-lg">
            {t("infrastructure.safetySubtitle")}
          </p>
        </div>
      </div>

      <div className="bg-background py-12">
        <div className="container mx-auto px-4 max-w-3xl space-y-10">
          {/* Safety Pledge */}
          {pledgeLoading ? (
            <Skeleton className="h-28 w-full" />
          ) : pledge?.enabled && pledge.text ? (
            <div
              className="rounded-xl p-6 border-l-4"
              style={{
                background: "rgba(26,58,107,0.05)",
                borderColor: "#c9a84c",
              }}
              data-ocid="safety.pledge_section"
            >
              <div className="flex items-center gap-2 mb-3">
                <ShieldCheck
                  className="w-5 h-5 flex-shrink-0"
                  style={{ color: "#1a3a6b" }}
                />
                <h2
                  className="font-display font-bold text-lg"
                  style={{ color: "#1a3a6b" }}
                >
                  {t("infrastructure.safetyPledge")}
                </h2>
              </div>
              <p className="text-foreground leading-relaxed whitespace-pre-line text-sm">
                {pledge.text}
              </p>
            </div>
          ) : null}

          {/* Safety Documents */}
          <div>
            <div className="flex items-center gap-2 mb-6">
              <FileText
                className="w-6 h-6 flex-shrink-0"
                style={{ color: "#1a3a6b" }}
              />
              <h2
                className="font-display font-bold text-2xl"
                style={{ color: "#1a3a6b" }}
              >
                {t("infrastructure.safetyDocs")}
              </h2>
              <div
                className="flex-1 h-0.5 ml-3 rounded"
                style={{ background: "#c9a84c" }}
              />
            </div>

            {docsLoading ? (
              <div className="space-y-3">
                {[1, 2, 3].map((k) => (
                  <Skeleton key={k} className="h-20 w-full" />
                ))}
              </div>
            ) : enabledDocs.length === 0 ? (
              <Card data-ocid="safety.empty_state">
                <CardContent className="py-12 text-center">
                  <ShieldCheck className="w-12 h-12 mx-auto mb-3 text-muted-foreground/30" />
                  <p className="text-muted-foreground font-medium">
                    {t("infrastructure.noDocs")}
                  </p>
                  <p className="text-sm text-muted-foreground mt-1">
                    Safety documents will appear here once published by the
                    admin.
                  </p>
                </CardContent>
              </Card>
            ) : (
              <div className="space-y-3" data-ocid="safety.docs_list">
                {enabledDocs.map((doc, idx) => {
                  const { baseTitle, year } = extractTitleAndYear(doc, lang);
                  return (
                    <Card
                      key={doc.id.toString()}
                      className="border hover:shadow-md transition-shadow duration-200"
                      data-ocid={`safety.item.${idx + 1}`}
                    >
                      <CardContent className="py-4 px-5">
                        <div className="flex items-center gap-4">
                          <div
                            className="flex-shrink-0 w-12 h-12 rounded-full flex items-center justify-center"
                            style={{ background: "rgba(26,58,107,0.08)" }}
                          >
                            <FileText
                              className="w-5 h-5"
                              style={{ color: "#1a3a6b" }}
                            />
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2 flex-wrap">
                              <p
                                className="font-semibold text-sm md:text-base"
                                style={{ color: "#1a3a6b" }}
                              >
                                {baseTitle}
                              </p>
                              {year && (
                                <span
                                  className="text-xs font-bold px-2 py-0.5 rounded-full flex-shrink-0"
                                  style={{
                                    background: "rgba(201,168,76,0.15)",
                                    color: "#7a5000",
                                    border: "1px solid rgba(201,168,76,0.45)",
                                  }}
                                >
                                  {year}
                                </span>
                              )}
                            </div>
                            <p className="text-xs text-muted-foreground mt-0.5">
                              Safety Document #{idx + 1}
                            </p>
                          </div>
                          {doc.url ? (
                            <div className="flex gap-2 flex-shrink-0">
                              <Button
                                asChild
                                size="sm"
                                variant="outline"
                                className="text-xs border-primary/30 text-primary hover:bg-primary/5"
                                data-ocid={`safety.view_button.${idx + 1}`}
                              >
                                <a
                                  href={doc.url}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                >
                                  <ExternalLink className="w-3.5 h-3.5 mr-1.5" />
                                  View
                                </a>
                              </Button>
                              <Button
                                asChild
                                size="sm"
                                className="text-xs"
                                style={{
                                  background: "#1a3a6b",
                                  color: "#fff",
                                }}
                                data-ocid={`safety.download_button.${idx + 1}`}
                              >
                                <a
                                  href={driveToDownload(doc.url)}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                >
                                  <Download className="w-3.5 h-3.5 mr-1.5" />
                                  {t("common.download")}
                                </a>
                              </Button>
                            </div>
                          ) : (
                            <span className="text-xs text-muted-foreground italic">
                              {t("infrastructure.notUploaded")}
                            </span>
                          )}
                        </div>
                      </CardContent>
                    </Card>
                  );
                })}
              </div>
            )}
          </div>

          {/* Back note */}
          <p
            className="text-sm text-muted-foreground text-center mt-4"
            data-ocid="safety.note"
          >
            {t("infrastructure.safetyContactNote")}
          </p>
        </div>
      </div>
    </Layout>
  );
}
