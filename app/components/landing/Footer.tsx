import { FaFigma, FaGithub, FaLinkedin } from "react-icons/fa6";
import { Logo } from "@/app/components/ui/Logo";
import styles from "./Footer.module.scss";

const LINKEDIN_URL = "https://www.linkedin.com/in/caio-scura/";
const PORTFOLIO_URL = "https://caio-scura-dev.vercel.app/";
const GITHUB_URL = "https://github.com/CaioScura/AI-travel-planner";
const FIGMA_URL = "https://www.figma.com/design/KkGix6KxZyg498XepzpmkZ/Kamino?node-id=1-2&t=le5OWutgbXDBhLjy-1";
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
            <a href={PORTFOLIO_URL} {...external}>
              Meu Portfólio
            </a>
            {/* código do projeto: o que mais interessa para quem avalia o portfólio */}
            <a href={GITHUB_URL} {...external} className={styles.iconLink}>
              <FaGithub aria-hidden />
              GitHub
            </a>
            {/* arquivo de design no Figma */}
            <a href={FIGMA_URL} {...external} className={styles.iconLink}>
              <FaFigma aria-hidden />
              Figma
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