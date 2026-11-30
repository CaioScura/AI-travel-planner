import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/app/lib/content";
import { cn } from "@/app/lib/cn";
import styles from "./Logo.module.scss";

//classe do cartão branco flutuante (usada também pela navbar e pelo header do app)
export const floatingCard = styles.card;

//imagem com o ícone + nome
export function Logo({ className }: { className?: string }) {
  return (
    <Image src={siteConfig.logoWithName} alt={siteConfig.name} width={286} height={101} priority className={cn(styles.image, className)} />
  );
}

//cartão branco com a logo, que leva para a página inicial
export function LogoLink() {
  return (
    <Link href="/" aria-label="Início" className={cn(styles.card, styles.link)}>
      <Logo />
    </Link>
  );
}
