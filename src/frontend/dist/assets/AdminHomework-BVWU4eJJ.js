import { r as reactExports, j as jsxRuntimeExports } from "./index-KnhBsJW7.js";
import { A as AlertDialog, a as AlertDialogContent, b as AlertDialogHeader, c as AlertDialogTitle, d as AlertDialogDescription, e as AlertDialogFooter, f as AlertDialogCancel, g as AlertDialogAction } from "./alert-dialog-cWnd0yK_.js";
import { B as Button } from "./button-DGcz0U6E.js";
import { I as Input } from "./input-PceTRRkh.js";
import { L as Label } from "./label-BFrOGw4U.js";
import { S as Select, a as SelectTrigger, b as SelectValue, c as SelectContent, d as SelectItem } from "./select-Cn-n1Yx9.js";
import { T as Textarea } from "./textarea-BaPjutVF.js";
import { u as ue } from "./index-C13oSouj.js";
import { A as AdminLayout } from "./AdminLayout-D8EdCUkG.js";
import { P as ProtectedRoute } from "./ProtectedRoute-Dg0SAADh.js";
import { L as LangTabs, l as langPlaceholder } from "./LangTabs-DvHMqiBO.js";
import { C as useHomework, Q as useAddHomework, R as useUpdateHomework, S as useDeleteHomework } from "./useBackend-DAxSqeDc.js";
import { C as CLASS_LEVELS } from "./school-D6vQrKpx.js";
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
const today = (/* @__PURE__ */ new Date()).toISOString().split("T")[0];
const emptyForm = () => ({
  className: CLASS_LEVELS[0],
  subjectEn: "",
  subjectHi: "",
  subjectPa: "",
  titleEn: "",
  titleHi: "",
  titlePa: "",
  descriptionEn: "",
  descriptionHi: "",
  descriptionPa: "",
  dateAssigned: today,
  dueDate: today
});
function AdminHomework() {
  const { data: homework } = useHomework();
  const addHw = useAddHomework();
  const updateHw = useUpdateHomework();
  const deleteHw = useDeleteHomework();
  const [editing, setEditing] = reactExports.useState(null);
  const [form, setForm] = reactExports.useState(emptyForm());
  const [showForm, setShowForm] = reactExports.useState(false);
  const [filterClass, setFilterClass] = reactExports.useState("all");
  const [deleteTarget, setDeleteTarget] = reactExports.useState(null);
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
    setForm({
      className: item.className,
      subjectEn: item.subjectEn,
      subjectHi: item.subjectHi,
      subjectPa: item.subjectPa,
      titleEn: item.titleEn,
      titleHi: item.titleHi,
      titlePa: item.titlePa,
      descriptionEn: item.descriptionEn,
      descriptionHi: item.descriptionHi,
      descriptionPa: item.descriptionPa,
      dateAssigned: item.dateAssigned,
      dueDate: item.dueDate
    });
    setShowForm(true);
  }
  async function handleSubmit(e) {
    e.preventDefault();
    const payload = {
      id: (editing == null ? void 0 : editing.id) ?? BigInt(0),
      ...form
    };
    try {
      if (editing) {
        await updateHw.mutateAsync(payload);
        ue.success("Homework updated.");
      } else {
        await addHw.mutateAsync(payload);
        ue.success("Homework added.");
      }
      setShowForm(false);
    } catch {
      ue.error("Failed to save.");
    }
  }
  async function handleDelete() {
    if (deleteTarget === null) return;
    try {
      await deleteHw.mutateAsync(deleteTarget);
      ue.success("Homework deleted.");
    } catch {
      ue.error("Delete failed.");
    }
    setDeleteTarget(null);
  }
  const filtered = (homework ?? []).filter((h) => filterClass === "all" || h.className === filterClass).sort(
    (a, b) => new Date(b.dateAssigned).getTime() - new Date(a.dateAssigned).getTime()
  );
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(ProtectedRoute, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(AdminLayout, { title: "Homework", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-center justify-between gap-3 mb-6", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "hw-filter", className: "text-sm", children: "Filter by class:" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(Select, { value: filterClass, onValueChange: setFilterClass, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              SelectTrigger,
              {
                id: "hw-filter",
                className: "w-36",
                "data-ocid": "homework-class-filter",
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, {})
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(SelectContent, { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "all", children: "All Classes" }),
              CLASS_LEVELS.map((c) => /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: c, children: c }, c))
            ] })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Button,
          {
            onClick: openAdd,
            className: "bg-primary text-primary-foreground hover:bg-primary/90",
            "data-ocid": "add-homework-btn",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "w-4 h-4 mr-2" }),
              " Add Homework"
            ]
          }
        )
      ] }),
      showForm && /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "bg-card border border-border rounded p-6 mb-6 card-shadow",
          "data-ocid": "homework-form",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("h3", { className: "font-display font-bold text-primary text-lg mb-4", children: [
              editing ? "Edit" : "Add",
              " Homework"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleSubmit, className: "space-y-4", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid sm:grid-cols-2 gap-4", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { children: "Class *" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    Select,
                    {
                      value: form.className,
                      onValueChange: (v) => f("className", v),
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(SelectTrigger, { "data-ocid": "hw-class-select", children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, {}) }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx(SelectContent, { children: CLASS_LEVELS.map((c) => /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: c, children: c }, c)) })
                      ]
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "hw-assigned", children: "Date Assigned *" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Input,
                    {
                      id: "hw-assigned",
                      type: "date",
                      required: true,
                      value: form.dateAssigned,
                      onChange: (e) => f("dateAssigned", e.target.value),
                      "data-ocid": "hw-assigned-input"
                    }
                  )
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "hw-due", children: "Due Date *" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Input,
                  {
                    id: "hw-due",
                    type: "date",
                    required: true,
                    value: form.dueDate,
                    onChange: (e) => f("dueDate", e.target.value),
                    "data-ocid": "hw-due-input"
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(LangTabs, { children: (lang) => {
                const cap = lang.charAt(0).toUpperCase() + lang.slice(1);
                return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs(Label, { children: [
                      "Subject ",
                      lang === "en" ? "*" : "(optional)"
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Input,
                      {
                        required: lang === "en",
                        placeholder: langPlaceholder(lang, "subject"),
                        value: form[`subject${cap}`],
                        onChange: (e) => f(
                          `subject${cap}`,
                          e.target.value
                        ),
                        "data-ocid": `hw-subject-${lang}`
                      }
                    )
                  ] }),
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
                        value: form[`title${cap}`],
                        onChange: (e) => f(
                          `title${cap}`,
                          e.target.value
                        ),
                        "data-ocid": `hw-title-${lang}`
                      }
                    )
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { children: "Description" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Textarea,
                      {
                        rows: 2,
                        placeholder: langPlaceholder(lang, "description"),
                        value: form[`description${cap}`],
                        onChange: (e) => f(
                          `description${cap}`,
                          e.target.value
                        ),
                        "data-ocid": `hw-desc-${lang}`
                      }
                    )
                  ] })
                ] });
              } }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2 pt-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  Button,
                  {
                    type: "submit",
                    className: "bg-primary text-primary-foreground hover:bg-primary/90",
                    disabled: addHw.isPending || updateHw.isPending,
                    "data-ocid": "hw-save-btn",
                    children: [
                      editing ? "Update" : "Add",
                      " Homework"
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
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", "data-ocid": "homework-admin-list", children: filtered.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-muted-foreground text-sm text-center py-8", children: [
        "No homework items",
        filterClass !== "all" ? ` for ${filterClass}` : "",
        "."
      ] }) : filtered.map((item) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "flex items-start justify-between gap-4 bg-card border border-border rounded p-4 card-shadow",
          "data-ocid": `hw-row-${item.id}`,
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-0.5 flex-wrap", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-semibold text-accent bg-accent/10 rounded px-1.5 py-0.5", children: item.className }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground", children: item.subjectEn })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold text-foreground text-sm", children: item.titleEn }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground mt-0.5", children: [
                "Due:",
                " ",
                new Date(item.dueDate).toLocaleDateString("en-IN", {
                  day: "numeric",
                  month: "short",
                  year: "numeric"
                })
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-1 flex-shrink-0", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  size: "icon",
                  variant: "ghost",
                  onClick: () => openEdit(item),
                  "aria-label": "Edit",
                  "data-ocid": `edit-hw-${item.id}`,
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
                  "aria-label": "Delete",
                  "data-ocid": `delete-hw-${item.id}`,
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "w-4 h-4" })
                }
              )
            ] })
          ]
        },
        item.id.toString()
      )) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      AlertDialog,
      {
        open: deleteTarget !== null,
        onOpenChange: (open) => !open && setDeleteTarget(null),
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs(AlertDialogContent, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(AlertDialogHeader, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(AlertDialogTitle, { children: "Delete Homework Item?" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(AlertDialogDescription, { children: "This action cannot be undone." })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(AlertDialogFooter, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(AlertDialogCancel, { children: "Cancel" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              AlertDialogAction,
              {
                onClick: handleDelete,
                className: "bg-destructive text-destructive-foreground hover:bg-destructive/90",
                "data-ocid": "confirm-delete-hw",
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
  AdminHomework as default
};
