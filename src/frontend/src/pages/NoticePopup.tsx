import { X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useNotice } from "../hooks/useBackend";
import { useI18n } from "../i18n/index";
import { pick } from "../utils/lang";

const SESSION_KEY = "notice_dismissed";

const FONT_SIZE_MAP: Record<string, string> = {
  small: "0.875rem",
  medium: "1rem",
  large: "1.125rem",
  "extra-large": "1.3rem",
};

const FONT_FAMILY_MAP: Record<string, string> = {
  "sans-serif": "system-ui, sans-serif",
  serif: "Georgia, serif",
  monospace: "'Courier New', monospace",
  cursive: "cursive",
};

// Canvas size → modal max-width and min-height
const CANVAS_SIZE_MAP: Record<string, { maxWidth: string; minHeight: string }> =
  {
    small: { maxWidth: "380px", minHeight: "260px" },
    medium: { maxWidth: "595px", minHeight: "380px" },
    large: { maxWidth: "760px", minHeight: "500px" },
  };

export function NoticePopup() {
  const { data: notice } = useNotice();
  const { lang } = useI18n();
  const [visible, setVisible] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    if (!notice) return;
    if (!notice.isEnabled) return;
    const dismissed = sessionStorage.getItem(SESSION_KEY);
    if (dismissed) return;
    setVisible(true);
  }, [notice]);

  // Close on Escape
  useEffect(() => {
    if (!visible) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") handleClose();
    }
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [visible]); // eslint-disable-line react-hooks/exhaustive-deps

  function handleClose() {
    sessionStorage.setItem(SESSION_KEY, "1");
    setVisible(false);
  }

  if (!visible || !notice?.isEnabled) return null;

  // Font styling from backend
  const fontSize = FONT_SIZE_MAP[notice.fontSize ?? "large"] ?? "1.125rem";
  const fontColor = notice.fontColor ?? "#1a1a1a";
  const isBold = notice.isBold ?? true;
  const isItalic = notice.isItalic ?? false;
  const isUnderline = notice.isUnderline ?? false;

  // Extra fields from localStorage (via useNotice hook)
  const fontFamily =
    FONT_FAMILY_MAP[notice.fontFamily ?? "sans-serif"] ??
    "system-ui, sans-serif";
  const textAlign =
    (notice.textAlign as React.CSSProperties["textAlign"]) ?? "left";
  const canvasSize =
    CANVAS_SIZE_MAP[notice.canvasSize ?? "medium"] ?? CANVAS_SIZE_MAP.medium;
  const imageUrl = notice.imageUrl ?? "";

  // Lang-aware title and content
  const noticeTitle = pick(
    notice.titleEn || notice.title || "Notice",
    notice.titleHi,
    notice.titlePa,
    lang,
  );
  const noticeContent = pick(
    notice.contentEn || notice.content || "",
    notice.contentHi,
    notice.contentPa,
    lang,
  );

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 z-[9998] bg-black/60 backdrop-blur-sm"
        aria-hidden="true"
        data-ocid="notice.backdrop"
      />

      {/* Outer centering wrapper — scrollable on small viewports */}
      <dialog
        ref={dialogRef}
        open
        aria-labelledby="notice-title"
        className="fixed z-[9999] inset-0 m-auto flex items-start justify-center p-4 bg-transparent border-0 w-full overflow-y-auto"
        style={{ maxWidth: `calc(${canvasSize.maxWidth} + 2rem)` }}
        data-ocid="notice.dialog"
      >
        {/* Inner card */}
        <div
          className="relative w-full flex flex-col rounded-lg overflow-hidden shadow-2xl my-auto"
          style={{ minHeight: canvasSize.minHeight, maxHeight: "92vh" }}
          onClick={(e) => e.stopPropagation()}
          onKeyDown={(e) => e.stopPropagation()}
          role="presentation"
        >
          {/* ── Royal blue header area with school branding ── */}
          <div
            className="flex-shrink-0 flex flex-col items-center pb-4 pt-5 px-5"
            style={{ backgroundColor: "#1a3a6b" }}
          >
            {/* School logo */}
            <div
              className="w-16 h-16 rounded-full bg-white/90 border-2 overflow-hidden flex items-center justify-center mb-3 shadow-md"
              style={{ borderColor: "#c9a84c" }}
            >
              <img
                src="/assets/images/school-logo.jpeg"
                alt="GMSSS 27C School Logo"
                className="w-full h-full object-contain"
                onContextMenu={(e) => e.preventDefault()}
                onDragStart={(e) => e.preventDefault()}
              />
            </div>

            {/* School name */}
            <p
              className="text-center font-display font-black text-lg leading-tight"
              style={{ color: "#ffffff" }}
            >
              Govt. Model Sr. Sec. School
            </p>
            {/* School address */}
            <p
              className="text-center text-xs font-semibold mt-0.5 tracking-wide"
              style={{ color: "#c9a84c" }}
            >
              Sector 27C, Chandigarh – 160019
            </p>

            {/* Divider + notice title row */}
            <div
              className="w-full mt-4 pt-3 border-t flex items-center justify-between gap-3"
              style={{ borderColor: "rgba(201,168,76,0.4)" }}
            >
              <h2
                id="notice-title"
                className="text-white font-bold text-base leading-tight font-display pr-2 flex-1"
              >
                {noticeTitle}
              </h2>

              {/* Close button */}
              <button
                type="button"
                onClick={handleClose}
                aria-label="Close notice"
                data-ocid="notice.close_button"
                className="flex-shrink-0 flex items-center justify-center rounded w-10 h-10 transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-white hover:scale-110 active:scale-95"
                style={{ backgroundColor: "#c9a84c" }}
              >
                <X className="w-5 h-5 text-white" strokeWidth={2.5} />
              </button>
            </div>
          </div>

          {/* ── Optional notice image ── */}
          {imageUrl && (
            <div
              className="flex-shrink-0 bg-white px-6 pt-4"
              data-ocid="notice.image"
            >
              <img
                src={imageUrl}
                alt="Notice illustration"
                className="w-full rounded object-contain mx-auto"
                style={{ maxHeight: "180px" }}
                onContextMenu={(e) => e.preventDefault()}
                onDragStart={(e) => e.preventDefault()}
                onError={(e) => {
                  (e.target as HTMLImageElement).style.display = "none";
                }}
              />
            </div>
          )}

          {/* ── White content area ── */}
          <div className="flex-1 overflow-y-auto bg-white px-6 py-5">
            <p
              className="leading-relaxed whitespace-pre-wrap"
              style={{
                fontSize,
                color: fontColor,
                fontWeight: isBold ? 700 : 400,
                fontStyle: isItalic ? "italic" : "normal",
                textDecoration: isUnderline ? "underline" : "none",
                fontFamily,
                textAlign,
              }}
              data-ocid="notice.content"
            >
              {noticeContent}
            </p>
          </div>

          {/* Footer bar */}
          <div
            className="flex items-center justify-between px-5 py-3 flex-shrink-0 border-t"
            style={{ backgroundColor: "#f0f4fa", borderColor: "#d0daea" }}
          >
            <span
              className="text-xs font-semibold tracking-wide"
              style={{ color: "#1a3a6b" }}
            >
              GMSSS Sector 27C, Chandigarh
            </span>
            <button
              type="button"
              onClick={handleClose}
              data-ocid="notice.dismiss_button"
              className="text-xs font-semibold px-4 py-1.5 rounded transition-all hover:opacity-90 active:scale-95"
              style={{
                backgroundColor: "#1a3a6b",
                color: "#c9a84c",
              }}
            >
              Close
            </button>
          </div>
        </div>
      </dialog>
    </>
  );
}
