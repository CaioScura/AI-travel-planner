"use client";

import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { parseHeroParams, type HeroParams } from "@/app/lib/trip/hero-params";
import { requestUserLocation, type UserLocation } from "@/app/lib/geo/user-location";
import type { Activity, Place, PlaceSuggestion, Trip, TripRequest } from "@/app/lib/trip/types";
import { addStop, removeStop, reorderStop } from "@/app/lib/trip/edit";

import { useDayRoute, type DayRouteState } from "./useDayRoute";  

import { loadPlanner, savePlanner } from "@/app/lib/trip/storage";



// as 3 etapas do planner (o indicador do topo e o painel usam a mesma)
export type PlannerStep = "destination" | "preferences" | "trip";



//tudo que o mapa e o painel precisam comporatilhar
type PlannerState = {
  location: UserLocation;
  origin: Place | null;

  destination: Place | null; //onde o usuario vai
  trip: Trip | null; //roteiro da viagem
  selectedDay: number;
  selectedStop: string | null;

  lastRequest: TripRequest | null; // o último pedido de roteiro
  draft: Omit<HeroParams, "destination"> | null;//lugar, dias, interesses que vieram do form do hero
  generating: boolean;
  generateError: string | null;

  dayRoute: DayRouteState;

  restored: boolean;//verifica se ja salvou no localstorage
  

  step: PlannerStep; //etapa atual do planner
  setStep: (step: "destination" | "preferences") => void;


  retryLocation: () => void;
  setDestination: (place: Place | null) => void;
  setTrip: (trip: Trip | null) => void;
  clearTrip: () => void;
  setSelectedDay: (index: number) => void;
  setSelectedStop: (id: string | null) => void;
  generateTrip: (request: TripRequest) => Promise<void>;
  cancelGeneration: () => void;

  
  //edição do dia aberto
  removeActivity: (id: string) => void;
  reorderActivity: (from: number, to: number) => void;
  addActivity: (place: PlaceSuggestion) => void;
  restoreTrip: (trip: Trip) => void; //"Cancelar" da edição: volta à cópia, sem trocar de dia


  //roteiro vindo de link compartilhado
  openShared: (trip: Trip) => void;
  saveShared: () => void;
  closeShared: () => void;
  
};

const PlannerContext = createContext<PlannerState | null>(null);


//planejamento da viagem — provedor de contexto
export function PlannerProvider({ children }: { children: ReactNode }) {
  const [location, setLocation] = useState<UserLocation>({ status: "locating" });
  const [destination, setDestination] = useState<Place | null>(null);
  const [trip, setTripState] = useState<Trip | null>(null);
  const [selectedDay, setSelectedDay] = useState(0);
  const [selectedStop, setSelectedStop] = useState<string | null>(null);

  const [lastRequest, setLastRequest] = useState<TripRequest | null>(null);
  const [generating, setGenerating] = useState(false);
  const [generateError, setGenerateError] = useState<string | null>(null);

  const [restored, setRestored] = useState(false);

  //mostrando o roteiro de link
  const [previewing, setPreviewing] = useState(false); 


  //controle do roteiro em andamento
  const generation = useRef<AbortController | null>(null);

  // caminho a pé do dia aberto: fica aqui para o mapa e o painel usarem o MESMO resultado
  const dayRoute = useDayRoute(trip?.days[selectedDay]);


  const [draft, setDraft] = useState<Omit<HeroParams, "destination"> | null>(null);

  // parâmetros do Hero lidos UMA vez (ver o comentário no efeito abaixo)
  const heroParams = useRef<HeroParams | null | undefined>(undefined);


  // a etapa que o usuário pediu (o roteiro não entra aqui: ele aparece quando existe)
  const [requestedStep, setRequestedStep] = useState<"destination" | "preferences">("destination");

  // etapa de verdade: o roteiro tem prioridade, e preferências só existem com destino
  const step: PlannerStep = trip || generating
    ? "trip"
    : requestedStep === "preferences" && destination
      ? "preferences"
      : "destination";


  const [originPlace, setOriginPlace] = useState<Place | null>(null);

  //pega a localização do usuario caso permitida e busca o nome da cidade para mostrar no campo de destino
  useEffect(() => {
    if (location.status !== "found") return;

    const controller = new AbortController();
    const [lng, lat] = location.coordinates;

    fetch(`/api/geocode/reverse?lng=${lng}&lat=${lat}`, { signal: controller.signal })
      .then((res) => (res.ok ? res.json() : null))
      .then((place: Place | null) => setOriginPlace(place))
      .catch(() => {}); //sem localização, o bloco mostra só "Sua localização"

    return () => controller.abort();
  }, [location]);

  const origin = location.status === "found" ? originPlace : null;


  // Ao abrir a tela, pede a localização uma vez
  useEffect(() => {
    let cancelled = false;
    requestUserLocation().then((result) => {
      if (!cancelled) setLocation(result);
    });
    return () => {
      cancelled = true;
    };
  }, []);



  //SALVAR NO LOCALSTORAGE
  // Ao abrir a tela, recupera o roteiro salvo (só depois de montar: o servidor não tem localStorage)
  useEffect(() => {
    if (heroParams.current === undefined) {
      heroParams.current = parseHeroParams(new URLSearchParams(window.location.search));
    }
    const hero = heroParams.current;

    if (hero) {
      let cancelled = false;

      //busca o lugar do destino que veio do hero -> so texto
      fetch(`/api/geocode/search?q=${encodeURIComponent(hero.destination)}`)
        .then((res) => (res.ok ? res.json() : []))
        .catch(() => [])
        .then((places: Place[]) => {
          if (cancelled) return;
          if (places[0]) setDestination(places[0]);
          setDraft({ days: hero.days, pace: hero.pace, interests: hero.interests });
          setRequestedStep("preferences");
          
          window.history.replaceState(null, "", window.location.pathname);
          setRestored(true);
        });

      return () => {
        cancelled = true;
      };
    }

    const saved = loadPlanner();
    if (saved) {
      // exceção consciente à regra: o localStorage só existe no navegador, depois de montar
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setTripState(saved.trip);
      setSelectedDay(saved.selectedDay);
      setDestination(saved.destination);
      setLastRequest(saved.lastRequest);
    }
    setRestored(true);
  }, []);


  //cada mudanca salva, previewing nao salva o roteiro de link compartilhado
  useEffect(() => {
    if (!restored || previewing) return;
    savePlanner(trip && { trip, selectedDay, destination, lastRequest });
  }, [restored, previewing, trip, selectedDay, destination, lastRequest]);



  // Roteiro novo
  function setTrip(newTrip: Trip | null) {
    setTripState(newTrip);
    setSelectedDay(0);
  }


  // "Limpar": descarta o roteiro e as escolhas anteriores, mantém o destino e volta às preferências
  function clearTrip() {
    setTrip(null);
    setLastRequest(null);
    setDraft(null);
    setRequestedStep("preferences");
  }

  //// LINK COMPARTILHADO ////
  //funcao que abre o roteiro do link compartilhado
  const openShared = useCallback((shared: Trip) => {
    setPreviewing(true);
    setTripState(shared);
    setSelectedDay(0);
    setSelectedStop(null);
    setDestination(null);
    setLastRequest(null);
  }, []);

  //salva no navegador o roteiro do link compartilhado
  function saveShared() {
    if (!trip) return;
    savePlanner({ trip, selectedDay, destination, lastRequest });
    setPreviewing(false);
  }

  //sai da pagina do link volta para o roteiro salvo
  const closeShared = useCallback(() => {
    setPreviewing(false);
    const saved = loadPlanner();
    setTripState(saved?.trip ?? null);
    setSelectedDay(saved?.selectedDay ?? 0);
    setSelectedStop(null);
    setDestination(saved?.destination ?? null);
    setLastRequest(saved?.lastRequest ?? null);
  }, []);
  //// LINK COMPARTILHADO ////


  async function generateTrip(request: TripRequest) {
    //um pedido novo substitui o anterior
    generation.current?.abort();
    const controller = new AbortController();
    generation.current = controller;

    setDraft(null);
    setLastRequest(request);
    setGenerating(true);
    setGenerateError(null);

    try {
      const res = await fetch("/api/trips/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(request),
        signal: controller.signal,
      });
      const data = await res.json().catch(() => null);

      //se da erro devolve mensagem
      if (!res.ok) throw new Error(data?.error ?? "Não conseguimos gerar o roteiro.");

      setTrip(data as Trip);
    } catch (error) {
      // cancelado pela pessoa: não é erro, não mostra mensagem
      if (controller.signal.aborted) return;
      setGenerateError(error instanceof Error ? error.message : "Não conseguimos gerar o roteiro.");
    } finally {
      // só o pedido ATUAL desliga o "gerando" (um pedido antigo cancelado não mexe em nada)
      if (generation.current === controller) {
        generation.current = null;
        setGenerating(false);
      }
    }
  }

  function cancelGeneration() {
    generation.current?.abort();
    generation.current = null;
    setGenerating(false);
  }


  //aplica uma mudança nas paradas do dia aberto, criando um roteiro NOVO
  function editDay(change: (activities: Activity[]) => Activity[]) {
    setTripState((prev) =>
      prev && {
        ...prev,
        days: prev.days.map((day, i) => (i === selectedDay ? { ...day, activities: change(day.activities) } : day)),
      },
    );
  }

  const removeActivity = (id: string) => editDay((list) => removeStop(list, id));
  const reorderActivity = (from: number, to: number) => editDay((list) => reorderStop(list, from, to));
  const addActivity = (place: PlaceSuggestion) => editDay((list) => addStop(list, place));

  //desfaz a edição: volta ao roteiro de antes, mas fica no mesmo dia (setTrip voltaria ao Dia 1)
  function restoreTrip(previous: Trip) {
    setTripState(previous);
    setSelectedStop(null); //a parada selecionada pode ter sido adicionada na edição
  }


  // Botão "Tentar de novo"
  function retryLocation() {
    setLocation({ status: "locating" });
    requestUserLocation().then(setLocation);
  }

  return (
    <PlannerContext.Provider
        value={{
        location,
        origin,
        destination,
        trip,
        selectedDay,
        selectedStop,
        lastRequest,
        generating,
        generateError,
        dayRoute,
        restored,
        step,
        draft,
        
        retryLocation,
        setDestination,
        setTrip,
        clearTrip,
        setSelectedDay,
        setSelectedStop,
        generateTrip,
        cancelGeneration,
        removeActivity,
        reorderActivity,
        addActivity,
        restoreTrip,
        setStep: setRequestedStep,
        
        openShared,
        saveShared,
        closeShared,
      }}
    >
      {children}
    </PlannerContext.Provider>
  );
}


//le e altera o estado do planejamento da viagem
export function usePlanner() {
  const context = useContext(PlannerContext);
  if (!context) {
    throw new Error("usePlanner() precisa estar dentro de <PlannerProvider>");
  }
  return context;
}