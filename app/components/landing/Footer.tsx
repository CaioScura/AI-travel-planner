import { navLinks } from "@/app/lib/content";
import { Logo } from "@/app/components/ui/Logo";
import styles from "./Footer.module.scss";

const GITHUB_URL = "https://github.com/CaioScura/AI-travel-planner";
const PORTFOLIO_URL = "https://caio-scura-dev.vercel.app/";

/** Rodapé da landing: logo, links e créditos dos serviços usados */
export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.brand}>
          <Logo variant="nameOnly" className={styles.logo} />

          <p>
            <a href={PORTFOLIO_URL} target="_blank" rel="noreferrer">
              Desenvolvido por Caio Scura
            </a>
          </p>
        </div>

        <div className={styles.meta}>
          <nav aria-label="Rodapé" className={styles.links}>
            {navLinks.map((l) => (
              <a key={l.href} href={l.href}>
                {l.label}
              </a>
            ))}
            <a href={GITHUB_URL} target="_blank" rel="noreferrer">
              GitHub
            </a>
          </nav>
          <p className={styles.credits}>Mapas © OpenStreetMap · Caminhos: Valhalla · Roteiros: Google Gemini</p>
        </div>
      </div>
    </footer>
  );
}