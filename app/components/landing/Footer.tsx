import { FaLinkedin } from "react-icons/fa6";
import { navLinks } from "@/app/lib/content";
import { Logo } from "@/app/components/ui/Logo";
import styles from "./Footer.module.scss";

const LINKEDIN_URL = "https://www.linkedin.com/in/caio-scura/";
const PORTFOLIO_URL = "https://caio-scura-dev.vercel.app/";

/** Rodapé da landing: logo, links e créditos dos serviços usados */
export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.brand}>
          <Logo variant="nameOnly" className={styles.logo} />

          <p className={styles.author}>
            <a href={LINKEDIN_URL} target="_blank" rel="noreferrer">
              Desenvolvido por 
              <FaLinkedin aria-hidden />
              Caio Scura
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
            <a href={PORTFOLIO_URL} target="_blank" rel="noreferrer">
              Meu Portfólio
            </a>
          </nav>
          <p className={styles.credits}>Mapas © OpenStreetMap · Caminhos: Valhalla · Roteiros: Google Gemini</p>
        </div>
      </div>
    </footer>
  );
}