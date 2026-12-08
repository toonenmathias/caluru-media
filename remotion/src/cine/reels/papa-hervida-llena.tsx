// «La papa hervida llena casi siete veces más que un croissant» — reel cine del 08-dic-2026 (b).
// Viaje: la papa cae en la olla → dos estómagos que se llenan → el estudio de las 38 comidas → la báscula → la papa al microscopio
// (casi toda agua) → el estómago de Calu lleno → el gráfico que se rompe → no es la papa, es la freidora → envío → regla → Caluru.
import React from 'react';
import {Cam, Chip, Estudio, Fuente, K, Txt, Vineta, back, ease, easeIn, easeOut, golpe, lerp, lerpP, prog, rnd} from '../base';
import type {E, P, Tramo} from '../base';
import {CaluCuerpo} from '../CaluCuerpo';

// ── Degradados propios (prefijo ph) ─────────────────────────────────────────────────────
const PhDefs: React.FC = () => (
  <defs>
    <radialGradient id="phPapa" cx="36%" cy="30%" r="80%"><stop offset="0" stopColor="#F2D49A" /><stop offset="0.55" stopColor="#C99550" /><stop offset="1" stopColor="#7E4F22" /></radialGradient>
    <radialGradient id="phPulpa" cx="38%" cy="32%" r="80%"><stop offset="0" stopColor="#FFF8D6" /><stop offset="1" stopColor="#EEC764" /></radialGradient>
    <linearGradient id="phAgua" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#9BE3F7" /><stop offset="1" stopColor="#1C6797" /></linearGradient>
    <linearGradient id="phMetal" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#46545A" /><stop offset="0.32" stopColor="#D6DEE1" /><stop offset="0.58" stopColor="#8E9BA1" /><stop offset="1" stopColor="#323E44" /></linearGradient>
    <radialGradient id="phCrois" cx="45%" cy="28%" r="85%"><stop offset="0" stopColor="#FFE09A" /><stop offset="0.5" stopColor="#EAA23E" /><stop offset="1" stopColor="#A45A16" /></radialGradient>
    <radialGradient id="phCocina" cx="50%" cy="38%" r="85%"><stop offset="0" stopColor="#2D6E54" /><stop offset="0.6" stopColor="#133D2D" /><stop offset="1" stopColor="#05140E" /></radialGradient>
    <linearGradient id="phMesa" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#A87444" /><stop offset="0.22" stopColor="#7A4E2A" /><stop offset="1" stopColor="#2E1A0C" /></linearGradient>
    <linearGradient id="phAceite" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FCE58A" /><stop offset="1" stopColor="#C9971A" /></linearGradient>
    <linearGradient id="phBarra" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#E59A1E" /><stop offset="0.4" stopColor="#FFD77A" /><stop offset="1" stopColor="#B87A0C" /></linearGradient>
    <linearGradient id="phBarraC" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#C9C2AE" /><stop offset="0.4" stopColor="#F4EEDD" /><stop offset="1" stopColor="#A59D88" /></linearGradient>
    <linearGradient id="phLuz" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFF3C4" stopOpacity="0.5" /><stop offset="1" stopColor="#FFF3C4" stopOpacity="0" /></linearGradient>
    <radialGradient id="phCuarto" cx="50%" cy="38%" r="85%"><stop offset="0" stopColor="#6A4A8E" /><stop offset="0.6" stopColor="#35234F" /><stop offset="1" stopColor="#120A1E" /></radialGradient>
    <linearGradient id="phFritura" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#F9C846" /><stop offset="1" stopColor="#8A4E08" /></linearGradient>
    <radialGradient id="phLab" cx="50%" cy="45%" r="80%"><stop offset="0" stopColor="#21503E" /><stop offset="0.7" stopColor="#0F2C21" /><stop offset="1" stopColor="#06140F" /></radialGradient>
    <radialGradient id="phMicro" cx="45%" cy="40%" r="70%"><stop offset="0" stopColor="#FFF4CF" /><stop offset="1" stopColor="#E9C46E" /></radialGradient>
  </defs>
);

// ── Fondo: cocina verde bosque con azulejos y encimera de madera ──────────────────────────
const Cocina: React.FC<{t: number; mesa?: number; luces?: boolean}> = ({t, mesa = 1330, luces = true}) => (
  <g>
    <rect x={-900} y={-900} width={3200} height={3700} fill="url(#phCocina)" />
    {Array.from({length: 14}, (_, i) => <line key={'h' + i} x1={-900} x2={2300} y1={300 + i * 96} y2={300 + i * 96} stroke={K.menta} strokeOpacity={0.05} strokeWidth={3} />)}
    {Array.from({length: 26}, (_, i) => <line key={'v' + i} x1={-760 + i * 120} x2={-760 + i * 120} y1={-900} y2={mesa} stroke={K.menta} strokeOpacity={0.05} strokeWidth={3} />)}
    {luces ? Array.from({length: 4}, (_, i) => <circle key={i} cx={180 + i * 250 + Math.sin(t * 0.6 + i) * 40} cy={600 + rnd(i, 4) * 420} r={150} fill={i % 2 ? K.menta : K.ambar} opacity={0.07} filter="url(#suave)" />) : null}
    <rect x={-900} y={mesa} width={3200} height={1400} fill="url(#phMesa)" />
    <rect x={-900} y={mesa} width={3200} height={14} fill="#C9935C" />
    <line x1={-900} x2={2300} y1={mesa} y2={mesa} stroke={K.linea} strokeWidth={6} />
    {Array.from({length: 7}, (_, i) => <path key={i} d={`M${-700 + i * 420} ${mesa + 60} q160 ${18 + i * 3} 320 0`} stroke="#5A3418" strokeWidth={5} fill="none" opacity={0.5} />)}
  </g>
);

// ── Piezas dibujadas ─────────────────────────────────────────────────────────────────────
const PAPA = 'M-74 -6 C-78 -44 -40 -64 2 -60 C44 -58 80 -38 78 0 C76 40 42 60 -2 58 C-46 56 -70 34 -74 -6 Z';
type Cara = 'feliz' | 'miedo' | 'guino';
const Papa: React.FC<{x: number; y: number; s?: number; r?: number; o?: number; cara?: Cara; mira?: number}> = ({x, y, s = 1, r = 0, o = 1, cara, mira = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} opacity={o}>
    <path d={PAPA} fill="url(#phPapa)" stroke={K.linea} strokeWidth={7} strokeLinejoin="round" />
    <path d="M-52 -30 C-38 -48 -8 -52 16 -48" stroke="#FFF1C9" strokeWidth={9} fill="none" strokeLinecap="round" opacity={0.55} />
    {[[-44, 22], [34, -30], [52, 26], [-4, 42], [-56, -14]].map(([a, b], i) => <path key={i} d={`M${a - 7} ${b} q7 -6 14 0`} stroke="#6E4520" strokeWidth={4} fill="none" strokeLinecap="round" />)}
    {[[-24, -36], [14, 24], [60, -8], [-62, 8], [28, 46], [-32, 38]].map(([a, b], i) => <circle key={i} cx={a} cy={b} r={2.6} fill="#8C5A2A" />)}
    {cara ? (
      <g>
        {cara === 'guino' ? <path d="M-34 -6 Q-22 -16 -10 -6" stroke={K.linea} strokeWidth={5} fill="none" strokeLinecap="round" /> : <><ellipse cx={-22} cy={-8} rx={11} ry={cara === 'miedo' ? 17 : 14} fill="#fff" stroke={K.linea} strokeWidth={4} /><circle cx={-22 + mira * 4} cy={-6} r={cara === 'miedo' ? 4 : 6} fill={K.linea} /></>}
        <ellipse cx={18} cy={-8} rx={11} ry={cara === 'miedo' ? 17 : 14} fill="#fff" stroke={K.linea} strokeWidth={4} /><circle cx={18 + mira * 4} cy={-6} r={cara === 'miedo' ? 4 : 6} fill={K.linea} />
        {cara === 'miedo' ? <path d="M-14 22 q4 -6 8 0 q4 6 8 0 q4 -6 8 0" stroke={K.linea} strokeWidth={4} fill="none" strokeLinecap="round" /> : <path d="M-16 14 Q-2 30 12 14" stroke={K.linea} strokeWidth={5} fill="#7A2E22" strokeLinecap="round" strokeLinejoin="round" />}
        {cara === 'miedo' ? <><path d="M-34 -30 L-12 -24" stroke={K.linea} strokeWidth={4} strokeLinecap="round" /><path d="M30 -30 L8 -24" stroke={K.linea} strokeWidth={4} strokeLinecap="round" /></> : <><circle cx={-38} cy={12} r={7} fill="#E9735A" opacity={0.5} /><circle cx={34} cy={12} r={7} fill="#E9735A" opacity={0.5} /></>}
      </g>
    ) : null}
  </g>
);

const TROZO = 'M-26 -20 Q-28 -29 -18 -29 L19 -27 Q28 -26 27 -16 L26 17 Q26 27 16 27 L-17 26 Q-27 26 -26 16 Z';
const Trozo: React.FC<{x: number; y: number; s?: number; r?: number; o?: number}> = ({x, y, s = 1, r = 0, o = 1}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} opacity={o}>
    <path d={TROZO} fill="url(#phPulpa)" stroke={K.linea} strokeWidth={5} strokeLinejoin="round" />
    <path d="M-16 -19 L12 -18" stroke="#fff" strokeWidth={5} strokeLinecap="round" opacity={0.75} />
    <path d="M19 -18 L19 15" stroke="#D6A63E" strokeWidth={4} strokeLinecap="round" opacity={0.6} />
  </g>
);

const Croissant: React.FC<{x: number; y: number; s?: number; r?: number; o?: number}> = ({x, y, s = 1, r = 0, o = 1}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} opacity={o}>
    {[-2, 2, -1, 1, 0].map((i) => {
      const a = Math.abs(i);
      return (
        <g key={i} transform={`translate(${i * 44} ${a * a * 8}) rotate(${i * 24})`}>
          <ellipse rx={37 - a * 8} ry={46 - a * 9} fill="url(#phCrois)" stroke={K.linea} strokeWidth={6} />
          <path d={`M${-(24 - a * 5)} ${-(14 - a * 2)} Q0 ${-(32 - a * 5)} ${24 - a * 5} ${-(14 - a * 2)}`} stroke="#FFE7B0" strokeWidth={5} fill="none" strokeLinecap="round" opacity={0.8} />
          <path d={`M${-(26 - a * 6)} 14 Q0 ${a * 2} ${26 - a * 6} 14`} stroke="#94500F" strokeWidth={4} fill="none" strokeLinecap="round" opacity={0.65} />
        </g>
      );
    })}
  </g>
);

const Plato: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={12} rx={172} ry={36} fill="#000" opacity={0.25} />
    <ellipse rx={165} ry={34} fill="#EEF2EC" stroke={K.linea} strokeWidth={7} />
    <ellipse rx={112} ry={20} fill="#D6DFD6" />
  </g>
);

// Bol de lado (origen en el centro del borde): lo de dentro va entre el fondo y el frente
const Bol: React.FC<{x: number; y: number; s?: number; children?: React.ReactNode}> = ({x, y, s = 1, children}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={122} rx={112} ry={16} fill="#000" opacity={0.28} />
    <ellipse rx={133} ry={24} fill="#2E6B54" stroke={K.linea} strokeWidth={7} />
    {children}
    <path d="M-134 0 Q-128 112 0 118 Q128 112 134 0 Q0 30 -134 0 Z" fill={K.menta} stroke={K.linea} strokeWidth={8} strokeLinejoin="round" />
    <path d="M-102 34 Q-84 80 -34 98" stroke="#fff" strokeWidth={9} fill="none" strokeLinecap="round" opacity={0.5} />
  </g>
);
const PILA: P[] = [{x: -84, y: 4}, {x: -42, y: 10}, {x: 0, y: 12}, {x: 42, y: 10}, {x: 84, y: 4}, {x: -63, y: -30}, {x: -21, y: -26}, {x: 21, y: -26}, {x: 63, y: -30}, {x: -42, y: -62}, {x: 0, y: -60}, {x: 42, y: -62}, {x: -21, y: -94}, {x: 21, y: -94}];
const Pila: React.FC<{n?: number}> = ({n = 14}) => <>{PILA.slice(0, n).map((p, i) => <Papa key={i} x={p.x} y={p.y} s={0.42} r={(rnd(i, 3) - 0.5) * 60} />)}</>;

const Vapor: React.FC<{x: number; y: number; t: number; n?: number; s?: number; o?: number}> = ({x, y, t, n = 3, s = 1, o = 1}) => (
  <g opacity={o}>
    {Array.from({length: n}, (_, i) => {
      const q = (t * 0.7 + i / n) % 1, xx = x + (i - (n - 1) / 2) * 42 * s + Math.sin(t * 2 + i) * 8;
      return <path key={i} d={`M${xx} ${y - q * 150 * s} c${-18 * s} ${-22 * s} ${18 * s} ${-40 * s} 0 ${-62 * s} c${-18 * s} ${-22 * s} ${18 * s} ${-40 * s} 0 ${-62 * s}`} stroke="#fff" strokeWidth={10 * s} fill="none" strokeLinecap="round" opacity={0.6 * Math.sin(q * Math.PI)} />;
    })}
  </g>
);

// Olla en corte (se ve el agua por dentro). Origen en el centro; el agua está en y = -110.
const OLLA_IN = 'M-226 -196 L-226 140 Q-226 176 -190 176 L190 176 Q226 176 226 140 L226 -196 Z';
const Olla: React.FC<{t: number; id: string; children?: React.ReactNode}> = ({t, id, children}) => {
  const nivel = -110;
  const ola = `M-240 ${nivel} ` + Array.from({length: 13}, (_, i) => `L${-240 + i * 40} ${nivel + Math.sin(t * 7 + i * 1.1) * 7}`).join(' ') + ' L240 210 L-240 210 Z';
  return (
    <g>
      {Array.from({length: 7}, (_, i) => { const xx = -180 + i * 60, h = 40 + Math.sin(t * 17 + i * 2) * 12; return <path key={i} d={`M${xx - 22} 240 Q${xx - 14} ${240 - h * 0.6} ${xx} ${240 - h} Q${xx + 14} ${240 - h * 0.6} ${xx + 22} 240 Z`} fill="#5BB8FF" stroke="#1B5FA8" strokeWidth={4} />; })}
      <rect x={-290} y={236} width={580} height={28} rx={10} fill="#1A2226" stroke={K.linea} strokeWidth={6} />
      <path d="M-252 -150 L-300 -150 Q-318 -150 -318 -132 L-318 -114 Q-318 -96 -300 -96 L-252 -96" fill="none" stroke={K.linea} strokeWidth={28} strokeLinecap="round" />
      <path d="M-252 -150 L-300 -150 Q-318 -150 -318 -132 L-318 -114 Q-318 -96 -300 -96 L-252 -96" fill="none" stroke="#3D4A50" strokeWidth={14} strokeLinecap="round" />
      <path d="M252 -150 L300 -150 Q318 -150 318 -132 L318 -114 Q318 -96 300 -96 L252 -96" fill="none" stroke={K.linea} strokeWidth={28} strokeLinecap="round" />
      <path d="M252 -150 L300 -150 Q318 -150 318 -132 L318 -114 Q318 -96 300 -96 L252 -96" fill="none" stroke="#3D4A50" strokeWidth={14} strokeLinecap="round" />
      <path d="M-254 -208 L-254 150 Q-254 204 -200 204 L200 204 Q254 204 254 150 L254 -208 Z" fill="url(#phMetal)" stroke={K.linea} strokeWidth={9} strokeLinejoin="round" />
      <path d={OLLA_IN} fill="#1C282D" />
      <clipPath id={id}><path d={OLLA_IN} /></clipPath>
      <g clipPath={`url(#${id})`}>
        <path d={ola} fill="url(#phAgua)" />
        {Array.from({length: 16}, (_, i) => { const q = (t * (0.6 + rnd(i, 3) * 0.6) + rnd(i)) % 1; return <circle key={i} cx={-200 + rnd(i, 2) * 400 + Math.sin(t * 5 + i) * 8} cy={lerp(170, nivel + 8, q)} r={6 + rnd(i, 4) * 11} fill="none" stroke="#E6FBFF" strokeWidth={4} opacity={0.85 * (1 - q * 0.5)} />; })}
        {children}
        <path d={ola} fill="#8AD8F2" opacity={0.32} />
        <path d={ola.split(' L240 210')[0]} stroke="#E2F8FF" strokeWidth={7} fill="none" />
      </g>
      <path d={OLLA_IN} fill="none" stroke={K.linea} strokeWidth={8} />
      <rect x={-272} y={-224} width={544} height={28} rx={14} fill="url(#phMetal)" stroke={K.linea} strokeWidth={8} />
      <rect x={-236} y={-186} width={14} height={300} rx={7} fill="#fff" opacity={0.18} />
    </g>
  );
};

// Olla con una papa que cae dentro. py: «y» de la papa (coordenadas de la olla); imp: segundos desde que toca el agua
const OllaPapa: React.FC<{t: number; py: number; ps?: number; pr?: number; imp: number; id: string}> = ({t, py, ps = 1.25, pr = 0, imp, id}) => (
  <g>
    <Vapor x={0} y={-240} t={t} n={4} s={1.5} />
    <Olla t={t} id={id + 'o'}>
      {ps > 0 ? <Papa x={-10} y={py} s={ps} r={pr} /> : null}
    </Olla>
    <clipPath id={id + 's'}><rect x={-500} y={-1400} width={1000} height={1290} /></clipPath>
    {ps > 0 ? <g clipPath={`url(#${id + 's'})`}><Papa x={-10} y={py} s={ps} r={pr} /></g> : null}
    {ps > 0 && imp < 0.25 ? [0, 1, 2].map((i) => <line key={i} x1={-50 + i * 40} x2={-50 + i * 40} y1={py - 100 - i * 12} y2={py - 190 - i * 12} stroke="#fff" strokeWidth={9} strokeLinecap="round" opacity={0.7 * (1 - prog(imp, 0, 0.25))} />) : null}
    {imp > 0 && imp < 0.9 ? (
      <g>
        <ellipse cx={-10} cy={-112} rx={70 + imp * 320} ry={14 + imp * 34} fill="none" stroke="#E2F8FF" strokeWidth={9} opacity={1 - imp / 0.9} />
        {Array.from({length: 18}, (_, i) => {
          const vx = (rnd(i, 5) - 0.5) * 900, vy = 520 + rnd(i, 6) * 620;
          const xx = -10 + (rnd(i, 7) - 0.5) * 120 + vx * imp, yy = -112 - vy * imp + 1500 * imp * imp;
          return yy < -100 ? <path key={i} d="M0 -16 C10 -2 12 8 0 14 C-12 8 -10 -2 0 -16 Z" transform={`translate(${xx} ${yy}) rotate(${vx * 0.05}) scale(${0.8 + rnd(i, 8) * 0.9})`} fill="#BFEFFF" stroke={K.linea} strokeWidth={4} /> : null;
        })}
      </g>
    ) : null}
  </g>
);
const papaY = (tt: number) => (tt < 0 ? -150 + tt * 560 : lerp(-150, 64, easeOut(prog(tt, 0, 0.75))) + Math.sin(tt * 5) * 6 * prog(tt, 0.6, 1.2));

// Estómago en corte (origen hacia el centro). nivel 0-1 = cuánto se ha llenado
const EST = 'M20 -250 L20 -190 C-70 -215 -160 -150 -155 -30 C-150 110 -60 215 60 210 C130 207 175 170 190 130 L235 128 L232 78 L185 84 C140 60 92 10 88 -80 C86 -130 82 -165 82 -190 L82 -250 Z';
const Estomago: React.FC<{x: number; y: number; s?: number; nivel: number; t: number; id: string; tipo: 'papa' | 'crois'; marcas?: boolean; estira?: number}> = ({x, y, s = 1, nivel, t, id, tipo, marcas = false, estira = 1}) => {
  const top = lerp(214, -196, nivel);
  const ola = `M-200 ${top} ` + Array.from({length: 12}, (_, i) => `L${-200 + i * 42} ${top + Math.sin(t * 6 + i) * 6}`).join(' ') + ' L300 320 L-200 320 Z';
  return (
    <g transform={`translate(${x} ${y}) scale(${s * estira} ${s * (1 + (estira - 1) * 0.6)})`}>
      <path d={EST} fill={K.rosa} opacity={0.18} />
      <clipPath id={id}><path d={EST} /></clipPath>
      <g clipPath={`url(#${id})`}>
        {nivel > 0 ? <path d={ola} fill={tipo === 'papa' ? '#F3D483' : '#E6A845'} /> : null}
        {nivel > 0 && tipo === 'papa' ? Array.from({length: 90}, (_, i) => {
          const j = Math.floor(i / 9), k = i % 9, cx = -176 + k * 48 + (j % 2) * 24, cy = 200 - j * 46;
          return cy > top + 14 ? <Trozo key={i} x={cx} y={cy} s={0.78} r={(rnd(i, 2) - 0.5) * 50} /> : null;
        }) : null}
        {nivel > 0 && tipo === 'crois' ? Array.from({length: 26}, (_, i) => {
          const cx = -160 + rnd(i) * 380, cy = 206 - rnd(i, 2) * 70;
          return cy > top + 6 ? <path key={i} d="M-14 -6 L10 -10 L16 6 L-8 10 Z" transform={`translate(${cx} ${cy}) rotate(${rnd(i, 3) * 180})`} fill="#F7C46A" stroke="#94500F" strokeWidth={3} /> : null;
        }) : null}
      </g>
      <path d={EST} fill="none" stroke={K.linea} strokeWidth={24} strokeLinejoin="round" />
      <path d={EST} fill="none" stroke={K.rosa} strokeWidth={12} strokeLinejoin="round" />
      <path d="M-122 -60 C-120 -130 -62 -178 -4 -176" stroke="#fff" strokeWidth={10} fill="none" strokeLinecap="round" opacity={0.45} />
      {marcas ? Array.from({length: 7}, (_, i) => { const yy = lerp(214, -196, (i + 1) / 7); return <line key={i} x1={-206} x2={-180} y1={yy} y2={yy} stroke={K.crema} strokeWidth={6} strokeLinecap="round" opacity={0.8} />; }) : null}
    </g>
  );
};

// Iconos de comida vistos desde arriba (para los platos del estudio)
const Comida: React.FC<{tipo: number}> = ({tipo}) => {
  if (tipo === 0) return <Papa x={0} y={0} s={0.5} r={-10} />;
  if (tipo === 1) return <Croissant x={0} y={-4} s={0.42} />;
  if (tipo === 2) return <g><path d="M-30 30 L-30 -6 Q-38 -32 -12 -34 Q0 -44 12 -34 Q38 -32 30 -6 L30 30 Z" fill="#F4DCA6" stroke="#A8692A" strokeWidth={7} strokeLinejoin="round" /><circle cx={-8} cy={2} r={3} fill="#D9B672" /><circle cx={10} cy={14} r={3} fill="#D9B672" /></g>;
  if (tipo === 3) return <g><path d="M-36 -6 C-40 -30 -10 -38 8 -32 C34 -36 42 -10 34 10 C30 32 4 38 -14 32 C-34 28 -34 10 -36 -6 Z" fill="#fff" stroke={K.linea} strokeWidth={5} /><circle cx={0} cy={0} r={15} fill={K.ambar} stroke="#C98A1E" strokeWidth={4} /></g>;
  if (tipo === 4) return <g><path d="M0 -24 C-22 -40 -40 -18 -36 4 C-32 28 -12 38 0 30 C12 38 32 28 36 4 C40 -18 22 -40 0 -24 Z" fill="#E0453A" stroke={K.linea} strokeWidth={5} /><path d="M0 -24 L4 -38" stroke="#5A3418" strokeWidth={5} strokeLinecap="round" /><path d="M6 -34 Q20 -44 26 -32 Q14 -28 6 -34 Z" fill="#5DBB63" /></g>;
  if (tipo === 5) return <g><circle r={34} fill="#F7A21B" stroke={K.linea} strokeWidth={5} /><circle r={26} fill="#FFC24A" />{Array.from({length: 8}, (_, i) => <line key={i} x1={0} y1={0} x2={Math.cos(i * 0.785) * 26} y2={Math.sin(i * 0.785) * 26} stroke="#F7E2A6" strokeWidth={3} />)}</g>;
  if (tipo === 6) return <g>{[-14, 14].map((dx, i) => <g key={i} transform={`translate(${dx} ${i ? 8 : -6})`}><circle r={24} fill="#C98A4A" stroke={K.linea} strokeWidth={5} /><circle cx={-8} cy={-6} r={4} fill="#4A2A12" /><circle cx={8} cy={4} r={4} fill="#4A2A12" /></g>)}</g>;
  if (tipo === 7) return <g><path d="M-36 14 C-34 -20 34 -20 36 14 Z" fill="#fff" stroke={K.linea} strokeWidth={5} />{Array.from({length: 6}, (_, i) => <ellipse key={i} cx={-20 + i * 8} cy={-2 + (i % 2) * 8} rx={5} ry={2.5} fill="#D9D9CF" />)}</g>;
  if (tipo === 8) return <g><path d="M-38 0 C-20 -24 24 -24 36 -4 L46 -16 L44 16 L36 6 C24 24 -20 24 -38 0 Z" fill="#F59A7A" stroke={K.linea} strokeWidth={5} strokeLinejoin="round" /><path d="M-14 -12 Q-6 0 -14 12 M2 -14 Q10 0 2 14" stroke="#FFD0C0" strokeWidth={4} fill="none" /></g>;
  return <g><path d="M-36 -14 Q0 38 36 -14 Q30 0 0 6 Q-30 0 -36 -14 Z" fill="#FFD84A" stroke={K.linea} strokeWidth={5} strokeLinejoin="round" /><path d="M36 -14 L42 -22" stroke="#5A3418" strokeWidth={5} strokeLinecap="round" /></g>;
};

// Báscula de cocina (origen en el centro del platillo)
const Bascula: React.FC<{x: number; y: number; g: number; brilla?: number}> = ({x, y, g, brilla = 0}) => (
  <g transform={`translate(${x} ${y})`}>
    <ellipse cx={0} cy={100} rx={190} ry={18} fill="#000" opacity={0.3} />
    <rect x={-175} y={10} width={350} height={88} rx={26} fill="#E6ECEE" stroke={K.linea} strokeWidth={8} />
    <rect x={-175} y={70} width={350} height={28} rx={14} fill="#B9C4C8" />
    <rect x={-92} y={24} width={184} height={56} rx={12} fill="#0E2A22" stroke={K.linea} strokeWidth={5} />
    <Txt x={0} y={66} s={44} c={brilla > 0 ? K.ambar : K.menta}>{`${Math.round(g)} g`}</Txt>
    <rect x={-160} y={-14} width={320} height={22} rx={11} fill="url(#phMetal)" stroke={K.linea} strokeWidth={6} />
  </g>
);

// Freidora (origen en el centro de la boca del aceite). cesta: 0 dentro, 1 levantada
const Freidora: React.FC<{t: number; cesta: number; luz?: number; salsa?: number}> = ({t, cesta, luz = 0, salsa = 0}) => {
  const cy = -cesta * 170;
  return (
    <g>
      <ellipse cx={0} cy={380} rx={300} ry={30} fill="#000" opacity={0.3} />
      <rect x={-270} y={-10} width={540} height={380} rx={34} fill="url(#phMetal)" stroke={K.linea} strokeWidth={10} />
      <rect x={-200} y={120} width={400} height={150} rx={20} fill="#1C282D" stroke={K.linea} strokeWidth={7} />
      <circle cx={-120} cy={195} r={34} fill="#3A4A50" stroke={K.linea} strokeWidth={6} />
      <line x1={-120} y1={195} x2={-100} y2={170} stroke={K.crema} strokeWidth={7} strokeLinecap="round" />
      <circle cx={120} cy={195} r={18} fill={luz > 0.5 ? K.coral : '#5A2020'} stroke={K.linea} strokeWidth={5} />
      <ellipse cx={0} cy={0} rx={250} ry={52} fill="#2A2014" stroke={K.linea} strokeWidth={9} />
      <ellipse cx={0} cy={6} rx={226} ry={40} fill="url(#phFritura)" />
      {Array.from({length: 12}, (_, i) => { const q = (t * 2.2 + rnd(i)) % 1; return <circle key={i} cx={-200 + rnd(i, 2) * 400} cy={6 + (rnd(i, 3) - 0.5) * 50} r={4 + q * 12} fill="none" stroke="#FFE9A0" strokeWidth={4} opacity={1 - q} />; })}
      <g transform={`translate(0 ${cy})`}>
        <path d="M150 -20 L300 -150" stroke={K.linea} strokeWidth={24} strokeLinecap="round" />
        <path d="M150 -20 L300 -150" stroke="#3A2A1A" strokeWidth={12} strokeLinecap="round" />
        {Array.from({length: 11}, (_, i) => <rect key={i} x={-130 + i * 24} y={-70 - (i % 3) * 16} width={20} height={110} rx={6} transform={`rotate(${(rnd(i, 4) - 0.5) * 24} ${-120 + i * 24} -20)`} fill="#F6C04A" stroke={K.linea} strokeWidth={4} />)}
        <path d="M-160 -20 L160 -20 L140 60 L-140 60 Z" fill="none" stroke="#C9D3D6" strokeWidth={8} strokeLinejoin="round" />
        {Array.from({length: 8}, (_, i) => <line key={i} x1={-150 + i * 42} y1={-20} x2={-132 + i * 38} y2={60} stroke="#C9D3D6" strokeWidth={4} />)}
        {cesta > 0.5 ? [0, 1, 2].map((i) => { const q = (t * 2 + i * 0.33) % 1; return <path key={i} d="M0 -10 C7 0 8 6 0 10 C-8 6 -7 0 0 -10 Z" transform={`translate(${-80 + i * 80} ${70 + q * 120}) scale(1.3)`} fill={K.ambar} opacity={1 - q} />; }) : null}
        {salsa > 0 ? (
          <g>
            <path d="M-140 -90 L-100 -60 L-60 -95 L-20 -60 L20 -95 L60 -60 L100 -95 L140 -62" stroke="#FFF7E8" strokeWidth={16} fill="none" strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - prog(salsa, 0, 0.5)} />
            <path d="M-130 -70 L-90 -100 L-50 -70 L-10 -102 L30 -72 L70 -104 L110 -74" stroke="#E2402C" strokeWidth={14} fill="none" strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - prog(salsa, 0.3, 0.8)} />
            {Array.from({length: 16}, (_, i) => { const q = prog(salsa, 0.5 + rnd(i) * 0.3, 0.8 + rnd(i) * 0.2); return q > 0 ? <rect key={i} x={-130 + rnd(i, 2) * 260} y={lerp(-300, -110 + rnd(i, 3) * 30, q)} width={18} height={7} rx={3} fill="#FFD84A" stroke="#B88A10" strokeWidth={2} transform={`rotate(${rnd(i, 4) * 180} ${-121 + rnd(i, 2) * 260} ${lerp(-296, -106, q)})`} /> : null; })}
          </g>
        ) : null}
      </g>
    </g>
  );
};

// Móvil con pantalla recortada
const Movil: React.FC<{w: number; h: number; id: string; children?: React.ReactNode; brillo?: number}> = ({w, h, id, children, brillo = 0}) => (
  <g>
    {brillo > 0 ? <rect x={-w / 2 - 40} y={-h / 2 - 40} width={w + 80} height={h + 80} rx={80} fill={K.menta} opacity={0.25 * brillo} /> : null}
    <rect x={-w / 2 - 16} y={-h / 2 - 16} width={w + 32} height={h + 32} rx={Math.min(64, w * 0.16)} fill={K.linea} stroke="#3A4A44" strokeWidth={4} />
    <clipPath id={id}><rect x={-w / 2} y={-h / 2} width={w} height={h} rx={Math.min(48, w * 0.12)} /></clipPath>
    <g clipPath={`url(#${id})`}>{children}</g>
    <rect x={-w * 0.12} y={-h / 2 + 8} width={w * 0.24} height={Math.max(10, h * 0.025)} rx={6} fill={K.linea} />
  </g>
);

// Brote de Caluru (icono)
const Brote: React.FC<{c?: string; s?: number}> = ({c = K.crema, s = 1}) => (
  <path transform={`scale(${s})`} d="M0 34 L0 -8 M0 -8 C0 -40 -32 -44 -38 -40 C-36 -14 -16 -4 0 -8 M0 -18 C2 -46 30 -52 38 -48 C36 -24 18 -12 0 -18" stroke={c} strokeWidth={10} fill="none" strokeLinecap="round" strokeLinejoin="round" />
);

// Mini escena del reel (la papa cayendo en la olla) para la miniatura que se envía
const Miniatura: React.FC<{t: number; id: string}> = ({t, id}) => (
  <g>
    <rect x={-200} y={-400} width={400} height={800} fill="url(#phCocina)" />
    <g transform="translate(0 90) scale(0.42)">
      <OllaPapa t={t} py={papaY(((t * 0.8) % 1.4) - 0.3)} imp={((t * 0.8) % 1.4) - 0.3 + 0.14} id={id} />
    </g>
  </g>
);

// ── e0 · La papa cae en la olla hirviendo (primer plano); se abre el plano: dos estómagos, ×1 frente a casi ×7 ──
const EscOlla: React.FC<E> = ({t, d, c}) => {
  const tCasi = c('casi'), tVe = c('veces'), tCr = c('croissant');
  const abre = ease(prog(t, 0.4, 1.0));
  const z = lerp(2.3, 1, abre) * lerp(1, 1.05, prog(t, 1.0, d));
  const fx = lerp(770, 540, abre), fy = lerp(1190, 935, abre);
  const kE = prog(t, Math.max(1.0, tCasi - 0.15), tCasi + 0.15);
  const lvlC = ease(prog(t, tCasi - 0.1, tCasi + 0.3)) / 7;
  const lvl = 6.87 * easeOut(prog(t, tCasi, tVe + 0.45));
  const cuenta = Math.max(1, Math.min(6, Math.floor(lvl + 0.2)));
  const casi = lvl > 6.6;
  const bote = golpe(t, tCr, 0.35);
  const pulso = golpe(t, tVe + 0.45, 0.4);
  return (
    <>
      <PhDefs />
      <Cam z={z} fx={fx} fy={fy}>
        <Cocina t={t} mesa={1500} luces={false} />
        <g transform="translate(770 1290) scale(0.82)">
          <OllaPapa t={t + 2} py={papaY(t)} pr={-18 + t * 40} imp={t + 0.14} id="phG" />
        </g>
        <Plato x={300} y={1488} s={0.95} />
        <Croissant x={300} y={1430 - bote * 34} s={1.6 * (1 + bote * 0.12)} r={-6 + bote * 8} />
        {kE > 0 ? (
          <g opacity={Math.min(1, kE * 2)}>
            <line x1={300} y1={1370} x2={318} y2={1010} stroke={K.crema} strokeWidth={7} strokeDasharray="16 16" strokeDashoffset={-t * 80} opacity={0.6} />
            <line x1={790} y1={1090} x2={805} y2={975} stroke={K.crema} strokeWidth={7} strokeDasharray="16 16" strokeDashoffset={-t * 80} opacity={0.6} />
            <g transform={`translate(290 820) scale(${back(kE)})`}>
              <Estomago x={0} y={0} s={0.9} nivel={lvlC} t={t} id="phE0a" tipo="crois" marcas />
              <Txt x={-10} y={60} s={96} c={K.crema}>×1</Txt>
            </g>
            <g transform={`translate(770 775) scale(${back(kE) * (1 + pulso * 0.08)})`}>
              <Estomago x={0} y={0} s={0.95} nivel={lvl / 7} t={t} id="phE0b" tipo="papa" marcas />
              {casi ? (
                <g transform={`scale(${back(prog(t, tVe + 0.35, tVe + 0.6))})`}>
                  <rect x={-120} y={-100} width={232} height={210} rx={40} fill="#06130E" opacity={0.85} stroke={K.ambar} strokeWidth={6} />
                  <Txt x={-4} y={-46} s={52} c={K.ambar}>casi</Txt>
                  <Txt x={-4} y={82} s={130} c={K.ambar}>×7</Txt>
                </g>
              ) : lvl > 0.2 ? <g><rect x={-100} y={-50} width={192} height={140} rx={36} fill="#06130E" opacity={0.85} /><Txt x={-4} y={60} s={120} c={K.ambar}>{`×${cuenta}`}</Txt></g> : null}
            </g>
          </g>
        ) : null}
      </Cam>
      <Fuente x={540} y={468} texto="Holt et al., 1995" k={prog(t, tVe, tVe + 0.3)} />
      <Vineta />
    </>
  );
};

// ── e1 · Las dos con la misma etiqueta de 240 kcal; la papa sube al podio: la que más llenó ──
const Etiqueta: React.FC<{x: number; y: number; k: number; g: number; texto: string}> = ({x, y, k, g, texto}) => (k <= 0 ? null : (
  <g transform={`translate(${x} ${y}) rotate(-4) scale(${back(k) * (1 + g * 0.14)})`}>
    <path d="M-170 -56 L120 -56 L162 0 L120 56 L-170 56 Q-186 56 -186 40 L-186 -40 Q-186 -56 -170 -56 Z" fill={K.ambar} stroke={K.linea} strokeWidth={8} strokeLinejoin="round" />
    <circle cx={122} cy={0} r={11} fill={K.linea} />
    <Txt x={-40} y={20} s={52} c={K.linea}>{texto}</Txt>
  </g>
));
const EscMismas: React.FC<E> = ({t, d, c}) => {
  const tM = c('mismas'), tCal = c('calorías'), tF = c('fue'), tCom = c('comida'), tLl = c('llenó');
  const s2 = ease(prog(t, tF - 0.25, tF + 0.45));
  const bol = lerpP({x: 790, y: 1200}, {x: 540, y: 1000}, s2);
  const podio = lerp(2200, 1120, easeOut(prog(t, tF - 0.25, tF + 0.4)));
  const corona = easeIn(prog(t, tLl - 0.3, tLl + 0.02));
  const gC = golpe(t, tLl + 0.02, 0.4);
  return (
    <>
      <PhDefs />
      <Cam z={(lerp(1.12, 1, easeOut(prog(t, 0, 0.3))) * lerp(1, 1.05, prog(t, 0.3, d))) + gC * 0.03} fx={540} fy={lerp(1010, 960, s2)}>
        <Cocina t={t} mesa={1330} />
        {s2 > 0 ? <polygon points={`450,180 630,180 ${540 + 330},${podio} ${540 - 330},${podio}`} fill="url(#phLuz)" opacity={s2} /> : null}
        <g transform={`translate(${-620 * s2} 0)`} opacity={1 - s2 * 0.8}>
          <Plato x={290} y={1330} />
          <Croissant x={290} y={1270} s={1.25} r={-4 + Math.sin(t * 2) * 2} />
          <Etiqueta x={300} y={1000} k={prog(t, tM - 0.15, tM + 0.12)} g={golpe(t, tM + 0.12, 0.3)} texto="240 kcal" />
        </g>
        <g opacity={1 - s2}>
          {t > tCal ? <g transform={`translate(545 1160) scale(${back(prog(t, tCal + 0.05, tCal + 0.3))})`}><Txt x={0} y={40} s={150} c={K.crema}>=</Txt></g> : null}
          <Etiqueta x={800} y={930} k={prog(t, tCal - 0.15, tCal + 0.12)} g={golpe(t, tCal + 0.12, 0.3)} texto="240 kcal" />
        </g>
        <g transform={`translate(540 ${podio})`}>
          <rect x={-215} y={0} width={430} height={760} rx={20} fill={K.camiseta} stroke={K.linea} strokeWidth={10} />
          <rect x={-215} y={0} width={430} height={36} rx={14} fill={K.ambar} stroke={K.linea} strokeWidth={8} />
          <rect x={-180} y={60} width={26} height={600} rx={13} fill="#fff" opacity={0.15} />
          <Txt x={0} y={270} s={230} c={K.crema}>1</Txt>
        </g>
        <Bol x={bol.x} y={bol.y}><Pila /></Bol>
        <Vapor x={bol.x} y={bol.y - 110} t={t} n={3} s={1.1} />
        {corona > 0 ? (
          <g transform={`translate(${bol.x} ${lerp(420, 820, corona)}) scale(${1 + gC * 0.25})`}>
            <path d="M-96 44 L-108 -40 L-52 2 L0 -66 L52 2 L108 -40 L96 44 Z" fill={K.ambar} stroke={K.linea} strokeWidth={9} strokeLinejoin="round" />
            <rect x={-98} y={30} width={196} height={30} rx={8} fill="#E39A18" stroke={K.linea} strokeWidth={7} />
            <circle cx={0} cy={-10} r={12} fill={K.coral} stroke={K.linea} strokeWidth={5} /><circle cx={-60} cy={18} r={9} fill={K.menta} stroke={K.linea} strokeWidth={4} /><circle cx={60} cy={18} r={9} fill={K.menta} stroke={K.linea} strokeWidth={4} />
          </g>
        ) : null}
        <Chip x={540} y={1480} texto="Nº 1 DE 38" k={prog(t, tCom - 0.05, tCom + 0.2)} color={K.ambar} s={1.2} />
        {t > tLl ? Array.from({length: 26}, (_, i) => { const q = (t - tLl) * (0.9 + rnd(i) * 0.5); return <rect key={i} x={540 + (rnd(i, 2) - 0.5) * 900 * Math.min(1, q * 2)} y={700 + q * 700 - Math.sin(Math.min(1, q * 2) * Math.PI) * 250} width={22} height={12} rx={4} fill={[K.ambar, K.menta, K.coral, '#fff'][i % 4]} transform={`rotate(${t * 300 + i * 40} ${540 + (rnd(i, 2) - 0.5) * 900} 760)`} opacity={1 - prog(q, 0.6, 1)} />; }) : null}
      </Cam>
      <Vineta />
    </>
  );
};

// ── e2 · El estudio desde arriba: 38 platos que aparecen en oleada, todos con 240 kcal ──
const COL = (i: number) => (i < 35 ? 120 + (i % 7) * 140 : 400 + (i - 35) * 140);
const FIL = (i: number) => 560 + Math.floor(i / 7) * 145;
const TIPO = (i: number) => (i === 16 ? 1 : i === 18 ? 0 : 2 + ((i * 3) % 8));
const EscEstudio: React.FC<E> = ({t, d, c}) => {
  const tEs = c('estudio'), tCom = c('comidas'), tPor = c('porciones'), tCal = c('calorías');
  const ap = (i: number) => lerp(0.05, tCom + 0.05, i / 37);
  const n = Array.from({length: 38}, (_, i) => i).filter((i) => t >= ap(i)).length;
  const zf = ease(prog(t, tCal - 0.15, d));
  const ola = (i: number) => tPor - 0.1 + (i % 7) * 0.035 + Math.floor(i / 7) * 0.05;
  const cambia = prog(t, tPor - 0.15, tPor + 0.1);
  return (
    <>
      <PhDefs />
      <Cam z={lerp(1.0, 1.04, prog(t, 0, d)) * lerp(1, 1.9, zf) * lerp(1.12, 1, easeOut(prog(t, 0, 0.3)))} fx={540} fy={lerp(930, 850, zf)}>
        <rect x={-600} y={-600} width={2280} height={3120} fill="url(#phLab)" />
        {Array.from({length: 24}, (_, i) => <line key={'a' + i} x1={-100 + i * 60} x2={-100 + i * 60} y1={-200} y2={2200} stroke={K.menta} strokeOpacity={0.07} strokeWidth={3} />)}
        {Array.from({length: 36}, (_, i) => <line key={'b' + i} y1={-100 + i * 60} y2={-100 + i * 60} x1={-200} x2={1300} stroke={K.menta} strokeOpacity={0.07} strokeWidth={3} />)}
        {Array.from({length: 38}, (_, i) => {
          const k = prog(t, ap(i), ap(i) + 0.25);
          if (k <= 0) return null;
          const foco = i === 16 || i === 18;
          const w = prog(t, ola(i), ola(i) + 0.2);
          return (
            <g key={i} transform={`translate(${COL(i)} ${FIL(i) + Math.sin(t * 3 + i) * 2}) scale(${back(k)})`} opacity={foco ? 1 : 1 - 0.75 * zf}>
              <circle cx={4} cy={8} r={60} fill="#000" opacity={0.3} />
              <circle r={58} fill="#F4F1E8" stroke={K.linea} strokeWidth={6} />
              <circle r={44} fill="#E6E1D2" />
              {w > 0 ? <circle r={64} fill="none" stroke={K.ambar} strokeWidth={8 * w} opacity={w} /> : null}
              <Comida tipo={TIPO(i)} />
              {w > 0 ? <g transform={`translate(0 52) scale(${back(w)})`}><rect x={-34} y={-15} width={68} height={30} rx={15} fill={K.ambar} stroke={K.linea} strokeWidth={4} /><Txt x={0} y={9} s={22} c={K.linea}>240</Txt></g> : null}
            </g>
          );
        })}
      </Cam>
      <g transform={`translate(540 1450) scale(${(1 + golpe(t, tPor + 0.1, 0.3) * 0.1) * (1 - zf)})`} opacity={1 - zf}>
        <rect x={-290} y={-70} width={580} height={140} rx={70} fill="#06130E" opacity={0.88} stroke={K.menta} strokeWidth={5} />
        {cambia < 0.5 ? (
          <g opacity={1 - cambia * 2}>
            <Txt x={-90} y={34} s={100} c={K.ambar}>{n}</Txt>
            <Txt x={90} y={22} s={54} c={K.crema}>comidas</Txt>
          </g>
        ) : (
          <g opacity={cambia * 2 - 1}>
            <Txt x={-10} y={22} s={58} c={K.ambar}>240 kcal cada una</Txt>
          </g>
        )}
      </g>
      <Fuente x={540} y={468} texto="Holt et al., 1995" k={prog(t, tEs, tEs + 0.3) * (1 - zf)} />
      <Vineta />
    </>
  );
};

// ── e3 · Dos básculas: un croissant (59 g) frente a un bol de papa que se llena hasta 276 g ──
const EscBascula: React.FC<E> = ({t, d, c}) => {
  const tCr = c('croissant'), tUno = c('uno'), tPa = c('papa'), tCu = c('cuarto'), tKi = c('kilo');
  const cae = easeIn(prog(t, tCr - 0.2, tCr + 0.12));
  const gC = cae >= 1 ? 59 * easeOut(prog(t, tCr + 0.12, tCr + 0.5)) : 0;
  const tj = (j: number) => lerp(tPa - 0.1, tKi - 0.15, j / 13);
  const n = Array.from({length: 14}, (_, j) => j).filter((j) => t >= tj(j) + 0.24).length;
  const gP = n === 14 ? 276 : Math.round((276 * n) / 14);
  const temb = Array.from({length: 14}, (_, j) => golpe(t, tj(j) + 0.24, 0.12)).reduce((a, b) => Math.max(a, b), 0);
  const foco = ease(prog(t, tPa - 0.35, tPa + 0.2));
  return (
    <>
      <PhDefs />
      <Cam z={lerp(1.25, 1, easeOut(prog(t, 0, 0.35))) * lerp(1, 1.05, prog(t, 0.35, d))} fx={lerp(520, 600, foco)} fy={lerp(1060, 1000, foco) + temb * 4}>
        <Cocina t={t} mesa={1360} />
        <Bascula x={300} y={1300} g={gC} brilla={golpe(t, tCr + 0.5, 0.6)} />
        <Croissant x={300} y={lerp(560, 1246, cae)} s={1.15 * (1 + golpe(t, tCr + 0.12, 0.25) * 0.1)} r={lerp(-40, -4, cae)} />
        {t > tUno - 0.1 ? <g transform={`translate(300 930) scale(${back(prog(t, tUno - 0.1, tUno + 0.15))})`}><circle r={110} fill="#06130E" opacity={0.75} stroke={K.ambar} strokeWidth={7} /><Txt x={0} y={68} s={200} c={K.ambar}>1</Txt></g> : null}
        <Bascula x={780} y={1300} g={gP} brilla={n === 14 ? 1 : 0} />
        <Bol x={780} y={1166}>
          {PILA.map((p, j) => {
            const q = prog(t, tj(j), tj(j) + 0.24);
            if (q <= 0) return null;
            return <Papa key={j} x={p.x + (1 - q) * (rnd(j) - 0.5) * 120} y={lerp(p.y - 760, p.y, q * q)} s={0.42} r={(rnd(j, 3) - 0.5) * 60 + (1 - q) * 200} />;
          })}
        </Bol>
        {n > 2 && n < 14 ? <Vapor x={780} y={1040} t={t} n={3} /> : null}
        <Chip x={780} y={850} texto="MÁS DE 1/4 kg" k={prog(t, tCu, tCu + 0.25)} color={K.ambar} s={1.15} />
      </Cam>
      <Fuente x={540} y={1490} texto="USDA" k={prog(t, tKi - 0.2, tKi + 0.1)} />
      <Vineta />
    </>
  );
};

// ── e4 · Al microscopio: las células de la papa se llenan de agua; la lente baja al estómago de Calu, que se llena ──
const CELDAS: P[] = (() => {
  const out: P[] = [];
  for (let r = -5; r <= 5; r++) for (let q = -5; q <= 5; q++) { const p = {x: 540 + q * 124 + (Math.abs(r) % 2) * 62, y: 930 + r * 108}; if (Math.hypot(p.x - 540, p.y - 930) < 520) out.push(p); }
  return out;
})();
const EscAgua: React.FC<E> = ({t, d, c, f}) => {
  const tCasi = c('casi'), tAgua = c('agua'), tOc = c('ocupa'), tMu = c('mucho'), tSi = c('sitio'), tEst = c('estómago');
  const baja = ease(prog(t, tOc - 0.3, tOc + 0.2));
  const R = lerp(440, 60, baja), cen = lerpP({x: 540, y: 930}, {x: 424, y: 1010}, baja);
  const llena = lerp(0.18, 0.95, easeOut(prog(t, tOc, tSi + 0.35)));
  const estira = 1 + 0.2 * ease(prog(t, tMu - 0.1, tSi + 0.3)) + golpe(t, tEst, 0.3) * 0.04;
  const satis = prog(t, tEst - 0.2, tEst + 0.1);
  return (
    <>
      <PhDefs />
      {baja > 0 ? (
        <Cam z={lerp(1.6, 1.3, baja) * lerp(1, 1.04, prog(t, tOc, d))} fx={lerp(430, 470, baja)} fy={lerp(1010, 960, baja)}>
          <Cocina t={t} mesa={1640} />
          <g transform="translate(420 1650) scale(1.12)">
            <CaluCuerpo frame={f} rayos={0.72} manoD={{x: 170 + Math.sin(t * 9) * 8 * satis, y: -490}} manoI={{x: -150, y: -560 + Math.sin(t * 6) * 10}} boca={satis > 0.5 ? 'feliz' : 'sonrisa'} ojos={satis > 0.5 ? 'cerrados' : 'abiertos'} cejas={0.3} cabeza={-4 * satis} mira={{x: 0, y: 0.8}} />
            <path d="M0 -762 C2 -720 18 -700 24 -670" stroke={K.rosa} strokeWidth={18} fill="none" strokeLinecap="round" opacity={0.9} />
            <Estomago x={-6} y={-548} s={0.5} nivel={llena} t={t} id="phE4" tipo="papa" estira={estira} />
          </g>
        </Cam>
      ) : null}
      {R > 61 ? (
        <g opacity={1 - prog(baja, 0.75, 1)}>
          {baja < 0.05 ? <rect x={0} y={0} width={1080} height={1920} fill="#0B1F17" /> : null}
          {baja < 0.05 ? Array.from({length: 8}, (_, i) => <circle key={i} cx={540} cy={930} r={470 + i * 70} fill="none" stroke={K.menta} strokeOpacity={0.05} strokeWidth={14} />) : null}
          <clipPath id="phLente"><circle cx={cen.x} cy={cen.y} r={R} /></clipPath>
          <g clipPath="url(#phLente)">
            <rect x={0} y={0} width={1080} height={1920} fill="url(#phMicro)" />
            <g transform={`translate(${cen.x} ${cen.y}) scale(${R / 440}) translate(-540 -930)`}>
              <g transform={`translate(540 930) scale(${lerp(1, 0.9, prog(t, 0, d))}) translate(-540 -930) translate(${Math.sin(t * 0.8) * 14} ${-t * 12})`}>
                {CELDAS.map((p, i) => {
                  const pts = Array.from({length: 6}, (_, k) => { const a = (k * Math.PI) / 3 + Math.PI / 6, rr = 64 + (rnd(i * 6 + k, 2) - 0.5) * 10; return `${p.x + Math.cos(a) * rr},${p.y + Math.sin(a) * rr}`; }).join(' ');
                  const w = ease(prog(t, tCasi - 0.25 + rnd(i, 3) * 0.35, tAgua + rnd(i, 4) * 0.2));
                  return (
                    <g key={i}>
                      <polygon points={pts} fill="#FFF3CC" stroke="#B88E3A" strokeWidth={9} strokeLinejoin="round" />
                      {w > 0 ? <circle cx={p.x} cy={p.y} r={54 * w + Math.sin(t * 5 + i) * 2} fill="#56BEEB" opacity={0.85} /> : null}
                      {w > 0 ? <path d={`M${p.x - 26 * w} ${p.y - 22 * w} Q${p.x - 6 * w} ${p.y - 40 * w} ${p.x + 18 * w} ${p.y - 30 * w}`} stroke="#fff" strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.7} /> : null}
                      <ellipse cx={p.x - 18 + rnd(i) * 10} cy={p.y + 16} rx={14} ry={10} fill="#FFFDF2" stroke="#D8C080" strokeWidth={3} />
                      <ellipse cx={p.x + 20} cy={p.y + 4 - rnd(i, 5) * 20} rx={10} ry={8} fill="#FFFDF2" stroke="#D8C080" strokeWidth={3} />
                    </g>
                  );
                })}
              </g>
            </g>
          </g>
          <circle cx={cen.x} cy={cen.y} r={R + 18} fill="none" stroke={K.linea} strokeWidth={40} />
          <circle cx={cen.x} cy={cen.y} r={R + 18} fill="none" stroke="#5E6B70" strokeWidth={22} />
          <circle cx={cen.x} cy={cen.y} r={R + 6} fill="none" stroke={K.menta} strokeWidth={5} opacity={0.6} />
          <path d={`M${cen.x - R * 0.7} ${cen.y - R * 0.5} A${R * 0.86} ${R * 0.86} 0 0 1 ${cen.x - R * 0.1} ${cen.y - R * 0.84}`} stroke="#fff" strokeWidth={14} fill="none" strokeLinecap="round" opacity={0.35} />
        </g>
      ) : null}
      <g opacity={1 - baja}>
        <Chip x={540} y={1460} texto="77 g DE AGUA" k={prog(t, tAgua - 0.1, tAgua + 0.15)} color="#56BEEB" s={1.3} />
        <Txt x={540} y={1540} s={40} c={K.crema} o={prog(t, tAgua, tAgua + 0.2)}>en cada 100 g</Txt>
        <Fuente x={540} y={468} texto="USDA" k={prog(t, 0.1, 0.4)} />
      </g>
      {baja > 0.5 ? (
        <g transform={`translate(870 980) scale(${back(prog(t, tOc + 0.05, tOc + 0.35))})`}>
          <rect x={-62} y={-300} width={124} height={600} rx={62} fill="#06130E" opacity={0.85} stroke={K.menta} strokeWidth={6} />
          <rect x={-42} y={lerp(280, -280, llena)} width={84} height={lerp(0, 560, llena)} rx={40} fill={K.menta} />
          {[1, 2, 3, 4].map((i) => <line key={i} x1={-42} x2={-14} y1={280 - i * 112} y2={280 - i * 112} stroke={K.crema} strokeWidth={5} opacity={0.6} />)}
          <Txt x={0} y={-330} s={44} c={llena > 0.9 ? K.menta : K.crema}>LLENO</Txt>
        </g>
      ) : null}
      <Vineta />
    </>
  );
};

// ── e5 · El gráfico: pan 100, croissant 47 y la papa que apila tres panes y rompe el techo ──
const BASE = 1330, U = 1.5;
const EscTriple: React.FC<E> = ({t, d, c}) => {
  const tR = c('resultado'), tLl = c('llenó'), tTr = c('triple'), tPan = c('pan');
  const hPan = 100 * easeOut(prog(t, tR, tR + 0.5)), hCr = 47 * easeOut(prog(t, tR + 0.25, tR + 0.7));
  const hPa = 323 * ease(prog(t, tLl - 0.1, tTr + 0.45));
  const techo = 905, rompe = BASE - hPa * U < techo;
  const tRompe = tLl - 0.1 + 0.62 * (tTr + 0.55 - tLl);
  const gR = golpe(t, tRompe, 0.4);
  const gPan = golpe(t, tPan, 0.4);
  const bar = (x: number, h: number, fill: string, w = 170) => <g><rect x={x - w / 2} y={BASE - h * U} width={w} height={h * U} rx={24} fill={fill} stroke={K.linea} strokeWidth={8} /><rect x={x - w / 2 + 18} y={BASE - h * U + 16} width={18} height={Math.max(0, h * U - 32)} rx={9} fill="#fff" opacity={0.3} /></g>;
  return (
    <>
      <PhDefs />
      <Cam z={lerp(1.12, 1, easeOut(prog(t, 0, 0.3))) + gR * 0.03} fx={540 + Math.sin(t * 90) * 12 * gR} fy={1000 + Math.cos(t * 70) * 10 * gR}>
        <Estudio t={t} />
        <rect x={80} y={techo} width={920} height={600} rx={40} fill="#06130E" opacity={0.82} />
        <path d={`M80 ${techo + 40} Q80 ${techo} 120 ${techo} L960 ${techo} Q1000 ${techo} 1000 ${techo + 40}`} stroke={rompe ? K.coral : K.menta} strokeWidth={8} fill="none" opacity={0.8} strokeDasharray={rompe ? '60 30' : undefined} />
        {[1, 2].map((i) => <line key={i} x1={110} x2={970} y1={BASE - i * 100 * U} y2={BASE - i * 100 * U} stroke="#fff" strokeOpacity={0.1} strokeWidth={3} />)}
        <line x1={100} x2={980} y1={BASE} y2={BASE} stroke={K.crema} strokeWidth={6} />
        {bar(210, hPan, 'url(#phBarraC)')}
        {bar(430, hCr, '#E6A845')}
        {bar(820, hPa, 'url(#phBarra)')}
        {[0, 1, 2].map((k) => {
          const ts = tTr - 0.05 + k * 0.17, q = ease(prog(t, ts, ts + 0.32));
          if (q <= 0) return null;
          const x = lerp(210, 640, q), y = lerp(BASE - 150, BASE - 150 * (k + 1), q) - Math.sin(q * Math.PI) * 160;
          return (
            <g key={k} transform={`translate(${x} ${y})`}>
              <rect x={-55} y={0} width={110} height={150} rx={16} fill={K.crema} opacity={0.18} stroke={K.crema} strokeWidth={6} strokeDasharray="18 12" />
              <Txt x={0} y={92} s={46} c={K.crema}>{`×${k + 1}`}</Txt>
            </g>
          );
        })}
        <g transform={`translate(210 ${BASE - hPan * U - 52}) scale(${1.3 * (1 + gPan * 0.25)})`}><Comida tipo={2} /></g>
        <g transform={`translate(430 ${BASE - hCr * U - 40})`}><Croissant x={0} y={0} s={0.62} /></g>
        <g transform={`translate(820 ${BASE - hPa * U - 70})`}><Papa x={0} y={0} s={1.1} r={-8} cara="feliz" /></g>
        {gR > 0 ? Array.from({length: 10}, (_, i) => <path key={i} d="M-14 -8 L12 -12 L16 8 L-10 12 Z" transform={`translate(${820 + (rnd(i) - 0.5) * 300 * (1 - gR)} ${techo - (1 - gR) * 200 * rnd(i, 2)}) rotate(${i * 50})`} fill={K.menta} opacity={gR} />) : null}
        <Txt x={210} y={BASE + 62} s={50} c={K.crema}>{Math.round(hPan)}</Txt>
        <Txt x={430} y={BASE + 62} s={50} c={K.crema}>{Math.round(hCr)}</Txt>
        <Txt x={820} y={BASE + 62} s={56} c={K.ambar}>{Math.round(hPa)}</Txt>
        <Txt x={210} y={BASE + 110} s={34} c={K.crema} w={700} o={0.8}>pan blanco</Txt>
        <Txt x={430} y={BASE + 110} s={34} c={K.crema} w={700} o={0.8}>croissant</Txt>
        <Txt x={820} y={BASE + 110} s={34} c={K.ambar} w={700}>papa hervida</Txt>
      </Cam>
      <Fuente x={540} y={468} texto="Holt et al., 1995" k={prog(t, 0.1, 0.4)} />
      <Vineta />
    </>
  );
};

// ── e6 · No es la papa: la cámara viaja a la freidora y a lo que le echas encima ──
const EscFreidora: React.FC<E> = ({t, d, c}) => {
  const tNo = c('no'), tPa = c('papa'), tEs = c('es', 1), tFr = c('freidora'), tEc = c('echas');
  const pan = ease(prog(t, tEs - 0.3, tFr + 0.25));
  const cesta = ease(prog(t, tFr + 0.15, tEc - 0.1));
  const salsa = prog(t, tEc - 0.1, d - 0.1);
  const bote = golpe(t, tPa, 0.35);
  return (
    <>
      <PhDefs />
      <Cam z={lerp(1.15, 1.08, pan) * lerp(1.1, 1, easeOut(prog(t, 0, 0.3)))} fx={lerp(360, 1310, pan)} fy={lerp(1080, 1020, pan)}>
        <Cocina t={t} mesa={1330} />
        <Plato x={340} y={1330} s={1.1} />
        <Papa x={340} y={1150 - bote * 40} s={2.3 * (1 + bote * 0.06)} r={-6 + Math.sin(t * 3) * 3} cara={t > tEs ? 'guino' : 'feliz'} mira={pan} />
        <Chip x={340} y={720} texto="NO ES LA PAPA" k={prog(t, tNo, tNo + 0.25)} color={K.menta} s={1.25} />
        <g transform="translate(1310 1010)">
          <Freidora t={t} cesta={cesta} luz={prog(t, tFr - 0.1, tFr)} salsa={salsa} />
        </g>
        {t > tFr ? <ellipse cx={1310} cy={1010} rx={330} ry={90} fill={K.ambar} opacity={0.12 + 0.08 * Math.sin(t * 12)} /> : null}
        <Chip x={1310} y={600} texto="ES ESTO" k={prog(t, tEs, tEs + 0.25)} color={K.coral} tinta="#fff" s={1.25} />
      </Cam>
      <Vineta />
    </>
  );
};

// ── e7 · Mándaselo: la miniatura sale del móvil de Calu y llega a quien dejó las papas por miedo ──
const Amiga: React.FC<{t: number; miedo: number; movil: number; id: string}> = ({t, miedo, movil, id}) => {
  const tb = Math.sin(t * 55) * 5 * miedo;
  return (
    <g transform={`translate(${780 + tb} ${-miedo * 10})`}>
      <path d="M-180 1420 L-160 1130 Q-150 1060 -84 1050 L84 1050 Q150 1060 160 1130 L180 1420 Z" fill="#8E6BC4" stroke={K.linea} strokeWidth={9} strokeLinejoin="round" />
      <path d="M-44 1052 Q0 1094 44 1052" fill="#6E4FA2" stroke={K.linea} strokeWidth={6} />
      <rect x={-28} y={985} width={56} height={76} rx={16} fill="#A86E4A" stroke={K.linea} strokeWidth={7} />
      <circle cx={6} cy={752} r={58} fill="#2A1A12" stroke={K.linea} strokeWidth={8} />
      <ellipse cx={0} cy={890} rx={114} ry={124} fill="#C68A62" stroke={K.linea} strokeWidth={9} />
      <path d="M-114 884 C-124 780 -52 762 0 764 C62 762 126 792 114 884 C92 832 42 814 0 817 C-52 814 -96 842 -114 884 Z" fill="#2A1A12" stroke={K.linea} strokeWidth={7} strokeLinejoin="round" />
      <ellipse cx={-40} cy={900} rx={16} ry={20 + miedo * 6} fill="#fff" stroke={K.linea} strokeWidth={6} />
      <ellipse cx={40} cy={900} rx={16} ry={20 + miedo * 6} fill="#fff" stroke={K.linea} strokeWidth={6} />
      <circle cx={-40 - 8 * (1 - movil * 0.5)} cy={906} r={8 - miedo * 2} fill={K.linea} />
      <circle cx={40 - 8 * (1 - movil * 0.5)} cy={906} r={8 - miedo * 2} fill={K.linea} />
      <path d={`M-62 ${862 - miedo * 14} L-20 ${866 - miedo * 4}`} stroke={K.linea} strokeWidth={8} strokeLinecap="round" />
      <path d={`M62 ${862 - miedo * 14} L20 ${866 - miedo * 4}`} stroke={K.linea} strokeWidth={8} strokeLinecap="round" />
      {miedo > 0.4 ? <path d="M-26 962 q6 -10 13 0 q6 10 13 0 q6 -10 13 0 q6 10 13 0" stroke={K.linea} strokeWidth={6} fill="none" strokeLinecap="round" /> : <path d="M-22 960 Q0 950 22 960" stroke={K.linea} strokeWidth={7} fill="none" strokeLinecap="round" />}
      {miedo > 0 ? <path d="M0 -18 C10 -4 12 6 0 12 C-12 6 -10 -4 0 -18 Z" transform={`translate(112 ${840 + (t * 60) % 40}) scale(${1.6 * miedo})`} fill="#9BE3F7" stroke={K.linea} strokeWidth={4} /> : null}
      <circle cx={-70} cy={940} r={14} fill="#E9735A" opacity={0.4} /><circle cx={70} cy={940} r={14} fill="#E9735A" opacity={0.4} />
      <line x1={-140} y1={1130} x2={-150} y2={1060 - movil * 20} stroke={K.linea} strokeWidth={58} strokeLinecap="round" />
      <line x1={-140} y1={1130} x2={-150} y2={1060 - movil * 20} stroke="#8E6BC4" strokeWidth={42} strokeLinecap="round" />
      <g transform={`translate(-150 ${990 - movil * 20}) rotate(-8)`}>
        <Movil w={84} h={150} id={id} brillo={movil}>
          <rect x={-50} y={-80} width={100} height={160} fill={movil > 0 ? '#1C4A3A' : '#0A1612'} />
          {movil > 0 ? <g transform={`scale(${back(movil)})`}><circle r={22} fill={K.ambar} stroke={K.linea} strokeWidth={4} /><Txt x={0} y={10} s={28} c={K.linea}>1</Txt></g> : null}
        </Movil>
      </g>
      <circle cx={-150} cy={1062 - movil * 20} r={30} fill="#C68A62" stroke={K.linea} strokeWidth={7} />
    </g>
  );
};
const EscEnvia: React.FC<E> = ({t, d, c}) => {
  const tM = c('mándaselo'), tQ = c('quien'), tPa = c('papas'), tMi = c('miedo');
  const vuela = ease(prog(t, tM + 0.05, tQ + 0.2));
  const A = {x: 250, y: 1150}, C = {x: 470, y: 520}, B = {x: 630, y: 990};
  const u = vuela, pm = {x: (1 - u) * (1 - u) * A.x + 2 * (1 - u) * u * C.x + u * u * B.x, y: (1 - u) * (1 - u) * A.y + 2 * (1 - u) * u * C.y + u * u * B.y};
  const llega = prog(t, tQ + 0.15, tQ + 0.35);
  const miedo = ease(prog(t, tPa - 0.1, tMi + 0.1));
  return (
    <>
      <PhDefs />
      <Cam z={lerp(1.12, 1, easeOut(prog(t, 0, 0.3))) * lerp(1, 1.05, prog(t, 0.3, d))} fx={540} fy={1000}>
        <rect x={-600} y={-600} width={2280} height={3120} fill="url(#phCuarto)" />
        <rect x={560} y={430} width={300} height={220} rx={16} fill="#2A1C40" stroke="#8E6BC4" strokeWidth={6} opacity={0.8} />
        <circle cx={790} cy={480} r={26} fill={K.crema} opacity={0.6} />
        <Amiga t={t} miedo={miedo} movil={llega} id="phMovA" />
        <rect x={-600} y={1300} width={2280} height={800} fill="url(#phMesa)" />
        <line x1={-600} x2={1700} y1={1300} y2={1300} stroke={K.linea} strokeWidth={6} />
        <Bol x={850} y={1260} s={0.7}>
          {Array.from({length: 7}, (_, i) => <path key={i} d="M-30 0 C-20 -30 20 -30 30 0 C10 -8 -10 -8 -30 0 Z" transform={`translate(${-60 + i * 20} ${-6 - (i % 3) * 10}) rotate(${(i - 3) * 14})`} fill={i % 2 ? '#7CC36A' : '#4E9A48'} stroke={K.linea} strokeWidth={4} />)}
        </Bol>
        <Plato x={600} y={1320} s={0.55} />
        <g transform={`translate(${600 + 30 * miedo} 1290)`}><Papa x={0} y={0} s={0.7 * (1 + golpe(t, tPa, 0.3) * 0.15)} r={Math.sin(t * 40) * 6 * miedo} /></g>
        {miedo > 0.3 ? [0, 1].map((i) => <Txt key={i} x={560 + i * 90} y={1180 - i * 20} s={70} c={K.coral} o={0.5 + 0.5 * Math.sin(t * 20 + i)}>!</Txt>) : null}
        <g transform="translate(250 1180) rotate(-10)">
          <path d="M-240 520 L-130 160 Q-110 120 -60 140 L60 200 L-20 560 Z" fill={K.camiseta} stroke={K.linea} strokeWidth={9} strokeLinejoin="round" />
          <Movil w={250} h={450} id="phMovC" brillo={golpe(t, tM, 0.5)}>
            <Miniatura t={t} id="phMiniC" />
          </Movil>
          <circle cx={-118} cy={120} r={52} fill={K.piel} stroke={K.linea} strokeWidth={8} />
          <circle cx={128} cy={60} r={40} fill={K.piel} stroke={K.linea} strokeWidth={8} />
        </g>
        {vuela > 0 && vuela < 1 ? (
          <g>
            {[1, 2, 3, 4, 5].map((i) => { const uu = Math.max(0, u - i * 0.05); const pp = {x: (1 - uu) * (1 - uu) * A.x + 2 * (1 - uu) * uu * C.x + uu * uu * B.x, y: (1 - uu) * (1 - uu) * A.y + 2 * (1 - uu) * uu * C.y + uu * uu * B.y}; return <circle key={i} cx={pp.x} cy={pp.y} r={14 - i * 2} fill={K.menta} opacity={0.7 - i * 0.12} />; })}
            <g transform={`translate(${pm.x} ${pm.y}) rotate(${Math.sin(u * Math.PI) * -18}) scale(${lerp(0.95, 0.35, u)})`}>
              <rect x={-110} y={-190} width={220} height={380} rx={26} fill={K.linea} />
              <clipPath id="phMiniV"><rect x={-100} y={-180} width={200} height={360} rx={20} /></clipPath>
              <g clipPath="url(#phMiniV)"><g transform="scale(0.5)"><Miniatura t={t} id="phMiniV2" /></g></g>
            </g>
          </g>
        ) : null}
      </Cam>
      <Chip x={540} y={1480} texto="DEJÓ LAS PAPAS" k={prog(t, tPa - 0.1, tPa + 0.15)} color={K.ambar} s={1.2} />
      <Vineta />
    </>
  );
};

// ── e8 · La regla: Calu echa la papa con piel a la olla y mide el aceite con una cuchara ──
const Botella: React.FC<{r: number}> = ({r}) => (
  <g transform={`rotate(${r})`}>
    <path d="M-34 90 L-34 -30 Q-34 -60 -14 -76 L-14 -118 L14 -118 L14 -76 Q34 -60 34 -30 L34 90 Q34 104 20 104 L-20 104 Q-34 104 -34 90 Z" fill="url(#phAceite)" stroke={K.linea} strokeWidth={7} strokeLinejoin="round" />
    <rect x={-18} y={-136} width={36} height={22} rx={6} fill={K.camisetaOsc} stroke={K.linea} strokeWidth={6} />
    <rect x={-26} y={0} width={52} height={50} rx={8} fill={K.crema} opacity={0.9} />
    <path d="M-12 12 Q0 40 12 12" stroke={K.camiseta} strokeWidth={6} fill="none" />
    <path d="M-20 -30 L-20 80" stroke="#fff" strokeWidth={8} opacity={0.4} strokeLinecap="round" />
  </g>
);
const Cuchara: React.FC<{r: number; aceite: number}> = ({r, aceite}) => (
  <g transform={`rotate(${r})`}>
    <line x1={-30} y1={6} x2={52} y2={-2} stroke={K.linea} strokeWidth={20} strokeLinecap="round" />
    <line x1={-30} y1={6} x2={52} y2={-2} stroke="#D6DEE1" strokeWidth={10} strokeLinecap="round" />
    <ellipse cx={90} cy={-6} rx={42} ry={20} fill="#D6DEE1" stroke={K.linea} strokeWidth={7} />
    {aceite > 0 ? <ellipse cx={90} cy={-8} rx={34 * aceite} ry={13 * aceite} fill="url(#phAceite)" /> : null}
  </g>
);
const EscRegla: React.FC<E> = ({t, d, c, f}) => {
  const tHi = c('hiérvela'), tPi = c('piel'), tMi = c('mide'), tAc = c('aceite'), tCu = c('cuchara');
  const tSuelta = tHi + 0.2;
  const aMano = ease(prog(t, tPi + 0.15, tMi - 0.05));
  const manoI = lerpP({x: -300, y: -566}, {x: -110, y: -450}, aMano);
  const vierte = ease(prog(t, tMi - 0.15, tMi + 0.15)) * (1 - ease(prog(t, tCu + 0.05, tCu + 0.3)));
  const manoD = lerpP({x: 158, y: -415}, {x: 110, y: -600}, ease(prog(t, tMi - 0.4, tMi - 0.1)));
  const rb = lerp(0, -115, vierte);
  const aceite = ease(prog(t, tAc - 0.3, tCu));
  const tumba = ease(prog(t, tCu + 0.2, tCu + 0.45));
  const rad = (rb * Math.PI) / 180, boca = {x: manoD.x + 136 * Math.sin(rad), y: manoD.y - 136 * Math.cos(rad)};
  const bowl = {x: manoI.x + 90, y: manoI.y - 6};
  const caida = prog(t, tSuelta, tSuelta + 0.22);
  const gota = prog(t, tCu + 0.3, tCu + 0.55);
  return (
    <>
      <PhDefs />
      <Cam z={lerp(1.35, 1.25, easeOut(prog(t, 0, 0.35))) * lerp(1, 1.04, prog(t, 0.35, d))} fx={lerp(470, 560, ease(prog(t, tPi, tMi)))} fy={1060}>
        <Cocina t={t} mesa={1330} />
        <g transform="translate(250 1252) scale(0.52)">
          <OllaPapa t={t + 1} py={caida > 0 ? lerp(-330, 60, easeIn(caida)) + (caida >= 1 ? Math.sin(t * 5) * 6 : 0) : -900} ps={caida > 0 ? 1.0 : 0} pr={t * 50} imp={t - tSuelta - 0.2} id="phR" />
        </g>
        <g transform="translate(560 1700) scale(1.05)">
          <CaluCuerpo frame={f} manoI={manoI} manoD={manoD} cabeza={lerp(-6, 4, aMano)} mira={{x: aMano > 0.5 ? -0.2 : -0.9, y: 0.8}} boca={tumba > 0.5 ? 'feliz' : 'sonrisa'} cejas={0.3}
            enManoI={t < tSuelta ? <Papa x={0} y={-30} s={0.62} r={-10} /> : aMano > 0.6 ? <Cuchara r={lerp(0, 40, tumba)} aceite={aceite * (1 - gota)} /> : undefined}
            enManoD={manoD.y < -500 ? <Botella r={rb} /> : undefined} />
          {vierte > 0.6 && aceite < 1 ? <path d={`M${boca.x} ${boca.y} Q${boca.x - 6} ${(boca.y + bowl.y) / 2} ${bowl.x} ${bowl.y}`} stroke="#F3CF4A" strokeWidth={10} fill="none" strokeLinecap="round" /> : null}
        </g>
        <Plato x={600} y={1346} s={0.95} />
        <g transform="translate(600 1300)">
          <path d="M-120 10 C-126 -40 -84 -66 -40 -62 C-20 -60 -8 -50 -6 -30 L-6 20 C-40 32 -100 30 -120 10 Z" fill="url(#phPapa)" stroke={K.linea} strokeWidth={7} />
          <ellipse cx={-62} cy={-22} rx={46} ry={30} fill="url(#phPulpa)" stroke="#B88E3A" strokeWidth={5} />
          <path d="M120 10 C126 -40 84 -66 40 -62 C20 -60 8 -50 6 -30 L6 20 C40 32 100 30 120 10 Z" fill="url(#phPapa)" stroke={K.linea} strokeWidth={7} />
          <ellipse cx={62} cy={-22} rx={46} ry={30} fill="url(#phPulpa)" stroke="#B88E3A" strokeWidth={5} />
          {gota > 0 ? <ellipse cx={-40} cy={-24} rx={30 * gota} ry={12 * gota} fill="#F3CF4A" opacity={0.85} /> : null}
          <Vapor x={0} y={-70} t={t} n={3} s={0.9} />
        </g>
        <Chip x={250} y={900} texto="CON PIEL" k={prog(t, tPi - 0.1, tPi + 0.15) * (1 - prog(t, tMi - 0.2, tMi))} color={K.ambar} s={1.1} />
        <Chip x={400} y={890} texto="1 CUCHARADA" k={prog(t, tCu - 0.1, tCu + 0.15)} color={K.menta} s={1.1} />
      </Cam>
      <Vineta />
    </>
  );
};

// ── e9 · El problema: Calu con la papa en la mano, sin saber qué cocinar; la freidora le guiña ──
const EscDuda: React.FC<E> = ({t, d, c, f}) => {
  const tDi = c('difícil'), tSa = c('saber'), tCo = c('cocinar'), tSin = c('sin'), tFr = c('freírla');
  const nube = prog(t, tSa - 0.1, tSa + 0.2);
  const guino = golpe(t, tFr, 0.5);
  const movil = ease(prog(t, tFr + 0.15, tFr + 0.45));
  const zf = easeIn(prog(t, d - 0.35, d));
  const mano: P = lerpP({x: -120, y: -905 + Math.sin(t * 14) * 10}, {x: -40, y: -600}, movil);
  const PL = ['#7CC36A', '#E6A845', K.coral, '#F3D483'];
  const idx = Math.floor(Math.max(0, t - tSa) / 0.3) % 4;
  return (
    <>
      <PhDefs />
      <Cam z={lerp(1.12, 1, easeOut(prog(t, 0, 0.3))) * lerp(1, 4.5, zf)} fx={lerp(540, 360, zf)} fy={lerp(1000, 1100, zf)}>
        <Cocina t={t} mesa={1420} luces={zf < 0.02} />
        <g transform="translate(800 1270) scale(0.62)">
          <Freidora t={t} cesta={0} luz={0.4 + 0.6 * Math.max(guino, Math.sin(t * 6) > 0.6 ? 1 : 0)} />
          <ellipse cx={0} cy={0} rx={300} ry={90} fill={K.ambar} opacity={0.1 + guino * 0.3} />
        </g>
        {guino > 0 ? Array.from({length: 6}, (_, i) => <circle key={i} cx={800 + (rnd(i) - 0.5) * 260} cy={1270 - (1 - guino) * 220 - rnd(i, 2) * 40} r={10 + rnd(i, 3) * 10} fill="none" stroke="#FFE9A0" strokeWidth={5} opacity={guino} />) : null}
        <g transform="translate(400 1700)">
          <CaluCuerpo frame={f} manoI={mano} manoD={{x: 210, y: -640}} cabeza={6 - movil * 6} boca={movil > 0.5 ? 'sonrisa' : 'seria'} cejas={movil > 0.5 ? 0.4 : -0.7} mira={{x: t > tSin ? 0.9 : -0.4, y: t > tSin ? 0.3 : -0.8}}
            enManoD={<Papa x={0} y={-50} s={0.6} r={10} cara="feliz" mira={-1} />}
            enManoI={movil > 0.1 ? <g transform={`scale(${back(movil)})`}><Movil w={110} h={200} id="phMovD" brillo={movil}><rect x={-60} y={-110} width={120} height={220} fill={K.crema} /><rect x={-55} y={-100} width={110} height={44} fill={K.camiseta} /><g transform="translate(0 20)"><Brote c={K.camiseta} s={0.9} /></g></Movil></g> : undefined} />
        </g>
        {nube > 0 ? (
          <g transform={`translate(330 600) scale(${back(nube) * (1 - movil)})`}>
            <circle cx={70} cy={270} r={18} fill={K.crema} stroke={K.linea} strokeWidth={6} />
            <circle cx={40} cy={200} r={28} fill={K.crema} stroke={K.linea} strokeWidth={6} />
            <path d="M-210 40 C-250 -30 -170 -100 -100 -80 C-70 -140 40 -140 70 -86 C140 -110 220 -50 190 20 C240 70 180 140 110 120 C70 170 -40 170 -80 120 C-160 150 -250 110 -210 40 Z" fill={K.crema} stroke={K.linea} strokeWidth={8} />
            <g transform={`translate(-60 20) scale(${1 + golpe(t, tSa + idx * 0.3, 0.2) * 0.15})`} opacity={0.75}>
              <ellipse rx={80} ry={30} fill="#fff" stroke="#9AA59E" strokeWidth={6} strokeDasharray="12 10" />
              <ellipse cx={0} cy={-14} rx={50} ry={26} fill={PL[idx]} opacity={0.6} />
            </g>
            <Txt x={110} y={50} s={130} c={K.ambar}>?</Txt>
          </g>
        ) : null}
        {t > tDi && t < tCo + 0.6 ? <Txt x={160} y={1000} s={90} c={K.ambar} o={0.5 + 0.5 * Math.sin(t * 10)}>?</Txt> : null}
      </Cam>
      <Vineta />
    </>
  );
};

// ── e10 · Caluru: dentro del móvil, la receta de papa sin freír con las cantidades exactas ──
const PlatoReceta: React.FC<{t: number}> = ({t}) => (
  <g>
    <circle r={150} fill="#F4F1E8" stroke={K.linea} strokeWidth={7} />
    <circle r={118} fill="#E6E1D2" />
    {[[-50, -30, 0], [40, -50, 40], [-10, 40, -20]].map(([x, y, r], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${r})`}><ellipse rx={44} ry={32} fill="url(#phPapa)" stroke={K.linea} strokeWidth={5} /><ellipse rx={34} ry={22} fill="url(#phPulpa)" /></g>)}
    {[[60, 30], [70, 70]].map(([x, y], i) => <g key={i} transform={`translate(${x} ${y})`}><ellipse rx={30} ry={22} fill="#fff" stroke={K.linea} strokeWidth={5} /><circle r={12} fill={K.ambar} /></g>)}
    {[[-80, 50], [-60, 80], [-100, 20]].map(([x, y], i) => <g key={i} transform={`translate(${x} ${y})`}><rect x={-5} y={0} width={10} height={22} fill="#5E9A3C" /><circle cx={-10} cy={-4} r={13} fill="#4E9A48" stroke={K.linea} strokeWidth={4} /><circle cx={8} cy={-8} r={13} fill="#5DBB63" stroke={K.linea} strokeWidth={4} /><circle cx={0} cy={-18} r={12} fill="#4E9A48" stroke={K.linea} strokeWidth={4} /></g>)}
    <path d="M-70 -70 Q0 -90 60 -60" stroke="#F3CF4A" strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.8} />
    <Vapor x={0} y={-60} t={t} n={3} s={0.8} />
  </g>
);
const ING = [['Papa con piel', '250 g'], ['Huevo', '2'], ['Brócoli', '150 g'], ['Aceite de oliva', '1 cda']];
const EscApp: React.FC<E> = ({t, d, c}) => {
  const tK = c('caluru'), tRe = c('recetas'), tCo = c('comida'), tRea = c('real'), tCa = c('cantidades'), tEx = c('exactas');
  const abre = ease(prog(t, tCo - 0.1, tCo + 0.3));
  const scroll = lerp(420, 0, easeOut(prog(t, 0.05, tRe + 0.3)));
  const toque = golpe(t, tCo - 0.12, 0.3);
  const RECETAS = ['Lentejas con verduras', 'Papa, huevo y brócoli', 'Pescado al horno'];
  return (
    <>
      <PhDefs />
      <Cam z={lerp(1.5, 1, easeOut(prog(t, 0, 0.4))) * lerp(1, 1.04, prog(t, 0.4, d))} fx={540} fy={930}>
        <Estudio t={t} />
        <g transform="translate(540 930) rotate(-2)">
          <Movil w={600} h={940} id="phMovApp">
            <rect x={-320} y={-480} width={640} height={960} fill={K.crema} />
            <rect x={-320} y={-480} width={640} height={150} fill={K.camiseta} />
            <g transform="translate(-230 -392)"><Brote s={0.8} /></g>
            <Txt x={-180} y={-372} s={52} c="#fff" a="start">Caluru</Txt>
            <g transform="translate(190 -390)"><rect x={-90} y={-30} width={180} height={60} rx={30} fill={K.ambar} stroke={K.linea} strokeWidth={5} /><Txt x={0} y={12} s={32} c={K.linea}>Recetas</Txt></g>
            {abre < 1 ? (
              <g opacity={1 - abre} transform={`translate(0 ${scroll})`}>
                {RECETAS.map((r, i) => {
                  const sel = i === 1 && t > tRe;
                  return (
                    <g key={i} transform={`translate(0 ${-240 + i * 210}) scale(${sel ? 1 + toque * 0.05 : 1})`}>
                      <rect x={-270} y={-85} width={540} height={170} rx={30} fill="#fff" stroke={sel ? K.ambar : K.linea} strokeWidth={sel ? 10 : 5} />
                      <g transform="translate(-185 0) scale(0.45)">{i === 1 ? <PlatoReceta t={t} /> : <g><circle r={150} fill="#F4F1E8" stroke={K.linea} strokeWidth={10} /><circle r={100} fill={i === 0 ? '#B5652B' : '#F59A7A'} opacity={0.8} /></g>}</g>
                      <Txt x={-100} y={-10} s={34} c={K.linea} a="start">{r}</Txt>
                      <Txt x={-100} y={40} s={28} c="#6B7C72" a="start" w={600}>comida real</Txt>
                    </g>
                  );
                })}
              </g>
            ) : null}
            {abre > 0 ? (
              <g opacity={abre} transform={`translate(0 ${(1 - abre) * 200})`}>
                <g transform={`translate(0 -170) scale(${0.9 + 0.1 * abre})`}><PlatoReceta t={t} /></g>
                <Txt x={0} y={40} s={44} c={K.linea}>Papa, huevo y brócoli</Txt>
                {ING.map(([nom, cant], i) => {
                  const q = easeOut(prog(t, tRea - 0.15 + i * 0.12, tRea + 0.15 + i * 0.12));
                  if (q <= 0) return null;
                  const hl = prog(t, tCa - 0.05 + i * 0.13, tCa + 0.1 + i * 0.13);
                  return (
                    <g key={i} transform={`translate(${(1 - q) * 640} ${110 + i * 82})`}>
                      <rect x={-270} y={-34} width={540} height={68} rx={20} fill="#fff" stroke={K.linea} strokeWidth={4} />
                      <Txt x={-245} y={12} s={32} c={K.linea} a="start" w={700}>{nom}</Txt>
                      <g transform={`translate(190 0) scale(${1 + golpe(t, tCa + 0.1 + i * 0.13, 0.25) * 0.25})`}>
                        <rect x={-66} y={-24} width={132} height={48} rx={24} fill={hl > 0 ? K.ambar : '#E6E1D2'} stroke={K.linea} strokeWidth={4} />
                        <Txt x={0} y={11} s={30} c={K.linea}>{cant}</Txt>
                      </g>
                    </g>
                  );
                })}
              </g>
            ) : null}
          </Movil>
        </g>
        {t > tCo - 0.35 && t < tCo + 0.25 ? <circle cx={540} cy={lerp(1500, 940, ease(prog(t, tCo - 0.35, tCo - 0.12)))} r={46} fill={K.piel} stroke={K.linea} strokeWidth={8} opacity={1 - prog(t, tCo + 0.05, tCo + 0.25)} /> : null}
        {toque > 0 ? <circle cx={540} cy={940} r={50 + (1 - toque) * 90} fill="none" stroke={K.ambar} strokeWidth={8} opacity={toque} /> : null}
        {t > tEx - 0.1 ? (
          <g transform={`translate(760 1330) rotate(-10) scale(${back(prog(t, tEx - 0.1, tEx + 0.15)) * (1 + golpe(t, tEx + 0.15, 0.3) * 0.15)})`}>
            <rect x={-170} y={-56} width={340} height={112} rx={24} fill={K.menta} stroke={K.linea} strokeWidth={9} />
            <Txt x={0} y={20} s={56} c={K.linea}>✓ EXACTAS</Txt>
          </g>
        ) : null}
        {t < tK + 0.4 ? <g transform={`translate(540 760) scale(${back(prog(t, tK - 0.1, tK + 0.15)) * (1 - prog(t, tK + 0.25, tK + 0.4))})`}><circle r={110} fill={K.camiseta} stroke={K.linea} strokeWidth={9} /><Brote s={1.8} /></g> : null}
      </Cam>
      <Vineta />
    </>
  );
};

// ── e11 · CTA: se escribe «APP» en un comentario, llega Caluru; la papa vuelve a caer en la olla (bucle) ──
const EscCTA: React.FC<E> = ({t, d, c, f}) => {
  const tIph = c('iphone'), tCom = c('comenta'), tApp = c('app'), tEnv = c('envío');
  const letras = t < tApp ? 0 : Math.min(3, 1 + Math.floor((t - tApp) / 0.1));
  const env = prog(t, tEnv - 0.15, tEnv + 0.25);
  const bucle = prog(t, d - 0.4, d - 0.28);
  const tt = t - d;
  return (
    <>
      <PhDefs />
      <Cam z={lerp(1.14, 1, easeOut(prog(t, 0, 0.3))) * lerp(1, 1.05, prog(t, 0.3, d))} fx={540} fy={980}>
        <Estudio t={t} />
        {t > tApp ? Array.from({length: 22}, (_, i) => { const q = ((t - tApp) * 0.7 + rnd(i)) % 1; return <rect key={i} x={rnd(i, 2) * 1080} y={460 + q * 1100} width={22} height={12} rx={4} fill={[K.ambar, K.menta, K.coral, '#fff'][i % 4]} transform={`rotate(${t * 300 + i * 40} ${rnd(i, 2) * 1080 + 11} ${466 + q * 1100})`} opacity={1 - q} />; }) : null}
        <g transform="translate(190 1780) scale(0.72)">
          <CaluCuerpo frame={f} manoD={{x: 200, y: -900 - golpe(t, tIph, 0.3) * 30}} manoI={{x: -170 + Math.sin(t * 8) * 20, y: -720}} boca={t > tApp ? 'feliz' : 'sonrisa'} cejas={0.5} mira={{x: 0.6, y: -0.8}} salto={golpe(t, tEnv + 0.25, 0.35) * 50} />
        </g>
        <g transform={`translate(540 680) scale(${back(prog(t, 0.05, 0.35)) * (1 + golpe(t, tCom, 0.3) * 0.06)})`}>
          <rect x={-420} y={-150} width={840} height={300} rx={50} fill="#0B1F17" stroke={K.menta} strokeWidth={6} />
          <Txt x={-390} y={-100} s={32} c={K.menta} a="start" w={700}>Comentarios</Txt>
          <circle cx={-300} cy={30} r={72} fill={K.crema} stroke={K.linea} strokeWidth={7} />
          <Papa x={-300} y={34} s={0.62} r={-8} cara="feliz" />
          {letras === 0 ? [0, 1, 2].map((i) => <circle key={i} cx={-130 + i * 54} cy={34 + Math.sin(t * 12 - i) * 10} r={15} fill="#8E9A90" />) : <Txt x={-180} y={84} s={150} c="#fff" a="start" ls={8}>{'APP'.slice(0, letras)}</Txt>}
          {letras > 0 && letras < 3 ? <rect x={-180 + letras * 112} y={-40} width={10} height={130} rx={5} fill={K.menta} /> : null}
          <g transform={`translate(330 40) scale(${1 + golpe(t, tApp + 0.35, 0.3) * 0.3})`}><circle r={52} fill={letras === 3 ? K.ambar : '#2A3A33'} stroke={K.linea} strokeWidth={6} /><path d="M-20 -22 L26 0 L-20 22 L-12 0 Z" fill={K.linea} /></g>
        </g>
        {env > 0 ? (
          <g transform={`translate(${lerp(1300, 600, easeOut(env))} 1000) rotate(${(1 - env) * 12}) scale(${0.95 * (1 + golpe(t, tEnv + 0.25, 0.25) * 0.08)})`}>
            <rect x={-260} y={-100} width={520} height={200} rx={48} fill={K.camiseta} stroke={K.linea} strokeWidth={10} />
            <rect x={-228} y={-68} width={136} height={136} rx={34} fill={K.crema} stroke={K.linea} strokeWidth={7} />
            <g transform="translate(-160 6)"><Brote c={K.camisetaOsc} s={1.2} /></g>
            <Txt x={-66} y={-4} s={64} c="#fff" a="start">Caluru</Txt>
            <Txt x={-66} y={48} s={32} c={K.crema} a="start" w={600}>para iPhone · ✓</Txt>
          </g>
        ) : null}
      </Cam>
      <Vineta />
      {bucle > 0 ? (
        <g opacity={bucle}>
          <Cam z={2.3} fx={770} fy={1190}>
            <Cocina t={tt} mesa={1500} luces={false} />
            <g transform="translate(770 1290) scale(0.82)">
              <OllaPapa t={tt + 2} py={papaY(tt)} pr={-18 + tt * 40} imp={tt + 0.14} id="phB" />
            </g>
          </Cam>
          <Vineta />
        </g>
      ) : null}
    </>
  );
};

export const tramos: Tramo[] = [
  {de: 0, a: 0, C: EscOlla}, {de: 1, a: 1, C: EscMismas}, {de: 2, a: 2, C: EscEstudio}, {de: 3, a: 3, C: EscBascula},
  {de: 4, a: 4, C: EscAgua}, {de: 5, a: 5, C: EscTriple}, {de: 6, a: 6, C: EscFreidora}, {de: 7, a: 7, C: EscEnvia},
  {de: 8, a: 8, C: EscRegla}, {de: 9, a: 9, C: EscDuda}, {de: 10, a: 10, C: EscApp}, {de: 11, a: 11, C: EscCTA},
];
