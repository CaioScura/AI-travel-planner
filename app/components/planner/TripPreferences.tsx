"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import { ArrowLeft, LoaderCircle, MapPin, Minus, Plus, WandSparkles } from "lucide-react";
import { Button } from "@/app/components/ui/Button";
import { IconButton } from "@/app/components/ui/IconButton";
import { INTERESTS, MAX_DAYS, MAX_NOTES, MIN_DAYS, PACES } from "@/app/lib/trip/preferences";
import type { Interest, Pace, TripRequest } from "@/app/lib/trip/types";
import { usePlanner } from "./PlannerProvider";
import styles from "./TripPreferences.module.scss";

/** Passo 2: "Como vai ser a viagem?" */
export function TripPreferences({ onBack }: { onBack: () => void }) {
  const { destination, location, lastRequest, generating, generateError, generateTrip } = usePlanner();

  // começa com as escolhas do último pedido (se houver) — voltar não perde nada
  const [days, setDays] = useState(lastRequest?.days ?? 3);
  const [interests, setInterests] = useState<Interest[]>(lastRequest?.interests ?? []);
  const [pace, setPace] = useState<Pace>(lastRequest?.pace ?? "balanced");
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
    <div className={styles.step}>
      <Button variant="link" onClick={onBack} className={styles.back}>
        <ArrowLeft />
        Trocar destino
      </Button>

      <h1 className={styles.title}>Como vai ser a viagem?</h1>
      <p className={styles.place}>
        <MapPin />
        {destination.name}
        {destination.country && `, ${destination.country}`}
      </p>

      {/* Dias */}
      <Section title="Quantos dias?">
        <div className={styles.stepper}>
          <IconButton icon={Minus} label="Menos um dia" tone="surface" size="md" onClick={() => setDays(days - 1)} disabled={days <= MIN_DAYS} />
          <span className={styles.days}>
            {days} {days === 1 ? "dia" : "dias"}
          </span>
          <IconButton icon={Plus} label="Mais um dia" tone="surface" size="md" onClick={() => setDays(days + 1)} disabled={days >= MAX_DAYS} />
        </div>
      </Section>

      {/* Interesses */}
      <Section title="Do que você gosta?" hint="Escolha quantos quiser">
        <div className={styles.chips}>
          {INTERESTS.map(({ id, label, icon: Icon }) => (
            <button key={id} onClick={() => toggleInterest(id)} aria-pressed={interests.includes(id)} className={styles.chip}>
              <Icon />
              {label}
            </button>
          ))}
        </div>
      </Section>

      {/* Ritmo — segmented control estilo iOS */}
      <Section title="Ritmo">
        <PaceSelector value={pace} onChange={setPace} />
        <p className={styles.paceHint}>{PACES.find((p) => p.id === pace)?.hint}</p>
      </Section>

      {/* Texto livre */}
      <Section title="Conte o que você quer fazer" hint="Opcional">
        <textarea
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          maxLength={MAX_NOTES}
          rows={3}
          placeholder="Ex.: quero ver o pôr do sol num templo e comer em lugares frequentados por locais"
          className={styles.notes}
        />
        <p className={styles.counter}>
          {notes.length}/{MAX_NOTES}
        </p>
      </Section>

      {generateError && <p className={styles.error}>{generateError}</p>}
      <p className={styles.disclaimer}>
        O roteiro é criado por IA (Google Gemini) a partir das suas escolhas. Confira horários e
        funcionamento antes de ir.
      </p>

      <Button fullWidth className={styles.generate} onClick={generate} disabled={generating}>
        {generating ? (
          <>
            <LoaderCircle className="spin" />
            Montando seu roteiro…
          </>
        ) : (
          <>
            <WandSparkles />
            Gerar roteiro
          </>
        )}
      </Button>
    </div>
  );
}

/** Bloco com título (e dica opcional) */
function Section({ title, hint, children }: { title: string; hint?: string; children: React.ReactNode }) {
  return (
    <section className={styles.section}>
      <h2 className={styles.sectionTitle}>
        {title}
        {hint && <span>{hint}</span>}
      </h2>
      {children}
    </section>
  );
}

/**
 * Seletor de ritmo com navegação pelo teclado ("roving tabindex"):
 * só a opção marcada entra no Tab; as setas trocam a opção e movem o foco.
 */
function PaceSelector({ value, onChange }: { value: Pace; onChange: (pace: Pace) => void }) {
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);

  function handleKeyDown(event: KeyboardEvent, index: number) {
    const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[event.key];
    if (!step) return;

    event.preventDefault(); // as setas não rolam a página
    const next = (index + step + PACES.length) % PACES.length; // dá a volta nas pontas
    onChange(PACES[next].id);
    buttons.current[next]?.focus();
  }

  return (
    <div role="radiogroup" aria-label="Ritmo" className={styles.pace}>
      {PACES.map((p, i) => (
        <button
          key={p.id}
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
