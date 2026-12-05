"use client";

import { useState } from "react";
import type { Dictionary } from "@/i18n/dictionaries";
import { InquiryForm } from "@/components/forms/InquiryForm";
import { cn } from "@/lib/cn";

interface ContactTabsProps {
  dict: Dictionary;
}

export function ContactTabs({ dict }: ContactTabsProps) {
  const [tab, setTab] = useState<"contact" | "waitlist">("contact");
  const copy = dict.pages.contactPage;

  return (
    <div>
      <div
        role="tablist"
        aria-label="Inquiry type"
        className="flex gap-8 border-b border-border-light"
      >
        <button
          type="button"
          role="tab"
          aria-selected={tab === "contact"}
          onClick={() => setTab("contact")}
          className={cn(
            "relative pb-3.5 text-sm font-medium transition-colors",
            tab === "contact"
              ? "text-ink after:absolute after:inset-x-0 after:-bottom-px after:h-[1.5px] after:bg-ink"
              : "text-ink-muted hover:text-ink"
          )}
        >
          {copy.serviceInquiryTab}
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={tab === "waitlist"}
          onClick={() => setTab("waitlist")}
          className={cn(
            "relative pb-3.5 text-sm font-medium transition-colors",
            tab === "waitlist"
              ? "text-ink after:absolute after:inset-x-0 after:-bottom-px after:h-[1.5px] after:bg-ink"
              : "text-ink-muted hover:text-ink"
          )}
        >
          {copy.waitlistTab}
        </button>
      </div>

      <div className="mt-8">
        <InquiryForm dict={dict} mode={tab} surface="light" />
      </div>
    </div>
  );
}
