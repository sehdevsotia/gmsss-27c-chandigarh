import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import { Pencil, Save, Users, X } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { AdminLayout } from "../../components/AdminLayout";
import { ProtectedRoute } from "../../components/ProtectedRoute";
import type { EnrolmentEntry } from "../../hooks/useBackend";
import { useEnrolment, useUpdateEnrolmentEntry } from "../../hooks/useBackend";

function EnrolmentRow({ entry }: { entry: EnrolmentEntry }) {
  const update = useUpdateEnrolmentEntry();
  const [editing, setEditing] = useState(false);
  const [boys, setBoys] = useState(Number(entry.boys));
  const [girls, setGirls] = useState(Number(entry.girls));

  const total = boys + girls;

  async function handleSave() {
    try {
      await update.mutateAsync({
        id: entry.id,
        className: entry.className,
        section: entry.section,
        boys: BigInt(boys),
        girls: BigInt(girls),
        total: BigInt(total),
      });
      toast.success(
        `${entry.className}${entry.section ? ` - ${entry.section}` : ""} updated.`,
      );
      setEditing(false);
    } catch {
      toast.error("Failed to save enrolment data.");
    }
  }

  function handleCancel() {
    setBoys(Number(entry.boys));
    setGirls(Number(entry.girls));
    setEditing(false);
  }

  const displayLabel = entry.section
    ? `${entry.className} - ${entry.section}`
    : entry.className;

  return (
    <tr
      className="border-b border-border bg-card hover:bg-muted/30 transition-colors"
      data-ocid={`enrolment-row-${entry.id}`}
    >
      <td className="px-3 py-3 font-medium text-foreground">{displayLabel}</td>
      <td className="px-3 py-3 text-right">
        {editing ? (
          <Input
            type="number"
            min="0"
            value={boys}
            onChange={(e) => setBoys(Math.max(0, Number(e.target.value)))}
            className="w-20 text-right ml-auto"
            data-ocid={`enrolment-boys-${entry.id}`}
          />
        ) : (
          <span className="tabular-nums">{Number(entry.boys)}</span>
        )}
      </td>
      <td className="px-3 py-3 text-right">
        {editing ? (
          <Input
            type="number"
            min="0"
            value={girls}
            onChange={(e) => setGirls(Math.max(0, Number(e.target.value)))}
            className="w-20 text-right ml-auto"
            data-ocid={`enrolment-girls-${entry.id}`}
          />
        ) : (
          <span className="tabular-nums">{Number(entry.girls)}</span>
        )}
      </td>
      <td className="px-3 py-3 text-right font-semibold text-primary tabular-nums">
        {editing ? total : Number(entry.total)}
      </td>
      <td className="px-3 py-3">
        <div className="flex justify-end gap-1">
          {editing ? (
            <>
              <Button
                size="sm"
                onClick={handleSave}
                disabled={update.isPending}
                className="bg-primary text-primary-foreground hover:bg-primary/90 h-7 px-2.5"
                data-ocid={`enrolment-save-${entry.id}`}
              >
                <Save className="w-3 h-3 mr-1" /> Save
              </Button>
              <Button
                size="sm"
                variant="outline"
                onClick={handleCancel}
                className="h-7 px-2"
                data-ocid={`enrolment-cancel-${entry.id}`}
              >
                <X className="w-3 h-3" />
              </Button>
            </>
          ) : (
            <Button
              size="icon"
              variant="ghost"
              onClick={() => setEditing(true)}
              aria-label={`Edit ${displayLabel}`}
              data-ocid={`enrolment-edit-${entry.id}`}
            >
              <Pencil className="w-4 h-4" />
            </Button>
          )}
        </div>
      </td>
    </tr>
  );
}

export default function AdminEnrolment() {
  const { data: entries, isLoading } = useEnrolment();

  const sorted = [...(entries ?? [])].sort(
    (a, b) => Number(a.order) - Number(b.order),
  );

  const totalBoys = sorted.reduce((sum, e) => sum + Number(e.boys), 0);
  const totalGirls = sorted.reduce((sum, e) => sum + Number(e.girls), 0);
  const grandTotal = totalBoys + totalGirls;

  return (
    <ProtectedRoute>
      <AdminLayout title="Class-wise Enrolment">
        <div className="max-w-3xl">
          <div className="bg-muted/40 border border-border rounded p-4 text-sm text-muted-foreground mb-6">
            <Users className="inline w-4 h-4 mr-1.5 mb-0.5" />
            Update the class-wise student enrolment numbers. Total is calculated
            automatically from boys + girls counts.
          </div>

          {isLoading ? (
            <div className="space-y-3">
              {["a", "b", "c", "d", "e", "f", "g", "h", "i", "j"].map((k) => (
                <Skeleton key={k} className="h-12 w-full" />
              ))}
            </div>
          ) : sorted.length === 0 ? (
            <div
              className="text-center py-12 text-muted-foreground"
              data-ocid="enrolment-empty-state"
            >
              <Users className="w-10 h-10 mx-auto mb-3 opacity-30" />
              <p className="font-medium">No enrolment data found.</p>
              <p className="text-sm mt-1">
                Enrolment entries will appear here once initialized.
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto" data-ocid="enrolment-admin-table">
              <table className="w-full text-sm border-collapse">
                <thead>
                  <tr className="bg-muted/50 border-b border-border">
                    <th className="text-left px-3 py-2.5 font-semibold text-muted-foreground">
                      Class / Section
                    </th>
                    <th className="text-right px-3 py-2.5 font-semibold text-muted-foreground">
                      Boys
                    </th>
                    <th className="text-right px-3 py-2.5 font-semibold text-muted-foreground">
                      Girls
                    </th>
                    <th className="text-right px-3 py-2.5 font-semibold text-muted-foreground">
                      Total
                    </th>
                    <th className="text-right px-3 py-2.5 font-semibold text-muted-foreground">
                      Edit
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {sorted.map((entry) => (
                    <EnrolmentRow key={entry.id.toString()} entry={entry} />
                  ))}
                </tbody>
                <tfoot>
                  <tr className="bg-primary/10 border-t-2 border-primary/20">
                    <td className="px-3 py-3 font-bold text-primary">
                      Grand Total
                    </td>
                    <td className="px-3 py-3 text-right font-bold text-primary tabular-nums">
                      {totalBoys}
                    </td>
                    <td className="px-3 py-3 text-right font-bold text-primary tabular-nums">
                      {totalGirls}
                    </td>
                    <td className="px-3 py-3 text-right font-bold text-primary tabular-nums">
                      {grandTotal}
                    </td>
                    <td />
                  </tr>
                </tfoot>
              </table>
            </div>
          )}
        </div>
      </AdminLayout>
    </ProtectedRoute>
  );
}
