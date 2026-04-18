import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import { Textarea } from "@/components/ui/textarea";
import {
  ArrowDown,
  ArrowUp,
  Edit2,
  Plus,
  Save,
  Star,
  Trash2,
  X,
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import type { Highlight } from "../../backend.d.ts";
import { AdminLayout } from "../../components/AdminLayout";
import { LangTabs, langPlaceholder } from "../../components/admin/LangTabs";
import {
  useAddHighlight,
  useDeleteHighlight,
  useHighlights,
  useReorderHighlights,
  useUpdateHighlight,
} from "../../hooks/useBackend";

interface HForm {
  icon: string;
  titleEn: string;
  titleHi: string;
  titlePa: string;
  valueEn: string;
  valueHi: string;
  valuePa: string;
  descriptionEn: string;
  descriptionHi: string;
  descriptionPa: string;
}

const BLANK: HForm = {
  icon: "Award",
  titleEn: "",
  titleHi: "",
  titlePa: "",
  valueEn: "",
  valueHi: "",
  valuePa: "",
  descriptionEn: "",
  descriptionHi: "",
  descriptionPa: "",
};

function toHighlight(f: HForm, id: string, order: bigint): Highlight {
  return { ...f, id, order };
}

export default function AdminHighlights() {
  const { data: highlights, isLoading } = useHighlights();
  const addHighlight = useAddHighlight();
  const updateHighlight = useUpdateHighlight();
  const deleteHighlight = useDeleteHighlight();
  const reorderHighlights = useReorderHighlights();

  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<HForm>(BLANK);
  const [showAdd, setShowAdd] = useState(false);
  const [addForm, setAddForm] = useState<HForm>(BLANK);

  const sorted = [...(highlights ?? [])].sort((a, b) =>
    a.order < b.order ? -1 : a.order > b.order ? 1 : 0,
  );

  function startEdit(h: Highlight) {
    setEditingId(h.id);
    setForm({
      icon: h.icon,
      titleEn: h.titleEn,
      titleHi: h.titleHi,
      titlePa: h.titlePa,
      valueEn: h.valueEn,
      valueHi: h.valueHi,
      valuePa: h.valuePa,
      descriptionEn: h.descriptionEn,
      descriptionHi: h.descriptionHi,
      descriptionPa: h.descriptionPa,
    });
  }

  async function saveEdit(h: Highlight) {
    try {
      await updateHighlight.mutateAsync(toHighlight(form, h.id, h.order));
      toast.success("Highlight updated");
      setEditingId(null);
    } catch {
      toast.error("Failed to update highlight");
    }
  }

  async function handleDelete(id: string) {
    if (!confirm("Delete this highlight?")) return;
    try {
      await deleteHighlight.mutateAsync(id);
      toast.success("Highlight deleted");
    } catch {
      toast.error("Failed to delete highlight");
    }
  }

  async function handleAdd() {
    if (!addForm.titleEn.trim() || !addForm.valueEn.trim()) {
      toast.error("Title (EN) and Value (EN) are required");
      return;
    }
    try {
      await addHighlight.mutateAsync(toHighlight(addForm, "", BigInt(0)));
      toast.success("Highlight added");
      setShowAdd(false);
      setAddForm(BLANK);
    } catch {
      toast.error("Failed to add highlight");
    }
  }

  async function moveItem(idx: number, dir: -1 | 1) {
    const newList = [...sorted];
    const target = idx + dir;
    if (target < 0 || target >= newList.length) return;
    [newList[idx], newList[target]] = [newList[target], newList[idx]];
    try {
      await reorderHighlights.mutateAsync(newList.map((h) => h.id));
      toast.success("Order saved");
    } catch {
      toast.error("Failed to reorder");
    }
  }

  return (
    <AdminLayout title="School Highlights">
      <div className="space-y-6">
        <p className="text-sm text-muted-foreground">
          Manage the highlights shown on the homepage (e.g. Founded year,
          Classes, Affiliation).
        </p>

        {/* Add New */}
        {!showAdd ? (
          <Button
            onClick={() => {
              setShowAdd(true);
              setAddForm(BLANK);
            }}
            className="bg-accent text-primary hover:bg-accent/90 font-semibold border border-primary/20"
            data-ocid="highlights.add_button"
          >
            <Plus className="w-4 h-4 mr-2" /> Add Highlight
          </Button>
        ) : (
          <div className="bg-card border border-border rounded-lg p-5 shadow-sm">
            <h3 className="font-semibold text-primary mb-4 text-sm uppercase tracking-wide">
              New Highlight
            </h3>
            <HighlightForm
              values={addForm}
              onChange={setAddForm}
              onSave={handleAdd}
              onCancel={() => {
                setShowAdd(false);
                setAddForm(BLANK);
              }}
              saving={addHighlight.isPending}
              ocidPrefix="highlights.add"
            />
          </div>
        )}

        {/* List */}
        {isLoading ? (
          <div className="space-y-3">
            {[1, 2, 3].map((k) => (
              <Skeleton key={k} className="h-24 w-full" />
            ))}
          </div>
        ) : sorted.length === 0 ? (
          <div
            className="text-center py-16 border-2 border-dashed border-border rounded-lg"
            data-ocid="highlights.empty_state"
          >
            <Star className="w-10 h-10 mx-auto mb-3 text-muted-foreground/40" />
            <p className="text-muted-foreground font-medium">
              No highlights yet.
            </p>
            <p className="text-sm text-muted-foreground mt-1">
              Click "Add Highlight" to create your first entry.
            </p>
          </div>
        ) : (
          <div className="space-y-3" data-ocid="highlights.list">
            {sorted.map((h, idx) => (
              <div
                key={h.id}
                className="bg-card border border-border rounded-lg p-4 shadow-sm"
                data-ocid={`highlights.item.${idx + 1}`}
              >
                {editingId === h.id ? (
                  <HighlightForm
                    values={form}
                    onChange={setForm}
                    onSave={() => saveEdit(h)}
                    onCancel={() => setEditingId(null)}
                    saving={updateHighlight.isPending}
                    ocidPrefix={`highlights.edit.${idx + 1}`}
                  />
                ) : (
                  <div className="flex items-start gap-4">
                    <div
                      className="w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0 text-xs font-bold"
                      style={{
                        background: "rgba(26,58,107,0.1)",
                        color: "#1a3a6b",
                      }}
                    >
                      {h.icon}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold text-foreground">
                        {h.titleEn}
                      </p>
                      <p
                        className="text-lg font-bold"
                        style={{ color: "#c9a84c" }}
                      >
                        {h.valueEn}
                      </p>
                      {h.descriptionEn && (
                        <p className="text-xs text-muted-foreground mt-0.5">
                          {h.descriptionEn}
                        </p>
                      )}
                    </div>
                    <div className="flex items-center gap-1 flex-shrink-0">
                      <Button
                        size="icon"
                        variant="ghost"
                        className="h-8 w-8"
                        onClick={() => moveItem(idx, -1)}
                        disabled={idx === 0 || reorderHighlights.isPending}
                        aria-label="Move up"
                        data-ocid={`highlights.move_up.${idx + 1}`}
                      >
                        <ArrowUp className="w-4 h-4" />
                      </Button>
                      <Button
                        size="icon"
                        variant="ghost"
                        className="h-8 w-8"
                        onClick={() => moveItem(idx, 1)}
                        disabled={
                          idx === sorted.length - 1 ||
                          reorderHighlights.isPending
                        }
                        aria-label="Move down"
                        data-ocid={`highlights.move_down.${idx + 1}`}
                      >
                        <ArrowDown className="w-4 h-4" />
                      </Button>
                      <Button
                        size="icon"
                        variant="ghost"
                        className="h-8 w-8"
                        onClick={() => startEdit(h)}
                        aria-label="Edit"
                        data-ocid={`highlights.edit_button.${idx + 1}`}
                      >
                        <Edit2 className="w-4 h-4" />
                      </Button>
                      <Button
                        size="icon"
                        variant="ghost"
                        className="h-8 w-8 text-muted-foreground hover:text-destructive"
                        onClick={() => handleDelete(h.id)}
                        aria-label="Delete"
                        data-ocid={`highlights.delete_button.${idx + 1}`}
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

        <div
          className="p-4 rounded-lg border text-xs text-muted-foreground"
          style={{ background: "rgba(26,58,107,0.04)" }}
        >
          <p className="font-semibold mb-1" style={{ color: "#1a3a6b" }}>
            Icon Name Guide
          </p>
          <p>
            Type any Lucide icon name. Examples: Award, GraduationCap, Users,
            BookOpen, Star, Building2, Trophy
          </p>
        </div>
      </div>
    </AdminLayout>
  );
}

function HighlightForm({
  values,
  onChange,
  onSave,
  onCancel,
  saving,
  ocidPrefix,
}: {
  values: HForm;
  onChange: (v: HForm) => void;
  onSave: () => void;
  onCancel: () => void;
  saving: boolean;
  ocidPrefix: string;
}) {
  function f<K extends keyof HForm>(field: K, val: string) {
    onChange({ ...values, [field]: val });
  }

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-3">
        <div>
          <Label className="text-xs font-medium">Icon Name *</Label>
          <Input
            value={values.icon}
            onChange={(e) => f("icon", e.target.value)}
            placeholder="e.g. Award"
            className="mt-1 text-sm"
            data-ocid={`${ocidPrefix}.icon_input`}
          />
        </div>
        <div>{/* spacer */}</div>
      </div>

      <LangTabs>
        {(lang) => {
          const cap = lang.charAt(0).toUpperCase() + lang.slice(1);
          return (
            <div className="space-y-3">
              <div>
                <Label className="text-xs font-medium">
                  Value {lang === "en" ? "*" : "(optional)"}
                </Label>
                <Input
                  value={
                    values[`value${cap}` as "valueEn" | "valueHi" | "valuePa"]
                  }
                  onChange={(e) =>
                    f(`value${cap}` as keyof HForm, e.target.value)
                  }
                  placeholder={langPlaceholder(lang, "value (e.g. 1952)")}
                  className="mt-1 text-sm"
                  data-ocid={`${ocidPrefix}.value_${lang}`}
                />
              </div>
              <div>
                <Label className="text-xs font-medium">
                  Title / Label {lang === "en" ? "*" : "(optional)"}
                </Label>
                <Input
                  value={
                    values[`title${cap}` as "titleEn" | "titleHi" | "titlePa"]
                  }
                  onChange={(e) =>
                    f(`title${cap}` as keyof HForm, e.target.value)
                  }
                  placeholder={langPlaceholder(lang, "title (e.g. Founded)")}
                  className="mt-1 text-sm"
                  data-ocid={`${ocidPrefix}.title_${lang}`}
                />
              </div>
              <div>
                <Label className="text-xs font-medium">Description</Label>
                <Textarea
                  rows={2}
                  value={
                    values[
                      `description${cap}` as
                        | "descriptionEn"
                        | "descriptionHi"
                        | "descriptionPa"
                    ]
                  }
                  onChange={(e) =>
                    f(`description${cap}` as keyof HForm, e.target.value)
                  }
                  placeholder={langPlaceholder(lang, "description")}
                  className="mt-1 text-sm"
                  data-ocid={`${ocidPrefix}.desc_${lang}`}
                />
              </div>
            </div>
          );
        }}
      </LangTabs>

      <div className="flex gap-2 pt-1">
        <Button
          size="sm"
          onClick={onSave}
          disabled={saving}
          className="bg-primary text-primary-foreground hover:bg-primary/90"
          data-ocid={`${ocidPrefix}.save_button`}
        >
          <Save className="w-3.5 h-3.5 mr-1.5" />
          {saving ? "Saving…" : "Save"}
        </Button>
        <Button
          size="sm"
          variant="ghost"
          onClick={onCancel}
          data-ocid={`${ocidPrefix}.cancel_button`}
        >
          <X className="w-3.5 h-3.5 mr-1.5" /> Cancel
        </Button>
      </div>
    </div>
  );
}
