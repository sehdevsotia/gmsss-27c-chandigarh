import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Save } from "lucide-react";
import { useEffect, useState } from "react";
import { SiFacebook, SiInstagram, SiX, SiYoutube } from "react-icons/si";
import { toast } from "sonner";
import { AdminLayout } from "../../components/AdminLayout";
import { ProtectedRoute } from "../../components/ProtectedRoute";
import {
  useSocialMediaLinks,
  useUpdateSocialMediaLinks,
} from "../../hooks/useBackend";
import type { SocialMediaLink } from "../../hooks/useBackend";

const platformMeta: Record<
  string,
  { label: string; icon: React.ElementType; color: string; placeholder: string }
> = {
  Instagram: {
    label: "Instagram",
    icon: SiInstagram,
    color: "#E1306C",
    placeholder: "https://www.instagram.com/your_page",
  },
  YouTube: {
    label: "YouTube",
    icon: SiYoutube,
    color: "#FF0000",
    placeholder: "https://youtube.com/@your_channel",
  },
  Facebook: {
    label: "Facebook",
    icon: SiFacebook,
    color: "#1877F2",
    placeholder: "https://www.facebook.com/your_page",
  },
  X: {
    label: "X (Twitter)",
    icon: SiX,
    color: "#000000",
    placeholder: "https://x.com/your_handle",
  },
};

const defaultLinks: SocialMediaLink[] = [
  {
    platform: "Instagram",
    url: "https://www.instagram.com/gmsss27c_chandigarh",
    displayName: "Instagram",
  },
  {
    platform: "YouTube",
    url: "https://youtube.com/@gmsss-27cchd85?si=l2TB8HSSokb02PlZ",
    displayName: "YouTube",
  },
  {
    platform: "Facebook",
    url: "https://www.facebook.com/gmsss27cchandigarh",
    displayName: "Facebook",
  },
  {
    platform: "X",
    url: "https://x.com/gmsss27chd",
    displayName: "X (Twitter)",
  },
];

export default function AdminSocialMedia() {
  const { data: savedLinks, isLoading } = useSocialMediaLinks();
  const { mutateAsync: updateLinks, isPending } = useUpdateSocialMediaLinks();

  const [links, setLinks] = useState<SocialMediaLink[]>(defaultLinks);

  useEffect(() => {
    if (savedLinks && savedLinks.length > 0) {
      // Merge saved data with our 4 platforms (in fixed order)
      const merged = defaultLinks.map((def) => {
        const saved = savedLinks.find((s) => s.platform === def.platform);
        return saved ?? def;
      });
      setLinks(merged);
    }
  }, [savedLinks]);

  function updateField(
    platform: string,
    field: keyof SocialMediaLink,
    value: string,
  ) {
    setLinks((prev) =>
      prev.map((l) => (l.platform === platform ? { ...l, [field]: value } : l)),
    );
  }

  async function handleSave() {
    try {
      await updateLinks(links);
      toast.success("Social media links saved successfully.");
    } catch {
      toast.error("Failed to save. Please try again.");
    }
  }

  return (
    <ProtectedRoute>
      <AdminLayout title="Social Media Links">
        <div className="max-w-2xl space-y-6">
          <p className="text-sm text-muted-foreground">
            Update the social media links shown in the website footer. Changes
            appear immediately after saving.
          </p>

          {isLoading ? (
            <div
              className="text-sm text-muted-foreground"
              data-ocid="social-media.loading_state"
            >
              Loading...
            </div>
          ) : (
            <div className="space-y-4" data-ocid="social-media.list">
              {links.map((link, idx) => {
                const meta = platformMeta[link.platform];
                if (!meta) return null;
                const Icon = meta.icon;
                return (
                  <div
                    key={link.platform}
                    className="bg-card border border-border rounded-lg p-5 shadow-sm"
                    data-ocid={`social-media.item.${idx + 1}`}
                  >
                    <div className="flex items-center gap-3 mb-4">
                      <div
                        className="w-9 h-9 rounded-full flex items-center justify-center text-white flex-shrink-0"
                        style={{ background: meta.color }}
                      >
                        <Icon className="w-4 h-4" />
                      </div>
                      <span className="font-semibold text-foreground">
                        {meta.label}
                      </span>
                    </div>

                    <div className="grid gap-3 sm:grid-cols-2">
                      <div className="space-y-1.5">
                        <Label
                          htmlFor={`displayName-${link.platform}`}
                          className="text-xs font-medium"
                        >
                          Display Name
                        </Label>
                        <Input
                          id={`displayName-${link.platform}`}
                          value={link.displayName}
                          onChange={(e) =>
                            updateField(
                              link.platform,
                              "displayName",
                              e.target.value,
                            )
                          }
                          placeholder={meta.label}
                          data-ocid={`social-media.display-name.${idx + 1}`}
                        />
                      </div>
                      <div className="space-y-1.5">
                        <Label
                          htmlFor={`url-${link.platform}`}
                          className="text-xs font-medium"
                        >
                          Profile URL
                        </Label>
                        <Input
                          id={`url-${link.platform}`}
                          value={link.url}
                          onChange={(e) =>
                            updateField(link.platform, "url", e.target.value)
                          }
                          placeholder={meta.placeholder}
                          data-ocid={`social-media.url.${idx + 1}`}
                        />
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          <Button
            onClick={handleSave}
            disabled={isPending || isLoading}
            className="font-semibold"
            style={{ background: "#1a3a6b", color: "#ffffff" }}
            data-ocid="social-media.save_button"
          >
            <Save className="w-4 h-4 mr-2" />
            {isPending ? "Saving..." : "Save All Links"}
          </Button>
        </div>
      </AdminLayout>
    </ProtectedRoute>
  );
}
