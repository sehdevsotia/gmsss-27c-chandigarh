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
import { b as useEvents, H as useAddEvent, I as useUpdateEvent, J as useDeleteEvent } from "./useBackend-DAxSqeDc.js";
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
const emptyForm = () => ({
  titleEn: "",
  titleHi: "",
  titlePa: "",
  descriptionEn: "",
  descriptionHi: "",
  descriptionPa: "",
  date: (/* @__PURE__ */ new Date()).toISOString().split("T")[0],
  status: "upcoming",
  imageUrl: void 0
});
function AdminEvents() {
  const { data: events } = useEvents();
  const addEvent = useAddEvent();
  const updateEvent = useUpdateEvent();
  const deleteEvent = useDeleteEvent();
  const [editing, setEditing] = reactExports.useState(null);
  const [form, setForm] = reactExports.useState(emptyForm());
  const [showForm, setShowForm] = reactExports.useState(false);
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
      titleEn: item.titleEn,
      titleHi: item.titleHi,
      titlePa: item.titlePa,
      descriptionEn: item.descriptionEn,
      descriptionHi: item.descriptionHi,
      descriptionPa: item.descriptionPa,
      date: item.date,
      status: item.status,
      imageUrl: item.imageUrl
    });
    setShowForm(true);
  }
  async function handleSubmit(e) {
    e.preventDefault();
    const payload = {
      id: (editing == null ? void 0 : editing.id) ?? BigInt(0),
      titleEn: form.titleEn,
      titleHi: form.titleHi,
      titlePa: form.titlePa,
      descriptionEn: form.descriptionEn,
      descriptionHi: form.descriptionHi,
      descriptionPa: form.descriptionPa,
      date: form.date,
      status: form.status,
      imageUrl: form.imageUrl
    };
    try {
      if (editing) {
        await updateEvent.mutateAsync(payload);
        ue.success("Event updated.");
      } else {
        await addEvent.mutateAsync(payload);
        ue.success("Event added.");
      }
      setShowForm(false);
    } catch {
      ue.error("Failed to save.");
    }
  }
  async function handleDelete() {
    if (deleteTarget === null) return;
    try {
      await deleteEvent.mutateAsync(deleteTarget);
      ue.success("Event deleted.");
    } catch {
      ue.error("Delete failed.");
    }
    setDeleteTarget(null);
  }
  const sorted = [...events ?? []].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(ProtectedRoute, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(AdminLayout, { title: "Events", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex justify-end mb-6", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Button,
        {
          onClick: openAdd,
          className: "bg-primary text-primary-foreground hover:bg-primary/90",
          "data-ocid": "add-event-btn",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "w-4 h-4 mr-2" }),
            " Add Event"
          ]
        }
      ) }),
      showForm && /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "bg-card border border-border rounded p-6 mb-6 card-shadow",
          "data-ocid": "event-form",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("h3", { className: "font-display font-bold text-primary text-lg mb-4", children: [
              editing ? "Edit" : "Add",
              " Event"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleSubmit, className: "space-y-4", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid sm:grid-cols-2 gap-4", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "ev-date", children: "Date *" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Input,
                    {
                      id: "ev-date",
                      type: "date",
                      required: true,
                      value: form.date,
                      onChange: (e) => f("date", e.target.value),
                      "data-ocid": "event-date-input"
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "ev-status", children: "Status" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    Select,
                    {
                      value: form.status,
                      onValueChange: (v) => f("status", v),
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          SelectTrigger,
                          {
                            id: "ev-status",
                            "data-ocid": "event-status-select",
                            children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, {})
                          }
                        ),
                        /* @__PURE__ */ jsxRuntimeExports.jsxs(SelectContent, { children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "upcoming", children: "Upcoming" }),
                          /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "completed", children: "Completed" }),
                          /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "cancelled", children: "Cancelled" })
                        ] })
                      ]
                    }
                  )
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(LangTabs, { children: (lang) => {
                const cap = lang.charAt(0).toUpperCase() + lang.slice(1);
                return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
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
                        "data-ocid": `event-title-${lang}`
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
                        value: form[`description${cap}`],
                        onChange: (e) => f(
                          `description${cap}`,
                          e.target.value
                        ),
                        "data-ocid": `event-desc-${lang}`
                      }
                    )
                  ] })
                ] });
              } }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "ev-img", children: "Image URL (optional)" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Input,
                  {
                    id: "ev-img",
                    type: "url",
                    value: form.imageUrl ?? "",
                    onChange: (e) => f("imageUrl", e.target.value || void 0),
                    "data-ocid": "event-img-input"
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2 pt-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  Button,
                  {
                    type: "submit",
                    className: "bg-primary text-primary-foreground hover:bg-primary/90",
                    disabled: addEvent.isPending || updateEvent.isPending,
                    "data-ocid": "event-save-btn",
                    children: [
                      editing ? "Update" : "Add",
                      " Event"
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
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", "data-ocid": "events-admin-list", children: sorted.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm text-center py-8", children: "No events yet." }) : sorted.map((item) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "flex items-start justify-between gap-4 bg-card border border-border rounded p-4 card-shadow",
          "data-ocid": `event-row-${item.id}`,
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold text-foreground text-sm", children: item.titleEn }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground mt-0.5", children: [
                item.date,
                " · ",
                item.status
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-1 flex-shrink-0", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  size: "icon",
                  variant: "ghost",
                  onClick: () => openEdit(item),
                  "aria-label": "Edit event",
                  "data-ocid": `edit-event-${item.id}`,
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
                  "aria-label": "Delete event",
                  "data-ocid": `delete-event-${item.id}`,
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
            /* @__PURE__ */ jsxRuntimeExports.jsx(AlertDialogTitle, { children: "Delete Event?" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(AlertDialogDescription, { children: "This action cannot be undone." })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(AlertDialogFooter, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(AlertDialogCancel, { children: "Cancel" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              AlertDialogAction,
              {
                onClick: handleDelete,
                className: "bg-destructive text-destructive-foreground hover:bg-destructive/90",
                "data-ocid": "confirm-delete-event",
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
  AdminEvents as default
};
