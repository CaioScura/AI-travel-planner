import { FaGithub, FaLinkedin } from "react-icons/fa6";
import { navLinks } from "@/app/lib/content";
import { Logo } from "@/app/components/ui/Logo";
import styles from "./Footer.module.scss";

const LINKEDIN_URL = "https://www.linkedin.com/in/caio-scura/";
const PORTFOLIO_URL = "https://caio-scura-dev.vercel.app/";
const GITHUB_URL = "https://github.com/CaioScura/AI-travel-planner";
const OSM_COPYRIGHT_URL = "https://www.openstreetmap.org/copyright";


//links externos
const external = { target: "_blank", rel: "noreferrer" } as const;


/** Rodapé da landing: logo, links e créditos dos serviços usados */
export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.brand}>
          <Logo variant="nameOnly" className={styles.logo} />

          <p className={styles.author}>
            <a href={LINKEDIN_URL} {...external}>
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
            <a href={PORTFOLIO_URL} {...external}>
              Meu Portfólio
            </a>
            {/* código do projeto: o que mais interessa para quem avalia o portfólio */}
            <a href={GITHUB_URL} {...external} className={styles.github}>
              <FaGithub aria-hidden />
              GitHub
            </a>
          </nav>

          <p className={styles.credits}>
            Mapas ©{" "}
            <a href={OSM_COPYRIGHT_URL} {...external}>
              OpenStreetMap
            </a>{" "}
            · Caminhos: Valhalla · Roteiros: Google Gemini
          </p>
        </div>
      </div>
    </footer>
  );
}