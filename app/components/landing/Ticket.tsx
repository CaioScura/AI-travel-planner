import type { ReactNode } from "react";
import { cn } from "@/app/lib/cn";
import styles from "./Ticket.module.scss";

type TicketProps = {
  children: ReactNode; // parte principal do bilhete
  stub: ReactNode; // conteúdo do canhoto
  tone?: "light" | "dark";
  size?: "md" | "sm"; // sm = compacto (Roteiros prontos)
  orientation?: "horizontal" | "vertical"; // vertical = canhoto embaixo (lateral do hero)
  className?: string;
};

// "casca" do bilhete: parte principal + linha picotada + canhoto com furos
export function Ticket({ children, stub, tone = "light", size = "md", orientation = "horizontal", className }: TicketProps) {
  return (
    <div className={cn(styles.ticket, className)} data-tone={tone} data-size={size} data-orientation={orientation}>
      <div className={styles.main}>{children}</div>

      <div className={styles.stub}>
        {/* um furo em cada ponta da linha picotada */}
        <span aria-hidden className={styles.notch} data-side="start" />
        <span aria-hidden className={styles.notch} data-side="end" />
        {stub}
      </div>
    </div>
  );
}

// rótulo pequeno em cima de cada campo (DE, PARA, QUANDO...)
export function TicketField({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className={styles.field}>
      <p className={styles.label}>{label}</p>
      <div className={styles.value}>{children}</div>
    </div>
  );
}