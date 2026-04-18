import { u as useTranslation, a as useI18n, r as reactExports, j as jsxRuntimeExports, S as Skeleton } from "./index-KnhBsJW7.js";
import { B as Badge } from "./badge-B8iNt5_k.js";
import { C as Card, a as CardContent } from "./card-Dk0ZuZPv.js";
import { I as Input } from "./input-PceTRRkh.js";
import { j as useStaff, U as Users } from "./useBackend-DAxSqeDc.js";
import { p as pick, L as Layout } from "./Layout-Ct4I93Vc.js";
import { S as Search } from "./search-C-VUqFGH.js";
import "./index-BzM1XxH1.js";
import "./x-BFiRA8Rf.js";
import "./index-vInzXVBI.js";
import "./phone-B7PIUdCo.js";
import "./school-D6vQrKpx.js";
function StaffCardSkeleton() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { className: "card-shadow", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "p-6 flex flex-col items-center text-center gap-3", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-24 w-24 rounded-full" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-5 w-36" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-28" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-5 w-20 rounded-full" })
  ] }) });
}
function StaffCard({
  member,
  lang
}) {
  const [imgError, setImgError] = reactExports.useState(false);
  const name = pick(member.nameEn, member.nameHi, member.namePa, lang);
  const designation = pick(
    member.designationEn,
    member.designationHi,
    member.designationPa,
    lang
  );
  const subject = pick(
    member.subjectEn,
    member.subjectHi,
    member.subjectPa,
    lang
  );
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Card,
    {
      className: "card-shadow hover:shadow-md transition-smooth group border border-border",
      "data-ocid": "staff-card",
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "p-6 flex flex-col items-center text-center gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "h-24 w-24 rounded-full overflow-hidden border-4 flex items-center justify-center shrink-0",
            style: { borderColor: "oklch(var(--accent) / 0.4)" },
            children: member.photoUrl && !imgError ? /* @__PURE__ */ jsxRuntimeExports.jsx(
              "img",
              {
                src: member.photoUrl,
                alt: name,
                className: "h-full w-full object-cover group-hover:scale-105 transition-smooth no-save",
                onError: () => setImgError(true),
                onContextMenu: (e) => e.preventDefault(),
                onDragStart: (e) => e.preventDefault()
              }
            ) : /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: "h-full w-full flex items-center justify-center",
                style: { background: "oklch(var(--primary) / 0.08)" },
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Users,
                  {
                    className: "h-10 w-10",
                    style: { color: "oklch(var(--primary) / 0.4)" }
                  }
                )
              }
            )
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-0.5 min-w-0 w-full", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-base font-bold text-foreground leading-tight truncate", children: name }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground truncate", children: designation })
        ] }),
        subject && /* @__PURE__ */ jsxRuntimeExports.jsx(
          Badge,
          {
            className: "text-xs font-semibold",
            style: {
              background: "oklch(var(--accent) / 0.15)",
              color: "oklch(var(--accent-foreground))",
              border: "1px solid oklch(var(--accent) / 0.4)"
            },
            children: subject
          }
        )
      ] })
    }
  );
}
function StaffPage() {
  const { data: staff, isLoading } = useStaff();
  const { t } = useTranslation();
  const { lang } = useI18n();
  const [search, setSearch] = reactExports.useState("");
  const sorted = reactExports.useMemo(
    () => [...staff ?? []].sort((a, b) => Number(a.order - b.order)),
    [staff]
  );
  const filtered = reactExports.useMemo(() => {
    const q = search.toLowerCase();
    if (!q) return sorted;
    return sorted.filter((m) => {
      const name = pick(m.nameEn, m.nameHi, m.namePa, lang).toLowerCase();
      const designation = pick(
        m.designationEn,
        m.designationHi,
        m.designationPa,
        lang
      ).toLowerCase();
      const subject = pick(
        m.subjectEn,
        m.subjectHi,
        m.subjectPa,
        lang
      ).toLowerCase();
      return name.includes(q) || designation.includes(q) || subject.includes(q);
    });
  }, [sorted, search, lang]);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(Layout, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "py-10 border-b border-border",
        style: { background: "oklch(var(--primary))" },
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto px-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-3xl font-bold text-white mb-1", children: t("staff.pageTitle") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm", style: { color: "oklch(var(--accent))" }, children: t("staff.pageSubtitle") })
        ] })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-background", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto px-4 py-10", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative max-w-md mb-6", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Search, { className: "absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Input,
          {
            placeholder: t("staff.searchPlaceholder"),
            value: search,
            onChange: (e) => setSearch(e.target.value),
            className: "pl-10",
            "data-ocid": "staff-search"
          }
        )
      ] }),
      !isLoading && staff && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mb-6", children: filtered.length === sorted.length ? `${sorted.length} ${sorted.length !== 1 ? t("staff.staffMembers") : t("staff.staffMember")}` : `${filtered.length} ${t("staff.of")} ${sorted.length} ${t("staff.staffMembers")}` }),
      isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6", children: ["s1", "s2", "s3", "s4", "s5", "s6"].map((k) => /* @__PURE__ */ jsxRuntimeExports.jsx(StaffCardSkeleton, {}, k)) }) : filtered.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "flex flex-col items-center justify-center py-16 rounded-lg border-2 border-dashed border-border",
          "data-ocid": "staff-empty",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Users, { className: "h-12 w-12 text-muted-foreground mb-3 opacity-40" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-lg font-semibold text-foreground mb-1", children: t("staff.noStaffFound") }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground text-center max-w-xs", children: search ? t("staff.noMatchSearch") : t("staff.comingSoon") })
          ]
        }
      ) : /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6",
          "data-ocid": "staff-grid",
          children: filtered.map((member) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            StaffCard,
            {
              member,
              lang
            },
            member.id.toString()
          ))
        }
      )
    ] }) })
  ] });
}
export {
  StaffPage as default
};
