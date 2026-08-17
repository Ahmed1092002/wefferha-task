export function formatNumber(value: number, locale: "ar" | "en") {
  return new Intl.NumberFormat(locale === "ar" ? "ar-EG" : "en-US", { notation: value > 9999 ? "compact" : "standard", maximumFractionDigits: 1 }).format(value);
}
export function formatDate(value: string, locale: "ar" | "en") {
  return new Intl.DateTimeFormat(locale === "ar" ? "ar-EG" : "en-US", { day: "numeric", month: "long", year: "numeric" }).format(new Date(value));
}
export function testingQuery(section?: string): string {
  if (typeof window === "undefined") return "";
  const source = new URLSearchParams(window.location.search);
  const target = new URLSearchParams();
  ["_delay", "_error", "_empty"].forEach((key) => { const value = source.get(key); if (value) target.set(key, value); });
  if (section) {
    ["delay", "error", "empty"].forEach((key) => { const value = source.get(`${section}_${key}`); if (value) target.set(`_${key}`, value); });
  }
  const result = target.toString();
  return result ? `?${result}` : "";
}
