import { r as reactExports, j as jsxRuntimeExports } from "./index-KnhBsJW7.js";
import { A as AlertDialog, a as AlertDialogContent, b as AlertDialogHeader, c as AlertDialogTitle, d as AlertDialogDescription, e as AlertDialogFooter, f as AlertDialogCancel, g as AlertDialogAction } from "./alert-dialog-cWnd0yK_.js";
import { B as Badge } from "./badge-B8iNt5_k.js";
import { B as Button } from "./button-DGcz0U6E.js";
import { I as Input } from "./input-PceTRRkh.js";
import { L as Label } from "./label-BFrOGw4U.js";
import { S as Select, a as SelectTrigger, b as SelectValue, c as SelectContent, d as SelectItem } from "./select-Cn-n1Yx9.js";
import { S as Switch } from "./switch-CPWx9woU.js";
import { T as Textarea } from "./textarea-BaPjutVF.js";
import { u as ue } from "./index-C13oSouj.js";
import { A as AdminLayout } from "./AdminLayout-D8EdCUkG.js";
import { P as ProtectedRoute } from "./ProtectedRoute-Dg0SAADh.js";
import { L as LangTabs, l as langPlaceholder } from "./LangTabs-DvHMqiBO.js";
import { a as useNews, D as useAddNews, F as useUpdateNews, G as useDeleteNews } from "./useBackend-DAxSqeDc.js";
import { P as Plus } from "./plus-CzMKcTCi.js";
import { P as Pencil } from "./pencil-DVaDBYfo.js";
import { T as Trash2 } from "./trash-2-BA3HAAn-.js";
import "./index-DEROsjMS.js";
import "./index-BzM1XxH1.js";
import "./Combination-zYl-aTOk.js";
import "./index-CblCY63I.js";
import "./index-CaNDOleb.js";
import "./chevron-up-BYxFFmCW.js";
import "./check-CjBR9ods.js";
import "./authStore-B2vkxk9u.js";
import "./shield-C42GcRwv.js";
import "./users-round-BoLox22d.js";
import "./school-CaoSFwYZ.js";
import "./newspaper-BDAFzHZh.js";
import "./calendar-days-DNAE0or_.js";
import "./book-open-ByzdfoYW.js";
import "./building-2-CvN8pQHz.js";
import "./star-7Ks2CAM2.js";
import "./file-text-BcKJIG_f.js";
import "./library-ddib6cU9.js";
import "./shield-check-BkZo2ANb.js";
import "./folder-open-BV_Qx-nY.js";
import "./graduation-cap-CgX-bNv6.js";
const TYPE_LABELS = {
  news: "News",
  notice: "Notice",
  circular: "Circular"
};
const TYPE_BADGE_STYLE = {
  news: "bg-primary/10 text-primary border-primary/20",
  notice: "bg-accent/20 text-amber-800 border-accent/30",
  circular: "bg-secondary/30 text-secondary-foreground border-secondary/40"
};
function detectType(titleEn) {
  if (titleEn.startsWith("[Circular]")) return "circular";
  if (titleEn.startsWith("[Notice]")) return "notice";
  return "news";
}
const TYPE_PREFIX = {
  news: "",
  notice: "[Notice] ",
  circular: "[Circular] "
};
function stripPrefix(title) {
  return title.replace(/^\[Notice\]\s*/, "").replace(/^\[Circular\]\s*/, "");
}
const emptyForm = () => ({
  titleEn: "",
  titleHi: "",
  titlePa: "",
  descriptionEn: "",
  descriptionHi: "",
  descriptionPa: "",
  type: "news",
  date: (/* @__PURE__ */ new Date()).toISOString().split("T")[0],
  isPublished: true
});
function AdminNews() {
  const { data: news } = useNews();
  const addNews = useAddNews();
  const updateNews = useUpdateNews();
  const deleteNews = useDeleteNews();
  const [editing, setEditing] = reactExports.useState(null);
  const [form, setForm] = reactExports.useState(emptyForm());
  const [showForm, setShowForm] = reactExports.useState(false);
  const [deleteTarget, setDeleteTarget] = reactExports.useState(null);
  const [filterType, setFilterType] = reactExports.useState("all");
  function f(field, value) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }
  function openAdd() {
    setEditing(null);
    setForm(emptyForm());
    setShowForm(true);
  }
  function openEdit(item) {
    setEditing(item);
    const type = detectType(item.titleEn);
    setForm({
      titleEn: stripPrefix(item.titleEn),
      titleHi: item.titleHi,
      titlePa: item.titlePa,
      descriptionEn: item.descriptionEn,
      descriptionHi: item.descriptionHi,
      descriptionPa: item.descriptionPa,
      type,
      date: item.date,
      isPublished: item.isPublished
    });
    setShowForm(true);
  }
  async function handleSubmit(e) {
    e.preventDefault();
    const prefix = TYPE_PREFIX[form.type];
    const payload = {
      id: (editing == null ? void 0 : editing.id) ?? BigInt(0),
      titleEn: prefix + form.titleEn,
      titleHi: form.titleHi,
      titlePa: form.titlePa,
      descriptionEn: form.descriptionEn,
      descriptionHi: form.descriptionHi,
      descriptionPa: form.descriptionPa,
      date: form.date,
      isPublished: form.isPublished
    };
    try {
      if (editing) {
        await updateNews.mutateAsync(payload);
        ue.success("Item updated.");
      } else {
        await addNews.mutateAsync(payload);
        ue.success("Item added.");
      }
      setShowForm(false);
    } catch {
      ue.error("Failed to save. Please try again.");
    }
  }
  async function handleDelete() {
    if (deleteTarget === null) return;
    try {
      await deleteNews.mutateAsync(deleteTarget);
      ue.success("Item deleted.");
    } catch {
      ue.error("Delete failed.");
    }
    setDeleteTarget(null);
  }
  const sorted = [...news ?? []].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );
  const filtered = filterType === "all" ? sorted : sorted.filter((item) => detectType(item.titleEn) === filterType);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(ProtectedRoute, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(AdminLayout, { title: "News, Notices & Circulars", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-center justify-between gap-3 mb-6", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "news-filter", className: "text-sm whitespace-nowrap", children: "Filter by type:" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Select,
            {
              value: filterType,
              onValueChange: (v) => setFilterType(v),
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  SelectTrigger,
                  {
                    id: "news-filter",
                    className: "w-36",
                    "data-ocid": "news-type-filter",
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, {})
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(SelectContent, { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "all", children: "All Types" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "news", children: "News" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "notice", children: "Notices" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "circular", children: "Circulars" })
                ] })
              ]
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Button,
          {
            onClick: openAdd,
            className: "bg-primary text-primary-foreground hover:bg-primary/90",
            "data-ocid": "add-news-btn",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "w-4 h-4 mr-2" }),
              " Add Item"
            ]
          }
        )
      ] }),
      showForm && /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "bg-card border border-border rounded p-6 mb-6 card-shadow",
          "data-ocid": "news-form",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("h3", { className: "font-display font-bold text-primary text-lg mb-4", children: [
              editing ? "Edit" : "Add",
              " News / Notice / Circular"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleSubmit, className: "space-y-4", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid sm:grid-cols-2 gap-4", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { children: "Type *" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(Select, { value: form.type, onValueChange: (v) => f("type", v), children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(SelectTrigger, { "data-ocid": "news-type-select", children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, {}) }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs(SelectContent, { children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "news", children: "News" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "notice", children: "Notice" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "circular", children: "Circular" })
                    ] })
                  ] })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "news-date", children: "Date *" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Input,
                    {
                      id: "news-date",
                      type: "date",
                      required: true,
                      value: form.date,
                      onChange: (e) => f("date", e.target.value),
                      "data-ocid": "news-date-input"
                    }
                  )
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(LangTabs, { children: (lang) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(Label, { children: [
                    "Title ",
                    lang === "en" ? "*" : "(optional)"
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Input,
                    {
                      required: lang === "en",
                      placeholder: langPlaceholder(lang, "title"),
                      value: form[`title${lang.charAt(0).toUpperCase() + lang.slice(1)}`],
                      onChange: (e) => f(
                        `title${lang.charAt(0).toUpperCase() + lang.slice(1)}`,
                        e.target.value
                      ),
                      "data-ocid": `news-title-${lang}`
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { children: "Description" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Textarea,
                    {
                      rows: 3,
                      placeholder: langPlaceholder(lang, "description"),
                      value: form[`description${lang.charAt(0).toUpperCase() + lang.slice(1)}`],
                      onChange: (e) => f(
                        `description${lang.charAt(0).toUpperCase() + lang.slice(1)}`,
                        e.target.value
                      ),
                      "data-ocid": `news-desc-${lang}`
                    }
                  )
                ] })
              ] }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Switch,
                  {
                    checked: form.isPublished,
                    onCheckedChange: (v) => f("isPublished", v),
                    id: "news-published",
                    "data-ocid": "news-published-toggle"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "news-published", children: "Published (visible on website)" })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2 pt-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  Button,
                  {
                    type: "submit",
                    className: "bg-primary text-primary-foreground hover:bg-primary/90",
                    disabled: addNews.isPending || updateNews.isPending,
                    "data-ocid": "news-save-btn",
                    children: [
                      editing ? "Update" : "Add",
                      " Item"
                    ]
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Button,
                  {
                    type: "button",
                    variant: "outline",
                    onClick: () => setShowForm(false),
                    children: "Cancel"
                  }
                )
              ] })
            ] })
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", "data-ocid": "news-admin-list", children: filtered.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm text-center py-8", children: "No items found. Add your first one above." }) : filtered.map((item) => {
        const type = detectType(item.titleEn);
        const displayTitle = stripPrefix(item.titleEn);
        return /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "flex items-start justify-between gap-4 bg-card border border-border rounded p-4 card-shadow",
            "data-ocid": `news-row-${item.id}`,
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0 flex-1", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 flex-wrap mb-1", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Badge,
                    {
                      variant: "outline",
                      className: `text-xs capitalize ${TYPE_BADGE_STYLE[type]}`,
                      children: TYPE_LABELS[type]
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "span",
                    {
                      className: `text-xs px-1.5 py-0.5 rounded font-medium ${item.isPublished ? "bg-green-100 text-green-700" : "bg-muted text-muted-foreground"}`,
                      children: item.isPublished ? "Published" : "Draft"
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold text-foreground text-sm", children: displayTitle }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5", children: item.date })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-1 flex-shrink-0", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Button,
                  {
                    size: "icon",
                    variant: "ghost",
                    onClick: () => openEdit(item),
                    "aria-label": "Edit item",
                    "data-ocid": `edit-news-${item.id}`,
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(Pencil, { className: "w-4 h-4" })
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Button,
                  {
                    size: "icon",
                    variant: "ghost",
                    className: "text-destructive hover:text-destructive",
                    onClick: () => setDeleteTarget(item.id),
                    "aria-label": "Delete item",
                    "data-ocid": `delete-news-${item.id}`,
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "w-4 h-4" })
                  }
                )
              ] })
            ]
          },
          item.id.toString()
        );
      }) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      AlertDialog,
      {
        open: deleteTarget !== null,
        onOpenChange: (open) => !open && setDeleteTarget(null),
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs(AlertDialogContent, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(AlertDialogHeader, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(AlertDialogTitle, { children: "Delete Item?" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(AlertDialogDescription, { children: "This action cannot be undone." })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(AlertDialogFooter, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(AlertDialogCancel, { children: "Cancel" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              AlertDialogAction,
              {
                onClick: handleDelete,
                className: "bg-destructive text-destructive-foreground hover:bg-destructive/90",
                "data-ocid": "confirm-delete-news",
                children: "Delete"
              }
            )
          ] })
        ] })
      }
    )
  ] });
}
export {
  AdminNews as default
};
