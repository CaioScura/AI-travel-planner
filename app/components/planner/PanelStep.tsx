import type { ReactNode } from "react";
import styles from "./PanelStep.module.scss";

type PanelStepProps = {
  header?: ReactNode;
  children: ReactNode; //conteudo da etapa
  footer?: ReactNode; //gera o roteiro
};


export function PanelStep({ children, footer, header }: PanelStepProps) {
  return (
    <>
      {header && <div className={styles.header}>{header}</div>}

      <div className={styles.body} data-after-header={header ? true : undefined}>
        {children}
      </div>
      
      {footer && <div className={styles.footer}>{footer}</div>}
    </>
  );
}