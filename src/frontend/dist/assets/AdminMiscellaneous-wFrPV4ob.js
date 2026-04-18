import { r as reactExports, j as jsxRuntimeExports, S as Skeleton } from "./index-KnhBsJW7.js";
import { B as Button } from "./button-DGcz0U6E.js";
import { I as Input } from "./input-PceTRRkh.js";
import { L as Label } from "./label-BFrOGw4U.js";
import { T as Textarea } from "./textarea-BaPjutVF.js";
import { u as ue } from "./index-C13oSouj.js";
import { A as AdminLayout } from "./AdminLayout-D8EdCUkG.js";
import { P as ProtectedRoute } from "./ProtectedRoute-Dg0SAADh.js";
import { L as LangTabs, l as langPlaceholder } from "./LangTabs-DvHMqiBO.js";
import { y as useMiscellaneous, al as useUpdateMiscellaneous } from "./useBackend-DAxSqeDc.js";
import { P as Plus } from "./plus-CzMKcTCi.js";
import { T as Trash2 } from "./trash-2-BA3HAAn-.js";
import { S as Save } from "./save-D8EWUH8m.js";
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
function AdminMiscellaneous() {
  const { data, isLoading } = useMiscellaneous();
  const update = useUpdateMiscellaneous();
  const [descriptionEn, setDescriptionEn] = reactExports.useState("");
  const [descriptionHi, setDescriptionHi] = reactExports.useState("");
  const [descriptionPa, setDescriptionPa] = reactExports.useState("");
  const [links, setLinks] = reactExports.useState([]);
  const [dirty, setDirty] = reactExports.useState(false);
  reactExports.useEffect(() => {
    if (data) {
      setDescriptionEn(data.descriptionEn ?? "");
      setDescriptionHi(data.descriptionHi ?? "");
      setDescriptionPa(data.descriptionPa ?? "");
      setLinks(
        (data.links ?? []).map((l) => ({
          linkLabel: l.linkLabel,
          url: l.url,
          _key: crypto.randomUUID()
        }))
      );
      setDirty(false);
    }
  }, [data]);
  function addLink() {
    setLinks((prev) => [
      ...prev,
      { linkLabel: "", url: "", _key: crypto.randomUUID() }
    ]);
    setDirty(true);
  }
  function removeLink(index) {
    setLinks((prev) => prev.filter((_, i) => i !== index));
    setDirty(true);
  }
  function updateLink(index, field, value) {
    setLinks(
      (prev) => prev.map((l, i) => i === index ? { ...l, [field]: value } : l)
    );
    setDirty(true);
  }
  async function handleSave(e) {
    e.preventDefault();
    for (const lnk of links) {
      if (!lnk.linkLabel.trim() || !lnk.url.trim()) {
        ue.error("All link fields (label and URL) must be filled in.");
        return;
      }
    }
    const payload = {
      descriptionEn,
      descriptionHi,
      descriptionPa,
      links: links.map((l) => ({
        linkLabel: l.linkLabel.trim(),
        url: l.url.trim()
      }))
    };
    try {
      await update.mutateAsync(payload);
      ue.success("Miscellaneous content saved successfully.");
      setDirty(false);
    } catch {
      ue.error("Failed to save. Please try again.");
    }
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx(ProtectedRoute, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(AdminLayout, { title: "Miscellaneous", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-2xl", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm mb-6", children: "Manage the Miscellaneous page — add a description and useful links that will appear on the public page." }),
    isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-5 w-32" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-28 w-full" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-5 w-24" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-12 w-full" })
    ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleSave, className: "space-y-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Label,
          {
            className: "text-sm font-semibold",
            style: { color: "#1a3a6b" },
            children: "Description"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(LangTabs, { children: (lang) => {
          const descs = {
            en: [
              descriptionEn,
              (v) => {
                setDescriptionEn(v);
                setDirty(true);
              }
            ],
            hi: [
              descriptionHi,
              (v) => {
                setDescriptionHi(v);
                setDirty(true);
              }
            ],
            pa: [
              descriptionPa,
              (v) => {
                setDescriptionPa(v);
                setDirty(true);
              }
            ]
          };
          const [val, setVal] = descs[lang];
          return /* @__PURE__ */ jsxRuntimeExports.jsx(
            Textarea,
            {
              rows: 5,
              placeholder: langPlaceholder(lang, "description"),
              value: val,
              onChange: (e) => setVal(e.target.value),
              "data-ocid": `misc-description-${lang}`
            }
          );
        } }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Separate paragraphs with a blank line." })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Label,
            {
              className: "text-sm font-semibold",
              style: { color: "#1a3a6b" },
              children: [
                "Links (",
                links.length,
                ")"
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              type: "button",
              size: "sm",
              onClick: addLink,
              className: "text-xs",
              style: { background: "#1a3a6b", color: "#c9a84c" },
              "data-ocid": "misc-add-link-btn",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "w-3.5 h-3.5 mr-1" }),
                " Add Link"
              ]
            }
          )
        ] }),
        links.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground italic py-4 text-center border border-dashed rounded-lg", children: 'No links added yet. Click "Add Link" to add one.' }),
        links.map((lnk, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "flex gap-2 items-start p-3 rounded-lg border-2",
            style: { borderColor: "#c9a84c60" },
            "data-ocid": `misc-link-row-${i}`,
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 grid grid-cols-1 sm:grid-cols-2 gap-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Label,
                    {
                      htmlFor: `link-label-${i}`,
                      className: "text-xs text-muted-foreground",
                      children: "Link Label"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Input,
                    {
                      id: `link-label-${i}`,
                      placeholder: "e.g. Official Website",
                      value: lnk.linkLabel,
                      onChange: (e) => updateLink(i, "linkLabel", e.target.value),
                      "data-ocid": `misc-link-label-${i}`
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Label,
                    {
                      htmlFor: `link-url-${i}`,
                      className: "text-xs text-muted-foreground",
                      children: "URL"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Input,
                    {
                      id: `link-url-${i}`,
                      placeholder: "https://example.com",
                      value: lnk.url,
                      onChange: (e) => updateLink(i, "url", e.target.value),
                      "data-ocid": `misc-link-url-${i}`
                    }
                  )
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  type: "button",
                  variant: "ghost",
                  size: "icon",
                  className: "flex-shrink-0 mt-5 text-destructive hover:bg-destructive/10",
                  onClick: () => removeLink(i),
                  "aria-label": `Remove link ${i + 1}`,
                  "data-ocid": `misc-remove-link-${i}`,
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "w-4 h-4" })
                }
              )
            ]
          },
          lnk._key
        ))
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 pt-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Button,
          {
            type: "submit",
            disabled: update.isPending || !dirty,
            style: { background: "#1a3a6b", color: "#c9a84c" },
            "data-ocid": "misc-save-btn",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Save, { className: "w-4 h-4 mr-2" }),
              update.isPending ? "Saving…" : "Save Changes"
            ]
          }
        ),
        !dirty && !update.isPending && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground", children: "No unsaved changes." })
      ] })
    ] })
  ] }) }) });
}
export {
  AdminMiscellaneous as default
};
