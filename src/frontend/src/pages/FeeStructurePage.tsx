import { Skeleton } from "@/components/ui/skeleton";
import { Link } from "@tanstack/react-router";
import { Home } from "lucide-react";
import { Layout } from "../components/Layout";
import { useFeeStructure } from "../hooks/useBackend";
import type { FeeEntry } from "../hooks/useBackend";
import { useTranslation } from "../i18n/index";

const FLAT_CLASSES = ["9", "10"];
const STREAM_CLASSES = ["11", "12"];
const STREAMS = ["Arts", "Science", "Vocational"];
const BASE_CATEGORIES = [
  "Gen Boy",
  "SC Boy",
  "OBC Boy",
  "Gen Girl",
  "SC Girl",
  "OBC Girl",
];

function groupByClass(
  entries: FeeEntry[],
): Record<string, Record<string, number>> {
  const map: Record<string, Record<string, number>> = {};
  for (const e of entries) {
    const cls = e.class;
    if (!map[cls]) map[cls] = {};
    map[cls][e.category] = Number(e.amount);
  }
  return map;
}

function FlatFeeTable({
  cls,
  clsData,
  t,
}: {
  cls: string;
  clsData: Record<string, number>;
  t: (k: string) => string;
}) {
  return (
    <div>
      <div className="flex items-center gap-3 mb-4">
        <div
          className="w-2 h-8 rounded-full"
          style={{ background: "#c9a84c" }}
        />
        <h2
          className="text-xl font-display font-bold"
          style={{ color: "#1a3a6b" }}
        >
          {t("feeStructure.class")} {cls}
        </h2>
      </div>

      <div
        className="rounded-xl overflow-hidden border shadow-sm"
        data-ocid={`fee-table-class-${cls}`}
      >
        <div
          className="flex items-center text-sm font-semibold text-white"
          style={{ background: "#1a3a6b" }}
        >
          <div className="flex-1 px-4 py-3">{t("feeStructure.category")}</div>
          <div className="px-4 py-3 text-right w-36">
            {t("feeStructure.annualFee")}
          </div>
        </div>

        {BASE_CATEGORIES.map((cat, idx) => (
          <div
            key={cat}
            className="flex items-center justify-between px-4 py-3 text-sm border-b transition-colors"
            style={{ background: idx % 2 === 0 ? "#ffffff" : "#f7f9fc" }}
            data-ocid={`fee-row-${cls}-${cat.replace(/\s+/g, "-").toLowerCase()}`}
          >
            <span className="font-medium" style={{ color: "#1a3a6b" }}>
              {cat}
            </span>
            <span
              className="font-bold tabular-nums text-base"
              style={{ color: "#1a3a6b" }}
            >
              ₹{(clsData[cat] ?? 0).toLocaleString("en-IN")}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

function StreamFeeTable({
  cls,
  clsData,
  t,
}: {
  cls: string;
  clsData: Record<string, number>;
  t: (k: string) => string;
}) {
  return (
    <div>
      <div className="flex items-center gap-3 mb-5">
        <div
          className="w-2 h-8 rounded-full"
          style={{ background: "#c9a84c" }}
        />
        <h2
          className="text-xl font-display font-bold"
          style={{ color: "#1a3a6b" }}
        >
          {t("feeStructure.class")} {cls}
        </h2>
      </div>

      <div className="space-y-6" data-ocid={`fee-table-class-${cls}`}>
        {STREAMS.map((stream) => {
          const streamKey = stream.toLowerCase() as
            | "arts"
            | "science"
            | "vocational";
          const streamLabel = t(`feeStructure.streams.${streamKey}`);
          return (
            <div key={stream}>
              <div
                className="flex items-center gap-2 mb-0 px-3 py-2 rounded-t-lg"
                style={{
                  background: "rgba(201,168,76,0.15)",
                  borderLeft: "3px solid #c9a84c",
                }}
              >
                <span
                  className="font-semibold text-sm"
                  style={{ color: "#7a5f1a" }}
                >
                  {streamLabel} {t("feeStructure.streams.stream")}
                </span>
              </div>

              <div className="rounded-b-xl overflow-hidden border shadow-sm">
                <div
                  className="flex items-center text-sm font-semibold text-white"
                  style={{ background: "#1a3a6b" }}
                >
                  <div className="flex-1 px-4 py-2.5">
                    {t("feeStructure.category")}
                  </div>
                  <div className="px-4 py-2.5 text-right w-36">
                    {t("feeStructure.annualFee")}
                  </div>
                </div>

                {BASE_CATEGORIES.map((cat, idx) => {
                  const streamKey = `${stream} - ${cat}`;
                  const amount =
                    clsData[streamKey] !== undefined
                      ? clsData[streamKey]
                      : (clsData[cat] ?? 0);
                  return (
                    <div
                      key={cat}
                      className="flex items-center justify-between px-4 py-3 text-sm border-b transition-colors"
                      style={{
                        background: idx % 2 === 0 ? "#ffffff" : "#f7f9fc",
                      }}
                      data-ocid={`fee-row-${cls}-${stream.toLowerCase()}-${cat
                        .replace(/\s+/g, "-")
                        .toLowerCase()}`}
                    >
                      <span
                        className="font-medium"
                        style={{ color: "#1a3a6b" }}
                      >
                        {cat}
                      </span>
                      <span
                        className="font-bold tabular-nums text-base"
                        style={{ color: "#1a3a6b" }}
                      >
                        ₹{amount.toLocaleString("en-IN")}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default function FeeStructurePage() {
  const { data: entries, isLoading } = useFeeStructure();
  const { t } = useTranslation();
  const grouped = groupByClass(entries ?? []);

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
            <span className="text-white">{t("feeStructure.breadcrumb")}</span>
          </nav>
          <h1 className="text-3xl md:text-4xl font-display font-bold text-white mb-3">
            {t("feeStructure.pageTitle")}
          </h1>
          <div
            className="w-16 h-1 rounded mb-4"
            style={{ background: "#c9a84c" }}
          />
          <p className="text-white/80 text-base md:text-lg max-w-2xl">
            {t("feeStructure.pageSubtitle")}
          </p>
        </div>
      </div>

      {/* Fee tables */}
      <section className="bg-background py-12 md:py-16">
        <div className="container mx-auto px-4 max-w-5xl">
          {isLoading ? (
            <div className="space-y-8">
              {["9", "10", "11", "12"].map((c) => (
                <div key={c}>
                  <Skeleton className="h-8 w-40 mb-3" />
                  <Skeleton className="h-48 w-full rounded" />
                </div>
              ))}
            </div>
          ) : (entries ?? []).length === 0 ? (
            <div
              className="text-center py-16 text-muted-foreground"
              data-ocid="fee-empty-state"
            >
              <p className="font-medium text-base">
                {t("feeStructure.comingSoon")}
              </p>
              <p className="text-sm mt-1">{t("feeStructure.contactOffice")}</p>
            </div>
          ) : (
            <div className="space-y-10" data-ocid="fee-structure-tables">
              {FLAT_CLASSES.map((cls) => {
                const clsData = grouped[cls];
                if (!clsData) return null;
                return (
                  <FlatFeeTable key={cls} cls={cls} clsData={clsData} t={t} />
                );
              })}

              {STREAM_CLASSES.map((cls) => {
                const clsData = grouped[cls] ?? {};
                return (
                  <StreamFeeTable key={cls} cls={cls} clsData={clsData} t={t} />
                );
              })}
            </div>
          )}

          {/* Note */}
          <div
            className="mt-10 rounded-lg p-4 text-sm border"
            style={{
              background: "rgba(201,168,76,0.08)",
              borderColor: "rgba(201,168,76,0.3)",
              color: "#5a4010",
            }}
          >
            <strong>Note:</strong> {t("feeStructure.note")}{" "}
            <a
              href="https://www.schooleducation.chd.gov.in"
              target="_blank"
              rel="noopener noreferrer"
              className="underline font-medium"
              style={{ color: "#1a3a6b" }}
            >
              {t("feeStructure.smisPortal")}
            </a>
            .
          </div>
        </div>
      </section>
    </Layout>
  );
}
