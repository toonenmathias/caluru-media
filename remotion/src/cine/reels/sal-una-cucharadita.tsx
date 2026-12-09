// «La sal de tu día cabe en una cucharadita» — estilo limpio (09-dic): un protagonista por plano, fondo de degradado suave,
// dibujo sin contorno negro, sin caras, casi sin texto, movimiento lento. Los objetos que vuelven: la cucharadita plateada
// (gancho, dato, CTA y bucle), el cubito de sal (macro, pan, sangre) y el agua (sangre, sed, vaso sanguíneo).
import React from 'react';
import {Cam, Fuente, Txt, clamp, ease, easeIn, easeOut, lerp, prog, rnd} from '../base';
import type {E, Tramo} from '../base';
import {Brote, Movil} from '../kit';

// ── Utilidades ──────────────────────────────────────────────────────────────────────────
const campana = (x: number) => Math.sin(Math.PI * clamp(x));
const ACENTO = '#2563A8';
const TINTA = '#2D3E4C';

// ── Degradados propios (prefijo sl) ─────────────────────────────────────────────────────
const SDefs: React.FC = () => (
  <defs>
    <linearGradient id="slFondo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8FBBDD" /><stop offset="0.45" stopColor="#B9D5EB" /><stop offset="1" stopColor="#E9DCC8" /></linearGradient>
    <linearGradient id="slMesa" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#F1E4D0" /><stop offset="0.3" stopColor="#E6D3B7" /><stop offset="1" stopColor="#D3BB98" /></linearGradient>
    <radialGradient id="slLuz" cx="50%" cy="50%" r="50%"><stop offset="0" stopColor="#FFFFFF" stopOpacity="0.75" /><stop offset="1" stopColor="#FFFFFF" stopOpacity="0" /></radialGradient>
    <radialGradient id="slSombra" cx="50%" cy="50%" r="50%"><stop offset="0" stopColor="#34465A" stopOpacity="0.34" /><stop offset="1" stopColor="#34465A" stopOpacity="0" /></radialGradient>
    <linearGradient id="slMetal" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#F4F7F9" /><stop offset="0.45" stopColor="#C3CCD3" /><stop offset="1" stopColor="#7F8B95" /></linearGradient>
    <radialGradient id="slCazo" cx="40%" cy="30%" r="75%"><stop offset="0" stopColor="#FFFFFF" /><stop offset="0.55" stopColor="#CDD6DD" /><stop offset="1" stopColor="#8D99A3" /></radialGradient>
    <radialGradient id="slHueco" cx="62%" cy="72%" r="80%"><stop offset="0" stopColor="#F1F5F8" /><stop offset="0.6" stopColor="#B9C4CD" /><stop offset="1" stopColor="#8995A0" /></radialGradient>
    <radialGradient id="slSal" cx="38%" cy="22%" r="85%"><stop offset="0" stopColor="#FFFFFF" /><stop offset="0.55" stopColor="#F3F7FA" /><stop offset="1" stopColor="#CBD8E3" /></radialGradient>
    <radialGradient id="slMacroF" cx="50%" cy="48%" r="75%"><stop offset="0" stopColor="#DDEBF6" /><stop offset="0.6" stopColor="#97BFE0" /><stop offset="1" stopColor="#5D8FBF" /></radialGradient>
    <radialGradient id="slBrillo" cx="50%" cy="50%" r="50%"><stop offset="0" stopColor="#FFFFFF" stopOpacity="0.95" /><stop offset="0.4" stopColor="#FFFFFF" stopOpacity="0.45" /><stop offset="1" stopColor="#FFFFFF" stopOpacity="0" /></radialGradient>
    <radialGradient id="slCuerpo" cx="50%" cy="48%" r="75%"><stop offset="0" stopColor="#B23A62" /><stop offset="0.55" stopColor="#7A1A3E" /><stop offset="1" stopColor="#3E0A20" /></radialGradient>
    <radialGradient id="slHalo" cx="50%" cy="50%" r="50%"><stop offset="0" stopColor="#FF9EBB" stopOpacity="0.55" /><stop offset="1" stopColor="#FF9EBB" stopOpacity="0" /></radialGradient>
    <radialGradient id="slGota" cx="35%" cy="62%" r="70%"><stop offset="0" stopColor="#FFFFFF" /><stop offset="0.3" stopColor="#A6DBFF" /><stop offset="1" stopColor="#2E7CC6" /></radialGradient>
    <linearGradient id="slAgua" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#D5F0FF" stopOpacity="0.9" /><stop offset="0.5" stopColor="#8CC8F0" stopOpacity="0.85" /><stop offset="1" stopColor="#4A93D0" stopOpacity="0.9" /></linearGradient>
    <linearGradient id="slVidrio" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#FFFFFF" stopOpacity="0.55" /><stop offset="0.25" stopColor="#FFFFFF" stopOpacity="0.12" /><stop offset="0.8" stopColor="#FFFFFF" stopOpacity="0.08" /><stop offset="1" stopColor="#FFFFFF" stopOpacity="0.4" /></linearGradient>
    <linearGradient id="slPared" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFB3C7" /><stop offset="0.5" stopColor="#E0668C" /><stop offset="1" stopColor="#B23A62" /></linearGradient>
    <linearGradient id="slParedB" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#B23A62" /><stop offset="0.5" stopColor="#E0668C" /><stop offset="1" stopColor="#FFB3C7" /></linearGradient>
    <linearGradient id="slLuzVaso" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#5E0F2C" /><stop offset="0.5" stopColor="#8E1F45" /><stop offset="1" stopColor="#5E0F2C" /></linearGradient>
    <radialGradient id="slMiga" cx="50%" cy="45%" r="80%"><stop offset="0" stopColor="#FFF6E2" /><stop offset="0.65" stopColor="#F7E5C0" /><stop offset="1" stopColor="#EBD09C" /></radialGradient>
    <radialGradient id="slPoro" cx="45%" cy="40%" r="60%"><stop offset="0" stopColor="#C99F5C" /><stop offset="0.7" stopColor="#DDBB80" /><stop offset="1" stopColor="#EED6A6" /></radialGradient>
    <linearGradient id="slCorteza" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#DFA35E" /><stop offset="0.5" stopColor="#C07E3D" /><stop offset="1" stopColor="#9C5F28" /></linearGradient>
    <radialGradient id="slSopa" cx="42%" cy="35%" r="75%"><stop offset="0" stopColor="#FFDC8E" /><stop offset="0.6" stopColor="#F4B04E" /><stop offset="1" stopColor="#D98A2B" /></radialGradient>
    <linearGradient id="slPlato" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFFFFF" /><stop offset="1" stopColor="#E4DCD0" /></linearGradient>
    <radialGradient id="slSarten" cx="45%" cy="40%" r="70%"><stop offset="0" stopColor="#535A61" /><stop offset="1" stopColor="#262A2F" /></radialGradient>
    <linearGradient id="slMadera" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#E7BB86" /><stop offset="0.5" stopColor="#D29F63" /><stop offset="1" stopColor="#B07A42" /></linearGradient>
    <radialGradient id="slTomate" cx="38%" cy="32%" r="75%"><stop offset="0" stopColor="#FF9A80" /><stop offset="0.55" stopColor="#E8402A" /><stop offset="1" stopColor="#A92414" /></radialGradient>
    <radialGradient id="slHuevo" cx="38%" cy="30%" r="78%"><stop offset="0" stopColor="#FFFFFF" /><stop offset="0.6" stopColor="#F6EBDA" /><stop offset="1" stopColor="#D8C3A2" /></radialGradient>
    <radialGradient id="slPapa" cx="38%" cy="28%" r="78%"><stop offset="0" stopColor="#F0C690" /><stop offset="0.55" stopColor="#CD9056" /><stop offset="1" stopColor="#8F5628" /></radialGradient>
    <linearGradient id="slHoja" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#7FCB6A" /><stop offset="1" stopColor="#2F8A3E" /></linearGradient>
    <linearGradient id="slKraft" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#E2BC86" /><stop offset="0.7" stopColor="#D2A86F" /><stop offset="1" stopColor="#B88B53" /></linearGradient>
    <linearGradient id="slVerde" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3AA877" /><stop offset="1" stopColor="#24835A" /></linearGradient>
    <linearGradient id="slAzul" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3A7CC4" /><stop offset="1" stopColor="#1E5592" /></linearGradient>
  </defs>
);

// ── Fondos ──────────────────────────────────────────────────────────────────────────────
// Celeste arriba que baja a crema, con tres luces desenfocadas que flotan despacio
const Fondo: React.FC<{t: number}> = ({t}) => (
  <g>
    <rect x={-100} y={-100} width={1280} height={2120} fill="url(#slFondo)" />
    {[0, 1, 2].map((i) => (
      <circle key={i} cx={180 + i * 360 + Math.sin(t * 0.3 + i * 2) * 50} cy={620 + (i % 2) * 280 + Math.cos(t * 0.25 + i) * 40} r={300} fill="url(#slLuz)" opacity={0.5} />
    ))}
  </g>
);
// Mesa lisa (coordenadas de mundo). Borde superior en y
const Mesa: React.FC<{y?: number}> = ({y = 860}) => (
  <g>
    <rect x={-2400} y={y} width={6000} height={3000} fill="url(#slMesa)" />
    <rect x={-2400} y={y} width={6000} height={5} fill="#FFFFFF" opacity={0.8} />
  </g>
);
// Interior del cuerpo: rosa profundo con resplandores que respiran
const FondoCuerpo: React.FC<{t: number}> = ({t}) => (
  <g>
    <rect x={-100} y={-100} width={1280} height={2120} fill="url(#slCuerpo)" />
    {[0, 1, 2, 3].map((i) => (
      <circle key={i} cx={150 + i * 260 + Math.sin(t * 0.35 + i) * 40} cy={560 + rnd(i, 4) * 900 + Math.cos(t * 0.3 + i * 2) * 40} r={180 + rnd(i, 7) * 80} fill="url(#slHalo)" opacity={0.35} />
    ))}
  </g>
);

// Vapor corto (no sube hasta los subtítulos)
const Vaho: React.FC<{t: number; x: number; y: number; ancho: number; n?: number; alto?: number; o?: number}> = ({t, x, y, ancho, n = 4, alto = 130, o = 0.6}) => (
  <g>
    {Array.from({length: n}, (_, i) => {
      const q = (t * 0.35 + i / n) % 1;
      const xx = x - ancho / 2 + ((i + 0.5) * ancho) / n + Math.sin(t * 1.3 + i * 2) * 12, yy = y - q * alto;
      return <path key={i} d={`M${xx} ${yy} q-18 -22 0 -44 q18 -22 0 -44`} stroke="#FFFFFF" strokeWidth={14} fill="none" strokeLinecap="round" opacity={o * Math.sin(q * Math.PI)} />;
    })}
  </g>
);

// Fuente pequeña, sin contorno
const FuenteS: React.FC<{x: number; y: number; texto: string; k: number}> = ({x, y, texto, k}) => {
  if (k <= 0) return null;
  return (
    <g transform={`translate(${x} ${y}) scale(1.25)`} opacity={clamp(k * 1.5)}>
      <Fuente x={0} y={0} texto={texto} k={clamp(k)} />
    </g>
  );
};
// Cifra grande que sube un poco al aparecer
const Cifra: React.FC<{x: number; y: number; texto: string; k: number; c?: string; s?: number}> = ({x, y, texto, k, c = ACENTO, s = 180}) => {
  if (k <= 0) return null;
  return (
    <g transform={`translate(${x} ${y + (1 - k) * 26}) scale(${0.92 + 0.08 * k})`} opacity={clamp(k)}>
      <Txt x={0} y={0} s={s} c={c}>{texto}</Txt>
    </g>
  );
};

// ── El cubito de sal (isométrico, translúcido, sin contorno) ────────────────────────────
const Cubo: React.FC<{x: number; y: number; a: number; o?: number; brillo?: number; sombra?: boolean}> = ({x, y, a, o = 1, brillo = 0, sombra = true}) => {
  const w = a * 0.87, h = a * 0.5;
  return (
    <g transform={`translate(${x} ${y})`} opacity={o}>
      {brillo > 0 ? <circle cy={a * 0.1} r={a * 2.1} fill="url(#slBrillo)" opacity={brillo} /> : null}
      {sombra ? <ellipse cx={a * 0.15} cy={a * 1.02} rx={w * 1.15} ry={a * 0.2} fill="#4B6276" opacity={0.16} /> : null}
      <path d={`M${-w} ${-h} L0 0 L0 ${a} L${-w} ${a - h} Z`} fill="#E6EEF5" opacity={0.96} />
      <path d={`M0 0 L${w} ${-h} L${w} ${a - h} L0 ${a} Z`} fill="#A3BBD0" opacity={0.96} />
      <path d={`M0 ${-a} L${w} ${-h} L0 0 L${-w} ${-h} Z`} fill="#FFFFFF" />
      <path d={`M${-w} ${-h} L0 0 L${w} ${-h} M0 0 L0 ${a}`} stroke="#FFFFFF" strokeWidth={a * 0.045} fill="none" opacity={0.95} strokeLinejoin="round" />
      <path d={`M${-w * 0.72} ${-h * 0.1} L${-w * 0.2} ${a * 0.2} L${-w * 0.2} ${a * 0.62}`} stroke="#FFFFFF" strokeWidth={a * 0.05} opacity={0.6} fill="none" strokeLinecap="round" />
      <path d={`M${w * 0.25} ${-h * 0.1} L${w * 0.72} ${-h * 0.36} L${w * 0.72} ${a * 0.2}`} stroke="#E8F0F7" strokeWidth={a * 0.035} opacity={0.55} fill="none" strokeLinecap="round" />
      <path d={`M${-w * 0.35} ${-a * 0.55} L${w * 0.1} ${-a * 0.8}`} stroke="#DDE8F2" strokeWidth={a * 0.06} opacity={0.8} strokeLinecap="round" />
    </g>
  );
};

// ── La cucharadita con su montón de sal ─────────────────────────────────────────────────
const geo = (k: number) => {
  const rx = k <= 1 ? 178 * (0.42 + 0.58 * Math.sqrt(Math.max(0, k))) : 178 + (k - 1) * 118;
  const h = k <= 1 ? 150 * k : 150 + (k - 1) * 125;
  return {rx, h, ry: rx * 0.58};
};
const Y0 = 8;
const montonD = (k: number) => {
  const {rx, h, ry} = geo(k);
  return `M${-rx} ${Y0} C${-rx * 0.72} ${Y0 - h * 1.3} ${rx * 0.72} ${Y0 - h * 1.3} ${rx} ${Y0} C${rx * 0.75} ${Y0 + ry * 0.8} ${-rx * 0.75} ${Y0 + ry * 0.8} ${-rx} ${Y0} Z`;
};
const cima = (k: number) => Y0 - geo(k).h * 0.975;
const GRANOS = Array.from({length: 58}, (_, i) => ({u: rnd(i, 3) * 2 - 1, v: rnd(i, 4), r: rnd(i, 5) * 90, s: 0.7 + rnd(i, 6) * 0.7}));
const Grano: React.FC<{x: number; y: number; r?: number; s?: number; o?: number}> = ({x, y, r = 0, s = 1, o = 1}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} opacity={o}>
    <rect x={-3} y={-2} width={8} height={8} rx={1.5} fill="#9FB2C3" opacity={0.55} />
    <rect x={-4} y={-4} width={8} height={8} rx={1.5} fill="#FFFFFF" />
  </g>
);
const Monton: React.FC<{k: number; t: number}> = ({k, t}) => {
  if (k <= 0.02) return null;
  const {rx, h, ry} = geo(k);
  const derrame = clamp((k - 1) * 3);
  return (
    <g>
      <path d={montonD(k)} fill="url(#slSal)" />
      {GRANOS.map((g, i) => {
        const x = g.u * rx * 0.82, sup = Y0 - h * 0.975 * (1 - Math.pow(x / rx, 2));
        const base = Y0 + ry * 0.45 * Math.sqrt(Math.max(0, 1 - g.u * g.u));
        return <Grano key={i} x={x} y={sup + 5 + g.v * (base - sup) * 0.8} r={g.r} s={g.s} o={0.85} />;
      })}
      <ellipse cx={-rx * 0.36} cy={Y0 - h * 0.58} rx={rx * 0.2} ry={h * 0.12 + 4} transform={`rotate(-28 ${-rx * 0.36} ${Y0 - h * 0.58})`} fill="#FFFFFF" opacity={0.7} />
      {derrame > 0
        ? Array.from({length: 12}, (_, j) => {
            const q = (t * 0.9 + j / 12) % 1, lado = j % 2 ? 1 : -1;
            const x = lado * lerp(rx * 0.15, rx * 1.02, q), y = Y0 - h * 0.975 * (1 - Math.pow(x / rx, 2)) + q * 10;
            return <Grano key={j} x={x} y={y} r={q * 300 + j * 30} s={1.1} o={derrame * campana(q)} />;
          })
        : null}
    </g>
  );
};
const MANGO = 'M170 -11 C260 -12 340 -13 430 -20 C530 -28 610 -38 670 -34 C716 -30 716 30 670 34 C610 38 530 28 430 20 C340 13 260 12 170 11 Z';
const Cuchara: React.FC<{x: number; y: number; s?: number; mango?: number; llena: number; t: number; fantasma?: number}> = ({x, y, s = 1, mango = 10, llena, t, fantasma = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={30} cy={116} rx={262} ry={42} fill="url(#slSombra)" />
    <g transform={`rotate(${mango})`}>
      <path d={MANGO} transform="translate(10 30)" fill="#34465A" opacity={0.16} />
      <path d={MANGO} fill="url(#slMetal)" />
      <path d="M200 -4 C330 -5 470 -14 660 -18" stroke="#FFFFFF" strokeWidth={6} opacity={0.8} fill="none" strokeLinecap="round" />
    </g>
    <path d="M-240 0 C-240 -80 -140 -128 -10 -126 C110 -124 200 -74 262 -16 C276 -5 276 5 262 16 C200 74 110 124 -10 126 C-140 128 -240 80 -240 0 Z" fill="url(#slCazo)" />
    <path d="M-216 4 C-216 -64 -128 -108 -14 -106 C90 -104 170 -64 222 -12 C232 -3 232 9 222 18 C170 70 90 108 -14 110 C-128 112 -216 70 -216 4 Z" fill="url(#slHueco)" />
    <path d="M-220 -24 C-190 -104 40 -140 170 -100" stroke="#FFFFFF" strokeWidth={9} fill="none" strokeLinecap="round" opacity={0.8} />
    <Monton k={llena} t={t} />
    {fantasma > 0 ? <path d={montonD(1)} fill="none" stroke="#FFFFFF" strokeWidth={7} strokeDasharray="20 14" strokeLinecap="round" opacity={fantasma} /> : null}
  </g>
);

// Hilo de sal que cae (en coordenadas de mundo); se desvanece arriba para no tocar los subtítulos
const Chorro: React.FC<{t: number; x: number; yFin: number; k?: number; y0?: number}> = ({t, x, yFin, k = 1, y0 = 430}) => {
  if (k <= 0) return null;
  return (
    <g>
      <rect x={x - 2.5} y={y0} width={5} height={Math.max(0, yFin - y0)} rx={2.5} fill="#FFFFFF" opacity={0.45 * k} />
      {Array.from({length: 34}, (_, i) => {
        const q = (t * 1.5 + i / 34) % 1, y = lerp(y0 - 130, yFin, q);
        return <Grano key={i} x={x + (rnd(i, 8) - 0.5) * 16 + Math.sin(i * 3 + t * 4) * 2} y={y} r={q * 200 + i * 20} s={0.9} o={k * clamp((y - y0 + 30) / 120)} />;
      })}
      {Array.from({length: 6}, (_, j) => {
        const q = (t * 2.2 + j / 6) % 1, lado = j % 2 ? 1 : -1;
        return <Grano key={`s${j}`} x={x + lado * q * (30 + j * 6)} y={yFin - Math.sin(q * Math.PI) * 20} r={q * 180} s={0.8} o={k * (1 - q)} />;
      })}
    </g>
  );
};

// Montón de cubitos en macro (lo que es un grano de sal de cerca)
const PILA = [
  {x: -300, y: -40, a: 88}, {x: 320, y: -60, a: 92}, {x: 10, y: -250, a: 118}, {x: -90, y: -120, a: 122}, {x: 110, y: -110, a: 108},
  {x: -180, y: 20, a: 118}, {x: 10, y: 30, a: 138}, {x: 200, y: 10, a: 112}, {x: -260, y: 140, a: 106}, {x: -90, y: 170, a: 128}, {x: 90, y: 150, a: 118}, {x: 260, y: 160, a: 102},
].sort((p, q) => p.y - q.y);
const Macro: React.FC<{t: number; o: number; z: number}> = ({t, o, z}) => {
  if (o <= 0) return null;
  return (
    <g opacity={o}>
      <rect x={-100} y={-100} width={1280} height={2120} fill="url(#slMacroF)" />
      <g transform={`translate(540 1010) scale(${z})`}>
        <circle cx={-60} cy={-80} r={420} fill="url(#slLuz)" opacity={0.8} />
        {PILA.map((p, i) => <Cubo key={i} x={p.x} y={p.y + Math.sin(t * 1.2 + i) * 4} a={p.a} brillo={i % 4 === 0 ? 0.35 + 0.25 * Math.sin(t * 2 + i) : 0} sombra={false} />)}
      </g>
    </g>
  );
};

// Plano del gancho (también lo reusa el bucle del CTA)
const SX = 470, SY = 1100, SS = 1.3;
const PlanoGancho: React.FC<{t: number; llena: number; z: number; fx: number; fy: number; chorro?: number}> = ({t, llena, z, fx, fy, chorro = 1}) => (
  <>
    <Fondo t={t} />
    <Cam z={z} fx={fx} fy={fy}>
      <Mesa y={860} />
      <Cuchara x={SX} y={SY} s={SS} llena={llena} t={t} />
      <Chorro t={t} x={SX + 10} yFin={SY + cima(llena) * SS + 6} k={chorro} />
    </Cam>
  </>
);

// ════════════════════════════════════════════════════════════════════════════════════════
// ESCENAS
// ════════════════════════════════════════════════════════════════════════════════════════

// e0 · «La sal recomendada para todo tu día cabe en una cucharadita.» — la sal cae en la cucharadita; «5 g»; la cámara entra en el montón y se ven los cubitos
const EscGancho: React.FC<E> = ({t, c}) => {
  const tR = c('recomendada');
  const llena = lerp(0.3, 1, ease(prog(t, 0, 2.45)));
  const entra = easeIn(prog(t, 2.3, 3.0));
  const z = lerp(1 + t * 0.045, 3.8, entra), fy = lerp(1040 - t * 8, 1000, entra);
  const macro = prog(t, 2.6, 2.95);
  const k5 = easeOut(prog(t, tR, tR + 0.45)) * (1 - prog(t, 2.35, 2.65));
  return (
    <>
      <SDefs />
      <PlanoGancho t={t} llena={llena} z={z} fx={lerp(520, SX + 10, entra)} fy={fy} />
      <Cifra x={540} y={690} texto="5 g" k={k5} s={190} />
      <FuenteS x={540} y={760} texto="OMS" k={k5 * prog(t, tR + 0.3, tR + 0.6)} />
      <Macro t={t} o={macro} z={lerp(0.7, 0.95, macro) + (t - 2.6) * 0.04} />
    </>
  );
};

// e1 · «Y de media comemos más del doble.» — del macro se sale; la sal no para: el montón crece por encima de la línea de los 5 g hasta más del doble y se derrama
const EscDoble: React.FC<E> = ({t, c}) => {
  const tM = c('más'), tD = c('doble');
  const sale = easeOut(prog(t, 0, 0.7));
  const z = lerp(3.4, 0.86, sale) - t * 0.015, fy = lerp(1000, 960, sale);
  const llena = 1 + 1.3 * ease(prog(t, 0.45, tD + 0.3));
  const chorro = 1 - prog(t, tD + 0.25, tD + 0.5);
  const fant = prog(t, tM - 0.25, tM + 0.15);
  return (
    <>
      <SDefs />
      <Fondo t={t + 3.3} />
      <Cam z={z} fx={lerp(SX + 10, 520, sale)} fy={fy}>
        <Mesa y={860} />
        <Cuchara x={SX} y={SY} s={SS} llena={llena} t={t} fantasma={fant} />
        <Chorro t={t + 3.3} x={SX + 10} yFin={SY + cima(llena) * SS + 6} k={chorro} />
      </Cam>
      <Macro t={t + 3.3} o={1 - prog(t, 0.05, 0.4)} z={0.95 - t * 0.3} />
    </>
  );
};

// e2 · «Once gramos: unas dos cucharaditas.» — dos cucharaditas en fila se llenan una tras otra; «11 g» se construye contando
const EscDos: React.FC<E> = ({t, c}) => {
  const tO = c('Once'), tDos = c('dos');
  const l1 = lerp(0.25, 1, ease(prog(t, 0, 0.75)));
  const l2 = lerp(0, 1, ease(prog(t, 0.8, tDos + 0.25)));
  const primera = t < 0.78;
  const kCh = primera ? 1 - prog(t, 0.7, 0.78) : prog(t, 0.78, 0.86) * (1 - prog(t, tDos + 0.25, tDos + 0.45));
  const yCh = primera ? 880 : 1250, xCh = primera ? 570 : 310;
  const kN = easeOut(prog(t, tO - 0.05, tO + 0.35));
  const n = Math.round(lerp(1, 11, ease(prog(t, tO, tO + 0.6))));
  return (
    <>
      <SDefs />
      <Fondo t={t + 5.5} />
      <Cam z={1.0 + t * 0.025} fx={540} fy={1030}>
        <Mesa y={760} />
        <Cuchara x={560} y={880} s={0.92} llena={l1} t={t} />
        <Cuchara x={300} y={1250} s={0.92} llena={l2} t={t} />
        <Chorro t={t + 5.5} x={xCh} yFin={yCh + cima(primera ? l1 : l2) * 0.92 + 6} k={kCh} y0={primera ? 640 : 780} />
      </Cam>
      <Cifra x={540} y={610} texto={`${n} g`} k={kN} s={190} />
      <FuenteS x={540} y={1470} texto="OMS · media de adultos" k={prog(t, 0.7, 1.0)} />
    </>
  );
};

// ── El pan de molde ─────────────────────────────────────────────────────────────────────
const REBANADA = 'M-250 -120 C-305 -150 -305 -300 -200 -322 C-120 -362 -40 -342 0 -330 C40 -342 120 -362 200 -322 C305 -300 305 -150 250 -120 L250 280 C250 302 235 316 214 316 L-214 316 C-235 316 -250 302 -250 280 Z';
const POROS = Array.from({length: 56}, (_, i) => ({x: (rnd(i, 21) - 0.5) * 410, y: -270 + rnd(i, 22) * 540, rx: 5 + rnd(i, 23) * 11, ry: 3 + rnd(i, 24) * 7, r: rnd(i, 25) * 180}));
const Pan: React.FC<{x: number; y: number; s?: number; r?: number}> = ({x, y, s = 1, r = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <ellipse cx={20} cy={340} rx={300} ry={40} fill="url(#slSombra)" />
    <path d={REBANADA} fill="url(#slCorteza)" />
    <path d={REBANADA} transform="translate(0 6) scale(0.9)" fill="url(#slMiga)" />
    {POROS.map((p, i) => (
      <g key={i} transform={`translate(${p.x} ${p.y}) rotate(${p.r})`}>
        <ellipse rx={p.rx} ry={p.ry} fill="#D2AE70" opacity={0.6} />
        <ellipse cx={-1.5} cy={-1.5} rx={p.rx * 0.6} ry={p.ry * 0.4} fill="#FFF7E6" opacity={0.5} />
      </g>
    ))}
    <path d="M-262 -150 C-290 -250 -230 -310 -160 -318" stroke="#F6CF97" strokeWidth={10} fill="none" strokeLinecap="round" opacity={0.7} />
  </g>
);
const POROS_M = Array.from({length: 15}, (_, i) => ({x: 60 + (i % 4) * 300 + (rnd(i, 31) - 0.5) * 120 + (Math.floor(i / 4) % 2) * 120, y: 520 + Math.floor(i / 4) * 300 + (rnd(i, 32) - 0.5) * 100, rx: 70 + rnd(i, 33) * 90, ry: 50 + rnd(i, 34) * 60}));
const SAL_MIGA = [{x: 300, y: 760, a: 96}, {x: 790, y: 700, a: 84}, {x: 560, y: 1040, a: 120}, {x: 250, y: 1300, a: 90}, {x: 800, y: 1290, a: 100}];

// e3 · «Mucha ni la ves: viene dentro del pan.» — la rebanada entra y se asienta; en «dentro» la cámara se mete en la miga y brillan los cubitos escondidos
const EscPan: React.FC<E> = ({t, c}) => {
  const tDe = c('dentro');
  const llega = easeOut(prog(t, 0, 0.6));
  const zk = easeIn(prog(t, tDe - 0.35, tDe + 0.25));
  const z = lerp(0.98 + t * 0.03, 4.2, zk);
  const miga = prog(t, tDe - 0.08, tDe + 0.22);
  return (
    <>
      <SDefs />
      <Fondo t={t + 8} />
      <Cam z={z} fx={lerp(540, 560, zk)} fy={lerp(1000, 1060, zk)}>
        <Mesa y={1240} />
        <Pan x={lerp(900, 540, llega)} y={1010} r={lerp(8, 0, llega) + Math.sin(t * 0.8) * 0.6} s={1.02} />
      </Cam>
      {miga > 0 ? (
        <g opacity={miga}>
          <rect x={-100} y={-100} width={1280} height={2120} fill="url(#slMiga)" />
          <g transform={`translate(540 1000) scale(${1 + (t - tDe) * 0.05}) translate(-540 -1000)`}>
            {POROS_M.map((p, i) => <ellipse key={i} cx={p.x} cy={p.y} rx={p.rx} ry={p.ry} fill="url(#slPoro)" opacity={0.85} />)}
            {SAL_MIGA.map((s, i) => {
              const k = easeOut(prog(t, tDe + 0.12 + i * 0.12, tDe + 0.4 + i * 0.12));
              return k > 0 ? <Cubo key={i} x={s.x} y={s.y} a={s.a * (0.7 + 0.3 * k)} o={k} brillo={0.7 * k} sombra={false} /> : null;
            })}
          </g>
        </g>
      ) : null}
    </>
  );
};

// ── Gota de agua (la punta mira hacia donde va) ─────────────────────────────────────────
const Gota: React.FC<{x: number; y: number; rot?: number; s?: number; o?: number}> = ({x, y, rot = 0, s = 1, o = 1}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`} opacity={o}>
    <path d="M0 -36 C14 -15 25 0 25 13 C25 28 13 38 0 38 C-13 38 -25 28 -25 13 C-25 0 -14 -15 0 -36 Z" fill="url(#slGota)" />
    <ellipse cx={-9} cy={14} rx={5} ry={9} fill="#FFFFFF" opacity={0.7} />
  </g>
);
const GOTAS = Array.from({length: 16}, (_, i) => ({a: (i / 16) * Math.PI * 2 + rnd(i, 41) * 0.3, r0: 400 + rnd(i, 42) * 110, r1: 175 + rnd(i, 43) * 70, s: 0.8 + rnd(i, 44) * 0.5}));

// e4 · «En tu sangre, la sal tira del agua.» — un cubito flota en la sangre; en «tira» las gotas van hacia él y lo rodean
const EscSangre: React.FC<E> = ({t, c}) => {
  const tT = c('tira'), tA = c('agua');
  const tira = ease(prog(t, tT - 0.2, tA + 0.35));
  return (
    <>
      <SDefs />
      <FondoCuerpo t={t} />
      {[0, 1, 2].map((i) => {
        const x = ((i * 430 + t * 90) % 1500) - 200;
        return <g key={i} transform={`translate(${x} ${640 + i * 330}) rotate(${i * 40 + t * 10})`} opacity={0.35}><ellipse rx={70} ry={44} fill="#E2475F" /><ellipse rx={34} ry={18} fill="#A8213A" /></g>;
      })}
      <Cam z={1.0 + t * 0.04} fx={540} fy={1000}>
        <circle cx={540} cy={1010} r={300 + Math.sin(t * 2) * 10} fill="url(#slHalo)" />
        {GOTAS.map((g, i) => {
          const a = g.a + Math.sin(t * 0.7 + i) * 0.05, r = lerp(g.r0, g.r1, tira) + Math.sin(t * 2.5 + i) * 8;
          return <Gota key={i} x={540 + Math.cos(a) * r} y={1010 + Math.sin(a) * r * 0.9} rot={(a * 180) / Math.PI - 90} s={g.s} o={0.55 + 0.45 * prog(t, 0, 0.4)} />;
        })}
        <Cubo x={540} y={950 + Math.sin(t * 1.6) * 8} a={150} brillo={0.4 + 0.3 * tira} sombra={false} />
      </Cam>
    </>
  );
};

// e5 · «Por eso lo salado te da tanta sed.» — un vaso de agua con pajita: el nivel baja como bebido de un trago hasta el fondo en «sed»
const VASO = 'M-190 -330 L-150 330 C-148 350 -130 360 -110 360 L110 360 C130 360 148 350 150 330 L190 -330 Z';
const EscSed: React.FC<E> = ({t, d, c}) => {
  const tSa = c('salado'), tSe = c('sed');
  const bebe = ease(prog(t, 0.2, tSe + 0.1));
  const nivel = lerp(-250, 318, bebe);
  let ola = `M-200 ${nivel}`;
  for (let xx = -200; xx < 200; xx += 50) ola += ` Q${xx + 25} ${nivel + Math.sin(t * 7 + xx * 0.05) * 7} ${xx + 50} ${nivel}`;
  ola += ' L200 380 L-200 380 Z';
  const subiendo = bebe > 0.02 && bebe < 0.98;
  const kSal = easeOut(prog(t, tSa - 0.1, tSa + 0.3));
  const gota = prog(t, tSe + 0.1, d);
  return (
    <>
      <SDefs />
      <Fondo t={t + 10} />
      <Cam z={1.0 + t * 0.03} fx={540} fy={990}>
        <Mesa y={1300} />
        <g transform="translate(540 960)">
          <ellipse cx={20} cy={372} rx={240} ry={34} fill="url(#slSombra)" />
          <clipPath id="slClVaso"><path d={VASO} transform="translate(0 4) scale(0.93)" /></clipPath>
          <path d={VASO} fill="#EAF4FB" opacity={0.45} />
          <g clipPath="url(#slClVaso)">
            <path d={ola} fill="url(#slAgua)" />
            {Array.from({length: 7}, (_, i) => {
              const q = (t * 0.8 + rnd(i, 51)) % 1;
              const y = lerp(330, nivel + 10, q);
              return y > nivel + 8 ? <circle key={i} cx={-120 + rnd(i, 52) * 240} cy={y} r={5 + rnd(i, 53) * 5} fill="#FFFFFF" opacity={0.6} /> : null;
            })}
          </g>
          <path d="M40 330 L150 -520" stroke="#7FB6DE" strokeWidth={26} strokeLinecap="round" />
          <path d="M40 330 L150 -520" stroke="#FFFFFF" strokeWidth={8} strokeLinecap="round" opacity={0.6} transform="translate(-6 0)" />
          {subiendo
            ? Array.from({length: 6}, (_, j) => {
                const q = (t * 2.6 + j / 6) % 1, y0 = Math.min(320, nivel), yy = lerp(y0, -520, q);
                const xx = 40 + ((330 - yy) / 850) * 110;
                return <circle key={j} cx={xx} cy={yy} r={7} fill="#5FA6DA" opacity={0.85} />;
              })
            : null}
          <path d={VASO} fill="url(#slVidrio)" />
          <path d="M-168 -300 L-134 300" stroke="#FFFFFF" strokeWidth={16} strokeLinecap="round" opacity={0.6} />
          <path d="M-190 -330 L190 -330" stroke="#FFFFFF" strokeWidth={8} strokeLinecap="round" opacity={0.85} />
          <path d="M-150 330 C-148 350 -130 360 -110 360 L110 360 C130 360 148 350 150 330" stroke="#D2E6F3" strokeWidth={22} fill="none" opacity={0.7} />
          {gota > 0 ? <Gota x={182 - gota * 26} y={-310 + easeIn(gota) * 380} s={0.6} rot={180} o={1 - prog(gota, 0.8, 1)} /> : null}
          {kSal > 0 ? (
            <g opacity={kSal}>
              <Cubo x={-250} y={330} a={22} />
              <Cubo x={-205} y={345} a={18} />
              <Cubo x={235} y={340} a={20} />
            </g>
          ) : null}
        </g>
      </Cam>
    </>
  );
};

// e6 · «Esa agua extra puede subir tu presión.» — vaso sanguíneo en corte: entra agua, el caudal crece y las paredes se abomban con cada latido
const GLOB = Array.from({length: 14}, (_, i) => ({x0: rnd(i, 61) * 1400, v: 0.55 + rnd(i, 62) * 0.3, y: (rnd(i, 63) - 0.5) * 1.3, r: rnd(i, 64) * 180}));
const GOTAS_V = Array.from({length: 14}, (_, i) => ({x0: rnd(i, 71) * 1400, v: 0.7 + rnd(i, 72) * 0.3, y: (rnd(i, 73) - 0.5) * 1.3}));
const EscPresion: React.FC<E> = ({t, c}) => {
  const tAg = c('agua'), tP = c('presión');
  const latidos = [0.25, 0.95, tP];
  const pulso = Math.max(...latidos.map((b, i) => campana(prog(t, b, b + 0.4)) * (i === 2 ? 1.7 : 1)));
  const crece = ease(prog(t, tAg, tP + 0.3));
  const R = lerp(215, 310, crece) * (1 + pulso * 0.06);
  const borde = (lado: number) => {
    let s = '';
    for (let x = -120; x <= 1200; x += 60) {
      const yy = 1000 + lado * (R * (1 + 0.035 * Math.sin(x * 0.012 - t * 3)));
      s += `${s ? ' L' : 'M'}${x} ${yy.toFixed(1)}`;
    }
    return s;
  };
  const arriba = `${borde(-1)} L1200 ${1000 - R - 70} L-120 ${1000 - R - 70} Z`;
  const abajo = `${borde(1)} L1200 ${1000 + R + 70} L-120 ${1000 + R + 70} Z`;
  const nGotas = 4 + Math.floor(10 * prog(t, tAg - 0.1, tP));
  return (
    <>
      <SDefs />
      <FondoCuerpo t={t + 2} />
      <Cam z={1.3 + t * 0.03} fx={540} fy={1000}>
        <rect x={-120} y={1000 - R} width={1320} height={2 * R} fill="url(#slLuzVaso)" />
        {GLOB.map((g, i) => {
          const x = ((g.x0 + t * 260 * g.v) % 1400) - 160;
          return <g key={i} transform={`translate(${x} ${1000 + g.y * R * 0.7}) rotate(${g.r + t * 30})`}><ellipse rx={46} ry={30} fill="#E2475F" /><ellipse rx={22} ry={12} fill="#B4253F" /></g>;
        })}
        {GOTAS_V.slice(0, nGotas).map((g, i) => {
          const x = ((g.x0 + t * 300 * g.v) % 1400) - 160;
          return <Gota key={i} x={x} y={1000 + g.y * R * 0.7} rot={90} s={0.85} o={prog(t, tAg - 0.1 + i * 0.05, tAg + 0.2 + i * 0.05) || (i < 4 ? 1 : 0)} />;
        })}
        <path d={arriba} fill="url(#slPared)" />
        <path d={abajo} fill="url(#slParedB)" />
        <path d={borde(-1)} stroke="#FFD3DF" strokeWidth={8} fill="none" opacity={0.6 + pulso * 0.3} />
        <path d={borde(1)} stroke="#FFD3DF" strokeWidth={8} fill="none" opacity={0.6 + pulso * 0.3} />
      </Cam>
    </>
  );
};

// ── Plato de sopa, salero y mini reel ───────────────────────────────────────────────────
const PlatoSopa: React.FC<{x: number; y: number; t: number; ondas: number[]}> = ({x, y, t, ondas}) => (
  <g transform={`translate(${x} ${y})`}>
    <ellipse cx={14} cy={70} rx={370} ry={62} fill="url(#slSombra)" />
    <ellipse rx={340} ry={112} fill="url(#slPlato)" />
    <ellipse cy={4} rx={292} ry={92} fill="#EFE8DD" />
    <ellipse cy={8} rx={250} ry={78} fill="#D8CEBF" />
    <ellipse cy={12} rx={236} ry={70} fill="url(#slSopa)" />
    {ondas.map((q, i) => (q > 0 && q < 1 ? <ellipse key={i} cx={30 + i * 18 - 40} cy={14} rx={20 + q * 120} ry={7 + q * 36} fill="none" stroke="#FFF1C9" strokeWidth={5} opacity={0.8 * (1 - q)} /> : null))}
    {[[-110, -6], [60, 30], [140, -10], [-30, 40], [-160, 22]].map(([hx, hy], i) => (
      <ellipse key={i} cx={hx + Math.sin(t + i) * 3} cy={hy} rx={13} ry={6} transform={`rotate(${i * 50} ${hx} ${hy})`} fill="#5E9E45" />
    ))}
    <ellipse cx={-80} cy={-14} rx={90} ry={18} fill="#FFFFFF" opacity={0.28} />
    <path d="M-320 -30 C-250 -96 -60 -112 80 -108" stroke="#FFFFFF" strokeWidth={9} fill="none" strokeLinecap="round" opacity={0.9} />
  </g>
);
const Salero: React.FC<{x: number; y: number; r: number}> = ({x, y, r}) => (
  <g transform={`translate(${x} ${y}) rotate(${r})`}>
    <rect x={-72} y={-100} width={144} height={210} rx={44} fill="#EAF4FB" opacity={0.55} />
    <rect x={-62} y={-10} width={124} height={110} rx={34} fill="#FFFFFF" />
    {Array.from({length: 14}, (_, i) => <rect key={i} x={-50 + rnd(i, 81) * 96} y={0 + rnd(i, 82) * 90} width={7} height={7} rx={1.5} fill="#C6D3DE" />)}
    <rect x={-72} y={-100} width={144} height={210} rx={44} fill="url(#slVidrio)" />
    <path d="M-50 -70 L-50 70" stroke="#FFFFFF" strokeWidth={12} strokeLinecap="round" opacity={0.6} />
    <rect x={-64} y={-150} width={128} height={62} rx={20} fill="url(#slMetal)" />
    {[-36, -12, 12, 36].map((hx) => <circle key={hx} cx={hx} cy={-140} r={5} fill="#7E8A94" />)}
  </g>
);
const MiniReel: React.FC<{x: number; y: number; s: number; r: number; t: number}> = ({x, y, s, r, t}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <rect x={-104} y={-160} width={220} height={340} rx={32} fill="#34465A" opacity={0.14} transform="translate(10 14)" />
    <rect x={-110} y={-170} width={220} height={340} rx={32} fill="url(#slFondo)" />
    <rect x={-110} y={60} width={220} height={110} fill="#F2E8DA" />
    <rect x={-110} y={-170} width={220} height={340} rx={32} fill="none" stroke="#FFFFFF" strokeWidth={8} />
    <Cuchara x={-24} y={60} s={0.24} llena={0.9} t={t} />
    <circle cx={0} cy={-80} r={40} fill="#FFFFFF" opacity={0.92} />
    <path d="M-12 -100 L20 -80 L-12 -60 Z" fill={ACENTO} />
  </g>
);

// e7 · envia: el salero sacude sal sobre la sopa sin parar; llega volando el reel; en «probarlo» el salero se queda quieto y se aparta
const EscEnvia: React.FC<E> = ({t, c}) => {
  const tM = c('Mándaselo'), tPr = c('probarlo');
  const para = ease(prog(t, tPr - 0.05, tPr + 0.45));
  const agita = 1 - prog(t, tPr - 0.1, tPr + 0.05);
  const r = lerp(158, 128, para) + Math.sin(t * 24) * 9 * agita;
  const sx = 560, sy = lerp(770, 740, para);
  const rad = (r * Math.PI) / 180, bx = sx + 140 * Math.sin(rad), by = sy - 140 * Math.cos(rad);
  const vuela = ease(prog(t, tM, tM + 0.9));
  const px = lerp(-160, 200, vuela), py = lerp(1700, 900, vuela) - Math.sin(vuela * Math.PI) * 200;
  const ondas = [0, 1, 2].map((i) => ((t * 1.6 + i / 3) % 1) * (agita > 0 ? 1 : 0));
  return (
    <>
      <SDefs />
      <Fondo t={t + 14} />
      <Cam z={1.28 + t * 0.025} fx={560} fy={1000}>
        <Mesa y={1000} />
        <PlatoSopa x={480} y={1170} t={t} ondas={ondas} />
        <Vaho t={t} x={480} y={1130} ancho={300} n={4} alto={120} o={0.55} />
        {agita > 0
          ? Array.from({length: 16}, (_, i) => {
              const q = (t * 1.9 + i / 16) % 1;
              return <Grano key={i} x={bx + (rnd(i, 91) - 0.5) * 50 + q * 10} y={lerp(by, 1170, q)} r={q * 240} s={1} o={agita * clamp((1 - q) * 4)} />;
            })
          : null}
        <Salero x={sx} y={sy} r={r} />
      </Cam>
      {vuela > 0 ? <MiniReel x={px} y={py} s={lerp(1.0, 0.8, vuela)} r={lerp(-25, 8, vuela)} t={t} /> : null}
    </>
  );
};

// ── Sartén con verdura fresca, cuchara de madera ────────────────────────────────────────
const MITADES = [{x: -120, y: -90}, {x: 110, y: -110}, {x: 20, y: 120}];
const RODAJAS = [{x: -170, y: 90}, {x: 175, y: 70}, {x: -40, y: -10}, {x: 60, y: 10}, {x: 150, y: 190}, {x: -110, y: 200}, {x: 0, y: -210}];
const MitadTomate: React.FC<{x: number; y: number; r?: number}> = ({x, y, r = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${r})`}>
    <circle r={70} fill="#B82A18" />
    <circle r={62} fill="#E8452E" />
    {[0, 1, 2, 3].map((i) => <ellipse key={i} cx={Math.cos(i * 1.57 + 0.6) * 30} cy={Math.sin(i * 1.57 + 0.6) * 30} rx={20} ry={14} transform={`rotate(${i * 90 + 34} ${Math.cos(i * 1.57 + 0.6) * 30} ${Math.sin(i * 1.57 + 0.6) * 30})`} fill="#FF8D6E" opacity={0.85} />)}
    {Array.from({length: 10}, (_, i) => <ellipse key={i} cx={Math.cos(i * 0.63) * 34} cy={Math.sin(i * 0.63) * 34} rx={5} ry={3} fill="#FFE3A0" />)}
    <circle r={12} fill="#FFB49C" />
    <path d="M-48 -30 C-36 -50 -10 -58 14 -56" stroke="#FFFFFF" strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.55} />
  </g>
);
const Rodaja: React.FC<{x: number; y: number}> = ({x, y}) => (
  <g transform={`translate(${x} ${y})`}>
    <circle r={46} fill="#3C7A36" />
    <circle r={40} fill="#E9EFC4" />
    <circle r={25} fill="#DCE6A8" />
    {Array.from({length: 8}, (_, i) => <ellipse key={i} cx={Math.cos(i * 0.785) * 16} cy={Math.sin(i * 0.785) * 16} rx={4} ry={2.5} transform={`rotate(${i * 45} ${Math.cos(i * 0.785) * 16} ${Math.sin(i * 0.785) * 16})`} fill="#F7F9E6" />)}
    <path d="M-30 -20 C-20 -34 0 -38 14 -36" stroke="#FFFFFF" strokeWidth={4} fill="none" strokeLinecap="round" opacity={0.6} />
  </g>
);
const CucharaMadera: React.FC<{x: number; y: number; r: number; carga: number}> = ({x, y, r, carga}) => (
  <g transform={`translate(${x} ${y}) rotate(${r})`}>
    <rect x={-14} y={50} width={28} height={300} rx={14} fill="url(#slMadera)" />
    <ellipse rx={60} ry={82} fill="url(#slMadera)" />
    <ellipse cy={-4} rx={44} ry={64} fill="#C8925A" />
    {carga > 0 ? <ellipse cy={-6} rx={30 * carga} ry={40 * carga} fill="#E8452E" /> : null}
    <path d="M-34 -40 C-26 -62 -6 -72 10 -72" stroke="#FFFFFF" strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.5} />
  </g>
);

// e8 · regla: sartén desde arriba con tomate y calabacín chisporroteando; en «prueba» entra la cuchara de madera, prueba y sube; en «salar», una pizca
const EscRegla: React.FC<E> = ({t, c}) => {
  const tPr = c('prueba'), tSa = c('salar');
  const baja = ease(prog(t, tPr - 0.4, tPr + 0.1));
  const sube = ease(prog(t, tPr + 0.25, tPr + 0.7));
  const cx = lerp(lerp(-260, 470, baja), 440, sube), cy = lerp(lerp(620, 990, baja), 840, sube);
  const carga = t > tPr + 0.15 ? 1 : 0;
  const pizca = prog(t, tSa - 0.05, tSa + 0.45);
  return (
    <>
      <SDefs />
      <rect x={-100} y={-100} width={1280} height={2120} fill="url(#slMesa)" />
      {[0, 1].map((i) => <circle key={i} cx={260 + i * 560 + Math.sin(t * 0.3 + i) * 40} cy={700 + i * 500} r={320} fill="url(#slLuz)" opacity={0.6} />)}
      <Cam z={1.0 + t * 0.02} fx={540} fy={1010}>
        <g transform="translate(540 1010)">
          <ellipse cx={24} cy={30} rx={370} ry={360} fill="url(#slSombra)" />
          <g transform="rotate(42)"><rect x={300} y={-34} width={420} height={68} rx={34} fill="#2B2F34" /><rect x={320} y={-24} width={380} height={12} rx={6} fill="#FFFFFF" opacity={0.12} /></g>
          <circle r={340} fill="#3A4046" />
          <circle r={312} fill="url(#slSarten)" />
          <path d="M-280 -120 C-220 -260 -60 -320 80 -310" stroke="#FFFFFF" strokeWidth={10} fill="none" strokeLinecap="round" opacity={0.14} />
          {RODAJAS.map((p, i) => <Rodaja key={i} x={p.x + Math.sin(t * 31 + i) * 1.5} y={p.y + Math.cos(t * 27 + i) * 1.5} />)}
          {MITADES.map((p, i) => <MitadTomate key={i} x={p.x + Math.sin(t * 29 + i * 2) * 1.5} y={p.y} r={i * 40} />)}
          {Array.from({length: 14}, (_, i) => {
            const q = (t * 1.8 + rnd(i, 101)) % 1;
            return <circle key={i} cx={(rnd(i, 102) - 0.5) * 520} cy={(rnd(i, 103) - 0.5) * 520} r={4 + q * 8} fill="none" stroke="#FFFFFF" strokeWidth={3} opacity={0.5 * (1 - q)} />;
          })}
          {pizca > 0 && pizca < 1
            ? Array.from({length: 9}, (_, i) => <Grano key={i} x={-20 + (rnd(i, 111) - 0.5) * 40 + pizca * (rnd(i, 112) - 0.5) * 60} y={lerp(-560, -30, easeIn(clamp(pizca * 1.2 - rnd(i, 113) * 0.2)))} r={pizca * 300} s={1.2} />)
            : null}
        </g>
        <CucharaMadera x={cx} y={cy} r={150} carga={carga} />
      </Cam>
    </>
  );
};

// ── Alimentos frescos (iconos sin contorno) ─────────────────────────────────────────────
const Tomate: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-62 4 C-64 -44 -26 -60 0 -54 C26 -60 64 -44 62 4 C60 46 30 62 0 62 C-30 62 -60 46 -62 4 Z" fill="url(#slTomate)" />
    <path d="M0 -54 L-20 -70 L-8 -56 L-28 -50 L-6 -48 L-12 -34 L0 -46 L12 -34 L6 -48 L28 -50 L8 -56 L20 -70 Z" fill="#3E9A48" />
    <rect x={-3} y={-80} width={6} height={20} rx={3} fill="#2F7A38" />
    <ellipse cx={-30} cy={-18} rx={13} ry={8} transform="rotate(-30 -30 -18)" fill="#FFFFFF" opacity={0.55} />
  </g>
);
const Huevo: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M0 -66 C34 -66 52 -16 52 12 C52 44 30 64 0 64 C-30 64 -52 44 -52 12 C-52 -16 -34 -66 0 -66 Z" fill="url(#slHuevo)" />
    <ellipse cx={-18} cy={-24} rx={10} ry={16} transform="rotate(20 -18 -24)" fill="#FFFFFF" opacity={0.8} />
  </g>
);
const Papa: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-76 6 C-80 -34 -44 -56 -4 -54 C40 -56 80 -36 78 4 C76 40 40 56 2 56 C-40 58 -74 42 -76 6 Z" fill="url(#slPapa)" />
    {[[-30, -14], [22, 10], [40, -22], [-10, 28]].map(([a, b], i) => <ellipse key={i} cx={a} cy={b} rx={5} ry={3} fill="#6E3E1A" opacity={0.35} />)}
    <ellipse cx={-36} cy={-26} rx={18} ry={8} transform="rotate(-20 -36 -26)" fill="#FFFFFF" opacity={0.35} />
  </g>
);
const Lentejas: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-62 -4 C-58 40 -30 58 0 58 C30 58 58 40 62 -4 Z" fill="#E9E1D3" />
    <ellipse cy={-4} rx={62} ry={16} fill="#B9874F" />
    {Array.from({length: 12}, (_, i) => <ellipse key={i} cx={-46 + (i % 6) * 18 + (i > 5 ? 9 : 0)} cy={-8 - (i > 5 ? 10 : 0)} rx={8} ry={5} fill={i % 3 ? '#9A6A36' : '#C99B60'} />)}
    <path d="M-50 10 C-40 34 -20 44 0 46" stroke="#FFFFFF" strokeWidth={5} fill="none" strokeLinecap="round" opacity={0.7} />
  </g>
);
const Hoja: React.FC<{x: number; y: number; s?: number; r?: number}> = ({x, y, s = 1, r = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <path d="M0 60 C-46 30 -56 -30 0 -66 C56 -30 46 30 0 60 Z" fill="url(#slHoja)" />
    <path d="M0 60 L0 -50 M0 -10 L-22 -30 M0 14 L22 -8 M0 30 L-20 12" stroke="#CFF0C0" strokeWidth={4} fill="none" strokeLinecap="round" opacity={0.7} />
  </g>
);

// ── Bolsa de papel ──────────────────────────────────────────────────────────────────────
const Bolsa: React.FC<{x: number; y: number; s?: number; r?: number; llena?: number; t: number}> = ({x, y, s = 1, r = 0, llena = 0, t}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <ellipse cx={20} cy={300} rx={260} ry={34} fill="url(#slSombra)" />
    <path d="M-160 -250 L240 -250 L200 -200 L-200 -200 Z" fill="#8E6536" />
    {llena > 0 ? (
      <g transform={`translate(0 ${(1 - llena) * 120})`}>
        <Hoja x={-110} y={-260} s={1.1} r={-20} />
        <Hoja x={120} y={-270} s={1.0} r={24} />
        <Tomate x={-20} y={-232} s={1.05} />
        <Papa x={110} y={-212} s={0.8} />
        <Huevo x={-120} y={-214} s={0.7} />
      </g>
    ) : null}
    <path d="M200 -200 L240 -250 L250 230 L215 268 Z" fill="#B48650" />
    <path d="M-200 -200 L200 -200 L215 262 C215 272 205 280 195 280 L-195 280 C-205 280 -215 272 -215 262 Z" fill="url(#slKraft)" />
    <path d={Array.from({length: 11}, (_, i) => `${i ? 'L' : 'M'}${-200 + i * 40} ${-200 + (i % 2) * 14}`).join(' ')} stroke="#F0D3A6" strokeWidth={8} fill="none" strokeLinejoin="round" opacity={0.8} />
    <path d="M-150 -170 L-140 250" stroke="#FFFFFF" strokeWidth={14} strokeLinecap="round" opacity={0.25} />
    <path d="M-60 -200 L-58 -120" stroke="#B48650" strokeWidth={5} opacity={0.4 + Math.sin(t) * 0.05} />
  </g>
);

// e9 · problema: bolsa vacía; encima aparecen y se van, sin decidirse, un tomate, un huevo y una papa
const EscProblema: React.FC<E> = ({t, c}) => {
  const ventanas = [0.1, c('saber') - 0.15, c('comprar') - 0.15];
  const item = (i: number) => {
    const a = ventanas[i], k = Math.min(1, 2 * campana(prog(t, a, a + 0.62)));
    return {k, y: 720 - prog(t, a, a + 0.62) * 50, x: 540 + (i - 1) * 40};
  };
  const balanceo = Math.sin(t * 2.2) * 1.5;
  return (
    <>
      <SDefs />
      <Fondo t={t + 18} />
      <Cam z={1.02 + t * 0.03} fx={540} fy={1000}>
        <Mesa y={1300} />
        <Bolsa x={540} y={1060} s={1.05} r={balanceo} t={t} />
        {[0, 1, 2].map((i) => {
          const p = item(i);
          if (p.k <= 0) return null;
          return (
            <g key={i} opacity={p.k} transform={`translate(${p.x} ${p.y}) scale(${0.85 + 0.25 * p.k}) translate(${-p.x} ${-p.y})`}>
              {i === 0 ? <Tomate x={p.x} y={p.y} s={1.5} /> : i === 1 ? <Huevo x={p.x} y={p.y} s={1.5} /> : <Papa x={p.x} y={p.y} s={1.5} />}
            </g>
          );
        })}
      </Cam>
    </>
  );
};

// e10 · caluru: el móvil con la lista de la compra de comida real; las filas se marcan en «lista»; en «real» asoma la bolsa llena
const FILAS: {nombre: string; icono: (s: number) => React.ReactNode}[] = [
  {nombre: 'Tomates', icono: (s) => <Tomate x={0} y={4} s={s} />},
  {nombre: 'Huevos', icono: (s) => <Huevo x={0} y={0} s={s} />},
  {nombre: 'Lentejas', icono: (s) => <Lentejas x={0} y={0} s={s} />},
  {nombre: 'Papas', icono: (s) => <Papa x={0} y={0} s={s} />},
  {nombre: 'Espinacas', icono: (s) => <Hoja x={0} y={0} s={s} r={20} />},
];
const EscCaluru: React.FC<E> = ({t, c}) => {
  const tL = c('lista'), tR = c('real');
  const kB = easeOut(prog(t, tR - 0.25, tR + 0.25));
  return (
    <>
      <SDefs />
      <Fondo t={t + 20} />
      <Movil id="slMv" x={540} y={990 + Math.sin(t * 1.2) * 6} s={0.86} r={Math.sin(t * 0.8) * 0.8} color="#2F9468" fondo="#FFFBF4">
        <Txt x={-300} y={-310} s={50} c={TINTA} a="start">Lista de la compra</Txt>
        {FILAS.map((f, i) => {
          const y = -190 + i * 136;
          const k = easeOut(prog(t, tL - 0.05 + i * 0.15, tL + 0.2 + i * 0.15));
          return (
            <g key={i} transform={`translate(0 ${y})`}>
              <rect x={-310} y={-52} width={620} height={110} rx={30} fill="#34465A" opacity={0.05} transform="translate(0 6)" />
              <rect x={-310} y={-58} width={620} height={110} rx={30} fill="#FFFFFF" />
              <g transform="translate(-238 -2)">{f.icono(0.6)}</g>
              <Txt x={-170} y={14} s={46} c={TINTA} a="start" w={700} o={1 - 0.35 * k}>{f.nombre}</Txt>
              <circle cx={246} cy={-2} r={32} fill="none" stroke="#D3DED8" strokeWidth={6} />
              <g transform={`translate(246 -2) scale(${k})`} opacity={k}>
                <circle r={34} fill="url(#slVerde)" />
                <path d="M-14 0 L-4 11 L16 -10" stroke="#FFFFFF" strokeWidth={8} fill="none" strokeLinecap="round" strokeLinejoin="round" />
              </g>
            </g>
          );
        })}
      </Movil>
      {kB > 0 ? <g opacity={kB}><Bolsa x={175} y={lerp(1560, 1390, kB)} s={0.5} r={-6} llena={kB} t={t} /></g> : null}
    </>
  );
};

// e11 · CTA: el comentario con «APP» grande desde el primer cuadro; en «envío» sube la tarjeta de Caluru; el final vuelve a la cucharadita del gancho
const EscCTA: React.FC<E> = ({t, d, c}) => {
  const tE = c('envío');
  const kT = easeOut(prog(t, tE - 0.15, tE + 0.35));
  const letras = t < 0.05 ? 1 : Math.min(3, 1 + Math.floor((t - 0.05) / 0.08));
  const bucle = ease(prog(t, d - 0.34, d - 0.1));
  const late = 1 + Math.sin(t * 2.2) * 0.012;
  return (
    <>
      <SDefs />
      <Fondo t={t + 22} />
      <g transform={`translate(540 ${lerp(880, 830, kT)}) scale(${late})`}>
        <rect x={-430} y={-150} width={860} height={300} rx={60} fill="#34465A" opacity={0.08} transform="translate(0 12)" />
        <path d="M-330 140 L-340 230 L-250 140 Z" fill="#FFFFFF" />
        <rect x={-430} y={-150} width={860} height={300} rx={60} fill="#FFFFFF" />
        <circle cx={-320} cy={0} r={88} fill="#DCEAF5" />
        <Cuchara x={-340} y={14} s={0.26} llena={1} t={t} />
        <Txt x={-200} y={70} s={190} c={ACENTO} a="start" ls={6}>{'APP'.slice(0, letras)}</Txt>
        <circle cx={330} cy={0} r={58} fill="url(#slAzul)" />
        <path d="M312 -24 L358 0 L312 24 L320 0 Z" fill="#FFFFFF" />
      </g>
      {kT > 0 ? (
        <g transform={`translate(540 ${lerp(1900, 1270, kT)})`}>
          <rect x={-300} y={-88} width={600} height={190} rx={50} fill="#34465A" opacity={0.1} />
          <rect x={-300} y={-100} width={600} height={190} rx={50} fill="url(#slVerde)" />
          <rect x={-266} y={-68} width={126} height={126} rx={32} fill="#F4EEDD" />
          <Brote x={-203} y={0} s={1.15} c="#1E6A4A" />
          <Txt x={-110} y={22} s={78} c="#FFFFFF" a="start">Caluru</Txt>
        </g>
      ) : null}
      {bucle > 0 ? <g opacity={bucle}><PlanoGancho t={bucle * 0.3} llena={0.3} z={1} fx={540} fy={1030} /></g> : null}
    </>
  );
};

export const tramos: Tramo[] = [
  {de: 0, a: 0, C: EscGancho},
  {de: 1, a: 1, C: EscDoble},
  {de: 2, a: 2, C: EscDos},
  {de: 3, a: 3, C: EscPan},
  {de: 4, a: 4, C: EscSangre},
  {de: 5, a: 5, C: EscSed},
  {de: 6, a: 6, C: EscPresion},
  {de: 7, a: 7, C: EscEnvia},
  {de: 8, a: 8, C: EscRegla},
  {de: 9, a: 9, C: EscProblema},
  {de: 10, a: 10, C: EscCaluru},
  {de: 11, a: 11, C: EscCTA},
];
