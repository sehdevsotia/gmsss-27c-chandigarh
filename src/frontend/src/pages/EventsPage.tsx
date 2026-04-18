import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { CalendarDays } from "lucide-react";
import { useState } from "react";
import type { Event } from "../backend.d.ts";
import { Layout } from "../components/Layout";
import { useEvents } from "../hooks/useBackend";
import { useI18n, useTranslation } from "../i18n/index";
import { pick } from "../utils/lang";

type Filter = "all" | "upcoming" | "past";

function formatDate(ts: string) {
  try {
    return new Date(ts).toLocaleDateString("en-IN", {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  } catch {
    return ts;
  }
}

function EventCard({
  event,
  lang,
}: { event: Event; lang: "en" | "hi" | "pa" }) {
  const { t } = useTranslation();
  const isUpcoming = new Date(event.date) >= new Date();
  const title = pick(event.titleEn, event.titleHi, event.titlePa, lang);
  const description = pick(
    event.descriptionEn,
    event.descriptionHi,
    event.descriptionPa,
    lang,
  );

  return (
    <div
      className="bg-card rounded-lg border overflow-hidden transition-smooth hover:shadow-md"
      data-ocid="event-card"
    >
      <div className="flex flex-col sm:flex-row">
        {/* Date panel */}
        <div
          className="flex-shrink-0 flex flex-col items-center justify-center py-5 px-6 text-center sm:w-28"
          style={{ background: "linear-gradient(160deg, #1a3a6b, #0f2347)" }}
        >
          <p className="text-3xl font-bold text-white leading-none">
            {new Date(event.date).getDate()}
          </p>
          <p
            className="text-sm uppercase tracking-wider mt-1"
            style={{ color: "#c9a84c" }}
          >
            {new Date(event.date).toLocaleString("en-IN", { month: "short" })}
          </p>
          <p className="text-xs text-white/60 mt-0.5">
            {new Date(event.date).getFullYear()}
          </p>
        </div>

        {/* Content */}
        <div className="flex-1 p-5 min-w-0">
          <div className="flex items-start justify-between gap-2 flex-wrap mb-2">
            <h3
              className="font-display font-bold text-base md:text-lg"
              style={{ color: "#1a3a6b" }}
            >
              {title}
            </h3>
            <Badge
              variant="outline"
              className="text-xs flex-shrink-0 capitalize"
              style={
                isUpcoming
                  ? {
                      borderColor: "#1a3a6b",
                      color: "#1a3a6b",
                      background: "rgba(26,58,107,0.07)",
                    }
                  : {
                      borderColor: "#c9a84c",
                      color: "#7a5f1a",
                      background: "rgba(201,168,76,0.1)",
                    }
              }
            >
              {isUpcoming ? t("events.upcoming") : t("events.past")}
            </Badge>
          </div>
          <p className="text-sm text-muted-foreground leading-relaxed">
            {description}
          </p>
          <p className="text-xs font-medium mt-3" style={{ color: "#c9a84c" }}>
            <CalendarDays className="w-3 h-3 inline mr-1 -mt-0.5" />
            {formatDate(event.date)}
          </p>
        </div>
      </div>
    </div>
  );
}

export default function EventsPage() {
  const { data: events, isLoading } = useEvents();
  const { t } = useTranslation();
  const { lang } = useI18n();
  const [filter, setFilter] = useState<Filter>("all");

  const FILTER_TABS: { id: Filter; label: string }[] = [
    { id: "all", label: t("events.allEvents") },
    { id: "upcoming", label: t("events.upcoming") },
    { id: "past", label: t("events.past") },
  ];

  const now = new Date();
  const sorted = (events ?? []).sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime(),
  );

  const filtered = sorted.filter((e) => {
    const eventDate = new Date(e.date);
    if (filter === "upcoming") return eventDate >= now;
    if (filter === "past") return eventDate < now;
    return true;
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
          {t("events.pageTitle")}
        </h1>
        <div
          className="w-16 h-1 mx-auto rounded"
          style={{ background: "#c9a84c" }}
        />
        <p className="text-white/70 text-sm mt-3">{t("events.pageSubtitle")}</p>
      </div>

      {/* ── Content ───────────────────────────────────────────────────────── */}
      <section className="bg-background py-10 md:py-14">
        <div className="container mx-auto px-4 max-w-3xl">
          {/* Filter tabs */}
          <div
            className="flex gap-2 mb-8 p-1 rounded-lg w-fit"
            style={{ background: "#f0f4f9" }}
            data-ocid="events-filter"
          >
            {FILTER_TABS.map(({ id, label }) => (
              <Button
                key={id}
                variant="ghost"
                size="sm"
                onClick={() => setFilter(id)}
                className="transition-smooth text-sm font-medium"
                style={
                  filter === id
                    ? {
                        background: "#1a3a6b",
                        color: "#ffffff",
                        boxShadow: "0 1px 3px rgba(26,58,107,0.3)",
                      }
                    : { color: "#1a3a6b" }
                }
                data-ocid={`events-filter-${id}`}
              >
                {label}
              </Button>
            ))}
          </div>

          {/* Event list */}
          {isLoading ? (
            <div className="space-y-4">
              {["e1", "e2", "e3"].map((k) => (
                <Skeleton key={k} className="h-28 w-full" />
              ))}
            </div>
          ) : filtered.length === 0 ? (
            <div
              className="text-center py-16 border rounded-lg"
              style={{ background: "#f0f4f9" }}
              data-ocid="events-empty"
            >
              <CalendarDays className="w-12 h-12 mx-auto mb-3 text-muted-foreground" />
              <p className="font-semibold" style={{ color: "#1a3a6b" }}>
                {filter === "upcoming"
                  ? t("events.noUpcoming")
                  : filter === "past"
                    ? t("events.noPast")
                    : t("events.noEvents")}
              </p>
              {filter !== "all" && (
                <Button
                  variant="ghost"
                  size="sm"
                  className="mt-2"
                  style={{ color: "#1a3a6b" }}
                  onClick={() => setFilter("all")}
                >
                  {t("events.showAll")}
                </Button>
              )}
            </div>
          ) : (
            <div className="space-y-4">
              {filtered.map((event) => (
                <EventCard
                  key={event.id.toString()}
                  event={event}
                  lang={lang}
                />
              ))}
            </div>
          )}
        </div>
      </section>
    </Layout>
  );
}
