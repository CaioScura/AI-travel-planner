// mapa ilustrado de Barcelona (hero e cartão do Exemplo), estilo mapa "flat"
import { Coffee, Landmark, TreeDeciduous, Umbrella, Utensils, type LucideIcon } from "lucide-react";
import { mapLegend } from "@/app/lib/content";
import styles from "./MapBackground.module.scss";

const COLORS = {
  land: "#f2f1ee",
  block: "#e8e7e3",
  park: "#dcebd6",
  parkDark: "#c9e0c1",
  parkLabel: "#3b8a3b",
  water: "#d3e3f5",
  waterLabel: "#5b7fb0",
  pier: "#f7f7f5",
  avenue: "#fbe7a1",
  avenueCasing: "#f1d27a",
  district: "#9a978f",
  street: "#8a8781",
  route: "#1a73e8",
};

const [ATTRACTION, CAFE, FOOD] = mapLegend.map((l) => l.color);

// ---------- quarteirões do Eixample: quadrados com as esquinas cortadas ("xamfrans") ----------
const BLOCK = 100;
const STREET = 24;
const CHAMFER = 16;
const PITCH = BLOCK + STREET;

function chamferedBlock(x: number, y: number) {
  const s = BLOCK;
  const c = CHAMFER;
  return `M${x + c} ${y}H${x + s - c}L${x + s} ${y + c}V${y + s - c}L${x + s - c} ${y + s}H${x + c}L${x} ${y + s - c}V${y + c}Z`;
}

const BLOCKS = Array.from({ length: 11 }, (_, col) =>
  Array.from({ length: 7 }, (_, row) => chamferedBlock(-40 + col * PITCH, -40 + row * PITCH)),
).flat();

// ---------- vias ----------
const DIAGONAL = "M-20 560 L1220 205"; // Av. Diagonal
const PASSEIG = "M565 -20 L565 740"; // Passeig de Gràcia
const COAST_ROAD = "M-20 720 L1220 600"; // via da orla
const RAIL = "M-20 752 L1220 632";
const SEA = "M-20 770 L1220 650 L1220 1020 L-20 1020 Z";

// ---------- rota do dia: curvas suaves (em cada parada, entrada e saída alinhadas) ----------
const ROUTE =
  "M263 248 C280 300 390 255 438 225 C502 185 660 326 730 382 C790 430 800 570 750 615";

const STOPS = [
  { x: 263, y: 248, color: ATTRACTION, text: "#ffffff" },
  { x: 438, y: 225, color: ATTRACTION, text: "#ffffff" },
  { x: 730, y: 382, color: CAFE, text: "#1f1f1f" }, // amarelo pede número escuro
  { x: 750, y: 615, color: FOOD, text: "#ffffff" },
];

// ---------- pontos de interesse ----------
type Poi = { x: number; y: number; icon: LucideIcon; color: string; label?: string };

const POIS: Poi[] = [
  { x: 150, y: 200, icon: Coffee, color: "#b06000", label: "Café del Centre" },
  { x: 670, y: 125, icon: Utensils, color: "#d93025", label: "Bar Mut" },
  { x: 455, y: 395, icon: Landmark, color: ATTRACTION, label: "Fundació Tàpies" },
  { x: 625, y: 478, icon: Landmark, color: ATTRACTION, label: "Museu Picasso" },
  { x: 830, y: 355, icon: Landmark, color: ATTRACTION, label: "Arc de Triomf" },
  { x: 360, y: 610, icon: Utensils, color: "#d93025", label: "Mercat de la Boqueria" },
  { x: 205, y: 660, icon: Coffee, color: "#b06000", label: "Café de l'Òpera" },
  { x: 1040, y: 625, icon: Umbrella, color: ATTRACTION, label: "Platja de la Barceloneta" },
  { x: 980, y: 170, icon: TreeDeciduous, color: COLORS.parkLabel },
  { x: 990, y: 520, icon: TreeDeciduous, color: COLORS.parkLabel },
];

const METROS = [
  { x: 350, y: 310, label: "Diagonal" },
  { x: 590, y: 420, label: "Pg. de Gràcia" },
  { x: 105, y: 500, label: "Rocafort" },
  { x: 640, y: 545, label: "Jaume I" },
];

// árvores (bolinhas mais escuras) dentro dos parques
const TREES = [
  [880, 40], [1120, 60], [1010, 250], [900, 250], [1150, 240], [1060, 110],
  [880, 450], [1070, 570], [930, 600], [200, 350], [255, 405],
];

//contorno claro nos rótulos (lê bem em cima das ruas)
const labelHalo = {
  paintOrder: "stroke" as const,
  stroke: COLORS.land,
  strokeWidth: 4,
  strokeLinejoin: "round" as const,
};


type MapBackgroundProps = {
  playOnView?: boolean;
};


export function MapBackground({ playOnView }: MapBackgroundProps) {
  return (
    <div aria-hidden className={styles.root} data-wait={playOnView || undefined}>
      <svg
        className={styles.svg}
        viewBox="0 0 1200 1000"
        preserveAspectRatio="xMidYMid slice"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* 1. Terreno + quarteirões (as ruas são o espaço entre eles) */}
        <rect width="1200" height="1000" fill={COLORS.land} />
        <g fill={COLORS.block}>
          {BLOCKS.map((d) => <path key={d} d={d} />)}
        </g>

        {/* 2. Parques */}
        <g fill={COLORS.park}>
          {/* Parc Güell */}
          <path d="M800 -10 L1210 -10 L1210 300 L840 300 C815 300 800 285 800 260 Z" />
          {/* Parc de la Ciutadella */}
          <path d="M840 420 L1100 405 L1112 610 L852 622 Z" />
          {/* praça pequena */}
          <rect x="170" y="320" width="110" height="110" rx="14" />
        </g>
        <path d="M860 70 C920 130 1000 95 1060 150 S1150 230 1210 205" stroke="#ffffff" strokeOpacity="0.7" strokeWidth="3" strokeDasharray="2 9" strokeLinecap="round" fill="none" />
        <g fill={COLORS.parkDark}>
          {TREES.map(([x, y]) => <circle key={`${x}-${y}`} cx={x} cy={y} r="10" />)}
        </g>
        <ellipse cx="1040" cy="470" rx="42" ry="22" fill={COLORS.water} />

        {/* 3. Avenidas (amarelas) */}
        <g fill="none">
          <path d={DIAGONAL} stroke={COLORS.avenueCasing} strokeWidth="30" />
          <path d={DIAGONAL} stroke={COLORS.avenue} strokeWidth="24" />
          <path d={PASSEIG} stroke={COLORS.avenueCasing} strokeWidth="24" />
          <path d={PASSEIG} stroke={COLORS.avenue} strokeWidth="18" />
        </g>

        {/* 4. Orla: via, trilho, mar e píeres do porto */}
        <path d={COAST_ROAD} stroke="#ffffff" strokeWidth="26" fill="none" />
        <path d={RAIL} stroke="#c4c2bd" strokeWidth="2" strokeDasharray="14 10" fill="none" />
        <path d={SEA} fill={COLORS.water} />
        <g fill={COLORS.pier} stroke="#dddcd8">
          <path d="M360 800 h24 v140 h100 v24 h-124 Z" />
          <rect x="180" y="800" width="22" height="90" />
        </g>

        {/* 5. Rótulos de bairros, vias, parques e mar */}
        <g fill={COLORS.district} fontSize="15" fontWeight="600" style={labelHalo}>
          <text x="80" y="262">Gràcia</text>
          <text x="320" y="472">Eixample</text>
          <text x="660" y="592">El Born</text>
          <text x="860" y="588">Barceloneta</text>
        </g>
        <g fill={COLORS.street} fontSize="13" style={labelHalo}>
          <text x="20" y="540" transform="rotate(-16 20 540)">Av. Diagonal</text>
          <text x="582" y="700" transform="rotate(90 582 700)">Passeig de Gràcia</text>
          <text x="20" y="704">Gran Via</text>
        </g>
        <g fill={COLORS.parkLabel} fontSize="14" style={labelHalo}>
          <text x="935" y="215">Parc Güell</text>
          <text x="935" y="565">Parc de la Ciutadella</text>
        </g>
        <text x="600" y="900" textAnchor="middle" fill={COLORS.waterLabel} fontSize="18" fontStyle="italic">Mar Mediterrani</text>

        {/* 6. Pontos de interesse: ícone numa bolinha branca + nome */}
        {POIS.map(({ x, y, icon: Icon, color, label }) => (
          <g key={`${x}-${y}`}>
            <circle cx={x} cy={y} r="14" fill="#ffffff" stroke="#e2e0db" />
            <Icon x={x - 8} y={y - 8} width={16} height={16} color={color} strokeWidth={2.2} />
            {label && (
              <text x={x + 22} y={y + 5} fontSize="14" fill={color} style={labelHalo}>{label}</text>
            )}
          </g>
        ))}

        {/* 7. Estações de metrô */}
        {METROS.map(({ x, y, label }) => (
          <g key={label}>
            <rect x={x - 11} y={y - 11} width="22" height="22" rx="5" fill="#3c4043" />
            <text x={x} y={y + 5} textAnchor="middle" fontSize="13" fontWeight="700" fill="#ffffff">M</text>
            <text x={x + 18} y={y + 5} fontSize="12" fill={COLORS.street} style={labelHalo}>{label}</text>
          </g>
        ))}

        {/* 8. Rota "desenhada" na entrada */}
        <path
          d={ROUTE} pathLength={1} strokeDasharray="1"
          className={styles.route}
          stroke={COLORS.route} strokeWidth="5" strokeLinecap="round" fill="none"
        />

        {/* 9. Paradas numeradas (cor = tipo da parada, igual à legenda) */}
        {STOPS.map((s, i) => (
          <g key={i} transform={`translate(${s.x} ${s.y})`}>
            <g className={styles.pin}
              style={{ animationDelay: `${1 + i * 0.5}s`, transformBox: "fill-box", transformOrigin: "center" }}>
              <circle r="18" fill={s.color} stroke="#ffffff" strokeWidth="4" />
              <text y="5" textAnchor="middle" fontSize="15" fontWeight="700" fill={s.text}>{i + 1}</text>
            </g>
          </g>
        ))}
      </svg>
    </div>
  );
}
