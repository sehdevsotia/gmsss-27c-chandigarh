import { r as reactExports, j as jsxRuntimeExports, S as Skeleton } from "./index-KnhBsJW7.js";
import { B as Button } from "./button-DGcz0U6E.js";
import { I as Input } from "./input-PceTRRkh.js";
import { L as Label } from "./label-BFrOGw4U.js";
import { T as Textarea } from "./textarea-BaPjutVF.js";
import { u as ue } from "./index-C13oSouj.js";
import { A as AdminLayout } from "./AdminLayout-D8EdCUkG.js";
import { P as ProtectedRoute } from "./ProtectedRoute-Dg0SAADh.js";
import { L as LangTabs, l as langPlaceholder } from "./LangTabs-DvHMqiBO.js";
import { q as useGuideInfo, ab as useUpdateGuideInfo } from "./useBackend-DAxSqeDc.js";
import { C as Compass } from "./users-round-BoLox22d.js";
import { S as Save } from "./save-D8EWUH8m.js";
import "./index-BzM1XxH1.js";
import "./authStore-B2vkxk9u.js";
import "./shield-C42GcRwv.js";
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
function AdminGuide() {
  const { data: guide, isLoading } = useGuideInfo();
  const update = useUpdateGuideInfo();
  const [descriptionEn, setDescriptionEn] = reactExports.useState("");
  const [descriptionHi, setDescriptionHi] = reactExports.useState("");
  const [descriptionPa, setDescriptionPa] = reactExports.useState("");
  const [photo1Url, setPhoto1Url] = reactExports.useState("");
  const [photo2Url, setPhoto2Url] = reactExports.useState("");
  reactExports.useEffect(() => {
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
        photo2Url
      });
      ue.success("Scouts & Guides information saved.");
    } catch {
      ue.error("Failed to save Scouts & Guides information.");
    }
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx(ProtectedRoute, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(AdminLayout, { title: "Scouts & Guides", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-2xl", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-muted/40 border border-border rounded p-4 text-sm text-muted-foreground mb-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Compass, { className: "inline w-4 h-4 mr-1.5 mb-0.5" }),
      "Manage the Scouts & Guides page content shown in Quick Links."
    ] }),
    isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-10 w-full" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-32 w-full" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-10 w-full" })
    ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-5", "data-ocid": "guide-form", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(LangTabs, { children: (lang) => {
        const descs = {
          en: [descriptionEn, setDescriptionEn],
          hi: [descriptionHi, setDescriptionHi],
          pa: [descriptionPa, setDescriptionPa]
        };
        const [val, setVal] = descs[lang];
        return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { children: "Description" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Textarea,
            {
              rows: 5,
              value: val,
              onChange: (e) => setVal(e.target.value),
              placeholder: langPlaceholder(
                lang,
                "Scouts & Guides description"
              ),
              "data-ocid": `guide-desc-${lang}`
            }
          )
        ] });
      } }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "guide-p1", children: "Photo 1 URL" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Input,
          {
            id: "guide-p1",
            type: "url",
            value: photo1Url,
            onChange: (e) => setPhoto1Url(e.target.value),
            placeholder: "https://...",
            "data-ocid": "guide-p1-input"
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "guide-p2", children: "Photo 2 URL" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Input,
          {
            id: "guide-p2",
            type: "url",
            value: photo2Url,
            onChange: (e) => setPhoto2Url(e.target.value),
            placeholder: "https://...",
            "data-ocid": "guide-p2-input"
          }
        )
      ] }),
      (photo1Url || photo2Url) && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-3", children: [
        photo1Url && /* @__PURE__ */ jsxRuntimeExports.jsx(
          "img",
          {
            src: photo1Url,
            alt: "Scouts and Guides 1",
            className: "rounded border w-full h-32 object-cover"
          }
        ),
        photo2Url && /* @__PURE__ */ jsxRuntimeExports.jsx(
          "img",
          {
            src: photo2Url,
            alt: "Scouts and Guides 2",
            className: "rounded border w-full h-32 object-cover"
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Button,
        {
          onClick: handleSave,
          disabled: update.isPending,
          className: "bg-accent text-accent-foreground hover:bg-accent/90",
          "data-ocid": "guide-save-btn",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Save, { className: "w-4 h-4 mr-2" }),
            update.isPending ? "Saving…" : "Save Scouts & Guides Information"
          ]
        }
      )
    ] })
  ] }) }) });
}
export {
  AdminGuide as default
};
