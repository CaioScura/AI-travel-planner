"use client";

import { useState, type ReactNode } from "react";
import styles from "./BottomSheet.module.scss";
import { ChevronUp } from "lucide-react";

export type SheetSize = "peek" | "half" | "full";

const NEXT: Record<SheetSize, SheetSize> = { peek: "half", half: "full", full: "peek" };

/** No celular, a "gaveta" do painel; no desktop, só o cartão à esquerda*/
export function BottomSheet({ label, children }: { label: string; children: ReactNode }) {
  const [size, setSize] = useState<SheetSize>("half");

  return (
    <section aria-label={label} className={styles.sheet} data-sheet={size}>
      <button
        type="button"
        className={styles.handle}
        onClick={() => setSize(NEXT[size])}
        aria-label={size === "full" ? "Recolher painel" : "Expandir painel"}
        aria-expanded={size !== "peek"}
      >
        <ChevronUp aria-hidden className={styles.chevron} />
      </button>

      {children}
    </section>
  );
}