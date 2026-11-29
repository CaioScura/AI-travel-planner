import Link from "next/link";
import { TripTicket } from "./TripTicket";

export function Hero(){
    return(
        <section className="mx-auto flex min-h-svh max-w-5xl flex-col items-center justify-center px-4 pt-28 pb-16 text-center">
            <h1 className="animate-fade-up text-[clamp(2.4rem,7vw,5.2rem)] leading-[1.02] font-semibold tracking-[-0.045em]">
                Diga para onde.
                <br />
                A gente traça o <span className="text-gmap-blue">caminho.</span>
            </h1>

            <TripTicket />

            <p className="mt-5 text-[15px] text-ink-soft">
                Grátis, sem cadastro. Ainda sem destino?{" "}
                <Link href="/planejar" className="font-medium text-gmap-blue">
                    Me ajude a escolher
                </Link>
            </p>
        </section>
    );
}
