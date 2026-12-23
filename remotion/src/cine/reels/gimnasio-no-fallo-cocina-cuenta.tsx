import React from 'react';
import {Cam, Txt, Fuente, back, clamp, ease, easeIn, easeOut, golpe, lerp, prog, rnd, E, P, Tramo} from '../base';
import {LuzDefs, Vol, G, Sombra, Vin, Cara, Rot} from '../luz';
import {Movil, PantallaMacros, ComentarioAPP} from '../kit';

// Reel «El gimnasio no falló: faltaba contar la cocina». Mundo: gimnasio de barrio con una cocina pegada,
// un muñeco de madera que entrena sin parar y un marcador de pared que suma lo que se cuela.

type Bc = 'feliz' | 'o' | 'triste' | 'risa';

const MisDefs: React.FC = () => (
  <defs>
    <Vol id="mxMad" b={9} s="#6A3812" so={0.5} lo={0.55} e={0.5} ex={30} />
    <Vol id="mxVid" b={16} s="#8C7A3C" so={0.38} lo={0.7} e={0.9} ex={40} />
    <Vol id="mxLat" b={12} s="#4A0508" so={0.5} lo={0.5} e={0.9} ex={46} />
    <Vol id="mxPaq" b={10} s="#2A1030" so={0.45} lo={0.55} e={0.8} ex={30} />
    <Vol id="mxPiel" b={14} s="#8A4A2A" so={0.45} lo={0.45} e={0.3} ex={24} />
    <Vol id="mxMet" b={7} s="#30363C" so={0.5} lo={0.7} e={1} ex={50} />
    <Vol id="mxTela" b={12} s="#3A0A10" so={0.5} lo={0.35} e={0.2} ex={20} tex={['0.04', 2]} />
    <linearGradient id="mxMadG" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#F4D29C" /><stop offset="0.55" stopColor="#D9A063" /><stop offset="1" stopColor="#A8682E" /></linearGradient>
    <G id="mxMayo" c={[[0, '#FFFEF6'], [0.55, '#FFF4C8'], [1, '#E6CC7E']]} />
    <linearGradient id="mxCristal" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#fff" stopOpacity="0.6" /><stop offset="0.16" stopColor="#fff" stopOpacity="0.08" /><stop offset="0.82" stopColor="#fff" stopOpacity="0.02" /><stop offset="1" stopColor="#fff" stopOpacity="0.4" /></linearGradient>
    <linearGradient id="mxTapa" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#173EA8" /><stop offset="0.35" stopColor="#4C86FF" /><stop offset="1" stopColor="#10287A" /></linearGradient>
    <linearGradient id="mxLataG" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#7E0A10" /><stop offset="0.3" stopColor="#E3262E" /><stop offset="0.44" stopColor="#FF8080" /><stop offset="0.6" stopColor="#D81E26" /><stop offset="1" stopColor="#6E080C" /></linearGradient>
    <linearGradient id="mxAlu" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#7E8890" /><stop offset="0.4" stopColor="#EEF2F5" /><stop offset="1" stopColor="#626B73" /></linearGradient>
    <linearGradient id="mxPared" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0A1A52" /><stop offset="1" stopColor="#1E46C8" /></linearGradient>
    <linearGradient id="mxAzulejo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#F6F8FA" /><stop offset="1" stopColor="#C4CEDA" /></linearGradient>
    <linearGradient id="mxSuelo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#4E5864" /><stop offset="1" stopColor="#20252C" /></linearGradient>
    <linearGradient id="mxEnc" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#F6D8A8" /><stop offset="0.3" stopColor="#E2B176" /><stop offset="1" stopColor="#A66C38" /></linearGradient>
    <linearGradient id="mxMueble" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#7A4C28" /><stop offset="1" stopColor="#3E220E" /></linearGradient>
    <linearGradient id="mxFocoA" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8FD0FF" stopOpacity="0.8" /><stop offset="1" stopColor="#8FD0FF" stopOpacity="0" /></linearGradient>
    <linearGradient id="mxFocoY" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFE07A" stopOpacity="0.85" /><stop offset="1" stopColor="#FFE07A" stopOpacity="0" /></linearGradient>
    <G id="mxArroz" c={[[0, '#FFFFFF'], [0.6, '#F7F2E6'], [1, '#D6CBB0']]} />
    <G id="mxHalo" cx="50%" cy="50%" r="50%" c={[[0, '#FFF6C8', 0.95], [0.5, '#FFE27A', 0.4], [1, '#FFE27A', 0]]} />
    <G id="mxHaloA" cx="50%" cy="50%" r="50%" c={[[0, '#D6EEFF', 0.95], [0.5, '#5AB0FF', 0.4], [1, '#5AB0FF', 0]]} />
    <G id="mxHaloR" cx="50%" cy="50%" r="50%" c={[[0, '#FFD0C8', 0.9], [0.5, '#FF4A3A', 0.35], [1, '#FF4A3A', 0]]} />
    <G id="mxPlato" cx="45%" cy="40%" r="60%" c={[[0, '#FFFFFF'], [0.78, '#EEF0F2'], [1, '#B9C1C8']]} />
    <linearGradient id="mxNoche" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#081028" /><stop offset="1" stopColor="#26204A" /></linearGradient>
    <linearGradient id="mxAlba" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FF9E6A" /><stop offset="1" stopColor="#FFE6A8" /></linearGradient>
    <G id="mxLamp" cx="50%" cy="10%" r="90%" c={[[0, '#FFE6A8', 0.9], [0.45, '#FFB45A', 0.32], [1, '#FFB45A', 0]]} />
    <linearGradient id="mxPan" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#F8CC7E" /><stop offset="1" stopColor="#C2802F" /></linearGradient>
    <linearGradient id="mxBolsa" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#4E1478" /><stop offset="0.4" stopColor="#A24CE0" /><stop offset="1" stopColor="#40106A" /></linearGradient>
    <linearGradient id="mxCaja" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#E0661A" /><stop offset="1" stopColor="#FFAE40" /></linearGradient>
    <linearGradient id="mxBarra" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#46DA94" /><stop offset="1" stopColor="#11784A" /></linearGradient>
    <linearGradient id="mxCola" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8A3A14" /><stop offset="1" stopColor="#260A03" /></linearGradient>
    <linearGradient id="mxClinica" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#CFE9F6" /><stop offset="1" stopColor="#8EC4DE" /></linearGradient>
    <linearGradient id="mxBano" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1A5C6A" /><stop offset="1" stopColor="#2E8C96" /></linearGradient>
    <linearGradient id="mxSuper" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#E9EEF2" /><stop offset="1" stopColor="#B9C4CC" /></linearGradient>
    <linearGradient id="mxJersey" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#3E9A72" /><stop offset="1" stopColor="#1C5C42" /></linearGradient>
    <G id="mxPielG" cx="40%" cy="34%" r="75%" c={[[0, '#F8CDA6'], [0.7, '#E9A97C'], [1, '#C98557']]} />
  </defs>
);

// ───────────── utilidades ─────────────
// codo de un brazo de dos segmentos (hombro s → mano h); fuera = -1 brazo izquierdo, 1 derecho
const codo = (s: P, h: P, L1: number, fuera: number): [P, P] => {
  let dx = h.x - s.x, dy = h.y - s.y;
  let d = Math.hypot(dx, dy) || 0.01;
  const mx = 2 * L1 - 1;
  if (d > mx) { dx *= mx / d; dy *= mx / d; d = mx; }
  const a = Math.sqrt(Math.max(0, L1 * L1 - (d * d) / 4)), nx = -dy / d, ny = dx / d;
  const m = {x: s.x + dx / 2, y: s.y + dy / 2};
  const e1 = {x: m.x + nx * a, y: m.y + ny * a}, e2 = {x: m.x - nx * a, y: m.y - ny * a};
  const sc = (e: P) => e.x * fuera + e.y * 0.35;
  return [sc(e1) >= sc(e2) ? e1 : e2, {x: s.x + dx, y: s.y + dy}];
};
const GOTA = 'M0 -16 C8 -4 11 4 0 11 C-11 4 -8 -4 0 -16 Z';
const CORA = 'M0 10 C-34 -14 -16 -38 0 -20 C16 -38 34 -14 0 10 Z';

// ───────────── el muñeco de madera articulado (protagonista que entrena) ─────────────
const MAD = '#D9A063', JUN = '#B97B42';
const Muneco: React.FC<{x: number; y: number; s?: number; t: number; mI?: P; mD?: P; boca?: Bc; mx?: number; my?: number; sudor?: number; pesa?: boolean; manc?: boolean; botella?: boolean; r?: number; fase?: number; brillo?: number; lengua?: number; sinF?: boolean}> = ({x, y, s = 1, t, mI, mD, boca = 'feliz', mx = 0, my = 0, sudor = 0, pesa = false, manc = false, botella = false, r = 0, fase = 0, brillo = 0, lengua = 0, sinF = false}) => {
  const SI: P = {x: -66, y: -394}, SD: P = {x: 66, y: -394};
  const [cI, hI] = codo(SI, mI ?? {x: -96, y: -228}, 98, -1);
  const [cD, hD] = codo(SD, mD ?? {x: 96, y: -228}, 98, 1);
  const bob = Math.sin(t * 2.2 + fase) * 3;
  const by = (hI.y + hD.y) / 2;
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
      {brillo > 0 ? <ellipse cy={-300} rx={300} ry={360} fill="url(#mxHaloA)" opacity={brillo} /> : null}
      <g filter={sinF ? undefined : 'url(#mxMad)'}>
        {[-1, 1].map((l) => (
          <g key={l}>
            <line x1={l * 30} y1={-232} x2={l * 36} y2={-120} stroke={MAD} strokeWidth={34} strokeLinecap="round" />
            <line x1={l * 36} y1={-120} x2={l * 40} y2={-16} stroke={MAD} strokeWidth={30} strokeLinecap="round" />
            <circle cx={l * 36} cy={-120} r={20} fill={JUN} />
            <ellipse cx={l * 50} cy={-9} rx={34} ry={14} fill={MAD} />
          </g>
        ))}
        <ellipse cy={-238} rx={60} ry={36} fill="url(#mxMadG)" />
        <circle cy={-284} r={26} fill={JUN} />
        <ellipse cy={-350} rx={76} ry={72} fill="url(#mxMadG)" />
        <rect x={-13} y={-442 + bob} width={26} height={44} fill={JUN} />
        <ellipse cy={-484 + bob} rx={52} ry={58} fill="url(#mxMadG)" />
        {pesa ? (
          <g>
            <line x1={hI.x - 210} y1={by} x2={hD.x + 210} y2={by} stroke="#A9B3BC" strokeWidth={13} strokeLinecap="round" />
            {[-1, 1].map((l) => {
              const ex = l < 0 ? hI.x - 170 : hD.x + 170;
              return (
                <g key={l}>
                  <rect x={ex - 15} y={by - 82} width={30} height={164} rx={8} fill="#1F5FFF" />
                  <rect x={ex + l * 22 - 10} y={by - 58} width={20} height={116} rx={6} fill="#E8333A" />
                </g>
              );
            })}
          </g>
        ) : null}
        {[[SI, cI, hI], [SD, cD, hD]].map(([a, b, h], i) => (
          <g key={i}>
            <line x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke={MAD} strokeWidth={30} strokeLinecap="round" />
            <line x1={b.x} y1={b.y} x2={h.x} y2={h.y} stroke={MAD} strokeWidth={27} strokeLinecap="round" />
            <circle cx={a.x} cy={a.y} r={19} fill={JUN} />
            <circle cx={b.x} cy={b.y} r={17} fill={JUN} />
            <circle cx={h.x} cy={h.y} r={21} fill={MAD} />
          </g>
        ))}
        {manc ? (
          <g transform={`translate(${hD.x} ${hD.y})`}>
            <rect x={-50} y={-6} width={100} height={12} rx={6} fill="#8E98A0" />
            <rect x={-62} y={-30} width={22} height={60} rx={6} fill="#2B2F36" /><rect x={40} y={-30} width={22} height={60} rx={6} fill="#2B2F36" />
          </g>
        ) : null}
        {botella ? (
          <g transform={`translate(${hD.x} ${hD.y}) rotate(-30)`}>
            <rect x={-20} y={-90} width={40} height={110} rx={14} fill="#7FD0FF" opacity={0.9} />
            <rect x={-12} y={-108} width={24} height={22} rx={5} fill="#1F5FFF" />
          </g>
        ) : null}
      </g>
      <path d="M-40 -380 Q-10 -372 0 -350 M30 -330 Q50 -320 56 -300" stroke="#9A5E2A" strokeWidth={4} fill="none" opacity={0.5} />
      <path d="M-26 -526 Q-8 -536 14 -532" stroke="#fff" strokeWidth={8} fill="none" opacity={0.45} strokeLinecap="round" />
      <Cara t={t + fase} x={0} y={-490 + bob} s={0.36} mx={mx} my={my} boca={boca} />
      {lengua > 0 ? <ellipse cx={8} cy={-458 + bob} rx={10} ry={8 * lengua} fill="#E2586A" /> : null}
      {sudor > 0 ? [0, 1, 2, 3].map((i) => {
        const q = (t * 1.9 + i * 0.27 + fase) % 1, l = i % 2 ? 1 : -1;
        return <path key={i} d={GOTA} transform={`translate(${l * (54 + q * 70)} ${-520 + q * 120 + bob}) scale(${1.3 - q * 0.3})`} fill="#A8E4FF" opacity={sudor * (1 - q)} />;
      }) : null}
    </g>
  );
};

// ───────────── bote de mayonesa (el rival) ─────────────
const FRASCO = 'M-112 -24 Q-112 0 -88 0 L88 0 Q112 0 112 -24 L112 -268 Q112 -300 86 -312 L86 -332 L-86 -332 L-86 -312 Q-112 -300 -112 -268 Z';
const DOLLOP = 'M-56 -4 Q-62 -48 -22 -62 Q-8 -94 14 -108 Q6 -84 26 -68 Q62 -52 56 -4 Q0 12 -56 -4 Z';
const Bote: React.FC<{x: number; y: number; s?: number; r?: number; t: number; boca?: Bc; mx?: number; my?: number; sq?: number; guino?: boolean; corazon?: boolean; mI?: P; mD?: P; guantes?: boolean; cuchara?: boolean; tapa?: number; rubor?: number}> = ({x, y, s = 1, r = 0, t, boca = 'feliz', mx = 0, my = 0, sq = 0, guino = false, corazon = false, mI, mD, guantes = false, cuchara = false, tapa = 0, rubor = 0}) => {
  const brazo = (a: P, h: P, l: number) => <path d={`M${a.x} ${a.y} Q${a.x + l * 40} ${(a.y + h.y) / 2 + 30} ${h.x} ${h.y}`} fill="none" stroke="#C9B272" strokeWidth={22} strokeLinecap="round" />;
  const brazoL = (a: P, h: P, l: number) => <path d={`M${a.x} ${a.y} Q${a.x + l * 40} ${(a.y + h.y) / 2 + 30} ${h.x} ${h.y}`} fill="none" stroke="#FFF4CE" strokeWidth={14} strokeLinecap="round" />;
  const AI: P = {x: -106, y: -196}, AD: P = {x: 106, y: -196};
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s * (1 + sq * 0.08)} ${s * (1 - sq * 0.1)})`}>
      {mI ? <g>{brazo(AI, mI, -1)}{brazoL(AI, mI, -1)}</g> : null}
      {mD ? <g>{brazo(AD, mD, 1)}{brazoL(AD, mD, 1)}</g> : null}
      <g filter="url(#mxVid)">
        <path d={FRASCO} fill="url(#mxMayo)" />
        <g transform={`translate(0 ${-tapa})`}>
          <rect x={-96} y={-392} width={192} height={66} rx={14} fill="url(#mxTapa)" />
          {Array.from({length: 11}, (_, i) => <rect key={i} x={-86 + i * 16} y={-384} width={5} height={50} rx={2} fill="#0C2470" opacity={0.35} />)}
        </g>
        <rect x={-112} y={-152} width={224} height={108} fill="#FFD23F" />
        <rect x={-112} y={-152} width={224} height={15} fill="#E2332B" />
        <rect x={-112} y={-59} width={224} height={15} fill="#E2332B" />
      </g>
      {[0, 1, 2, 3, 4].map((i) => {
        const q = (t * 0.25 + rnd(i, 7)) % 1;
        return <circle key={i} cx={-70 + rnd(i, 3) * 140} cy={-30 - q * 110} r={6 + rnd(i, 5) * 7} fill="#F6D56A" opacity={0.45 * Math.sin(q * Math.PI)} />;
      })}
      <path d={FRASCO} fill="url(#mxCristal)" />
      <path d="M-92 -272 Q-97 -160 -92 -40" stroke="#fff" strokeWidth={10} opacity={0.6} strokeLinecap="round" fill="none" />
      <Txt x={0} y={-80} s={52} c="#C8202A">MAYO</Txt>
      <Cara t={t} y={-238} s={0.6} mx={mx} my={my} boca={boca} />
      {rubor > 0 ? <g opacity={rubor}><ellipse cx={-66} cy={-206} rx={26} ry={14} fill="#FF6A6A" opacity={0.7} /><ellipse cx={66} cy={-206} rx={26} ry={14} fill="#FF6A6A" opacity={0.7} /></g> : null}
      {guino ? <g><circle cx={37} cy={-238} r={31} fill="#FFF4CC" /><path d="M17 -236 Q37 -222 57 -236" stroke="#1C100B" strokeWidth={7} fill="none" strokeLinecap="round" /></g> : null}
      {corazon ? [-37, 37].map((ex) => <path key={ex} d={CORA} transform={`translate(${ex} -236) scale(${1.15 + 0.12 * Math.sin(t * 12)})`} fill="#FF2E5C" stroke="#9A0A2A" strokeWidth={3} />) : null}
      {mI ? (guantes ? <g transform={`translate(${mI.x} ${mI.y})`}><circle r={32} fill="#E0262E" /><circle cx={-10} cy={-12} r={10} fill="#fff" opacity={0.45} /></g> : <circle cx={mI.x} cy={mI.y} r={16} fill="#FFF4CE" stroke="#C9B272" strokeWidth={4} />) : null}
      {mD ? (guantes ? <g transform={`translate(${mD.x} ${mD.y})`}><circle r={32} fill="#E0262E" /><circle cx={-10} cy={-12} r={10} fill="#fff" opacity={0.45} /></g> : (
        <g>
          {cuchara ? (
            <g transform={`translate(${mD.x} ${mD.y}) rotate(14)`}>
              <rect x={-7} y={-120} width={14} height={160} rx={7} fill="#C88A4C" />
              <ellipse cy={-138} rx={30} ry={22} fill="#D9A063" />
              <path d={DOLLOP} transform="translate(0 -142) scale(0.46)" fill="#FFF8DC" />
            </g>
          ) : null}
          <circle cx={mD.x} cy={mD.y} r={16} fill="#FFF4CE" stroke="#C9B272" strokeWidth={4} />
        </g>
      )) : null}
    </g>
  );
};

// ───────────── lata de refresco ─────────────
const Lata2: React.FC<{x: number; y: number; s?: number; r?: number; t: number; boca?: Bc; mx?: number; my?: number; sq?: number; abre?: number; mI?: P; mD?: P; rubor?: number}> = ({x, y, s = 1, r = 0, t, boca = 'feliz', mx = 0, my = 0, sq = 0, abre = 0, mI, mD, rubor = 0}) => {
  const AI: P = {x: -74, y: -150}, AD: P = {x: 74, y: -150};
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s * (1 + sq * 0.08)} ${s * (1 - sq * 0.1)})`}>
      {[[AI, mI, -1], [AD, mD, 1]].map(([a, h, l], i) => (h ? (
        <g key={i}>
          <path d={`M${(a as P).x} ${(a as P).y} Q${(a as P).x + (l as number) * 36} ${((a as P).y + (h as P).y) / 2 + 26} ${(h as P).x} ${(h as P).y}`} fill="none" stroke="#7E0A10" strokeWidth={20} strokeLinecap="round" />
          <circle cx={(h as P).x} cy={(h as P).y} r={15} fill="#E3262E" stroke="#7E0A10" strokeWidth={4} />
        </g>
      ) : null))}
      <g filter="url(#mxLat)">
        <rect x={-76} y={-262} width={152} height={248} rx={16} fill="url(#mxLataG)" />
        <path d="M-76 -246 Q-76 -270 -60 -282 L60 -282 Q76 -270 76 -246 Z" fill="url(#mxAlu)" />
        <path d="M-76 -28 Q-76 -2 -58 0 L58 0 Q76 -2 76 -28 Z" fill="url(#mxAlu)" />
        <path d="M-76 -128 C-30 -150 30 -100 76 -122 L76 -100 C30 -78 -30 -128 -76 -106 Z" fill="#fff" />
      </g>
      <ellipse cy={-282} rx={60} ry={11} fill="#D5DCE1" stroke="#8A949C" strokeWidth={3} />
      {abre > 0 ? <ellipse cx={-14} cy={-283} rx={15} ry={5} fill="#2A0C04" /> : null}
      <g transform={`translate(6 -284) rotate(${-abre * 65})`}><rect x={-4} y={-6} width={36} height={12} rx={6} fill="#B9C2C8" stroke="#6C757D" strokeWidth={2} /></g>
      <rect x={-56} y={-240} width={10} height={200} rx={5} fill="#fff" opacity={0.28} />
      <Txt x={0} y={-48} s={44} c="#fff">COLA</Txt>
      <Cara t={t + 0.7} y={-198} s={0.5} mx={mx} my={my} boca={boca} />
      {rubor > 0 ? <g opacity={rubor}><ellipse cx={-52} cy={-170} rx={20} ry={11} fill="#FF9A9A" /><ellipse cx={52} cy={-170} rx={20} ry={11} fill="#FF9A9A" /></g> : null}
    </g>
  );
};

// ───────────── paquetes del súper ─────────────
const Bolsa: React.FC<{x: number; y: number; s?: number; r?: number; t: number; boca?: Bc; mx?: number; my?: number; sq?: number; mano?: number}> = ({x, y, s = 1, r = 0, t, boca = 'feliz', mx = 0, my = 0, sq = 0, mano = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s * (1 + sq * 0.08)} ${s * (1 - sq * 0.1)})`}>
    {mano > 0 ? <g><path d={`M100 -10 Q150 ${-40 - mano * 40} ${140 + Math.sin(t * 14) * 14} ${-90 - mano * 40}`} stroke="#6A1E9A" strokeWidth={16} fill="none" strokeLinecap="round" /><circle cx={140 + Math.sin(t * 14) * 14} cy={-90 - mano * 40} r={15} fill="#C07AF0" /></g> : null}
    <g filter="url(#mxPaq)">
      <path d="M-102 -138 L102 -138 Q118 0 102 140 L-102 140 Q-118 0 -102 -138 Z" fill="url(#mxBolsa)" />
      <path d="M-104 -150 L104 -150 L104 -128 L-104 -128 Z" fill="#C9CED4" />
      <path d="M-104 128 L104 128 L104 150 L-104 150 Z" fill="#C9CED4" />
    </g>
    <path d={`M-104 -150 ${Array.from({length: 13}, (_, i) => `L${-104 + (i + 0.5) * 16} ${i % 2 ? -150 : -162}`).join(' ')} L104 -150 Z`} fill="#C9CED4" />
    {[[-50, 92, -20], [8, 100, 14], [58, 88, -8]].map(([cx, cy, rr], i) => <g key={i} transform={`translate(${cx} ${cy}) rotate(${rr})`}><ellipse rx={36} ry={22} fill="#FFC83C" /><ellipse cx={-6} cy={-4} rx={22} ry={10} fill="#FFE08A" /><circle cx={10} cy={4} r={3} fill="#D9902A" /></g>)}
    <Txt x={0} y={-84} s={44} c="#FFD84A">CHIPS</Txt>
    <Cara t={t + 1.1} y={-12} s={0.46} mx={mx} my={my} boca={boca} />
  </g>
);

const Caja: React.FC<{x: number; y: number; s?: number; r?: number; t: number; boca?: Bc; mx?: number; my?: number; sq?: number}> = ({x, y, s = 1, r = 0, t, boca = 'feliz', mx = 0, my = 0, sq = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s * (1 + sq * 0.08)} ${s * (1 - sq * 0.1)})`}>
    <g filter="url(#mxPaq)">
      <path d="M90 -150 L124 -170 L124 130 L90 150 Z" fill="#B4480E" />
      <path d="M-90 -150 L-56 -170 L124 -170 L90 -150 Z" fill="#FFC870" />
      <rect x={-90} y={-150} width={180} height={300} fill="url(#mxCaja)" />
    </g>
    <path d="M-62 78 Q0 140 62 78 Z" fill="#2E6FE0" />
    {[[-36, 70], [-8, 62], [20, 70], [40, 64], [-20, 76], [8, 74]].map(([a, b], i) => <ellipse key={i} cx={a} cy={b} rx={14} ry={8} fill="#F2B23C" transform={`rotate(${i * 30} ${a} ${b})`} />)}
    <Txt x={0} y={-100} s={36} c="#fff">CEREAL</Txt>
    <Cara t={t + 0.4} y={-28} s={0.44} mx={mx} my={my} boca={boca} />
  </g>
);

const Barrita: React.FC<{x: number; y: number; s?: number; r?: number; t: number; boca?: Bc; mx?: number; my?: number; gafas?: number}> = ({x, y, s = 1, r = 0, t, boca = 'feliz', mx = 0, my = 0, gafas = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <g filter="url(#mxPaq)">
      <rect x={-150} y={-50} width={300} height={100} rx={22} fill="url(#mxBarra)" />
      <path d="M-150 -50 L-176 -40 L-166 -20 L-178 0 L-166 20 L-176 40 L-150 50 Z" fill="#9EEFC4" />
      <path d="M150 -50 L176 -40 L166 -20 L178 0 L166 20 L176 40 L150 50 Z" fill="#9EEFC4" />
    </g>
    <Txt x={-74} y={20} s={56} c="#fff">FIT</Txt>
    <Cara t={t + 1.6} x={66} y={-14} s={0.34} mx={mx} my={my} boca={boca} />
    {gafas > 0 ? (
      <g transform={`translate(0 ${-(1 - gafas) * 120}) rotate(${(1 - gafas) * -30} 66 -14)`} opacity={clamp(gafas * 2)}>
        <rect x={28} y={-30} width={34} height={28} rx={10} fill="#111" /><rect x={70} y={-30} width={34} height={28} rx={10} fill="#111" />
        <path d="M62 -20 L70 -20" stroke="#111" strokeWidth={5} />
        <path d="M44 10 Q66 0 88 10" stroke="#3A2A20" strokeWidth={9} fill="none" strokeLinecap="round" />
      </g>
    ) : null}
  </g>
);

// ───────────── cocina ─────────────
const CucharaP: React.FC<{x: number; y: number; s?: number; r?: number; llena?: number; mango?: number}> = ({x, y, s = 1, r = 0, llena = 1, mango = 300}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <g filter="url(#mxMad)">
      <rect x={-13} y={28} width={26} height={mango} rx={13} fill="#C88A4C" />
      <ellipse rx={64} ry={44} fill="#D9A063" />
    </g>
    <ellipse cy={-2} rx={46} ry={28} fill="#9A5E2A" opacity={0.55} />
    {llena > 0 ? <g transform={`translate(0 6) scale(${llena})`}><path d={DOLLOP} fill="url(#mxMayo)" /><path d="M-30 -30 Q-20 -50 0 -56" stroke="#fff" strokeWidth={8} fill="none" strokeLinecap="round" opacity={0.8} /></g> : null}
  </g>
);

const Cucharita: React.FC<{x: number; y: number; s?: number; r?: number; azucar?: boolean}> = ({x, y, s = 1, r = 0, azucar = true}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <rect x={30} y={-6} width={120} height={12} rx={6} fill="#AEB8C0" />
    <ellipse rx={38} ry={22} fill="#D6DDE2" stroke="#8E98A0" strokeWidth={3} />
    {azucar ? <g><path d="M-34 -2 Q-20 -34 0 -38 Q22 -34 34 -2 Z" fill="#FFFFFF" />{[0, 1, 2, 3, 4, 5].map((i) => <rect key={i} x={-24 + i * 9} y={-20 + (i % 3) * 6} width={5} height={5} fill="#CFD8E0" />)}</g> : null}
  </g>
);

const Taza: React.FC<{x: number; y: number; s?: number; r?: number; t: number; boca?: Bc; mx?: number; my?: number; sq?: number}> = ({x, y, s = 1, r = 0, t, boca = 'feliz', mx = 0, my = 0, sq = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s * (1 + sq * 0.08)} ${s * (1 - sq * 0.1)})`}>
    <path d="M104 -140 C170 -140 170 -50 100 -50" stroke="#2C62C8" strokeWidth={22} fill="none" />
    <g filter="url(#mxLat)"><path d="M-112 -172 L112 -172 Q106 -12 72 0 L-72 0 Q-106 -12 -112 -172 Z" fill="#3C7BE6" /></g>
    <g filter="url(#vMiga)"><path d="M-110 -170 Q-96 -284 0 -296 Q96 -284 110 -170 Z" fill="url(#mxArroz)" /></g>
    {Array.from({length: 26}, (_, i) => {
      const a = rnd(i, 21) * Math.PI, rr = 30 + rnd(i, 22) * 70;
      return <ellipse key={i} cx={Math.cos(a) * rr * 1.2 * (rnd(i, 25) > 0.5 ? 1 : -1)} cy={-178 - Math.sin(a) * rr * 0.9} rx={9} ry={4.5} fill="#fff" stroke="#CFC3A6" strokeWidth={1.5} transform={`rotate(${rnd(i, 23) * 180} ${Math.cos(a) * rr * 1.2 * (rnd(i, 25) > 0.5 ? 1 : -1)} ${-178 - Math.sin(a) * rr * 0.9})`} />;
    })}
    <ellipse cy={-172} rx={112} ry={14} fill="#9CC0FF" opacity={0.5} />
    <Cara t={t + 0.2} y={-112} s={0.5} mx={mx} my={my} boca={boca} />
  </g>
);

// vaso de cristal que se llena de cucharaditas de azúcar (n = 0…10)
const VasoAzucar: React.FC<{x: number; y: number; s?: number; n: number; t: number}> = ({x, y, s = 1, n, t}) => {
  const h = n * 36;
  const ancho = (yy: number) => lerp(92, 112, -yy / 420);
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M-112 -420 L112 -420 L92 0 L-92 0 Z" fill="#DDF2FF" opacity={0.22} />
      {h > 0 ? (
        <g>
          <path d={`M${-ancho(0) + 6} 0 L${-ancho(-h) + 6} ${-h} Q0 ${-h - 30 - Math.sin(t * 4) * 3} ${ancho(-h) - 6} ${-h} L${ancho(0) - 6} 0 Z`} fill="#FBFCFF" />
          {Array.from({length: Math.floor(n)}, (_, i) => <path key={i} d={`M${-ancho(-i * 36) + 8} ${-i * 36 - 4} Q0 ${-i * 36 - 16} ${ancho(-i * 36) - 8} ${-i * 36 - 4}`} stroke="#C8D4E0" strokeWidth={3} fill="none" />)}
          {Array.from({length: 30}, (_, i) => <rect key={`g${i}`} x={-80 + rnd(i, 61) * 160} y={-rnd(i, 62) * h} width={5} height={5} fill="#BFCCDA" opacity={0.8} />)}
        </g>
      ) : null}
      <path d="M-112 -420 L112 -420 L92 0 L-92 0 Z" fill="none" stroke="#fff" strokeWidth={7} opacity={0.85} strokeLinejoin="round" />
      <path d="M-90 -400 L-76 -24" stroke="#fff" strokeWidth={14} opacity={0.45} strokeLinecap="round" />
      <ellipse cy={-420} rx={112} ry={16} fill="none" stroke="#fff" strokeWidth={5} opacity={0.7} />
    </g>
  );
};

// marcador digital de pared
const Marcador: React.FC<{x: number; y: number; w?: number; h?: number; texto: string; col?: string; s?: number; parpa?: number}> = ({x, y, w = 340, h = 130, texto, col = '#FF4A3A', s = 1, parpa = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-w / 2 - 16} y={-h / 2 - 16} width={w + 32} height={h + 32} rx={24} fill="#2A3038" />
    <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={12} fill="#07090C" />
    {Array.from({length: 6}, (_, i) => <line key={i} x1={-w / 2 + 8} x2={w / 2 - 8} y1={-h / 2 + 12 + i * (h - 24) / 5} y2={-h / 2 + 12 + i * (h - 24) / 5} stroke="#1A1E24" strokeWidth={3} />)}
    {texto && parpa < 0.5 ? (
      <g>
        <g filter="url(#b8)" opacity={0.85}><Txt x={0} y={h * 0.2} s={h * 0.56} c={col}>{texto}</Txt></g>
        <Txt x={0} y={h * 0.2} s={h * 0.56} c={col}>{texto}</Txt>
      </g>
    ) : null}
    <circle cx={w / 2 - 6} cy={-h / 2 - 6} r={6} fill={col} opacity={0.6 + 0.4 * Math.sin(x)} />
  </g>
);

const Mancuerna: React.FC<{x: number; y: number; s?: number; r?: number; c?: string}> = ({x, y, s = 1, r = 0, c = '#2B2F36'}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <ellipse cy={34} rx={110} ry={14} fill="#000" opacity={0.25} />
    <g filter="url(#mxMet)">
      <rect x={-70} y={-8} width={140} height={16} rx={8} fill="#A9B3BC" />
      <rect x={-96} y={-36} width={36} height={72} rx={8} fill={c} /><rect x={60} y={-36} width={36} height={72} rx={8} fill={c} />
    </g>
  </g>
);

const Avion: React.FC<{x: number; y: number; s?: number; r?: number}> = ({x, y, s = 1, r = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <path d="M-70 0 L70 -34 L-14 34 L-22 8 Z" fill="#FFFFFF" stroke="#8EA4B8" strokeWidth={3} strokeLinejoin="round" />
    <path d="M-22 8 L70 -34 L-6 14 Z" fill="#D5E2EE" />
  </g>
);

const Interroga: React.FC<{x: number; y: number; s?: number; r?: number; c?: string}> = ({x, y, s = 1, r = 0, c = '#FFD23F'}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <path d="M-44 -50 Q-44 -110 4 -110 Q52 -110 52 -64 Q52 -30 16 -14 Q2 -6 2 20" stroke="#2A1710" strokeWidth={44} fill="none" strokeLinecap="round" />
    <path d="M-44 -50 Q-44 -110 4 -110 Q52 -110 52 -64 Q52 -30 16 -14 Q2 -6 2 20" stroke={c} strokeWidth={28} fill="none" strokeLinecap="round" />
    <circle cx={2} cy={70} r={24} fill="#2A1710" /><circle cx={2} cy={70} r={16} fill={c} />
  </g>
);

const Destello: React.FC<{x: number; y: number; k: number; s?: number; c?: string}> = ({x, y, k, s = 1, c = '#FFE27A'}) => (k <= 0 || k >= 1 ? null : (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={1 - k}>
    {Array.from({length: 10}, (_, i) => {
      const a = (i / 10) * Math.PI * 2, r0 = 40 + k * 90, r1 = 80 + k * 160;
      return <line key={i} x1={Math.cos(a) * r0} y1={Math.sin(a) * r0} x2={Math.cos(a) * r1} y2={Math.sin(a) * r1} stroke={c} strokeWidth={14 * (1 - k) + 3} strokeLinecap="round" />;
    })}
  </g>
));

// etiqueta de calorías con sello (texto ≥ 42 px)
const Etiqueta: React.FC<{x: number; y: number; k: number; texto: string; col?: string; tinta?: string; s?: number; r?: number}> = ({x, y, k, texto, col = '#FFD23F', tinta = '#2A1710', s = 1, r = -4}) => {
  if (k <= 0) return null;
  const w = texto.length * 34 + 70;
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${back(k) * s})`}>
      <rect x={-w / 2 + 8} y={-46} width={w} height={100} rx={26} fill="#000" opacity={0.3} />
      <rect x={-w / 2} y={-54} width={w} height={100} rx={26} fill={col} stroke="#2A1710" strokeWidth={6} />
      <Txt x={0} y={14} s={62} c={tinta}>{texto}</Txt>
    </g>
  );
};

// ───────────── persona (problema / alivio): de cintura para arriba, tras la mesa ─────────────
const Persona: React.FC<{x: number; y: number; s?: number; t: number; boca?: Bc; mx?: number; my?: number; cejas?: number; ladeo?: number; respira?: number}> = ({x, y, s = 1, t, boca = 'feliz', mx = 0, my = 0, cejas = 0, ladeo = 0, respira = 0}) => {
  const ci = cejas < 0 ? -380 : cejas > 0 ? -384 : -374, co = cejas < 0 ? -364 : cejas > 0 ? -378 : -374, cm = cejas > 0 ? -392 : (ci + co) / 2;
  const sube = Math.sin(t * 1.6) * 3 + respira * 10;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <g transform={`translate(0 ${-sube})`}>
        <g filter="url(#mxTela)"><path d="M-186 80 Q-190 -120 -100 -168 Q0 -196 100 -168 Q190 -120 186 80 Z" fill="url(#mxJersey)" /></g>
        <rect x={-34} y={-236} width={68} height={76} rx={20} fill="#D08A5E" />
        <path d="M-50 -178 Q0 -140 50 -178" stroke="#1C5C42" strokeWidth={14} fill="none" strokeLinecap="round" />
        <g transform={`rotate(${ladeo} 0 -210)`}>
          <ellipse cy={-334} rx={106} ry={118} fill="#3A2418" />
          <circle cx={-94} cy={-318} r={20} fill="#E3A074" /><circle cx={94} cy={-318} r={20} fill="#E3A074" />
          <g filter="url(#mxPiel)"><ellipse cy={-322} rx={92} ry={106} fill="url(#mxPielG)" /></g>
          <path d="M-102 -330 Q-100 -446 0 -450 Q100 -446 102 -330 Q84 -392 30 -398 Q-20 -420 -102 -330 Z" fill="#3A2418" />
          <path d="M-60 -428 Q-20 -446 30 -436" stroke="#6A4A34" strokeWidth={8} fill="none" opacity={0.6} strokeLinecap="round" />
          {[-1, 1].map((l) => <path key={l} d={`M${l * 50} ${co} Q${l * 34} ${cm} ${l * 14} ${ci}`} stroke="#2A170C" strokeWidth={9} fill="none" strokeLinecap="round" />)}
          <Cara t={t + 0.5} y={-336} s={0.4} mx={mx} my={my} boca={boca} sep={60} />
        </g>
      </g>
    </g>
  );
};
// brazos de la persona sobre la mesa (mismo x, y, s). der: mano en la barbilla; izq: tenedor o lápiz
const BrazosP: React.FC<{x: number; y: number; s?: number; t: number; izq?: 'tenedor' | 'lapiz' | 'no'; der?: 'barbilla' | 'no'; pica?: number; tacha?: number}> = ({x, y, s = 1, t, izq = 'no', der = 'no', pica = 0, tacha = 0}) => {
  const manga = (a: P, b: P, h: P) => (
    <g>
      <path d={`M${a.x} ${a.y} L${b.x} ${b.y} L${h.x} ${h.y}`} stroke="#1C5C42" strokeWidth={64} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <path d={`M${a.x} ${a.y} L${b.x} ${b.y} L${h.x} ${h.y}`} stroke="#3A9670" strokeWidth={50} fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </g>
  );
  const hL: P = izq === 'lapiz' ? {x: -70 + Math.sin(t * 16) * 26 * tacha, y: 96} : {x: -96 + pica * 26, y: 74 - pica * 12};
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {der === 'barbilla' ? (
        <g>
          {manga({x: 140, y: -140}, {x: 214, y: 34}, {x: 70, y: -196})}
          <g transform="translate(58 -222) rotate(-24)"><ellipse rx={38} ry={48} fill="url(#mxPielG)" /><path d="M-30 -20 Q-38 0 -30 20" stroke="#B56A44" strokeWidth={5} fill="none" /></g>
        </g>
      ) : null}
      {izq !== 'no' ? (
        <g>
          {manga({x: -140, y: -140}, {x: -236, y: 44}, hL)}
          {izq === 'tenedor' ? (
            <g transform={`translate(${hL.x} ${hL.y}) rotate(-20)`}>
              <rect x={10} y={-6} width={130} height={12} rx={6} fill="#B9C2C8" />
              {[0, 1, 2, 3].map((i) => <rect key={i} x={138} y={-14 + i * 8} width={36} height={4} rx={2} fill="#B9C2C8" />)}
            </g>
          ) : (
            <g transform={`translate(${hL.x} ${hL.y}) rotate(-50)`}>
              <rect x={-8} y={-140} width={16} height={150} rx={4} fill="#FFC83C" /><path d="M-8 -140 L0 -164 L8 -140 Z" fill="#F2D6A8" /><rect x={-8} y={4} width={16} height={14} fill="#FF8A9A" />
            </g>
          )}
          <ellipse cx={hL.x} cy={hL.y} rx={40} ry={34} fill="url(#mxPielG)" />
        </g>
      ) : null}
    </g>
  );
};

// ───────────── fondos ─────────────
const NeonPesa: React.FC<{x: number; y: number; t: number; c?: string}> = ({x, y, t, c = '#5AC8FF'}) => {
  const on = 0.75 + 0.25 * Math.sin(t * 9);
  return (
    <g transform={`translate(${x} ${y})`} opacity={on}>
      <g filter="url(#b8)"><path d="M-90 0 L90 0 M-70 -36 L-70 36 M-50 -50 L-50 50 M70 -36 L70 36 M50 -50 L50 50" stroke={c} strokeWidth={22} strokeLinecap="round" /></g>
      <path d="M-90 0 L90 0 M-70 -36 L-70 36 M-50 -50 L-50 50 M70 -36 L70 36 M50 -50 L50 50" stroke="#E8F8FF" strokeWidth={9} strokeLinecap="round" />
    </g>
  );
};
const NeonCubiertos: React.FC<{x: number; y: number; t: number; c?: string}> = ({x, y, t, c = '#FFD23F'}) => {
  const on = 0.8 + 0.2 * Math.sin(t * 7 + 1);
  const d = 'M-40 -60 L-40 60 M-56 -60 L-56 -14 Q-40 6 -24 -14 L-24 -60 M40 60 L40 -10 M40 -10 Q62 -30 40 -62 Q18 -30 40 -10';
  return (
    <g transform={`translate(${x} ${y})`} opacity={on}>
      <g filter="url(#b8)"><path d={d} stroke={c} strokeWidth={20} fill="none" strokeLinecap="round" /></g>
      <path d={d} stroke="#FFF8DC" strokeWidth={8} fill="none" strokeLinecap="round" />
    </g>
  );
};

// gimnasio de barrio (izquierda) con la cocina pegada (derecha); suelo a partir de y 1240
const Gimnasio: React.FC<{t: number; marc?: string; marcCol?: string; cinta?: number}> = ({t, marc = '0 kcal', marcCol, cinta = 0}) => (
  <g>
    <rect x={-500} y={-400} width={2080} height={1660} fill="url(#mxPared)" />
    {Array.from({length: 7}, (_, i) => <rect key={`lz${i}`} x={-200 + i * 260} y={-400} width={90} height={1300} fill="#3A6CFF" opacity={0.06} />)}
    <rect x={-500} y={900} width={2080} height={340} fill="url(#mxAzulejo)" />
    {Array.from({length: 27}, (_, i) => <line key={`v${i}`} x1={-500 + i * 80} y1={900} x2={-500 + i * 80} y2={1240} stroke="#A9B6C4" strokeWidth={3} />)}
    {[980, 1060, 1140].map((yy) => <line key={yy} x1={-500} x2={1580} y1={yy} y2={yy} stroke="#A9B6C4" strokeWidth={3} />)}
    <rect x={-500} y={886} width={2080} height={16} fill="#2E5BFF" />
    <NeonPesa x={250} y={540} t={t} />
    <NeonCubiertos x={840} y={540} t={t} />
    <rect x={30} y={700} width={470} height={420} rx={12} fill="#8FAAD0" stroke="#D5DEE8" strokeWidth={12} />
    <path d="M70 1110 L210 712 M150 1110 L296 712 M380 1110 L470 830" stroke="#fff" strokeWidth={26} opacity={0.18} />
    <Marcador x={540} y={640} texto={marc} col={marcCol} />
    {/* estante de la cocina con tarros */}
    <rect x={650} y={812} width={700} height={18} rx={6} fill="#C48A52" />
    {[0, 1, 2, 3, 4].map((i) => <g key={i} transform={`translate(${700 + i * 120} 812)`}><rect x={-34} y={-90} width={68} height={90} rx={14} fill={['#F2C14E', '#E86A4A', '#9BC46A', '#F4EBD8', '#D9694A'][i]} opacity={0.85} /><rect x={-38} y={-104} width={76} height={18} rx={6} fill="#5A3A22" /></g>)}
    <rect x={-500} y={1240} width={2080} height={1000} fill="url(#mxSuelo)" />
    {Array.from({length: 15}, (_, i) => <line key={`p${i}`} x1={540 + (i - 7) * 90} y1={1240} x2={540 + (i - 7) * 330} y2={2100} stroke="#000" strokeWidth={4} opacity={0.18} />)}
    {[1300, 1390, 1510, 1670, 1880].map((yy) => <line key={yy} x1={-500} x2={1580} y1={yy} y2={yy} stroke="#000" strokeWidth={4} opacity={0.14} />)}
    <path d="M20 1410 L560 1410 L610 1580 L-40 1580 Z" fill="#1E63FF" />
    <path d="M20 1410 L560 1410 L566 1428 L14 1428 Z" fill="#7FB0FF" opacity={0.7} />
    {/* encimera de madera */}
    <rect x={640} y={1150} width={940} height={300} fill="url(#mxMueble)" />
    {[0, 1, 2, 3].map((i) => <g key={i}><rect x={660 + i * 230} y={1176} width={210} height={250} rx={10} fill="none" stroke="#2A1608" strokeWidth={5} opacity={0.6} /><rect x={750 + i * 230} y={1196} width={40} height={10} rx={5} fill="#E0C090" /></g>)}
    <rect x={630} y={1110} width={960} height={46} rx={8} fill="url(#mxEnc)" />
    <rect x={630} y={1110} width={960} height={10} rx={5} fill="#FFF0D0" opacity={0.6} />
    <rect x={1040} y={880} width={200} height={232} rx={20} fill="#C98B4E" transform="rotate(6 1140 1110)" />
    {/* cinta amarilla de obra */}
    <g transform={`rotate(${-cinta * 38} 600 1250)`}>
      <path d="M588 1240 L616 1240 L616 1960 L540 1960 Z" fill="#FFD21F" />
      {Array.from({length: 12}, (_, i) => <path key={i} d={`M${592 - i * 4} ${1270 + i * 60} l${24 + i * 4} -26`} stroke="#1A1A1A" strokeWidth={14} />)}
    </g>
    <Mancuerna x={130} y={1640} s={0.9} r={-8} />
    <Mancuerna x={470} y={1660} s={0.8} r={6} c="#E8333A" />
    {Array.from({length: 10}, (_, i) => <circle key={`m${i}`} cx={rnd(i, 91) * 1080 + Math.sin(t + i) * 20} cy={500 + ((rnd(i, 92) * 900 - t * 30) % 900 + 900) % 900} r={3 + rnd(i, 93) * 5} fill="#CFE6FF" opacity={0.3} />)}
  </g>
);
const Focos: React.FC<{azul: number; amar: number; op?: number}> = ({azul, amar, op = 0.5}) => (
  <g opacity={op}>
    <path d={`M220 -80 L280 -80 L${azul + 280} 1640 L${azul - 280} 1640 Z`} fill="url(#mxFocoA)" />
    <path d={`M830 -80 L890 -80 L${amar + 260} 1640 L${amar - 260} 1640 Z`} fill="url(#mxFocoY)" />
  </g>
);

// pared de la cocina del gimnasio a ras de encimera (escenas de mesa); encimera desde y = mesa
const ParedCocina: React.FC<{t: number; mesa?: number; marc?: string; mx?: number}> = ({t, mesa = 1300, marc, mx = 230}) => (
  <g>
    <rect x={-500} y={-400} width={2080} height={mesa + 400} fill="#E9EEF3" />
    {Array.from({length: 18}, (_, i) => <line key={`v${i}`} x1={-160 + i * 90} y1={300} x2={-160 + i * 90} y2={mesa} stroke="#C2CCD6" strokeWidth={4} />)}
    {Array.from({length: 12}, (_, i) => <line key={`h${i}`} x1={-500} x2={1580} y1={300 + i * 90} y2={300 + i * 90} stroke="#C2CCD6" strokeWidth={4} />)}
    <rect x={-500} y={-400} width={2080} height={700} fill="url(#mxPared)" />
    <rect x={-500} y={292} width={2080} height={16} fill="#2E5BFF" />
    {Array.from({length: 7}, (_, i) => <circle key={i} cx={rnd(i, 51) * 1080} cy={620 + rnd(i, 52) * 500} r={50 + rnd(i, 53) * 60} fill="#FFF4D8" opacity={0.18} filter="url(#b22)" />)}
    {marc !== undefined ? <Marcador x={mx} y={620} w={300} h={112} texto={marc} /> : null}
    <rect x={-500} y={mesa} width={2080} height={1000} fill="url(#mxEnc)" />
    <rect x={-500} y={mesa} width={2080} height={1000} fill="#fff" filter="url(#madera)" opacity={0.45} />
    <rect x={-500} y={mesa - 4} width={2080} height={14} fill="#FFF0D0" opacity={0.7} />
    <path d={`M${-100 + Math.sin(t * 0.7) * 30} ${mesa + 40} L${300 + Math.sin(t * 0.7) * 30} ${mesa + 40} L700 ${mesa + 700} L-300 ${mesa + 700} Z`} fill="#fff" opacity={0.06} />
  </g>
);

// cocina de casa de noche → amanecer cálido (calido 0…1)
const CocinaCasa: React.FC<{t: number; calido?: number; lampara?: number; mesa?: number}> = ({t, calido = 0, lampara = 1, mesa = 1240}) => (
  <g>
    <rect x={-500} y={-400} width={2080} height={2400} fill="#2C2A4E" />
    <rect x={-500} y={-400} width={2080} height={2400} fill="#F2B880" opacity={calido * 0.85} />
    {Array.from({length: 9}, (_, i) => <rect key={i} x={-200 + i * 160} y={-400} width={8} height={mesa + 400} fill="#000" opacity={0.08} />)}
    {/* ventana */}
    <g>
      <rect x={570} y={470} width={380} height={480} rx={14} fill="url(#mxNoche)" />
      <rect x={570} y={470} width={380} height={480} rx={14} fill="url(#mxAlba)" opacity={calido} />
      {Array.from({length: 9}, (_, i) => <circle key={i} cx={600 + rnd(i, 41) * 320} cy={500 + rnd(i, 42) * 250} r={3 + rnd(i, 43) * 3} fill="#fff" opacity={(0.5 + 0.5 * Math.sin(t * 3 + i)) * (1 - calido)} />)}
      <circle cx={860} cy={560} r={44} fill="#F4F0D8" opacity={1 - calido} />
      <circle cx={700} cy={900 - calido * 160} r={70} fill="#FFE08A" opacity={calido} />
      <rect x={570} y={470} width={380} height={480} rx={14} fill="none" stroke="#E8DCC8" strokeWidth={18} />
      <rect x={751} y={470} width={18} height={480} fill="#E8DCC8" /><rect x={570} y={700} width={380} height={18} fill="#E8DCC8" />
    </g>
    {/* estante con tarros */}
    <rect x={40} y={760} width={420} height={18} rx={6} fill="#8A5A34" />
    {[0, 1, 2].map((i) => <g key={i} transform={`translate(${110 + i * 130} 760)`}><rect x={-40} y={-110} width={80} height={110} rx={16} fill={['#E86A4A', '#9BC46A', '#F2C14E'][i]} opacity={0.75} /><rect x={-44} y={-126} width={88} height={20} rx={6} fill="#4A2E1A" opacity={0.8} /></g>)}
    {/* lámpara */}
    <line x1={420} y1={-400} x2={420} y2={470} stroke="#1A1428" strokeWidth={8} />
    <ellipse cx={420} cy={900} rx={560} ry={620} fill="url(#mxLamp)" opacity={lampara * (0.75 + calido * 0.25)} />
    <path d="M330 540 Q340 470 420 466 Q500 470 510 540 Z" fill="#E8A040" />
    <ellipse cx={420} cy={540} rx={92} ry={16} fill="#FFF0B8" opacity={0.6 + 0.4 * lampara} />
    <rect x={-500} y={mesa} width={2080} height={900} fill="#9A5E34" />
    <rect x={-500} y={mesa} width={2080} height={900} fill="#fff" filter="url(#madera)" opacity={0.35} />
    <rect x={-500} y={mesa} width={2080} height={16} fill="#FFD9A8" opacity={0.5} />
    <rect x={-500} y={-400} width={2080} height={2400} fill="#0A0A30" opacity={(1 - lampara) * 0.45} />
  </g>
);

// plato visto desde arriba: sándwich de pollo y patatas fritas
const PlatoSand: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <circle cx={16} cy={22} r={300} fill="#3A2010" opacity={0.3} />
    <circle r={300} fill="url(#mxPlato)" />
    <circle r={228} fill="none" stroke="#D5DBE1" strokeWidth={6} />
    <g transform="translate(-70 -30) rotate(-12)">
      {[-1, 1].map((l) => <path key={l} d={`M${-150} ${l * 120} q20 ${l * 26} 40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t30 0`} stroke="#5FB840" strokeWidth={22} fill="none" strokeLinecap="round" />)}
      <g filter="url(#vMiga)"><rect x={-150} y={-124} width={300} height={248} rx={72} fill="url(#mxPan)" /></g>
      <rect x={-118} y={-94} width={236} height={188} rx={56} fill="#FFDFA0" opacity={0.5} />
      {Array.from({length: 9}, (_, i) => <ellipse key={i} cx={-90 + rnd(i, 31) * 180} cy={-70 + rnd(i, 32) * 140} rx={6} ry={3.5} fill="#FFF6DC" transform={`rotate(${rnd(i, 33) * 180} ${-90 + rnd(i, 31) * 180} ${-70 + rnd(i, 32) * 140})`} />)}
    </g>
    <g transform="translate(150 70)">
      {Array.from({length: 9}, (_, i) => <rect key={i} x={-11} y={-70} width={22} height={140} rx={6} fill={i % 2 ? '#FFC83C' : '#F2AE2A'} transform={`translate(${(i - 4) * 16} ${rnd(i, 34) * 30}) rotate(${(rnd(i, 35) - 0.5) * 60})`} />)}
    </g>
  </g>
);

// balanza de dos platos (ang > 0: baja la derecha)
const Balanza: React.FC<{x: number; y: number; s?: number; ang: number; izq?: React.ReactNode; der?: React.ReactNode}> = ({x, y, s = 1, ang, izq, der}) => {
  const a = (ang * Math.PI) / 180, L = 310, Y = -600;
  const ends: P[] = [{x: -L * Math.cos(a), y: Y - L * Math.sin(a)}, {x: L * Math.cos(a), y: Y + L * Math.sin(a)}];
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cy={8} rx={220} ry={30} fill="#3A2010" opacity={0.3} />
      <g filter="url(#mxMet)">
        <path d="M-160 0 L160 0 L110 -60 L-110 -60 Z" fill="#C9962E" />
        <rect x={-22} y={Y} width={44} height={-Y - 50} rx={14} fill="#E2B04A" />
        <g transform={`translate(0 ${Y}) rotate(${ang})`}><rect x={-L - 20} y={-15} width={2 * L + 40} height={30} rx={15} fill="#F0C460" /></g>
        <circle cy={Y} r={34} fill="#E2B04A" />
      </g>
      <path d={`M-12 ${Y - 40} L0 ${Y - 90} L12 ${Y - 40} Z`} fill="#C9962E" />
      {ends.map((e, i) => (
        <g key={i}>
          <path d={`M${e.x} ${e.y} L${e.x - 140} ${e.y + 230} M${e.x} ${e.y} L${e.x + 140} ${e.y + 230}`} stroke="#8A6A2A" strokeWidth={6} />
          <circle cx={e.x} cy={e.y} r={14} fill="#C9962E" />
          <g filter="url(#mxMet)"><path d={`M${e.x - 160} ${e.y + 230} L${e.x + 160} ${e.y + 230} Q${e.x + 140} ${e.y + 290} ${e.x} ${e.y + 292} Q${e.x - 140} ${e.y + 290} ${e.x - 160} ${e.y + 230} Z`} fill="#E8B850" /></g>
          <g transform={`translate(${e.x} ${e.y + 232})`}>{i === 0 ? izq : der}</g>
        </g>
      ))}
    </g>
  );
};

// calendario de 2 semanas (tacha n casillas)
const Calendario: React.FC<{x: number; y: number; s?: number; n: number}> = ({x, y, s = 1, n}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-230} y={-150} width={460} height={300} rx={20} fill="#FFFFFF" />
    <rect x={-230} y={-150} width={460} height={70} rx={20} fill="#E2332B" />
    <rect x={-230} y={-100} width={460} height={20} fill="#E2332B" />
    {[-150, 150].map((xx) => <circle key={xx} cx={xx} cy={-150} r={14} fill="#3A3A3A" />)}
    {Array.from({length: 14}, (_, i) => {
      const cx = -195 + (i % 7) * 65, cy = -50 + Math.floor(i / 7) * 95;
      const k = clamp(n - i);
      return (
        <g key={i}>
          <rect x={cx - 26} y={cy - 26 + 20} width={52} height={60} rx={8} fill="#EEF2F6" />
          {k > 0 ? <path d={`M${cx - 18} ${cy + 2 + 20} L${cx - 18 + 36 * k} ${cy + 40 * k + 2}`} stroke="#E2332B" strokeWidth={9} strokeLinecap="round" /> : null}
          {k > 0.5 ? <path d={`M${cx + 18} ${cy + 22} L${cx + 18 - 36 * (k - 0.5) * 2} ${cy + 22 + 40 * (k - 0.5) * 2}`} stroke="#E2332B" strokeWidth={9} strokeLinecap="round" /> : null}
        </g>
      );
    })}
  </g>
);

// bandeja de comida de paquete (vista de frente-alto)
const Bandeja: React.FC<{x: number; y: number; s?: number; proc?: boolean}> = ({x, y, s = 1, proc = true}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-120} y={-40} width={240} height={90} rx={18} fill={proc ? '#F28A3C' : '#5FB8A0'} />
    <rect x={-108} y={-30} width={216} height={70} rx={12} fill={proc ? '#FFD0A0' : '#C8F0E0'} />
    {proc ? (
      <g>
        {[-70, -40, -10].map((xx, i) => <ellipse key={i} cx={xx} cy={4 - (i % 2) * 8} rx={20} ry={14} fill="#C9802E" stroke="#8A4A14" strokeWidth={3} />)}
        <rect x={20} y={-34} width={40} height={60} rx={6} fill="#A24CE0" />
        <rect x={68} y={-46} width={30} height={70} rx={8} fill="#E3262E" />
      </g>
    ) : (
      <g>
        <ellipse cx={-60} cy={2} rx={34} ry={20} fill="#F4F0E6" /><ellipse cx={-60} cy={2} rx={14} ry={10} fill="#FFC23C" />
        {[0, 1, 2].map((i) => <circle key={i} cx={0 + i * 18} cy={-4 + (i % 2) * 10} r={13} fill="#4CAF50" />)}
        <circle cx={76} cy={0} r={22} fill="#E8433A" /><path d="M76 -22 l6 -10" stroke="#5A3A1A" strokeWidth={4} />
      </g>
    )}
  </g>
);

// cucharada vista desde arriba (remolino de mayonesa)
const Pegote: React.FC<{x: number; y: number; k: number; s?: number; n?: number}> = ({x, y, k, s = 1, n}) => (k <= 0 ? null : (
  <g transform={`translate(${x} ${y}) scale(${back(k) * s} ${back(k) * s * (1 - golpe(k, 0.6, 0.4) * 0.2)})`}>
    <ellipse cx={6} cy={10} rx={66} ry={52} fill="#5A3A10" opacity={0.25} />
    <path d="M-62 0 Q-60 -50 0 -52 Q60 -50 62 0 Q60 48 0 50 Q-60 48 -62 0 Z" fill="url(#mxMayo)" />
    <path d="M-36 4 Q-30 -30 4 -30 Q34 -26 30 2 Q24 22 2 20 Q-14 16 -10 2 Q-4 -10 8 -6" stroke="#E6CC7E" strokeWidth={7} fill="none" strokeLinecap="round" />
    <circle cx={-24} cy={-26} r={8} fill="#fff" opacity={0.9} />
    {n !== undefined ? <g transform="translate(60 -60)"><circle r={36} fill="#E2332B" stroke="#2A1710" strokeWidth={5} /><Txt x={0} y={17} s={48} c="#fff">{String(n)}</Txt></g> : null}
  </g>
));

// ═══════════════════════════ ESCENAS ═══════════════════════════

// plano inicial: el muñeco levanta la pesa, el bote lo mira desde la encimera
const PlanoGym: React.FC<{t: number; rep: number; hincha?: number; guino?: boolean; guantes?: boolean; giro?: number; munBoca?: Bc; boteBoca?: Bc; marc?: string; sudor?: number; munMira?: number}> = ({t, rep, hincha = 0, guino = false, guantes = false, giro = 0, munBoca = 'feliz', boteBoca = 'feliz', marc = '0 kcal', sudor = 1, munMira = 0.6}) => {
  const hy = lerp(-400, -600, rep), hx = lerp(124, 104, rep);
  const ax = lerp(300, 840, giro);
  return (
    <g>
      <Gimnasio t={t} marc={marc} />
      <Focos azul={ax} amar={850} op={0.55} />
      <ellipse cx={ax} cy={1500} rx={260} ry={50} fill="#8FD0FF" opacity={0.22} />
      <Sombra x={300} y={1502} rx={210} />
      <Muneco x={300} y={1500} s={1.35} t={t} mI={{x: -hx, y: hy}} mD={{x: hx, y: hy}} pesa sudor={sudor} boca={munBoca} mx={munMira} my={-0.2} />
      <Sombra x={850} y={1126} rx={150} />
      <Bote x={850} y={1122} s={1.1 * (1 + hincha)} t={t} boca={boteBoca} mx={-0.7} guino={guino} guantes={guantes}
        mI={guantes ? {x: -150, y: -300 + Math.sin(t * 14) * 16} : {x: -134, y: -120}} mD={guantes ? {x: 128, y: -330 + Math.cos(t * 14) * 16} : {x: 160, y: -320}} cuchara={!guantes} />
    </g>
  );
};

// e0 · «Entrenas cada día y tu mayor rival es un bote de mayonesa.»
const EscGancho: React.FC<E> = ({t, c}) => {
  const tRiv = c('rival'), tMay = c('mayonesa');
  const B = t >= tRiv - 0.04;
  const rep = B ? lerp(0.5 + 0.5 * Math.sin(t * 7.5 - 1.2), 0.1, prog(t, tRiv, tRiv + 0.25)) : 0.5 + 0.5 * Math.sin(t * 7.5 - 1.2);
  const hincha = B ? back(prog(t, tRiv + 0.02, tRiv + 0.3)) * 0.12 : 0;
  const z = B ? lerp(1.56, 1.45, easeOut(prog(t, tRiv, tRiv + 0.35))) + golpe(t, tMay, 0.3) * 0.05 : lerp(1.0, 1.07, prog(t, 0, tRiv));
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={z} fx={B ? 700 : 540} fy={B ? 920 : 1060} rot={B ? -2 + golpe(t, tMay, 0.3) * 2 : Math.sin(t * 1.4) * 0.6}>
        <PlanoGym t={t} rep={rep} hincha={hincha} guino={B && t > tRiv + 0.35 && t < tMay - 0.05} guantes={t > tMay - 0.04}
          giro={B ? easeOut(prog(t, tRiv, tRiv + 0.3)) : 0} munBoca={B ? 'o' : 'feliz'} boteBoca={t > tMay ? 'risa' : 'feliz'} marc={B ? '?? kcal' : '0 kcal'} munMira={B ? 1 : 0.6} />
        {B ? <Destello x={850} y={760} k={prog(t, tMay, tMay + 0.4)} s={1.4} /> : null}
      </Cam>
      <Vin />
    </g>
  );
};

// e1 · «Tres cosas se cuelan sin contar; la última asombra.»
const SILU = ['M-70 0 L-70 -170 Q-70 -200 -40 -206 L-40 -236 L40 -236 L40 -206 Q70 -200 70 -170 L70 0 Z', 'M-46 0 L-46 -190 Q-46 -206 -30 -210 L30 -210 Q46 -206 46 -190 L46 0 Z', 'M-70 0 Q-80 -110 -66 -200 L66 -200 Q80 -110 70 0 Z'];
const EscTres: React.FC<E> = ({t, d, c}) => {
  const tT = c('Tres'), tC = c('cosas'), tSe = c('se'), tCu = c('cuelan'), tCo = c('contar'), tLa = c('la'), tAs = c('asombra');
  const B = t >= tLa - 0.04;
  const on = [tT, tC, tSe].map((x) => prog(t, x - 0.04, x + 0.12));
  const mueve = prog(t, tCu - 0.05, tCu + 0.1);
  const tiembla3 = B ? prog(t, tLa, tAs) + golpe(t, tAs, 0.6) * 2 : 0;
  const levanta = easeIn(prog(t, d - 0.45, d - 0.05));
  const z = B ? lerp(1.52, 1.4, easeOut(prog(t, tLa, tLa + 0.3))) + golpe(t, tAs, 0.3) * 0.06 : lerp(1.0, 1.05, t / tLa);
  const XS = [230, 540, 850];
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={z} fx={B ? 640 : 540} fy={B ? 1170 : 980} rot={B ? Math.sin(t * 30) * golpe(t, tAs, 0.5) * 1.5 : 0}>
        <rect x={-500} y={-400} width={2080} height={2400} fill="url(#mxPared)" />
        <rect x={-500} y={1260} width={2080} height={200} fill="url(#mxAzulejo)" />
        {Array.from({length: 27}, (_, i) => <line key={i} x1={-500 + i * 80} y1={1260} x2={-500 + i * 80} y2={1460} stroke="#A9B6C4" strokeWidth={3} />)}
        <rect x={-500} y={1460} width={2080} height={600} fill="url(#mxSuelo)" />
        <NeonPesa x={130} y={560} t={t} /><NeonCubiertos x={960} y={560} t={t} />
        <Marcador x={540} y={640} w={460} h={170} texto={B ? '' : t > tCo ? '???' : '0 kcal'} col={t > tCo ? '#FFD23F' : undefined} />
        {/* repisa con tres huecos */}
        <rect x={60} y={1250} width={960} height={36} rx={8} fill="url(#mxEnc)" />
        {XS.map((cx, i) => {
          const k = on[i];
          const temb = i === 2 ? tiembla3 : 0;
          const sac = mueve * (1 - prog(t, tCu + 0.6, tCu + 1.0)) + temb * 0.5;
          const dx = Math.sin(t * (22 + i * 5)) * 10 * sac, rot = Math.sin(t * (18 + i * 4)) * 6 * sac;
          const sube = i === 0 ? levanta : 0;
          return (
            <g key={i}>
              <rect x={cx - 140} y={930} width={280} height={320} rx={16} fill="#0B1640" />
              <rect x={cx - 140} y={930} width={280} height={320} rx={16} fill="none" stroke="#C98B4E" strokeWidth={14} />
              {k > 0 ? <ellipse cx={cx} cy={1100} rx={150} ry={170} fill={i === 2 && B ? 'url(#mxHaloR)' : 'url(#mxHalo)'} opacity={k * 0.7} /> : null}
              {i === 0 ? <Bote x={cx} y={1250} s={0.62} t={t} boca="risa" mx={0.3} my={-0.3} /> : null}
              <g transform={`translate(${cx + dx} 1250) rotate(${rot}) translate(0 ${-sube * 420})`} opacity={1 - sube * 0.6}>
                <g filter="url(#mxTela)">
                  <path d={`${SILU[i]}`} transform="scale(1.25 1.12)" fill={['#D8343A', '#2E8AE6', '#F2A81E'][i]} />
                  <path d="M-96 0 Q-80 -20 -60 0 Q-40 -18 -20 0 Q0 -20 20 0 Q40 -18 60 0 Q80 -20 96 0 L90 8 L-90 8 Z" fill={['#B0242A', '#1C64B0', '#C9820E'][i]} />
                </g>
                <path d="M-30 -230 Q-10 -150 -24 -10 M30 -200 Q16 -120 28 -10" stroke="#000" strokeWidth={6} opacity={0.18} fill="none" />
                {mueve > 0 && t < tCu + 1.1 ? (
                  <g transform={`translate(0 ${-24})`}>
                    {[-14, 14].map((ex) => <g key={ex}><circle cx={ex} cy={0} r={11} fill="#fff" /><circle cx={ex + Math.sin(t * 6) * 4} cy={1} r={6} fill="#1C100B" /></g>)}
                  </g>
                ) : null}
              </g>
              <g transform={`translate(${cx} 890) scale(${0.7 + 0.3 * back(k) + golpe(t, [tT, tC, tSe][i], 0.25) * 0.25})`}>
                <circle r={46} fill={k > 0 ? '#FFD23F' : '#3A4256'} stroke="#2A1710" strokeWidth={6} />
                <Txt x={0} y={20} s={58} c={k > 0 ? '#2A1710' : '#8A93A6'}>{String(i + 1)}</Txt>
              </g>
              {i === 2 && B ? <Destello x={cx} y={1080} k={prog(t, tAs, tAs + 0.45)} s={1.5} c="#FFF2A0" /> : null}
            </g>
          );
        })}
        <path d="M60 1250 L-20 1140 L-20 1290 Z" fill="#E8EEF6" />
        <rect x={110} y={1286} width={110} height={170} rx={20} fill="#E8EEF6" />
        <Mancuerna x={780} y={1520} s={0.9} r={8} />
        <Mancuerna x={380} y={1560} s={0.7} r={-6} c="#E8333A" />
        <Sombra x={B ? 560 : 150} y={1700} rx={150} />
        <Muneco x={B ? 560 : 150} y={1720} s={0.95} t={t} mI={B ? {x: -120, y: -520} : {x: -110, y: -250}} mD={B ? {x: 120, y: -520} : {x: 26, y: -426}} boca={t > tCu ? 'o' : 'feliz'} mx={B ? 0.9 : 0.7} my={-0.6} sudor={B ? 0.8 : 0} />
      </Cam>
      <Vin />
    </g>
  );
};

// e2 · «Una cucharada de mayonesa trae unas noventa calorías.»
const Gotita: React.FC<{x: number; y: number; r: number; t: number; i: number}> = ({x, y, r, t, i}) => (
  <g transform={`translate(${x + Math.sin(t * 3 + i) * 4} ${y + Math.cos(t * 2.6 + i) * 4})`}>
    <circle r={r} fill="url(#gGrasaF)" />
    <circle cx={-r * 0.35} cy={-r * 0.38} r={r * 0.22} fill="#fff" opacity={0.8} />
    <Cara t={t + i * 0.3} y={-r * 0.1} s={r / 180} mx={Math.sin(i) * 0.5} boca={i % 3 === 0 ? 'risa' : 'feliz'} />
  </g>
);
const EscCucharada: React.FC<E> = ({t, c}) => {
  const tCu = c('cucharada'), tMa = c('mayonesa'), tTr = c('trae'), tNo = c('noventa'), tCa = c('calorías');
  const B = t >= tTr - 0.04;
  const sube = back(prog(t, tCu - 0.12, tCu + 0.22));
  const sello = prog(t, tNo - 0.05, tNo + 0.2);
  if (!B) {
    return (
      <g>
        <LuzDefs /><MisDefs />
        <Cam z={lerp(1.0, 1.06, t / tTr)} fx={540} fy={1000}>
          <ParedCocina t={t} mesa={1340} marc="0 kcal" mx={250} />
          <path d={`M700 -100 L860 -100 L${1060} 1500 L${560} 1500 Z`} fill="url(#mxFocoY)" opacity={0.55 * sube} />
          {/* báscula de cocina y trapo al fondo */}
          <g transform="translate(160 1340)"><rect x={-110} y={-40} width={220} height={40} rx={12} fill="#F4F6F8" /><rect x={-90} y={-120} width={180} height={84} rx={14} fill="#E2E8EE" /><circle cy={-78} r={28} fill="#fff" stroke="#9AA4AE" strokeWidth={4} /><line x1={0} y1={-78} x2={14} y2={-96} stroke="#E2332B" strokeWidth={4} /></g>
          <path d="M920 1340 L1010 1180 L1070 1200 L1000 1350 Z" fill="#E2332B" opacity={0.85} />
          <Sombra x={360} y={1342} rx={70} />
          <Muneco x={360} y={1340} s={0.5} t={t} mI={{x: -60, y: -470}} mD={{x: 90, y: -480 + Math.sin(t * 10) * 10}} boca="o" mx={0.8} my={-0.3} />
          <Sombra x={560} y={1520} rx={200} />
          <Bote x={560} y={1516} s={1.45} t={t} boca="feliz" mx={0.6} my={-0.2} guino={t > tMa && t < tMa + 0.4} mI={{x: -140, y: -110}} />
          <CucharaP x={830} y={lerp(1700, 1040, sube)} s={1.25} r={10} />
          <Destello x={830} y={1000} k={prog(t, tCu + 0.15, tCu + 0.55)} s={0.9} />
          <ellipse cx={220} cy={1640} rx={170} ry={46} fill="url(#mxPlato)" />
          <g transform="translate(940 1600)"><ellipse rx={70} ry={52} fill="#F7E03C" /><ellipse cx={-20} cy={-16} rx={20} ry={12} fill="#fff" opacity={0.5} /></g>
        </Cam>
        <Vin />
      </g>
    );
  }
  const tb = t - tTr;
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={lerp(1.08, 1.0, easeOut(prog(tb, 0, 0.3))) + golpe(t, tNo, 0.25) * 0.04} fx={540} fy={960}>
        <ParedCocina t={t} mesa={1500} marc={t > tNo ? '94 kcal' : '0 kcal'} mx={250} />
        <ellipse cx={420} cy={1000} rx={420} ry={420} fill="url(#mxHalo)" opacity={0.5} />
        <CucharaP x={400} y={1130} s={2.7} r={-8} mango={160} />
        {/* lupa: por dentro es sobre todo aceite */}
        <path d="M520 1000 L660 1110" stroke="#2A1710" strokeWidth={8} strokeDasharray="14 12" />
        <g transform={`translate(770 1230) scale(${back(prog(tb, 0.05, 0.35))})`}>
          <circle r={196} fill="#FFF3C6" />
          <clipPath id="mxLupa2"><circle r={186} /></clipPath>
          <g clipPath="url(#mxLupa2)">
            {Array.from({length: 9}, (_, i) => <Gotita key={i} x={-150 + (i % 3) * 150 + (Math.floor(i / 3) % 2) * 40} y={-130 + Math.floor(i / 3) * 130} r={58} t={t} i={i} />)}
          </g>
          <circle r={196} fill="none" stroke="#2A1710" strokeWidth={22} />
          <circle r={196} fill="none" stroke="#C9D3DC" strokeWidth={10} />
          <rect x={150} y={150} width={44} height={170} rx={20} fill="#2A1710" transform="rotate(-45 172 235)" />
        </g>
        <Rot x={760} y={1500} ax={760} ay={1426} k={prog(tb, 0.25, 0.5)}>aceite</Rot>
        <Etiqueta x={760} y={790} k={sello} texto="94 kcal" r={-6} />
        {sello > 0 ? <Destello x={760} y={790} k={prog(t, tNo + 0.1, tNo + 0.5)} s={1.6} /> : null}
        <Sombra x={150} y={1720} rx={140} />
        <Bote x={150} y={1730} s={1.0} t={t} boca={t > tNo ? 'risa' : 'feliz'} mx={0.8} my={-0.6} r={8} guino={t > tCa} />
        <Fuente x={540} y={1440} texto="USDA" k={prog(t, tCa - 0.1, tCa + 0.2)} />
      </Cam>
      <Vin />
    </g>
  );
};

// e3 · «Pero nadie usa una sola. ¿Y tres cucharadas?»
const Tablero: React.FC<{t: number}> = ({t}) => (
  <g>
    <rect x={-500} y={-400} width={2080} height={2400} fill="url(#mxEnc)" />
    <rect x={-500} y={-400} width={2080} height={2400} fill="#fff" filter="url(#madera)" opacity={0.5} />
    {Array.from({length: 9}, (_, i) => <line key={i} x1={-500} x2={1580} y1={-200 + i * 260} y2={-200 + i * 260} stroke="#7A4A20" strokeWidth={6} opacity={0.35} />)}
    <path d={`M${-200 + Math.sin(t) * 20} 300 L700 300 L1300 1800 L200 1800 Z`} fill="#fff" opacity={0.07} />
  </g>
);
const EscTresCuch: React.FC<E> = ({t, c}) => {
  const tNa = c('nadie'), tUs = c('usa'), tSo = c('sola'), tY = c('Y'), tTr = c('tres'), tCh = c('cucharadas');
  const B = t >= tY - 0.04;
  const ks = [tNa, tUs, tSo].map((x) => prog(t, x - 0.04, x + 0.22));
  const P3: P[] = [{x: 440, y: 930}, {x: 690, y: 1010}, {x: 800, y: 1320}];
  const vuela = (i: number) => easeIn(prog(t, [tNa, tUs, tSo][i] + 0.05, [tNa, tUs, tSo][i] + 0.4));
  const z = B ? lerp(1.5, 1.35, easeOut(prog(t, tY, tY + 0.3))) + golpe(t, tCh, 0.25) * 0.05 : 1.0;
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={z} fx={B ? 580 : 540} fy={B ? 1090 : 1000} rot={B ? 3 : -2 + t * 1.2}>
        <Tablero t={t} />
        {/* báscula de cocina vista desde arriba */}
        <g transform="translate(880 600) rotate(8)"><rect x={-130} y={-110} width={260} height={220} rx={30} fill="#F4F6F8" /><rect x={-100} y={-80} width={200} height={110} rx={16} fill="#DDE4EA" /><rect x={-60} y={60} width={120} height={34} rx={8} fill="#1A2A22" /></g>
        <g transform="translate(140 1500) rotate(-20)"><rect x={-120} y={-60} width={240} height={120} rx={14} fill="#E2332B" opacity={0.85} />{[0, 1, 2].map((i) => <line key={i} x1={-120} x2={120} y1={-30 + i * 30} y2={-30 + i * 30} stroke="#fff" strokeWidth={6} opacity={0.6} />)}</g>
        <PlatoSand x={540} y={1000} s={1.0} />
        <g transform="translate(800 1320)"><circle cx={10} cy={14} r={104} fill="#3A2010" opacity={0.3} /><circle r={100} fill="#3C7BE6" /><circle r={78} fill="#2C5CB0" /></g>
        {P3.map((p, i) => (
          <g key={i}>
            <Pegote x={p.x} y={p.y} k={ks[i]} s={i === 2 ? 0.9 : 1} n={B ? i + 1 : undefined} />
            {ks[i] > 0 && vuela(i) < 1 ? <CucharaP x={p.x + vuela(i) * 500 * (i === 0 ? -1 : 1)} y={p.y - 160 - vuela(i) * 300} s={0.7} r={180 + vuela(i) * 200} llena={0} mango={200} /> : null}
          </g>
        ))}
        <Sombra x={190} y={1500} rx={120} />
        <Bote x={180} y={1540} s={0.8} r={14} t={t} boca={B ? 'risa' : 'feliz'} mx={0.8} my={0.4} guino={!B && t > tUs} mI={{x: -120, y: -150}} mD={{x: 140, y: -220 + Math.sin(t * 12) * (B ? 20 : 0)}} />
        {B ? <Interroga x={760} y={980} s={1.1 * back(prog(t, tTr - 0.05, tTr + 0.25))} r={Math.sin(t * 8) * 8} /> : null}
        {B ? <Marcador x={300} y={1380} w={270} h={100} texto="···" parpa={Math.floor(t * 8) % 2 ? 1 : 0} col="#FFD23F" /> : null}
      </Cam>
      <Vin />
    </g>
  );
};

// e4 · «Casi trescientas: más que una taza entera de arroz.»
const EscBalanza: React.FC<E> = ({t, d, c}) => {
  const tTr = c('trescientas'), tMa = c('más'), tTa = c('taza'), tAr = c('arroz');
  const B = t >= tMa - 0.04;
  const caeM = back(prog(t, tTr - 0.05, tTr + 0.3));
  const salta = back(prog(t, tMa - 0.05, tMa + 0.3));
  const ang = t < tTr ? Math.sin(t * 6) * 4 : -15 * caeM - 6 * salta + Math.sin(t * 9) * golpe(t, tMa, 0.6) * 4;
  const susto = t > tTa - 0.05;
  const rueda = easeOut(prog(t, d - 0.45, d));
  const z = B ? lerp(1.55, 1.4, easeOut(prog(t, tMa, tMa + 0.3))) : lerp(1.0, 1.04, t / tMa);
  const tazaY = -golpe(t, tMa, 0.4) * 60;
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={z} fx={B ? 760 : 540} fy={B ? 1160 : 1000} rot={B ? -2 : 0}>
        <ParedCocina t={t} mesa={1440} />
        <rect x={700} y={520} width={300} height={220} rx={16} fill="#24402F" stroke="#C48A52" strokeWidth={14} />
        <path d="M740 690 L800 600 L850 660 L900 570 L960 640" stroke="#E8F0E8" strokeWidth={6} fill="none" opacity={0.8} />
        <Sombra x={120} y={1442} rx={90} />
        <Muneco x={120} y={1440} s={0.62} t={t} mI={{x: -110, y: -560 + Math.sin(t * 14) * 20}} mD={{x: 110, y: -560 + Math.cos(t * 14) * 20}} boca={t > tTr ? 'risa' : 'feliz'} mx={0.6} my={-0.2} />
        <Balanza x={500} y={1560} s={0.95} ang={ang}
          izq={<g>
            <ellipse cy={-6} rx={120} ry={22} fill="url(#mxPlato)" />
            {[0, 1, 2].map((i) => <g key={i} transform={`translate(${(i - 1) * 20} ${-30 - i * 46}) scale(0.95)`}><path d="M-62 0 Q-60 -44 0 -46 Q60 -44 62 0 Q0 20 -62 0 Z" fill="url(#mxMayo)" /><path d="M-30 -20 Q0 -36 30 -20" stroke="#E6CC7E" strokeWidth={6} fill="none" /></g>)}
          </g>}
          der={<g transform={`translate(0 ${tazaY})`}><Taza x={0} y={0} s={0.62} t={t} boca={susto ? 'o' : 'feliz'} mx={-0.7} my={susto ? -0.4 : 0} sq={golpe(t, tTa, 0.3)} /></g>}
        />
        {susto ? Array.from({length: 12}, (_, i) => {
          const q = prog(t, tTa + i * 0.03, tTa + 0.7 + i * 0.03);
          return q > 0 && q < 1 ? <ellipse key={i} cx={800 + (rnd(i, 71) - 0.5) * 420 * q} cy={1000 - Math.sin(q * Math.PI) * 220 + q * 160} rx={10} ry={5} fill="#fff" stroke="#CFC3A6" strokeWidth={2} transform={`rotate(${q * 400 + i * 30} ${800 + (rnd(i, 71) - 0.5) * 420 * q} ${1000 - Math.sin(q * Math.PI) * 220 + q * 160})`} /> : null;
        }) : null}
        <Etiqueta x={210} y={1490} k={prog(t, tTr, tTr + 0.25)} texto="282 kcal" col="#FFF4C8" />
        <Etiqueta x={740} y={1300} k={prog(t, tTa, tTa + 0.25)} texto="205 kcal" col="#CFE4FF" r={4} />
        {Array.from({length: 14}, (_, i) => <ellipse key={i} cx={560 + rnd(i, 81) * 460} cy={1470 + rnd(i, 82) * 120} rx={9} ry={4.5} fill="#fff" opacity={0.9} transform={`rotate(${rnd(i, 83) * 180} ${560 + rnd(i, 81) * 460} ${1470 + rnd(i, 82) * 120})`} />)}
        <Destello x={210} y={1200} k={prog(t, tTr + 0.1, tTr + 0.5)} s={1.2} c="#FFF4C8" />
        {rueda > 0 ? <Lata2 x={lerp(1350, 1010, rueda)} y={1480} s={0.6} r={-90 - rueda * 300} t={t} boca="risa" /> : null}
        {t > tAr ? <Bote x={980} y={1440} s={0.5} t={t} boca="risa" mx={-0.8} /> : null}
      </Cam>
      <Vin />
    </g>
  );
};

// e5 · «Ahora el vaso: una lata, ciento cuarenta calorías y diez cucharaditas de azúcar.»
const Barra: React.FC<{t: number; mesa?: number}> = ({t, mesa = 1360}) => (
  <g>
    <rect x={-500} y={-400} width={2080} height={2400} fill="url(#mxPared)" />
    <rect x={40} y={560} width={460} height={440} rx={12} fill="#7F9CC6" stroke="#D5DEE8" strokeWidth={12} />
    <path d="M80 990 L220 572 M170 990 L310 572" stroke="#fff" strokeWidth={24} opacity={0.18} />
    {/* botellero con neveras */}
    <rect x={620} y={470} width={420} height={mesa - 470} rx={18} fill="#1A2230" />
    {[0, 1].map((k) => (
      <g key={k}>
        <rect x={640 + k * 200} y={490} width={180} height={mesa - 520} rx={10} fill="#8FE8FF" opacity={0.22} />
        {[0, 1, 2, 3].map((f) => (
          <g key={f}>
            <rect x={640 + k * 200} y={640 + f * 180} width={180} height={8} fill="#CFE8F0" opacity={0.6} />
            {[0, 1, 2, 3].map((b) => <rect key={b} x={652 + k * 200 + b * 42} y={570 + f * 180} width={30} height={70} rx={8} fill={['#E3262E', '#3FD08A', '#FFD23F', '#4C86FF'][(b + f + k) % 4]} opacity={0.85} />)}
          </g>
        ))}
      </g>
    ))}
    <rect x={620} y={470} width={420} height={mesa - 470} rx={18} fill="none" stroke="#3A4658" strokeWidth={12} />
    <rect x={-500} y={mesa} width={2080} height={44} fill="url(#mxEnc)" />
    <rect x={-500} y={mesa + 44} width={2080} height={700} fill="url(#mxMueble)" />
    {Array.from({length: 14}, (_, i) => <rect key={i} x={-480 + i * 160} y={mesa + 60} width={10} height={600} fill="#2A1608" opacity={0.5} />)}
    {[240, 840].map((x, i) => <g key={i} transform={`translate(${x} ${1740 + i * 20})`}><rect x={-14} y={0} width={28} height={300} fill="#9AA4AE" /><ellipse rx={150} ry={40} fill="#C8202A" /><ellipse cy={-8} rx={130} ry={28} fill="#E8474E" /></g>)}
    {Array.from({length: 8}, (_, i) => <circle key={i} cx={rnd(i, 95) * 1080} cy={500 + ((rnd(i, 96) * 800 - t * 40) % 800 + 800) % 800} r={4 + rnd(i, 97) * 5} fill="#CFE6FF" opacity={0.3} />)}
  </g>
);
const EscLata: React.FC<E> = ({t, c}) => {
  const tLa = c('lata'), tCi = c('ciento'), tCa = c('calorías'), tDi = c('diez'), tAz = c('azúcar');
  const fase = t < tCi - 0.04 ? 0 : t < tDi - 0.1 ? 1 : 2;
  if (fase === 0) {
    const abre = prog(t, tLa - 0.05, tLa + 0.1);
    return (
      <g>
        <LuzDefs /><MisDefs />
        <Cam z={lerp(1.0, 1.08, t / tCi) + golpe(t, tLa, 0.25) * 0.04} fx={540} fy={1040}>
          <Barra t={t} />
          <path d="M470 -100 L610 -100 L860 1380 L260 1380 Z" fill="url(#mxFocoY)" opacity={0.5} />
          <Muneco x={190} y={1560} s={0.95} t={t} mI={{x: -120, y: -210}} mD={{x: 26, y: -470}} botella boca="o" mx={0.9} my={0.1} sudor={0.6} />
          <rect x={-500} y={1360} width={1000} height={44} fill="url(#mxEnc)" />
          <rect x={-500} y={1404} width={1000} height={200} fill="url(#mxMueble)" />
          <Sombra x={560} y={1364} rx={170} />
          <Lata2 x={560} y={1362} s={1.75} t={t} abre={abre} boca={abre > 0 ? 'risa' : 'feliz'} mx={-0.5} my={-0.2} sq={golpe(t, tLa, 0.3)} mI={{x: -150, y: -110}} mD={{x: 150, y: -110}} />
          {abre > 0 ? Array.from({length: 16}, (_, i) => {
            const q = ((t - tLa) * 1.6 + rnd(i, 11)) % 1;
            return <circle key={i} cx={545 + (rnd(i, 12) - 0.5) * 220 * q} cy={860 - q * 360} r={6 + rnd(i, 13) * 12} fill="none" stroke="#FFE7C8" strokeWidth={5} opacity={(1 - q) * 0.9} />;
          }) : null}
          <Destello x={545} y={860} k={prog(t, tLa, tLa + 0.4)} s={0.9} c="#FFE7C8" />
        </Cam>
        <Vin />
      </g>
    );
  }
  if (fase === 1) {
    const tb = t - tCi;
    const sep = easeOut(prog(tb, 0, 0.3)) * 95;
    const kc = Math.round(140 * prog(t, tCi, tCa + 0.15));
    return (
      <g>
        <LuzDefs /><MisDefs />
        <clipPath id="mxCorI"><rect x={-200} y={-320} width={200} height={340} /></clipPath>
        <clipPath id="mxCorD"><rect x={0} y={-320} width={200} height={340} /></clipPath>
        <Cam z={1.0 + golpe(t, tCa, 0.25) * 0.04} fx={540} fy={960}>
          <Barra t={t} mesa={1560} />
          <ellipse cx={540} cy={1200} rx={480} ry={520} fill="url(#mxHaloR)" opacity={0.6} />
          <Marcador x={250} y={620} w={320} h={120} texto={`${kc} kcal`} />
          <g transform="translate(540 1560) scale(2.3)">
            <rect x={-72} y={-258} width={144} height={242} rx={12} fill="url(#mxCola)" />
            {Array.from({length: 14}, (_, i) => {
              const q = (tb * (0.6 + rnd(i, 3) * 0.6) + rnd(i, 4)) % 1;
              return <circle key={i} cx={-60 + rnd(i, 5) * 120} cy={-20 - q * 230} r={3 + rnd(i, 6) * 5} fill="none" stroke="#FFD9B0" strokeWidth={1.6} opacity={0.8 * (1 - q)} />;
            })}
            {Array.from({length: 10}, (_, i) => (
              <g key={`a${i}`} transform={`translate(${-50 + (i % 4) * 33 + Math.sin(tb * 3 + i) * 4} ${-60 - Math.floor(i / 4) * 52 - Math.cos(tb * 2 + i) * 4}) rotate(${i * 23 + tb * 40})`}>
                <rect x={-11} y={-11} width={22} height={22} rx={3} fill="#FFFFFF" />
                <rect x={-11} y={-11} width={22} height={7} rx={3} fill="#E4ECF2" />
                <circle cx={-4} cy={1} r={2.4} fill="#1C100B" /><circle cx={4} cy={1} r={2.4} fill="#1C100B" />
              </g>
            ))}
            <g transform={`translate(${-sep / 2.3} 0)`} clipPath="url(#mxCorI)"><Lata2 x={0} y={0} t={t} boca="o" mx={-0.6} /></g>
            <g transform={`translate(${sep / 2.3} 0)`} clipPath="url(#mxCorD)"><Lata2 x={0} y={0} t={t} boca="o" mx={0.6} /></g>
            {sep > 5 ? <g><rect x={-sep / 2.3 - 4} y={-262} width={8} height={250} fill="#B9C2C8" /><rect x={sep / 2.3 - 4} y={-262} width={8} height={250} fill="#B9C2C8" /></g> : null}
          </g>
          <Rot x={830} y={950} ax={600} ay={1300} k={prog(tb, 0.3, 0.55)}>azúcar</Rot>
          <Etiqueta x={560} y={800} k={prog(t, tCa - 0.05, tCa + 0.2)} texto="140 kcal" col="#FFD0C8" />
          <Destello x={560} y={800} k={prog(t, tCa + 0.1, tCa + 0.5)} s={1.4} c="#FF8A7A" />
        </Cam>
        <Vin />
      </g>
    );
  }
  const tc = t - tDi;
  const tl = (i: number) => 0.05 + i * 0.11 + 0.16;
  let n = 0;
  for (let i = 0; i < 10; i++) n += clamp((tc - tl(i)) / 0.08);
  const cuenta = Math.round(n);
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={lerp(1.06, 1.0, easeOut(prog(tc, 0, 0.3))) + golpe(t, tAz, 0.25) * 0.03} fx={540} fy={960}>
        <ParedCocina t={t} mesa={1500} />
        <ellipse cx={640} cy={1200} rx={360} ry={460} fill="url(#mxHaloA)" opacity={0.45} />
        <Sombra x={640} y={1504} rx={180} />
        <VasoAzucar x={640} y={1500} s={1.45} n={n} t={t} />
        {Array.from({length: 10}, (_, i) => {
          const q = prog(tc, tl(i) - 0.2, tl(i));
          return q > 0 && tc < tl(i) + 0.06 ? <Cucharita key={i} x={640 + (i % 2 ? 30 : -30)} y={lerp(470, 880, easeIn(q))} s={1.3} r={lerp(-20, 70, q) * (i % 2 ? -1 : 1)} /> : null;
        })}
        <g transform={`translate(230 960) scale(${1 + golpe(tc, tl(Math.max(0, cuenta - 1)) + 0.08, 0.15) * 0.15})`}>
          <circle r={110} fill="#FFFFFF" stroke="#2A1710" strokeWidth={8} />
          <Txt x={0} y={46} s={130} c="#2A1710">{String(cuenta)}</Txt>
        </g>
        <Fuente x={230} y={1120} texto="USDA" k={prog(t, tAz - 0.1, tAz + 0.2)} />
        <Sombra x={240} y={1504} rx={110} />
        <Lata2 x={240} y={1500} s={0.95} t={t} boca={cuenta > 6 ? 'o' : 'feliz'} mx={0.8} my={-0.3} rubor={prog(t, tAz, tAz + 0.3)} mD={{x: 140, y: -180}} />
        <Etiqueta x={640} y={760} k={prog(t, tAz - 0.05, tAz + 0.2)} texto="39 g azúcar" col="#FFFFFF" />
      </Cam>
      <Vin />
    </g>
  );
};

// e6 · «Falta el más difícil de ver: lo que viene en paquete.»
const PCOL = ['#E3262E', '#FFB020', '#3FA0FF', '#9A4CE0', '#3FD08A', '#FF6A9A', '#F2E04A'];
const Pasillo: React.FC<{t: number; esconde?: number}> = ({t, esconde = 0}) => {
  const filas = [0.08, 0.27, 0.46, 0.65, 0.84];
  const yb = (f: number, x: number) => lerp(lerp(60, 1980, f), lerp(560, 760, f), (x + 300) / 760);
  const lado = (m: number) => (
    <g transform={m < 0 ? 'translate(1080 0) scale(-1 1)' : undefined}>
      <path d="M-300 60 L460 560 L460 760 L-300 1980 Z" fill="#DDE3E8" />
      {filas.slice(0, -1).map((f0, r) => Array.from({length: 8}, (_, k) => {
        const kk = 7 - k, u = 1 - Math.pow(1 - kk / 8, 2), x = lerp(-280, 440, u);
        const fondo = yb(filas[r + 1], x), alto = (fondo - yb(f0, x)) * 0.78 * (1 - esconde * 0.75), w = (fondo - yb(f0, x)) * 0.5;
        const col = PCOL[Math.floor(rnd(kk + r * 9, m < 0 ? 5 : 6) * 7)];
        return <g key={`${r}-${k}`}><rect x={x} y={fondo - alto} width={w} height={alto} rx={w * 0.1} fill={col} /><rect x={x + w * 0.15} y={fondo - alto * 0.6} width={w * 0.7} height={alto * 0.22} fill="#fff" opacity={0.6} /></g>;
      }))}
      {filas.map((f) => <path key={f} d={`M-300 ${lerp(60, 1980, f)} L460 ${lerp(560, 760, f)}`} stroke="#8E98A2" strokeWidth={14} />)}
    </g>
  );
  return (
    <g>
      <rect x={-500} y={-400} width={2080} height={2400} fill="#2E343C" />
      {[-1, 0, 1].map((l) => <path key={l} d={`M${540 + l * 340 - 30} -200 L${540 + l * 340 + 30} -200 L${540 + l * 40 + 5} 560 L${540 + l * 40 - 5} 560 Z`} fill="#F4FAFF" opacity={0.8} />)}
      <path d="M-300 1980 L1380 1980 L620 760 L460 760 Z" fill="url(#mxSuper)" />
      {[0.15, 0.35, 0.55, 0.75].map((u) => { const y = lerp(1900, 780, Math.pow(u, 0.7)), sc = lerp(1, 0.15, Math.pow(u, 0.7)); return <path key={u} d={`M${540 - 50 * sc} ${y + 40 * sc} L540 ${y - 40 * sc} L${540 + 50 * sc} ${y + 40 * sc}`} stroke="#FFD21F" strokeWidth={18 * sc} fill="none" strokeLinecap="round" strokeLinejoin="round" />; })}
      {lado(1)}{lado(-1)}
    </g>
  );
};
const Carro: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cy={40} rx={230} ry={30} fill="#000" opacity={0.25} />
    <g filter="url(#mxMet)">
      <path d="M-200 -280 L200 -280 L160 -20 L-160 -20 Z" fill="#B9C4CC" opacity={0.35} />
      {Array.from({length: 9}, (_, i) => <line key={i} x1={-200 + i * 50} y1={-280} x2={-160 + i * 40} y2={-20} stroke="#D5DDE3" strokeWidth={8} />)}
      {[0, 1, 2, 3].map((i) => <line key={`h${i}`} x1={-200 + i * 10} y1={-280 + i * 87} x2={200 - i * 10} y2={-280 + i * 87} stroke="#D5DDE3" strokeWidth={8} />)}
      <rect x={-210} y={-296} width={420} height={18} rx={9} fill="#E3262E" />
    </g>
    {[-130, 130].map((wx) => <circle key={wx} cx={wx} cy={20} r={22} fill="#2B2F36" />)}
  </g>
);
const EscPaquete: React.FC<E> = ({t, c}) => {
  const tFa = c('Falta'), tDi = c('difícil'), tLo = c('lo'), tPa = c('paquete');
  const B = t >= tLo - 0.04;
  if (!B) {
    const esconde = clamp(prog(t, tFa - 0.05, tFa + 0.12) - prog(t, tDi + 0.1, tDi + 0.4));
    const lp = easeOut(prog(t, 0, tDi));
    const lx = lerp(260, 790, lp), ly = lerp(860, 1000, lp) + Math.sin(t * 6) * 10;
    const pilla = t > tDi;
    return (
      <g>
        <LuzDefs /><MisDefs />
        <Cam z={lerp(1.0, 1.08, t / tLo)} fx={540} fy={1000} rot={Math.sin(t * 2) * 0.8}>
          <Pasillo t={t} esconde={esconde} />
          <g transform={`translate(0 ${esconde * 30})`} opacity={1 - esconde * 0.7}>
            <Bolsa x={100} y={880} s={0.72} t={t} boca="feliz" mx={0.7} r={-6} />
            <Caja x={130} y={1330} s={0.7} t={t} boca="feliz" mx={0.7} r={4} />
            <Lata2 x={985} y={980} s={0.62} t={t} boca="feliz" mx={-0.7} />
          </g>
          <Barrita x={790} y={1010} s={0.6} t={t} boca={pilla ? 'o' : 'feliz'} mx={-0.6} gafas={pilla ? 1 - prog(t, tDi, tDi + 0.4) : 1} />
          <Destello x={790} y={1010} k={prog(t, tDi + 0.05, tDi + 0.45)} s={0.9} />
          <Muneco x={540} y={1610} s={0.85} t={t} mI={{x: -80, y: -300}} mD={{x: 80, y: -300}} boca={pilla ? 'o' : 'feliz'} mx={pilla ? 0.8 : 0} my={-0.3} />
          <Carro x={540} y={1640} s={0.95} />
          <g transform={`translate(${lx} ${ly}) rotate(${-30 + Math.sin(t * 3) * 10})`}>
            <circle r={120} fill="#CFEFFF" opacity={0.25} />
            <circle r={120} fill="none" stroke="#2A1710" strokeWidth={20} /><circle r={120} fill="none" stroke="#E8B850" strokeWidth={10} />
            <rect x={-18} y={124} width={36} height={170} rx={16} fill="#2A1710" />
          </g>
        </Cam>
        <Vin />
      </g>
    );
  }
  const tb = t - tLo;
  const saluda = prog(t, tPa - 0.05, tPa + 0.2);
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={lerp(1.1, 1.0, easeOut(prog(tb, 0, 0.3))) + golpe(t, tPa, 0.25) * 0.04} fx={540} fy={1000}>
        <rect x={-500} y={-400} width={2080} height={2400} fill="#DDE3E8" />
        <g filter="url(#b22)">
          {Array.from({length: 24}, (_, i) => <rect key={i} x={-100 + (i % 6) * 220} y={420 + Math.floor(i / 6) * 330} width={170} height={240} rx={16} fill={PCOL[i % 7]} opacity={0.8} />)}
          {[0, 1, 2, 3].map((i) => <rect key={`r${i}`} x={-300} y={680 + i * 330} width={1700} height={22} fill="#8E98A2" />)}
        </g>
        <circle cx={540} cy={1030} r={360} fill="#E8F8FF" opacity={0.35} />
        <Barrita x={540} y={1030} s={2.0} t={t} boca={t > tPa ? 'risa' : 'o'} mx={0.2} my={-0.2} gafas={0} r={Math.sin(t * 5) * 3} />
        {[0, 1, 2].map((i) => { const q = (tb * 1.8 + i * 0.33) % 1; return <path key={i} d={GOTA} transform={`translate(${720 + i * 30} ${930 + q * 120}) scale(2)`} fill="#A8E4FF" opacity={1 - q} />; })}
        <g transform={`translate(${540 + 160} ${1030 - 260 - prog(tb, 0, 0.5) * -400}) rotate(${tb * 200})`}>
          <rect x={-70} y={-16} width={60} height={46} rx={14} fill="#111" /><rect x={10} y={-16} width={60} height={46} rx={14} fill="#111" />
        </g>
        <circle cx={540} cy={1030} r={360} fill="none" stroke="#2A1710" strokeWidth={34} />
        <circle cx={540} cy={1030} r={360} fill="none" stroke="#E8B850" strokeWidth={16} />
        <Lata2 x={170} y={900 - back(saluda) * 30} s={0.7} t={t} boca={saluda > 0 ? 'risa' : 'feliz'} mx={0.8} mD={saluda > 0 ? {x: 110, y: -300 + Math.sin(t * 16) * 30} : undefined} />
        <Caja x={930} y={860 - back(saluda) * 30} s={0.72} t={t} boca={saluda > 0 ? 'risa' : 'feliz'} mx={-0.8} r={-6} />
        <Bolsa x={190} y={1420 - back(saluda) * 30} s={0.85} t={t} boca={saluda > 0 ? 'risa' : 'feliz'} mx={0.8} mano={saluda} />
      </Cam>
      <Vin />
    </g>
  );
};

// e7 · «Veinte adultos, dos semanas, menús ultraprocesados. ¿Qué pasó?»
const Comedor: React.FC<{t: number; mesa?: number}> = ({t, mesa = 1300}) => (
  <g>
    <rect x={-500} y={-400} width={2080} height={2400} fill="url(#mxClinica)" />
    <rect x={110} y={480} width={330} height={380} rx={14} fill="#F4FBFF" />
    <rect x={110} y={480} width={330} height={380} rx={14} fill="none" stroke="#FFFFFF" strokeWidth={16} />
    <rect x={267} y={480} width={16} height={380} fill="#fff" />
    <circle cx={200 + Math.sin(t * 0.4) * 10} cy={580} r={40} fill="#FFF2B0" opacity={0.8} />
    <rect x={-500} y={mesa - 120} width={2080} height={1200} fill="#EEF3F6" />
    {Array.from({length: 12}, (_, i) => <line key={i} x1={-500 + i * 180} y1={mesa - 120} x2={-500 + i * 180} y2={2200} stroke="#C9D6DE" strokeWidth={4} />)}
    <rect x={-500} y={mesa - 124} width={2080} height={10} fill="#9EC6DA" />
  </g>
);
const Mesa: React.FC<{x0: number; x1: number; y: number; luz?: number}> = ({x0, x1, y, luz = 0}) => (
  <g>
    <rect x={x0} y={y} width={x1 - x0} height={30} rx={8} fill="#F4F0E6" />
    <rect x={x0} y={y + 30} width={x1 - x0} height={46} fill="#9EC6DA" />
    <rect x={x0} y={y + 30} width={x1 - x0} height={8} fill="#7AA6BC" />
    {[x0 + 30, x1 - 54].map((lx) => <rect key={lx} x={lx} y={y + 76} width={24} height={220} rx={6} fill="#8A9AA6" />)}
    {luz > 0 ? <rect x={x0} y={y - 10} width={x1 - x0} height={250} fill="#FFE27A" opacity={luz * 0.18} /> : null}
  </g>
);
const EscEstudio: React.FC<E> = ({t, c}) => {
  const tVe = c('Veinte'), tAd = c('adultos'), tDo = c('dos'), tMe = c('menús'), tUl = c('ultraprocesados'), tQu = c('Qué');
  const B = t >= tMe - 0.04;
  const quieto = t > tQu - 0.03;
  const tt = quieto ? tQu : t;
  const foco = prog(t, tUl - 0.05, tUl + 0.25);
  const N = (mesa: number, i: number) => {
    const fila = i < 5 ? 0 : 1, k = i % 5;
    return {x: mesa * 500 + 80 + k * 92 + fila * 46, y: fila ? 1170 : 1290, s: fila ? 0.26 : 0.3, idx: mesa * 10 + i};
  };
  const todos = [0, 1].flatMap((m) => Array.from({length: 10}, (_, i) => N(m, i)));
  const z = B ? lerp(1.85, 1.7, easeOut(prog(t, tMe, tMe + 0.3))) + golpe(t, tQu, 0.3) * 0.06 : lerp(1.16, 1.22, t / tMe);
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={z} fx={B ? 290 : 540} fy={B ? 1130 : 990}>
        <Comedor t={t} />
        <Calendario x={790} y={680} s={0.8} n={14 * prog(t, tDo - 0.05, tMe)} />
        <g filter="url(#mxMad)">
          {todos.map((m) => {
            const on = prog(t, tVe + m.idx * 0.042, tVe + 0.1 + m.idx * 0.042);
            const come = B && !quieto ? 0.5 + 0.5 * Math.sin(tt * 9 + m.idx) : 0.3;
            const proc = m.x < 540;
            return (
              <g key={m.idx} opacity={0.35 + 0.65 * on}>
                <Muneco sinF x={m.x} y={m.y} s={m.s * (1 + golpe(t, tVe + m.idx * 0.042, 0.2) * 0.15)} t={tt} fase={m.idx} mI={{x: -90, y: -250}} mD={{x: 30, y: lerp(-300, -450, come)}} boca={quieto ? 'o' : on > 0 ? (B ? 'risa' : 'feliz') : 'o'} mx={quieto ? 0 : proc ? 0.3 : -0.3} my={quieto ? -0.8 : 0.3} />
              </g>
            );
          })}
        </g>
        <Mesa x0={30} x1={510} y={1190} luz={foco} />
        <Mesa x0={570} x1={1050} y={1190} />
        {[0, 1, 2, 3].map((i) => <Bandeja key={i} x={100 + i * 120} y={1180} s={0.42} proc />)}
        {[0, 1, 2, 3].map((i) => <Bandeja key={`f${i}`} x={640 + i * 120} y={1180} s={0.42} proc={false} />)}
        {B ? <rect x={540} y={300} width={800} height={1400} fill="#1A2A3A" opacity={foco * 0.45} /> : null}
        <Fuente x={540} y={1480} texto="Hall et al. 2019" k={B ? 0 : prog(t, tAd - 0.1, tAd + 0.2)} />
        {B ? <g><Sombra x={450} y={1502} rx={80} /><Muneco x={450} y={1500} s={0.6} t={tt} mI={{x: -90, y: -250}} mD={{x: 24, y: -424}} boca="o" mx={-0.7} my={-0.3} /></g> : null}
        {quieto ? <Interroga x={290} y={1010} s={0.8 * back(prog(t, tQu, tQu + 0.25))} r={Math.sin(t * 9) * 6} /> : null}
      </Cam>
      <Vin />
    </g>
  );
};

// e8 · «Comieron a gusto: quinientas calorías más al día y casi un kilo.»
const Bano: React.FC<{t: number; suelo?: number}> = ({t, suelo = 1420}) => (
  <g>
    <rect x={-500} y={-400} width={2080} height={2400} fill="url(#mxBano)" />
    {Array.from({length: 16}, (_, i) => <line key={i} x1={-500 + i * 130} y1={300} x2={-500 + i * 130} y2={suelo} stroke="#0E3E48" strokeWidth={5} opacity={0.5} />)}
    {Array.from({length: 10}, (_, i) => <line key={`h${i}`} x1={-500} x2={1580} y1={300 + i * 130} y2={300 + i * 130} stroke="#0E3E48" strokeWidth={5} opacity={0.5} />)}
    <rect x={-500} y={suelo} width={2080} height={800} fill="#D9E4E8" />
    {Array.from({length: 10}, (_, i) => <line key={`s${i}`} x1={540 + (i - 5) * 120} y1={suelo} x2={540 + (i - 5) * 420} y2={2200} stroke="#AFC0C6" strokeWidth={4} />)}
    <ellipse cx={540} cy={suelo + 160} rx={460} ry={90} fill="#F28AA8" opacity={0.75} />
    {Array.from({length: 6}, (_, i) => <circle key={`b${i}`} cx={rnd(i, 61) * 1080} cy={500 + ((rnd(i, 62) * 700 - t * 30) % 700 + 700) % 700} r={6 + rnd(i, 63) * 8} fill="none" stroke="#CFF4FF" strokeWidth={3} opacity={0.35} />)}
  </g>
);
const EscKilo: React.FC<E> = ({t, c}) => {
  const tCo = c('Comieron'), tQu = c('quinientas'), tDi = c('día'), tY = c('y'), tCa = c('casi'), tKi = c('kilo');
  const fase = t < tQu - 0.04 ? 0 : t < tY - 0.04 ? 1 : 2;
  if (fase === 0) {
    return (
      <g>
        <LuzDefs /><MisDefs />
        <Cam z={lerp(1.3, 1.36, t / tQu)} fx={540} fy={1260}>
          <Comedor t={t} mesa={1420} />
          {[230, 540, 850].map((x, i) => (
            <g key={i}>
              <Muneco x={x} y={1500} s={0.85} t={t} fase={i} mI={{x: -70, y: -300}} mD={i === 1 ? {x: 14, y: -452} : {x: 70, y: -300}} boca="risa" lengua={i !== 1 ? 0.6 + 0.4 * Math.sin(t * 10 + i) : 0} mx={(i - 1) * -0.4} my={-0.2} />
            </g>
          ))}
          <Mesa x0={-100} x1={1180} y={1300} />
          {[230, 540, 850].map((x, i) => <g key={i}><Bandeja x={x} y={1290} s={0.75} proc /><circle cx={x + 50} cy={1296} r={6} fill="#C9802E" /></g>)}
          {Array.from({length: 10}, (_, i) => <circle key={i} cx={rnd(i, 71) * 1000 + 40} cy={1305 + rnd(i, 72) * 18} r={4} fill="#C9802E" />)}
        </Cam>
        <Vin />
      </g>
    );
  }
  if (fase === 1) {
    const tb = t - tQu;
    const nb = Math.floor(clamp(prog(t, tQu + 0.05, tY - 0.15)) * 14);
    return (
      <g>
        <LuzDefs /><MisDefs />
        <Cam z={1.0 + golpe(t, tQu, 0.3) * 0.06} fx={540} fy={960} rot={golpe(t, tQu, 0.3) * 2}>
          <Bano t={t} />
          <Calendario x={830} y={640} s={0.62} n={14} />
          <rect x={700} y={1000} width={340} height={16} rx={6} fill="#E8EEF0" />
          <Bote x={760} y={1000} s={0.45} t={t} boca="risa" mx={-0.6} />
          <Lata2 x={900} y={1000} s={0.5} t={t} boca="risa" mx={-0.8} />
          {Array.from({length: nb}, (_, i) => <g key={i} transform={`translate(${200 + Math.sin(i * 2.1) * 8} ${1500 - i * 24}) rotate(${Math.sin(i * 1.7) * 3})`}><rect x={-120} y={-22} width={240} height={26} rx={8} fill={i % 2 ? '#F28A3C' : '#E2702A'} /><rect x={-100} y={-30} width={60} height={12} rx={4} fill="#C9802E" /><rect x={40} y={-36} width={26} height={18} rx={4} fill="#E3262E" /></g>)}
          <g transform="translate(560 1450)">
            <ellipse cy={30} rx={300} ry={40} fill="#000" opacity={0.25} />
            <g filter="url(#mxMet)"><path d="M-280 0 L280 0 L240 -90 L-240 -90 Z" fill="#F4F6F8" /><rect x={-280} y={0} width={560} height={30} rx={10} fill="#B9C4CC" /></g>
            <rect x={-70} y={-70} width={140} height={46} rx={10} fill="#1A2A22" />
            <Txt x={0} y={-35} s={42} c="#7CF0C0">{tb > 0.5 ? '+' : '0'}</Txt>
          </g>
          <Muneco x={560} y={1370} s={0.92} t={t} mI={{x: -110, y: -330}} mD={{x: 110, y: -330}} boca="o" mx={-0.6} my={0.5} sudor={0.8} />
          <Etiqueta x={560} y={780} k={prog(t, tQu - 0.05, tQu + 0.2)} texto="+500 kcal" col="#FF8A7A" tinta="#fff" />
          <Etiqueta x={560} y={900} k={prog(t, tDi - 0.05, tDi + 0.2)} texto="al día" col="#FFFFFF" s={0.8} r={4} />
          <Destello x={200} y={1300} k={prog(t, tQu, tQu + 0.4)} s={1.3} c="#FF8A7A" />
          <Fuente x={300} y={1546} texto="Hall et al. 2019" k={prog(tb, 0.3, 0.5)} />
        </Cam>
        <Vin />
      </g>
    );
  }
  const tc = t - tY;
  const aguja = lerp(0, 42, back(prog(t, tKi - 0.1, tKi + 0.2))) + Math.sin(t * 20) * 4 * (1 - prog(t, tCa, tKi));
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={lerp(1.12, 1.0, easeOut(prog(tc, 0, 0.3))) + golpe(t, tKi, 0.25) * 0.05} fx={540} fy={1000}>
        <Bano t={t} suelo={1560} />
        <g transform="translate(560 1080)">
          <circle r={360} fill="#B9C4CC" />
          <g filter="url(#mxMet)"><circle r={330} fill="#F8FAFB" /></g>
          <path d="M0 0 L0 -300 A300 300 0 0 1 200 -224 Z" fill="#FF6A5A" opacity={0.25 * prog(t, tKi, tKi + 0.3)} />
          {Array.from({length: 41}, (_, i) => { const a = (-100 + i * 5) * Math.PI / 180, l = i % 5 ? 24 : 50; return <line key={i} x1={Math.sin(a) * 300} y1={-Math.cos(a) * 300} x2={Math.sin(a) * (300 - l)} y2={-Math.cos(a) * (300 - l)} stroke="#2A3038" strokeWidth={i % 5 ? 4 : 8} />; })}
          <g transform={`rotate(${aguja})`}><path d="M-12 30 L0 -280 L12 30 Z" fill="#E2332B" /></g>
          <circle r={30} fill="#2A3038" />
          <Etiqueta x={0} y={170} k={prog(t, tKi - 0.05, tKi + 0.2)} texto="+0,9 kg" col="#FFD23F" r={0} />
        </g>
        <Destello x={660} y={820} k={prog(t, tKi + 0.05, tKi + 0.45)} s={1.2} c="#FF6A5A" />
        <Muneco x={120} y={1640} s={1.2} r={14} t={t} mI={{x: -100, y: -260}} mD={{x: 60, y: -440}} boca="o" mx={0.8} my={0.7} sudor={1} />
      </Cam>
      <Vin />
    </g>
  );
};

// e9 · «El gimnasio no falló: faltaba contar la cocina.»
const EscCocina: React.FC<E> = ({t, c}) => {
  const tGi = c('gimnasio'), tFa = c('falló'), tFt = c('faltaba'), tCo = c('contar'), tCc = c('cocina');
  const B = t >= tFt - 0.04;
  const rep = B ? 0.1 : clamp(0.5 + 0.5 * Math.sin(t * 7) + back(prog(t, tFa - 0.1, tFa + 0.2)));
  const cinta = easeOut(prog(t, tCo - 0.2, tCo + 0.3));
  const esconde = easeOut(prog(t, tCc - 0.05, tCc + 0.3));
  const z = B ? lerp(1.5, 1.38, easeOut(prog(t, tFt, tFt + 0.3))) : lerp(0.92, 0.98, t / tFt);
  const hy = lerp(-400, -600, rep);
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={z} fx={B ? 800 : 540} fy={B ? 1010 : 1080}>
        <Gimnasio t={t} marc={B ? '' : t > tFa ? 'GYM OK' : '0 kcal'} marcCol={t > tFa ? '#7CF0C0' : undefined} cinta={cinta} />
        <Focos azul={300} amar={900} op={0.45} />
        <Sombra x={300} y={1502} rx={210} />
        <Muneco x={300} y={1500} s={1.35} t={t} mI={{x: -110, y: hy}} mD={{x: 110, y: hy}} pesa sudor={0.6} boca={t > tFa ? 'risa' : 'feliz'} mx={0.5} brillo={golpe(t, tFa, 0.8)} />
        <g transform="translate(520 1600)"><path d="M-50 -150 Q-50 -70 0 -60 Q50 -70 50 -150 Z" fill="#FFC83C" /><rect x={-10} y={-62} width={20} height={40} fill="#E2A82A" /><rect x={-44} y={-24} width={88} height={24} rx={6} fill="#C98B2E" /><path d="M-50 -140 Q-90 -130 -60 -96 M50 -140 Q90 -130 60 -96" stroke="#FFC83C" strokeWidth={10} fill="none" /></g>
        <Destello x={300} y={760} k={prog(t, tFa, tFa + 0.4)} s={1.5} c="#8FD0FF" />
        {cinta > 0.5 ? <path d={`M${780} 1190 l70 -40 l-10 80 Z`} fill="#FFD21F" stroke="#1A1A1A" strokeWidth={6} opacity={prog(cinta, 0.5, 1)} /> : null}
        <Sombra x={740 + esconde * 120} y={1124} rx={100} />
        <Bolsa x={1070} y={990} s={0.78} t={t} boca="triste" mx={-0.8} my={0.4} />
        <g transform={`translate(${esconde * 150} ${esconde * 20})`}><Bote x={740} y={1122} s={0.72 - esconde * 0.08} t={t} boca={B ? 'triste' : 'feliz'} mx={B ? 0.9 : -0.6} my={0.4} rubor={B ? 1 : 0} sq={golpe(t, tCc, 0.3)} /></g>
        <Lata2 x={900} y={1122} s={0.82} t={t} boca="triste" mx={B ? -0.9 : -0.6} my={0.3} rubor={B ? 1 : 0} />
        {B ? <Rot x={880} y={1320} ax={880} ay={1240} k={prog(t, tCc - 0.1, tCc + 0.2)}>sin contar</Rot> : null}
      </Cam>
      <Vin />
    </g>
  );
};

// e10 · «Mándaselo a quien entrena a diario y ama la mayonesa.»
const ChatMovil: React.FC<{x: number; y: number; s?: number; r?: number; t: number; k: number}> = ({x, y, s = 1, r = 0, t, k}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <rect x={-250} y={-470} width={500} height={940} rx={72} fill="#12161C" />
    <rect x={-228} y={-448} width={456} height={896} rx={54} fill="#EEF2EA" />
    <rect x={-228} y={-448} width={456} height={130} rx={54} fill="#1E6A4A" />
    <rect x={-228} y={-360} width={456} height={42} fill="#1E6A4A" />
    <circle cx={-150} cy={-372} r={36} fill="#F4D29C" /><circle cx={-162} cy={-378} r={5} fill="#1C100B" /><circle cx={-140} cy={-378} r={5} fill="#1C100B" />
    <rect x={-96} y={-392} width={150} height={20} rx={10} fill="#FFFFFF" opacity={0.85} />
    <rect x={-96} y={-362} width={90} height={14} rx={7} fill="#FFFFFF" opacity={0.5} />
    <rect x={-200} y={-270} width={250} height={70} rx={30} fill="#FFFFFF" />
    <rect x={-180} y={-246} width={180} height={12} rx={6} fill="#C9D2CC" /><rect x={-180} y={-226} width={120} height={12} rx={6} fill="#C9D2CC" />
    {k > 0 ? (
      <g transform={`translate(0 ${(1 - easeOut(k)) * 80})`} opacity={clamp(k * 2)}>
        <rect x={-40} y={-150} width={250} height={84} rx={36} fill="#7CF0C0" />
        <Txt x={85} y={-94} s={44} c="#0B3A26">mira esto</Txt>
        <rect x={-40} y={-44} width={250} height={290} rx={30} fill="#FFFFFF" stroke="#7CF0C0" strokeWidth={8} />
        <Bote x={85} y={200} s={0.52} t={t} boca="risa" mx={-0.4} />
      </g>
    ) : null}
    <rect x={-200} y={340} width={400} height={70} rx={35} fill="#FFFFFF" stroke="#C9D2CC" strokeWidth={4} />
    <circle cx={160} cy={375} r={28} fill="#1E6A4A" />
  </g>
);
const EscEnvia: React.FC<E> = ({t, c}) => {
  const tMa = c('Mándaselo'), tEn = c('entrena'), tY = c('y'), tAm = c('ama'), tMy = c('mayonesa');
  const B = t >= tY - 0.04;
  if (!B) {
    const vu = easeOut(prog(t, tMa + 0.05, tEn - 0.05));
    const curl = t > tEn - 0.05 ? 0.5 + 0.5 * Math.sin((t - tEn) * 14 - 1.57) : 0;
    const av: P = {x: lerp(500, 850, vu), y: lerp(880, 930, vu) - Math.sin(vu * Math.PI) * 260};
    return (
      <g>
        <LuzDefs /><MisDefs />
        <Cam z={lerp(1.0, 1.05, t / tY)} fx={540} fy={1000}>
          <g filter="url(#b22)"><Gimnasio t={t} marc="" /></g>
          <rect x={-500} y={-400} width={2080} height={2400} fill="#0A1A52" opacity={0.25} />
          <ChatMovil x={390} y={1060} s={0.92} r={-6} t={t} k={prog(t, 0, 0.25)} />
          <Sombra x={840} y={1562} rx={120} />
          <Muneco x={840} y={1560} s={0.78} t={t} mI={{x: -100, y: -250}} mD={{x: 110, y: lerp(-230, -420, curl)}} manc boca={vu >= 1 ? 'risa' : 'feliz'} mx={-0.6} my={-0.3} sudor={curl > 0 ? 0.7 : 0} />
          {vu > 0 && vu < 1 ? <Avion x={av.x} y={av.y} s={1.1} r={-10 + vu * 30} /> : null}
          {vu > 0 && vu < 1 ? <path d={`M500 880 Q${(500 + av.x) / 2} ${av.y - 120} ${av.x} ${av.y}`} stroke="#fff" strokeWidth={6} strokeDasharray="14 14" fill="none" opacity={0.6} /> : null}
          {vu >= 1 ? <Avion x={850} y={1110} s={0.8} r={20} /> : null}
          {vu >= 1 ? [0, 1, 2].map((i) => { const q = prog(t, tEn + i * 0.12, tEn + 0.7 + i * 0.12); return q > 0 && q < 1 ? <path key={i} d={CORA} transform={`translate(${760 + i * 70} ${1080 - q * 160}) scale(1.4)`} fill="#FF2E5C" opacity={1 - q} /> : null; }) : null}
        </Cam>
        <Vin />
      </g>
    );
  }
  const amor = prog(t, tAm - 0.05, tAm + 0.15);
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={lerp(1.1, 1.0, easeOut(prog(t, tY, tY + 0.3))) + golpe(t, tMy, 0.25) * 0.05} fx={540} fy={1000}>
        <ParedCocina t={t} mesa={1520} />
        <ellipse cx={600} cy={1150} rx={430} ry={460} fill="url(#mxHaloR)" opacity={0.55} />
        <Sombra x={600} y={1524} rx={200} />
        <Bote x={600} y={1520} s={1.5} t={t} boca="risa" corazon={amor > 0} mx={-0.3} my={-0.3} mI={{x: -150, y: -120}} mD={{x: 140, y: -230}} sq={golpe(t, tAm, 0.3)} />
        <CucharaP x={820} y={1080} s={0.95} r={24} mango={240} />
        {Array.from({length: 7}, (_, i) => { const q = (t * 0.9 + i / 7) % 1; return <path key={i} d={CORA} transform={`translate(${380 + rnd(i, 3) * 480 + Math.sin(q * 6 + i) * 20} ${1300 - q * 600}) scale(${1 + rnd(i, 4)})`} fill="#FF2E5C" opacity={amor * Math.sin(q * Math.PI)} />; })}
        <Sombra x={190} y={1622} rx={120} />
        <Muneco x={190} y={1620} s={0.95} t={t} mI={{x: -100, y: -250}} mD={{x: 110, y: -260 - Math.abs(Math.sin(t * 7)) * 160}} manc boca="risa" mx={0.8} my={-0.2} sudor={0.5} />
      </Cam>
      <Vin />
    </g>
  );
};

// e11 · «Hoy mide la salsa con una cuchara.»
const Medidora: React.FC<{x: number; y: number; s?: number; r?: number; c: string; lleno?: number}> = ({x, y, s = 1, r = 0, c, lleno = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <g filter="url(#mxMet)">
      <rect x={30} y={-10} width={150} height={20} rx={10} fill={c} />
      <circle r={44} fill={c} />
    </g>
    <circle r={32} fill="#000" opacity={0.18} />
    {lleno > 0 ? <g transform={`scale(${lleno})`}><path d="M-34 6 Q-32 -24 0 -26 Q32 -24 34 6 Q0 14 -34 6 Z" fill="url(#mxMayo)" /></g> : null}
  </g>
);
const EscRegla: React.FC<E> = ({t, c}) => {
  const tMi = c('mide'), tSa = c('salsa'), tCo = c('con'), tCu = c('cuchara');
  const alinea = [0, 1, 2, 3].map((i) => back(prog(t, tMi - 0.15 + i * 0.05, tMi + 0.1 + i * 0.05)));
  const mueve = easeOut(prog(t, tCu - 0.2, tCu));
  const dentro = easeOut(prog(t, tSa - 0.15, tSa + 0.05));
  const raspa = t > tSa + 0.1 && t < tCu - 0.2 ? Math.sin(t * 40) * 18 : 0;
  const hand: P = t < tCu - 0.2 ? {x: lerp(170, 30, dentro) + raspa, y: lerp(-220, -400, dentro)} : {x: lerp(30, -300, mueve), y: lerp(-400, -110, mueve)};
  const lleno = t > tSa ? (t > tCu + 0.05 ? 0 : 1) : 0;
  const cae = prog(t, tCu + 0.02, tCu + 0.22);
  const ok = prog(t, tCu + 0.15, tCu + 0.35);
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={lerp(1.3, 1.4, t / 1.85)} fx={590} fy={1240} rot={-1 + t}>
        <ParedCocina t={t} mesa={1180} />
        <Sombra x={250} y={1184} rx={70} />
        <Muneco x={250} y={1180} s={0.5} t={t} mI={{x: -90, y: -250}} mD={{x: 70, y: -520}} boca={ok > 0 ? 'risa' : 'feliz'} mx={0.8} my={0.4} />
        {['#E3262E', '#FFB020', '#3FD08A', '#3FA0FF'].map((col, i) => <Medidora key={i} x={lerp(-200, 250 + i * 90, alinea[i])} y={1290 - i * 4} s={0.55 + i * 0.12} r={-90} c={col} />)}
        <g transform="translate(520 1420)">
          <ellipse cx={10} cy={20} rx={300} ry={130} fill="#3A2010" opacity={0.25} />
          <ellipse rx={300} ry={130} fill="url(#mxPlato)" />
          <ellipse rx={230} ry={96} fill="none" stroke="#D5DBE1" strokeWidth={5} />
          <g filter="url(#vMiga)"><path d="M-200 10 Q-190 -80 -90 -84 Q-10 -80 0 10 Q-100 40 -200 10 Z" fill="url(#mxArroz)" /></g>
          {[0, 1, 2].map((i) => <path key={i} d={`M${20 + i * 50} ${-30 + i * 10} q30 -24 60 0 q4 30 -30 34 q-34 0 -30 -34 Z`} fill="#D98A48" stroke="#A85A24" strokeWidth={4} />)}
          {[0, 1, 2].map((i) => <g key={`b${i}`} transform={`translate(${120 + i * 40} ${40 - (i % 2) * 20})`}><rect x={-6} y={0} width={12} height={34} fill="#5E9A3A" /><circle cy={-6} r={24} fill="#3E8A2E" /><circle cx={-12} cy={-12} r={12} fill="#5FB840" /></g>)}
          {cae > 0 ? <g transform={`translate(${-60} ${lerp(-190, -40, easeIn(cae))}) scale(${0.8 + golpe(cae, 1, 0.5) * 0.3})`}><path d="M-40 6 Q-38 -30 0 -32 Q38 -30 40 6 Q0 18 -40 6 Z" fill="url(#mxMayo)" /></g> : null}
        </g>
        <Sombra x={840} y={1304} rx={120} />
        <Bote x={840} y={1300} s={0.95} t={t} boca={ok > 0 ? 'feliz' : 'o'} mx={hand.x < 0 ? -0.8 : 0} my={hand.y < -300 ? -0.8 : 0.3} tapa={dentro * 90 - mueve * 90} mI={{x: -120, y: -110}} mD={hand} />
        <Medidora x={840 + hand.x * 0.95} y={1300 + hand.y * 0.95} s={1.15} r={160} c="#3FD08A" lleno={lleno} />
        <Etiqueta x={500} y={1070} k={ok} texto="1 cucharada" col="#7CF0C0" />
        {ok > 0 ? <g transform={`translate(780 1040) scale(${back(ok)})`}><circle r={50} fill="#3FD08A" stroke="#2A1710" strokeWidth={6} /><path d="M-22 0 L-6 18 L24 -18" stroke="#2A1710" strokeWidth={10} fill="none" strokeLinecap="round" strokeLinejoin="round" /></g> : null}
      </Cam>
      <Vin />
    </g>
  );
};

// e12 · «Entrenas, comes cuidado, y nada cambia sin saber por qué.»
const Ensalada: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={8} cy={24} rx={190} ry={60} fill="#1A0A04" opacity={0.3} />
    <ellipse rx={190} ry={70} fill="url(#mxPlato)" />
    {Array.from({length: 9}, (_, i) => <ellipse key={i} cx={-110 + i * 26} cy={-16 + Math.sin(i * 2) * 14} rx={40} ry={20} fill={i % 2 ? '#5FB840' : '#3E8A2E'} transform={`rotate(${i * 37} ${-110 + i * 26} ${-16 + Math.sin(i * 2) * 14})`} />)}
    {[[-50, -20], [40, -8], [90, -30]].map(([a, b], i) => <circle key={i} cx={a} cy={b} r={17} fill="#E8433A" />)}
  </g>
);
const Libreta: React.FC<{x: number; y: number; s?: number; tacha?: number; cierra?: number}> = ({x, y, s = 1, tacha = 0, cierra = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-150} y={-90} width={300} height={180} rx={10} fill="#F4EEDD" />
    <rect x={-150} y={-90} width={300} height={180} rx={10} fill="none" stroke="#C9B89A" strokeWidth={4} />
    <line x1={0} y1={-90} x2={0} y2={90} stroke="#C9B89A" strokeWidth={4} />
    {[0, 1, 2, 3].map((i) => <g key={i}><path d={`M-130 ${-60 + i * 38} q15 -14 30 0 t30 0 t30 0`} stroke="#3A4A8A" strokeWidth={5} fill="none" /><path d={`M20 ${-60 + i * 38} q15 -14 30 0 t30 0 t30 0`} stroke="#3A4A8A" strokeWidth={5} fill="none" /></g>)}
    {[0, 1, 2, 3].map((i) => { const k = clamp(tacha * 4 - i); return k > 0 ? <line key={`x${i}`} x1={i % 2 ? 10 : -140} y1={-58 + Math.floor(i / 2) * 76} x2={(i % 2 ? 10 : -140) + 130 * k} y2={-58 + Math.floor(i / 2) * 76 - 20 * k} stroke="#E2332B" strokeWidth={8} strokeLinecap="round" /> : null; })}
    {cierra > 0 ? <rect x={0} y={-92} width={152 * cierra} height={184} rx={10} fill="#3A7BD5" transform={`translate(${-150 * cierra} 0)`} /> : null}
  </g>
);
const BolsaDep: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-90 -110 Q0 -200 90 -110" stroke="#1A1A2A" strokeWidth={14} fill="none" />
    <g filter="url(#mxTela)"><rect x={-150} y={-110} width={300} height={150} rx={60} fill="#2E5BFF" /></g>
    <rect x={-150} y={-60} width={300} height={16} fill="#FFD23F" />
    <circle cx={-150} cy={-36} r={40} fill="#1E3FB0" /><circle cx={150} cy={-36} r={40} fill="#1E3FB0" />
  </g>
);
const CalcMovil: React.FC<{x: number; y: number; s?: number; r?: number}> = ({x, y, s = 1, r = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <rect x={-60} y={-100} width={120} height={200} rx={18} fill="#12161C" />
    <rect x={-50} y={-88} width={100} height={40} rx={6} fill="#C8E8D8" />
    {Array.from({length: 12}, (_, i) => <rect key={i} x={-46 + (i % 3) * 32} y={-38 + Math.floor(i / 3) * 32} width={26} height={24} rx={6} fill={i % 3 === 2 ? '#FFB020' : '#4A525C'} />)}
  </g>
);
const EscProblema: React.FC<E> = ({t, c}) => {
  const tEn = c('Entrenas'), tCo = c('comes'), tY = c('y'), tNa = c('nada'), tCa = c('cambia'), tSi = c('sin');
  const B = t >= tY - 0.04;
  const lamp = t > tSi && t < tSi + 0.22 ? (Math.floor((t - tSi) * 30) % 2 ? 0.15 : 0.6) : 1;
  const mira = t < tCo - 0.05 ? {mx: 1, my: 0.2} : {mx: -0.6, my: 0.7};
  const pica = t > tCo ? Math.abs(Math.sin((t - tCo) * 10)) : 0;
  const PX = 480, PY = 1240, PS = 1.12;
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={B ? lerp(1.3, 1.2, easeOut(prog(t, tY, tY + 0.3))) : lerp(1.0, 1.05, t / tY)} fx={B ? 470 : 540} fy={B ? 1250 : 1040}>
        <CocinaCasa t={t} calido={0} lampara={lamp} />
        <Bote x={420} y={760} s={0.3} t={t} boca="feliz" mx={0.5} my={0.5} />
        <Persona x={PX} y={PY} s={PS} t={t} boca="triste" cejas={-1} ladeo={8} mx={B ? -0.4 : mira.mx} my={B ? 0.8 : mira.my} respira={golpe(t, tEn + 0.3, 0.8)} />
        <BolsaDep x={850} y={1250} s={0.9} />
        <Lata2 x={960} y={1300} s={0.45} t={t} boca="o" mx={-0.8} />
        {B ? null : <Ensalada x={370} y={1370} s={0.95} />}
        {B ? <Ensalada x={150} y={1380} s={0.9} /> : null}
        {B ? <Libreta x={420} y={1400} s={1.0} tacha={prog(t, tNa - 0.05, tCa + 0.2)} /> : <Libreta x={660} y={1440} s={0.8} tacha={1} />}
        <CalcMovil x={B ? 700 : 190} y={1450} s={0.9} r={-10} />
        <CucharaP x={790} y={1500} s={0.4} r={-80} llena={0.8} mango={200} />
        <BrazosP x={PX} y={PY} s={PS} t={t} izq={B ? 'lapiz' : 'tenedor'} der="barbilla" pica={pica} tacha={B && t > tNa ? 1 : 0} />
        {B && t > tCa ? <Interroga x={740} y={960} s={0.8 * back(prog(t, tCa, tCa + 0.25))} r={12 + Math.sin(t * 6) * 6} /> : null}
      </Cam>
      <Vin />
    </g>
  );
};

// e13 · «Con Caluru las calorías vienen contadas y dejas de adivinar.»
const EscCaluru: React.FC<E> = ({t, c}) => {
  const tCl = c('Caluru'), tCa = c('calorías'), tVi = c('vienen'), tCo = c('contadas'), tDe = c('dejas');
  const fase = t < tVi - 0.04 ? 0 : t < tDe - 0.08 ? 1 : 2;
  const calido = lerp(0.55, 1, prog(t, tDe, tDe + 0.6));
  const crece = back(prog(t, tCl - 0.1, tCl + 0.2));
  const z = fase === 1 ? lerp(1.42, 1.3, easeOut(prog(t, tVi, tVi + 0.3))) + golpe(t, tCo, 0.25) * 0.04 : fase === 2 ? lerp(0.95, 1.0, prog(t, tDe, 2.94)) : 1.0;
  const icT = <Taza x={0} y={50} s={0.32} t={t} boca="feliz" />;
  const icB = <Bote x={0} y={60} s={0.26} t={t} boca="feliz" />;
  const icL = <Lata2 x={0} y={60} s={0.38} t={t} boca="feliz" />;
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={fase === 0 ? 1.12 : z} fx={fase === 1 ? 680 : 520} fy={fase === 1 ? 990 : 1080}>
        <CocinaCasa t={t} calido={calido} />
        <Persona x={250} y={1300} s={0.95} t={t} boca={fase === 2 ? 'risa' : 'feliz'} cejas={1} mx={fase === 2 ? 0 : 0.9} my={fase === 2 ? -0.2 : 0} respira={golpe(t, tDe, 0.9)} />
        <Libreta x={230} y={1440} s={0.8} cierra={easeOut(prog(t, tDe, tDe + 0.3))} />
        {fase === 2 ? Array.from({length: 8}, (_, i) => { const q = prog(t, tDe + i * 0.04, tDe + 0.6 + i * 0.04); return q > 0 && q < 1 ? <circle key={i} cx={250 + Math.cos(i) * (140 + q * 120)} cy={950 + Math.sin(i * 1.3) * (120 + q * 80)} r={10 * (1 - q) + 4} fill="#FFE27A" /> : null; }) : null}
        <ellipse cx={680} cy={1010} rx={420} ry={560} fill="url(#mxHalo)" opacity={0.45 + 0.3 * golpe(t, tCl, 0.6)} />
        <Movil id="mxMv" x={680} y={1010} s={0.6 * (1 + crece * 0.06)} r={3} entra={1} titulo="Caluru" sub="Hoy" brillo={golpe(t, tCl, 0.8)} latido={golpe(t, tCl, 0.5)}>
          <PantallaMacros t={t} tItems={-1} tBarras={tCa} tSello={tCo}
            comidas={[{momento: 'Comida', nombre: 'Arroz blanco', icono: icT, kcal: '205 kcal'}, {momento: 'Salsa', nombre: 'Mayonesa 1 cda', icono: icB, kcal: '94 kcal'}, {momento: 'Bebida', nombre: 'Refresco lata', icono: icL, kcal: '140 kcal'}]}
            barras={[{etiqueta: 'Calorías', valor: 'contadas', k: 0.72}, {etiqueta: 'Proteína', valor: 'contada', k: 0.55}]} sello="Contado" />
        </Movil>
        <Sombra x={960} y={1304} rx={70} />
        <Bote x={960} y={1300} s={0.45} t={t} boca="feliz" mx={-0.9} my={-0.3} mD={{x: 150, y: -300}} cuchara />
      </Cam>
      <Vin />
    </g>
  );
};

// e14 · «Si tienes iPhone, comenta APP y te envío Caluru.»
const EscCTA: React.FC<E> = ({t, d, c}) => {
  const tCo = c('comenta'), tEn = c('envío');
  const vuelve = prog(t, d - 0.5, d - 0.3);
  const vuela = prog(t, tEn + 0.1, tEn + 0.7);
  return (
    <g>
      <LuzDefs /><MisDefs />
      <rect x={-100} y={-100} width={1280} height={2120} fill="url(#mxPared)" />
      {Array.from({length: 14}, (_, i) => <line key={i} x1={-40 + i * 90} y1={0} x2={-40 + i * 90} y2={1920} stroke="#3A6CFF" strokeWidth={4} opacity={0.18} />)}
      {Array.from({length: 22}, (_, i) => <line key={`h${i}`} x1={0} x2={1080} y1={i * 90} y2={i * 90} stroke="#3A6CFF" strokeWidth={4} opacity={0.18} />)}
      <NeonPesa x={180} y={520} t={t} /><NeonCubiertos x={900} y={520} t={t} />
      <ComentarioAPP t={t + 0.4} tCom={tCo + 0.4} tApp={0.1} tEnv={tEn + 0.4} avatar={<Bote x={0} y={52} s={0.3} t={t} boca="risa" />} y={760} marco marcoY={990} tema="claro" tarjetaPos={{x: 540, y: 1130}} tarjetaDesde="abajo" />
      <path d={`M120 ${600 + Math.sin(t * 8) * 10} q60 -70 150 -40`} stroke="#FFD21F" strokeWidth={16} fill="none" strokeLinecap="round" />
      <path d={`M262 ${548 + Math.sin(t * 8) * 10} l18 22 l-34 8 Z`} fill="#FFD21F" />
      <Sombra x={170} y={1602} rx={110} />
      <Muneco x={170} y={1600} s={0.8} t={t} mI={{x: -100, y: -250}} mD={{x: 70, y: -560 + Math.sin(t * 6) * 10}} boca="risa" mx={0.6} my={-0.4} />
      <Sombra x={880} y={1582} rx={100} />
      <Bote x={880} y={1580} s={0.68} t={t} boca="feliz" guino={t > tCo} mx={-0.6} my={-0.4} mD={{x: 150, y: -300}} mI={{x: -130, y: -120}} cuchara />
      {vuela > 0 && vuela < 1 ? <Avion x={lerp(860, 540, vuela)} y={lerp(760, 980, vuela)} s={lerp(0.6, 3.2, easeIn(vuela))} r={lerp(-20, 10, vuela)} /> : null}
      {vuelve > 0 ? <g opacity={vuelve}><Cam z={1.0} fx={540} fy={1060}><PlanoGym t={t} rep={0.5 + 0.5 * Math.sin(t * 7.5 - 1.2)} /></Cam></g> : null}
      <Vin />
    </g>
  );
};

export const tramos: Tramo[] = [
  {de: 0, a: 0, C: EscGancho},
  {de: 1, a: 1, C: EscTres},
  {de: 2, a: 2, C: EscCucharada},
  {de: 3, a: 3, C: EscTresCuch},
  {de: 4, a: 4, C: EscBalanza},
  {de: 5, a: 5, C: EscLata},
  {de: 6, a: 6, C: EscPaquete},
  {de: 7, a: 7, C: EscEstudio},
  {de: 8, a: 8, C: EscKilo},
  {de: 9, a: 9, C: EscCocina},
  {de: 10, a: 10, C: EscEnvia},
  {de: 11, a: 11, C: EscRegla},
  {de: 12, a: 12, C: EscProblema},
  {de: 13, a: 13, C: EscCaluru},
  {de: 14, a: 14, C: EscCTA},
];



