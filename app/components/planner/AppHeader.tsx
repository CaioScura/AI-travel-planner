import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { floatingCard, LogoLink } from "@/app/components/ui/Logo";

/** Barra compacta das telas do app (mesmo cartão de logo da landing) */
export function AppHeader() {
  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50 flex items-center justify-between gap-3 p-4 md:px-6">
      <LogoLink />

      <Link
        href="/"
        className={`${floatingCard} pointer-events-auto flex h-14 items-center gap-2 px-4 text-[15px] text-ink-soft transition-colors hover:text-ink`}
      >
        <ArrowLeft className="size-4" />
        Voltar
      </Link>
    </header>
  );
}
