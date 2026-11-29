import type { CSSProperties } from "react";
import type { Metadata } from "next";
import styles from "./styleguide.module.scss";
import { ComponentsDemo } from "./ComponentsDemo";

export const metadata: Metadata = {
  title: "Styleguide — TripMind",
  robots: { index: false }, // página de desenvolvimento: fora do Google
};

// os nomes batem com os mapas de app/styles/abstracts/_tokens.scss
const COLORS = [
  "bg", "surface", "surface-muted", "border",
  "text", "text-muted", "text-faint",
  "accent", "accent-hover", "accent-strong", "on-accent",
  "danger", "success", "warning", "attention",
];
const SPACES = [1, 2, 3, 4, 5, 6, 8, 10, 12];
const RADII = ["sm", "md", "lg", "xl", "2xl", "3xl", "4xl", "full"];
const SHADOWS = ["xs", "sm", "md", "lg", "xl", "dropdown", "accent"];
const GLASS = ["base", "strong", "dark"];
const FONT_SIZES = ["xs", "sm", "base", "lg", "xl", "2xl", "3xl", "4xl"];
const ANIMATIONS = ["fade-up", "pin-drop", "pulse-ring", "spin"];

/** Vitrine viva do design system: tudo que está nos tokens, desenhado */
export default function StyleguidePage() {
  return (
    <main className={styles.root}>
      <header className={styles.header}>
        <h1 className={styles.title}>TripMind · Design System</h1>
        <p className={styles.subtitle}>Os tokens de <code>app/styles</code>, desenhados. Mudou um token? Muda aqui também.</p>
      </header>

      <Section title="Componentes" hint="app/components/ui">
        <ComponentsDemo />
      </Section>

      <Section title="Cores" hint="color(nome) → var(--color-nome)">
        <div className={styles.grid}>
          {COLORS.map((name) => (
            <figure key={name} className={styles.swatch}>
              <span className={styles.swatchColor} style={{ "--swatch": `var(--color-${name})` } as CSSProperties} />
              <figcaption>{name}</figcaption>
            </figure>
          ))}
        </div>
      </Section>

      <Section title="Espaçamento" hint="space(n) = n × 4px">
        <div className={styles.stack}>
          {SPACES.map((n) => (
            <div key={n} className={styles.spaceRow}>
              <code>space({n})</code>
              <span className={styles.spaceBar} style={{ "--size": `${n * 4}px` } as CSSProperties} />
              <span className={styles.muted}>{n * 4}px</span>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Bordas" hint="radius(nome)">
        <div className={styles.row}>
          {RADII.map((name) => (
            <div key={name} className={styles.radius} data-radius={name}>{name}</div>
          ))}
        </div>
      </Section>

      <Section title="Sombras" hint="shadow(nome)">
        <div className={styles.row}>
          {SHADOWS.map((name) => (
            <div key={name} className={styles.shadow} data-shadow={name}>{name}</div>
          ))}
        </div>
      </Section>

      <Section title="Vidro" hint="@include glass(variante)">
        <div className={styles.glassStage}>
          {GLASS.map((name) => (
            <div key={name} className={styles.glass} data-glass={name}>glass({name})</div>
          ))}
        </div>
      </Section>

      <Section title="Tipografia" hint="font-size(nome) · @include text(tamanho, peso)">
        <div className={styles.stack}>
          {FONT_SIZES.map((name) => (
            <p key={name} className={styles.type} data-size={name}>
              <code>{name}</code> Diga para onde. A gente traça o caminho.
            </p>
          ))}
        </div>
      </Section>

      <Section title="Animações" hint="animation: var(--animate-nome)">
        <div className={styles.row}>
          {ANIMATIONS.map((name) => (
            <div key={name} className={styles.animation}>
              <span className={styles.animationDot} data-animation={name} />
              <code>{name}</code>
            </div>
          ))}
        </div>
      </Section>
    </main>
  );
}

function Section({ title, hint, children }: { title: string; hint: string; children: React.ReactNode }) {
  return (
    <section className={styles.section}>
      <h2 className={styles.sectionTitle}>
        {title} <code className={styles.hint}>{hint}</code>
      </h2>
      {children}
    </section>
  );
}
