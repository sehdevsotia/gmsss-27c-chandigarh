import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Link } from "@tanstack/react-router";
import {
  AlertTriangle,
  Building2,
  ChevronRight,
  Download,
  Droplets,
  FileText,
  Flame,
  FlaskConical,
  GraduationCap,
  Home,
  ShieldCheck,
} from "lucide-react";
import { useState } from "react";
import { Layout } from "../components/Layout";
import {
  useFacilities,
  useSafetyDocuments,
  useSafetyPledge,
} from "../hooks/useBackend";
import { useTranslation } from "../i18n/index";

type Tab = "labs" | "safety";

function PhotoPlaceholder({ label }: { label: string }) {
  return (
    <div
      className="w-full h-36 rounded flex flex-col items-center justify-center gap-2"
      style={{ background: "rgba(26,58,107,0.10)" }}
    >
      <FlaskConical className="w-8 h-8" style={{ color: "#1a3a6b" }} />
      <span className="text-xs font-medium" style={{ color: "#1a3a6b" }}>
        {label}
      </span>
    </div>
  );
}

function isPlaceholderOrEmpty(url: string) {
  return !url || url === "/placeholder-lab.jpg" || url.trim() === "";
}

const DOC_ICONS: Record<string, React.ElementType> = {
  water: Droplets,
  fire: Flame,
  cbse: GraduationCap,
  affiliation: GraduationCap,
};

function getDocIcon(docType: string): React.ElementType {
  const key = docType.toLowerCase();
  for (const [k, icon] of Object.entries(DOC_ICONS)) {
    if (key.includes(k)) return icon;
  }
  return FileText;
}

export default function InfrastructurePage() {
  const [activeTab, setActiveTab] = useState<Tab>("labs");
  const { t } = useTranslation();

  const { data: facilities, isLoading: facilitiesLoading } = useFacilities();
  const { data: pledge, isLoading: pledgeLoading } = useSafetyPledge();
  const { data: safetyDocs, isLoading: docsLoading } = useSafetyDocuments();

  const sorted = [...(facilities ?? [])].sort(
    (a, b) => Number(a.order) - Number(b.order),
  );

  const TABS = [
    {
      key: "labs" as const,
      label: t("infrastructure.labsWorkshops"),
      icon: FlaskConical,
    },
    {
      key: "safety" as const,
      label: t("infrastructure.schoolSafety"),
      icon: ShieldCheck,
    },
  ];

  return (
    <Layout>
      {/* ── Page header ───────────────────────────────────────────────────── */}
      <div
        className="py-10 md:py-14"
        style={{
          background: "linear-gradient(135deg, #1a3a6b 60%, #1e4a8a 100%)",
        }}
      >
        <div className="container mx-auto px-4">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-1.5 text-xs text-white/60 mb-4">
            <Link
              to="/"
              className="hover:text-white/90 transition-colors flex items-center gap-1"
            >
              <Home className="w-3.5 h-3.5" /> {t("common.home")}
            </Link>
            <ChevronRight className="w-3 h-3" />
            <span className="text-white/90">
              {t("infrastructure.breadcrumb")}
            </span>
          </nav>

          <div className="flex items-center gap-3 mb-2">
            <div
              className="w-11 h-11 rounded-full flex items-center justify-center flex-shrink-0"
              style={{ background: "rgba(201,168,76,0.20)" }}
            >
              <Building2 className="w-6 h-6" style={{ color: "#c9a84c" }} />
            </div>
            <h1 className="text-2xl md:text-4xl font-display font-bold text-white">
              {t("infrastructure.pageTitle")}
            </h1>
          </div>
          <p className="text-white/70 text-sm md:text-base max-w-2xl mt-2">
            {t("infrastructure.pageSubtitle")}
          </p>
        </div>
      </div>

      {/* ── Tabs ─────────────────────────────────────────────────────────── */}
      <div
        className="border-b sticky top-0 z-10 bg-background"
        style={{ borderColor: "rgba(26,58,107,0.15)" }}
      >
        <div className="container mx-auto px-4">
          <div className="flex gap-0">
            {TABS.map(({ key, label, icon: Icon }) => (
              <button
                key={key}
                type="button"
                onClick={() => setActiveTab(key)}
                className={`flex items-center gap-2 px-5 py-3.5 text-sm font-semibold border-b-2 transition-colors duration-200 ${
                  activeTab === key
                    ? "border-[#c9a84c] text-[#1a3a6b]"
                    : "border-transparent text-muted-foreground hover:text-[#1a3a6b]"
                }`}
                data-ocid={`infra-tab-${key}`}
              >
                <Icon className="w-4 h-4" />
                {label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* ── Labs & Workshops ──────────────────────────────────────────────── */}
      {activeTab === "labs" && (
        <section className="bg-background py-10 md:py-14">
          <div className="container mx-auto px-4">
            <h2
              className="text-xl md:text-2xl font-display font-bold mb-2"
              style={{ color: "#1a3a6b" }}
            >
              {t("infrastructure.labsTitle")}
            </h2>
            <div
              className="w-14 h-1 rounded mb-8"
              style={{ background: "#c9a84c" }}
            />

            {facilitiesLoading ? (
              <div className="grid sm:grid-cols-2 gap-6">
                {[1, 2, 3, 4].map((k) => (
                  <Skeleton key={k} className="h-72 w-full rounded-lg" />
                ))}
              </div>
            ) : sorted.length === 0 ? (
              <div className="text-center py-16 text-muted-foreground">
                <FlaskConical className="w-12 h-12 mx-auto mb-3 opacity-30" />
                <p className="font-medium">
                  {t("infrastructure.noFacilities")}
                </p>
              </div>
            ) : (
              <div
                className="grid grid-cols-1 sm:grid-cols-2 gap-6"
                data-ocid="facilities-grid"
              >
                {sorted.map((facility) => (
                  <div
                    key={facility.id.toString()}
                    className="rounded-lg border overflow-hidden card-shadow"
                    data-ocid={`facility-card-${facility.id}`}
                  >
                    <div
                      className="px-5 py-4 flex items-center justify-between gap-3"
                      style={{ background: "#1a3a6b" }}
                    >
                      <h3 className="font-display font-bold text-white text-base leading-tight">
                        {facility.title}
                      </h3>
                      {facility.category && (
                        <Badge
                          className="text-xs flex-shrink-0"
                          style={{
                            background: "rgba(201,168,76,0.25)",
                            color: "#c9a84c",
                            border: "1px solid rgba(201,168,76,0.4)",
                          }}
                        >
                          {facility.category}
                        </Badge>
                      )}
                    </div>

                    <div className="p-4 bg-card">
                      <div className="grid grid-cols-2 gap-3 mb-4">
                        {isPlaceholderOrEmpty(facility.photo1Url) ? (
                          <PhotoPlaceholder label="View 1" />
                        ) : (
                          <img
                            src={facility.photo1Url}
                            alt={`${facility.title} — View 1`}
                            className="w-full h-36 object-cover rounded"
                          />
                        )}
                        {isPlaceholderOrEmpty(facility.photo2Url) ? (
                          <PhotoPlaceholder label="View 2" />
                        ) : (
                          <img
                            src={facility.photo2Url}
                            alt={`${facility.title} — View 2`}
                            className="w-full h-36 object-cover rounded"
                          />
                        )}
                      </div>
                      {facility.description && (
                        <p className="text-sm text-muted-foreground leading-relaxed">
                          {facility.description}
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>
      )}

      {/* ── School Safety ─────────────────────────────────────────────────── */}
      {activeTab === "safety" && (
        <section className="bg-background py-10 md:py-14">
          <div className="container mx-auto px-4 max-w-3xl">
            {/* Safety Pledge */}
            <div className="mb-10">
              <h2
                className="text-xl md:text-2xl font-display font-bold mb-2"
                style={{ color: "#1a3a6b" }}
              >
                {t("infrastructure.safetyPledge")}
              </h2>
              <div
                className="w-14 h-1 rounded mb-6"
                style={{ background: "#c9a84c" }}
              />

              {pledgeLoading ? (
                <Skeleton className="h-40 w-full rounded-lg" />
              ) : pledge?.enabled && pledge.text ? (
                <div
                  className="rounded-lg p-6 border-2"
                  style={{
                    borderColor: "#1a3a6b",
                    background: "rgba(26,58,107,0.04)",
                  }}
                  data-ocid="safety-pledge-box"
                >
                  <div className="flex items-center gap-2 mb-4">
                    <ShieldCheck
                      className="w-5 h-5 flex-shrink-0"
                      style={{ color: "#c9a84c" }}
                    />
                    <span
                      className="font-bold text-sm uppercase tracking-wider"
                      style={{ color: "#1a3a6b" }}
                    >
                      {t("infrastructure.safetyPledge")}
                    </span>
                  </div>
                  <p
                    className="text-sm leading-loose whitespace-pre-wrap"
                    style={{ color: "#1a3a6b" }}
                  >
                    {pledge.text}
                  </p>
                </div>
              ) : (
                <div
                  className="rounded-lg p-6 border text-center text-muted-foreground"
                  data-ocid="safety-pledge-empty"
                >
                  <AlertTriangle className="w-8 h-8 mx-auto mb-2 opacity-30" />
                  <p className="text-sm">
                    {t("infrastructure.pledgeNotPublished")}
                  </p>
                </div>
              )}
            </div>

            {/* Safety Documents */}
            <div>
              <h2
                className="text-xl md:text-2xl font-display font-bold mb-2"
                style={{ color: "#1a3a6b" }}
              >
                {t("infrastructure.safetyDocs")}
              </h2>
              <div
                className="w-14 h-1 rounded mb-6"
                style={{ background: "#c9a84c" }}
              />

              {docsLoading ? (
                <div className="space-y-4">
                  {[1, 2, 3].map((k) => (
                    <Skeleton key={k} className="h-20 w-full rounded-lg" />
                  ))}
                </div>
              ) : (safetyDocs ?? []).length === 0 ? (
                <p className="text-muted-foreground text-sm text-center py-8">
                  {t("infrastructure.noDocs")}
                </p>
              ) : (
                <div className="space-y-4" data-ocid="safety-docs-list">
                  {(safetyDocs ?? []).map((doc) => {
                    const DocIcon = getDocIcon("");
                    return (
                      <div
                        key={doc.id.toString()}
                        className="flex items-center justify-between gap-4 rounded-lg border bg-card p-4 card-shadow"
                        data-ocid={`safety-doc-${doc.id}`}
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <div
                            className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0"
                            style={{ background: "rgba(26,58,107,0.10)" }}
                          >
                            <DocIcon
                              className="w-5 h-5"
                              style={{ color: "#1a3a6b" }}
                            />
                          </div>
                          <div className="min-w-0">
                            <p
                              className="font-semibold text-sm"
                              style={{ color: "#1a3a6b" }}
                            >
                              {doc.titleEn}
                            </p>
                            {!doc.enabled && (
                              <p className="text-xs text-muted-foreground">
                                {t("infrastructure.notAvailable")}
                              </p>
                            )}
                          </div>
                        </div>

                        {doc.enabled && doc.url ? (
                          <Button
                            asChild
                            size="sm"
                            className="flex-shrink-0 font-semibold"
                            style={{
                              background: "#c9a84c",
                              color: "#1a3a6b",
                            }}
                            data-ocid={`download-doc-${doc.id}`}
                          >
                            <a
                              href={doc.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              download
                            >
                              <Download className="w-3.5 h-3.5 mr-1.5" />
                              {t("infrastructure.downloadPdf")}
                            </a>
                          </Button>
                        ) : (
                          <span className="text-xs text-muted-foreground flex-shrink-0">
                            {doc.enabled
                              ? t("infrastructure.notUploaded")
                              : t("infrastructure.unavailable")}
                          </span>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        </section>
      )}
    </Layout>
  );
}
