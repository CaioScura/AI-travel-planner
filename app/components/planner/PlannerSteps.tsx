"use client";

import { Check } from "lucide-react";
import { floatingCard } from "@/app/components/ui/Logo";
import { cn } from "@/app/lib/cn";
import { usePlanner, type PlannerStep } from "./PlannerProvider";
import styles from "./PlannerSteps.module.scss";

const STEPS: { id: PlannerStep; label: string }[] = [
  { id: "destination", label: "Destino" },
  { id: "preferences", label: "Preferências" },
  { id: "trip", label: "Roteiro" },
];


//indicado de progresso do plannejamento da viagem
//destino -> preferencias -> roteiro
export function PlannerSteps() {
  const { step, restored } = usePlanner();

  //até ler o roteiro salvo, não sabemos a etapa, evita piscar "Destino" e pular para "Roteiro"
  if (!restored) return null;

  const current = STEPS.findIndex((s) => s.id === step);

  return (
    <ol aria-label="Etapas" className={cn(floatingCard, styles.steps)}>
      {STEPS.map((s, i) => {
        
        const state = i < current ? "done" : i === current ? "current" : "todo";

        return (
          <li
            key={s.id}
            className={styles.step}
            data-state={state}
            aria-current={state === "current" ? "step" : undefined}
          >
            <span className={styles.dot}>{state === "done" ? <Check aria-hidden /> : i + 1}</span>
            <span className={styles.label}>{s.label}</span>
          </li>
        );
      })}
    </ol>
  );
}