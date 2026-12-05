import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { isValidLocale, localePath, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { buildPageMetadata } from "@/lib/seo";
import { HeroSection } from "@/components/home/HeroSection";
import { ServicesBentoSection } from "@/components/home/ServicesBentoSection";
import { ProductStudioShowcase } from "@/components/home/ProductStudioShowcase";
import { WorkflowSection } from "@/components/home/WorkflowSection";
import { FaqAccordion } from "@/components/home/FaqAccordion";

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
    path: "/",
    title: dict.hero.headline,
    description: dict.hero.subheadline,
  });
}

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const activeLocale: Locale = isValidLocale(locale) ? locale : "en";
  const dict = getDictionary(activeLocale);

  return (
    <>
      {/* 1. Cinematic Minimal Dark Hero */}
      <HeroSection locale={activeLocale} dict={dict} />

      {/* 2. Ultra-Clean Photo & UI Services Bento */}
      <ServicesBentoSection locale={activeLocale} dict={dict} />

      {/* 3. Product Studio Interactive Showcase + Compact 6-Step Pipeline */}
      <ProductStudioShowcase locale={activeLocale} dict={dict} />
      <WorkflowSection dict={dict} />

      {/* 4. Intended Platforms Strip + Compact FAQ (Crisp Titanium Surface) */}
      <section className="border-b border-border-light bg-elevated py-20 sm:py-24">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
          {/* Platform Strip */}
          <div className="flex flex-col justify-between gap-6 border-b border-border-light pb-12 md:flex-row md:items-center">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-emerald-brand">
                {dict.platformsSection.eyebrow}
              </p>
              <p className="mt-1.5 text-xs text-ink-muted">{dict.platformsSection.disclaimer}</p>
            </div>
            <div className="flex items-center gap-3">
              <span className="rounded-full border border-border-strong bg-canvas px-5 py-2 text-sm font-semibold text-ink">
                Shopify
              </span>
              <span className="rounded-full border border-border-strong bg-canvas px-5 py-2 text-sm font-semibold text-ink">
                {activeLocale === "ar" ? "سلة (Salla)" : "Salla"}
              </span>
            </div>
          </div>

          {/* Compact FAQ */}
          <div className="mt-14 grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <h2 className="section-heading text-3xl text-ink sm:text-4xl">
                {activeLocale === "ar" ? "أسئلة سريعة." : "Quick answers."}
              </h2>
            </div>
            <div className="lg:col-span-8">
              <FaqAccordion items={dict.faqSection.items.slice(0, 4)} />
            </div>
          </div>
        </div>
      </section>

      {/* 5. Bold Minimal Closing CTA */}
      <section className="bg-canvas py-20 sm:py-28">
        <div className="mx-auto max-w-[1320px] px-5 text-center sm:px-8">
          <h2 className="display-heading text-4xl text-ink sm:text-6xl">
            {activeLocale === "ar" ? "جاهز للبدء؟" : "Ready to build?"}
          </h2>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
            <Link
              href={localePath(activeLocale, "/contact")}
              className="inline-flex h-12 items-center gap-2 rounded-full bg-obsidian px-8 text-sm font-semibold text-ink-dark transition-transform hover:scale-[1.02]"
            >
              <span>{dict.finalCta.primaryCta}</span>
              <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
            </Link>
            <Link
              href={localePath(activeLocale, "/product-studio#early-access")}
              className="inline-flex h-12 items-center rounded-full border border-border-strong bg-canvas px-7 text-sm font-medium text-ink transition-colors hover:bg-elevated"
            >
              {dict.finalCta.secondaryCta}
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
