import {
    MessageSquareText,
    Sparkles,
    SlidersHorizontal,
  type LucideIcon } from "lucide-react";

export const siteConfig = {
  name: "Kamino",
  tagline: "AI travel planner",
  logo: "/images/logo/logo.svg", // ícone da aba do navegador
  logoWithName: "/images/logo/logo.png", // logo das páginas (ícone + nome)
  description:
    "Conte para onde quer ir e o que gosta. Montamos o roteiro do seu dia a dia para você!",
};

export const navLinks = [
  { label: "Como funciona", href: "#como-funciona" },
  { label: "Exemplo", href: "#exemplo" },
];


//viagem de exemplo do card da landing (bilhete)
export const heroTrip = {
  from: { city: "São Paulo", hint: "sua localização" },
  to: { city: "Barcelona", country: "Espanha" },
  when: "12–16 mar · 5 dias",
  who: "Casal",
  likes: "Comida, museus",
};


export const steps: { title: string; text: string; icon: LucideIcon }[] = [
  {
    title: "Conte sua viagem",
    text: "Destino, datas, ritmo e o que você curte. Do jeito que você falaria com um amigo.",
    icon: MessageSquareText,
  },
  {
    title: "A IA monta o roteiro",
    text: "Paradas organizadas por dia, na ordem que faz sentido, com tempo de deslocamento entre elas.",
    icon: Sparkles,
  },
  {
    title: "Ajuste no mapa",
    text: "Arraste, troque ou remova lugares. O roteiro se recalcula na hora.",
    icon: SlidersHorizontal,
  },
];



//EXEMPLO
export type TravelMode = "walk" | "transit" | "car";

export type ItineraryStop = {
  time: string;
  name: string;
  note: string;
  //proxima parada
  next?: { mode: TravelMode; minutes: number };
};

export const sampleItinerary: { label: string; area: string; stops: ItineraryStop[] }[] = [
  {
    label: "Dia 1",
    area: "Bairro Gótico e El Born",
    stops: [
      { time: "09:00", name: "Mercat de la Boqueria", note: "Café da manhã com sucos e frutas frescas", next: { mode: "walk", minutes: 8 } },
      { time: "10:00", name: "Catedral de Barcelona", note: "Suba ao terraço para ver os telhados", next: { mode: "walk", minutes: 10 } },
      { time: "11:30", name: "Museu Picasso", note: "Compre o ingresso online", next: { mode: "walk", minutes: 5 } },
      { time: "13:30", name: "El Xampanyet", note: "Almoço — tapas e cava da casa" },
    ],
  },
  {
    label: "Dia 2",
    area: "Eixample",
    stops: [
      { time: "09:00", name: "Sagrada Família", note: "Reserve horário de entrada", next: { mode: "transit", minutes: 15 } },
      { time: "11:30", name: "Casa Batlló", note: "A fachada já vale a parada", next: { mode: "walk", minutes: 6 } },
      { time: "12:45", name: "La Pedrera", note: "Não perca o terraço das chaminés", next: { mode: "walk", minutes: 8 } },
      { time: "14:00", name: "Cervecería Catalana", note: "Almoço — chegue cedo, não aceita reserva" },
    ],
  },
  {
    label: "Dia 3",
    area: "Montjuïc e Barceloneta",
    stops: [
      { time: "09:30", name: "Castelo de Montjuïc", note: "Vista do porto e da cidade", next: { mode: "walk", minutes: 15 } },
      { time: "11:00", name: "Fundació Joan Miró", note: "Jardim de esculturas no terraço", next: { mode: "transit", minutes: 20 } },
      { time: "13:30", name: "La Cova Fumada", note: "Almoço — prove a bomba, criada ali", next: { mode: "walk", minutes: 8 } },
      { time: "16:30", name: "Praia da Barceloneta", note: "Fim de tarde à beira-mar" },
    ],
  },
];


// ROTEIROS PRONTOS
export const readyTrips = [
  { city: "Barcelona", country: "Espanha", days: 5, pace: "Equilibrado", likes: "Gaudí, tapas, praia", color: "#e8590c" },
  { city: "Buenos Aires", country: "Argentina", days: 4, pace: "Tranquilo", likes: "Parrilla, tango, livrarias", color: "#1971c2" },
  { city: "Rio de Janeiro", country: "Brasil", days: 4, pace: "Intenso", likes: "Praias, trilhas, samba", color: "#2f9e44" },
  { city: "Tóquio", country: "Japão", days: 7, pace: "Intenso", likes: "Templos, ramen, neon", color: "#c2255c" },
];