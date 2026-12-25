import React from 'react';
import {Cam, Txt, Fuente, Chip, K, back, clamp, ease, easeIn, easeOut, golpe, lerp, prog, rnd, E, P, Tramo} from '../base';
import {LuzDefs, Vol, G, Sombra, Vaho, Vin, Cara, Rot, blob, Boca} from '../luz';
import {Movil, PantallaFoto, TarjetaCaluru, EnvioVuela} from '../kit';

// Reel: la yema guarda proteína. Paleta: amarillo mantequilla, turquesa agua, crema y rojo tomate.
const TURQ = '#3CC7C2', MANT = '#FFD24A', CREMA = '#FFF4DE', TOM = '#E5482F', TINTA2 = '#1C100B';

const HvDefs: React.FC = () => (
  <defs>
    <Vol id="hvVHuevo" b={24} s="#A87C4A" so={0.45} lo={0.65} e={0.6} ex={34} />
    <Vol id="hvVYema" b={20} s="#B4500A" so={0.5} lo={0.55} e={0.95} ex={30} />
    <Vol id="hvVClara" b={16} s="#0E6670" so={0.45} lo={0.75} e={1.0} ex={40} />
    <Vol id="hvVBol" b={8} s="#B06A08" so={0.45} lo={0.6} e={0.7} ex={28} />
    <Vol id="hvVPiel" b={14} s="#9A5A3A" so={0.4} lo={0.45} e={0.3} ex={24} />
    <Vol id="hvVTela" b={10} s="#14203A" so={0.45} lo={0.35} e={0.15} ex={20} tex={['0.05', 2]} />
    <Vol id="hvVPlato" b={16} s="#5A7A8A" so={0.4} lo={0.75} e={0.8} ex={40} />
    <Vol id="hvVTost" b={10} s="#7A3A10" so={0.5} lo={0.45} e={0.25} ex={24} tex={['0.04', 4]} />
    <G id="hvGCas" c={[[0, '#FFFFFF'], [0.45, '#FFF7E8'], [0.85, '#F1DDBC'], [1, '#D8B98C']]} />
    <G id="hvGCasIn" cx="50%" cy="30%" r="70%" c={[[0, '#FFFDF6'], [1, '#D9C3A0']]} />
    <G id="hvGYema" cx="38%" cy="32%" c={[[0, '#FFF3A6'], [0.35, '#FFCB35'], [0.8, '#F59A12'], [1, '#D9720A']]} />
    <G id="hvGClara" c={[[0, '#F2FFFD', 0.95], [0.4, '#B5F2EC', 0.88], [0.85, '#4CC8C3', 0.88], [1, '#1E8F98', 0.92]]} />
    <G id="hvGBol" c={[[0, '#FFFCD8'], [0.45, '#FFE04E'], [1, '#E29A0E']]} />
    <G id="hvGHalo" cx="50%" cy="50%" r="50%" c={[[0, '#FFF0B8', 0.75], [0.5, '#FFD878', 0.3], [1, '#FFD878', 0]]} />
    <G id="hvGHaloT" cx="50%" cy="50%" r="50%" c={[[0, '#CFFFF8', 0.7], [0.5, '#7FE6DE', 0.25], [1, '#7FE6DE', 0]]} />
    <G id="hvGPlato" c={[[0, '#FFFFFF'], [0.7, '#F1F5F6'], [1, '#BFD0D6']]} />
    <G id="hvGMiel" cx="50%" cy="45%" r="70%" c={[[0, '#FFE591'], [0.45, '#F7AE2C'], [1, '#7A3404']]} />
    <G id="hvGGrasa" c={[[0, '#FFFDE8', 0.95], [0.5, '#FFE89A', 0.7], [1, '#F2B43A', 0.8]]} />
    <G id="hvGAgua" c={[[0, '#FFFFFF', 0.9], [0.4, '#C8F4FF', 0.7], [1, '#58B8E0', 0.8]]} />
    <G id="hvGPiel" c={[[0, '#F6C7A2'], [0.7, '#E8A97C'], [1, '#C98557']]} />
    <G id="hvGOro" c={[[0, '#FFF6C0'], [0.4, '#FFD24A'], [1, '#B87A0A']]} />
    <G id="hvGTost" cx="50%" cy="45%" r="60%" c={[[0, '#F6D59A'], [0.75, '#E9B56A'], [1, '#A8622A']]} />
    <G id="hvGCafe" cx="50%" cy="50%" r="50%" c={[[0, '#7A4524'], [1, '#3A1C0C']]} />
    <G id="hvGVerde" cx="50%" cy="40%" r="80%" c={[[0, '#3FB884'], [0.55, '#1E7A52'], [1, '#0A3624']]} />
    <linearGradient id="hvLPared" x1="0" y1="0" x2="0.25" y2="1"><stop offset="0" stopColor="#0F3640" /><stop offset="0.45" stopColor="#1E6870" /><stop offset="1" stopColor="#164C55" /></linearGradient>
    <linearGradient id="hvLMadera" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#E9B072" /><stop offset="0.3" stopColor="#C27A3E" /><stop offset="1" stopColor="#6E3A1C" /></linearGradient>
    <linearGradient id="hvLAgua" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0B4A58" /><stop offset="0.3" stopColor="#1C93A0" /><stop offset="0.65" stopColor="#2FB5B6" /><stop offset="1" stopColor="#0C5D6C" /></linearGradient>
    <linearGradient id="hvLFria" x1="0" y1="0" x2="0.3" y2="1"><stop offset="0" stopColor="#1C2C40" /><stop offset="0.5" stopColor="#3E5E78" /><stop offset="1" stopColor="#24364A" /></linearGradient>
    <linearGradient id="hvLCalida" x1="0" y1="0" x2="0.3" y2="1"><stop offset="0" stopColor="#4A2614" /><stop offset="0.5" stopColor="#C97A3C" /><stop offset="1" stopColor="#7E4424" /></linearGradient>
    <linearGradient id="hvLTomate" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#F2684A" /><stop offset="1" stopColor="#BF3620" /></linearGradient>
    <linearGradient id="hvLAcero" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#9AAAB4" /><stop offset="0.5" stopColor="#5A6A74" /><stop offset="1" stopColor="#2E3A42" /></linearGradient>
    <linearGradient id="hvLCielo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFE6A8" /><stop offset="1" stopColor="#BDEBEF" /></linearGradient>
    <linearGradient id="hvLCieloF" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#9DB8D2" /><stop offset="1" stopColor="#D7E4EE" /></linearGradient>
    <linearGradient id="hvLRayo" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#FFF2C4" stopOpacity="0.5" /><stop offset="1" stopColor="#FFF2C4" stopOpacity="0" /></linearGradient>
    <linearGradient id="hvLRayoA" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#E8FFFB" stopOpacity="0.45" /><stop offset="1" stopColor="#E8FFFB" stopOpacity="0" /></linearGradient>
    <linearGradient id="hvLVidrio" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#fff" stopOpacity="0.35" /><stop offset="0.25" stopColor="#fff" stopOpacity="0.08" /><stop offset="0.8" stopColor="#fff" stopOpacity="0.05" /><stop offset="1" stopColor="#fff" stopOpacity="0.3" /></linearGradient>
  </defs>
);

// ───────────────────────── piezas ─────────────────────────
const HUEVO = 'M0 -150 C84 -150 122 -40 122 32 C122 106 68 150 0 150 C-68 150 -122 106 -122 32 C-122 -40 -84 -150 0 -150 Z';
const H_SUP = 'M-112 -40 C-104 -100 -70 -150 0 -150 C70 -150 104 -100 112 -40 L84 -60 L56 -34 L28 -60 L0 -34 L-28 -60 L-56 -34 L-84 -60 Z';
const H_INF = 'M-112 -40 L-84 -60 L-56 -34 L-28 -60 L0 -34 L28 -60 L56 -34 L84 -60 L112 -40 C120 -10 122 10 122 32 C122 106 68 150 0 150 C-68 150 -122 106 -122 32 C-122 0 -118 -20 -112 -40 Z';

// Gafas de sol subidas a la frente (nunca tapan los ojos)
const Gafas: React.FC<{x?: number; y?: number; s?: number; r?: number}> = ({x = 0, y = 0, s = 1, r = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <path d="M-80 0 L-110 -6 M80 0 L110 -6" stroke="#2A2A36" strokeWidth={7} strokeLinecap="round" />
    <path d="M-14 -2 Q0 -10 14 -2" stroke="#2A2A36" strokeWidth={7} fill="none" />
    {[-1, 1].map((d) => (
      <g key={d} transform={`translate(${d * 46} 0)`}>
        <rect x={-36} y={-20} width={72} height={40} rx={18} fill="#1E2838" stroke="#0E1018" strokeWidth={5} />
        <path d="M-24 -10 L-6 -10 L-18 10 Z" fill="#7FE6DE" opacity={0.55} />
      </g>
    ))}
  </g>
);

const Huevo: React.FC<{t: number; x: number; y: number; s?: number; r?: number; boca?: Boca; mx?: number; my?: number; gafas?: boolean; abre?: number; sq?: number; grieta?: number}> = ({t, x, y, s = 1, r = 0, boca = 'feliz', mx = 0, my = 0, gafas = false, abre = 0, sq = 0, grieta = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s * (1 + sq * 0.08)} ${s * (1 - sq * 0.08)})`}>
    {abre <= 0 ? (
      <g>
        <path d={HUEVO} fill="url(#hvGCas)" filter="url(#hvVHuevo)" />
        {[0, 1, 2, 3, 4].map((i) => <circle key={i} cx={-60 + rnd(i, 3) * 120} cy={60 + rnd(i, 4) * 70} r={3} fill="#D8BF98" opacity={0.6} />)}
        {grieta > 0 ? <path d="M-112 -40 L-84 -60 L-56 -34 L-28 -60 L0 -34 L28 -60 L56 -34 L84 -60 L112 -40" stroke="#8A6A40" strokeWidth={5} fill="none" strokeLinejoin="round" pathLength={1} strokeDasharray={`${grieta} 1`} /> : null}
      </g>
    ) : (
      <g>
        <path d={H_INF} fill="url(#hvGCas)" filter="url(#hvVHuevo)" />
        <ellipse cx={0} cy={-46} rx={108} ry={18} fill="url(#hvGCasIn)" />
        <g transform={`translate(${-abre * 150} ${-abre * 190}) rotate(${-abre * 48} -112 -40)`}>
          <path d={H_SUP} fill="url(#hvGCas)" filter="url(#hvVHuevo)" />
          <path d="M-84 -60 L-56 -34 L-28 -60 L0 -34 L28 -60 L56 -34 L84 -60 L112 -40 Q0 -20 -112 -40 Z" fill="#E6D3B2" />
        </g>
      </g>
    )}
    {gafas ? <Gafas y={-6} s={0.62} r={-4} /> : null}
    <Cara t={t} y={40} s={0.6} mx={mx} my={my} boca={boca} />
  </g>
);

const Rayos: React.FC<{t: number; r0: number; r1: number; o: number; n?: number}> = ({t, r0, r1, o, n = 12}) => o > 0 ? (
  <g transform={`rotate(${t * 18})`} opacity={o}>
    {Array.from({length: n}, (_, i) => { const a = (i / n) * 360; return <path key={i} d={`M-14 ${-r0} L0 ${-r1} L14 ${-r0} Z`} transform={`rotate(${a})`} fill="#FFD54A" stroke="#F2A417" strokeWidth={3} strokeLinejoin="round" />; })}
  </g>
) : null;

const Yema: React.FC<{t: number; x: number; y: number; s?: number; r?: number; boca?: Boca; mx?: number; my?: number; gafas?: boolean; alza?: number; rayos?: number; sq?: number; dentro?: number; brillo?: number}> = ({t, x, y, s = 1, r = 0, boca = 'feliz', mx = 0, my = 0, gafas = true, alza = 0, rayos = 0, sq = 0, dentro = 0, brillo = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s * (1 + sq * 0.1)} ${s * (1 - sq * 0.1)})`}>
    {brillo > 0 ? <circle r={210} fill="url(#hvGHalo)" opacity={brillo} /> : null}
    <Rayos t={t} r0={112} r1={150} o={rayos} />
    <circle r={100} fill="url(#hvGYema)" filter="url(#hvVYema)" />
    {dentro > 0 ? (
      <g opacity={dentro}>
        <circle r={92} fill="#C56A08" opacity={0.35} />
        {Array.from({length: 11}, (_, i) => { const a = i * 2.39, q = 22 + (i % 4) * 18; return <circle key={i} cx={Math.cos(a) * q} cy={Math.sin(a) * q + 6} r={15} fill="url(#hvGBol)" stroke="#C8810A" strokeWidth={3} />; })}
      </g>
    ) : null}
    <ellipse cx={-38} cy={-48} rx={30} ry={17} fill="#fff" opacity={0.6} transform="rotate(-30 -38 -48)" />
    {gafas ? <Gafas y={-56 - alza * 40} s={0.5} r={-6 - alza * 8} /> : null}
    <Cara t={t + 0.4} y={0} s={0.48} mx={mx} my={my} boca={boca} />
  </g>
);

const CLARA = 'M-250 0 C-262 -70 -160 -112 -60 -102 C40 -124 180 -104 240 -52 C292 -10 252 60 160 72 C60 92 -80 88 -180 68 C-240 56 -246 30 -250 0 Z';
const Flotador: React.FC<{x: number; y: number; s?: number; r?: number}> = ({x, y, s = 1, r = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} filter="url(#vBola)">
    <ellipse rx={78} ry={40} fill="none" stroke="#FFC93A" strokeWidth={34} />
    <ellipse rx={78} ry={40} fill="none" stroke={TOM} strokeWidth={34} strokeDasharray="34 50" />
  </g>
);
const Clara: React.FC<{t: number; x: number; y: number; s?: number; r?: number; boca?: Boca; mx?: number; my?: number; flot?: boolean; pulgar?: number}> = ({t, x, y, s = 1, r = 0, boca = 'feliz', mx = 0, my = 0, flot = true, pulgar = 0}) => (
  <g transform={`translate(${x} ${y + Math.sin(t * 2.2) * 5}) rotate(${r + Math.sin(t * 1.7) * 2}) scale(${s})`}>
    <path d={CLARA} fill="url(#hvGClara)" filter="url(#hvVClara)" />
    <path d="M-180 -50 Q-90 -90 20 -84" stroke="#fff" strokeWidth={12} fill="none" opacity={0.55} strokeLinecap="round" />
    {pulgar > 0 ? (
      <g transform={`translate(-250 -10) rotate(${-30 + 30 * pulgar}) scale(${pulgar})`}>
        <path d="M0 0 Q-40 -10 -60 -40" stroke="#7FE0D8" strokeWidth={22} fill="none" strokeLinecap="round" />
        <g transform="translate(-66 -54)"><rect x={-20} y={-14} width={40} height={36} rx={14} fill="#A9EFE8" stroke="#2A9E9E" strokeWidth={4} /><rect x={-8} y={-40} width={16} height={32} rx={8} fill="#A9EFE8" stroke="#2A9E9E" strokeWidth={4} /></g>
      </g>
    ) : null}
    {flot ? <Flotador x={150} y={-34} s={0.8} r={-12} /> : null}
    <Cara t={t + 1.1} x={-40} y={-20} s={0.5} mx={mx} my={my} boca={boca} />
  </g>
);

// Bolita de proteína con ojitos y bracitos (sin filtro: el grupo lleva hvVBol)
const Bolita: React.FC<{t: number; x: number; y: number; s?: number; r?: number; boca?: Boca; mx?: number; my?: number; saluda?: number; medio?: boolean; o?: number}> = ({t, x, y, s = 1, r = 0, boca = 'feliz', mx = 0, my = 0, saluda = 0, medio = false, o = 1}) => {
  const w = saluda > 0 ? Math.sin(t * 14 + x) * 30 * saluda : 0;
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} opacity={o}>
      <path d={`M-30 6 Q-52 ${-6 - saluda * 20} -58 ${-14 - saluda * 26}`} stroke="#C8810A" strokeWidth={8} fill="none" strokeLinecap="round" transform={`rotate(${w} -30 6)`} />
      {!medio ? <path d="M30 6 Q50 16 56 26" stroke="#C8810A" strokeWidth={8} fill="none" strokeLinecap="round" /> : null}
      {medio ? <g><path d="M4 -36 A36 36 0 0 0 4 36 Z" fill="url(#hvGBol)" /><path d="M4 -36 L4 36" stroke="#F7E7A0" strokeWidth={6} /></g> : <circle r={36} fill="url(#hvGBol)" />}
      <ellipse cx={-12} cy={-18} rx={10} ry={6} fill="#fff" opacity={0.7} />
      <Cara t={t + x * 0.01} x={medio ? -14 : 0} y={-4} s={medio ? 0.16 : 0.22} sep={medio ? 60 : 64} mx={mx} my={my} boca={boca} />
    </g>
  );
};

// Gotita de agua con carita (lo que llena la clara)
const Gota: React.FC<{t: number; x: number; y: number; s?: number; r?: number; boca?: Boca}> = ({t, x, y, s = 1, r = 0, boca = 'feliz'}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <path d="M0 -46 C18 -20 34 0 34 18 C34 38 18 50 0 50 C-18 50 -34 38 -34 18 C-34 0 -18 -20 0 -46 Z" fill="url(#hvGAgua)" stroke="#2E8FB8" strokeWidth={3} />
    <ellipse cx={-12} cy={10} rx={6} ry={10} fill="#fff" opacity={0.7} />
    <Cara t={t + x * 0.02} y={18} s={0.18} sep={64} boca={boca} />
  </g>
);

// Plato hondo en corte: children = lo que hay dentro (coordenadas del plato)
const PlatoHondo: React.FC<{x: number; y: number; s?: number; children?: React.ReactNode}> = ({x, y, s = 1, children}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <Sombra x={0} y={292} rx={420} ry={40} />
    <clipPath id={`hvPl${x}${y}`}><path d="M-470 -400 L470 -400 L470 -60 Q440 170 0 180 Q-440 170 -470 -60 Z" /></clipPath>
    <g clipPath={`url(#hvPl${x}${y})`}>{children}</g>
    <g filter="url(#hvVPlato)">
      <path d="M-520 -60 L-470 -60 Q-440 170 0 180 Q440 170 470 -60 L520 -60 Q500 240 0 250 Q-500 240 -520 -60 Z" fill="url(#hvGPlato)" />
      <path d="M-150 244 L-176 292 L176 292 L150 244 Z" fill="#E2EBEE" />
    </g>
    <path d="M-500 -40 Q-480 200 -200 236" stroke={TURQ} strokeWidth={10} fill="none" opacity={0.6} strokeLinecap="round" />
  </g>
);

// Superficie de la clara dentro del plato (piscina) con ondas
const Piscina: React.FC<{t: number; nivel?: number; ancho?: number}> = ({t, nivel = -30, ancho = 470}) => {
  const xs = Array.from({length: 25}, (_, i) => -ancho + (2 * ancho * i) / 24);
  const top = xs.map((x, i) => `${i ? 'L' : 'M'}${x.toFixed(0)} ${(nivel + Math.sin(x * 0.02 + t * 3) * 7).toFixed(1)}`).join(' ');
  return (
    <g>
      <path d={`${top} L${ancho} 260 L${-ancho} 260 Z`} fill="url(#hvGClara)" />
      <path d={top} stroke="#E8FFFB" strokeWidth={8} fill="none" opacity={0.8} />
      {Array.from({length: 7}, (_, i) => <path key={i} d={`M${-380 + i * 120 + Math.sin(t * 2 + i) * 20} ${40 + (i % 3) * 40} q30 -12 60 0`} stroke="#fff" strokeWidth={5} fill="none" opacity={0.35} strokeLinecap="round" />)}
    </g>
  );
};

const Tostada: React.FC<{t?: number; x: number; y: number; s?: number; r?: number}> = ({x, y, s = 1, r = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <Sombra x={0} y={86} rx={110} ry={18} />
    <g filter="url(#hvVTost)">
      <path d="M-96 80 L-96 -30 C-130 -50 -120 -110 -60 -110 C-30 -130 30 -130 60 -110 C120 -110 130 -50 96 -30 L96 80 Z" fill="#B8692A" />
      <path d="M-80 70 L-80 -26 C-108 -44 -100 -92 -54 -94 C-26 -112 26 -112 54 -94 C100 -92 108 -44 80 -26 L80 70 Z" fill="url(#hvGTost)" />
    </g>
    <path d="M-50 -40 Q0 -60 50 -36 Q40 10 -10 14 Q-50 6 -50 -40 Z" fill="#FFE9A0" opacity={0.9} />
    <path d="M-34 -36 Q-10 -48 14 -40" stroke="#fff" strokeWidth={6} fill="none" opacity={0.8} strokeLinecap="round" />
  </g>
);

const Taza: React.FC<{t: number; x: number; y: number; s?: number; vapor?: boolean}> = ({t, x, y, s = 1, vapor = true}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <Sombra x={0} y={86} rx={110} ry={18} />
    {vapor ? <Vaho t={t} x={0} y={-60} w={70} n={6} alto={260} o={0.5} /> : null}
    <g filter="url(#vDuro)">
      <path d="M70 -20 C130 -20 130 50 66 50" stroke="#F4EEDD" strokeWidth={18} fill="none" />
      <path d="M-80 -50 L80 -50 L66 70 C60 84 -60 84 -66 70 Z" fill="#F4EEDD" />
      <path d="M-80 -50 L80 -50 L76 -14 L-76 -14 Z" fill={TOM} />
    </g>
    <ellipse cx={0} cy={-50} rx={80} ry={16} fill="url(#hvGCafe)" />
  </g>
);

const Sarten: React.FC<{t: number; x: number; y: number; s?: number; r?: number; dentro?: React.ReactNode}> = ({t, x, y, s = 1, r = 0, dentro}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <Vaho t={t + 0.3} x={0} y={-30} w={150} n={6} alto={300} o={0.45} />
    <g filter="url(#vDuro)">
      <rect x={150} y={-14} width={210} height={30} rx={14} fill="#2A2026" />
      <ellipse cx={0} cy={0} rx={175} ry={52} fill="url(#hvLAcero)" />
      <ellipse cx={0} cy={-6} rx={150} ry={38} fill="#2E3A42" />
    </g>
    {dentro}
    <path d="M-120 -24 Q-40 -44 60 -38" stroke="#fff" strokeWidth={5} opacity={0.3} fill="none" strokeLinecap="round" />
  </g>
);

const Tenedor: React.FC<{x: number; y: number; s?: number; r?: number}> = ({x, y, s = 1, r = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} filter="url(#vDuro)">
    <rect x={-10} y={0} width={20} height={220} rx={10} fill="#C9D2D8" />
    <path d="M-30 0 L-30 -80 M-10 0 L-10 -86 M10 0 L10 -86 M30 0 L30 -80" stroke="#C9D2D8" strokeWidth={12} strokeLinecap="round" />
    <path d="M-34 -6 Q0 30 34 -6" stroke="#C9D2D8" strokeWidth={16} fill="none" />
  </g>
);

// Omelette de claras (blanco, plegado)
const Omelette: React.FC<{t: number; x: number; y: number; s?: number; boca?: Boca; triste?: boolean; agua?: number}> = ({t, x, y, s = 1, boca = 'feliz', agua = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <Sombra x={0} y={60} rx={260} ry={34} />
    <ellipse cx={0} cy={40} rx={270} ry={70} fill="#F4F7F8" filter="url(#hvVPlato)" />
    <g filter="url(#vQueso)">
      <path d="M-190 30 C-200 -60 -60 -100 60 -90 C170 -80 210 -20 190 30 C100 60 -100 60 -190 30 Z" fill="#FBFAF2" />
      <path d="M-170 20 C-100 -10 60 -20 180 16" stroke="#E9E4D0" strokeWidth={8} fill="none" />
    </g>
    {agua > 0 ? (
      <g opacity={agua}>
        <path d="M-150 0 C-140 -50 -40 -70 60 -64 C150 -58 170 -20 150 6 Z" fill="url(#hvGClara)" />
        <Flotador x={70} y={-40} s={0.42} r={-10} />
      </g>
    ) : null}
    <Cara t={t} x={-20} y={-30} s={0.42} boca={boca} />
  </g>
);

// Cartel rojo colgado
const Cartel: React.FC<{x: number; y: number; s?: number; r?: number; texto: string[]; luz?: number}> = ({x, y, s = 1, r = 0, texto, luz = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <path d="M-120 -120 L0 -190 L120 -120" stroke="#3A2A20" strokeWidth={5} fill="none" />
    {luz > 0 ? <rect x={-230} y={-140} width={460} height={290} rx={40} fill="#FFE38A" opacity={0.5 * luz} filter="url(#b22)" /> : null}
    <g filter="url(#vDuro)"><rect x={-200} y={-120} width={400} height={240} rx={26} fill="url(#hvLTomate)" /></g>
    <rect x={-182} y={-102} width={364} height={204} rx={18} fill="none" stroke="#FFE1C8" strokeWidth={5} strokeDasharray="14 10" />
    {texto.map((l, i) => <Txt key={i} x={0} y={-16 + i * 66 - (texto.length - 2) * 30} s={i === 0 ? 46 : 58} c={i === 0 ? '#FFE1C8' : '#fff'}>{l}</Txt>)}
  </g>
);

const Lupa: React.FC<{x: number; y: number; s?: number; r?: number; children?: React.ReactNode}> = ({x, y, s = 1, r = 0, children}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <g filter="url(#vDuro)"><rect x={-18} y={110} width={36} height={190} rx={16} fill="#7A3A1E" /></g>
    <circle r={120} fill="#E8FFFB" opacity={0.25} />
    {children}
    <circle r={120} fill="none" stroke="#D8A92A" strokeWidth={22} filter="url(#vDuro)" />
    <path d="M-80 -50 Q-60 -90 -20 -100" stroke="#fff" strokeWidth={10} fill="none" opacity={0.7} strokeLinecap="round" />
  </g>
);

const Trofeo: React.FC<{x: number; y: number; s?: number; r?: number}> = ({x, y, s = 1, r = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} filter="url(#vDuro)">
    <path d="M-80 -90 L80 -90 C80 0 40 30 0 34 C-40 30 -80 0 -80 -90 Z" fill="url(#hvGOro)" />
    <path d="M-80 -70 C-130 -70 -120 0 -60 0 M80 -70 C130 -70 120 0 60 0" stroke="#E0A82A" strokeWidth={12} fill="none" />
    <rect x={-14} y={30} width={28} height={40} fill="#E0A82A" />
    <rect x={-60} y={68} width={120} height={30} rx={8} fill="#7A4A1A" />
  </g>
);

const Corona: React.FC<{x: number; y: number; s?: number; r?: number}> = ({x, y, s = 1, r = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} filter="url(#vDuro)">
    <path d="M-90 40 L-100 -40 L-50 0 L0 -60 L50 0 L100 -40 L90 40 Z" fill="url(#hvGOro)" />
    <circle cx={0} cy={-62} r={12} fill={TOM} /><circle cx={-100} cy={-42} r={10} fill={TURQ} /><circle cx={100} cy={-42} r={10} fill={TURQ} />
    <rect x={-90} y={30} width={180} height={18} rx={6} fill="#E0A82A" />
  </g>
);

const Chispa: React.FC<{x: number; y: number; k: number; s?: number; c?: string}> = ({x, y, k, s = 1, c = '#FFE38A'}) => k > 0 && k < 1 ? (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={1 - k}>
    {Array.from({length: 8}, (_, i) => { const a = (i / 8) * Math.PI * 2, r0 = 20 + k * 60; return <line key={i} x1={Math.cos(a) * r0} y1={Math.sin(a) * r0} x2={Math.cos(a) * (r0 + 30)} y2={Math.sin(a) * (r0 + 30)} stroke={c} strokeWidth={9} strokeLinecap="round" />; })}
  </g>
) : null;

// Persona de pecho para arriba. Brazos: hombro → codo → mano (la misma mano se mueve, nunca se duplica)
const Persona: React.FC<{t: number; x: number; y: number; s?: number; pijama?: boolean; amiga?: boolean; boca?: Boca; mx?: number; my?: number; cae?: number; mI?: P; mD?: P; children?: React.ReactNode; enManoD?: React.ReactNode}> = ({t, x, y, s = 1, pijama = false, amiga = false, boca = 'feliz', mx = 0, my = 0, cae = 0, mI = {x: -170, y: 260}, mD = {x: 170, y: 260}, children, enManoD}) => {
  if (amiga) return <Amiga t={t} x={x} y={y} s={s} boca={boca} mx={mx} my={my} mI={mI} mD={mD}>{children}</Amiga>;
  const tela = pijama ? '#5B7FC4' : K.camiseta, telaO = pijama ? '#3E5C9A' : K.camisetaOsc;
  const brazo = (h: P, m: P, l: number) => { const c = {x: (h.x + m.x) / 2 + l * 60, y: (h.y + m.y) / 2 + 40}; return `M${h.x} ${h.y} Q${c.x} ${c.y} ${m.x} ${m.y}`; };
  const hI = {x: -150, y: 10 + cae * 30}, hD = {x: 150, y: 10 + cae * 30};
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <g filter="url(#hvVTela)">
        <path d={`M-190 ${40 + cae * 30} C-190 -10 -120 ${-30 + cae * 30} 0 ${-34 + cae * 30} C120 ${-30 + cae * 30} 190 -10 190 ${40 + cae * 30} L200 520 L-200 520 Z`} fill={tela} />
      </g>
      {pijama ? [0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${-160 + i * 80} ${20 + cae * 30} L${-170 + i * 80} 520`} stroke="#8FB0E8" strokeWidth={14} opacity={0.6} />) : <Txt x={0} y={170} s={64} c="#fff">Caluru</Txt>}
      {pijama ? <path d={`M-60 ${-26 + cae * 30} L0 ${40 + cae * 30} L60 ${-26 + cae * 30}`} stroke="#8FB0E8" strokeWidth={12} fill="none" /> : null}
      <g transform={`translate(0 ${cae * 46}) rotate(${cae * 10} 0 -40)`}>
        <rect x={-40} y={-90} width={80} height={70} fill="#D99A70" />
        <g filter="url(#hvVPiel)">
          <ellipse cx={-122} cy={-200} rx={24} ry={34} fill="#E8A97C" /><ellipse cx={122} cy={-200} rx={24} ry={34} fill="#E8A97C" />
          <ellipse cx={0} cy={-210} rx={124} ry={134} fill="url(#hvGPiel)" />
        </g>
        <path d={pijama ? 'M-128 -230 C-150 -330 -40 -380 30 -360 C90 -372 150 -320 132 -230 C110 -290 60 -300 40 -296 C10 -320 -60 -320 -90 -280 C-104 -270 -118 -250 -128 -230 Z' : 'M-128 -226 C-140 -330 -40 -370 30 -356 C100 -366 150 -310 130 -226 C110 -290 40 -300 0 -300 C-50 -300 -110 -290 -128 -226 Z'} fill={K.pelo} />
        {pijama ? [0, 1, 2, 3].map((i) => <path key={i} d={`M${-70 + i * 46} -340 l${-10 + i * 8} -40`} stroke={K.pelo} strokeWidth={14} strokeLinecap="round" />) : null}
        {pijama ? [-1, 1].map((d) => <path key={d} d={`M${d * 47 - 22} -158 Q${d * 47} -146 ${d * 47 + 22} -158`} stroke="#8A5A8A" strokeWidth={6} fill="none" opacity={0.7} />) : null}
        <Cara t={t} y={-200} s={0.62} mx={mx} my={my} boca={boca} sep={74} />
      </g>
      <path d={brazo(hI, mI, -1)} stroke={telaO} strokeWidth={62} fill="none" strokeLinecap="round" />
      <path d={brazo(hD, mD, 1)} stroke={telaO} strokeWidth={62} fill="none" strokeLinecap="round" />
      {children}
      <circle cx={mI.x} cy={mI.y} r={36} fill="url(#hvGPiel)" />
      <g transform={`translate(${mD.x} ${mD.y})`}>{enManoD}<circle r={36} fill="url(#hvGPiel)" /></g>
    </g>
  );
};

const Motas: React.FC<{t: number; x0: number; y0: number; w: number; h: number; n?: number; c?: string; o?: number; sem?: number}> = ({t, x0, y0, w, h, n = 14, c = '#FFF2C4', o = 0.5, sem = 1}) => (
  <g>{Array.from({length: n}, (_, i) => <circle key={i} cx={x0 + rnd(i, sem) * w + Math.sin(t * 0.7 + i) * 18} cy={y0 + ((rnd(i, sem + 1) * h - t * (12 + rnd(i, sem + 2) * 20)) % h + h) % h} r={3 + rnd(i, sem + 3) * 5} fill={c} opacity={o * (0.4 + 0.6 * rnd(i, sem + 4))} />)}</g>
);

const Burbujas: React.FC<{t: number; x0: number; y0: number; w: number; h: number; n?: number; o?: number}> = ({t, x0, y0, w, h, n = 16, o = 0.5}) => (
  <g>{Array.from({length: n}, (_, i) => { const f = (t * (0.25 + rnd(i, 4) * 0.35) + rnd(i, 2)) % 1; return <circle key={i} cx={x0 + rnd(i, 7) * w + Math.sin(t * 3 + i) * 10} cy={y0 + h * (1 - f)} r={6 + rnd(i, 6) * 16} fill="#E8FFFB" fillOpacity={0.12} stroke="#E8FFFB" strokeWidth={4} opacity={o * Math.sin(f * Math.PI)} />; })}</g>
);

// ───────────────────────── fondos ─────────────────────────
// Desayunería por la mañana: ventana con sol, rayo de luz, lámpara, azulejos y mostrador de madera
const Desayuneria: React.FC<{t: number; brillo?: number}> = ({t, brillo = 0}) => (
  <g>
    <rect x={-700} y={-500} width={2480} height={3000} fill="url(#hvLPared)" />
    <g>
      <rect x={20} y={470} width={380} height={480} rx={24} fill="url(#hvLCielo)" />
      <g filter="url(#b8)">
        <circle cx={300} cy={580} r={70} fill="#FFF8DA" />
        <ellipse cx={110} cy={900} rx={160} ry={90} fill="#7FB89A" /><ellipse cx={330} cy={930} rx={130} ry={70} fill="#5E9E80" />
        <rect x={180} y={760} width={70} height={190} fill="#D9C8A8" />
      </g>
      <rect x={20} y={470} width={380} height={480} rx={24} fill="none" stroke="#F4EEDD" strokeWidth={20} />
      <path d="M210 470 L210 950 M20 710 L400 710" stroke="#F4EEDD" strokeWidth={12} />
      <path d={`M30 ${480 + Math.sin(t) * 6} Q90 700 60 940`} stroke="#FFE1C8" strokeWidth={40} fill="none" opacity={0.5} />
    </g>
    <path d={`M400 480 L400 950 L${1300 + Math.sin(t * 0.5) * 20} 1900 L${1500 + Math.sin(t * 0.5) * 20} 1200 Z`} fill="url(#hvLRayo)" opacity={0.75 + brillo * 0.25} />
    <Motas t={t} x0={420} y0={520} w={700} h={900} n={16} />
    <path d="M790 -200 L790 470" stroke="#0A2228" strokeWidth={6} />
    <ellipse cx={790} cy={600} rx={260} ry={120} fill="#FFE7A8" opacity={0.12 + brillo * 0.2} filter="url(#b22)" />
    <g filter="url(#vDuro)"><path d="M700 540 Q790 440 880 540 Z" fill={TOM} /></g>
    <circle cx={790} cy={548} r={16} fill="#FFF4C8" />
    {Array.from({length: 76}, (_, i) => { const c = i % 19, f = Math.floor(i / 19); return <rect key={i} x={-420 + c * 100 + (f % 2) * 50} y={970 + f * 70} width={96} height={66} rx={8} fill={(c + f) % 3 ? '#CFEDE6' : '#F4EEDD'} opacity={0.32} />; })}
    <rect x={-700} y={1240} width={2480} height={1300} fill="url(#hvLMadera)" />
    <rect x={-700} y={1240} width={2480} height={1300} fill="#fff" filter="url(#madera)" opacity={0.5} />
    <rect x={-700} y={1232} width={2480} height={30} fill="#FFE2B8" opacity={0.6} />
    <rect x={-700} y={1262} width={2480} height={14} fill="#5A2E14" opacity={0.35} />
  </g>
);

// Dentro de la clara: agua turquesa, rayos, cáusticas, burbujas y el fondo del plato con azulejos de piscina
const FondoAgua: React.FC<{t: number; luzAbajo?: number}> = ({t, luzAbajo = 0}) => (
  <g>
    <rect x={-700} y={-500} width={2480} height={3000} fill="url(#hvLAgua)" />
    {[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${-100 + i * 300 + Math.sin(t * 0.6 + i) * 30} 300 L${40 + i * 300 + Math.sin(t * 0.6 + i) * 30} 300 L${200 + i * 300} 1700 L${-20 + i * 300} 1700 Z`} fill="url(#hvLRayoA)" />)}
    {Array.from({length: 8}, (_, i) => <path key={i} d={`M-200 ${480 + i * 36} q120 ${18 * Math.sin(t * 2 + i)} 240 0 t240 0 t240 0 t240 0 t240 0 t240 0`} stroke="#DFFFFA" strokeWidth={4} fill="none" opacity={0.18 - i * 0.015} />)}
    <path d="M-500 1520 Q540 1820 1580 1520 L1580 2500 L-500 2500 Z" fill="#E9F6F6" />
    {Array.from({length: 14}, (_, i) => <path key={i} d={`M${-400 + i * 140} 1560 L${-500 + i * 170} 2200`} stroke={TURQ} strokeWidth={4} opacity={0.35} />)}
    {[0, 1, 2].map((i) => <path key={`h${i}`} d={`M-500 ${1600 + i * 80} Q540 ${1880 + i * 60} 1580 ${1600 + i * 80}`} stroke={TURQ} strokeWidth={4} fill="none" opacity={0.35} />)}
    {luzAbajo > 0 ? <ellipse cx={540} cy={1500} rx={700} ry={500} fill="url(#hvGHaloT)" opacity={luzAbajo} /> : null}
    <Burbujas t={t} x0={-50} y0={500} w={1180} h={1100} n={18} />
  </g>
);

// Dentro de la yema: cueva color miel con capas concéntricas y gotitas de grasa
const FondoMiel: React.FC<{t: number; aprieta?: number}> = ({t, aprieta = 0}) => (
  <g>
    <rect x={-700} y={-500} width={2480} height={3000} fill="url(#hvGMiel)" />
    {Array.from({length: 8}, (_, i) => <circle key={i} cx={540} cy={1000} r={(260 + i * 150) * (1 - aprieta * 0.12)} fill="none" stroke="#FFE9A8" strokeWidth={26} opacity={0.14} />)}
    {Array.from({length: 14}, (_, i) => <circle key={i} cx={rnd(i, 21) * 1080 + Math.sin(t + i) * 20} cy={500 + rnd(i, 22) * 1100 + Math.cos(t * 0.8 + i) * 16} r={16 + rnd(i, 23) * 30} fill="url(#hvGGrasa)" opacity={0.75} />)}
    <path d={`M${-200 + aprieta * 140} 300 Q${120 + aprieta * 160} 1000 ${-200 + aprieta * 140} 1800 L-700 1800 L-700 300 Z`} fill="#6A2A02" opacity={0.6} />
    <path d={`M${1280 - aprieta * 140} 300 Q${960 - aprieta * 160} 1000 ${1280 - aprieta * 140} 1800 L1780 1800 L1780 300 Z`} fill="#6A2A02" opacity={0.6} />
    <Motas t={t} x0={0} y0={500} w={1080} h={1100} n={12} c="#FFF6D0" o={0.4} sem={5} />
  </g>
);

// Cocina de casa: fría a las ocho (calida 0) o dorada (calida 1). Reloj, ventana, azulejos y encimera
const Cocina: React.FC<{t: number; calida?: number; hora?: number}> = ({t, calida = 0, hora = 1}) => (
  <g>
    <rect x={-700} y={-500} width={2480} height={3000} fill="url(#hvLFria)" />
    <rect x={-700} y={-500} width={2480} height={3000} fill="url(#hvLCalida)" opacity={calida} />
    <rect x={660} y={470} width={380} height={440} rx={20} fill="url(#hvLCieloF)" />
    <rect x={660} y={470} width={380} height={440} rx={20} fill="url(#hvLCielo)" opacity={calida} />
    <g filter="url(#b8)"><ellipse cx={760} cy={880} rx={120} ry={60} fill="#5E8070" opacity={0.7} /><circle cx={950} cy={560} r={50} fill="#FFF8DA" opacity={0.4 + calida * 0.6} /></g>
    <rect x={660} y={470} width={380} height={440} rx={20} fill="none" stroke="#E8E4DA" strokeWidth={18} />
    <path d="M850 470 L850 910" stroke="#E8E4DA" strokeWidth={12} />
    <path d={`M660 480 L660 910 L-300 1800 L-500 1200 Z`} fill="url(#hvLRayo)" opacity={0.25 + calida * 0.6} />
    <Motas t={t} x0={0} y0={600} w={700} h={800} n={12} o={0.25 + calida * 0.4} sem={9} />
    <g transform="translate(250 640)">
      <circle r={120} fill="#F4EEDD" stroke="#3A3A44" strokeWidth={14} filter="url(#vDuro)" />
      {Array.from({length: 12}, (_, i) => <line key={i} x1={0} y1={-96} x2={0} y2={-82} stroke="#3A3A44" strokeWidth={6} transform={`rotate(${i * 30})`} />)}
      <line x1={0} y1={0} x2={0} y2={-56} stroke="#1C1C24" strokeWidth={12} strokeLinecap="round" transform={`rotate(${240 * hora})`} />
      <line x1={0} y1={0} x2={0} y2={-86} stroke="#1C1C24" strokeWidth={7} strokeLinecap="round" transform={`rotate(${360 * (1 - hora)})`} />
      <circle r={10} fill={TOM} />
    </g>
    {Array.from({length: 60}, (_, i) => { const c = i % 20, f = Math.floor(i / 20); return <rect key={i} x={-460 + c * 100} y={960 + f * 80} width={94} height={74} rx={6} fill="#E8F0F2" opacity={0.18 + calida * 0.08} />; })}
    <rect x={-700} y={1200} width={2480} height={1300} fill="url(#hvLMadera)" />
    <rect x={-700} y={1200} width={2480} height={1300} fill="#fff" filter="url(#madera)" opacity={0.45} />
    <rect x={-700} y={1200} width={2480} height={1300} fill="#1C2C40" opacity={0.35 * (1 - calida)} />
    <rect x={-700} y={1192} width={2480} height={26} fill="#FFE2B8" opacity={0.3 + calida * 0.4} />
  </g>
);

// Mesa con mantel de cuadros rojos frente a pared turquesa
const Mantel: React.FC<{t: number}> = ({t}) => (
  <g>
    <rect x={-700} y={-500} width={2480} height={3000} fill="url(#hvLPared)" />
    <ellipse cx={540} cy={900} rx={600} ry={420} fill="url(#hvGHalo)" opacity={0.5} />
    <Motas t={t} x0={0} y0={520} w={1080} h={700} n={12} sem={13} />
    <rect x={-700} y={1180} width={2480} height={1400} fill="#FFF4DE" />
    {Array.from({length: 26}, (_, i) => <rect key={`v${i}`} x={-700 + i * 100} y={1180} width={50} height={1400} fill={TOM} opacity={0.35} />)}
    {Array.from({length: 10}, (_, i) => <rect key={`h${i}`} x={-700} y={1180 + i * 100} width={2480} height={50} fill={TOM} opacity={0.35} />)}
    <rect x={-700} y={1180} width={2480} height={40} fill="#fff" opacity={0.4} />
  </g>
);

// Encimera vista desde arriba: tablones con veta y una mancha de sol
const Encimera: React.FC<{t: number}> = ({t}) => (
  <g>
    <rect x={-700} y={-500} width={2480} height={3000} fill="url(#hvLMadera)" />
    <rect x={-700} y={-500} width={2480} height={3000} fill="#fff" filter="url(#madera)" opacity={0.5} />
    {Array.from({length: 12}, (_, i) => <rect key={i} x={-700 + i * 220} y={-500} width={6} height={3000} fill="#4A230E" opacity={0.35} />)}
    <rect x={-700} y={-500} width={2480} height={1000} fill="#2A140A" opacity={0.35} />
    <ellipse cx={360} cy={760} rx={520} ry={420} fill="#FFE7B0" opacity={0.25} filter="url(#b22)" />
    <path d={`M-200 ${1500 + Math.sin(t) * 8} L1400 ${1300 + Math.sin(t) * 8} L1400 1460 L-200 1660 Z`} fill="#F4EEDD" opacity={0.9} />
    {[0, 1, 2].map((i) => <path key={i} d={`M-200 ${1530 + i * 40} L1400 ${1330 + i * 40}`} stroke={TURQ} strokeWidth={10} opacity={0.6} />)}
  </g>
);

// ───────────────────────── más piezas ─────────────────────────
// La amiga del omelette de claras: camiseta de rayas y melena
const Amiga: React.FC<{t: number; x: number; y: number; s?: number; boca?: Boca; mx?: number; my?: number; mI: P; mD: P; children?: React.ReactNode}> = ({t, x, y, s = 1, boca = 'feliz', mx = 0, my = 0, mI, mD, children}) => {
  const brazo = (h: P, m: P, l: number) => { const c = {x: (h.x + m.x) / 2 + l * 60, y: (h.y + m.y) / 2 + 40}; return `M${h.x} ${h.y} Q${c.x} ${c.y} ${m.x} ${m.y}`; };
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M-150 -250 C-190 -120 -180 40 -140 80 L140 80 C180 40 190 -120 150 -250 Z" fill="#5A2E1A" />
      <g filter="url(#hvVTela)"><path d="M-190 40 C-190 -10 -120 -30 0 -34 C120 -30 190 -10 190 40 L200 520 L-200 520 Z" fill="#F4EEDD" /></g>
      {[0, 1, 2, 3, 4, 5].map((i) => <rect key={i} x={-196} y={0 + i * 80} width={392} height={36} fill={TOM} opacity={0.9} />)}
      <rect x={-40} y={-90} width={80} height={70} fill="#B97A55" />
      <g filter="url(#hvVPiel)">
        <ellipse cx={0} cy={-210} rx={124} ry={134} fill="#D9A07A" />
      </g>
      <path d="M-134 -200 C-150 -330 -40 -372 20 -360 C110 -370 160 -300 136 -200 C120 -270 70 -300 10 -296 C-30 -280 -60 -250 -80 -270 C-100 -250 -120 -230 -134 -200 Z" fill="#5A2E1A" />
      <Cara t={t + 0.6} y={-200} s={0.62} mx={mx} my={my} boca={boca} sep={74} />
      <path d={brazo({x: -150, y: 10}, mI, -1)} stroke="#F4EEDD" strokeWidth={62} fill="none" strokeLinecap="round" />
      <path d={brazo({x: 150, y: 10}, mD, 1)} stroke="#F4EEDD" strokeWidth={62} fill="none" strokeLinecap="round" />
      {children}
      <circle cx={mI.x} cy={mI.y} r={36} fill="#D9A07A" />
      <circle cx={mD.x} cy={mD.y} r={36} fill="#D9A07A" />
    </g>
  );
};

const Cubo: React.FC<{x: number; y: number; s?: number; abre?: number}> = ({x, y, s = 1, abre = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <Sombra x={0} y={170} rx={160} ry={24} />
    <g filter="url(#vDuro)">
      <path d="M-120 -130 L120 -130 L100 165 L-100 165 Z" fill="url(#hvLAcero)" />
      <rect x={-130} y={-150} width={260} height={30} rx={10} fill="#4A5A64" />
    </g>
    {[-60, 0, 60].map((xx) => <path key={xx} d={`M${xx} -100 L${xx * 0.85} 140`} stroke="#2A343A" strokeWidth={8} opacity={0.5} />)}
    <ellipse cx={0} cy={-136} rx={112} ry={14} fill="#1A2226" />
    <g transform={`rotate(${-abre * 75} -130 -150)`}><rect x={-134} y={-178} width={268} height={30} rx={12} fill="#6A7A84" /></g>
  </g>
);

const Bascula: React.FC<{x: number; y: number; s?: number; valor: string; pop?: number}> = ({x, y, s = 1, valor, pop = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <Sombra x={0} y={70} rx={300} ry={30} />
    <g filter="url(#vDuro)">
      <rect x={-280} y={-40} width={560} height={110} rx={36} fill="#F4EEDD" />
      <ellipse cx={0} cy={-44} rx={250} ry={26} fill="#C9D2D8" />
    </g>
    <rect x={-110} y={-8} width={220} height={64} rx={12} fill="#14302A" />
    <g transform={`translate(0 40) scale(${1 + pop * 0.15})`}><Txt x={0} y={0} s={48} c="#9CFFB0">{valor}</Txt></g>
    <circle cx={190} cy={24} r={16} fill={TOM} />
  </g>
);

// Vaso de vidrio con contenido hasta "nivel" (0-1); children = lo que flota dentro
const Vaso: React.FC<{x: number; y: number; s?: number; nivel: number; relleno: string; children?: React.ReactNode; id: string}> = ({x, y, s = 1, nivel, relleno, children, id}) => {
  const top = 200 - nivel * 400;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <Sombra x={0} y={214} rx={180} ry={26} />
      <clipPath id={`hvVa${id}`}><path d="M-150 -210 L150 -210 L126 200 Q0 214 -126 200 Z" /></clipPath>
      <g clipPath={`url(#hvVa${id})`}>
        <rect x={-160} y={-220} width={320} height={440} fill="#fff" opacity={0.12} />
        <rect x={-160} y={top} width={320} height={420} fill={relleno} />
        <path d={`M-160 ${top} Q0 ${top + 14} 160 ${top}`} stroke="#fff" strokeWidth={6} fill="none" opacity={0.6} />
        {children}
      </g>
      <path d="M-150 -210 L150 -210 L126 200 Q0 214 -126 200 Z" fill="url(#hvLVidrio)" stroke="#E8FFFB" strokeWidth={6} opacity={0.9} />
      <ellipse cx={0} cy={-210} rx={150} ry={16} fill="none" stroke="#E8FFFB" strokeWidth={6} />
    </g>
  );
};

const Cofre: React.FC<{x: number; y: number; s?: number; abre?: number; brillo?: number}> = ({x, y, s = 1, abre = 1, brillo = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {brillo > 0 ? <circle cx={0} cy={-40} r={220} fill="url(#hvGHalo)" opacity={brillo} /> : null}
    <g filter="url(#vDuro)">
      <g transform={`rotate(${-abre * 70} -130 -20)`}><path d="M-130 -20 Q-130 -100 0 -100 Q130 -100 130 -20 Z" fill="#8A4A1E" /><path d="M-20 -100 L20 -100 L20 -20 L-20 -20 Z" fill="url(#hvGOro)" /></g>
      <rect x={-130} y={-20} width={260} height={130} rx={10} fill="#7A3E16" />
      <rect x={-130} y={10} width={260} height={22} fill="url(#hvGOro)" />
      <rect x={-20} y={-20} width={40} height={130} fill="url(#hvGOro)" />
    </g>
  </g>
);

const Corazon: React.FC<{x: number; y: number; s?: number; o?: number; c?: string}> = ({x, y, s = 1, o = 1, c = TOM}) => (
  <path d="M0 30 C-40 0 -40 -30 -20 -34 C-8 -36 0 -26 0 -20 C0 -26 8 -36 20 -34 C40 -30 40 0 0 30 Z" fill={c} opacity={o} transform={`translate(${x} ${y}) scale(${s})`} />
);

// Mitades de huevo duro sobre plato (para la foto)
const PlatoFoto: React.FC<{t: number}> = ({t}) => (
  <g>
    <ellipse cx={0} cy={20} rx={250} ry={180} fill="#F4F7F8" />
    <ellipse cx={0} cy={20} rx={200} ry={140} fill="#E6EEF0" />
    {[-1, 1].map((d) => (
      <g key={d} transform={`translate(${d * 90} 10) rotate(${d * 12})`}>
        <ellipse rx={80} ry={56} fill="#FFFDF6" stroke="#E2D8C4" strokeWidth={4} />
        <circle cx={d * 4} cy={2} r={34} fill="url(#hvGYema)" />
      </g>
    ))}
    {[0, 1, 2, 3, 4].map((i) => <ellipse key={i} cx={-30 + i * 16} cy={110 + (i % 2) * 8} rx={14} ry={7} fill="#4C9A40" transform={`rotate(${i * 40} ${-30 + i * 16} ${110})`} />)}
    <circle cx={60} cy={-90} r={4} fill="#3A2A20" /><circle cx={-50} cy={-80} r={3} fill="#3A2A20" />
  </g>
);

// Plato llano visto de frente (mostrador)
const PlatoLlano: React.FC<{x: number; y: number; rx?: number}> = ({x, y, rx = 380}) => (
  <g>
    <Sombra x={x} y={y + 30} rx={rx * 1.05} ry={rx * 0.14} />
    <g filter="url(#hvVPlato)"><ellipse cx={x} cy={y} rx={rx} ry={rx * 0.2} fill="url(#hvGPlato)" /></g>
    <ellipse cx={x} cy={y - 6} rx={rx * 0.78} ry={rx * 0.13} fill="#E6EEF0" />
  </g>
);

// ───────────────────────── escenas ─────────────────────────
// Plano general del gancho (se reutiliza en el último medio segundo del CTA)
const GanchoA: React.FC<{t: number; tSolo: number; tOjo: number}> = ({t, tSolo, tOjo}) => {
  const gri = prog(t, 0, 0.2), abre = easeOut(prog(t, 0.2, 0.5));
  const vierte = ease(prog(t, 0.22, 0.6)) * (1 - ease(prog(t, 0.85, 1.2)));
  const cae = easeIn(prog(t, 0.3, 0.68));
  const rb = Math.max(0, t - 0.68), yy = t < 0.68 ? lerp(900, 1240, cae) : 1240 - Math.abs(Math.sin(rb * 6.5)) * 150 * Math.max(0, 1 - rb / 1.1);
  const kc = back(prog(t, 0.34, 0.62));
  const ojo = t >= tOjo;
  const ex = lerp(540, 290, ease(prog(t, 0.25, 0.75)));
  const z = lerp(1.15, 1.2, prog(t, 0, 2)) + 0.08 * easeOut(prog(t, tOjo - 0.05, tOjo + 0.25));
  return (
    <Cam z={z} fx={ojo ? lerp(540, 440, easeOut(prog(t, tOjo - 0.05, tOjo + 0.25))) : 540} fy={1110}>
      <Desayuneria t={t} brillo={prog(t, tSolo, tSolo + 0.2)} />
      <Cartel x={850} y={760} s={0.72} r={Math.sin(t * 2) * 3} texto={['OMELETTE', 'SOLO CLARAS']} luz={prog(t, tSolo, tSolo + 0.15)} />
      <Chispa x={850} y={760} k={prog(t, tSolo, tSolo + 0.4)} s={2.4} />
      <Tenedor x={70} y={1460} s={1.1} r={-28} />
      <Tostada t={t} x={150} y={1360} s={0.95} r={-6} />
      <Taza t={t} x={940} y={1320} s={0.85} />
      <Sarten t={t} x={820} y={1560} s={0.9} r={-4} />
      <PlatoLlano x={560} y={1380} rx={360} />
      {vierte > 0 ? <path d={`M${ex + 40} 900 Q${ex + 120} 1000 560 ${lerp(900, 1320, vierte)}`} stroke="#B5F2EC" strokeWidth={46 * vierte} fill="none" strokeLinecap="round" opacity={0.85} /> : null}
      {kc > 0 ? <Clara t={t} x={560} y={1330} s={0.9 * kc} mx={0.4} my={-0.8} boca={t > 1.0 ? 'risa' : 'o'} /> : null}
      <Huevo t={t} x={ex} y={lerp(850, 880, ease(prog(t, 0.25, 0.75)))} s={1.3} r={abre * 28 * (1 - ease(prog(t, 0.9, 1.3)))} gafas grieta={gri} abre={abre} sq={golpe(t, 0.2, 0.3) + golpe(t, tOjo, 0.3)} boca={ojo ? 'o' : t > 0.8 ? 'feliz' : 'o'} mx={ojo ? 0 : 0.8} my={ojo ? 0 : 0.8} />
      {t > 0.3 ? <Yema t={t} x={lerp(ex + 40, 640, ease(prog(t, 0.3, 0.68)))} y={yy} s={0.8} rayos={prog(t, 0.7, 1.0)} sq={golpe(t, 0.68, 0.3)} boca={t > 0.75 ? 'risa' : 'o'} mx={-0.6} my={-0.3} /> : null}
      <Chispa x={640} y={1300} k={prog(t, 0.68, 1.0)} s={1.6} />
    </Cam>
  );
};

// e0 · «¿Desayunas solo claras? Ojo: ¡tiras proteína con la yema!»
const EscGancho: React.FC<E> = ({t, c}) => {
  const tSolo = c('solo'), tOjo = c('Ojo'), tTir = c('tiras'), tPro = c('proteína'), tYem = c('yema');
  if (t < tTir - 0.04) return <g><LuzDefs /><HvDefs /><GanchoA t={t} tSolo={tSolo} tOjo={tOjo} /><Vin /></g>;
  const tb = t - tTir;
  const u = ease(prog(tb, 0.12, 0.75));
  const yx = lerp(660, 840, u), yy = lerp(1110, 1215, u) - Math.sin(u * Math.PI) * 240;
  const fk = easeOut(prog(tb, 0, 0.2)) - 0.25 * ease(prog(tb, 0.5, 0.9));
  return (
    <g>
      <LuzDefs /><HvDefs />
      <Cam z={1.7} fx={640} fy={1180}><Desayuneria t={t} brillo={0.5} /></Cam>
      <rect x={0} y={0} width={1080} height={1920} fill="#06222A" opacity={0.18} />
      <Cam z={lerp(1.2, 1.27, prog(tb, 0, 1.5))} fx={560} fy={1170}>
        <PlatoLlano x={430} y={1330} rx={420} />
        <Clara t={t} x={420} y={1270} s={1.25} mx={0.9} my={-0.4} boca={tb > 0.4 ? 'risa' : 'feliz'} />
        <Cubo x={840} y={1440} s={1.1} abre={1} />
        <Tenedor x={lerp(-60, 470, fk)} y={1100} s={1.5} r={90} />
        <Yema t={t} x={yx} y={yy} s={lerp(1.35, 0.95, u)} r={u * 200} dentro={1} boca={t >= tYem ? 'risa' : 'o'} mx={-0.7} my={0.2} sq={golpe(t, tYem, 0.3)} brillo={golpe(t, tYem, 0.6)} />
        <g filter="url(#hvVBol)">
          {[0, 1, 2].map((i) => { const q = prog(t, tPro + i * 0.08, tPro + 0.6 + i * 0.08); return q > 0 ? <Bolita key={i} t={t} x={yx + (i - 1) * 90 * q} y={yy - 60 + q * 120 - Math.sin(q * Math.PI) * 140} s={0.9} r={q * 160 * (i - 1)} boca="o" my={-0.6} /> : null; })}
        </g>
        <Rot x={330} y={880} ax={yx - 40} ay={yy - 30} k={prog(t, tPro, tPro + 0.25)}>proteína</Rot>
        <Chispa x={840} y={1260} k={prog(tb, 0.75, 1.1)} s={1.6} />
      </Cam>
      <Vin />
    </g>
  );
};

// e1 · «Pesamos clara y yema: el ganador sorprende.»
const EscGolpe: React.FC<E> = ({t, d, c}) => {
  const tPes = c('Pesamos'), tCla = c('clara'), tYem = c('yema'), tGan = c('ganador'), tSor = c('sorprende');
  const B = t >= tGan - 0.05;
  const z = B ? lerp(1.32, 1.4, prog(t, tGan, d)) : lerp(1.0, 1.08, prog(t, 0, tGan));
  const tiembla = (k: number) => Math.sin(t * 40) * 9 * golpe(t, tPes, 0.6) + k;
  const giro = prog(t, tGan, tSor);
  const coronaX = 540 + Math.sin((t - tGan) * 10) * 250 * (1 - giro);
  return (
    <g>
      <LuzDefs /><HvDefs />
      <Cam z={z} fx={540} fy={B ? 1000 : 1060}>
        <rect x={-700} y={-500} width={2480} height={3000} fill="url(#hvLPared)" />
        <ellipse cx={540} cy={1000} rx={760} ry={640} fill="url(#hvGHalo)" opacity={0.7} />
        {Array.from({length: 12}, (_, i) => <circle key={i} cx={rnd(i, 51) * 1300 - 110 + Math.sin(t * 0.5 + i) * 14} cy={480 + rnd(i, 52) * 1100} r={30 + rnd(i, 53) * 60} fill="url(#gBok)" opacity={0.35} />)}
        <rect x={-700} y={1420} width={2480} height={1200} fill="url(#hvLMadera)" />
        <rect x={-700} y={1420} width={2480} height={1200} fill="#fff" filter="url(#madera)" opacity={0.45} />
        <Tostada t={t} x={90} y={1380} s={0.8} r={-10} />
        <Taza t={t} x={1000} y={1350} s={0.75} />
        <PlatoHondo x={540} y={1150}>
          <Piscina t={t} nivel={-40} />
          <Flotador x={-60} y={-46} s={0.7} r={-8} />
          <Cara t={t} x={-250} y={30} s={0.5} mx={B ? 0.6 : 1} my={-0.4} boca={t >= tSor ? 'risa' : 'feliz'} />
          <Yema t={t} x={260} y={-60} s={0.95} boca={t >= tSor ? 'o' : 'feliz'} mx={t >= tSor ? 1 : -0.8} my={t >= tSor ? -0.8 : 0} rayos={0.6} sq={golpe(t, tYem, 0.3)} />
        </PlatoHondo>
        {[{x: 330, y: 830, tp: tCla}, {x: 800, y: 790, tp: tYem}].map((q, i) => (
          <g key={i} transform={`translate(${q.x} ${q.y}) rotate(${tiembla(i * 6 - 3)}) scale(${back(prog(t, 0, 0.25)) * (1 + golpe(t, q.tp, 0.35) * 0.25)})`}>
            <path d="M0 110 L-24 60 L24 60 Z" fill={CREMA} />
            <circle r={78} fill={CREMA} filter="url(#vDuro)" />
            <Txt x={0} y={38} s={110} c={i ? '#D9720A' : '#1E8F98'}>?</Txt>
          </g>
        ))}
        {B ? <g>
          <Corona x={coronaX} y={640} s={1.1} r={Math.sin((t - tGan) * 14) * 20 * (1 - giro)} />
          <Chispa x={540} y={640} k={prog(t, tSor, tSor + 0.4)} s={2} />
        </g> : null}
      </Cam>
      <Vin />
    </g>
  );
};

const CajaHuevos: React.FC<{x: number; y: number; s?: number; r?: number}> = ({x, y, s = 1, r = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <g filter="url(#vMiga)"><rect x={-200} y={-140} width={400} height={280} rx={30} fill="#C9A27A" /></g>
    {Array.from({length: 6}, (_, i) => { const cx = -125 + (i % 3) * 125, cy = -62 + Math.floor(i / 3) * 124; return <g key={i}><circle cx={cx} cy={cy} r={54} fill="#A88058" />{i !== 2 && i !== 4 ? <ellipse cx={cx} cy={cy} rx={46} ry={52} fill="url(#hvGCas)" /> : null}</g>; })}
  </g>
);

// e2 · «Un huevo grande trae unos seis gramos de proteína.»
const EscSeis: React.FC<E> = ({t, c}) => {
  const tHue = c('huevo'), tGra = c('grande'), tSeis = c('seis'), tGr = c('gramos'), tPro = c('proteína');
  const B = t >= tSeis - 0.04;
  const sH = lerp(2.4, 1.4, back(prog(t, 0, tHue + 0.05))) + 0.18 * back(prog(t, tGra, tGra + 0.25));
  const pos: P[] = [0, 1, 2, 3, 4, 5].map((i) => { const a = (30 + i * 60) * Math.PI / 180; return {x: 540 + Math.cos(a) * 330, y: 1040 + Math.sin(a) * 320}; });
  return (
    <g>
      <LuzDefs /><HvDefs />
      <Cam z={B ? lerp(1.1, 1.14, prog(t, tSeis, 2.45)) : lerp(0.98, 1.02, prog(t, 0, tSeis))} fx={540} fy={B ? 1020 : 1000}>
        <Encimera t={t} />
        <CajaHuevos x={170} y={640} s={0.8} r={-8} />
        <Tenedor x={960} y={760} s={1.1} r={18} />
        <g transform="translate(900 1420) rotate(30)"><path d={H_SUP} fill="url(#hvGCas)" filter="url(#hvVHuevo)" transform="scale(0.6)" /></g>
        <g transform="translate(120 1430) rotate(-50)"><path d={H_INF} fill="url(#hvGCas)" transform="scale(0.55)" /></g>
        <Sombra x={540} y={1200} rx={200} ry={40} />
        <Huevo t={t} x={540} y={1040} s={sH} gafas sq={golpe(t, tHue + 0.05, 0.3) + golpe(t, tSeis, 0.3)} boca={B ? 'risa' : 'feliz'} mx={0} my={B ? -0.6 : 0} />
        <g filter="url(#hvVBol)">
          {pos.map((p, i) => { const k = back(prog(t, tSeis + i * 0.06, tSeis + 0.22 + i * 0.06)); return k > 0 ? <Bolita key={i} t={t} x={p.x} y={p.y} s={1.55 * k} saluda={prog(t, tPro, tPro + 0.2)} mx={(540 - p.x) / 400} my={(1040 - p.y) / 400} /> : null; })}
        </g>
      </Cam>
      {B ? (
        <g transform={`translate(540 600) scale(${back(prog(t, tSeis, tSeis + 0.25))})`}>
          <rect x={-170} y={-110} width={340} height={150} rx={40} fill="#2A1408" opacity={0.75} />
          <Txt x={0} y={14} s={130} c={MANT}>6 g</Txt>
        </g>
      ) : null}
      <Fuente x={540} y={1480} texto="USDA" k={prog(t, tGr, tGr + 0.25)} />
      <Vin />
    </g>
  );
};

// e3 · «La clara pesa treinta y tres gramos; la yema, diecisiete.»
const EscPeso: React.FC<E> = ({t, d, c}) => {
  const tCla = c('clara'), tTre = c('treinta'), tGr = c('gramos'), tLa = c('la', 1), tDie = c('diecisiete');
  const B = t >= tLa - 0.05;
  const v1 = Math.round(33 * prog(t, tTre, tGr)), v2 = Math.round(17 * prog(t, tLa + 0.15, tDie));
  return (
    <g>
      <LuzDefs /><HvDefs />
      <Cam z={B ? lerp(1.6, 1.68, prog(t, tLa, d)) : lerp(1.45, 1.55, prog(t, 0, tLa))} fx={540} fy={B ? 1150 : 1130}>
        <Mantel t={t} />
        <Taza t={t} x={830} y={1270} s={0.65} />
        <Tostada t={t} x={250} y={1300} s={0.7} r={8} />
        <Bascula x={540} y={1340} s={1.05} valor={`${B ? v2 : v1} g`} pop={golpe(t, B ? tDie : tGr, 0.35)} />
        {!B ? (
          <g>
            <Clara t={t} x={540} y={1180} s={lerp(0.9, 1.05, back(prog(t, tTre, tTre + 0.3)))} boca={t >= tGr ? 'risa' : 'feliz'} mx={0} my={0.8} />
            <Yema t={t} x={790} y={980} s={0.42} boca="o" mx={-1} my={0.6} />
          </g>
        ) : (
          <g>
            <ellipse cx={540} cy={1270} rx={150} ry={30} fill="#F4F7F8" filter="url(#hvVPlato)" />
            <Yema t={t} x={540} y={1180} s={lerp(1.05, 0.82, ease(prog(t, tDie, tDie + 0.3)))} boca={t >= tDie ? 'triste' : 'feliz'} mx={0} my={0.7} rayos={0.4} />
            <Clara t={t} x={270} y={1010} s={0.55} boca="risa" mx={1} my={0.4} flot={false} />
          </g>
        )}
      </Cam>
      <Chip x={540} y={640} texto={B ? '17 g' : '33 g'} k={B ? prog(t, tDie, tDie + 0.2) : prog(t, tGr, tGr + 0.2)} color={B ? MANT : TURQ} s={B ? 1.4 : 2.2} />
      <Vin />
    </g>
  );
};

// e4 · «¿Gana la clara? Falta mirar dentro.»
const EscGana: React.FC<E> = ({t, d, c}) => {
  const tGan = c('Gana'), tCla = c('clara'), tFal = c('Falta'), tMir = c('mirar'), tDen = c('dentro');
  const B = t >= tFal - 0.04;
  const baja = back(prog(t, tGan, tGan + 0.35));
  const hunde = ease(prog(t, tDen, d));
  const xs = Array.from({length: 25}, (_, i) => -300 + i * 70);
  const ola = xs.map((x, i) => `${i ? 'L' : 'M'}${x} ${(1000 + Math.sin(x * 0.012 + t * 3) * 14).toFixed(1)}`).join(' ');
  return (
    <g>
      <LuzDefs /><HvDefs />
      <Cam z={lerp(1.0, 1.06, prog(t, 0, d)) + hunde * 0.1} fx={540} fy={lerp(990, 1070, hunde)}>
        <rect x={-700} y={-500} width={2480} height={1600} fill="url(#hvLCielo)" />
        <rect x={-700} y={-500} width={2480} height={1000} fill="#0F3640" opacity={0.55} />
        {Array.from({length: 8}, (_, i) => <circle key={i} cx={rnd(i, 61) * 1200} cy={560 + rnd(i, 62) * 380} r={40 + rnd(i, 63) * 60} fill="url(#gBok)" opacity={0.5} />)}
        <g filter="url(#b8)"><rect x={-300} y={860} width={1700} height={80} fill="#E9F6F6" opacity={0.6} /></g>
        <clipPath id="hvAgua4"><path d={`${ola} L1400 2600 L-300 2600 Z`} /></clipPath>
        <g clipPath="url(#hvAgua4)"><FondoAgua t={t} luzAbajo={prog(t, tDen, tDen + 0.4)} /></g>
        <path d={ola} stroke="#E8FFFB" strokeWidth={10} fill="none" opacity={0.8} />
        <Yema t={t} x={910} y={975} s={0.42} boca="o" mx={-1} my={0} />
        <Clara t={t} x={500} y={995} s={1.6} pulgar={back(prog(t, 0.2, 0.45)) * (1 - prog(t, tFal, tFal + 0.2))} boca={t >= tMir ? 'o' : 'feliz'} mx={t >= tMir ? 0 : 0.2} my={t >= tMir ? 1 : -0.8} />
        {baja > 0 ? <Trofeo x={520} y={lerp(560, 740, baja)} s={1.1} r={Math.sin(t * 9) * 8 * (1 - prog(t, tCla + 0.4, tFal))} /> : null}
        <Chispa x={520} y={680} k={prog(t, tCla, tCla + 0.4)} s={2} />
        {B ? (
          <Lupa x={lerp(1300, 600, easeOut(prog(t, tFal, tFal + 0.3)))} y={1380} s={1.35} r={-20}>
            <g filter="url(#hvVBol)"><Bolita t={t} x={-30} y={10} s={0.9} boca="o" /><Bolita t={t} x={50} y={-40} s={0.6} /></g>
          </Lupa>
        ) : null}
      </Cam>
      <Vin />
    </g>
  );
};

// e5 · «La clara es casi toda agua, con tres gramos y medio de proteína.»
const EscAgua: React.FC<E> = ({t, d, c}) => {
  const tCasi = c('casi'), tAgua = c('agua'), tCon = c('con'), tTre = c('tres'), tGr = c('gramos'), tMed = c('medio'), tPro = c('proteína');
  const B = t >= tCon - 0.04;
  const n = 12 + Math.floor(22 * prog(t, tCasi - 0.3, tAgua + 0.2));
  const ola = Math.sin(t * 3) * 14 * prog(t, tAgua, tAgua + 0.3);
  const bols = [{x: 240, y: 820, t0: tTre}, {x: 830, y: 760, t0: tTre + 0.12}, {x: 300, y: 1350, t0: tGr}];
  return (
    <g>
      <LuzDefs /><HvDefs />
      <Cam z={B ? lerp(1.16, 1.2, prog(t, tCon, d)) : lerp(1.0, 1.08, prog(t, 0, tCon))} fx={540} fy={B ? 1060 : 1020}>
        <FondoAgua t={t} />
        <g opacity={B ? 0.6 : 1}>
          {Array.from({length: n}, (_, i) => { const k = back(prog(t, i < 10 ? 0 : tCasi - 0.3 + (i - 10) * 0.06, (i < 10 ? 0 : tCasi - 0.3 + (i - 10) * 0.06) + 0.2)); return <Gota key={i} t={t} x={60 + rnd(i, 71) * 960 + ola * (i % 2 ? 1 : -1)} y={660 + rnd(i, 72) * 860 + Math.sin(t * 2 + i) * 10} s={(1.2 + rnd(i, 73) * 0.7) * (i < 10 ? 1 : k)} r={Math.sin(t * 2 + i) * 10} boca={i % 5 === 0 ? 'risa' : 'feliz'} />; })}
        </g>
        {!B ? <Rot x={540} y={720} ax={60 + rnd(3, 71) * 960} ay={660 + rnd(3, 72) * 860 - 20} k={prog(t, tAgua, tAgua + 0.25)}>agua</Rot> : null}
        {B ? (
          <g filter="url(#hvVBol)">
            {bols.map((b, i) => { const k = back(prog(t, b.t0, b.t0 + 0.22)); return k > 0 ? <Bolita key={i} t={t} x={b.x} y={b.y + Math.sin(t * 2 + i) * 10} s={1.7 * k} saluda={prog(t, tPro, tPro + 0.2)} boca={t >= tPro ? 'o' : 'feliz'} mx={i === 1 ? -0.6 : 0.6} /> : null; })}
            {t >= tMed - 0.05 ? <Bolita t={t} x={800} y={1300} s={1.7 * back(prog(t, tMed - 0.05, tMed + 0.2))} medio boca="o" mx={-0.5} /> : null}
          </g>
        ) : null}
        {B ? <Rot x={560} y={820} ax={830} ay={730} k={prog(t, tPro, tPro + 0.25)}>proteína</Rot> : null}
      </Cam>
      {B ? <Chip x={540} y={1470} texto="3,6 g" k={prog(t, tGr, tGr + 0.2)} color={MANT} s={1.7} /> : null}
      <Vin />
    </g>
  );
};

// e6 · «¿Y la yema, tan chiquita? ¡Ahí está lo raro!»
const EscChiquita: React.FC<E> = ({t, d, c}) => {
  const tYem = c('yema'), tChi = c('chiquita'), tAhi = c('Ahí'), tRar = c('raro');
  const B = t >= tAhi - 0.04;
  const enc = back(prog(t, tChi, tChi + 0.3));
  const sY = B ? lerp(0.95, 1.05, back(prog(t, tAhi, tAhi + 0.3))) : lerp(1.5, 0.85, enc);
  const z = B ? lerp(1.55, 1.95, easeIn(prog(t, tAhi, d))) : lerp(1.0, 1.05, prog(t, 0, tAhi));
  return (
    <g>
      <LuzDefs /><HvDefs />
      <Cam z={z} fx={540} fy={B ? 1050 : 1060}>
        <rect x={-700} y={-500} width={2480} height={3000} fill="#164C55" />
        {Array.from({length: 120}, (_, i) => { const cc = i % 12, f = Math.floor(i / 12); return <rect key={i} x={-480 + cc * 170} y={300 + f * 170} width={160} height={160} rx={14} fill={(cc + f) % 2 ? '#2A7A80' : '#22666E'} />; })}
        <ellipse cx={360} cy={700} rx={600} ry={400} fill="#FFE7B0" opacity={0.18} filter="url(#b22)" />
        <Tenedor x={110} y={1420} s={1.2} r={-12} />
        <Tostada t={t} x={930} y={1480} s={0.8} r={20} />
        <Sombra x={560} y={1120} rx={520} ry={500} o={0.6} />
        <g filter="url(#hvVPlato)"><circle cx={540} cy={1060} r={480} fill="url(#hvGPlato)" /></g>
        <circle cx={540} cy={1060} r={380} fill="#EEF4F5" />
        <path d={blob(320, 12, 3, 0.25)} transform="translate(540 1060)" fill="url(#hvGClara)" filter="url(#hvVClara)" />
        <Cara t={t} x={330} y={1000} s={0.42} boca={t >= tChi ? 'risa' : 'feliz'} mx={1} my={0} />
        {t >= tChi ? <path d="M250 930 Q290 900 330 925" stroke={TINTA2} strokeWidth={8} fill="none" strokeLinecap="round" /> : null}
        <Yema t={t} x={560} y={1070} s={sY} alza={ease(prog(t, tYem, tYem + 0.25))} rayos={B ? 1 : 0.5} boca={t >= tChi && !B ? 'o' : B ? 'risa' : 'feliz'} mx={t >= tYem && !B ? -0.8 : 0} my={0} dentro={prog(t, tRar, d) * 0.9} sq={golpe(t, tChi, 0.3)} />
      </Cam>
      {B ? (
        <g transform={`translate(860 700) rotate(12) scale(${back(prog(t, tAhi, tAhi + 0.25)) * (1 + golpe(t, tRar, 0.3) * 0.2)})`}>
          <path d="M-26 -150 L26 -150 L16 40 L-16 40 Z" fill="url(#hvGOro)" filter="url(#vDuro)" />
          <circle cx={0} cy={90} r={28} fill="url(#hvGOro)" filter="url(#vDuro)" />
        </g>
      ) : null}
      <Vin />
    </g>
  );
};

// e7 · «¡La yema guarda casi tres gramos en solo diecisiete!»
const EscDentro: React.FC<E> = ({t, d, c}) => {
  const tGua = c('guarda'), tCasi = c('casi'), tTre = c('tres'), tGr = c('gramos'), tEn = c('en'), tSolo = c('solo'), tDie = c('diecisiete');
  const B = t >= tEn - 0.04;
  const ap = ease(prog(t, tSolo - 0.1, tSolo + 0.3));
  const esp = 116 * (1 - 0.14 * ap);
  const pos: P[] = [];
  for (let f = -5; f <= 5; f++) for (let k = -4; k <= 4; k++) { const x = (k + (f % 2 ? 0.5 : 0)) * esp, y = f * esp * 0.87; if ((x / 440) ** 2 + (y / 420) ** 2 < (1 - 0.12 * ap) ** 2) pos.push({x: 540 + x, y: 1130 + y}); }
  const brilla = [pos.length >> 1, (pos.length >> 1) - 1, (pos.length >> 1) + 4];
  const tB = [tCasi, tCasi + 0.13, tTre];
  return (
    <g>
      <LuzDefs /><HvDefs />
      <Cam z={B ? lerp(0.92, 0.96, prog(t, tEn, d)) : lerp(1.18, 1.12, prog(t, 0, tEn))} fx={540} fy={1040}>
        <FondoMiel t={t} aprieta={ap} />
        {brilla.map((j, i) => pos[j] && t >= tB[i] ? <circle key={`h${i}`} cx={pos[j].x} cy={pos[j].y} r={90} fill="url(#hvGHalo)" opacity={0.9} /> : null)}
        <g filter="url(#hvVBol)">
          {pos.map((p, i) => <Bolita key={i} t={t} x={p.x + Math.sin(t * 3 + i) * 4} y={p.y + Math.cos(t * 3 + i) * 4} s={1.4 * (brilla.includes(i) && t >= tB[brilla.indexOf(i)] ? 1.12 + golpe(t, tB[brilla.indexOf(i)], 0.3) * 0.2 : 1) * back(prog(t, -0.2 + i * 0.012, 0.05 + i * 0.012))} boca={ap > 0.3 ? 'o' : i % 4 === 0 ? 'risa' : 'feliz'} saluda={i === 3 ? 1 : 0} mx={Math.sin(i) * 0.8} my={Math.cos(i) * 0.6} />)}
        </g>
      </Cam>
      <Rot x={290} y={560} ax={430} ay={B ? 760 : 700} k={prog(t, tGua, tGua + 0.25)}>proteína</Rot>
      <Chip x={790} y={560} texto="2,7 g" k={prog(t, tGr, tGr + 0.2)} color={MANT} s={1.5} />
      <Chip x={540} y={1490} texto="en 17 g" k={prog(t, tDie, tDie + 0.2)} color={CREMA} s={1.5} />
      <Vin />
    </g>
  );
};

// e8 · «Gramo a gramo, la yema lleva más proteína que la clara.»
const EscGramo: React.FC<E> = ({t, d, c}) => {
  const tG1 = c('Gramo'), tG2 = c('gramo'), tYem = c('yema'), tLle = c('lleva'), tMas = c('más'), tCla = c('clara');
  const iguala = ease(prog(t, tG1, tG2));
  const salta = (i: number) => Math.abs(Math.sin((t - tYem) * 9 + i)) * 50 * (t >= tYem ? Math.max(0, 1 - (t - tYem) / 1.4) : 0);
  const z = lerp(1.0, 1.08, ease(prog(t, tLle, tLle + 0.4)));
  return (
    <g>
      <LuzDefs /><HvDefs />
      <Cam z={z} fx={lerp(540, 620, ease(prog(t, tLle, tLle + 0.4)))} fy={1040}>
        <clipPath id="hvIzq"><rect x={-700} y={-500} width={1240} height={3000} /></clipPath>
        <clipPath id="hvDer"><rect x={540} y={-500} width={1300} height={3000} /></clipPath>
        <g clipPath="url(#hvIzq)"><FondoAgua t={t} /></g>
        <g clipPath="url(#hvDer)"><FondoMiel t={t} /></g>
        <rect x={532} y={-500} width={16} height={3000} fill="#FFF4DE" />
        <Clara t={t} x={250} y={720} s={0.5} boca={t >= tCla ? 'o' : 'feliz'} mx={0.8} my={0.4} flot={false} />
        <Yema t={t} x={820} y={700} s={0.7} boca={t >= tMas ? 'risa' : 'feliz'} mx={-0.4} my={0.6} rayos={prog(t, tMas, tMas + 0.3)} sq={golpe(t, tMas, 0.3)} />
        <Vaso id="i" x={290} y={1070} s={0.95} nivel={lerp(0.45, 0.72, iguala)} relleno="url(#hvGClara)">
          <g filter="url(#hvVBol)">{[[-60, 40], [50, 90], [-20, 150], [70, -10]].map(([x, y], i) => <Bolita key={i} t={t} x={x} y={y} s={0.65} boca={t >= tCla ? 'o' : 'feliz'} />)}</g>
        </Vaso>
        <Vaso id="d" x={790} y={1070} s={0.95} nivel={lerp(1.0, 0.72, iguala)} relleno="url(#hvGYema)">
          <g filter="url(#hvVBol)">{[[-70, 30], [0, 10], [70, 40], [-40, 110], [40, 120], [0, 170]].map(([x, y], i) => <Bolita key={i} t={t} x={x} y={y - salta(i)} s={0.65} boca={t >= tYem ? 'risa' : 'feliz'} saluda={t >= tYem ? 1 : 0} />)}</g>
        </Vaso>
        <Chip x={290} y={1350} texto="10 g" k={prog(t, tG1, tG1 + 0.2)} color={CREMA} s={1.2} />
        <Chip x={790} y={1350} texto="10 g" k={prog(t, tG2, tG2 + 0.2)} color={CREMA} s={1.2} />
        <Chip x={290} y={1470} texto="1,1 g" k={prog(t, tMas, tMas + 0.2)} color={TURQ} s={1.0} />
        <Chip x={790} y={1470} texto="1,6 g" k={prog(t, tMas, tMas + 0.2)} color={MANT} s={1.45} />
        <Chispa x={540} y={1070} k={prog(t, tG2, tG2 + 0.4)} s={1.6} c="#fff" />
      </Cam>
      <Vin />
    </g>
  );
};

// e9 · «Las claras son la piscina; la yema, el tesoro que tiras.»
const EscTesoro: React.FC<E> = ({t, d, c}) => {
  const tPis = c('piscina'), tLa = c('la', 1), tTes = c('tesoro'), tTir = c('tiras');
  const B = t >= tLa - 0.04;
  if (!B) {
    return (
      <g>
        <LuzDefs /><HvDefs />
        <Cam z={lerp(1.05, 1.14, prog(t, 0, tLa))} fx={540} fy={1060}>
          <Cocina t={t} calida={0.35} hora={1} />
          <Taza t={t} x={880} y={1290} s={0.8} />
          <Tenedor x={150} y={1380} s={1.1} r={-30} />
          <Sarten t={t} x={300} y={1500} s={0.9} r={-6} />
          <Tostada t={t} x={860} y={1460} s={0.8} r={12} />
          <Cubo x={900} y={1080} s={0.55} abre={0.3} />
          <Omelette t={t} x={520} y={1200} s={1.35} boca={t >= tPis ? 'o' : 'triste'} agua={ease(prog(t, tPis, tPis + 0.3))} />
          <Chispa x={520} y={1100} k={prog(t, tPis, tPis + 0.4)} s={2} c="#E8FFFB" />
        </Cam>
        <Vin />
      </g>
    );
  }
  const cae = easeIn(prog(t, tTir - 0.1, tTir + 0.18));
  const yy = lerp(860, 1250, cae) + Math.sin(t * 4) * 8 * (1 - cae);
  return (
    <g>
      <LuzDefs /><HvDefs />
      <Cam z={lerp(1.3, 1.36, prog(t, tLa, d))} fx={600} fy={1150}>
        <Cocina t={t} calida={0.35} hora={1} />
      </Cam>
      <Omelette t={t} x={180} y={1330} s={0.7} boca="o" agua={1} />
      <Cofre x={560} y={yy + 40} s={1.05} abre={ease(prog(t, tTes, tTes + 0.25))} brillo={prog(t, tTes, tTes + 0.2) * (1 - cae)} />
      <Yema t={t} x={560} y={yy - 30} s={0.75} boca={t >= tTir ? 'o' : 'feliz'} mx={0.3} my={-0.6} rayos={0.6 * (1 - cae)} />
      {[0, 1, 2, 3, 4].map((i) => <Chispa key={i} x={560 + Math.cos(i * 1.3) * 200} y={yy - 40 + Math.sin(i * 1.3) * 140} k={prog(t, tTes + i * 0.05, tTes + 0.45 + i * 0.05)} s={1.1} />)}
      <Cubo x={560} y={1390} s={1.35} abre={1} />
      <Chispa x={560} y={1200} k={prog(t, tTir + 0.15, tTir + 0.5)} s={2} />
      <Vin />
    </g>
  );
};

// Móvil sencillo en la mano (para mandar el reel)
const Telefono: React.FC<{t: number; x: number; y: number; s?: number; r?: number; pulso?: number}> = ({t, x, y, s = 1, r = 0, pulso = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <path d="M-200 700 Q-160 400 -60 200" stroke="#3E5C9A" strokeWidth={110} fill="none" strokeLinecap="round" />
    <rect x={-150} y={-280} width={300} height={560} rx={44} fill="#141A1E" filter="url(#vDuro)" />
    <rect x={-132} y={-260} width={264} height={520} rx={30} fill="#F7F3E8" />
    <rect x={-132} y={-260} width={264} height={80} rx={30} fill={K.camiseta} />
    <rect x={-100} y={-140} width={190} height={110} rx={22} fill="#DDF5E8" />
    <Yema t={t} x={-10} y={-86} s={0.36} />
    <rect x={-110} y={20} width={150} height={60} rx={22} fill="#E6E1D2" />
    <g transform={`translate(70 190) scale(${1 + pulso * 0.3})`}><circle r={44} fill={K.camiseta} /><path d="M-16 -18 L22 0 L-16 18 L-10 0 Z" fill="#fff" /></g>
    <circle cx={-150} cy={140} r={46} fill="url(#hvGPiel)" />
    <circle cx={150} cy={60} r={30} fill="url(#hvGPiel)" />
  </g>
);

// e10 · «Mándaselo a quien pide el omelette de solo claras.»
const EscEnvia: React.FC<E> = ({t, d, c}) => {
  const tMan = c('Mándaselo'), tOme = c('omelette'), tSolo = c('solo'), tCla = c('claras');
  return (
    <g>
      <LuzDefs /><HvDefs />
      <Cam z={lerp(1.12, 1.2, prog(t, 0, d))} fx={720} fy={1060}>
        <Desayuneria t={t} brillo={0.3} />
        <Persona t={t} x={720} y={1170} s={0.9} amiga boca={t >= tCla ? 'risa' : t >= tOme ? 'o' : 'feliz'} mx={t < tOme ? -0.6 : -0.2} my={t < tOme ? 0.2 : -0.6} mI={{x: -190, y: 100}} mD={{x: 200, y: 100}} />
        <Omelette t={t} x={720} y={1340} s={0.72} boca={t >= tOme ? 'risa' : 'feliz'} />
        <Chispa x={720} y={1300} k={prog(t, tOme, tOme + 0.4)} s={1.6} />
        <Taza t={t} x={1060} y={1320} s={0.7} />
      </Cam>
      <Telefono t={t} x={230} y={1300} s={0.95} r={-12} pulso={golpe(t, tMan, 0.4)} />
      <EnvioVuela t={t} t0={tMan + 0.05} t1={tOme - 0.05} de={{x: 260, y: 1180}} a={{x: 700, y: 760}} alto={300} s0={1} s1={0.8} rotulo="solo claras" tRotulo={tSolo} rotuloPos={{x: 700, y: 600}}>
        <g><rect x={-120} y={-80} width={240} height={160} rx={36} fill="#fff" stroke={K.camiseta} strokeWidth={8} /><Yema t={t} x={0} y={0} s={0.5} boca="risa" /></g>
      </EnvioVuela>
      <Vin />
    </g>
  );
};

// e11 · «Hoy, ponle una yema a tus claras.»
const EscPonle: React.FC<E> = ({t, d, c}) => {
  const tPon = c('ponle'), tYem = c('yema'), tCla = c('claras');
  const cae = easeIn(prog(t, tPon - 0.2, tYem));
  return (
    <g>
      <LuzDefs /><HvDefs />
      <Cam z={lerp(1.0, 1.06, prog(t, 0, d))} fx={540} fy={1000} rot={-2}>
        <Encimera t={t + 3} />
        <g transform="translate(190 620)"><circle r={190} fill="#2E3A42" filter="url(#vDuro)" /><circle r={160} fill="url(#hvLAcero)" /><rect x={170} y={-20} width={240} height={40} rx={18} fill="#2A2026" /></g>
        <Tostada t={t} x={900} y={640} s={0.85} r={14} />
        <Tenedor x={950} y={1260} s={1.1} r={12} />
        <g transform="translate(160 1440) rotate(-30)"><path d={H_SUP} fill="url(#hvGCas)" transform="scale(0.55)" /></g>
        <Sombra x={560} y={1110} rx={400} ry={380} o={0.5} />
        <g filter="url(#hvVPlato)"><circle cx={540} cy={1040} r={360} fill="#F4EEDD" /></g>
        <circle cx={540} cy={1040} r={300} fill="#E3EEEE" />
        <path d={blob(270, 12, 7, 0.18, t * 2)} transform="translate(540 1040)" fill="url(#hvGClara)" filter="url(#hvVClara)" />
        {t >= tYem ? [0, 1, 2].map((i) => { const q = prog(t, tYem + i * 0.12, tYem + 0.7 + i * 0.12); return q > 0 && q < 1 ? <circle key={i} cx={590} cy={1060} r={120 + q * 160} fill="none" stroke="#fff" strokeWidth={10} opacity={(1 - q) * 0.8} /> : null; }) : null}
        <Cara t={t} x={400} y={980} s={0.42} boca={t >= tCla ? 'risa' : 'feliz'} mx={0.8} my={-0.3} />
        {t >= tCla ? [0, 1, 2].map((i) => { const q = prog(t, tCla + i * 0.1, tCla + 0.6 + i * 0.1); return q > 0 ? <Corazon key={i} x={330 + i * 90} y={900 - q * 220} s={1.2} o={1 - q} /> : null; }) : null}
        <Sombra x={590} y={1100} rx={90 + cae * 60} ry={30} o={cae} />
        {t >= tPon - 0.2 ? <Yema t={t} x={590} y={1060} s={lerp(3.0, 1.0, cae)} boca={t >= tYem ? 'risa' : 'o'} mx={0} my={0.5} rayos={prog(t, tYem, tYem + 0.3)} sq={golpe(t, tYem, 0.3)} /> : null}
        <Chispa x={590} y={1060} k={prog(t, tYem, tYem + 0.4)} s={2.6} />
      </Cam>
      <Vin />
    </g>
  );
};

const Libreta: React.FC<{x: number; y: number; s?: number; tachas: number[]}> = ({x, y, s = 1, tachas}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <g filter="url(#vDuro)"><rect x={-200} y={-100} width={400} height={200} rx={14} fill="#FFFDF2" /></g>
    {[0, 1, 2, 3].map((i) => <line key={i} x1={-180} x2={180} y1={-56 + i * 46} y2={-56 + i * 46} stroke="#9CC9E0" strokeWidth={3} />)}
    {['33 + 17', '3,6 + 2,7', '¿= ?'].map((l, i) => <g key={i}><Txt x={-170} y={-24 + i * 50} s={42} c="#2A3A5A" a="start" w={700}>{l}</Txt>{tachas[i] > 0 ? <line x1={-176} y1={-38 + i * 50} x2={-176 + 300 * tachas[i]} y2={-38 + i * 50} stroke={TOM} strokeWidth={8} strokeLinecap="round" /> : null}</g>)}
  </g>
);

// e12 · «Son las ocho, pesas claras y yemas, sumas a mano y te rindes.»
const EscProblema: React.FC<E> = ({t, d, c}) => {
  const tOch = c('ocho'), tPes = c('pesas'), tCla = c('claras'), tYem = c('yemas'), tSum = c('sumas'), tMan = c('mano'), tRin = c('rindes');
  const B = t >= tSum - 0.04;
  const cae = ease(prog(t, tRin, tRin + 0.3));
  const escribe = t < tRin ? Math.sin(t * 14) * 18 : 0;
  const val = t >= tYem ? '17 g' : t >= tCla ? '33 g' : '0 g';
  const lapiz = <g transform={`rotate(${-30 + cae * 80})`}><rect x={-8} y={-110} width={16} height={110} fill={MANT} /><path d="M-8 0 L8 0 L0 22 Z" fill="#3A2A20" /></g>;
  return (
    <g>
      <LuzDefs /><HvDefs />
      <Cam z={B ? lerp(1.32, 1.4, prog(t, tSum, d)) : lerp(1.0, 1.06, prog(t, 0, tSum))} fx={B ? 600 : 540} fy={B ? 1150 : 1020}>
        <Cocina t={t} hora={t >= tOch ? 1 : 1.015} />
        <Chispa x={250} y={640} k={prog(t, tOch, tOch + 0.35)} s={1.8} c="#CFE8FF" />
        <Persona t={t} x={640} y={1190} s={0.88} pijama boca={t >= tRin ? 'triste' : t >= tPes && t < tSum ? 'o' : 'triste'} mx={B ? -0.2 : t >= tPes ? -0.9 : 0} my={0.7} cae={cae} mI={{x: -170, y: 285}} mD={{x: 60 + escribe, y: lerp(265, 320, cae)}} enManoD={lapiz}>
          <Libreta x={-23} y={300} s={1.14} tachas={[prog(t, tSum, tSum + 0.25), prog(t, tSum + 0.3, tSum + 0.55), prog(t, tMan + 0.1, tMan + 0.35)]} />
        </Persona>
        <Bascula x={200} y={1300} s={0.62} valor={val} pop={golpe(t, tCla, 0.3) + golpe(t, tYem, 0.3)} />
        <g transform="translate(200 1240)">{[0, 1, 2].map((i) => <path key={i} d={H_INF} transform={`translate(${-60 + i * 60} ${-20 - (i % 2) * 20}) rotate(${i * 30 - 30}) scale(0.32)`} fill="url(#hvGCas)" />)}</g>
        <Taza t={t} x={930} y={1280} s={0.7} vapor={false} />
        <g transform="translate(900 1420) rotate(8)"><rect x={-80} y={-110} width={160} height={220} rx={20} fill="#3A4A54" filter="url(#vDuro)" /><rect x={-60} y={-90} width={120} height={50} rx={8} fill="#9CFFB0" />{Array.from({length: 9}, (_, i) => <rect key={i} x={-60 + (i % 3) * 44} y={-26 + Math.floor(i / 3) * 40} width={32} height={30} rx={6} fill="#C9D2D8" />)}</g>
      </Cam>
      <Vin />
    </g>
  );
};

// e13 · «Con Caluru fotografías tu plato, ves calorías estimadas, y desayunas tranquilo.»
const EscCaluru: React.FC<E> = ({t, d, c}) => {
  const tCal = c('Caluru'), tFot = c('fotografías'), tCa = c('calorías'), tDes = c('desayunas'), tTra = c('tranquilo');
  const B = t >= tDes - 0.06;
  const res = [{etiqueta: 'Huevo grande', valor: '72 kcal'}, {etiqueta: 'Proteína', valor: '6,3 g', color: K.menta}];
  const pantalla = (tt: number) => <PantallaFoto t={tt} tFoto={tFot} tRes={tCa} plato={<PlatoFoto t={tt} />} resultados={res} />;
  if (!B) {
    return (
      <g>
        <LuzDefs /><HvDefs />
        <Cam z={lerp(1.0, 1.05, prog(t, 0, tDes))} fx={540} fy={1000}>
          <Cocina t={t} calida={1} />
          <ellipse cx={560} cy={1000} rx={560} ry={700} fill="url(#hvGHalo)" opacity={0.6} />
          <Huevo t={t} x={150} y={1400} s={0.8} gafas boca={t >= tCa ? 'risa' : 'o'} mx={1} my={-0.6} sq={golpe(t, tCa, 0.3)} />
          <Yema t={t} x={860} y={1440} s={0.75} boca={t >= tCa ? 'risa' : 'o'} mx={-1} my={-0.6} rayos={prog(t, tCa, tCa + 0.3)} />
          <path d="M120 2000 Q200 1600 300 1380" stroke={K.camisetaOsc} strokeWidth={110} fill="none" strokeLinecap="round" />
          <Movil id="hv13" x={560} y={990} s={0.8} r={-2} sub="Foto del plato" brillo={golpe(t, tCal, 0.5)}>{pantalla(t)}</Movil>
          <circle cx={300} cy={1380} r={50} fill="url(#hvGPiel)" />
          <Chispa x={560} y={700} k={prog(t, tFot, tFot + 0.35)} s={3} c="#fff" />
        </Cam>
        <Vin />
      </g>
    );
  }
  return (
    <g>
      <LuzDefs /><HvDefs />
      <Cam z={lerp(1.0, 1.05, prog(t, tDes, d))} fx={540} fy={1030}>
        <Cocina t={t} calida={1} />
        <Persona t={t} x={400} y={1200} s={0.92} boca={t >= tTra ? 'risa' : 'feliz'} mx={0.3} my={-0.2} mI={{x: -150, y: 160}} mD={{x: 120, y: 40}} enManoD={<g transform="translate(40 -20) scale(0.6)"><Taza t={t} x={0} y={0} /></g>} />
        <g transform="translate(830 1160) scale(0.36) rotate(6)"><Movil id="hv13b" x={0} y={0} sub="Foto del plato">{pantalla(t + 10)}</Movil></g>
        <PlatoLlano x={660} y={1480} rx={230} />
        <g transform="translate(660 1440) scale(0.5)"><PlatoFoto t={t} /></g>
        <Huevo t={t} x={160} y={1450} s={0.4} gafas boca="risa" mx={0.6} my={-0.8} />
        <Chispa x={400} y={900} k={prog(t, tTra, tTra + 0.4)} s={2} />
      </Cam>
      <Vin />
    </g>
  );
};

// e14 · «Si tienes iPhone, comenta APP y te envío Caluru.»
const EscCTA: React.FC<E> = ({t, d, c}) => {
  const tIph = c('iPhone'), tCom = c('comenta'), tApp = c('APP'), tEnv = c('envío'), tCal = c('Caluru');
  const fin = prog(t, d - 0.5, d - 0.3);
  const k = lerp(0.9, 1, back(prog(t, 0, 0.25))) * (1 + golpe(t, tApp, 0.35) * 0.08);
  return (
    <g>
      <LuzDefs /><HvDefs />
      <rect x={-100} y={-100} width={1280} height={2120} fill="url(#hvGVerde)" />
      {Array.from({length: 10}, (_, i) => <circle key={i} cx={rnd(i, 81) * 1080} cy={500 + rnd(i, 82) * 1100} r={40 + rnd(i, 83) * 70} fill="url(#gBok)" opacity={0.18} />)}
      <Motas t={t} x0={0} y0={500} w={1080} h={1100} n={14} c="#CFFFE6" o={0.4} sem={17} />
      <g transform={`translate(250 1175) rotate(${-8 + (1 - easeOut(prog(t, tIph - 0.1, tIph + 0.3))) * 40}) scale(0.31)`} opacity={prog(t, tIph - 0.15, tIph + 0.05)}>
        <Movil id="hv14" x={0} y={0} sub="Foto del plato" brillo={golpe(t, tIph, 0.5)}><PlatoFoto t={t} /></Movil>
      </g>
      <TarjetaCaluru t={t} t0={tEnv} x={660} y={1150} s={0.8} desde="derecha" />
      <g transform={`translate(540 800) scale(${k})`}>
        <path d="M-330 150 L-330 240 L-240 150 Z" fill={CREMA} />
        <rect x={-430} y={-160} width={860} height={320} rx={60} fill={CREMA} filter="url(#vDuro)" />
        <Txt x={-380} y={-96} s={46} c="#6B7C72" a="start" w={700}>Comenta</Txt>
        <g transform="translate(-300 40)"><circle r={86} fill="#fff" /><Yema t={t} x={0} y={0} s={0.62} boca="risa" /></g>
        <Txt x={-170} y={110} s={210} c={K.camisetaOsc} a="start" ls={10}>APP</Txt>
      </g>
      {[0, 1, 2, 3, 4].map((i) => { const q = prog(t, tApp + i * 0.08, tApp + 0.9 + i * 0.08); return q > 0 && q < 1 ? <Corazon key={i} x={300 + i * 120} y={990 - q * 420} s={1.3} o={1 - q} /> : null; })}
      <Yema t={t} x={190} y={1440} s={0.95} boca={t >= tCal ? 'risa' : 'feliz'} mx={0.6} my={-1} rayos={0.7} sq={golpe(t, tApp, 0.3)} />
      <Huevo t={t} x={540} y={1470} s={0.72} gafas boca={t >= tCal ? 'risa' : 'feliz'} mx={0} my={-1} sq={golpe(t, tCal, 0.3)} />
      <Clara t={t} x={830} y={1470} s={0.6} boca={t >= tCal ? 'risa' : 'feliz'} mx={-0.4} my={-1} flot={false} />
      <Chispa x={660} y={1150} k={prog(t, tCal, tCal + 0.4)} s={2.2} />
      {fin > 0 ? <g opacity={fin}><LuzDefs /><GanchoA t={1.3} tSolo={0.52} tOjo={1.42} /></g> : null}
      {fin > 0 ? <g transform="translate(540 1500)" opacity={fin}><rect x={-190} y={-70} width={380} height={140} rx={50} fill={CREMA} /><Txt x={0} y={36} s={100} c={K.camisetaOsc} ls={6}>APP</Txt></g> : null}
      <Vin />
    </g>
  );
};

export const tramos: Tramo[] = [
  {de: 0, a: 0, C: EscGancho},
  {de: 1, a: 1, C: EscGolpe},
  {de: 2, a: 2, C: EscSeis},
  {de: 3, a: 3, C: EscPeso},
  {de: 4, a: 4, C: EscGana},
  {de: 5, a: 5, C: EscAgua},
  {de: 6, a: 6, C: EscChiquita},
  {de: 7, a: 7, C: EscDentro},
  {de: 8, a: 8, C: EscGramo},
  {de: 9, a: 9, C: EscTesoro},
  {de: 10, a: 10, C: EscEnvia},
  {de: 11, a: 11, C: EscPonle},
  {de: 12, a: 12, C: EscProblema},
  {de: 13, a: 13, C: EscCaluru},
  {de: 14, a: 14, C: EscCTA},
];
