"use client";

import { useRef, useState, type CSSProperties, type KeyboardEvent } from "react";
import { exampleDays, exampleTrip, steps } from "@/app/lib/content";
import styles from "./ExampleDays.module.scss";

// roteiro de exemplo: cidade, abas dos dias e as paradas do dia escolhido
export function ExampleDays() {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const day = exampleDays[active];

  // teclado: só a aba aberta entra no Tab; ← → trocam o dia; Home/End vão para o primeiro/último
  function handleKeyDown(event: KeyboardEvent) {
    const last = exampleDays.length - 1;
    const next = { ArrowRight: active + 1, ArrowLeft: active - 1, Home: 0, End: last }[event.key];
    if (next === undefined) return;

    event.preventDefault();
    const index = (next + exampleDays.length) % exampleDays.length; // dá a volta nas pontas
    setActive(index);
    tabs.current[index]?.focus();
  }

  return (
    <div>
      {/* <h3 className={styles.city}>{exampleTrip.city}</h3> */}
      <p className={styles.meta}>{exampleTrip.meta}</p>

      <div role="tablist" aria-label="Dias do roteiro" className={styles.tabs} onKeyDown={handleKeyDown}>
        {exampleDays.map((d, i) => (
          <button
            key={d.label}
            ref={(el) => {
              tabs.current[i] = el;
            }}
            id={`exemplo-aba-${i}`}
            role="tab"
            aria-selected={i === active}
            aria-controls="exemplo-dia"
            tabIndex={i === active ? 0 : -1}
            onClick={() => setActive(i)}
            className={styles.tab}
          >
            {d.label}
          </button>
        ))}
      </div>

      {/* key={active}: ao trocar de dia, as paradas entram de novo com a animação */}
      <ol key={active} id="exemplo-dia" role="tabpanel" aria-labelledby={`exemplo-aba-${active}`} className={styles.stops}>
        {day.stops.map((stop, i) => (
          <li
            key={stop.name}
            className={styles.stop}
            // cor da bolinha: a mesma das paradas do "Como funciona" (azul, amarelo, vermelho)
            style={
              {
                "--stop-color": steps[i % steps.length].color,
                "--stop-on-color": steps[i % steps.length].onColor,
                animationDelay: `${i * 60}ms`,
              } as CSSProperties
            }
          >
            <span className={styles.time}>{stop.time}</span>
            <span aria-hidden className={styles.number}>{i + 1}</span>
            <div>
              <p className={styles.name}>{stop.name}</p>
              <p className={styles.note}>{stop.note}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
