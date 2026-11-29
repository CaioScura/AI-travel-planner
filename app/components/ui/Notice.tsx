import type { ReactNode } from "react";
import { CircleAlert, Info, TriangleAlert, type LucideIcon } from "lucide-react";
import { cn } from "@/app/lib/cn";
import styles from "./Notice.module.scss";

type Tone = "info" | "warning" | "danger";

// ícone padrão de cada tom (dá para trocar pela prop icon)
const DEFAULT_ICONS: Record<Tone, LucideIcon> = {
  info: Info,
  warning: TriangleAlert,
  danger: CircleAlert,
};

type NoticeProps = {
  tone?: Tone;
  icon?: LucideIcon;
  children: ReactNode;
  className?: string;
};

/** Caixa de aviso: informação, atenção ou erro */
export function Notice({ tone = "info", icon, children, className }: NoticeProps) {
  const Icon = icon ?? DEFAULT_ICONS[tone];

  return (
    // erro é anunciado na hora pelo leitor de tela; o resto, sem interromper
    <div role={tone === "danger" ? "alert" : "status"} className={cn(styles.root, className)} data-tone={tone}>
      <Icon className={styles.icon} aria-hidden />
      <div>{children}</div>
    </div>
  );
}
