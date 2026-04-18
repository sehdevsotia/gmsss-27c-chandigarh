/**
 * Language-aware field helpers for multilingual content.
 *
 * Usage:
 *   pick(item.titleEn, item.titleHi, item.titlePa, lang)
 *   getLangField(item, 'title', lang)
 */

export type Lang = "en" | "hi" | "pa";

/**
 * pick — simple inline helper.
 * Returns the string for `lang`, falling back to `en` if the
 * requested translation is an empty string.
 */
export function pick(en: string, hi: string, pa: string, lang: Lang): string {
  if (lang === "hi") return hi?.trim() ? hi : en;
  if (lang === "pa") return pa?.trim() ? pa : en;
  return en;
}

/**
 * getLangField — generic record helper.
 * Looks up `field + lang` (e.g. "titleEn" when lang="en") on a record.
 * Falls back: requested lang → "en" → "".
 */
export function getLangField<T extends Record<string, string>>(
  record: T,
  field: string,
  lang: Lang,
): string {
  const suffix = lang === "en" ? "En" : lang === "hi" ? "Hi" : "Pa";
  const key = `${field}${suffix}` as keyof T;
  const fallbackKey = `${field}En` as keyof T;
  const val = record[key];
  if (typeof val === "string" && val.trim()) return val;
  const fallback = record[fallbackKey];
  return typeof fallback === "string" ? fallback : "";
}
