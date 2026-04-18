import { j as jsxRuntimeExports, ai as Navigate } from "./index-KnhBsJW7.js";
import { u as useAuthStore } from "./authStore-B2vkxk9u.js";
function ProtectedRoute({ children }) {
  const isAdmin = useAuthStore((s) => s.isAdmin);
  if (!isAdmin) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx(Navigate, { to: "/admin/login" });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx(jsxRuntimeExports.Fragment, { children });
}
export {
  ProtectedRoute as P
};
