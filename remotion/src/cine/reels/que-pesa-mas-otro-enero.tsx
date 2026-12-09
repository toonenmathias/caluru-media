// «¿Qué crees que pesa más?» — La romana del año.
// Una báscula antigua de dos platos en un gimnasio-almacén al amanecer: la barra y los garrafones pesan de verdad,
// pero lo que hunde el plato es una hoja de calendario «ENERO». La hoja se vuelve una mochila de meses que Calu carga
// por las cuatro estaciones hasta que la suelta; las hojas se ordenan en el plan de la semana y el CTA vuelve a la báscula.
import React from 'react';
import {Cam, Fuente, K, Txt, Vineta, back, ease, easeIn, easeOut, golpe, lerp, lerpP, prog, rnd} from '../base';
import type {E, P, Tramo} from '../base';
import {CaluCuerpo} from '../CaluCuerpo';
import {Movil, PantallaPlan, TarjetaCaluru} from '../kit';

const AC = '#E4572E';
const TINTA = '#120B18';

// oscilación amortiguada que arranca en t0 (para la báscula y los rebotes)
const muelle = (t: number, t0: number, amp: number, w = 11, k = 3.2) => (t < t0 ? 0 : amp * Math.exp(-k * (t - t0)) * Math.sin(w * (t - t0)));

const PesaDefs: React.FC = () => (
  <defs>
    <linearGradient id="psPared" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#150E24" /><stop offset="0.55" stopColor="#38203E" /><stop offset="1" stopColor="#6A3341" /></linearGradient>
    <linearGradient id="psCielo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#5B3E78" /><stop offset="0.45" stopColor="#F2846B" /><stop offset="1" stopColor="#FFD29A" /></linearGradient>
    <linearGradient id="psHaz" x1="0" y1="0" x2="0.35" y2="1"><stop offset="0" stopColor="#FFD9A8" stopOpacity="0.34" /><stop offset="1" stopColor="#FFD9A8" stopOpacity="0" /></linearGradient>
    <linearGradient id="psLaton" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#7A4A16" /><stop offset="0.35" stopColor="#E3AE57" /><stop offset="0.55" stopColor="#FFE2A0" /><stop offset="1" stopColor="#9A6424" /></linearGradient>
    <linearGradient id="psLatonV" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFE2A0" /><stop offset="0.45" stopColor="#D39A44" /><stop offset="1" stopColor="#6E4214" /></linearGradient>
    <linearGradient id="psHierro" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#1C2028" /><stop offset="0.4" stopColor="#4B5464" /><stop offset="1" stopColor="#15181E" /></linearGradient>
    <linearGradient id="psSuelo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3A2430" /><stop offset="1" stopColor="#0D0910" /></linearGradient>
    <linearGradient id="psAgua" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#9FE0FF" /><stop offset="1" stopColor="#1F6FC0" /></linearGradient>
    <linearGradient id="psPapel" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFF9EC" /><stop offset="1" stopColor="#EADCC0" /></linearGradient>
    <linearGradient id="psDisco" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#474C57" /><stop offset="1" stopColor="#14161B" /></linearGradient>
    <linearGradient id="psEstac" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stopColor="#9ED9B8" /><stop offset="0.3" stopColor="#C8EDC2" /><stop offset="0.36" stopColor="#FFE09A" /><stop offset="0.47" stopColor="#FFD27A" />
      <stop offset="0.52" stopColor="#F4A96A" /><stop offset="0.6" stopColor="#E58A57" /><stop offset="0.74" stopColor="#9FB3D6" /><stop offset="1" stopColor="#DCE6F2" />
    </linearGradient>
    <linearGradient id="psColina" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stopColor="#5FB06A" /><stop offset="0.3" stopColor="#7CC46F" /><stop offset="0.36" stopColor="#A9C24E" /><stop offset="0.47" stopColor="#C2C24A" />
      <stop offset="0.52" stopColor="#D9823A" /><stop offset="0.6" stopColor="#C0622E" /><stop offset="0.74" stopColor="#E4ECF5" /><stop offset="1" stopColor="#F4F8FC" />
    </linearGradient>
    <linearGradient id="psSueloE" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stopColor="#4E9A4C" /><stop offset="0.3" stopColor="#5DA853" /><stop offset="0.36" stopColor="#A3A840" /><stop offset="0.47" stopColor="#B4A43E" />
      <stop offset="0.52" stopColor="#A8602C" /><stop offset="0.6" stopColor="#94522A" /><stop offset="0.74" stopColor="#E8EEF5" /><stop offset="1" stopColor="#F2F6FA" />
    </linearGradient>
    <radialGradient id="psSol" cx="50%" cy="50%" r="50%"><stop offset="0" stopColor="#FFF3C4" stopOpacity="0.9" /><stop offset="1" stopColor="#FFB347" stopOpacity="0" /></radialGradient>
    <radialGradient id="psPuerta" cx="50%" cy="50%" r="50%"><stop offset="0" stopColor="#FFE6A8" stopOpacity="0.95" /><stop offset="0.5" stopColor="#FFB27A" stopOpacity="0.35" /><stop offset="1" stopColor="#FF8A5B" stopOpacity="0" /></radialGradient>
    <linearGradient id="psAmanecer" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#24183F" /><stop offset="0.35" stopColor="#7A3E72" /><stop offset="0.62" stopColor="#E9806A" /><stop offset="0.85" stopColor="#FFC58E" /><stop offset="1" stopColor="#FFE2B0" /></linearGradient>
  </defs>
);

// ── El gimnasio-almacén al amanecer ─────────────────────────────────────────────────────────
const VENT = [70, 400, 730];
const Pesa: React.FC<{x: number; s?: number}> = ({x, s = 1}) => (
  <g transform={`translate(${x} 1542) scale(${s})`}>
    <path d="M-30 -74 Q-30 -112 0 -112 Q30 -112 30 -74" stroke={TINTA} strokeWidth={22} fill="none" />
    <path d="M-30 -74 Q-30 -112 0 -112 Q30 -112 30 -74" stroke="#2B2433" strokeWidth={12} fill="none" />
    <path d="M-50 -2 Q-62 -60 -26 -78 L26 -78 Q62 -60 50 -2 Z" fill="#2B2433" stroke={TINTA} strokeWidth={7} strokeLinejoin="round" />
    <path d="M-34 -56 Q-28 -70 -12 -72" stroke="#FFB27A" strokeWidth={6} fill="none" opacity={0.45} strokeLinecap="round" />
  </g>
);
const Almacen: React.FC<{t: number; luz?: number}> = ({t, luz = 1}) => (
  <g>
    <rect x={-800} y={-800} width={2680} height={3600} fill="url(#psPared)" />
    {Array.from({length: 26}, (_, i) => (
      <g key={i}>
        <line x1={-800} x2={1880} y1={-60 + i * 62} y2={-60 + i * 62} stroke="#000" strokeOpacity={0.2} strokeWidth={3} />
        {Array.from({length: 11}, (_, j) => { const x = -260 + j * 150 + (i % 2) * 75; return <line key={j} x1={x} x2={x} y1={-60 + i * 62} y2={2 + i * 62} stroke="#000" strokeOpacity={0.15} strokeWidth={3} />; })}
      </g>
    ))}
    {VENT.map((x, i) => {
      const w = 280, arco = `M${x} 900 L${x} 300 Q${x + w / 2} 150 ${x + w} 300 L${x + w} 900 Z`;
      return (
        <g key={i}>
          <path d={arco} fill="url(#psCielo)" />
          {i === 1 ? <><circle cx={540} cy={850} r={150} fill="#FFC98A" opacity={0.4 + 0.08 * Math.sin(t * 2)} /><circle cx={540} cy={860} r={92} fill="#FFE7B5" /></> : null}
          {[1, 2].map((k) => <line key={k} x1={x + (w * k) / 3} x2={x + (w * k) / 3} y1={242} y2={900} stroke={TINTA} strokeWidth={12} />)}
          {[430, 590, 750].map((y) => <line key={y} x1={x} x2={x + w} y1={y} y2={y} stroke={TINTA} strokeWidth={12} />)}
          <path d={arco} fill="none" stroke={TINTA} strokeWidth={22} />
          <rect x={x - 24} y={900} width={w + 48} height={26} rx={6} fill="#2A1A2C" stroke={TINTA} strokeWidth={6} />
        </g>
      );
    })}
    {VENT.map((x, i) => <polygon key={i} points={`${x + 20},320 ${x + 260},320 ${x + 640},1560 ${x + 180},1560`} fill="url(#psHaz)" opacity={(0.75 + 0.25 * Math.sin(t * 1.4 + i * 2)) * luz} />)}
    <path d={`M1010 -200 Q${1010 + Math.sin(t * 1.3) * 26} 500 ${1004 + Math.sin(t * 1.3 + 0.6) * 40} 1240`} stroke={TINTA} strokeWidth={20} fill="none" strokeLinecap="round" />
    <path d={`M1010 -200 Q${1010 + Math.sin(t * 1.3) * 26} 500 ${1004 + Math.sin(t * 1.3 + 0.6) * 40} 1240`} stroke="#8A6440" strokeWidth={12} fill="none" strokeLinecap="round" strokeDasharray="10 8" />
    {[0, 1, 2].map((i) => <ellipse key={i} cx={40 + i * 34} cy={1446} rx={24} ry={98 - i * 16} fill="#241C2C" stroke={TINTA} strokeWidth={6} />)}
    <rect x={-800} y={1540} width={2680} height={1300} fill="url(#psSuelo)" />
    <ellipse cx={540} cy={1600} rx={620} ry={60} fill="#FF9F6E" opacity={0.13 * luz} />
    {Array.from({length: 9}, (_, i) => <line key={i} x1={540 + (i - 4) * 60} y1={1540} x2={540 + (i - 4) * 420} y2={2300} stroke="#000" strokeOpacity={0.28} strokeWidth={3} />)}
    <line x1={-800} x2={1880} y1={1540} y2={1540} stroke="#FFB27A" strokeOpacity={0.35} strokeWidth={4} />
    <Pesa x={985} /><Pesa x={1075} s={0.8} />
    {Array.from({length: 30}, (_, i) => {
      const y = ((rnd(i, 3) * 1300 - t * (14 + rnd(i, 4) * 22)) % 1300 + 1300) % 1300 + 300;
      return <circle key={i} cx={rnd(i) * 1080 + Math.sin(t * 0.9 + i) * 24 + (y - 300) * 0.3} cy={y} r={2.5 + rnd(i, 6) * 4} fill="#FFE6C4" opacity={(0.25 + 0.35 * rnd(i, 8)) * luz} />;
    })}
  </g>
);

// ── La romana: báscula de dos platos. a > 0 → baja el plato izquierdo ──────────────────────────
const PIV: P = {x: 540, y: 700};
const BRAZO = 340, CUELGA = 340, TOPE = 1258;
const platos = (a: number) => {
  const r = (a * Math.PI) / 180;
  return {I: {x: PIV.x - BRAZO * Math.cos(r), y: PIV.y + BRAZO * Math.sin(r) + CUELGA}, D: {x: PIV.x + BRAZO * Math.cos(r), y: PIV.y - BRAZO * Math.sin(r) + CUELGA}};
};
const pt = (r: number, g: number): P => ({x: PIV.x + r * Math.cos((g * Math.PI) / 180), y: PIV.y + r * Math.sin((g * Math.PI) / 180)});
const ESFERA = (() => { const a = pt(262, 66), b = pt(262, 114), c2 = pt(200, 114), d2 = pt(200, 66); return `M${a.x} ${a.y} A262 262 0 0 1 ${b.x} ${b.y} L${c2.x} ${c2.y} A200 200 0 0 0 ${d2.x} ${d2.y} Z`; })();

const Plato: React.FC<{p: P; children?: React.ReactNode}> = ({p, children}) => (
  <g>
    {[-1, 1].map((s) => (
      <g key={s}>
        <line x1={p.x} y1={p.y - CUELGA} x2={p.x + s * 150} y2={p.y} stroke={TINTA} strokeWidth={13} strokeDasharray="18 6" strokeLinecap="round" />
        <line x1={p.x} y1={p.y - CUELGA} x2={p.x + s * 150} y2={p.y} stroke="#D7A24C" strokeWidth={6} strokeDasharray="18 6" strokeLinecap="round" />
      </g>
    ))}
    <circle cx={p.x} cy={p.y - CUELGA} r={17} fill="url(#psLaton)" stroke={K.linea} strokeWidth={6} />
    <g transform={`translate(${p.x} ${p.y})`}>
      <ellipse rx={165} ry={22} fill="#5A3510" stroke={K.linea} strokeWidth={7} />
      <ellipse rx={148} ry={14} cy={4} fill="#3A2008" />
      {children}
      <path d="M-165 0 Q-150 22 0 22 Q150 22 165 0 Q152 80 0 82 Q-152 80 -165 0 Z" fill="url(#psLatonV)" stroke={K.linea} strokeWidth={8} strokeLinejoin="round" />
      <path d="M-128 34 Q-70 62 10 60" stroke="#FFF2C8" strokeWidth={8} fill="none" opacity={0.6} strokeLinecap="round" />
    </g>
  </g>
);

const Balanza: React.FC<{a: number; izq?: React.ReactNode; der?: React.ReactNode}> = ({a, izq, der}) => {
  const {I, D} = platos(a);
  return (
    <g>
      {[I, D].map((p, i) => <ellipse key={i} cx={p.x} cy={1548} rx={Math.max(60, 150 - (TOPE - p.y) * 0.25)} ry={16} fill="#000" opacity={0.35} />)}
      {[225, 855].map((x) => (
        <g key={x}>
          <rect x={x - 30} y={TOPE + 6} width={60} height={1542 - TOPE - 6} fill="url(#psHierro)" stroke={K.linea} strokeWidth={7} />
          <rect x={x - 46} y={TOPE - 4} width={92} height={24} rx={8} fill="url(#psLaton)" stroke={K.linea} strokeWidth={6} />
        </g>
      ))}
      <rect x={512} y={720} width={56} height={740} fill="url(#psLaton)" stroke={K.linea} strokeWidth={8} />
      {[1080, 1220, 1360].map((y) => <rect key={y} x={496} y={y} width={88} height={24} rx={8} fill="url(#psLaton)" stroke={K.linea} strokeWidth={6} />)}
      <path d="M300 1542 L350 1462 L730 1462 L780 1542 Z" fill="url(#psHierro)" stroke={K.linea} strokeWidth={9} strokeLinejoin="round" />
      <rect x={400} y={1420} width={280} height={46} rx={10} fill="url(#psHierro)" stroke={K.linea} strokeWidth={8} />
      <path d="M362 1500 L718 1500" stroke="#FFB27A" strokeWidth={5} opacity={0.4} />
      <path d={ESFERA} fill={K.crema} stroke={K.linea} strokeWidth={7} />
      {Array.from({length: 9}, (_, k) => { const g = 72 + k * 4.5, p1 = pt(222, g), p2 = pt(252, g); return <line key={k} x1={p1.x} y1={p1.y} x2={p2.x} y2={p2.y} stroke={k === 4 ? AC : K.linea} strokeWidth={k === 4 ? 8 : 4} />; })}
      <g transform={`rotate(${-a} ${PIV.x} ${PIV.y})`}>
        <path d="M533 720 L540 956 L547 720 Z" fill={AC} stroke={K.linea} strokeWidth={4} strokeLinejoin="round" />
        <path d={`M${540 - BRAZO - 24} 690 Q540 640 ${540 + BRAZO + 24} 690 L${540 + BRAZO + 24} 712 Q540 746 ${540 - BRAZO - 24} 712 Z`} fill="url(#psLaton)" stroke={K.linea} strokeWidth={9} strokeLinejoin="round" />
        <path d={`M${540 - BRAZO} 684 Q540 648 ${540 + BRAZO} 684`} stroke="#FFF2C8" strokeWidth={6} fill="none" opacity={0.55} />
        <circle cx={540} cy={686} r={54} fill="none" stroke={K.linea} strokeWidth={15} />
        <circle cx={540} cy={686} r={54} fill="none" stroke="#E3AE57" strokeWidth={7} />
        {[-1, 1].map((s) => <circle key={s} cx={540 + s * BRAZO} cy={700} r={20} fill="url(#psLaton)" stroke={K.linea} strokeWidth={7} />)}
      </g>
      <path d="M506 744 L540 676 L574 744 Z" fill="url(#psHierro)" stroke={K.linea} strokeWidth={7} strokeLinejoin="round" />
      <circle cx={540} cy={700} r={20} fill={K.crema} stroke={K.linea} strokeWidth={7} />
      <Plato p={I}>{izq}</Plato>
      <Plato p={D}>{der}</Plato>
    </g>
  );
};

// Interrogante de tiza (origen en su centro)
const INT = 'M-46 -40 C-50 -100 50 -112 52 -52 C54 -10 4 -4 2 34 L2 46';
const Interrogante: React.FC<{x: number; y: number; s?: number; r?: number; o?: number}> = ({x, y, s = 1, r = 0, o = 1}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} opacity={o}>
    <path d={INT} stroke="#000" strokeOpacity={0.35} strokeWidth={32} fill="none" strokeLinecap="round" transform="translate(7 9)" />
    <circle cx={9} cy={95} r={18} fill="#000" opacity={0.35} />
    <path d={INT} stroke="#F4EEDD" strokeWidth={26} fill="none" strokeLinecap="round" />
    <path d={INT} stroke="#C9C1AE" strokeWidth={9} fill="none" strokeDasharray="3 13" strokeLinecap="round" />
    <circle cx={2} cy={86} r={17} fill="#F4EEDD" />
  </g>
);

// Calu, pequeño junto a la báscula, mirando hacia arriba (mismo sitio al principio y al final: bucle)
const CaluPeque: React.FC<{f: number; t: number; feliz?: number; susto?: number}> = ({f, t, feliz = 0, susto = 0}) => (
  <g transform="translate(740 1542) scale(0.42)">
    <CaluCuerpo
      frame={f}
      mira={feliz > 0.5 ? {x: -0.3, y: -0.3} : {x: -0.6, y: -1}}
      cejas={feliz > 0.5 ? 0.4 : 0.8}
      boca={feliz > 0.5 ? 'feliz' : 'o'}
      ojos={susto > 0.2 ? 'grandes' : 'abiertos'}
      cabeza={-8 + Math.sin(t * 2) * 3}
      manoI={feliz > 0.5 ? {x: -240, y: -900} : {x: -200, y: -590 + Math.sin(t * 3) * 12}}
      manoD={feliz > 0.5 ? {x: 240, y: -900} : {x: 170, y: -430}}
      salto={feliz * Math.abs(Math.sin(t * 9)) * 70 + susto * 50}
    />
  </g>
);

// Barra olímpica vista de tres cuartos (origen: centro de la base, apoyada en y = 0)
const Barra: React.FC = () => (
  <g>
    <rect x={-238} y={-103} width={476} height={18} rx={9} fill="#B8C0CA" stroke={K.linea} strokeWidth={6} />
    {[-1, 1].map((l) => (
      <g key={l}>
        <circle cx={l * 112} cy={-94} r={84} fill="#2A2D35" stroke={K.linea} strokeWidth={7} />
        <circle cx={l * 150} cy={-94} r={92} fill="url(#psDisco)" stroke={K.linea} strokeWidth={8} />
        <circle cx={l * 150} cy={-94} r={66} fill="none" stroke="#5A606C" strokeWidth={5} />
        <circle cx={l * 150} cy={-94} r={16} fill="#C9D0D8" stroke={K.linea} strokeWidth={5} />
        <path d={`M${l * 150 - 64} -140 A84 84 0 0 1 ${l * 150 + 30} -176`} stroke="#fff" strokeWidth={7} fill="none" opacity={0.25} strokeLinecap="round" />
        <rect x={l * 66 - 12} y={-118} width={24} height={48} rx={6} fill="#9AA3AE" stroke={K.linea} strokeWidth={5} />
      </g>
    ))}
    <Txt x={-150} y={-30} s={46} c={K.crema}>100</Txt>
    <Txt x={150} y={-30} s={46} c={K.crema}>kg</Txt>
  </g>
);

// Garrafón de agua (origen: centro de la base)
const CUERPO_G = 'M-62 0 Q-76 0 -76 -18 L-76 -148 Q-76 -182 -42 -194 L-24 -202 L-24 -222 L24 -222 L24 -202 L42 -194 Q76 -182 76 -148 L76 -18 Q76 0 62 0 Z';
const Garrafon: React.FC<{t: number; id: string; ola?: number}> = ({t, id, ola = 0.3}) => {
  const nivel = -168;
  const onda = `M-90 ${nivel} ` + Array.from({length: 10}, (_, i) => `L${-90 + i * 20} ${nivel + Math.sin(t * 9 + i * 0.9) * 14 * ola + (i - 4.5) * 5 * ola * Math.sin(t * 6)}`).join(' ') + ' L100 10 L-90 10 Z';
  return (
    <g>
      <clipPath id={`psG${id}`}><path d={CUERPO_G} /></clipPath>
      <path d={CUERPO_G} fill="#D8F1FF" opacity={0.55} />
      <g clipPath={`url(#psG${id})`}>
        <path d={onda} fill="url(#psAgua)" opacity={0.92} />
        {[0, 1, 2, 3].map((i) => <circle key={i} cx={-40 + i * 26} cy={-20 - ((t * (60 + i * 25) + i * 40) % 140)} r={5 + i} fill="none" stroke="#E8F8FF" strokeWidth={3} opacity={0.7} />)}
      </g>
      {[-60, -112].map((y) => <path key={y} d={`M-76 ${y} Q0 ${y + 12} 76 ${y}`} stroke="#5FB0E8" strokeWidth={6} fill="none" opacity={0.8} />)}
      <path d={CUERPO_G} fill="none" stroke={K.linea} strokeWidth={8} strokeLinejoin="round" />
      <path d="M-54 -150 Q-58 -60 -50 -24" stroke="#fff" strokeWidth={10} fill="none" opacity={0.55} strokeLinecap="round" />
      <rect x={-30} y={-246} width={60} height={28} rx={8} fill="#2F7FD8" stroke={K.linea} strokeWidth={6} />
      <rect x={-46} y={-98} width={92} height={50} rx={8} fill={K.crema} stroke={K.linea} strokeWidth={5} />
      <Txt x={0} y={-60} s={34} c="#1F6FC0">20 L</Txt>
    </g>
  );
};

// Hoja de calendario «ENERO» con la lista de dos renglones (origen: centro de la base; 340 × 420)
const Hoja: React.FC<{k1?: number; k2?: number; lista?: boolean}> = ({k1 = 0, k2 = 0, lista = true}) => (
  <g>
    <rect x={-160} y={-410} width={340} height={420} rx={14} fill="#000" opacity={0.25} />
    <rect x={-170} y={-420} width={340} height={420} rx={14} fill="url(#psPapel)" stroke={K.linea} strokeWidth={8} />
    <path d="M-170 -340 L-170 -406 Q-170 -420 -156 -420 L156 -420 Q170 -420 170 -406 L170 -340 Z" fill={AC} stroke={K.linea} strokeWidth={8} strokeLinejoin="round" />
    {[-100, 0, 100].map((x) => <g key={x}><circle cx={x} cy={-404} r={10} fill={K.linea} /><rect x={x - 5} y={-440} width={10} height={36} rx={5} fill="#9AA3AE" stroke={K.linea} strokeWidth={4} /></g>)}
    <Txt x={0} y={-356} s={56} c={K.crema} ls={5}>ENERO</Txt>
    {lista ? (
      <g>
        {[0, 1].map((i) => <rect key={i} x={-146} y={-302 + i * 90} width={38} height={38} rx={6} fill="#fff" stroke="#3A2E3A" strokeWidth={5} />)}
        <Txt x={-94} y={-268} s={44} c="#2A2230" a="start">Bajar kilos</Txt>
        <Txt x={-94} y={-178} s={44} c="#2A2230" a="start">Ganar músculo</Txt>
        <path d="M-98 -250 Q-20 -242 40 -250 T150 -248" pathLength={1} stroke={AC} strokeWidth={8} fill="none" strokeLinecap="round" strokeDasharray="1 1" strokeDashoffset={1 - k1} />
        <path d="M-98 -160 Q0 -152 60 -160 T156 -158" pathLength={1} stroke={AC} strokeWidth={8} fill="none" strokeLinecap="round" strokeDasharray="1 1" strokeDashoffset={1 - k2} />
      </g>
    ) : null}
    {Array.from({length: 21}, (_, i) => <rect key={i} x={-150 + (i % 7) * 44} y={-118 + Math.floor(i / 7) * 36} width={34} height={26} rx={4} fill="none" stroke="#CDBE9F" strokeWidth={3} />)}
  </g>
);

// Hoja pequeña de mes (origen en su centro)
const Pagina: React.FC<{x: number; y: number; r?: number; s?: number; letra?: string; o?: number}> = ({x, y, r = 0, s = 1, letra, o = 1}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} opacity={o}>
    <rect x={-50} y={-62} width={100} height={124} rx={8} fill="url(#psPapel)" stroke={K.linea} strokeWidth={6} />
    <path d="M-50 -34 L-50 -54 Q-50 -62 -42 -62 L42 -62 Q50 -62 50 -54 L50 -34 Z" fill={AC} stroke={K.linea} strokeWidth={6} strokeLinejoin="round" />
    {letra ? <Txt x={0} y={42} s={64} c="#2A2230">{letra}</Txt> : [0, 1, 2].map((i) => <line key={i} x1={-32} x2={32 - i * 10} y1={-12 + i * 22} y2={-12 + i * 22} stroke="#CDBE9F" strokeWidth={5} strokeLinecap="round" />)}
  </g>
);

// Mochila de hojas de calendario (coordenadas de Calu: se dibuja DETRÁS de su cuerpo). n = meses que lleva dentro
const Mochila: React.FC<{n: number; t: number}> = ({n, t}) => {
  const w = 300 + n * 20, h = 300 + n * 28, top = -385 - h;
  return (
    <g>
      {Array.from({length: Math.min(n, 12)}, (_, i) => (
        <g key={i} transform={`translate(${(rnd(i, 3) - 0.5) * (w - 140)} ${top + 34 - rnd(i, 5) * 40}) rotate(${(rnd(i, 7) - 0.5) * 44 + Math.sin(t * 3 + i) * 3})`}>
          <rect x={-46} y={-74} width={92} height={112} rx={6} fill="url(#psPapel)" stroke={K.linea} strokeWidth={5} />
          <rect x={-46} y={-74} width={92} height={26} rx={6} fill={AC} stroke={K.linea} strokeWidth={5} />
        </g>
      ))}
      <path d={`M${-w / 2} -380 Q${-w / 2 - 24} ${top + h * 0.5} ${-w / 2 + 34} ${top + 20} Q0 ${top - 34} ${w / 2 - 34} ${top + 20} Q${w / 2 + 24} ${top + h * 0.5} ${w / 2} -380 Q0 -350 ${-w / 2} -380 Z`} fill="#8A5634" stroke={K.linea} strokeWidth={10} strokeLinejoin="round" />
      <path d={`M${-w / 2 + 34} ${top + 70} Q0 ${top + 120} ${w / 2 - 34} ${top + 70}`} stroke="#5E361C" strokeWidth={9} fill="none" />
      <path d={`M${-w / 2 + 14} ${top + h * 0.55} Q${-w / 2 - 30} ${top + h * 0.75} ${-w / 2 + 10} -400`} stroke="#5E361C" strokeWidth={7} fill="none" strokeDasharray="14 10" />
      <path d={`M${w / 2 - 14} ${top + h * 0.55} Q${w / 2 + 30} ${top + h * 0.75} ${w / 2 - 10} -400`} stroke="#5E361C" strokeWidth={7} fill="none" strokeDasharray="14 10" />
      <path d={`M${-w / 2 + 40} ${top + 40} Q${-w / 2 + 60} ${top + 10} ${-w / 2 + 110} ${top + 4}`} stroke="#C98B5E" strokeWidth={9} fill="none" opacity={0.7} strokeLinecap="round" />
    </g>
  );
};
const Correas: React.FC<{salto?: number}> = ({salto = 0}) => (
  <g transform={`translate(0 ${-salto})`}>
    {[-1, 1].map((s) => (
      <g key={s}>
        <path d={`M${s * 66} -700 Q${s * 106} -560 ${s * 94} -430`} stroke={K.linea} strokeWidth={36} fill="none" strokeLinecap="round" />
        <path d={`M${s * 66} -700 Q${s * 106} -560 ${s * 94} -430`} stroke="#7A4A2C" strokeWidth={22} fill="none" strokeLinecap="round" />
        <rect x={s * 100 - 16} y={-560} width={32} height={26} rx={5} fill="#C9D0D8" stroke={K.linea} strokeWidth={5} />
      </g>
    ))}
  </g>
);

// ── El camino de las cuatro estaciones (x: primavera 0-800, verano 800-1600, otoño 1600-2400, invierno 2400-3200) ──
const colina = (base: number, amp: number, dx: number) => `M-800 2400 L-800 ${base} ` + Array.from({length: 52}, (_, i) => { const x = -800 + i * 100; return `L${x + dx} ${base + Math.sin(x / 260) * amp + Math.sin(x / 90) * amp * 0.3}`; }).join(' ') + ` L4400 ${base} L4400 2400 Z`;
const Arbol: React.FC<{x: number; tipo: number; t: number; s?: number}> = ({x, tipo, t, s = 1}) => {
  const copa = ['#F6A9C6', '#3E9E4F', '#E7772E'][tipo];
  const bolas: [number, number, number][] = [[-62, -250, 72], [52, -262, 76], [0, -318, 86], [-24, -214, 66], [44, -196, 60]];
  return (
    <g transform={`translate(${x} 1446) scale(${s}) rotate(${Math.sin(t * 1.6 + x) * 1.4})`}>
      <path d="M-18 0 Q-10 -90 -12 -180 L12 -180 Q10 -90 18 0 Z" fill="#5A3A26" stroke={K.linea} strokeWidth={7} strokeLinejoin="round" />
      {[[-64, -256], [58, -266], [0, -300]].map(([bx, by], i) => <line key={i} x1={0} y1={-170} x2={bx} y2={by} stroke="#5A3A26" strokeWidth={13} strokeLinecap="round" />)}
      {tipo < 3 ? bolas.map(([bx, by, r], i) => <circle key={i} cx={bx} cy={by} r={r} fill={copa} stroke={K.linea} strokeWidth={6} />) : null}
      {tipo < 3 ? <path d="M-80 -290 Q-50 -340 -10 -350" stroke="#fff" strokeWidth={9} fill="none" opacity={0.35} strokeLinecap="round" /> : null}
      {tipo === 0 ? Array.from({length: 12}, (_, i) => <circle key={i} cx={-90 + rnd(i, 2) * 180} cy={-180 - rnd(i, 3) * 190} r={7} fill="#fff" opacity={0.85} />) : null}
      {tipo === 3 ? [[-64, -256], [58, -266], [0, -300]].map(([bx, by], i) => <ellipse key={i} cx={bx * 0.8} cy={by + 8} rx={22} ry={9} fill="#fff" stroke="#B9C7D8" strokeWidth={3} />) : null}
    </g>
  );
};
const Estaciones: React.FC<{t: number; fx: number}> = ({t, fx}) => {
  const par = (k: number) => (fx - 1600) * k;
  return (
    <g>
      <rect x={-800} y={-600} width={4800} height={3200} fill="url(#psEstac)" />
      <g transform={`translate(${1250 + par(0.6)} 0)`}>
        <circle cx={0} cy={640} r={260} fill="url(#psSol)" />
        <circle cx={0} cy={640} r={100} fill="#FFE9A0" stroke="#FFB84A" strokeWidth={8} />
        {Array.from({length: 10}, (_, i) => { const g = (i / 10) * Math.PI * 2 + t * 0.5; return <line key={i} x1={Math.cos(g) * 128} y1={640 + Math.sin(g) * 128} x2={Math.cos(g) * 170} y2={640 + Math.sin(g) * 170} stroke="#FFB84A" strokeWidth={9} strokeLinecap="round" />; })}
      </g>
      {[[300, 560], [1900, 520], [2900, 600]].map(([x, y], i) => (
        <g key={i} transform={`translate(${x + par(0.5) + Math.sin(t * 0.6 + i) * 20} ${y})`} opacity={0.85}>
          <ellipse rx={130} ry={44} fill="#fff" /><ellipse cx={-60} cy={-24} rx={70} ry={46} fill="#fff" /><ellipse cx={50} cy={-34} rx={80} ry={56} fill="#fff" />
        </g>
      ))}
      <path d={colina(1150, 80, par(0.4))} fill="url(#psColina)" opacity={0.55} />
      <path d={colina(1300, 50, par(0.2))} fill="url(#psColina)" />
      {[[140, 0], [600, 0], [1000, 1], [1430, 1], [1820, 2], [2240, 2], [2660, 3], [3090, 3]].map(([x, tp], i) => <Arbol key={i} x={x} tipo={tp} t={t} s={1.05 + (i % 2) * 0.15} />)}
      <rect x={-800} y={1440} width={4800} height={1200} fill="url(#psSueloE)" />
      <rect x={-800} y={1462} width={4800} height={64} fill="#9A7650" opacity={0.75} />
      <line x1={-800} x2={4000} y1={1462} y2={1462} stroke={K.linea} strokeOpacity={0.25} strokeWidth={4} />
      {Array.from({length: 16}, (_, i) => { const x = rnd(i) * 820 - 20, y = i % 2 ? 1450 : 1560 + rnd(i, 2) * 60; return (
        <g key={i} transform={`translate(${x} ${y}) rotate(${Math.sin(t * 3 + i) * 10})`}>
          {[0, 1, 2, 3, 4].map((j) => <circle key={j} cx={Math.cos(j * 1.26) * 12} cy={Math.sin(j * 1.26) * 12} r={9} fill={i % 3 ? '#FF8FB1' : '#FFF6A8'} stroke={K.linea} strokeWidth={3} />)}
          <circle r={7} fill="#F7B733" />
        </g>
      ); })}
      {Array.from({length: 16}, (_, i) => { const y = ((rnd(i, 2) * 1100 + t * 240) % 1100) + 420; return <ellipse key={i} cx={1620 + rnd(i) * 860 + Math.sin(t * 2 + i) * 40} cy={y} rx={16} ry={8} transform={`rotate(${t * 140 + i * 40} ${1620 + rnd(i) * 860 + Math.sin(t * 2 + i) * 40} ${y})`} fill={i % 2 ? '#E7772E' : '#C0392B'} stroke={K.linea} strokeWidth={3} />; })}
      {Array.from({length: 46}, (_, i) => { const y = ((rnd(i, 3) * 1300 + t * 170) % 1300) + 260; return <circle key={i} cx={2380 + rnd(i) * 1250 + Math.sin(t + i) * 22} cy={y} r={4 + rnd(i, 5) * 6} fill="#fff" opacity={0.9} />; })}
      {Array.from({length: 7}, (_, i) => <ellipse key={i} cx={2460 + i * 160} cy={1458} rx={90} ry={18} fill="#fff" />)}
    </g>
  );
};

// ── La cuesta con la puerta entreabierta al amanecer ─────────────────────────────────────────
const Cuesta: React.FC<{t: number; luz: number; abre: number}> = ({t, luz, abre}) => {
  const ww = 160 * (1 - 0.25 - abre * 0.45);
  return (
    <g>
      <rect x={-800} y={-800} width={2680} height={3600} fill="url(#psAmanecer)" />
      {Array.from({length: 18}, (_, i) => <circle key={i} cx={rnd(i) * 1300 - 100} cy={rnd(i, 2) * 500} r={3 + rnd(i, 3) * 3} fill="#fff" opacity={(0.3 + 0.3 * Math.sin(t * 3 + i)) * (1 - luz * 0.6)} />)}
      <circle cx={900} cy={700} r={520} fill="url(#psPuerta)" opacity={0.35 + 0.65 * luz} />
      <path d="M-800 1250 Q-300 1060 100 1180 Q420 1080 700 1150 Q1100 1000 1880 1160 L1880 2400 L-800 2400 Z" fill="#6B3B6B" opacity={0.65} />
      <polygon points={`820,830 980,830 ${600 + luz * 60},1500 ${120 - luz * 60},1500`} fill="#FFE0A0" opacity={0.2 * luz} />
      <path d="M-800 1500 L420 1500 L820 830 L1880 830 L1880 2400 L-800 2400 Z" fill="#2A1B32" />
      <path d="M-800 1500 L420 1500 L820 830 L1880 830" stroke="#FFB27A" strokeWidth={8} fill="none" opacity={0.55} strokeLinejoin="round" />
      {Array.from({length: 8}, (_, i) => { const x = 450 + i * 46, y = 1500 - (x - 420) * 1.675; return <line key={i} x1={x - 10} y1={y + 14} x2={x + 40} y2={y + 14} stroke="#4A3352" strokeWidth={8} strokeLinecap="round" />; })}
      <rect x={-800} y={1500} width={2680} height={10} fill="#000" opacity={0.25} />
      <g>
        <rect x={810} y={548} width={180} height={292} rx={6} fill={K.linea} />
        <rect x={822} y={560} width={156} height={270} fill="#FFE6A8" />
        <rect x={822} y={560} width={156} height={270} fill="#fff" opacity={0.35 * luz + 0.1 * Math.sin(t * 5)} />
        {Array.from({length: 7}, (_, i) => { const g = -2.4 + i * 0.55 + Math.sin(t * 0.8) * 0.05; return <line key={i} x1={900} y1={700} x2={900 + Math.cos(g) * 380} y2={700 + Math.sin(g) * 380} stroke="#FFE6A8" strokeWidth={14} opacity={0.18 * luz} strokeLinecap="round" />; })}
        <polygon points={`978,560 ${978 - ww},578 ${978 - ww},812 978,830`} fill="#5A3420" stroke={K.linea} strokeWidth={7} strokeLinejoin="round" />
        <circle cx={978 - ww + 16} cy={700} r={7} fill="#E3AE57" />
      </g>
    </g>
  );
};

// ── Iconos de comidas para la pantalla del plan ──────────────────────────────────────────────
const IcoAvena: React.FC = () => (
  <g>
    <path d="M-52 -6 Q-50 46 0 48 Q50 46 52 -6 Z" fill="#F2E3C6" stroke={K.linea} strokeWidth={5} />
    <ellipse cy={-6} rx={52} ry={15} fill="#E8C98E" stroke={K.linea} strokeWidth={5} />
    <circle cx={-20} cy={-12} r={9} fill="#5B3A8C" stroke={K.linea} strokeWidth={3} /><circle cx={6} cy={-14} r={9} fill={AC} stroke={K.linea} strokeWidth={3} /><circle cx={26} cy={-8} r={8} fill="#5B3A8C" stroke={K.linea} strokeWidth={3} />
  </g>
);
const IcoLentejas: React.FC = () => (
  <g>
    <ellipse rx={56} ry={40} fill="#fff" stroke={K.linea} strokeWidth={5} />
    <ellipse rx={40} ry={27} fill="#8A5A2B" />
    {Array.from({length: 9}, (_, i) => <circle key={i} cx={-26 + (i % 5) * 13} cy={-10 + Math.floor(i / 5) * 16} r={5} fill="#B07A3E" />)}
    <path d="M10 -4 l14 -10 l6 14 Z" fill="#E86A3A" /><circle cx={-18} cy={8} r={6} fill="#4FA04A" />
  </g>
);
const IcoPescado: React.FC = () => (
  <g>
    <ellipse rx={56} ry={40} fill="#fff" stroke={K.linea} strokeWidth={5} />
    <path d="M-34 0 Q-8 -24 22 0 Q-8 24 -34 0 Z M22 0 L40 -14 L40 14 Z" fill="#F29A6B" stroke={K.linea} strokeWidth={4} strokeLinejoin="round" />
    <circle cx={-20} cy={-4} r={3} fill={K.linea} />
    <path d="M-40 22 q8 -12 16 0 M24 22 q8 -12 16 0" stroke="#4FA04A" strokeWidth={6} fill="none" strokeLinecap="round" />
  </g>
);
// Mini báscula (avatar del comentario)
const MiniBalanza: React.FC = () => (
  <g>
    <path d="M0 -40 L0 40 M-30 46 L30 46" stroke={K.linea} strokeWidth={8} strokeLinecap="round" />
    <path d="M-52 -34 L52 -34" stroke="#C98A34" strokeWidth={10} strokeLinecap="round" />
    <path d="M-52 -34 L-66 8 M-52 -34 L-38 8 M52 -34 L38 8 M52 -34 L66 8" stroke={K.linea} strokeWidth={3} />
    <path d="M-72 8 Q-52 28 -32 8 Z M32 8 Q52 28 72 8 Z" fill="#E3AE57" stroke={K.linea} strokeWidth={4} />
    <rect x={-66} y={-10} width={28} height={18} rx={3} fill={K.crema} stroke={K.linea} strokeWidth={3} /><rect x={-66} y={-10} width={28} height={6} fill={AC} />
  </g>
);

// ═════════════════════════════════════════════ ESCENAS ═════════════════════════════════════════════

// e0 · Fotograma 0: la báscula ya se balancea, el interrogante de tiza oscila sobre el fiel y Calu la mira desde abajo
const EscPregunta: React.FC<E> = ({t, d, c, f}) => {
  const tPesa = c('pesa'), tMas = c('más');
  const vaiven = Math.sin(t * 3.4 + 0.6);
  const a = 9 * vaiven * (1 - 0.25 * prog(t, 0, d));
  const sube = ease(prog(t, 0, d));
  const pulso = Math.max(golpe(t, tPesa, 0.35), golpe(t, tMas, 0.35));
  return (
    <>
      <PesaDefs />
      <Cam z={lerp(1.0, 1.12, sube)} fx={540 - 30 * sube} fy={lerp(1010, 880, sube)} rot={vaiven * 0.6}>
        <Almacen t={t} />
        <Balanza a={a} />
        <Interrogante x={540 + vaiven * 26} y={560} r={vaiven * 14} s={1 + pulso * 0.16} />
        <CaluPeque f={f} t={t} />
        {[0, 1, 2].map((i) => { const q = ((t * 1.4 + i / 3) % 1); return <path key={i} d="M0 0 q10 -14 20 0" transform={`translate(${540 + (i - 1) * 60 + vaiven * 20} ${640 - q * 70})`} stroke={K.crema} strokeWidth={5} fill="none" opacity={(1 - q) * 0.6} strokeLinecap="round" />; })}
      </Cam>
      <Vineta />
    </>
  );
};

// e1 · La barra de 100 kg cae sobre el plato izquierdo: golpe seco, polvo de magnesio, el plato baja de un tirón
const EscBarra: React.FC<E> = ({t, d, c, f}) => {
  const tBarra = c('barra'), tCien = c('cien'), tImp = c('kilos');
  const dt = Math.max(0, t - tImp);
  const a = t < tImp ? 2.5 * Math.sin(t * 3.4 + 2) : 17 - 17 * Math.exp(-5 * dt) * Math.cos(12 * dt);
  const yb = t < tImp ? (t < tCien - 0.05 ? lerp(-700, -270, easeOut(prog(t, 0, tCien - 0.05))) + Math.sin(t * 5) * 10 : lerp(-270, 0, easeIn(prog(t, tCien - 0.05, tImp)))) : 0;
  const g = golpe(t, tImp, 0.45);
  const {I} = platos(a);
  const llega = easeOut(prog(t, 0, 0.45));
  const fx = lerp(540, 330, llega) + Math.sin(t * 90) * 16 * g;
  const fy = lerp(lerp(900, 960, llega), 1060, ease(prog(t, tImp, tImp + 0.3))) + Math.cos(t * 75) * 14 * g;
  const sombra = prog(t, tBarra, tImp);
  return (
    <>
      <PesaDefs />
      <Cam z={lerp(1.18, 1.36, prog(t, 0, d))} fx={fx} fy={fy}>
        <Almacen t={t} />
        <Balanza a={a} izq={<g>{t < tImp ? <ellipse cx={0} cy={2} rx={60 + 160 * sombra} ry={12} fill="#000" opacity={0.15 + 0.35 * sombra} /> : null}<g transform={`translate(0 ${yb}) rotate(${t < tImp ? Math.sin(t * 6) * 5 : 0})`}><Barra /></g></g>} />
        <CaluPeque f={f} t={t} susto={g} />
        {Array.from({length: 18}, (_, i) => {
          const q = prog(t, tImp, tImp + 0.75);
          if (q <= 0 || q >= 1) return null;
          return <circle key={i} cx={I.x + (rnd(i) - 0.5) * 420 * (0.35 + q)} cy={I.y - 20 - rnd(i, 2) * 220 * q - 30 * q} r={18 + q * 55 * rnd(i, 3) + 10} fill="#F7F4EE" opacity={(1 - q) * 0.7} />;
        })}
        {g > 0 ? Array.from({length: 9}, (_, i) => { const an = Math.PI + (i / 8) * Math.PI, r0 = 210 + (1 - g) * 60, r1 = r0 + 70 * g; return <line key={i} x1={I.x + Math.cos(an) * r0} y1={I.y - 90 + Math.sin(an) * r0 * 0.7} x2={I.x + Math.cos(an) * r1} y2={I.y - 90 + Math.sin(an) * r1 * 0.7} stroke={K.crema} strokeWidth={9} strokeLinecap="round" opacity={g} />; }) : null}
      </Cam>
      <Vineta />
    </>
  );
};

// e2 · Dos garrafones ruedan y suben al plato derecho; el agua se agita y el fiel duda
const EscGarrafones: React.FC<E> = ({t, d, c, f}) => {
  const tGa = c('garrafones'), tAg = c('agua');
  const at = [0.64, 0.8];
  const a = 17 - 6 * ease(prog(t, at[0], at[0] + 0.12)) - 5 * ease(prog(t, at[1], at[1] + 0.12)) + muelle(t, at[0], -4, 14, 3) + muelle(t, at[1], -4, 14, 3) + Math.sin((t - tAg) * 8) * 3 * prog(t, tAg - 0.1, tAg + 0.2);
  const {D} = platos(a);
  const slot = [-64, 64];
  const g = Math.max(golpe(t, at[0], 0.3), golpe(t, at[1], 0.3));
  const aleja = ease(prog(t, 0.7, d));
  const jarraVuela = (i: number) => {
    const r0 = i * 0.16, r1 = r0 + 0.42, h1 = at[i];
    if (t >= h1) return null;
    const rq = prog(t, r0, r1), q = prog(t, r1, h1);
    const suelo: P = {x: lerp(1400, 1080 - i * 60, easeOut(rq)), y: 1542 - 80};
    const dest: P = {x: D.x + slot[i], y: D.y - 110};
    const p = q > 0 ? {x: lerp(suelo.x, dest.x, q), y: lerp(suelo.y, dest.y, q) - Math.sin(q * Math.PI) * 220} : suelo;
    const rot = q > 0 ? lerp(-90, 0, easeOut(q)) : -90 + (1 - easeOut(rq)) * 540;
    return <g key={i} transform={`translate(${p.x} ${p.y}) rotate(${rot}) translate(0 110)`}><Garrafon t={t} id={`e2r${i}`} ola={1} /></g>;
  };
  return (
    <>
      <PesaDefs />
      <Cam z={lerp(1.32, 1.08, aleja)} fx={lerp(800, 560, aleja) + Math.sin(t * 90) * 10 * g} fy={lerp(1060, 990, aleja) + Math.cos(t * 70) * 8 * g}>
        <Almacen t={t} />
        <Balanza a={a} izq={<Barra />} der={<g>{[0, 1].map((i) => (t >= at[i] ? <g key={i} transform={`translate(${slot[i]} 2) scale(${1 + golpe(t, at[i], 0.25) * 0.06} ${1 - golpe(t, at[i], 0.25) * 0.06})`}><Garrafon t={t} id={`e2p${i}`} ola={0.25 + golpe(t, at[i], 0.7) * 1.3} /></g> : null))}</g>} />
        {[0, 1].map((i) => jarraVuela(i))}
        <CaluPeque f={f} t={t} susto={golpe(t, tGa, 0.4) * 0.5} />
        {Array.from({length: 6}, (_, i) => { const q = prog(t, at[i % 2], at[i % 2] + 0.5); return q > 0 && q < 1 ? <circle key={i} cx={D.x + slot[i % 2] + (i - 2.5) * 14} cy={D.y - 240 - Math.sin(q * Math.PI) * 70 - i * 6} r={9} fill="#9FE0FF" stroke={K.linea} strokeWidth={3} opacity={1 - q} /> : null; })}
      </Cam>
      <Fuente x={345} y={1505} texto="20 litros de agua = 20 kilos" k={prog(t, tAg - 0.15, tAg + 0.1)} />
      <Vineta />
    </>
  );
};

// e3 · La barra salta con los garrafones; baja planeando la hoja «ENERO» con su lista; se posa ligera… y hunde el plato
const EscEnero: React.FC<E> = ({t, d, c, f}) => {
  const tQ = c('querías'), tBa = c('bajar'), tKi = c('kilos'), tGa = c('ganar'), tMu = c('músculo'), tLl = c('llegar'), tEn = c('enero'), tIg = c('igual');
  const tCae = tIg - 0.26, tImp = tIg - 0.02;
  const sb = ease(prog(t, 0.05, 0.55));
  const posa = ease(prog(t, tLl, tEn));
  const a = lerp(6, -18, ease(prog(t, 0.35, 0.7))) + muelle(t, 0.55, -5, 12, 3) + 2 * posa + 40 * easeIn(prog(t, tCae, tImp)) + muelle(t, tImp, -4, 22, 5);
  const {I, D} = platos(a);
  const g = golpe(t, tImp, 0.55);
  const salta = golpe(t, tImp, 0.35);
  const fl = t - tQ;
  const sx = 540 + Math.sin(fl * 2.4) * 110 * (1 - prog(t, tLl - 0.4, tLl));
  const sy = lerp(150, 720, ease(prog(t, tQ - 0.1, tLl)));
  const srot = Math.sin(fl * 2.4 + 1.2) * 12;
  const k1 = prog(t, tBa, tKi + 0.25), k2 = prog(t, tGa, tMu + 0.3);
  const zin = ease(prog(t, tQ, tQ + 0.55)) * (1 - ease(prog(t, tMu + 0.15, tLl + 0.25)));
  const zp = ease(prog(t, tImp + 0.15, d));
  const z = lerp(1.0, 1.55, zin) * lerp(1, 1.12, zp);
  const fx = lerp(lerp(540, sx, zin), 400, zp) + Math.sin(t * 80) * 18 * g;
  const fy = lerp(lerp(960, sy, zin), 1060, zp) + Math.cos(t * 70) * 14 * g;
  const pb = lerpP(platos(lerp(6, -18, 0)).I, {x: D.x, y: D.y - 240}, sb);
  const hojaBase = lerpP({x: sx, y: sy + 210}, I, posa);
  return (
    <>
      <PesaDefs />
      <Cam z={z} fx={fx} fy={fy}>
        <Almacen t={t} luz={1 - 0.4 * prog(t, tCae, tImp)} />
        <Balanza
          a={a}
          izq={t < 0.05 ? <Barra /> : t >= tEn ? <g transform="rotate(-4) scale(0.62)"><Hoja k1={1} k2={1} /></g> : null}
          der={<g transform={`translate(0 ${-salta * 40})`}>{[-64, 64].map((x, i) => <g key={i} transform={`translate(${x} 2)`}><Garrafon t={t} id={`e3p${i}`} ola={0.3 + salta * 1.4} /></g>)}{t >= 0.55 ? <g transform={`translate(0 -240) rotate(${salta * -6})`}><Barra /></g> : null}</g>}
        />
        {t >= 0.05 && t < 0.55 ? <g transform={`translate(${pb.x} ${pb.y - Math.sin(sb * Math.PI) * 340}) rotate(${sb * 360} 0 -94)`}><Barra /></g> : null}
        <CaluPeque f={f} t={t} susto={g} />
        {t > tQ - 0.15 && t < tEn ? (
          <g transform={`translate(${hojaBase.x} ${hojaBase.y}) rotate(${lerp(srot, -4, posa)}) scale(${lerp(1, 0.62, posa)})`}>
            <Hoja k1={k1} k2={k2} />
          </g>
        ) : null}
        {t > tImp ? Array.from({length: 16}, (_, i) => {
          const q = prog(t, tImp, tImp + 0.9);
          if (q >= 1) return null;
          const side = i % 2 ? 1 : -1;
          return <circle key={i} cx={225 + side * (40 + q * 240 * rnd(i))} cy={1530 - rnd(i, 2) * 160 * q} r={16 + q * 48 * rnd(i, 3) + 8} fill="#C9B9A8" opacity={(1 - q) * 0.6} />;
        }) : null}
        {t > tImp ? <path d="M225 1544 l-60 26 l-40 -8 l-70 34 M225 1544 l50 30 l60 -6 l50 40 M225 1544 l-10 50" stroke="#0A0610" strokeWidth={7} fill="none" strokeLinecap="round" opacity={prog(t, tImp, tImp + 0.1)} /> : null}
        {g > 0 ? Array.from({length: 10}, (_, i) => { const an = Math.PI * 1.05 + (i / 9) * Math.PI * 0.9, r0 = 190 + (1 - g) * 90, r1 = r0 + 90 * g; return <line key={i} x1={I.x + Math.cos(an) * r0} y1={I.y - 60 + Math.sin(an) * r0 * 0.75} x2={I.x + Math.cos(an) * r1} y2={I.y - 60 + Math.sin(an) * r1 * 0.75} stroke={AC} strokeWidth={10} strokeLinecap="round" opacity={g} />; }) : null}
      </Cam>
      {g > 0.6 ? <rect width={1080} height={1920} fill="#FFE6C4" opacity={(g - 0.6) * 0.6} /> : null}
      <Vineta />
    </>
  );
};

// e4 · La hoja se vuelve una mochila de meses: Calu la carga por las cuatro estaciones y cada mes cae otra hoja dentro
const EscAnio: React.FC<E> = ({t, d, c, f}) => {
  const tPeso = c('peso'), tCar = c('cargas'), tAno = c('año');
  const cx = lerp(150, 2980, prog(t, 0, d) * 0.8 + ease(prog(t, 0, d)) * 0.2);
  const cansa = ease(prog(t, tCar - 0.1, tCar + 0.4));
  const fx = cx + 110;
  const llega0 = 0.35;
  const caidas = Array.from({length: 11}, (_, i) => 0.6 + i * 0.26);
  const n = (t >= llega0 ? 1 : 0) + caidas.filter((x) => t >= x).length;
  const bote = Math.max(golpe(t, llega0, 0.25), ...caidas.map((x) => golpe(t, x, 0.2)));
  const paso = t * (9 - cansa * 3);
  const bob = Math.abs(Math.sin(paso)) * (18 - cansa * 10);
  const swing = Math.sin(paso) * (1 - cansa);
  const nieve = prog(t, tAno - 0.3, d);
  return (
    <>
      <PesaDefs />
      <Cam z={lerp(1.1, 1.0, easeOut(prog(t, 0, 0.5))) * (1 + golpe(t, tPeso, 0.4) * 0.02)} fx={fx} fy={1000 + bote * 8}>
        <Estaciones t={t} fx={fx} />
        <g transform={`translate(${cx} 1500) rotate(${Math.sin(paso) * 2.5 + cansa * 4}) scale(0.62)`}>
          <g transform={`translate(0 ${-bob + bote * 16})`}><Mochila n={n} t={t} /></g>
          <CaluCuerpo
            frame={f}
            salto={bob}
            mira={{x: 1, y: cansa * 0.6}}
            cabeza={cansa * 8}
            boca={cansa > 0.5 ? 'seria' : 'sonrisa'}
            cejas={-0.7 * cansa}
            manoI={cansa > 0.5 ? {x: -88, y: -640} : {x: -160 + swing * 55, y: -420}}
            manoD={cansa > 0.5 ? {x: 88, y: -640} : {x: 160 - swing * 55, y: -420}}
          />
          <Correas salto={bob} />
          {cansa > 0.3 ? [0, 1].map((i) => { const q = ((t * 1.6 + i * 0.5) % 1); return <path key={i} d="M0 -14 C10 0 12 8 0 14 C-12 8 -10 0 0 -14 Z" transform={`translate(${150 + i * 26} ${-900 + q * 120}) scale(${1.4 * (1 - q * 0.4)})`} fill="#BFE6FF" stroke={K.linea} strokeWidth={4} opacity={(1 - q) * cansa} />; }) : null}
          {t < llega0 ? (() => { const q = easeIn(prog(t, 0, llega0)); return <g transform={`translate(${lerp(-760, 0, q)} ${lerp(-1500, -620, q)}) rotate(${lerp(-30, 0, q)}) scale(${lerp(1.3, 0.45, q)})`}><Hoja k1={1} k2={1} /></g>; })() : null}
          {caidas.map((tl, i) => {
            const q = prog(t, tl - 0.32, tl);
            if (q <= 0 || q >= 1) return null;
            const ini: P = {x: 420 + rnd(i) * 420, y: -1650}, fin: P = {x: (rnd(i, 2) - 0.5) * 140, y: -385 - (300 + (i + 2) * 28)};
            const p = lerpP(ini, fin, easeIn(q));
            return <Pagina key={i} x={p.x + Math.sin(q * 6 + i) * 40 * (1 - q)} y={p.y} r={(1 - q) * (i % 2 ? 220 : -220)} s={1.1} />;
          })}
        </g>
        {nieve > 0 ? <rect x={fx - 2400} y={-600} width={4800} height={3200} fill="#fff" opacity={nieve * 0.12} /> : null}
      </Cam>
      <Vineta />
    </>
  );
};

// e5 · Ante la cuesta: la mochila tira de Calu hacia atrás; arriba, la puerta con luz; suelta las correas y las hojas vuelan
const EscCuesta: React.FC<E> = ({t, d, c, f}) => {
  const tPes = c('pesado'), tLle = c('llegar'), tDes = c('destinado'), tHac = c('hacer');
  const entra = easeOut(prog(t, 0, 0.45));
  const tira = ease(prog(t, tPes - 0.1, tPes + 0.35)) * (1 - ease(prog(t, tHac - 0.05, tHac + 0.15)));
  const mira = ease(prog(t, tLle - 0.1, tLle + 0.3));
  const luz = 0.35 + 0.65 * ease(prog(t, tLle, tDes + 0.3));
  const abre = ease(prog(t, tDes - 0.1, tDes + 0.5));
  const suelta = t >= tHac;
  const caeQ = easeIn(prog(t, tHac, tHac + 0.25));
  const tb = tHac + 0.25;
  const choque = golpe(t, tb, 0.4);
  const cx = lerp(140, 300, entra) - 26 * tira;
  const sube = ease(prog(t, tLle - 0.1, tDes + 0.2));
  const z = lerp(1.22, 1.0, sube) * (1 + 0.06 * ease(prog(t, tHac, d)));
  const fx = lerp(380, 580, sube) - 70 * ease(prog(t, tHac, d)) + Math.sin(t * 80) * 12 * choque;
  const fy = lerp(1200, 1000, sube) + 40 * ease(prog(t, tHac, d)) + Math.cos(t * 70) * 10 * choque;
  const libre = ease(prog(t, tHac, tHac + 0.2));
  return (
    <>
      <PesaDefs />
      <Cam z={z} fx={fx} fy={fy}>
        <Cuesta t={t} luz={luz} abre={abre} />
        {suelta ? <g transform={`translate(${cx - 30 * caeQ} ${1500 + 90 * caeQ}) rotate(${-38 * caeQ}) scale(0.62)`}><Mochila n={12} t={t} /></g> : null}
        <g transform={`translate(${cx} 1500) rotate(${-9 * tira + Math.sin(t * 16) * 1.5 * tira}) scale(0.62)`}>
          {!suelta ? <g transform={`rotate(${-12 * tira} 0 -700)`}><Mochila n={12} t={t} /></g> : null}
          <CaluCuerpo
            frame={f}
            mira={{x: lerp(0.8, 0.8, mira), y: lerp(0, -0.9, mira)}}
            cabeza={-6 * mira + 4 * tira}
            boca={t > tHac + 0.3 ? 'feliz' : tira > 0.3 ? 'o' : 'seria'}
            ojos={t > tDes && t < tHac ? 'grandes' : 'abiertos'}
            cejas={tira > 0.3 ? -0.6 : 0.3 + 0.4 * libre}
            manoI={lerpP({x: -88, y: -640}, {x: -250, y: -800}, libre)}
            manoD={lerpP({x: 88, y: -640}, {x: 250, y: -800}, libre)}
            salto={golpe(t, tHac + 0.1, 0.5) * 40}
          />
          {!suelta ? <Correas /> : null}
        </g>
        {t > tb ? Array.from({length: 18}, (_, i) => {
          const q = (t - tb) / 1.1;
          const x = cx - 150 + (rnd(i) - 0.35) * 700 * q + Math.sin(t * 4 + i) * 30;
          const y = 1360 - (700 + rnd(i, 2) * 700) * q + 300 * q * q;
          return <Pagina key={i} x={x} y={y} r={t * (200 + rnd(i, 3) * 300) * (i % 2 ? 1 : -1)} s={0.75} />;
        }) : null}
        {choque > 0 ? <ellipse cx={cx - 120} cy={1510} rx={120 + (1 - choque) * 160} ry={20 + (1 - choque) * 20} fill="none" stroke="#FFB27A" strokeWidth={8} opacity={choque} /> : null}
      </Cam>
      <Vineta />
    </>
  );
};

// e6 · Las hojas se ordenan en siete columnas (L-D) y entran en el móvil: el plan de la semana se llena; Calu sube ligero
const DIAS = ['L', 'M', 'X', 'J', 'V', 'S', 'D'];
const EscPlan: React.FC<E> = ({t, d, c, f}) => {
  const tCom = c('comes'), tCal = c('Caluru'), tArma = c('arma'), tComi = c('comidas'), tSem = c('semana');
  const entraMovil = easeOut(prog(t, tCal - 0.35, tCal + 0.15));
  const calX = lerp(300, 560, ease(prog(t, 0, d)));
  const calY = calX <= 420 ? 1500 : 1500 - (calX - 420) * 1.675;
  const paso = Math.abs(Math.sin(t * 10));
  const brilla = golpe(t, tSem, 0.5);
  return (
    <>
      <PesaDefs />
      <Cam z={lerp(1.05, 1.0, easeOut(prog(t, 0, 0.6)))} fx={540} fy={960}>
        <g transform="translate(-40 420) scale(0.62)">
          <Cuesta t={t} luz={1} abre={1} />
          <g transform={`translate(${calX} ${calY}) rotate(${calX > 420 ? 10 : 3}) scale(0.62)`}>
            <CaluCuerpo frame={f} salto={paso * 34} mira={{x: 1, y: -0.5}} boca="feliz" cejas={0.4} manoI={{x: -170 + Math.sin(t * 10) * 60, y: -470}} manoD={{x: 170 - Math.sin(t * 10) * 60, y: -470}} />
          </g>
        </g>
      </Cam>
      {t > tCom - 0.1 && t < tCal ? <path d="M95 566 L985 566" stroke={AC} strokeWidth={8} strokeLinecap="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - easeOut(prog(t, tCom - 0.1, tCom + 0.3))} opacity={1 - prog(t, tCal - 0.3, tCal)} /> : null}
      {entraMovil > 0 ? (
        <Movil id="psMv" x={650} y={1010} s={0.72} r={-3 + Math.sin(t * 1.5) * 1.2} entra={entraMovil} seccion="Semana" latido={golpe(t, tCal + 0.1, 0.4)} brillo={Math.max(golpe(t, tCal + 0.1, 0.5), brilla)}>
          <PantallaPlan
            t={t}
            tDias={tArma}
            tFilas={tComi}
            recorre
            filas={[
              {titulo: 'Desayuno', sub: 'Avena con fruta', icono: <IcoAvena />},
              {titulo: 'Comida', sub: 'Lentejas con verduras', icono: <IcoLentejas />},
              {titulo: 'Cena', sub: 'Pescado y ensalada', icono: <IcoPescado />},
            ]}
          />
        </Movil>
      ) : null}
      {Array.from({length: 21}, (_, j) => {
        const i = j % 7, r = Math.floor(j / 7);
        const ta = 0.05 + j * 0.035, qa = easeOut(prog(t, ta, ta + 0.4));
        if (qa <= 0) return null;
        const ini: P = {x: 140 + rnd(j) * 260, y: 1450 + rnd(j, 2) * 200}, sitio: P = {x: 150 + i * 130, y: 640 + r * 150 + Math.sin(t * 3 + j) * 6};
        const tf = tCal - 0.25 + i * 0.06 + r * 0.02, qf = easeIn(prog(t, tf, tf + 0.35));
        if (qf >= 1) return null;
        const p = lerpP(lerpP(ini, sitio, qa), {x: 650, y: 1000}, qf);
        return <Pagina key={j} x={p.x} y={p.y} r={(1 - qa) * (j % 2 ? 260 : -260) + Math.sin(t * 2 + j) * 3} s={lerp(lerp(0.4, 0.9, qa), 0.25, qf)} letra={r === 0 ? DIAS[i] : undefined} o={1 - qf * 0.6} />;
      })}
      {brilla > 0 ? Array.from({length: 8}, (_, i) => { const an = (i / 8) * Math.PI * 2; return <line key={i} x1={650 + Math.cos(an) * (430 + (1 - brilla) * 60)} y1={1010 + Math.sin(an) * (520 + (1 - brilla) * 60)} x2={650 + Math.cos(an) * (470 + (1 - brilla) * 90)} y2={1010 + Math.sin(an) * (560 + (1 - brilla) * 90)} stroke={AC} strokeWidth={10} strokeLinecap="round" opacity={brilla} />; }) : null}
      <Vineta />
    </>
  );
};

// e7 · CTA: «APP» grande en un comentario sobre la báscula, cuyo plato ahora sube (la hoja sale volando); llega Caluru;
// el último medio segundo vuelve el encuadre del fotograma 0 (bucle)
const EscCTA: React.FC<E> = ({t, d, c, f}) => {
  const tCom = c('comenta'), tEnv = c('envío');
  const dt = Math.max(0, t - 0.2);
  const a = t < 0.2 ? 24 : 24 * Math.exp(-0.55 * dt) * Math.cos(3.4 * dt);
  const vuela = prog(t, 0.08, 0.75);
  const I0 = platos(24).I;
  const hp = lerpP(I0, {x: -320, y: 120}, easeIn(vuela));
  const bucle = ease(prog(t, d - 0.5, d - 0.1));
  const o = 1 - prog(t, d - 0.5, d - 0.3);
  const pulso = golpe(t, tCom, 0.3);
  const envia = golpe(t, tEnv - 0.15, 0.3);
  const feliz = prog(t, tEnv, tEnv + 0.2) * (1 - prog(t, d - 0.5, d - 0.35));
  return (
    <>
      <PesaDefs />
      <Cam z={lerp(0.82, 1.0, bucle)} fx={540} fy={lerp(905, 1010, bucle)}>
        <Almacen t={t} />
        <Balanza a={a} izq={t < 0.08 ? <g transform="rotate(-4) scale(0.62)"><Hoja k1={1} k2={1} /></g> : null} />
        {t >= 0.08 && vuela < 1 ? <g transform={`translate(${hp.x} ${hp.y - Math.sin(vuela * Math.PI) * 200}) rotate(${-4 - vuela * 260}) scale(${0.62 * (1 - vuela * 0.3)})`}><Hoja k1={1} k2={1} /></g> : null}
        <CaluPeque f={f} t={t} feliz={feliz} />
        <Interrogante x={540 + Math.sin(t * 3.4) * 26} y={560} r={Math.sin(t * 3.4) * 14} o={prog(t, d - 0.45, d - 0.25)} />
      </Cam>
      <g opacity={o}>
        <g transform={`translate(540 600) scale(${0.95 * (1 + pulso * 0.06)})`}>
          <path d="M-300 128 L-330 206 L-230 128 Z" fill="#1A1024" stroke={AC} strokeWidth={8} strokeLinejoin="round" />
          <rect x={-420} y={-132} width={840} height={264} rx={50} fill="#1A1024" stroke={AC} strokeWidth={8} />
          <Txt x={-380} y={-84} s={32} c="#B9A9C2" a="start" w={700}>Comentario</Txt>
          <g transform="translate(-310 26)"><circle r={68} fill={K.crema} stroke={K.linea} strokeWidth={7} /><MiniBalanza /></g>
          <Txt x={-206} y={98} s={150} c={K.crema} a="start" ls={10}>APP</Txt>
          <g transform={`translate(330 26) scale(${(1 - envia * 0.25) * (1 + pulso * 0.2)})`}>
            <circle r={54} fill={AC} stroke={K.linea} strokeWidth={7} />
            <path d="M-20 -22 L26 0 L-20 22 L-12 0 Z" fill="#fff" stroke={K.linea} strokeWidth={4} strokeLinejoin="round" />
          </g>
        </g>
        {envia > 0 ? <g transform={`translate(${lerp(853, 420, 1 - envia)} ${lerp(625, 1300, 1 - envia)}) rotate(${(1 - envia) * 40})`} opacity={envia}><path d="M-20 -22 L26 0 L-20 22 L-12 0 Z" fill="#fff" stroke={K.linea} strokeWidth={4} /></g> : null}
        <TarjetaCaluru t={t} t0={tEnv} x={400} y={1300} desde="izquierda" />
      </g>
      <Vineta />
    </>
  );
};

export const tramos: Tramo[] = [
  {de: 0, a: 0, C: EscPregunta}, {de: 1, a: 1, C: EscBarra}, {de: 2, a: 2, C: EscGarrafones}, {de: 3, a: 3, C: EscEnero},
  {de: 4, a: 4, C: EscAnio}, {de: 5, a: 5, C: EscCuesta}, {de: 6, a: 6, C: EscPlan}, {de: 7, a: 7, C: EscCTA},
];
