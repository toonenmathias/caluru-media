// «Para llenar tu vaso de jugo exprimes casi tres naranjas» — reel cine del 08-dic-2026.
// Viaje: de la naranja exprimida (por dentro) a sus gajos, sus bolsitas de jugo y la malla de fibra que el exprimidor deja en el colador.
import React from 'react';
import {Cam, Chip, Estudio, Fuente, K, Txt, Vineta, back, ease, easeIn, easeOut, golpe, lerp, lerpP, prog, rnd} from '../base';
import type {E, P, Tramo} from '../base';
import {CaluCuerpo, HOMBRO_D, brazo} from '../CaluCuerpo';

// ── Degradados propios (prefijo jn) ─────────────────────────────────────────────────────
const JnDefs: React.FC = () => (
  <defs>
    <radialGradient id="jnPiel" cx="36%" cy="30%" r="78%"><stop offset="0" stopColor="#FFD27A" /><stop offset="0.45" stopColor="#FF9F1C" /><stop offset="1" stopColor="#D2600A" /></radialGradient>
    <radialGradient id="jnPulpa" cx="50%" cy="100%" r="110%"><stop offset="0" stopColor="#FFF0B0" /><stop offset="0.45" stopColor="#FFBE3D" /><stop offset="1" stopColor="#F58A0E" /></radialGradient>
    <linearGradient id="jnJugo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFD24A" /><stop offset="1" stopColor="#F2870F" /></linearGradient>
    <radialGradient id="jnPared" cx="40%" cy="25%" r="95%"><stop offset="0" stopColor="#2E7A5A" /><stop offset="0.55" stopColor="#123E2D" /><stop offset="1" stopColor="#04130D" /></radialGradient>
    <linearGradient id="jnMadera" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#C77A3A" /><stop offset="0.15" stopColor="#9A5426" /><stop offset="1" stopColor="#4A230C" /></linearGradient>
    <radialGradient id="jnMicro" cx="50%" cy="45%" r="75%"><stop offset="0" stopColor="#8A4508" /><stop offset="0.6" stopColor="#401B03" /><stop offset="1" stopColor="#140700" /></radialGradient>
    <radialGradient id="jnBolsa" cx="38%" cy="30%" r="80%"><stop offset="0" stopColor="#FFF4C4" /><stop offset="0.45" stopColor="#FFC23A" /><stop offset="1" stopColor="#EE7A0A" /></radialGradient>
    <linearGradient id="jnPlast" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#BFE8D6" /><stop offset="0.45" stopColor="#FFFFFF" /><stop offset="1" stopColor="#9FD3BC" /></linearGradient>
    <linearGradient id="jnCristal" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#fff" stopOpacity="0.28" /><stop offset="0.35" stopColor="#fff" stopOpacity="0.06" /><stop offset="1" stopColor="#fff" stopOpacity="0.2" /></linearGradient>
    <linearGradient id="jnSol" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#FFE7A0" stopOpacity="0.45" /><stop offset="1" stopColor="#FFE7A0" stopOpacity="0" /></linearGradient>
    <linearGradient id="jnPrensa" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0B231A" /><stop offset="0.8" stopColor="#24594A" /><stop offset="0.9" stopColor="#8CCDB3" /><stop offset="1" stopColor="#EAF8F1" /></linearGradient>
    <linearGradient id="jnAmanecer" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFC98A" /><stop offset="1" stopColor="#E9874A" /></linearGradient>
  </defs>
);

// ── Fondo: cocina verde bosque con luz de mañana ────────────────────────────────────────
const Cocina: React.FC<{t: number; enc?: number; ventana?: boolean}> = ({t, enc = 1160, ventana = true}) => (
  <g>
    <rect x={-900} y={-900} width={2880} height={3720} fill="url(#jnPared)" />
    {Array.from({length: 63}, (_, i) => {
      const col = i % 9, fila = Math.floor(i / 9);
      return <rect key={i} x={-260 + col * 180 + (fila % 2 ? 90 : 0)} y={enc - 100 - fila * 96} width={172} height={88} rx={12} fill="#fff" opacity={0.04} />;
    })}
    <g transform="translate(190 660)" opacity={ventana ? 1 : 0}>
      <rect x={-130} y={-170} width={260} height={300} rx={22} fill="#FFE3A3" stroke={K.linea} strokeWidth={12} />
      <circle cx={40} cy={-40} r={60} fill="#FFF6D6" opacity={0.9} />
      <path d="M-130 70 Q-60 30 0 60 Q70 90 130 50 L130 130 L-130 130 Z" fill="#7CC36A" opacity={0.7} />
      <line x1={0} y1={-170} x2={0} y2={130} stroke={K.linea} strokeWidth={12} />
      <line x1={-130} y1={-20} x2={130} y2={-20} stroke={K.linea} strokeWidth={12} />
    </g>
    <path d={`M70 500 L320 500 L${900 + Math.sin(t * 0.8) * 30} ${enc} L${380 + Math.sin(t * 0.8) * 30} ${enc} Z`} fill="url(#jnSol)" opacity={0.55 + Math.sin(t * 1.3) * 0.1} />
    {Array.from({length: 14}, (_, i) => <circle key={i} cx={200 + rnd(i) * 600 + Math.sin(t * 0.7 + i) * 30} cy={540 + ((rnd(i, 2) * 600 + t * 25) % 600)} r={3 + rnd(i, 3) * 4} fill="#FFF2C0" opacity={0.35} />)}
    <rect x={-900} y={enc} width={2880} height={110} fill="url(#jnMadera)" />
    <rect x={-900} y={enc} width={2880} height={16} fill="#E6A766" />
    <rect x={-900} y={enc + 110} width={2880} height={1800} fill="#0A2419" />
    {Array.from({length: 8}, (_, i) => <rect key={i} x={-300 + i * 260} y={enc + 140} width={236} height={500} rx={16} fill="none" stroke="#1F4A37" strokeWidth={8} />)}
  </g>
);

// ── Piezas dibujadas ────────────────────────────────────────────────────────────────────
const GOTA = 'M0 -26 C15 -8 17 10 0 22 C-17 10 -15 -8 0 -26 Z';

// Naranja entera (con cara opcional)
const Naranja: React.FC<{x: number; y: number; s?: number; r?: number; cara?: number; mira?: number}> = ({x, y, s = 1, r = 0, cara = 0, mira = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <ellipse cx={0} cy={98} rx={80} ry={14} fill="#000" opacity={0.25} />
    <circle r={100} fill="url(#jnPiel)" stroke={K.linea} strokeWidth={9} />
    {Array.from({length: 18}, (_, i) => <circle key={i} cx={Math.cos(i * 2.4) * (25 + rnd(i, 3) * 60)} cy={Math.sin(i * 2.4) * (25 + rnd(i, 3) * 60)} r={3.5} fill="#C45A06" opacity={0.45} />)}
    <path d="M-62 -40 Q-50 -72 -14 -80" stroke="#fff" strokeWidth={13} fill="none" strokeLinecap="round" opacity={0.6} />
    <path d="M0 -98 L4 -116" stroke="#5B3A1A" strokeWidth={8} strokeLinecap="round" />
    <path d="M6 -112 C30 -140 66 -136 78 -122 C56 -104 28 -102 6 -112 Z" fill="#3FA34D" stroke={K.linea} strokeWidth={6} strokeLinejoin="round" />
    {cara > 0 ? (
      <g opacity={cara}>
        <ellipse cx={-32} cy={-8} rx={14} ry={18} fill="#fff" stroke={K.linea} strokeWidth={5} />
        <ellipse cx={32} cy={-8} rx={14} ry={18} fill="#fff" stroke={K.linea} strokeWidth={5} />
        <circle cx={-32 + mira * 6} cy={-5} r={7.5} fill={K.linea} />
        <circle cx={32 + mira * 6} cy={-5} r={7.5} fill={K.linea} />
        <path d="M-26 28 Q0 50 26 28" stroke={K.linea} strokeWidth={7} fill="none" strokeLinecap="round" />
        <circle cx={-56} cy={22} r={11} fill="#E9735A" opacity={0.5} /><circle cx={56} cy={22} r={11} fill="#E9735A" opacity={0.5} />
      </g>
    ) : null}
  </g>
);

// Gajo suelto (con su malla a la vista si malla > 0)
const Gajo: React.FC<{x: number; y: number; s?: number; r?: number; malla?: number}> = ({x, y, s = 1, r = 0, malla = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <path d="M-60 12 C-50 -42 50 -42 60 12 C30 -4 -30 -4 -60 12 Z" fill="url(#jnPulpa)" stroke={K.linea} strokeWidth={7} strokeLinejoin="round" />
    <path d="M-56 10 C-30 -3 30 -3 56 10" stroke="#FFF3D6" strokeWidth={8} fill="none" />
    {[-32, -12, 10, 30].map((xx, i) => <path key={i} d={`M${xx * 0.9} ${-3} L${xx * 1.08} ${-24 + Math.abs(xx) * 0.3}`} stroke="#FFE7A0" strokeWidth={4} strokeLinecap="round" opacity={0.9} />)}
    {malla > 0 ? (
      <g opacity={malla}>
        {[-40, -20, 0, 20, 40].map((xx, i) => <path key={i} d={`M${xx - 12} -26 L${xx + 12} 6`} stroke="#FFFDF4" strokeWidth={3.5} strokeLinecap="round" />)}
        {[-40, -20, 0, 20, 40].map((xx, i) => <path key={`b${i}`} d={`M${xx + 12} -26 L${xx - 12} 6`} stroke="#FFFDF4" strokeWidth={3.5} strokeLinecap="round" />)}
      </g>
    ) : null}
  </g>
);

// Vaso de cristal (origen en el fondo del vaso)
const VASO = 'M-118 -380 L-96 -14 Q-94 0 -80 0 L80 0 Q94 0 96 -14 L118 -380 Z';
const Vaso: React.FC<{t: number; lleno: number; s?: number; azucar?: number}> = ({t, lleno, s = 1, azucar = 0}) => {
  const y = -16 - lleno * 340;
  return (
    <g transform={`scale(${s})`}>
      <ellipse cx={0} cy={4} rx={120} ry={16} fill="#000" opacity={0.3} />
      <clipPath id="jnClipVaso"><path d={VASO} /></clipPath>
      <path d={VASO} fill="#0A2018" opacity={0.35} />
      {lleno > 0 ? (
        <g clipPath="url(#jnClipVaso)">
          <path d={`M-130 ${y} Q-65 ${y - 12 * Math.sin(t * 5)} 0 ${y} T130 ${y} L130 10 L-130 10 Z`} fill="url(#jnJugo)" />
          <path d={`M-130 ${y} Q-65 ${y - 12 * Math.sin(t * 5)} 0 ${y} T130 ${y}`} stroke="#FFE7A0" strokeWidth={7} fill="none" />
          {Array.from({length: 14}, (_, i) => {
            const yy = -20 - ((rnd(i, 2) * 340 + t * 40 * (0.5 + rnd(i, 4))) % 340), xx = -90 + rnd(i) * 180;
            return yy > y + 8 ? <ellipse key={i} cx={xx} cy={yy} rx={7} ry={3.5} fill="#FFE29A" opacity={0.7} transform={`rotate(${rnd(i, 6) * 180} ${xx} ${yy})`} /> : null;
          })}
          {azucar > 0 ? Array.from({length: 18}, (_, i) => {
            const yy = -24 - rnd(i, 8) * 330, xx = -85 + rnd(i, 9) * 170, k = 0.5 + 0.5 * Math.sin(t * 9 + i * 1.7);
            if (yy < y + 10) return null;
            return <path key={i} d={`M${xx} ${yy - 12} L${xx + 3} ${yy - 3} L${xx + 12} ${yy} L${xx + 3} ${yy + 3} L${xx} ${yy + 12} L${xx - 3} ${yy + 3} L${xx - 12} ${yy} L${xx - 3} ${yy - 3} Z`} fill="#fff" opacity={azucar * k} />;
          }) : null}
        </g>
      ) : null}
      <path d={VASO} fill="url(#jnCristal)" stroke={K.crema} strokeWidth={10} strokeLinejoin="round" />
      <ellipse cx={0} cy={-380} rx={118} ry={15} fill="none" stroke={K.crema} strokeWidth={8} />
      <rect x={-88} y={-340} width={16} height={290} rx={8} fill="#fff" opacity={0.25} transform="rotate(-3 -80 -200)" />
    </g>
  );
};

// Plato del exprimidor (con el colador y la pulpa que se queda); origen en el centro del borde
const Exprimidor: React.FC<{t: number; pulpa: number; brillo?: number}> = ({t, pulpa, brillo = 0}) => (
  <g>
    <path d="M-250 0 C-244 64 -176 108 -112 120 L112 120 C176 108 244 64 250 0 Z" fill="url(#jnPlast)" stroke={K.linea} strokeWidth={10} strokeLinejoin="round" />
    {Array.from({length: 7}, (_, i) => <ellipse key={i} cx={-132 + i * 44} cy={66 - Math.abs(i - 3) * 4} rx={13} ry={6} fill="#0B2A1E" opacity={0.8} />)}
    <rect x={-104} y={112} width={208} height={18} rx={8} fill="#A9D8C3" stroke={K.linea} strokeWidth={7} />
    <ellipse cx={0} cy={2} rx={246} ry={26} fill="url(#jnJugo)" stroke={K.linea} strokeWidth={8} />
    <ellipse cx={-60 + Math.sin(t * 3) * 20} cy={-2} rx={70} ry={7} fill="#FFE7A0" opacity={0.6} />
    {pulpa > 0 ? (
      <g>
        {brillo > 0 ? <ellipse cx={0} cy={-8} rx={270} ry={50} fill="#FFF6C8" opacity={0.4 * brillo} /> : null}
        {Array.from({length: 16}, (_, i) => {
          const lado = i % 2 ? 1 : -1, xx = lado * (150 + rnd(i, 3) * 80), yy = -8 - rnd(i, 4) * 18 * pulpa;
          return <ellipse key={i} cx={xx} cy={yy} rx={(16 + rnd(i) * 14) * pulpa} ry={(9 + rnd(i, 2) * 6) * pulpa} fill={i % 3 ? '#FFC24A' : '#FFE9B0'} stroke={K.linea} strokeWidth={4} transform={`rotate(${rnd(i, 5) * 60 - 30} ${xx} ${yy})`} />;
        })}
        {Array.from({length: 6}, (_, i) => {
          const lado = i % 2 ? 1 : -1, x0 = lado * (140 + i * 16);
          return <path key={i} d={`M${x0} -6 q${lado * 14} ${-18 * pulpa} ${lado * 34} ${-6 * pulpa} t${lado * 30} ${4 * pulpa}`} stroke="#FFFBEF" strokeWidth={4 + brillo * 4} fill="none" strokeLinecap="round" />;
        })}
      </g>
    ) : null}
  </g>
);

// Cono estriado que gira
const Cono: React.FC<{gira: number}> = ({gira}) => (
  <g>
    <path d="M-130 2 C-112 -60 -38 -198 0 -214 C38 -198 112 -60 130 2 Z" fill="url(#jnPlast)" stroke={K.linea} strokeWidth={10} strokeLinejoin="round" />
    {Array.from({length: 9}, (_, i) => {
      const u = (i / 9 + gira) % 1, xb = Math.sin((u - 0.5) * Math.PI) * 118;
      return <path key={i} d={`M${xb * 0.06} -204 Q${xb * 0.75} -110 ${xb} -4`} stroke="#7FBFA5" strokeWidth={7} fill="none" strokeLinecap="round" opacity={Math.sin(u * Math.PI)} />;
    })}
    <path d="M-40 -160 Q-70 -90 -90 -20" stroke="#fff" strokeWidth={9} fill="none" strokeLinecap="round" opacity={0.6} />
  </g>
);

// Media naranja cortada en vertical (origen en el centro de la cara plana, abajo)
const MediaCorte: React.FC<{t: number}> = ({t}) => (
  <g>
    <path d="M-232 0 A232 232 0 0 1 232 0 Z" fill="url(#jnPiel)" stroke={K.linea} strokeWidth={10} strokeLinejoin="round" />
    {Array.from({length: 12}, (_, i) => {
      const a = Math.PI + ((i / 12 + t * 0.35) % 1) * Math.PI;
      return <circle key={i} cx={Math.cos(a) * 220} cy={Math.sin(a) * 220} r={4} fill="#C45A06" opacity={0.6 * Math.abs(Math.sin(a))} />;
    })}
    <path d="M-208 0 A208 208 0 0 1 208 0 Z" fill="#FFF3D6" />
    <path d="M-190 0 A190 190 0 0 1 190 0 Z" fill="url(#jnPulpa)" />
    {Array.from({length: 8}, (_, k) => Array.from({length: 3}, (_, j) => Array.from({length: j + 1}, (_, i) => {
      const a = Math.PI + (k + (i + 0.5) / (j + 1)) * (Math.PI / 8), r = 72 + j * 46, sc = (0.9 + j * 0.25) * (1 + Math.sin(t * 8 + k * 2 + j + i) * 0.06);
      return (
        <g key={`${k}-${j}-${i}`} transform={`translate(${Math.cos(a) * r} ${Math.sin(a) * r}) rotate(${(a * 180) / Math.PI - 90}) scale(${sc})`}>
          <path d={GOTA} fill="#FFB23A" stroke="#E07A0C" strokeWidth={3} />
          <path d="M-6 -10 Q-8 0 -5 8" stroke="#FFF4C8" strokeWidth={3} fill="none" strokeLinecap="round" opacity={0.8} />
        </g>
      );
    })))}
    {Array.from({length: 7}, (_, k) => { const a = Math.PI + (k + 1) * (Math.PI / 8); return <line key={k} x1={Math.cos(a) * 40} y1={Math.sin(a) * 40} x2={Math.cos(a) * 190} y2={Math.sin(a) * 190} stroke="#FFF3D6" strokeWidth={6} />; })}
    <path d="M-40 0 A40 40 0 0 1 40 0 Z" fill="#FFF3D6" />
    <path d="M-150 -90 Q-110 -150 -40 -172" stroke="#fff" strokeWidth={10} opacity={0.35} fill="none" strokeLinecap="round" />
  </g>
);

// La escena del exprimidor completa (la usan el gancho y el final del bucle)
const Montaje: React.FC<{t: number; lleno: number; aprieta: number; sube: number; pulpa: number; brillo: number; azucar: number}> = ({t, lleno, aprieta, sube, pulpa, brillo, azucar}) => {
  const yJugo = 1500 - 16 - lleno * 340;
  return (
    <g>
      <Cocina t={t} enc={1500} />
      <g transform="translate(470 1500)"><Vaso t={t} lleno={lleno} azucar={azucar} /></g>
      {aprieta > 0.05 ? [-34, 0, 34].map((dx, i) => <rect key={i} x={470 + dx - 5 + Math.sin(t * 20 + i) * 2} y={1128} width={10} height={Math.max(0, yJugo - 1128)} rx={5} fill="url(#jnJugo)" opacity={aprieta} />) : null}
      {aprieta > 0.05 ? Array.from({length: 8}, (_, i) => { const q = (t * 2.2 + rnd(i, 7)) % 1; return <circle key={i} cx={470 + (rnd(i) - 0.5) * 90} cy={lerp(1130, yJugo, q)} r={8} fill="#FFC93C" stroke={K.linea} strokeWidth={3} opacity={aprieta} />; }) : null}
      <g transform="translate(470 1000)"><Exprimidor t={t} pulpa={pulpa} brillo={brillo} /></g>
      <g transform={`translate(${470 + sube * 60} ${988 + Math.sin(t * 11) * 6 * aprieta - sube * 950}) rotate(${Math.sin(t * 7) * 2.5 * aprieta - sube * 30})`}><MediaCorte t={t} /></g>
      <g transform="translate(470 1000)">
        <Cono gira={t * 1.3} />
        {aprieta > 0.05 ? (
          <g opacity={aprieta}>
            {[-1, 1].map((l) => <path key={l} d={`M${l * 30} -160 Q${l * 80} -80 ${l * 118} -6`} stroke="#FFB52E" strokeWidth={13} fill="none" strokeLinecap="round" strokeDasharray="34 26" strokeDashoffset={-t * 220} />)}
            {Array.from({length: 12}, (_, i) => {
              const ph = (t * 1.7 + rnd(i)) % 1, l = i % 2 ? 1 : -1, x0 = l * (40 + rnd(i, 2) * 70), y0 = -170 + rnd(i, 3) * 120;
              return <circle key={i} cx={x0 + l * ph * 150} cy={y0 - ph * 70 + ph * ph * 260} r={9 * (1 - ph * 0.5)} fill="#FFC93C" stroke={K.linea} strokeWidth={3} opacity={1 - ph * 0.6} />;
            })}
          </g>
        ) : null}
      </g>
    </g>
  );
};

// La malla de fibra vista muy de cerca (pantalla completa)
const MallaZoom: React.FC<{t: number; k: number}> = ({t, k}) => {
  if (k <= 0) return null;
  return (
    <g opacity={k}>
      <rect x={-100} y={-100} width={1280} height={2120} fill="url(#jnMicro)" />
      <g transform={`translate(540 960) scale(${lerp(1.7, 1, easeOut(k))}) rotate(${t * 5}) translate(-540 -960)`}>
        {Array.from({length: 9}, (_, i) => (
          <g key={i} transform={`translate(${100 + rnd(i, 3) * 880} ${520 + rnd(i, 4) * 900}) rotate(${rnd(i, 5) * 360}) scale(${3 + rnd(i, 6) * 2})`}>
            <path d={GOTA} fill="url(#jnBolsa)" stroke={K.linea} strokeWidth={2} opacity={0.85} />
          </g>
        ))}
        {Array.from({length: 18}, (_, i) => {
          const v = i % 2 === 0, a = rnd(i, 7) * 1080, b = rnd(i, 8) * 1080, o = Math.sin(t * 2 + i) * 30;
          return <path key={i} d={v ? `M${a} 300 C${a + 200 + o} 800 ${b - 200} 1200 ${b} 1700` : `M-60 ${400 + a} C300 ${380 + a + o} 700 ${500 + b * 0.8} 1140 ${420 + b}`} stroke="#FFFDF4" strokeWidth={10 + rnd(i, 9) * 8} fill="none" strokeLinecap="round" opacity={0.85} />;
        })}
      </g>
    </g>
  );
};

// Bolsita de jugo con su malla de fibra (unidades de GOTA; s = escala)
const Bolsita: React.FC<{t: number; s: number; id: string; malla?: number; rompe?: number; azucar?: number; ap?: number; granos?: boolean; brillo?: number}> = ({t, s, id, malla = 1, rompe = 0, azucar = 0, ap = 0, granos = true, brillo = 0}) => {
  const w = 1 / s;
  const fam = (sg: number) => Array.from({length: 8}, (_, i) => { const y0 = -36 + i * 8.5; return `M${-22 * sg} ${y0} Q0 ${y0 + 5 + Math.sin(t * 2.4 + i) * 1.2} ${22 * sg} ${y0 + 11}`; });
  const lineas = [...fam(1), ...fam(-1)];
  const red = (lado: number) => (
    <g clipPath={`url(#${id}${lado > 0 ? 'R' : 'L'})`}>
      <g transform={`translate(${lado * rompe * 16} ${rompe * 10}) rotate(${lado * rompe * 18})`} opacity={1 - rompe * 0.85}>
        {lineas.map((dd, i) => <path key={i} d={dd} pathLength={1} strokeDasharray={`${malla} 1`} stroke="#FFFDF4" strokeWidth={(5 + brillo * 3) * w} fill="none" strokeLinecap="round" />)}
        <path d={GOTA} pathLength={1} strokeDasharray={`${malla} 1`} fill="none" stroke="#FFFDF4" strokeWidth={(9 + brillo * 4) * w} transform="scale(1.06)" />
      </g>
    </g>
  );
  return (
    <g transform={`scale(${s * (1 + ap * 0.22)} ${s * (1 - ap * 0.3)})`}>
      <clipPath id={id}><path d={GOTA} /></clipPath>
      <clipPath id={`${id}M`}><path d={GOTA} transform="scale(1.14)" /></clipPath>
      <clipPath id={`${id}L`}><rect x={-40} y={-40} width={40} height={80} /></clipPath>
      <clipPath id={`${id}R`}><rect x={0} y={-40} width={40} height={80} /></clipPath>
      <path d={GOTA} fill="url(#jnBolsa)" stroke={K.linea} strokeWidth={8 * w} strokeLinejoin="round" />
      <g clipPath={`url(#${id})`}>
        <path d={`M-22 ${8 + Math.sin(t * 3) * 1.5} Q0 ${4 + Math.cos(t * 3) * 1.5} 22 ${8 + Math.sin(t * 3 + 1) * 1.5} L22 30 L-22 30 Z`} fill="#EE7A0A" opacity={0.35} />
        {granos ? Array.from({length: 10}, (_, i) => {
          const gx = -9 + rnd(i, 11) * 18 + Math.sin(t * 2 + i) * 1.3, gy = -12 + rnd(i, 12) * 26 + Math.cos(t * 1.7 + i) * 1.3;
          return (
            <g key={i} transform={`translate(${gx} ${gy}) rotate(${45 + t * 50 + i * 30})`}>
              {azucar > 0 ? <circle r={3.8} fill="#FFF6C8" opacity={0.6 * azucar} /> : null}
              <rect x={-1.7} y={-1.7} width={3.4} height={3.4} rx={0.6} fill={azucar > 0 ? '#FFFBE6' : '#FFE08A'} stroke="#A85E00" strokeWidth={2.5 * w} />
            </g>
          );
        }) : null}
      </g>
      <path d="M-7 -12 Q-10 -2 -7 8" stroke="#fff" strokeWidth={5 * w} fill="none" strokeLinecap="round" opacity={0.6} />
      {malla > 0 ? <g clipPath={`url(#${id}M)`}>{red(-1)}{red(1)}</g> : null}
    </g>
  );
};

// Cucharita (de té) con su montoncito de azúcar
const Cucharita: React.FC<{llena: number}> = ({llena}) => (
  <g>
    <rect x={30} y={-12} width={210} height={24} rx={12} fill="#D9DEE2" stroke={K.linea} strokeWidth={7} />
    <ellipse cx={0} cy={0} rx={62} ry={40} fill="#E8ECEF" stroke={K.linea} strokeWidth={8} />
    <ellipse cx={-4} cy={4} rx={48} ry={27} fill="#B8C2C9" />
    {llena > 0 ? <path d={`M-50 8 Q0 ${8 - 56 * llena} 50 8 Z`} fill="#fff" stroke="#AEBBC3" strokeWidth={3} /> : null}
    {llena > 0.5 ? [[-18, -6], [6, -14], [20, 0], [-4, 2]].map((p, i) => <rect key={i} x={p[0]} y={p[1]} width={6} height={6} rx={1} fill="#DDE5EA" transform={`rotate(45 ${p[0] + 3} ${p[1] + 3})`} />) : null}
  </g>
);

// Reloj de arena (origen en el cuello)
const RELOJ = 'M-140 -290 Q-140 -100 -18 -12 L-18 12 Q-140 100 -140 290 L140 290 Q140 100 18 12 L18 -12 Q140 -100 140 -290 Z';
const Reloj: React.FC<{t: number; tipo: 'entera' | 'jugo'; arriba: number; flujo: number; malla?: number; id: string}> = ({t, tipo, arriba, flujo, malla = 0, id}) => {
  const nivel = lerp(-16, -262, arriba), pila = 286 - (1 - arriba) * 240;
  return (
    <g>
      <clipPath id={id}><path d={RELOJ} /></clipPath>
      <path d={RELOJ} fill="#06130E" opacity={0.6} />
      <g clipPath={`url(#${id})`}>
        {tipo === 'jugo' ? (
          <g>
            <path d={`M-150 ${nivel} Q-75 ${nivel - 10 * Math.sin(t * 6)} 0 ${nivel} T150 ${nivel} L150 0 L-150 0 Z`} fill="url(#jnJugo)" />
            {Array.from({length: 12}, (_, i) => { const yy = -30 - rnd(i, 3) * 240; return yy > nivel + 8 ? <rect key={i} x={-90 + rnd(i) * 180} y={yy} width={11} height={11} rx={2} fill="#FFFBE6" stroke="#A85E00" strokeWidth={3} transform={`rotate(${45 + t * 60} ${-85 + rnd(i) * 180} ${yy + 5})`} /> : null; })}
          </g>
        ) : (
          <g>
            <rect x={-150} y={nivel} width={300} height={-nivel} fill="#FFE08A" />
            {Array.from({length: 26}, (_, i) => { const yy = nivel + 6 + rnd(i, 4) * (-nivel - 10); return <circle key={i} cx={-120 + rnd(i, 5) * 240} cy={yy} r={4} fill="#D9A520" opacity={0.6} />; })}
            <Gajo x={-58} y={-214} s={0.95} r={-18} malla={malla} />
            <Gajo x={56} y={-222} s={0.95} r={16} malla={malla} />
            <Gajo x={0} y={-160} s={1.05} r={4} malla={malla} />
          </g>
        )}
        {flujo > 0 ? (tipo === 'jugo'
          ? <rect x={-15} y={-14} width={30} height={pila + 60} fill="url(#jnJugo)" />
          : Array.from({length: 4}, (_, i) => { const q = (t * 0.9 + i / 4) % 1; return <rect key={i} x={-6} y={-6 + q * (pila + 40)} width={12} height={12} rx={2} fill="#FFE08A" stroke="#A85E00" strokeWidth={3} />; })) : null}
        <path d={`M-150 300 L-150 ${pila + 60} Q0 ${pila - 40} 150 ${pila + 60} L150 300 Z`} fill={tipo === 'jugo' ? '#F5A623' : '#FFE08A'} stroke="#A85E00" strokeWidth={5} />
      </g>
      <path d={RELOJ} fill="url(#jnCristal)" stroke={K.crema} strokeWidth={10} strokeLinejoin="round" />
      <line x1={-158} y1={-290} x2={-158} y2={290} stroke="#7A3D18" strokeWidth={12} strokeLinecap="round" />
      <line x1={158} y1={-290} x2={158} y2={290} stroke="#7A3D18" strokeWidth={12} strokeLinecap="round" />
      <rect x={-178} y={-326} width={356} height={40} rx={14} fill="url(#jnMadera)" stroke={K.linea} strokeWidth={8} />
      <rect x={-178} y={286} width={356} height={40} rx={14} fill="url(#jnMadera)" stroke={K.linea} strokeWidth={8} />
      {tipo === 'entera' && malla > 0 ? (
        <g opacity={malla}>
          {[-48, -24, 0, 24, 48].map((xx, i) => <line key={i} x1={xx - 22} y1={-60} x2={xx + 22} y2={14} stroke="#FFFDF4" strokeWidth={6} strokeLinecap="round" />)}
          {[-48, -24, 0, 24, 48].map((xx, i) => <line key={`b${i}`} x1={xx + 22} y1={-60} x2={xx - 22} y2={14} stroke="#FFFDF4" strokeWidth={6} strokeLinecap="round" />)}
        </g>
      ) : null}
    </g>
  );
};

// Brote de Caluru
const Brote: React.FC<{c?: string; w?: number}> = ({c = K.crema, w = 10}) => (
  <path d="M0 34 L0 -8 M0 -8 C0 -40 -32 -44 -38 -40 C-36 -14 -16 -4 0 -8 M0 -18 C2 -46 30 -52 38 -48 C36 -24 18 -12 0 -18" stroke={c} strokeWidth={w} fill="none" strokeLinecap="round" strokeLinejoin="round" />
);

// Móvil pequeño en la mano, con la miniatura del reel (la naranja en el exprimidor)
const MovilMini: React.FC<{luz?: number}> = ({luz = 0}) => (
  <g transform="rotate(-6)">
    <rect x={-62} y={-170} width={124} height={228} rx={22} fill={K.linea} />
    <rect x={-52} y={-158} width={104} height={204} rx={14} fill="#123E2D" />
    <path d="M-36 -40 A36 36 0 0 1 36 -40 Z" fill="url(#jnPiel)" stroke={K.linea} strokeWidth={4} />
    <path d="M-28 -40 A28 28 0 0 1 28 -40 Z" fill="url(#jnPulpa)" />
    <path d="M-16 -38 L0 -64 L16 -38 Z" fill="#DFF5EA" stroke={K.linea} strokeWidth={3} />
    <path d="M-40 -38 L40 -38 L28 -20 L-28 -20 Z" fill="#DFF5EA" stroke={K.linea} strokeWidth={3} />
    <rect x={-22} y={-18} width={44} height={54} rx={6} fill="url(#jnJugo)" stroke={K.linea} strokeWidth={3} />
    {luz > 0 ? <rect x={-52} y={-158} width={104} height={204} rx={14} fill="#fff" opacity={0.4 * luz} /> : null}
  </g>
);

// ── e0-e1 · El exprimidor por dentro; la naranja se levanta y la cámara se mete en el colador ──
const EscExprime: React.FC<E> = ({t, d, c}) => {
  const tAz = c('jugo'), tDos = c('tres') - 0.3, tNar = c('naranjas'), tMej = c('mejor'), tCol = c('colador');
  const abre = ease(prog(t, 0.25, 1.5));
  const sube = ease(prog(t, tMej - 0.45, tMej + 0.25));
  const pan = ease(prog(t, tMej - 0.35, tMej + 0.45));
  const bucea = easeIn(prog(t, tMej + 0.25, tCol + 0.3));
  const z = lerp(1.9, 1.45, abre) * lerp(1, 5.5, bucea);
  const fx = lerp(lerp(470, 580, abre), 300, pan), fy = lerp(lerp(900, 1120, abre), 994, pan);
  const lleno = lerp(0.22, 0.86, ease(prog(t, 0, tMej)));
  const brillo = prog(t, tMej - 0.05, tMej + 0.3) * (0.75 + 0.25 * Math.sin(t * 14));
  const micro = ease(prog(t, tCol - 0.15, tCol + 0.35));
  const eq = 1 - pan;
  const anillo = golpe(t, tMej + 0.05, 0.7);
  return (
    <>
      <JnDefs />
      <Cam z={z} fx={fx} fy={fy}>
        <Montaje t={t} lleno={lleno} aprieta={1 - sube} sube={sube} pulpa={lerp(0.45, 1, prog(t, 0, tMej))} brillo={brillo} azucar={prog(t, tAz - 0.05, tAz + 0.3)} />
        {anillo > 0 ? <ellipse cx={300} cy={994} rx={90 + (1 - anillo) * 160} ry={40 + (1 - anillo) * 70} fill="none" stroke="#FFF6C8" strokeWidth={10} opacity={anillo} /> : null}
        <g opacity={eq}>
          {[0, 1, 2].map((i) => {
            const q = prog(t, tDos + i * 0.22, tDos + 0.3 + i * 0.22);
            return q > 0 ? (
              <g key={i}>
                <Naranja x={775 + Math.sin(t * 4 + i) * 3} y={1150 + i * 138 - (1 - easeOut(q)) * 700} s={0.6 * (0.7 + 0.3 * back(q))} r={(1 - q) * 160} />
                {q >= 1 ? <g transform={`translate(775 ${1150 + i * 138}) scale(${back(prog(t, tDos + 0.3 + i * 0.22, tDos + 0.48 + i * 0.22))})`}><circle r={30} fill={K.crema} stroke={K.linea} strokeWidth={6} /><Txt x={0} y={17} s={46} c={K.linea}>{i + 1}</Txt></g> : null}
              </g>
            ) : null;
          })}
          {t > tDos ? (
            <g transform={`translate(650 1288) scale(${0.8 * back(prog(t, tDos, tDos + 0.25))})`}>
              <rect x={-40} y={-26} width={80} height={20} rx={10} fill={K.crema} stroke={K.linea} strokeWidth={6} />
              <rect x={-40} y={8} width={80} height={20} rx={10} fill={K.crema} stroke={K.linea} strokeWidth={6} />
            </g>
          ) : null}
        </g>
      </Cam>
      <Chip x={770} y={915} texto="CASI 3 NARANJAS" k={prog(t, tNar - 0.05, tNar + 0.2) * (1 - prog(t, tMej - 0.3, tMej))} color={K.ambar} s={1.1} />
      <MallaZoom t={t} k={micro} />
      <Vineta />
      <Chip x={540} y={1470} texto="EL COLADOR" k={prog(t, tCol - 0.2, tCol + 0.05)} color={K.crema} />
    </>
  );
};

// Corte transversal de una naranja entera (10 gajos con sus bolsitas)
const CorteNaranja: React.FC<{t: number; marca: number; sel: number}> = ({t, marca, sel}) => {
  const R = 400, sec = (Math.PI * 2) / 10;
  const Pt = (a: number, r: number) => `${(Math.cos(a) * r).toFixed(1)} ${(Math.sin(a) * r).toFixed(1)}`;
  return (
    <g>
      <circle cx={14} cy={30} r={R + 10} fill="#000" opacity={0.35} />
      <circle r={R} fill="url(#jnPiel)" stroke={K.linea} strokeWidth={12} />
      {Array.from({length: 30}, (_, i) => { const a = i * 0.21 + t * 0.05; return <circle key={i} cx={Math.cos(a) * (R - 14)} cy={Math.sin(a) * (R - 14)} r={4} fill="#C45A06" opacity={0.45} />; })}
      <circle r={R - 30} fill="#FFF3D6" />
      {Array.from({length: 10}, (_, k) => {
        const m = -Math.PI / 2 + k * sec, a0 = m - sec / 2 + 0.045, a1 = m + sec / 2 - 0.045, r0 = 52, r1 = R - 50;
        const dd = `M${Pt(a0, r0)} L${Pt(a0, r1)} A${r1} ${r1} 0 0 1 ${Pt(a1, r1)} L${Pt(a1, r0)} Z`;
        return (
          <g key={k}>
            <path d={dd} fill="url(#jnPulpa)" stroke={k === 0 && marca > 0 ? '#FFFDF2' : '#F6DDAE'} strokeWidth={k === 0 ? 6 + marca * 12 : 6} strokeLinejoin="round" />
            {Array.from({length: 5}, (_, j) => Array.from({length: j + 1}, (_, i) => {
              const r = 92 + j * 54, a = m + (i - j / 2) * ((sec * 0.8) / (j + 1)), es = k === 0 && j === 3 && i === 2;
              const sc = (0.8 + j * 0.1) * (1 + Math.sin(t * 6 + k + j * 2 + i) * 0.05) * (es ? 1 + sel * 1.4 : 1);
              return (
                <g key={`${j}-${i}`} transform={`translate(${Math.cos(a) * r} ${Math.sin(a) * r}) rotate(${(a * 180) / Math.PI - 90}) scale(${sc})`}>
                  {es && sel > 0 ? <circle r={36} fill="#FFF6C8" opacity={0.5 * sel} /> : null}
                  <path d={GOTA} fill={es && sel > 0 ? 'url(#jnBolsa)' : '#FFB23A'} stroke={es && sel > 0 ? K.linea : '#E07A0C'} strokeWidth={es && sel > 0 ? 2.5 : 3} />
                  <path d="M-6 -10 Q-8 0 -5 8" stroke="#FFF4C8" strokeWidth={3} fill="none" strokeLinecap="round" opacity={0.8} />
                </g>
              );
            }))}
          </g>
        );
      })}
      <circle r={52} fill="#FFF3D6" stroke="#F0D9A8" strokeWidth={4} />
    </g>
  );
};

// ── e2 · La naranja cortada; la cámara entra en un gajo y una bolsita se enciende ──
const EscGajo: React.FC<E> = ({t, d, c}) => {
  const tGajo = c('gajo'), tBol = c('bolsitas'), tJugo = c('jugo');
  const ent = easeOut(prog(t, 0, 0.45));
  const acerca = ease(prog(t, tGajo - 0.05, tBol + 0.1));
  const z = lerp(0.82, 1.0, ent) * lerp(1, 2.5, acerca) * lerp(1, 1.18, prog(t, tBol + 0.1, d));
  const sel = easeOut(prog(t, tBol - 0.05, tBol + 0.3));
  const marca = prog(t, tGajo - 0.05, tGajo + 0.2) * (1 - prog(t, tBol, tBol + 0.3) * 0.6);
  const gotea = prog(t, tJugo - 0.1, d);
  return (
    <>
      <JnDefs />
      <Cam z={z} fx={lerp(540, 556, acerca)} fy={lerp(980, 730, acerca)} rot={lerp(-25, 0, ent)}>
        <rect x={-1000} y={-1000} width={3080} height={3920} fill="url(#jnMicro)" />
        {Array.from({length: 16}, (_, i) => <circle key={i} cx={rnd(i) * 1080 + Math.sin(t + i) * 20} cy={((rnd(i, 2) * 2000 - t * 60) % 2000 + 2000) % 2000} r={6 + rnd(i, 3) * 10} fill="#FFC93C" opacity={0.18} />)}
        <g transform="translate(540 980)"><CorteNaranja t={t} marca={marca} sel={sel} /></g>
        {gotea > 0 ? [0, 1, 2].map((i) => { const q = (gotea * 2.2 + i * 0.33) % 1; return <circle key={i} cx={556 + (i - 1) * 14} cy={760 + q * 120} r={6 * (1 - q * 0.4)} fill="#FFC93C" stroke={K.linea} strokeWidth={2} opacity={1 - q} />; }) : null}
      </Cam>
      <Vineta />
      <Chip x={540} y={1470} texto="UN GAJO" k={prog(t, tGajo, tGajo + 0.25) * (1 - prog(t, tBol - 0.25, tBol - 0.05))} color={K.crema} />
      <Chip x={540} y={1470} texto="BOLSITAS DE JUGO" k={prog(t, tBol, tBol + 0.25)} color={K.ambar} />
    </>
  );
};

// ── e3 · Al microscopio: una bolsita con su azúcar dentro y la malla de fibra que la envuelve ──
const EscBolsita: React.FC<E> = ({t, d, c}) => {
  const tBol = c('bolsita'), tEnv = c('envuelta'), tFib = c('fibra'), tMal = c('malla');
  const ent = easeOut(prog(t, 0, 0.4));
  const malla = ease(prog(t, tEnv - 0.1, tFib + 0.35));
  const aprieta = golpe(t, tMal, 0.5);
  return (
    <>
      <JnDefs />
      <Cam z={lerp(0.45, 1, ent) * lerp(1, 1.07, prog(t, 0.4, d))} fx={540} fy={960} rot={Math.sin(t * 0.8) * 3}>
        <rect x={-800} y={-800} width={2680} height={3520} fill="url(#jnMicro)" />
        {[[210, 700, 9, 30], [880, 760, 10, -25], [190, 1240, 10, 160], [900, 1210, 9, 200]].map((v, i) => (
          <g key={i} transform={`translate(${v[0] + Math.sin(t + i) * 8} ${v[1]}) rotate(${v[3]}) scale(${v[2]})`} opacity={0.35}>
            <path d={GOTA} fill="url(#jnBolsa)" />
            {malla > 0 ? [-10, 0, 10].map((yy, j) => <path key={j} d={`M-16 ${yy - 6} L16 ${yy + 4}`} stroke="#FFFDF4" strokeWidth={0.8} opacity={malla} />) : null}
          </g>
        ))}
        <g transform={`translate(540 950) scale(${1 - aprieta * 0.05})`}>
          <Bolsita t={t} s={14} id="jnB3" malla={malla} azucar={prog(t, tBol, tBol + 0.4)} brillo={aprieta} />
        </g>
      </Cam>
      <path d="M-100 -100 H1180 V2020 H-100 Z M540 455 A505 505 0 1 0 540 1465 A505 505 0 1 0 540 455 Z" fill="#070300" fillRule="evenodd" />
      <circle cx={540} cy={960} r={505} fill="none" stroke="#5A3A1A" strokeWidth={16} />
      {[0, 1, 2, 3].map((i) => { const a = (i * Math.PI) / 2; return <line key={i} x1={540 + Math.cos(a) * 470} y1={960 + Math.sin(a) * 470} x2={540 + Math.cos(a) * 500} y2={960 + Math.sin(a) * 500} stroke="#C9A070" strokeWidth={6} />; })}
      <Chip x={540} y={1520} texto="UNA BOLSITA" k={prog(t, tBol, tBol + 0.2) * (1 - prog(t, tFib - 0.2, tFib))} color={K.crema} />
      <Chip x={540} y={1520} texto="FIBRA" k={prog(t, tFib, tFib + 0.2) * (1 - prog(t, tMal - 0.15, tMal))} color={K.crema} />
      <Chip x={540} y={1520} texto="UNA MALLA" k={prog(t, tMal, tMal + 0.2)} color={K.menta} />
    </>
  );
};

// ── e4 · El cono baja como una prensa: la malla se rompe y el azúcar sale suelto ──
const EscPrensa: React.FC<E> = ({t, d, c}) => {
  const tExp = c('exprimirla'), tMal = c('malla'), tRom = c('rompe'), tAz = c('azúcar'), tSal = c('sale');
  const py = t < tMal ? lerp(-320, 455, easeIn(prog(t, tExp - 0.15, tMal))) : lerp(455, 545, easeIn(prog(t, tMal, tRom)));
  const ap = ease(prog(t, tMal, tRom + 0.05));
  const rompe = easeOut(prog(t, tRom, tRom + 0.45));
  const sac = golpe(t, tRom, 0.4);
  const az = prog(t, tAz - 0.1, tAz + 0.2);
  const sigue = ease(prog(t, tSal, d));
  const V = [{x: 250, y: 900, s: 8.5}, {x: 540, y: 960, s: 9.5}, {x: 830, y: 900, s: 8.5}];
  return (
    <>
      <JnDefs />
      <Cam z={lerp(1.12, 1, easeOut(prog(t, 0, 0.3))) + sac * 0.04} fx={540 + Math.sin(t * 90) * 14 * sac} fy={lerp(960, 1230, sigue) + Math.cos(t * 70) * 10 * sac}>
        <rect x={-800} y={-800} width={2680} height={3720} fill="url(#jnMicro)" />
        {Array.from({length: 7}, (_, i) => <g key={i} transform={`translate(${80 + i * 160} ${1330 + (i % 2) * 70}) rotate(${i * 50}) scale(5)`} opacity={0.25}><path d={GOTA} fill="url(#jnBolsa)" /></g>)}
        {V.map((v, i) => (
          <g key={i} transform={`translate(${v.x} ${v.y + ap * 34})`}>
            <Bolsita t={t} s={v.s} id={`jnP${i}`} rompe={rompe} azucar={az} ap={ap} granos={t < tSal} brillo={golpe(t, tMal, 0.4)} />
          </g>
        ))}
        {rompe > 0 && rompe < 1 ? V.map((v, j) => Array.from({length: 8}, (_, i) => {
          const a = i * 0.785 + j, r1 = 110 + rompe * 170;
          return <line key={`${j}-${i}`} x1={v.x + Math.cos(a) * r1 * 0.6} y1={v.y + Math.sin(a) * r1 * 0.6} x2={v.x + Math.cos(a) * r1} y2={v.y + Math.sin(a) * r1} stroke="#FFFDF4" strokeWidth={8} strokeLinecap="round" opacity={1 - rompe} />;
        })) : null}
        {t >= tSal ? V.map((v, j) => Array.from({length: 10}, (_, i) => {
          const sx = v.s * 1.22, sy = v.s * 0.7;
          const x0 = v.x + (-9 + rnd(i, 11) * 18) * sx, y0 = v.y + 34 + (-12 + rnd(i, 12) * 26) * sy;
          const u = Math.max(0, t - tSal - rnd(i, 13) * 0.2);
          const x = lerp(x0, 540 + (x0 - 540) * 0.35, Math.min(1, u * 1.6)), y = y0 + u * 260 + u * u * 900;
          return (
            <g key={`${j}-${i}`} transform={`translate(${x} ${y}) rotate(${t * 200 + i * 40})`}>
              <circle r={24} fill="#FFF6C8" opacity={0.3} />
              <rect x={-12} y={-12} width={24} height={24} rx={4} fill="#FFFBE6" stroke="#A85E00" strokeWidth={5} />
            </g>
          );
        })) : null}
        <g transform={`translate(540 ${py})`}>
          <path d="M-560 -900 L560 -900 L560 0 L0 250 L-560 0 Z" fill="url(#jnPrensa)" stroke={K.linea} strokeWidth={10} strokeLinejoin="round" />
          {Array.from({length: 12}, (_, i) => { const xb = -550 + ((i * 100 + t * 140) % 1100); return <line key={i} x1={0} y1={250} x2={xb} y2={0} stroke="#5E9E86" strokeWidth={8} strokeLinecap="round" opacity={0.8} />; })}
          <path d="M-560 0 L0 250 L560 0" fill="none" stroke={K.linea} strokeWidth={10} strokeLinejoin="round" />
          <path d="M-420 40 L-120 176" stroke="#fff" strokeWidth={10} strokeLinecap="round" opacity={0.6} />
        </g>
      </Cam>
      <Vineta />
      {sac > 0.4 ? <rect width={1080} height={1920} fill="#FFF6C8" opacity={(sac - 0.4) * 0.6} /> : null}
      <Chip x={540} y={1480} texto="SE ROMPE" k={prog(t, tRom, tRom + 0.2) * (1 - prog(t, tSal - 0.2, tSal))} color={K.coral} tinta="#fff" />
      <Chip x={540} y={1480} texto="AZÚCAR SUELTO" k={prog(t, tSal, tSal + 0.22)} color={K.ambar} />
    </>
  );
};

// ── e5 · El vaso: cinco cucharaditas que se llenan una a una y la fibra que casi no está ──
const EscVaso: React.FC<E> = ({t, d, c}) => {
  const tVaso = c('vaso'), tCin = c('cinco'), tAz = c('azúcar'), tCasi = c('casi'), tSin = c('sin');
  const ent = easeOut(prog(t, 0, 0.35));
  const t0 = (i: number) => tCin - 0.3 + i * 0.2;
  const llen = (i: number) => ease(prog(t, t0(i), t0(i) + 0.22));
  const n = [0, 1, 2, 3, 4].filter((i) => llen(i) >= 1).length;
  const bote = Math.max(...[0, 1, 2, 3, 4].map((i) => golpe(t, t0(i) + 0.22, 0.2)));
  const fib = lerp(0, 0.04, ease(prog(t, tCasi, tSin)));
  const alarma = golpe(t, tSin + 0.1, 0.6);
  return (
    <>
      <JnDefs />
      <Cam z={lerp(1.15, 1, ent) * lerp(1, 1.04, prog(t, 0.35, d))} fx={540} fy={980}>
        <Cocina t={t} enc={1500} ventana={false} />
        <g transform={`translate(330 1500) scale(${back(prog(t, tVaso - 0.25, tVaso + 0.1))})`}><Vaso t={t} lleno={0.88} s={1.15} azucar={prog(t, tAz - 0.1, tAz + 0.3)} /></g>
        {n > 0 ? (
          <g transform={`translate(330 ${880}) scale(${1 + bote * 0.18})`}>
            <Txt x={0} y={0} s={180} c={K.ambar}>{n}</Txt>
            <Txt x={0} y={66} s={44} c={K.crema} w={700}>cucharaditas</Txt>
          </g>
        ) : null}
        {[0, 1, 2, 3, 4].map((i) => {
          const y = 620 + i * 130, q = prog(t, t0(i) - 0.25, t0(i));
          return (
            <g key={i}>
              <g transform={`translate(${640 + (1 - back(prog(t, 0.15 + i * 0.07, 0.45 + i * 0.07))) * 500} ${y}) scale(1.1) rotate(${golpe(t, t0(i) + 0.22, 0.25) * 6})`}><Cucharita llena={llen(i)} /></g>
              {q > 0 && llen(i) < 1 ? Array.from({length: 7}, (_, j) => <rect key={j} x={650 + (rnd(j, i) - 0.5) * 40} y={y - 200 + ((j * 0.14 + (t - t0(i) + 0.25) * 2.4) % 1) * 190} width={9} height={9} rx={2} fill="#fff" stroke="#AEBBC3" strokeWidth={2} />) : null}
            </g>
          );
        })}
        <Chip x={680} y={1260} texto="21 g" k={prog(t, tAz, tAz + 0.25)} color={K.ambar} s={1.3} />
        <Fuente x={680} y={1340} texto="USDA" k={prog(t, tAz + 0.15, tAz + 0.4)} />
        {t > tCasi - 0.3 ? (
          <g transform={`translate(0 ${(1 - easeOut(prog(t, tCasi - 0.3, tCasi))) * 120})`} opacity={prog(t, tCasi - 0.3, tCasi)}>
            <Txt x={500} y={1405} s={44} c={K.crema} a="start">FIBRA</Txt>
            <rect x={500} y={1424} width={400} height={44} rx={22} fill="#06130E" stroke={alarma > 0 ? K.coral : K.crema} strokeWidth={6 + alarma * 6} />
            <rect x={506} y={1430} width={Math.max(12, 388 * fib)} height={32} rx={16} fill={K.menta} />
          </g>
        ) : null}
        <Chip x={700} y={1520} texto="CASI NADA" k={prog(t, tSin, tSin + 0.22)} color={K.coral} tinta="#fff" />
      </Cam>
      <Vineta />
    </>
  );
};

// ── e6 · Dos relojes de arena: entera (la malla frena el azúcar) frente a jugo (cae de golpe) ──
const EscRelojes: React.FC<E> = ({t, d, c}) => {
  const tCom = c('comes'), tEnt = c('entera'), tMal = c('malla'), tSue = c('suelta'), tDes = c('despacio');
  const ent = easeOut(prog(t, 0, 0.35));
  const arribaL = 1 - 0.24 * prog(t, tSue, d + 0.4);
  const arribaR = 1 - ease(prog(t, tSue, tSue + 0.8));
  const mallaL = prog(t, tMal - 0.15, tMal + 0.2) * (0.8 + 0.2 * Math.sin(t * 10));
  return (
    <>
      <JnDefs />
      <Cam z={lerp(1.15, 1, ent) * lerp(1, 1.05, prog(t, 0.35, d))} fx={lerp(540, 480, ease(prog(t, tDes - 0.3, tDes + 0.3)))} fy={960}>
        <Estudio t={t} />
        <g transform={`translate(320 980) scale(${0.9 * back(prog(t, tCom - 0.35, tCom))})`}>
          <Reloj t={t} tipo="entera" arriba={arribaL} flujo={t > tSue ? 1 : 0} malla={mallaL} id="jnRL" />
        </g>
        <g transform={`translate(760 980) scale(${0.9 * back(prog(t, tCom - 0.2, tCom + 0.15))})`} opacity={lerp(1, 0.75, prog(t, tDes - 0.2, tDes + 0.2))}>
          <Reloj t={t} tipo="jugo" arriba={arribaR} flujo={t > tSue && arribaR > 0.02 ? 1 : 0} id="jnRR" />
        </g>
        {t > tEnt - 0.1 ? <ellipse cx={320} cy={980} rx={230} ry={360} fill="none" stroke={K.menta} strokeWidth={8} opacity={0.5 * prog(t, tEnt - 0.1, tEnt + 0.2)} strokeDasharray="30 20" strokeDashoffset={t * 60} /> : null}
        <Chip x={320} y={1380} texto="ENTERA" k={prog(t, tEnt - 0.05, tEnt + 0.2)} color={K.menta} />
        <Chip x={760} y={1380} texto="JUGO" k={prog(t, tEnt + 0.1, tEnt + 0.35)} color={K.ambar} />
        <Chip x={330} y={575} texto="MÁS DESPACIO" k={prog(t, tDes - 0.1, tDes + 0.15)} color={K.menta} s={1.1} />
      </Cam>
      <Vineta />
    </>
  );
};

// ── e7 · No es la naranja: es el exprimidor, que le quita la malla y la deja en el colador ──
const EscGiro: React.FC<E> = ({t, d, c}) => {
  const tNo = c('No'), tNar = c('naranja'), tEs = c('es', 1), tQui = c('quita'), tExp = c('exprimidor');
  const pan = ease(prog(t, tEs - 0.25, tEs + 0.35));
  const z = lerp(lerp(1.8, 1.6, easeOut(prog(t, 0, 0.35))), 1.35, pan) * lerp(1, 1.06, prog(t, tEs, d));
  const saca = prog(t, tQui - 0.1, tQui + 0.6);
  const foco = prog(t, tExp - 0.2, tExp + 0.1);
  return (
    <>
      <JnDefs />
      <Cam z={z} fx={lerp(330, 680, pan)} fy={lerp(1120, 1060, pan)}>
        <Cocina t={t} enc={1320} />
        {foco > 0 ? <path d="M640 380 L800 380 L960 1330 L480 1330 Z" fill="#FFF6C8" opacity={0.16 * foco} /> : null}
        <g transform="translate(300 1222)">
          {t > tNar ? <circle r={150 + Math.sin(t * 6) * 6} fill={K.menta} opacity={0.18 * prog(t, tNar, tNar + 0.2)} /> : null}
          <Naranja x={0} y={0} s={1} cara={1} r={Math.sin(t * 3) * 4} mira={lerp(0, 1, pan)} />
          {t > tNar ? (
            <g transform={`translate(96 -96) scale(${back(prog(t, tNar, tNar + 0.25))})`}>
              <circle r={36} fill={K.menta} stroke={K.linea} strokeWidth={6} />
              <path d="M-15 0 L-4 12 L16 -12" stroke={K.linea} strokeWidth={8} fill="none" strokeLinecap="round" strokeLinejoin="round" />
            </g>
          ) : null}
        </g>
        <g transform="translate(720 1320)"><Vaso t={t} lleno={0.7} s={0.75} /></g>
        <g transform="translate(720 945) scale(0.75)"><Exprimidor t={t} pulpa={lerp(0.5, 1.25, saca)} brillo={foco} /></g>
        <g transform={`translate(720 ${937 + Math.sin(t * 11) * 5}) scale(0.75) rotate(${Math.sin(t * 7) * 3})`}><MediaCorte t={t} /></g>
        <g transform="translate(720 945) scale(0.75)"><Cono gira={t * (1.3 + saca * 3)} /></g>
        {saca > 0 && saca < 1 ? Array.from({length: 6}, (_, i) => {
          const q = prog(saca, i * 0.08, 0.6 + i * 0.08), lado = i % 2 ? 1 : -1;
          const p = lerpP({x: 720 + lado * 30, y: 860}, {x: 720 + lado * (130 + i * 12), y: 935}, ease(q));
          return q > 0 && q < 1 ? (
            <g key={i} transform={`translate(${p.x} ${p.y - Math.sin(q * Math.PI) * 120}) rotate(${q * 300 * lado}) scale(${1.4 - q * 0.6})`}>
              {[-12, 0, 12].map((o, j) => <line key={j} x1={o - 8} y1={-16} x2={o + 8} y2={16} stroke="#FFFDF4" strokeWidth={4} strokeLinecap="round" />)}
              {[-12, 0, 12].map((o, j) => <line key={`b${j}`} x1={o + 8} y1={-16} x2={o - 8} y2={16} stroke="#FFFDF4" strokeWidth={4} strokeLinecap="round" />)}
            </g>
          ) : null;
        }) : null}
        <Chip x={590} y={1060} texto="FIBRA" k={prog(t, tQui + 0.3, tQui + 0.5)} color={K.crema} s={0.75} />
      </Cam>
      <Vineta />
      <Chip x={540} y={500} texto="NO ES LA NARANJA" k={prog(t, tNo - 0.05, tNo + 0.2) * (1 - prog(t, tEs - 0.1, tEs + 0.1))} color={K.crema} s={1.15} />
      <Chip x={540} y={500} texto="ES EL EXPRIMIDOR" k={prog(t, tExp - 0.3, tExp - 0.05)} color={K.coral} tinta="#fff" s={1.15} />
    </>
  );
};

// ── e8 · Mándaselo: el reel sale del móvil de Calu y llega a la cocina de quien te hacía el jugo ──
const EscEnvia: React.FC<E> = ({t, d, c, f}) => {
  const tMan = c('Mándaselo'), tJug = c('jugo'), tMa = c('mañana');
  const vuela = ease(prog(t, tMan + 0.05, tJug));
  const llega = prog(t, tJug - 0.05, tJug + 0.2);
  const ini: P = {x: 480, y: 990}, fin: P = {x: 800, y: 1110};
  const p = lerpP(ini, fin, vuela);
  const tiembla = t > tJug ? Math.sin(t * 50) * 4 * (1 - prog(t, tJug, tJug + 0.6)) : 0;
  return (
    <>
      <JnDefs />
      <Cam z={lerp(1.15, 1, easeOut(prog(t, 0, 0.3))) * lerp(1, 1.05, prog(t, 0.3, d))} fx={540} fy={960}>
        <Cocina t={t} enc={1300} />
        <g transform="translate(765 940)">
          <clipPath id="jnVent"><rect x={-155} y={-300} width={310} height={600} rx={30} /></clipPath>
          <g clipPath="url(#jnVent)">
            <rect x={-160} y={-310} width={320} height={620} fill="url(#jnAmanecer)" />
            <circle cx={70} cy={-200} r={70} fill="#FFF4D0" opacity={0.8} />
            <path d="M40 -160 L40 -150" stroke={K.linea} strokeWidth={6} />
            <path d="M40 -150 C10 -150 0 -110 10 -60 L70 -60 C80 -110 70 -150 40 -150 Z" fill={K.coral} stroke={K.linea} strokeWidth={6} strokeLinejoin="round" transform="translate(0 30)" />
            <rect x={22} y={-20} width={36} height={24} rx={6} fill="#FFB199" stroke={K.linea} strokeWidth={4} />
            <rect x={-160} y={160} width={320} height={160} fill="url(#jnMadera)" />
            <g transform="translate(-80 150)">
              <path d="M-34 -60 L34 -60 L28 0 Q26 10 16 10 L-16 10 Q-26 10 -28 0 Z" fill={K.crema} stroke={K.linea} strokeWidth={6} strokeLinejoin="round" />
              <path d="M34 -46 Q60 -40 50 -16 Q44 -4 30 -10" stroke={K.linea} strokeWidth={6} fill="none" />
              {[0, 1, 2].map((i) => <path key={i} d={`M${-14 + i * 14} -74 q-10 -20 0 -36 q10 -16 0 -32`} stroke="#fff" strokeWidth={5} fill="none" strokeLinecap="round" opacity={0.5 + 0.4 * Math.sin(t * 4 + i)} transform={`translate(0 ${-((t * 30 + i * 10) % 20)})`} />)}
            </g>
            <g transform={`translate(${35 + tiembla} 168) rotate(-4)`}>
              <rect x={-60} y={-22} width={120} height={36} rx={10} fill={K.linea} />
              <rect x={-52} y={-17} width={104} height={26} rx={6} fill={llega > 0 ? K.ambar : '#2A3A33'} opacity={0.5 + llega * 0.5} />
            </g>
          </g>
          <rect x={-155} y={-300} width={310} height={600} rx={30} fill="none" stroke={K.linea} strokeWidth={14} />
          <rect x={-155} y={-300} width={310} height={600} rx={30} fill="none" stroke={K.crema} strokeWidth={5} opacity={0.6} />
        </g>
        {t > tJug ? [0, 1, 2].map((i) => <path key={i} d="M0 0 q14 -10 0 -24" transform={`translate(${880 + i * 12} ${1075 - i * 4}) scale(${1 + i * 0.3})`} stroke={K.ambar} strokeWidth={5} fill="none" strokeLinecap="round" opacity={0.6 + 0.4 * Math.sin(t * 20 + i)} />) : null}
        <g transform="translate(280 1560) scale(0.92)">
          <CaluCuerpo frame={f} manoD={{x: 205, y: -590 - golpe(t, tMan, 0.3) * 50}} manoI={{x: -190 + Math.sin(t * 9) * 24, y: -700 + Math.cos(t * 9) * 14}} boca="feliz" cejas={0.4} mira={{x: 0.9, y: -0.1}} cabeza={4} enManoD={<MovilMini luz={golpe(t, tMan, 0.4)} />} />
        </g>
        {vuela > 0 && vuela < 1 ? Array.from({length: 6}, (_, i) => {
          const q = Math.max(0, vuela - i * 0.06), pp = lerpP(ini, fin, q);
          return <circle key={i} cx={pp.x} cy={pp.y - Math.sin(q * Math.PI) * 320} r={12 - i * 1.5} fill={K.ambar} opacity={0.6 - i * 0.08} />;
        }) : null}
        {vuela > 0 && llega < 1 ? (
          <g transform={`translate(${p.x} ${p.y - Math.sin(vuela * Math.PI) * 320}) rotate(${Math.sin(vuela * Math.PI) * -14}) scale(${lerp(0.9, 0.35, vuela)})`} opacity={1 - llega}>
            <MovilMini />
          </g>
        ) : null}
        {t > tMa - 0.1 ? (
          <g transform={`translate(800 ${1000 - prog(t, tMa - 0.1, d) * 60}) scale(${back(prog(t, tMa - 0.1, tMa + 0.15))})`}>
            <path d="M0 22 C-40 -6 -38 -40 -16 -42 C-6 -42 0 -34 0 -28 C0 -34 6 -42 16 -42 C38 -40 40 -6 0 22 Z" fill={K.coral} stroke={K.linea} strokeWidth={6} strokeLinejoin="round" />
          </g>
        ) : null}
      </Cam>
      <Vineta />
      <Chip x={540} y={540} texto="JUGO CADA MAÑANA" k={prog(t, tJug - 0.15, tJug + 0.1)} color={K.ambar} />
    </>
  );
};

// ── e9 · La regla: Calu se come la naranja en gajos; la lupa enseña que la malla sigue ahí ──
const EscGajos: React.FC<E> = ({t, d, c, f}) => {
  const tCom = c('cómetela'), tGaj = c('gajos'), tSab = c('sabor'), tMal = c('malla');
  const abre = ease(prog(t, tCom - 0.2, tGaj - 0.1));
  const PLATO: P = {x: 660, y: 1128};
  const reposo: P = {x: 190, y: -440}, boca: P = {x: 40, y: -772};
  const ciclo = (t0: number) => ease(prog(t, t0, t0 + 0.35)) * (1 - ease(prog(t, t0 + 0.65, t0 + 0.95)));
  const b1 = tGaj - 0.05, b2 = tSab - 0.25;
  const k = Math.max(ciclo(b1), ciclo(b2));
  const mano = lerpP(reposo, boca, k);
  const codo = lerpP(brazo(HOMBRO_D, reposo, 1).E, {x: 215, y: -600}, k);
  const mordido = (t0: number) => prog(t, t0 + 0.38, t0 + 0.5) * 0.45;
  const enMano = t > b1 && t < b1 + 0.95 ? mordido(b1) : t > b2 && t < b2 + 0.95 ? mordido(b2) : -1;
  const lupa = prog(t, tMal - 0.3, tMal);
  const ang = [200, 250, 290, 340, 20, 70, 120, 160];
  return (
    <>
      <JnDefs />
      <Cam z={lerp(1.55, 1.35, easeOut(prog(t, 0, 0.3))) * lerp(1, 1.05, prog(t, 0.3, d))} fx={lerp(560, 600, prog(t, 0, d))} fy={1040}>
        <Cocina t={t} enc={1135} />
        <g transform="translate(470 1560)">
          <CaluCuerpo frame={f} manoD={mano} codoD={codo} manoI={{x: -150, y: -432}} cabeza={k > 0.5 ? -3 : 6} boca={k > 0.7 ? 'o' : 'feliz'} ojos={k > 0.8 ? 'cerrados' : 'abiertos'} cejas={0.3} mira={{x: 0.8, y: 0.7}}
            enManoD={enMano >= 0 ? <g transform={`rotate(-70) scale(${0.62 * (1 - enMano)})`}><Gajo x={0} y={0} /></g> : undefined} />
        </g>
        <rect x={-900} y={1135} width={2880} height={110} fill="url(#jnMadera)" />
        <rect x={-900} y={1135} width={2880} height={16} fill="#E6A766" />
        <rect x={-900} y={1245} width={2880} height={900} fill="#0A2419" />
        <ellipse cx={PLATO.x} cy={PLATO.y + 6} rx={236} ry={54} fill="#000" opacity={0.25} />
        <ellipse cx={PLATO.x} cy={PLATO.y} rx={230} ry={50} fill={K.crema} stroke={K.linea} strokeWidth={8} />
        <ellipse cx={PLATO.x} cy={PLATO.y - 2} rx={160} ry={30} fill="#E6DECA" />
        {abre < 1 ? (
          <g>
            <g transform={`translate(${PLATO.x - abre * 120} ${PLATO.y - 70 + abre * 40}) rotate(${-abre * 60})`} opacity={1 - abre}><path d="M0 -70 A70 70 0 0 0 0 70 Z" fill="url(#jnPiel)" stroke={K.linea} strokeWidth={7} /></g>
            <g transform={`translate(${PLATO.x + abre * 120} ${PLATO.y - 70 + abre * 40}) rotate(${abre * 60})`} opacity={1 - abre}><path d="M0 -70 A70 70 0 0 1 0 70 Z" fill="url(#jnPiel)" stroke={K.linea} strokeWidth={7} /></g>
          </g>
        ) : null}
        {ang.map((a, i) => {
          const fuera = (i === 0 && t > b1 + 0.1) || (i === 1 && t > b2 + 0.1);
          if (fuera || abre <= 0) return null;
          const r = lerp(10, 92, abre), rad = (a * Math.PI) / 180;
          return <Gajo key={i} x={PLATO.x + Math.cos(rad) * r * 1.2} y={PLATO.y - 30 + Math.sin(rad) * r * 0.32} s={0.8 * lerp(0.6, 1, abre)} r={a * 0.15 - 10} malla={lupa * 0.4} />;
        })}
        {abre > 0 && abre < 1 ? <path d={`M${PLATO.x - 60} ${PLATO.y - 80} q${30} ${-60 * abre} ${80} ${-20} t${60} ${40 * abre}`} stroke={K.ambar} strokeWidth={14} fill="none" strokeLinecap="round" opacity={1 - abre} /> : null}
        {lupa > 0 ? (
          <g transform={`translate(700 1300) scale(${back(lupa)}) rotate(${Math.sin(t * 3) * 4})`}>
            <path d="M0 -125 L-40 -190" stroke="#FFF6C8" strokeWidth={6} strokeDasharray="12 10" opacity={0.7} />
            <line x1={-90} y1={90} x2={-160} y2={170} stroke="#5B3A1A" strokeWidth={30} strokeLinecap="round" />
            <circle r={125} fill="#FFF6E0" />
            <clipPath id="jnLupa"><circle r={118} /></clipPath>
            <g clipPath="url(#jnLupa)"><Gajo x={0} y={20} s={2.6} r={-8} malla={1} /></g>
            <circle r={125} fill="url(#jnCristal)" stroke={K.linea} strokeWidth={14} />
            <circle r={110} fill="none" stroke="#fff" strokeWidth={5} opacity={0.5} />
          </g>
        ) : null}
      </Cam>
      <Vineta />
      <Chip x={330} y={1360} texto="SU MALLA" k={prog(t, tMal, tMal + 0.2)} color={K.crema} s={1.1} />
      <Chip x={780} y={520} texto="EN GAJOS" k={prog(t, tGaj - 0.1, tGaj + 0.15) * (1 - prog(t, tMal - 0.45, tMal - 0.25))} color={K.menta} s={1.2} />
    </>
  );
};

// Despertador sonando
const Despertador: React.FC<{t: number; suena: number}> = ({t, suena}) => {
  const sh = Math.sin(t * 60) * 7 * suena;
  return (
    <g transform={`rotate(${sh})`}>
      <circle cx={-80} cy={-90} r={40} fill={K.coral} stroke={K.linea} strokeWidth={8} />
      <circle cx={80} cy={-90} r={40} fill={K.coral} stroke={K.linea} strokeWidth={8} />
      <line x1={-60} y1={110} x2={-80} y2={140} stroke={K.linea} strokeWidth={12} strokeLinecap="round" />
      <line x1={60} y1={110} x2={80} y2={140} stroke={K.linea} strokeWidth={12} strokeLinecap="round" />
      <circle r={120} fill={K.coral} stroke={K.linea} strokeWidth={10} />
      <circle r={96} fill={K.crema} stroke={K.linea} strokeWidth={6} />
      {Array.from({length: 12}, (_, i) => { const a = (i * Math.PI) / 6; return <line key={i} x1={Math.sin(a) * 78} y1={-Math.cos(a) * 78} x2={Math.sin(a) * 88} y2={-Math.cos(a) * 88} stroke={K.linea} strokeWidth={i % 3 ? 4 : 8} />; })}
      <line x1={0} y1={0} x2={Math.sin((239 * Math.PI) / 180) * 50} y2={-Math.cos((239 * Math.PI) / 180) * 50} stroke={K.linea} strokeWidth={11} strokeLinecap="round" />
      <line x1={0} y1={0} x2={Math.sin((348 * Math.PI) / 180) * 74} y2={-Math.cos((348 * Math.PI) / 180) * 74} stroke={K.linea} strokeWidth={7} strokeLinecap="round" />
      <circle r={9} fill={K.linea} />
      {suena > 0 ? [-1, 1].map((l) => [0, 1].map((j) => <path key={`${l}${j}`} d={`M${l * (150 + j * 30)} ${-120 - j * 20} q${l * 20} 40 0 80`} stroke={K.ambar} strokeWidth={9} fill="none" strokeLinecap="round" opacity={(0.5 + 0.5 * Math.sin(t * 30 + j)) * suena} />)) : null}
    </g>
  );
};

// ── e10 · Con prisa: suena el despertador, Calu entra corriendo, se bebe el jugo y se va ──
const EscPrisa: React.FC<E> = ({t, d, c, f}) => {
  const tDif = c('difícil'), tSab = c('saberlo'), tDec = c('decidir'), tDes = c('desayuno'), tDor = c('dormido');
  const entra = ease(prog(t, 0, tSab));
  const cx = lerp(-220, 470, entra);
  const anda = entra < 1;
  const duda = prog(t, tDec - 0.1, tDec + 0.15) * (1 - prog(t, tDor - 0.45, tDor - 0.3));
  const va = ease(prog(t, tDor - 0.4, tDor));
  const lado = Math.sin((t - tDec) * 7) * duda;
  const vaso: P = {x: 800 - cx - 58, y: 1080 - 1560 - 90};
  const manoD: P = lerpP({x: 150 + (anda ? Math.sin(t * 7) * 22 : 0), y: -360}, vaso, va);
  const bostezo = t < tSab + 0.25;
  return (
    <>
      <JnDefs />
      <Cam z={lerp(1.3, 1.2, easeOut(prog(t, 0, 0.4))) + va * 0.06} fx={lerp(520, 560, va)} fy={895}>
        <Cocina t={t} enc={1080} />
        <g transform="translate(830 560) scale(0.85)"><Despertador t={t} suena={1 - prog(t, tDec, tDec + 0.4) * 0.6} /></g>
        <g transform="translate(205 1080) scale(1.15)">
          <path d="M-130 -40 Q-120 30 0 34 Q120 30 130 -40 Z" fill={K.ambar} stroke={K.linea} strokeWidth={8} strokeLinejoin="round" />
          <Naranja x={-60} y={-80} s={0.42} cara={1} mira={1} />
          <Naranja x={56} y={-82} s={0.42} cara={1} mira={1} />
          <Naranja x={0} y={-122} s={0.42} cara={1} mira={1} />
        </g>
        <g transform={`translate(800 1080) rotate(${va * 5})`}><Vaso t={t} lleno={0.85} s={0.5} /></g>
        <g transform={`translate(${cx} 1560)`}>
          <CaluCuerpo frame={f} manoD={manoD} manoI={{x: -150 - (anda ? Math.sin(t * 7) * 22 : 0), y: -360}} salto={anda ? Math.abs(Math.sin(t * 7)) * 8 : 0} cabeza={bostezo ? -6 : lado * 9} mira={{x: va > 0.3 ? 12 : lado * 14, y: va > 0.3 ? 6 : 0}} boca={bostezo ? 'o' : 'seria'} ojos={duda > 0.5 ? 'abiertos' : 'cerrados'} cejas={duda > 0.5 ? 1 : 0} />
          {t < tDec ? [0, 1, 2].map((i) => { const q = (t * 0.9 + i * 0.33) % 1; return <Txt key={i} x={150 + q * 90} y={-900 - q * 150} s={40 + q * 36} c={K.crema} o={Math.sin(q * Math.PI)}>z</Txt>; }) : null}
          {duda > 0 ? [-1, 0, 1].map((i) => { const q = back(prog(t, tDec - 0.1 + (i + 1) * 0.1, tDec + 0.15 + (i + 1) * 0.1)); return <Txt key={i} x={i * 130} y={-950 - (i === 0 ? 40 : 0) + Math.sin(t * 6 + i) * 8} s={110 * q} c={K.ambar} o={duda}>?</Txt>; }) : null}
        </g>
              </Cam>
      <Vineta />
      <Chip x={800} y={790} texto="LO DE SIEMPRE" k={prog(t, tDor - 0.1, tDor + 0.1)} color={K.coral} tinta="#fff" s={1.1} />
    </>
  );
};

// Iconos de desayunos de comida real
const Desayuno: React.FC<{tipo: number}> = ({tipo}) => (
  <g>
    <circle r={54} fill="#FFF6E0" stroke={K.linea} strokeWidth={6} />
    {tipo === 0 ? (
      <g>
        <path d="M-40 -2 A40 40 0 0 0 40 -2 Z" fill="#C98A4A" stroke={K.linea} strokeWidth={5} strokeLinejoin="round" />
        <ellipse cx={0} cy={-4} rx={40} ry={11} fill="#EAD2A4" stroke={K.linea} strokeWidth={5} />
        <path d="M-26 -8 C-22 -22 -6 -22 -2 -8 Z" fill="url(#jnPulpa)" stroke={K.linea} strokeWidth={3} />
        <path d="M2 -8 C6 -22 22 -22 26 -8 Z" fill="url(#jnPulpa)" stroke={K.linea} strokeWidth={3} />
      </g>
    ) : tipo === 1 ? (
      <g>
        <path d="M-40 -2 A40 40 0 0 0 40 -2 Z" fill="#9FD3BC" stroke={K.linea} strokeWidth={5} strokeLinejoin="round" />
        <ellipse cx={0} cy={-4} rx={40} ry={11} fill="#fff" stroke={K.linea} strokeWidth={5} />
        <circle cx={-16} cy={-10} r={8} fill={K.coral} stroke={K.linea} strokeWidth={3} /><circle cx={2} cy={-14} r={8} fill="#7A3FB0" stroke={K.linea} strokeWidth={3} /><circle cx={18} cy={-9} r={8} fill={K.coral} stroke={K.linea} strokeWidth={3} />
      </g>
    ) : (
      <g>
        <rect x={-42} y={-6} width={40} height={36} rx={8} fill="#D9A45A" stroke={K.linea} strokeWidth={5} />
        <ellipse cx={18} cy={-4} rx={26} ry={20} fill="#fff" stroke={K.linea} strokeWidth={5} />
        <circle cx={18} cy={-4} r={9} fill={K.ambar} />
        <ellipse cx={-6} cy={22} rx={20} ry={14} fill="#fff" stroke={K.linea} strokeWidth={4} /><circle cx={-6} cy={22} r={6} fill={K.ambar} />
      </g>
    )}
  </g>
);

// ── e11 · Caluru arma los desayunos de la semana con comida real ──
const EscApp: React.FC<E> = ({t, d, c}) => {
  const tCal = c('Caluru'), tDes = c('deja'), tSem = c('desayunos'), tCom = c('comida'), tReal = c('real');
  const sube = back(prog(t, 0, 0.42));
  const DIAS = ['L', 'M', 'X', 'J', 'V', 'S', 'D'];
  const PLAN = [['Avena con naranja', 'en gajos'], ['Yogur con fruta', 'y nueces'], ['Huevos con pan', 'y tomate']];
  const sello = prog(t, tReal - 0.05, tReal + 0.2);
  return (
    <>
      <JnDefs />
      <Cam z={1.04 + prog(t, 0, d) * 0.04} fx={540} fy={960}>
        <Cocina t={t} enc={1400} />
        <rect x={-200} y={-200} width={1480} height={2320} fill="#04130D" opacity={0.5} />
        <Naranja x={140} y={1330} s={0.7} r={-10} />
        <Naranja x={950} y={600} s={0.55} r={20} />
      </Cam>
      <g transform={`translate(540 ${1000 + (1 - sube) * 900}) rotate(${(1 - prog(t, 0, 0.42)) * 10}) scale(${1 + prog(t, 0.4, d) * 0.03}) translate(-540 -1000)`}>
        <rect x={190} y={460} width={700} height={1080} rx={84} fill={K.linea} />
        <rect x={214} y={484} width={652} height={1032} rx={64} fill={K.crema} />
        <path d="M214 548 Q214 484 278 484 L802 484 Q866 484 866 548 L866 640 L214 640 Z" fill={K.camiseta} />
        <g transform={`translate(282 566) scale(${1 + golpe(t, tCal, 0.4) * 0.3})`}><Brote /></g>
        <Txt x={336} y={588} s={56} c="#fff" a="start">Caluru</Txt>
        <Txt x={846} y={584} s={30} c={K.crema} a="end" w={700}>Tus desayunos</Txt>
        {DIAS.map((dia, i) => {
          const q = back(prog(t, tSem - 0.12 + i * 0.05, tSem + 0.12 + i * 0.05)), hoy = i === 2;
          return q > 0 ? (
            <g key={i} transform={`translate(${282 + i * 86} 702) scale(${q})`}>
              <circle r={34} fill={hoy ? K.ambar : '#fff'} stroke={K.linea} strokeWidth={6} />
              <Txt x={0} y={12} s={32} c={K.linea}>{dia}</Txt>
              <circle cx={24} cy={-24} r={12} fill={K.camiseta} stroke={K.linea} strokeWidth={3} />
              <path d="M18 -24 L23 -19 L31 -29" stroke="#fff" strokeWidth={3.5} fill="none" strokeLinecap="round" />
            </g>
          ) : null;
        })}
        {PLAN.map((m, i) => {
          const q = easeOut(prog(t, tDes - 0.1 + i * 0.16, tDes + 0.25 + i * 0.16));
          if (q <= 0) return null;
          const real = golpe(t, tCom + i * 0.1, 0.35);
          return (
            <g key={i} transform={`translate(${(1 - q) * 760} ${780 + i * 190})`}>
              <rect x={240} y={0} width={600} height={168} rx={34} fill="#fff" stroke={real > 0 ? K.camiseta : K.linea} strokeWidth={6 + real * 6} />
              <g transform={`translate(320 84) rotate(${Math.sin(t * 4 + i) * 4}) scale(${1 + real * 0.12})`}><Desayuno tipo={i} /></g>
              <Txt x={398} y={70} s={36} c={K.linea} a="start">{m[0]}</Txt>
              <Txt x={398} y={118} s={30} c="#6B7C72" a="start" w={600}>{m[1]}</Txt>
            </g>
          );
        })}
        {sello > 0 ? (
          <g transform={`translate(540 1410) scale(${back(sello)}) rotate(-4)`}>
            <rect x={-230} y={-46} width={460} height={92} rx={46} fill={K.menta} stroke={K.linea} strokeWidth={8} />
            <Txt x={0} y={16} s={44} c={K.linea}>comida real ✓</Txt>
          </g>
        ) : null}
        <rect x={470} y={1490} width={140} height={10} rx={5} fill={K.linea} opacity={0.3} />
      </g>
      <Vineta />
    </>
  );
};

// ── e12 · CTA: se escribe «APP», llega Caluru y el final vuelve al exprimidor (bucle) ──
const EscCTA: React.FC<E> = ({t, d, c, f}) => {
  const tIph = c('iPhone'), tCom = c('comenta'), tApp = c('APP'), tEnv = c('envío');
  const letras = t < tApp ? 0 : Math.min(3, 1 + Math.floor((t - tApp) / 0.09));
  const env = prog(t, tEnv - 0.05, tEnv + 0.3);
  const bucle = ease(prog(t, d - 0.45, d - 0.08));
  return (
    <>
      <JnDefs />
      <Cam z={lerp(1.12, 1, easeOut(prog(t, 0, 0.3))) * lerp(1, 1.04, prog(t, 0.3, d))} fx={540} fy={960}>
        <Cocina t={t} enc={1400} />
        {t > tApp ? Array.from({length: 22}, (_, i) => {
          const q = ((t - tApp) * 0.75 + rnd(i)) % 1, x = rnd(i, 2) * 1000 + 40, y = 460 + q * 1100;
          return i % 3 === 0
            ? <g key={i} transform={`translate(${x} ${y}) rotate(${t * 200 + i * 40}) scale(0.32)`} opacity={1 - q}><Gajo x={0} y={0} /></g>
            : <rect key={i} x={x} y={y} width={20} height={12} rx={4} fill={[K.ambar, K.menta, K.coral][i % 3]} transform={`rotate(${t * 300 + i * 40} ${x + 10} ${y + 6})`} opacity={1 - q} />;
        }) : null}
        <g transform="translate(250 1690) scale(0.88)">
          <CaluCuerpo frame={f} manoD={{x: 180, y: -700 - golpe(t, tIph, 0.3) * 50}} manoI={env > 0.5 ? {x: -170, y: -900} : {x: -160, y: -430}} boca={env > 0.5 ? 'feliz' : 'sonrisa'} cejas={0.5} mira={{x: 0.6, y: -0.6}} salto={golpe(t, tEnv + 0.25, 0.35) * 40} enManoD={<MovilMini luz={golpe(t, tIph, 0.4)} />} />
        </g>
        <g transform={`translate(540 660) scale(${back(prog(t, tCom - 0.15, tCom + 0.12))})`}>
          <rect x={-410} y={-110} width={820} height={220} rx={44} fill={K.crema} stroke={K.linea} strokeWidth={10} />
          <g transform="translate(-320 0)">
            <circle r={62} fill="url(#jnPiel)" stroke={K.linea} strokeWidth={7} />
            <circle r={48} fill="#FFF3D6" />
            {Array.from({length: 8}, (_, i) => { const a = (i * Math.PI) / 4; return <path key={i} d={`M0 0 L${Math.cos(a - 0.34) * 42} ${Math.sin(a - 0.34) * 42} A42 42 0 0 1 ${Math.cos(a + 0.34) * 42} ${Math.sin(a + 0.34) * 42} Z`} fill="url(#jnPulpa)" />; })}
          </g>
          <Txt x={-230} y={-50} s={30} c="#6B7C72" a="start" w={700}>Añade un comentario…</Txt>
          {letras === 0
            ? [0, 1, 2].map((i) => <circle key={i} cx={-200 + i * 50} cy={28 + Math.sin(t * 12 - i) * 10} r={14} fill="#8E9A90" />)
            : <Txt x={-232} y={70} s={124} c={K.camisetaOsc} a="start" ls={8}>{'APP'.slice(0, letras)}</Txt>}
          {letras > 0 && Math.floor(t * 4) % 2 === 0 ? <rect x={-232 + letras * 100 + 10} y={-28} width={10} height={104} rx={5} fill={K.linea} /> : null}
          <g transform={`translate(320 10) scale(${1 - golpe(t, tEnv - 0.15, 0.25) * 0.25})`}>
            <circle r={52} fill={letras === 3 ? K.camiseta : '#C9C2AE'} stroke={K.linea} strokeWidth={7} />
            <path d="M-20 -22 L26 0 L-20 22 L-12 0 Z" fill="#fff" stroke={K.linea} strokeWidth={4} strokeLinejoin="round" />
          </g>
        </g>
        {env > 0 ? (
          <g transform={`translate(${lerp(1300, 610, easeOut(env))} 1180) rotate(${(1 - env) * 12}) scale(${0.95 + golpe(t, tEnv + 0.3, 0.3) * 0.08})`}>
            <rect x={-230} y={-90} width={460} height={180} rx={44} fill={K.camiseta} stroke={K.linea} strokeWidth={10} />
            <rect x={-200} y={-60} width={120} height={120} rx={30} fill={K.crema} stroke={K.linea} strokeWidth={7} />
            <g transform="translate(-140 6)"><Brote c={K.camisetaOsc} w={10} /></g>
            <Txt x={-56} y={-6} s={58} c="#fff" a="start">Caluru</Txt>
            <Txt x={-56} y={44} s={30} c={K.crema} a="start" w={700}>te llegó la app ✓</Txt>
          </g>
        ) : null}
      </Cam>
      <Vineta />
      {bucle > 0 ? (
        <g opacity={bucle}>
          <Cam z={1.9} fx={470} fy={900}>
            <Montaje t={t} lleno={0.22} aprieta={1} sube={0} pulpa={0.45} brillo={0} azucar={0} />
          </Cam>
          <Vineta />
        </g>
      ) : null}
    </>
  );
};

// Qué frases cubre cada escena (índices desde 0, ambos incluidos)
export const tramos: Tramo[] = [
  {de: 0, a: 1, C: EscExprime}, {de: 2, a: 2, C: EscGajo}, {de: 3, a: 3, C: EscBolsita}, {de: 4, a: 4, C: EscPrensa},
  {de: 5, a: 5, C: EscVaso}, {de: 6, a: 6, C: EscRelojes}, {de: 7, a: 7, C: EscGiro}, {de: 8, a: 8, C: EscEnvia},
  {de: 9, a: 9, C: EscGajos}, {de: 10, a: 10, C: EscPrisa}, {de: 11, a: 11, C: EscApp}, {de: 12, a: 12, C: EscCTA},
];
