// Adapted from Wensity UI (MIT) · wensity/registry@aaa1fdd6f364172f0be5430e40e5cebf796891d9/cool-button.json
import type { ComponentPropsWithoutRef } from "react";
import styles from "./cool-button.module.css";
import { cn } from "./utils";

type CoolButtonProps = ComponentPropsWithoutRef<"a"> & { href: string };

export function CoolButton({ className, children, ...props }: CoolButtonProps) {
  return (
    <a className={cn(styles.button, className)} {...props}>
      <span className={styles.glow} aria-hidden="true" />
      <span className={styles.orbit} aria-hidden="true" />
      <span className={styles.face}>{children}</span>
    </a>
  );
}
