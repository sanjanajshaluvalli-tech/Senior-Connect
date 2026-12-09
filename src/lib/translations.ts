import catalog from "./translation-catalog.json";

export type Lang = "en" | "kn" | "hi" | "ml";
export const LANGUAGES: { value: Lang; label: string }[] = [
  { value: "en", label: "English" },
  { value: "kn", label: "ಕನ್ನಡ" },
  { value: "hi", label: "हिन्दी" },
  { value: "ml", label: "മലയാളം" },
];
// Catalog entries are [Kannada, Malayalam, Hindi].
const INDEX: Record<Exclude<Lang, "en">, number> = { kn: 0, ml: 1, hi: 2 };
export function validLang(value: unknown): Lang {
  return value === "kn" || value === "ml" || value === "hi" ? value : "en";
}
export function translate(text: string, lang: Lang, values: Record<string, string | number> = {}): string {
  const entry = (catalog as Record<string, string[]>)[text];
  const result = lang === "en" ? text : entry?.[INDEX[lang]] ?? text;
  return result.replace(/\{(\w+)\}/g, (match, key: string) => String(values[key] ?? match));
}
const STRUCTURAL = ["id", "icon", "tone", "demo", "expect", "highlight", "level", "start", "screen", "kind", "lessonId", "requires"];
export function localize<T>(data: T, lang: Lang): T {
  if (typeof data === "string") return translate(data, lang) as T;
  if (Array.isArray(data)) return data.map(value => localize(value, lang)) as T;
  if (data && typeof data === "object") return Object.fromEntries(Object.entries(data).map(([key, value]) => [key, STRUCTURAL.includes(key) ? value : localize(value, lang)])) as T;
  return data;
}
