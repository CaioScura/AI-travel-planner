// mapa ilustrado de fundo da landing (Barcelona), estilo mapa "flat"
import styles from "./MapBackground.module.scss";

const COLORS = {
  land: "#f3f2ef",
  block: "#e8e7e3",
  park: "#dcebd6",
  parkLabel: "#3b8a3b",
  water: "#d3e3f5",
  waterLabel: "#5b7fb0",
  sand: "#f1e4c3",
  avenue: "#fbe7a1",
  avenueCasing: "#f1d27a",
  label: "#a9a6a0",
  route: "#1a73e8",
};

// Eixample: a malha de quarteirões quadrados com as esquinas cortadas ("xamfrans")
const BLOCK = 112; // lado do quarteirão
const STREET = 22; // largura da rua entre eles
const CHAMFER = 18; // tamanho do corte na esquina
const PITCH = BLOCK + STREET;

function chamferedBlock(x: number, y: number) {
  const s = BLOCK;
  const c = CHAMFER;
  return `M${x + c} ${y}H${x + s - c}L${x + s} ${y + c}V${y + s - c}L${x + s - c} ${y + s}H${x + c}L${x} ${y + s - c}V${y + c}Z`;
}

// a malha passa um pouco das bordas porque fica levemente girada
const BLOCKS = Array.from({ length: 16 }, (_, col) =>
  Array.from({ length: 9 }, (_, row) => chamferedBlock(-200 + col * PITCH, -200 + row * PITCH)),
).flat();

// Av. Diagonal: corta a malha na diagonal
const DIAGONAL = "M-20 560 L1620 160";

// litoral: o mar fica embaixo
const COAST = "M-20 795 C300 775 600 785 900 790 S1400 740 1620 728";

// dia 1 do roteiro de exemplo (Eixample)
const STOPS = [
  { n: 1, time: "09:00", name: "Sagrada Família", color: "#0d8070" },
  { n: 2, time: "11:30", name: "La Pedrera", color: "#0d8070" },
  { n: 3, time: "12:30", name: "Casa Batlló", color: "#0d8070" },
  { n: 4, time: "14:00", name: "Can Solé", color: "#e8710a" },
] as const;

type Pin = { x: number; y: number; side: "left" | "right" };

// o mesmo mapa em dois enquadramentos:
// page = fundo da landing (paradas nas bordas, longe do texto do centro)
// card = cartão do Exemplo (recorte do centro com zoom, paradas mais juntas)
// nas rotas, as curvas são suaves: em cada parada as alças de entrada e saída ficam alinhadas
const LAYOUTS: Record<"page" | "card", { viewBox: string; route: string; arrival?: string; pins: Pin[] }> = {
  page: {
    viewBox: "0 0 1600 1000",
    route: "M200 622 C236 504 243 313 333 322 C683 357 1135 718 1310 622 C1415 564 1389 427 1411 277",
    arrival: "M200 622 C170 720 110 850 -10 950", // trecho pontilhado: a chegada vindo da origem
    pins: [
      { x: 200, y: 622, side: "right" },
      { x: 333, y: 322, side: "left" },
      { x: 1310, y: 622, side: "right" },
      { x: 1411, y: 277, side: "right" },
    ],
  },
  card: {
    viewBox: "420 60 760 840",
    route: "M560 640 C560 520 600 330 630 300 C750 180 920 710 980 620 C1020 560 1070 380 1080 300",
    pins: [
      { x: 560, y: 640, side: "right" },
      { x: 630, y: 300, side: "left" },
      { x: 980, y: 620, side: "right" },
      { x: 1080, y: 300, side: "left" },
    ],
  },
};

//contorno branco nos rótulos
const labelHalo = {
  paintOrder: "stroke" as const,
  stroke: COLORS.land,
  strokeWidth: 4,
  strokeLinejoin: "round" as const,
};

// embedded: dentro de um cartão (ex.: seção Exemplo), em vez de fundo da página
export function MapBackground({ embedded = false }: { embedded?: boolean }){
    const layout = LAYOUTS[embedded ? "card" : "page"];

    return(
        <div aria-hidden className={styles.root} data-embedded={embedded || undefined}>
            <svg
            className={styles.svg}
            viewBox={layout.viewBox}
            preserveAspectRatio="xMidYMid slice"
            xmlns="http://www.w3.org/2000/svg"
            >
                {/* 1. Terreno + quarteirões do Eixample (as ruas são o espaço entre eles) */}
                <rect width="1600" height="1000" fill={COLORS.land} />
                <g fill={COLORS.block} transform="rotate(-6 800 400)">
                    {BLOCKS.map((d) => <path key={d} d={d} />)}
                </g>

                {/* 2. Parques */}
                <g fill={COLORS.park}>
                    {/* Parc de la Ciutadella */}
                    <path d="M985 562 L1178 546 L1196 684 L1000 696 Z" />
                    {/* Parc Güell, no alto */}
                    <path d="M120 40 C200 20 320 30 380 70 C400 120 360 170 280 175 C190 180 110 150 100 100 Z" />
                </g>

                {/* 3. Av. Diagonal (amarela) */}
                <g fill="none">
                    <path d={DIAGONAL} stroke={COLORS.avenueCasing} strokeWidth="26" />
                    <path d={DIAGONAL} stroke={COLORS.avenue} strokeWidth="20" />
                </g>

                {/* 4. Praia + Mar Mediterrâneo */}
                <path d={COAST} stroke={COLORS.sand} strokeWidth="16" fill="none" />
                <path d={`${COAST} L1620 1020 L-20 1020 Z`} fill={COLORS.water} />

                {/* 5. Rótulos */}
                <text x="800" y="102" textAnchor="middle" fill={COLORS.label} fontSize="26" fontWeight="600" letterSpacing="12">BARCELONA</text>
                <text x="60" y="526" fill="#8a8781" fontSize="13" style={labelHalo} transform="rotate(-13.7 60 526)">Av. Diagonal</text>
                <text x="1010" y="676" fill={COLORS.parkLabel} fontSize="15" style={labelHalo}>Parc de la Ciutadella</text>
                <text x="1040" y="880" fill={COLORS.waterLabel} fontSize="19" fontStyle="italic" letterSpacing="8">Mar Mediterrani</text>

                {/* 6. Chegada pontilhada + rota "desenhada" na entrada */}
                {layout.arrival && (
                    <path d={layout.arrival} stroke={COLORS.route} strokeWidth="4" strokeDasharray="0.1 11" strokeLinecap="round" fill="none" />
                )}
                <path
                    d={layout.route} pathLength={1} strokeDasharray="1"
                    className={styles.route}
                    stroke={COLORS.route} strokeWidth="5" strokeLinecap="round" fill="none"
                />

                {/* 7. Paradas numeradas com horário */}
                {STOPS.map((s, i) => {
                    const pin = layout.pins[i];
                    const labelWidth = 22 + (s.time.length + 1 + s.name.length) * 7.4;
                    const labelX = pin.side === "right" ? 34 : -34 - labelWidth;
                    return (
                    <g key={s.n} transform={`translate(${pin.x} ${pin.y})`}>
                        <g className={styles.pin}
                        style={{ animationDelay: `${1 + i * 0.6}s`, transformBox: "fill-box", transformOrigin: "center" }}>
                        <rect x={labelX} y="-16" width={labelWidth} height="32" rx="7" fill="#ffffff" opacity="0.92" />
                        <text x={labelX + 11} y="5" fontSize="14">
                            <tspan fill="#6b6b6b">{s.time}</tspan>
                            <tspan fill="#1f1f1f"> {s.name}</tspan>
                        </text>
                        <circle r="17" fill={s.color} stroke="#ffffff" strokeWidth="3.5" />
                        <text y="5" textAnchor="middle" fontSize="14" fontWeight="700" fill="#ffffff">{s.n}</text>
                        </g>
                    </g>
                    );
                })}
            </svg>

            {/* Véus para dar leitura ao texto (só no fundo da página) */}
            {!embedded && (
                <>
                    <div className={styles.veil} />
                    <div className={styles.veilMobile} />
                </>
            )}
        </div>
    );
}
