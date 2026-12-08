"use client";

import { ArrowRight, LoaderCircle, LocateFixed, MapPinOff } from "lucide-react";
import { DestinationSearch } from "./DestinationSearch";
import { TripPreferences } from "./TripPreferences";
import { TripView } from "./TripView";

import { Button } from "@/app/components/ui/Button";
import { BottomSheet } from "./BottomSheet";
import { usePlanner } from "./PlannerProvider";
import styles from "./PlannerPanel.module.scss";
import { PanelStep } from "./PanelStep";
import { Generating } from "./Generating";


//painel da tela de planejamento, que fica sobre o mapa, onde escolhe o destino  e o roteiro
export function PlannerPanel() {
  const { trip, setTrip, clearTrip, restored, step, setStep } = usePlanner();

  // enquanto lê o roteiro salvo, não mostra nada
  if (!restored) return null;

  let content;
  if (step === "trip") {
    //gerando o roteiro
    // "Alterar" volta para o início (destino), mesmo vindo do form do hero
    const backToStart = () => {
      setStep("destination");
      setTrip(null);
    };
    content = trip ? (
      <TripView key="trip" onBack={backToStart} onClear={clearTrip} />
    ) : (
      <Generating key="generating" />
    );
  } else if (step === "preferences") {
    content = <TripPreferences key="preferences" onBack={() => setStep("destination")} />;
  } else {
    content = <ChooseDestination key="destination" onContinue={() => setStep("preferences")} />;
  }

  return (
    <BottomSheet label="Planejamento da viagem">
      {content}
      </BottomSheet>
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
     
      <DestinationSearch />
      <OriginStatus />
    </PanelStep>
  );
}


//origem da localização do usuario caso tenha permissao, senao mostra "Sua localização"
function OriginStatus() {
  const { location, origin, retryLocation } = usePlanner();

  const locating = location.status === "locating";
  const found = location.status === "found";

  return (
    <div className={styles.origin} data-found={found || undefined}>
      {/* bolinha "você está aqui": azul com anel quando encontrou, cinza quando não */}
      <span aria-hidden className={styles.originDot} />

      <p className={styles.originText}>
        {/* <span className={styles.originLabel}>De</span> */}
        {locating ? (
          <span className={styles.originMuted}>Buscando sua localização…</span>
        ) : origin ? (
          <>
            <span className={styles.originName}>{origin.name}</span>
            <span className={styles.originMuted}> · sua localização</span>
          </>
        ) : (
          <span className={styles.originName}>Sua localização</span>
        )}
      </p>

      {/* sem localização: um jeito de tentar de novo (bloqueou e depois liberou, por exemplo) */}
      {(location.status === "denied" || location.status === "unavailable") && (
        <button type="button" onClick={retryLocation} className={styles.inlineLink}>
          Ativar
        </button>
      )}
    </div>
  );
}
