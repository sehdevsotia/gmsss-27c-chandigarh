import { r as reactExports, u as useTranslation, a as useI18n, j as jsxRuntimeExports, S as Skeleton } from "./index-KnhBsJW7.js";
import { B as Badge } from "./badge-B8iNt5_k.js";
import { C as Card, b as CardHeader, a as CardContent } from "./card-Dk0ZuZPv.js";
import { S as Select, a as SelectTrigger, b as SelectValue, c as SelectContent, d as SelectItem } from "./select-Cn-n1Yx9.js";
import { i as useHomeworkByClass } from "./useBackend-DAxSqeDc.js";
import { C as CLASS_LEVELS } from "./school-D6vQrKpx.js";
import { L as Layout, p as pick } from "./Layout-Ct4I93Vc.js";
import { B as BookOpen } from "./book-open-ByzdfoYW.js";
import { C as CalendarDays } from "./calendar-days-DNAE0or_.js";
import { C as Clock } from "./clock-DKi5g1Pf.js";
import "./index-BzM1XxH1.js";
import "./index-DEROsjMS.js";
import "./Combination-zYl-aTOk.js";
import "./index-CaNDOleb.js";
import "./chevron-up-BYxFFmCW.js";
import "./check-CjBR9ods.js";
import "./x-BFiRA8Rf.js";
import "./index-vInzXVBI.js";
import "./phone-B7PIUdCo.js";
function isComingSoon(dueDate) {
  const due = new Date(dueDate);
  const now = /* @__PURE__ */ new Date();
  const diff = due.getTime() - now.getTime();
  return diff > 0 && diff < 3 * 24 * 60 * 60 * 1e3;
}
function isOverdue(dueDate) {
  return new Date(dueDate) < /* @__PURE__ */ new Date();
}
function HomeworkCardSkeleton() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "card-shadow", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(CardHeader, { className: "pb-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-5 w-24 mb-1" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-6 w-3/4" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "space-y-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-full" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-2/3" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-4 pt-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-28" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-28" })
      ] })
    ] })
  ] });
}
function HomeworkCard({
  item,
  lang
}) {
  const { t } = useTranslation();
  const soon = isComingSoon(item.dueDate);
  const overdue = isOverdue(item.dueDate);
  const subject = pick(item.subjectEn, item.subjectHi, item.subjectPa, lang);
  const title = pick(item.titleEn, item.titleHi, item.titlePa, lang);
  const description = pick(
    item.descriptionEn,
    item.descriptionHi,
    item.descriptionPa,
    lang
  );
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    Card,
    {
      className: "card-shadow hover:shadow-md transition-smooth border-l-4",
      style: { borderLeftColor: "oklch(var(--primary))" },
      "data-ocid": "homework-card",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(CardHeader, { className: "pb-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between flex-wrap gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Badge,
              {
                className: "text-xs font-semibold",
                style: {
                  background: "oklch(var(--primary))",
                  color: "oklch(var(--primary-foreground))"
                },
                children: subject
              }
            ),
            overdue && /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { variant: "destructive", className: "text-xs", children: t("homework.overdue") }),
            soon && !overdue && /* @__PURE__ */ jsxRuntimeExports.jsx(
              Badge,
              {
                className: "text-xs",
                style: {
                  background: "oklch(var(--accent) / 0.15)",
                  color: "oklch(var(--accent-foreground))",
                  border: "1px solid oklch(var(--accent) / 0.5)"
                },
                children: t("homework.dueSoon")
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-base font-semibold text-foreground mt-1 leading-snug", children: title })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "space-y-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground leading-relaxed", children: description }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap gap-4 pt-2 border-t border-border", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5 text-xs text-muted-foreground", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(CalendarDays, { className: "h-3.5 w-3.5 shrink-0" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
                t("homework.assigned"),
                " ",
                item.dateAssigned
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                className: `flex items-center gap-1.5 text-xs font-medium ${overdue ? "text-destructive" : "text-muted-foreground"}`,
                style: soon && !overdue ? { color: "oklch(var(--accent))" } : {},
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "h-3.5 w-3.5 shrink-0" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
                    t("homework.due"),
                    " ",
                    item.dueDate
                  ] })
                ]
              }
            )
          ] })
        ] })
      ]
    }
  );
}
function ClassHomework({
  className,
  lang
}) {
  const { data: homework, isLoading } = useHomeworkByClass(className);
  const { t } = useTranslation();
  const [subjectFilter, setSubjectFilter] = reactExports.useState("all");
  const subjects = reactExports.useMemo(() => {
    if (!homework) return [];
    const seen = /* @__PURE__ */ new Set();
    const result = [];
    for (const h of homework) {
      const subject = pick(h.subjectEn, h.subjectHi, h.subjectPa, lang);
      if (!seen.has(subject)) {
        seen.add(subject);
        result.push(subject);
      }
    }
    return result.sort();
  }, [homework, lang]);
  const filtered = reactExports.useMemo(() => {
    if (!homework) return [];
    if (subjectFilter === "all") return homework;
    return homework.filter(
      (h) => pick(h.subjectEn, h.subjectHi, h.subjectPa, lang) === subjectFilter
    );
  }, [homework, subjectFilter, lang]);
  if (isLoading) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-4 mt-6", children: ["sk1", "sk2", "sk3", "sk4"].map((k) => /* @__PURE__ */ jsxRuntimeExports.jsx(HomeworkCardSkeleton, {}, k)) });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
    subjects.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 mt-6 mb-4 flex-wrap", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-medium text-muted-foreground", children: t("homework.filterBySubject") }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Select, { value: subjectFilter, onValueChange: setSubjectFilter, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(SelectTrigger, { className: "w-52", "data-ocid": "subject-filter", children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, { placeholder: t("homework.allSubjects") }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(SelectContent, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "all", children: t("homework.allSubjects") }),
          subjects.map((s) => /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: s, children: s }, s))
        ] })
      ] })
    ] }),
    filtered.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "flex flex-col items-center justify-center py-16 rounded-lg border-2 border-dashed border-border mt-6",
        "data-ocid": "homework-empty",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(BookOpen, { className: "h-12 w-12 text-muted-foreground mb-3 opacity-40" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-lg font-semibold text-foreground mb-1", children: t("homework.noHomeworkAssigned") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground text-center max-w-xs", children: subjectFilter !== "all" ? t("homework.noHomeworkForSubject").replace(
            "{{subject}}",
            subjectFilter
          ) : t("homework.noHomeworkForClass").replace(
            "{{class}}",
            className
          ) })
        ]
      }
    ) : /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "grid grid-cols-1 md:grid-cols-2 gap-4 mt-6",
        "data-ocid": "homework-list",
        children: filtered.map((item) => /* @__PURE__ */ jsxRuntimeExports.jsx(HomeworkCard, { item, lang }, item.id.toString()))
      }
    )
  ] });
}
function HomeworkPage() {
  const [activeClass, setActiveClass] = reactExports.useState("Class 5");
  const { t } = useTranslation();
  const { lang } = useI18n();
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(Layout, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "py-10 border-b border-border",
        style: { background: "oklch(var(--primary))" },
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto px-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-3xl font-bold text-white mb-1", children: t("homework.pageTitle") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm", style: { color: "oklch(var(--accent))" }, children: t("homework.pageSubtitle") })
        ] })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "border-b border-border sticky top-0 z-10",
        style: { background: "oklch(var(--card))" },
        children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "container mx-auto px-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex overflow-x-auto gap-0", children: CLASS_LEVELS.map((cls) => {
          const isActive = cls === activeClass;
          return /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              onClick: () => setActiveClass(cls),
              "data-ocid": `class-tab-${cls.replace(/\s/g, "-").toLowerCase()}`,
              className: `whitespace-nowrap px-4 py-3 text-sm font-semibold transition-smooth border-b-2 ${isActive ? "" : "border-transparent text-muted-foreground hover:text-foreground hover:bg-muted/30"}`,
              style: isActive ? {
                color: "oklch(var(--accent))",
                borderBottomColor: "oklch(var(--accent))",
                background: "oklch(var(--primary) / 0.04)"
              } : {},
              children: cls
            },
            cls
          );
        }) }) })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-background", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto px-4 py-8", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-1", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "w-1 h-6 rounded",
            style: { background: "oklch(var(--accent))" }
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "font-display text-xl font-bold text-foreground", children: [
          activeClass,
          " — ",
          t("homework.homework")
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(ClassHomework, { className: activeClass, lang })
    ] }) })
  ] });
}
export {
  HomeworkPage as default
};
