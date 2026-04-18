import { b as useNavigate, r as reactExports, j as jsxRuntimeExports } from "./index-KnhBsJW7.js";
import { B as Button } from "./button-DGcz0U6E.js";
import { I as Input } from "./input-PceTRRkh.js";
import { L as Label } from "./label-BFrOGw4U.js";
import { u as ue } from "./index-C13oSouj.js";
import { A as AdminLayout } from "./AdminLayout-D8EdCUkG.js";
import { P as ProtectedRoute } from "./ProtectedRoute-Dg0SAADh.js";
import { c as createLucideIcon, ai as useChangeAdminPassword } from "./useBackend-DAxSqeDc.js";
import { u as useAuthStore } from "./authStore-B2vkxk9u.js";
import { E as Eye } from "./eye-CXpZobxo.js";
import { S as Save } from "./save-D8EWUH8m.js";
import "./index-BzM1XxH1.js";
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
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  [
    "path",
    {
      d: "M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49",
      key: "ct8e1f"
    }
  ],
  ["path", { d: "M14.084 14.158a3 3 0 0 1-4.242-4.242", key: "151rxh" }],
  [
    "path",
    {
      d: "M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143",
      key: "13bj9a"
    }
  ],
  ["path", { d: "m2 2 20 20", key: "1ooewy" }]
];
const EyeOff = createLucideIcon("eye-off", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  [
    "path",
    {
      d: "M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z",
      key: "1s6t7t"
    }
  ],
  ["circle", { cx: "16.5", cy: "7.5", r: ".5", fill: "currentColor", key: "w0ekpg" }]
];
const KeyRound = createLucideIcon("key-round", __iconNode);
function AdminSettings() {
  const navigate = useNavigate();
  const logout = useAuthStore((s) => s.logout);
  const { mutateAsync: changePassword, isPending } = useChangeAdminPassword();
  const [currentPassword, setCurrentPassword] = reactExports.useState("");
  const [newUsername, setNewUsername] = reactExports.useState("");
  const [newPassword, setNewPassword] = reactExports.useState("");
  const [confirmPassword, setConfirmPassword] = reactExports.useState("");
  const [error, setError] = reactExports.useState("");
  const [showCurrent, setShowCurrent] = reactExports.useState(false);
  const [showNew, setShowNew] = reactExports.useState(false);
  const [showConfirm, setShowConfirm] = reactExports.useState(false);
  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    if (!currentPassword.trim()) {
      setError("Current password is required.");
      return;
    }
    if (!newUsername.trim()) {
      setError("New username is required.");
      return;
    }
    if (!newPassword.trim()) {
      setError("New password is required.");
      return;
    }
    if (newPassword !== confirmPassword) {
      setError("New passwords do not match.");
      return;
    }
    if (newPassword.length < 6) {
      setError("New password must be at least 6 characters.");
      return;
    }
    try {
      const success = await changePassword({
        currentPassword,
        newPassword,
        newUsername
      });
      if (success) {
        ue.success("Credentials updated successfully. Please log in again.");
        logout();
        navigate({ to: "/admin/login" });
      } else {
        setError("Current password is incorrect. Please try again.");
      }
    } catch {
      setError("An error occurred. Please try again.");
    }
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx(ProtectedRoute, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(AdminLayout, { title: "Settings", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-lg", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded border border-accent/30 bg-accent/5 px-4 py-3 mb-6 flex items-start gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        KeyRound,
        {
          className: "w-5 h-5 mt-0.5 flex-shrink-0",
          style: { color: "#c9a84c" }
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold text-foreground", children: "Change Admin Credentials" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5", children: "Enter your current password to verify identity, then set a new username and password. You will be logged out after saving." })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "form",
      {
        onSubmit: handleSubmit,
        className: "bg-card border border-border rounded-lg p-6 shadow-sm space-y-5",
        "data-ocid": "settings-form",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "currentPassword", className: "text-sm font-medium", children: "Current Password" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Input,
                {
                  id: "currentPassword",
                  type: showCurrent ? "text" : "password",
                  value: currentPassword,
                  onChange: (e) => setCurrentPassword(e.target.value),
                  placeholder: "Enter current password",
                  autoComplete: "current-password",
                  "data-ocid": "input-current-password",
                  className: "pr-10"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  onClick: () => setShowCurrent((v) => !v),
                  className: "absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors",
                  "aria-label": showCurrent ? "Hide password" : "Show password",
                  children: showCurrent ? /* @__PURE__ */ jsxRuntimeExports.jsx(EyeOff, { className: "w-4 h-4" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Eye, { className: "w-4 h-4" })
                }
              )
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "border-t border-border" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "newUsername", className: "text-sm font-medium", children: "New Username" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                id: "newUsername",
                type: "text",
                value: newUsername,
                onChange: (e) => setNewUsername(e.target.value),
                placeholder: "Enter new username",
                autoComplete: "username",
                "data-ocid": "input-new-username"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "newPassword", className: "text-sm font-medium", children: "New Password" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Input,
                {
                  id: "newPassword",
                  type: showNew ? "text" : "password",
                  value: newPassword,
                  onChange: (e) => setNewPassword(e.target.value),
                  placeholder: "Enter new password (min. 6 characters)",
                  autoComplete: "new-password",
                  "data-ocid": "input-new-password",
                  className: "pr-10"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  onClick: () => setShowNew((v) => !v),
                  className: "absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors",
                  "aria-label": showNew ? "Hide password" : "Show password",
                  children: showNew ? /* @__PURE__ */ jsxRuntimeExports.jsx(EyeOff, { className: "w-4 h-4" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Eye, { className: "w-4 h-4" })
                }
              )
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "confirmPassword", className: "text-sm font-medium", children: "Confirm New Password" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Input,
                {
                  id: "confirmPassword",
                  type: showConfirm ? "text" : "password",
                  value: confirmPassword,
                  onChange: (e) => setConfirmPassword(e.target.value),
                  placeholder: "Re-enter new password",
                  autoComplete: "new-password",
                  "data-ocid": "input-confirm-password",
                  className: "pr-10"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  onClick: () => setShowConfirm((v) => !v),
                  className: "absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors",
                  "aria-label": showConfirm ? "Hide password" : "Show password",
                  children: showConfirm ? /* @__PURE__ */ jsxRuntimeExports.jsx(EyeOff, { className: "w-4 h-4" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Eye, { className: "w-4 h-4" })
                }
              )
            ] })
          ] }),
          error && /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "rounded border border-destructive/40 bg-destructive/5 px-3 py-2 text-sm text-destructive",
              "data-ocid": "settings-error",
              children: error
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              type: "submit",
              disabled: isPending,
              className: "w-full font-semibold",
              style: { background: "#1a3a6b", color: "#ffffff" },
              "data-ocid": "settings-submit",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Save, { className: "w-4 h-4 mr-2" }),
                isPending ? "Saving..." : "Save Credentials"
              ]
            }
          )
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-4 text-center", children: "After saving, you will be automatically logged out and redirected to the login page." })
  ] }) }) });
}
export {
  AdminSettings as default
};
