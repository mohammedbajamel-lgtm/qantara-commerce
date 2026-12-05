import Link from "next/link";
import { BRAND_CONFIG } from "@/config/brand";
import { type Locale, localePath } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { SERVICE_SLUGS, SERVICES_DATA } from "@/data/services";
import { BrandMark } from "@/components/ui/BrandMark";
import { LanguageSwitcher } from "./LanguageSwitcher";

interface SiteFooterProps {
  locale: Locale;
  dict: Dictionary;
}

export function SiteFooter({ locale, dict }: SiteFooterProps) {
  const services = SERVICES_DATA[locale];
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-border-dark bg-obsidian text-ink-dark">
      <div className="mx-auto max-w-[1360px] px-5 py-16 sm:px-8 lg:px-12 lg:py-24">
        <div className="grid gap-14 lg:grid-cols-12">
          {/* Brand Statement */}
          <div className="lg:col-span-5">
            <Link
              href={localePath(locale, "/")}
              className="inline-flex items-center gap-2.5 text-ink-dark"
            >
              <BrandMark className="h-6 w-6" />
              <span className="text-[15px] font-semibold tracking-tight">
                {BRAND_CONFIG.name[locale]}
              </span>
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-ink-dark-muted">
              {dict.footer.overview}
            </p>
            {BRAND_CONFIG.isPlaceholderBrand && (
              <p className="mt-5 text-[11px] text-ink-dark-muted/70">
                {dict.footer.placeholderBrandNote}
              </p>
            )}
          </div>

          {/* Minimal Link Columns */}
          <div className="grid grid-cols-2 gap-10 sm:grid-cols-4 lg:col-span-7">
            <div>
              <h2 className="text-xs font-medium text-ink-dark-muted">
                {dict.footer.columns.navigation}
              </h2>
              <ul className="mt-4 space-y-2.5 text-sm">
                <li>
                  <Link href={localePath(locale, "/")} className="text-ink-dark/80 transition-colors hover:text-ink-dark">
                    {dict.nav.home}
                  </Link>
                </li>
                <li>
                  <Link href={localePath(locale, "/about")} className="text-ink-dark/80 transition-colors hover:text-ink-dark">
                    {dict.nav.about}
                  </Link>
                </li>
                <li>
                  <Link href={localePath(locale, "/contact")} className="text-ink-dark/80 transition-colors hover:text-ink-dark">
                    {dict.nav.contact}
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h2 className="text-xs font-medium text-ink-dark-muted">
                {dict.footer.columns.services}
              </h2>
              <ul className="mt-4 space-y-2.5 text-sm">
                {SERVICE_SLUGS.map((slug) => (
                  <li key={slug}>
                    <Link
                      href={localePath(locale, `/services/${slug}`)}
                      className="text-ink-dark/80 transition-colors hover:text-ink-dark"
                    >
                      {services[slug].shortTitle}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="text-xs font-medium text-ink-dark-muted">
                {dict.footer.columns.product}
              </h2>
              <ul className="mt-4 space-y-2.5 text-sm">
                <li>
                  <Link
                    href={localePath(locale, "/product-studio")}
                    className="text-ink-dark/80 transition-colors hover:text-ink-dark"
                  >
                    {dict.footer.productLinks.overview}
                  </Link>
                </li>
                <li>
                  <Link
                    href={localePath(locale, "/product-studio#workflow")}
                    className="text-ink-dark/80 transition-colors hover:text-ink-dark"
                  >
                    {dict.footer.productLinks.howItWorks}
                  </Link>
                </li>
                <li>
                  <Link
                    href={localePath(locale, "/product-studio#early-access")}
                    className="text-ink-dark/80 transition-colors hover:text-ink-dark"
                  >
                    {dict.footer.productLinks.earlyAccess}
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h2 className="text-xs font-medium text-ink-dark-muted">
                {dict.footer.columns.legal}
              </h2>
              <ul className="mt-4 space-y-2.5 text-sm">
                <li>
                  <Link
                    href={localePath(locale, "/privacy")}
                    className="text-ink-dark/80 transition-colors hover:text-ink-dark"
                  >
                    {dict.footer.legalLinks.privacy}
                  </Link>
                </li>
                <li>
                  <Link
                    href={localePath(locale, "/terms")}
                    className="text-ink-dark/80 transition-colors hover:text-ink-dark"
                  >
                    {dict.footer.legalLinks.terms}
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-16 flex flex-col items-start justify-between gap-4 border-t border-border-dark pt-8 sm:flex-row sm:items-center">
          <p className="text-xs text-ink-dark-muted">
            © {currentYear} {BRAND_CONFIG.name[locale]}. {dict.footer.copyrightPrefix}
          </p>
          <LanguageSwitcher
            locale={locale}
            label={dict.nav.switchLangLabel}
            code={dict.nav.switchLangCode}
            variant="dark"
          />
        </div>
      </div>
    </footer>
  );
}
