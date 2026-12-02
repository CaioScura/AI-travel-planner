import { faq, steps  } from "@/app/lib/content";
import { Reveal } from "@/app/components/ui/Reveal";
import styles from "./Faq.module.scss";
import { ChevronDown } from "lucide-react";
import { CSSProperties } from "react";

export function Faq() {
  return (
    <section id="duvidas" aria-labelledby="duvidas-titulo" className={styles.section}>
      <div className={styles.container}>
        <Reveal>
          <header className={styles.header}>
            <h2 id="duvidas-titulo" className={styles.title}>
              Alguma dúvida no caminho?
            </h2>
            <p className={styles.lead}>O essencial para planejar com tranquilidade.</p>
          </header>
        </Reveal>

        <ul className={styles.list}>
          {faq.map((item, i) => {
            // cores das paradas do "Como funciona", repetindo: azul, amarelo, vermelho...
            const stop = steps[i % steps.length];

            return (
              <li
                key={item.question}
                className={styles.item}
                style={{ "--stop-color": stop.color } as CSSProperties}
              >
                {/* bolinha da parada: brota primeiro */}
                <Reveal delay={i * 90} effect="pop">
                  <span aria-hidden className={styles.dot} />
                </Reveal>

                {/* pergunta: sobe logo depois */}
                <Reveal delay={i * 90 + 60}>
                  {/* name="faq": o navegador deixa só um aberto por vez */}
                  <details name="faq" className={styles.details}>
                    <summary className={styles.question}>
                      {item.question}
                      <ChevronDown aria-hidden className={styles.chevron} />
                    </summary>
                    <p className={styles.answer}>{item.answer}</p>
                  </details>
                </Reveal>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
