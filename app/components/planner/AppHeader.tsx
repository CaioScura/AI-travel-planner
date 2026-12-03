import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { floatingCard, LogoLink } from "@/app/components/ui/Logo";
import { cn } from "@/app/lib/cn";
import styles from "./AppHeader.module.scss";
import { PlannerSteps } from "./PlannerSteps";


/** Barra compacta das telas do app (mesmo cartão de logo da landing) */
export function AppHeader() {
  return (
    <header className={styles.header}>
      <div className={styles.side}>
        <LogoLink />
      </div>

      <PlannerSteps />

      <Link href="/" aria-label="Voltar para o início" className={cn(floatingCard, styles.back)}>
        <ArrowLeft aria-hidden />
        <span>Voltar</span>
      </Link>
    </header>
  );
}
