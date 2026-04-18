import { r as reactExports, j as jsxRuntimeExports } from "./index-KnhBsJW7.js";
import { A as AlertDialog, a as AlertDialogContent, b as AlertDialogHeader, c as AlertDialogTitle, d as AlertDialogDescription, e as AlertDialogFooter, f as AlertDialogCancel, g as AlertDialogAction } from "./alert-dialog-cWnd0yK_.js";
import { B as Button } from "./button-DGcz0U6E.js";
import { I as Input } from "./input-PceTRRkh.js";
import { L as Label } from "./label-BFrOGw4U.js";
import { u as ue } from "./index-C13oSouj.js";
import { A as AdminLayout } from "./AdminLayout-D8EdCUkG.js";
import { P as ProtectedRoute } from "./ProtectedRoute-Dg0SAADh.js";
import { L as LangTabs, l as langPlaceholder } from "./LangTabs-DvHMqiBO.js";
import { j as useStaff, T as useAddStaff, V as useUpdateStaff, W as useDeleteStaff, U as Users } from "./useBackend-DAxSqeDc.js";
import { c as convertGoogleDriveUrl } from "./driveUtils-ZA6i_EB4.js";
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
  nameEn: "",
  nameHi: "",
  namePa: "",
  designationEn: "",
  designationHi: "",
  designationPa: "",
  subjectEn: "",
  subjectHi: "",
  subjectPa: "",
  photoUrl: "",
  order: BigInt(0)
});
function AdminStaff() {
  const { data: staff } = useStaff();
  const addStaff = useAddStaff();
  const updateStaff = useUpdateStaff();
  const deleteStaff = useDeleteStaff();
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
  function openEdit(m) {
    setEditing(m);
    setForm({
      nameEn: m.nameEn,
      nameHi: m.nameHi,
      namePa: m.namePa,
      designationEn: m.designationEn,
      designationHi: m.designationHi,
      designationPa: m.designationPa,
      subjectEn: m.subjectEn,
      subjectHi: m.subjectHi,
      subjectPa: m.subjectPa,
      photoUrl: m.photoUrl,
      order: m.order
    });
    setShowForm(true);
  }
  async function handleSubmit(e) {
    e.preventDefault();
    const payload = {
      id: (editing == null ? void 0 : editing.id) ?? BigInt(0),
      ...form,
      photoUrl: convertGoogleDriveUrl(form.photoUrl, "image")
    };
    try {
      if (editing) {
        await updateStaff.mutateAsync(payload);
        ue.success("Staff member updated.");
      } else {
        await addStaff.mutateAsync(payload);
        ue.success("Staff member added.");
      }
      setShowForm(false);
    } catch {
      ue.error("Failed to save.");
    }
  }
  async function handleDelete() {
    if (deleteTarget === null) return;
    try {
      await deleteStaff.mutateAsync(deleteTarget);
      ue.success("Staff member deleted.");
    } catch {
      ue.error("Delete failed.");
    }
    setDeleteTarget(null);
  }
  const sorted = [...staff ?? []].sort((a, b) => Number(a.order - b.order));
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(ProtectedRoute, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(AdminLayout, { title: "Staff Directory", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex justify-end mb-6", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Button,
        {
          onClick: openAdd,
          className: "bg-primary text-primary-foreground hover:bg-primary/90",
          "data-ocid": "add-staff-btn",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "w-4 h-4 mr-2" }),
            " Add Staff Member"
          ]
        }
      ) }),
      showForm && /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "bg-card border border-border rounded p-6 mb-6 card-shadow",
          "data-ocid": "staff-form",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("h3", { className: "font-display font-bold text-primary text-lg mb-4", children: [
              editing ? "Edit" : "Add",
              " Staff Member"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleSubmit, className: "space-y-4", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid sm:grid-cols-2 gap-4", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "sf-photo", children: "Photo URL" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Input,
                    {
                      id: "sf-photo",
                      type: "url",
                      value: form.photoUrl,
                      onChange: (e) => f("photoUrl", e.target.value),
                      "data-ocid": "staff-photo-input"
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "sf-order", children: "Display Order" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Input,
                    {
                      id: "sf-order",
                      type: "number",
                      min: "0",
                      value: Number(form.order),
                      onChange: (e) => f("order", BigInt(e.target.value || "0")),
                      "data-ocid": "staff-order-input"
                    }
                  )
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(LangTabs, { children: (lang) => {
                const cap = lang.charAt(0).toUpperCase() + lang.slice(1);
                return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs(Label, { children: [
                      "Full Name ",
                      lang === "en" ? "*" : "(optional)"
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Input,
                      {
                        required: lang === "en",
                        placeholder: langPlaceholder(lang, "full name"),
                        value: form[`name${cap}`],
                        onChange: (e) => f(
                          `name${cap}`,
                          e.target.value
                        ),
                        "data-ocid": `staff-name-${lang}`
                      }
                    )
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs(Label, { children: [
                      "Designation ",
                      lang === "en" ? "*" : "(optional)"
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Input,
                      {
                        required: lang === "en",
                        placeholder: langPlaceholder(lang, "designation"),
                        value: form[`designation${cap}`],
                        onChange: (e) => f(
                          `designation${cap}`,
                          e.target.value
                        ),
                        "data-ocid": `staff-desig-${lang}`
                      }
                    )
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { children: "Subject" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Input,
                      {
                        placeholder: langPlaceholder(lang, "subject"),
                        value: form[`subject${cap}`],
                        onChange: (e) => f(
                          `subject${cap}`,
                          e.target.value
                        ),
                        "data-ocid": `staff-subject-${lang}`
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
                    disabled: addStaff.isPending || updateStaff.isPending,
                    "data-ocid": "staff-save-btn",
                    children: [
                      editing ? "Update" : "Add",
                      " Member"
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
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", "data-ocid": "staff-admin-list", children: sorted.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm text-center py-8", children: "No staff members yet." }) : sorted.map((m) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "flex items-center gap-4 bg-card border border-border rounded p-4 card-shadow",
          "data-ocid": `staff-row-${m.id}`,
          children: [
            m.photoUrl ? /* @__PURE__ */ jsxRuntimeExports.jsx(
              "img",
              {
                src: m.photoUrl,
                alt: m.nameEn,
                className: "w-12 h-12 rounded-full object-cover border border-border flex-shrink-0"
              }
            ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Users, { className: "w-5 h-5 text-primary/40" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0 flex-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold text-foreground text-sm", children: m.nameEn }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
                m.designationEn,
                m.subjectEn ? ` · ${m.subjectEn}` : ""
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-1 flex-shrink-0", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  size: "icon",
                  variant: "ghost",
                  onClick: () => openEdit(m),
                  "aria-label": "Edit",
                  "data-ocid": `edit-staff-${m.id}`,
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(Pencil, { className: "w-4 h-4" })
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  size: "icon",
                  variant: "ghost",
                  className: "text-destructive hover:text-destructive",
                  onClick: () => setDeleteTarget(m.id),
                  "aria-label": "Delete",
                  "data-ocid": `delete-staff-${m.id}`,
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "w-4 h-4" })
                }
              )
            ] })
          ]
        },
        m.id.toString()
      )) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      AlertDialog,
      {
        open: deleteTarget !== null,
        onOpenChange: (open) => !open && setDeleteTarget(null),
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs(AlertDialogContent, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(AlertDialogHeader, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(AlertDialogTitle, { children: "Delete Staff Member?" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(AlertDialogDescription, { children: "This action cannot be undone." })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(AlertDialogFooter, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(AlertDialogCancel, { children: "Cancel" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              AlertDialogAction,
              {
                onClick: handleDelete,
                className: "bg-destructive text-destructive-foreground hover:bg-destructive/90",
                "data-ocid": "confirm-delete-staff",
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
  AdminStaff as default
};
