import React from 'react';
import {fontFamily} from '../tema';
import {clamp, ease, lerp, rnd, P} from './base';
// «Luz»: SOLO luz y volumen (luz suave desde arriba a la izquierda), ambiente y carita. Los alimentos se dibujan nuevos en cada reel.
// Volumen propio: <defs><Vol id="xxPiel" b={12} s="#color de sombra" tex={['0.03', 3]} /></defs> y luego <g filter="url(#xxPiel)">…</g>
export const TINTA = '#2A1710';
export const Vol: React.FC<{id: string; b: number; s?: string; so?: number; lo?: number; e?: number; ex?: number; tex?: [string, number]}> = ({id, b, s = '#9A5420', so = 0.5, lo = 0.6, e = 0.5, ex = 30, tex}) => (
  <filter id={id} x="-15%" y="-15%" width="130%" height="130%" colorInterpolationFilters="sRGB">
    <feGaussianBlur in="SourceAlpha" stdDeviation={b} result="a" />
    {tex ? <><feTurbulence type="fractalNoise" baseFrequency={tex[0]} numOctaves={2} seed={4} result="n" />
      <feDiffuseLighting in="n" surfaceScale={tex[1]} diffuseConstant={1.2} lightingColor="#fff" result="d"><feDistantLight azimuth={235} elevation={56} /></feDiffuseLighting>
      <feBlend in="SourceGraphic" in2="d" mode="multiply" result="g0" /><feComposite in="g0" in2="SourceAlpha" operator="in" result="g" /></> : <feOffset in="SourceGraphic" result="g" />}
    <feOffset in="a" dx={-b * 0.7} dy={-b * 0.95} result="o1" /><feComposite in="SourceAlpha" in2="o1" operator="out" result="m1" />
    <feFlood floodColor={s} floodOpacity={so} result="f1" /><feComposite in="f1" in2="m1" operator="in" result="sh" />
    <feOffset in="a" dx={b * 0.55} dy={b * 0.75} result="o2" /><feComposite in="SourceAlpha" in2="o2" operator="out" result="m2" />
    <feFlood floodColor="#FFFDF4" floodOpacity={lo} result="f2" /><feComposite in="f2" in2="m2" operator="in" result="li" />
    <feSpecularLighting in="a" surfaceScale={b * 0.5} specularConstant={e} specularExponent={ex} lightingColor="#FFFDF6" result="s0"><feDistantLight azimuth={235} elevation={50} /></feSpecularLighting>
    <feComposite in="s0" in2="SourceAlpha" operator="in" result="sp" />
    <feMerge><feMergeNode in="g" /><feMergeNode in="sh" /><feMergeNode in="li" /><feMergeNode in="sp" /></feMerge>
  </filter>
);
export const G: React.FC<{id: string; c: [number, string, number?][]; cx?: string; cy?: string; r?: string}> = ({id, c, cx = '36%', cy = '28%', r = '80%'}) => (
  <radialGradient id={id} cx={cx} cy={cy} r={r}>{c.map(([o, k, a], i) => <stop key={i} offset={o} stopColor={k} stopOpacity={a ?? 1} />)}</radialGradient>
);
export const LuzDefs: React.FC = () => (
  <defs>
    <Vol id="vBola" b={26} s="#B06A32" so={0.42} lo={0.5} e={0.55} ex={38} />
    <Vol id="vQueso" b={9} s="#B8621C" so={0.5} lo={0.75} e={0.75} ex={26} />
    <Vol id="vHilo" b={5} s="#BE6E22" so={0.55} lo={0.85} e={0.8} ex={20} />
    <Vol id="vMasa" b={15} s="#7A3410" so={0.55} lo={0.45} e={0.3} ex={24} tex={['0.017', 5]} />
    <Vol id="vParm" b={7} s="#8A5316" so={0.4} lo={0.55} e={0.15} tex={['0.026', 4.2]} />
    <Vol id="vMiga" b={9} s="#B98A55" so={0.4} lo={0.5} e={0.2} tex={['0.03', 2.6]} />
    <Vol id="vDuro" b={8} s="#5A2A10" so={0.5} lo={0.5} e={0.45} ex={34} />
    <Vol id="vHoja" b={5} s="#0E3A1C" so={0.55} lo={0.4} e={0.5} ex={22} />
    <filter id="b8" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="8" /></filter>
    <filter id="b22" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="22" /></filter>
    <filter id="madera" x="0" y="0" width="100%" height="100%" colorInterpolationFilters="sRGB"><feTurbulence type="fractalNoise" baseFrequency="0.0025 0.07" numOctaves={3} seed={8} /><feColorMatrix values="0 0 0 0 0.42  0 0 0 0 0.2  0 0 0 0 0.07  1.9 0 0 0 -0.78" /><feComposite in2="SourceAlpha" operator="in" /></filter>
    <G id="gBola" c={[[0, '#FFFFFF'], [0.5, '#FFFAEF'], [0.8, '#F8E6C9'], [1, '#E3BE8F']]} />
    <G id="gMelt" c={[[0, '#FFF9E3'], [0.6, '#FFEDBE'], [1, '#F7D384']]} />
    <G id="gTom" cx="50%" cy="45%" r="55%" c={[[0, '#E2492B'], [0.8, '#CF3820'], [1, '#A82712']]} />
    <G id="gMasa" cx="50%" cy="50%" r="50%" c={[[0, '#F0BE78'], [0.86, '#EDB468'], [0.95, '#DD9240'], [1, '#B9662A']]} />
    <G id="gHoja" c={[[0, '#8FCB62'], [0.6, '#4C9A40'], [1, '#2A6E30']]} />
    <G id="gPerla" cx="34%" cy="28%" r="78%" c={[[0, '#FFFFFF'], [0.35, '#FFF3D9'], [0.75, '#F0C684'], [1, '#B97A38']]} />
    <G id="gCal" cx="34%" cy="28%" r="78%" c={[[0, '#F4FFFC'], [0.35, '#9FE3D6'], [0.8, '#3FA596'], [1, '#1F6E66']]} />
    <G id="gEnz" cx="34%" cy="28%" r="80%" c={[[0, '#FFD9C9'], [0.4, '#F5866A'], [0.85, '#CC4630'], [1, '#8E2617']]} />
    <G id="gGrasaF" cx="35%" cy="28%" r="80%" c={[[0, '#FFF7CF'], [0.5, '#FBD873'], [1, '#D99A2B']]} />
    <G id="gGrasaL" cx="35%" cy="28%" r="80%" c={[[0, '#FFFBE0', 0.95], [0.4, '#FFD552', 0.75], [0.85, '#F3A51E', 0.8], [1, '#C97410', 0.9]]} />
    <G id="gSombra" cx="50%" cy="50%" r="50%" c={[[0, '#4A1E08', 0.55], [0.55, '#4A1E08', 0.28], [1, '#4A1E08', 0]]} />
    <G id="gBok" cx="50%" cy="50%" r="50%" c={[[0, '#FFF6DE', 0.75], [0.7, '#FFE9BE', 0.5], [0.93, '#FFE3AE', 0.42], [1, '#FFE3AE', 0]]} />
    <G id="gVaho" cx="50%" cy="50%" r="50%" c={[[0, '#FFFFFF', 0.6], [0.5, '#FFFFFF', 0.25], [1, '#FFFFFF', 0]]} />
    <G id="gFuego" cx="50%" cy="50%" r="50%" c={[[0, '#FFF0B0', 1], [0.25, '#FFC04A', 0.85], [0.6, '#FF7A1E', 0.4], [1, '#FF5A10', 0]]} />
    <G id="gMejilla" cx="50%" cy="50%" r="50%" c={[[0, '#FF8F6B', 0.6], [1, '#FF8F6B', 0]]} />
    <G id="gMacro" cx="42%" cy="36%" r="80%" c={[[0, '#FFF3DB'], [0.45, '#FBD9A6'], [0.8, '#EBA667'], [1, '#C8713A']]} />
    <G id="gVin2" cx="50%" cy="48%" r="75%" c={[[0.55, '#5A2208', 0], [1, '#5A2208', 0.42]]} />
    <linearGradient id="gMesa" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#F0C48C" /><stop offset="0.35" stopColor="#DFA566" /><stop offset="1" stopColor="#A9683A" /></linearGradient>
    <linearGradient id="gTabla" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#D9995A" /><stop offset="1" stopColor="#A9652F" /></linearGradient>
  </defs>
);
type Tono = 'crema' | 'salvia' | 'rosa';
const TON: Record<Tono, [string, string, string]> = {crema: ['#FFF3DF', '#FBD9AE', '#E9A871'], salvia: ['#F6F3DC', '#D5DDB4', '#A9BC8A'], rosa: ['#FFEDE0', '#F9C6A8', '#E58F6E']};
// Cocina desenfocada: ventana con luz, plantas y luces redondas; se mueve despacio con la cámara
export const Fondo: React.FC<{t: number; tono?: Tono; mesa?: number}> = ({t, tono = 'crema', mesa = 1180}) => {
  const [a, b, c] = TON[tono];
  return (
    <g>
      <linearGradient id={`fo${tono}`} x1="0" y1="0" x2="0.3" y2="1"><stop offset="0" stopColor={a} /><stop offset="0.5" stopColor={b} /><stop offset="1" stopColor={c} /></linearGradient>
      <rect x={-300} y={-300} width={1700} height={2600} fill={`url(#fo${tono})`} />
      <g transform={`translate(${-t * 7} 0)`}>
        <g filter="url(#b22)">
          <rect x={40} y={330} width={330} height={560} rx={30} fill="#FFFDF2" opacity={0.85} /><rect x={196} y={330} width={18} height={560} fill={c} opacity={0.5} /><rect x={40} y={590} width={330} height={16} fill={c} opacity={0.5} />
          <rect x={620} y={640} width={620} height={22} fill="#A96A3C" opacity={0.6} />
          {[0, 1, 2].map((i) => <rect key={i} x={690 + i * 130} y={540 - i * 14} width={84} height={100 + i * 14} rx={20} fill={['#D9694A', '#EFD9B4', '#8FA873'][i]} opacity={0.7} />)}
          {Array.from({length: 9}, (_, i) => <ellipse key={i} cx={1000 + rnd(i, 4) * 150} cy={420 + rnd(i, 6) * 330} rx={62} ry={26} fill={i % 2 ? '#6E9A55' : '#8DB46C'} opacity={0.75} transform={`rotate(${rnd(i) * 160} ${1000 + rnd(i, 4) * 150} ${420 + rnd(i, 6) * 330})`} />)}
        </g>
        {Array.from({length: 11}, (_, i) => <circle key={i} cx={rnd(i, 11) * 1200 + Math.sin(t * 0.5 + i) * 14} cy={420 + rnd(i, 12) * 640 + Math.cos(t * 0.6 + i * 2) * 12} r={34 + rnd(i, 13) * 62} fill="url(#gBok)" opacity={0.32 + 0.3 * rnd(i, 14)} />)}
      </g>
      {mesa < 1900 ? <g><rect x={-300} y={mesa} width={1700} height={1100} fill="url(#gMesa)" /><rect x={-300} y={mesa} width={1700} height={1100} fill="#fff" filter="url(#madera)" opacity={0.6} /><rect x={-300} y={mesa - 6} width={1700} height={46} fill="#FFE9C4" opacity={0.55} filter="url(#b8)" /></g> : null}
    </g>
  );
};
export const Vin: React.FC = () => <rect x={-50} y={-50} width={1180} height={2020} fill="url(#gVin2)" />;
export const Sombra: React.FC<{x: number; y: number; rx: number; ry?: number; o?: number}> = ({x, y, rx, ry = rx * 0.2, o = 1}) => <ellipse cx={x} cy={y} rx={rx} ry={ry} fill="url(#gSombra)" opacity={o} />;
export const Vaho: React.FC<{t: number; x: number; y: number; w: number; n?: number; alto?: number; o?: number}> = ({t, x, y, w, n = 9, alto = 420, o = 0.6}) => (
  <g>{Array.from({length: n}, (_, i) => { const q = (t * 0.42 + i / n) % 1; return <ellipse key={i} cx={x + (rnd(i, 3) - 0.5) * w + Math.sin(q * 5 + i) * 40} cy={y - q * alto} rx={50 + q * 90} ry={70 + q * 110} fill="url(#gVaho)" opacity={o * Math.sin(q * Math.PI)} />; })}</g>
);
export type Boca = 'feliz' | 'o' | 'triste' | 'risa';
export const Cara: React.FC<{t: number; x?: number; y?: number; s?: number; mx?: number; my?: number; boca?: Boca; r?: number; sep?: number}> = ({t, x = 0, y = 0, s = 1, mx = 0, my = 0, boca = 'feliz', r = 0, sep = 76}) => {   // ojos de la referencia de Mathias (23-dic): separados, borde negro medio, pupila grande y UN brillo
  const q = (t + 0.9) % 2.3, p = q < 0.14 ? 1 - Math.sin((q / 0.14) * Math.PI) * 0.92 : 1, ab = boca === 'o' ? 1.1 : 1;
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
      <circle cx={-sep - 50} cy={56} r={30} fill="url(#gMejilla)" /><circle cx={sep + 50} cy={56} r={30} fill="url(#gMejilla)" />
      {[-1, 1].map((d) => (
        <g key={d} transform={`translate(${d * sep} 0) scale(${ab} ${p * ab})`}>
          <circle r={38} fill="#fff" stroke="#1C100B" strokeWidth={6.5} />
          <circle cx={mx * 11} cy={my * 11} r={24} fill="#1C100B" /><circle cx={mx * 11 - 8} cy={my * 11 - 9} r={7.5} fill="#fff" />
        </g>
      ))}
      {boca === 'feliz' ? <path d="M-24 62 Q0 86 24 62" stroke="#1C100B" strokeWidth={7} fill="none" strokeLinecap="round" /> : null}
      {boca === 'triste' ? <path d="M-20 78 Q0 60 20 78" stroke="#1C100B" strokeWidth={7} fill="none" strokeLinecap="round" /> : null}
      {boca === 'o' ? <ellipse cy={72} rx={15} ry={19} fill="#5A1A12" stroke="#1C100B" strokeWidth={8} /> : null}
      {boca === 'risa' ? <g><path d="M-32 54 Q0 60 32 54 Q28 98 0 98 Q-28 98 -32 54 Z" fill="#6B1C14" stroke="#1C100B" strokeWidth={8} strokeLinejoin="round" /><path d="M-15 88 Q0 72 15 88 Q0 98 -15 88Z" fill="#F0705A" /></g> : null}
    </g>
  );
};
export const blob = (r: number, n: number, seed: number, amp: number, fase = 0) => {
  const pts = Array.from({length: n}, (_, i) => { const a = (i / n) * Math.PI * 2, q = r * (1 + (rnd(i, seed) - 0.5) * amp + Math.sin(fase + i * 1.7) * 0.012); return [Math.cos(a) * q, Math.sin(a) * q]; });
  const m = (a: number[], b: number[]) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
  const s = m(pts[n - 1], pts[0]);
  return `M${s[0].toFixed(1)} ${s[1].toFixed(1)} ` + pts.map((p, i) => { const e = m(p, pts[(i + 1) % n]); return `Q${p[0].toFixed(1)} ${p[1].toFixed(1)} ${e[0].toFixed(1)} ${e[1].toFixed(1)}`; }).join(' ') + ' Z';
};
// Hilo de queso: ancho en las puntas y fino en medio
export const hilo = (a: P, b: P, w0: number, wm: number, w1: number, comba = 0, n = 22) => {
  const L: string[] = [], R: string[] = [];
  for (let i = 0; i <= n; i++) {
    const u = i / n, x = lerp(a.x, b.x, u) + Math.sin(u * Math.PI) * comba, y = lerp(a.y, b.y, u), w = wm + (w0 - wm) * Math.pow(1 - u, 5) + (w1 - wm) * Math.pow(u, 5);
    L.push(`${(x - w / 2).toFixed(1)} ${y.toFixed(1)}`); R.unshift(`${(x + w / 2).toFixed(1)} ${y.toFixed(1)}`);
  }
  return `M${L.join(' L')} L${R.join(' L')} Z`;
};
// Rótulo pequeño con línea que señala
export const Rot: React.FC<{x: number; y: number; ax: number; ay: number; k: number; children: string; f?: string; c?: string}> = ({x, y, ax, ay, k, children, f = fontFamily, c = '#FFF9EC'}) => {
  if (k <= 0) return null;
  const w = children.length * 25 + 60, e = clamp(k);
  return <g><line x1={x} y1={y} x2={lerp(x, ax, e)} y2={lerp(y, ay, e)} stroke={TINTA} strokeWidth={6} strokeLinecap="round" /><circle cx={ax} cy={ay} r={9 * e} fill={TINTA} /><g transform={`translate(${x} ${y}) scale(${0.6 + 0.4 * ease(e)})`} opacity={e}><rect x={-w / 2} y={-37} width={w} height={74} rx={37} fill={c} stroke={TINTA} strokeWidth={5} /><text y={15} textAnchor="middle" fontFamily={f} fontWeight={800} fontSize={42} fill={TINTA}>{children}</text></g></g>;
};
