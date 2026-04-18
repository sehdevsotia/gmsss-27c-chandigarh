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
import type { Event } from "../../backend.d.ts";
import { AdminLayout } from "../../components/AdminLayout";
import { ProtectedRoute } from "../../components/ProtectedRoute";
import { LangTabs, langPlaceholder } from "../../components/admin/LangTabs";
import {
  useAddEvent,
  useDeleteEvent,
  useEvents,
  useUpdateEvent,
} from "../../hooks/useBackend";

interface FormState {
  titleEn: string;
  titleHi: string;
  titlePa: string;
  descriptionEn: string;
  descriptionHi: string;
  descriptionPa: string;
  date: string;
  status: string;
  imageUrl?: string;
}

const emptyForm = (): FormState => ({
  titleEn: "",
  titleHi: "",
  titlePa: "",
  descriptionEn: "",
  descriptionHi: "",
  descriptionPa: "",
  date: new Date().toISOString().split("T")[0],
  status: "upcoming",
  imageUrl: undefined,
});

export default function AdminEvents() {
  const { data: events } = useEvents();
  const addEvent = useAddEvent();
  const updateEvent = useUpdateEvent();
  const deleteEvent = useDeleteEvent();

  const [editing, setEditing] = useState<Event | null>(null);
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

  function openEdit(item: Event) {
    setEditing(item);
    setForm({
      titleEn: item.titleEn,
      titleHi: item.titleHi,
      titlePa: item.titlePa,
      descriptionEn: item.descriptionEn,
      descriptionHi: item.descriptionHi,
      descriptionPa: item.descriptionPa,
      date: item.date,
      status: item.status,
      imageUrl: item.imageUrl,
    });
    setShowForm(true);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const payload: Event = {
      id: editing?.id ?? BigInt(0),
      titleEn: form.titleEn,
      titleHi: form.titleHi,
      titlePa: form.titlePa,
      descriptionEn: form.descriptionEn,
      descriptionHi: form.descriptionHi,
      descriptionPa: form.descriptionPa,
      date: form.date,
      status: form.status,
      imageUrl: form.imageUrl,
    };
    try {
      if (editing) {
        await updateEvent.mutateAsync(payload);
        toast.success("Event updated.");
      } else {
        await addEvent.mutateAsync(payload);
        toast.success("Event added.");
      }
      setShowForm(false);
    } catch {
      toast.error("Failed to save.");
    }
  }

  async function handleDelete() {
    if (deleteTarget === null) return;
    try {
      await deleteEvent.mutateAsync(deleteTarget);
      toast.success("Event deleted.");
    } catch {
      toast.error("Delete failed.");
    }
    setDeleteTarget(null);
  }

  const sorted = [...(events ?? [])].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime(),
  );

  return (
    <ProtectedRoute>
      <AdminLayout title="Events">
        <div className="flex justify-end mb-6">
          <Button
            onClick={openAdd}
            className="bg-primary text-primary-foreground hover:bg-primary/90"
            data-ocid="add-event-btn"
          >
            <Plus className="w-4 h-4 mr-2" /> Add Event
          </Button>
        </div>

        {showForm && (
          <div
            className="bg-card border border-border rounded p-6 mb-6 card-shadow"
            data-ocid="event-form"
          >
            <h3 className="font-display font-bold text-primary text-lg mb-4">
              {editing ? "Edit" : "Add"} Event
            </h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <Label htmlFor="ev-date">Date *</Label>
                  <Input
                    id="ev-date"
                    type="date"
                    required
                    value={form.date}
                    onChange={(e) => f("date", e.target.value)}
                    data-ocid="event-date-input"
                  />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="ev-status">Status</Label>
                  <Select
                    value={form.status}
                    onValueChange={(v) => f("status", v)}
                  >
                    <SelectTrigger
                      id="ev-status"
                      data-ocid="event-status-select"
                    >
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="upcoming">Upcoming</SelectItem>
                      <SelectItem value="completed">Completed</SelectItem>
                      <SelectItem value="cancelled">Cancelled</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <LangTabs>
                {(lang) => {
                  const cap = lang.charAt(0).toUpperCase() + lang.slice(1);
                  return (
                    <div className="space-y-4">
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
                          data-ocid={`event-title-${lang}`}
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
                              `description${cap}` as keyof FormState,
                              e.target.value as FormState[keyof FormState],
                            )
                          }
                          data-ocid={`event-desc-${lang}`}
                        />
                      </div>
                    </div>
                  );
                }}
              </LangTabs>

              <div className="space-y-1.5">
                <Label htmlFor="ev-img">Image URL (optional)</Label>
                <Input
                  id="ev-img"
                  type="url"
                  value={form.imageUrl ?? ""}
                  onChange={(e) => f("imageUrl", e.target.value || undefined)}
                  data-ocid="event-img-input"
                />
              </div>
              <div className="flex gap-2 pt-2">
                <Button
                  type="submit"
                  className="bg-primary text-primary-foreground hover:bg-primary/90"
                  disabled={addEvent.isPending || updateEvent.isPending}
                  data-ocid="event-save-btn"
                >
                  {editing ? "Update" : "Add"} Event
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

        <div className="space-y-3" data-ocid="events-admin-list">
          {sorted.length === 0 ? (
            <p className="text-muted-foreground text-sm text-center py-8">
              No events yet.
            </p>
          ) : (
            sorted.map((item) => (
              <div
                key={item.id.toString()}
                className="flex items-start justify-between gap-4 bg-card border border-border rounded p-4 card-shadow"
                data-ocid={`event-row-${item.id}`}
              >
                <div className="min-w-0">
                  <p className="font-semibold text-foreground text-sm">
                    {item.titleEn}
                  </p>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    {item.date} · {item.status}
                  </p>
                </div>
                <div className="flex gap-1 flex-shrink-0">
                  <Button
                    size="icon"
                    variant="ghost"
                    onClick={() => openEdit(item)}
                    aria-label="Edit event"
                    data-ocid={`edit-event-${item.id}`}
                  >
                    <Pencil className="w-4 h-4" />
                  </Button>
                  <Button
                    size="icon"
                    variant="ghost"
                    className="text-destructive hover:text-destructive"
                    onClick={() => setDeleteTarget(item.id)}
                    aria-label="Delete event"
                    data-ocid={`delete-event-${item.id}`}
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
            <AlertDialogTitle>Delete Event?</AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleDelete}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
              data-ocid="confirm-delete-event"
            >
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </ProtectedRoute>
  );
}
