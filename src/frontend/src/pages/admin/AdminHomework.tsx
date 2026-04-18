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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Pencil, Plus, Trash2 } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import type { HomeworkItem } from "../../backend.d.ts";
import { AdminLayout } from "../../components/AdminLayout";
import { ProtectedRoute } from "../../components/ProtectedRoute";
import { LangTabs, langPlaceholder } from "../../components/admin/LangTabs";
import {
  useAddHomework,
  useDeleteHomework,
  useHomework,
  useUpdateHomework,
} from "../../hooks/useBackend";
import { CLASS_LEVELS } from "../../types/school";

const today = new Date().toISOString().split("T")[0];

interface FormState {
  className: string;
  subjectEn: string;
  subjectHi: string;
  subjectPa: string;
  titleEn: string;
  titleHi: string;
  titlePa: string;
  descriptionEn: string;
  descriptionHi: string;
  descriptionPa: string;
  dateAssigned: string;
  dueDate: string;
}

const emptyForm = (): FormState => ({
  className: CLASS_LEVELS[0],
  subjectEn: "",
  subjectHi: "",
  subjectPa: "",
  titleEn: "",
  titleHi: "",
  titlePa: "",
  descriptionEn: "",
  descriptionHi: "",
  descriptionPa: "",
  dateAssigned: today,
  dueDate: today,
});

export default function AdminHomework() {
  const { data: homework } = useHomework();
  const addHw = useAddHomework();
  const updateHw = useUpdateHomework();
  const deleteHw = useDeleteHomework();

  const [editing, setEditing] = useState<HomeworkItem | null>(null);
  const [form, setForm] = useState<FormState>(emptyForm());
  const [showForm, setShowForm] = useState(false);
  const [filterClass, setFilterClass] = useState<string>("all");
  const [deleteTarget, setDeleteTarget] = useState<bigint | null>(null);

  function f<K extends keyof FormState>(field: K, value: FormState[K]) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  function openAdd() {
    setEditing(null);
    setForm(emptyForm());
    setShowForm(true);
  }

  function openEdit(item: HomeworkItem) {
    setEditing(item);
    setForm({
      className: item.className,
      subjectEn: item.subjectEn,
      subjectHi: item.subjectHi,
      subjectPa: item.subjectPa,
      titleEn: item.titleEn,
      titleHi: item.titleHi,
      titlePa: item.titlePa,
      descriptionEn: item.descriptionEn,
      descriptionHi: item.descriptionHi,
      descriptionPa: item.descriptionPa,
      dateAssigned: item.dateAssigned,
      dueDate: item.dueDate,
    });
    setShowForm(true);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const payload: HomeworkItem = {
      id: editing?.id ?? BigInt(0),
      ...form,
    };
    try {
      if (editing) {
        await updateHw.mutateAsync(payload);
        toast.success("Homework updated.");
      } else {
        await addHw.mutateAsync(payload);
        toast.success("Homework added.");
      }
      setShowForm(false);
    } catch {
      toast.error("Failed to save.");
    }
  }

  async function handleDelete() {
    if (deleteTarget === null) return;
    try {
      await deleteHw.mutateAsync(deleteTarget);
      toast.success("Homework deleted.");
    } catch {
      toast.error("Delete failed.");
    }
    setDeleteTarget(null);
  }

  const filtered = (homework ?? [])
    .filter((h) => filterClass === "all" || h.className === filterClass)
    .sort(
      (a, b) =>
        new Date(b.dateAssigned).getTime() - new Date(a.dateAssigned).getTime(),
    );

  return (
    <ProtectedRoute>
      <AdminLayout title="Homework">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
          <div className="flex items-center gap-2">
            <Label htmlFor="hw-filter" className="text-sm">
              Filter by class:
            </Label>
            <Select value={filterClass} onValueChange={setFilterClass}>
              <SelectTrigger
                id="hw-filter"
                className="w-36"
                data-ocid="homework-class-filter"
              >
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Classes</SelectItem>
                {CLASS_LEVELS.map((c) => (
                  <SelectItem key={c} value={c}>
                    {c}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <Button
            onClick={openAdd}
            className="bg-primary text-primary-foreground hover:bg-primary/90"
            data-ocid="add-homework-btn"
          >
            <Plus className="w-4 h-4 mr-2" /> Add Homework
          </Button>
        </div>

        {showForm && (
          <div
            className="bg-card border border-border rounded p-6 mb-6 card-shadow"
            data-ocid="homework-form"
          >
            <h3 className="font-display font-bold text-primary text-lg mb-4">
              {editing ? "Edit" : "Add"} Homework
            </h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <Label>Class *</Label>
                  <Select
                    value={form.className}
                    onValueChange={(v) => f("className", v)}
                  >
                    <SelectTrigger data-ocid="hw-class-select">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {CLASS_LEVELS.map((c) => (
                        <SelectItem key={c} value={c}>
                          {c}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="hw-assigned">Date Assigned *</Label>
                  <Input
                    id="hw-assigned"
                    type="date"
                    required
                    value={form.dateAssigned}
                    onChange={(e) => f("dateAssigned", e.target.value)}
                    data-ocid="hw-assigned-input"
                  />
                </div>
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="hw-due">Due Date *</Label>
                <Input
                  id="hw-due"
                  type="date"
                  required
                  value={form.dueDate}
                  onChange={(e) => f("dueDate", e.target.value)}
                  data-ocid="hw-due-input"
                />
              </div>

              <LangTabs>
                {(lang) => {
                  const cap = lang.charAt(0).toUpperCase() + lang.slice(1);
                  return (
                    <div className="space-y-4">
                      <div className="space-y-1.5">
                        <Label>
                          Subject {lang === "en" ? "*" : "(optional)"}
                        </Label>
                        <Input
                          required={lang === "en"}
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
                          data-ocid={`hw-subject-${lang}`}
                        />
                      </div>
                      <div className="space-y-1.5">
                        <Label>
                          Title {lang === "en" ? "*" : "(optional)"}
                        </Label>
                        <Input
                          required={lang === "en"}
                          placeholder={langPlaceholder(lang, "title")}
                          value={
                            form[
                              `title${cap}` as "titleEn" | "titleHi" | "titlePa"
                            ]
                          }
                          onChange={(e) =>
                            f(
                              `title${cap}` as keyof FormState,
                              e.target.value as FormState[keyof FormState],
                            )
                          }
                          data-ocid={`hw-title-${lang}`}
                        />
                      </div>
                      <div className="space-y-1.5">
                        <Label>Description</Label>
                        <Textarea
                          rows={2}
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
                              `description${cap}` as keyof FormState,
                              e.target.value as FormState[keyof FormState],
                            )
                          }
                          data-ocid={`hw-desc-${lang}`}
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
                  disabled={addHw.isPending || updateHw.isPending}
                  data-ocid="hw-save-btn"
                >
                  {editing ? "Update" : "Add"} Homework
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

        <div className="space-y-3" data-ocid="homework-admin-list">
          {filtered.length === 0 ? (
            <p className="text-muted-foreground text-sm text-center py-8">
              No homework items
              {filterClass !== "all" ? ` for ${filterClass}` : ""}.
            </p>
          ) : (
            filtered.map((item) => (
              <div
                key={item.id.toString()}
                className="flex items-start justify-between gap-4 bg-card border border-border rounded p-4 card-shadow"
                data-ocid={`hw-row-${item.id}`}
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-2 mb-0.5 flex-wrap">
                    <span className="text-xs font-semibold text-accent bg-accent/10 rounded px-1.5 py-0.5">
                      {item.className}
                    </span>
                    <span className="text-xs text-muted-foreground">
                      {item.subjectEn}
                    </span>
                  </div>
                  <p className="font-semibold text-foreground text-sm">
                    {item.titleEn}
                  </p>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    Due:{" "}
                    {new Date(item.dueDate).toLocaleDateString("en-IN", {
                      day: "numeric",
                      month: "short",
                      year: "numeric",
                    })}
                  </p>
                </div>
                <div className="flex gap-1 flex-shrink-0">
                  <Button
                    size="icon"
                    variant="ghost"
                    onClick={() => openEdit(item)}
                    aria-label="Edit"
                    data-ocid={`edit-hw-${item.id}`}
                  >
                    <Pencil className="w-4 h-4" />
                  </Button>
                  <Button
                    size="icon"
                    variant="ghost"
                    className="text-destructive hover:text-destructive"
                    onClick={() => setDeleteTarget(item.id)}
                    aria-label="Delete"
                    data-ocid={`delete-hw-${item.id}`}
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
            <AlertDialogTitle>Delete Homework Item?</AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleDelete}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
              data-ocid="confirm-delete-hw"
            >
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </ProtectedRoute>
  );
}
