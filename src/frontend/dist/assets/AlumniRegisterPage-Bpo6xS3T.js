import { u as useTranslation, r as reactExports, j as jsxRuntimeExports } from "./index-KnhBsJW7.js";
import { B as Button } from "./button-DGcz0U6E.js";
import { C as Card, a as CardContent, b as CardHeader, c as CardTitle } from "./card-Dk0ZuZPv.js";
import { I as Input } from "./input-PceTRRkh.js";
import { L as Label } from "./label-BFrOGw4U.js";
import { T as Textarea } from "./textarea-BaPjutVF.js";
import { u as ue } from "./index-C13oSouj.js";
import { L as Layout } from "./Layout-Ct4I93Vc.js";
import { c as createLucideIcon, aG as useRegisterAlumni, U as Users } from "./useBackend-DAxSqeDc.js";
import { G as GraduationCap } from "./graduation-cap-CgX-bNv6.js";
import "./index-BzM1XxH1.js";
import "./x-BFiRA8Rf.js";
import "./index-vInzXVBI.js";
import "./phone-B7PIUdCo.js";
import "./school-D6vQrKpx.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "m9 12 2 2 4-4", key: "dzmm74" }]
];
const CircleCheck = createLucideIcon("circle-check", __iconNode);
const EMPTY_FORM = {
  name: "",
  mobile: "",
  yearOfStudy: "",
  presentAddress: "",
  email: ""
};
function AlumniRegisterPage() {
  const { t } = useTranslation();
  const registerAlumni = useRegisterAlumni();
  const [form, setForm] = reactExports.useState(EMPTY_FORM);
  const [submitted, setSubmitted] = reactExports.useState(false);
  const [errors, setErrors] = reactExports.useState({});
  function validate() {
    const errs = {};
    if (!form.name.trim()) errs.name = "Name is required";
    if (!form.mobile.trim()) errs.mobile = "Mobile number is required";
    else if (!/^[6-9]\d{9}$/.test(form.mobile.trim()))
      errs.mobile = "Enter a valid 10-digit mobile number";
    if (!form.yearOfStudy.trim())
      errs.yearOfStudy = "Year of study is required";
    if (!form.presentAddress.trim())
      errs.presentAddress = "Address is required";
    if (form.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      errs.email = "Enter a valid email address";
    setErrors(errs);
    return Object.keys(errs).length === 0;
  }
  function handleSubmit(e) {
    e.preventDefault();
    if (!validate()) return;
    registerAlumni.mutate(
      {
        name: form.name.trim(),
        mobile: form.mobile.trim(),
        yearOfStudy: form.yearOfStudy.trim(),
        presentAddress: form.presentAddress.trim(),
        email: form.email.trim()
      },
      {
        onSuccess: () => {
          setSubmitted(true);
          setForm(EMPTY_FORM);
          ue.success("Registration successful!");
        },
        onError: () => {
          ue.error("Registration failed. Please try again.");
        }
      }
    );
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(Layout, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-primary text-primary-foreground py-10", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto px-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 mb-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(GraduationCap, { className: "w-8 h-8 text-accent" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-3xl font-bold", children: t("home.quickLinkLabels.alumni") || "Alumni Register" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-primary-foreground/75 text-lg", children: "Alumni Register — GMSSS Sector 27C, Chandigarh" })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-background py-12", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "container mx-auto px-4 max-w-2xl", children: submitted ? /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { className: "text-center py-12", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "w-16 h-16 text-green-500 mx-auto mb-4" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-2xl font-bold text-foreground mb-3", children: "Registration Successful!" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground mb-6", children: "Thank you for registering as an alumnus of GMSSS Sector 27C, Chandigarh. Your details have been recorded. We'll be in touch soon!" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Button,
        {
          onClick: () => setSubmitted(false),
          "data-ocid": "alumni.register_again_button",
          children: "Register Another"
        }
      )
    ] }) }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(CardHeader, { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(CardTitle, { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Users, { className: "w-5 h-5 text-primary" }),
          "Alumni Registration Form"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "Are you an alumnus of Govt. Model Sr. Sec. School, Sector 27C, Chandigarh? Register to stay connected with your alma mater." })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleSubmit, className: "space-y-5", noValidate: true, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(Label, { htmlFor: "alumni-name", children: [
            "Full Name ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive", children: "*" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              id: "alumni-name",
              placeholder: "Enter your full name",
              value: form.name,
              onChange: (e) => setForm((f) => ({ ...f, name: e.target.value })),
              "data-ocid": "alumni.name.input"
            }
          ),
          errors.name && /* @__PURE__ */ jsxRuntimeExports.jsx(
            "p",
            {
              className: "text-xs text-destructive",
              "data-ocid": "alumni.name.field_error",
              children: errors.name
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(Label, { htmlFor: "alumni-mobile", children: [
            "Mobile Number ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive", children: "*" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              id: "alumni-mobile",
              type: "tel",
              placeholder: "10-digit mobile number",
              value: form.mobile,
              onChange: (e) => setForm((f) => ({ ...f, mobile: e.target.value })),
              "data-ocid": "alumni.mobile.input"
            }
          ),
          errors.mobile && /* @__PURE__ */ jsxRuntimeExports.jsx(
            "p",
            {
              className: "text-xs text-destructive",
              "data-ocid": "alumni.mobile.field_error",
              children: errors.mobile
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(Label, { htmlFor: "alumni-year", children: [
            "Year of Study (Passed Out)",
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive", children: "*" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              id: "alumni-year",
              placeholder: "e.g. 2005 or 2000–2005",
              value: form.yearOfStudy,
              onChange: (e) => setForm((f) => ({ ...f, yearOfStudy: e.target.value })),
              "data-ocid": "alumni.year.input"
            }
          ),
          errors.yearOfStudy && /* @__PURE__ */ jsxRuntimeExports.jsx(
            "p",
            {
              className: "text-xs text-destructive",
              "data-ocid": "alumni.year.field_error",
              children: errors.yearOfStudy
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(Label, { htmlFor: "alumni-address", children: [
            "Present Address",
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive", children: "*" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Textarea,
            {
              id: "alumni-address",
              placeholder: "Your current residential address",
              rows: 3,
              value: form.presentAddress,
              onChange: (e) => setForm((f) => ({
                ...f,
                presentAddress: e.target.value
              })),
              "data-ocid": "alumni.address.textarea"
            }
          ),
          errors.presentAddress && /* @__PURE__ */ jsxRuntimeExports.jsx(
            "p",
            {
              className: "text-xs text-destructive",
              "data-ocid": "alumni.address.field_error",
              children: errors.presentAddress
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(Label, { htmlFor: "alumni-email", children: [
            "Email ID",
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground text-xs", children: "(optional)" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              id: "alumni-email",
              type: "email",
              placeholder: "your@email.com",
              value: form.email,
              onChange: (e) => setForm((f) => ({ ...f, email: e.target.value })),
              "data-ocid": "alumni.email.input"
            }
          ),
          errors.email && /* @__PURE__ */ jsxRuntimeExports.jsx(
            "p",
            {
              className: "text-xs text-destructive",
              "data-ocid": "alumni.email.field_error",
              children: errors.email
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            type: "submit",
            className: "w-full",
            disabled: registerAlumni.isPending,
            "data-ocid": "alumni.submit_button",
            children: registerAlumni.isPending ? "Submitting…" : t("common.submit")
          }
        )
      ] }) })
    ] }) }) })
  ] });
}
export {
  AlumniRegisterPage as default
};
