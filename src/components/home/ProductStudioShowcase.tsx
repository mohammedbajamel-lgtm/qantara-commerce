"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Check, AlertTriangle, Info, ArrowRight } from "lucide-react";
import { type Locale, localePath } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { cn } from "@/lib/cn";

interface ProductStudioShowcaseProps {
  locale: Locale;
  dict: Dictionary;
  embeddedInProductPage?: boolean;
}

const DEMO_IMAGES: Record<string, string> = {
  "ceramic-pour-over": "/images/studio-pour-over.jpg",
  "oud-reed-diffuser": "/images/studio-reed-diffuser.jpg",
  "leather-card-sleeve": "/images/studio-card-sleeve.jpg",
};

export function ProductStudioShowcase({
  locale,
  dict,
  embeddedInProductPage = false,
}: ProductStudioShowcaseProps) {
  const ps = dict.productStudioSection;
  const [activeId, setActiveId] = useState(ps.demoTabs[0].id);
  const activeItem = ps.demoTabs.find((tab) => tab.id === activeId) ?? ps.demoTabs[0];
  const activeImage = DEMO_IMAGES[activeItem.id] ?? "/images/studio-pour-over.jpg";

  return (
    <section
      id="product-studio-demo"
      className="relative overflow-hidden bg-obsidian py-20 text-ink-dark sm:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-modern-dots opacity-50"
      />

      <div className="relative mx-auto max-w-[1320px] px-5 sm:px-8">
        {/* Tight Modern Header */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-emerald-luminous/30 bg-emerald-luminous/10 px-3 py-1 text-xs font-medium text-emerald-luminous">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-luminous" aria-hidden="true" />
              {ps.statusBadge}
            </span>

            <h2 className="section-heading mt-4 text-4xl text-ink-dark sm:text-5xl">
              {locale === "ar" ? (
                <>
                  أداة <span dir="ltr" className="inline-block">Product Studio</span>.
                </>
              ) : (
                "Product Studio."
              )}
            </h2>
            <p className="mt-2.5 text-sm text-ink-dark-muted sm:text-base">
              {locale === "ar"
                ? "تدقيق صفحات المنتجات ببيانات كتالوج موثّقة."
                : "Audit product pages with verified catalog data."}
            </p>
          </div>

          {!embeddedInProductPage && (
            <div className="flex flex-wrap items-center gap-3">
              <Link
                href={localePath(locale, "/product-studio#early-access")}
                className="inline-flex h-11 items-center gap-2 rounded-full bg-emerald-luminous px-6 text-sm font-semibold text-[#04140e] transition-colors hover:bg-[#34d399]"
              >
                <span>{ps.primaryCta}</span>
                <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
              </Link>
              <Link
                href={localePath(locale, "/product-studio")}
                className="inline-flex h-11 items-center rounded-full border border-border-dark-strong px-5 text-sm font-medium text-ink-dark transition-colors hover:border-ink-dark-muted"
              >
                {ps.secondaryCta}
              </Link>
            </div>
          )}
        </div>

        {/* Sample Switcher Bar */}
        <div className="mt-10 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-2" role="tablist" aria-label={ps.labels.selectSample}>
            {ps.demoTabs.map((tab) => {
              const selected = tab.id === activeItem.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveId(tab.id)}
                  className={cn(
                    "inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-xs font-medium transition-all",
                    selected
                      ? "border-ink-dark bg-ink-dark text-obsidian"
                      : "border-border-dark-strong bg-obsidian-elevated text-ink-dark-muted hover:text-ink-dark"
                  )}
                >
                  <span className="font-mono">{tab.sku}</span>
                  <span>·</span>
                  <span>{tab.platform}</span>
                </button>
              );
            })}
          </div>
          <span className="text-[11px] text-ink-dark-muted">
            {locale === "ar" ? "عيّنة توضيحية · قيد التطوير" : "Illustrative sample · In development"}
          </span>
        </div>

        {/* Compact Interactive Product Audit Card */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeItem.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.22 }}
            className="mt-6 grid gap-6 rounded-[var(--radius-xl)] border border-border-dark-strong bg-obsidian-elevated p-5 sm:p-7 lg:grid-cols-12"
          >
            {/* Photo + Key Verified Chips */}
            <div className="lg:col-span-5">
              <div className="relative aspect-[4/3] overflow-hidden rounded-[var(--radius-lg)] bg-obsidian">
                <Image
                  src={activeImage}
                  alt={activeItem.name}
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                />
              </div>
              <div className="mt-4 flex items-center justify-between gap-3">
                <h3 className="text-base font-semibold text-ink-dark">{activeItem.name}</h3>
                <span className="font-mono text-xs text-emerald-luminous">
                  {activeItem.platform}
                </span>
              </div>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {activeItem.verifiedFields.slice(0, 3).map((field) => (
                  <span
                    key={field.key}
                    className="rounded-full border border-border-dark bg-obsidian px-2.5 py-1 text-[11px] text-ink-dark-muted"
                  >
                    <strong className="font-medium text-ink-dark">{field.key}:</strong> {field.value}
                  </span>
                ))}
              </div>
            </div>

            {/* Scannable Audit Findings */}
            <div className="flex flex-col justify-between gap-3 lg:col-span-7">
              <div className="space-y-3">
                {activeItem.findings.map((finding) => (
                  <div
                    key={finding.title}
                    className="rounded-[var(--radius-lg)] border border-border-dark bg-obsidian-card p-4"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={cn(
                          "inline-flex items-center gap-1.5 text-xs font-medium",
                          finding.severity === "high" && "text-rose-400",
                          finding.severity === "medium" && "text-amber-300",
                          finding.severity === "verified" && "text-emerald-luminous"
                        )}
                      >
                        {finding.severity === "high" && <AlertTriangle className="h-3.5 w-3.5" aria-hidden="true" />}
                        {finding.severity === "medium" && <Info className="h-3.5 w-3.5" aria-hidden="true" />}
                        {finding.severity === "verified" && <Check className="h-3.5 w-3.5" aria-hidden="true" />}
                        <span>
                          {finding.severity === "high"
                            ? ps.labels.severityHigh
                            : finding.severity === "medium"
                              ? ps.labels.severityMedium
                              : ps.labels.severityVerified}
                        </span>
                      </span>
                      <span className="font-mono text-[10px] text-ink-dark-muted">
                        {finding.evidence}
                      </span>
                    </div>
                    <h4 className="mt-2 text-sm font-semibold text-ink-dark">{finding.title}</h4>
                    <p className="mt-1 text-xs text-ink-dark-muted">{finding.recommendation}</p>
                  </div>
                ))}
              </div>

              <p className="pt-1 text-xs text-ink-dark-muted">{ps.labels.merchantReview}</p>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
