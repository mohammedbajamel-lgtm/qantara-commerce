"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Globe } from "lucide-react";
import { type Locale, localePath, stripLocalePrefix } from "@/i18n/config";
import { cn } from "@/lib/cn";

interface LanguageSwitcherProps {
  locale: Locale;
  label: string;
  code: string;
  variant?: "light" | "dark";
  className?: string;
}

export function LanguageSwitcher({
  locale,
  label,
  code,
  variant = "light",
  className,
}: LanguageSwitcherProps) {
  const pathname = usePathname() || "/";
  const basePath = stripLocalePrefix(pathname);
  const nextLocale: Locale = locale === "en" ? "ar" : "en";
  const targetHref = localePath(nextLocale, basePath);

  return (
    <Link
      href={targetHref}
      aria-label={label}
      hrefLang={nextLocale}
      className={cn(
        "inline-flex items-center gap-1.5 rounded-[var(--radius-sm)] px-2.5 py-1.5 text-xs font-medium transition-colors",
        variant === "light"
          ? "border border-border-light bg-elevated/80 text-ink-secondary hover:border-border-strong hover:text-ink"
          : "border border-border-dark bg-obsidian-card text-ink-dark-muted hover:border-border-dark-strong hover:text-ink-dark",
        className
      )}
    >
      <Globe className="h-3.5 w-3.5 opacity-75" aria-hidden="true" />
      <span>{code}</span>
    </Link>
  );
}
