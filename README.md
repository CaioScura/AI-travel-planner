# ✈️ Kamino — AI Travel Planner

**Diga o destino, a gente traça o caminho.**

O **Kamino** é uma aplicação web que transforma um destino e algumas preferências em um roteiro de viagem dia a dia, gerado por IA e desenhado em um mapa interativo.

O objetivo é unir uma experiência intuitiva, um design de interface moderno, mapas interativos e recomendações com IA em uma experiência fluida de planejamento de viagens.

## 🌍 Visão Geral

Planejar uma viagem costuma envolver pesquisar destinos, comparar atividades, organizar horários e lidar com preferências espalhadas por várias plataformas.

O Kamino simplifica tudo em um único fluxo:

1. **Escolha o destino** — busque uma cidade, estado ou país, ou clique em qualquer ponto do mapa.
2. **Defina suas preferências** — duração, quem vai, orçamento, interesses, ritmo e observações livres.
3. **Receba o roteiro** — o Google Gemini planeja cada dia, cada parada é localizada no mapa e o caminho a pé entre elas é desenhado rua por rua.
4. **Ajuste e compartilhe** — reordene, remova ou adicione paradas e envie o roteiro por link.

Este é um projeto de portfólio, com foco em Engenharia Front-end, UI/UX Design, acessibilidade e experiências web interativas.

## ✨ Funcionalidades

### ✅ Implementadas

#### 🏠 Landing Page
A landing segue a metáfora da viagem: mapas, paradas numeradas, rotas pontilhadas e bilhetes.

- **Hero** — mapa ilustrado de Barcelona em tela cheia (SVG próprio: quarteirões do Eixample, parques, mar, pontos de interesse e uma rota que se desenha sozinha) com um painel branco à direita:
  - formulário com destino, quantidade de dias, ritmo e interesses (etiquetas marcáveis), usando as mesmas opções do planejador;
  - ao enviar, o bilhete "rasga" e o planejador abre já preenchido com essas escolhas;
  - legenda do mapa, chips de navegação no estilo Google Maps e uma bússola com animação no hover.
- **Barra flutuante** — aparece quando o hero sai da tela, com entrada em mola e itens em cascata.
- **Como funciona** — três paradas numeradas ligadas por uma linha pontilhada, cada uma com uma mini prévia.
- **Exemplo** — roteiro de 5 dias em Barcelona em abas acessíveis (setas, Home/End), ao lado do mesmo mapa ilustrado, que só anima quando entra na tela.
- **Dúvidas** — perguntas em acordeão (`<details>` nativo, uma aberta por vez) com uma rota vertical cujas bolinhas se preenchem ao abrir.
- **Última chamada** — bilhete de embarque sobre um fundo cor de mar com ondas no topo.
- **Rodapé** — links, créditos dos serviços usados e LinkedIn do autor.
- Animações de entrada com um componente `Reveal` (IntersectionObserver) e respeito a `prefers-reduced-motion`.

#### 🧭 Escolha do Destino (`/planejar`)
- Busca enquanto você digita por cidades, estados e países.
- Clique em qualquer ponto do mapa para identificar a cidade mais próxima e defini-la como destino.
- Localização do usuário opcional (geolocalização do navegador), exibida como um ponto no mapa e enviada à IA como origem da viagem.
- Indicador de etapas no topo (Destino → Preferências → Roteiro); no celular, o painel vira uma gaveta com três alturas.

#### 🎛️ Preferências da Viagem
- Duração de 1 a 14 dias.
- Quem vai: sozinho, casal, amigos ou família.
- Orçamento por pessoa: econômico, médio ou conforto.
- Interesses: comida, cultura e museus, história, natureza, vida noturna e compras.
- Ritmo: tranquilo (2–3 paradas/dia), equilibrado (4–5 paradas/dia) ou intenso.
- Observações livres (até 500 caracteres) para qualquer outro desejo do viajante.

#### 🤖 Roteiros Gerados por IA
- Roteiros gerados pelo **Google Gemini** com saída em JSON estruturado.
- Respostas validadas com **Zod**; respostas fora do formato são refeitas automaticamente.
- Modelo reserva, mais leve, quando o principal está sobrecarregado ou demora demais.
- Mensagens de erro amigáveis para limite de cota, sobrecarga e tempo esgotado.
- A geração pode ser cancelada, e o botão "Gerar outra versão" pede um novo roteiro com as mesmas escolhas.

#### 🗒️ Roteiro
- Abas por dia, com horário, duração, categoria e faixa de preço de cada parada, e a distância total a pé do dia.
- Cartão da parada selecionada no mapa, com link para abri-la no Google Maps.
- **Modo de edição** com botões de cancelar e salvar alterações:
  - reordenar paradas arrastando (mouse ou toque) ou pelo teclado (setas ↑/↓ na alça); os horários ficam nas posições;
  - remover paradas;
  - adicionar paradas buscando lugares perto das paradas do dia ("café", "praia", "templo"…).
- O roteiro fica salvo no navegador (`localStorage`) e é restaurado ao voltar.

#### 🔗 Compartilhar por Link (`/roteiro`)
- O roteiro inteiro é comprimido (`CompressionStream`, nativo do navegador) e vai no próprio link, depois do `#` — não precisa de servidor nem banco de dados.
- No celular abre a folha de compartilhar do sistema; no computador, o link é copiado.
- Quem recebe vê o roteiro no mapa e pode salvá-lo no próprio navegador; links alterados ou incompletos são recusados pela validação com Zod.

#### 🗺️ Mapa Interativo
- Mapa **MapLibre GL** com tiles gratuitos do **OpenFreeMap**, recolorido com uma paleta parecida com a do Google Maps.
- Pins coloridos por categoria para cada parada (atração, comida, café, hospedagem, transporte).
- A câmera voa até o destino e enquadra as paradas do dia selecionado.
- **Rotas a pé** reais entre as paradas, com tempo e distância de cada trecho (Valhalla); trechos longos ficam destacados.
- Paradas sugeridas pela IA que não são encontradas no mapa ficam fora do roteiro.

#### 🔒 Proteções no Servidor
- As chaves de API ficam no servidor — todas as chamadas externas passam pelas rotas de API do Next.js.
- Limite de pedidos por IP na geração de roteiros e no cálculo de rotas.
- Validação dos dados recebidos em todas as rotas de API.
- Os pedidos de rota entram em uma fila (no máximo 1 por segundo, como exige o servidor público do Valhalla) e ficam em cache na memória.

### 🧩 Planejadas
- Refinar o roteiro a partir do feedback do usuário.
- Contas de usuário, várias viagens salvas e lugares favoritos (exige autenticação e banco de dados).

## 🛠️ Tecnologias

| Tecnologia | Uso |
|---|---|
| [Next.js 16](https://nextjs.org/) (App Router, Turbopack) | Framework, rotas e rotas de API |
| React 19 | Interface baseada em componentes |
| TypeScript | Tipagem e código fácil de manter |
| [Sass](https://sass-lang.com/) (SCSS Modules) | Estilização: design system próprio com tokens, funções e mixins |
| [MapLibre GL](https://maplibre.org/) + [react-map-gl](https://visgl.github.io/react-map-gl/) | Mapa vetorial interativo |
| [OpenFreeMap](https://openfreemap.org/) | Tiles e estilos de mapa gratuitos (sem chave de API) |
| [Photon](https://photon.komoot.io/) (OpenStreetMap) | Busca de lugares, geocodificação reversa, lugares próximos e localização de cada parada |
| [Valhalla](https://valhalla.github.io/valhalla/) (servidor público da FOSSGIS) | Rotas a pé entre as paradas |
| [Google Gemini](https://ai.google.dev/) (`@google/genai`) | Geração dos roteiros |
| [Zod](https://zod.dev/) | Validação das respostas da IA, dos links compartilhados e geração do JSON Schema |
| lucide-react | Ícones da interface |
| react-icons | Ícones de marcas (LinkedIn) |
| Geist | Tipografia |

Ainda planejados: PostgreSQL + Prisma para persistência, autenticação e deploy.

## 🏗️ Arquitetura

```text
app/
├── (marketing)/page.tsx        Landing page
├── (app)/
│   ├── layout.tsx              Layout do planejador: mapa + cabeçalho + PlannerProvider
│   ├── planejar/page.tsx       Planejamento: destino → preferências → roteiro
│   └── roteiro/page.tsx        Roteiro aberto a partir de um link compartilhado
├── (dev)/styleguide/           Vitrine do design system (só para desenvolvimento)
│
├── api/                        Rotas de API (rodam só no servidor)
│   ├── geocode/search          GET  — busca cidades, estados e países (Photon)
│   ├── geocode/reverse         GET  — ponto no mapa → cidade (Photon)
│   ├── geocode/nearby          GET  — lugares perto de um ponto, para adicionar paradas (Photon)
│   ├── trips/generate          POST — preferências → Gemini → Photon → Trip
│   └── route                   POST — caminho a pé entre as paradas (Valhalla)
│
├── components/
│   ├── landing/                Hero, StickyNav, HowItWorks, ExampleDays/ExampleMap, Faq,
│   │                           FinalTicket, Ticket, TearForm, Section, Footer
│   ├── map/                    TripMap, pins, linha da rota, câmera, localização do usuário,
│   │                           card de destino, MapBackground (mapa ilustrado em SVG)
│   ├── planner/                PlannerProvider (estado), painel/gaveta, etapas, busca de destino,
│   │                           preferências, roteiro, edição de paradas, compartilhar
│   └── ui/                     Button, IconButton, GlassPanel, SearchField, Notice, Logo, Reveal
│
├── styles/                     Design system em SCSS
│   ├── abstracts/              Tokens (cores, espaços, raios, sombras) + funções e mixins
│   ├── base/                   Reset, variáveis CSS e tipografia
│   ├── animations/             Keyframes e regra de movimento reduzido
│   └── main.scss               Ponto de entrada global
│
└── lib/
    ├── content.ts              Textos e dados da landing (hero, passos, exemplo, dúvidas)
    ├── ai/                     Cliente do Gemini, prompt e schema Zod
    ├── geo/                    Geocodificação, rotas, estilo do mapa, enquadramento, localização
    ├── trip/                   Tipos, preferências, validação, montagem e edição do roteiro,
    │                           salvamento local, link compartilhado, roteiro de exemplo
    └── rate-limit.ts           Limite de pedidos por IP, em memória

scripts/copy-maplibre-worker.mjs   Copia o worker do MapLibre para public/ (postinstall)
```

### Fluxo de geração do roteiro

```text
Navegador ──POST /api/trips/generate──▶ limite por IP ▶ valida o pedido
                                              │
                                              ▼
                                 Gemini (JSON estruturado, conferido pelo Zod)
                                 devolve os dias e o nome de cada parada
                                              │
                                              ▼
                           Photon encontra as coordenadas de cada parada
                           (busca num raio de ~110 km do destino)
                                              │
                                              ▼
                                Trip { days, activities, coordinates }
                                              │
Navegador ◀───────────────────────────────────┘
   │
   ├──POST /api/route (por dia)──▶ Valhalla ──▶ caminho a pé + tempo/distância de cada trecho
   └──localStorage ◀── roteiro salvo · link /roteiro#r=… ◀── roteiro comprimido
```

## 🚀 Como Rodar

### Pré-requisitos
- Node.js 20+
- Uma chave gratuita do Gemini, criada no [Google AI Studio](https://aistudio.google.com/apikey)

### Instalação

```bash
git clone https://github.com/CaioScura/AI-travel-planner.git
cd AI-travel-planner
npm install          # também copia o worker do MapLibre para public/
cp .env.example .env.local
```

Preencha o `.env.local`:

| Variável | Obrigatória | Descrição |
|---|---|---|
| `GEMINI_API_KEY` | Sim | Chave da API do Gemini |
| `GEMINI_MODEL` | Não | Modelo principal (padrão: `gemini-3.8-flash`) |
| `GEMINI_FALLBACK_MODEL` | Não | Modelo mais leve, usado quando o principal está sobrecarregado (padrão: `gemini-3.5-flash-lite`) |
| `ROUTING_URL` | Não | Servidor do Valhalla (padrão: `https://valhalla1.openstreetmap.de`) |
| `GEOCODER_URL` | Não | Servidor do Photon (padrão: `https://photon.komoot.io`) |

> ⚠️ Nunca faça commit do `.env.local` — ele está no `.gitignore`.

### Scripts

| Comando | Descrição |
|---|---|
| `npm run dev` | Inicia o servidor de desenvolvimento em http://localhost:3000 |
| `npm run build` | Gera o build de produção |
| `npm run start` | Roda o build de produção |
| `npm run lint` | Roda o ESLint |

## 🎯 Objetivos do Projeto

Este projeto busca demonstrar, na prática:

- Construção de aplicações modernas com React, Next.js e TypeScript.
- Criação de componentes de interface reutilizáveis, escaláveis e fáceis de manter.
- Interfaces responsivas e acessíveis.
- Fluxos de usuário complexos e interativos.
- Integração com APIs de terceiros e serviços de IA.
- Gerenciamento de estado e operações assíncronas.
- Bancos de dados relacionais e arquiteturas baseadas em API.
- Tratamento de estados de carregamento, erro e vazio.
- Boas práticas de performance e qualidade de código no front-end.
- Deploy e documentação de uma aplicação pensada para produção.

## 🗺️ Roadmap

- [x] **Fase 1 — Planejamento e UI/UX**
  - Definir os fluxos do usuário e os requisitos da aplicação.
  - Criar o design system (paleta parecida com a do Google Maps, painéis sobre o mapa).
  - Desenhar a landing page e a experiência de criação de viagem.
  - Redesenhar a landing com a identidade Kamino (mapa ilustrado, paradas, bilhetes).

- [x] **Fase 2 — Base do Front-end**
  - Configurar Next.js e TypeScript.
  - Migrar a estilização de Tailwind CSS para SCSS Modules com design system próprio.
  - Criar componentes de interface reutilizáveis.
  - Implementar layouts responsivos e navegação.
  - Desenvolver o fluxo de criação (destino → preferências → roteiro).

- [x] **Fase 3 — Experiência de Planejamento**
  - [x] Tela do roteiro com abas por dia e lista de paradas.
  - [x] Mapa interativo com pins, câmera e localização do usuário.
  - [x] Rotas a pé entre as paradas.
  - [x] Editar, remover, adicionar e reordenar (arrastar) paradas.
  - [x] Salvar o roteiro no navegador e compartilhar por link.

- [ ] **Fase 4 — Integração com IA**
  - [x] Conectar o Google Gemini.
  - [x] Gerar roteiros personalizados (grupo, orçamento, interesses, ritmo).
  - [x] Validar as respostas estruturadas da IA com Zod.
  - [x] Gerar outra versão; modelo reserva em caso de sobrecarga.
  - [ ] Refinar o roteiro a partir do feedback do usuário.

- [ ] **Fase 5 — Backend e Persistência**
  - Configurar PostgreSQL e Prisma.
  - Implementar autenticação.
  - Salvar e gerenciar várias viagens e preferências por usuário.

- [ ] **Fase 6 — Qualidade e Deploy**
  - Implementar testes automatizados.
  - Revisar acessibilidade e performance.
  - Levar o limite de pedidos e os caches para um armazenamento compartilhado (deploy com várias instâncias).
  - Fazer o deploy da aplicação.

## 🔒 Segurança e Confiabilidade

Já implementado:

- Chaves e segredos ficam no servidor (`.env.local`, usados só nas rotas de API).
- Todas as rotas de API validam os dados recebidos (coordenadas, duração, interesses, grupo, orçamento, tamanho das observações).
- A resposta da IA é validada com Zod antes de ser usada.
- Roteiros vindos de links compartilhados são validados com Zod e têm tamanho máximo, já que o link vem de fora.
- Limite de pedidos por IP nas rotas de IA e de rotas a pé.
- Tempo limite, novas tentativas e modelo reserva para o provedor de IA.
- Respeito aos serviços públicos do OpenStreetMap: `User-Agent` identificado, fila de pedidos e cache.

Planejado:

- Autenticação, autorização e proteção dos dados de viagem de cada usuário.
- Limite de pedidos persistente (o atual fica na memória do servidor).

## 🧪 Testes

Ainda não há testes automatizados. As áreas planejadas são:

- Testes de componentes da interface.
- Testes de validação de formulários e de fluxos do usuário.
- Testes das rotas de API (validação, limite de pedidos, tratamento de erros).
- Geração e edição de roteiros, e codificação/decodificação do link compartilhado.
- Testes end-to-end da experiência principal de planejamento.

## 📌 Status do Projeto

**Status:** Em desenvolvimento

O fluxo completo já funciona de ponta a ponta: escolher o destino, definir as preferências, gerar o roteiro com IA, explorá-lo no mapa com as rotas a pé, editá-lo e compartilhá-lo por link. Os próximos passos são refinar o roteiro com feedback, contas de usuário com persistência no servidor e deploy.

## 🔮 Melhorias Futuras

Possíveis melhorias:

- Conversão de moeda e controle do orçamento da viagem.
- Previsão do tempo para os destinos planejados.
- Planejamento colaborativo.
- Rotas de transporte público e de carro, e otimização de rotas.
- Suporte a vários idiomas.
- Exportação do roteiro em PDF.
- Integração com calendário.

## 👨‍💻 Autor

Desenvolvido por [Caio Scura](https://github.com/CaioScura) como projeto pessoal de portfólio, para explorar desenvolvimento web moderno, Engenharia Front-end e aplicações com IA.

[Portfólio](https://caio-scura-dev.vercel.app/) · [LinkedIn](https://www.linkedin.com/in/caio-scura/) · [GitHub](https://github.com/CaioScura)

---

**Planeje melhor. Explore mais. Viaje melhor.** ✈️
