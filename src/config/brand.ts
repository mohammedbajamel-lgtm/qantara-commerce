/**
 * Central Brand Configuration
 * ---------------------------
 * No company name was present in the repository, so "Qantara Commerce"
 * (قنطرة للتجارة) is configured here as a clean, temporary placeholder brand.
 *
 * Before production launch, update these values (or supply environment
 * variables) in this single file.
 */

export const BRAND_CONFIG = {
  isPlaceholderBrand: true,
  name: {
    en: "Qantara Commerce",
    ar: "قنطرة للتجارة",
  },
  shortName: {
    en: "Qantara",
    ar: "قنطرة",
  },
  productName: {
    en: "Product Studio",
    ar: "Product Studio",
  },
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://example.com",
  /**
   * Contact channels are intentionally left unconfigured until provided
   * via environment variables so no fabricated address, phone, or email
   * is ever published.
   */
  contactEmail: process.env.NEXT_PUBLIC_CONTACT_EMAIL || null,
  webhookConfigured: Boolean(
    process.env.CONTACT_FORM_WEBHOOK_URL || process.env.RESEND_API_KEY
  ),
  waitlistWebhookConfigured: Boolean(
    process.env.WAITLIST_WEBHOOK_URL || process.env.RESEND_API_KEY
  ),
} as const;
