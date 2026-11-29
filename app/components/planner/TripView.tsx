"use client";

import { useRef, useState, type CSSProperties, type KeyboardEvent } from "react";
import { ArrowLeft, Check, Footprints, LoaderCircle, MapPinOff, Pencil, RefreshCw } from "lucide-react";
import { Button } from "@/app/components/ui/Button";
import { Notice } from "@/app/components/ui/Notice";
import { categories } from "@/app/lib/trip/categories";
import { sampleTrip } from "@/app/lib/trip/sample-trip";
import { getCenter } from "@/app/lib/geo/bounds";
import type { RouteLeg, TripDay } from "@/app/lib/trip/types";
import { usePlanner } from "./PlannerProvider";

import { ActivityControls } from "./ActivityControls";
import { AddActivitySearch } from "./AddActivitySearch";
import styles from "./TripView.module.scss";


//ROTEIRO, abas de dia e lista de paradas
export function TripView({ onBack }: { onBack: () => void }) {
  const { trip, selectedDay, setSelectedDay, lastRequest, generating, generateError, generateTrip, dayRoute } = usePlanner();
    const [editing, setEditing] = useState(false); //modo edição

  if (!trip) return null;

  const day = trip.days[selectedDay];
  const isSample = trip.id === sampleTrip.id;

  return (
    <div className={styles.view}>
      <Button variant="link" onClick={onBack} className={styles.back}>
        <ArrowLeft />
        Voltar
      </Button>

      <h1 className={styles.title}>{trip.title}</h1>
      <p className={styles.subtitle}>
        {trip.destination} · {trip.days.length} dias
      </p>

      <p className={styles.saved}>
        <Check />
        Salvo neste navegador
      </p>

      {/* roteiro de exemplo */}
      {isSample && (
        <Notice className={styles.notice}>Roteiro de exemplo. Escolha um destino para a IA montar o seu.</Notice>
      )}

      {/* lugares que a IA sugeriu mas não achamos no mapa */}
      {trip.notFound && (
        <Notice tone="warning" icon={MapPinOff} className={styles.notice}>
          Não achamos no mapa: {trip.notFound.join(", ")}.
        </Notice>
      )}

      {/* gerar outra versão com as mesmas escolhas */}
      {lastRequest && !isSample && (
        <Button variant="link" onClick={() => generateTrip(lastRequest)} disabled={generating} className={styles.regenerate}>
          {generating ? <LoaderCircle className="spin" /> : <RefreshCw />}
          {generating ? "Gerando outra versão…" : "Gerar de novo"}
        </Button>
      )}
      {generateError && <p className={styles.error}>{generateError}</p>}

      {/* Abas de dia (rolam na horizontal quando há muitos dias) */}
      <DayTabs days={trip.days} selected={selectedDay} onSelect={setSelectedDay} />

      <div className={styles.dayHeader}>
        <p>
          {day.title} <span>· {day.activities.length} paradas</span>
        </p>
        <Button variant="link" onClick={() => setEditing(!editing)} aria-pressed={editing} className={styles.edit}>
          {editing ? <Check /> : <Pencil className={styles.pencil} />}
          {editing ? "Concluir" : "Editar"}
        </Button>
      </div>

      {/* situação do cálculo dos caminhos a pé */}
      {dayRoute.loading && (
        <p className={styles.routeStatus}>
          <LoaderCircle className="spin" />
          Calculando os caminhos a pé…
        </p>
      )}
      {dayRoute.failed && (
        <p className={styles.routeStatus}>Não deu para calcular os caminhos agora — o mapa mostra linhas retas.</p>
      )}

      {/* Paradas do dia — key={day.id} refaz a animação ao trocar de dia */}
      <ol key={day.id} className={styles.stops}>
        {day.activities.map((activity, i) => {
          const { color, icon: Icon, label } = categories[activity.category];
          const isLast = i === day.activities.length - 1;

          return (
            <li key={activity.id} className={styles.stop} style={{ animationDelay: `${i * 60}ms` }}>
              {/* linha pontilhada até a próxima parada */}
              {!isLast && <span className={styles.line} />}

              {/* ícone na cor da categoria — igual ao pin do mapa */}
              <span className={styles.badge} style={{ "--category-color": color } as CSSProperties} title={label}>
                <Icon />
                <span className={styles.number}>{i + 1}</span>
              </span>

              <div className={styles.content}>
                <div className={styles.heading}>
                  <p>{activity.name}</p>
                  <span>{activity.time}</span>
                </div>
                {activity.note && <p className={styles.note}>{activity.note}</p>}

                {/* trecho até a PRÓXIMA parada: legs[i] liga a parada i à i+1 */}
                {!isLast && dayRoute.route?.legs[i] && <LegInfo leg={dayRoute.route.legs[i]} />}

                {editing && <ActivityControls id={activity.id} index={i} total={day.activities.length} />}
              </div>
            </li>
          );
        })}
      </ol>

      {/* busca perto do centro das paradas do dia */}
      {editing && <AddActivitySearch near={getCenter(day.activities.map((a) => a.coordinates))} />}

      <p className={styles.credits}>Caminhos a pé: Valhalla (FOSSGIS) · dados © OpenStreetMap</p>
    </div>
  );
}


/**
 * Abas dos dias com navegação pelo teclado (mesma técnica do ritmo):
 * só a aba aberta entra no Tab; ← → trocam o dia; Home/End vão para o primeiro/último.
 */
function DayTabs({ days, selected, onSelect }: { days: TripDay[]; selected: number; onSelect: (i: number) => void }) {
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  function handleKeyDown(event: KeyboardEvent) {
    const last = days.length - 1;
    const next = { ArrowRight: selected + 1, ArrowLeft: selected - 1, Home: 0, End: last }[event.key];
    if (next === undefined) return;

    event.preventDefault();
    const index = (next + days.length) % days.length; // dá a volta nas pontas
    onSelect(index);
    tabs.current[index]?.focus();
  }

  return (
    <div role="tablist" aria-label="Dias do roteiro" className={styles.tabs} onKeyDown={handleKeyDown}>
      {days.map((d, i) => (
        <button
          key={d.id}
          ref={(el) => {
            tabs.current[i] = el;
          }}
          role="tab"
          aria-selected={i === selected}
          tabIndex={i === selected ? 0 : -1}
          onClick={() => onSelect(i)}
          className={styles.tab}
        >
          {d.label}
        </button>
      ))}
    </div>
  );
}


//trecho a pé até a próxima parada
function LegInfo({ leg }: { leg: RouteLeg }) {
  const tooFar = leg.durationMin > 40;

  return (
    <p className={styles.leg} data-far={tooFar || undefined}>
      <Footprints />
      {formatDuration(leg.durationMin)} · {formatDistance(leg.distanceKm)}
      {tooFar && <span>· longe para ir a pé, considere transporte</span>}
    </p>
  );
}



function formatDuration(minutes: number) {
  if (minutes < 60) return `${minutes} min`;
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return m === 0 ? `${h} h` : `${h} h ${m} min`;
}


function formatDistance(km: number) {
  if (km < 1) return `${Math.round(km * 1000)} m`;
  return `${km.toLocaleString("pt-BR", { maximumFractionDigits: 1 })} km`;
}
