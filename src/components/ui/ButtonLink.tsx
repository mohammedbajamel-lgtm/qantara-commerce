import Link from "next/link";
import { cn } from "@/lib/cn";
import type { ReactNode } from "react";

interface ButtonLinkProps {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary" | "dark" | "ghost-dark";
  size?: "sm" | "md" | "lg";
  className?: string;
}

const variants = {
  primary:
    "bg-obsidian text-ink-dark hover:bg-[#1f2421] border border-obsidian shadow-[var(--shadow-hairline)]",
  secondary:
    "bg-elevated text-ink hover:bg-subtle border border-border-strong shadow-[var(--shadow-hairline)]",
  dark:
    "bg-emerald-luminous text-[#061813] hover:bg-[#34d399] border border-emerald-luminous font-semibold",
  "ghost-dark":
    "bg-obsidian-card text-ink-dark hover:bg-[#202723] border border-border-dark-strong",
};

const sizes = {
  sm: "h-9 px-3.5 text-sm",
  md: "h-11 px-5 text-sm",
  lg: "h-12 px-6 text-[15px]",
};

export function ButtonLink({
  href,
  children,
  variant = "primary",
  size = "md",
  className,
}: ButtonLinkProps) {
  return (
    <Link
      href={href}
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-[var(--radius-md)] font-medium transition-all duration-200 active:scale-[0.99]",
        variants[variant],
        sizes[size],
        className
      )}
    >
      {children}
    </Link>
  );
}
