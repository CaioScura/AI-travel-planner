"use client";

import { useEffect, useState } from "react";
import { Check } from "lucide-react";
import { Button } from "@/app/components/ui/Button";
import { PanelStep } from "./PanelStep";
import { usePlanner } from "./PlannerProvider";
import styles from "./Generating.module.scss";


//etapas do servidor e ate quando cada uma costuma durar
const STAGES = [
  { label: "Entendendo o que você curte", until: 2 },
  { label: "Escolhendo os lugares do roteiro", until: 9 },
  { label: "Encontrando cada lugar no mapa", until: Infinity },
];

const SLOW_AFTER = 25; // passou disso, avisa que está demorando

//tela de espera enquanto a IA monta o roteiro (com Cancelar)
export function Generating() {
  const { lastRequest, origin, cancelGeneration } = usePlanner();
  const [elapsed, setElapsed] = useState(0);

  // conta os segundos desde que a tela abriu
  useEffect(() => {
    const timer = setInterval(() => setElapsed((s) => s + 1), 1000);
    return () => clearInterval(timer);
  }, []);

  if (!lastRequest) return null;


  const current = STAGES.findIndex((stage) => elapsed < stage.until);
  const { destination, days } = lastRequest;
  const route = origin ? `${origin.name} → ${destination.name}` : destination.name;

  return (
    <PanelStep
      footer={
        <Button fullWidth size="lg" variant="outline" onClick={cancelGeneration}>
          Cancelar
        </Button>
      }
    >
      
      <h1 className={styles.title}>Traçando seu caminho</h1>

      <p className={styles.summary}>
        {route} · {days} {days === 1 ? "dia" : "dias"}
      </p>
      
      <p className={styles.lead}>Leva uns 15 segundos.</p>


      <ol className={styles.stages} aria-live="polite">
        {STAGES.map((stage, i) => {
          const state = i < current ? "done" : i === current ? "current" : "todo";

          return (
            <li key={stage.label} className={styles.stage} data-state={state}>
              <span aria-hidden className={state === "current" ? `${styles.mark} spin` : styles.mark}>
                {state === "done" && <Check />}
              </span>
              {stage.label}
            </li>
          );
        })}
      </ol>

      {elapsed >= SLOW_AFTER && (
        <p className={styles.slow}>Está demorando mais que o normal. Pode ser a IA com muitos pedidos agora.</p>
      )}
    </PanelStep>
  );
}