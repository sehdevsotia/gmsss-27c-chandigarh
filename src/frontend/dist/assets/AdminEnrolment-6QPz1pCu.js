import { j as jsxRuntimeExports, S as Skeleton, r as reactExports } from "./index-KnhBsJW7.js";
import { B as Button } from "./button-DGcz0U6E.js";
import { I as Input } from "./input-PceTRRkh.js";
import { u as ue } from "./index-C13oSouj.js";
import { A as AdminLayout } from "./AdminLayout-D8EdCUkG.js";
import { P as ProtectedRoute } from "./ProtectedRoute-Dg0SAADh.js";
import { t as useEnrolment, U as Users, ag as useUpdateEnrolmentEntry } from "./useBackend-DAxSqeDc.js";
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
import "./file-text-BcKJIG_f.js";
import "./library-ddib6cU9.js";
import "./shield-check-BkZo2ANb.js";
import "./folder-open-BV_Qx-nY.js";
import "./graduation-cap-CgX-bNv6.js";
function EnrolmentRow({ entry }) {
  const update = useUpdateEnrolmentEntry();
  const [editing, setEditing] = reactExports.useState(false);
  const [boys, setBoys] = reactExports.useState(Number(entry.boys));
  const [girls, setGirls] = reactExports.useState(Number(entry.girls));
  const total = boys + girls;
  async function handleSave() {
    try {
      await update.mutateAsync({
        id: entry.id,
        className: entry.className,
        section: entry.section,
        boys: BigInt(boys),
        girls: BigInt(girls),
        total: BigInt(total)
      });
      ue.success(
        `${entry.className}${entry.section ? ` - ${entry.section}` : ""} updated.`
      );
      setEditing(false);
    } catch {
      ue.error("Failed to save enrolment data.");
    }
  }
  function handleCancel() {
    setBoys(Number(entry.boys));
    setGirls(Number(entry.girls));
    setEditing(false);
  }
  const displayLabel = entry.section ? `${entry.className} - ${entry.section}` : entry.className;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "tr",
    {
      className: "border-b border-border bg-card hover:bg-muted/30 transition-colors",
      "data-ocid": `enrolment-row-${entry.id}`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-3 font-medium text-foreground", children: displayLabel }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-3 text-right", children: editing ? /* @__PURE__ */ jsxRuntimeExports.jsx(
          Input,
          {
            type: "number",
            min: "0",
            value: boys,
            onChange: (e) => setBoys(Math.max(0, Number(e.target.value))),
            className: "w-20 text-right ml-auto",
            "data-ocid": `enrolment-boys-${entry.id}`
          }
        ) : /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "tabular-nums", children: Number(entry.boys) }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-3 text-right", children: editing ? /* @__PURE__ */ jsxRuntimeExports.jsx(
          Input,
          {
            type: "number",
            min: "0",
            value: girls,
            onChange: (e) => setGirls(Math.max(0, Number(e.target.value))),
            className: "w-20 text-right ml-auto",
            "data-ocid": `enrolment-girls-${entry.id}`
          }
        ) : /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "tabular-nums", children: Number(entry.girls) }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-3 text-right font-semibold text-primary tabular-nums", children: editing ? total : Number(entry.total) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex justify-end gap-1", children: editing ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              size: "sm",
              onClick: handleSave,
              disabled: update.isPending,
              className: "bg-primary text-primary-foreground hover:bg-primary/90 h-7 px-2.5",
              "data-ocid": `enrolment-save-${entry.id}`,
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Save, { className: "w-3 h-3 mr-1" }),
                " Save"
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              size: "sm",
              variant: "outline",
              onClick: handleCancel,
              className: "h-7 px-2",
              "data-ocid": `enrolment-cancel-${entry.id}`,
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "w-3 h-3" })
            }
          )
        ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            size: "icon",
            variant: "ghost",
            onClick: () => setEditing(true),
            "aria-label": `Edit ${displayLabel}`,
            "data-ocid": `enrolment-edit-${entry.id}`,
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(Pencil, { className: "w-4 h-4" })
          }
        ) }) })
      ]
    }
  );
}
function AdminEnrolment() {
  const { data: entries, isLoading } = useEnrolment();
  const sorted = [...entries ?? []].sort(
    (a, b) => Number(a.order) - Number(b.order)
  );
  const totalBoys = sorted.reduce((sum, e) => sum + Number(e.boys), 0);
  const totalGirls = sorted.reduce((sum, e) => sum + Number(e.girls), 0);
  const grandTotal = totalBoys + totalGirls;
  return /* @__PURE__ */ jsxRuntimeExports.jsx(ProtectedRoute, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(AdminLayout, { title: "Class-wise Enrolment", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-3xl", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-muted/40 border border-border rounded p-4 text-sm text-muted-foreground mb-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Users, { className: "inline w-4 h-4 mr-1.5 mb-0.5" }),
      "Update the class-wise student enrolment numbers. Total is calculated automatically from boys + girls counts."
    ] }),
    isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", children: ["a", "b", "c", "d", "e", "f", "g", "h", "i", "j"].map((k) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-12 w-full" }, k)) }) : sorted.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "text-center py-12 text-muted-foreground",
        "data-ocid": "enrolment-empty-state",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Users, { className: "w-10 h-10 mx-auto mb-3 opacity-30" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-medium", children: "No enrolment data found." }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm mt-1", children: "Enrolment entries will appear here once initialized." })
        ]
      }
    ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-x-auto", "data-ocid": "enrolment-admin-table", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-sm border-collapse", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "bg-muted/50 border-b border-border", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-3 py-2.5 font-semibold text-muted-foreground", children: "Class / Section" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-right px-3 py-2.5 font-semibold text-muted-foreground", children: "Boys" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-right px-3 py-2.5 font-semibold text-muted-foreground", children: "Girls" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-right px-3 py-2.5 font-semibold text-muted-foreground", children: "Total" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-right px-3 py-2.5 font-semibold text-muted-foreground", children: "Edit" })
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: sorted.map((entry) => /* @__PURE__ */ jsxRuntimeExports.jsx(EnrolmentRow, { entry }, entry.id.toString())) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("tfoot", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "bg-primary/10 border-t-2 border-primary/20", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-3 font-bold text-primary", children: "Grand Total" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-3 text-right font-bold text-primary tabular-nums", children: totalBoys }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-3 text-right font-bold text-primary tabular-nums", children: totalGirls }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-3 text-right font-bold text-primary tabular-nums", children: grandTotal }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", {})
      ] }) })
    ] }) })
  ] }) }) });
}
export {
  AdminEnrolment as default
};
