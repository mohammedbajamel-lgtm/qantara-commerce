import type { Locale } from "@/i18n/config";
import { en, type Dictionary } from "./en";
import { ar } from "./ar";

export type { Dictionary };

const dictionaries: Record<Locale, Dictionary> = {
  en,
  ar,
};

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale] ?? dictionaries.en;
}
