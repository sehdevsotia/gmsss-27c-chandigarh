import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import {
  AlignCenter,
  AlignLeft,
  AlignRight,
  Bold,
  Image,
  Italic,
  Megaphone,
  Underline,
} from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { AdminLayout } from "../../components/AdminLayout";
import { ProtectedRoute } from "../../components/ProtectedRoute";
import { LangTabs, langPlaceholder } from "../../components/admin/LangTabs";
import {
  useNotice,
  useSetNoticeEnabled,
  useUpdateNotice,
} from "../../hooks/useBackend";

type FontSize = "small" | "medium" | "large" | "extra-large";
type CanvasSize = "small" | "medium" | "large";
type TextAlign = "left" | "center" | "right";
type FontFamily = "sans-serif" | "serif" | "monospace" | "cursive";

const FONT_SIZES: { label: string; value: FontSize }[] = [
  { label: "Small", value: "small" },
  { label: "Medium", value: "medium" },
  { label: "Large", value: "large" },
  { label: "XL", value: "extra-large" },
];

const PRESET_COLORS = [
  { label: "Black", value: "#1a1a1a" },
  { label: "Royal Blue", value: "#1a3a6b" },
  { label: "Gold", value: "#c9a84c" },
  { label: "Red", value: "#cc0000" },
  { label: "Dark Green", value: "#006400" },
];

const FONT_FAMILIES: { label: string; value: FontFamily }[] = [
  { label: "Sans-serif", value: "sans-serif" },
  { label: "Serif", value: "serif" },
  { label: "Monospace", value: "monospace" },
  { label: "Cursive", value: "cursive" },
];

const CANVAS_SIZES: { label: string; value: CanvasSize; desc: string }[] = [
  { label: "Small", value: "small", desc: "~380px — compact notice" },
  { label: "Medium", value: "medium", desc: "~595px — standard (default)" },
  { label: "Large", value: "large", desc: "~760px — wide notice" },
];

const FONT_SIZE_CSS: Record<FontSize, string> = {
  small: "0.875rem",
  medium: "1rem",
  large: "1.125rem",
  "extra-large": "1.3rem",
};

const FONT_FAMILY_CSS: Record<FontFamily, string> = {
  "sans-serif": "system-ui, sans-serif",
  serif: "Georgia, serif",
  monospace: "'Courier New', monospace",
  cursive: "cursive",
};

function ToggleBtn({
  active,
  onClick,
  ocid,
  title,
  children,
}: {
  active: boolean;
  onClick: () => void;
  ocid: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      title={title}
      className="w-9 h-9 rounded border flex items-center justify-center transition-all"
      style={
        active
          ? { background: "#1a3a6b", color: "#ffffff", borderColor: "#1a3a6b" }
          : { borderColor: "#c0cce0", color: "#1a3a6b" }
      }
      data-ocid={ocid}
    >
      {children}
    </button>
  );
}

export default function AdminNotice() {
  const { data: notice, isLoading } = useNotice();
  const updateNotice = useUpdateNotice();
  const setEnabled = useSetNoticeEnabled();

  const [titleEn, setTitleEn] = useState("");
  const [titleHi, setTitleHi] = useState("");
  const [titlePa, setTitlePa] = useState("");
  const [contentEn, setContentEn] = useState("");
  const [contentHi, setContentHi] = useState("");
  const [contentPa, setContentPa] = useState("");
  const [fontSize, setFontSize] = useState<FontSize>("large");
  const [fontColor, setFontColor] = useState("#1a1a1a");
  const [isBold, setIsBold] = useState(true);
  const [isItalic, setIsItalic] = useState(false);
  const [isUnderline, setIsUnderline] = useState(false);
  // New fields
  const [imageUrl, setImageUrl] = useState("");
  const [fontFamily, setFontFamily] = useState<FontFamily>("sans-serif");
  const [textAlign, setTextAlign] = useState<TextAlign>("left");
  const [canvasSize, setCanvasSize] = useState<CanvasSize>("medium");

  useEffect(() => {
    if (notice) {
      const n = notice as typeof notice & {
        titleEn?: string;
        titleHi?: string;
        titlePa?: string;
        contentEn?: string;
        contentHi?: string;
        contentPa?: string;
        title?: string;
        content?: string;
        fontSize?: string;
        fontColor?: string;
        isBold?: boolean;
        isItalic?: boolean;
        isUnderline?: boolean;
        imageUrl?: string;
        fontFamily?: string;
        textAlign?: string;
        canvasSize?: string;
      };
      setTitleEn(n.titleEn ?? n.title ?? "");
      setTitleHi(n.titleHi ?? "");
      setTitlePa(n.titlePa ?? "");
      setContentEn(n.contentEn ?? n.content ?? "");
      setContentHi(n.contentHi ?? "");
      setContentPa(n.contentPa ?? "");
      setFontSize((n.fontSize as FontSize) || "large");
      setFontColor(n.fontColor || "#1a1a1a");
      setIsBold(n.isBold ?? true);
      setIsItalic(n.isItalic ?? false);
      setIsUnderline(n.isUnderline ?? false);
      setImageUrl(n.imageUrl ?? "");
      setFontFamily((n.fontFamily as FontFamily) || "sans-serif");
      setTextAlign((n.textAlign as TextAlign) || "left");
      setCanvasSize((n.canvasSize as CanvasSize) || "medium");
    }
  }, [notice]);

  function handleToggle(checked: boolean) {
    setEnabled.mutate(checked, {
      onSuccess: () =>
        toast.success(checked ? "Notice is now LIVE." : "Notice hidden."),
      onError: () => toast.error("Failed to update notice status."),
    });
  }

  function handleSave() {
    if (!titleEn.trim()) {
      toast.error("English title cannot be empty.");
      return;
    }
    if (!contentEn.trim()) {
      toast.error("English content cannot be empty.");
      return;
    }
    updateNotice.mutate(
      {
        titleEn: titleEn.trim(),
        titleHi: titleHi.trim(),
        titlePa: titlePa.trim(),
        contentEn: contentEn.trim(),
        contentHi: contentHi.trim(),
        contentPa: contentPa.trim(),
        fontSize,
        fontColor,
        isBold,
        isItalic,
        isUnderline,
        imageUrl: imageUrl.trim(),
        fontFamily,
        textAlign,
        canvasSize,
      },
      {
        onSuccess: () => toast.success("Notice saved successfully."),
        onError: () => toast.error("Failed to save notice."),
      },
    );
  }

  const isLive = notice?.isEnabled ?? false;

  return (
    <ProtectedRoute>
      <AdminLayout title="Notice Management">
        <div className="space-y-6 max-w-2xl">
          {/* Status */}
          <div className="bg-card border border-border rounded-lg p-5">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-primary/10 rounded flex items-center justify-center">
                <Megaphone className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold text-foreground text-sm">
                  Notice Visibility
                </h3>
                <p className="text-xs text-muted-foreground">
                  Control whether the notice popup appears to site visitors
                </p>
              </div>
              <div className="ml-auto">
                {isLoading ? (
                  <div className="h-5 w-16 bg-muted animate-pulse rounded-full" />
                ) : isLive ? (
                  <Badge
                    className="bg-green-100 text-green-800 border-green-300 font-semibold"
                    data-ocid="notice.live_badge"
                  >
                    ● Notice is LIVE
                  </Badge>
                ) : (
                  <Badge
                    variant="secondary"
                    className="font-semibold"
                    data-ocid="notice.hidden_badge"
                  >
                    ● Notice is Hidden
                  </Badge>
                )}
              </div>
            </div>
            <div className="flex items-center gap-3 pt-3 border-t border-border">
              <Switch
                id="notice-toggle"
                checked={isLive}
                onCheckedChange={handleToggle}
                disabled={isLoading || setEnabled.isPending}
                data-ocid="notice.toggle"
              />
              <Label
                htmlFor="notice-toggle"
                className="font-medium cursor-pointer select-none"
              >
                Show notice to visitors
              </Label>
              <span className="text-xs text-muted-foreground ml-1">
                {isLive
                  ? "Turn OFF to hide from all visitors"
                  : "Turn ON to show popup when visitors open the site"}
              </span>
            </div>
          </div>

          {/* Edit form */}
          <div className="bg-card border border-border rounded-lg p-5 space-y-5">
            <div
              className="rounded px-4 py-2 -mx-5 -mt-5 mb-4"
              style={{ backgroundColor: "#1a3a6b" }}
            >
              <p className="text-white font-semibold text-sm">
                Edit Notice Content
              </p>
            </div>

            <LangTabs>
              {(lang) => {
                const titles: Record<
                  string,
                  [string, React.Dispatch<React.SetStateAction<string>>]
                > = {
                  en: [titleEn, setTitleEn],
                  hi: [titleHi, setTitleHi],
                  pa: [titlePa, setTitlePa],
                };
                const contents: Record<
                  string,
                  [string, React.Dispatch<React.SetStateAction<string>>]
                > = {
                  en: [contentEn, setContentEn],
                  hi: [contentHi, setContentHi],
                  pa: [contentPa, setContentPa],
                };
                const [titleVal, setTitleVal] = titles[lang];
                const [contentVal, setContentVal] = contents[lang];
                return (
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <Label className="font-medium">
                        Notice Title {lang === "en" ? "*" : "(optional)"}
                      </Label>
                      <Input
                        value={titleVal}
                        onChange={(e) => setTitleVal(e.target.value)}
                        placeholder={langPlaceholder(lang, "notice title")}
                        maxLength={100}
                        disabled={isLoading}
                        data-ocid={`notice.title_${lang}`}
                      />
                      {lang === "en" && (
                        <p className="text-xs text-muted-foreground">
                          Appears in the blue header bar of the notice popup
                        </p>
                      )}
                    </div>
                    <div className="space-y-2">
                      <Label className="font-medium">
                        Notice Content {lang === "en" ? "*" : "(optional)"}
                      </Label>
                      <Textarea
                        value={contentVal}
                        onChange={(e) => setContentVal(e.target.value)}
                        placeholder={langPlaceholder(lang, "notice content")}
                        rows={6}
                        disabled={isLoading}
                        className="resize-y"
                        data-ocid={`notice.content_${lang}`}
                      />
                    </div>
                  </div>
                );
              }}
            </LangTabs>

            {/* Notice Image URL */}
            <div className="space-y-2">
              <Label className="font-medium flex items-center gap-1.5">
                <Image className="w-4 h-4" />
                Notice Image URL{" "}
                <span className="text-muted-foreground font-normal text-xs">
                  (optional)
                </span>
              </Label>
              <Input
                value={imageUrl}
                onChange={(e) => setImageUrl(e.target.value)}
                placeholder="https://example.com/image.png or Google Drive image link"
                disabled={isLoading}
                data-ocid="notice.image_url_input"
              />
              <p className="text-xs text-muted-foreground">
                If set, this image is shown below the school header and above
                the notice text in the popup.
              </p>
            </div>

            {/* Font Formatting */}
            <div className="space-y-4">
              <Label className="font-medium">Text Formatting</Label>

              {/* Font Size */}
              <div className="space-y-1.5">
                <p className="text-xs text-muted-foreground">Font Size</p>
                <div className="flex gap-2 flex-wrap">
                  {FONT_SIZES.map((s) => (
                    <button
                      key={s.value}
                      type="button"
                      onClick={() => setFontSize(s.value)}
                      className="px-3 py-1.5 rounded text-xs font-semibold border transition-all"
                      style={
                        fontSize === s.value
                          ? {
                              background: "#1a3a6b",
                              color: "#ffffff",
                              borderColor: "#1a3a6b",
                            }
                          : {
                              background: "transparent",
                              color: "#1a3a6b",
                              borderColor: "#c0cce0",
                            }
                      }
                      data-ocid={`notice.font_size.${s.value}`}
                    >
                      {s.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Font Family */}
              <div className="space-y-1.5">
                <p className="text-xs text-muted-foreground">Font Family</p>
                <div className="flex gap-2 flex-wrap">
                  {FONT_FAMILIES.map((f) => (
                    <button
                      key={f.value}
                      type="button"
                      onClick={() => setFontFamily(f.value)}
                      className="px-3 py-1.5 rounded text-xs font-semibold border transition-all"
                      style={
                        fontFamily === f.value
                          ? {
                              background: "#1a3a6b",
                              color: "#ffffff",
                              borderColor: "#1a3a6b",
                              fontFamily: FONT_FAMILY_CSS[f.value],
                            }
                          : {
                              background: "transparent",
                              color: "#1a3a6b",
                              borderColor: "#c0cce0",
                              fontFamily: FONT_FAMILY_CSS[f.value],
                            }
                      }
                      data-ocid={`notice.font_family.${f.value}`}
                    >
                      {f.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Font Color */}
              <div className="space-y-1.5">
                <p className="text-xs text-muted-foreground">Font Color</p>
                <div className="flex gap-2 flex-wrap">
                  {PRESET_COLORS.map((c) => (
                    <button
                      key={c.value}
                      type="button"
                      title={c.label}
                      onClick={() => setFontColor(c.value)}
                      className="w-7 h-7 rounded-full border-2 transition-transform hover:scale-110"
                      style={{
                        backgroundColor: c.value,
                        borderColor:
                          fontColor === c.value ? "#c9a84c" : "transparent",
                        boxShadow:
                          fontColor === c.value
                            ? "0 0 0 2px #c9a84c"
                            : "0 0 0 1px rgba(0,0,0,0.15)",
                      }}
                      data-ocid={`notice.font_color.${c.label.toLowerCase().replace(/\s+/g, "-")}`}
                    />
                  ))}
                </div>
              </div>

              {/* Style Toggles */}
              <div className="space-y-1.5">
                <p className="text-xs text-muted-foreground">Style</p>
                <div className="flex gap-2">
                  <ToggleBtn
                    active={isBold}
                    onClick={() => setIsBold((v) => !v)}
                    ocid="notice.bold_toggle"
                    title="Bold"
                  >
                    <Bold className="w-4 h-4" />
                  </ToggleBtn>
                  <ToggleBtn
                    active={isItalic}
                    onClick={() => setIsItalic((v) => !v)}
                    ocid="notice.italic_toggle"
                    title="Italic"
                  >
                    <Italic className="w-4 h-4" />
                  </ToggleBtn>
                  <ToggleBtn
                    active={isUnderline}
                    onClick={() => setIsUnderline((v) => !v)}
                    ocid="notice.underline_toggle"
                    title="Underline"
                  >
                    <Underline className="w-4 h-4" />
                  </ToggleBtn>
                </div>
              </div>

              {/* Text Alignment */}
              <div className="space-y-1.5">
                <p className="text-xs text-muted-foreground">Text Alignment</p>
                <div className="flex gap-2">
                  <ToggleBtn
                    active={textAlign === "left"}
                    onClick={() => setTextAlign("left")}
                    ocid="notice.align_left"
                    title="Align Left"
                  >
                    <AlignLeft className="w-4 h-4" />
                  </ToggleBtn>
                  <ToggleBtn
                    active={textAlign === "center"}
                    onClick={() => setTextAlign("center")}
                    ocid="notice.align_center"
                    title="Align Center"
                  >
                    <AlignCenter className="w-4 h-4" />
                  </ToggleBtn>
                  <ToggleBtn
                    active={textAlign === "right"}
                    onClick={() => setTextAlign("right")}
                    ocid="notice.align_right"
                    title="Align Right"
                  >
                    <AlignRight className="w-4 h-4" />
                  </ToggleBtn>
                </div>
              </div>
            </div>

            {/* Popup Canvas Size */}
            <div className="space-y-2">
              <Label className="font-medium">Popup Size</Label>
              <p className="text-xs text-muted-foreground -mt-1">
                Controls the width of the notice popup for all visitors
              </p>
              <div className="flex gap-3 flex-wrap">
                {CANVAS_SIZES.map((s) => (
                  <button
                    key={s.value}
                    type="button"
                    onClick={() => setCanvasSize(s.value)}
                    className="flex-1 min-w-[100px] rounded border px-3 py-2 text-left text-xs transition-all"
                    style={
                      canvasSize === s.value
                        ? {
                            background: "#1a3a6b",
                            color: "#ffffff",
                            borderColor: "#1a3a6b",
                          }
                        : {
                            background: "transparent",
                            color: "#1a3a6b",
                            borderColor: "#c0cce0",
                          }
                    }
                    data-ocid={`notice.canvas_size.${s.value}`}
                  >
                    <span className="font-semibold block">{s.label}</span>
                    <span
                      className="opacity-75"
                      style={canvasSize === s.value ? { color: "#fff" } : {}}
                    >
                      {s.desc}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Live Preview */}
            {contentEn.trim() && (
              <div className="space-y-1.5">
                <p className="text-xs text-muted-foreground font-medium">
                  Live Preview (English)
                </p>
                <div
                  className="rounded-lg border overflow-hidden"
                  style={{ borderColor: "#c9a84c40" }}
                  data-ocid="notice.preview"
                >
                  {/* Preview header */}
                  <div
                    className="flex items-center gap-2 px-4 py-2"
                    style={{ backgroundColor: "#1a3a6b" }}
                  >
                    <div className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center flex-shrink-0" />
                    <p className="text-white text-xs font-bold truncate">
                      Govt. Model Sr. Sec. School, Sector 27C
                    </p>
                  </div>
                  {/* Preview image */}
                  {imageUrl.trim() && (
                    <div className="bg-white px-4 pt-3">
                      <img
                        src={imageUrl}
                        alt="Notice preview"
                        className="max-w-full rounded object-contain mx-auto"
                        style={{ maxHeight: "120px" }}
                        onError={(e) => {
                          (e.target as HTMLImageElement).style.display = "none";
                        }}
                      />
                    </div>
                  )}
                  {/* Preview content */}
                  <div className="bg-white px-4 py-3">
                    <p
                      className="leading-relaxed whitespace-pre-wrap"
                      style={{
                        fontSize: FONT_SIZE_CSS[fontSize],
                        color: fontColor,
                        fontWeight: isBold ? 700 : 400,
                        fontStyle: isItalic ? "italic" : "normal",
                        textDecoration: isUnderline ? "underline" : "none",
                        fontFamily: FONT_FAMILY_CSS[fontFamily],
                        textAlign,
                      }}
                    >
                      {contentEn}
                    </p>
                  </div>
                </div>
              </div>
            )}

            <div className="flex items-center gap-3 pt-2">
              <Button
                onClick={handleSave}
                disabled={isLoading || updateNotice.isPending}
                className="font-semibold"
                style={{ backgroundColor: "#c9a84c", color: "#1a3a6b" }}
                data-ocid="notice.save_button"
              >
                {updateNotice.isPending ? "Saving…" : "Save Notice"}
              </Button>
              {updateNotice.isSuccess && (
                <span
                  className="text-sm text-green-700 font-medium"
                  data-ocid="notice.success_state"
                >
                  ✓ Saved
                </span>
              )}
            </div>
          </div>

          <div className="bg-muted/50 border border-border rounded-lg p-4 text-sm text-muted-foreground">
            <p className="font-medium text-foreground mb-1">How it works</p>
            <ul className="space-y-1 list-disc list-inside text-xs">
              <li>
                When enabled, the notice popup appears once per browser session
              </li>
              <li>
                Popup size controls the width: Small ≈ 380px, Medium ≈ 595px
                (default), Large ≈ 760px
              </li>
              <li>
                Visitors see the notice in their selected language
                (English/Hindi/Punjabi)
              </li>
              <li>
                Disabling the notice hides it immediately from all visitors
              </li>
            </ul>
          </div>
        </div>
      </AdminLayout>
    </ProtectedRoute>
  );
}
