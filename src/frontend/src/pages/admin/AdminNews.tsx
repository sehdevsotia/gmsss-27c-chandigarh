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
import { Badge } from "@/components/ui/badge";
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
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import { Pencil, Plus, Trash2 } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import type { NewsItem } from "../../backend.d.ts";
import { AdminLayout } from "../../components/AdminLayout";
import { ProtectedRoute } from "../../components/ProtectedRoute";
import { LangTabs, langPlaceholder } from "../../components/admin/LangTabs";
import {
  useAddNews,
  useDeleteNews,
  useNews,
  useUpdateNews,
} from "../../hooks/useBackend";

type ItemType = "news" | "notice" | "circular";

const TYPE_LABELS: Record<ItemType, string> = {
  news: "News",
  notice: "Notice",
  circular: "Circular",
};

const TYPE_BADGE_STYLE: Record<ItemType, string> = {
  news: "bg-primary/10 text-primary border-primary/20",
  notice: "bg-accent/20 text-amber-800 border-accent/30",
  circular: "bg-secondary/30 text-secondary-foreground border-secondary/40",
};

// Type is encoded as prefix in titleEn
function detectType(titleEn: string): ItemType {
  if (titleEn.startsWith("[Circular]")) return "circular";
  if (titleEn.startsWith("[Notice]")) return "notice";
  return "news";
}

const TYPE_PREFIX: Record<ItemType, string> = {
  news: "",
  notice: "[Notice] ",
  circular: "[Circular] ",
};

function stripPrefix(title: string): string {
  return title.replace(/^\[Notice\]\s*/, "").replace(/^\[Circular\]\s*/, "");
}

interface FormState {
  titleEn: string;
  titleHi: string;
  titlePa: string;
  descriptionEn: string;
  descriptionHi: string;
  descriptionPa: string;
  type: ItemType;
  date: string;
  isPublished: boolean;
}

const emptyForm = (): FormState => ({
  titleEn: "",
  titleHi: "",
  titlePa: "",
  descriptionEn: "",
  descriptionHi: "",
  descriptionPa: "",
  type: "news",
  date: new Date().toISOString().split("T")[0],
  isPublished: true,
});

export default function AdminNews() {
  const { data: news } = useNews();
  const addNews = useAddNews();
  const updateNews = useUpdateNews();
  const deleteNews = useDeleteNews();

  const [editing, setEditing] = useState<NewsItem | null>(null);
  const [form, setForm] = useState<FormState>(emptyForm());
  const [showForm, setShowForm] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<bigint | null>(null);
  const [filterType, setFilterType] = useState<ItemType | "all">("all");

  function f(field: keyof FormState, value: string | boolean) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  function openAdd() {
    setEditing(null);
    setForm(emptyForm());
    setShowForm(true);
  }

  function openEdit(item: NewsItem) {
    setEditing(item);
    const type = detectType(item.titleEn);
    setForm({
      titleEn: stripPrefix(item.titleEn),
      titleHi: item.titleHi,
      titlePa: item.titlePa,
      descriptionEn: item.descriptionEn,
      descriptionHi: item.descriptionHi,
      descriptionPa: item.descriptionPa,
      type,
      date: item.date,
      isPublished: item.isPublished,
    });
    setShowForm(true);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const prefix = TYPE_PREFIX[form.type];
    const payload: NewsItem = {
      id: editing?.id ?? BigInt(0),
      titleEn: prefix + form.titleEn,
      titleHi: form.titleHi,
      titlePa: form.titlePa,
      descriptionEn: form.descriptionEn,
      descriptionHi: form.descriptionHi,
      descriptionPa: form.descriptionPa,
      date: form.date,
      isPublished: form.isPublished,
    };
    try {
      if (editing) {
        await updateNews.mutateAsync(payload);
        toast.success("Item updated.");
      } else {
        await addNews.mutateAsync(payload);
        toast.success("Item added.");
      }
      setShowForm(false);
    } catch {
      toast.error("Failed to save. Please try again.");
    }
  }

  async function handleDelete() {
    if (deleteTarget === null) return;
    try {
      await deleteNews.mutateAsync(deleteTarget);
      toast.success("Item deleted.");
    } catch {
      toast.error("Delete failed.");
    }
    setDeleteTarget(null);
  }

  const sorted = [...(news ?? [])].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime(),
  );
  const filtered =
    filterType === "all"
      ? sorted
      : sorted.filter((item) => detectType(item.titleEn) === filterType);

  return (
    <ProtectedRoute>
      <AdminLayout title="News, Notices & Circulars">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
          <div className="flex items-center gap-2">
            <Label htmlFor="news-filter" className="text-sm whitespace-nowrap">
              Filter by type:
            </Label>
            <Select
              value={filterType}
              onValueChange={(v) => setFilterType(v as ItemType | "all")}
            >
              <SelectTrigger
                id="news-filter"
                className="w-36"
                data-ocid="news-type-filter"
              >
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Types</SelectItem>
                <SelectItem value="news">News</SelectItem>
                <SelectItem value="notice">Notices</SelectItem>
                <SelectItem value="circular">Circulars</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <Button
            onClick={openAdd}
            className="bg-primary text-primary-foreground hover:bg-primary/90"
            data-ocid="add-news-btn"
          >
            <Plus className="w-4 h-4 mr-2" /> Add Item
          </Button>
        </div>

        {showForm && (
          <div
            className="bg-card border border-border rounded p-6 mb-6 card-shadow"
            data-ocid="news-form"
          >
            <h3 className="font-display font-bold text-primary text-lg mb-4">
              {editing ? "Edit" : "Add"} News / Notice / Circular
            </h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <Label>Type *</Label>
                  <Select value={form.type} onValueChange={(v) => f("type", v)}>
                    <SelectTrigger data-ocid="news-type-select">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="news">News</SelectItem>
                      <SelectItem value="notice">Notice</SelectItem>
                      <SelectItem value="circular">Circular</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="news-date">Date *</Label>
                  <Input
                    id="news-date"
                    type="date"
                    required
                    value={form.date}
                    onChange={(e) => f("date", e.target.value)}
                    data-ocid="news-date-input"
                  />
                </div>
              </div>

              <LangTabs>
                {(lang) => (
                  <div className="space-y-4">
                    <div className="space-y-1.5">
                      <Label>Title {lang === "en" ? "*" : "(optional)"}</Label>
                      <Input
                        required={lang === "en"}
                        placeholder={langPlaceholder(lang, "title")}
                        value={
                          form[
                            `title${lang.charAt(0).toUpperCase() + lang.slice(1)}` as
                              | "titleEn"
                              | "titleHi"
                              | "titlePa"
                          ]
                        }
                        onChange={(e) =>
                          f(
                            `title${lang.charAt(0).toUpperCase() + lang.slice(1)}` as keyof FormState,
                            e.target.value,
                          )
                        }
                        data-ocid={`news-title-${lang}`}
                      />
                    </div>
                    <div className="space-y-1.5">
                      <Label>Description</Label>
                      <Textarea
                        rows={3}
                        placeholder={langPlaceholder(lang, "description")}
                        value={
                          form[
                            `description${lang.charAt(0).toUpperCase() + lang.slice(1)}` as
                              | "descriptionEn"
                              | "descriptionHi"
                              | "descriptionPa"
                          ]
                        }
                        onChange={(e) =>
                          f(
                            `description${lang.charAt(0).toUpperCase() + lang.slice(1)}` as keyof FormState,
                            e.target.value,
                          )
                        }
                        data-ocid={`news-desc-${lang}`}
                      />
                    </div>
                  </div>
                )}
              </LangTabs>

              <div className="flex items-center gap-2">
                <Switch
                  checked={form.isPublished}
                  onCheckedChange={(v) => f("isPublished", v)}
                  id="news-published"
                  data-ocid="news-published-toggle"
                />
                <Label htmlFor="news-published">
                  Published (visible on website)
                </Label>
              </div>
              <div className="flex gap-2 pt-2">
                <Button
                  type="submit"
                  className="bg-primary text-primary-foreground hover:bg-primary/90"
                  disabled={addNews.isPending || updateNews.isPending}
                  data-ocid="news-save-btn"
                >
                  {editing ? "Update" : "Add"} Item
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

        <div className="space-y-3" data-ocid="news-admin-list">
          {filtered.length === 0 ? (
            <p className="text-muted-foreground text-sm text-center py-8">
              No items found. Add your first one above.
            </p>
          ) : (
            filtered.map((item) => {
              const type = detectType(item.titleEn);
              const displayTitle = stripPrefix(item.titleEn);
              return (
                <div
                  key={item.id.toString()}
                  className="flex items-start justify-between gap-4 bg-card border border-border rounded p-4 card-shadow"
                  data-ocid={`news-row-${item.id}`}
                >
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2 flex-wrap mb-1">
                      <Badge
                        variant="outline"
                        className={`text-xs capitalize ${TYPE_BADGE_STYLE[type]}`}
                      >
                        {TYPE_LABELS[type]}
                      </Badge>
                      <span
                        className={`text-xs px-1.5 py-0.5 rounded font-medium ${item.isPublished ? "bg-green-100 text-green-700" : "bg-muted text-muted-foreground"}`}
                      >
                        {item.isPublished ? "Published" : "Draft"}
                      </span>
                    </div>
                    <p className="font-semibold text-foreground text-sm">
                      {displayTitle}
                    </p>
                    <p className="text-xs text-muted-foreground mt-0.5">
                      {item.date}
                    </p>
                  </div>
                  <div className="flex gap-1 flex-shrink-0">
                    <Button
                      size="icon"
                      variant="ghost"
                      onClick={() => openEdit(item)}
                      aria-label="Edit item"
                      data-ocid={`edit-news-${item.id}`}
                    >
                      <Pencil className="w-4 h-4" />
                    </Button>
                    <Button
                      size="icon"
                      variant="ghost"
                      className="text-destructive hover:text-destructive"
                      onClick={() => setDeleteTarget(item.id)}
                      aria-label="Delete item"
                      data-ocid={`delete-news-${item.id}`}
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </AdminLayout>

      <AlertDialog
        open={deleteTarget !== null}
        onOpenChange={(open) => !open && setDeleteTarget(null)}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Item?</AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleDelete}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
              data-ocid="confirm-delete-news"
            >
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </ProtectedRoute>
  );
}
