import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/app/lib/content";

//sombra dos "cartões" brancos flutuantes (logo e navbar)
export const floatingCard =
  "rounded-2xl bg-white shadow-[0_1px_3px_rgb(60_64_67/0.12),0_8px_24px_-12px_rgb(60_64_67/0.25)]";

//imagem com o ícone + "TripMind" (286x101)
export function Logo() {
  return (
    <Image src={siteConfig.logoWithName} alt={siteConfig.name} width={286} height={101} priority className="h-9 w-auto" />
  );
}

//cartão branco com a logo, que leva para a página inicial
export function LogoLink() {
  return (
    <Link href="/" aria-label="Início" className={`${floatingCard} pointer-events-auto flex h-14 items-center px-4`}>
      <Logo />
    </Link>
  );
}
