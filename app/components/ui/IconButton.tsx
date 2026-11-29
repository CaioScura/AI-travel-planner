import type { ComponentProps } from "react";
import type { LucideIcon } from "lucide-react";
import { cn } from "@/app/lib/cn";
import styles from "./IconButton.module.scss";

type IconButtonProps = Omit<ComponentProps<"button">, "children"> & {
  icon: LucideIcon;
  label: string; // obrigatório: botão só com ícone precisa de nome
  tone?: "soft" | "surface" | "danger";
  size?: "sm" | "md";
};

/** Botão redondo só com ícone */
export function IconButton({ icon: Icon, label, tone = "soft", size = "sm", className, ...props }: IconButtonProps) {
  return (
    <button
      aria-label={label}
      title={label}
      className={cn(styles.root, className)}
      data-tone={tone}
      data-size={size}
      {...props}
    >
      <Icon aria-hidden />
    </button>
  );
}
