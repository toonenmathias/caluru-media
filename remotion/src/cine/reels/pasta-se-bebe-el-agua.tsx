// «La pasta se bebe el agua» — estilo limpio (09-dic): un protagonista por plano, degradados suaves, sin contorno negro,
// sin caras, casi sin texto, movimiento lento. Código de color fijo: almidón = perlitas color trigo; agua = gotas celestes.
// Dos fondos: (A) crema-trigo con mesa lisa (olla en corte, manojo seco, báscula, nido de pasta cocida) y (B) el interior
// de un fideo en corte sobre ámbar profundo.
import React from 'react';
import {Cam, Fuente, Txt, back, clamp, ease, easeIn, easeOut, golpe, lerp, prog, rnd} from '../base';
import type {E, Tramo} from '../base';
import {Brote, Movil} from '../kit';

// ── Utilidades ──────────────────────────────────────────────────────────────────────────
const campana = (x: number) => Math.sin(Math.PI * clamp(x));
const TINTA = '#4A2E14';
const ACENTO = '#E2483D';
const SECA = ['#E2AE4C', '#F1C66A', '#D69E3C', '#EDBB58'];
const bez = (a: number, b: number, c: number, u: number) => (1 - u) * (1 - u) * a + 2 * (1 - u) * u * b + u * u * c;

// ── Degradados propios (prefijo ps) ─────────────────────────────────────────────────────
const PDefs: React.FC = () => (
  <defs>
    <linearGradient id="psFondo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#F9DDAE" /><stop offset="0.45" stopColor="#FCEBCF" /><stop offset="1" stopColor="#FFF6E9" /></linearGradient>
    <radialGradient id="psLuz" cx="50%" cy="50%" r="50%"><stop offset="0" stopColor="#FFFFFF" stopOpacity="0.75" /><stop offset="1" stopColor="#FFFFFF" stopOpacity="0" /></radialGradient>
    <linearGradient id="psMesa" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFF7EC" /><stop offset="0.3" stopColor="#F5E3CB" /><stop offset="1" stopColor="#ECD3B4" /></linearGradient>
    <radialGradient id="psSombra" cx="50%" cy="50%" r="50%"><stop offset="0" stopColor="#6B4220" stopOpacity="0.36" /><stop offset="1" stopColor="#6B4220" stopOpacity="0" /></radialGradient>
    <linearGradient id="psAcero" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#8D979D" /><stop offset="0.22" stopColor="#E9EEF1" /><stop offset="0.6" stopColor="#B9C2C7" /><stop offset="1" stopColor="#737D83" /></linearGradient>
    <linearGradient id="psDentro" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#5D676D" /><stop offset="0.5" stopColor="#8C979D" /><stop offset="1" stopColor="#545D63" /></linearGradient>
    <linearGradient id="psBorde" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#A6AFB4" /><stop offset="0.3" stopColor="#FFFFFF" /><stop offset="1" stopColor="#8E989E" /></linearGradient>
    <linearGradient id="psAgua" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#C8ECFA" /><stop offset="1" stopColor="#6BB6DA" /></linearGradient>
    <radialGradient id="psAmbar" cx="50%" cy="50%" r="75%"><stop offset="0" stopColor="#B86A18" /><stop offset="0.55" stopColor="#6E360A" /><stop offset="1" stopColor="#2E1404" /></radialGradient>
    <radialGradient id="psHalo" cx="50%" cy="50%" r="50%"><stop offset="0" stopColor="#FFD98A" stopOpacity="0.6" /><stop offset="1" stopColor="#FFD98A" stopOpacity="0" /></radialGradient>
    <radialGradient id="psCalor" cx="50%" cy="50%" r="50%"><stop offset="0" stopColor="#FF7A2E" stopOpacity="0.75" /><stop offset="1" stopColor="#FF7A2E" stopOpacity="0" /></radialGradient>
    <radialGradient id="psDisco" cx="42%" cy="38%" r="70%"><stop offset="0" stopColor="#F4CD7A" /><stop offset="0.7" stopColor="#D9A042" /><stop offset="1" stopColor="#BD8429" /></radialGradient>
    <radialGradient id="psGran" cx="38%" cy="32%" r="75%"><stop offset="0" stopColor="#FFF8E2" /><stop offset="0.6" stopColor="#F6DFA4" /><stop offset="1" stopColor="#E2BE70" /></radialGradient>
    <radialGradient id="psGranH" cx="38%" cy="32%" r="75%"><stop offset="0" stopColor="#FFFFFF" stopOpacity="0.95" /><stop offset="0.55" stopColor="#CDEBF8" stopOpacity="0.85" /><stop offset="1" stopColor="#8CC9E6" stopOpacity="0.85" /></radialGradient>
    <radialGradient id="psGota" cx="35%" cy="30%" r="75%"><stop offset="0" stopColor="#F2FBFF" /><stop offset="1" stopColor="#5DB2DD" /></radialGradient>
    <linearGradient id="psCocida" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#F7D27E" /><stop offset="1" stopColor="#D9A543" /></linearGradient>
    <linearGradient id="psBascula" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFFFFF" /><stop offset="1" stopColor="#E3DCD1" /></linearGradient>
    <linearGradient id="psPantalla" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2E4E43" /><stop offset="1" stopColor="#1C342C" /></linearGradient>
    <radialGradient id="psPlato" cx="45%" cy="40%" r="60%"><stop offset="0" stopColor="#FFFFFF" /><stop offset="1" stopColor="#E7DFD3" /></radialGradient>
    <linearGradient id="psVerde" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3AA877" /><stop offset="1" stopColor="#24835A" /></linearGradient>
    <linearGradient id="psVaso" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#FFFFFF" stopOpacity="0.55" /><stop offset="0.3" stopColor="#FFFFFF" stopOpacity="0.15" /><stop offset="1" stopColor="#FFFFFF" stopOpacity="0.4" /></linearGradient>
  </defs>
);

// ── Fondos ──────────────────────────────────────────────────────────────────────────────
const Fondo: React.FC<{t: number}> = ({t}) => (
  <g>
    <rect x={-100} y={-100} width={1280} height={2120} fill="url(#psFondo)" />
    {[0, 1, 2].map((i) => (
      <circle key={i} cx={180 + i * 360 + Math.sin(t * 0.3 + i * 2) * 50} cy={620 + (i % 2) * 280 + Math.cos(t * 0.25 + i) * 40} r={300} fill="url(#psLuz)" opacity={0.55} />
    ))}
  </g>
);
const Mesa: React.FC<{y: number}> = ({y}) => (
  <g>
    <rect x={-2400} y={y} width={6000} height={2600} fill="url(#psMesa)" />
    <rect x={-2400} y={y} width={6000} height={5} fill="#FFFFFF" opacity={0.8} />
  </g>
);
const FondoFideo: React.FC<{t: number}> = ({t}) => (
  <g>
    <rect x={-100} y={-100} width={1280} height={2120} fill="url(#psAmbar)" />
    <circle cx={540} cy={980} r={720 + Math.sin(t * 1.3) * 20} fill="url(#psHalo)" />
    {Array.from({length: 14}, (_, i) => {
      const y = ((rnd(i, 2) * 1600 - t * (14 + rnd(i, 5) * 20)) % 1600 + 1600) % 1600 + 420;
      return <circle key={i} cx={rnd(i) * 1080 + Math.sin(t + i) * 14} cy={y} r={4 + rnd(i, 7) * 8} fill="#FFE7B5" opacity={0.1 + rnd(i, 9) * 0.1} />;
    })}
  </g>
);

// Vapor corto
const Humo: React.FC<{t: number; x: number; y: number; ancho: number; n?: number; alto?: number; o?: number}> = ({t, x, y, ancho, n = 4, alto = 140, o = 0.7}) => (
  <g>
    {Array.from({length: n}, (_, i) => {
      const q = (t * 0.34 + i / n) % 1;
      const xx = x - ancho / 2 + ((i + 0.5) * ancho) / n + Math.sin(t * 1.3 + i * 2) * 12, yy = y - q * alto;
      return <path key={i} d={`M${xx} ${yy} q-20 -24 0 -48 q20 -24 0 -48`} stroke="#FFFFFF" strokeWidth={16} fill="none" strokeLinecap="round" opacity={o * Math.sin(q * Math.PI)} />;
    })}
  </g>
);

// Ola: superficie del agua entre x0 y x1 a la altura y
const ola = (x0: number, x1: number, y: number, t: number, amp = 7) => {
  let d = `M${x0} ${y}`;
  for (let x = x0; x < x1; x += 52) d += ` Q${x + 26} ${y + Math.sin(t * 3 + x * 0.05) * amp} ${x + 52} ${y}`;
  return d;
};

// ── La olla en corte ────────────────────────────────────────────────────────────────────
// Origen: centro, borde en y = -290, fondo en y = 198, agua en y = -110. `dentro` se recorta al hueco; `encima` no.
const HUECO = 'M-250 -290 L250 -290 L250 170 Q250 198 222 198 L-222 198 Q-250 198 -250 170 Z';
const AGUA_Y = -110;
const Olla: React.FC<{t: number; x: number; y: number; s?: number; agua?: number; id: string; dentro?: React.ReactNode; encima?: React.ReactNode; hierve?: number}> = ({t, x, y, s = 1, agua = 1, id, dentro, encima, hierve = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={14} cy={230} rx={350} ry={42} fill="url(#psSombra)" />
    <rect x={-344} y={-252} width={80} height={36} rx={18} fill="#7E878D" />
    <rect x={264} y={-252} width={80} height={36} rx={18} fill="#7E878D" />
    <rect x={-336} y={-248} width={60} height={10} rx={5} fill="#FFFFFF" opacity={0.35} />
    <path d="M-280 -290 L280 -290 L280 180 Q280 226 234 226 L-234 226 Q-280 226 -280 180 Z" fill="url(#psAcero)" />
    <path d={HUECO} fill="url(#psDentro)" />
    <clipPath id={`psClO${id}`}><path d={HUECO} /></clipPath>
    <clipPath id={`psClA${id}`}><path d={ola(-262, 262, AGUA_Y, t) + ' L262 260 L-262 260 Z'} /></clipPath>
    <g clipPath={`url(#psClO${id})`}>
      {agua > 0 ? <path d={ola(-262, 262, AGUA_Y, t) + ' L262 260 L-262 260 Z'} fill="url(#psAgua)" opacity={agua} /> : null}
      {dentro}
    </g>
    {encima}
    {agua > 0 ? (
      <g clipPath={`url(#psClO${id})`}>
        <g clipPath={`url(#psClA${id})`}><rect x={-260} y={AGUA_Y - 20} width={520} height={330} fill="#A9DBF0" opacity={0.3 * agua} /></g>
        {hierve > 0 ? Array.from({length: 11}, (_, i) => {
          const q = (t * (0.55 + rnd(i, 4) * 0.5) + rnd(i, 2)) % 1;
          return <circle key={i} cx={-220 + rnd(i, 3) * 440 + Math.sin(t * 4 + i) * 8} cy={lerp(185, AGUA_Y + 8, q)} r={5 + rnd(i, 6) * 10} fill="none" stroke="#FFFFFF" strokeWidth={4} opacity={0.7 * (1 - q) * hierve * agua} />;
        }) : null}
        <path d={ola(-262, 262, AGUA_Y, t)} stroke="#FFFFFF" strokeWidth={5} fill="none" opacity={0.6 * agua} />
      </g>
    ) : null}
    <rect x={-294} y={-304} width={588} height={26} rx={13} fill="url(#psBorde)" />
    <rect x={-268} y={-262} width={9} height={410} rx={4.5} fill="#FFFFFF" opacity={0.45} />
    <rect x={262} y={-262} width={6} height={410} rx={3} fill="#4B5459" opacity={0.25} />
  </g>
);

// Maraña de pasta cocida dentro de la olla, desde yTop hasta el fondo
const Marana: React.FC<{t: number; yTop: number; grosor?: number; o?: number}> = ({t, yTop, grosor = 1, o = 1}) => (
  <g opacity={o}>
    <rect x={-260} y={yTop + 12} width={520} height={600} fill="#E7BA5A" />
    {Array.from({length: 13}, (_, i) => {
      const y = lerp(yTop + 6, 192, i / 12), fr = 0.018 + rnd(i, 61) * 0.012, ph = rnd(i, 62) * 6 + t * 0.6;
      let d = `M-270 ${y}`;
      for (let x = -270; x <= 270; x += 30) d += ` L${x} ${(y + Math.sin(x * fr + ph) * (16 + rnd(i, 63) * 12)).toFixed(1)}`;
      return (
        <g key={i}>
          <path d={d} stroke="#C98F33" strokeWidth={17 * grosor} fill="none" strokeLinecap="round" strokeLinejoin="round" transform="translate(0 3)" />
          <path d={d} stroke={i % 2 ? '#F7D486' : '#F2C76E'} strokeWidth={13 * grosor} fill="none" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      );
    })}
  </g>
);

// ── El manojo seco (de lado o desde arriba; horizontal, centrado) ───────────────────────
const Manojo: React.FC<{x: number; y: number; s?: number; r?: number; n?: number; largo?: number; abre?: number; o?: number; sombra?: boolean; sx?: number}> = ({x, y, s = 1, r = 0, n = 14, largo = 520, abre = 0.25, o = 1, sombra = false, sx = 1}) => {
  const h = largo / 2;
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s * sx} ${s})`} opacity={o}>
      {sombra ? <ellipse cx={10} cy={n * 4 + 22} rx={h + 20} ry={20} fill="url(#psSombra)" /> : null}
      {Array.from({length: n}, (_, j) => {
        const yy = (j - (n - 1) / 2) * 6.5, ye = yy * (1 + abre);
        return <path key={j} d={`M${-h} ${ye.toFixed(1)} Q0 ${(yy * 0.85).toFixed(1)} ${h} ${ye.toFixed(1)}`} stroke={SECA[j % 4]} strokeWidth={8} fill="none" strokeLinecap="round" />;
      })}
      <path d={`M${-h + 20} ${-(n - 1) * 3.25 * (1 + abre) + 1} Q0 ${-(n - 1) * 3.25 * 0.85 + 1} ${h - 20} ${-(n - 1) * 3.25 * (1 + abre) + 1}`} stroke="#FFF1C8" strokeWidth={3} fill="none" opacity={0.85} strokeLinecap="round" />
    </g>
  );
};

// ── Nido de pasta cocida (origen: centro de la base) ────────────────────────────────────
const DOMO = 'M-230 0 C-232 -140 -128 -226 0 -228 C128 -226 232 -140 230 0 Z';
const Nido: React.FC<{t: number; x: number; y: number; s?: number; sy?: number; agua?: number; o?: number; id: string; sombra?: boolean}> = ({t, x, y, s = 1, sy = 1, agua = 0, o = 1, id, sombra = true}) => (
  <g transform={`translate(${x} ${y}) scale(${s} ${s * sy})`} opacity={o}>
    {sombra ? <ellipse cx={12} cy={6} rx={250} ry={30} fill="url(#psSombra)" /> : null}
    <path d={DOMO} fill="url(#psCocida)" />
    <clipPath id={`psClN${id}`}><path d={DOMO} /></clipPath>
    <g clipPath={`url(#psClN${id})`} opacity={1 - agua * 0.8}>
      {Array.from({length: 17}, (_, i) => {
        const y = -14 - i * 13, fr = 0.02 + rnd(i, 71) * 0.016, ph = rnd(i, 72) * 6 + t * 0.4;
        let d = `M-240 ${y}`;
        for (let xx = -240; xx <= 240; xx += 24) d += ` L${xx} ${(y + Math.sin(xx * fr + ph) * (12 + rnd(i, 73) * 10)).toFixed(1)}`;
        return (
          <g key={i}>
            <path d={d} stroke="#C58A2F" strokeWidth={16} fill="none" strokeLinecap="round" strokeLinejoin="round" transform="translate(0 3)" />
            <path d={d} stroke={i % 2 ? '#F9DA8F' : '#F3C96F'} strokeWidth={12} fill="none" strokeLinecap="round" strokeLinejoin="round" />
          </g>
        );
      })}
    </g>
    {agua > 0 ? <path d={DOMO} fill="#A8DCF2" opacity={0.85 * agua} /> : null}
    {agua > 0 ? <path d={DOMO} fill="none" stroke="#F2C76E" strokeWidth={10} opacity={0.9 * agua} /> : null}
    {agua > 0 ? (
      <g clipPath={`url(#psClN${id})`}>
        {Array.from({length: 9}, (_, i) => <circle key={i} cx={-160 + rnd(i, 81) * 320} cy={-30 - rnd(i, 82) * 160 + Math.sin(t * 2 + i) * 6} r={10 + rnd(i, 83) * 8} fill="url(#psGota)" opacity={agua} />)}
      </g>
    ) : null}
    <ellipse cx={-92} cy={-150} rx={70} ry={26} transform="rotate(-28 -92 -150)" fill="#FFFFFF" opacity={0.3} />
    <ellipse cx={-112} cy={-160} rx={20} ry={8} transform="rotate(-28 -112 -160)" fill="#FFFFFF" opacity={0.6} />
  </g>
);

// ── La báscula (origen: centro de la base) ──────────────────────────────────────────────
const Bascula: React.FC<{x: number; y: number; s?: number; valor: string; pulso?: number}> = ({x, y, s = 1, valor, pulso = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={14} cy={8} rx={380} ry={34} fill="url(#psSombra)" />
    <rect x={-360} y={-232} width={720} height={232} rx={70} fill="url(#psBascula)" />
    <rect x={-330} y={-214} width={660} height={14} rx={7} fill="#FFFFFF" opacity={0.9} />
    <rect x={-330} y={-266} width={660} height={40} rx={20} fill="#C9D1D5" />
    <rect x={-310} y={-262} width={620} height={10} rx={5} fill="#FFFFFF" opacity={0.75} />
    <rect x={-230} y={-180} width={460} height={140} rx={30} fill="url(#psPantalla)" />
    <g transform={`translate(0 -66) scale(${1 + pulso * 0.12})`}><Txt x={0} y={0} s={112} c="#A8F5CF">{valor}</Txt></g>
  </g>
);

// ── Interior del fideo: disco en corte con granitos de almidón ──────────────────────────
const GR: {x: number; y: number; r: number; o: number}[] = [];
for (let fila = -8; fila <= 8; fila++) {
  for (let col = -8; col <= 8; col++) {
    const x = col * 54 + (fila % 2 ? 27 : 0), y = fila * 47;
    if (Math.hypot(x, y) < 352) GR.push({x: x + (rnd(GR.length, 91) - 0.5) * 6, y: y + (rnd(GR.length, 92) - 0.5) * 6, r: rnd(GR.length, 93) * 180, o: 0.92 + rnd(GR.length, 94) * 0.08});
  }
}
const CENTRO = GR.reduce((m, g, i) => (Math.hypot(g.x, g.y) < Math.hypot(GR[m].x, GR[m].y) ? i : m), 0);
// esc: separación (1 = apretados) · tam: tamaño de cada granito · hincha: 0 seco → 1 hinchado de agua
const Disco: React.FC<{t: number; x: number; y: number; R: number; esc?: number; tam?: number; hincha?: number; foco?: number; o?: number}> = ({t, x, y, R, esc = 1, tam = 1, hincha = 0, foco = 0, o = 1}) => (
  <g transform={`translate(${x} ${y})`}>
    <circle cx={10} cy={18} r={R + 6} fill="#2E1404" opacity={0.35} />
    <circle r={R} fill="#C88B30" />
    <circle r={R - 16} fill="url(#psDisco)" />
    <g opacity={o} transform={`rotate(${t * 2})`}>
      {GR.map((g, i) => {
        const gx = g.x * esc + Math.sin(t * 1.4 + i) * 1.5, gy = g.y * esc + Math.cos(t * 1.2 + i * 2) * 1.5;
        const rx = lerp(25, 34, hincha) * tam, ry = lerp(21, 32, hincha) * tam;
        const fl = i === CENTRO ? foco : 0;
        return (
          <g key={i} transform={`translate(${gx.toFixed(1)} ${gy.toFixed(1)}) rotate(${g.r.toFixed(0)}) scale(${1 + fl * 0.25})`}>
            <ellipse cx={2} cy={3} rx={rx} ry={ry} fill="#A8701F" opacity={0.45} />
            <ellipse rx={rx} ry={ry} fill="url(#psGran)" opacity={g.o} />
            {hincha > 0 ? <ellipse rx={rx} ry={ry} fill="url(#psGranH)" opacity={hincha * 0.75} /> : null}
            <ellipse cx={-rx * 0.35} cy={-ry * 0.4} rx={rx * 0.32} ry={ry * 0.2} fill="#FFFFFF" opacity={0.7} />
            {fl > 0 ? <ellipse rx={rx + 10} ry={ry + 10} fill="none" stroke="#FFFFFF" strokeWidth={5} opacity={fl} /> : null}
          </g>
        );
      })}
    </g>
    <circle r={R - 8} fill="none" stroke="#FFE3A4" strokeWidth={4} opacity={0.4} />
  </g>
);

// ── e0 · gancho: el manojo cae en abanico dentro de la olla en corte, se ablanda y engorda ─
const PlanoGancho: React.FC<{t: number; tMas?: number; tDoble?: number}> = ({t, tMas = 2.07, tDoble = 2.5}) => {
  const dy = lerp(-300, 0, prog(t, -0.25, 0.75));
  const s = ease(prog(t, 0.5, 2.1));
  const k = ease(prog(t, 1.6, 2.5));
  const g = ease(prog(t, tMas - 0.4, tDoble + 0.5));
  const yTop = lerp(120, -40, g);
  const z = lerp(1.0, 1.06, prog(t, 0, 3)) * lerp(1, 1.55, easeIn(prog(t, tDoble + 0.15, 3.25)));
  const N = 16;
  const strands = Array.from({length: N}, (_, i) => {
    const u = (i - (N - 1) / 2) / ((N - 1) / 2);
    const a0 = u * 7 + 3, a1 = (u >= 0 ? 1 : -1) * (26 + Math.abs(u) * 30);
    const a = lerp(a0, a1, s) * (Math.PI / 180), al = a * 0.35;
    const bx = u * 36 + s * u * 60, by = 186 + dy;
    const p1x = bx + Math.sin(al) * 170 + s * u * 50, p1y = by - Math.cos(al) * 170;
    const p2x = bx + Math.sin(a * 0.8) * 340, p2y = by - Math.cos(a * 0.8) * 340;
    const p3x = p2x + Math.sin(a) * 230, p3y = p2y - Math.cos(a) * 230;
    const grueso = lerp(9, 12, s);
    return {d: `M${bx.toFixed(1)} ${by.toFixed(1)} C${p1x.toFixed(1)} ${p1y.toFixed(1)} ${p2x.toFixed(1)} ${p2y.toFixed(1)} ${p3x.toFixed(1)} ${p3y.toFixed(1)}`, c: SECA[i % 4], w: grueso};
  });
  return (
    <>
      <PDefs />
      <Fondo t={t} />
      <Cam z={z} fx={540} fy={lerp(960, 1230, prog(t, tDoble + 0.15, 3.25))}>
        <Mesa y={1490} />
        <Olla t={t} x={540} y={1200} s={1.3} id="g" hierve={1}
          dentro={k > 0 ? <Marana t={t} yTop={yTop} grosor={lerp(0.8, 1.15, g)} o={k} /> : null}
          encima={k < 1 ? (
            <g opacity={1 - k}>
              {strands.map((st, i) => <path key={i} d={st.d} stroke={st.c} strokeWidth={st.w} fill="none" strokeLinecap="round" />)}
              <path d={strands[3].d} stroke="#FFF1C8" strokeWidth={3} fill="none" opacity={0.7} />
            </g>
          ) : null} />
        <Humo t={t} x={540} y={800} ancho={460} o={0.55} />
      </Cam>
    </>
  );
};
const EscGancho: React.FC<E> = ({t, c}) => {
  return <PlanoGancho t={t} tMas={c('más')} tDoble={c('doble')} />;
};

// ── e1 · golpe: un fideo seco viene hacia la cámara y su punta cortada llena la pantalla ─
const EscDentro: React.FC<E> = ({t, d, c}) => {
  const tD = c('dentro'), tF = c('fideo');
  const k = ease(prog(t, 0, d + 0.05));
  const R = lerp(70, 388, k);
  const C = {x: 540, y: 980};
  const dir = {x: 0.97, y: -0.243}, per = {x: 0.243, y: 0.97};
  const L = 2200, r = R * 0.55;
  const F = {x: C.x + dir.x * L, y: C.y + dir.y * L};
  const cuerpo = `M${C.x + per.x * R} ${C.y + per.y * R} L${F.x + per.x * r} ${F.y + per.y * r} L${F.x - per.x * r} ${F.y - per.y * r} L${C.x - per.x * R} ${C.y - per.y * R} Z`;
  const brillo = `M${C.x - per.x * R * 0.55} ${C.y - per.y * R * 0.55} L${F.x - per.x * r * 0.55} ${F.y - per.y * r * 0.55} L${F.x - per.x * r * 0.3} ${F.y - per.y * r * 0.3} L${C.x - per.x * R * 0.3} ${C.y - per.y * R * 0.3} Z`;
  const b = ease(prog(t, tD - 0.1, tD + 0.5));
  const gr = ease(prog(t, tD, tF + 0.3));
  return (
    <>
      <PDefs />
      <Fondo t={t + 3} />
      <g opacity={b}><FondoFideo t={t} /></g>
      <path d={cuerpo} fill="#DCA443" />
      <path d={brillo} fill="#F6D58C" opacity={0.7} />
      <circle cx={C.x} cy={C.y} r={R} fill="#C88B30" />
      <circle cx={C.x} cy={C.y} r={R * 0.96} fill="url(#psDisco)" />
      <g transform={`translate(${C.x} ${C.y}) scale(${R / 388}) translate(${-C.x} ${-C.y})`} opacity={gr}>
        <Disco t={t} x={C.x} y={C.y} R={388} o={1} />
      </g>
    </>
  );
};

// ── e2 · paso: los granitos de almidón, secos y apretados ───────────────────────────────
const EscGranos: React.FC<E> = ({t, d, c}) => {
  const tG = c('granitos'), tAp = c('apretados');
  const z = lerp(1, 1.28, ease(prog(t, 0, d)));
  const foco = campana(prog(t, tG - 0.1, tG + 1.3));
  const comp = ease(prog(t, tAp - 0.15, tAp + 0.45));
  const late = golpe(t, tAp + 0.3, 0.5);
  return (
    <>
      <PDefs />
      <FondoFideo t={t + 1.4} />
      <Cam z={z} fx={540} fy={980}>
        <Disco t={t + 1.4} x={540} y={980} R={388 - comp * 14 + late * 6} esc={1 - comp * 0.07} tam={1 + comp * 0.02} foco={foco} />
      </Cam>
    </>
  );
};

// ── e3 · paso: con el calor entran las gotas, los granitos se hinchan y se beben el agua ─
const GOTAS = Array.from({length: 34}, (_, i) => ({a: Math.PI * (-0.12 + rnd(i, 101) * 1.24), j: (i * 37) % GR.length, ts: rnd(i, 102)}));
const EscCalor: React.FC<E> = ({t, d, c}) => {
  const tC = c('calor'), tH = c('hinchan'), tA = c('agua');
  const z = lerp(1.28, 0.98, ease(prog(t, 0, d)));
  const heat = ease(prog(t, tC - 0.2, tC + 0.5));
  const hin = ease(prog(t, tH - 0.3, tA + 0.15));
  const esc = 0.93 + 0.23 * hin;
  const R = lerp(374, 470, hin);
  return (
    <>
      <PDefs />
      <FondoFideo t={t + 5} />
      <ellipse cx={540} cy={1900} rx={900} ry={700} fill="url(#psCalor)" opacity={heat * (0.8 + Math.sin(t * 5) * 0.1)} />
      <Cam z={z} fx={540} fy={980}>
        <Disco t={t + 5} x={540} y={980} R={R} esc={esc} tam={1 + hin * 0.05} hincha={hin} />
        {GOTAS.map((g, i) => {
          const t0 = tC + 0.05 + g.ts * (tA - tC - 0.3), t1 = t0 + 0.55;
          const q = prog(t, t0, t1);
          if (q <= 0 || q >= 1) return null;
          const gr = GR[g.j], rot = (t + 5) * 2 * (Math.PI / 180);
          const tx = 540 + (gr.x * Math.cos(rot) - gr.y * Math.sin(rot)) * esc, ty = 980 + (gr.x * Math.sin(rot) + gr.y * Math.cos(rot)) * esc;
          const sx = 540 + Math.cos(g.a) * 640, sy = 980 + Math.sin(g.a) * 560;
          const e = easeIn(q);
          return <circle key={i} cx={lerp(sx, tx, e)} cy={lerp(sy, ty, e)} r={lerp(16, 8, e)} fill="url(#psGota)" opacity={1 - Math.pow(q, 6)} />;
        })}
        {t > tA - 0.35 ? Array.from({length: 22}, (_, i) => {
          const q = prog(t, tA - 0.35 + rnd(i, 111) * 0.3, tA + 0.5 + rnd(i, 111) * 0.3), a = rnd(i, 112) * Math.PI * 2;
          const rr = R - 10 + q * 130;
          return q > 0 && q < 1 ? <circle key={i} cx={540 + Math.cos(a) * rr} cy={980 + Math.sin(a) * rr} r={6 + rnd(i, 113) * 7} fill="#FFFFFF" opacity={0.75 * (1 - q)} /> : null;
        }) : null}
      </Cam>
    </>
  );
};

// ── e4 · dato: en la báscula, el manojo seco (100 g) se vuelve nido cocido (230 g) ──────
const EscBascula: React.FC<E> = ({t, d, c}) => {
  const tCi = c('Cien'), tSa = c('salen'), tPe = c('pesando'), tTr = c('treinta');
  const cae = easeIn(prog(t, -0.1, 0.25));
  const v1 = Math.round(lerp(0, 100, ease(prog(t, 0.15, tCi + 0.4))));
  const v2 = Math.round(lerp(100, 230, ease(prog(t, tPe - 0.1, tTr + 0.12))));
  const valor = `${t < tPe - 0.1 ? v1 : v2} g`;
  const m = ease(prog(t, tSa - 0.15, tSa + 0.7));
  const pulso = golpe(t, tTr + 0.12, 0.45) + golpe(t, tCi + 0.4, 0.35) * 0.6;
  const z = lerp(1.02, 1.08, prog(t, 0, d));
  return (
    <>
      <PDefs />
      <Fondo t={t + 6} />
      <Cam z={z} fx={540} fy={1040}>
        <Mesa y={1300} />
        <Bascula x={540} y={1330} valor={valor} pulso={pulso} />
        <Manojo x={540} y={lerp(860, 1044, cae)} s={1.05} o={1 - m} abre={0.2} />
        <Nido t={t} x={540} y={1064} s={lerp(0.55, 1.08, m)} o={m} id="b" />
      </Cam>
      <g transform="translate(540 1470) scale(1.7)"><Fuente x={0} y={0} texto="USDA" k={prog(t, tTr - 0.3, tTr)} /></g>
    </>
  );
};

// ── e5 · giro: el nido se vuelve transparente, el agua sale al vaso y queda el manojo seco ─
const EscAgua: React.FC<E> = ({t, d, c}) => {
  const tMa = c('más'), tAg = c('agua');
  const tr = ease(prog(t, tMa - 0.1, tMa + 0.7));
  const ch = prog(t, tAg - 0.45, tAg + 0.6);
  const a = clamp((ch - 0.55) * 2.2), b = clamp(ch * 1.8);
  const nivel = ease(prog(t, tAg - 0.2, tAg + 0.6));
  const sh = ease(prog(t, tAg - 0.05, tAg + 0.6));
  const z = lerp(1.14, 1.2, prog(t, 0, d));
  const chorro = 'M400 1000 Q620 640 820 930';
  return (
    <>
      <PDefs />
      <Fondo t={t + 9} />
      <Cam z={z} fx={610} fy={1080}>
        <Humo t={t} x={400} y={1000} ancho={260} n={3} alto={110} o={0.6 * (1 - sh)} />
        <Mesa y={1230} />
        <Nido t={t} x={400} y={1236} s={lerp(1.05, 0.7, sh)} agua={tr * (1 - sh * 0.5)} o={1 - sh} id="a" />
        <Manojo x={400} y={1190} s={1.0} o={sh} sombra />
        {/* vaso */}
        <g transform="translate(820 1236)">
          <ellipse cx={8} cy={6} rx={130} ry={18} fill="url(#psSombra)" />
          <clipPath id="psClV"><path d="M-110 -320 L110 -320 L92 -6 Q90 0 84 0 L-84 0 Q-90 0 -92 -6 Z" /></clipPath>
          <path d="M-110 -320 L110 -320 L92 -6 Q90 0 84 0 L-84 0 Q-90 0 -92 -6 Z" fill="#FFFFFF" opacity={0.35} />
          <g clipPath="url(#psClV)">
            <path d={ola(-130, 130, lerp(0, -210, nivel), t, 5) + ' L130 10 L-130 10 Z'} fill="url(#psAgua)" opacity={0.9} />
          </g>
          <path d="M-110 -320 L110 -320 L92 -6 Q90 0 84 0 L-84 0 Q-90 0 -92 -6 Z" fill="url(#psVaso)" />
          <path d="M-90 -300 L-76 -30" stroke="#FFFFFF" strokeWidth={10} strokeLinecap="round" opacity={0.7} />
          <ellipse cy={-320} rx={110} ry={12} fill="none" stroke="#FFFFFF" strokeWidth={4} opacity={0.8} />
        </g>
        {b > a ? <path d={chorro} stroke="#7CC6E8" strokeWidth={42} fill="none" strokeLinecap="round" pathLength={1} strokeDasharray={`${b - a} 2`} strokeDashoffset={-a} /> : null}
        {b > a ? <path d={chorro} stroke="#E8F8FF" strokeWidth={8} fill="none" strokeLinecap="round" pathLength={1} strokeDasharray={`${b - a} 2`} strokeDashoffset={-a} opacity={0.8} /> : null}
      </Cam>
    </>
  );
};

// ── e6 · envía: la olla rebosando de pasta; la miniatura del reel vuela hacia ella ──────
const MiniReel: React.FC<{t: number}> = ({t}) => (
  <g>
    <rect x={-116} y={-196} width={240} height={400} rx={34} fill="#000000" opacity={0.12} transform="translate(8 12)" />
    <rect x={-120} y={-200} width={240} height={400} rx={34} fill="url(#psFondo)" />
    <g transform="translate(0 90) scale(0.3)">
      <path d="M-280 -290 L280 -290 L280 180 Q280 226 234 226 L-234 226 Q-280 226 -280 180 Z" fill="url(#psAcero)" />
      <path d={HUECO} fill="url(#psDentro)" />
      <rect x={-250} y={-110} width={500} height={300} fill="url(#psAgua)" />
      {Array.from({length: 7}, (_, i) => <line key={i} x1={(i - 3) * 14} y1={150} x2={(i - 3) * 60} y2={-480 + ((t * 300) % 200)} stroke={SECA[i % 4]} strokeWidth={14} strokeLinecap="round" />)}
    </g>
    <circle cx={0} cy={-90} r={40} fill="#FFFFFF" opacity={0.92} />
    <path d="M-12 -110 L22 -90 L-12 -70 Z" fill={ACENTO} />
  </g>
);
const Colgante: React.FC<{x: number; y: number; lado: number; largo: number; t: number; i: number}> = ({x, y, lado, largo, t, i}) => {
  const sw = Math.sin(t * 1.6 + i) * 8;
  const d = `M${x} ${y} C${x + lado * 40} ${y - 30} ${x + lado * 52 + sw} ${y + largo * 0.4} ${x + lado * 40 + sw} ${y + largo}`;
  return (
    <g>
      <path d={d} stroke="#C58A2F" strokeWidth={16} fill="none" strokeLinecap="round" transform="translate(0 3)" />
      <path d={d} stroke={i % 2 ? '#F7D486' : '#F2C76E'} strokeWidth={12} fill="none" strokeLinecap="round" />
    </g>
  );
};
const EscEnvia: React.FC<E> = ({t, d, c}) => {
  const tM = c('Mándaselo'), tMa = c('más');
  const q = ease(prog(t, tM, tM + 1.0));
  const mx = bez(170, 260, 560, q), my = bez(1460, 560, 900, q);
  const ms = lerp(1.0, 0.32, q);
  const llega = golpe(t, tM + 1.0, 0.45);
  const sube = ease(prog(t, tMa - 0.2, tMa + 0.3));
  const cuelga = ease(prog(t, tMa - 0.1, d));
  const z = lerp(1.02, 1.1, prog(t, 0, d));
  return (
    <>
      <PDefs />
      <Fondo t={t + 11} />
      <Cam z={z} fx={540} fy={1060}>
        <Mesa y={1420} />
        <Olla t={t} x={540} y={1195} agua={0} id="e" hierve={0}
          dentro={<Marana t={t} yTop={-300} grosor={1.15} />}
          encima={
            <g>
              <Nido t={t} x={0} y={-282} s={1.18} sy={0.72 + sube * 0.12} id="e" sombra={false} />
              <Colgante x={-262} y={-282} lado={-1} largo={200} t={t} i={0} />
              <Colgante x={-226} y={-276} lado={-1} largo={120} t={t} i={1} />
              <Colgante x={258} y={-282} lado={1} largo={160} t={t} i={2} />
              {cuelga > 0 ? <Colgante x={236} y={-280} lado={1} largo={40 + cuelga * 230} t={t} i={3} /> : null}
            </g>
          } />
        <Humo t={t} x={540} y={800} ancho={360} o={0.6} />
      </Cam>
      {q > 0 && q < 1 ? (
        <g>
          {Array.from({length: 6}, (_, j) => {
            const u = Math.max(0, q - (j + 1) * 0.05);
            return <circle key={j} cx={bez(170, 260, 560, u)} cy={bez(1460, 560, 900, u)} r={12 - j * 1.5} fill={ACENTO} opacity={0.5 * (1 - j / 6)} />;
          })}
          <g transform={`translate(${mx} ${my}) rotate(${lerp(-8, 14, q)}) scale(${ms})`}><MiniReel t={t} /></g>
        </g>
      ) : null}
      {llega > 0 ? <circle cx={560} cy={900} r={60 + (1 - llega) * 120} fill="none" stroke={ACENTO} strokeWidth={8} opacity={llega} /> : null}
    </>
  );
};

// ── e7 · regla: el manojo seco cae en la báscula y luego entra, ya medido, en la olla ────
const EscRegla: React.FC<E> = ({t, d, c}) => {
  const tP = c('Pésala'), tS = c('seca'), tE = c('echarla'), tA = c('agua');
  const cae = easeIn(prog(t, tP - 0.1, tP + 0.25));
  const v = Math.round(lerp(0, 100, ease(prog(t, tP + 0.25, tS + 0.3))));
  const lev = ease(prog(t, tE - 0.2, tA - 0.05));
  const entra = ease(prog(t, tA - 0.05, d));
  const pan = ease(prog(t, tE - 0.3, tA + 0.1));
  const bx = lerp(420, 1160, lev), byArc = bez(1044, 520, 820, lev);
  const by = lev < 1 ? (lev > 0 ? byArc : lerp(820, 1044, cae)) : 820 + entra * 300;
  const rot = lerp(0, 84, ease(prog(t, tE, tA - 0.1)));
  const onda = golpe(t, tA + 0.1, 0.6);
  return (
    <>
      <PDefs />
      <Fondo t={t + 13} />
      <Cam z={lerp(1.0, 1.08, pan)} fx={lerp(470, 1140, pan)} fy={1040}>
        <Mesa y={1300} />
        <Bascula x={420} y={1330} valor={`${lev > 0.5 ? 0 : v} g`} pulso={golpe(t, tS + 0.3, 0.4)} />
        <Olla t={t} x={1160} y={1170} id="r" />
        <Manojo x={bx} y={by} r={rot} s={1.0} abre={0.18} sombra={lev === 0} />
        {onda > 0 ? <ellipse cx={1160} cy={1170 + AGUA_Y} rx={60 + (1 - onda) * 160} ry={14 + (1 - onda) * 20} fill="none" stroke="#FFFFFF" strokeWidth={6} opacity={onda} /> : null}
        <Humo t={t} x={1160} y={850} ancho={360} o={0.5} />
      </Cam>
    </>
  );
};

// ── e8 · problema: cuatro platos vacíos y el manojo que no sabe dónde ir ────────────────
const PLATOS = [{x: 300, y: 960, r: 185}, {x: 790, y: 940, r: 158}, {x: 320, y: 1380, r: 138}, {x: 775, y: 1365, r: 116}];
const Platillo: React.FC<{x: number; y: number; r: number}> = ({x, y, r}) => (
  <g transform={`translate(${x} ${y})`}>
    <circle cx={12} cy={16} r={r + 6} fill="#7A5230" opacity={0.16} />
    <circle r={r} fill="url(#psPlato)" />
    <circle r={r * 0.72} fill="#F8F3EA" />
    <circle r={r * 0.72} fill="none" stroke="#E3D8C8" strokeWidth={4} />
    <path d={`M${-r * 0.82} ${-r * 0.3} A${r * 0.88} ${r * 0.88} 0 0 1 ${-r * 0.3} ${-r * 0.82}`} stroke="#FFFFFF" strokeWidth={10} fill="none" strokeLinecap="round" opacity={0.9} />
  </g>
);
const EscProblema: React.FC<E> = ({t, d, c}) => {
  const tCa = c('cada');
  const k = ease(prog(t, 0, 0.4));
  const x = 545 + 235 * Math.sin(t * 2.3), y = 1160 + 210 * Math.sin(t * 1.6 + 1.2);
  const rot = Math.sin(t * 1.9) * 38;
  const abre = 0.25 + 0.6 * (0.5 + 0.5 * Math.sin(t * 4.2));
  const pq = back(prog(t, tCa - 0.1, tCa + 0.25));
  const z = lerp(1.0, 1.05, prog(t, 0, d));
  return (
    <>
      <PDefs />
      <rect x={-100} y={-100} width={1280} height={2120} fill="url(#psMesa)" />
      <Fondo t={t + 15} />
      <Cam z={z} fx={540} fy={1060}>
        {PLATOS.map((p, i) => <Platillo key={i} x={p.x} y={p.y} r={p.r * lerp(0.85, 1, k)} />)}
        <ellipse cx={x + 30} cy={y + 60} rx={250} ry={40} fill="url(#psSombra)" transform={`rotate(${rot} ${x + 30} ${y + 60})`} />
        <Manojo x={x} y={y} r={rot} s={0.85} abre={abre} />
      </Cam>
      {pq > 0 ? <g transform={`translate(540 560) scale(${pq})`}><Txt x={0} y={70} s={180} c={ACENTO}>¿?</Txt></g> : null}
    </>
  );
};

// ── e9 · Caluru: la receta con el grupo familiar; cada persona recibe su manojo ─────────
const FAMILIA = [{n: 'Tú', c: ACENTO, h: 12}, {n: 'Ana', c: '#2F9468', h: 10}, {n: 'Leo', c: '#E9A82E', h: 7}, {n: 'Mía', c: '#5B8DEF', h: 5}];
const EscCaluru: React.FC<E> = ({t, c}) => {
  const tR = c('receta'), tP = c('pasta'), tPe = c('persona');
  const pul = campana(prog(t, tR - 0.1, tR + 0.6));
  return (
    <>
      <PDefs />
      <Fondo t={t + 18} />
      <Movil id="psMv" x={540} y={1000 + Math.sin(t * 1.2) * 6} s={0.97} r={Math.sin(t * 0.8) * 0.8} color="#2F9468" fondo="#FFF6EC" sub="Grupo familiar">
        <g transform={`translate(-310 -300) scale(${1 + pul * 0.06})`}><Txt x={0} y={0} s={66} c={TINTA} a="start">Espaguetis</Txt></g>
        <g transform="translate(232 -318) scale(0.26)"><Nido t={t} x={0} y={90} id="mv" sombra={false} /></g>
        {FAMILIA.map((p, i) => {
          const y0 = -220 + i * 178;
          const ll = ease(prog(t, tP - 0.1 + i * 0.14, tP + 0.3 + i * 0.14));
          const ok = back(prog(t, tPe + i * 0.08, tPe + 0.25 + i * 0.08));
          return (
            <g key={i}>
              <rect x={-318} y={y0 + 8} width={640} height={152} rx={32} fill="#E9DCC9" opacity={0.6} />
              <rect x={-322} y={y0} width={640} height={152} rx={32} fill="#FFFFFF" />
              <circle cx={-250} cy={y0 + 76} r={46} fill={p.c} />
              <Txt x={-250} y={y0 + 92} s={44} c="#FFFFFF">{p.n.slice(0, 1)}</Txt>
              <Txt x={-180} y={y0 + 62} s={42} c={TINTA} a="start">{p.n}</Txt>
              {ll > 0 ? <Manojo x={-180 + 200 * ll} y={y0 + 112} n={p.h} largo={400} sx={ll} s={0.95} abre={0.12} /> : null}
              {ok > 0 ? (
                <g transform={`translate(262 ${y0 + 56}) scale(${ok})`}>
                  <circle r={32} fill="url(#psVerde)" />
                  <path d="M-13 0 L-4 10 L15 -10" stroke="#FFFFFF" strokeWidth={8} fill="none" strokeLinecap="round" strokeLinejoin="round" />
                </g>
              ) : null}
            </g>
          );
        })}
      </Movil>
    </>
  );
};

// ── e10 · CTA: comentario con «APP» desde el primer cuadro; en «envío» sube Caluru; bucle ─
const EscCTA: React.FC<E> = ({t, d, c}) => {
  const tCo = c('comenta'), tE = c('envío');
  const kT = easeOut(prog(t, tE - 0.15, tE + 0.35));
  const bucle = ease(prog(t, d - 0.38, d - 0.1));
  const late = 1 + Math.sin(t * 2.2) * 0.012 + golpe(t, tCo, 0.35) * 0.04;
  return (
    <>
      <PDefs />
      <Fondo t={t + 20} />
      <g transform={`translate(540 ${lerp(900, 840, kT)}) scale(${late})`}>
        <rect x={-430} y={-150} width={860} height={300} rx={60} fill="#7A4E22" opacity={0.08} transform="translate(0 14)" />
        <path d="M-330 140 L-340 230 L-250 140 Z" fill="#FFFFFF" />
        <rect x={-430} y={-150} width={860} height={300} rx={60} fill="#FFFFFF" />
        <circle cx={-320} cy={0} r={88} fill="#FCE6C4" />
        <g transform="translate(-320 46) scale(0.3)"><Nido t={t} x={0} y={0} id="av" sombra={false} /></g>
        <Txt x={-200} y={70} s={190} c={ACENTO} a="start" ls={6}>APP</Txt>
        <circle cx={330} cy={0} r={58} fill="url(#psVerde)" />
        <path d="M312 -24 L358 0 L312 24 L320 0 Z" fill="#FFFFFF" />
      </g>
      {kT > 0 ? (
        <g transform={`translate(540 ${lerp(1900, 1250, kT)})`}>
          <rect x={-300} y={-88} width={600} height={190} rx={50} fill="#7A4E22" opacity={0.1} />
          <rect x={-300} y={-100} width={600} height={190} rx={50} fill="url(#psVerde)" />
          <rect x={-266} y={-68} width={126} height={126} rx={32} fill="#F4EEDD" />
          <Brote x={-203} y={0} s={1.15} c="#1E6A4A" />
          <Txt x={-110} y={22} s={78} c="#FFFFFF" a="start">Caluru</Txt>
        </g>
      ) : null}
      {bucle > 0 ? <g opacity={bucle}><PlanoGancho t={lerp(-0.3, -0.02, prog(t, d - 0.38, d))} /></g> : null}
    </>
  );
};

export const tramos: Tramo[] = [
  {de: 0, a: 0, C: EscGancho},
  {de: 1, a: 1, C: EscDentro},
  {de: 2, a: 2, C: EscGranos},
  {de: 3, a: 3, C: EscCalor},
  {de: 4, a: 4, C: EscBascula},
  {de: 5, a: 5, C: EscAgua},
  {de: 6, a: 6, C: EscEnvia},
  {de: 7, a: 7, C: EscRegla},
  {de: 8, a: 8, C: EscProblema},
  {de: 9, a: 9, C: EscCaluru},
  {de: 10, a: 10, C: EscCTA},
];
