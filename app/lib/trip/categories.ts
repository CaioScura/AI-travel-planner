import { BedDouble, Camera, Coffee, TrainFront, UtensilsCrossed, type LucideIcon } from "lucide-react";
import type { Category } from "./types";

type CategoryStyle = {
  label: string;
  color: string; //cor do pin e do ícone no painel
  ink: string;//cor do numero/icone
  icon: LucideIcon;
};


//cor e icone de cada categoria, para usar no painel e no mapa, o ícone é do pacote lucide-react
export const categories: Record<Category, CategoryStyle> = {
  attraction: { label: "Atração", color: "#1a73e8", ink: "#ffffff", icon: Camera },
  food: { label: "Comida", color: "#ea4335", ink: "#ffffff", icon: UtensilsCrossed },
  cafe: { label: "Café", color: "#fbbc04", ink: "#1f1f1f", icon: Coffee },
  lodging: { label: "Hospedagem", color: "#7e57c2", ink: "#ffffff", icon: BedDouble },
  transport: { label: "Transporte", color: "#3949ab", ink: "#ffffff", icon: TrainFront },
};