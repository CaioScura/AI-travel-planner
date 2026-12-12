import type { Activity, PlaceSuggestion } from "./types";

//FUNCOES PARA EDICAO DE ROTEIRO

//nova parada, tempo de 1h30 depois da ultima
const NEW_STOP_GAP_MIN = 90;
//nao tem parada depois das 23
const LATEST_TIME_MIN = 23 * 60;


//remove a parada pelo id
export function removeStop(activities: Activity[], id: string): Activity[] {
  return activities.filter((a) => a.id !== id);
}


//funcao de drag and drop, arrastando as paradas para trocar de posicao, horarios nao mudam
export function reorderStop(activities: Activity[], from: number, to: number): Activity[] {
  if (from === to || to < 0 || to >= activities.length) return activities;

  const times = activities.map((a) => a.time);
  const reordered = [...activities];
  const [moved] = reordered.splice(from, 1);
  reordered.splice(to, 0, moved);

  return reordered.map((a, i) => ({ ...a, time: times[i] }));
}


/** coloca o lugar escolhido no fim do dia */
export function addStop(activities: Activity[], place: PlaceSuggestion): Activity[] {
  const last = activities.at(-1);

  const newStop: Activity = {
    // Date.now + sorteio: único o bastante, e funciona em qualquer navegador
    id: `extra-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    name: place.name,
    category: place.category,
    time: last ? addMinutes(last.time, NEW_STOP_GAP_MIN) : "09:00",
    note: place.address,
    coordinates: place.coordinates,
  };

  return [...activities, newStop];
}


function addMinutes(time: string, minutes: number) {
  const [h, m] = time.split(":").map(Number);
  const total = Math.min(h * 60 + m + minutes, LATEST_TIME_MIN);
  const hh = String(Math.floor(total / 60)).padStart(2, "0");
  const mm = String(total % 60).padStart(2, "0");
  return `${hh}:${mm}`;
}