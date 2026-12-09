// «Una cucharada de linaza al día» — estilo limpio (09-dic): un protagonista grande y centrado por plano, fondos de
// degradado suave, dibujo sin contorno, sin caras, casi sin texto y movimiento lento y continuo.
// Cuatro fondos y nada más: (A) melocotón con luces desenfocadas y mesa de madera · (B) granate del interior del cuerpo ·
// (C) verde oscuro de los lignanos · (D) azul cielo del ensayo. Código fijo: semilla = gota aplanada marrón rojizo
// brillante; molida = montón dorado tostado; omega 3 = aceite dorado; gel = ámbar espeso; intestino = tubo rosa en serpentina.
import React from 'react';
import {Cam, Fuente, Txt, clamp, ease, easeIn, easeOut, golpe, lerp, prog, rnd} from '../base';
import type {E, Tramo} from '../base';
import {ComentarioAPP, Movil, PantallaPlan} from '../kit';
import {CaluCuerpo} from '../CaluCuerpo';

// ── Utilidades ──────────────────────────────────────────────────────────────────────────
const campana = (x: number) => Math.sin(Math.PI * clamp(x));
const TINTA = '#5A3520';
const MESA_Y = 1250;

// ── Degradados propios (prefijo lz) ─────────────────────────────────────────────────────
const LzDefs: React.FC = () => (
  <defs>
    <linearGradient id="lzA" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#F7C29E" /><stop offset="0.45" stopColor="#FBD8BD" /><stop offset="1" stopColor="#FFE9D7" /></linearGradient>
    <linearGradient id="lzFrioA" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#B9D9F0" /><stop offset="0.5" stopColor="#D9ECF8" /><stop offset="1" stopColor="#EEF7FC" /></linearGradient>
    <radialGradient id="lzBok" cx="50%" cy="50%" r="50%"><stop offset="0" stopColor="#FFFFFF" stopOpacity="0.7" /><stop offset="0.6" stopColor="#FFFFFF" stopOpacity="0.25" /><stop offset="1" stopColor="#FFFFFF" stopOpacity="0" /></radialGradient>
    <radialGradient id="lzBokC" cx="50%" cy="50%" r="50%"><stop offset="0" stopColor="#FFD3A6" stopOpacity="0.75" /><stop offset="1" stopColor="#FFD3A6" stopOpacity="0" /></radialGradient>
    <linearGradient id="lzMadera" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#DDA36C" /><stop offset="0.3" stopColor="#C4864F" /><stop offset="1" stopColor="#965A2E" /></linearGradient>
    <radialGradient id="lzSombra" cx="50%" cy="50%" r="50%"><stop offset="0" stopColor="#4E2810" stopOpacity="0.42" /><stop offset="1" stopColor="#4E2810" stopOpacity="0" /></radialGradient>
    <radialGradient id="lzB" cx="50%" cy="48%" r="75%"><stop offset="0" stopColor="#A2294F" /><stop offset="0.55" stopColor="#5C1030" /><stop offset="1" stopColor="#25050F" /></radialGradient>
    <radialGradient id="lzHaloB" cx="50%" cy="50%" r="50%"><stop offset="0" stopColor="#FF8FB3" stopOpacity="0.55" /><stop offset="1" stopColor="#FF8FB3" stopOpacity="0" /></radialGradient>
    <radialGradient id="lzRojo" cx="50%" cy="50%" r="50%"><stop offset="0" stopColor="#D8433C" stopOpacity="0.7" /><stop offset="1" stopColor="#D8433C" stopOpacity="0" /></radialGradient>
    <radialGradient id="lzC" cx="50%" cy="48%" r="75%"><stop offset="0" stopColor="#2E7B55" /><stop offset="0.55" stopColor="#164530" /><stop offset="1" stopColor="#061711" /></radialGradient>
    <radialGradient id="lzHaloC" cx="50%" cy="50%" r="50%"><stop offset="0" stopColor="#97F5C9" stopOpacity="0.45" /><stop offset="1" stopColor="#97F5C9" stopOpacity="0" /></radialGradient>
    <linearGradient id="lzD" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#7FBFEC" /><stop offset="0.5" stopColor="#BADFF6" /><stop offset="1" stopColor="#EAF6FD" /></linearGradient>
    <radialGradient id="lzSem" cx="34%" cy="28%" r="82%"><stop offset="0" stopColor="#F39C5C" /><stop offset="0.42" stopColor="#B5521F" /><stop offset="0.82" stopColor="#6C2B10" /><stop offset="1" stopColor="#4A1B09" /></radialGradient>
    <radialGradient id="lzCuch" cx="40%" cy="30%" r="80%"><stop offset="0" stopColor="#F0BA80" /><stop offset="0.55" stopColor="#C88748" /><stop offset="1" stopColor="#8E5428" /></radialGradient>
    <linearGradient id="lzMango" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#F2C48E" /><stop offset="0.5" stopColor="#CB8C53" /><stop offset="1" stopColor="#93602F" /></linearGradient>
    <radialGradient id="lzMol" cx="45%" cy="30%" r="80%"><stop offset="0" stopColor="#FCDB98" /><stop offset="0.5" stopColor="#DEA654" /><stop offset="1" stopColor="#A86C2E" /></radialGradient>
    <radialGradient id="lzOro" cx="50%" cy="50%" r="50%"><stop offset="0" stopColor="#FFF4C6" stopOpacity="1" /><stop offset="0.4" stopColor="#FFD45E" stopOpacity="0.75" /><stop offset="1" stopColor="#FFC23A" stopOpacity="0" /></radialGradient>
    <linearGradient id="lzPlato" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#F6F6F8" /><stop offset="1" stopColor="#B4B8C0" /></linearGradient>
    <linearGradient id="lzVidrio" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#FFFFFF" stopOpacity="0.42" /><stop offset="0.3" stopColor="#FFFFFF" stopOpacity="0.08" /><stop offset="0.8" stopColor="#FFFFFF" stopOpacity="0.12" /><stop offset="1" stopColor="#FFFFFF" stopOpacity="0.35" /></linearGradient>
    <linearGradient id="lzAceite" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#E9A622" stopOpacity="0.92" /><stop offset="0.4" stopColor="#FFE07A" stopOpacity="0.88" /><stop offset="1" stopColor="#D8921A" stopOpacity="0.95" /></linearGradient>
    <linearGradient id="lzAgua" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#D6EEF8" stopOpacity="0.7" /><stop offset="1" stopColor="#97C7E0" stopOpacity="0.85" /></linearGradient>
    <linearGradient id="lzGel" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#F6BC52" stopOpacity="0.93" /><stop offset="1" stopColor="#B4660F" stopOpacity="0.97" /></linearGradient>
    <linearGradient id="lzJugo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#D9E25C" stopOpacity="0.78" /><stop offset="1" stopColor="#6F8A1C" stopOpacity="0.92" /></linearGradient>
    <radialGradient id="lzMenta" cx="35%" cy="30%" r="75%"><stop offset="0" stopColor="#F1FFF8" /><stop offset="0.5" stopColor="#7FE9B9" /><stop offset="1" stopColor="#2EA575" /></radialGradient>
    <linearGradient id="lzMetal" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#97A1A9" /><stop offset="0.4" stopColor="#F2F5F7" /><stop offset="1" stopColor="#77818A" /></linearGradient>
    <radialGradient id="lzEsfera" cx="45%" cy="38%" r="70%"><stop offset="0" stopColor="#FFFFFF" /><stop offset="0.75" stopColor="#F1F5F8" /><stop offset="1" stopColor="#D2DCE3" /></radialGradient>
    <radialGradient id="lzPiedra" cx="38%" cy="30%" r="85%"><stop offset="0" stopColor="#E6E0D8" /><stop offset="0.55" stopColor="#B9B0A5" /><stop offset="1" stopColor="#82786D" /></radialGradient>
    <radialGradient id="lzPiedraIn" cx="50%" cy="30%" r="70%"><stop offset="0" stopColor="#6A6058" /><stop offset="1" stopColor="#A1978D" /></radialGradient>
    <radialGradient id="lzFrio" cx="50%" cy="50%" r="50%"><stop offset="0" stopColor="#D2F0FF" stopOpacity="0.8" /><stop offset="1" stopColor="#D2F0FF" stopOpacity="0" /></radialGradient>
    <linearGradient id="lzTapa" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#B07A22" /><stop offset="0.38" stopColor="#F8D47C" /><stop offset="1" stopColor="#A06A18" /></linearGradient>
    <linearGradient id="lzBarre" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#FFFFFF" stopOpacity="0" /><stop offset="0.5" stopColor="#FFFFFF" stopOpacity="1" /><stop offset="1" stopColor="#FFFFFF" stopOpacity="0" /></linearGradient>
    <radialGradient id="lzLuz" cx="50%" cy="50%" r="50%"><stop offset="0" stopColor="#FFFFFF" stopOpacity="0.85" /><stop offset="1" stopColor="#FFFFFF" stopOpacity="0" /></radialGradient>
  </defs>
);

// ── Fondos ──────────────────────────────────────────────────────────────────────────────
// (A) melocotón claro con luces desenfocadas que flotan despacio. frio: vira a azul (frasco en frío)
const BOKEH = Array.from({length: 9}, (_, i) => ({x: 80 + rnd(i, 61) * 920, y: 470 + rnd(i, 62) * 760, r: 60 + rnd(i, 63) * 150, c: i % 3 === 0}));
const FondoA: React.FC<{t: number; frio?: number}> = ({t, frio = 0}) => (
  <g>
    <rect x={-100} y={-100} width={1280} height={2120} fill="url(#lzA)" />
    {frio > 0 ? <rect x={-100} y={-100} width={1280} height={2120} fill="url(#lzFrioA)" opacity={frio} /> : null}
    {BOKEH.map((b, i) => (
      <circle key={i} cx={b.x + Math.sin(t * 0.28 + i * 1.7) * 36} cy={b.y + Math.cos(t * 0.22 + i) * 28} r={b.r * (1 + Math.sin(t * 0.5 + i) * 0.05)} fill={b.c && frio < 0.5 ? 'url(#lzBokC)' : 'url(#lzBok)'} opacity={0.6} />
    ))}
  </g>
);

// Mesa de madera cálida (en coordenadas de mundo, dentro de la cámara). Borde superior en MESA_Y.
const VETAS = Array.from({length: 7}, (_, i) => ({y: MESA_Y + 40 + i * 70 + rnd(i, 71) * 30, a: 6 + rnd(i, 72) * 14, f: 0.004 + rnd(i, 73) * 0.004}));
const Mesa: React.FC<{frio?: number}> = ({frio = 0}) => (
  <g>
    <rect x={-2400} y={MESA_Y} width={6000} height={2600} fill="url(#lzMadera)" />
    {VETAS.map((v, i) => (
      <path key={i} d={`M-600 ${v.y} ` + Array.from({length: 24}, (_, j) => `L${-600 + j * 100} ${(v.y + Math.sin(j * 100 * v.f + i) * v.a).toFixed(1)}`).join(' ')} stroke="#6E3D1C" strokeWidth={5 + (i % 3) * 3} fill="none" opacity={0.12} />
    ))}
    <rect x={-2400} y={MESA_Y} width={6000} height={8} fill="#F6C893" opacity={0.85} />
    <rect x={-2400} y={MESA_Y + 8} width={6000} height={40} fill="#FFFFFF" opacity={0.06} />
    {frio > 0 ? <rect x={-2400} y={MESA_Y} width={6000} height={2600} fill="#BFDCF0" opacity={frio * 0.3} /> : null}
  </g>
);

// (B) granate oscuro con resplandor central que respira; rojo: más rojizo con pliegues suaves (estómago)
const FondoB: React.FC<{t: number; rojo?: number}> = ({t, rojo = 0}) => (
  <g>
    <rect x={-100} y={-100} width={1280} height={2120} fill="url(#lzB)" />
    <circle cx={540} cy={960} r={620 + Math.sin(t * 1.2) * 30} fill="url(#lzHaloB)" opacity={0.7} />
    {rojo > 0 ? (
      <g opacity={rojo}>
        <circle cx={540} cy={1000} r={760} fill="url(#lzRojo)" />
        {[0, 1, 2, 3, 4].map((i) => (
          <path key={i} d={`M-100 ${520 + i * 260} C200 ${470 + i * 260 + Math.sin(t * 0.8 + i) * 30} 700 ${590 + i * 260 - Math.sin(t * 0.7 + i) * 30} 1180 ${510 + i * 260}`} stroke="#FF9AAE" strokeWidth={70} fill="none" opacity={0.07} strokeLinecap="round" />
        ))}
      </g>
    ) : null}
    {Array.from({length: 12}, (_, i) => {
      const y = ((rnd(i, 81) * 1500 - t * (14 + rnd(i, 82) * 20)) % 1500 + 1500) % 1500 + 440;
      return <circle key={i} cx={rnd(i, 83) * 1080 + Math.sin(t * 0.6 + i) * 18} cy={y} r={5 + rnd(i, 84) * 9} fill="#FFC9D8" opacity={0.12} />;
    })}
  </g>
);

// (C) verde oscuro con resplandor
const FondoC: React.FC<{t: number}> = ({t}) => (
  <g>
    <rect x={-100} y={-100} width={1280} height={2120} fill="url(#lzC)" />
    <circle cx={540} cy={980} r={600 + Math.sin(t * 1.1) * 30} fill="url(#lzHaloC)" opacity={0.75} />
    {Array.from({length: 10}, (_, i) => {
      const y = ((rnd(i, 91) * 1400 - t * (12 + rnd(i, 92) * 16)) % 1400 + 1400) % 1400 + 460;
      return <circle key={i} cx={rnd(i, 93) * 1080} cy={y} r={4 + rnd(i, 94) * 8} fill="#C8FFE4" opacity={0.1} />;
    })}
  </g>
);

// (D) azul cielo claro en degradado
const FondoD: React.FC<{t: number}> = ({t}) => (
  <g>
    <rect x={-100} y={-100} width={1280} height={2120} fill="url(#lzD)" />
    {[0, 1, 2, 3].map((i) => (
      <circle key={i} cx={150 + i * 260 + Math.sin(t * 0.3 + i * 2) * 40} cy={600 + (i % 2) * 520 + Math.cos(t * 0.25 + i) * 30} r={220} fill="url(#lzBok)" opacity={0.45} />
    ))}
  </g>
);

const Sombra: React.FC<{x: number; y: number; rx: number; ry?: number; o?: number}> = ({x, y, rx, ry = rx * 0.16, o = 1}) => <ellipse cx={x} cy={y} rx={rx} ry={ry} fill="url(#lzSombra)" opacity={o} />;

// ── La semilla de linaza: gota aplanada marrón rojizo, muy brillante ───────────────────
const SEM = 'M-52 0 C-52 -25 -24 -29 6 -25 C30 -21 48 -8 56 0 C48 8 30 21 6 25 C-24 29 -52 25 -52 0 Z';
const Semilla: React.FC<{x: number; y: number; s?: number; r?: number; o?: number; brillo?: number; id?: string}> = ({x, y, s = 1, r = 0, o = 1, brillo = -1, id = 'a'}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} opacity={o}>
    <path d={SEM} fill="url(#lzSem)" />
    <path d="M-44 10 C-26 22 18 22 48 5" stroke="#3E1405" strokeWidth={6} fill="none" opacity={0.25} strokeLinecap="round" />
    <ellipse cx={-16} cy={-11} rx={23} ry={7} transform="rotate(-5 -16 -11)" fill="#FFFFFF" opacity={0.72} />
    <ellipse cx={-30} cy={-9} rx={7} ry={4} fill="#FFFFFF" opacity={0.9} />
    <circle cx={26} cy={-9} r={3.5} fill="#FFFFFF" opacity={0.75} />
    {brillo >= 0 ? (
      <g>
        <clipPath id={`lzClS${id}`}><path d={SEM} /></clipPath>
        <g clipPath={`url(#lzClS${id})`}><rect x={lerp(-90, 70, brillo)} y={-40} width={34} height={80} transform={`rotate(20 ${lerp(-90, 70, brillo)} 0)`} fill="url(#lzBarre)" opacity={0.5 * campana(brillo)} /></g>
      </g>
    ) : null}
  </g>
);

// ── Cuchara de madera llena de linaza ───────────────────────────────────────────────────
const SEM_CUCH = Array.from({length: 62}, (_, i) => {
  const u = rnd(i, 101) * 2 - 1, alto = Math.sqrt(Math.max(0, 1 - u * u));
  return {x: u * 168, y: 52 - rnd(i, 102) * (40 + 120 * alto), r: rnd(i, 103) * 360};
}).sort((a, b) => a.y - b.y);
const Cuchara: React.FC<{x: number; y: number; s?: number; r?: number; llena?: boolean}> = ({x, y, s = 1, r = 0, llena = true}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <path d="M150 -26 C330 -36 560 -26 760 -8 C776 -6 778 24 762 28 C560 42 330 42 150 36 Z" fill="url(#lzMango)" />
    <path d="M190 -16 C360 -24 560 -18 740 -2" stroke="#FFE3BE" strokeWidth={7} fill="none" opacity={0.55} strokeLinecap="round" />
    <ellipse rx={212} ry={142} fill="url(#lzCuch)" />
    <ellipse cy={-10} rx={186} ry={118} fill="#6E3E1E" opacity={0.5} />
    {llena ? SEM_CUCH.map((p, i) => <Semilla key={i} x={p.x} y={p.y} s={0.6} r={p.r} />) : null}
    <path d="M-196 42 C-140 128 140 128 196 42" stroke="#F8D2A4" strokeWidth={9} fill="none" opacity={0.5} strokeLinecap="round" />
    <ellipse cx={-120} cy={70} rx={40} ry={12} transform="rotate(30 -120 70)" fill="#FFFFFF" opacity={0.18} />
  </g>
);

// Semillas que caen alrededor (mundo). Se desvanecen antes de la franja de subtítulos (en coordenadas de pantalla).
const Lluvia: React.FC<{t: number; z: number; fy: number; n?: number; parte?: 0 | 1; vel?: number}> = ({t, z, fy, n = 16, parte = 0, vel = 1}) => (
  <g>
    {Array.from({length: n}, (_, i) => i).filter((i) => i % 2 === parte).map((i) => {
      const q = (t * vel / (1.5 + rnd(i, 111) * 0.6) + rnd(i, 112)) % 1;
      const x = 120 + rnd(i, 113) * 840, y0 = 300, y1 = MESA_Y + 30 + rnd(i, 114) * 170;
      const cae = prog(q, 0, 0.78), y = lerp(y0, y1, easeIn(cae));
      const pant = 960 + (y - fy) * z;
      const o = prog(pant, 405, 480) * (1 - prog(q, 0.86, 1));
      return o > 0 ? <Semilla key={i} x={x + Math.sin(q * 6 + i) * 10} y={y} s={0.55 + rnd(i, 115) * 0.3} r={q < 0.78 ? q * 500 + i * 40 : 10 + i * 40} o={o} /> : null;
    })}
  </g>
);

// Lo que se ve en el fotograma 0 (y en el bucle del final)
const PlanoCuchara: React.FC<{t: number; yC: number; z: number; fx?: number; fy: number; r?: number}> = ({t, yC, z, fx = 560, fy, r = -6}) => (
  <g>
    <FondoA t={t} />
    <Cam z={z} fx={fx} fy={fy}>
      <Mesa />
      <Lluvia t={t} z={z} fy={fy} parte={0} />
      <Sombra x={610} y={MESA_Y + 34 + (yC - 1110) * 0.1} rx={lerp(340, 480, clamp((yC - 860) / 250))} ry={46} o={lerp(0.35, 1, clamp((yC - 860) / 250))} />
      <Cuchara x={440} y={yC} s={1.22} r={r} />
      <Lluvia t={t} z={z} fy={fy} parte={1} />
    </Cam>
  </g>
);

// ── Linaza molida: montón dorado tostado con granitos ───────────────────────────────────
const MONTON = 'M-262 0 C-236 -92 -112 -192 0 -196 C112 -192 236 -92 262 0 C180 22 -180 22 -262 0 Z';
const GRANITOS = Array.from({length: 150}, (_, i) => {
  const u = rnd(i, 121) * 2 - 1, h = 190 * Math.sqrt(Math.max(0, 1 - u * u)) * Math.pow(1 - Math.abs(u) * 0.15, 1);
  const tipo = i % 5;
  return {x: u * 250, y: 8 - rnd(i, 122) * h, r: 2.5 + rnd(i, 123) * 4, c: tipo === 0 ? '#7A3A16' : tipo < 3 ? '#9C6428' : '#FFE8B4', o: tipo === 0 ? 0.55 : tipo < 3 ? 0.45 : 0.85};
});
const Molida: React.FC<{x: number; y: number; s?: number; t?: number; brilla?: number}> = ({x, y, s = 1, t = 0, brilla = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <Sombra x={10} y={10} rx={300} ry={40} />
    <path d={MONTON} fill="url(#lzMol)" />
    {GRANITOS.map((g, i) => <circle key={i} cx={g.x} cy={g.y} r={g.r} fill={g.c} opacity={g.o * (0.85 + 0.15 * Math.sin(t * 2 + i))} />)}
    <ellipse cx={-80} cy={-130} rx={80} ry={24} transform="rotate(-24 -80 -130)" fill="#FFFFFF" opacity={0.22} />
    {brilla > 0 ? <circle cx={0} cy={-90} r={260 + brilla * 120} fill="url(#lzOro)" opacity={brilla} /> : null}
  </g>
);

const Plato: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <Sombra x={0} y={30} rx={380} ry={56} />
    <ellipse cy={10} rx={350} ry={84} fill="#A6AAB2" />
    <ellipse rx={350} ry={80} fill="url(#lzPlato)" />
    <ellipse cy={-4} rx={270} ry={58} fill="#D9DBE0" />
    <path d="M-330 -20 C-250 -70 250 -70 330 -20" stroke="#FFFFFF" strokeWidth={6} fill="none" opacity={0.7} />
  </g>
);

// ── Intestino: tubo rosa luminoso en serpentina con halo ────────────────────────────────
const intXY = (u: number, A = 280) => {
  const env = ease(Math.min(1, u / 0.1, (1 - u) / 0.1));
  return {x: 540 + A * Math.sin(u * 3 * Math.PI) * env, y: lerp(540, 1320, u)};
};
const intAng = (u: number, A = 280) => {
  const a = intXY(clamp(u - 0.004), A), b = intXY(clamp(u + 0.004), A);
  return (Math.atan2(b.y - a.y, b.x - a.x) * 180) / Math.PI;
};
const intD = (A: number) => 'M540 460 ' + Array.from({length: 121}, (_, i) => { const p = intXY(i / 120, A); return `L${p.x.toFixed(1)} ${p.y.toFixed(1)}`; }).join(' ') + ' L540 1400';
const Intestino: React.FC<{t: number; dibuja?: number; ondas?: number; A?: number}> = ({t, dibuja = 1, ondas = 0.4, A = 280}) => {
  const d = intD(A + Math.sin(t * 0.9) * 8);
  const da = dibuja < 1 ? {pathLength: 1, strokeDasharray: `${dibuja} 2`} : {};
  return (
    <g>
      <circle cx={540} cy={930} r={600 + Math.sin(t * 1.3) * 25} fill="url(#lzHaloB)" opacity={0.75} />
      <path d={d} stroke="#FF9DBB" strokeWidth={230} fill="none" opacity={0.14} strokeLinecap="round" strokeLinejoin="round" {...da} />
      <path d={d} stroke="#B3305C" strokeWidth={128} fill="none" strokeLinecap="round" strokeLinejoin="round" {...da} />
      <path d={d} stroke="#E9678F" strokeWidth={100} fill="none" strokeLinecap="round" strokeLinejoin="round" {...da} />
      <path d={d} stroke="#FFB3C8" strokeWidth={34} fill="none" opacity={0.5} strokeLinecap="round" strokeLinejoin="round" transform="translate(-12 -12)" {...da} />
      <path d={d} stroke="#FFFFFF" strokeWidth={9} fill="none" opacity={0.4} strokeLinecap="round" strokeLinejoin="round" transform="translate(-22 -22)" {...da} />
      {ondas > 0 ? Array.from({length: 6}, (_, i) => {
        const u = (t * 0.22 + i / 6) % 1, p = intXY(u, A);
        return u < dibuja ? <circle key={i} cx={p.x} cy={p.y} r={78} fill="url(#lzLuz)" opacity={ondas * campana(u * 1.1)} /> : null;
      }) : null}
    </g>
  );
};

// ═════════════════════════════════════════════════════════════════════════════════════════
// e0 · Gancho: cuchara de madera llena de linaza, semillas cayendo; baja hasta la mesa y la cámara se acerca
const EscCuchara: React.FC<E> = ({t, d, c}) => {
  const tDentro = c('dentro');
  const baja = ease(prog(t, 0, 2.5));
  const yC = lerp(860, 1110, baja) - golpe(t, 2.5, 0.4) * 6;
  const z = lerp(1.0, 1.16, ease(prog(t, 0, tDentro))) * lerp(1, 1.5, easeIn(prog(t, tDentro, d)));
  const fy = lerp(980, 1080, ease(prog(t, 0, d)));
  return (
    <>
      <LzDefs />
      <PlanoCuchara t={t} yC={yC} z={z} fx={lerp(560, 520, prog(t, tDentro, d))} fy={fy} r={lerp(-9, -5, baja)} />
    </>
  );
};

// e1 · Aviso: el intestino en serpentina; una semilla entera entra por arriba, lo recorre y sale intacta
const EscAviso: React.FC<E> = ({t, d, c}) => {
  const tEnt = c('entera'), tSal = c('salir');
  const dibuja = easeOut(prog(t, 0, 0.9));
  const viaje = ease(prog(t, tEnt - 0.35, tSal + 0.05));
  const aparece = prog(t, tEnt - 0.85, tEnt - 0.45);
  const sale = easeOut(prog(t, tSal + 0.05, tSal + 0.5));
  let sx = 540, sy = lerp(470, 470, aparece), ang = 90;
  if (t >= tEnt - 0.35 && viaje < 1) { const p = intXY(viaje); sx = p.x; sy = p.y; ang = intAng(viaje); }
  if (viaje >= 1) { sx = 540; sy = lerp(1320, 1475, sale); ang = lerp(90, 0, sale); }
  const z = lerp(1.0, 1.05, prog(t, 0, d));
  const fy = 960 + (sy - 960) * 0.08 * prog(t, tEnt - 0.4, tEnt);
  return (
    <>
      <LzDefs />
      <FondoB t={t} />
      <Cam z={z} fx={540} fy={fy}>
        <Intestino t={t} dibuja={dibuja} ondas={0.35 * (1 - viaje * 0.5)} />
        {aparece > 0 ? (
          <g>
            <circle cx={sx} cy={sy} r={110} fill="url(#lzLuz)" opacity={0.55 * aparece} />
            <Semilla x={sx} y={sy} s={1.15} r={ang} o={aparece} brillo={prog(t, tSal + 0.4, tSal + 1.0)} id="e1" />
          </g>
        ) : null}
        {sale > 0 ? <Sombra x={540} y={1505} rx={90} ry={14} o={sale} /> : null}
      </Cam>
    </>
  );
};

// e2 · La cáscara: semilla gigante medio sumergida en jugo gástrico; las burbujas chocan y resbalan, sigue cerrada
const BURB = Array.from({length: 16}, (_, i) => ({x: 250 + rnd(i, 131) * 580, v: 0.32 + rnd(i, 132) * 0.25, o: rnd(i, 133), r: 10 + rnd(i, 134) * 16}));
const EscCascara: React.FC<E> = ({t, d, c}) => {
  const tDura = c('dura'), tAbr = c('abrirla');
  const nivel = 1060 + Math.sin(t * 1.4) * 6;
  const bob = Math.sin(t * 1.3) * 10, rot = -14 + Math.sin(t * 0.9) * 2.5;
  const choque = golpe(t, tDura, 0.5);
  const z = lerp(1.0, 1.1, ease(prog(t, 0, d))), fy = lerp(1000, 1030, prog(t, 0, d));
  const ola = `M-200 ${nivel} ` + Array.from({length: 26}, (_, i) => `L${-200 + i * 60} ${(nivel + Math.sin(t * 2 + i * 0.7) * 10).toFixed(1)}`).join(' ') + ' L1300 2200 L-200 2200 Z';
  return (
    <>
      <LzDefs />
      <FondoB t={t} rojo={1} />
      <Cam z={z} fx={540} fy={fy}>
        <Semilla x={540} y={1035 + bob - choque * 8} s={5.6} r={rot} brillo={prog(t, tAbr - 0.1, tAbr + 0.6)} id="e2" />
        <path d={ola} fill="url(#lzJugo)" />
        <path d={ola.split(' L1300')[0]} stroke="#F2F79A" strokeWidth={8} fill="none" opacity={0.6} />
        {BURB.map((b, i) => {
          const q = (t * b.v + b.o) % 1;
          const y = lerp(1560, 1140, prog(q, 0, 0.75));
          const lado = b.x < 540 ? -1 : 1, desv = easeOut(prog(q, 0.72, 1)) * 170 * lado;
          const o = prog(q, 0, 0.1) * (1 - prog(q, 0.85, 1));
          return (
            <g key={i} opacity={o * 0.85}>
              <circle cx={b.x + desv + Math.sin(t * 3 + i) * 6} cy={y - prog(q, 0.72, 1) * 30} r={b.r} fill="#F6FFC8" opacity={0.35} />
              <circle cx={b.x + desv - b.r * 0.3 + Math.sin(t * 3 + i) * 6} cy={y - prog(q, 0.72, 1) * 30 - b.r * 0.3} r={b.r * 0.3} fill="#FFFFFF" opacity={0.8} />
            </g>
          );
        })}
        {choque > 0 ? <ellipse cx={540} cy={1095} rx={240 + (1 - choque) * 120} ry={40 + (1 - choque) * 20} fill="none" stroke="#F6FFC8" strokeWidth={8} opacity={choque * 0.7} /> : null}
      </Cam>
    </>
  );
};

// e3 · Molerla: montón de linaza molida sobre un plato; las semillas que caen se deshacen en polvo; resplandor dorado
const CAIDAS = Array.from({length: 11}, (_, i) => ({t0: 0.05 + i * 0.3, x: 430 + rnd(i, 141) * 220, r: rnd(i, 142) * 360}));
const EscMolerla: React.FC<E> = ({t, d, c}) => {
  const tSuel = c('suelta');
  const crece = lerp(0.88, 1.04, ease(prog(t, 0, d)));
  const luz = ease(prog(t, tSuel - 0.1, tSuel + 0.5));
  const z = lerp(1.0, 1.08, ease(prog(t, 0, d)));
  const cimaY = (x: number) => 1235 - 196 * crece * Math.sqrt(Math.max(0, 1 - Math.pow((x - 540) / (262 * crece), 2)));
  return (
    <>
      <LzDefs />
      <FondoA t={t} />
      <Cam z={z} fx={540} fy={1060}>
        <Mesa />
        <Plato x={540} y={1262} s={1.05} />
        {luz > 0 ? <circle cx={540} cy={1100} r={lerp(150, 520, luz)} fill="url(#lzOro)" opacity={luz * (0.85 + 0.15 * Math.sin(t * 3))} /> : null}
        <Molida x={540} y={1238} s={crece} t={t} brilla={luz * 0.6} />
        {CAIDAS.map((s, i) => {
          const y1 = cimaY(s.x) + 8, q = prog(t, s.t0, s.t0 + 0.55);
          const pant = 960 + (lerp(520, y1, easeIn(q)) - 1060) * z;
          if (q <= 0 || q >= 1) return null;
          return <Semilla key={i} x={s.x} y={lerp(520, y1, easeIn(q))} s={0.75} r={s.r + q * 300} o={prog(pant, 405, 470)} />;
        })}
        {CAIDAS.map((s, i) => {
          const k = prog(t, s.t0 + 0.55, s.t0 + 1.15);
          if (k <= 0 || k >= 1) return null;
          const y1 = cimaY(s.x) + 4;
          return (
            <g key={`p${i}`}>
              {Array.from({length: 12}, (_, j) => {
                const a = Math.PI * (1.05 + (j / 11) * 0.9), dist = easeOut(k) * (50 + rnd(j + i * 12, 143) * 70);
                return <circle key={j} cx={s.x + Math.cos(a) * dist} cy={y1 + Math.sin(a) * dist * 0.7 + k * k * 40} r={(4 + rnd(j, 144) * 5) * (1 - k * 0.5)} fill={j % 3 ? '#F3C676' : '#A9682C'} opacity={1 - k} />;
              })}
            </g>
          );
        })}
        {luz > 0 ? Array.from({length: 10}, (_, i) => {
          const q = (t * 0.5 + rnd(i, 145)) % 1;
          return <circle key={i} cx={360 + rnd(i, 146) * 360 + Math.sin(t * 2 + i) * 10} cy={1080 - q * 380} r={4 + rnd(i, 147) * 5} fill="#FFF1B8" opacity={luz * campana(q) * 0.9} />;
        }) : null}
      </Cam>
    </>
  );
};

// e4 · Omega 3: el montón a la izquierda; un tubo de vidrio se llena de aceite dorado gota a gota hasta la marca
const TUBO = {x: 760, y0: 690, y1: 1250, w: 150};
const EscOmega: React.FC<E> = ({t, d, c}) => {
  const tGr = c('gramo'), tDia = c('día');
  const marca = 0.78;
  const nivel = marca * ease(prog(t, 0.5, tDia));
  const llego = ease(prog(t, tDia - 0.1, tDia + 0.4));
  const alto = TUBO.y1 - TUBO.y0, yN = TUBO.y1 - 30 - (alto - 40) * nivel;
  const z = lerp(1.0, 1.13, ease(prog(t, 0, d)));
  const fy = lerp(1000, 1030, ease(prog(t, 0, d)));
  return (
    <>
      <LzDefs />
      <FondoA t={t} />
      <Cam z={z} fx={lerp(520, 620, ease(prog(t, 0, d)))} fy={fy}>
        <Mesa />
        <Plato x={320} y={1265} s={0.62} />
        <Molida x={320} y={1250} s={0.74} t={t} brilla={0.15 + 0.1 * Math.sin(t * 2)} />
        <Sombra x={TUBO.x + 12} y={TUBO.y1 + 6} rx={130} ry={22} />
        <circle cx={TUBO.x} cy={yN + 40} r={240} fill="url(#lzOro)" opacity={llego * 0.75} />
        <clipPath id="lzClTubo"><rect x={TUBO.x - TUBO.w / 2 + 10} y={TUBO.y0} width={TUBO.w - 20} height={alto - 20} rx={(TUBO.w - 20) / 2} /></clipPath>
        <rect x={TUBO.x - TUBO.w / 2} y={TUBO.y0 - 10} width={TUBO.w} height={alto} rx={TUBO.w / 2} fill="#FFFFFF" opacity={0.25} />
        <g clipPath="url(#lzClTubo)">
          <rect x={TUBO.x - 80} y={yN} width={160} height={alto} fill="url(#lzAceite)" />
          <ellipse cx={TUBO.x} cy={yN} rx={65} ry={10 + Math.sin(t * 3) * 2} fill="#FFF0A8" opacity={0.85} />
          {Array.from({length: 6}, (_, i) => { const q = (t * 0.4 + rnd(i, 151)) % 1; const yy = lerp(TUBO.y1 - 40, yN + 20, q); return yy > yN + 10 ? <circle key={i} cx={TUBO.x - 40 + rnd(i, 152) * 80} cy={yy} r={4 + rnd(i, 153) * 4} fill="#FFF6C8" opacity={0.6} /> : null; })}
        </g>
        <rect x={TUBO.x - TUBO.w / 2} y={TUBO.y0 - 10} width={TUBO.w} height={alto} rx={TUBO.w / 2} fill="url(#lzVidrio)" />
        <rect x={TUBO.x - 52} y={TUBO.y0 + 40} width={16} height={alto - 120} rx={8} fill="#FFFFFF" opacity={0.55} />
        <ellipse cx={TUBO.x} cy={TUBO.y0 - 4} rx={TUBO.w / 2 - 4} ry={14} fill="#FFFFFF" opacity={0.35} />
        {(() => { const ym = TUBO.y1 - 30 - (alto - 40) * marca; return <g><rect x={TUBO.x + 20} y={ym - 4} width={58} height={8} rx={4} fill="#FFFFFF" opacity={0.9} /><rect x={TUBO.x + 20} y={ym - 4} width={58} height={8} rx={4} fill="#F2B544" opacity={llego} /></g>; })()}
        {Array.from({length: 16}, (_, i) => {
          const t0 = 0.5 + i * 0.36, q = prog(t, t0, t0 + 0.4);
          if (q <= 0 || q >= 1 || t0 > tDia) return null;
          const y = lerp(TUBO.y0 - 40, yN, easeIn(q));
          return <path key={i} d="M0 -26 C10 -10 16 0 16 8 C16 18 8 24 0 24 C-8 24 -16 18 -16 8 C-16 0 -10 -10 0 -26 Z" transform={`translate(${TUBO.x} ${y}) scale(${0.9 + 0.2 * q})`} fill="#FFD35A" opacity={prog(q, 0, 0.15)} />;
        })}
        {[0, 1, 2].map((i) => { const q = golpe(t, tDia + i * 0.12, 0.6); return q > 0 ? <circle key={i} cx={TUBO.x} cy={yN} r={80 + (1 - q) * 120} fill="none" stroke="#FFE9A0" strokeWidth={6} opacity={q * 0.8} /> : null; })}
      </Cam>
      {(() => { const k = easeOut(prog(t, tGr - 0.05, tGr + 0.4)); return k > 0 ? <g opacity={k} transform={`translate(0 ${(1 - k) * 20})`}><Txt x={540} y={548} s={80} c={TINTA}>≈ 1,6 g de omega-3</Txt></g> : null; })()}
      <Fuente x={540} y={1490} texto="USDA FoodData Central · NIH" k={prog(t, tGr + 0.3, tGr + 0.6)} />
    </>
  );
};

// e5 · Gel: vaso de agua; cae linaza molida; el agua se vuelve ámbar espesa y una cucharilla levanta un hilo; corte al intestino
const VASO = 'M-170 -260 L170 -260 L148 240 C146 262 130 272 110 272 L-110 272 C-130 272 -146 262 -148 240 Z';
const EscGel: React.FC<E> = ({t, d, c}) => {
  const tAgua = c('agua'), tGel = c('gel'), tInt = c('intestino');
  const vierte = ease(prog(t, tAgua - 0.25, tAgua + 0.2)) * (1 - ease(prog(t, tGel - 0.2, tGel + 0.2)));
  const gel = ease(prog(t, tGel - 0.15, tGel + 0.6));
  const sube = ease(prog(t, tGel + 0.2, tInt - 0.1));
  const corte = ease(prog(t, tInt - 0.2, tInt + 0.15));
  const z = lerp(1.0, 1.08, ease(prog(t, 0, tInt))) * lerp(1, 1.4, easeIn(prog(t, tInt - 0.25, tInt + 0.1)));
  const fy = 1010;
  const sup = -170;
  const ola = `M-180 ${sup} ` + Array.from({length: 13}, (_, i) => `L${-180 + i * 30} ${(sup + Math.sin(t * lerp(3, 1.2, gel) + i * 0.8) * lerp(7, 3, gel)).toFixed(1)}`).join(' ') + ' L180 300 L-180 300 Z';
  const cuX = 60, cuY = lerp(40, -250, sube);
  return (
    <>
      <LzDefs />
      <FondoA t={t} />
      <Cam z={z} fx={540} fy={fy}>
        <Mesa />
        <g transform="translate(540 990)">
          <Sombra x={10} y={276} rx={230} ry={30} />
          <clipPath id="lzClVaso"><path d={VASO} transform="translate(0 0) scale(0.94)" /></clipPath>
          <path d={VASO} fill="#FFFFFF" opacity={0.3} />
          <g clipPath="url(#lzClVaso)">
            <path d={ola} fill="url(#lzAgua)" />
            <path d={ola} fill="url(#lzGel)" opacity={gel} />
            {Array.from({length: 26}, (_, i) => {
              const k = prog(t, tAgua + i * 0.03, tAgua + 0.6 + i * 0.03);
              return k > 0 ? <circle key={i} cx={-130 + rnd(i, 161) * 260 + Math.sin(t + i) * 6} cy={lerp(sup + 10, -120 + rnd(i, 162) * 370, easeOut(k)) - gel * 0} r={3 + rnd(i, 163) * 4} fill={i % 3 ? '#E0A855' : '#8E5424'} opacity={0.8 * (1 - gel * 0.6)} /> : null;
            })}
            {gel > 0 ? Array.from({length: 7}, (_, i) => { const q = (t * 0.18 + rnd(i, 164)) % 1; return <circle key={i} cx={-110 + rnd(i, 165) * 220} cy={lerp(250, sup + 20, q)} r={6 + rnd(i, 166) * 6} fill="#FFE6A8" opacity={gel * 0.5 * campana(q)} />; }) : null}
          </g>
          {sube > 0 ? (
            <g>
              <path d={`M${cuX - 6} ${cuY + 40} C${cuX - 14 + Math.sin(t * 2) * 6} ${lerp(cuY + 40, sup, 0.5)} ${cuX - 30} ${sup - 10} ${cuX - 40} ${sup + 2} L${cuX + 20} ${sup + 2} C${cuX + 10} ${sup - 10} ${cuX + 8 + Math.sin(t * 2) * 6} ${lerp(cuY + 40, sup, 0.5)} ${cuX + 6} ${cuY + 40} Z`} fill="url(#lzGel)" opacity={clamp(sube * 3) * (1 - prog(sube, 0.92, 1))} />
              <g transform={`translate(${cuX} ${cuY}) rotate(12)`}>
                <rect x={-9} y={-210} width={18} height={220} rx={9} fill="url(#lzMetal)" />
                <ellipse cx={0} cy={36} rx={34} ry={52} fill="url(#lzMetal)" />
                <ellipse cx={0} cy={44} rx={26} ry={38} fill="url(#lzGel)" />
                <ellipse cx={-8} cy={26} rx={7} ry={16} fill="#FFFFFF" opacity={0.6} />
              </g>
            </g>
          ) : null}
          <path d={VASO} fill="url(#lzVidrio)" />
          <path d="M-150 -230 L-130 220" stroke="#FFFFFF" strokeWidth={14} strokeLinecap="round" opacity={0.55} />
          <ellipse cy={-260} rx={170} ry={18} fill="none" stroke="#FFFFFF" strokeWidth={6} opacity={0.6} />
        </g>
        {vierte > 0 ? (
          <g opacity={vierte}>
            <g transform={`translate(${lerp(250, 330, vierte)} ${lerp(560, 640, vierte)}) rotate(${lerp(-10, 28, vierte)}) scale(0.48) scale(-1 1)`}>
              <path d="M150 -26 C330 -36 560 -26 760 -8 C776 -6 778 24 762 28 C560 42 330 42 150 36 Z" fill="url(#lzMango)" />
              <ellipse rx={212} ry={142} fill="url(#lzCuch)" />
              <ellipse cy={-10} rx={186} ry={118} fill="#C58A47" />
              <ellipse cy={-20} rx={150} ry={80} fill="url(#lzMol)" />
            </g>
            {Array.from({length: 22}, (_, i) => { const q = (t * 1.6 + rnd(i, 167)) % 1; return <circle key={i} cx={lerp(420, 520, q) + Math.sin(i + t * 4) * 10} cy={lerp(680, 830, q)} r={3 + rnd(i, 168) * 4} fill={i % 3 ? '#E8B060' : '#9A5E28'} opacity={0.9} />; })}
          </g>
        ) : null}
      </Cam>
      {corte > 0 ? (
        <g opacity={corte}>
          <FondoB t={t} />
          <Cam z={lerp(1.15, 1.02, easeOut(prog(t, tInt - 0.2, d)))} fx={540} fy={930}>
            <Intestino t={t * 1.6} ondas={0.95} />
          </Cam>
        </g>
      ) : null}
    </>
  );
};

// e6 · Lignanos: una semilla grande; de su cáscara salen gotas verde menta que la rodean como un anillo
const GOTAS = Array.from({length: 16}, (_, i) => ({a0: (i / 16) * Math.PI * 2, d: 0.04 * i, s: 0.8 + rnd(i, 171) * 0.5}));
const EscLignanos: React.FC<E> = ({t, d, c}) => {
  const tL = c('lignanos');
  const giro = -18 + Math.sin(t * 0.7) * 6;
  const z = lerp(1.18, 1.0, ease(prog(t, 0, d)));
  const anillo = (front: boolean) => GOTAS.map((g, i) => {
    const k = easeOut(prog(t, tL + g.d - 0.1, tL + g.d + 0.8));
    if (k <= 0) return null;
    const a = g.a0 + (t - tL) * 0.55;
    const ox = Math.cos(a) * 400, oy = Math.sin(a) * 140;
    const delante = Math.sin(a) > 0;
    if (delante !== front) return null;
    const sx = lerp(Math.cos(g.a0) * 150, ox, k), sy = lerp(Math.sin(g.a0) * 50, oy, k);
    const prof = 0.8 + 0.25 * Math.sin(a);
    return (
      <g key={i} transform={`rotate(-14) translate(${sx} ${sy}) scale(${g.s * prof * k * 1.55})`} opacity={front ? 1 : 0.75}>
        <circle r={46} fill="url(#lzHaloC)" />
        <path d="M0 -26 C10 -10 16 0 16 8 C16 18 8 24 0 24 C-8 24 -16 18 -16 8 C-16 0 -10 -10 0 -26 Z" transform={`rotate(${(a * 180) / Math.PI + 90})`} fill="url(#lzMenta)" />
        <circle cx={-5} cy={-2} r={4} fill="#FFFFFF" opacity={0.9} />
      </g>
    );
  });
  return (
    <>
      <LzDefs />
      <FondoC t={t} />
      <Cam z={z} fx={540 + Math.sin(t * 0.6) * 20} fy={980} rot={Math.sin(t * 0.5) * 3}>
        <g transform="translate(540 990)">
          {anillo(false)}
          <circle r={330} fill="url(#lzHaloC)" opacity={0.5 + 0.5 * prog(t, tL, tL + 0.6)} />
          <Semilla x={0} y={Math.sin(t * 1.2) * 10} s={4.6} r={giro} brillo={prog(t, tL - 0.2, tL + 0.5)} id="e6" />
          {anillo(true)}
        </g>
      </Cam>
    </>
  );
};

// e7 · El ensayo: cuatro cucharitas arriba; manómetro sin cifras cuya aguja baja de la zona roja a la verde
const pAng = (r: number, a: number) => ({x: r * Math.sin((a * Math.PI) / 180), y: -r * Math.cos((a * Math.PI) / 180)});
const arco = (r: number, a0: number, a1: number) => { const p = pAng(r, a0), q = pAng(r, a1); return `M${p.x.toFixed(1)} ${p.y.toFixed(1)} A${r} ${r} 0 ${a1 - a0 > 180 ? 1 : 0} 1 ${q.x.toFixed(1)} ${q.y.toFixed(1)}`; };
const EscEnsayo: React.FC<E> = ({t, d, c}) => {
  const tTr = c('treinta'), tCu = c('cuatro'), tBaj = c('bajaron');
  const baja = ease(prog(t, tBaj - 0.1, tBaj + 1.9));
  const aguja = lerp(84, -64, baja) - prog(t, tBaj + 1.9, d) * 10 + Math.sin(t * 6) * lerp(2.2, 0.8, baja);
  const z = lerp(1.0, 1.12, ease(prog(t, 0, d)));
  const zona = baja > 0.6 ? 1 : 0;
  return (
    <>
      <LzDefs />
      <FondoD t={t} />
      <Cam z={z} fx={540} fy={lerp(980, 1020, ease(prog(t, 0, d)))}>
        {[0, 1, 2, 3].map((i) => {
          const k = easeOut(prog(t, tCu - 0.1 + i * 0.13, tCu + 0.3 + i * 0.13));
          return k > 0 ? (
            <g key={i} transform={`translate(${255 + i * 190} ${lerp(500, 560, k) + Math.sin(t * 1.5 + i) * 4})`} opacity={k}>
              <Sombra x={30} y={46} rx={70} ry={10} o={0.5} />
              <Cuchara x={0} y={0} s={0.25} r={32} />
            </g>
          ) : null;
        })}
        <g transform="translate(540 1010)">
          <circle r={360} fill="url(#lzLuz)" opacity={0.35} />
          <ellipse cx={14} cy={330} rx={250} ry={30} fill="#3C6E93" opacity={0.15} />
          <circle r={300} fill="url(#lzMetal)" />
          <circle r={286} fill="#DCE3E8" />
          <circle r={266} fill="url(#lzEsfera)" />
          <path d={arco(218, -120, -22)} stroke="#58C08A" strokeWidth={40} fill="none" />
          <path d={arco(218, -20, 38)} stroke="#F4C64E" strokeWidth={40} fill="none" />
          <path d={arco(218, 40, 120)} stroke="#EC6A5C" strokeWidth={40} fill="none" />
          <path d={arco(218, -120, -22)} stroke="#B8F0CF" strokeWidth={40} fill="none" opacity={zona * (0.4 + 0.3 * Math.sin(t * 4))} />
          {Array.from({length: 25}, (_, i) => { const a = -120 + i * 10, p = pAng(180, a), q = pAng(i % 2 ? 166 : 156, a); return <line key={i} x1={p.x} y1={p.y} x2={q.x} y2={q.y} stroke="#8C99A3" strokeWidth={i % 2 ? 4 : 7} strokeLinecap="round" opacity={0.7} />; })}
          <g transform={`rotate(${aguja})`}>
            <path d="M-13 30 L-4 -205 L4 -205 L13 30 Z" fill="#3B4A57" />
            <path d="M-3 20 L-1.5 -195 L1.5 -195 L3 20 Z" fill="#FFFFFF" opacity={0.35} />
          </g>
          <circle r={34} fill="url(#lzMetal)" />
          <circle cx={-8} cy={-8} r={10} fill="#FFFFFF" opacity={0.7} />
          <path d="M-210 -150 C-120 -250 120 -250 210 -150" stroke="#FFFFFF" strokeWidth={14} fill="none" opacity={0.45} strokeLinecap="round" />
        </g>
      </Cam>
      {(() => { const k = easeOut(prog(t, tTr - 0.05, tTr + 0.4)); return k > 0 ? <g opacity={k} transform={`translate(0 ${(1 - k) * 20})`}><Txt x={540} y={1440} s={74} c="#21486A">30 g al día · 6 meses</Txt></g> : null; })()}
      <Fuente x={540} y={1515} texto="Rodriguez-Leyva et al., Hypertension, 2013" k={prog(t, tTr + 0.3, tTr + 0.6)} />
    </>
  );
};

// e8 · El truco: mortero de piedra con semillas; al decir «molida» el mazo baja, gira y todo se vuelve polvo dorado
const SEM_MORT = Array.from({length: 40}, (_, i) => ({x: (rnd(i, 181) * 2 - 1) * 220, y: -150 + (rnd(i, 182) * 2 - 1) * 34, r: rnd(i, 183) * 360})).sort((a, b) => a.y - b.y);
const EscMortero: React.FC<E> = ({t, d, c}) => {
  const tLin = c('linaza'), tMol = c('molida');
  const baja = ease(prog(t, tMol - 0.45, tMol + 0.05));
  const muele = prog(t, tMol, d);
  const polvo = ease(prog(t, tMol + 0.05, tMol + 0.45));
  const destello = campana(prog(t, tMol + 0.15, d));
  const giro = muele * Math.PI * 2.5;
  const mx = 540 + Math.sin(giro) * 70 * clamp(muele * 4), my = lerp(720, 860, baja) + Math.sin(t * 1.4) * 10 * (1 - baja) + Math.cos(giro) * 14 * clamp(muele * 4);
  const z = lerp(1.0, 1.12, ease(prog(t, 0, d)));
  return (
    <>
      <LzDefs />
      <FondoA t={t} />
      <Cam z={z} fx={540} fy={lerp(1000, 1040, prog(t, 0, d))}>
        <Mesa />
        <g transform="translate(540 1110)">
          <Sombra x={16} y={172} rx={360} ry={40} />
          <path d="M-310 -150 C-310 70 -180 178 0 178 C180 178 310 70 310 -150 Z" fill="url(#lzPiedra)" />
          <ellipse cy={168} rx={150} ry={20} fill="#7C7268" opacity={0.6} />
          <ellipse cy={-150} rx={310} ry={64} fill="#CFC7BC" />
          <ellipse cy={-146} rx={272} ry={50} fill="url(#lzPiedraIn)" />
          <clipPath id="lzClMort"><ellipse cy={-146} rx={270} ry={50} /></clipPath>
          <g clipPath="url(#lzClMort)">
            <g opacity={1 - polvo}>{SEM_MORT.map((s, i) => <Semilla key={i} x={s.x + Math.sin(t * 2 + i) * 2} y={s.y + 10} s={0.62} r={s.r + giro * 20 * (i % 2 ? 1 : -1)} />)}</g>
            <ellipse cy={-140} rx={262} ry={44} fill="url(#lzMol)" opacity={polvo} />
            {polvo > 0 ? GRANITOS.slice(0, 60).map((g, i) => <circle key={i} cx={g.x} cy={-150 + (g.y / 190) * 40 + 20} r={g.r * 0.8} fill={g.c} opacity={g.o * polvo} />) : null}
          </g>
          <path d="M-290 -110 C-280 0 -200 90 -100 130" stroke="#FFFFFF" strokeWidth={16} fill="none" opacity={0.25} strokeLinecap="round" />
        </g>
        {Array.from({length: 5}, (_, i) => {
          const t0 = tLin - 0.2 + i * 0.12, q = prog(t, t0, t0 + 0.5);
          return q > 0 && q < 1 ? <Semilla key={i} x={460 + i * 40} y={lerp(560, 960, easeIn(q))} s={0.7} r={q * 400 + i * 50} o={prog(960 + (lerp(560, 960, easeIn(q)) - 1000) * z, 405, 470)} /> : null;
        })}
        {destello > 0 ? <circle cx={540} cy={960} r={200 + destello * 260} fill="url(#lzOro)" opacity={destello * 0.6} /> : null}
        <g transform={`translate(${mx} ${my}) rotate(${lerp(24, 10, baja) + Math.sin(giro) * 8})`}>
          <path d="M-32 -250 C-38 -190 -44 -100 -62 -20 C-70 30 -40 70 0 70 C40 70 70 30 62 -20 C44 -100 38 -190 32 -250 C28 -270 -28 -270 -32 -250 Z" fill="url(#lzPiedra)" />
          <path d="M-18 -240 C-24 -160 -30 -90 -44 -10" stroke="#FFFFFF" strokeWidth={10} fill="none" opacity={0.35} strokeLinecap="round" />
        </g>
        {polvo > 0 ? Array.from({length: 18}, (_, i) => {
          const q = prog(t, tMol + 0.05 + rnd(i, 184) * 0.2, tMol + 0.7 + rnd(i, 184) * 0.2), a = -Math.PI * (0.1 + rnd(i, 185) * 0.8);
          return q > 0 && q < 1 ? <circle key={i} cx={540 + Math.cos(a) * easeOut(q) * 260} cy={960 + Math.sin(a) * easeOut(q) * 150} r={5 + rnd(i, 186) * 6} fill={i % 3 ? '#F6CD7E' : '#FFF2C2'} opacity={1 - q} /> : null;
        }) : null}
      </Cam>
    </>
  );
};

// e9 · Regla: frasco de vidrio con linaza molida; la tapa baja y se enrosca; una luz fría lo envuelve y sale escarcha
const CRISTAL = 'M0 -9 L2 -2 L9 0 L2 2 L0 9 L-2 2 L-9 0 L-2 -2 Z';
const ESCARCHA = Array.from({length: 26}, (_, i) => {
  const lado = i % 2 ? 1 : -1, y = -190 + rnd(i, 191) * 400;
  return {x: lado * (150 - rnd(i, 192) * 60), y, s: 0.8 + rnd(i, 193) * 1.2, r: rnd(i, 194) * 45, t0: rnd(i, 195) * 0.9};
});
const EscFrasco: React.FC<E> = ({t, d, c}) => {
  const tFrio = c('frío'), tCer = c('cerrada');
  const frio = ease(prog(t, tFrio - 0.1, tFrio + 0.8));
  const llega = ease(prog(t, 0, tCer - 0.05));
  const enrosca = prog(t, tCer - 0.05, tCer + 0.6);
  const tapaY = lerp(-460, -258, llega) + golpe(t, tCer - 0.05, 0.25) * 4;
  const tapaR = lerp(9, 0, llega);
  const z = lerp(1.0, 1.18, ease(prog(t, 0, d)));
  const nivel = -110;
  return (
    <>
      <LzDefs />
      <FondoA t={t} frio={frio * 0.85} />
      <Cam z={z} fx={540} fy={1000}>
        <Mesa frio={frio} />
        <circle cx={540} cy={1000} r={lerp(300, 520, frio)} fill="url(#lzFrio)" opacity={frio} />
        <g transform="translate(540 1030)">
          <Sombra x={12} y={232} rx={240} ry={30} />
          <rect x={-180} y={-230} width={360} height={460} rx={56} fill="#FFFFFF" opacity={0.3} />
          <clipPath id="lzClFr"><rect x={-166} y={-216} width={332} height={432} rx={46} /></clipPath>
          <g clipPath="url(#lzClFr)">
            <path d={`M-170 ${nivel} C-100 ${nivel - 30} 100 ${nivel - 30} 170 ${nivel} L170 240 L-170 240 Z`} fill="url(#lzMol)" />
            {GRANITOS.slice(0, 110).map((g, i) => <circle key={i} cx={g.x * 0.62} cy={nivel + 20 + (-g.y / 190) * 300} r={g.r} fill={g.c} opacity={g.o} />)}
            <rect x={-170} y={-230} width={340} height={480} fill="#DDF2FF" opacity={frio * 0.25} />
          </g>
          <rect x={-180} y={-230} width={360} height={460} rx={56} fill="url(#lzVidrio)" />
          <rect x={-150} y={-180} width={22} height={360} rx={11} fill="#FFFFFF" opacity={0.6} />
          <rect x={-170} y={-246} width={340} height={30} rx={12} fill="#FFFFFF" opacity={0.45} />
          {frio > 0 ? (
            <g>
              <rect x={-180} y={-230} width={360} height={460} rx={56} fill="none" stroke="#FFFFFF" strokeWidth={26} opacity={frio * 0.45} />
              {ESCARCHA.map((e, i) => { const k = ease(prog(t, tFrio + e.t0, tFrio + e.t0 + 0.6)); return k > 0 ? <path key={i} d={CRISTAL} transform={`translate(${e.x} ${e.y}) scale(${e.s * k}) rotate(${e.r + t * 10})`} fill="#FFFFFF" opacity={0.9} /> : null; })}
            </g>
          ) : null}
          <g transform={`translate(0 ${tapaY}) rotate(${tapaR})`}>
            <Sombra x={0} y={40} rx={200} ry={20} o={1 - llega} />
            <rect x={-192} y={-46} width={384} height={70} rx={22} fill="url(#lzTapa)" />
            <clipPath id="lzClTapa"><rect x={-192} y={-46} width={384} height={70} rx={22} /></clipPath>
            <g clipPath="url(#lzClTapa)">{Array.from({length: 16}, (_, i) => { const x = -200 + ((i * 28 + enrosca * 90) % 420); return <rect key={i} x={x} y={-40} width={7} height={58} rx={3} fill="#8E5E14" opacity={0.22} />; })}</g>
            <rect x={-176} y={-40} width={352} height={12} rx={6} fill="#FFF0C0" opacity={0.6} />
            {frio > 0.3 ? <rect x={-192} y={-46} width={384} height={70} rx={22} fill="#E6F6FF" opacity={(frio - 0.3) * 0.35} /> : null}
          </g>
        </g>
        {frio > 0 ? Array.from({length: 14}, (_, i) => { const q = (t * 0.4 + rnd(i, 196)) % 1; return <path key={i} d={CRISTAL} transform={`translate(${200 + rnd(i, 197) * 680 + Math.sin(t + i) * 20} ${lerp(560, 1220, q)}) scale(${1.2 + rnd(i, 198) * 1.4}) rotate(${t * 40 + i * 20})`} fill="#FFFFFF" opacity={frio * campana(q) * 0.9} />; }) : null}
      </Cam>
    </>
  );
};

// ── Iconos de comida real para la pantalla del plan (sin contorno) ──────────────────────
const IcoYogur: React.FC = () => (
  <g>
    <ellipse cy={10} rx={58} ry={14} fill="#E9E1D6" />
    <path d="M-58 0 C-56 40 -30 56 0 56 C30 56 56 40 58 0 Z" fill="#FFFFFF" />
    <ellipse rx={58} ry={14} fill="#FFF8EC" />
    {[[-26, -6, '#D8344A'], [6, -10, '#5B4AA8'], [28, -4, '#D8344A'], [-6, -2, '#F2B544']].map((b, i) => <circle key={i} cx={b[0] as number} cy={b[1] as number} r={10} fill={b[2] as string} />)}
    {[-40, -12, 18, 40].map((x, i) => <ellipse key={i} cx={x} cy={4 - (i % 2) * 6} rx={5} ry={2.6} fill="#8A3A16" />)}
  </g>
);
const IcoPollo: React.FC = () => (
  <g>
    <ellipse rx={62} ry={50} fill="#F4F1EA" />
    <ellipse cx={-18} cy={10} rx={30} ry={22} fill="#FFFDF6" />
    <path d="M6 -26 C30 -36 52 -16 44 4 C38 18 16 20 6 8 C0 0 -4 -18 6 -26 Z" fill="#C9813C" />
    <ellipse cx={22} cy={-14} rx={10} ry={5} fill="#F0C084" opacity={0.8} />
    <circle cx={-30} cy={-20} r={11} fill="#4FA35E" /><circle cx={-12} cy={-28} r={9} fill="#5DB86C" /><circle cx={20} cy={26} r={9} fill="#E0753A" />
  </g>
);
const IcoTortilla: React.FC = () => (
  <g>
    <ellipse rx={62} ry={50} fill="#F4F1EA" />
    <path d="M-44 6 C-44 -26 -14 -38 10 -34 C34 -30 46 -10 40 10 C30 30 -38 32 -44 6 Z" fill="#F6C94A" />
    <ellipse cx={-10} cy={-16} rx={16} ry={6} fill="#FFF1A8" opacity={0.8} />
    <path d="M18 18 C30 6 46 10 50 22 C40 32 24 32 18 18 Z" fill="#5DB86C" /><path d="M-20 24 C-10 14 6 18 8 28 C-2 36 -16 34 -20 24 Z" fill="#7BCB6E" />
  </g>
);

// e10 · Puente: el móvil grande y centrado con el plan de la semana; las comidas aparecen al decir «plan»
const EscPlan: React.FC<E> = ({t, d, c}) => {
  const tPlan = c('plan'), tCal = c('Caluru');
  const z = lerp(1.0, 1.05, ease(prog(t, 0, d)));
  return (
    <>
      <LzDefs />
      <FondoA t={t} />
      <Cam z={z} fx={540} fy={lerp(990, 1010, prog(t, 0, d))}>
        <Mesa />
        <Sombra x={560} y={MESA_Y + 280} rx={380} ry={40} />
        <circle cx={540} cy={1000} r={520} fill="url(#lzOro)" opacity={0.25 + 0.3 * golpe(t, tCal, 0.9)} />
        <Movil id="lzMv" x={540} y={1010} s={0.88} r={lerp(-2.5, 0, ease(prog(t, 0, 1.2))) + Math.sin(t * 0.8) * 0.6} entra={lerp(0.95, 1, easeOut(prog(t, 0, 0.6)))} seccion="Plan" latido={golpe(t, tCal, 0.5)}>
          {t < tPlan + 0.6 ? [0, 1, 2].map((i) => (
            <g key={i} opacity={1 - prog(t, tPlan + 0.1 + i * 0.16, tPlan + 0.4 + i * 0.16)}>
              <rect x={-322} y={-210 + i * 186} width={644} height={166} rx={34} fill="#EDE6D8" />
              <circle cx={-236} cy={-127 + i * 186} r={56} fill="#E2D9C8" />
              <rect x={-152} y={-150 + i * 186} width={360} height={30} rx={15} fill="#E2D9C8" />
              <rect x={-152} y={-100 + i * 186} width={220} height={24} rx={12} fill="#E2D9C8" />
              <rect x={lerp(-420, 300, (t * 0.6 + i * 0.15) % 1)} y={-210 + i * 186} width={120} height={166} fill="url(#lzBarre)" opacity={0.5} />
            </g>
          )) : null}
          <PantallaPlan t={t} tDias={0.05} tFilas={tPlan - 0.05} hoy={2} recorre={t < tPlan} filas={[
            {titulo: 'Yogur con fruta', sub: 'y semillas', icono: <IcoYogur />},
            {titulo: 'Pollo con arroz', sub: 'y verduras', icono: <IcoPollo />},
            {titulo: 'Tortilla con ensalada', icono: <IcoTortilla />},
          ]} />
        </Movil>
      </Cam>
    </>
  );
};

// e11 · CTA: «APP» grande en el comentario desde el primer cuadro; llega Caluru; el último medio segundo vuelve la cuchara
const Avatar: React.FC = () => (
  <g>
    <Semilla x={-14} y={-14} s={0.7} r={-30} />
    <Semilla x={18} y={6} s={0.7} r={20} />
    <Semilla x={-10} y={24} s={0.6} r={-5} />
  </g>
);
const EscCTA: React.FC<E> = ({t, d, c, f}) => {
  const tCom = c('comenta'), tApp = c('APP'), tEnv = c('envío');
  const adelanto = 0.45;
  const bucle = ease(prog(t, d - 0.5, d - 0.12));
  return (
    <>
      <LzDefs />
      <FondoA t={t} />
      <Cam z={lerp(1.0, 1.04, prog(t, 0, d))} fx={540} fy={980}>
        <Mesa />
        <Lluvia t={t} z={1} fy={980} n={10} parte={0} vel={0.7} />
      </Cam>
      <ComentarioAPP t={t + adelanto} tCom={tCom + adelanto} tApp={-1} tEnv={tEnv + adelanto} avatar={<Avatar />} x={540} y={720} s={1.05} tema="claro" acento="#2F9468" cola tarjetaPos={{x: 650, y: 1120}} tarjetaDesde="abajo" />
      <g transform={`translate(215 ${1550 + (1 - easeOut(prog(t, 0, 0.35))) * 300}) scale(0.5)`}>
        <CaluCuerpo frame={f} manoD={{x: 230 + Math.sin(t * 7) * 30, y: -880}} manoI={{x: -150, y: -420}} mira={{x: 0.6, y: -0.6}} boca={t > tEnv ? 'feliz' : 'sonrisa'} cejas={t > tEnv ? 0.7 : 0.2} salto={golpe(t, tEnv + 0.2, 0.35) * 30} />
      </g>
      {t < tApp + 0.6 ? <circle cx={540} cy={720} r={460} fill="url(#lzLuz)" opacity={0.25 * golpe(t, tApp, 0.6)} /> : null}
      {bucle > 0 ? (
        <g opacity={bucle}>
          <PlanoCuchara t={t} yC={860} z={1.0} fy={980} r={-9} />
        </g>
      ) : null}
    </>
  );
};

export const tramos: Tramo[] = [
  {de: 0, a: 0, C: EscCuchara},
  {de: 1, a: 1, C: EscAviso},
  {de: 2, a: 2, C: EscCascara},
  {de: 3, a: 3, C: EscMolerla},
  {de: 4, a: 4, C: EscOmega},
  {de: 5, a: 5, C: EscGel},
  {de: 6, a: 6, C: EscLignanos},
  {de: 7, a: 7, C: EscEnsayo},
  {de: 8, a: 8, C: EscMortero},
  {de: 9, a: 9, C: EscFrasco},
  {de: 10, a: 10, C: EscPlan},
  {de: 11, a: 11, C: EscCTA},
];
