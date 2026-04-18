import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { useHomeworkByClass } from "@/hooks/useBackend";
import { CLASS_LEVELS, type ClassLevel } from "@/types/school";
import { BookOpen, CalendarDays, Clock } from "lucide-react";
import { useMemo, useState } from "react";
import type { HomeworkItem } from "../backend.d.ts";
import { Layout } from "../components/Layout";
import { useI18n, useTranslation } from "../i18n/index";
import { pick } from "../utils/lang";

function isComingSoon(dueDate: string): boolean {
  const due = new Date(dueDate);
  const now = new Date();
  const diff = due.getTime() - now.getTime();
  return diff > 0 && diff < 3 * 24 * 60 * 60 * 1000;
}

function isOverdue(dueDate: string): boolean {
  return new Date(dueDate) < new Date();
}

function HomeworkCardSkeleton() {
  return (
    <Card className="card-shadow">
      <CardHeader className="pb-2">
        <Skeleton className="h-5 w-24 mb-1" />
        <Skeleton className="h-6 w-3/4" />
      </CardHeader>
      <CardContent className="space-y-2">
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-2/3" />
        <div className="flex gap-4 pt-2">
          <Skeleton className="h-4 w-28" />
          <Skeleton className="h-4 w-28" />
        </div>
      </CardContent>
    </Card>
  );
}

function HomeworkCard({
  item,
  lang,
}: { item: HomeworkItem; lang: "en" | "hi" | "pa" }) {
  const { t } = useTranslation();
  const soon = isComingSoon(item.dueDate);
  const overdue = isOverdue(item.dueDate);

  const subject = pick(item.subjectEn, item.subjectHi, item.subjectPa, lang);
  const title = pick(item.titleEn, item.titleHi, item.titlePa, lang);
  const description = pick(
    item.descriptionEn,
    item.descriptionHi,
    item.descriptionPa,
    lang,
  );

  return (
    <Card
      className="card-shadow hover:shadow-md transition-smooth border-l-4"
      style={{ borderLeftColor: "oklch(var(--primary))" }}
      data-ocid="homework-card"
    >
      <CardHeader className="pb-2">
        <div className="flex items-center justify-between flex-wrap gap-2">
          <Badge
            className="text-xs font-semibold"
            style={{
              background: "oklch(var(--primary))",
              color: "oklch(var(--primary-foreground))",
            }}
          >
            {subject}
          </Badge>
          {overdue && (
            <Badge variant="destructive" className="text-xs">
              {t("homework.overdue")}
            </Badge>
          )}
          {soon && !overdue && (
            <Badge
              className="text-xs"
              style={{
                background: "oklch(var(--accent) / 0.15)",
                color: "oklch(var(--accent-foreground))",
                border: "1px solid oklch(var(--accent) / 0.5)",
              }}
            >
              {t("homework.dueSoon")}
            </Badge>
          )}
        </div>
        <h3 className="font-display text-base font-semibold text-foreground mt-1 leading-snug">
          {title}
        </h3>
      </CardHeader>
      <CardContent className="space-y-3">
        <p className="text-sm text-muted-foreground leading-relaxed">
          {description}
        </p>
        <div className="flex flex-wrap gap-4 pt-2 border-t border-border">
          <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
            <CalendarDays className="h-3.5 w-3.5 shrink-0" />
            <span>
              {t("homework.assigned")} {item.dateAssigned}
            </span>
          </div>
          <div
            className={`flex items-center gap-1.5 text-xs font-medium ${
              overdue ? "text-destructive" : "text-muted-foreground"
            }`}
            style={soon && !overdue ? { color: "oklch(var(--accent))" } : {}}
          >
            <Clock className="h-3.5 w-3.5 shrink-0" />
            <span>
              {t("homework.due")} {item.dueDate}
            </span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

function ClassHomework({
  className,
  lang,
}: { className: string; lang: "en" | "hi" | "pa" }) {
  const { data: homework, isLoading } = useHomeworkByClass(className);
  const { t } = useTranslation();
  const [subjectFilter, setSubjectFilter] = useState("all");

  const subjects = useMemo(() => {
    if (!homework) return [];
    const seen = new Set<string>();
    const result: string[] = [];
    for (const h of homework) {
      const subject = pick(h.subjectEn, h.subjectHi, h.subjectPa, lang);
      if (!seen.has(subject)) {
        seen.add(subject);
        result.push(subject);
      }
    }
    return result.sort();
  }, [homework, lang]);

  const filtered = useMemo(() => {
    if (!homework) return [];
    if (subjectFilter === "all") return homework;
    return homework.filter(
      (h) =>
        pick(h.subjectEn, h.subjectHi, h.subjectPa, lang) === subjectFilter,
    );
  }, [homework, subjectFilter, lang]);

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
        {["sk1", "sk2", "sk3", "sk4"].map((k) => (
          <HomeworkCardSkeleton key={k} />
        ))}
      </div>
    );
  }

  return (
    <div>
      {subjects.length > 0 && (
        <div className="flex items-center gap-3 mt-6 mb-4 flex-wrap">
          <span className="text-sm font-medium text-muted-foreground">
            {t("homework.filterBySubject")}
          </span>
          <Select value={subjectFilter} onValueChange={setSubjectFilter}>
            <SelectTrigger className="w-52" data-ocid="subject-filter">
              <SelectValue placeholder={t("homework.allSubjects")} />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">{t("homework.allSubjects")}</SelectItem>
              {subjects.map((s) => (
                <SelectItem key={s} value={s}>
                  {s}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      )}

      {filtered.length === 0 ? (
        <div
          className="flex flex-col items-center justify-center py-16 rounded-lg border-2 border-dashed border-border mt-6"
          data-ocid="homework-empty"
        >
          <BookOpen className="h-12 w-12 text-muted-foreground mb-3 opacity-40" />
          <h3 className="font-display text-lg font-semibold text-foreground mb-1">
            {t("homework.noHomeworkAssigned")}
          </h3>
          <p className="text-sm text-muted-foreground text-center max-w-xs">
            {subjectFilter !== "all"
              ? t("homework.noHomeworkForSubject").replace(
                  "{{subject}}",
                  subjectFilter,
                )
              : t("homework.noHomeworkForClass").replace(
                  "{{class}}",
                  className,
                )}
          </p>
        </div>
      ) : (
        <div
          className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6"
          data-ocid="homework-list"
        >
          {filtered.map((item) => (
            <HomeworkCard key={item.id.toString()} item={item} lang={lang} />
          ))}
        </div>
      )}
    </div>
  );
}

export default function HomeworkPage() {
  const [activeClass, setActiveClass] = useState<ClassLevel>("Class 5");
  const { t } = useTranslation();
  const { lang } = useI18n();

  return (
    <Layout>
      {/* Page Header */}
      <div
        className="py-10 border-b border-border"
        style={{ background: "oklch(var(--primary))" }}
      >
        <div className="container mx-auto px-4">
          <h1 className="font-display text-3xl font-bold text-white mb-1">
            {t("homework.pageTitle")}
          </h1>
          <p className="text-sm" style={{ color: "oklch(var(--accent))" }}>
            {t("homework.pageSubtitle")}
          </p>
        </div>
      </div>

      {/* Class Selector Tab Bar */}
      <div
        className="border-b border-border sticky top-0 z-10"
        style={{ background: "oklch(var(--card))" }}
      >
        <div className="container mx-auto px-4">
          <div className="flex overflow-x-auto gap-0">
            {CLASS_LEVELS.map((cls) => {
              const isActive = cls === activeClass;
              return (
                <button
                  key={cls}
                  type="button"
                  onClick={() => setActiveClass(cls)}
                  data-ocid={`class-tab-${cls.replace(/\s/g, "-").toLowerCase()}`}
                  className={`whitespace-nowrap px-4 py-3 text-sm font-semibold transition-smooth border-b-2 ${
                    isActive
                      ? ""
                      : "border-transparent text-muted-foreground hover:text-foreground hover:bg-muted/30"
                  }`}
                  style={
                    isActive
                      ? {
                          color: "oklch(var(--accent))",
                          borderBottomColor: "oklch(var(--accent))",
                          background: "oklch(var(--primary) / 0.04)",
                        }
                      : {}
                  }
                >
                  {cls}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="bg-background">
        <div className="container mx-auto px-4 py-8">
          <div className="flex items-center gap-2 mb-1">
            <div
              className="w-1 h-6 rounded"
              style={{ background: "oklch(var(--accent))" }}
            />
            <h2 className="font-display text-xl font-bold text-foreground">
              {activeClass} — {t("homework.homework")}
            </h2>
          </div>
          <ClassHomework className={activeClass} lang={lang} />
        </div>
      </div>
    </Layout>
  );
}
