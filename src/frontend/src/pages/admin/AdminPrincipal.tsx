import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import type { PrincipalMessage } from "../../backend.d.ts";
import { AdminLayout } from "../../components/AdminLayout";
import { ProtectedRoute } from "../../components/ProtectedRoute";
import { LangTabs, langPlaceholder } from "../../components/admin/LangTabs";
import {
  usePrincipalMessage,
  useUpdatePrincipalMessage,
} from "../../hooks/useBackend";
import { convertGoogleDriveUrl } from "../../lib/driveUtils";

const emptyForm: PrincipalMessage = {
  nameEn: "",
  nameHi: "",
  namePa: "",
  designationEn: "",
  designationHi: "",
  designationPa: "",
  messageEn: "",
  messageHi: "",
  messagePa: "",
  photoUrl: "",
};

export default function AdminPrincipal() {
  const { data: principal } = usePrincipalMessage();
  const update = useUpdatePrincipalMessage();
  const [form, setForm] = useState<PrincipalMessage>(emptyForm);

  useEffect(() => {
    if (principal) setForm(principal);
  }, [principal]);

  function f<K extends keyof PrincipalMessage>(
    field: K,
    value: PrincipalMessage[K],
  ) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    try {
      await update.mutateAsync({
        ...form,
        photoUrl: convertGoogleDriveUrl(form.photoUrl, "image"),
      });
      toast.success("Principal's message updated.");
    } catch {
      toast.error("Failed to save.");
    }
  }

  return (
    <ProtectedRoute>
      <AdminLayout title="Principal's Message">
        <div className="max-w-2xl">
          <form
            onSubmit={handleSubmit}
            className="bg-card border border-border rounded p-6 card-shadow space-y-5"
            data-ocid="principal-form"
          >
            <div className="space-y-1.5">
              <Label htmlFor="pr-photo">Photo URL</Label>
              <Input
                id="pr-photo"
                type="url"
                value={form.photoUrl}
                onChange={(e) => f("photoUrl", e.target.value)}
                placeholder="https://..."
                data-ocid="principal-photo-input"
              />
            </div>
            {form.photoUrl && (
              <img
                src={form.photoUrl}
                alt="Principal preview"
                className="w-24 h-28 object-cover rounded border border-border"
              />
            )}

            <LangTabs>
              {(lang) => {
                const cap = lang.charAt(0).toUpperCase() + lang.slice(1);
                return (
                  <div className="space-y-4">
                    <div className="space-y-1.5">
                      <Label>
                        Principal's Name {lang === "en" ? "*" : "(optional)"}
                      </Label>
                      <Input
                        required={lang === "en"}
                        placeholder={langPlaceholder(lang, "principal's name")}
                        value={
                          form[`name${cap}` as "nameEn" | "nameHi" | "namePa"]
                        }
                        onChange={(e) =>
                          f(
                            `name${cap}` as keyof PrincipalMessage,
                            e.target
                              .value as PrincipalMessage[keyof PrincipalMessage],
                          )
                        }
                        data-ocid={`principal-name-${lang}`}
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
                            `designation${cap}` as keyof PrincipalMessage,
                            e.target
                              .value as PrincipalMessage[keyof PrincipalMessage],
                          )
                        }
                        data-ocid={`principal-desig-${lang}`}
                      />
                    </div>
                    <div className="space-y-1.5">
                      <Label>
                        Message {lang === "en" ? "*" : "(optional)"}
                      </Label>
                      <Textarea
                        rows={8}
                        required={lang === "en"}
                        placeholder={langPlaceholder(
                          lang,
                          "principal's message",
                        )}
                        value={
                          form[
                            `message${cap}` as
                              | "messageEn"
                              | "messageHi"
                              | "messagePa"
                          ]
                        }
                        onChange={(e) =>
                          f(
                            `message${cap}` as keyof PrincipalMessage,
                            e.target
                              .value as PrincipalMessage[keyof PrincipalMessage],
                          )
                        }
                        data-ocid={`principal-message-${lang}`}
                      />
                    </div>
                  </div>
                );
              }}
            </LangTabs>

            <Button
              type="submit"
              className="bg-primary text-primary-foreground hover:bg-primary/90"
              disabled={update.isPending}
              data-ocid="principal-save-btn"
            >
              {update.isPending ? "Saving…" : "Save Changes"}
            </Button>
          </form>
        </div>
      </AdminLayout>
    </ProtectedRoute>
  );
}
