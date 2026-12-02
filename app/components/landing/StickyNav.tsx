"use client";

import { useEffect, useState, type CSSProperties } from "react";
import { navLinks } from "@/app/lib/content";
import { Logo, floatingCard } from "@/app/components/ui/Logo";
import { ButtonLink } from "@/app/components/ui/Button";
import { cn } from "@/app/lib/cn";
import styles from "./StickyNav.module.scss";


const order = (i: number) => ({ "--i": i }) as CSSProperties;

//total de itens na cascata = logo + links + botão
const total = navLinks.length + 2;

//navbar flutuante que desce quando o Hero sai da tela
export function StickyNav({ watchId }: { watchId: string }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const hero = document.getElementById(watchId);
    if (!hero) return;

    const observer = new IntersectionObserver(
      // Hero na tela = barra escondida; Hero fora = barra visível
      ([entry]) => setVisible(!entry.isIntersecting),

      { rootMargin: "-96px 0px 0px 0px" },
    );

    observer.observe(hero);
    return () => observer.disconnect();
  }, [watchId]);

  return (
    // inert: escondida, ninguém chega nela pelo Tab nem clica sem querer
    <header className={styles.wrap} 
    data-visible={visible || undefined} 
    inert={!visible} 
    style={{ "--n": total } as CSSProperties}>
      <nav aria-label="Navegação rápida" className={cn(floatingCard, styles.bar)}>
        {/* logo volta para o topo da página */}
        <a href={`#${watchId}`} aria-label="Voltar ao início" className={styles.item} style={order(0)}>
          <Logo className={styles.logo} />
        </a>

        <div className={styles.links}>
          {navLinks.map((l, i) => (
            <a key={l.href} href={l.href} className={styles.item} style={order(i + 1)}>
              {l.label}
            </a>
          ))}
        </div>

        <ButtonLink href="/planejar" className={cn(styles.item, styles.cta)} style={order(navLinks.length + 1)}>
          Traçar roteiro
        </ButtonLink>
      </nav>
    </header>
  );
}