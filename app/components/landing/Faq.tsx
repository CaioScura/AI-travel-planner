import { faq } from "@/app/lib/content";
import { Reveal } from "@/app/components/ui/Reveal";
import styles from "./Faq.module.scss";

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
          {faq.map((item, i) => (
            <li key={item.question}>
              <Reveal delay={i * 100}>
                <h3 className={styles.question}>{item.question}</h3>
                <p className={styles.answer}>{item.answer}</p>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
