import { NavBar } from "@/app/components/landing/NavBar";
import { Hero } from "@/app/components/landing/Hero";
import styles from "./page.module.scss";
import { Footer } from "../components/landing/Footer";
import { Section } from "../components/landing/Section";
import { ReadyTrips } from "@/app/components/landing/ReadyTrips";
import { FinalTicket } from "../components/landing/FinalTicket";
import { HowItWorks } from "@/app/components/landing/HowItWorks";
import { ExampleDays } from "@/app/components/landing/ExampleDays";
import { ExampleMap } from "@/app/components/landing/ExampleMap";
import { exampleRequest } from "@/app/lib/content";

export default function Home() {
  return (
    <div className={styles.page}>
      <NavBar />

      <main>
        <Hero />

        <Section id="como-funciona" eyebrow="Como funciona" title="Três paradas até o seu roteiro">
          <HowItWorks />
        </Section>

        <Section
          id="exemplo"
          eyebrow="Exemplo"
          title="Barcelona em 5 dias, do jeito que a gente montaria"
          aside={exampleRequest}
          media={<ExampleMap />}
        >
          <ExampleDays />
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