"use client";

import { useState } from "react";
import { Car, Footprints, MapPin, TrainFront, type LucideIcon } from "lucide-react";
import { sampleItinerary, type TravelMode } from "@/app/lib/content";
import styles from "./ItineraryTabs.module.scss";

const modeIcon: Record<TravelMode, LucideIcon> = {
  walk: Footprints,
  transit: TrainFront,
  car: Car,
};

const modeLabel: Record<TravelMode, string> = {
  walk: "a pé",
  transit: "transporte",
  car: "de carro",
};

export function ItineraryTabs() {
  const [active, setActive] = useState(0);
  const day = sampleItinerary[active];

  return (
    <div>
      <div role="tablist" aria-label="Dias do roteiro" className={styles.tabs}>
        {sampleItinerary.map((d, i) => (
          <button key={d.label} role="tab" aria-selected={active === i} onClick={() => setActive(i)} className={styles.tab}>
            {d.label}
          </button>
        ))}
      </div>

      <div className={styles.area}>
        <MapPin />
        {day.area} · {day.stops.length} paradas
      </div>

      <ol key={active} className={styles.stops}>
        {day.stops.map((stop, i) => {
          const Mode = stop.next ? modeIcon[stop.next.mode] : null;
          return (
            <li key={stop.name} className={styles.stop} style={{ animationDelay: `${i * 70}ms` }}>
              <div className={styles.row}>
                <span className={styles.number}>{i + 1}</span>
                <div className={styles.info}>
                  <div className={styles.heading}>
                    <p>{stop.name}</p>
                    <span>{stop.time}</span>
                  </div>
                  <p className={styles.note}>{stop.note}</p>
                </div>
              </div>

              {stop.next && Mode && (
                <div className={styles.leg}>
                  <span className={styles.legLine} />
                  <span className={styles.legInfo}>
                    <Mode />
                    {stop.next.minutes} min {modeLabel[stop.next.mode]}
                  </span>
                </div>
              )}
            </li>
          );
        })}
      </ol>
    </div>
  );
}
