import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { ChevronDown, ChevronUp, Newspaper, Search } from "lucide-react";
import { useState } from "react";
import type { NewsItem } from "../backend.d.ts";
import { Layout } from "../components/Layout";
import { useNews } from "../hooks/useBackend";
import { useI18n, useTranslation } from "../i18n/index";
import { pick } from "../utils/lang";

function formatDate(ts: string) {
  try {
    return new Date(ts).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  } catch {
    return ts;
  }
}

function NewsCard({
  item,
  lang,
}: { item: NewsItem; lang: "en" | "hi" | "pa" }) {
  const [expanded, setExpanded] = useState(false);
  const { t } = useTranslation();
  const title = pick(item.titleEn, item.titleHi, item.titlePa, lang);
  const description = pick(
    item.descriptionEn,
    item.descriptionHi,
    item.descriptionPa,
    lang,
  );
  const isLong = description.length > 180;

  return (
    <div
      className="bg-card rounded-lg border p-5 transition-smooth hover:shadow-md"
      data-ocid="news-card"
    >
      <div className="flex flex-col sm:flex-row sm:items-start gap-4">
        {/* Date badge */}
        <div
          className="flex-shrink-0 text-center rounded-lg px-4 py-3"
          style={{ background: "rgba(201,168,76,0.12)", minWidth: 72 }}
        >
          <p
            className="text-2xl font-bold leading-none"
            style={{ color: "#c9a84c" }}
          >
            {new Date(item.date).getDate()}
          </p>
          <p
            className="text-xs uppercase tracking-wider mt-1"
            style={{ color: "#1a3a6b" }}
          >
            {new Date(item.date).toLocaleString("en-IN", { month: "short" })}
          </p>
          <p className="text-xs text-muted-foreground">
            {new Date(item.date).getFullYear()}
          </p>
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2 flex-wrap">
            <h3
              className="font-display font-bold text-base md:text-lg leading-snug"
              style={{ color: "#1a3a6b" }}
            >
              {title}
            </h3>
            <Badge
              variant="outline"
              className="text-xs flex-shrink-0"
              style={{ borderColor: "#c9a84c", color: "#7a5f1a" }}
            >
              {formatDate(item.date)}
            </Badge>
          </div>
          <p
            className={`text-sm text-muted-foreground mt-2 leading-relaxed ${!expanded && isLong ? "line-clamp-3" : ""}`}
          >
            {description}
          </p>
          {isLong && (
            <Button
              variant="ghost"
              size="sm"
              className="mt-2 px-0 text-xs font-medium h-auto"
              style={{ color: "#1a3a6b" }}
              onClick={() => setExpanded((p) => !p)}
              data-ocid="news-read-more"
            >
              {expanded ? (
                <>
                  {t("news.showLess")} <ChevronUp className="w-3 h-3 ml-1" />
                </>
              ) : (
                <>
                  {t("news.readMore")} <ChevronDown className="w-3 h-3 ml-1" />
                </>
              )}
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}

export default function NewsPage() {
  const { data: news, isLoading } = useNews();
  const { t } = useTranslation();
  const { lang } = useI18n();
  const [search, setSearch] = useState("");

  const publishedNews = (news ?? [])
    .filter((n) => n.isPublished)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  const filtered = publishedNews.filter((n) => {
    if (search.trim() === "") return true;
    const q = search.toLowerCase();
    const title = pick(n.titleEn, n.titleHi, n.titlePa, lang).toLowerCase();
    const desc = pick(
      n.descriptionEn,
      n.descriptionHi,
      n.descriptionPa,
      lang,
    ).toLowerCase();
    return title.includes(q) || desc.includes(q);
  });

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
          {t("news.pageTitle")}
        </h1>
        <div
          className="w-16 h-1 mx-auto rounded"
          style={{ background: "#c9a84c" }}
        />
        <p className="text-white/70 text-sm mt-3">{t("news.pageSubtitle")}</p>
      </div>

      {/* ── Content ───────────────────────────────────────────────────────── */}
      <section className="bg-background py-10 md:py-14">
        <div className="container mx-auto px-4 max-w-3xl">
          {/* Search */}
          <div className="relative mb-8" data-ocid="news-search">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder={t("news.searchPlaceholder")}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-9 border-input"
              data-ocid="news-search-input"
            />
          </div>

          {/* List */}
          {isLoading ? (
            <div className="space-y-4">
              {["s1", "s2", "s3", "s4"].map((k) => (
                <Skeleton key={k} className="h-28 w-full" />
              ))}
            </div>
          ) : filtered.length === 0 ? (
            <div
              className="text-center py-16 border rounded-lg"
              style={{ background: "#f0f4f9" }}
              data-ocid="news-empty"
            >
              <Newspaper className="w-12 h-12 mx-auto mb-3 text-muted-foreground" />
              <p className="font-semibold" style={{ color: "#1a3a6b" }}>
                {search ? t("news.noMatchSearch") : t("news.noNewsYet")}
              </p>
              {search && (
                <Button
                  variant="ghost"
                  size="sm"
                  className="mt-2"
                  style={{ color: "#1a3a6b" }}
                  onClick={() => setSearch("")}
                >
                  {t("news.clearSearch")}
                </Button>
              )}
            </div>
          ) : (
            <div className="space-y-4" data-ocid="news-list">
              {filtered.map((item) => (
                <NewsCard key={item.id.toString()} item={item} lang={lang} />
              ))}
            </div>
          )}
        </div>
      </section>
    </Layout>
  );
}
