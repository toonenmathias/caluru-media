import React from 'react';
import {Cam, Txt, Fuente, Chip, back, clamp, ease, easeIn, easeOut, golpe, lerp, prog, rnd} from '../base';
import type {E, P, Tramo} from '../base';
import {LuzDefs, Vol, G, Sombra, Vaho, Vin, Cara, Rot} from '../luz';
import type {Boca} from '../luz';
import {Movil, PantallaFoto, ComentarioAPP} from '../kit';

// «¿Tu café de las cuatro sigue despierto a medianoche?» — Cafetín (la taza), las Chispas (cafeína) y los Sueñitos.
// Paleta: ámbar · índigo · crema · lila.
const AMB = '#F2A33A', CRE = '#F6EAD3', LIL = '#B9A3E8', PIEL = '#E8A97C', PELO = '#3A2418';

const hx = (c: string) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
const mix = (a: string, b: string, k: number) => { const A = hx(a), B = hx(b), q = clamp(k); return `rgb(${A.map((v, i) => Math.round(v + (B[i] - v) * q)).join(',')})`; };
const estrella = (r1: number, r2: number, n: number, fase = 0) => {
  const pts = Array.from({length: n * 2}, (_, i) => { const a = (i / (n * 2)) * Math.PI * 2 + fase, q = i % 2 ? r2 : r1; return [Math.cos(a) * q, Math.sin(a) * q]; });
  const m = (a: number[], b: number[]) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
  const s = m(pts[pts.length - 1], pts[0]);
  return `M${s[0].toFixed(1)} ${s[1].toFixed(1)} ` + pts.map((p, i) => { const e = m(p, pts[(i + 1) % pts.length]); return `Q${p[0].toFixed(1)} ${p[1].toFixed(1)} ${e[0].toFixed(1)} ${e[1].toFixed(1)}`; }).join(' ') + ' Z';
};
const CHIS = estrella(54, 36, 7, -Math.PI / 2);

const MisDefs: React.FC = () => (
  <defs>
    <Vol id="cfCer" b={14} s="#7A4A2A" so={0.42} lo={0.6} e={0.6} ex={30} />
    <Vol id="cfChis" b={7} s="#B5650A" so={0.5} lo={0.7} e={0.8} ex={22} />
    <Vol id="cfNube" b={10} s="#4E3592" so={0.45} lo={0.6} e={0.4} ex={24} />
    <Vol id="cfPiel" b={10} s="#8A4A2A" so={0.42} lo={0.45} e={0.35} ex={26} />
    <Vol id="cfTela" b={10} s="#120E30" so={0.5} lo={0.3} e={0.2} ex={20} tex={['0.04', 2]} />
    <Vol id="cfLata" b={10} s="#4A0610" so={0.5} lo={0.6} e={0.9} ex={40} />
    <clipPath id="cfOjo"><circle r={40} /></clipPath>
    <G id="cfTaza" c={[[0, '#FFFDF6'], [0.55, '#F6E8D0'], [1, '#D6B48C']]} />
    <G id="cfCafeSup" cx="45%" cy="40%" r="70%" c={[[0, '#9A6234'], [0.6, '#5A3015'], [1, '#2E1607']]} />
    <G id="cfChisG" c={[[0, '#FFFBD6'], [0.45, '#FFD940'], [1, '#EE9A0E']]} />
    <G id="cfChisHalo" cx="50%" cy="50%" r="50%" c={[[0, '#FFE680', 0.55], [1, '#FFE680', 0]]} />
    <G id="cfPielG" c={[[0, '#F8C9A2'], [0.6, '#E8A97C'], [1, '#C98557']]} />
    <G id="cfHalo" cx="50%" cy="50%" r="50%" c={[[0, '#FFD58A', 0.6], [0.6, '#FFC46A', 0.22], [1, '#FFC46A', 0]]} />
    <G id="cfHaloL" cx="50%" cy="50%" r="50%" c={[[0, '#D9C6FF', 0.55], [0.6, '#B9A3E8', 0.2], [1, '#B9A3E8', 0]]} />
    <G id="cfSol" cx="50%" cy="50%" r="50%" c={[[0, '#FFF1B0', 0.9], [0.3, '#FFC25A', 0.5], [1, '#FF8A3D', 0]]} />
    <G id="cfButaca" c={[[0, '#B47BEA'], [0.6, '#7B3FB8'], [1, '#4A1F7A']]} />
    <G id="cfNeur" c={[[0, '#FFD0E2'], [0.5, '#FF8FB8'], [1, '#B8457A']]} />
    <G id="cfPast" c={[[0, '#FFFBE0'], [0.5, '#FFD84A'], [1, '#E29A10']]} />
    <G id="cfMaskG" cx="50%" cy="50%" r="50%" c={[[0, '#000'], [0.55, '#000'], [1, '#fff']]} />
    <G id="cfLuna"c={[[0, '#FFFDF0'], [0.7, '#FFF0C0'], [1, '#E8CF8A']]} />
    <linearGradient id="cfCieloT" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFCB7A" /><stop offset="0.55" stopColor="#FF9446" /><stop offset="1" stopColor="#E0583A" /></linearGradient>
    <linearGradient id="cfCieloN" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0B0930" /><stop offset="0.6" stopColor="#23206A" /><stop offset="1" stopColor="#4B3A8A" /></linearGradient>
    <linearGradient id="cfParedC" x1="0" y1="0" x2="0.25" y2="1"><stop offset="0" stopColor="#0E2A36" /><stop offset="0.5" stopColor="#1C5260" /><stop offset="1" stopColor="#246470" /></linearGradient>
    <linearGradient id="cfParedN" x1="0" y1="0" x2="0.2" y2="1"><stop offset="0" stopColor="#0A0824" /><stop offset="0.55" stopColor="#1E1A55" /><stop offset="1" stopColor="#332A78" /></linearGradient>
    <linearGradient id="cfMadera" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#D7995A" /><stop offset="0.3" stopColor="#B9773D" /><stop offset="1" stopColor="#6E3E1C" /></linearGradient>
    <linearGradient id="cfLuzV" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#FFE2A8" stopOpacity="0.5" /><stop offset="1" stopColor="#FFE2A8" stopOpacity="0" /></linearGradient>
    <linearGradient id="cfCafeIn" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8A5228" /><stop offset="0.35" stopColor="#5E3216" /><stop offset="1" stopColor="#2A1206" /></linearGradient>
    <linearGradient id="cfTeatro" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#12062A" /><stop offset="0.5" stopColor="#3A1660" /><stop offset="1" stopColor="#5A2A7A" /></linearGradient>
    <linearGradient id="cfTelon" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#5A0C2A" /><stop offset="0.5" stopColor="#B0234E" /><stop offset="1" stopColor="#5A0C2A" /></linearGradient>
    <linearGradient id="cfLata" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#8E0C16" /><stop offset="0.35" stopColor="#FF4A4A" /><stop offset="1" stopColor="#7A0A12" /></linearGradient>
    <linearGradient id="cfChoco" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#8A4E2C" /><stop offset="1" stopColor="#3F1D0D" /></linearGradient>
    <linearGradient id="cfManta" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#9A86E0" /><stop offset="1" stopColor="#4A3A9A" /></linearGradient>
    <linearGradient id="cfSofa" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3F8A8A" /><stop offset="1" stopColor="#1C4A50" /></linearGradient>
    <linearGradient id="cfAzul" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#8FB8FF" /><stop offset="1" stopColor="#4A68D8" /></linearGradient>
    <linearGradient id="cfLab" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0F2A3A" /><stop offset="0.6" stopColor="#24546A" /><stop offset="1" stopColor="#2F6A78" /></linearGradient>
    <pattern id="cfCuadros" width="120" height="120" patternUnits="userSpaceOnUse"><rect width="120" height="120" fill="#F6EAD3" /><rect width="60" height="60" fill="#F2B866" opacity="0.75" /><rect x="60" y="60" width="60" height="60" fill="#F2B866" opacity="0.75" /><path d="M0 30 H120 M0 90 H120 M30 0 V120 M90 0 V120" stroke="#E08A3A" strokeWidth="3" opacity="0.25" /></pattern>
  </defs>
);

// ───────────────────────── piezas ─────────────────────────
// Cabeza de persona centrada en (0,0): ojos aprobados (Cara) + párpados de cansancio y ojeras
const Cabeza: React.FC<{t: number; boca?: Boca; mx?: number; my?: number; par?: number; ojeras?: number; pelo?: string}> = ({t, boca = 'feliz', mx = 0, my = 0, par = 0, ojeras = 0, pelo = PELO}) => (
  <g>
    <circle cx={-114} cy={10} r={26} fill="#D9926A" />
    <circle cx={114} cy={10} r={26} fill="#D9926A" />
    <g filter="url(#cfPiel)"><ellipse rx={118} ry={128} fill="url(#cfPielG)" /></g>
    <path d="M-126 0 C-140 -122 -60 -152 0 -150 C72 -152 140 -118 126 0 C114 -58 72 -90 12 -92 C-42 -90 -98 -64 -126 0 Z" fill={pelo} />
    <path d="M-62 -128 Q-10 -144 42 -134" stroke="#fff" strokeWidth={8} opacity={0.16} fill="none" strokeLinecap="round" />
    {ojeras > 0 ? [-1, 1].map((d) => <path key={d} d={`M${d * 40 - 24} 40 Q${d * 40} 54 ${d * 40 + 24} 40`} stroke="#8A5AA8" strokeWidth={8} fill="none" opacity={ojeras * 0.85} strokeLinecap="round" />) : null}
    <Cara t={t} x={0} y={10} s={0.52} mx={mx} my={my} boca={boca} />
    {par > 0 ? [-1, 1].map((d) => (
      <g key={`p${d}`} transform={`translate(${d * 39.5} 10) scale(0.52)`}>
        <g clipPath="url(#cfOjo)">
          <rect x={-44} y={-44} width={88} height={88 * clamp(par)} fill="#D9926A" />
          <path d={`M-44 ${-44 + 88 * clamp(par)} L44 ${-44 + 88 * clamp(par)}`} stroke="#1C100B" strokeWidth={8} />
        </g>
      </g>
    )) : null}
  </g>
);

// Persona de cintura para arriba: origen en la base del cuello. Solo UNA mano visible (la derecha de la imagen); el otro brazo baja fuera de cuadro.
const Persona: React.FC<{x: number; y: number; s?: number; t: number; r?: number; rc?: number; boca?: Boca; mx?: number; my?: number; par?: number; ojeras?: number; mano?: P; camisa?: string; rayas?: boolean; enMano?: React.ReactNode}> = ({x, y, s = 1, t, r = 0, rc = 0, boca = 'feliz', mx = 0, my = 0, par = 0, ojeras = 0, mano, camisa = '#E0703A', rayas = false, enMano}) => {
  const sh = {x: 150, y: 10}, h = mano ?? {x: 210, y: 330};
  const codo = {x: Math.max(sh.x, h.x) + 80, y: (sh.y + h.y) / 2 + 60};
  const brazo = `M${sh.x} ${sh.y} Q${codo.x} ${codo.y} ${h.x} ${h.y}`;
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
      <path d="M-150 10 Q-212 160 -220 380" stroke={camisa} strokeWidth={74} fill="none" strokeLinecap="round" />
      <g filter="url(#cfTela)"><path d="M-178 60 Q-168 -22 -60 -38 L60 -38 Q168 -22 178 60 L204 400 L-204 400 Z" fill={camisa} /></g>
      {rayas ? [-120, -60, 0, 60, 120].map((xx) => <path key={xx} d={`M${xx} -30 L${xx * 1.12} 400`} stroke="#fff" strokeWidth={12} opacity={0.28} />) : null}
      <rect x={-38} y={-96} width={76} height={80} rx={22} fill="#C98557" />
      <path d="M-62 -38 Q0 28 62 -38" fill="#D9926A" />
      <g transform={`translate(0 -200) rotate(${rc})`}><Cabeza t={t} boca={boca} mx={mx} my={my} par={par} ojeras={ojeras} /></g>
      <path d={brazo} stroke="#000" strokeOpacity={0.2} strokeWidth={82} fill="none" strokeLinecap="round" />
      <path d={brazo} stroke={camisa} strokeWidth={70} fill="none" strokeLinecap="round" />
      {enMano ? <g transform={`translate(${h.x} ${h.y})`}>{enMano}</g> : null}
      <g filter="url(#cfPiel)"><ellipse cx={h.x} cy={h.y} rx={38} ry={34} fill="url(#cfPielG)" /></g>
    </g>
  );
};

// Cafetín: la taza protagonista. Origen en la base.
const TAZA = 'M-150 -280 L150 -280 L136 -40 Q132 0 92 0 L-92 0 Q-132 0 -136 -40 Z';
const Taza: React.FC<{x: number; y: number; s?: number; r?: number; t: number; boca?: Boca; mx?: number; my?: number; nerv?: number; ojeras?: number; brazo?: number; vacia?: boolean; vapor?: number; plato?: boolean; brazos?: boolean; sq?: number}> = ({x, y, s = 1, r = 0, t, boca = 'feliz', mx = 0, my = 0, nerv = 0, ojeras = 0, brazo = 0, vacia = false, vapor = 1, plato = true, brazos = true, sq = 0}) => {
  const dx = Math.sin(t * 47) * 5 * nerv;
  const mR = {x: lerp(205, 236, brazo), y: lerp(-40, -330, brazo)};
  return (
    <g transform={`translate(${x + dx} ${y}) rotate(${r}) scale(${s * (1 + sq * 0.08)} ${s * (1 - sq * 0.08)})`}>
      {plato ? <g filter="url(#cfCer)"><ellipse cx={0} cy={-2} rx={232} ry={44} fill="url(#cfTaza)" /></g> : null}
      {plato ? <ellipse cx={0} cy={-8} rx={150} ry={22} fill="#B78E62" opacity={0.45} /> : null}
      {brazos ? (
        <g stroke="#E9D3B2" strokeWidth={26} fill="none" strokeLinecap="round">
          <path d="M-120 -110 Q-190 -90 -205 -40" />
          <path d={`M120 -110 Q${lerp(200, 200, brazo)} ${lerp(-90, -170, brazo)} ${mR.x} ${mR.y}`} />
        </g>
      ) : null}
      {brazos ? <><circle cx={-205} cy={-40} r={19} fill="#F6E8D0" /><circle cx={mR.x} cy={mR.y} r={19} fill="#F6E8D0" /></> : null}
      <g filter="url(#cfCer)">
        <path d="M-146 -238 C-262 -244 -262 -96 -138 -100" stroke="#F1DFC2" strokeWidth={36} fill="none" strokeLinecap="round" />
        <path d={TAZA} fill="url(#cfTaza)" />
      </g>
      <path d="M-148.5 -238 L148.5 -238 L146.6 -212 L-146.6 -212 Z" fill={AMB} />
      <path d="M-147 -200 L147 -200 L146.4 -192 L-146.4 -192 Z" fill={AMB} opacity={0.6} />
      <path d="M-122 -252 Q-130 -150 -112 -56" stroke="#fff" strokeWidth={12} opacity={0.4} fill="none" strokeLinecap="round" />
      <ellipse cx={0} cy={-280} rx={150} ry={32} fill="#FFF6E6" />
      {vacia ? (
        <g><ellipse cx={0} cy={-280} rx={134} ry={25} fill="#E5D0AE" /><ellipse cx={0} cy={-274} rx={84} ry={13} fill="none" stroke="#8A5A30" strokeWidth={5} opacity={0.5} /></g>
      ) : (
        <g>
          <ellipse cx={0} cy={-279} rx={134} ry={25} fill="url(#cfCafeSup)" />
          <path d={`M-84 -282 Q-20 ${-300 + Math.sin(t * 2) * 3} 46 -284 Q86 -272 22 -268`} stroke="#D59A62" strokeWidth={8} fill="none" opacity={0.75} strokeLinecap="round" />
        </g>
      )}
      {ojeras > 0 ? [-1, 1].map((d) => <path key={d} d={`M${d * 53 - 30} -102 Q${d * 53} -86 ${d * 53 + 30} -102`} stroke="#9A6AC0" strokeWidth={9} fill="none" opacity={ojeras * 0.8} strokeLinecap="round" />) : null}
      <Cara t={t} x={0} y={-142} s={0.7} mx={mx} my={my} boca={boca} />
      {vapor > 0 ? [-60, 10, 76].map((xx, i) => {
        const w = Math.sin(t * 2.4 + i * 2) * 26;
        return <path key={i} d={`M${xx} -312 C${xx + 34 + w} -360 ${xx - 40 - w} -420 ${xx + w} -490`} stroke="#fff" strokeWidth={18} fill="none" strokeLinecap="round" opacity={0.4 * vapor} />;
      }) : null}
    </g>
  );
};

// Chispa: partícula de cafeína con carita y patitas
const Chispa: React.FC<{x: number; y: number; s?: number; r?: number; t: number; boca?: Boca; mx?: number; my?: number; o?: number; anda?: number; ojos?: number; brillo?: number; fase?: number; patas?: boolean}> = ({x, y, s = 1, r = 0, t, boca = 'feliz', mx = 0, my = 0, o = 1, anda = 0, ojos = 1, brillo = 0, fase = 0, patas = true}) => {
  if (o <= 0 || s <= 0.01) return null;
  const pa = Math.sin(t * 16 + fase) * anda, bob = Math.abs(pa) * 8;
  return (
    <g transform={`translate(${x} ${y - bob}) rotate(${r + Math.sin(t * 3 + fase) * 5}) scale(${s})`} opacity={clamp(o)}>
      <circle r={86 + brillo * 40} fill="url(#cfChisHalo)" />
      {patas ? (
        <g stroke="#B8740A" strokeWidth={10} strokeLinecap="round">
          <path d={`M-16 36 L${-20 + pa * 12} 68`} /><path d={`M16 36 L${20 - pa * 12} 68`} />
        </g>
      ) : null}
      <g filter="url(#cfChis)"><path d={CHIS} fill="url(#cfChisG)" /></g>
      <Cara t={t + fase} x={0} y={-4} s={0.3 * ojos} mx={mx} my={my} boca={boca} />
    </g>
  );
};

// Sueñito: nubecita lila con su Z
const Suenito: React.FC<{x: number; y: number; s?: number; r?: number; t: number; boca?: Boca; mx?: number; my?: number; o?: number; fase?: number}> = ({x, y, s = 1, r = 0, t, boca = 'o', mx = 0, my = 0, o = 1, fase = 0}) => {
  if (o <= 0) return null;
  return (
    <g transform={`translate(${x} ${y + Math.sin(t * 2.2 + fase) * 6}) rotate(${r + Math.sin(t * 1.7 + fase) * 3}) scale(${s})`} opacity={clamp(o)}>
      <g filter="url(#cfNube)" fill="#C9B2F2">
        <circle cx={-64} cy={14} r={46} /><circle cx={-14} cy={-24} r={60} /><circle cx={46} cy={-6} r={50} /><circle cx={74} cy={24} r={36} /><circle cx={0} cy={26} r={52} />
      </g>
      <g transform={`translate(78 -86) rotate(${-14 + Math.sin(t * 3 + fase) * 6})`}><Txt x={0} y={0} s={58} c="#5B3FA8">Z</Txt></g>
      <Cara t={t + fase} x={0} y={2} s={0.3} mx={mx} my={my} boca={boca} />
    </g>
  );
};

// Reloj de pared: min = minutos desde las 0:00
const Reloj: React.FC<{x: number; y: number; r: number; min: number; g?: number; marco?: string; arco?: [number, number, number]}> = ({x, y, r, min, g = 0, marco = '#B9772F', arco}) => {
  const ah = ((min / 60) % 12) * 30, am = (min % 60) * 6;
  return (
    <g transform={`translate(${x} ${y}) scale(${1 + g * 0.08}) rotate(${Math.sin(g * 18) * 4 * g})`}>
      <circle r={r * 1.5} fill="url(#cfHalo)" opacity={0.35 + g * 0.4} />
      <g filter="url(#vDuro)"><circle r={r + 20} fill={marco} /></g>
      <circle r={r} fill="#FFF6E4" />
      {arco ? (() => {
        const [a0, a1, k] = arco, A0 = ((a0 / 60) % 12) * 30, A1 = A0 + (((a1 - a0) / 60) * 30) * k;
        const pt = (a: number, rr: number) => `${(Math.sin((a * Math.PI) / 180) * rr).toFixed(1)} ${(-Math.cos((a * Math.PI) / 180) * rr).toFixed(1)}`;
        return k > 0 ? <path d={`M0 0 L${pt(A0, r * 0.92)} A${r * 0.92} ${r * 0.92} 0 ${A1 - A0 > 180 ? 1 : 0} 1 ${pt(A1, r * 0.92)} Z`} fill={AMB} opacity={0.55} /> : null;
      })() : null}
      {Array.from({length: 12}, (_, i) => <line key={i} x1={0} y1={-r * 0.86} x2={0} y2={-r * (i % 3 ? 0.78 : 0.7)} stroke="#3A2418" strokeWidth={i % 3 ? 4 : 8} transform={`rotate(${i * 30})`} strokeLinecap="round" />)}
      {[[12, 0, -0.52], [3, 0.56, 0.08], [6, 0, 0.66], [9, -0.56, 0.08]].map(([n, a, b]) => <Txt key={n} x={a * r} y={b * r} s={r * 0.24} c="#3A2418">{n}</Txt>)}
      <g transform={`rotate(${ah})`}><line x1={0} y1={r * 0.1} x2={0} y2={-r * 0.48} stroke="#2A1710" strokeWidth={r * 0.09} strokeLinecap="round" /></g>
      <g transform={`rotate(${am})`}><line x1={0} y1={r * 0.12} x2={0} y2={-r * 0.78} stroke="#2A1710" strokeWidth={r * 0.055} strokeLinecap="round" /></g>
      <circle r={r * 0.08} fill={AMB} stroke="#2A1710" strokeWidth={3} />
      <path d={`M${-r * 0.7} ${-r * 0.4} A${r * 0.82} ${r * 0.82} 0 0 1 ${-r * 0.1} ${-r * 0.8}`} stroke="#fff" strokeWidth={r * 0.06} fill="none" opacity={0.6} strokeLinecap="round" />
    </g>
  );
};

// Ventana con cielo que va de la tarde (k=0) a la noche (k=1)
const Ventana: React.FC<{id: string; x: number; y: number; w: number; h: number; k: number; t: number; cortina?: string; luna?: React.ReactNode}> = ({id, x, y, w, h, k, t, cortina = '#E8C27A', luna}) => (
  <g>
    <clipPath id={`cfV${id}`}><rect x={x} y={y} width={w} height={h} /></clipPath>
    <g clipPath={`url(#cfV${id})`}>
      <rect x={x} y={y} width={w} height={h} fill="url(#cfCieloT)" />
      <rect x={x} y={y} width={w} height={h} fill="url(#cfCieloN)" opacity={k} />
      <circle cx={x + w * 0.62} cy={y + h * lerp(0.56, 1.1, k)} r={w * 0.42} fill="url(#cfSol)" opacity={1 - k} />
      <circle cx={x + w * 0.62} cy={y + h * lerp(0.56, 1.1, k)} r={w * 0.12} fill="#FFE59A" opacity={1 - k} />
      {Array.from({length: 16}, (_, i) => <circle key={i} cx={x + rnd(i, 21) * w} cy={y + rnd(i, 22) * h * 0.6} r={2 + rnd(i, 23) * 3.5} fill="#fff" opacity={k * (0.45 + 0.4 * rnd(i, 24))} />)}
      <g opacity={k} transform={`translate(${x + w * 0.3} ${y + h * 0.26})`}>
        {luna ?? <g><circle r={w * 0.2} fill="url(#cfHaloL)" /><circle r={w * 0.1} fill="url(#cfLuna)" /><circle cx={w * 0.045} cy={-w * 0.025} r={w * 0.085} fill="#1A1650" /></g>}
      </g>
      {Array.from({length: 6}, (_, i) => { const bx = x + (i / 6) * w, bh = h * (0.12 + rnd(i, 25) * 0.16); return <g key={`b${i}`}><rect x={bx} y={y + h - bh} width={w / 6 - 6} height={bh} fill={mix('#B8523A', '#151240', k)} />{[0, 1].map((j) => <rect key={j} x={bx + 12 + j * 26} y={y + h - bh + 16} width={12} height={14} fill="#FFE08A" opacity={k * 0.9} />)}</g>; })}
    </g>
    <rect x={x} y={y} width={w} height={h} fill="none" stroke="#EADBC0" strokeWidth={24} />
    <path d={`M${x + w / 2} ${y} V${y + h} M${x} ${y + h * 0.48} H${x + w}`} stroke="#EADBC0" strokeWidth={14} />
    <g filter="url(#vDuro)"><rect x={x - 34} y={y + h + 4} width={w + 68} height={30} rx={8} fill="#EADBC0" /></g>
    {cortina ? [0, 1].map((l) => {
      const ox = l ? x + w + 30 : x - 30, dir = l ? -1 : 1, sw = Math.sin(t * 1.3 + l) * 8;
      return <path key={l} d={`M${ox - dir * 40} ${y - 40} L${ox + dir * (w * 0.22)} ${y - 40} Q${ox + dir * (w * 0.1) + sw} ${y + h * 0.5} ${ox + dir * (w * 0.2) + sw} ${y + h + 20} L${ox - dir * 40} ${y + h + 20} Z`} fill={cortina} opacity={0.92} />;
    }) : null}
  </g>
);

// Motas de polvo en un rayo de luz
const Motas: React.FC<{t: number; x: number; y: number; w: number; h: number; n?: number; c?: string; o?: number}> = ({t, x, y, w, h, n = 12, c = '#FFE7B0', o = 0.5}) => (
  <g>{Array.from({length: n}, (_, i) => <circle key={i} cx={x + rnd(i, 51) * w + Math.sin(t * 0.7 + i) * 24} cy={y + (((rnd(i, 52) * h - t * (18 + rnd(i, 53) * 20)) % h) + h) % h} r={3 + rnd(i, 54) * 5} fill={c} opacity={o * (0.4 + 0.6 * rnd(i, 55))} />)}</g>
);

// Cocina de las 4: pared verde azulada, azulejos, ventana, encimera de madera
const Cocina: React.FC<{t: number; k: number; luz?: number; enc?: number}> = ({t, k, luz = 1, enc = 1300}) => (
  <g>
    <rect x={-500} y={-500} width={2080} height={3000} fill="url(#cfParedC)" />
    <rect x={-500} y={-500} width={2080} height={3000} fill="url(#cfParedN)" opacity={k * 0.75} />
    <g opacity={0.9}>
      {Array.from({length: 4}, (_, f) => Array.from({length: 14}, (_, i) => <rect key={`${f}-${i}`} x={-200 + i * 110 + (f % 2) * 55} y={enc - 400 + f * 100} width={104} height={94} rx={6} fill={mix('#2E7480', '#2A2870', k)} stroke={mix('#5FA6AE', '#4A4699', k)} strokeWidth={3} />))}
      <rect x={-500} y={enc - 400} width={2080} height={400} fill="url(#cfLuzV)" opacity={0.25 * (1 - k)} />
    </g>
    <Ventana id="coc" x={60} y={520} w={440} h={520} k={k} t={t} />
    <path d={`M60 560 L500 560 L${980 + Math.sin(t * 0.4) * 10} ${enc + 60} L${260} ${enc + 60} Z`} fill="url(#cfLuzV)" opacity={luz * (1 - k * 0.8) * 0.8} />
    <Motas t={t} x={200} y={600} w={620} h={700} n={12} o={0.45 * (1 - k * 0.6)} />
    <g transform={`translate(150 ${enc - 395})`}>
      {[[-40, -30, -30], [0, -50, 0], [40, -28, 30]].map(([a, b, rr], i) => <ellipse key={i} cx={a} cy={b} rx={24} ry={60} fill={i % 2 ? '#5C9A4E' : '#3E7A3A'} transform={`rotate(${rr + Math.sin(t * 1.2 + i) * 3} ${a} 0)`} />)}
      <path d="M-50 0 L50 0 L40 60 L-40 60 Z" fill="#C26A3A" />
    </g>
    <rect x={-500} y={enc} width={2080} height={1400} fill="url(#cfMadera)" />
    <rect x={-500} y={enc} width={2080} height={1400} fill="#fff" filter="url(#madera)" opacity={0.5} />
    <rect x={-500} y={enc - 6} width={2080} height={18} fill="#FFE2B0" opacity={0.6} />
  </g>
);

// Grano de café
const Grano: React.FC<{x: number; y: number; s?: number; r?: number}> = ({x, y, s = 1, r = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <ellipse rx={34} ry={46} fill="#5A2E12" /><ellipse rx={30} ry={42} fill="#7A4220" />
    <path d="M0 -40 C-14 -14 14 14 0 40" stroke="#2E1406" strokeWidth={7} fill="none" strokeLinecap="round" />
    <ellipse cx={-14} cy={-18} rx={7} ry={14} fill="#fff" opacity={0.25} />
  </g>
);

// Plato de arroz con pollo y ensalada (vista algo cenital)
const Plato: React.FC<{x: number; y: number; s?: number; o?: number}> = ({x, y, s = 1, o = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <ellipse cx={0} cy={18} rx={232} ry={150} fill="#000" opacity={0.25} />
    <ellipse rx={230} ry={150} fill="#FFFFFF" stroke="#D8D2C4" strokeWidth={6} />
    <ellipse rx={170} ry={108} fill="#F4F1EA" />
    <path d="M-150 10 C-160 -60 -80 -92 -20 -70 C10 -40 0 40 -40 70 C-90 80 -140 60 -150 10 Z" fill="#FBF8EF" />
    {Array.from({length: 22}, (_, i) => <ellipse key={i} cx={-110 + rnd(i, 61) * 100} cy={-50 + rnd(i, 62) * 100} rx={9} ry={4} fill="#E9E2D0" transform={`rotate(${rnd(i, 63) * 180} ${-110 + rnd(i, 61) * 100} ${-50 + rnd(i, 62) * 100})`} />)}
    {[[30, -40, -12], [70, 0, -6], [40, 46, 4]].map(([a, b, rr], i) => (
      <g key={i} transform={`translate(${a} ${b}) rotate(${rr})`}>
        <rect x={-62} y={-24} width={124} height={48} rx={22} fill="#D89A52" /><rect x={-56} y={-20} width={112} height={18} rx={9} fill="#F0BE78" opacity={0.7} />
        {[-30, 0, 30].map((q) => <path key={q} d={`M${q - 10} -18 L${q + 10} 18`} stroke="#8A4E1E" strokeWidth={6} strokeLinecap="round" />)}
      </g>
    ))}
    {[[120, -40, 30], [140, 30, -20], [100, 70, 60]].map(([a, b, rr], i) => <ellipse key={`h${i}`} cx={a} cy={b} rx={44} ry={22} fill={i % 2 ? '#7DBE4A' : '#4E9A36'} transform={`rotate(${rr} ${a} ${b})`} />)}
    <circle cx={128} cy={-6} r={18} fill="#E0402A" /><circle cx={122} cy={-12} r={5} fill="#fff" opacity={0.5} />
  </g>
);

// Figurita del estudio
const Figura: React.FC<{x: number; y: number; s?: number; t: number; c: string; salta?: number; boca?: Boca; fase?: number}> = ({x, y, s = 1, t, c, salta = 0, boca = 'feliz', fase = 0}) => (
  <g transform={`translate(${x} ${y - salta * 70}) scale(${s})`}>
    <path d="M-46 0 Q-50 -70 0 -76 Q50 -70 46 0 Z" fill={c} />
    <g filter="url(#cfPiel)"><circle cx={0} cy={-120} r={48} fill="url(#cfPielG)" /></g>
    <path d="M-48 -126 Q-44 -176 0 -172 Q44 -176 48 -126 Q24 -150 -48 -126 Z" fill={PELO} />
    <Cara t={t + fase} x={0} y={-118} s={0.22} boca={boca} />
  </g>
);

// Cama vista de lado (para la gráfica de sueño): largo l desde x
const CamaLado: React.FC<{x: number; y: number; l: number; manta: number; t: number; children?: React.ReactNode}> = ({x, y, l, manta, t, children}) => (
  <g>
    <Sombra x={x + l / 2} y={y + 120} rx={l * 0.55} ry={22} />
    <g filter="url(#vDuro)">
      <rect x={x - 40} y={y - 150} width={44} height={270} rx={14} fill="#8A5228" />
      <rect x={x + l - 4} y={y - 40} width={36} height={160} rx={12} fill="#8A5228" />
      <rect x={x} y={y + 20} width={l} height={40} rx={10} fill="#6E3E1C" />
    </g>
    <rect x={x} y={y - 26} width={l} height={50} rx={22} fill="#F3EEE4" />
    <g filter="url(#cfNube)"><ellipse cx={x + 70} cy={y - 50} rx={66} ry={34} fill="#FFFFFF" /></g>
    {children}
    {manta > 0 ? <g filter="url(#cfTela)"><path d={`M${x + 120} ${y - 60} Q${x + 120 + manta / 2} ${y - 90 + Math.sin(t * 1.5) * 4} ${x + 120 + manta} ${y - 56} L${x + 120 + manta + 10} ${y + 30} L${x + 110} ${y + 30} Z`} fill="url(#cfAzul)" /></g> : null}
  </g>
);

// Lupa: dibuja dentro (children) aumentado
const Lupa: React.FC<{x: number; y: number; r: number; id: string; children?: React.ReactNode}> = ({x, y, r, id, children}) => (
  <g transform={`translate(${x} ${y})`}>
    <path d={`M${r * 0.7} ${r * 0.7} L${r * 1.55} ${r * 1.55}`} stroke="#3A2418" strokeWidth={r * 0.28} strokeLinecap="round" />
    <path d={`M${r * 0.9} ${r * 0.9} L${r * 1.5} ${r * 1.5}`} stroke="#8A5228" strokeWidth={r * 0.18} strokeLinecap="round" />
    <clipPath id={`cfL${id}`}><circle r={r} /></clipPath>
    <circle r={r} fill="#FFF3D6" opacity={0.25} />
    <g clipPath={`url(#cfL${id})`}>{children}</g>
    <circle r={r} fill="none" stroke="#2A1710" strokeWidth={r * 0.14} />
    <circle r={r} fill="none" stroke="#D9A85A" strokeWidth={r * 0.07} />
    <path d={`M${-r * 0.6} ${-r * 0.3} A${r * 0.7} ${r * 0.7} 0 0 1 ${-r * 0.2} ${-r * 0.65}`} stroke="#fff" strokeWidth={r * 0.08} fill="none" opacity={0.7} strokeLinecap="round" />
  </g>
);

// Bote de té con carita
const BoteTe: React.FC<{x: number; y: number; s?: number; t: number; boca?: Boca; mx?: number}> = ({x, y, s = 1, t, boca = 'feliz', mx = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <g filter="url(#cfLata)">
      <rect x={-90} y={-250} width={180} height={250} rx={20} fill="#2F8A5A" />
      <rect x={-98} y={-280} width={196} height={50} rx={16} fill="#D9B45A" />
    </g>
    <rect x={-90} y={-200} width={180} height={150} fill="#F6EAD3" />
    <path d="M-30 -80 Q0 -150 40 -170 Q30 -100 -30 -80 Z" fill="#4E9A36" /><path d="M-26 -86 L32 -160" stroke="#2E6A22" strokeWidth={4} />
    <Txt x={0} y={-30} s={44} c="#2F5A3A">TÉ</Txt>
    <Cara t={t} x={0} y={-142} s={0.42} mx={mx} boca={boca} />
  </g>
);

// Lata de cola con carita
const LataCola: React.FC<{x: number; y: number; s?: number; t: number; boca?: Boca; mx?: number}> = ({x, y, s = 1, t, boca = 'feliz', mx = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <g filter="url(#cfLata)"><rect x={-75} y={-270} width={150} height={270} rx={24} fill="url(#cfLata)" /></g>
    <ellipse cx={0} cy={-270} rx={68} ry={14} fill="#D8DEE2" /><ellipse cx={14} cy={-271} rx={18} ry={6} fill="#6A7378" />
    <path d="M-75 -110 Q0 -150 75 -110 L75 -80 Q0 -120 -75 -80 Z" fill="#fff" opacity={0.9} />
    <Txt x={0} y={-36} s={46} c="#fff">COLA</Txt>
    <Cara t={t + 0.5} x={0} y={-196} s={0.4} mx={mx} boca={boca} />
  </g>
);

// Tableta de chocolate con carita (de pie)
const Choco: React.FC<{x: number; y: number; s?: number; t: number; boca?: Boca; mx?: number; r?: number}> = ({x, y, s = 1, t, boca = 'feliz', mx = 0, r = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <g filter="url(#vDuro)"><rect x={-100} y={-260} width={200} height={260} rx={14} fill="url(#cfChoco)" /></g>
    {Array.from({length: 6}, (_, i) => <rect key={i} x={-88 + (i % 2) * 92} y={-248 + Math.floor(i / 2) * 82} width={84} height={74} rx={8} fill="#6A3A1E" stroke="#4A2410" strokeWidth={4} />)}
    <path d="M-100 -90 L100 -60 L100 0 L-100 0 Z" fill="#D9B45A" />
    <path d="M-100 -90 L100 -60" stroke="#FFF0B0" strokeWidth={5} />
    <Cara t={t + 1.1} x={0} y={-168} s={0.42} mx={mx} boca={boca} />
  </g>
);

// Pastilla de cafeína con carita
const Pastilla: React.FC<{x: number; y: number; s?: number; r?: number; t: number; boca?: Boca; brillo?: number}> = ({x, y, s = 1, r = 0, t, boca = 'feliz', brillo = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <circle r={170 + brillo * 60} fill="url(#cfChisHalo)" />
    <g filter="url(#cfChis)">
      <path d="M0 -70 L-110 -70 A70 70 0 0 0 -110 70 L0 70 Z" fill="url(#cfPast)" />
      <path d="M0 -70 L110 -70 A70 70 0 0 1 110 70 L0 70 Z" fill="#FFF6E0" />
    </g>
    <path d="M-150 -30 Q-130 -56 -90 -58" stroke="#fff" strokeWidth={10} fill="none" opacity={0.7} strokeLinecap="round" />
    <Cara t={t} x={0} y={-8} s={0.42} boca={boca} />
  </g>
);

// Plato vacío con migas (y una X roja que se estampa)
const PlatoVacio: React.FC<{x: number; y: number; s?: number; x1?: number}> = ({x, y, s = 1, x1 = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={18} rx={232} ry={140} fill="#000" opacity={0.25} />
    <ellipse rx={230} ry={140} fill="#FFFFFF" stroke="#D8D2C4" strokeWidth={6} />
    <ellipse rx={170} ry={100} fill="#F1EDE4" />
    {Array.from({length: 7}, (_, i) => <circle key={i} cx={-80 + rnd(i, 71) * 160} cy={-40 + rnd(i, 72) * 80} r={5 + rnd(i, 73) * 4} fill="#D9B07A" />)}
    {x1 > 0 ? <g transform={`scale(${1 + (1 - clamp(x1)) * 0.8})`} opacity={clamp(x1 * 2)} stroke="#E0302A" strokeWidth={34} strokeLinecap="round"><path d="M-130 -90 L130 90" /><path d="M130 -90 L-130 90" /></g> : null}
  </g>
);

// Batería de energía (nivel 0..1)
const Bateria: React.FC<{x: number; y: number; s?: number; n: number}> = ({x, y, s = 1, n}) => {
  const col = n > 0.6 ? '#5FD068' : n > 0.35 ? '#F2C23A' : '#F0483A';
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x={-118} y={-52} width={236} height={104} rx={22} fill="#1A1440" stroke="#F6EAD3" strokeWidth={10} />
      <rect x={118} y={-22} width={20} height={44} rx={6} fill="#F6EAD3" />
      <rect x={-102} y={-36} width={204 * clamp(n)} height={72} rx={12} fill={col} />
      <rect x={-102} y={-36} width={204 * clamp(n)} height={22} rx={10} fill="#fff" opacity={0.3} />
    </g>
  );
};

// ───────────────────────── escenas ─────────────────────────
// e0 · «¿Tu café de las cuatro sigue despierto a medianoche?»
const EscGancho: React.FC<E> = ({t, d, c}) => {
  const tC = c('cuatro'), tM = c('medianoche');
  const k = ease(prog(t, tM - 0.08, tM + 0.2));
  const min = t < tM - 0.1 ? lerp(231, 240, easeOut(prog(t, tC - 0.12, tC + 0.04))) : lerp(240, 720, ease(prog(t, tM - 0.1, tM + 0.4)));
  const dive = easeIn(prog(t, d - 0.45, d));
  const z = lerp(1.0, 1.08, ease(prog(t, 0, d - 0.45))) * lerp(1, 1.78, dive);
  const susto = t > tM ? back(prog(t, tM, tM + 0.25)) : 0;
  const zq = prog(t, 0, 0.55) * 730, rompe = easeOut(prog(t, 1.05, 1.9));
  const segs: [number, number, number, number, number][] = [[470, 720, 690, 720, 220], [690, 720, 470, 900, 285], [470, 900, 690, 900, 220]];
  let acc = 0;
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={z} fx={lerp(540, 580, dive)} fy={lerp(990, 1010, dive)}>
        <Cocina t={t} k={k} />
        <Reloj x={850} y={650} r={140} min={min} g={golpe(t, tC, 0.4) + golpe(t, tM, 0.5)} />
        <ellipse cx={580} cy={1200} rx={420} ry={360} fill={k > 0.5 ? 'url(#cfHaloL)' : 'url(#cfHalo)'} />
        <g transform="translate(215 1440)">
          <Sombra x={0} y={6} rx={150} ry={26} />
          <g filter="url(#cfCer)"><ellipse rx={140} ry={34} fill="url(#cfTaza)" /></g>
          <g filter="url(#vMiga)" transform={`rotate(${Math.sin(t * 1.4) * 3})`}><ellipse cx={0} cy={-22} rx={92} ry={30} fill="#D8994E" /></g>
          {[[-40, -28], [10, -16], [44, -30], [-10, -36]].map(([a, b], i) => <ellipse key={i} cx={a} cy={b} rx={10} ry={6} fill="#4A2410" />)}
        </g>
        <Sombra x={580} y={1446} rx={330} ry={50} />
        <Taza x={580} y={1440} s={1.5} t={t} nerv={t < tM ? 0.5 : 1.1} boca={t < tM ? 'feliz' : 'o'} mx={t < tM ? 0.6 : 0} my={t < tM ? -0.7 : 0.3} ojeras={0.5} vapor={0} sq={golpe(t, tM, 0.35)} />
        {segs.map(([x0, y0, x1, y1, L], i) => {
          const a = clamp((zq - acc) / L); acc += L;
          const dx = [-70, 30, 90][i] * rompe, dy = [-50, -110, -40][i] * rompe, w = Math.sin(t * 3 + i) * 10;
          return a > 0 ? <path key={i} d={`M${x0} ${y0} Q${(x0 + x1) / 2 + w} ${(y0 + y1) / 2 - 16} ${lerp(x0, x1, a)} ${lerp(y0, y1, a)}`} transform={`translate(${dx} ${dy}) rotate(${rompe * [-20, 15, 25][i]} ${(x0 + x1) / 2} ${(y0 + y1) / 2})`} stroke="#fff" strokeWidth={26} fill="none" strokeLinecap="round" opacity={0.75 * (1 - rompe * 0.85)} /> : null;
        })}
        {[440, 590, 740].map((x, i) => (
          <Chispa key={i} x={x} y={968 - (i === 1 ? 16 : 0) - susto * 50 * (1 - prog(t, tM + 0.3, tM + 0.6))} s={0.72} t={t} fase={i * 1.3} r={(i - 1) * 12} ojos={1 + susto * 0.4} brillo={golpe(t, tM, 0.5)} boca={t < tM ? 'feliz' : 'o'} mx={t < tM ? 0 : (1 - i) * -0.5} my={t < tM ? 0.6 : -0.2} />
        ))}
        <g filter="url(#b8)"><circle cx={1040} cy={1600} r={190} fill="#F2E2C6" /><ellipse cx={1010} cy={1430} rx={150} ry={40} fill="#E9D3B2" /></g>
        <g filter="url(#b8)" opacity={0.9}>{[0, 1, 2].map((i) => <ellipse key={i} cx={30 + i * 40} cy={1640 - i * 30} rx={40} ry={140} fill={i % 2 ? '#3E7A3A' : '#5C9A4E'} transform={`rotate(${-20 + i * 15 + Math.sin(t + i) * 3} ${30 + i * 40} 1700)`} />)}</g>
      </Cam>
      <Vin />
    </g>
  );
};

// e1 · «Mira tu taza por dentro: el final sorprende.»
const EscTaza: React.FC<E> = ({t, c}) => {
  const tT = c('taza'), tD = c('dentro'), tF = c('final');
  if (t < tD) {
    const lk = back(prog(t, tT - 0.2, tT + 0.12));
    const lx = lerp(1400, 650, lk), ly = 1040 + Math.sin(t * 3) * 8;
    return (
      <g>
        <LuzDefs /><MisDefs />
        <Cam z={lerp(1.2, 1.0, easeOut(prog(t, 0, 0.35)))} fx={540} fy={1000}>
          <Cocina t={t} k={0.1} />
          <rect x={-500} y={-500} width={2080} height={3000} fill="#0A1420" opacity={0.35} />
          <g filter="url(#cfCer)"><path d="M-100 1150 L1180 1150 L1100 2400 L-20 2400 Z" fill="url(#cfTaza)" /></g>
          <path d="M-96 1330 L1176 1330 L1172 1380 L-92 1380 Z" fill={AMB} />
          <path d="M-60 1180 Q-70 1500 -30 1900" stroke="#fff" strokeWidth={30} opacity={0.35} fill="none" />
          <ellipse cx={540} cy={1150} rx={640} ry={250} fill="#FFF6E6" />
          <ellipse cx={540} cy={1152} rx={582} ry={216} fill="url(#cfCafeSup)" />
          <g transform={`translate(540 1150) scale(1 0.37) rotate(${t * 40})`}>
            <path d="M-300 0 C-300 -200 200 -260 260 -40 C300 120 -80 200 -120 40" stroke="#D59A62" strokeWidth={22} fill="none" opacity={0.6} strokeLinecap="round" />
          </g>
          {Array.from({length: 14}, (_, i) => <circle key={i} cx={540 + Math.cos(i * 2.1 + t * 0.6) * (200 + rnd(i, 3) * 330)} cy={1150 + Math.sin(i * 2.1 + t * 0.6) * (70 + rnd(i, 3) * 120)} r={6 + rnd(i, 4) * 10} fill="#E9C08A" opacity={0.5} />)}
          {[0, 1, 2, 3, 4].map((i) => {
            const a = t * 0.9 + i * 1.26;
            return <Chispa key={i} x={540 + Math.cos(a) * 380} y={1130 + Math.sin(a) * 120} s={0.7} t={t} fase={i} r={Math.cos(a) * 20} boca="risa" patas={false} mx={Math.cos(a + 1.6)} />;
          })}
          <Cara t={t} x={540} y={1600} s={1.25} mx={clamp((lx - 540) / 500, -1, 1)} my={-0.9} boca={t < tT ? 'feliz' : 'o'} />
          <Lupa x={lx} y={ly} r={160} id="e1">
            <rect x={-200} y={-200} width={400} height={400} fill="#4A2810" />
            <Chispa x={0} y={6} s={2.0} t={t} boca="o" ojos={1.1} patas={false} />
          </Lupa>
        </Cam>
        <Vin />
      </g>
    );
  }
  const tt = t - tD, risa = t > tF;
  const cav = 'M170 560 L910 560 L886 1330 Q880 1420 780 1420 L300 1420 Q200 1420 194 1330 Z';
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={lerp(1.12, 1.0, easeOut(prog(tt, 0, 0.5)))} fx={540} fy={lerp(1040, 1000, ease(prog(tt, 0, 1.5)))}>
        <Cocina t={t} k={0.25} />
        <rect x={-500} y={-500} width={2080} height={3000} fill="#060A18" opacity={0.55} />
        <ellipse cx={540} cy={1000} rx={620} ry={700} fill="url(#cfHalo)" opacity={0.7} />
        <Sombra x={540} y={1650} rx={480} ry={40} />
        <g filter="url(#cfCer)"><path d="M120 520 L960 520 L934 1480 Q926 1640 780 1640 L300 1640 Q154 1640 146 1480 Z" fill="url(#cfTaza)" /></g>
        <path d="M121 600 L959 600 L957 640 L122 640 Z" fill={AMB} opacity={0.9} />
        <clipPath id="cfCav"><path d={cav} /></clipPath>
        <path d={cav} fill="#2A1A12" />
        <g clipPath="url(#cfCav)">
          <path d={`M100 ${650 + Math.sin(t * 2) * 6} Q320 ${630 + Math.sin(t * 2.4) * 10} 540 ${650} T980 ${648 + Math.sin(t * 2) * 6} L980 1500 L100 1500 Z`} fill="url(#cfCafeIn)" />
          <path d={`M100 ${650 + Math.sin(t * 2) * 6} Q320 ${630 + Math.sin(t * 2.4) * 10} 540 650 T980 ${648 + Math.sin(t * 2) * 6} L980 690 L100 690 Z`} fill="#C98A55" />
          {[0, 1, 2].map((i) => <path key={i} d={`M${260 + i * 220 + Math.sin(t + i) * 20} 680 L${360 + i * 220} 680 L${300 + i * 200} 1400 L${160 + i * 200} 1400 Z`} fill="#FFD9A0" opacity={0.08} />)}
          {Array.from({length: 18}, (_, i) => { const q = (t * (0.3 + rnd(i, 5) * 0.4) + rnd(i, 6)) % 1; return <circle key={i} cx={220 + rnd(i, 7) * 640 + Math.sin(t * 3 + i) * 10} cy={1400 - q * 720} r={5 + rnd(i, 8) * 12} fill="none" stroke="#F5C890" strokeWidth={4} opacity={0.5 * (1 - q)} />; })}
          <g opacity={0.3 + golpe(t, tF, 0.8) * 0.6}><Txt x={540} y={1210} s={340} c={AMB}>?</Txt></g>
          <g transform={`translate(540 820) scale(${1 + golpe(t, tF, 0.5) * 0.4})`}>
            <circle r={110} fill="url(#cfHaloL)" opacity={0.6 + golpe(t, tF, 0.6) * 0.4} />
            <circle r={44} fill="url(#cfLuna)" /><circle cx={20} cy={-12} r={38} fill="#3A2010" />
          </g>
          {[[300, 1180, 30], [770, 1250, -40], [620, 1340, 70], [380, 1330, -20]].map(([a, b, rr], i) => <Grano key={i} x={a + Math.sin(t + i) * 14} y={b + Math.cos(t * 1.3 + i) * 10} r={rr + t * 20 * (i % 2 ? 1 : -1)} s={0.9} />)}
          {[[290, 860], [800, 900], [420, 1040], [690, 1060], [250, 1260], [840, 1140]].map(([a, b], i) => (
            <Chispa key={i} x={a + Math.sin(t * 1.6 + i * 2) * 30} y={b + Math.cos(t * 1.9 + i) * 24} s={0.72} t={t} fase={i * 0.9} anda={0.5} boca={risa ? 'risa' : 'feliz'} mx={risa ? 0 : a < 540 ? 1 : -1} my={risa ? 0 : -0.5} brillo={golpe(t, tF + i * 0.04, 0.4)} />
          ))}
        </g>
        <path d="M170 560 L910 560" stroke="#FFF6E6" strokeWidth={14} />
        <Cara t={t} x={540} y={1508} s={0.72} my={-0.9} mx={Math.sin(t * 2) * 0.6} boca={risa ? 'risa' : 'o'} />
        <Rot x={330} y={500 + 230} ax={290 + Math.sin(t * 1.6) * 30} ay={860} k={prog(tt, 0.15, 0.4)}>cafeína</Rot>
      </Cam>
      <Vin />
    </g>
  );
};

// e2 · «Las cuatro: llega el bajón, hayas comido o no.»
const EscBajon: React.FC<E> = ({t, c}) => {
  const t4 = c('cuatro'), tB = c('bajón'), tH = c('hayas'), tCo = c('comido'), tN = c('no');
  const kb = ease(prog(t, tB - 0.15, tB + 0.3));
  const B = t >= tH;
  const curva = prog(t, 0.1, tB + 0.25), curva2 = prog(t, tN - 0.3, tN + 0.1);
  const z = B ? lerp(1.36, 1.3, ease(prog(t, tH, tH + 1))) : lerp(1.18, 1.24, ease(prog(t, 0, tH)));
  const pathC = (k: number) => {
    const pts = Array.from({length: 21}, (_, i) => { const u = i / 20, v = 0.35 + 0.45 * Math.exp(-Math.pow((u - 0.62) / 0.16, 2)); return [670 + u * 260, 990 + v * 150]; });
    const n = Math.max(1, Math.floor(k * 20));
    return 'M' + pts.slice(0, n + 1).map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(' L');
  };
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={z} fx={B ? 600 : 540} fy={B ? 1235 : 1000}>
        <rect x={-500} y={-500} width={2080} height={3000} fill="url(#cfParedC)" />
        <Ventana id="e2" x={590} y={480} w={400} h={460} k={0.05} t={t} cortina={LIL} />
        <path d="M600 520 L990 520 L760 1300 L80 1300 Z" fill="url(#cfLuzV)" opacity={0.55} />
        <Motas t={t} x={150} y={600} w={700} h={650} n={10} />
        <Reloj x={210} y={640} r={112} min={lerp(234, 240, easeOut(prog(t, t4 - 0.1, t4 + 0.05)))} g={golpe(t, t4, 0.4)} />
        <g>
          <rect x={30} y={900} width={340} height={22} fill="#8A5228" />
          {Array.from({length: 7}, (_, i) => <rect key={i} x={46 + i * 44} y={900 - (110 + rnd(i, 81) * 50)} width={36} height={110 + rnd(i, 81) * 50} rx={5} fill={['#E0703A', LIL, '#5C9A4E', AMB, '#3E6EA8', '#C24F86', CRE][i]} transform={i === 6 ? `rotate(14 ${46 + i * 44} 900)` : undefined} />)}
        </g>
        <ellipse cx={520} cy={900} rx={330} ry={360} fill="url(#cfHalo)" opacity={0.6} />
        {!B ? <Bateria x={520} y={622} n={lerp(0.92, 0.18, ease(prog(t, tB - 0.1, tB + 0.45)))} s={0.78 + golpe(t, tB, 0.3) * 0.06} /> : null}
        <Persona x={520} y={1060} s={0.92} t={t} r={3 * kb} rc={14 * kb + (B ? 6 : 0)} boca={t < tB ? 'feliz' : 'triste'} par={lerp(0.25, 0.62, kb)} ojeras={0.8} mx={0.3} my={0.5} mano={{x: lerp(200, 100, kb), y: lerp(250, -150, kb)}} camisa="#E0703A" />
        <rect x={-500} y={1250} width={2080} height={230} fill="url(#cfMadera)" />
        <rect x={-500} y={1250} width={2080} height={230} fill="#fff" filter="url(#madera)" opacity={0.5} />
        <rect x={-500} y={1480} width={2080} height={900} fill="#5A3218" />
        <rect x={-500} y={1246} width={2080} height={12} fill="#FFE2B0" opacity={0.6} />
        {!B ? <g transform="translate(470 1420) rotate(-6)"><rect x={-110} y={-60} width={220} height={130} rx={8} fill="#FFFDF6" />{[0, 1, 2].map((i) => <line key={i} x1={-86} x2={86} y1={-30 + i * 32} y2={-30 + i * 32} stroke="#9AB4C4" strokeWidth={4} />)}<rect x={60} y={-80} width={14} height={120} rx={6} fill={AMB} transform="rotate(30 67 -20)" /></g> : null}
        <g>
          <path d="M640 1270 L960 1270 L990 1300 L610 1300 Z" fill="#9AA4AE" />
          <g filter="url(#vDuro)"><rect x={650} y={950} width={300} height={315} rx={16} fill="#6A747C" /></g>
          <rect x={664} y={964} width={272} height={250} rx={8} fill="#13204A" />
          {[1, 2, 3].map((i) => <line key={i} x1={672} x2={928} y1={964 + i * 62} y2={964 + i * 62} stroke="#2E3E78" strokeWidth={3} />)}
          <path d={pathC(B ? 1 : curva)} stroke={AMB} strokeWidth={10} fill="none" strokeLinecap="round" strokeLinejoin="round" />
          {B ? <path d={pathC(curva2)} stroke="#FF6B4A" strokeWidth={10} fill="none" strokeLinecap="round" strokeLinejoin="round" transform="translate(0 6)" /> : null}
          {curva > 0.62 ? <circle cx={831} cy={1128} r={14 + golpe(t, tB, 0.4) * 16} fill="#FF6B4A" /> : null}
        </g>
        <Sombra x={240} y={1420} rx={150} ry={22} />
        <Taza x={240} y={1420} s={0.64} t={t} vacia vapor={0} boca={B ? 'o' : 'triste'} brazo={B ? back(prog(t, tH + 0.1, tH + 0.35)) : 0} mx={0.6} my={-0.4} />
        {B ? (
          <g>
            <PlatoVacio x={480} y={1400} s={0.78 * back(prog(t, tH - 0.05, tH + 0.2))} x1={prog(t, tCo, tCo + 0.18)} />
            <Bateria x={470} y={1200} s={0.5 * back(prog(t, tCo + 0.1, tCo + 0.3))} n={lerp(0.9, 0.15, ease(prog(t, tN - 0.2, tN + 0.2)))} />
          </g>
        ) : null}
      </Cam>
      <Vin />
    </g>
  );
};

// Neurona con dendritas
const Neurona: React.FC<{x: number; y: number; s?: number; t: number; boca?: Boca; mx?: number; my?: number}> = ({x, y, s = 1, t, boca = 'feliz', mx = 0, my = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {Array.from({length: 7}, (_, i) => { const a = (i / 7) * Math.PI * 2 + 0.3, w = Math.sin(t * 1.5 + i) * 10; return <path key={i} d={`M0 0 Q${Math.cos(a) * 160 + w} ${Math.sin(a) * 160} ${Math.cos(a + 0.3) * 300} ${Math.sin(a + 0.3) * 300} M${Math.cos(a) * 180} ${Math.sin(a) * 180} q${Math.cos(a - 1) * 60} ${Math.sin(a - 1) * 60} ${Math.cos(a - 0.6) * 110} ${Math.sin(a - 0.6) * 110}`} stroke="#E070A0" strokeWidth={22} fill="none" strokeLinecap="round" />; })}
    <g filter="url(#vBola)"><circle r={124} fill="url(#cfNeur)" /></g>
    <Cara t={t} x={0} y={-8} s={0.62} mx={mx} my={my} boca={boca} />
  </g>
);

// e3 · «Y el café no da energía: tapa tu señal de sueño.»
const EscTeatro: React.FC<E> = ({t, c}) => {
  const tN = c('no'), tE = c('energía'), tT = c('tapa'), tSu = c('sueño');
  const B = t >= tT;
  const on = 1 - ease(prog(t, tSu - 0.05, tSu + 0.15));
  const SX = [250, 440, 630, 820];
  const z = B ? lerp(1.26, 1.2, ease(prog(t, tT, tT + 1.2))) : lerp(1.0, 1.05, ease(prog(t, 0, tT)));
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={z} fx={B ? 560 : 540} fy={B ? 1150 : 1000}>
        <rect x={-500} y={-500} width={2080} height={3000} fill="url(#cfTeatro)" />
        {Array.from({length: 9}, (_, i) => <g key={i} opacity={0.22}><Neurona x={rnd(i, 91) * 1080} y={560 + rnd(i, 92) * 700} s={0.32 + rnd(i, 93) * 0.2} t={t + i} /></g>)}
        {[0, 1].map((l) => <path key={l} d={`M${l ? 1000 : 80} 440 L${l ? 560 : 520} 1460 L${l ? 920 : 160} 1460 Z`} fill="#FFE9B0" opacity={0.09 + 0.05 * on} />)}
        <Neurona x={290} y={860} t={t} s={0.9} boca={on > 0.5 ? (B ? 'o' : 'feliz') : 'triste'} mx={B ? 0.4 : 0.6} my={B ? 0.8 : 0} />
        <g transform="translate(740 840)">
          <rect x={-200} y={-74} width={400} height={148} rx={22} fill="#2A1040" stroke="#D9A85A" strokeWidth={8} />
          {Array.from({length: 14}, (_, i) => { const q = i / 14, px = q < 0.5 ? -180 + q * 2 * 360 : 180 - (q - 0.5) * 2 * 360, py = q < 0.5 ? -56 : 56; return <circle key={i} cx={px} cy={py} r={9} fill={on > 0.5 ? '#FFE08A' : '#4A3A5A'} />; })}
          <Txt x={0} y={26} s={78} c={on > 0.5 ? AMB : '#5A4A6A'}>SUEÑO</Txt>
        </g>
        <rect x={-500} y={1460} width={2080} height={800} fill="#3A1A4A" />
        {Array.from({length: 12}, (_, i) => <line key={i} x1={-500} x2={1580} y1={1470 + i * 26 * (1 + i * 0.2)} y2={1470 + i * 26 * (1 + i * 0.2)} stroke="#5A2E6A" strokeWidth={4} />)}
        {SX.map((x, i) => <g key={i}><Sombra x={x} y={1462} rx={100} ry={16} /><g transform={`translate(${x} 1460)`}><Butaca /></g></g>)}
        {[0, 1, 2, 3].map((i) => {
          const avanza = B ? easeOut(prog(t, tT, tT + 0.3)) * (1 - easeIn(prog(t, tT + 0.45, tT + 0.75))) : prog(t, 0, tT) * 0.4;
          return <Suenito key={i} x={90 + (i % 2) * 70 + avanza * 90} y={1060 + i * 120} s={0.62} t={t} fase={i * 1.4} boca={B && t > tT + 0.4 ? 'o' : 'feliz'} mx={1} my={B ? 0.4 : 0} />;
        })}
        {B ? [0, 1, 2].map((i) => <g key={i} opacity={prog(t, tT + 0.5 + i * 0.1, tT + 0.65 + i * 0.1)}><Txt x={170 + i * 60} y={1000 + i * 120} s={62} c="#FFE08A">?</Txt></g>) : null}
        {SX.map((x, i) => {
          const t0 = tT + 0.05 + i * 0.12, q = easeOut(prog(t, t0, t0 + 0.3));
          if (!B) return <Chispa key={i} x={1000 + i * 30} y={900 + i * 140} s={0.6} t={t} fase={i} anda={0.3} boca="feliz" mx={-1} />;
          return <Chispa key={i} x={lerp(1260, x, q)} y={lerp(1100, 1282, q) - Math.sin(q * Math.PI) * 140} s={0.9} t={t} fase={i} anda={q < 1 ? 1 : 0} boca={q < 1 ? 'feliz' : 'risa'} mx={q < 1 ? -1 : -0.6} r={q < 1 ? -15 : 0} brillo={golpe(t, t0 + 0.3, 0.3)} />;
        })}
        {B ? [0, 1].map((i) => <Chispa key={`x${i}`} x={500 + i * 260} y={1080 + Math.sin(t * 4 + i) * 16} s={0.6} t={t} fase={i + 5} boca="risa" mx={-1} />) : null}
        {t > tN ? (
          <g transform={`translate(540 1110) scale(${back(prog(t, tN - 0.05, tN + 0.2))})`}>
            <rect x={-230} y={-56} width={460} height={112} rx={56} fill="#1A1440" stroke="#5FD068" strokeWidth={8} />
            <rect x={-200} y={-22} width={60} height={44} rx={8} fill="none" stroke="#5FD068" strokeWidth={7} /><rect x={-192} y={-14} width={30} height={28} fill="#5FD068" />
            <Txt x={40} y={18} s={54} c="#fff">ENERGÍA</Txt>
            <path d={`M-220 40 L${lerp(-220, 220, ease(prog(t, tE, tE + 0.2)))} ${lerp(40, -40, ease(prog(t, tE, tE + 0.2)))}`} stroke="#FF4A3A" strokeWidth={20} strokeLinecap="round" />
          </g>
        ) : null}
        <rect x={-500} y={1500} width={2080} height={800} fill="#12062A" opacity={0.35} />
        {Array.from({length: 7}, (_, i) => (
          <g key={`fr${i}`} transform={`translate(${-40 + i * 190} 1830) scale(1.5)`}>
            <rect x={-72} y={-240} width={144} height={200} rx={36} fill="#2A0E44" />
            <rect x={-60} y={-228} width={120} height={20} rx={10} fill="#5A2A8A" opacity={0.6} />
          </g>
        ))}
        {[0, 1].map((l) => <path key={l} d={l ? `M1120 380 L940 380 Q${900 + Math.sin(t) * 10} 1000 960 1700 L1120 1700 Z` : `M-40 380 L140 380 Q${180 + Math.sin(t) * 10} 1000 120 1700 L-40 1700 Z`} fill="url(#cfTelon)" />)}
        <path d="M-40 380 L1120 380 L1120 470 Q960 520 800 470 Q640 520 540 470 Q440 520 280 470 Q120 520 -40 470 Z" fill="#8A1A3E" />
      </Cam>
      <Vin />
    </g>
  );
};

// Butaca del teatro (el receptor del sueño). Origen en el suelo.
const Butaca: React.FC = () => (
  <g>
    <rect x={-60} y={-60} width={14} height={60} fill="#2A1040" /><rect x={46} y={-60} width={14} height={60} fill="#2A1040" />
    <g filter="url(#cfTela)">
      <rect x={-72} y={-240} width={144} height={160} rx={36} fill="url(#cfButaca)" />
      <rect x={-86} y={-108} width={172} height={50} rx={20} fill="#9050D0" />
      <rect x={-98} y={-158} width={28} height={104} rx={12} fill="#5A2A8A" /><rect x={70} y={-158} width={28} height={104} rx={12} fill="#5A2A8A" />
    </g>
    <circle cx={0} cy={-214} r={9} fill="#D9A85A" />
  </g>
);

// e4 · «Pero ¿sigue ahí cuando te acuestas?»
const EscCama: React.FC<E> = ({t, d, c}) => {
  const tS = c('sigue'), tAh = c('ahí'), tA = c('acuestas');
  const gira = ease(prog(t, tS - 0.1, tS + 0.15));
  const manta = lerp(1140, 1078, ease(prog(t, tA - 0.1, tA + 0.22)));
  const reb = (t * 1.6) % 1, choca = reb < 0.25 ? Math.sin((reb / 0.25) * Math.PI) : 0;
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={lerp(1.0, 1.12, ease(prog(t, 0, d)))} fx={540} fy={lerp(990, 1030, ease(prog(t, 0, d)))}>
        <rect x={-500} y={-500} width={2080} height={3000} fill="url(#cfParedN)" />
        {Array.from({length: 40}, (_, i) => <circle key={i} cx={(i % 8) * 150 + (Math.floor(i / 8) % 2) * 75} cy={480 + Math.floor(i / 8) * 130} r={8} fill={LIL} opacity={0.12} />)}
        <Ventana id="e4" x={640} y={470} w={340} h={400} k={1} t={t} cortina="#6A5AB0" />
        <g transform={`translate(${820} ${690}) scale(${0.55 * (1 + choca * 0.15)})`}><Suenito x={0} y={0} t={t} boca={choca > 0.3 ? 'o' : 'triste'} mx={-0.6} my={0.5} /></g>
        <rect x={640} y={470} width={340} height={400} fill="#fff" opacity={0.08} />
        <ellipse cx={540} cy={1000} rx={380} ry={300} fill="url(#cfHaloL)" opacity={0.5} />
        <g filter="url(#vDuro)"><rect x={190} y={880} width={700} height={220} rx={50} fill="#7A4A2A" /></g>
        <rect x={230} y={910} width={620} height={18} rx={9} fill="#A8703F" opacity={0.6} />
        <g filter="url(#cfNube)"><ellipse cx={540} cy={1090} rx={240} ry={88} fill="#F4F0FF" /></g>
        <g transform="translate(540 1046) scale(0.8)"><Cabeza t={t} boca={t < tA ? 'triste' : 'o'} my={-1} mx={t > tAh ? 0.3 : 0} ojeras={0.9} /></g>
        <g filter="url(#cfTela)"><path d={`M150 ${manta + 10} Q540 ${manta - 24} 930 ${manta + 10} L1240 2000 L-160 2000 Z`} fill="url(#cfManta)" /></g>
        {[0, 1, 2, 3].map((i) => <path key={i} d={`M${260 + i * 180} ${manta + 60} Q${240 + i * 200} 1500 ${180 + i * 240} 1900`} stroke="#3A2A80" strokeWidth={8} fill="none" opacity={0.35} />)}
        <path d={`M150 ${manta + 10} Q540 ${manta - 24} 930 ${manta + 10}`} stroke="#D9CCFF" strokeWidth={14} fill="none" opacity={0.7} />
        <g filter="url(#vDuro)"><rect x={30} y={1180} width={290} height={420} rx={14} fill="#5A3A2A" /></g>
        <rect x={60} y={1260} width={230} height={90} rx={10} fill="#7A4A2A" /><circle cx={175} cy={1305} r={10} fill="#D9A85A" />
        <rect x={52} y={1100} width={128} height={78} rx={14} fill="#120E20" stroke="#3A3060" strokeWidth={5} />
        <Txt x={116} y={1154} s={40} c="#FF5A5A">00:00</Txt>
        <Taza x={250} y={1180} s={0.36} t={t} vacia vapor={0.5} boca="o" mx={0.8} my={-0.4} />
        {[[420, 880], [540, 822], [660, 880]].map(([x, y], i) => (
          <Chispa key={i} x={x} y={y + Math.sin(t * 3 + i) * 10} s={0.75 * (1 + golpe(t, tAh, 0.3) * 0.15)} t={t} fase={i * 1.7} boca={t > tAh ? 'risa' : 'feliz'} mx={lerp((540 - x) / 200, 0, gira)} my={lerp(1, 0, gira)} ojos={t > tAh ? 1.3 : 1} brillo={golpe(t, tAh, 0.5)} patas={false} />
        ))}
      </Cam>
      <Vin />
    </g>
  );
};

// e5 · «Un estudio pequeño dio cafeína fuerte seis horas antes de acostarse.»
const COLS = ['#E0703A', '#5C9A4E', LIL, '#3E6EA8', AMB, '#C24F86'];
const EscEstudio: React.FC<E> = ({t, c}) => {
  const tP = c('pequeño'), tCa = c('cafeína'), tFu = c('fuerte'), tS = c('seis'), tH = c('horas'), tA = c('acostarse');
  const lab = (
    <g>
      <rect x={-500} y={-500} width={2080} height={3000} fill="url(#cfLab)" />
      {Array.from({length: 12}, (_, i) => <line key={i} x1={-500} x2={1580} y1={500 + i * 90} y2={500 + i * 90} stroke="#3E7A8A" strokeWidth={2} opacity={0.4} />)}
      {Array.from({length: 14}, (_, i) => <line key={`v${i}`} x1={i * 90} x2={i * 90} y1={500} y2={1560} stroke="#3E7A8A" strokeWidth={2} opacity={0.4} />)}
      <path d="M380 420 L700 420 L1000 1500 L80 1500 Z" fill="#E6FBFF" opacity={0.07} />
    </g>
  );
  if (t < tCa) {
    const figs = Array.from({length: 12}, (_, i) => { const a = (i / 12) * Math.PI * 2 + 0.26; return {i, a, x: 540 + Math.cos(a) * 385, y: 1240 + Math.sin(a) * 170}; });
    const hop = (i: number) => { const q = clamp((t - (tP - 0.12 + i * 0.025)) / 0.4); return Math.sin(q * Math.PI); };
    const fig = (f: {i: number; x: number; y: number}) => <Figura key={f.i} x={f.x} y={f.y} s={0.9} t={t} c={COLS[f.i % 6]} salta={hop(f.i)} fase={f.i * 0.7} boca={hop(f.i) > 0.1 ? 'risa' : 'feliz'} />;
    return (
      <g>
        <LuzDefs /><MisDefs />
        <Cam z={lerp(1.36, 1.26, easeOut(prog(t, 0, 0.6)))} fx={540} fy={1170}>
          {lab}
          <g filter="url(#vDuro)"><rect x={640} y={520} width={360} height={260} rx={14} fill="#F4F8F8" /></g>
          <path d="M680 700 L740 640 L800 680 L860 590 L940 620" stroke="#3E6EA8" strokeWidth={8} fill="none" strokeLinecap="round" />
          <path d="M680 580 h120 M680 610 h80" stroke="#9AA4AE" strokeWidth={8} strokeLinecap="round" />
          {figs.filter((f) => Math.sin(f.a) < 0).map(fig)}
          <Sombra x={540} y={1440} rx={400} ry={40} />
          <rect x={510} y={1250} width={60} height={210} fill="#8A9AA4" />
          <g filter="url(#vDuro)"><ellipse cx={540} cy={1250} rx={370} ry={140} fill="#EEF4F4" /></g>
          <g transform="translate(540 1240) rotate(-8)"><rect x={-70} y={-50} width={140} height={100} rx={8} fill="#C98A55" /><rect x={-56} y={-38} width={112} height={80} fill="#fff" />{[0, 1, 2].map((i) => <line key={i} x1={-44} x2={44} y1={-20 + i * 22} y2={-20 + i * 22} stroke="#9AA4AE" strokeWidth={5} />)}</g>
          {figs.filter((f) => Math.sin(f.a) >= 0).map(fig)}
          <Chip x={540} y={1500} texto="12 adultos" k={prog(t, tP - 0.05, tP + 0.2)} color={AMB} s={1.2} />
        </Cam>
        <Vin />
      </g>
    );
  }
  const R = 290, CX = 540, CY = 980;
  const kArc = ease(prog(t, tS - 0.05, tH + 0.35));
  const pol = (h: number, rr: number) => ({x: CX + Math.sin((h * 30 * Math.PI) / 180) * rr, y: CY - Math.cos((h * 30 * Math.PI) / 180) * rr});
  const pP = pol(5, R + 120), pC = pol(11, R + 110);
  const ent = back(prog(t, tCa - 0.05, tCa + 0.2));
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={lerp(1.08, 1.0, easeOut(prog(t, tCa, tCa + 0.5)))} fx={540} fy={1010}>
        {lab}
        <rect x={-500} y={-500} width={2080} height={3000} fill="#06121A" opacity={0.35} />
        <ellipse cx={CX} cy={CY} rx={460} ry={460} fill="url(#cfHalo)" opacity={0.5} />
        <Reloj x={CX} y={CY} r={R} min={1380} arco={[1020, 1380, kArc]} />
        {kArc > 0 ? (() => { const e = pol(5 + 6 * kArc, R + 34); return <circle cx={e.x} cy={e.y} r={20} fill={AMB} stroke="#2A1710" strokeWidth={5} />; })() : null}
        <g transform={`translate(${pC.x} ${pC.y - golpe(t, tA, 0.4) * 40}) scale(${1 + golpe(t, tA, 0.4) * 0.2})`}>
          <rect x={-70} y={-20} width={140} height={44} rx={12} fill={LIL} /><rect x={-80} y={-60} width={24} height={90} rx={8} fill="#7A4A2A" /><ellipse cx={-36} cy={-26} rx={26} ry={16} fill="#fff" />
          <rect x={-10} y={-36} width={84} height={30} rx={12} fill="url(#cfAzul)" />
        </g>
        <Pastilla x={pP.x} y={pP.y} s={0.62 * ent} r={-30 + Math.sin(t * 3) * 6} t={t} boca="risa" brillo={golpe(t, tFu, 0.5)} />
        <g opacity={prog(t, tS - 0.05, tS + 0.1)} transform={`translate(${CX} ${CY + 150}) scale(${back(prog(t, tS - 0.05, tS + 0.2))})`}>
          <rect x={-100} y={-56} width={200} height={100} rx={50} fill="#2A1710" />
          <Txt x={0} y={20} s={64} c={AMB}>6 h</Txt>
        </g>
        <Figura x={150} y={1560} s={1.6} t={t} c="#E0703A" boca={t > tA ? 'o' : 'feliz'} />
        <g transform="translate(880 1470) rotate(10)"><rect x={-80} y={-110} width={160} height={210} rx={10} fill="#F6EAD3" />{[0, 1, 2, 3].map((i) => <line key={i} x1={-56} x2={56} y1={-70 + i * 40} y2={-70 + i * 40} stroke="#9AA4AE" strokeWidth={6} />)}<rect x={-30} y={-124} width={60} height={26} rx={6} fill="#8A9AA4" /></g>
      </Cam>
      <Vin />
    </g>
  );
};

// e6 · «Resultado: más de una hora menos de sueño.»
const EscMenos: React.FC<E> = ({t, d, c}) => {
  const tM = c('más'), tHo = c('hora'), tMe = c('menos');
  const corta = ease(prog(t, tM, tM + 0.3));
  const manta2 = lerp(600, 380, corta);
  const gx = 160 + 120 + manta2;
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={lerp(1.2, 1.14, ease(prog(t, 0, d)))} fx={lerp(520, 545, ease(prog(t, 0, d)))} fy={1110}>
        <rect x={-500} y={-500} width={2080} height={3000} fill="url(#cfCieloN)" />
        {Array.from({length: 40}, (_, i) => <circle key={i} cx={rnd(i, 101) * 1080} cy={460 + rnd(i, 102) * 1000} r={2 + rnd(i, 103) * 4} fill="#fff" opacity={0.25 + 0.4 * rnd(i, 104)} />)}
        <circle cx={900} cy={560} r={160} fill="url(#cfHaloL)" /><circle cx={900} cy={560} r={64} fill="url(#cfLuna)" /><circle cx={930} cy={540} r={56} fill="#1E1A5A" />
        <path d="M-200 1560 Q200 1440 540 1520 T1300 1480 L1300 2200 L-200 2200 Z" fill="#120E36" />
        <Txt x={120} y={720} s={46} c={CRE} a="start">sin cafeína</Txt>
        <CamaLado x={160} y={860} l={760} manta={600} t={t}>
          <g transform="translate(240 790) rotate(-80)"><Suenito x={0} y={0} s={0.5} t={t} boca="feliz" /></g>
        </CamaLado>
        <Txt x={120} y={1160} s={46} c={CRE} a="start">con cafeína</Txt>
        <CamaLado x={160} y={1300} l={760} manta={manta2} t={t}>
          <g transform="translate(240 1230) rotate(-80)"><Suenito x={0} y={0} s={0.5} t={t} boca="o" fase={2} /></g>
        </CamaLado>
        {corta > 0 ? (
          <g>
            <rect x={gx + 10} y={1236} width={880 - gx - 10} height={70} rx={18} fill="none" stroke={AMB} strokeWidth={6} strokeDasharray="18 12" opacity={corta} />
            <g transform={`translate(${(gx + 880) / 2} 1200)`}>
              <Chispa x={0} y={0} s={0.7 * (1 - prog(t, tMe, tMe + 0.3) * 0.3)} t={t} boca="triste" my={0.6} mx={-0.4} />
            </g>
            <g opacity={prog(t, tHo - 0.05, tHo + 0.1)} transform={`translate(${(gx + 880) / 2} 1080) scale(${back(prog(t, tHo - 0.05, tHo + 0.2))})`}>
              <rect x={-125} y={-60} width={250} height={110} rx={55} fill={AMB} />
              <Txt x={0} y={22} s={66} c="#2A1710">−1 h</Txt>
            </g>
          </g>
        ) : null}
        {t > tM - 0.25 && t < tM + 0.5 ? (
          <g transform={`translate(${gx} 1270) rotate(${-90})`} opacity={1 - prog(t, tM + 0.3, tM + 0.5)}>
            {[-1, 1].map((l) => <g key={l} transform={`rotate(${l * 22 * (1 - corta)})`}><path d={`M0 0 L${l * 14} -150`} stroke="#C8D0D6" strokeWidth={20} strokeLinecap="round" /><circle cx={-l * 30} cy={60} r={32} fill="none" stroke="#E0302A" strokeWidth={14} /></g>)}
          </g>
        ) : null}
        {[[445, 1090], [560, 1070]].map(([x, y], i) => <Suenito key={i} x={x} y={y} s={0.42} t={t} fase={i * 2} boca={t > tMe ? 'triste' : 'o'} mx={0.8} my={0.6} o={prog(t, 0.1 + i * 0.1, 0.3 + i * 0.1)} />)}
        <Fuente x={540} y={1490} texto="Drake 2013 · 12 adultos" k={prog(t, 0.2, 0.5)} />
      </Cam>
      <Vin />
    </g>
  );
};

// e7 · «Pero falta lo escondido: no solo está en el café.»
const EscEstante: React.FC<E> = ({t, c}) => {
  const tEs = c('escondido'), tNo = c('no'), tSo = c('solo');
  const B = t >= tNo;
  const sx = lerp(120, 960, ease(prog(t, 0.05, 1.3))), sy = 820 + Math.sin(t * 2) * 30;
  const ov = 0.2 + 0.5 * ease(prog(t, tEs - 0.1, tEs + 0.15));
  const sale = (i: number) => back(prog(t, tSo - 0.1 + i * 0.1, tSo + 0.15 + i * 0.1));
  const OB = [{x: 270, dx: 1, ox: 90}, {x: 540, dx: -1, ox: 80}, {x: 810, dx: 1, ox: 100}];
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={B ? lerp(1.24, 1.2, ease(prog(t, tNo, tNo + 1))) : lerp(1.0, 1.05, ease(prog(t, 0, tNo)))} fx={540} fy={B ? 990 : 1000}>
        <rect x={-500} y={-500} width={2080} height={3000} fill="url(#cfParedC)" />
        {Array.from({length: 9}, (_, f) => Array.from({length: 12}, (_, i) => <rect key={`${f}-${i}`} x={-100 + i * 110 + (f % 2) * 55} y={540 + f * 110} width={104} height={104} rx={6} fill="#2E7480" stroke="#5FA6AE" strokeWidth={3} opacity={0.8} />))}
        {OB.map((o, i) => (
          <Chispa key={`c${i}`} x={o.x + o.dx * (o.ox - 20 + sale(i) * 70)} y={1000 - 200 - sale(i) * 130} s={0.7} t={t} fase={i} r={o.dx * (20 - sale(i) * 20)} boca={B ? 'risa' : 'feliz'} mx={-o.dx * (B ? 0.2 : 1)} my={0} patas={B} brillo={golpe(t, tSo + i * 0.1, 0.4)} />
        ))}
        <Sombra x={540} y={1006} rx={520} ry={20} />
        <BoteTe x={270} y={1000} s={0.85} t={t} boca={B ? 'o' : 'feliz'} mx={0.5} />
        <LataCola x={540} y={1000} s={0.85} t={t} boca={B ? 'o' : 'feliz'} mx={-0.5} />
        <Choco x={810} y={1000} s={0.85} t={t} boca={B ? 'o' : 'feliz'} mx={-0.5} />
        <g filter="url(#vDuro)"><rect x={20} y={1000} width={1040} height={38} rx={8} fill="#B9773D" /><rect x={20} y={1450} width={1040} height={38} rx={8} fill="#B9773D" /></g>
        <path d="M120 1038 L120 1110 L200 1038 Z M960 1038 L960 1110 L880 1038 Z" fill="#8A5228" />
        <Taza x={230} y={1450 - golpe(t, tNo, 0.45) * 90} s={0.6} t={t} boca={B ? 'o' : 'feliz'} mx={0.7} my={-0.6} vapor={0.6} plato={false} brazo={B ? 1 : 0} sq={golpe(t, tNo + 0.4, 0.2)} />
        {[[560, '#7A4220'], [790, '#C98A55']].map(([x, col], i) => (
          <g key={i} transform={`translate(${x} 1450)`}>
            <rect x={-80} y={-220} width={160} height={220} rx={26} fill="#BFE8FF" opacity={0.3} />
            {Array.from({length: 14}, (_, j) => <ellipse key={j} cx={-56 + (j % 5) * 28} cy={-20 - Math.floor(j / 5) * 34} rx={14} ry={18} fill={col as string} />)}
            <rect x={-86} y={-246} width={172} height={36} rx={10} fill="#E0703A" />
            <rect x={-64} y={-200} width={14} height={170} rx={7} fill="#fff" opacity={0.4} />
          </g>
        ))}
        <mask id="cfMLint"><rect x={-500} y={-500} width={2080} height={3000} fill="#fff" /><circle cx={sx} cy={sy} r={B ? 900 : 300} fill="url(#cfMaskG)" /></mask>
        <rect x={-500} y={-500} width={2080} height={3000} fill="#05040F" opacity={ov} mask="url(#cfMLint)" />
        {!B ? <path d={`M1100 1700 L${sx - 200} ${sy - 120} L${sx + 200} ${sy + 160} Z`} fill="#FFF2C0" opacity={0.1} /> : null}
        {!B ? <g opacity={prog(t, tEs - 0.05, tEs + 0.15)}><Txt x={540} y={620} s={66} c={AMB}>¿quién más?</Txt></g> : null}
      </Cam>
      <Vin />
    </g>
  );
};

// e8 · «Té, cola y chocolate también la traen.»
const EscMerienda: React.FC<E> = ({t, d, c}) => {
  const tTe = c('Té'), tCo = c('cola'), tCh = c('chocolate'), tTa = c('también'), tTr = c('traen');
  const fila = ease(prog(t, tTa - 0.05, tTa + 0.3));
  const IT = [{x: 260, y: 820, t0: tTe, fx: 300}, {x: 560, y: 1150, t0: tCo, fx: 540}, {x: 820, y: 820, t0: tCh, fx: 780}];
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={lerp(1.14, 1.0, easeOut(prog(t, 0, 0.7)))} fx={540} fy={lerp(1040, 1000, ease(prog(t, 0, d)))} rot={lerp(-4, 0, easeOut(prog(t, 0, 0.8)))}>
        <rect x={-500} y={-500} width={2080} height={3000} fill="url(#cfCuadros)" />
        <rect x={-500} y={-500} width={2080} height={3000} fill="#7A3A10" opacity={0.18} />
        <path d="M-300 300 L500 300 L1400 1700 L400 1700 Z" fill="#FFF0C8" opacity={0.22} />
        <Motas t={t} x={100} y={500} w={800} h={1000} n={10} c="#fff" o={0.35} />
        <Reloj x={890} y={570} r={80} min={300} />
        <g transform="translate(260 820)">
          <Sombra x={14} y={20} rx={170} ry={150} o={0.6} />
          <g filter="url(#cfCer)"><circle r={150} fill="url(#cfTaza)" /><circle r={108} fill="#FFFDF6" /></g>
          <rect x={98} y={-22} width={70} height={44} rx={20} fill="#F1DFC2" />
          <circle r={88} fill="#B8641E" /><circle r={88} fill="url(#cfHalo)" opacity={0.4} />
          <g transform={`rotate(${t * 20})`}><circle cx={20} cy={-10} r={34} fill="#F8E36A" /><circle cx={20} cy={-10} r={26} fill="#FFF6B0" />{[0, 1, 2, 3, 4, 5].map((i) => <line key={i} x1={20} y1={-10} x2={20 + Math.cos(i) * 26} y2={-10 + Math.sin(i) * 26} stroke="#F2D040" strokeWidth={3} />)}</g>
          <Vaho t={t} x={0} y={-40} w={100} n={5} alto={260} o={0.4} />
        </g>
        <g transform="translate(560 1150)">
          <Sombra x={16} y={24} rx={150} ry={130} o={0.6} />
          <circle r={124} fill="#DDF3FF" opacity={0.55} stroke="#FFFFFF" strokeWidth={8} />
          <circle r={104} fill="#3A1206" /><circle r={104} fill="#8A3A12" opacity={0.3} />
          {[[-30, -20, 10], [34, 10, -20], [-10, 40, 30]].map(([a, b, rr], i) => <rect key={i} x={a - 30} y={b - 30} width={60} height={60} rx={12} fill="#E6F7FF" opacity={0.85} transform={`rotate(${rr + t * 30 * (i % 2 ? 1 : -1)} ${a} ${b})`} />)}
          {Array.from({length: 10}, (_, i) => { const q = (t * 0.8 + rnd(i, 7)) % 1; return <circle key={i} cx={Math.cos(i * 2.4) * 80 * q} cy={Math.sin(i * 2.4) * 80 * q} r={4 + q * 5} fill="none" stroke="#F5C890" strokeWidth={3} opacity={1 - q} />; })}
          <rect x={40} y={-150} width={18} height={140} rx={9} fill="#FF6B4A" transform="rotate(30)" />
        </g>
        <g transform="translate(820 820) rotate(14)">
          <Sombra x={14} y={20} rx={160} ry={190} o={0.6} />
          <g filter="url(#vDuro)"><rect x={-120} y={-170} width={240} height={340} rx={12} fill="url(#cfChoco)" /></g>
          {Array.from({length: 12}, (_, i) => <rect key={i} x={-108 + (i % 3) * 74} y={-158 + Math.floor(i / 3) * 80} width={66} height={72} rx={8} fill="#6A3A1E" stroke="#4A2410" strokeWidth={4} />)}
          <path d="M-124 60 L124 90 L124 176 L-124 176 Z" fill="#D9B45A" /><path d="M-124 60 L124 90" stroke="#FFF0B0" strokeWidth={6} />
        </g>
        <g transform="translate(190 1300)"><g filter="url(#vMiga)"><circle r={90} fill="#D8994E" /></g>{[[-30, -20], [20, -36], [30, 20], [-20, 34], [0, 0]].map(([a, b], i) => <ellipse key={i} cx={a} cy={b} rx={12} ry={8} fill="#4A2410" />)}</g>
        <g transform="translate(830 1320)"><g filter="url(#cfCer)"><circle r={120} fill="#FFFDF6" /></g>{[0, 1, 2, 3, 4].map((i) => <g key={i} transform={`rotate(${i * 72}) translate(0 -54)`}><path d="M-40 0 A40 40 0 0 1 40 0 Z" fill="#F29A2E" /><path d="M-32 -4 A32 32 0 0 1 32 -4 Z" fill="#FFC060" /></g>)}</g>
        {IT.map((it, i) => {
          const sale = back(prog(t, it.t0 - 0.08, it.t0 + 0.18));
          if (sale <= 0) return null;
          const px = lerp(it.x + 70, it.fx, fila), py = lerp(it.y - 110, 1000, fila);
          return <Chispa key={i} x={px} y={py - Math.sin(fila * Math.PI) * 120} s={0.85 * sale} t={t} fase={i} boca={t > tTr ? 'risa' : 'feliz'} mx={fila > 0.5 ? 0 : -0.5} my={fila > 0.5 ? 0 : 0.6} anda={fila > 0 && fila < 1 ? 1 : 0} brillo={golpe(t, it.t0, 0.4) + golpe(t, tTr, 0.5)} />;
        })}
        {[['té', 260, 1030, 260, 940, tTe], ['cola', 560, 1370, 560, 1280, tCo], ['chocolate', 800, 1060, 810, 980, tCh]].map(([w, x, y, ax, ay, t0], i) => <g key={i} opacity={1 - prog(t, tTa, tTa + 0.2)}><Rot x={x as number} y={y as number} ax={ax as number} ay={ay as number} k={prog(t, (t0 as number) - 0.05, (t0 as number) + 0.2)}>{w as string}</Rot></g>)}
        <Chip x={540} y={760} texto="cafeína" k={prog(t, tTr - 0.1, tTr + 0.1)} color={AMB} s={1.3} />
      </Cam>
      <Vin />
    </g>
  );
};

// e9 · «El café de las cuatro puede ser el desvelo de las doce.»
const LunaOjeras: React.FC<{t: number}> = ({t}) => (
  <g>
    <circle r={110} fill="url(#cfHaloL)" />
    <g filter="url(#vBola)"><circle r={62} fill="url(#cfLuna)" /></g>
    {[-1, 1].map((d) => <path key={d} d={`M${d * 23 - 12} 14 Q${d * 23} 22 ${d * 23 + 12} 14`} stroke="#8A6AC0" strokeWidth={5} fill="none" strokeLinecap="round" />)}
    <Cara t={t} x={0} y={0} s={0.3} boca="triste" my={0.4} />
  </g>
);
const EscDiagonal: React.FC<E> = ({t, d, c}) => {
  const t4 = c('cuatro'), tDe = c('desvelo'), t12 = c('doce');
  const hilo = prog(t, 0.1, 1.2);
  return (
    <g>
      <LuzDefs /><MisDefs />
      <clipPath id="cfIzq"><path d="M-600 -600 L820 -600 L260 2600 L-600 2600 Z" /></clipPath>
      <clipPath id="cfDer"><path d="M820 -600 L1700 -600 L1700 2600 L260 2600 Z" /></clipPath>
      <Cam z={1.05} fx={lerp(470, 610, ease(prog(t, 0.3, d)))} fy={1000}>
        <g clipPath="url(#cfIzq)">
          <rect x={-600} y={-600} width={1600} height={3200} fill="url(#cfParedC)" />
          <Ventana id="e9a" x={40} y={520} w={340} h={360} k={0} t={t} />
          <path d="M40 560 L380 560 L700 1400 L140 1400 Z" fill="url(#cfLuzV)" opacity={0.8} />
          <Reloj x={440} y={640} r={96} min={240} g={golpe(t, t4, 0.4)} />
          <rect x={-600} y={1400} width={1600} height={1200} fill="url(#cfMadera)" />
          <Sombra x={270} y={1404} rx={180} ry={30} />
          <Taza x={270} y={1400} s={0.85} t={t} boca="risa" mx={0.8} my={-0.3} sq={golpe(t, t4, 0.3)} />
          <rect x={-600} y={-600} width={1600} height={3200} fill="#FFE2A8" opacity={golpe(t, t4, 0.6) * 0.35} />
        </g>
        <g clipPath="url(#cfDer)">
          <rect x={0} y={-600} width={1700} height={3200} fill="url(#cfParedN)" />
          <Ventana id="e9b" x={720} y={480} w={320} h={330} k={1} t={t} cortina="#6A5AB0" luna={<LunaOjeras t={t} />} />
          <Reloj x={680} y={890} r={88} min={720} g={golpe(t, t12, 0.4)} marco="#6A5AB0" />
          <g filter="url(#vDuro)"><rect x={560} y={1000} width={560} height={120} rx={40} fill="#7A4A2A" /></g>
          <g filter="url(#cfNube)"><ellipse cx={810} cy={1150} rx={200} ry={70} fill="#F4F0FF" /></g>
          <g transform="translate(810 1112) scale(0.62)"><Cabeza t={t} boca="o" my={-0.6} mx={-0.3} ojeras={1} /></g>
          <g filter="url(#cfTela)"><path d="M560 1186 Q810 1160 1100 1186 L1300 2000 L400 2000 Z" fill="url(#cfManta)" /></g>
          <Chispa x={810} y={990 + Math.sin(t * 4) * 8} s={0.5} t={t} boca={t > tDe ? 'risa' : 'feliz'} brillo={golpe(t, tDe, 0.5)} ojos={t > tDe ? 1.2 : 1} />
          <rect x={0} y={-600} width={1700} height={3200} fill="#C9B2F2" opacity={golpe(t, t12, 0.6) * 0.3} />
        </g>
        <path d="M820 -600 L260 2600" stroke="#FFF6E0" strokeWidth={12} opacity={0.85} />
        <path d={`M300 1060 C380 820 560 760 ${lerp(300, 790, hilo)} ${lerp(1060, 990, hilo)}`} stroke="#fff" strokeWidth={14} fill="none" strokeLinecap="round" strokeDasharray="30 20" strokeDashoffset={-t * 120} opacity={0.75} />
        <g transform={`translate(493 1250) scale(${back(prog(t, tDe - 0.1, tDe + 0.15))})`}>
          <circle r={74} fill="#2A1710" stroke={AMB} strokeWidth={8} />
          <path d="M-36 -16 H36 M-36 16 H36" stroke={AMB} strokeWidth={14} strokeLinecap="round" />
        </g>
      </Cam>
      <Vin />
    </g>
  );
};

// Móvil de mano sin mano (asoma desde abajo)
const MovilChat: React.FC<{x: number; y: number; r?: number; s?: number; env?: number}> = ({x, y, r = 0, s = 1, env = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <g filter="url(#vDuro)"><rect x={-120} y={-220} width={240} height={440} rx={36} fill="#1A1A22" /></g>
    <rect x={-104} y={-200} width={208} height={400} rx={24} fill="#F6EAD3" />
    <rect x={-84} y={-160} width={150} height={70} rx={24} fill="#DCD3C2" />
    <rect x={-60} y={-70} width={150} height={70} rx={24} fill={env > 0 ? '#5FD068' : '#DCD3C2'} />
    <circle cx={50} cy={100} r={42} fill="#3E6EA8" /><path d="M30 80 L76 100 L30 120 L38 100 Z" fill="#fff" />
  </g>
);

// e10 · «Mándaselo a quien toma café a las seis y no duerme.»
const EscEnvia: React.FC<E> = ({t, d, c}) => {
  const tM = c('Mándaselo'), t6 = c('seis'), tDu = c('duerme');
  const vuela = ease(prog(t, tM + 0.02, tM + 0.55)), llega = golpe(t, tM + 0.55, 0.4);
  const sube = back(prog(t, t6 - 0.1, t6 + 0.2));
  const no = ease(prog(t, tDu - 0.15, tDu + 0.15));
  const a = {x: 230, y: 1240}, b = {x: 640, y: 1100};
  const p = {x: lerp(a.x, b.x, vuela), y: lerp(a.y, b.y, vuela) - Math.sin(vuela * Math.PI) * 380};
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={lerp(1.12, 1.18, ease(prog(t, 0, d)))} fx={lerp(520, 560, ease(prog(t, 0, d)))} fy={1080}>
        <rect x={-500} y={-500} width={2080} height={3000} fill="url(#cfParedN)" />
        <rect x={-500} y={-500} width={2080} height={3000} fill="#7A5AB0" opacity={0.25} />
        {Array.from({length: 8}, (_, i) => <rect key={i} x={-60 + i * 160} y={440} width={10} height={1200} fill={LIL} opacity={0.08} />)}
        <circle cx={150} cy={650} r={360} fill="url(#cfHalo)" opacity={0.9} />
        <path d="M90 690 L210 690 L420 1400 L-120 1400 Z" fill="#FFE2A8" opacity={0.12} />
        <rect x={142} y={690} width={16} height={900} fill="#3A2A20" />
        <path d="M70 690 L230 690 L190 580 L110 580 Z" fill="#F2C27A" />
        <g filter="url(#vDuro)"><rect x={420} y={560} width={200} height={150} rx={8} fill="#B9773D" /></g>
        <rect x={436} y={576} width={168} height={118} fill="#2B2766" /><circle cx={560} cy={610} r={18} fill="#FFF0C0" /><path d="M436 694 L500 630 L550 670 L604 620 L604 694 Z" fill="#3E7A6A" />
        <Reloj x={830} y={770} r={95} min={lerp(345, 360, easeOut(prog(t, t6 - 0.12, t6 + 0.05)))} g={golpe(t, t6, 0.4)} />
        <g filter="url(#cfTela)"><rect x={160} y={980} width={800} height={300} rx={70} fill="url(#cfSofa)" /></g>
        <Persona x={570} y={1170} s={0.9} t={t} camisa="#5A7BC8" rayas boca={t < t6 ? 'feliz' : t < tDu ? 'risa' : 'triste'} ojeras={no} par={no * 0.45} mx={t < tM + 0.5 ? -0.8 : 0} my={t < tM + 0.5 ? 0.4 : 0} rc={-4 + sube * 4} mano={{x: lerp(150, 180, sube), y: lerp(170, -40, sube)}} enMano={<Taza x={100} y={95} s={0.5} t={t} boca="feliz" mx={-0.6} plato={false} brazos={false} vapor={0.8} />} />
        <g filter="url(#cfTela)"><rect x={100} y={1260} width={920} height={220} rx={50} fill="url(#cfSofa)" /><rect x={70} y={1100} width={130} height={380} rx={50} fill="#2E6A6E" /><rect x={920} y={1100} width={130} height={380} rx={50} fill="#2E6A6E" /></g>
        <path d={`M300 1300 Q600 ${1260 + Math.sin(t * 1.4) * 6} 860 1300 L900 1560 L260 1560 Z`} fill="url(#cfManta)" />
        <MovilChat x={200} y={1420} r={-14} s={0.95} env={vuela > 0 ? 1 : 0} />
        {vuela > 0 && vuela < 1 ? (
          <g>
            {Array.from({length: 6}, (_, i) => { const q = Math.max(0, vuela - i * 0.05); return <circle key={i} cx={lerp(a.x, b.x, q)} cy={lerp(a.y, b.y, q) - Math.sin(q * Math.PI) * 380} r={14 - i * 2} fill={AMB} opacity={0.7 - i * 0.1} />; })}
            <g transform={`translate(${p.x} ${p.y}) rotate(${-30 + vuela * 60})`}><path d="M-50 -30 L60 0 L-50 30 L-30 0 Z" fill="#fff" stroke="#3E6EA8" strokeWidth={6} strokeLinejoin="round" /></g>
          </g>
        ) : null}
        {llega > 0 ? <g transform={`translate(${b.x} ${b.y})`}>{Array.from({length: 8}, (_, i) => { const an = (i / 8) * Math.PI * 2, r0 = 50 + (1 - llega) * 80; return <line key={i} x1={Math.cos(an) * r0} y1={Math.sin(an) * r0} x2={Math.cos(an) * (r0 + 36)} y2={Math.sin(an) * (r0 + 36)} stroke={AMB} strokeWidth={9} strokeLinecap="round" opacity={llega} />; })}</g> : null}
        {no > 0 ? (
          <g transform={`translate(820 900) scale(${back(no)})`}>
            <circle r={80} fill="#1A1440" opacity={0.6} />
            <Txt x={0} y={44} s={130} c={LIL}>Z</Txt>
            <path d="M-60 60 L60 -60" stroke="#FF4A3A" strokeWidth={18} strokeLinecap="round" />
          </g>
        ) : null}
      </Cam>
      <Vin />
    </g>
  );
};

// Cafetera con carita y piloto
const Cafetera: React.FC<{x: number; y: number; s?: number; t: number; on: number; boca?: Boca}> = ({x, y, s = 1, t, on, boca = 'feliz'}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <Sombra x={0} y={4} rx={170} ry={26} />
    <g filter="url(#vDuro)">
      <rect x={-150} y={-40} width={300} height={40} rx={12} fill="#2E2E36" />
      <rect x={30} y={-420} width={120} height={400} rx={20} fill="#3A3A44" />
      <rect x={-150} y={-440} width={300} height={90} rx={24} fill="#3A3A44" />
    </g>
    <path d="M-120 -330 L20 -330 L30 -60 Q30 -40 10 -40 L-110 -40 Q-130 -40 -130 -60 Z" fill="#BFE8FF" opacity={0.45} />
    <path d="M-124 -200 L26 -200 L30 -60 Q30 -40 10 -40 L-110 -40 Q-130 -40 -130 -60 Z" fill="#4A2410" opacity={0.9} />
    <circle cx={90} cy={-80} r={22} fill={on > 0.5 ? '#FF4A3A' : '#5A2020'} />
    {on > 0.5 ? <circle cx={90} cy={-80} r={40} fill="#FF4A3A" opacity={0.3} /> : null}
    <Cara t={t + 0.4} x={90} y={-290} s={0.38} boca={boca} sep={60} />
  </g>
);

// e11 · «Hoy, último café con horas de margen.»
const EscRegla: React.FC<E> = ({t, d, c}) => {
  const tHoy = c('Hoy'), tU = c('último'), tCa = c('café'), tHo = c('horas'), tMa = c('margen');
  const salto = ease(prog(t, tU - 0.1, tU + 0.3));
  const kArc = ease(prog(t, tHo - 0.1, tMa + 0.3));
  const R = 190, CX = 720, CY = 800;
  const pol = (h: number, rr: number) => ({x: CX + Math.sin((h * 30 * Math.PI) / 180) * rr, y: CY - Math.cos((h * 30 * Math.PI) / 180) * rr});
  const pc = pol(11, R + 74);
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={lerp(1.08, 1.0, easeOut(prog(t, 0, 0.6)))} fx={540} fy={lerp(1010, 990, ease(prog(t, 0, d)))}>
        <Cocina t={t} k={0.12} enc={1400} />
        <g transform="translate(230 690)">
          <g filter="url(#vDuro)"><rect x={-140} y={-150} width={280} height={320} rx={14} fill="#FFFDF6" /></g>
          <rect x={-140} y={-150} width={280} height={80} rx={14} fill="#E0403A" />
          <Txt x={0} y={-94} s={48} c="#fff">HOY</Txt>
          {Array.from({length: 20}, (_, i) => <rect key={i} x={-120 + (i % 5) * 48} y={-56 + Math.floor(i / 5) * 54} width={40} height={44} rx={6} fill={i === 12 ? '#FFE2B0' : '#EFE6D6'} />)}
          {t > tHoy - 0.1 ? <circle cx={-120 + 2 * 48 + 20} cy={-56 + 2 * 54 + 22} r={38} fill="none" stroke="#E0403A" strokeWidth={9} pathLength={1} strokeDasharray={`${ease(prog(t, tHoy - 0.1, tHoy + 0.25))} 1`} transform={`rotate(-90 ${-120 + 2 * 48 + 20} ${-56 + 2 * 54 + 22})`} strokeLinecap="round" /> : null}
        </g>
        <Reloj x={CX} y={CY} r={R} min={900} arco={[900, 1380, kArc]} g={golpe(t, tHo, 0.4)} />
        <g transform={`translate(${pc.x} ${pc.y}) scale(${0.8 + golpe(t, tMa + 0.2, 0.4) * 0.3})`}>
          <rect x={-70} y={-20} width={140} height={44} rx={12} fill={LIL} /><rect x={-80} y={-60} width={24} height={90} rx={8} fill="#7A4A2A" /><ellipse cx={-36} cy={-26} rx={26} ry={16} fill="#fff" />
        </g>
        <g filter="url(#vDuro)"><rect x={40} y={1080} width={420} height={30} rx={8} fill="#B9773D" /></g>
        <path d="M80 1110 L80 1170 L140 1110 Z M420 1110 L420 1170 L360 1110 Z" fill="#8A5228" />
        <Sombra x={lerp(330, 250, salto)} y={lerp(1404, 1082, salto)} rx={100} ry={14} />
        <Taza x={lerp(330, 250, salto)} y={lerp(1400, 1080, salto) - Math.sin(salto * Math.PI) * 160} s={0.6} t={t} boca={salto > 0.95 ? 'risa' : 'feliz'} mx={0.5} my={-0.2} vapor={0.6} sq={golpe(t, tU + 0.3, 0.25)} brazo={salto > 0.95 ? 1 : 0} />
        <Rot x={330} y={1200} ax={260} ay={1110} k={prog(t, tU + 0.2, tU + 0.45)}>último café</Rot>
        <Cafetera x={810} y={1400} s={0.85} t={t} on={t < tCa ? 1 : 0} boca={t < tCa ? 'feliz' : 'o'} />
        {[0, 1, 2].map((i) => {
          const va = ease(prog(t, tHo + i * 0.08, d));
          return <Chispa key={i} x={380 + i * 150 + va * 500} y={1480 + Math.sin(t * 5 + i) * 8} s={0.95} t={t} fase={i} anda={va > 0 ? 1 : 0.3} boca="feliz" mx={-0.8} r={Math.sin(t * 8 + i) * 12} />;
        })}
      </Cam>
      <Vin />
    </g>
  );
};

// Nube de pensamiento
const NubePiensa: React.FC<{x: number; y: number; s?: number; children?: React.ReactNode}> = ({x, y, s = 1, children}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <g filter="url(#cfNube)" fill="#FFFDF6">
      <circle cx={-110} cy={10} r={90} /><circle cx={0} cy={-50} r={110} /><circle cx={120} cy={0} r={90} /><circle cx={40} cy={70} r={90} /><circle cx={-60} cy={80} r={80} />
      <circle cx={-150} cy={200} r={30} /><circle cx={-200} cy={270} r={18} />
    </g>
    {children}
  </g>
);

// e12 · «Son las cuatro, estás fundido y ni recuerdas qué comiste.»
const EscFundido: React.FC<E> = ({t, d, c}) => {
  const t4 = c('cuatro'), tF = c('fundido'), tNi = c('ni'), tRe = c('recuerdas'), tQ = c('qué');
  const B = t >= tNi;
  const cae = ease(prog(t, tF - 0.1, tF + 0.25));
  const borra = ease(prog(t, tRe - 0.1, tQ + 0.4));
  const nQ = Math.floor(lerp(2, 8, prog(t, tNi, d - 0.2)));
  const tach = Math.floor(lerp(1, 6, prog(t, 0.3, d)));
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={B ? lerp(1.38, 1.32, ease(prog(t, tNi, d))) : lerp(1.0, 1.06, ease(prog(t, 0, tNi)))} fx={B ? 720 : 540} fy={B ? 820 : 1000}>
        <rect x={-500} y={-500} width={2080} height={3000} fill="url(#cfParedC)" />
        <path d="M-200 440 L200 440 L900 1340 L300 1340 Z" fill="#FFB25A" opacity={0.22} />
        <Motas t={t} x={0} y={500} w={700} h={800} n={10} />
        <g transform="translate(900 1000)" opacity={0.5}>{[0, 1, 2].map((i) => <rect key={i} x={-60 + i * 50} y={-120 - i * 10} width={40} height={120 + i * 10} rx={6} fill={[LIL, AMB, '#E0703A'][i]} />)}<rect x={-80} y={0} width={180} height={14} fill="#8A5228" /></g>
        <Reloj x={190} y={620} r={105} min={lerp(236, 240, easeOut(prog(t, t4 - 0.1, t4 + 0.05)))} g={golpe(t, t4, 0.4)} />
        <ellipse cx={480} cy={1000} rx={340} ry={360} fill="url(#cfHalo)" opacity={0.45} />
        <Persona x={480} y={1200 + cae * 170} s={1.0} t={t} camisa="#E0703A" rc={lerp(-6, 20, cae)} r={cae * 4} boca="triste" par={lerp(0.45, 0.85, cae)} ojeras={0.9} my={0.6} mano={{x: lerp(40, 210, cae), y: lerp(-262, 120, cae)}} />
        <NubePiensa x={760} y={640} s={lerp(0.9, 1, back(prog(t, 0.1, 0.4)))}>
          <g opacity={1 - borra * 0.75} filter={borra > 0.2 ? 'url(#b8)' : undefined}><Plato x={0} y={10} s={0.42} /></g>
          {Array.from({length: nQ}, (_, i) => <g key={i} transform={`translate(${-130 + rnd(i, 111) * 260} ${-60 + rnd(i, 112) * 150}) rotate(${(rnd(i, 113) - 0.5) * 40})`}><Txt x={0} y={20} s={60 + rnd(i, 114) * 20} c={i % 2 ? '#E0403A' : '#3E2A80'}>?</Txt></g>)}
        </NubePiensa>
        <rect x={-500} y={1330} width={2080} height={80} fill="url(#cfMadera)" />
        <rect x={-500} y={1330} width={2080} height={80} fill="#fff" filter="url(#madera)" opacity={0.5} />
        <rect x={-500} y={1410} width={2080} height={900} fill="#5A3218" />
        <g transform="translate(220 1420) rotate(-8)">
          <rect x={-150} y={-90} width={300} height={190} rx={8} fill="#FFFDF6" />
          {[0, 1, 2, 3, 4].map((i) => <line key={i} x1={-120} x2={120} y1={-60 + i * 34} y2={-60 + i * 34} stroke="#9AB4C4" strokeWidth={4} />)}
          {Array.from({length: tach}, (_, i) => <path key={`t${i}`} d={`M${-110 + (i % 2) * 20} ${-60 + i * 30} q30 -16 60 0 t60 0 t60 0`} stroke="#E0403A" strokeWidth={7} fill="none" strokeLinecap="round" />)}
        </g>
        <g transform="translate(640 1440) rotate(6)"><rect x={-70} y={-120} width={140} height={240} rx={24} fill="#1A1A22" /><circle cx={-30} cy={-80} r={14} fill="#3A3A44" /></g>
        <Taza x={830} y={1470} s={0.5} t={t} vacia vapor={0} boca="triste" mx={-0.6} my={-0.3} />
      </Cam>
      <Vin />
    </g>
  );
};

// e13 · «Con Caluru fotografías el plato, ves calorías y proteína, y dejas de adivinar.»
const EscCaluru: React.FC<E> = ({t, d, c}) => {
  const tFo = c('fotografías'), tCal = c('calorías'), tDe = c('dejas'), tAd = c('adivinar');
  const B = t >= tDe;
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={B ? lerp(1.2, 1.16, ease(prog(t, tDe, d))) : lerp(1.0, 1.04, ease(prog(t, 0, tDe)))} fx={B ? 470 : 540} fy={B ? 1020 : 1000}>
        <rect x={-500} y={-500} width={2080} height={3000} fill="url(#cfParedC)" />
        <rect x={-500} y={-500} width={2080} height={3000} fill="#FFB060" opacity={0.28} />
        <path d="M-200 440 L240 440 L1000 1340 L340 1340 Z" fill="#FFE2A8" opacity={0.32} />
        <Motas t={t} x={0} y={500} w={900} h={800} n={14} o={0.6} />
        <Reloj x={150} y={600} r={92} min={240} />
        <ellipse cx={300} cy={1000} rx={380} ry={420} fill="url(#cfHalo)" opacity={0.9} />
        <ellipse cx={650} cy={1000} rx={480} ry={560} fill="url(#cfHalo)" opacity={0.5 + golpe(t, tCal, 0.6) * 0.4} />
        <rect x={-500} y={1330} width={2080} height={80} fill="url(#cfMadera)" />
        <rect x={-500} y={1410} width={2080} height={900} fill="#6A3A1C" />
        <Plato x={600} y={1520} s={0.8} />
        <Movil x={650} y={1000} s={0.72} id="e13" titulo="Caluru" sub="Foto del plato" brillo={golpe(t, tCal, 0.6)}>
          <PantallaFoto t={t} tFoto={tFo + 0.2} tRes={tCal} plato={<Plato x={0} y={0} s={1.05} />} resultados={[{etiqueta: 'Arroz · 1 taza', valor: '205 kcal'}, {etiqueta: 'Pollo · 100 g', valor: '165 kcal'}, {etiqueta: 'Proteína pollo', valor: '31 g', color: '#7CF0C0'}]} />
        </Movil>
        <Persona x={200} y={1200} s={0.95} t={t} camisa="#E0703A" boca={t < tDe ? 'feliz' : 'risa'} mx={t < tAd ? 1 : 0.3} my={t < tAd ? 0.3 : 0} rc={t < tAd ? 6 : 0} mano={{x: 205, y: 105}} />
        {Array.from({length: 6}, (_, i) => {
          const t0 = tDe + i * 0.08, q = prog(t, t0, t0 + 0.3);
          if (q >= 1) return null;
          const x = 80 + (i % 3) * 120 + Math.sin(t * 2 + i) * 10, y = 760 - Math.floor(i / 3) * 110;
          return <g key={i} transform={`translate(${x} ${y - q * 80}) scale(${1 + q * 0.6})`} opacity={1 - q}><Txt x={0} y={20} s={64} c={i % 2 ? '#E0403A' : '#3E2A80'}>?</Txt></g>;
        })}
        {B ? Array.from({length: 8}, (_, i) => { const an = (i / 8) * Math.PI * 2, k = golpe(t, tAd, 0.5), r0 = 140 + (1 - k) * 80; return <line key={i} x1={200 + Math.cos(an) * r0} y1={980 + Math.sin(an) * r0} x2={200 + Math.cos(an) * (r0 + 40)} y2={980 + Math.sin(an) * (r0 + 40)} stroke={AMB} strokeWidth={9} strokeLinecap="round" opacity={k} />; }) : null}
        <Sombra x={120} y={1486} rx={110} ry={18} />
        <Taza x={120} y={1480} s={0.5} t={t} boca="risa" mx={1} my={-0.5} vapor={0.6} brazo={B ? 1 : 0} />
      </Cam>
      <Vin />
    </g>
  );
};

// e14 · «Si tienes iPhone, comenta APP y te envío Caluru.»
const EscCTA: React.FC<E> = ({t, d, c}) => {
  const tI = c('iPhone'), tCo = c('comenta'), tApp = c('APP'), tEn = c('envío');
  const vuelta = ease(prog(t, d - 0.5, d - 0.12));
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={lerp(lerp(1.1, 1.0, easeOut(prog(t, 0, 0.4))), 1.0, vuelta)} fx={540} fy={lerp(1000, 990, vuelta)}>
        <Cocina t={t} k={lerp(0.5, 0, vuelta)} />
        <Reloj x={850} y={650} r={140} min={240} />
        <ellipse cx={540} cy={1000} rx={560} ry={640} fill="url(#cfHaloL)" opacity={0.8} />
        <g opacity={1 - vuelta}>
          <ComentarioAPP t={t} tCom={tCo} tApp={-1} tEnv={tEn} avatar={<Taza x={0} y={50} s={0.28} t={t} vapor={0} brazos={false} plato={false} />} y={760} s={1 + golpe(t, tApp, 0.3) * 0.06} marco marcoY={1000} tarjetaPos={{x: 560, y: 1160}} tarjetaSub="enlace enviado ✓" />
        </g>
        <Sombra x={lerp(240, 580, vuelta)} y={lerp(1486, 1446, vuelta)} rx={lerp(170, 330, vuelta)} ry={30} />
        <Taza x={lerp(240, 580, vuelta)} y={lerp(1480, 1440, vuelta)} s={lerp(0.95 * back(prog(t, tI - 0.15, tI + 0.15)), 1.5, vuelta)} t={t} boca={t > tApp ? 'risa' : 'feliz'} mx={0.6} my={-0.6} brazo={vuelta > 0 ? 0 : 0.6 + 0.4 * Math.sin(t * 9)} vapor={0.7} />
        {[[160, 1010, 0], [880, 590, 1]].map(([x, y, i]) => <Chispa key={i} x={x} y={y + Math.sin(t * 5 + i) * 10} s={0.7 * back(prog(t, tApp - 0.1 + i * 0.1, tApp + 0.15 + i * 0.1))} o={1 - vuelta} t={t} fase={i * 2} boca="risa" mx={i ? -0.6 : 0.6} brillo={golpe(t, tApp + i * 0.1, 0.4)} />)}
        <Chispa x={lerp(860, 440, vuelta)} y={lerp(1360, 968, vuelta)} s={lerp(0.8, 0.72, vuelta)} t={t} boca="risa" r={Math.sin(t * 8) * 14 * (1 - vuelta)} brillo={golpe(t, tEn, 0.5)} mx={-0.6} />
      </Cam>
      <Vin />
    </g>
  );
};

export const tramos: Tramo[] = [
  {de: 0, a: 0, C: EscGancho},
  {de: 1, a: 1, C: EscTaza},
  {de: 2, a: 2, C: EscBajon},
  {de: 3, a: 3, C: EscTeatro},
  {de: 4, a: 4, C: EscCama},
  {de: 5, a: 5, C: EscEstudio},
  {de: 6, a: 6, C: EscMenos},
  {de: 7, a: 7, C: EscEstante},
  {de: 8, a: 8, C: EscMerienda},
  {de: 9, a: 9, C: EscDiagonal},
  {de: 10, a: 10, C: EscEnvia},
  {de: 11, a: 11, C: EscRegla},
  {de: 12, a: 12, C: EscFundido},
  {de: 13, a: 13, C: EscCaluru},
  {de: 14, a: 14, C: EscCTA},
];
