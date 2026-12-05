import type { Metadata } from "next";
import { BRAND_CONFIG } from "@/config/brand";
import { isValidLocale, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { buildPageMetadata } from "@/lib/seo";
import { ContactTabs } from "@/components/contact/ContactTabs";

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
    path: "/contact",
    title: dict.nav.contact,
    description: dict.pages.contactPage.subtitle,
  });
}

export default async function ContactPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const activeLocale: Locale = isValidLocale(locale) ? locale : "en";
  const dict = getDictionary(activeLocale);
  const copy = dict.pages.contactPage;

  return (
    <section className="bg-canvas py-20 sm:py-28">
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <div className="grid gap-14 lg:grid-cols-12 lg:items-start">
          {/* Left Editorial Context */}
          <div className="lg:col-span-5">
            <p className="font-mono text-xs uppercase tracking-wider text-ink-muted">
              {copy.eyebrow}
            </p>
            <h1 className="display-heading mt-4 text-4xl text-ink sm:text-6xl">
              {copy.title}
            </h1>
            <p className="mt-5 max-w-md text-base leading-relaxed text-ink-secondary">
              {copy.subtitle}
            </p>

            <div className="mt-10 border-t border-border-light pt-7">
              <h2 className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
                {copy.whatHappensNextTitle}
              </h2>
              <ul className="mt-4 space-y-3">
                {copy.whatHappensNextSteps.map((step) => (
                  <li
                    key={step}
                    className="border-s border-border-strong ps-3.5 text-sm leading-relaxed text-ink-secondary"
                  >
                    {step}
                  </li>
                ))}
              </ul>
            </div>

            {!BRAND_CONFIG.webhookConfigured && (
              <p className="mt-8 border-t border-border-light pt-5 text-xs leading-relaxed text-ink-muted">
                {copy.unconfiguredNotice}
              </p>
            )}
          </div>

          {/* Right Clean Editorial Form */}
          <div className="lg:col-span-6 lg:col-start-7">
            <ContactTabs dict={dict} />
          </div>
        </div>
      </div>
    </section>
  );
}
