// mapa ilustrado de fundo da landing (São Paulo), estilo mapa "flat"

const COLORS = {
  land: "#f3f2ef",
  block: "#e8e7e3",
  street: "#ffffff",
  park: "#dcebd6",
  parkLabel: "#3b8a3b",
  water: "#d3e3f5",
  waterLabel: "#5b7fb0",
  avenue: "#fbe7a1",
  avenueCasing: "#f1d27a",
  label: "#a9a6a0",
  route: "#1a73e8",
};

// ruas: quarteirões ficam entre elas
const STREETS_X = [150, 475, 765, 1085, 1270, 1475];
const STREETS_Y = [190, 410, 575];

// faixas entre uma rua e a próxima → quarteirões (até a avenida, em y = 700)
function bands(edges: number[]) {
  return edges.slice(1).map((end, i) => [edges[i], end] as const);
}
const COLS = bands([0, ...STREETS_X, 1600]);
const ROWS = bands([0, ...STREETS_Y, 700]);
const BLOCK_GAP = 22;

const ROUTE =
  "M200 622 C235 470 270 370 333 322 C420 330 520 380 640 470 C720 540 800 610 960 616 C1100 620 1230 560 1310 622 C1350 520 1385 400 1411 277";

// trecho pontilhado: a chegada vindo da origem
const ARRIVAL = "M200 622 C170 720 110 850 -10 950";

const STOPS = [
  { x: 200, y: 622, n: 1, time: "09:00", name: "Padaria Bella Paulista", color: "#a0522d", side: "right" },
  { x: 333, y: 322, n: 2, time: "09:45", name: "MASP", color: "#0d8070", side: "left" },
  { x: 1310, y: 622, n: 3, time: "12:00", name: "Japan House", color: "#0d8070", side: "right" },
  { x: 1411, y: 277, n: 4, time: "13:30", name: "Mercadão", color: "#e8710a", side: "right" },
] as const;

//contorno branco nos rótulos
const labelHalo = {
  paintOrder: "stroke" as const,
  stroke: COLORS.land,
  strokeWidth: 4,
  strokeLinejoin: "round" as const,
};

export function MapBackground(){
    return(
        <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
            <svg
            className="h-full w-full"
            viewBox="0 0 1600 1000"
            preserveAspectRatio="xMidYMid slice"
            xmlns="http://www.w3.org/2000/svg"
            >
                {/* 1. Terreno + quarteirões */}
                <rect width="1600" height="1000" fill={COLORS.land} />
                <g fill={COLORS.block}>
                    {COLS.flatMap(([x1, x2]) =>
                    ROWS.map(([y1, y2]) => (
                        <rect key={`${x1}-${y1}`} x={x1 + BLOCK_GAP} y={y1 + BLOCK_GAP}
                        width={x2 - x1 - BLOCK_GAP * 2} height={y2 - y1 - BLOCK_GAP * 2} rx="10" />
                    )),
                    )}
                </g>

                {/* 2. Parques */}
                <g fill={COLORS.park}>
                    <path d="M525 215 L815 205 L830 398 L540 405 Z" />
                    <path d="M1290 222 L1448 212 L1458 372 L1300 380 Z" />
                    <path d="M585 595 L860 588 L866 690 L592 696 Z" />
                </g>

                {/* 3. Ruas */}
                <g stroke={COLORS.street} strokeLinecap="round" fill="none">
                    <g strokeWidth="10">
                    {STREETS_X.map((x) => <line key={x} x1={x} y1="-20" x2={x + 12} y2="760" />)}
                    {STREETS_Y.map((y) => <line key={y} x1="-20" y1={y} x2="1620" y2={y - 14} />)}
                    </g>
                    <g strokeWidth="6">
                    <path d="M560 770 L900 525" />
                    <path d="M920 770 L1180 560" />
                    </g>
                </g>

                {/* 4. Avenida (amarela) + trilho */}
                <g fill="none">
                    <path d="M-20 714 C400 708 900 704 1620 668" stroke={COLORS.avenueCasing} strokeWidth="26" />
                    <path d="M-20 714 C400 708 900 704 1620 668" stroke={COLORS.avenue} strokeWidth="20" />
                    <path d="M-20 752 C400 746 900 742 1620 708" stroke="#c4c2bd" strokeWidth="2" strokeDasharray="14 10" />
                </g>

                {/* 5. Rio */}
                <path d="M-20 795 C300 775 600 785 900 790 S1400 740 1620 728 L1620 1020 L-20 1020 Z" fill={COLORS.water} />

                {/* 6. Rótulos */}
                <text x="800" y="102" textAnchor="middle" fill={COLORS.label} fontSize="26" fontWeight="600" letterSpacing="12">SÃO PAULO</text>
                <text x="66" y="702" fill="#8a8781" fontSize="13" style={labelHalo} transform="rotate(-2 66 702)">Av. Paulista</text>
                <text x="606" y="663" fill={COLORS.parkLabel} fontSize="15" style={labelHalo}>Praça do Ciclista</text>
                <text x="1080" y="880" fill={COLORS.waterLabel} fontSize="19" fontStyle="italic" letterSpacing="8">Rio Pinheiros</text>

                {/* 7. Chegada pontilhada + rota "desenhada" na entrada */}
                <path d={ARRIVAL} stroke={COLORS.route} strokeWidth="4" strokeDasharray="0.1 11" strokeLinecap="round" fill="none" />
                <path
                    d={ROUTE} pathLength={1} strokeDasharray="1"
                    className="animate-route-draw"
                    stroke={COLORS.route} strokeWidth="5" strokeLinecap="round" fill="none"
                />

                {/* 8. Paradas numeradas com horário */}
                {STOPS.map((s, i) => {
                    const labelWidth = 22 + (s.time.length + 1 + s.name.length) * 7.4;
                    const labelX = s.side === "right" ? 34 : -34 - labelWidth;
                    return (
                    <g key={s.n} transform={`translate(${s.x} ${s.y})`}>
                        <g className="animate-pin-drop"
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

            {/* Véus para dar leitura ao texto */}
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_45%_at_50%_42%,rgb(243_242_239/0.75),transparent)]" />
            <div className="absolute inset-0 bg-[#f3f2ef]/55 md:hidden" />
        </div>
    );
}
