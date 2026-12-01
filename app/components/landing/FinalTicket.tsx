import { ArrowRight } from "lucide-react";
import { ButtonLink } from "@/app/components/ui/Button";
import { Ticket, TicketField } from "./Ticket";
import styles from "./FinalTicket.module.scss";
import { Reveal } from "@/app/components/ui/Reveal";

//bilhete escuro com o botão amarelo
export function FinalTicket() {
  return (
    <section aria-labelledby="cta-titulo" className={styles.section}>
      {/* topo ondulado: a "beira do mar", na mesma cor do fundo da seção */}
      <svg aria-hidden className={styles.wave} viewBox="0 0 1440 80" preserveAspectRatio="none">
        <path d="M0 52 C240 22 420 20 640 42 S1020 62 1220 34 S1390 20 1440 26 V80 H0 Z" />
      </svg>

      <div className={styles.container}>
        <Reveal>
          <Ticket
            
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