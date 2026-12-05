"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Check, AlertCircle, HelpCircle } from "lucide-react";
import { type Locale, localePath } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { cn } from "@/lib/cn";

interface HeroSectionProps {
  locale: Locale;
  dict: Dictionary;
}

export function HeroSection({ locale, dict }: HeroSectionProps) {
  const { hero } = dict;
  const [selectedIndex, setSelectedIndex] = useState(2);

  const microNotes =
    locale === "ar"
      ? [
          "100% كتان أوروبي — موثّق بالكتالوج.",
          "المقاسات S–XL — مطابقة للمخزون.",
          "إرشادات العناية موثّقة بالكتالوج لكنها غير ظاهرة بالصفحة.",
          "جدول المقاسات غير موثّق — يتطلب مراجعة التاجر.",
        ]
      : [
          "100% European Flax Linen — verified in catalog.",
          "Sizes S–XL — matched to active inventory.",
          "Verified care details exist in catalog but are hidden on page.",
          "Fit dimensions missing — flagged for merchant review.",
        ];

  return (
    <section className="relative overflow-hidden bg-obsidian text-ink-dark">
      {/* Subtle ambient modern radial glow + dot texture */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-modern-dots [mask-image:radial-gradient(ellipse_70%_55%_at_50%_15%,#000_35%,transparent_100%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-emerald-luminous/10 blur-[120px]"
      />

      <div className="relative mx-auto max-w-[1320px] px-5 pb-20 pt-16 sm:px-8 sm:pb-24 sm:pt-24">
        {/* Centered Ultra-Minimal Hero Copy */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto max-w-3xl text-center"
        >
          <h1 className="display-heading text-[3.1rem] text-ink-dark sm:text-[4.6rem] lg:text-[5.5rem]">
            {locale === "ar" ? (
              <>
                تجارة إلكترونية،{" "}
                <span className="text-emerald-luminous">بإتقان ذكي.</span>
              </>
            ) : (
              <>
                Commerce,{" "}
                <span className="text-emerald-luminous">engineered.</span>
              </>
            )}
          </h1>

          <p className="mx-auto mt-5 max-w-xl text-base text-ink-dark-muted sm:text-lg">
            {locale === "ar"
              ? "خدمات تشغيل المتاجر وأداة Product Studio لتجار Shopify وسلة."
              : "Store operations and Product Studio for Shopify & Salla."}
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
            <Link
              href={localePath(locale, "/services")}
              className="inline-flex h-12 items-center gap-2 rounded-full bg-ink-dark px-7 text-sm font-semibold text-obsidian transition-transform hover:scale-[1.02]"
            >
              <span>{hero.primaryCta}</span>
              <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
            </Link>
            <Link
              href={localePath(locale, "/product-studio")}
              className="inline-flex h-12 items-center rounded-full border border-border-dark-strong bg-obsidian-elevated px-7 text-sm font-medium text-ink-dark transition-colors hover:border-ink-dark-muted"
            >
              {hero.secondaryCta}
            </Link>
          </div>
        </motion.div>

        {/* Widescreen Interactive Visual Stage */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto mt-14 max-w-5xl"
        >
          <div className="overflow-hidden rounded-[var(--radius-xl)] border border-border-dark-strong bg-obsidian-elevated shadow-[var(--shadow-obsidian)]">
            {/* Minimal Top Bar */}
            <div className="flex items-center justify-between border-b border-border-dark px-5 py-3 text-[11px] text-ink-dark-muted">
              <span className="font-mono text-emerald-luminous">{hero.preview.sku}</span>
              <span>{hero.preview.sampleTag}</span>
            </div>

            {/* Studio Photo + Floating Interactive Attribute Pills */}
            <div className="relative aspect-[16/9] w-full bg-[#12151a]">
              <Image
                src="/images/hero-linen-overshirt.jpg"
                alt={
                  locale === "ar"
                    ? "معاينة منتج كتان على حجر ترافرتين"
                    : "Linen overshirt product showcase on warm stone"
                }
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 1024px"
                className="object-cover object-center"
              />

              {/* Dark bottom scrim for crisp legibility */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-obsidian via-obsidian/80 to-transparent"
              />

              {/* Bottom Interactive Dock */}
              <div className="absolute inset-x-0 bottom-0 p-4 sm:p-6">
                <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label={hero.preview.catalogFieldsTitle}>
                  {hero.preview.fields.map((field, idx) => {
                    const active = selectedIndex === idx;
                    return (
                      <button
                        key={field.label}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => setSelectedIndex(idx)}
                        className={cn(
                          "inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-medium backdrop-blur-md transition-all",
                          active
                            ? "border-emerald-luminous bg-obsidian/90 text-ink-dark"
                            : "border-white/15 bg-obsidian/55 text-ink-dark/80 hover:bg-obsidian/80"
                        )}
                      >
                        {field.status === "verified" && (
                          <Check className="h-3.5 w-3.5 text-emerald-luminous" aria-hidden="true" />
                        )}
                        {field.status === "advisory" && (
                          <AlertCircle className="h-3.5 w-3.5 text-amber-300" aria-hidden="true" />
                        )}
                        {field.status === "missing" && (
                          <HelpCircle className="h-3.5 w-3.5 text-rose-300" aria-hidden="true" />
                        )}
                        <span>{field.label}</span>
                      </button>
                    );
                  })}
                </div>

                <AnimatePresence mode="wait">
                  <motion.p
                    key={selectedIndex}
                    initial={{ opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.18 }}
                    className="mt-3 text-xs font-medium text-ink-dark sm:text-sm"
                  >
                    {microNotes[selectedIndex]}
                  </motion.p>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
