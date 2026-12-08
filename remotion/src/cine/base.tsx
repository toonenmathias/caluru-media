import React from 'react';
import {fontFamily} from '../tema';

// Dirección de arte del vídeo (la fija Cine.tsx a partir de guion.json → "arte"): tipografía del texto dibujado y color de acento
export const ArteCtx = React.createContext<{fuente: string; peso?: number; acento: string}>({fuente: fontFamily, acento: '#F2B544'});

// Estilo «cine»: escenas dibujadas a medida, fondos oscuros con luz, contorno grueso, todo en movimiento.
export const K = {
  linea: '#06130E', menta: '#7CF0C0', crema: '#F4EEDD', ambar: '#F7B733', coral: '#FF6B4A',
  piel: '#E8A97C', pielSombra: '#C98557', pelo: '#33231A', camiseta: '#2F9468', camisetaOsc: '#1E6A4A', short: '#243B33', zapato: '#F4EEDD',
  cola: '#6B3415', colaLuz: '#A55E2A', colaOsc: '#2E1206',
  rosa: '#FF8FA8', rosaOsc: '#B8385C', pared: '#3B0A1F', sangre: '#D4233F', sangreOsc: '#7C0F24',
};
export type P = {x: number; y: number};
// Lo que recibe cada escena. t: segundos desde que empieza · d: duración · c(palabra, n): segundo (local) en que se dice esa palabra (n = 0 la primera vez, 1 la segunda…) · f: fotograma global
export type E = {t: number; d: number; c: (palabra: string, n?: number) => number; f: number};
// Un tramo: de qué frase a qué frase del guion (índices desde 0, ambos incluidos) dura la escena C
export type Tramo = {de: number; a: number; C: React.FC<E>};
export const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const lerpP = (a: P, b: P, t: number): P => ({x: lerp(a.x, b.x, t), y: lerp(a.y, b.y, t)});
export const prog = (t: number, a: number, b: number) => clamp((t - a) / (b - a));
export const ease = (x: number) => { const t = clamp(x); return t * t * (3 - 2 * t); };
export const easeOut = (x: number) => 1 - Math.pow(1 - clamp(x), 3);
export const easeIn = (x: number) => Math.pow(clamp(x), 3);
export const back = (x: number) => { const t = clamp(x), c = 1.9; return 1 + (c + 1) * Math.pow(t - 1, 3) + c * Math.pow(t - 1, 2); };
export const rnd = (i: number, s = 1) => { const x = Math.sin(i * 127.1 + s * 311.7) * 43758.5453; return x - Math.floor(x); };
// golpe que decae: 1 en el instante t0 y baja a 0
export const golpe = (t: number, t0: number, dur = 0.35) => (t < t0 ? 0 : Math.max(0, 1 - (t - t0) / dur));

export const Defs: React.FC = () => (
  <defs>
    <filter id="glow" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="9" result="b" /><feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge></filter>
    <filter id="glowF" x="-80%" y="-80%" width="260%" height="260%"><feGaussianBlur stdDeviation="20" result="b" /><feMerge><feMergeNode in="b" /><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge></filter>
    <filter id="suave" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="38" /></filter>
    <radialGradient id="gEstudio" cx="50%" cy="44%" r="78%"><stop offset="0" stopColor="#2F8A68" /><stop offset="0.5" stopColor="#12432F" /><stop offset="1" stopColor="#04130D" /></radialGradient>
    <radialGradient id="gVin" cx="50%" cy="50%" r="74%"><stop offset="0.5" stopColor="#000" stopOpacity="0" /><stop offset="1" stopColor="#000" stopOpacity="0.66" /></radialGradient>
    <linearGradient id="gSuelo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0E3325" /><stop offset="1" stopColor="#020A07" /></linearGradient>
    <radialGradient id="gCuerpo" cx="50%" cy="45%" r="80%"><stop offset="0" stopColor="#8E1E48" /><stop offset="0.6" stopColor="#4A0D28" /><stop offset="1" stopColor="#1C040F" /></radialGradient>
    <radialGradient id="gMorado" cx="50%" cy="40%" r="85%"><stop offset="0" stopColor="#4B2A7A" /><stop offset="0.6" stopColor="#24103F" /><stop offset="1" stopColor="#0C0518" /></radialGradient>
    <linearGradient id="gCola" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#B4682F" /><stop offset="0.25" stopColor="#7A3D18" /><stop offset="1" stopColor="#2E1206" /></linearGradient>
    <linearGradient id="gSangre" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8E1028" /><stop offset="0.5" stopColor="#E0304C" /><stop offset="1" stopColor="#8E1028" /></linearGradient>
    <linearGradient id="gVello" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFB3C4" /><stop offset="1" stopColor="#E0567A" /></linearGradient>
    <radialGradient id="gCelula" cx="40%" cy="35%" r="75%"><stop offset="0" stopColor="#5CC8E8" /><stop offset="1" stopColor="#1D5E86" /></radialGradient>
    <radialGradient id="gGrasa" cx="38%" cy="32%" r="75%"><stop offset="0" stopColor="#FFF0A8" /><stop offset="1" stopColor="#F2B63A" /></radialGradient>
    <linearGradient id="gVidrio" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#fff" stopOpacity="0.22" /><stop offset="0.3" stopColor="#fff" stopOpacity="0.05" /><stop offset="1" stopColor="#fff" stopOpacity="0.14" /></linearGradient>
  </defs>
);

// Cámara: (fx, fy) queda en el centro de la pantalla con zoom z
export const Cam: React.FC<{z: number; fx: number; fy: number; rot?: number; children: React.ReactNode}> = ({z, fx, fy, rot = 0, children}) => (
  <g transform={`translate(540 960) rotate(${rot}) scale(${z}) translate(${-fx} ${-fy})`}>{children}</g>
);

export const Vineta: React.FC = () => <rect x={-200} y={-200} width={1480} height={2320} fill="url(#gVin)" />;

// Estudio de Calu: verde bosque profundo, anillos que suben, luces flotando y suelo con perspectiva
export const Estudio: React.FC<{t: number; luces?: boolean}> = ({t, luces = true}) => (
  <g>
    <rect x={-600} y={-600} width={2280} height={3120} fill="url(#gEstudio)" />
    {Array.from({length: 84}, (_, i) => {
      const col = i % 6, fila = Math.floor(i / 6);
      const x = 90 + col * 180 + (fila % 2 ? 90 : 0), y = 1740 - fila * 150 + ((t * 26) % 150);
      return <circle key={i} cx={x} cy={y} r={40} fill="none" stroke={K.menta} strokeOpacity={0.055} strokeWidth={4} />;
    })}
    {luces && Array.from({length: 6}, (_, i) => (
      <circle key={i} cx={160 + i * 170 + Math.sin(t * 0.5 + i * 2) * 60} cy={420 + rnd(i, 3) * 900 + Math.cos(t * 0.4 + i) * 50} r={110 + rnd(i) * 90} fill={i % 2 ? K.menta : K.ambar} opacity={0.07} filter="url(#suave)" />
    ))}
    <rect x={-600} y={1560} width={2280} height={1000} fill="url(#gSuelo)" />
    {Array.from({length: 13}, (_, i) => <line key={i} x1={540 + (i - 6) * 26} y1={1560} x2={540 + (i - 6) * 330} y2={2200} stroke={K.menta} strokeOpacity={0.08} strokeWidth={3} />)}
    {Array.from({length: 6}, (_, i) => { const y = 1560 + Math.pow((i + ((t * 0.35) % 1)) / 6, 2) * 420; return <line key={i} x1={-600} x2={1680} y1={y} y2={y} stroke={K.menta} strokeOpacity={0.07} strokeWidth={3} />; })}
    <line x1={-600} x2={1680} y1={1560} y2={1560} stroke={K.menta} strokeOpacity={0.3} strokeWidth={4} />
  </g>
);

// Interior del cuerpo: degradado profundo + motas flotando
export const Interior: React.FC<{t: number; tono?: 'rojo' | 'morado'}> = ({t, tono = 'rojo'}) => (
  <g>
    <rect x={-1200} y={-1200} width={3480} height={5400} fill={tono === 'rojo' ? 'url(#gCuerpo)' : 'url(#gMorado)'} />
    {Array.from({length: 26}, (_, i) => {
      const y = ((rnd(i, 2) * 2400 - t * (20 + rnd(i, 5) * 40)) % 2400 + 2400) % 2400 - 200;
      return <circle key={i} cx={rnd(i) * 1080 + Math.sin(t + i) * 20} cy={y} r={5 + rnd(i, 7) * 12} fill="#fff" opacity={0.06 + rnd(i, 9) * 0.07} />;
    })}
  </g>
);

export const Txt: React.FC<{x: number; y: number; s: number; c?: string; w?: number; a?: 'start' | 'middle' | 'end'; o?: number; children: React.ReactNode; ls?: number}> = ({x, y, s, c = '#fff', w = 800, a = 'middle', o = 1, children, ls = 0}) => {
  const arte = React.useContext(ArteCtx);
  return <text x={x} y={y} fontFamily={arte.fuente} fontWeight={arte.peso ?? w} fontSize={s} fill={c} textAnchor={a} opacity={o} letterSpacing={ls}>{children}</text>;
};

// Etiqueta que aparece con rebote
export const Chip: React.FC<{x: number; y: number; texto: string; k: number; color?: string; tinta?: string; s?: number}> = ({x, y, texto, k, color = K.menta, tinta = K.linea, s = 1}) => {
  if (k <= 0) return null;
  const w = texto.length * 23 + 52;
  return (
    <g transform={`translate(${x} ${y}) scale(${back(k) * s})`}>
      <rect x={-w / 2} y={-34} width={w} height={68} rx={34} fill={color} stroke={K.linea} strokeWidth={7} />
      <Txt x={0} y={13} s={36} c={tinta} ls={1}>{texto}</Txt>
    </g>
  );
};

// Fuente: etiqueta pequeña tipo documento
export const Fuente: React.FC<{x: number; y: number; texto: string; k: number}> = ({x, y, texto, k}) => {
  if (k <= 0) return null;
  const w = texto.length * 17 + 74;
  return (
    <g transform={`translate(${x} ${y}) scale(${back(k)})`}>
      <rect x={-w / 2} y={-26} width={w} height={52} rx={12} fill={K.crema} stroke={K.linea} strokeWidth={5} />
      <rect x={-w / 2 + 14} y={-14} width={20} height={28} rx={3} fill="none" stroke={K.linea} strokeWidth={3.5} />
      <path d={`M${-w / 2 + 19} -5 h10 M${-w / 2 + 19} 3 h10`} stroke={K.linea} strokeWidth={3} />
      <Txt x={18} y={10} s={27} c={K.linea} w={700}>{texto}</Txt>
    </g>
  );
};

// Terrón de azúcar
export const Terron: React.FC<{x: number; y: number; s?: number; r?: number; o?: number; brillo?: boolean}> = ({x, y, s = 1, r = 0, o = 1, brillo = false}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} opacity={o} filter={brillo ? 'url(#glow)' : undefined}>
    <path d="M-30 -18 L-14 -34 L34 -34 L34 14 L18 30 L-30 30 Z" fill="#fff" stroke={K.linea} strokeWidth={7} strokeLinejoin="round" />
    <path d="M18 -18 L34 -34 L34 14 L18 30 Z" fill="#C4D2DB" />
    <path d="M-30 -18 L-14 -34 L34 -34 L18 -18 Z" fill="#fff" />
    <rect x={-30} y={-18} width={48} height={48} fill="#EAF0F4" />
    <path d="M-30 -18 L18 -18 L18 30 M18 -18 L34 -34" stroke="#93A6B2" strokeWidth={3} fill="none" />
    <circle cx={-16} cy={-4} r={3} fill="#B9C7D0" /><circle cx={2} cy={12} r={3} fill="#B9C7D0" /><circle cx={-12} cy={18} r={2.5} fill="#B9C7D0" /><circle cx={6} cy={-6} r={2.5} fill="#B9C7D0" />
  </g>
);

// Lata de refresco genérica
export const Lata: React.FC<{x: number; y: number; r?: number; s?: number}> = ({x, y, r = 0, s = 1}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <rect x={-48} y={-84} width={96} height={168} rx={20} fill={K.coral} stroke={K.linea} strokeWidth={9} />
    <rect x={-44} y={-34} width={88} height={64} fill={K.crema} />
    <circle cx={0} cy={-2} r={21} fill={K.coral} /><circle cx={-6} cy={2} r={5} fill={K.crema} /><circle cx={7} cy={-7} r={7} fill={K.crema} /><circle cx={6} cy={9} r={3.5} fill={K.crema} />
    <rect x={-36} y={-70} width={11} height={140} rx={5.5} fill="#fff" opacity={0.3} />
    <rect x={-48} y={-84} width={96} height={168} rx={20} fill="none" stroke={K.linea} strokeWidth={9} />
    <ellipse cx={0} cy={-84} rx={38} ry={9} fill="#DCE2E6" stroke={K.linea} strokeWidth={7} />
    <ellipse cx={8} cy={-85} rx={11} ry={4} fill={K.linea} />
  </g>
);

export const Globulo: React.FC<{x: number; y: number; s?: number; r?: number; o?: number}> = ({x, y, s = 1, r = 0, o = 1}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} opacity={o}>
    <ellipse rx={54} ry={36} fill="#FF5A72" stroke={K.sangreOsc} strokeWidth={7} />
    <ellipse rx={27} ry={15} fill="#C8203C" />
    <path d="M-38 -14 Q-20 -30 8 -28" stroke="#FFC2CC" strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.8} />
  </g>
);

// Llave de insulina
export const Llave: React.FC<{x: number; y: number; r?: number; s?: number}> = ({x, y, r = 0, s = 1}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} filter="url(#glow)">
    <rect x={-10} y={-10} width={20} height={92} rx={6} fill={K.menta} stroke={K.linea} strokeWidth={7} />
    <rect x={6} y={46} width={30} height={16} rx={4} fill={K.menta} stroke={K.linea} strokeWidth={6} /><rect x={6} y={22} width={22} height={14} rx={4} fill={K.menta} stroke={K.linea} strokeWidth={6} />
    <circle cx={0} cy={-36} r={36} fill={K.menta} stroke={K.linea} strokeWidth={8} /><circle cx={0} cy={-36} r={13} fill={K.linea} />
  </g>
);

export const Burbujas: React.FC<{t: number; x: number; y: number; ancho: number; alto: number; n?: number; color?: string}> = ({t, x, y, ancho, alto, n = 14, color = '#FFE2B8'}) => (
  <g>
    {Array.from({length: n}, (_, i) => {
      const f = (t * (0.35 + rnd(i, 4) * 0.5) + rnd(i, 2)) % 1;
      return <circle key={i} cx={x + rnd(i) * ancho + Math.sin(t * 3 + i) * 10} cy={y + alto * (1 - f)} r={5 + rnd(i, 6) * 12} fill="none" stroke={color} strokeWidth={4} opacity={0.55 * (1 - f)} />;
    })}
  </g>
);
