import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { useStaff } from "@/hooks/useBackend";
import { Search, Users } from "lucide-react";
import { useMemo, useState } from "react";
import type { StaffMember } from "../backend.d.ts";
import { Layout } from "../components/Layout";
import { useI18n, useTranslation } from "../i18n/index";
import { pick } from "../utils/lang";

function StaffCardSkeleton() {
  return (
    <Card className="card-shadow">
      <CardContent className="p-6 flex flex-col items-center text-center gap-3">
        <Skeleton className="h-24 w-24 rounded-full" />
        <Skeleton className="h-5 w-36" />
        <Skeleton className="h-4 w-28" />
        <Skeleton className="h-5 w-20 rounded-full" />
      </CardContent>
    </Card>
  );
}

function StaffCard({
  member,
  lang,
}: { member: StaffMember; lang: "en" | "hi" | "pa" }) {
  const [imgError, setImgError] = useState(false);
  const name = pick(member.nameEn, member.nameHi, member.namePa, lang);
  const designation = pick(
    member.designationEn,
    member.designationHi,
    member.designationPa,
    lang,
  );
  const subject = pick(
    member.subjectEn,
    member.subjectHi,
    member.subjectPa,
    lang,
  );

  return (
    <Card
      className="card-shadow hover:shadow-md transition-smooth group border border-border"
      data-ocid="staff-card"
    >
      <CardContent className="p-6 flex flex-col items-center text-center gap-3">
        <div
          className="h-24 w-24 rounded-full overflow-hidden border-4 flex items-center justify-center shrink-0"
          style={{ borderColor: "oklch(var(--accent) / 0.4)" }}
        >
          {member.photoUrl && !imgError ? (
            <img
              src={member.photoUrl}
              alt={name}
              className="h-full w-full object-cover group-hover:scale-105 transition-smooth no-save"
              onError={() => setImgError(true)}
              onContextMenu={(e) => e.preventDefault()}
              onDragStart={(e) => e.preventDefault()}
            />
          ) : (
            <div
              className="h-full w-full flex items-center justify-center"
              style={{ background: "oklch(var(--primary) / 0.08)" }}
            >
              <Users
                className="h-10 w-10"
                style={{ color: "oklch(var(--primary) / 0.4)" }}
              />
            </div>
          )}
        </div>

        <div className="space-y-0.5 min-w-0 w-full">
          <h3 className="font-display text-base font-bold text-foreground leading-tight truncate">
            {name}
          </h3>
          <p className="text-sm text-muted-foreground truncate">
            {designation}
          </p>
        </div>

        {subject && (
          <Badge
            className="text-xs font-semibold"
            style={{
              background: "oklch(var(--accent) / 0.15)",
              color: "oklch(var(--accent-foreground))",
              border: "1px solid oklch(var(--accent) / 0.4)",
            }}
          >
            {subject}
          </Badge>
        )}
      </CardContent>
    </Card>
  );
}

export default function StaffPage() {
  const { data: staff, isLoading } = useStaff();
  const { t } = useTranslation();
  const { lang } = useI18n();
  const [search, setSearch] = useState("");

  const sorted = useMemo(
    () => [...(staff ?? [])].sort((a, b) => Number(a.order - b.order)),
    [staff],
  );

  const filtered = useMemo(() => {
    const q = search.toLowerCase();
    if (!q) return sorted;
    return sorted.filter((m) => {
      const name = pick(m.nameEn, m.nameHi, m.namePa, lang).toLowerCase();
      const designation = pick(
        m.designationEn,
        m.designationHi,
        m.designationPa,
        lang,
      ).toLowerCase();
      const subject = pick(
        m.subjectEn,
        m.subjectHi,
        m.subjectPa,
        lang,
      ).toLowerCase();
      return name.includes(q) || designation.includes(q) || subject.includes(q);
    });
  }, [sorted, search, lang]);

  return (
    <Layout>
      {/* Page Header */}
      <div
        className="py-10 border-b border-border"
        style={{ background: "oklch(var(--primary))" }}
      >
        <div className="container mx-auto px-4">
          <h1 className="font-display text-3xl font-bold text-white mb-1">
            {t("staff.pageTitle")}
          </h1>
          <p className="text-sm" style={{ color: "oklch(var(--accent))" }}>
            {t("staff.pageSubtitle")}
          </p>
        </div>
      </div>

      <div className="bg-background">
        <div className="container mx-auto px-4 py-10">
          {/* Search Bar */}
          <div className="relative max-w-md mb-6">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder={t("staff.searchPlaceholder")}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-10"
              data-ocid="staff-search"
            />
          </div>

          {/* Count */}
          {!isLoading && staff && (
            <p className="text-sm text-muted-foreground mb-6">
              {filtered.length === sorted.length
                ? `${sorted.length} ${sorted.length !== 1 ? t("staff.staffMembers") : t("staff.staffMember")}`
                : `${filtered.length} ${t("staff.of")} ${sorted.length} ${t("staff.staffMembers")}`}
            </p>
          )}

          {/* Grid */}
          {isLoading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {["s1", "s2", "s3", "s4", "s5", "s6"].map((k) => (
                <StaffCardSkeleton key={k} />
              ))}
            </div>
          ) : filtered.length === 0 ? (
            <div
              className="flex flex-col items-center justify-center py-16 rounded-lg border-2 border-dashed border-border"
              data-ocid="staff-empty"
            >
              <Users className="h-12 w-12 text-muted-foreground mb-3 opacity-40" />
              <h3 className="font-display text-lg font-semibold text-foreground mb-1">
                {t("staff.noStaffFound")}
              </h3>
              <p className="text-sm text-muted-foreground text-center max-w-xs">
                {search ? t("staff.noMatchSearch") : t("staff.comingSoon")}
              </p>
            </div>
          ) : (
            <div
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
              data-ocid="staff-grid"
            >
              {filtered.map((member) => (
                <StaffCard
                  key={member.id.toString()}
                  member={member}
                  lang={lang}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </Layout>
  );
}
