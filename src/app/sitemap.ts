import type { MetadataRoute } from "next";
import { BRAND_CONFIG } from "@/config/brand";
import { SERVICE_SLUGS } from "@/data/services";
import { localePath } from "@/i18n/config";

const STATIC_ROUTES = [
  "/",
  "/services",
  ...SERVICE_SLUGS.map((slug) => `/services/${slug}`),
  "/product-studio",
  "/about",
  "/contact",
  "/privacy",
  "/terms",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = BRAND_CONFIG.siteUrl.replace(/\/$/, "");
  const lastModified = new Date();

  return STATIC_ROUTES.flatMap((route) => {
    const enUrl = `${baseUrl}${localePath("en", route)}`;
    const arUrl = `${baseUrl}${localePath("ar", route)}`;
    const priority = route === "/" ? 1.0 : route === "/product-studio" || route === "/services" ? 0.9 : 0.7;

    return [
      {
        url: enUrl,
        lastModified,
        changeFrequency: "weekly" as const,
        priority,
        alternates: {
          languages: {
            en: enUrl,
            ar: arUrl,
          },
        },
      },
      {
        url: arUrl,
        lastModified,
        changeFrequency: "weekly" as const,
        priority,
        alternates: {
          languages: {
            en: enUrl,
            ar: arUrl,
          },
        },
      },
    ];
  });
}
