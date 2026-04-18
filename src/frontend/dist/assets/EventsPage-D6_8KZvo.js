import { u as useTranslation, a as useI18n, r as reactExports, j as jsxRuntimeExports, S as Skeleton } from "./index-KnhBsJW7.js";
import { B as Badge } from "./badge-B8iNt5_k.js";
import { B as Button } from "./button-DGcz0U6E.js";
import { L as Layout, p as pick } from "./Layout-Ct4I93Vc.js";
import { b as useEvents } from "./useBackend-DAxSqeDc.js";
import { C as CalendarDays } from "./calendar-days-DNAE0or_.js";
import "./index-BzM1XxH1.js";
import "./x-BFiRA8Rf.js";
import "./index-vInzXVBI.js";
import "./phone-B7PIUdCo.js";
import "./school-D6vQrKpx.js";
function formatDate(ts) {
  try {
    return new Date(ts).toLocaleDateString("en-IN", {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric"
    });
  } catch {
    return ts;
  }
}
function EventCard({
  event,
  lang
}) {
  const { t } = useTranslation();
  const isUpcoming = new Date(event.date) >= /* @__PURE__ */ new Date();
  const title = pick(event.titleEn, event.titleHi, event.titlePa, lang);
  const description = pick(
    event.descriptionEn,
    event.descriptionHi,
    event.descriptionPa,
    lang
  );
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      className: "bg-card rounded-lg border overflow-hidden transition-smooth hover:shadow-md",
      "data-ocid": "event-card",
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col sm:flex-row", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "flex-shrink-0 flex flex-col items-center justify-center py-5 px-6 text-center sm:w-28",
            style: { background: "linear-gradient(160deg, #1a3a6b, #0f2347)" },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-3xl font-bold text-white leading-none", children: new Date(event.date).getDate() }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "p",
                {
                  className: "text-sm uppercase tracking-wider mt-1",
                  style: { color: "#c9a84c" },
                  children: new Date(event.date).toLocaleString("en-IN", { month: "short" })
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-white/60 mt-0.5", children: new Date(event.date).getFullYear() })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 p-5 min-w-0", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-2 flex-wrap mb-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "h3",
              {
                className: "font-display font-bold text-base md:text-lg",
                style: { color: "#1a3a6b" },
                children: title
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Badge,
              {
                variant: "outline",
                className: "text-xs flex-shrink-0 capitalize",
                style: isUpcoming ? {
                  borderColor: "#1a3a6b",
                  color: "#1a3a6b",
                  background: "rgba(26,58,107,0.07)"
                } : {
                  borderColor: "#c9a84c",
                  color: "#7a5f1a",
                  background: "rgba(201,168,76,0.1)"
                },
                children: isUpcoming ? t("events.upcoming") : t("events.past")
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground leading-relaxed", children: description }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs font-medium mt-3", style: { color: "#c9a84c" }, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(CalendarDays, { className: "w-3 h-3 inline mr-1 -mt-0.5" }),
            formatDate(event.date)
          ] })
        ] })
      ] })
    }
  );
}
function EventsPage() {
  const { data: events, isLoading } = useEvents();
  const { t } = useTranslation();
  const { lang } = useI18n();
  const [filter, setFilter] = reactExports.useState("all");
  const FILTER_TABS = [
    { id: "all", label: t("events.allEvents") },
    { id: "upcoming", label: t("events.upcoming") },
    { id: "past", label: t("events.past") }
  ];
  const now = /* @__PURE__ */ new Date();
  const sorted = (events ?? []).sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );
  const filtered = sorted.filter((e) => {
    const eventDate = new Date(e.date);
    if (filter === "upcoming") return eventDate >= now;
    if (filter === "past") return eventDate < now;
    return true;
  });
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(Layout, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "py-10 md:py-14 text-center",
        style: {
          background: "linear-gradient(135deg, #1a3a6b 0%, #0f2347 100%)"
        },
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-3xl md:text-4xl font-display font-bold text-white mb-2", children: t("events.pageTitle") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "w-16 h-1 mx-auto rounded",
              style: { background: "#c9a84c" }
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-white/70 text-sm mt-3", children: t("events.pageSubtitle") })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-background py-10 md:py-14", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto px-4 max-w-3xl", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: "flex gap-2 mb-8 p-1 rounded-lg w-fit",
          style: { background: "#f0f4f9" },
          "data-ocid": "events-filter",
          children: FILTER_TABS.map(({ id, label }) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              variant: "ghost",
              size: "sm",
              onClick: () => setFilter(id),
              className: "transition-smooth text-sm font-medium",
              style: filter === id ? {
                background: "#1a3a6b",
                color: "#ffffff",
                boxShadow: "0 1px 3px rgba(26,58,107,0.3)"
              } : { color: "#1a3a6b" },
              "data-ocid": `events-filter-${id}`,
              children: label
            },
            id
          ))
        }
      ),
      isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-4", children: ["e1", "e2", "e3"].map((k) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-28 w-full" }, k)) }) : filtered.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "text-center py-16 border rounded-lg",
          style: { background: "#f0f4f9" },
          "data-ocid": "events-empty",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(CalendarDays, { className: "w-12 h-12 mx-auto mb-3 text-muted-foreground" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold", style: { color: "#1a3a6b" }, children: filter === "upcoming" ? t("events.noUpcoming") : filter === "past" ? t("events.noPast") : t("events.noEvents") }),
            filter !== "all" && /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                variant: "ghost",
                size: "sm",
                className: "mt-2",
                style: { color: "#1a3a6b" },
                onClick: () => setFilter("all"),
                children: t("events.showAll")
              }
            )
          ]
        }
      ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-4", children: filtered.map((event) => /* @__PURE__ */ jsxRuntimeExports.jsx(
        EventCard,
        {
          event,
          lang
        },
        event.id.toString()
      )) })
    ] }) })
  ] });
}
export {
  EventsPage as default
};
