// «Desde los treinta, tu cuerpo va perdiendo músculo cada década.» — el músculo por dentro: cables que se afinan, dos puertas (moverlo y proteína) y la proteína de un día en comida real.
import React from 'react';
import {Burbujas, Cam, Chip, Estudio, Fuente, Globulo, Interior, K, Lata, Llave, Terron, Txt, Vineta, back, clamp, ease, easeIn, easeOut, golpe, lerp, lerpP, prog, rnd} from '../base';
import type {E, P, Tramo} from '../base';
import {BOCA, CaluCuerpo, HOMBRO_D, HOMBRO_I, REPOSO_D, REPOSO_I, Tubo, brazo} from '../CaluCuerpo';

// ───────── utilidades ─────────
const camino = (pts: P[]) => pts.map((p, i) => `${i ? 'L' : 'M'}${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(' ');
const hx = (s: string, i: number) => parseInt(s.slice(1 + i * 2, 3 + i * 2), 16);
const mezcla = (a: string, b: string, k: number) => '#' + [0, 1, 2].map((i) => Math.round(lerp(hx(a, i), hx(b, i), clamp(k))).toString(16).padStart(2, '0')).join('');
const fmt = (v: number) => (Math.round(v * 10) / 10).toFixed(1).replace('.', ',').replace(',0', '');
const bez = (a: P, b: P, c2: P, d2: P, s: number): P => {
  const u = 1 - s;
  return {x: u * u * u * a.x + 3 * u * u * s * b.x + 3 * u * s * s * c2.x + s * s * s * d2.x, y: u * u * u * a.y + 3 * u * u * s * b.y + 3 * u * s * s * c2.y + s * s * s * d2.y};
};

const MuDefs: React.FC = () => (
  <defs>
    <radialGradient id="muRayos" cx="45%" cy="50%" r="80%"><stop offset="0" stopColor="#17505F" /><stop offset="0.55" stopColor="#0A2A36" /><stop offset="1" stopColor="#02090C" /></radialGradient>
    <radialGradient id="muCarne" cx="40%" cy="50%" r="85%"><stop offset="0" stopColor="#5C1028" /><stop offset="0.6" stopColor="#2E0614" /><stop offset="1" stopColor="#120208" /></radialGradient>
    <radialGradient id="muFibra" cx="38%" cy="32%" r="72%"><stop offset="0" stopColor="#FF9AA6" /><stop offset="0.55" stopColor="#D42A44" /><stop offset="1" stopColor="#6E0C20" /></radialGradient>
    <linearGradient id="muPuerta" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#3FAF82" /><stop offset="1" stopColor="#1E6A4A" /></linearGradient>
    <linearGradient id="muPared" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#24463D" /><stop offset="1" stopColor="#0F2420" /></linearGradient>
    <linearGradient id="muNoche" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#262046" /><stop offset="1" stopColor="#100C22" /></linearGradient>
    <linearGradient id="muMadera" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#B97A45" /><stop offset="1" stopColor="#6E4422" /></linearGradient>
    <linearGradient id="muMesa" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#C58B55" /><stop offset="1" stopColor="#8A5630" /></linearGradient>
    <linearGradient id="muSalon" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#F2D9A6" /><stop offset="1" stopColor="#D9B27A" /></linearGradient>
    <linearGradient id="muFoco" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFF3C4" stopOpacity="0.55" /><stop offset="1" stopColor="#FFF3C4" stopOpacity="0" /></linearGradient>
    <linearGradient id="muVidrio" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#fff" stopOpacity="0.28" /><stop offset="0.3" stopColor="#fff" stopOpacity="0.06" /><stop offset="1" stopColor="#fff" stopOpacity="0.18" /></linearGradient>
    <radialGradient id="muYema" cx="38%" cy="35%" r="70%"><stop offset="0" stopColor="#FFE07A" /><stop offset="1" stopColor="#F29A1E" /></radialGradient>
  </defs>
);

// ───────── fondos ─────────
const Rayos: React.FC<{t: number}> = ({t}) => (
  <g>
    <rect x={-900} y={-900} width={2880} height={3720} fill="url(#muRayos)" />
    {Array.from({length: 18}, (_, i) => { const y = -400 + i * 160 + ((t * 30) % 160); return <line key={i} x1={-900} x2={1980} y1={y} y2={y} stroke={K.menta} strokeOpacity={0.05} strokeWidth={3} />; })}
    {Array.from({length: 16}, (_, i) => <line key={'v' + i} y1={-900} y2={2820} x1={-500 + i * 160} x2={-500 + i * 160} stroke={K.menta} strokeOpacity={0.04} strokeWidth={3} />)}
    {Array.from({length: 20}, (_, i) => { const y = ((rnd(i, 2) * 2200 - t * (18 + rnd(i, 5) * 30)) % 2200 + 2200) % 2200 - 140; return <circle key={'m' + i} cx={rnd(i) * 1080 + Math.sin(t + i) * 18} cy={y} r={4 + rnd(i, 7) * 9} fill={K.menta} opacity={0.08 + rnd(i, 9) * 0.08} />; })}
    <rect x={-900} y={((t * 520) % 2600) - 500} width={2880} height={70} fill={K.menta} opacity={0.05} />
  </g>
);

const Cocina: React.FC<{t: number}> = ({t}) => (
  <g>
    <rect x={-600} y={-600} width={2280} height={3120} fill="url(#muPared)" />
    {Array.from({length: 22}, (_, i) => <line key={i} x1={-600} x2={1680} y1={-200 + i * 110} y2={-200 + i * 110} stroke="#fff" strokeOpacity={0.05} strokeWidth={4} />)}
    {Array.from({length: 22}, (_, i) => <line key={'v' + i} y1={-600} y2={1440} x1={-600 + i * 110 + (i % 2) * 0} x2={-600 + i * 110} stroke="#fff" strokeOpacity={0.05} strokeWidth={4} />)}
    {Array.from({length: 5}, (_, i) => <circle key={'l' + i} cx={160 + i * 200 + Math.sin(t * 0.6 + i) * 40} cy={600 + rnd(i, 4) * 600} r={120} fill={i % 2 ? K.ambar : K.menta} opacity={0.06} filter="url(#suave)" />)}
    <rect x={-600} y={1440} width={2280} height={1100} fill="url(#muMadera)" />
    <rect x={-600} y={1440} width={2280} height={16} fill="#E3B07A" />
    {Array.from({length: 6}, (_, i) => <line key={'t' + i} x1={-600} x2={1680} y1={1490 + i * 70} y2={1490 + i * 70} stroke="#5A3418" strokeOpacity={0.35} strokeWidth={4} />)}
  </g>
);

// ───────── el músculo por dentro (brazo en rayos X) ─────────
const MU_N = 9;
const MU_A: P = {x: 60, y: 1090}, MU_B: P = {x: 770, y: 1100};
const Musculo: React.FC<{t: number; flex: number; g?: (k: number) => number; luz?: number}> = ({t, flex, g = () => 1, luz = 0}) => {
  const A = MU_A, B = MU_B, H = 150 + flex * 60;
  const h = (u: number) => H * Math.pow(Math.sin(Math.PI * clamp(u)), 0.8);
  const pt = (u: number, o: number): P => { const yc = lerp(A.y, B.y, u), hh = h(u); return {x: lerp(A.x, B.x, u), y: yc - hh * 0.32 + o * hh * 0.7}; };
  const U = Array.from({length: 25}, (_, i) => i / 24);
  const arriba = U.map((u) => ({x: lerp(A.x, B.x, u), y: Math.min(pt(u, -1).y - 36, lerp(A.y, B.y, u) - 120)}));
  const abajo = U.map((u) => ({x: lerp(A.x, B.x, u), y: lerp(A.y, B.y, u) + 125 + Math.sin(Math.PI * u) * 28})).reverse();
  const piel = camino([{x: -260, y: arriba[0].y}, ...arriba, ...abajo, {x: -260, y: abajo[abajo.length - 1].y}]) + ' Z';
  const a = (lerp(-56, -84, flex) * Math.PI) / 180, dir = {x: Math.cos(a), y: Math.sin(a)}, nr = {x: -dir.y, y: dir.x};
  const C: P = {x: B.x - 10, y: B.y + 40}, W: P = {x: C.x + dir.x * 400, y: C.y + dir.y * 400};
  const at = (p: P, s: number, n: number): P => ({x: p.x + dir.x * s + nr.x * n, y: p.y + dir.y * s + nr.y * n});
  const ante = camino([at(C, -40, 122), at(W, 0, 80), at(W, 0, -80), at(C, -40, -118)]) + ' Z';
  const F = at(W, 72, 0);
  const formas = (props: React.SVGProps<SVGPathElement>) => (
    <g>
      <path d={piel} {...props} />
      <path d={ante} {...props} strokeLinejoin="round" />
      <circle cx={C.x} cy={C.y} r={124} {...(props as React.SVGProps<SVGCircleElement>)} />
      <ellipse cx={F.x} cy={F.y} rx={104} ry={92} transform={`rotate(${(a * 180) / Math.PI} ${F.x} ${F.y})`} {...(props as React.SVGProps<SVGEllipseElement>)} />
    </g>
  );
  const sup = U.map((u) => pt(u, -1)), inf = U.map((u) => pt(u, 1)).reverse();
  return (
    <g>
      {formas({fill: 'none', stroke: K.linea, strokeWidth: 30})}
      {formas({fill: 'none', stroke: K.piel, strokeWidth: 12, strokeOpacity: 0.9})}
      {formas({fill: '#244E5A'})}
      {/* dedos del puño */}
      {[-1, 0, 1].map((i) => { const p1 = at(F, -26 + i * 32, -30), p2 = at(F, -8 + i * 32, -90); return <line key={i} x1={p1.x} y1={p1.y} x2={p2.x} y2={p2.y} stroke={K.piel} strokeOpacity={0.5} strokeWidth={8} strokeLinecap="round" />; })}
      {/* huesos */}
      <line x1={-260} y1={1102} x2={B.x - 40} y2={B.y + 18} stroke="#CFE3E0" strokeOpacity={0.3} strokeWidth={54} strokeLinecap="round" />
      <circle cx={C.x} cy={C.y - 6} r={46} fill="#CFE3E0" opacity={0.3} />
      {[-26, 26].map((o) => <line key={o} x1={at(C, 20, o).x} y1={at(C, 20, o).y} x2={at(W, 0, o * 0.8).x} y2={at(W, 0, o * 0.8).y} stroke="#CFE3E0" strokeOpacity={0.28} strokeWidth={24} strokeLinecap="round" />)}
      {/* antebrazo: fibras finas */}
      {[-58, 0, 58].map((o) => { const p1 = at(C, 50, o), p2 = at(W, -30, o * 0.6); return <g key={o}><line x1={p1.x} y1={p1.y} x2={p2.x} y2={p2.y} stroke="#3A0610" strokeWidth={38} strokeLinecap="round" /><line x1={p1.x} y1={p1.y} x2={p2.x} y2={p2.y} stroke="#B42240" strokeWidth={30} strokeLinecap="round" /><line x1={p1.x - 6} y1={p1.y} x2={p2.x - 6} y2={p2.y} stroke="#FF9AAA" strokeOpacity={0.45} strokeWidth={7} strokeLinecap="round" /></g>; })}
      {/* tendones */}
      <line x1={A.x} y1={A.y - 30} x2={-260} y2={A.y - 40} stroke={K.crema} strokeWidth={22} strokeLinecap="round" opacity={0.85} />
      <path d={`M${B.x - 20} ${B.y - 20} Q${B.x + 30} ${B.y - 10} ${at(C, 110, -20).x} ${at(C, 110, -20).y}`} stroke={K.crema} strokeWidth={22} fill="none" strokeLinecap="round" opacity={0.85} />
      {/* bíceps: vaina + cables */}
      <path d={camino([...sup, ...inf]) + ' Z'} fill="#3E0716" stroke="#FF8FA8" strokeWidth={6} strokeOpacity={0.55} />
      {Array.from({length: MU_N}, (_, k) => {
        const o = (-1 + (2 * k) / (MU_N - 1)) * 0.86, gk = clamp(g(k), 0.2, 1.2);
        const w = ((2 * 0.7 * H * 0.86) / MU_N) * 1.05 * gk;
        const d = camino(U.map((u) => { const p = pt(u, o); return {x: p.x, y: p.y + Math.sin(t * 36 + k * 1.9) * 1.8 * flex * Math.sin(Math.PI * u)}; }));
        const col = mezcla('#D42A44', '#EDB6BC', (1 - gk) / 0.55);
        return (
          <g key={k}>
            <path d={d} stroke="#3A0610" strokeWidth={w + 7} fill="none" strokeLinecap="round" />
            <path d={d} stroke={col} strokeWidth={w} fill="none" strokeLinecap="round" />
            <path d={d} stroke="#FFB8C2" strokeWidth={Math.max(2, w * 0.22)} fill="none" strokeLinecap="round" opacity={0.6} transform={`translate(0 ${-w * 0.24})`} />
          </g>
        );
      })}
      {luz > 0 ? <path d={camino([...sup, ...inf]) + ' Z'} fill="none" stroke={K.ambar} strokeWidth={16} opacity={luz} /> : null}
    </g>
  );
};

// ───────── piezas dibujadas ─────────
const Pechuga: React.FC<{s?: number; r?: number}> = ({s = 1, r = 0}) => (
  <g transform={`rotate(${r}) scale(${s})`}>
    <path d="M-74 -6 C-66 -52 18 -60 62 -34 C90 -16 84 26 50 38 C8 54 -66 44 -74 -6 Z" fill="#E9B676" stroke={K.linea} strokeWidth={7} strokeLinejoin="round" />
    <path d="M-60 -2 C-52 -36 14 -44 50 -26" stroke="#FFE2B0" strokeWidth={8} fill="none" strokeLinecap="round" opacity={0.7} />
    {[-30, 0, 30].map((x) => <path key={x} d={`M${x - 14} -26 L${x + 18} 26`} stroke="#9A5A2A" strokeWidth={8} strokeLinecap="round" opacity={0.8} />)}
  </g>
);
const Yogur: React.FC<{s?: number; r?: number}> = ({s = 1, r = 0}) => (
  <g transform={`rotate(${r}) scale(${s})`}>
    <path d="M-56 -46 L56 -46 L44 54 Q0 66 -44 54 Z" fill="#FFFFFF" stroke={K.linea} strokeWidth={7} strokeLinejoin="round" />
    <rect x={-50} y={-6} width={100} height={30} fill={K.menta} />
    <path d="M-50 -6 L50 -6 L47 24 L-47 24 Z" fill="none" stroke={K.linea} strokeWidth={4} />
    <ellipse cx={0} cy={-46} rx={58} ry={14} fill="#EAF6F1" stroke={K.linea} strokeWidth={7} />
    <path d="M-30 -52 Q0 -64 30 -52" stroke="#fff" strokeWidth={6} fill="none" />
    <rect x={-40} y={-36} width={10} height={80} rx={5} fill="#fff" opacity={0.0} />
    <path d="M-36 -28 L-30 40" stroke="#D8E4E0" strokeWidth={8} strokeLinecap="round" />
  </g>
);
const Huevo: React.FC<{s?: number; r?: number}> = ({s = 1, r = 0}) => (
  <g transform={`rotate(${r}) scale(${s})`}>
    <path d="M0 -50 C30 -50 44 -6 44 16 C44 42 24 54 0 54 C-24 54 -44 42 -44 16 C-44 -6 -30 -50 0 -50 Z" fill="#FFF6E6" stroke={K.linea} strokeWidth={7} />
    <path d="M-22 -24 C-14 -38 -4 -42 4 -42" stroke="#fff" strokeWidth={8} fill="none" strokeLinecap="round" />
    <path d="M24 10 C26 30 16 42 4 46" stroke="#E6D4B8" strokeWidth={8} fill="none" strokeLinecap="round" />
  </g>
);
const HuevoFrito: React.FC<{s?: number; r?: number}> = ({s = 1, r = 0}) => (
  <g transform={`rotate(${r}) scale(${s})`}>
    <path d="M-52 -8 C-58 -40 -20 -56 8 -48 C40 -52 62 -22 54 6 C60 36 26 54 -4 48 C-38 54 -60 26 -52 -8 Z" fill="#FFFFFF" stroke={K.linea} strokeWidth={6} />
    <circle cx={2} cy={-2} r={22} fill="url(#muYema)" stroke={K.linea} strokeWidth={5} />
    <circle cx={-6} cy={-10} r={6} fill="#FFF2B8" />
  </g>
);
const Mancuerna: React.FC<{s?: number; r?: number; polvo?: number}> = ({s = 1, r = 0, polvo = 0}) => (
  <g transform={`rotate(${r}) scale(${s})`}>
    <rect x={-80} y={-10} width={160} height={20} rx={8} fill="#9AA8A4" stroke={K.linea} strokeWidth={6} />
    {[-1, 1].map((l) => (
      <g key={l}>
        <rect x={l * 52 - 18} y={-50} width={36} height={100} rx={10} fill="#2F3B38" stroke={K.linea} strokeWidth={7} />
        <rect x={l * 78 - 12} y={-36} width={24} height={72} rx={8} fill="#45524E" stroke={K.linea} strokeWidth={6} />
        <rect x={l * 52 - 10} y={-40} width={6} height={60} rx={3} fill="#fff" opacity={0.25} />
      </g>
    ))}
    {polvo > 0 ? (
      <g opacity={polvo} stroke="#E6EEF0" strokeWidth={3} fill="none">
        <path d="M-96 -52 L-40 -10 M-96 -52 L-70 0 M-96 -52 L-96 10 M-110 -20 Q-80 -30 -64 -6 M-104 4 Q-84 -8 -72 10" />
        <path d="M96 -52 L50 -6 M96 -52 L70 6 M84 -30 Q70 -20 64 -2" />
      </g>
    ) : null}
  </g>
);
const PlatoVacio: React.FC<{s?: number}> = ({s = 1}) => (
  <g transform={`scale(${s})`}>
    <ellipse cx={0} cy={8} rx={120} ry={40} fill="#000" opacity={0.3} />
    <ellipse rx={118} ry={42} fill="#F7F3EA" stroke={K.linea} strokeWidth={7} />
    <ellipse rx={78} ry={26} fill="#ECE5D6" stroke="#CFC6B2" strokeWidth={4} />
    <circle cx={-20} cy={-4} r={4} fill="#C9A26A" /><circle cx={16} cy={6} r={3} fill="#C9A26A" /><circle cx={30} cy={-8} r={3.5} fill="#C9A26A" />
  </g>
);
const Ladrillo: React.FC<{x: number; y: number; r?: number; s?: number; o?: number}> = ({x, y, r = 0, s = 1, o = 1}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} opacity={o}>
    <rect x={-30} y={-17} width={60} height={34} rx={7} fill="#D9663F" stroke={K.linea} strokeWidth={5} />
    <rect x={-24} y={-12} width={22} height={8} rx={3} fill="#F29A72" />
    <circle cx={12} cy={4} r={3} fill="#A8462A" /><circle cx={-10} cy={8} r={2.5} fill="#A8462A" />
  </g>
);
const Telefono: React.FC<{x: number; y: number; w: number; h: number; children?: React.ReactNode; fondo?: string}> = ({x, y, w, h, children, fondo = K.crema}) => (
  <g>
    <rect x={x - 14} y={y + 20} width={w + 28} height={h} rx={70} fill="#000" opacity={0.35} />
    <rect x={x - 22} y={y - 22} width={w + 44} height={h + 44} rx={78} fill="#10181A" stroke={K.linea} strokeWidth={10} />
    <rect x={x} y={y} width={w} height={h} rx={58} fill={fondo} />
    {children}
    <rect x={x + w / 2 - 80} y={y + 14} width={160} height={40} rx={20} fill="#10181A" />
  </g>
);
// Logo: brote de Caluru
const Brote: React.FC<{x: number; y: number; s?: number; c?: string}> = ({x, y, s = 1, c = K.crema}) => (
  <path transform={`translate(${x} ${y}) scale(${s})`} d="M0 36 L0 -6 M0 -6 C0 -38 -32 -42 -38 -38 C-36 -12 -16 -2 0 -6 M0 -16 C2 -44 30 -50 38 -46 C36 -22 18 -10 0 -16" stroke={c} strokeWidth={10} fill="none" strokeLinecap="round" strokeLinejoin="round" />
);

// Contador de edad (fuera de cámara)
const Edad: React.FC<{n: number; k: number; bote: number; hielo?: number; x?: number; y?: number}> = ({n, k, bote, hielo = 0, x = 250, y = 600}) => {
  if (k <= 0) return null;
  const col = mezcla(K.ambar, '#A8E6FF', hielo);
  return (
    <g transform={`translate(${x} ${y}) scale(${back(k) * (1 + bote * 0.22)})`}>
      <rect x={-150} y={-150} width={300} height={220} rx={40} fill="#06130E" opacity={0.78} stroke={col} strokeWidth={6} />
      <Txt x={0} y={20} s={150} c={col}>{n}</Txt>
      <Txt x={0} y={60} s={36} c={K.crema} ls={4}>AÑOS</Txt>
      {hielo > 0 ? (
        <g opacity={hielo}>
          {[0, 1, 2, 3, 4, 5].map((i) => { const a = (i * Math.PI) / 3; return <path key={i} d={`M${Math.cos(a) * 150} ${-40 + Math.sin(a) * 110} l${Math.cos(a) * 26} ${Math.sin(a) * 26} M${Math.cos(a) * 160} ${-40 + Math.sin(a) * 118} l${Math.cos(a + 0.8) * 14} ${Math.sin(a + 0.8) * 14}`} stroke="#DFF6FF" strokeWidth={6} strokeLinecap="round" />; })}
          <rect x={170} y={-110} width={24} height={110} rx={8} fill="#DFF6FF" stroke={K.linea} strokeWidth={6} />
          <rect x={206} y={-110} width={24} height={110} rx={8} fill="#DFF6FF" stroke={K.linea} strokeWidth={6} />
        </g>
      ) : null}
    </g>
  );
};

// ───────── e0 · el brazo por dentro: las fibras se afinan década a década ─────────
const EscEdad: React.FC<E> = ({t, d, c, f}) => {
  const t30 = c('treinta'), tk = [c('perdiendo'), c('músculo'), c('década')];
  const edad = t < tk[0] ? 30 : t < tk[1] ? 40 : t < tk[2] ? 50 : 60;
  const bote = Math.max(golpe(t, t30, 0.3), ...tk.map((x) => golpe(t, x, 0.3)));
  const SETS = [[2, 6], [0, 4, 8], [1, 5]];
  const g = (k: number) => {
    let v = 1;
    if (k === 3) v -= 0.4 * ease(prog(t, 0, 1.1));
    SETS.forEach((s, j) => { if (s.includes(k)) v -= 0.38 * ease(prog(t, tk[j], tk[j] + 0.35)); });
    return v;
  };
  const flex = 0.74 + 0.22 * Math.sin(t * 6.2);
  const abre = easeOut(prog(t, 0, 1.4));
  const z = lerp(1.6, 1.2, abre) + 0.03 * prog(t, 1.4, d) + bote * 0.015;
  const tD = tk[2];
  return (
    <>
      <MuDefs />
      <Cam z={z} fx={lerp(420, 500, abre)} fy={lerp(950, 930, abre)}>
        <Rayos t={t} />
        <Musculo t={t} flex={flex} g={g} luz={bote * 0.8} />
        {tk.map((x, i) => { const q = golpe(t, x, 0.5); return q > 0 ? <ellipse key={i} cx={420} cy={1000} rx={120 + (1 - q) * 380} ry={60 + (1 - q) * 200} fill="none" stroke={K.coral} strokeWidth={12} opacity={q} /> : null; })}
        {/* flechas que bajan junto a los cables que se afinan */}
        {tk.map((x, i) => { const q = prog(t, x, x + 0.5); return q > 0 && q < 1 ? <path key={'f' + i} d="M0 -30 L0 26 M-20 6 L0 28 L20 6" transform={`translate(${250 + i * 160} ${800 + q * 60})`} stroke={K.coral} strokeWidth={12} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={1 - q} /> : null; })}
      </Cam>
      <Vineta />
      <Edad n={edad} k={prog(t, 0.05, 0.4)} bote={bote} x={540} y={1420} />
      <Chip x={540} y={520} texto="3-8 % POR DÉCADA" k={prog(t, tD - 0.05, tD + 0.2)} color={K.coral} tinta="#fff" s={1.35} />
      <Fuente x={540} y={605} texto="Volpi, 2004" k={prog(t, tD + 0.1, tD + 0.3)} />
    </>
  );
};

// ───────── e1 · dos puertas que ayudan a frenarlo ─────────
const Puerta: React.FC<{x: number; y: number; w: number; h: number; n: string; luz: number}> = ({x, y, w, h, n, luz}) => (
  <g transform={`translate(${x} ${y})`}>
    <polygon points={`${-w / 2},${h} ${w / 2},${h} ${w * 0.95},${h + 190} ${-w * 0.95},${h + 190}`} fill="#FFE29A" opacity={0.14 + 0.22 * luz} />
    <rect x={-w / 2 - 18} y={-18} width={w + 36} height={h + 18} rx={18} fill="#FFE29A" opacity={0.45 + 0.55 * luz} filter="url(#glow)" />
    <rect x={-w / 2 - 24} y={-24} width={w + 48} height={h + 24} rx={22} fill="#0B2A22" stroke={K.linea} strokeWidth={9} />
    <rect x={-w / 2} y={0} width={w} height={h} rx={10} fill="url(#muPuerta)" stroke={K.linea} strokeWidth={8} />
    <rect x={-w / 2 + 34} y={170} width={w - 68} height={h * 0.3} rx={12} fill="none" stroke={K.crema} strokeOpacity={0.4} strokeWidth={6} />
    <rect x={-w / 2 + 34} y={190 + h * 0.3} width={w - 68} height={h * 0.36} rx={12} fill="none" stroke={K.crema} strokeOpacity={0.4} strokeWidth={6} />
    <circle cx={w / 2 - 40} cy={h * 0.56} r={16} fill={K.ambar} stroke={K.linea} strokeWidth={6} />
    <line x1={-w / 2 + 6} x2={w / 2 - 6} y1={h - 4} y2={h - 4} stroke="#FFF3C4" strokeWidth={7} opacity={0.6 + 0.4 * luz} />
    <line x1={w / 2 - 4} x2={w / 2 - 4} y1={10} y2={h - 10} stroke="#FFF3C4" strokeWidth={5} opacity={0.5 + 0.5 * luz} />
    <circle cx={0} cy={88} r={60} fill={K.ambar} stroke={K.linea} strokeWidth={8} />
    <Txt x={0} y={119} s={88} c={K.linea}>{n}</Txt>
  </g>
);
const EscPuertas: React.FC<E> = ({t, d, c, f}) => {
  const tDos = c('dos'), tAy = c('ayudan'), tFr = c('frenarlo');
  const cae = (i: number) => prog(t, tDos - 0.22 + i * 0.16, tDos + 0.06 + i * 0.16);
  const choque = Math.max(golpe(t, tDos + 0.06, 0.3), golpe(t, tDos + 0.22, 0.3));
  const luz = 0.35 + 0.45 * ease(prog(t, tAy, tAy + 0.3)) + 0.15 * Math.sin(t * 9);
  const hielo = ease(prog(t, tFr, tFr + 0.3));
  const entra = easeIn(prog(t, d - 0.4, d));
  return (
    <>
      <MuDefs />
      <Cam z={lerp(1.06, 1.0, easeOut(prog(t, 0, 0.4))) * lerp(1, 1.9, entra)} fx={540 + Math.sin(t * 80) * 10 * choque} fy={lerp(1000, 1010, entra) + Math.cos(t * 70) * 8 * choque}>
        <Rayos t={t} />
        <g opacity={lerp(1, 0.45, ease(prog(t, 0, 0.45)))}>
          <Musculo t={t} flex={0.72 + 0.05 * Math.sin(t * 3)} g={(k) => (k === 7 ? 1 : 0.62)} />
        </g>
        <ellipse cx={540} cy={1470} rx={520} ry={40} fill="#000" opacity={0.35} />
        {[0, 1].map((i) => { const q = cae(i); return q > 0 ? <g key={i} transform={`translate(0 ${lerp(-1500, 0, easeIn(q))})`} opacity={1 - entra * 0.6}><Puerta x={i ? 760 : 320} y={740} w={270} h={680} n={String(i + 1)} luz={luz} /></g> : null; })}
        {[0, 1].map((i) => { const q = golpe(t, tDos + 0.06 + i * 0.16, 0.4); return q > 0 ? <ellipse key={'p' + i} cx={i ? 760 : 320} cy={1420} rx={150 + (1 - q) * 160} ry={24 + (1 - q) * 20} fill="none" stroke="#FFF3C4" strokeWidth={10} opacity={q} /> : null; })}
      </Cam>
      <Vineta />
      <Edad n={60} k={1 - prog(t, d - 0.3, d)} bote={golpe(t, tFr, 0.3)} hielo={hielo} x={540} y={lerp(1420, 560, ease(prog(t, 0, 0.35)))} />
      {entra > 0 ? Array.from({length: 10}, (_, i) => <rect key={i} x={40 + rnd(i) * 1000} y={((rnd(i, 2) * 1920 + t * 2600) % 2300) - 300} width={6} height={240} rx={3} fill="#fff" opacity={0.25 * entra} />) : null}
    </>
  );
};

// ───────── e2 · el corte del músculo: miles de fibras, como un cable pelado ─────────
const FIBRAS = (() => {
  const out: {x: number; y: number; r: number}[] = [];
  for (let j = -8; j <= 8; j++) for (let i = -8; i <= 8; i++) { const x = (i + (j % 2 ? 0.5 : 0)) * 0.13, y = j * 0.112, r = Math.hypot(x, y); if (r < 0.9) out.push({x, y, r}); }
  return out;
})();
const EscCorte: React.FC<E> = ({t, d, c, f}) => {
  const tMil = c('miles'), tFib = c('fibras'), tCab = c('cables');
  const O: P = {x: 400, y: 1000}, RX = 210, RY = 340;
  const foco = FIBRAS.reduce((b, p, i) => (Math.hypot(p.x - 0.26, p.y + 0.22) < Math.hypot(FIBRAS[b].x - 0.26, FIBRAS[b].y + 0.22) ? i : b), 0);
  const fp = FIBRAS[foco];
  const luzF = ease(prog(t, tCab - 0.1, tCab + 0.2));
  const viaje = ease(prog(t, 0.1, d));
  const lineas = Array.from({length: 13}, (_, j) => O.y + (j - 6) * 51);
  const yF = O.y + fp.y * RY;
  return (
    <>
      <MuDefs />
      <Cam z={lerp(1.45, 1.12, viaje)} fx={lerp(400, 610, viaje)} fy={lerp(1000, 980, viaje)}>
        <rect x={-900} y={-900} width={2880} height={3720} fill="url(#muCarne)" />
        {Array.from({length: 16}, (_, i) => { const y = ((rnd(i, 2) * 2000 - t * 60) % 2000 + 2000) % 2000; return <circle key={i} cx={rnd(i) * 1500 - 100} cy={y} r={6 + rnd(i, 3) * 10} fill="#fff" opacity={0.06} />; })}
        {/* cuerpo del cable que se aleja a la derecha */}
        <rect x={O.x} y={O.y - RY} width={1500} height={RY * 2} fill="#4A0818" />
        {lineas.map((y, j) => (
          <g key={j}>
            <line x1={O.x} x2={1900} y1={y} y2={y} stroke="#2A0410" strokeWidth={48} />
            <line x1={O.x} x2={1900} y1={y} y2={y} stroke={j % 2 ? '#C42340' : '#AE1D38'} strokeWidth={40} />
            <line x1={O.x} x2={1900} y1={y - 11} y2={y - 11} stroke="#FF9AAA" strokeWidth={6} opacity={0.45} />
          </g>
        ))}
        <line x1={O.x} x2={1900} y1={yF} y2={yF} stroke={K.ambar} strokeWidth={44} opacity={luzF} />
        {luzF > 0 ? Array.from({length: 4}, (_, i) => { const x = O.x + (((t - tCab) * 900 + i * 260) % 1100); return <circle key={i} cx={x} cy={yF} r={16} fill="#FFF3C4" opacity={luzF} />; }) : null}
        {/* vaina pelada (como el plástico de un cable) */}
        <rect x={680} y={O.y - RY - 16} width={1400} height={RY * 2 + 32} fill="#FF8FA8" opacity={0.3} />
        <line x1={680} x2={2080} y1={O.y - RY - 16} y2={O.y - RY - 16} stroke="#FFB3C4" strokeWidth={8} />
        <line x1={680} x2={2080} y1={O.y + RY + 16} y2={O.y + RY + 16} stroke="#FFB3C4" strokeWidth={8} />
        <ellipse cx={680} cy={O.y} rx={RX * 0.55} ry={RY + 16} fill="none" stroke="#FFC6D2" strokeWidth={12} />
        {/* cara del corte */}
        <ellipse cx={O.x} cy={O.y} rx={RX + 18} ry={RY + 18} fill="#FF8FA8" opacity={0.25} />
        <ellipse cx={O.x} cy={O.y} rx={RX} ry={RY} fill="#2A0410" stroke="#FF8FA8" strokeWidth={12} />
        {FIBRAS.map((p, i) => {
          const st = lerp(-0.3, tMil, p.r / 0.9), k = prog(t, st, st + 0.22);
          if (k <= 0) return null;
          const on = i === foco;
          return (
            <g key={i} transform={`translate(${O.x + p.x * RX} ${O.y + p.y * RY}) scale(${back(k) * (on ? 1 + luzF * 0.35 : 1)})`}>
              {on && luzF > 0 ? <ellipse rx={22} ry={32} fill="none" stroke={K.ambar} strokeWidth={8} opacity={luzF} /> : null}
              <ellipse rx={13} ry={20} fill={on && luzF > 0.5 ? K.ambar : 'url(#muFibra)'} stroke="#3A0610" strokeWidth={3} />
            </g>
          );
        })}
      </Cam>
      <Vineta />
      {t < 0.25 ? <rect width={1080} height={1920} fill="#fff" opacity={0.5 * (1 - t / 0.25)} /> : null}
      <Chip x={300} y={1470} texto="FIBRAS" k={prog(t, tFib - 0.05, tFib + 0.2)} color={K.crema} s={1.2} />
      <Chip x={680} y={1470} texto="= CABLES" k={prog(t, tCab - 0.05, tCab + 0.2)} color={K.ambar} s={1.2} />
    </>
  );
};

// ───────── e3 · con los años, si no se usan ni se alimentan, se afinan ─────────
const CableLado: React.FC<{y: number; w: number; t: number; i: number; col: string}> = ({y, w, t, i, col}) => {
  const d = camino(Array.from({length: 16}, (_, k) => ({x: -200 + k * 100, y: y + Math.sin(t * 2.2 + k * 0.7 + i) * 4})));
  return (
    <g>
      <path d={d} stroke="#2A0410" strokeWidth={w + 10} fill="none" strokeLinecap="round" />
      <path d={d} stroke={col} strokeWidth={w} fill="none" strokeLinecap="round" />
      <path d={d} stroke="#8E1530" strokeWidth={Math.max(2, w * 0.07)} fill="none" opacity={0.5} transform={`translate(0 ${w * 0.2})`} />
      <path d={d} stroke="#FFB8C2" strokeWidth={Math.max(2, w * 0.18)} fill="none" opacity={0.6} transform={`translate(0 ${-w * 0.26})`} />
    </g>
  );
};
const EscAfinan: React.FC<E> = ({t, d, c, f}) => {
  const tAn = c('años'), tUs = c('usas'), tAl = c('alimentas'), tAf = c('afinan');
  const ys = Array.from({length: 7}, (_, j) => 760 + j * 90);
  const gj = (j: number) => 1 - 0.2 * ease(prog(t, tAn - 0.2, tAf)) - 0.42 * ease(prog(t, tAf - 0.15 + j * 0.06, tAf + 0.35 + j * 0.06));
  const hoja = Math.min(3, Math.floor(Math.max(0, t - tAn + 0.3) / 0.5));
  const tira = ((t - tAn + 0.3) % 0.5) / 0.5;
  return (
    <>
      <MuDefs />
      <Cam z={lerp(1.1, 1.0, easeOut(prog(t, 0, 0.35))) + 0.05 * prog(t, 0.35, d)} fx={540 + Math.sin(t * 0.8) * 10} fy={1000}>
        <rect x={-900} y={-900} width={2880} height={3720} fill="url(#muCarne)" />
        {Array.from({length: 14}, (_, i) => { const y = ((rnd(i, 2) * 2000 - t * 50) % 2000 + 2000) % 2000; return <circle key={i} cx={rnd(i) * 1300 - 100} cy={y} r={5 + rnd(i, 3) * 9} fill="#fff" opacity={0.06} />; })}
        {ys.map((y, j) => { const g = gj(j); return g < 0.97 ? <g key={'g' + j} opacity={0.35 * (1 - g) / 0.6}><line x1={-200} x2={1300} y1={y - 37} y2={y - 37} stroke="#FFC6D2" strokeWidth={4} strokeDasharray="22 16" /><line x1={-200} x2={1300} y1={y + 37} y2={y + 37} stroke="#FFC6D2" strokeWidth={4} strokeDasharray="22 16" /></g> : null; })}
        {ys.map((y, j) => { const g = gj(j); return <CableLado key={j} y={y} w={74 * g} t={t} i={j} col={mezcla('#D42A44', '#EDB6BC', (1 - g) / 0.6)} />; })}
        {/* calendario que pasa hojas */}
        <g transform="translate(830 600)">
          <rect x={-104} y={-96} width={208} height={220} rx={20} fill={K.crema} stroke={K.linea} strokeWidth={8} />
          <rect x={-104} y={-96} width={208} height={60} rx={20} fill={K.coral} stroke={K.linea} strokeWidth={8} />
          {[-50, 50].map((x) => <rect key={x} x={x - 8} y={-118} width={16} height={44} rx={8} fill="#9AA8A4" stroke={K.linea} strokeWidth={5} />)}
          <Txt x={0} y={-52} s={30} c="#fff">AÑOS</Txt>
          <Txt x={0} y={84} s={104} c={K.linea}>{[30, 40, 50, 60][hoja]}</Txt>
          {t > tAn - 0.3 && hoja < 3 ? <g transform={`translate(0 ${-36 + tira * 160}) rotate(${tira * 70} -100 0)`} opacity={1 - tira}><rect x={-100} y={0} width={200} height={156} fill="#FFF8E8" stroke={K.linea} strokeWidth={5} /><Txt x={0} y={118} s={104} c={K.linea}>{[30, 40, 50, 60][hoja]}</Txt></g> : null}
        </g>
        {/* lo que falta: la mancuerna sin usar y el plato vacío */}
        <g transform={`translate(320 1440) scale(${back(prog(t, tUs - 0.1, tUs + 0.15)) * 1.5})`}>
          <ellipse cx={0} cy={56} rx={110} ry={18} fill="#000" opacity={0.35} />
          <Mancuerna s={1.05} r={-4} polvo={prog(t, tUs, tUs + 0.4)} />
        </g>
        {t > tAl - 0.1 ? <g transform={`translate(740 1450) scale(${back(prog(t, tAl - 0.1, tAl + 0.15)) * 1.4})`}><PlatoVacio /></g> : null}
      </Cam>
      <Vineta />
      <Chip x={400} y={600} texto="SE AFINAN" k={prog(t, tAf - 0.05, tAf + 0.2)} color={K.coral} tinta="#fff" s={1.3} />
    </>
  );
};

// Puerta a pantalla completa que se abre (e4, e5)
const PuertaAbre: React.FC<{abre: number; n: string}> = ({abre, n}) => {
  if (abre >= 1) return null;
  const s = 1 - abre;
  const hoja = (texto: boolean) => (
    <g>
      <rect x={0} y={-60} width={540} height={2040} fill="url(#muPuerta)" stroke={K.linea} strokeWidth={12} />
      <rect x={70} y={360} width={400} height={520} rx={20} fill="none" stroke={K.crema} strokeOpacity={0.4} strokeWidth={10} />
      <rect x={70} y={940} width={400} height={600} rx={20} fill="none" stroke={K.crema} strokeOpacity={0.4} strokeWidth={10} />
      <circle cx={490} cy={960} r={24} fill={K.ambar} stroke={K.linea} strokeWidth={8} />
      {texto ? <g><circle cx={540} cy={640} r={120} fill={K.ambar} stroke={K.linea} strokeWidth={12} /><Txt x={540} y={700} s={170} c={K.linea}>{n}</Txt></g> : null}
      <rect x={0} y={-60} width={540} height={2040} fill="#000" opacity={abre * 0.45} />
    </g>
  );
  return (
    <g>
      <rect width={1080} height={1920} fill="#FFF3C4" opacity={0.7 * Math.sin(Math.PI * clamp(abre * 1.4))} />
      <g transform={`scale(${s} 1)`}>{hoja(false)}</g>
      <g transform={`translate(1080 0) scale(${-s} 1)`}>{hoja(false)}</g>
      {abre < 0.25 ? <g opacity={1 - abre * 4}><circle cx={540} cy={640} r={120} fill={K.ambar} stroke={K.linea} strokeWidth={12} /><Txt x={540} y={700} s={170} c={K.linea}>{n}</Txt></g> : null}
      <rect x={540 * s - 6} y={0} width={1080 - 1080 * s + 12} height={1920} fill="#FFF3C4" opacity={0.5 * (1 - abre)} />
    </g>
  );
};

// ───────── e4 · puerta 1: moverlas — Calu levanta y la señal baja a las fibras ─────────
const EscMover: React.FC<E> = ({t, d, c, f}) => {
  const tMov = c('moverlas'), tLev = c('Levantar'), tPeso = c('peso'), tAv = c('avisa'), tHac = c('hacen');
  const abre = easeOut(prog(t, 0.05, 0.6));
  const ciclo = t < tMov - 0.25 ? 0 : 0.5 - 0.5 * Math.cos(((t - tMov + 0.25) * Math.PI * 2) / 1.2);
  const mano = lerpP({x: 168, y: -394}, {x: 206, y: -656}, ciclo);
  const ray = ease(prog(t, tLev, tLev + 0.4)) * 0.5;
  const rayo = prog(t, tPeso - 0.05, tAv + 0.05);
  const enc = ease(prog(t, tAv, tAv + 0.35));
  const zz = ease(prog(t, tAv - 0.2, d));
  const S: P = {x: 118, y: -668}, Co: P = {x: 152, y: -528};
  return (
    <>
      <MuDefs />
      <Cam z={lerp(1.0, 1.16, zz)} fx={lerp(540, 620, zz)} fy={lerp(1000, 940, zz)}>
        <Estudio t={t} />
        <g transform="translate(540 1600)">
          <CaluCuerpo frame={f} manoD={mano} codoD={Co} manoI={{x: -150, y: -440}} cabeza={4} boca={enc > 0.5 ? 'feliz' : ciclo > 0.5 ? 'seria' : 'sonrisa'} cejas={0.3 + enc * 0.5} mira={{x: 0.8, y: -0.2}} rayos={ray} enManoD={<Mancuerna s={0.72} r={-8 + ciclo * 14} />} />
          {ray > 0 ? (
            <g opacity={ray * 2}>
              {[-14, 0, 14].map((o) => <line key={o} x1={S.x + o} y1={S.y + 14} x2={Co.x + o} y2={Co.y} stroke={mezcla('#D86A7C', '#FFC14A', enc)} strokeWidth={11} strokeLinecap="round" />)}
            </g>
          ) : null}
          {rayo > 0 && rayo < 1 ? <path d="M0 -930 L46 -850 L14 -812 L82 -740 L64 -716 L118 -668 L112 -628 L140 -600 L136 -566 L152 -540" pathLength={1} stroke={K.ambar} strokeWidth={14} fill="none" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="0.4 2" strokeDashoffset={0.4 - rayo * 1.4} filter="url(#glow)" /> : null}
          {enc > 0 ? <path d="M0 -930 L46 -850 L14 -812 L82 -740 L64 -716 L118 -668 L112 -628 L140 -600 L136 -566 L152 -540" stroke={K.ambar} strokeWidth={6} fill="none" strokeLinejoin="round" opacity={(1 - enc) * 0.9} /> : null}
        </g>
        {/* lupa: las fibras del brazo se encienden */}
        {t > tLev - 0.1 ? (
          <g transform={`translate(850 690) scale(${back(prog(t, tLev - 0.1, tLev + 0.2))})`}>
            <path d="M-120 120 L-170 300" stroke={K.crema} strokeWidth={6} strokeDasharray="14 12" opacity={0.6} />
            <circle r={172} fill={K.linea} />
            <clipPath id="muLupa"><circle r={160} /></clipPath>
            <g clipPath="url(#muLupa)">
              <rect x={-170} y={-170} width={340} height={340} fill="#3A0614" />
              {[-104, -52, 0, 52, 104].map((y, i) => {
                const w = 40 * (1 + enc * 0.12), col = mezcla('#C4566A', '#FF5A6E', enc);
                const dd = camino(Array.from({length: 9}, (_, k) => ({x: -200 + k * 50, y: y + Math.sin(t * 9 * (0.3 + enc) + k + i) * 3})));
                return (
                  <g key={i}>
                    {enc > 0 ? <path d={dd} stroke={K.ambar} strokeWidth={w + 16} fill="none" opacity={enc * (0.5 + 0.3 * Math.sin(t * 20 + i))} /> : null}
                    <path d={dd} stroke="#2A0410" strokeWidth={w + 6} fill="none" />
                    <path d={dd} stroke={col} strokeWidth={w} fill="none" />
                    <path d={dd} stroke="#FFC0CA" strokeWidth={6} fill="none" opacity={0.6} transform="translate(0 -10)" />
                  </g>
                );
              })}
              {rayo > 0 ? Array.from({length: 6}, (_, i) => { const x = -180 + (((t - tPeso) * 700 + i * 70) % 360); return <circle key={i} cx={x} cy={-104 + (i % 5) * 52} r={9} fill="#FFF3C4" opacity={Math.min(1, rayo * 3)} />; }) : null}
            </g>
            <circle r={164} fill="none" stroke={K.crema} strokeWidth={12} />
          </g>
        ) : null}
        <Chip x={830} y={930} texto="¡HACEN FALTA!" k={prog(t, tHac - 0.1, tHac + 0.15)} color={K.ambar} s={1.05} />
      </Cam>
      <Vineta />
      <Chip x={540} y={480} texto="1 · MOVERLAS" k={prog(t, tMov - 0.15, tMov + 0.1)} color={K.menta} s={1.5} />
      <PuertaAbre abre={abre} n="1" />
    </>
  );
};

// ───────── e5 · puerta 2: proteína, los ladrillos con los que se reparan ─────────
const EscLadrillos: React.FC<E> = ({t, d, c, f}) => {
  const tProt = c('proteína'), tLad = c('ladrillos'), tRep = c('reparan');
  const abre = easeOut(prog(t, 0.05, 0.6));
  const rep = ease(prog(t, tLad - 0.1, tRep + 0.35));
  const th = lerp(54, 130, rep);
  const bump = (x: number) => { const u = clamp((x - 400) / 480); return Math.pow(Math.sin(Math.PI * u), 1.4); };
  const r = (x: number) => 65 - (65 - th / 2) * bump(x);
  const Y = 800;
  const xs = Array.from({length: 41}, (_, i) => -200 + i * 37);
  const forma = camino([...xs.map((x) => ({x, y: Y - r(x)})), ...xs.slice().reverse().map((x) => ({x, y: Y + r(x)}))]) + ' Z';
  const P0: P = {x: 250, y: 1290}, P1: P = {x: 250, y: 1060}, P2: P = {x: 640, y: 1200}, P3: P = {x: 640, y: Y + 40};
  const tubo = 'M' + Array.from({length: 21}, (_, i) => { const p = bez(P0, P1, P2, P3, i / 20); return `${p.x.toFixed(1)} ${p.y.toFixed(1)}`; }).join(' L');
  const chispa = golpe(t, tRep + 0.2, 0.6);
  return (
    <>
      <MuDefs />
      <Cam z={1.24 + 0.05 * prog(t, 0.6, d)} fx={560} fy={lerp(1060, 1030, prog(t, 0, d))}>
        <Interior t={t} />
        {/* andamio */}
        {[460, 640, 820].map((x) => <line key={x} x1={x} x2={x} y1={600} y2={Y - 20} stroke="#C99A5B" strokeWidth={12} />)}
        <rect x={430} y={620} width={420} height={18} rx={6} fill="#E2B57A" stroke={K.linea} strokeWidth={5} />
        {/* el cable con su tramo fino que se rellena */}
        <path d={forma} fill="#C42340" stroke={K.linea} strokeWidth={9} strokeLinejoin="round" />
        <clipPath id="muCableClip"><path d={forma} /></clipPath>
        <g clipPath="url(#muCableClip)">
          {[-0.5, 0, 0.5].map((o) => <path key={o} d={camino(xs.map((x) => ({x, y: Y + o * r(x)})))} stroke="#8E1530" strokeWidth={5} fill="none" opacity={0.5} />)}
          {rep > 0 ? Array.from({length: 4}, (_, row) => Array.from({length: 9}, (_, col) => { const x = 440 + col * 50 + (row % 2) * 25, y = Y - 60 + row * 32; return bump(x) > 0.25 ? <rect key={row + '-' + col} x={x - 23} y={y} width={46} height={28} rx={4} fill="#D9663F" stroke="#7A2E1A" strokeWidth={3} opacity={rep} /> : null; })) : null}
          <path d={camino(xs.map((x) => ({x, y: Y - r(x) + 14})))} stroke="#FFB8C2" strokeWidth={8} fill="none" opacity={0.6} />
        </g>
        {/* obreros que colocan los ladrillos */}
        {[520, 640, 760].map((x, i) => {
          const bob = Math.sin(t * 9 + i * 2), y = Y - r(x) - 34;
          return (
            <g key={i} transform={`translate(${x} ${y + bob * 4})`}>
              <ellipse cx={0} cy={30} rx={30} ry={6} fill="#000" opacity={0.3} />
              <circle r={30} fill={K.ambar} stroke={K.linea} strokeWidth={6} />
              <path d="M-30 -6 A30 30 0 0 1 30 -6 L36 -2 L-36 -2 Z" fill="#FFE04A" stroke={K.linea} strokeWidth={5} strokeLinejoin="round" />
              <circle cx={-9} cy={8} r={4.5} fill={K.linea} /><circle cx={9} cy={8} r={4.5} fill={K.linea} />
              <path d="M-8 18 Q0 23 8 18" stroke={K.linea} strokeWidth={4} fill="none" strokeLinecap="round" />
              <line x1={22} y1={0} x2={36} y2={-24 - bob * 10} stroke={K.linea} strokeWidth={6} strokeLinecap="round" />
              {t > tProt ? <Ladrillo x={40} y={-36 - bob * 10} s={0.6} r={bob * 10} /> : null}
            </g>
          );
        })}
        {/* tubo desde el plato */}
        <path d={tubo} stroke={K.crema} strokeWidth={84} fill="none" strokeLinecap="round" opacity={0.25} />
        <path d={tubo} stroke="#9FE6FF" strokeWidth={66} fill="none" strokeLinecap="round" opacity={0.18} />
        {t > tProt - 0.2 ? Array.from({length: 8}, (_, i) => { const s = ((t - tProt + 0.2) * 0.75 + i / 8) % 1; const p = bez(P0, P1, P2, P3, s); return <Ladrillo key={i} x={p.x} y={p.y} r={Math.sin(t * 5 + i) * 20} s={lerp(0.9, 1.2, golpe(t, tLad, 0.4))} o={Math.min(1, (t - tProt + 0.2) * 3)} />; }) : null}
        {/* el plato con comida real */}
        <g transform="translate(250 1360)">
          <ellipse cx={0} cy={16} rx={190} ry={58} fill="#000" opacity={0.35} />
          <ellipse rx={186} ry={66} fill="#F7F3EA" stroke={K.linea} strokeWidth={8} />
          <ellipse rx={130} ry={44} fill="#ECE5D6" stroke="#CFC6B2" strokeWidth={4} />
          <g transform="translate(-40 -26)"><Pechuga s={0.95} r={-6} /></g>
          <g transform="translate(70 -24)"><HuevoFrito s={0.8} /></g>
          {Array.from({length: 7}, (_, i) => <circle key={i} cx={-100 + i * 30} cy={24 + Math.sin(i) * 6} r={9} fill="#7A4A2A" stroke={K.linea} strokeWidth={3} />)}
        </g>
        <Chip x={760} y={1180} texto="LADRILLOS" k={prog(t, tLad - 0.05, tLad + 0.2)} color={K.coral} tinta="#fff" />
        {chispa > 0 ? Array.from({length: 10}, (_, i) => { const a = (i / 10) * Math.PI * 2; return <line key={i} x1={640 + Math.cos(a) * (80 + (1 - chispa) * 60)} y1={Y + Math.sin(a) * (60 + (1 - chispa) * 40)} x2={640 + Math.cos(a) * (120 + (1 - chispa) * 120)} y2={Y + Math.sin(a) * (90 + (1 - chispa) * 80)} stroke="#FFF3C4" strokeWidth={9} strokeLinecap="round" opacity={chispa} />; }) : null}
      </Cam>
      <Vineta />
      <Chip x={600} y={1490} texto="2 · PROTEÍNA" k={prog(t, tProt - 0.15, tProt + 0.1)} color={K.ambar} s={1.5} />
      <PuertaAbre abre={abre} n="2" />
    </>
  );
};

// ───────── e6-e7 · la báscula, la cuenta y el tarro de proteína que se llena con comida real ─────────
const EscDeposito: React.FC<E> = ({t, d, c, f}) => {
  const tSet = c('setenta'), tKil = c('kilos'), tCasi = c('casi'), tSes = c('sesenta'), tDia = c('día');
  const tCien = c('Cien'), tPol = c('pollo'), tYog = c('griego'), tHue = c('huevos'), tLis = c('listo');
  const Y = (g: number) => 1410 - (g / 70) * 640;
  const kg = Math.round(70 * easeOut(prog(t, tSet - 0.1, tKil + 0.1)));
  const meta = ease(prog(t, tSes - 0.15, tSes + 0.35));
  const fase2 = ease(prog(t, tCien - 0.2, tCien + 0.25));
  const llega = [tPol + 0.22, tYog + 0.22, tHue + 0.3];
  const vals = [31, 17, 12.6];
  const total = vals.reduce((s, v, i) => s + v * ease(prog(t, llega[i], llega[i] + 0.35)), 0);
  const nivel = Y(total);
  const ok = total >= 58;
  const lis = golpe(t, tLis, 0.5);
  const bote = Math.max(...llega.map((x) => golpe(t, x, 0.3)));
  const comidas = [
    {ts: tPol - 0.3, el: <Pechuga s={1.1} />, nombre: '100 g pollo', v: '+31 g'},
    {ts: tYog - 0.3, el: <Yogur s={1.0} />, nombre: 'Yogur griego', v: '+17 g'},
    {ts: tHue - 0.35, el: <g><g transform="translate(-34 0)"><Huevo s={0.85} r={-12} /></g><g transform="translate(38 10)"><Huevo s={0.85} r={10} /></g></g>, nombre: '2 huevos', v: '+12,6 g'},
  ];
  return (
    <>
      <MuDefs />
      <Cam z={lerp(1.12, 1.0, easeOut(prog(t, 0, 0.3))) + 0.04 * prog(t, 0.3, d) + bote * 0.01} fx={lerp(540, 560, fase2)} fy={1000}>
        <Cocina t={t} />
        {/* báscula */}
        <g opacity={1 - fase2 * 0.75}>
          <ellipse cx={280} cy={1446} rx={190} ry={16} fill="#000" opacity={0.4} />
          <path d="M110 1440 L130 1370 Q136 1356 152 1356 L408 1356 Q424 1356 430 1370 L450 1440 Z" fill="#E9EEF0" stroke={K.linea} strokeWidth={8} strokeLinejoin="round" />
          <path d="M150 1368 L410 1368" stroke="#fff" strokeWidth={6} />
          <rect x={210} y={1382} width={140} height={46} rx={8} fill="#0C2A22" stroke={K.linea} strokeWidth={5} />
          <Txt x={280} y={1418} s={34} c={K.menta}>{`${kg} kg`}</Txt>
        </g>
        {/* la cuenta de la referencia */}
        <g opacity={1 - fase2}>
          {t > tSet - 0.1 ? <g transform={`translate(280 1250) scale(${back(prog(t, tSet - 0.1, tSet + 0.15))})`}><Txt x={0} y={0} s={120} c={K.crema}>{`${kg}`}</Txt><Txt x={0} y={52} s={40} c={K.crema} w={700}>kilos</Txt></g> : null}
          {t > tCasi - 0.15 ? <g transform={`translate(280 1080) scale(${back(prog(t, tCasi - 0.15, tCasi + 0.1))})`}><Txt x={0} y={0} s={64} c={K.ambar}>× 0,83 g</Txt></g> : null}
          {t > tSes - 0.15 ? <g transform={`translate(280 930) scale(${back(prog(t, tSes - 0.15, tSes + 0.12)) * (1 + golpe(t, tSes + 0.3, 0.3) * 0.12)})`}><Txt x={0} y={0} s={130} c={K.ambar}>{`${Math.round(58 * meta)} g`}</Txt>{t > tDia - 0.15 ? <Txt x={0} y={60} s={44} c={K.crema}>AL DÍA</Txt> : null}</g> : null}
        </g>
        {/* lo que entra en el tarro, anotado */}
        <g opacity={fase2}>
          {comidas.map((m, i) => { const q = prog(t, llega[i] - 0.05, llega[i] + 0.2); return q > 0 ? <g key={i} transform={`translate(0 ${(1 - easeOut(q)) * 30})`} opacity={q}><Txt x={300} y={800 + i * 118} s={60} c={K.ambar}>{m.v}</Txt><Txt x={300} y={840 + i * 118} s={32} c={K.crema} w={700}>{m.nombre}</Txt></g> : null; })}
          <line x1={110} x2={490} y1={1172} y2={1172} stroke={K.crema} strokeWidth={5} opacity={prog(t, llega[2], llega[2] + 0.2)} />
          {total > 0 ? <g transform={`translate(300 1270) scale(${1 + bote * 0.12})`}><Txt x={0} y={0} s={120} c={ok ? K.menta : K.crema}>{`${fmt(total)} g`}</Txt></g> : null}
        </g>
        {/* tarro */}
        <Txt x={730} y={660} s={40} c={K.crema} ls={1}>PROTEÍNA DE HOY</Txt>
        <clipPath id="muTarro"><path d="M590 720 L590 1380 Q590 1430 640 1430 L820 1430 Q870 1430 870 1380 L870 720 Z" /></clipPath>
        <path d="M590 720 L590 1380 Q590 1430 640 1430 L820 1430 Q870 1430 870 1380 L870 720 Z" fill="#06130E" opacity={0.55} />
        <g clipPath="url(#muTarro)">
          {[0, 1, 2].map((i) => { const a = vals.slice(0, i).reduce((s, v) => s + v, 0), b = a + vals[i] * ease(prog(t, llega[i], llega[i] + 0.35)); return b > a ? <rect key={i} x={580} y={Y(b)} width={300} height={Y(a) - Y(b)} fill={['#E9B676', '#FFFFFF', '#FFE07A'][i]} /> : null; })}
          {total > 0 ? <path d={`M580 ${nivel} ` + Array.from({length: 8}, (_, i) => `L${580 + i * 45} ${nivel + Math.sin(t * 6 + i) * 5}`).join(' ')} stroke="#fff" strokeWidth={6} fill="none" opacity={0.7} /> : null}
          {[0, 1, 2].map((i) => { const a = vals.slice(0, i).reduce((s, v) => s + v, 0); return prog(t, llega[i], llega[i] + 0.35) > 0.5 ? <line key={'s' + i} x1={580} x2={880} y1={Y(a)} y2={Y(a)} stroke="#B98A50" strokeWidth={4} opacity={0.6} /> : null; })}
        </g>
        <path d="M590 700 L590 1380 Q590 1430 640 1430 L820 1430 Q870 1430 870 1380 L870 700" fill="url(#muVidrio)" stroke={K.crema} strokeWidth={12} strokeLinecap="round" strokeLinejoin="round" />
        <rect x={572} y={690} width={316} height={30} rx={15} fill={K.crema} stroke={K.linea} strokeWidth={6} />
        <rect x={612} y={760} width={18} height={580} rx={9} fill="#fff" opacity={0.2} />
        {/* raya de los 58 g */}
        {meta > 0 ? <line x1={570} x2={570 + 320 * meta} y1={Y(58)} y2={Y(58)} stroke={ok ? K.menta : K.coral} strokeWidth={10} strokeDasharray="26 16" strokeLinecap="round" /> : null}
        {meta > 0 ? <g transform={`translate(${ok ? 940 : 940} ${Y(58)}) scale(${back(meta)})`}><rect x={-62} y={-30} width={124} height={60} rx={30} fill={ok ? K.menta : K.coral} stroke={K.linea} strokeWidth={6} /><Txt x={0} y={13} s={36} c={ok ? K.linea : '#fff'}>58 g</Txt></g> : null}
        {/* comidas que caen */}
        {comidas.map((m, i) => { const q = prog(t, m.ts, llega[i]); if (q <= 0 || q >= 1) return null; return <g key={i} transform={`translate(${730 + Math.sin(q * 3) * 20} ${lerp(560, nivel - 40, q * q)}) rotate(${(1 - q) * (i % 2 ? 90 : -90)}) scale(1.3)`} opacity={Math.min(1, q * 6)}>{m.el}</g>; })}
        {llega.map((x, i) => { const q = golpe(t, x, 0.35); return q > 0 ? <ellipse key={'sp' + i} cx={730} cy={nivel} rx={60 + (1 - q) * 110} ry={14 + (1 - q) * 12} fill="none" stroke="#fff" strokeWidth={7} opacity={q} /> : null; })}
        {lis > 0 ? <circle cx={730} cy={Y(58)} r={60 + (1 - lis) * 420} fill="none" stroke={K.menta} strokeWidth={14} opacity={lis} /> : null}
        <Chip x={730} y={800} texto="¡LISTO!" k={prog(t, tLis - 0.05, tLis + 0.2)} color={K.menta} s={1.35} />
      </Cam>
      <Vineta />
      <Fuente x={300} y={1512} texto="EFSA, 2012" k={prog(t, tDia - 0.1, tDia + 0.15) * (1 - fase2)} />
      <Fuente x={300} y={1512} texto="USDA" k={prog(t, llega[0], llega[0] + 0.2)} />
    </>
  );
};

// ───────── e8 · no es solo la edad: es lo que dejas de darle al músculo ─────────
const EscGiro: React.FC<E> = ({t, d, c, f}) => {
  const tSolo = c('solo'), tEs = c('es', 1), tDej = c('dejas'), tDar = c('darle'), tMus = c('músculo');
  const ap = ease(prog(t, tEs - 0.2, tEs + 0.35));
  const pulso = golpe(t, tMus, 0.5);
  return (
    <>
      <MuDefs />
      <Cam z={lerp(1.1, 1.0, easeOut(prog(t, 0, 0.3))) + 0.04 * prog(t, 0.3, d)} fx={540} fy={1000}>
        <Rayos t={t} />
        <polygon points="430,420 650,420 980,1300 100,1300" fill="url(#muFoco)" opacity={ap} />
        <ellipse cx={540} cy={1300} rx={440} ry={70} fill="#FFF3C4" opacity={0.12 * ap} />
        {/* el cable fino y lo que le falta */}
        <g>
          <line x1={160} x2={920} y1={985} y2={985} stroke="#FFC6D2" strokeWidth={4} strokeDasharray="22 14" opacity={0.5} />
          <line x1={160} x2={920} y1={1095} y2={1095} stroke="#FFC6D2" strokeWidth={4} strokeDasharray="22 14" opacity={0.5} />
          <CableLado y={1040} w={44 + pulso * 10} t={t} i={2} col="#E7A3AB" />
          {pulso > 0 ? <line x1={160} x2={920} y1={1040} y2={1040} stroke={K.ambar} strokeWidth={70} opacity={pulso * 0.4} /> : null}
        </g>
        <g transform="translate(310 1220) scale(1.35)"><PlatoVacio s={0.95} />{t > tDar - 0.1 ? <g opacity={prog(t, tDar - 0.1, tDar + 0.2)}>{[-40, 0, 40].map((x, i) => <rect key={i} x={x - 26} y={-30 - (i % 2) * 18} width={52} height={30} rx={6} fill="none" stroke={K.ambar} strokeWidth={5} strokeDasharray="10 8" />)}</g> : null}</g>
        <g transform="translate(770 1235) scale(1.35)"><ellipse cx={0} cy={50} rx={110} ry={16} fill="#000" opacity={0.4} /><Mancuerna s={0.95} r={Math.sin(t * 2) * 2} polvo={1} /></g>
        {/* el calendario «la edad» se aparta, pero no desaparece */}
        <g transform={`translate(${lerp(540, 185, ap)} ${lerp(960, 690, ap)}) rotate(${lerp(0, -12, ap)}) scale(${lerp(1, 0.46, ap)})`}>
          <rect x={-290} y={-340} width={580} height={720} rx={36} fill="#000" opacity={0.35} transform="translate(16 20)" />
          <rect x={-290} y={-340} width={580} height={720} rx={36} fill={K.crema} stroke={K.linea} strokeWidth={12} />
          <rect x={-290} y={-340} width={580} height={170} rx={36} fill={K.coral} stroke={K.linea} strokeWidth={12} />
          {[-160, 0, 160].map((x) => <rect key={x} x={x - 14} y={-380} width={28} height={84} rx={14} fill="#9AA8A4" stroke={K.linea} strokeWidth={7} />)}
          <Txt x={0} y={-226} s={84} c="#fff">LA EDAD</Txt>
          <Txt x={0} y={170} s={300} c={K.linea}>60</Txt>
          <Txt x={0} y={280} s={52} c={K.linea} ls={6}>AÑOS</Txt>
        </g>
      </Cam>
      <Vineta />
      <Chip x={540} y={500} texto="NO SOLO" k={prog(t, tSolo - 0.05, tSolo + 0.2) * (1 - prog(t, tDej - 0.3, tDej))} color={K.crema} s={1.2} />
      {t > tDej - 0.1 ? <g transform={`translate(540 1410) scale(${back(prog(t, tDej - 0.1, tDej + 0.15))})`}><Txt x={0} y={0} s={84} c="#fff">LO QUE DEJAS</Txt><Txt x={0} y={90} s={84} c={K.ambar}>DE DARLE</Txt></g> : null}
    </>
  );
};

// Mini reel (miniatura del vídeo): el brazo por dentro
const MiniReel: React.FC<{t: number; x: number; y: number; w: number; h: number; id: string}> = ({t, x, y, w, h, id}) => {
  const s = Math.max(w / 1200, h / 820);
  return (
    <g>
      <clipPath id={id}><rect x={x} y={y} width={w} height={h} rx={18} /></clipPath>
      <g clipPath={`url(#${id})`}>
        <rect x={x} y={y} width={w} height={h} fill="#0A2A36" />
        <g transform={`translate(${x + w / 2 - 400 * s} ${y + h / 2 - 840 * s}) scale(${s})`}><Musculo t={t} flex={0.74 + 0.22 * Math.sin(t * 6.2)} /></g>
      </g>
      <rect x={x} y={y} width={w} height={h} rx={18} fill="none" stroke={K.linea} strokeWidth={6} />
    </g>
  );
};

// Padre o madre en el sofá (estilizados)
const Persona: React.FC<{x: number; ropa: string; ella: boolean; lado: 1 | -1; incl: number; llego: number}> = ({x, ropa, ella, lado, incl, llego}) => (
  <g transform={`translate(${x} 1120)`}>
    <path d="M-92 220 Q-96 90 -60 70 Q0 44 60 70 Q96 90 92 220 Z" fill={ropa} stroke={K.linea} strokeWidth={8} strokeLinejoin="round" />
    <path d="M-20 64 L0 110 L20 64" stroke={K.linea} strokeWidth={5} fill="none" opacity={0.5} />
    <g transform={`rotate(${incl * -lado} 0 40)`}>
      <rect x={-18} y={24} width={36} height={34} rx={10} fill={K.pielSombra} stroke={K.linea} strokeWidth={6} />
      <circle cx={0} cy={-14} r={60} fill={K.piel} stroke={K.linea} strokeWidth={8} />
      {ella ? (
        <g fill="#DAD6CF" stroke={K.linea} strokeWidth={6}>
          {[-56, -34, -8, 20, 44, 58].map((h2, i) => <circle key={i} cx={h2} cy={-56 + Math.abs(h2) * 0.35} r={24} />)}
        </g>
      ) : (
        <g>
          <path d="M-60 -10 Q-64 -50 -44 -56 L-40 -20 Z M60 -10 Q64 -50 44 -56 L40 -20 Z" fill="#DAD6CF" stroke={K.linea} strokeWidth={5} />
          <path d="M-24 18 Q0 8 24 18 Q12 28 0 22 Q-12 28 -24 18 Z" fill="#DAD6CF" stroke={K.linea} strokeWidth={4} />
        </g>
      )}
      <circle cx={-22} cy={-8} r={17} fill="#fff" fillOpacity={0.35} stroke={K.linea} strokeWidth={5} />
      <circle cx={22} cy={-8} r={17} fill="#fff" fillOpacity={0.35} stroke={K.linea} strokeWidth={5} />
      <line x1={-5} x2={5} y1={-8} y2={-8} stroke={K.linea} strokeWidth={5} />
      <circle cx={-22 - lado * 5} cy={-4 + llego * 6} r={5} fill={K.linea} /><circle cx={22 - lado * 5} cy={-4 + llego * 6} r={5} fill={K.linea} />
      <path d={llego > 0.5 ? 'M-14 30 Q0 44 14 30' : 'M-10 34 L10 34'} stroke={K.linea} strokeWidth={5} fill="none" strokeLinecap="round" />
      <circle cx={-40} cy={18} r={11} fill="#E9735A" opacity={0.4} /><circle cx={40} cy={18} r={11} fill="#E9735A" opacity={0.4} />
    </g>
    <path d={`M${lado * 70} 100 Q${lado * 40} 150 ${(540 - x) * 0.75} 140`} stroke={K.linea} strokeWidth={30} fill="none" strokeLinecap="round" />
    <path d={`M${lado * 70} 100 Q${lado * 40} 150 ${(540 - x) * 0.75} 140`} stroke={ropa} strokeWidth={20} fill="none" strokeLinecap="round" />
    <circle cx={(540 - x) * 0.75} cy={140} r={16} fill={K.piel} stroke={K.linea} strokeWidth={5} />
  </g>
);

// ───────── e9 · mándaselo a tus padres ─────────
const EscEnvia: React.FC<E> = ({t, d, c, f}) => {
  const tM = c('Mándaselo'), tPad = c('padres'), tUrge = c('urge');
  const vuelo = ease(prog(t, tM + 0.05, tPad + 0.12));
  const llego = prog(t, tPad + 0.1, tPad + 0.35);
  const a: P = {x: 300, y: 715}, ctl: P = {x: 760, y: 560}, b: P = {x: 540, y: 1250};
  const pv: P = {x: (1 - vuelo) * (1 - vuelo) * a.x + 2 * (1 - vuelo) * vuelo * ctl.x + vuelo * vuelo * b.x, y: (1 - vuelo) * (1 - vuelo) * a.y + 2 * (1 - vuelo) * vuelo * ctl.y + vuelo * vuelo * b.y};
  const incl = ease(llego) * 9;
  return (
    <>
      <MuDefs />
      <Cam z={lerp(1.2, 1.12, easeOut(prog(t, 0, 0.3))) + 0.04 * prog(t, 0.3, d)} fx={540} fy={1010}>
        <Estudio t={t} />
        {/* el salón de los padres */}
        <g>
          <rect x={150} y={990} width={780} height={480} rx={40} fill="url(#muSalon)" stroke={K.linea} strokeWidth={10} />
          {Array.from({length: 9}, (_, i) => <line key={i} x1={210 + i * 85} x2={210 + i * 85} y1={1000} y2={1460} stroke="#C89A5E" strokeWidth={6} opacity={0.35} />)}
          <rect x={720} y={1030} width={130} height={96} rx={8} fill="#7FB8A8" stroke={K.linea} strokeWidth={6} />
          <path d="M730 1110 L770 1070 L800 1095 L820 1080 L842 1110 Z" fill="#3F7A5E" />
          <g transform="translate(230 1060)"><path d="M-36 0 L36 0 L22 -46 L-22 -46 Z" fill={K.ambar} stroke={K.linea} strokeWidth={6} /><line x1={0} y1={0} x2={0} y2={120} stroke={K.linea} strokeWidth={7} /><ellipse cx={0} cy={20} rx={60} ry={34} fill="#FFF3C4" opacity={0.3} /></g>
          <rect x={220} y={1170} width={640} height={170} rx={40} fill="#8A5A44" stroke={K.linea} strokeWidth={9} />
          <Persona x={420} ropa="#B5485E" ella lado={-1} incl={incl} llego={llego} />
          <Persona x={660} ropa="#3F6E9E" ella={false} lado={1} incl={incl} llego={llego} />
          <rect x={200} y={1300} width={680} height={120} rx={36} fill="#A06B50" stroke={K.linea} strokeWidth={9} />
          <rect x={186} y={1220} width={70} height={200} rx={30} fill="#8A5A44" stroke={K.linea} strokeWidth={8} />
          <rect x={824} y={1220} width={70} height={200} rx={30} fill="#8A5A44" stroke={K.linea} strokeWidth={8} />
          {/* su móvil */}
          <g transform={`translate(540 1262) scale(${1 + golpe(t, tPad + 0.12, 0.3) * 0.25})`}>
            {llego > 0 ? <circle r={90} fill="#FFF3C4" opacity={0.35 * llego} filter="url(#glow)" /> : null}
            <rect x={-40} y={-62} width={80} height={124} rx={14} fill="#10181A" stroke={K.linea} strokeWidth={6} />
            <rect x={-32} y={-52} width={64} height={104} rx={8} fill={llego > 0 ? '#244E5A' : '#2A3A3A'} />
            {llego > 0 ? <g opacity={llego}>{[-22, -6, 10, 26].map((y, i) => <line key={i} x1={-24} x2={24} y1={y} y2={y} stroke="#D42A44" strokeWidth={9} strokeLinecap="round" />)}</g> : null}
          </g>
          {llego > 0 ? [0, 1].map((i) => <g key={i} transform={`translate(${470 + i * 140} ${990 - llego * 30}) scale(${back(llego)})`}><Txt x={0} y={0} s={70} c={K.coral}>!</Txt></g>) : null}
        </g>
        {/* el móvil de Calu con el reel */}
        <g transform="translate(300 740) rotate(-8) scale(0.85)">
          <rect x={-120} y={-200} width={240} height={400} rx={36} fill="#10181A" stroke={K.linea} strokeWidth={9} />
          <rect x={-104} y={-184} width={208} height={368} rx={24} fill={K.crema} />
          {vuelo <= 0 ? <MiniReel t={t} x={-92} y={-170} w={184} h={250} id="muMiniA" /> : <rect x={-92} y={-170} width={184} height={250} rx={18} fill="none" stroke="#BFB7A2" strokeWidth={5} strokeDasharray="14 10" />}
          <g transform={`translate(0 132) scale(${1 + golpe(t, tM, 0.3) * 0.3})`}>
            <rect x={-84} y={-30} width={168} height={60} rx={30} fill={K.camiseta} stroke={K.linea} strokeWidth={5} />
            <path d="M-50 4 L-22 -12 L-30 14 Z M-22 -12 L-6 -2" fill="#fff" stroke="#fff" strokeWidth={4} strokeLinejoin="round" />
            <Txt x={22} y={11} s={28} c="#fff">Enviar</Txt>
          </g>
          <path d="M60 190 Q90 140 140 150 Q170 170 150 230 L80 260 Z" fill={K.piel} stroke={K.linea} strokeWidth={8} strokeLinejoin="round" />
        </g>
        {vuelo > 0 && vuelo < 1 ? (
          <g>
            {[1, 2, 3, 4].map((i) => { const v = Math.max(0, vuelo - i * 0.06); const p: P = {x: (1 - v) * (1 - v) * a.x + 2 * (1 - v) * v * ctl.x + v * v * b.x, y: (1 - v) * (1 - v) * a.y + 2 * (1 - v) * v * ctl.y + v * v * b.y}; return <circle key={i} cx={p.x} cy={p.y} r={14 - i * 2} fill={K.ambar} opacity={0.6 - i * 0.12} />; })}
            <g transform={`translate(${pv.x} ${pv.y}) rotate(${Math.sin(vuelo * Math.PI) * 18}) scale(${lerp(1, 0.4, vuelo)})`}>
              <MiniReel t={t} x={-92} y={-125} w={184} h={250} id="muMiniB" />
            </g>
          </g>
        ) : null}
      </Cam>
      <Vineta />
      <Chip x={720} y={870} texto="A TUS PADRES" k={prog(t, tPad - 0.1, tPad + 0.15)} color={K.ambar} s={1.1} />
      {t > tUrge - 0.15 ? <g transform={`translate(540 1530) scale(${back(prog(t, tUrge - 0.15, tUrge + 0.1))})`}><Txt x={0} y={0} s={56} c="#fff">DESDE LOS 60, SE ACELERA</Txt></g> : null}
    </>
  );
};

// ───────── e10 · regla: proteína en las tres comidas ─────────
const PlatoTop: React.FC<{r: number}> = ({r}) => (
  <g>
    <circle cx={10} cy={14} r={r} fill="#000" opacity={0.3} />
    <circle r={r} fill="#FBF8F1" stroke={K.linea} strokeWidth={8} />
    <circle r={r * 0.72} fill="#F1EADA" stroke="#D9CFB8" strokeWidth={4} />
  </g>
);
const EscRegla: React.FC<E> = ({t, d, c, f}) => {
  const tHoy = c('Hoy'), tProt = c('proteína'), tTres = c('tres'), tCom = c('comidas'), tNo = c('no'), tCena = c('cena');
  const X = [200, 540, 880], YP = 960;
  const dropA = tTres + 0.08, dropB = tCom + 0.38;
  const k1 = (x: number) => ease(x);
  const hp: P = t < dropA ? lerpP({x: 640, y: 1750}, {x: 200, y: 990}, k1(prog(t, tProt - 0.2, dropA))) : t < dropB ? lerpP({x: 200, y: 990}, {x: 540, y: 990}, k1(prog(t, dropA + 0.05, dropB))) : lerpP({x: 540, y: 990}, {x: 760, y: 1900}, k1(prog(t, dropB + 0.05, dropB + 0.5)));
  const lleva = t < dropA ? 'h' : t < dropB ? 'p' : '';
  const on = [prog(t, dropA, dropA + 0.25), prog(t, dropB, dropB + 0.25), 1];
  const fin = golpe(t, tCena, 0.5);
  return (
    <>
      <MuDefs />
      <Cam z={lerp(1.12, 1.0, easeOut(prog(t, 0, 0.3))) + 0.04 * prog(t, 0.3, d)} fx={540} fy={1030} rot={Math.sin(t * 0.7) * 1.2}>
        <rect x={-600} y={-600} width={2280} height={3120} fill="url(#muMesa)" />
        {Array.from({length: 14}, (_, i) => <line key={i} x1={-600} x2={1680} y1={-200 + i * 190} y2={-200 + i * 190 + 20} stroke="#6E4422" strokeWidth={6} opacity={0.35} />)}
        {Array.from({length: 10}, (_, i) => <path key={'v' + i} d={`M${rnd(i) * 1080} ${rnd(i, 2) * 1900} q60 ${-10 + rnd(i, 3) * 20} 140 0`} stroke="#E3B07A" strokeWidth={4} fill="none" opacity={0.4} />)}
        {['DESAYUNO', 'COMIDA', 'CENA'].map((n, i) => <Txt key={n} x={X[i]} y={790} s={42} c={i === 2 || on[i] > 0.5 ? '#fff' : '#F3D9B5'}>{n}</Txt>)}
        {X.map((x, i) => <g key={i} transform={`translate(${x} ${YP})`}><PlatoTop r={132} /></g>)}
        {/* desayuno: café y galletas */}
        <g transform={`translate(${X[0]} ${YP})`}>
          {[[-40, -30], [20, -46], [-10, 30]].map(([x, y], i) => <g key={i} transform={`translate(${x} ${y})`}><circle r={30} fill="#D9A05B" stroke={K.linea} strokeWidth={5} />{[0, 1, 2].map((j) => <circle key={j} cx={-10 + j * 10} cy={-6 + (j % 2) * 12} r={3.5} fill="#8A5A2A" />)}</g>)}
          {on[0] > 0 ? <g transform={`translate(40 30) scale(${back(on[0]) * 0.9})`}><HuevoFrito /><g transform="translate(-60 -20) scale(0.7)"><HuevoFrito r={40} /></g></g> : null}
        </g>
        {/* comida: arroz y ensalada */}
        <g transform={`translate(${X[1]} ${YP})`}>
          <path d="M-70 10 C-70 -40 -10 -60 20 -40 C40 -50 70 -20 60 20 C40 50 -50 50 -70 10 Z" fill="#FFFBEF" stroke={K.linea} strokeWidth={5} />
          {Array.from({length: 12}, (_, i) => <ellipse key={i} cx={-50 + (i % 6) * 20} cy={-20 + Math.floor(i / 6) * 26} rx={6} ry={3} fill="#E6DCC4" />)}
          {[0, 1, 2].map((i) => <path key={i} d={`M${30 + i * 18} 40 q20 -30 40 -6 q-16 22 -40 6 Z`} fill="#6CC24A" stroke={K.linea} strokeWidth={4} />)}
          {on[1] > 0 ? <g transform={`translate(-6 4) scale(${back(on[1]) * 0.95})`}><Pechuga r={-10} /></g> : null}
        </g>
        {/* cena: con su proteína desde el principio */}
        <g transform={`translate(${X[2]} ${YP})`}>
          <g transform="rotate(8)"><path d="M-78 -4 C-60 -46 40 -50 72 -16 L92 -36 L92 30 L72 12 C40 44 -60 40 -78 -4 Z" fill="#F08A5D" stroke={K.linea} strokeWidth={6} strokeLinejoin="round" />{[-40, -10, 20, 48].map((x) => <path key={x} d={`M${x} -30 q10 24 0 52`} stroke="#FFD2BC" strokeWidth={5} fill="none" />)}</g>
          {[0, 1, 2].map((i) => <circle key={i} cx={-50 + i * 40} cy={70} r={14} fill="#7CC36A" stroke={K.linea} strokeWidth={4} />)}
        </g>
        {/* fichas de proteína bajo cada plato */}
        {X.map((x, i) => { const k = on[i]; const pul = fin * 0.25; return (
          <g key={'b' + i} transform={`translate(${x} 1190) scale(${1.5 + pul})`}>
            {k > 0.5 ? <Ladrillo x={-16} y={0} s={1.3} /> : <rect x={-55} y={-22} width={78} height={44} rx={9} fill="none" stroke="#F3D9B5" strokeWidth={5} strokeDasharray="10 8" />}
            {k > 0.5 ? <g transform={`translate(44 -4) scale(${back(prog(k, 0.5, 1))})`}><circle r={26} fill={K.menta} stroke={K.linea} strokeWidth={6} /><path d="M-11 0 L-3 9 L12 -9" stroke={K.linea} strokeWidth={7} fill="none" strokeLinecap="round" strokeLinejoin="round" /></g> : null}
          </g>
        ); })}
        {/* la mano de Calu */}
        <g>
          <line x1={hp.x + 260} y1={2000} x2={hp.x} y2={hp.y} stroke={K.linea} strokeWidth={84} strokeLinecap="round" />
          <line x1={hp.x + 260} y1={2000} x2={hp.x} y2={hp.y} stroke={K.piel} strokeWidth={68} strokeLinecap="round" />
          <line x1={hp.x + 260} y1={2000} x2={hp.x + 120} y2={hp.y + 470} stroke={K.linea} strokeWidth={98} strokeLinecap="round" />
          <line x1={hp.x + 260} y1={2000} x2={hp.x + 120} y2={hp.y + 470} stroke={K.camiseta} strokeWidth={82} strokeLinecap="round" />
          {lleva === 'h' ? <g transform={`translate(${hp.x - 10} ${hp.y - 40})`}><HuevoFrito s={0.75} /></g> : null}
          {lleva === 'p' ? <g transform={`translate(${hp.x - 10} ${hp.y - 40})`}><Pechuga s={0.8} /></g> : null}
          <circle cx={hp.x} cy={hp.y} r={44} fill={K.piel} stroke={K.linea} strokeWidth={8} />
          <path d={`M${hp.x - 30} ${hp.y - 24} q-14 -26 6 -34 M${hp.x - 4} ${hp.y - 38} q-4 -24 16 -26`} stroke={K.linea} strokeWidth={6} fill="none" strokeLinecap="round" />
        </g>
      </Cam>
      <Vineta />
      {t > tHoy - 0.1 ? <g transform={`translate(540 590) rotate(-6) scale(${back(prog(t, tHoy - 0.1, tHoy + 0.15)) * (1 - 0.35 * ease(prog(t, tProt, tProt + 0.3)))})`}><rect x={-150} y={-92} width={300} height={124} rx={24} fill={K.ambar} stroke={K.linea} strokeWidth={9} /><Txt x={0} y={4} s={100} c={K.linea}>HOY</Txt></g> : null}
      <Chip x={540} y={1360} texto="EN LAS TRES" k={prog(t, tCena - 0.1, tCena + 0.15)} color={K.menta} s={1.25} />
    </>
  );
};

// ───────── e11 · lo difícil: ir sumando gramos todo el día ─────────
const Calculadora: React.FC<{r?: number}> = ({r = 0}) => (
  <g transform={`rotate(${r})`}>
    <rect x={-52} y={-150} width={104} height={150} rx={16} fill="#2F3B38" stroke={K.linea} strokeWidth={7} />
    <rect x={-40} y={-138} width={80} height={36} rx={6} fill="#B9F0C9" />
    <Txt x={30} y={-110} s={26} c={K.linea} a="end">¿?</Txt>
    {Array.from({length: 9}, (_, i) => <rect key={i} x={-38 + (i % 3) * 28} y={-92 + Math.floor(i / 3) * 28} width={20} height={20} rx={5} fill={i === 8 ? K.coral : K.crema} />)}
  </g>
);
const EscSumar: React.FC<E> = ({t, d, c, f}) => {
  const tDif = c('difícil'), tSum = c('sumando'), tGr = c('gramos'), tTodo = c('todo'), tDia = c('día');
  const NUM = ['31', '+17', '+6,3', '+12,6', '+…', '=¿?'];
  const resopla = prog(t, tDia + 0.05, tDia + 0.45);
  const giro = t > tTodo ? (t - tTodo) * 1400 : t * 30;
  return (
    <>
      <MuDefs />
      <Cam z={lerp(1.12, 1.0, easeOut(prog(t, 0, 0.3))) + 0.05 * prog(t, 0.3, d)} fx={540} fy={1000}>
        <rect x={-600} y={-600} width={2280} height={3120} fill="url(#muNoche)" />
        {Array.from({length: 12}, (_, i) => <line key={i} x1={-600 + i * 180} x2={-600 + i * 180} y1={-600} y2={1360} stroke="#fff" strokeOpacity={0.04} strokeWidth={30} />)}
        {/* lámpara */}
        <line x1={540} y1={-200} x2={540} y2={420} stroke={K.linea} strokeWidth={8} />
        <path d="M440 500 L470 420 L610 420 L640 500 Z" fill={K.ambar} stroke={K.linea} strokeWidth={8} strokeLinejoin="round" />
        <polygon points="440,500 640,500 900,1400 180,1400" fill="#FFF3C4" opacity={0.08} />
        {/* reloj que corre */}
        <g transform="translate(890 870)">
          <circle r={84} fill={K.crema} stroke={K.linea} strokeWidth={9} />
          {Array.from({length: 12}, (_, i) => <line key={i} x1={Math.sin((i * Math.PI) / 6) * 64} y1={-Math.cos((i * Math.PI) / 6) * 64} x2={Math.sin((i * Math.PI) / 6) * 74} y2={-Math.cos((i * Math.PI) / 6) * 74} stroke={K.linea} strokeWidth={5} />)}
          <line x1={0} y1={0} x2={Math.sin((giro * Math.PI) / 180) * 58} y2={-Math.cos((giro * Math.PI) / 180) * 58} stroke={K.linea} strokeWidth={8} strokeLinecap="round" />
          <line x1={0} y1={0} x2={Math.sin((giro * Math.PI) / 2160) * 38} y2={-Math.cos((giro * Math.PI) / 2160) * 38} stroke={K.coral} strokeWidth={10} strokeLinecap="round" />
          <circle r={9} fill={K.linea} />
        </g>
        <g transform="translate(540 1760)">
          <CaluCuerpo frame={f} manoD={{x: 150 + Math.sin(t * 30) * 4, y: -560}} manoI={{x: -170 + Math.sin(t * 4) * 10, y: -580}} cabeza={-6 + Math.sin(t * 3) * 3} boca={resopla > 0 && resopla < 1 ? 'o' : 'seria'} ojos={resopla > 0.2 && resopla < 0.9 ? 'cerrados' : 'abiertos'} cejas={-0.8} mira={{x: 0.3, y: -0.8}} enManoD={<Calculadora r={8} />} enManoI={<g transform="rotate(-12)"><rect x={-60} y={-170} width={120} height={160} rx={8} fill="#fff" stroke={K.linea} strokeWidth={6} />{[0, 1, 2, 3, 4].map((i) => <line key={i} x1={-44} x2={i % 2 ? 20 : 40} y1={-146 + i * 26} y2={-146 + i * 26} stroke="#9AA8A4" strokeWidth={6} />)}</g>} />
          {resopla > 0 && resopla < 1 ? [0, 1, 2].map((i) => <circle key={i} cx={60 + resopla * 160 + i * 30} cy={-760 - i * 10} r={(20 + i * 10) * resopla} fill="#fff" opacity={0.5 * (1 - resopla)} />) : null}
        </g>
        {/* mesa */}
        <rect x={-100} y={1360} width={1280} height={400} fill="url(#muMadera)" stroke={K.linea} strokeWidth={10} />
        <rect x={-100} y={1360} width={1280} height={22} fill="#E3B07A" />
        {/* etiquetas y papeles volando */}
        {Array.from({length: 5}, (_, i) => {
          const a = t * (1.2 + i * 0.2) + i * 1.3, x = 540 + Math.cos(a) * (380 + i * 16), y = 1010 + Math.sin(a) * 280;
          return t > tDif - 0.2 ? (
            <g key={i} transform={`translate(${x} ${y}) rotate(${t * 80 + i * 60}) scale(${back(prog(t, tDif - 0.2 + i * 0.08, tDif + 0.1 + i * 0.08)) * 0.9})`}>
              <rect x={-46} y={-60} width={92} height={120} rx={6} fill="#fff" stroke={K.linea} strokeWidth={5} />
              <rect x={-36} y={-50} width={72} height={14} fill={K.linea} />
              {[0, 1, 2, 3].map((j) => <line key={j} x1={-34} x2={34} y1={-20 + j * 20} y2={-20 + j * 20} stroke="#9AA8A4" strokeWidth={4} />)}
            </g>
          ) : null;
        })}
        {/* los números se enredan sobre la cabeza */}
        <path d="M200 640 C260 470 420 560 380 640 C340 720 520 720 560 600 C600 480 760 520 720 620 C690 700 860 700 880 560" pathLength={1} stroke={K.coral} strokeWidth={7} fill="none" strokeDasharray={`${prog(t, tSum - 0.1, tDia + 0.2)} 1`} opacity={0.75} strokeLinecap="round" />
        {NUM.map((n, i) => {
          const ts = lerp(tSum - 0.1, tDia + 0.1, i / (NUM.length - 1)), q = prog(t, ts, ts + 0.2);
          const x = 170 + i * 118, y = 560 + (i % 2) * 90 + Math.sin(t * 5 + i) * 10;
          return q > 0 ? <g key={i} transform={`translate(${x} ${y}) rotate(${Math.sin(t * 3 + i) * 12}) scale(${back(q) * (i === NUM.length - 1 ? 1.5 : 1)})`}><Txt x={0} y={0} s={58} c={i === NUM.length - 1 ? K.coral : '#fff'}>{n}</Txt></g> : null;
        })}
      </Cam>
      <Vineta />
      <Chip x={540} y={1470} texto="¿CUÁNTO LLEVO?" k={prog(t, tGr - 0.1, tGr + 0.15)} color={K.crema} s={1.1} />
    </>
  );
};

// ───────── e12 · Caluru te da cada comida con la proteína ya contada ─────────
const EscApp: React.FC<E> = ({t, d, c, f}) => {
  const tK = c('Caluru'), tCada = c('cada'), tCom = c('comida'), tProt = c('proteína'), tCont = c('contada');
  const tira = prog(t, 0.0, 0.5);
  const sube = easeOut(prog(t, 0.08, 0.55));
  const PY = lerp(900, 0, sube);
  const COMIDAS = [
    {m: 'DESAYUNO', n: 'Yogur griego', p: '17 g', icono: <Yogur s={0.62} />},
    {m: 'COMIDA', n: 'Pechuga a la plancha', p: '31 g', icono: <Pechuga s={0.66} />},
    {m: 'CENA', n: 'Tortilla de 2 huevos', p: '12,6 g', icono: <g><circle r={44} fill="#FFD25A" stroke={K.linea} strokeWidth={5} /><circle cx={-14} cy={-10} r={7} fill="#E6A93A" /><circle cx={14} cy={12} r={6} fill="#E6A93A" /><circle cx={10} cy={-18} r={4} fill="#7CC36A" /></g>},
  ];
  const llena = ease(prog(t, tProt, tCont + 0.1));
  const ok = golpe(t, tCont + 0.1, 0.5);
  const cp: P = {x: lerp(360, 160, ease(tira)), y: lerp(720, 1360, easeIn(tira)) - Math.sin(Math.PI * tira) * 160};
  return (
    <>
      <MuDefs />
      <Cam z={lerp(1.08, 1.0, easeOut(prog(t, 0, 0.3))) + 0.03 * prog(t, 0.5, d)} fx={540} fy={990}>
        <Estudio t={t} />
        {/* la papelera y la calculadora que se va */}
        <g transform={`translate(160 1440) scale(${1 + golpe(t, 0.5, 0.3) * 0.12} ${1 - golpe(t, 0.5, 0.3) * 0.1})`}>
          <path d="M-70 -110 L70 -110 L56 60 L-56 60 Z" fill="#7C8B86" stroke={K.linea} strokeWidth={8} strokeLinejoin="round" />
          {[-34, 0, 34].map((x) => <line key={x} x1={x} x2={x * 0.8} y1={-90} y2={44} stroke={K.linea} strokeWidth={5} opacity={0.5} />)}
          <rect x={-84} y={-128} width={168} height={22} rx={8} fill="#98A6A1" stroke={K.linea} strokeWidth={7} transform={`rotate(${-golpe(t, 0.5, 0.4) * 25} -84 -117)`} />
        </g>
        {tira < 1 ? <g transform={`translate(${cp.x} ${cp.y}) rotate(${tira * 400})`}><Calculadora /></g> : null}
        {/* el iPhone con Caluru */}
        <g transform={`translate(0 ${PY})`}>
          <Telefono x={250} y={460} w={600} h={1040}>
            <rect x={250} y={460} width={600} height={150} rx={58} fill={K.camiseta} />
            <rect x={250} y={540} width={600} height={70} fill={K.camiseta} />
            <Brote x={318} y={536} s={0.9} />
            <Txt x={366} y={556} s={50} c="#fff" a="start">Caluru</Txt>
            <Txt x={826} y={552} s={30} c={K.crema} a="end" w={700}>Hoy · tu plan</Txt>
            {COMIDAS.map((m, i) => {
              const q = easeOut(prog(t, tCada - 0.15 + i * 0.13, tCada + 0.2 + i * 0.13));
              if (q <= 0) return null;
              const pq = prog(t, tProt - 0.1 + i * 0.08, tProt + 0.12 + i * 0.08);
              return (
                <g key={i} transform={`translate(${(1 - q) * 640} ${640 + i * 180})`}>
                  <rect x={272} y={0} width={556} height={160} rx={32} fill="#fff" stroke={K.linea} strokeWidth={6} />
                  <g transform="translate(350 80)"><circle r={54} fill="#DDF3E6" stroke={K.linea} strokeWidth={5} />{m.icono}</g>
                  <Txt x={420} y={58} s={26} c="#6B7C72" a="start" w={700}>{m.m}</Txt>
                  <Txt x={420} y={102} s={i ? 30 : 34} c={K.linea} a="start">{m.n}</Txt>
                  {pq > 0 ? <g transform={`translate(${420} 132) scale(${back(pq)})`}><rect x={0} y={-22} width={186} height={40} rx={20} fill={K.ambar} stroke={K.linea} strokeWidth={4} /><Txt x={93} y={8} s={26} c={K.linea}>{`${m.p} proteína`}</Txt></g> : null}
                </g>
              );
            })}
            {t > tProt - 0.1 ? (
              <g opacity={prog(t, tProt - 0.1, tProt + 0.15)}>
                <Txt x={276} y={1230} s={34} c={K.linea} a="start">Proteína del día</Txt>
                <Txt x={826} y={1230} s={40} c={K.camisetaOsc} a="end">{`${fmt(60.6 * llena)} g`}</Txt>
                <rect x={272} y={1254} width={556} height={56} rx={28} fill="#fff" stroke={K.linea} strokeWidth={6} />
                <rect x={279} y={1261} width={542 * (60.6 / 70) * llena} height={42} rx={21} fill={K.camiseta} />
              </g>
            ) : null}
            {t > tCont - 0.05 ? (
              <g transform={`translate(550 1400) scale(${back(prog(t, tCont - 0.05, tCont + 0.2)) * (1 + ok * 0.1)})`}>
                <rect x={-200} y={-44} width={400} height={88} rx={44} fill={K.menta} stroke={K.linea} strokeWidth={7} />
                <Txt x={0} y={16} s={44} c={K.linea}>✓ ya contada</Txt>
              </g>
            ) : null}
          </Telefono>
        </g>
        {ok > 0 ? <circle cx={550} cy={1400} r={60 + (1 - ok) * 380} fill="none" stroke={K.menta} strokeWidth={12} opacity={ok} /> : null}
      </Cam>
      <Vineta />
    </>
  );
};

// ───────── e13 · CTA: se teclea «APP» y llega Caluru; vuelve el brazo del principio ─────────
const FILAS = ['QWERTYUIOP', 'ASDFGHJKLÑ', 'ZXCVBNM'];
const tecla = (l: string): P => { const r = FILAS.findIndex((f2) => f2.includes(l)), i = FILAS[r].indexOf(l); return {x: 306 + i * 52 + [0, 26, 78][r], y: 1190 + r * 92}; };
const EscCTA: React.FC<E> = ({t, d, c, f}) => {
  const tIph = c('iPhone'), tCom = c('comenta'), tApp = c('APP'), tEnv = c('envío');
  const toques = [tApp - 0.02, tApp + 0.1, tApp + 0.22];
  const letras = toques.filter((x) => t >= x).length;
  const objetivo = letras < 3 ? tecla('APP'[letras]) : {x: 760, y: 1010};
  const prev = letras === 0 ? {x: 820, y: 1520} : tecla('APP'[Math.min(2, letras - 1)]);
  const tUlt = letras === 0 ? tApp - 0.4 : toques[letras - 1];
  const mov = ease(prog(t, tUlt, tUlt + 0.1));
  const dedo = t < tEnv + 0.2 ? lerpP(prev, objetivo, letras === 0 ? ease(prog(t, tCom, tApp - 0.05)) : mov) : lerpP({x: 760, y: 1010}, {x: 900, y: 1700}, ease(prog(t, tEnv + 0.45, tEnv + 0.9)));
  const pulsa = Math.max(...toques.map((x) => golpe(t, x, 0.15)), golpe(t, tEnv + 0.35, 0.2));
  const enviado = prog(t, tEnv + 0.4, tEnv + 0.65);
  const banner = easeOut(prog(t, tEnv, tEnv + 0.3));
  const bucle = ease(prog(t, d - 0.5, d - 0.15));
  return (
    <>
      <MuDefs />
      <Cam z={lerp(1.08, 1.0, easeOut(prog(t, 0, 0.3))) * lerp(1, 2.0, easeIn(prog(t, d - 0.55, d - 0.15)))} fx={lerp(540, 550, bucle)} fy={lerp(990, 690, easeIn(prog(t, d - 0.55, d - 0.15)))}>
        <Estudio t={t} />
        <Telefono x={250} y={450} w={580} h={1060} fondo="#FFFFFF">
          <MiniReel t={t} x={272} y={480} w={536} h={360} id="muMiniC" />
          <g transform="translate(770 760)"><path d="M0 18 C-30 -6 -20 -30 0 -16 C20 -30 30 -6 0 18 Z" fill={K.coral} stroke={K.linea} strokeWidth={4} /></g>
          {/* comentarios */}
          <circle cx={300} cy={890} r={22} fill="#A9BFA4" /><rect x={336} y={876} width={300} height={14} rx={7} fill="#D5D9D4" /><rect x={336} y={898} width={200} height={12} rx={6} fill="#E3E6E2" />
          {enviado > 0 ? <g transform={`translate(0 ${lerp(90, 0, easeOut(enviado))})`} opacity={enviado}><circle cx={300} cy={950} r={22} fill={K.ambar} /><Txt x={336} y={970} s={52} c={K.linea} a="start">APP</Txt></g> : null}
          {/* caja de comentario */}
          <g transform={`scale(1) translate(0 0)`} opacity={prog(t, tCom - 0.15, tCom + 0.1)}>
            <rect x={272} y={1010} width={536} height={84} rx={42} fill="#F1F2EF" stroke={K.linea} strokeWidth={5} />
            {enviado < 1 ? (letras === 0 ? <Txt x={306} y={1064} s={30} c="#9AA39C" a="start" w={600}>Añade un comentario…</Txt> : <Txt x={306} y={1080} s={74} c={K.camisetaOsc} a="start" ls={4}>{'APP'.slice(0, letras)}</Txt>) : null}
            {letras > 0 && enviado < 1 && Math.floor(t * 4) % 2 === 0 ? <rect x={312 + letras * 56} y={1024} width={6} height={50} rx={3} fill={K.linea} /> : null}
            <circle cx={760} cy={1052} r={32} fill={letras === 3 ? K.camiseta : '#C9CEC8'} /><path d="M748 1052 L774 1052 M764 1040 L776 1052 L764 1064" stroke="#fff" strokeWidth={6} fill="none" strokeLinecap="round" strokeLinejoin="round" />
          </g>
          {/* teclado */}
          <rect x={250} y={1120} width={580} height={340} fill="#D9DDD8" opacity={prog(t, tCom - 0.15, tCom + 0.1)} />
          {FILAS.map((fila, r) => fila.split('').map((l, i) => {
            const p = tecla(l), on = 'APP'.slice(0, 3).includes(l) && toques.some((x, j) => 'APP'[j] === l && golpe(t, x, 0.2) > 0);
            return <g key={l} opacity={prog(t, tCom - 0.15, tCom + 0.1)}><rect x={p.x - 24} y={p.y - 36} width={48} height={70} rx={10} fill={on ? K.ambar : '#fff'} stroke="#AEB5AF" strokeWidth={3} /><Txt x={p.x} y={p.y + 12} s={30} c={K.linea} w={600}>{l}</Txt></g>;
          }))}
        </Telefono>
        {/* el dedo de Calu */}
        <g transform={`translate(${dedo.x} ${dedo.y + 20 - pulsa * 14})`}>
          <path d="M-22 0 Q-24 -40 0 -44 Q24 -40 22 0 L40 300 L-60 300 Z" fill={K.piel} stroke={K.linea} strokeWidth={8} strokeLinejoin="round" />
          <path d="M-12 -30 Q0 -38 12 -30" stroke="#fff" strokeWidth={5} fill="none" opacity={0.6} />
          <path d="M-60 300 Q-70 200 -30 170 L60 160 Q110 170 110 240 L110 300 Z" fill={K.piel} stroke={K.linea} strokeWidth={8} strokeLinejoin="round" />
          <path d="M60 165 Q86 150 104 176 M26 168 Q50 150 66 172" stroke={K.linea} strokeWidth={6} fill="none" strokeLinecap="round" />
        </g>
        {/* llega Caluru */}
        {banner > 0 ? (
          <g transform={`translate(540 ${lerp(300, 560, banner)}) scale(${0.9 + 0.1 * back(banner)})`}>
            <rect x={-300} y={-76} width={600} height={152} rx={40} fill={K.camiseta} stroke={K.linea} strokeWidth={9} />
            <rect x={-272} y={-52} width={104} height={104} rx={26} fill={K.crema} stroke={K.linea} strokeWidth={6} />
            <Brote x={-220} y={4} s={0.95} c={K.camisetaOsc} />
            <Txt x={-140} y={-4} s={54} c="#fff" a="start">Caluru</Txt>
            <Txt x={-140} y={44} s={30} c={K.crema} a="start" w={600}>te lo envío por DM ✓</Txt>
          </g>
        ) : null}
        {banner > 0 ? Array.from({length: 18}, (_, i) => { const q = ((t - tEnv) * 0.8 + rnd(i)) % 1; return <rect key={i} x={rnd(i, 2) * 1080} y={460 + q * 1000} width={20} height={11} rx={4} fill={[K.ambar, K.menta, K.coral, '#fff'][i % 4]} transform={`rotate(${t * 300 + i * 40} ${rnd(i, 2) * 1080 + 10} ${466 + q * 1000})`} opacity={(1 - q) * (1 - bucle)} />; }) : null}
      </Cam>
      <Vineta />
      {/* bucle: vuelve el brazo por dentro del fotograma 0 */}
      {bucle > 0 ? (
        <g opacity={bucle}>
          <Cam z={1.6} fx={420} fy={950}>
            <Rayos t={t} />
            <Musculo t={0.0 + (t - (d - 0.5))} flex={0.74 + 0.22 * Math.sin((t - d) * 6.2)} />
          </Cam>
          <Vineta />
        </g>
      ) : null}
    </>
  );
};

export const tramos: Tramo[] = [
  {de: 0, a: 0, C: EscEdad}, {de: 1, a: 1, C: EscPuertas}, {de: 2, a: 2, C: EscCorte}, {de: 3, a: 3, C: EscAfinan},
  {de: 4, a: 4, C: EscMover}, {de: 5, a: 5, C: EscLadrillos}, {de: 6, a: 7, C: EscDeposito}, {de: 8, a: 8, C: EscGiro},
  {de: 9, a: 9, C: EscEnvia}, {de: 10, a: 10, C: EscRegla}, {de: 11, a: 11, C: EscSumar}, {de: 12, a: 12, C: EscApp},
  {de: 13, a: 13, C: EscCTA},
];
