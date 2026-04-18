import { Skeleton } from "@/components/ui/skeleton";
import { UserCircle2 } from "lucide-react";
import { Layout } from "../components/Layout";
import { usePrincipalMessage } from "../hooks/useBackend";
import { useI18n, useTranslation } from "../i18n/index";
import { pick } from "../utils/lang";

export default function PrincipalPage() {
  const { data: principal, isLoading } = usePrincipalMessage();
  const { t } = useTranslation();
  const { lang } = useI18n();

  const principalName = principal
    ? pick(principal.nameEn, principal.nameHi, principal.namePa, lang)
    : "Principal";
  const principalDesignation = principal
    ? pick(
        principal.designationEn,
        principal.designationHi,
        principal.designationPa,
        lang,
      )
    : "Principal";
  const principalMessage = principal
    ? pick(principal.messageEn, principal.messageHi, principal.messagePa, lang)
    : "";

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
          {t("principal.pageTitle")}
        </h1>
        <div
          className="w-16 h-1 mx-auto rounded"
          style={{ background: "#c9a84c" }}
        />
        <p className="text-white/70 text-sm mt-3">
          {t("principal.pageSubtitle")}
        </p>
      </div>

      {/* ── Content ───────────────────────────────────────────────────────── */}
      <section className="bg-background py-12 md:py-16">
        <div className="container mx-auto px-4 max-w-4xl">
          {isLoading ? (
            <div className="flex flex-col md:flex-row gap-8 items-center md:items-start">
              <Skeleton className="w-48 h-48 rounded-full flex-shrink-0" />
              <div className="flex-1 space-y-4 w-full">
                <Skeleton className="h-8 w-48" />
                <Skeleton className="h-4 w-32" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-3/4" />
              </div>
            </div>
          ) : (
            <div className="flex flex-col md:flex-row gap-8 md:gap-12 items-center md:items-start">
              {/* Photo */}
              <div className="flex-shrink-0 flex flex-col items-center text-center">
                <div
                  className="w-44 h-44 rounded-full overflow-hidden border-4 shadow-md"
                  style={{ borderColor: "#c9a84c" }}
                >
                  {principal?.photoUrl ? (
                    <img
                      src={principal.photoUrl}
                      alt={`Principal ${principalName}`}
                      className="w-full h-full object-cover no-save"
                      onContextMenu={(e) => e.preventDefault()}
                      onDragStart={(e) => e.preventDefault()}
                    />
                  ) : (
                    <div
                      className="w-full h-full flex items-center justify-center"
                      style={{ background: "rgba(26,58,107,0.08)" }}
                    >
                      <UserCircle2
                        className="w-20 h-20"
                        style={{ color: "#1a3a6b" }}
                      />
                    </div>
                  )}
                </div>
                <p
                  className="mt-4 font-display font-bold text-lg"
                  style={{ color: "#1a3a6b" }}
                >
                  {principalName}
                </p>
                <p className="text-sm text-muted-foreground mt-1">
                  {principalDesignation}
                </p>
                <p
                  className="text-xs font-medium mt-1 uppercase tracking-widest"
                  style={{ color: "#c9a84c" }}
                >
                  {t("principal.schoolName")}
                </p>
              </div>

              {/* Message */}
              <div className="flex-1 min-w-0">
                <h2
                  className="text-2xl md:text-3xl font-display font-bold mb-1 gold-underline inline-block"
                  style={{ color: "#1a3a6b" }}
                >
                  {t("principal.greeting")}
                </h2>
                <div
                  className="mt-6 space-y-4 text-foreground leading-relaxed border-l-4 pl-5"
                  style={{ borderColor: "#c9a84c" }}
                >
                  {principalMessage
                    .split("\n\n")
                    .filter(Boolean)
                    .map((para, i) => (
                      // biome-ignore lint/suspicious/noArrayIndexKey: paragraph order is stable
                      <p key={i} className="text-sm md:text-base">
                        {para}
                      </p>
                    ))}
                  {(!principalMessage || principalMessage.trim() === "") && (
                    <p className="text-sm md:text-base text-muted-foreground italic">
                      {t("principal.noMessage")}
                    </p>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* ── Quote banner ──────────────────────────────────────────────────── */}
      <section className="py-8 text-center" style={{ background: "#f0f4f9" }}>
        <p className="text-sm text-muted-foreground italic max-w-xl mx-auto px-4">
          {t("principal.quote")}
        </p>
      </section>
    </Layout>
  );
}
