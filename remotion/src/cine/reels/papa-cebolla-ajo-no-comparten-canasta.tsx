import React from 'react';
import {Cam, Txt, Fuente, back, clamp, ease, easeIn, easeOut, golpe, lerp, prog, rnd, E, Tramo} from '../base';
import {LuzDefs, Vol, G, Sombra, Vaho, Vin, Fondo, Cara, Rot, Boca} from '../luz';
import {Movil, PantallaPlan, ComentarioAPP} from '../kit';

// ═════════ Reel: la papa, la cebolla y el ajo no comparten canasta ═════════
// Paleta: terracota, salvia, crema y azul tarde. Alacena de casa al atardecer.

const TIN = '#2A1710';

const MisDefs: React.FC = () => (
  <defs>
    <Vol id="pcPapaV" b={16} s="#5A3010" so={0.5} lo={0.45} e={0.35} ex={24} tex={['0.04', 3]} />
    <Vol id="pcCebV" b={16} s="#6A2E0C" so={0.45} lo={0.55} e={0.8} ex={30} />
    <Vol id="pcAjoV" b={10} s="#7A6A58" so={0.45} lo={0.6} e={0.5} ex={26} />
    <Vol id="pcManV" b={20} s="#4A0408" so={0.5} lo={0.5} e={0.95} ex={42} />
    <Vol id="pcMadV" b={7} s="#3A1806" so={0.5} lo={0.35} e={0.25} ex={20} tex={['0.006 0.09', 3]} />
    <Vol id="pcMimV" b={5} s="#4A2808" so={0.55} lo={0.4} e={0.3} ex={20} tex={['0.08', 2.5]} />
    <Vol id="pcPielV" b={14} s="#9A4E2A" so={0.4} lo={0.4} e={0.3} ex={20} />
    <Vol id="pcTelaV" b={10} s="#1A2638" so={0.5} lo={0.3} e={0.15} ex={16} tex={['0.05', 2]} />
    <Vol id="pcGotaV" b={8} s="#1A5A8A" so={0.4} lo={0.8} e={1} ex={40} />
    <Vol id="pcCorteV" b={12} s="#9A8A5A" so={0.35} lo={0.6} e={0.6} ex={30} />
    <G id="pcPapaG" c={[[0, '#F4CF92'], [0.55, '#D6A060'], [1, '#94602E']]} />
    <G id="pcVerdeG" c={[[0, '#E4F0A0'], [0.55, '#A6C860'], [1, '#5E8C2E']]} />
    <G id="pcCebG" c={[[0, '#FCE2B0'], [0.45, '#E6A866'], [0.85, '#B96A2C'], [1, '#83400F']]} />
    <G id="pcAjoG" c={[[0, '#FFFFFF'], [0.6, '#F4ECDD'], [1, '#CDBBA2']]} />
    <G id="pcManG" c={[[0, '#FF9A7C'], [0.35, '#E8382C'], [0.85, '#A8141C'], [1, '#650812']]} />
    <G id="pcGotaG" c={[[0, '#F0FBFF'], [0.5, '#8FD4F4'], [1, '#3A92C8']]} />
    <G id="pcPielG" c={[[0, '#F6C49C'], [0.6, '#E6A479'], [1, '#BF7A50']]} />
    <G id="pcSol" cx="50%" cy="50%" r="50%" c={[[0, '#FFF4C0'], [0.3, '#FFC86A'], [0.7, '#FF8A3A', 0.35], [1, '#FF7A30', 0]]} />
    <G id="pcHaz" cx="50%" cy="50%" r="50%" c={[[0, '#FFE6A0', 0.6], [1, '#FFE6A0', 0]]} />
    <G id="pcFrio" cx="50%" cy="50%" r="50%" c={[[0, '#BFE4FF', 0.55], [1, '#BFE4FF', 0]]} />
    <G id="pcGas" cx="45%" cy="40%" r="70%" c={[[0, '#F0DCFF', 0.9], [1, '#A070E0', 0.6]]} />
    <G id="pcHalo" cx="50%" cy="50%" r="50%" c={[[0, '#D6FFB0', 0.75], [1, '#7CF0C0', 0]]} />
    <G id="pcCalido" cx="50%" cy="50%" r="50%" c={[[0, '#FFD08A', 0.55], [1, '#FFB060', 0]]} />
    <linearGradient id="pcPared" x1="0" y1="0" x2="0.3" y2="1"><stop offset="0" stopColor="#F2C79A" /><stop offset="0.55" stopColor="#E4A274" /><stop offset="1" stopColor="#B8673E" /></linearGradient>
    <linearGradient id="pcParedN" x1="0" y1="0" x2="0.3" y2="1"><stop offset="0" stopColor="#34497A" /><stop offset="0.55" stopColor="#1E2B4E" /><stop offset="1" stopColor="#0E1530" /></linearGradient>
    <linearGradient id="pcSalvia" x1="0" y1="0" x2="0.2" y2="1"><stop offset="0" stopColor="#D8E2BC" /><stop offset="0.6" stopColor="#A9BC8A" /><stop offset="1" stopColor="#6E8A5C" /></linearGradient>
    <linearGradient id="pcMadera" x1="0" y1="0" x2="1" y2="0.2"><stop offset="0" stopColor="#E6B67E" /><stop offset="0.5" stopColor="#CB8E54" /><stop offset="1" stopColor="#A86A36" /></linearGradient>
    <linearGradient id="pcMaderaO" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#A46838" /><stop offset="1" stopColor="#6E3E1C" /></linearGradient>
    <linearGradient id="pcInterior" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8A4E2C" /><stop offset="1" stopColor="#4A2412" /></linearGradient>
    <linearGradient id="pcCajonG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2A3E66" /><stop offset="0.6" stopColor="#16213E" /><stop offset="1" stopColor="#0A1024" /></linearGradient>
    <linearGradient id="pcCielo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFC27A" /><stop offset="0.55" stopColor="#FF8E5E" /><stop offset="1" stopColor="#C85C72" /></linearGradient>
    <linearGradient id="pcCieloN" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#141E40" /><stop offset="1" stopColor="#34407A" /></linearGradient>
    <linearGradient id="pcMimbre" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#E2AE6C" /><stop offset="1" stopColor="#B07034" /></linearGradient>
    <linearGradient id="pcSudadera" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#6C8FB8" /><stop offset="1" stopColor="#3A5578" /></linearGradient>
    <linearGradient id="pcMesa" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ECC090" /><stop offset="1" stopColor="#B07040" /></linearGradient>
    <linearGradient id="pcCristal" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#fff" stopOpacity="0.5" /><stop offset="0.3" stopColor="#fff" stopOpacity="0.12" /><stop offset="1" stopColor="#fff" stopOpacity="0.3" /></linearGradient>
    <pattern id="pcCuadros" width="44" height="44" patternUnits="userSpaceOnUse"><rect width="44" height="44" fill="#FFF4E0" /><rect width="22" height="44" fill="#E07A64" opacity="0.45" /><rect width="44" height="22" fill="#E07A64" opacity="0.45" /></pattern>
  </defs>
);

// ───────────────────────── personajes ─────────────────────────
const PAPA = 'M-132 -14 C-134 -88 -52 -122 22 -116 C104 -110 152 -58 148 6 C144 78 74 114 -6 110 C-88 106 -130 56 -132 -14 Z';
const OJOS_PAPA: [number, number][] = [[-100, -46], [92, -72], [116, 34], [-70, 74], [36, 92], [-118, 20]];

// Párpados que caen sobre los ojos de Cara (para dormir o entrecerrar)
const Parpados: React.FC<{x: number; y: number; s: number; k: number; c: string; sep?: number}> = ({x, y, s, k, c, sep = 62}) => {
  if (k <= 0) return null;
  const r = 48 * s, ry = 2 * r * clamp(k);
  return (
    <g>
      {[-1, 1].map((d) => {
        const cx = x + d * sep * s, cy = y - r;
        return (
          <g key={d}>
            <ellipse cx={cx} cy={cy} rx={r * 1.12} ry={ry} fill={c} />
            <path d={`M${cx - r * 1.12} ${cy} A${r * 1.12} ${ry} 0 0 0 ${cx + r * 1.12} ${cy}`} stroke="#1C100B" strokeWidth={8 * s} fill="none" strokeLinecap="round" />
          </g>
        );
      })}
    </g>
  );
};

type PapaP = {x: number; y: number; s?: number; r?: number; t: number; boca?: Boca; mx?: number; my?: number; verde?: number; brotes?: number; sueno?: number; tapa?: number; sq?: number; brazos?: boolean; sudor?: number; oscura?: number};
const Papa: React.FC<PapaP> = ({x, y, s = 1, r = 0, t, boca = 'feliz', mx = 0, my = 0, verde = 0, brotes = 0, sueno = 0, tapa = 0, sq = 0, brazos = false, sudor = 0, oscura = 0}) => {
  const resp = Math.sin(t * 2.4) * 0.018;
  const sx = 1 + sq * 0.14 + resp, sy = 1 - sq * 0.14 - resp;
  const tp = ease(tapa);
  const hA = {x: lerp(-150, -30, tp), y: lerp(52, -18, tp)}, hB = {x: lerp(150, 30, tp), y: lerp(52, -18, tp)};
  const pc = verde > 0.5 ? '#B4C46E' : '#D6A262';
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s * sx} ${s * sy})`}>
      <g filter="url(#pcPapaV)">
        <path d={PAPA} fill="url(#pcPapaG)" />
        {verde > 0 ? <path d={PAPA} fill="url(#pcVerdeG)" opacity={clamp(verde)} /> : null}
        {OJOS_PAPA.map(([a, b], i) => <ellipse key={i} cx={a} cy={b} rx={10} ry={6} fill="#6B4220" opacity={0.75} transform={`rotate(${i * 30} ${a} ${b})`} />)}
        {Array.from({length: 14}, (_, i) => <circle key={`m${i}`} cx={-100 + rnd(i, 3) * 200} cy={-80 + rnd(i, 4) * 160} r={2 + rnd(i, 5) * 3} fill="#8A5A2C" opacity={0.5} />)}
        {oscura > 0 ? <path d={PAPA} fill="#0E1630" opacity={oscura * 0.55} /> : null}
      </g>
      {brotes > 0 ? OJOS_PAPA.slice(0, 3).map(([a, b], i) => {
        const L = 70 * clamp(brotes) * (1 + i * 0.2), ang = Math.atan2(b, a), dx = Math.cos(ang), dy = Math.sin(ang);
        const ex = a + dx * L + Math.sin(t * 3 + i) * 6, ey = b + dy * L - L * 0.4;
        return (
          <g key={`b${i}`}>
            <path d={`M${a} ${b} Q${a + dx * L * 0.6 - dy * 20} ${b + dy * L * 0.4} ${ex} ${ey}`} stroke="#F0E2F4" strokeWidth={13} fill="none" strokeLinecap="round" />
            <path d={`M${a} ${b} Q${a + dx * L * 0.6 - dy * 20} ${b + dy * L * 0.4} ${ex} ${ey}`} stroke="#C49AD0" strokeWidth={4} fill="none" strokeLinecap="round" opacity={0.6} />
            <circle cx={ex} cy={ey} r={10} fill="#B07CC4" />
          </g>
        );
      }) : null}
      <Cara t={t} x={0} y={-14} s={0.5} mx={mx} my={my} boca={boca} />
      <Parpados x={0} y={-14} s={0.5} k={sueno} c={pc} />
      {brazos ? (
        <g>
          {[[{x: -128, y: 30}, hA], [{x: 128, y: 30}, hB]].map(([o, h], i) => (
            <g key={i}>
              <path d={`M${o.x} ${o.y} Q${(o.x + h.x) / 2 + (i ? 30 : -30)} ${Math.max(o.y, h.y) + 30} ${h.x} ${h.y}`} stroke="#A8703C" strokeWidth={16} fill="none" strokeLinecap="round" />
              <circle cx={h.x} cy={h.y} r={22} fill="#C88A50" stroke="#8A5228" strokeWidth={4} />
            </g>
          ))}
        </g>
      ) : null}
      {sudor > 0 ? [0, 1, 2].map((i) => {
        const q = (t * 1.3 + i / 3) % 1;
        return <path key={`s${i}`} d={GOTA} transform={`translate(${[-140, 140, 110][i]} ${-60 + q * 140}) scale(${0.32 * clamp(sudor)})`} fill="url(#pcGotaG)" opacity={sudor * Math.sin(q * Math.PI)} />;
      }) : null}
    </g>
  );
};

const CEB = 'M0 -150 C24 -118 118 -96 132 -6 C142 70 74 120 0 122 C-74 120 -142 70 -132 -6 C-118 -96 -24 -118 0 -150 Z';
type CebP = {x: number; y: number; s?: number; r?: number; t: number; boca?: Boca; mx?: number; my?: number; brote?: number; blanda?: number; sq?: number; mojada?: number; sueno?: number};
const Cebolla: React.FC<CebP> = ({x, y, s = 1, r = 0, t, boca = 'feliz', mx = 0, my = 0, brote = 0, blanda = 0, sq = 0, mojada = 0, sueno = 0}) => {
  const resp = Math.sin(t * 2.1 + 1) * 0.016;
  const sx = 1 + sq * 0.14 + blanda * 0.1 + resp, sy = 1 - sq * 0.14 - blanda * 0.14 - resp;
  const L = 150 * clamp(brote);
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s * sx} ${s * sy})`}>
      {L > 0 ? (
        <g>
          <path d={`M-4 -140 Q-30 ${-140 - L * 0.6} -46 ${-140 - L}`} stroke="#4E9A34" strokeWidth={20} fill="none" strokeLinecap="round" />
          <path d={`M4 -140 Q30 ${-140 - L * 0.5} 40 ${-140 - L * 0.82}`} stroke="#6CBA48" strokeWidth={17} fill="none" strokeLinecap="round" />
          <path d={`M-6 -150 Q-26 ${-140 - L * 0.6} -40 ${-136 - L}`} stroke="#B8EE8A" strokeWidth={5} fill="none" strokeLinecap="round" opacity={0.7} />
        </g>
      ) : <path d="M-6 -146 C-12 -172 -2 -190 -16 -214 M6 -146 C12 -176 4 -192 18 -208" stroke="#A8702E" strokeWidth={7} fill="none" strokeLinecap="round" />}
      {[-40, -20, 0, 20, 40].map((a, i) => <path key={i} d={`M${a * 0.4} 118 q${a * 0.5} 22 ${a * 0.9} 40`} stroke="#E6D2A8" strokeWidth={4} fill="none" strokeLinecap="round" />)}
      <g filter="url(#pcCebV)">
        <path d={CEB} fill="url(#pcCebG)" />
        {[-96, -58, -20, 20, 58, 96].map((a, i) => <path key={i} d={`M${a * 0.12} -140 C${a * 0.9} -90 ${a * 1.2} 40 ${a * 0.5} 116`} stroke="#8A4416" strokeWidth={4} fill="none" opacity={0.32} />)}
        {blanda > 0 ? [0, 1, 2, 3].map((i) => <ellipse key={i} cx={-70 + i * 46} cy={40 + rnd(i, 9) * 40} rx={22} ry={14} fill="#5A3A1C" opacity={0.45 * blanda} />) : null}
        {mojada > 0 ? <path d={CEB} fill="#4A8AC8" opacity={mojada * 0.3} /> : null}
      </g>
      <path d="M-70 -70 C-90 -40 -96 0 -88 30" stroke="#FFF6DC" strokeWidth={10} fill="none" strokeLinecap="round" opacity={0.45} />
      <Cara t={t + 0.7} x={0} y={8} s={0.52} mx={mx} my={my} boca={boca} />
      <Parpados x={0} y={8} s={0.52} k={sueno} c="#D89656" />
    </g>
  );
};

// Cebolla partida por la mitad: capas por dentro, núcleo que puede brotar, y gotas de agua viviendo entre las capas
const CebollaCorte: React.FC<{x: number; y: number; s?: number; t: number; boca?: Boca; mx?: number; my?: number; brote?: number; gotas?: number; sq?: number}> = ({x, y, s = 1, t, boca = 'feliz', mx = 0, my = 0, brote = 0, gotas = 0, sq = 0}) => {
  const capas = [0.93, 0.8, 0.67, 0.54, 0.41, 0.28];
  const L = 190 * clamp(brote);
  return (
    <g transform={`translate(${x} ${y}) scale(${s * (1 + sq * 0.1)} ${s * (1 - sq * 0.1)})`}>
      {[-40, -20, 0, 20, 40].map((a, i) => <path key={i} d={`M${a * 0.4} 118 q${a * 0.5} 22 ${a * 0.9} 40`} stroke="#E6D2A8" strokeWidth={4} fill="none" strokeLinecap="round" />)}
      <g filter="url(#pcCorteV)">
        <path d={CEB} fill="url(#pcCebG)" />
        {capas.map((k, i) => <path key={i} d={CEB} transform={`translate(0 104) scale(${k}) translate(0 -104)`} fill={i % 2 ? '#FBF4DE' : '#FFFDF2'} stroke="#E0D2A6" strokeWidth={5 / k} />)}
        <path d={CEB} transform="translate(0 104) scale(0.15) translate(0 -104)" fill="#DDEBA0" />
        <ellipse cx={0} cy={108} rx={46} ry={12} fill="#C8A46A" />
      </g>
      {L > 0 ? (
        <g>
          <path d={`M0 90 C-4 20 6 -60 0 ${-130 - L * 0.2} C-6 ${-150 - L * 0.5} -24 ${-150 - L * 0.8} -36 ${-150 - L}`} stroke="#4E9A34" strokeWidth={18} fill="none" strokeLinecap="round" />
          <path d={`M0 ${-130 - L * 0.2} C10 ${-150 - L * 0.4} 30 ${-150 - L * 0.6} 40 ${-150 - L * 0.78}`} stroke="#6CBA48" strokeWidth={15} fill="none" strokeLinecap="round" opacity={clamp(brote * 2 - 0.6)} />
          <path d={`M-2 70 C-6 10 4 -60 -2 ${-128 - L * 0.2}`} stroke="#C8F09A" strokeWidth={5} fill="none" opacity={0.7} />
        </g>
      ) : null}
      {gotas > 0 ? (
        <g filter="url(#pcGotaV)">
          {[[-80, -10], [74, -26], [-50, 58], [60, 56], [-96, 46], [92, 30], [0, -86], [-30, -60], [34, -66]].map(([a, b], i) => {
            const k = back(prog(gotas, i * 0.08, i * 0.08 + 0.3));
            return k > 0 ? <path key={i} d={GOTA} transform={`translate(${a + Math.sin(t * 5 + i) * 4} ${b + Math.abs(Math.sin(t * 6 + i * 1.3)) * -8}) scale(${0.22 * k})`} fill="url(#pcGotaG)" /> : null;
          })}
        </g>
      ) : null}
      {gotas > 0.5 ? [[-80, -10], [74, -26], [-50, 58], [60, 56]].map(([a, b], i) => (
        <g key={`c${i}`} transform={`translate(${a + Math.sin(t * 5 + i) * 4} ${b + 2 + Math.abs(Math.sin(t * 6 + i * 1.3)) * -8})`}>
          <circle cx={-4} cy={0} r={2.6} fill="#123" /><circle cx={4} cy={0} r={2.6} fill="#123" />
          <path d="M-4 5 Q0 8 4 5" stroke="#123" strokeWidth={1.6} fill="none" />
        </g>
      )) : null}
      <Cara t={t + 0.3} x={0} y={-6} s={0.46} mx={mx} my={my} boca={boca} />
    </g>
  );
};

const AJO = 'M0 -118 C22 -92 104 -72 108 8 C112 70 62 102 0 102 C-62 102 -112 70 -108 8 C-104 -72 -22 -92 0 -118 Z';
const Ajo: React.FC<{x: number; y: number; s?: number; r?: number; t: number; boca?: Boca; mx?: number; my?: number; sq?: number; sueno?: number; oscuro?: number}> = ({x, y, s = 1, r = 0, t, boca = 'feliz', mx = 0, my = 0, sq = 0, sueno = 0, oscuro = 0}) => {
  const resp = Math.sin(t * 2.7 + 2) * 0.02;
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s * (1 + sq * 0.14 + resp)} ${s * (1 - sq * 0.14 - resp)})`}>
      <path d="M-11 -110 C-12 -140 -8 -160 -4 -176 L6 -176 C8 -160 12 -140 11 -110 Z" fill="#D9C79E" stroke="#B49A6A" strokeWidth={3} />
      {[-24, -10, 6, 20].map((a, i) => <path key={i} d={`M${a * 0.5} 98 q${a * 0.4} 14 ${a * 0.8} 24`} stroke="#D6C29A" strokeWidth={4} fill="none" strokeLinecap="round" />)}
      <g filter="url(#pcAjoV)">
        <path d={AJO} fill="url(#pcAjoG)" />
        {[-78, -40, 0, 40, 78].map((a, i) => <path key={i} d={`M${a * 0.1} -112 C${a * 0.9} -70 ${a * 1.25} 30 ${a * 0.7} 98`} stroke="#BFA98C" strokeWidth={4} fill="none" opacity={0.55} />)}
        {[-60, 30, 70].map((a, i) => <path key={`v${i}`} d={`M${a * 0.2} -100 C${a * 0.8} -50 ${a * 1.1} 20 ${a * 0.6} 80`} stroke="#C48AB4" strokeWidth={9} fill="none" opacity={0.28} />)}
        {oscuro > 0 ? <path d={AJO} fill="#0E1630" opacity={oscuro * 0.5} /> : null}
      </g>
      <Cara t={t + 1.4} x={0} y={10} s={0.44} mx={mx} my={my} boca={boca} />
      <Parpados x={0} y={10} s={0.44} k={sueno} c="#EDE2CE" />
    </g>
  );
};

const MANZ = 'M0 -78 C40 -122 124 -102 122 -10 C120 70 72 120 22 112 C10 110 -10 110 -22 112 C-72 120 -120 70 -122 -10 C-124 -102 -40 -122 0 -78 Z';
const Manzana: React.FC<{x: number; y: number; s?: number; r?: number; t: number; boca?: Boca; mx?: number; my?: number; sq?: number; silba?: number; sueno?: number}> = ({x, y, s = 1, r = 0, t, boca = 'feliz', mx = 0, my = 0, sq = 0, silba = 0, sueno = 0}) => {
  const resp = Math.sin(t * 2.3 + 3) * 0.016;
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s * (1 + sq * 0.14 + resp)} ${s * (1 - sq * 0.14 - resp)})`}>
      <path d="M0 -76 C-2 -100 4 -118 14 -132" stroke="#5A3416" strokeWidth={10} fill="none" strokeLinecap="round" />
      <path d={`M10 -112 C30 -146 76 -146 92 -128 C70 -104 30 -100 10 -112 Z`} fill="#5FA83C" transform={`rotate(${Math.sin(t * 3) * 6} 10 -112)`} />
      <path d="M14 -114 C40 -126 64 -128 84 -128" stroke="#3A7A24" strokeWidth={3} fill="none" transform={`rotate(${Math.sin(t * 3) * 6} 10 -112)`} />
      <g filter="url(#pcManV)">
        <path d={MANZ} fill="url(#pcManG)" />
        {Array.from({length: 12}, (_, i) => <circle key={i} cx={-90 + rnd(i, 21) * 180} cy={-60 + rnd(i, 22) * 150} r={2.5} fill="#FFD9A0" opacity={0.55} />)}
      </g>
      <ellipse cx={-56} cy={-40} rx={18} ry={34} fill="#fff" opacity={0.35} transform="rotate(20 -56 -40)" />
      <Cara t={t + 2} x={0} y={2} s={0.5} mx={mx} my={my} boca={silba > 0.5 ? 'o' : boca} />
      <Parpados x={0} y={2} s={0.5} k={sueno} c="#D8302A" />
      {silba > 0 ? [0, 1, 2].map((i) => {
        const q = (t * 0.8 + i / 3) % 1;
        return (
          <g key={i} transform={`translate(${60 + q * 120} ${30 - q * 170 + Math.sin(q * 8) * 12}) rotate(${Math.sin(q * 6) * 15})`} opacity={silba * Math.sin(q * Math.PI)}>
            <ellipse cx={0} cy={0} rx={13} ry={10} fill="#FFF1D0" transform="rotate(-20)" />
            <path d="M11 -4 L11 -46 Q24 -40 30 -28" stroke="#FFF1D0" strokeWidth={6} fill="none" strokeLinecap="round" />
          </g>
        );
      }) : null}
    </g>
  );
};

const GOTA = 'M0 -60 C20 -30 40 -5 40 18 C40 42 22 60 0 60 C-22 60 -40 42 -40 18 C-40 -5 -20 -30 0 -60 Z';
const Gotita: React.FC<{x: number; y: number; s?: number; o?: number}> = ({x, y, s = 1, o = 1}) => <path d={GOTA} transform={`translate(${x} ${y}) scale(${s})`} fill="url(#pcGotaG)" opacity={o} />;

// ───────────────────────── objetos ─────────────────────────
// Canasta de mimbre (frente). y = borde superior. hueco: muestra los huecos del tejido
const Canasta: React.FC<{x: number; y: number; w?: number; h?: number; s?: number; r?: number; hueco?: number; tapa?: number}> = ({x, y, w = 420, h = 170, s = 1, r = 0, hueco = 0, tapa = -1}) => {
  const filas = Math.floor(h / 32);
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
      <g filter="url(#pcMimV)">
        <path d={`M${-w / 2} 0 L${w / 2} 0 L${w * 0.41} ${h} L${-w * 0.41} ${h} Z`} fill="url(#pcMimbre)" />
        {Array.from({length: filas}, (_, f) => {
          const yy = 16 + f * 32, half = lerp(w / 2, w * 0.41, yy / h) - 18;
          const n = Math.floor((half * 2) / 44);
          return Array.from({length: n + 1}, (_, i) => {
            const xx = -half + i * 44 + (f % 2) * 22;
            return xx > half ? null : <ellipse key={`${f}-${i}`} cx={xx} cy={yy} rx={20} ry={12} fill={(i + f) % 2 ? '#D8A062' : '#C2843E'} />;
          });
        })}
        <rect x={-w / 2 - 10} y={-14} width={w + 20} height={28} rx={14} fill="#E6B474" />
        <rect x={-w * 0.41 - 6} y={h - 12} width={w * 0.82 + 12} height={20} rx={10} fill="#A8662E" />
      </g>
      {hueco > 0 ? Array.from({length: filas - 1}, (_, f) => {
        const yy = 32 + f * 32, half = lerp(w / 2, w * 0.41, yy / h) - 30;
        return Array.from({length: 5}, (_, i) => <ellipse key={`h${f}-${i}`} cx={-half + (i + 0.5) * (half * 2 / 5)} cy={yy} rx={9} ry={6} fill="#2A1406" opacity={0.7 * hueco} />);
      }) : null}
      {tapa >= 0 ? (
        <g transform={`translate(${w / 2} 0) rotate(${-110 * ease(tapa)}) translate(${-w / 2} 0)`}>
          <path d={`M${-w / 2} 0 Q0 -60 ${w / 2} 0 Z`} fill="#D49A58" stroke="#A8662E" strokeWidth={6} />
          {[-0.3, 0, 0.3].map((q) => <path key={q} d={`M${q * w} -4 L${q * w} -36`} stroke="#A8662E" strokeWidth={5} />)}
        </g>
      ) : null}
    </g>
  );
};

// Cajón visto en corte lateral: paredes de madera, interior oscuro, luna y estrellas pegadas
const CajonCorte: React.FC<{x: number; y: number; w: number; h: number; t: number; osc?: number; luna?: number; children?: React.ReactNode}> = ({x, y, w, h, t, osc = 1, luna = 1, children}) => (
  <g>
    <rect x={x} y={y} width={w} height={h} fill="url(#pcCajonG)" />
    <rect x={x} y={y} width={w} height={h} fill="#FFB070" opacity={(1 - osc) * 0.45} />
    {Array.from({length: 9}, (_, i) => <circle key={i} cx={x + 40 + rnd(i, 51) * (w - 80)} cy={y + 30 + rnd(i, 52) * h * 0.45} r={3 + rnd(i, 53) * 3} fill="#FFF4C8" opacity={osc * (0.4 + 0.5 * Math.abs(Math.sin(t * 2 + i)))} />)}
    {luna > 0 ? <g transform={`translate(${x + w - 90} ${y + 70}) scale(${0.7 * luna})`} opacity={osc}><circle r={70} fill="#FFF4C8" opacity={0.18} /><path d="M0 -56 A56 56 0 0 0 0 56 A34 56 0 0 1 0 -56 Z" fill="#FFF0B8" transform="rotate(-20)" /></g> : null}
    {children}
    <rect x={x - 26} y={y - 26} width={w + 52} height={30} rx={6} fill="url(#pcMaderaO)" />
    <rect x={x - 26} y={y + h - 4} width={w + 52} height={30} rx={6} fill="url(#pcMaderaO)" />
    <rect x={x - 26} y={y - 26} width={30} height={h + 56} rx={6} fill="url(#pcMaderaO)" />
    <rect x={x + w - 4} y={y - 26} width={30} height={h + 56} rx={6} fill="url(#pcMaderaO)" />
    <rect x={x + w - 4} y={y + h * 0.4} width={30} height={h * 0.2} fill="#5A3014" />
    <circle cx={x + w + 40} cy={y + h * 0.5} r={16} fill="#E8C070" stroke="#8A5A20" strokeWidth={4} />
  </g>
);

const Ventana: React.FC<{x: number; y: number; w: number; h: number; t: number; noche?: number; tela?: number}> = ({x, y, w, h, t, noche = 0, tela = 0}) => (
  <g>
    <rect x={x} y={y} width={w} height={h} fill="url(#pcCielo)" />
    {noche > 0 ? <rect x={x} y={y} width={w} height={h} fill="url(#pcCieloN)" opacity={noche} /> : null}
    <circle cx={x + w * 0.55} cy={y + h * 0.62} r={w * 0.5} fill="url(#pcSol)" opacity={1 - noche} />
    <circle cx={x + w * 0.55} cy={y + h * 0.62} r={w * 0.14} fill="#FFF1C0" opacity={1 - noche} />
    {[0, 1, 2].map((i) => <ellipse key={i} cx={x + ((i * 0.4 * w + t * 12) % (w * 1.2))} cy={y + h * (0.2 + i * 0.12)} rx={w * 0.22} ry={10} fill="#FFE0C0" opacity={0.5 * (1 - noche)} />)}
    <path d={`M${x} ${y + h * 0.82} q${w * 0.2} -30 ${w * 0.4} 0 t${w * 0.4} 0 t${w * 0.4} 0 L${x + w} ${y + h} L${x} ${y + h} Z`} fill="#7A5A6A" opacity={0.6} />
    {tela > 0 ? <g filter="url(#pcTelaV)"><rect x={x - 6} y={y - 6} width={w + 12} height={(h + 12) * clamp(tela)} fill="#3C4C74" /><path d={`M${x - 6} ${y - 6 + (h + 12) * clamp(tela)} q${w / 6} 16 ${w / 3} 0 t${w / 3} 0 t${w / 3} 0`} fill="#3C4C74" /></g> : null}
    <g filter="url(#pcMadV)">
      <rect x={x - 22} y={y - 22} width={w + 44} height={22} fill="url(#pcMadera)" /><rect x={x - 22} y={y + h} width={w + 44} height={30} fill="url(#pcMadera)" />
      <rect x={x - 22} y={y} width={22} height={h} fill="url(#pcMadera)" /><rect x={x + w} y={y} width={22} height={h} fill="url(#pcMadera)" />
      <rect x={x + w / 2 - 8} y={y} width={16} height={h} fill="url(#pcMadera)" /><rect x={x} y={y + h / 2 - 8} width={w} height={16} fill="url(#pcMadera)" />
    </g>
    <rect x={x} y={y} width={w} height={h} fill="url(#pcCristal)" opacity={0.6} />
  </g>
);

// Cortinita de cuadros con volantes que se mece
const Cortinita: React.FC<{x: number; y: number; w: number; h: number; t: number; viento?: number}> = ({x, y, w, h, t, viento = 0}) => {
  const n = Math.max(3, Math.round(w / 90));
  const d = Array.from({length: n}, (_, i) => {
    const a = x + (i * w) / n, b = x + ((i + 1) * w) / n, sw = Math.sin(t * 2 + i) * 6 + viento * 30 * Math.sin(t * 6 + i);
    return `Q${(a + b) / 2 + sw} ${y + h + 26} ${b + sw * 0.4} ${y + h}`;
  }).join(' ');
  return (
    <g>
      <path d={`M${x} ${y} L${x + w} ${y} L${x + w} ${y + h} L${x} ${y + h} Z`} fill="url(#pcCuadros)" />
      <path d={`M${x} ${y + h} ${d} L${x + w} ${y + h - 2} L${x} ${y + h - 2} Z`} fill="url(#pcCuadros)" />
      <path d={`M${x} ${y + h} ${d}`} stroke="#C0503C" strokeWidth={6} fill="none" />
      {Array.from({length: n}, (_, i) => <path key={i} d={`M${x + ((i + 0.5) * w) / n} ${y + 6} L${x + ((i + 0.5) * w) / n + Math.sin(t * 2 + i) * 6} ${y + h}`} stroke="#9A3E2C" strokeWidth={4} opacity={0.25} />)}
      <rect x={x - 20} y={y - 14} width={w + 40} height={16} rx={8} fill="#8A5A30" />
    </g>
  );
};

const Frasco: React.FC<{x: number; y: number; h?: number; w?: number; c: string; c2?: string; tapa?: string}> = ({x, y, h = 150, w = 100, c, c2, tapa = '#C8452C'}) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-w / 2} y={-h} width={w} height={h} rx={18} fill="#EAF4F4" opacity={0.35} />
    <rect x={-w / 2 + 8} y={-h * 0.72} width={w - 16} height={h * 0.72 - 8} rx={12} fill={c} />
    {Array.from({length: 10}, (_, i) => <circle key={i} cx={-w / 2 + 16 + rnd(i, x) * (w - 32)} cy={-10 - rnd(i, x + 1) * h * 0.6} r={4} fill={c2 ?? '#fff'} opacity={0.5} />)}
    <rect x={-w / 2} y={-h} width={w} height={h} rx={18} fill="url(#pcCristal)" />
    <rect x={-w / 2 - 6} y={-h - 22} width={w + 12} height={30} rx={8} fill={tapa} />
    <rect x={-w / 2 - 6} y={-h - 22} width={w + 12} height={10} rx={5} fill="#fff" opacity={0.3} />
  </g>
);

const Termometro: React.FC<{x: number; y: number; nivel: number; s?: number; brillo?: number}> = ({x, y, nivel, s = 1, brillo = 0}) => {
  const top = -300, bot = 0, ny = lerp(bot - 20, top + 30, clamp(nivel));
  const col = nivel > 0.55 ? '#E8452C' : '#3A9AE8';
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {brillo > 0 ? <circle cx={0} cy={-120} r={200} fill="url(#pcFrio)" opacity={brillo} /> : null}
      <rect x={-46} y={top - 40} width={92} height={400} rx={46} fill="#FFF8EA" stroke="#C8B89A" strokeWidth={5} />
      <rect x={-46} y={top - 40 + 230} width={92} height={110} fill="#BFE4FF" opacity={0.6} />
      {Array.from({length: 7}, (_, i) => <line key={i} x1={18} x2={34} y1={top + 10 + i * 42} y2={top + 10 + i * 42} stroke="#8A7A60" strokeWidth={4} />)}
      <rect x={-12} y={top} width={24} height={bot - top + 20} rx={12} fill="#E8E2D6" />
      <rect x={-12} y={ny} width={24} height={bot - ny + 20} rx={12} fill={col} />
      <circle cx={0} cy={30} r={38} fill={col} />
      <circle cx={-12} cy={18} r={10} fill="#fff" opacity={0.5} />
    </g>
  );
};

const Reloj: React.FC<{x: number; y: number; hora: number; s?: number; sq?: number}> = ({x, y, hora, s = 1, sq = 0}) => {
  const ah = (hora / 12) * 360, am = ((hora % 1) * 360);
  return (
    <g transform={`translate(${x} ${y}) scale(${s * (1 + sq * 0.15)})`}>
      <circle r={96} fill="#F4EEDD" stroke="#5A3A20" strokeWidth={14} />
      {Array.from({length: 12}, (_, i) => <line key={i} x1={0} y1={-76} x2={0} y2={i % 3 ? -66 : -58} stroke="#5A3A20" strokeWidth={i % 3 ? 4 : 8} transform={`rotate(${i * 30})`} />)}
      <line x1={0} y1={0} x2={0} y2={-44} stroke="#2A1710" strokeWidth={11} strokeLinecap="round" transform={`rotate(${ah})`} />
      <line x1={0} y1={0} x2={0} y2={-66} stroke="#2A1710" strokeWidth={7} strokeLinecap="round" transform={`rotate(${am})`} />
      <circle r={9} fill="#C8452C" />
      <ellipse cx={-34} cy={-44} rx={20} ry={32} fill="#fff" opacity={0.3} transform="rotate(30 -34 -44)" />
    </g>
  );
};

const NUBE = 'M-90 24 C-128 24 -128 -30 -84 -32 C-82 -74 -22 -84 0 -52 C24 -92 92 -80 86 -30 C128 -28 126 24 88 24 Z';
const Nube: React.FC<{x: number; y: number; s?: number; lleno?: number; t: number; gris?: boolean}> = ({x, y, s = 1, lleno = 1, t, gris = false}) => (
  <g transform={`translate(${x} ${y + Math.sin(t * 2 + x) * 8}) scale(${s})`}>
    <path d={NUBE} fill={gris ? '#9AA8B8' : 'url(#pcGas)'} opacity={lleno} />
    <path d={NUBE} fill="none" stroke={gris ? '#E8EEF4' : '#F4E8FF'} strokeWidth={6} strokeDasharray={lleno < 0.5 ? '16 12' : undefined} strokeDashoffset={-t * 40} opacity={0.9} />
  </g>
);

// Corriente de aire: línea ondulada con punta
const Aire: React.FC<{x: number; y: number; w: number; t: number; k: number; c?: string; amp?: number; fase?: number; grosor?: number}> = ({x, y, w, t, k, c = '#F4FBFF', amp = 26, fase = 0, grosor = 10}) => {
  if (k <= 0) return null;
  const W = w * clamp(k);
  const pts = Array.from({length: 15}, (_, i) => { const u = i / 14; return `${(x + u * W).toFixed(1)} ${(y + Math.sin(u * 6 + t * 4 + fase) * amp).toFixed(1)}`; });
  const ex = x + W, ey = y + Math.sin(6 + t * 4 + fase) * amp;
  return (
    <g opacity={0.92}>
      <path d={`M${pts.join(' L')}`} stroke={c} strokeWidth={grosor} fill="none" strokeLinecap="round" strokeDasharray="44 20" strokeDashoffset={-t * 180} />
      <path d={`M${ex - 4} ${ey - grosor * 2.4} L${ex + grosor * 3.4} ${ey} L${ex - 4} ${ey + grosor * 2.4} Z`} fill={c} />
    </g>
  );
};

const Zzz: React.FC<{x: number; y: number; t: number; k: number; s?: number; c?: string}> = ({x, y, t, k, s = 1, c = '#DDE8FF'}) => (k <= 0 ? null : (
  <g opacity={clamp(k)}>
    {[0, 1, 2].map((i) => {
      const q = (t * 0.7 + i / 3) % 1;
      return <g key={i} transform={`translate(${x + q * 90 * s + Math.sin(q * 6) * 10} ${y - q * 170 * s}) scale(${s * (0.6 + q * 0.6)})`} opacity={Math.sin(q * Math.PI)}><Txt x={0} y={0} s={70} c={c}>Z</Txt></g>;
    })}
  </g>
));

const Preg: React.FC<{x: number; y: number; k: number; s?: number; r?: number}> = ({x, y, k, s = 1, r = 0}) => (k <= 0 ? null : (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${back(k) * s})`}>
    <circle r={86} fill="#FFF2D6" stroke={TIN} strokeWidth={8} />
    <Txt x={0} y={48} s={140} c="#C8452C">?</Txt>
  </g>
));

const Visto: React.FC<{x: number; y: number; k: number; s?: number}> = ({x, y, k, s = 1}) => (k <= 0 ? null : (
  <g transform={`translate(${x} ${y}) scale(${back(k) * s})`}>
    <circle r={64} fill="url(#pcHalo)" />
    <circle r={50} fill="#4CAF5C" stroke="#F4FFF0" strokeWidth={8} />
    <path d="M-22 0 L-6 18 L24 -18" stroke="#fff" strokeWidth={13} fill="none" strokeLinecap="round" strokeLinejoin="round" />
  </g>
));

const Chispas: React.FC<{x: number; y: number; k: number; r?: number; c?: string; n?: number}> = ({x, y, k, r = 160, c = '#FFF0A0', n = 8}) => (k <= 0 || k >= 1 ? null : (
  <g opacity={1 - k}>
    {Array.from({length: n}, (_, i) => {
      const a = (i / n) * Math.PI * 2, d0 = r * 0.4 + r * k * 0.6, d1 = d0 + 40;
      return <line key={i} x1={x + Math.cos(a) * d0} y1={y + Math.sin(a) * d0} x2={x + Math.cos(a) * d1} y2={y + Math.sin(a) * d1} stroke={c} strokeWidth={10} strokeLinecap="round" />;
    })}
  </g>
));

// Persona de hombros arriba (una cabeza, sus dos brazos). mano: 0 brazo derecho abajo → 1 mano en la frente
const Persona: React.FC<{x: number; y: number; s?: number; t: number; boca?: Boca; mx?: number; my?: number; mano?: number; triste?: number; baja?: number; ojosCerrados?: number}> = ({x, y, s = 1, t, boca = 'feliz', mx = 0, my = 0, mano = 0, triste = 0, baja = 0, ojosCerrados = 0}) => {
  const m = ease(mano), resp = Math.sin(t * 1.8) * 4;
  const hom = {x: 196, y: 232 + baja * 18};
  const codo = {x: lerp(236, 300, m), y: lerp(470, 150, m)};
  const manoP = {x: lerp(250, 70, m), y: lerp(700, -86, m)};
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <g filter="url(#pcTelaV)">
        <path d={`M-230 ${760} L-240 ${330 + baja * 18} C-236 ${250 + baja * 18} -180 ${216 + baja * 18} -110 ${200 + baja * 18} L110 ${200 + baja * 18} C180 ${216 + baja * 18} 236 ${250 + baja * 18} 240 ${330 + baja * 18} L230 760 Z`} fill="url(#pcSudadera)" />
        <path d={`M-70 ${196 + baja * 18} Q0 ${270 + baja * 18} 70 ${196 + baja * 18}`} fill="#2E4664" />
        <rect x={-180} y={240 + baja * 18} width={46} height={520} rx={20} fill="#3E5E3A" transform={`rotate(-4 -157 ${240 + baja * 18})`} />
        <rect x={136} y={240 + baja * 18} width={46} height={520} rx={20} fill="#3E5E3A" transform={`rotate(4 159 ${240 + baja * 18})`} opacity={1 - m} />
      </g>
      <path d={`M-232 ${330 + baja * 18} L-250 760`} stroke="#2E4664" strokeWidth={6} opacity={0.6} />
      <g filter="url(#pcPielV)">
        <rect x={-46} y={110} width={92} height={110} rx={30} fill="#D9926A" />
        <ellipse cx={-118} cy={10} rx={22} ry={34} fill="url(#pcPielG)" /><ellipse cx={118} cy={10} rx={22} ry={34} fill="url(#pcPielG)" />
        <ellipse cx={0} cy={resp * 0.2} rx={116} ry={134} fill="url(#pcPielG)" />
      </g>
      <path d="M-122 -10 C-136 -110 -70 -158 6 -156 C86 -154 140 -100 124 -8 C112 -60 70 -92 10 -96 C-40 -98 -96 -78 -122 -10 Z" fill="#4A2A1A" />
      <path d="M-40 -150 C0 -170 60 -162 90 -134" stroke="#6E4630" strokeWidth={10} fill="none" strokeLinecap="round" />
      <Cara t={t} x={0} y={4} s={0.5} mx={mx} my={my} boca={boca} sep={64} />
      <Parpados x={0} y={4} s={0.5} k={ojosCerrados} c="#EBAA80" sep={64} />
      {[-1, 1].map((d) => <path key={d} d={`M${d * 12} ${-50 - triste * 16} Q${d * 36} ${-64 - triste * 4} ${d * 62} ${-52 + triste * 8}`} stroke="#3A1E10" strokeWidth={9} fill="none" strokeLinecap="round" />)}
      <path d="M-8 26 Q0 34 8 26" stroke="#B0603A" strokeWidth={5} fill="none" strokeLinecap="round" />
      {/* brazo derecho: el mismo brazo baja o sube a la frente */}
      <path d={`M${hom.x} ${hom.y} L${codo.x} ${codo.y} L${manoP.x} ${manoP.y}`} stroke="url(#pcSudadera)" strokeWidth={84} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <path d={`M${hom.x} ${hom.y} L${codo.x} ${codo.y} L${manoP.x} ${manoP.y}`} stroke="#2E4664" strokeWidth={4} fill="none" opacity={0.4} strokeLinejoin="round" />
      {m > 0.05 ? (
        <g transform={`translate(${manoP.x} ${manoP.y}) rotate(${lerp(0, -70, m)})`}>
          <ellipse cx={0} cy={-8} rx={40} ry={50} fill="#E6A479" stroke="#BF7A50" strokeWidth={4} />
          {[-24, -8, 8, 24].map((f) => <rect key={f} x={f - 8} y={-70} width={16} height={34} rx={8} fill="#E6A479" stroke="#BF7A50" strokeWidth={3} />)}
        </g>
      ) : null}
    </g>
  );
};

const Sobre: React.FC<{x: number; y: number; s?: number; r?: number}> = ({x, y, s = 1, r = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <rect x={-90} y={-60} width={180} height={120} rx={14} fill="#FFF6E2" stroke="#C8452C" strokeWidth={8} />
    <path d="M-86 -54 L0 14 L86 -54" stroke="#C8452C" strokeWidth={8} fill="none" strokeLinejoin="round" />
  </g>
);

const Olla: React.FC<{x: number; y: number; s?: number; t: number; vapor?: number}> = ({x, y, s = 1, t, vapor = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <Vaho t={t} x={0} y={-90} w={180} n={6} alto={300} o={0.7 * vapor} />
    <g filter="url(#vDuro)">
      <path d="M-170 -80 L170 -80 L150 90 Q0 120 -150 90 Z" fill="#C8452C" />
      <rect x={-190} y={-100} width={380} height={34} rx={17} fill="#E06A4C" />
      <rect x={-240} y={-70} width={60} height={26} rx={13} fill="#8A2A18" /><rect x={180} y={-70} width={60} height={26} rx={13} fill="#8A2A18" />
    </g>
    <path d="M-130 -40 Q-120 40 -100 70" stroke="#fff" strokeWidth={12} fill="none" opacity={0.3} strokeLinecap="round" />
  </g>
);

// ───────────────────────── fondos ─────────────────────────
// La alacena de frente: pared terracota, ventana al atardecer, armario de madera con dos estantes, cortinita y puertas abiertas
const S1 = 830, S2 = 1240, PISO = 1585;
const AlacenaFondo: React.FC<{t: number; noche?: number; children?: React.ReactNode; frente?: React.ReactNode}> = ({t, noche = 0, children, frente}) => (
  <g>
    <rect x={-700} y={-700} width={2480} height={3400} fill="url(#pcPared)" />
    {noche > 0 ? <rect x={-700} y={-700} width={2480} height={3400} fill="url(#pcParedN)" opacity={noche} /> : null}
    {Array.from({length: 40}, (_, i) => <rect key={i} x={-300 + (i % 8) * 220 + (Math.floor(i / 8) % 2) * 110} y={200 + Math.floor(i / 8) * 380} width={200} height={360} rx={10} fill="#fff" opacity={0.04} />)}
    <Ventana x={-150} y={520} w={210} h={430} t={t} noche={noche} />
    <path d={`M60 540 L${760 + Math.sin(t * 0.7) * 20} 1700 L1160 1700 L60 940 Z`} fill="#FFC070" opacity={0.13 * (1 - noche)} />
    {/* ristra colgada a la derecha */}
    <g transform={`translate(1010 470) rotate(${Math.sin(t * 1.2) * 3})`}>
      <path d="M0 0 L0 520" stroke="#B08A50" strokeWidth={8} />
      {Array.from({length: 7}, (_, i) => <path key={i} d={AJO} transform={`translate(${(i % 2 ? 26 : -26)} ${70 + i * 66}) scale(0.32)`} fill="#F0E6D4" stroke="#C0AA8A" strokeWidth={8} />)}
    </g>
    <g filter="url(#pcMadV)">
      <rect x={150} y={440} width={780} height={1240} rx={20} fill="url(#pcMadera)" />
    </g>
    <rect x={190} y={520} width={700} height={PISO - 520} fill="url(#pcInterior)" />
    <rect x={190} y={520} width={700} height={PISO - 520} fill="#0E1630" opacity={noche * 0.5} />
    <path d="M190 520 L890 520 L890 560 L190 620 Z" fill="#000" opacity={0.18} />
    <Cortinita x={190} y={470} w={700} h={86} t={t} />
    {[S1, S2].map((sy) => (
      <g key={sy}>
        <rect x={190} y={sy - 4} width={700} height={22} fill="#000" opacity={0.2} />
        <rect x={176} y={sy} width={728} height={30} rx={6} fill="#E0A868" />
        <rect x={176} y={sy + 22} width={728} height={8} fill="#8A5428" opacity={0.6} />
      </g>
    ))}
    {children}
    <rect x={176} y={PISO} width={728} height={34} rx={6} fill="#E0A868" />
    {/* puertas abiertas en primer plano */}
    <g filter="url(#pcMadV)">
      <path d="M150 440 L30 390 L30 1740 L150 1680 Z" fill="url(#pcMaderaO)" />
      <path d="M930 440 L1050 390 L1050 1740 L930 1680 Z" fill="url(#pcMaderaO)" />
    </g>
    <path d="M60 520 L120 500 L120 1600 L60 1620 Z" fill="#000" opacity={0.15} />
    <path d="M1020 520 L960 500 L960 1600 L1020 1620 Z" fill="#000" opacity={0.15} />
    <circle cx={128} cy={1060} r={14} fill="#E8C070" /><circle cx={952} cy={1060} r={14} fill="#E8C070" />
    {frente}
  </g>
);

// Estante de la despensa por dentro (pared de madera oscura, tablones y luz de ventana)
const Despensa: React.FC<{t: number; y?: number; luz?: number; tono?: 'calido' | 'frio'}> = ({t, y = 1300, luz = 1, tono = 'calido'}) => (
  <g>
    <rect x={-700} y={-700} width={2480} height={3400} fill={tono === 'calido' ? 'url(#pcInterior)' : 'url(#pcCajonG)'} />
    {Array.from({length: 9}, (_, i) => <rect key={i} x={-200 + i * 180} y={-300} width={6} height={y + 300} fill="#000" opacity={0.15} />)}
    {Array.from({length: 9}, (_, i) => <path key={`v${i}`} d={`M${-170 + i * 180} 0 q20 ${400 + i * 20} -6 ${y}`} stroke="#fff" strokeWidth={3} opacity={0.04} fill="none" />)}
    <path d={`M${-200 + Math.sin(t * 0.6) * 20} 300 L700 300 L1300 ${y} L200 ${y} Z`} fill={tono === 'calido' ? '#FFC070' : '#9ACBFF'} opacity={0.16 * luz} />
    <rect x={-700} y={y} width={2480} height={44} fill="#E0A868" />
    <rect x={-700} y={y + 34} width={2480} height={1400} fill="#6A3A1C" />
    <rect x={-700} y={y + 34} width={2480} height={14} fill="#000" opacity={0.3} />
    {Array.from({length: 12}, (_, i) => <circle key={i} cx={rnd(i, 61) * 1080 + Math.sin(t * 0.6 + i) * 20} cy={480 + ((rnd(i, 62) * 900 - t * 22) % 900 + 900) % 900} r={3 + rnd(i, 63) * 4} fill="#FFE7B0" opacity={0.3} />)}
  </g>
);

// Hojas desenfocadas en primer plano (esquina de abajo)
const HojasFrente: React.FC<{t: number; lado?: number}> = ({t, lado = -1}) => (
  <g filter="url(#b8)" opacity={0.9}>
    {Array.from({length: 5}, (_, i) => {
      const x = lado < 0 ? -20 + i * 50 : 1100 - i * 50, y = 1660 - i * 40;
      return <ellipse key={i} cx={x} cy={y} rx={90} ry={34} fill={i % 2 ? '#4E7A3A' : '#6E9A4E'} transform={`rotate(${lado * (-40 + i * 22) + Math.sin(t * 1.5 + i) * 4} ${x} ${y})`} />;
    })}
  </g>
);

const FrascosArriba: React.FC = () => (
  <g>
    <Frasco x={290} y={S1} h={170} w={110} c="#F4EAD0" c2="#fff" />
    <Frasco x={420} y={S1} h={130} w={96} c="#C8642C" c2="#E8A060" tapa="#8FA873" />
    <Frasco x={800} y={S1} h={190} w={110} c="#F2C860" c2="#FFF0B0" tapa="#3A5578" />
    <Frasco x={680} y={S1} h={110} w={90} c="#7A9A4A" c2="#C8E08A" tapa="#C8452C" />
  </g>
);

// ═════════════════════════ ESCENAS ═════════════════════════

// e0 · ¿Por qué la papa y la cebolla no pueden compartir canasta?
const EscGancho: React.FC<E> = ({t, d, c}) => {
  const tPa = c('papa'), tCe = c('cebolla'), tCo = c('compartir'), tCa = c('canasta');
  const va = easeIn(prog(t, tCa - 0.26, tCa)), vuelve = easeOut(prog(t, tCa + 0.05, tCa + 0.4));
  const acerca = va * (1 - vuelve);
  const choque = golpe(t, tCa, 0.3);
  const enfado = t > tCa;
  const z = lerp(1.18, 1.3, ease(prog(t, 0, d))) + choque * 0.05;
  const sh = choque * Math.sin(t * 90) * 12;
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={z} fx={540 + sh} fy={lerp(1150, 1170, ease(prog(t, 0, d)))} rot={Math.sin(t * 1.1) * 0.6}>
        <AlacenaFondo t={t} frente={<HojasFrente t={t} />}>
          <FrascosArriba />
          <Sombra x={330 + acerca * 80} y={S2 + 4} rx={150} />
          <Papa x={330 + acerca * 80} y={S2 - 112} s={1.05} r={acerca * 14 - (enfado ? 8 : 0)} t={t} mx={enfado ? -1 : 1} my={enfado ? -0.2 : 0.15} boca={enfado ? 'triste' : 'feliz'} sq={golpe(t, tPa, 0.25) + choque} />
          <Cebolla x={700 - acerca * 60} y={S2 - 192} s={0.95} r={-acerca * 14 + (enfado ? 8 : 0)} t={t} mx={enfado ? 1 : -1} my={enfado ? -0.2 : 0.1} boca={enfado ? 'triste' : 'o'} sq={golpe(t, tCe, 0.25) + choque} />
          <Ajo x={835} y={S2 - 150} s={0.66} t={t} mx={Math.sin(t * 5)} boca="o" />
          <Canasta x={740} y={S2 - 150} w={380} h={150} />
          <Chispas x={545} y={S2 - 170} k={prog(t, tCa, tCa + 0.35)} r={130} />
          <Sombra x={330} y={PISO + 4} rx={120} />
          <Manzana x={330} y={PISO - 112} s={0.88} t={t} silba={1} mx={0.6} my={-0.4} />
          <CajonCorte x={570} y={1340} w={290} h={220} t={t} osc={1}>
            <ellipse cx={715} cy={1520} rx={90} ry={26} fill="#E8E2F4" opacity={0.85} />
            <rect x={620} y={1500} width={200} height={50} rx={20} fill="url(#pcCuadros)" opacity={0.9} />
          </CajonCorte>
          <Preg x={520} y={880} k={prog(t, tCo - 0.12, tCo + 0.15)} r={Math.sin(t * 8) * 10} />
        </AlacenaFondo>
      </Cam>
      <Vin />
    </g>
  );
};

// e1 · Verás dónde duerme cada una, y quién se pone verde.
const EscCamas: React.FC<E> = ({t, d, c}) => {
  const tDu = c('duerme'), tQu = c('quién'), tVe = c('verde');
  const acuesta = back(prog(t, tDu - 0.08, tDu + 0.28));
  const cae = (i: number) => (1 - easeOut(prog(t, i * 0.08, 0.28 + i * 0.08))) * -500;
  if (t < tQu - 0.04) {
    return (
      <g>
        <LuzDefs /><MisDefs />
        <Cam z={lerp(1.22, 1.12, easeOut(prog(t, 0, 0.5)))} fx={540} fy={960} rot={Math.sin(t * 1.3) * 0.5}>
          <Despensa t={t} y={1580} tono="frio" luz={0.6} />
          <Ventana x={70} y={500} w={260} h={300} t={t} noche={1} />
          <g transform="translate(200 560)"><path d="M0 -40 A40 40 0 0 0 0 40 A24 40 0 0 1 0 -40 Z" fill="#FFF0B8" /></g>
          {/* repisa lejana de la manzana */}
          <rect x={600} y={760} width={420} height={26} rx={8} fill="#C8925A" />
          <ellipse cx={820} cy={748} rx={110} ry={22} fill="#E8E2F4" />
          <Manzana x={820} y={680 + cae(2)} s={0.62} r={lerp(0, 22, acuesta)} t={t} sueno={acuesta} boca="feliz" />
          <Zzz x={880} y={600} t={t} k={prog(t, tDu, tDu + 0.3)} s={0.7} />
          {/* canasta de la cebolla y el ajo */}
          <Cebolla x={330} y={1010 + cae(1)} s={0.75} r={lerp(0, -22, acuesta)} t={t} sueno={acuesta} />
          <Ajo x={500} y={1040 + cae(1)} s={0.55} r={lerp(0, 22, acuesta)} t={t} sueno={acuesta} />
          <Canasta x={410} y={1040} w={440} h={150} />
          <Zzz x={250} y={880} t={t + 0.4} k={prog(t, tDu, tDu + 0.3)} s={0.8} />
          {/* cajón oscuro de la papa */}
          <CajonCorte x={120} y={1270} w={720} h={260} t={t} osc={1}>
            <ellipse cx={300} cy={1480} rx={120} ry={34} fill="#E8E2F4" />
            <Papa x={460} y={1430 + cae(0)} s={0.78} r={lerp(0, -18, acuesta)} t={t} sueno={acuesta} />
            <path d="M380 1500 Q470 1440 700 1470 L700 1530 L380 1530 Z" fill="url(#pcCuadros)" opacity={acuesta} />
          </CajonCorte>
          <Zzz x={560} y={1350} t={t + 0.8} k={prog(t, tDu, tDu + 0.3)} s={0.9} />
          <Rot x={700} y={1180} ax={620} ay={1300} k={prog(t, tDu + 0.15, tDu + 0.45)}>cajón</Rot>
        </Cam>
        <Vin />
      </g>
    );
  }
  const tl = t - tQu;
  const verde = ease(prog(t, tVe - 0.06, tVe + 0.16)), tapa = ease(prog(t, tVe + 0.06, tVe + 0.3));
  const haz = easeOut(prog(tl, 0, 0.2));
  const kick = golpe(t, tVe, 0.3);
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={lerp(1.18, 1.06, easeOut(prog(tl, 0, 0.5))) + kick * 0.06} fx={540 + kick * Math.sin(t * 80) * 10} fy={1000} rot={0}>
        <Despensa t={t} y={1600} tono="frio" luz={0.3} />
        <CajonCorte x={70} y={760} w={940} h={760} t={t} osc={1}>
          <ellipse cx={540} cy={1180} rx={260} ry={70} fill="#E8E2F4" />
          <path d={`M470 760 L610 760 L${880} 1520 L${200} 1520 Z`} fill="url(#pcHaz)" opacity={haz} />
          <Papa x={540} y={1180} s={1.6} t={t} boca={t > tVe ? 'o' : 'feliz'} mx={0} my={-0.6} sueno={lerp(0.5, 0, haz)} verde={verde} tapa={tapa} brazos sudor={verde} />
          <path d="M150 1340 Q540 1250 930 1340 L930 1520 L150 1520 Z" fill="url(#pcCuadros)" />
          <path d="M150 1340 Q540 1250 930 1340" stroke="#C0503C" strokeWidth={8} fill="none" />
        </CajonCorte>
        <Chispas x={540} y={1120} k={prog(t, tVe, tVe + 0.4)} r={300} c="#C8F07A" n={12} />
      </Cam>
      <Vin />
    </g>
  );
};

// e2 · La papa pide oscuridad y fresco.
const EscOscuro: React.FC<E> = ({t, d, c}) => {
  const tPa = c('papa'), tOs = c('oscuridad'), tFr = c('fresco');
  const tela = ease(prog(t, tOs - 0.08, tOs + 0.22));
  const nivel = lerp(0.85, 0.22, ease(prog(t, tOs + 0.2, tFr)));
  const brillo = golpe(t, tFr, 0.5) + 0.4 * prog(t, tFr, tFr + 0.2);
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={lerp(1.0, 1.1, ease(prog(t, 0, d)))} fx={lerp(540, 600, ease(prog(t, tFr - 0.2, tFr + 0.2)))} fy={930} rot={Math.sin(t) * 0.4}>
        <rect x={-500} y={-500} width={2080} height={3000} fill="url(#pcPared)" />
        <rect x={-500} y={-500} width={2080} height={3000} fill="url(#pcParedN)" opacity={tela * 0.7} />
        <Ventana x={90} y={500} w={320} h={300} t={t} tela={tela} />
        <path d="M250 800 L540 900 L900 1500 L120 1500 Z" fill="#FFC070" opacity={0.25 * (1 - tela)} />
        <Termometro x={880} y={790} nivel={nivel} s={0.9} brillo={brillo} />
        <Rot x={640} y={640} ax={850} ay={760} k={prog(t, tFr - 0.05, tFr + 0.25)}>fresco</Rot>
        <CajonCorte x={80} y={920} w={920} h={540} t={t} osc={lerp(0.25, 1, tela)} luna={tela}>
          <ellipse cx={420} cy={1380} rx={200} ry={46} fill="#E8E2F4" opacity={0.9} />
          <Papa x={540} y={1290} s={1.3} t={t} sueno={lerp(0.45, 0.9, tela)} boca="feliz" sq={golpe(t, tPa, 0.25)} my={-0.3} oscura={tela * 0.5} />
          <Aire x={120} y={1060} w={800} t={t} k={prog(t, tFr, tFr + 0.4)} c="#BFE4FF" amp={20} grosor={7} />
          <Aire x={140} y={1430} w={760} t={t} k={prog(t, tFr + 0.1, tFr + 0.5)} c="#BFE4FF" amp={16} grosor={7} fase={2} />
          <Zzz x={720} y={1150} t={t} k={tela} s={0.8} />
        </CajonCorte>
        <Rot x={300} y={850} ax={300} ay={1000} k={prog(t, tOs, tOs + 0.3)}>oscuro</Rot>
        <rect x={-500} y={1490} width={2080} height={600} fill="#5A3418" />
        {Array.from({length: 7}, (_, i) => <rect key={i} x={-100 + i * 200} y={1490} width={6} height={600} fill="#000" opacity={0.2} />)}
      </Cam>
      <Vin />
    </g>
  );
};

// e3 · La cebolla es casi agua pura: odia la humedad.
const EscAgua: React.FC<E> = ({t, d, c}) => {
  const tCe = c('cebolla'), tAg = c('agua'), tPu = c('pura'), tOd = c('odia'), tHu = c('humedad');
  const corte = 1.12;
  if (t < corte) {
    const tajo = prog(t, 0.86, 1.08);
    return (
      <g>
        <LuzDefs /><MisDefs />
        <Cam z={lerp(1.15, 1.26, ease(prog(t, 0, corte)))} fx={540} fy={890} rot={Math.sin(t * 2) * 0.5}>
          <rect x={-500} y={-500} width={2080} height={3000} fill="url(#pcSalvia)" />
          <Ventana x={130} y={480} w={820} h={560} t={t} />
          <Cortinita x={110} y={470} w={860} h={70} t={t} viento={0.6} />
          <rect x={-500} y={1320} width={2080} height={800} fill="url(#pcMesa)" />
          <rect x={-500} y={1320} width={2080} height={14} fill="#FFE6C0" opacity={0.6} />
          <Aire x={-60} y={760} w={1200} t={t} k={1} amp={30} />
          <Aire x={-60} y={1000} w={1200} t={t} k={1} amp={22} fase={2} grosor={8} />
          <Sombra x={540} y={1330} rx={300} />
          <Cebolla x={470} y={1080} s={1.3} r={Math.sin(t * 3) * 4} t={t} sq={golpe(t, tCe, 0.25)} my={-0.2} boca={tajo > 0 ? 'o' : 'feliz'} />
          <Ajo x={720} y={1150} s={0.85} r={Math.sin(t * 3 + 1) * 5} t={t} mx={-0.8} boca="feliz" />
          <Canasta x={560} y={1140} w={600} h={190} />
          {tajo > 0 ? <path d={`M${lerp(200, 800, tajo) - 300} ${lerp(760, 1300, tajo) - 300 * 0.9} L${lerp(200, 800, tajo)} ${lerp(760, 1300, tajo)}`} stroke="#fff" strokeWidth={18} strokeLinecap="round" opacity={0.9} /> : null}
        </Cam>
        <Vin />
      </g>
    );
  }
  const tl = t - corte;
  const gotas = prog(t, tAg - 0.05, tAg + 0.7);
  const nube = easeOut(prog(t, tHu - 0.35, tHu + 0.1));
  const asco = t > tHu - 0.05;
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={lerp(1.36, 1.08, easeOut(prog(tl, 0, 0.35))) + golpe(t, tHu, 0.3) * 0.04} fx={540} fy={1000} rot={asco ? Math.sin(t * 40) * 0.6 * golpe(t, tHu, 0.5) : 0}>
        <rect x={-500} y={-500} width={2080} height={3000} fill="#BFE6F4" />
        <circle cx={540} cy={1000} r={760} fill="url(#pcGotaG)" opacity={0.45} />
        {Array.from({length: 18}, (_, i) => <circle key={i} cx={rnd(i, 71) * 1080} cy={500 + ((rnd(i, 72) * 1100 - t * 90) % 1100 + 1100) % 1100} r={6 + rnd(i, 73) * 14} fill="none" stroke="#fff" strokeWidth={4} opacity={0.5} />)}
        <CebollaCorte x={540} y={1060} s={2.15} t={t} gotas={gotas} boca={asco ? 'triste' : gotas > 0.3 ? 'risa' : 'o'} my={asco ? -0.6 : 0} mx={asco ? -0.7 : 0} sq={golpe(t, tAg, 0.3)} />
        <Rot x={540} y={560} ax={420} ay={860} k={prog(t, tAg, tAg + 0.3)}>casi agua</Rot>
        <Fuente x={540} y={1480} texto="USDA: 89 g de agua en 100 g" k={prog(t, tPu, tPu + 0.3)} />
        {nube > 0 ? (
          <g>
            <Nube x={lerp(-260, 230, nube)} y={760} s={1.3} t={t} gris />
            {Array.from({length: 6}, (_, i) => {
              const q = (t * 1.6 + i / 6) % 1;
              return <Gotita key={i} x={lerp(-260, 230, nube) - 90 + i * 36} y={800 + q * 380} s={0.28} o={nube * (1 - q)} />;
            })}
          </g>
        ) : null}
        <Rot x={300} y={1300} ax={240} ay={830} k={prog(t, tOd, tOd + 0.3) * (t > tHu - 0.05 ? 1 : 0)}>humedad</Rot>
      </Cam>
      <Vin />
    </g>
  );
};

// e4 · Pero el ajo, ¿con quién se queda?
const EscDuda: React.FC<E> = ({t, d, c}) => {
  const tAj = c('ajo'), tCo = c('con'), tQd = c('queda');
  const mira = Math.sin(t * 6);
  const alt = Math.floor(t * 3) % 2;
  const barre = prog(t, tQd + 0.05, d);
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={lerp(1.22, 1.1, easeOut(prog(t, 0, 0.6))) + golpe(t, tAj, 0.3) * 0.05} fx={540} fy={900} rot={0}>
        <Despensa t={t} y={1300} />
        <rect x={-500} y={-500} width={1040} height={3000} fill="#0E1630" opacity={0.5} />
        <circle cx={940} cy={1000} r={520} fill="url(#pcCalido)" />
        <Sombra x={160} y={1304} rx={140} />
        <Papa x={160} y={1190} s={1.0} t={t} oscura={1} boca="triste" mx={1} my={0} sueno={0.4} />
        <Sombra x={930} y={1304} rx={140} />
        <Cebolla x={920} y={1170} s={1.0} t={t} boca="feliz" mx={-1} />
        <Sombra x={540} y={1306} rx={190} />
        <Ajo x={540} y={1128} s={1.72} t={t} mx={mira} my={-0.1} boca="o" sq={golpe(t, tAj, 0.3)} r={mira * 4} />
        {/* globos de pensamiento que alternan */}
        <g opacity={alt ? 1 : 0.25}>
          <circle cx={430} cy={850} r={14} fill="#FFF8EA" /><circle cx={380} cy={800} r={22} fill="#FFF8EA" />
          <circle cx={250} cy={690} r={110} fill="#FFF8EA" stroke="#C8B89A" strokeWidth={5} />
          <Papa x={250} y={700} s={0.5} t={t} boca="feliz" />
        </g>
        <g opacity={alt ? 0.25 : 1}>
          <circle cx={650} cy={850} r={14} fill="#FFF8EA" /><circle cx={700} cy={800} r={22} fill="#FFF8EA" />
          <circle cx={830} cy={690} r={110} fill="#FFF8EA" stroke="#C8B89A" strokeWidth={5} />
          <Cebolla x={830} y={710} s={0.45} t={t} boca="feliz" />
        </g>
        <Preg x={540} y={640} k={prog(t, tCo - 0.1, tCo + 0.15)} s={0.85} r={(t - tCo) * 260 * prog(t, tCo, tCo + 0.1) * (1 - prog(t, tCo + 0.6, tCo + 0.7))} />
      </Cam>
      {barre > 0 ? <rect x={lerp(-1100, 1100, barre)} y={0} width={900} height={1920} fill="#FFE8B0" opacity={0.55} transform={`skewX(-12)`} /> : null}
      <Vin />
    </g>
  );
};

// e5 · ¡Con la cebolla! Los dos piden aire y sequedad.
const EscAire: React.FC<E> = ({t, d, c}) => {
  const tCe = c('cebolla'), tLo = c('Los'), tAi = c('aire'), tSe = c('sequedad');
  if (t < tLo - 0.03) {
    const sal = prog(t, 0, tCe), aterr = t >= tCe;
    const ax = lerp(120, 650, ease(sal)), ay = lerp(1080, 1020, sal) - Math.sin(sal * Math.PI) * 420;
    const fiesta = prog(t, tCe, tCe + 0.2);
    return (
      <g>
        <LuzDefs /><MisDefs />
        <Cam z={1.15 + golpe(t, tCe, 0.3) * 0.05} fx={540} fy={900} rot={Math.sin(t * 2) * 0.6}>
          <Despensa t={t} y={1330} />
          <Ventana x={620} y={470} w={360} h={330} t={t} />
          <FrascosArriba />
          <Cebolla x={430} y={1080} s={1.1} r={aterr ? Math.sin(t * 10) * 5 : 0} t={t} boca={aterr ? 'risa' : 'o'} mx={aterr ? 0.8 : -0.6} my={-0.5} sq={golpe(t, tCe + 0.05, 0.3)} />
          <Ajo x={ax} y={ay} s={0.95} r={aterr ? -Math.sin(t * 10) * 5 : sal * 360} t={t} boca={aterr ? 'risa' : 'o'} mx={-0.8} sq={golpe(t, tCe, 0.3)} />
          <Canasta x={540} y={1140} w={600} h={190} />
          <Chispas x={545} y={950} k={prog(t, tCe, tCe + 0.4)} r={180} c="#FFF0A0" n={10} />
          {fiesta > 0 ? Array.from({length: 22}, (_, i) => {
            const q = prog(t, tCe + rnd(i, 81) * 0.2, tCe + 0.8 + rnd(i, 81) * 0.2);
            return <rect key={i} x={540 + (rnd(i, 82) - 0.5) * 900 * q} y={900 - 300 * Math.sin(q * Math.PI) + q * 300 + rnd(i, 83) * 100} width={18} height={10} fill={['#E8452C', '#8FA873', '#F2C860', '#3A9AE8'][i % 4]} transform={`rotate(${q * 500 + i * 30} ${540 + (rnd(i, 82) - 0.5) * 900 * q} ${900})`} opacity={1 - q * 0.3} />;
          }) : null}
        </Cam>
        <Vin />
      </g>
    );
  }
  const tl = t - tLo;
  const ai = prog(t, tAi - 0.25, tAi + 0.35);
  const sec = prog(t, tSe - 0.05, tSe + 0.4);
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={lerp(1.32, 1.15, easeOut(prog(tl, 0, 0.4)))} fx={540} fy={900} rot={0}>
        <rect x={-500} y={-500} width={2080} height={3000} fill="url(#pcSalvia)" />
        <Ventana x={60} y={460} w={960} h={600} t={t} />
        <Cortinita x={40} y={450} w={1000} h={80} t={t} viento={ai} />
        <rect x={-500} y={1330} width={2080} height={800} fill="url(#pcMesa)" />
        <Sombra x={540} y={1336} rx={340} />
        {/* canasta en corte: pared trasera del mimbre */}
        <path d="M250 1110 L830 1110 L790 1330 L290 1330 Z" fill="#7A4A20" />
        {Array.from({length: 6}, (_, f) => Array.from({length: 11}, (_, i) => <ellipse key={`${f}-${i}`} cx={290 + i * 50 + (f % 2) * 25} cy={1130 + f * 34} rx={20} ry={11} fill={(i + f) % 2 ? '#9A6430' : '#87552A'} />))}
        <Cebolla x={450} y={1060} s={1.15} r={Math.sin(t * 4) * 5 * ai} t={t} boca="feliz" mx={0.5} />
        <Ajo x={680} y={1110} s={0.95} r={Math.sin(t * 4 + 1) * 6 * ai} t={t} boca="feliz" mx={-0.5} />
        {sec > 0 && sec < 1 ? <g><Gotita x={560} y={lerp(1000, 760, sec)} s={0.4} o={1 - sec} /><path d={`M560 ${lerp(980, 700, sec)} q20 -30 0 -60 t0 -60`} stroke="#fff" strokeWidth={6} fill="none" opacity={(1 - sec) * 0.8} /></g> : null}
        <Canasta x={540} y={1250} w={600} h={110} hueco={1} />
        <Aire x={-120} y={860} w={1300} t={t} k={ai} amp={30} />
        <Aire x={-120} y={1180} w={1300} t={t} k={ai} amp={18} fase={2} grosor={9} />
        <Aire x={-120} y={1290} w={1300} t={t} k={prog(t, tAi - 0.1, tAi + 0.5)} amp={12} fase={4} grosor={8} />
        <Rot x={250} y={700} ax={300} ay={860} k={prog(t, tAi, tAi + 0.3)}>aire</Rot>
        <Rot x={820} y={700} ax={600} ay={900} k={sec}>seco</Rot>
      </Cam>
      <Vin />
    </g>
  );
};

// e6 · Juntas, la humedad de la papa hace brotar la cebolla.
const EscBrota: React.FC<E> = ({t, d, c}) => {
  const tJu = c('Juntas'), tHu = c('humedad'), tHa = c('hace'), tBr = c('brotar'), tCe = c('cebolla');
  if (t < tHa - 0.03) {
    const cae = easeIn(prog(t, 0, tJu + 0.12));
    const choque = golpe(t, tJu + 0.12, 0.35);
    const hum = prog(t, tHu - 0.1, tHu + 0.25);
    const moja = prog(t, tHu + 0.15, tHu + 0.6);
    return (
      <g>
        <LuzDefs /><MisDefs />
        <Cam z={1.18 + choque * 0.06} fx={540 + choque * Math.sin(t * 90) * 14} fy={900} rot={0}>
          <Despensa t={t} y={1360} />
          <rect x={-500} y={-500} width={2080} height={3000} fill="#7AA8C8" opacity={hum * 0.25} />
          {Array.from({length: 8}, (_, i) => <ellipse key={i} cx={rnd(i, 91) * 1080} cy={600 + rnd(i, 92) * 700 + Math.sin(t + i) * 20} rx={160} ry={60} fill="#E8F4FF" opacity={hum * 0.18} />)}
          <Cebolla x={320 - choque * 20} y={1080} s={1.05} t={t} sq={choque} boca={moja > 0.3 ? 'triste' : 'o'} mx={0.9} my={-0.3} mojada={moja} />
          <Ajo x={790 + choque * 20} y={1130} s={0.88} t={t} sq={choque} boca="o" mx={-0.9} my={-0.3} />
          <Papa x={555} y={lerp(500, 1070, cae)} s={1.0} t={t} sq={choque} boca="o" mx={-0.7} my={0.4} sudor={hum} />
          {hum > 0 ? Array.from({length: 5}, (_, i) => {
            const q = clamp(((t - tHu - i * 0.12) % 0.6) / 0.6);
            return t > tHu + i * 0.12 ? <Gotita key={i} x={lerp(460, 360, q)} y={lerp(1060 + i * 18, 1120 + i * 12, q) - Math.sin(q * Math.PI) * 60} s={0.3} o={1 - q * 0.5} /> : null;
          }) : null}
          <Canasta x={540} y={1170} w={660} h={190} />
          <Rot x={720} y={760} ax={560} ay={960} k={prog(t, tHu, tHu + 0.3)}>humedad</Rot>
        </Cam>
        <Vin />
      </g>
    );
  }
  const tl = t - tHa;
  const br = easeOut(prog(t, tBr - 0.06, tBr + 0.4));
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={lerp(1.22, 1.0, easeOut(prog(tl, 0, 0.35))) + golpe(t, tBr, 0.3) * 0.05} fx={540 + golpe(t, tBr, 0.4) * Math.sin(t * 80) * 12} fy={980} rot={0}>
        <rect x={-500} y={-500} width={2080} height={3000} fill="#2E4A6E" />
        <circle cx={540} cy={1000} r={700} fill="url(#pcHalo)" opacity={0.35 * br} />
        {Array.from({length: 14}, (_, i) => <Gotita key={i} x={rnd(i, 95) * 1080} y={480 + ((rnd(i, 96) * 1200 + t * 300) % 1200)} s={0.18} o={0.5} />)}
        <CebollaCorte x={540} y={1200} s={2.0} t={t} brote={br} boca={t > tBr ? 'o' : 'triste'} my={-0.8} sq={golpe(t, tCe, 0.3) + golpe(t, tBr, 0.25)} />
        {[[-180, 1000], [190, 1060], [-120, 1300], [210, 1250]].map(([a, b], i) => <Gotita key={`p${i}`} x={540 + a} y={b} s={0.3} />)}
        <Rot x={830} y={640} ax={500} ay={620} k={prog(t, tBr + 0.2, tBr + 0.5)}>brote</Rot>
        <Chispas x={500} y={620} k={prog(t, tBr + 0.2, tBr + 0.6)} r={120} c="#C8F07A" />
      </Cam>
      <Vin />
    </g>
  );
};

// e7 · Con luz y humedad, la papa brota y se pone verde.
const EscVerde: React.FC<E> = ({t, d, c}) => {
  const tLu = c('luz'), tHu = c('humedad'), tPa = c('papa'), tBo = c('brota'), tVe = c('verde');
  const luz = easeOut(prog(t, tLu - 0.05, tLu + 0.15));
  const hum = prog(t, tHu - 0.05, tHu + 0.3);
  if (t < tPa - 0.05) {
    return (
      <g>
        <LuzDefs /><MisDefs />
        <Cam z={lerp(1.12, 1.2, ease(prog(t, 0, tPa)))} fx={540} fy={900} rot={0}>
          <Fondo t={t} tono="rosa" mesa={1350} />
          <rect x={-300} y={-300} width={1700} height={2600} fill="#1A2440" opacity={0.5 * (1 - luz * 0.6)} />
          <path d={`M60 420 L380 420 L${820} 1400 L${260} 1400 Z`} fill="url(#pcHaz)" opacity={luz} />
          <ellipse cx={540} cy={1380} rx={260} ry={40} fill="#FFF0C0" opacity={0.4 * luz} />
          <Sombra x={540} y={1382} rx={170} />
          <Papa x={520} y={1250} s={1.2} t={t} sueno={lerp(0.2, 0.6, luz)} boca={luz > 0.5 ? 'triste' : 'feliz'} mx={-0.5} my={-0.6} sq={golpe(t, tLu, 0.25)} />
          <ellipse cx={830} cy={1400} rx={120} ry={30} fill="#EAF4F8" stroke="#B8CCD8" strokeWidth={6} />
          <ellipse cx={830} cy={1396} rx={90} ry={18} fill="#8FD4F4" />
          <Vaho t={t} x={830} y={1360} w={120} n={6} alto={360} o={0.8 * hum} />
          {[[300, 1400], [380, 1420], [700, 1430], [250, 1440]].map(([a, b], i) => <Gotita key={i} x={a} y={b} s={0.28 * hum} o={hum} />)}
          <Rot x={300} y={700} ax={400} ay={1000} k={prog(t, tLu + 0.1, tLu + 0.4)}>luz</Rot>
          <Rot x={820} y={1100} ax={830} ay={1330} k={prog(t, tHu + 0.1, tHu + 0.4)}>humedad</Rot>
        </Cam>
        <Vin />
      </g>
    );
  }
  const tl = t - tPa;
  const brotes = back(prog(t, tBo - 0.06, tBo + 0.26));
  const verde = ease(prog(t, tVe - 0.1, tVe + 0.12));
  const susto = golpe(t, tVe, 0.4);
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={lerp(1.2, 1.02, easeOut(prog(tl, 0, 0.35))) + susto * 0.05} fx={540 + susto * Math.sin(t * 90) * 14} fy={960} rot={0}>
        <Fondo t={t} tono="rosa" mesa={1420} />
        <rect x={-300} y={-300} width={1700} height={2600} fill="#1A2440" opacity={0.25} />
        <path d="M120 300 L560 300 L1000 1500 L120 1500 Z" fill="url(#pcHaz)" />
        <Vaho t={t} x={540} y={1400} w={500} n={7} alto={600} o={0.35} />
        <Sombra x={540} y={1430} rx={260} />
        <Papa x={540} y={1150} s={2.0} t={t} brotes={brotes} verde={verde} boca={t > tBo ? 'o' : 'triste'} mx={0} my={-0.5} brazos={t > tVe} tapa={0} sudor={verde} sueno={t > tVe ? 0 : 0.3} />
        <Chispas x={540} y={1120} k={prog(t, tVe, tVe + 0.45)} r={330} c="#C8F07A" n={12} />
        <Rot x={250} y={690} ax={360} ay={940} k={prog(t, tBo + 0.15, tBo + 0.45)}>brotes</Rot>
      </Cam>
      <Vin />
    </g>
  );
};

// e8 · Y hay un enemigo invisible: la manzana suelta gas.
const EscGas: React.FC<E> = ({t, d, c}) => {
  const tEn = c('enemigo'), tIn = c('invisible'), tMa = c('manzana'), tSu = c('suelta'), tGa = c('gas');
  if (t < tMa - 0.05) {
    const malo = prog(t, tEn - 0.05, tEn + 0.2);
    const inv = prog(t, tIn - 0.05, tIn + 0.8);
    return (
      <g>
        <LuzDefs /><MisDefs />
        <Cam z={lerp(1.0, 1.1, ease(prog(t, 0, tMa))) + golpe(t, tEn, 0.3) * 0.05} fx={560} fy={980} rot={0}>
          <Despensa t={t} y={920} />
          <rect x={-500} y={-500} width={2080} height={3000} fill="#8A0A20" opacity={golpe(t, tEn, 0.6) * 0.3} />
          <Frasco x={230} y={920} h={160} w={110} c="#F4EAD0" />
          <Frasco x={370} y={920} h={120} w={90} c="#C8642C" tapa="#8FA873" />
          <Sombra x={760} y={924} rx={120} />
          <Manzana x={760} y={810} s={0.98} t={t} silba={1 - malo} sueno={malo * 0.45} mx={-0.8} my={0.6} boca="feliz" sq={golpe(t, tEn, 0.3)} />
          <CajonCorte x={90} y={1150} w={900} h={360} t={t} osc={1}>
            <ellipse cx={330} cy={1460} rx={150} ry={34} fill="#E8E2F4" />
            <Papa x={420} y={1390} s={0.95} t={t} sueno={1} boca="feliz" />
            <Zzz x={560} y={1300} t={t} k={1} s={0.7} />
          </CajonCorte>
          {[0, 1, 2].map((i) => {
            const q = prog(inv, i * 0.15, 0.6 + i * 0.15);
            return q > 0 ? <Nube key={i} x={lerp(700, 400 + i * 120, q)} y={lerp(820, 1120 + i * 30, q)} s={0.55 + q * 0.2} lleno={0.08} t={t} /> : null;
          })}
          <Rot x={300} y={640} ax={520} ay={1000} k={prog(t, tIn + 0.1, tIn + 0.4)}>invisible</Rot>
        </Cam>
        <Vin />
      </g>
    );
  }
  const tl = t - tMa;
  const lleno = ease(prog(t, tGa - 0.08, tGa + 0.2));
  const papaDesp = prog(t, tGa + 0.05, tGa + 0.25);
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={lerp(1.2, 1.04, easeOut(prog(tl, 0, 0.35)))} fx={540} fy={980} rot={Math.sin(t * 2) * 0.5}>
        <Despensa t={t} y={1110} />
        <Sombra x={680} y={1114} rx={200} />
        <Manzana x={680} y={910} s={1.78} t={t} silba={1} mx={-0.7} my={0.5} sq={golpe(t, tSu, 0.3)} />
        <CajonCorte x={-60} y={1260} w={620} h={300} t={t} osc={1}>
          <Papa x={250} y={1440} s={0.9} t={t} sueno={lerp(1, 0.25, papaDesp)} boca={papaDesp > 0.5 ? 'o' : 'feliz'} my={-0.6} mx={0.6} />
        </CajonCorte>
        {Array.from({length: 6}, (_, i) => {
          const ts = tSu + i * 0.1, q = prog(t, ts, ts + 0.9);
          return q > 0 ? <Nube key={i} x={lerp(520, 240 + (i % 3) * 60, q) + Math.sin(q * 6 + i) * 30} y={lerp(900, 1330 - (i % 2) * 60, easeIn(q))} s={0.4 + q * 0.25} lleno={lerp(0.1, 1, lleno)} t={t} /> : null;
        })}
        <Rot x={300} y={720} ax={430} ay={960} k={prog(t, tGa, tGa + 0.25)}>gas</Rot>
      </Cam>
      <Vin />
    </g>
  );
};

// e9 · Papa a oscuras, sin manzana; cebolla y ajo, al aire.
const EscOrden: React.FC<E> = ({t, d, c}) => {
  const tOs = c('oscuras'), tMa = c('manzana'), tCe = c('cebolla'), tAi = c('aire');
  const sube = ease(prog(t, tCe - 0.12, tCe + 0.12));
  const osc = lerp(0.25, 1, ease(prog(t, tOs - 0.08, tOs + 0.2)));
  const fuera = easeIn(prog(t, tMa - 0.05, tMa + 0.35));
  const ai = prog(t, tAi - 0.2, tAi + 0.3);
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={lerp(1.32, 1.24, sube)} fx={lerp(600, 560, sube)} fy={lerp(1190, 990, sube)} rot={0}>
        <AlacenaFondo t={t} frente={<HojasFrente t={t} lado={1} />}>
          <FrascosArriba />
          <Frasco x={330} y={S2} h={200} w={110} c="#E8C060" c2="#FFF0B0" tapa="#5A3014" />
          <Sombra x={740} y={S2 + 4} rx={200} />
          <Cebolla x={700} y={S2 - 192} s={0.95} r={Math.sin(t * 4) * 6 * ai} t={t} boca={ai > 0.3 ? 'risa' : 'feliz'} mx={0.3} sq={golpe(t, tCe, 0.25)} />
          <Ajo x={835} y={S2 - 150} s={0.66} r={Math.sin(t * 4 + 1) * 7 * ai} t={t} boca="feliz" mx={-0.4} />
          <Canasta x={740} y={S2 - 150} w={380} h={150} hueco={ai} />
          <Aire x={140} y={S2 - 260} w={850} t={t} k={ai} amp={26} />
          <Aire x={140} y={S2 - 80} w={850} t={t} k={ai} amp={16} fase={2} grosor={8} />
          <Visto x={540} y={S2 - 300} k={prog(t, tAi + 0.1, tAi + 0.35)} s={0.9} />
          <Sombra x={330 - fuera * 700} y={PISO + 4} rx={120} />
          <Manzana x={330 - fuera * 700} y={PISO - 112} s={0.88} r={-fuera * 40} t={t} boca={fuera > 0 ? 'o' : 'feliz'} mx={-1} />
          {fuera > 0 && fuera < 1 ? [0, 1, 2].map((i) => <line key={i} x1={420 - fuera * 700 + i * 30} y1={PISO - 160 + i * 50} x2={560 - fuera * 500 + i * 30} y2={PISO - 160 + i * 50} stroke="#FFF0D0" strokeWidth={8} strokeLinecap="round" opacity={0.7} />) : null}
          <CajonCorte x={530} y={1340} w={340} h={220} t={t} osc={osc}>
            <ellipse cx={620} cy={1520} rx={80} ry={24} fill="#E8E2F4" />
            <Papa x={710} y={1468} s={0.68} t={t} sueno={lerp(0.3, 1, osc)} boca="feliz" />
            <Zzz x={790} y={1420} t={t} k={prog(t, tOs, tOs + 0.3)} s={0.6} />
          </CajonCorte>
          <Visto x={460} y={1400} k={prog(t, tOs + 0.1, tOs + 0.35)} s={0.8} />
        </AlacenaFondo>
      </Cam>
      <Vin />
    </g>
  );
};

// e10 · Mándaselo a quien lo guarda todo junto.
const EscManda: React.FC<E> = ({t, d, c}) => {
  const tMa = c('Mándaselo'), tTo = c('todo'), tJu = c('junto');
  const vuela = prog(t, tMa + 0.05, tMa + 0.5);
  const infla = golpe(t, tTo, 0.3) + golpe(t, tJu, 0.3);
  const salta = prog(t, tJu, tJu + 0.4);
  return (
    <g>
      <LuzDefs /><MisDefs />
      <defs><clipPath id="pcRed"><path d="M150 900 C130 1080 170 1360 400 1380 C640 1390 690 1100 650 900 C560 860 250 860 150 900 Z" /></clipPath></defs>
      <Cam z={lerp(1.22, 1.14, easeOut(prog(t, 0, 0.4))) + infla * 0.02} fx={560} fy={870} rot={Math.sin(t * 2) * 0.5}>
        <Fondo t={t} tono="crema" mesa={1370} />
        <Sombra x={410} y={1385} rx={280} />
        <g transform={`translate(410 1140) scale(${1 + infla * 0.06}) translate(-410 -1140)`}>
          <Manzana x={500} y={960} s={0.6} t={t} boca="o" mx={0.6} sq={infla} />
          <Ajo x={280 + salta * 40} y={980 - Math.sin(salta * Math.PI) * 260} s={0.55} r={salta * 30} t={t} boca="o" mx={0.5} />
          <Cebolla x={500} y={1160} s={0.72} t={t} boca="triste" mx={-0.5} sq={infla} />
          <Papa x={320} y={1220} s={0.82} t={t} boca="triste" mx={0.5} sq={infla} />
          <g clipPath="url(#pcRed)">
            {Array.from({length: 16}, (_, i) => <line key={i} x1={60 + i * 50} y1={860} x2={-240 + i * 50} y2={1400} stroke="#E8452C" strokeWidth={6} opacity={0.85} />)}
            {Array.from({length: 16}, (_, i) => <line key={`b${i}`} x1={-60 + i * 50} y1={860} x2={240 + i * 50} y2={1400} stroke="#E8452C" strokeWidth={6} opacity={0.85} />)}
          </g>
          <path d="M150 900 C130 1080 170 1360 400 1380 C640 1390 690 1100 650 900" stroke="#C0301C" strokeWidth={8} fill="none" />
          <path d="M150 900 C300 870 520 870 650 900" stroke="#C0301C" strokeWidth={10} fill="none" />
        </g>
        {/* móvil sencillo con botón de enviar */}
        <g transform={`translate(830 1080) rotate(${-6 + Math.sin(t * 2) * 2}) scale(${1 + golpe(t, tMa + 0.5, 0.3) * 0.08})`}>
          <rect x={-130} y={-250} width={260} height={500} rx={40} fill="#1A1A1A" />
          <rect x={-116} y={-234} width={232} height={468} rx={30} fill="#F7F3E8" />
          <rect x={-116} y={-234} width={232} height={80} rx={30} fill="#2F9468" />
          <circle cx={0} cy={20} r={70 + golpe(t, tMa, 0.4) * 20} fill="#2F9468" />
          <path d="M-30 -6 L40 20 L-30 46 L-18 20 Z" fill="#fff" />
          <Txt x={0} y={160} s={44} c="#1E6A4A">Enviar</Txt>
        </g>
        {vuela > 0 && vuela < 1 ? <Sobre x={lerp(420, 830, vuela)} y={lerp(900, 1100, vuela) - Math.sin(vuela * Math.PI) * 300} s={0.8} r={vuela * 20 - 10} /> : null}
        <Chispas x={830} y={1100} k={prog(t, tMa + 0.5, tMa + 0.9)} r={200} c="#7CF0C0" />
      </Cam>
      <Vin />
    </g>
  );
};

// e11 · Papa en cajón oscuro, cebolla y ajo en canasta abierta.
const EscRegla: React.FC<E> = ({t, d, c}) => {
  const tCj = c('cajón'), tOs = c('oscuro'), tCe = c('cebolla'), tAj = c('ajo'), tCa = c('canasta'), tAb = c('abierta');
  if (t < tCe - 0.05) {
    const salto = prog(t, 0, tCj);
    const osc = lerp(0.2, 1, ease(prog(t, tOs - 0.05, tOs + 0.2)));
    return (
      <g>
        <LuzDefs /><MisDefs />
        <Cam z={1.12 + golpe(t, tCj, 0.3) * 0.05} fx={540} fy={900} rot={0}>
          <rect x={-500} y={-500} width={2080} height={3000} fill="url(#pcPared)" />
          <Ventana x={680} y={480} w={300} h={330} t={t} />
          <Cortinita x={60} y={470} w={520} h={80} t={t} />
          <CajonCorte x={120} y={980} w={840} h={480} t={t} osc={osc} luna={prog(t, tOs, tOs + 0.3)}>
            <ellipse cx={420} cy={1410} rx={180} ry={40} fill="#E8E2F4" />
            <Papa x={lerp(200, 540, salto)} y={lerp(700, 1300, salto) - Math.sin(salto * Math.PI) * 300} s={1.25} r={salto < 1 ? salto * 360 : 0} t={t} sq={golpe(t, tCj, 0.3)} sueno={lerp(0, 0.85, prog(t, tOs, tOs + 0.3))} boca={salto < 1 ? 'risa' : 'feliz'} />
            <Zzz x={720} y={1180} t={t} k={prog(t, tOs, tOs + 0.3)} />
          </CajonCorte>
          <Visto x={830} y={880} k={prog(t, tOs, tOs + 0.25)} />
          <rect x={-500} y={1490} width={2080} height={600} fill="#5A3418" />
        </Cam>
        <Vin />
      </g>
    );
  }
  const tl = t - tCe;
  const sc = prog(t, tCe - 0.05, tCe + 0.35), sa = prog(t, tAj - 0.05, tAj + 0.35);
  const ab = prog(t, tAb - 0.1, tAb + 0.3);
  const noche = prog(t, d - 0.28, d);
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={lerp(1.3, 1.15, easeOut(prog(tl, 0, 0.35)))} fx={540} fy={900} rot={0}>
        <Despensa t={t} y={1360} />
        <FrascosArriba />
        <Sombra x={540} y={1364} rx={320} />
        <Cebolla x={lerp(-100, 420, sc)} y={lerp(1000, 1100, sc) - Math.sin(sc * Math.PI) * 350} s={1.05} r={sc < 1 ? -sc * 360 : Math.sin(t * 4) * 5 * ab} t={t} boca="risa" mx={0.5} sq={golpe(t, tCe + 0.35, 0.3)} />
        <Ajo x={lerp(1180, 680, sa)} y={lerp(1050, 1140, sa) - Math.sin(sa * Math.PI) * 350} s={0.85} r={sa < 1 ? sa * 360 : Math.sin(t * 4 + 1) * 6 * ab} t={t} boca="risa" mx={-0.5} sq={golpe(t, tAj + 0.35, 0.3)} />
        <Canasta x={540} y={1190} w={620} h={170} hueco={ab} />
        <Aire x={-100} y={900} w={1280} t={t} k={ab} amp={26} />
        <Aire x={-100} y={1260} w={1280} t={t} k={ab} amp={14} fase={2} grosor={8} />
        <Visto x={850} y={760} k={prog(t, tCa, tCa + 0.25)} />
        <Rot x={300} y={700} ax={420} ay={900} k={ab}>abierta</Rot>
      </Cam>
      {noche > 0 ? <rect x={0} y={0} width={1080} height={1920} fill="#0A1024" opacity={noche * 0.85} /> : null}
      <Vin />
    </g>
  );
};

// Cocina de noche / de día con la alacena a la derecha (problema y caluru comparten sitio)
const Cocina: React.FC<{t: number; calida: number; abre: number; children?: React.ReactNode}> = ({t, calida, abre, children}) => (
  <g>
    <rect x={-500} y={-500} width={2080} height={3000} fill="url(#pcParedN)" />
    <rect x={-500} y={-500} width={2080} height={3000} fill="url(#pcPared)" opacity={calida} />
    <Ventana x={-60} y={480} w={260} h={360} t={t} noche={1 - calida} />
    <rect x={-500} y={1480} width={2080} height={600} fill="#4A2A16" />
    <rect x={-500} y={1480} width={2080} height={20} fill="#C89060" opacity={0.6} />
    {/* alacena */}
    <g filter="url(#pcMadV)"><rect x={540} y={660} width={500} height={820} rx={16} fill="url(#pcMadera)" /></g>
    <rect x={570} y={690} width={440} height={760} fill={calida > 0.5 ? 'url(#pcInterior)' : '#20304E'} />
    <rect x={570} y={690} width={440} height={760} fill="#BFE4FF" opacity={(1 - calida) * 0.18 * abre} />
    <rect x={560} y={1010} width={460} height={24} fill="#E0A868" />
    <rect x={560} y={1270} width={460} height={24} fill="#E0A868" />
    {children}
    <g transform={`translate(1040 0) scale(${1 - abre * 1.25} 1) translate(-1040 0)`}>
      <g filter="url(#pcMadV)"><rect x={570} y={690} width={470} height={760} rx={10} fill="url(#pcMaderaO)" /></g>
      <rect x={610} y={730} width={390} height={300} rx={10} fill="#000" opacity={0.12} />
      <rect x={610} y={1080} width={390} height={330} rx={10} fill="#000" opacity={0.12} />
      <circle cx={610} cy={1070} r={16} fill="#E8C070" />
    </g>
    {abre > 0 && calida < 0.5 ? <path d="M570 700 L1010 700 L700 1480 L-100 1480 Z" fill="#BFE4FF" opacity={0.12 * abre} /> : null}
  </g>
);

// e12 · Son las nueve, abres la alacena y no sabes qué cenar.
const EscProblema: React.FC<E> = ({t, d, c}) => {
  const tNu = c('nueve'), tAb = c('abres'), tNo = c('no'), tSa = c('sabes'), tCn = c('cenar');
  const hora = lerp(8.4, 9, easeOut(prog(t, 0, tNu)));
  const abre = easeOut(prog(t, tAb - 0.05, tAb + 0.35));
  const mano = prog(t, tNo - 0.45, tNo - 0.05);
  const cerca = t >= tNo - 0.03;
  const n = cerca ? Math.min(4, 1 + Math.floor((t - tNo) / 0.2)) : 0;
  const pos: [number, number][] = [[800, 600], [200, 560], [900, 1290], [780, 1480]];
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={cerca ? lerp(1.3, 1.42, ease(prog(t, tNo, d))) : lerp(1.0, 1.06, ease(prog(t, 0, tNo)))} fx={cerca ? 420 : 540} fy={cerca ? 960 : 1060} rot={0}>
        <Cocina t={t} calida={0} abre={abre}>
          <Papa x={700} y={940} s={0.55} t={t} brotes={1} verde={0.55} boca="triste" mx={-0.8} />
          <Cebolla x={890} y={940} s={0.5} t={t} blanda={1} boca="triste" mx={-0.8} />
          <ellipse cx={780} cy={1260} rx={60} ry={10} fill="#8A6A4A" opacity={0.5} />
        </Cocina>
        <Reloj x={830} y={560} hora={hora} s={0.85} sq={golpe(t, tNu, 0.35)} />
        <Persona x={300} y={920} s={1.0} t={t} boca="triste" mx={0.8} my={0.1} mano={mano} triste={1} />
      </Cam>
      {pos.slice(0, n).map(([a, b], i) => <Preg key={i} x={a} y={b} k={prog(t, tNo + i * 0.2, tNo + i * 0.2 + 0.2)} s={0.75 + 0.1 * golpe(t, tCn, 0.3)} r={Math.sin(t * 6 + i) * 12} />)}
      <Vin />
    </g>
  );
};

const PlanIcono: React.FC<{tipo: 'papa' | 'cebolla' | 'ajo'; t: number}> = ({tipo, t}) => (
  <g>
    <circle r={60} fill="#FFF1DA" stroke="#2A1710" strokeWidth={5} />
    {tipo === 'papa' ? <Papa x={0} y={6} s={0.34} t={t} /> : tipo === 'cebolla' ? <Cebolla x={0} y={10} s={0.3} t={t} /> : <Ajo x={0} y={10} s={0.38} t={t} />}
  </g>
);

// e13 · Con Caluru la semana ya está decidida: abres, cocinas y respiras.
const EscCaluru: React.FC<E> = ({t, d, c}) => {
  const tSe = c('semana'), tDe = c('decidida'), tAb = c('abres'), tCo = c('cocinas'), tRe = c('respiras');
  if (t < tAb - 0.05) {
    const hoy = t > tSe ? Math.min(6, Math.floor((t - tSe) * 9)) : 2;
    return (
      <g>
        <LuzDefs /><MisDefs />
        <Cam z={lerp(1.04, 1.1, ease(prog(t, 0, tAb)))} fx={560} fy={1020} rot={0}>
          <rect x={-500} y={-500} width={2080} height={3000} fill="url(#pcPared)" />
          <circle cx={560} cy={1000} r={700} fill="url(#pcCalido)" />
          <Ventana x={-80} y={460} w={300} h={380} t={t} />
          <rect x={-500} y={1480} width={2080} height={600} fill="url(#pcMesa)" />
          <Movil id="pcPlan" x={610} y={1075} s={0.88} entra={1} sub="Plan de la semana" brillo={golpe(t, tDe, 0.6)}>
            <PantallaPlan t={t} tDias={-1} tFilas={-1} hoy={hoy} destaca={0} tDestaca={tDe} filas={[
              {titulo: 'Tortilla de papa', sub: 'Lunes · cena', icono: <PlanIcono tipo="papa" t={t} />},
              {titulo: 'Sopa de cebolla', sub: 'Martes · cena', icono: <PlanIcono tipo="cebolla" t={t} />},
              {titulo: 'Pollo al ajillo', sub: 'Miércoles · cena', icono: <PlanIcono tipo="ajo" t={t} />},
              {titulo: 'Papas al horno', sub: 'Jueves · cena', icono: <PlanIcono tipo="papa" t={t + 1} />},
            ]} />
          </Movil>
          <Sombra x={150} y={1534} rx={110} />
          <Papa x={150} y={1440} s={0.72} t={t} boca="risa" mx={0.8} my={-0.6} sq={golpe(t, tSe, 0.25)} />
          <Cebolla x={150} y={1150} s={0.58} t={t} boca="feliz" mx={0.8} my={-0.4} sq={golpe(t, tDe, 0.25)} />
          <Ajo x={160} y={860} s={0.52} t={t} boca="feliz" mx={0.8} my={0.2} />
          <Manzana x={990} y={900} s={0.46} t={t} boca="feliz" mx={-0.8} my={0.2} />
          <Visto x={900} y={680} k={prog(t, tDe, tDe + 0.25)} s={1.1} />
        </Cam>
        <Vin />
      </g>
    );
  }
  const tl = t - tAb;
  const olla = back(prog(t, tCo - 0.1, tCo + 0.2));
  const resp = ease(prog(t, tRe - 0.05, tRe + 0.35));
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={lerp(1.12, 1.02, easeOut(prog(tl, 0, 0.4)))} fx={540} fy={1060} rot={0}>
        <Cocina t={t} calida={1} abre={1}>
          <Cebolla x={720} y={920} s={0.5} t={t} boca="feliz" mx={-0.8} />
          <Ajo x={830} y={950} s={0.4} t={t} boca="feliz" mx={-0.8} />
          <Canasta x={780} y={950} w={300} h={70} />
          <rect x={600} y={1110} width={380} height={150} fill="#16213E" />
          <Papa x={790} y={1200} s={0.42} t={t} sueno={0.9} boca="feliz" />
        </Cocina>
        <circle cx={300} cy={900} r={500} fill="url(#pcCalido)" opacity={0.6 + resp * 0.4} />
        <Reloj x={830} y={560} hora={9} s={0.85} />
        <Persona x={300} y={920} s={1.0} t={t} boca={resp > 0.3 ? 'risa' : 'feliz'} mx={0.3} my={0} mano={0} triste={0} baja={resp} ojosCerrados={resp * 0.8} />
        {resp > 0 ? <Vaho t={t} x={330} y={930} w={60} n={4} alto={160} o={0.6 * (1 - prog(t, tRe + 0.4, d))} /> : null}
        {olla > 0 ? <g transform={`translate(0 ${(1 - olla) * 200})`}><Olla x={660} y={1480} s={0.85} t={t} /></g> : null}
      </Cam>
      <Vin />
    </g>
  );
};

// e14 · Si tienes iPhone, comenta APP y te envío Caluru.
const EscCTA: React.FC<E> = ({t, d, c}) => {
  const tCo = c('comenta'), tAp = c('APP'), tEn = c('envío');
  const fin = ease(prog(t, d - 0.5, d));
  const salta = (i: number) => Math.abs(Math.sin(t * 5 + i)) * 20 + golpe(t, tAp, 0.35) * 40 + golpe(t, tEn + 0.2, 0.35) * 40;
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={lerp(lerp(1.12, 1.0, easeOut(prog(t, 0, 0.6))), 1.0, fin)} fx={540} fy={lerp(1000, 1040, fin)} rot={0}>
        <AlacenaFondo t={t}>
          <FrascosArriba />
          <Canasta x={740} y={S2 - 150} w={380} h={150} />
        </AlacenaFondo>
        <rect x={-500} y={-500} width={2080} height={3000} fill="#1A0C06" opacity={0.42 * (1 - fin * 0.6)} />
        <Sombra x={210} y={1500} rx={120} />
        <Papa x={210} y={1400 - salta(0)} s={0.8} t={t} boca="risa" mx={0.5} my={-0.6} />
        <Sombra x={440} y={1500} rx={100} />
        <Manzana x={440} y={1410 - salta(1)} s={0.68} t={t} boca="risa" mx={0.3} my={-0.6} />
        <Sombra x={650} y={1500} rx={110} />
        <Cebolla x={650} y={1390 - salta(2)} s={0.75} t={t} boca="risa" mx={-0.3} my={-0.6} />
        <Sombra x={850} y={1500} rx={90} />
        <Ajo x={850} y={1420 - salta(3)} s={0.62} t={t} boca="risa" mx={-0.5} my={-0.6} />
      </Cam>
      <ComentarioAPP t={t} tCom={tCo} tApp={0} tEnv={tEn} avatar={<Papa x={0} y={4} s={0.4} t={t} />} x={540} y={700} tarjetaPos={{x: 540, y: 1110}} tarjetaDesde="abajo" />
      <Vin />
    </g>
  );
};

export const tramos: Tramo[] = [
  {de: 0, a: 0, C: EscGancho},
  {de: 1, a: 1, C: EscCamas},
  {de: 2, a: 2, C: EscOscuro},
  {de: 3, a: 3, C: EscAgua},
  {de: 4, a: 4, C: EscDuda},
  {de: 5, a: 5, C: EscAire},
  {de: 6, a: 6, C: EscBrota},
  {de: 7, a: 7, C: EscVerde},
  {de: 8, a: 8, C: EscGas},
  {de: 9, a: 9, C: EscOrden},
  {de: 10, a: 10, C: EscManda},
  {de: 11, a: 11, C: EscRegla},
  {de: 12, a: 12, C: EscProblema},
  {de: 13, a: 13, C: EscCaluru},
  {de: 14, a: 14, C: EscCTA},
];

