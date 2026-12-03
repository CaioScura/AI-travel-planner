import type { LngLat } from "@/app/lib/trip/types";

export type UserLocation =
  | { status: "locating" }
  // approximate: veio do IP (nível de cidade), não do GPS/Wi-Fi do navegador
  | { status: "found"; coordinates: LngLat; approximate?: boolean }
  | { status: "denied" } // o usuário bloqueou a localização PARA ESTE SITE
  // system: o site estava liberado, mas o sistema (ex.: localização do Windows desligada) não deixou
  | { status: "unavailable"; reason?: "system" };

// serviço gratuito, sem chave, que devolve a cidade aproximada a partir do IP
const IP_LOCATION_URL = "https://get.geojs.io/v1/ip/geo.json";

// pergunta ao navegador a localização do usuário (com plano B pelo IP)
export async function requestUserLocation(): Promise<UserLocation> {
  const result = await browserLocation();
  if (result.status === "found") return result;

  // o erro "permissão negada" vem tanto do site bloqueado quanto do sistema operacional.
  // se o SITE está liberado (ou ainda não foi perguntado), quem bloqueou foi o sistema
  if (result.status === "denied" && (await sitePermission()) === "denied") {
    return result; // escolha do usuário: respeita e não tenta o IP
  }

  const approx = await ipLocation();
  if (approx) return approx;

  return { status: "unavailable", reason: result.status === "denied" ? "system" : undefined };
}

// a API de localização do navegador (GPS, Wi-Fi ou serviço do sistema, quem ele tiver)
function browserLocation(): Promise<UserLocation> {
  return new Promise((resolve) => {
    if (!("geolocation" in navigator)) {
      resolve({ status: "unavailable" });
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) =>
        resolve({
          status: "found",
          coordinates: [position.coords.longitude, position.coords.latitude],
        }),
      (error) => resolve({ status: error.code === error.PERMISSION_DENIED ? "denied" : "unavailable" }),
      {
        timeout: 10_000, // desiste depois de 10 s
        maximumAge: 5 * 60_000, // aceita uma posição de até 5 min atrás (mais rápido)
      },
    );
  });
}

// o que o usuário escolheu para este site: "granted", "denied" ou "prompt"
async function sitePermission(): Promise<PermissionState | null> {
  try {
    const permission = await navigator.permissions.query({ name: "geolocation" });
    return permission.state;
  } catch {
    return null; // navegador sem a Permissions API
  }
}

// localização aproximada pelo IP (cidade); null se o serviço falhar
async function ipLocation(): Promise<UserLocation | null> {
  try {
    const res = await fetch(IP_LOCATION_URL, { signal: AbortSignal.timeout(5_000) });
    if (!res.ok) return null;

    const data = await res.json();
    const lat = Number(data.latitude);
    const lng = Number(data.longitude);
    if (!Number.isFinite(lat) || !Number.isFinite(lng)) return null;

    return { status: "found", coordinates: [lng, lat], approximate: true };
  } catch {
    return null;
  }
}
