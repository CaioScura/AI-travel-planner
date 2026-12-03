"use client";

import { useState } from "react";
import { ArrowRight, LoaderCircle, LocateFixed, MapPin, MapPinOff, MousePointerClick } from "lucide-react";
import { DestinationSearch } from "./DestinationSearch";
import { TripPreferences } from "./TripPreferences";
import { TripView } from "./TripView";

import { Button } from "@/app/components/ui/Button";
import { usePlanner } from "./PlannerProvider";
import styles from "./PlannerPanel.module.scss";
import { PanelStep } from "./PanelStep";


//painel da tela de planejamento, que fica sobre o mapa, onde escolhe o destino  e o roteiro
export function PlannerPanel() {
  const { setTrip, restored, step, setStep } = usePlanner();

  // enquanto lê o roteiro salvo, não mostra nada
  if (!restored) return null;

  let content;
  if (step === "trip") {
    content = (
      <PanelStep key="trip">
        <TripView onBack={() => setTrip(null)} />
      </PanelStep>
    );
  } else if (step === "preferences") {
    content = (
      <PanelStep key="preferences">
        <TripPreferences onBack={() => setStep("destination")} />
      </PanelStep>
    );
  } else {
    content = <ChooseDestination key="destination" onContinue={() => setStep("preferences")} />;
  }

  return (
    <section aria-label="Planejamento da viagem" className={styles.panel}>
      {content}
    </section>
  );
}


//estado inicial, escolher o destino de viagem
function ChooseDestination({ onContinue }: { onContinue: () => void }) {
  const { destination } = usePlanner();

  return (
    <PanelStep
      footer={
        // sempre visível: sem destino, fica desabilitado e diz o que falta
        <Button fullWidth size="lg" disabled={!destination} onClick={onContinue}>
          {destination ? `Continuar com ${destination.name}` : "Escolha um destino"}
          {destination && <ArrowRight />}
        </Button>
      }
    >
      <h1 className={styles.title}>Para onde você vai?</h1>
      <p className={styles.lead}>Escolha o destino e a gente monta o roteiro.</p>

      <DestinationSearch />
      <DestinationStatus />
      <LocationStatus />
    </PanelStep>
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
