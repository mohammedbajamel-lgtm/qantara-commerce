import type { Metadata } from "next";
import { BRAND_CONFIG } from "@/config/brand";
import { type Locale, localePath } from "@/i18n/config";

interface BuildMetadataArgs {
  locale: Locale;
  path: string;
  title: string;
  description: string;
}

export function buildPageMetadata({
  locale,
  path,
  title,
  description,
}: BuildMetadataArgs): Metadata {
  const brandName = BRAND_CONFIG.name[locale];
  const fullTitle = title.includes(brandName) ? title : `${title} | ${brandName}`;
  const canonicalPath = localePath(locale, path);
  const enPath = localePath("en", path);
  const arPath = localePath("ar", path);

  return {
    title: fullTitle,
    description,
    alternates: {
      canonical: canonicalPath,
      languages: {
        en: enPath,
        ar: arPath,
        "x-default": enPath,
      },
    },
    openGraph: {
      title: fullTitle,
      description,
      url: canonicalPath,
      siteName: brandName,
      locale: locale === "ar" ? "ar_SA" : "en_US",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
    },
  };
}
