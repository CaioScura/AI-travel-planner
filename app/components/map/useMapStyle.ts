"use client";

import { useEffect, useState } from "react";
import type { StyleSpecification } from "maplibre-gl";
import { MAP_STYLE_URL, MAP_STYLE_URL_3D } from "@/app/lib/geo/config";
import { applyGoogleColors } from "@/app/lib/geo/map-style";

export type MapMode = "2d" | "3d";


//Baixa o estilo do mapa e troca as cores ANTES de entregar ao mapa
//isso é feito para que o mapa padrao nao apareca
//no modo 3D usa direto o estilo 3D (MAP_STYLE_URL_3D)
export function useMapStyle(mode: MapMode) {
  const [style, setStyle] = useState<StyleSpecification | string | null>(null);

  useEffect(() => {
    let cancelled = false;

    fetch(MAP_STYLE_URL)
      .then((res) => res.json())
      .then((original: StyleSpecification) => {
        if (!cancelled) setStyle(applyGoogleColors(original));
      })
      .catch(() => {
        if (!cancelled) setStyle(MAP_STYLE_URL);
      });

    // se o componente sair da tela antes da resposta, ignoramos o resultado
    return () => {
      cancelled = true;
    };
  }, []);

  if (mode === "3d") return MAP_STYLE_URL_3D;
  return style;
}
