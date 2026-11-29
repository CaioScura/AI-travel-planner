import { LoaderCircle, MapPinOff, X } from "lucide-react";
import { Button } from "@/app/components/ui/Button";
import { IconButton } from "@/app/components/ui/IconButton";
import type { Place } from "@/app/lib/trip/types";
import type { Candidate } from "./useDestinationPicker";
import styles from "./DestinationCard.module.scss";


type DestinationCardProps = {
  candidate: Candidate;
  onConfirm: (place: Place) => void;
  onClose: () => void;
};


/** Card de vidro que aparece sobre o ponto clicado no mapa */
export function DestinationCard({ candidate, onConfirm, onClose }: DestinationCardProps) {
  return (
    <div className={styles.card}>
      <IconButton icon={X} label="Fechar" onClick={onClose} className={styles.close} />

      {candidate.status === "loading" && (
        <p className={styles.status}>
          <LoaderCircle className="spin" />
          Identificando o lugar…
        </p>
      )}

      {candidate.status === "found" && (
        <>
          <p className={styles.eyebrow}>Destino</p>
          <h3 className={styles.name}>{candidate.place.name}</h3>
          {candidate.place.country && <p className={styles.country}>{candidate.place.country}</p>}

          <Button fullWidth className={styles.confirm} onClick={() => onConfirm(candidate.place)}>
            Definir como destino
          </Button>
        </>
      )}

      {(candidate.status === "empty" || candidate.status === "error") && (
        <p className={styles.status} data-tone="empty">
          <MapPinOff />
          {candidate.status === "empty"
            ? "Nenhuma cidade por aqui. Tente clicar mais perto de uma."
            : "Não conseguimos identificar o lugar agora. Tente de novo."}
        </p>
      )}
    </div>
  );
}
