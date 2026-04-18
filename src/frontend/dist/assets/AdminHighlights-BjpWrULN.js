import { r as reactExports, j as jsxRuntimeExports, S as Skeleton } from "./index-KnhBsJW7.js";
import { B as Button } from "./button-DGcz0U6E.js";
import { I as Input } from "./input-PceTRRkh.js";
import { L as Label } from "./label-BFrOGw4U.js";
import { T as Textarea } from "./textarea-BaPjutVF.js";
import { u as ue } from "./index-C13oSouj.js";
import { A as AdminLayout } from "./AdminLayout-D8EdCUkG.js";
import { L as LangTabs, l as langPlaceholder } from "./LangTabs-DvHMqiBO.js";
import { f as useHighlights, as as useAddHighlight, at as useUpdateHighlight, au as useDeleteHighlight, av as useReorderHighlights } from "./useBackend-DAxSqeDc.js";
import { P as Plus } from "./plus-CzMKcTCi.js";
import { S as Star } from "./star-7Ks2CAM2.js";
import { A as ArrowUp, a as ArrowDown } from "./arrow-up-DW7nGEqd.js";
import { P as Pen } from "./pen-BD22lI0G.js";
import { T as Trash2 } from "./trash-2-BA3HAAn-.js";
import { S as Save } from "./save-D8EWUH8m.js";
import { X } from "./x-BFiRA8Rf.js";
import "./index-BzM1XxH1.js";
import "./authStore-B2vkxk9u.js";
import "./shield-C42GcRwv.js";
import "./users-round-BoLox22d.js";
import "./school-CaoSFwYZ.js";
import "./newspaper-BDAFzHZh.js";
import "./calendar-days-DNAE0or_.js";
import "./book-open-ByzdfoYW.js";
import "./building-2-CvN8pQHz.js";
import "./file-text-BcKJIG_f.js";
import "./library-ddib6cU9.js";
import "./shield-check-BkZo2ANb.js";
import "./folder-open-BV_Qx-nY.js";
import "./graduation-cap-CgX-bNv6.js";
const BLANK = {
  icon: "Award",
  titleEn: "",
  titleHi: "",
  titlePa: "",
  valueEn: "",
  valueHi: "",
  valuePa: "",
  descriptionEn: "",
  descriptionHi: "",
  descriptionPa: ""
};
function toHighlight(f, id, order) {
  return { ...f, id, order };
}
function AdminHighlights() {
  const { data: highlights, isLoading } = useHighlights();
  const addHighlight = useAddHighlight();
  const updateHighlight = useUpdateHighlight();
  const deleteHighlight = useDeleteHighlight();
  const reorderHighlights = useReorderHighlights();
  const [editingId, setEditingId] = reactExports.useState(null);
  const [form, setForm] = reactExports.useState(BLANK);
  const [showAdd, setShowAdd] = reactExports.useState(false);
  const [addForm, setAddForm] = reactExports.useState(BLANK);
  const sorted = [...highlights ?? []].sort(
    (a, b) => a.order < b.order ? -1 : a.order > b.order ? 1 : 0
  );
  function startEdit(h) {
    setEditingId(h.id);
    setForm({
      icon: h.icon,
      titleEn: h.titleEn,
      titleHi: h.titleHi,
      titlePa: h.titlePa,
      valueEn: h.valueEn,
      valueHi: h.valueHi,
      valuePa: h.valuePa,
      descriptionEn: h.descriptionEn,
      descriptionHi: h.descriptionHi,
      descriptionPa: h.descriptionPa
    });
  }
  async function saveEdit(h) {
    try {
      await updateHighlight.mutateAsync(toHighlight(form, h.id, h.order));
      ue.success("Highlight updated");
      setEditingId(null);
    } catch {
      ue.error("Failed to update highlight");
    }
  }
  async function handleDelete(id) {
    if (!confirm("Delete this highlight?")) return;
    try {
      await deleteHighlight.mutateAsync(id);
      ue.success("Highlight deleted");
    } catch {
      ue.error("Failed to delete highlight");
    }
  }
  async function handleAdd() {
    if (!addForm.titleEn.trim() || !addForm.valueEn.trim()) {
      ue.error("Title (EN) and Value (EN) are required");
      return;
    }
    try {
      await addHighlight.mutateAsync(toHighlight(addForm, "", BigInt(0)));
      ue.success("Highlight added");
      setShowAdd(false);
      setAddForm(BLANK);
    } catch {
      ue.error("Failed to add highlight");
    }
  }
  async function moveItem(idx, dir) {
    const newList = [...sorted];
    const target = idx + dir;
    if (target < 0 || target >= newList.length) return;
    [newList[idx], newList[target]] = [newList[target], newList[idx]];
    try {
      await reorderHighlights.mutateAsync(newList.map((h) => h.id));
      ue.success("Order saved");
    } catch {
      ue.error("Failed to reorder");
    }
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx(AdminLayout, { title: "School Highlights", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "Manage the highlights shown on the homepage (e.g. Founded year, Classes, Affiliation)." }),
    !showAdd ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
      Button,
      {
        onClick: () => {
          setShowAdd(true);
          setAddForm(BLANK);
        },
        className: "bg-accent text-primary hover:bg-accent/90 font-semibold border border-primary/20",
        "data-ocid": "highlights.add_button",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "w-4 h-4 mr-2" }),
          " Add Highlight"
        ]
      }
    ) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card border border-border rounded-lg p-5 shadow-sm", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-semibold text-primary mb-4 text-sm uppercase tracking-wide", children: "New Highlight" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        HighlightForm,
        {
          values: addForm,
          onChange: setAddForm,
          onSave: handleAdd,
          onCancel: () => {
            setShowAdd(false);
            setAddForm(BLANK);
          },
          saving: addHighlight.isPending,
          ocidPrefix: "highlights.add"
        }
      )
    ] }),
    isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", children: [1, 2, 3].map((k) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-24 w-full" }, k)) }) : sorted.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "text-center py-16 border-2 border-dashed border-border rounded-lg",
        "data-ocid": "highlights.empty_state",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Star, { className: "w-10 h-10 mx-auto mb-3 text-muted-foreground/40" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground font-medium", children: "No highlights yet." }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-1", children: 'Click "Add Highlight" to create your first entry.' })
        ]
      }
    ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", "data-ocid": "highlights.list", children: sorted.map((h, idx) => /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "bg-card border border-border rounded-lg p-4 shadow-sm",
        "data-ocid": `highlights.item.${idx + 1}`,
        children: editingId === h.id ? /* @__PURE__ */ jsxRuntimeExports.jsx(
          HighlightForm,
          {
            values: form,
            onChange: setForm,
            onSave: () => saveEdit(h),
            onCancel: () => setEditingId(null),
            saving: updateHighlight.isPending,
            ocidPrefix: `highlights.edit.${idx + 1}`
          }
        ) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0 text-xs font-bold",
              style: {
                background: "rgba(26,58,107,0.1)",
                color: "#1a3a6b"
              },
              children: h.icon
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold text-foreground", children: h.titleEn }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "p",
              {
                className: "text-lg font-bold",
                style: { color: "#c9a84c" },
                children: h.valueEn
              }
            ),
            h.descriptionEn && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5", children: h.descriptionEn })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1 flex-shrink-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                size: "icon",
                variant: "ghost",
                className: "h-8 w-8",
                onClick: () => moveItem(idx, -1),
                disabled: idx === 0 || reorderHighlights.isPending,
                "aria-label": "Move up",
                "data-ocid": `highlights.move_up.${idx + 1}`,
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowUp, { className: "w-4 h-4" })
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                size: "icon",
                variant: "ghost",
                className: "h-8 w-8",
                onClick: () => moveItem(idx, 1),
                disabled: idx === sorted.length - 1 || reorderHighlights.isPending,
                "aria-label": "Move down",
                "data-ocid": `highlights.move_down.${idx + 1}`,
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowDown, { className: "w-4 h-4" })
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                size: "icon",
                variant: "ghost",
                className: "h-8 w-8",
                onClick: () => startEdit(h),
                "aria-label": "Edit",
                "data-ocid": `highlights.edit_button.${idx + 1}`,
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(Pen, { className: "w-4 h-4" })
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                size: "icon",
                variant: "ghost",
                className: "h-8 w-8 text-muted-foreground hover:text-destructive",
                onClick: () => handleDelete(h.id),
                "aria-label": "Delete",
                "data-ocid": `highlights.delete_button.${idx + 1}`,
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "w-4 h-4" })
              }
            )
          ] })
        ] })
      },
      h.id
    )) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "p-4 rounded-lg border text-xs text-muted-foreground",
        style: { background: "rgba(26,58,107,0.04)" },
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold mb-1", style: { color: "#1a3a6b" }, children: "Icon Name Guide" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: "Type any Lucide icon name. Examples: Award, GraduationCap, Users, BookOpen, Star, Building2, Trophy" })
        ]
      }
    )
  ] }) });
}
function HighlightForm({
  values,
  onChange,
  onSave,
  onCancel,
  saving,
  ocidPrefix
}) {
  function f(field, val) {
    onChange({ ...values, [field]: val });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs font-medium", children: "Icon Name *" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Input,
          {
            value: values.icon,
            onChange: (e) => f("icon", e.target.value),
            placeholder: "e.g. Award",
            className: "mt-1 text-sm",
            "data-ocid": `${ocidPrefix}.icon_input`
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", {})
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(LangTabs, { children: (lang) => {
      const cap = lang.charAt(0).toUpperCase() + lang.slice(1);
      return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(Label, { className: "text-xs font-medium", children: [
            "Value ",
            lang === "en" ? "*" : "(optional)"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              value: values[`value${cap}`],
              onChange: (e) => f(`value${cap}`, e.target.value),
              placeholder: langPlaceholder(lang, "value (e.g. 1952)"),
              className: "mt-1 text-sm",
              "data-ocid": `${ocidPrefix}.value_${lang}`
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(Label, { className: "text-xs font-medium", children: [
            "Title / Label ",
            lang === "en" ? "*" : "(optional)"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              value: values[`title${cap}`],
              onChange: (e) => f(`title${cap}`, e.target.value),
              placeholder: langPlaceholder(lang, "title (e.g. Founded)"),
              className: "mt-1 text-sm",
              "data-ocid": `${ocidPrefix}.title_${lang}`
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs font-medium", children: "Description" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Textarea,
            {
              rows: 2,
              value: values[`description${cap}`],
              onChange: (e) => f(`description${cap}`, e.target.value),
              placeholder: langPlaceholder(lang, "description"),
              className: "mt-1 text-sm",
              "data-ocid": `${ocidPrefix}.desc_${lang}`
            }
          )
        ] })
      ] });
    } }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2 pt-1", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Button,
        {
          size: "sm",
          onClick: onSave,
          disabled: saving,
          className: "bg-primary text-primary-foreground hover:bg-primary/90",
          "data-ocid": `${ocidPrefix}.save_button`,
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Save, { className: "w-3.5 h-3.5 mr-1.5" }),
            saving ? "Saving…" : "Save"
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Button,
        {
          size: "sm",
          variant: "ghost",
          onClick: onCancel,
          "data-ocid": `${ocidPrefix}.cancel_button`,
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "w-3.5 h-3.5 mr-1.5" }),
            " Cancel"
          ]
        }
      )
    ] })
  ] });
}
export {
  AdminHighlights as default
};
