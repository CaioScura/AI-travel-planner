import { Hero } from "@/app/components/landing/Hero";
import styles from "./page.module.scss";
import { Footer } from "../components/landing/Footer";
import { Section } from "../components/landing/Section";
import { Faq } from "@/app/components/landing/Faq";
import { FinalTicket } from "../components/landing/FinalTicket";
import { HowItWorks } from "@/app/components/landing/HowItWorks";
import { ExampleDays } from "@/app/components/landing/ExampleDays";
import { ExampleMap } from "@/app/components/landing/ExampleMap";
import { exampleRequest } from "@/app/lib/content";
import { StickyNav } from "../components/landing/StickyNav";

export default function Home() {
  return (
    <div className={styles.page}>
      <StickyNav watchId="inicio" />
      
      <main>
        <Hero />

        <Section id="como-funciona" eyebrow="Como funciona" title="Três paradas até o seu roteiro">
          <HowItWorks />
        </Section>

        <Section
          id="exemplo"
          eyebrow="Exemplo"
          title="Quero conhecer a cidade de Barcelona."
          aside={exampleRequest}
          media={<ExampleMap />}
        >
          <ExampleDays />
        </Section>

        <Faq />

        <FinalTicket/>
      </main>

      <Footer />
    </div>
  );
}