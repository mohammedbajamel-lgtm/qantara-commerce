export const LOCALES = ["en", "ar"] as const;
export type Locale = (typeof LOCALES)[number];
export const DEFAULT_LOCALE: Locale = "en";

export function isValidLocale(value: string): value is Locale {
  return (LOCALES as readonly string[]).includes(value);
}

export function getDirection(locale: Locale): "ltr" | "rtl" {
  return locale === "ar" ? "rtl" : "ltr";
}

/**
 * Generates a localized path where English uses clean root paths (`/services`)
 * and Arabic uses `/ar/services`.
 */
export function localePath(locale: Locale, path: string): string {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  if (locale === DEFAULT_LOCALE) {
    return normalized;
  }
  return normalized === "/" ? "/ar" : `/ar${normalized}`;
}

/**
 * Strips any leading locale prefix so we can switch languages cleanly while
 * preserving the user's current route.
 */
export function stripLocalePrefix(pathname: string): string {
  if (pathname === "/ar" || pathname === "/en") return "/";
  if (pathname.startsWith("/ar/")) return pathname.slice(3);
  if (pathname.startsWith("/en/")) return pathname.slice(3);
  return pathname || "/";
}
