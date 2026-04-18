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
import { Textarea } from "@/components/ui/textarea";
import { Pencil, Plus, Save, Star, Trash2 } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import type { Club } from "../../backend.d.ts";
import { AdminLayout } from "../../components/AdminLayout";
import { ProtectedRoute } from "../../components/ProtectedRoute";
import { LangTabs, langPlaceholder } from "../../components/admin/LangTabs";
import {
  useAddClub,
  useClubs,
  useDeleteClub,
  useUpdateClub,
} from "../../hooks/useBackend";

interface ClubForm {
  nameEn: string;
  nameHi: string;
  namePa: string;
  descriptionEn: string;
  descriptionHi: string;
  descriptionPa: string;
  photo1Url: string;
  photo2Url: string;
  order: bigint;
}

const emptyForm = (): ClubForm => ({
  nameEn: "",
  nameHi: "",
  namePa: "",
  descriptionEn: "",
  descriptionHi: "",
  descriptionPa: "",
  photo1Url: "",
  photo2Url: "",
  order: BigInt(0),
});

export default function AdminClubs() {
  const { data: clubs, isLoading } = useClubs();
  const add = useAddClub();
  const update = useUpdateClub();
  const del = useDeleteClub();

  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState<Club | null>(null);
  const [form, setForm] = useState<ClubForm>(emptyForm());
  const [deleteTarget, setDeleteTarget] = useState<bigint | null>(null);

  function f<K extends keyof ClubForm>(field: K, value: ClubForm[K]) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  function openAdd() {
    setEditing(null);
    setForm(emptyForm());
    setShowForm(true);
  }

  function openEdit(c: Club) {
    setEditing(c);
    setForm({
      nameEn: c.nameEn,
      nameHi: c.nameHi,
      namePa: c.namePa,
      descriptionEn: c.descriptionEn,
      descriptionHi: c.descriptionHi,
      descriptionPa: c.descriptionPa,
      photo1Url: c.photo1Url,
      photo2Url: c.photo2Url,
      order: c.order,
    });
    setShowForm(true);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    try {
      if (editing) {
        await update.mutateAsync({ id: editing.id, ...form });
        toast.success("Club updated successfully.");
      } else {
        await add.mutateAsync({ id: BigInt(0), ...form });
        toast.success("Club added successfully.");
      }
      setShowForm(false);
      setEditing(null);
    } catch {
      toast.error("Failed to save club.");
    }
  }

  async function handleDelete() {
    if (deleteTarget === null) return;
    try {
      await del.mutateAsync(deleteTarget);
      toast.success("Club deleted.");
    } catch {
      toast.error("Delete failed.");
    }
    setDeleteTarget(null);
  }

  const sorted = [...(clubs ?? [])].sort(
    (a, b) => Number(a.order) - Number(b.order),
  );

  return (
    <ProtectedRoute>
      <AdminLayout title="Clubs">
        <div className="flex justify-between items-center mb-5">
          <p className="text-sm text-muted-foreground">
            Manage school clubs shown in the Quick Links section.
          </p>
          <Button
            onClick={openAdd}
            className="bg-primary text-primary-foreground hover:bg-primary/90"
            data-ocid="add-club-btn"
          >
            <Plus className="w-4 h-4 mr-2" /> Add Club
          </Button>
        </div>

        {showForm && (
          <div
            className="bg-card border rounded p-5 mb-6 card-shadow"
            data-ocid="club-form"
          >
            <h3 className="font-display font-bold text-primary text-base mb-4">
              {editing ? "Edit Club" : "Add New Club"}
            </h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <LangTabs>
                {(lang) => {
                  const cap = lang.charAt(0).toUpperCase() + lang.slice(1);
                  return (
                    <div className="space-y-4">
                      <div className="space-y-1.5">
                        <Label>
                          Club Name {lang === "en" ? "*" : "(optional)"}
                        </Label>
                        <Input
                          required={lang === "en"}
                          placeholder={langPlaceholder(lang, "club name")}
                          value={
                            form[`name${cap}` as "nameEn" | "nameHi" | "namePa"]
                          }
                          onChange={(e) =>
                            f(
                              `name${cap}` as keyof ClubForm,
                              e.target.value as ClubForm[keyof ClubForm],
                            )
                          }
                          data-ocid={`club-name-${lang}`}
                        />
                      </div>
                      <div className="space-y-1.5">
                        <Label>Description</Label>
                        <Textarea
                          rows={3}
                          placeholder={langPlaceholder(lang, "description")}
                          value={
                            form[
                              `description${cap}` as
                                | "descriptionEn"
                                | "descriptionHi"
                                | "descriptionPa"
                            ]
                          }
                          onChange={(e) =>
                            f(
                              `description${cap}` as keyof ClubForm,
                              e.target.value as ClubForm[keyof ClubForm],
                            )
                          }
                          data-ocid={`club-desc-${lang}`}
                        />
                      </div>
                    </div>
                  );
                }}
              </LangTabs>
              <div className="grid sm:grid-cols-3 gap-4">
                <div className="space-y-1.5">
                  <Label htmlFor="club-p1">Photo 1 URL</Label>
                  <Input
                    id="club-p1"
                    value={form.photo1Url}
                    onChange={(e) => f("photo1Url", e.target.value)}
                    placeholder="https://..."
                    data-ocid="club-p1-input"
                  />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="club-p2">Photo 2 URL</Label>
                  <Input
                    id="club-p2"
                    value={form.photo2Url}
                    onChange={(e) => f("photo2Url", e.target.value)}
                    placeholder="https://..."
                    data-ocid="club-p2-input"
                  />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="club-order">Display Order</Label>
                  <Input
                    id="club-order"
                    type="number"
                    min="0"
                    value={Number(form.order)}
                    onChange={(e) => f("order", BigInt(e.target.value || "0"))}
                    data-ocid="club-order-input"
                  />
                </div>
              </div>
              <div className="flex gap-2 pt-1">
                <Button
                  type="submit"
                  disabled={add.isPending || update.isPending}
                  className="bg-primary text-primary-foreground hover:bg-primary/90"
                  data-ocid="club-save-btn"
                >
                  <Save className="w-4 h-4 mr-2" />
                  {editing ? "Update Club" : "Add Club"}
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => {
                    setShowForm(false);
                    setEditing(null);
                  }}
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
          <div
            className="text-center py-12 text-muted-foreground"
            data-ocid="clubs-empty-state"
          >
            <Star className="w-10 h-10 mx-auto mb-3 opacity-30" />
            <p className="font-medium">No clubs yet.</p>
            <p className="text-sm mt-1">
              Click "Add Club" to create the first club entry.
            </p>
          </div>
        ) : (
          <div className="space-y-3" data-ocid="clubs-admin-list">
            {sorted.map((club) => (
              <div
                key={club.id.toString()}
                className="flex items-center justify-between gap-4 bg-card border rounded p-4 card-shadow"
                data-ocid={`club-row-${club.id}`}
              >
                <div className="flex items-center gap-3 min-w-0">
                  <Star className="w-5 h-5 text-accent flex-shrink-0" />
                  <div className="min-w-0">
                    <p className="font-semibold text-sm text-foreground truncate">
                      {club.nameEn}
                    </p>
                    {club.descriptionEn && (
                      <p className="text-xs text-muted-foreground line-clamp-1">
                        {club.descriptionEn}
                      </p>
                    )}
                  </div>
                </div>
                <div className="flex gap-1 flex-shrink-0">
                  <Button
                    size="icon"
                    variant="ghost"
                    onClick={() => openEdit(club)}
                    aria-label="Edit club"
                    data-ocid={`edit-club-${club.id}`}
                  >
                    <Pencil className="w-4 h-4" />
                  </Button>
                  <Button
                    size="icon"
                    variant="ghost"
                    className="text-destructive hover:text-destructive"
                    onClick={() => setDeleteTarget(club.id)}
                    aria-label="Delete club"
                    data-ocid={`delete-club-${club.id}`}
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
              <AlertDialogTitle>Delete Club?</AlertDialogTitle>
              <AlertDialogDescription>
                This will permanently remove the club. This action cannot be
                undone.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Cancel</AlertDialogCancel>
              <AlertDialogAction
                onClick={handleDelete}
                className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                data-ocid="confirm-delete-club"
              >
                Delete
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </AdminLayout>
    </ProtectedRoute>
  );
}
