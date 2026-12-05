import type { CSSProperties } from "react";
import { categories } from "@/app/lib/trip/categories";
import type { Category } from "@/app/lib/trip/types";
import styles from "./MapPin.module.scss";

type MapPinProps = {
  category: Category;
  index: number;
  delay?: number;
  selected?: boolean;
};


//pin com a cor e o icone da categoria
//pin é um svg com a ponta no ponto exato do mapa, o icone da categoria e o numero da parada
export function MapPin({ category, index, delay = 0, selected }: MapPinProps) {
    const { color, ink, icon: Icon, label } = categories[category];

  return (
    <div
      className={styles.pin}
      data-selected={selected || undefined}
      // a cor da categoria vira uma variável CSS: o SCSS pinta a gota e o número com ela
      style={{ "--pin-color": color, "--pin-ink": ink, animationDelay: `${delay}ms` } as CSSProperties}
      title={`${index}. ${label}`}
    >
      <svg viewBox="0 0 34 44" className={styles.drop} aria-hidden>
        <path d="M17 1C8.2 1 1 8 1 16.7 1 28.5 17 43 17 43s16-14.5 16-26.3C33 8 25.8 1 17 1Z" stroke="#fff" strokeWidth="2" />
      </svg>

      <Icon className={styles.icon} strokeWidth={2.5} />

      {/* número da parada */}
      <span className={styles.number}>{index}</span>
    </div>
  );
}
