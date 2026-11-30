import Link from "next/link";
import { TripTicket } from "./TripTicket";
import styles from "./Hero.module.scss";
import { MapBackground } from "../map/MapBackground";

export function Hero() {
  return (
    <section className={styles.hero}>
      <MapBackground />
      
      <div className={styles.content}>
        <h1 className={styles.title}>
          Diga o destino,
          <br />
          a gente traça o <span className={styles.accent}>caminho.</span>
        </h1>

        <TripTicket />

        <p className={styles.footnote}>
          Grátis, sem cadastro. Ainda sem destino? <Link href="/planejar">Me ajude a escolher</Link>
        </p>
      </div>
      
    </section>
  );
}
