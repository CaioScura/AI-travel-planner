import type { CSSProperties } from "react";
import { ArrowRight } from "lucide-react";
import { readyTrips } from "@/app/lib/content";
import { ButtonLink } from "@/app/components/ui/Button";
import { Ticket, TicketField } from "./Ticket";
import styles from "./ReadyTrips.module.scss";
import { Reveal } from "@/app/components/ui/Reveal";

// grade com os 4 bilhetes de roteiros prontos
export function ReadyTrips() {
  return (
    <ul className={styles.grid}>
      {readyTrips.map((trip, i) => (
        
        // a cor da cidade vira variável CSS
        <li key={trip.city} style={{ "--trip-color": trip.color } as CSSProperties}>
          <Reveal delay={i * 100} className={styles.reveal}>
            <Ticket
              size="sm"
              className={styles.ticket}
              stub={
                <>
                  <TicketField label="Curte">{trip.likes}</TicketField>
                  <ButtonLink href="/planejar" variant="link" className={styles.link}>
                    Usar bilhete <ArrowRight />
                  </ButtonLink>
                </>
              }
            >
              <TicketField label="Destino">
                <p className={styles.city}>{trip.city}</p>
                <p className={styles.country}>{trip.country}</p>
              </TicketField>

              <div className={styles.details}>
                <TicketField label="Duração">{trip.days} dias</TicketField>
                <TicketField label="Ritmo">{trip.pace}</TicketField>
              </div>
            </Ticket>
          </Reveal>
        </li>
      ))}
    </ul>
  );
}