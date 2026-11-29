import { steps } from "@/app/lib/content";
import { Panel } from "@/app/components/ui/Panel";
import styles from "./HowItWorksPanel.module.scss";

export function HowItWorksPanel() {
  return (
    <Panel id="como-funciona" title="Como funciona" subtitle="Do pedido ao roteiro em segundos">
      <ol>
        {steps.map(({ title, text, icon: Icon }, i) => (
          <li key={title} className={styles.step}>
            {i < steps.length - 1 && <span className={styles.line} />}
            <span className={styles.icon}>
              <Icon />
            </span>
            <div className={styles.text}>
              <h3>{title}</h3>
              <p>{text}</p>
            </div>
          </li>
        ))}
      </ol>
    </Panel>
  );
}
