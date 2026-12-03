import { INTERESTS, MAX_DAYS, MIN_DAYS, PACES } from "./preferences";
import type { Interest, Pace } from "./types";


//formulario do hero com o destino, dias, ritmo e interesses do usuario
export type HeroParams = {
  destination: string; //destino que o usuario escolher na landing
  days?: number;
  pace?: Pace;
  interests: Interest[];
};


//le a url do hero, e devolve o que é valido do que foi enviado
export function parseHeroParams(params: URLSearchParams): HeroParams | null {
  const destination = params.get("destino")?.trim();

  //se nao tiver destino segue normal
  if (!destination) return null;

  const days = Number(params.get("dias"));
  const pace = params.get("ritmo");


  const interests = params
    .getAll("interesses")
    .filter((id): id is Interest => INTERESTS.some((i) => i.id === id));

  return {
    destination: destination.slice(0, 100),
    days: Number.isInteger(days) && days >= MIN_DAYS && days <= MAX_DAYS ? days : undefined,
    pace: PACES.some((p) => p.id === pace) ? (pace as Pace) : undefined,
    interests: [...new Set(interests)],
  };
}