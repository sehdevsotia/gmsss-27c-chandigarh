import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import type { SchoolInfo } from "../../backend.d.ts";
import { AdminLayout } from "../../components/AdminLayout";
import { ProtectedRoute } from "../../components/ProtectedRoute";
import { LangTabs, langPlaceholder } from "../../components/admin/LangTabs";
import { useSchoolInfo, useUpdateSchoolInfo } from "../../hooks/useBackend";

const emptyInfo: SchoolInfo = {
  name: "",
  address: "",
  phone: "",
  email: "",
  aboutText: "",
  taglineEn: "",
  taglineHi: "",
  taglinePa: "",
  visionEn: "",
  visionHi: "",
  visionPa: "",
  missionEn: "",
  missionHi: "",
  missionPa: "",
  achievementsEn: "",
  achievementsHi: "",
  achievementsPa: "",
};

export default function AdminSchoolInfo() {
  const { data: school } = useSchoolInfo();
  const update = useUpdateSchoolInfo();
  const [form, setForm] = useState<SchoolInfo>(emptyInfo);

  useEffect(() => {
    if (school) setForm(school);
  }, [school]);

  function f<K extends keyof SchoolInfo>(field: K, value: SchoolInfo[K]) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    try {
      await update.mutateAsync(form);
      toast.success("School info updated.");
    } catch {
      toast.error("Failed to save.");
    }
  }

  return (
    <ProtectedRoute>
      <AdminLayout title="School Info">
        <div className="max-w-2xl">
          <form
            onSubmit={handleSubmit}
            className="bg-card border border-border rounded p-6 card-shadow space-y-5"
            data-ocid="school-info-form"
          >
            {/* Fixed fields — no multilingual */}
            <div className="space-y-1.5">
              <Label htmlFor="si-name">School Name *</Label>
              <Input
                id="si-name"
                required
                value={form.name}
                onChange={(e) => f("name", e.target.value)}
                data-ocid="si-name-input"
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="si-address">Address *</Label>
              <Textarea
                id="si-address"
                rows={2}
                required
                value={form.address}
                onChange={(e) => f("address", e.target.value)}
                data-ocid="si-address-input"
              />
            </div>
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <Label htmlFor="si-phone">Phone</Label>
                <Input
                  id="si-phone"
                  type="tel"
                  value={form.phone}
                  onChange={(e) => f("phone", e.target.value)}
                  data-ocid="si-phone-input"
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="si-email">Email</Label>
                <Input
                  id="si-email"
                  type="email"
                  value={form.email}
                  onChange={(e) => f("email", e.target.value)}
                  data-ocid="si-email-input"
                />
              </div>
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="si-about">About the School</Label>
              <Textarea
                id="si-about"
                rows={4}
                value={form.aboutText}
                onChange={(e) => f("aboutText", e.target.value)}
                data-ocid="si-about-input"
              />
            </div>

            {/* Multilingual fields */}
            <div className="border-t border-border pt-4 space-y-4">
              <p className="text-sm font-semibold text-primary">
                Tagline / Motto
              </p>
              <LangTabs>
                {(lang) => {
                  const cap = lang.charAt(0).toUpperCase() + lang.slice(1);
                  return (
                    <div className="space-y-1.5">
                      <Input
                        placeholder={langPlaceholder(lang, "tagline")}
                        value={
                          form[
                            `tagline${cap}` as
                              | "taglineEn"
                              | "taglineHi"
                              | "taglinePa"
                          ]
                        }
                        onChange={(e) =>
                          f(
                            `tagline${cap}` as keyof SchoolInfo,
                            e.target.value as SchoolInfo[keyof SchoolInfo],
                          )
                        }
                        data-ocid={`si-tagline-${lang}`}
                      />
                    </div>
                  );
                }}
              </LangTabs>
            </div>

            <div className="border-t border-border pt-4 space-y-4">
              <p className="text-sm font-semibold text-primary">Vision</p>
              <LangTabs>
                {(lang) => {
                  const cap = lang.charAt(0).toUpperCase() + lang.slice(1);
                  return (
                    <Textarea
                      rows={3}
                      placeholder={langPlaceholder(lang, "vision")}
                      value={
                        form[
                          `vision${cap}` as "visionEn" | "visionHi" | "visionPa"
                        ]
                      }
                      onChange={(e) =>
                        f(
                          `vision${cap}` as keyof SchoolInfo,
                          e.target.value as SchoolInfo[keyof SchoolInfo],
                        )
                      }
                      data-ocid={`si-vision-${lang}`}
                    />
                  );
                }}
              </LangTabs>
            </div>

            <div className="border-t border-border pt-4 space-y-4">
              <p className="text-sm font-semibold text-primary">Mission</p>
              <LangTabs>
                {(lang) => {
                  const cap = lang.charAt(0).toUpperCase() + lang.slice(1);
                  return (
                    <Textarea
                      rows={3}
                      placeholder={langPlaceholder(lang, "mission")}
                      value={
                        form[
                          `mission${cap}` as
                            | "missionEn"
                            | "missionHi"
                            | "missionPa"
                        ]
                      }
                      onChange={(e) =>
                        f(
                          `mission${cap}` as keyof SchoolInfo,
                          e.target.value as SchoolInfo[keyof SchoolInfo],
                        )
                      }
                      data-ocid={`si-mission-${lang}`}
                    />
                  );
                }}
              </LangTabs>
            </div>

            <div className="border-t border-border pt-4 space-y-4">
              <p className="text-sm font-semibold text-primary">Achievements</p>
              <LangTabs>
                {(lang) => {
                  const cap = lang.charAt(0).toUpperCase() + lang.slice(1);
                  return (
                    <Textarea
                      rows={3}
                      placeholder={langPlaceholder(lang, "achievements")}
                      value={
                        form[
                          `achievements${cap}` as
                            | "achievementsEn"
                            | "achievementsHi"
                            | "achievementsPa"
                        ]
                      }
                      onChange={(e) =>
                        f(
                          `achievements${cap}` as keyof SchoolInfo,
                          e.target.value as SchoolInfo[keyof SchoolInfo],
                        )
                      }
                      data-ocid={`si-ach-${lang}`}
                    />
                  );
                }}
              </LangTabs>
            </div>

            <Button
              type="submit"
              className="bg-primary text-primary-foreground hover:bg-primary/90"
              disabled={update.isPending}
              data-ocid="si-save-btn"
            >
              {update.isPending ? "Saving…" : "Save Changes"}
            </Button>
          </form>
        </div>
      </AdminLayout>
    </ProtectedRoute>
  );
}
