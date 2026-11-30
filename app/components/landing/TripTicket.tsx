import { ChevronRight } from "lucide-react";
import { heroTrip } from "@/app/lib/content";
import { ButtonLink } from "@/app/components/ui/Button";
import { Ticket, TicketField } from "./Ticket";
import styles from "./TripTicket.module.scss";

// bilhete do hero: São Paulo → Barcelona + botão para o planejador
export function TripTicket() {
  const { from, to, when, who, likes } = heroTrip;

  // conteúdo do canhoto, passado como prop (o "slot nomeado")
  const stub = (
    <>
      <TicketField label="Roteiro">dia a dia, no mapa</TicketField>
      <ButtonLink href="/planejar" size="lg" fullWidth className={styles.cta}>
        Traçar roteiro
      </ButtonLink>
    </>
  );

  return (
    <Ticket stub={stub} className={styles.ticket}>
      <div className={styles.route}>
        <TicketField label="De">
          <p className={styles.city}>{from.city}</p>
          <p className={styles.hint}>{from.hint}</p>
        </TicketField>

        {/* seta pontilhada */}
        <div aria-hidden className={styles.arrow}>
          <span />
          <ChevronRight strokeWidth={2.5} />
        </div>

        <TicketField label="Para">
          <p className={styles.destination}>{to.city}</p>
          <p className={styles.hint}>{to.country}</p>
        </TicketField>
      </div>

      <div className={styles.details}>
        <TicketField label="Quando">{when}</TicketField>
        <TicketField label="Quem">{who}</TicketField>
        <div className={styles.wide}>
          <TicketField label="Curte">{likes}</TicketField>
        </div>
      </div>
    </Ticket>
  );
}