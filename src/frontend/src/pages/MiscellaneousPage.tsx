import { Skeleton } from "@/components/ui/skeleton";
import { ExternalLink, FolderOpen, Link2 } from "lucide-react";
import { Layout } from "../components/Layout";
import { useMiscellaneous } from "../hooks/useBackend";
import { useI18n, useTranslation } from "../i18n/index";
import { pick } from "../utils/lang";

export default function MiscellaneousPage() {
  const { data, isLoading } = useMiscellaneous();
  const { t } = useTranslation();
  const { lang } = useI18n();
  const description = data
    ? pick(data.descriptionEn, data.descriptionHi, data.descriptionPa, lang)
    : "";

  return (
    <Layout>
      {/* ── Page Header ──────────────────────────────────────────────────── */}
      <div
        className="py-10 md:py-14"
        style={{
          background: "linear-gradient(135deg, #1a3a6b 0%, #0f2040 100%)",
        }}
      >
        <div className="container mx-auto px-4 text-center">
          <div
            className="inline-flex items-center justify-center w-16 h-16 rounded-full mb-4"
            style={{
              background: "rgba(201,168,76,0.18)",
              border: "2px solid #c9a84c",
            }}
          >
            <FolderOpen className="w-8 h-8" style={{ color: "#c9a84c" }} />
          </div>
          <h1
            className="font-display text-3xl md:text-4xl font-bold mb-2"
            style={{ color: "#c9a84c" }}
          >
            {t("miscellaneous.pageTitle")}
          </h1>
          <p className="text-white/70 text-base max-w-xl mx-auto">
            {t("miscellaneous.pageSubtitle")}
          </p>
        </div>
      </div>

      {/* ── Content ──────────────────────────────────────────────────────── */}
      <section className="bg-background py-12 md:py-16">
        <div className="container mx-auto px-4 max-w-3xl">
          {isLoading ? (
            <div className="space-y-4">
              <Skeleton className="h-5 w-full" />
              <Skeleton className="h-5 w-4/5" />
              <Skeleton className="h-5 w-3/5" />
              <div className="mt-8 space-y-3">
                {["a", "b", "c"].map((k) => (
                  <Skeleton key={k} className="h-14 w-full rounded-lg" />
                ))}
              </div>
            </div>
          ) : (
            <>
              {/* Description */}
              {description && description.trim() !== "" ? (
                <div
                  className="mb-10 text-foreground leading-relaxed text-base border-l-4 pl-4"
                  style={{ borderColor: "#c9a84c" }}
                >
                  {description
                    .split("\n\n")
                    .filter(Boolean)
                    .map((para, i) => (
                      // biome-ignore lint/suspicious/noArrayIndexKey: paragraph order is stable
                      <p key={i} className="mb-3 last:mb-0">
                        {para}
                      </p>
                    ))}
                </div>
              ) : (
                <p className="text-muted-foreground italic mb-10">
                  {t("miscellaneous.noDescription")}
                </p>
              )}

              {/* Links */}
              {data?.links && data.links.length > 0 ? (
                <div>
                  <h2
                    className="font-display text-xl font-bold mb-5 flex items-center gap-2"
                    style={{ color: "#1a3a6b" }}
                  >
                    <Link2 className="w-5 h-5" style={{ color: "#c9a84c" }} />
                    {t("miscellaneous.usefulLinks")}
                  </h2>
                  <ul className="space-y-3" data-ocid="misc-links-list">
                    {data.links.map((link, i) => (
                      // biome-ignore lint/suspicious/noArrayIndexKey: link order is stable
                      <li key={i}>
                        <a
                          href={link.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-3 p-4 rounded-lg border-2 transition-all duration-200 hover:shadow-md group"
                          style={{
                            borderColor: "#c9a84c",
                            background: "rgba(201,168,76,0.06)",
                          }}
                          data-ocid={`misc-link-${i}`}
                        >
                          <div
                            className="flex-shrink-0 w-9 h-9 rounded-full flex items-center justify-center"
                            style={{ background: "rgba(201,168,76,0.18)" }}
                          >
                            <ExternalLink
                              className="w-4 h-4"
                              style={{ color: "#1a3a6b" }}
                            />
                          </div>
                          <div className="min-w-0 flex-1">
                            <p
                              className="font-semibold text-sm leading-tight group-hover:underline"
                              style={{ color: "#1a3a6b" }}
                            >
                              {link.linkLabel}
                            </p>
                            <p className="text-xs text-muted-foreground mt-0.5 truncate">
                              {link.url}
                            </p>
                          </div>
                          <ExternalLink
                            className="flex-shrink-0 w-4 h-4 opacity-40 group-hover:opacity-80 transition-opacity"
                            style={{ color: "#1a3a6b" }}
                          />
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : (
                <div
                  className="flex flex-col items-center py-14 text-center rounded-lg border-2 border-dashed"
                  style={{ borderColor: "#c9a84c30" }}
                  data-ocid="misc-empty-state"
                >
                  <FolderOpen
                    className="w-12 h-12 mb-3 opacity-30"
                    style={{ color: "#1a3a6b" }}
                  />
                  <p
                    className="font-semibold text-base"
                    style={{ color: "#1a3a6b" }}
                  >
                    {t("miscellaneous.noLinks")}
                  </p>
                  <p className="text-muted-foreground text-sm mt-1">
                    {t("miscellaneous.resourcesWillAppear")}
                  </p>
                </div>
              )}
            </>
          )}
        </div>
      </section>
    </Layout>
  );
}
