"use client";

import { useRouter } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { ButtonLink } from "@/app/components/ui/Button";
import { Ticket, TicketField } from "./Ticket";
import styles from "./FinalTicket.module.scss";
import { Reveal } from "@/app/components/ui/Reveal";
import { useTearAndGo } from "./useTearAndGo";

//bilhete escuro com o botão amarelo
export function FinalTicket() {
    const router = useRouter();
    // ao clicar: rasga o canhoto e, quando ele some, vai para o planejador
    const { torn, tear } = useTearAndGo(() => router.push("/planejar"));
    

  return (
    <section aria-labelledby="cta-titulo" className={styles.section}>
      {/* topo ondulado: a "beira do mar", na mesma cor do fundo da seção */}
      <svg aria-hidden className={styles.wave} viewBox="0 0 1440 80" preserveAspectRatio="none">
        <path d="M0 52 C240 22 420 20 640 42 S1020 62 1220 34 S1390 20 1440 26 V80 H0 Z" />
      </svg>

      <div className={styles.container}>
        <Reveal>
          <Ticket
            torn={torn}
            stub={
              <>
                <TicketField label="Embarque agora">sem cadastro</TicketField>
                <ButtonLink href="/planejar" size="lg" fullWidth className={styles.button} onClick={tear}>
                  Traçar meu roteiro <ArrowRight />
                </ButtonLink>
              </>
            }
          >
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