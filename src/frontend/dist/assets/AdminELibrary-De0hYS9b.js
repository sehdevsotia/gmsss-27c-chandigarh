import { r as reactExports, j as jsxRuntimeExports, S as Skeleton } from "./index-KnhBsJW7.js";
import { B as Button } from "./button-DGcz0U6E.js";
import { I as Input } from "./input-PceTRRkh.js";
import { L as Label } from "./label-BFrOGw4U.js";
import { S as Switch } from "./switch-CPWx9woU.js";
import { T as Textarea } from "./textarea-BaPjutVF.js";
import { u as ue } from "./index-C13oSouj.js";
import { A as AdminLayout } from "./AdminLayout-D8EdCUkG.js";
import { P as ProtectedRoute } from "./ProtectedRoute-Dg0SAADh.js";
import { am as useELibraryResources, w as useELibraryPortal, an as useUpdateELibraryPortal, ao as useAddELibraryResource, ap as useUpdateELibraryResource, aq as useDeleteELibraryResource } from "./useBackend-DAxSqeDc.js";
import { c as convertGoogleDriveUrl } from "./driveUtils-ZA6i_EB4.js";
import { G as Globe } from "./globe-DQeY0x-0.js";
import { L as Library } from "./library-ddib6cU9.js";
import { P as Plus } from "./plus-CzMKcTCi.js";
import { S as Save } from "./save-D8EWUH8m.js";
import { X } from "./x-BFiRA8Rf.js";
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
import "./file-text-BcKJIG_f.js";
import "./shield-check-BkZo2ANb.js";
import "./folder-open-BV_Qx-nY.js";
import "./graduation-cap-CgX-bNv6.js";
const emptyForm = { nameEn: "", url: "", descriptionEn: "" };
function PortalSection() {
  const { data: portal, isLoading } = useELibraryPortal();
  const updatePortal = useUpdateELibraryPortal();
  const [name, setName] = reactExports.useState("");
  const [url, setUrl] = reactExports.useState("");
  const [dirty, setDirty] = reactExports.useState(false);
  reactExports.useEffect(() => {
    if (portal) {
      setName(portal.name ?? "");
      setUrl(portal.url ?? "");
      setDirty(false);
    }
  }, [portal]);
  async function handleSave(e) {
    e.preventDefault();
    if (!name.trim() || !url.trim()) {
      ue.error("Both name and URL are required.");
      return;
    }
    try {
      const convertedUrl = convertGoogleDriveUrl(url.trim(), "auto");
      await updatePortal.mutateAsync({ name: name.trim(), url: convertedUrl });
      ue.success("Portal link updated.");
      setDirty(false);
    } catch {
      ue.error("Failed to update portal link.");
    }
  }
  if (isLoading) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-32" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-10 w-full" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-10 w-full" })
    ] });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleSave, className: "space-y-4", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "Set the school's official E-Library portal link. This appears as a prominent button on the public E-Library page." }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "portal-name", className: "text-sm font-medium", children: "Portal Name" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Input,
          {
            id: "portal-name",
            placeholder: "e.g. NCERT EPATHSHALA",
            value: name,
            onChange: (e) => {
              setName(e.target.value);
              setDirty(true);
            },
            "data-ocid": "portal-name-input"
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "portal-url", className: "text-sm font-medium", children: "Portal URL" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Input,
          {
            id: "portal-url",
            placeholder: "https://...",
            value: url,
            onChange: (e) => {
              setUrl(e.target.value);
              setDirty(true);
            },
            "data-ocid": "portal-url-input"
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      Button,
      {
        type: "submit",
        disabled: updatePortal.isPending || !dirty,
        style: { background: "#1a3a6b", color: "#c9a84c" },
        "data-ocid": "portal-save-btn",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Save, { className: "w-4 h-4 mr-2" }),
          updatePortal.isPending ? "Saving…" : "Save Portal Link"
        ]
      }
    )
  ] });
}
function ResourceRow({ resource }) {
  const update = useUpdateELibraryResource();
  const del = useDeleteELibraryResource();
  const [editing, setEditing] = reactExports.useState(false);
  const [form, setForm] = reactExports.useState({
    nameEn: resource.nameEn,
    url: resource.url,
    descriptionEn: resource.descriptionEn
  });
  const [enabled, setEnabled] = reactExports.useState(resource.enabled);
  async function handleSave() {
    if (!form.nameEn.trim() || !form.url.trim()) {
      ue.error("Name and URL are required.");
      return;
    }
    try {
      await update.mutateAsync({
        id: resource.id,
        nameEn: form.nameEn.trim(),
        nameHi: resource.nameHi,
        namePa: resource.namePa,
        url: convertGoogleDriveUrl(form.url.trim(), "auto"),
        descriptionEn: form.descriptionEn.trim(),
        descriptionHi: resource.descriptionHi,
        descriptionPa: resource.descriptionPa,
        enabled
      });
      ue.success("Resource updated.");
      setEditing(false);
    } catch {
      ue.error("Failed to update resource.");
    }
  }
  async function handleToggleEnabled(val) {
    setEnabled(val);
    try {
      await update.mutateAsync({
        id: resource.id,
        nameEn: resource.nameEn,
        nameHi: resource.nameHi,
        namePa: resource.namePa,
        url: resource.url,
        descriptionEn: resource.descriptionEn,
        descriptionHi: resource.descriptionHi,
        descriptionPa: resource.descriptionPa,
        enabled: val
      });
      ue.success(`Resource ${val ? "enabled" : "disabled"}.`);
    } catch {
      setEnabled(!val);
      ue.error("Failed to update visibility.");
    }
  }
  async function handleDelete() {
    if (!window.confirm(`Delete "${resource.nameEn}"? This cannot be undone.`))
      return;
    try {
      await del.mutateAsync(resource.id);
      ue.success("Resource deleted.");
    } catch {
      ue.error("Failed to delete resource.");
    }
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      className: "border rounded-lg p-4 space-y-3 transition-colors",
      style: {
        borderColor: resource.enabled ? "rgba(201,168,76,0.4)" : "#e2e8f0",
        opacity: resource.enabled ? 1 : 0.65
      },
      "data-ocid": `elibrary-resource-row-${resource.id}`,
      children: editing ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs text-muted-foreground", children: "Name" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                value: form.nameEn,
                onChange: (e) => setForm({ ...form, nameEn: e.target.value }),
                placeholder: "Resource name"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs text-muted-foreground", children: "URL" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                value: form.url,
                onChange: (e) => setForm({ ...form, url: e.target.value }),
                placeholder: "https://..."
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs text-muted-foreground", children: "Description" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Textarea,
            {
              rows: 2,
              value: form.descriptionEn,
              onChange: (e) => setForm({ ...form, descriptionEn: e.target.value }),
              placeholder: "Brief description (optional)"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              size: "sm",
              onClick: handleSave,
              disabled: update.isPending,
              style: { background: "#1a3a6b", color: "#c9a84c" },
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Save, { className: "w-3 h-3 mr-1" }),
                "Save"
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              size: "sm",
              variant: "outline",
              onClick: () => setEditing(false),
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "w-3 h-3 mr-1" }),
                " Cancel"
              ]
            }
          )
        ] })
      ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold text-sm", style: { color: "#1a3a6b" }, children: resource.nameEn }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground truncate mt-0.5", children: resource.url }),
          resource.descriptionEn && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-1 line-clamp-2", children: resource.descriptionEn })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 flex-shrink-0", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Switch,
            {
              checked: enabled,
              onCheckedChange: handleToggleEnabled,
              "aria-label": `Toggle ${resource.nameEn}`,
              "data-ocid": `elibrary-toggle-${resource.id}`
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              size: "sm",
              variant: "ghost",
              onClick: () => setEditing(true),
              className: "h-7 w-7 p-0",
              "aria-label": "Edit",
              "data-ocid": `elibrary-edit-${resource.id}`,
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(Pen, { className: "w-3.5 h-3.5" })
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              size: "sm",
              variant: "ghost",
              onClick: handleDelete,
              disabled: del.isPending,
              className: "h-7 w-7 p-0 text-destructive hover:bg-destructive/10",
              "aria-label": "Delete",
              "data-ocid": `elibrary-delete-${resource.id}`,
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "w-3.5 h-3.5" })
            }
          )
        ] })
      ] })
    }
  );
}
function AddResourceForm({ onAdded }) {
  const add = useAddELibraryResource();
  const [form, setForm] = reactExports.useState(emptyForm);
  async function handleSubmit(e) {
    e.preventDefault();
    if (!form.nameEn.trim() || !form.url.trim()) {
      ue.error("Name and URL are required.");
      return;
    }
    try {
      await add.mutateAsync({
        nameEn: form.nameEn.trim(),
        nameHi: "",
        namePa: "",
        url: convertGoogleDriveUrl(form.url.trim(), "auto"),
        descriptionEn: form.descriptionEn.trim(),
        descriptionHi: "",
        descriptionPa: ""
      });
      ue.success("Resource added.");
      setForm(emptyForm);
      onAdded();
    } catch {
      ue.error("Failed to add resource.");
    }
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "form",
    {
      onSubmit: handleSubmit,
      className: "border-2 rounded-lg p-4 space-y-3 mt-4",
      style: {
        borderColor: "rgba(201,168,76,0.5)",
        background: "rgba(201,168,76,0.04)"
      },
      "data-ocid": "elibrary-add-form",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h4", { className: "font-semibold text-sm", style: { color: "#1a3a6b" }, children: "Add New Resource" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs text-muted-foreground", children: "Name *" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                value: form.nameEn,
                onChange: (e) => setForm({ ...form, nameEn: e.target.value }),
                placeholder: "e.g. NCERT eBooks",
                "data-ocid": "elibrary-add-name"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs text-muted-foreground", children: "URL *" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                value: form.url,
                onChange: (e) => setForm({ ...form, url: e.target.value }),
                placeholder: "https://...",
                "data-ocid": "elibrary-add-url"
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-xs text-muted-foreground", children: "Description (optional)" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Textarea,
            {
              rows: 2,
              value: form.descriptionEn,
              onChange: (e) => setForm({ ...form, descriptionEn: e.target.value }),
              placeholder: "Brief description of the resource",
              "data-ocid": "elibrary-add-desc"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              type: "submit",
              size: "sm",
              disabled: add.isPending,
              style: { background: "#1a3a6b", color: "#c9a84c" },
              "data-ocid": "elibrary-add-submit",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "w-3.5 h-3.5 mr-1" }),
                add.isPending ? "Adding…" : "Add Resource"
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              type: "button",
              size: "sm",
              variant: "outline",
              onClick: () => setForm(emptyForm),
              children: "Clear"
            }
          )
        ] })
      ]
    }
  );
}
function AdminELibrary() {
  const { data: resources, isLoading } = useELibraryResources();
  const [showAddForm, setShowAddForm] = reactExports.useState(false);
  return /* @__PURE__ */ jsxRuntimeExports.jsx(ProtectedRoute, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(AdminLayout, { title: "E-Library", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-3xl space-y-10", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Globe,
          {
            className: "w-5 h-5 flex-shrink-0",
            style: { color: "#1a3a6b" }
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-bold text-primary text-base", children: "School E-Library Portal" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "border rounded-lg p-5 bg-card", children: /* @__PURE__ */ jsxRuntimeExports.jsx(PortalSection, {}) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Library,
            {
              className: "w-5 h-5 flex-shrink-0",
              style: { color: "#1a3a6b" }
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-bold text-primary text-base", children: "Library Resources" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Button,
          {
            size: "sm",
            onClick: () => setShowAddForm((v) => !v),
            style: { background: "#1a3a6b", color: "#c9a84c" },
            "data-ocid": "elibrary-show-add-btn",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "w-4 h-4 mr-1" }),
              "Add Resource"
            ]
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mb-5", children: "Manage digital library resources that appear on the public E-Library page. Toggle visibility to show or hide each resource." }),
      showAddForm && /* @__PURE__ */ jsxRuntimeExports.jsx(AddResourceForm, { onAdded: () => setShowAddForm(false) }),
      isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3 mt-4", children: ["a", "b", "c"].map((k) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-20 w-full rounded-lg" }, k)) }) : !resources || resources.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "py-12 text-center rounded-lg border-2 border-dashed mt-4",
          style: { borderColor: "rgba(201,168,76,0.3)" },
          "data-ocid": "elibrary-resources-empty",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Library,
              {
                className: "w-10 h-10 mx-auto mb-3 opacity-30",
                style: { color: "#1a3a6b" }
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold", style: { color: "#1a3a6b" }, children: "No resources added yet" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-1", children: 'Click "Add Resource" above to add the first library resource.' })
          ]
        }
      ) : /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: "space-y-3 mt-4",
          "data-ocid": "elibrary-resources-list",
          children: resources.map((r) => /* @__PURE__ */ jsxRuntimeExports.jsx(ResourceRow, { resource: r }, r.id.toString()))
        }
      )
    ] })
  ] }) }) });
}
export {
  AdminELibrary as default
};
