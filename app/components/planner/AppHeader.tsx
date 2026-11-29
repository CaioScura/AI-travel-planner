import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { floatingCard, LogoLink } from "@/app/components/ui/Logo";
import { cn } from "@/app/lib/cn";
import styles from "./AppHeader.module.scss";

/** Barra compacta das telas do app (mesmo cartão de logo da landing) */
export function AppHeader() {
  return (
    <header className={styles.header}>
      <LogoLink />

      <Link href="/" className={cn(floatingCard, styles.back)}>
        <ArrowLeft />
        Voltar
      </Link>
    </header>
  );
}
