import styles from "./UserLocationDot.module.scss";

//bolinha azul mostrando a localização do usuario
export function UserLocationDot() {
  return (
    <div className={styles.dot} title="Você está aqui">
      <span className={styles.pulse} />
      <span className={styles.center} />
    </div>
  );
}
