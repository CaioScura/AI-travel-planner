"use client";

import { useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { LoaderCircle, MapPin, Minus, Plus } from "lucide-react";
import { Button } from "@/app/components/ui/Button";
import { IconButton } from "@/app/components/ui/IconButton";
import { INTERESTS, MAX_DAYS, MAX_NOTES, MIN_DAYS, PACES } from "@/app/lib/trip/preferences";
import type { Interest, Pace, TripRequest } from "@/app/lib/trip/types";
import { PanelStep } from "./PanelStep";
import { usePlanner } from "./PlannerProvider";
import styles from "./TripPreferences.module.scss";


//passo 2 -> preferencias em relacao a viagem
export function TripPreferences({ onBack }: { onBack: () => void }) {
  const { destination, location, lastRequest, draft, generating, generateError, generateTrip } = usePlanner();

  // começa com as escolhas do último pedido (se houver) — voltar não perde nada
  const [days, setDays] = useState(draft?.days ?? lastRequest?.days ?? 3);
  const [interests, setInterests] = useState<Interest[]>(draft?.interests ?? lastRequest?.interests ?? []);
  const [pace, setPace] = useState<Pace>(draft?.pace ?? lastRequest?.pace ?? "balanced");
  const [notes, setNotes] = useState(lastRequest?.notes ?? "");

  if (!destination) return null;

  // marca/desmarca um interesse
  function toggleInterest(id: Interest) {
    setInterests((current) =>
      current.includes(id) ? current.filter((i) => i !== id) : [...current, id],
    );
  }

    function generate() {
    if (!destination) return;

    const request: TripRequest = {
      destination,
      origin: location.status === "found" ? location.coordinates : undefined,
      days,
      interests,
      pace,
      notes: notes.trim(),
    };
    generateTrip(request);
  }

  return (
    <PanelStep
      footer={
        <>
          {generateError && <p className={styles.error}>{generateError}</p>}

          <Button fullWidth size="lg" onClick={generate} disabled={generating}>
            {generating ? (
              <>
                <LoaderCircle className="spin" />
                Montando seu roteiro…
              </>
            ) : (
              `Traçar roteiro de ${days} ${days === 1 ? "dia" : "dias"}`
            )}
          </Button>

          <p className={styles.disclaimer}>Roteiro criado por IA. Confira os horários dos lugares antes de ir.</p>
        </>
      }
    >
      <h1 className={styles.title}>Como vai ser a viagem?</h1>

      {/* destino atual + atalho para trocar (no celular é o único lugar onde ele aparece) */}
      <p className={styles.place}>
        <MapPin />
        <span className={styles.placeName}>
          {destination.name}
          {destination.country && `, ${destination.country}`}
        </span>
        <button type="button" onClick={onBack} className={styles.change}>
          Trocar
        </button>
      </p>

      <Section label="Quantos dias">
        <div className={styles.stepper}>
          <IconButton icon={Minus} label="Menos um dia" tone="surface" size="md" onClick={() => setDays(days - 1)} disabled={days <= MIN_DAYS} />
          <span className={styles.days}>
            {days} {days === 1 ? "dia" : "dias"}
          </span>
          <IconButton icon={Plus} label="Mais um dia" tone="surface" size="md" onClick={() => setDays(days + 1)} disabled={days >= MAX_DAYS} />
        </div>
      </Section>

      <Section label="Curte" hint="Escolha quantos quiser">
        <div className={styles.chips}>
          {INTERESTS.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              type="button"
              onClick={() => toggleInterest(id)}
              aria-pressed={interests.includes(id)}
              className={styles.chip}
            >
              <Icon aria-hidden />
              {label}
            </button>
          ))}
        </div>
      </Section>

      <Section label="Ritmo">
        <PaceSelector value={pace} onChange={setPace} />
        <p className={styles.paceHint}>{PACES.find((p) => p.id === pace)?.hint}</p>
      </Section>

      <Section label="Algo especial?" hint="Opcional">
        <textarea
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          maxLength={MAX_NOTES}
          rows={2}
          placeholder="Ex.: ver o pôr do sol num miradouro"
          aria-label="Algo especial?"
          className={styles.notes}
        />
        <p className={styles.counter}>
          {notes.length}/{MAX_NOTES}
        </p>
      </Section>
    </PanelStep>
  );
}

/** Bloco com título */
function Section({ label, hint, children }: { label: string; hint?: string; children: ReactNode }) {
  return (
    <section className={styles.section}>
      <h2 className={styles.label}>
        {label}
        {hint && <span>{hint}</span>}
      </h2>
      {children}
    </section>
  );
}


//seleciona o ritmo da viagem
function PaceSelector({ value, onChange }: { value: Pace; onChange: (pace: Pace) => void }) {
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);

  function handleKeyDown(event: KeyboardEvent, index: number) {
    const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[event.key];
    if (!step) return;

    event.preventDefault();
    const next = (index + step + PACES.length) % PACES.length;
    onChange(PACES[next].id);
    buttons.current[next]?.focus();
  }

  return (
    <div role="radiogroup" aria-label="Ritmo" className={styles.pace}>
      {PACES.map((p, i) => (
        <button
          key={p.id}
          type="button"
          ref={(el) => {
            buttons.current[i] = el;
          }}
          role="radio"
          aria-checked={value === p.id}
          tabIndex={value === p.id ? 0 : -1}
          onClick={() => onChange(p.id)}
          onKeyDown={(e) => handleKeyDown(e, i)}
          className={styles.paceOption}
        >
          {p.label}
        </button>
      ))}
    </div>
  );
}
