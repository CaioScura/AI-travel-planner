"use client";

import { useState } from "react";
import type { MapMode } from "./useMapStyle";

const STORAGE_KEY = "map-mode";


//aparência escolhida pelo usuário (2D padrão ou 3D), lembrada entre visitas
export function useMapMode() {
  const [mode, setModeState] = useState<MapMode>(() => {
    if (typeof window === "undefined") return "2d";
    return localStorage.getItem(STORAGE_KEY) === "3d" ? "3d" : "2d";
  });

  function setMode(next: MapMode) {
    setModeState(next);
    localStorage.setItem(STORAGE_KEY, next);
  }

  return [mode, setMode] as const;
}
