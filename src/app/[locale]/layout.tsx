import type { Metadata } from "next";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { BRAND_CONFIG } from "@/config/brand";
import { getDirection, isValidLocale, LOCALES, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { MotionProvider } from "@/components/ui/MotionPrimitives";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";

export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const activeLocale: Locale = isValidLocale(locale) ? locale : "en";
  return {
    metadataBase: new URL(BRAND_CONFIG.siteUrl),
    applicationName: BRAND_CONFIG.name[activeLocale],
    robots: {
      index: true,
      follow: true,
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!isValidLocale(locale)) {
    notFound();
  }

  const dir = getDirection(locale);
  const dict = getDictionary(locale);

  const orgJsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: BRAND_CONFIG.name[locale],
    url: BRAND_CONFIG.siteUrl,
    description: dict.footer.overview,
  };

  return (
    <html lang={locale} dir={dir} suppressHydrationWarning>
      <body className="min-h-screen bg-canvas text-ink antialiased selection:bg-emerald-soft selection:text-emerald-brand">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
        />
        <MotionProvider>
          <div className="flex min-h-screen flex-col">
            <SiteHeader locale={locale} dict={dict} />
            <main id="main-content" className="flex-1">
              {children}
            </main>
            <SiteFooter locale={locale} dict={dict} />
          </div>
        </MotionProvider>
      </body>
    </html>
  );
}
