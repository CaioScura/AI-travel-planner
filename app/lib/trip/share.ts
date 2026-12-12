import { z } from "zod";
import type { Trip } from "./types";

// se o formato do link mudar no futuro, links antigos continuam sendo reconhecidos
const SHARE_VERSION = 1;
const MAX_CODE_LENGTH = 50_000; // link absurdo de grande: nem tenta abrir


// ---------- validação: o link veio de fora, então nada é confiável ----------

const lngLat = z.tuple([z.number().min(-180).max(180), z.number().min(-90).max(90)]);

const activitySchema = z.object({
  id: z.string().max(100),
  name: z.string().min(1).max(200),
  category: z.enum(["attraction", "food", "cafe", "lodging", "transport"]),
  time: z.string().max(10),
  note: z.string().max(500).optional(),
  durationMin: z.number().int().min(0).max(1440).optional(),
  price: z.enum(["free", "low", "medium", "high"]).optional(),
  coordinates: lngLat,
});

const tripSchema = z.object({
  id: z.string().max(100),
  destination: z.string().max(200),
  countryCode: z.string().regex(/^[A-Z]{2}$/).optional(),
  title: z.string().max(200),
  days: z
    .array(
      z.object({
        id: z.string().max(100),
        label: z.string().max(50),
        title: z.string().max(100),
        activities: z.array(activitySchema).max(30),
      }),
    )
    .min(1)
    .max(14),
  notFound: z.array(z.string().max(200)).max(50).optional(),
});

const payloadSchema = z.object({ v: z.literal(SHARE_VERSION), trip: tripSchema });

// ---------- compressão (API nativa do navegador, sem biblioteca) ----------

async function compress(text: string): Promise<Uint8Array> {
  const stream = new Blob([text]).stream().pipeThrough(new CompressionStream("deflate-raw"));
  return new Uint8Array(await new Response(stream).arrayBuffer());
}

async function decompress(bytes: Uint8Array): Promise<string> {
  const buffer = new ArrayBuffer(bytes.byteLength);
  new Uint8Array(buffer).set(bytes);
  const stream = new Blob([buffer]).stream().pipeThrough(new DecompressionStream("deflate-raw"));
  return new Response(stream).text();
}

// ---------- base64url: bytes <-> texto que pode ir numa URL ----------

function toBase64Url(bytes: Uint8Array): string {
  let binary = "";
  for (const byte of bytes) binary += String.fromCharCode(byte);
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

function fromBase64Url(text: string): Uint8Array {
  const binary = atob(text.replace(/-/g, "+").replace(/_/g, "/"));
  return Uint8Array.from(binary, (char) => char.charCodeAt(0));
}

// ---------- o que o resto do app usa ----------

//roteiro é convertido em um codigo curto para virar link
export async function encodeTrip(trip: Trip): Promise<string> {
  const json = JSON.stringify({ v: SHARE_VERSION, trip });
  return toBase64Url(await compress(json));
}


//codigo do link é convertido de volta em roteiro
export async function decodeTrip(code: string): Promise<Trip | null> {
  if (!code || code.length > MAX_CODE_LENGTH) return null;

  try {
    const json = await decompress(fromBase64Url(code));
    const result = payloadSchema.safeParse(JSON.parse(json));
    return result.success ? (result.data.trip as Trip) : null;
  } catch {
    return null;
  }
}


//LINK COMPLETO PARA COMPARTILHAR
export async function buildShareUrl(trip: Trip): Promise<string> {
  return `${window.location.origin}/roteiro#r=${await encodeTrip(trip)}`;
}