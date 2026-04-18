import { j as jsxRuntimeExports, S as Skeleton, r as reactExports } from "./index-KnhBsJW7.js";
import { B as Button } from "./button-DGcz0U6E.js";
import { I as Input } from "./input-PceTRRkh.js";
import { L as Label } from "./label-BFrOGw4U.js";
import { u as ue } from "./index-C13oSouj.js";
import { A as AdminLayout } from "./AdminLayout-D8EdCUkG.js";
import { P as ProtectedRoute } from "./ProtectedRoute-Dg0SAADh.js";
import { L as LangTabs, l as langPlaceholder } from "./LangTabs-DvHMqiBO.js";
import { r as useDisclosureDocs, ac as useUpdateDisclosureDoc } from "./useBackend-DAxSqeDc.js";
import { F as FileText } from "./file-text-BcKJIG_f.js";
import { S as Save } from "./save-D8EWUH8m.js";
import { X } from "./x-BFiRA8Rf.js";
import { P as Pencil } from "./pencil-DVaDBYfo.js";
import "./index-BzM1XxH1.js";
import "./authStore-B2vkxk9u.js";
import "./shield-C42GcRwv.js";
import "./users-round-BoLox22d.js";
import "./school-CaoSFwYZ.js";
import "./newspaper-BDAFzHZh.js";
import "./calendar-days-DNAE0or_.js";
import "./book-open-ByzdfoYW.js";
import "./building-2-CvN8pQHz.js";
import "./star-7Ks2CAM2.js";
import "./library-ddib6cU9.js";
import "./shield-check-BkZo2ANb.js";
import "./folder-open-BV_Qx-nY.js";
import "./graduation-cap-CgX-bNv6.js";
function DocRow({ doc }) {
  const update = useUpdateDisclosureDoc();
  const [editing, setEditing] = reactExports.useState(false);
  const [docLabelEn, setDocLabelEn] = reactExports.useState(doc.docLabelEn);
  const [docLabelHi, setDocLabelHi] = reactExports.useState(doc.docLabelHi);
  const [docLabelPa, setDocLabelPa] = reactExports.useState(doc.docLabelPa);
  const [pdfUrl, setPdfUrl] = reactExports.useState(doc.pdfUrl);
  async function handleSave() {
    try {
      await update.mutateAsync({
        id: doc.id,
        docLabelEn,
        docLabelHi,
        docLabelPa,
        pdfUrl
      });
      ue.success("Document saved.");
      setEditing(false);
    } catch {
      ue.error("Failed to save document.");
    }
  }
  function handleCancel() {
    setDocLabelEn(doc.docLabelEn);
    setDocLabelHi(doc.docLabelHi);
    setDocLabelPa(doc.docLabelPa);
    setPdfUrl(doc.pdfUrl);
    setEditing(false);
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      className: "bg-card border rounded p-4 card-shadow",
      "data-ocid": `disclosure-row-${doc.id}`,
      children: editing ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(LangTabs, { children: (lang) => {
          const labels = {
            en: [docLabelEn, setDocLabelEn],
            hi: [docLabelHi, setDocLabelHi],
            pa: [docLabelPa, setDocLabelPa]
          };
          const [val, setVal] = labels[lang];
          return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { children: "Document Name" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                value: val,
                onChange: (e) => setVal(e.target.value),
                placeholder: langPlaceholder(lang, "document name"),
                "data-ocid": `disclosure-label-${lang}-${doc.id}`
              }
            )
          ] });
        } }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: `doc-pdf-${doc.id}`, children: "PDF URL" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              id: `doc-pdf-${doc.id}`,
              value: pdfUrl,
              onChange: (e) => setPdfUrl(e.target.value),
              placeholder: "https://... (link to PDF file)",
              "data-ocid": `disclosure-pdf-input-${doc.id}`
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              size: "sm",
              onClick: handleSave,
              disabled: update.isPending,
              className: "bg-primary text-primary-foreground hover:bg-primary/90",
              "data-ocid": `disclosure-save-${doc.id}`,
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Save, { className: "w-3.5 h-3.5 mr-1.5" }),
                " Save"
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              size: "sm",
              variant: "outline",
              onClick: handleCancel,
              "data-ocid": `disclosure-cancel-${doc.id}`,
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "w-3.5 h-3.5 mr-1.5" }),
                " Cancel"
              ]
            }
          )
        ] })
      ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-3 min-w-0", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground font-mono bg-muted rounded px-1.5 py-0.5 flex-shrink-0 mt-0.5", children: String(Number(doc.order)).padStart(2, "0") }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-medium text-sm text-foreground truncate", children: doc.docLabelEn || /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground italic", children: "No label set" }) }),
            doc.pdfUrl ? /* @__PURE__ */ jsxRuntimeExports.jsx(
              "a",
              {
                href: doc.pdfUrl,
                target: "_blank",
                rel: "noopener noreferrer",
                className: "text-xs text-primary hover:underline truncate block max-w-xs",
                children: doc.pdfUrl
              }
            ) : /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground italic", children: "No PDF linked" })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            size: "icon",
            variant: "ghost",
            onClick: () => setEditing(true),
            "aria-label": `Edit document ${doc.docLabelEn}`,
            "data-ocid": `disclosure-edit-${doc.id}`,
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(Pencil, { className: "w-4 h-4" })
          }
        )
      ] })
    }
  );
}
function AdminMandatoryDisclosure() {
  const { data: docs, isLoading } = useDisclosureDocs();
  const sorted = [...docs ?? []].sort(
    (a, b) => Number(a.order) - Number(b.order)
  );
  return /* @__PURE__ */ jsxRuntimeExports.jsx(ProtectedRoute, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(AdminLayout, { title: "Mandatory Public Disclosure", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-3xl", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-muted/40 border border-border rounded p-4 text-sm text-muted-foreground mb-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(FileText, { className: "inline w-4 h-4 mr-1.5 mb-0.5" }),
      "Update the document names and PDF links. Click the edit icon on any row to update it. You can enter names in English, Hindi, and Punjabi."
    ] }),
    isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", children: ["a", "b", "c", "d", "e", "f", "g", "h"].map((k) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-16 w-full" }, k)) }) : sorted.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "text-center py-12 text-muted-foreground",
        "data-ocid": "disclosure-empty-state",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(FileText, { className: "w-10 h-10 mx-auto mb-3 opacity-30" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-medium", children: "No disclosure documents found." }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm mt-1", children: "Documents will appear here once initialized by the backend." })
        ]
      }
    ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", "data-ocid": "disclosure-docs-list", children: sorted.map((doc) => /* @__PURE__ */ jsxRuntimeExports.jsx(DocRow, { doc }, doc.id.toString())) })
  ] }) }) });
}
export {
  AdminMandatoryDisclosure as default
};
