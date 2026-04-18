import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import { FileText, Pencil, Save, X } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import type { DisclosureDoc } from "../../backend.d.ts";
import { AdminLayout } from "../../components/AdminLayout";
import { ProtectedRoute } from "../../components/ProtectedRoute";
import { LangTabs, langPlaceholder } from "../../components/admin/LangTabs";
import {
  useDisclosureDocs,
  useUpdateDisclosureDoc,
} from "../../hooks/useBackend";

function DocRow({ doc }: { doc: DisclosureDoc }) {
  const update = useUpdateDisclosureDoc();
  const [editing, setEditing] = useState(false);
  const [docLabelEn, setDocLabelEn] = useState(doc.docLabelEn);
  const [docLabelHi, setDocLabelHi] = useState(doc.docLabelHi);
  const [docLabelPa, setDocLabelPa] = useState(doc.docLabelPa);
  const [pdfUrl, setPdfUrl] = useState(doc.pdfUrl);

  async function handleSave() {
    try {
      await update.mutateAsync({
        id: doc.id,
        docLabelEn,
        docLabelHi,
        docLabelPa,
        pdfUrl,
      });
      toast.success("Document saved.");
      setEditing(false);
    } catch {
      toast.error("Failed to save document.");
    }
  }

  function handleCancel() {
    setDocLabelEn(doc.docLabelEn);
    setDocLabelHi(doc.docLabelHi);
    setDocLabelPa(doc.docLabelPa);
    setPdfUrl(doc.pdfUrl);
    setEditing(false);
  }

  return (
    <div
      className="bg-card border rounded p-4 card-shadow"
      data-ocid={`disclosure-row-${doc.id}`}
    >
      {editing ? (
        <div className="space-y-3">
          <LangTabs>
            {(lang) => {
              const labels: Record<
                string,
                [string, React.Dispatch<React.SetStateAction<string>>]
              > = {
                en: [docLabelEn, setDocLabelEn],
                hi: [docLabelHi, setDocLabelHi],
                pa: [docLabelPa, setDocLabelPa],
              };
              const [val, setVal] = labels[lang];
              return (
                <div className="space-y-1.5">
                  <Label>Document Name</Label>
                  <Input
                    value={val}
                    onChange={(e) => setVal(e.target.value)}
                    placeholder={langPlaceholder(lang, "document name")}
                    data-ocid={`disclosure-label-${lang}-${doc.id}`}
                  />
                </div>
              );
            }}
          </LangTabs>
          <div className="space-y-1.5">
            <Label htmlFor={`doc-pdf-${doc.id}`}>PDF URL</Label>
            <Input
              id={`doc-pdf-${doc.id}`}
              value={pdfUrl}
              onChange={(e) => setPdfUrl(e.target.value)}
              placeholder="https://... (link to PDF file)"
              data-ocid={`disclosure-pdf-input-${doc.id}`}
            />
          </div>
          <div className="flex gap-2">
            <Button
              size="sm"
              onClick={handleSave}
              disabled={update.isPending}
              className="bg-primary text-primary-foreground hover:bg-primary/90"
              data-ocid={`disclosure-save-${doc.id}`}
            >
              <Save className="w-3.5 h-3.5 mr-1.5" /> Save
            </Button>
            <Button
              size="sm"
              variant="outline"
              onClick={handleCancel}
              data-ocid={`disclosure-cancel-${doc.id}`}
            >
              <X className="w-3.5 h-3.5 mr-1.5" /> Cancel
            </Button>
          </div>
        </div>
      ) : (
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-start gap-3 min-w-0">
            <span className="text-xs text-muted-foreground font-mono bg-muted rounded px-1.5 py-0.5 flex-shrink-0 mt-0.5">
              {String(Number(doc.order)).padStart(2, "0")}
            </span>
            <div className="min-w-0">
              <p className="font-medium text-sm text-foreground truncate">
                {doc.docLabelEn || (
                  <span className="text-muted-foreground italic">
                    No label set
                  </span>
                )}
              </p>
              {doc.pdfUrl ? (
                <a
                  href={doc.pdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs text-primary hover:underline truncate block max-w-xs"
                >
                  {doc.pdfUrl}
                </a>
              ) : (
                <p className="text-xs text-muted-foreground italic">
                  No PDF linked
                </p>
              )}
            </div>
          </div>
          <Button
            size="icon"
            variant="ghost"
            onClick={() => setEditing(true)}
            aria-label={`Edit document ${doc.docLabelEn}`}
            data-ocid={`disclosure-edit-${doc.id}`}
          >
            <Pencil className="w-4 h-4" />
          </Button>
        </div>
      )}
    </div>
  );
}

export default function AdminMandatoryDisclosure() {
  const { data: docs, isLoading } = useDisclosureDocs();
  const sorted = [...(docs ?? [])].sort(
    (a, b) => Number(a.order) - Number(b.order),
  );

  return (
    <ProtectedRoute>
      <AdminLayout title="Mandatory Public Disclosure">
        <div className="max-w-3xl">
          <div className="bg-muted/40 border border-border rounded p-4 text-sm text-muted-foreground mb-6">
            <FileText className="inline w-4 h-4 mr-1.5 mb-0.5" />
            Update the document names and PDF links. Click the edit icon on any
            row to update it. You can enter names in English, Hindi, and
            Punjabi.
          </div>

          {isLoading ? (
            <div className="space-y-3">
              {["a", "b", "c", "d", "e", "f", "g", "h"].map((k) => (
                <Skeleton key={k} className="h-16 w-full" />
              ))}
            </div>
          ) : sorted.length === 0 ? (
            <div
              className="text-center py-12 text-muted-foreground"
              data-ocid="disclosure-empty-state"
            >
              <FileText className="w-10 h-10 mx-auto mb-3 opacity-30" />
              <p className="font-medium">No disclosure documents found.</p>
              <p className="text-sm mt-1">
                Documents will appear here once initialized by the backend.
              </p>
            </div>
          ) : (
            <div className="space-y-3" data-ocid="disclosure-docs-list">
              {sorted.map((doc) => (
                <DocRow key={doc.id.toString()} doc={doc} />
              ))}
            </div>
          )}
        </div>
      </AdminLayout>
    </ProtectedRoute>
  );
}
