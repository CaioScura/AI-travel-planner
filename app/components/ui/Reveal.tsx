"use client"; // precisa rodar no navegador: usa useEffect e IntersectionObserver

import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";
import { cn } from "@/app/lib/cn";
import styles from "./Reveal.module.scss";

type RevealProps = {
  children: ReactNode;
  delay?: number;
  effect?: "up" | "pop";
  className?: string;
};

// envolve qualquer conteúdo e faz ele "subir" quando entra na tela
export function Reveal({ children, delay = 0, effect = "up", className }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    // o navegador avisa quando o elemento cruza a área visível
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        el.dataset.visible = "";
        observer.disconnect(); // anima só uma vez
      },
      
      { threshold: 0.15, rootMargin: "0px 0px -10% 0px" },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div 
    ref={ref}
    data-effect={effect} 
    className={cn(styles.reveal, className)} 
    style={{ "--delay": `${delay}ms` } as CSSProperties}>
      {children}
    </div>
  );
}