"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { LoaderCircle } from "lucide-react";
import { ButtonLink } from "@/app/components/ui/Button";
import { decodeTrip } from "@/app/lib/trip/share";
import { loadPlanner } from "@/app/lib/trip/storage";
import { BottomSheet } from "./BottomSheet";
import { PanelStep } from "./PanelStep";
import { TripView } from "./TripView";
import { usePlanner } from "./PlannerProvider";
import styles from "./SharedTripPanel.module.scss";

type Status = "loading" | "ready" | "invalid";

//painel da pagina, roteiro que vem do link
export function SharedTripPanel() {
  const { restored, openShared, closeShared, saveShared } = usePlanner();
  const router = useRouter();

  const [status, setStatus] = useState<Status>("loading");
  const [replaces, setReplaces] = useState<string>(); //titulo do roteiro se tiver

  useEffect(() => {
    // espera o provider ler o que está salvo
    if (!restored) return;

    let cancelled = false;
    const code = new URLSearchParams(window.location.hash.slice(1)).get("r") ?? "";

    decodeTrip(code).then((trip) => {
      if (cancelled) return;
      if (!trip) {
        setStatus("invalid");
        return;
      }
      setReplaces(loadPlanner()?.trip.title);
      openShared(trip);
      setStatus("ready");
    });

    //saiu da página, volta ao roteiro salvo
    return () => {
      cancelled = true;
      closeShared();
    };
  }, [restored, openShared, closeShared]);

  function handleSave() {
    saveShared();
    router.push("/planejar");
  }

  if (status === "ready") {
    return (
      <BottomSheet label="Roteiro compartilhado">
        <TripView mode="shared" onSave={handleSave} replaces={replaces} />
      </BottomSheet>
    );
  }

  return (
    <BottomSheet label="Roteiro compartilhado">
      <PanelStep
        footer={
          status === "invalid" && (
            <ButtonLink href="/planejar" fullWidth size="lg">
              Planejar minha viagem
            </ButtonLink>
          )
        }
      >
        {status === "loading" ? (
          <p className={styles.loading}>
            <LoaderCircle className="spin" />
            Abrindo roteiro…
          </p>
        ) : (
          <>
            <h1 className={styles.title}>Link inválido</h1>
            <p className={styles.text}>
              Esse link está incompleto ou foi alterado. Peça para enviarem de novo, ou monte o seu roteiro.
            </p>
          </>
        )}
      </PanelStep>
    </BottomSheet>
  );
}