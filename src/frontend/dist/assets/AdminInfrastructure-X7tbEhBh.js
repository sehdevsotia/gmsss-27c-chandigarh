import { r as reactExports, j as jsxRuntimeExports, S as Skeleton } from "./index-KnhBsJW7.js";
import { A as AlertDialog, a as AlertDialogContent, b as AlertDialogHeader, c as AlertDialogTitle, d as AlertDialogDescription, e as AlertDialogFooter, f as AlertDialogCancel, g as AlertDialogAction } from "./alert-dialog-cWnd0yK_.js";
import { B as Button } from "./button-DGcz0U6E.js";
import { I as Input } from "./input-PceTRRkh.js";
import { L as Label } from "./label-BFrOGw4U.js";
import { S as Switch } from "./switch-CPWx9woU.js";
import { T as Textarea } from "./textarea-BaPjutVF.js";
import { u as ue } from "./index-C13oSouj.js";
import { A as AdminLayout } from "./AdminLayout-D8EdCUkG.js";
import { P as ProtectedRoute } from "./ProtectedRoute-Dg0SAADh.js";
import { l as useFacilities, a2 as useAddFacility, a3 as useUpdateFacility, a4 as useDeleteFacility, m as useSafetyPledge, n as useSafetyDocuments, a5 as useUpdateSafetyPledge, a6 as useUpdateSafetyDoc } from "./useBackend-DAxSqeDc.js";
import { c as convertGoogleDriveUrl } from "./driveUtils-ZA6i_EB4.js";
import { F as FlaskConical } from "./flask-conical-BzgDeSaD.js";
import { S as ShieldCheck } from "./shield-check-BkZo2ANb.js";
import { P as Plus } from "./plus-CzMKcTCi.js";
import { P as Pencil } from "./pencil-DVaDBYfo.js";
import { T as Trash2 } from "./trash-2-BA3HAAn-.js";
import { S as Save } from "./save-D8EWUH8m.js";
import { B as Building2 } from "./building-2-CvN8pQHz.js";
import "./index-DEROsjMS.js";
import "./index-BzM1XxH1.js";
import "./Combination-zYl-aTOk.js";
import "./index-CblCY63I.js";
import "./index-CaNDOleb.js";
import "./authStore-B2vkxk9u.js";
import "./shield-C42GcRwv.js";
import "./users-round-BoLox22d.js";
import "./school-CaoSFwYZ.js";
import "./newspaper-BDAFzHZh.js";
import "./calendar-days-DNAE0or_.js";
import "./book-open-ByzdfoYW.js";
import "./star-7Ks2CAM2.js";
import "./file-text-BcKJIG_f.js";
import "./library-ddib6cU9.js";
import "./folder-open-BV_Qx-nY.js";
import "./graduation-cap-CgX-bNv6.js";
const emptyFacilityForm = () => ({
  title: "",
  description: "",
  category: "",
  photo1Url: "",
  photo2Url: "",
  order: BigInt(0)
});
function LabsTab() {
  const { data: facilities, isLoading } = useFacilities();
  const add = useAddFacility();
  const update = useUpdateFacility();
  const del = useDeleteFacility();
  const [showForm, setShowForm] = reactExports.useState(false);
  const [editing, setEditing] = reactExports.useState(null);
  const [form, setForm] = reactExports.useState(emptyFacilityForm());
  const [deleteTarget, setDeleteTarget] = reactExports.useState(null);
  function openAdd() {
    setEditing(null);
    setForm(emptyFacilityForm());
    setShowForm(true);
  }
  function openEdit(f) {
    setEditing(f);
    setForm({
      title: f.title,
      description: f.description,
      category: f.category,
      photo1Url: f.photo1Url,
      photo2Url: f.photo2Url,
      order: f.order
    });
    setShowForm(true);
  }
  async function handleSubmit(e) {
    e.preventDefault();
    try {
      const converted = {
        ...form,
        photo1Url: convertGoogleDriveUrl(form.photo1Url, "image"),
        photo2Url: convertGoogleDriveUrl(form.photo2Url, "image")
      };
      if (editing) {
        await update.mutateAsync({ id: editing.id, ...converted });
        ue.success("Facility updated.");
      } else {
        await add.mutateAsync(converted);
        ue.success("Facility added.");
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
      ue.success("Facility deleted.");
    } catch {
      ue.error("Delete failed.");
    }
    setDeleteTarget(null);
  }
  const sorted = [...facilities ?? []].sort(
    (a, b) => Number(a.order) - Number(b.order)
  );
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex justify-end mb-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
      Button,
      {
        onClick: openAdd,
        className: "bg-primary text-primary-foreground hover:bg-primary/90",
        "data-ocid": "add-facility-btn",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "w-4 h-4 mr-2" }),
          " Add Facility"
        ]
      }
    ) }),
    showForm && /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "bg-card border rounded p-5 mb-6 card-shadow",
        "data-ocid": "facility-form",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("h3", { className: "font-display font-bold text-primary text-base mb-4", children: [
            editing ? "Edit" : "Add",
            " Facility / Lab / Workshop"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleSubmit, className: "space-y-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid sm:grid-cols-2 gap-4", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "fac-title", children: "Title *" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Input,
                  {
                    id: "fac-title",
                    required: true,
                    value: form.title,
                    onChange: (e) => setForm({ ...form, title: e.target.value }),
                    placeholder: "e.g. Physics Lab",
                    "data-ocid": "fac-title-input"
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "fac-cat", children: "Category" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Input,
                  {
                    id: "fac-cat",
                    value: form.category,
                    onChange: (e) => setForm({ ...form, category: e.target.value }),
                    placeholder: "e.g. Science / Vocational",
                    "data-ocid": "fac-cat-input"
                  }
                )
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "fac-desc", children: "Description" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Textarea,
                {
                  id: "fac-desc",
                  rows: 3,
                  value: form.description,
                  onChange: (e) => setForm({ ...form, description: e.target.value }),
                  placeholder: "Brief description of the facility...",
                  "data-ocid": "fac-desc-input"
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid sm:grid-cols-2 gap-4", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "fac-p1", children: "Photo 1 URL" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Input,
                  {
                    id: "fac-p1",
                    value: form.photo1Url,
                    onChange: (e) => setForm({ ...form, photo1Url: e.target.value }),
                    placeholder: "https://...",
                    "data-ocid": "fac-p1-input"
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "fac-p2", children: "Photo 2 URL" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Input,
                  {
                    id: "fac-p2",
                    value: form.photo2Url,
                    onChange: (e) => setForm({ ...form, photo2Url: e.target.value }),
                    placeholder: "https://...",
                    "data-ocid": "fac-p2-input"
                  }
                )
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5 max-w-xs", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "fac-order", children: "Display Order" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Input,
                {
                  id: "fac-order",
                  type: "number",
                  min: "0",
                  value: Number(form.order),
                  onChange: (e) => setForm({ ...form, order: BigInt(e.target.value || "0") }),
                  "data-ocid": "fac-order-input"
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2 pt-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Button,
                {
                  type: "submit",
                  disabled: add.isPending || update.isPending,
                  className: "bg-primary text-primary-foreground hover:bg-primary/90",
                  "data-ocid": "fac-save-btn",
                  children: [
                    editing ? "Update" : "Add",
                    " Facility"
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
    isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", children: [1, 2, 3].map((k) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-16 w-full" }, k)) }) : sorted.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm text-center py-10", children: 'No facilities yet. Click "Add Facility" to get started.' }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", "data-ocid": "facilities-admin-list", children: sorted.map((fac) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "flex items-center justify-between gap-4 bg-card border rounded p-4 card-shadow",
        "data-ocid": `fac-row-${fac.id}`,
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 min-w-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(FlaskConical, { className: "w-5 h-5 text-primary flex-shrink-0" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold text-sm text-foreground truncate", children: fac.title }),
              fac.category && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: fac.category })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-1 flex-shrink-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                size: "icon",
                variant: "ghost",
                onClick: () => openEdit(fac),
                "aria-label": "Edit facility",
                "data-ocid": `edit-fac-${fac.id}`,
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(Pencil, { className: "w-4 h-4" })
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                size: "icon",
                variant: "ghost",
                className: "text-destructive hover:text-destructive",
                onClick: () => setDeleteTarget(fac.id),
                "aria-label": "Delete facility",
                "data-ocid": `delete-fac-${fac.id}`,
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "w-4 h-4" })
              }
            )
          ] })
        ]
      },
      fac.id.toString()
    )) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      AlertDialog,
      {
        open: deleteTarget !== null,
        onOpenChange: (open) => !open && setDeleteTarget(null),
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs(AlertDialogContent, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(AlertDialogHeader, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(AlertDialogTitle, { children: "Delete Facility?" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(AlertDialogDescription, { children: "This action cannot be undone." })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(AlertDialogFooter, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(AlertDialogCancel, { children: "Cancel" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              AlertDialogAction,
              {
                onClick: handleDelete,
                className: "bg-destructive text-destructive-foreground hover:bg-destructive/90",
                "data-ocid": "confirm-delete-facility",
                children: "Delete"
              }
            )
          ] })
        ] })
      }
    )
  ] });
}
function SafetyDocRow({ doc }) {
  const update = useUpdateSafetyDoc();
  const [pdfUrl, setPdfUrl] = reactExports.useState(doc.url);
  const [enabled, setEnabled] = reactExports.useState(doc.enabled);
  async function handleSave() {
    try {
      await update.mutateAsync({
        id: doc.id,
        titleEn: doc.titleEn,
        titleHi: doc.titleHi,
        titlePa: doc.titlePa,
        url: convertGoogleDriveUrl(pdfUrl, "pdf"),
        enabled,
        order: doc.order,
        year: doc.year ?? ""
      });
      ue.success(`"${doc.titleEn}" saved.`);
    } catch {
      ue.error("Save failed.");
    }
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "bg-card border rounded p-5 card-shadow space-y-4",
      "data-ocid": `safety-doc-row-${doc.id}`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h4", { className: "font-semibold text-foreground text-sm", children: doc.titleEn }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Switch,
              {
                id: `doc-enabled-${doc.id}`,
                checked: enabled,
                onCheckedChange: setEnabled,
                "data-ocid": `doc-enabled-toggle-${doc.id}`
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Label,
              {
                htmlFor: `doc-enabled-${doc.id}`,
                className: "text-xs cursor-pointer",
                children: enabled ? "Visible" : "Hidden"
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: `doc-url-${doc.id}`, children: "PDF URL" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              id: `doc-url-${doc.id}`,
              value: pdfUrl,
              onChange: (e) => setPdfUrl(e.target.value),
              placeholder: "Paste a URL to the PDF file...",
              "data-ocid": `doc-url-input-${doc.id}`
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Paste a URL to the PDF file, or use object storage to upload and get a URL." })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Button,
          {
            size: "sm",
            onClick: handleSave,
            disabled: update.isPending,
            className: "bg-primary text-primary-foreground hover:bg-primary/90",
            "data-ocid": `save-doc-${doc.id}`,
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Save, { className: "w-3.5 h-3.5 mr-1.5" }),
              " Save"
            ]
          }
        )
      ]
    }
  );
}
function SafetyTab() {
  const { data: pledge, isLoading: pledgeLoading } = useSafetyPledge();
  const { data: docs, isLoading: docsLoading } = useSafetyDocuments();
  const updatePledge = useUpdateSafetyPledge();
  const [pledgeText, setPledgeText] = reactExports.useState("");
  const [pledgeEnabled, setPledgeEnabled] = reactExports.useState(false);
  reactExports.useEffect(() => {
    if (pledge) {
      setPledgeText(pledge.text);
      setPledgeEnabled(pledge.enabled);
    }
  }, [pledge]);
  async function handleSavePledge() {
    try {
      await updatePledge.mutateAsync({
        text: pledgeText,
        enabled: pledgeEnabled
      });
      ue.success("Safety pledge saved.");
    } catch {
      ue.error("Save failed.");
    }
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-8 max-w-2xl", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("h3", { className: "font-display font-bold text-primary text-base mb-4 flex items-center gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(ShieldCheck, { className: "w-5 h-5 text-accent" }),
        "Safety Pledge"
      ] }),
      pledgeLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-40 w-full" }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "pledge-text", children: "Pledge Text" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Textarea,
            {
              id: "pledge-text",
              rows: 6,
              value: pledgeText,
              onChange: (e) => setPledgeText(e.target.value),
              placeholder: "Enter the school safety pledge text...",
              "data-ocid": "pledge-text-input"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Switch,
            {
              id: "pledge-enabled",
              checked: pledgeEnabled,
              onCheckedChange: setPledgeEnabled,
              "data-ocid": "pledge-enabled-toggle"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "pledge-enabled", className: "cursor-pointer", children: pledgeEnabled ? "Visible on public page" : "Hidden from public" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Button,
          {
            onClick: handleSavePledge,
            disabled: updatePledge.isPending,
            className: "bg-primary text-primary-foreground hover:bg-primary/90",
            "data-ocid": "save-pledge-btn",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Save, { className: "w-4 h-4 mr-2" }),
              " Save Pledge"
            ]
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("h3", { className: "font-display font-bold text-primary text-base mb-4 flex items-center gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Building2, { className: "w-5 h-5 text-accent" }),
        "Safety Documents (PDFs)"
      ] }),
      docsLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-4", children: [1, 2, 3].map((k) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-36 w-full" }, k)) }) : (docs ?? []).length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm", children: "No documents found." }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-4", "data-ocid": "safety-docs-admin-list", children: (docs ?? []).map((doc) => /* @__PURE__ */ jsxRuntimeExports.jsx(SafetyDocRow, { doc }, doc.id.toString())) })
    ] })
  ] });
}
function AdminInfrastructure() {
  const [activeTab, setActiveTab] = reactExports.useState("labs");
  const tabs = [
    { key: "labs", label: "Labs & Workshops", icon: FlaskConical },
    { key: "safety", label: "School Safety", icon: ShieldCheck }
  ];
  return /* @__PURE__ */ jsxRuntimeExports.jsx(ProtectedRoute, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(AdminLayout, { title: "Infrastructure & Safety", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-1 border-b border-border mb-6 -mt-2", children: tabs.map(({ key, label, icon: Icon }) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "button",
      {
        type: "button",
        onClick: () => setActiveTab(key),
        className: `flex items-center gap-1.5 px-4 py-2.5 text-sm font-medium border-b-2 transition-colors duration-200 ${activeTab === key ? "border-accent text-primary" : "border-transparent text-muted-foreground hover:text-primary"}`,
        "data-ocid": `admin-infra-tab-${key}`,
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "w-4 h-4" }),
          label
        ]
      },
      key
    )) }),
    activeTab === "labs" && /* @__PURE__ */ jsxRuntimeExports.jsx(LabsTab, {}),
    activeTab === "safety" && /* @__PURE__ */ jsxRuntimeExports.jsx(SafetyTab, {})
  ] }) });
}
export {
  AdminInfrastructure as default
};
