import type { ComponentProps } from "react";
import { cn } from "@/app/lib/cn";
import styles from "./GlassPanel.module.scss";

type GlassPanelProps = ComponentProps<"div"> & {
  variant?: "default" | "strong" | "dark";
};

/** O cartão de vidro: base do painel do app */
export function GlassPanel({ variant = "default", className, ...props }: GlassPanelProps) {
  return <div className={cn(styles.root, className)} data-variant={variant} {...props} />;
}
