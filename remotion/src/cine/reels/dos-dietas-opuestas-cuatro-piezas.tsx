import React from 'react';
import {Cam, Txt, Fuente, back, clamp, ease, easeIn, easeOut, golpe, lerp, prog, rnd, E, P, Tramo} from '../base';
import {LuzDefs, Vol, G, Sombra, Vaho, Vin, Cara, Rot, Boca} from '../luz';
import {Movil, PantallaReceta, ComentarioAPP, EnvioVuela} from '../kit';

// ═════════════ Reel 2026-12-22-h · «el balancín de las calorías» · parque al amanecer ═════════════
const rad = (g: number) => (g * Math.PI) / 180;
const MisDefs: React.FC = () => (
  <defs>
    <linearGradient id="bzCielo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#5E9BD0" /><stop offset="0.42" stopColor="#A9CBE6" /><stop offset="0.72" stopColor="#FBC6A0" /><stop offset="1" stopColor="#FFDDAE" /></linearGradient>
    <linearGradient id="bzCesped" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#9FD566" /><stop offset="0.35" stopColor="#68AE45" /><stop offset="1" stopColor="#356F2B" /></linearGradient>
    <linearGradient id="bzMad" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#F2C68C" /><stop offset="0.5" stopColor="#D49A5A" /><stop offset="1" stopColor="#A4663A" /></linearGradient>
    <linearGradient id="bzMadH" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#C88A50" /><stop offset="0.5" stopColor="#E9B77A" /><stop offset="1" stopColor="#B87A44" /></linearGradient>
    <G id="bzSol" cx="50%" cy="50%" r="50%" c={[[0, '#FFFBE6'], [0.3, '#FFE7A0', 0.95], [0.6, '#FFC47A', 0.4], [1, '#FFB070', 0]]} />
    <G id="bzCopa" c={[[0, '#A6D873'], [0.55, '#5FA247'], [1, '#2F6A2C']]} />
    <pattern id="bzCuadros" width="150" height="150" patternUnits="userSpaceOnUse"><rect width="150" height="150" fill="#FFF5E8" /><rect width="75" height="150" fill="#E5574A" opacity="0.5" /><rect width="150" height="75" fill="#E5574A" opacity="0.5" /></pattern>
    <pattern id="bzAzulejo" width="90" height="90" patternUnits="userSpaceOnUse"><rect width="90" height="90" fill="#FFFFFF" opacity="0.06" /><rect x="2" y="2" width="86" height="86" rx="6" fill="none" stroke="#FFFFFF" strokeOpacity="0.12" strokeWidth="3" /></pattern>
    <G id="bzAgu" cx="45%" cy="40%" c={[[0, '#F5F8BE'], [0.55, '#D2E27E'], [1, '#93BC44']]} />
    <G id="bzHueso" c={[[0, '#D49A62'], [1, '#6E3A1A']]} />
    <linearGradient id="bzPan" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FBE3B0" /><stop offset="1" stopColor="#E8B572" /></linearGradient>
    <G id="bzArroz" c={[[0, '#FFFFFF'], [0.7, '#F5F0E4'], [1, '#D8CCB0']]} />
    <G id="bzPollo" c={[[0, '#FCE4B8'], [0.6, '#EDB872'], [1, '#C4823C']]} />
    <G id="bzPolloC" c={[[0, '#FFE0DA'], [0.6, '#F6B8AE'], [1, '#D88A80']]} />
    <G id="bzMusc" c={[[0, '#FF9E8C'], [0.5, '#E2454C'], [1, '#981E2A']]} />
    <G id="bzManz" c={[[0, '#FF9282'], [0.45, '#E0302E'], [1, '#8A1414']]} />
    <G id="bzTom" c={[[0, '#FF9A6A'], [0.5, '#E8402A'], [1, '#A2200F']]} />
    <linearGradient id="bzZan" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#FFB45E" /><stop offset="0.6" stopColor="#F2852C" /><stop offset="1" stopColor="#C95C12" /></linearGradient>
    <G id="bzBroc" c={[[0, '#A6DA74'], [0.55, '#539E3C'], [1, '#285F24']]} />
    <linearGradient id="bzCalab" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#7FB257" /><stop offset="0.5" stopColor="#4C8A36" /><stop offset="1" stopColor="#2A5A22" /></linearGradient>
    <G id="bzHuevo" c={[[0, '#FFFFFF'], [0.7, '#FBF3E4'], [1, '#E2D2B4']]} />
    <G id="bzLech" c={[[0, '#E6F7B0'], [0.6, '#A8D86A'], [1, '#5E9E3A']]} />
    <G id="bzBrazo" cx="50%" cy="45%" r="70%" c={[[0, '#E4F4FB'], [0.6, '#BFE0F0'], [1, '#7FB4D2']]} />
    <G id="bzTejido" cx="50%" cy="50%" r="55%" c={[[0, '#F7B9AE'], [0.7, '#E88C84'], [1, '#C8606A']]} />
    <linearGradient id="bzNoche" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1A2240" /><stop offset="1" stopColor="#3A3256" /></linearGradient>
    <linearGradient id="bzCalido" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFE6B8" /><stop offset="1" stopColor="#F2AE70" /></linearGradient>
    <linearGradient id="bzVNoche" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0C1330" /><stop offset="1" stopColor="#25345E" /></linearGradient>
    <linearGradient id="bzVDia" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8EC3E8" /><stop offset="0.6" stopColor="#FFD3A0" /><stop offset="1" stopColor="#FFB878" /></linearGradient>
    <linearGradient id="bzEncim" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#E6D2B2" /><stop offset="1" stopColor="#B49572" /></linearGradient>
    <linearGradient id="bzMueble" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#6E8C7E" /><stop offset="1" stopColor="#3C5448" /></linearGradient>
    <G id="bzPlato" cx="44%" cy="38%" c={[[0, '#FFFFFF'], [0.78, '#F4F0E8'], [1, '#D6CDBE']]} />
    <G id="bzLuzC" cx="50%" cy="50%" r="50%" c={[[0, '#FFE9B0', 0.75], [1, '#FFE9B0', 0]]} />
    <G id="bzPlatillo" cx="50%" cy="50%" r="50%" c={[[0, '#E6FFFF', 0.7], [0.6, '#9FEAFF', 0.35], [1, '#9FEAFF', 0]]} />
    <G id="bzMetal" c={[[0, '#F2F4F6'], [0.6, '#B8C0C8'], [1, '#6E7880']]} />
    <G id="bzGota" cx="35%" cy="28%" c={[[0, '#FFF8D2'], [0.5, '#FBD873'], [1, '#D99A2B']]} />
    <Vol id="bzVMad" b={9} s="#5A2A10" so={0.5} lo={0.45} e={0.35} ex={30} tex={['0.012', 3]} />
    <Vol id="bzVFr" b={16} s="#6A1A10" so={0.45} lo={0.5} e={0.7} ex={30} />
    <Vol id="bzVMus" b={16} s="#5A0A12" so={0.5} lo={0.4} e={0.55} ex={26} tex={['0.04', 2]} />
    <Vol id="bzVPaq" b={7} s="#20202A" so={0.45} lo={0.7} e={1.0} ex={18} />
    <Vol id="bzVPer" b={12} s="#6A3A22" so={0.45} lo={0.4} e={0.25} ex={20} />
    <Vol id="bzVPlato" b={14} s="#8A7A66" so={0.35} lo={0.7} e={0.6} ex={40} />
    <filter id="bzBlur" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation="7" /></filter>
  </defs>
);

// ───────────────────────── piezas: alimentos y objetos ─────────────────────────
// Medio aguacate partido (base en y=0, alto ~210)
const Aguacate: React.FC<{t: number; x: number; y: number; s?: number; r?: number; boca?: Boca; mx?: number}> = ({t, x, y, s = 1, r = 0, boca = 'feliz', mx = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <g filter="url(#bzVFr)">
      <path d="M0 -210 C52 -210 74 -160 82 -110 C96 -46 74 0 0 0 C-74 0 -96 -46 -82 -110 C-74 -160 -52 -210 0 -210 Z" fill="#33501A" />
      <path d="M0 -196 C44 -196 62 -152 70 -108 C82 -52 62 -12 0 -12 C-62 -12 -82 -52 -70 -108 C-62 -152 -44 -196 0 -196 Z" fill="url(#bzAgu)" />
      <circle cx={0} cy={-62} r={36} fill="url(#bzHueso)" />
    </g>
    <path d="M-14 -76 Q-4 -88 10 -86" stroke="#fff" strokeWidth={6} fill="none" opacity={0.5} strokeLinecap="round" />
    <Cara t={t} x={0} y={-150} s={0.24} mx={mx} boca={boca} sep={60} />
  </g>
);
// Rebanada de pan tostado de pie (base y=0)
const Tostada: React.FC<{x: number; y: number; s?: number; r?: number}> = ({x, y, s = 1, r = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <g filter="url(#vMiga)">
      <path d="M-86 0 L-86 -120 C-120 -150 -96 -206 -40 -200 C-14 -222 30 -222 52 -200 C110 -206 122 -150 86 -120 L86 0 Z" fill="#B8702E" />
      <path d="M-70 -10 L-70 -122 C-96 -146 -80 -188 -38 -184 C-14 -204 26 -204 48 -184 C92 -188 104 -146 70 -122 L70 -10 Z" fill="url(#bzPan)" />
    </g>
    {Array.from({length: 9}, (_, i) => <ellipse key={i} cx={-50 + rnd(i, 7) * 100} cy={-30 - rnd(i, 8) * 140} rx={4 + rnd(i, 9) * 5} ry={3} fill="#C9934E" opacity={0.6} />)}
  </g>
);
// Cuenco de arroz con pollo (base y=0)
const ArrozPollo: React.FC<{t: number; x: number; y: number; s?: number; boca?: Boca; mx?: number}> = ({t, x, y, s = 1, boca = 'feliz', mx = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <g filter="url(#vQueso)">
      {[0, 1, 2].map((i) => <rect key={i} x={56 + i * 26} y={-150 + i * 12} width={56} height={150 - i * 12} rx={22} fill="url(#bzPollo)" transform={`rotate(${14 + i * 8} ${84 + i * 26} 0)`} />)}
    </g>
    {[0, 1, 2].map((i) => <path key={`m${i}`} d={`M${70 + i * 30} ${-110 + i * 14} l26 -10`} stroke="#9A5A22" strokeWidth={6} strokeLinecap="round" opacity={0.7} transform={`rotate(${14 + i * 8} ${84 + i * 26} 0)`} />)}
    <g filter="url(#vBola)">
      <path d="M-118 -96 C-118 -210 108 -210 108 -96 Z" fill="url(#bzArroz)" />
    </g>
    {Array.from({length: 16}, (_, i) => <ellipse key={i} cx={-96 + rnd(i, 3) * 190} cy={-104 - rnd(i, 4) * 80} rx={9} ry={4} fill="#fff" stroke="#E2D6BC" strokeWidth={1.5} transform={`rotate(${rnd(i, 5) * 180} ${-96 + rnd(i, 3) * 190} ${-104 - rnd(i, 4) * 80})`} />)}
    <g filter="url(#vDuro)">
      <path d="M-130 -100 L120 -100 C112 -30 70 0 -5 0 C-80 0 -122 -30 -130 -100 Z" fill="#3E7FB8" />
    </g>
    <path d="M-120 -82 L110 -82" stroke="#fff" strokeWidth={8} opacity={0.5} strokeDasharray="18 14" />
    <Cara t={t + 0.7} x={-6} y={-168} s={0.22} mx={mx} boca={boca} sep={60} />
  </g>
);
const Manzana: React.FC<{t: number; x: number; y: number; s?: number; r?: number; boca?: Boca; mx?: number; my?: number}> = ({t, x, y, s = 1, r = 0, boca = 'feliz', mx = 0, my = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <path d="M0 -76 Q6 -106 20 -118" stroke="#6A4020" strokeWidth={10} fill="none" strokeLinecap="round" />
    <path d="M14 -100 C40 -130 78 -118 84 -104 C60 -90 30 -88 14 -100 Z" fill="#5FA044" />
    <g filter="url(#bzVFr)"><path d="M0 -70 C30 -96 96 -84 96 -12 C96 60 50 96 0 86 C-50 96 -96 60 -96 -12 C-96 -84 -30 -96 0 -70 Z" fill="url(#bzManz)" /></g>
    <Cara t={t + 0.3} x={0} y={-6} s={0.27} mx={mx} my={my} boca={boca} />
  </g>
);
const Brocoli: React.FC<{t: number; x: number; y: number; s?: number; r?: number; boca?: Boca; mx?: number}> = ({t, x, y, s = 1, r = 0, boca = 'feliz', mx = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <path d="M-30 0 L-22 -90 L22 -90 L30 0 Z" fill="#9CC872" />
    <path d="M-8 -80 L-50 -120 M8 -80 L48 -124" stroke="#9CC872" strokeWidth={16} strokeLinecap="round" />
    <g filter="url(#vHoja)">
      {[[-70, -140, 56], [70, -140, 56], [0, -170, 66], [-38, -200, 50], [40, -205, 50], [0, -120, 50]].map(([a, b, rr], i) => <circle key={i} cx={a} cy={b} r={rr} fill="url(#bzBroc)" />)}
    </g>
    {Array.from({length: 22}, (_, i) => <circle key={i} cx={-100 + rnd(i, 11) * 200} cy={-230 + rnd(i, 12) * 130} r={5} fill="#2E6A28" opacity={0.5} />)}
    <Cara t={t + 0.5} x={0} y={-160} s={0.26} mx={mx} boca={boca} />
  </g>
);
const Zanahoria: React.FC<{t: number; x: number; y: number; s?: number; r?: number; boca?: Boca; mx?: number}> = ({t, x, y, s = 1, r = 0, boca = 'feliz', mx = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    {[-20, 0, 20].map((a, i) => <path key={i} d={`M0 -150 Q${a * 2} -210 ${a * 3} -250`} stroke="#4E9A38" strokeWidth={14} fill="none" strokeLinecap="round" />)}
    <g filter="url(#bzVFr)"><path d="M-52 -150 C-52 -170 52 -170 52 -150 C48 -60 16 40 0 60 C-16 40 -48 -60 -52 -150 Z" fill="url(#bzZan)" /></g>
    {[-110, -70, -30, 10].map((yy, i) => <path key={i} d={`M${-36 + i * 8} ${yy} q18 6 30 0`} stroke="#B85A12" strokeWidth={5} fill="none" strokeLinecap="round" />)}
    <Cara t={t + 1.1} x={0} y={-112} s={0.2} mx={mx} boca={boca} sep={58} />
  </g>
);
const Tomate: React.FC<{t: number; x: number; y: number; s?: number; r?: number; boca?: Boca; mx?: number; partido?: boolean}> = ({t, x, y, s = 1, r = 0, boca = 'feliz', mx = 0, partido = false}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <g filter="url(#bzVFr)"><ellipse cx={0} cy={0} rx={92} ry={80} fill="url(#bzTom)" /></g>
    {partido ? (
      <g>
        <ellipse cx={0} cy={0} rx={76} ry={64} fill="#F7684A" />
        {[0, 1, 2].map((i) => { const a = rad(i * 120 - 90); return <g key={i}><ellipse cx={Math.cos(a) * 36} cy={Math.sin(a) * 32} rx={26} ry={20} fill="#FFB27A" />{[0, 1, 2].map((j) => <ellipse key={j} cx={Math.cos(a) * 36 + (j - 1) * 10} cy={Math.sin(a) * 32 + (j % 2) * 6} rx={4} ry={6} fill="#FFF0C0" />)}</g>; })}
        <circle r={14} fill="#FFD0A0" />
      </g>
    ) : <path d="M0 -78 l12 -22 l8 20 l24 -6 l-16 18 l22 10 l-26 4 l-4 22 l-14 -16 l-14 16 l-4 -22 l-26 -4 l22 -10 l-16 -18 l24 6 Z" fill="#3F8A30" />}
    <Cara t={t + 1.5} x={0} y={partido ? -96 : -8} s={0.24} mx={mx} boca={boca} />
  </g>
);
const Calabacin: React.FC<{t: number; x: number; y: number; s?: number; r?: number; boca?: Boca; cara?: boolean}> = ({t, x, y, s = 1, r = 0, boca = 'feliz', cara = true}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <g filter="url(#vHoja)"><rect x={-150} y={-42} width={300} height={84} rx={42} fill="url(#bzCalab)" /></g>
    {[-20, 0, 20].map((yy) => <path key={yy} d={`M-120 ${yy} L120 ${yy}`} stroke="#9CCB6E" strokeWidth={4} opacity={0.5} strokeDasharray="30 18" />)}
    <rect x={146} y={-14} width={26} height={28} rx={8} fill="#8A7A3A" />
    {cara ? <Cara t={t + 0.2} x={-30} y={-14} s={0.2} boca={boca} /> : null}
  </g>
);
const Huevo: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} filter="url(#vBola)">
    <ellipse rx={90} ry={80} fill="#FFFFFF" />
    <circle cx={6} cy={-4} r={40} fill="#FFB52A" />
  </g>
);
// Gota de grasa con carita
const Gota: React.FC<{t: number; x: number; y: number; s?: number; r?: number; boca?: Boca; mx?: number; o?: number}> = ({t, x, y, s = 1, r = 0, boca = 'feliz', mx = 0, o = 1}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} opacity={o}>
    <path d="M0 -80 C26 -40 56 -12 56 24 C56 56 30 78 0 78 C-30 78 -56 56 -56 24 C-56 -12 -26 -40 0 -80 Z" fill="url(#bzGota)" />
    <path d="M-30 4 Q-28 -20 -12 -34" stroke="#fff" strokeWidth={8} fill="none" opacity={0.7} strokeLinecap="round" />
    <Cara t={t + x * 0.01} x={0} y={18} s={0.22} mx={mx} boca={boca} sep={58} />
  </g>
);
// Hoja de lechuga sola
const Lechuga: React.FC<{t: number; x: number; y: number; s?: number; boca?: Boca}> = ({t, x, y, s = 1, boca = 'triste'}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <g filter="url(#vHoja)"><path d="M0 -130 C40 -140 70 -110 90 -80 C120 -60 116 -20 100 10 C110 50 80 90 40 96 C10 120 -30 116 -50 94 C-96 90 -116 50 -100 10 C-120 -30 -100 -80 -70 -96 C-50 -126 -26 -132 0 -130 Z" fill="url(#bzLech)" /></g>
    <path d="M0 100 L0 -110 M0 40 L-60 -10 M0 40 L60 -10 M0 -20 L-50 -70 M0 -20 L50 -70" stroke="#EEFAD0" strokeWidth={6} fill="none" opacity={0.8} strokeLinecap="round" />
    <Cara t={t} x={0} y={0} s={0.28} boca={boca} my={0.6} />
  </g>
);
// Mancuerna (centrada)
const Mancuerna: React.FC<{x: number; y: number; s?: number; r?: number}> = ({x, y, s = 1, r = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <rect x={-150} y={-14} width={300} height={28} rx={10} fill="url(#bzMetal)" />
    <g filter="url(#bzVPaq)">
      {[-1, 1].map((l) => <g key={l}><rect x={l > 0 ? 90 : -134} y={-72} width={44} height={144} rx={14} fill="#3A3F48" /><rect x={l > 0 ? 136 : -160} y={-54} width={24} height={108} rx={10} fill="#50565F" /></g>)}
    </g>
  </g>
);
// Zapatilla de correr (base y=0, punta a la derecha)
const Zapato: React.FC<{x: number; y: number; s?: number; r?: number}> = ({x, y, s = 1, r = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <g filter="url(#bzVPaq)">
      <path d="M-130 -110 C-112 -136 -72 -134 -56 -110 C-22 -80 40 -64 112 -54 C146 -48 156 -36 154 -28 L-134 -28 Z" fill="#FF6B4A" />
      <path d="M-140 0 L150 0 C168 0 172 -22 154 -32 L-138 -32 Z" fill="#F7F4EC" />
    </g>
    <path d="M-110 -60 C-50 -40 30 -44 100 -40" stroke="#FFD25A" strokeWidth={12} fill="none" strokeLinecap="round" />
    {[0, 1, 2].map((i) => <path key={i} d={`M${-46 + i * 24} ${-96 + i * 8} l26 10`} stroke="#fff" strokeWidth={7} strokeLinecap="round" />)}
  </g>
);
// Bici pequeña (base y=0)
const Bici: React.FC<{x: number; y: number; s?: number; t: number}> = ({x, y, s = 1, t}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {[-70, 70].map((cx) => <g key={cx}><circle cx={cx} cy={-52} r={50} fill="none" stroke="#2C3440" strokeWidth={10} />{[0, 1, 2].map((i) => <line key={i} x1={cx} y1={-52} x2={cx + Math.cos(t * 4 + i * 2.1) * 46} y2={-52 + Math.sin(t * 4 + i * 2.1) * 46} stroke="#8A96A2" strokeWidth={3} />)}</g>)}
    <path d="M-70 -52 L-20 -120 L50 -120 L70 -52 M-20 -120 L0 -52 L50 -120 M0 -52 L-70 -52" stroke="#2F9BD8" strokeWidth={12} fill="none" strokeLinejoin="round" strokeLinecap="round" />
    <path d="M-34 -132 h34 M50 -120 l-8 -34 h26" stroke="#2C3440" strokeWidth={10} fill="none" strokeLinecap="round" />
  </g>
);
// Ultraprocesados pícaros: 0 bolsa de snacks · 1 caja de galletas · 2 lata · 3 salsa
const Paquete: React.FC<{tipo: number; t: number; x: number; y: number; s?: number; r?: number; mx?: number; boca?: Boca}> = ({tipo, t, x, y, s = 1, r = 0, mx = -0.8, boca = 'risa'}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <g filter="url(#bzVPaq)">
      {tipo === 0 ? <path d="M-70 -200 L-60 -190 L-48 -200 L-36 -190 L-24 -200 L-12 -190 L0 -200 L12 -190 L24 -200 L36 -190 L48 -200 L60 -190 L70 -200 C84 -130 84 -70 70 0 L-70 0 C-84 -70 -84 -130 -70 -200 Z" fill="#F7B12E" />
        : tipo === 1 ? <rect x={-80} y={-150} width={160} height={150} rx={10} fill="#3C6FD0" />
        : tipo === 2 ? <rect x={-46} y={-160} width={92} height={160} rx={18} fill="#E8343A" />
        : <path d="M-34 -190 L34 -190 L40 -160 C60 -140 62 -100 60 0 L-60 0 C-62 -100 -60 -140 -40 -160 Z" fill="#E05A1E" />}
    </g>
    {tipo === 0 ? <g><ellipse cx={0} cy={-50} rx={40} ry={26} fill="#FFE07A" stroke="#C98A20" strokeWidth={4} /><path d="M-60 -150 L60 -150" stroke="#C8361E" strokeWidth={16} /></g> : null}
    {tipo === 1 ? <g><circle cx={0} cy={-46} r={34} fill="#D9A05A" />{[0, 1, 2, 3].map((i) => <circle key={i} cx={-14 + (i % 2) * 26} cy={-56 + Math.floor(i / 2) * 20} r={5} fill="#5A2E14" />)}</g> : null}
    {tipo === 2 ? <g><ellipse cx={0} cy={-160} rx={42} ry={10} fill="#D8DEE2" /><rect x={-46} y={-70} width={92} height={22} fill="#fff" opacity={0.8} /><rect x={-34} y={-150} width={10} height={140} rx={5} fill="#fff" opacity={0.35} /></g> : null}
    {tipo === 3 ? <g><rect x={-14} y={-214} width={28} height={28} rx={6} fill="#F7F4EC" /><rect x={-48} y={-80} width={96} height={46} rx={10} fill="#FFD84A" /></g> : null}
    <Cara t={t + tipo * 0.6} x={0} y={tipo === 1 ? -116 : -126} s={0.2} mx={mx} boca={boca} sep={56} />
  </g>
);
// Bandeja metálica (superficie en y=0)
const Bandeja: React.FC<{w?: number; children?: React.ReactNode}> = ({w = 200, children}) => (
  <g>
    {children}
    <g filter="url(#vDuro)">
      <path d={`M${-w} -6 L${w} -6 L${w - 24} 22 L${-w + 24} 22 Z`} fill="url(#bzMetal)" />
    </g>
    <rect x={-w} y={-12} width={2 * w} height={12} rx={6} fill="#E8ECEF" />
  </g>
);

// Músculo con carita; el cuarto de abajo a la derecha se puede separar (sep), con bracitos que levantan (alza)
const MUSC = 'M-230 0 C-212 -118 -90 -150 0 -150 C90 -150 212 -118 230 0 C212 118 90 150 0 150 C-90 150 -212 118 -230 0 Z';
const Musculo: React.FC<{id: string; t: number; x: number; y: number; s?: number; r?: number; boca?: Boca; mx?: number; my?: number; sep?: P; cortes?: number; alza?: number; pesa?: boolean; sudor?: number; infla?: number; bocaQ?: Boca}> = ({id, t, x, y, s = 1, r = 0, boca = 'feliz', mx = 0, my = 0, sep = {x: 0, y: 0}, cortes = 0, alza = -1, pesa = false, sudor = 0, infla = 0, bocaQ = 'triste'}) => {
  const fuera = Math.hypot(sep.x, sep.y) > 8;
  const respira = 1 + Math.sin(t * 3) * 0.015 + infla * 0.12;
  const hy = alza < 0 ? 40 : lerp(30, -190, alza);
  const fibras = <g>{[-100, -60, -20, 20, 60, 100].map((yy, i) => <path key={i} d={`M${-200 + Math.abs(yy) * 0.6} ${yy} Q0 ${yy + (i % 2 ? 10 : -10)} ${200 - Math.abs(yy) * 0.6} ${yy}`} stroke="#FFC4B8" strokeWidth={6} fill="none" opacity={0.45} strokeLinecap="round" />)}</g>;
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s * respira} ${s * (2 - respira)})`}>
      {alza >= 0 ? [-1, 1].map((l) => <path key={l} d={`M${l * 200} -10 Q${l * 290} ${hy + 60} ${l * 210} ${hy}`} stroke="#D2404A" strokeWidth={34} fill="none" strokeLinecap="round" />) : null}
      <clipPath id={`${id}a`}><path d="M-300 -300 L300 -300 L300 0 L0 0 L0 300 L-300 300 Z" /></clipPath>
      <clipPath id={`${id}b`}><rect x={0} y={0} width={300} height={300} /></clipPath>
      <g clipPath={`url(#${id}a)`}><g filter="url(#bzVMus)"><path d={MUSC} fill="url(#bzMusc)" /></g>{fibras}</g>
      <g transform={`translate(${sep.x} ${sep.y})`}>
        <g clipPath={`url(#${id}b)`}><g filter="url(#bzVMus)"><path d={MUSC} fill="url(#bzMusc)" /></g>{fibras}</g>
        {fuera ? <g><path d="M0 0 L0 150 M0 0 L230 0" stroke="#FFD8CE" strokeWidth={8} opacity={0.8} /><Cara t={t + 0.4} x={100} y={66} s={0.17} boca={bocaQ} my={-0.4} sep={56} /><path d="M200 50 q40 -30 60 -70 M60 140 q-30 30 -60 40" stroke="#D2404A" strokeWidth={14} fill="none" strokeLinecap="round" /></g> : null}
      </g>
      {cortes > 0 ? <path d="M-230 0 L230 0 M0 -150 L0 150" stroke="#FFE8E0" strokeWidth={8} strokeDasharray="22 14" opacity={cortes} /> : null}
      <Cara t={t} x={0} y={-62} s={0.42} mx={mx} my={my} boca={boca} />
      {sudor > 0 ? <path d="M150 -110 C160 -90 172 -76 172 -62 C172 -48 160 -40 150 -40 C140 -40 128 -48 128 -62 C128 -76 140 -90 150 -110 Z" fill="#9FE0FF" opacity={sudor} transform={`translate(0 ${(t * 40) % 30})`} /> : null}
      {alza >= 0 ? [-1, 1].map((l) => <circle key={`h${l}`} cx={l * 210} cy={hy} r={30} fill="#E8585E" />) : null}
      {pesa && alza >= 0 ? <Mancuerna x={0} y={hy} s={1.45} /> : null}
    </g>
  );
};

// Persona (de cintura para arriba, detrás de la encimera; y = encimera). animo 0 agobio → 1 alivio. mano: 0 en la frente → 1 apoyada
const PIEL = '#E8B08A';
const Persona: React.FC<{t: number; x: number; y: number; s?: number; animo?: number; mano?: number; cae?: number; movil?: React.ReactNode}> = ({t, x, y, s = 1, animo = 0, mano = 0, cae = 0, movil}) => {
  const resp = Math.sin(t * 2.2) * 4;
  const H2: P = {x: lerp(44, 150, mano), y: lerp(-540, -18, mano)}, E2: P = {x: lerp(214, 200, mano), y: lerp(-380, -150, mano)};
  const H1: P = {x: -70, y: -210 + resp}, E1: P = {x: -180, y: -120};
  const ye = lerp(52, 40, animo), yc = lerp(38, 70, animo), lid = lerp(12, 0, animo);
  const tilt = lerp(7, -3, animo) + cae * 10;
  return (
    <g transform={`translate(${x} ${y + cae * 130}) rotate(${-cae * 4}) scale(${s})`}>
      <g filter="url(#bzVPer)">
        <path d={`M-150 30 L-142 -250 C-136 -300 -100 ${-322 + resp} -60 ${-326 + resp} L60 ${-326 + resp} C100 ${-322 + resp} 136 -300 142 -250 L150 30 Z`} fill="#3F7F8F" />
        <rect x={-28} y={-376 + resp} width={56} height={66} rx={16} fill={PIEL} />
      </g>
      <path d={`M-40 ${-318 + resp} Q0 ${-290 + resp} 40 ${-318 + resp}`} stroke="#2E6270" strokeWidth={10} fill="none" />
      <g transform={`translate(0 ${-460 + resp}) rotate(${tilt})`}>
        <circle cx={-92} cy={6} r={20} fill={PIEL} /><circle cx={92} cy={6} r={20} fill={PIEL} />
        <g filter="url(#bzVPer)"><ellipse rx={90} ry={102} fill={PIEL} /></g>
        <path d="M-96 -6 C-104 -92 -52 -124 0 -122 C62 -124 104 -88 98 -6 C84 -54 44 -76 -8 -68 C-50 -64 -80 -44 -96 -6 Z" fill="#3A2418" />
        {[-1, 1].map((l) => (
          <g key={l} transform={`translate(${l * 35} -4)`}>
            <path d={`M${-18} ${-30 - (1 - animo) * 6 * l * -1} L18 ${-30 + (1 - animo) * 6 * l * -1}`} stroke="#3A2418" strokeWidth={7} strokeLinecap="round" transform={`scale(${l} 1)`} />
            <ellipse rx={15} ry={13} fill="#fff" />
            <circle cx={0} cy={2} r={8} fill="#2A1710" />
            <circle cx={-3} cy={-1} r={3} fill="#fff" />
            {lid > 0 ? <rect x={-17} y={-15} width={34} height={lid} fill={PIEL} /> : null}
            <path d="M-14 20 Q0 28 14 20" stroke="#8E5A7E" strokeWidth={5} fill="none" opacity={(1 - animo) * 0.7} strokeLinecap="round" />
          </g>
        ))}
        <path d="M0 6 Q-10 26 4 30" stroke="#B9785A" strokeWidth={5} fill="none" strokeLinecap="round" />
        <circle cx={-52} cy={36} r={18} fill="#FF8F7A" opacity={0.15 + animo * 0.35} /><circle cx={52} cy={36} r={18} fill="#FF8F7A" opacity={0.15 + animo * 0.35} />
        <path d={`M-24 ${ye} Q0 ${yc} 24 ${ye}`} stroke="#6A2A1A" strokeWidth={7} fill="none" strokeLinecap="round" />
      </g>
      <path d={`M-118 -290 Q${E1.x} ${E1.y} ${H1.x} ${H1.y}`} stroke="#3F7F8F" strokeWidth={50} fill="none" strokeLinecap="round" />
      {movil}
      <circle cx={H1.x} cy={H1.y} r={28} fill={PIEL} />
      <path d={`M118 -290 Q${E2.x} ${E2.y} ${H2.x} ${H2.y + 20}`} stroke="#3F7F8F" strokeWidth={50} fill="none" strokeLinecap="round" />
      <circle cx={H2.x} cy={H2.y} r={28} fill={PIEL} />
    </g>
  );
};

// Letrero de madera clavado en el césped
const Letrero: React.FC<{x: number; y: number; texto: string; k: number; r?: number; w?: number}> = ({x, y, texto, k, r = 0, w = 250}) => (k <= 0 ? null : (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${back(k)})`}>
    <rect x={-10} y={-10} width={20} height={130} fill="#8A5A30" />
    <g filter="url(#bzVMad)"><rect x={-w / 2} y={-80} width={w} height={86} rx={14} fill="url(#bzMadH)" /></g>
    <Txt x={0} y={-22} s={46} c="#4A2A12">{texto}</Txt>
  </g>
));
// Número de pieza
const Num: React.FC<{n: number; k: number; x?: number; y?: number}> = ({n, k, x = 140, y = 560}) => (k <= 0 ? null : (
  <g transform={`translate(${x} ${y}) scale(${back(k)}) rotate(${(1 - clamp(k)) * -30})`}>
    <circle r={78} fill="#FFF4DE" stroke="#4A2A12" strokeWidth={8} />
    <circle r={62} fill="#F2B544" />
    <Txt x={0} y={34} s={96} c="#4A2A12">{String(n)}</Txt>
  </g>
));

// ───────────────────────── fondos ─────────────────────────
const Arbol: React.FC<{x: number; y: number; s?: number; t: number}> = ({x, y, s = 1, t}) => (
  <g transform={`translate(${x} ${y}) rotate(${Math.sin(t * 0.9 + x) * 1.5}) scale(${s})`}>
    <rect x={-22} y={-200} width={44} height={200} rx={10} fill="#7A4A28" />
    {[[-70, -250, 100], [70, -260, 104], [0, -330, 120], [-20, -220, 90], [40, -200, 80]].map(([a, b, r], i) => <circle key={i} cx={a} cy={b} r={r} fill="url(#bzCopa)" />)}
    {Array.from({length: 6}, (_, i) => <circle key={`f${i}`} cx={-90 + rnd(i, 21) * 180} cy={-360 + rnd(i, 22) * 200} r={9} fill="#F28A4A" opacity={0.8} />)}
  </g>
);
const Columpio: React.FC<{x: number; y: number; s?: number; t: number}> = ({x, y, s = 1, t}) => {
  const a = Math.sin(t * 1.7) * 20;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M-180 0 L-140 -320 L-100 0 M180 0 L140 -320 L100 0 M-150 -316 L150 -316" stroke="#C8503A" strokeWidth={16} fill="none" strokeLinecap="round" />
      <g transform={`rotate(${a} 0 -316)`}>
        <path d="M-50 -316 L-50 -80 M50 -316 L50 -80" stroke="#6A6A72" strokeWidth={5} />
        <rect x={-66} y={-90} width={132} height={22} rx={8} fill="#F2B544" />
      </g>
    </g>
  );
};
const Parque: React.FC<{t: number; gy?: number; sol?: number; dx?: number}> = ({t, gy = 1290, sol = 0.35, dx = 0}) => {
  const sy = lerp(gy - 40, 560, ease(sol));
  return (
    <g>
      <rect x={-800} y={-800} width={2680} height={gy + 900} fill="url(#bzCielo)" />
      <circle cx={790 + dx * 0.05} cy={sy} r={480} fill="url(#bzSol)" />
      <circle cx={790 + dx * 0.05} cy={sy} r={92} fill="#FFF4CC" />
      {[0, 1, 2, 3].map((i) => {
        const x = ((rnd(i, 51) * 1800 + t * (12 + i * 5)) % 1900) - 450 + dx * 0.1, y = 470 + rnd(i, 52) * 330;
        return <g key={i} transform={`translate(${x} ${y}) scale(${0.7 + rnd(i, 53) * 0.6})`} opacity={0.85}><ellipse rx={110} ry={34} fill="#FFF2EA" /><ellipse cx={-40} cy={-24} rx={60} ry={40} fill="#FFF6F0" /><ellipse cx={36} cy={-30} rx={70} ry={48} fill="#FFFAF6" /></g>;
      })}
      <g transform={`translate(${dx * 0.25} 0)`}>
        <path d={`M-800 ${gy - 120} Q-300 ${gy - 270} 100 ${gy - 150} T 900 ${gy - 175} T 1880 ${gy - 140} L1880 ${gy + 10} L-800 ${gy + 10} Z`} fill="#A7CD92" />
        <path d={`M-800 ${gy - 50} Q-200 ${gy - 150} 300 ${gy - 70} T 1300 ${gy - 95} T 1880 ${gy - 60} L1880 ${gy + 10} L-800 ${gy + 10} Z`} fill="#84BA6C" />
      </g>
      <g transform={`translate(${dx * 0.5} 0)`}>
        <Arbol x={-40} y={gy - 30} s={1.1} t={t} />
        <Arbol x={1060} y={gy - 20} s={1.2} t={t + 1} />
        <Arbol x={720} y={gy - 110} s={0.5} t={t + 2} />
        <Columpio x={250} y={gy - 70} s={0.6} t={t} />
      </g>
      <rect x={-800} y={gy} width={2680} height={1600} fill="url(#bzCesped)" />
      {Array.from({length: 46}, (_, i) => {
        const xx = rnd(i, 61) * 2000 - 460 + dx * 0.8, yy = gy + 24 + Math.pow(rnd(i, 62), 1.6) * 700, sw = Math.sin(t * 2 + i) * 8;
        return <path key={i} d={`M${xx} ${yy} q4 -30 ${sw} -54 M${xx + 12} ${yy} q8 -24 ${16 + sw} -40`} stroke="#3C7E2E" strokeWidth={5} fill="none" strokeLinecap="round" opacity={0.7} />;
      })}
      {Array.from({length: 12}, (_, i) => <circle key={`fl${i}`} cx={rnd(i, 63) * 1400 - 160 + dx * 0.8} cy={gy + 60 + rnd(i, 64) * 560} r={9} fill={i % 2 ? '#FFF6E0' : '#FFD25A'} />)}
    </g>
  );
};
// Hojas que caen por delante
const Hojas: React.FC<{t: number; n?: number; s?: number; semilla?: number}> = ({t, n = 8, s = 1, semilla = 3}) => (
  <g>{Array.from({length: n}, (_, i) => {
    const q = (t * (0.12 + rnd(i, semilla) * 0.1) + rnd(i, semilla + 1)) % 1;
    const x = rnd(i, semilla + 2) * 1200 - 60 + Math.sin(t * 1.3 + i) * 60, y = 440 + q * 1500;
    return <path key={i} d="M0 -26 C18 -12 18 12 0 26 C-18 12 -18 -12 0 -26 Z M0 -22 L0 22" transform={`translate(${x} ${y}) rotate(${t * 90 * (i % 2 ? 1 : -1) + i * 40}) scale(${s * (0.8 + rnd(i, semilla + 3) * 0.7)} ${s})`} fill={['#E8913A', '#9CC85A', '#F2B544', '#D86A3A'][i % 4]} stroke="#8A4A1A" strokeWidth={2} />;
  })}</g>
);
// Mesa de pícnic vista desde arriba con mantel de cuadros
const MesaArriba: React.FC<{t: number; rot?: number}> = ({t, rot = -3}) => (
  <g>
    <rect x={-800} y={-800} width={2680} height={3600} fill="url(#bzCesped)" />
    {Array.from({length: 30}, (_, i) => <path key={i} d={`M${rnd(i, 71) * 1300 - 100} ${rnd(i, 72) * 2100} l10 -30 l10 30`} stroke="#3C7E2E" strokeWidth={5} fill="none" opacity={0.6} />)}
    <g transform={`rotate(${rot} 540 1000)`}>
      <rect x={20} y={240} width={1040} height={1560} rx={30} fill="#000" opacity={0.18} transform="translate(18 24)" />
      <g filter="url(#bzVMad)"><rect x={20} y={240} width={1040} height={1560} rx={30} fill="url(#bzMadH)" /></g>
      {[0, 1, 2, 3, 4, 5].map((i) => <line key={i} x1={20 + i * 208} y1={240} x2={20 + i * 208} y2={1800} stroke="#8A5A30" strokeWidth={5} opacity={0.6} />)}
      <rect x={90} y={330} width={900} height={1380} fill="url(#bzCuadros)" />
      <path d={`M90 1710 ${Array.from({length: 18}, (_, i) => `l25 ${i % 2 ? -18 : 18} l25 ${i % 2 ? 18 : -18}`).join(' ')}`} stroke="#FFF5E8" strokeWidth={6} fill="none" />
    </g>
    {Array.from({length: 5}, (_, i) => <path key={`h${i}`} d="M0 -30 C20 -14 20 14 0 30 C-20 14 -20 -14 0 -30 Z" transform={`translate(${rnd(i, 75) * 1000 + 40} ${500 + rnd(i, 76) * 1200}) rotate(${i * 70 + Math.sin(t + i) * 8})`} fill={['#E8913A', '#9CC85A', '#F2B544'][i % 3]} opacity={0.9} />)}
  </g>
);
// Cocina de casa vista de frente: calida 0 = noche, 1 = luz cálida de mañana. Encimera en y = cy
const Cocina: React.FC<{t: number; calida: number; cy?: number}> = ({t, calida, cy = 1390}) => (
  <g>
    <rect x={-700} y={-700} width={2480} height={cy + 800} fill="url(#bzNoche)" />
    <rect x={-700} y={-700} width={2480} height={cy + 800} fill="url(#bzCalido)" opacity={calida} />
    <rect x={-700} y={cy - 340} width={2480} height={340} fill="url(#bzAzulejo)" />
    <g transform="translate(640 470)">
      <rect x={-20} y={-20} width={400} height={440} rx={16} fill="#E9DCC6" />
      <rect x={0} y={0} width={360} height={400} fill="url(#bzVNoche)" />
      <rect x={0} y={0} width={360} height={400} fill="url(#bzVDia)" opacity={calida} />
      <circle cx={270} cy={90} r={34} fill="#F4F2D8" opacity={1 - calida} />
      <circle cx={120} cy={300} r={70} fill="#FFE9A8" opacity={calida} />
      <g opacity={1 - calida * 0.8}><rect x={80} y={150} width={10} height={250} fill="#2A2E40" /><path d="M60 150 L110 150 L100 130 L70 130 Z" fill="#2A2E40" /><circle cx={85} cy={160} r={50} fill="url(#bzLuzC)" opacity={1 - calida} /></g>
      <rect x={172} y={0} width={16} height={400} fill="#E9DCC6" /><rect x={0} y={192} width={360} height={16} fill="#E9DCC6" />
    </g>
    <g transform="translate(60 640)">
      <rect x={0} y={0} width={420} height={22} rx={6} fill="#B58456" />
      {[0, 1, 2].map((i) => <g key={i} transform={`translate(${50 + i * 120} 0)`}><rect x={-34} y={-120 + i * 10} width={68} height={120 - i * 10} rx={14} fill={['#F2E2C0', '#E9B26A', '#CFE2C2'][i]} opacity={0.85} /><rect x={-38} y={-132 + i * 10} width={76} height={18} rx={6} fill="#A0623A" /></g>)}
      <g transform="translate(380 0)"><path d="M-30 0 L30 0 L24 -60 L-24 -60 Z" fill="#C86A44" />{[-1, 0, 1].map((l) => <path key={l} d={`M0 -60 Q${l * 40} -110 ${l * 30} -140`} stroke="#4E9A38" strokeWidth={10} fill="none" strokeLinecap="round" />)}</g>
    </g>
    <line x1={330} y1={-50} x2={330} y2={480} stroke="#2A2030" strokeWidth={6} />
    <path d="M270 520 L390 520 L360 470 L300 470 Z" fill="#E0703A" />
    <ellipse cx={330} cy={760} rx={340} ry={360} fill="url(#bzLuzC)" opacity={lerp(0.35, 0.8, calida)} />
    <g filter="url(#vDuro)"><rect x={-700} y={cy - 24} width={2480} height={48} fill="url(#bzEncim)" /></g>
    <rect x={-700} y={cy + 24} width={2480} height={900} fill="url(#bzMueble)" />
    {[0, 1, 2, 3].map((i) => <rect key={i} x={30 + i * 270} y={cy + 70} width={240} height={600} rx={14} fill="none" stroke="#2A3A32" strokeWidth={5} opacity={0.6} />)}
    <rect x={-700} y={-700} width={2480} height={cy + 800} fill="#0A1030" opacity={(1 - calida) * 0.25} />
  </g>
);
// Plato visto desde arriba (centrado)
const PlatoArriba: React.FC<{x: number; y: number; r?: number}> = ({x, y, r = 380}) => (
  <g transform={`translate(${x} ${y})`}>
    <ellipse cx={20} cy={30} rx={r + 10} ry={r + 10} fill="#000" opacity={0.18} />
    <g filter="url(#bzVPlato)"><circle r={r} fill="url(#bzPlato)" /></g>
    <circle r={r * 0.78} fill="none" stroke="#E2DACB" strokeWidth={6} />
  </g>
);
// Móvil sencillo de una persona (no es Caluru), centrado
const MovilSimple: React.FC<{x: number; y: number; s?: number; r?: number; children?: React.ReactNode; luz?: number}> = ({x, y, s = 1, r = 0, children, luz = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    {luz > 0 ? <rect x={-100} y={-170} width={200} height={340} rx={40} fill="#9FE0FF" opacity={luz * 0.5} /> : null}
    <rect x={-80} y={-150} width={160} height={300} rx={28} fill="#1C2028" />
    <rect x={-68} y={-134} width={136} height={268} rx={18} fill="#DDEBF2" />
    {children}
  </g>
);

// Balancín de madera con carita en el pie. ang > 0 baja el lado derecho. izq/der: lo que va encima de cada extremo
const R_B = 300;
const extremo = (ang: number, lado: number): P => { const a = rad(ang); return {x: lado * R_B * Math.cos(a) + 24 * Math.sin(a), y: -176 + lado * R_B * Math.sin(a) - 24 * Math.cos(a)}; };
const Balancin: React.FC<{t: number; x?: number; y?: number; s?: number; ang: number; boca?: Boca; mx?: number; izq?: React.ReactNode; der?: React.ReactNode}> = ({t, x = 540, y = 1330, s = 1, ang, boca = 'feliz', mx = 0, izq, der}) => {
  const pl = extremo(ang, -1), pr = extremo(ang, 1);
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <Sombra x={0} y={8} rx={560} ry={46} />
      <g filter="url(#bzVMad)"><path d="M-140 0 L-56 -176 L56 -176 L140 0 Z" fill="url(#bzMad)" /></g>
      <g transform={`rotate(${ang} 0 -176)`} filter="url(#bzVMad)">
        <rect x={-390} y={-200} width={780} height={40} rx={20} fill="url(#bzMadH)" />
      </g>
      <circle cx={0} cy={-176} r={20} fill="#6A6A72" stroke="#3A3A42" strokeWidth={5} />
      <Cara t={t} x={0} y={-86} s={0.36} mx={mx} boca={boca} sep={60} />
      <g transform={`translate(${pl.x} ${pl.y})`}>{izq}</g>
      <g transform={`translate(${pr.x} ${pr.y})`}>{der}</g>
    </g>
  );
};
// De coordenadas del dibujo a pantalla con una Cam sin giro
const aP = (z: number, fx: number, fy: number, p: P): P => ({x: 540 + z * (p.x - fx), y: 960 + z * (p.y - fy)});
// Mata de hierba en primer plano
const Mata: React.FC<{x: number; y: number; s?: number; t: number; flip?: boolean}> = ({x, y, s = 1, t, flip = false}) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
    {Array.from({length: 9}, (_, i) => { const a = -60 + i * 15, sw = Math.sin(t * 2.4 + i) * 10; return <path key={i} d={`M${i * 14} 0 Q${i * 14 + a * 0.6} -120 ${i * 14 + a * 1.4 + sw} -${200 + rnd(i, 91) * 120}`} stroke={i % 2 ? '#2F6A26' : '#46902F'} strokeWidth={18} fill="none" strokeLinecap="round" />; })}
  </g>
);

// ═════════════════════════ ESCENAS ═════════════════════════

// e0 · «¿Por qué dos dietas opuestas bajan casi lo mismo?»
const EscGancho: React.FC<E> = ({t, c}) => {
  const tOp = c('opuestas'), tBaj = c('bajan'), tCasi = c('casi'), tMis = c('mismo');
  const amp = lerp(13, 1, ease(prog(t, tCasi - 0.25, tMis + 0.1)));
  const ang = amp * Math.cos(t * 4.4) + golpe(t, tMis, 0.6) * 2.2 * Math.sin(t * 46);
  const k2 = easeOut(prog(t, tBaj - 0.06, tBaj + 0.1));
  const z = lerp(1.08 + t * 0.03, 1.3, k2), fy = lerp(970, 1060, k2);
  const mira = t > tOp ? 1 : 0, boca: Boca = t > tCasi ? 'o' : t > tOp ? 'o' : 'feliz';
  const salta = (q: number) => -Math.abs(Math.sin(t * 4.4 + q)) * 10;
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={z} fx={540} fy={fy} rot={k2 * -1.5}>
        <Parque t={t} sol={0.3 + t * 0.04} dx={-t * 20} />
        <Letrero x={230} y={1450} texto="DIETA A" k={prog(t, tOp - 0.3, tOp - 0.05)} r={-4} />
        <Letrero x={830} y={1450} texto="DIETA B" k={prog(t, tOp - 0.1, tOp + 0.15)} r={4} />
        <Balancin t={t} ang={ang} mx={clamp(ang / 12, -1, 1)} boca={t > tMis ? 'o' : 'feliz'}
          izq={<Bandeja w={180}><Tostada x={-70} y={-12} s={0.9} r={-8} /><Aguacate t={t} x={50} y={-12 + salta(0)} s={0.92} r={Math.sin(t * 3) * 4} mx={mira} boca={boca} /></Bandeja>}
          der={<Bandeja w={180}><ArrozPollo t={t} x={-20} y={-12 + salta(1)} s={0.92} mx={-mira} boca={boca} /></Bandeja>} />
        {[0, 1, 2, 3, 4, 5].map((i) => <circle key={i} cx={540 + Math.cos(i * 1.05) * 130} cy={1150 + Math.sin(i * 1.05) * 60} r={10 * golpe(t, tMis, 0.5)} fill="#FFE9A0" />)}
      </Cam>
      <Hojas t={t} n={9} />
      <Mata x={-40} y={1960} s={1.3} t={t} />
      <Mata x={1120} y={1960} s={1.2} t={t + 1} flip />
      <Vin />
    </g>
  );
};

// Pieza de puzle (centrada, 340 de lado con dos salientes)
const PUZ = 'M-170 -170 L170 -170 L170 -44 C214 -66 246 -32 246 0 C246 32 214 66 170 44 L170 170 L44 170 C66 214 32 246 0 246 C-32 246 -66 214 -44 170 L-170 170 Z';
const Pieza: React.FC<{x: number; y: number; k: number; n: number; color: string; r?: number; o?: number; children?: React.ReactNode}> = ({x, y, k, n, color, r = 0, o = 1, children}) => (k <= 0 ? null : (
  <g transform={`translate(${x} ${y}) rotate(${r + (1 - clamp(k)) * 25}) scale(${lerp(1.7, 1, clamp(k)) * (k > 1 ? k : 1)})`} opacity={o * clamp(k * 3)}>
    <path d={PUZ} fill="#000" opacity={0.2} transform="translate(14 20)" />
    <g filter="url(#vDuro)"><path d={PUZ} fill={color} /></g>
    {children}
    <circle cx={-122} cy={-122} r={38} fill="#FFF4DE" />
    <Txt x={-122} y={-104} s={52} c="#4A2A12">{String(n)}</Txt>
  </g>
));
// e1 · «Son cuatro piezas; la última se va sin avisar.»
const EscPiezas: React.FC<E> = ({t, c}) => {
  const tE = [c('Son'), c('cuatro'), c('piezas'), c('piezas') + 0.22], tUlt = c('última'), tVa = c('va'), tSin = c('sin');
  const kz = easeOut(prog(t, tUlt - 0.08, tUlt + 0.12));
  const z = lerp(1.0, 1.55, kz), fx = lerp(540, 760, kz), fy = lerp(990, 1210, kz);
  const se = prog(t, tVa - 0.05, tSin + 0.4), parpa = se > 0 && se < 1 ? (Math.sin(t * 40) > 0 ? 1 : 0.4) : 1;
  const o4 = lerp(1, 0.28, se) * parpa;
  const kk = (i: number) => back(prog(t, tE[i] - 0.04, tE[i] + 0.2));
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={z} fx={fx} fy={fy} rot={Math.sin(t * 1.2) * 0.8}>
        <MesaArriba t={t} />
        <g transform="translate(150 1520)"><rect x={-90} y={-70} width={180} height={140} rx={10} fill="#FFFFFF" opacity={0.9} transform="rotate(-12)" /><path d="M-60 -40 L60 30" stroke="#E5574A" strokeWidth={6} opacity={0.5} /></g>
        <g transform="translate(900 520)"><circle r={78} fill="#E8F6FA" opacity={0.85} /><circle r={62} fill="#FFE27A" /><circle cx={-18} cy={-16} r={14} fill="#fff" opacity={0.7} /><rect x={20} y={-90} width={12} height={110} rx={6} fill="#E5574A" transform="rotate(30)" /></g>
        <Pieza x={330} y={760} k={kk(0)} n={1} color="#F2C27A" r={-4}>
          <path d="M-90 80 L-30 20 L30 20 L90 80 Z" fill="#B87A44" /><rect x={-140} y={0} width={280} height={24} rx={12} fill="#D49A5A" transform={`rotate(${Math.sin(t * 4) * 10})`} />
          <Manzana t={t} x={-100} y={-40} s={0.42} /><Zapato x={100} y={-10} s={0.36} />
        </Pieza>
        <Pieza x={750} y={760} k={kk(1)} n={2} color="#F59A7A" r={5}>
          <Paquete tipo={0} t={t} x={-40} y={110} s={0.75} mx={0.6} /><Paquete tipo={2} t={t} x={80} y={110} s={0.6} mx={-0.8} />
        </Pieza>
        <Pieza x={330} y={1200} k={kk(2)} n={3} color="#9ED08A" r={3}>
          <circle r={130} fill="url(#bzPlato)" /><path d="M0 -130 A130 130 0 0 0 0 130 Z" fill="#6DB24A" />
          <Brocoli t={t} x={-62} y={40} s={0.38} /><circle cx={60} cy={20} r={50} fill="url(#bzArroz)" />
        </Pieza>
        <Pieza x={750} y={1200} k={kk(3)} n={4} color="#8FC2E8" r={-3} o={o4}>
          <Musculo id="bzM1" t={t} x={0} y={20} s={0.5} alza={0.6} pesa boca={t > tVa ? 'o' : 'feliz'} sudor={se} mx={-0.6} />
        </Pieza>
        {se > 0 ? <path d={PUZ} transform="translate(750 1200) rotate(-3)" fill="none" stroke="#FFFFFF" strokeWidth={10} strokeDasharray="28 20" strokeDashoffset={-t * 80} opacity={0.9} /> : null}
        <g transform={`translate(${lerp(140, 520, t / 3)} 1460)`}>
          <ellipse cx={20} cy={30} rx={90} ry={20} fill="#000" opacity={0.15} />
          <path d="M-70 26 Q20 8 90 26 Q60 40 -70 34 Z" fill="#D9B48A" />
          <g filter="url(#vDuro)"><circle cx={0} cy={-10} r={52} fill="#C8803A" /></g>
          <path d="M0 -10 m-30 0 a30 30 0 1 1 30 30 a18 18 0 1 1 -14 -20" stroke="#7A4A1A" strokeWidth={6} fill="none" />
          <path d="M70 24 L84 -30 M90 24 L108 -24" stroke="#D9B48A" strokeWidth={8} strokeLinecap="round" />
          <circle cx={84} cy={-34} r={9} fill="#2A1710" /><circle cx={108} cy={-28} r={9} fill="#2A1710" />
        </g>
      </Cam>
      <Hojas t={t} n={5} semilla={9} />
      <Vin />
    </g>
  );
};

// Comensal: persona redonda pequeña del estudio
const Comensal: React.FC<{x: number; y: number; s?: number; col: string; t: number; i: number; salto?: number}> = ({x, y, s = 1, col, t, i, salto = 0}) => {
  const b = -Math.abs(Math.sin(t * 9 + i)) * 26 * salto;
  return (
    <g transform={`translate(${x} ${y + b}) scale(${s})`}>
      <ellipse cx={0} cy={30} rx={34} ry={10} fill="#000" opacity={0.16} />
      <circle r={34} fill={col} />
      <circle cx={-10} cy={-12} r={10} fill="#fff" opacity={0.35} />
      <circle cx={-11} cy={-2} r={5} fill="#2A1710" /><circle cx={11} cy={-2} r={5} fill="#2A1710" />
      <path d={salto > 0.3 ? 'M-12 10 Q0 24 12 10' : 'M-10 12 Q0 18 10 12'} stroke="#2A1710" strokeWidth={4} fill="none" strokeLinecap="round" />
    </g>
  );
};
const MESES = ['ENE', 'FEB', 'MAR', 'ABR', 'MAY', 'JUN', 'JUL', 'AGO', 'SEP', 'OCT', 'NOV', 'DIC'];
// e2 · «Seiscientas personas, un año: menos carbohidratos o grasa, resultado parecido.»
const EscEstudio: React.FC<E> = ({t, c}) => {
  const tSei = c('Seiscientas'), tPer = c('personas'), tUn = c('un'), tMen = c('menos'), tCar = c('carbohidratos'), tGra = c('grasa'), tRes = c('resultado'), tPar = c('parecido');
  const B = t >= tMen - 0.05;
  const hex = (n: number): P[] => { const out: P[] = []; let k = 0; for (let ring = 0; k < n; ring++) { if (ring === 0) { out.push({x: 0, y: 0}); k++; continue; } for (let j = 0; j < ring * 6 && k < n; j++, k++) { const a = (j / (ring * 6)) * Math.PI * 2; out.push({x: Math.cos(a) * ring * 74, y: Math.sin(a) * ring * 74}); } } return out; };
  const H = hex(37);
  const mes = Math.min(11, Math.max(0, Math.floor((t - tUn) / ((tMen - tUn) / 12))));
  if (!B) {
    const z = 1.06 - t * 0.02;
    return (
      <g>
        <LuzDefs /><MisDefs />
        <Cam z={z} fx={540} fy={1000} rot={-1}>
          <MesaArriba t={t} rot={2} />
          {[{cx: 300, col: '#F2B544'}, {cx: 790, col: '#7FC8E8'}].map((g, gi) => H.map((p, i) => {
            const k = back(prog(t, tSei + (i / 37) * (tPer + 0.3 - tSei) + gi * 0.08, tSei + 0.2 + (i / 37) * (tPer + 0.3 - tSei) + gi * 0.08));
            return k > 0 ? <Comensal key={`${gi}-${i}`} x={g.cx + p.x * 0.92} y={1080 + p.y * 1.0} s={k * 0.95} col={i % 3 ? g.col : '#F28A6A'} t={t} i={i} salto={golpe(t, tAnoSafe(c), 0.5)} /> : null;
          }))}
        </Cam>
        <g transform={`translate(540 640) scale(${back(prog(t, tSei - 0.05, tSei + 0.2)) * (1 - prog(t, tUn - 0.1, tUn + 0.05))})`}>
          <rect x={-200} y={-100} width={400} height={170} rx={40} fill="#FFF4DE" stroke="#4A2A12" strokeWidth={8} />
          <Txt x={0} y={40} s={130} c="#4A2A12">600</Txt>
        </g>
        {t > tUn - 0.1 ? (
          <g transform={`translate(540 660) scale(${back(prog(t, tUn - 0.1, tUn + 0.15))})`}>
            <g filter="url(#vDuro)"><rect x={-130} y={-120} width={260} height={230} rx={22} fill="#FFFFFF" /></g>
            <rect x={-130} y={-120} width={260} height={70} rx={22} fill="#E5574A" />
            {[-70, 0, 70].map((xx) => <rect key={xx} x={xx - 8} y={-140} width={16} height={44} rx={8} fill="#5A5A62" />)}
            <Txt x={0} y={50} s={92} c="#4A2A12">{MESES[mes]}</Txt>
            {Math.floor((t - tUn) * 8) % 2 === 0 && mes < 11 ? <path d="M-130 -50 Q0 -110 130 -50" fill="#FFFFFF" opacity={0.8} /> : null}
          </g>
        ) : null}
        <Fuente x={540} y={1480} texto="Gardner 2018 · JAMA" k={prog(t, tSei, tSei + 0.3)} />
        <Vin />
      </g>
    );
  }
  const u = t - tMen;
  const pila = (lado: number) => { const n = Math.floor(clamp((t - tRes + 0.1) / 0.5) * 6); return Array.from({length: n}, (_, i) => <g key={i} transform={`translate(${lado * 150} ${1290 - i * 40})`}><g filter="url(#vDuro)"><ellipse rx={78} ry={26} fill="#E9B54A" /></g><ellipse cy={-6} rx={64} ry={18} fill="#FFD86A" /></g>); };
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={0.98 + u * 0.05} fx={540} fy={1080} rot={0.8}>
        <Parque t={t} gy={1240} sol={0.45} dx={-u * 30} />
        {Array.from({length: 11}, (_, i) => <Comensal key={`a${i}`} x={110 + (i % 4) * 66 + (Math.floor(i / 4) % 2) * 30} y={1300 + Math.floor(i / 4) * 60} s={1.1} col={i % 3 ? '#F2B544' : '#F28A6A'} t={t} i={i} salto={prog(t, tPar, tPar + 0.1)} />)}
        {Array.from({length: 11}, (_, i) => <Comensal key={`b${i}`} x={760 + (i % 4) * 66 - (Math.floor(i / 4) % 2) * 30} y={1300 + Math.floor(i / 4) * 60} s={1.1} col={i % 3 ? '#7FC8E8' : '#F28A6A'} t={t} i={i + 3} salto={prog(t, tPar, tPar + 0.1)} />)}
        <Letrero x={240} y={1160} texto="– CARBOS" w={290} k={prog(t, tCar - 0.1, tCar + 0.15)} r={-3} />
        <Letrero x={850} y={1160} texto="– GRASA" w={270} k={prog(t, tGra - 0.1, tGra + 0.15)} r={3} />
        <g transform="translate(540 0)">{pila(-1)}{pila(1)}</g>
        <Sombra x={540} y={1300} rx={320} ry={30} />
        {t > tPar - 0.05 ? <g transform={`translate(540 1100) scale(${back(prog(t, tPar - 0.05, tPar + 0.2))})`}><circle r={80} fill="#FFF4DE" stroke="#4A2A12" strokeWidth={8} /><rect x={-42} y={-28} width={84} height={18} rx={9} fill="#4A2A12" /><rect x={-42} y={12} width={84} height={18} rx={9} fill="#4A2A12" /></g> : null}
        {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => <circle key={i} cx={540 + Math.cos(i * 0.8) * (90 + 140 * prog(t, tPar, tPar + 0.4))} cy={1100 + Math.sin(i * 0.8) * (90 + 140 * prog(t, tPar, tPar + 0.4))} r={12} fill="#FFE27A" opacity={golpe(t, tPar, 0.5)} />)}
      </Cam>
      <Hojas t={t} n={6} semilla={13} />
      <Mata x={-60} y={1960} s={1.1} t={t} />
      <Vin />
    </g>
  );
};
const tAnoSafe = (c: E['c']) => c('año');

// e5 · «Pieza dos: ¿qué se cuela? Ultraprocesados: quinientas calorías diarias, en un estudio.»
const EscCuela: React.FC<E> = ({t, c}) => {
  const tPie = c('Pieza'), tQue = c('qué'), tSe = c('se'), tCue = c('cuela'), tUlt = c('Ultraprocesados'), tQui = c('quinientas'), tDia = c('diarias'), tEn = c('en'), tEst = c('estudio');
  const B = t >= tQui - 0.05;
  const tL = [tQue, tSe + 0.1, tCue + 0.2, tUlt + 0.1];
  const dst: P[] = [{x: -130, y: -12}, {x: 140, y: -12}, {x: -40, y: -170}, {x: 90, y: -190}];
  const n = tL.filter((q) => t > q + 0.25).length;
  if (!B) {
    const ang = lerp(6, -16, ease(prog(t, tQue, tUlt + 0.5))) + Math.sin(t * 3) * 1 - tL.reduce((a, q) => a + golpe(t, q + 0.25, 0.3) * 3, 0);
    const z = 1.32, fx = lerp(400, 360, t / 3), fy = 930;
    return (
      <g>
        <LuzDefs /><MisDefs />
        <Cam z={z} fx={fx} fy={fy} rot={-2 - n * 0.6}>
          <Parque t={t + 9} sol={0.6} dx={-t * 20} />
          <Balancin t={t} ang={ang} boca={n > 1 ? 'o' : 'feliz'} mx={-0.9}
            izq={<Bandeja w={220}>
              <Manzana t={t} x={-10} y={-104} s={0.8} mx={n > 0 ? -0.8 : 0} my={-0.3} boca={n > 0 ? 'o' : 'feliz'} r={-n * 5} />
              {tL.map((q, i) => {
                const k = prog(t, q - 0.05, q + 0.25), salto = Math.sin(k * Math.PI) * 220;
                const x = lerp(-900, dst[i].x, easeOut(k)), y = lerp(dst[i].y, dst[i].y, k) - salto;
                return k > 0 ? <Paquete key={i} tipo={i} t={t} x={x} y={y} s={0.85} r={Math.sin(t * 8 + i) * 6} mx={k < 1 ? 0.9 : -0.7} /> : null;
              })}
            </Bandeja>}
            der={<Bandeja w={150}><Calabacin t={t} x={0} y={-50} s={0.6} boca="o" /></Bandeja>} />
        </Cam>
        <Num n={2} k={prog(t, tPie - 0.05, tPie + 0.2)} />
        <Rot x={560} y={600} ax={360} ay={760} k={prog(t, tUlt, tUlt + 0.25)}>ultraprocesados</Rot>
        <Hojas t={t} n={6} semilla={25} />
        <Vin />
      </g>
    );
  }
  const u = t - tQui;
  const kN = back(prog(t, tQui - 0.05, tQui + 0.2)), lupa = easeOut(prog(t, tEn - 0.1, tEst + 0.2));
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={1.05 + u * 0.04} fx={540} fy={1020} rot={1.5}>
        <Parque t={t + 9} sol={0.62} gy={1380} dx={-u * 40} />
        <g transform="translate(0 0)">
          <Paquete tipo={1} t={t} x={190} y={1420} s={1.3} r={-8} mx={0.6} />
          <Paquete tipo={2} t={t} x={900} y={1420} s={1.3} r={8} mx={-0.6} />
          <Paquete tipo={3} t={t} x={780} y={1450} s={1.0} r={4} mx={-0.8} />
          <g transform={`translate(540 1440) scale(${2.3 * (1 + golpe(t, tQui, 0.3) * 0.08)})`}>
            <Paquete tipo={0} t={t} x={0} y={0} s={1} mx={0.2} boca="risa" />
            <clipPath id="bzVentana"><rect x={-56} y={-118} width={112} height={100} rx={20} /></clipPath>
            <rect x={-56} y={-118} width={112} height={100} rx={20} fill="#6E3A12" />
            <g clipPath="url(#bzVentana)">
              {Array.from({length: 9}, (_, i) => <ellipse key={i} cx={-50 + (i % 3) * 50 + rnd(i, 3) * 10} cy={-100 + Math.floor(i / 3) * 34 + Math.sin(t * 3 + i) * 3} rx={26} ry={14} fill="#FFD86A" stroke="#C98A20" strokeWidth={3} transform={`rotate(${rnd(i, 4) * 60 - 30} ${-50 + (i % 3) * 50} ${-100 + Math.floor(i / 3) * 34})`} />)}
              {[0, 1, 2].map((i) => <circle key={`o${i}`} cx={-30 + i * 30} cy={-30 - ((t * 30 + i * 20) % 80)} r={6} fill="#FFE9A0" opacity={0.85} />)}
            </g>
            <rect x={-56} y={-118} width={112} height={100} rx={20} fill="none" stroke="#FFF4DE" strokeWidth={4} strokeDasharray="10 7" />
          </g>
          <Manzana t={t} x={330} y={1510} s={0.7} r={-20} boca="o" mx={0.8} my={-0.6} />
        </g>
      </Cam>
      {kN > 0 ? (
        <g transform={`translate(540 640) scale(${kN}) rotate(-3)`}>
          <g filter="url(#bzVMad)"><rect x={-260} y={-120} width={520} height={210} rx={30} fill="url(#bzMadH)" /></g>
          <Txt x={0} y={50} s={160} c="#4A2A12">+500</Txt>
        </g>
      ) : null}
      {t > tDia - 0.1 ? <g transform={`translate(540 800) scale(${back(prog(t, tDia - 0.1, tDia + 0.15))})`}><rect x={-170} y={-46} width={340} height={84} rx={42} fill="#E5574A" /><Txt x={0} y={20} s={52} c="#FFF4DE">kcal al día</Txt></g> : null}
      {lupa > 0 ? (
        <g transform={`translate(${lerp(1200, 760, lupa) + Math.sin(t * 4) * 20} ${1060 + Math.cos(t * 3) * 14}) rotate(-25)`}>
          <circle r={90} fill="#CFF0FF" opacity={0.35} stroke="#3A3F48" strokeWidth={18} />
          <rect x={-14} y={96} width={28} height={140} rx={12} fill="#7A4A28" />
          <path d="M-50 -40 Q-30 -66 0 -70" stroke="#fff" strokeWidth={10} fill="none" strokeLinecap="round" opacity={0.8} />
        </g>
      ) : null}
      <Fuente x={540} y={1540} texto="Hall 2019 · Cell Metabolism" k={prog(t, tEn - 0.05, tEn + 0.25)} />
      <Num n={2} k={1} />
      <Vin />
    </g>
  );
};

// e6 · «Pieza tres: medio plato de verduras, volumen con pocas calorías.»
const EscPlato: React.FC<E> = ({t, c}) => {
  const tPie = c('Pieza'), tMed = c('medio'), tPla = c('plato'), tDe = c('de'), tVer = c('verduras'), tVol = c('volumen'), tPoc = c('pocas'), tCal = c('calorías');
  const B = t >= tVol - 0.05;
  const cae = (q: number) => { const k = prog(t, q - 0.08, q + 0.2); return {k, s: k <= 0 ? 0 : lerp(2.2, 1, easeIn(k)) * (1 + golpe(t, q + 0.2, 0.25) * 0.12)}; };
  if (!B) {
    const vs = [cae(tMed), cae(tPla), cae(tDe + 0.05), cae(tVer + 0.1)];
    const linea = easeOut(prog(t, 0, 0.35));
    return (
      <g>
        <LuzDefs /><MisDefs />
        <Cam z={1.05 + t * 0.04} fx={540} fy={1010} rot={-2 + t}>
          <MesaArriba t={t} rot={-6} />
          <PlatoArriba x={540} y={1010} r={410} />
          <g transform="translate(680 1000)"><circle r={130} fill="url(#bzArroz)" />{Array.from({length: 18}, (_, i) => <ellipse key={i} cx={-100 + rnd(i, 31) * 200} cy={-90 + rnd(i, 32) * 180} rx={10} ry={4} fill="#fff" stroke="#E2D6BC" strokeWidth={1.5} transform={`rotate(${rnd(i, 33) * 180} ${-100 + rnd(i, 31) * 200} ${-90 + rnd(i, 32) * 180})`} />)}</g>
          <g filter="url(#vQueso)">{[0, 1, 2].map((i) => <rect key={i} x={620 + i * 40} y={1170 + i * 8} width={70} height={170} rx={28} fill="url(#bzPollo)" transform={`rotate(${-20 + i * 14} ${655 + i * 40} 1250)`} />)}</g>
          {[0, 1, 2].map((i) => <path key={`m${i}`} d={`M${634 + i * 40} ${1230 + i * 8} l40 -10`} stroke="#9A5A22" strokeWidth={6} opacity={0.7} transform={`rotate(${-20 + i * 14} ${655 + i * 40} 1250)`} />)}
          <path d={`M540 ${1010 - 400 * linea} L540 ${1010 + 400 * linea}`} stroke="#4E9A38" strokeWidth={22} strokeLinecap="round" />
          {Array.from({length: 16}, (_, i) => { const y = 630 + i * 50; return y < 1010 - 400 + 800 * linea ? <path key={i} d={`M540 ${y} l${i % 2 ? 22 : -22} -30`} stroke="#6DB24A" strokeWidth={8} strokeLinecap="round" /> : null; })}
          {vs[3].k > 0 ? <g transform={`translate(400 1010) scale(${vs[3].s}) rotate(70)`}><Calabacin t={t} x={0} y={0} s={0.9} cara={false} /></g> : null}
          {vs[0].k > 0 ? <g transform={`translate(380 900) scale(${vs[0].s})`}><Brocoli t={t} x={0} y={110} s={0.95} mx={0.5} boca="risa" /></g> : null}
          {vs[1].k > 0 ? <g transform={`translate(290 1130) scale(${vs[1].s})`}><Zanahoria t={t} x={0} y={60} s={0.85} r={-40} mx={0.5} /></g> : null}
          {vs[2].k > 0 ? <g transform={`translate(440 1240) scale(${vs[2].s})`}><Tomate t={t} x={0} y={0} s={0.8} mx={0.6} boca="risa" /></g> : null}
        </Cam>
        <Num n={3} k={prog(t, tPie - 0.05, tPie + 0.2)} />
        <Vin />
      </g>
    );
  }
  const u = t - tVol, alto = easeOut(prog(t, tVol - 0.05, tVol + 0.3)), med = 0.13 * easeOut(prog(t, tPoc - 0.1, tCal + 0.2));
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={1.2 + u * 0.06} fx={520} fy={1000} rot={1}>
        <Parque t={t + 12} sol={0.66} gy={1200} dx={-u * 30} />
        <g filter="url(#bzVMad)"><rect x={-300} y={1390} width={1680} height={600} fill="url(#bzMad)" /></g>
        <rect x={-300} y={1390} width={1680} height={20} fill="#FFE2B0" opacity={0.6} />
        <Sombra x={440} y={1400} rx={360} ry={40} />
        <g filter="url(#bzVPlato)"><ellipse cx={440} cy={1380} rx={340} ry={56} fill="url(#bzPlato)" /></g>
        <g transform={`translate(0 ${(1 - alto) * 300})`}>
          <Calabacin t={t} x={330} y={1320} s={0.8} r={-6} cara={false} />
          {[0, 1, 2].map((i) => <g key={i} transform={`translate(${520 + i * 60} ${1330 - i * 4})`}><ellipse rx={44} ry={44} fill="#5E9A3A" /><circle r={34} fill="#E8F2C0" />{[0, 1, 2, 3, 4].map((j) => <circle key={j} cx={Math.cos(j * 1.25) * 16} cy={Math.sin(j * 1.25) * 16} r={4} fill="#C8D890" />)}</g>)}
          <Zanahoria t={t} x={250} y={1250} s={0.9} r={-70} mx={0.4} />
          <Tomate t={t} x={600} y={1180} s={1.05} partido boca="risa" mx={-0.4} />
          <Brocoli t={t} x={420} y={1250} s={1.25} boca="risa" mx={0.4} />
        </g>
        {alto > 0 ? <g opacity={alto}>
          <path d={`M130 1370 L130 ${lerp(1370, 760, alto)}`} stroke="#FFF4DE" strokeWidth={12} strokeLinecap="round" />
          <path d={`M100 ${lerp(1370, 760, alto) + 40} L130 ${lerp(1370, 760, alto)} L160 ${lerp(1370, 760, alto) + 40}`} stroke="#FFF4DE" strokeWidth={12} fill="none" strokeLinecap="round" strokeLinejoin="round" />
        </g> : null}
        <g transform="translate(830 1040)">
          <g filter="url(#vDuro)"><rect x={-60} y={-330} width={120} height={660} rx={60} fill="#F4F0E8" /></g>
          <rect x={-34} y={-300} width={68} height={600} rx={34} fill="#E2DACB" />
          <rect x={-34} y={300 - 600 * med} width={68} height={600 * med} rx={34} fill="#E5574A" />
          <circle cx={0} cy={300} r={56} fill="#E5574A" />
          {[0, 1, 2, 3, 4].map((i) => <line key={i} x1={36} x2={60} y1={-240 + i * 120} y2={-240 + i * 120} stroke="#8A7A66" strokeWidth={6} />)}
        </g>
      </Cam>
      <Rot x={300} y={620} ax={200} ay={760} k={prog(t, tVol, tVol + 0.25)}>volumen</Rot>
      <Rot x={740} y={560} ax={890} ay={660} k={prog(t, tPoc - 0.1, tPoc + 0.15)}>calorías</Rot>
      <Num n={3} k={1} />
      <Hojas t={t} n={5} semilla={29} />
      <Vin />
    </g>
  );
};

// El brazo en corte: piel, capa de grasa (gotitas), músculo y hueso
const BrazoCorte: React.FC<{t: number; cx?: number; cy?: number; R?: number; huecos?: number[]}> = ({t, cx = 540, cy = 1060, R = 520, huecos = []}) => (
  <g>
    <rect x={-800} y={-800} width={2680} height={3600} fill="url(#bzBrazo)" />
    {Array.from({length: 18}, (_, i) => <circle key={i} cx={rnd(i, 81) * 1080} cy={((rnd(i, 82) * 2000 - t * 40) % 2000 + 2000) % 2000} r={6 + rnd(i, 83) * 10} fill="#FFFFFF" opacity={0.35} />)}
    <circle cx={cx} cy={cy} r={R} fill="#F4C2A0" />
    <circle cx={cx} cy={cy} r={R - 30} fill="#F9E6A0" />
    {Array.from({length: 34}, (_, i) => { if (huecos.includes(i)) return null; const a = (i / 34) * Math.PI * 2, rr = R - 85; return <circle key={i} cx={cx + Math.cos(a) * rr} cy={cy + Math.sin(a) * rr} r={46} fill="url(#bzGota)" stroke="#E9B54A" strokeWidth={3} />; })}
    <circle cx={cx} cy={cy} r={R - 140} fill="url(#bzTejido)" />
    {Array.from({length: 14}, (_, i) => { const a = rnd(i, 85) * Math.PI * 2, rr = rnd(i, 86) * (R - 180); return <circle key={`v${i}`} cx={cx + Math.cos(a) * rr} cy={cy + Math.sin(a) * rr} r={8 + rnd(i, 87) * 8} fill="#C8203C" opacity={0.6} />; })}
    <g transform={`translate(${cx + 210} ${cy + 230})`}><circle r={78} fill="#F4EEDD" /><circle r={46} fill="#E8B98A" />{[0, 1, 2, 3, 4].map((j) => <circle key={j} cx={Math.cos(j * 1.3) * 22} cy={Math.sin(j * 1.3) * 22} r={6} fill="#C98A5A" />)}</g>
  </g>
);
// e7 + e8 · «Pero no todo lo que baja es grasa.» «Una cuarta parte puede ser músculo.»
const EscBrazo: React.FC<E> = ({t, c}) => {
  const tPero = c('Pero'), tTodo = c('todo'), tBaja = c('baja'), tGra = c('grasa'), tUna = c('Una'), tCua = c('cuarta'), tMus = c('músculo');
  const B = t >= tUna - 0.05;
  const huecos = [28, 30, 31, 25, 33];
  const sube = (i: number) => prog(t, tPero + i * 0.08, tPero + 1.1 + i * 0.08);
  if (!B) {
    const sp = easeOut(prog(t, tTodo, tBaja + 0.4));
    return (
      <g>
        <LuzDefs /><MisDefs />
        <Cam z={lerp(1.25, 1.0, easeOut(prog(t, 0, 0.3)))} fx={540} fy={1060} rot={Math.sin(t * 2) * 0.8}>
          <BrazoCorte t={t} huecos={t > tPero ? huecos : []} />
          <Musculo id="bzM2" t={t} x={500} y={1020} s={1.15} boca={t > tTodo ? 'o' : 'feliz'} mx={t > tTodo ? 0.7 : 0} my={0.5} sudor={sp} sep={{x: 50 * sp + Math.sin(t * 20) * 4 * sp, y: 40 * sp}} bocaQ="o" />
          {huecos.map((h, i) => { const a = (h / 34) * Math.PI * 2, q = sube(i); const x0 = 540 + Math.cos(a) * 435, y0 = 1060 + Math.sin(a) * 435; return <Gota key={i} t={t} x={x0 + Math.sin(t * 4 + i) * 20 * q} y={lerp(y0, 500, easeIn(q))} s={0.9} o={1 - prog(q, 0.75, 1)} boca="risa" r={Math.sin(t * 5 + i) * 10} />; })}
        </Cam>
        <Rot x={240} y={1450} ax={380} ay={1330} k={prog(t, tGra - 0.1, tGra + 0.15)}>grasa</Rot>
        <Vin />
      </g>
    );
  }
  const u = t - tUna, flota = Math.sin(t * 3) * 14;
  const sep = {x: 70, y: 90 + flota / 1.9};
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={1.0 + u * 0.04} fx={540} fy={1000} rot={-1}>
        <rect x={-800} y={-800} width={2680} height={3600} fill="url(#bzTejido)" />
        {Array.from({length: 10}, (_, i) => <path key={i} d={`M-200 ${500 + i * 130} Q540 ${470 + i * 130 + Math.sin(t + i) * 20} 1300 ${500 + i * 130}`} stroke="#FFD0C8" strokeWidth={8} fill="none" opacity={0.25} />)}
        {[0, 1, 2, 3].map((i) => <Gota key={i} t={t} x={[150, 930, 120, 960][i] + Math.sin(t * 2 + i) * 20} y={[620, 640, 1480, 1450][i] - u * 60} s={0.8} boca="risa" o={0.9} />)}
        <path d={`M${540 + 1.9 * 70} ${1000 + 1.9 * 40} Q${540 + 1.9 * 80} ${1000 + 1.9 * 70} ${540 + 1.9 * (sep.x + 80)} ${1000 + 1.9 * (sep.y + 40)}`} stroke="#FFE8E0" strokeWidth={5} fill="none" strokeDasharray="8 8" />
        {t > tCua - 0.05 ? <g transform={`translate(${540 + 1.9 * sep.x} ${1000 + 1.9 * sep.y})`} opacity={0.5 + 0.5 * Math.sin(t * 10)}><path d={`M0 0 L0 ${150 * 1.9} M0 0 L${230 * 1.9} 0`} stroke="#FFF4DE" strokeWidth={10} /></g> : null}
        <Musculo id="bzM3" t={t} x={540} y={1000} s={1.9} cortes={easeOut(prog(t, tUna - 0.05, tUna + 0.25))} boca="triste" my={0.6} mx={0.6} sep={sep} bocaQ="triste" />
      </Cam>
      {t > tCua - 0.05 ? <g transform={`translate(800 1460) scale(${back(prog(t, tCua - 0.05, tCua + 0.2))}) rotate(-6)`}><circle r={100} fill="#FFF4DE" stroke="#4A2A12" strokeWidth={8} /><Txt x={0} y={36} s={92} c="#C8203C">¼</Txt></g> : null}
      <Rot x={300} y={560} ax={420} ay={760} k={prog(t, tMus - 0.1, tMus + 0.15)}>músculo</Rot>
      <Vin />
    </g>
  );
};

// e9 · «Pieza cuatro: la fuerza ayuda a conservarlo.»
const EscFuerza: React.FC<E> = ({t, c}) => {
  const tPie = c('Pieza'), tCua = c('cuatro'), tFue = c('fuerza'), tAyu = c('ayuda'), tCon = c('conservarlo');
  const atrapa = t >= tCua;
  const rep = t < tFue ? 0.15 : t < tAyu + 0.45 ? 0.5 - 0.5 * Math.cos((t - tFue) * Math.PI * 2 * 1.6) : 1;
  const alza = atrapa ? rep : 0.55;
  const vuelve = ease(prog(t, tAyu, tCon));
  const sep = {x: lerp(150, 0, vuelve) + Math.sin(t * 4) * 8 * (1 - vuelve), y: lerp(170, 0, vuelve) + Math.cos(t * 3) * 8 * (1 - vuelve)};
  const z = lerp(1.0, 1.16, ease(prog(t, tAyu - 0.1, tAyu + 0.2)));
  const MX = 540, MY = 1150, S = 1.2;
  const hy = MY + S * lerp(30, -190, alza);
  const esc = back(prog(t, tCon, tCon + 0.25));
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={z} fx={540} fy={1040} rot={0}>
        <g filter="url(#b8)"><Parque t={t + 15} sol={0.75} gy={1330} /></g>
        <Sombra x={MX} y={1420} rx={320} ry={40} />
        {[0, 1, 2].map((i) => <Gota key={i} t={t} x={[150, 940, 110][i] - t * 60 * (i === 1 ? -1 : 1)} y={[700, 820, 1300][i] - t * 30} s={0.7} boca="risa" o={0.85} />)}
        {!atrapa ? <Mancuerna x={MX} y={lerp(-200, hy, easeIn(prog(t, 0, tCua)))} s={S * 1.45} r={Math.sin(t * 9) * 20} /> : null}
        <Musculo id="bzM4" t={t} x={MX} y={MY + golpe(t, tCua, 0.3) * 30} s={S} alza={alza} pesa={atrapa} boca={t > tCon ? 'risa' : t > tFue ? 'o' : 'feliz'} my={atrapa ? -0.7 : -1} sep={sep} bocaQ={vuelve > 0.3 ? 'feliz' : 'triste'} infla={0.4 * prog(t, tCon, tCon + 0.3)} sudor={t > tFue && t < tCon ? 0.8 : 0} />
        {golpe(t, tCon, 0.5) > 0 ? <g transform={`translate(${MX + S * 115} ${MY + S * 75})`}>{Array.from({length: 10}, (_, i) => { const a = (i / 10) * Math.PI * 2, r0 = 40 + (1 - golpe(t, tCon, 0.5)) * 160; return <line key={i} x1={Math.cos(a) * r0} y1={Math.sin(a) * r0} x2={Math.cos(a) * (r0 + 50)} y2={Math.sin(a) * (r0 + 50)} stroke="#FFE27A" strokeWidth={12} strokeLinecap="round" />; })}</g> : null}
        {esc > 0 ? <g transform={`translate(${MX + 330} ${MY + 120}) scale(${esc})`}><g filter="url(#vDuro)"><path d="M0 -110 L90 -76 C90 10 60 70 0 104 C-60 70 -90 10 -90 -76 Z" fill="#5BB0E0" /></g><path d="M-34 0 L-8 26 L38 -30" stroke="#FFFFFF" strokeWidth={16} fill="none" strokeLinecap="round" strokeLinejoin="round" /></g> : null}
        {atrapa && golpe(t, tCua, 0.35) > 0 ? <circle cx={MX} cy={hy} r={160 * (1 - golpe(t, tCua, 0.35)) + 40} fill="none" stroke="#FFF4DE" strokeWidth={10} opacity={golpe(t, tCua, 0.35)} /> : null}
      </Cam>
      <Num n={4} k={prog(t, tPie - 0.05, tPie + 0.2)} />
      <Fuente x={540} y={1480} texto="OMS 2020" k={prog(t, tFue - 0.05, tFue + 0.25)} />
      <Hojas t={t} n={6} semilla={33} />
      <Vin />
    </g>
  );
};

// e10 · «Así baja más grasa y se queda más músculo.»
const EscBalance: React.FC<E> = ({t, c}) => {
  const tBaj = c('baja'), tGra = c('grasa'), tY = c('y'), tQue = c('queda'), tMus = c('músculo');
  const B = t >= tY - 0.04;
  const fuera = (i: number) => prog(t, tBaj + i * 0.09, tBaj + 0.55 + i * 0.09);
  const nf = [0, 1, 2, 3, 4].reduce((a, i) => a + fuera(i), 0);
  const ang = lerp(-14, 0, nf / 5) + golpe(t, tMus, 0.5) * Math.sin(t * 30) * 1.5 + (1 - nf / 5) * Math.sin(t * 3) * 1.5;
  const pl = extremo(ang, -1);
  const z = B ? 1.3 + (t - tY) * 0.06 : 1.1 + t * 0.03, fx = B ? 720 : 540, fy = B ? 960 : 970;
  const gotas: P[] = [{x: -110, y: -60}, {x: 0, y: -60}, {x: 110, y: -60}, {x: -55, y: -170}, {x: 55, y: -170}];
  const brillo = golpe(t, tMus, 0.8);
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={z} fx={fx} fy={fy} rot={B ? 1.5 : -1}>
        <Parque t={t + 18} sol={lerp(0.7, 1, prog(t, 0, 2.6))} dx={-t * 25} />
        {brillo > 0 ? <circle cx={540} cy={1000} r={900} fill="url(#bzSol)" opacity={brillo} /> : null}
        <Balancin t={t} ang={ang} boca={t > tMus ? 'risa' : 'feliz'} mx={0.3}
          izq={<Bandeja w={180} />}
          der={<Bandeja w={170}><Musculo id="bzM5" t={t} x={0} y={-110} s={0.52} alza={t > tMus ? 1 : 0.25} pesa boca={t > tQue ? 'risa' : 'feliz'} infla={0.5 * prog(t, tQue, tQue + 0.3)} my={-0.4} mx={-0.4} /></Bandeja>} />
        {gotas.map((g, i) => {
          const q = fuera(i), x0 = 540 + pl.x + g.x, y0 = 1330 + pl.y + g.y;
          const x = x0 - q * (220 + i * 40), y = q < 0.6 ? y0 + Math.pow(q / 0.6, 2) * (1560 - y0) : 1560 - Math.abs(Math.sin((q - 0.6) * 8)) * 60 * (1 - q);
          return <Gota key={i} t={t} x={x} y={y} s={0.85} r={-q * 200} boca={q > 0.1 ? 'risa' : 'feliz'} mx={-0.6} />;
        })}
        {Array.from({length: 8}, (_, i) => { const k = prog(t, tMus + i * 0.03, tMus + 0.5 + i * 0.03); return k > 0 && k < 1 ? <path key={i} d="M0 -16 L4 -4 L16 0 L4 4 L0 16 L-4 4 L-16 0 L-4 -4 Z" transform={`translate(${930 + Math.cos(i * 0.8) * 200 * k} ${880 + Math.sin(i * 0.8) * 200 * k}) scale(${2 * (1 - k)})`} fill="#FFE27A" /> : null; })}
      </Cam>
      <Hojas t={t} n={8} semilla={37} />
      <Mata x={-40} y={1960} s={1.2} t={t} />
      <Vin />
    </g>
  );
};

// Reloj de bolsillo (centrado)
const Reloj: React.FC<{x: number; y: number; t: number; s?: number}> = ({x, y, t, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M0 -80 Q-40 -140 20 -170" stroke="#C9A040" strokeWidth={8} fill="none" />
    <g filter="url(#vDuro)"><circle r={80} fill="#E2B54A" /></g>
    <circle r={64} fill="#FFF8E8" />
    {Array.from({length: 12}, (_, i) => <line key={i} x1={Math.cos(i * 0.5236) * 52} y1={Math.sin(i * 0.5236) * 52} x2={Math.cos(i * 0.5236) * 60} y2={Math.sin(i * 0.5236) * 60} stroke="#4A2A12" strokeWidth={4} />)}
    <line x1={0} y1={0} x2={Math.cos(Math.floor(t * 4) * 0.5236 - 1.57) * 48} y2={Math.sin(Math.floor(t * 4) * 0.5236 - 1.57) * 48} stroke="#C8203C" strokeWidth={5} strokeLinecap="round" />
    <line x1={0} y1={0} x2={30} y2={-12} stroke="#4A2A12" strokeWidth={7} strokeLinecap="round" />
  </g>
);
// e11 · «Mándaselo a quien confunde comer menos con no comer.»
const EscEnvia: React.FC<E> = ({t, c}) => {
  const tMan = c('Mándaselo'), tConf = c('confunde'), tMen = c('menos'), tCon = c('con'), tNo = c('no');
  const B = t >= tCon - 0.05;
  const entra = easeOut(prog(t, 0, 0.22)), vibra = t > tMan && t < tMan + 0.4 ? Math.sin(t * 90) * 6 : 0;
  const encoge = 1 - 0.18 * ease(prog(t, tConf, tConf + 0.3));
  const z = B ? 1.5 + (t - tCon) * 0.15 : 1.0 + t * 0.05, fx = B ? 740 : 540, fy = B ? 980 : 1000;
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={z} fx={fx} fy={fy} rot={B ? 3 : -1}>
        <MesaArriba t={t} rot={4} />
        <PlatoArriba x={310} y={960} r={230} />
        <Brocoli t={t} x={250} y={990} s={0.55} boca="feliz" mx={0.5} />
        <g filter="url(#vQueso)"><rect x={320} y={880} width={70} height={150} rx={28} fill="url(#bzPollo)" transform="rotate(20 355 955)" /></g>
        <circle cx={330} cy={1080} r={60} fill="url(#bzArroz)" />
        <PlatoArriba x={770} y={980} r={230} />
        <g transform={`translate(770 990) scale(${encoge}) rotate(${Math.sin(t * 7) * 5})`}><Lechuga t={t} x={0} y={0} s={0.85} boca="triste" /></g>
        <Reloj x={560} y={700} t={t} s={0.9} />
        <g transform="translate(160 1420) rotate(-15)"><rect x={-90} y={-60} width={180} height={120} rx={12} fill="#FFFFFF" opacity={0.9} /><path d="M-70 0 h140" stroke="#E5574A" strokeWidth={5} opacity={0.5} /></g>
        <path d="M980 760 L980 1180 M960 760 L960 860 M1000 760 L1000 860" stroke="#B8C0C8" strokeWidth={10} strokeLinecap="round" />
        {B ? <g transform={`translate(770 990) scale(${back(prog(t, tNo - 0.05, tNo + 0.2))})`} opacity={0.85}><path d="M-200 -200 L200 200 M200 -200 L-200 200" stroke="#E5574A" strokeWidth={36} strokeLinecap="round" /></g> : null}
      </Cam>
      {!B ? (
        <g>
          <MovilSimple x={lerp(1300, 560, entra) + vibra} y={1420} s={1.05} r={-8} luz={golpe(t, tMan, 0.5)}>
            <rect x={-56} y={-110} width={112} height={60} rx={14} fill="#FFFFFF" />
            <path d="M0 -10 C-30 -40 -60 -6 0 40 C60 -6 30 -40 0 -10 Z" fill="#E5574A" transform="translate(0 30) scale(0.8)" />
          </MovilSimple>
          <EnvioVuela t={t} t0={tMan + 0.05} t1={tMan + 0.6} de={{x: 560, y: 1330}} a={{x: 960, y: 560}} alto={250} s0={1} s1={0.7} color="#E5574A">
            <path d="M0 -10 C-30 -40 -60 -6 0 40 C60 -6 30 -40 0 -10 Z" fill="#E5574A" stroke="#FFF4DE" strokeWidth={5} transform="scale(1.4)" />
          </EnvioVuela>
          <Rot x={310} y={640} ax={310} ay={760} k={prog(t, tMen - 0.1, tMen + 0.15)}>menos</Rot>
        </g>
      ) : <Rot x={540} y={620} ax={560} ay={780} k={prog(t, tNo - 0.1, tNo + 0.15)}>no comer</Rot>}
      <Vin />
    </g>
  );
};

// Encimera vista desde arriba con luz cálida de noche
const EncimeraArriba: React.FC<{t: number}> = ({t}) => (
  <g>
    <rect x={-800} y={-800} width={2680} height={3600} fill="url(#bzEncim)" />
    {Array.from({length: 12}, (_, i) => <line key={i} x1={-800} x2={1900} y1={300 + i * 140} y2={260 + i * 140} stroke="#9A7A56" strokeWidth={4} opacity={0.25} />)}
    <ellipse cx={540} cy={980} rx={760} ry={820} fill="url(#bzLuzC)" />
    <g transform="translate(170 560) rotate(-30)"><g filter="url(#vDuro)"><ellipse cx={0} cy={-120} rx={56} ry={74} fill="#C98A50" /><rect x={-14} y={-50} width={28} height={300} rx={14} fill="#C98A50" /></g></g>
    <g transform="translate(180 1460) rotate(12)"><rect x={-160} y={-90} width={320} height={180} rx={16} fill="#3E7FB8" /><path d="M-160 -40 H160 M-160 40 H160" stroke="#FFFFFF" strokeWidth={12} opacity={0.7} /></g>
    <g transform="translate(980 560)"><g filter="url(#bzVMad)"><rect x={-180} y={-130} width={360} height={260} rx={30} fill="url(#bzMadH)" /></g></g>
    <g transform="translate(880 1470)"><g filter="url(#vDuro)"><circle r={70} fill="#F4F0E8" /></g><circle r={50} fill="#FFFFFF" />{[0, 1, 2, 3, 4, 5].map((i) => <circle key={i} cx={Math.cos(i) * 22} cy={Math.sin(i) * 22} r={6} fill="#D8D0C2" />)}</g>
    {Array.from({length: 7}, (_, i) => <circle key={`m${i}`} cx={rnd(i, 101) * 1080} cy={500 + rnd(i, 102) * 1100} r={4} fill="#FFFFFF" opacity={0.4 + 0.3 * Math.sin(t * 3 + i)} />)}
  </g>
);
// e12 · «Media cena de verdura, proteína al lado.»
const EscRegla: React.FC<E> = ({t, c}) => {
  const tMed = c('Media'), tCen = c('cena'), tVer = c('verdura'), tPro = c('proteína'), tLado = c('lado');
  const pop = (q: number) => back(prog(t, q - 0.06, q + 0.16));
  const kz = easeOut(prog(t, tPro - 0.06, tPro + 0.1));
  const z = lerp(1.02, 1.18, kz), fx = lerp(520, 600, kz);
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={z} fx={fx} fy={1000} rot={lerp(-2, 2, kz)}>
        <EncimeraArriba t={t} />
        <PlatoArriba x={540} y={1000} r={400} />
        <path d="M540 630 L540 1370" stroke="#6DB24A" strokeWidth={10} strokeDasharray="4 18" strokeLinecap="round" />
        {pop(tCen) > 0 ? <g transform={`translate(380 1170) scale(${pop(tCen)}) rotate(-20)`}><Calabacin t={t} x={0} y={0} s={0.7} cara={false} /></g> : null}
        {pop(tVer) > 0 ? <g transform={`translate(330 1000) scale(${pop(tVer)})`}><Zanahoria t={t} x={0} y={60} s={0.75} r={-70} mx={0.5} boca="risa" /></g> : null}
        {pop(tMed) > 0 ? <g transform={`translate(400 880) scale(${pop(tMed)})`}><Brocoli t={t} x={0} y={110} s={1.0} mx={0.6} boca="risa" /></g> : null}
        {pop(tPro) > 0 ? <g transform={`translate(690 900) scale(${pop(tPro)})`}><g filter="url(#vQueso)"><path d="M-110 -40 C-110 -110 90 -120 120 -50 C150 20 80 90 -10 80 C-90 74 -110 20 -110 -40 Z" fill="url(#bzPollo)" /></g>{[0, 1, 2].map((i) => <path key={i} d={`M${-70 + i * 50} -60 l40 80`} stroke="#9A5A22" strokeWidth={10} opacity={0.6} strokeLinecap="round" />)}</g> : null}
        {pop(tLado) > 0 ? <g transform={`translate(700 1160) scale(${pop(tLado)})`}><Huevo x={0} y={0} s={1.0} /></g> : null}
      </Cam>
      <Rot x={300} y={560} ax={360} ay={760} k={prog(t, tVer - 0.1, tVer + 0.15)}>verdura</Rot>
      <Rot x={790} y={560} ax={720} ay={790} k={prog(t, tPro, tPro + 0.2)}>proteína</Rot>
      <Vin />
    </g>
  );
};

// Báscula de cocina (base en y=0)
const Bascula: React.FC<{x: number; y: number; s?: number; lect: string; ok?: number}> = ({x, y, s = 1, lect, ok = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <g filter="url(#vDuro)"><path d="M-130 0 L-110 -70 L110 -70 L130 0 Z" fill="#F4F0E8" /><ellipse cx={0} cy={-80} rx={130} ry={18} fill="#D8DEE2" /></g>
    <rect x={-60} y={-56} width={120} height={40} rx={8} fill={ok > 0 ? '#2F9468' : '#1C2028'} />
    <Txt x={0} y={-26} s={30} c={ok > 0 ? '#FFFFFF' : '#7CF0C0'}>{lect}</Txt>
  </g>
);
// Tarjeta de receta flotante (pestaña sin texto)
const Pestana: React.FC<{x: number; y: number; k: number; r?: number; i: number}> = ({x, y, k, r = 0, i}) => (k <= 0 ? null : (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${back(k)})`}>
    <rect x={-110} y={-70} width={220} height={140} rx={18} fill="#FFFFFF" stroke="#2A3A5A" strokeWidth={5} />
    <rect x={-110} y={-70} width={220} height={30} rx={14} fill={['#E5574A', '#F2B544', '#5BB0E0', '#6DB24A'][i % 4]} />
    <circle cx={-60} cy={10} r={30} fill={['#6DB24A', '#E8402A', '#F2852C', '#EDB872'][i % 4]} />
    <rect x={-16} y={-10} width={100} height={12} rx={6} fill="#C8CED8" /><rect x={-16} y={14} width={76} height={12} rx={6} fill="#C8CED8" /><rect x={-16} y={38} width={90} height={12} rx={6} fill="#C8CED8" />
  </g>
));
// Nube de duda con texto
const Duda: React.FC<{x: number; y: number; k: number; texto: string; t: number}> = ({x, y, k, texto, t}) => (k <= 0 ? null : (
  <g transform={`translate(${x} ${y + Math.sin(t * 4 + x) * 10}) scale(${back(k)})`}>
    <g fill="#FFFFFF" opacity={0.95}><ellipse rx={150} ry={64} /><circle cx={-80} cy={-34} r={50} /><circle cx={30} cy={-50} r={60} /><circle cx={100} cy={-20} r={44} /></g>
    <Txt x={0} y={20} s={50} c="#2A3A5A">{texto}</Txt>
  </g>
));
const POS_P: [number, number, number][] = [[170, 620, -10], [900, 600, 8], [150, 880, 6], [920, 860, -8], [740, 520, 4], [330, 520, -6]];
// e13 · «Quieres comer mejor, pero entre recetas y cantidades acabas rindiéndote.»
const EscProblema: React.FC<E> = ({t, c}) => {
  const tPero = c('pero'), tRec = c('recetas'), tCan = c('cantidades'), tRin = c('rindiéndote');
  const B = t >= tCan - 0.05;
  const cae = easeOut(prog(t, tRin - 0.05, tRin + 0.35));
  const mano = lerp(0.7, 0, ease(prog(t, tPero - 0.1, tPero + 0.2)));
  const nP = Math.floor(clamp((t - tRec + 0.15) / 0.45) * 6);
  const lect = B ? String(Math.floor(rnd(Math.floor(t * 10), 7) * 900 + 50)) : '0';
  const z = B ? 1.3 + (t - tCan) * 0.06 : 1.0 + t * 0.03, fx = B ? 620 : 540, fy = B ? 1060 : 1010;
  const movil = <MovilSimple x={-60} y={-260} s={0.5} r={-12} luz={0.6}>{[0, 1, 2].map((i) => <rect key={i} x={-56 + i * 8} y={-110 + i * 70} width={112 - i * 16} height={56} rx={10} fill={['#E5574A', '#F2B544', '#5BB0E0'][i]} opacity={0.8} />)}</MovilSimple>;
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={z} fx={fx} fy={fy} rot={B ? -2 : 0}>
        <Cocina t={t} calida={0} />
        <Persona t={t} x={560} y={1390} s={1.0} animo={0} mano={mano} cae={cae} movil={movil} />
        <g filter="url(#vDuro)"><rect x={60} y={1366} width={420} height={30} rx={8} fill="url(#bzMadH)" /></g>
        <Brocoli t={t} x={150} y={1380} s={0.75} boca={t > tRin ? 'triste' : 'o'} mx={0.8} />
        <Calabacin t={t} x={340} y={1340} s={0.7} r={-4} boca={t > tRin ? 'triste' : 'o'} />
        <Zanahoria t={t} x={470} y={1370} s={0.65} r={-80} mx={0.6} boca="triste" />
        <g filter="url(#vQueso)"><path d="M620 1380 C600 1330 700 1300 760 1330 C800 1350 790 1384 760 1390 Z" fill="url(#bzPolloC)" /></g>
        <Bascula x={850} y={1392} s={1.0} lect={lect} />
      </Cam>
      {POS_P.map(([x, y, r], i) => <Pestana key={i} x={x} y={y + (t > tRin ? easeIn(prog(t, tRin, tRin + 0.3)) * 300 : 0)} k={(1 - prog(t, tRin - 0.05, tRin + 0.2)) *prog(t, tRec - 0.2 + i * (0.5 / 6) * (nP >= 0 ? 1 : 1), tRec + i * (0.5 / 6))} r={r + Math.sin(t * 5 + i) * 4} i={i} />)}
      <Duda x={300} y={1180} k={prog(t, tCan - 0.05, tCan + 0.2)} texto="¿cuánto?" t={t} />
      <Duda x={800} y={1160} k={prog(t, tCan + 0.15, tCan + 0.4)} texto="¿gramos?" t={t} />
      <Vin />
    </g>
  );
};

// e14 · «Con Caluru las cantidades vienen exactas, y comer bien deja de ser un lío.»
const EscCaluru: React.FC<E> = ({t, c}) => {
  const tCal = c('Caluru'), tExa = c('exactas'), tY = c('y'), tDej = c('deja'), tLio = c('lío');
  const B = t >= tY - 0.04;
  const z = B ? 1.12 + (t - tY) * 0.05 : 1.0 + t * 0.04, fx = B ? 570 : 540, fy = B ? 1030 : 1000;
  const foto = (
    <g transform="scale(0.8)">
      <circle r={130} fill="url(#bzPlato)" stroke="#D6CDBE" strokeWidth={5} />
      <circle cx={-50} cy={-30} r={46} fill="url(#bzBroc)" /><circle cx={-70} cy={30} r={36} fill="url(#bzBroc)" />
      <rect x={10} y={-60} width={90} height={120} rx={36} fill="url(#bzPollo)" />
      {[0, 1, 2].map((i) => <rect key={i} x={-30 + i * 20} y={50} width={14} height={50} rx={6} fill="#F2852C" transform={`rotate(${30 - i * 20} ${-23 + i * 20} 75)`} />)}
    </g>
  );
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={z} fx={fx} fy={fy} rot={B ? 1 : 0}>
        <Cocina t={t} calida={1} />
        <Persona t={t} x={810} y={1390} s={0.92} animo={ease(prog(t, 0, 0.5)) * 0.7 + 0.3 * ease(prog(t, tDej, tDej + 0.3))} mano={1} />
        {[0, 1, 2].map((i) => { const k = 1 - prog(t, tLio - 0.2 + i * 0.08, tLio + 0.1 + i * 0.08); return k > 0 ? <g key={i} transform={`translate(${700 + i * 120} ${640 + i * 30}) scale(${k}) rotate(${Math.sin(t * 6 + i) * 10})`} opacity={0.75}><circle r={50} fill="#FFFFFF" /><Txt x={0} y={30} s={80} c="#2A3A5A">?</Txt></g> : null; })}
        {golpe(t, tDej + 0.2, 0.8) > 0 ? <ellipse cx={720} cy={1000} rx={60 + (1 - golpe(t, tDej + 0.2, 0.8)) * 60} ry={30} fill="#FFFFFF" opacity={golpe(t, tDej + 0.2, 0.8) * 0.6} /> : null}
        <g filter="url(#vDuro)"><rect x={440} y={1366} width={380} height={30} rx={8} fill="url(#bzMadH)" /></g>
        {[0, 1, 2, 3].map((i) => <g key={i} transform={`translate(${480 + i * 40} 1360)`}><ellipse rx={22} ry={10} fill="#F2852C" /><ellipse rx={14} ry={6} fill="#FFB45E" /></g>)}
        {[0, 1, 2].map((i) => <g key={`c${i}`} transform={`translate(${660 + i * 46} 1356)`}><ellipse rx={24} ry={12} fill="#4C8A36" /><ellipse rx={18} ry={8} fill="#E8F2C0" /></g>)}
        <Brocoli t={t} x={770} y={1380} s={0.5} mx={-1} boca="risa" />
        <g transform="translate(990 1380)"><ellipse cx={0} cy={0} rx={160} ry={34} fill="#2A2E34" /><rect x={-170} y={-12} width={340} height={20} rx={8} fill="#3A3F48" /><rect x={-80} y={-26} width={120} height={36} rx={14} fill="url(#bzPollo)" /></g>
        <Vaho t={t} x={990} y={1330} w={200} n={6} alto={360} o={0.5} />
        <Bascula x={140} y={1392} s={0.9} lect="✓" ok={1} />
        <Movil id="bzCal" x={375} y={1000 + Math.sin(t * 2.4) * 10} s={0.66} r={-3 + Math.sin(t * 1.7) * 1.5} entra={1} brillo={golpe(t, tExa, 0.6) + 0.3} latido={golpe(t, tCal, 0.4)} sub="Receta" seccion="Hoy">
          <PantallaReceta t={t} titulo="Pollo con verduras" foto={foto} tFoto={-1} ingredientes={[['Pechuga de pollo', '1 ud'], ['Brócoli', '1 ud'], ['Zanahoria', '2 uds'], ['Aceite de oliva', '1 cda']]} tIng={-1} tCant={tExa - 0.1} />
        </Movil>
      </Cam>
      <Vin />
    </g>
  );
};

// e15 · «Si tienes iPhone, comenta APP y te envío Caluru.»
const EscCTA: React.FC<E> = ({t, d, c}) => {
  const tCom = c('comenta'), tApp = c('APP'), tEnv = c('envío'), tCalu = c('Caluru');
  const vuelta = ease(prog(t, d - 0.55, d - 0.05));
  const z = lerp(0.8, 1.08, vuelta), fy = lerp(760, 970, vuelta);
  const pulso = 1 + golpe(t, tApp, 0.35) * 0.14;
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={z} fx={540} fy={fy}>
        <Parque t={t + 20} sol={0.9} dx={-t * 15} />
        <Balancin t={t} ang={Math.sin(t * 2.5) * 3} boca="risa" mx={0}
          izq={<Bandeja w={180}><Tostada x={-70} y={-12} s={0.9} r={-8} /><Aguacate t={t} x={50} y={-12 - Math.abs(Math.sin(t * 6)) * 14} s={0.92} mx={0.4} boca="risa" /></Bandeja>}
          der={<Bandeja w={180}><ArrozPollo t={t} x={-20} y={-12 - Math.abs(Math.sin(t * 6 + 1)) * 14} s={0.92} mx={-0.4} boca="risa" /></Bandeja>} />
        <Musculo id="bzM6" t={t} x={150} y={1520} s={0.42} alza={0.5 + 0.5 * Math.sin(t * 5)} pesa boca="risa" my={-0.6} />
        {[0, 1, 2].map((i) => <Gota key={i} t={t} x={850 + i * 70} y={1520 - Math.abs(Math.sin(t * 7 + i)) * 40} s={0.6} boca="risa" mx={-0.5} />)}
      </Cam>
      <g opacity={1 - vuelta} transform={`translate(540 960) scale(${1 - vuelta * 0.2}) translate(-540 -960)`}>
        <ComentarioAPP t={t} tCom={tCom} tApp={0} tEnv={tEnv} x={540} y={690} escribe={false} tema="claro" tarjetaPos={{x: 540, y: 990}} tarjetaDesde="abajo"
          avatar={<Aguacate t={t} x={0} y={52} s={0.5} boca="risa" />} />
        <g transform={`translate(600 690) scale(${back(prog(t, 0, 0.2)) * pulso})`}><Txt x={0} y={56} s={160} c="#1E6A4A" ls={10}>APP</Txt></g>
        {t > tCalu ? [0, 1, 2].map((i) => { const q = prog(t, tCalu + i * 0.12, tCalu + 0.8 + i * 0.12); return q > 0 && q < 1 ? <path key={i} d="M0 -10 C-30 -40 -60 -6 0 40 C60 -6 30 -40 0 -10 Z" fill="#E5574A" transform={`translate(${800 + i * 50} ${850 - q * 300}) scale(${1 - q * 0.5})`} opacity={1 - q} /> : null; }) : null}
      </g>
      <Hojas t={t} n={8} semilla={41} />
      <Vin />
    </g>
  );
};


// Platillo de luz flotante con números que no se leen
const Platillo: React.FC<{x: number; y: number; k: number; t: number; i: number}> = ({x, y, k, t, i}) => (k <= 0 ? null : (
  <g transform={`translate(${x} ${y + Math.sin(t * 3 + i) * 10}) scale(${back(k)})`} opacity={clamp(k * 2)}>
    <ellipse rx={240} ry={200} fill="url(#bzPlatillo)" />
    <path d="M-120 0 L0 -140 L120 0" stroke="#E6FFFF" strokeWidth={5} fill="none" opacity={0.7} />
    <ellipse rx={130} ry={30} fill="#CFF8FF" opacity={0.55} stroke="#FFFFFF" strokeWidth={4} />
    <g filter="url(#bzBlur)">{[0, 1, 2, 3].map((j) => <Txt key={j} x={-66 + j * 44} y={-40} s={62} c="#FFFFFF" o={0.8}>{String(Math.floor(rnd(j + Math.floor(t * 12), i + 5) * 10))}</Txt>)}</g>
  </g>
));
const Mano: React.FC<{x: number; y: number; r?: number; o: number}> = ({x, y, r = 0, o}) => (o <= 0 ? null : (
  <g transform={`translate(${x} ${y}) rotate(${r})`} opacity={o}>
    <path d="M-40 60 L-44 -10 C-44 -30 -24 -30 -24 -10 L-24 -60 C-24 -78 -4 -78 -4 -60 L-4 -70 C-4 -88 16 -88 16 -70 L16 -58 C16 -76 36 -76 36 -58 L36 10 C50 -10 70 0 60 20 L30 70 Z" fill="#FFFFFF" opacity={0.5} />
  </g>
));
// e3 · «¿Entonces qué manda? Una cuenta invisible.»
const EscCuenta: React.FC<E> = ({t, c}) => {
  const tQue = c('qué'), tMan = c('manda'), tUna = c('Una'), tCue = c('cuenta'), tInv = c('invisible');
  const B = t >= tUna - 0.03;
  const agita = prog(t, tQue - 0.3, tQue) * (B ? 0.25 : 1);
  const ang = Math.sin(t * 11) * 11 * agita + (B ? Math.sin(t * 2) * 2 : 0);
  const z = B ? lerp(1.05, 1.12, prog(t, tUna, tInv + 0.5)) : 1.12 + t * 0.06, fy = B ? 960 : 970, rot = B ? -3 : 2;
  const kPreg = back(prog(t, 0, 0.2)) * (1 - prog(t, tUna - 0.1, tUna));
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={z} fx={540} fy={fy} rot={rot}>
        <Parque t={t + 3} sol={0.5} dx={B ? -80 : 40} />
        <Platillo x={200} y={780} k={prog(t, tInv - 0.15, tInv + 0.15)} t={t} i={0} />
        <Platillo x={880} y={780} k={prog(t, tInv - 0.05, tInv + 0.25)} t={t} i={1} />
        <Balancin t={t} ang={ang} boca={B ? 'risa' : 'o'} mx={Math.sin(t * 6) * agita}
          izq={<Bandeja w={160}>{B ? <Aguacate t={t} x={0} y={-12} s={0.8} mx={0.3} boca="o" /> : null}</Bandeja>}
          der={<Bandeja w={160}>{B ? <ArrozPollo t={t} x={0} y={-12} s={0.8} mx={-0.3} boca="o" /> : null}</Bandeja>} />
        <Mano x={160} y={lerp(1040, 1000, Math.sin(t * 11) * 0.5 + 0.5)} r={-20} o={B ? 0 : prog(t, tMan - 0.2, tMan) * 0.9} />
        <Mano x={930} y={lerp(1000, 1040, Math.sin(t * 11) * 0.5 + 0.5)} r={20} o={B ? 0 : prog(t, tMan - 0.1, tMan + 0.1) * 0.9} />
      </Cam>
      {kPreg > 0 ? <g transform={`translate(540 ${640 + Math.sin(t * 5) * 12}) scale(${kPreg}) rotate(${Math.sin(t * 7) * 8})`}><circle r={120} fill="#FFF4DE" stroke="#4A2A12" strokeWidth={10} /><Txt x={0} y={62} s={190} c="#E5574A">?</Txt></g> : null}
      <Hojas t={t} n={7} semilla={17} />
      <Mata x={1120} y={1960} s={1.3} t={t} flip />
      <Vin />
    </g>
  );
};

// e4 · «Pieza uno: gastar algo más de lo que comes.»
const EscGastar: React.FC<E> = ({t, c}) => {
  const tPie = c('Pieza'), tUno = c('uno'), tGas = c('gastar'), tLo = c('lo'), tCom = c('comes');
  const B = t >= tLo - 0.06;
  const ang = lerp(-7, 15, back(prog(t, tGas - 0.02, tGas + 0.3))) + Math.sin(t * 3) * 1.2;
  const pisa = golpe(t, tGas, 0.3);
  const caeZ = easeIn(prog(t, 0, 0.22)), caeB = easeIn(prog(t, tUno - 0.2, tUno));
  const z = B ? 1.5 : 1.08 + t * 0.03, fx = B ? 300 : 540, fy = B ? 900 : 960;
  const pl = extremo(ang, -1), pr = extremo(ang, 1);
  const manz = aP(z, fx, fy, {x: 540 + pl.x, y: 1330 + pl.y - 110});
  const zap = aP(z, fx, fy, {x: 540 + pr.x, y: 1330 + pr.y - 60});
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={z} fx={fx} fy={fy} rot={B ? -2 : 0}>
        <Parque t={t + 6} sol={0.55} dx={-t * 30} />
        {[0, 1, 2, 3].map((i) => { const q = (t * 1.2 + i * 0.25) % 1; return <path key={i} d={`M${-100 + q * 1300} ${1420 + i * 40} q60 -20 120 0`} stroke="#FFFFFF" strokeWidth={6} fill="none" opacity={0.6 * Math.sin(q * Math.PI)} strokeLinecap="round" />; })}
        <Balancin t={t} ang={ang} mx={-0.8} boca={t > tGas ? 'risa' : 'feliz'}
          izq={<Bandeja w={150}><Tostada x={-60} y={-12} s={0.55} r={-10} /><Manzana t={t} x={40} y={-102 - (t > tCom ? Math.abs(Math.sin(t * 14)) * 12 : 0)} s={0.95} mx={0.5} my={0.4} boca={t > tGas ? 'o' : 'feliz'} r={Math.sin(t * 5) * 6} /></Bandeja>}
          der={<Bandeja w={190}><g transform={`translate(0 ${-(1 - caeZ) * 700}) scale(${1 + pisa * 0.12} ${1 - pisa * 0.15})`}><Zapato x={-70} y={-12} s={0.78} /></g><g transform={`translate(0 ${-(1 - caeB) * 800})`}><Bici x={70} y={-12} s={0.55} t={t} /></g></Bandeja>} />
        {pisa > 0 ? [0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${540 + pr.x + Math.cos(i * 0.7 - 2.8) * 220} ${1330 + pr.y + Math.sin(i * 0.7 - 2.8) * 120} l${Math.cos(i * 0.7 - 2.8) * 60 * (1 - pisa)} ${Math.sin(i * 0.7 - 2.8) * 40}`} stroke="#FFF4DE" strokeWidth={10} strokeLinecap="round" opacity={pisa} />) : null}
      </Cam>
      <Num n={1} k={prog(t, tPie - 0.05, tPie + 0.2)} />
      {!B ? <Rot x={zap.x - 60} y={Math.max(560, zap.y - 260)} ax={zap.x} ay={zap.y} k={prog(t, tGas, tGas + 0.25)}>gastas</Rot> : null}
      {B ? <Rot x={manz.x + 260} y={Math.max(560, manz.y - 150)} ax={manz.x + 60} ay={manz.y} k={prog(t, tCom - 0.1, tCom + 0.15)}>comes</Rot> : null}
      <Hojas t={t} n={6} semilla={21} />
      <Mata x={-40} y={1960} s={1.2} t={t} />
      <Vin />
    </g>
  );
};

export const tramos: Tramo[] = [
  {de: 0, a: 0, C: EscGancho},
  {de: 1, a: 1, C: EscPiezas},
  {de: 2, a: 2, C: EscEstudio},
  {de: 3, a: 3, C: EscCuenta},
  {de: 4, a: 4, C: EscGastar},
  {de: 5, a: 5, C: EscCuela},
  {de: 6, a: 6, C: EscPlato},
  {de: 7, a: 8, C: EscBrazo},
  {de: 9, a: 9, C: EscFuerza},
  {de: 10, a: 10, C: EscBalance},
  {de: 11, a: 11, C: EscEnvia},
  {de: 12, a: 12, C: EscRegla},
  {de: 13, a: 13, C: EscProblema},
  {de: 14, a: 14, C: EscCaluru},
  {de: 15, a: 15, C: EscCTA},
];
