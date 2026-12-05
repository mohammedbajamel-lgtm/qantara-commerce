import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { isValidLocale, localePath, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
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
    path: "/about",
    title: dict.nav.about,
    description: dict.pages.aboutPage.subtitle,
  });
}

export default async function AboutPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const activeLocale: Locale = isValidLocale(locale) ? locale : "en";
  const dict = getDictionary(activeLocale);
  const copy = dict.pages.aboutPage;

  return (
    <>
      {/* Editorial Typographic Hero */}
      <section className="border-b border-border-light bg-canvas py-20 sm:py-28">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
          <p className="font-mono text-xs uppercase tracking-wider text-ink-muted">
            {copy.eyebrow}
          </p>
          <h1 className="display-heading mt-4 max-w-4xl text-4xl text-ink sm:text-6xl lg:text-[4.5rem]">
            {copy.title}
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-ink-secondary sm:text-lg">
            {copy.subtitle}
          </p>
        </div>
      </section>

      {/* Narrative + Studio Photography */}
      <section className="border-b border-border-light bg-elevated py-20 sm:py-28">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-5">
              <div className="relative aspect-[4/3] overflow-hidden rounded-[var(--radius-xl)] border border-border-light bg-subtle">
                <Image
                  src="/images/studio-card-sleeve.jpg"
                  alt={
                    activeLocale === "ar"
                      ? "صورة استوديو لحافظة بطاقات جلدية على حجر ترافرتين"
                      : "Minimalist studio photograph of a vegetable-tanned leather card sleeve on travertine"
                  }
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-6 lg:col-start-7">
              <h2 className="section-heading text-3xl text-ink sm:text-4xl">
                {copy.missionTitle}
              </h2>
              <div className="mt-6 space-y-5">
                {copy.missionBody.map((paragraph) => (
                  <p
                    key={paragraph}
                    className="text-base leading-relaxed text-ink-secondary"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values — Minimal Hairline Ledger */}
      <section className="border-b border-border-light bg-canvas py-20 sm:py-28">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
          <h2 className="section-heading text-3xl text-ink sm:text-5xl">{copy.valuesTitle}</h2>
          <div className="mt-14 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {copy.values.map((val, idx) => (
              <div key={val.title} className="border-t border-border-strong/80 pt-5">
                <span className="font-mono text-xs text-emerald-brand">0{idx + 1}</span>
                <h3 className="mt-3 text-lg font-medium text-ink">{val.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-secondary">{val.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Quiet Closing CTA */}
      <section className="bg-elevated py-20 sm:py-24">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-xl">
              <h2 className="display-heading text-4xl text-ink sm:text-5xl">{copy.ctaTitle}</h2>
              <p className="mt-3 text-base text-ink-secondary">{copy.ctaSubtitle}</p>
            </div>
            <Link
              href={localePath(activeLocale, "/contact")}
              className="inline-flex h-12 shrink-0 items-center gap-2 rounded-full bg-obsidian px-7 text-sm font-medium text-ink-dark transition-colors hover:bg-[#232724]"
            >
              <span>{dict.nav.primaryCta}</span>
              <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
