import type { CSSProperties, ReactNode } from "react";
import Image from "next/image";
import { siteConfig, steps, exampleDays } from "@/app/lib/content";
import styles from "./HowItWorks.module.scss";
import { Reveal } from "@/app/components/ui/Reveal";

// ---------- prévias (mini telas no pé de cada card) ----------

// parada 1: um "bilhete" resumido
function TicketPreview() {
  return (
    <div className={styles.ticket}>
      <span className={styles.ticketLabel}>Para</span>
      <strong>Barcelona</strong>
      <span className={styles.ticketMeta}>5 dias · casal</span>
    </div>
  );
}

// parada 2: as primeiras paradas do Dia 2 do exemplo
function PlanPreview() {
  const stops = exampleDays[0].stops.slice(0, 3);
  
  return (
    <ol className={styles.plan}>
      {stops.map((stop) => (
        <li key={stop.name}>
          <span className={styles.time}>{stop.time}</span>
          {stop.name}
        </li>
      ))}
    </ol>
  );
}

// parada 3: um pedido e a resposta, estilo conversa
function ChatPreview() {
  return (
    <div className={styles.chat}>
      <p className={styles.ask}>Deixa o dia mais leve</p>
      <p className={styles.answer}>Tirei 1 parada e o almoço foi para 14:00.</p>
    </div>
  );
}

// uma prévia para cada parada, na mesma ordem do array steps
const previews: ReactNode[] = [<TicketPreview key="1" />, <PlanPreview key="2" />, <ChatPreview key="3" />];

// ---------- seção ----------
export function HowItWorks() {
  const last = steps.length - 1;

  return (
    <ol className={styles.list}>
      {steps.map((step, i) => (
        <li
          key={step.title}
          className={styles.step}
          style={{ "--stop-color": step.color, "--stop-on-color": step.onColor } as CSSProperties}
        >
          {/* trilho: linha pontilhada da cor da parada, com a bolinha no meio */}
          <div aria-hidden className={styles.track}>
            {i === 0 && <span className={styles.start} />}
            
            <Reveal delay={i * 150} effect="pop">
              <span className={styles.stop}>{i + 1}</span>
            </Reveal>  


            {i === last && (
              <Image
                src={siteConfig.logo}
                alt=""
                width={26}
                height={32}
                className={styles.end}
                style={{ "--delay": `${i * 150}ms` } as CSSProperties}
              />
            )}
          </div>

        <Reveal delay={i * 120} className={styles.reveal}>
          <div className={styles.card}>
            <h3 className={styles.title}>{step.title}</h3>
            <p className={styles.text}>{step.text}</p>
            <div aria-hidden className={styles.preview}>{previews[i]}</div>
          </div>
        </Reveal>
          
        </li>
      ))}
    </ol>
  );
}