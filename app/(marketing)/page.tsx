import { NavBar } from "@/app/components/landing/NavBar";
import { Hero } from "@/app/components/landing/Hero";
import styles from "./page.module.scss";
import { Footer } from "../components/landing/Footer";
import { Section } from "../components/landing/Section";
import { ReadyTrips } from "@/app/components/landing/ReadyTrips";
import { FinalTicket } from "../components/landing/FinalTicket";

export default function Home() {
  return (
    <div className={styles.page}>
      <NavBar />

      <main>
        <Hero />

        <Section id="como-funciona" eyebrow="Como funciona" title="Três paradas até o seu roteiro">
          {/* L5: a linha com as 3 paradas e os cartões */}
        </Section>

        <Section id="exemplo" eyebrow="Exemplo" title="Barcelona em 5 dias, do jeito que a gente montaria">
          {/* L6: os dias e o mini mapa */}
        </Section>

        <Section
          id="roteiros"
          eyebrow="Roteiros prontos"
          title="Pegue um bilhete e ajuste"
          aside="Comece de um roteiro pronto e mude o que quiser."
        >
          <ReadyTrips />

        </Section>

        <FinalTicket/>
      </main>

      <Footer />
    </div>
  );
}