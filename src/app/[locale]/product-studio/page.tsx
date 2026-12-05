import type { Metadata } from "next";
import { ArrowDown, ArrowRight } from "lucide-react";
import { isValidLocale, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { buildPageMetadata } from "@/lib/seo";
import { ProductStudioShowcase } from "@/components/home/ProductStudioShowcase";
import { WorkflowSection } from "@/components/home/WorkflowSection";
import { InquiryForm } from "@/components/forms/InquiryForm";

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
    path: "/product-studio",
    title: "Product Studio",
    description: dict.pages.productStudioPage.subtitle,
  });
}

export default async function ProductStudioPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const activeLocale: Locale = isValidLocale(locale) ? locale : "en";
  const dict = getDictionary(activeLocale);
  const copy = dict.pages.productStudioPage;

  return (
    <>
      {/* Distinct Independent Dark SaaS Hero */}
      <section className="border-b border-border-dark bg-obsidian py-20 text-ink-dark sm:py-28">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
          <div className="inline-flex items-center gap-2 text-xs font-medium text-emerald-luminous">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-luminous" aria-hidden="true" />
            <span>{copy.statusBadge}</span>
          </div>

          <div className="mt-6 grid gap-10 lg:grid-cols-12 lg:items-end">
            <h1 className="display-heading text-4xl text-ink-dark sm:text-6xl lg:col-span-8 lg:text-[4.75rem]">
              {copy.title}
            </h1>
            <div className="lg:col-span-4 lg:pb-2">
              <p className="text-sm leading-relaxed text-ink-dark-muted sm:text-base">
                {copy.subtitle}
              </p>
              <div className="mt-7 flex flex-wrap items-center gap-5">
                <a
                  href="#early-access"
                  className="inline-flex h-11 items-center gap-2 rounded-full bg-emerald-luminous px-6 text-sm font-semibold text-[#061813] transition-colors hover:bg-[#6ee7b7]"
                >
                  <span>{copy.heroPrimaryCta}</span>
                  <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
                </a>
                <a
                  href="#product-studio-demo"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-ink-dark-muted transition-colors hover:text-ink-dark"
                >
                  <span>{copy.heroSecondaryCta}</span>
                  <ArrowDown className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Capabilities — Hairline Ledger, Zero Cards */}
      <section className="border-b border-border-light bg-canvas py-20 sm:py-28">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
          <h2 className="section-heading text-3xl text-ink sm:text-5xl">
            {copy.whatItDoesTitle}
          </h2>

          <div className="mt-14 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {copy.whatItDoesItems.map((item, idx) => (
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
      </section>

      {/* Interactive Photo-Backed Product Studio Demo */}
      <ProductStudioShowcase locale={activeLocale} dict={dict} embeddedInProductPage />

      {/* Intended 6-Step Workflow */}
      <WorkflowSection dict={dict} />

      {/* Merchant Guardrails — Hairline Editorial Columns */}
      <section className="border-b border-border-light bg-canvas py-20 sm:py-28">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
          <h2 className="section-heading max-w-xl text-3xl text-ink sm:text-5xl">
            {copy.guardrailsTitle}
          </h2>

          <div className="mt-14 grid gap-10 border-t border-border-light pt-10 md:grid-cols-3">
            {copy.guardrails.map((g, idx) => (
              <div key={g.title}>
                <span className="font-mono text-xs text-ink-muted">0{idx + 1}</span>
                <h3 className="mt-3 text-lg font-medium text-ink">{g.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-secondary">{g.description}</p>
              </div>
            ))}
          </div>

          <p className="mt-10 text-xs text-ink-muted">
            Shopify & Salla · {dict.platformsSection.disclaimer}
          </p>
        </div>
      </section>

      {/* Early Access Waitlist */}
      <section id="early-access" className="bg-obsidian py-24 text-ink-dark sm:py-32">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <span className="text-xs font-medium text-emerald-luminous">
                {copy.statusBadge}
              </span>
              <h2 className="section-heading mt-3 text-4xl text-ink-dark sm:text-5xl">
                {copy.waitlistTitle}
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-ink-dark-muted sm:text-base">
                {copy.waitlistSubtitle}
              </p>
            </div>
            <div className="lg:col-span-6 lg:col-start-7">
              <InquiryForm dict={dict} mode="waitlist" surface="dark" />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
