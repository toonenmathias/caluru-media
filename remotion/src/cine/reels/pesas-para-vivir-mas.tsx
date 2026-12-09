// «¿Por qué quien levanta pesas suele vivir más?» — El cuartel de guardia del músculo.
// Las fibras rojas son una brigada con tres puestos: 1 el azúcar (esponjas que beben del río), 2 la reserva (almacén de
// ladrillos de proteína que se presta a una cama), 3 las caídas (la red de rescate). Luego un gimnasio diminuto, la feria
// de fuerza, el envío, la semana, el plato, la app y el comentario sobre el escudo. Todo dibujado a medida aquí.
import React from 'react';
import {Cam, Chip, Fuente, Globulo, K, Llave, Terron, Txt, Vineta, back, clamp, ease, easeIn, easeOut, golpe, lerp, lerpP, prog, rnd} from '../base';
import type {E, P, Tramo} from '../base';
import {CaluCuerpo} from '../CaluCuerpo';
import {Cabeza, Confeti, EnvioVuela, MiniReel, Movil, MovilMini, Sello, TarjetaCaluru} from '../kit';

const ROJO = '#D62828', FIB_OSC = '#5E0C12', ORO = '#F2C14E', LAD = '#E9B872';

const FzDefs: React.FC = () => (
  <defs>
    <linearGradient id="fzFib" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#7E1219" /><stop offset="0.42" stopColor="#E3424C" /><stop offset="1" stopColor="#8E141C" /></linearGradient>
    <linearGradient id="fzFibH" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8E141C" /><stop offset="0.42" stopColor="#E3424C" /><stop offset="1" stopColor="#6E1017" /></linearGradient>
    <radialGradient id="fzHierro" cx="35%" cy="30%" r="80%"><stop offset="0" stopColor="#737A83" /><stop offset="1" stopColor="#1B1E23" /></radialGradient>
    <linearGradient id="fzCromo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#F4F6F8" /><stop offset="0.5" stopColor="#9AA2AA" /><stop offset="1" stopColor="#474E55" /></linearGradient>
    <radialGradient id="fzGym" cx="50%" cy="34%" r="82%"><stop offset="0" stopColor="#5A2C1A" /><stop offset="0.55" stopColor="#24100A" /><stop offset="1" stopColor="#080404" /></radialGradient>
    <linearGradient id="fzGoma" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#34343A" /><stop offset="1" stopColor="#0B0B0D" /></linearGradient>
    <linearGradient id="fzRio" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8E1028" /><stop offset="0.5" stopColor="#D8304A" /><stop offset="1" stopColor="#7A0D22" /></linearGradient>
    <linearGradient id="fzLad" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#F8D9A6" /><stop offset="1" stopColor="#C98A45" /></linearGradient>
    <radialGradient id="fzCono" cx="50%" cy="0%" r="100%"><stop offset="0" stopColor="#FFE9C2" stopOpacity="0.5" /><stop offset="1" stopColor="#FFE9C2" stopOpacity="0" /></radialGradient>
    <radialGradient id="fzCalido" cx="50%" cy="40%" r="80%"><stop offset="0" stopColor="#8A5530" /><stop offset="0.6" stopColor="#3E2213" /><stop offset="1" stopColor="#150A05" /></radialGradient>
    <radialGradient id="fzHosp" cx="50%" cy="40%" r="80%"><stop offset="0" stopColor="#35556A" /><stop offset="1" stopColor="#0E1C25" /></radialGradient>
    <linearGradient id="fzPiel" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#F0C7A8" /><stop offset="1" stopColor="#C28A68" /></linearGradient>
    <linearGradient id="fzMadera" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#8A5A30" /><stop offset="0.5" stopColor="#B88048" /><stop offset="1" stopColor="#7A4C26" /></linearGradient>
    <linearGradient id="fzTorre" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stopColor="#3FA36B" /><stop offset="0.5" stopColor="#F2C14E" /><stop offset="1" stopColor="#D62828" /></linearGradient>
    <radialGradient id="fzCorazon" cx="40%" cy="35%" r="70%"><stop offset="0" stopColor="#FF9A9A" /><stop offset="1" stopColor="#B0141E" /></radialGradient>
    <radialGradient id="fzNoche" cx="50%" cy="30%" r="85%"><stop offset="0" stopColor="#4A1E26" /><stop offset="0.6" stopColor="#1A0A10" /><stop offset="1" stopColor="#060305" /></radialGradient>
    <linearGradient id="fzCalle" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2C3846" /><stop offset="1" stopColor="#0E141A" /></linearGradient>
    <linearGradient id="fzPasillo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3B4652" /><stop offset="1" stopColor="#1A2028" /></linearGradient>
    <linearGradient id="fzBaston" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#6B3E1E" /><stop offset="0.5" stopColor="#A86A36" /><stop offset="1" stopColor="#5A3216" /></linearGradient>
    <linearGradient id="fzCarpa" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#7A1418" /><stop offset="1" stopColor="#B52026" /></linearGradient>
  </defs>
);

// ── Piezas del mundo ─────────────────────────────────────────────────────────────────────
// Fuente agrandada (las de serie salen pequeñas): escala hasta ~1000 px de ancho como mucho
const FuenteG: React.FC<{x: number; y: number; texto: string; k: number}> = ({x, y, texto, k}) => {
  if (texto.length < 12) return <g transform={`translate(${x} ${y}) scale(2)`}><Fuente x={0} y={0} texto={texto} k={k} /></g>;
  if (k <= 0) return null;
  const w = texto.length * 21 + 110;
  return (
    <g transform={`translate(${x} ${y}) scale(${back(k)})`}>
      <rect x={-w / 2} y={-40} width={w} height={80} rx={16} fill={K.crema} stroke={K.linea} strokeWidth={6} />
      <rect x={-w / 2 + 20} y={-22} width={30} height={44} rx={4} fill="none" stroke={K.linea} strokeWidth={5} />
      <path d={`M${-w / 2 + 27} -8 h16 M${-w / 2 + 27} 4 h16`} stroke={K.linea} strokeWidth={4} />
      <Txt x={30} y={14} s={40} c={K.linea} w={700}>{texto}</Txt>
    </g>
  );
};

// Una fibra muscular: haz alargado con estrías
const Fibra: React.FC<{x: number; y: number; w: number; h: number; t: number; i?: number; o?: number; horizontal?: boolean}> = ({x, y, w, h, t, i = 0, o = 1, horizontal = false}) => {
  const ond = Math.sin(t * 3 + i) * 3;
  const n = Math.floor(h / 26);
  return (
    <g transform={`translate(${x} ${y}) rotate(${horizontal ? 90 : 0})`} opacity={o}>
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={w / 2} fill="url(#fzFib)" stroke={K.linea} strokeWidth={6} />
      {Array.from({length: n}, (_, j) => { const yy = -h / 2 + 18 + j * 26; return <path key={j} d={`M${-w / 2 + 8} ${yy + ond * 0.3} Q0 ${yy + 6 + ond} ${w / 2 - 8} ${yy + ond * 0.3}`} stroke={FIB_OSC} strokeWidth={3} fill="none" opacity={0.5} />; })}
      <rect x={-w / 2 + w * 0.18} y={-h / 2 + 16} width={w * 0.14} height={h - 32} rx={w * 0.07} fill="#FFB0B4" opacity={0.42} />
    </g>
  );
};

// El escudo de fibras rojas. k: 0 plegado → 1 abierto · giro: grados de la cámara rodeándolo
const ESCUDO = 'M0 -300 C120 -300 220 -268 280 -230 C296 -40 230 170 0 320 C-230 170 -296 -40 -280 -230 C-220 -268 -120 -300 0 -300 Z';
const Escudo: React.FC<{id: string; t: number; x: number; y: number; s?: number; k?: number; giro?: number; latido?: number; o?: number}> = ({id, t, x, y, s = 1, k = 1, giro = 0, latido = 0, o = 1}) => {
  const sx = Math.max(0.08, Math.cos((giro * Math.PI) / 180));
  return (
    <g transform={`translate(${x} ${y}) scale(${s * sx * lerp(0.25, 1, k)} ${s * lerp(0.45, 1, k) * (1 + latido * 0.03)})`} opacity={o}>
      <path d={ESCUDO} transform="translate(16 26)" fill="#000" opacity={0.35} />
      <clipPath id={`fzEsc${id}`}><path d={ESCUDO} /></clipPath>
      <path d={ESCUDO} fill={FIB_OSC} />
      <g clipPath={`url(#fzEsc${id})`}>
        {Array.from({length: 11}, (_, i) => <Fibra key={i} x={-275 + i * 55} y={10 + Math.sin(t * 2 + i) * 6 + (1 - k) * (i % 2 ? 140 : -140)} w={58} h={680} t={t} i={i} />)}
        <path d="M-300 -40 C-120 -10 120 -70 300 -30" stroke="#F4D7C0" strokeWidth={22} fill="none" opacity={0.55} />
        <path d="M-300 150 C-120 180 120 120 300 160" stroke="#F4D7C0" strokeWidth={16} fill="none" opacity={0.4} />
        <rect x={-320} y={-320} width={640} height={170} fill="#fff" opacity={0.07} />
        <rect x={60 + giro * 3} y={-320} width={260} height={680} fill="#000" opacity={0.12 + giro / 300} />
      </g>
      <path d={ESCUDO} fill="none" stroke={K.linea} strokeWidth={14} />
      <path d={ESCUDO} fill="none" stroke={ORO} strokeWidth={8} opacity={0.85} transform="scale(0.93)" />
      <path d="M-200 -238 Q-60 -280 120 -262" stroke="#fff" strokeWidth={14} strokeLinecap="round" fill="none" opacity={0.35} />
    </g>
  );
};

// Corazón pequeño que late
const CORAZON = 'M0 70 C-90 10 -120 -50 -80 -90 C-50 -118 -12 -104 0 -76 C12 -104 50 -118 80 -90 C120 -50 90 10 0 70 Z';
const Corazon: React.FC<{x: number; y: number; s?: number; t: number; fuerte?: number}> = ({x, y, s = 1, t, fuerte = 0}) => {
  const lat = Math.max(golpe(t % 0.75, 0, 0.22), fuerte);
  return (
    <g transform={`translate(${x} ${y}) scale(${s * (1 + lat * 0.13)})`}>
      <path d={CORAZON} fill="#FF4A4A" opacity={0.18 + 0.3 * lat} transform="scale(1.45)" />
      <path d="M-14 -96 C-16 -130 -6 -150 10 -156 M22 -92 C26 -126 46 -140 60 -138" stroke={K.linea} strokeWidth={24} strokeLinecap="round" fill="none" />
      <path d="M-14 -96 C-16 -130 -6 -150 10 -156 M22 -92 C26 -126 46 -140 60 -138" stroke="#E0566A" strokeWidth={13} strokeLinecap="round" fill="none" />
      <path d={CORAZON} fill="url(#fzCorazon)" stroke={K.linea} strokeWidth={8} />
      <path d="M-30 -60 C-10 -20 10 0 40 10" stroke="#8E0E18" strokeWidth={6} fill="none" opacity={0.6} />
      <path d="M-62 -66 Q-48 -86 -26 -82" stroke="#fff" strokeWidth={10} fill="none" strokeLinecap="round" opacity={0.65} />
    </g>
  );
};

// Mancuerna vista de lado (unos 620 px de ancho a s = 1). abre: 0 cerrada → 1 los discos se separan y se van
const Mancuerna: React.FC<{x: number; y: number; s?: number; r?: number; abre?: number; o?: number}> = ({x, y, s = 1, r = 0, abre = 0, o = 1}) => {
  const lado = (sg: 1 | -1) => (
    <g transform={`translate(${sg * abre * 260} ${-abre * 80}) rotate(${sg * abre * 40}) scale(${sg} 1)`} opacity={1 - abre}>
      <rect x={146} y={-160} width={68} height={320} rx={18} fill="url(#fzHierro)" stroke={K.linea} strokeWidth={9} />
      <rect x={160} y={-140} width={12} height={280} rx={6} fill="#fff" opacity={0.22} />
      <rect x={214} y={-124} width={54} height={248} rx={16} fill="url(#fzHierro)" stroke={K.linea} strokeWidth={9} />
      <rect x={226} y={-104} width={10} height={208} rx={5} fill="#fff" opacity={0.18} />
      <rect x={268} y={-40} width={30} height={80} rx={10} fill="url(#fzCromo)" stroke={K.linea} strokeWidth={7} />
      <circle cx={180} cy={0} r={18} fill={ROJO} stroke={K.linea} strokeWidth={5} />
    </g>
  );
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} opacity={o}>
      <g opacity={1 - abre}>
        <rect x={-150} y={-24} width={300} height={48} rx={14} fill="url(#fzCromo)" stroke={K.linea} strokeWidth={8} />
        {Array.from({length: 13}, (_, i) => <line key={i} x1={-110 + i * 18} y1={-16} x2={-104 + i * 18} y2={16} stroke="#5F666E" strokeWidth={3} />)}
      </g>
      {lado(-1)}{lado(1)}
    </g>
  );
};

// Caseta de guardia hecha de fibras, con su número y un guardia que se asoma cuando se enciende
const Guardia: React.FC<{x: number; y: number; s?: number; t: number; i?: number; boca?: 'o' | 'feliz' | 'seria'; mira?: number; salto?: number}> = ({x, y, s = 1, t, i = 0, boca = 'feliz', mira = 0, salto = 0}) => (
  <g transform={`translate(${x} ${y - salto}) scale(${s}) rotate(${Math.sin(t * 2.4 + i) * 3})`}>
    <rect x={-48} y={-86} width={96} height={170} rx={48} fill="url(#fzFib)" stroke={K.linea} strokeWidth={7} />
    {[0, 1, 2, 3].map((j) => <path key={j} d={`M-36 ${-20 + j * 26} Q0 ${-14 + j * 26} 36 ${-20 + j * 26}`} stroke={FIB_OSC} strokeWidth={3} fill="none" opacity={0.5} />)}
    <ellipse cx={-18} cy={-34} rx={14} ry={17} fill="#fff" stroke={K.linea} strokeWidth={4} />
    <ellipse cx={18} cy={-34} rx={14} ry={17} fill="#fff" stroke={K.linea} strokeWidth={4} />
    <circle cx={-18 + mira * 5} cy={-31} r={7} fill={K.linea} /><circle cx={18 + mira * 5} cy={-31} r={7} fill={K.linea} />
    {boca === 'feliz' ? <path d="M-16 -4 Q0 12 16 -4" stroke={K.linea} strokeWidth={5} fill="none" strokeLinecap="round" /> : boca === 'o' ? <ellipse cx={0} cy={2} rx={8} ry={10} fill="#3A0508" /> : <path d="M-12 0 L12 0" stroke={K.linea} strokeWidth={5} strokeLinecap="round" />}
    <path d="M-54 -62 C-54 -118 54 -118 54 -62 Z" fill={K.crema} stroke={K.linea} strokeWidth={6} />
    <rect x={-62} y={-66} width={124} height={14} rx={7} fill={ORO} stroke={K.linea} strokeWidth={5} />
  </g>
);

const Caseta: React.FC<{id: string; x: number; y: number; s?: number; n: string; luz: number; t: number; i: number}> = ({id, x, y, s = 1, n, luz, t, i}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={6} rx={170} ry={24} fill="#000" opacity={0.4} />
    {luz > 0 ? <ellipse cx={0} cy={-170} rx={190} ry={230} fill={ORO} opacity={0.14 * luz} /> : null}
    <clipPath id={`fzCas${id}`}><rect x={-130} y={-330} width={260} height={330} rx={10} /></clipPath>
    <g clipPath={`url(#fzCas${id})`}>
      {[0, 1, 2, 3, 4].map((j) => <Fibra key={j} x={-104 + j * 52} y={-165} w={54} h={340} t={t} i={j + i} />)}
    </g>
    <rect x={-130} y={-330} width={260} height={330} rx={10} fill="none" stroke={K.linea} strokeWidth={9} />
    <path d="M-72 -14 L-72 -190 C-72 -250 72 -250 72 -190 L72 -14 Z" fill="#1A0506" stroke={K.linea} strokeWidth={8} />
    {luz > 0 ? <path d="M-64 -14 L-64 -190 C-64 -240 64 -240 64 -190 L64 -14 Z" fill={ORO} opacity={0.45 * luz} /> : null}
    {luz > 0 ? <Guardia x={0} y={-96} s={0.78 * back(luz)} t={t} i={i} boca="feliz" /> : null}
    <path d="M-168 -320 L0 -440 L168 -320 Z" fill={FIB_OSC} stroke={K.linea} strokeWidth={9} strokeLinejoin="round" />
    <path d="M-120 -330 L0 -414 L40 -386" stroke="#B02A32" strokeWidth={8} fill="none" opacity={0.7} />
    <circle cx={0} cy={-362} r={48} fill={luz > 0.5 ? ORO : K.crema} stroke={K.linea} strokeWidth={7} />
    <Txt x={0} y={-338} s={68} c={ROJO}>{n}</Txt>
    <line x1={130} y1={-290} x2={150} y2={-290} stroke={K.linea} strokeWidth={6} />
    <rect x={142} y={-290} width={28} height={40} rx={8} fill={luz > 0 ? '#FFE9A8' : '#4A3A2A'} stroke={K.linea} strokeWidth={5} />
    {luz > 0 ? <circle cx={156} cy={-270} r={40 + Math.sin(t * 9 + i) * 4} fill={ORO} opacity={0.3 * luz} /> : null}
    <rect x={-150} y={-12} width={300} height={22} rx={8} fill="#3A1A12" stroke={K.linea} strokeWidth={6} />
  </g>
);

// Esponja roja de la brigada (bebe terrones)
const Esponja: React.FC<{x: number; y: number; s?: number; t: number; i: number; llena?: number; abre?: number; feliz?: number}> = ({x, y, s = 1, t, i, llena = 0, abre = 0, feliz = 0}) => {
  const w = 190 * (1 + llena * 0.22), h = 150 * (1 + llena * 0.18), resp = Math.sin(t * 3 + i) * 4;
  return (
    <g transform={`translate(${x} ${y - feliz * Math.abs(Math.sin(t * 9 + i)) * 26}) scale(${s})`}>
      <ellipse cx={0} cy={h / 2 + 12} rx={w * 0.55} ry={16} fill="#000" opacity={0.35} />
      <rect x={-w / 2} y={-h / 2 + resp} width={w} height={h - resp} rx={34} fill="#D7343E" stroke={K.linea} strokeWidth={8} />
      <rect x={-w / 2 + 14} y={-h / 2 + 12 + resp} width={w - 28} height={18} rx={9} fill="#FF8A90" opacity={0.5} />
      {Array.from({length: 9}, (_, j) => <ellipse key={j} cx={-w / 2 + 28 + rnd(j, i + 3) * (w - 56)} cy={-h / 2 + 46 + rnd(j, i + 7) * (h - 70)} rx={7 + rnd(j, 2) * 7} ry={5 + rnd(j, 5) * 5} fill="#8E141C" opacity={0.6} />)}
      <ellipse cx={-34} cy={-16 + resp} rx={20} ry={feliz > 0.5 ? 6 : 22} fill="#fff" stroke={K.linea} strokeWidth={5} />
      <ellipse cx={34} cy={-16 + resp} rx={20} ry={feliz > 0.5 ? 6 : 22} fill="#fff" stroke={K.linea} strokeWidth={5} />
      {feliz <= 0.5 ? <><circle cx={-32} cy={-20 + resp} r={9} fill={K.linea} /><circle cx={36} cy={-20 + resp} r={9} fill={K.linea} /></> : null}
      <ellipse cx={0} cy={30} rx={22 + abre * 10} ry={6 + abre * 22} fill="#3A0508" stroke={K.linea} strokeWidth={5} />
    </g>
  );
};

// Ladrillo de proteína (el material del almacén)
const Ladrillo: React.FC<{x: number; y: number; s?: number; r?: number; o?: number}> = ({x, y, s = 1, r = 0, o = 1}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} opacity={o}>
    <rect x={-48} y={-27} width={96} height={54} rx={10} fill="url(#fzLad)" stroke={K.linea} strokeWidth={6} />
    <rect x={-38} y={-20} width={76} height={9} rx={4.5} fill="#fff" opacity={0.45} />
    <circle cx={-20} cy={6} r={4} fill="#B07434" /><circle cx={6} cy={12} r={3.5} fill="#B07434" /><circle cx={24} cy={2} r={4} fill="#B07434" />
    <path d="M-48 10 L48 10" stroke="#B07434" strokeWidth={3} opacity={0.5} />
  </g>
);

// ── e0 · Gancho: la mancuerna cae en el suelo de goma, rebota con polvo de magnesio y se abre en escudo ─────────────
// PlanoGolpe lo reutiliza el final del CTA (bucle). tt: segundos del gancho (negativo = todavía más arriba, cayendo).
const REPOSO = 1066;
const caidaY = (tt: number) => {
  if (tt < 0.3) return 560 + Math.pow(clamp((tt + 0.25) / 0.55), 2) * (REPOSO - 560);
  if (tt < 0.72) return REPOSO - Math.sin(((tt - 0.3) / 0.42) * Math.PI) * 150;
  if (tt < 0.95) return REPOSO - Math.sin(((tt - 0.72) / 0.23) * Math.PI) * 40;
  return REPOSO;
};
const PlanoGolpe: React.FC<{tt: number; id: string; fuerte?: number}> = ({tt, id, fuerte = 0}) => {
  const y = caidaY(tt);
  const imp = Math.max(golpe(tt, 0.3, 0.3), golpe(tt, 0.72, 0.2) * 0.5);
  const abre = ease(prog(tt, 0.95, 1.45));
  const k = easeOut(prog(tt, 1.0, 1.55));
  const giro = lerp(0, 40, ease(prog(tt, 1.45, 2.6)));
  const squash = golpe(tt, 0.3, 0.18);
  const z = lerp(1.22, 1.0, easeOut(prog(tt, -0.25, 1.0))) * (1 + imp * 0.03);
  const fy = lerp(900, 950, ease(prog(tt, 0.2, 1.4)));
  const sh = imp * 14;
  const rot = tt < 0.3 ? lerp(-10, 0, prog(tt, -0.25, 0.3)) : Math.sin((tt - 0.3) * 14) * 5 * (1 - prog(tt, 0.3, 1.0));
  return (
    <Cam z={z} fx={540 + Math.sin(tt * 90) * sh} fy={fy + Math.cos(tt * 70) * sh} rot={lerp(-3, 1.5, ease(prog(tt, 0, 2.5)))}>
      <rect x={-400} y={-400} width={1880} height={2720} fill="url(#fzGym)" />
      {[0, 1, 2, 3].map((i) => (
        <g key={i} transform={`translate(${120 + i * 280} ${880 + Math.sin(tt * 0.6 + i) * 4})`} opacity={0.5}>
          <rect x={-90} y={-270} width={14} height={320} fill="#120706" /><rect x={76} y={-270} width={14} height={320} fill="#120706" />
          <rect x={-100} y={-190} width={200} height={12} fill="#120706" /><rect x={-100} y={-70} width={200} height={12} fill="#120706" />
          {[-60, -10, 40].map((xx, j) => <circle key={j} cx={xx} cy={-212 + (j % 2) * 120} r={30} fill="#1E0E0A" stroke="#4A2618" strokeWidth={5} />)}
        </g>
      ))}
      <path d="M400 150 L680 150 L1000 1300 L80 1300 Z" fill="url(#fzCono)" />
      <rect x={430} y={120} width={220} height={40} rx={14} fill="#2A2A2A" stroke={K.linea} strokeWidth={6} />
      {Array.from({length: 16}, (_, i) => <circle key={i} cx={200 + rnd(i, 4) * 680 + Math.sin(tt + i) * 20} cy={500 + rnd(i, 6) * 700 - ((tt * 30) % 60)} r={3 + rnd(i) * 4} fill="#FFE9C2" opacity={0.25} />)}
      <rect x={-400} y={1250} width={1880} height={1200} fill="url(#fzGoma)" />
      {Array.from({length: 17}, (_, i) => <line key={i} x1={540 + (i - 8) * 80} y1={1250} x2={540 + (i - 8) * 300} y2={2300} stroke="#000" strokeWidth={4} opacity={0.4} />)}
      {Array.from({length: 6}, (_, i) => { const yy = 1250 + Math.pow((i + 1) / 6, 2) * 700; return <line key={i} x1={-400} x2={1480} y1={yy} y2={yy} stroke="#000" strokeWidth={4} opacity={0.35} />; })}
      <line x1={-400} x2={1480} y1={1250} y2={1250} stroke="#5A5A62" strokeWidth={5} />
      <ellipse cx={540} cy={1262} rx={lerp(130, 340, prog(y, 560, REPOSO))} ry={28} fill="#000" opacity={lerp(0.2, 0.55, prog(y, 560, REPOSO)) * (1 - abre * 0.6)} />
      {golpe(tt, 0.3, 0.55) > 0 ? <ellipse cx={540} cy={1256} rx={200 + (1 - golpe(tt, 0.3, 0.55)) * 420} ry={26 + (1 - golpe(tt, 0.3, 0.55)) * 50} fill="none" stroke="#fff" strokeWidth={8} opacity={golpe(tt, 0.3, 0.55) * 0.55} /> : null}
      {tt > 0.3 ? [0, 1, 2, 3, 4].map((i) => { const q = prog(tt, 0.3, 1.6 + i * 0.1); return q < 1 ? <ellipse key={i} cx={540 + (i - 2) * 150 * (0.4 + q)} cy={1200 - q * 160 - i * 10} rx={110 + q * 160} ry={60 + q * 70} fill="#EDE8DE" opacity={(1 - q) * 0.32} /> : null; }) : null}
      {k > 0 ? <Corazon x={540 + lerp(120, 300, k) + giro * 5} y={lerp(900, 700, k)} s={1.25} t={tt} fuerte={fuerte} /> : null}
      {k > 0 ? <Escudo id={id} t={tt} x={540 - giro * 2.6} y={960} s={1.42} k={k} giro={giro} latido={fuerte} /> : null}
      {abre > 0 && abre < 1 ? Array.from({length: 14}, (_, i) => { const a = (i / 14) * Math.PI * 2, r0 = 120 + abre * 360; return <line key={i} x1={540 + Math.cos(a) * r0} y1={930 + Math.sin(a) * r0} x2={540 + Math.cos(a) * (r0 + 90)} y2={930 + Math.sin(a) * (r0 + 90)} stroke={i % 2 ? ORO : '#FF8A90'} strokeWidth={12} strokeLinecap="round" opacity={1 - abre} />; }) : null}
      {tt < 0.3 ? [0, 1, 2, 3, 4].map((i) => <line key={i} x1={330 + i * 105} y1={y - 210 - (i % 2) * 40} x2={330 + i * 105} y2={y - 390 - (i % 2) * 40} stroke="#fff" strokeWidth={9} strokeLinecap="round" opacity={0.45} />) : null}
      <Mancuerna x={540} y={y} s={1.15 * (1 + squash * 0.05)} r={rot} abre={abre} />
      {tt > 0.3 ? Array.from({length: 30}, (_, i) => {
        const q = prog(tt, 0.3, 1.2 + rnd(i, 4) * 0.7);
        if (q >= 1) return null;
        const dir = (rnd(i) - 0.5) * 2;
        return <circle key={i} cx={540 + dir * (140 + q * 520 * (0.5 + rnd(i, 2)))} cy={1240 - Math.sin(q * Math.PI * 0.8) * (120 + rnd(i, 3) * 280)} r={(10 + rnd(i, 5) * 24) * (0.6 + q)} fill="#F6F3EC" opacity={(1 - q) * 0.8} />;
      }) : null}
    </Cam>
  );
};

const EscGancho: React.FC<E> = ({t, c}) => {
  const tViv = c('vivir');
  return (
    <>
      <FzDefs />
      <PlanoGolpe tt={t} id="g0" fuerte={Math.max(golpe(t, tViv, 0.45), golpe(t, tViv + 0.5, 0.35) * 0.7)} />
      <Vineta />
    </>
  );
};

// ── e1 · El escudo se despliega en tres puestos de guardia: 1, 2 y 3 se encienden uno tras otro ────────────────────
const EscPuestos: React.FC<E> = ({t, d, c}) => {
  const tTres = c('tres');
  const split = ease(prog(t, 0.12, 0.75));
  const X = [195, 540, 885];
  const luz = (i: number) => prog(t, tTres + i * 0.22 - 0.05, tTres + i * 0.22 + 0.15);
  const z = lerp(1.25, 1.02, easeOut(prog(t, 0, 0.9))) * lerp(1, 1.05, prog(t, 0.9, d));
  const fy = lerp(930, 1130, ease(prog(t, 0, 0.9)));
  return (
    <>
      <FzDefs />
      <Cam z={z} fx={540} fy={fy}>
        <rect x={-400} y={-400} width={1880} height={2720} fill="url(#fzNoche)" />
        {Array.from({length: 34}, (_, i) => <circle key={i} cx={rnd(i, 2) * 1080} cy={430 + rnd(i, 3) * 420} r={2 + rnd(i) * 4} fill="#FFE9C2" opacity={0.25 + 0.35 * Math.abs(Math.sin(t * 3 + i))} />)}
        <circle cx={850} cy={560} r={120} fill="#F4E3C8" opacity={0.08} />
        <circle cx={850} cy={560} r={62} fill="#F4E3C8" opacity={0.85} />
        <circle cx={872} cy={548} r={12} fill="#D9C6A6" /><circle cx={834} cy={580} r={8} fill="#D9C6A6" />
        {[150, 930].map((bx, i) => { const a = Math.sin(t * 1.3 + i * 2) * 18 + (i ? -14 : 14); return <path key={i} d={`M${bx} 1250 L${bx + Math.sin(((a - 6) * Math.PI) / 180) * 1200} ${1250 - Math.cos(((a - 6) * Math.PI) / 180) * 1200} L${bx + Math.sin(((a + 6) * Math.PI) / 180) * 1200} ${1250 - Math.cos(((a + 6) * Math.PI) / 180) * 1200} Z`} fill="#FFE9C2" opacity={0.07} />; })}
        <rect x={-400} y={990} width={1880} height={420} fill="#2A0C10" />
        {Array.from({length: 18}, (_, i) => <rect key={i} x={-400 + i * 110} y={936} width={70} height={64} rx={8} fill="#2A0C10" />)}
        {Array.from({length: 6}, (_, i) => <path key={i} d={`M-400 ${1020 + i * 40} Q540 ${1034 + i * 40 + Math.sin(t + i) * 6} 1480 ${1020 + i * 40}`} stroke="#4A1418" strokeWidth={5} fill="none" opacity={0.7} />)}
        <rect x={-400} y={1400} width={1880} height={900} fill="#120507" />
        <path d="M380 1400 L700 1400 L900 2000 L180 2000 Z" fill="#2A1210" opacity={0.7} />
        <Escudo id="p1" t={t} x={540} y={lerp(930, 1120, split)} s={lerp(1.0, 0.45, split)} o={1 - prog(t, 0.45, 0.8)} />
        {[0, 2, 1].map((i) => {
          const x = X[i];
          const q = prog(t, 0.2, 0.55);
          if (q <= 0) return null;
          const aterriza = golpe(t, 0.75, 0.3);
          return (
            <g key={i} opacity={q}>
              <Caseta id={`p${i}`} x={lerp(540, x, split)} y={(i === 1 ? 1500 : 1360) - aterriza * 10} s={lerp(0.35, i === 1 ? 1.32 : 1.08, split) * (1 + golpe(t, tTres + i * 0.22 + 0.1, 0.3) * 0.06)} n={String(i + 1)} luz={luz(i)} t={t} i={i} />
              {aterriza > 0 ? [0, 1, 2, 3].map((j) => <circle key={j} cx={x + (j - 1.5) * 90 * (1.5 - aterriza)} cy={1410 - (1 - aterriza) * 40} r={18 + (1 - aterriza) * 20} fill="#D9C6B0" opacity={aterriza * 0.5} />) : null}
            </g>
          );
        })}
      </Cam>
      <Vineta />
    </>
  );
};

// ── e2 · Puesto 1, el azúcar: río rojo con terrones; la llave «INSULINA» abre compuertas y las esponjas beben ─────────
const GATES = [165, 395, 625, 855];
const CUBOS = Array.from({length: 10}, (_, i) => ({x0: 70 + i * 96, y0: 850 + (i % 3) * 64}));
const BEBE = [0, 1, 2, 4, 5, 6, 8, 9]; // ocho de cada diez; el 3 y el 7 se quedan en el río
const gateDe = (x: number) => GATES.reduce((m, g, i) => (Math.abs(g - x) < Math.abs(GATES[m] - x) ? i : m), 0);
const EscRio: React.FC<E> = ({t, d, c}) => {
  const tAz = c('azúcar'), tIns = c('insulina'), tSaca = c('saca'), tMus = c('músculos');
  const vuela = ease(prog(t, tIns - 0.2, tSaca - 0.12));
  const gira = ease(prog(t, tSaca - 0.12, tSaca + 0.08));
  const abre = (g: number) => ease(prog(t, tSaca + g * 0.05, tSaca + 0.25 + g * 0.05));
  const tBebe = (j: number) => tSaca + 0.22 + j * 0.15;
  const limpio = ease(prog(t, tMus - 0.3, tMus + 0.4));
  const feliz = prog(t, tMus, tMus + 0.08);
  const brillo = prog(t, tAz, tAz + 0.2) * (1 - prog(t, tSaca, tSaca + 0.3));
  const llave: P = lerpP({x: -120, y: 600}, {x: 510, y: 1120}, vuela);
  const pos = (i: number): {p: P; s: number; o: number} => {
    const b0: P = {x: CUBOS[i].x0 + Math.sin(t * 1.3 + i) * 18 + t * 10, y: CUBOS[i].y0 + Math.sin(t * 2 + i * 1.7) * 10};
    const j = BEBE.indexOf(i);
    if (j < 0) return {p: b0, s: 1.05, o: 1};
    const g = GATES[gateDe(CUBOS[i].x0)];
    const a = ease(prog(t, tBebe(j), tBebe(j) + 0.28)), b = easeIn(prog(t, tBebe(j) + 0.28, tBebe(j) + 0.48));
    if (b > 0) return {p: lerpP({x: g, y: 1072}, {x: g, y: 1300}, b), s: lerp(0.9, 0.4, b), o: b >= 1 ? 0 : 1};
    return {p: lerpP(b0, {x: g, y: 1072}, a), s: lerp(1.05, 0.9, a), o: 1};
  };
  const llena = (g: number) => BEBE.filter((i) => gateDe(CUBOS[i].x0) === g && t > tBebe(BEBE.indexOf(i)) + 0.48).length / 3;
  const traga = (g: number) => BEBE.filter((i) => gateDe(CUBOS[i].x0) === g).reduce((m, i) => Math.max(m, prog(t, tBebe(BEBE.indexOf(i)) + 0.1, tBebe(BEBE.indexOf(i)) + 0.3) * (1 - prog(t, tBebe(BEBE.indexOf(i)) + 0.5, tBebe(BEBE.indexOf(i)) + 0.7))), 0);
  const onda = (y: number, fase: number, abajo: boolean) => `M-300 ${y} ` + Array.from({length: 26}, (_, i) => `L${-300 + i * 70} ${y + Math.sin(t * 3 + i * 0.8 + fase) * 10}`).join(' ') + (abajo ? ' L1520 2400 L-300 2400 Z' : ' L1520 -600 L-300 -600 Z');
  return (
    <>
      <FzDefs />
      <Cam z={lerp(1.2, 1.0, easeOut(prog(t, 0, 0.8))) * lerp(1, 1.05, prog(t, 0.8, d))} fx={lerp(420, 540, ease(prog(t, 0, 0.9)))} fy={lerp(780, 990, ease(prog(t, 0, 0.9)))}>
        <rect x={-400} y={-400} width={1880} height={2720} fill="#3A0A12" />
        {Array.from({length: 7}, (_, i) => <Fibra key={i} x={540} y={430 + i * 50} w={56} h={1700} t={t} i={i} o={0.45} horizontal />)}
        <rect x={-400} y={380} width={1880} height={400} fill="#1A0408" opacity={0.45} />
        <Caseta id="r1" x={200} y={772} s={0.62} n="1" luz={1} t={t} i={0} />
        <path d={onda(760, 0, true)} fill="url(#fzRio)" />
        <path d={onda(760, 0, true).split(' L1520')[0]} stroke="#FF8CA0" strokeWidth={8} fill="none" opacity={0.6} />
        {Array.from({length: 14}, (_, i) => <rect key={i} x={((rnd(i) * 1600 + t * 420) % 1600) - 300} y={790 + rnd(i, 2) * 250} width={140} height={7} rx={3.5} fill="#fff" opacity={0.16} />)}
        {Array.from({length: 7}, (_, i) => <Globulo key={i} x={((rnd(i, 3) * 1500 + t * (160 + rnd(i, 5) * 120)) % 1500) - 200} y={820 + rnd(i, 6) * 210} s={0.8 + rnd(i, 7) * 0.4} r={Math.sin(t * 2 + i) * 20} o={0.85} />)}
        <rect x={-300} y={760} width={1600} height={320} fill="#FFD0D8" opacity={limpio * 0.16} />
        {CUBOS.map((_, i) => { const q = pos(i); return q.o > 0 ? <Terron key={i} x={q.p.x} y={q.p.y - brillo * Math.abs(Math.sin(t * 10 + i)) * 14} s={q.s} r={t * 40 + i * 37} brillo={brillo > 0.2} /> : null; })}
        <path d={onda(1068, 2, true)} fill="#8E141C" />
        {Array.from({length: 6}, (_, i) => <Fibra key={i} x={540} y={1130 + i * 72} w={70} h={1800} t={t} i={i + 4} o={0.85} horizontal />)}
        <rect x={-400} y={1080} width={1880} height={800} fill="#2A0508" opacity={0.35} />
        {GATES.map((g, i) => (
          <g key={i}>
            <ellipse cx={g} cy={1290} rx={128} ry={100} fill="#2A0508" opacity={0.7} />
            <Esponja x={g} y={1300} s={1.0} t={t} i={i} llena={Math.min(1, llena(i))} abre={traga(i)} feliz={feliz} />
            <ellipse cx={g} cy={1074} rx={62} ry={18} fill="#1A0204" />
            <g transform={`rotate(${-105 * abre(i)} ${g - 64} 1070)`}>
              <rect x={g - 64} y={1056} width={128} height={30} rx={10} fill={ORO} stroke={K.linea} strokeWidth={7} />
              <circle cx={g - 40} cy={1071} r={6} fill={K.linea} /><circle cx={g + 40} cy={1071} r={6} fill={K.linea} />
            </g>
          </g>
        ))}
        <g transform={`translate(510 1150) scale(${1 + golpe(t, tSaca, 0.3) * 0.15})`}>
          <path d={`M-30 -20 L-30 ${-70 - gira * 30} C-30 ${-110 - gira * 30} 30 ${-110 - gira * 30} 30 ${-70 - gira * 30} L30 ${-20 - gira * 30}`} stroke="#8E99A0" strokeWidth={16} fill="none" />
          <rect x={-50} y={-30} width={100} height={84} rx={16} fill={ORO} stroke={K.linea} strokeWidth={8} />
          <circle cx={0} cy={4} r={11} fill={K.linea} /><rect x={-5} y={6} width={10} height={24} rx={3} fill={K.linea} />
        </g>
        {vuela > 0 && t < tMus + 0.3 ? (
          <g opacity={1 - prog(t, tMus, tMus + 0.3)}>
            <Llave x={llave.x} y={llave.y - 70} r={lerp(-200, 0, vuela) + gira * 90} s={1.6} />
            <g transform={`translate(${llave.x + 200} ${llave.y - 80}) rotate(${Math.sin(t * 4) * 6}) scale(1.35)`}>
              <line x1={-80} y1={0} x2={-150} y2={10} stroke={K.linea} strokeWidth={5} />
              <rect x={-90} y={-34} width={200} height={66} rx={14} fill={K.crema} stroke={K.linea} strokeWidth={6} />
              <Txt x={10} y={12} s={34} c={K.linea}>INSULINA</Txt>
            </g>
          </g>
        ) : null}
        {gira > 0 && gira < 1 ? [0, 1, 2, 3, 4, 5].map((i) => <circle key={i} cx={510 + Math.cos(i + t * 8) * 90} cy={1110 + Math.sin(i + t * 8) * 60} r={8} fill={ORO} />) : null}
      </Cam>
      <FuenteG x={540} y={1490} texto="DeFronzo y Tripathy, Diabetes Care, 2009" k={prog(t, tMus, tMus + 0.25)} />
      <Vineta />
    </>
  );
};

// ── e3 · Puesto 2, la reserva: el almacén de ladrillos de proteína se presta a una cama de hospital ──────────────────
// Sereno: solo objetos (estantes, cinta, cama, gotero, monitor). Arriba el almacén lleno; abajo, el casi vacío.
const Monitor: React.FC<{x: number; y: number; t: number; debil: number}> = ({x, y, t, debil}) => {
  const A = lerp(46, 12, debil);
  const pts = Array.from({length: 44}, (_, i) => {
    const p = (((i / 43) - t * 0.9) % 1 + 1) % 1;
    const v = -A * Math.exp(-Math.pow(p - 0.5, 2) / 0.0012) + A * 0.35 * Math.exp(-Math.pow(p - 0.57, 2) / 0.0012);
    return `${-96 + i * 4.4},${v}`;
  }).join(' ');
  const luz = lerp(1, 0.45 + 0.25 * Math.abs(Math.sin(t * 3.2)), debil);
  return (
    <g transform={`translate(${x} ${y})`}>
      <line x1={0} y1={-70} x2={0} y2={-150} stroke="#5A646C" strokeWidth={10} />
      <rect x={-124} y={-76} width={248} height={152} rx={18} fill="#2A3036" stroke={K.linea} strokeWidth={7} />
      <rect x={-108} y={-60} width={216} height={120} rx={10} fill="#04140C" />
      <g opacity={luz}>
        <polyline points={pts} fill="none" stroke="#5CF09A" strokeWidth={6} strokeLinejoin="round" strokeLinecap="round" />
        <path d="M78 -44 C70 -54 58 -48 64 -38 L78 -26 L92 -38 C98 -48 86 -54 78 -44 Z" fill="#5CF09A" opacity={0.5 + 0.5 * Math.abs(Math.sin(t * 3.5))} />
      </g>
    </g>
  );
};
const Unidad: React.FC<{y0: number; lleno: boolean; t: number; debil: number; id: string}> = ({y0, lleno, t, debil, id}) => {
  const tablas = [y0 + 190, y0 + 330, y0 + 470];
  const cinta = lleno ? [0, 1, 2, 3] : [0];
  const vel = lleno ? 0.8 : 0.32;
  return (
    <g>
      <rect x={20} y={y0} width={1040} height={510} rx={30} fill={lleno ? '#3A2216' : '#1E1C22'} stroke={K.linea} strokeWidth={8} />
      <clipPath id={`fzUn${id}`}><rect x={20} y={y0} width={1040} height={510} rx={30} /></clipPath>
      <g clipPath={`url(#fzUn${id})`}>
        <path d={`M200 ${y0 + 30} L320 ${y0 + 30} L520 ${y0 + 520} L0 ${y0 + 520} Z`} fill="url(#fzCono)" opacity={lleno ? 0.9 : 0.3 * (1 - debil * 0.5)} />
        <path d={`M700 ${y0 + 20} L900 ${y0 + 20} L1060 ${y0 + 520} L560 ${y0 + 520} Z`} fill="#9FD6F0" opacity={0.08} />
        <rect x={230} y={y0 + 16} width={60} height={22} rx={8} fill="#2A2A2A" />
        {[60, 446].map((x, i) => <rect key={i} x={x} y={y0 + 60} width={16} height={440} fill="#6B4A2E" stroke={K.linea} strokeWidth={5} />)}
        {tablas.map((y, i) => <rect key={i} x={52} y={y} width={420} height={18} rx={4} fill="url(#fzMadera)" stroke={K.linea} strokeWidth={5} />)}
        {lleno ? tablas.map((y, i) => [0, 1, 2, 3].map((k) => [0, 1].map((cpa) => <Ladrillo key={`${i}${k}${cpa}`} x={118 + k * 94 + (cpa ? 46 : 0) * (k < 3 ? 1 : 0)} y={y - 27 - cpa * 52 + Math.sin(t * 2 + k + i) * 1.5} s={0.92} />)))
          : <><Ladrillo x={150} y={tablas[2] - 27} s={0.92} /><circle cx={300} cy={tablas[1] - 30 + Math.sin(t) * 8} r={4} fill="#fff" opacity={0.3} /><circle cx={360} cy={tablas[0] - 50 + Math.cos(t) * 8} r={3} fill="#fff" opacity={0.3} /></>}
        <rect x={440} y={y0 + 464} width={260} height={30} rx={15} fill="#2A2A2A" stroke={K.linea} strokeWidth={6} />
        {[0, 1, 2, 3, 4].map((i) => <g key={i} transform={`translate(${462 + i * 54} ${y0 + 479}) rotate(${t * 300 * vel})`}><circle r={11} fill="#8E99A0" /><line x1={-9} y1={0} x2={9} y2={0} stroke={K.linea} strokeWidth={3} /></g>)}
        {cinta.map((k) => { const p = ((t * vel + k / cinta.length) % 1 + 1) % 1; return lleno || p < 0.9 ? <Ladrillo key={k} x={470 + p * 230} y={y0 + 438} s={0.75} o={1 - prog(p, 0.82, 1)} /> : null; })}
        <Guardia x={400} y={y0 + 400} s={0.62} t={t} i={lleno ? 1 : 2} boca={lleno ? 'feliz' : 'o'} mira={1} />
        <ellipse cx={810} cy={y0 + 350} rx={200} ry={60} fill={ORO} opacity={lleno ? 0.18 + 0.06 * Math.sin(t * 3) : 0.04} />
        <rect x={640} y={y0 + 296} width={22} height={190} rx={10} fill="#B8C4CC" stroke={K.linea} strokeWidth={5} />
        <rect x={982} y={y0 + 240} width={26} height={246} rx={12} fill="#B8C4CC" stroke={K.linea} strokeWidth={5} />
        <rect x={650} y={y0 + 380} width={350} height={28} rx={8} fill="#9AA6AE" stroke={K.linea} strokeWidth={6} />
        {[690, 950].map((x, i) => <g key={i}><rect x={x - 6} y={y0 + 404} width={12} height={70} fill="#7A858C" /><circle cx={x} cy={y0 + 482} r={15} fill="#2A2A2A" stroke={K.linea} strokeWidth={4} /></g>)}
        <rect x={652} y={y0 + 334} width={340} height={50} rx={18} fill="#EEF4F7" stroke={K.linea} strokeWidth={6} />
        <ellipse cx={936} cy={y0 + 326} rx={50} ry={22} fill="#fff" stroke={K.linea} strokeWidth={5} />
        <rect x={660} y={y0 + 328} width={230} height={56} rx={16} fill={lleno ? '#7FB7D6' : '#6A8798'} stroke={K.linea} strokeWidth={5} />
        <path d={`M676 ${y0 + 346} L874 ${y0 + 346}`} stroke="#fff" strokeWidth={5} opacity={0.4} />
        <line x1={700} y1={y0 + 314} x2={930} y2={y0 + 314} stroke="#B8C4CC" strokeWidth={8} strokeLinecap="round" />
        <line x1={1030} y1={y0 + 70} x2={1030} y2={y0 + 490} stroke="#8E99A0" strokeWidth={8} />
        <rect x={1006} y={y0 + 90} width={48} height={82} rx={16} fill="#DDEFF6" stroke={K.linea} strokeWidth={5} opacity={0.95} />
        <rect x={1012} y={y0 + 120 + (lleno ? 0 : 20)} width={36} height={46 - (lleno ? 0 : 20)} rx={10} fill="#BFE3F2" />
        <path d={`M1030 ${y0 + 172} C1030 ${y0 + 260} 980 ${y0 + 250} 960 ${y0 + 326}`} stroke="#DDEFF6" strokeWidth={5} fill="none" />
        <circle cx={1030} cy={y0 + 182 + ((t * (lleno ? 60 : 25)) % 30)} r={5} fill="#BFE3F2" />
        <Monitor x={820} y={y0 + 170} t={t} debil={debil} />
      </g>
    </g>
  );
};
const EscReserva: React.FC<E> = ({t, d, c}) => {
  const tRes = c('reserva'), tCui = c('cuidados'), tPoco = c('poco'), tMur = c('murieron');
  const pan = ease(prog(t, tCui - 0.15, tCui + 0.7)), atras = ease(prog(t, tPoco - 0.45, tPoco + 0.35));
  const z = lerp(lerp(1.62, 1.5, prog(t, 0, tPoco)), 1.0, atras);
  const fx = lerp(lerp(330, 760, pan), 540, atras), fy = lerp(700, 975, atras);
  const debil = ease(prog(t, tMur - 0.1, tMur + 0.6));
  const llega = golpe(t, tRes, 0.4);
  return (
    <>
      <FzDefs />
      <Cam z={z * (1 + llega * 0.02)} fx={fx} fy={fy}>
        <rect x={-400} y={-400} width={1880} height={2720} fill="#120A08" />
        {Array.from({length: 10}, (_, i) => <rect key={i} x={-400} y={420 + i * 120} width={1880} height={4} fill="#fff" opacity={0.03} />)}
        <Unidad y0={440} lleno t={t} debil={0} id="a" />
        <Unidad y0={1000} lleno={false} t={t} debil={debil} id="b" />
        <g transform={`translate(96 ${480}) scale(${1 + llega * 0.25})`}>
          <circle r={44} fill={ORO} stroke={K.linea} strokeWidth={7} />
          <Txt x={0} y={22} s={64} c={ROJO}>2</Txt>
        </g>
      </Cam>
      <FuenteG x={540} y={972} texto="Weijs et al., Critical Care, 2014" k={prog(t, tMur + 0.1, tMur + 0.35) * atras} />
      <Vineta />
    </>
  );
};

// ── e4 · Puesto 3, las caídas: un pie tropieza y la red de rescate lo sostiene; luego, cuatro bastones ─────────────
const Zapatilla: React.FC<{x: number; y: number; r: number; t: number}> = ({x, y, r}) => (
  <g transform={`translate(${x} ${y}) rotate(${r})`}>
    <path d="M-40 -70 L-40 -600 L110 -600 L110 -70 Z" fill="#33506E" stroke={K.linea} strokeWidth={8} />
    <path d="M-40 -150 L110 -150" stroke="#243B55" strokeWidth={10} />
    <path d="M-30 -560 L-30 -190" stroke="#4A6E92" strokeWidth={10} opacity={0.6} />
    <rect x={-34} y={-112} width={138} height={50} rx={18} fill="url(#fzPiel)" stroke={K.linea} strokeWidth={6} />
    <path d="M-60 -70 C-62 -120 30 -126 90 -96 C150 -80 230 -60 250 -20 L250 0 L-62 0 Z" fill="#F4EEDD" stroke={K.linea} strokeWidth={9} strokeLinejoin="round" />
    <path d="M-62 -10 L250 -10 L252 10 C150 18 0 18 -64 10 Z" fill={ROJO} stroke={K.linea} strokeWidth={7} strokeLinejoin="round" />
    <path d="M40 -92 L70 -70 M70 -98 L100 -76 M100 -96 L128 -72" stroke={K.linea} strokeWidth={6} strokeLinecap="round" />
    <path d="M150 -60 C190 -50 220 -38 236 -22" stroke="#fff" strokeWidth={8} fill="none" strokeLinecap="round" opacity={0.6} />
  </g>
);
const PiernaFibra: React.FC<{x: number; y: number; sg: 1 | -1; tension: number; t: number}> = ({x, y, sg, tension, t}) => {
  const rod: P = {x: x + sg * lerp(70, 30, tension), y: y - lerp(190, 230, tension)}, cad: P = {x: x, y: y - lerp(380, 450, tension)};
  const seg = (a: P, b: P, w: number, i: number) => { const L = Math.hypot(b.x - a.x, b.y - a.y), ang = (Math.atan2(b.y - a.y, b.x - a.x) * 180) / Math.PI - 90; return <g transform={`translate(${(a.x + b.x) / 2} ${(a.y + b.y) / 2}) rotate(${ang})`}><Fibra x={-w * 0.22} y={0} w={w * 0.55} h={L + 30} t={t} i={i} /><Fibra x={w * 0.22} y={0} w={w * 0.55} h={L + 40} t={t} i={i + 1} /></g>; };
  return (
    <g>
      {seg(cad, rod, 120 + tension * 20, 1)}
      {seg(rod, {x, y: y - 20}, 104 + tension * 24, 3)}
      <ellipse cx={x + sg * 30} cy={y} rx={80} ry={26} fill={FIB_OSC} stroke={K.linea} strokeWidth={7} />
      <circle cx={rod.x} cy={rod.y} r={30} fill={ORO} stroke={K.linea} strokeWidth={6} />
    </g>
  );
};
const EscCaidas: React.FC<E> = ({t, d, c}) => {
  const tCai = c('caídas'), tTras = c('Tras'), tUno = c('uno'), tCua = c('cuatro'), tMuere = c('muere');
  const camina = prog(t, 0, tCai);
  const tropieza = ease(prog(t, tCai, tCai + 0.3));
  const red = easeOut(prog(t, tCai - 0.1, tCai + 0.2));
  const rebote = t > tCai + 0.25 ? Math.sin((t - tCai - 0.25) * 16) * Math.exp(-(t - tCai - 0.25) * 4) : 0;
  const footX = lerp(-150, 300, camina), footY = 1300 - (t < tCai ? Math.abs(Math.sin(camina * Math.PI * 3)) * 70 : 0);
  const ang = tropieza * 38 - rebote * 6;
  const aA = 1 - prog(t, tTras - 0.15, tTras + 0.25), aB = prog(t, tTras - 0.15, tTras + 0.25);
  const xs = [230, 430, 650, 850];
  const foco = (i: number) => Math.max(golpe(t, lerp(tUno, tCua, i / 3), 0.5), 0);
  const apaga = ease(prog(t, tMuere - 0.1, tMuere + 0.8));
  const netY = lerp(1500, 1120, red) + rebote * 40 + tropieza * 30;
  return (
    <>
      <FzDefs />
      {aA > 0 ? (
        <g opacity={aA}>
          <Cam z={lerp(1.1, 1.0, easeOut(prog(t, 0, 0.8))) * lerp(1, 1.12, ease(prog(t, tTras - 0.4, tTras + 0.3)))} fx={lerp(400, 600, ease(prog(t, 0, tCai + 0.3)))} fy={lerp(1060, 1000, ease(prog(t, 0, tCai)))}>
            <rect x={-400} y={-400} width={1880} height={2720} fill="url(#fzCalle)" />
            {[[-100, 560, 300], [230, 640, 260], [520, 520, 300], [850, 600, 340]].map(([x, y, w], i) => (
              <g key={i}>
                <rect x={x} y={y} width={w} height={800} fill="#16202A" />
                {Array.from({length: 12}, (_, j) => <rect key={j} x={x + 30 + (j % 3) * (w / 3.4)} y={y + 40 + Math.floor(j / 3) * 110} width={40} height={60} rx={6} fill="#F2C14E" opacity={rnd(j, i + 2) > 0.45 ? 0.55 + 0.1 * Math.sin(t * 2 + j) : 0.08} />)}
              </g>
            ))}
            <rect x={880} y={620} width={18} height={700} fill="#3A4652" stroke={K.linea} strokeWidth={4} />
            <path d="M889 640 L760 640" stroke="#3A4652" strokeWidth={14} strokeLinecap="round" />
            <rect x={720} y={630} width={90} height={34} rx={10} fill="#2A2A2A" />
            <path d="M720 664 L810 664 L900 1300 L620 1300 Z" fill="url(#fzCono)" opacity={0.8} />
            <g transform="translate(889 760)"><circle r={46} fill={ORO} stroke={K.linea} strokeWidth={7} /><Txt x={0} y={22} s={64} c={ROJO}>3</Txt></g>
            <rect x={-400} y={1300} width={960} height={900} fill="#1C2228" />
            {[0, 1, 2].map((i) => <rect key={i} x={-300 + i * 300 - ((t * 60) % 300)} y={1420} width={150} height={14} fill="#F4EEDD" opacity={0.3} />)}
            <rect x={560} y={1240} width={940} height={900} fill="#5A646E" />
            {Array.from({length: 6}, (_, i) => <line key={i} x1={640 + i * 160} y1={1240} x2={600 + i * 200} y2={2000} stroke="#3E4650" strokeWidth={5} />)}
            <rect x={548} y={1236} width={40} height={70} rx={6} fill="#8E99A2" stroke={K.linea} strokeWidth={6} />
            {golpe(t, tCai, 0.4) > 0 ? [0, 1, 2, 3, 4].map((i) => <line key={i} x1={560 + Math.cos(i - 2) * 30} y1={1240 + Math.sin(i - 2) * 30} x2={560 + Math.cos(i - 2) * 90} y2={1240 + Math.sin(i - 2) * 90} stroke="#fff" strokeWidth={8} strokeLinecap="round" opacity={golpe(t, tCai, 0.4)} />) : null}
            {red > 0 ? <PiernaFibra x={600} y={1240} sg={-1} tension={red * (1 - 0.3 * Math.abs(rebote))} t={t} /> : null}
            {red > 0 ? <PiernaFibra x={1010} y={1240} sg={1} tension={red * (1 - 0.3 * Math.abs(rebote))} t={t} /> : null}
            {red > 0 ? (
              <g>
                {Array.from({length: 7}, (_, i) => { const yy = netY - 40 + i * 22; return <path key={i} d={`M${640} ${yy - 120 * red} Q805 ${yy + 90 + i * 4} 970 ${yy - 120 * red}`} stroke={ORO} strokeWidth={6} fill="none" />; })}
                {Array.from({length: 9}, (_, i) => { const x = 660 + i * 36; const sag = Math.sin((i / 8) * Math.PI); return <line key={i} x1={x} y1={netY - 160 * red + sag * 90} x2={x} y2={netY - 20 * red + sag * 130} stroke={ORO} strokeWidth={6} />; })}
              </g>
            ) : null}
            <Zapatilla x={t < tCai ? footX : lerp(300, 330, tropieza)} y={t < tCai ? footY : lerp(1300, netY - 40, tropieza)} r={t < tCai ? Math.sin(camina * Math.PI * 6) * 6 : ang} t={t} />
          </Cam>
        </g>
      ) : null}
      {aB > 0 ? (
        <g opacity={aB}>
          <Cam z={lerp(1.08, 1.0, easeOut(prog(t, tTras, tTras + 1))) * lerp(1, 1.05, prog(t, tTras + 1, d))} fx={540} fy={990}>
            <rect x={-400} y={-400} width={1880} height={2720} fill="url(#fzPasillo)" />
            <rect x={-400} y={1120} width={1880} height={300} fill="#2A323C" />
            <rect x={-400} y={1112} width={1880} height={14} fill="#4A5662" />
            <rect x={-400} y={1420} width={1880} height={900} fill="url(#fzMadera)" opacity={0.75} />
            {Array.from({length: 8}, (_, i) => <line key={i} x1={-400} x2={1480} y1={1460 + i * 60} y2={1460 + i * 60} stroke="#5A3A20" strokeWidth={4} opacity={0.6} />)}
            {xs.map((x, i) => {
              const fo = foco(i), off = i === 2 ? apaga : 0;
              const luz = (0.75 + fo * 0.5) * (1 - off);
              return (
                <g key={i}>
                  <path d={`M${x - 40} 640 L${x + 40} 640 L${x + 190} 1420 L${x - 190} 1420 Z`} fill="url(#fzCono)" opacity={luz} />
                  <rect x={x - 46} y={596} width={92} height={46} rx={14} fill={luz > 0.2 ? '#FFE9A8' : '#4A5662'} stroke={K.linea} strokeWidth={6} />
                  <rect x={x - 12} y={572} width={24} height={28} fill="#2A323C" />
                  {luz > 0.2 ? <circle cx={x} cy={620} r={70 + fo * 30} fill={ORO} opacity={0.18 * luz} /> : null}
                  <g transform={`translate(${x} 1420) rotate(${6 + Math.sin(t * 0.8 + i) * 0.8})`}>
                    <ellipse cx={0} cy={4} rx={60} ry={12} fill="#000" opacity={0.35} />
                    <rect x={-13} y={-620} width={26} height={600} rx={12} fill="url(#fzBaston)" stroke={K.linea} strokeWidth={6} />
                    <path d="M0 -610 C0 -700 110 -700 110 -620" stroke={K.linea} strokeWidth={38} fill="none" strokeLinecap="round" />
                    <path d="M0 -610 C0 -700 110 -700 110 -620" stroke="#A86A36" strokeWidth={24} fill="none" strokeLinecap="round" />
                    <rect x={-16} y={-34} width={32} height={34} rx={8} fill="#2A2A2A" />
                    <rect x={-6} y={-580} width={6} height={520} rx={3} fill="#fff" opacity={0.25} />
                    {off > 0 ? <rect x={-60} y={-720} width={190} height={740} fill="#2A323C" opacity={off * 0.55} /> : null}
                  </g>
                </g>
              );
            })}
            {apaga > 0 ? [0, 1, 2].map((i) => { const q = ((t - tMuere) * 0.35 + i * 0.33) % 1; return <circle key={i} cx={650 + Math.sin(t * 2 + i * 2) * 30} cy={700 - q * 220} r={7} fill="#FFE9A8" opacity={apaga * (1 - q) * 0.7} />; }) : null}
          </Cam>
          <FuenteG x={540} y={1500} texto="Walsh et al., Osteoporos Int, 2023" k={prog(t, tMuere + 0.1, tMuere + 0.35)} />
        </g>
      ) : null}
      <Vineta />
    </>
  );
};

// ── e5 · ¿Y si ya eres mayor? Gimnasio diminuto: manos arrugadas levantan una pesa; velas de «90» y ocho semanas ──
const Puno: React.FC<{x: number; sg: 1 | -1; t: number; reloj?: boolean; aprieta: number}> = ({x, sg, t, reloj = false, aprieta}) => (
  <g transform={`translate(${x} 0)`}>
    <path d="M-62 40 C-70 300 -90 600 -100 900 L100 900 C90 600 74 300 62 40 Z" fill="url(#fzPiel)" stroke={K.linea} strokeWidth={8} />
    <path d={`M${-30 * sg} 120 C${-20 * sg} 200 ${-34 * sg} 260 ${-24 * sg} 330`} stroke="#8AA0C8" strokeWidth={6} fill="none" opacity={0.55} />
    <path d="M-92 300 C-100 520 -120 700 -130 950 L130 950 C120 700 100 520 92 300 Z" fill="#6B4A7A" stroke={K.linea} strokeWidth={8} />
    <rect x={-96} y={290} width={192} height={52} rx={18} fill="#7E5C8E" stroke={K.linea} strokeWidth={7} />
    {Array.from({length: 8}, (_, i) => <line key={i} x1={-80 + i * 22} y1={298} x2={-80 + i * 22} y2={334} stroke="#5A3C68" strokeWidth={5} />)}
    {Array.from({length: 4}, (_, i) => <path key={i} d={`M-100 ${400 + i * 90} Q0 ${420 + i * 90} 100 ${400 + i * 90}`} stroke="#5A3C68" strokeWidth={5} fill="none" opacity={0.6} />)}
    {reloj ? (
      <g transform="translate(0 190)">
        <rect x={-74} y={-24} width={148} height={48} rx={10} fill="#6B3E1E" stroke={K.linea} strokeWidth={6} />
        <circle r={44} fill={ORO} stroke={K.linea} strokeWidth={7} /><circle r={34} fill="#FFF8E6" />
        <line x1={0} y1={0} x2={Math.sin(t * 2) * 26} y2={-Math.cos(t * 2) * 26} stroke={K.linea} strokeWidth={5} strokeLinecap="round" />
        <line x1={0} y1={0} x2={14} y2={-12} stroke={K.linea} strokeWidth={6} strokeLinecap="round" />
        <circle r={5} fill={ROJO} />
      </g>
    ) : null}
    <path d="M-72 -6 C-86 -92 -44 -128 0 -126 C50 -126 86 -94 76 -6 Z" fill="url(#fzPiel)" stroke={K.linea} strokeWidth={8} />
    {[-48, -16, 16, 48].map((fx, i) => <ellipse key={i} cx={fx} cy={-104 + Math.abs(fx) * 0.12} rx={20} ry={14} fill="#F6D4BA" stroke="#B07A58" strokeWidth={3} />)}
    {[-48, -16, 16, 48].map((fx, i) => <path key={i} d={`M${fx - 10} -96 Q${fx} -90 ${fx + 10} -96 M${fx - 8} -86 Q${fx} -82 ${fx + 8} -86`} stroke="#9A6A4A" strokeWidth={3} fill="none" />)}
    <circle cx={-28 * sg} cy={-50} r={7} fill="#B07A58" opacity={0.55} /><circle cx={6 * sg} cy={-70} r={5} fill="#B07A58" opacity={0.55} /><circle cx={30 * sg} cy={-40} r={6} fill="#B07A58" opacity={0.45} />
    <path d={`M${-20 * sg} -30 C${-10 * sg} -60 ${10 * sg} -50 ${16 * sg} -80`} stroke="#8AA0C8" strokeWidth={5} fill="none" opacity={0.6} />
    {[-48, -16, 16, 48].map((fx, i) => (
      <g key={i}>
        <rect x={fx - 17} y={-34 - aprieta * 4} width={34} height={80} rx={16} fill="url(#fzPiel)" stroke={K.linea} strokeWidth={6} />
        <path d={`M${fx - 10} 4 Q${fx} 10 ${fx + 10} 4 M${fx - 10} 14 Q${fx} 18 ${fx + 10} 14`} stroke="#9A6A4A" strokeWidth={3} fill="none" />
      </g>
    ))}
    <path d={`M${sg * 66} -60 C${sg * 96} -30 ${sg * 70} 10 ${sg * 30} 6`} stroke={K.linea} strokeWidth={42} fill="none" strokeLinecap="round" />
    <path d={`M${sg * 66} -60 C${sg * 96} -30 ${sg * 70} 10 ${sg * 30} 6`} stroke="#E3B494" strokeWidth={28} fill="none" strokeLinecap="round" />
  </g>
);
const PesaPequena: React.FC<{s?: number}> = ({s = 1}) => {
  const hexa = (r: number) => Array.from({length: 6}, (_, i) => `${Math.cos((i * Math.PI) / 3 + Math.PI / 6) * r},${Math.sin((i * Math.PI) / 3 + Math.PI / 6) * r}`).join(' ');
  return (
    <g transform={`scale(${s})`}>
      <rect x={-180} y={-17} width={360} height={34} rx={12} fill="url(#fzCromo)" stroke={K.linea} strokeWidth={7} />
      {[-1, 1].map((sg) => (
        <g key={sg} transform={`translate(${sg * 222} 0)`}>
          <polygon points={hexa(84)} fill="#6FC3A2" stroke={K.linea} strokeWidth={8} strokeLinejoin="round" />
          <polygon points={hexa(54)} fill="#8ED8BA" stroke="#3F8F70" strokeWidth={4} />
          <path d="M-46 -50 L-10 -64" stroke="#fff" strokeWidth={8} strokeLinecap="round" opacity={0.5} />
        </g>
      ))}
    </g>
  );
};
const EscMayor: React.FC<E> = ({t, d, c}) => {
  const tMay = c('mayor'), tNov = c('noventa'), tLev = c('levantaron'), tOcho = c('ocho'), tSem = c('semanas');
  const rep = t < tLev ? 0 : 0.5 - 0.5 * Math.cos((t - tLev) * Math.PI * 2 * 1.15);
  const aprieta = ease(prog(t, tMay - 0.2, tMay + 0.1));
  const Y = 1180 - rep * 250 + Math.sin(t * 2) * 6;
  const velas = back(prog(t, tNov - 0.1, tNov + 0.25));
  const hojas = prog(t, tOcho - 0.1, tSem + 0.25), nHoja = Math.floor(hojas * 8), fase = (hojas * 8) % 1;
  return (
    <>
      <FzDefs />
      <Cam z={lerp(1.15, 1.0, easeOut(prog(t, 0, 1.2))) * lerp(1, 1.04, prog(t, 1.2, d))} fx={540} fy={lerp(1050, 980, ease(prog(t, 0, 1.4)))}>
        <rect x={-400} y={-400} width={1880} height={2720} fill="url(#fzCalido)" />
        <rect x={-400} y={1320} width={1880} height={900} fill="url(#fzMadera)" />
        {Array.from({length: 9}, (_, i) => <line key={i} x1={-400} x2={1480} y1={1360 + i * 70} y2={1360 + i * 70} stroke="#5A3A20" strokeWidth={4} opacity={0.6} />)}
        <path d="M-60 440 L200 440 L540 1320 L-200 1320 Z" fill="#FFE2B0" opacity={0.08 + 0.02 * Math.sin(t * 2)} />
        <g transform="translate(230 660)">
          <rect x={-150} y={-180} width={300} height={360} rx={18} fill={K.crema} stroke={K.linea} strokeWidth={8} />
          <rect x={-150} y={-180} width={300} height={70} rx={18} fill={ROJO} stroke={K.linea} strokeWidth={8} />
          {[-80, 0, 80].map((x, i) => <rect key={i} x={x - 8} y={-204} width={16} height={46} rx={8} fill="#8E99A0" stroke={K.linea} strokeWidth={4} />)}
          {nHoja < 8 ? (
            <g>
              {Array.from({length: 7}, (_, i) => <rect key={i} x={-130 + i * 37} y={-60} width={30} height={30} rx={6} fill="none" stroke="#9A8F7A" strokeWidth={4} />)}
              {Array.from({length: 7}, (_, i) => <rect key={i} x={-130 + i * 37} y={0} width={30} height={30} rx={6} fill="none" stroke="#9A8F7A" strokeWidth={4} />)}
              {[0, 2, 4].map((i) => <path key={i} d={`M${-124 + i * 37} -54 L${-106 + i * 37} -36 M${-106 + i * 37} -54 L${-124 + i * 37} -36`} stroke={ROJO} strokeWidth={5} />)}
              {Array.from({length: Math.min(nHoja, 7)}, (_, i) => <line key={i} x1={-110 + i * 26} y1={80} x2={-104 + i * 26} y2={140} stroke={K.linea} strokeWidth={7} strokeLinecap="round" />)}
            </g>
          ) : (
            <g transform={`scale(${back(prog(t, tSem + 0.15, tSem + 0.4))})`}>
              <Txt x={0} y={60} s={150} c={ROJO}>8</Txt>
              <Txt x={0} y={130} s={50} c={K.linea}>semanas</Txt>
            </g>
          )}
          {hojas > 0 && hojas < 1 ? <rect x={-150} y={-110} width={300} height={290 * (1 - fase)} fill="#FFF8E6" stroke={K.linea} strokeWidth={5} opacity={0.95} /> : null}
        </g>
        <g transform="translate(830 700)">
          <ellipse cx={0} cy={150} rx={190} ry={26} fill="#000" opacity={0.35} />
          <rect x={-170} y={130} width={340} height={20} rx={10} fill="#C9C2AE" stroke={K.linea} strokeWidth={6} />
          <rect x={-140} y={20} width={280} height={114} rx={22} fill="#F3D3E0" stroke={K.linea} strokeWidth={8} />
          <path d={`M-140 50 ${Array.from({length: 8}, (_, i) => `Q${-122 + i * 35} ${82} ${-105 + i * 35} 50`).join(' ')}`} fill="none" stroke="#fff" strokeWidth={10} strokeLinecap="round" />
          {[-60, 0, 60].map((x, i) => <circle key={i} cx={x} cy={100} r={10} fill={ROJO} />)}
          <g transform={`translate(0 ${18 - velas * 6})`}>
            <Txt x={0} y={10} s={140} c="#FFF3D0">90</Txt>
            {velas > 0 ? [-42, 42].map((x, i) => (
              <g key={i} transform={`translate(${x} ${-112}) scale(${velas * (1 + Math.sin(t * 18 + i) * 0.08)})`}>
                <circle r={34} fill={ORO} opacity={0.3} />
                <path d="M0 -30 C14 -10 16 8 0 18 C-16 8 -14 -10 0 -30 Z" fill="#FFB534" stroke={K.linea} strokeWidth={4} />
                <path d="M0 -10 C6 0 6 8 0 12 C-6 8 -6 0 0 -10 Z" fill="#FFF3B0" />
              </g>
            )) : null}
          </g>
        </g>
        <g transform="translate(910 1320)">
          <rect x={-120} y={-150} width={18} height={150} fill="#4A2A18" /><rect x={100} y={-150} width={18} height={150} fill="#4A2A18" />
          <rect x={-130} y={-110} width={260} height={14} fill="#4A2A18" />
          {[[-70, '#F7B7C8'], [0, '#9FD6F0'], [70, '#F7D77A']].map(([x, col], i) => <g key={i} transform={`translate(${x} -128)`}><rect x={-26} y={-6} width={52} height={12} fill="#8E99A0" /><rect x={-34} y={-16} width={14} height={32} rx={4} fill={col as string} stroke={K.linea} strokeWidth={4} /><rect x={20} y={-16} width={14} height={32} rx={4} fill={col as string} stroke={K.linea} strokeWidth={4} /></g>)}
        </g>
        <ellipse cx={540} cy={1340} rx={lerp(420, 300, rep)} ry={34} fill="#000" opacity={lerp(0.4, 0.2, rep)} />
        <g transform={`translate(540 ${Y}) scale(1.5)`}>
          <PesaPequena />
          <Puno x={-86} sg={-1} t={t} reloj aprieta={aprieta} />
          <Puno x={86} sg={1} t={t} aprieta={aprieta} />
        </g>
        {rep > 0.9 ? [0, 1, 2].map((i) => <path key={i} d={`M${300 + i * 240} ${Y - 300} l0 -50`} stroke={ORO} strokeWidth={10} strokeLinecap="round" opacity={(rep - 0.9) * 10} />) : null}
      </Cam>
      <Vineta />
    </>
  );
};

// ── e6 · Su fuerza casi se triplicó: el dinamómetro de feria sube de una raya a casi tres y suena la campana ──────
const EscFeria: React.FC<E> = ({t, c}) => {
  const tF = c('fuerza'), tCasi = c('casi'), tTri = c('triplicó');
  const a = t < tF - 0.14 ? lerp(-40, -100, ease(prog(t, 0, tF - 0.14))) : lerp(-100, 0, easeIn(prog(t, tF - 0.14, tF))) + golpe(t, tF, 0.3) * -8;
  const sube = easeOut(prog(t, tF, tTri));
  const puckY = lerp(1250, 646, sube) + (t > tTri ? Math.sin((t - tTri) * 30) * 6 * golpe(t, tTri, 0.5) : 0);
  const campana = golpe(t, tTri, 0.7), imp = golpe(t, tF, 0.3);
  const LIN = [1250, 955, 660];
  const sh = Math.max(campana * 12, imp * 10);
  return (
    <>
      <FzDefs />
      <Cam z={lerp(1.12, 1.0, ease(prog(t, 0, tTri)))} fx={540 + Math.sin(t * 90) * sh} fy={lerp(945, 935, ease(prog(t, tF, tTri))) + Math.cos(t * 70) * sh}>
        <rect x={-400} y={-400} width={1880} height={2720} fill="#2A0A0C" />
        {Array.from({length: 14}, (_, i) => <rect key={i} x={-400 + i * 140} y={-400} width={70} height={2720} fill={i % 2 ? '#5A1418' : '#3A0C10'} />)}
        <path d={`M-400 470 ${Array.from({length: 10}, (_, i) => `Q${-300 + i * 200} 560 ${-200 + i * 200} 470`).join(' ')}`} stroke="#1A0506" strokeWidth={5} fill="none" />
        {Array.from({length: 20}, (_, i) => <circle key={i} cx={-350 + i * 100} cy={500 + Math.abs(Math.sin((i * Math.PI) / 2)) * 40} r={12} fill={(i + Math.floor(t * 8)) % 2 ? ORO : '#FFF3D0'} opacity={0.85} />)}
        <rect x={-400} y={1440} width={1880} height={900} fill="#1A0C08" />
        <rect x={380} y={600} width={320} height={820} rx={24} fill="#1A0506" stroke={K.linea} strokeWidth={10} />
        <rect x={420} y={630} width={240} height={770} rx={14} fill="url(#fzTorre)" stroke={K.linea} strokeWidth={8} />
        {Array.from({length: 24}, (_, i) => { const y = 650 + i * 32; return <line key={i} x1={i % 4 === 0 ? 430 : 450} y1={y} x2={i % 4 === 0 ? 650 : 630} y2={y} stroke={K.linea} strokeWidth={i % 4 === 0 ? 5 : 3} opacity={0.35} />; })}
        {LIN.map((y, i) => <g key={i}><rect x={400} y={y - 9} width={280} height={18} rx={9} fill={K.linea} /><circle cx={410} cy={y} r={20} fill={sube * 3 > i + 0.2 || i === 0 ? ORO : '#4A3A2A'} stroke={K.linea} strokeWidth={5} /><circle cx={670} cy={y} r={20} fill={sube * 3 > i + 0.2 || i === 0 ? ORO : '#4A3A2A'} stroke={K.linea} strokeWidth={5} /></g>)}
        {Array.from({length: 22}, (_, i) => { const y = 640 + i * 36; const on = (i + Math.floor(t * 14)) % 3 === 0; return <g key={i}><circle cx={392} cy={y} r={10} fill={on ? '#FFF3B0' : '#7A5A2A'} /><circle cx={688} cy={y} r={10} fill={on ? '#FFF3B0' : '#7A5A2A'} /></g>; })}
        <line x1={540} y1={640} x2={540} y2={1400} stroke="#C9C2AE" strokeWidth={8} />
        <rect x={486} y={1250 - 30} width={108} height={60} rx={20} fill="none" stroke="#fff" strokeWidth={5} strokeDasharray="12 10" opacity={0.6} />
        <g transform={`translate(540 ${puckY})`}>
          <rect x={-54} y={-30} width={108} height={60} rx={20} fill={K.crema} stroke={K.linea} strokeWidth={8} />
          <rect x={-40} y={-20} width={80} height={12} rx={6} fill="#fff" opacity={0.7} />
          {sube > 0 && sube < 1 ? [0, 1, 2].map((i) => <line key={i} x1={-30 + i * 30} y1={44} x2={-30 + i * 30} y2={120 + i * 10} stroke="#fff" strokeWidth={7} strokeLinecap="round" opacity={0.6} />) : null}
        </g>
        <g transform={`translate(540 556) rotate(${Math.sin(t * 40) * 14 * campana})`}>
          {campana > 0 ? <circle r={110 + (1 - campana) * 120} fill="none" stroke={ORO} strokeWidth={10} opacity={campana} /> : null}
          <path d="M-74 40 C-74 -40 -50 -78 0 -78 C50 -78 74 -40 74 40 L90 56 L-90 56 Z" fill={ORO} stroke={K.linea} strokeWidth={9} strokeLinejoin="round" />
          <path d="M-46 30 C-46 -30 -30 -56 -6 -60" stroke="#FFF3B0" strokeWidth={10} fill="none" strokeLinecap="round" />
          <circle cx={0} cy={64} r={16} fill={K.linea} />
        </g>
        {campana > 0 ? Array.from({length: 10}, (_, i) => { const an = (i / 10) * Math.PI * 2; const r0 = 120 + (1 - campana) * 100; return <line key={i} x1={540 + Math.cos(an) * r0} y1={560 + Math.sin(an) * r0 * 0.7} x2={540 + Math.cos(an) * (r0 + 60)} y2={560 + Math.sin(an) * (r0 + 60) * 0.7} stroke="#FFF3B0" strokeWidth={10} strokeLinecap="round" opacity={campana} />; }) : null}
        <rect x={430} y={1400} width={220} height={50} rx={16} fill={ROJO} stroke={K.linea} strokeWidth={8} />
        {imp > 0 ? <ellipse cx={540} cy={1400} rx={140 + (1 - imp) * 160} ry={30 + (1 - imp) * 30} fill="none" stroke="#fff" strokeWidth={8} opacity={imp} /> : null}
        <g transform={`translate(930 1470) rotate(${a})`}>
          <line x1={0} y1={0} x2={-360} y2={-80} stroke={K.linea} strokeWidth={30} strokeLinecap="round" />
          <line x1={0} y1={0} x2={-360} y2={-80} stroke="#B88048" strokeWidth={18} strokeLinecap="round" />
          <g transform="translate(-380 -84) rotate(-12)">
            <rect x={-60} y={-70} width={120} height={140} rx={22} fill="#8A5A30" stroke={K.linea} strokeWidth={9} />
            <rect x={-60} y={-70} width={30} height={140} rx={12} fill={ROJO} stroke={K.linea} strokeWidth={6} />
            <rect x={30} y={-70} width={30} height={140} rx={12} fill={ROJO} stroke={K.linea} strokeWidth={6} />
          </g>
          <ellipse cx={-10} cy={0} rx={60} ry={44} fill="url(#fzPiel)" stroke={K.linea} strokeWidth={7} />
          <path d="M-40 -14 Q-20 -6 0 -14 M-36 8 Q-16 14 4 8" stroke="#9A6A4A" strokeWidth={4} fill="none" />
        </g>
      </Cam>
      <Confeti t={t} t0={tTri + 0.05} y0={470} alto={1000} colores={[ORO, ROJO, '#FFF3D0', K.menta]} semilla={4} />
      {t > tCasi ? <FuenteG x={540} y={1510} texto="Fiatarone et al., JAMA, 1990" k={prog(t, tTri, tTri + 0.25)} /> : null}
      <Vineta />
    </>
  );
};

// ── e7 · Envía: Calu manda el reel a quien mira con desdén un cartel de culturista; el cartel se da la vuelta ────────
const MiniEscudo: React.FC<{id: string; t: number}> = ({id, t}) => (
  <g>
    <rect x={-90} y={-150} width={180} height={300} fill="#24100A" />
    <rect x={-90} y={60} width={180} height={90} fill="#2C2C31" />
    <Escudo id={id} t={t} x={0} y={-10} s={0.24} />
    <Mancuerna x={0} y={92} s={0.16} />
  </g>
);
const Culturista: React.FC = () => (
  <g>
    <path d="M0 -150 C-26 -150 -34 -128 -32 -110 C-30 -92 -18 -84 0 -84 C18 -84 30 -92 32 -110 C34 -128 26 -150 0 -150 Z" fill="#2A1A12" />
    <path d="M-40 -84 C-90 -84 -120 -70 -130 -40 L-170 -120 C-190 -150 -150 -180 -128 -150 L-96 -96 L-60 -110 C-30 -100 30 -100 60 -110 L96 -96 L128 -150 C150 -180 190 -150 170 -120 L130 -40 C120 -70 90 -84 40 -84 Z" fill="#2A1A12" />
    <path d="M-80 -50 L-60 80 L-70 170 L-20 170 L0 90 L20 170 L70 170 L60 80 L80 -50 Z" fill="#2A1A12" />
  </g>
);
const EscEnvia: React.FC<E> = ({t, d, c, f}) => {
  const tM = c('Mándaselo'), tCree = c('cree'), tPes = c('pesas'), tGr = c('grande');
  const sube = ease(prog(t, 0, 0.3));
  const flip = prog(t, tPes + 0.1, tPes + 0.6);
  const sx = Math.abs(Math.cos(flip * Math.PI));
  const llego = t > tPes;
  const boca: 'seria' | 'o' | 'feliz' = t > tGr - 0.1 ? 'feliz' : llego ? 'o' : 'seria';
  const desden = 1 - prog(t, tPes, tPes + 0.3);
  return (
    <>
      <FzDefs />
      <Cam z={lerp(1.12, 1.0, easeOut(prog(t, 0, 0.5))) * lerp(1, 1.04, prog(t, 0.5, d))} fx={lerp(420, 560, ease(prog(t, tM, tPes)))} fy={lerp(1040, 1000, ease(prog(t, 0, d)))}>
        <rect x={-400} y={-400} width={1880} height={2720} fill="url(#fzGym)" />
        {Array.from({length: 9}, (_, i) => <rect key={i} x={-400 + i * 220} y={420} width={8} height={1140} fill="#3A1A10" opacity={0.6} />)}
        <rect x={-400} y={1560} width={1880} height={900} fill="url(#fzGoma)" />
        <line x1={-400} x2={1480} y1={1560} y2={1560} stroke="#5A5A62" strokeWidth={5} />
        <g transform={`translate(800 730)`}>
          <rect x={-14} y={-210} width={28} height={20} fill="#8E99A0" />
          <g transform={`scale(${Math.max(0.04, sx)} 1)`}>
            <rect x={-170} y={-200} width={340} height={400} rx={14} fill={flip < 0.5 ? ORO : '#2A0C10'} stroke={K.linea} strokeWidth={9} />
            {flip < 0.5 ? <g transform="translate(0 0) scale(0.95)"><Culturista /></g> : (
              <g>
                <Caseta id="e7a" x={-100} y={110} s={0.33} n="1" luz={1} t={t} i={0} />
                <Caseta id="e7b" x={0} y={110} s={0.33} n="2" luz={1} t={t} i={1} />
                <Caseta id="e7c" x={100} y={110} s={0.33} n="3" luz={1} t={t} i={2} />
                <Escudo id="e7s" t={t} x={0} y={-90} s={0.24} />
              </g>
            )}
          </g>
        </g>
        <g transform="translate(270 1560) scale(0.94)">
          <CaluCuerpo frame={f} manoD={{x: lerp(158, 120, sube), y: lerp(-415, -600, sube)}} manoI={{x: -150 + Math.sin(t * 5) * 10 * prog(t, tGr - 0.2, tGr), y: lerp(-415, -520, prog(t, tGr - 0.3, tGr))}} mira={{x: llego ? 0.9 : 0.2, y: llego ? -0.3 : 0.6}} boca={t > tGr ? 'feliz' : 'sonrisa'} cejas={t > tCree && !llego ? 0.6 : 0.2} cabeza={llego ? 5 : -3}
            enManoD={<MovilMini id="fzMm7" luz={golpe(t, tM, 0.5)} enviado={t > tM + 0.35} r={-8} s={1.25}><MiniReel id="fzMr7"><MiniEscudo id="fzMe7" t={t} /></MiniReel></MovilMini>} />
        </g>
        <g transform="translate(820 1200)">
          <Cabeza x={0} y={0} s={2.5} piel="#C98557" pelo="#1A1410" ropa="#3E5C8A" peinado={1} boca={boca} mira={llego ? {x: -0.6, y: 0.7} : {x: 0.4, y: -1}} />
          <g opacity={desden}>
            <path d="M-66 -66 L-22 -54" stroke={K.linea} strokeWidth={11} strokeLinecap="round" />
            <path d="M22 -54 L66 -66" stroke={K.linea} strokeWidth={11} strokeLinecap="round" />
          </g>
          <g opacity={desden}>
            <path d="M-150 220 C-60 180 60 180 150 220 L150 280 C60 240 -60 240 -150 280 Z" fill="#2F4A70" stroke={K.linea} strokeWidth={7} />
          </g>
          {llego ? <g transform={`translate(-60 210) rotate(-10) scale(${back(prog(t, tPes, tPes + 0.25)) * 1.1})`}><MovilMini id="fzMm7b" enviado={false} r={0} s={1}><MiniReel id="fzMr7b"><MiniEscudo id="fzMe7b" t={t} /></MiniReel></MovilMini></g> : null}
        </g>
        <EnvioVuela t={t} t0={tM + 0.25} t1={tPes} de={{x: 400, y: 990}} a={{x: 760, y: 1380}} alto={320} s0={0.7} s1={0.5} color={ROJO}>
          <MiniReel id="fzMr7v"><MiniEscudo id="fzMe7v" t={t} /></MiniReel>
        </EnvioVuela>
      </Cam>
      <g opacity={1 - prog(t, d - 0.3, d)}>
        <Chip x={540} y={472} texto="SOLO PARA LUCIR" k={prog(t, tCree - 0.1, tCree + 0.15)} color={ROJO} tinta="#fff" s={1.25} />
      </g>
      <Vineta />
    </>
  );
};

// ── e8 · Regla: no hacen falta músculos grandes; dos días de fuerza por semana ───────────────────────────────────
const EscSemana: React.FC<E> = ({t, d, c}) => {
  const tMus = c('músculos'), tGr = c('grandes'), tDos = c('dos'), tDias = c('días'), tSem = c('semana');
  const infla = ease(prog(t, tMus - 0.35, tGr - 0.02));
  const pop = golpe(t, tGr, 0.45), roto = t >= tGr;
  const marca = [tDos, tDias];
  const DIAS = ['L', 'M', 'X', 'J', 'V', 'S', 'D'];
  const elegido = [1, 3];
  return (
    <>
      <FzDefs />
      <Cam z={lerp(1.14, 1.0, ease(prog(t, 0, tDos)))} fx={540} fy={lerp(800, 970, ease(prog(t, tGr, tDos + 0.2)))}>
        <rect x={-400} y={-400} width={1880} height={2720} fill="url(#fzCalido)" />
        <rect x={-400} y={1440} width={1880} height={900} fill="url(#fzMadera)" opacity={0.8} />
        <Escudo id="s8" t={t} x={290} y={720} s={0.78} latido={pop} />
        <Guardia x={120} y={940} s={1.0} t={t} i={3} boca={roto ? 'feliz' : 'seria'} mira={1} salto={roto ? Math.abs(Math.sin(t * 10)) * 20 * (1 - prog(t, tGr + 0.8, tGr + 1.2)) : 0} />
        {!roto ? (
          <g transform={`translate(790 ${740}) scale(${lerp(0.7, 1.75, infla)}) rotate(${Math.sin(t * 20) * 3 * infla})`}>
            <path d="M-120 60 C-150 -20 -110 -110 -30 -110 C10 -150 90 -130 110 -70 C150 -40 140 40 90 70 C40 100 -80 110 -120 60 Z" fill="#FF6B7A" stroke={K.linea} strokeWidth={8} />
            <path d="M-70 -70 C-40 -100 0 -100 30 -86" stroke="#fff" strokeWidth={14} fill="none" strokeLinecap="round" opacity={0.6} />
            <path d="M-20 100 L-10 130 L10 130 L0 100 Z" fill="#FF6B7A" stroke={K.linea} strokeWidth={6} />
            <path d="M0 130 C10 170 -20 200 0 240" stroke={K.linea} strokeWidth={5} fill="none" />
          </g>
        ) : null}
        {pop > 0 ? Array.from({length: 12}, (_, i) => { const an = (i / 12) * Math.PI * 2; const r0 = 60 + (1 - pop) * 220; return <g key={i}><line x1={780 + Math.cos(an) * r0} y1={760 + Math.sin(an) * r0} x2={780 + Math.cos(an) * (r0 + 50)} y2={760 + Math.sin(an) * (r0 + 50)} stroke={ORO} strokeWidth={10} strokeLinecap="round" opacity={pop} /><path d={`M${780 + Math.cos(an + 0.3) * r0 * 0.8} ${760 + Math.sin(an + 0.3) * r0 * 0.8 + (1 - pop) * 120} l18 8 l-6 16 Z`} fill="#FF6B7A" stroke={K.linea} strokeWidth={3} opacity={pop} /></g>; }) : null}
        <rect x={30} y={990} width={1020} height={240} rx={30} fill="#5A3A20" stroke={K.linea} strokeWidth={8} />
        {Array.from({length: 30}, (_, i) => <circle key={i} cx={60 + rnd(i, 3) * 960} cy={1010 + rnd(i, 4) * 200} r={4} fill="#3A2412" opacity={0.6} />)}
        {DIAS.map((dd, i) => {
          const j = elegido.indexOf(i);
          const q = j >= 0 ? prog(t, marca[j] - 0.12, marca[j] + 0.12) : 0;
          return (
            <g key={i} transform={`translate(${112 + i * 142} 1110) scale(${1 + (j >= 0 ? golpe(t, marca[j] + 0.1, 0.3) * 0.12 : 0)})`}>
              <rect x={-62} y={-90} width={124} height={180} rx={18} fill={q > 0.5 ? '#FFE0D8' : K.crema} stroke={q > 0.5 ? ROJO : K.linea} strokeWidth={q > 0.5 ? 10 : 6} />
              <Txt x={0} y={-36} s={52} c={K.linea}>{dd}</Txt>
              {q > 0 ? <g transform={`translate(0 ${lerp(-260, 36, easeIn(q))}) rotate(${(1 - q) * 60}) scale(0.24)`}><PesaPequena /></g> : null}
            </g>
          );
        })}
        <g transform={`translate(540 1355) scale(${back(prog(t, tDias + 0.15, tDias + 0.4))})`}>
          <Txt x={0} y={30} s={110} c={ORO}>2 días</Txt>
        </g>
      </Cam>
      <FuenteG x={540} y={1500} texto="OMS, 2020" k={prog(t, tSem, tSem + 0.25)} />
      <Vineta />
    </>
  );
};

// ── e9 · El músculo se hace con la proteína que comes: el plato suelta sus ladrillos, cada uno con su «¿cuánta?» ──
const IcoHuevo: React.FC<{s?: number}> = ({s = 1}) => (
  <g transform={`scale(${s})`}>
    {[-1, 1].map((sg) => (
      <g key={sg} transform={`translate(${sg * 52} 0) rotate(${sg * 12})`}>
        <ellipse rx={62} ry={82} fill="#FFFDF5" stroke={K.linea} strokeWidth={7} />
        <circle cx={0} cy={10} r={36} fill={K.ambar} stroke="#C98A1E" strokeWidth={5} />
        <circle cx={-10} cy={0} r={10} fill="#FFE08A" />
      </g>
    ))}
  </g>
);
const IcoLentejas: React.FC<{s?: number}> = ({s = 1}) => (
  <g transform={`scale(${s})`}>
    <ellipse rx={112} ry={80} fill="#7A4A22" stroke={K.linea} strokeWidth={7} />
    {Array.from({length: 34}, (_, i) => { const an = rnd(i, 3) * Math.PI * 2, r = Math.sqrt(rnd(i, 5)) * 0.85; return <ellipse key={i} cx={Math.cos(an) * 100 * r} cy={Math.sin(an) * 70 * r} rx={11} ry={8} fill={i % 3 ? '#B07434' : '#8A5A2E'} stroke="#5A3416" strokeWidth={2} transform={`rotate(${i * 37} ${Math.cos(an) * 100 * r} ${Math.sin(an) * 70 * r})`} />; })}
    <path d="M40 -50 C60 -80 90 -70 84 -44 C70 -40 52 -40 40 -50 Z" fill="#5BAA5E" stroke={K.linea} strokeWidth={4} />
  </g>
);
const IcoPollo: React.FC<{s?: number}> = ({s = 1}) => (
  <g transform={`scale(${s})`}>
    <path d="M-110 10 C-120 -50 -50 -80 20 -70 C90 -62 130 -20 116 30 C100 80 20 86 -40 70 C-80 60 -104 40 -110 10 Z" fill="#E7B06C" stroke={K.linea} strokeWidth={7} />
    {[-60, -20, 20, 60].map((x, i) => <path key={i} d={`M${x - 30} -40 L${x + 30} 50`} stroke="#8A4A22" strokeWidth={10} strokeLinecap="round" opacity={0.8} />)}
    <path d="M-70 -40 C-30 -60 20 -60 60 -46" stroke="#fff" strokeWidth={8} fill="none" strokeLinecap="round" opacity={0.45} />
  </g>
);
const IcoYogur: React.FC<{s?: number}> = ({s = 1}) => (
  <g transform={`scale(${s})`}>
    <circle r={92} fill="#E8E2D2" stroke={K.linea} strokeWidth={7} />
    <circle r={72} fill="#FFFFFF" stroke="#D0C8B6" strokeWidth={4} />
    <path d="M-30 -10 C-10 -30 20 -24 30 -4" stroke="#EDE8DA" strokeWidth={8} fill="none" strokeLinecap="round" />
    <circle cx={20} cy={20} r={13} fill="#C0283C" stroke={K.linea} strokeWidth={4} /><circle cx={-16} cy={30} r={11} fill="#3A3A7A" stroke={K.linea} strokeWidth={4} />
    <path d="M60 -40 L140 -110" stroke="#B8C4CC" strokeWidth={16} strokeLinecap="round" />
    <ellipse cx={46} cy={-26} rx={24} ry={16} fill="#B8C4CC" stroke={K.linea} strokeWidth={4} transform="rotate(-40 46 -26)" />
  </g>
);
const COLUMNA = [165, 915, 415, 665];
const COMIDAS: {x: number; y: number; C: React.FC<{s?: number}>; nombre: string}[] = [
  {x: 380, y: 1000, C: IcoHuevo, nombre: 'Huevos'}, {x: 720, y: 1010, C: IcoLentejas, nombre: 'Lentejas'},
  {x: 390, y: 1290, C: IcoPollo, nombre: 'Pollo'}, {x: 710, y: 1290, C: IcoYogur, nombre: 'Yogur'},
];
const Cuanta: React.FC<{x: number; y: number; k: number; s?: number}> = ({x, y, k, s = 1}) => (k <= 0 ? null : (
  <g transform={`translate(${x} ${y}) scale(${back(k) * s})`}>
    <path d="M-10 36 L0 54 L10 36 Z" fill={ORO} stroke={K.linea} strokeWidth={5} />
    <rect x={-104} y={-38} width={208} height={76} rx={38} fill={ORO} stroke={K.linea} strokeWidth={7} />
    <Txt x={0} y={14} s={40} c={K.linea}>¿cuánta?</Txt>
  </g>
));
const EscPlato: React.FC<E> = ({t, d, c}) => {
  const tMus = c('músculo'), tProt = c('proteína'), tCom = c('comes');
  const sale = (i: number) => prog(t, tProt - 0.15 + i * 0.12, tProt + 0.45 + i * 0.12);
  return (
    <>
      <FzDefs />
      <Cam z={lerp(1.3, 1.0, ease(prog(t, 0, tProt)))} fx={540} fy={lerp(1150, 990, ease(prog(t, 0, tProt)))} rot={lerp(-4, 0, ease(prog(t, 0, tProt)))}>
        <rect x={-400} y={-400} width={1880} height={2720} fill="url(#fzMadera)" />
        {Array.from({length: 12}, (_, i) => <line key={i} x1={-400 + i * 160} y1={-400} x2={-400 + i * 160} y2={2400} stroke="#5A3A20" strokeWidth={5} opacity={0.5} />)}
        <rect x={-400} y={-400} width={1880} height={2720} fill="#1A0C06" opacity={0.35} />
        <ellipse cx={560} cy={1170} rx={420} ry={400} fill="#000" opacity={0.35} />
        <circle cx={540} cy={1150} r={410} fill="#FBF6EA" stroke={K.linea} strokeWidth={10} />
        <circle cx={540} cy={1150} r={330} fill="#F2EADA" stroke="#D9CFB8" strokeWidth={6} />
        <path d="M260 900 C340 820 460 790 560 790" stroke="#fff" strokeWidth={18} fill="none" strokeLinecap="round" opacity={0.7} />
        {COMIDAS.map((m, i) => <g key={i} transform={`translate(${m.x} ${m.y + Math.sin(t * 3 + i) * 3}) rotate(${Math.sin(t * 2 + i) * 2})`}><m.C s={1.05} /></g>)}
        {COMIDAS.map((m, i) => {
          const q = sale(i);
          return q > 0 ? [0, 1, 2].map((j) => {
            const qq = easeOut(prog(q, j * 0.15, 0.7 + j * 0.1));
            return <Ladrillo key={`${i}${j}`} x={lerp(m.x, COLUMNA[i], qq) + Math.sin(qq * Math.PI) * 40} y={lerp(m.y, 760 - j * 52, qq) - Math.sin(qq * Math.PI) * 120 + Math.sin(t * 4 + i + j) * 4} s={lerp(0.3, 0.85, qq)} r={(1 - qq) * 90 + Math.sin(t * 3 + j) * 4} />;
          }) : null;
        })}
        {COMIDAS.map((m, i) => <Cuanta key={i} x={COLUMNA[i]} y={560 + Math.sin(t * 3 + i) * 6} k={prog(t, tProt + 0.25 + i * 0.12, tProt + 0.5 + i * 0.12)} s={0.84} />)}
      </Cam>
      <g transform={`translate(${lerp(-200, 120, easeOut(prog(t, 0, 0.5)))} 1450)`}>
        <rect x={-30} y={20} width={180} height={70} rx={14} fill="#6B4A2E" stroke={K.linea} strokeWidth={6} />
        {[0, 1].map((i) => <circle key={i} cx={10 + i * 100} cy={98} r={18} fill="#2A2A2A" stroke={K.linea} strokeWidth={5} />)}
        <Guardia x={-70} y={20} s={0.72} t={t} i={5} boca={t > tCom ? 'o' : 'seria'} mira={1} />
      </g>
      <Vineta />
    </>
  );
};

// ── e10 · Caluru: la proteína de cada comida ya contada; los «¿cuánta?» se vuelven ladrillos y llenan el almacén ──
const PantallaProteina: React.FC<{t: number; tFlip: number; tLlena: number; tOk: number}> = ({t, tFlip, tLlena, tOk}) => (
  <g>
    {COMIDAS.map((m, i) => {
      const y = -380 + i * 172, q = prog(t, tFlip + i * 0.16, tFlip + 0.2 + i * 0.16);
      const n = [3, 3, 4, 2][i];
      return (
        <g key={i}>
          <rect x={-322} y={y} width={644} height={154} rx={34} fill="#fff" stroke={q >= 1 ? K.camiseta : K.linea} strokeWidth={6} />
          <g transform={`translate(-238 ${y + 77}) rotate(${Math.sin(t * 4 + i) * 4})`}><m.C s={0.46} /></g>
          <Txt x={-150} y={y + 92} s={42} c={K.linea} a="start">{m.nombre}</Txt>
          {q < 0.5 ? (
            <g transform={`translate(196 ${y + 77}) scale(${1 - q * 2})`}>
              <rect x={-96} y={-30} width={192} height={60} rx={30} fill={ORO} stroke={K.linea} strokeWidth={5} />
              <Txt x={0} y={12} s={32} c={K.linea}>¿cuánta?</Txt>
            </g>
          ) : (
            <g transform={`translate(0 ${y + 77})`}>
              {Array.from({length: n}, (_, j) => <Ladrillo key={j} x={110 + j * 46 - (n - 3) * 20} y={Math.sin(t * 5 + j) * 2} s={0.42 * back(prog(q, 0.5 + j * 0.08, 0.8 + j * 0.05))} />)}
              <g transform={`translate(${280} -44) scale(${back(prog(q, 0.7, 1))})`}><circle r={22} fill={K.menta} stroke={K.linea} strokeWidth={5} /><path d="M-9 0 L-2 7 L10 -7" stroke={K.linea} strokeWidth={5} fill="none" strokeLinecap="round" /></g>
            </g>
          )}
        </g>
      );
    })}
    <Txt x={-320} y={340} s={32} c="#6B7C72" a="start" w={700}>PROTEÍNA DEL DÍA</Txt>
    <rect x={-322} y={360} width={644} height={70} rx={35} fill="#F1E7D2" stroke={K.linea} strokeWidth={6} />
    {Array.from({length: 11}, (_, j) => prog(t, tLlena + j * 0.07, tLlena + 0.15 + j * 0.07) > 0 ? <Ladrillo key={j} x={-280 + j * 56} y={395} s={0.5 * back(prog(t, tLlena + j * 0.07, tLlena + 0.2 + j * 0.07))} /> : null)}
    <Sello t={t} t0={tOk} x={60} y={480} texto="contada ✓" color={K.menta} s={0.9} r={-4} />
  </g>
);
const EscApp: React.FC<E> = ({t, d, c}) => {
  const tCal = c('Caluru'), tProt = c('proteína'), tCada = c('cada'), tCon = c('contada');
  const entra = lerp(0.82, 1, easeOut(prog(t, 0, 0.3)));
  const sale = (j: number) => prog(t, tCon + 0.1 + j * 0.06, tCon + 0.45 + j * 0.06);
  const hueco: P[] = Array.from({length: 8}, (_, j) => ({x: j % 2 ? 990 : 90, y: 640 + Math.floor(j / 2) * 150}));
  return (
    <>
      <FzDefs />
      <Cam z={lerp(1.08, 1.0, easeOut(prog(t, 0, 0.5)))} fx={540} fy={980}>
        <rect x={-400} y={-400} width={1880} height={2720} fill="url(#fzCalido)" />
        {[0, 1].map((sd) => (
          <g key={sd}>
            {[0, 1, 2, 3, 4].map((i) => <rect key={i} x={sd ? 920 : -20} y={600 + i * 150} width={180} height={16} rx={4} fill="url(#fzMadera)" stroke={K.linea} strokeWidth={4} />)}
            <rect x={sd ? 1080 : -30} y={540} width={16} height={760} fill="#6B4A2E" />
          </g>
        ))}
        {[0, 1, 2, 3].map((j) => <Ladrillo key={j} x={j % 2 ? 990 : 90} y={1190 + Math.floor(j / 2) * 150 - 120} s={0.8} />)}
        <Movil id="fzApp" x={540} y={990} s={0.86} entra={entra} titulo="Caluru" sub="Hoy" seccion="Proteína" latido={golpe(t, tCal, 0.4)} brillo={golpe(t, tCon, 0.6)}>
          <PantallaProteina t={t} tFlip={tProt} tLlena={tCada} tOk={tCon} />
        </Movil>
        {hueco.map((h, j) => { const q = sale(j); return q > 0 ? <Ladrillo key={j} x={lerp(540, h.x, easeOut(q))} y={lerp(1300, h.y - 34, easeOut(q)) - Math.sin(q * Math.PI) * 200} s={0.8} r={(1 - q) * 180} /> : null; })}
      </Cam>
      <Vineta />
    </>
  );
};

// ── e11 · CTA: «APP» escrito en un comentario sobre el escudo rojo; llega Caluru; vuelve la mancuerna (bucle) ──────
const EscCTA: React.FC<E> = ({t, d, c}) => {
  const tCom = c('comenta'), tApp = c('APP'), tEnv = c('envío');
  const loop = prog(t, d - 0.45, d);
  const enviaBtn = prog(t, tCom - 0.05, tCom + 0.15);
  const salto = (i: number) => golpe(t, tApp + i * 0.08, 0.3);
  return (
    <>
      <FzDefs />
      <Cam z={lerp(1.05, 1.0, easeOut(prog(t, 0, 0.6))) * lerp(1, 1.04, prog(t, 0.6, d))} fx={540} fy={960}>
        <rect x={-400} y={-400} width={1880} height={2720} fill="url(#fzGym)" />
        <rect x={-400} y={1440} width={1880} height={900} fill="url(#fzGoma)" />
        <Escudo id="cta" t={t} x={540} y={1000} s={1.55} latido={golpe(t, tEnv, 0.4)} />
        <Guardia x={150} y={1360} s={0.95} t={t} i={7} boca={t > tEnv ? 'feliz' : 'o'} mira={1} salto={t > tEnv ? Math.abs(Math.sin(t * 9)) * 30 : 0} />
        <Guardia x={930} y={1360} s={0.95} t={t} i={8} boca={t > tEnv ? 'feliz' : 'o'} mira={-1} salto={t > tEnv ? Math.abs(Math.sin(t * 9 + 1)) * 30 : 0} />
      </Cam>
      <g transform={`translate(540 800) scale(${lerp(0.94, 1, easeOut(prog(t, 0, 0.25))) * (1 + golpe(t, tCom, 0.3) * 0.05)})`}>
        <path d="M-330 140 L-340 230 L-250 140 Z" fill={K.crema} stroke={K.linea} strokeWidth={10} strokeLinejoin="round" />
        <rect x={-450} y={-150} width={900} height={300} rx={60} fill={K.crema} stroke={K.linea} strokeWidth={10} />
        <g transform="translate(-340 0)">
          <circle r={74} fill="#24100A" stroke={K.linea} strokeWidth={7} />
          <Escudo id="ctaAv" t={t} x={0} y={-4} s={0.19} />
        </g>
        {['A', 'P', 'P'].map((l, i) => (
          <g key={i} transform={`translate(${-190 + i * 128} ${-salto(i) * 30})`}>
            <Txt x={0} y={64} s={180} c={ROJO} a="start">{l}</Txt>
          </g>
        ))}
        {t < tCom && Math.floor(t * 4) % 2 === 0 ? <rect x={196} y={-70} width={12} height={130} rx={6} fill={K.linea} /> : null}
        <g transform={`translate(350 0) scale(${(1 - golpe(t, tEnv - 0.1, 0.25) * 0.2) * (1 + golpe(t, tCom, 0.3) * 0.2)})`}>
          <circle r={58} fill={enviaBtn > 0.5 ? K.camiseta : '#C9C2AE'} stroke={K.linea} strokeWidth={7} />
          <path d="M-22 -24 L28 0 L-22 24 L-13 0 Z" fill="#fff" stroke={K.linea} strokeWidth={4} strokeLinejoin="round" />
        </g>
      </g>
      <TarjetaCaluru t={t} t0={tEnv} x={540} y={1200} desde="abajo" sub="enlace enviado ✓" s={1.1} />
      {loop > 0 ? <g opacity={prog(t, d - 0.45, d - 0.32)}><PlanoGolpe tt={lerp(-0.25, 0, loop)} id="cta2" /></g> : null}
      <Vineta />
    </>
  );
};

export const tramos: Tramo[] = [
  {de: 0, a: 0, C: EscGancho}, {de: 1, a: 1, C: EscPuestos}, {de: 2, a: 2, C: EscRio}, {de: 3, a: 3, C: EscReserva},
  {de: 4, a: 4, C: EscCaidas}, {de: 5, a: 5, C: EscMayor}, {de: 6, a: 6, C: EscFeria}, {de: 7, a: 7, C: EscEnvia},
  {de: 8, a: 8, C: EscSemana}, {de: 9, a: 9, C: EscPlato}, {de: 10, a: 10, C: EscApp}, {de: 11, a: 11, C: EscCTA},
];
