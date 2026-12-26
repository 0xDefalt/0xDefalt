// Wensity UI (MIT) · wensity/registry@aaa1fdd6f364172f0be5430e40e5cebf796891d9/card.json
import type { ComponentPropsWithoutRef } from "react";
import { cn } from "./utils";

export function Card({ className, ...props }: ComponentPropsWithoutRef<"div">) {
  return (
    <div
      data-surface="panel"
      className={cn("relative overflow-hidden rounded-[var(--primitive-radius-surface)] text-[var(--foreground)]", className)}
      {...props}
    />
  );
}

export function CardHeader({ className, ...props }: ComponentPropsWithoutRef<"div">) {
  return <div className={cn("flex flex-col space-y-1.5 p-6", className)} {...props} />;
}

export function CardTitle({ className, ...props }: ComponentPropsWithoutRef<"h3">) {
  return <h3 className={cn("text-heading text-[var(--foreground)]", className)} {...props} />;
}

export function CardDescription({ className, ...props }: ComponentPropsWithoutRef<"p">) {
  return <p className={cn("text-body text-[var(--muted-foreground)]", className)} {...props} />;
}

export function CardFooter({ className, ...props }: ComponentPropsWithoutRef<"div">) {
  return <div className={cn("flex items-center p-6 pt-0", className)} {...props} />;
}
