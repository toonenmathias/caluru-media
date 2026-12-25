import React from 'react';
import {Cam, Txt, Fuente, Chip, back, clamp, ease, easeIn, easeOut, golpe, lerp, prog, rnd, E, P, Tramo} from '../base';
import {LuzDefs, Vol, G, Sombra, Vaho, Vin, Cara, Rot, Boca} from '../luz';
import {Movil, PantallaLista, EnvioVuela, ComentarioAPP, MiniReel} from '../kit';

// ═══ «El pavo es inocente» · rueda de sospechosos en la mesa de Navidad ═══
const PIEL = '#F4C7A1', PIELS = '#D89A70', TN = '#1C100B';
const LUCES = ['#FFD84A', '#FF5A5A', '#6AD8FF', '#FF9AE0', '#9CFF8A'];

const MisDefs: React.FC = () => (
  <defs>
    <Vol id="pvPiel" b={14} s="#5A2206" so={0.55} lo={0.55} e={0.7} ex={22} tex={['0.04', 2.5]} />
    <Vol id="pvSuave" b={12} s="#3A1A2A" so={0.45} lo={0.45} e={0.35} ex={26} />
    <Vol id="pvVidrio" b={6} s="#2A0010" so={0.3} lo={0.8} e={0.9} ex={40} />
    <Vol id="pvMueble" b={10} s="#1A0A06" so={0.55} lo={0.35} e={0.3} ex={30} />
    <Vol id="pvCarne" b={9} s="#8A3A2A" so={0.4} lo={0.5} e={0.3} ex={20} tex={['0.012 0.08', 3]} />
    <G id="pvPavo" c={[[0, '#FFD08A'], [0.3, '#DE8A38'], [0.7, '#A8501A'], [1, '#5A220A']]} />
    <G id="pvPollo" c={[[0, '#FFF4CC'], [0.4, '#F8D488'], [0.8, '#E2A852'], [1, '#B07030']]} />
    <G id="pvTrip" c={[[0, '#F2E6FF'], [0.4, '#C4A2F2'], [0.85, '#8A5ED6'], [1, '#5A3398']]} />
    <G id="pvHalo" cx="50%" cy="50%" r="50%" c={[[0, '#FFE9A8', 0.75], [1, '#FFE9A8', 0]]} />
    <G id="pvLuzC" cx="50%" cy="50%" r="50%" c={[[0, '#FFC870', 0.55], [0.5, '#FFB050', 0.2], [1, '#FFB050', 0]]} />
    <G id="pvLuzF" cx="50%" cy="50%" r="50%" c={[[0, '#D8F2FF', 0.75], [0.5, '#A8DCFF', 0.28], [1, '#A8DCFF', 0]]} />
    <G id="pvCerebro" cx="50%" cy="40%" r="80%" c={[[0, '#FFC2D0'], [0.5, '#D2577C'], [1, '#4A0E26']]} />
    <G id="pvMorado" cx="50%" cy="50%" r="50%" c={[[0, '#D8C2FF', 0.9], [0.6, '#9A7AE0', 0.55], [1, '#6A4AB8', 0]]} />
    <G id="pvVerdeL" cx="50%" cy="50%" r="50%" c={[[0, '#B8FFD8', 0.8], [1, '#7CF0C0', 0]]} />
    <G id="pvRayosX" cx="50%" cy="50%" r="50%" c={[[0, '#2A5A9A'], [1, '#0A1A3A']]} />
    <linearGradient id="pvSalon" x1="0" y1="0" x2="0.4" y2="1"><stop offset="0" stopColor="#04161E" /><stop offset="0.45" stopColor="#0F4452" /><stop offset="1" stopColor="#082A33" /></linearGradient>
    <linearGradient id="pvMantel" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#D8344A" /><stop offset="1" stopColor="#6E0A18" /></linearGradient>
    <linearGradient id="pvSuelo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#7A4422" /><stop offset="1" stopColor="#2A1408" /></linearGradient>
    <linearGradient id="pvNoche" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#040A1E" /><stop offset="0.55" stopColor="#14306A" /><stop offset="1" stopColor="#3A5A9A" /></linearGradient>
    <linearGradient id="pvTarde" x1="0" y1="0" x2="0.3" y2="1"><stop offset="0" stopColor="#0A2A38" /><stop offset="0.6" stopColor="#1E5A66" /><stop offset="1" stopColor="#0E2E38" /></linearGradient>
    <linearGradient id="pvManana" x1="0" y1="0" x2="0.3" y2="1"><stop offset="0" stopColor="#B87A50" /><stop offset="0.35" stopColor="#FFDDA8" /><stop offset="1" stopColor="#E09A60" /></linearGradient>
    <linearGradient id="pvCocinaN" x1="0" y1="0" x2="0.3" y2="1"><stop offset="0" stopColor="#040814" /><stop offset="0.6" stopColor="#12224A" /><stop offset="1" stopColor="#0A1430" /></linearGradient>
    <linearGradient id="pvVerde" x1="0" y1="0" x2="0.3" y2="1"><stop offset="0" stopColor="#06261C" /><stop offset="0.6" stopColor="#1E6A4E" /><stop offset="1" stopColor="#0A2A20" /></linearGradient>
    <linearGradient id="pvMadera" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#5A2E12" /><stop offset="0.5" stopColor="#A8642E" /><stop offset="1" stopColor="#4A240E" /></linearGradient>
    <linearGradient id="pvVino" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#D02C4C" /><stop offset="1" stopColor="#4A0414" /></linearGradient>
    <linearGradient id="pvFibra" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#F8DCC2" /><stop offset="0.5" stopColor="#EDBE9A" /><stop offset="1" stopColor="#C88866" /></linearGradient>
    <linearGradient id="pvSofa" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#C2303E" /><stop offset="1" stopColor="#6A0E1C" /></linearGradient>
    <linearGradient id="pvPino" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#4AB070" /><stop offset="1" stopColor="#0E4A2A" /></linearGradient>
    <linearGradient id="pvBarra" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#6A3AB8" /><stop offset="0.4" stopColor="#C4A2F8" /><stop offset="1" stopColor="#5A2EA0" /></linearGradient>
    <linearGradient id="pvNevera" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#F2F6F8" /><stop offset="1" stopColor="#A8B8C4" /></linearGradient>
    <linearGradient id="pvCielo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0A1240" /><stop offset="0.6" stopColor="#3A3A8A" /><stop offset="1" stopColor="#C86A7A" /></linearGradient>
  </defs>
);

// ───────────────────────── piezas ─────────────────────────
// Párpados (mismo sistema de coordenadas que Cara): p 0 abierto → 1 cerrado
const Parp: React.FC<{x: number; y: number; s: number; p: number; sep?: number; c?: string; r?: number; solo?: number}> = ({x, y, s, p, sep = 76, c = PIEL, r = 0, solo = 0}) => {
  if (p <= 0.02) return null;
  const R = 42, y0 = lerp(-R, R * 0.9, clamp(p)), w = Math.sqrt(Math.max(0, R * R - y0 * y0));
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
      {[-1, 1].filter((d) => d !== solo).map((d) => (
        <g key={d} transform={`translate(${d * sep} 0)`}>
          <path d={`M${-w} ${y0} A${R} ${R} 0 ${y0 > 0 ? 1 : 0} 1 ${w} ${y0} Z`} fill={c} />
          <path d={`M${-w} ${y0} Q0 ${y0 + 8} ${w} ${y0}`} stroke={TN} strokeWidth={7} fill="none" strokeLinecap="round" />
        </g>
      ))}
    </g>
  );
};

const Estallido: React.FC<{x: number; y: number; k: number; c?: string; r?: number; n?: number; w?: number}> = ({x, y, k, c = '#FFE27A', r = 90, n = 10, w = 10}) => {
  if (k <= 0 || k >= 1) return null;
  const e = easeOut(k);
  return (
    <g transform={`translate(${x} ${y})`} opacity={1 - k}>
      {Array.from({length: n}, (_, i) => { const a = (i / n) * Math.PI * 2 + 0.3, r0 = r * (0.5 + e * 0.9); return <line key={i} x1={Math.cos(a) * r0} y1={Math.sin(a) * r0} x2={Math.cos(a) * (r0 + r * 0.5)} y2={Math.sin(a) * (r0 + r * 0.5)} stroke={c} strokeWidth={w} strokeLinecap="round" />; })}
    </g>
  );
};

const Confeti: React.FC<{t: number; t0: number; n?: number; x0?: number; x1?: number; y0?: number}> = ({t, t0, n = 40, x0 = 0, x1 = 1080, y0 = 450}) => {
  if (t < t0) return null;
  const q = t - t0;
  return (
    <g>
      {Array.from({length: n}, (_, i) => {
        const x = x0 + rnd(i, 61) * (x1 - x0) + Math.sin(q * 4 + i) * 30, y = y0 - 200 * rnd(i, 62) + q * (500 + rnd(i, 63) * 500) + 160 * q * q;
        return <rect key={i} x={x} y={y} width={18} height={30} rx={4} fill={LUCES[i % 5]} transform={`rotate(${q * 400 * (rnd(i, 64) - 0.5) + i * 30} ${x + 9} ${y + 15})`} />;
      })}
    </g>
  );
};

const Zeta: React.FC<{x: number; y: number; s: number; o?: number; c?: string}> = ({x, y, s, o = 1, c = '#E8DEFF'}) => (o <= 0 ? null :
  <g opacity={o}><Txt x={x + 5} y={y + 6} s={s} c="#1A0A30" o={0.5}>Z</Txt><Txt x={x} y={y} s={s} c={c}>Z</Txt></g>
);

// Asado: pavo (oscuro, con papillotes) o pollo (claro, con romero y limón). Base en y = 0.
const CUERPO = 'M-200 -110 C-206 -250 -100 -318 0 -318 C100 -318 206 -250 200 -110 C200 -36 120 0 0 0 C-120 0 -200 -36 -200 -110 Z';
const Asado: React.FC<{x: number; y: number; s?: number; r?: number; t: number; boca?: Boca; mx?: number; my?: number; alas?: number; pollo?: boolean; aureola?: number; sq?: number; parp?: number; medalla?: number; rubor?: number; lagrima?: number; aplaude?: boolean; guino?: boolean}> = ({x, y, s = 1, r = 0, t, boca = 'feliz', mx = 0, my = 0, alas = 0, pollo = false, aureola = 0, sq = 0, parp = 0, medalla = 0, rubor = 0, lagrima = 0, aplaude = false, guino = false}) => {
  const gr = pollo ? 'url(#pvPollo)' : 'url(#pvPavo)';
  const bal = Math.sin(t * 2.2 + (pollo ? 1.3 : 0)) * 2;
  const al = aplaude ? 0.55 + 0.45 * Math.abs(Math.sin(t * 14)) : alas;
  const ala = (l: number) => (
    <g key={l} transform={`scale(${l} 1) translate(-172 -92) rotate(${al * 95})`}>
      <path d="M8 0 C-30 -24 -100 -8 -116 46 C-84 64 -30 54 14 26 Z" fill={gr} />
      <path d="M-30 14 C-56 18 -80 28 -96 42" stroke="#7A3410" strokeWidth={5} fill="none" opacity={0.4} strokeLinecap="round" />
    </g>
  );
  return (
    <g transform={`translate(${x} ${y}) rotate(${r + bal}) scale(${s * (1 + sq * 0.1)} ${s * (1 - sq * 0.1)})`}>
      {aureola > 0 ? (
        <g opacity={clamp(aureola)} transform={`translate(0 ${-375 - 8 * Math.sin(t * 3)}) scale(${0.6 + 0.4 * clamp(aureola)})`}>
          <ellipse rx={190} ry={80} fill="url(#pvHalo)" />
          <ellipse rx={112} ry={28} fill="none" stroke="#E8A82A" strokeWidth={18} />
          <ellipse rx={112} ry={28} fill="none" stroke="#FFF2B0" strokeWidth={7} />
        </g>
      ) : null}
      <g filter="url(#pvPiel)">
        {[-1, 1].map((l) => (
          <g key={l} transform={`scale(${l} 1) translate(150 -160) rotate(26)`}>
            <ellipse cx={0} cy={-60} rx={60} ry={96} fill={gr} />
            <rect x={-14} y={-196} width={28} height={62} rx={12} fill="#F6E8CC" />
            {pollo ? <circle cx={0} cy={-200} r={20} fill="#F6E8CC" /> : null}
          </g>
        ))}
        <path d={CUERPO} fill={gr} />
        {[-1, 1].map(ala)}
      </g>
      {!pollo ? [-1, 1].map((l) => (
        <g key={`p${l}`} transform={`scale(${l} 1) translate(150 -160) rotate(26)`}>
          <path d="M-24 -186 L-18 -222 L-9 -196 L0 -228 L9 -196 L18 -222 L24 -186 Z" fill="#FFFFFF" stroke="#D8C8A8" strokeWidth={3} strokeLinejoin="round" />
        </g>
      )) : null}
      {[[-120, -50, 30], [110, -40, 26], [150, -200, 18]].map(([a, b, rr], i) => <ellipse key={i} cx={a} cy={b} rx={rr} ry={rr * 0.6} fill={pollo ? '#C8823A' : '#5A1E06'} opacity={0.3} />)}
      {!pollo ? [-1, 1].map((l) => <path key={`r${l}`} d={`M${l * 30} -300 C${l * 110} -280 ${l * 170} -200 ${l * 180} -110`} stroke="#5A1E06" strokeWidth={6} fill="none" opacity={0.3} strokeLinecap="round" />) : null}
      <path d="M-140 -240 C-100 -290 -30 -306 40 -300" stroke="#FFF6E0" strokeWidth={18} fill="none" opacity={0.55} strokeLinecap="round" />
      <path d="M-170 -150 C-172 -190 -160 -220 -140 -240" stroke="#FFF6E0" strokeWidth={10} fill="none" opacity={0.35} strokeLinecap="round" />
      <path d="M150 -190 C160 -150 158 -110 146 -80" stroke="#FFF6E0" strokeWidth={8} fill="none" opacity={0.3} strokeLinecap="round" />
      {pollo ? (
        <g>
          <path d="M-60 -282 C-30 -310 20 -318 60 -300" stroke="#3E7A3A" strokeWidth={8} fill="none" strokeLinecap="round" />
          {Array.from({length: 7}, (_, i) => <ellipse key={i} cx={-50 + i * 17} cy={-298 - Math.sin(i * 0.5) * 8} rx={12} ry={4} fill="#5AA050" transform={`rotate(${i % 2 ? 35 : -35} ${-50 + i * 17} ${-298 - Math.sin(i * 0.5) * 8})`} />)}
          <g transform="translate(110 -250)"><circle r={30} fill="#F8E05A" stroke="#E8B820" strokeWidth={5} /><path d="M0 -24 L0 24 M-21 -12 L21 12 M-21 12 L21 -12" stroke="#FFF6B0" strokeWidth={4} /></g>
        </g>
      ) : null}
      {rubor > 0 ? <g opacity={rubor}><ellipse cx={-108} cy={-98} rx={44} ry={26} fill="#FF4A4A" opacity={0.6} /><ellipse cx={108} cy={-98} rx={44} ry={26} fill="#FF4A4A" opacity={0.6} /></g> : null}
      <Cara t={t + (pollo ? 0.7 : 0)} x={0} y={-150} s={0.78} mx={mx} my={my} boca={boca} />
      <Parp x={0} y={-150} s={0.78} p={guino ? 1 : parp} solo={guino ? -1 : 0} c={pollo ? '#F2C878' : '#D88A3E'} />
      {lagrima > 0 ? <path d="M-62 -110 C-72 -90 -70 -78 -60 -76 C-50 -78 -50 -90 -62 -110 Z" transform={`translate(0 ${lagrima * 40})`} fill="#9FE0FF" stroke="#2A6A9A" strokeWidth={3} opacity={1 - lagrima * 0.6} /> : null}
      {medalla > 0 ? (
        <g transform={`translate(0 ${lerp(-500, -40, easeOut(medalla))}) rotate(${Math.sin(t * 5) * 6})`}>
          <path d="M-40 -90 L-14 0 L14 0 L40 -90" stroke="#D8283A" strokeWidth={22} fill="none" />
          <circle cy={30} r={44} fill="#F2B33A" stroke="#9A6A10" strokeWidth={6} />
          <path d="M0 4 L9 22 L29 24 L14 37 L19 57 L0 46 L-19 57 L-14 37 L-29 24 L-9 22 Z" fill="#FFF2B0" />
        </g>
      ) : null}
    </g>
  );
};

type Brazo = [number, number];
const codo = (side: number, sh: P, a: Brazo, l1 = 100, l2 = 92) => {
  const r1 = (a[0] * Math.PI) / 180, r2 = (a[1] * Math.PI) / 180;
  const e = {x: sh.x + Math.sin(r1) * side * l1, y: sh.y + Math.cos(r1) * l1};
  return {e, h: {x: e.x + Math.sin(r2) * side * l2, y: e.y + Math.cos(r2) * l2}};
};
// Persona de dibujo: origen en la cadera. Brazos [ángulo hombro, ángulo antebrazo] (0 = abajo, 90 = hacia fuera, 180 = arriba)
const Persona: React.FC<{x: number; y: number; s?: number; t: number; ropa?: string; pant?: string; pelo?: string; piel?: string; boca?: Boca; mx?: number; my?: number; parp?: number; gorro?: boolean; cab?: number; bD?: Brazo; bI?: Brazo; dedo?: boolean; sentado?: boolean; paso?: number; panza?: number; servilleta?: boolean; mano?: React.ReactNode; rayas?: boolean; mujer?: boolean; bufanda?: string; jersey?: boolean; tinte?: string; tinteO?: number}> = ({x, y, s = 1, t, ropa = '#2F7A5A', pant = '#2A3550', pelo = '#4A2A18', piel = PIEL, boca = 'feliz', mx = 0, my = 0, parp = 0, gorro = false, cab = 0, bD = [12, 8], bI = [12, 8], dedo = false, sentado = true, paso = 0, panza = 0, servilleta = false, mano, rayas = false, mujer = false, bufanda, jersey = false, tinte, tinteO = 0}) => {
  const shD = {x: 90, y: -232}, shI = {x: -90, y: -232};
  const aD = codo(1, shD, bD), aI = codo(-1, shI, bI);
  const pierna = (l: number) => {
    if (sentado) return (
      <g key={l}>
        <rect x={l < 0 ? -108 : 14} y={-34} width={94} height={84} rx={36} fill={pant} />
        <rect x={l < 0 ? -98 : 26} y={30} width={72} height={120} rx={28} fill={pant} />
        <ellipse cx={l * 62} cy={160} rx={54} ry={24} fill="#2A1A14" />
      </g>
    );
    const a = Math.sin(paso + (l < 0 ? 0 : Math.PI)) * 24;
    return <g key={l} transform={`translate(${l * 46} -14) rotate(${a})`}><rect x={-32} y={0} width={64} height={196} rx={30} fill={pant} /><ellipse cx={14} cy={200} rx={46} ry={20} fill="#2A1A14" /></g>;
  };
  const brazo = (sh: P, a: {e: P; h: P}) => `M${sh.x} ${sh.y} L${a.e.x.toFixed(1)} ${a.e.y.toFixed(1)} L${a.h.x.toFixed(1)} ${a.h.y.toFixed(1)}`;
  const pz = panza;
  const torso = `M-92 -252 C${-124 - 40 * pz} -190 ${-134 - 62 * pz} -50 -112 0 L112 0 C${134 + 62 * pz} -50 ${124 + 40 * pz} -190 92 -252 Q0 -276 -92 -252 Z`;
  const hd = Math.atan2(aD.h.y - aD.e.y, aD.h.x - aD.e.x);
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <g filter="url(#pvSuave)">
        {[-1, 1].map(pierna)}
        <path d={torso} fill={ropa} />
        <rect x={-26} y={-296} width={52} height={56} rx={16} fill={PIELS} />
        <path d={brazo(shI, aI)} stroke={ropa} strokeWidth={50} fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <path d={brazo(shD, aD)} stroke={ropa} strokeWidth={50} fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx={aI.h.x} cy={aI.h.y} r={27} fill={piel} />
        <circle cx={aD.h.x} cy={aD.h.y} r={27} fill={piel} />
        {dedo ? <line x1={aD.h.x} y1={aD.h.y} x2={aD.h.x + Math.cos(hd) * 46} y2={aD.h.y + Math.sin(hd) * 46} stroke={piel} strokeWidth={16} strokeLinecap="round" /> : null}
        <g transform={`rotate(${cab} 0 -280)`}>
          <circle cx={-90} cy={-366} r={20} fill={piel} /><circle cx={90} cy={-366} r={20} fill={piel} />
          <ellipse cx={0} cy={-372} rx={92} ry={98} fill={piel} />
          {mujer ? <g><path d="M-96 -360 C-110 -470 110 -480 96 -360 C90 -420 40 -446 0 -440 C-40 -446 -90 -420 -96 -360 Z" fill={pelo} /><circle cx={0} cy={-482} r={44} fill={pelo} /></g>
            : <path d="M-94 -386 C-98 -476 98 -484 94 -386 C74 -432 -60 -444 -94 -386 Z" fill={pelo} />}
        </g>
      </g>
      {jersey ? <g>
        <path d={`M${-118 - 40 * pz} -140 L${118 + 40 * pz} -140`} stroke="#F4EEDD" strokeWidth={22} />
        {Array.from({length: 7}, (_, i) => <path key={i} d={`M${-96 + i * 32} -128 l16 -24 l16 24`} stroke={ropa} strokeWidth={6} fill="none" />)}
      </g> : null}
      {rayas ? Array.from({length: 5}, (_, i) => <path key={i} d={`M${-100 - 10 * i * 0} ${-210 + i * 44} L${100} ${-210 + i * 44}`} stroke="#FFFFFF" strokeWidth={10} opacity={0.35} />) : null}
      {servilleta ? <path d="M-60 -248 L60 -248 L0 -150 Z" fill="#FFFFFF" stroke="#D8D0C0" strokeWidth={4} /> : null}
      {bufanda ? <g><rect x={-80} y={-276} width={160} height={40} rx={20} fill={bufanda} /><rect x={30} y={-250} width={36} height={100} rx={14} fill={bufanda} /></g> : null}
      {mano ? <g transform={`translate(${aD.h.x} ${aD.h.y})`}>{mano}</g> : null}
      <g transform={`rotate(${cab} 0 -280)`}>
        <ellipse cx={-56} cy={-330} rx={22} ry={13} fill="#FF8F80" opacity={0.4} /><ellipse cx={56} cy={-330} rx={22} ry={13} fill="#FF8F80" opacity={0.4} />
        <Cara t={t} x={0} y={-376} s={0.5} mx={mx} my={my} boca={boca} sep={74} />
        <Parp x={0} y={-376} s={0.5} p={parp} sep={74} c={piel} />
        {gorro ? (
          <g>
            <path d="M-96 -430 C-80 -540 60 -580 150 -500 C176 -476 182 -440 168 -416 C140 -470 80 -480 96 -430 Z" fill="#D8283A" />
            <rect x={-108} y={-446} width={216} height={40} rx={20} fill="#FFFFFF" />
            <circle cx={170} cy={-410} r={26} fill="#FFFFFF" />
          </g>
        ) : null}
      </g>
      {tinte ? <g opacity={tinteO}><ellipse cx={0} cy={-200} rx={220} ry={330} fill={tinte} /></g> : null}
    </g>
  );
};

// Copa de vino con carita
const Copa: React.FC<{x: number; y: number; s?: number; r?: number; t: number; boca?: Boca; mx?: number; my?: number; mece?: number; parp?: number; cara?: boolean; brillo?: number; nivel?: number}> = ({x, y, s = 1, r = 0, t, boca = 'feliz', mx = 0, my = 0, mece = 0, parp = 0, cara = true, brillo = 0, nivel = 1}) => {
  const m = mece * 26, yl = lerp(-120, -212, nivel);
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
      {brillo > 0 ? <ellipse cx={0} cy={-170} rx={220} ry={220} fill="url(#pvHalo)" opacity={brillo} /> : null}
      <ellipse cx={0} cy={44} rx={86} ry={18} fill="#000" opacity={0.25} />
      <g filter="url(#pvVidrio)">
        <path d={`M-104 ${yl + m} L104 ${yl - m} C100 -140 60 -92 0 -90 C-60 -92 -100 -140 -104 ${yl + m} Z`} fill="url(#pvVino)" />
      </g>
      <path d={`M-100 ${yl + m + 4} L100 ${yl - m + 4}`} stroke="#FF7A90" strokeWidth={5} opacity={0.6} />
      <path d="M-112 -310 C-118 -170 -72 -88 0 -84 C72 -88 118 -170 112 -310" fill="#FFFFFF" fillOpacity={0.1} stroke="#F4F8FF" strokeWidth={6} strokeOpacity={0.75} />
      <rect x={-8} y={-86} width={16} height={128} fill="#F4F8FF" opacity={0.75} />
      <ellipse cx={0} cy={42} rx={80} ry={14} fill="#F4F8FF" opacity={0.7} />
      <path d="M-82 -280 C-88 -210 -70 -150 -40 -120" stroke="#FFFFFF" strokeWidth={10} fill="none" opacity={0.55} strokeLinecap="round" />
      {cara ? <g><Cara t={t + 0.4} x={0} y={-215} s={0.5} mx={mx} my={my} boca={boca} sep={72} /><Parp x={0} y={-215} s={0.5} p={parp} sep={72} c="#E6EEF8" /></g> : null}
    </g>
  );
};

// Reloj de péndulo con la carita en la caja. hora en horas (3 = las tres)
const Reloj: React.FC<{x: number; y: number; s?: number; r?: number; t: number; hora: number; boca?: Boca; mx?: number; my?: number; parp?: number; o?: number}> = ({x, y, s = 1, r = 0, t, hora, boca = 'feliz', mx = 0, my = 0, parp = 0, o = 1}) => {
  const ah = (hora % 12) * 30, am = (hora % 1) * 360;
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} opacity={o}>
      <g filter="url(#pvMueble)">
        <path d="M-118 -20 L118 -20 L118 400 Q118 430 88 430 L-88 430 Q-118 430 -118 400 Z" fill="url(#pvMadera)" />
        <circle cx={0} cy={-120} r={156} fill="url(#pvMadera)" />
      </g>
      <circle cx={0} cy={-120} r={128} fill="#FFF6E2" stroke="#C89A50" strokeWidth={8} />
      {Array.from({length: 12}, (_, i) => { const a = (i / 12) * Math.PI * 2; return <line key={i} x1={Math.sin(a) * 104} y1={-120 - Math.cos(a) * 104} x2={Math.sin(a) * (i % 3 ? 114 : 92)} y2={-120 - Math.cos(a) * (i % 3 ? 114 : 92)} stroke={TN} strokeWidth={i % 3 ? 5 : 9} strokeLinecap="round" />; })}
      <g transform={`rotate(${ah} 0 -120)`}><line x1={0} y1={-120} x2={0} y2={-182} stroke={TN} strokeWidth={14} strokeLinecap="round" /></g>
      <g transform={`rotate(${am} 0 -120)`}><line x1={0} y1={-120} x2={0} y2={-216} stroke={TN} strokeWidth={8} strokeLinecap="round" /></g>
      <circle cx={0} cy={-120} r={12} fill="#C89A50" />
      <rect x={-74} y={236} width={148} height={170} rx={20} fill="#2A1408" />
      <g transform={`rotate(${Math.sin(t * 3.2) * 14} 0 236)`}><line x1={0} y1={236} x2={0} y2={360} stroke="#E8C060" strokeWidth={6} /><circle cx={0} cy={366} r={26} fill="#F2B33A" stroke="#9A6A10" strokeWidth={4} /></g>
      <rect x={-74} y={236} width={148} height={170} rx={20} fill="#BFE8FF" opacity={0.12} />
      <Cara t={t + 1.1} x={0} y={92} s={0.55} mx={mx} my={my} boca={boca} sep={72} />
      <Parp x={0} y={92} s={0.55} p={parp} sep={72} c="#9A5A2A" />
    </g>
  );
};

// Triptófano: bolita lila con gorro de elfo. Aminoácido: bolita de color sin gorro
const Trip: React.FC<{x: number; y: number; s?: number; r?: number; t: number; boca?: Boca; mx?: number; my?: number; pun?: number; brazos?: number; col?: string; gorro?: boolean; filtro?: boolean}> = ({x, y, s = 1, r = 0, t, boca = 'feliz', mx = 0, my = 0, pun = 0, brazos = 0, col, gorro = true, filtro = true}) => (
  <g transform={`translate(${x} ${y - pun * 22}) rotate(${r}) scale(${s})`}>
    <ellipse cx={-26} cy={64 + pun * 22} rx={20} ry={12} fill="#3A2060" /><ellipse cx={26} cy={64 + pun * 22} rx={20} ry={12} fill="#3A2060" />
    {[-1, 1].map((l) => <path key={l} d={`M${l * 54} 10 L${l * 86} ${-4 - brazos * 46}`} stroke={col ? col : '#8A5ED6'} strokeWidth={13} strokeLinecap="round" />)}
    <circle cx={0} cy={0} r={64} fill={col ? col : 'url(#pvTrip)'} filter={filtro ? 'url(#pvSuave)' : undefined} />
    <ellipse cx={-24} cy={-30} rx={20} ry={11} fill="#FFFFFF" opacity={0.45} transform="rotate(-30 -24 -30)" />
    {gorro ? (
      <g>
        <path d="M-56 -32 C-48 -96 14 -122 78 -146 C54 -100 52 -62 58 -32 Z" fill="#2E9E5A" />
        <rect x={-66} y={-46} width={132} height={24} rx={12} fill="#F4EEDD" />
        <circle cx={80} cy={-148} r={15} fill="#F2B33A" stroke="#9A6A10" strokeWidth={3} />
      </g>
    ) : null}
    <Cara t={t} x={0} y={2} s={0.4} mx={mx} my={my} boca={boca} sep={68} />
  </g>
);

const Lupa: React.FC<{x: number; y: number; s?: number; r?: number}> = ({x, y, s = 1, r = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <g filter="url(#pvMueble)">
      <rect x={-26} y={150} width={52} height={230} rx={22} fill="#7A3A1A" transform="rotate(-30)" />
      <circle r={168} fill="none" stroke="#C8A050" strokeWidth={34} />
    </g>
    <path d="M-110 -80 C-80 -126 -30 -146 20 -144" stroke="#FFFFFF" strokeWidth={14} fill="none" opacity={0.55} strokeLinecap="round" />
  </g>
);

const Plato: React.FC<{x: number; y: number; s?: number; rx?: number; ry?: number}> = ({x, y, s = 1, rx = 200, ry = 54}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={10} rx={rx + 10} ry={ry + 6} fill="#000" opacity={0.28} />
    <ellipse rx={rx} ry={ry} fill="#F6F2EA" />
    <ellipse rx={rx * 0.72} ry={ry * 0.7} fill="#E6DFD2" />
    <ellipse rx={rx} ry={ry} fill="none" stroke="#C8A050" strokeWidth={5} opacity={0.6} />
  </g>
);

const Pure: React.FC<{x: number; y: number; s?: number; t: number; cara?: boolean; boca?: Boca; mx?: number}> = ({x, y, s = 1, t, cara = false, boca = 'feliz', mx = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-120 -40 C-120 50 -70 80 0 80 C70 80 120 50 120 -40 Z" fill="#2E6AA8" />
    <path d="M-120 -40 C-120 50 -70 80 0 80" stroke="#8AC0F0" strokeWidth={8} fill="none" opacity={0.6} />
    <path d="M-112 -40 C-100 -110 -40 -130 0 -150 C40 -128 100 -110 112 -40 Z" fill="#FFF0C8" filter="url(#vMiga)" />
    <path d="M-40 -100 C-10 -120 20 -110 30 -90" stroke="#E8D098" strokeWidth={8} fill="none" strokeLinecap="round" />
    <rect x={-22} y={-170} width={44} height={30} rx={6} fill="#FFE070" transform="rotate(12)" />
    {cara ? <Cara t={t + 0.3} x={0} y={20} s={0.36} boca={boca} mx={mx} sep={70} /> : null}
  </g>
);

const Pan: React.FC<{x: number; y: number; s?: number; r?: number}> = ({x, y, s = 1, r = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <path d="M-90 20 C-100 -50 -40 -80 0 -80 C40 -80 100 -50 90 20 Z" fill="#D8903E" filter="url(#vMasa)" />
    {[-40, 0, 40].map((a) => <path key={a} d={`M${a - 14} -50 L${a + 14} -20`} stroke="#F6D49A" strokeWidth={8} strokeLinecap="round" />)}
  </g>
);

const Turron: React.FC<{x: number; y: number; s?: number; r?: number; brillo?: number}> = ({x, y, s = 1, r = 0, brillo = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    {brillo > 0 ? <ellipse rx={200} ry={120} fill="url(#pvHalo)" opacity={brillo} /> : null}
    <path d="M-120 -40 L100 -40 L130 -10 L130 40 L-90 40 L-120 10 Z" fill="#F0DCB0" />
    <path d="M100 -40 L130 -10 L130 40 L100 10 Z" fill="#C8A878" />
    <rect x={-120} y={-40} width={220} height={50} fill="#F8E8C4" />
    {Array.from({length: 9}, (_, i) => <ellipse key={i} cx={-100 + (i % 5) * 46 + (i > 4 ? 22 : 0)} cy={i > 4 ? -6 : -24} rx={14} ry={8} fill="#B87A3A" />)}
  </g>
);

const Vela: React.FC<{x: number; y: number; s?: number; t: number; h?: number}> = ({x, y, s = 1, t, h = 200}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={-h - 40} rx={90} ry={110} fill="url(#pvLuzC)" />
    <rect x={-26} y={-h} width={52} height={h} rx={8} fill="#F6EEDC" />
    <path d={`M-26 ${-h + 10} C-26 ${-h + 40} -14 ${-h + 30} -14 ${-h + 60} C-14 ${-h + 70} -6 ${-h + 70} -6 ${-h + 20} Z`} fill="#FFFFFF" />
    <path d={`M0 ${-h - 10} C${-16 + Math.sin(t * 9) * 3} ${-h - 30} ${-6 + Math.sin(t * 11) * 4} ${-h - 58} 0 ${-h - 70} C${8 + Math.sin(t * 7) * 3} ${-h - 52} 16 ${-h - 30} 0 ${-h - 10} Z`} fill="#FFC040" />
    <ellipse cx={0} cy={-h - 24} rx={5} ry={10} fill="#FFF6D0" />
    <rect x={-46} y={-8} width={92} height={18} rx={9} fill="#C89A50" />
  </g>
);

const Fiambrera: React.FC<{x: number; y: number; s?: number; r?: number; mal?: number; contenido?: 'pavo' | 'pure' | 'verde' | 'tomate'}> = ({x, y, s = 1, r = 0, mal = 0, contenido = 'pavo'}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <rect x={-90} y={-60} width={180} height={100} rx={18} fill="#E8F4F8" opacity={0.85} />
    {contenido === 'pavo' ? [0, 1, 2].map((i) => <path key={i} d={`M${-70 + i * 46} -30 C${-60 + i * 46} -50 ${-24 + i * 46} -50 ${-14 + i * 46} -30 L${-20 + i * 46} 20 L${-64 + i * 46} 20 Z`} fill={i % 2 ? '#E8B890' : '#D89A6A'} />) : null}
    {contenido === 'pure' ? <path d="M-74 20 C-74 -40 74 -40 74 20 Z" fill="#FFE8B0" /> : null}
    {contenido === 'verde' ? [0, 1, 2, 3].map((i) => <circle key={i} cx={-54 + i * 36} cy={-4} r={22} fill={i % 2 ? '#5AA850' : '#3E8A3A'} />) : null}
    {contenido === 'tomate' ? [0, 1, 2].map((i) => <circle key={i} cx={-46 + i * 46} cy={-4} r={26} fill="#E2492B" />) : null}
    {mal > 0 ? <rect x={-90} y={-60} width={180} height={100} rx={18} fill="#6A7A3A" opacity={0.6 * mal} /> : null}
    <rect x={-96} y={-74} width={192} height={24} rx={10} fill="#4AB0D8" />
    <rect x={-90} y={-60} width={180} height={100} rx={18} fill="none" stroke="#FFFFFF" strokeWidth={4} opacity={0.6} />
  </g>
);

const Arbol: React.FC<{x: number; y: number; s?: number; t: number; luz?: number}> = ({x, y, s = 1, t, luz = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={-300} rx={420} ry={460} fill="url(#pvLuzC)" opacity={0.35 * luz} />
    <rect x={-34} y={-90} width={68} height={100} fill="#5A3018" />
    <g filter="url(#vHoja)">
      {[0, 1, 2, 3].map((i) => { const w = 300 - i * 62, yb = -70 - i * 165; return <path key={i} d={`M${-w} ${yb} Q0 ${yb + 50} ${w} ${yb} L0 ${yb - 270} Z`} fill="url(#pvPino)" />; })}
    </g>
    {[0, 1, 2].map((i) => <path key={i} d={`M${-250 + i * 60} ${-110 - i * 165} Q0 ${-40 - i * 165} ${230 - i * 60} ${-150 - i * 165}`} stroke="#F2C24A" strokeWidth={8} fill="none" />)}
    {Array.from({length: 22}, (_, i) => { const yy = -110 - rnd(i, 21) * 620, ww = (yy + 840) * 0.33; return <circle key={i} cx={(rnd(i, 22) - 0.5) * 2 * ww * 0.9} cy={yy} r={13} fill={LUCES[i % 5]} opacity={(0.6 + 0.4 * Math.sin(t * 2.6 + i * 1.7)) * luz} />; })}
    {[0, 1, 2, 3, 4, 5].map((i) => <circle key={`b${i}`} cx={(rnd(i, 25) - 0.5) * 300} cy={-160 - rnd(i, 26) * 420} r={24} fill={['#D8283A', '#F2B33A', '#E8E8F8'][i % 3]} />)}
    <path d="M0 -880 L16 -846 L54 -842 L26 -818 L34 -780 L0 -800 L-34 -780 L-26 -818 L-54 -842 L-16 -846 Z" fill="#FFE27A" stroke="#C8901A" strokeWidth={4} />
  </g>
);

const Guirnalda: React.FC<{y: number; t: number; x0?: number; x1?: number; caida?: number; n?: number}> = ({y, t, x0 = -60, x1 = 1140, caida = 70, n = 14}) => {
  const pt = (u: number) => ({x: lerp(x0, x1, u), y: y + Math.sin(u * Math.PI) * caida});
  return (
    <g>
      <path d={Array.from({length: 21}, (_, i) => { const p = pt(i / 20); return `${i ? 'L' : 'M'}${p.x.toFixed(0)} ${p.y.toFixed(0)}`; }).join(' ')} stroke="#1E3A1E" strokeWidth={6} fill="none" />
      {Array.from({length: n}, (_, i) => { const p = pt((i + 0.5) / n), c = LUCES[i % 5], o = 0.75 + 0.25 * Math.sin(t * 3 + i * 2.1); return <g key={i}><circle cx={p.x} cy={p.y + 22} r={34} fill={c} opacity={0.18 * o} /><ellipse cx={p.x} cy={p.y + 20} rx={10} ry={15} fill={c} opacity={o} /></g>; })}
    </g>
  );
};

const Sofa: React.FC<{x: number; y: number; w: number}> = ({x, y, w}) => (
  <g transform={`translate(${x} ${y})`}>
    <g filter="url(#pvMueble)">
      <rect x={-w / 2} y={-360} width={w} height={330} rx={70} fill="url(#pvSofa)" />
      <rect x={-w / 2 - 20} y={-110} width={w + 40} height={200} rx={50} fill="url(#pvSofa)" />
      <rect x={-w / 2 - 80} y={-250} width={120} height={340} rx={56} fill="url(#pvSofa)" />
      <rect x={w / 2 - 40} y={-250} width={120} height={340} rx={56} fill="url(#pvSofa)" />
    </g>
    {Array.from({length: Math.floor(w / 130)}, (_, i) => <circle key={i} cx={-w / 2 + 80 + i * 130} cy={-250} r={9} fill="#5A0A14" />)}
    <path d={`M${-w / 2 + 40} -330 L${w / 2 - 40} -330`} stroke="#FF8A90" strokeWidth={8} opacity={0.25} strokeLinecap="round" />
  </g>
);

const Copos: React.FC<{t: number; n?: number; x0?: number; x1?: number; y0?: number; y1?: number; c?: string; o?: number}> = ({t, n = 26, x0 = 0, x1 = 1080, y0 = 450, y1 = 1700, c = '#FFFFFF', o = 0.7}) => (
  <g>{Array.from({length: n}, (_, i) => { const h = y1 - y0, yy = y0 + ((rnd(i, 71) * h + t * (60 + rnd(i, 72) * 80)) % h); return <circle key={i} cx={x0 + rnd(i, 73) * (x1 - x0) + Math.sin(t + i) * 16} cy={yy} r={3 + rnd(i, 74) * 6} fill={c} opacity={o * (0.4 + 0.6 * rnd(i, 75))} />; })}</g>
);

const Mantel: React.FC<{y: number; t?: number}> = ({y}) => (
  <g>
    <rect x={-300} y={y} width={1680} height={1200} fill="url(#pvMantel)" />
    {Array.from({length: 14}, (_, i) => <rect key={i} x={-300 + i * 130} y={y} width={36} height={1200} fill="#FFFFFF" opacity={0.07} />)}
    {Array.from({length: 8}, (_, i) => <rect key={`h${i}`} x={-300} y={y + 30 + i * 120} width={1680} height={30} fill="#FFFFFF" opacity={0.06} />)}
    <rect x={-300} y={y - 4} width={1680} height={20} fill="#FF8A90" opacity={0.3} />
  </g>
);

// ───────────────────────── fondos ─────────────────────────
const FondoSalon: React.FC<{t: number; calido?: number}> = ({t, calido = 0}) => (
  <g>
    <rect x={-300} y={-300} width={1680} height={2600} fill="url(#pvSalon)" />
    {Array.from({length: 40}, (_, i) => <path key={i} d={`M${(i % 8) * 150 + (Math.floor(i / 8) % 2) * 75} ${560 + Math.floor(i / 8) * 190} l22 34 l-22 34 l-22 -34 Z`} fill="#7CF0C0" opacity={0.05} />)}
    <g>
      <rect x={70} y={560} width={330} height={470} rx={20} fill="url(#pvNoche)" />
      <Copos t={t} n={14} x0={80} x1={390} y0={570} y1={1020} />
      <path d="M235 560 L235 1030 M70 795 L400 795" stroke="#4A2A18" strokeWidth={14} />
      <rect x={70} y={560} width={330} height={470} rx={20} fill="none" stroke="#4A2A18" strokeWidth={22} />
      <rect x={40} y={1020} width={390} height={26} rx={8} fill="#5A3018" />
    </g>
    <path d="M-200 300 L360 300 L1100 1700 L300 1700 Z" fill="#FFD8A0" opacity={0.06 + calido * 0.06} />
    <ellipse cx={180} cy={420} rx={360} ry={260} fill="url(#pvLuzC)" opacity={0.5 + calido * 0.4} />
    <Guirnalda y={470} t={t} />
    <rect x={-300} y={1500} width={1680} height={800} fill="url(#pvSuelo)" />
    {Array.from({length: 9}, (_, i) => <line key={i} x1={-300} x2={1380} y1={1530 + i * 50 + i * i * 6} y2={1530 + i * 50 + i * i * 6} stroke="#2A1408" strokeWidth={4} opacity={0.4} />)}
    {Array.from({length: 8}, (_, i) => <circle key={`k${i}`} cx={rnd(i, 81) * 1080 + Math.sin(t * 0.4 + i) * 20} cy={600 + rnd(i, 82) * 700} r={30 + rnd(i, 83) * 40} fill="url(#gBok)" opacity={0.18} />)}
    {calido > 0 ? <rect x={-300} y={-300} width={1680} height={2600} fill="#FFB050" opacity={calido * 0.12} /> : null}
  </g>
);

const FondoMesa: React.FC<{t: number; y?: number; oscuro?: number}> = ({t, y = 1250, oscuro = 0}) => (
  <g>
    <rect x={-300} y={-300} width={1680} height={2600} fill="url(#pvTarde)" />
    {Array.from({length: 12}, (_, i) => <circle key={i} cx={rnd(i, 91) * 1200 - 60 + Math.sin(t * 0.5 + i) * 14} cy={560 + rnd(i, 92) * 560} r={40 + rnd(i, 93) * 70} fill={i % 3 ? 'url(#gBok)' : 'url(#pvLuzC)'} opacity={0.35} />)}
    <Guirnalda y={500} t={t} caida={50} n={12} />
    <Mantel y={y} />
    {oscuro > 0 ? <rect x={-300} y={-300} width={1680} height={2600} fill="#020814" opacity={oscuro} /> : null}
  </g>
);

const Interroga: React.FC<{x: number; y: number; k: number; s?: number; r?: number}> = ({x, y, k, s = 1, r = 0}) => (k <= 0 ? null :
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${back(k) * s})`}>
    <circle r={150} fill="url(#pvHalo)" />
    <Txt x={8} y={108} s={300} c="#3A1A00" o={0.5}>?</Txt>
    <Txt x={0} y={100} s={300} c="#FFD54A">?</Txt>
  </g>
);

const Flecha: React.FC<{x: number; y: number; r: number; k: number; s?: number}> = ({x, y, r, k, s = 1}) => (k <= 0 ? null :
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${back(k) * s})`}>
    <path d="M-150 -26 L20 -26 L20 -64 L110 0 L20 64 L20 26 L-150 26 Z" fill="#FF4A3A" stroke="#7A0A0A" strokeWidth={8} strokeLinejoin="round" />
    <path d="M-140 -14 L20 -14" stroke="#FFB0A0" strokeWidth={8} strokeLinecap="round" />
  </g>
);

// ───────────────────────── escenas ─────────────────────────
// e0 · «¿Te duermes tras el pavo de Navidad? ¡El pavo es inocente!»
const EscGancho: React.FC<E> = ({t, d, c}) => {
  const tP = c('pavo'), tEl = c('El'), tIn = c('inocente');
  const B = t >= tEl;
  const sube = back(prog(t, 0, 0.3));
  const cae = easeOut(prog(t, tP - 0.05, tP + 0.2));
  const alas = back(prog(t, tIn - 0.1, tIn + 0.2));
  const z = B ? lerp(1.5, 1.62, prog(t, tEl, d)) : lerp(1.2, 1.28, prog(t, 0, tEl));
  const fx = B ? 760 : 570, fy = B ? 1230 : 1110;
  const cab = -4 + Math.sin(t * 5) * 7 * (1 - cae) + cae * 20;
  const zq = (t * 0.7) % 1;
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={z} fx={fx} fy={fy}>
        <FondoSalon t={t} />
        <Arbol x={980} y={1450} s={0.92} t={t} />
        <Sofa x={400} y={1380} w={600} />
        <Persona x={360} y={1300} s={1.1} t={t} ropa="#2E7A54" jersey gorro panza={1} servilleta parp={lerp(0.6, 0.9, cae)} cab={cab}
          bD={[lerp(20, 58, cae), lerp(10, 64, cae)]} bI={[14, -40]} dedo={cae > 0.4} mx={0.6} my={0.4} />
        <Zeta x={lerp(470, 560, zq)} y={lerp(860, 560, zq)} s={lerp(90, 190, zq)} o={Math.sin(zq * Math.PI)} />
        <Zeta x={lerp(440, 500, (zq + 0.5) % 1)} y={lerp(860, 640, (zq + 0.5) % 1)} s={70} o={Math.sin(((zq + 0.5) % 1) * Math.PI) * 0.8} />
        <g filter="url(#pvMueble)"><rect x={600} y={1560} width={420} height={36} rx={14} fill="url(#pvMadera)" /><rect x={630} y={1590} width={26} height={200} fill="#4A240E" /><rect x={964} y={1590} width={26} height={200} fill="#4A240E" /></g>
        <Plato x={800} y={1556} s={0.9} rx={230} ry={40} />
        <Sombra x={800} y={1560} rx={220} />
        <Asado x={800} y={lerp(1980, 1548, sube)} s={0.95} t={t} boca={t < tP ? 'feliz' : t < tIn ? 'o' : 'feliz'} mx={t < tP ? 0 : -0.8} my={t < tIn ? 0 : -0.5}
          alas={alas} aureola={prog(t, tIn - 0.05, tIn + 0.25)} sq={golpe(t, tP + 0.1, 0.3) + golpe(t, tIn, 0.3)} />
        {[0, 1, 2].map((i) => <circle key={i} cx={940 + i * 26} cy={1530 - i * 8} r={12} fill="#C81E3A" />)}
        <Estallido x={800} y={1180} k={prog(t, tIn, tIn + 0.5)} r={170} n={12} />
        <Estallido x={560} y={1100} k={prog(t, tP, tP + 0.4)} c="#FF8A6A" r={60} n={8} />
        <Copos t={t} n={22} c="#FFE27A" o={0.6} />
      </Cam>
      <Vin />
    </g>
  );
};

// e1 · «Te enseño quién es el verdadero responsable.»
const EscRueda: React.FC<E> = ({t, d, c}) => {
  const tQ = c('quién'), tV = c('verdadero'), tR = c('responsable');
  const XS = [270, 300, 560, 720, 830];
  const lx = lerp(250, 820, ease(prog(t, 0, d))), ly = 1240 + Math.sin(t * 4) * 20;
  const salta = (i: number) => -golpe(t, tQ + i * 0.06, 0.3) * 40;
  const tiembla = (i: number) => (t > tR ? Math.sin(t * 50 + i) * 6 * clamp(1 - (t - tR) / 0.8) : 0);
  const Y = 1350;
  const CARTAS: [number, number][] = [[270, 1560], [300, 1290], [720, 1590], [560, 1290], [830, 1290]];
  const sosp = (
    <g>
      <Pure x={XS[1]} y={Y - 200 + salta(1)} s={1.0} t={t} cara boca={t < tV ? 'feliz' : 'o'} mx={0.4} />
      <Sombra x={XS[2]} y={Y - 125} rx={80} />
      <Copa x={XS[2]} y={Y - 140 + salta(3)} s={0.9} t={t} r={tiembla(1)} boca={t < tR ? 'feliz' : 'o'} mx={-0.6} mece={Math.sin(t * 5) * 0.5} />
      <Reloj x={XS[4]} y={Y - 360 + salta(4)} s={0.5} t={t} hora={2.6} r={tiembla(2)} boca={t < tR ? 'feliz' : 'o'} mx={-0.6} />
      <Sombra x={XS[0]} y={Y + 130} rx={130} /><Sombra x={XS[3]} y={Y + 150} rx={190} />
      <Asado x={XS[0]} y={Y + 130 + salta(0)} s={0.52} t={t} pollo boca={t < tV ? 'o' : 'triste'} mx={0.6} />
      <Asado x={XS[3]} y={Y + 150 + salta(2)} s={0.78} t={t} boca="o" mx={lx > XS[3] ? 0.8 : -0.8} my={-0.3} />
    </g>
  );
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={lerp(1.18, 1.26, prog(t, 0, d))} fx={550} fy={1190}>
        <rect x={-300} y={-300} width={1680} height={2600} fill="url(#pvTarde)" />
        {Array.from({length: 9}, (_, i) => <rect key={i} x={-300} y={560 + i * 92} width={1680} height={i % 2 ? 4 : 10} fill="#CFE8EE" opacity={0.16} />)}
        {[150, 560, 860].map((x, i) => <path key={i} d={`M${x - 60} 430 L${x + 60} 430 L${x + 230} ${Y} L${x - 230} ${Y} Z`} fill="#FFE2A0" opacity={0.07} />)}
        <Guirnalda y={520} t={t} caida={40} n={12} />
        <rect x={-300} y={1215} width={1680} height={140} fill="#7A1020" />
        <rect x={-300} y={1210} width={1680} height={14} fill="#FF8A90" opacity={0.35} />
        <Mantel y={Y} />
        {sosp}
        {CARTAS.map(([x, y], i) => (
          <g key={i} transform={`translate(${x} ${y}) rotate(${(i - 2) * 3})`}><rect x={-44} y={-34} width={88} height={68} rx={10} fill="#F4EEDD" /><Txt x={0} y={16} s={46} c="#2A1710">{String(i + 1)}</Txt></g>
        ))}
        {t > tV ? CARTAS.map(([x, y], i) => { const q = ((t - tV) * 1.6 + i * 0.3) % 1; return <path key={`g${i}`} d="M0 -22 C-10 -6 -12 6 0 10 C12 6 10 -6 0 -22 Z" transform={`translate(${x + 70} ${y - 330 + q * 60}) scale(1.4)`} fill="#9FE0FF" opacity={1 - q} />; }) : null}
        <clipPath id="pvLente"><circle cx={lx} cy={ly} r={128} /></clipPath>
        <g clipPath="url(#pvLente)">
          <rect x={lx - 160} y={ly - 160} width={320} height={320} fill="url(#pvRayosX)" />
          {Array.from({length: 7}, (_, i) => <path key={i} d={`M${lx - 170} ${ly - 120 + i * 40} q85 ${-20 + (i % 2) * 40} 170 0 t170 0`} stroke="#9CCBFF" strokeWidth={10} fill="none" opacity={0.35} />)}
          {[[-60, -40], [50, 20], [-20, 70], [70, -70]].map(([a, b], i) => <Trip key={i} x={lx + a} y={ly + b + Math.sin(t * 6 + i) * 5} s={0.32} t={t + i} filtro={false} />)}
        </g>
        <Lupa x={lx} y={ly} s={0.76} r={-10} />
        <Interroga x={560} y={930} k={prog(t, tR - 0.05, tR + 0.25)} s={0.9} r={Math.sin(t * 6) * 4} />
      </Cam>
      <Vin />
    </g>
  );
};

// e2 · «Dicen que es el triptófano. Pero el pollo asado trae más.»
const EscTrip: React.FC<E> = ({t, d, c}) => {
  const tDi = c('Dicen'), tTr = c('triptófano'), tPe = c('Pero'), tPo = c('pollo'), tMa = c('más');
  if (t < tPe) {
    const sale = back(prog(t, tTr - 0.15, tTr + 0.2));
    return (
      <g>
        <LuzDefs /><MisDefs />
        <Cam z={lerp(1.0, 1.18, ease(prog(t, 0, tPe)))} fx={540} fy={1000} rot={lerp(-2, 2, prog(t, 0, tPe))}>
          <rect x={-300} y={-300} width={1680} height={2600} fill="#6A2A14" />
          <g filter="url(#pvCarne)">
            <path d="M-300 560 C200 500 880 500 1380 560 L1380 2300 L-300 2300 Z" fill="url(#pvFibra)" />
          </g>
          <path d="M-300 540 C200 470 880 470 1380 540 L1380 600 C880 540 200 540 -300 600 Z" fill="#B8641E" />
          {Array.from({length: 16}, (_, i) => <path key={i} d={`M-300 ${640 + i * 70} C200 ${600 + i * 70 + Math.sin(i) * 30} 700 ${680 + i * 70} 1380 ${630 + i * 72}`} stroke={i % 2 ? '#C8785A' : '#FFF0DC'} strokeWidth={i % 2 ? 6 : 4} fill="none" opacity={0.45} />)}
          {[[160, 820, '#FF9A3A'], [900, 900, '#5AC870'], [220, 1380, '#4AA0F0'], [880, 1420, '#F2D040']].map(([x, y, col], i) => (
            <Trip key={i} x={x as number} y={(y as number) + Math.sin(t * 3 + i) * 8} s={0.95} t={t + i} col={col as string} gorro={false} mx={x as number < 540 ? 0.8 : -0.8} boca={t > tTr ? 'o' : 'feliz'} />
          ))}
          <ellipse cx={540} cy={1180} rx={300 * sale} ry={260 * sale} fill="url(#pvHalo)" />
          <path d={`M440 420 L640 420 L${540 + 300 * sale} 1500 L${540 - 300 * sale} 1500 Z`} fill="#FFF2C0" opacity={0.12 * sale} />
          {sale > 0 ? <Trip x={540} y={lerp(1320, 1150, sale)} s={1.5 * sale} t={t} boca="o" brazos={0.8} mx={0} my={-0.3} /> : <ellipse cx={540} cy={1250} rx={60} ry={14} fill="#7A3A2A" opacity={0.6} />}
          <Rot x={540} y={720} ax={540} ay={960} k={prog(t, tTr, tTr + 0.25)}>triptófano</Rot>
          <Flecha x={120} y={1000} r={10} k={prog(t, tDi, tDi + 0.2)} />
          <Flecha x={960} y={1050} r={170} k={prog(t, tDi + 0.15, tDi + 0.35)} />
          <Flecha x={540} y={1640} r={-90} k={prog(t, tDi + 0.3, tDi + 0.5)} />
        </Cam>
        <Vin />
      </g>
    );
  }
  const hP = 470 * easeOut(prog(t, tPe, tPe + 0.3)), hQ = 600 * back(prog(t, tPo - 0.05, tPo + 0.25));
  const B0 = 1420;
  const alivio = t > tMa;
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={lerp(1.08, 1.0, ease(prog(t, tPe, tPe + 0.4)))} fx={540} fy={1000}>
        <FondoMesa t={t} y={1440} />
        {[[320, hP, '0,287 g'], [760, hQ, '0,362 g']].map(([x, h, txt], i) => (
          <g key={i}>
            <rect x={(x as number) - 64} y={B0 - (h as number)} width={128} height={(h as number) + 20} rx={30} fill="url(#pvBarra)" filter="url(#pvSuave)" />
            {Array.from({length: 4}, (_, j) => <line key={j} x1={(x as number) - 44} x2={(x as number) + 44} y1={B0 - (h as number) * (j + 1) / 5} y2={B0 - (h as number) * (j + 1) / 5} stroke="#FFFFFF" strokeWidth={4} opacity={0.25} />)}
            {(h as number) > 60 ? <Trip x={x as number} y={B0 - (h as number) - 58} s={0.55} t={t + i} boca={i === 1 && alivio ? 'o' : 'feliz'} brazos={i === 1 ? 1 : 0.3} mx={i ? -0.5 : 0.5} /> : null}
            {(h as number) > 60 ? <g transform={`translate(${x} ${B0 - (h as number) - 190})`}><rect x={-112} y={-40} width={224} height={72} rx={36} fill="#2A1060" opacity={0.85} /><Txt x={0} y={14} s={44} c="#FFFFFF">{txt as string}</Txt></g> : null}
          </g>
        ))}
        <Chip x={540} y={1040} texto="por 100 g" k={prog(t, tPo, tPo + 0.25)} color="#F4EEDD" />
        <Sombra x={320} y={1565} rx={160} /><Sombra x={760} y={1565} rx={130} />
        <Asado x={320} y={1565} s={0.6} t={t} boca={alivio ? 'risa' : 'o'} alas={alivio ? back(prog(t, tMa, tMa + 0.25)) : 0} mx={0.7} my={-0.3} sq={golpe(t, tMa, 0.3)} />
        <Asado x={760} y={1565 + golpe(t, tPo, 0.3) * 20} s={0.52} t={t} pollo boca={alivio ? 'o' : 'feliz'} rubor={prog(t, tMa, tMa + 0.2)} mx={-0.7} my={-0.6} />
        {alivio ? <g transform={`translate(540 1260) scale(${back(prog(t, tMa + 0.05, tMa + 0.3))})`}><path d="M-120 -50 L120 -50 Q150 -50 150 -20 L150 20 Q150 50 120 50 L-60 50 L-130 110 L-100 50 L-120 50 Q-150 50 -150 20 L-150 -20 Q-150 -50 -120 -50 Z" fill="#FFFFFF" /><Txt x={0} y={16} s={46} c="#2A1710">¿lo ves?</Txt></g> : null}
        <Estallido x={760} y={B0 - hQ - 60} k={prog(t, tPo + 0.15, tPo + 0.6)} c="#C4A2F8" r={110} />
        <Fuente x={540} y={1480} texto="USDA" k={prog(t, tPe + 0.1, tPe + 0.35)} />
      </Cam>
      <Vin />
    </g>
  );
};

// e3 · «Y el pollo del martes no te tumba. ¿Qué cambia?»
const EscMartes: React.FC<E> = ({t, d, c}) => {
  const tMa = c('martes'), tTu = c('tumba'), tQu = c('Qué'), tCa = c('cambia');
  const sol = back(prog(t, tMa - 0.05, tMa + 0.25)), cae = easeOut(prog(t, tTu - 0.05, tTu + 0.25));
  const push = ease(prog(t, tCa - 0.05, d));
  return (
    <g>
      <LuzDefs /><MisDefs />
      <clipPath id="pvIzq"><path d="M-300 -300 L590 -300 L490 2300 L-300 2300 Z" /></clipPath>
      <clipPath id="pvDer"><path d="M590 -300 L1400 -300 L1400 2300 L490 2300 Z" /></clipPath>
      <Cam z={lerp(1.0, 1.42, push)} fx={lerp(540, 790, push)} fy={lerp(980, 1150, push)}>
        <g clipPath="url(#pvIzq)">
          <rect x={-300} y={-300} width={1000} height={2600} fill="#B8D4E2" />
          {Array.from({length: 60}, (_, i) => <rect key={i} x={-20 + (i % 6) * 100} y={500 + Math.floor(i / 6) * 100} width={96} height={96} rx={6} fill="#E6F2F8" opacity={0.6} />)}
          <rect x={60} y={560} width={260} height={300} rx={14} fill="#FFF8D8" />
          <circle cx={190} cy={700} r={70 * sol} fill="#FFD84A" />
          <Estallido x={190} y={700} k={prog(t, tMa, tMa + 0.5)} c="#FFD84A" r={90} />
          <path d="M190 560 L190 860 M60 710 L320 710" stroke="#FFFFFF" strokeWidth={12} />
          <path d="M60 560 L320 560 L520 1500 L-100 1500 Z" fill="#FFFFFF" opacity={0.1 + 0.15 * sol} />
          <g transform="translate(400 640)"><rect x={-80} y={-60} width={160} height={150} rx={10} fill="#FFFFFF" /><rect x={-80} y={-60} width={160} height={44} rx={10} fill="#4AA0F0" /><Txt x={0} y={60} s={42} c="#2A3A50">MAR</Txt></g>
          <Persona x={260} y={1380} s={0.82} t={t} ropa="#4A80C8" pelo="#4A2A18" boca="feliz" mx={0.3} bD={[18, -150]} bI={[10, 0]} sentado mano={<g><rect x={-30} y={-50} width={60} height={70} rx={10} fill="#FFFFFF" /><path d="M30 -30 C55 -30 55 0 30 0" stroke="#FFFFFF" strokeWidth={10} fill="none" />{[0, 1].map((i) => <path key={i} d={`M${-10 + i * 20} -60 q-10 -20 0 -40`} stroke="#FFFFFF" strokeWidth={5} fill="none" opacity={0.6} />)}</g>} />
          <rect x={-300} y={1440} width={1000} height={900} fill="#E8D8C0" />
          <Plato x={280} y={1480} s={0.75} rx={170} ry={46} />
          <ellipse cx={240} cy={1470} rx={70} ry={26} fill="#FFFFFF" /><path d="M280 1460 C300 1430 380 1430 380 1470 C370 1492 300 1494 280 1460 Z" fill="#E8B880" />
          <Rot x={170} y={1545} ax={330} ay={1470} k={prog(t, 0.1, 0.35)}>pollo</Rot>
        </g>
        <g clipPath="url(#pvDer)">
          <rect x={400} y={-300} width={1000} height={2600} fill="url(#pvSalon)" />
          <ellipse cx={850} cy={700} rx={400} ry={300} fill="url(#pvLuzC)" />
          <Guirnalda y={520} t={t} x0={480} x1={1140} caida={50} n={7} />
          <g transform="translate(860 640)"><rect x={-80} y={-60} width={160} height={150} rx={10} fill="#FFFFFF" /><rect x={-80} y={-60} width={160} height={44} rx={10} fill="#D8283A" /><Txt x={0} y={60} s={42} c="#5A0A14">25</Txt></g>
          <Persona x={810} y={1380} s={0.82} t={t} ropa="#2E7A54" jersey gorro panza={1} servilleta parp={lerp(0.5, 0.95, cae)} cab={cae * 18 + Math.sin(t * 4) * 3} bD={[15, -70]} bI={[15, -70]} boca="feliz" />
          <Zeta x={930} y={lerp(1000, 820, cae)} s={110} o={cae} />
          <rect x={400} y={1440} width={1000} height={900} fill="url(#pvMantel)" />
          <Asado x={720} y={1530} s={0.34} t={t} boca="feliz" />
          <Pure x={950} y={1500} s={0.5} t={t} />
          <Copa x={620} y={1520} s={0.4} t={t} cara={false} />
          <Turron x={980} y={1600} s={0.5} />
        </g>
        <path d="M590 -300 L490 2300" stroke="#FFE27A" strokeWidth={14} />
        <Interroga x={545} y={980} k={prog(t, tQu - 0.05, tQu + 0.2)} s={1.0} />
      </Cam>
      <Vin />
    </g>
  );
};

// e4 · «Con mucha proteína, el triptófano hace cola para entrar al cerebro.»
const AMI = ['#FF9A3A', '#5AC870', '#4AA0F0', '#F2D040', '#FF7AB0', '#7ADCE0'];
const Loncha: React.FC<{r: number; d?: number}> = ({r, d = 150}) => (
  <g transform={`translate(540 1080) rotate(${r}) translate(${d} 0)`}>
    <path d="M-30 0 C0 -70 150 -80 200 -10 C170 40 20 60 -30 0 Z" fill="#E8B896" stroke="#B8683A" strokeWidth={10} />
    <path d="M10 -10 C60 -30 120 -30 170 -14" stroke="#FFE6D0" strokeWidth={6} fill="none" opacity={0.7} />
  </g>
);
const EscCola: React.FC<E> = ({t, d, c}) => {
  const tPr = c('proteína'), tEl = c('el'), tCo = c('cola'), tEn = c('entrar'), tCe = c('cerebro');
  if (t < tEl) {
    return (
      <g>
        <LuzDefs /><MisDefs />
        <Cam z={lerp(1.0, 1.14, prog(t, 0, tEl))} fx={540} fy={1010} rot={t * 8}>
          <Mantel y={-400} />
          <circle cx={556} cy={1100} r={430} fill="#3A0008" opacity={0.35} />
          <g filter="url(#pvMueble)"><circle cx={540} cy={1080} r={420} fill="#F6F2EA" /></g>
          <circle cx={540} cy={1080} r={320} fill="#E6DFD2" />
          <circle cx={540} cy={1080} r={405} fill="none" stroke="#C8A050" strokeWidth={8} opacity={0.6} />
          <g filter="url(#pvCarne)">{[-150, -110, -70, -30, 10].map((r, i) => <Loncha key={i} r={r} d={60 + i * 6} />)}</g>
          <g filter="url(#pvPiel)"><ellipse cx={420} cy={1230} rx={120} ry={70} fill="url(#pvPollo)" transform="rotate(30 420 1230)" /></g>
          <rect x={300} y={1260} width={60} height={30} rx={12} fill="#F6E8CC" transform="rotate(30 330 1275)" />
          <path d="M600 1160 C600 1110 720 1090 760 1140 C800 1180 760 1250 690 1250 C620 1250 600 1210 600 1160 Z" fill="#FFF0C8" filter="url(#vMiga)" />
          <Pan x={760} y={980} s={0.8} r={20} />
          {Array.from({length: 9}, (_, i) => <circle key={i} cx={480 + rnd(i, 5) * 160} cy={1250 + rnd(i, 6) * 60} r={13} fill="#C81E3A" />)}
          <g transform="translate(70 1100)"><rect x={-14} y={-260} width={28} height={420} rx={12} fill="#C8CCD4" />{[-10, 0, 10].map((a) => <rect key={a} x={a - 4} y={-330} width={8} height={90} rx={4} fill="#C8CCD4" />)}</g>
          <g transform="translate(1010 1100)"><rect x={-18} y={-300} width={36} height={460} rx={16} fill="#C8CCD4" /></g>
          <circle cx={900} cy={600} r={110} fill="#FFFFFF" opacity={0.25} /><circle cx={900} cy={600} r={90} fill="#C42848" opacity={0.7} />
          {Array.from({length: 12}, (_, i) => {
            const k = back(prog(t, tPr - 0.12 + i * 0.03, tPr + 0.2 + i * 0.03)), a = (i / 12) * Math.PI * 2 + 0.2, rr = lerp(80, 380 + (i % 2) * 90, k);
            return k > 0 ? <Trip key={i} x={540 + Math.cos(a) * rr} y={1080 + Math.sin(a) * rr} s={0.5 * Math.min(1, k)} t={t + i} col={AMI[i % 6]} gorro={false} filtro={false} boca={i % 3 ? 'risa' : 'o'} r={-t * 8} mx={Math.cos(a)} my={Math.sin(a)} /> : null;
          })}
        </Cam>
        <Vin />
      </g>
    );
  }
  const avanza = ease(prog(t, tEn - 0.1, tEn + 0.3));
  const abre = ease(prog(t, tEn - 0.15, tEn + 0.05)) - ease(prog(t, tCe, tCe + 0.15));
  const pun = prog(t, tCo - 0.05, tCo + 0.15);
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={lerp(1.35, 1.22, ease(prog(t, tEl, tEl + 0.5)))} fx={lerp(400, 560, prog(t, tEl, d))} fy={1120}>
        <rect x={-300} y={-300} width={1680} height={2600} fill="url(#pvCerebro)" />
        {Array.from({length: 7}, (_, i) => <path key={i} d={`M-300 ${470 + i * 70} q90 -60 180 0 t180 0 t180 0 t180 0 t180 0 t180 0 t180 0 t180 0 t180 0`} stroke="#FFD0DC" strokeWidth={26} fill="none" opacity={0.12} />)}
        <path d="M-300 1330 L1400 1330 L1400 1360 L-300 1360 Z" fill="#8A2A4A" />
        <rect x={-300} y={1360} width={1700} height={300} fill="#9A1028" />
        {Array.from({length: 12}, (_, i) => { const x = ((rnd(i, 3) * 1700 + t * 260) % 1700) - 300, y = 1400 + rnd(i, 4) * 180; return <g key={i} transform={`translate(${x} ${y}) rotate(${Math.sin(t + i) * 20})`}><ellipse rx={50} ry={30} fill="#FF5A72" /><ellipse rx={24} ry={12} fill="#C8203C" /></g>; })}
        <path d="M-100 1600 L200 1600 L200 1570 L280 1620 L200 1670 L200 1640 L-100 1640 Z" fill="#FFB0BC" opacity={0.6} />
        <ellipse cx={820} cy={1110} rx={180} ry={280} fill="url(#pvHalo)" />
        <clipPath id="pvPuerta"><rect x={700} y={-500} width={240} height={1830} /></clipPath>
        <g filter="url(#pvMueble)">
          <path d="M690 1330 L690 1000 C690 860 950 860 950 1000 L950 1330 L920 1330 L920 1010 C920 900 720 900 720 1010 L720 1330 Z" fill="#E8A82A" />
        </g>
        <g clipPath="url(#pvPuerta)"><g transform={`translate(0 ${-abre * 420})`}>{Array.from({length: 6}, (_, i) => <rect key={i} x={738 + i * 32} y={930} width={14} height={400} rx={7} fill="#F2C24A" />)}</g></g>
        <g transform="translate(560 860)"><rect x={-130} y={-42} width={260} height={84} rx={20} fill="#F4EEDD" /><Txt x={0} y={16} s={46} c="#5A1430">cerebro</Txt><path d="M140 0 L200 0 M180 -16 L204 0 L180 16" stroke="#F4EEDD" strokeWidth={10} fill="none" strokeLinecap="round" /></g>
        {Array.from({length: 9}, (_, i) => {
          const esTrip = i === 4;
          const base = 600 - i * 106 + avanza * 106, entra = i === 0 ? avanza : 0;
          const x = base + entra * 120 + (esTrip ? 0 : Math.sin(t * 9 + i) * 6), y = 1262 + Math.abs(Math.sin(t * 6 + i)) * -8;
          return (
            <g key={i} opacity={1 - entra}>
              <Trip x={x} y={y} s={esTrip ? 0.9 : 0.78} t={t + i} col={esTrip ? undefined : AMI[i % 6]} gorro={esTrip} filtro={false} r={esTrip ? 0 : Math.sin(t * 7 + i) * 9}
                pun={esTrip ? pun : 0} boca={esTrip ? (t > tCe ? 'triste' : 'o') : i % 2 ? 'feliz' : 'risa'} mx={esTrip ? 0.9 : 0.6} my={esTrip ? -0.4 : 0} brazos={esTrip ? 0.6 : 0} />
            </g>
          );
        })}
        {[0, 1].map((i) => { const k = easeOut(prog(t, tEl + 0.2 + i * 0.5, tEl + 0.6 + i * 0.5)); return k > 0 ? <Trip key={`n${i}`} x={-20 - i * 80} y={lerp(700, 1262, k)} s={0.5} t={t} col={AMI[(i + 3) % 6]} gorro={false} filtro={false} boca="risa" /> : null; })}
        <g transform="translate(985 1262) scale(0.85)">
          <ellipse cx={0} cy={70} rx={70} ry={14} fill="#000" opacity={0.25} />
          <path d={`M-70 70 C-80 -20 -50 -90 0 -90 C50 -90 80 -20 70 70 Z`} fill="#3AA8A0" filter="url(#pvSuave)" />
          <path d="M-60 0 L60 0 L56 70 L-56 70 Z" fill="#1E5A66" />
          <rect x={-56} y={-118} width={112} height={30} rx={10} fill="#1E3A5A" />
          <Cara t={t + 0.5} x={0} y={-40} s={0.34} mx={-0.8} boca={abre > 0.5 ? 'feliz' : 'triste'} sep={70} />
        </g>
        <Rot x={420} y={960} ax={176 + avanza * 106} ay={1150} k={prog(t, tEl + 0.05, tEl + 0.3)}>triptófano</Rot>
        <Estallido x={820} y={1200} k={prog(t, tCe, tCe + 0.4)} c="#FFE27A" r={120} />
      </Cam>
      <Vin />
    </g>
  );
};

// e5 · «Pero falta alguien más en la mesa. ¿Quién?»
const EscFalta: React.FC<E> = ({t, d, c}) => {
  const tFa = c('falta'), tMe = c('mesa'), tQu = c('Quién');
  const foco = lerp(120, 830, ease(prog(t, tFa - 0.1, tMe)));
  const llega = easeOut(prog(t, tQu - 0.2, tQu + 0.15));
  const push = ease(prog(t, tQu - 0.05, d));
  const mira = (x: number) => clamp((foco - x) / 300, -1, 1);
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={lerp(1.15, 1.32, push)} fx={lerp(560, 780, push)} fy={lerp(1170, 1200, push)}>
        <FondoMesa t={t} y={1310} oscuro={0.45} />
        <g filter="url(#pvMueble)">
          <rect x={712} y={930} width={26} height={390} rx={10} fill="#8A4A22" />
          <rect x={902} y={930} width={26} height={390} rx={10} fill="#8A4A22" />
          <path d="M700 950 Q820 900 940 950 L940 990 Q820 945 700 990 Z" fill="#A8642E" />
          {[0, 1, 2].map((i) => <rect key={i} x={762 + i * 48} y={980} width={20} height={250} rx={8} fill="#9A5A2A" />)}
          <rect x={690} y={1230} width={260} height={46} rx={14} fill="#6A3418" />
        </g>
        <g transform="translate(820 930) rotate(-12)"><path d="M-80 0 C-60 -90 40 -110 100 -50 C110 -30 100 -10 90 0 Z" fill="#D8283A" /><rect x={-90} y={-16} width={190} height={36} rx={18} fill="#FFFFFF" /><circle cx={100} cy={-40} r={22} fill="#FFFFFF" /></g>
        <ellipse cx={foco} cy={1120} rx={240} ry={430} fill="url(#pvLuzC)" />
        <ellipse cx={foco} cy={1330} rx={260} ry={60} fill="#FFE2A0" opacity={0.25} />
        <Vela x={120} y={1360} s={0.7} t={t} h={150} />
        <Vela x={1000} y={1350} s={0.6} t={t} h={110} />
        <Plato x={330} y={1420} s={0.7} rx={200} ry={50} />
        <Plato x={700} y={1450} s={0.6} rx={200} ry={50} />
        {Array.from({length: 8}, (_, i) => <circle key={i} cx={300 + rnd(i, 9) * 80} cy={1415 + rnd(i, 8) * 20} r={6} fill="#C8A070" />)}
        <path d="M470 1530 C450 1490 500 1460 540 1480 C580 1460 620 1500 600 1530 C590 1560 490 1570 470 1530 Z" fill="#F4F0E8" />
        <Sombra x={260} y={1600} rx={170} /><Sombra x={590} y={1610} rx={130} />
        <Asado x={260} y={1600} s={0.62} t={t} boca="feliz" mx={t > tQu ? 1 : mira(250)} my={-0.2} />
        <Asado x={590} y={1610} s={0.5} t={t} pollo boca={t > tQu ? 'o' : 'feliz'} mx={t > tQu ? 1 : mira(560)} />
        <Sombra x={lerp(1300, 900, llega)} y={1540} rx={110} />
        <Copa x={lerp(1300, 900, llega)} y={1530} s={0.85} t={t} r={(1 - llega) * -14} brillo={0.4 + golpe(t, tQu, 0.5) * 0.6} boca="feliz" mx={-0.8} mece={Math.sin(t * 5) * 0.4} />
        <Interroga x={820} y={1050} k={prog(t, tMe, tMe + 0.25)} s={0.55} />
      </Cam>
      <Vin />
    </g>
  );
};

// e6 · «La copa de vino y la sobremesa: el alcohol adormece.»
const Nota: React.FC<{x: number; y: number; s?: number; o?: number}> = ({x, y, s = 1, o = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}><ellipse cx={0} cy={0} rx={22} ry={16} fill="#FFE27A" transform="rotate(-20)" /><rect x={16} y={-80} width={8} height={80} fill="#FFE27A" /><path d="M24 -80 C50 -70 54 -50 40 -36" stroke="#FFE27A" strokeWidth={8} fill="none" /></g>
);
const EscCopa: React.FC<E> = ({t, d, c}) => {
  const tCo = c('copa'), tSo = c('sobremesa'), tAl = c('alcohol'), tAd = c('adormece');
  if (t < tSo) {
    const bosteza = t > tCo && t < tCo + 0.55;
    return (
      <g>
        <LuzDefs /><MisDefs />
        <Cam z={lerp(1.0, 1.08, prog(t, 0, tSo))} fx={540} fy={lerp(1100, 1060, prog(t, 0, tSo))}>
          <FondoMesa t={t} y={1520} />
          <Vela x={150} y={1500} s={1.3} t={t} h={240} />
          <Vela x={950} y={1460} s={1.1} t={t} h={200} />
          <Vaho t={t} x={150} y={1100} w={60} n={4} alto={400} o={0.3} />
          <g opacity={0.6}><Copa x={830} y={1500} s={0.85} t={t} cara={false} /></g>
          <Turron x={250} y={1600} s={0.9} r={-6} />
          <Copa x={540} y={1590} s={1.75} t={t} mece={Math.sin(t * 7) * 0.9} boca={bosteza ? 'o' : 'feliz'} parp={bosteza ? 0 : 0.35} mx={0.2} my={-0.2} />
          {[0, 1, 2, 3, 4].map((i) => { const k = prog(t, tCo + 0.05, tCo + 0.6); return k > 0 && k < 1 ? <circle key={i} cx={540 + (i - 2) * 50 + (i - 2) * 60 * k} cy={1220 - Math.sin(k * Math.PI) * 120 - i * 6} r={14} fill="#C42848" /> : null; })}
        </Cam>
        <Vin />
      </g>
    );
  }
  const suenyo = easeOut(prog(t, tAd - 0.05, tAd + 0.35));
  const cierra = prog(t, tAl - 0.15, tAl + 0.25);
  const h = lerp(230, 80, ease(prog(t, tSo, d)));
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={lerp(1.1, 1.17, prog(t, tSo, d))} fx={540} fy={1160}>
        <FondoMesa t={t} y={1400} oscuro={0.2} />
        <ellipse cx={540} cy={860} rx={720 * suenyo} ry={520 * suenyo} fill="url(#pvMorado)" />
        {suenyo > 0 ? <g transform={`translate(840 820) scale(${back(prog(t, tAd, tAd + 0.3))})`}><circle r={70} fill="#FFF2B0" /><circle cx={34} cy={-20} r={62} fill="#5A3A9A" /></g> : null}
        <Vela x={140} y={1430} s={0.9} t={t} h={h} />
        <Vela x={960} y={1420} s={0.8} t={t} h={h * 0.8} />
        <g transform="translate(300 1470)" filter="url(#pvVidrio)">
          <path d="M-50 0 L-50 -220 C-50 -260 -20 -270 -20 -300 L-20 -380 L20 -380 L20 -300 C20 -270 50 -260 50 -220 L50 0 Z" fill="#1E4A2A" />
        </g>
        <rect x={252} y={1300} width={96} height={90} rx={8} fill="#F4EEDD" /><rect x={252} y={1320} width={96} height={20} fill="#C42848" />
        <Copa x={800} y={1480} s={0.62} t={t} parp={0.85} boca="feliz" nivel={0.3} r={8} />
        <Turron x={640} y={1590} s={0.55} r={6} />
        {Array.from({length: 6}, (_, i) => <ellipse key={i} cx={420 + rnd(i, 2) * 300} cy={1560 + rnd(i, 3) * 60} rx={14} ry={9} fill="#8A5A2A" />)}
        <Copa x={530} y={1540} s={1.25} t={t} parp={lerp(0.15, 1, cierra)} boca="feliz" r={lerp(0, -6, cierra)} mece={Math.sin(t * 3) * 0.3} nivel={0.55} />
        {[0, 1, 2].map((i) => { const q = (t * 0.6 + i * 0.33) % 1; return <Nota key={i} x={140 + i * 60 + Math.sin(q * 6) * 20} y={1150 - q * 450} s={0.9} o={Math.sin(q * Math.PI) * 0.8} />; })}
        {[0, 1, 2].map((i) => { const q = clamp((t - tAd) * 1.2 - i * 0.25); return q > 0 ? <Zeta key={`z${i}`} x={620 + i * 70} y={1150 - q * 260 - i * 40} s={70 + i * 30} o={Math.sin(q * Math.PI)} /> : null; })}
        <Rot x={250} y={960} ax={460} ay={1330} k={prog(t, tAl - 0.05, tAl + 0.2)}>alcohol</Rot>
      </Cam>
      <Vin />
    </g>
  );
};

// e7 · «Y uno invisible: a las tres, tu cuerpo baja el ritmo.»
const curva = (u: number) => 0.62 * Math.sin(u * Math.PI) - 0.4 * Math.exp(-Math.pow((u - 0.56) / 0.09, 2));
const cxU = (u: number) => lerp(140, 940, u), cyU = (u: number) => 1180 - 440 * curva(u);
const EscReloj: React.FC<E> = ({t, d, c}) => {
  const tIn = c('invisible'), tTr = c('tres'), tTu = c('tu'), tCu = c('cuerpo'), tBa = c('baja');
  const naranja = prog(t, tTr - 0.15, tTr + 0.3);
  const Pared = (
    <g>
      <rect x={-300} y={-300} width={1680} height={2600} fill="url(#pvTarde)" />
      <rect x={60} y={560} width={300} height={500} rx={16} fill="#9AD0F0" />
      <rect x={60} y={560} width={300} height={500} rx={16} fill="#FF9A4A" opacity={naranja} />
      <circle cx={210} cy={lerp(700, 860, naranja)} r={60} fill="#FFE27A" />
      <path d="M210 560 L210 1060 M60 810 L360 810" stroke="#5A3018" strokeWidth={14} />
      <rect x={60} y={560} width={300} height={500} rx={16} fill="none" stroke="#5A3018" strokeWidth={20} />
      <path d="M60 560 L360 560 L1100 1600 L500 1700 Z" fill={naranja > 0.5 ? '#FFB060' : '#FFF2C0'} opacity={0.1 + naranja * 0.08} />
      <rect x={-300} y={1340} width={1680} height={900} fill="url(#pvMadera)" opacity={0.85} />
      {Array.from({length: 8}, (_, i) => <rect key={i} x={-40 + i * 160} y={1380} width={120} height={300} rx={10} fill="#000" opacity={0.12} />)}
    </g>
  );
  if (t < tTu) {
    const inv = ease(prog(t, 0.25, tIn + 0.15));
    const hora = lerp(12.95, 15, ease(prog(t, tIn, tTr)));
    return (
      <g>
        <LuzDefs /><MisDefs />
        <Cam z={lerp(1.0, 1.12, prog(t, 0, tTu))} fx={570} fy={980}>
          {Pared}
          <g transform="translate(920 640)"><rect x={-110} y={-90} width={220} height={180} rx={10} fill="#C8A050" /><rect x={-90} y={-70} width={180} height={140} fill="#5A9AB8" /><path d="M-90 70 L-30 0 L10 40 L50 -10 L90 70 Z" fill="#3A7A4A" /></g>
          <g transform="translate(930 1500)"><path d="M-60 0 L60 0 L46 120 L-46 120 Z" fill="#C8643A" />{[-1, 0, 1].map((l) => <ellipse key={l} cx={l * 40} cy={-60} rx={26} ry={70} fill="#3E8A3A" transform={`rotate(${l * 25 + Math.sin(t * 2 + l) * 4} ${l * 40} 0)`} />)}</g>
          <g filter="url(#pvMueble)"><rect x={250} y={1400} width={680} height={60} rx={16} fill="#7A3E1A" /><rect x={280} y={1450} width={620} height={200} rx={10} fill="#5A2A10" /></g>
          <Plato x={380} y={1390} s={0.5} rx={200} ry={50} />
          <Vela x={820} y={1400} s={0.6} t={t} h={140} />
          <g opacity={1 - inv}><circle cx={590} cy={760} r={170} fill="none" stroke="#FFFFFF" strokeWidth={6} strokeDasharray="20 16" opacity={0.6} /><rect x={470} y={880} width={240} height={440} rx={30} fill="none" stroke="#FFFFFF" strokeWidth={6} strokeDasharray="20 16" opacity={0.6} /></g>
          <Reloj x={590} y={900} s={1.0} t={t} hora={hora} o={lerp(0.05, 1, inv)} boca={t > tTr ? 'o' : 'feliz'} mx={-0.5} my={-0.3} r={Math.sin(t * 2) * 1.5} />
          <Estallido x={590} y={800} k={prog(t, tIn, tIn + 0.5)} c="#FFF2B0" r={230} n={14} />
          <Estallido x={590} y={780} k={prog(t, tTr, tTr + 0.45)} c="#FF9A4A" r={190} n={10} />
        </Cam>
        <Vin />
      </g>
    );
  }
  const dib = easeOut(prog(t, tTu, tTu + 0.3));
  const u = t < tBa ? lerp(0.3, 0.42, prog(t, tTu, tBa)) : lerp(0.42, 0.56, easeIn(prog(t, tBa, tBa + 0.3)));
  const pts = Array.from({length: 41}, (_, i) => `${i ? 'L' : 'M'}${cxU(i / 40).toFixed(1)} ${cyU(i / 40).toFixed(1)}`).join(' ');
  const tiembla = t > tCu ? Math.sin(t * 45) * 5 * clamp(1 - (t - tCu) / 0.7) : 0;
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={lerp(1.06, 1.0, prog(t, tTu, d))} fx={540} fy={1000}>
        {Pared}
        <g filter="url(#pvMueble)"><rect x={90} y={600} width={900} height={720} rx={36} fill="#FFF6E2" /></g>
        {Array.from({length: 6}, (_, i) => <line key={i} x1={130} x2={950} y1={680 + i * 110} y2={680 + i * 110} stroke="#D8C8A8" strokeWidth={3} />)}
        <rect x={cxU(0.46)} y={620} width={cxU(0.66) - cxU(0.46)} height={680} fill="#FFB060" opacity={0.25} />
        <path d={pts} stroke="#D8283A" strokeWidth={16} fill="none" strokeLinecap="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - dib} />
        <g transform={`translate(${cxU(0.1)} 1250)`}><circle r={30} fill="#FFD84A" />{Array.from({length: 8}, (_, i) => <line key={i} x1={Math.cos(i * 0.785) * 40} y1={Math.sin(i * 0.785) * 40} x2={Math.cos(i * 0.785) * 54} y2={Math.sin(i * 0.785) * 54} stroke="#FFD84A" strokeWidth={6} strokeLinecap="round" />)}</g>
        <g transform={`translate(${cxU(0.92)} 1250)`}><circle r={34} fill="#5A3A9A" /><circle cx={14} cy={-8} r={30} fill="#FFF6E2" /></g>
        <g transform={`translate(${cxU(0.56)} 1250)`}><circle r={38} fill="#FFFFFF" stroke="#2A1710" strokeWidth={6} /><line x1={0} y1={0} x2={0} y2={-26} stroke="#2A1710" strokeWidth={6} strokeLinecap="round" /><line x1={0} y1={0} x2={22} y2={0} stroke="#2A1710" strokeWidth={6} strokeLinecap="round" /></g>
        <circle cx={cxU(u)} cy={cyU(u)} r={34 + golpe(t, tBa + 0.3, 0.3) * 14} fill="#7A4AC8" stroke="#FFFFFF" strokeWidth={8} />
        <Estallido x={cxU(0.56)} y={cyU(0.56)} k={prog(t, tBa + 0.3, tBa + 0.7)} c="#7A4AC8" r={80} />
        <Rot x={520} y={600} ax={cxU(0.3)} ay={cyU(0.3)} k={prog(t, tCu - 0.05, tCu + 0.2)}>ritmo del cuerpo</Rot>
        <Reloj x={150} y={1270} s={0.34} t={t} hora={15} boca="o" mx={1} my={-0.5} />
        <g transform={`translate(${830 + tiembla} 1450)`}><Plato x={0} y={0} s={0.62} rx={200} ry={50} /><rect x={150} y={-70} width={14} height={140} rx={6} fill="#C8CCD4" transform="rotate(20)" /></g>
        <Fuente x={500} y={1480} texto="Monk, 2005" k={prog(t, tTu + 0.1, tTu + 0.35)} />
      </Cam>
      <Vin />
    </g>
  );
};

// e8 · «El responsable no es el pavo: es el banquete, la copa y la hora.»
const Cartel: React.FC<{x: number; y: number; k: number; r: number; texto: string; t: number; children: React.ReactNode}> = ({x, y, k, r, texto, children}) => (k <= 0 ? null :
  <g transform={`translate(${x} ${lerp(-300, y, Math.min(1, k))}) rotate(${r * (2 - k)})`}>
    <g filter="url(#pvMueble)"><rect x={-145} y={-160} width={290} height={320} rx={16} fill="#F4EEDD" /></g>
    <rect x={-130} y={-145} width={260} height={290} rx={10} fill="none" stroke="#C8283A" strokeWidth={8} />
    {children}
    <Txt x={0} y={128} s={42} c="#5A0A14">{texto}</Txt>
    <circle cx={0} cy={-150} r={14} fill="#D8283A" />
  </g>
);
const EscCulpables: React.FC<E> = ({t, d, c}) => {
  const tRe = c('responsable'), tNo = c('no'), tPa = c('pavo'), tEs = c('es', 1), tBa = c('banquete'), tCo = c('copa'), tHo = c('hora');
  if (t < tEs) {
    const cae = easeIn(prog(t, tNo, tNo + 0.45));
    const med = prog(t, tPa - 0.12, tPa + 0.22);
    return (
      <g>
        <LuzDefs /><MisDefs />
        <Cam z={lerp(1.1, 1.18, prog(t, 0, tEs))} fx={560} fy={1110}>
          <FondoSalon t={t} calido={0.6} />
          <Arbol x={970} y={1420} s={0.85} t={t} />
          <Sofa x={540} y={1380} w={600} />
          <Persona x={540} y={1300} s={0.95} t={t} ropa="#2E7A54" jersey gorro panza={1} servilleta parp={0.95} cab={8 + Math.sin(t * 2) * 3} bD={[15, -70]} bI={[15, -70]} boca="feliz" />
          <Zeta x={700} y={lerp(900, 700, (t * 0.6) % 1)} s={100} o={Math.sin(((t * 0.6) % 1) * Math.PI)} />
          <ellipse cx={400} cy={1380} rx={300 * prog(t, tRe, tRe + 0.2)} ry={360} fill="url(#pvLuzC)" />
          <Sombra x={400} y={1610} rx={180} /><Sombra x={860} y={1610} rx={120} />
          <Asado x={400} y={1610} s={0.72} t={t} boca={t < tNo ? 'triste' : 'risa'} medalla={med} aureola={med} lagrima={prog(t, tPa + 0.25, tPa + 0.9)} alas={back(prog(t, tNo, tNo + 0.25))} mx={0.3} my={-0.4} sq={golpe(t, tPa + 0.1, 0.3)} />
          {cae < 1 ? <g transform={`translate(${400 + cae * 120} ${1470 + cae * 600}) rotate(${-4 + cae * 70})`} opacity={1 - cae}><rect x={-170} y={-50} width={340} height={100} rx={12} fill="#1E2A3A" /><Txt x={0} y={16} s={44} c="#FFFFFF">SOSPECHOSO</Txt></g> : null}
          <Asado x={860} y={1610} s={0.5} t={t} pollo boca="risa" aplaude={t > tPa} mx={-0.8} />
          <Estallido x={400} y={1300} k={prog(t, tPa + 0.1, tPa + 0.6)} r={160} n={12} />
          <Confeti t={t} t0={tPa} n={46} />
        </Cam>
        <Vin />
      </g>
    );
  }
  const kB = back(prog(t, tBa - 0.12, tBa + 0.18)), kC = back(prog(t, tCo - 0.12, tCo + 0.18)), kH = back(prog(t, tHo - 0.12, tHo + 0.18));
  const sello = prog(t, tHo + 0.12, tHo + 0.3);
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={lerp(1.05, 1.0, prog(t, tEs, d))} fx={540} fy={1040}>
        <FondoSalon t={t} calido={0.6} />
        <Sofa x={540} y={1620} w={600} />
        <Persona x={540} y={1550} s={0.88} t={t} ropa="#2E7A54" jersey gorro panza={1} servilleta parp={0.95} cab={8} bD={[15, -70]} bI={[15, -70]} boca="feliz" />
        <Cartel x={200} y={810} k={kB} r={-6} texto="banquete" t={t}>
          <Plato x={0} y={40} s={0.6} rx={200} ry={46} /><Asado x={-20} y={50} s={0.28} t={t} boca="o" /><Pure x={80} y={30} s={0.34} t={t} /><Pan x={-90} y={50} s={0.36} />
        </Cartel>
        <Cartel x={540} y={800} k={kC} r={4} texto="copa" t={t}>
          <Copa x={0} y={60} s={0.52} t={t} boca="o" mece={Math.sin(t * 5) * 0.4} />
        </Cartel>
        <Cartel x={880} y={810} k={kH} r={-3} texto="hora" t={t}>
          <Reloj x={0} y={-6} s={0.26} t={t} hora={15} boca="o" />
        </Cartel>
        {sello > 0 ? <g transform={`translate(540 1030) rotate(-8) scale(${lerp(1.8, 1, easeOut(sello))})`} opacity={sello}><rect x={-370} y={-66} width={740} height={132} rx={18} fill="#FFFFFF" fillOpacity={0.15} stroke="#E0202E" strokeWidth={12} /><Txt x={0} y={32} s={92} c="#E0202E">RESPONSABLES</Txt></g> : null}
        <Asado x={160} y={1580} s={0.55} t={t} boca="risa" medalla={1} alas={0.6 + 0.4 * Math.sin(t * 8)} mx={0.6} my={-0.6} />
        <Asado x={930} y={1590} s={0.46} t={t} pollo boca="risa" aplaude mx={-0.6} my={-0.6} />
        <Estallido x={540} y={1030} k={prog(t, tHo + 0.25, tHo + 0.7)} c="#FF5A5A" r={300} n={14} w={14} />
        <Confeti t={t} t0={tEs - 0.5} n={30} />
      </Cam>
      <Vin />
    </g>
  );
};

// e9 · «Mándaselo al primo que jura que el pavo lo duerme.»
const MiniPavo: React.FC<{t: number; id: string; s?: number}> = ({t, id, s = 1}) => (
  <MiniReel id={id} s={s} fondo="#0F4452">
    <rect x={-90} y={-150} width={180} height={300} fill="url(#pvSalon)" />
    <Asado x={0} y={90} s={0.36} t={t} aureola={1} alas={1} boca="feliz" />
  </MiniReel>
);
const Corazon: React.FC<{x: number; y: number; s?: number; o?: number}> = ({x, y, s = 1, o = 1}) => (
  <path d="M0 30 C-60 -10 -40 -60 0 -30 C40 -60 60 -10 0 30 Z" transform={`translate(${x} ${y}) scale(${s})`} fill="#FF4A6A" opacity={o} />
);
const EscEnvia: React.FC<E> = ({t, d, c}) => {
  const tMa = c('Mándaselo'), tJu = c('jura'), tPa = c('pavo'), tDu = c('duerme');
  const burb = back(prog(t, tMa, tMa + 0.25));
  const desp = prog(t, tJu, tJu + 0.25);
  const zumba = t > tJu ? Math.sin(t * 60) * 4 * clamp(1 - (t - tJu) / 0.8) : 0;
  const dest = {x: 873, y: 1301};
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={lerp(1.0, 1.06, prog(t, 0, d))} fx={560} fy={1000}>
        <FondoSalon t={t} calido={0.3} />
        <Arbol x={1020} y={1330} s={0.68} t={t} />
        <Sofa x={830} y={1540} w={420} />
        <Persona x={830} y={1450} s={0.7} t={t} ropa="#2E7A54" jersey gorro panza={1} parp={lerp(0.95, 0.3, desp)} cab={lerp(14, 0, desp)} bD={[10, -150]} bI={[15, -70]} boca="feliz" mx={-0.4} my={0.6}
          mano={<g transform={`translate(${zumba} 0) rotate(-10)`}><rect x={-34} y={-60} width={68} height={110} rx={12} fill="#1C1C24" /><rect x={-28} y={-52} width={56} height={92} rx={8} fill={t > tJu ? '#7CF0C0' : '#2A3A44'} /></g>} />
        {t > tJu ? [0, 1].map((i) => <path key={i} d={`M${dest.x - 70 - i * 22} ${dest.y - 40} q-14 40 0 80 M${dest.x + 70 + i * 22} ${dest.y - 40} q14 40 0 80`} stroke="#7CF0C0" strokeWidth={7} fill="none" strokeLinecap="round" opacity={clamp(1 - (t - tJu) / 0.9)} />) : null}
        {[0, 1, 2].map((i) => { const q = clamp((t - tDu) * 1.3 - i * 0.2); return q > 0 ? <Corazon key={i} x={dest.x + (i - 1) * 60} y={dest.y - 80 - q * 260} s={0.9} o={1 - q} /> : null; })}
        <Movil id="pvEnv" x={390} y={940} s={0.66} titulo="Primo" sub="en línea" r={-3}>
          <rect x={-350} y={-400} width={700} height={950} fill="#E8F0EC" />
          <g transform="translate(0 -300)"><rect x={-320} y={-50} width={480} height={100} rx={40} fill="#FFFFFF" /><Txt x={-290} y={14} s={36} c="#2A3A33" a="start" w={600}>Me duermo por el pavo</Txt></g>
          <g transform={`translate(150 70) scale(${burb})`}><rect x={-160} y={-210} width={320} height={420} rx={40} fill="#BDEFD2" /><MiniPavo t={t} id="pvM1" s={1.15} /></g>
          {t > tMa + 0.35 ? <Txt x={300} y={330} s={34} c="#1E6A4A" a="end" w={700}>Enviado ✓</Txt> : null}
          <rect x={-330} y={420} width={540} height={84} rx={42} fill="#FFFFFF" />
          <g transform={`translate(270 462) scale(${1 - golpe(t, tMa, 0.25) * 0.3})`}><circle r={46} fill="#2F9468" /><path d="M-16 -18 L22 0 L-16 18 L-10 0 Z" fill="#FFFFFF" /></g>
        </Movil>
        <EnvioVuela t={t} t0={tMa + 0.2} t1={tJu} de={{x: 480, y: 960}} a={dest} alto={260} s0={0.7} s1={0.35}>
          <MiniPavo t={t} id="pvM2" />
        </EnvioVuela>
        <Sombra x={190} y={1620} rx={130} />
        <Asado x={190} y={1620} s={0.55} t={t} boca={t > tPa ? 'risa' : 'feliz'} guino={t > tPa && t < tPa + 0.5} mx={0.9} my={-0.3} sq={golpe(t, tPa, 0.3)} />
      </Cam>
      <Vin />
    </g>
  );
};

// e10 · «Hoy: un plato, agua y paseo antes del postre.»
const Perro: React.FC<{x: number; y: number; s?: number; t: number; anda: number}> = ({x, y, s = 1, t, anda}) => {
  const sal = anda > 0 ? Math.abs(Math.sin(anda * 8)) * 26 : 0;
  return (
    <g transform={`translate(${x} ${y - sal}) scale(${s})`}>
      {[-50, -20, 30, 60].map((lx, i) => <rect key={i} x={lx - 9} y={10} width={18} height={60} rx={8} fill="#8A5A2A" transform={`rotate(${anda > 0 ? Math.sin(anda * 12 + i * 1.6) * 22 : 0} ${lx} 10)`} />)}
      <path d={`M-80 -10 Q${-120} ${-50 + Math.sin(t * 12) * 20} -110 -80`} stroke="#8A5A2A" strokeWidth={14} fill="none" strokeLinecap="round" />
      <ellipse cx={0} cy={0} rx={90} ry={44} fill="#B07A3E" filter="url(#pvSuave)" />
      <circle cx={92} cy={-40} r={46} fill="#B07A3E" />
      <ellipse cx={74} cy={-70} rx={16} ry={34} fill="#6A3A1A" transform="rotate(-20 74 -70)" />
      <ellipse cx={130} cy={-30} rx={18} ry={13} fill="#2A1A10" />
      <rect x={-20} y={-36} width={70} height={16} rx={8} fill="#D8283A" />
      <Cara t={t} x={96} y={-50} s={0.22} sep={70} boca="risa" mx={0.6} />
    </g>
  );
};
const Burbuja: React.FC<{x: number; y: number; k: number; ok: number; children: React.ReactNode}> = ({x, y, k, ok, children}) => (k <= 0 ? null :
  <g transform={`translate(${x} ${y}) scale(${k})`}>
    <circle r={122} fill="#FFFFFF" opacity={0.94} />
    <circle r={122} fill="none" stroke="#7CF0C0" strokeWidth={8} />
    {children}
    {ok > 0 ? <g transform={`translate(86 86) scale(${back(ok)})`}><circle r={38} fill="#2F9468" stroke="#FFFFFF" strokeWidth={6} /><path d="M-16 0 L-4 13 L18 -13" stroke="#FFFFFF" strokeWidth={9} fill="none" strokeLinecap="round" strokeLinejoin="round" /></g> : null}
  </g>
);
const EscRegla: React.FC<E> = ({t, d, c}) => {
  const tHo = c('Hoy'), tPl = c('plato'), tAg = c('agua'), tPs = c('paseo'), tAn = c('antes'), tPo = c('postre');
  const anda = Math.max(0, t - tPs);
  const push = ease(prog(t, tAn - 0.05, tAn + 0.35));
  const enc = prog(t, tHo - 0.05, tHo + 0.2);
  const kb = (tw: number) => back(prog(t, tw - 0.12, tw + 0.15)), ko = (tw: number) => prog(t, tw + 0.12, tw + 0.35);
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={lerp(1.08, 1.6, push)} fx={lerp(540, 905, push)} fy={lerp(990, 1110, push)}>
        <rect x={-300} y={-300} width={1680} height={2600} fill="url(#pvCielo)" />
        {Array.from({length: 14}, (_, i) => <circle key={i} cx={rnd(i, 4) * 1080} cy={450 + rnd(i, 5) * 150} r={3} fill="#FFFFFF" opacity={0.6} />)}
        <g transform="translate(820 500)"><circle r={50} fill="#FFF2C0" /><circle cx={22} cy={-12} r={44} fill="#2A2A6A" /></g>
        {[[-60, 360, 560, '#5A3A4A'], [360, 740, 650, '#34446A'], [740, 1140, 560, '#6A4A3A']].map(([x0, x1, top, col], b) => (
          <g key={b}>
            <rect x={x0 as number} y={top as number} width={(x1 as number) - (x0 as number)} height={1000} fill={col as string} />
            {Array.from({length: 12}, (_, i) => { const wx = (x0 as number) + 40 + (i % 3) * (((x1 as number) - (x0 as number) - 80) / 3), wy = (top as number) + 60 + Math.floor(i / 3) * 190; if (b === 2 && i > 5) return null; return <rect key={i} x={wx} y={wy} width={80} height={110} rx={8} fill={rnd(i, b + 7) > 0.35 ? '#FFC870' : '#1A1A30'} opacity={0.85} />; })}
            <rect x={(x0 as number) + 20} y={(top as number) + 175} width={(x1 as number) - (x0 as number) - 40} height={12} fill="#2A1A20" />
          </g>
        ))}
        <Guirnalda y={735} t={t} x0={-40} x1={350} caida={30} n={6} />
        <Guirnalda y={825} t={t} x0={370} x1={730} caida={30} n={6} />
        <g>
          <rect x={790} y={960} width={260} height={250} rx={12} fill="#FFD898" />
          <ellipse cx={920} cy={1080} rx={160} ry={120} fill="url(#pvLuzC)" />
          <rect x={800} y={1140} width={240} height={70} fill="#8A4A2A" />
          <Turron x={920} y={1120} s={0.55} brillo={prog(t, tPo - 0.1, tPo + 0.2)} />
          <Estallido x={920} y={1110} k={prog(t, tPo, tPo + 0.45)} r={70} />
          <path d="M920 960 L920 1210 M790 1080 L1050 1080" stroke="#4A2A18" strokeWidth={10} opacity={0.7} />
          <rect x={790} y={960} width={260} height={250} rx={12} fill="none" stroke="#4A2A18" strokeWidth={16} />
        </g>
        <g><rect x={620} y={760} width={16} height={720} fill="#2A2A3A" /><path d="M600 760 L656 760 L640 720 L616 720 Z" fill="#2A2A3A" /><ellipse cx={628} cy={800} rx={160} ry={200} fill="url(#pvLuzC)" opacity={0.4 + 0.6 * enc} /><circle cx={628} cy={772} r={16} fill="#FFE8A0" /></g>
        <rect x={-300} y={1480} width={1680} height={800} fill="#4A5A72" />
        <rect x={-300} y={1470} width={1680} height={24} rx={10} fill="#F4F8FF" />
        <Copos t={t} n={30} y0={450} y1={1500} />
        <Persona x={270 + anda * 110} y={1470} s={0.72} t={t} sentado={false} paso={anda * 9} ropa="#2E7A54" pant="#2A2A3A" mujer pelo="#7A3A1A" bufanda="#F2B33A" bD={[8 + Math.sin(anda * 9) * 14, 4]} bI={[8 - Math.sin(anda * 9) * 14, 4]} boca="risa" mx={0.6} />
        <Persona x={480 + anda * 110} y={1470} s={0.74} t={t + 0.5} sentado={false} paso={anda * 9 + 1} ropa="#C8283A" pant="#2A2A3A" gorro bufanda="#F4EEDD" bD={[8 - Math.sin(anda * 9) * 14, 4]} bI={[8 + Math.sin(anda * 9) * 14, 4]} boca="feliz" mx={-0.4} />
        <Perro x={660 + anda * 110} y={1540} s={0.55} t={t} anda={anda} />
        <Burbuja x={200} y={770} k={kb(tPl)} ok={ko(tPl)}>
          <Plato x={0} y={20} s={0.5} rx={200} ry={60} />
          <path d="M-70 10 C-60 -20 0 -24 10 6 C0 30 -60 34 -70 10 Z" fill="#E8B896" stroke="#B8683A" strokeWidth={5} />
          <circle cx={46} cy={6} r={30} fill="#FFF0C8" />{[0, 1, 2].map((i) => <circle key={i} cx={-10 + i * 18} cy={34} r={9} fill="#5AA850" />)}
        </Burbuja>
        <Burbuja x={520} y={710} k={kb(tAg)} ok={ko(tAg)}>
          <path d="M-46 -70 L46 -70 L36 76 L-36 76 Z" fill="#DFF4FF" stroke="#8ACBEF" strokeWidth={6} />
          <path d="M-40 -20 L40 -20 L34 72 L-34 72 Z" fill="#6AC0F0" opacity={0.8} />
          <path d="M-30 -56 L-24 60" stroke="#FFFFFF" strokeWidth={8} opacity={0.7} strokeLinecap="round" />
        </Burbuja>
        <Burbuja x={840} y={790} k={kb(tPs)} ok={ko(tPs)}>
          <path d="M-70 20 L-60 -40 L-10 -40 L0 -10 L60 0 Q86 6 80 30 L80 40 L-70 40 Z" fill="#4AA0F0" />
          <rect x={-74} y={36} width={158} height={18} rx={8} fill="#F4EEDD" />
          {[0, 1, 2].map((i) => <line key={i} x1={-150 + i * 10} x2={-96} y1={-20 + i * 26} y2={-20 + i * 26} stroke="#4AA0F0" strokeWidth={6} strokeLinecap="round" opacity={anda > 0 ? 0.8 : 0} />)}
        </Burbuja>
      </Cam>
      <Vin />
    </g>
  );
};

// e11 · «Mañana, nevera abierta: pavo para tres días, la mitad, tirado.»
const CocinaNoche: React.FC<{t: number}> = ({t}) => (
  <g>
    <rect x={-300} y={-300} width={1680} height={2600} fill="url(#pvCocinaN)" />
    {Array.from({length: 48}, (_, i) => <rect key={i} x={-40 + (i % 8) * 140} y={900 + Math.floor(i / 8) * 110} width={134} height={104} rx={6} fill="#2A3A6A" opacity={0.25} />)}
    <rect x={70} y={560} width={260} height={300} rx={14} fill="#0A1636" />
    <g transform="translate(250 640)"><circle r={40} fill="#E8F0FF" /><circle cx={16} cy={-8} r={36} fill="#0A1636" /></g>
    <Copos t={t} n={8} x0={80} x1={320} y0={570} y1={850} o={0.5} />
    <rect x={70} y={560} width={260} height={300} rx={14} fill="none" stroke="#3A4A6A" strokeWidth={16} />
    <rect x={-300} y={1500} width={1680} height={800} fill="#141C34" />
  </g>
);
const Calendario: React.FC<{x: number; y: number; t: number; t0: number; r?: number}> = ({x, y, t, t0, r = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${r})`}>
    <rect x={-110} y={-110} width={220} height={220} rx={14} fill="#F4EEDD" />
    <rect x={-110} y={-110} width={220} height={60} rx={14} fill="#D8283A" />
    <Txt x={0} y={-62} s={42} c="#FFFFFF">DIC</Txt>
    {['26', '27', '28'].map((n, i) => {
      const k = prog(t, t0 + i * 0.13, t0 + 0.12 + i * 0.13);
      return <g key={i} transform={`translate(${-70 + i * 70} 30)`}><Txt x={0} y={14} s={42} c="#2A1710">{n}</Txt>{k > 0 ? <path d="M-26 -26 L26 26 M26 -26 L-26 26" stroke="#E0202E" strokeWidth={9} strokeLinecap="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - k} /> : null}</g>;
    })}
  </g>
);
const EscNevera: React.FC<E> = ({t, d, c}) => {
  const tNe = c('nevera'), tAb = c('abierta'), tPa = c('pavo'), tTr = c('tres'), tMi = c('mitad'), tTi = c('tirado');
  const tC = tTi - 0.24;
  if (t < tPa) {
    const abre = easeOut(prog(t, tNe - 0.05, tAb + 0.1));
    const dw = 410 * Math.cos(abre * Math.PI * 0.56);
    return (
      <g>
        <LuzDefs /><MisDefs />
        <Cam z={lerp(1.08, 1.16, prog(t, 0, tPa))} fx={560} fy={1060}>
          <CocinaNoche t={t} />
          <g transform="translate(520 640)"><circle r={56} fill="#E8E8F0" /><line x1={0} y1={0} x2={0} y2={-36} stroke={TN} strokeWidth={6} /><line x1={0} y1={0} x2={-26} y2={-14} stroke={TN} strokeWidth={6} /></g>
          <g filter="url(#pvMueble)"><rect x={600} y={540} width={410} height={1060} rx={30} fill="url(#pvNevera)" /></g>
          <rect x={620} y={560} width={370} height={1020} rx={20} fill="#E8F6FF" />
          {[820, 1100, 1380].map((y) => <rect key={y} x={620} y={y} width={370} height={12} fill="#B8D8E8" />)}
          {[[700, 780], [890, 780], [720, 1060], [900, 1060], [710, 1340], [890, 1340]].map(([x, y], i) => <Fiambrera key={i} x={x} y={y} s={0.85} contenido={i === 3 ? 'pure' : 'pavo'} />)}
          <path d="M620 560 L990 560 L990 1580 L620 1580 L-200 1700 L-200 400 Z" fill="#CFEFFF" opacity={0.16 * abre} />
          <Persona x={300} y={1480} s={1.05} t={t} rayas ropa="#5A7AB8" pant="#4A6AA8" pelo="#3A2418" parp={0.5} boca="triste" cab={4} mx={0.8} my={0.2}
            bD={[lerp(14, 78, abre), lerp(4, 92, abre)]} bI={[10, 4]} tinte="#BFE8FF" tinteO={abre * 0.22} />
          <g>
            <rect x={dw > 0 ? 1010 - dw : 1010} y={540} width={Math.max(8, Math.abs(dw))} height={1060} rx={24} fill={dw > 0 ? '#DDE6EC' : '#C8D4DC'} opacity={1} />
            {dw > 40 ? <rect x={1010 - dw + 30} y={760} width={18} height={220} rx={9} fill="#8A9AA8" /> : null}
            {dw > 0 ? <rect x={1010 - dw} y={540} width={dw} height={1060} rx={24} fill="#0A1430" opacity={0.45} /> : null}
          </g>
          <Estallido x={800} y={1000} k={prog(t, tAb, tAb + 0.4)} c="#CFEFFF" r={260} n={12} />
        </Cam>
        <Vin />
      </g>
    );
  }
  if (t < tC) {
    const mal = prog(t, tMi - 0.05, tMi + 0.3);
    const MALAS = [1, 2, 4, 6];
    const caja = (i: number, x: number, y: number, s: number, cont: 'pavo' | 'pure' = 'pavo') => (
      <g key={i}>
        <Fiambrera x={x} y={y} s={s} contenido={cont} mal={MALAS.includes(i) ? mal : 0} />
        {MALAS.includes(i) && mal > 0 ? [0, 1, 2].map((j) => { const q = (t * 1.4 + j * 0.33) % 1; return <path key={j} d={`M${x - 40 + j * 40} ${y - 80 - q * 90} q-14 -20 0 -40 q14 -20 0 -40`} stroke="#9ACB4A" strokeWidth={7} fill="none" opacity={mal * Math.sin(q * Math.PI)} strokeLinecap="round" />; }) : null}
      </g>
    );
    return (
      <g>
        <LuzDefs /><MisDefs />
        <Cam z={lerp(1.0, 1.08, prog(t, tPa, tC))} fx={540} fy={1060}>
          <rect x={-300} y={-300} width={1680} height={2600} fill="#DDF0FA" />
          <ellipse cx={540} cy={600} rx={700} ry={500} fill="url(#pvLuzF)" />
          <rect x={460} y={460} width={160} height={40} rx={20} fill={Math.sin(t * 40) > 0.3 ? '#FFFFFF' : '#BFDFF0'} />
          {[880, 1200, 1520].map((y) => <g key={y}><rect x={-300} y={y} width={1680} height={22} fill="#A8D0E4" /><rect x={-300} y={y} width={1680} height={6} fill="#FFFFFF" opacity={0.8} /></g>)}
          {caja(0, 420, 820, 1.25)}{caja(1, 700, 820, 1.25)}{caja(2, 960, 820, 1.25)}{caja(3, 560, 690, 1.15)}{caja(4, 830, 690, 1.15)}
          <g transform="translate(330 1120)">
            <rect x={-230} y={-110} width={460} height={130} rx={20} fill="#C8CCD4" />
            {[0, 1, 2, 3].map((i) => <path key={i} d={`M${-190 + i * 95} -60 C${-170 + i * 95} -110 ${-110 + i * 95} -110 ${-96 + i * 95} -60 L${-110 + i * 95} 10 L${-180 + i * 95} 10 Z`} fill={i % 2 ? '#E8B890' : '#D89A6A'} />)}
            {mal > 0 ? <rect x={-230} y={-110} width={460} height={130} rx={20} fill="#6A7A3A" opacity={0.45 * mal} /> : null}
            <rect x={-230} y={-110} width={460} height={130} rx={20} fill="#FFFFFF" opacity={0.25} />
            <path d="M-200 -96 L180 -96" stroke="#FFFFFF" strokeWidth={8} opacity={0.7} strokeLinecap="round" />
            <Cara t={t} x={0} y={-50} s={0.42} boca={mal > 0.3 ? 'triste' : 'o'} mx={0.4} my={-0.3} sep={76} />
          </g>
          <Pure x={800} y={1100} s={0.9} t={t} />
          {caja(5, 300, 1460, 1.2, 'pure')}{caja(6, 580, 1460, 1.2)}
          <Turron x={880} y={1470} s={0.85} />
          <Calendario x={170} y={620} t={t} t0={tTr} r={-5} />
          <Estallido x={170} y={650} k={prog(t, tTr + 0.4, tTr + 0.8)} c="#E0202E" r={120} />
        </Cam>
        <Vin />
      </g>
    );
  }
  const cae = easeIn(prog(t, tTi, tTi + 0.22));
  const hand = {x: 300 + 1.05 * 280, y: 1480 - 1.05 * 223};
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={lerp(1.18, 1.1, prog(t, tC, d))} fx={520} fy={1080}>
        <CocinaNoche t={t} />
        <rect x={860} y={540} width={300} height={1060} fill="#E8F6FF" />
        <path d="M860 540 L860 1600 L100 1700 L100 500 Z" fill="#CFEFFF" opacity={0.12} />
        <Persona x={300} y={1480} s={1.05} t={t} rayas ropa="#5A7AB8" pant="#4A6AA8" pelo="#3A2418" parp={0.4} boca="triste" cab={6} mx={0.5} my={0.7} bD={[80, 95]} bI={[10, 4]} tinte="#BFE8FF" tinteO={0.18} />
        <g transform={`translate(${640} ${1340 + golpe(t, tTi + 0.22, 0.3) * 10})`}>
          <ellipse cx={0} cy={0} rx={170} ry={40} fill="#0A0A10" />
          <path d="M-170 0 C-180 -40 -120 -60 -100 -20 C-60 -70 40 -60 60 -20 C100 -60 180 -40 170 0 Z" fill="#1A1A22" />
        </g>
        <Fiambrera x={hand.x + 10} y={hand.y + 50 + cae * 260} r={cae * 50} s={0.8} />
        <g filter="url(#pvMueble)" transform={`translate(${640} ${1340 + golpe(t, tTi + 0.22, 0.3) * 10})`}>
          <path d="M-160 0 L160 0 L130 300 L-130 300 Z" fill="#5A6A7A" />
        </g>
        <g transform="translate(640 1340)"><path d="M-120 40 L-100 280 M0 40 L0 290 M120 40 L100 280" stroke="#3A4A5A" strokeWidth={8} /></g>
        <Estallido x={640} y={1330} k={prog(t, tTi + 0.22, tTi + 0.55)} c="#FFFFFF" r={110} />
      </Cam>
      <Vin />
    </g>
  );
};

// e12 · «Con Caluru la lista del súper sale sola: compras lo justo y respiras tranquilo.»
const CocinaManana: React.FC<{t: number}> = ({t}) => (
  <g>
    <rect x={-300} y={-300} width={1680} height={2600} fill="url(#pvManana)" />
    {Array.from({length: 48}, (_, i) => <rect key={i} x={-40 + (i % 8) * 140} y={900 + Math.floor(i / 8) * 110} width={134} height={104} rx={6} fill="#FFF4E0" opacity={0.35} />)}
    <rect x={70} y={560} width={260} height={300} rx={14} fill="#BFE8FF" />
    <circle cx={200} cy={680} r={56} fill="#FFE27A" />
    {Array.from({length: 10}, (_, i) => <line key={i} x1={200 + Math.cos(i * 0.63 + t) * 70} y1={680 + Math.sin(i * 0.63 + t) * 70} x2={200 + Math.cos(i * 0.63 + t) * 96} y2={680 + Math.sin(i * 0.63 + t) * 96} stroke="#FFE27A" strokeWidth={8} strokeLinecap="round" />)}
    <rect x={70} y={560} width={260} height={300} rx={14} fill="none" stroke="#FFFFFF" strokeWidth={16} />
    <path d="M70 560 L330 560 L1100 1700 L400 1800 Z" fill="#FFF6D0" opacity={0.18} />
    {Array.from({length: 8}, (_, i) => <circle key={i} cx={300 + rnd(i, 3) * 600 + Math.sin(t + i) * 20} cy={700 + rnd(i, 4) * 700 - t * 20} r={4} fill="#FFFFFF" opacity={0.5} />)}
    <g transform="translate(990 880)"><path d="M-50 0 L50 0 L40 100 L-40 100 Z" fill="#C8643A" />{[-1, 0, 1].map((l) => <ellipse key={l} cx={l * 36} cy={-56} rx={24} ry={66} fill="#3E8A3A" transform={`rotate(${l * 25 + Math.sin(t * 2 + l) * 4} ${l * 36} 0)`} />)}</g>
    <rect x={-300} y={1530} width={1680} height={800} fill="#B87A50" />
  </g>
);
const Tomate: React.FC<{x: number; y: number; s?: number; t: number; mx?: number; my?: number; boca?: Boca}> = ({x, y, s = 1, t, mx = 0, my = 0, boca = 'feliz'}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <circle r={100} fill="url(#gTom)" filter="url(#vBola)" />
    <path d="M0 -96 L-40 -120 L-10 -100 L-20 -140 L6 -104 L30 -136 L20 -98 L54 -110 Z" fill="#3E8A3A" />
    <Cara t={t + 0.2} x={0} y={0} s={0.5} mx={mx} my={my} boca={boca} sep={70} />
  </g>
);
const EscCaluru: React.FC<E> = ({t, d, c}) => {
  const tCa = c('Caluru'), tLi = c('lista'), tSo = c('sola'), tCo = c('compras'), tJu = c('justo'), tRe = c('respiras'), tTr = c('tranquilo');
  const ico = (col: string, forma: number) => (forma === 0 ? <path d="M-28 6 C-20 -26 20 -26 28 0 C20 22 -20 24 -28 6 Z" fill={col} /> : forma === 1 ? <ellipse rx={28} ry={20} fill={col} /> : forma === 2 ? <path d="M-6 -26 L6 -26 L2 28 L-2 28 Z" fill={col} transform="rotate(40)" /> : forma === 3 ? <circle r={24} fill={col} /> : <path d="M-30 10 C-30 -20 30 -20 30 10 Z" fill={col} />);
  if (t < tCo) {
    return (
      <g>
        <LuzDefs /><MisDefs />
        <Cam z={lerp(1.05, 1.0, prog(t, 0, tCo))} fx={560} fy={990}>
          <CocinaManana t={t} />
          <ellipse cx={610} cy={1000} rx={520} ry={600} fill="url(#pvVerdeL)" opacity={0.3 + golpe(t, tSo, 0.6) * 0.5} />
          <Persona x={170} y={1760} s={1.0} t={t} rayas ropa="#5A7AB8" pant="#4A6AA8" pelo="#3A2418" boca="feliz" mx={0.9} my={-0.6} bD={[10, 4]} bI={[10, 4]} />
          <Movil id="pvCal" x={630} y={1030} s={0.78} latido={golpe(t, tCa, 0.4)} brillo={golpe(t, tSo, 0.6)}>
            <PantallaLista t={t} tItems={-1} tMarca={tLi} paso={0.17} items={[{nombre: 'Pavo', icono: ico('#D89A6A', 0)}, {nombre: 'Patatas', icono: ico('#C8A060', 1)}, {nombre: 'Zanahorias', icono: ico('#F07A2A', 2)}, {nombre: 'Manzanas', icono: ico('#D8283A', 3)}, {nombre: 'Pan', icono: ico('#D8903E', 4)}]} />
          </Movil>
          <Estallido x={620} y={1000} k={prog(t, tSo, tSo + 0.5)} c="#7CF0C0" r={460} n={16} w={14} />
          <Tomate x={960} y={1480} s={0.55} t={t} mx={-0.8} my={-0.6} boca={t > tSo ? 'risa' : 'feliz'} />
          <Sombra x={1000} y={1560} rx={120} />
        </Cam>
        <Vin />
      </g>
    );
  }
  const alivio = prog(t, tRe - 0.05, tRe + 0.3);
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={lerp(1.04, 1.1, prog(t, tCo, d))} fx={560} fy={1030}>
        <CocinaManana t={t} />
        <g filter="url(#pvMueble)"><rect x={640} y={600} width={420} height={960} rx={30} fill="url(#pvNevera)" /></g>
        <rect x={660} y={620} width={380} height={920} rx={20} fill="#FFFBF0" />
        <ellipse cx={850} cy={1000} rx={260} ry={420} fill="url(#pvHalo)" opacity={0.5} />
        {[900, 1200].map((y) => <rect key={y} x={660} y={y} width={380} height={12} fill="#E8D8C0" />)}
        {([[760, 850, 'pavo'], [950, 850, 'verde'], [760, 1150, 'tomate'], [950, 1150, 'pure']] as [number, number, 'pavo' | 'verde' | 'tomate' | 'pure'][]).map(([x, y, cont], i) => (
          <Fiambrera key={i} x={x + (1 - easeOut(prog(t, tJu - 0.15 + i * 0.06, tJu + 0.12 + i * 0.06))) * 320} y={y} s={0.82} contenido={cont} />
        ))}
        {[0, 1, 2].map((i) => <ellipse key={i} cx={740 + i * 110} cy={1440} rx={50} ry={70} fill={['#5AA850', '#F07A2A', '#3E8A3A'][i]} />)}
        <rect x={1040} y={600} width={40} height={960} rx={14} fill="#DDE6EC" />
        <Persona x={340} y={1330} s={1.0} t={t} sentado={false} rayas ropa="#5A7AB8" pant="#4A6AA8" pelo="#3A2418" boca={alivio > 0.5 ? 'risa' : 'feliz'} parp={t > tTr ? 0.85 : 0} cab={alivio * -6} mx={0.5} my={0.3}
          bD={[lerp(30, 20, alivio), -140]} bI={[lerp(14, 6, alivio), 4]} mano={<g transform="rotate(-15)"><rect x={-40} y={-80} width={80} height={140} rx={14} fill="#1C1C24" /><rect x={-33} y={-72} width={66} height={118} rx={9} fill="#2F9468" /><path d="M-18 -20 L-6 -6 L18 -34" stroke="#FFFFFF" strokeWidth={7} fill="none" strokeLinecap="round" /></g>} />
        {alivio > 0 ? [0, 1, 2].map((i) => <ellipse key={i} cx={460 + i * 50 + alivio * 40} cy={940 - i * 20} rx={26 + i * 10} ry={18 + i * 6} fill="#FFFFFF" opacity={(1 - alivio * 0.5) * 0.8} />) : null}
        {Array.from({length: 8}, (_, i) => { const q = clamp((t - tRe) * 1.2 - i * 0.06); const a = i * 0.8; return q > 0 && q < 1 ? <path key={i} d="M0 -20 L5 -5 L20 0 L5 5 L0 20 L-5 5 L-20 0 L-5 -5 Z" transform={`translate(${340 + Math.cos(a) * (200 + q * 120)} ${900 + Math.sin(a) * (240 + q * 120)}) scale(${1.4})`} fill="#7CF0C0" opacity={1 - q} /> : null; })}
        <g transform="translate(560 1480)"><path d="M-70 -60 L70 -60 L80 70 L-80 70 Z" fill="#E8D8B0" /><path d="M-40 -60 C-40 -120 40 -120 40 -60" stroke="#C8B890" strokeWidth={10} fill="none" /><circle cx={20} cy={-56} r={30} fill="#E2492B" /></g>
        <g transform="translate(110 1450)"><path d="M-60 -60 L60 -60 L50 110 L-50 110 Z" fill="#8A9AA8" /><rect x={-70} y={-74} width={140} height={20} rx={8} fill="#6A7A88" /></g>
      </Cam>
      <Vin />
    </g>
  );
};

// e13 · «Si tienes iPhone, comenta APP y te envío Caluru.»
const EscCTA: React.FC<E> = ({t, d, c}) => {
  const tIp = c('iPhone'), tAp = c('APP'), tEn = c('envío'), tCa = c('Caluru');
  const vuelve = ease(prog(t, d - 0.5, d));
  const z = lerp(lerp(1.0, 1.06, prog(t, 0, d - 0.5)), 1.0, vuelve) + golpe(t, tIp, 0.3) * 0.03;
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={z} fx={540} fy={1000}>
        <rect x={-300} y={-300} width={1680} height={2600} fill="url(#pvVerde)" />
        {Array.from({length: 12}, (_, i) => <circle key={i} cx={rnd(i, 31) * 1080 + Math.sin(t * 0.5 + i) * 14} cy={500 + rnd(i, 32) * 1100} r={40 + rnd(i, 33) * 60} fill="url(#gBok)" opacity={0.22} />)}
        <Guirnalda y={470} t={t} caida={40} n={12} />
        <Copos t={t} n={20} c="#FFE27A" o={0.5} />
        <ComentarioAPP t={t} tCom={tAp} tApp={-1} tEnv={tEn} y={700} marco marcoY={1000} tarjetaPos={{x: 560, y: 1010}}
          avatar={<g transform="translate(0 30)"><Asado x={0} y={0} s={0.2} t={t} boca="risa" /></g>} />
        <Estallido x={540} y={700} k={prog(t, tAp, tAp + 0.45)} c="#FFE27A" r={420} n={16} w={14} />
        <ellipse cx={540} cy={1420} rx={460} ry={160} fill="url(#pvLuzC)" opacity={0.6} />
        <Sombra x={330} y={1500} rx={190} /><Sombra x={790} y={1505} rx={150} />
        <Asado x={330} y={1500} s={0.76} t={t} boca="risa" alas={back(prog(t, tAp, tAp + 0.25))} mx={0.7} my={-0.8} sq={golpe(t, tAp, 0.3)} />
        <Asado x={790} y={1505} s={0.62} t={t} pollo boca="risa" aplaude={t > tEn} mx={-0.7} my={-0.8} />
        {[0, 1, 2].map((i) => { const q = clamp((t - tAp - 0.2) * 1.4 - i * 0.2); return q > 0 && q < 1 ? <Corazon key={i} x={880 + (i - 1) * 60} y={880 - q * 120} s={1} o={1 - q} /> : null; })}
        <Confeti t={t} t0={tCa} n={44} />
      </Cam>
      <Vin />
    </g>
  );
};

export const tramos: Tramo[] = [
  {de: 0, a: 0, C: EscGancho},
  {de: 1, a: 1, C: EscRueda},
  {de: 2, a: 2, C: EscTrip},
  {de: 3, a: 3, C: EscMartes},
  {de: 4, a: 4, C: EscCola},
  {de: 5, a: 5, C: EscFalta},
  {de: 6, a: 6, C: EscCopa},
  {de: 7, a: 7, C: EscReloj},
  {de: 8, a: 8, C: EscCulpables},
  {de: 9, a: 9, C: EscEnvia},
  {de: 10, a: 10, C: EscRegla},
  {de: 11, a: 11, C: EscNevera},
  {de: 12, a: 12, C: EscCaluru},
  {de: 13, a: 13, C: EscCTA},
];
