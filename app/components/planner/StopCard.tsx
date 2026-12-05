"use client";

import type { CSSProperties } from "react";
import { ExternalLink, X } from "lucide-react";
import { ButtonLink } from "@/app/components/ui/Button";
import { IconButton } from "@/app/components/ui/IconButton";
import { categories } from "@/app/lib/trip/categories";
import { usePlanner } from "./PlannerProvider";
import styles from "./StopCard.module.scss";
import { PRICES, formatDuration } from "@/app/lib/trip/format";

// cartão da parada selecionada, no canto do mapa
export function StopCard() {
  const { trip, selectedDay, selectedStop, setSelectedStop } = usePlanner();

  const day = trip?.days[selectedDay];
  const index = day?.activities.findIndex((a) => a.id === selectedStop) ?? -1;

  if (!trip || !day || index < 0) return null;

  const activity = day.activities[index];
  const { color, ink, label } = categories[activity.category];


  //google maps acha o lugar pelo nome e cidade
  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    `${activity.name}, ${trip.destination}`,
  )}`;

  return (
    <aside
      // key, se trocou de parada, o cartão é montado de novo e a animação de entrada roda
      key={activity.id}
      aria-label={`Parada ${index + 1}: ${activity.name}`}
      className={styles.card}
      style={{ "--stop-color": color, "--stop-ink": ink } as CSSProperties}
    >
      <IconButton icon={X} label="Fechar" onClick={() => setSelectedStop(null)} className={styles.close} />

      <p className={styles.eyebrow}>
        <span className={styles.number}>{index + 1}</span>
        {label} · {activity.time}
      </p>

      <h2 className={styles.name}>{activity.name}</h2>
      {activity.note && <p className={styles.note}>{activity.note}</p>}
      

      {(activity.durationMin || activity.price) && (
        <dl className={styles.facts}>
          {activity.durationMin && (
            <div>
              <dt>Tempo</dt>
              <dd>{formatDuration(activity.durationMin)}</dd>
            </div>
          )}
          {activity.price && (
            <div>
              <dt>Custo</dt>
              <dd>
                {PRICES[activity.price].symbol}
                
                {activity.price !== "free" && ` · ${PRICES[activity.price].label}`}
              </dd>
            </div>
          )}
        </dl>
      )}

      <ButtonLink href={mapsUrl} target="_blank" rel="noreferrer" fullWidth className={styles.open}>
        <ExternalLink />
        Abrir no Google Maps
      </ButtonLink>
    </aside>
  );
}