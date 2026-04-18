import { u as useTranslation, a as useI18n, r as reactExports, j as jsxRuntimeExports, S as Skeleton } from "./index-KnhBsJW7.js";
import { B as Badge } from "./badge-B8iNt5_k.js";
import { B as Button } from "./button-DGcz0U6E.js";
import { I as Input } from "./input-PceTRRkh.js";
import { p as pick, L as Layout } from "./Layout-Ct4I93Vc.js";
import { a as useNews } from "./useBackend-DAxSqeDc.js";
import { S as Search } from "./search-C-VUqFGH.js";
import { N as Newspaper } from "./newspaper-BDAFzHZh.js";
import { C as ChevronUp, a as ChevronDown } from "./chevron-up-BYxFFmCW.js";
import "./index-BzM1XxH1.js";
import "./x-BFiRA8Rf.js";
import "./index-vInzXVBI.js";
import "./phone-B7PIUdCo.js";
import "./school-D6vQrKpx.js";
function formatDate(ts) {
  try {
    return new Date(ts).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "long",
      year: "numeric"
    });
  } catch {
    return ts;
  }
}
function NewsCard({
  item,
  lang
}) {
  const [expanded, setExpanded] = reactExports.useState(false);
  const { t } = useTranslation();
  const title = pick(item.titleEn, item.titleHi, item.titlePa, lang);
  const description = pick(
    item.descriptionEn,
    item.descriptionHi,
    item.descriptionPa,
    lang
  );
  const isLong = description.length > 180;
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      className: "bg-card rounded-lg border p-5 transition-smooth hover:shadow-md",
      "data-ocid": "news-card",
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col sm:flex-row sm:items-start gap-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "flex-shrink-0 text-center rounded-lg px-4 py-3",
            style: { background: "rgba(201,168,76,0.12)", minWidth: 72 },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "p",
                {
                  className: "text-2xl font-bold leading-none",
                  style: { color: "#c9a84c" },
                  children: new Date(item.date).getDate()
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "p",
                {
                  className: "text-xs uppercase tracking-wider mt-1",
                  style: { color: "#1a3a6b" },
                  children: new Date(item.date).toLocaleString("en-IN", { month: "short" })
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: new Date(item.date).getFullYear() })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-2 flex-wrap", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "h3",
              {
                className: "font-display font-bold text-base md:text-lg leading-snug",
                style: { color: "#1a3a6b" },
                children: title
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Badge,
              {
                variant: "outline",
                className: "text-xs flex-shrink-0",
                style: { borderColor: "#c9a84c", color: "#7a5f1a" },
                children: formatDate(item.date)
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "p",
            {
              className: `text-sm text-muted-foreground mt-2 leading-relaxed ${!expanded && isLong ? "line-clamp-3" : ""}`,
              children: description
            }
          ),
          isLong && /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              variant: "ghost",
              size: "sm",
              className: "mt-2 px-0 text-xs font-medium h-auto",
              style: { color: "#1a3a6b" },
              onClick: () => setExpanded((p) => !p),
              "data-ocid": "news-read-more",
              children: expanded ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                t("news.showLess"),
                " ",
                /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronUp, { className: "w-3 h-3 ml-1" })
              ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                t("news.readMore"),
                " ",
                /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronDown, { className: "w-3 h-3 ml-1" })
              ] })
            }
          )
        ] })
      ] })
    }
  );
}
function NewsPage() {
  const { data: news, isLoading } = useNews();
  const { t } = useTranslation();
  const { lang } = useI18n();
  const [search, setSearch] = reactExports.useState("");
  const publishedNews = (news ?? []).filter((n) => n.isPublished).sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  const filtered = publishedNews.filter((n) => {
    if (search.trim() === "") return true;
    const q = search.toLowerCase();
    const title = pick(n.titleEn, n.titleHi, n.titlePa, lang).toLowerCase();
    const desc = pick(
      n.descriptionEn,
      n.descriptionHi,
      n.descriptionPa,
      lang
    ).toLowerCase();
    return title.includes(q) || desc.includes(q);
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
          /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-3xl md:text-4xl font-display font-bold text-white mb-2", children: t("news.pageTitle") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "w-16 h-1 mx-auto rounded",
              style: { background: "#c9a84c" }
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-white/70 text-sm mt-3", children: t("news.pageSubtitle") })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-background py-10 md:py-14", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto px-4 max-w-3xl", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative mb-8", "data-ocid": "news-search", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Search, { className: "absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Input,
          {
            placeholder: t("news.searchPlaceholder"),
            value: search,
            onChange: (e) => setSearch(e.target.value),
            className: "pl-9 border-input",
            "data-ocid": "news-search-input"
          }
        )
      ] }),
      isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-4", children: ["s1", "s2", "s3", "s4"].map((k) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-28 w-full" }, k)) }) : filtered.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "text-center py-16 border rounded-lg",
          style: { background: "#f0f4f9" },
          "data-ocid": "news-empty",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Newspaper, { className: "w-12 h-12 mx-auto mb-3 text-muted-foreground" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold", style: { color: "#1a3a6b" }, children: search ? t("news.noMatchSearch") : t("news.noNewsYet") }),
            search && /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                variant: "ghost",
                size: "sm",
                className: "mt-2",
                style: { color: "#1a3a6b" },
                onClick: () => setSearch(""),
                children: t("news.clearSearch")
              }
            )
          ]
        }
      ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-4", "data-ocid": "news-list", children: filtered.map((item) => /* @__PURE__ */ jsxRuntimeExports.jsx(NewsCard, { item, lang }, item.id.toString())) })
    ] }) })
  ] });
}
export {
  NewsPage as default
};
