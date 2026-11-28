import type { Place, Trip, TripRequest } from "./types";


//guarda o roteiro no LOCALSTORAGE do navegador
const STORAGE_KEY = "tripmind:planner";
const VERSION = 1;

export type SavedPlanner = {
  trip: Trip;
  selectedDay: number;
  destination: Place | null;
  lastRequest: TripRequest | null;
};


/**le o que foi salvo */
export function loadPlanner(): SavedPlanner | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;

    const data = JSON.parse(raw);
    // nunca confie no que está salvo: pode ser de uma versão antiga ou ter sido editado à mão
    if (data?.version !== VERSION || !Array.isArray(data.trip?.days) || data.trip.days.length === 0) {
      localStorage.removeItem(STORAGE_KEY);
      return null;
    }

    return {
      trip: data.trip,
      selectedDay: Math.min(Number(data.selectedDay) || 0, data.trip.days.length - 1),
      destination: data.destination ?? null,
      lastRequest: data.lastRequest ?? null,
    };
  } catch {
    return null;
  }
}

/** salva o planejamento; com null, apaga */
export function savePlanner(planner: SavedPlanner | null) {
  try {
    if (planner) localStorage.setItem(STORAGE_KEY, JSON.stringify({ version: VERSION, ...planner }));
    else localStorage.removeItem(STORAGE_KEY);
  } catch {
    // armazenamento cheio ou bloqueado
  }
}