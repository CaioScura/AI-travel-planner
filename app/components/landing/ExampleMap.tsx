import { exampleDays } from "@/app/lib/content";
import { MapBackground } from "@/app/components/map/MapBackground";
import styles from "./ExampleMap.module.scss";

// cartão com o mesmo mapa do fundo da landing (as paradas já são as do Dia 1)
export function ExampleMap() {
  return (
    <figure className={styles.map}>
      <MapBackground embedded />
      <figcaption className={styles.badge}>{exampleDays[0].label} no mapa</figcaption>
    </figure>
  );
}
