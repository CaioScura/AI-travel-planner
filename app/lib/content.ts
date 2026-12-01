
export const siteConfig = {
  name: "Kamino",
  tagline: "AI travel planner",
  logo: "/images/logo/logo.svg", // ícone da aba do navegador
  logoWithName: "/images/logo/logo.png", // logo das páginas (ícone + nome)
  logoNameOnly: "/images/logo/nome.png",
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


export const steps = [
  {
    title: "Preencha o bilhete",
    text: "Para onde, quando, com quem e o que você curte. Escreva do seu jeito.",
    color: "#1a73e8", // azul
    onColor: "#ffffff", // cor do número dentro da bolinha
  },
  {
    title: "A gente monta o roteiro",
    text: "Paradas por dia, agrupadas por bairro, na ordem que faz sentido a pé.",
    color: "#fbbc04", // amarelo
    onColor: "#1f1f1f", // amarelo pede número escuro
  },
  {
    title: "Ajuste no mapa",
    text: "Troque, remova ou peça um dia mais leve. O caminho se recalcula na hora.",
    color: "#ea4335", // vermelho
    onColor: "#ffffff",
  },
];



// EXEMPLO (seção "Barcelona em 5 dias")
export type ExampleStop = {
  time: string;
  name: string;
  next: string; // como chegar na próxima parada (ou o que fazer, na última)
  transit?: boolean; // true = transporte público (fica destacado)
};

export type ExampleDay = {
  label: string;
  area: string;
  summary: string; // aparece com o dia fechado
  details: string; // aparece com o dia aberto
  stops: ExampleStop[];
};

export const exampleRequest =
  'Pedido: "5 dias em Barcelona, quero comida local, visitar parques e museus".';

export const exampleDays: ExampleDay[] = [
  {
    label: "Dia 1",
    area: "Eixample",
    summary: "4 paradas · metrô",
    details: "3,2 km a pé",
    stops: [
      { time: "09:00", name: "Sagrada Família", next: "metrô L5", transit: true },
      { time: "11:30", name: "La Pedrera", next: "6 min a pé" },
      { time: "12:30", name: "Casa Batlló", next: "metrô L3", transit: true },
      { time: "14:00", name: "Can Solé", next: "almoço" },
    ],
  },
  {
    label: "Dia 2",
    area: "Gótico e El Born",
    summary: "4 paradas",
    details: "2,4 km a pé",
    stops: [
      { time: "09:00", name: "Mercat de la Boqueria", next: "8 min a pé" },
      { time: "10:00", name: "Catedral de Barcelona", next: "10 min a pé" },
      { time: "11:30", name: "Museu Picasso", next: "5 min a pé" },
      { time: "13:30", name: "El Xampanyet", next: "almoço" },
    ],
  },
  {
    label: "Dia 3",
    area: "Montjuïc",
    summary: "4 paradas · teleférico",
    details: "2,8 km a pé",
    stops: [
      { time: "09:30", name: "Castelo de Montjuïc", next: "15 min a pé" },
      { time: "11:00", name: "Fundació Joan Miró", next: "teleférico", transit: true },
      { time: "13:30", name: "La Cova Fumada", next: "8 min a pé" },
      { time: "16:30", name: "Praia da Barceloneta", next: "pôr do sol" },
    ],
  },
];

// os dias que não aparecem na lista
export const exampleMore = { label: "+ 2 dias", areas: "Gràcia · Sitges" };



// ROTEIROS PRONTOS
export const readyTrips = [
  { city: "Barcelona", country: "Espanha", days: 5, pace: "Equilibrado", likes: "Gaudí, tapas, praia", color: "#e8590c" },
  { city: "Buenos Aires", country: "Argentina", days: 4, pace: "Tranquilo", likes: "Parrilla, tango, livrarias", color: "#1971c2" },
  { city: "Rio de Janeiro", country: "Brasil", days: 4, pace: "Intenso", likes: "Praias, trilhas, samba", color: "#2f9e44" },
  { city: "Tóquio", country: "Japão", days: 7, pace: "Intenso", likes: "Templos, ramen, neon", color: "#c2255c" },
];