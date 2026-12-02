import type { CSSProperties, ReactNode } from "react";
import Link from "next/link";
import { hero, mapLegend, navLinks } from "@/app/lib/content";
import { INTERESTS, MAX_DAYS, MIN_DAYS, PACES } from "@/app/lib/trip/preferences";
import { Button } from "@/app/components/ui/Button";
import { Logo } from "@/app/components/ui/Logo";
import { MapBackground } from "../map/MapBackground";
import styles from "./Hero.module.scss";

import { TearForm } from "./TearForm";

// hero: mapa de Barcelona na tela toda + painel branco com o formulário à direita
export function Hero() {
  return (
    <section id="inicio" className={styles.hero}>
      <div className={styles.map}>
        <MapBackground />
        <MapChips />
        <Compass />
      </div>

      {/* PAINEL COM A LOGO E O FORM */}
      <TearForm  action="/planejar" className={styles.panel}>
        <div className={styles.top}>
          
          <div className={styles.header}>
            <Link href="/" aria-label="Início" className={styles.logo}>
              <Logo className={styles.logo} />
            </Link>

            {/* <nav aria-label="Principal" className={styles.nav}>
              {navLinks.map((l) => (
                <a key={l.href} href={l.href}>
                  {l.label}
                </a>
              ))}
            </nav> */}
          </div>

          <div className={styles.content}>
            <h1 className={styles.title}>
              {hero.title[0]}
              {/* <br /> */}
              {hero.title[1]}
            </h1>
            <p className={styles.lead}>{hero.lead}</p>

            <div className={styles.fields}>
              <Field label="Para onde" wide>
                <input name="destino" defaultValue={hero.form.to} required />
              </Field>

              <Field label="Quantos dias">
                <input
                  type="number"
                  name="dias"
                  min={MIN_DAYS}
                  max={MAX_DAYS}
                  defaultValue={hero.form.days}
                  required
                />
              </Field>

              <Field label="Ritmo">
                <select name="ritmo" defaultValue={hero.form.pace}>
                  {PACES.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.label}
                    </option>
                  ))}
                </select>
              </Field>

              {/* interesses: checkboxes em formato de etiqueta (pode marcar vários) */}
              <fieldset className={styles.interests}>
                <legend>Interesses</legend>
                <div className={styles.tags}>
                  {INTERESTS.map(({ id, label, icon: Icon }) => (
                    <label key={id} className={styles.tag}>
                      <input
                        type="checkbox"
                        name="interesses"
                        value={id}
                        defaultChecked={hero.form.interests.includes(id)}
                      />
                      <Icon aria-hidden />
                      {label}
                    </label>
                  ))}
                </div>
              </fieldset>
            </div>
          </div>
        </div>

        <div className={styles.bottom}>
          <Button type="submit" size="lg" fullWidth className={styles.cta}>
            Traçar roteiro
          </Button>
          <Legend />
        </div>
      </TearForm>
    </section>
  );
}

// campo do formulário: rótulo pequeno em cima + o controle (input ou select)
function Field({ label, wide, children }: { label: string; wide?: boolean; children: ReactNode }) {
  return (
    <label className={styles.field} data-wide={wide || undefined}>
      <span>{label}</span>
      {children}
    </label>
  );
}

// legenda do mapa: tipos de parada + o trecho a pé
function Legend() {
  return (
    <div className={styles.legend}>
      <p>Legenda</p>
      <ul>
        {mapLegend.map((item) => (
          <li key={item.label}>
            <span aria-hidden className={styles.dot} style={{ "--dot": item.color } as CSSProperties} />
            {item.label}
          </li>
        ))}
        <li>
          <span aria-hidden className={styles.walk} />A pé
        </li>
      </ul>
    </div>
  );
}

// rosa dos ventos no canto do mapa (só enfeite)
function Compass() {
  return (
    <span aria-hidden className={styles.compass}>
      <svg viewBox="0 0 40 40">
        <text x="20" y="11" textAnchor="middle" fontSize="8" fontWeight="700" fill="#3c4043">N</text>
        {/* a agulha (metade vermelha + metade escura) gira junta no hover */}
        <g className={styles.needle}>
          <path d="M20 13 L23.5 24 L16.5 24 Z" fill="#ea4335" />
          <path d="M16.5 24 L23.5 24 L20 35 Z" fill="#3c4043" />
        </g>
      </svg>
    </span>
  );
}


// links de navegação como "chips" em cima do mapa (estilo Google Maps)
function MapChips() {
  return (
    <nav aria-label="Principal" className={styles.chips}>
      {navLinks.map(({ label, href, icon: Icon }, i) => (
        
        <a key={href} href={href} className={styles.chip} style={{ "--i": i } as CSSProperties}>
          <Icon aria-hidden />
          {label}
        </a>
      ))}
    </nav>
  );
}
