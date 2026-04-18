import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import {
  Building2,
  FlaskConical,
  Pencil,
  Plus,
  Save,
  ShieldCheck,
  Trash2,
} from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { AdminLayout } from "../../components/AdminLayout";
import { ProtectedRoute } from "../../components/ProtectedRoute";
import type { InfraFacility, SafetyDocument } from "../../hooks/useBackend";
import {
  useAddFacility,
  useDeleteFacility,
  useFacilities,
  useSafetyDocuments,
  useSafetyPledge,
  useUpdateFacility,
  useUpdateSafetyDoc,
  useUpdateSafetyPledge,
} from "../../hooks/useBackend";
import { convertGoogleDriveUrl } from "../../lib/driveUtils";

type Tab = "labs" | "safety";

// ── Labs & Workshops Tab ──────────────────────────────────────────────────────
type FacilityForm = {
  title: string;
  description: string;
  category: string;
  photo1Url: string;
  photo2Url: string;
  order: bigint;
};

const emptyFacilityForm = (): FacilityForm => ({
  title: "",
  description: "",
  category: "",
  photo1Url: "",
  photo2Url: "",
  order: BigInt(0),
});

function LabsTab() {
  const { data: facilities, isLoading } = useFacilities();
  const add = useAddFacility();
  const update = useUpdateFacility();
  const del = useDeleteFacility();

  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState<InfraFacility | null>(null);
  const [form, setForm] = useState<FacilityForm>(emptyFacilityForm());
  const [deleteTarget, setDeleteTarget] = useState<bigint | null>(null);

  function openAdd() {
    setEditing(null);
    setForm(emptyFacilityForm());
    setShowForm(true);
  }

  function openEdit(f: InfraFacility) {
    setEditing(f);
    setForm({
      title: f.title,
      description: f.description,
      category: f.category,
      photo1Url: f.photo1Url,
      photo2Url: f.photo2Url,
      order: f.order,
    });
    setShowForm(true);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    try {
      const converted = {
        ...form,
        photo1Url: convertGoogleDriveUrl(form.photo1Url, "image"),
        photo2Url: convertGoogleDriveUrl(form.photo2Url, "image"),
      };
      if (editing) {
        await update.mutateAsync({ id: editing.id, ...converted });
        toast.success("Facility updated.");
      } else {
        await add.mutateAsync(converted);
        toast.success("Facility added.");
      }
      setShowForm(false);
    } catch {
      toast.error("Failed to save.");
    }
  }

  async function handleDelete() {
    if (deleteTarget === null) return;
    try {
      await del.mutateAsync(deleteTarget);
      toast.success("Facility deleted.");
    } catch {
      toast.error("Delete failed.");
    }
    setDeleteTarget(null);
  }

  const sorted = [...(facilities ?? [])].sort(
    (a, b) => Number(a.order) - Number(b.order),
  );

  return (
    <div>
      <div className="flex justify-end mb-4">
        <Button
          onClick={openAdd}
          className="bg-primary text-primary-foreground hover:bg-primary/90"
          data-ocid="add-facility-btn"
        >
          <Plus className="w-4 h-4 mr-2" /> Add Facility
        </Button>
      </div>

      {showForm && (
        <div
          className="bg-card border rounded p-5 mb-6 card-shadow"
          data-ocid="facility-form"
        >
          <h3 className="font-display font-bold text-primary text-base mb-4">
            {editing ? "Edit" : "Add"} Facility / Lab / Workshop
          </h3>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <Label htmlFor="fac-title">Title *</Label>
                <Input
                  id="fac-title"
                  required
                  value={form.title}
                  onChange={(e) => setForm({ ...form, title: e.target.value })}
                  placeholder="e.g. Physics Lab"
                  data-ocid="fac-title-input"
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="fac-cat">Category</Label>
                <Input
                  id="fac-cat"
                  value={form.category}
                  onChange={(e) =>
                    setForm({ ...form, category: e.target.value })
                  }
                  placeholder="e.g. Science / Vocational"
                  data-ocid="fac-cat-input"
                />
              </div>
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="fac-desc">Description</Label>
              <Textarea
                id="fac-desc"
                rows={3}
                value={form.description}
                onChange={(e) =>
                  setForm({ ...form, description: e.target.value })
                }
                placeholder="Brief description of the facility..."
                data-ocid="fac-desc-input"
              />
            </div>
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <Label htmlFor="fac-p1">Photo 1 URL</Label>
                <Input
                  id="fac-p1"
                  value={form.photo1Url}
                  onChange={(e) =>
                    setForm({ ...form, photo1Url: e.target.value })
                  }
                  placeholder="https://..."
                  data-ocid="fac-p1-input"
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="fac-p2">Photo 2 URL</Label>
                <Input
                  id="fac-p2"
                  value={form.photo2Url}
                  onChange={(e) =>
                    setForm({ ...form, photo2Url: e.target.value })
                  }
                  placeholder="https://..."
                  data-ocid="fac-p2-input"
                />
              </div>
            </div>
            <div className="space-y-1.5 max-w-xs">
              <Label htmlFor="fac-order">Display Order</Label>
              <Input
                id="fac-order"
                type="number"
                min="0"
                value={Number(form.order)}
                onChange={(e) =>
                  setForm({ ...form, order: BigInt(e.target.value || "0") })
                }
                data-ocid="fac-order-input"
              />
            </div>
            <div className="flex gap-2 pt-1">
              <Button
                type="submit"
                disabled={add.isPending || update.isPending}
                className="bg-primary text-primary-foreground hover:bg-primary/90"
                data-ocid="fac-save-btn"
              >
                {editing ? "Update" : "Add"} Facility
              </Button>
              <Button
                type="button"
                variant="outline"
                onClick={() => setShowForm(false)}
              >
                Cancel
              </Button>
            </div>
          </form>
        </div>
      )}

      {isLoading ? (
        <div className="space-y-3">
          {[1, 2, 3].map((k) => (
            <Skeleton key={k} className="h-16 w-full" />
          ))}
        </div>
      ) : sorted.length === 0 ? (
        <p className="text-muted-foreground text-sm text-center py-10">
          No facilities yet. Click "Add Facility" to get started.
        </p>
      ) : (
        <div className="space-y-3" data-ocid="facilities-admin-list">
          {sorted.map((fac) => (
            <div
              key={fac.id.toString()}
              className="flex items-center justify-between gap-4 bg-card border rounded p-4 card-shadow"
              data-ocid={`fac-row-${fac.id}`}
            >
              <div className="flex items-center gap-3 min-w-0">
                <FlaskConical className="w-5 h-5 text-primary flex-shrink-0" />
                <div className="min-w-0">
                  <p className="font-semibold text-sm text-foreground truncate">
                    {fac.title}
                  </p>
                  {fac.category && (
                    <p className="text-xs text-muted-foreground">
                      {fac.category}
                    </p>
                  )}
                </div>
              </div>
              <div className="flex gap-1 flex-shrink-0">
                <Button
                  size="icon"
                  variant="ghost"
                  onClick={() => openEdit(fac)}
                  aria-label="Edit facility"
                  data-ocid={`edit-fac-${fac.id}`}
                >
                  <Pencil className="w-4 h-4" />
                </Button>
                <Button
                  size="icon"
                  variant="ghost"
                  className="text-destructive hover:text-destructive"
                  onClick={() => setDeleteTarget(fac.id)}
                  aria-label="Delete facility"
                  data-ocid={`delete-fac-${fac.id}`}
                >
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>
            </div>
          ))}
        </div>
      )}

      <AlertDialog
        open={deleteTarget !== null}
        onOpenChange={(open) => !open && setDeleteTarget(null)}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Facility?</AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleDelete}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
              data-ocid="confirm-delete-facility"
            >
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}

// ── Safety Tab ────────────────────────────────────────────────────────────────
function SafetyDocRow({ doc }: { doc: SafetyDocument }) {
  const update = useUpdateSafetyDoc();
  const [pdfUrl, setPdfUrl] = useState(doc.url);
  const [enabled, setEnabled] = useState(doc.enabled);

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
        year: doc.year ?? "",
      });
      toast.success(`"${doc.titleEn}" saved.`);
    } catch {
      toast.error("Save failed.");
    }
  }

  return (
    <div
      className="bg-card border rounded p-5 card-shadow space-y-4"
      data-ocid={`safety-doc-row-${doc.id}`}
    >
      <div className="flex items-center justify-between gap-3">
        <h4 className="font-semibold text-foreground text-sm">{doc.titleEn}</h4>
        <div className="flex items-center gap-2">
          <Switch
            id={`doc-enabled-${doc.id}`}
            checked={enabled}
            onCheckedChange={setEnabled}
            data-ocid={`doc-enabled-toggle-${doc.id}`}
          />
          <Label
            htmlFor={`doc-enabled-${doc.id}`}
            className="text-xs cursor-pointer"
          >
            {enabled ? "Visible" : "Hidden"}
          </Label>
        </div>
      </div>
      <div className="space-y-1.5">
        <Label htmlFor={`doc-url-${doc.id}`}>PDF URL</Label>
        <Input
          id={`doc-url-${doc.id}`}
          value={pdfUrl}
          onChange={(e) => setPdfUrl(e.target.value)}
          placeholder="Paste a URL to the PDF file..."
          data-ocid={`doc-url-input-${doc.id}`}
        />
        <p className="text-xs text-muted-foreground">
          Paste a URL to the PDF file, or use object storage to upload and get a
          URL.
        </p>
      </div>
      <Button
        size="sm"
        onClick={handleSave}
        disabled={update.isPending}
        className="bg-primary text-primary-foreground hover:bg-primary/90"
        data-ocid={`save-doc-${doc.id}`}
      >
        <Save className="w-3.5 h-3.5 mr-1.5" /> Save
      </Button>
    </div>
  );
}

function SafetyTab() {
  const { data: pledge, isLoading: pledgeLoading } = useSafetyPledge();
  const { data: docs, isLoading: docsLoading } = useSafetyDocuments();
  const updatePledge = useUpdateSafetyPledge();

  const [pledgeText, setPledgeText] = useState("");
  const [pledgeEnabled, setPledgeEnabled] = useState(false);

  useEffect(() => {
    if (pledge) {
      setPledgeText(pledge.text);
      setPledgeEnabled(pledge.enabled);
    }
  }, [pledge]);

  async function handleSavePledge() {
    try {
      await updatePledge.mutateAsync({
        text: pledgeText,
        enabled: pledgeEnabled,
      });
      toast.success("Safety pledge saved.");
    } catch {
      toast.error("Save failed.");
    }
  }

  return (
    <div className="space-y-8 max-w-2xl">
      {/* Safety Pledge */}
      <div>
        <h3 className="font-display font-bold text-primary text-base mb-4 flex items-center gap-2">
          <ShieldCheck className="w-5 h-5 text-accent" />
          Safety Pledge
        </h3>
        {pledgeLoading ? (
          <Skeleton className="h-40 w-full" />
        ) : (
          <div className="space-y-4">
            <div className="space-y-1.5">
              <Label htmlFor="pledge-text">Pledge Text</Label>
              <Textarea
                id="pledge-text"
                rows={6}
                value={pledgeText}
                onChange={(e) => setPledgeText(e.target.value)}
                placeholder="Enter the school safety pledge text..."
                data-ocid="pledge-text-input"
              />
            </div>
            <div className="flex items-center gap-3">
              <Switch
                id="pledge-enabled"
                checked={pledgeEnabled}
                onCheckedChange={setPledgeEnabled}
                data-ocid="pledge-enabled-toggle"
              />
              <Label htmlFor="pledge-enabled" className="cursor-pointer">
                {pledgeEnabled
                  ? "Visible on public page"
                  : "Hidden from public"}
              </Label>
            </div>
            <Button
              onClick={handleSavePledge}
              disabled={updatePledge.isPending}
              className="bg-primary text-primary-foreground hover:bg-primary/90"
              data-ocid="save-pledge-btn"
            >
              <Save className="w-4 h-4 mr-2" /> Save Pledge
            </Button>
          </div>
        )}
      </div>

      {/* PDF Documents */}
      <div>
        <h3 className="font-display font-bold text-primary text-base mb-4 flex items-center gap-2">
          <Building2 className="w-5 h-5 text-accent" />
          Safety Documents (PDFs)
        </h3>
        {docsLoading ? (
          <div className="space-y-4">
            {[1, 2, 3].map((k) => (
              <Skeleton key={k} className="h-36 w-full" />
            ))}
          </div>
        ) : (docs ?? []).length === 0 ? (
          <p className="text-muted-foreground text-sm">No documents found.</p>
        ) : (
          <div className="space-y-4" data-ocid="safety-docs-admin-list">
            {(docs ?? []).map((doc) => (
              <SafetyDocRow key={doc.id.toString()} doc={doc} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

// ── Main Page ─────────────────────────────────────────────────────────────────
export default function AdminInfrastructure() {
  const [activeTab, setActiveTab] = useState<Tab>("labs");

  const tabs: { key: Tab; label: string; icon: React.ElementType }[] = [
    { key: "labs", label: "Labs & Workshops", icon: FlaskConical },
    { key: "safety", label: "School Safety", icon: ShieldCheck },
  ];

  return (
    <ProtectedRoute>
      <AdminLayout title="Infrastructure & Safety">
        {/* Tab nav */}
        <div className="flex gap-1 border-b border-border mb-6 -mt-2">
          {tabs.map(({ key, label, icon: Icon }) => (
            <button
              key={key}
              type="button"
              onClick={() => setActiveTab(key)}
              className={`flex items-center gap-1.5 px-4 py-2.5 text-sm font-medium border-b-2 transition-colors duration-200 ${
                activeTab === key
                  ? "border-accent text-primary"
                  : "border-transparent text-muted-foreground hover:text-primary"
              }`}
              data-ocid={`admin-infra-tab-${key}`}
            >
              <Icon className="w-4 h-4" />
              {label}
            </button>
          ))}
        </div>

        {activeTab === "labs" && <LabsTab />}
        {activeTab === "safety" && <SafetyTab />}
      </AdminLayout>
    </ProtectedRoute>
  );
}
