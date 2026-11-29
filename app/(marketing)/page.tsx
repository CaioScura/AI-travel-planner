import { MapBackground } from "@/app/components/map/MapBackground";
import { NavBar } from "@/app/components/landing/NavBar";
import { Hero } from "@/app/components/landing/Hero";
import { HowItWorksPanel } from "@/app/components/landing/HowItWorksPanel";
import { ExamplePanel } from "@/app/components/landing/ExamplePanel";


export default function Home() {
  return (
    <>
      <MapBackground/>
      <NavBar />

      <main>
        <Hero/>
      </main>

      {/* painéis abertos pelos links da navbar */}
      <HowItWorksPanel />
      <ExamplePanel />
    </>
  );
}
