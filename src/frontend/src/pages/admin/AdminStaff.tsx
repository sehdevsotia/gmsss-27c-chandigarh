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
import { Pencil, Plus, Trash2, Users } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import type { StaffMember } from "../../backend.d.ts";
import { AdminLayout } from "../../components/AdminLayout";
import { ProtectedRoute } from "../../components/ProtectedRoute";
import { LangTabs, langPlaceholder } from "../../components/admin/LangTabs";
import {
  useAddStaff,
  useDeleteStaff,
  useStaff,
  useUpdateStaff,
} from "../../hooks/useBackend";
import { convertGoogleDriveUrl } from "../../lib/driveUtils";

interface FormState {
  nameEn: string;
  nameHi: string;
  namePa: string;
  designationEn: string;
  designationHi: string;
  designationPa: string;
  subjectEn: string;
  subjectHi: string;
  subjectPa: string;
  photoUrl: string;
  order: bigint;
}

const emptyForm = (): FormState => ({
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
  order: BigInt(0),
});

export default function AdminStaff() {
  const { data: staff } = useStaff();
  const addStaff = useAddStaff();
  const updateStaff = useUpdateStaff();
  const deleteStaff = useDeleteStaff();

  const [editing, setEditing] = useState<StaffMember | null>(null);
  const [form, setForm] = useState<FormState>(emptyForm());
  const [showForm, setShowForm] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<bigint | null>(null);

  function f<K extends keyof FormState>(field: K, value: FormState[K]) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  function openAdd() {
    setEditing(null);
    setForm(emptyForm());
    setShowForm(true);
  }

  function openEdit(m: StaffMember) {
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
      order: m.order,
    });
    setShowForm(true);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const payload: StaffMember = {
      id: editing?.id ?? BigInt(0),
      ...form,
      photoUrl: convertGoogleDriveUrl(form.photoUrl, "image"),
    };
    try {
      if (editing) {
        await updateStaff.mutateAsync(payload);
        toast.success("Staff member updated.");
      } else {
        await addStaff.mutateAsync(payload);
        toast.success("Staff member added.");
      }
      setShowForm(false);
    } catch {
      toast.error("Failed to save.");
    }
  }

  async function handleDelete() {
    if (deleteTarget === null) return;
    try {
      await deleteStaff.mutateAsync(deleteTarget);
      toast.success("Staff member deleted.");
    } catch {
      toast.error("Delete failed.");
    }
    setDeleteTarget(null);
  }

  const sorted = [...(staff ?? [])].sort((a, b) => Number(a.order - b.order));

  return (
    <ProtectedRoute>
      <AdminLayout title="Staff Directory">
        <div className="flex justify-end mb-6">
          <Button
            onClick={openAdd}
            className="bg-primary text-primary-foreground hover:bg-primary/90"
            data-ocid="add-staff-btn"
          >
            <Plus className="w-4 h-4 mr-2" /> Add Staff Member
          </Button>
        </div>

        {showForm && (
          <div
            className="bg-card border border-border rounded p-6 mb-6 card-shadow"
            data-ocid="staff-form"
          >
            <h3 className="font-display font-bold text-primary text-lg mb-4">
              {editing ? "Edit" : "Add"} Staff Member
            </h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <Label htmlFor="sf-photo">Photo URL</Label>
                  <Input
                    id="sf-photo"
                    type="url"
                    value={form.photoUrl}
                    onChange={(e) => f("photoUrl", e.target.value)}
                    data-ocid="staff-photo-input"
                  />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="sf-order">Display Order</Label>
                  <Input
                    id="sf-order"
                    type="number"
                    min="0"
                    value={Number(form.order)}
                    onChange={(e) => f("order", BigInt(e.target.value || "0"))}
                    data-ocid="staff-order-input"
                  />
                </div>
              </div>

              <LangTabs>
                {(lang) => {
                  const cap = lang.charAt(0).toUpperCase() + lang.slice(1);
                  return (
                    <div className="space-y-4">
                      <div className="space-y-1.5">
                        <Label>
                          Full Name {lang === "en" ? "*" : "(optional)"}
                        </Label>
                        <Input
                          required={lang === "en"}
                          placeholder={langPlaceholder(lang, "full name")}
                          value={
                            form[`name${cap}` as "nameEn" | "nameHi" | "namePa"]
                          }
                          onChange={(e) =>
                            f(
                              `name${cap}` as keyof FormState,
                              e.target.value as FormState[keyof FormState],
                            )
                          }
                          data-ocid={`staff-name-${lang}`}
                        />
                      </div>
                      <div className="space-y-1.5">
                        <Label>
                          Designation {lang === "en" ? "*" : "(optional)"}
                        </Label>
                        <Input
                          required={lang === "en"}
                          placeholder={langPlaceholder(lang, "designation")}
                          value={
                            form[
                              `designation${cap}` as
                                | "designationEn"
                                | "designationHi"
                                | "designationPa"
                            ]
                          }
                          onChange={(e) =>
                            f(
                              `designation${cap}` as keyof FormState,
                              e.target.value as FormState[keyof FormState],
                            )
                          }
                          data-ocid={`staff-desig-${lang}`}
                        />
                      </div>
                      <div className="space-y-1.5">
                        <Label>Subject</Label>
                        <Input
                          placeholder={langPlaceholder(lang, "subject")}
                          value={
                            form[
                              `subject${cap}` as
                                | "subjectEn"
                                | "subjectHi"
                                | "subjectPa"
                            ]
                          }
                          onChange={(e) =>
                            f(
                              `subject${cap}` as keyof FormState,
                              e.target.value as FormState[keyof FormState],
                            )
                          }
                          data-ocid={`staff-subject-${lang}`}
                        />
                      </div>
                    </div>
                  );
                }}
              </LangTabs>

              <div className="flex gap-2 pt-2">
                <Button
                  type="submit"
                  className="bg-primary text-primary-foreground hover:bg-primary/90"
                  disabled={addStaff.isPending || updateStaff.isPending}
                  data-ocid="staff-save-btn"
                >
                  {editing ? "Update" : "Add"} Member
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

        <div className="space-y-3" data-ocid="staff-admin-list">
          {sorted.length === 0 ? (
            <p className="text-muted-foreground text-sm text-center py-8">
              No staff members yet.
            </p>
          ) : (
            sorted.map((m) => (
              <div
                key={m.id.toString()}
                className="flex items-center gap-4 bg-card border border-border rounded p-4 card-shadow"
                data-ocid={`staff-row-${m.id}`}
              >
                {m.photoUrl ? (
                  <img
                    src={m.photoUrl}
                    alt={m.nameEn}
                    className="w-12 h-12 rounded-full object-cover border border-border flex-shrink-0"
                  />
                ) : (
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <Users className="w-5 h-5 text-primary/40" />
                  </div>
                )}
                <div className="min-w-0 flex-1">
                  <p className="font-semibold text-foreground text-sm">
                    {m.nameEn}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {m.designationEn}
                    {m.subjectEn ? ` · ${m.subjectEn}` : ""}
                  </p>
                </div>
                <div className="flex gap-1 flex-shrink-0">
                  <Button
                    size="icon"
                    variant="ghost"
                    onClick={() => openEdit(m)}
                    aria-label="Edit"
                    data-ocid={`edit-staff-${m.id}`}
                  >
                    <Pencil className="w-4 h-4" />
                  </Button>
                  <Button
                    size="icon"
                    variant="ghost"
                    className="text-destructive hover:text-destructive"
                    onClick={() => setDeleteTarget(m.id)}
                    aria-label="Delete"
                    data-ocid={`delete-staff-${m.id}`}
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
            <AlertDialogTitle>Delete Staff Member?</AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleDelete}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
              data-ocid="confirm-delete-staff"
            >
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </ProtectedRoute>
  );
}
