import type { ReactNode } from "react";
import { X } from "lucide-react";
import { cn } from "@/app/lib/cn";
import { IconButton } from "./IconButton";
import styles from "./Panel.module.scss";

type PanelProps = {
  id: string; // o botão que abre usa popoverTarget={id}
  title: string;
  subtitle?: string;
  children: ReactNode;
  className?: string;
};

/** Painel flutuante (API nativa de popover): "Como funciona" e "Exemplo" */
export function Panel({ id, title, subtitle, children, className }: PanelProps) {
  return (
    <div id={id} popover="auto" aria-label={title} className={cn(styles.root, className)}>
      <header className={styles.header}>
        <div>
          <h2 className={styles.title}>{title}</h2>
          {subtitle && <p className={styles.subtitle}>{subtitle}</p>}
        </div>
        <IconButton icon={X} label="Fechar" popoverTarget={id} popoverTargetAction="hide" />
      </header>

      <div className={styles.body}>{children}</div>
    </div>
  );
}
