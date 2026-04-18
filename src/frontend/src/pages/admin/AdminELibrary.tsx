import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import { Edit2, Globe, Library, Plus, Save, Trash2, X } from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { AdminLayout } from "../../components/AdminLayout";
import { ProtectedRoute } from "../../components/ProtectedRoute";
import type { ELibraryResource } from "../../hooks/useBackend";
import {
  useAddELibraryResource,
  useDeleteELibraryResource,
  useELibraryPortal,
  useELibraryResources,
  useUpdateELibraryPortal,
  useUpdateELibraryResource,
} from "../../hooks/useBackend";
import { convertGoogleDriveUrl } from "../../lib/driveUtils";

interface ResourceForm {
  nameEn: string;
  url: string;
  descriptionEn: string;
}

const emptyForm: ResourceForm = { nameEn: "", url: "", descriptionEn: "" };

function PortalSection() {
  const { data: portal, isLoading } = useELibraryPortal();
  const updatePortal = useUpdateELibraryPortal();
  const [name, setName] = useState("");
  const [url, setUrl] = useState("");
  const [dirty, setDirty] = useState(false);

  useEffect(() => {
    if (portal) {
      setName(portal.name ?? "");
      setUrl(portal.url ?? "");
      setDirty(false);
    }
  }, [portal]);

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim() || !url.trim()) {
      toast.error("Both name and URL are required.");
      return;
    }
    try {
      const convertedUrl = convertGoogleDriveUrl(url.trim(), "auto");
      await updatePortal.mutateAsync({ name: name.trim(), url: convertedUrl });
      toast.success("Portal link updated.");
      setDirty(false);
    } catch {
      toast.error("Failed to update portal link.");
    }
  }

  if (isLoading) {
    return (
      <div className="space-y-3">
        <Skeleton className="h-4 w-32" />
        <Skeleton className="h-10 w-full" />
        <Skeleton className="h-10 w-full" />
      </div>
    );
  }

  return (
    <form onSubmit={handleSave} className="space-y-4">
      <p className="text-sm text-muted-foreground">
        Set the school's official E-Library portal link. This appears as a
        prominent button on the public E-Library page.
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <Label htmlFor="portal-name" className="text-sm font-medium">
            Portal Name
          </Label>
          <Input
            id="portal-name"
            placeholder="e.g. NCERT EPATHSHALA"
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              setDirty(true);
            }}
            data-ocid="portal-name-input"
          />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="portal-url" className="text-sm font-medium">
            Portal URL
          </Label>
          <Input
            id="portal-url"
            placeholder="https://..."
            value={url}
            onChange={(e) => {
              setUrl(e.target.value);
              setDirty(true);
            }}
            data-ocid="portal-url-input"
          />
        </div>
      </div>
      <Button
        type="submit"
        disabled={updatePortal.isPending || !dirty}
        style={{ background: "#1a3a6b", color: "#c9a84c" }}
        data-ocid="portal-save-btn"
      >
        <Save className="w-4 h-4 mr-2" />
        {updatePortal.isPending ? "Saving…" : "Save Portal Link"}
      </Button>
    </form>
  );
}

function ResourceRow({ resource }: { resource: ELibraryResource }) {
  const update = useUpdateELibraryResource();
  const del = useDeleteELibraryResource();
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState<ResourceForm>({
    nameEn: resource.nameEn,
    url: resource.url,
    descriptionEn: resource.descriptionEn,
  });
  const [enabled, setEnabled] = useState(resource.enabled);

  async function handleSave() {
    if (!form.nameEn.trim() || !form.url.trim()) {
      toast.error("Name and URL are required.");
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
        enabled,
      });
      toast.success("Resource updated.");
      setEditing(false);
    } catch {
      toast.error("Failed to update resource.");
    }
  }

  async function handleToggleEnabled(val: boolean) {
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
        enabled: val,
      });
      toast.success(`Resource ${val ? "enabled" : "disabled"}.`);
    } catch {
      setEnabled(!val);
      toast.error("Failed to update visibility.");
    }
  }

  async function handleDelete() {
    if (!window.confirm(`Delete "${resource.nameEn}"? This cannot be undone.`))
      return;
    try {
      await del.mutateAsync(resource.id);
      toast.success("Resource deleted.");
    } catch {
      toast.error("Failed to delete resource.");
    }
  }

  return (
    <div
      className="border rounded-lg p-4 space-y-3 transition-colors"
      style={{
        borderColor: resource.enabled ? "rgba(201,168,76,0.4)" : "#e2e8f0",
        opacity: resource.enabled ? 1 : 0.65,
      }}
      data-ocid={`elibrary-resource-row-${resource.id}`}
    >
      {editing ? (
        <div className="space-y-3">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="space-y-1">
              <Label className="text-xs text-muted-foreground">Name</Label>
              <Input
                value={form.nameEn}
                onChange={(e) => setForm({ ...form, nameEn: e.target.value })}
                placeholder="Resource name"
              />
            </div>
            <div className="space-y-1">
              <Label className="text-xs text-muted-foreground">URL</Label>
              <Input
                value={form.url}
                onChange={(e) => setForm({ ...form, url: e.target.value })}
                placeholder="https://..."
              />
            </div>
          </div>
          <div className="space-y-1">
            <Label className="text-xs text-muted-foreground">Description</Label>
            <Textarea
              rows={2}
              value={form.descriptionEn}
              onChange={(e) =>
                setForm({ ...form, descriptionEn: e.target.value })
              }
              placeholder="Brief description (optional)"
            />
          </div>
          <div className="flex gap-2">
            <Button
              size="sm"
              onClick={handleSave}
              disabled={update.isPending}
              style={{ background: "#1a3a6b", color: "#c9a84c" }}
            >
              <Save className="w-3 h-3 mr-1" />
              Save
            </Button>
            <Button
              size="sm"
              variant="outline"
              onClick={() => setEditing(false)}
            >
              <X className="w-3 h-3 mr-1" /> Cancel
            </Button>
          </div>
        </div>
      ) : (
        <div className="flex items-start gap-3">
          <div className="flex-1 min-w-0">
            <p className="font-semibold text-sm" style={{ color: "#1a3a6b" }}>
              {resource.nameEn}
            </p>
            <p className="text-xs text-muted-foreground truncate mt-0.5">
              {resource.url}
            </p>
            {resource.descriptionEn && (
              <p className="text-xs text-muted-foreground mt-1 line-clamp-2">
                {resource.descriptionEn}
              </p>
            )}
          </div>
          <div className="flex items-center gap-2 flex-shrink-0">
            <Switch
              checked={enabled}
              onCheckedChange={handleToggleEnabled}
              aria-label={`Toggle ${resource.nameEn}`}
              data-ocid={`elibrary-toggle-${resource.id}`}
            />
            <Button
              size="sm"
              variant="ghost"
              onClick={() => setEditing(true)}
              className="h-7 w-7 p-0"
              aria-label="Edit"
              data-ocid={`elibrary-edit-${resource.id}`}
            >
              <Edit2 className="w-3.5 h-3.5" />
            </Button>
            <Button
              size="sm"
              variant="ghost"
              onClick={handleDelete}
              disabled={del.isPending}
              className="h-7 w-7 p-0 text-destructive hover:bg-destructive/10"
              aria-label="Delete"
              data-ocid={`elibrary-delete-${resource.id}`}
            >
              <Trash2 className="w-3.5 h-3.5" />
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}

function AddResourceForm({ onAdded }: { onAdded: () => void }) {
  const add = useAddELibraryResource();
  const [form, setForm] = useState<ResourceForm>(emptyForm);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!form.nameEn.trim() || !form.url.trim()) {
      toast.error("Name and URL are required.");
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
        descriptionPa: "",
      });
      toast.success("Resource added.");
      setForm(emptyForm);
      onAdded();
    } catch {
      toast.error("Failed to add resource.");
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="border-2 rounded-lg p-4 space-y-3 mt-4"
      style={{
        borderColor: "rgba(201,168,76,0.5)",
        background: "rgba(201,168,76,0.04)",
      }}
      data-ocid="elibrary-add-form"
    >
      <h4 className="font-semibold text-sm" style={{ color: "#1a3a6b" }}>
        Add New Resource
      </h4>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div className="space-y-1">
          <Label className="text-xs text-muted-foreground">Name *</Label>
          <Input
            value={form.nameEn}
            onChange={(e) => setForm({ ...form, nameEn: e.target.value })}
            placeholder="e.g. NCERT eBooks"
            data-ocid="elibrary-add-name"
          />
        </div>
        <div className="space-y-1">
          <Label className="text-xs text-muted-foreground">URL *</Label>
          <Input
            value={form.url}
            onChange={(e) => setForm({ ...form, url: e.target.value })}
            placeholder="https://..."
            data-ocid="elibrary-add-url"
          />
        </div>
      </div>
      <div className="space-y-1">
        <Label className="text-xs text-muted-foreground">
          Description (optional)
        </Label>
        <Textarea
          rows={2}
          value={form.descriptionEn}
          onChange={(e) => setForm({ ...form, descriptionEn: e.target.value })}
          placeholder="Brief description of the resource"
          data-ocid="elibrary-add-desc"
        />
      </div>
      <div className="flex gap-2">
        <Button
          type="submit"
          size="sm"
          disabled={add.isPending}
          style={{ background: "#1a3a6b", color: "#c9a84c" }}
          data-ocid="elibrary-add-submit"
        >
          <Plus className="w-3.5 h-3.5 mr-1" />
          {add.isPending ? "Adding…" : "Add Resource"}
        </Button>
        <Button
          type="button"
          size="sm"
          variant="outline"
          onClick={() => setForm(emptyForm)}
        >
          Clear
        </Button>
      </div>
    </form>
  );
}

export default function AdminELibrary() {
  const { data: resources, isLoading } = useELibraryResources();
  const [showAddForm, setShowAddForm] = useState(false);

  return (
    <ProtectedRoute>
      <AdminLayout title="E-Library">
        <div className="max-w-3xl space-y-10">
          {/* Portal Section */}
          <section>
            <div className="flex items-center gap-2 mb-4">
              <Globe
                className="w-5 h-5 flex-shrink-0"
                style={{ color: "#1a3a6b" }}
              />
              <h3 className="font-display font-bold text-primary text-base">
                School E-Library Portal
              </h3>
            </div>
            <div className="border rounded-lg p-5 bg-card">
              <PortalSection />
            </div>
          </section>

          {/* Resources Section */}
          <section>
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <Library
                  className="w-5 h-5 flex-shrink-0"
                  style={{ color: "#1a3a6b" }}
                />
                <h3 className="font-display font-bold text-primary text-base">
                  Library Resources
                </h3>
              </div>
              <Button
                size="sm"
                onClick={() => setShowAddForm((v) => !v)}
                style={{ background: "#1a3a6b", color: "#c9a84c" }}
                data-ocid="elibrary-show-add-btn"
              >
                <Plus className="w-4 h-4 mr-1" />
                Add Resource
              </Button>
            </div>

            <p className="text-sm text-muted-foreground mb-5">
              Manage digital library resources that appear on the public
              E-Library page. Toggle visibility to show or hide each resource.
            </p>

            {showAddForm && (
              <AddResourceForm onAdded={() => setShowAddForm(false)} />
            )}

            {isLoading ? (
              <div className="space-y-3 mt-4">
                {["a", "b", "c"].map((k) => (
                  <Skeleton key={k} className="h-20 w-full rounded-lg" />
                ))}
              </div>
            ) : !resources || resources.length === 0 ? (
              <div
                className="py-12 text-center rounded-lg border-2 border-dashed mt-4"
                style={{ borderColor: "rgba(201,168,76,0.3)" }}
                data-ocid="elibrary-resources-empty"
              >
                <Library
                  className="w-10 h-10 mx-auto mb-3 opacity-30"
                  style={{ color: "#1a3a6b" }}
                />
                <p className="font-semibold" style={{ color: "#1a3a6b" }}>
                  No resources added yet
                </p>
                <p className="text-sm text-muted-foreground mt-1">
                  Click "Add Resource" above to add the first library resource.
                </p>
              </div>
            ) : (
              <div
                className="space-y-3 mt-4"
                data-ocid="elibrary-resources-list"
              >
                {resources.map((r) => (
                  <ResourceRow key={r.id.toString()} resource={r} />
                ))}
              </div>
            )}
          </section>
        </div>
      </AdminLayout>
    </ProtectedRoute>
  );
}
