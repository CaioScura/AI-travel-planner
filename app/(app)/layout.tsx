import { TripMap } from "@/app/components/map/TripMap";
import { AppHeader } from "@/app/components/planner/AppHeader";
import { PlannerProvider } from "@/app/components/planner/PlannerProvider";

/**
 * Casca de todas as telas do app (/planejar, /roteiro...).
 * O mapa e a barra ficam aqui; cada página só troca o que vem em {children}.
 */
export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <PlannerProvider>
        <TripMap />
        <AppHeader />
        <main>{children}</main>
      </PlannerProvider>  
    </>
  );
}