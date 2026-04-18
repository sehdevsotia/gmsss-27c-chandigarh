import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import { Textarea } from "@/components/ui/textarea";
import { Compass, Save } from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { AdminLayout } from "../../components/AdminLayout";
import { ProtectedRoute } from "../../components/ProtectedRoute";
import { LangTabs, langPlaceholder } from "../../components/admin/LangTabs";
import { useGuideInfo, useUpdateGuideInfo } from "../../hooks/useBackend";

export default function AdminGuide() {
  const { data: guide, isLoading } = useGuideInfo();
  const update = useUpdateGuideInfo();

  const [descriptionEn, setDescriptionEn] = useState("");
  const [descriptionHi, setDescriptionHi] = useState("");
  const [descriptionPa, setDescriptionPa] = useState("");
  const [photo1Url, setPhoto1Url] = useState("");
  const [photo2Url, setPhoto2Url] = useState("");

  useEffect(() => {
    if (guide) {
      setDescriptionEn(guide.descriptionEn);
      setDescriptionHi(guide.descriptionHi);
      setDescriptionPa(guide.descriptionPa);
      setPhoto1Url(guide.photo1Url);
      setPhoto2Url(guide.photo2Url);
    }
  }, [guide]);

  async function handleSave() {
    try {
      await update.mutateAsync({
        descriptionEn,
        descriptionHi,
        descriptionPa,
        photo1Url,
        photo2Url,
      });
      toast.success("Scouts & Guides information saved.");
    } catch {
      toast.error("Failed to save Scouts & Guides information.");
    }
  }

  return (
    <ProtectedRoute>
      <AdminLayout title="Scouts & Guides">
        <div className="max-w-2xl">
          <div className="bg-muted/40 border border-border rounded p-4 text-sm text-muted-foreground mb-6">
            <Compass className="inline w-4 h-4 mr-1.5 mb-0.5" />
            Manage the Scouts &amp; Guides page content shown in Quick Links.
          </div>

          {isLoading ? (
            <div className="space-y-4">
              <Skeleton className="h-10 w-full" />
              <Skeleton className="h-32 w-full" />
              <Skeleton className="h-10 w-full" />
            </div>
          ) : (
            <div className="space-y-5" data-ocid="guide-form">
              <LangTabs>
                {(lang) => {
                  const descs: Record<
                    string,
                    [string, React.Dispatch<React.SetStateAction<string>>]
                  > = {
                    en: [descriptionEn, setDescriptionEn],
                    hi: [descriptionHi, setDescriptionHi],
                    pa: [descriptionPa, setDescriptionPa],
                  };
                  const [val, setVal] = descs[lang];
                  return (
                    <div className="space-y-1.5">
                      <Label>Description</Label>
                      <Textarea
                        rows={5}
                        value={val}
                        onChange={(e) => setVal(e.target.value)}
                        placeholder={langPlaceholder(
                          lang,
                          "Scouts & Guides description",
                        )}
                        data-ocid={`guide-desc-${lang}`}
                      />
                    </div>
                  );
                }}
              </LangTabs>

              <div className="space-y-1.5">
                <Label htmlFor="guide-p1">Photo 1 URL</Label>
                <Input
                  id="guide-p1"
                  type="url"
                  value={photo1Url}
                  onChange={(e) => setPhoto1Url(e.target.value)}
                  placeholder="https://..."
                  data-ocid="guide-p1-input"
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="guide-p2">Photo 2 URL</Label>
                <Input
                  id="guide-p2"
                  type="url"
                  value={photo2Url}
                  onChange={(e) => setPhoto2Url(e.target.value)}
                  placeholder="https://..."
                  data-ocid="guide-p2-input"
                />
              </div>

              {(photo1Url || photo2Url) && (
                <div className="grid grid-cols-2 gap-3">
                  {photo1Url && (
                    <img
                      src={photo1Url}
                      alt="Scouts and Guides 1"
                      className="rounded border w-full h-32 object-cover"
                    />
                  )}
                  {photo2Url && (
                    <img
                      src={photo2Url}
                      alt="Scouts and Guides 2"
                      className="rounded border w-full h-32 object-cover"
                    />
                  )}
                </div>
              )}

              <Button
                onClick={handleSave}
                disabled={update.isPending}
                className="bg-accent text-accent-foreground hover:bg-accent/90"
                data-ocid="guide-save-btn"
              >
                <Save className="w-4 h-4 mr-2" />
                {update.isPending
                  ? "Saving…"
                  : "Save Scouts & Guides Information"}
              </Button>
            </div>
          )}
        </div>
      </AdminLayout>
    </ProtectedRoute>
  );
}
