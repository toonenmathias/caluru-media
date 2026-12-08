// «Tu abuela tenía razón con las lentejas» — reel cine del 08-dic-2026 (d).
// Viaje: el cucharón de la abuela → la proteína que sale del plato y llena una huevera → dentro de una lenteja (ladrillos de
// proteína y paredes de fibra) → el tobogán del cuerpo, donde la fibra llega entera → las bacterias se la comen → el anillo
// de la fibra de hoy → de foto antigua al súper → envío a quien arruga la nariz → una taza por persona → la olla de cuatro → Caluru.
import React from 'react';
import {Cam, Chip, Estudio, Fuente, K, Txt, Vineta, back, clamp, ease, easeIn, easeOut, golpe, lerp, lerpP, prog, rnd} from '../base';
import type {E, P, Tramo} from '../base';
import {CaluCuerpo} from '../CaluCuerpo';

const LJ = {lente: '#86521F', lenteLuz: '#A76A30', azul: '#3E7CB1', ladrillo: '#D0673C', fibra: '#FFF1D6', manga: '#9C86C9', mangaOsc: '#6E5A9E', pielA: '#E2A57E', zana: '#F08A24', verde: '#4FA65A'};

// ── Degradados propios (prefijo lj) ─────────────────────────────────────────────────────
const LjDefs: React.FC = () => (
  <defs>
    <radialGradient id="ljPared" cx="50%" cy="30%" r="85%"><stop offset="0" stopColor="#2F7C5B" /><stop offset="0.55" stopColor="#164A34" /><stop offset="1" stopColor="#061A11" /></radialGradient>
    <radialGradient id="ljLuz" cx="50%" cy="50%" r="50%"><stop offset="0" stopColor="#FFD58A" stopOpacity="0.55" /><stop offset="1" stopColor="#FFD58A" stopOpacity="0" /></radialGradient>
    <linearGradient id="ljVentana" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFF4D2" /><stop offset="1" stopColor="#F7B733" /></linearGradient>
    <radialGradient id="ljCaldo" cx="45%" cy="40%" r="70%"><stop offset="0" stopColor="#B8722F" /><stop offset="1" stopColor="#62300F" /></radialGradient>
    <linearGradient id="ljLoza" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFFDF6" /><stop offset="1" stopColor="#D8CBAE" /></linearGradient>
    <linearGradient id="ljMadera" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#A06A3B" /><stop offset="1" stopColor="#5A361B" /></linearGradient>
    <linearGradient id="ljMetal" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#8E99A0" /><stop offset="0.35" stopColor="#F2F5F7" /><stop offset="0.7" stopColor="#B7C1C7" /><stop offset="1" stopColor="#6F7A81" /></linearGradient>
    <radialGradient id="ljCorte" cx="50%" cy="45%" r="60%"><stop offset="0" stopColor="#FCE9BC" /><stop offset="0.7" stopColor="#EFC77E" /><stop offset="1" stopColor="#C98C3E" /></radialGradient>
    <radialGradient id="ljLente" cx="40%" cy="35%" r="70%"><stop offset="0" stopColor="#B97C3F" /><stop offset="1" stopColor="#5E3814" /></radialGradient>
    <radialGradient id="ljColon" cx="50%" cy="45%" r="60%"><stop offset="0" stopColor="#7A3368" /><stop offset="0.7" stopColor="#3A1236" /><stop offset="1" stopColor="#1A0618" /></radialGradient>
    <radialGradient id="ljHuevo" cx="40%" cy="35%" r="70%"><stop offset="0" stopColor="#FFF6E6" /><stop offset="1" stopColor="#E3BE8E" /></radialGradient>
    <linearGradient id="ljSepia" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#DCC08E" /><stop offset="1" stopColor="#A27A48" /></linearGradient>
    <linearGradient id="ljOlla" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#3E4A50" /><stop offset="0.3" stopColor="#B9C4CA" /><stop offset="0.55" stopColor="#E8EEF1" /><stop offset="1" stopColor="#4A565C" /></linearGradient>
    <linearGradient id="ljFoco" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFF3C4" stopOpacity="0.7" /><stop offset="1" stopColor="#FFF3C4" stopOpacity="0.05" /></linearGradient>
    <linearGradient id="ljTripa" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#FFB0C2" /><stop offset="1" stopColor="#C94470" /></linearGradient>
    <linearGradient id="ljBolsa" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#C89A5E" /><stop offset="0.4" stopColor="#E9C58C" /><stop offset="1" stopColor="#B4864C" /></linearGradient>
  </defs>
);

// ── Piezas dibujadas ────────────────────────────────────────────────────────────────────
// Lenteja cocida vista desde arriba
const Lenteja: React.FC<{x: number; y: number; s?: number; r?: number; o?: number; c?: string}> = ({x, y, s = 1, r = 0, o = 1, c = LJ.lente}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} opacity={o}>
    <ellipse rx={22} ry={17} fill={c} stroke={K.linea} strokeWidth={5} />
    <path d="M-13 -6 Q-4 -12 7 -10" stroke="#E7B27A" strokeWidth={4} fill="none" strokeLinecap="round" />
  </g>
);

const Zana: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <circle r={21} fill={LJ.zana} stroke={K.linea} strokeWidth={5} /><circle r={9} fill="#FFB25E" />
    {[0, 1, 2, 3, 4].map((i) => <line key={i} x1={0} y1={0} x2={Math.cos(i * 1.26) * 15} y2={Math.sin(i * 1.26) * 15} stroke="#E0701A" strokeWidth={2.5} />)}
  </g>
);

const Hoja: React.FC<{x: number; y: number; s?: number; r?: number}> = ({x, y, s = 1, r = 0}) => (
  <path d="M-16 0 Q0 -14 16 0 Q0 14 -16 0 Z" transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} fill={LJ.verde} stroke={K.linea} strokeWidth={3.5} />
);

// Vapor que sube
const Vapor: React.FC<{t: number; x: number; y: number; ancho: number; n?: number; alto?: number; o?: number}> = ({t, x, y, ancho, n = 4, alto = 300, o = 0.3}) => (
  <g>
    {Array.from({length: n}, (_, i) => {
      const q = (t * 0.55 + i / n) % 1, xx = x - ancho / 2 + ((i + 0.5) * ancho) / n + Math.sin(t * 2 + i) * 10, yy = y - q * alto;
      return <path key={i} d={`M${xx} ${yy} q-26 -40 0 -80 q26 -40 0 -80`} stroke="#FFF6E6" strokeWidth={14} fill="none" strokeLinecap="round" opacity={o * Math.sin(q * Math.PI)} />;
    })}
  </g>
);

// Plato hondo de la abuela visto de 3/4 (origen en el centro del borde)
const PH = Array.from({length: 60}, (_, i) => ({x: (rnd(i, 11) * 2 - 1) * 190, y: 8 + (rnd(i, 12) * 2 - 1) * 44, g: rnd(i, 13) * 360})).filter((p) => (p.x / 200) ** 2 + ((p.y - 8) / 48) ** 2 < 1);
const PlatoHondo: React.FC<{x: number; y: number; s?: number; t: number; sem: string; nivel?: number}> = ({x, y, s = 1, t, sem, nivel = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={128} rx={236} ry={30} fill="#000" opacity={0.3} />
    <path d="M-250 0 C-244 96 -150 132 0 132 C150 132 244 96 250 0 Z" fill="url(#ljLoza)" stroke={K.linea} strokeWidth={8} strokeLinejoin="round" />
    <path d="M-226 40 C-196 90 -110 112 0 114" stroke="#fff" strokeWidth={10} fill="none" opacity={0.55} strokeLinecap="round" />
    <path d="M-246 30 C-236 60 -200 84 -150 100 M246 30 C236 60 200 84 150 100" stroke={LJ.azul} strokeWidth={6} fill="none" opacity={0.8} />
    <ellipse rx={250} ry={70} fill="#FBF6EA" stroke={K.linea} strokeWidth={8} />
    <ellipse rx={232} ry={61} fill="none" stroke={LJ.azul} strokeWidth={6} />
    <ellipse cy={8} rx={212} ry={52} fill="#E3D6BA" stroke={K.linea} strokeWidth={5} />
    <clipPath id={`ljPH${sem}`}><ellipse cy={8} rx={212} ry={52} /></clipPath>
    <g clipPath={`url(#ljPH${sem})`}>
      <ellipse cy={8 + (1 - nivel) * 40} rx={214} ry={54} fill="url(#ljCaldo)" />
      {PH.map((p, i) => (i < PH.length * nivel ? <Lenteja key={i} x={p.x} y={p.y + (1 - nivel) * 40 + Math.sin(t * 2.5 + i) * 1.5} s={0.62} r={p.g} c={i % 4 === 0 ? LJ.lenteLuz : LJ.lente} /> : null))}
      {nivel > 0.5 ? [[-120, 10], [60, -12], [140, 22], [-30, 30]].map((q, i) => <Zana key={i} x={q[0]} y={q[1]} s={0.85} />) : null}
      {nivel > 0.5 ? [[-70, -10], [100, 4], [10, 20]].map((q, i) => <Hoja key={i} x={q[0]} y={q[1]} s={0.8} r={i * 50} />) : null}
      <ellipse cx={-70} cy={-8} rx={80} ry={12} fill="#fff" opacity={0.16} />
    </g>
  </g>
);

// Plato visto desde arriba (origen en el centro)
const PA = Array.from({length: 84}, (_, i) => { const a = rnd(i, 21) * Math.PI * 2, r = Math.sqrt(rnd(i, 22)) * 150; return {x: Math.cos(a) * r, y: Math.sin(a) * r, g: rnd(i, 23) * 360}; });
const PlatoArriba: React.FC<{x: number; y: number; s?: number; t: number; nivel?: number; brillo?: number}> = ({x, y, s = 1, t, nivel = 1, brillo = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <circle cx={16} cy={22} r={236} fill="#000" opacity={0.35} />
    <circle r={230} fill="url(#ljLoza)" stroke={K.linea} strokeWidth={8} />
    <circle r={206} fill="none" stroke={LJ.azul} strokeWidth={6} />
    {Array.from({length: 24}, (_, i) => <circle key={i} cx={Math.cos(i * 0.2618) * 218} cy={Math.sin(i * 0.2618) * 218} r={4} fill={LJ.azul} opacity={0.7} />)}
    <circle r={176} fill="#E9DFC8" stroke={K.linea} strokeWidth={5} />
    <circle r={172 * Math.max(0.05, nivel)} fill="url(#ljCaldo)" />
    {PA.map((p, i) => (i < PA.length * nivel ? <Lenteja key={i} x={p.x * Math.max(0.2, nivel)} y={p.y * Math.max(0.2, nivel) + Math.sin(t * 2 + i) * 1.2} s={0.72} r={p.g} c={i % 5 === 0 ? LJ.lenteLuz : LJ.lente} /> : null))}
    {nivel > 0.6 ? [[-80, -60], [70, 80], [110, -50], [-40, 100], [-120, 40], [20, -120]].map((q, i) => <Zana key={i} x={q[0]} y={q[1]} />) : null}
    {nivel > 0.6 ? [[-20, -30], [90, 20], [-100, -100], [40, 130]].map((q, i) => <Hoja key={i} x={q[0]} y={q[1]} r={i * 70} />) : null}
    {brillo > 0 ? PA.filter((_, i) => i % 3 === 0).map((p, i) => <circle key={'b' + i} cx={p.x} cy={p.y} r={5 + 4 * Math.sin(t * 9 + i)} fill={K.ambar} opacity={brillo * (0.5 + 0.5 * Math.sin(t * 7 + i * 2))} />) : null}
    <path d="M-190 -110 A220 220 0 0 1 -60 -212" stroke="#fff" strokeWidth={12} fill="none" strokeLinecap="round" opacity={0.6} />
  </g>
);

// Cubito de proteína (ladrillo dorado)
const Cubo: React.FC<{x: number; y: number; s?: number; r?: number; o?: number}> = ({x, y, s = 1, r = 0, o = 1}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} opacity={o}>
    <circle r={30} fill={K.ambar} opacity={0.22} />
    <rect x={-15} y={-15} width={30} height={30} rx={8} fill={K.ambar} stroke={K.linea} strokeWidth={4.5} />
    <path d="M-8 -8 L4 -8" stroke="#FFF1C4" strokeWidth={4} strokeLinecap="round" />
  </g>
);

const Brote: React.FC<{x: number; y: number; s?: number; c?: string}> = ({x, y, s = 1, c = K.camisetaOsc}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M0 34 L0 -8 M0 -8 C0 -40 -32 -44 -38 -40 C-36 -14 -16 -4 0 -8 M0 -18 C2 -46 30 -52 38 -48 C36 -24 18 -12 0 -18" stroke={c} strokeWidth={10} fill="none" strokeLinecap="round" strokeLinejoin="round" />
  </g>
);

// Bolsa de lentejas del súper (origen en el centro de la base)
const Bolsa: React.FC<{x: number; y: number; s?: number; r?: number}> = ({x, y, s = 1, r = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <path d="M-100 0 L-112 -250 Q-104 -282 -72 -282 L72 -282 Q104 -282 112 -250 L100 0 Q0 14 -100 0 Z" fill="url(#ljBolsa)" stroke={K.linea} strokeWidth={8} strokeLinejoin="round" />
    <path d="M-104 -262 L104 -262" stroke="#8C6234" strokeWidth={6} strokeDasharray="10 8" />
    <ellipse cx={0} cy={-150} rx={70} ry={62} fill="#5C3A18" stroke={K.linea} strokeWidth={6} />
    {Array.from({length: 14}, (_, i) => <Lenteja key={i} x={(rnd(i, 31) - 0.5) * 100} y={-150 + (rnd(i, 32) - 0.5) * 86} s={0.6} r={rnd(i, 33) * 360} c={i % 3 ? '#9A6A33' : '#B58547'} />)}
    <ellipse cx={-26} cy={-180} rx={22} ry={12} fill="#fff" opacity={0.35} />
    <rect x={-92} y={-74} width={184} height={54} rx={12} fill={K.crema} stroke={K.linea} strokeWidth={5} />
    <Txt x={0} y={-35} s={34} c={K.camisetaOsc}>LENTEJAS</Txt>
    <path d="M-80 -230 L-86 -20" stroke="#fff" strokeWidth={9} opacity={0.25} strokeLinecap="round" />
  </g>
);

// ── Fondo: la cocina de la abuela ───────────────────────────────────────────────────────
const Frasco: React.FC<{x: number; y: number; c: string; tipo: number}> = ({x, y, c, tipo}) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-46} y={-118} width={92} height={118} rx={18} fill="#CFE8DD" opacity={0.25} stroke={K.linea} strokeWidth={6} />
    <rect x={-40} y={-80} width={80} height={76} rx={12} fill={c} />
    {Array.from({length: 10}, (_, i) => (tipo === 0 ? <ellipse key={i} cx={-28 + (i % 5) * 14} cy={-66 + Math.floor(i / 5) * 30} rx={7} ry={5} fill="#5E3814" /> : <rect key={i} x={-30 + (i % 5) * 13} y={-66 + Math.floor(i / 5) * 30} width={6} height={12} rx={3} fill="#fff" opacity={0.5} />))}
    <rect x={-50} y={-136} width={100} height={26} rx={8} fill={K.coral} stroke={K.linea} strokeWidth={6} />
    <rect x={-34} y={-104} width={10} height={88} rx={5} fill="#fff" opacity={0.3} />
  </g>
);

const Cocina: React.FC<{t: number}> = ({t}) => (
  <g>
    <rect x={-600} y={-600} width={2280} height={3120} fill="url(#ljPared)" />
    {Array.from({length: 15}, (_, i) => <line key={'h' + i} x1={-600} x2={1680} y1={270 + i * 70} y2={270 + i * 70} stroke="#fff" strokeOpacity={0.06} strokeWidth={4} />)}
    {Array.from({length: 14 * 9}, (_, i) => { const fila = Math.floor(i / 9), col = i % 9, xx = col * 140 + (fila % 2) * 70; return <line key={'v' + i} x1={xx} x2={xx} y1={270 + fila * 70} y2={340 + fila * 70} stroke="#fff" strokeOpacity={0.06} strokeWidth={4} />; })}
    <g transform="translate(0 140)">
    <circle cx={850} cy={600} r={520} fill="url(#ljLuz)" opacity={0.55 + 0.05 * Math.sin(t * 2)} />
    <rect x={690} y={430} width={320} height={330} rx={18} fill="#FFE3A3" stroke={K.linea} strokeWidth={10} />
    <rect x={702} y={442} width={296} height={306} rx={10} fill="url(#ljVentana)" />
    <circle cx={930} cy={520} r={44} fill="#FFF8E0" opacity={0.8} />
    <path d="M702 700 Q780 650 850 690 Q920 640 998 690 L998 748 L702 748 Z" fill="#7CC36A" opacity={0.6} />
    <line x1={850} y1={442} x2={850} y2={748} stroke={K.linea} strokeWidth={9} /><line x1={702} y1={595} x2={998} y2={595} stroke={K.linea} strokeWidth={9} />
    <path d="M680 420 Q700 600 668 780 L640 780 Q664 600 640 420 Z" fill={K.coral} stroke={K.linea} strokeWidth={7} />
    {[0, 1, 2].map((i) => <path key={i} d={`M${700 + i * 90} 760 L${520 + i * 60} 1250 L${600 + i * 60} 1250 L${750 + i * 90} 760 Z`} fill="#FFE9B0" opacity={0.05 + 0.02 * Math.sin(t * 1.5 + i)} />)}
    {Array.from({length: 14}, (_, i) => <circle key={'m' + i} cx={620 + rnd(i, 41) * 380 + Math.sin(t * 0.8 + i) * 20} cy={800 + ((rnd(i, 42) * 450 + t * 25) % 450)} r={3 + rnd(i, 43) * 3} fill="#FFF3C4" opacity={0.5} />)}
    <rect x={690} y={952} width={330} height={20} rx={6} fill="url(#ljMadera)" stroke={K.linea} strokeWidth={6} />
    <Frasco x={750} y={952} c="#8A5426" tipo={0} /><Frasco x={855} y={952} c="#F3EBD6" tipo={1} /><Frasco x={960} y={952} c="#F2C14E" tipo={1} />
    </g>
    {/* mesa con mantel de cuadros */}
    <rect x={-600} y={1250} width={2280} height={90} fill="#F3E6CC" />
    {Array.from({length: 30}, (_, i) => <rect key={'c' + i} x={-600 + i * 80} y={1250} width={40} height={90} fill={K.coral} opacity={0.32} />)}
    <rect x={-600} y={1282} width={2280} height={26} fill={K.coral} opacity={0.3} />
    <rect x={-600} y={1340} width={2280} height={1200} fill="#E2D2B2" />
    {Array.from({length: 30}, (_, i) => <rect key={'d' + i} x={-600 + i * 80} y={1340} width={40} height={1200} fill="#C8553D" opacity={0.32} />)}
    {Array.from({length: 14}, (_, i) => <rect key={'e' + i} x={-600} y={1360 + i * 80} width={2280} height={40} fill="#C8553D" opacity={0.3} />)}
    <rect x={-600} y={1336} width={2280} height={10} fill={K.linea} opacity={0.5} />
  </g>
);

// Mantel de cuadros visto desde arriba
const Mantel: React.FC<{t: number}> = ({t}) => (
  <g>
    <rect x={-600} y={-600} width={2280} height={3120} fill="#164A35" />
    {Array.from({length: 15}, (_, i) => <rect key={'a' + i} x={-560 + i * 160} y={-600} width={80} height={3120} fill="#2E7A58" opacity={0.45} />)}
    {Array.from({length: 21}, (_, i) => <rect key={'b' + i} x={-600} y={-560 + i * 160} width={2280} height={80} fill="#2E7A58" opacity={0.45} />)}
    <circle cx={540} cy={820} r={900} fill="url(#ljLuz)" opacity={0.3 + 0.04 * Math.sin(t * 2)} />
  </g>
);

// La mano de la abuela con la manga de flores (origen en la muñeca; el antebrazo sale hacia arriba a la izquierda)
const ManoAbuela: React.FC<{x: number; y: number}> = ({x, y}) => (
  <g transform={`translate(${x} ${y})`}>
    <line x1={-560} y1={-350} x2={-40} y2={-25} stroke={K.linea} strokeWidth={156} strokeLinecap="round" />
    <line x1={-560} y1={-350} x2={-40} y2={-25} stroke={LJ.manga} strokeWidth={140} strokeLinecap="round" />
    <line x1={-560} y1={-300} x2={-60} y2={12} stroke={LJ.mangaOsc} strokeWidth={30} strokeLinecap="round" opacity={0.6} />
    {Array.from({length: 9}, (_, i) => {
      const q = 0.15 + (i % 5) * 0.17, lado = i < 5 ? -1 : 1, cx = lerp(-560, -40, q) + lado * 0.53 * 34, cy = lerp(-350, -25, q) - lado * 0.85 * 34 + (i < 5 ? 0 : 10);
      return (
        <g key={i} transform={`translate(${cx} ${cy})`}>
          {[0, 1, 2, 3, 4].map((j) => <circle key={j} cx={Math.cos(j * 1.256) * 9} cy={Math.sin(j * 1.256) * 9} r={7} fill="#FFF1F4" />)}
          <circle r={5} fill={K.ambar} />
        </g>
      );
    })}
    <ellipse cx={-52} cy={-32} rx={30} ry={82} transform="rotate(32 -52 -32)" fill="#FFF8EE" stroke={K.linea} strokeWidth={7} />
    <ellipse cx={-52} cy={-32} rx={18} ry={70} transform="rotate(32 -52 -32)" fill="none" stroke="#D9CBB6" strokeWidth={5} strokeDasharray="8 8" />
    <path d="M-20 -40 C30 -62 92 -40 96 8 C100 52 60 78 16 72 C-24 66 -44 34 -36 -6 Z" fill={LJ.pielA} stroke={K.linea} strokeWidth={8} strokeLinejoin="round" />
    <path d="M34 -42 q7 14 0 26 M60 -34 q7 14 0 26 M82 -18 q5 12 0 22" stroke="#B8774E" strokeWidth={5} fill="none" strokeLinecap="round" />
    <path d="M-12 -32 C18 -52 58 -50 72 -28" stroke={K.linea} strokeWidth={8} fill="none" strokeLinecap="round" />
    <path d="M4 10 q14 6 28 0 M8 26 q12 5 24 0" stroke="#B8774E" strokeWidth={4} fill="none" strokeLinecap="round" />
    <rect x={44} y={-48} width={18} height={12} rx={5} fill={K.ambar} stroke={K.linea} strokeWidth={4} transform="rotate(20 53 -42)" />
  </g>
);

// El mundo del gancho: cucharón vertiendo lentejas en el plato de la abuela (lo usan e0 y el final del bucle)
const MANO_A: P = {x: 250, y: 700};
const MundoCucharon: React.FC<{t: number}> = ({t}) => {
  const vierte = 1 - prog(t, 1.05, 1.3);
  const r = lerp(58, 8, ease(prog(t, 1.15, 1.8)));
  const bx = 470, by = 930 - 60 * ease(prog(t, 1.15, 1.9));
  const rr = (r * Math.PI) / 180;
  const A: P = {x: bx - 95 * Math.cos(rr), y: by - 95 * Math.sin(rr)}, L: P = {x: bx + 95 * Math.cos(rr), y: by + 95 * Math.sin(rr)};
  const sup = 1222;
  return (
    <g>
      <Cocina t={t} />
      <PlatoHondo x={560} y={1215} t={t} sem="g" nivel={lerp(0.75, 1, prog(t, -1, 1.2))} />
      <Vapor t={t} x={600} y={1180} ancho={340} n={5} alto={420} o={0.28} />
      {/* chorro de caldo + lentejas que caen */}
      {vierte > 0 ? <path d={`M${L.x - 14} ${L.y} Q${L.x - 4 + Math.sin(t * 30) * 4} ${(L.y + sup) / 2} ${L.x + 8} ${sup} L${L.x + 30} ${sup} Q${L.x + 18 + Math.sin(t * 27) * 4} ${(L.y + sup) / 2} ${L.x + 14} ${L.y} Z`} fill="#9A5622" opacity={0.85 * vierte} stroke={K.linea} strokeWidth={4} /> : null}
      {Array.from({length: 96}, (_, i) => {
        const ts = -1.6 + i * 0.03;
        if (ts > 1.15) return null;
        const a = t - ts;
        if (a < 0) return null;
        const yy = L.y + 140 * a + 1300 * a * a;
        if (yy > sup) return null;
        return <Lenteja key={i} x={L.x + 10 + (rnd(i, 4) - 0.5) * 44 + a * 30} y={yy} s={0.7} r={rnd(i, 5) * 360 + a * 400} c={i % 3 ? LJ.lente : LJ.lenteLuz} />;
      })}
      {vierte > 0 ? Array.from({length: 8}, (_, i) => { const q = (t * 2.6 + i / 8) % 1, dir = i % 2 ? 1 : -1; return <circle key={i} cx={L.x + 18 + dir * (20 + q * (60 + i * 8))} cy={sup - Math.sin(q * Math.PI) * (40 + i * 6)} r={7 - q * 3} fill="#B8722F" stroke={K.linea} strokeWidth={3} opacity={vierte * (1 - q)} />; }) : null}
      {vierte > 0 ? <ellipse cx={L.x + 18} cy={sup + 4} rx={40 + Math.sin(t * 20) * 8} ry={10} fill="none" stroke="#E7B27A" strokeWidth={5} opacity={0.7 * vierte} /> : null}
      {/* cucharón */}
      <path d={`M${MANO_A.x - 50} ${MANO_A.y - 50} Q${(MANO_A.x + A.x) / 2 + 20} ${(MANO_A.y + A.y) / 2 - 30} ${A.x} ${A.y}`} stroke={K.linea} strokeWidth={34} fill="none" strokeLinecap="round" />
      <path d={`M${MANO_A.x - 50} ${MANO_A.y - 50} Q${(MANO_A.x + A.x) / 2 + 20} ${(MANO_A.y + A.y) / 2 - 30} ${A.x} ${A.y}`} stroke="#DCE3E7" strokeWidth={20} fill="none" strokeLinecap="round" />
      <path d={`M${MANO_A.x - 50} ${MANO_A.y - 56} Q${(MANO_A.x + A.x) / 2 + 20} ${(MANO_A.y + A.y) / 2 - 36} ${A.x} ${A.y - 6}`} stroke="#fff" strokeWidth={5} fill="none" strokeLinecap="round" opacity={0.7} />
      <g transform={`translate(${bx} ${by}) rotate(${r})`}>
        <path d="M-95 0 A95 88 0 0 0 95 0 Z" fill="url(#ljMetal)" stroke={K.linea} strokeWidth={8} strokeLinejoin="round" />
        <ellipse rx={95} ry={24} fill="#7A4019" stroke={K.linea} strokeWidth={7} />
        {r > 20 ? [[-50, 0], [-14, -6], [24, 4], [56, -4]].map((q, i) => <Lenteja key={i} x={q[0]} y={q[1]} s={0.55} r={i * 60} />) : null}
        <path d="M-70 30 A82 70 0 0 0 20 80" stroke="#fff" strokeWidth={9} opacity={0.55} fill="none" strokeLinecap="round" />
      </g>
      <ManoAbuela x={MANO_A.x} y={MANO_A.y} />
    </g>
  );
};

// ── e0 · Gancho: el cucharón de la abuela vierte lentejas humeantes; la cámara se abre y aparece su mano ──
const EscCucharon: React.FC<E> = ({t, d, c}) => {
  const tRaz = c('razón'), tLen = c('lentejas');
  const abre = easeOut(prog(t, 0.12, 1.1));
  const z = lerp(2.2, 1.22, abre) * lerp(1, 1.05, prog(t, 1.1, d));
  const fx = lerp(520, 560, abre), fy = lerp(1080, 1000, abre);
  const kCheck = prog(t, tRaz - 0.05, tRaz + 0.3);
  const sale = prog(t, d - 0.22, d);
  return (
    <>
      <LjDefs />
      <Cam z={z} fx={fx} fy={fy}>
        <MundoCucharon t={t} />
        {/* destellos al decir «lentejas» */}
        {t > tLen ? Array.from({length: 7}, (_, i) => { const q = prog(t, tLen + i * 0.04, tLen + 0.5 + i * 0.04), a = -Math.PI + (i / 6) * Math.PI, R = 250 + q * 60; return q > 0 && q < 1 ? <path key={i} d="M0 -22 L6 -6 L22 0 L6 6 L0 22 L-6 6 L-22 0 L-6 -6 Z" transform={`translate(${560 + Math.cos(a) * R} ${1200 + Math.sin(a) * R * 0.55}) scale(${Math.sin(q * Math.PI) * 1.3})`} fill={K.ambar} stroke={K.linea} strokeWidth={4} /> : null; }) : null}
        {t > tLen + 0.15 ? Array.from({length: 8}, (_, i) => { const q = prog(t, tLen + 0.15 + i * 0.05, tLen + 0.9 + i * 0.05); return q > 0 ? <Cubo key={i} x={420 + rnd(i, 51) * 280} y={1210 - q * 220} s={0.8} r={q * 90} o={Math.sin(q * Math.PI)} /> : null; }) : null}
      </Cam>
      {kCheck > 0 ? (
        <g transform={`translate(860 1080) scale(${back(prog(t, tRaz - 0.05, tRaz + 0.2))})`} opacity={1 - sale}>
          <circle r={96} fill={K.linea} opacity={0.55} />
          <path d="M-46 0 L-12 36 L52 -44" stroke={K.linea} strokeWidth={34} fill="none" strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - kCheck} />
          <path d="M-46 0 L-12 36 L52 -44" stroke={K.ambar} strokeWidth={20} fill="none" strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - kCheck} />
        </g>
      ) : null}
      <Vineta />
      {sale > 0 ? Array.from({length: 12}, (_, i) => <rect key={i} x={rnd(i, 3) * 1080} y={-300 + sale * 2400 - rnd(i, 4) * 600} width={8} height={380} rx={4} fill="#fff" opacity={0.3 * sale} />) : null}
      <rect width={1080} height={1920} fill="#fff" opacity={0.35 * golpe(t, d - 0.08, 0.08)} />
    </>
  );
};

// ── e1 · Desde arriba: la proteína sale del plato en cubitos dorados y llena una huevera: 1, 2 y casi 3 ──
const HUEVO = 'M0 -92 C46 -92 70 -30 70 14 C70 60 40 86 0 86 C-40 86 -70 60 -70 14 C-70 -30 -46 -92 0 -92 Z';
const T_G = [0.45, 1.0, 1.55];
const H_X = [320, 540, 760], H_Y = 1235;
const EscHuevos: React.FC<E> = ({t, d, c}) => {
  const tPro = c('proteína'), tCasi = c('casi');
  const llena = (g: number) => ease(prog(t, T_G[g] + 0.5, T_G[g] + 1.02)) * (g === 2 ? 0.857 : 1);
  const total = 6.3 * (llena(0) + llena(1) + llena(2));
  const zf = easeIn(prog(t, d - 0.32, d));
  const z = lerp(1.14, 1, easeOut(prog(t, 0, 0.35))) * lerp(1, 6, zf);
  const fx = lerp(540, 585, zf), fy = lerp(960, 690, zf);
  const fuera = 1 - prog(t, d - 0.42, d - 0.3);
  const igual = back(prog(t, 0.25, 0.5));
  return (
    <>
      <LjDefs />
      <Cam z={z} fx={fx} fy={fy} rot={lerp(-6, 0, easeOut(prog(t, 0, 0.4)))}>
        <Mantel t={t} />
        <PlatoArriba x={540} y={700} t={t} brillo={clamp(t / 0.3) * (1 - prog(t, 2.2, 2.6))} />
        <g transform="translate(585 690)"><ellipse rx={24 + 4 * Math.sin(t * 6)} ry={19} fill="none" stroke={K.ambar} strokeWidth={4} opacity={0.4 + 0.4 * zf} /></g>
        {/* «=» */}
        {igual > 0 ? <g transform={`translate(540 990) scale(${igual})`}><rect x={-60} y={-34} width={120} height={26} rx={13} fill={K.crema} stroke={K.linea} strokeWidth={6} /><rect x={-60} y={8} width={120} height={26} rx={13} fill={K.crema} stroke={K.linea} strokeWidth={6} /></g> : null}
        {/* huevera */}
        <g>
          <rect x={150} y={1090} width={780} height={300} rx={60} fill="#C9AE7C" stroke={K.linea} strokeWidth={9} />
          <rect x={170} y={1108} width={740} height={40} rx={20} fill="#E2CDA2" opacity={0.7} />
          {[430, 650].map((x, i) => <circle key={i} cx={x} cy={1240} r={20} fill="#B8995F" stroke={K.linea} strokeWidth={5} />)}
          {H_X.map((x, g) => {
            const f = llena(g), lleno = g < 2 ? golpe(t, T_G[g] + 1.02, 0.3) : 0;
            return (
              <g key={g} transform={`translate(${x} ${H_Y}) scale(${1 + lleno * 0.12})`}>
                <circle r={104} fill="#A88A55" stroke={K.linea} strokeWidth={6} />
                <circle r={90} fill="#8F7344" />
                <path d={HUEVO} fill="#2A2114" opacity={0.35} stroke={K.crema} strokeWidth={5} strokeDasharray="14 10" />
                <clipPath id={`ljHv${g}`}><path d={HUEVO} /></clipPath>
                <g clipPath={`url(#ljHv${g})`}>
                  <rect x={-80} y={86 - 180 * f} width={160} height={190} fill="url(#ljHuevo)" />
                  {f > 0 && f < 0.99 ? <path d={`M-80 ${86 - 180 * f} q20 ${-8 * Math.sin(t * 9)} 40 0 t40 0 t40 0 t40 0`} stroke="#fff" strokeWidth={6} fill="none" /> : null}
                </g>
                {f > 0.05 ? <path d={HUEVO} fill="none" stroke={K.linea} strokeWidth={7} opacity={clamp(f * 3)} /> : null}
                {g === 2 && f > 0.84 ? <path d={HUEVO} fill="none" stroke={K.coral} strokeWidth={7} strokeDasharray="12 10" opacity={0.5 + 0.5 * Math.sin(t * 10)} /> : null}
                {f > 0.6 ? <path d="M-30 -50 Q-40 -10 -34 20" stroke="#fff" strokeWidth={10} fill="none" strokeLinecap="round" opacity={0.6} /> : null}
                {g < 2 && t > T_G[g] + 1.0 ? <g transform={`translate(62 -70) scale(${back(prog(t, T_G[g] + 1.0, T_G[g] + 1.2))})`}><circle r={36} fill={K.menta} stroke={K.linea} strokeWidth={6} /><Txt x={0} y={15} s={42} c={K.linea}>{g + 1}</Txt></g> : null}
              </g>
            );
          })}
          {[0, 1, 2].map((g) => (t > T_G[g] + 0.95 ? <g key={g} transform={`translate(${H_X[g]} 1440) scale(${back(prog(t, T_G[g] + 0.95, T_G[g] + 1.15))})`}><Txt x={0} y={0} s={44} c={K.crema}>{g < 2 ? '6,3 g' : '5,4 g'}</Txt></g> : null))}
        </g>
        {/* cubitos de proteína que salen del plato y vuelan a cada huevo */}
        {[0, 1, 2].map((g) => Array.from({length: 9}, (_, j) => {
          const ts = T_G[g] + j * 0.05, a = rnd(j + g * 9, 61) * Math.PI * 2, rr = 40 + rnd(j + g * 9, 62) * 110;
          const ini: P = {x: 540 + Math.cos(a) * rr, y: 700 + Math.sin(a) * rr}, alto: P = {x: ini.x, y: ini.y - 70};
          const sube = easeOut(prog(t, ts, ts + 0.25)), vuela = ease(prog(t, ts + 0.25, ts + 0.65));
          if (sube <= 0 || vuela >= 1) return null;
          const fin: P = {x: H_X[g] + (rnd(j, 63) - 0.5) * 40, y: H_Y + (rnd(j, 64) - 0.5) * 60};
          const p = vuela > 0 ? lerpP(alto, fin, vuela) : lerpP(ini, alto, sube);
          return <Cubo key={g * 10 + j} x={p.x + Math.sin(vuela * Math.PI) * (g - 1) * 60} y={p.y - Math.sin(vuela * Math.PI) * 60} s={lerp(0.9, 1.6, sube) * lerp(1, 0.7, vuela)} r={t * 200 + j * 40} />;
        }))}
      </Cam>
      <g opacity={fuera}>
        {t > tPro - 0.1 ? (
          <g transform={`translate(540 1528) scale(${back(prog(t, tPro - 0.1, tPro + 0.15))})`}>
            <rect x={-280} y={-74} width={560} height={96} rx={48} fill={K.linea} opacity={0.85} stroke={K.ambar} strokeWidth={5} />
            <Txt x={-20} y={-8} s={66} c={K.ambar} a="end">{total >= 17.95 ? '18' : total.toFixed(1).replace('.', ',')} g</Txt>
            <Txt x={0} y={-12} s={40} c={K.crema} a="start" w={700}>de proteína</Txt>
          </g>
        ) : null}
        <Fuente x={870} y={990} texto="USDA" k={prog(t, tPro, tPro + 0.25)} />
        <Chip x={760} y={1060} texto="CASI" k={prog(t, Math.max(tCasi, T_G[2] + 1.0), Math.max(tCasi, T_G[2] + 1.0) + 0.25)} color={K.coral} tinta="#fff" />
      </g>
      <Vineta />
    </>
  );
};

// ── e2 · Dentro de una lenteja: celdas con ladrillos de proteína y paredes de fibra que las enzimas no pueden romper ──
const CELDAS: P[] = (() => {
  const out: P[] = [], R = 70;
  for (let q = -6; q <= 6; q++) for (let r = -6; r <= 6; r++) { const x = R * 1.5 * q, y = R * Math.sqrt(3) * (r + q / 2); if (x * x + y * y < 340 * 340) out.push({x, y}); }
  return out;
})();
const hexa = (cx: number, cy: number, R: number) => Array.from({length: 6}, (_, i) => `${i ? 'L' : 'M'}${cx + R * Math.cos((i * Math.PI) / 3)} ${cy + R * Math.sin((i * Math.PI) / 3)}`).join(' ') + ' Z';
const masCerca = (p: P) => CELDAS.reduce((m, q, i) => (Math.hypot(q.x - p.x, q.y - p.y) < Math.hypot(CELDAS[m].x - p.x, CELDAS[m].y - p.y) ? i : m), 0);
const ENZ = [{ini: {x: -560, y: -260}, cel: masCerca({x: -200, y: -120})}, {ini: {x: 560, y: -220}, cel: masCerca({x: 210, y: -60})}, {ini: {x: -560, y: 260}, cel: masCerca({x: -110, y: 180})}, {ini: {x: 560, y: 300}, cel: masCerca({x: 200, y: 200})}];
const EscLenteja: React.FC<E> = ({t, d, c}) => {
  const tLen = c('lenteja'), tPro = c('proteína'), tFib = c('fibra'), tNo = c('no'), tDig = c('digerir');
  const abre = ease(prog(t, tLen - 0.15, tLen + 0.4));
  const pulsoP = golpe(t, tPro, 0.5), pulsoF = golpe(t, tFib, 0.5);
  const fib = prog(t, tFib - 0.1, tFib + 0.2);
  const sale = easeIn(prog(t, d - 0.32, d));
  const z = lerp(1.3, 1, easeOut(prog(t, 0, 0.45))) * lerp(1, 1.05, prog(t, 0.45, d - 0.32)) * lerp(1, 0.25, sale);
  const comidas = new Set(ENZ.map((e) => e.cel));
  return (
    <>
      <LjDefs />
      <rect width={1080} height={1920} fill="#1B0E05" />
      <Cam z={z} fx={540} fy={980} rot={sale * 40}>
        <circle cx={540} cy={980} r={700} fill="url(#ljLuz)" opacity={0.5} />
        {Array.from({length: 18}, (_, i) => <circle key={i} cx={rnd(i, 71) * 1080} cy={500 + ((rnd(i, 72) * 1000 + t * 40) % 1000)} r={4 + rnd(i, 73) * 6} fill="#FFE2B0" opacity={0.2} />)}
        <g transform="translate(540 980)">
          <circle r={400} fill="#3A2208" stroke={K.linea} strokeWidth={14} />
          <clipPath id="ljCorteClip"><circle r={lerp(0, 372, abre)} /></clipPath>
          <g clipPath="url(#ljCorteClip)">
            <circle r={372} fill="url(#ljCorte)" />
            {CELDAS.map((q, i) => (
              <g key={i}>
                <path d={hexa(q.x, q.y, 66)} fill="#F6DDA6" stroke={fib > 0 ? K.menta : LJ.fibra} strokeWidth={14 + 8 * pulsoF} strokeLinejoin="round" />
                <path d={hexa(q.x, q.y, 66)} fill="none" stroke="#C99B55" strokeWidth={5} strokeDasharray="10 9" strokeDashoffset={t * 12} />
                {[0, 1, 2].map((j) => {
                  const comida = comidas.has(i) && j === 0 ? 1 - prog(t, tNo + 0.05, tNo + 0.3) : 1;
                  return comida > 0 ? <rect key={j} x={q.x - 18 + (rnd(i * 3 + j, 81) - 0.5) * 44} y={q.y - 12 + (rnd(i * 3 + j, 82) - 0.5) * 44} width={36} height={24} rx={7} fill={LJ.ladrillo} stroke={K.linea} strokeWidth={4} transform={`rotate(${(rnd(i * 3 + j, 83) - 0.5) * 50} ${q.x} ${q.y}) scale(1)`} opacity={comida} /> : null;
                })}
                {pulsoP > 0 ? <circle cx={q.x} cy={q.y} r={30 + (1 - pulsoP) * 30} fill="none" stroke={K.ambar} strokeWidth={5} opacity={pulsoP} /> : null}
              </g>
            ))}
            {fib > 0 ? <circle r={372} fill={K.menta} opacity={0.08 * fib} /> : null}
          </g>
          {/* cáscara */}
          <circle r={386} fill="none" stroke="#5E3814" strokeWidth={30} />
          <circle r={386} fill="none" stroke="#9A6533" strokeWidth={10} strokeDasharray="22 14" strokeDashoffset={-t * 20} />
          {/* piel de la lenteja que se abre */}
          {abre < 1 ? (
            <g opacity={1 - abre}>
              <circle r={400} fill="url(#ljLente)" stroke={K.linea} strokeWidth={14} />
              {Array.from({length: 22}, (_, i) => <circle key={i} cx={(rnd(i, 91) - 0.5) * 560} cy={(rnd(i, 92) - 0.5) * 560} r={6 + rnd(i, 93) * 8} fill="#4A2A0C" opacity={0.4} />)}
              <path d="M-250 -200 Q-120 -320 60 -300" stroke="#E7B27A" strokeWidth={26} fill="none" strokeLinecap="round" opacity={0.6} />
            </g>
          ) : null}
          {/* enzimas: se comen un ladrillo y rebotan contra la pared */}
          {ENZ.map((e, i) => {
            const cel = CELDAS[e.cel], ladr: P = {x: cel.x - 18 + (rnd(e.cel * 3, 81) - 0.5) * 44 + 18, y: cel.y + (rnd(e.cel * 3, 82) - 0.5) * 44};
            const ta = tNo - 0.35 + i * 0.05;
            const llega = ease(prog(t, ta, tNo + 0.05)), aPared = ease(prog(t, tNo + 0.35, tDig - 0.02)), rebota = easeOut(prog(t, tDig - 0.02, tDig + 0.35));
            if (llega <= 0) return null;
            const pared: P = {x: cel.x + (e.ini.x > 0 ? 58 : -58), y: cel.y};
            let p = lerpP(e.ini, ladr, llega);
            if (aPared > 0) p = lerpP(ladr, pared, aPared);
            if (rebota > 0) p = lerpP(pared, {x: pared.x + (e.ini.x > 0 ? 1 : -1) * -120, y: pared.y - 60}, rebota);
            const boca = 0.5 + 0.5 * Math.abs(Math.sin(t * 14));
            const dir = rebota > 0 ? (e.ini.x > 0 ? 1 : -1) : e.ini.x > 0 ? -1 : 1;
            const sp = golpe(t, tDig - 0.02, 0.4);
            return (
              <g key={i}>
                <g transform={`translate(${p.x} ${p.y}) scale(${dir} 1) rotate(${rebota * 200})`}>
                  <path d={`M0 0 L40 ${-22 * boca} A46 46 0 1 0 40 ${22 * boca} Z`} fill={K.menta} stroke={K.linea} strokeWidth={6} strokeLinejoin="round" />
                  <circle cx={-6} cy={-22} r={7} fill={K.linea} />
                </g>
                {sp > 0 ? <g transform={`translate(${pared.x} ${pared.y}) scale(${1 + (1 - sp) * 0.6})`} opacity={sp}>{[0, 1, 2, 3, 4, 5].map((j) => <line key={j} x1={Math.cos(j * 1.05) * 24} y1={Math.sin(j * 1.05) * 24} x2={Math.cos(j * 1.05) * 52} y2={Math.sin(j * 1.05) * 52} stroke={K.coral} strokeWidth={8} strokeLinecap="round" />)}<path d="M-18 -18 L18 18 M18 -18 L-18 18" stroke="#fff" strokeWidth={10} strokeLinecap="round" /></g> : null}
              </g>
            );
          })}
        </g>
      </Cam>
      <g opacity={1 - sale}>
        <Chip x={290} y={490} texto="PROTEÍNA" k={prog(t, tPro - 0.05, tPro + 0.2)} color={LJ.ladrillo} tinta="#fff" s={1.35} />
        <Chip x={810} y={490} texto="FIBRA" k={prog(t, tFib - 0.05, tFib + 0.2)} color={K.menta} s={1.35} />
        <Chip x={540} y={1480} texto="NO SE DIGIERE" k={prog(t, tDig - 0.1, tDig + 0.15)} color={K.coral} tinta="#fff" s={1.35} />
      </g>
      <Vineta />
      {sale > 0 ? Array.from({length: 12}, (_, i) => <rect key={i} x={rnd(i, 5) * 1080} y={-300 + sale * 2400 - rnd(i, 6) * 600} width={8} height={380} rx={4} fill="#fff" opacity={0.25 * sale} />) : null}
    </>
  );
};

// ── e3 · El tobogán: la lenteja cruza el estómago; la proteína se va quedando por el camino y la fibra llega entera al final ──
const RUTA: P[] = [{x: 540, y: 60}, {x: 540, y: 420}, {x: 500, y: 640}, {x: 600, y: 800}, {x: 730, y: 950}, {x: 300, y: 1080}, {x: 780, y: 1220}, {x: 300, y: 1360}, {x: 780, y: 1500}, {x: 300, y: 1640}, {x: 780, y: 1780}, {x: 360, y: 1920}, {x: 540, y: 2120}, {x: 540, y: 2400}];
const crP = (i: number, u: number): P => {
  const n = RUTA.length - 1, p0 = RUTA[Math.max(0, i - 1)], p1 = RUTA[i], p2 = RUTA[Math.min(n, i + 1)], p3 = RUTA[Math.min(n, i + 2)];
  const u2 = u * u, u3 = u2 * u;
  const f = (a: number, b: number, c2: number, d2: number) => 0.5 * (2 * b + (-a + c2) * u + (2 * a - 5 * b + 4 * c2 - d2) * u2 + (-a + 3 * b - 3 * c2 + d2) * u3);
  return {x: f(p0.x, p1.x, p2.x, p3.x), y: f(p0.y, p1.y, p2.y, p3.y)};
};
const crCamino = (a: number, b: number) => {
  let s = `M${RUTA[a].x} ${RUTA[a].y}`;
  for (let i = a; i < b; i++) {
    const n = RUTA.length - 1, p0 = RUTA[Math.max(0, i - 1)], p1 = RUTA[i], p2 = RUTA[i + 1], p3 = RUTA[Math.min(n, i + 2)];
    s += ` C${p1.x + (p2.x - p0.x) / 6} ${p1.y + (p2.y - p0.y) / 6} ${p2.x - (p3.x - p1.x) / 6} ${p2.y - (p3.y - p1.y) / 6} ${p2.x} ${p2.y}`;
  }
  return s;
};
const recorre = (a: number, b: number, q: number): P => {
  const L = Array.from({length: b - a}, (_, k) => Math.hypot(RUTA[a + k + 1].x - RUTA[a + k].x, RUTA[a + k + 1].y - RUTA[a + k].y));
  let x = clamp(q) * L.reduce((s, v) => s + v, 0);
  for (let k = 0; k < L.length; k++) { if (x <= L[k] || k === L.length - 1) return crP(a + k, clamp(x / L[k])); x -= L[k]; }
  return RUTA[b];
};
const ESTOMAGO = 'M520 420 C450 460 410 560 430 670 C450 790 540 890 660 940 C730 968 800 950 812 900 C824 852 770 836 730 800 C672 744 650 650 655 565 C660 480 610 410 560 410 Z';
const EscTobogan: React.FC<E> = ({t, d, c}) => {
  const tCru = c('cruza'), tEst = c('estómago'), tEnt = c('entera'), tFin = c('final'), tInt = c('intestino');
  const t1 = tCru + 0.1, t2 = tEnt - 0.05, t3 = tInt + 0.05;
  let pos: P;
  if (t < t1) pos = recorre(1, 3, ease(prog(t, 0, t1)));
  else if (t < t2) { const w = prog(t, t1, t2); pos = {x: 600 + Math.sin(w * Math.PI * 3) * 50, y: 800 + Math.sin(w * Math.PI * 2) * 30}; }
  else if (t < t3) pos = recorre(3, 12, ease(prog(t, t2, t3)));
  else pos = recorre(12, 13, easeOut(prog(t, t3, d)) * 0.85);
  const fy = clamp(pos.y, 780, 2020) + 60;
  const desliza = t > t2 && t < t3 ? 1 : 0;
  const sueltos = [0.25, 0.5, 0.75].map((q) => t2 + q * (t3 - t2));
  const zc = 1.2;
  const chipEnt = prog(t, tEnt - 0.05, tEnt + 0.2) * (1 - prog(t, tFin - 0.2, tFin));
  const sx = 540 + (pos.x - 540) * zc, sy = 960 + (pos.y - fy) * zc;
  const agita = t > t1 && t < t2 ? 1 : 0;
  return (
    <>
      <LjDefs />
      <Cam z={zc * lerp(1.15, 1, easeOut(prog(t, 0, 0.35)))} fx={540} fy={fy}>
        <rect x={-600} y={-600} width={2280} height={3600} fill="#2A0A1C" />
        {Array.from({length: 30}, (_, i) => <circle key={i} cx={rnd(i, 101) * 1080} cy={rnd(i, 102) * 2500 + Math.sin(t + i) * 10} r={6 + rnd(i, 103) * 14} fill="#FF8FA8" opacity={0.06} />)}
        {/* esófago */}
        <path d={crCamino(0, 2)} stroke={K.linea} strokeWidth={118} fill="none" strokeLinecap="round" />
        <path d={crCamino(0, 2)} stroke="#E46A8C" strokeWidth={100} fill="none" strokeLinecap="round" />
        {/* intestino delgado: tobogán con curvas */}
        <path d={crCamino(3, 11)} stroke={K.linea} strokeWidth={128} fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <path d={crCamino(3, 11)} stroke="#E46A8C" strokeWidth={110} fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <path d={crCamino(3, 11)} stroke="#F7A8BC" strokeWidth={60} fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <path d={crCamino(3, 11)} stroke="#fff" strokeWidth={10} fill="none" strokeLinecap="round" opacity={0.35} strokeDasharray="40 50" strokeDashoffset={-t * 300} />
        {/* intestino grueso */}
        <path d={crCamino(11, 13)} stroke={K.linea} strokeWidth={176} fill="none" strokeLinecap="round" />
        <path d={crCamino(11, 13)} stroke="#B9476E" strokeWidth={158} fill="none" strokeLinecap="round" />
        {[0.15, 0.35, 0.55, 0.75].map((q, i) => { const p = recorre(11, 13, q); return <path key={i} d={`M${p.x - 78} ${p.y} Q${p.x} ${p.y + 26} ${p.x + 78} ${p.y}`} stroke="#7E2A4B" strokeWidth={8} fill="none" />; })}
        {/* estómago */}
        <g transform={`translate(620 680) scale(${1 + agita * 0.03 * Math.sin(t * 16)}) translate(-620 -680)`}>
          <path d={ESTOMAGO} fill="url(#ljTripa)" stroke={K.linea} strokeWidth={11} strokeLinejoin="round" />
          <clipPath id="ljEst"><path d={ESTOMAGO} /></clipPath>
          <g clipPath="url(#ljEst)">
            <path d={`M380 ${830 + Math.sin(t * 5) * 8} Q520 ${800 + Math.sin(t * 6) * 14} 640 ${830 + Math.sin(t * 5 + 1) * 8} T880 830 L880 1000 L380 1000 Z`} fill="#D6E36B" opacity={0.7} />
            {Array.from({length: 8}, (_, i) => { const q = (t * 0.8 + i / 8) % 1; return <circle key={i} cx={500 + rnd(i, 111) * 260} cy={940 - q * 160} r={6 + rnd(i, 112) * 6} fill="none" stroke="#F4FAB0" strokeWidth={4} opacity={1 - q} />; })}
            {[0, 1, 2, 3].map((i) => <path key={i} d={`M${470 + i * 50} ${520 + i * 60} q30 ${20 + Math.sin(t * 3 + i) * 8} 60 0`} stroke="#B8385C" strokeWidth={8} fill="none" strokeLinecap="round" opacity={0.7} />)}
          </g>
          <path d="M470 500 Q450 600 470 690" stroke="#fff" strokeWidth={12} fill="none" strokeLinecap="round" opacity={0.4} />
        </g>
        {/* bandera del final */}
        <g transform="translate(700 2330)">
          <rect x={-6} y={-190} width={12} height={200} rx={6} fill={K.crema} stroke={K.linea} strokeWidth={5} />
          <path d={`M6 -190 L150 ${-160 + Math.sin(t * 6) * 6} L6 -120 Z`} fill={K.ambar} stroke={K.linea} strokeWidth={6} strokeLinejoin="round" />
          <Txt x={56} y={-146} s={30} c={K.linea}>FIN</Txt>
        </g>
        {/* ladrillos de proteína que se van quedando y salen por la pared */}
        {sueltos.map((ts, i) => {
          if (t < ts) return null;
          const p0 = recorre(3, 12, ease(prog(ts, t2, t3))), a = t - ts, lado = i % 2 ? 1 : -1;
          return <Cubo key={i} x={p0.x + lado * a * 420} y={p0.y - a * 120} s={0.9} r={a * 400} o={1 - prog(a, 0.25, 0.55)} />;
        })}
        {/* la viajera: lenteja con su anillo de fibra y sus ladrillos */}
        <g transform={`translate(${pos.x} ${pos.y}) rotate(${t * 260})`}>
          <circle r={58} fill="none" stroke={K.linea} strokeWidth={22} />
          <circle r={58} fill="none" stroke={LJ.fibra} strokeWidth={14} />
          <circle r={58} fill="none" stroke="#C99B55" strokeWidth={5} strokeDasharray="12 10" />
          <Lenteja x={0} y={0} s={1.5} />
          {sueltos.map((ts, i) => (t < ts ? <rect key={i} x={-14} y={-76} width={28} height={22} rx={6} fill={K.ambar} stroke={K.linea} strokeWidth={4} transform={`rotate(${i * 120 + 60})`} /> : null))}
        </g>
        {desliza ? Array.from({length: 6}, (_, i) => <line key={i} x1={pos.x - 30 + i * 12} y1={pos.y - 80 - i * 10} x2={pos.x - 30 + i * 12} y2={pos.y - 160 - i * 14} stroke="#fff" strokeWidth={6} strokeLinecap="round" opacity={0.4} />) : null}
      </Cam>
      {[0, 1, 2, 3, 4, 5].map((i) => <rect key={i} x={0} y={0} width={1080} height={300 + i * 40} fill="#14040C" opacity={0.1} />)}
      <Chip x={540} y={1480} texto="ESTÓMAGO" k={prog(t, tEst - 0.05, tEst + 0.2) * (1 - prog(t, tEnt - 0.2, tEnt))} color={K.rosa} s={1.35} />
      {chipEnt > 0 ? <Chip x={clamp(sx, 260, 820)} y={clamp(sy - 140, 480, 1450)} texto="ENTERA" k={chipEnt} color={LJ.fibra} s={1.35} /> : null}
      <Chip x={540} y={1480} texto="FINAL DEL INTESTINO" k={prog(t, tFin - 0.05, tFin + 0.2)} color={K.ambar} s={1.1} />
      {desliza ? Array.from({length: 10}, (_, i) => <rect key={i} x={40 + rnd(i) * 1000} y={((rnd(i, 2) * 1920 - t * 2600) % 2300 + 2300) % 2300 - 300} width={6} height={240} rx={3} fill="#fff" opacity={0.18} />) : null}
      <Vineta />
    </>
  );
};

// ── e4 · Al microscopio: las bacterias del final del intestino se lanzan a comerse la fibra ──
const BACT = Array.from({length: 14}, (_, i) => ({lado: i % 2 ? 1 : -1, x: 200 + (i / 13) * 680, arriba: i % 3 === 0 ? -1 : 1, col: [K.menta, K.ambar, K.coral, '#B9A4FF', '#7FD3FF'][i % 5], cap: i % 3 !== 1}));
const EscBacterias: React.FC<E> = ({t, d, c}) => {
  const tCom = c('comen'), tBac = c('bacterias');
  const foco = easeOut(prog(t, 0, 0.35));
  const come = ease(prog(t, tCom + 0.2, d + 0.6));
  const x0 = lerp(150, 300, come), x1 = lerp(930, 780, come);
  const trenza = (fase: number) => Array.from({length: 40}, (_, i) => { const x = x0 + ((x1 - x0) * i) / 39; return `${i ? 'L' : 'M'}${x} ${990 + Math.sin(x * 0.025 + fase) * 34}`; }).join(' ');
  return (
    <>
      <LjDefs />
      <rect width={1080} height={1920} fill="#050806" />
      <Cam z={lerp(1.0, 1.06, prog(t, 0, d))} fx={540} fy={985}>
        <clipPath id="ljLupa"><circle cx={540} cy={985} r={455} /></clipPath>
        <g clipPath="url(#ljLupa)">
          <g transform={`translate(540 985) scale(${lerp(1.2, 1, foco)}) translate(-540 -985)`} opacity={lerp(0.3, 1, foco)}>
            <rect x={60} y={500} width={960} height={980} fill="url(#ljColon)" />
            {Array.from({length: 6}, (_, i) => <path key={i} d={`M60 ${560 + i * 170} Q300 ${520 + i * 170 + Math.sin(t * 2 + i) * 20} 540 ${560 + i * 170} T1020 ${560 + i * 170}`} stroke="#9B4A86" strokeWidth={14} fill="none" opacity={0.45} />)}
            {Array.from({length: 10}, (_, i) => { const q = (t * 0.6 + rnd(i, 121)) % 1; return <circle key={i} cx={150 + rnd(i, 122) * 780} cy={1400 - q * 850} r={8 + rnd(i, 123) * 12} fill="none" stroke="#E9C8F0" strokeWidth={4} opacity={0.6 * (1 - q) * prog(t, tBac, tBac + 0.3)} />; })}
            {/* la trenza de fibra */}
            <path d={trenza(0)} stroke={K.linea} strokeWidth={46} fill="none" strokeLinecap="round" />
            <path d={trenza(0)} stroke={LJ.fibra} strokeWidth={34} fill="none" strokeLinecap="round" />
            <path d={trenza(Math.PI)} stroke={K.linea} strokeWidth={46} fill="none" strokeLinecap="round" />
            <path d={trenza(Math.PI)} stroke="#F2D9A8" strokeWidth={34} fill="none" strokeLinecap="round" />
            <path d={trenza(Math.PI)} stroke="#C99B55" strokeWidth={6} fill="none" strokeDasharray="14 12" />
            {/* migas */}
            {Array.from({length: 16}, (_, i) => { const q = ((t - tCom) * 1.4 + rnd(i, 131)) % 1; const lado = i % 2 ? x1 : x0; return t > tCom ? <rect key={i} x={lado + (i % 2 ? 1 : -1) * q * 90 + (rnd(i, 132) - 0.5) * 40} y={990 + (rnd(i, 133) - 0.5) * 80 + q * 120} width={12} height={8} rx={3} fill={LJ.fibra} opacity={1 - q} /> : null; })}
            {/* bacterias */}
            {BACT.map((b, i) => {
              const ts = tCom - 0.1 + (i % 7) * 0.07;
              const llega = easeOut(prog(t, ts, ts + 0.4));
              if (llega <= 0) return null;
              const xd = lerp(x0 + 40, x1 - 40, (i % 7) / 6) + (b.arriba > 0 ? 0 : 50), yd = 990 + b.arriba * 92;
              const ini: P = {x: b.x + b.lado * 300, y: 990 + b.arriba * 560};
              const p = lerpP(ini, {x: xd, y: yd}, llega);
              const m = Math.abs(Math.sin(t * 13 + i));
              return (
                <g key={i} transform={`translate(${p.x + Math.sin(t * 9 + i) * 4} ${p.y}) rotate(${Math.sin(t * 6 + i) * 8}) scale(1.35)`}>
                  <path d={`M0 -36 q${-10 + Math.sin(t * 12 + i) * 10} -20 0 -40 q${10 + Math.sin(t * 12 + i) * 10} -20 0 -40`} stroke={b.col} strokeWidth={6} fill="none" strokeLinecap="round" transform={`rotate(${b.arriba > 0 ? 180 : 0})`} />
                  {b.cap ? <rect x={-48} y={-34} width={96} height={68} rx={34} fill={b.col} stroke={K.linea} strokeWidth={7} /> : <circle r={38} fill={b.col} stroke={K.linea} strokeWidth={7} />}
                  <circle cx={-16} cy={-6} r={8} fill={K.linea} /><circle cx={16} cy={-6} r={8} fill={K.linea} />
                  <circle cx={-13} cy={-9} r={3} fill="#fff" /><circle cx={19} cy={-9} r={3} fill="#fff" />
                  <ellipse cx={0} cy={18} rx={14} ry={4 + m * 9} fill="#5B2A22" stroke={K.linea} strokeWidth={4} />
                  <path d="M-30 -20 Q-20 -30 -6 -28" stroke="#fff" strokeWidth={5} fill="none" strokeLinecap="round" opacity={0.5} />
                </g>
              );
            })}
          </g>
        </g>
        <circle cx={540} cy={985} r={470} fill="none" stroke="#1F2A25" strokeWidth={34} />
        <circle cx={540} cy={985} r={470} fill="none" stroke="#8E99A0" strokeWidth={8} strokeDasharray="4 26" strokeDashoffset={lerp(80, 0, foco)} />
        <circle cx={540} cy={985} r={452} fill="none" stroke="#fff" strokeWidth={4} opacity={0.2} />
      </Cam>
      <Chip x={540} y={480} texto="BACTERIAS" k={prog(t, tBac - 0.05, tBac + 0.2)} color={K.menta} s={1.3} />
      <Vineta />
    </>
  );
};

// ── e5 · El anillo de la fibra de hoy: las lentejas lo van llenando hasta pasar la mitad ──
const ANG = (f: number) => -Math.PI / 2 + f * Math.PI * 2;
const EscAnillo: React.FC<E> = ({t, d, c}) => {
  const tPla = c('plato'), tMit = c('mitad'), tFib = c('fibra'), tHoy = c('hoy');
  const F = t < tMit ? lerp(0, 0.5, ease(prog(t, 0.3, tMit))) : lerp(0.5, 0.624, easeOut(prog(t, tMit, tFib + 0.25)));
  const g = F * 25;
  const pasa = golpe(t, tMit, 0.45);
  const C: P = {x: 540, y: 905}, R = 290;
  const pt = (f: number, r: number): P => ({x: C.x + Math.cos(ANG(f)) * r, y: C.y + Math.sin(ANG(f)) * r});
  const arco = (f: number) => { const a = pt(0, R), b = pt(f, R); return `M${a.x} ${a.y} A${R} ${R} 0 ${f > 0.5 ? 1 : 0} 1 ${b.x} ${b.y}`; };
  const plato: P = {x: 250, y: 1400};
  const hoy = golpe(t, tHoy, 0.5);
  return (
    <>
      <LjDefs />
      <Cam z={lerp(1.12, 1, easeOut(prog(t, 0, 0.35))) * lerp(1, 1.04, prog(t, 0.35, d)) + pasa * 0.03} fx={540 + Math.sin(t * 80) * 8 * pasa} fy={960}>
        <Estudio t={t} />
        <circle cx={C.x} cy={C.y} r={R + 70} fill={K.linea} opacity={0.55} />
        <circle cx={C.x} cy={C.y} r={R} fill="none" stroke="#0B2A1E" strokeWidth={104} />
        <circle cx={C.x} cy={C.y} r={R} fill="none" stroke={K.menta} strokeWidth={4} strokeDasharray="10 14" opacity={0.35} />
        {F > 0.002 ? <path d={arco(F)} stroke="#6A3A14" strokeWidth={96} fill="none" /> : null}
        {Array.from({length: 72}, (_, k) => [R - 24, R + 24].map((rr, j) => {
          const f = (k + 0.5 + j * 0.5) / 72;
          if (f > F) return null;
          const p = pt(f, rr), s = back(clamp((F - f) * 30));
          return <Lenteja key={k * 2 + j} x={p.x} y={p.y} s={0.95 * s} r={k * 37 + j * 90} c={(k + j) % 3 ? LJ.lente : LJ.lenteLuz} />;
        }))}
        <circle cx={C.x} cy={C.y} r={R + 52} fill="none" stroke={K.linea} strokeWidth={8} />
        <circle cx={C.x} cy={C.y} r={R - 52} fill="none" stroke={K.linea} strokeWidth={8} />
        {/* marca de la mitad */}
        <line x1={C.x} y1={C.y + R - 70} x2={C.x} y2={C.y + R + 70} stroke={F >= 0.5 ? K.ambar : K.crema} strokeWidth={12 + pasa * 10} strokeLinecap="round" />
        <Txt x={C.x} y={C.y + R + 128} s={48} c={F >= 0.5 ? K.ambar : K.crema}>MITAD</Txt>
        {pasa > 0 ? <circle cx={C.x} cy={C.y + R} r={60 + (1 - pasa) * 240} fill="none" stroke={K.ambar} strokeWidth={10} opacity={pasa} /> : null}
        <line x1={C.x} y1={C.y - R - 60} x2={C.x} y2={C.y - R + 60} stroke={K.crema} strokeWidth={8} strokeLinecap="round" opacity={0.7} />
        {/* número que sube */}
        <g transform={`translate(${C.x} ${C.y}) scale(${1 + pasa * 0.12})`}>
          <Txt x={0} y={30} s={150} c={K.ambar}>{g.toFixed(1).replace('.', ',')}</Txt>
          <Txt x={0} y={92} s={44} c={K.crema} w={700}>g de fibra</Txt>
          <Txt x={0} y={150} s={40} c={K.menta} w={700} o={0.85}>de 25 g</Txt>
        </g>
        {/* el plato de donde salen */}
        <g transform={`translate(${plato.x} ${plato.y}) scale(${0.5 * back(prog(t, tPla - 0.2, tPla + 0.1))})`}>
          <PlatoArriba x={0} y={0} t={t} nivel={lerp(1, 0.45, F / 0.624)} />
        </g>
        {Array.from({length: 30}, (_, i) => {
          const tf = 0.3 + i * 0.055, q = prog(t, tf, tf + 0.38);
          if (q <= 0 || q >= 1) return null;
          const Fd = tf + 0.38 < tMit ? lerp(0, 0.5, ease(prog(tf + 0.38, 0.3, tMit))) : lerp(0.5, 0.624, easeOut(prog(tf + 0.38, tMit, tFib + 0.25)));
          const fin = pt(Math.max(0.01, Fd), R + (i % 2 ? 24 : -24)), p = lerpP(plato, fin, ease(q));
          return <Lenteja key={i} x={p.x} y={p.y - Math.sin(q * Math.PI) * 160} s={0.95} r={q * 500 + i * 30} />;
        })}
      </Cam>
      <g transform={`translate(540 505) scale(${1 + hoy * 0.15})`}>
        <Txt x={0} y={0} s={60} c={K.crema}>FIBRA DE <tspan fill={t > tHoy - 0.05 ? K.ambar : K.crema}>HOY</tspan></Txt>
      </g>
      <Fuente x={790} y={1475} texto="USDA · EFSA" k={prog(t, tMit, tMit + 0.25)} />
      <Vineta />
    </>
  );
};

// ── e6 · «No es comida de antes»: la foto antigua sale volando y debajo está el súper; la bolsa de lentejas brilla ──
const PROD = Array.from({length: 15}, (_, i) => ({fila: Math.floor(i / 5), col: i % 5, tipo: i % 3, color: ['#E9573F', '#F6BB42', '#4A89DC', '#D770AD', '#8CC152', '#FC6E51', '#5D9CEC'][i % 7]}));
const Producto: React.FC<{x: number; y: number; tipo: number; color: string}> = ({x, y, tipo, color}) => (
  <g transform={`translate(${x} ${y})`}>
    {tipo === 0 ? (
      <g><rect x={-62} y={-200} width={124} height={200} rx={10} fill={color} stroke={K.linea} strokeWidth={7} /><circle cx={0} cy={-110} r={34} fill="#fff" opacity={0.85} /><path d="M-40 -110 Q0 -150 40 -110" stroke={color} strokeWidth={8} fill="none" /><rect x={-50} y={-40} width={100} height={18} rx={9} fill="#fff" opacity={0.5} /></g>
    ) : tipo === 1 ? (
      <g><path d="M-34 0 L-34 -120 Q-34 -150 -12 -160 L-12 -200 L12 -200 L12 -160 Q34 -150 34 -120 L34 0 Z" fill={color} stroke={K.linea} strokeWidth={7} strokeLinejoin="round" /><rect x={-34} y={-100} width={68} height={50} fill="#fff" opacity={0.8} /><rect x={-16} y={-214} width={32} height={20} rx={5} fill={K.linea} /></g>
    ) : (
      <g><path d="M-58 0 L-66 -170 L-50 -186 L50 -186 L66 -170 L58 0 Z" fill={color} stroke={K.linea} strokeWidth={7} strokeLinejoin="round" /><path d="M-66 -170 L66 -170" stroke={K.linea} strokeWidth={5} strokeDasharray="8 6" /><ellipse cx={0} cy={-90} rx={36} ry={28} fill="#FFE08A" stroke={K.linea} strokeWidth={5} /></g>
    )}
  </g>
);
const EscSuper: React.FC<E> = ({t, d, c}) => {
  const tAnt = c('antes'), tEs = c('es', 1), tMas = c('más'), tCom = c('completo'), tSup = c('súper');
  const vuela = easeIn(prog(t, tEs - 0.05, tEs + 0.35));
  const tacha = ease(prog(t, tAnt + 0.05, tAnt + 0.4));
  const color = prog(t, tEs - 0.05, tEs + 0.3);
  const foco = ease(prog(t, tMas - 0.25, tMas + 0.05));
  const carro = easeOut(prog(t, tSup - 0.5, tSup - 0.1));
  const cae = ease(prog(t, tSup + 0.02, tSup + 0.3));
  const sube = back(prog(t, tMas - 0.2, tMas + 0.25));
  const bolsa: P = {x: 540, y: lerp(lerp(1300, 1080, sube), 1225, cae)};
  const sb = lerp(lerp(0.95, 1.45, clamp(sube)), 0.85, cae);
  const SH = [700, 1000, 1300];
  return (
    <>
      <LjDefs />
      <Cam z={lerp(1.1, 1, easeOut(prog(t, tEs, tEs + 0.5))) * lerp(1, 1.04, prog(t, tEs + 0.5, d))} fx={540} fy={960}>
        {/* el súper */}
        <rect x={-600} y={-600} width={2280} height={3120} fill="#123E2D" />
        <g transform="translate(0 200)">
        {Array.from({length: 15 * 14}, (_, i) => <circle key={i} cx={-60 + (i % 14) * 90} cy={-10 + Math.floor(i / 14) * 90} r={6} fill="#0A2419" />)}
        <rect x={60} y={430} width={960} height={70} rx={14} fill={K.camiseta} stroke={K.linea} strokeWidth={7} />
        <Txt x={540} y={482} s={44} c={K.crema}>PASILLO 4 · LEGUMBRES</Txt>
        {SH.map((y, i) => <g key={i}><rect x={-100} y={y} width={1280} height={30} fill="url(#ljMetal)" stroke={K.linea} strokeWidth={6} /><rect x={-100} y={y + 30} width={1280} height={34} fill="#F4EEDD" stroke={K.linea} strokeWidth={5} />{[0, 1, 2, 3, 4].map((j) => <rect key={j} x={60 + j * 210} y={y + 38} width={70} height={18} rx={4} fill={K.ambar} />)}</g>)}
        {PROD.map((p, i) => (p.fila === 2 && p.col === 2 ? null : <Producto key={i} x={120 + p.col * 210} y={SH[p.fila]} tipo={p.tipo} color={p.color} />))}
        {/* foco sobre la bolsa */}
        {foco > 0 ? <rect x={-600} y={-600} width={2280} height={3120} fill="#020806" opacity={0.6 * foco} /> : null}
        {foco > 0 ? <path d={`M470 380 L610 380 L${540 + 330} 1420 L${540 - 330} 1420 Z`} fill="url(#ljFoco)" opacity={foco * (0.85 + 0.1 * Math.sin(t * 8))} /> : null}
        {foco > 0 ? Array.from({length: 12}, (_, i) => { const a = (i / 12) * Math.PI * 2 + t * 0.8; return <line key={i} x1={bolsa.x + Math.cos(a) * 200} y1={bolsa.y - 160 + Math.sin(a) * 200} x2={bolsa.x + Math.cos(a) * 300} y2={bolsa.y - 160 + Math.sin(a) * 300} stroke={K.ambar} strokeWidth={10} strokeLinecap="round" opacity={0.5 * foco * (1 - cae)} />; }) : null}
        {/* carrito */}
        {carro > 0 ? (
          <g transform={`translate(${lerp(-400, 540, carro) + golpe(t, tSup + 0.3, 0.3) * 10} 1240)`}>
            <path d="M-230 -120 L230 -120 L190 90 L-190 90 Z" fill="#DCE3E7" opacity={0.35} stroke={K.linea} strokeWidth={9} strokeLinejoin="round" />
            {[-150, -75, 0, 75, 150].map((x, i) => <line key={i} x1={x} y1={-120} x2={x * 0.83} y2={90} stroke={K.linea} strokeWidth={5} />)}
            {[-60, 0, 50].map((y, i) => <line key={'h' + i} x1={-226 + i * 8} y1={y} x2={226 - i * 8} y2={y} stroke={K.linea} strokeWidth={5} />)}
            <path d="M-230 -120 L-290 -200 L-340 -200" stroke={K.linea} strokeWidth={14} fill="none" strokeLinecap="round" />
          </g>
        ) : null}
        <Bolsa x={bolsa.x} y={bolsa.y} s={sb} r={Math.sin(t * 5) * 2 * (1 - cae)} />
        {carro > 0 ? <path d="M-205 -40 L205 -40 L190 90 L-190 90 Z" transform={`translate(${lerp(-400, 540, carro)} 1240)`} fill="#DCE3E7" opacity={0.25} stroke={K.linea} strokeWidth={7} /> : null}
        {/* medallas */}
        {[{x: 215, tt: tMas, txt: 'PROTEÍNA', col: LJ.ladrillo}, {x: 865, tt: tCom, txt: 'FIBRA', col: K.menta}].map((m, i) => {
          const k = prog(t, m.tt - 0.05, m.tt + 0.25);
          if (k <= 0) return null;
          return (
            <g key={i} transform={`translate(${m.x} 900) scale(${back(k)}) rotate(${Math.sin(t * 4 + i) * 5})`}>
              <path d="M-40 -150 L-10 -60 L10 -60 L40 -150" fill="none" stroke={m.col} strokeWidth={26} />
              <circle cy={-20} r={74} fill={K.ambar} stroke={K.linea} strokeWidth={9} />
              <circle cy={-20} r={52} fill="none" stroke="#FFE7A0" strokeWidth={7} />
              <path d="M0 -58 L11 -32 L40 -30 L18 -12 L25 16 L0 0 L-25 16 L-18 -12 L-40 -30 L-11 -32 Z" fill="#FFF3C4" stroke={K.linea} strokeWidth={5} strokeLinejoin="round" />
              <Chip x={0} y={100} texto={m.txt} k={1} color={m.col} tinta={i === 0 ? '#fff' : K.linea} s={1.2} />
            </g>
          );
        })}
        </g>
      </Cam>
      {/* la foto de antes (sepia), que sale volando */}
      {vuela < 1 ? (
        <>
          <rect width={1080} height={1920} fill="#0A0704" opacity={0.85 * (1 - color)} />
          <g transform={`translate(${540 - vuela * 900} ${960 - vuela * 500}) rotate(${-4 - vuela * 50}) scale(${lerp(1, 1.04, prog(t, 0, tEs)) * (1 - vuela * 0.3)})`}>
            <rect x={-390} y={-470} width={780} height={940} rx={10} fill="#F1E4C6" stroke={K.linea} strokeWidth={9} />
            <rect x={-350} y={-430} width={700} height={690} fill="url(#ljSepia)" stroke="#6B4A2A" strokeWidth={5} />
            <rect x={-350} y={110} width={700} height={150} fill="#8E6A3E" />
            <rect x={-350} y={96} width={700} height={18} fill="#6B4A2A" />
            <path d="M-260 100 Q-290 -40 -230 -110 L-110 -110 Q-50 -40 -80 100 Z" fill="#B8935E" stroke="#5C3F22" strokeWidth={7} />
            <path d="M-250 -60 L-90 -60 M-258 0 L-84 0 M-256 50 L-86 50" stroke="#8E6A3E" strokeWidth={6} />
            <ellipse cx={-170} cy={-110} rx={62} ry={18} fill="#6B4A2A" />
            {Array.from({length: 9}, (_, i) => <ellipse key={i} cx={-210 + (i % 5) * 20} cy={-116 + Math.floor(i / 5) * 10} rx={9} ry={6} fill="#4E331A" />)}
            <path d="M60 100 Q40 0 90 -50 L210 -50 Q260 0 240 100 Z" fill="#9A6E42" stroke="#5C3F22" strokeWidth={7} />
            <rect x={70} y={-70} width={160} height={24} rx={8} fill="#7A5434" stroke="#5C3F22" strokeWidth={5} />
            <circle cx={180} cy={-280} r={70} fill="#EAD3A6" stroke="#5C3F22" strokeWidth={7} />
            <path d="M180 -280 L180 -320 M180 -280 L210 -268" stroke="#5C3F22" strokeWidth={7} strokeLinecap="round" />
            {Array.from({length: 7}, (_, i) => <line key={i} x1={-340 + rnd(i, 141) * 680} y1={-420} x2={-330 + rnd(i, 142) * 660} y2={250} stroke="#fff" strokeWidth={2} opacity={0.25} />)}
            <Txt x={0} y={365} s={58} c="#5C3F22">COMIDA DE ANTES</Txt>
            {tacha > 0 ? <path d="M-290 345 L290 335" stroke={K.coral} strokeWidth={16} strokeLinecap="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - tacha} /> : null}
          </g>
        </>
      ) : null}
      <Vineta />
    </>
  );
};

// ── e7 · Mándaselo: la miniatura sale del móvil de Calu y aterriza junto al plato de quien arruga la nariz ──
const Primo: React.FC<{asco: number; feliz: number; mira: P; t: number}> = ({asco, feliz, mira, t}) => {
  const ojoAsco = asco > 0.4;
  return (
    <g>
      <path d="M-300 520 C-290 330 -200 250 -70 236 L70 236 C200 250 290 330 300 520 Z" fill={K.ambar} stroke={K.linea} strokeWidth={10} strokeLinejoin="round" />
      <path d="M-120 240 Q0 330 120 240" fill="#D9961F" stroke={K.linea} strokeWidth={8} />
      <path d="M-40 290 L-48 400 M40 290 L48 400" stroke={K.crema} strokeWidth={8} strokeLinecap="round" />
      <rect x={-44} y={150} width={88} height={100} rx={20} fill="#B97A50" stroke={K.linea} strokeWidth={8} />
      <g transform={`rotate(${-9 * asco + 4 * feliz})`}>
        {Array.from({length: 11}, (_, i) => { const a = Math.PI * (1.05 + (i / 10) * 0.9); return <circle key={i} cx={Math.cos(a) * 140} cy={-20 + Math.sin(a) * 150} r={52} fill="#2A1C14" stroke={K.linea} strokeWidth={8} />; })}
        <ellipse cx={-140} cy={10} rx={24} ry={36} fill="#B97A50" stroke={K.linea} strokeWidth={8} />
        <ellipse cx={140} cy={10} rx={24} ry={36} fill="#B97A50" stroke={K.linea} strokeWidth={8} />
        <ellipse rx={138} ry={152} fill="#D29467" stroke={K.linea} strokeWidth={10} />
        {[-70, 0, 70].map((x, i) => <circle key={i} cx={x} cy={-138 + Math.abs(x) * 0.25} r={44} fill="#2A1C14" />)}
        <rect x={-92} y={-62 + asco * 16 - feliz * 14} width={60} height={14} rx={7} fill="#2A1C14" transform={`rotate(${asco * 18 - feliz * 6} -62 -55)`} />
        <rect x={32} y={-62 + asco * 16 - feliz * 14} width={60} height={14} rx={7} fill="#2A1C14" transform={`rotate(${-asco * 18 + feliz * 6} 62 -55)`} />
        {ojoAsco ? (
          <g><path d="M-82 -20 L-48 -8 L-82 4" stroke={K.linea} strokeWidth={9} fill="none" strokeLinecap="round" strokeLinejoin="round" /><path d="M82 -20 L48 -8 L82 4" stroke={K.linea} strokeWidth={9} fill="none" strokeLinecap="round" strokeLinejoin="round" /></g>
        ) : (
          <g>
            <ellipse cx={-60} cy={-10} rx={22} ry={feliz > 0.5 ? 30 : 26} fill="#fff" stroke={K.linea} strokeWidth={6} />
            <ellipse cx={60} cy={-10} rx={22} ry={feliz > 0.5 ? 30 : 26} fill="#fff" stroke={K.linea} strokeWidth={6} />
            <circle cx={-60 + mira.x * 8} cy={-8 + mira.y * 10} r={11} fill={K.linea} /><circle cx={60 + mira.x * 8} cy={-8 + mira.y * 10} r={11} fill={K.linea} />
          </g>
        )}
        <path d="M-10 0 Q-34 52 -6 60 Q20 62 22 40" fill="#C27F53" stroke={K.linea} strokeWidth={7} strokeLinejoin="round" />
        {asco > 0.2 ? [0, 1, 2].map((i) => <path key={i} d={`M${-14 + i * 4} ${-4 + i * 12} q12 -6 24 0`} stroke={K.linea} strokeWidth={5} fill="none" strokeLinecap="round" opacity={clamp((asco - 0.2) * 3)} />) : null}
        <circle cx={-90} cy={50} r={20} fill="#E9735A" opacity={0.35} /><circle cx={90} cy={50} r={20} fill="#E9735A" opacity={0.35} />
        {feliz > 0.5 ? <path d="M-48 84 Q0 140 48 84 Z" fill="#5B2A22" stroke={K.linea} strokeWidth={7} strokeLinejoin="round" /> : asco > 0.3 ? <path d={`M-46 96 q11.5 ${-12 + Math.sin(t * 20) * 3} 23 0 q11.5 12 23 0 q11.5 -12 23 0 q11.5 12 23 0`} stroke={K.linea} strokeWidth={8} fill="none" strokeLinecap="round" /> : <path d="M-30 96 L30 96" stroke={K.linea} strokeWidth={8} strokeLinecap="round" />}
      </g>
    </g>
  );
};
const Miniatura: React.FC<{s: number; r?: number}> = ({s, r = 0}) => (
  <g transform={`rotate(${r}) scale(${s})`}>
    <rect x={-90} y={-150} width={180} height={300} rx={24} fill="#164A34" stroke={K.linea} strokeWidth={8} />
    <ellipse cx={0} cy={70} rx={70} ry={22} fill={K.crema} stroke={K.linea} strokeWidth={5} />
    <ellipse cx={0} cy={72} rx={54} ry={14} fill="#7A4019" />
    <path d="M-70 -100 Q-30 -60 -10 -20" stroke="#DCE3E7" strokeWidth={10} fill="none" strokeLinecap="round" />
    <path d="M-30 -30 A30 26 0 0 0 30 -30 Z" fill="#B7C1C7" stroke={K.linea} strokeWidth={5} transform="rotate(40 0 -30)" />
    {[0, 1, 2].map((i) => <ellipse key={i} cx={6 + i * 4} cy={10 + i * 18} rx={7} ry={5} fill={LJ.lente} />)}
    <circle cx={0} cy={-10} r={34} fill="#fff" opacity={0.85} />
    <path d="M-10 -26 L18 -10 L-10 6 Z" fill={K.camisetaOsc} />
  </g>
);
const EscEnvia: React.FC<E> = ({t, d, c}) => {
  const tMan = c('Mándaselo'), tArr = c('arruga'), tLen = c('lentejas');
  const asco = ease(prog(t, 0.0, tArr)) * (1 - ease(prog(t, tLen - 0.35, tLen + 0.05)));
  const feliz = ease(prog(t, tLen - 0.1, tLen + 0.2));
  const vuelo = ease(prog(t, tMan, tMan + 0.95));
  const llega = golpe(t, tMan + 0.95, 0.4);
  const ini: P = {x: 200, y: 1320}, fin: P = {x: 800, y: 1290};
  const pm = {x: lerp(ini.x, fin.x, vuelo), y: lerp(ini.y, fin.y, vuelo) - Math.sin(vuelo * Math.PI) * 640};
  const mira: P = t < tMan + 0.9 ? {x: 0, y: 0.8} : feliz > 0.5 ? {x: 0, y: 0.2} : {x: 1, y: 0.8};
  const cuchara = ease(prog(t, tLen + 0.15, d));
  return (
    <>
      <LjDefs />
      <Cam z={lerp(1.12, 1, easeOut(prog(t, 0, 0.3))) * lerp(1, 1.05, prog(t, 0.3, d))} fx={540} fy={960}>
        <rect x={-600} y={-600} width={2280} height={3120} fill="url(#ljPared)" />
        <circle cx={540} cy={420} r={600} fill="url(#ljLuz)" opacity={0.7} />
        <path d="M540 300 L540 380" stroke={K.linea} strokeWidth={8} />
        <path d="M440 470 Q540 360 640 470 Z" fill={K.ambar} stroke={K.linea} strokeWidth={8} />
        <rect x={110} y={500} width={190} height={230} rx={10} fill="#E9DFC8" stroke={K.linea} strokeWidth={8} />
        <path d="M130 700 L190 600 L230 650 L260 610 L285 700 Z" fill="#7CC36A" stroke={K.linea} strokeWidth={5} />
        <g transform="translate(540 790)"><Primo asco={asco} feliz={feliz} mira={mira} t={t} /></g>
        {/* mesa */}
        <rect x={-600} y={1230} width={2280} height={1000} fill="url(#ljMadera)" />
        <rect x={-600} y={1226} width={2280} height={14} fill={K.linea} opacity={0.6} />
        <PlatoHondo x={540} y={1280} s={0.66} t={t} sem="e" />
        <Vapor t={t} x={540} y={1250} ancho={200} n={3} alto={200} o={0.25} />
        {/* mano del primo con la cuchara */}
        {cuchara > 0 ? (
          <g transform={`translate(${lerp(760, 620, cuchara)} ${lerp(1500, 1250, cuchara)}) rotate(-30)`}>
            <rect x={-12} y={-150} width={24} height={170} rx={12} fill="#DCE3E7" stroke={K.linea} strokeWidth={6} />
            <ellipse cx={0} cy={-160} rx={34} ry={44} fill="#DCE3E7" stroke={K.linea} strokeWidth={6} />
            <ellipse cx={0} cy={-166} rx={22} ry={28} fill="#7A4019" />
            <circle cx={0} cy={20} r={42} fill="#D29467" stroke={K.linea} strokeWidth={8} />
          </g>
        ) : null}
        {/* el móvil del primo en la mesa */}
        <g transform="translate(800 1300) rotate(-12)">
          <rect x={-70} y={-118} width={140} height={236} rx={22} fill={K.linea} />
          <rect x={-60} y={-108} width={120} height={216} rx={16} fill={vuelo >= 1 ? '#164A34' : '#1F2A25'} />
          {vuelo >= 1 ? <Miniatura s={0.62} /> : null}
          {llega > 0 ? <rect x={-70} y={-118} width={140} height={236} rx={22} fill="none" stroke={K.ambar} strokeWidth={8 + llega * 12} opacity={llega} /> : null}
        </g>
        {/* la mano de Calu con su móvil */}
        <g transform={`translate(180 ${lerp(1700, 1380, easeOut(prog(t, 0, 0.35)))}) rotate(14)`}>
          <rect x={-90} y={150} width={180} height={320} rx={30} fill={K.camiseta} stroke={K.linea} strokeWidth={8} />
          <ellipse cx={0} cy={110} rx={120} ry={95} fill={K.piel} stroke={K.linea} strokeWidth={8} />
          <rect x={-95} y={-170} width={190} height={330} rx={30} fill={K.linea} />
          <rect x={-82} y={-156} width={164} height={300} rx={22} fill={K.crema} />
          {vuelo <= 0 ? <Miniatura s={0.85} /> : <g><Txt x={0} y={-40} s={36} c={K.camisetaOsc}>Enviado</Txt><path d="M-30 10 L-6 34 L34 -12" stroke={K.camiseta} strokeWidth={12} fill="none" strokeLinecap="round" strokeLinejoin="round" /></g>}
          <path d="M-100 120 C-140 90 -140 20 -112 -10 C-96 -26 -80 -10 -86 14 L-92 100 Z" fill={K.piel} stroke={K.linea} strokeWidth={8} strokeLinejoin="round" />
          {[-40, 10, 60].map((y, i) => <rect key={i} x={78} y={y} width={44} height={40} rx={20} fill={K.piel} stroke={K.linea} strokeWidth={7} />)}
        </g>
        {/* la miniatura en vuelo */}
        {vuelo > 0 && vuelo < 1 ? (
          <g>
            {Array.from({length: 7}, (_, i) => { const v = Math.max(0, vuelo - i * 0.04); return <circle key={i} cx={lerp(ini.x, fin.x, v)} cy={lerp(ini.y, fin.y, v) - Math.sin(v * Math.PI) * 640} r={14 - i * 1.6} fill={K.ambar} opacity={0.7 - i * 0.09} />; })}
            <g transform={`translate(${pm.x} ${pm.y})`}><Miniatura s={lerp(0.85, 0.6, vuelo)} r={Math.sin(vuelo * Math.PI) * 24} /></g>
          </g>
        ) : null}
      </Cam>
      <Chip x={540} y={480} texto="ARRUGA LA NARIZ" k={prog(t, tArr - 0.1, tArr + 0.15)} color={K.coral} tinta="#fff" s={1.3} />
      <Vineta />
    </>
  );
};

// ── e8 · La regla: Calu llena una taza de lentejas ya cocidas, la vuelca en el plato y caen las verduras ──
const Taza: React.FC<{r: number; llena: number; t: number}> = ({r, llena, t}) => (
  <g transform={`rotate(${r})`}>
    <rect x={-8} y={-22} width={70} height={26} rx={12} fill="url(#ljMetal)" stroke={K.linea} strokeWidth={6} />
    <g transform="translate(110 -30)">
      <path d="M-58 -70 L58 -70 L48 40 Q0 56 -48 40 Z" fill="url(#ljMetal)" stroke={K.linea} strokeWidth={7} strokeLinejoin="round" />
      <path d="M-40 -30 L-24 -30 M-42 0 L-26 0" stroke={K.linea} strokeWidth={5} />
      {llena > 0 ? <g><ellipse cx={0} cy={-70} rx={56} ry={16} fill="#7A4019" stroke={K.linea} strokeWidth={5} />{[-30, -8, 14, 34].map((x, i) => <ellipse key={i} cx={x} cy={-74 + (i % 2) * 6} rx={9} ry={6} fill={LJ.lenteLuz} />)}</g> : <ellipse cx={0} cy={-70} rx={56} ry={16} fill="#6F7A81" stroke={K.linea} strokeWidth={5} />}
      <path d="M-44 -56 L-36 30" stroke="#fff" strokeWidth={8} opacity={0.5} strokeLinecap="round" />
    </g>
    {llena > 0 ? <Vapor t={t} x={110} y={-110} ancho={80} n={2} alto={140} o={0.35} /> : null}
  </g>
);
const EscTaza: React.FC<E> = ({t, d, c, f}) => {
  const tTaz = c('taza'), tCoc = c('cocida'), tPer = c('persona'), tVer = c('verduras');
  const O: P = {x: 330, y: 1650}, S = 1.05;
  const aW = (p: P): P => ({x: (p.x - O.x) / S, y: (p.y - O.y) / S});
  const olla = aW({x: 720, y: 1110}), alto = aW({x: 640, y: 980}), sobre = aW({x: 520, y: 1070});
  let mano = lerpP(aW({x: 560, y: 1200}), olla, ease(prog(t, 0.05, 0.4)));
  mano = {x: mano.x, y: mano.y + 30 * Math.sin(prog(t, 0.35, 0.6) * Math.PI)};
  if (t > 0.6) mano = lerpP(olla, alto, ease(prog(t, 0.6, tTaz)));
  if (t > tCoc + 0.15) mano = lerpP(alto, sobre, ease(prog(t, tCoc + 0.15, tPer - 0.1)));
  const gira = -ease(prog(t, tPer - 0.15, tPer + 0.25)) * 125;
  const llena = t > 0.45 && t < tPer + 0.15 ? 1 : 0;
  const HW: P = {x: O.x + mano.x * S, y: O.y + mano.y * S};
  const nivel = lerp(0.15, 1, ease(prog(t, tPer, tPer + 0.5)));
  const VER = [{x: 470, k: 'z'}, {x: 520, k: 'h'}, {x: 570, k: 't'}, {x: 610, k: 'z'}, {x: 500, k: 'c'}, {x: 590, k: 'h'}];
  return (
    <>
      <LjDefs />
      <Cam z={lerp(1.28, 1.14, easeOut(prog(t, 0, 0.3))) * lerp(1, 1.05, prog(t, 0.3, d))} fx={560} fy={1070}>
        <Estudio t={t} />
        <rect x={-600} y={420} width={2280} height={180} fill="#0A2419" opacity={0.4} />
        {/* olla al fondo a la derecha */}
        <g transform="translate(790 1160)">
          <path d="M-150 0 L-140 150 Q0 180 140 150 L150 0 Z" fill="url(#ljOlla)" stroke={K.linea} strokeWidth={8} strokeLinejoin="round" />
          <rect x={-190} y={20} width={44} height={22} rx={10} fill="#3E4A50" stroke={K.linea} strokeWidth={6} /><rect x={146} y={20} width={44} height={22} rx={10} fill="#3E4A50" stroke={K.linea} strokeWidth={6} />
          <ellipse rx={150} ry={36} fill="#7A4019" stroke={K.linea} strokeWidth={8} />
          {Array.from({length: 12}, (_, i) => <ellipse key={i} cx={(rnd(i, 151) - 0.5) * 240} cy={(rnd(i, 152) - 0.5) * 40} rx={10} ry={7} fill={LJ.lenteLuz} />)}
          <Vapor t={t} x={0} y={-10} ancho={220} n={4} alto={260} o={0.3} />
        </g>
        <g transform={`translate(${O.x} ${O.y}) scale(${S})`}>
          <CaluCuerpo frame={f} manoD={mano} manoI={{x: -150, y: -440}} mira={{x: 0.9, y: 0.6}} cabeza={6} boca={t > tVer ? 'feliz' : 'sonrisa'} cejas={0.3} enManoD={<Taza r={gira} llena={llena} t={t} />} />
        </g>
        {/* encimera */}
        <rect x={-600} y={1250} width={2280} height={60} fill="url(#ljMadera)" stroke={K.linea} strokeWidth={7} />
        <rect x={-600} y={1310} width={2280} height={800} fill="#123A2B" />
        {[150, 540, 930].map((x, i) => <g key={i}><rect x={x - 170} y={1350} width={340} height={400} rx={14} fill="#18493A" stroke={K.linea} strokeWidth={6} /><rect x={x - 50} y={1380} width={100} height={16} rx={8} fill={K.crema} /></g>)}
        <PlatoHondo x={540} y={1250} s={0.7} t={t} sem="t" nivel={nivel} />
        {/* lentejas que caen de la taza */}
        {Array.from({length: 18}, (_, i) => {
          const ts = tPer - 0.02 + i * 0.022, a = t - ts;
          if (a < 0 || a > 0.4) return null;
          const lab: P = {x: HW.x + 70, y: HW.y - 40};
          return <Lenteja key={i} x={lab.x - 60 + (rnd(i, 161) - 0.5) * 50 - a * 60} y={lab.y + a * 200 + 1600 * a * a} s={0.75} r={a * 600 + i * 20} />;
        })}
        {/* verduras que caen */}
        {VER.map((v, i) => {
          const ts = tVer - 0.2 + i * 0.07, q = prog(t, ts, ts + 0.3);
          if (q <= 0) return null;
          const y = q < 1 ? lerp(560, 1250, q * q) : 1250 - Math.abs(Math.sin((t - ts - 0.3) * 12)) * 30 * Math.max(0, 1 - (t - ts - 0.3) * 3);
          return v.k === 'z' ? <Zana key={i} x={v.x} y={y} s={1.1} /> : v.k === 'h' ? <Hoja key={i} x={v.x} y={y} s={1.6} r={i * 40} /> : v.k === 't' ? <rect key={i} x={v.x - 18} y={y - 18} width={36} height={36} rx={8} fill={K.coral} stroke={K.linea} strokeWidth={5} /> : <path key={i} d="M-24 0 A24 24 0 0 1 24 0" transform={`translate(${v.x} ${y})`} stroke="#F4EEDD" strokeWidth={10} fill="none" />;
        })}
      </Cam>
      <Chip x={800} y={490} texto="POR PERSONA" k={prog(t, tPer - 0.05, tPer + 0.2)} color={K.menta} s={1.3} />
      <Chip x={830} y={590} texto="1 TAZA" k={prog(t, tTaz - 0.05, tTaz + 0.2)} color={K.ambar} s={1.4} />
      <Chip x={830} y={690} texto="YA COCIDA" k={prog(t, tCoc - 0.05, tCoc + 0.2)} color={K.crema} s={1.2} />
      <Chip x={540} y={1440} texto="+ VERDURAS" k={prog(t, tVer - 0.05, tVer + 0.2)} color={K.coral} tinta="#fff" s={1.3} />
      <Vineta />
    </>
  );
};

// ── e9 · El problema: la olla grande, la bolsa en la mano y cuatro platos distintos con su «?» ──
const FAM = [{x: 480, s: 1.0, pelo: '#33231A', piel: '#E8A97C'}, {x: 640, s: 0.95, pelo: '#8A4A22', piel: '#D29467'}, {x: 800, s: 0.8, pelo: '#1C1C1C', piel: '#C98557'}, {x: 950, s: 0.65, pelo: '#E0A040', piel: '#F0BC92'}];
const EscOlla: React.FC<E> = ({t, d, c, f}) => {
  const tOll = c('olla'), tCua = c('cuánto'), tEch = c('echar'), tCas = c('casa'), tCuatro = c('cuatro');
  const tapa = ease(prog(t, tOll - 0.1, tOll + 0.3));
  const chorro = (t > tEch && t < tEch + 0.28) || (t > tEch + 0.5 && t < tEch + 0.62) ? 1 : 0;
  const incl = 55 + 50 * ease(prog(t, tEch - 0.15, tEch)) * (1 - ease(prog(t, tEch + 0.28, tEch + 0.4))) + 50 * (t > tEch + 0.45 && t < tEch + 0.66 ? 1 : 0);
  const mano: P = {x: 220, y: -720};
  const boca: P = {x: 584, y: 1030};
  return (
    <>
      <LjDefs />
      <Cam z={lerp(1.12, 1, easeOut(prog(t, 0, 0.3))) * lerp(1, 1.05, prog(t, 0.3, d))} fx={540} fy={960}>
        <Cocina t={t} />
        <rect x={-600} y={-600} width={2280} height={3120} fill="#03100A" opacity={0.55} />
        <rect x={380} y={420} width={700} height={400} rx={30} fill="#0B2A1E" opacity={0.85} />
        <rect x={380} y={796} width={720} height={30} rx={10} fill="url(#ljMadera)" stroke={K.linea} strokeWidth={6} />
        {/* la familia y sus platos */}
        {FAM.map((m, i) => {
          const k = back(prog(t, tCas - 0.1 + i * 0.1, tCas + 0.15 + i * 0.1));
          const kp = back(prog(t, 0.1 + i * 0.08, 0.4 + i * 0.08));
          const q = golpe(t, tCuatro + i * 0.06, 0.4);
          return (
            <g key={i} transform={`translate(${m.x} ${560 + (1 - m.s) * 120}) scale(${m.s * 1.1})`}>
              <g transform={`scale(${k})`} opacity={k > 0 ? 1 : 0}>
              <path d="M-70 120 Q-70 40 0 40 Q70 40 70 120 Z" fill={[K.camiseta, K.coral, LJ.manga, K.ambar][i]} stroke={K.linea} strokeWidth={7} />
              <circle cx={0} cy={-6} r={50} fill={m.piel} stroke={K.linea} strokeWidth={7} />
              <path d="M-52 -10 Q-56 -64 0 -62 Q56 -64 52 -10 Q40 -40 0 -40 Q-40 -40 -52 -10 Z" fill={m.pelo} stroke={K.linea} strokeWidth={6} />
              <circle cx={-17} cy={0} r={6} fill={K.linea} /><circle cx={17} cy={0} r={6} fill={K.linea} />
              <path d="M-12 22 Q0 16 12 22" stroke={K.linea} strokeWidth={5} fill="none" strokeLinecap="round" />
              </g>
              <g transform={`translate(0 ${(776 - (560 + (1 - m.s) * 120)) / (m.s * 1.1)}) scale(${kp / (m.s * 1.1)}) scale(${0.8 + m.s * 0.3})`}>
                <ellipse rx={78} ry={30} fill={K.crema} stroke={K.linea} strokeWidth={6} />
                <ellipse rx={52} ry={18} fill="#E3D6BA" />
                {t > tCua - 0.05 ? <g transform={`translate(0 ${-4 - q * 30}) scale(${back(prog(t, tCua - 0.05 + i * 0.08, tCua + 0.2 + i * 0.08)) * (1 + q * 0.4)})`}><Txt x={0} y={28} s={92} c={K.ambar}>?</Txt></g> : null}
              </g>
            </g>
          );
        })}
        <g transform="translate(250 1690)">
          <CaluCuerpo frame={f} manoD={mano} manoI={t > tCuatro ? {x: -230, y: -640 + Math.sin(t * 8) * 10} : {x: -160, y: -420}} mira={t > tCas ? {x: 1, y: -0.8} : {x: 0.8, y: 0.6}} cejas={-0.8} boca={t > tCuatro ? 'o' : 'seria'} cabeza={t > tCuatro ? -8 : 4} enManoD={<Bolsa x={0} y={30} s={0.42} r={incl} />} />
        </g>
        {/* lentejas que caen a la olla, a tirones */}
        {chorro ? Array.from({length: 8}, (_, i) => { const q = (t * 3 + i / 8) % 1; return <Lenteja key={i} x={boca.x + (rnd(i, 171) - 0.5) * 30} y={boca.y + q * 100} s={0.7} r={q * 300 + i * 40} />; }) : null}
        {/* fuego y olla */}
        {Array.from({length: 7}, (_, i) => <path key={i} d={`M${410 + i * 45} 1480 q-14 ${-30 - Math.sin(t * 20 + i) * 10} 0 ${-56 - Math.sin(t * 17 + i) * 12} q14 ${26} 0 56 Z`} fill="#5DADEC" opacity={0.85} />)}
        <g transform="translate(560 1120)">
          <path d="M-300 0 L-280 330 Q0 380 280 330 L300 0 Z" fill="url(#ljOlla)" stroke={K.linea} strokeWidth={10} strokeLinejoin="round" />
          <rect x={-360} y={50} width={70} height={36} rx={16} fill="#3E4A50" stroke={K.linea} strokeWidth={7} /><rect x={290} y={50} width={70} height={36} rx={16} fill="#3E4A50" stroke={K.linea} strokeWidth={7} />
          <ellipse rx={300} ry={64} fill="#2F5C6E" stroke={K.linea} strokeWidth={10} />
          <ellipse rx={270} ry={52} fill="#5E8FA3" />
          {Array.from({length: 12}, (_, i) => { const q = (t * 1.6 + rnd(i, 181)) % 1; return <circle key={i} cx={(rnd(i, 182) - 0.5) * 460} cy={(rnd(i, 183) - 0.5) * 60} r={6 + q * 14} fill="none" stroke="#CFEAF3" strokeWidth={4} opacity={1 - q} />; })}
          {t > tEch ? Array.from({length: 7}, (_, i) => <ellipse key={i} cx={-20 + (rnd(i, 184) - 0.5) * 120} cy={(rnd(i, 185) - 0.5) * 40} rx={10} ry={7} fill={LJ.lente} opacity={0.9} />) : null}
          <path d="M-250 60 L-240 300" stroke="#fff" strokeWidth={14} opacity={0.35} strokeLinecap="round" />
          <Vapor t={t} x={0} y={-30} ancho={460} n={5} alto={340} o={0.25 + 0.3 * tapa} />
          {/* tapa que salta */}
          <g transform={`translate(${tapa * 160} ${-20 - tapa * 200}) rotate(${tapa * 25})`} opacity={1 - prog(tapa, 0.45, 1)}>
            <ellipse rx={300} ry={58} fill="#8E99A0" stroke={K.linea} strokeWidth={9} />
            <ellipse cx={0} cy={-10} rx={250} ry={40} fill="#B7C1C7" />
            <rect x={-40} y={-64} width={80} height={36} rx={14} fill={K.linea} />
          </g>
        </g>
      </Cam>
      <Chip x={700} y={890} texto="¿CUÁNTAS TAZAS?" k={prog(t, tCua - 0.05, tCua + 0.2)} color={K.ambar} s={1.25} />
      <Vineta />
    </>
  );
};

// ── e10 · Caluru: la receta de lentejas con el grupo familiar; cada persona, su cantidad ──
const EscApp: React.FC<E> = ({t, d, c}) => {
  const tCal = c('Caluru'), tRec = c('receta'), tCan = c('cantidades'), tPer = c('persona');
  const sube = easeOut(prog(t, 0, 0.4));
  const NOMBRES = ['Tú', 'Ana', 'Leo', 'Mía'];
  const MED = [1, 0.9, 0.7, 0.5];
  return (
    <>
      <LjDefs />
      <Cam z={lerp(1, 1.03, prog(t, 0.4, d))} fx={540} fy={1000}>
        <Estudio t={t} />
        {Array.from({length: 10}, (_, i) => { const q = (t * 0.4 + rnd(i, 191)) % 1; return <Lenteja key={i} x={80 + rnd(i, 192) * 920} y={1700 - q * 1400} s={1.1} r={t * 80 + i * 40} o={0.35 * Math.sin(q * Math.PI)} />; })}
        <g transform={`translate(0 ${lerp(1200, 0, sube)}) rotate(${(1 - clamp(sube)) * 8} 540 980)`}>
          <rect x={168} y={408} width={744} height={1150} rx={86} fill={K.linea} />
          <rect x={192} y={432} width={696} height={1102} rx={64} fill="#F7F3E8" />
          <rect x={192} y={432} width={696} height={200} rx={64} fill={K.camiseta} /><rect x={192} y={560} width={696} height={72} fill={K.camiseta} />
          <rect x={460} y={446} width={160} height={30} rx={15} fill={K.linea} />
          <Brote x={256} y={540} s={1} c={K.crema} />
          <g opacity={prog(t, 0.2, 0.45)}>
            <Txt x={310} y={548} s={58} c="#fff" a="start">Lentejas</Txt>
            <Txt x={312} y={600} s={34} c={K.crema} a="start" w={600}>con verduras</Txt>
          </g>
          <g transform={`translate(790 540) scale(${0.36 * back(prog(t, tRec - 0.1, tRec + 0.2))})`}><PlatoArriba x={0} y={0} t={t} /></g>
          {/* grupo familiar */}
          <g transform={`translate(540 690) scale(${back(prog(t, tCal - 0.05, tCal + 0.25))})`}>
            <rect x={-250} y={-40} width={500} height={80} rx={40} fill={K.ambar} stroke={K.linea} strokeWidth={6} />
            {[0, 1, 2, 3].map((i) => <g key={i} transform={`translate(${-200 + i * 30} 0)`}><circle cy={-6} r={16} fill={['#E8A97C', '#D29467', '#C98557', '#F0BC92'][i]} stroke={K.linea} strokeWidth={4} /><path d="M-20 26 Q0 2 20 26" fill={K.camisetaOsc} stroke={K.linea} strokeWidth={4} /></g>)}
            <Txt x={50} y={15} s={42} c={K.linea}>Grupo familiar</Txt>
          </g>
          {/* una fila por persona */}
          {NOMBRES.map((n, i) => {
            const entra = easeOut(prog(t, tRec - 0.2 + i * 0.1, tRec + 0.1 + i * 0.1));
            if (entra <= 0) return null;
            const llena = ease(prog(t, tCan - 0.05 + i * 0.16, tCan + 0.3 + i * 0.16)) * MED[i];
            const ok = prog(t, tPer + i * 0.07, tPer + 0.2 + i * 0.07);
            const y0 = 770 + i * 178;
            return (
              <g key={i} transform={`translate(${(1 - entra) * 700} ${y0})`}>
                <rect x={218} y={0} width={644} height={158} rx={34} fill="#fff" stroke={K.linea} strokeWidth={6} />
                <g transform={`translate(292 79) scale(${FAM[i].s * 0.9 + 0.1})`}>
                  <circle r={44} fill={FAM[i].piel} stroke={K.linea} strokeWidth={6} />
                  <path d="M-46 -6 Q-50 -54 0 -52 Q50 -54 46 -6 Q36 -32 0 -32 Q-36 -32 -46 -6 Z" fill={FAM[i].pelo} stroke={K.linea} strokeWidth={5} />
                  <circle cx={-14} cy={4} r={5} fill={K.linea} /><circle cx={14} cy={4} r={5} fill={K.linea} />
                </g>
                <Txt x={360} y={62} s={44} c={K.linea} a="start">{n}</Txt>
                <rect x={360} y={86} width={300} height={40} rx={20} fill="#E9E2D0" stroke={K.linea} strokeWidth={5} />
                {llena > 0 ? <rect x={364} y={90} width={292 * llena} height={32} rx={16} fill={LJ.lente} /> : null}
                {Array.from({length: Math.floor(llena * 12)}, (_, j) => <ellipse key={j} cx={380 + j * 23} cy={106} rx={8} ry={6} fill={LJ.lenteLuz} />)}
                <g transform="translate(760 80)">
                  <circle r={56} fill={K.crema} stroke={K.linea} strokeWidth={6} />
                  <circle r={42 * Math.max(0.05, llena / 1)} fill="url(#ljCaldo)" />
                  {Array.from({length: Math.floor(llena * 9)}, (_, j) => <ellipse key={j} cx={Math.cos(j * 2.4) * 22 * llena} cy={Math.sin(j * 2.4) * 22 * llena} rx={7} ry={5} fill={LJ.lenteLuz} />)}
                </g>
                {ok > 0 ? <g transform={`translate(830 24) scale(${back(ok)})`}><circle r={26} fill={K.menta} stroke={K.linea} strokeWidth={5} /><path d="M-11 0 L-3 9 L12 -9" stroke={K.linea} strokeWidth={6} fill="none" strokeLinecap="round" strokeLinejoin="round" /></g> : null}
              </g>
            );
          })}
        </g>
      </Cam>
      <Vineta />
    </>
  );
};

// ── e11 · CTA: las lentejas saltan del plato y escriben «APP» en el comentario; llega Caluru; vuelve el cucharón (bucle) ──
const letraA = (x: number, y: number): P[] => [...Array.from({length: 9}, (_, i) => ({x: x + (i / 8) * 75, y: y + 190 - (i / 8) * 190})), ...Array.from({length: 8}, (_, i) => ({x: x + 75 + ((i + 1) / 8) * 75, y: y + ((i + 1) / 8) * 190})), ...Array.from({length: 3}, (_, i) => ({x: x + 50 + i * 25, y: y + 120}))];
const letraP = (x: number, y: number): P[] => [...Array.from({length: 9}, (_, i) => ({x, y: y + (i / 8) * 190})), ...Array.from({length: 2}, (_, i) => ({x: x + 22 + i * 22, y})), ...Array.from({length: 7}, (_, i) => { const a = -Math.PI / 2 + ((i + 0.5) / 7) * Math.PI; return {x: x + 66 + Math.cos(a) * 52, y: y + 52 + Math.sin(a) * 52}; }), ...Array.from({length: 2}, (_, i) => ({x: x + 44 - i * 22, y: y + 104}))];
const LETRAS: P[][] = [letraA(330, 610), letraP(530, 610), letraP(690, 610)];
const EscCTA: React.FC<E> = ({t, d, c}) => {
  const tIph = c('iPhone'), tCom = c('comenta'), tApp = c('APP'), tEnv = c('envío');
  const bucle = prog(t, d - 0.42, d - 0.3);
  const env = easeOut(prog(t, tEnv - 0.1, tEnv + 0.25));
  const burb = back(prog(t, 0.25, 0.55)) * (1 + golpe(t, tCom, 0.3) * 0.06);
  const todas = LETRAS.flatMap((L, li) => L.map((p, j) => ({p, li, j})));
  const plato: P = {x: 540, y: 1320};
  return (
    <>
      <LjDefs />
      {bucle < 1 ? (
        <>
          <Cam z={lerp(1.12, 1, easeOut(prog(t, 0, 0.3))) * lerp(1, 1.05, prog(t, 0.3, d))} fx={540} fy={960}>
            <Mantel t={t} />
            <PlatoArriba x={plato.x} y={plato.y} s={0.78} t={t} nivel={lerp(1, 0.6, prog(t, tApp - 0.1, tApp + 0.6))} />
            <Vapor t={t} x={540} y={1300} ancho={260} n={3} alto={240} o={0.22} />
            {/* el iPhone que lo enmarca todo */}
            {true ? (
              <g transform={`translate(540 1000) scale(${lerp(1.3, 1, easeOut(prog(t, 0, 0.3))) * (1 + golpe(t, tIph, 0.3) * 0.04)}) translate(-540 -1000)`} opacity={prog(t, 0, 0.2)}>
                <rect x={60} y={462} width={960} height={1090} rx={110} fill="#04130D" opacity={0.35} stroke={K.linea} strokeWidth={30} />
                <rect x={60} y={462} width={960} height={1090} rx={110} fill="none" stroke="#8E99A0" strokeWidth={6} />
                <rect x={420} y={486} width={240} height={44} rx={22} fill={K.linea} />
                <rect x={1018} y={700} width={10} height={120} rx={5} fill="#8E99A0" />
              </g>
            ) : null}
            {burb > 0 ? (
              <g transform={`translate(540 715) scale(${burb}) translate(-540 -715)`}>
                <path d="M150 560 H930 Q990 560 990 620 V810 Q990 870 930 870 H260 L200 930 L200 870 H150 Q90 870 90 810 V620 Q90 560 150 560 Z" fill={K.crema} stroke={K.linea} strokeWidth={10} strokeLinejoin="round" />
                <g transform="translate(200 715)"><circle r={58} fill={K.camiseta} stroke={K.linea} strokeWidth={7} /><Lenteja x={0} y={0} s={1.9} /><circle cx={-12} cy={-4} r={5} fill="#fff" /><circle cx={12} cy={-4} r={5} fill="#fff" /><path d="M-10 10 Q0 18 10 10" stroke="#fff" strokeWidth={4} fill="none" strokeLinecap="round" /></g>
                {t < tApp ? [0, 1, 2].map((i) => <circle key={i} cx={420 + i * 60} cy={715 + Math.sin(t * 12 - i) * 12} r={16} fill="#8E9A90" />) : null}
                <g transform="translate(910 715)"><circle r={40} fill={t > tApp + 0.6 ? K.camiseta : '#B9B2A0'} /><path d="M-16 -14 L20 0 L-16 14 L-8 0 Z" fill="#fff" /></g>
              </g>
            ) : null}
            {/* lentejas que saltan del plato y forman «APP» */}
            {todas.map(({p, li, j}, i) => {
              const ts = tApp - 0.12 + li * 0.13 + j * 0.012, q = prog(t, ts, ts + 0.32);
              if (q <= 0) return null;
              const a = rnd(i, 201) * Math.PI * 2, r0 = rnd(i, 202) * 80;
              const ini: P = {x: plato.x + Math.cos(a) * r0, y: plato.y + Math.sin(a) * r0 * 0.9};
              const e = ease(q);
              return <Lenteja key={i} x={lerp(ini.x, p.x, e)} y={lerp(ini.y, p.y, e) - Math.sin(q * Math.PI) * 180} s={lerp(0.6, 1.05, e)} r={(1 - e) * 600 + i * 23} c={li === 0 ? LJ.lente : LJ.lenteLuz} />;
            })}
            {/* tarjeta de Caluru */}
            {env > 0 ? (
              <g transform={`translate(540 ${lerp(1800, 1110, env)}) scale(${1 + golpe(t, tEnv + 0.25, 0.3) * 0.06})`}>
                <rect x={-400} y={-95} width={800} height={190} rx={48} fill={K.camiseta} stroke={K.linea} strokeWidth={10} />
                <rect x={-370} y={-66} width={132} height={132} rx={32} fill={K.crema} stroke={K.linea} strokeWidth={7} />
                <Brote x={-304} y={-2} s={1.25} />
                <Txt x={-206} y={-6} s={66} c="#fff" a="start">Caluru</Txt>
                <Txt x={-206} y={48} s={36} c={K.crema} a="start" w={600}>enlace enviado ✓</Txt>
              </g>
            ) : null}
          </Cam>
          <Vineta />
        </>
      ) : null}
      {/* bucle: vuelve el cucharón del primer plano */}
      {bucle > 0 ? (
        <g opacity={bucle}>
          <Cam z={lerp(1.7, 2.2, easeOut(prog(t, d - 0.42, d)))} fx={520} fy={lerp(1030, 1080, easeOut(prog(t, d - 0.42, d)))}>
            <MundoCucharon t={t - d} />
          </Cam>
          <Vineta />
        </g>
      ) : null}
      {bucle > 0 && bucle < 1 ? <rect width={1080} height={1920} fill="#fff" opacity={0.4 * Math.sin(bucle * Math.PI)} /> : null}
    </>
  );
};

// Qué frases cubre cada escena (índices desde 0, ambos incluidos)
export const tramos: Tramo[] = [
  {de: 0, a: 0, C: EscCucharon}, {de: 1, a: 1, C: EscHuevos}, {de: 2, a: 2, C: EscLenteja}, {de: 3, a: 3, C: EscTobogan},
  {de: 4, a: 4, C: EscBacterias}, {de: 5, a: 5, C: EscAnillo}, {de: 6, a: 6, C: EscSuper}, {de: 7, a: 7, C: EscEnvia},
  {de: 8, a: 8, C: EscTaza}, {de: 9, a: 9, C: EscOlla}, {de: 10, a: 10, C: EscApp}, {de: 11, a: 11, C: EscCTA},
];
