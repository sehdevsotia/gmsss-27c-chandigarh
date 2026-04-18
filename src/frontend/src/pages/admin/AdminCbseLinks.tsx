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
import { Textarea } from "@/components/ui/textarea";
import { Pencil, Plus, Trash2 } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import type { CbseLink } from "../../backend.d.ts";
import { AdminLayout } from "../../components/AdminLayout";
import { ProtectedRoute } from "../../components/ProtectedRoute";
import {
  useAddCbseLink,
  useCbseLinks,
  useDeleteCbseLink,
  useUpdateCbseLink,
} from "../../hooks/useBackend";

const emptyForm = (): Omit<CbseLink, "id"> => ({
  title: "",
  url: "",
  description: "",
  order: BigInt(0),
});

export default function AdminCbseLinks() {
  const { data: links } = useCbseLinks();
  const add = useAddCbseLink();
  const update = useUpdateCbseLink();
  const del = useDeleteCbseLink();

  const [editing, setEditing] = useState<CbseLink | null>(null);
  const [form, setForm] = useState<Omit<CbseLink, "id">>(emptyForm());
  const [showForm, setShowForm] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<bigint | null>(null);

  function openAdd() {
    setEditing(null);
    setForm(emptyForm());
    setShowForm(true);
  }
  function openEdit(l: CbseLink) {
    setEditing(l);
    setForm({
      title: l.title,
      url: l.url,
      description: l.description,
      order: l.order,
    });
    setShowForm(true);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    try {
      if (editing) {
        await update.mutateAsync({ ...editing, ...form });
        toast.success("Link updated.");
      } else {
        await add.mutateAsync({ ...form, id: BigInt(0) });
        toast.success("Link added.");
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
      toast.success("Link deleted.");
    } catch {
      toast.error("Delete failed.");
    }
    setDeleteTarget(null);
  }

  const sorted = [...(links ?? [])].sort((a, b) => Number(a.order - b.order));

  return (
    <ProtectedRoute>
      <AdminLayout title="CBSE Links">
        <div className="flex justify-end mb-6">
          <Button
            onClick={openAdd}
            className="bg-primary text-primary-foreground hover:bg-primary/90"
            data-ocid="add-cbse-btn"
          >
            <Plus className="w-4 h-4 mr-2" /> Add Link
          </Button>
        </div>

        {showForm && (
          <div
            className="bg-card border border-border rounded p-6 mb-6 card-shadow"
            data-ocid="cbse-form"
          >
            <h3 className="font-display font-bold text-primary text-lg mb-4">
              {editing ? "Edit" : "Add"} CBSE Link
            </h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <Label htmlFor="cbse-title">Title *</Label>
                  <Input
                    id="cbse-title"
                    required
                    value={form.title}
                    onChange={(e) =>
                      setForm({ ...form, title: e.target.value })
                    }
                    data-ocid="cbse-title-input"
                  />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="cbse-order">Display Order</Label>
                  <Input
                    id="cbse-order"
                    type="number"
                    min="0"
                    value={Number(form.order)}
                    onChange={(e) =>
                      setForm({ ...form, order: BigInt(e.target.value || "0") })
                    }
                    data-ocid="cbse-order-input"
                  />
                </div>
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="cbse-url">URL *</Label>
                <Input
                  id="cbse-url"
                  required
                  type="url"
                  value={form.url}
                  onChange={(e) => setForm({ ...form, url: e.target.value })}
                  placeholder="https://..."
                  data-ocid="cbse-url-input"
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="cbse-desc">Description</Label>
                <Textarea
                  id="cbse-desc"
                  rows={2}
                  value={form.description}
                  onChange={(e) =>
                    setForm({ ...form, description: e.target.value })
                  }
                  data-ocid="cbse-desc-input"
                />
              </div>
              <div className="flex gap-2 pt-2">
                <Button
                  type="submit"
                  className="bg-primary text-primary-foreground hover:bg-primary/90"
                  disabled={add.isPending || update.isPending}
                  data-ocid="cbse-save-btn"
                >
                  {editing ? "Update" : "Add"} Link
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

        <div className="space-y-3" data-ocid="cbse-admin-list">
          {sorted.length === 0 ? (
            <p className="text-muted-foreground text-sm text-center py-8">
              No CBSE links yet.
            </p>
          ) : (
            sorted.map((link) => (
              <div
                key={link.id.toString()}
                className="flex items-start justify-between gap-4 bg-card border border-border rounded p-4 card-shadow"
                data-ocid={`cbse-row-${link.id}`}
              >
                <div className="min-w-0">
                  <p className="font-semibold text-foreground text-sm">
                    {link.title}
                  </p>
                  <a
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs text-primary hover:text-accent transition-colors truncate block max-w-sm"
                  >
                    {link.url}
                  </a>
                </div>
                <div className="flex gap-1 flex-shrink-0">
                  <Button
                    size="icon"
                    variant="ghost"
                    onClick={() => openEdit(link)}
                    aria-label="Edit CBSE link"
                    data-ocid={`edit-cbse-${link.id}`}
                  >
                    <Pencil className="w-4 h-4" />
                  </Button>
                  <Button
                    size="icon"
                    variant="ghost"
                    className="text-destructive hover:text-destructive"
                    onClick={() => setDeleteTarget(link.id)}
                    aria-label="Delete CBSE link"
                    data-ocid={`delete-cbse-${link.id}`}
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            ))
          )}
        </div>
      </AdminLayout>

      <AlertDialog
        open={deleteTarget !== null}
        onOpenChange={(open) => !open && setDeleteTarget(null)}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete CBSE Link?</AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleDelete}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
              data-ocid="confirm-delete-cbse"
            >
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </ProtectedRoute>
  );
}
