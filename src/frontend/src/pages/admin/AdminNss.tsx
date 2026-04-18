import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import { Textarea } from "@/components/ui/textarea";
import { Save, Users } from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { AdminLayout } from "../../components/AdminLayout";
import { ProtectedRoute } from "../../components/ProtectedRoute";
import { LangTabs, langPlaceholder } from "../../components/admin/LangTabs";
import { useNssInfo, useUpdateNssInfo } from "../../hooks/useBackend";

export default function AdminNss() {
  const { data: nss, isLoading } = useNssInfo();
  const update = useUpdateNssInfo();

  const [descriptionEn, setDescriptionEn] = useState("");
  const [descriptionHi, setDescriptionHi] = useState("");
  const [descriptionPa, setDescriptionPa] = useState("");
  const [photo1Url, setPhoto1Url] = useState("");
  const [photo2Url, setPhoto2Url] = useState("");

  useEffect(() => {
    if (nss) {
      setDescriptionEn(nss.descriptionEn);
      setDescriptionHi(nss.descriptionHi);
      setDescriptionPa(nss.descriptionPa);
      setPhoto1Url(nss.photo1Url);
      setPhoto2Url(nss.photo2Url);
    }
  }, [nss]);

  async function handleSave() {
    try {
      await update.mutateAsync({
        descriptionEn,
        descriptionHi,
        descriptionPa,
        photo1Url,
        photo2Url,
      });
      toast.success("NSS information saved.");
    } catch {
      toast.error("Failed to save NSS information.");
    }
  }

  return (
    <ProtectedRoute>
      <AdminLayout title="NSS">
        <div className="max-w-2xl">
          <div className="bg-muted/40 border border-border rounded p-4 text-sm text-muted-foreground mb-6">
            <Users className="inline w-4 h-4 mr-1.5 mb-0.5" />
            Manage the NSS (National Service Scheme) page content shown in Quick
            Links.
          </div>

          {isLoading ? (
            <div className="space-y-4">
              <Skeleton className="h-10 w-full" />
              <Skeleton className="h-32 w-full" />
              <Skeleton className="h-10 w-full" />
            </div>
          ) : (
            <div className="space-y-5" data-ocid="nss-form">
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
                        placeholder={langPlaceholder(lang, "NSS description")}
                        data-ocid={`nss-desc-${lang}`}
                      />
                    </div>
                  );
                }}
              </LangTabs>

              <div className="space-y-1.5">
                <Label htmlFor="nss-p1">Photo 1 URL</Label>
                <Input
                  id="nss-p1"
                  type="url"
                  value={photo1Url}
                  onChange={(e) => setPhoto1Url(e.target.value)}
                  placeholder="https://..."
                  data-ocid="nss-p1-input"
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="nss-p2">Photo 2 URL</Label>
                <Input
                  id="nss-p2"
                  type="url"
                  value={photo2Url}
                  onChange={(e) => setPhoto2Url(e.target.value)}
                  placeholder="https://..."
                  data-ocid="nss-p2-input"
                />
              </div>

              {(photo1Url || photo2Url) && (
                <div className="grid grid-cols-2 gap-3">
                  {photo1Url && (
                    <img
                      src={photo1Url}
                      alt="NSS activity 1"
                      className="rounded border w-full h-32 object-cover"
                    />
                  )}
                  {photo2Url && (
                    <img
                      src={photo2Url}
                      alt="NSS activity 2"
                      className="rounded border w-full h-32 object-cover"
                    />
                  )}
                </div>
              )}

              <Button
                onClick={handleSave}
                disabled={update.isPending}
                className="bg-accent text-accent-foreground hover:bg-accent/90"
                data-ocid="nss-save-btn"
              >
                <Save className="w-4 h-4 mr-2" />
                {update.isPending ? "Saving…" : "Save NSS Information"}
              </Button>
            </div>
          )}
        </div>
      </AdminLayout>
    </ProtectedRoute>
  );
}
