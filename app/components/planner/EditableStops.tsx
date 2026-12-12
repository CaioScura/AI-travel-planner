"use client";

import { useEffect, useRef, useState, type CSSProperties, type KeyboardEvent, type PointerEvent } from "react";
import { GripVertical, Trash } from "lucide-react";
import { IconButton } from "@/app/components/ui/IconButton";
import { categories } from "@/app/lib/trip/categories";
import { PRICES, formatDuration } from "@/app/lib/trip/format";
import type { Activity } from "@/app/lib/trip/types";
import { usePlanner } from "./PlannerProvider";
import styles from "./EditableStops.module.scss";


//tipos de arrastos, onde saiu, onde vai, quanto antou, quanto de espaço o outro vai andar
type Drag = { from: number; over: number; dy: number; step: number };


//paradas no modo edição: cartões que se arrastam pela alça (mouse, toque ou setas do teclado)
export function EditableStops({ activities }: { activities: Activity[] }) {
  const { reorderActivity, removeActivity } = usePlanner();

  const listRef = useRef<HTMLOListElement>(null);
  const handles = useRef(new Map<string, HTMLButtonElement>());

  // medidas tiradas no início do arrasto (não mudam enquanto arrasta)
  const start = useRef<{ y: number; rects: DOMRect[] } | null>(null);
  const [drag, setDrag] = useState<Drag | null>(null);

  // depois de mover pelo teclado, o foco continua na alça da mesma parada
  const focusAfterMove = useRef<string | null>(null);
  useEffect(() => {
    if (!focusAfterMove.current) return;
    handles.current.get(focusAfterMove.current)?.focus();
    focusAfterMove.current = null;
  });


  function handlePointerDown(event: PointerEvent<HTMLButtonElement>, index: number) {
    if (event.button !== 0 || !listRef.current) return;
    event.currentTarget.setPointerCapture(event.pointerId);

    const rects = Array.from(listRef.current.children, (el) => el.getBoundingClientRect());
    const gap = rects.length > 1 ? rects[1].top - rects[0].bottom : 0;
    start.current = { y: event.clientY, rects };
    setDrag({ from: index, over: index, dy: 0, step: rects[index].height + gap });
  }

  function handlePointerMove(event: PointerEvent<HTMLButtonElement>) {
    if (!drag || !start.current) return;
    const { y, rects } = start.current;
    const dy = event.clientY - y;

    // nova posição = quantos outros cartões têm o meio acima do meio do cartão arrastado
    const center = rects[drag.from].top + rects[drag.from].height / 2 + dy;
    const over = rects.filter((r, i) => i !== drag.from && r.top + r.height / 2 < center).length;

    setDrag({ ...drag, over, dy });
  }

  function handlePointerUp() {
    if (drag && drag.over !== drag.from) reorderActivity(drag.from, drag.over);
    setDrag(null);
    start.current = null;
  }

  function handleKeyDown(event: KeyboardEvent, index: number, id: string) {
    const to = { ArrowUp: index - 1, ArrowDown: index + 1 }[event.key];
    if (to === undefined || to < 0 || to >= activities.length) return;
    event.preventDefault();
    focusAfterMove.current = id;
    reorderActivity(index, to);
  }

  // quanto cada cartão se desloca durante o arrasto
  function offsetOf(i: number) {
    if (!drag) return 0;
    if (i === drag.from) return drag.dy;
    const { step } = drag;
    if (drag.from < i && i <= drag.over) return -step;
    if (drag.over <= i && i < drag.from) return step; 
    return 0;
  }

  return (
    <ol ref={listRef} className={styles.list} data-dragging={drag ? true : undefined}>
      {activities.map((activity, i) => {
        const { color, ink, label } = categories[activity.category];
        const meta = [
          activity.time,
          activity.durationMin && formatDuration(activity.durationMin),
          activity.price && PRICES[activity.price].label,
        ]
          .filter(Boolean)
          .join(" · ");

        return (
          <li
            key={activity.id}
            className={styles.card}
            data-active={drag?.from === i || undefined}
            style={
              {
                "--stop-color": color,
                "--stop-ink": ink,
                transform: drag ? `translateY(${offsetOf(i)}px)` : undefined,
              } as CSSProperties
            }
          >
            {/* alça: arrastar com mouse/dedo, ou focar e usar ↑ ↓ */}
            <button
              type="button"
              ref={(el) => {
                if (el) handles.current.set(activity.id, el);
                else handles.current.delete(activity.id);
              }}
              className={styles.handle}
              aria-label={`Mover ${activity.name} (setas para cima e para baixo)`}
              title="Arraste para mudar a ordem"
              onPointerDown={(e) => handlePointerDown(e, i)}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerCancel={handlePointerUp}
              onKeyDown={(e) => handleKeyDown(e, i, activity.id)}
            >
              <GripVertical aria-hidden />
            </button>

            <span className={styles.number}>{i + 1}</span>

            <span className={styles.content}>
              <span className={styles.name}>{activity.name}</span>
              <span className={styles.meta} title={label}>
                {meta}
              </span>
            </span>

            {/* o dia precisa de pelo menos 1 parada */}
            {activities.length > 1 && (
              <IconButton
                icon={Trash}
                label={`Remover ${activity.name}`}
                tone="danger"
                className={styles.remove}
                onClick={() => removeActivity(activity.id)}
              />
            )}
          </li>
        );
      })}
    </ol>
  );
}
