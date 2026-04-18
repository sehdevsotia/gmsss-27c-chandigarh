import { r as reactExports, j as jsxRuntimeExports } from "./index-KnhBsJW7.js";
import { A as AlertDialog, a as AlertDialogContent, b as AlertDialogHeader, c as AlertDialogTitle, d as AlertDialogDescription, e as AlertDialogFooter, f as AlertDialogCancel, g as AlertDialogAction } from "./alert-dialog-cWnd0yK_.js";
import { B as Button } from "./button-DGcz0U6E.js";
import { I as Input } from "./input-PceTRRkh.js";
import { L as Label } from "./label-BFrOGw4U.js";
import { T as Textarea } from "./textarea-BaPjutVF.js";
import { u as ue } from "./index-C13oSouj.js";
import { A as AdminLayout } from "./AdminLayout-D8EdCUkG.js";
import { P as ProtectedRoute } from "./ProtectedRoute-Dg0SAADh.js";
import { k as useCbseLinks, Y as useAddCbseLink, Z as useUpdateCbseLink, _ as useDeleteCbseLink } from "./useBackend-DAxSqeDc.js";
import { P as Plus } from "./plus-CzMKcTCi.js";
import { P as Pencil } from "./pencil-DVaDBYfo.js";
import { T as Trash2 } from "./trash-2-BA3HAAn-.js";
import "./index-DEROsjMS.js";
import "./index-BzM1XxH1.js";
import "./Combination-zYl-aTOk.js";
import "./index-CblCY63I.js";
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
  title: "",
  url: "",
  description: "",
  order: BigInt(0)
});
function AdminCbseLinks() {
  const { data: links } = useCbseLinks();
  const add = useAddCbseLink();
  const update = useUpdateCbseLink();
  const del = useDeleteCbseLink();
  const [editing, setEditing] = reactExports.useState(null);
  const [form, setForm] = reactExports.useState(emptyForm());
  const [showForm, setShowForm] = reactExports.useState(false);
  const [deleteTarget, setDeleteTarget] = reactExports.useState(null);
  function openAdd() {
    setEditing(null);
    setForm(emptyForm());
    setShowForm(true);
  }
  function openEdit(l) {
    setEditing(l);
    setForm({
      title: l.title,
      url: l.url,
      description: l.description,
      order: l.order
    });
    setShowForm(true);
  }
  async function handleSubmit(e) {
    e.preventDefault();
    try {
      if (editing) {
        await update.mutateAsync({ ...editing, ...form });
        ue.success("Link updated.");
      } else {
        await add.mutateAsync({ ...form, id: BigInt(0) });
        ue.success("Link added.");
      }
      setShowForm(false);
    } catch {
      ue.error("Failed to save.");
    }
  }
  async function handleDelete() {
    if (deleteTarget === null) return;
    try {
      await del.mutateAsync(deleteTarget);
      ue.success("Link deleted.");
    } catch {
      ue.error("Delete failed.");
    }
    setDeleteTarget(null);
  }
  const sorted = [...links ?? []].sort((a, b) => Number(a.order - b.order));
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(ProtectedRoute, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(AdminLayout, { title: "CBSE Links", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex justify-end mb-6", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Button,
        {
          onClick: openAdd,
          className: "bg-primary text-primary-foreground hover:bg-primary/90",
          "data-ocid": "add-cbse-btn",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "w-4 h-4 mr-2" }),
            " Add Link"
          ]
        }
      ) }),
      showForm && /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "bg-card border border-border rounded p-6 mb-6 card-shadow",
          "data-ocid": "cbse-form",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("h3", { className: "font-display font-bold text-primary text-lg mb-4", children: [
              editing ? "Edit" : "Add",
              " CBSE Link"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleSubmit, className: "space-y-4", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid sm:grid-cols-2 gap-4", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "cbse-title", children: "Title *" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Input,
                    {
                      id: "cbse-title",
                      required: true,
                      value: form.title,
                      onChange: (e) => setForm({ ...form, title: e.target.value }),
                      "data-ocid": "cbse-title-input"
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "cbse-order", children: "Display Order" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Input,
                    {
                      id: "cbse-order",
                      type: "number",
                      min: "0",
                      value: Number(form.order),
                      onChange: (e) => setForm({ ...form, order: BigInt(e.target.value || "0") }),
                      "data-ocid": "cbse-order-input"
                    }
                  )
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "cbse-url", children: "URL *" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Input,
                  {
                    id: "cbse-url",
                    required: true,
                    type: "url",
                    value: form.url,
                    onChange: (e) => setForm({ ...form, url: e.target.value }),
                    placeholder: "https://...",
                    "data-ocid": "cbse-url-input"
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "cbse-desc", children: "Description" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Textarea,
                  {
                    id: "cbse-desc",
                    rows: 2,
                    value: form.description,
                    onChange: (e) => setForm({ ...form, description: e.target.value }),
                    "data-ocid": "cbse-desc-input"
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2 pt-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  Button,
                  {
                    type: "submit",
                    className: "bg-primary text-primary-foreground hover:bg-primary/90",
                    disabled: add.isPending || update.isPending,
                    "data-ocid": "cbse-save-btn",
                    children: [
                      editing ? "Update" : "Add",
                      " Link"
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
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", "data-ocid": "cbse-admin-list", children: sorted.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm text-center py-8", children: "No CBSE links yet." }) : sorted.map((link) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "flex items-start justify-between gap-4 bg-card border border-border rounded p-4 card-shadow",
          "data-ocid": `cbse-row-${link.id}`,
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold text-foreground text-sm", children: link.title }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "a",
                {
                  href: link.url,
                  target: "_blank",
                  rel: "noopener noreferrer",
                  className: "text-xs text-primary hover:text-accent transition-colors truncate block max-w-sm",
                  children: link.url
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-1 flex-shrink-0", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  size: "icon",
                  variant: "ghost",
                  onClick: () => openEdit(link),
                  "aria-label": "Edit CBSE link",
                  "data-ocid": `edit-cbse-${link.id}`,
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(Pencil, { className: "w-4 h-4" })
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  size: "icon",
                  variant: "ghost",
                  className: "text-destructive hover:text-destructive",
                  onClick: () => setDeleteTarget(link.id),
                  "aria-label": "Delete CBSE link",
                  "data-ocid": `delete-cbse-${link.id}`,
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "w-4 h-4" })
                }
              )
            ] })
          ]
        },
        link.id.toString()
      )) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      AlertDialog,
      {
        open: deleteTarget !== null,
        onOpenChange: (open) => !open && setDeleteTarget(null),
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs(AlertDialogContent, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(AlertDialogHeader, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(AlertDialogTitle, { children: "Delete CBSE Link?" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(AlertDialogDescription, { children: "This action cannot be undone." })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(AlertDialogFooter, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(AlertDialogCancel, { children: "Cancel" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              AlertDialogAction,
              {
                onClick: handleDelete,
                className: "bg-destructive text-destructive-foreground hover:bg-destructive/90",
                "data-ocid": "confirm-delete-cbse",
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
  AdminCbseLinks as default
};
