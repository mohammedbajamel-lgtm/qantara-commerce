import { cn } from "@/lib/cn";

interface BrandMarkProps {
  className?: string;
}

/**
 * Original geometric monogram representing the bridge between
 * storefront operations and verified catalog intelligence.
 */
export function BrandMark({ className }: BrandMarkProps) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
      className={cn("h-7 w-7 shrink-0", className)}
    >
      <rect
        x="1"
        y="1"
        width="30"
        height="30"
        rx="8"
        className="fill-obsidian stroke-border-dark"
        strokeWidth="1"
      />
      <path
        d="M9 21.5V14.5C9 10.91 11.91 8 15.5 8H16.5C20.09 8 23 10.91 23 14.5V21.5"
        stroke="#F4F4F0"
        strokeWidth="2.1"
        strokeLinecap="round"
      />
      <path
        d="M12.75 21.5V15.75C12.75 13.955 14.205 12.5 16 12.5C17.795 12.5 19.25 13.955 19.25 15.75V21.5"
        stroke="#10B981"
        strokeWidth="2.1"
        strokeLinecap="round"
      />
      <circle cx="16" cy="21.5" r="1.6" fill="#10B981" />
    </svg>
  );
}
