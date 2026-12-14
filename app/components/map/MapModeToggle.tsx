"use client";

import { Box, Map as MapIcon } from "lucide-react";
import { floatingCard } from "@/app/components/ui/Logo";
import { cn } from "@/app/lib/cn";
import type { MapMode } from "./useMapStyle";
import styles from "./MapModeToggle.module.scss";


//botão no canto do mapa para alternar entre o mapa padrão (2D) e o 3D
export function MapModeToggle({ mode, onChange }: { mode: MapMode; onChange: (mode: MapMode) => void }) {
  const is3D = mode === "3d";

  return (
    <button
      type="button"
      className={cn(floatingCard, styles.toggle)}
      aria-pressed={is3D}
      aria-label={is3D ? "Voltar para o mapa padrão" : "Ver mapa em 3D"}
      onClick={() => onChange(is3D ? "2d" : "3d")}
    >
      {is3D ? <MapIcon aria-hidden /> : <Box aria-hidden />}
      <span>{is3D ? "2D" : "3D"}</span>
    </button>
  );
}
