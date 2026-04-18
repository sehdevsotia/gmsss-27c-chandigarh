import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Network,
  Pencil,
  Phone,
  Plus,
  Save,
  School,
  Trash2,
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { AdminLayout } from "../../components/AdminLayout";
import { ProtectedRoute } from "../../components/ProtectedRoute";
import type { ClusterSchool } from "../../hooks/useBackend";
import {
  useAddClusterSchool,
  useClusterSchools,
  useDeleteClusterSchool,
  useUpdateClusterSchool,
} from "../../hooks/useBackend";

type SchoolForm = {
  schoolName: string;
  principalName: string;
  contactNo: string;
  order: bigint;
};

const emptyForm = (): SchoolForm => ({
  schoolName: "",
  principalName: "",
  contactNo: "",
  order: BigInt(0),
});

export default function AdminClusterHead() {
  const { data: schools, isLoading } = useClusterSchools();
  const add = useAddClusterSchool();
  const update = useUpdateClusterSchool();
  const del = useDeleteClusterSchool();

  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState<ClusterSchool | null>(null);
  const [form, setForm] = useState<SchoolForm>(emptyForm());
  const [deleteTarget, setDeleteTarget] = useState<bigint | null>(null);

  function openAdd() {
    setEditing(null);
    setForm(emptyForm());
    setShowForm(true);
  }

  function openEdit(s: ClusterSchool) {
    setEditing(s);
    setForm({
      schoolName: s.schoolName,
      principalName: s.principalName,
      contactNo: s.contactNo,
      order: s.order,
    });
    setShowForm(true);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    try {
      if (editing) {
        await update.mutateAsync({ id: editing.id, ...form });
        toast.success("Cluster school updated.");
      } else {
        await add.mutateAsync({ id: BigInt(0), ...form });
        toast.success("Cluster school added.");
      }
      setShowForm(false);
      setEditing(null);
    } catch {
      toast.error("Failed to save cluster school.");
    }
  }

  async function handleDelete() {
    if (deleteTarget === null) return;
    try {
      await del.mutateAsync(deleteTarget);
      toast.success("Cluster school deleted.");
    } catch {
      toast.error("Delete failed.");
    }
    setDeleteTarget(null);
  }

  const sorted = [...(schools ?? [])].sort(
    (a, b) => Number(a.order) - Number(b.order),
  );

  return (
    <ProtectedRoute>
      <AdminLayout title="School as Cluster Head">
        <div className="flex justify-between items-center mb-5">
          <p className="text-sm text-muted-foreground">
            Manage the list of cluster schools under GMSSS Sector 27C.
          </p>
          <Button
            onClick={openAdd}
            className="bg-primary text-primary-foreground hover:bg-primary/90"
            data-ocid="add-cluster-school-btn"
          >
            <Plus className="w-4 h-4 mr-2" /> Add School
          </Button>
        </div>

        {showForm && (
          <div
            className="bg-card border rounded p-5 mb-6 card-shadow"
            data-ocid="cluster-school-form"
          >
            <h3 className="font-display font-bold text-primary text-base mb-4">
              {editing ? "Edit Cluster School" : "Add Cluster School"}
            </h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-1.5">
                <Label htmlFor="cs-name">School Name *</Label>
                <Input
                  id="cs-name"
                  required
                  value={form.schoolName}
                  onChange={(e) =>
                    setForm({ ...form, schoolName: e.target.value })
                  }
                  placeholder="e.g. Govt. Model Sr. Sec. School, Sector 15C"
                  data-ocid="cs-name-input"
                />
              </div>
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <Label htmlFor="cs-principal">Principal Name *</Label>
                  <Input
                    id="cs-principal"
                    required
                    value={form.principalName}
                    onChange={(e) =>
                      setForm({ ...form, principalName: e.target.value })
                    }
                    placeholder="e.g. Mrs. Ranjit Kaur"
                    data-ocid="cs-principal-input"
                  />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="cs-contact">Contact Number *</Label>
                  <Input
                    id="cs-contact"
                    required
                    value={form.contactNo}
                    onChange={(e) =>
                      setForm({ ...form, contactNo: e.target.value })
                    }
                    placeholder="e.g. 0172-2630100"
                    data-ocid="cs-contact-input"
                  />
                </div>
              </div>
              <div className="space-y-1.5 max-w-xs">
                <Label htmlFor="cs-order">Display Order</Label>
                <Input
                  id="cs-order"
                  type="number"
                  min="0"
                  value={Number(form.order)}
                  onChange={(e) =>
                    setForm({ ...form, order: BigInt(e.target.value || "0") })
                  }
                  data-ocid="cs-order-input"
                />
              </div>
              <div className="flex gap-2 pt-1">
                <Button
                  type="submit"
                  disabled={add.isPending || update.isPending}
                  className="bg-primary text-primary-foreground hover:bg-primary/90"
                  data-ocid="cs-save-btn"
                >
                  <Save className="w-4 h-4 mr-2" />
                  {editing ? "Update School" : "Add School"}
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => {
                    setShowForm(false);
                    setEditing(null);
                  }}
                >
                  Cancel
                </Button>
              </div>
            </form>
          </div>
        )}

        {isLoading ? (
          <div className="space-y-3">
            {[1, 2, 3, 4].map((k) => (
              <Skeleton key={k} className="h-16 w-full" />
            ))}
          </div>
        ) : sorted.length === 0 ? (
          <div
            className="text-center py-12 text-muted-foreground"
            data-ocid="cluster-empty-state"
          >
            <Network className="w-10 h-10 mx-auto mb-3 opacity-30" />
            <p className="font-medium">No cluster schools added yet.</p>
            <p className="text-sm mt-1">
              Click "Add School" to add a cluster school.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto" data-ocid="cluster-schools-list">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-muted/50 border-b border-border">
                  <th className="text-left px-3 py-2.5 font-semibold text-muted-foreground">
                    S.No.
                  </th>
                  <th className="text-left px-3 py-2.5 font-semibold text-muted-foreground">
                    School Name
                  </th>
                  <th className="text-left px-3 py-2.5 font-semibold text-muted-foreground">
                    Principal
                  </th>
                  <th className="text-left px-3 py-2.5 font-semibold text-muted-foreground">
                    Contact
                  </th>
                  <th className="text-right px-3 py-2.5 font-semibold text-muted-foreground">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody>
                {sorted.map((school, idx) => (
                  <tr
                    key={school.id.toString()}
                    className="border-b border-border bg-card hover:bg-muted/30 transition-colors"
                    data-ocid={`cluster-row-${school.id}`}
                  >
                    <td className="px-3 py-3 text-muted-foreground font-mono text-xs">
                      {idx + 1}
                    </td>
                    <td className="px-3 py-3">
                      <div className="flex items-center gap-2">
                        <School className="w-4 h-4 text-primary flex-shrink-0" />
                        <span className="font-medium text-foreground">
                          {school.schoolName}
                        </span>
                      </div>
                    </td>
                    <td className="px-3 py-3 text-foreground">
                      {school.principalName}
                    </td>
                    <td className="px-3 py-3">
                      <div className="flex items-center gap-1.5 text-foreground">
                        <Phone className="w-3.5 h-3.5 text-muted-foreground flex-shrink-0" />
                        {school.contactNo}
                      </div>
                    </td>
                    <td className="px-3 py-3">
                      <div className="flex justify-end gap-1">
                        <Button
                          size="icon"
                          variant="ghost"
                          onClick={() => openEdit(school)}
                          aria-label="Edit school"
                          data-ocid={`edit-cluster-${school.id}`}
                        >
                          <Pencil className="w-4 h-4" />
                        </Button>
                        <Button
                          size="icon"
                          variant="ghost"
                          className="text-destructive hover:text-destructive"
                          onClick={() => setDeleteTarget(school.id)}
                          aria-label="Delete school"
                          data-ocid={`delete-cluster-${school.id}`}
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        <AlertDialog
          open={deleteTarget !== null}
          onOpenChange={(open) => !open && setDeleteTarget(null)}
        >
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Remove Cluster School?</AlertDialogTitle>
              <AlertDialogDescription>
                This will permanently remove this school from the cluster head
                list. This action cannot be undone.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Cancel</AlertDialogCancel>
              <AlertDialogAction
                onClick={handleDelete}
                className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                data-ocid="confirm-delete-cluster"
              >
                Remove
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </AdminLayout>
    </ProtectedRoute>
  );
}
