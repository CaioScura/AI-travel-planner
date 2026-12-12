"use client";

import { useEffect, useState } from "react";
import { Check, Link2 } from "lucide-react";
import { IconButton } from "@/app/components/ui/IconButton";
import { buildShareUrl } from "@/app/lib/trip/share";
import type { Trip } from "@/app/lib/trip/types";


//copia o link do roteiro, icone fica como check por 2 segundos
export function ShareButton({ trip, className }: { trip: Trip; className?: string }) {
  const [status, setStatus] = useState<"idle" | "copied" | "error">("idle");

  // depois de um tempo, volta ao normal
  useEffect(() => {
    if (status === "idle") return;
    const timer = setTimeout(() => setStatus("idle"), 2000);
    return () => clearTimeout(timer);
  }, [status]);

  async function copyLink() {
    try {
      const url = await buildShareUrl(trip);
      await navigator.clipboard.writeText(url);
      setStatus("copied");
    } catch {
      setStatus("error");
    }
  }

  const label = status === "copied" ? "Link copiado!" : status === "error" ? "Não foi possível copiar" : "Copiar link do roteiro";

  return (
    <IconButton
      icon={status === "copied" ? Check : Link2}
      label={label}
      onClick={copyLink}
      className={className}
    />
  );
}