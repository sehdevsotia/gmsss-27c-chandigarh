import { r as reactExports, j as jsxRuntimeExports } from "./index-KnhBsJW7.js";
import { B as Button } from "./button-DGcz0U6E.js";
import { I as Input } from "./input-PceTRRkh.js";
import { L as Label } from "./label-BFrOGw4U.js";
import { T as Textarea } from "./textarea-BaPjutVF.js";
import { u as ue } from "./index-C13oSouj.js";
import { A as AdminLayout } from "./AdminLayout-D8EdCUkG.js";
import { P as ProtectedRoute } from "./ProtectedRoute-Dg0SAADh.js";
import { L as LangTabs, l as langPlaceholder } from "./LangTabs-DvHMqiBO.js";
import { d as usePrincipalMessage, X as useUpdatePrincipalMessage } from "./useBackend-DAxSqeDc.js";
import { c as convertGoogleDriveUrl } from "./driveUtils-ZA6i_EB4.js";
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
const emptyForm = {
  nameEn: "",
  nameHi: "",
  namePa: "",
  designationEn: "",
  designationHi: "",
  designationPa: "",
  messageEn: "",
  messageHi: "",
  messagePa: "",
  photoUrl: ""
};
function AdminPrincipal() {
  const { data: principal } = usePrincipalMessage();
  const update = useUpdatePrincipalMessage();
  const [form, setForm] = reactExports.useState(emptyForm);
  reactExports.useEffect(() => {
    if (principal) setForm(principal);
  }, [principal]);
  function f(field, value) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }
  async function handleSubmit(e) {
    e.preventDefault();
    try {
      await update.mutateAsync({
        ...form,
        photoUrl: convertGoogleDriveUrl(form.photoUrl, "image")
      });
      ue.success("Principal's message updated.");
    } catch {
      ue.error("Failed to save.");
    }
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx(ProtectedRoute, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(AdminLayout, { title: "Principal's Message", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-w-2xl", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "form",
    {
      onSubmit: handleSubmit,
      className: "bg-card border border-border rounded p-6 card-shadow space-y-5",
      "data-ocid": "principal-form",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "pr-photo", children: "Photo URL" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              id: "pr-photo",
              type: "url",
              value: form.photoUrl,
              onChange: (e) => f("photoUrl", e.target.value),
              placeholder: "https://...",
              "data-ocid": "principal-photo-input"
            }
          )
        ] }),
        form.photoUrl && /* @__PURE__ */ jsxRuntimeExports.jsx(
          "img",
          {
            src: form.photoUrl,
            alt: "Principal preview",
            className: "w-24 h-28 object-cover rounded border border-border"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(LangTabs, { children: (lang) => {
          const cap = lang.charAt(0).toUpperCase() + lang.slice(1);
          return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(Label, { children: [
                "Principal's Name ",
                lang === "en" ? "*" : "(optional)"
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Input,
                {
                  required: lang === "en",
                  placeholder: langPlaceholder(lang, "principal's name"),
                  value: form[`name${cap}`],
                  onChange: (e) => f(
                    `name${cap}`,
                    e.target.value
                  ),
                  "data-ocid": `principal-name-${lang}`
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(Label, { children: [
                "Designation ",
                lang === "en" ? "*" : "(optional)"
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Input,
                {
                  required: lang === "en",
                  placeholder: langPlaceholder(lang, "designation"),
                  value: form[`designation${cap}`],
                  onChange: (e) => f(
                    `designation${cap}`,
                    e.target.value
                  ),
                  "data-ocid": `principal-desig-${lang}`
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(Label, { children: [
                "Message ",
                lang === "en" ? "*" : "(optional)"
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Textarea,
                {
                  rows: 8,
                  required: lang === "en",
                  placeholder: langPlaceholder(
                    lang,
                    "principal's message"
                  ),
                  value: form[`message${cap}`],
                  onChange: (e) => f(
                    `message${cap}`,
                    e.target.value
                  ),
                  "data-ocid": `principal-message-${lang}`
                }
              )
            ] })
          ] });
        } }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            type: "submit",
            className: "bg-primary text-primary-foreground hover:bg-primary/90",
            disabled: update.isPending,
            "data-ocid": "principal-save-btn",
            children: update.isPending ? "Saving…" : "Save Changes"
          }
        )
      ]
    }
  ) }) }) });
}
export {
  AdminPrincipal as default
};
