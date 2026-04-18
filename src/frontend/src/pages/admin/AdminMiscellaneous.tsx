import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import { Textarea } from "@/components/ui/textarea";
import { FolderOpen, Plus, Save, Trash2 } from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import type { MiscellaneousInfo } from "../../backend.d.ts";
import { AdminLayout } from "../../components/AdminLayout";
import { ProtectedRoute } from "../../components/ProtectedRoute";
import { LangTabs, langPlaceholder } from "../../components/admin/LangTabs";
import {
  useMiscellaneous,
  useUpdateMiscellaneous,
} from "../../hooks/useBackend";

type MiscLinkForm = { linkLabel: string; url: string; _key: string };

export default function AdminMiscellaneous() {
  const { data, isLoading } = useMiscellaneous();
  const update = useUpdateMiscellaneous();

  const [descriptionEn, setDescriptionEn] = useState("");
  const [descriptionHi, setDescriptionHi] = useState("");
  const [descriptionPa, setDescriptionPa] = useState("");
  const [links, setLinks] = useState<MiscLinkForm[]>([]);
  const [dirty, setDirty] = useState(false);

  useEffect(() => {
    if (data) {
      setDescriptionEn(data.descriptionEn ?? "");
      setDescriptionHi(data.descriptionHi ?? "");
      setDescriptionPa(data.descriptionPa ?? "");
      setLinks(
        (data.links ?? []).map((l) => ({
          linkLabel: l.linkLabel,
          url: l.url,
          _key: crypto.randomUUID(),
        })),
      );
      setDirty(false);
    }
  }, [data]);

  function addLink() {
    setLinks((prev) => [
      ...prev,
      { linkLabel: "", url: "", _key: crypto.randomUUID() },
    ]);
    setDirty(true);
  }

  function removeLink(index: number) {
    setLinks((prev) => prev.filter((_, i) => i !== index));
    setDirty(true);
  }

  function updateLink(
    index: number,
    field: "linkLabel" | "url",
    value: string,
  ) {
    setLinks((prev) =>
      prev.map((l, i) => (i === index ? { ...l, [field]: value } : l)),
    );
    setDirty(true);
  }

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    for (const lnk of links) {
      if (!lnk.linkLabel.trim() || !lnk.url.trim()) {
        toast.error("All link fields (label and URL) must be filled in.");
        return;
      }
    }
    const payload: MiscellaneousInfo = {
      descriptionEn,
      descriptionHi,
      descriptionPa,
      links: links.map((l) => ({
        linkLabel: l.linkLabel.trim(),
        url: l.url.trim(),
      })),
    };
    try {
      await update.mutateAsync(payload);
      toast.success("Miscellaneous content saved successfully.");
      setDirty(false);
    } catch {
      toast.error("Failed to save. Please try again.");
    }
  }

  return (
    <ProtectedRoute>
      <AdminLayout title="Miscellaneous">
        <div className="max-w-2xl">
          <p className="text-muted-foreground text-sm mb-6">
            Manage the Miscellaneous page — add a description and useful links
            that will appear on the public page.
          </p>

          {isLoading ? (
            <div className="space-y-4">
              <Skeleton className="h-5 w-32" />
              <Skeleton className="h-28 w-full" />
              <Skeleton className="h-5 w-24" />
              <Skeleton className="h-12 w-full" />
            </div>
          ) : (
            <form onSubmit={handleSave} className="space-y-6">
              {/* Description — multilingual */}
              <div className="space-y-2">
                <Label
                  className="text-sm font-semibold"
                  style={{ color: "#1a3a6b" }}
                >
                  Description
                </Label>
                <LangTabs>
                  {(lang) => {
                    const descs: Record<
                      string,
                      [string, React.Dispatch<React.SetStateAction<string>>]
                    > = {
                      en: [
                        descriptionEn,
                        (v) => {
                          setDescriptionEn(v as string);
                          setDirty(true);
                        },
                      ],
                      hi: [
                        descriptionHi,
                        (v) => {
                          setDescriptionHi(v as string);
                          setDirty(true);
                        },
                      ],
                      pa: [
                        descriptionPa,
                        (v) => {
                          setDescriptionPa(v as string);
                          setDirty(true);
                        },
                      ],
                    };
                    const [val, setVal] = descs[lang];
                    return (
                      <Textarea
                        rows={5}
                        placeholder={langPlaceholder(lang, "description")}
                        value={val}
                        onChange={(e) => setVal(e.target.value)}
                        data-ocid={`misc-description-${lang}`}
                      />
                    );
                  }}
                </LangTabs>
                <p className="text-xs text-muted-foreground">
                  Separate paragraphs with a blank line.
                </p>
              </div>

              {/* Links */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <Label
                    className="text-sm font-semibold"
                    style={{ color: "#1a3a6b" }}
                  >
                    Links ({links.length})
                  </Label>
                  <Button
                    type="button"
                    size="sm"
                    onClick={addLink}
                    className="text-xs"
                    style={{ background: "#1a3a6b", color: "#c9a84c" }}
                    data-ocid="misc-add-link-btn"
                  >
                    <Plus className="w-3.5 h-3.5 mr-1" /> Add Link
                  </Button>
                </div>

                {links.length === 0 && (
                  <p className="text-sm text-muted-foreground italic py-4 text-center border border-dashed rounded-lg">
                    No links added yet. Click "Add Link" to add one.
                  </p>
                )}

                {links.map((lnk, i) => (
                  <div
                    key={lnk._key}
                    className="flex gap-2 items-start p-3 rounded-lg border-2"
                    style={{ borderColor: "#c9a84c60" }}
                    data-ocid={`misc-link-row-${i}`}
                  >
                    <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 gap-2">
                      <div className="space-y-1">
                        <Label
                          htmlFor={`link-label-${i}`}
                          className="text-xs text-muted-foreground"
                        >
                          Link Label
                        </Label>
                        <Input
                          id={`link-label-${i}`}
                          placeholder="e.g. Official Website"
                          value={lnk.linkLabel}
                          onChange={(e) =>
                            updateLink(i, "linkLabel", e.target.value)
                          }
                          data-ocid={`misc-link-label-${i}`}
                        />
                      </div>
                      <div className="space-y-1">
                        <Label
                          htmlFor={`link-url-${i}`}
                          className="text-xs text-muted-foreground"
                        >
                          URL
                        </Label>
                        <Input
                          id={`link-url-${i}`}
                          placeholder="https://example.com"
                          value={lnk.url}
                          onChange={(e) => updateLink(i, "url", e.target.value)}
                          data-ocid={`misc-link-url-${i}`}
                        />
                      </div>
                    </div>
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      className="flex-shrink-0 mt-5 text-destructive hover:bg-destructive/10"
                      onClick={() => removeLink(i)}
                      aria-label={`Remove link ${i + 1}`}
                      data-ocid={`misc-remove-link-${i}`}
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                ))}
              </div>

              <div className="flex items-center gap-3 pt-2">
                <Button
                  type="submit"
                  disabled={update.isPending || !dirty}
                  style={{ background: "#1a3a6b", color: "#c9a84c" }}
                  data-ocid="misc-save-btn"
                >
                  <Save className="w-4 h-4 mr-2" />
                  {update.isPending ? "Saving…" : "Save Changes"}
                </Button>
                {!dirty && !update.isPending && (
                  <span className="text-xs text-muted-foreground">
                    No unsaved changes.
                  </span>
                )}
              </div>
            </form>
          )}
        </div>
      </AdminLayout>
    </ProtectedRoute>
  );
}
