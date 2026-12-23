import React from 'react';
import {Cam, Fuente, Txt, back, clamp, ease, easeIn, easeOut, golpe, lerp, prog, rnd, E, P, Tramo} from '../base';
import {LuzDefs, Vol, G, Sombra, Vaho, Vin, Cara, Rot, blob, Boca} from '../luz';
import {Movil, PantallaPlan, TarjetaCaluru} from '../kit';

// Caldo de verduras en un taller de relojero: el tiempo es un personaje.
const TI = '#2A1710';
const pop = (t: number, t0: number, dur = 0.25) => back(prog(t, t0, t0 + dur));

const CbDefs: React.FC = () => (
  <defs>
    <Vol id="cbZan" b={14} s="#8A2E06" so={0.5} lo={0.45} e={0.6} ex={28} tex={['0.05', 1.6]} />
    <Vol id="cbMet" b={12} s="#3A0A06" so={0.55} lo={0.55} e={0.9} ex={42} />
    <Vol id="cbVid" b={9} s="#4A3A10" so={0.3} lo={0.75} e={1} ex={60} />
    <Vol id="cbPiel" b={16} s="#9A5434" so={0.45} lo={0.4} e={0.35} ex={24} />
    <Vol id="cbTela" b={8} s="#8A7450" so={0.45} lo={0.6} e={0.2} ex={20} tex={['0.06', 2.5]} />
    <linearGradient id="cbZanG" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#C24A0C" /><stop offset="0.38" stopColor="#FF9C3C" /><stop offset="0.7" stopColor="#EE7418" /><stop offset="1" stopColor="#A83C08" /></linearGradient>
    <G id="cbCebG" c={[[0, '#FFF2D6'], [0.45, '#F3CF8E'], [0.85, '#D9963E'], [1, '#A8682A']]} />
    <linearGradient id="cbApioG" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#6FA23A" /><stop offset="0.4" stopColor="#CDEA8E" /><stop offset="1" stopColor="#5E922E" /></linearGradient>
    <G id="cbHueG" c={[[0, '#FFFFFF'], [0.5, '#FBF1DE'], [1, '#D9BF94']]} />
    <G id="cbYemaG" c={[[0, '#FFF3A0'], [0.5, '#FFC21E'], [1, '#E08A0A']]} />
    <G id="cbOllaR" cx="50%" cy="50%" r="50%" c={[[0.8, '#8A1C12'], [0.9, '#E2503E'], [1, '#9A2014']]} />
    <linearGradient id="cbOllaL" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#7A160E" /><stop offset="0.3" stopColor="#E85A44" /><stop offset="0.55" stopColor="#C8352A" /><stop offset="1" stopColor="#5E100A" /></linearGradient>
    <G id="cbAguaA" cx="50%" cy="50%" r="55%" c={[[0, '#E2EBCF'], [0.6, '#BFD09C'], [1, '#8EA870']]} />
    <G id="cbCaldoA" cx="45%" cy="40%" r="60%" c={[[0, '#FFE6A0'], [0.5, '#F2B848'], [1, '#C07A1E']]} />
    <linearGradient id="cbAguaL" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#CFE3D6" /><stop offset="1" stopColor="#6F9C94" /></linearGradient>
    <linearGradient id="cbCaldoL" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFD678" /><stop offset="1" stopColor="#C8781C" /></linearGradient>
    <linearGradient id="cbPared" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0F3424" /><stop offset="0.5" stopColor="#245C44" /><stop offset="1" stopColor="#163E2E" /></linearGradient>
    <linearGradient id="cbMesaG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#A8642E" /><stop offset="0.25" stopColor="#7A4320" /><stop offset="1" stopColor="#3E1E0C" /></linearGradient>
    <G id="cbMesaA" cx="50%" cy="45%" r="70%" c={[[0, '#C07C40'], [0.6, '#8A4E24'], [1, '#3E1E0C']]} />
    <G id="cbLamp" cx="50%" cy="50%" r="50%" c={[[0, '#FFE8A8', 0.75], [0.5, '#FFC860', 0.25], [1, '#FFB040', 0]]} />
    <G id="cbLaton" c={[[0, '#FFF0B8'], [0.45, '#E0A845'], [1, '#7A4E14']]} />
    <G id="cbAceG" c={[[0, '#FFF7B0', 0.95], [0.5, '#EAC83C', 0.9], [1, '#9A7A0E', 0.95]]} />
    <linearGradient id="cbBot" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#5E6A16" /><stop offset="0.35" stopColor="#D9CF58" /><stop offset="0.6" stopColor="#A8AA2E" /><stop offset="1" stopColor="#3E4A0C" /></linearGradient>
    <linearGradient id="cbAcero" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#F4F6F8" /><stop offset="0.5" stopColor="#B4BCC4" /><stop offset="1" stopColor="#6E7882" /></linearGradient>
    <G id="cbTortG" cx="45%" cy="40%" r="60%" c={[[0, '#FFE69A'], [0.55, '#F4BE4A'], [0.9, '#D88A24'], [1, '#A8601A']]} />
    <G id="cbPulpa" c={[[0, '#FFB060'], [0.6, '#E8741E'], [1, '#A84E10']]} />
    <G id="cbHalo" cx="50%" cy="50%" r="50%" c={[[0, '#FFE070', 0.9], [0.5, '#FFB030', 0.35], [1, '#FF9020', 0]]} />
    <G id="cbNar" cx="50%" cy="50%" r="50%" c={[[0, '#FF8A20', 0.9], [0.6, '#FF7A10', 0.4], [1, '#FF6A00', 0]]} />
    <linearGradient id="cbNoche" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0B1428" /><stop offset="1" stopColor="#22325A" /></linearGradient>
    <G id="cbFrio" cx="50%" cy="50%" r="50%" c={[[0, '#EAF8FF', 0.9], [0.5, '#A8D8F8', 0.4], [1, '#80C0F0', 0]]} />
    <G id="cbCalido" cx="50%" cy="50%" r="50%" c={[[0, '#FFE2A0', 0.85], [0.5, '#FFB860', 0.35], [1, '#FF9A40', 0]]} />
    <linearGradient id="cbCielo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFC27A" /><stop offset="1" stopColor="#FF7E5A" /></linearGradient>
    <G id="cbVerdeC" cx="50%" cy="40%" r="75%" c={[[0, '#E6FAEC'], [0.6, '#A6DDBA'], [1, '#4FA878']]} />
    <linearGradient id="cbAzulejo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#F3E6CC" /><stop offset="1" stopColor="#D8C29A" /></linearGradient>
    <linearGradient id="cbPijama" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#3E5E9E" /><stop offset="0.45" stopColor="#7A9AD8" /><stop offset="1" stopColor="#2E4A80" /></linearGradient>
  </defs>
);

// ───────────────────────── piezas: alimentos con carita ─────────────────────────
type PZ = {x: number; y: number; s?: number; r?: number; t: number; boca?: Boca; mx?: number; my?: number};
const GOTA = 'M0 -20 C8 -8 12 0 12 6 A12 12 0 0 1 -12 6 C-12 0 -8 -8 0 -20 Z';
const Espiral: React.FC<{x: number; y: number; t: number; s?: number}> = ({x, y, t, s = 1}) => (
  <g transform={`translate(${x} ${y}) rotate(${t * 720}) scale(${s})`}>
    <circle r={30} fill="#fff" stroke="#1C100B" strokeWidth={6} />
    <path d="M0 0 m-16 0 a16 16 0 1 1 32 0 a12 12 0 1 1 -24 0 a8 8 0 1 1 16 0" stroke="#1C100B" strokeWidth={5} fill="none" />
  </g>
);
const Sudor: React.FC<{t: number; k: number; x: number; y: number; w: number}> = ({t, k, x, y, w}) => k <= 0 ? null : (
  <g>{[0, 1, 2].map((i) => { const q = (t * 1.8 + i * 0.37) % 1; return <path key={i} d={GOTA} transform={`translate(${x + (i - 1) * w} ${y + q * 70}) scale(1.6)`} fill="#BFEAFF" stroke="#4A8FB8" strokeWidth={2} opacity={k * (1 - q)} />; })}</g>
);

const ZAN = 'M-92 -215 C-98 -110 -58 70 -10 245 Q0 266 10 245 C58 70 98 -110 92 -215 Q0 -248 -92 -215 Z';
const Zanahoria: React.FC<PZ & {sud?: number; br?: number; niega?: number; mareo?: number; apunta?: number}> = ({x, y, s = 1, r = 0, t, boca = 'feliz', mx = 0, my = 0, sud = 0, br = 0, niega = 0, mareo = 0, apunta = 0}) => {
  const resp = 1 + Math.sin(t * 3.2) * 0.02, hojas = Math.sin(t * 2.4) * 6;
  const hI: P = {x: lerp(-135, -170, br), y: lerp(30, -170, br) + Math.sin(t * 9) * 8 * br};
  const hD: P = niega > 0 ? {x: lerp(135, 125 + Math.sin(t * 18) * 32, niega), y: lerp(30, -180, niega)}
    : apunta > 0 ? {x: lerp(135, 230, apunta), y: lerp(30, -90, apunta)} : {x: lerp(135, 170, br), y: lerp(30, -170, br) + Math.sin(t * 9 + 1) * 8 * br};
  const ancho = (yy: number) => 92 * (1 - (yy + 215) / 470);
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s} ${s * resp})`}>
      <g transform={`rotate(${hojas} 0 -225)`} filter="url(#vHoja)">
        <path d="M-10 -222 C-60 -300 -96 -360 -80 -430 C-30 -376 -10 -300 -2 -226 Z" fill="#4C9A40" />
        <path d="M0 -226 C-4 -320 10 -400 34 -462 C54 -390 32 -300 8 -224 Z" fill="#62B84E" />
        <path d="M8 -222 C60 -290 104 -332 150 -372 C138 -300 84 -250 14 -218 Z" fill="#3F8A36" />
      </g>
      {[hI, hD].map((h, i) => { const sx = i ? 78 : -78; return <g key={i}><path d={`M${sx} -40 Q${sx + (h.x - sx) * 0.6} ${(h.y - 40) / 2 + 30} ${h.x} ${h.y}`} stroke="#C9500E" strokeWidth={16} fill="none" strokeLinecap="round" /><circle cx={h.x} cy={h.y} r={19} fill="#F38A2A" stroke="#B8480C" strokeWidth={4} />{(i === 1 && (niega > 0.5 || apunta > 0.5)) ? <path d={`M${h.x} ${h.y - 10} l${apunta > 0.5 ? 34 : 0} ${apunta > 0.5 ? -4 : -34}`} stroke="#F38A2A" strokeWidth={13} strokeLinecap="round" /> : null}</g>; })}
      <g filter="url(#cbZan)"><path d={ZAN} fill="url(#cbZanG)" /></g>
      {[-150, -95, -35, 25, 85, 145, 195].map((yy, i) => { const sd = i % 2 ? 1 : -1, w = ancho(yy); return <path key={i} d={`M${sd * w * 0.92} ${yy} q${-sd * 14} 7 ${-sd * (26 + w * 0.2)} 3`} stroke="#A8400A" strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.65} />; })}
      <path d="M-60 -192 C-64 -100 -40 20 -16 120" stroke="#FFD09A" strokeWidth={10} fill="none" opacity={0.4} strokeLinecap="round" />
      <Cara t={t} x={0} y={-122} s={0.56} mx={mx} my={my} boca={boca} sep={60} />
      {mareo > 0 ? <g opacity={mareo}><Espiral x={-34} y={-122} t={t} s={0.85} /><Espiral x={34} y={-122} t={-t} s={0.85} /></g> : null}
      <Sudor t={t} k={sud} x={0} y={-200} w={95} />
    </g>
  );
};

const CEB = 'M0 -150 C34 -118 140 -64 140 28 C140 118 74 160 0 160 C-74 160 -140 118 -140 28 C-140 -64 -34 -118 0 -150 Z';
const Cebolla: React.FC<PZ & {sud?: number}> = ({x, y, s = 1, r = 0, t, boca = 'feliz', mx = 0, my = 0, sud = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${r + Math.sin(t * 2.6 + 1) * 3}) scale(${s})`}>
    <path d="M-6 -142 C-12 -190 -26 -220 -44 -244 M6 -142 C10 -200 22 -232 40 -254" stroke="#8FB04A" strokeWidth={13} fill="none" strokeLinecap="round" />
    <g filter="url(#vBola)"><path d={CEB} fill="url(#cbCebG)" /></g>
    {[-95, -50, 0, 50, 95].map((xx, i) => <path key={i} d={`M0 -140 Q${xx * 1.45} 10 0 156`} stroke="#A8702E" strokeWidth={4} fill="none" opacity={0.45} />)}
    {[-24, -8, 8, 24].map((xx, i) => <path key={`r${i}`} d={`M${xx * 0.6} 156 q${xx * 0.4} 16 ${xx} 26`} stroke="#E8D2A8" strokeWidth={5} fill="none" strokeLinecap="round" />)}
    <Cara t={t + 0.5} y={-6} s={0.6} mx={mx} my={my} boca={boca} sep={56} />
    <Sudor t={t + 0.3} k={sud} x={0} y={-110} w={90} />
  </g>
);

const Apio: React.FC<PZ & {sud?: number}> = ({x, y, s = 1, r = 0, t, boca = 'feliz', mx = 0, my = 0, sud = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${r + Math.sin(t * 2.2 + 2) * 3}) scale(${s})`}>
    <g filter="url(#vHoja)">
      {[-1, 0, 1].map((l) => <path key={l} d={`M${l * 20} -150 C${l * 50 - 20} -220 ${l * 90 - 30} -260 ${l * 80} -300 C${l * 90 + 40} -260 ${l * 60 + 20} -210 ${l * 20 + 10} -150 Z`} fill={l ? '#5FA83E' : '#7CC44E'} />)}
      <path d="M-56 -160 Q-70 0 -50 170 Q0 186 50 170 Q70 0 56 -160 Q0 -146 -56 -160 Z" fill="url(#cbApioG)" />
    </g>
    {[-32, -12, 10, 30].map((xx, i) => <path key={i} d={`M${xx} -150 Q${xx * 1.15} 0 ${xx * 0.95} 168`} stroke="#8EBE58" strokeWidth={5} fill="none" opacity={0.8} />)}
    <path d="M-48 168 Q0 188 48 168 Q30 150 0 152 Q-30 150 -48 168 Z" fill="#E8F6C4" />
    <Cara t={t + 1.1} y={-40} s={0.42} mx={mx} my={my} boca={boca} sep={58} />
    <Sudor t={t + 0.6} k={sud} x={0} y={-130} w={60} />
  </g>
);

const HUE = 'M0 -170 C70 -170 120 -60 120 20 C120 100 66 150 0 150 C-66 150 -120 100 -120 20 C-120 -60 -70 -170 0 -170 Z';
const Huevo: React.FC<PZ> = ({x, y, s = 1, r = 0, t, boca = 'feliz', mx = 0, my = 0}) => (
  <g transform={`translate(${x} ${y + Math.sin(t * 3) * 6}) rotate(${r + Math.sin(t * 2) * 4}) scale(${s})`}>
    <g filter="url(#vBola)"><path d={HUE} fill="url(#cbHueG)" /></g>
    <path d="M-70 -90 Q-60 -130 -30 -150" stroke="#fff" strokeWidth={12} fill="none" strokeLinecap="round" opacity={0.8} />
    <path d="M-50 -60 q20 -14 40 -6 M50 -60 q-20 -14 -40 -6" stroke="#1C100B" strokeWidth={7} fill="none" strokeLinecap="round" />
    <Cara t={t + 0.3} y={-20} s={0.5} mx={mx} my={my} boca={boca} sep={60} />
  </g>
);
const Yema: React.FC<PZ> = ({x, y, s = 1, r = 0, t, boca = 'feliz'}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <path d={blob(130, 9, 7, 0.3, t * 3)} fill="#FFF8E8" opacity={0.85} />
    <g filter="url(#vBola)"><circle r={80} fill="url(#cbYemaG)" /></g>
    <Cara t={t} y={-14} s={0.4} boca={boca} sep={56} />
  </g>
);

const GOT = 'M0 -110 C40 -60 80 -10 80 30 A80 80 0 0 1 -80 30 C-80 -10 -40 -60 0 -110 Z';
const Gota: React.FC<PZ & {fill: string; o?: number}> = ({x, y, s = 1, r = 0, t, boca = 'feliz', mx = 0, my = 0, fill, o = 1}) => (
  <g transform={`translate(${x} ${y}) rotate(${r + Math.sin(t * 3 + x) * 5}) scale(${s} ${s * (1 + Math.sin(t * 4 + y) * 0.03)})`} opacity={o}>
    <path d={GOT} fill={fill} />
    <ellipse cx={-36} cy={-10} rx={14} ry={26} fill="#fff" opacity={0.6} transform="rotate(20 -36 -10)" />
    <Cara t={t + x * 0.01} y={22} s={0.38} mx={mx} my={my} boca={boca} sep={56} />
  </g>
);

// Partícula de zanahoria picada (sin filtro: se agrupa fuera)
const Part: React.FC<PZ & {glow?: number; col?: string; seed?: number; rasca?: number}> = ({x, y, s = 1, r = 0, t, boca = 'feliz', mx = 0, my = 0, glow = 0, col = '#F07A1E', seed = 3, rasca = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    {glow > 0 ? <circle r={110} fill="url(#cbHalo)" opacity={glow} /> : null}
    {rasca > 0 ? <g opacity={rasca}><path d={`M50 0 Q90 -40 ${50 + Math.sin(t * 20) * 10} -70`} stroke="#C9500E" strokeWidth={10} fill="none" strokeLinecap="round" /><circle cx={50 + Math.sin(t * 20) * 10} cy={-70} r={12} fill="#FFA24A" /></g> : null}
    <path d={blob(62, 7, seed, 0.38)} fill={col} />
    <path d={blob(36, 6, seed + 4, 0.3)} transform="translate(-14 -16)" fill="#fff" opacity={0.22} />
    <Cara t={t + seed} y={-6} s={0.3} mx={mx} my={my} boca={boca} sep={54} />
  </g>
);

const ESTR = Array.from({length: 10}, (_, i) => { const a = -Math.PI / 2 + (i * Math.PI) / 5, q = i % 2 ? 30 : 66; return `${i ? 'L' : 'M'}${(Math.cos(a) * q).toFixed(1)} ${(Math.sin(a) * q).toFixed(1)}`; }).join(' ') + ' Z';
const Estrella: React.FC<{x: number; y: number; s?: number; t: number; apaga?: number}> = ({x, y, s = 1, t, apaga = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${Math.sin(t * 4 + x) * 12}) scale(${s})`}>
    {apaga < 1 ? <circle r={100} fill="url(#cbHalo)" opacity={1 - apaga} /> : null}
    <path d={ESTR} fill={apaga > 0.5 ? '#8C8A80' : '#FFD630'} stroke={apaga > 0.5 ? '#6C6A60' : '#F2A20A'} strokeWidth={12} strokeLinejoin="round" opacity={1 - apaga * 0.4} />
    <Cara t={t + x * 0.01} y={0} s={0.24} boca={apaga > 0.5 ? 'triste' : 'feliz'} sep={54} />
  </g>
);

// ───────────────────────── piezas: objetos del taller y la cocina ─────────────────────────
const Reloj: React.FC<{x: number; y: number; s?: number; t: number; vel?: number; h?: number; m?: number; tiembla?: number; arco?: number; cadena?: boolean; tick?: number}> = ({x, y, s = 1, t, vel = 0, h = 0, m = 0, tiembla = 0, arco = 0, cadena = false, tick = 0}) => {
  const am = m * 6 + t * vel * 360, ah = h * 30 + am / 12, sh = Math.sin(t * 70) * tiembla * 10;
  const ar = clamp(arco / 360) * Math.PI * 2;
  return (
    <g transform={`translate(${x + sh} ${y}) rotate(${sh * 0.8}) scale(${s})`}>
      {cadena ? <path d="M0 -120 C-40 -200 -140 -190 -200 -150" stroke="#D8A040" strokeWidth={10} fill="none" strokeDasharray="14 8" strokeLinecap="round" /> : null}
      {cadena ? <circle cy={-128} r={16} fill="url(#cbLaton)" /> : null}
      {tiembla > 0 ? [-1, 1].map((l) => <circle key={l} cx={l * 70} cy={-112} r={34} fill="url(#cbLaton)" stroke="#7A4E14" strokeWidth={4} />) : null}
      <g filter="url(#cbMet)"><circle r={118} fill="url(#cbLaton)" /></g>
      <circle r={96} fill="#FBF3E0" />
      {arco > 0 ? <path d={`M0 0 L0 -90 A90 90 0 ${ar > Math.PI ? 1 : 0} 1 ${(Math.sin(ar) * 90).toFixed(1)} ${(-Math.cos(ar) * 90).toFixed(1)} Z`} fill="#5FD08A" opacity={0.8} /> : null}
      {Array.from({length: 12}, (_, i) => <line key={i} x1={0} y1={-84} x2={0} y2={i % 3 ? -76 : -66} stroke={TI} strokeWidth={i % 3 ? 4 : 8} strokeLinecap="round" transform={`rotate(${i * 30})`} />)}
      <line x1={0} y1={8} x2={0} y2={-48} stroke={TI} strokeWidth={11} strokeLinecap="round" transform={`rotate(${ah})`} />
      <line x1={0} y1={12} x2={0} y2={-74} stroke="#B8301E" strokeWidth={7} strokeLinecap="round" transform={`rotate(${am})`} />
      <circle r={10} fill={TI} />
      <path d="M-74 -46 A88 88 0 0 1 -24 -84" stroke="#fff" strokeWidth={9} opacity={0.6} fill="none" strokeLinecap="round" />
      {tick > 0 ? <g transform={`translate(70 70) scale(${back(tick)})`}><circle r={44} fill="#2F9468" stroke="#fff" strokeWidth={6} /><path d="M-20 0 L-6 16 L22 -16" stroke="#fff" strokeWidth={10} fill="none" strokeLinecap="round" strokeLinejoin="round" /></g> : null}
    </g>
  );
};

const Engranaje: React.FC<{x: number; y: number; r: number; t: number; v?: number; o?: number}> = ({x, y, r, t, v = 40, o = 1}) => (
  <g transform={`translate(${x} ${y}) rotate(${t * v})`} opacity={o}>
    {Array.from({length: 10}, (_, i) => <rect key={i} x={-r * 0.16} y={-r * 1.18} width={r * 0.32} height={r * 0.36} rx={4} fill="#C89038" transform={`rotate(${i * 36})`} />)}
    <circle r={r} fill="url(#cbLaton)" />
    <circle r={r * 0.4} fill="#5A3A14" />
    {[0, 1, 2, 3].map((i) => <circle key={i} cx={Math.cos(i * 1.57) * r * 0.68} cy={Math.sin(i * 1.57) * r * 0.68} r={r * 0.15} fill="#8A5A18" />)}
  </g>
);

const Lampara: React.FC<{x: number; y: number; t: number; s?: number}> = ({x, y, t, s = 1}) => (
  <g transform={`translate(${x} ${y}) rotate(${Math.sin(t * 1.3 + x) * 2}) scale(${s})`}>
    <line x1={0} y1={-600} x2={0} y2={-60} stroke="#1A0E08" strokeWidth={6} />
    <ellipse cx={0} cy={260} rx={300} ry={420} fill="url(#cbLamp)" />
    <path d="M-90 30 Q-80 -60 0 -64 Q80 -60 90 30 Z" fill="url(#cbLaton)" />
    <ellipse cx={0} cy={30} rx={90} ry={16} fill="#FFF4C8" />
  </g>
);

const OllaArriba: React.FC<{id: string; x: number; y: number; s?: number; t: number; caldo?: string; hierve?: number; children?: React.ReactNode}> = ({id, x, y, s = 1, t, caldo = 'url(#cbAguaA)', hierve = 1, children}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={30} cy={40} rx={480} ry={480} fill="#000" opacity={0.4} filter="url(#b22)" />
    {[-1, 1].map((l) => <rect key={l} x={l > 0 ? 420 : -540} y={-50} width={120} height={100} rx={40} fill="#3A1A10" />)}
    <g filter="url(#cbMet)"><circle r={440} fill="url(#cbOllaR)" /></g>
    <circle r={394} fill="#6A140E" />
    <circle r={382} fill={caldo} />
    <clipPath id={`cbOA${id}`}><circle r={382} /></clipPath>
    <g clipPath={`url(#cbOA${id})`}>
      {Array.from({length: 22}, (_, i) => { const q = (t * (1.2 + rnd(i, 3)) * hierve + rnd(i, 4)) % 1; const a = rnd(i, 5) * 6.28, rr = rnd(i, 6) * 340; return <circle key={i} cx={Math.cos(a) * rr} cy={Math.sin(a) * rr} r={8 + q * 30 * hierve} fill="none" stroke="#fff" strokeWidth={5} opacity={0.6 * (1 - q)} />; })}
      {children}
    </g>
    <path d="M-300 -280 A410 410 0 0 1 60 -420" stroke="#FFC0A8" strokeWidth={14} fill="none" opacity={0.55} strokeLinecap="round" />
  </g>
);

const Fuego: React.FC<{x: number; y: number; w: number; t: number; k?: number}> = ({x, y, w, t, k = 1}) => (
  <g opacity={k}>
    <rect x={x - w / 2 - 30} y={y + 20} width={w + 60} height={40} rx={14} fill="#1E1A18" />
    {Array.from({length: 9}, (_, i) => { const fx = x - w / 2 + (i + 0.5) * (w / 9), hh = 70 + Math.sin(t * 22 + i * 2) * 16; return <g key={i}><ellipse cx={fx} cy={y + 10 - hh * 0.3} rx={30} ry={hh * 0.6} fill="url(#gFuego)" /><path d={`M${fx - 14} ${y + 16} Q${fx} ${y - hh * 0.8} ${fx + 14} ${y + 16} Z`} fill="#6AB8FF" opacity={0.85} /></g>; })}
  </g>
);

// Olla en corte lateral: se ve dentro (nivel 0..1)
const OllaCorte: React.FC<{id: string; x: number; y: number; w?: number; h?: number; t: number; nivel?: number; liq?: string; oro?: number; fuego?: number; children?: React.ReactNode}> = ({id, x, y, w = 760, h = 560, t, nivel = 0.78, liq = 'url(#cbAguaL)', oro = 0, fuego = 1, children}) => {
  const W = w / 2, H = h / 2, iw = W - 30, sup = -H + 30 + (1 - nivel) * (h - 60);
  const ola = Array.from({length: 17}, (_, i) => { const xx = -iw + (i * 2 * iw) / 16; return `${i ? 'L' : 'M'}${xx.toFixed(0)} ${(sup + Math.sin(xx * 0.03 + t * 6) * 9).toFixed(1)}`; }).join(' ');
  return (
    <g transform={`translate(${x} ${y})`}>
      {fuego > 0 ? <Fuego x={0} y={H + 26} w={w * 0.7} t={t} k={fuego} /> : null}
      {[-1, 1].map((l) => <rect key={l} x={l > 0 ? W - 10 : -W - 90} y={-H + 40} width={100} height={60} rx={26} fill="#5E100A" />)}
      <g filter="url(#cbMet)"><path d={`M${-W} ${-H} L${-W} ${H - 50} Q${-W} ${H} ${-W + 50} ${H} L${W - 50} ${H} Q${W} ${H} ${W} ${H - 50} L${W} ${-H} Z`} fill="url(#cbOllaL)" /></g>
      <path d={`M${-iw} ${-H + 10} L${-iw} ${H - 60} Q${-iw} ${H - 30} ${-iw + 30} ${H - 30} L${iw - 30} ${H - 30} Q${iw} ${H - 30} ${iw} ${H - 60} L${iw} ${-H + 10} Z`} fill="#3A100A" />
      <clipPath id={`cbOC${id}`}><path d={`M${-iw} ${-H + 10} L${-iw} ${H - 60} Q${-iw} ${H - 30} ${-iw + 30} ${H - 30} L${iw - 30} ${H - 30} Q${iw} ${H - 30} ${iw} ${H - 60} L${iw} ${-H + 10} Z`} /></clipPath>
      <g clipPath={`url(#cbOC${id})`}>
        <path d={`${ola} L${iw} ${H} L${-iw} ${H} Z`} fill={liq} />
        {oro > 0 ? <path d={`${ola} L${iw} ${H} L${-iw} ${H} Z`} fill="url(#cbCaldoL)" opacity={oro} /> : null}
        {Array.from({length: 16}, (_, i) => { const q = (t * (0.8 + rnd(i, 7) * 0.8) + rnd(i, 8)) % 1; return <circle key={i} cx={-iw + 30 + rnd(i, 9) * (2 * iw - 60) + Math.sin(t * 5 + i) * 8} cy={lerp(H - 40, sup + 10, q)} r={6 + rnd(i, 10) * 14} fill="#fff" opacity={0.35} />; })}
        {children}
        <path d={ola} stroke="#fff" strokeWidth={6} fill="none" opacity={0.5} />
      </g>
      <rect x={-W - 14} y={-H - 20} width={w + 28} height={34} rx={14} fill="#E85A44" />
      <rect x={-W - 14} y={-H - 20} width={w + 28} height={12} rx={6} fill="#FFB8A0" opacity={0.6} />
      <path d={`M${-W + 30} ${-H + 30} L${-W + 30} ${H - 60}`} stroke="#FFB0A0" strokeWidth={14} opacity={0.35} strokeLinecap="round" />
    </g>
  );
};

const Botella: React.FC<{x: number; y: number; s?: number; r?: number; t: number; cara?: boolean; boca?: Boca; mx?: number; my?: number}> = ({x, y, s = 1, r = 0, t, cara = true, boca = 'feliz', mx = 0, my = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <g filter="url(#cbVid)"><path d="M-80 260 L-80 -60 C-80 -120 -36 -150 -32 -200 L-32 -262 L32 -262 L32 -200 C36 -150 80 -120 80 -60 L80 260 Q80 282 58 282 L-58 282 Q-80 282 -80 260 Z" fill="url(#cbBot)" /></g>
    <rect x={-40} y={-310} width={80} height={56} rx={12} fill="#2A3A10" />
    <rect x={-66} y={60} width={132} height={150} rx={18} fill="#F6EBD3" />
    <path d="M-30 150 Q0 90 34 120" stroke="#4C7A2A" strokeWidth={7} fill="none" strokeLinecap="round" />
    {[[-18, 122], [6, 106], [26, 126]].map(([a, b], i) => <ellipse key={i} cx={a} cy={b} rx={14} ry={9} fill="#6A8A2A" transform={`rotate(${-30 + i * 25} ${a} ${b})`} />)}
    <rect x={-58} y={-40} width={16} height={290} rx={8} fill="#fff" opacity={0.35} />
    {cara ? <Cara t={t + 0.7} y={-20} s={0.42} boca={boca} mx={mx} my={my} sep={56} /> : null}
  </g>
);

const Cuchara: React.FC<{x: number; y: number; s?: number; r?: number; lleno?: number; brillo?: number; mango?: number}> = ({x, y, s = 1, r = 0, lleno = 1, brillo = 0, mango = 1}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    {brillo > 0 ? <ellipse rx={220} ry={160} fill="url(#cbHalo)" opacity={brillo} /> : null}
    <path d={`M100 -14 L${100 + 360 * mango} -26 Q${116 + 360 * mango} -14 ${100 + 360 * mango} 6 L100 14 Z`} fill="url(#cbAcero)" />
    <g filter="url(#cbMet)"><ellipse rx={120} ry={74} fill="url(#cbAcero)" /></g>
    <ellipse rx={100} ry={56} fill="#7E8890" />
    {lleno > 0 ? <ellipse rx={96 * lleno} ry={52 * lleno} cy={4} fill="url(#cbAceG)" /> : null}
    {lleno > 0 ? <ellipse cx={-34} cy={-16} rx={30} ry={10} fill="#FFFBE0" opacity={0.85} /> : null}
  </g>
);

const Tortilla: React.FC<{x: number; y: number; s?: number; r?: number; t: number; vy?: number; humo?: boolean}> = ({x, y, s = 1, r = 0, t, vy = 1, humo = true}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s} ${s * vy})`}>
    <g filter="url(#vMasa)"><path d={blob(260, 14, 21, 0.06)} fill="url(#cbTortG)" /></g>
    {Array.from({length: 22}, (_, i) => { const a = rnd(i, 31) * 6.28, rr = rnd(i, 32) * 200; return <ellipse key={i} cx={Math.cos(a) * rr} cy={Math.sin(a) * rr} rx={10 + rnd(i, 33) * 14} ry={7 + rnd(i, 34) * 8} fill={i % 3 ? '#E8741E' : '#6FA23A'} opacity={0.75} />; })}
    {Array.from({length: 8}, (_, i) => <circle key={`b${i}`} cx={(rnd(i, 35) - 0.5) * 360} cy={(rnd(i, 36) - 0.5) * 360} r={14 + rnd(i, 37) * 10} fill="#A8601A" opacity={0.35} />)}
    <path d="M-170 -120 Q-80 -200 40 -190" stroke="#FFF4C8" strokeWidth={16} fill="none" opacity={0.55} strokeLinecap="round" />
    {humo ? <Vaho t={t} x={0} y={-80} w={300} n={6} alto={360} o={0.5} /> : null}
  </g>
);

const Plato: React.FC<{x: number; y: number; s?: number; ry?: number}> = ({x, y, s = 1, ry = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s} ${s * ry})`}>
    <ellipse cx={14} cy={30} rx={350} ry={350} fill="#000" opacity={0.35} filter="url(#b22)" />
    <g filter="url(#vBola)"><circle r={340} fill="#FBF6EC" /></g>
    <circle r={250} fill="#F1E8D6" />
    <circle r={250} fill="none" stroke="#D8C8A8" strokeWidth={6} />
  </g>
);

const Cubo: React.FC<{x: number; y: number; s?: number; r?: number; t: number; boca?: Boca; tapa?: number; mx?: number; my?: number}> = ({x, y, s = 1, r = 0, t, boca = 'triste', tapa = 0, mx = 0, my = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <Sombra x={0} y={170} rx={150} />
    <g filter="url(#cbMet)"><path d="M-130 -110 L130 -110 L104 170 L-104 170 Z" fill="#6E8C88" /></g>
    {[-70, -24, 24, 70].map((xx) => <path key={xx} d={`M${xx} -90 L${xx * 0.82} 150`} stroke="#4E6A66" strokeWidth={8} strokeLinecap="round" />)}
    <g transform={`rotate(${-tapa * 40} -140 -116)`}><rect x={-146} y={-140} width={292} height={36} rx={16} fill="#8AA8A2" /><rect x={-34} y={-160} width={68} height={24} rx={10} fill="#4E6A66" /></g>
    <Cara t={t + 2} y={-10} s={0.5} boca={boca} mx={mx} my={my} sep={60} />
  </g>
);

const Frasco: React.FC<{x: number; y: number; s?: number; t: number; nivel: number; brillo?: number}> = ({x, y, s = 1, t, nivel, brillo = 0}) => {
  const top = 200 - nivel * 380;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {brillo > 0 ? <ellipse rx={320} ry={360} fill="url(#cbHalo)" opacity={brillo} /> : null}
      <Sombra x={0} y={226} rx={230} />
      <clipPath id="cbFrC"><rect x={-176} y={-200} width={352} height={420} rx={50} /></clipPath>
      <rect x={-180} y={-204} width={360} height={428} rx={54} fill="#DFF0EA" opacity={0.25} />
      <g clipPath="url(#cbFrC)">
        <rect x={-180} y={top + Math.sin(t * 5) * 4} width={360} height={500} fill="url(#cbCaldoL)" />
        <path d={`M-180 ${top} Q-90 ${top - 10 + Math.sin(t * 6) * 6} 0 ${top} T180 ${top}`} stroke="#FFF2B8" strokeWidth={8} fill="none" />
      </g>
      <rect x={-180} y={-204} width={360} height={428} rx={54} fill="none" stroke="#F4FBF8" strokeWidth={8} opacity={0.7} />
      <rect x={-140} y={-170} width={26} height={340} rx={13} fill="#fff" opacity={0.45} />
      <rect x={-150} y={-240} width={300} height={46} rx={14} fill="#C8D8D2" opacity={0.6} />
    </g>
  );
};

const Pulpa: React.FC<{x: number; y: number; s?: number; t: number; boca?: Boca; mx?: number; my?: number; cara?: boolean}> = ({x, y, s = 1, t, boca = 'o', mx = 0, my = 0, cara = true}) => (
  <g transform={`translate(${x} ${y}) scale(${s} ${s * (1 + Math.sin(t * 3) * 0.02)})`}>
    <g filter="url(#vMiga)"><path d={blob(170, 12, 13, 0.18, t)} transform="scale(1 0.72)" fill="url(#cbPulpa)" /></g>
    {Array.from({length: 40}, (_, i) => <circle key={i} cx={(rnd(i, 41) - 0.5) * 290} cy={(rnd(i, 42) - 0.5) * 190} r={4 + rnd(i, 43) * 7} fill={i % 4 === 0 ? '#7CB84A' : i % 4 === 1 ? '#F8E0A8' : '#C8560E'} opacity={0.85} />)}
    {cara ? <Cara t={t + 0.4} y={-24} s={0.52} boca={boca} mx={mx} my={my} sep={60} /> : null}
  </g>
);

const Tela: React.FC<{x: number; y: number; s?: number; t: number}> = ({x, y, s = 1, t}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <g filter="url(#cbTela)"><path d={`M-300 -40 Q-340 -140 -230 -150 Q0 ${-190 + Math.sin(t * 2) * 6} 230 -150 Q340 -140 300 -40 Q330 120 200 150 Q0 200 -200 150 Q-330 120 -300 -40 Z`} fill="#F4EAD2" /></g>
    {[-200, -100, 0, 100, 200].map((xx, i) => <path key={i} d={`M${xx} -150 Q${xx * 1.1 + 10} 0 ${xx * 0.9} 160`} stroke="#D8C8A0" strokeWidth={5} fill="none" opacity={0.7} />)}
  </g>
);

const Tubo: React.FC<{x: number; y: number; s?: number; nivel: number; t: number; boca?: Boca}> = ({x, y, s = 1, nivel, t, boca = 'feliz'}) => {
  const h = 420, top = h / 2 - nivel * (h - 40);
  return (
    <g transform={`translate(${x} ${y}) rotate(${Math.sin(t * 2 + x) * 2}) scale(${s})`}>
      <clipPath id={`cbTb${x}`}><path d={`M-60 ${-h / 2} L-60 ${h / 2 - 60} A60 60 0 0 0 60 ${h / 2 - 60} L60 ${-h / 2} Z`} /></clipPath>
      <path d={`M-64 ${-h / 2} L-64 ${h / 2 - 60} A64 64 0 0 0 64 ${h / 2 - 60} L64 ${-h / 2} Z`} fill="#E8F4F4" opacity={0.3} />
      <g clipPath={`url(#cbTb${x})`}>
        <rect x={-70} y={top} width={140} height={h} fill="url(#cbNar)" />
        <rect x={-70} y={top} width={140} height={h} fill="#FF8A1E" opacity={0.75} />
        <ellipse cx={0} cy={top} rx={60} ry={10} fill="#FFC070" />
      </g>
      <path d={`M-64 ${-h / 2} L-64 ${h / 2 - 60} A64 64 0 0 0 64 ${h / 2 - 60} L64 ${-h / 2}`} stroke="#F4FBFB" strokeWidth={8} fill="none" opacity={0.85} />
      <rect x={-84} y={-h / 2 - 16} width={168} height={22} rx={10} fill="#E8F4F4" opacity={0.85} />
      <rect x={-44} y={-h / 2 + 20} width={14} height={h - 100} rx={7} fill="#fff" opacity={0.5} />
      <Cara t={t + x * 0.01} y={h / 2 - 90} s={0.3} boca={boca} sep={52} />
    </g>
  );
};

// Persona de hombros para arriba (sin manos): ánimo 0 cansada → 1 aliviada
const Persona: React.FC<{x: number; y: number; s?: number; t: number; animo: number; mx?: number; cierra?: number}> = ({x, y, s = 1, t, animo, mx = 0, cierra = 0}) => {
  const a = clamp(animo), resp = Math.sin(t * 2) * 4, ojoY = -96;
  const parp = ((t + 0.4) % 3.1) < 0.12 ? 0.15 : 1;
  const abre = Math.max(0.12, parp * (1 - cierra));
  return (
    <g transform={`translate(${x} ${y + resp * (1 - a) * 0.5}) scale(${s})`}>
      <g filter="url(#cbPiel)"><path d="M-240 330 C-240 150 -170 86 -66 74 L66 74 C170 86 240 150 240 330 Z" fill="url(#cbPijama)" /></g>
      {[-150, -90, 90, 150].map((xx) => <path key={xx} d={`M${xx} ${110 + Math.abs(xx) * 0.2} L${xx * 1.1} 330`} stroke="#C8D8F8" strokeWidth={10} opacity={0.45} />)}
      <path d="M-60 74 L0 150 L60 74" stroke="#2A3E70" strokeWidth={12} fill="none" strokeLinejoin="round" />
      <rect x={-40} y={10} width={80} height={80} rx={20} fill="#D8986C" />
      <g filter="url(#cbPiel)">
        <ellipse cx={-102} cy={-80} rx={22} ry={34} fill="#E8B48A" /><ellipse cx={102} cy={-80} rx={22} ry={34} fill="#E8B48A" />
        <ellipse cx={0} cy={-90} rx={104} ry={126} fill="#EDBA90" />
      </g>
      <path d="M-108 -110 C-120 -210 -40 -250 10 -236 C80 -250 130 -190 108 -110 C96 -150 70 -170 40 -176 C20 -150 -40 -150 -70 -170 C-90 -160 -100 -140 -108 -110 Z" fill="#3A2418" />
      <path d="M-40 -222 q20 -24 46 -16" stroke="#6A4A34" strokeWidth={8} fill="none" opacity={0.7} strokeLinecap="round" />
      {[-1, 1].map((l) => (
        <g key={l}>
          <path d={`M${l * 22} ${ojoY - 38 + lerp(-l * 0, 0, a)} Q${l * 40} ${ojoY - lerp(50, 46, a) - (1 - a) * 0} ${l * 62} ${ojoY - lerp(30, 42, a)}`} stroke="#3A2418" strokeWidth={9} fill="none" strokeLinecap="round" transform={`rotate(${l * lerp(14, -4, a)} ${l * 40} ${ojoY - 40})`} />
          <ellipse cx={l * 40 + mx * 6} cy={ojoY} rx={12} ry={15 * abre} fill="#1C100B" />
          {abre > 0.5 ? <circle cx={l * 40 + mx * 6 - 4} cy={ojoY - 5} r={4} fill="#fff" /> : null}
          {cierra > 0.5 ? <path d={`M${l * 40 - 16} ${ojoY} Q${l * 40} ${ojoY + 12} ${l * 40 + 16} ${ojoY}`} stroke="#1C100B" strokeWidth={6} fill="none" strokeLinecap="round" /> : null}
          <path d={`M${l * 40 - 18} ${ojoY + 22} Q${l * 40} ${ojoY + 32} ${l * 40 + 18} ${ojoY + 22}`} stroke="#8A5A8A" strokeWidth={7} fill="none" opacity={(1 - a) * 0.7} strokeLinecap="round" />
          <circle cx={l * 62} cy={ojoY + 40} r={20} fill="#FF8F6B" opacity={a * 0.45} />
        </g>
      ))}
      <path d="M-6 -70 Q-14 -50 4 -46" stroke="#B87850" strokeWidth={6} fill="none" strokeLinecap="round" />
      <path d={`M-34 -16 Q0 ${lerp(-26, 14, a)} 34 -16`} stroke="#6A2A1A" strokeWidth={9} fill="none" strokeLinecap="round" />
    </g>
  );
};

// Móvil propio pequeño (para «mándaselo»)
const MovilChico: React.FC<{x: number; y: number; s?: number; r?: number; brillo?: number}> = ({x, y, s = 1, r = 0, brillo = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    {brillo > 0 ? <rect x={-150} y={-250} width={300} height={500} rx={60} fill="#7CF0C0" opacity={brillo * 0.4} /> : null}
    <rect x={-110} y={-210} width={220} height={420} rx={40} fill="#14201A" />
    <rect x={-96} y={-190} width={192} height={380} rx={28} fill="#F7F3E8" />
    <rect x={-96} y={-190} width={192} height={70} rx={28} fill="#2F9468" />
    {[0, 1, 2].map((i) => <rect key={i} x={-76} y={-90 + i * 80} width={152} height={60} rx={14} fill="#fff" stroke="#D8D0C0" strokeWidth={4} />)}
    <circle cx={50} cy={150} r={30} fill="#2F9468" />
    <path d="M36 150 L64 138 L52 166 Z" fill="#fff" />
  </g>
);

const Avion: React.FC<{x: number; y: number; s?: number; r?: number}> = ({x, y, s = 1, r = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <path d="M-60 0 L70 -50 L20 60 L0 14 Z" fill="#fff" stroke="#2F9468" strokeWidth={6} strokeLinejoin="round" />
    <path d="M0 14 L70 -50" stroke="#2F9468" strokeWidth={5} />
  </g>
);

const Corazon: React.FC<{x: number; y: number; s?: number; o?: number}> = ({x, y, s = 1, o = 1}) => (
  <path d="M0 30 C-50 -6 -40 -50 0 -26 C40 -50 50 -6 0 30 Z" transform={`translate(${x} ${y}) scale(${s})`} fill="#FF6B7A" opacity={o} />
);

const Interrog: React.FC<{x: number; y: number; s?: number; k: number; t: number}> = ({x, y, s = 1, k, t}) => k <= 0 ? null : (
  <g transform={`translate(${x} ${y + Math.sin(t * 4 + x) * 10}) rotate(${Math.sin(t * 3 + x) * 10}) scale(${back(k) * s})`}>
    <circle r={78} fill="#FFF4DC" opacity={0.95} />
    <Txt x={0} y={44} s={130} c="#C8352A">?</Txt>
  </g>
);

// Sello rojo «ERROR»
const Sello: React.FC<{x: number; y: number; k: number; texto: string}> = ({x, y, k, texto}) => k <= 0 ? null : (
  <g transform={`translate(${x} ${y}) rotate(-11) scale(${lerp(2.3, 1, easeIn(k))})`} opacity={clamp(k * 2)}>
    <rect x={-300} y={-110} width={600} height={210} rx={30} fill="#FFF2E8" opacity={0.92} />
    <rect x={-284} y={-94} width={568} height={178} rx={22} fill="none" stroke="#D42A1E" strokeWidth={18} />
    <Txt x={0} y={50} s={150} c="#D42A1E" ls={10}>{texto}</Txt>
  </g>
);

const Chispas: React.FC<{x: number; y: number; k: number; n?: number; r?: number; c?: string}> = ({x, y, k, n = 10, r = 220, c = '#FFE27A'}) => k <= 0 || k >= 1 ? null : (
  <g>{Array.from({length: n}, (_, i) => { const a = (i / n) * 6.28 + 0.3, q = easeOut(k); return <path key={i} d="M0 -22 L6 -6 L22 0 L6 6 L0 22 L-6 6 L-22 0 L-6 -6 Z" transform={`translate(${x + Math.cos(a) * r * q} ${y + Math.sin(a) * r * q}) scale(${1.4 * (1 - k)})`} fill={c} />; })}</g>
);

const Barrido: React.FC<{k: number; c?: string}> = ({k, c = '#FFF8EA'}) => k <= 0 ? null : (
  <g opacity={Math.sin(clamp(k) * Math.PI)}>{Array.from({length: 8}, (_, i) => <ellipse key={i} cx={lerp(-700, 1800, k) + (rnd(i, 5) - 0.5) * 500} cy={100 + i * 250} rx={520} ry={300} fill={c} opacity={0.9} />)}</g>
);

// ───────────────────────── fondos ─────────────────────────
type RL = [number, number, number, number]; // x y s vel
// Taller de relojero: pared verde botella, relojes colgados, lámparas de latón, estantería y mesa de madera oscura
const Taller: React.FC<{t: number; mesa?: number; relojes?: RL[]; ventana?: boolean; lamparas?: number[]}> = ({t, mesa = 1340, relojes = [], ventana = false, lamparas = [220, 860]}) => (
  <g>
    <rect x={-500} y={-500} width={2080} height={3000} fill="url(#cbPared)" />
    {Array.from({length: 16}, (_, i) => <rect key={i} x={-200 + i * 100} y={-500} width={44} height={3000} fill="#fff" opacity={0.035} />)}
    {Array.from({length: 30}, (_, i) => <path key={`f${i}`} d="M0 -14 L10 0 L0 14 L-10 0 Z" transform={`translate(${-150 + (i % 6) * 260 + (Math.floor(i / 6) % 2) * 130} ${300 + Math.floor(i / 6) * 220})`} fill="#E0B860" opacity={0.08} />)}
    {ventana ? (
      <g>
        <rect x={600} y={470} width={380} height={460} rx={20} fill="url(#cbCielo)" />
        <circle cx={800} cy={760} r={90} fill="#FFE6A0" opacity={0.9} />
        <path d="M600 860 Q700 800 800 850 T980 830 L980 930 L600 930 Z" fill="#C8604A" opacity={0.6} />
        <rect x={782} y={470} width={16} height={460} fill="#4A2A14" /><rect x={600} y={690} width={380} height={16} fill="#4A2A14" />
        <rect x={588} y={458} width={404} height={484} rx={24} fill="none" stroke="#5A3418" strokeWidth={22} />
      </g>
    ) : null}
    <rect x={-500} y={mesa - 380} width={2080} height={22} fill="#4A2A14" opacity={0.85} />
    {[60, 170, 300, 690, 800, 960].map((xx, i) => <g key={`j${i}`} opacity={0.55}><rect x={xx - 30} y={mesa - 470 - (i % 3) * 16} width={60} height={90 + (i % 3) * 16} rx={14} fill={['#C8803A', '#7A9A5A', '#D8B060', '#A84A2A', '#E8C880', '#6A8A9A'][i]} /><rect x={xx - 34} y={mesa - 484 - (i % 3) * 16} width={68} height={18} rx={6} fill="#5A3418" /></g>)}
    {relojes.map(([xx, yy, ss, vv], i) => <Reloj key={`r${i}`} x={xx} y={yy + Math.sin(t * 1.5 + i) * 4} s={ss} t={t} vel={vv} h={(i * 5) % 12} m={i * 17} />)}
    {lamparas.map((xx, i) => <Lampara key={`l${i}`} x={xx} y={460} t={t} s={0.9} />)}
    {Array.from({length: 12}, (_, i) => <circle key={`b${i}`} cx={rnd(i, 51) * 1080 + Math.sin(t * 0.5 + i) * 20} cy={480 + rnd(i, 52) * (mesa - 520)} r={30 + rnd(i, 53) * 50} fill="url(#gBok)" opacity={0.18} />)}
    <rect x={-500} y={mesa} width={2080} height={1200} fill="url(#cbMesaG)" />
    <rect x={-500} y={mesa} width={2080} height={1200} fill="#fff" filter="url(#madera)" opacity={0.35} />
    <rect x={-500} y={mesa - 4} width={2080} height={12} fill="#E8B070" opacity={0.6} />
  </g>
);

// Mesa del taller vista desde arriba (tablones)
const MesaArriba: React.FC<{t: number}> = ({t}) => (
  <g>
    <rect x={-600} y={-600} width={2280} height={3120} fill="url(#cbMesaA)" />
    <rect x={-600} y={-600} width={2280} height={3120} fill="#fff" filter="url(#madera)" opacity={0.3} />
    {Array.from({length: 9}, (_, i) => <rect key={i} x={-600} y={-300 + i * 300} width={2280} height={6} fill="#2A1208" opacity={0.45} />)}
    <ellipse cx={420 + Math.sin(t * 0.7) * 30} cy={760} rx={700} ry={600} fill="url(#cbLamp)" opacity={0.6} />
  </g>
);

// Dentro del líquido (microcorte): agua que puede volverse dorada
const Liquido: React.FC<{t: number; oro?: number; sup?: number}> = ({t, oro = 0, sup = -1000}) => (
  <g>
    <rect x={-600} y={-600} width={2280} height={3120} fill="#2A4A44" />
    <rect x={-600} y={sup} width={2280} height={3120} fill="url(#cbAguaL)" />
    {oro > 0 ? <rect x={-600} y={sup} width={2280} height={3120} fill="url(#cbCaldoL)" opacity={oro} /> : null}
    {Array.from({length: 7}, (_, i) => <path key={`c${i}`} d={`M${-200 + i * 220 + Math.sin(t + i) * 40} ${sup > 0 ? sup : -200} L${-100 + i * 220} 2200`} stroke="#fff" strokeWidth={60} opacity={0.05} />)}
    {Array.from({length: 26}, (_, i) => { const q = (t * (0.25 + rnd(i, 61) * 0.4) + rnd(i, 62)) % 1; return <circle key={i} cx={rnd(i, 63) * 1080 + Math.sin(t * 2 + i) * 20} cy={lerp(1900, Math.max(sup, 0) + 20, q)} r={6 + rnd(i, 64) * 22} fill="none" stroke="#fff" strokeWidth={4} opacity={0.4 * (1 - q)} />; })}
  </g>
);

// Cocina de casa: noche fría (calida 0) o lámpara cálida (calida 1)
const Casa: React.FC<{t: number; calida: number; mesa?: number}> = ({t, calida, mesa = 1420}) => (
  <g>
    <rect x={-500} y={-500} width={2080} height={3000} fill="url(#cbNoche)" />
    <rect x={-500} y={-500} width={2080} height={3000} fill="url(#cbAzulejo)" opacity={0.18 + calida * 0.55} />
    {Array.from({length: 13}, (_, i) => <line key={`h${i}`} x1={-500} x2={1580} y1={560 + i * 90} y2={560 + i * 90} stroke="#fff" strokeWidth={3} opacity={0.08} />)}
    {Array.from({length: 14}, (_, i) => <line key={`v${i}`} y1={560} y2={mesa} x1={i * 90} x2={i * 90} stroke="#fff" strokeWidth={3} opacity={0.08} />)}
    <rect x={60} y={-100} width={300} height={560} rx={16} fill="#0A1430" />
    <circle cx={270} cy={160} r={46} fill="#F4F0D8" opacity={0.9} /><circle cx={290} cy={150} r={40} fill="#0A1430" />
    {Array.from({length: 8}, (_, i) => <circle key={`e${i}`} cx={90 + rnd(i, 71) * 240} cy={-60 + rnd(i, 72) * 480} r={3} fill="#fff" opacity={0.7 * (0.5 + 0.5 * Math.sin(t * 3 + i))} />)}
    <rect x={52} y={-108} width={316} height={576} rx={20} fill="none" stroke="#3A2A20" strokeWidth={18} />
    <rect x={200} y={-108} width={16} height={576} fill="#3A2A20" />
    {calida > 0 ? <ellipse cx={540} cy={700} rx={900} ry={800} fill="url(#cbCalido)" opacity={calida} /> : null}
    <rect x={-500} y={mesa} width={2080} height={1200} fill={calida > 0.5 ? '#8A5A30' : '#2A3448'} />
    <rect x={-500} y={mesa} width={2080} height={1200} fill="#fff" filter="url(#madera)" opacity={0.25} />
    <rect x={-500} y={mesa - 6} width={2080} height={14} fill="#fff" opacity={0.25} />
  </g>
);

const Nevera: React.FC<{x: number; y: number; s?: number; t: number; abierta: number; llena?: number}> = ({x, y, s = 1, t, abierta, llena = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {abierta > 0 ? <path d="M-200 -300 L-900 -100 L-900 900 L-200 700 Z" fill="url(#cbFrio)" opacity={0.45 * abierta * (1 - llena * 0.5)} /> : null}
    <g filter="url(#cbMet)"><rect x={-220} y={-560} width={440} height={1120} rx={36} fill="#D8DEE4" /></g>
    <rect x={-190} y={-520} width={380} height={1040} rx={20} fill={llena > 0.5 ? '#FFF6E0' : '#E8F6FF'} />
    <rect x={-190} y={-520} width={380} height={1040} rx={20} fill="url(#cbFrio)" opacity={0.7} />
    {[-260, -20, 220].map((yy) => <rect key={yy} x={-190} y={yy} width={380} height={12} fill="#B8D0E0" />)}
    {llena > 0 ? (
      <g opacity={llena}>
        <rect x={-160} y={-360} width={90} height={100} rx={14} fill="#E8D8B0" /><rect x={-50} y={-390} width={70} height={130} rx={12} fill="#F4F4F4" stroke="#C8D0D8" strokeWidth={4} />
        <circle cx={90} cy={-300} r={46} fill="#D8402A" /><circle cx={140} cy={-110} r={40} fill="#7CB84A" />
        <path d="M-150 -40 L-40 -40 L-60 -110 L-130 -110 Z" fill="#F07A1E" /><ellipse cx={20} cy={-70} rx={70} ry={44} fill="#F4C050" />
        <rect x={-150} y={140} width={300} height={80} rx={20} fill="#6FA23A" />
      </g>
    ) : null}
    <rect x={-200} y={-560} width={0} height={0} />
    {abierta > 0 ? <g transform={`translate(220 0) scale(${lerp(1, -0.25, abierta)} 1)`}><rect x={-440} y={-560} width={440} height={1120} rx={36} fill="#C8CED4" /><rect x={-60} y={-200} width={20} height={240} rx={10} fill="#8A9298" /></g>
      : <g><rect x={-220} y={-560} width={440} height={1120} rx={36} fill="#CDD3D9" /><rect x={150} y={-200} width={20} height={240} rx={10} fill="#8A9298" /></g>}
  </g>
);

// ───────────────────────── más piezas de escena ─────────────────────────
const Colador: React.FC<{x: number; y: number; s?: number; r?: number; t: number; cara?: boolean; boca?: Boca; mx?: number}> = ({x, y, s = 1, r = 0, t, cara = true, boca = 'feliz', mx = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <Sombra x={0} y={190} rx={210} />
    <rect x={170} y={-16} width={210} height={30} rx={14} fill="url(#cbAcero)" />
    <g filter="url(#cbMet)"><path d="M-205 0 Q-195 175 0 185 Q195 175 205 0 Z" fill="url(#cbAcero)" /></g>
    {Array.from({length: 24}, (_, i) => <circle key={i} cx={-150 + (i % 8) * 43} cy={50 + Math.floor(i / 8) * 40} r={6} fill="#4E5860" opacity={0.6} />)}
    <ellipse rx={205} ry={52} fill="#5E6870" />
    <Pulpa x={0} y={-20} s={0.72} t={t} cara={cara} boca={boca} mx={mx} />
    <ellipse rx={205} ry={52} fill="none" stroke="#E8EEF2" strokeWidth={10} />
  </g>
);

const Hilos: React.FC<{x: number; y: number; n: number; len: number; t: number; w?: number; o?: number; ab?: number}> = ({x, y, n, len, t, w = 9, o = 0.8, ab = 18}) => (
  <g>{Array.from({length: n}, (_, i) => {
    const x0 = x + (i - (n - 1) / 2) * ab;
    const dd = Array.from({length: 10}, (_, k) => { const u = k / 9; return `${k ? 'L' : 'M'}${(x0 + (i - (n - 1) / 2) * u * 40 + Math.sin(u * 7 - t * 6 + i * 1.3) * 14 * u).toFixed(1)} ${(y - u * len).toFixed(1)}`; }).join(' ');
    return <path key={i} d={dd} stroke="#FF8A1E" strokeWidth={w} fill="none" strokeLinecap="round" opacity={o} />;
  })}</g>
);

const Termometro: React.FC<{x: number; y: number; s?: number; k: number}> = ({x, y, s = 1, k}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-30} y={-300} width={60} height={560} rx={30} fill="#F4F4F0" />
    <rect x={-14} y={lerp(160, -270, k)} width={28} height={lerp(100, 530, k)} rx={14} fill="#E0301E" />
    <circle cy={270} r={56} fill="#E0301E" stroke="#F4F4F0" strokeWidth={12} />
    {Array.from({length: 8}, (_, i) => <line key={i} x1={30} x2={52} y1={-240 + i * 56} y2={-240 + i * 56} stroke="#F4F4F0" strokeWidth={6} />)}
    <rect x={-22} y={-280} width={10} height={460} rx={5} fill="#fff" opacity={0.6} />
  </g>
);

const Procesador: React.FC<{id: string; x: number; y: number; s?: number; t: number; gira: number; boton: number; children?: React.ReactNode}> = ({id, x, y, s = 1, t, gira, boton, children}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <Sombra x={0} y={424} rx={320} />
    <path d="M-196 -336 L196 -336 L154 204 L-154 204 Z" fill="#E8F6F2" opacity={0.16} />
    <clipPath id={`cbPr${id}`}><path d="M-190 -330 L190 -330 L150 200 L-150 200 Z" /></clipPath>
    <g clipPath={`url(#cbPr${id})`}>
      {children}
      {gira > 0 ? <g><ellipse cy={150} rx={140} ry={26} fill="#D8E0E8" opacity={0.75} />{[0, 1, 2].map((i) => <path key={i} d={`M${-120 + i * 20} ${120 - i * 30} A140 40 0 0 0 ${120 - i * 20} ${120 - i * 30}`} stroke="#fff" strokeWidth={6} fill="none" opacity={0.5} transform={`rotate(${Math.sin(t * 30 + i) * 8} 0 150)`} />)}</g>
        : <g transform={`rotate(${t * 20} 0 150)`}><path d="M-130 150 L0 136 L130 150 L0 164 Z" fill="#C8D0D8" /></g>}
    </g>
    <rect x={-12} y={150} width={24} height={60} fill="#8A949C" />
    <path d="M-196 -336 L196 -336 L154 204 L-154 204 Z" fill="none" stroke="#F4FBF8" strokeWidth={10} opacity={0.75} strokeLinejoin="round" />
    <path d="M-160 -300 L-128 170" stroke="#fff" strokeWidth={16} opacity={0.35} strokeLinecap="round" />
    <path d="M190 -260 C320 -250 320 60 166 80" stroke="#E8F6F2" strokeWidth={34} fill="none" opacity={0.45} strokeLinecap="round" />
    <rect x={-214} y={-372} width={428} height={48} rx={18} fill="#2E3A36" />
    <g filter="url(#cbMet)"><path d="M-220 200 L220 200 L254 424 L-254 424 Z" fill="#3E5A50" /></g>
    {gira > 0 ? <circle cx={0} cy={320} r={80} fill="url(#cbHalo)" opacity={0.6} /> : null}
    <circle cx={0} cy={320} r={48 * (1 - boton * 0.2)} fill={gira > 0 ? '#5FE08A' : '#3FB06A'} stroke="#1E3A2A" strokeWidth={8} />
  </g>
);

const Cronometro: React.FC<{x: number; y: number; s?: number; t: number; vel: number; m?: number}> = ({x, y, s = 1, t, vel, m = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-22} y={-160} width={44} height={40} rx={10} fill="url(#cbLaton)" />
    <rect x={-40} y={-178} width={80} height={24} rx={10} fill="#C89038" />
    <Reloj x={0} y={0} t={t} vel={vel} m={m} h={0} />
  </g>
);

// Pinzas de relojero (primer plano)
const Pinzas: React.FC<{x: number; y: number; r?: number; s?: number}> = ({x, y, r = 0, s = 1}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <path d="M0 -8 L-300 -30 L-300 -14 L0 4 Z" fill="url(#cbAcero)" />
    <path d="M0 8 L-300 30 L-300 14 L0 -4 Z" fill="url(#cbAcero)" />
    <rect x={-10} y={-14} width={60} height={28} rx={10} fill="#8A949C" />
  </g>
);

// Plano cenital de la olla del gancho (se repite al final)
const PlanoOlla: React.FC<{id: string; t: number; vel: number; sud: number}> = ({id, t, vel, sud}) => (
  <g>
    <MesaArriba t={t} />
    <Engranaje x={100} y={1560} r={90} t={t} />
    <Engranaje x={250} y={1680} r={56} t={t} v={-64} />
    <Engranaje x={990} y={1180} r={60} t={t} v={-50} />
    <Reloj x={160} y={620} s={0.5} t={t} vel={vel * 0.7} h={3} cadena />
    <Reloj x={900} y={1560} s={0.55} t={t} vel={vel * 1.2} h={7} cadena />
    <Pinzas x={1000} y={1400} r={-30} />
    <OllaArriba id={id} x={540} y={1030} t={t} hierve={1 + sud * 1.5}>
      {Array.from({length: 6}, (_, i) => <ellipse key={i} cx={Math.cos(i * 1.1) * 280} cy={Math.sin(i * 1.1) * 280 + Math.sin(t * 2 + i) * 10} rx={34} ry={30} fill="#F07A1E" stroke="#C24A0C" strokeWidth={6} />)}
      <Apio x={200} y={-170} s={0.6} r={35 + Math.sin(t * 3) * 6} t={t} boca="o" sud={sud} mx={-0.5} my={0.4} />
      <Cebolla x={-215} y={-165} s={0.52} r={-15} t={t} boca={sud > 0.5 ? 'o' : 'triste'} sud={sud} mx={0.5} my={0.5} />
      <Apio x={-205} y={190} s={0.5} r={-50} t={t} boca="triste" sud={sud} mx={0.6} my={-0.5} />
      <Cebolla x={225} y={205} s={0.46} r={20} t={t} boca="o" sud={sud} mx={-0.6} my={-0.4} />
      <Zanahoria x={0} y={40} s={0.76} r={-26 + Math.sin(t * 2.5) * 5} t={t} boca={sud > 0.4 ? 'o' : 'triste'} sud={sud} br={sud} mx={0.2} my={-0.6} />
    </OllaArriba>
    {[0, 1, 2].map((i) => <path key={i} d={`M${380 + i * 160} 1000 c-60 -60 60 -120 0 -180 c-60 -60 60 -120 0 -180`} stroke="#FFFFFF" strokeWidth={14} fill="none" opacity={0.3} strokeLinecap="round" strokeDasharray="60 40" strokeDashoffset={-t * 160 - i * 40} />)}
    <Vaho t={t} x={540} y={1000} w={600} n={8} alto={460} o={0.45} />
    <Reloj x={860} y={590} s={0.85} t={t} vel={vel} h={10} />
  </g>
);

// ───────────────────────── escenas ─────────────────────────
// e0 · «Hierves las verduras una hora para el caldo. Ese es el error.»
const EscGancho: React.FC<E> = ({t, d, c}) => {
  const tHora = c('hora'), tCal = c('caldo'), tErr = c('error');
  const vel = lerp(0.5, 4, ease(prog(t, tHora - 0.1, tHora + 0.3)));
  const sud = prog(t, tHora, tHora + 0.3);
  if (t < tCal) {
    return (
      <g>
        <LuzDefs /><CbDefs />
        <Cam z={1.06 + t * 0.06 + golpe(t, tHora, 0.3) * 0.05} fx={540} fy={1020} rot={t * 4}>
          <PlanoOlla id="g0" t={t} vel={vel} sud={sud} />
        </Cam>
        <Vin />
      </g>
    );
  }
  const tb = t - tCal, sh = golpe(t, tErr, 0.4);
  return (
    <g>
      <LuzDefs /><CbDefs />
      <Cam z={1.0 + tb * 0.05} fx={540} fy={1010} rot={Math.sin(t * 60) * sh * 1.5}>
        <Taller t={t} mesa={1460} relojes={[[150, 580, 0.5, vel * 0.8], [400, 520, 0.36, vel * 1.3]]} lamparas={[560]} />
        <Reloj x={860} y={610} s={0.9} t={t} vel={vel} h={10} tiembla={sh} />
        <OllaCorte id="g0b" x={540} y={1150} w={800} h={560} t={t} nivel={0.8} fuego={1}>
          <Cebolla x={-250} y={90} s={0.42} r={-10} t={t} boca="o" sud={1} mx={0.6} my={-0.3} />
          <Apio x={260} y={70} s={0.45} r={25} t={t} boca="triste" sud={1} mx={-0.6} />
          <Zanahoria x={0} y={70} s={0.5} r={-30 + Math.sin(t * 3) * 6} t={t} boca={t > tErr ? 'o' : 'triste'} sud={1} br={0.6 + sh * 0.4} my={-0.7} />
        </OllaCorte>
        <Vaho t={t} x={540} y={860} w={700} n={9} alto={380} o={0.5} />
        <g transform={`translate(80 1700) rotate(-35)`} filter="url(#vDuro)"><rect x={-30} y={-420} width={60} height={420} rx={26} fill="#B8783A" /><ellipse cx={0} cy={-470} rx={80} ry={110} fill="#C8884A" /></g>
        <Engranaje x={1020} y={1640} r={110} t={t} o={0.9} />
      </Cam>
      <Sello x={540} y={800} k={prog(t, tErr - 0.12, tErr)} texto="ERROR" />
      <Chispas x={540} y={800} k={prog(t, tErr, tErr + 0.4)} n={12} r={420} c="#FF6A4A" />
      <Barrido k={prog(t, d - 0.22, d + 0.08)} />
      <Vin />
    </g>
  );
};

// e1 · «Y el final: una tortilla hecha con lo que tirabas.»
const EscFinal: React.FC<E> = ({t, d, c}) => {
  const tTor = c('tortilla'), tTir = c('tirabas');
  if (t < tTir) {
    const lev = easeOut(prog(t, tTor - 0.08, tTor + 0.22)), kT = pop(t, tTor, 0.25);
    return (
      <g>
        <LuzDefs /><CbDefs />
        <Cam z={1.04 + t * 0.05} fx={540} fy={1080}>
          <Taller t={t} mesa={1220} ventana relojes={[[160, 580, 0.45, 0.4], [400, 520, 0.3, 0.6]]} lamparas={[380]} />
          <Cubo x={920} y={1120} s={0.5} t={t} boca="feliz" mx={-0.6} />
          <Colador x={190} y={1250} s={0.62} r={-6} t={t} boca="feliz" mx={1} />
          <Plato x={540} y={1360} s={0.95} ry={0.36} />
          {kT > 0 ? <Tortilla x={540} y={1330} s={0.8 * kT} vy={0.38} t={t} humo={false} /> : null}
          {kT > 0 ? <Vaho t={t} x={540} y={1300} w={300} n={6} alto={380} o={0.55} /> : null}
          {lev < 1 ? (
            <g transform={`translate(${540 + lev * 200} ${1330 - lev * 760}) rotate(${lev * 30})`} opacity={1 - prog(t, tTor + 0.12, tTor + 0.3)}>
              <g filter="url(#cbMet)"><path d="M-300 0 Q-300 -300 0 -310 Q300 -300 300 0 Z" fill="url(#cbAcero)" /></g>
              <circle cy={-330} r={34} fill="url(#cbAcero)" />
              <path d="M-220 -100 Q-200 -230 -60 -270" stroke="#fff" strokeWidth={16} fill="none" opacity={0.6} strokeLinecap="round" />
              <rect x={-320} y={-10} width={640} height={24} rx={12} fill="#9AA4AC" />
            </g>
          ) : null}
          <Chispas x={540} y={1250} k={prog(t, tTor, tTor + 0.5)} n={12} r={340} />
          <Huevo x={850} y={1160} s={0.62} t={t} boca={t > tTor ? 'risa' : 'feliz'} mx={-0.7} my={0.3} />
          <Zanahoria x={160} y={1640} s={1.05} r={16} t={t} boca={t > tTor ? 'o' : 'feliz'} mx={0.8} my={-0.3} />
          <Rot x={260} y={990} ax={200} ay={1200} k={prog(t, 0.25, 0.55)}>pulpa</Rot>
        </Cam>
        <Vin />
      </g>
    );
  }
  const salta = golpe(t, tTir + 0.04, 0.3), hunde = easeIn(prog(t, tTir + 0.28, d));
  return (
    <g>
      <LuzDefs /><CbDefs />
      <Cam z={1.02} fx={540} fy={980}>
        <Taller t={t} mesa={1390} relojes={[[860, 580, 0.55, 1.5], [640, 500, 0.3, 0.8]]} lamparas={[300]} />
        <Cubo x={400} y={1160 - salta * 130 + hunde * 520} s={1.35} r={-8 * salta + Math.sin(t * 40) * 3} t={t} boca="o" tapa={1 - hunde} mx={0.8} />
        <Sudor t={t} k={1} x={400} y={900 + hunde * 520} w={150} />
        <rect x={-500} y={1390} width={2080} height={700} fill="url(#cbMesaG)" />
        <rect x={-500} y={1386} width={2080} height={12} fill="#E8B070" opacity={0.6} />
        <Colador x={780} y={1260} s={1.0} r={-18} t={t} boca="risa" mx={-1} />
        <Tortilla x={170} y={1580} s={0.55} vy={0.5} r={-10} t={t} humo={false} />
      </Cam>
      <Vin />
    </g>
  );
};

// e2 · «El calor largo gasta vitaminas.»
const EscVitaminas: React.FC<E> = ({t, d, c}) => {
  const tLar = c('largo'), tGas = c('gasta'), tVit = c('vitaminas');
  const vel = t < tLar ? 0.8 : 5, SUP = 640;
  const est = Array.from({length: 7}, (_, i) => {
    const q = clamp((t + 0.8 - i * 0.2) / 1.6), x0 = 330 + rnd(i, 81) * 420, y0 = 1300 - rnd(i, 82) * 300;
    return {x: x0 + Math.sin(t * 3 + i) * 30, y: lerp(y0, 520 + rnd(i, 83) * 90, ease(q)), apaga: ease(prog(t, tGas + i * 0.09, tGas + i * 0.09 + 0.15))};
  });
  return (
    <g>
      <LuzDefs /><CbDefs />
      <Cam z={1.0 + t * 0.05 + golpe(t, tGas, 0.25) * 0.08} fx={540} fy={1010}>
        <Liquido t={t} sup={SUP} oro={0.15} />
        <Vaho t={t} x={540} y={SUP} w={900} n={10} alto={300} o={0.55} />
        <ellipse cx={540} cy={1950} rx={800} ry={260} fill="url(#gFuego)" opacity={0.8} />
        {[-10, 1040].map((xx, i) => <rect key={i} x={xx} y={SUP - 200} width={50} height={1600} fill="url(#cbOllaL)" />)}
        <Termometro x={120} y={1080} s={0.8} k={0.55 + 0.4 * ease(prog(t, tLar - 0.1, tLar + 0.6))} />
        <Reloj x={890} y={800} s={0.55} t={t} vel={vel} tiembla={golpe(t, tLar, 0.4)} />
        <Zanahoria x={540} y={1230} s={1.05} r={-16} t={t} boca={t > tGas ? 'triste' : 'o'} sud={1} mx={0.3} my={-0.8} />
        {est.map((e, i) => <Estrella key={i} x={e.x} y={e.y} s={0.7} t={t} apaga={e.apaga} />)}
        <Rot x={720} y={1480} ax={est[2].x} ay={est[2].y + 40} k={prog(t, tVit - 0.15, tVit + 0.15)}>vitaminas</Rot>
      </Cam>
      {t > d - 0.2 ? <g><circle cx={540} cy={1000} r={prog(t, d - 0.2, d) * 1300} fill="#FFF8EA" opacity={0.85} /><circle cx={540} cy={1000} r={prog(t, d - 0.2, d) * 1300 + 30} fill="none" stroke="#fff" strokeWidth={30} /></g> : null}
      <Vin />
    </g>
  );
};

// e3 · «Primero: tritura todo unos segundos, como arena.»
const EscTritura: React.FC<E> = ({t, d, c}) => {
  const tTri = c('tritura'), tSeg = c('segundos'), tAre = c('arena');
  if (t < tSeg) {
    const on = t > tTri ? 1 : 0, giro = (t - tTri) * 720 * on;
    const caida = (i: number) => ease(prog(t, -0.35 + i * 0.16, 0.35 + i * 0.16));
    return (
      <g>
        <LuzDefs /><CbDefs />
        <Cam z={1.04 + t * 0.04 + golpe(t, tTri, 0.25) * 0.06} fx={540} fy={1020} rot={on * Math.sin(t * 50) * 0.5}>
          <Taller t={t} mesa={1420} relojes={[[140, 580, 0.45, 0.5], [380, 520, 0.3, 0.9]]} lamparas={[560]} />
          <g transform="translate(150 1530) rotate(-8)" filter="url(#vDuro)"><rect x={-260} y={-60} width={480} height={120} rx={20} fill="url(#gTabla)" /></g>
          <Procesador id="a" x={540} y={1000} t={t} gira={on} boton={golpe(t, tTri, 0.3)}>
            <Zanahoria x={-40} y={lerp(-760, 0, caida(0))} s={0.34} r={on ? giro : -20} t={t} boca="o" mx={0} my={-1} br={1} />
            <Cebolla x={90} y={lerp(-760, 60, caida(1))} s={0.32} r={on ? -giro : 10} t={t} boca="o" my={-1} />
            <Apio x={-100} y={lerp(-760, 80, caida(2))} s={0.34} r={on ? giro * 1.3 : 30} t={t} boca="o" my={-1} />
          </Procesador>
          <Cronometro x={880} y={760} s={0.6} t={t} vel={on * 0.5} />
          <Chispas x={540} y={1320} k={prog(t, tTri, tTri + 0.4)} n={8} r={160} c="#7CF0A0" />
        </Cam>
        <Vin />
      </g>
    );
  }
  const kP = pop(t, tAre, 0.3);
  return (
    <g>
      <LuzDefs /><CbDefs />
      <Cam z={1.0} fx={540} fy={980} rot={Math.sin(t * 50) * 0.6}>
        <Taller t={t} mesa={1400} relojes={[[620, 520, 0.32, 1.2]]} lamparas={[380]} />
        <g transform="translate(800 1430)" filter="url(#vDuro)"><rect x={-260} y={-50} width={520} height={100} rx={20} fill="url(#gTabla)" /></g>
        <Procesador id="b" x={360} y={1000} s={1.1} t={t} gira={1} boton={0}>
          {Array.from({length: 110}, (_, i) => { const a = t * (7 + rnd(i, 91) * 4) + i, rr = 30 + rnd(i, 92) * 150, yy = -260 + rnd(i, 93) * 420; return <circle key={i} cx={Math.cos(a) * rr * (0.7 + (yy + 260) / 1400)} cy={yy + Math.sin(a) * 18} r={4 + rnd(i, 94) * 6} fill={i % 3 === 0 ? '#7CB84A' : i % 3 === 1 ? '#F8E0A8' : '#F07A1E'} />; })}
        </Procesador>
        {[0, 1, 2].map((i) => <path key={i} d={`M${600 + i * 30} ${800 + i * 60} q30 30 0 60 q-30 30 0 60`} stroke="#FFE8A8" strokeWidth={8} fill="none" opacity={0.6} strokeLinecap="round" transform={`translate(${Math.sin(t * 40 + i) * 6} 0)`} />)}
        <Cronometro x={840} y={720} s={0.72} t={t} vel={0.5} m={t * 10} />
        {kP > 0 ? (
          <g transform={`translate(800 1390) scale(${kP})`}>
            <path d="M-220 30 Q-120 -150 0 -160 Q120 -150 220 30 Z" fill="#E8862E" />
            {Array.from({length: 70}, (_, i) => <circle key={i} cx={(rnd(i, 95) - 0.5) * 400 * (1 - rnd(i, 96) * 0.6)} cy={20 - rnd(i, 96) * 160} r={4 + rnd(i, 97) * 5} fill={i % 3 === 0 ? '#7CB84A' : i % 3 === 1 ? '#F8E0A8' : '#C8560E'} />)}
            {[[-100, -40], [10, -100], [110, -30]].map(([a, b], i) => <g key={i}><Part x={a} y={b} s={0.5} t={t} seed={i + 2} boca="o" /><Espiral x={a - 16} y={b - 3} t={t} s={0.3} /><Espiral x={a + 16} y={b - 3} t={-t} s={0.3} /></g>)}
          </g>
        ) : null}
        <Rot x={800} y={1080} ax={800} ay={1260} k={prog(t, tAre + 0.05, tAre + 0.3)}>arena</Rot>
      </Cam>
      <Vin />
    </g>
  );
};

// e4 · «Más superficie, y el caldo sale en menos rato.»
const EscSuperficie: React.FC<E> = ({t, d, c}) => {
  const tSup = c('superficie'), tCal = c('caldo'), tMen = c('menos'), tRat = c('rato');
  const br = ease(prog(t, tSup - 0.1, tSup + 0.3));
  const PT: P[] = Array.from({length: 12}, (_, i) => ({x: 660 + (i % 3) * 140 + (Math.floor(i / 3) % 2) * 50, y: 760 + Math.floor(i / 3) * 170}));
  if (t < tCal) {
    return (
      <g>
        <LuzDefs /><CbDefs />
        <Cam z={1.0 + t * 0.05} fx={540} fy={1040}>
          <Liquido t={t} />
          <line x1={540} y1={470} x2={540} y2={1600} stroke="#fff" strokeWidth={8} strokeDasharray="30 20" opacity={0.5} />
          <Hilos x={270} y={860} n={2} len={260} t={t} w={10} ab={60} />
          <g transform={`translate(270 1010) rotate(${Math.sin(t * 2) * 5})`}>
            <g filter="url(#cbZan)"><ellipse rx={175} ry={180} fill="url(#cbZanG)" /></g>
            <ellipse rx={110} ry={115} fill="#FFA24A" opacity={0.6} />
            <ellipse rx={50} ry={52} fill="#FFC27A" opacity={0.7} />
            <Cara t={t} y={-10} s={0.6} boca="triste" mx={0.6} sep={60} />
          </g>
          {PT.map((p, i) => <Hilos key={`h${i}`} x={p.x} y={p.y - 40} n={br > 0.5 ? 4 : 2} len={110 + br * 70} t={t + i} w={6} ab={14} o={0.5 + br * 0.4} />)}
          {PT.map((p, i) => <Part key={i} x={p.x + Math.sin(t * 3 + i) * 6} y={p.y} s={0.55} t={t} seed={i + 1} glow={br * (0.6 + 0.3 * Math.sin(t * 10 + i))} boca={br > 0.5 ? 'risa' : 'feliz'} mx={-0.5} />)}
          <Gota x={470 + Math.sin(t * 2) * 30} y={1480} s={0.5} t={t} fill="#9FD8F0" boca="feliz" mx={1} />
          <Gota x={980} y={640 + Math.sin(t * 2.4) * 20} s={0.4} t={t} fill="#9FD8F0" boca="risa" mx={-1} />
          <Rot x={270} y={1330} ax={270} ay={1190} k={prog(t, 0.05, 0.3)}>trozo</Rot>
          <Rot x={800} y={1480} ax={800} ay={1300} k={prog(t, tSup, tSup + 0.25)}>picado</Rot>
        </Cam>
        <Vin />
      </g>
    );
  }
  const oro = ease(prog(t, tMen - 0.1, tMen + 0.4)), arco = lerp(350, 100, ease(prog(t, tMen - 0.2, tRat + 0.1)));
  const P2: P[] = Array.from({length: 9}, (_, i) => ({x: 200 + (i % 3) * 340 + (Math.floor(i / 3) % 2) * 60, y: 920 + Math.floor(i / 3) * 230}));
  return (
    <g>
      <LuzDefs /><CbDefs />
      <Cam z={1.0 + (t - tCal) * 0.06} fx={540} fy={1020}>
        <Liquido t={t} oro={oro} />
        {P2.map((p, i) => <Hilos key={`h${i}`} x={p.x} y={p.y - 50} n={4} len={190} t={t + i} w={8} ab={18} o={0.85} />)}
        {P2.map((p, i) => <Part key={i} x={p.x + Math.sin(t * 3 + i) * 8} y={p.y} s={0.85} t={t} seed={i + 3} glow={0.6} boca={oro > 0.5 ? 'risa' : 'feliz'} mx={0.2} my={-0.5} />)}
        <Gota x={380} y={1500} s={0.55} t={t} fill="#9FD8F0" boca="risa" mx={0.6} my={-0.6} />
        <Gota x={760} y={1520} s={0.5} t={t} fill="#9FD8F0" boca="feliz" mx={-0.6} my={-0.6} />
        <Reloj x={540} y={640} s={0.95} t={0} vel={0} m={lerp(0, 15, oro)} h={0} arco={arco} tick={prog(t, tRat + 0.15, tRat + 0.4)} />
      </Cam>
      <Barrido k={prog(t, d - 0.22, d + 0.08)} c="#FFD678" />
      <Vin />
    </g>
  );
};

// e5 · «Falta algo para sacar el naranja de la zanahoria.»
const EscFalta: React.FC<E> = ({t, d, c}) => {
  const tFal = c('Falta'), tNar = c('naranja'), tZan = c('zanahoria');
  const z = lerp(1, 1.2, ease(prog(t, tNar - 0.25, tNar + 0.15)));
  const PS: [number, number, number][] = [[300, 960, 0.95], [760, 920, 1.0], [520, 1220, 1.1], [240, 1380, 0.85], [820, 1350, 0.9], [560, 820, 0.7]];
  const pulso = t > tNar ? 0.5 + 0.5 * Math.sin((t - tNar) * 16) : 0.3;
  const kB = ease(prog(t, d - 0.5, d));
  return (
    <g>
      <LuzDefs /><CbDefs />
      <Cam z={z} fx={540} fy={1040}>
        <OllaArriba id="f5" x={540} y={1060} s={2.05} t={t} caldo="url(#cbCaldoA)" hierve={0.6} />
        {Array.from({length: 14}, (_, i) => <path key={i} d="M0 -16 C12 -8 12 8 0 16 C-12 8 -12 -8 0 -16 Z" transform={`translate(${rnd(i, 101) * 1080 + Math.sin(t + i) * 20} ${500 + rnd(i, 102) * 1100}) rotate(${t * 30 + i * 40}) scale(1.4)`} fill="#4C9A40" opacity={0.8} />)}
        <ellipse cx={lerp(-400, 120, kB)} cy={900} rx={300} ry={520} fill="#2A1208" opacity={0.4 * kB} filter="url(#b22)" />
        {PS.map(([x, y, s], i) => (
          <g key={i}>
            <circle cx={x} cy={y} r={44 * s} fill="url(#cbNar)" opacity={pulso} />
            <Part x={x + Math.sin(t * 2 + i) * 8} y={y} s={s} t={t} seed={i + 5} boca={i % 2 ? 'o' : 'triste'} rasca={i < 4 ? 1 : 0} mx={i % 2 ? -0.4 : 0.4} my={-0.6} />
            {[[-38, 30], [34, 34], [0, 44]].map(([a, b], k) => <circle key={k} cx={x + a * s} cy={y + b * s} r={10 * s * (0.8 + pulso * 0.6)} fill="#E8500A" opacity={0.9} />)}
          </g>
        ))}
        <Interrog x={540} y={700} s={1.25} k={prog(t, tFal - 0.05, tFal + 0.25)} t={t} />
        <Rot x={760} y={1560} ax={820} ay={1390} k={prog(t, tZan - 0.1, tZan + 0.2)}>zanahoria</Rot>
      </Cam>
      {kB > 0 ? <Botella x={lerp(-260, 170, kB)} y={720} s={0.9} r={128} t={t} cara={false} /> : null}
      <Vin />
    </g>
  );
};

// Molécula de betacaroteno (cadena con un anillo en cada punta)
const HEX = Array.from({length: 6}, (_, i) => `${i ? 'L' : 'M'}${(Math.cos(i * 1.047) * 20).toFixed(1)} ${(Math.sin(i * 1.047) * 20).toFixed(1)}`).join(' ') + ' Z';
const Mol: React.FC<{x: number; y: number; r?: number; s?: number; o?: number}> = ({x, y, r = 0, s = 1, o = 1}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} opacity={o}>
    <path d={`M-90 0 ${Array.from({length: 12}, (_, i) => `l15 ${i % 2 ? 10 : -10}`).join(' ')}`} stroke="#FF6A00" strokeWidth={8} fill="none" strokeLinejoin="round" strokeLinecap="round" />
    <path d={HEX} transform="translate(-112 0)" stroke="#FF6A00" strokeWidth={7} fill="#FFB050" />
    <path d={HEX} transform="translate(112 0)" stroke="#FF6A00" strokeWidth={7} fill="#FFB050" />
  </g>
);

// e6 · «¡Aceite! El betacaroteno se disuelve en grasa.»
const EscAceite: React.FC<E> = ({t, d, c}) => {
  const tAce = c('Aceite'), tEl = c('El'), tBet = c('betacaroteno'), tDis = c('disuelve'), tGra = c('grasa');
  if (t < tEl) {
    const ch = prog(t, tAce - 0.08, tAce + 0.08);
    return (
      <g>
        <LuzDefs /><CbDefs />
        <Cam z={1.08 - t * 0.05} fx={540} fy={1060} rot={golpe(t, tAce, 0.3) * 1.5}>
          <Taller t={t} mesa={1500} relojes={[[870, 560, 0.5, 0.6], [150, 600, 0.4, 0.9]]} lamparas={[700]} />
          <rect x={70} y={1380} width={940} height={600} fill="url(#cbOllaL)" />
          <ellipse cx={540} cy={1380} rx={490} ry={130} fill="#E85A44" />
          <ellipse cx={540} cy={1385} rx={456} ry={108} fill="url(#cbCaldoA)" />
          {[0, 1, 2].map((i) => { const q = ((t - tAce) * 2.5 + i / 3) % 1; return t > tAce ? <ellipse key={i} cx={550} cy={1370} rx={30 + q * 200} ry={8 + q * 50} fill="none" stroke="#FFF4C0" strokeWidth={6} opacity={1 - q} /> : null; })}
          <Vaho t={t} x={540} y={1360} w={700} n={7} alto={420} o={0.45} />
          {ch > 0 ? <path d={`M532 901 Q540 ${lerp(901, 1130, ch)} 548 ${lerp(901, 1365, ch)}`} stroke="url(#cbAceG)" strokeWidth={16} fill="none" strokeLinecap="round" /> : null}
          {ch > 0 ? <path d={`M532 901 Q540 1130 548 ${lerp(901, 1365, ch)}`} stroke="#FFFBE0" strokeWidth={5} fill="none" strokeDasharray="20 30" strokeDashoffset={-t * 300} opacity={0.8} /> : null}
          <Gota x={640} y={1310 - pop(t, tAce + 0.3, 0.3) * 30} s={0.5 * pop(t, tAce + 0.3, 0.3)} t={t} fill="url(#cbAceG)" boca="risa" mx={-0.5} />
          <Botella x={330} y={760} s={0.85} r={125} t={t} cara={false} />
          <Zanahoria x={870} y={1180} s={0.55} t={t} boca="o" mx={-0.8} my={-0.3} br={golpe(t, tAce, 0.6)} />
          <Chispas x={548} y={1360} k={prog(t, tAce + 0.1, tAce + 0.5)} n={10} r={180} />
        </Cam>
        <Vin />
      </g>
    );
  }
  const kM = ease(prog(t, tEl, tDis + 0.1)), dis = ease(prog(t, tDis - 0.05, tDis + 0.35));
  const G0: P = {x: 660, y: 1020};
  return (
    <g>
      <LuzDefs /><CbDefs />
      <Cam z={1.0 + (t - tEl) * 0.05} fx={540} fy={1010}>
        <Liquido t={t} oro={0.55} />
        <Part x={230} y={1180} s={2.0} t={t} seed={4} boca={kM > 0.2 ? 'risa' : 'feliz'} mx={0.8} />
        <Part x={160} y={700} s={0.9} t={t} seed={9} boca="o" mx={1} my={0.4} />
        <Part x={920} y={1540} s={1.1} t={t} seed={11} boca="feliz" mx={-1} my={-0.6} />
        <Gota x={150} y={1520} s={0.55} t={t} fill="#BFE6F4" boca="o" mx={1} my={-0.5} o={0.9} />
        <Gota x={960} y={660} s={0.45} t={t} fill="#BFE6F4" boca="feliz" mx={-1} my={0.5} o={0.9} />
        {Array.from({length: 8}, (_, i) => {
          const a: P = {x: 300 + rnd(i, 111) * 90, y: 1000 + rnd(i, 112) * 220}, b: P = {x: G0.x + (rnd(i, 113) - 0.5) * 180, y: G0.y + (rnd(i, 114) - 0.5) * 180};
          const q = clamp(kM * 1.3 - i * 0.04);
          return <Mol key={i} x={lerp(a.x, b.x, q)} y={lerp(a.y, b.y, q) - Math.sin(q * Math.PI) * 120 + Math.sin(t * 4 + i) * 8} r={t * 60 + i * 40} s={0.55} o={1 - dis * 0.85} />;
        })}
        <g transform={`translate(${G0.x} ${G0.y}) scale(${1 + golpe(t, tDis + 0.2, 0.4) * 0.08})`}>
          <circle r={330} fill="url(#cbHalo)" opacity={0.3 + dis * 0.6} />
          <circle r={230} fill="url(#cbAceG)" />
          <circle r={230} fill="#FF7A10" opacity={dis * 0.55} />
          <ellipse cx={-90} cy={-110} rx={60} ry={34} fill="#fff" opacity={0.7} transform="rotate(-30 -90 -110)" />
          <Cara t={t} y={10} s={0.85} boca={dis > 0.5 ? 'risa' : 'feliz'} mx={-0.6} sep={62} />
        </g>
        <Rot x={350} y={1480} ax={420} ay={1180} k={prog(t, tBet - 0.05, tBet + 0.25)}>betacaroteno</Rot>
        <Rot x={850} y={1380} ax={760} ay={1150} k={prog(t, tGra - 0.1, tGra + 0.2)}>grasa</Rot>
        <Chispas x={G0.x} y={G0.y} k={prog(t, tDis + 0.2, tDis + 0.7)} n={12} r={320} c="#FFB040" />
      </Cam>
      <Vin />
    </g>
  );
};

const Ensalada: React.FC<{x: number; y: number; s?: number; t: number; triste?: number; brillo?: number}> = ({x, y, s = 1, t, triste = 0, brillo = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {brillo > 0 ? <circle r={300} fill="url(#cbHalo)" opacity={brillo * 0.6} /> : null}
    <Plato x={0} y={0} s={0.62} />
    <g filter="url(#vHoja)">{Array.from({length: 6}, (_, i) => <path key={i} d="M0 0 C30 -40 90 -40 120 0 C90 40 30 40 0 0 Z" fill={i % 2 ? '#2F7A34' : '#3F9A40'} transform={`rotate(${i * 60 + 10}) translate(10 0)`} />)}</g>
    {[0, 1, 2].map((i) => <path key={`t${i}`} d="M-40 0 A40 40 0 0 1 40 0 Z" fill="#E0402A" transform={`rotate(${i * 120 + 40}) translate(0 -110)`} />)}
    {Array.from({length: 5}, (_, i) => <g key={`z${i}`} transform={`rotate(${i * 72 + 20}) translate(0 -70)`}><circle r={26} fill="#F07A1E" /><circle r={12} fill="#FFA24A" /></g>)}
    <g transform="translate(0 10)"><circle r={50} fill="#F07A1E" /><circle r={30} fill="#FFA24A" opacity={0.6} /><Cara t={t} y={-6} s={0.26} boca={triste > 0.5 ? 'triste' : brillo > 0.5 ? 'risa' : 'feliz'} sep={52} /></g>
    {triste > 0 ? <circle r={215} fill="#20242A" opacity={triste * 0.5} /> : null}
    {brillo > 0 ? [0, 1, 2, 3].map((i) => <path key={`s${i}`} d="M0 -22 L6 -6 L22 0 L6 6 L0 22 L-6 6 L-22 0 L-6 -6 Z" transform={`translate(${Math.cos(i * 1.6 + 0.5) * 150} ${Math.sin(i * 1.6 + 0.5) * 150}) scale(${0.6 + 0.4 * Math.sin(t * 8 + i)})`} fill="#FFF4B0" opacity={brillo} />) : null}
  </g>
);

// e7 · «En un estudio, sin grasa casi no absorbieron carotenoides.»
const EscEstudio: React.FC<E> = ({t, d, c}) => {
  const tSin = c('sin'), tAbs = c('absorbieron'), tCar = c('carotenoides');
  if (t < tSin) {
    return (
      <g>
        <LuzDefs /><CbDefs />
        <Cam z={1.06 - t * 0.05} fx={540} fy={1010}>
          <MesaArriba t={t} />
          <g transform="translate(860 1420) rotate(8)"><rect x={-150} y={-110} width={300} height={220} rx={10} fill="#F6EEDC" />{[0, 1, 2, 3].map((i) => <rect key={i} x={-120} y={-70 + i * 40} width={i === 3 ? 140 : 240} height={10} rx={5} fill="#C8B898" />)}</g>
          <g transform="translate(200 1440) rotate(-20)"><Tubo x={0} y={0} s={0.55} nivel={0.3} t={t} boca="o" /></g>
          <Ensalada x={290} y={1020} s={1.0} t={t} />
          <Ensalada x={790} y={1020} s={1.0} t={t} />
          <g transform="translate(150 700)"><rect x={-60} y={-90} width={120} height={180} rx={24} fill="#E8F4F4" opacity={0.35} /><rect x={-60} y={-90} width={120} height={180} rx={24} fill="none" stroke="#F4FBFB" strokeWidth={6} /><rect x={-50} y={-120} width={100} height={30} rx={8} fill="#8A949C" /></g>
          <Botella x={930} y={700} s={0.42} r={20} t={t} cara={false} />
          <Rot x={540} y={640} ax={540} ay={860} k={prog(t, 0.0, 0.25)}>estudio pequeño</Rot>
          <Fuente x={500} y={1330} texto="Brown et al., 2004" k={prog(t, 0, 0.18)} />
        </Cam>
        <Vin />
      </g>
    );
  }
  const ap = ease(prog(t, tSin, tSin + 0.3)), ab = ease(prog(t, tAbs - 0.1, tCar + 0.2));
  return (
    <g>
      <LuzDefs /><CbDefs />
      <Cam z={1.0 + (t - tSin) * 0.03} fx={540} fy={1000}>
        <MesaArriba t={t} />
        <Ensalada x={280} y={690} s={0.85} t={t} triste={ap} />
        <Ensalada x={800} y={690} s={0.85} t={t} brillo={ab} />
        {ap > 0 ? <g transform={`translate(280 690) scale(${back(ap)})`}><path d="M-130 -130 L130 130 M130 -130 L-130 130" stroke="#E0301E" strokeWidth={34} strokeLinecap="round" /></g> : null}
        {[0, 1, 2].map((i) => <path key={i} d={`M${700 + i * 60} 540 q20 80 -10 160 q-20 60 10 120`} stroke="url(#cbAceG)" strokeWidth={10} fill="none" strokeLinecap="round" opacity={0.85} strokeDasharray="300" strokeDashoffset={(1 - ease(prog(t, tSin + 0.1 + i * 0.1, tSin + 0.5 + i * 0.1))) * 300} />)}
        <Tubo x={300} y={1220} nivel={0.08} t={t} boca="triste" />
        <Tubo x={780} y={1220} nivel={lerp(0.08, 0.86, ab)} t={t} boca={ab > 0.5 ? 'risa' : 'feliz'} />
        <rect x={0} y={0} width={540} height={1920} fill="#101418" opacity={ap * 0.18} />
        <Txt x={300} y={1520} s={50} c="#FFE8D0">sin grasa</Txt>
        <Txt x={780} y={1520} s={50} c="#FFE8D0">con aceite</Txt>
        <Chispas x={780} y={1060} k={prog(t, tCar + 0.1, tCar + 0.6)} n={10} r={180} />
      </Cam>
      <Vin />
    </g>
  );
};

// e8 · «Cucharada: unas ciento veinte calorías. Basta un chorrito.»
const EscCucharada: React.FC<E> = ({t, d, c}) => {
  const tCuc = c('Cucharada'), tCie = c('ciento'), tKc = c('calorías'), tBas = c('Basta'), tCho = c('chorrito');
  if (t < tBas) {
    const kC = pop(t, tCuc - 0.08, 0.3), kN = pop(t, tCie - 0.08, 0.3), ni = prog(t, tKc - 0.1, tKc + 0.15);
    return (
      <g>
        <LuzDefs /><CbDefs />
        <Cam z={1.04 + t * 0.03 + golpe(t, tCie, 0.3) * 0.05} fx={540} fy={1020}>
          <Taller t={t} mesa={1330} relojes={[[150, 580, 0.45, 0.4], [880, 560, 0.5, 0.7]]} lamparas={[540]} />
          <Sombra x={520} y={1300} rx={260} />
          <Cuchara x={470} y={1220} s={1.45 * kC + 0.05} r={-14} lleno={1} brillo={0.3 + golpe(t, tCie, 0.5) * 0.6} />
          <g transform="translate(700 1500)"><Sombra x={0} y={70} rx={190} /><g filter="url(#vBola)"><path d="M-170 0 Q-160 90 0 96 Q160 90 170 0 Z" fill="#E8DCC0" /></g><ellipse rx={170} ry={40} fill="#6A5A2A" />{Array.from({length: 9}, (_, i) => <ellipse key={i} cx={-120 + i * 30} cy={-8 - (i % 3) * 10} rx={22} ry={15} fill={i % 2 ? '#6A8A2A' : '#8AA83A'} />)}</g>
          <g transform="translate(250 1520) rotate(-8)" filter="url(#vDuro)"><rect x={-200} y={-40} width={400} height={80} rx={18} fill="url(#gTabla)" /></g>
          {kN > 0 ? <g transform={`translate(540 770) scale(${kN})`}><rect x={-330} y={-120} width={660} height={190} rx={95} fill="#2A1710" opacity={0.75} /><Txt x={0} y={30} s={140} c="#FFD45A">120 kcal</Txt></g> : null}
          <Botella x={870} y={1060} s={0.62} r={8 + Math.sin(t * 3) * 4} t={t} boca="risa" mx={-0.6} my={0.2} />
          <Zanahoria x={170} y={1140} s={0.62} t={t} boca="o" niega={ni} mx={0.7} />
          <Fuente x={540} y={1480} texto="USDA FoodData Central" k={prog(t, tKc - 0.1, tKc + 0.15)} />
        </Cam>
        <Vin />
      </g>
    );
  }
  const sale = easeIn(prog(t, tBas, tBas + 0.35)), kCh = ease(prog(t, tCho - 0.25, tCho + 0.25));
  return (
    <g>
      <LuzDefs /><CbDefs />
      <Cam z={1.0 + (t - tBas) * 0.06} fx={540} fy={1020}>
        <Taller t={t} mesa={1360} relojes={[[540, 560, 0.4, 0.6], [180, 620, 0.32, 0.4]]} lamparas={[260, 820]} />
        <Cuchara x={lerp(380, -700, sale)} y={1290} s={1.1} r={-6} lleno={1} />
        <Sombra x={500} y={1290} rx={170} />
        <Cuchara x={500} y={1240} s={0.78} r={-10} lleno={lerp(0.15, 0.6, kCh)} brillo={0.25 + golpe(t, tCho, 0.6) * 0.7} />
        {kCh > 0 && kCh < 1 ? <path d={`M500 1000 L500 ${lerp(1000, 1235, clamp(kCh * 2))}`} stroke="url(#cbAceG)" strokeWidth={8} strokeLinecap="round" /> : null}
        <Botella x={612} y={867} s={0.6} r={-140} t={t} cara={false} />
        <Zanahoria x={830} y={1260} s={0.55} t={t} boca="risa" br={1} mx={-0.7} />
        <Chispas x={500} y={1230} k={prog(t, tCho + 0.1, tCho + 0.5)} n={8} r={160} />
        <Rot x={290} y={1470} ax={460} ay={1250} k={prog(t, tCho - 0.05, tCho + 0.2)}>chorrito</Rot>
      </Cam>
      <Barrido k={prog(t, d - 0.2, d + 0.08)} c="#F4EAD2" />
      <Vin />
    </g>
  );
};

// e9 · «Cuela, sale dorado… ¿y esa pulpa?»
const EscCuela: React.FC<E> = ({t, d, c}) => {
  const tSal = c('sale'), tY = c('y'), tPul = c('pulpa'), tDor = tSal + 0.24;
  if (t < tY) {
    const niv = lerp(0.15, 0.72, ease(prog(t, 0, tY)));
    const sup = 1220 + 200 - niv * 380;
    return (
      <g>
        <LuzDefs /><CbDefs />
        <Cam z={1.03 + t * 0.04} fx={540} fy={1020}>
          <Taller t={t} mesa={1450} ventana relojes={[[160, 600, 0.42, 0.5]]} lamparas={[300]} />
          <g filter="url(#cbMet)"><path d="M60 480 L60 620 Q60 700 140 700 L260 700" stroke="url(#cbLaton)" strokeWidth={40} fill="none" strokeLinecap="round" /></g>
          <Frasco x={540} y={1220} t={t} nivel={niv} brillo={0.2 + golpe(t, tDor, 0.7) * 0.8} />
          <path d={`M540 1040 L540 ${sup}`} stroke="#F4BE4A" strokeWidth={14} strokeLinecap="round" />
          <path d={`M540 1040 L540 ${sup}`} stroke="#FFF2B8" strokeWidth={4} strokeDasharray="16 24" strokeDashoffset={-t * 300} />
          <Tela x={540} y={850} s={0.82} t={t} />
          <Colador x={540} y={860} s={1.0} t={t} boca="o" mx={1} />
          <Cubo x={860} y={1290} s={0.5} t={t} boca="risa" tapa={0.6} mx={-1} />
          <Chispas x={540} y={1250} k={prog(t, tDor, tDor + 0.5)} n={10} r={260} />
          <Rot x={820} y={1520} ax={680} ay={1300} k={prog(t, tDor - 0.05, tDor + 0.2)}>dorado</Rot>
        </Cam>
        <Vin />
      </g>
    );
  }
  const mira = lerp(1, 0, prog(t, tPul - 0.05, tPul + 0.12));
  const cierra = prog(t, d - 0.2, d);
  return (
    <g>
      <LuzDefs /><CbDefs />
      <Cam z={1.0 + (t - tY) * 0.12 + golpe(t, tPul, 0.3) * 0.08} fx={540} fy={1060}>
        <rect x={-300} y={-300} width={1680} height={2520} fill="#3A2A1A" />
        <g filter="url(#cbMet)"><circle cx={540} cy={1060} r={760} fill="url(#cbAcero)" /></g>
        {Array.from({length: 60}, (_, i) => <circle key={i} cx={(i % 10) * 120 + 0} cy={480 + Math.floor(i / 10) * 230} r={10} fill="#4E5860" opacity={0.5} />)}
        <Tela x={540} y={1070} s={1.9} t={t} />
        <Pulpa x={540} y={1090} s={2.1} t={t} boca="o" mx={mira} my={0} />
        <Vaho t={t} x={540} y={980} w={500} n={5} alto={360} o={0.4} />
        <Cubo x={950} y={760} s={0.6} r={-12} t={t} boca="risa" tapa={1} mx={-1} />
        <Rot x={540} y={1500} ax={540} ay={1300} k={prog(t, tPul - 0.05, tPul + 0.2)}>pulpa</Rot>
      </Cam>
      {cierra > 0 ? <g><rect x={-100} y={-100} width={lerp(0, 640, ease(cierra))} height={2200} fill="#F4EAD2" /><rect x={lerp(1180, 540, ease(cierra))} y={-100} width={700} height={2200} fill="#E8DCC0" /></g> : null}
      <Vin />
    </g>
  );
};

// e10 · «¡No la tires! Aún guarda fibra.»
const EscNoTires: React.FC<E> = ({t, d, c}) => {
  const tNo = c('No'), tTir = c('tires'), tAun = c('Aún'), tFib = c('fibra');
  if (t < tAun) {
    const salta = pop(t, tNo - 0.12, 0.25), retro = ease(prog(t, tTir, tTir + 0.4));
    return (
      <g>
        <LuzDefs /><CbDefs />
        <Cam z={1.04} fx={540} fy={1020} rot={golpe(t, tNo, 0.3) * 2}>
          <Taller t={t} mesa={1300} relojes={[[160, 580, 0.45, 0.6], [500, 520, 0.3, 1]]} lamparas={[400]} />
          <Tela x={400} y={1380} s={1.0} t={t} />
          <Pulpa x={400} y={1350} s={1.0} t={t} boca={retro > 0.5 ? 'feliz' : 'o'} mx={0.8} />
          <Vaho t={t} x={400} y={1300} w={260} n={5} alto={300} o={0.4} />
          <Cubo x={lerp(840, 1200, retro)} y={1200 + Math.sin(t * 20) * 6 * (1 - retro)} s={1.0} r={lerp(-10, 14, retro)} t={t} tapa={1 - retro} boca={retro > 0.3 ? 'o' : 'risa'} mx={-1} />
          <Zanahoria x={lerp(-200, 660, salta)} y={1230} s={0.72} r={lerp(-30, 0, salta)} t={t} boca="o" br={1} mx={0.8} />
          <Chispas x={660} y={1050} k={prog(t, tNo, tNo + 0.4)} n={8} r={200} c="#FF6A4A" />
        </Cam>
        <Vin />
      </g>
    );
  }
  const kF = ease(prog(t, tFib - 0.12, tFib + 0.2));
  return (
    <g>
      <LuzDefs /><CbDefs />
      <Cam z={1.0 + (t - tAun) * 0.08} fx={540} fy={1000}>
        <rect x={-300} y={-300} width={1680} height={2520} fill="#A84E10" />
        {Array.from({length: 18}, (_, i) => <circle key={i} cx={rnd(i, 121) * 1080} cy={400 + rnd(i, 122) * 1300} r={60 + rnd(i, 123) * 90} fill={i % 3 ? '#E8741E' : '#F8B060'} opacity={0.55} />)}
        {Array.from({length: 12}, (_, i) => {
          const y0 = 520 + i * 95, col = i % 3 === 0 ? '#9AD060' : i % 3 === 1 ? '#F8E0A8' : '#FFB060';
          const dd = `M-100 ${y0} C200 ${y0 - 120 + Math.sin(t * 2 + i) * 30} 700 ${y0 + 140} 1200 ${y0 - 40}`;
          return <g key={`f${i}`}>{kF > 0 ? <path d={dd} stroke="#FFF4B0" strokeWidth={30} fill="none" opacity={kF * 0.35} /> : null}<path d={dd} stroke={col} strokeWidth={12 + kF * 4} fill="none" strokeLinecap="round" /><path d={dd} stroke="#fff" strokeWidth={3} fill="none" opacity={0.4} strokeDasharray="8 26" /></g>;
        })}
        {[[250, 900, 1.1], [560, 860, 1.0], [540, 1340, 1.2], [200, 1420, 0.9], [860, 1150, 1.0]].map(([x, y, s], i) => <Part key={i} x={x} y={y + Math.sin(t * 4 + i) * 8} s={s} t={t} seed={i + 7} boca={kF > 0.5 ? 'risa' : 'feliz'} mx={0.3} my={-0.4} />)}
        <g transform={`translate(560 ${760 + Math.sin(t * 5) * 6})`}>
          <line x1={0} y1={80} x2={0} y2={-150} stroke="#5A3418" strokeWidth={12} strokeLinecap="round" />
          <path d={`M0 -150 L320 ${-140 + Math.sin(t * 9) * 8} L320 ${-60 + Math.sin(t * 9 + 1) * 8} L0 -70 Z`} fill="#FFF4DC" />
          <Txt x={160} y={-92} s={44} c="#2F9468">aún quedo yo</Txt>
        </g>
        {kF > 0 ? Array.from({length: 14}, (_, i) => <path key={`m${i}`} d="M0 -22 L6 -6 L22 0 L6 6 L0 22 L-6 6 L-22 0 L-6 -6 Z" transform={`translate(${rnd(i, 124) * 1000 + 40} ${520 + rnd(i, 125) * 1000}) scale(${kF * (0.6 + 0.5 * Math.sin(t * 9 + i))})`} fill="#FFF7C0" />) : null}
        <Rot x={760} y={1470} ax={640} ay={1260} k={kF}>fibra</Rot>
      </Cam>
      <Vin />
    </g>
  );
};

// e11 · «Mézclala con huevo y es cena.»
const EscHuevo: React.FC<E> = ({t, d, c}) => {
  const tHue = c('huevo'), tCen = c('cena');
  if (t < tCen) {
    const baja = ease(prog(t, -0.3, tHue)), rompe = prog(t, tHue, tHue + 0.32), bate = t > tHue + 0.3;
    return (
      <g>
        <LuzDefs /><CbDefs />
        <Cam z={1.05} fx={540} fy={1030} rot={t * 3}>
          <MesaArriba t={t} />
          <g transform="translate(150 1560)"><circle r={130} fill="#F4E8D0" /><circle r={100} fill="none" stroke="#D8B8E0" strokeWidth={14} /><circle r={66} fill="none" stroke="#D8B8E0" strokeWidth={12} /><circle r={30} fill="#E8D0EC" /></g>
          <g transform="translate(960 660)" filter="url(#vHoja)">{Array.from({length: 5}, (_, i) => <ellipse key={i} rx={50} ry={26} fill="#4C9A40" transform={`rotate(${i * 72}) translate(40 0)`} />)}</g>
          <g filter="url(#vBola)"><circle cx={540} cy={1130} r={330} fill="#4A7AB0" /></g>
          <circle cx={540} cy={1130} r={282} fill="#EEF2F6" />
          <Pulpa x={540} y={1150} s={1.25} t={t} boca={rompe > 0.8 ? 'risa' : 'feliz'} my={-1} />
          {rompe <= 0 ? <Huevo x={540} y={lerp(580, 760, baja)} s={0.7} t={t} boca="feliz" my={1} /> : (
            <g>
              {[-1, 1].map((l) => <g key={l} transform={`translate(${540 + l * rompe * 300} ${760 - rompe * 80}) rotate(${l * rompe * 70}) scale(0.7)`}><path d={l < 0 ? 'M0 -170 C-70 -170 -120 -60 -120 20 C-120 60 -100 90 -60 100 L-40 60 L-10 90 L0 60 Z' : 'M0 -170 C70 -170 120 -60 120 20 C120 60 100 90 60 100 L40 60 L10 90 L0 60 Z'} fill="url(#cbHueG)" /></g>)}
              <Yema x={540} y={lerp(780, 1080, easeIn(rompe))} s={0.6} t={t} boca="risa" />
            </g>
          )}
          {bate ? <g transform={`translate(${540 + Math.cos(t * 16) * 140} ${1130 + Math.sin(t * 16) * 70}) rotate(-35)`}><rect x={-12} y={0} width={24} height={420} rx={12} fill="url(#cbAcero)" />{[-27, -9, 9, 27].map((xx) => <rect key={xx} x={xx - 4} y={-110} width={8} height={120} rx={4} fill="#C8D0D8" />)}<rect x={-36} y={-10} width={72} height={26} rx={10} fill="#C8D0D8" /></g> : null}
          <Chispas x={540} y={1080} k={prog(t, tHue + 0.3, tHue + 0.7)} n={10} r={220} c="#FFFFFF" />
        </Cam>
        <Vin />
      </g>
    );
  }
  const fl = prog(t, tCen - 0.05, tCen + 0.28), vy = Math.cos(fl * Math.PI), alto = Math.sin(fl * Math.PI) * 280;
  return (
    <g>
      <LuzDefs /><CbDefs />
      <Cam z={1.0 + (t - tCen) * 0.1} fx={540} fy={1020}>
        <MesaArriba t={t} />
        <ellipse cx={540} cy={1060} rx={520} ry={520} fill="url(#gFuego)" opacity={0.5} />
        <rect x={760} y={1300} width={80} height={460} rx={30} fill="#1E1A18" transform="rotate(-40 800 1300)" />
        <g filter="url(#cbMet)"><circle cx={540} cy={1060} r={390} fill="#3A3A40" /></g>
        <circle cx={540} cy={1060} r={350} fill="#24242A" />
        <Sombra x={540} y={1080} rx={260} ry={200} o={0.6} />
        <Tortilla x={540} y={1050 - alto} s={0.95 + alto * 0.0008} vy={Math.abs(vy) < 0.08 ? 0.08 : vy} r={fl * 40} t={t} humo={false} />
        <Vaho t={t} x={540} y={1000} w={500} n={7} alto={420} o={0.5} />
        <g transform="translate(880 600)"><Plato x={0} y={0} s={0.38} />{[[-40, -20], [40, -10], [0, 50]].map(([a, b], i) => <Tortilla key={i} x={a} y={b} s={0.22} t={t} humo={false} />)}</g>
        <Zanahoria x={170} y={1450} s={0.55} t={t} boca="risa" br={1} mx={0.6} my={-0.6} />
        <Chispas x={540} y={1050} k={prog(t, tCen + 0.28, tCen + 0.7)} n={12} r={380} />
      </Cam>
      <Vin />
    </g>
  );
};

// e12 · «Mándaselo a quien hierve el caldo una hora.»
const EscEnvia: React.FC<E> = ({t, d, c}) => {
  const tMan = c('Mándaselo'), tHie = c('hierve'), tHora = c('hora');
  const vu = prog(t, tMan + 0.1, tMan + 0.7);
  return (
    <g>
      <LuzDefs /><CbDefs />
      <Cam z={1.02 + t * 0.03 + golpe(t, tHie, 0.25) * 0.07} fx={540} fy={1020}>
        <Taller t={t} mesa={1440} relojes={[[140, 570, 0.42, 0.4], [340, 500, 0.3, 0.8], [760, 520, 0.36, 0.6], [950, 600, 0.45, 0.5]]} lamparas={[540]} />
        <OllaCorte id="e12" x={220} y={1300} w={340} h={250} t={t} nivel={0.8} fuego={1} />
        <Vaho t={t} x={220} y={1170} w={260} n={6} alto={300} o={0.5} />
        <Reloj x={220} y={930} s={0.55} t={t} vel={t > tHora ? 6 : 1.2} tiembla={golpe(t, tHora, 0.5)} />
        <Zanahoria x={520} y={1190} s={1.0} t={t} boca="risa" apunta={pop(t, 0, 0.25)} mx={0.6} />
        <MovilChico x={840} y={1000} s={1.0} r={8} brillo={golpe(t, tMan, 0.7)} />
        {vu > 0 && vu < 1 ? <g><path d={`M860 1100 Q${lerp(900, 1100, vu)} 900 ${lerp(860, 1250, vu)} ${lerp(1100, 640, vu)}`} stroke="#fff" strokeWidth={6} fill="none" strokeDasharray="14 14" opacity={0.6} /><Avion x={lerp(860, 1250, vu)} y={lerp(1100, 640, vu)} s={1.2} r={-20} /></g> : null}
        <Cubo x={820} y={1400} s={0.55} t={t} boca="triste" mx={-1} />
        {Array.from({length: 5}, (_, i) => { const q = (t * 0.7 + i / 5) % 1; return <Corazon key={i} x={720 + i * 50 + Math.sin(t * 3 + i) * 20} y={lerp(1150, 650, q)} s={0.7} o={Math.sin(q * Math.PI)} />; })}
      </Cam>
      <Vin />
    </g>
  );
};

const OllaFrente: React.FC<{x: number; y: number; s?: number; t: number}> = ({x, y, s = 1, t}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <Sombra x={0} y={130} rx={200} />
    <g filter="url(#cbMet)"><path d="M-170 -100 L-170 90 Q-170 130 -130 130 L130 130 Q170 130 170 90 L170 -100 Z" fill="url(#cbOllaL)" /></g>
    <rect x={-190} y={-120} width={380} height={30} rx={14} fill="#E85A44" />
    {[-1, 1].map((l) => <rect key={l} x={l > 0 ? 160 : -230} y={-80} width={70} height={36} rx={16} fill="#5E100A" />)}
    <Cara t={t + 1.3} y={-10} s={0.5} boca="risa" sep={58} />
    <Vaho t={t} x={0} y={-130} w={200} n={5} alto={260} o={0.45} />
  </g>
);

// e13 · «Hoy: pica fino, cocina menos, chorrito de aceite.»
const EscRegla: React.FC<E> = ({t, d, c}) => {
  const tFin = c('fino'), tCoc = c('cocina'), tMen = c('menos'), tCho = c('chorrito'), tAce = c('aceite');
  const BX = [250, 540, 830];
  const f1 = ease(prog(t, tFin - 0.35, tFin - 0.1)), f2 = ease(prog(t, tCoc - 0.12, tCoc + 0.08)), f3 = ease(prog(t, tCho - 0.12, tCho + 0.08)), f4 = ease(prog(t, tAce + 0.25, tAce + 0.5));
  const fx = lerp(lerp(lerp(lerp(540, 250, f1), 540, f2), 830, f3), 540, f4), z = lerp(lerp(1.0, 1.28, f1), 1.0, f4);
  const ks = [pop(t, tFin, 0.25), pop(t, tMen, 0.25), pop(t, tAce, 0.25)];
  const noche = prog(t, d - 0.35, d);
  const labels = ['pica fino', 'menos rato', 'aceite'];
  return (
    <g>
      <LuzDefs /><CbDefs />
      <Cam z={z} fx={fx} fy={930}>
        <Taller t={t} mesa={1400} relojes={[[160, 455, 0.32, 0.5], [920, 455, 0.32, 0.7]]} lamparas={[]} />
        <g filter="url(#vDuro)"><rect x={60} y={510} width={960} height={770} rx={24} fill="#7A4A24" /></g>
        <rect x={90} y={540} width={900} height={710} rx={12} fill="#1E2E26" />
        {Array.from({length: 6}, (_, i) => <ellipse key={i} cx={150 + rnd(i, 131) * 780} cy={600 + rnd(i, 132) * 600} rx={120} ry={40} fill="#fff" opacity={0.04} />)}
        {BX.map((bx, i) => (
          <g key={i}>
            <rect x={bx - 130} y={590} width={260} height={300} rx={26} fill="none" stroke="#E8F0E0" strokeWidth={6} strokeDasharray="18 10" opacity={0.7} />
            <Txt x={bx} y={960} s={46} c="#F4F4E8">{labels[i]}</Txt>
            {ks[i] > 0 ? <g transform={`translate(${bx + 100} 860) scale(${ks[i]})`}><circle r={52} fill="#2F9468" stroke="#E8F0E0" strokeWidth={6} /><path d="M-24 0 L-6 20 L26 -20" stroke="#fff" strokeWidth={12} fill="none" strokeLinecap="round" strokeLinejoin="round" /></g> : null}
          </g>
        ))}
        <Procesador id="r13" x={250} y={720} s={0.32} t={t} gira={ks[0] > 0 ? 1 : 0} boton={0}>
          {Array.from({length: 30}, (_, i) => <circle key={i} cx={(rnd(i, 133) - 0.5) * 240} cy={20 + rnd(i, 134) * 160} r={10} fill={i % 2 ? '#F07A1E' : '#7CB84A'} />)}
        </Procesador>
        <Reloj x={540} y={730} s={0.9} t={0} vel={0} m={lerp(0, 15, ks[1] > 0 ? 1 : 0)} arco={lerp(10, 90, clamp(ks[1]))} />
        <Botella x={810} y={730} s={0.42} r={-20} t={t} cara={false} />
        <Gota x={880} y={820 + ((t * 1.5) % 1) * 30} s={0.32} t={t} fill="url(#cbAceG)" boca="feliz" />
        <Zanahoria x={220} y={1470} s={0.5} t={t} boca="risa" br={ks[2] > 0 ? 1 : 0.3} mx={0.5} my={-0.6} />
        <OllaFrente x={800} y={1440} s={0.75} t={t} />
        <Chispas x={BX[2] + 100} y={860} k={prog(t, tAce, tAce + 0.5)} n={10} r={160} />
      </Cam>
      {noche > 0 ? <rect x={0} y={0} width={1080} height={1920} fill="#0B1428" opacity={noche * 0.85} /> : null}
      <Vin />
    </g>
  );
};

const Limon: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} filter="url(#vBola)">
    <path d="M-90 0 Q-100 -10 -80 -20 C-60 -70 60 -70 80 -20 Q100 -10 90 0 Q100 10 80 20 C60 70 -60 70 -80 20 Q-100 10 -90 0 Z" fill="#F4D83A" />
  </g>
);
const Bote: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-60} y={-80} width={120} height={160} rx={20} fill="#D8E8E4" opacity={0.5} />
    <rect x={-60} y={10} width={120} height={70} rx={14} fill="#C8402A" opacity={0.7} />
    <rect x={-64} y={-104} width={128} height={30} rx={8} fill="#8A949C" />
    <rect x={-46} y={-64} width={14} height={120} rx={7} fill="#fff" opacity={0.5} />
  </g>
);

// e14 · «Son las nueve, abres la nevera y no sabes qué cenar.»
const EscNevera: React.FC<E> = ({t, d, c}) => {
  const tNue = c('nueve'), tNev = c('nevera'), tNo = c('no'), tQue = c('qué');
  if (t < tNev) {
    return (
      <g>
        <LuzDefs /><CbDefs />
        <Cam z={1.04 + t * 0.03} fx={540} fy={1040}>
          <Casa t={t} calida={0} mesa={1700} />
          <Reloj x={560} y={640} s={0.6} t={0} vel={0} h={9} m={0} tiembla={golpe(t, tNue, 0.6)} />
          {golpe(t, tNue, 0.6) > 0 ? [0, 1].map((i) => <path key={i} d={`M${470 - i * 30} ${600 - i * 10} q-20 40 0 80 M${650 + i * 30} ${600 - i * 10} q20 40 0 80`} stroke="#FFE8A8" strokeWidth={8} fill="none" opacity={golpe(t, tNue, 0.6)} strokeLinecap="round" />) : null}
          <Nevera x={800} y={1100} s={0.9} t={t} abierta={1} />
          <Limon x={730} y={835} s={0.55} />
          <Bote x={880} y={1015} s={0.7} />
          <Zanahoria x={760} y={1255} s={0.16} t={t} boca="triste" mx={-1} />
          <Persona x={330} y={1200} s={1.05} t={t} animo={0} mx={1} />
          <ellipse cx={420} cy={1150} rx={260} ry={420} fill="url(#cbFrio)" opacity={0.35} />
        </Cam>
        <Vin />
      </g>
    );
  }
  const cierra = prog(t, d - 0.2, d);
  return (
    <g>
      <LuzDefs /><CbDefs />
      <Cam z={1.0 + (t - tNev) * 0.05} fx={540} fy={1000}>
        <Casa t={t} calida={0} mesa={1900} />
        <Persona x={540} y={1180} s={1.45} t={t} animo={0} mx={0} />
        <rect x={-300} y={-300} width={1680} height={2520} fill="url(#cbFrio)" opacity={0.45} />
        <rect x={-300} y={-300} width={380} height={2520} fill="#C8D4DC" />
        <rect x={1000} y={-300} width={380} height={2520} fill="#B8C4CC" />
        <rect x={-300} y={1460} width={1680} height={30} fill="#D8F0FF" opacity={0.85} />
        <rect x={-300} y={1490} width={1680} height={600} fill="#E8F6FF" opacity={0.9} />
        <Limon x={240} y={1400} s={1.1} />
        <Bote x={850} y={1380} s={1.2} />
        <Zanahoria x={560} y={1420} s={0.24} t={t} boca="triste" mx={0} my={-1} />
        <Interrog x={250} y={720} s={0.9} k={prog(t, tNo - 0.05, tNo + 0.2)} t={t} />
        <Interrog x={830} y={680} s={1.0} k={prog(t, tNo + 0.15, tNo + 0.4)} t={t} />
        <Interrog x={540} y={590} s={0.8} k={prog(t, tQue - 0.05, tQue + 0.2)} t={t} />
      </Cam>
      {cierra > 0 ? <rect x={lerp(1080, -100, ease(cierra))} y={-100} width={1400} height={2200} fill="#C8CED4" /> : null}
      <Vin />
    </g>
  );
};

const IcoCaldo: React.FC = () => <g><path d="M-52 -6 Q-50 46 0 48 Q50 46 52 -6 Z" fill="#C8352A" /><ellipse cy={-6} rx={52} ry={15} fill="#F2B848" /><circle cx={-16} cy={-8} r={7} fill="#F07A1E" /><circle cx={14} cy={-4} r={6} fill="#7CB84A" /></g>;
const IcoTortilla: React.FC = () => <g><circle r={46} fill="#F4BE4A" stroke="#C07A1E" strokeWidth={5} />{[[-14, -10], [12, 8], [16, -16], [-10, 16]].map(([a, b], i) => <circle key={i} cx={a} cy={b} r={6} fill={i % 2 ? '#7CB84A' : '#E8741E'} />)}</g>;
const IcoLentejas: React.FC = () => <g><path d="M-52 -6 Q-50 46 0 48 Q50 46 52 -6 Z" fill="#E8DCC0" /><ellipse cy={-6} rx={52} ry={15} fill="#8A5A2A" />{Array.from({length: 7}, (_, i) => <circle key={i} cx={-36 + i * 12} cy={-8 + (i % 2) * 5} r={5} fill="#5A3A1A" />)}</g>;
const IcoPollo: React.FC = () => <g><ellipse cx={-6} cy={-6} rx={36} ry={30} fill="#D88A3A" transform="rotate(-30)" /><rect x={18} y={10} width={30} height={12} rx={6} fill="#F4EEDD" transform="rotate(35 18 10)" /></g>;
const FILAS = [
  {titulo: 'Caldo de verduras', sub: 'Lunes', icono: <IcoCaldo />},
  {titulo: 'Tortilla de pulpa', sub: 'Martes', icono: <IcoTortilla />},
  {titulo: 'Lentejas guisadas', sub: 'Miércoles', icono: <IcoLentejas />},
  {titulo: 'Pollo con verduras', sub: 'Jueves', icono: <IcoPollo />},
];

// e15 · «Con Caluru la semana ya viene decidida: abres, cocinas y cenas tranquilo.»
const EscCaluru: React.FC<E> = ({t, d, c}) => {
  const tSem = c('semana'), tDec = c('decidida'), tAbr = c('abres'), tCoc = c('cocinas'), tCen = c('cenas'), tTra = c('tranquilo');
  if (t < tAbr) {
    return (
      <g>
        <LuzDefs /><CbDefs />
        <Cam z={1.02 + t * 0.02} fx={540} fy={1020}>
          <Casa t={t} calida={1} mesa={1640} />
          <Lampara x={330} y={470} t={t} s={0.9} />
          <Reloj x={150} y={640} s={0.5} t={0} vel={0} h={9} tick={prog(t, tDec, tDec + 0.3)} />
          <Nevera x={1010} y={1180} s={0.7} t={t} abierta={1} llena={1} />
          <Persona x={250} y={1300} s={0.95} t={t} animo={lerp(0.55, 1, ease(prog(t, 0, tDec)))} mx={1} />
          <Movil x={700} y={1010} s={0.62} id="cal" brillo={0.4 + golpe(t, tSem, 0.6)} latido={golpe(t, tSem, 0.4)}>
            <PantallaPlan t={t} tDias={tSem - 0.15} tFilas={-1} filas={FILAS} hoy={0} destaca={1} tDestaca={tDec} />
          </Movil>
          <Zanahoria x={500} y={1500} s={0.34} t={t} boca="risa" mx={1} my={-1} />
          <Huevo x={110} y={1520} s={0.36} t={t} boca="feliz" mx={1} my={-1} />
          <Chispas x={700} y={760} k={prog(t, tSem, tSem + 0.5)} n={10} r={340} c="#7CF0C0" />
        </Cam>
        <Vin />
      </g>
    );
  }
  const z = lerp(1.12, 0.96, ease(prog(t, tTra - 0.3, d))), cierra = ease(prog(t, tTra, tTra + 0.2));
  return (
    <g>
      <LuzDefs /><CbDefs />
      <Cam z={z} fx={540} fy={1080}>
        <Casa t={t} calida={1} mesa={1380} />
        <Lampara x={540} y={470} t={t} s={1} />
        <Reloj x={860} y={640} s={0.55} t={0} vel={0} h={9} tick={1} />
        <Nevera x={130} y={1010} s={0.6} t={t} abierta={1} llena={1} />
        <Persona x={480} y={1200} s={0.9} t={t} animo={1} cierra={cierra} />
        {cierra > 0 ? <ellipse cx={480 + 40} cy={1200 - 10} rx={30 + cierra * 40} ry={18 + cierra * 20} fill="#fff" opacity={0.5 * (1 - prog(t, tTra + 0.3, d))} /> : null}
        <rect x={-300} y={1380} width={1680} height={700} fill="#8A5A30" />
        <rect x={-300} y={1380} width={1680} height={700} fill="#fff" filter="url(#madera)" opacity={0.25} />
        <rect x={-300} y={1374} width={1680} height={12} fill="#FFE0A8" opacity={0.6} />
        <Plato x={480} y={1460} s={0.55} ry={0.38} />
        <Tortilla x={480} y={1448} s={0.45} vy={0.38} t={t} humo={false} />
        <Vaho t={t} x={480} y={1420} w={220} n={6} alto={320} o={0.4 + golpe(t, tCoc, 0.6) * 0.5} />
        <Chispas x={480} y={1430} k={prog(t, tCoc, tCoc + 0.5)} n={8} r={200} />
        {t > tCen ? [0, 1, 2].map((i) => <Corazon key={i} x={[680, 300, 740][i]} y={[1330, 1300, 1180][i] - (t - tCen) * 120} s={1.2 * pop(t, tCen + i * 0.12, 0.25)} o={1 - prog(t, tCen + 0.6, tCen + 1)} />) : null}
        <Movil x={820} y={1250} s={0.3} r={6} id="cal2" brillo={golpe(t, tAbr, 0.6) * 1.5}>
          <PantallaPlan t={t} tDias={-1} tFilas={-1} filas={FILAS} hoy={0} />
        </Movil>
        <Zanahoria x={190} y={1450} s={0.4} t={t} boca="risa" br={golpe(t, tCen, 0.6)} mx={1} my={-0.4} />
      </Cam>
      <Vin />
    </g>
  );
};

// e16 · «Si tienes iPhone, comenta APP y te envío Caluru.»
const EscCTA: React.FC<E> = ({t, d, c}) => {
  const tCom = c('comenta'), tApp = c('APP'), tEnv = c('envío'), tCal = c('Caluru');
  const vuelta = ease(prog(t, d - 0.45, d - 0.12));
  return (
    <g>
      <LuzDefs /><CbDefs />
      <Cam z={1.0 + golpe(t, tApp, 0.3) * 0.04} fx={540} fy={960}>
        <rect x={-300} y={-300} width={1680} height={2520} fill="url(#cbVerdeC)" />
        {Array.from({length: 24}, (_, i) => <g key={i} transform={`translate(${(i % 6) * 200 + 40} ${((Math.floor(i / 6) * 420 - t * 40) % 1700 + 1700) % 1700 + 300})`} opacity={0.18}><path d="M0 34 L0 -8 M0 -8 C0 -40 -32 -44 -38 -40 C-36 -14 -16 -4 0 -8 M0 -18 C2 -46 30 -52 38 -48 C36 -24 18 -12 0 -18" stroke="#2F9468" strokeWidth={10} fill="none" strokeLinecap="round" /></g>)}
        <g opacity={0.5}><Reloj x={120} y={980} s={0.3} t={t} vel={0.5} /><Reloj x={980} y={880} s={0.28} t={t} vel={0.8} /></g>
        {Array.from({length: 5}, (_, i) => { const q = (t * 0.5 + i / 5) % 1; return q > 0.05 ? <g key={`a${i}`} transform={`translate(${[120, 960, 200, 900, 540][i]} ${lerp(1640, 980, q)})`} opacity={Math.sin(q * Math.PI) * 0.8}><rect x={-80} y={-36} width={160} height={72} rx={36} fill="#fff" /><Txt x={0} y={16} s={44} c="#2F9468">APP</Txt></g> : null; })}
        <g transform={`translate(540 640) scale(${pop(t, 0, 0.22) * (1 + golpe(t, tCom, 0.3) * 0.05)})`}>
          <path d="M-300 160 L-330 240 L-220 160 Z" fill="#FFFDF4" stroke="#1E6A4A" strokeWidth={10} strokeLinejoin="round" />
          <rect x={-400} y={-160} width={800} height={325} rx={60} fill="#FFFDF4" stroke="#1E6A4A" strokeWidth={10} />
          <Txt x={0} y={-58} s={78} c="#1E6A4A">Comenta</Txt>
          <g transform={`scale(${1 + golpe(t, tApp, 0.35) * 0.15})`}><Txt x={0} y={125} s={190} c="#2F9468" ls={12}>APP</Txt></g>
        </g>
        <Movil x={540} y={1240} s={0.42} id="cta" brillo={0.3 + golpe(t, tCal, 0.6)} latido={golpe(t, tCal, 0.5)}>
          <PantallaPlan t={t} tDias={-1} tFilas={-1} filas={FILAS} hoy={0} />
        </Movil>
        <Zanahoria x={190} y={1300} s={0.7} t={t} boca="risa" br={0.5 + 0.5 * Math.sin(t * 8)} mx={0.6} my={-0.3} />
        <Huevo x={860} y={1130} s={0.5} t={t} boca="risa" mx={-0.6} />
        <TarjetaCaluru t={t} t0={tEnv} x={540} y={1390} s={0.85} desde="derecha" />
        <Chispas x={540} y={1240} k={prog(t, tCal, tCal + 0.5)} n={12} r={320} c="#FFE27A" />
      </Cam>
      {vuelta > 0 ? <g opacity={vuelta}><Cam z={1.06} fx={540} fy={1020}><PlanoOlla id="ctaV" t={t} vel={0.5} sud={0} /></Cam></g> : null}
      <Vin />
    </g>
  );
};

export const tramos: Tramo[] = [
  {de: 0, a: 0, C: EscGancho},
  {de: 1, a: 1, C: EscFinal},
  {de: 2, a: 2, C: EscVitaminas},
  {de: 3, a: 3, C: EscTritura},
  {de: 4, a: 4, C: EscSuperficie},
  {de: 5, a: 5, C: EscFalta},
  {de: 6, a: 6, C: EscAceite},
  {de: 7, a: 7, C: EscEstudio},
  {de: 8, a: 8, C: EscCucharada},
  {de: 9, a: 9, C: EscCuela},
  {de: 10, a: 10, C: EscNoTires},
  {de: 11, a: 11, C: EscHuevo},
  {de: 12, a: 12, C: EscEnvia},
  {de: 13, a: 13, C: EscRegla},
  {de: 14, a: 14, C: EscNevera},
  {de: 15, a: 15, C: EscCaluru},
  {de: 16, a: 16, C: EscCTA},
];
