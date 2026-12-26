// Wensity UI (MIT) · wensity/registry@aaa1fdd6f364172f0be5430e40e5cebf796891d9/button.json
"use client";

import * as React from "react";
import { Button as BaseButton } from "@base-ui/react/button";
import { cn } from "./utils";

export type ButtonVariant = "default" | "outline" | "ghost";
export type ButtonSize = "sm" | "md" | "icon";

type ButtonProps = React.ComponentPropsWithoutRef<"button"> & {
  variant?: ButtonVariant;
  size?: ButtonSize;
};

const base =
  "relative inline-flex shrink-0 transform-gpu items-center justify-center gap-2 whitespace-nowrap rounded-[var(--primitive-radius-control)] " +
  "text-label select-none touch-manipulation " +
  // Colour answers fast; the release (depth + press) settles on moderate, and
  // pressing drops every property to fast so the press lands immediately.
  "transition-[background-color,border-color,box-shadow,color,opacity,translate] [transition-duration:var(--primitive-motion-fast),var(--primitive-motion-fast),var(--primitive-motion-moderate),var(--primitive-motion-fast),var(--primitive-motion-fast),var(--primitive-motion-moderate)] active:[transition-duration:var(--primitive-motion-fast)] ease-[var(--primitive-ease,cubic-bezier(0.23,1,0.32,1))] motion-reduce:transition-[background-color,border-color,box-shadow,color,opacity] " +
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primitive-ring)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--background)] " +
  "disabled:pointer-events-none disabled:opacity-45 data-disabled:pointer-events-none data-disabled:opacity-45 " +
  "[&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0";

// Press: the face drops 1px (same at any width, unlike a scale) while the
// surface role sinks it into a recess.
const pressable =
  "active:translate-y-px motion-reduce:active:translate-y-0 disabled:active:translate-y-0 data-disabled:active:translate-y-0";

/**
 * Surface role per variant (`data-surface`). The role paints face, rim, lit
 * top edge, depth and the hover / press / open states; the variant classes
 * below only pick colours by overriding `--surface-face`.
 *
 * When `buttonVariants()` styles another element (a link, a menu trigger),
 * give that element `data-surface={buttonSurface[variant]}` too.
 */
export const buttonSurface: Record<ButtonVariant, string> = {
  default: "fill",
  outline: "control",
  ghost: "flat",
};

const variants: Record<ButtonVariant, string> = {
  default: cn(
    pressable,
    "text-[var(--primitive-control-solid-foreground)] " +
      "hover:[--surface-face:var(--primitive-control-solid-hover)] active:[--surface-face:var(--primitive-control-solid-active)]",
  ),
  outline: cn(pressable, "[--surface-face:transparent] text-[var(--foreground)]"),
  ghost: cn(
    pressable,
    "text-[var(--muted-foreground)] hover:text-[var(--foreground)]",
  ),
};

const sizes: Record<ButtonSize, string> = {
  sm: "h-[var(--primitive-control-height-sm)] gap-1.5 px-3.5",
  md: "h-[var(--primitive-control-height-md)] gap-2 px-4",
  icon: "h-9 w-9 gap-0 p-0",
};

export function buttonVariants({
  variant = "default",
  size = "md",
  className,
}: {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
} = {}) {
  return cn(base, variants[variant], sizes[size], className);
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "default", size = "md", children, type = "button", ...props }, ref) => (
    <BaseButton
      data-surface={buttonSurface[variant]}
      ref={ref}
      type={type}
      className={buttonVariants({ variant, size, className })}
      {...props}
    >
      <span
        className={size === "icon"
          ? "relative z-10 inline-flex shrink-0 items-center justify-center"
          : "relative z-10 inline-flex items-center gap-2"}
      >
        {children}
      </span>
    </BaseButton>
  ),
);

Button.displayName = "Button";
