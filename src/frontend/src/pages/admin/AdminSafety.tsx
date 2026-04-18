import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import { Switch } from "@/components/ui/switch";
import { Edit2, FileText, Plus, Trash2 } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { AdminLayout } from "../../components/AdminLayout";
import { ProtectedRoute } from "../../components/ProtectedRoute";
import { LangTabs, langPlaceholder } from "../../components/admin/LangTabs";
import {
  useAddSafetyDoc,
  useDeleteSafetyDoc,
  useSafetyDocuments,
  useUpdateSafetyDoc,
} from "../../hooks/useBackend";

interface DocForm {
  titleEn: string;
  titleHi: string;
  titlePa: string;
  url: string;
  year: string;
}

const emptyDocForm = (): DocForm => ({
  titleEn: "",
  titleHi: "",
  titlePa: "",
  url: "",
  year: "",
});

export default function AdminSafety() {
  const { data: docs, isLoading } = useSafetyDocuments();
  const addDoc = useAddSafetyDoc();
  const updateDoc = useUpdateSafetyDoc();
  const deleteDoc = useDeleteSafetyDoc();

  const [editingId, setEditingId] = useState<bigint | null>(null);
  const [form, setForm] = useState<DocForm>(emptyDocForm());
  const [showAdd, setShowAdd] = useState(false);

  function f<K extends keyof DocForm>(field: K, value: string) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  function handleAdd() {
    if (!form.titleEn.trim() || !form.url.trim()) {
      toast.error("English title and PDF URL are required");
      return;
    }
    const nextOrder = BigInt((docs ?? []).length + 1);
    addDoc.mutate(
      {
        titleEn: form.titleEn.trim(),
        titleHi: form.titleHi.trim(),
        titlePa: form.titlePa.trim(),
        url: form.url.trim(),
        enabled: true,
        order: nextOrder,
        year: form.year.trim(),
      },
      {
        onSuccess: () => {
          toast.success("Safety document added");
          setForm(emptyDocForm());
          setShowAdd(false);
        },
        onError: () => toast.error("Failed to add document"),
      },
    );
  }

  function handleUpdate(id: bigint) {
    const doc = (docs ?? []).find((d) => d.id === id);
    if (!doc) return;
    updateDoc.mutate(
      {
        id,
        titleEn: form.titleEn || doc.titleEn,
        titleHi: form.titleHi,
        titlePa: form.titlePa,
        url: form.url || doc.url,
        enabled: doc.enabled,
        order: doc.order,
        year: form.year,
      },
      {
        onSuccess: () => {
          toast.success("Document updated");
          setEditingId(null);
          setForm(emptyDocForm());
        },
        onError: () => toast.error("Failed to update"),
      },
    );
  }

  function handleDelete(id: bigint, title: string) {
    if (!confirm(`Delete safety document "${title}"?`)) return;
    deleteDoc.mutate(id, {
      onSuccess: () => toast.success("Document deleted"),
      onError: () => toast.error("Failed to delete"),
    });
  }

  function toggleEnabled(doc: {
    id: bigint;
    titleEn: string;
    titleHi: string;
    titlePa: string;
    url: string;
    enabled: boolean;
    order: bigint;
    year?: string;
  }) {
    updateDoc.mutate(
      {
        id: doc.id,
        titleEn: doc.titleEn,
        titleHi: doc.titleHi,
        titlePa: doc.titlePa,
        url: doc.url,
        enabled: !doc.enabled,
        order: doc.order,
        year: doc.year ?? "",
      },
      {
        onSuccess: () =>
          toast.success(doc.enabled ? "Document hidden" : "Document published"),
        onError: () => toast.error("Failed to update"),
      },
    );
  }

  return (
    <ProtectedRoute>
      <AdminLayout title="School Safety Documents">
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <p className="text-sm text-muted-foreground">
              Manage safety certificates and PDF documents. Paste a Google Drive
              or direct PDF link. Include a Year to track annual certificates.
            </p>
            <Button
              onClick={() => setShowAdd(!showAdd)}
              data-ocid="safety.add_button"
            >
              <Plus className="w-4 h-4 mr-2" /> Add Document
            </Button>
          </div>

          {showAdd && (
            <Card className="border-primary/20">
              <CardHeader>
                <CardTitle className="text-base">New Safety Document</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <LangTabs>
                  {(lang) => {
                    const cap = lang.charAt(0).toUpperCase() + lang.slice(1);
                    return (
                      <div className="space-y-2">
                        <Label>
                          Document Title {lang === "en" ? "*" : "(optional)"}
                        </Label>
                        <Input
                          required={lang === "en"}
                          placeholder={langPlaceholder(
                            lang,
                            "document title (e.g. Fire Safety Certificate)",
                          )}
                          value={form[`title${cap}` as keyof DocForm]}
                          onChange={(e) =>
                            f(`title${cap}` as keyof DocForm, e.target.value)
                          }
                          data-ocid={`safety.title.${lang}`}
                        />
                      </div>
                    );
                  }}
                </LangTabs>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>PDF Link (Google Drive or Direct) *</Label>
                    <Input
                      placeholder="https://drive.google.com/file/d/... or https://..."
                      value={form.url}
                      onChange={(e) => f("url", e.target.value)}
                      data-ocid="safety.url.input"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Year (e.g. 2025)</Label>
                    <Input
                      placeholder="e.g. 2025"
                      value={form.year}
                      maxLength={4}
                      onChange={(e) => f("year", e.target.value)}
                      data-ocid="safety.year.input"
                    />
                  </div>
                </div>
                <div className="flex gap-3">
                  <Button
                    onClick={handleAdd}
                    disabled={addDoc.isPending}
                    data-ocid="safety.submit_button"
                  >
                    {addDoc.isPending ? "Adding…" : "Add Document"}
                  </Button>
                  <Button
                    variant="outline"
                    onClick={() => {
                      setShowAdd(false);
                      setForm(emptyDocForm());
                    }}
                  >
                    Cancel
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}

          {isLoading ? (
            <div className="space-y-3">
              {[1, 2, 3].map((i) => (
                <Skeleton key={i} className="h-16 w-full" />
              ))}
            </div>
          ) : (docs ?? []).length === 0 ? (
            <Card>
              <CardContent
                className="py-10 text-center text-muted-foreground"
                data-ocid="safety.empty_state"
              >
                No safety documents yet. Click "Add Document" to get started.
              </CardContent>
            </Card>
          ) : (
            <div className="space-y-3">
              {(docs ?? []).map((doc, idx) => (
                <Card
                  key={doc.id.toString()}
                  data-ocid={`safety.item.${idx + 1}`}
                  className={doc.enabled ? "" : "opacity-60"}
                >
                  <CardContent className="py-4">
                    {editingId === doc.id ? (
                      <div className="space-y-3">
                        <LangTabs>
                          {(lang) => {
                            const cap =
                              lang.charAt(0).toUpperCase() + lang.slice(1);
                            return (
                              <div className="space-y-2">
                                <Label>
                                  Title {lang === "en" ? "*" : "(optional)"}
                                </Label>
                                <Input
                                  value={form[`title${cap}` as keyof DocForm]}
                                  onChange={(e) =>
                                    f(
                                      `title${cap}` as keyof DocForm,
                                      e.target.value,
                                    )
                                  }
                                  placeholder={langPlaceholder(
                                    lang,
                                    "document title",
                                  )}
                                  data-ocid={`safety.title.${lang}.${idx + 1}`}
                                />
                              </div>
                            );
                          }}
                        </LangTabs>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          <Input
                            value={form.url}
                            onChange={(e) => f("url", e.target.value)}
                            placeholder="URL"
                            data-ocid={`safety.url.input.${idx + 1}`}
                          />
                          <Input
                            value={form.year}
                            onChange={(e) => f("year", e.target.value)}
                            placeholder="e.g. 2025"
                            maxLength={4}
                            data-ocid={`safety.year.input.${idx + 1}`}
                          />
                        </div>
                        <div className="flex gap-2">
                          <Button
                            size="sm"
                            onClick={() => handleUpdate(doc.id)}
                            data-ocid={`safety.save_button.${idx + 1}`}
                          >
                            Save
                          </Button>
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => {
                              setEditingId(null);
                              setForm(emptyDocForm());
                            }}
                          >
                            Cancel
                          </Button>
                        </div>
                      </div>
                    ) : (
                      <div className="flex items-center gap-4">
                        <FileText className="w-8 h-8 text-primary flex-shrink-0" />
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 flex-wrap">
                            <p className="font-semibold truncate">
                              {doc.titleEn}
                            </p>
                            {doc.year && (
                              <span
                                className="text-xs font-bold px-2 py-0.5 rounded-full flex-shrink-0"
                                style={{
                                  background: "rgba(201,168,76,0.15)",
                                  color: "#7a5000",
                                  border: "1px solid rgba(201,168,76,0.4)",
                                }}
                              >
                                {doc.year}
                              </span>
                            )}
                          </div>
                          <a
                            href={doc.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-xs text-muted-foreground hover:text-primary truncate block max-w-[320px]"
                          >
                            {doc.url}
                          </a>
                        </div>
                        <Badge variant={doc.enabled ? "default" : "secondary"}>
                          {doc.enabled ? "Published" : "Hidden"}
                        </Badge>
                        <Switch
                          checked={doc.enabled}
                          onCheckedChange={() => toggleEnabled(doc)}
                          data-ocid={`safety.toggle.${idx + 1}`}
                        />
                        <Button
                          size="icon"
                          variant="ghost"
                          onClick={() => {
                            setEditingId(doc.id);
                            setForm({
                              titleEn: doc.titleEn,
                              titleHi: doc.titleHi,
                              titlePa: doc.titlePa,
                              url: doc.url,
                              year: doc.year ?? "",
                            });
                          }}
                          data-ocid={`safety.edit_button.${idx + 1}`}
                        >
                          <Edit2 className="w-4 h-4" />
                        </Button>
                        <Button
                          size="icon"
                          variant="ghost"
                          className="text-destructive hover:text-destructive"
                          onClick={() => handleDelete(doc.id, doc.titleEn)}
                          data-ocid={`safety.delete_button.${idx + 1}`}
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      </AdminLayout>
    </ProtectedRoute>
  );
}
