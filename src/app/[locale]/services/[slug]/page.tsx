import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { isValidLocale, LOCALES, localePath, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { SERVICE_SLUGS, SERVICES_DATA, type ServiceSlug } from "@/data/services";
import { buildPageMetadata } from "@/lib/seo";
import { FaqAccordion } from "@/components/home/FaqAccordion";

export function generateStaticParams() {
  return LOCALES.flatMap((locale) =>
    SERVICE_SLUGS.map((slug) => ({ locale, slug }))
  );
}

function isServiceSlug(value: string): value is ServiceSlug {
  return (SERVICE_SLUGS as readonly string[]).includes(value);
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const activeLocale: Locale = isValidLocale(locale) ? locale : "en";
  if (!isServiceSlug(slug)) return {};
  const service = SERVICES_DATA[activeLocale][slug];

  return buildPageMetadata({
    locale: activeLocale,
    path: `/services/${slug}`,
    title: service.title,
    description: service.summary,
  });
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  const activeLocale: Locale = isValidLocale(locale) ? locale : "en";

  if (!isServiceSlug(slug)) {
    notFound();
  }

  const dict = getDictionary(activeLocale);
  const service = SERVICES_DATA[activeLocale][slug];
  const copy = dict.pages.serviceDetail;
  const relatedSlugs = SERVICE_SLUGS.filter((s) => s !== slug).slice(0, 3);

  return (
    <>
      {/* Editorial Dark Hero */}
      <section className="border-b border-border-dark bg-obsidian py-20 text-ink-dark sm:py-28">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
          <Link
            href={localePath(activeLocale, "/services")}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-ink-dark-muted transition-colors hover:text-emerald-luminous"
          >
            <ArrowLeft className="h-3.5 w-3.5 rtl:rotate-180" aria-hidden="true" />
            <span>{copy.backToServices}</span>
          </Link>

          <div className="mt-10 grid gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <span className="font-mono text-xs text-emerald-luminous">
                {service.index} · {service.category}
              </span>
              <h1 className="display-heading mt-4 text-4xl text-ink-dark sm:text-6xl">
                {service.title}
              </h1>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-ink-dark-muted sm:text-lg">
                {service.tagline}
              </p>
            </div>

            <dl className="divide-y divide-border-dark border-y border-border-dark lg:col-span-4">
              {service.heroMetrics.map((metric) => (
                <div key={metric.label} className="flex items-baseline justify-between py-3.5 text-xs">
                  <dt className="text-ink-dark-muted">{metric.label}</dt>
                  <dd className="font-medium text-ink-dark">{metric.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* Deliverables — Hairline Architectural Grid */}
      <section className="border-b border-border-light bg-canvas py-20 sm:py-28">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <h2 className="section-heading text-3xl text-ink sm:text-4xl">
                {service.deliverablesTitle}
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-ink-secondary">{service.summary}</p>
            </div>

            <div className="grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:col-span-7 lg:col-start-6">
              {service.deliverables.map((item, idx) => (
                <div key={item.title} className="border-t border-border-strong/80 pt-5">
                  <span className="font-mono text-xs text-emerald-brand">0{idx + 1}</span>
                  <h3 className="mt-3 text-lg font-medium text-ink">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Process & Ideal For */}
      <section className="border-b border-border-light bg-elevated py-20 sm:py-28">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
          <div className="grid gap-14 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <h2 className="section-heading text-3xl text-ink sm:text-4xl">
                {copy.processTitle}
              </h2>
              <ol className="mt-10 divide-y divide-border-light border-y border-border-light">
                {service.processSteps.map((step) => (
                  <li key={step.step} className="grid gap-3 py-6 sm:grid-cols-12">
                    <span className="font-mono text-xs text-emerald-brand sm:col-span-2">
                      {step.step}
                    </span>
                    <div className="sm:col-span-10">
                      <h3 className="text-base font-semibold text-ink">{step.title}</h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-ink-secondary">
                        {step.detail}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            <div className="lg:col-span-5 lg:col-start-8">
              <h2 className="section-heading text-3xl text-ink sm:text-4xl">
                {copy.idealForTitle}
              </h2>
              <ul className="mt-10 space-y-5 border-t border-border-light pt-6">
                {service.idealFor.map((item) => (
                  <li
                    key={item}
                    className="border-s border-border-strong ps-4 text-sm leading-relaxed text-ink-secondary"
                  >
                    {item}
                  </li>
                ))}
              </ul>

              <div className="mt-10 border-t border-border-light pt-8">
                <h3 className="text-lg font-medium text-ink">{copy.ctaTitle}</h3>
                <p className="mt-2 text-sm text-ink-secondary">{copy.ctaSubtitle}</p>
                <Link
                  href={localePath(activeLocale, "/contact")}
                  className="mt-6 inline-flex h-11 items-center gap-2 rounded-full bg-obsidian px-6 text-sm font-medium text-ink-dark transition-colors hover:bg-[#232724]"
                >
                  <span>{copy.ctaButton}</span>
                  <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ + Related Services */}
      <section className="bg-canvas py-20 sm:py-28">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
          <div className="grid gap-14 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <h2 className="section-heading text-3xl text-ink">{copy.faqTitle}</h2>
              <div className="mt-8">
                <FaqAccordion items={service.faqs} />
              </div>
            </div>

            <div className="lg:col-span-4 lg:col-start-9">
              <h2 className="font-mono text-xs uppercase tracking-wider text-ink-muted">
                {copy.otherServicesTitle}
              </h2>
              <div className="mt-6 divide-y divide-border-light border-y border-border-light">
                {relatedSlugs.map((relSlug) => {
                  const rel = SERVICES_DATA[activeLocale][relSlug];
                  return (
                    <Link
                      key={relSlug}
                      href={localePath(activeLocale, `/services/${relSlug}`)}
                      className="group flex items-baseline justify-between gap-4 py-4 transition-colors hover:text-emerald-brand"
                    >
                      <div className="flex items-baseline gap-3">
                        <span className="font-mono text-xs text-ink-muted">{rel.index}</span>
                        <span className="text-sm font-medium text-ink group-hover:text-emerald-brand">
                          {rel.title}
                        </span>
                      </div>
                      <ArrowRight className="h-4 w-4 shrink-0 text-ink-muted rtl:rotate-180" aria-hidden="true" />
                    </Link>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
