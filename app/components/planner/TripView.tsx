"use client";

import { useEffect, useRef, useState, type CSSProperties, type KeyboardEvent } from "react";
import { ArrowLeft, Check, Download, Footprints, LoaderCircle, MapPinOff, RefreshCw, SquarePen } from "lucide-react";
import { Button } from "@/app/components/ui/Button";
import { IconButton } from "@/app/components/ui/IconButton";
import { ShareButton } from "./ShareButton";
import { Notice } from "@/app/components/ui/Notice";
import { categories } from "@/app/lib/trip/categories";
import { GROUPS } from "@/app/lib/trip/preferences";
import { sampleTrip } from "@/app/lib/trip/sample-trip";
import { getCenter } from "@/app/lib/geo/bounds";
import type { RouteLeg, TripDay } from "@/app/lib/trip/types";
import { PanelStep } from "./PanelStep";
import { usePlanner } from "./PlannerProvider";
import { AddActivitySearch } from "./AddActivitySearch";
import styles from "./TripView.module.scss";
import { ActivityControls } from "./ActivityControls";
import { PRICES, formatDistance, formatDuration } from "@/app/lib/trip/format";


// tempo que o aviso "Salvo neste navegador" fica na tela
const SAVED_VISIBLE_MS = 3000;

//props da da funcao TripView
type TripViewProps =
  | { mode?: "own"; onBack: () => void; onClear: () => void }
  | { mode: "shared"; onSave: () => void; replaces?: string };


//ROTEIRO, abas de dia e lista de paradas
export function TripView(props: TripViewProps) {
  //roteiro compartilhado
  const shared = props.mode === "shared";

  const { trip, origin, selectedDay, setSelectedDay, lastRequest, generating, generateError, generateTrip, dayRoute, selectedStop, setSelectedStop } = usePlanner();
  
  const [editing, setEditing] = useState(false);//modo edição

  // aviso "Salvo neste navegador": fica alguns segundos e some
  const [showSaved, setShowSaved] = useState(true);
  useEffect(() => {
    const timer = setTimeout(() => setShowSaved(false), SAVED_VISIBLE_MS);
    return () => clearTimeout(timer);
  }, []);

  if (!trip) return null;

  const day = trip.days[selectedDay];
  const isSample = trip.id === sampleTrip.id;

  const route = origin ? `${origin.name} → ${trip.destination}` : trip.destination;
  const group = GROUPS.find((g) => g.id === lastRequest?.group)?.label;
  const summary = [route, `${trip.days.length} ${trip.days.length === 1 ? "dia" : "dias"}`, group]
    .filter(Boolean)
    .join(" · ");
  
  //soma dos trechos a pé do dia
  const walkKm = dayRoute.route?.legs.reduce((sum, leg) => sum + leg.distanceKm, 0);


  return (
    <PanelStep
      header={
        <>
          {/* voltar (escolher o destino) + título do roteiro */}
          <div className={styles.titleRow}>
            {props.mode !== "shared" && <IconButton icon={ArrowLeft} label="Voltar" onClick={props.onBack} />}
            <h1 className={styles.title}>{trip.title}</h1>
            <ShareButton trip={trip} className={styles.share} />
          </div>

          {/* resumo da viagem + editar (limpa o roteiro e volta às preferências) */}
          <div className={styles.summaryRow}>
            <p className={styles.summary}>{summary}</p>
            {props.mode !== "shared" && (
              <Button variant="outline" size="sm" onClick={props.onClear} aria-label="Editar preferências">
                Mudar preferências
              </Button>
            )}
          </div>

          {/* aparece por alguns segundos e some */}
          {showSaved && (
            <p className={styles.saved}>
              <Check />
              Salvo neste navegador
            </p>
          )}

          <DayTabs days={trip.days} selected={selectedDay} onSelect={setSelectedDay} />
        </>
      }

      footer={
        props.mode === "shared" ? (
          <>
            <Button fullWidth size="lg" onClick={props.onSave}>
              <Download />
              Salvar no meu navegador
            </Button>
            {props.replaces && (
              <p className={styles.replaces}>Substitui o roteiro “{props.replaces}” salvo aqui.</p>
            )}
          </>
        ) : (
          <>
            {generateError && <p className={styles.error}>{generateError}</p>}

            {lastRequest && !isSample && (
              <Button fullWidth size="lg" onClick={() => generateTrip(lastRequest)} disabled={generating}>
                {generating ? <LoaderCircle className="spin" /> : <RefreshCw />}
                {generating ? "Gerando outra versão…" : "Gerar outra versão"}
              </Button>
            )}
          </>
        )
      }
      >
      
      {shared && (
        <Notice className={styles.notice}>Roteiro compartilhado com você. Salve para editar ou gerar outras versões.</Notice>
      )}

      {/* {trip.notFound && (
        <Notice tone="warning" icon={MapPinOff} className={styles.notice}>
          Não achamos no mapa: {trip.notFound.join(", ")}.
        </Notice>
      )} */}
      

        <div className={styles.dayHeader}>
          <p>
          {day.activities.length} {day.activities.length === 1 ? "parada" : "paradas"}
          {walkKm !== undefined && <span> · {formatDistance(walkKm)} a pé</span>}
        </p>
          {!shared &&(
            <Button variant="outline" size="sm" onClick={() => setEditing(!editing)} aria-pressed={editing}>
            {editing ? <Check /> : <SquarePen />}
            {editing ? "Concluir" : "Editar"}
          </Button>
          )}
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


        {/* Paradas do dia: key={day.id} refaz a animação ao trocar de dia */}
        <ol key={day.id} className={styles.stops}>
          {day.activities.map((activity, i) => {
            const { color, ink, label } = categories[activity.category];
            const isLast = i === day.activities.length - 1;

            return (
              <li key={activity.id} className={styles.stop} style={{ animationDelay: `${i * 60}ms`, "--stop-color": color, "--stop-ink": ink } as CSSProperties}>
                <button
                  type="button"
                  className={styles.row}
                  aria-pressed={activity.id === selectedStop}
                  // clicou na selecionada: fecha; senão, seleciona
                  onClick={() => setSelectedStop(activity.id === selectedStop ? null : activity.id)}
                >
                  <span className={styles.number}>{i + 1}</span>

                  <span className={styles.content}>
                    <span className={styles.heading}>
                      <span className={styles.name}>{activity.name}</span>
                      <span className={styles.time}>{activity.time}</span>
                    </span>
                    
                    <span className={styles.meta}>
                      {[
                        label,
                        activity.durationMin && formatDuration(activity.durationMin),
                        activity.price && PRICES[activity.price].symbol,
                      ]
                      .filter(Boolean)
                      .join(" · ")}
                    </span>

                    {activity.note && <span className={styles.note}>{activity.note}</span>}
                  </span>
                </button>

                {/* fora do botão: botão dentro de botão é HTML inválido */}
                {editing && (
                  <div className={styles.controls}>
                    <ActivityControls id={activity.id} index={i} total={day.activities.length} />
                  </div>
                )}

                {!isLast && <LegInfo leg={dayRoute.route?.legs[i]} />}
              </li>
            );
          })}
        </ol>

        {/* busca perto do centro das paradas do dia */}
        {editing && <AddActivitySearch near={getCenter(day.activities.map((a) => a.coordinates))} />}

    </PanelStep>

    
  );
}



//aba dos dias do roteiro
function DayTabs({ days, selected, onSelect }: { days: TripDay[]; selected: number; onSelect: (i: number) => void }) {
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  function handleKeyDown(event: KeyboardEvent) {
    const last = days.length - 1;
    const next = { ArrowRight: selected + 1, ArrowLeft: selected - 1, Home: 0, End: last }[event.key];
    if (next === undefined) return;

    event.preventDefault();
    const index = (next + days.length) % days.length;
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
function LegInfo({ leg }: { leg?: RouteLeg }) {
  const tooFar = leg !== undefined && leg.durationMin > 40;

  return (
    <p className={styles.leg} data-far={tooFar || undefined}>
      <span aria-hidden className={styles.legLine} />
      {leg && (
        <>
          <Footprints aria-hidden />
          {formatDuration(leg.durationMin)} · {formatDistance(leg.distanceKm)}
          {tooFar && " · longe a pé, considere transporte"}
        </>
      )}
    </p>
  );
}

