import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { IndianRupee, Save, X } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { AdminLayout } from "../../components/AdminLayout";
import { ProtectedRoute } from "../../components/ProtectedRoute";
import type { FeeEntry } from "../../hooks/useBackend";
import { useFeeStructure, useUpdateFeeEntry } from "../../hooks/useBackend";

const FLAT_CLASSES = ["9", "10"];
const STREAM_CLASSES = ["11", "12"];
const STREAMS = ["Arts", "Science", "Vocational"];
const BASE_CATEGORIES = [
  "Boy",
  "Girl",
  "SC Boy",
  "SC Girl",
  "OBC Boy",
  "OBC Girl",
  "Gen Boy",
  "Gen Girl",
];

function FeeRow({ entry }: { entry: FeeEntry }) {
  const update = useUpdateFeeEntry();
  const [editing, setEditing] = useState(false);
  const [amount, setAmount] = useState(Number(entry.amount));
  const [enabled, setEnabled] = useState(entry.enabled);

  async function handleSave() {
    try {
      await update.mutateAsync({
        id: entry.id,
        amount: BigInt(amount),
        enabled,
      });
      toast.success(`${entry.category} (Class ${entry.class}) updated.`);
      setEditing(false);
    } catch {
      toast.error("Failed to save fee entry.");
    }
  }

  function handleCancel() {
    setAmount(Number(entry.amount));
    setEnabled(entry.enabled);
    setEditing(false);
  }

  return (
    <tr
      className="border-b border-border bg-card hover:bg-muted/30 transition-colors"
      data-ocid={`fee-row-${entry.id}`}
    >
      <td className="px-3 py-3 font-medium text-foreground">
        {entry.category}
      </td>
      <td className="px-3 py-3 text-right">
        {editing ? (
          <Input
            type="number"
            min="0"
            value={amount}
            onChange={(e) => setAmount(Math.max(0, Number(e.target.value)))}
            className="w-28 text-right ml-auto"
            data-ocid={`fee-amount-${entry.id}`}
          />
        ) : (
          <span className="tabular-nums font-medium">
            ₹{Number(entry.amount).toLocaleString("en-IN")}
          </span>
        )}
      </td>
      <td className="px-3 py-3 text-center">
        {editing ? (
          <Checkbox
            checked={enabled}
            onCheckedChange={(v) => setEnabled(!!v)}
            data-ocid={`fee-enabled-${entry.id}`}
          />
        ) : (
          <span
            className={`text-xs font-semibold px-2 py-0.5 rounded-full ${
              entry.enabled
                ? "bg-green-100 text-green-700"
                : "bg-muted text-muted-foreground"
            }`}
          >
            {entry.enabled ? "Shown" : "Hidden"}
          </span>
        )}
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
                data-ocid={`fee-save-${entry.id}`}
              >
                <Save className="w-3 h-3 mr-1" /> Save
              </Button>
              <Button
                size="sm"
                variant="outline"
                onClick={handleCancel}
                className="h-7 px-2"
                data-ocid={`fee-cancel-${entry.id}`}
              >
                <X className="w-3 h-3" />
              </Button>
            </>
          ) : (
            <Button
              size="sm"
              variant="ghost"
              onClick={() => setEditing(true)}
              aria-label={`Edit ${entry.category} fee`}
              data-ocid={`fee-edit-${entry.id}`}
            >
              Edit
            </Button>
          )}
        </div>
      </td>
    </tr>
  );
}

/** Flat table for classes 9 and 10 */
function FlatClassTable({
  className,
  entries,
}: {
  className: string;
  entries: FeeEntry[];
}) {
  // Order entries by BASE_CATEGORIES — find by exact category match
  const ordered = BASE_CATEGORIES.map((cat) =>
    entries.find((e) => e.category === cat),
  ).filter((e): e is FeeEntry => e !== undefined);

  if (ordered.length === 0) return null;

  return (
    <div className="mb-8" data-ocid={`fee-class-${className}`}>
      <h3 className="font-display font-bold text-primary text-base mb-3 flex items-center gap-2">
        <div
          className="w-1.5 h-5 rounded-full"
          style={{ background: "#c9a84c" }}
        />
        Class {className}
      </h3>
      <div className="overflow-x-auto rounded border">
        <table className="w-full text-sm border-collapse">
          <thead>
            <tr className="bg-muted/50 border-b border-border">
              <th className="text-left px-3 py-2.5 font-semibold text-muted-foreground">
                Category
              </th>
              <th className="text-right px-3 py-2.5 font-semibold text-muted-foreground">
                Amount (₹)
              </th>
              <th className="text-center px-3 py-2.5 font-semibold text-muted-foreground">
                Visibility
              </th>
              <th className="text-right px-3 py-2.5 font-semibold text-muted-foreground">
                Action
              </th>
            </tr>
          </thead>
          <tbody>
            {ordered.map((entry) => (
              <FeeRow key={entry.id.toString()} entry={entry} />
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

/** Stream-grouped admin table for classes 11 and 12.
 *  Always renders ALL streams and ALL categories — never hides rows. */
function StreamClassTable({
  className,
  entries,
}: {
  className: string;
  entries: FeeEntry[];
}) {
  // Always render even if entries is empty (shows "no data" state per stream)
  return (
    <div className="mb-10" data-ocid={`fee-class-${className}`}>
      <h3 className="font-display font-bold text-primary text-base mb-4 flex items-center gap-2">
        <div
          className="w-1.5 h-5 rounded-full"
          style={{ background: "#c9a84c" }}
        />
        Class {className}
      </h3>

      <div className="space-y-5">
        {STREAMS.map((stream) => {
          // Match entries whose category is in format "<Stream> - <Cat>"
          // e.g. "Arts - Boy", "Science - SC Girl", etc.
          const streamEntries = BASE_CATEGORIES.map((cat) =>
            entries.find((e) => e.category === `${stream} - ${cat}`),
          ).filter((e): e is FeeEntry => e !== undefined);

          // If no stream-prefixed entries found for this stream, show placeholder
          if (streamEntries.length === 0) {
            return (
              <div key={stream}>
                <div
                  className="flex items-center gap-2 px-3 py-1.5 rounded-t"
                  style={{
                    background: "rgba(201,168,76,0.12)",
                    borderLeft: "3px solid #c9a84c",
                  }}
                >
                  <span
                    className="font-semibold text-sm"
                    style={{ color: "#7a5f1a" }}
                  >
                    {stream} Stream
                  </span>
                </div>
                <div className="rounded-b border border-t-0 px-4 py-3 text-sm text-muted-foreground italic">
                  No fee entries for {stream} stream in Class {className}.
                  Backend may need to initialize these entries.
                </div>
              </div>
            );
          }

          return (
            <div key={stream}>
              <div
                className="flex items-center gap-2 px-3 py-1.5 rounded-t"
                style={{
                  background: "rgba(201,168,76,0.12)",
                  borderLeft: "3px solid #c9a84c",
                }}
              >
                <span
                  className="font-semibold text-sm"
                  style={{ color: "#7a5f1a" }}
                >
                  {stream} Stream
                </span>
              </div>
              <div className="overflow-x-auto rounded-b border border-t-0">
                <table className="w-full text-sm border-collapse">
                  <thead>
                    <tr className="bg-muted/50 border-b border-border">
                      <th className="text-left px-3 py-2.5 font-semibold text-muted-foreground">
                        Category
                      </th>
                      <th className="text-right px-3 py-2.5 font-semibold text-muted-foreground">
                        Amount (₹)
                      </th>
                      <th className="text-center px-3 py-2.5 font-semibold text-muted-foreground">
                        Visibility
                      </th>
                      <th className="text-right px-3 py-2.5 font-semibold text-muted-foreground">
                        Action
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {streamEntries.map((entry) => (
                      <FeeRow key={entry.id.toString()} entry={entry} />
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default function AdminFeeStructure() {
  const { data: entries, isLoading } = useFeeStructure();

  // Group all entries by class
  const byClass: Record<string, FeeEntry[]> = {};
  for (const e of entries ?? []) {
    const cls = e.class;
    if (!byClass[cls]) byClass[cls] = [];
    byClass[cls].push(e);
  }

  return (
    <ProtectedRoute>
      <AdminLayout title="Fee Structure">
        <div className="max-w-3xl">
          <div className="bg-muted/40 border border-border rounded p-4 text-sm text-muted-foreground mb-6">
            <IndianRupee className="inline w-4 h-4 mr-1.5 mb-0.5" />
            Update lumpsum fee amounts for Classes 9–12. Classes 9 &amp; 10 use
            flat categories; Classes 11 &amp; 12 are grouped by stream (Arts,
            Science, Vocational). Toggle visibility to show/hide entries.
          </div>

          {isLoading ? (
            <div className="space-y-6">
              {["9", "10", "11", "12"].map((c) => (
                <div key={c}>
                  <Skeleton className="h-6 w-28 mb-3" />
                  {BASE_CATEGORIES.map((cat) => (
                    <Skeleton key={cat} className="h-11 w-full mb-1" />
                  ))}
                </div>
              ))}
            </div>
          ) : (entries ?? []).length === 0 ? (
            <div
              className="text-center py-12 text-muted-foreground"
              data-ocid="fee-empty-state"
            >
              <IndianRupee className="w-10 h-10 mx-auto mb-3 opacity-30" />
              <p className="font-medium">No fee entries found.</p>
              <p className="text-sm mt-1">
                Fee structure entries will appear here once initialized by the
                backend.
              </p>
            </div>
          ) : (
            <div data-ocid="fee-admin-tables">
              {/* Classes 9 & 10 — flat */}
              {FLAT_CLASSES.map((cls) => {
                const clsEntries = byClass[cls] ?? [];
                if (clsEntries.length === 0) return null;
                return (
                  <FlatClassTable
                    key={cls}
                    className={cls}
                    entries={clsEntries}
                  />
                );
              })}

              {/* Classes 11 & 12 — stream-grouped (always rendered) */}
              {STREAM_CLASSES.map((cls) => (
                <StreamClassTable
                  key={cls}
                  className={cls}
                  entries={byClass[cls] ?? []}
                />
              ))}
            </div>
          )}
        </div>
      </AdminLayout>
    </ProtectedRoute>
  );
}
