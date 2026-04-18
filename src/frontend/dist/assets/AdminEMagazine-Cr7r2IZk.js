import { r as reactExports, j as jsxRuntimeExports, S as Skeleton } from "./index-KnhBsJW7.js";
import { B as Badge } from "./badge-B8iNt5_k.js";
import { B as Button } from "./button-DGcz0U6E.js";
import { C as Card, b as CardHeader, c as CardTitle, a as CardContent } from "./card-Dk0ZuZPv.js";
import { I as Input } from "./input-PceTRRkh.js";
import { L as Label } from "./label-BFrOGw4U.js";
import { S as Switch } from "./switch-CPWx9woU.js";
import { u as ue } from "./index-C13oSouj.js";
import { A as AdminLayout } from "./AdminLayout-D8EdCUkG.js";
import { P as ProtectedRoute } from "./ProtectedRoute-Dg0SAADh.js";
import { L as LangTabs, l as langPlaceholder } from "./LangTabs-DvHMqiBO.js";
import { x as useMagazineVolumes, az as useAddMagazineVolume, aA as useUpdateMagazineVolume, aB as useDeleteMagazineVolume, E as ExternalLink } from "./useBackend-DAxSqeDc.js";
import { P as Plus } from "./plus-CzMKcTCi.js";
import { B as BookOpen } from "./book-open-ByzdfoYW.js";
import { D as Download } from "./download-Dj8oc7jU.js";
import { P as Pen } from "./pen-BD22lI0G.js";
import { T as Trash2 } from "./trash-2-BA3HAAn-.js";
import "./index-BzM1XxH1.js";
import "./index-DEROsjMS.js";
import "./index-CaNDOleb.js";
import "./authStore-B2vkxk9u.js";
import "./shield-C42GcRwv.js";
import "./users-round-BoLox22d.js";
import "./school-CaoSFwYZ.js";
import "./newspaper-BDAFzHZh.js";
import "./calendar-days-DNAE0or_.js";
import "./building-2-CvN8pQHz.js";
import "./star-7Ks2CAM2.js";
import "./file-text-BcKJIG_f.js";
import "./library-ddib6cU9.js";
import "./shield-check-BkZo2ANb.js";
import "./folder-open-BV_Qx-nY.js";
import "./graduation-cap-CgX-bNv6.js";
function driveToEmbed(url) {
  const idMatch = url.match(/[-\w]{25,}/);
  if (!idMatch) return url;
  return `https://drive.google.com/file/d/${idMatch[0]}/preview`;
}
function driveToDownload(url) {
  const idMatch = url.match(/[-\w]{25,}/);
  if (!idMatch) return url;
  return `https://drive.google.com/uc?export=download&id=${idMatch[0]}`;
}
const emptyForm = () => ({
  titleEn: "",
  titleHi: "",
  titlePa: "",
  url: ""
});
function AdminEMagazine() {
  const { data: volumes, isLoading } = useMagazineVolumes();
  const addVolume = useAddMagazineVolume();
  const updateVolume = useUpdateMagazineVolume();
  const deleteVolume = useDeleteMagazineVolume();
  const [editingId, setEditingId] = reactExports.useState(null);
  const [form, setForm] = reactExports.useState(emptyForm());
  const [showAdd, setShowAdd] = reactExports.useState(false);
  function f(field, value) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }
  function handleAdd() {
    if (!form.titleEn.trim() || !form.url.trim()) {
      ue.error("English title and URL are required");
      return;
    }
    addVolume.mutate(
      {
        titleEn: form.titleEn.trim(),
        titleHi: form.titleHi.trim(),
        titlePa: form.titlePa.trim(),
        url: form.url.trim()
      },
      {
        onSuccess: () => {
          ue.success("Volume added");
          setForm(emptyForm());
          setShowAdd(false);
        },
        onError: () => ue.error("Failed to add volume")
      }
    );
  }
  function handleUpdate(id, enabled) {
    const vol = (volumes ?? []).find((v) => v.id === id);
    if (!vol) return;
    updateVolume.mutate(
      {
        id,
        titleEn: form.titleEn || vol.titleEn,
        titleHi: form.titleHi || vol.titleHi,
        titlePa: form.titlePa || vol.titlePa,
        url: form.url || vol.url,
        enabled
      },
      {
        onSuccess: () => {
          ue.success("Volume updated");
          setEditingId(null);
          setForm(emptyForm());
        },
        onError: () => ue.error("Failed to update")
      }
    );
  }
  function handleDelete(id, title) {
    if (!confirm(`Delete "${title}"?`)) return;
    deleteVolume.mutate(id, {
      onSuccess: () => ue.success("Volume deleted"),
      onError: () => ue.error("Failed to delete")
    });
  }
  function startEdit(vol) {
    setEditingId(vol.id);
    setForm({
      titleEn: vol.titleEn,
      titleHi: vol.titleHi,
      titlePa: vol.titlePa,
      url: vol.url
    });
  }
  function toggleEnabled(vol) {
    updateVolume.mutate(
      {
        id: vol.id,
        titleEn: vol.titleEn,
        titleHi: vol.titleHi,
        titlePa: vol.titlePa,
        url: vol.url,
        enabled: !vol.enabled
      },
      {
        onSuccess: () => ue.success(vol.enabled ? "Volume hidden" : "Volume published"),
        onError: () => ue.error("Failed to update")
      }
    );
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx(ProtectedRoute, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(AdminLayout, { title: "E-Magazine Volumes", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "Manage school magazine volumes. Paste a Google Drive link — Read Online and Download links are auto-generated." }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Button,
        {
          onClick: () => setShowAdd(!showAdd),
          "data-ocid": "emagazine.add_button",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "w-4 h-4 mr-2" }),
            " Add Volume"
          ]
        }
      )
    ] }),
    showAdd && /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "border-primary/20", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(CardHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(CardTitle, { className: "text-base", children: "New Volume" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "space-y-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(LangTabs, { children: (lang) => {
          const cap = lang.charAt(0).toUpperCase() + lang.slice(1);
          return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(Label, { children: [
              "Volume Title ",
              lang === "en" ? "*" : "(optional)"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                required: lang === "en",
                placeholder: langPlaceholder(
                  lang,
                  "volume title (e.g. Volume 1 – 2023-24)"
                ),
                value: form[`title${cap}`],
                onChange: (e) => f(`title${cap}`, e.target.value),
                "data-ocid": `emagazine.title.${lang}`
              }
            )
          ] });
        } }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { children: "Google Drive / URL *" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              placeholder: "https://drive.google.com/file/d/...",
              value: form.url,
              onChange: (e) => f("url", e.target.value),
              "data-ocid": "emagazine.url.input"
            }
          )
        ] }),
        form.url && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-3 text-xs text-muted-foreground", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "a",
            {
              href: driveToEmbed(form.url),
              target: "_blank",
              rel: "noopener noreferrer",
              className: "flex items-center gap-1 text-primary hover:underline",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(BookOpen, { className: "w-3 h-3" }),
                " Read Online preview"
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "a",
            {
              href: driveToDownload(form.url),
              target: "_blank",
              rel: "noopener noreferrer",
              className: "flex items-center gap-1 text-primary hover:underline",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Download, { className: "w-3 h-3" }),
                " Download preview"
              ]
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              onClick: handleAdd,
              disabled: addVolume.isPending,
              "data-ocid": "emagazine.submit_button",
              children: addVolume.isPending ? "Adding…" : "Add Volume"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              variant: "outline",
              onClick: () => {
                setShowAdd(false);
                setForm(emptyForm());
              },
              children: "Cancel"
            }
          )
        ] })
      ] })
    ] }),
    isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", children: [1, 2].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-20 w-full" }, i)) }) : (volumes ?? []).length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(
      CardContent,
      {
        className: "py-10 text-center text-muted-foreground",
        "data-ocid": "emagazine.empty_state",
        children: 'No volumes yet. Click "Add Volume" to get started.'
      }
    ) }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", children: (volumes ?? []).map((vol, idx) => /* @__PURE__ */ jsxRuntimeExports.jsx(
      Card,
      {
        "data-ocid": `emagazine.item.${idx + 1}`,
        className: vol.enabled ? "" : "opacity-60",
        children: /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { className: "py-4", children: editingId === vol.id ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(LangTabs, { children: (lang) => {
            const cap = lang.charAt(0).toUpperCase() + lang.slice(1);
            return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(Label, { children: [
                "Title ",
                lang === "en" ? "*" : "(optional)"
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Input,
                {
                  value: form[`title${cap}`],
                  onChange: (e) => f(
                    `title${cap}`,
                    e.target.value
                  ),
                  placeholder: langPlaceholder(
                    lang,
                    "volume title"
                  ),
                  "data-ocid": `emagazine.title.edit.${lang}.${idx + 1}`
                }
              )
            ] });
          } }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              value: form.url,
              onChange: (e) => f("url", e.target.value),
              placeholder: "URL",
              "data-ocid": `emagazine.url.input.${idx + 1}`
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                size: "sm",
                onClick: () => handleUpdate(vol.id, vol.enabled),
                "data-ocid": `emagazine.save_button.${idx + 1}`,
                children: "Save"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                size: "sm",
                variant: "outline",
                onClick: () => {
                  setEditingId(null);
                  setForm(emptyForm());
                },
                children: "Cancel"
              }
            )
          ] })
        ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(BookOpen, { className: "w-8 h-8 text-primary flex-shrink-0" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold truncate", children: vol.titleEn }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-3 mt-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "a",
                {
                  href: driveToEmbed(vol.url),
                  target: "_blank",
                  rel: "noopener noreferrer",
                  className: "text-xs text-primary flex items-center gap-1 hover:underline",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(ExternalLink, { className: "w-3 h-3" }),
                    " Read Online"
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "a",
                {
                  href: driveToDownload(vol.url),
                  target: "_blank",
                  rel: "noopener noreferrer",
                  className: "text-xs text-muted-foreground flex items-center gap-1 hover:underline",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Download, { className: "w-3 h-3" }),
                    " Download"
                  ]
                }
              )
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { variant: vol.enabled ? "default" : "secondary", children: vol.enabled ? "Published" : "Hidden" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Switch,
            {
              checked: vol.enabled,
              onCheckedChange: () => toggleEnabled(vol),
              "data-ocid": `emagazine.toggle.${idx + 1}`
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              size: "icon",
              variant: "ghost",
              onClick: () => startEdit(vol),
              "data-ocid": `emagazine.edit_button.${idx + 1}`,
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(Pen, { className: "w-4 h-4" })
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              size: "icon",
              variant: "ghost",
              className: "text-destructive hover:text-destructive",
              onClick: () => handleDelete(vol.id, vol.titleEn),
              "data-ocid": `emagazine.delete_button.${idx + 1}`,
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "w-4 h-4" })
            }
          )
        ] }) })
      },
      vol.id.toString()
    )) })
  ] }) }) });
}
export {
  AdminEMagazine as default
};
