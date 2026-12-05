import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { isValidLocale, localePath, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { SERVICE_SLUGS, SERVICES_DATA } from "@/data/services";
import { buildPageMetadata } from "@/lib/seo";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const activeLocale: Locale = isValidLocale(locale) ? locale : "en";
  const dict = getDictionary(activeLocale);

  return buildPageMetadata({
    locale: activeLocale,
    path: "/services",
    title: dict.nav.services,
    description: dict.pages.servicesIndex.subtitle,
  });
}

export default async function ServicesPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const activeLocale: Locale = isValidLocale(locale) ? locale : "en";
  const dict = getDictionary(activeLocale);
  const services = SERVICES_DATA[activeLocale];
  const copy = dict.pages.servicesIndex;

  return (
    <>
      {/* Distinct Editorial Split Hero with Studio Photography */}
      <section className="border-b border-border-light bg-elevated py-16 sm:py-24">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6">
              <p className="font-mono text-xs uppercase tracking-wider text-ink-muted">
                {copy.eyebrow}
              </p>
              <h1 className="display-heading mt-4 text-4xl text-ink sm:text-6xl">
                {copy.title}
              </h1>
              <p className="mt-6 max-w-lg text-base leading-relaxed text-ink-secondary">
                {copy.subtitle}
              </p>
            </div>
            <div className="lg:col-span-6">
              <div className="relative aspect-[4/3] overflow-hidden rounded-[var(--radius-xl)] border border-border-light bg-subtle">
                <Image
                  src="/images/studio-reed-diffuser.jpg"
                  alt={
                    activeLocale === "ar"
                      ? "صورة استوديو لمنتج تجارة إلكترونية على حجر ترافرتين"
                      : "Minimalist studio photograph of an amber glass home diffuser on travertine stone"
                  }
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 48vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Hairline Architectural Directory — Zero Repetitive Cards */}
      <section className="border-b border-border-light bg-canvas py-20 sm:py-28">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
          <div className="divide-y divide-border-light border-y border-border-light">
            {SERVICE_SLUGS.map((slug) => {
              const service = services[slug];
              return (
                <div
                  key={slug}
                  className="grid gap-6 py-10 lg:grid-cols-12 lg:items-start"
                >
                  <div className="lg:col-span-1">
                    <span className="font-mono text-xs text-emerald-brand">{service.index}</span>
                  </div>

                  <div className="lg:col-span-4">
                    <h2 className="section-heading text-3xl text-ink">{service.title}</h2>
                    <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
                      {service.summary}
                    </p>
                  </div>

                  <div className="lg:col-span-5">
                    <ul className="grid gap-x-6 gap-y-2.5 sm:grid-cols-2">
                      {service.deliverables.map((d) => (
                        <li
                          key={d.title}
                          className="border-s border-border-strong ps-3 text-xs leading-relaxed text-ink-secondary"
                        >
                          {d.title}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex lg:col-span-2 lg:justify-end">
                    <Link
                      href={localePath(activeLocale, `/services/${slug}`)}
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-ink underline-offset-4 transition-colors hover:text-emerald-brand hover:underline"
                    >
                      <span>{dict.servicesSection.exploreService}</span>
                      <ArrowUpRight className="h-4 w-4 rtl:-scale-x-100" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Bridge to Product Studio */}
      <section className="bg-obsidian py-20 text-ink-dark sm:py-28">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <span className="text-xs font-medium text-emerald-luminous">
                {dict.productStudioSection.statusBadge}
              </span>
              <h2 className="section-heading mt-3 text-4xl text-ink-dark sm:text-5xl">
                {copy.bridgeTitle}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-ink-dark-muted">
                {copy.bridgeText}
              </p>
            </div>
            <Link
              href={localePath(activeLocale, "/product-studio")}
              className="inline-flex h-12 shrink-0 items-center gap-2 rounded-full bg-emerald-luminous px-7 text-sm font-semibold text-[#061813] transition-colors hover:bg-[#6ee7b7]"
            >
              <span>{copy.bridgeCta}</span>
              <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
