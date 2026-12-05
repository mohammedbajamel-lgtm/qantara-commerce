import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { type Locale, localePath } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { SERVICES_DATA, type ServiceSlug } from "@/data/services";
import { cn } from "@/lib/cn";

interface ServicesBentoSectionProps {
  locale: Locale;
  dict: Dictionary;
}

const SHORT_CAPTIONS: Record<Locale, Record<ServiceSlug, string>> = {
  en: {
    "store-setup": "Launch clean on Shopify & Salla.",
    "store-management": "Ongoing catalog & storefront care.",
    "product-optimization": "Verified specs. Sharper listings.",
    "content-creation": "Natural English & Arabic copy.",
    integrations: "Connected tools, cleaner ops.",
    operations: "Repeatable store workflows.",
  },
  ar: {
    "store-setup": "إطلاق منظم على Shopify وسلة.",
    "store-management": "إدارة مستمرة للكتالوج والواجهة.",
    "product-optimization": "مواصفات موثّقة وصفحات أوضح.",
    "content-creation": "محتوى عربي وإنجليزي طبيعي.",
    integrations: "ربط موثوق لأدوات التشغيل.",
    operations: "إجراءات عمل قابلة للتكرار.",
  },
};

export function ServicesBentoSection({ locale, dict }: ServicesBentoSectionProps) {
  const services = SERVICES_DATA[locale];
  const captions = SHORT_CAPTIONS[locale];

  const tiles: {
    slug: ServiceSlug;
    span: string;
    dark?: boolean;
    image?: string;
  }[] = [
    { slug: "store-setup", span: "md:col-span-7", image: "/images/studio-reed-diffuser.jpg" },
    { slug: "store-management", span: "md:col-span-5" },
    { slug: "product-optimization", span: "md:col-span-5", dark: true },
    { slug: "content-creation", span: "md:col-span-7", image: "/images/studio-card-sleeve.jpg" },
    { slug: "integrations", span: "md:col-span-6" },
    { slug: "operations", span: "md:col-span-6" },
  ];

  return (
    <section className="bg-canvas py-20 sm:py-28">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
        <div className="flex items-end justify-between gap-4">
          <h2 className="section-heading text-3xl text-ink sm:text-5xl">
            {locale === "ar" ? "خدماتنا." : "What we do."}
          </h2>
          <Link
            href={localePath(locale, "/services")}
            className="inline-flex items-center gap-1 text-sm font-medium text-ink-secondary transition-colors hover:text-ink"
          >
            <span>{dict.servicesSection.viewAll}</span>
            <ArrowUpRight className="h-4 w-4 rtl:-scale-x-100" aria-hidden="true" />
          </Link>
        </div>

        {/* Ultra-Clean Visual Bento — Short Titles & Micro-Captions Only */}
        <div className="mt-10 grid gap-4 md:grid-cols-12">
          {tiles.map((tile) => {
            const service = services[tile.slug];
            return (
              <Link
                key={tile.slug}
                href={localePath(locale, `/services/${tile.slug}`)}
                className={cn(
                  "group relative flex min-h-[210px] flex-col justify-between overflow-hidden rounded-[var(--radius-xl)] border p-6 transition-all duration-300 sm:p-7",
                  tile.span,
                  tile.dark
                    ? "border-border-dark bg-obsidian text-ink-dark hover:border-emerald-luminous/50"
                    : "border-border-light bg-elevated text-ink hover:border-border-strong"
                )}
              >
                {tile.image && (
                  <>
                    <Image
                      src={tile.image}
                      alt={service.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 55vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-obsidian/85 via-obsidian/35 to-obsidian/10"
                    />
                  </>
                )}

                <div className="relative z-10 flex items-center justify-between">
                  <span
                    className={cn(
                      "font-mono text-xs",
                      tile.image || tile.dark ? "text-emerald-luminous" : "text-ink-muted"
                    )}
                  >
                    {service.index}
                  </span>
                  <ArrowUpRight
                    className={cn(
                      "h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 rtl:-scale-x-100 rtl:group-hover:-translate-x-0.5",
                      tile.image || tile.dark ? "text-ink-dark/80" : "text-ink-muted"
                    )}
                    aria-hidden="true"
                  />
                </div>

                <div className="relative z-10 mt-10">
                  <h3
                    className={cn(
                      "text-xl font-semibold tracking-tight sm:text-2xl",
                      tile.image || tile.dark ? "text-ink-dark" : "text-ink"
                    )}
                  >
                    {service.shortTitle}
                  </h3>
                  <p
                    className={cn(
                      "mt-1 text-sm",
                      tile.image || tile.dark ? "text-ink-dark/80" : "text-ink-secondary"
                    )}
                  >
                    {captions[tile.slug]}
                  </p>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
