"use client";

import { useState } from "react";
import { ArrowRight, LoaderCircle, LocateFixed, MapPin, MapPinOff, MousePointerClick } from "lucide-react";
import { DestinationSearch } from "./DestinationSearch";
import { TripPreferences } from "./TripPreferences";
import { TripView } from "./TripView";

import { GlassPanel } from "@/app/components/ui/GlassPanel";
import { Button } from "@/app/components/ui/Button";
import { usePlanner } from "./PlannerProvider";
import styles from "./PlannerPanel.module.scss";


//painel da tela de planejamento, que fica sobre o mapa, onde escolhe o destino  e o roteiro
export function PlannerPanel() {
  const { trip, destination, setTrip, restored } = usePlanner();

  // Em qual passo o usuário está (o roteiro tem prioridade: se existe, mostra ele)
  const [step, setStep] = useState<"destination" | "preferences">("destination");

  // enquanto le o roteiro salvo, não mostra nada
  if (!restored) return null;


  let content;
  if (trip) {
    content = <TripView onBack={() => setTrip(null)} />;
  } else if (step === "preferences" && destination) {
    content = <TripPreferences onBack={() => setStep("destination")} />;
  } else {
    content = <ChooseDestination onContinue={() => setStep("preferences")} />;
  }

  return (
    // preferências e roteiro são longos: data-scroll faz o painel rolar por dentro
    <GlassPanel variant="strong" className={styles.panel} data-scroll={Boolean(trip) || step === "preferences" || undefined}>
      {content}
    </GlassPanel>
  );
}


//estado inicial, escolher o destino de viagem
function ChooseDestination({ onContinue }: { onContinue: () => void }) {
  const { destination } = usePlanner();

  return (
    <div className={styles.step}>
      <h1 className={styles.title}>Para onde você vai?</h1>
      <p className={styles.lead}>Escolha o destino e a gente monta o roteiro.</p>

      <DestinationSearch />
      <DestinationStatus />
      <LocationStatus />

      <div className={styles.footer}>
        {/* com destino escolhido, segue para as preferências */}
        {destination && (
          <Button fullWidth className={styles.continue} onClick={onContinue}>
            Continuar
            <ArrowRight />
          </Button>
        )}
      </div>
    </div>
  );
}


//destino escolhido (ou a dica de clicar no mapa)
function DestinationStatus() {
  const { destination, setDestination } = usePlanner();

  if (!destination) {
    return (
      <p className={styles.hint}>
        <MousePointerClick />
        ou clique no mapa para escolher a cidade
      </p>
    );
  }

  return (
    <div className={styles.destination}>
      <span className={styles.destinationIcon}>
        <MapPin />
      </span>
      <div className={styles.destinationText}>
        <p>{destination.name}</p>
        {destination.country && <p>{destination.country}</p>}
      </div>
      <Button variant="link" onClick={() => setDestination(null)}>
        Trocar
      </Button>
    </div>
  );
}


//status da localizacao do usuario
function LocationStatus() {
  const { location, retryLocation } = usePlanner();

  if (location.status === "locating") {
    return (
      <p className={styles.location}>
        <LoaderCircle className="spin" />
        Buscando sua localização…
      </p>
    );
  }

  if (location.status === "found") {
    return (
      <p className={styles.location}>
        <LocateFixed />
        {location.approximate ? "Partindo da sua cidade (localização aproximada)" : "Partindo da sua localização"}
      </p>
    );
  }

  // "denied" ou "unavailable"
  const message =
    location.status === "denied"
      ? "Localização bloqueada — tudo bem, dá para escolher o destino mesmo assim."
      : location.reason === "system"
        ? "A localização do seu sistema está desligada (no Windows: Configurações › Privacidade › Localização)."
        : "Não conseguimos achar sua localização.";

  return (
    <div className={styles.location} data-tone="off">
      <MapPinOff />
      <p>
        {message}{" "}
        <button onClick={retryLocation} className={styles.inlineLink}>
          Tentar de novo
        </button>
      </p>
    </div>
  );
}
