// «Cuatro comidas que te hacen ver más atractivo según la ciencia» — el camerino de la comida.
// Un tocador de teatro con espejo de bombillas: en vez de maquillaje entran zanahoria, aguacate, kiwi y lentejas.
// Por dentro: botes de pigmento que pintan, gotas de grasa que hacen de barcas, y una obra en la piel (kiwi albañil, lentejas ladrillo).
import React from 'react';
import {Cam, Chip, Fuente, K, Txt, Vineta, back, clamp, ease, easeIn, easeOut, golpe, lerp, lerpP, prog, rnd} from '../base';
import type {E, P, Tramo} from '../base';
import {CaluCuerpo} from '../CaluCuerpo';

// ───────────────────────── paleta y utilidades ─────────────────────────
const AC = '#F2B544';
const NAR = '#F27A20';
const ROJO = '#E0362C';
const VERDE = '#3FAE5A';
const VERDE2 = '#2C7F40';
const LENTEJA = '#D0803F';
const LADRILLO = '#B9542E';
const PIEL_FRIA = '#E6C2A8';
const PIEL_DORADA = '#E7984E';

const hx = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const mezcla = (a: string, b: string, k: number) => {
  const A = hx(a), B = hx(b);
  return `rgb(${A.map((v, i) => Math.round(lerp(v, B[i], clamp(k)))).join(',')})`;
};
const arco = (a: P, b: P, alto: number, q: number): P => ({x: lerp(a.x, b.x, q), y: lerp(a.y, b.y, q) - Math.sin(Math.PI * clamp(q)) * alto});
const bez = (a: P, m: P, b: P, u: number): P => ({x: (1 - u) * (1 - u) * a.x + 2 * (1 - u) * u * m.x + u * u * b.x, y: (1 - u) * (1 - u) * a.y + 2 * (1 - u) * u * m.y + u * u * b.y});

const AtDefs: React.FC = () => (
  <defs>
    <linearGradient id="atPared" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3C1A2C" /><stop offset="0.55" stopColor="#26101D" /><stop offset="1" stopColor="#12070D" /></linearGradient>
    <linearGradient id="atMadera" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#C88A52" /><stop offset="1" stopColor="#80502A" /></linearGradient>
    <linearGradient id="atFrente" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#6E4022" /><stop offset="1" stopColor="#2E180A" /></linearGradient>
    <linearGradient id="atCristal" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#56677A" /><stop offset="0.5" stopColor="#2C3744" /><stop offset="1" stopColor="#1A2029" /></linearGradient>
    <linearGradient id="atMarco" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#FFE29A" /><stop offset="0.5" stopColor="#E0A63C" /><stop offset="1" stopColor="#9C6A1C" /></linearGradient>
    <linearGradient id="atTerciopelo" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#4E0C1A" /><stop offset="0.25" stopColor="#9A2234" /><stop offset="0.5" stopColor="#5A0E1E" /><stop offset="0.75" stopColor="#8A1C2E" /><stop offset="1" stopColor="#4A0A18" /></linearGradient>
    <radialGradient id="atZana" cx="35%" cy="35%" r="80%"><stop offset="0" stopColor="#FFB566" /><stop offset="0.6" stopColor="#F27A20" /><stop offset="1" stopColor="#C9520F" /></radialGradient>
    <radialGradient id="atPulpa" cx="50%" cy="62%" r="60%"><stop offset="0" stopColor="#FFF6B0" /><stop offset="0.55" stopColor="#CFE07A" /><stop offset="1" stopColor="#7DB044" /></radialGradient>
    <radialGradient id="atKiwi" cx="50%" cy="50%" r="50%"><stop offset="0" stopColor="#F6F8D0" /><stop offset="0.32" stopColor="#BFE052" /><stop offset="1" stopColor="#6AA82C" /></radialGradient>
    <linearGradient id="atFoco" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFF0C0" stopOpacity="0.7" /><stop offset="1" stopColor="#FFF0C0" stopOpacity="0" /></linearGradient>
    <linearGradient id="atFocoV" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#D8FFB0" stopOpacity="0.65" /><stop offset="1" stopColor="#D8FFB0" stopOpacity="0" /></linearGradient>
    <linearGradient id="atPiel" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#EFA383" /><stop offset="0.5" stopColor="#D97C7E" /><stop offset="1" stopColor="#9C3F5E" /></linearGradient>
    <linearGradient id="atIntes" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#521236" /><stop offset="1" stopColor="#1E0614" /></linearGradient>
    <linearGradient id="atCaldo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#F9CF6A" /><stop offset="1" stopColor="#C9772A" /></linearGradient>
    <radialGradient id="atGrasa" cx="35%" cy="35%" r="75%"><stop offset="0" stopColor="#FFF8C4" /><stop offset="1" stopColor="#D9BE3A" /></radialGradient>
    <linearGradient id="atLiquidoC" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#F2F77A" /><stop offset="1" stopColor="#8CC22C" /></linearGradient>
    <linearGradient id="atBoton" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFD873" /><stop offset="1" stopColor="#E59A18" /></linearGradient>
    <linearGradient id="atBotonOk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#4FB36A" /><stop offset="1" stopColor="#226E3A" /></linearGradient>
    <radialGradient id="atRetrato" cx="50%" cy="40%" r="70%"><stop offset="0" stopColor="#6A3A4A" /><stop offset="1" stopColor="#24101A" /></radialGradient>
    <radialGradient id="atNaranjaF" cx="50%" cy="45%" r="70%"><stop offset="0" stopColor="#5A2208" /><stop offset="1" stopColor="#170602" /></radialGradient>
  </defs>
);

// ───────────────────────── piezas del camerino ─────────────────────────
const Cortina: React.FC<{t: number; lado: 1 | -1}> = ({t, lado}) => {
  const X = (x: number) => (lado < 0 ? x : 1080 - x);
  const borde = (y: number) => 112 - y * 0.035 + Math.sin(t * 1.3 + y * 0.006) * 12;
  const ys = Array.from({length: 23}, (_, i) => -200 + i * 110);
  const d = `M${X(-320)} -200 ` + ys.map((y) => `L${X(borde(y))} ${y}`).join(' ') + ` L${X(-320)} 2220 Z`;
  return (
    <g>
      <path d={d} fill="url(#atTerciopelo)" />
      {[10, 46, 82].map((x, i) => (
        <path key={i} d={`M${X(x - 40)} -200 Q${X(x - 10 + Math.sin(t * 0.9 + i) * 12)} 820 ${X(x - 70)} 2200`} stroke="#320510" strokeWidth={16} fill="none" opacity={0.55} />
      ))}
      <path d={ys.map((y, i) => `${i ? 'L' : 'M'}${X(borde(y) - 8)} ${y}`).join(' ')} stroke={AC} strokeWidth={8} fill="none" opacity={0.65} />
    </g>
  );
};

const Camerino: React.FC<{t: number; cortina?: boolean; tinte?: string}> = ({t, cortina = true, tinte}) => (
  <g>
    <rect x={-900} y={-900} width={2880} height={3720} fill="url(#atPared)" />
    {tinte ? <rect x={-900} y={-900} width={2880} height={3720} fill={tinte} opacity={0.18} /> : null}
    {Array.from({length: 18}, (_, i) => <rect key={i} x={-520 + i * 120} y={-900} width={44} height={3720} fill="#fff" opacity={0.022} />)}
    {Array.from({length: 48}, (_, i) => {
      const col = i % 8, fila = Math.floor(i / 8);
      return <path key={i} d="M0 -22 L16 0 L0 22 L-16 0 Z" transform={`translate(${-60 + col * 160 + (fila % 2) * 80} ${140 + fila * 250})`} fill={AC} opacity={0.07} />;
    })}
    {Array.from({length: 16}, (_, i) => (
      <circle key={i} cx={rnd(i, 3) * 1080 + Math.sin(t * 0.7 + i) * 30} cy={((rnd(i, 5) * 1700 - t * (16 + rnd(i) * 22)) % 1700 + 1700) % 1700 + 150} r={3 + rnd(i, 8) * 4} fill="#FFE7A8" opacity={0.2} />
    ))}
    {cortina ? <><Cortina t={t} lado={-1} /><Cortina t={t} lado={1} /></> : null}
  </g>
);

const Foco: React.FC<{x: number; y: number; on: boolean; b?: number; r?: number}> = ({x, y, on, b = 1, r = 22}) => (
  <g transform={`translate(${x} ${y})`}>
    {on ? <circle r={r * 2.3} fill={AC} opacity={0.2 * b} /> : null}
    {on ? <circle r={r * 1.5} fill="#FFE9A8" opacity={0.38 * b} /> : null}
    <circle r={r} fill={on ? '#FFF7DC' : '#5E4A2E'} stroke={K.linea} strokeWidth={Math.max(3, r * 0.22)} />
    <circle cx={-r * 0.3} cy={-r * 0.35} r={r * 0.3} fill="#fff" opacity={on ? 0.95 : 0.22} />
  </g>
);

// Reflejos del camerino dentro del cristal: luces desenfocadas que flotan
const Reflejos: React.FC<{t: number; x: number; y: number; w: number; h: number}> = ({t, x, y, w, h}) => (
  <g>
    {Array.from({length: 9}, (_, i) => (
      <circle key={i} cx={x + rnd(i, 121) * w + Math.sin(t * 0.8 + i) * 40} cy={y + rnd(i, 122) * h * 0.75 + Math.cos(t * 0.6 + i) * 30} r={40 + rnd(i, 123) * 70} fill={i % 3 ? '#FFD98A' : '#FF9A6A'} opacity={0.1 + 0.06 * Math.sin(t * 2 + i)} />
    ))}
    {Array.from({length: 8}, (_, i) => <circle key={`f${i}`} cx={x + 60 + i * ((w - 120) / 7)} cy={y + h * 0.18} r={16} fill="#FFF3C8" opacity={0.18} />)}
    <path d={`M${x} ${y + h * 0.62} Q${x + w / 2} ${y + h * 0.55} ${x + w} ${y + h * 0.62} L${x + w} ${y + h} L${x} ${y + h} Z`} fill="#3A2A1A" opacity={0.35} />
  </g>
);

// Espejo de camerino con bombillas alrededor; luz (0-1) enciende las bombillas en orden; ola las hace parpadear en onda
const Espejo: React.FC<{id: string; t: number; x: number; y: number; w: number; h: number; luz: number; ola?: number; children?: React.ReactNode}> = ({id, t, x, y, w, h, luz, ola = 0, children}) => {
  const focos: P[] = [];
  const nx = Math.round(w / 95), ny = Math.round(h / 95);
  for (let i = 0; i <= nx; i++) focos.push({x: x + (w * i) / nx, y: y});
  for (let i = 1; i <= ny; i++) focos.push({x: x + w, y: y + (h * i) / ny});
  for (let i = nx - 1; i >= 0; i--) focos.push({x: x + (w * i) / nx, y: y + h});
  for (let i = ny - 1; i >= 1; i--) focos.push({x: x, y: y + (h * i) / ny});
  const N = focos.length;
  const brillo = (t * 70) % 900;
  return (
    <g>
      <rect x={x - 48} y={y - 48} width={w + 96} height={h + 96} rx={38} fill="url(#atMarco)" stroke={K.linea} strokeWidth={9} />
      <rect x={x - 24} y={y - 24} width={w + 48} height={h + 48} rx={22} fill="#5A3A14" stroke={K.linea} strokeWidth={6} />
      <clipPath id={`clipEsp${id}`}><rect x={x} y={y} width={w} height={h} rx={10} /></clipPath>
      <g clipPath={`url(#clipEsp${id})`}>
        <rect x={x} y={y} width={w} height={h} fill="url(#atCristal)" />
        <rect x={x} y={y} width={w} height={h} fill="#FFE2A0" opacity={0.12 * luz} />
        {children}
        <path d={`M${x - 200 + brillo} ${y + h} L${x + 80 + brillo} ${y} L${x + 170 + brillo} ${y} L${x - 110 + brillo} ${y + h} Z`} fill="#fff" opacity={0.07} />
        <path d={`M${x - 330 + brillo} ${y + h} L${x - 50 + brillo} ${y} L${x - 20 + brillo} ${y} L${x - 300 + brillo} ${y + h} Z`} fill="#fff" opacity={0.06} />
      </g>
      {focos.map((p, i) => {
        const on = i / N < luz;
        const b = on ? lerp(1, 0.45 + 0.55 * (0.5 + 0.5 * Math.sin(t * 10 - i * 0.7)), ola) : 0;
        return <Foco key={i} x={p.x} y={p.y} on={on} b={b} />;
      })}
    </g>
  );
};

const Tocador: React.FC<{y: number; x0?: number; x1?: number}> = ({y, x0 = -300, x1 = 1380}) => (
  <g>
    <rect x={x0 - 40} y={y + 58} width={x1 - x0 + 80} height={1000} fill="url(#atFrente)" stroke={K.linea} strokeWidth={8} />
    {[210, 870].map((cx) => (
      <g key={cx}>
        <rect x={cx - 190} y={y + 110} width={380} height={150} rx={16} fill="#5A321A" stroke={K.linea} strokeWidth={6} />
        <rect x={cx - 172} y={y + 126} width={344} height={8} rx={4} fill="#fff" opacity={0.08} />
        <circle cx={cx} cy={y + 185} r={16} fill="url(#atMarco)" stroke={K.linea} strokeWidth={5} />
      </g>
    ))}
    <path d={`M${x0} ${y} L${x1} ${y} L${x1 + 40} ${y + 60} L${x0 - 40} ${y + 60} Z`} fill="url(#atMadera)" stroke={K.linea} strokeWidth={8} strokeLinejoin="round" />
    {[0, 1, 2].map((i) => <path key={i} d={`M${x0 + 60 + i * 370} ${y + 18 + i * 10} q120 -6 260 4`} stroke="#8A5A30" strokeWidth={4} fill="none" opacity={0.55} />)}
    <path d={`M${x0} ${y + 6} L${x1} ${y + 6}`} stroke="#F2C48E" strokeWidth={5} opacity={0.55} />
  </g>
);

const Destello: React.FC<{x: number; y: number; k: number; s?: number; c?: string}> = ({x, y, k, s = 1, c = '#FFF6D0'}) => {
  if (k <= 0 || k >= 1) return null;
  return (
    <g transform={`translate(${x} ${y}) rotate(${k * 90}) scale(${s * Math.sin(k * Math.PI)})`}>
      <path d="M0 -40 C6 -8 8 -6 40 0 C8 6 6 8 0 40 C-6 8 -8 6 -40 0 C-8 -6 -6 -8 0 -40 Z" fill={c} stroke={K.linea} strokeWidth={4} strokeLinejoin="round" />
    </g>
  );
};

const Polvo: React.FC<{x: number; y: number; k: number; s?: number}> = ({x, y, k, s = 1}) => {
  if (k <= 0 || k >= 1) return null;
  return (
    <g opacity={1 - k}>
      {[-1, 1].map((l) => [0, 1, 2].map((i) => <circle key={`${l}${i}`} cx={x + l * (30 + k * (60 + i * 40)) * s} cy={y - i * 14 * s - k * 20} r={(16 - i * 3) * s * (0.6 + k)} fill="#EAD9C0" opacity={0.6} />))}
    </g>
  );
};

// ───────────────────────── caras ─────────────────────────
const Ojos: React.FC<{x: number; y: number; sep: number; r?: number; mira?: P; cerrados?: boolean}> = ({x, y, sep, r = 12, mira = {x: 0, y: 0}, cerrados = false}) => (
  <g transform={`translate(${x} ${y})`}>
    {[-1, 1].map((l) =>
      cerrados ? (
        <path key={l} d={`M${l * sep - r} 2 Q${l * sep} ${-r} ${l * sep + r} 2`} stroke={K.linea} strokeWidth={Math.max(3, r * 0.4)} fill="none" strokeLinecap="round" />
      ) : (
        <g key={l}>
          <ellipse cx={l * sep} cy={0} rx={r} ry={r * 1.2} fill="#fff" stroke={K.linea} strokeWidth={Math.max(2.5, r * 0.36)} />
          <circle cx={l * sep + mira.x * r * 0.42} cy={mira.y * r * 0.5 + 1} r={r * 0.56} fill={K.linea} />
          <circle cx={l * sep + mira.x * r * 0.42 + r * 0.2} cy={mira.y * r * 0.5 - r * 0.2} r={r * 0.2} fill="#fff" />
        </g>
      ),
    )}
  </g>
);

type Gesto = 'sonrisa' | 'o' | 'feliz' | 'seria';
const Boca: React.FC<{x: number; y: number; tipo?: Gesto; s?: number}> = ({x, y, tipo = 'sonrisa', s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {tipo === 'sonrisa' ? <path d="M-18 -2 Q0 16 18 -2" stroke={K.linea} strokeWidth={6} fill="none" strokeLinecap="round" /> : null}
    {tipo === 'o' ? <ellipse cx={0} cy={4} rx={9} ry={12} fill="#5B2A22" stroke={K.linea} strokeWidth={5} /> : null}
    {tipo === 'feliz' ? <path d="M-20 -4 Q0 30 20 -4 Z" fill="#5B2A22" stroke={K.linea} strokeWidth={5} strokeLinejoin="round" /> : null}
    {tipo === 'seria' ? <path d="M-14 6 Q0 -2 14 6" stroke={K.linea} strokeWidth={6} fill="none" strokeLinecap="round" /> : null}
  </g>
);

// ───────────────────────── los cuatro alimentos ─────────────────────────
const CUERPO_Z = 'M-62 -290 C-66 -200 -40 -90 0 0 C40 -90 66 -200 62 -290 C44 -318 -44 -318 -62 -290 Z';
// Zanahoria de pie sobre la punta (origen en la punta)
const Zanahoria: React.FC<{x: number; y: number; s?: number; r?: number; hojas?: number; mira?: P; boca?: Gesto; cerrados?: boolean}> = ({x, y, s = 1, r = 0, hojas = 0, mira = {x: 0, y: 0}, boca = 'sonrisa', cerrados = false}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <ellipse cx={0} cy={4} rx={64} ry={11} fill="#000" opacity={0.3} />
    <g transform={`translate(0 -298) rotate(${hojas})`}>
      <path d="M0 0 C-40 -30 -80 -80 -66 -130 C-40 -96 -14 -60 0 0 Z" fill={VERDE2} stroke={K.linea} strokeWidth={7} strokeLinejoin="round" transform={`rotate(${-hojas * 0.7})`} />
      <path d="M0 0 C40 -30 80 -80 66 -130 C40 -96 14 -60 0 0 Z" fill={VERDE2} stroke={K.linea} strokeWidth={7} strokeLinejoin="round" transform={`rotate(${hojas * 0.5})`} />
      <path d="M0 0 C-24 -50 -18 -120 6 -164 C26 -112 22 -50 0 0 Z" fill={VERDE} stroke={K.linea} strokeWidth={7} strokeLinejoin="round" />
      <path d="M2 -22 C4 -70 6 -112 6 -150" stroke="#9BE884" strokeWidth={5} fill="none" opacity={0.6} strokeLinecap="round" />
    </g>
    <path d={CUERPO_Z} fill="url(#atZana)" stroke={K.linea} strokeWidth={8} strokeLinejoin="round" />
    {[[-60, -240, 24], [58, -184, -22], [-52, -128, 20], [42, -76, -16], [-28, -38, 12]].map(([a, b, w], i) => (
      <path key={i} d={`M${a} ${b} q${w * 0.6} -6 ${w * 1.6} 4`} stroke="#B84A10" strokeWidth={6} fill="none" strokeLinecap="round" />
    ))}
    <path d="M-40 -272 C-46 -200 -32 -130 -10 -62" stroke="#FFD6A0" strokeWidth={10} fill="none" strokeLinecap="round" opacity={0.55} />
    <Ojos x={0} y={-226} sep={24} r={13} mira={mira} cerrados={cerrados} />
    <circle cx={-40} cy={-196} r={9} fill="#FF5A3A" opacity={0.35} /><circle cx={40} cy={-196} r={9} fill="#FF5A3A" opacity={0.35} />
    <Boca x={0} y={-192} tipo={boca} s={0.85} />
  </g>
);

const PALTA = 'M0 -300 C46 -300 66 -240 74 -184 C104 -130 120 -60 88 -22 C58 8 -58 8 -88 -22 C-120 -60 -104 -130 -74 -184 C-66 -240 -46 -300 0 -300 Z';
const MitadPalta: React.FC<{hueso: boolean; brillo?: number; mira?: P; boca?: Gesto}> = ({hueso, brillo = 0, mira = {x: 0, y: 0}, boca = 'sonrisa'}) => (
  <g>
    <path d={PALTA} fill="#28501C" stroke={K.linea} strokeWidth={8} strokeLinejoin="round" />
    <path d={PALTA} transform="translate(0 -12) scale(0.86) translate(0 14)" fill="url(#atPulpa)" />
    <path d="M-48 -230 C-70 -180 -78 -120 -66 -70" stroke="#fff" strokeWidth={9} fill="none" opacity={0.35} strokeLinecap="round" />
    {hueso ? (
      <g transform="translate(0 -108)">
        {brillo > 0 ? <circle r={70 + brillo * 30} fill={AC} opacity={0.35 * brillo} /> : null}
        <circle r={54} fill="#7A4524" stroke={K.linea} strokeWidth={7} />
        <path d="M-30 -26 C-20 -42 6 -46 22 -36" stroke="#C88A5A" strokeWidth={9} fill="none" strokeLinecap="round" />
        <Ojos x={0} y={-4} sep={18} r={10} mira={mira} />
        <Boca x={0} y={24} tipo={boca} s={0.6} />
      </g>
    ) : (
      <g transform="translate(0 -108)">
        <ellipse rx={54} ry={56} fill="#B8CF62" stroke="#7E9A3A" strokeWidth={6} />
        <ellipse cx={-10} cy={-8} rx={30} ry={26} fill="#D6E58A" opacity={0.7} />
      </g>
    )}
  </g>
);
// Aguacate: entero (abre = 0, sin corte), medio cortado (corte) o abriéndose en dos (abre 0→1). Origen abajo en el centro.
const Aguacate: React.FC<{x: number; y: number; s?: number; r?: number; abre?: number; corte?: boolean; brillo?: number; mira?: P; boca?: Gesto}> = ({x, y, s = 1, r = 0, abre = 0, corte = false, brillo = 0, mira = {x: 0, y: 0}, boca = 'sonrisa'}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <ellipse cx={0} cy={4} rx={96 + abre * 90} ry={13} fill="#000" opacity={0.3} />
    {abre > 0 ? (
      <>
        <g transform={`translate(${abre * 104} 0) rotate(${abre * 14}) scale(0.92)`}><MitadPalta hueso={false} /></g>
        <g transform={`translate(${-abre * 104} 0) rotate(${-abre * 14}) scale(0.92)`}><MitadPalta hueso brillo={brillo} mira={mira} boca={boca} /></g>
      </>
    ) : corte ? (
      <MitadPalta hueso brillo={brillo} mira={mira} boca={boca} />
    ) : (
      <g>
        <path d={PALTA} fill="#2E5A20" stroke={K.linea} strokeWidth={8} strokeLinejoin="round" />
        {Array.from({length: 22}, (_, i) => <circle key={i} cx={(rnd(i, 21) - 0.5) * 150} cy={-30 - rnd(i, 22) * 250} r={4 + rnd(i, 23) * 3} fill="#1C3A12" opacity={0.6} />)}
        <path d="M-46 -236 C-66 -190 -76 -120 -62 -64" stroke="#8FBF5A" strokeWidth={11} fill="none" opacity={0.5} strokeLinecap="round" />
        <rect x={-6} y={-318} width={12} height={24} rx={5} fill="#5A3A1A" stroke={K.linea} strokeWidth={4} />
        <Ojos x={0} y={-160} sep={26} r={14} mira={mira} />
        <Boca x={0} y={-118} tipo={boca} s={0.9} />
      </g>
    )}
  </g>
);

const Casco: React.FC<{s?: number}> = ({s = 1}) => (
  <g transform={`scale(${s})`}>
    <path d="M-100 -104 C-100 -204 100 -204 100 -104 Z" fill="#FFC21A" stroke={K.linea} strokeWidth={7} strokeLinejoin="round" />
    <rect x={-128} y={-112} width={256} height={22} rx={11} fill="#FFC21A" stroke={K.linea} strokeWidth={6} />
    <path d="M-14 -196 L-14 -112 M14 -196 L14 -112" stroke="#E09A00" strokeWidth={8} />
    <path d="M-70 -150 C-60 -180 -30 -192 -6 -194" stroke="#fff" strokeWidth={8} fill="none" opacity={0.6} strokeLinecap="round" />
  </g>
);

// Kiwi partido, de canto como una rueda (origen en el centro, radio ~128)
const Kiwi: React.FC<{x: number; y: number; s?: number; r?: number; gira?: number; casco?: number; mira?: P; boca?: Gesto; manoI?: P; manoD?: P; herramienta?: React.ReactNode; cerrados?: boolean; aplasta?: number}> = ({x, y, s = 1, r = 0, gira = 0, casco = 0, mira = {x: 0, y: 0}, boca = 'sonrisa', manoI, manoD, herramienta, cerrados = false, aplasta = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s * (1 + aplasta * 0.12)} ${s * (1 - aplasta * 0.12)})`}>
    <ellipse cx={0} cy={134} rx={110} ry={14} fill="#000" opacity={0.3} />
    {manoI ? <line x1={-104} y1={24} x2={manoI.x} y2={manoI.y} stroke="#5A3A1A" strokeWidth={13} strokeLinecap="round" /> : null}
    {manoD ? <line x1={104} y1={24} x2={manoD.x} y2={manoD.y} stroke="#5A3A1A" strokeWidth={13} strokeLinecap="round" /> : null}
    <circle r={128} fill="#7A4E26" stroke={K.linea} strokeWidth={8} />
    {Array.from({length: 40}, (_, i) => { const a = (i / 40) * Math.PI * 2 + gira * 0.01; return <line key={i} x1={Math.cos(a) * 128} y1={Math.sin(a) * 128} x2={Math.cos(a) * 140} y2={Math.sin(a) * 140} stroke="#7A4E26" strokeWidth={4} strokeLinecap="round" />; })}
    <circle r={110} fill="url(#atKiwi)" />
    <g transform={`rotate(${gira})`}>
      {Array.from({length: 18}, (_, i) => { const a = (i / 18) * Math.PI * 2; return <line key={i} x1={Math.cos(a) * 42} y1={Math.sin(a) * 42} x2={Math.cos(a) * 100} y2={Math.sin(a) * 100} stroke="#fff" strokeWidth={5} opacity={0.3} strokeLinecap="round" />; })}
      {Array.from({length: 24}, (_, i) => { const a = (i / 24) * Math.PI * 2, rr = 58 + (i % 2) * 10; return <ellipse key={i} cx={Math.cos(a) * rr} cy={Math.sin(a) * rr} rx={4.5} ry={9} transform={`rotate(${(a * 180) / Math.PI + 90} ${Math.cos(a) * rr} ${Math.sin(a) * rr})`} fill="#1E1408" />; })}
      <ellipse rx={34} ry={30} fill="#FBFBE6" stroke="#E2E8B0" strokeWidth={4} />
    </g>
    <path d="M-80 -60 C-60 -90 -20 -104 14 -100" stroke="#fff" strokeWidth={9} fill="none" opacity={0.4} strokeLinecap="round" />
    <Ojos x={0} y={-54} sep={30} r={15} mira={mira} cerrados={cerrados} />
    <Boca x={0} y={64} tipo={boca} s={0.9} />
    {manoD && herramienta ? <g transform={`translate(${manoD.x} ${manoD.y})`}>{herramienta}</g> : null}
    {manoI ? <circle cx={manoI.x} cy={manoI.y} r={17} fill="#8A5A2B" stroke={K.linea} strokeWidth={5} /> : null}
    {manoD ? <circle cx={manoD.x} cy={manoD.y} r={17} fill="#8A5A2B" stroke={K.linea} strokeWidth={5} /> : null}
    {casco > 0 ? <g transform={`translate(0 ${-(1 - casco) * 700})`}><Casco /></g> : null}
  </g>
);

const MONTON = 'M-112 0 C-106 -62 -62 -112 0 -114 C62 -112 106 -62 112 0 Z';
const Lentejas: React.FC<{x: number; y: number; s?: number; mira?: P; boca?: Gesto; aplasta?: number}> = ({x, y, s = 1, mira = {x: 0, y: 0}, boca = 'sonrisa', aplasta = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s * (1 + aplasta * 0.15)} ${s * (1 - aplasta * 0.15)})`}>
    <ellipse cx={0} cy={4} rx={124} ry={14} fill="#000" opacity={0.3} />
    <path d={MONTON} fill="#A85A28" stroke={K.linea} strokeWidth={7} strokeLinejoin="round" />
    {Array.from({length: 30}, (_, i) => {
      const a = rnd(i, 11) * Math.PI, rr = Math.sqrt(rnd(i, 12)) * 0.9;
      const lx = Math.cos(a) * 98 * rr, ly = -Math.sin(a) * 98 * rr - 6;
      return <ellipse key={i} cx={lx} cy={ly} rx={13} ry={8} transform={`rotate(${rnd(i, 13) * 180 - 90} ${lx} ${ly})`} fill={i % 3 ? LENTEJA : '#C06C30'} stroke="#6E3614" strokeWidth={2.5} />;
    })}
    <path d="M-70 -64 C-50 -92 -20 -104 10 -104" stroke="#fff" strokeWidth={8} fill="none" opacity={0.35} strokeLinecap="round" />
    <Ojos x={0} y={-64} sep={22} r={12} mira={mira} />
    <Boca x={0} y={-30} tipo={boca} s={0.8} />
  </g>
);

// Lenteja que se vuelve ladrillo (k 0 → 1)
const LentejaLadrillo: React.FC<{x: number; y: number; k: number; r?: number; s?: number}> = ({x, y, k, r = 0, s = 1}) => {
  const w = lerp(30, 66, k), h = lerp(18, 32, k), rx = lerp(9, 5, k);
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={rx} fill={mezcla(LENTEJA, LADRILLO, k)} stroke={K.linea} strokeWidth={4} />
      {k > 0.5 ? <path d={`M${-w / 2 + 6} ${-h / 2 + 6} L${w / 2 - 10} ${-h / 2 + 6}`} stroke="#F0A070" strokeWidth={4} opacity={0.7 * (k - 0.5) * 2} strokeLinecap="round" /> : <ellipse cx={-4} cy={-3} rx={6} ry={3} fill="#fff" opacity={0.35} />}
    </g>
  );
};

// Bote de pigmento con patitas y ojos (origen abajo)
const Bote: React.FC<{x: number; y: number; s?: number; r?: number; color?: string; mira?: P; paso?: number; o?: number; cerrados?: boolean}> = ({x, y, s = 1, r = 0, color = NAR, mira = {x: 0, y: 0}, paso = 0, o = 1, cerrados = false}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} opacity={o}>
    <line x1={-12} y1={-8} x2={-13 + Math.sin(paso) * 9} y2={6} stroke={K.linea} strokeWidth={7} strokeLinecap="round" />
    <line x1={12} y1={-8} x2={13 - Math.sin(paso) * 9} y2={6} stroke={K.linea} strokeWidth={7} strokeLinecap="round" />
    <rect x={-30} y={-80} width={60} height={74} rx={14} fill={color} stroke={K.linea} strokeWidth={6} />
    <rect x={-30} y={-60} width={60} height={28} fill={K.crema} stroke={K.linea} strokeWidth={4} />
    <rect x={-25} y={-98} width={50} height={20} rx={6} fill="#3A2416" stroke={K.linea} strokeWidth={5} />
    <rect x={-22} y={-74} width={8} height={58} rx={4} fill="#fff" opacity={0.35} />
    <Ojos x={0} y={-46} sep={11} r={7} mira={mira} cerrados={cerrados} />
  </g>
);

// Gota de grasa que hace de barca, con botes a bordo
const Barca: React.FC<{x: number; y: number; s?: number; t: number; n?: number}> = ({x, y, s = 1, t, n = 2}) => (
  <g transform={`translate(${x} ${y + Math.sin(t * 6 + x * 0.02) * 6}) rotate(${Math.sin(t * 5 + x * 0.03) * 4}) scale(${s})`}>
    {[0, 1, 2].map((i) => <path key={i} d={`M${-104 - i * 28} ${10 + i * 6} q-16 -7 -32 0`} stroke="#FFE7A8" strokeWidth={5} fill="none" opacity={0.6 - i * 0.18} strokeLinecap="round" />)}
    {Array.from({length: n}, (_, i) => <Bote key={i} x={-36 + i * 40} y={-12} s={0.55} color={i % 2 ? ROJO : NAR} mira={{x: 0.8, y: -0.2}} />)}
    <path d="M-96 -14 C-84 32 72 36 104 -16 C62 -4 -40 -4 -96 -14 Z" fill="url(#atGrasa)" stroke={K.linea} strokeWidth={6} strokeLinejoin="round" />
    <path d="M104 -16 C118 -34 116 -52 98 -66 C100 -44 98 -28 88 -12 Z" fill="url(#atGrasa)" stroke={K.linea} strokeWidth={5} strokeLinejoin="round" />
    <path d="M-72 -4 C-30 8 30 8 72 -2" stroke="#fff" strokeWidth={5} fill="none" opacity={0.6} strokeLinecap="round" />
  </g>
);

const GotaGrasa: React.FC<{x: number; y: number; s?: number; r?: number}> = ({x, y, s = 1, r = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <path d="M0 -34 C16 -10 28 4 28 18 C28 34 16 44 0 44 C-16 44 -28 34 -28 18 C-28 4 -16 -10 0 -34 Z" fill="url(#atGrasa)" stroke={K.linea} strokeWidth={5} />
    <ellipse cx={-9} cy={14} rx={6} ry={9} fill="#fff" opacity={0.6} />
  </g>
);

const Pintalabios: React.FC<{x: number; y: number; r?: number}> = ({x, y, r = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${r})`}>
    <rect x={-26} y={-92} width={52} height={92} rx={6} fill="#2A2230" stroke={K.linea} strokeWidth={6} />
    <rect x={-22} y={-130} width={44} height={40} rx={4} fill="url(#atMarco)" stroke={K.linea} strokeWidth={5} />
    <path d="M-16 -130 L-16 -182 L16 -204 L16 -130 Z" fill="#C8243C" stroke={K.linea} strokeWidth={5} strokeLinejoin="round" />
    <rect x={-18} y={-84} width={8} height={70} rx={4} fill="#fff" opacity={0.25} />
  </g>
);

const Brocha: React.FC<{x: number; y: number; r?: number}> = ({x, y, r = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${r})`}>
    <rect x={-12} y={-150} width={24} height={150} rx={10} fill="#7A4A26" stroke={K.linea} strokeWidth={5} />
    <rect x={-18} y={-192} width={36} height={46} rx={6} fill="#C9CCD2" stroke={K.linea} strokeWidth={5} />
    <path d="M-20 -190 C-52 -232 -42 -302 0 -312 C42 -302 52 -232 20 -190 Z" fill="#E8B0A0" stroke={K.linea} strokeWidth={5} strokeLinejoin="round" />
    <path d="M-6 -204 C-14 -244 -10 -282 0 -298" stroke="#fff" strokeWidth={5} opacity={0.5} fill="none" strokeLinecap="round" />
  </g>
);

// Los cuatro sobre el tocador (pose: golpe de lucimiento por alimento)
const IDA = [110, 265, 425, 595];
const FIN = [235, 435, 645, 845];
const Cuatro: React.FC<{t: number; X: number[]; y: number; s?: number; salto?: number[]; pose?: number[]; mira?: P}> = ({t, X, y, s = 1, salto = [0, 0, 0, 0], pose = [0, 0, 0, 0], mira = {x: 0, y: 0}}) => (
  <g>
    <Zanahoria x={X[0]} y={y - salto[0]} s={0.82 * s * (1 + pose[0] * 0.06)} hojas={Math.sin(t * 9) * 6 + pose[0] * 30 * Math.sin(t * 30)} mira={mira} boca={pose[0] > 0.15 ? 'feliz' : 'sonrisa'} />
    <Aguacate x={X[1]} y={y - salto[1]} s={0.92 * s} corte brillo={pose[1]} mira={mira} boca={pose[1] > 0.15 ? 'feliz' : 'sonrisa'} r={Math.sin(t * 5 + 1) * 2} />
    <Kiwi x={X[2]} y={y - 118 * s - salto[2]} s={0.9 * s} gira={t * 20 + pose[2] * 260} mira={mira} boca={pose[2] > 0.15 ? 'feliz' : 'sonrisa'} />
    <Lentejas x={X[3]} y={y - salto[3]} s={0.95 * s} mira={mira} boca={pose[3] > 0.15 ? 'feliz' : 'sonrisa'} aplasta={pose[3] * 0.6} />
  </g>
);

// Número hecho de bombillas (5×7)
const DIG: Record<number, string[]> = {
  1: ['00100', '01100', '00100', '00100', '00100', '00100', '01110'],
  2: ['01110', '10001', '00001', '00010', '00100', '01000', '11111'],
  3: ['11110', '00001', '00001', '01110', '00001', '00001', '11110'],
  4: ['00010', '00110', '01010', '10010', '11111', '00010', '00010'],
};
const NumFoco: React.FC<{n: number; x: number; y: number; s?: number; k: number; t: number; marco?: boolean}> = ({n, x, y, s = 1, k, t, marco = true}) => {
  const celdas: P[] = [];
  DIG[n].forEach((fila, j) => fila.split('').forEach((v, i) => { if (v === '1') celdas.push({x: i * 60 + 30, y: j * 60 + 30}); }));
  const N = celdas.length;
  const lleno = k >= 1 ? 1 : 0;
  return (
    <g transform={`translate(${x} ${y}) scale(${s}) translate(-150 0)`}>
      {marco ? <rect x={-40} y={-40} width={380} height={500} rx={34} fill="#1A0D12" stroke={AC} strokeWidth={6} opacity={0.85} /> : null}
      {marco ? <rect x={-26} y={-26} width={352} height={472} rx={24} fill="none" stroke={AC} strokeWidth={2} strokeDasharray="8 10" opacity={0.5} /> : null}
      {lleno > 0 ? <rect x={-40} y={-40} width={380} height={500} rx={34} fill={AC} opacity={0.08 + 0.05 * Math.sin(t * 8)} /> : null}
      {Array.from({length: 35}, (_, i) => <circle key={i} cx={(i % 5) * 60 + 30} cy={Math.floor(i / 5) * 60 + 30} r={6} fill="#3A2A20" />)}
      {celdas.map((p, i) => <Foco key={i} x={p.x} y={p.y} on={k > 0 && i < k * N + 0.001} b={0.75 + 0.25 * Math.sin(t * 7 + i)} r={22} />)}
    </g>
  );
};

// ───────────────────────── piezas de cada mundo ─────────────────────────
// Verduras en blanco que se pintan con una pincelada (k 0 → 1)
const FORMA_V: Record<number, React.ReactNode> = {
  0: (
    <g>
      <path d="M-20 -70 C-70 -92 -112 -60 -114 0 C-116 62 -90 112 -50 118 C-30 120 -14 110 0 102 C14 110 34 120 54 116 C94 108 116 62 112 0 C110 -60 70 -92 20 -70 C10 -64 -10 -64 -20 -70 Z" />
    </g>
  ),
  1: <path d="M0 -82 C72 -86 112 -40 112 10 C112 72 62 106 0 106 C-62 106 -112 72 -112 10 C-112 -40 -72 -86 0 -82 Z" />,
  2: (
    <g>
      <ellipse cx={-74} cy={14} rx={56} ry={88} />
      <ellipse cx={74} cy={14} rx={56} ry={88} />
      <ellipse cx={-34} cy={12} rx={58} ry={98} />
      <ellipse cx={34} cy={12} rx={58} ry={98} />
      <ellipse cx={0} cy={10} rx={50} ry={100} />
    </g>
  ),
};
const COLOR_V = ['#E5352B', '#EE4030', '#F38A24'];
const Verdura: React.FC<{tipo: 0 | 1 | 2; x: number; y: number; k: number; t: number; id: string; s?: number}> = ({tipo, x, y, k, t, id, s = 1}) => (
  <g transform={`translate(${x} ${y}) rotate(${Math.sin(t * 3 + tipo) * 2}) scale(${s})`}>
    <ellipse cx={0} cy={112} rx={110} ry={16} fill="#000" opacity={0.3} />
    <g fill="#F7F2E6" stroke={K.linea} strokeWidth={7} strokeLinejoin="round">{FORMA_V[tipo]}</g>
    <g fill="none" stroke="#C9C0AE" strokeWidth={4} strokeDasharray="10 10" opacity={0.8}>{tipo === 0 ? <path d="M-40 -56 C-56 0 -50 70 -30 108 M40 -56 C56 0 50 70 30 108" /> : null}</g>
    <clipPath id={`clipV${id}`}><rect x={-200} y={-170} width={400 * k} height={340} transform="rotate(-18)" /></clipPath>
    <g clipPath={`url(#clipV${id})`}>
      <g fill={COLOR_V[tipo]} stroke={K.linea} strokeWidth={7} strokeLinejoin="round">{FORMA_V[tipo]}</g>
      {tipo === 0 ? <path d="M-40 -56 C-56 0 -50 70 -30 108 M40 -56 C56 0 50 70 30 108" stroke="#A81E18" strokeWidth={6} fill="none" /> : null}
      {tipo === 2 ? <path d="M-34 -80 C-40 0 -40 60 -34 104 M34 -80 C40 0 40 60 34 104" stroke="#C05A10" strokeWidth={6} fill="none" /> : null}
      <path d="M-70 -30 C-76 10 -66 50 -50 70" stroke="#fff" strokeWidth={10} fill="none" opacity={0.4} strokeLinecap="round" />
    </g>
    {tipo === 0 ? <path d="M0 -66 C-4 -92 8 -112 32 -118" stroke={k > 0.8 ? '#3C8A3A' : '#E8E2D2'} strokeWidth={14} fill="none" strokeLinecap="round" /> : null}
    {tipo === 1 ? <path d="M0 -82 L-30 -104 L-14 -82 L-48 -74 L-12 -68 L0 -42 L12 -68 L48 -74 L14 -82 L30 -104 Z" fill={k > 0.8 ? VERDE : '#E8E2D2'} stroke={K.linea} strokeWidth={5} strokeLinejoin="round" /> : null}
    {tipo === 2 ? <rect x={-12} y={-124} width={24} height={40} rx={6} fill={k > 0.8 ? '#6B4A22' : '#E8E2D2'} stroke={K.linea} strokeWidth={5} transform="rotate(10)" /> : null}
    {k > 0 && k < 1 ? <rect x={-200 + 400 * k - 20} y={-120} width={40} height={240} rx={20} fill={COLOR_V[tipo]} opacity={0.85} transform="rotate(-18)" /> : null}
  </g>
);

// Rodaja de zanahoria vista por dentro
const Rodaja: React.FC<{t: number; x: number; y: number}> = ({t, x, y}) => (
  <g transform={`translate(${x} ${y}) rotate(${t * 6})`}>
    <circle r={330} fill={NAR} opacity={0.15} />
    <circle r={310} fill="#C9520F" stroke={K.linea} strokeWidth={10} />
    <circle r={288} fill="#F58A2C" />
    {Array.from({length: 46}, (_, i) => { const a = rnd(i, 31) * Math.PI * 2, rr = 185 + rnd(i, 32) * 95; return <circle key={i} cx={Math.cos(a) * rr} cy={Math.sin(a) * rr} r={8 + rnd(i, 33) * 9} fill="#FFA54A" opacity={0.55} />; })}
    <circle r={170} fill="none" stroke="#FFB860" strokeWidth={14} />
    <circle r={152} fill="#F9A040" />
    {Array.from({length: 14}, (_, i) => { const a = (i / 14) * Math.PI * 2; return <line key={i} x1={Math.cos(a) * 26} y1={Math.sin(a) * 26} x2={Math.cos(a) * 142} y2={Math.sin(a) * 142} stroke="#FFD08A" strokeWidth={6} opacity={0.75} strokeLinecap="round" />; })}
    <circle r={28} fill="#FFD08A" stroke="#E88A2A" strokeWidth={5} />
    <path d="M-250 -120 A280 280 0 0 1 -60 -272" stroke="#fff" strokeWidth={16} fill="none" opacity={0.25} strokeLinecap="round" />
  </g>
);

// Retrato ilustrado: la misma cara; solo cambia el tono (tono) y el brillo
const Cara: React.FC<{tono: string; brillo: number; t: number}> = ({tono, brillo, t}) => {
  const parp = (t * 60) % 150 < 5 ? 0.15 : 1;
  return (
    <g>
      <path d="M-160 270 C-150 160 -90 128 0 128 C90 128 150 160 160 270 Z" fill="#3F6E8C" stroke={K.linea} strokeWidth={7} />
      <path d="M-40 132 Q0 170 40 132" stroke="#2C5470" strokeWidth={8} fill="none" />
      <rect x={-34} y={64} width={68} height={80} fill={mezcla(tono, '#000000', 0.12)} stroke={K.linea} strokeWidth={7} />
      <path d="M-122 -16 C-142 -150 -60 -204 0 -204 C72 -204 142 -150 126 -8 C122 62 102 112 82 132 L-82 132 C-102 112 -118 62 -122 -16 Z" fill="#3A2418" stroke={K.linea} strokeWidth={7} />
      <ellipse cx={-100} cy={0} rx={16} ry={24} fill={tono} stroke={K.linea} strokeWidth={6} />
      <ellipse cx={100} cy={0} rx={16} ry={24} fill={tono} stroke={K.linea} strokeWidth={6} />
      <ellipse cx={0} cy={-18} rx={100} ry={124} fill={tono} stroke={K.linea} strokeWidth={7} />
      <path d="M-104 -40 C-100 -142 -30 -162 10 -152 C62 -172 112 -122 104 -40 C82 -102 32 -122 -10 -112 C-50 -112 -86 -82 -104 -40 Z" fill="#3A2418" stroke={K.linea} strokeWidth={6} strokeLinejoin="round" />
      <path d="M-60 -36 Q-38 -50 -16 -38 M16 -38 Q38 -50 60 -36" stroke="#3A2418" strokeWidth={8} fill="none" strokeLinecap="round" />
      <g transform={`translate(0 -8) scale(1 ${parp}) translate(0 8)`}>
        <ellipse cx={-38} cy={-8} rx={11} ry={14} fill={K.linea} />
        <ellipse cx={38} cy={-8} rx={11} ry={14} fill={K.linea} />
        <circle cx={-34} cy={-13} r={4} fill="#fff" /><circle cx={42} cy={-13} r={4} fill="#fff" />
      </g>
      <path d="M0 4 Q-10 32 6 36" stroke={mezcla(tono, '#000000', 0.3)} strokeWidth={6} fill="none" strokeLinecap="round" />
      <path d="M-28 60 Q0 80 28 60 Q0 70 -28 60 Z" fill="#C0605A" stroke={K.linea} strokeWidth={4} strokeLinejoin="round" />
      <circle cx={-58} cy={34} r={22} fill="#F07A5A" opacity={0.15 + brillo * 0.25} />
      <circle cx={58} cy={34} r={22} fill="#F07A5A" opacity={0.15 + brillo * 0.25} />
      <ellipse cx={-50} cy={12} rx={20} ry={8} fill="#fff" opacity={brillo * 0.45} transform="rotate(-20 -50 12)" />
      <ellipse cx={50} cy={12} rx={20} ry={8} fill="#fff" opacity={brillo * 0.45} transform="rotate(20 50 12)" />
      <ellipse cx={-30} cy={-108} rx={36} ry={10} fill="#fff" opacity={0.12 + brillo * 0.2} transform="rotate(-14 -30 -108)" />
    </g>
  );
};

const Retrato: React.FC<{id: string; x: number; y: number; tono: string; brillo: number; t: number; luces: number; sombra?: number}> = ({id, x, y, tono, brillo, t, luces, sombra = 0}) => {
  const W = 360, H = 470;
  const focos: P[] = [];
  for (let i = 0; i < 5; i++) focos.push({x: -W / 2 - 30 + ((W + 60) * i) / 4, y: -H / 2 - 30});
  for (let i = 1; i < 6; i++) focos.push({x: W / 2 + 30, y: -H / 2 - 30 + ((H + 60) * i) / 6});
  for (let i = 3; i >= 0; i--) focos.push({x: -W / 2 - 30 + ((W + 60) * i) / 4, y: H / 2 + 30});
  for (let i = 5; i >= 1; i--) focos.push({x: -W / 2 - 30, y: -H / 2 - 30 + ((H + 60) * i) / 6});
  return (
    <g transform={`translate(${x} ${y})`}>
      {luces > 0 ? <rect x={-W / 2 - 90} y={-H / 2 - 90} width={W + 180} height={H + 180} rx={60} fill={AC} opacity={0.18 * luces} /> : null}
      <rect x={-W / 2 - 34} y={-H / 2 - 34} width={W + 68} height={H + 68} rx={18} fill="url(#atMarco)" stroke={K.linea} strokeWidth={8} />
      {[[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([a, b], i) => <circle key={i} cx={a * (W / 2 + 17)} cy={b * (H / 2 + 17)} r={20} fill="#FFE29A" stroke={K.linea} strokeWidth={5} />)}
      <clipPath id={`clipR${id}`}><rect x={-W / 2} y={-H / 2} width={W} height={H} rx={8} /></clipPath>
      <g clipPath={`url(#clipR${id})`}>
        <rect x={-W / 2} y={-H / 2} width={W} height={H} fill="url(#atRetrato)" />
        <circle cx={0} cy={-40} r={190} fill={mezcla('#8A6A7A', AC, brillo)} opacity={0.25} />
        <g transform={`translate(0 40) scale(0.86) rotate(${Math.sin(t * 2.2) * 1.5})`}><Cara tono={tono} brillo={brillo} t={t + x * 0.01} /></g>
        <rect x={-W / 2} y={-H / 2} width={W} height={H} fill="#000" opacity={sombra} />
      </g>
      <rect x={-W / 2} y={-H / 2} width={W} height={H} rx={8} fill="none" stroke={K.linea} strokeWidth={6} />
      {focos.map((p, i) => <Foco key={i} x={p.x} y={p.y} on={i / focos.length < luces} r={13} b={0.7 + 0.3 * Math.sin(t * 12 - i)} />)}
    </g>
  );
};

// Intestino: fondo, canal y muro con compuerta y candado en forma de gota
const Tripa: React.FC<{t: number; luzD?: number}> = ({t, luzD = 0}) => (
  <g>
    <rect x={-900} y={-900} width={2880} height={3720} fill="url(#atIntes)" />
    {Array.from({length: 8}, (_, i) => (
      <path key={i} d={`M-400 ${300 + i * 150} ` + Array.from({length: 12}, (_, j) => `Q${-300 + j * 180} ${300 + i * 150 + (j % 2 ? -40 : 40) + Math.sin(t * 1.5 + i + j) * 10} ${-210 + j * 180} ${300 + i * 150}`).join(' ')} stroke="#7A2050" strokeWidth={18} fill="none" opacity={0.35} />
    ))}
    {Array.from({length: 22}, (_, i) => <circle key={i} cx={rnd(i, 41) * 1400 - 160 + Math.sin(t + i) * 20} cy={((rnd(i, 42) * 2000 - t * (20 + rnd(i, 43) * 30)) % 2000 + 2000) % 2000 - 100} r={4 + rnd(i, 44) * 8} fill="#fff" opacity={0.08} />)}
    <rect x={752} y={-900} width={1400} height={3720} fill="#FFB060" opacity={0.06 + luzD * 0.22} />
    {Array.from({length: 5}, (_, i) => {
      const cx = 860 + (i % 2) * 120, cy = 560 + i * 120;
      return (
        <g key={i} transform={`translate(${cx} ${cy}) scale(${1 + Math.sin(t * 3 + i) * 0.03})`}>
          <ellipse rx={56} ry={46} fill={mezcla('#7A3A5A', '#F2B06A', luzD)} stroke={K.linea} strokeWidth={6} opacity={0.9} />
          <circle cx={-14} cy={6} r={14} fill={mezcla('#4A1A36', '#E07A2A', luzD)} />
        </g>
      );
    })}
  </g>
);

const Canal: React.FC<{t: number}> = ({t}) => (
  <g>
    <rect x={-700} y={1326} width={2500} height={1400} fill="#3A0A20" />
    <path d={`M-700 1200 ${Array.from({length: 32}, (_, i) => `L${-700 + i * 90} ${1200 + Math.sin(t * 4 + i * 0.8) * 8}`).join(' ')} L2200 1330 L-700 1330 Z`} fill="url(#atCaldo)" opacity={0.85} />
    {Array.from({length: 12}, (_, i) => <rect key={i} x={((rnd(i, 51) * 1900 + t * 280) % 1900) - 450} y={1232 + rnd(i, 52) * 80} width={90} height={7} rx={3.5} fill="#FFF0C0" opacity={0.35} />)}
    <rect x={-700} y={1322} width={2500} height={14} fill="#1E0412" />
  </g>
);

const Muro: React.FC<{t: number; abre: number; luz: number}> = ({t, abre, luz}) => (
  <g>
    <g transform={`translate(0 ${-abre * 380})`}>
      {[0, 1, 2, 3].map((i) => <rect key={i} x={636 + i * 32} y={950} width={14} height={372} rx={6} fill="#8E4A64" stroke={K.linea} strokeWidth={5} />)}
      {[1040, 1140, 1240].map((y) => <rect key={y} x={628} y={y} width={124} height={12} rx={5} fill="#8E4A64" stroke={K.linea} strokeWidth={4} />)}
      <path d="M636 1322 l7 20 l7 -20 M668 1322 l7 20 l7 -20 M700 1322 l7 20 l7 -20 M732 1322 l7 20 l7 -20" fill="#8E4A64" stroke={K.linea} strokeWidth={4} />
    </g>
    <rect x={628} y={-900} width={124} height={1862} fill="#B9456A" stroke={K.linea} strokeWidth={8} />
    <rect x={628} y={1336} width={124} height={1600} fill="#B9456A" stroke={K.linea} strokeWidth={8} />
    {Array.from({length: 30}, (_, i) => {
      const y = -860 + i * 110;
      if (y > 900 && y < 1360) return null;
      return (
        <g key={i}>
          <circle cx={628} cy={y + Math.sin(t * 2 + i) * 6} r={30} fill="#D9668A" stroke={K.linea} strokeWidth={6} />
          <circle cx={752} cy={y + 50 + Math.cos(t * 2 + i) * 6} r={30} fill="#D9668A" stroke={K.linea} strokeWidth={6} />
        </g>
      );
    })}
    <rect x={650} y={-900} width={16} height={3800} fill="#fff" opacity={0.12} />
    <g transform="translate(690 840)">
      {luz > 0 ? <circle r={110} fill={AC} opacity={0.28 * luz} /> : null}
      {luz > 0 ? <circle r={70} fill="#FFF3B0" opacity={0.3 * luz} /> : null}
      <path d={`M-26 -8 L-26 ${-46 - abre * 30} A26 26 0 0 1 26 ${-46 - abre * 30} L26 ${-8 - abre * 30}`} stroke="#9A9AA0" strokeWidth={13} fill="none" strokeLinecap="round" />
      <path d="M0 -30 C24 -2 42 18 42 42 C42 68 22 84 0 84 C-22 84 -42 68 -42 42 C-42 18 -24 -2 0 -30 Z" fill={mezcla('#6A5A3A', '#FFD84A', luz)} stroke={K.linea} strokeWidth={7} />
      <ellipse cx={-14} cy={30} rx={8} ry={14} fill="#fff" opacity={0.25 + luz * 0.4} />
      <circle cx={0} cy={40} r={9} fill={K.linea} /><rect x={-4} y={42} width={8} height={22} rx={3} fill={K.linea} />
    </g>
  </g>
);

// Corte de la piel: superficie, dermis y la red de colágeno (flojo 0 tensa → 1 floja)
const nudo = (i: number, j: number, t: number, flojo: number, hundir: number): P => {
  const c = Math.sin((Math.PI * i) / 8);
  return {x: 80 + i * 115 + flojo * Math.sin(t * 2.4 + j + i) * 6, y: 790 + j * 112 + (flojo * 90 + hundir * (j === 0 ? 60 : 40)) * c + flojo * Math.sin(t * 3 + i * 0.9 + j) * 10};
};
const Piel: React.FC<{t: number; flojo: number; brilloRed?: number; hundir?: number; brilloPiel?: number; ladrillos?: number}> = ({t, flojo, brilloRed = 0, hundir = 0, brilloPiel = 0, ladrillos = 0}) => {
  const sup = (x: number) => 620 + flojo * 16 * Math.sin(x * 0.022 + t * 1.5) + hundir * 64 * Math.exp(-Math.pow((x - 540) / 100, 2));
  const xs = Array.from({length: 34}, (_, i) => -300 + i * 50);
  const capa = (dy: number) => `M-300 ${sup(-300) + dy} ` + xs.map((x) => `L${x} ${sup(x) + dy}`).join(' ') + ' L1380 2600 L-300 2600 Z';
  const color = mezcla('#F3E2B8', AC, brilloRed);
  return (
    <g>
      <rect x={-900} y={-900} width={2880} height={3720} fill="url(#atPared)" />
      <circle cx={540} cy={200} r={600} fill="#FFE7A8" opacity={0.06 + brilloPiel * 0.12} />
      <path d={capa(0)} fill={mezcla('#F3BC93', '#F6B06A', brilloPiel)} stroke={K.linea} strokeWidth={8} />
      <path d={capa(74)} fill="url(#atPiel)" />
      <path d={xs.map((x, i) => `${i ? 'L' : 'M'}${x} ${sup(x) + 74}`).join(' ')} stroke="#C96A6A" strokeWidth={6} fill="none" />
      {Array.from({length: 40}, (_, i) => <ellipse key={i} cx={rnd(i, 61) * 1300 - 110} cy={760 + rnd(i, 62) * 640} rx={14 + rnd(i, 63) * 10} ry={9 + rnd(i, 64) * 6} fill="#FFC8B8" opacity={0.18} />)}
      <path d={xs.map((x, i) => `${i ? 'L' : 'M'}${x} ${sup(x) + 6}`).join(' ')} stroke="#fff" strokeWidth={6} fill="none" opacity={0.3 + brilloPiel * 0.4} />
      <rect x={-900} y={1410} width={2880} height={1400} fill="#6A2040" />
      <rect x={-900} y={1406} width={2880} height={10} fill={K.linea} opacity={0.5} />
      {[80, 1000].map((x) => <rect key={x} x={x - 18} y={740} width={36} height={600} rx={12} fill="#8A3A52" stroke={K.linea} strokeWidth={6} />)}
      {[0, 1, 2, 3, 4].map((j) => {
        const pts = Array.from({length: 9}, (_, i) => nudo(i, j, t, flojo, hundir));
        const d = pts.map((p, i) => `${i ? 'L' : 'M'}${p.x} ${p.y}`).join(' ');
        return (
          <g key={j}>
            <path d={d} stroke={K.linea} strokeWidth={20} fill="none" strokeLinejoin="round" strokeLinecap="round" />
            <path d={d} stroke={color} strokeWidth={11} fill="none" strokeLinejoin="round" strokeLinecap="round" />
          </g>
        );
      })}
      {[1, 2, 3, 4, 5, 6, 7].map((i) => {
        const pts = Array.from({length: 5}, (_, j) => nudo(i, j, t, flojo, hundir));
        const d = pts.map((p, j) => `${j ? 'L' : 'M'}${p.x} ${p.y}`).join(' ');
        return (
          <g key={i}>
            <path d={d} stroke={K.linea} strokeWidth={18} fill="none" strokeLinejoin="round" />
            <path d={d} stroke={color} strokeWidth={9} fill="none" strokeLinejoin="round" />
          </g>
        );
      })}
      {Array.from({length: 35}, (_, n) => {
        const i = 1 + (n % 7), j = Math.floor(n / 7), p = nudo(i, j, t, flojo, hundir);
        const k = clamp(ladrillos * 35 - n);
        return k > 0 ? <LentejaLadrillo key={n} x={p.x} y={p.y} k={1} s={0.7 * back(k)} r={(n % 2 ? 1 : -1) * 8} /> : <circle key={n} cx={p.x} cy={p.y} r={9} fill={color} stroke={K.linea} strokeWidth={4} />;
      })}
    </g>
  );
};

const Andamio: React.FC<{x: number; y: number; k: number}> = ({x, y, k}) => {
  const piezas = [
    <rect key={0} x={-10} y={-540} width={20} height={540} rx={6} fill="#C9CCD2" stroke={K.linea} strokeWidth={5} />,
    <rect key={1} x={190} y={-540} width={20} height={540} rx={6} fill="#C9CCD2" stroke={K.linea} strokeWidth={5} />,
    <rect key={2} x={-30} y={-200} width={260} height={24} rx={4} fill="#C88A52" stroke={K.linea} strokeWidth={5} />,
    <line key={3} x1={0} y1={-10} x2={200} y2={-190} stroke="#A0A4AC" strokeWidth={10} strokeLinecap="round" />,
    <rect key={4} x={-30} y={-400} width={260} height={24} rx={4} fill="#C88A52" stroke={K.linea} strokeWidth={5} />,
    <line key={5} x1={200} y1={-210} x2={0} y2={-390} stroke="#A0A4AC" strokeWidth={10} strokeLinecap="round" />,
    <g key={6} transform="translate(-70 0)"><path d="M-30 0 L0 -90 L30 0 Z" fill="#FF7A1A" stroke={K.linea} strokeWidth={5} strokeLinejoin="round" /><path d="M-18 -36 L18 -36" stroke="#fff" strokeWidth={10} /></g>,
  ];
  return (
    <g transform={`translate(${x} ${y})`}>
      {piezas.map((p, i) => { const q = clamp(k * piezas.length - i); return q > 0 ? <g key={i} opacity={Math.min(1, q * 2)} transform={`translate(0 ${(1 - easeOut(q)) * -60})`}>{p}</g> : null; })}
    </g>
  );
};

const Carretilla: React.FC<{x: number; y: number; s?: number; r?: number; children?: React.ReactNode}> = ({x, y, s = 1, r = 0, children}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <ellipse cx={0} cy={6} rx={200} ry={16} fill="#000" opacity={0.3} />
    <line x1={-110} y1={-70} x2={-120} y2={0} stroke={K.linea} strokeWidth={14} strokeLinecap="round" />
    <line x1={-150} y1={-120} x2={-280} y2={-96} stroke="#7A4A26" strokeWidth={16} strokeLinecap="round" />
    <line x1={-150} y1={-120} x2={-280} y2={-96} stroke={K.linea} strokeWidth={4} strokeLinecap="round" opacity={0.4} />
    {children}
    <path d="M-180 -160 L180 -160 L124 -56 L-120 -56 Z" fill="#3F7FB0" stroke={K.linea} strokeWidth={8} strokeLinejoin="round" />
    <path d="M-170 -150 L170 -150" stroke="#9AD0F0" strokeWidth={6} opacity={0.7} />
    <circle cx={130} cy={-38} r={40} fill="#2A2A2A" stroke={K.linea} strokeWidth={8} />
    <circle cx={130} cy={-38} r={14} fill="#C9CCD2" />
  </g>
);

const Paleta: React.FC<{r?: number}> = ({r = 0}) => (
  <g transform={`rotate(${r})`}>
    <rect x={-7} y={-38} width={14} height={40} rx={6} fill="#7A4A26" stroke={K.linea} strokeWidth={4} />
    <path d="M-6 -36 L-44 -104 L44 -104 L6 -36 Z" fill="#C9CCD2" stroke={K.linea} strokeWidth={5} strokeLinejoin="round" />
    <path d="M-28 -96 L20 -96" stroke="#fff" strokeWidth={5} opacity={0.7} />
  </g>
);

const PlatoLado: React.FC<{x: number; y: number; s?: number; tipo: number}> = ({x, y, s = 1, tipo}) => {
  const colores = [['#F7A23A', '#FFC56A'], ['#E33B2E', '#FF6A4A'], [VERDE, '#7AD35A'], [NAR, '#FFA040'], ['#8A2A5A', '#C0407A'], [ROJO, '#F6C02A']][tipo % 6];
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {Array.from({length: 7}, (_, i) => <circle key={i} cx={-70 + i * 23} cy={-18 - Math.sin((i / 6) * Math.PI) * 36} r={22 - Math.abs(i - 3) * 2} fill={colores[i % 2]} stroke={K.linea} strokeWidth={4} />)}
      <ellipse cx={0} cy={0} rx={128} ry={24} fill="#F4EEDD" stroke={K.linea} strokeWidth={6} />
      <ellipse cx={0} cy={-4} rx={96} ry={12} fill="#E2D8C2" />
    </g>
  );
};

const SelloCiencia: React.FC<{x: number; y: number; k: number}> = ({x, y, k}) => {
  if (k <= 0) return null;
  return (
    <g transform={`translate(${x} ${y}) rotate(-6) scale(${lerp(1.9, 1, easeOut(k))})`} opacity={Math.min(1, k * 3)}>
      <rect x={-285} y={-60} width={570} height={120} rx={24} fill="#1A0D12" opacity={0.6} />
      <rect x={-285} y={-60} width={570} height={120} rx={24} fill="none" stroke={AC} strokeWidth={8} />
      <rect x={-270} y={-45} width={540} height={90} rx={15} fill="none" stroke={AC} strokeWidth={3} strokeDasharray="10 8" />
      <g transform="translate(-222 -4)">
        <path d="M-10 -34 L10 -34 L10 -8 L30 26 C34 34 28 40 20 40 L-20 40 C-28 40 -34 34 -30 26 L-10 -8 Z" fill="none" stroke={AC} strokeWidth={6} strokeLinejoin="round" />
        <path d="M-22 20 L22 20 L28 30 C28 35 24 38 20 38 L-20 38 C-24 38 -28 35 -28 30 Z" fill={AC} />
        <circle cx={-4} cy={8} r={4} fill={AC} /><circle cx={6} cy={-2} r={3} fill={AC} />
      </g>
      <Txt x={34} y={14} s={38} c={AC} ls={2}>SEGÚN LA CIENCIA</Txt>
    </g>
  );
};

// ═════════════════════════ ESCENAS ═════════════════════════

// e0 · Gancho: el espejo se enciende en ráfaga y los cuatro alimentos echan del tocador al pintalabios y a la brocha
const EscGancho: React.FC<E> = ({t, d, c}) => {
  const tAt = c('atractivo'), tCi = c('ciencia');
  const luz = lerp(0.2, 1, easeOut(prog(t, 0, 1.1)));
  const m = easeOut(prog(t, 0, 1.3));
  const X = IDA.map((a, i) => lerp(a, FIN[i], m));
  const anda = 1 - prog(t, 1.0, 1.3);
  const pose = [0, 1, 2, 3].map((i) => golpe(t, 1.45 + i * 0.13, 0.55));
  const salto = X.map((_, i) => Math.abs(Math.sin(t * 12 + i * 1.4)) * 26 * anda + Math.sin(Math.PI * prog(t, 1.45 + i * 0.13, 1.8 + i * 0.13)) * 60);
  const lipX = Math.max(720, X[3] + 140) + easeIn(prog(t, 0.95, 1.5)) * 460;
  const broX = Math.max(850, lipX + 130) + easeIn(prog(t, 1.0, 1.55)) * 460;
  const flash = golpe(t, tAt, 0.35);
  const sello = prog(t, tCi - 0.1, tCi + 0.16);
  const choque = golpe(t, tCi + 0.06, 0.3);
  const empuja = easeIn(prog(t, d - 0.45, d));
  const z = lerp(1.5, 1.32, easeOut(prog(t, 0, 1.4))) * lerp(1, 1.6, empuja) + choque * 0.03;
  const fx = lerp(lerp(450, 540, easeOut(prog(t, 0, 1.4))), FIN[0] + 10, empuja) + Math.sin(t * 80) * 6 * choque;
  const fy = lerp(lerp(1110, 1090, easeOut(prog(t, 0, 1.4))), 1080, empuja);
  return (
    <>
      <AtDefs />
      <Cam z={z} fx={fx} fy={fy}>
        <Camerino t={t} />
        <Espejo id="e0" t={t} x={150} y={450} w={780} h={640} luz={luz}>
          <g opacity={luz}><Reflejos t={t} x={150} y={450} w={780} h={640} /></g>
          <g opacity={0.3}><Cuatro t={t} X={X.map((x) => x + 40)} y={1160} s={0.8} salto={salto} /></g>
          <rect x={150} y={450} width={780} height={640} fill="#FFE7A8" opacity={flash * 0.3} />
        </Espejo>
        <Tocador y={1250} />
        <Pintalabios x={lipX} y={1292} r={(lipX - 720) * 0.45} />
        <Brocha x={broX} y={1292} r={(broX - 850) * 0.35} />
        {[0, 1, 2, 3].map((i) => <Polvo key={i} x={X[i] - 40} y={1290} k={((t * 2.4 + i * 0.3) % 1) * anda + (anda <= 0 ? 1 : 0)} s={0.7} />)}
        <Cuatro t={t} X={X} y={1290} salto={salto} pose={pose} mira={t < 1.3 ? {x: 0.9, y: 0} : {x: 0, y: 0.15}} />
        {[0, 1, 2, 3].map((i) => <Destello key={i} x={X[i] + 80} y={1290 - [440, 330, 290, 150][i]} k={prog(t, tAt + i * 0.06, tAt + 0.5 + i * 0.06)} s={1.2} />)}
        {[0, 1, 2].map((i) => <Destello key={i} x={300 + i * 240} y={520 + (i % 2) * 60} k={prog(t, 0.5 + i * 0.15, 1.0 + i * 0.15)} s={0.9} />)}
        <SelloCiencia x={540} y={830} k={sello} />
      </Cam>
      <Vineta />
      {flash > 0 ? <rect width={1080} height={1920} fill="#fff" opacity={flash * 0.22} /> : null}
    </>
  );
};

// e1 · «Número uno»: un 1 de bombillas; la zanahoria salta al centro bajo el foco y sacude las hojas como una melena
const EscUno: React.FC<E> = ({t, d, c}) => {
  const tU = c('uno'), tZ = c('zanahoria');
  const kN = prog(t, tU - 0.14, tU + 0.3);
  const j0 = tZ - 0.28, j1 = tZ + 0.1;
  const q = prog(t, j0, j1);
  const x = lerp(190, 540, ease(q)), y = 1460 - Math.sin(Math.PI * q) * 340;
  const ate = golpe(t, j1, 0.35);
  const hojas = t < j0 ? Math.sin(t * 26) * 8 : t > j1 ? Math.sin((t - j1) * 28) * 38 * (1 - prog(t, j1, d)) + 6 : -24;
  const foco = ease(prog(t, j1 - 0.15, j1 + 0.15));
  return (
    <>
      <AtDefs />
      <Cam z={lerp(1.02, 1.1, prog(t, 0, d)) + ate * 0.03} fx={lerp(450, 540, ease(prog(t, j0, j1)))} fy={945 - ate * 12}>
        <Camerino t={t} />
        {Array.from({length: 9}, (_, i) => <circle key={i} cx={60 + i * 120} cy={1040 + Math.sin(i) * 20} r={34} fill={AC} opacity={0.12 + 0.06 * Math.sin(t * 6 + i)} />)}
        <path d="M465 -200 L615 -200 L920 1470 L160 1470 Z" fill="url(#atFoco)" opacity={0.18 + foco * 0.6} />
        <NumFoco n={1} x={540} y={505} s={0.8} k={kN} t={t} />
        <Tocador y={1440} />
        <ellipse cx={540} cy={1470} rx={280} ry={44} fill="#FFE7A8" opacity={0.12 + foco * 0.35} />
        <g transform={`translate(${x} ${y}) scale(${1 + ate * 0.16} ${1 - ate * 0.16})`}>
          <Zanahoria x={0} y={0} s={1.24} hojas={hojas} r={t < j0 ? Math.sin(t * 13) * 4 : (1 - q) * -12} mira={t < j0 ? {x: 0.9, y: -0.5} : {x: 0, y: 0.1}} boca={t > j1 ? 'feliz' : 'o'} />
        </g>
        <Polvo x={540} y={1460} k={prog(t, j1, j1 + 0.5)} s={1.3} />
        {[0, 1, 2, 3].map((i) => <Destello key={i} x={540 + (i - 1.5) * 190} y={980 - (i % 2) * 140} k={prog(t, j1 + i * 0.07, j1 + 0.45 + i * 0.07)} s={1.1} />)}
      </Cam>
      <Vineta />
    </>
  );
};

// e2 · Dentro de la zanahoria: salen botes de pigmento y pintan a brochazos un pimiento, un tomate y una calabaza en blanco
const EscCarotenoides: React.FC<E> = ({t, d, c}) => {
  const tCa = c('carotenoides'), tPi = c('pinta'), tNa = c('naranja'), tRo = c('rojo'), tVe = c('verduras');
  const abre = easeOut(prog(t, 0, 0.9));
  const baja = ease(prog(t, tPi - 0.6, tPi + 0.1));
  const z = lerp(2.2, 1.0, abre) * lerp(1, 1.12, ease(prog(t, tPi - 0.4, d)));
  const fy = lerp(780, 1070, baja);
  const VX = [225, 540, 855], VY = 1300;
  const tV = [tRo - 0.05, tRo + 0.2, tNa - 0.05];
  const pint = tV.map((a) => ease(prog(a > 0 ? t : 0, a, a + 0.35)));
  const destino = [2, 2, 2, 0, 1, 0];
  const salta = [tNa - 0.4, tNa - 0.33, tNa - 0.26, tRo - 0.42, tRo - 0.2, tRo - 0.34];
  const fiesta = golpe(t, tVe, 0.5);
  return (
    <>
      <AtDefs />
      <Cam z={z} fx={540} fy={fy}>
        <rect x={-900} y={-900} width={2880} height={3720} fill="url(#atNaranjaF)" />
        {Array.from({length: 26}, (_, i) => <circle key={i} cx={rnd(i, 71) * 1200 - 60 + Math.sin(t * 1.4 + i) * 24} cy={((rnd(i, 72) * 1800 - t * (30 + rnd(i, 73) * 40)) % 1800 + 1800) % 1800 + 100} r={5 + rnd(i, 74) * 9} fill={i % 2 ? NAR : ROJO} opacity={0.35} />)}
        <Rodaja t={t} x={540} y={760} />
        {[0, 1, 2].map((v) => <Verdura key={v} tipo={v as 0 | 1 | 2} x={VX[v]} y={VY - golpe(t, tVe + v * 0.08, 0.4) * 40} k={pint[v]} t={t} id={`e2${v}`} s={1.25} />)}
        {destino.map((v, j) => {
          const ts = tCa - 0.1 + j * 0.09;
          const e = easeOut(prog(t, ts, ts + 0.4));
          if (e <= 0) return null;
          const fila: P = {x: 290 + j * 100, y: 1025};
          const l = ease(prog(t, salta[j], salta[j] + 0.32));
          const meta: P = {x: VX[v] + ((j % 3) - 1) * 80, y: VY - 175};
          const p = l > 0 ? arco(fila, meta, 160, l) : lerpP({x: 540, y: 760}, fila, e);
          const pinta = l >= 1 ? Math.sin(t * 22 + j) * 22 : 0;
          return <Bote key={j} x={p.x} y={p.y - Math.abs(Math.sin(t * 10 + j)) * 10 * (l > 0 && l < 1 ? 0 : 1)} s={lerp(0.2, 1.35, e) * (1 + fiesta * 0.15)} r={pinta + (1 - e) * 200} color={j < 3 ? NAR : ROJO} paso={t * 14 + j} mira={l > 0 ? {x: (VX[v] - 540) / 300, y: 0.8} : {x: 0, y: 0.5}} />;
        })}
        {[0, 1, 2].map((v) => {
          const a = tV[v];
          return Array.from({length: 6}, (_, i) => {
            const q = prog(t, a + i * 0.03, a + 0.25 + i * 0.03);
            if (q <= 0 || q >= 1) return null;
            return <circle key={`${v}${i}`} cx={VX[v] - 60 + i * 24 + Math.sin(i * 3) * 30 * q} cy={VY - 150 + q * 120 - Math.sin(Math.PI * q) * 60} r={12 - i} fill={COLOR_V[v]} stroke={K.linea} strokeWidth={3} />;
          });
        })}
        <Chip x={540} y={1110} texto="CAROTENOIDES" k={prog(t, tCa + 0.1, tCa + 0.35) * (1 - prog(t, tPi - 0.1, tPi + 0.15))} color={AC} />
      </Cam>
      <Vineta />
    </>
  );
};

// e3 · Seis semanas: el calendario pasa hojas, caen platos de fruta y verdura y la muestra de piel gana un dorado cálido
const EscSeisSemanas: React.FC<E> = ({t, d, c}) => {
  const tEs = c('estudio'), tCo = c('comió'), tFr = c('frutas'), tSe = c('semanas'), tDo = c('dorado'), tPi = c('piel');
  const sem = prog(t, tCo - 0.05, tSe + 0.45);
  const v = sem * 5, n = Math.min(6, Math.floor(v) + 1), fr = v - Math.floor(v);
  const vuelta = n < 6 ? easeIn(prog(fr, 0.5, 1)) : 0;
  const tono = ease(prog(t, tCo, tDo + 0.15));
  const piel = mezcla(PIEL_FRIA, PIEL_DORADA, tono);
  const brillo = Math.max(golpe(t, tDo + 0.05, 0.9), golpe(t, tPi, 0.6) * 0.6);
  const pasa = golpe(t, tCo - 0.05 + (Math.floor(v) / 5) * (tSe + 0.5 - tCo), 0.2);
  return (
    <>
      <AtDefs />
      <Cam z={lerp(1.08, 1.0, easeOut(prog(t, 0, 0.5))) * lerp(1, 1.05, prog(t, 0.5, d))} fx={lerp(500, 590, ease(prog(t, tDo - 0.7, tDo + 0.2)))} fy={960}>
        <Camerino t={t} cortina={false} />
        <circle cx={790} cy={700} r={420} fill="#FFE7A8" opacity={0.06 + brillo * 0.12} />
        {Array.from({length: 6}, (_, i) => {
          const tp = tFr - 0.15 + i * 0.3, q = prog(t, tp, tp + 0.32);
          if (q <= 0) return null;
          const yF = 1434 - i * 36;
          return <PlatoLado key={i} x={280 + Math.sin(i * 2.3) * 12} y={lerp(930, yF, easeIn(q)) - golpe(t, tp + 0.32, 0.2) * 8} s={0.95} tipo={i} />;
        })}
        <Tocador y={1440} />
        <g transform={`translate(275 480) scale(1.15) rotate(${Math.sin(t * 2) * 1.2 + pasa * 3})`}>
          <rect x={-182} y={8} width={364} height={432} rx={14} fill="#CFC6B0" stroke={K.linea} strokeWidth={6} transform="rotate(2)" />
          <rect x={-180} y={0} width={360} height={430} rx={14} fill={K.crema} stroke={K.linea} strokeWidth={7} />
          <rect x={-180} y={0} width={360} height={86} rx={14} fill="#C8243C" stroke={K.linea} strokeWidth={7} />
          <Txt x={0} y={58} s={42} c={K.crema} ls={3}>SEMANA</Txt>
          {n < 6 ? <Txt x={0} y={350} s={230} c="#3A2416">{n + 1}</Txt> : null}
          <g transform={`translate(0 86) scale(1 ${1 - vuelta}) translate(0 -86)`}>
            <rect x={-178} y={86} width={356} height={342} fill={K.crema} />
            <Txt x={0} y={350} s={230} c={n === 6 ? '#C8243C' : '#3A2416'}>{n}</Txt>
            <path d="M-150 400 L150 400" stroke="#D8CDB4" strokeWidth={4} />
          </g>
          {[-110, -40, 40, 110].map((x) => <rect key={x} x={x - 9} y={-22} width={18} height={44} rx={9} fill="#8A8A90" stroke={K.linea} strokeWidth={5} />)}
        </g>
        <g transform="translate(800 480) scale(1.15)">
          <rect x={-195} y={0} width={390} height={710} rx={30} fill={K.crema} stroke={K.linea} strokeWidth={8} />
          {brillo > 0 ? <circle cx={0} cy={220} r={190} fill={AC} opacity={0.35 * brillo} /> : null}
          <circle cx={0} cy={220} r={150} fill={piel} stroke={K.linea} strokeWidth={8} />
          {Array.from({length: 18}, (_, i) => <circle key={i} cx={Math.cos(i * 2.4) * (40 + rnd(i, 81) * 90)} cy={220 + Math.sin(i * 2.4) * (40 + rnd(i, 82) * 90)} r={3} fill={mezcla(piel, '#000000', 0.15)} opacity={0.5} />)}
          <path d="M-100 140 A130 130 0 0 1 10 90" stroke="#fff" strokeWidth={14} fill="none" opacity={0.3 + tono * 0.35} strokeLinecap="round" />
          {[0, 1, 2, 3, 4].map((i) => <rect key={i} x={-170 + i * 68} y={440} width={64} height={110} rx={10} fill={mezcla(PIEL_FRIA, PIEL_DORADA, i / 4)} stroke={K.linea} strokeWidth={5} />)}
          <g transform={`translate(${-138 + tono * 272} ${418 + Math.sin(t * 8) * 3})`}><path d="M-20 -26 L20 -26 L0 0 Z" fill={K.linea} /></g>
          {brillo > 0 ? <rect x={-170 + 4 * 68 - 6} y={434} width={76} height={122} rx={14} fill="none" stroke={AC} strokeWidth={8} opacity={brillo} /> : null}
          <rect x={-160} y={600} width={320} height={34} rx={17} fill="#D8CDB4" stroke={K.linea} strokeWidth={5} />
          <rect x={-160} y={600} width={Math.max(34, 320 * tono)} height={34} rx={17} fill={piel} stroke={K.linea} strokeWidth={5} />
          <circle cx={-160 + Math.max(17, 320 * tono)} cy={617} r={26} fill={K.crema} stroke={K.linea} strokeWidth={6} />
          {[0, 1, 2].map((i) => <Destello key={i} x={-110 + i * 110} y={120 + (i % 2) * 180} k={prog(t, tDo + i * 0.1, tDo + 0.5 + i * 0.1)} s={1.1} />)}
        </g>
        <g transform="translate(540 1505) scale(1.4)"><Fuente x={0} y={0} texto="Whitehead et al., PLoS ONE, 2012" k={prog(t, tEs, tEs + 0.25)} /></g>
      </Cam>
      <Vineta />
    </>
  );
};

// e4 · Dos retratos de la misma cara; el jurado levanta paletas y elige el tono dorado
const EscJurado: React.FC<E> = ({t, d, c}) => {
  const tDe = c('demás'), tPa = c('pareció'), tAt = c('atractivo');
  const gana = ease(prog(t, tAt - 0.15, tAt + 0.2));
  const z = lerp(1.14, 1.0, easeOut(prog(t, 0, 0.45))) * lerp(1, 1.1, ease(prog(t, tAt - 0.1, d)));
  const fx = lerp(540, 690, ease(prog(t, tAt - 0.1, d)));
  return (
    <>
      <AtDefs />
      <Cam z={z} fx={fx} fy={lerp(940, 900, gana)}>
        <Camerino t={t} />
        <Retrato id="iz" x={300} y={790} tono={PIEL_FRIA} brillo={0} t={t} luces={0} sombra={gana * 0.35} />
        <Retrato id="de" x={780} y={790} tono={PIEL_DORADA} brillo={0.6 + gana * 0.4} t={t} luces={gana} />
        {Array.from({length: 5}, (_, i) => {
          const ts = tDe - 0.1 + i * 0.08, q = back(prog(t, ts, ts + 0.3));
          const x = 150 + i * 195, inc = i === 0 ? -6 : 14 + Math.sin(t * 7 + i) * 4;
          const pieles = ['#E8B48F', '#8A5A3A', '#F0C8A8', '#C98557', '#6E4428'];
          return (
            <g key={i} transform={`translate(${x} ${lerp(1760, 1330, q) + Math.sin(t * 6 + i) * 6}) rotate(${inc * q})`}>
              <rect x={-36} y={0} width={72} height={300} rx={20} fill={['#2F9468', '#C8243C', '#3F7FB0', '#7A3A8A', '#E09A00'][i]} stroke={K.linea} strokeWidth={6} />
              <rect x={-8} y={-210} width={16} height={200} rx={6} fill="#7A4A26" stroke={K.linea} strokeWidth={4} />
              <circle cx={0} cy={-240} r={72} fill={K.crema} stroke={K.linea} strokeWidth={7} />
              <path d="M0 -206 C-50 -236 -40 -290 0 -264 C40 -290 50 -236 0 -206 Z" fill={i === 0 ? '#C9C0AE' : '#E5352B'} stroke={K.linea} strokeWidth={5} strokeLinejoin="round" />
              <circle cx={0} cy={-6} r={40} fill={pieles[i]} stroke={K.linea} strokeWidth={6} />
              <path d="M-30 -20 L-30 -46 M-12 -26 L-12 -52 M6 -26 L6 -52" stroke={pieles[i]} strokeWidth={14} strokeLinecap="round" />
            </g>
          );
        })}
        {Array.from({length: 6}, (_, i) => {
          const ts = tPa + i * 0.12, q = prog(t, ts, ts + 0.8);
          if (q <= 0 || q >= 1) return null;
          const x0 = 340 + i * 110;
          return <path key={i} d="M0 14 C-34 -10 -26 -44 0 -26 C26 -44 34 -10 0 14 Z" transform={`translate(${lerp(x0, 780 + (i - 2.5) * 50, q)} ${lerp(1100, 640, q)}) scale(${0.8 + Math.sin(q * Math.PI) * 0.5})`} fill="#E5352B" stroke={K.linea} strokeWidth={4} opacity={1 - q * 0.6} />;
        })}
        {[0, 1, 2, 3].map((i) => <Destello key={i} x={780 + [-200, 200, -170, 180][i]} y={790 + [-260, -200, 250, 210][i]} k={prog(t, tAt + i * 0.08, tAt + 0.5 + i * 0.08)} s={1.2} />)}
      </Cam>
      <Vineta />
    </>
  );
};

// e5 · En el intestino: los botes llegan a la compuerta cerrada y rebotan; el candado tiene forma de gota de grasa
const EscCompuerta: React.FC<E> = ({t, d, c}) => {
  const tNe = c('necesita'), tGr = c('grasa'), tAb = c('absorberlos');
  const luz = ease(prog(t, tGr - 0.1, tGr + 0.2)) * (0.78 + 0.22 * Math.sin(t * 13));
  const llega = (i: number) => tNe + i * 0.13;
  const sacude = Math.max(...[0, 1, 2, 3, 4].map((i) => golpe(t, llega(i), 0.22)));
  const fin = easeIn(prog(t, d - 0.4, d));
  const z = lerp(1.62, 1.42, easeOut(prog(t, 0, 0.6))) * lerp(1, 1.4, fin) + sacude * 0.03;
  const fx = lerp(lerp(440, 560, ease(prog(t, 0, 1.0))), 690, fin) + Math.sin(t * 90) * 10 * sacude;
  const fy = lerp(1070, 880, fin);
  return (
    <>
      <AtDefs />
      <Cam z={z} fx={fx} fy={fy}>
        <Tripa t={t} />
        <Canal t={t} />
        {[0, 1, 2, 3, 4].map((i) => {
          const tl = llega(i);
          const x0 = 580 - (tl - t) * 900;
          const b = prog(t, tl, tl + 0.45);
          const x = t < tl ? x0 : 580 - ease(b) * (120 + i * 70);
          const y = 1206 - (t < tl ? Math.abs(Math.sin(t * 14 + i)) * 12 : Math.sin(Math.PI * b) * 130);
          const r = t < tl ? Math.sin(t * 14 + i) * 5 : -b * 340 + (b >= 1 ? Math.sin(t * 6 + i) * 10 + 340 - 20 : 0);
          return (
            <g key={i}>
              <Bote x={x} y={y} s={1.25} color={i % 2 ? ROJO : NAR} paso={t * 18 + i} r={r} mira={b > 0 ? {x: -0.5, y: -0.6} : {x: 1, y: 0}} cerrados={b > 0.2 && b < 0.8} />
              {b >= 1 ? [0, 1, 2].map((s) => <Destello key={s} x={x + Math.cos(t * 6 + s * 2.1) * 40} y={y - 110 + Math.sin(t * 6 + s * 2.1) * 12} k={((t * 1.5 + s * 0.33) % 1)} s={0.35} c={AC} />) : null}
            </g>
          );
        })}
        <Muro t={t} abre={0} luz={luz} />
        {[0, 1, 2, 3, 4].map((i) => { const g = golpe(t, llega(i), 0.25); return g > 0 ? <circle key={i} cx={628} cy={1160} r={30 + (1 - g) * 90} fill="none" stroke="#fff" strokeWidth={8} opacity={g} /> : null; })}
        <Chip x={380} y={880} texto="FALTA GRASA" k={prog(t, tGr + 0.05, tGr + 0.3) * (1 - prog(t, d - 0.3, d - 0.1))} color={AC} />
        {[0, 1].map((i) => <path key={i} d="M0 0 L-60 0 M-20 -20 L0 0 L-20 20" transform={`translate(${560 - ((t * 120 + i * 60) % 120)} ${1050 + i * 40}) scale(${prog(t, tAb, tAb + 0.2)})`} stroke={AC} strokeWidth={8} fill="none" strokeLinecap="round" opacity={0.6} />)}
      </Cam>
      <Vineta />
    </>
  );
};

// e6 · «Número dos»: el foco busca por el escenario, cae el aguacate, se abre en dos y saltan gotas de grasa
const EscAguacate: React.FC<E> = ({t, d, c}) => {
  const tPo = c('Por'), tNu = c('número'), tDo = c('dos'), tAg = c('aguacate');
  const kN = prog(t, tNu - 0.05, tDo + 0.25);
  const cae = prog(t, tAg - 0.38, tAg - 0.06);
  const yA = lerp(-200, 1450, easeIn(cae));
  const aterr = golpe(t, tAg - 0.06, 0.3);
  const abre = easeOut(prog(t, tAg + 0.05, tAg + 0.3));
  const busca = 1 - ease(prog(t, tAg - 0.5, tAg - 0.15));
  const sx = 540 + Math.sin(t * 2.8) * 330 * busca;
  return (
    <>
      <AtDefs />
      <Cam z={lerp(1.0, 1.08, prog(t, 0, d)) + aterr * 0.04} fx={540 + Math.sin(t * 70) * 12 * aterr} fy={960}>
        <Camerino t={t} tinte="#2C7F40" />
        <path d={`M${sx - 70} -200 L${sx + 70} -200 L${sx + 330} 1470 L${sx - 330} 1470 Z`} fill="url(#atFocoV)" opacity={0.6} />
        <NumFoco n={2} x={540} y={505} s={0.82} k={kN} t={t} />
        <Tocador y={1440} />
        <ellipse cx={sx} cy={1470} rx={290} ry={44} fill="#D8FFB0" opacity={0.25} />
        {[0, 1, 2].map((i) => {
          const h = golpe(t, tPo + i * 0.08, 0.35) + golpe(t, tAg + 0.3 + i * 0.06, 0.4);
          return <Bote key={i} x={110 + i * 112} y={1462 - h * 70} s={1.6} color={i % 2 ? ROJO : NAR} mira={{x: clamp((sx - 200) / 300, -1, 1), y: -0.3}} paso={0} r={Math.sin(t * 5 + i) * 4} />;
        })}
        {cae > 0 ? (
          <g transform={`translate(540 ${yA}) scale(${1 + aterr * 0.18} ${1 - aterr * 0.18})`}>
            <Aguacate x={0} y={0} s={1.42} abre={abre} brillo={ease(prog(t, tAg + 0.2, tAg + 0.4)) * (0.8 + 0.2 * Math.sin(t * 14))} r={(1 - cae) * 30} mira={{x: -0.6, y: 0}} boca={abre > 0.5 ? 'feliz' : 'o'} />
          </g>
        ) : null}
        <Polvo x={540} y={1450} k={prog(t, tAg - 0.06, tAg + 0.45)} s={1.4} />
        {Array.from({length: 9}, (_, i) => {
          const ts = tAg + 0.18 + i * 0.03, q = prog(t, ts, ts + 0.42);
          if (q <= 0) return null;
          const a: P = {x: 540 + (i % 2 ? 50 : -50), y: 1260};
          const b: P = i < 4 ? {x: 110 + i * 85, y: 1300} : {x: 720 + (i - 4) * 60, y: 1030 + (i % 3) * 70};
          const p = arco(a, b, 200 + (i % 3) * 60, easeOut(q));
          return <GotaGrasa key={i} x={p.x} y={p.y} s={1.25} r={q * 200 * (i % 2 ? 1 : -1)} />;
        })}
      </Cam>
      <Vineta />
    </>
  );
};

// e7 · El bol: zanahoria rallada sobre aguacate; la cámara se mete dentro y las gotas de grasa hacen de barcas y cruzan la compuerta
const EscBarcas: React.FC<E> = ({t, d, c}) => {
  const tCo = c('Cómelo'), tVe = c('verdura'), tNa = c('naranja'), tAb = c('absorbes'), tVa = c('varias'), tVc = c('veces');
  const dive = easeIn(prog(t, tNa + 0.05, tAb - 0.15));
  const zA = lerp(1.0, 1.08, prog(t, 0, 1.3)) * lerp(1, 5.5, dive);
  const oB = prog(t, tAb - 0.32, tAb - 0.1);
  const abre = ease(prog(t, tAb - 0.12, tAb + 0.22));
  const pasadas = Array.from({length: 8}, (_, i) => i).filter((i) => {
    const t0 = i === 0 ? tAb - 0.3 : tVa + (i - 1) * 0.14;
    return t > t0 + (i === 0 ? 0.6 : 0.65);
  }).length;
  return (
    <>
      <AtDefs />
      {oB < 1 ? (
        <Cam z={zA} fx={540} fy={lerp(1040, 1000, dive)}>
          <Camerino t={t} cortina={false} />
          <Tocador y={1240} />
          <ellipse cx={540} cy={1300} rx={330} ry={40} fill="#000" opacity={0.35} />
          <ellipse cx={540} cy={1000} rx={300} ry={76} fill="#B8AE98" stroke={K.linea} strokeWidth={8} />
          <ellipse cx={540} cy={1012} rx={270} ry={58} fill="#7DB044" />
          {Array.from({length: 11}, (_, i) => {
            const ts = tCo - 0.1 + i * 0.04, q = prog(t, ts, ts + 0.3);
            if (q <= 0) return null;
            const x = 340 + rnd(i, 91) * 400, yf = 990 + rnd(i, 92) * 40;
            return <rect key={i} x={x - 22} y={lerp(560, yf, easeIn(q)) - 22} width={44} height={40} rx={8} fill={i % 3 ? '#CFE07A' : '#B9D86A'} stroke={K.linea} strokeWidth={4} transform={`rotate(${rnd(i, 93) * 60 - 30} ${x} ${lerp(560, yf, easeIn(q))})`} />;
          })}
          {Array.from({length: 26}, (_, i) => {
            const ts = tVe - 0.15 + i * 0.022, q = prog(t, ts, ts + 0.3);
            if (q <= 0) return null;
            const x = 330 + rnd(i, 94) * 420, yf = 975 + rnd(i, 95) * 50, y = lerp(520, yf, easeIn(q));
            return <rect key={i} x={x - 7} y={y - 30} width={14} height={60} rx={7} fill={i % 2 ? NAR : '#FFA040'} stroke={K.linea} strokeWidth={3} transform={`rotate(${rnd(i, 96) * 160 - 80 + (1 - q) * 200} ${x} ${y})`} />;
          })}
          <path d="M240 1000 C250 1200 400 1300 540 1300 C680 1300 830 1200 840 1000 C780 1060 300 1060 240 1000 Z" fill="#EDE4D2" stroke={K.linea} strokeWidth={8} strokeLinejoin="round" />
          <path d="M290 1080 C330 1200 420 1250 520 1262" stroke="#fff" strokeWidth={12} fill="none" opacity={0.5} strokeLinecap="round" />
          <path d="M360 1150 l30 20 l30 -20 l30 20 l30 -20 l30 20 l30 -20 l30 20 l30 -20 l30 20 l30 -20" stroke={AC} strokeWidth={6} fill="none" opacity={0.7} />
        </Cam>
      ) : null}
      {oB > 0 ? (
        <g opacity={oB}>
          <Cam z={lerp(1.75, 1.42, easeOut(prog(t, tAb - 0.3, tAb + 0.4))) * lerp(1, 1.04, prog(t, tAb, d))} fx={lerp(600, 680, prog(t, tAb, d))} fy={1060}>
            <Tripa t={t} luzD={clamp(pasadas / 6)} />
            <Canal t={t} />
            <Muro t={t} abre={abre} luz={1 - abre * 0.5} />
            {Array.from({length: 8}, (_, i) => {
              const t0 = i === 0 ? tAb - 0.3 : tVa + (i - 1) * 0.14;
              const q = prog(t, t0, t0 + 1.2);
              if (q <= 0 || q >= 1) return null;
              const x = lerp(i === 0 ? 150 : -200, 1350, q);
              return <Barca key={i} x={x} y={1196} s={i === 0 ? 1.3 : 1.1} t={t} n={i === 0 ? 2 : 1 + (i % 2)} />;
            })}
            {Array.from({length: 8}, (_, i) => {
              const t0 = i === 0 ? tAb - 0.3 : tVa + (i - 1) * 0.14;
              const g = golpe(t, t0 + (i === 0 ? 0.5 : 0.62), 0.4);
              return g > 0 ? <circle key={i} cx={790} cy={1120} r={40 + (1 - g) * 120} fill="none" stroke={AC} strokeWidth={8} opacity={g} /> : null;
            })}
          </Cam>
        </g>
      ) : null}
      <Vineta />
      {golpe(t, tVc, 0.3) > 0 ? <rect width={1080} height={1920} fill={AC} opacity={golpe(t, tVc, 0.3) * 0.12} /> : null}
      <g transform="translate(540 1505) scale(1.4)"><Fuente x={0} y={0} texto="Unlu et al., J. Nutr., 2005" k={prog(t, tAb, tAb + 0.25)} /></g>
    </>
  );
};

// e8 · Corte de la piel: la red de colágeno la sostiene como una cama elástica; obra parada y las cuerdas se aflojan
const EscColageno: React.FC<E> = ({t, d, c}) => {
  const tFi = c('firme'), tCo = c('colágeno'), tNo = c('no'), tFa = c('fabricar'), tSin = c('sin');
  const pres = Math.sin(Math.PI * prog(t, tFi - 0.3, tFi + 0.2));
  const rebote = golpe(t, tFi + 0.2, 0.7) * Math.sin((t - tFi - 0.2) * 26) * 0.45;
  const hundir = (t < tFi + 0.2 ? pres : 0) + rebote;
  const flojo = ease(prog(t, tNo - 0.1, tSin + 0.5));
  const brilloRed = Math.sin(Math.PI * prog(t, tCo - 0.1, tCo + 0.7));
  const obra = prog(t, tFa - 0.4, tFa + 0.3);
  const cartel = prog(t, tSin - 0.12, tSin + 0.18);
  const dedo = prog(t, tFi - 0.6, tFi - 0.3) * (1 - prog(t, tFi + 0.25, tFi + 0.6));
  const entra = ease(prog(t, 0, 1.6));
  const z = lerp(1.32, 1.0, entra);
  const fx = lerp(540, 610, ease(prog(t, tFa - 0.4, tFa + 0.4)));
  const fy = lerp(650, 980, entra);
  return (
    <>
      <AtDefs />
      <Cam z={z} fx={fx} fy={fy}>
        <Piel t={t} flojo={flojo} brilloRed={brilloRed} hundir={hundir} />
        {brilloRed > 0 ? Array.from({length: 7}, (_, i) => <Destello key={i} x={195 + i * 115} y={790 + (i % 3) * 112} k={prog(t, tCo + i * 0.05, tCo + 0.45 + i * 0.05)} s={0.7} c={AC} />) : null}
        <Andamio x={760} y={1400} k={obra} />
        {obra > 0.6 ? (
          <g transform={`translate(${830 + Math.sin(t * 2) * 6} 1050) rotate(${Math.sin(t * 2.4) * 8})`} opacity={prog(obra, 0.6, 1)}>
            <line x1={0} y1={-60} x2={0} y2={-10} stroke="#8A8A90" strokeWidth={4} />
            <Casco s={0.4} />
          </g>
        ) : null}
        {dedo > 0 ? (
          <g transform={`translate(${540 - (1 - dedo) * 200} ${620 + hundir * 64 - (1 - dedo) * 260}) rotate(-38)`}>
            <rect x={-46} y={-480} width={92} height={480} rx={46} fill={K.piel} stroke={K.linea} strokeWidth={8} />
            <path d="M-26 -34 C-26 -70 26 -70 26 -34 C26 -14 -26 -14 -26 -34 Z" fill="#F6CDB0" stroke={K.linea} strokeWidth={4} />
            <path d="M-30 -160 Q0 -150 30 -160 M-30 -190 Q0 -180 30 -190" stroke={K.pielSombra} strokeWidth={5} fill="none" />
          </g>
        ) : null}
        {cartel > 0 ? (
          <g transform={`translate(600 735) rotate(${-4 + Math.sin(t * 3) * 3}) scale(${back(cartel) * 1.25})`}>
            <line x1={-150} y1={-90} x2={-150} y2={-44} stroke="#8A8A90" strokeWidth={5} />
            <line x1={150} y1={-90} x2={150} y2={-44} stroke="#8A8A90" strokeWidth={5} />
            <rect x={-250} y={-46} width={500} height={92} rx={12} fill="#FFC21A" stroke={K.linea} strokeWidth={7} />
            {Array.from({length: 12}, (_, i) => <path key={i} d={`M${-244 + i * 42} 46 l20 -14 l20 0 l-20 14 Z`} fill={K.linea} opacity={0.85} />)}
            <Txt x={0} y={12} s={40} c={K.linea} ls={1}>FALTA VITAMINA C</Txt>
          </g>
        ) : null}
      </Cam>
      <Vineta />
    </>
  );
};

// e9 · «Número tres»: el kiwi llega rodando como una rueda, gira enseñando su corona de semillas y le cae un casco de obra
const EscTres: React.FC<E> = ({t, d, c}) => {
  const tTr = c('tres'), tKi = c('kiwi');
  const kN = prog(t, tTr - 0.12, tTr + 0.3);
  const rueda = easeOut(prog(t, 0.7, tKi + 0.05));
  const x = lerp(1250, 620, rueda);
  const gira = -(x - 620) * 0.9 + 540 * easeOut(prog(t, tKi, tKi + 0.55));
  const cascoK = easeIn(prog(t, tKi + 0.22, tKi + 0.42));
  const pum = golpe(t, tKi + 0.42, 0.3);
  const cy = 1450 - 128 * 1.3;
  return (
    <>
      <AtDefs />
      <Cam z={lerp(1.04, 1.12, prog(t, 0, d)) + pum * 0.03} fx={lerp(600, 580, prog(t, 0, d))} fy={950} rot={lerp(-3, 1.5, ease(prog(t, 0, d)))}>
        <Camerino t={t} tinte="#7AA82C" />
        {Array.from({length: 9}, (_, i) => <circle key={i} cx={70 + i * 118} cy={1080 + Math.cos(i) * 24} r={30} fill={AC} opacity={0.12 + 0.06 * Math.sin(t * 7 + i)} />)}
        <path d="M545 -200 L695 -200 L930 1470 L310 1470 Z" fill="url(#atFocoV)" opacity={0.25 + rueda * 0.45} />
        <NumFoco n={3} x={290} y={505} s={0.8} k={kN} t={t} />
        <Tocador y={1440} />
        <ellipse cx={620} cy={1470} rx={240} ry={40} fill="#E8FFB0" opacity={0.25} />
        {cascoK <= 0 ? (
          <g transform={`translate(${620 + Math.sin(t * 3) * 26} 540) rotate(${Math.sin(t * 3) * -6})`}>
            <line x1={0} y1={-120} x2={0} y2={-40} stroke="#C9CCD2" strokeWidth={5} />
            <path d="M-12 -40 Q0 -20 12 -40" stroke="#C9CCD2" strokeWidth={5} fill="none" />
            <g transform="translate(0 170) scale(1.1)"><Casco /></g>
          </g>
        ) : null}
        <Kiwi x={x} y={cy - Math.abs(Math.sin(rueda * 9)) * 18 * (1 - rueda)} s={1.3} gira={gira} casco={cascoK > 0 ? lerp(0.05, 1, cascoK) : 0} mira={rueda < 1 ? {x: -0.8, y: 0} : {x: 0, y: -0.6}} boca={pum > 0 ? 'o' : rueda >= 1 ? 'feliz' : 'sonrisa'} cerrados={pum > 0.4} aplasta={pum} />
        {pum > 0 ? [0, 1, 2].map((i) => <Destello key={i} x={620 + (i - 1) * 130} y={cy - 220 - (i % 2) * 40} k={1 - pum} s={0.8} />) : null}
        {rueda < 1 ? [0, 1, 2].map((i) => <line key={i} x1={x + 150 + i * 30} y1={cy - 60 + i * 50} x2={x + 260 + i * 30} y2={cy - 60 + i * 50} stroke="#fff" strokeWidth={8} opacity={0.4 * (1 - rueda)} strokeLinecap="round" />) : null}
      </Cam>
      <Vineta />
    </>
  );
};

// e10 · Un solo kiwi se exprime en el medidor de la vitamina C del día y lo llena casi hasta arriba
const EscMedidor: React.FC<E> = ({t, d, c}) => {
  const tUn = c('Uno'), tDa = c('da'), tCa = c('casi'), tVi = c('vitamina'), tDi = c('día');
  const nivel = 0.9 * easeOut(prog(t, tDa, tDi + 0.15));
  const chorro = t > tDa - 0.05 && t < tDi + 0.15;
  const apriet = chorro ? 0.5 + 0.5 * Math.sin(t * 18) : 0;
  const yTop = 1360 - nivel * 760;
  const dedo = prog(t, tUn - 0.1, tUn + 0.15) * (1 - prog(t, tDa - 0.2, tDa));
  const KX = 300, KY = 1300;
  return (
    <>
      <AtDefs />
      <Cam z={lerp(1.1, 1.0, easeOut(prog(t, 0, 0.5)))} fx={lerp(520, 560, prog(t, 0, d))} fy={lerp(1000, 960, prog(t, tDa, d))}>
        <Camerino t={t} cortina={false} tinte="#7AA82C" />
        <Tocador y={1420} />
        <Txt x={740} y={478} s={44} c={K.crema} ls={1}>VITAMINA C DE HOY</Txt>
        <path d="M620 520 L860 520 L800 580 L680 580 Z" fill="#C9CCD2" stroke={K.linea} strokeWidth={7} strokeLinejoin="round" />
        <rect x={650} y={580} width={180} height={800} rx={40} fill="#1A2A22" opacity={0.6} />
        <clipPath id="clipTuboE10"><rect x={650} y={580} width={180} height={800} rx={40} /></clipPath>
        <g clipPath="url(#clipTuboE10)">
          <path d={`M640 ${yTop} ` + Array.from({length: 8}, (_, i) => `L${640 + i * 30} ${yTop + Math.sin(t * 9 + i) * 7}`).join(' ') + ' L850 1400 L640 1400 Z'} fill="url(#atLiquidoC)" />
          {Array.from({length: 10}, (_, i) => { const yy = 1360 - ((t * 200 + rnd(i, 101) * 700) % 700); return yy > yTop + 12 ? <circle key={i} cx={670 + rnd(i, 102) * 140} cy={yy} r={5 + rnd(i, 103) * 6} fill="#fff" opacity={0.5} /> : null; })}
        </g>
        <rect x={650} y={580} width={180} height={800} rx={40} fill="none" stroke={K.linea} strokeWidth={9} />
        <rect x={672} y={610} width={18} height={720} rx={9} fill="#fff" opacity={0.25} />
        {Array.from({length: 9}, (_, i) => <line key={i} x1={830} y1={1360 - (i + 1) * 76} x2={860} y2={1360 - (i + 1) * 76} stroke={K.crema} strokeWidth={5} opacity={0.6} />)}
        <path d="M630 600 L850 600" stroke={AC} strokeWidth={6} strokeDasharray="16 10" />
        {chorro ? Array.from({length: 14}, (_, i) => {
          const q = ((t * 2.2 + i / 14) % 1);
          const p = arco({x: KX + 40, y: KY - 150}, {x: 740, y: 560}, 300, q);
          return <circle key={i} cx={p.x} cy={p.y} r={10 - q * 3} fill={i % 2 ? '#E6F06A' : '#B6D84A'} stroke={K.linea} strokeWidth={3} />;
        }) : null}
        <Kiwi x={KX} y={KY} s={0.95} casco={1} aplasta={apriet * 0.8} gira={t * 30} mira={chorro ? {x: 0.8, y: -0.7} : {x: 0.3, y: -0.2}} boca={nivel > 0.85 ? 'feliz' : chorro ? 'o' : 'sonrisa'} cerrados={chorro && apriet > 0.7} manoI={{x: -170, y: chorro ? -20 : 70}} manoD={dedo > 0 ? {x: 150, y: lerp(60, -170, dedo)} : {x: 170, y: chorro ? -20 : 70}} />
        {dedo > 0 ? <rect x={KX + 0.95 * 150 - 6} y={KY + 0.95 * lerp(60, -170, dedo) - 52} width={12} height={36} rx={6} fill="#8A5A2B" stroke={K.linea} strokeWidth={4} /> : null}
        {[0, 1, 2].map((i) => <Destello key={i} x={700 + i * 60} y={yTop - 30 - (i % 2) * 30} k={prog(t, tDi - 0.1 + i * 0.08, tDi + 0.3 + i * 0.08)} s={0.8} />)}
        {golpe(t, tCa, 0.5) > 0 ? <circle cx={740} cy={600} r={30 + (1 - golpe(t, tCa, 0.5)) * 60} fill="none" stroke={AC} strokeWidth={6} opacity={golpe(t, tCa, 0.5)} /> : null}
        <g transform="translate(540 1505) scale(1.4)"><Fuente x={0} y={0} texto="USDA FoodData Central" k={prog(t, tVi, tVi + 0.25)} /></g>
      </Cam>
      <Vineta />
    </>
  );
};

// e11 · El kiwi albañil ante el muro a medio hacer; mira la carretilla: vacía. Se encoge de hombros
const MURO_FILAS = 7;
const hueco = (f: number, col: number) => (f === 4 && col === 2) || (f === 5 && (col === 1 || col === 3)) || f === 6;
const EscAlbanil: React.FC<E> = ({t, d, c}) => {
  const tVi = c('vitamina'), tAl = c('albañil'), tFa = c('faltan'), tLa = c('ladrillos');
  const pose = ease(prog(t, tAl - 0.2, tAl + 0.1)) * (1 - ease(prog(t, tFa - 0.3, tFa)));
  const mira = ease(prog(t, tFa - 0.25, tFa + 0.1));
  const hombros = ease(prog(t, tLa - 0.1, tLa + 0.2));
  const parpadeo = t > tFa ? 0.5 + 0.5 * Math.sin(t * 14) : 0;
  const fx = lerp(lerp(330, 420, prog(t, tVi, tFa)), 560, ease(prog(t, tFa - 0.3, tFa + 0.35)));
  const KX = 170, KY = 1270;
  const mD: P = hombros > 0 ? {x: lerp(140, 190, hombros), y: lerp(40, -150, hombros)} : {x: lerp(150, 120, pose), y: lerp(40, -190, pose)};
  const mI: P = hombros > 0 ? {x: lerp(-150, -190, hombros), y: lerp(60, -150, hombros)} : {x: -150, y: 60 + Math.sin(t * 4) * 6};
  return (
    <>
      <AtDefs />
      <Cam z={1.32 + golpe(t, tAl, 0.3) * 0.03} fx={fx} fy={1170}>
        <Piel t={t} flojo={1} />
        <rect x={-900} y={1380} width={2880} height={1400} fill="#5A1A36" />
        {Array.from({length: MURO_FILAS}, (_, f) => Array.from({length: 5}, (_, col) => {
          const x = 290 + col * 84 + (f % 2 ? 42 : 0), y = 1380 - (f + 1) * 44;
          if (f % 2 && col === 4) return null;
          if (hueco(f, col)) {
            return <rect key={`${f}${col}`} x={x} y={y} width={80} height={40} rx={5} fill="none" stroke={AC} strokeWidth={5} strokeDasharray="10 8" opacity={0.3 + parpadeo * 0.7} />;
          }
          return (
            <g key={`${f}${col}`}>
              <rect x={x} y={y} width={80} height={40} rx={5} fill={f % 2 ? LADRILLO : '#C4603A'} stroke={K.linea} strokeWidth={5} />
              <path d={`M${x + 8} ${y + 9} L${x + 60} ${y + 9}`} stroke="#F0A070" strokeWidth={4} opacity={0.6} strokeLinecap="round" />
            </g>
          );
        }))}
        <Carretilla x={830} y={1380} s={0.9} r={Math.sin(t * 2) * 1}>
          <g transform="translate(0 -150)">
            <path d="M-60 -14 C-40 -40 -10 -40 0 -14" stroke="#fff" strokeWidth={2} fill="none" opacity={0.5} />
            <g transform={`translate(${Math.sin(t * 9) * 30} ${-50 + Math.cos(t * 13) * 14})`} opacity={mira}>
              <ellipse cx={0} cy={0} rx={6} ry={5} fill={K.linea} />
              <ellipse cx={-6} cy={-6} rx={7} ry={4} fill="#fff" opacity={0.7} transform={`rotate(${Math.sin(t * 60) * 30})`} />
              <ellipse cx={6} cy={-6} rx={7} ry={4} fill="#fff" opacity={0.7} transform={`rotate(${-Math.sin(t * 60) * 30})`} />
            </g>
          </g>
        </Carretilla>
        <Kiwi x={KX} y={KY - golpe(t, tAl, 0.4) * 50} s={0.9} casco={1} gira={Math.sin(t * 2) * 10} manoI={mI} manoD={mD} herramienta={<Paleta r={lerp(20, -30, pose)} />} mira={mira > 0.5 ? {x: 1, y: 0.2} : hombros > 0.5 ? {x: 0, y: 0} : {x: 0.4, y: -0.6}} boca={hombros > 0.3 ? 'seria' : pose > 0.5 ? 'feliz' : 'sonrisa'} />
        <Destello x={KX + 120} y={KY - 260} k={prog(t, tAl, tAl + 0.45)} s={1.1} />
        {hombros > 0 ? [-1, 1].map((l) => <path key={l} d="M0 0 q10 -16 20 0" transform={`translate(${KX + l * 190} ${KY - 220})`} stroke={K.crema} strokeWidth={6} fill="none" opacity={hombros} strokeLinecap="round" />) : null}
      </Cam>
      <Vineta />
    </>
  );
};

// e12 · «Número cuatro»: un cucharón vuelca lentejas en la carretilla y, al caer, cada una se vuelve un ladrillo
const SLOTS = Array.from({length: 16}, (_, i) => ({x: -105 + (i % 4) * 70 + (Math.floor(i / 4) % 2 ? 18 : 0), y: -176 - Math.floor(i / 4) * 32}));
const EscCuatro: React.FC<E> = ({t, d, c}) => {
  const tCu = c('cuatro'), tLa = c('Las'), tLe = c('lentejas');
  const kN = prog(t, tCu - 0.12, tCu + 0.3);
  const entra = easeOut(prog(t, 0.45, tLa - 0.05));
  const inclina = ease(prog(t, tLa - 0.1, tLe + 0.05));
  const CX = 560, CY = 1450, S = 1.4;
  const lip: P = {x: lerp(1300, 700, entra) - 70 * inclina, y: 700 + 40 * inclina};
  return (
    <>
      <AtDefs />
      <Cam z={lerp(1.04, 1.1, prog(t, 0, d))} fx={lerp(560, 540, prog(t, 0, d))} fy={980}>
        <Camerino t={t} tinte="#B9542E" />
        <path d="M480 -200 L620 -200 L900 1480 L200 1480 Z" fill="url(#atFoco)" opacity={0.35 + inclina * 0.3} />
        <NumFoco n={4} x={290} y={505} s={0.8} k={kN} t={t} />
        <Tocador y={1440} />
        <Carretilla x={CX} y={CY} s={S}>
          {SLOTS.map((p, i) => {
            const ts = tLe + 0.02 + i * 0.04, q = prog(t, ts, ts + 0.3);
            if (q < 1) return null;
            const k = ease(prog(t, ts + 0.3, ts + 0.42));
            return <LentejaLadrillo key={i} x={p.x} y={p.y + golpe(t, ts + 0.3, 0.15) * -10} k={k} s={1.05} />;
          })}
        </Carretilla>
        {SLOTS.map((p, i) => {
          const ts = tLe + 0.02 + i * 0.04, q = prog(t, ts, ts + 0.3);
          if (q <= 0 || q >= 1) return null;
          const fin: P = {x: CX + p.x * S, y: CY + p.y * S};
          const pos: P = {x: lerp(lip.x, fin.x, q), y: lerp(lip.y, fin.y, q * q)};
          return <LentejaLadrillo key={i} x={pos.x} y={pos.y} k={0} r={t * 400 + i * 40} s={1.6} />;
        })}
        {entra > 0 ? (
          <g transform={`translate(${lip.x + 70} ${lip.y - 20}) rotate(${-lerp(10, 115, inclina) + Math.sin(t * 6) * 3})`}>
            <line x1={60} y1={-20} x2={420} y2={-260} stroke="#9A9AA2" strokeWidth={26} strokeLinecap="round" />
            <line x1={60} y1={-20} x2={420} y2={-260} stroke={K.linea} strokeWidth={6} strokeLinecap="round" opacity={0.3} />
            <path d="M-80 -10 C-80 70 80 70 80 -10 Z" fill="#B8BCC4" stroke={K.linea} strokeWidth={8} strokeLinejoin="round" />
            {inclina < 0.6 ? Array.from({length: 10}, (_, i) => <ellipse key={i} cx={-56 + i * 12} cy={-12 - (i % 3) * 8} rx={13} ry={8} fill={LENTEJA} stroke="#6E3614" strokeWidth={2.5} />) : null}
            <ellipse cx={0} cy={-10} rx={80} ry={16} fill="none" stroke={K.linea} strokeWidth={7} />
          </g>
        ) : null}
        <g transform={`translate(${lerp(-120, 150, easeOut(prog(t, tLe - 0.2, tLe + 0.3)))} 1345)`}>
          <Kiwi x={0} y={0} s={0.9} casco={1} gira={t * 40} mira={{x: 1, y: -0.4}} boca="feliz" manoI={{x: -150, y: -60 - Math.abs(Math.sin(t * 12)) * 60}} manoD={{x: 150, y: -60 - Math.abs(Math.cos(t * 12)) * 60}} />
        </g>
        {[0, 1, 2].map((i) => <Destello key={i} x={CX - 140 + i * 140} y={CY - 380 - (i % 2) * 40} k={prog(t, tLe + 0.5 + i * 0.1, tLe + 0.9 + i * 0.1)} s={0.9} />)}
      </Cam>
      <Vineta />
    </>
  );
};

// e13 · La obra se reanuda: ladrillos-lenteja suben por la cinta, el kiwi remata la red y la piel se tensa; luego crece un mechón trenzado
const EscObra: React.FC<E> = ({t, d, c}) => {
  const tPr = c('proteína'), tCo = c('colágeno'), tTa = c('también'), tPe = c('pelo');
  const flojo = 1 - ease(prog(t, tCo - 0.7, tCo + 0.15));
  const tenso = golpe(t, tCo + 0.15, 0.6);
  const crece = ease(prog(t, tTa - 0.15, tPe + 0.25));
  const sube = ease(prog(t, tTa - 0.35, tTa + 0.35));
  const A: P = {x: 330, y: 620}, M: P = {x: 210, y: 470}, B: P = {x: 390, y: 290};
  const pelo = Array.from({length: 21}, (_, i) => bez(A, M, B, (i / 20) * crece));
  const brillo = prog(t, tPe - 0.05, tPe + 0.45);
  const BELT_A: P = {x: -80, y: 1500}, BELT_B: P = {x: 360, y: 1260};
  return (
    <>
      <AtDefs />
      <Cam z={lerp(1.3, 1.15, easeOut(prog(t, 0, 0.5))) + tenso * 0.02} fx={lerp(580, 500, sube)} fy={lerp(1010, 760, sube)}>
        <Piel t={t} flojo={flojo} brilloRed={tenso} brilloPiel={1 - flojo} ladrillos={prog(t, tPr, tCo + 0.1)} />
        <path d={`M${BELT_A.x} ${BELT_A.y} L${BELT_B.x} ${BELT_B.y}`} stroke={K.linea} strokeWidth={60} strokeLinecap="round" />
        <path d={`M${BELT_A.x} ${BELT_A.y} L${BELT_B.x} ${BELT_B.y}`} stroke="#4A4A52" strokeWidth={46} strokeLinecap="round" />
        <path d={`M${BELT_A.x} ${BELT_A.y} L${BELT_B.x} ${BELT_B.y}`} stroke="#8A8A92" strokeWidth={6} strokeDasharray="20 18" strokeDashoffset={-t * 160} />
        {Array.from({length: 8}, (_, i) => {
          const u = (t * 0.7 + i / 8) % 1;
          const p = lerpP(BELT_A, BELT_B, u);
          return <LentejaLadrillo key={i} x={p.x} y={p.y - 34} k={clamp(u * 2.5)} r={-29} s={1.1} />;
        })}
        <Andamio x={800} y={1400} k={1} />
        <g transform={`translate(${880} ${1030})`}>
          <Kiwi x={0} y={0} s={0.58} casco={1} gira={Math.sin(t * 3) * 15} mira={t > tCo ? {x: 0, y: 0} : {x: -1, y: 0.3}} boca={t > tCo ? 'feliz' : 'sonrisa'} manoI={{x: -150, y: 40}} manoD={{x: -170, y: lerp(-100, 40, Math.abs(Math.sin(t * 10)))}} herramienta={<Paleta r={-80} />} />
        </g>
        {crece > 0 ? (
          <g>
            {[0, 1, 2].map((k) => {
              const d = pelo.map((p, i) => `${i ? 'L' : 'M'}${p.x + 16 * Math.sin(i * 1.1 + k * 2.09) * Math.min(1, i / 3)} ${p.y}`).join(' ');
              return (
                <g key={k}>
                  <path d={d} stroke={K.linea} strokeWidth={26} fill="none" strokeLinecap="round" strokeLinejoin="round" />
                  <path d={d} stroke={['#4A2C1A', '#6A4028', '#3A2214'][k]} strokeWidth={16} fill="none" strokeLinecap="round" strokeLinejoin="round" />
                  <path d={d} stroke="#C08A5A" strokeWidth={4} fill="none" opacity={0.45} strokeLinecap="round" transform="translate(-4 0)" />
                </g>
              );
            })}
            {pelo.slice(2).map((p, i) => (i % 3 ? null : <LentejaLadrillo key={i} x={p.x + 16 * Math.sin((i + 2) * 1.1)} y={p.y} k={1} r={(i % 2 ? 30 : -30) - 60} s={0.5} />))}
            <path d={pelo.map((p, i) => `${i ? 'L' : 'M'}${p.x + 20} ${p.y + 6}`).join(' ')} stroke="#fff" strokeWidth={6} fill="none" opacity={0.25 + (1 - flojo) * 0.3} strokeLinecap="round" />
            {brillo > 0 && brillo < 1 ? (() => { const p = bez(A, M, B, clamp(1 - brillo) * crece); return <g><circle cx={p.x} cy={p.y} r={46} fill="#fff" opacity={0.35 * Math.sin(Math.PI * brillo)} /><Destello x={p.x + 30} y={p.y - 10} k={brillo} s={1.2} /></g>; })() : null}
            <ellipse cx={A.x} cy={A.y + 4} rx={34} ry={12} fill="#9C3F5E" stroke={K.linea} strokeWidth={5} />
          </g>
        ) : null}
        {[0, 1, 2].map((i) => <Destello key={i} x={250 + i * 300} y={600 + (i % 2) * 20} k={prog(t, tCo + 0.1 + i * 0.08, tCo + 0.5 + i * 0.08)} s={0.9} c={AC} />)}
      </Cam>
      <Vineta />
    </>
  );
};

// e14 · Los cuatro en fila bajo sus números; cada uno salta cuando se le nombra
const EscFila: React.FC<E> = ({t, d, c}) => {
  const tN = [c('Zanahoria'), c('aguacate'), c('kiwi'), c('lentejas')];
  const X = [180, 400, 625, 835];
  const salto = tN.map((a) => Math.sin(Math.PI * prog(t, a - 0.05, a + 0.4)) * 170);
  const pose = tN.map((a) => golpe(t, a + 0.35, 0.4));
  const fx = lerp(430, 650, ease(prog(t, 0, d)));
  return (
    <>
      <AtDefs />
      <Cam z={1.08} fx={fx} fy={990}>
        <Camerino t={t} />
        <Espejo id="e14" t={t} x={110} y={440} w={860} h={700} luz={1} ola={0.6}>
          <Reflejos t={t} x={110} y={440} w={860} h={700} />
          <g opacity={0.2}><Cuatro t={t} X={X.map((x) => x + 30)} y={1200} s={0.8} salto={salto} /></g>
        </Espejo>
        {[0, 1, 2, 3].map((i) => <NumFoco key={i} n={i + 1} x={X[i]} y={560} s={0.4} k={prog(t, tN[i] - 0.15, tN[i] + 0.1)} t={t} />)}
        {[0, 1, 2, 3].map((i) => { const k = prog(t, tN[i] - 0.1, tN[i] + 0.15); return k > 0 ? <path key={i} d={`M${X[i] - 60} 780 L${X[i] + 60} 780 L${X[i] + 150} 1340 L${X[i] - 150} 1340 Z`} fill="url(#atFoco)" opacity={0.45 * k} /> : null; })}
        <Tocador y={1300} />
        <Cuatro t={t} X={X} y={1340} salto={salto} pose={pose} mira={{x: 0, y: -0.2}} />
        {[0, 1, 2, 3].map((i) => <Polvo key={i} x={X[i]} y={1340} k={prog(t, tN[i] + 0.35, tN[i] + 0.8)} s={0.8} />)}
      </Cam>
      <Vineta />
    </>
  );
};

// e15 · Saltan al plato; el calendario se llena de marcas; el espejo refleja el plato donde estaba el maquillaje y Calu lo levanta
const EscHabito: React.FC<E> = ({t, d, c, f}) => {
  const tHa = c('Hazlos'), tHb = c('hábito'), tBe = c('belleza'), tPl = c('plato');
  const levanta = ease(prog(t, tPl - 0.35, tPl + 0.1));
  const platoY = lerp(1300, 1080, levanta);
  const S = 0.92, CY = 1640;
  const cal = prog(t, tHb - 0.05, tHb + 1.0);
  const refl = ease(prog(t, tBe - 0.1, tBe + 0.35));
  const ini = [{x: 130, y: 1310}, {x: 270, y: 1310}, {x: 810, y: 1240}, {x: 950, y: 1310}];
  const enPlato = [-110, -36, 40, 112];
  const pasos = [0, 1, 2, 3].map((i) => prog(t, tHa + i * 0.12, tHa + 0.4 + i * 0.12));
  return (
    <>
      <AtDefs />
      <Cam z={lerp(1.0, 1.06, prog(t, 0, d)) * lerp(1, 1.06, levanta)} fx={540} fy={lerp(980, 950, levanta)}>
        <Camerino t={t} />
        <Espejo id="e15" t={t} x={150} y={440} w={780} h={660} luz={1} ola={levanta}>
          <g transform="translate(790 900)" opacity={0.3 * (1 - refl)}><Pintalabios x={-40} y={60} r={-6} /><Brocha x={50} y={60} r={8} /></g>
          <g transform="translate(790 920) scale(0.7)" opacity={0.4 * refl}>
            <PlatoLado x={0} y={0} s={1.1} tipo={3} />
          </g>
          <g transform={`translate(270 600) rotate(-5)`}>
            <rect x={-110} y={-80} width={220} height={170} rx={10} fill={K.crema} stroke={K.linea} strokeWidth={6} />
            <rect x={-30} y={-96} width={60} height={26} fill="#F2E2A0" opacity={0.8} transform="rotate(4)" />
            {Array.from({length: 14}, (_, i) => {
              const x = -88 + (i % 7) * 29, y = -50 + Math.floor(i / 7) * 60;
              const k = clamp(cal * 14 - i);
              return (
                <g key={i}>
                  <rect x={x - 11} y={y - 4} width={24} height={40} rx={4} fill="none" stroke="#C9C0AE" strokeWidth={3} />
                  {k > 0 ? <path d={`M${x - 6} ${y + 16} l7 8 l12 -16`} stroke={VERDE2} strokeWidth={6} fill="none" strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={`${k} 2`} /> : null}
                </g>
              );
            })}
          </g>
        </Espejo>
        <g transform={`translate(540 ${CY}) scale(${S})`}>
          <CaluCuerpo frame={f} manoI={{x: -236, y: lerp(-372, -608, levanta)}} manoD={{x: 236, y: lerp(-372, -608, levanta)}} boca={levanta > 0.3 ? 'feliz' : 'sonrisa'} mira={levanta > 0.3 ? {x: 0, y: 0} : {x: 0, y: 0.9}} cejas={levanta > 0.3 ? 0.6 : 0.2} cabeza={Math.sin(t * 2) * 3} salto={golpe(t, tPl + 0.1, 0.4) * 14} />
        </g>
        <Tocador y={1300} />
        <g transform={`translate(540 ${platoY})`}>
          <ellipse cx={0} cy={18} rx={230} ry={24} fill="#000" opacity={0.25 * (1 - levanta)} />
          <ellipse cx={0} cy={0} rx={210} ry={40} fill="#F4EEDD" stroke={K.linea} strokeWidth={7} />
          <ellipse cx={0} cy={-6} rx={160} ry={24} fill="#E2D8C2" />
        </g>
        {[0, 1, 2, 3].map((i) => {
          const q = pasos[i];
          const fin: P = {x: 540 + enPlato[i], y: platoY - 10};
          const p = q <= 0 ? ini[i] : arco(ini[i], fin, 260, ease(q));
          const s = lerp(0.62, 0.42, ease(q));
          const sal = q > 0 && q < 1 ? 0 : Math.abs(Math.sin(t * 8 + i)) * 10;
          return (
            <g key={i}>
              {i === 0 ? <Zanahoria x={p.x} y={p.y - sal} s={s * 0.9} hojas={Math.sin(t * 9) * 10} mira={{x: 0.5, y: 0}} boca="feliz" /> : null}
              {i === 1 ? <Aguacate x={p.x} y={p.y - sal} s={s} corte mira={{x: 0.5, y: 0}} boca="feliz" /> : null}
              {i === 2 ? <Kiwi x={p.x} y={p.y - 128 * s - sal} s={s} casco={1} gira={t * 50} mira={{x: -0.5, y: 0}} boca="feliz" /> : null}
              {i === 3 ? <Lentejas x={p.x} y={p.y - sal} s={s} mira={{x: -0.5, y: 0}} boca="feliz" /> : null}
            </g>
          );
        })}
        {[0, 1, 2, 3].map((i) => <Destello key={i} x={540 + (i - 1.5) * 150} y={platoY - 260 - (i % 2) * 40} k={prog(t, tPl + i * 0.07, tPl + 0.45 + i * 0.07)} s={1} />)}
      </Cam>
      <Vineta />
    </>
  );
};

// e16 · El espejo es un botón «Seguir» que se pulsa y pasa a «Siguiendo»; las bombillas hacen la ola y todo vuelve al primer fotograma
const EscSeguir: React.FC<E> = ({t, d, c}) => {
  const tSi = c('Sígueme'), tHa = c('hábitos'), tVi = c('vida');
  const tP = tSi + 0.38;
  const pulsa = golpe(t, tP, 0.3);
  const hecho = t >= tP + 0.05;
  const vuelve = ease(prog(t, d - 0.62, d - 0.04));
  const boton = 1 - prog(t, d - 0.72, d - 0.5);
  const X = FIN.map((a, i) => lerp(a, IDA[i], vuelve));
  const salto = [0, 1, 2, 3].map((i) => (hecho ? Math.abs(Math.sin((t - tP) * 9 - i * 0.7)) * 50 * (1 - vuelve) : 0) + golpe(t, tHa + i * 0.08, 0.4) * 40);
  const mano = easeOut(prog(t, 0, tP - 0.05)) * (1 - ease(prog(t, tP + 0.2, tP + 0.6)));
  const W = hecho ? 600 : 520;
  const z = lerp(1.32, 1.5, vuelve) + pulsa * 0.02;
  return (
    <>
      <AtDefs />
      <Cam z={z} fx={lerp(540, 450, vuelve)} fy={lerp(1090, 1110, vuelve)}>
        <Camerino t={t} />
        <Espejo id="e16" t={t} x={150} y={450} w={780} h={640} luz={lerp(1, 0.2, vuelve)} ola={hecho ? 1 - vuelve : 0}>
          <g opacity={lerp(1, 0.2, vuelve)}><Reflejos t={t} x={150} y={450} w={780} h={640} /></g>
          <g opacity={0.3}><Cuatro t={t} X={X.map((x) => x + 40)} y={1160} s={0.8} salto={salto} /></g>
          {boton > 0 ? (
            <g transform={`translate(540 800) scale(${(1 - pulsa * 0.08) * lerp(0.6, 1, boton) * back(prog(t, 0, 0.3))})`} opacity={boton}>
              <rect x={-W / 2} y={-86} width={W} height={172} rx={86} fill="#000" opacity={0.3} transform="translate(8 12)" />
              <rect x={-W / 2} y={-86} width={W} height={172} rx={86} fill={hecho ? 'url(#atBotonOk)' : 'url(#atBoton)'} stroke={K.linea} strokeWidth={9} />
              <rect x={-W / 2 + 40} y={-70} width={W - 80} height={30} rx={15} fill="#fff" opacity={0.3} />
              {hecho ? (
                <g>
                  <circle cx={-W / 2 + 92} cy={0} r={44} fill={K.crema} stroke={K.linea} strokeWidth={6} />
                  <path d={`M${-W / 2 + 70} 0 l16 18 l30 -34`} stroke={VERDE2} strokeWidth={12} fill="none" strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={`${ease(prog(t, tP, tP + 0.25))} 2`} />
                  <Txt x={46} y={26} s={74} c={K.crema}>Siguiendo</Txt>
                </g>
              ) : (
                <Txt x={0} y={27} s={80} c={K.linea}>Seguir</Txt>
              )}
              {pulsa > 0 ? <rect x={-W / 2 - (1 - pulsa) * 60} y={-86 - (1 - pulsa) * 60} width={W + (1 - pulsa) * 120} height={172 + (1 - pulsa) * 120} rx={140} fill="none" stroke={AC} strokeWidth={8} opacity={pulsa} /> : null}
            </g>
          ) : null}
          {hecho && boton > 0 ? Array.from({length: 18}, (_, i) => {
            const q = prog(t, tP + rnd(i, 111) * 0.6, tP + 1.4 + rnd(i, 111) * 0.6);
            if (q <= 0 || q >= 1) return null;
            return <LentejaLadrillo key={i} x={180 + rnd(i, 112) * 720 + Math.sin(t * 4 + i) * 20} y={lerp(450, 1100, q)} k={0} r={t * 300 + i * 40} s={1.1} />;
          }) : null}
        </Espejo>
        <Tocador y={1250} />
        <Pintalabios x={lerp(1250, 720, vuelve)} y={1292} r={lerp(120, 0, vuelve)} />
        <Brocha x={lerp(1420, 850, vuelve)} y={1292} r={lerp(90, 0, vuelve)} />
        <Cuatro t={t} X={X} y={1290} salto={salto} pose={[0, 1, 2, 3].map((i) => golpe(t, tP + 0.1 + i * 0.1, 0.5))} mira={vuelve > 0.2 ? {x: 0.9, y: 0} : {x: 0.2, y: -0.7}} />
        {mano > 0 ? (
          <g transform={`translate(${lerp(1180, 700, mano)} ${lerp(1000, 800, mano) + pulsa * 14}) rotate(-28)`}>
            <rect x={-40} y={-10} width={90} height={300} rx={40} fill="#F4EEDD" stroke={K.linea} strokeWidth={7} />
            <rect x={-50} y={-90} width={110} height={120} rx={46} fill="#fff" stroke={K.linea} strokeWidth={7} />
            <rect x={-24} y={-190} width={44} height={130} rx={22} fill="#fff" stroke={K.linea} strokeWidth={7} />
            <path d="M-40 0 Q0 16 50 0" stroke="#C9C0AE" strokeWidth={5} fill="none" />
          </g>
        ) : null}
        {[0, 1, 2, 3].map((i) => <Destello key={i} x={300 + i * 160} y={560 + (i % 2) * 380} k={prog(t, tVi - 0.6 + i * 0.1, tVi - 0.1 + i * 0.1)} s={1} />)}
      </Cam>
      <Vineta />
    </>
  );
};

export const tramos: Tramo[] = [
  {de: 0, a: 0, C: EscGancho},
  {de: 1, a: 1, C: EscUno},
  {de: 2, a: 2, C: EscCarotenoides},
  {de: 3, a: 3, C: EscSeisSemanas},
  {de: 4, a: 4, C: EscJurado},
  {de: 5, a: 5, C: EscCompuerta},
  {de: 6, a: 6, C: EscAguacate},
  {de: 7, a: 7, C: EscBarcas},
  {de: 8, a: 8, C: EscColageno},
  {de: 9, a: 9, C: EscTres},
  {de: 10, a: 10, C: EscMedidor},
  {de: 11, a: 11, C: EscAlbanil},
  {de: 12, a: 12, C: EscCuatro},
  {de: 13, a: 13, C: EscObra},
  {de: 14, a: 14, C: EscFila},
  {de: 15, a: 15, C: EscHabito},
  {de: 16, a: 16, C: EscSeguir},
];
