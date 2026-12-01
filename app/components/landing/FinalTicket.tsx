import { ArrowRight } from "lucide-react";
import { ButtonLink } from "@/app/components/ui/Button";
import { Ticket, TicketField } from "./Ticket";
import styles from "./FinalTicket.module.scss";
import { Reveal } from "@/app/components/ui/Reveal";

//bilhete escuro com o botão amarelo
export function FinalTicket() {
  return (
    <section aria-labelledby="cta-titulo" className={styles.section}>
      <div className={styles.container}>
        <Reveal>
          <Ticket
            tone="dark"
            stub={
              <>
                <TicketField label="Embarque">agora, sem cadastro</TicketField>
                <ButtonLink href="/planejar" size="lg" fullWidth className={styles.button}>
                  Traçar meu roteiro <ArrowRight />
                </ButtonLink>
              </>
            }
          >
            <p className={styles.eyebrow}>Última chamada</p>
            <h2 id="cta-titulo" className={styles.title}>
              Sua próxima viagem começa no mapa.
            </h2>
            <p className={styles.text}>
              Conte para onde quer ir e receba um roteiro dia a dia, pronto para ajustar.
            </p>
          </Ticket>
        </Reveal>
      </div>
    </section>
  );
}