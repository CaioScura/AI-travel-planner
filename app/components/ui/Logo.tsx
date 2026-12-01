import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/app/lib/content";
import { cn } from "@/app/lib/cn";
import styles from "./Logo.module.scss";

//classe do cartão branco flutuante (usada também pela navbar e pelo header do app)
export const floatingCard = styles.card;

// versões da logo: arquivo + tamanho real da imagem (o Next usa para a proporção)
const LOGOS = {
  withName: { src: siteConfig.logoWithName, width: 365, height: 98 }, // ícone + nome
  nameOnly: { src: siteConfig.logoNameOnly, width: 279, height: 65 }, // só o nome
};

type LogoProps = {
  variant?: keyof typeof LOGOS; // padrão: "withName"
  className?: string;
};

//imagem da logo
export function Logo({ variant = "withName", className }: LogoProps) {
  const { src, width, height } = LOGOS[variant];

  return (
    <Image src={src} alt={siteConfig.name} width={width} height={height} priority className={cn(styles.image, className)} />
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
