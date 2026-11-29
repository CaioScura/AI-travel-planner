import type { ReactNode } from "react";
import { ChevronRight } from "lucide-react";
import { heroTrip } from "@/app/lib/content";
import { ButtonLink } from "@/app/components/ui/Button";

//rótulo pequeno em cima de cada campo (DE, PARA, QUANDO...)
function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="min-w-0">
      <p className="text-[11px] font-semibold tracking-[0.14em] text-ink-soft uppercase">{label}</p>
      <div className="mt-1">{children}</div>
    </div>
  );
}

//"furo" do bilhete, da cor do fundo do mapa
function Notch({ className }: { className: string }) {
  return <span aria-hidden className={`absolute -left-[13px] hidden size-6 rounded-full bg-[#f3f2ef] md:block ${className}`} />;
}


//card em formato de bilhete de viagem: origem → destino + botão
export function TripTicket() {
  const { from, to, when, who, likes } = heroTrip;

  return (
    <div
      className="mt-12 grid w-full max-w-[56rem] animate-fade-up rounded-[20px] bg-white text-left shadow-[0_1px_3px_rgb(60_64_67/0.12),0_24px_60px_-24px_rgb(60_64_67/0.35)] md:grid-cols-[1fr_17rem]"
      style={{ animationDelay: "120ms" }}
    >
      {/* Parte principal: rota e detalhes */}
      <div className="p-6 md:p-8">
        <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-4 border-b border-black/[0.07] pb-6 sm:grid-cols-3">
          <Field label="De">
            <p className="text-xl font-semibold md:text-2xl">{from.city}</p>
            <p className="text-[13px] text-ink-soft">{from.hint}</p>
          </Field>

          {/* seta pontilhada */}
          <div aria-hidden className="flex w-10 items-center sm:w-auto sm:px-2">
            <span className="flex-1 border-t-[3px] border-dotted border-gmap-blue" />
            <ChevronRight className="-ml-1.5 size-6 shrink-0 text-gmap-blue" strokeWidth={2.5} />
          </div>

          <Field label="Para">
            <p className="border-b-2 border-gmap-blue pb-1 text-2xl font-semibold md:text-[2rem]">{to.city}</p>
            <p className="mt-1 text-[13px] text-ink-soft">{to.country}</p>
          </Field>
        </div>

        <div className="grid grid-cols-2 gap-4 pt-5 sm:grid-cols-3">
          <Field label="Quando"><p className="text-[17px]">{when}</p></Field>
          <Field label="Quem"><p className="text-[17px]">{who}</p></Field>
          <div className="col-span-2 sm:col-span-1">
            <Field label="Curte"><p className="text-[17px]">{likes}</p></Field>
          </div>
        </div>
      </div>

      {/* Canhoto do bilhete */}
      <div className="relative flex flex-col justify-between gap-6 border-t-2 border-dashed border-black/10 p-6 md:border-t-0 md:border-l-2 md:p-8">
        <Notch className="-top-3" />
        <Notch className="-bottom-3" />

        <Field label="Roteiro"><p className="text-[17px]">dia a dia, no mapa</p></Field>

        <ButtonLink href="/planejar" size="lg" className="w-full rounded-xl!">
          Traçar roteiro
        </ButtonLink>
      </div>
    </div>
  );
}
