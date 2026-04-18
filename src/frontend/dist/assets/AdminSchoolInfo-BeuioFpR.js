import { r as reactExports, j as jsxRuntimeExports } from "./index-KnhBsJW7.js";
import { B as Button } from "./button-DGcz0U6E.js";
import { I as Input } from "./input-PceTRRkh.js";
import { L as Label } from "./label-BFrOGw4U.js";
import { T as Textarea } from "./textarea-BaPjutVF.js";
import { u as ue } from "./index-C13oSouj.js";
import { A as AdminLayout } from "./AdminLayout-D8EdCUkG.js";
import { P as ProtectedRoute } from "./ProtectedRoute-Dg0SAADh.js";
import { L as LangTabs, l as langPlaceholder } from "./LangTabs-DvHMqiBO.js";
import { u as useSchoolInfo, $ as useUpdateSchoolInfo } from "./useBackend-DAxSqeDc.js";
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
const emptyInfo = {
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
  achievementsPa: ""
};
function AdminSchoolInfo() {
  const { data: school } = useSchoolInfo();
  const update = useUpdateSchoolInfo();
  const [form, setForm] = reactExports.useState(emptyInfo);
  reactExports.useEffect(() => {
    if (school) setForm(school);
  }, [school]);
  function f(field, value) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }
  async function handleSubmit(e) {
    e.preventDefault();
    try {
      await update.mutateAsync(form);
      ue.success("School info updated.");
    } catch {
      ue.error("Failed to save.");
    }
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx(ProtectedRoute, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(AdminLayout, { title: "School Info", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-w-2xl", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "form",
    {
      onSubmit: handleSubmit,
      className: "bg-card border border-border rounded p-6 card-shadow space-y-5",
      "data-ocid": "school-info-form",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "si-name", children: "School Name *" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              id: "si-name",
              required: true,
              value: form.name,
              onChange: (e) => f("name", e.target.value),
              "data-ocid": "si-name-input"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "si-address", children: "Address *" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Textarea,
            {
              id: "si-address",
              rows: 2,
              required: true,
              value: form.address,
              onChange: (e) => f("address", e.target.value),
              "data-ocid": "si-address-input"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid sm:grid-cols-2 gap-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "si-phone", children: "Phone" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                id: "si-phone",
                type: "tel",
                value: form.phone,
                onChange: (e) => f("phone", e.target.value),
                "data-ocid": "si-phone-input"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "si-email", children: "Email" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                id: "si-email",
                type: "email",
                value: form.email,
                onChange: (e) => f("email", e.target.value),
                "data-ocid": "si-email-input"
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "si-about", children: "About the School" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Textarea,
            {
              id: "si-about",
              rows: 4,
              value: form.aboutText,
              onChange: (e) => f("aboutText", e.target.value),
              "data-ocid": "si-about-input"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "border-t border-border pt-4 space-y-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold text-primary", children: "Tagline / Motto" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(LangTabs, { children: (lang) => {
            const cap = lang.charAt(0).toUpperCase() + lang.slice(1);
            return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-1.5", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                placeholder: langPlaceholder(lang, "tagline"),
                value: form[`tagline${cap}`],
                onChange: (e) => f(
                  `tagline${cap}`,
                  e.target.value
                ),
                "data-ocid": `si-tagline-${lang}`
              }
            ) });
          } })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "border-t border-border pt-4 space-y-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold text-primary", children: "Vision" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(LangTabs, { children: (lang) => {
            const cap = lang.charAt(0).toUpperCase() + lang.slice(1);
            return /* @__PURE__ */ jsxRuntimeExports.jsx(
              Textarea,
              {
                rows: 3,
                placeholder: langPlaceholder(lang, "vision"),
                value: form[`vision${cap}`],
                onChange: (e) => f(
                  `vision${cap}`,
                  e.target.value
                ),
                "data-ocid": `si-vision-${lang}`
              }
            );
          } })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "border-t border-border pt-4 space-y-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold text-primary", children: "Mission" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(LangTabs, { children: (lang) => {
            const cap = lang.charAt(0).toUpperCase() + lang.slice(1);
            return /* @__PURE__ */ jsxRuntimeExports.jsx(
              Textarea,
              {
                rows: 3,
                placeholder: langPlaceholder(lang, "mission"),
                value: form[`mission${cap}`],
                onChange: (e) => f(
                  `mission${cap}`,
                  e.target.value
                ),
                "data-ocid": `si-mission-${lang}`
              }
            );
          } })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "border-t border-border pt-4 space-y-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold text-primary", children: "Achievements" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(LangTabs, { children: (lang) => {
            const cap = lang.charAt(0).toUpperCase() + lang.slice(1);
            return /* @__PURE__ */ jsxRuntimeExports.jsx(
              Textarea,
              {
                rows: 3,
                placeholder: langPlaceholder(lang, "achievements"),
                value: form[`achievements${cap}`],
                onChange: (e) => f(
                  `achievements${cap}`,
                  e.target.value
                ),
                "data-ocid": `si-ach-${lang}`
              }
            );
          } })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            type: "submit",
            className: "bg-primary text-primary-foreground hover:bg-primary/90",
            disabled: update.isPending,
            "data-ocid": "si-save-btn",
            children: update.isPending ? "Saving…" : "Save Changes"
          }
        )
      ]
    }
  ) }) }) });
}
export {
  AdminSchoolInfo as default
};
