import { exampleDays } from "@/app/lib/content";
import { MapBackground } from "@/app/components/map/MapBackground";
import styles from "./ExampleMap.module.scss";
import { Reveal } from "@/app/components/ui/Reveal";

// cartão com o mesmo mapa do fundo da landing (as paradas já são as do Dia 1)
export function ExampleMap() {
  return (
    <Reveal className={styles.reveal}>
      <figure className={styles.map}>
        
        <MapBackground playOnView />
        
        <figcaption className={styles.badge}>{exampleDays[0].label} no mapa</figcaption>
      </figure>
    </Reveal>
  );
}
