"use client";

import type { ComponentProps } from "react";
import Link from "next/link";
import { buttonSurface, buttonVariants, type ButtonSize, type ButtonVariant } from "./wensity/button";

type ActionLinkProps = ComponentProps<"a"> & {
  href: string;
  internal?: boolean;
  variant?: ButtonVariant;
  size?: ButtonSize;
};

export function ActionLink({ variant = "ghost", size, className, internal, ...props }: ActionLinkProps) {
  const linkProps = {
    ...props,
    "data-wensity-primitive": "",
    "data-surface": buttonSurface[variant],
    className: buttonVariants({ variant, size, className }),
  };

  return internal ? <Link {...linkProps} prefetch={false} /> : <a {...linkProps} />;
}
