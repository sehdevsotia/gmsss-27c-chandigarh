import { r as reactExports, j as jsxRuntimeExports, S as Skeleton } from "./index-KnhBsJW7.js";
import { B as Badge } from "./badge-B8iNt5_k.js";
import { B as Button } from "./button-DGcz0U6E.js";
import { C as Card, b as CardHeader, c as CardTitle, a as CardContent } from "./card-Dk0ZuZPv.js";
import { I as Input } from "./input-PceTRRkh.js";
import { L as Label } from "./label-BFrOGw4U.js";
import { S as Switch } from "./switch-CPWx9woU.js";
import { u as ue } from "./index-C13oSouj.js";
import { A as AdminLayout } from "./AdminLayout-D8EdCUkG.js";
import { P as ProtectedRoute } from "./ProtectedRoute-Dg0SAADh.js";
import { L as LangTabs, l as langPlaceholder } from "./LangTabs-DvHMqiBO.js";
import { n as useSafetyDocuments, aC as useAddSafetyDoc, a6 as useUpdateSafetyDoc, aD as useDeleteSafetyDoc } from "./useBackend-DAxSqeDc.js";
import { P as Plus } from "./plus-CzMKcTCi.js";
import { F as FileText } from "./file-text-BcKJIG_f.js";
import { P as Pen } from "./pen-BD22lI0G.js";
import { T as Trash2 } from "./trash-2-BA3HAAn-.js";
import "./index-BzM1XxH1.js";
import "./index-DEROsjMS.js";
import "./index-CaNDOleb.js";
import "./authStore-B2vkxk9u.js";
import "./shield-C42GcRwv.js";
import "./users-round-BoLox22d.js";
import "./school-CaoSFwYZ.js";
import "./newspaper-BDAFzHZh.js";
import "./calendar-days-DNAE0or_.js";
import "./book-open-ByzdfoYW.js";
import "./building-2-CvN8pQHz.js";
import "./star-7Ks2CAM2.js";
import "./library-ddib6cU9.js";
import "./shield-check-BkZo2ANb.js";
import "./folder-open-BV_Qx-nY.js";
import "./graduation-cap-CgX-bNv6.js";
const emptyDocForm = () => ({
  titleEn: "",
  titleHi: "",
  titlePa: "",
  url: "",
  year: ""
});
function AdminSafety() {
  const { data: docs, isLoading } = useSafetyDocuments();
  const addDoc = useAddSafetyDoc();
  const updateDoc = useUpdateSafetyDoc();
  const deleteDoc = useDeleteSafetyDoc();
  const [editingId, setEditingId] = reactExports.useState(null);
  const [form, setForm] = reactExports.useState(emptyDocForm());
  const [showAdd, setShowAdd] = reactExports.useState(false);
  function f(field, value) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }
  function handleAdd() {
    if (!form.titleEn.trim() || !form.url.trim()) {
      ue.error("English title and PDF URL are required");
      return;
    }
    const nextOrder = BigInt((docs ?? []).length + 1);
    addDoc.mutate(
      {
        titleEn: form.titleEn.trim(),
        titleHi: form.titleHi.trim(),
        titlePa: form.titlePa.trim(),
        url: form.url.trim(),
        enabled: true,
        order: nextOrder,
        year: form.year.trim()
      },
      {
        onSuccess: () => {
          ue.success("Safety document added");
          setForm(emptyDocForm());
          setShowAdd(false);
        },
        onError: () => ue.error("Failed to add document")
      }
    );
  }
  function handleUpdate(id) {
    const doc = (docs ?? []).find((d) => d.id === id);
    if (!doc) return;
    updateDoc.mutate(
      {
        id,
        titleEn: form.titleEn || doc.titleEn,
        titleHi: form.titleHi,
        titlePa: form.titlePa,
        url: form.url || doc.url,
        enabled: doc.enabled,
        order: doc.order,
        year: form.year
      },
      {
        onSuccess: () => {
          ue.success("Document updated");
          setEditingId(null);
          setForm(emptyDocForm());
        },
        onError: () => ue.error("Failed to update")
      }
    );
  }
  function handleDelete(id, title) {
    if (!confirm(`Delete safety document "${title}"?`)) return;
    deleteDoc.mutate(id, {
      onSuccess: () => ue.success("Document deleted"),
      onError: () => ue.error("Failed to delete")
    });
  }
  function toggleEnabled(doc) {
    updateDoc.mutate(
      {
        id: doc.id,
        titleEn: doc.titleEn,
        titleHi: doc.titleHi,
        titlePa: doc.titlePa,
        url: doc.url,
        enabled: !doc.enabled,
        order: doc.order,
        year: doc.year ?? ""
      },
      {
        onSuccess: () => ue.success(doc.enabled ? "Document hidden" : "Document published"),
        onError: () => ue.error("Failed to update")
      }
    );
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx(ProtectedRoute, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(AdminLayout, { title: "School Safety Documents", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "Manage safety certificates and PDF documents. Paste a Google Drive or direct PDF link. Include a Year to track annual certificates." }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Button,
        {
          onClick: () => setShowAdd(!showAdd),
          "data-ocid": "safety.add_button",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "w-4 h-4 mr-2" }),
            " Add Document"
          ]
        }
      )
    ] }),
    showAdd && /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "border-primary/20", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(CardHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(CardTitle, { className: "text-base", children: "New Safety Document" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "space-y-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(LangTabs, { children: (lang) => {
          const cap = lang.charAt(0).toUpperCase() + lang.slice(1);
          return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(Label, { children: [
              "Document Title ",
              lang === "en" ? "*" : "(optional)"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                required: lang === "en",
                placeholder: langPlaceholder(
                  lang,
                  "document title (e.g. Fire Safety Certificate)"
                ),
                value: form[`title${cap}`],
                onChange: (e) => f(`title${cap}`, e.target.value),
                "data-ocid": `safety.title.${lang}`
              }
            )
          ] });
        } }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { children: "PDF Link (Google Drive or Direct) *" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                placeholder: "https://drive.google.com/file/d/... or https://...",
                value: form.url,
                onChange: (e) => f("url", e.target.value),
                "data-ocid": "safety.url.input"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { children: "Year (e.g. 2025)" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                placeholder: "e.g. 2025",
                value: form.year,
                maxLength: 4,
                onChange: (e) => f("year", e.target.value),
                "data-ocid": "safety.year.input"
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              onClick: handleAdd,
              disabled: addDoc.isPending,
              "data-ocid": "safety.submit_button",
              children: addDoc.isPending ? "Adding…" : "Add Document"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              variant: "outline",
              onClick: () => {
                setShowAdd(false);
                setForm(emptyDocForm());
              },
              children: "Cancel"
            }
          )
        ] })
      ] })
    ] }),
    isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", children: [1, 2, 3].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-16 w-full" }, i)) }) : (docs ?? []).length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(
      CardContent,
      {
        className: "py-10 text-center text-muted-foreground",
        "data-ocid": "safety.empty_state",
        children: 'No safety documents yet. Click "Add Document" to get started.'
      }
    ) }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", children: (docs ?? []).map((doc, idx) => /* @__PURE__ */ jsxRuntimeExports.jsx(
      Card,
      {
        "data-ocid": `safety.item.${idx + 1}`,
        className: doc.enabled ? "" : "opacity-60",
        children: /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { className: "py-4", children: editingId === doc.id ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(LangTabs, { children: (lang) => {
            const cap = lang.charAt(0).toUpperCase() + lang.slice(1);
            return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(Label, { children: [
                "Title ",
                lang === "en" ? "*" : "(optional)"
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Input,
                {
                  value: form[`title${cap}`],
                  onChange: (e) => f(
                    `title${cap}`,
                    e.target.value
                  ),
                  placeholder: langPlaceholder(
                    lang,
                    "document title"
                  ),
                  "data-ocid": `safety.title.${lang}.${idx + 1}`
                }
              )
            ] });
          } }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                value: form.url,
                onChange: (e) => f("url", e.target.value),
                placeholder: "URL",
                "data-ocid": `safety.url.input.${idx + 1}`
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                value: form.year,
                onChange: (e) => f("year", e.target.value),
                placeholder: "e.g. 2025",
                maxLength: 4,
                "data-ocid": `safety.year.input.${idx + 1}`
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                size: "sm",
                onClick: () => handleUpdate(doc.id),
                "data-ocid": `safety.save_button.${idx + 1}`,
                children: "Save"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                size: "sm",
                variant: "outline",
                onClick: () => {
                  setEditingId(null);
                  setForm(emptyDocForm());
                },
                children: "Cancel"
              }
            )
          ] })
        ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(FileText, { className: "w-8 h-8 text-primary flex-shrink-0" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 flex-wrap", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold truncate", children: doc.titleEn }),
              doc.year && /* @__PURE__ */ jsxRuntimeExports.jsx(
                "span",
                {
                  className: "text-xs font-bold px-2 py-0.5 rounded-full flex-shrink-0",
                  style: {
                    background: "rgba(201,168,76,0.15)",
                    color: "#7a5000",
                    border: "1px solid rgba(201,168,76,0.4)"
                  },
                  children: doc.year
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "a",
              {
                href: doc.url,
                target: "_blank",
                rel: "noopener noreferrer",
                className: "text-xs text-muted-foreground hover:text-primary truncate block max-w-[320px]",
                children: doc.url
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { variant: doc.enabled ? "default" : "secondary", children: doc.enabled ? "Published" : "Hidden" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Switch,
            {
              checked: doc.enabled,
              onCheckedChange: () => toggleEnabled(doc),
              "data-ocid": `safety.toggle.${idx + 1}`
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              size: "icon",
              variant: "ghost",
              onClick: () => {
                setEditingId(doc.id);
                setForm({
                  titleEn: doc.titleEn,
                  titleHi: doc.titleHi,
                  titlePa: doc.titlePa,
                  url: doc.url,
                  year: doc.year ?? ""
                });
              },
              "data-ocid": `safety.edit_button.${idx + 1}`,
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(Pen, { className: "w-4 h-4" })
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              size: "icon",
              variant: "ghost",
              className: "text-destructive hover:text-destructive",
              onClick: () => handleDelete(doc.id, doc.titleEn),
              "data-ocid": `safety.delete_button.${idx + 1}`,
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "w-4 h-4" })
            }
          )
        ] }) })
      },
      doc.id.toString()
    )) })
  ] }) }) });
}
export {
  AdminSafety as default
};
