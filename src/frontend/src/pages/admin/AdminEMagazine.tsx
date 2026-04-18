import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import { Switch } from "@/components/ui/switch";
import {
  BookOpen,
  Download,
  Edit2,
  ExternalLink,
  Plus,
  Trash2,
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { AdminLayout } from "../../components/AdminLayout";
import { ProtectedRoute } from "../../components/ProtectedRoute";
import { LangTabs, langPlaceholder } from "../../components/admin/LangTabs";
import {
  useAddMagazineVolume,
  useDeleteMagazineVolume,
  useMagazineVolumes,
  useUpdateMagazineVolume,
} from "../../hooks/useBackend";

function driveToEmbed(url: string): string {
  const idMatch = url.match(/[-\w]{25,}/);
  if (!idMatch) return url;
  return `https://drive.google.com/file/d/${idMatch[0]}/preview`;
}

function driveToDownload(url: string): string {
  const idMatch = url.match(/[-\w]{25,}/);
  if (!idMatch) return url;
  return `https://drive.google.com/uc?export=download&id=${idMatch[0]}`;
}

interface VolForm {
  titleEn: string;
  titleHi: string;
  titlePa: string;
  url: string;
}

const emptyForm = (): VolForm => ({
  titleEn: "",
  titleHi: "",
  titlePa: "",
  url: "",
});

export default function AdminEMagazine() {
  const { data: volumes, isLoading } = useMagazineVolumes();
  const addVolume = useAddMagazineVolume();
  const updateVolume = useUpdateMagazineVolume();
  const deleteVolume = useDeleteMagazineVolume();

  const [editingId, setEditingId] = useState<bigint | null>(null);
  const [form, setForm] = useState<VolForm>(emptyForm());
  const [showAdd, setShowAdd] = useState(false);

  function f<K extends keyof VolForm>(field: K, value: string) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  function handleAdd() {
    if (!form.titleEn.trim() || !form.url.trim()) {
      toast.error("English title and URL are required");
      return;
    }
    addVolume.mutate(
      {
        titleEn: form.titleEn.trim(),
        titleHi: form.titleHi.trim(),
        titlePa: form.titlePa.trim(),
        url: form.url.trim(),
      },
      {
        onSuccess: () => {
          toast.success("Volume added");
          setForm(emptyForm());
          setShowAdd(false);
        },
        onError: () => toast.error("Failed to add volume"),
      },
    );
  }

  function handleUpdate(id: bigint, enabled: boolean) {
    const vol = (volumes ?? []).find((v) => v.id === id);
    if (!vol) return;
    updateVolume.mutate(
      {
        id,
        titleEn: form.titleEn || vol.titleEn,
        titleHi: form.titleHi || vol.titleHi,
        titlePa: form.titlePa || vol.titlePa,
        url: form.url || vol.url,
        enabled,
      },
      {
        onSuccess: () => {
          toast.success("Volume updated");
          setEditingId(null);
          setForm(emptyForm());
        },
        onError: () => toast.error("Failed to update"),
      },
    );
  }

  function handleDelete(id: bigint, title: string) {
    if (!confirm(`Delete "${title}"?`)) return;
    deleteVolume.mutate(id, {
      onSuccess: () => toast.success("Volume deleted"),
      onError: () => toast.error("Failed to delete"),
    });
  }

  function startEdit(vol: {
    id: bigint;
    titleEn: string;
    titleHi: string;
    titlePa: string;
    url: string;
    enabled: boolean;
  }) {
    setEditingId(vol.id);
    setForm({
      titleEn: vol.titleEn,
      titleHi: vol.titleHi,
      titlePa: vol.titlePa,
      url: vol.url,
    });
  }

  function toggleEnabled(vol: {
    id: bigint;
    titleEn: string;
    titleHi: string;
    titlePa: string;
    url: string;
    enabled: boolean;
  }) {
    updateVolume.mutate(
      {
        id: vol.id,
        titleEn: vol.titleEn,
        titleHi: vol.titleHi,
        titlePa: vol.titlePa,
        url: vol.url,
        enabled: !vol.enabled,
      },
      {
        onSuccess: () =>
          toast.success(vol.enabled ? "Volume hidden" : "Volume published"),
        onError: () => toast.error("Failed to update"),
      },
    );
  }

  return (
    <ProtectedRoute>
      <AdminLayout title="E-Magazine Volumes">
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <p className="text-sm text-muted-foreground">
              Manage school magazine volumes. Paste a Google Drive link — Read
              Online and Download links are auto-generated.
            </p>
            <Button
              onClick={() => setShowAdd(!showAdd)}
              data-ocid="emagazine.add_button"
            >
              <Plus className="w-4 h-4 mr-2" /> Add Volume
            </Button>
          </div>

          {showAdd && (
            <Card className="border-primary/20">
              <CardHeader>
                <CardTitle className="text-base">New Volume</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <LangTabs>
                  {(lang) => {
                    const cap = lang.charAt(0).toUpperCase() + lang.slice(1);
                    return (
                      <div className="space-y-2">
                        <Label>
                          Volume Title {lang === "en" ? "*" : "(optional)"}
                        </Label>
                        <Input
                          required={lang === "en"}
                          placeholder={langPlaceholder(
                            lang,
                            "volume title (e.g. Volume 1 – 2023-24)",
                          )}
                          value={form[`title${cap}` as keyof VolForm]}
                          onChange={(e) =>
                            f(`title${cap}` as keyof VolForm, e.target.value)
                          }
                          data-ocid={`emagazine.title.${lang}`}
                        />
                      </div>
                    );
                  }}
                </LangTabs>
                <div className="space-y-2">
                  <Label>Google Drive / URL *</Label>
                  <Input
                    placeholder="https://drive.google.com/file/d/..."
                    value={form.url}
                    onChange={(e) => f("url", e.target.value)}
                    data-ocid="emagazine.url.input"
                  />
                </div>
                {form.url && (
                  <div className="flex gap-3 text-xs text-muted-foreground">
                    <a
                      href={driveToEmbed(form.url)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1 text-primary hover:underline"
                    >
                      <BookOpen className="w-3 h-3" /> Read Online preview
                    </a>
                    <a
                      href={driveToDownload(form.url)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1 text-primary hover:underline"
                    >
                      <Download className="w-3 h-3" /> Download preview
                    </a>
                  </div>
                )}
                <div className="flex gap-3">
                  <Button
                    onClick={handleAdd}
                    disabled={addVolume.isPending}
                    data-ocid="emagazine.submit_button"
                  >
                    {addVolume.isPending ? "Adding…" : "Add Volume"}
                  </Button>
                  <Button
                    variant="outline"
                    onClick={() => {
                      setShowAdd(false);
                      setForm(emptyForm());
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
              {[1, 2].map((i) => (
                <Skeleton key={i} className="h-20 w-full" />
              ))}
            </div>
          ) : (volumes ?? []).length === 0 ? (
            <Card>
              <CardContent
                className="py-10 text-center text-muted-foreground"
                data-ocid="emagazine.empty_state"
              >
                No volumes yet. Click "Add Volume" to get started.
              </CardContent>
            </Card>
          ) : (
            <div className="space-y-3">
              {(volumes ?? []).map((vol, idx) => (
                <Card
                  key={vol.id.toString()}
                  data-ocid={`emagazine.item.${idx + 1}`}
                  className={vol.enabled ? "" : "opacity-60"}
                >
                  <CardContent className="py-4">
                    {editingId === vol.id ? (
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
                                  value={form[`title${cap}` as keyof VolForm]}
                                  onChange={(e) =>
                                    f(
                                      `title${cap}` as keyof VolForm,
                                      e.target.value,
                                    )
                                  }
                                  placeholder={langPlaceholder(
                                    lang,
                                    "volume title",
                                  )}
                                  data-ocid={`emagazine.title.edit.${lang}.${idx + 1}`}
                                />
                              </div>
                            );
                          }}
                        </LangTabs>
                        <Input
                          value={form.url}
                          onChange={(e) => f("url", e.target.value)}
                          placeholder="URL"
                          data-ocid={`emagazine.url.input.${idx + 1}`}
                        />
                        <div className="flex gap-2">
                          <Button
                            size="sm"
                            onClick={() => handleUpdate(vol.id, vol.enabled)}
                            data-ocid={`emagazine.save_button.${idx + 1}`}
                          >
                            Save
                          </Button>
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => {
                              setEditingId(null);
                              setForm(emptyForm());
                            }}
                          >
                            Cancel
                          </Button>
                        </div>
                      </div>
                    ) : (
                      <div className="flex items-center gap-4">
                        <BookOpen className="w-8 h-8 text-primary flex-shrink-0" />
                        <div className="flex-1 min-w-0">
                          <p className="font-semibold truncate">
                            {vol.titleEn}
                          </p>
                          <div className="flex gap-3 mt-1">
                            <a
                              href={driveToEmbed(vol.url)}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-xs text-primary flex items-center gap-1 hover:underline"
                            >
                              <ExternalLink className="w-3 h-3" /> Read Online
                            </a>
                            <a
                              href={driveToDownload(vol.url)}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-xs text-muted-foreground flex items-center gap-1 hover:underline"
                            >
                              <Download className="w-3 h-3" /> Download
                            </a>
                          </div>
                        </div>
                        <Badge variant={vol.enabled ? "default" : "secondary"}>
                          {vol.enabled ? "Published" : "Hidden"}
                        </Badge>
                        <Switch
                          checked={vol.enabled}
                          onCheckedChange={() => toggleEnabled(vol)}
                          data-ocid={`emagazine.toggle.${idx + 1}`}
                        />
                        <Button
                          size="icon"
                          variant="ghost"
                          onClick={() => startEdit(vol)}
                          data-ocid={`emagazine.edit_button.${idx + 1}`}
                        >
                          <Edit2 className="w-4 h-4" />
                        </Button>
                        <Button
                          size="icon"
                          variant="ghost"
                          className="text-destructive hover:text-destructive"
                          onClick={() => handleDelete(vol.id, vol.titleEn)}
                          data-ocid={`emagazine.delete_button.${idx + 1}`}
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
