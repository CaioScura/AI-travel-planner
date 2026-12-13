"use client";

import { useEffect, useState } from "react";
import { Check, Share } from "lucide-react";
import { cn } from "@/app/lib/cn";
import { buildShareUrl } from "@/app/lib/trip/share";
import type { Trip } from "@/app/lib/trip/types";
import styles from "./ShareButton.module.scss";


//copia o link do roteiro: só o ícone; o nome abre no hover (e mostra "Link copiado!" por 2 segundos)
export function ShareButton({ trip, className }: { trip: Trip; className?: string }) {
  const [status, setStatus] = useState<"idle" | "copied" | "error">("idle");

  // depois de um tempo, volta ao normal
  useEffect(() => {
    if (status === "idle") return;
    const timer = setTimeout(() => setStatus("idle"), 2000);
    return () => clearTimeout(timer);
  }, [status]);


  //funcao de compartilhar
  async function share() {
    try {
      const url = await buildShareUrl(trip);

      //celular com folha de compartilhar
      const touch = window.matchMedia("(pointer: coarse)").matches;
      if (touch && navigator.share) {
        await navigator.share({
          title: trip.title,
          text: `${trip.title} — roteiro no Kamino`,
          url,
        });
        return;
      }

      // computador copia direto
      await navigator.clipboard.writeText(url);
      setStatus("copied");
    } catch (error) {
      // fechou a folha sem escolher:
      if (error instanceof DOMException && error.name === "AbortError") return;
      setStatus("error");
    }
  }


  const label = status === "copied" ? "Link copiado!" : status === "error" ? "Não foi possível copiar" : "Compartilhar";
  const Icon = status === "copied" ? Check : Share;

  return (
    <button
      type="button"
      onClick={share}
      className={cn(styles.root, className)}
      // depois de copiar, o texto fica aberto mesmo sem hover
      data-open={status !== "idle" || undefined}
    >
      <Icon aria-hidden />
      <span className={styles.label} aria-live="polite">
        {label}
      </span>
    </button>
  );
}
