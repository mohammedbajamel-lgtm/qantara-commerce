"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { BRAND_CONFIG } from "@/config/brand";
import { type Locale, localePath, stripLocalePrefix } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { BrandMark } from "@/components/ui/BrandMark";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { cn } from "@/lib/cn";

interface SiteHeaderProps {
  locale: Locale;
  dict: Dictionary;
}

export function SiteHeader({ locale, dict }: SiteHeaderProps) {
  const pathname = usePathname() || "/";
  const currentBase = stripLocalePrefix(pathname);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  const navItems = [
    { label: dict.nav.services, path: "/services" },
    { label: dict.nav.productStudio, path: "/product-studio" },
    { label: dict.nav.about, path: "/about" },
    { label: dict.nav.contact, path: "/contact" },
  ];

  const isActive = (path: string) => {
    if (path === "/") return currentBase === "/";
    return currentBase === path || currentBase.startsWith(`${path}/`);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-border-dark/90 bg-obsidian/90 text-ink-dark backdrop-blur-xl">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-[60] focus:rounded-md focus:bg-emerald-luminous focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-obsidian"
      >
        {dict.nav.skipToContent}
      </a>

      <div className="mx-auto flex h-[68px] max-w-[1320px] items-center justify-between px-5 sm:px-8">
        {/* Brand */}
        <Link
          href={localePath(locale, "/")}
          className="inline-flex items-center gap-2.5 text-ink-dark transition-opacity hover:opacity-85"
        >
          <BrandMark className="h-6 w-6" />
          <span className="text-[15px] font-semibold tracking-tight">
            {BRAND_CONFIG.name[locale]}
          </span>
        </Link>

        {/* Sleek Centered Pill Nav */}
        <nav
          aria-label="Primary"
          className="hidden items-center gap-1 rounded-full border border-border-dark bg-obsidian-elevated/90 p-1 lg:flex"
        >
          {navItems.map((item) => {
            const active = isActive(item.path);
            return (
              <Link
                key={item.path}
                href={localePath(locale, item.path)}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "rounded-full px-4 py-1.5 text-[13px] font-medium transition-colors",
                  active
                    ? "bg-ink-dark text-obsidian"
                    : "text-ink-dark-muted hover:text-ink-dark"
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Right Controls */}
        <div className="hidden items-center gap-3 lg:flex">
          <LanguageSwitcher
            locale={locale}
            label={dict.nav.switchLangLabel}
            code={dict.nav.switchLangCode}
            variant="dark"
          />
          <Link
            href={localePath(locale, "/contact")}
            className="inline-flex h-9 items-center rounded-full bg-emerald-luminous px-4 text-[13px] font-semibold text-[#04140e] transition-colors hover:bg-[#34d399]"
          >
            {dict.nav.primaryCta}
          </Link>
        </div>

        {/* Mobile Controls */}
        <div className="flex items-center gap-2 lg:hidden">
          <LanguageSwitcher
            locale={locale}
            label={dict.nav.switchLangLabel}
            code={dict.nav.switchLangCode}
            variant="dark"
          />
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? dict.nav.closeMenu : dict.nav.openMenu}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border-dark bg-obsidian-elevated text-ink-dark"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-nav-drawer"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden border-t border-border-dark bg-obsidian-elevated lg:hidden"
          >
            <nav aria-label="Mobile" className="mx-auto flex max-w-[1320px] flex-col px-5 py-4">
              {[{ label: dict.nav.home, path: "/" }, ...navItems].map((item) => {
                const active = isActive(item.path);
                return (
                  <Link
                    key={item.path}
                    href={localePath(locale, item.path)}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "border-b border-border-dark py-3.5 text-[15px] last:border-b-0",
                      active ? "font-semibold text-emerald-luminous" : "text-ink-dark-muted hover:text-ink-dark"
                    )}
                  >
                    {item.label}
                  </Link>
                );
              })}

              <div className="pt-4">
                <Link
                  href={localePath(locale, "/contact")}
                  className="flex h-11 w-full items-center justify-center rounded-full bg-emerald-luminous text-sm font-semibold text-[#04140e]"
                >
                  {dict.nav.primaryCta}
                </Link>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
