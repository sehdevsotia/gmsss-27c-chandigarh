import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Search, Trash2, Users } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { AdminLayout } from "../../components/AdminLayout";
import {
  useAlumniCount,
  useAlumniRecords,
  useDeleteAlumni,
} from "../../hooks/useBackend";

export default function AdminAlumni() {
  const { data: alumni, isLoading } = useAlumniRecords();
  const { data: count } = useAlumniCount();
  const deleteAlumni = useDeleteAlumni();
  const [search, setSearch] = useState("");

  const filtered = (alumni ?? []).filter((a) => {
    const q = search.toLowerCase();
    return (
      a.name.toLowerCase().includes(q) ||
      a.email.toLowerCase().includes(q) ||
      a.mobile.includes(q) ||
      a.yearOfStudy.includes(q)
    );
  });

  function handleDelete(id: bigint, name: string) {
    if (!confirm(`Delete alumni record for "${name}"?`)) return;
    deleteAlumni.mutate(id, {
      onSuccess: () => toast.success("Record deleted"),
      onError: () => toast.error("Failed to delete"),
    });
  }

  function formatDate(ts: bigint) {
    try {
      return new Date(Number(ts) / 1_000_000).toLocaleDateString("en-IN");
    } catch {
      return "—";
    }
  }

  return (
    <AdminLayout title="Alumni Registrations">
      <div className="space-y-6">
        {/* Stats */}
        <div className="flex items-center gap-4">
          <Card className="flex items-center gap-3 px-5 py-3">
            <Users className="w-5 h-5 text-primary" />
            <div>
              <p className="text-xs text-muted-foreground">Total Alumni</p>
              <p className="text-2xl font-bold text-primary">
                {count !== undefined ? Number(count) : "—"}
              </p>
            </div>
          </Card>
        </div>

        {/* Search */}
        <div className="relative max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            className="pl-9"
            placeholder="Search by name, email, mobile, year…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            data-ocid="alumni.search_input"
          />
        </div>

        {/* Table */}
        <Card className="overflow-hidden">
          {isLoading ? (
            <div className="p-6 space-y-3">
              {[1, 2, 3].map((i) => (
                <Skeleton key={i} className="h-10 w-full" />
              ))}
            </div>
          ) : filtered.length === 0 ? (
            <div
              className="p-10 text-center text-muted-foreground"
              data-ocid="alumni.empty_state"
            >
              {search
                ? "No alumni matched your search."
                : "No alumni registrations yet. Registrations from the public site will appear here."}
            </div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-8">#</TableHead>
                  <TableHead>Name</TableHead>
                  <TableHead>Mobile</TableHead>
                  <TableHead>Year of Study</TableHead>
                  <TableHead>Email</TableHead>
                  <TableHead>Address</TableHead>
                  <TableHead>Registered</TableHead>
                  <TableHead className="w-16">Action</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filtered.map((record, idx) => (
                  <TableRow
                    key={record.id.toString()}
                    data-ocid={`alumni.item.${idx + 1}`}
                  >
                    <TableCell className="text-muted-foreground text-xs">
                      {idx + 1}
                    </TableCell>
                    <TableCell className="font-medium">{record.name}</TableCell>
                    <TableCell>{record.mobile}</TableCell>
                    <TableCell>
                      <Badge variant="outline">{record.yearOfStudy}</Badge>
                    </TableCell>
                    <TableCell className="text-sm text-muted-foreground">
                      {record.email || "—"}
                    </TableCell>
                    <TableCell className="text-sm text-muted-foreground max-w-[180px] truncate">
                      {record.presentAddress || "—"}
                    </TableCell>
                    <TableCell className="text-xs text-muted-foreground">
                      {formatDate(record.registeredAt)}
                    </TableCell>
                    <TableCell>
                      <Button
                        size="icon"
                        variant="ghost"
                        className="text-destructive hover:text-destructive hover:bg-destructive/10 h-8 w-8"
                        onClick={() => handleDelete(record.id, record.name)}
                        data-ocid={`alumni.delete_button.${idx + 1}`}
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </Card>
      </div>
    </AdminLayout>
  );
}
