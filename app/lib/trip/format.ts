import type { Price } from "./types";

//formato da duracao
export function formatDuration(minutes: number) {
  if (minutes < 60) return `${minutes} min`;
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return m === 0 ? `${h}h` : `${h}h${String(m).padStart(2, "0")}`;
}

//0.45 → "450 m" · 3.1 → "3,1 km"
export function formatDistance(km: number) {
  if (km < 1) return `${Math.round(km * 1000)} m`;
  return `${km.toLocaleString("pt-BR", { maximumFractionDigits: 1 })} km`;
}

//nível de preço: o símbolo curto (lista) e o nome (cartão)
export const PRICES: Record<Price, { symbol: string; label: string }> = {
  free: { symbol: "Grátis", label: "Grátis" },
  low: { symbol: "$", label: "Barato" },
  medium: { symbol: "$$", label: "Médio" },
  high: { symbol: "$$$", label: "Caro" },
};