import { r as reactExports, j as jsxRuntimeExports, d as cn, S as Skeleton } from "./index-KnhBsJW7.js";
import { B as Button } from "./button-DGcz0U6E.js";
import { u as useComposedRefs } from "./index-BzM1XxH1.js";
import { P as Primitive, b as useControllableState, d as composeEventHandlers, c as createContextScope } from "./index-DEROsjMS.js";
import { a as usePrevious, u as useSize } from "./index-CaNDOleb.js";
import { P as Presence } from "./index-CblCY63I.js";
import { C as Check } from "./check-CjBR9ods.js";
import { I as Input } from "./input-PceTRRkh.js";
import { u as ue } from "./index-C13oSouj.js";
import { A as AdminLayout } from "./AdminLayout-D8EdCUkG.js";
import { P as ProtectedRoute } from "./ProtectedRoute-Dg0SAADh.js";
import { v as useFeeStructure, ah as useUpdateFeeEntry } from "./useBackend-DAxSqeDc.js";
import { I as IndianRupee } from "./star-7Ks2CAM2.js";
import { S as Save } from "./save-D8EWUH8m.js";
import { X } from "./x-BFiRA8Rf.js";
import "./authStore-B2vkxk9u.js";
import "./shield-C42GcRwv.js";
import "./users-round-BoLox22d.js";
import "./school-CaoSFwYZ.js";
import "./newspaper-BDAFzHZh.js";
import "./calendar-days-DNAE0or_.js";
import "./book-open-ByzdfoYW.js";
import "./building-2-CvN8pQHz.js";
import "./file-text-BcKJIG_f.js";
import "./library-ddib6cU9.js";
import "./shield-check-BkZo2ANb.js";
import "./folder-open-BV_Qx-nY.js";
import "./graduation-cap-CgX-bNv6.js";
var CHECKBOX_NAME = "Checkbox";
var [createCheckboxContext] = createContextScope(CHECKBOX_NAME);
var [CheckboxProviderImpl, useCheckboxContext] = createCheckboxContext(CHECKBOX_NAME);
function CheckboxProvider(props) {
  const {
    __scopeCheckbox,
    checked: checkedProp,
    children,
    defaultChecked,
    disabled,
    form,
    name,
    onCheckedChange,
    required,
    value = "on",
    // @ts-expect-error
    internal_do_not_use_render
  } = props;
  const [checked, setChecked] = useControllableState({
    prop: checkedProp,
    defaultProp: defaultChecked ?? false,
    onChange: onCheckedChange,
    caller: CHECKBOX_NAME
  });
  const [control, setControl] = reactExports.useState(null);
  const [bubbleInput, setBubbleInput] = reactExports.useState(null);
  const hasConsumerStoppedPropagationRef = reactExports.useRef(false);
  const isFormControl = control ? !!form || !!control.closest("form") : (
    // We set this to true by default so that events bubble to forms without JS (SSR)
    true
  );
  const context = {
    checked,
    disabled,
    setChecked,
    control,
    setControl,
    name,
    form,
    value,
    hasConsumerStoppedPropagationRef,
    required,
    defaultChecked: isIndeterminate(defaultChecked) ? false : defaultChecked,
    isFormControl,
    bubbleInput,
    setBubbleInput
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    CheckboxProviderImpl,
    {
      scope: __scopeCheckbox,
      ...context,
      children: isFunction(internal_do_not_use_render) ? internal_do_not_use_render(context) : children
    }
  );
}
var TRIGGER_NAME = "CheckboxTrigger";
var CheckboxTrigger = reactExports.forwardRef(
  ({ __scopeCheckbox, onKeyDown, onClick, ...checkboxProps }, forwardedRef) => {
    const {
      control,
      value,
      disabled,
      checked,
      required,
      setControl,
      setChecked,
      hasConsumerStoppedPropagationRef,
      isFormControl,
      bubbleInput
    } = useCheckboxContext(TRIGGER_NAME, __scopeCheckbox);
    const composedRefs = useComposedRefs(forwardedRef, setControl);
    const initialCheckedStateRef = reactExports.useRef(checked);
    reactExports.useEffect(() => {
      const form = control == null ? void 0 : control.form;
      if (form) {
        const reset = () => setChecked(initialCheckedStateRef.current);
        form.addEventListener("reset", reset);
        return () => form.removeEventListener("reset", reset);
      }
    }, [control, setChecked]);
    return /* @__PURE__ */ jsxRuntimeExports.jsx(
      Primitive.button,
      {
        type: "button",
        role: "checkbox",
        "aria-checked": isIndeterminate(checked) ? "mixed" : checked,
        "aria-required": required,
        "data-state": getState(checked),
        "data-disabled": disabled ? "" : void 0,
        disabled,
        value,
        ...checkboxProps,
        ref: composedRefs,
        onKeyDown: composeEventHandlers(onKeyDown, (event) => {
          if (event.key === "Enter") event.preventDefault();
        }),
        onClick: composeEventHandlers(onClick, (event) => {
          setChecked((prevChecked) => isIndeterminate(prevChecked) ? true : !prevChecked);
          if (bubbleInput && isFormControl) {
            hasConsumerStoppedPropagationRef.current = event.isPropagationStopped();
            if (!hasConsumerStoppedPropagationRef.current) event.stopPropagation();
          }
        })
      }
    );
  }
);
CheckboxTrigger.displayName = TRIGGER_NAME;
var Checkbox$1 = reactExports.forwardRef(
  (props, forwardedRef) => {
    const {
      __scopeCheckbox,
      name,
      checked,
      defaultChecked,
      required,
      disabled,
      value,
      onCheckedChange,
      form,
      ...checkboxProps
    } = props;
    return /* @__PURE__ */ jsxRuntimeExports.jsx(
      CheckboxProvider,
      {
        __scopeCheckbox,
        checked,
        defaultChecked,
        disabled,
        required,
        onCheckedChange,
        name,
        form,
        value,
        internal_do_not_use_render: ({ isFormControl }) => /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            CheckboxTrigger,
            {
              ...checkboxProps,
              ref: forwardedRef,
              __scopeCheckbox
            }
          ),
          isFormControl && /* @__PURE__ */ jsxRuntimeExports.jsx(
            CheckboxBubbleInput,
            {
              __scopeCheckbox
            }
          )
        ] })
      }
    );
  }
);
Checkbox$1.displayName = CHECKBOX_NAME;
var INDICATOR_NAME = "CheckboxIndicator";
var CheckboxIndicator = reactExports.forwardRef(
  (props, forwardedRef) => {
    const { __scopeCheckbox, forceMount, ...indicatorProps } = props;
    const context = useCheckboxContext(INDICATOR_NAME, __scopeCheckbox);
    return /* @__PURE__ */ jsxRuntimeExports.jsx(
      Presence,
      {
        present: forceMount || isIndeterminate(context.checked) || context.checked === true,
        children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          Primitive.span,
          {
            "data-state": getState(context.checked),
            "data-disabled": context.disabled ? "" : void 0,
            ...indicatorProps,
            ref: forwardedRef,
            style: { pointerEvents: "none", ...props.style }
          }
        )
      }
    );
  }
);
CheckboxIndicator.displayName = INDICATOR_NAME;
var BUBBLE_INPUT_NAME = "CheckboxBubbleInput";
var CheckboxBubbleInput = reactExports.forwardRef(
  ({ __scopeCheckbox, ...props }, forwardedRef) => {
    const {
      control,
      hasConsumerStoppedPropagationRef,
      checked,
      defaultChecked,
      required,
      disabled,
      name,
      value,
      form,
      bubbleInput,
      setBubbleInput
    } = useCheckboxContext(BUBBLE_INPUT_NAME, __scopeCheckbox);
    const composedRefs = useComposedRefs(forwardedRef, setBubbleInput);
    const prevChecked = usePrevious(checked);
    const controlSize = useSize(control);
    reactExports.useEffect(() => {
      const input = bubbleInput;
      if (!input) return;
      const inputProto = window.HTMLInputElement.prototype;
      const descriptor = Object.getOwnPropertyDescriptor(
        inputProto,
        "checked"
      );
      const setChecked = descriptor.set;
      const bubbles = !hasConsumerStoppedPropagationRef.current;
      if (prevChecked !== checked && setChecked) {
        const event = new Event("click", { bubbles });
        input.indeterminate = isIndeterminate(checked);
        setChecked.call(input, isIndeterminate(checked) ? false : checked);
        input.dispatchEvent(event);
      }
    }, [bubbleInput, prevChecked, checked, hasConsumerStoppedPropagationRef]);
    const defaultCheckedRef = reactExports.useRef(isIndeterminate(checked) ? false : checked);
    return /* @__PURE__ */ jsxRuntimeExports.jsx(
      Primitive.input,
      {
        type: "checkbox",
        "aria-hidden": true,
        defaultChecked: defaultChecked ?? defaultCheckedRef.current,
        required,
        disabled,
        name,
        value,
        form,
        ...props,
        tabIndex: -1,
        ref: composedRefs,
        style: {
          ...props.style,
          ...controlSize,
          position: "absolute",
          pointerEvents: "none",
          opacity: 0,
          margin: 0,
          // We transform because the input is absolutely positioned but we have
          // rendered it **after** the button. This pulls it back to sit on top
          // of the button.
          transform: "translateX(-100%)"
        }
      }
    );
  }
);
CheckboxBubbleInput.displayName = BUBBLE_INPUT_NAME;
function isFunction(value) {
  return typeof value === "function";
}
function isIndeterminate(checked) {
  return checked === "indeterminate";
}
function getState(checked) {
  return isIndeterminate(checked) ? "indeterminate" : checked ? "checked" : "unchecked";
}
function Checkbox({
  className,
  ...props
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Checkbox$1,
    {
      "data-slot": "checkbox",
      className: cn(
        "peer border-input dark:bg-input/30 data-[state=checked]:bg-primary data-[state=checked]:text-primary-foreground dark:data-[state=checked]:bg-primary data-[state=checked]:border-primary focus-visible:border-ring focus-visible:ring-ring/50 aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive size-4 shrink-0 rounded-[4px] border shadow-xs transition-shadow outline-none focus-visible:ring-[3px] disabled:cursor-not-allowed disabled:opacity-50",
        className
      ),
      ...props,
      children: /* @__PURE__ */ jsxRuntimeExports.jsx(
        CheckboxIndicator,
        {
          "data-slot": "checkbox-indicator",
          className: "flex items-center justify-center text-current transition-none",
          children: /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { className: "size-3.5" })
        }
      )
    }
  );
}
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
  "Gen Girl"
];
function FeeRow({ entry }) {
  const update = useUpdateFeeEntry();
  const [editing, setEditing] = reactExports.useState(false);
  const [amount, setAmount] = reactExports.useState(Number(entry.amount));
  const [enabled, setEnabled] = reactExports.useState(entry.enabled);
  async function handleSave() {
    try {
      await update.mutateAsync({
        id: entry.id,
        amount: BigInt(amount),
        enabled
      });
      ue.success(`${entry.category} (Class ${entry.class}) updated.`);
      setEditing(false);
    } catch {
      ue.error("Failed to save fee entry.");
    }
  }
  function handleCancel() {
    setAmount(Number(entry.amount));
    setEnabled(entry.enabled);
    setEditing(false);
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "tr",
    {
      className: "border-b border-border bg-card hover:bg-muted/30 transition-colors",
      "data-ocid": `fee-row-${entry.id}`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-3 font-medium text-foreground", children: entry.category }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-3 text-right", children: editing ? /* @__PURE__ */ jsxRuntimeExports.jsx(
          Input,
          {
            type: "number",
            min: "0",
            value: amount,
            onChange: (e) => setAmount(Math.max(0, Number(e.target.value))),
            className: "w-28 text-right ml-auto",
            "data-ocid": `fee-amount-${entry.id}`
          }
        ) : /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "tabular-nums font-medium", children: [
          "₹",
          Number(entry.amount).toLocaleString("en-IN")
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-3 text-center", children: editing ? /* @__PURE__ */ jsxRuntimeExports.jsx(
          Checkbox,
          {
            checked: enabled,
            onCheckedChange: (v) => setEnabled(!!v),
            "data-ocid": `fee-enabled-${entry.id}`
          }
        ) : /* @__PURE__ */ jsxRuntimeExports.jsx(
          "span",
          {
            className: `text-xs font-semibold px-2 py-0.5 rounded-full ${entry.enabled ? "bg-green-100 text-green-700" : "bg-muted text-muted-foreground"}`,
            children: entry.enabled ? "Shown" : "Hidden"
          }
        ) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex justify-end gap-1", children: editing ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              size: "sm",
              onClick: handleSave,
              disabled: update.isPending,
              className: "bg-primary text-primary-foreground hover:bg-primary/90 h-7 px-2.5",
              "data-ocid": `fee-save-${entry.id}`,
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
              "data-ocid": `fee-cancel-${entry.id}`,
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "w-3 h-3" })
            }
          )
        ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            size: "sm",
            variant: "ghost",
            onClick: () => setEditing(true),
            "aria-label": `Edit ${entry.category} fee`,
            "data-ocid": `fee-edit-${entry.id}`,
            children: "Edit"
          }
        ) }) })
      ]
    }
  );
}
function FlatClassTable({
  className,
  entries
}) {
  const ordered = BASE_CATEGORIES.map(
    (cat) => entries.find((e) => e.category === cat)
  ).filter((e) => e !== void 0);
  if (ordered.length === 0) return null;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-8", "data-ocid": `fee-class-${className}`, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("h3", { className: "font-display font-bold text-primary text-base mb-3 flex items-center gap-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: "w-1.5 h-5 rounded-full",
          style: { background: "#c9a84c" }
        }
      ),
      "Class ",
      className
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-x-auto rounded border", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-sm border-collapse", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "bg-muted/50 border-b border-border", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-3 py-2.5 font-semibold text-muted-foreground", children: "Category" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-right px-3 py-2.5 font-semibold text-muted-foreground", children: "Amount (₹)" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-center px-3 py-2.5 font-semibold text-muted-foreground", children: "Visibility" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-right px-3 py-2.5 font-semibold text-muted-foreground", children: "Action" })
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: ordered.map((entry) => /* @__PURE__ */ jsxRuntimeExports.jsx(FeeRow, { entry }, entry.id.toString())) })
    ] }) })
  ] });
}
function StreamClassTable({
  className,
  entries
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-10", "data-ocid": `fee-class-${className}`, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("h3", { className: "font-display font-bold text-primary text-base mb-4 flex items-center gap-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: "w-1.5 h-5 rounded-full",
          style: { background: "#c9a84c" }
        }
      ),
      "Class ",
      className
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-5", children: STREAMS.map((stream) => {
      const streamEntries = BASE_CATEGORIES.map(
        (cat) => entries.find((e) => e.category === `${stream} - ${cat}`)
      ).filter((e) => e !== void 0);
      if (streamEntries.length === 0) {
        return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "flex items-center gap-2 px-3 py-1.5 rounded-t",
              style: {
                background: "rgba(201,168,76,0.12)",
                borderLeft: "3px solid #c9a84c"
              },
              children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "span",
                {
                  className: "font-semibold text-sm",
                  style: { color: "#7a5f1a" },
                  children: [
                    stream,
                    " Stream"
                  ]
                }
              )
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-b border border-t-0 px-4 py-3 text-sm text-muted-foreground italic", children: [
            "No fee entries for ",
            stream,
            " stream in Class ",
            className,
            ". Backend may need to initialize these entries."
          ] })
        ] }, stream);
      }
      return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "flex items-center gap-2 px-3 py-1.5 rounded-t",
            style: {
              background: "rgba(201,168,76,0.12)",
              borderLeft: "3px solid #c9a84c"
            },
            children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "span",
              {
                className: "font-semibold text-sm",
                style: { color: "#7a5f1a" },
                children: [
                  stream,
                  " Stream"
                ]
              }
            )
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-x-auto rounded-b border border-t-0", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-sm border-collapse", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "bg-muted/50 border-b border-border", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-3 py-2.5 font-semibold text-muted-foreground", children: "Category" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-right px-3 py-2.5 font-semibold text-muted-foreground", children: "Amount (₹)" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-center px-3 py-2.5 font-semibold text-muted-foreground", children: "Visibility" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-right px-3 py-2.5 font-semibold text-muted-foreground", children: "Action" })
          ] }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: streamEntries.map((entry) => /* @__PURE__ */ jsxRuntimeExports.jsx(FeeRow, { entry }, entry.id.toString())) })
        ] }) })
      ] }, stream);
    }) })
  ] });
}
function AdminFeeStructure() {
  const { data: entries, isLoading } = useFeeStructure();
  const byClass = {};
  for (const e of entries ?? []) {
    const cls = e.class;
    if (!byClass[cls]) byClass[cls] = [];
    byClass[cls].push(e);
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx(ProtectedRoute, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(AdminLayout, { title: "Fee Structure", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-3xl", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-muted/40 border border-border rounded p-4 text-sm text-muted-foreground mb-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(IndianRupee, { className: "inline w-4 h-4 mr-1.5 mb-0.5" }),
      "Update lumpsum fee amounts for Classes 9–12. Classes 9 & 10 use flat categories; Classes 11 & 12 are grouped by stream (Arts, Science, Vocational). Toggle visibility to show/hide entries."
    ] }),
    isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-6", children: ["9", "10", "11", "12"].map((c) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-6 w-28 mb-3" }),
      BASE_CATEGORIES.map((cat) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-11 w-full mb-1" }, cat))
    ] }, c)) }) : (entries ?? []).length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "text-center py-12 text-muted-foreground",
        "data-ocid": "fee-empty-state",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(IndianRupee, { className: "w-10 h-10 mx-auto mb-3 opacity-30" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-medium", children: "No fee entries found." }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm mt-1", children: "Fee structure entries will appear here once initialized by the backend." })
        ]
      }
    ) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-ocid": "fee-admin-tables", children: [
      FLAT_CLASSES.map((cls) => {
        const clsEntries = byClass[cls] ?? [];
        if (clsEntries.length === 0) return null;
        return /* @__PURE__ */ jsxRuntimeExports.jsx(
          FlatClassTable,
          {
            className: cls,
            entries: clsEntries
          },
          cls
        );
      }),
      STREAM_CLASSES.map((cls) => /* @__PURE__ */ jsxRuntimeExports.jsx(
        StreamClassTable,
        {
          className: cls,
          entries: byClass[cls] ?? []
        },
        cls
      ))
    ] })
  ] }) }) });
}
export {
  AdminFeeStructure as default
};
