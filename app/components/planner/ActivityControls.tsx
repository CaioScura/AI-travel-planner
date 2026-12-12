"use client";

import { ChevronDown, ChevronUp, Trash2 } from "lucide-react";
import { IconButton } from "@/app/components/ui/IconButton";
import { usePlanner } from "./PlannerProvider";
import styles from "./ActivityControls.module.scss";

type ActivityControlsProps = {
  id: string;
  index: number;
  total: number;
};

//botões de subir, descer e remover uma parada (modo edição)
export function ActivityControls({ id, index, total }: ActivityControlsProps) {
  const { reorderActivity, removeActivity } = usePlanner();

  return (
    <div className={styles.controls}>
      <IconButton icon={ChevronUp} label="Subir" disabled={index === 0} onClick={() => reorderActivity(index, index - 1)} />
      <IconButton icon={ChevronDown} label="Descer" disabled={index === total - 1} onClick={() => reorderActivity(index, index + 1)} />
      {/* o dia precisa de pelo menos 1 parada */}
      {total > 1 && <IconButton icon={Trash2} label="Remover" tone="danger" onClick={() => removeActivity(id)} />}
    </div>
  );
}
