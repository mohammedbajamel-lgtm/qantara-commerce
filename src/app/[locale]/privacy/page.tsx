import type { Metadata } from "next";
import { AlertTriangle } from "lucide-react";
import { isValidLocale, type Locale } from "@/i18n/config";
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
    path: "/privacy",
    title: dict.pages.privacyPage.title,
    description: dict.pages.privacyPage.reviewBannerBody,
  });
}

export default async function PrivacyPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const activeLocale: Locale = isValidLocale(locale) ? locale : "en";
  const dict = getDictionary(activeLocale);
  const copy = dict.pages.privacyPage;

  return (
    <article className="bg-canvas py-16 sm:py-24">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <p className="text-xs font-semibold uppercase tracking-wider text-emerald-brand">
          {copy.eyebrow}
        </p>
        <h1 className="display-heading mt-3 text-4xl font-semibold text-ink sm:text-5xl">
          {copy.title}
        </h1>

        <div className="mt-8 rounded-[var(--radius-lg)] border border-amber-500/40 bg-[#fef6e7] p-5 text-[#7c4902]">
          <div className="flex items-start gap-3">
            <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
            <div>
              <h2 className="text-sm font-semibold">{copy.reviewBannerTitle}</h2>
              <p className="mt-1 text-xs leading-relaxed sm:text-sm">{copy.reviewBannerBody}</p>
            </div>
          </div>
        </div>

        <div className="mt-10 space-y-8 border-t border-border-light pt-8">
          {copy.sections.map((section) => (
            <section key={section.heading}>
              <h2 className="text-lg font-semibold text-ink">{section.heading}</h2>
              <p className="mt-2.5 text-sm leading-relaxed text-ink-secondary sm:text-[15px]">
                {section.body}
              </p>
            </section>
          ))}
        </div>
      </div>
    </article>
  );
}
