import { r as reactExports, j as jsxRuntimeExports } from "./index-KnhBsJW7.js";
import { B as Button } from "./button-DGcz0U6E.js";
import { I as Input } from "./input-PceTRRkh.js";
import { L as Label } from "./label-BFrOGw4U.js";
import { S as SiX, a as SiFacebook, b as SiYoutube, c as SiInstagram } from "./index-vInzXVBI.js";
import { u as ue } from "./index-C13oSouj.js";
import { A as AdminLayout } from "./AdminLayout-D8EdCUkG.js";
import { P as ProtectedRoute } from "./ProtectedRoute-Dg0SAADh.js";
import { a1 as useSocialMediaLinks, ar as useUpdateSocialMediaLinks } from "./useBackend-DAxSqeDc.js";
import { S as Save } from "./save-D8EWUH8m.js";
import "./index-BzM1XxH1.js";
import "./authStore-B2vkxk9u.js";
import "./shield-C42GcRwv.js";
import "./users-round-BoLox22d.js";
import "./school-CaoSFwYZ.js";
import "./newspaper-BDAFzHZh.js";
import "./calendar-days-DNAE0or_.js";
import "./book-open-ByzdfoYW.js";
import "./building-2-CvN8pQHz.js";
import "./star-7Ks2CAM2.js";
import "./file-text-BcKJIG_f.js";
import "./library-ddib6cU9.js";
import "./shield-check-BkZo2ANb.js";
import "./folder-open-BV_Qx-nY.js";
import "./graduation-cap-CgX-bNv6.js";
const platformMeta = {
  Instagram: {
    label: "Instagram",
    icon: SiInstagram,
    color: "#E1306C",
    placeholder: "https://www.instagram.com/your_page"
  },
  YouTube: {
    label: "YouTube",
    icon: SiYoutube,
    color: "#FF0000",
    placeholder: "https://youtube.com/@your_channel"
  },
  Facebook: {
    label: "Facebook",
    icon: SiFacebook,
    color: "#1877F2",
    placeholder: "https://www.facebook.com/your_page"
  },
  X: {
    label: "X (Twitter)",
    icon: SiX,
    color: "#000000",
    placeholder: "https://x.com/your_handle"
  }
};
const defaultLinks = [
  {
    platform: "Instagram",
    url: "https://www.instagram.com/gmsss27c_chandigarh",
    displayName: "Instagram"
  },
  {
    platform: "YouTube",
    url: "https://youtube.com/@gmsss-27cchd85?si=l2TB8HSSokb02PlZ",
    displayName: "YouTube"
  },
  {
    platform: "Facebook",
    url: "https://www.facebook.com/gmsss27cchandigarh",
    displayName: "Facebook"
  },
  {
    platform: "X",
    url: "https://x.com/gmsss27chd",
    displayName: "X (Twitter)"
  }
];
function AdminSocialMedia() {
  const { data: savedLinks, isLoading } = useSocialMediaLinks();
  const { mutateAsync: updateLinks, isPending } = useUpdateSocialMediaLinks();
  const [links, setLinks] = reactExports.useState(defaultLinks);
  reactExports.useEffect(() => {
    if (savedLinks && savedLinks.length > 0) {
      const merged = defaultLinks.map((def) => {
        const saved = savedLinks.find((s) => s.platform === def.platform);
        return saved ?? def;
      });
      setLinks(merged);
    }
  }, [savedLinks]);
  function updateField(platform, field, value) {
    setLinks(
      (prev) => prev.map((l) => l.platform === platform ? { ...l, [field]: value } : l)
    );
  }
  async function handleSave() {
    try {
      await updateLinks(links);
      ue.success("Social media links saved successfully.");
    } catch {
      ue.error("Failed to save. Please try again.");
    }
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx(ProtectedRoute, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(AdminLayout, { title: "Social Media Links", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-2xl space-y-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "Update the social media links shown in the website footer. Changes appear immediately after saving." }),
    isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "text-sm text-muted-foreground",
        "data-ocid": "social-media.loading_state",
        children: "Loading..."
      }
    ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-4", "data-ocid": "social-media.list", children: links.map((link, idx) => {
      const meta = platformMeta[link.platform];
      if (!meta) return null;
      const Icon = meta.icon;
      return /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "bg-card border border-border rounded-lg p-5 shadow-sm",
          "data-ocid": `social-media.item.${idx + 1}`,
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 mb-4", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  className: "w-9 h-9 rounded-full flex items-center justify-center text-white flex-shrink-0",
                  style: { background: meta.color },
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "w-4 h-4" })
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold text-foreground", children: meta.label })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid gap-3 sm:grid-cols-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Label,
                  {
                    htmlFor: `displayName-${link.platform}`,
                    className: "text-xs font-medium",
                    children: "Display Name"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Input,
                  {
                    id: `displayName-${link.platform}`,
                    value: link.displayName,
                    onChange: (e) => updateField(
                      link.platform,
                      "displayName",
                      e.target.value
                    ),
                    placeholder: meta.label,
                    "data-ocid": `social-media.display-name.${idx + 1}`
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Label,
                  {
                    htmlFor: `url-${link.platform}`,
                    className: "text-xs font-medium",
                    children: "Profile URL"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Input,
                  {
                    id: `url-${link.platform}`,
                    value: link.url,
                    onChange: (e) => updateField(link.platform, "url", e.target.value),
                    placeholder: meta.placeholder,
                    "data-ocid": `social-media.url.${idx + 1}`
                  }
                )
              ] })
            ] })
          ]
        },
        link.platform
      );
    }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      Button,
      {
        onClick: handleSave,
        disabled: isPending || isLoading,
        className: "font-semibold",
        style: { background: "#1a3a6b", color: "#ffffff" },
        "data-ocid": "social-media.save_button",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Save, { className: "w-4 h-4 mr-2" }),
          isPending ? "Saving..." : "Save All Links"
        ]
      }
    )
  ] }) }) });
}
export {
  AdminSocialMedia as default
};
