import { j as jsxRuntimeExports, S as Skeleton } from "./index-KnhBsJW7.js";
import { B as Button } from "./button-DGcz0U6E.js";
import { S as Switch } from "./switch-CPWx9woU.js";
import { u as ue } from "./index-C13oSouj.js";
import { A as AdminLayout } from "./AdminLayout-D8EdCUkG.js";
import { P as ProtectedRoute } from "./ProtectedRoute-Dg0SAADh.js";
import { e as useQuickLinkOrders, aj as useUpdateQuickLinkOrder, ak as useSetQuickLinkEnabled } from "./useBackend-DAxSqeDc.js";
import { b as LayoutList } from "./users-round-BoLox22d.js";
import { A as ArrowUp, a as ArrowDown } from "./arrow-up-DW7nGEqd.js";
import "./index-BzM1XxH1.js";
import "./index-DEROsjMS.js";
import "./index-CaNDOleb.js";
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
function AdminQuickLinks() {
  const { data: orders, isLoading } = useQuickLinkOrders();
  const updateOrder = useUpdateQuickLinkOrder();
  const setEnabled = useSetQuickLinkEnabled();
  const sorted = orders ? [...orders].sort(
    (a, b) => a.order < b.order ? -1 : a.order > b.order ? 1 : 0
  ) : [];
  async function moveUp(index) {
    if (index === 0) return;
    const current = sorted[index];
    const above = sorted[index - 1];
    try {
      await updateOrder.mutateAsync({ id: current.id, order: above.order });
      await updateOrder.mutateAsync({ id: above.id, order: current.order });
      ue.success(`"${current.tabLabel}" moved up.`);
    } catch {
      ue.error("Failed to reorder. Please try again.");
    }
  }
  async function moveDown(index) {
    if (index === sorted.length - 1) return;
    const current = sorted[index];
    const below = sorted[index + 1];
    try {
      await updateOrder.mutateAsync({ id: current.id, order: below.order });
      await updateOrder.mutateAsync({ id: below.id, order: current.order });
      ue.success(`"${current.tabLabel}" moved down.`);
    } catch {
      ue.error("Failed to reorder. Please try again.");
    }
  }
  async function handleToggle(id, current) {
    try {
      await setEnabled.mutateAsync({ id, enabled: !current });
      ue.success(`Quick link ${!current ? "enabled" : "disabled"}.`);
    } catch {
      ue.error("Failed to update. Please try again.");
    }
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx(ProtectedRoute, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(AdminLayout, { title: "Quick Links Order", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-2xl", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm mb-6", children: "Use the arrows to reorder quick link tabs. Toggle the switch to show or hide a tab on the homepage." }),
    isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", children: ["a", "b", "c", "d", "e"].map((k) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-16 w-full rounded-lg" }, k)) }) : sorted.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "py-12 text-center rounded-lg border-2 border-dashed",
        style: { borderColor: "#c9a84c30" },
        "data-ocid": "quick-links-empty",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            LayoutList,
            {
              className: "w-10 h-10 mx-auto mb-3 opacity-30",
              style: { color: "#1a3a6b" }
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold", style: { color: "#1a3a6b" }, children: "No quick link data found" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm mt-1", children: "Quick link order data will appear once the backend is initialized." })
        ]
      }
    ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2", "data-ocid": "quick-links-order-list", children: sorted.map((link, index) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "flex items-center gap-3 p-4 rounded-lg border-2 bg-card transition-all",
        style: {
          borderColor: link.enabled ? "#c9a84c80" : "#e2e8f0",
          opacity: link.enabled ? 1 : 0.6
        },
        "data-ocid": `quick-link-row-${link.id}`,
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "span",
            {
              className: "flex-shrink-0 w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold",
              style: {
                background: "rgba(26,58,107,0.1)",
                color: "#1a3a6b"
              },
              children: index + 1
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "p",
              {
                className: "font-semibold text-sm",
                style: { color: "#1a3a6b" },
                children: link.tabLabel
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
              "ID: ",
              link.id
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground hidden sm:block", children: link.enabled ? "Visible" : "Hidden" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Switch,
              {
                checked: link.enabled,
                onCheckedChange: () => handleToggle(link.id, link.enabled),
                disabled: setEnabled.isPending,
                "data-ocid": `quick-link-toggle-${link.id}`,
                "aria-label": `Toggle ${link.tabLabel}`
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                variant: "outline",
                size: "icon",
                className: "w-7 h-7",
                onClick: () => moveUp(index),
                disabled: index === 0 || updateOrder.isPending,
                "aria-label": `Move ${link.tabLabel} up`,
                "data-ocid": `quick-link-up-${link.id}`,
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowUp, { className: "w-3 h-3" })
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                variant: "outline",
                size: "icon",
                className: "w-7 h-7",
                onClick: () => moveDown(index),
                disabled: index === sorted.length - 1 || updateOrder.isPending,
                "aria-label": `Move ${link.tabLabel} down`,
                "data-ocid": `quick-link-down-${link.id}`,
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowDown, { className: "w-3 h-3" })
              }
            )
          ] })
        ]
      },
      link.id
    )) })
  ] }) }) });
}
export {
  AdminQuickLinks as default
};
