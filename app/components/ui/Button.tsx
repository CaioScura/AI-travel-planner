import Link from "next/link";
import type { ComponentProps } from "react";
import { cn } from "@/app/lib/cn";
import styles from "./Button.module.scss";

type ButtonStyle = {
  variant?: "primary" | "glass" | "outline" | "link";
  size?: "sm" | "md" | "lg";
  fullWidth?: boolean; // ocupa a largura toda
};

// os mesmos atributos nos dois: o SCSS escolhe o visual pelos data-*
function styleProps({ variant = "primary", size = "md", fullWidth }: ButtonStyle) {
  return { "data-variant": variant, "data-size": size, "data-full": fullWidth || undefined };
}

/** Botão que executa uma ação (onClick) */
export function Button({ variant, size, fullWidth, className, ...props }: ComponentProps<"button"> & ButtonStyle) {
  return <button className={cn(styles.root, className)} {...styleProps({ variant, size, fullWidth })} {...props} />;
}

/** Mesmo visual, mas navega (Link do Next) */
export function ButtonLink({ variant, size, fullWidth, className, ...props }: ComponentProps<typeof Link> & ButtonStyle) {
  return <Link className={cn(styles.root, className)} {...styleProps({ variant, size, fullWidth })} {...props} />;
}
