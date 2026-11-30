import type { ReactNode } from "react";
import styles from "./Ticket.module.scss";

type TicketProps = {
  children: ReactNode;
  stub: ReactNode;
  tone?: "light" | "dark";
  className?: string;
};


export function Ticket({ children, stub, tone = "light", className }: TicketProps) {
  return (
    <div className={[styles.ticket, className].filter(Boolean).join(" ")} data-tone={tone}>
      <div className={styles.main}>{children}</div>

      <div className={styles.stub}>
        <span aria-hidden className={styles.notch} data-side="top" />
        <span aria-hidden className={styles.notch} data-side="bottom" />
        {stub}
      </div>
    </div>
  );
}

//rotulo pequeno em cima de cada campo
export function TicketField({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className={styles.field}>
      <p className={styles.label}>{label}</p>
      <div className={styles.value}>{children}</div>
    </div>
  );
}