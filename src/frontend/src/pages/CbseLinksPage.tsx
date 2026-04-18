import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { useCbseLinks } from "@/hooks/useBackend";
import { ExternalLink, GraduationCap, Link2 } from "lucide-react";
import type { CbseLink } from "../backend.d.ts";
import { Layout } from "../components/Layout";
import { useTranslation } from "../i18n/index";

interface StaticLink {
  id: bigint;
  order: bigint;
  title: string;
  url: string;
  description: string;
}

const DEFAULT_LINKS: StaticLink[] = [
  {
    id: BigInt(1),
    order: BigInt(1),
    title: "CBSE Official Website",
    url: "https://www.cbse.gov.in",
    description:
      "Central Board of Secondary Education official portal for circulars, notifications, and exam information.",
  },
  {
    id: BigInt(2),
    order: BigInt(2),
    title: "CBSE Results Portal",
    url: "https://cbseresults.nic.in",
    description:
      "Check Class 10 and Class 12 board examination results and mark sheets.",
  },
  {
    id: BigInt(3),
    order: BigInt(3),
    title: "CBSE Academic Website",
    url: "https://cbseacademic.nic.in",
    description:
      "Curriculum, syllabus, sample papers, and academic resources for all CBSE classes.",
  },
  {
    id: BigInt(4),
    order: BigInt(4),
    title: "DigiLocker",
    url: "https://www.digilocker.gov.in",
    description:
      "Access your digital mark sheets, certificates, and government documents securely.",
  },
  {
    id: BigInt(5),
    order: BigInt(5),
    title: "CBSE Pariksha Sangam",
    url: "https://parikshasangam.cbse.gov.in",
    description:
      "CBSE's integrated examination management portal for schools and students.",
  },
  {
    id: BigInt(6),
    order: BigInt(6),
    title: "National Scholarship Portal",
    url: "https://scholarships.gov.in",
    description:
      "Apply for national scholarships and check scholarship status for eligible students.",
  },
];

function LinkCardSkeleton() {
  return (
    <Card className="card-shadow">
      <CardHeader className="pb-2">
        <Skeleton className="h-6 w-48" />
      </CardHeader>
      <CardContent className="space-y-3">
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-3/4" />
        <Skeleton className="h-9 w-24" />
      </CardContent>
    </Card>
  );
}

function CbseLinkCard({ link }: { link: CbseLink | StaticLink }) {
  const { t } = useTranslation();
  return (
    <Card
      className="card-shadow hover:shadow-md transition-smooth border border-border border-t-[3px]"
      style={{ borderTopColor: "oklch(var(--accent))" }}
      data-ocid="cbse-link-card"
    >
      <CardHeader className="pb-2">
        <CardTitle className="flex items-center gap-2 text-base">
          <Link2
            className="h-4 w-4 shrink-0"
            style={{ color: "oklch(var(--accent))" }}
          />
          <span
            className="font-display font-semibold leading-tight"
            style={{ color: "oklch(var(--primary))" }}
          >
            {link.title}
          </span>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <p className="text-sm text-muted-foreground leading-relaxed">
          {link.description}
        </p>
        <div className="flex items-center gap-3">
          <Button asChild size="sm" data-ocid="cbse-link-visit">
            <a
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              {t("cbse.visit")}
            </a>
          </Button>
          <span className="text-xs text-muted-foreground truncate max-w-[200px]">
            {link.url}
          </span>
        </div>
      </CardContent>
    </Card>
  );
}

export default function CbseLinksPage() {
  const { data: links, isLoading } = useCbseLinks();
  const { t } = useTranslation();
  const sorted = [...(links ?? [])].sort((a, b) => Number(a.order - b.order));
  const displayLinks: (CbseLink | StaticLink)[] =
    sorted.length > 0 ? sorted : DEFAULT_LINKS;

  return (
    <Layout>
      {/* Page Header */}
      <div
        className="py-10 border-b border-border"
        style={{ background: "oklch(var(--primary))" }}
      >
        <div className="container mx-auto px-4">
          <h1 className="font-display text-3xl font-bold text-white mb-1">
            {t("cbse.pageTitle")}
          </h1>
          <p className="text-sm" style={{ color: "oklch(var(--accent))" }}>
            {t("cbse.pageSubtitle")}
          </p>
        </div>
      </div>

      <div className="bg-background">
        <div className="container mx-auto px-4 py-10">
          {/* Description banner */}
          <div
            className="rounded-lg p-5 mb-8 flex items-start gap-4 border"
            style={{
              background: "oklch(var(--primary) / 0.04)",
              borderColor: "oklch(var(--primary) / 0.2)",
            }}
          >
            <div
              className="h-10 w-10 rounded-full flex items-center justify-center shrink-0 mt-0.5"
              style={{ background: "oklch(var(--primary) / 0.1)" }}
            >
              <GraduationCap
                className="h-5 w-5"
                style={{ color: "oklch(var(--primary))" }}
              />
            </div>
            <div>
              <h2 className="font-display font-semibold text-foreground mb-1">
                {t("cbse.aboutResources")}
              </h2>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {t("cbse.aboutDesc")}
              </p>
            </div>
          </div>

          {/* Grid */}
          {isLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {["l1", "l2", "l3", "l4", "l5", "l6"].map((k) => (
                <LinkCardSkeleton key={k} />
              ))}
            </div>
          ) : (
            <div
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
              data-ocid="cbse-links-grid"
            >
              {displayLinks.map((link) => (
                <CbseLinkCard key={link.id.toString()} link={link} />
              ))}
            </div>
          )}
        </div>
      </div>
    </Layout>
  );
}
