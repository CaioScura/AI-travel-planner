import type { ReactNode } from "react";
import styles from "./PanelStep.module.scss";

type PanelStepProps = {
  header?: ReactNode;
  children: ReactNode; //conteudo da etapa
  footer?: ReactNode; //gera o roteiro
  editing?: boolean; //modo edição: corpo com borda tracejada azul
};


export function PanelStep({ children, footer, header, editing }: PanelStepProps) {
  return (
    <>
      {header && <div className={styles.header}>{header}</div>}

      <div
        className={styles.body}
        data-after-header={header ? true : undefined}
        data-editing={editing || undefined}
      >
        {children}
      </div>
      
      {footer && <div className={styles.footer}>{footer}</div>}
    </>
  );
}