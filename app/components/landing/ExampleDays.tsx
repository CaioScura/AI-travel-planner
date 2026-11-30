import { exampleDays, exampleMore } from "@/app/lib/content";
import styles from "./ExampleDays.module.scss";

// posição da parada na rota: define a cor da bolinha (igual aos pinos do mapa)
function position(i: number, total: number) {
  if (i === 0) return "start";
  if (i === total - 1) return "end";
  return "middle";
}

// lista de dias em acordeão, só com HTML: <details> abre e fecha sozinho
export function ExampleDays() {
  return (
    <div className={styles.days}>
      {exampleDays.map((day, d) => (
        // name igual em todos = só um aberto por vez
        <details key={day.label} name="exemplo-dias" open={d === 0} className={styles.day}>
          <summary className={styles.summary}>
            <span>
              <strong>{day.label}</strong> · <span className={styles.area}>{day.area}</span>
            </span>
            <span className={styles.metaClosed}>{day.summary}</span>
            <span className={styles.metaOpen}>{day.details}</span>
          </summary>

          <ol className={styles.stops}>
            {day.stops.map((stop, i) => (
              <li key={stop.name} data-pos={position(i, day.stops.length)}>
                <span className={styles.time}>{stop.time}</span>
                <span aria-hidden className={styles.dot} />
                <span className={styles.name}>{stop.name}</span>
                <span className={styles.next} data-transit={stop.transit || undefined}>
                  {stop.next}
                </span>
              </li>
            ))}
          </ol>
        </details>
      ))}

      {/* os outros dias, só como resumo (não abre) */}
      <div className={styles.more}>
        <span>{exampleMore.label}</span>
        <span>{exampleMore.areas}</span>
      </div>
    </div>
  );
}