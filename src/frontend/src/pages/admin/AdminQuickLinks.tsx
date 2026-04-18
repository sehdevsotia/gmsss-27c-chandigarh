import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Switch } from "@/components/ui/switch";
import { ArrowDown, ArrowUp, LayoutList } from "lucide-react";
import { toast } from "sonner";
import { AdminLayout } from "../../components/AdminLayout";
import { ProtectedRoute } from "../../components/ProtectedRoute";
import type { QuickLinkOrder } from "../../hooks/useBackend";
import {
  useQuickLinkOrders,
  useSetQuickLinkEnabled,
  useUpdateQuickLinkOrder,
} from "../../hooks/useBackend";

export default function AdminQuickLinks() {
  const { data: orders, isLoading } = useQuickLinkOrders();
  const updateOrder = useUpdateQuickLinkOrder();
  const setEnabled = useSetQuickLinkEnabled();

  // Sort by order ascending
  const sorted: QuickLinkOrder[] = orders
    ? [...orders].sort((a, b) =>
        a.order < b.order ? -1 : a.order > b.order ? 1 : 0,
      )
    : [];

  async function moveUp(index: number) {
    if (index === 0) return;
    const current = sorted[index];
    const above = sorted[index - 1];
    try {
      await updateOrder.mutateAsync({ id: current.id, order: above.order });
      await updateOrder.mutateAsync({ id: above.id, order: current.order });
      toast.success(`"${current.tabLabel}" moved up.`);
    } catch {
      toast.error("Failed to reorder. Please try again.");
    }
  }

  async function moveDown(index: number) {
    if (index === sorted.length - 1) return;
    const current = sorted[index];
    const below = sorted[index + 1];
    try {
      await updateOrder.mutateAsync({ id: current.id, order: below.order });
      await updateOrder.mutateAsync({ id: below.id, order: current.order });
      toast.success(`"${current.tabLabel}" moved down.`);
    } catch {
      toast.error("Failed to reorder. Please try again.");
    }
  }

  async function handleToggle(id: string, current: boolean) {
    try {
      await setEnabled.mutateAsync({ id, enabled: !current });
      toast.success(`Quick link ${!current ? "enabled" : "disabled"}.`);
    } catch {
      toast.error("Failed to update. Please try again.");
    }
  }

  return (
    <ProtectedRoute>
      <AdminLayout title="Quick Links Order">
        <div className="max-w-2xl">
          <p className="text-muted-foreground text-sm mb-6">
            Use the arrows to reorder quick link tabs. Toggle the switch to show
            or hide a tab on the homepage.
          </p>

          {isLoading ? (
            <div className="space-y-3">
              {["a", "b", "c", "d", "e"].map((k) => (
                <Skeleton key={k} className="h-16 w-full rounded-lg" />
              ))}
            </div>
          ) : sorted.length === 0 ? (
            <div
              className="py-12 text-center rounded-lg border-2 border-dashed"
              style={{ borderColor: "#c9a84c30" }}
              data-ocid="quick-links-empty"
            >
              <LayoutList
                className="w-10 h-10 mx-auto mb-3 opacity-30"
                style={{ color: "#1a3a6b" }}
              />
              <p className="font-semibold" style={{ color: "#1a3a6b" }}>
                No quick link data found
              </p>
              <p className="text-muted-foreground text-sm mt-1">
                Quick link order data will appear once the backend is
                initialized.
              </p>
            </div>
          ) : (
            <div className="space-y-2" data-ocid="quick-links-order-list">
              {sorted.map((link, index) => (
                <div
                  key={link.id}
                  className="flex items-center gap-3 p-4 rounded-lg border-2 bg-card transition-all"
                  style={{
                    borderColor: link.enabled ? "#c9a84c80" : "#e2e8f0",
                    opacity: link.enabled ? 1 : 0.6,
                  }}
                  data-ocid={`quick-link-row-${link.id}`}
                >
                  {/* Order number */}
                  <span
                    className="flex-shrink-0 w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold"
                    style={{
                      background: "rgba(26,58,107,0.1)",
                      color: "#1a3a6b",
                    }}
                  >
                    {index + 1}
                  </span>

                  {/* Label */}
                  <div className="flex-1 min-w-0">
                    <p
                      className="font-semibold text-sm"
                      style={{ color: "#1a3a6b" }}
                    >
                      {link.tabLabel}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      ID: {link.id}
                    </p>
                  </div>

                  {/* Enable/disable toggle */}
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-muted-foreground hidden sm:block">
                      {link.enabled ? "Visible" : "Hidden"}
                    </span>
                    <Switch
                      checked={link.enabled}
                      onCheckedChange={() =>
                        handleToggle(link.id, link.enabled)
                      }
                      disabled={setEnabled.isPending}
                      data-ocid={`quick-link-toggle-${link.id}`}
                      aria-label={`Toggle ${link.tabLabel}`}
                    />
                  </div>

                  {/* Up/Down arrows */}
                  <div className="flex flex-col gap-1">
                    <Button
                      variant="outline"
                      size="icon"
                      className="w-7 h-7"
                      onClick={() => moveUp(index)}
                      disabled={index === 0 || updateOrder.isPending}
                      aria-label={`Move ${link.tabLabel} up`}
                      data-ocid={`quick-link-up-${link.id}`}
                    >
                      <ArrowUp className="w-3 h-3" />
                    </Button>
                    <Button
                      variant="outline"
                      size="icon"
                      className="w-7 h-7"
                      onClick={() => moveDown(index)}
                      disabled={
                        index === sorted.length - 1 || updateOrder.isPending
                      }
                      aria-label={`Move ${link.tabLabel} down`}
                      data-ocid={`quick-link-down-${link.id}`}
                    >
                      <ArrowDown className="w-3 h-3" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </AdminLayout>
    </ProtectedRoute>
  );
}
