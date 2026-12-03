import type { ReactNode } from "react";
import styles from "./PanelStep.module.scss";

type PanelStepProps = {
  children: ReactNode; //conteudo da etapa
  footer?: ReactNode; //ação principal(gerar o roteiro)
};


export function PanelStep({ children, footer }: PanelStepProps) {
  return (
    <>
      <div className={styles.body}>{children}</div>
      {footer && <div className={styles.footer}>{footer}</div>}
    </>
  );
}