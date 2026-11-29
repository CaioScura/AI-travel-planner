import type { ReactNode } from "react";
import { ChevronRight } from "lucide-react";
import { heroTrip } from "@/app/lib/content";
import { ButtonLink } from "@/app/components/ui/Button";
import styles from "./TripTicket.module.scss";

//rótulo pequeno em cima de cada campo (DE, PARA, QUANDO...)
function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className={styles.field}>
      <p className={styles.label}>{label}</p>
      <div className={styles.value}>{children}</div>
    </div>
  );
}

//card em formato de bilhete de viagem: origem → destino + botão
export function TripTicket() {
  const { from, to, when, who, likes } = heroTrip;

  return (
    <div className={styles.ticket}>
      {/* Parte principal: rota e detalhes */}
      <div className={styles.main}>
        <div className={styles.route}>
          <Field label="De">
            <p className={styles.city}>{from.city}</p>
            <p className={styles.hint}>{from.hint}</p>
          </Field>

          {/* seta pontilhada */}
          <div aria-hidden className={styles.arrow}>
            <span />
            <ChevronRight strokeWidth={2.5} />
          </div>

          <Field label="Para">
            <p className={styles.destination}>{to.city}</p>
            <p className={styles.hint}>{to.country}</p>
          </Field>
        </div>

        <div className={styles.details}>
          <Field label="Quando">{when}</Field>
          <Field label="Quem">{who}</Field>
          <div className={styles.wide}>
            <Field label="Curte">{likes}</Field>
          </div>
        </div>
      </div>

      {/* Canhoto do bilhete */}
      <div className={styles.stub}>
        <span aria-hidden className={styles.notch} data-side="top" />
        <span aria-hidden className={styles.notch} data-side="bottom" />

        <Field label="Roteiro">dia a dia, no mapa</Field>

        <ButtonLink href="/planejar" size="lg" fullWidth className={styles.cta}>
          Traçar roteiro
        </ButtonLink>
      </div>
    </div>
  );
}
