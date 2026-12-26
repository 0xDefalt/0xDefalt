// Wensity UI (MIT) · wensity/registry@aaa1fdd6f364172f0be5430e40e5cebf796891d9/badge.json
import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "./utils";

type BadgeVariant = "neutral" | "brand" | "outline";
type BadgeSize = "sm" | "md";

type BadgeProps = HTMLAttributes<HTMLSpanElement> & {
  variant?: BadgeVariant;
  size?: BadgeSize;
  leftIcon?: ReactNode;
};

const base = cn(
  "relative inline-flex max-w-full shrink-0 items-center justify-center overflow-hidden",
  "border text-label select-none",
  "transition-[background,border-color,color,box-shadow,opacity] duration-[var(--primitive-motion-fast)] ease-[var(--primitive-ease,cubic-bezier(0.22,1,0.36,1))]",
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primitive-ring)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--background)]",
  "[&_svg]:pointer-events-none [&_svg]:shrink-0",
);

const sizes: Record<BadgeSize, string> = {
  sm: "min-h-6 gap-1.5 px-2.5 text-caption [&_svg]:size-3",
  md: "min-h-7 gap-1.5 px-3 [&_svg]:size-3.5",
};

const variants: Record<BadgeVariant, string> = {
  neutral: "text-[var(--foreground)]",
  // The accent can be a deep solid (rose, ink), so its text leans toward the
  // foreground to stay readable on a dark card.
  brand:
    "border-[color-mix(in_srgb,var(--primitive-control-solid)_30%,transparent)] bg-[color-mix(in_srgb,var(--primitive-control-solid)_14%,transparent)] text-[color-mix(in_srgb,var(--primitive-control-solid)_62%,var(--foreground))]",
  outline: "[--surface-face:transparent] text-[var(--foreground)]",
};

export function Badge({
  variant = "neutral",
  size = "md",
  leftIcon,
  className,
  children,
  ...props
}: BadgeProps) {
  return (
    <span
      data-slot="badge"
      data-surface={variant === "brand" ? undefined : "frame"}
      className={cn(base, variants[variant], sizes[size], "rounded-full", className)}
      {...props}
    >
      {leftIcon && <span className="relative z-10 inline-flex">{leftIcon}</span>}
      <span className="relative z-10 min-w-0 wrap-anywhere">{children}</span>
    </span>
  );
}
