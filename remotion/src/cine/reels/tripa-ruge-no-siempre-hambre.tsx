import React from 'react';
import {Cam, Txt, Fuente, back, clamp, ease, easeIn, easeOut, golpe, lerp, prog, rnd, E, P, Tramo} from '../base';
import {LuzDefs, Vol, G, Sombra, Vaho, Vin, Fondo, Cara, blob, Rot, Boca} from '../luz';
import {Movil, PantallaPlan, MiniReel, EnvioVuela, ComentarioAPP} from '../kit';

// ═══ «Tu tripa ruge… ¿y no es hambre?» · mundo: el salón de fiesta vacío de tu estómago, que barre Barri, la ola ═══

const MisDefs: React.FC = () => (
  <defs>
    <Vol id="tqEst" b={16} s="#7A1230" so={0.5} lo={0.55} e={0.55} ex={28} />
    <Vol id="tqOla" b={12} s="#9A5200" so={0.45} lo={0.7} e={0.85} ex={18} />
    <Vol id="tqMenta" b={8} s="#0E5A44" so={0.5} lo={0.55} e={0.6} ex={24} />
    <Vol id="tqNar" b={14} s="#8A3A08" so={0.5} lo={0.6} e={0.7} ex={22} />
    <Vol id="tqPiel" b={12} s="#7A3A22" so={0.42} lo={0.4} e={0.25} ex={20} />
    <Vol id="tqTela" b={10} s="#14244E" so={0.5} lo={0.25} e={0.12} ex={20} tex={['0.05', 2]} />
    <Vol id="tqVidrio" b={8} s="#2A6A9A" so={0.35} lo={0.8} e={1} ex={30} />
    <Vol id="tqLoza" b={10} s="#5A6A7A" so={0.4} lo={0.6} e={0.7} ex={30} />
    <G id="tqGEst" c={[[0, '#FFC9D3'], [0.45, '#F58BA0'], [1, '#C2405E']]} />
    <G id="tqGOla" c={[[0, '#FFF6C4'], [0.4, '#FFD650'], [1, '#E8900E']]} />
    <G id="tqGMenta" c={[[0, '#F0FFF8'], [0.45, '#93EBCB'], [1, '#2E9C7C']]} />
    <G id="tqGNar" c={[[0, '#FFE6B8'], [0.45, '#FFA43C'], [1, '#D2580E']]} />
    <G id="tqGAire" c={[[0, '#FFFFFF', 0.95], [0.5, '#CFEFFF', 0.6], [1, '#5FB0E8', 0.85]]} />
    <G id="tqGAgua" c={[[0, '#F4FDFF', 0.9], [0.5, '#9FDCF5', 0.65], [1, '#2F8FC8', 0.9]]} />
    <G id="tqGMiga" c={[[0, '#FBE2A8'], [0.5, '#E2A85C'], [1, '#A8622A']]} />
    <G id="tqGPiel" c={[[0, '#FFE4CC'], [0.6, '#F2C29A'], [1, '#D49670']]} />
    <G id="tqHalo" cx="50%" cy="50%" r="50%" c={[[0, '#FFD27A', 0.7], [0.5, '#FFB040', 0.25], [1, '#FFB040', 0]]} />
    <G id="tqHaloF" cx="50%" cy="50%" r="50%" c={[[0, '#CFF2FF', 0.75], [0.5, '#7FCBFF', 0.25], [1, '#7FCBFF', 0]]} />
    <G id="tqHaloR" cx="50%" cy="50%" r="50%" c={[[0, '#FFB0C0', 0.6], [1, '#FF7090', 0]]} />
    <G id="tqHaloV" cx="50%" cy="50%" r="50%" c={[[0, '#D8FFE8', 0.7], [1, '#7CF0C0', 0]]} />
    <G id="tqCafe" cx="45%" cy="40%" r="60%" c={[[0, '#A8683A'], [0.7, '#5A2E14'], [1, '#3A1A08']]} />
    <G id="tqLozaG" c={[[0, '#FFFFFF'], [0.7, '#EEF1F4'], [1, '#B9C3CC']]} />
    <linearGradient id="tqMesaOf" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#8FA6B8" /><stop offset="0.5" stopColor="#5E7489" /><stop offset="1" stopColor="#34485C" /></linearGradient>
    <linearGradient id="tqPared" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3E0A22" /><stop offset="0.45" stopColor="#8E2448" /><stop offset="1" stopColor="#CC5878" /></linearGradient>
    <linearGradient id="tqSuelo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#F59AAE" /><stop offset="1" stopColor="#A8324F" /></linearGradient>
    <linearGradient id="tqTubo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8A2244" /><stop offset="0.5" stopColor="#F08CA2" /><stop offset="1" stopColor="#7A1A3A" /></linearGradient>
    <linearGradient id="tqMadera" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8A5A34" /><stop offset="1" stopColor="#4A2A14" /></linearGradient>
    <radialGradient id="tqAbd" cx="50%" cy="55%" r="75%"><stop offset="0" stopColor="#C2466A" /><stop offset="0.6" stopColor="#6A1432" /><stop offset="1" stopColor="#2A0414" /></radialGradient>
    <radialGradient id="tqNoche" cx="72%" cy="50%" r="85%"><stop offset="0" stopColor="#3A6AA2" /><stop offset="0.55" stopColor="#17305A" /><stop offset="1" stopColor="#070F22" /></radialGradient>
    <radialGradient id="tqCalida" cx="55%" cy="45%" r="85%"><stop offset="0" stopColor="#FFCB86" /><stop offset="0.55" stopColor="#C27034" /><stop offset="1" stopColor="#3A1A10" /></radialGradient>
    <radialGradient id="tqCerebro" cx="50%" cy="50%" r="75%"><stop offset="0" stopColor="#FFC6D6" /><stop offset="0.6" stopColor="#B85E92" /><stop offset="1" stopColor="#3E1640" /></radialGradient>
    <radialGradient id="tqVerde" cx="50%" cy="45%" r="80%"><stop offset="0" stopColor="#5FD39A" /><stop offset="0.55" stopColor="#1E7A52" /><stop offset="1" stopColor="#08301E" /></radialGradient>
    <radialGradient id="tqMist" cx="50%" cy="55%" r="70%"><stop offset="0" stopColor="#30478A" /><stop offset="0.6" stopColor="#101C44" /><stop offset="1" stopColor="#03081A" /></radialGradient>
    <linearGradient id="tqAguaL" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#CFF2FF" stopOpacity="0.9" /><stop offset="1" stopColor="#3A9AD8" stopOpacity="0.85" /></linearGradient>
    <linearGradient id="tqRayo" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#FFE6B0" stopOpacity="0.35" /><stop offset="1" stopColor="#FFE6B0" stopOpacity="0" /></linearGradient>
  </defs>
);

// ───────────────────────── utilidades ─────────────────────────
const rotP = (p: P, a: number, o: P = {x: 0, y: 0}): P => { const r = (a * Math.PI) / 180, co = Math.cos(r), si = Math.sin(r), dx = p.x - o.x, dy = p.y - o.y; return {x: o.x + dx * co - dy * si, y: o.y + dx * si + dy * co}; };
const temb = (t: number, k: number, i = 0, a = 6): P => ({x: Math.sin(t * 53 + i * 7) * a * k, y: Math.cos(t * 47 + i * 3) * a * k});

const Estrella: React.FC<{x: number; y: number; k: number; s?: number; c?: string}> = ({x, y, k, s = 1, c = '#FFF3B0'}) => {
  if (k <= 0 || k >= 1) return null;
  const e = Math.sin(k * Math.PI);
  return <path d="M0 -40 L10 -10 L40 0 L10 10 L0 40 L-10 10 L-40 0 L-10 -10 Z" transform={`translate(${x} ${y}) rotate(${k * 90}) scale(${s * e})`} fill={c} />;
};

// Texto gritado con sombra (siempre por debajo de y 430)
const Grito: React.FC<{x: number; y: number; s: number; k: number; txt: string; r?: number; c?: string; t?: number; vib?: number; o?: number}> = ({x, y, s, k, txt, r = 0, c = '#FFB23C', t = 0, vib = 0, o = 1}) => {
  if (k <= 0) return null;
  const j = temb(t, vib, x);
  return (
    <g transform={`translate(${x + j.x} ${y + j.y}) rotate(${r}) scale(${back(k)})`} opacity={o}>
      <Txt x={0} y={s * 0.06 + 8} s={s} c="#2A0610">{txt}</Txt>
      <Txt x={0} y={0} s={s} c={c}>{txt}</Txt>
    </g>
  );
};

// ───────────────────────── personajes ─────────────────────────
const ESTO = 'M-110 -170 C-190 -110 -220 20 -170 110 C-120 200 40 220 140 160 C220 110 230 20 190 -30 C150 -70 90 -50 60 -10 C30 30 -20 20 -40 -30 C-55 -70 -40 -130 -20 -180 Z';
// El estómago: J rosa con esófago arriba y salida a la derecha. apr = se aprieta (contracción)
const Estomago: React.FC<{t: number; x: number; y: number; s?: number; r?: number; boca?: Boca; mx?: number; my?: number; apr?: number; rubor?: number; hueco?: boolean}> = ({t, x, y, s = 1, r = 0, boca = 'feliz', mx = 0, my = 0, apr = 0, rubor = 0, hueco = false}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s * (1 - 0.1 * apr)} ${s * (1 + 0.06 * apr)})`}>
    <g filter="url(#tqEst)">
      <path d="M-66 -150 C-70 -220 -58 -270 -48 -330" stroke="#E07890" strokeWidth={66} fill="none" strokeLinecap="round" />
      <path d="M190 -14 C240 6 256 56 252 110" stroke="#E07890" strokeWidth={50} fill="none" strokeLinecap="round" />
      <path d={ESTO} fill="url(#tqGEst)" />
    </g>
    {hueco ? <path d={ESTO} transform="translate(6 14) scale(0.84)" fill="#5A0C28" opacity={0.8} /> : null}
    {[0, 1, 2, 3].map((i) => <path key={i} d={`M${-160 + i * 8} ${30 + i * 36} C${-80} ${10 + i * 40} ${60} ${60 + i * 30} ${170 - i * 20} ${20 + i * 30}`} stroke="#FFD9E0" strokeWidth={7} fill="none" opacity={hueco ? 0.18 : 0.32} strokeLinecap="round" />)}
    <path d="M-150 -60 C-160 -110 -120 -150 -90 -160" stroke="#fff" strokeWidth={12} fill="none" opacity={0.45} strokeLinecap="round" />
    {rubor > 0 ? <g opacity={rubor}><ellipse cx={-62} cy={128} rx={34} ry={18} fill="#FF4F6E" opacity={0.6} /><ellipse cx={82} cy={128} rx={34} ry={18} fill="#FF4F6E" opacity={0.6} /></g> : null}
    <Cara t={t} x={10} y={70} s={0.55} mx={mx} my={my} boca={boca} />
  </g>
);

const OLA = 'M-160 70 C-150 0 -110 -90 -20 -120 C60 -145 140 -110 160 -50 C175 -5 150 25 115 20 C85 15 80 -20 55 -20 C25 -20 30 30 70 70 Z';
// Barri: la ola dorada de limpieza, con casco de barrendero y escoba (o linterna)
const Barri: React.FC<{t: number; x: number; y: number; s?: number; r?: number; boca?: Boca; mx?: number; my?: number; barre?: number; escoba?: boolean; linterna?: number; casco?: boolean}> = ({t, x, y, s = 1, r = 0, boca = 'feliz', mx = 0.3, my = 0, barre = 0, escoba = true, linterna = 0, casco = true}) => {
  const piv: P = {x: 150, y: -80};
  const m1 = rotP({x: 140, y: -120}, barre, piv), m2 = rotP({x: 162, y: -40}, barre, piv);
  const ondea = Math.sin(t * 5) * 4;
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
      <Sombra x={0} y={78} rx={190} ry={22} />
      <g filter="url(#tqOla)"><path d={OLA} fill="url(#tqGOla)" transform={`skewX(${ondea * 0.6})`} /></g>
      <path d="M-120 20 C-90 0 -40 10 0 40 M-130 55 C-80 35 -20 45 40 62" stroke="#FFF2B0" strokeWidth={8} fill="none" opacity={0.6} strokeLinecap="round" />
      {[[140, -72, 16], [162, -42, 13], [132, 12, 14], [100, 8, 11], [66, -22, 12], [40, -128, 12], [96, -128, 10], [-60, -110, 10]].map(([a, b, rr], i) => <circle key={i} cx={a + Math.sin(t * 6 + i) * 2} cy={b + Math.cos(t * 5 + i) * 2} r={rr} fill="#FFFDF2" opacity={0.92} />)}
      {[0, 1, 2].map((i) => { const q = (t * 1.4 + i / 3) % 1; return <circle key={`g${i}`} cx={175 + q * 40} cy={-60 - q * 50 + i * 10} r={7 * (1 - q)} fill="#FFFDF2" opacity={0.8 * (1 - q)} />; })}
      {casco ? (
        <g transform="rotate(-8 -25 -112)">
          <path d="M-85 -106 C-85 -172 35 -172 35 -106 Z" fill="#FF7A1A" />
          <path d="M-60 -150 C-40 -165 -10 -166 8 -158" stroke="#FFC28A" strokeWidth={7} fill="none" strokeLinecap="round" />
          <rect x={-102} y={-114} width={156} height={16} rx={8} fill="#E55A0A" />
          <rect x={-35} y={-170} width={20} height={14} rx={5} fill="#FFE070" />
        </g>
      ) : null}
      <Cara t={t} x={-30} y={-12} s={0.42} mx={mx} my={my} boca={boca} />
      {escoba ? (
        <g>
          <g transform={`translate(${piv.x} ${piv.y}) rotate(${barre})`}>
            <path d="M-12 -90 L22 150" stroke="#B5763A" strokeWidth={14} strokeLinecap="round" />
            <rect x={-6} y={140} width={56} height={18} rx={6} fill="#C0392B" transform="rotate(8 22 150)" />
            <path d="M-12 156 L62 156 L84 214 L-30 214 Z" fill="#E8C060" />
            {[0, 1, 2, 3, 4, 5].map((i) => <path key={i} d={`M${-6 + i * 13} 160 L${-22 + i * 20} 212`} stroke="#B88A30" strokeWidth={4} />)}
          </g>
          <path d={`M70 -20 Q120 -70 ${m1.x} ${m1.y}`} stroke="#E8900E" strokeWidth={14} fill="none" strokeLinecap="round" />
          <path d={`M80 20 Q130 0 ${m2.x} ${m2.y}`} stroke="#E8900E" strokeWidth={14} fill="none" strokeLinecap="round" />
          <circle cx={m1.x} cy={m1.y} r={14} fill="#FFD650" /><circle cx={m2.x} cy={m2.y} r={14} fill="#FFD650" />
        </g>
      ) : null}
      {linterna > 0 ? (
        <g>
          <path d="M250 -60 L1100 -420 L1100 380 Z" fill="#FFE6A0" opacity={0.18 * linterna} />
          <circle cx={230} cy={-40} r={110} fill="url(#tqHalo)" opacity={linterna} />
          <path d="M80 10 Q160 -10 212 -40" stroke="#E8900E" strokeWidth={14} fill="none" strokeLinecap="round" />
          <rect x={200} y={-80} width={56} height={76} rx={14} fill="#FFE9A8" stroke="#6A4A20" strokeWidth={8} />
          <path d="M210 -82 C210 -116 246 -116 246 -82" stroke="#6A4A20" strokeWidth={7} fill="none" />
          <circle cx={212} cy={-40} r={14} fill="#FFD650" />
        </g>
      ) : null}
    </g>
  );
};

// Miga de pan con carita
const Miga: React.FC<{t: number; x: number; y: number; s?: number; r?: number; i?: number; boca?: Boca; mx?: number; my?: number}> = ({t, x, y, s = 1, r = 0, i = 0, boca = 'o', mx = 0, my = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <g filter="url(#vMiga)"><path d={blob(62, 9, i + 3, 0.42)} fill="url(#tqGMiga)" /></g>
    {[0, 1, 2, 3, 4].map((k) => <ellipse key={k} cx={(rnd(k, i + 9) - 0.5) * 70} cy={(rnd(k, i + 19) - 0.5) * 60} rx={5} ry={3.5} fill="#9A5A22" opacity={0.55} />)}
    <Cara t={t + i * 0.7} x={0} y={-12} s={0.24} sep={66} mx={mx} my={my} boca={boca} />
  </g>
);

// Bacteria verde menta con flagelos y bracitos
const Bacteria: React.FC<{t: number; x: number; y: number; s?: number; r?: number; i?: number; boca?: Boca; mx?: number; my?: number; brazos?: number}> = ({t, x, y, s = 1, r = 0, i = 0, boca = 'o', mx = 0, my = 0, brazos = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    {[0, 1, 2].map((k) => <path key={k} d={`M-62 ${-10 + k * 12} q-20 ${Math.sin(t * 9 + k + i) * 14} -40 0 t-40 0`} stroke="#4FBF9A" strokeWidth={5} fill="none" strokeLinecap="round" />)}
    <path d={`M-30 -26 Q${-48 + brazos * 10} ${-60 - brazos * 20} ${-40 + brazos * 6} ${-74 - brazos * 18}`} stroke="#3AA888" strokeWidth={8} fill="none" strokeLinecap="round" />
    <path d={`M30 -26 Q${48 - brazos * 10} ${-60 - brazos * 20} ${40 - brazos * 6} ${-74 - brazos * 18}`} stroke="#3AA888" strokeWidth={8} fill="none" strokeLinecap="round" />
    <g filter="url(#tqMenta)"><rect x={-66} y={-36} width={132} height={72} rx={36} fill="url(#tqGMenta)" /></g>
    {[0, 1, 2].map((k) => <circle key={k} cx={-40 + k * 38} cy={22} r={5} fill="#2E9C7C" opacity={0.5} />)}
    <Cara t={t + i} x={0} y={-12} s={0.22} sep={70} mx={mx} my={my} boca={boca} />
  </g>
);

// Burbuja de aire y gota de líquido, con carita
const Burbuja: React.FC<{t: number; x: number; y: number; s?: number; i?: number; boca?: Boca; mx?: number; my?: number; brillo?: number}> = ({t, x, y, s = 1, i = 0, boca = 'feliz', mx = 0, my = 0, brillo = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {brillo > 0 ? <circle r={110} fill="url(#tqHaloF)" opacity={brillo} /> : null}
    <circle r={66} fill="url(#tqGAire)" stroke="#E8F8FF" strokeWidth={5} />
    <path d="M-40 -30 Q-30 -48 -8 -52" stroke="#fff" strokeWidth={9} fill="none" strokeLinecap="round" />
    <Cara t={t + i * 0.5} x={0} y={-4} s={0.24} sep={64} mx={mx} my={my} boca={boca} />
  </g>
);
const GOTA = 'M0 -78 C26 -40 54 -8 54 26 C54 58 30 80 0 80 C-30 80 -54 58 -54 26 C-54 -8 -26 -40 0 -78 Z';
const Gota: React.FC<{t: number; x: number; y: number; s?: number; r?: number; i?: number; boca?: Boca; mx?: number; my?: number}> = ({t, x, y, s = 1, r = 0, i = 0, boca = 'risa', mx = 0, my = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <g filter="url(#tqVidrio)"><path d={GOTA} fill="url(#tqGAgua)" /></g>
    <path d="M-30 -2 Q-28 -26 -12 -42" stroke="#fff" strokeWidth={8} fill="none" opacity={0.8} strokeLinecap="round" />
    <Cara t={t + i * 0.3} x={0} y={18} s={0.22} sep={62} mx={mx} my={my} boca={boca} />
  </g>
);

// Grelina: hormona naranja con forma de campana. bate = ángulo del badajo y del vaivén
const CAMP = 'M-95 70 C-95 -10 -75 -105 0 -110 C75 -105 95 -10 95 70 C110 74 122 84 122 96 L-122 96 C-122 84 -110 74 -95 70 Z';
const Grelina: React.FC<{t: number; x: number; y: number; s?: number; vaiven?: number; boca?: Boca; mx?: number; my?: number; cuerda?: number}> = ({t, x, y, s = 1, vaiven = 0, boca = 'feliz', mx = 0, my = 0, cuerda = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {cuerda > 0 ? <path d={`M0 -140 L0 ${-140 - cuerda}`} stroke="#6A3A1A" strokeWidth={10} /> : null}
    <g transform={`rotate(${vaiven} 0 -140)`}>
      <circle cx={0} cy={-128} r={20} fill="none" stroke="#B8701A" strokeWidth={9} />
      <g transform={`rotate(${-vaiven * 0.8} 0 90)`}><path d="M0 90 L0 116" stroke="#8A4A10" strokeWidth={8} /><circle cx={0} cy={124} r={24} fill="#C8701A" /></g>
      <g filter="url(#tqNar)"><path d={CAMP} fill="url(#tqGNar)" /></g>
      <path d="M-60 -50 C-56 -80 -36 -96 -14 -100" stroke="#FFF0D0" strokeWidth={10} fill="none" opacity={0.6} strokeLinecap="round" />
      <path d="M-104 84 L104 84" stroke="#B8500E" strokeWidth={6} opacity={0.6} />
      <Cara t={t} x={0} y={-12} s={0.46} mx={mx} my={my} boca={boca} />
    </g>
  </g>
);

// Taza de café vista desde arriba, con carita de espuma (latte art). temb = tiembla
const Taza: React.FC<{t: number; x: number; y: number; s?: number; r?: number; tb?: number; i?: number; boca?: Boca; cara?: boolean; salta?: number}> = ({t, x, y, s = 1, r = 0, tb = 0, i = 0, boca = 'feliz', cara = false, salta = 0}) => {
  const j = temb(t, tb, i, 9);
  return (
    <g transform={`translate(${x + j.x} ${y + j.y - salta * 40}) rotate(${r + j.x * 0.6}) scale(${s * (1 + salta * 0.15)})`}>
      <ellipse cx={14} cy={18 + salta * 30} rx={118} ry={110} fill="#0A1520" opacity={0.3} />
      <g filter="url(#tqLoza)">
        <circle r={112} fill="url(#tqLozaG)" />
        <rect x={74} y={-20} width={70} height={40} rx={20} fill="#F4F6F8" />
        <circle r={78} fill="#FAFBFC" />
      </g>
      <circle r={62} fill="url(#tqCafe)" />
      {tb > 0 ? [0, 1, 2].map((k) => <circle key={k} r={14 + ((t * 2 + k / 3) % 1) * 46} fill="none" stroke="#D8A878" strokeWidth={3} opacity={0.6 * (1 - ((t * 2 + k / 3) % 1)) * clamp(tb)} />) : null}
      {cara ? <Cara t={t + i} x={0} y={-14} s={0.2} sep={66} mx={0} my={0} boca={boca} /> : <path d="M-20 -10 C-10 -30 10 -30 20 -10 C10 10 -10 10 -20 -10 Z" fill="#E8C49A" opacity={0.7} />}
    </g>
  );
};

// Reloj de pared. h y m en horas y minutos (las agujas giran). icono: platito en lugar de números
const Reloj: React.FC<{x: number; y: number; R: number; h: number; m: number; golpeK?: number}> = ({x, y, R, h, m, golpeK = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${1 + golpeK * 0.08})`}>
    <circle cx={8} cy={12} r={R + 12} fill="#000" opacity={0.25} />
    <g filter="url(#vDuro)"><circle r={R + 14} fill="#B8742E" /></g>
    <circle r={R} fill="#FFF8EA" />
    {Array.from({length: 12}, (_, i) => { const a = (i / 12) * Math.PI * 2; return <line key={i} x1={Math.sin(a) * R * 0.82} y1={-Math.cos(a) * R * 0.82} x2={Math.sin(a) * R * 0.94} y2={-Math.cos(a) * R * 0.94} stroke="#3A2416" strokeWidth={i % 3 ? 5 : 10} strokeLinecap="round" />; })}
    <line x1={0} y1={0} x2={Math.sin((h / 12) * Math.PI * 2) * R * 0.5} y2={-Math.cos((h / 12) * Math.PI * 2) * R * 0.5} stroke="#2A1710" strokeWidth={14} strokeLinecap="round" />
    <line x1={0} y1={0} x2={Math.sin((m / 60) * Math.PI * 2) * R * 0.78} y2={-Math.cos((m / 60) * Math.PI * 2) * R * 0.78} stroke="#C0392B" strokeWidth={8} strokeLinecap="round" />
    <circle r={12} fill="#2A1710" />
    <path d={`M${-R * 0.6} ${-R * 0.5} Q${-R * 0.3} ${-R * 0.85} ${R * 0.1} ${-R * 0.82}`} stroke="#fff" strokeWidth={10} fill="none" opacity={0.5} strokeLinecap="round" />
  </g>
);

// Persona (de cintura para arriba): una cabeza, dos brazos; el derecho puede subir a rascarse la cabeza
type Gesto = 'duda' | 'alivio' | 'susto';
const Persona: React.FC<{t: number; x: number; y: number; s?: number; gesto?: Gesto; rasca?: number; mx?: number; frio?: number}> = ({t, x, y, s = 1, gesto = 'duda', rasca = 0, mx = 0, frio = 0}) => {
  const k = clamp(rasca);
  const hR: P = {x: lerp(170, 96, k), y: lerp(392, -222, k)};
  const eR: P = {x: lerp(186, 250, k), y: lerp(220, -20, k)};
  const q = (t + 0.4) % 3.1, parp = q < 0.12 ? 0.15 : 1;
  const resp = Math.sin(t * 2.2) * 3;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M-140 40 Q-186 220 -170 380" stroke="#3F62A8" strokeWidth={58} fill="none" strokeLinecap="round" />
      <circle cx={-170} cy={394} r={30} fill="#EDB990" />
      <g filter="url(#tqTela)"><path d="M-150 50 C-150 5 -110 -12 -55 -16 L55 -16 C110 -12 150 5 150 50 L170 760 L-170 760 Z" fill={frio > 0.5 ? '#4E78C8' : '#5B80CC'} /></g>
      {[-100, -50, 50, 100].map((xx) => <path key={xx} d={`M${xx} -6 L${xx * 1.1} 760`} stroke="#9DBBF2" strokeWidth={10} opacity={0.45} />)}
      <path d="M0 60 L0 760" stroke="#3F62A8" strokeWidth={6} />
      {[130, 230, 330].map((yy) => <circle key={yy} cx={0} cy={yy} r={9} fill="#F4EEDD" />)}
      <rect x={-34} y={-72} width={68} height={76} rx={22} fill="#DCA67E" />
      <path d="M-58 -16 L0 62 L58 -16 L36 -16 L0 30 L-36 -16 Z" fill="#3F62A8" />
      <g transform={`translate(0 ${resp})`}>
        <circle cx={-108} cy={-150} r={22} fill="#E8B48C" /><circle cx={108} cy={-150} r={22} fill="#E8B48C" />
        <g filter="url(#tqPiel)"><circle cx={0} cy={-160} r={112} fill="url(#tqGPiel)" /></g>
        <path d="M-116 -146 C-130 -268 130 -284 116 -146 C110 -204 72 -230 10 -226 C-20 -206 -60 -214 -80 -224 C-100 -204 -110 -180 -116 -146 Z" fill="#3A2418" />
        <path d="M-60 -246 C-20 -262 40 -260 70 -244" stroke="#6A4A34" strokeWidth={8} fill="none" opacity={0.6} strokeLinecap="round" />
        <circle cx={-70} cy={-112} r={22} fill="url(#gMejilla)" /><circle cx={70} cy={-112} r={22} fill="url(#gMejilla)" />
        {[-1, 1].map((d) => (
          <g key={d} transform={`translate(${d * 42} -156) scale(1 ${parp})`}>
            <ellipse rx={19} ry={23} fill="#fff" stroke="#1C100B" strokeWidth={4} />
            <circle cx={mx * 7} cy={2} r={12} fill="#1C100B" /><circle cx={mx * 7 - 4} cy={-4} r={4} fill="#fff" />
          </g>
        ))}
        {gesto === 'duda' ? <g><path d="M-62 -198 L-22 -190" stroke="#2A1710" strokeWidth={8} strokeLinecap="round" /><path d="M22 -196 L62 -214" stroke="#2A1710" strokeWidth={8} strokeLinecap="round" /><path d="M-24 -94 Q-10 -104 4 -96 Q16 -88 26 -98" stroke="#5A1A12" strokeWidth={7} fill="none" strokeLinecap="round" /></g> : null}
        {gesto === 'susto' ? <g><path d="M-62 -204 Q-42 -218 -22 -206" stroke="#2A1710" strokeWidth={8} fill="none" strokeLinecap="round" /><path d="M22 -206 Q42 -218 62 -204" stroke="#2A1710" strokeWidth={8} fill="none" strokeLinecap="round" /><ellipse cx={0} cy={-90} rx={14} ry={18} fill="#5A1A12" /></g> : null}
        {gesto === 'alivio' ? <g><path d="M-62 -196 Q-42 -206 -22 -198" stroke="#2A1710" strokeWidth={8} fill="none" strokeLinecap="round" /><path d="M22 -198 Q42 -206 62 -196" stroke="#2A1710" strokeWidth={8} fill="none" strokeLinecap="round" /><path d="M-36 -106 Q0 -60 36 -106 Z" fill="#7A2418" /><path d="M-22 -100 L22 -100 L18 -92 L-18 -92 Z" fill="#fff" /></g> : null}
        <path d="M-6 -132 Q2 -122 10 -132" stroke="#B87A56" strokeWidth={5} fill="none" strokeLinecap="round" />
      </g>
      <path d={`M140 40 Q${eR.x} ${eR.y} ${hR.x} ${hR.y}`} stroke="#3F62A8" strokeWidth={58} fill="none" strokeLinecap="round" />
      <circle cx={hR.x} cy={hR.y} r={31} fill="#EDB990" />
    </g>
  );
};

// ───────────────────────── objetos ─────────────────────────
const Huevos: React.FC<{x: number; y: number}> = ({x, y}) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-80} y={-10} width={160} height={40} rx={8} fill="#B9AE9A" />
    {[-50, 0, 50].map((xx) => <g key={xx}><ellipse cx={xx} cy={-20} rx={24} ry={30} fill="#FFF4E2" /><ellipse cx={xx - 8} cy={-32} rx={6} ry={9} fill="#fff" /></g>)}
  </g>
);
const Yogur: React.FC<{x: number; y: number}> = ({x, y}) => (
  <g transform={`translate(${x} ${y})`}>
    <path d="M-40 -60 L40 -60 L32 30 L-32 30 Z" fill="#FFFFFF" />
    <rect x={-36} y={-34} width={72} height={30} fill="#F28AA8" />
    <ellipse cx={0} cy={-60} rx={42} ry={10} fill="#D8DEE4" />
  </g>
);
const LimonMedio: React.FC<{x: number; y: number}> = ({x, y}) => (
  <g transform={`translate(${x} ${y})`}>
    <path d="M-48 0 A48 48 0 0 1 48 0 Z" fill="#F7D23A" />
    <path d="M-40 0 A40 40 0 0 1 40 0 Z" fill="#FFF3A8" />
    {[-60, -30, 0, 30, 60].map((a) => <line key={a} x1={0} y1={0} x2={Math.sin((a * Math.PI) / 180) * 36} y2={-Math.cos((a * Math.PI) / 180) * 36} stroke="#F2C830" strokeWidth={4} />)}
  </g>
);
const Tupper: React.FC<{x: number; y: number}> = ({x, y}) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-80} y={-50} width={160} height={70} rx={12} fill="#E8742E" opacity={0.85} />
    <rect x={-84} y={-62} width={168} height={18} rx={8} fill="#5AB0E0" />
    <rect x={-80} y={-50} width={160} height={70} rx={12} fill="#fff" opacity={0.25} />
  </g>
);
const Espinacas: React.FC<{x: number; y: number}> = ({x, y}) => (
  <g transform={`translate(${x} ${y}) rotate(-6)`}>
    <path d="M-60 -90 L60 -90 L66 20 L-66 20 Z" fill="#CFEFD6" opacity={0.85} />
    {[[-30, -40], [10, -60], [30, -20], [-10, -10]].map(([a, b], i) => <ellipse key={i} cx={a} cy={b} rx={28} ry={18} fill="#3E9A44" transform={`rotate(${i * 40} ${a} ${b})`} />)}
    <rect x={-62} y={-98} width={124} height={14} rx={4} fill="#2E7A3A" />
  </g>
);
const Nevera: React.FC<{t: number; x: number; y: number; abre?: number}> = ({t, x, y, abre = 1}) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-240} y={-20} width={480} height={1020} rx={36} fill="#000" opacity={0.25} transform="translate(14 14)" />
    <g filter="url(#vDuro)"><rect x={-230} y={-10} width={460} height={1000} rx={34} fill="#D4DDE6" /></g>
    <rect x={-204} y={20} width={408} height={940} rx={18} fill="#EAF8FF" />
    <rect x={-204} y={20} width={408} height={940} rx={18} fill="url(#tqHaloF)" />
    <ellipse cx={0} cy={44} rx={70} ry={16} fill="#FFFFFF" />
    {[290, 540, 780].map((yy) => <rect key={yy} x={-204} y={yy} width={408} height={10} fill="#BFD8E8" />)}
    <Huevos x={-100} y={250} /><Yogur x={60} y={256} /><LimonMedio x={150} y={288} />
    <Tupper x={-90} y={516} /><Espinacas x={100} y={526} />
    <rect x={-160} y={640} width={70} height={140} rx={16} fill="#F4F4F4" /><rect x={-160} y={660} width={70} height={30} fill="#5AB0E0" />
    <rect x={10} y={700} width={110} height={80} rx={18} fill="#C8472E" opacity={0.85} />
    <rect x={-190} y={820} width={380} height={130} rx={14} fill="#CFE6F2" opacity={0.8} />
    {abre < 1 ? <g><path d={`M-230 -10 L${lerp(-230, 230, 1 - abre)} -10 L${lerp(-230, 230, 1 - abre)} 990 L-230 990 Z`} fill="#C7D1DB" /><rect x={lerp(-230, 230, 1 - abre) - 40} y={380} width={16} height={200} rx={8} fill="#8A98A6" /></g> : null}
    {abre > 0 ? <g><path d={`M-230 -10 L${-230 - 260 * abre} 50 L${-230 - 260 * abre} 930 L-230 990 Z`} fill="#BFC9D3" />{[200, 480, 760].map((yy, i) => <rect key={yy} x={-230 - 230 * abre} y={yy + 20 - i * 6} width={200 * abre} height={22} fill="#9FB0C0" />)}<rect x={-200 - 200 * abre} y={130} width={40 * abre} height={90} rx={10} fill="#3E9A44" /><rect x={-150 - 150 * abre} y={410} width={36 * abre} height={90} rx={10} fill="#F2E6C8" /></g> : null}
    {Array.from({length: 6}, (_, i) => { const q = (t * 0.3 + i / 6) % 1; return <circle key={i} cx={-160 + rnd(i, 5) * 320} cy={900 - q * 820} r={6} fill="#fff" opacity={0.35 * Math.sin(q * Math.PI) * abre} />; })}
  </g>
);

const Platito: React.FC<{x: number; y: number; s?: number; r?: number}> = ({x, y, s = 1, r = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <ellipse cx={8} cy={14} rx={150} ry={56} fill="#000" opacity={0.2} />
    <g filter="url(#tqLoza)"><ellipse rx={150} ry={56} fill="url(#tqLozaG)" /></g>
    <ellipse rx={104} ry={36} fill="#F4F6F8" />
    <path d="M-70 -10 C-90 -40 -40 -60 -20 -30 C10 -40 20 -10 0 0 C-20 14 -60 14 -70 -10 Z" fill="#B8642A" />
    <path d="M-20 -30 L20 -56" stroke="#F4E8D0" strokeWidth={14} strokeLinecap="round" />
    <ellipse cx={50} cy={-6} rx={44} ry={20} fill="#FFF4D6" />
    {[0, 1, 2, 3, 4].map((i) => <circle key={i} cx={30 + i * 12} cy={18 - (i % 2) * 6} r={8} fill="#5AB042" />)}
  </g>
);

const Galletero: React.FC<{x: number; y: number; s?: number; tb?: number; t: number}> = ({x, y, s = 1, tb = 0, t}) => {
  const j = temb(t, tb, 3, 5);
  return (
    <g transform={`translate(${x + j.x} ${y}) scale(${s})`}>
      <Sombra x={0} y={10} rx={130} ry={22} />
      <g filter="url(#tqVidrio)"><path d="M-110 0 L-120 -200 Q-120 -230 -90 -230 L90 -230 Q120 -230 120 -200 L110 0 Z" fill="#CFEAF5" opacity={0.75} /></g>
      {[[-50, -50], [30, -60], [-10, -120], [60, -140], [-60, -160]].map(([a, b], i) => <g key={i}><circle cx={a} cy={b} r={42} fill="#D9964A" />{[0, 1, 2].map((k) => <circle key={k} cx={a + (rnd(k, i) - 0.5) * 40} cy={b + (rnd(k, i + 5) - 0.5) * 40} r={6} fill="#5A2E14" />)}</g>)}
      <rect x={-124} y={-262} width={248} height={40} rx={14} fill="#C0392B" />
      <rect x={-30} y={-290} width={60} height={30} rx={10} fill="#A83224" />
      <g transform="translate(70 -230)"><path d="M-22 -10 L-22 -36 C-22 -62 22 -62 22 -36 L22 -10" stroke="#8A6A20" strokeWidth={10} fill="none" /><rect x={-32} y={-12} width={64} height={54} rx={10} fill="#F2B530" /><circle cx={0} cy={12} r={8} fill="#5A3A10" /></g>
    </g>
  );
};

const Vaso: React.FC<{x: number; y: number; s?: number; lleno: number; t: number; brillo?: number}> = ({x, y, s = 1, lleno, t, brillo = 0}) => {
  const top = lerp(10, -330, clamp(lleno));
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <Sombra x={0} y={18} rx={150} ry={26} />
      {brillo > 0 ? <circle cx={0} cy={-180} r={300} fill="url(#tqHaloF)" opacity={brillo} /> : null}
      <path d="M-130 -380 L130 -380 L105 10 L-105 10 Z" fill="#E8F6FF" opacity={0.35} />
      <clipPath id="tqVasoC"><path d="M-124 -374 L124 -374 L100 4 L-100 4 Z" /></clipPath>
      <g clipPath="url(#tqVasoC)">
        <path d={`M-140 ${top} Q-70 ${top - 14 + Math.sin(t * 8) * 8} 0 ${top} T140 ${top} L140 20 L-140 20 Z`} fill="url(#tqAguaL)" />
        {Array.from({length: 8}, (_, i) => { const q = (t * 0.8 + rnd(i, 2)) % 1; const yy = lerp(0, top, q); return lleno > 0.05 ? <circle key={i} cx={-80 + rnd(i, 7) * 160} cy={yy} r={5 + rnd(i, 3) * 6} fill="none" stroke="#fff" strokeWidth={3} opacity={0.7 * (1 - q)} /> : null; })}
      </g>
      <path d="M-130 -380 L130 -380 L105 10 L-105 10 Z" fill="none" stroke="#DFF3FF" strokeWidth={8} opacity={0.9} />
      <path d="M-100 -340 L-82 -40" stroke="#fff" strokeWidth={16} opacity={0.6} strokeLinecap="round" />
      <ellipse cx={0} cy={-380} rx={130} ry={16} fill="none" stroke="#fff" strokeWidth={6} opacity={0.8} />
    </g>
  );
};

// Iconos de comida real para el plan
const IcoLentejas: React.FC = () => (
  <g>
    <ellipse cx={0} cy={10} rx={58} ry={34} fill="#F2E4CC" />
    <ellipse cx={0} cy={0} rx={50} ry={22} fill="#8A5A2E" />
    {Array.from({length: 14}, (_, i) => <ellipse key={i} cx={-40 + rnd(i, 3) * 80} cy={-12 + rnd(i, 4) * 22} rx={5} ry={4} fill="#5E3A1A" />)}
    {[[-20, -4], [18, 2], [2, -10]].map(([a, b], i) => <circle key={i} cx={a} cy={b} r={8} fill="#F08A2E" />)}
  </g>
);
const IcoTortilla: React.FC = () => (
  <g>
    <ellipse cx={0} cy={8} rx={58} ry={30} fill="#EDEFF2" />
    <path d="M-46 0 A46 26 0 1 1 30 18 L0 0 Z" fill="#F7C64A" />
    {[[-20, -6], [10, -12], [-4, 10]].map(([a, b], i) => <circle key={i} cx={a} cy={b} r={5} fill="#C8862A" />)}
    <path d="M10 6 L44 -4 L40 20 Z" fill="#F2B23A" />
  </g>
);
const IcoPollo: React.FC = () => (
  <g>
    <ellipse cx={0} cy={8} rx={58} ry={30} fill="#EDEFF2" />
    <ellipse cx={-14} cy={0} rx={30} ry={18} fill="#FFFDF4" />
    {Array.from({length: 8}, (_, i) => <ellipse key={i} cx={-30 + rnd(i, 6) * 32} cy={-8 + rnd(i, 8) * 16} rx={4} ry={2} fill="#E6E0D0" />)}
    <path d="M10 -14 C40 -22 50 6 30 14 C14 20 2 6 10 -14 Z" fill="#C8782E" />
    <circle cx={-34} cy={14} r={6} fill="#5AB042" /><circle cx={-24} cy={18} r={6} fill="#5AB042" />
  </g>
);

const Olla: React.FC<{x: number; y: number; s?: number; t: number; vapor?: number}> = ({x, y, s = 1, t, vapor = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {vapor > 0 ? <Vaho t={t} x={0} y={-130} w={160} n={6} alto={300} o={0.6 * vapor} /> : null}
    <Sombra x={0} y={10} rx={170} ry={24} />
    <g filter="url(#vDuro)"><path d="M-140 -130 L140 -130 L126 0 L-126 0 Z" fill="#9AA6B2" /><rect x={-150} y={-146} width={300} height={24} rx={10} fill="#7A8692" /></g>
    <rect x={-190} y={-110} width={50} height={18} rx={8} fill="#3A3A3A" /><rect x={140} y={-110} width={50} height={18} rx={8} fill="#3A3A3A" />
    <path d="M-110 -110 L-100 -20" stroke="#fff" strokeWidth={10} opacity={0.4} strokeLinecap="round" />
  </g>
);
const Sarten: React.FC<{x: number; y: number; s?: number; t: number; vapor?: number}> = ({x, y, s = 1, t, vapor = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {vapor > 0 ? <Vaho t={t + 1} x={0} y={-40} w={160} n={5} alto={260} o={0.55 * vapor} /> : null}
    <rect x={130} y={-22} width={170} height={26} rx={12} fill="#2A2A2A" />
    <g filter="url(#vDuro)"><ellipse cx={0} cy={0} rx={150} ry={48} fill="#3A3A3E" /></g>
    <ellipse cx={0} cy={-6} rx={126} ry={36} fill="#242428" />
    <ellipse cx={-10} cy={-8} rx={60} ry={24} fill="#FFFDF4" /><ellipse cx={-6} cy={-12} rx={22} ry={12} fill="#F7B520" />
  </g>
);

// ───────────────────────── fondos ─────────────────────────
// Mesa de reunión vista desde arriba: madera gris azulada, luz de persiana en diagonal, papeles, bolis, notas
const FondoOficina: React.FC<{t: number}> = ({t}) => (
  <g>
    <rect x={-400} y={-400} width={1880} height={2720} fill="url(#tqMesaOf)" />
    <rect x={-400} y={-400} width={1880} height={2720} fill="#fff" filter="url(#madera)" opacity={0.28} />
    <g opacity={0.13}>{[0, 1, 2, 3, 4, 5, 6].map((i) => <path key={i} d={`M${-500 + i * 190 + t * 4} 200 L${-400 + i * 190 + t * 4} 200 L${600 + i * 190 + t * 4} 2100 L${500 + i * 190 + t * 4} 2100 Z`} fill="#F2FAFF" />)}</g>
    <g transform="translate(820 1500) rotate(14)"><rect x={-150} y={-200} width={300} height={400} fill="#F4F2EC" />{[0, 1, 2, 3, 4, 5, 6, 7].map((i) => <rect key={i} x={-120} y={-160 + i * 42} width={180 + (i % 3) * 30} height={10} rx={5} fill="#B8C0C8" />)}</g>
    <g transform="translate(90 1180) rotate(-20)"><rect x={-70} y={-70} width={140} height={140} fill="#FFE070" /><rect x={-50} y={-40} width={90} height={10} fill="#C8A830" /><rect x={-50} y={-14} width={70} height={10} fill="#C8A830" /></g>
    <g transform="translate(980 1060) rotate(30)"><rect x={-110} y={-9} width={220} height={18} rx={9} fill="#2F6FCF" /><path d="M110 -9 L140 0 L110 9 Z" fill="#E8D8B0" /></g>
    {Array.from({length: 10}, (_, i) => <circle key={i} cx={rnd(i, 61) * 1080 + Math.sin(t * 0.7 + i) * 18} cy={500 + ((rnd(i, 62) * 1100 + t * 20) % 1100)} r={3 + rnd(i, 63) * 4} fill="#fff" opacity={0.25} />)}
  </g>
);
// Portátil visto desde arriba
const Portatil: React.FC<{x: number; y: number; r?: number}> = ({x, y, r = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${r})`}>
    <rect x={-190} y={-130} width={380} height={260} rx={18} fill="#000" opacity={0.3} transform="translate(12 14)" />
    <g filter="url(#vDuro)"><rect x={-190} y={-130} width={380} height={260} rx={18} fill="#C4CCD4" /></g>
    {Array.from({length: 36}, (_, i) => <rect key={i} x={-160 + (i % 12) * 27} y={-110 + Math.floor(i / 12) * 30} width={22} height={22} rx={4} fill="#5E6A76" />)}
    <rect x={-60} y={10} width={120} height={84} rx={10} fill="#AEB8C2" />
    <rect x={-190} y={-148} width={380} height={22} rx={8} fill="#8A96A2" />
  </g>
);
// Libreta con boli
const Libreta: React.FC<{x: number; y: number; r?: number}> = ({x, y, r = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${r})`}>
    <rect x={-150} y={-190} width={300} height={380} rx={14} fill="#000" opacity={0.25} transform="translate(10 12)" />
    <rect x={-150} y={-190} width={300} height={380} rx={14} fill="#FDFBF4" />
    <rect x={-150} y={-190} width={36} height={380} fill="#E8664A" />
    {Array.from({length: 8}, (_, i) => <rect key={i} x={-96} y={-140 + i * 40} width={200} height={4} fill="#9FC4E0" />)}
    <path d="M-80 -120 C-40 -140 0 -100 40 -130" stroke="#2F6FCF" strokeWidth={5} fill="none" />
    <rect x={60} y={-30} width={180} height={16} rx={8} fill="#2A2A2A" transform="rotate(-40 60 -30)" />
  </g>
);
// Barriga en recorte circular: tela de camisa alrededor y, dentro, el estómago en corte
const Recorte: React.FC<{t: number; x: number; y: number; R: number; children: React.ReactNode}> = ({t, x, y, R, children}) => (
  <g transform={`translate(${x} ${y})`}>
    <circle r={R + 70} fill="#000" opacity={0.3} transform="translate(14 18)" />
    <g filter="url(#tqTela)"><circle r={R + 64} fill="#E8EEF6" /></g>
    {[-1, 1].map((d) => <path key={d} d={`M${d * 14} ${-R - 64} L${d * 14} ${R + 64}`} stroke="#C8D2DE" strokeWidth={6} />)}
    {[-R - 34, R + 34].map((yy) => <circle key={yy} cx={0} cy={yy} r={11} fill="#F4F4F0" stroke="#AAB4C0" strokeWidth={3} />)}
    <circle r={R + 8} fill="#F2C29A" />
    <clipPath id={`tqRec${R}`}><circle r={R} /></clipPath>
    <g clipPath={`url(#tqRec${R})`}>
      <rect x={-R} y={-R} width={2 * R} height={2 * R} fill="url(#tqAbd)" />
      {[0, 1, 2].map((i) => <path key={i} d={`M${-R} ${-R * 0.2 + i * 120} C${-R * 0.3} ${-R * 0.5 + i * 120 + Math.sin(t + i) * 10} ${R * 0.3} ${R * 0.1 + i * 100} ${R} ${-R * 0.1 + i * 120}`} stroke="#E07090" strokeWidth={40} fill="none" opacity={0.18} />)}
      {children}
    </g>
    <circle r={R} fill="none" stroke="#D9A07A" strokeWidth={12} />
  </g>
);

// El salón de fiesta vacío dentro del estómago: paredes rosa con pliegues, guirnaldas ámbar, suelo brillante, migas-confeti
const FondoSalon: React.FC<{t: number; limpio?: number; luz?: number}> = ({t, limpio = 0, luz = 0}) => (
  <g>
    <rect x={-500} y={-400} width={2080} height={1700} fill="url(#tqPared)" />
    {Array.from({length: 11}, (_, i) => { const x = -160 + i * 140; return <path key={i} d={`M${x} 200 C${x + 30} 500 ${x - 30} 900 ${x + 10} 1290`} stroke="#FFB8C8" strokeWidth={26} fill="none" opacity={0.12} />; })}
    <path d="M-300 220 L360 220 L1000 1290 L120 1290 Z" fill="url(#tqRayo)" />
    {[0, 1, 2].map((g) => {
      const y0 = 560 + g * 120, sag = 120 + g * 20, n = 9;
      return (
        <g key={g}>
          <path d={`M-100 ${y0} Q540 ${y0 + sag * 2} 1180 ${y0}`} stroke="#5A1A2A" strokeWidth={5} fill="none" />
          {Array.from({length: n}, (_, i) => {
            const u = (i + 0.5) / n, bx = lerp(-100, 1180, u), by = y0 + sag * 2 * 2 * u * (1 - u) * 1 + Math.sin(t * 1.5 + i + g) * 3;
            const col = ['#FFC24A', '#FF8A5A', '#FFE08A'][(i + g) % 3];
            return <g key={i}><circle cx={bx} cy={by + 18} r={34} fill="url(#tqHalo)" opacity={0.5 + 0.2 * luz} /><path d={`M${bx - 10} ${by} L${bx + 10} ${by} L${bx + 14} ${by + 30} Q${bx} ${by + 44} ${bx - 14} ${by + 30} Z`} fill={col} /></g>;
          })}
        </g>
      );
    })}
    <rect x={-500} y={1270} width={2080} height={1100} fill="url(#tqSuelo)" />
    {Array.from({length: 9}, (_, i) => <line key={i} x1={540 + (i - 4) * 60} y1={1270} x2={540 + (i - 4) * 420} y2={2100} stroke="#FFD6DE" strokeWidth={4} opacity={0.18} />)}
    <rect x={-500} y={1262} width={2080} height={16} fill="#6A1430" opacity={0.6} />
    <ellipse cx={420} cy={1420} rx={420} ry={60} fill="#FFE8C8" opacity={0.12 + 0.25 * limpio} />
    {limpio < 1 ? Array.from({length: 26}, (_, i) => <rect key={`c${i}`} x={rnd(i, 51) * 1180 - 50} y={1300 + rnd(i, 52) * 300} width={14 + rnd(i, 53) * 14} height={9} rx={3} fill={['#C98A44', '#A8622A', '#FFC24A', '#FF8A5A', '#E2A85C'][i % 5]} transform={`rotate(${rnd(i, 54) * 180} ${rnd(i, 51) * 1180 - 50} ${1300 + rnd(i, 52) * 300})`} opacity={1 - limpio} />) : null}
    {Array.from({length: 12}, (_, i) => <circle key={`m${i}`} cx={rnd(i, 55) * 1080 + Math.sin(t * 0.6 + i) * 20} cy={520 + ((rnd(i, 56) * 760 - t * 22) % 760 + 760) % 760} r={3 + rnd(i, 57) * 4} fill="#FFE7B8" opacity={0.3} />)}
  </g>
);

// Cavidad del abdomen: magenta profundo con asas de intestino desenfocadas
const FondoAbd: React.FC<{t: number}> = ({t}) => (
  <g>
    <rect x={-500} y={-400} width={2080} height={2720} fill="url(#tqAbd)" />
    <g filter="url(#b22)" opacity={0.55}>
      {[0, 1, 2, 3].map((i) => <path key={i} d={`M-200 ${700 + i * 300} C200 ${560 + i * 300} 300 ${900 + i * 300} 600 ${760 + i * 300} S1000 ${640 + i * 300} 1300 ${820 + i * 300}`} stroke="#E0708E" strokeWidth={110} fill="none" />)}
    </g>
    {Array.from({length: 14}, (_, i) => <circle key={i} cx={rnd(i, 71) * 1080 + Math.sin(t * 0.7 + i) * 24} cy={((rnd(i, 72) * 1600 - t * 26) % 1600 + 1600) % 1600 + 400} r={4 + rnd(i, 73) * 6} fill="#FFD0DC" opacity={0.2} />)}
  </g>
);

// Tubo del intestino en horizontal, entre y0 y y1, con vellosidades que ondean y luz ámbar que corre
const FondoTubo: React.FC<{t: number; y0: number; y1: number; vel?: number; oscuro?: number}> = ({t, y0, y1, vel = 120, oscuro = 0}) => (
  <g>
    <rect x={-500} y={-400} width={2080} height={2720} fill="#7A1C3C" />
    {Array.from({length: 8}, (_, i) => <path key={`p${i}`} d={`M-300 ${y1 + 60 + i * 70} C100 ${y1 + 20 + i * 70} 500 ${y1 + 110 + i * 70} 1400 ${y1 + 50 + i * 70}`} stroke="#B8405E" strokeWidth={14} fill="none" opacity={0.4} />)}
    {Array.from({length: 4}, (_, i) => <path key={`q${i}`} d={`M-300 ${y0 - 60 - i * 70} C100 ${y0 - 20 - i * 70} 500 ${y0 - 110 - i * 70} 1400 ${y0 - 50 - i * 70}`} stroke="#B8405E" strokeWidth={14} fill="none" opacity={0.3} />)}
    <rect x={-500} y={y0} width={2080} height={y1 - y0} fill="url(#tqTubo)" />
    {Array.from({length: 22}, (_, i) => { const x = -100 + i * 60; const a = Math.sin(t * 2 + i * 0.7) * 8; return <g key={i}><rect x={x - 18} y={y0 - 10} width={36} height={110} rx={18} fill="#D85A7A" transform={`rotate(${a} ${x} ${y0})`} /><rect x={x - 18} y={y1 - 100} width={36} height={110} rx={18} fill="#D85A7A" transform={`rotate(${-a} ${x} ${y1})`} /></g>; })}
    {Array.from({length: 8}, (_, i) => { const xx = ((rnd(i, 81) * 1600 + t * vel) % 1600) - 260; return <path key={`l${i}`} d={`M${xx} ${y0 + 140 + rnd(i, 82) * (y1 - y0 - 280)} h${90 + rnd(i, 83) * 80}`} stroke="#FFE0A0" strokeWidth={6} strokeLinecap="round" opacity={0.35} />; })}
    <rect x={-500} y={y0 + 100} width={2080} height={30} fill="#FFFFFF" opacity={0.1} />
    {oscuro > 0 ? <rect x={-500} y={-400} width={2080} height={2720} fill="#060A24" opacity={oscuro} /> : null}
  </g>
);

// Túnel de noche: anillos que se acercan
const FondoMist: React.FC<{t: number}> = ({t}) => (
  <g>
    <rect x={-500} y={-400} width={2080} height={2720} fill="url(#tqMist)" />
    {Array.from({length: 8}, (_, i) => { const q = (i / 8 + t * 0.35) % 1, r = 60 + q * q * 1300; return <ellipse key={i} cx={540} cy={1020} rx={r} ry={r * 1.15} fill="none" stroke="#5A78C8" strokeWidth={10 + q * 30} opacity={0.35 * q} />; })}
    {Array.from({length: 18}, (_, i) => <circle key={`p${i}`} cx={rnd(i, 91) * 1080} cy={520 + rnd(i, 92) * 1100} r={2 + rnd(i, 93) * 3} fill="#BFD6FF" opacity={0.3} />)}
  </g>
);

// Cocina de noche (o cálida): pared, azulejos, ventana con luna, encimera de madera
const FondoNoche: React.FC<{t: number; calido?: number}> = ({t, calido = 0}) => (
  <g>
    <rect x={-500} y={-400} width={2080} height={2720} fill="url(#tqNoche)" />
    <rect x={-500} y={-400} width={2080} height={2720} fill="url(#tqCalida)" opacity={calido} />
    <g transform="translate(70 470)">
      <rect x={0} y={0} width={330} height={400} rx={14} fill={calido > 0.5 ? '#1A2A4A' : '#0A1430'} />
      <circle cx={230} cy={110} r={46} fill="#FFF4D0" /><circle cx={250} cy={96} r={40} fill={calido > 0.5 ? '#1A2A4A' : '#0A1430'} />
      {[0, 1, 2, 3, 4].map((i) => <circle key={i} cx={40 + rnd(i, 3) * 250} cy={40 + rnd(i, 4) * 300} r={4} fill="#fff" opacity={0.5 + 0.4 * Math.sin(t * 2 + i)} />)}
      <rect x={157} y={0} width={16} height={400} fill="#6A5A4A" /><rect x={0} y={192} width={330} height={16} fill="#6A5A4A" />
      <rect x={-14} y={-14} width={358} height={428} rx={18} fill="none" stroke="#8A7A6A" strokeWidth={16} />
      <path d={`M-20 -20 Q${40 + Math.sin(t) * 10} 200 ${10 + Math.sin(t * 1.3) * 12} 430 L-30 430 Z`} fill="#C8504A" opacity={0.85} />
    </g>
    <g opacity={0.5}>{Array.from({length: 54}, (_, i) => <rect key={i} x={-20 + (i % 9) * 130} y={900 + Math.floor(i / 9) * 70} width={124} height={64} rx={6} fill={calido > 0.5 ? '#F2D6B0' : '#9FC0E8'} opacity={0.22} />)}</g>
    <g filter="url(#tqLoza)"><rect x={-500} y={1300} width={2080} height={60} fill="#C89A64" /></g>
    <rect x={-500} y={1360} width={2080} height={900} fill="url(#tqMadera)" />
    {Array.from({length: 5}, (_, i) => <rect key={i} x={-60 + i * 260} y={1400} width={230} height={500} rx={12} fill="#000" opacity={0.12} />)}
  </g>
);

// Cerebro por dentro como cocina rústica: pliegues lila-rosa y azulejos
const FondoCerebro: React.FC<{t: number}> = ({t}) => (
  <g>
    <rect x={-500} y={-400} width={2080} height={2720} fill="url(#tqCerebro)" />
    {Array.from({length: 9}, (_, i) => <path key={i} d={`M-200 ${300 + i * 160} C0 ${220 + i * 160} 100 ${420 + i * 160} 300 ${330 + i * 160} S600 ${240 + i * 160} 800 ${350 + i * 160} S1100 ${260 + i * 160} 1300 ${330 + i * 160}`} stroke="#FFE0EA" strokeWidth={22} fill="none" opacity={0.16} />)}
    <g opacity={0.5}>{Array.from({length: 36}, (_, i) => <rect key={i} x={-30 + (i % 9) * 130} y={1240 + Math.floor(i / 9) * 90} width={124} height={84} rx={8} fill="#FFF0E0" opacity={0.3} />)}</g>
    <rect x={-500} y={1230} width={2080} height={20} fill="#8A3A5A" opacity={0.6} />
    <path d="M760 400 L620 1230 L1200 1230 L1200 400 Z" fill="#FFE6B0" opacity={0.08} />
    {Array.from({length: 10}, (_, i) => <circle key={`m${i}`} cx={rnd(i, 111) * 1080 + Math.sin(t + i) * 16} cy={520 + ((rnd(i, 112) * 900 - t * 24) % 900 + 900) % 900} r={3 + rnd(i, 113) * 4} fill="#FFF0F4" opacity={0.3} />)}
  </g>
);

// Verde Caluru con luz suave y anillos de hojas
const FondoVerde: React.FC<{t: number; luz?: number}> = ({t, luz = 0}) => (
  <g>
    <rect x={-500} y={-400} width={2080} height={2720} fill="url(#tqVerde)" />
    {Array.from({length: 30}, (_, i) => { const col = i % 6, fila = Math.floor(i / 6); const x = 60 + col * 190 + (fila % 2) * 95, y = 520 + fila * 260 + Math.sin(t + i) * 6; return <path key={i} d="M0 -26 C16 -12 16 12 0 26 C-16 12 -16 -12 0 -26 Z" transform={`translate(${x} ${y}) rotate(${fila % 2 ? 24 : -24})`} fill="#BFF5D8" opacity={0.12} />; })}
    <circle cx={540} cy={1000} r={620} fill="url(#tqHaloV)" opacity={0.35 + 0.4 * luz} />
  </g>
);

// Hojas de planta en primer plano (asoman por un borde)
const Hojas: React.FC<{t: number; x: number; y: number; s?: number; r?: number}> = ({t, x, y, s = 1, r = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${r + Math.sin(t * 1.3) * 2}) scale(${s})`} filter="url(#vHoja)">
    {[-50, -15, 20, 55].map((a, i) => <path key={i} d="M0 0 C60 -60 80 -200 20 -300 C-40 -200 -50 -60 0 0 Z" fill={i % 2 ? '#3E8A44' : '#4FA552'} transform={`rotate(${a + Math.sin(t * 1.7 + i) * 3})`} />)}
  </g>
);
const PlatoVacio: React.FC<{x: number; y: number; s?: number; k: number}> = ({x, y, s = 1, k}) => (k <= 0 ? null :
  <g transform={`translate(${x} ${y}) scale(${s * back(k)})`}>
    <ellipse cx={8} cy={14} rx={130} ry={50} fill="#000" opacity={0.25} />
    <g filter="url(#tqLoza)"><ellipse rx={130} ry={50} fill="url(#tqLozaG)" /></g>
    <ellipse rx={88} ry={32} fill="#F4F6F8" />
    {[0, 1, 2].map((i) => <circle key={i} cx={-30 + i * 26} cy={4 - (i % 2) * 8} r={4} fill="#C98A44" />)}
    <path d="M150 -40 L170 50 M140 -40 L140 -10 M160 -40 L160 -10 M180 -40 L180 -10" stroke="#C4CCD4" strokeWidth={8} strokeLinecap="round" />
  </g>
);

// ───────────────────────── escenas ─────────────────────────
// e0 · «Tu tripa ruge a las once, ¿y no es hambre?» · reunión desde arriba, barriga en recorte
const EscGancho: React.FC<E> = ({t, d, c}) => {
  const tR = c('ruge'), tH = c('hambre');
  const z = lerp(1.0, 1.12, ease(prog(t, 0, 1.9))) + easeIn(prog(t, d - 0.3, d)) * 0.45;
  const tb = t > tR ? 0.55 + 0.6 * golpe(t, tR, 0.6) : 0.12;
  const duda = t > tH - 0.05;
  const xB = -170 + ((t * 170) % 340);
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={z} fx={540} fy={1005}>
        <FondoOficina t={t} />
        <Portatil x={810} y={610} r={9} />
        <Libreta x={200} y={1440} r={-10} />
        <Taza t={t} x={180} y={650} tb={tb} i={0} />
        <Taza t={t} x={930} y={1000} tb={tb} i={1} s={0.9} />
        <Taza t={t} x={160} y={1100} tb={tb} i={2} s={0.95} />
        <Taza t={t} x={880} y={1400} tb={tb} i={3} />
        <circle cx={540} cy={1010} r={460} fill="url(#tqHaloR)" opacity={0.5 + 0.4 * golpe(t, tR, 0.5)} />
        <Recorte t={t} x={540} y={1010} R={300}>
          <Estomago t={t} x={0} y={40} s={0.95} r={Math.sin(t * 3) * 2} boca={duda ? 'triste' : 'o'} rubor={duda ? 0.3 : 1} mx={duda ? 0.6 : -0.2} my={duda ? -0.6 : 0.2} apr={golpe(t, tR, 0.5)} />
          <Barri t={t} x={xB} y={180} s={0.26} barre={Math.sin(t * 10) * 15} />
        </Recorte>
        <Grito t={t} x={300} y={730} s={130} r={-14} k={prog(t, tR - 0.05, tR + 0.18)} vib={1} txt="GRRR" />
        <Grito t={t} x={790} y={800} s={110} r={12} k={prog(t, tR + 0.12, tR + 0.3)} vib={1} txt="GRRR" c="#FF8A5A" />
        <Grito t={t} x={600} y={1480} s={110} r={-6} k={prog(t, tR + 0.25, tR + 0.42)} vib={1} txt="GRRR" c="#FFD650" />
        <Grito t={t} x={800} y={1080} s={300} r={14} k={prog(t, tH - 0.05, tH + 0.15)} txt="?" c="#FFE070" />
        <Hojas t={t} x={1060} y={1720} s={1.2} r={-30} />
        <Hojas t={t} x={-40} y={900} s={0.9} r={60} />
      </Cam>
      <Vin />
    </g>
  );
};

// e1 · «Mira la escoba que hay dentro de tu barriga.» · salón de fiesta vacío; entra Barri
const EscSalon: React.FC<E> = ({t, d, c}) => {
  const tE = c('escoba'), tB = c('barriga');
  const baja = ease(prog(t, tB - 0.1, tB + 0.3));
  const entra = back(prog(t, tE - 0.15, tE + 0.18));
  const barreK = easeIn(prog(t, tB + 0.15, d));
  const xB = lerp(-340, 300, entra) + barreK * 560;
  const llegada = t > tE;
  const migas: [number, number][] = [[200, 1390], [400, 1470], [620, 1400], [800, 1480], [900, 1360]];
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={lerp(1.0, 1.32, baja)} fx={540} fy={lerp(980, 1190, baja)}>
        <FondoSalon t={t} />
        <Reloj x={860} y={720} R={100} h={(t * 3) % 12} m={(t * 600) % 60} />
        {migas.map(([x, y], i) => {
          const huye = barreK * (700 - x * 0.2);
          return <Miga key={i} t={t} i={i} x={x + huye} y={y - Math.abs(Math.sin(t * 7 + i)) * (llegada ? 8 : 26)} s={0.9 + (i % 2) * 0.2} r={Math.sin(t * 4 + i) * 10 + huye * 0.4} boca={llegada ? 'o' : 'risa'} mx={llegada ? -0.9 : 0} my={-0.2} />;
        })}
        <Barri t={t} x={xB} y={1330} s={1.25} r={(1 - entra) * -10} barre={Math.sin(t * 11) * 16} boca={t > tE + 0.2 ? 'risa' : 'feliz'} mx={0.9} />
        <Estrella x={xB - 10} y={1210} k={prog(t, tE + 0.2, tE + 0.6)} s={1.2} />
        <Rot x={lerp(330, 470, baja)} y={lerp(980, 1080, baja)} ax={xB - 40} ay={1230} k={barreK > 0.3 ? 0 : prog(t, tE + 0.1, tE + 0.35)}>la ola</Rot>
        <g transform={`translate(70 1640) rotate(${Math.sin(t * 2) * 4})`}><ellipse rx={90} ry={110} fill="#FF6A6A" /><ellipse cx={-30} cy={-40} rx={20} ry={30} fill="#fff" opacity={0.5} /></g>
        <Miga t={t} i={9} x={1010} y={1700} s={1.9} r={20} boca="o" mx={-1} />
      </Cam>
      <Vin />
    </g>
  );
};

// e2 · «Pasadas unas horas sin comer, arranca una ola de contracciones.» · reloj y estómago vacío → la ola recorre la pared
const EscOla: React.FC<E> = ({t, d, c}) => {
  const tHo = c('horas'), tS = c('comer'), tA = c('arranca'), tOl = c('ola'), tC = c('contracciones');
  if (t < tA - 0.04) {
    const gira = ease(prog(t, tHo - 0.05, tHo + 0.7));
    const h = 8 + gira * 4;
    return (
      <g>
        <LuzDefs /><MisDefs />
        <Cam z={lerp(1.0, 1.08, prog(t, 0, tA))} fx={540} fy={1000}>
          <FondoAbd t={t} />
          <circle cx={600} cy={1110} r={520} fill="url(#tqHaloR)" opacity={0.6} />
          <Estomago t={t} x={580} y={1200} s={1.75} hueco boca="triste" mx={-0.7} my={-0.6} />
          <Reloj x={230} y={680} R={125} h={h} m={(h * 60) % 60} golpeK={golpe(t, tHo, 0.3)} />
          <PlatoVacio x={820} y={640} s={1.2} k={prog(t, tS - 0.1, tS + 0.15)} />
          <Grito t={t} x={560} y={1560} s={90} k={prog(t, tS, tS + 0.2)} txt="vacío" c="#FFD0DC" />
        </Cam>
        <Vin />
      </g>
    );
  }
  const xB = lerp(-60, 1000, prog(t, tA - 0.04, d));
  const fuerza = lerp(0.55, 1, ease(prog(t, tC - 0.1, tC + 0.25)));
  const forma = easeOut(prog(t, tA - 0.04, tA + 0.3));
  const bump = (x: number) => Math.exp(-Math.pow((x - xB) / 210, 2)) * fuerza * forma;
  const xs = Array.from({length: 45}, (_, i) => -200 + i * 34);
  const arriba = xs.map((x) => `L${x} ${(640 + 230 * bump(x)).toFixed(1)}`).join(' ');
  const abajo = xs.map((x) => `L${x} ${(1440 - 210 * bump(x)).toFixed(1)}`).join(' ');
  const flecha = ease(prog(t, tC - 0.05, tC + 0.35));
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={lerp(1.0, 1.06, prog(t, tA, d))} fx={540} fy={1040}>
        <rect x={-500} y={-400} width={2080} height={2720} fill="#5A0C28" />
        <rect x={-500} y={600} width={2080} height={900} fill="url(#tqTubo)" opacity={0.7} />
        <circle cx={xB} cy={1100} r={420} fill="url(#tqHalo)" opacity={0.55} />
        {Array.from({length: 6}, (_, i) => <circle key={i} cx={((rnd(i, 3) * 1300 + t * 90) % 1300) - 100} cy={760 + rnd(i, 4) * 520} r={5 + rnd(i, 5) * 6} fill="#FFE0E8" opacity={0.3} />)}
        <g filter="url(#tqEst)">
          <path d={`M-200 300 ${arriba} L1330 300 Z`} fill="#E0708E" />
          <path d={`M-200 1800 ${abajo} L1330 1800 Z`} fill="#E0708E" />
        </g>
        {[0, 1, 2].map((k) => <path key={k} d={`M-200 ${600 - k * 40} ${xs.map((x) => `L${x} ${(600 - k * 40 + 230 * bump(x) * (1 - k * 0.25)).toFixed(1)}`).join(' ')}`} stroke="#B8405E" strokeWidth={8} fill="none" opacity={0.6} />)}
        {[0, 1, 2].map((k) => <path key={`b${k}`} d={`M-200 ${1480 + k * 40} ${xs.map((x) => `L${x} ${(1480 + k * 40 - 210 * bump(x) * (1 - k * 0.25)).toFixed(1)}`).join(' ')}`} stroke="#B8405E" strokeWidth={8} fill="none" opacity={0.6} />)}
        <Miga t={t} i={2} x={xB + 230 + Math.max(0, xB - 200) * 0.05} y={1360 - 210 * bump(xB + 230)} s={0.7} r={t * 200} boca="o" mx={-1} />
        <Barri t={t} x={xB} y={1440 - 210 * bump(xB) * 0.9} s={1.15} r={-6} barre={Math.sin(t * 12) * 18} boca={t > tOl ? 'risa' : 'feliz'} mx={0.8} />
        {flecha > 0 ? <g><path d="M240 900 Q540 760 840 900" stroke="#FFF0B0" strokeWidth={16} fill="none" strokeLinecap="round" strokeDasharray="700" strokeDashoffset={(1 - flecha) * 700} /><path d="M840 900 L790 858 M840 900 L784 922" stroke="#FFF0B0" strokeWidth={16} strokeLinecap="round" opacity={prog(flecha, 0.8, 1)} /></g> : null}
        <Rot x={300} y={560} ax={xB} ay={640 + 230 * bump(xB)} k={prog(t, tC - 0.05, tC + 0.25)}>contracción</Rot>
        <Fuente x={540} y={1530} texto="Takahashi 2012" k={prog(t, tC, tC + 0.3)} />
      </Cam>
      <Vin />
    </g>
  );
};

// e3 · «Pero ¿qué es lo que suena?» · túnel a oscuras, Barri con linterna, interrogaciones como luciérnagas
const EscMisterio: React.FC<E> = ({t, d, c}) => {
  const tQ = c('qué'), tSu = c('suena');
  const sh = temb(t, golpe(t, tSu, 0.5), 2, 14);
  const qs: [number, number][] = [[640, 640], [880, 820], [560, 960], [860, 1180], [700, 1400], [440, 760]];
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={lerp(1.0, 1.12, prog(t, 0, d))} fx={540 + sh.x} fy={1000 + sh.y}>
        <FondoMist t={t} />
        {qs.map(([x, y], i) => {
          const k = prog(t, i * 0.08, i * 0.08 + 0.2);
          const yy = y + Math.sin(t * 3 + i * 1.7) * 26, xx = x + Math.cos(t * 2.4 + i) * 20;
          return k > 0 ? <g key={i}><circle cx={xx} cy={yy - 30} r={80} fill="url(#tqHalo)" opacity={0.7} /><Grito t={t} x={xx} y={yy} s={110 + (i % 2) * 30} r={Math.sin(t * 2 + i) * 14} k={k} txt="?" c="#FFE08A" /></g> : null;
        })}
        <Barri t={t} x={300} y={1340} s={1.15} escoba={false} linterna={1} boca={t > tSu ? 'o' : 'feliz'} mx={0.7} my={-0.5} r={Math.sin(t * 2) * 3} />
        <Grito t={t} x={640} y={1170} s={150} k={prog(t, tSu, tSu + 0.15)} vib={1.4} txt="grrr…" c="#BFD6FF" o={0.75} />
        <ellipse cx={-60} cy={1700} rx={360} ry={260} fill="#02050F" opacity={0.85} />
        <ellipse cx={1150} cy={620} rx={260} ry={400} fill="#02050F" opacity={0.7} />
      </Cam>
      <Vin />
    </g>
  );
};

// e4 · «La ola empuja restos y bacterias… ¿pero adónde?» · el tubo en horizontal → mapa del intestino enrollado
const tripa = (u: number): P => ({x: 540 - 320 * Math.cos(u * Math.PI * 4), y: 620 + u * 860});
const EscEmpuja: React.FC<E> = ({t, d, c}) => {
  const tEm = c('empuja'), tR = c('restos'), tBa = c('bacterias'), tP = c('pero'), tAd = c('adónde');
  if (t < tP - 0.04) {
    const rueda = easeIn(prog(t, tR - 0.05, tP));
    const vuela = easeIn(prog(t, tBa + 0.25, tP));
    const agarra = prog(t, tBa - 0.1, tBa + 0.1);
    const migas: [number, number][] = [[520, 1320], [660, 1220], [770, 1350], [880, 1250]];
    const bacs: [number, number, number][] = [[600, 720, 180], [830, 710, 180], [700, 1420, 0]];
    const xB = lerp(220, 340, prog(t, 0, tP)) + golpe(t, tEm, 0.3) * 30;
    return (
      <g>
        <LuzDefs /><MisDefs />
        <Cam z={lerp(1.0, 1.06, prog(t, 0, tP))} fx={540} fy={1040}>
          <FondoTubo t={t} y0={600} y1={1480} vel={260} />
          <circle cx={540} cy={1040} r={520} fill="url(#tqHalo)" opacity={0.35} />
          {Array.from({length: 7}, (_, i) => { const xx = ((rnd(i, 21) * 1300 + t * 700) % 1300) - 100; return <path key={i} d={`M${xx} ${760 + rnd(i, 22) * 560} h${120}`} stroke="#FFF4D0" strokeWidth={7} strokeLinecap="round" opacity={0.45 * prog(t, tEm - 0.1, tEm + 0.2)} />; })}
          {bacs.map(([x, y, rr], i) => <Bacteria key={i} t={t} i={i} x={x + vuela * (900 + i * 120)} y={y + (y > 1000 ? -1 : 1) * agarra * 20 * (1 - vuela)} s={0.95} r={rr + vuela * 400 + Math.sin(t * 8 + i) * 6 * agarra} boca="o" brazos={agarra} mx={-0.8} my={0} />)}
          {migas.map(([x, y], i) => <Miga key={i} t={t} i={i} x={x + rueda * (800 - i * 40)} y={y} s={0.75} r={rueda * 720 + Math.sin(t * 5 + i) * 8} boca="o" mx={-1} my={0} />)}
          <Barri t={t} x={xB} y={1290} s={1.4} barre={Math.sin(t * 12) * 20} boca="risa" mx={0.9} />
          <Rot x={720} y={540} ax={700} ay={680} k={prog(t, tBa, tBa + 0.25)}>bacterias</Rot>
        </Cam>
        <Vin />
      </g>
    );
  }
  const q = ease(prog(t, tP - 0.04, d));
  const u = lerp(0.02, 0.5, prog(t, tP - 0.04, d));
  const pB = tripa(u);
  const camino = Array.from({length: 81}, (_, i) => { const p = tripa(i / 80); return `${i ? 'L' : 'M'}${p.x.toFixed(1)} ${p.y.toFixed(1)}`; }).join(' ');
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={lerp(1.9, 1.0, q)} fx={lerp(pB.x, 540, q)} fy={lerp(pB.y, 1050, q)}>
        <FondoAbd t={t} />
        <path d="M140 1520 L140 560 Q140 480 220 480 L860 480 Q940 480 940 560 L940 1520" stroke="#B85A48" strokeWidth={78} fill="none" strokeLinecap="round" />
        <path d="M140 1520 L140 560 Q140 480 220 480 L860 480 Q940 480 940 560 L940 1520" stroke="#E08A70" strokeWidth={30} fill="none" opacity={0.6} strokeLinecap="round" strokeDasharray="30 40" />
        <path d={camino} stroke="#7A1A3A" strokeWidth={112} fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <path d={camino} stroke="#F08CA2" strokeWidth={90} fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <path d={camino} stroke="#FFD0DA" strokeWidth={16} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={0.6} strokeDasharray="40 50" strokeDashoffset={-t * 120} />
        <circle cx={pB.x} cy={pB.y} r={90} fill="url(#tqHalo)" />
        <Barri t={t} x={pB.x} y={pB.y + 14} s={0.3} barre={Math.sin(t * 12) * 18} boca="o" mx={0.5} my={0.5} />
        <Grito t={t} x={300} y={1470} s={230} r={-10} k={prog(t, tAd - 0.05, tAd + 0.15)} txt="?" c="#FFE070" />
      </Cam>
      <Vin />
    </g>
  );
};

// e5 · «Hacia el final del intestino. Y vacío, el aire y el líquido retumban.» · puerta de salida → el tubo como tambor
const EscTambor: React.FC<E> = ({t, d, c}) => {
  const tI = c('intestino'), tV = c('vacío'), tAi = c('aire'), tL = c('líquido'), tRe = c('retumban');
  const tCorte = tV - 0.15;
  if (t < tCorte) {
    const cierra = ease(prog(t, tI + 0.3, tI + 0.55));
    const items = [0, 1, 2, 3, 4, 5, 6];
    return (
      <g>
        <LuzDefs /><MisDefs />
        <Cam z={lerp(1.02, 1.1, prog(t, 0, tCorte))} fx={560} fy={1040}>
          <FondoTubo t={t} y0={600} y1={1480} vel={300} />
          <g transform="translate(800 1040)">
            <path d="M-210 420 L-210 -150 A210 210 0 0 1 210 -150 L210 420 Z" fill="#6A1430" />
            <path d="M-170 420 L-170 -140 A170 170 0 0 1 170 -140 L170 420 Z" fill="#FFF2C8" opacity={1 - cierra * 0.85} />
            <circle cx={0} cy={0} r={300} fill="url(#tqHalo)" opacity={0.9 * (1 - cierra)} />
            <path d={`M-170 420 L-170 -140 A170 170 0 0 1 ${lerp(-170, 0, cierra)} -310 L${lerp(-170, 0, cierra)} 420 Z`} fill="#B8405E" />
            <path d={`M170 420 L170 -140 A170 170 0 0 0 ${lerp(170, 0, cierra)} -310 L${lerp(170, 0, cierra)} 420 Z`} fill="#A8344F" />
            <g transform="translate(0 -360)"><rect x={-150} y={-50} width={300} height={90} rx={20} fill="#1E8A52" /><Txt x={0} y={18} s={52} c="#fff">SALIDA</Txt></g>
          </g>
          {items.map((i) => {
            const k = prog(t, i * 0.13, i * 0.13 + 0.85);
            if (k >= 1) return null;
            const x = lerp(150, 800, k), y = lerp(1320 - (i % 2) * 120, 1180, k), s = lerp(0.8, 0.45, k);
            return i % 2 ? <Bacteria key={i} t={t} i={i} x={x} y={y} s={s} r={Math.sin(t * 10 + i) * 8} boca="feliz" brazos={1} mx={1} /> : <Miga key={i} t={t} i={i} x={x} y={y} s={s} r={k * 360} boca="risa" mx={1} />;
          })}
          <Barri t={t} x={270} y={1340} s={1.05} barre={-30 + Math.sin(t * 9) * 25} boca="risa" mx={0.9} />
          {golpe(t, tI + 0.55, 0.4) > 0 ? [0, 1, 2, 3, 4].map((i) => <circle key={i} cx={800 + (i - 2) * 70} cy={1440 - golpe(t, tI + 0.55, 0.4) * 0 - (1 - golpe(t, tI + 0.55, 0.4)) * 60} r={30 * golpe(t, tI + 0.55, 0.4) + 10} fill="#FFD0DA" opacity={0.6 * golpe(t, tI + 0.55, 0.4)} />) : null}
        </Cam>
        <Vin />
      </g>
    );
  }
  const vib = golpe(t, tRe, 0.7) + 0.35 * golpe(t, tV, 0.4);
  const sh = temb(t, golpe(t, tRe, 0.5), 5, 12);
  const pared = (y: number, k: number) => Array.from({length: 40}, (_, i) => `${i ? 'L' : 'M'}${-200 + i * 38} ${(y + Math.sin(i * 1.3 + t * 40) * 14 * vib * k).toFixed(1)}`).join(' ');
  const bur: [number, number][] = [[300, 860], [560, 820], [800, 880]];
  const got: [number, number][] = [[230, 1290], [440, 1310], [650, 1290], [860, 1305]];
  const salto = t > tL ? 1 : 0.25;
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={lerp(1.0, 1.06, prog(t, tCorte, d))} fx={540 + sh.x} fy={1040 + sh.y}>
        <FondoAbd t={t} />
        <rect x={-500} y={700} width={2080} height={680} fill="#F7B8C6" />
        <rect x={-500} y={700} width={2080} height={680} fill="url(#tqHaloR)" opacity={0.5} />
        {Array.from({length: 7}, (_, i) => <ellipse key={i} cx={-60 + i * 200} cy={1040} rx={40} ry={340} fill="none" stroke="#E0889E" strokeWidth={10} opacity={0.5} />)}
        {t > tV ? [0, 1, 2, 3].map((k) => { const q = ((t - tV) * 0.9 + k / 4) % 1; return <ellipse key={k} cx={540} cy={1040} rx={60 + q * 640} ry={40 + q * 330} fill="none" stroke="#FFFFFF" strokeWidth={8} opacity={0.45 * (1 - q)} />; }) : null}
        <g filter="url(#tqEst)">
          <path d={`${pared(700, 1)} L1330 700 L1330 300 L-200 300 Z`} fill="#D85A7A" />
          <path d={`${pared(1380, -1)} L1330 1380 L1330 1800 L-200 1800 Z`} fill="#D85A7A" />
        </g>
        {bur.map(([x, y], i) => <Burbuja key={i} t={t} i={i} x={x + Math.sin(t * 2 + i) * 20} y={y + Math.sin(t * 3 + i * 2) * 24 - golpe(t, tRe + i * 0.05, 0.4) * 60} s={0.95} boca={t > tAi ? 'risa' : 'feliz'} brillo={golpe(t, tAi, 0.6)} mx={Math.sin(t + i) * 0.6} />)}
        {got.map(([x, y], i) => <Gota key={i} t={t} i={i} x={x} y={y - Math.abs(Math.sin(t * 8 + i * 1.3)) * 90 * salto} s={0.8} r={Math.sin(t * 8 + i) * 8} boca={t > tL ? 'risa' : 'feliz'} />)}
        <Rot x={250} y={560} ax={300} ay={800} k={t < tRe ? prog(t, tAi - 0.05, tAi + 0.2) : 0}>aire</Rot>
        <Rot x={780} y={1500} ax={650} ay={1300} k={t < tRe ? prog(t, tL - 0.05, tL + 0.2) : 0}>líquido</Rot>
        <Grito t={t} x={540} y={620} s={180} r={-6} k={prog(t, tRe - 0.05, tRe + 0.15)} vib={1.2} txt="GRRR" />
        <Grito t={t} x={600} y={1520} s={130} r={8} k={prog(t, tRe + 0.1, tRe + 0.25)} vib={1.2} txt="GRRR" c="#FF8A5A" />
      </Cam>
      <Vin />
    </g>
  );
};

// e6 · «¿Y por qué entonces te entran ganas de comer?» · cocina de noche, persona dudando; en su cabeza, un timbre
const EscGanas: React.FC<E> = ({t, d, c}) => {
  const tP = c('por'), tG = c('ganas');
  const tiembla = t > tG ? 1 : 0;
  const zoomK = easeIn(prog(t, d - 0.45, d));
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={lerp(1.0, 1.08, prog(t, 0, d - 0.45)) + 0.62 * zoomK} fx={lerp(540, 660, zoomK)} fy={lerp(990, 660, zoomK)}>
        <FondoNoche t={t} />
        <Nevera t={t} x={850} y={520} abre={0} />
        <rect x={640} y={1500} width={400} height={14} fill="#CFF2FF" opacity={0.5 + 0.2 * Math.sin(t * 3)} />
        <ellipse cx={850} cy={1530} rx={300} ry={40} fill="#BFE6FF" opacity={0.25} />
        {[[700, 760, '#FF6A6A'], [760, 900, '#FFD650'], [690, 1040, '#7FD0A0']].map(([x, y, col], i) => <circle key={i} cx={x as number} cy={y as number} r={22} fill={col as string} />)}
        <Persona t={t} x={360} y={1090} gesto="duda" rasca={ease(prog(t, 0.05, 0.4)) * (0.88 + 0.12 * Math.sin(t * 14))} mx={0.8 + 0.2 * Math.sin(t * 2)} />
        <Grito t={t} x={170} y={760} s={170} r={-12} k={prog(t, tP - 0.05, tP + 0.15)} txt="?" c="#FFE070" />
        {[[520, 780, 18], [570, 720, 26]].map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r * prog(t, 0.2 + i * 0.1, 0.4 + i * 0.1)} fill="#FFF6E8" />)}
        <g transform={`translate(680 610) scale(${back(prog(t, 0.35, 0.65))})`}>
          <path d={blob(150, 10, 7, 0.25)} fill="#FFF6E8" />
          <clipPath id="tqPiensa"><path d={blob(132, 10, 7, 0.25)} /></clipPath>
          <g clipPath="url(#tqPiensa)">
            <rect x={-200} y={-200} width={400} height={400} fill="url(#tqCerebro)" />
            {[0, 1, 2, 3].map((i) => <path key={i} d={`M-160 ${-90 + i * 60} q40 -30 80 0 t80 0 t80 0 t80 0`} stroke="#FFE0EA" strokeWidth={10} fill="none" opacity={0.4} />)}
            <Grelina t={t} x={0} y={30} s={0.55} vaiven={tiembla * Math.sin(t * 45) * 7} boca={tiembla ? 'o' : 'feliz'} cuerda={200} />
          </g>
        </g>
        <Galletero t={t} x={140} y={1560} s={0.6} />
        <Hojas t={t} x={1040} y={1680} s={1.0} r={-20} />
      </Cam>
      <Vin />
    </g>
  );
};

// Agujas del reloj-plato: tenedor y cuchillo
const Tenedor: React.FC<{a: number; L: number}> = ({a, L}) => (
  <g transform={`rotate(${a})`}>
    <rect x={-9} y={-L * 0.6} width={18} height={L * 0.6 + 20} rx={9} fill="#C4CCD4" />
    <path d={`M-26 ${-L * 0.58} L-26 ${-L} M-9 ${-L * 0.6} L-9 ${-L} M9 ${-L * 0.6} L9 ${-L} M26 ${-L * 0.58} L26 ${-L}`} stroke="#C4CCD4" strokeWidth={10} strokeLinecap="round" />
    <path d={`M-28 ${-L * 0.6} Q0 ${-L * 0.5} 28 ${-L * 0.6}`} stroke="#C4CCD4" strokeWidth={14} fill="none" />
  </g>
);
const Cuchillo: React.FC<{a: number; L: number}> = ({a, L}) => (
  <g transform={`rotate(${a})`}>
    <rect x={-10} y={-L * 0.35} width={20} height={L * 0.35 + 24} rx={10} fill="#5A3A20" />
    <path d={`M-12 ${-L * 0.35} L-12 ${-L} Q20 ${-L * 0.8} 14 ${-L * 0.35} Z`} fill="#DDE3E8" />
  </g>
);

// e7 · «Porque la grelina, una hormona, suele subir justo a tus horas de comer.» · la cocina del cerebro → el reloj-plato
const EscGrelina: React.FC<E> = ({t, d, c}) => {
  const tGr = c('grelina'), tHo = c('hormona'), tSu = c('subir'), tHr = c('horas'), tCo = c('comer');
  if (t < tSu - 0.04) {
    const zk = back(prog(t, tGr - 0.1, tGr + 0.22));
    const flechas = prog(t, tHo - 0.05, tSu);
    return (
      <g>
        <LuzDefs /><MisDefs />
        <Cam z={lerp(0.95, 1.12, zk)} fx={540} fy={lerp(1000, 960, zk)}>
          <FondoCerebro t={t} />
          {[[140, 720, -8], [270, 790, 6]].map(([x, y, r], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${r + Math.sin(t * 2 + i) * 3})`}><line x1={0} y1={-90} x2={0} y2={-20} stroke="#6A4A34" strokeWidth={6} /><g filter="url(#vDuro)"><circle cx={0} cy={50} r={70} fill="#B87A3A" /></g><rect x={-12} y={-30} width={24} height={20} fill="#6A4A34" /></g>)}
          <g transform="translate(900 820)">{[0, 1, 2].map((i) => <g key={i}><rect x={-70 + i * 50} y={-120 + (i % 2) * 20} width={44} height={110 - (i % 2) * 20} rx={10} fill={['#FFC24A', '#7FD0A0', '#FF8A5A'][i]} opacity={0.85} /></g>)}<rect x={-110} y={-10} width={220} height={20} rx={6} fill="#8A5A34" /></g>
          <g transform="translate(540 520)"><rect x={-160} y={-30} width={320} height={40} rx={12} fill="#8A5A34" /><path d="M0 10 L0 120" stroke="#6A3A1A" strokeWidth={10} /></g>
          <circle cx={540} cy={930} r={330} fill="url(#tqHalo)" opacity={0.6 + 0.3 * golpe(t, tGr, 0.5)} />
          <Grelina t={t} x={540} y={900} s={1.5} vaiven={Math.sin(t * 3) * 6 + golpe(t, tGr, 0.5) * 12} boca={t > tGr ? 'risa' : 'feliz'} mx={0.3} my={0.6} cuerda={130} />
          {flechas > 0 ? [-1, 0, 1].map((k) => { const q = (flechas * 1.6 + (k + 1) * 0.2) % 1; return <g key={k} transform={`translate(${540 + k * 150} ${1150 + q * 300})`} opacity={Math.sin(q * Math.PI)}><path d="M0 -50 L0 30 M-30 0 L0 36 L30 0" stroke="#E8323C" strokeWidth={18} fill="none" strokeLinecap="round" strokeLinejoin="round" /></g>; }) : null}
          <Estomago t={t} x={780} y={1440} s={0.72} r={-6} boca={t > tHo ? 'o' : 'feliz'} mx={-0.6} my={-0.8} apr={golpe(t, tHo + 0.4, 0.5)} />
          <Rot x={250} y={1200} ax={430} ay={980} k={prog(t, tGr, tGr + 0.25)}>grelina</Rot>
          <Rot x={250} y={1460} ax={560} ay={1380} k={prog(t, tHo, tHo + 0.25)}>hormona</Rot>
        </Cam>
        <Vin />
      </g>
    );
  }
  const hasta = ease(prog(t, tSu - 0.04, tHr));
  const aH = lerp(-60, 60, hasta) + (t > tHr ? 0 : 0), aM = lerp(-300, 0, hasta);
  const suena = golpe(t, tHr, 0.9);
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={lerp(1.0, 1.08, prog(t, tSu, d))} fx={540} fy={1000}>
        <FondoCerebro t={t + 3} />
        <circle cx={480} cy={1010} r={460} fill="url(#tqHalo)" opacity={0.5 + 0.5 * suena} />
        <g transform="translate(480 1010)">
          <ellipse cx={14} cy={22} rx={360} ry={360} fill="#000" opacity={0.25} />
          <g filter="url(#tqLoza)"><circle r={350} fill="url(#tqLozaG)" /></g>
          <circle r={270} fill="#F8FAFB" />
          <circle r={270} fill="none" stroke="#7FC8B0" strokeWidth={10} />
          <g transform={`translate(${Math.sin((210 * Math.PI) / 180) * 200} ${-Math.cos((210 * Math.PI) / 180) * 200}) scale(0.9)`}><IcoTortilla /></g>
          <g transform={`translate(${Math.sin((60 * Math.PI) / 180) * 200} ${-Math.cos((60 * Math.PI) / 180) * 200}) scale(${0.9 + 0.3 * golpe(t, tHr, 0.5)})`}><IcoLentejas /></g>
          <g transform={`translate(${Math.sin((270 * Math.PI) / 180) * 200} ${-Math.cos((270 * Math.PI) / 180) * 200}) scale(0.9)`}><IcoPollo /></g>
          <Tenedor a={aH} L={170} />
          <Cuchillo a={aM} L={240} />
          <circle r={22} fill="#7FC8B0" />
        </g>
        {suena > 0 ? [0, 1, 2].map((k) => { const q = clamp((t - tHr) * 1.4 - k * 0.25); return q > 0 && q < 1 ? <circle key={k} cx={850} cy={720} r={80 + q * 380} fill="none" stroke="#FF9A3C" strokeWidth={16 * (1 - q)} opacity={1 - q} /> : null; }) : null}
        <path d="M850 470 L850 580" stroke="#6A3A1A" strokeWidth={10} />
        <Grelina t={t} x={850} y={720} s={0.95} vaiven={suena * Math.sin(t * 16) * 28 + Math.sin(t * 3) * 4} boca={t > tHr ? 'risa' : 'feliz'} mx={-0.7} my={0.5} />
        <Estomago t={t} x={170} y={1520} s={0.55} r={-8} boca={t > tCo ? 'risa' : 'o'} mx={0.7} my={-0.7} apr={golpe(t, tHr + 0.2, 0.5)} />
        <Grito t={t} x={760} y={1500} s={90} r={8} k={prog(t, tHr + 0.2, tHr + 0.35)} vib={1} txt="grrr" />
      </Cam>
      <Vin />
    </g>
  );
};

// e8 · «Muchas veces tu tripa no te pide comida: te está limpiando la casa.» · el salón ya limpio → la escoba que brilla y el cartel LIMPIO
const EscLimpio: React.FC<E> = ({t, d, c}) => {
  const tNo = c('no'), tCom = c('comida'), tTe = c('te', 1), tLi = c('limpiando'), tCa = c('casa');
  if (t < tTe - 0.04) {
    const cruz = back(prog(t, tNo - 0.05, tNo + 0.18));
    const sale = easeIn(prog(t, tCom + 0.15, tTe));
    return (
      <g>
        <LuzDefs /><MisDefs />
        <Cam z={lerp(1.0, 1.07, prog(t, 0, tTe))} fx={560} fy={1020}>
          <FondoSalon t={t} limpio={1} luz={1} />
          {Array.from({length: 7}, (_, i) => <Estrella key={i} x={120 + rnd(i, 31) * 860} y={1320 + rnd(i, 32) * 200} k={((t * 0.9 + rnd(i, 33)) % 1)} s={0.6} c="#FFFFFF" />)}
          <g transform={`translate(${760 + sale * 600} ${880 + Math.sin(t * 2.5) * 14}) rotate(${sale * 30 + golpe(t, tCom, 0.4) * Math.sin(t * 40) * 8})`}>
            <Platito x={0} y={0} s={1.3} />
            {cruz > 0 ? <g transform={`scale(${cruz})`}><path d="M-170 -130 L170 130 M170 -130 L-170 130" stroke="#E8323C" strokeWidth={44} strokeLinecap="round" /></g> : null}
          </g>
          <g transform="translate(640 1450)"><path d="M-90 -10 L90 -10 L120 50 L-120 50 Z" fill="#E8664A" /><rect x={-14} y={-150} width={28} height={140} rx={10} fill="#C04A2A" />{[0, 1, 2].map((i) => <circle key={i} cx={-50 + i * 50} cy={30} r={12} fill="#C98A44" />)}</g>
          <Barri t={t} x={300} y={1340} s={1.3} r={-4} barre={-18 + Math.sin(t * 1.5) * 3} boca={t > tNo ? 'feliz' : 'risa'} mx={0.9} my={-0.3} />
        </Cam>
        <Vin />
      </g>
    );
  }
  const neon = prog(t, tLi - 0.05, tLi + 0.1);
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={lerp(1.15, 1.25, prog(t, tTe, d))} fx={540} fy={1080}>
        <FondoSalon t={t} limpio={1} luz={neon} />
        <g transform="translate(560 760)">
          <rect x={-300} y={-110} width={600} height={200} rx={40} fill="#2A0614" opacity={0.85} />
          <rect x={-300} y={-110} width={600} height={200} rx={40} fill="none" stroke="#FFE070" strokeWidth={10} opacity={0.3 + 0.7 * neon} />
          {neon > 0 ? <circle cx={0} cy={0} r={380} fill="url(#tqHalo)" opacity={neon * 0.7 + golpe(t, tLi + 0.1, 0.5) * 0.3} /> : null}
          <Txt x={0} y={38} s={112} c={neon > 0 ? '#FFF6C0' : '#5A3A3A'}>LIMPIO</Txt>
        </g>
        {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => <Estrella key={i} x={600 + Math.cos(i * 0.8) * 260} y={1340 + Math.sin(i * 1.3) * 120} k={prog(t, tTe + i * 0.1, tTe + 0.4 + i * 0.1)} s={0.9} c="#FFFFFF" />)}
        {[0, 1, 2, 3, 4, 5].map((i) => <Estrella key={`c${i}`} x={300 + i * 110} y={1000 + (i % 2) * 120} k={prog(t, tCa + i * 0.05, tCa + 0.45 + i * 0.05)} s={1.2} c="#FFE070" />)}
        <ellipse cx={560} cy={1480} rx={420} ry={50} fill="#FFFFFF" opacity={0.3} />
        <Barri t={t} x={420} y={1370} s={1.7} barre={Math.sin(t * 13) * 24} boca="risa" mx={0.6} my={-0.3} />
      </Cam>
      <Vin />
    </g>
  );
};

// Móvil visto desde arriba sobre la mesa (para el envío)
const MovilMesa: React.FC<{x: number; y: number; r?: number; s?: number; t: number; children?: React.ReactNode}> = ({x, y, r = 0, s = 1, children}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <rect x={-150} y={-280} width={300} height={560} rx={44} fill="#000" opacity={0.3} transform="translate(12 14)" />
    <rect x={-150} y={-280} width={300} height={560} rx={44} fill="#1A2420" />
    <rect x={-134} y={-262} width={268} height={524} rx={32} fill="#164A34" />
    {children}
  </g>
);

// e9 · «Mándaselo a quien dice «mi tripa me habla» en cada reunión.» · el envío vuela → la barriga saluda y las tazas se ríen
const EscEnvia: React.FC<E> = ({t, d, c}) => {
  const tM = c('Mándaselo'), tMi = c('mi'), tHa = c('habla'), tRe = c('reunión');
  if (t < tMi - 0.04) {
    return (
      <g>
        <LuzDefs /><MisDefs />
        <Cam z={lerp(1.0, 1.06, prog(t, 0, tMi))} fx={540} fy={1000}>
          <FondoOficina t={t + 2} />
          <Portatil x={820} y={600} r={10} />
          <Taza t={t} x={190} y={640} i={0} />
          <Taza t={t} x={920} y={1000} i={1} s={0.9} />
          <MovilMesa t={t} x={330} y={1150} r={-12}>
            <MiniReel id="e9a" s={1.3}><rect x={-90} y={-150} width={180} height={300} fill="#3E0A22" /><Estomago t={t} x={0} y={20} s={0.3} boca="o" /></MiniReel>
          </MovilMesa>
          <MovilMesa t={t} x={800} y={1380} r={14} s={0.75}><circle cx={0} cy={-60} r={70} fill="#E8EEF6" /><circle cx={0} cy={-80} r={30} fill="#F2C29A" /><path d="M-50 -20 Q0 -60 50 -20" fill="#5B80CC" /></MovilMesa>
          <EnvioVuela t={t} t0={tM + 0.1} t1={tMi - 0.12} de={{x: 330, y: 1150}} a={{x: 800, y: 1380}} alto={420} s0={1.1} s1={0.6}>
            <MiniReel id="e9b" s={1}><rect x={-90} y={-150} width={180} height={300} fill="#3E0A22" /><Estomago t={t} x={0} y={20} s={0.3} boca="risa" /></MiniReel>
          </EnvioVuela>
          <Hojas t={t} x={-40} y={1700} s={1.1} r={40} />
        </Cam>
        <Vin />
      </g>
    );
  }
  const risa = t > tHa;
  const salta = (i: number) => golpe(t, tRe + i * 0.06, 0.4) * 1.2;
  const bocad = back(prog(t, tHa - 0.08, tHa + 0.15));
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={lerp(1.05, 1.0, ease(prog(t, tMi, d)))} fx={540} fy={1010}>
        <FondoOficina t={t} />
        <Portatil x={830} y={560} r={6} />
        <Libreta x={210} y={1470} r={-8} />
        <Taza t={t} x={190} y={650} i={0} cara boca={risa ? 'risa' : 'feliz'} salta={salta(0)} />
        <Taza t={t} x={920} y={1020} i={1} s={0.9} cara boca={risa ? 'risa' : 'feliz'} salta={salta(1)} />
        <Taza t={t} x={160} y={1110} i={2} s={0.95} cara boca={risa ? 'risa' : 'feliz'} salta={salta(2)} />
        <Taza t={t} x={860} y={1420} i={3} cara boca={risa ? 'risa' : 'feliz'} salta={salta(3)} />
        <Recorte t={t} x={530} y={1040} R={260}>
          <Estomago t={t} x={0} y={40} s={0.85} boca={risa ? 'risa' : 'feliz'} rubor={0.5} r={Math.sin(t * 5) * 4} mx={0.5} my={-0.5} />
        </Recorte>
        {bocad > 0 ? (
          <g transform={`translate(700 690) scale(${bocad})`}>
            <path d="M-60 60 L-120 150 L10 70 Z" fill="#FFFDF4" />
            <rect x={-190} y={-80} width={380} height={160} rx={70} fill="#FFFDF4" />
            <Txt x={0} y={30} s={88} c="#C2405E">¡hola!</Txt>
          </g>
        ) : null}
      </Cam>
      <Vin />
    </g>
  );
};

// Jarra de agua que vierte
const Jarra: React.FC<{x: number; y: number; r?: number; s?: number}> = ({x, y, r = 0, s = 1}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <g filter="url(#tqVidrio)"><path d="M-90 -140 L90 -140 L110 140 Q0 170 -110 140 Z" fill="#D8F0FA" opacity={0.8} /></g>
    <path d="M-80 -20 L80 -20 L100 135 Q0 160 -100 135 Z" fill="url(#tqAguaL)" />
    <path d="M90 -100 C170 -100 170 80 100 80" stroke="#BFE0EE" strokeWidth={22} fill="none" />
    <path d="M-90 -140 L-130 -170 L-60 -150 Z" fill="#D8F0FA" />
    <path d="M-60 -110 L-50 100" stroke="#fff" strokeWidth={14} opacity={0.6} strokeLinecap="round" />
  </g>
);

// e10 · «Si ruge y no es hora, bebe agua y espera.» · la tripa ruge a las once junto al galletero con candado → vaso de agua y espera
const EscAgua: React.FC<E> = ({t, d, c}) => {
  const tRu = c('ruge'), tHo = c('hora'), tBe = c('bebe'), tAg = c('agua'), tEs = c('espera');
  if (t < tBe - 0.04) {
    return (
      <g>
        <LuzDefs /><MisDefs />
        <Cam z={lerp(1.0, 1.08, prog(t, 0, tBe))} fx={540} fy={1000}>
          <Fondo t={t} tono="salvia" mesa={1300} />
          <Reloj x={790} y={720} R={140} h={11} m={0} golpeK={golpe(t, tHo, 0.4)} />
          <Grito t={t} x={790} y={980} s={64} k={prog(t, tHo, tHo + 0.15)} txt="no es hora" c="#C0392B" />
          <Estomago t={t} x={330} y={1120} s={0.85} boca="o" apr={golpe(t, tRu, 0.5)} mx={0.6} my={0.3} rubor={0.6} />
          <Grito t={t} x={330} y={700} s={120} r={-10} k={prog(t, tRu - 0.05, tRu + 0.15)} vib={1} txt="GRRR" />
          <Galletero t={t} x={760} y={1420} s={0.85} tb={golpe(t, tRu, 0.6)} />
          <Hojas t={t} x={-30} y={1650} s={1.0} r={35} />
        </Cam>
        <Vin />
      </g>
    );
  }
  const lleno = ease(prog(t, tBe, tEs + 0.25)) * 0.82;
  const chorro = prog(t, tBe - 0.04, tBe + 0.1) * (1 - prog(t, tEs + 0.2, tEs + 0.35));
  const topW = 1320 + lerp(10, -330, lleno) * 1.4;
  const duerme = prog(t, tEs, tEs + 0.25);
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={lerp(1.0, 1.05, prog(t, tBe, d))} fx={540} fy={1000}>
        <Fondo t={t + 1} tono="salvia" mesa={1330} />
        <Reloj x={850} y={960} R={95} h={11 + duerme * 0.5} m={duerme * 30} golpeK={golpe(t, tEs, 0.3)} />
        <Galletero t={t} x={170} y={1430} s={0.65} />
        <Jarra x={760} y={600} r={-38} s={1.0} />
        {chorro > 0 ? <path d={`M660 640 Q560 700 ${500} ${topW}`} stroke="#9FDCF5" strokeWidth={26 * chorro} fill="none" strokeLinecap="round" opacity={0.9} /> : null}
        <Vaso x={480} y={1330} s={1.4} lleno={lleno} t={t} brillo={golpe(t, tAg + 0.15, 0.6)} />
        {duerme > 0 ? (
          <g>
            <Barri t={t} x={500} y={770} s={0.42 * back(duerme)} escoba={false} casco boca="feliz" mx={0} my={0.6} />
            {[0, 1, 2].map((i) => { const q = (t * 0.8 + i / 3) % 1; return <Txt key={i} x={600 + q * 80} y={690 - q * 160} s={50 + i * 10} c="#2A4A6A" o={Math.sin(q * Math.PI) * duerme}>z</Txt>; })}
          </g>
        ) : null}
      </Cam>
      <Vin />
    </g>
  );
};

// e11 · «Son las nueve, la tripa ruge y no sabes qué cenar.» · nevera abierta, luz fría, persona perdida
const EscProblema: React.FC<E> = ({t, d, c}) => {
  const tN = c('nueve'), tRu = c('ruge'), tSa = c('sabes');
  const zk = ease(prog(t, tRu - 0.1, tRu + 0.2));
  const cierra = ease(prog(t, d - 0.3, d - 0.08));
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={lerp(1.0, 1.12, zk)} fx={lerp(540, 500, zk)} fy={lerp(1000, 1080, zk)}>
        <FondoNoche t={t} />
        <Reloj x={180} y={640} R={95} h={9} m={0} golpeK={golpe(t, tN, 0.4)} />
        <circle cx={760} cy={1000} r={620} fill="url(#tqHaloF)" opacity={0.65 * (1 - cierra)} />
        <Nevera t={t} x={760} y={520} abre={1 - cierra} />
        <Persona t={t} x={330} y={1110} gesto={t > tSa ? 'duda' : 'susto'} rasca={ease(prog(t, tSa - 0.05, tSa + 0.3))} mx={0.9} frio={1 - cierra} />
        <Grito t={t} x={330} y={1430} s={110} r={-6} k={prog(t, tRu - 0.05, tRu + 0.15)} vib={1} txt="GRRR" />
        {[[650, 640], [800, 580], [940, 680]].map(([x, y], i) => <Grito key={i} t={t} x={x} y={y + Math.sin(t * 4 + i) * 10} s={130 + i * 20} r={(i - 1) * 12} k={prog(t, tSa + i * 0.08, tSa + 0.15 + i * 0.08)} txt="?" c="#FFE070" />)}
      </Cam>
      <Vin />
    </g>
  );
};

const FILAS = [
  {titulo: 'Lentejas', sub: 'con verduras', icono: <IcoLentejas />},
  {titulo: 'Tortilla', sub: 'de patata', icono: <IcoTortilla />},
  {titulo: 'Pollo con arroz', sub: 'la cena de hoy', icono: <IcoPollo />},
];
const Corazon: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => <path d="M0 30 C-60 -10 -40 -60 0 -30 C40 -60 60 -10 0 30 Z" transform={`translate(${x} ${y}) scale(${s})`} fill="#FF4F6E" />;

// e12 · «Con Caluru la cena ya está decidida: abres, cocinas y listo.» · la misma cocina, cálida, con el plan → olla y sartén
const EscCaluru: React.FC<E> = ({t, d, c}) => {
  const tDe = c('decidida'), tAb = c('abres'), tCo = c('cocinas'), tLi = c('listo');
  if (t < tAb - 0.04) {
    const chk = back(prog(t, tDe - 0.05, tDe + 0.2));
    return (
      <g>
        <LuzDefs /><MisDefs />
        <Cam z={lerp(1.0, 1.05, prog(t, 0, tAb))} fx={540} fy={1000}>
          <FondoNoche t={t} calido={1} />
          <circle cx={640} cy={980} r={560} fill="url(#tqHalo)" opacity={0.6 + 0.3 * golpe(t, tDe, 0.6)} />
          <Nevera t={t} x={860} y={520} abre={0} />
          <Persona t={t} x={240} y={1160} s={0.9} gesto="alivio" mx={0.9} />
          <Movil id="e12a" x={650} y={1000} s={0.7} r={4} entra={easeOut(prog(t, -0.3, 0.15))} sub="Tu semana" brillo={golpe(t, tDe, 0.6)}>
            <PantallaPlan t={t + 2} tDias={0} tFilas={0} filas={FILAS} hoy={2} destaca={2} tDestaca={tDe + 2} />
            {chk > 0 ? <g transform={`translate(262 245) scale(${chk})`}><circle r={46} fill="#2F9468" /><path d="M-20 0 L-6 16 L22 -16" stroke="#fff" strokeWidth={11} fill="none" strokeLinecap="round" strokeLinejoin="round" /></g> : null}
          </Movil>
          <g transform={`translate(150 690) rotate(${Math.sin(t * 2) * 5})`}>
            <Estomago t={t} x={0} y={0} s={0.36} boca="risa" mx={0.8} my={0.5} />
            <Corazon x={70} y={-120 - (t % 1) * 30} s={0.8 + 0.4 * golpe(t, tDe, 0.4)} />
          </g>
        </Cam>
        <Vin />
      </g>
    );
  }
  const vap = prog(t, tCo - 0.05, tCo + 0.3);
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={lerp(1.08, 1.0, ease(prog(t, tAb, d)))} fx={540} fy={1060}>
        <FondoNoche t={t + 2} calido={1} />
        <circle cx={540} cy={1100} r={600} fill="url(#tqHalo)" opacity={0.6 + 0.4 * golpe(t, tLi, 0.6)} />
        <Movil id="e12b" x={560} y={860} s={0.56} r={-3} sub="Tu semana">
          <PantallaPlan t={t + 2} tDias={0} tFilas={0} filas={FILAS} hoy={2} />
          <g transform="translate(262 245)"><circle r={46} fill="#2F9468" /><path d="M-20 0 L-6 16 L22 -16" stroke="#fff" strokeWidth={11} fill="none" strokeLinecap="round" strokeLinejoin="round" /></g>
        </Movil>
        <rect x={-100} y={1380} width={1280} height={50} rx={10} fill="#3A3A3E" />
        {[260, 740].map((x) => <ellipse key={x} cx={x} cy={1388} rx={190} ry={24} fill="#FF6A2A" opacity={0.6 * vap} />)}
        <Olla t={t} x={260} y={1385} s={1.45} vapor={vap} />
        <Sarten t={t} x={700} y={1400} s={1.35} vapor={vap} />
        <g transform={`translate(${880} ${640 + Math.sin(t * 3) * 10})`}>
          <Estomago t={t} x={0} y={0} s={0.42} boca="risa" mx={-0.8} my={0.6} />
          <Corazon x={-60} y={-130} s={0.7} />
        </g>
        {[0, 1, 2, 3, 4, 5, 6].map((i) => <Estrella key={i} x={540 + Math.cos(i * 0.9) * 360} y={1000 + Math.sin(i * 1.7) * 300} k={prog(t, tLi + i * 0.04, tLi + 0.4 + i * 0.04)} s={1.3} c="#FFE070" />)}
      </Cam>
      <Vin />
    </g>
  );
};

// e13 · «Si tienes iPhone, comenta APP y te envío Caluru.» · verde Caluru, APP grande, todos alrededor
const EscCTA: React.FC<E> = ({t, d, c}) => {
  const tI = c('iPhone'), tApp = c('APP'), tEnv = c('envío'), tCal = c('Caluru');
  const z = t < d - 0.5 ? lerp(1.0, 1.06, ease(prog(t, 0, d - 0.5))) : lerp(1.06, 1.0, ease(prog(t, d - 0.5, d)));
  const pulso = 1 + golpe(t, tApp, 0.35) * 0.12;
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={z} fx={540} fy={1000}>
        <FondoVerde t={t} luz={golpe(t, tCal, 0.8)} />
        <Burbuja t={t} x={170} y={560 + Math.sin(t * 2) * 12} s={0.85} i={1} boca="risa" mx={0.6} my={0.5} />
        <Bacteria t={t} x={540} y={540 + Math.sin(t * 2 + 2) * 10} s={0.8} i={1} boca="risa" brazos={1} my={0.5} />
        <Gota t={t} x={900} y={560 + Math.sin(t * 2 + 1) * 12} s={0.9} i={2} boca="risa" mx={-0.6} my={0.5} />
        <ComentarioAPP t={t} tCom={tI} tApp={0} tEnv={tEnv} escribe={false} x={540} y={820} s={1.12} avatar={<Estomago t={t} x={0} y={10} s={0.2} boca="risa" />} tarjetaPos={{x: 540, y: 1190}} tarjetaDesde="abajo" />
        <g transform={`translate(${540 - 212 * 1.12} ${820 + 80 * 1.12}) scale(${pulso * 1.12})`}><Txt x={0} y={0} s={150} c="#1E6A4A" a="start" ls={8}>APP</Txt></g>
        <Barri t={t} x={200} y={1470} s={0.85} barre={Math.sin(t * 10) * 15} boca="risa" mx={0.6} my={-0.5} />
        <Estomago t={t} x={540} y={1490} s={0.6} boca="risa" mx={0} my={-0.6} />
        <Grelina t={t} x={860} y={1450} s={0.85} vaiven={Math.sin(t * 6) * 10} boca="risa" mx={-0.6} my={-0.5} />
        {[0, 1, 2, 3, 4, 5].map((i) => <Estrella key={i} x={540 + Math.cos(i) * 420} y={1100 + Math.sin(i * 2) * 340} k={prog(t, tCal + i * 0.05, tCal + 0.45 + i * 0.05)} s={1.1} c="#FFF6C0" />)}
      </Cam>
      <Vin />
    </g>
  );
};

export const tramos: Tramo[] = [
  {de: 0, a: 0, C: EscGancho},
  {de: 1, a: 1, C: EscSalon},
  {de: 2, a: 2, C: EscOla},
  {de: 3, a: 3, C: EscMisterio},
  {de: 4, a: 4, C: EscEmpuja},
  {de: 5, a: 5, C: EscTambor},
  {de: 6, a: 6, C: EscGanas},
  {de: 7, a: 7, C: EscGrelina},
  {de: 8, a: 8, C: EscLimpio},
  {de: 9, a: 9, C: EscEnvia},
  {de: 10, a: 10, C: EscAgua},
  {de: 11, a: 11, C: EscProblema},
  {de: 12, a: 12, C: EscCaluru},
  {de: 13, a: 13, C: EscCTA},
];
