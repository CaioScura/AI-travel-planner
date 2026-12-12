import { CircleHelp, Map as MapIcon, Route } from "lucide-react";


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
  { label: "Como funciona", href: "#como-funciona", icon: Route },
  { label: "Exemplo", href: "#exemplo", icon: MapIcon },
  { label: "Dúvidas", href: "#duvidas", icon: CircleHelp },
];


// HERO: textos do painel e valores iniciais do formulário
export const hero = {
  title: ["Diga o destino, ", "a gente traça o caminho."], // cada item = uma linha
  lead: "Um roteiro do seu dia a dia, com seus interesses e no seu ritmo.",
  // valores iniciais (mesmos ids do planejador: INTERESTS e PACES)
  form: { to: "Barcelona", days: 5, interests: ["food", "culture"], pace: "balanced" },
};

// legenda do mapa: cor de cada tipo de parada (as mesmas cores do sistema)
export const mapLegend = [
  { label: "Atração", color: "#1a73e8" },
  { label: "Café", color: "#fbbc04" },
  { label: "Comida", color: "#ea4335" },
];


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
  note: string; // frase curta embaixo do nome
};

export type ExampleDay = {
  label: string;
  area: string;
  stops: ExampleStop[];
};

// cabeçalho do roteiro de exemplo
export const exampleTrip = {
  city: "Roteiro",
  meta: "12–16 mar · Sozinho · Ritmo tranquilo",
};

export const exampleRequest =
  'Pedido: "5 dias em Barcelona, quero comida local, visitar parques e museus".';

export const exampleDays: ExampleDay[] = [
  {
    label: "Dia 1",
    area: "Eixample",
    stops: [
      { time: "09:00", name: "Sagrada Família", note: "Arquitetura que faz olhar para cima." },
      { time: "11:30", name: "La Pedrera", note: "O terraço com as chaminés de Gaudí." },
      { time: "12:30", name: "Casa Batlló", note: "A fachada de escamas no Passeig de Gràcia." },
    ],
  },
  {
    label: "Dia 2",
    area: "Gótico e El Born",
    stops: [
      { time: "09:00", name: "Mercat de Messi", note: "Frutas, jamón e café no balcão." },
      { time: "11:30", name: "Museu Picasso", note: "Os primeiros anos do pintor, em palácios góticos." },
      { time: "13:30", name: "El Xampanyet", note: "Cava e tapas num bar de 1929." },
    ],
  },
  {
    label: "Dia 3",
    area: "Montjuïc",
    stops: [
      { time: "09:30", name: "Castelo de Montjuïc", note: "Vista do porto e da cidade inteira." },
      { time: "11:00", name: "Fundació Joan Miró", note: "Cores fortes num prédio todo branco." },
      { time: "16:30", name: "Praia da Barceloneta", note: "Fim de tarde na areia." },
    ],
  },
  {
    label: "Dia 4",
    area: "Gràcia",
    stops: [
      { time: "09:30", name: "Park Güell", note: "Os mosaicos de Gaudí com a cidade ao fundo." },
      { time: "13:30", name: "La Pubilla", note: "Menu do dia de mercado, como os locais." },
      { time: "17:00", name: "Bunkers del Carmel", note: "O pôr do sol mais bonito da cidade." },
    ],
  },
  {
    label: "Dia 5",
    area: "Sitges",
    stops: [
      { time: "10:00", name: "Trem para Sitges", note: "Uns 40 minutos pela costa." },
      { time: "11:00", name: "Centro histórico", note: "Ruas brancas e a igreja sobre o mar." },
      { time: "13:30", name: "Almoço na orla", note: "Peixe grelhado de frente para a praia." },
    ],
  },
];



// DÚVIDAS
export const faq = [
  {
    question: "Preciso ter um destino em mente?",
    answer:
      "Não. Conte quando quer viajar, seu orçamento e o tipo de experiência que procura. O Kamino pode ajudar você a encontrar um ponto de partida.",
  },
  {
    question: "É de graça? Preciso criar uma conta?",
    answer: "É gratuito e sem cadastro: é só dizer o destino e traçar o roteiro.",
  },
  {
    question: "Posso mudar o roteiro depois?",
    answer: "Sim. Troque lugares, ajuste o ritmo ou peça novas ideias. O plano acompanha você.",
  },
  {
    question: "Onde meu roteiro fica salvo?",
    answer:
      "No seu próprio navegador. Ele continua lá quando você volta, mas não aparece em outro aparelho e some se os dados do navegador forem apagados.",
  },
  {
    question: "De onde vêm as sugestões?",
    answer:
      "Elas são geradas por inteligência artificial (Google Gemini) a partir do que você contou. A IA pode errar, então vale conferir os lugares antes de ir.",
  },
  {
    question: "Como os trajetos são calculados?",
    answer: "As rotas entre as paradas são calculadas a pé, sobre os mapas abertos do OpenStreetMap.",
  },
  {
    question: "O Kamino faz reservas por mim?",
    answer:
      "Não. O roteiro ajuda no planejamento. Confirme preços, horários e disponibilidade diretamente com cada estabelecimento antes de reservar.",
  },
];


// ROTEIROS PRONTOS
// export const readyTrips = [
//   { city: "Barcelona", country: "Espanha", days: 5, pace: "Equilibrado", likes: "Gaudí, tapas, praia", color: "#e8590c" },
//   { city: "Buenos Aires", country: "Argentina", days: 4, pace: "Tranquilo", likes: "Parrilla, tango, livrarias", color: "#1971c2" },
//   { city: "Rio de Janeiro", country: "Brasil", days: 4, pace: "Intenso", likes: "Praias, trilhas, samba", color: "#2f9e44" },
//   { city: "Tóquio", country: "Japão", days: 7, pace: "Intenso", likes: "Templos, sushi, tecnologia", color: "#c2255c" },
// ];