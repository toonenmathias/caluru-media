import React from 'react';
import {Cam, Txt, Fuente, Chip, back, clamp, ease, easeIn, easeOut, golpe, lerp, prog, rnd, E, P, Tramo} from '../base';
import {LuzDefs, Vol, G, Sombra, Vaho, Vin, Cara, Rot, Boca} from '../luz';
import {Movil, ComentarioAPP} from '../kit';

// Paleta del reel: lila, mostaza, turquesa, crema y rojo tomate
const LILA = '#B77FD0', LILA2 = '#7E4BA6', MOST = '#F2B636', TURQ = '#2FB3A8', TURQO = '#0E4A52', CREMA = '#FFF3DE', TOM = '#E5482F';
const TIN = '#2A1720';

const MisDefs: React.FC = () => (
  <defs>
    <G id="cgSeso" c={[[0, '#FFE6F4'], [0.45, '#F6ADD8'], [0.85, '#CF7EC6'], [1, '#9C4F9E']]} />
    <G id="cgSesoP" c={[[0, '#FFF4FA'], [0.5, '#F5D3E6'], [1, '#C9A0C4']]} />
    <linearGradient id="cgCab" x1="0" y1="0" x2="0.4" y2="1"><stop offset="0" stopColor="#DDB3F0" /><stop offset="0.6" stopColor="#B07AD2" /><stop offset="1" stopColor="#7C4AA6" /></linearGradient>
    <Vol id="cgVSeso" b={16} s="#7A2E78" so={0.5} lo={0.6} e={0.6} ex={30} />
    <Vol id="cgVCab" b={28} s="#3E1760" so={0.55} lo={0.45} e={0.45} ex={30} />
    <Vol id="cgVPer" b={10} s="#6A2E1C" so={0.45} lo={0.5} e={0.35} ex={28} />
    <Vol id="cgVMet" b={9} s="#14222A" so={0.6} lo={0.6} e={0.8} ex={40} />
    <Vol id="cgVFru" b={20} s="#7A1A0C" so={0.5} lo={0.55} e={0.7} ex={36} />
    <Vol id="cgVPap" b={6} s="#7A6040" so={0.35} lo={0.6} e={0.2} ex={20} tex={['0.04', 2]} />
    <G id="cgBomb" cx="50%" cy="50%" r="50%" c={[[0, '#FFF8D0', 1], [0.35, '#FFD660', 0.75], [1, '#FFB020', 0]]} />
    <G id="cgTom" cx="38%" cy="32%" r="75%" c={[[0, '#FF9A7A'], [0.45, '#EE4A2C'], [1, '#A8200E']]} />
    <G id="cgLim" cx="38%" cy="32%" r="75%" c={[[0, '#FFF7B0'], [0.5, '#F7D93A'], [1, '#C79A10']]} />
    <G id="cgOlla" cx="30%" cy="30%" r="90%" c={[[0, '#E6F2F2'], [0.5, '#9FB6BA'], [1, '#4E6268']]} />
    <G id="cgRojo" cx="38%" cy="32%" r="80%" c={[[0, '#FF8A70'], [0.6, '#D9382A'], [1, '#8E1A12']]} />
    <G id="cgPiel" cx="40%" cy="32%" r="75%" c={[[0, '#FFE0C8'], [0.6, '#F2B48E'], [1, '#C98057']]} />
    <G id="cgHalo" cx="50%" cy="50%" r="50%" c={[[0, '#FFF2C0', 0.75], [0.5, '#FFD87A', 0.3], [1, '#FFD87A', 0]]} />
    <G id="cgHaloT" cx="50%" cy="50%" r="50%" c={[[0, '#B8FFF2', 0.6], [0.5, '#5FE0CF', 0.22], [1, '#5FE0CF', 0]]} />
    <linearGradient id="cgRayo" x1="1" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFE7A8" stopOpacity="0.5" /><stop offset="1" stopColor="#FFE7A8" stopOpacity="0" /></linearGradient>
    <linearGradient id="cgTeal" x1="0" y1="0" x2="0.3" y2="1"><stop offset="0" stopColor="#06262C" /><stop offset="0.45" stopColor="#0F4A52" /><stop offset="1" stopColor="#1C7A74" /></linearGradient>
    <linearGradient id="cgMadera" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#B9763E" /><stop offset="0.5" stopColor="#D69A5C" /><stop offset="1" stopColor="#A9642F" /></linearGradient>
    <linearGradient id="cgAmanecer" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3B2E6A" /><stop offset="0.45" stopColor="#E9785A" /><stop offset="0.8" stopColor="#FFC56E" /><stop offset="1" stopColor="#FFE2A0" /></linearGradient>
    <linearGradient id="cgParedA" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#25455A" /><stop offset="0.5" stopColor="#3E8C8A" /><stop offset="1" stopColor="#7FC7B8" /></linearGradient>
    <linearGradient id="cgNoche" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0A1630" /><stop offset="1" stopColor="#24406E" /></linearGradient>
    <linearGradient id="cgFeria" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#081A2E" /><stop offset="0.6" stopColor="#123E56" /><stop offset="1" stopColor="#1F6670" /></linearGradient>
    <linearGradient id="cgSala" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2A1240" /><stop offset="0.5" stopColor="#5A2E7E" /><stop offset="1" stopColor="#8E58B4" /></linearGradient>
    <linearGradient id="cgTerra" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3A1A14" /><stop offset="0.5" stopColor="#9A4630" /><stop offset="1" stopColor="#D9825A" /></linearGradient>
    <linearGradient id="cgOcaso" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2A1240" /><stop offset="0.55" stopColor="#8A3E7A" /><stop offset="1" stopColor="#F09A62" /></linearGradient>
    <linearGradient id="cgCremaF" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3E2A1E" /><stop offset="0.28" stopColor="#E9D4B0" /><stop offset="1" stopColor="#FFF3DE" /></linearGradient>
    <linearGradient id="cgPizarra" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#2F5A48" /><stop offset="1" stopColor="#1A3A2E" /></linearGradient>
  </defs>
);

// ═════════════════════════ PIEZAS ═════════════════════════

// Seso: cerebro rosa-lila con carita, delantal, bracitos y piernas. Pies en (x, y).
const SESO = 'M-150 -110 C-188 -130 -184 -204 -140 -222 C-142 -272 -82 -302 -40 -282 C-10 -312 50 -306 72 -280 C122 -300 172 -262 162 -216 C202 -196 196 -130 156 -110 C150 -70 100 -56 60 -72 C30 -52 -30 -52 -62 -72 C-102 -56 -150 -70 -150 -110 Z';
const SURCOS = ['M-112 -200 C-84 -232 -60 -190 -30 -216', 'M22 -252 C42 -222 82 -252 104 -222', 'M-132 -142 C-104 -164 -82 -122 -52 -152', 'M128 -176 C98 -156 132 -128 104 -104', 'M4 -282 C-8 -244 16 -226 2 -196', 'M-74 -264 C-62 -244 -84 -234 -72 -212', 'M40 -196 C70 -210 90 -180 120 -196'];
type SesoP = {t: number; x: number; y: number; s?: number; r?: number; boca?: Boca; mx?: number; my?: number; gorro?: 0 | 1 | 2; torcido?: boolean; palido?: boolean; manoD?: P; manoI?: P; flex?: number; bigote?: boolean; salto?: number; enManoD?: React.ReactNode; enManoI?: React.ReactNode; sudor?: number};
const Seso: React.FC<SesoP> = ({t, x, y, s = 1, r = 0, boca = 'feliz', mx = 0, my = 0, gorro = 0, torcido = false, palido = false, manoD, manoI, flex = 0, bigote = false, salto = 0, enManoD, enManoI, sudor = 0}) => {
  const bal = Math.sin(t * 3.1 + x * 0.01) * 2.5;
  const mD = manoD ?? {x: 186, y: -46 + Math.sin(t * 4) * 6}, mI = manoI ?? {x: -186, y: -46 + Math.sin(t * 4 + 1) * 6};
  const hD = {x: 140, y: -118}, hI = {x: -140, y: -118};
  const cD = {x: (hD.x + mD.x) / 2 + 40 + flex * 30, y: (hD.y + mD.y) / 2 + 20 - flex * 10}, cI = {x: (hI.x + mI.x) / 2 - 40, y: (hI.y + mI.y) / 2 + 20};
  const brazo = '#D88AC8';
  return (
    <g transform={`translate(${x} ${y - salto}) rotate(${r + bal}) scale(${s})`}>
      <Sombra x={0} y={salto / s + 4} rx={150} ry={22} />
      <g filter="url(#cgVSeso)">
        {[-1, 1].map((l) => <path key={l} d={`M${l * 40} -70 L${l * 46} -8`} stroke={brazo} strokeWidth={22} strokeLinecap="round" />)}
        {[-1, 1].map((l) => <ellipse key={`z${l}`} cx={l * 54} cy={-6} rx={30} ry={14} fill="#5A2A4A" />)}
        <path d={`M${hI.x} ${hI.y} Q${cI.x} ${cI.y} ${mI.x} ${mI.y}`} stroke={brazo} strokeWidth={22} fill="none" strokeLinecap="round" />
        <path d={SESO} fill={palido ? 'url(#cgSesoP)' : 'url(#cgSeso)'} />
        {SURCOS.map((d, i) => <path key={i} d={d} stroke={palido ? '#B98AB0' : '#A9509E'} strokeWidth={8} fill="none" strokeLinecap="round" opacity={0.75} />)}
        <g transform={`rotate(${torcido ? 12 : 0} 0 -96)`}>
          <path d="M-74 -98 L74 -98 L64 -16 L-64 -16 Z" fill={torcido ? '#F4F0E6' : MOST} />
          <path d="M-74 -98 L74 -98" stroke={torcido ? '#C9C0AE' : '#C98A12'} strokeWidth={8} />
          <rect x={-26} y={-66} width={52} height={30} rx={8} fill={torcido ? '#E2D9C6' : '#E09A1A'} />
        </g>
        <path d={`M${hD.x} ${hD.y} Q${cD.x} ${cD.y} ${mD.x} ${mD.y}`} stroke={brazo} strokeWidth={22 + flex * 6} fill="none" strokeLinecap="round" />
        {flex > 0 ? <circle cx={cD.x - 6} cy={cD.y - 14} r={30 * flex} fill={brazo} /> : null}
        <circle cx={mI.x} cy={mI.y} r={19} fill="#EBA2D6" />
        <circle cx={mD.x} cy={mD.y} r={19} fill="#EBA2D6" />
        {gorro === 1 ? (
          <g transform={`rotate(${torcido ? -18 : 0} 0 -272)`}>
            <path d="M-62 -270 C-104 -290 -94 -362 -42 -352 C-32 -404 42 -404 52 -352 C104 -362 106 -290 62 -270 Z" fill="#FFFBF2" />
            <rect x={-64} y={-292} width={128} height={30} rx={10} fill="#EDE6D8" />
          </g>
        ) : null}
        {gorro === 2 ? (
          <g>
            <path d="M-56 -270 L-62 -430 C-100 -440 -96 -500 -46 -492 C-36 -540 40 -540 50 -492 C100 -500 104 -440 62 -430 L56 -270 Z" fill="#FFFBF2" />
            <rect x={-62} y={-296} width={124} height={34} rx={10} fill="#EDE6D8" />
          </g>
        ) : null}
      </g>
      <Cara t={t + x * 0.003} x={0} y={-168} s={0.42} mx={mx} my={my} boca={boca} />
      {bigote ? <path d="M-46 -128 C-30 -146 -8 -140 0 -130 C8 -140 30 -146 46 -128 C30 -122 10 -122 0 -126 C-10 -122 -30 -122 -46 -128 Z" fill="#4A2A22" /> : null}
      {sudor > 0 ? <path d="M120 -220 C130 -200 138 -186 128 -176 C118 -168 106 -178 110 -192 C112 -202 118 -210 120 -220 Z" fill="#9FE0FF" opacity={sudor} transform={`translate(0 ${(1 - sudor) * -20})`} /> : null}
      {enManoD ? <g transform={`translate(${mD.x} ${mD.y})`}>{enManoD}</g> : null}
      {enManoI ? <g transform={`translate(${mI.x} ${mI.y})`}>{enManoI}</g> : null}
    </g>
  );
};

// Bombilla colgando (socket arriba, bombilla abajo). on 0→1
const Bombilla: React.FC<{x: number; y: number; s?: number; on?: number; cable?: number; r?: number}> = ({x, y, s = 1, on = 0, cable = 0, r = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    {cable > 0 ? <line x1={0} y1={-cable} x2={0} y2={-40} stroke="#2E2230" strokeWidth={5} /> : null}
    {on > 0 ? <circle cy={22} r={120} fill="url(#cgBomb)" opacity={on} /> : null}
    <rect x={-18} y={-44} width={36} height={32} rx={6} fill="#9A958A" />
    <path d="M-18 -34 h36 M-18 -24 h36" stroke="#6A655C" strokeWidth={4} />
    <path d="M-20 -14 C-56 -6 -54 64 0 70 C54 64 56 -6 20 -14 Z" fill={on > 0.5 ? '#FFEB8A' : '#DCD8CE'} opacity={0.96} />
    <path d="M-10 -12 L-8 22 Q0 34 8 22 L10 -12" stroke={on > 0.5 ? '#FF9A1A' : '#8A857C'} strokeWidth={4} fill="none" />
    <path d="M-30 10 C-30 -2 -24 -8 -16 -10" stroke="#fff" strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.8} />
  </g>
);

// Humo que sube (oscuro para lo quemado)
const Humo: React.FC<{t: number; x: number; y: number; n?: number; c?: string; alto?: number; o?: number; w?: number; r0?: number}> = ({t, x, y, n = 6, c = '#3E3640', alto = 260, o = 0.7, w = 60, r0 = 18}) => (
  <g>{Array.from({length: n}, (_, i) => { const q = (t * 0.8 + i / n) % 1; return <circle key={i} cx={x + Math.sin(q * 6 + i) * w * 0.5} cy={y - q * alto} r={r0 + q * r0 * 2.2} fill={c} opacity={o * Math.sin(q * Math.PI)} />; })}</g>
);

// Destello de rayos en un golpe (k 0→1)
const Estalla: React.FC<{x: number; y: number; k: number; r?: number; c?: string; n?: number; w?: number}> = ({x, y, k, r = 80, c = MOST, n = 10, w = 10}) => {
  if (k <= 0 || k >= 1) return null;
  const e = easeOut(k);
  return <g transform={`translate(${x} ${y})`} opacity={1 - k}>{Array.from({length: n}, (_, i) => { const a = (i / n) * Math.PI * 2 + 0.3; const r0 = r * (0.5 + e * 0.8); return <line key={i} x1={Math.cos(a) * r0} y1={Math.sin(a) * r0} x2={Math.cos(a) * (r0 + r * 0.5)} y2={Math.sin(a) * (r0 + r * 0.5)} stroke={c} strokeWidth={w} strokeLinecap="round" />; })}</g>;
};

// Confeti que cae desde t0
const Confeti: React.FC<{t: number; t0: number; x: number; y: number; w?: number; n?: number}> = ({t, t0, x, y, w = 700, n = 26}) => {
  if (t < t0) return null;
  const q = t - t0;
  const cols = [MOST, TURQ, TOM, '#F6ADD8', '#fff'];
  return <g>{Array.from({length: n}, (_, i) => { const vx = (rnd(i, 51) - 0.5) * w * 1.6, vy = -300 - rnd(i, 52) * 500; const px = x + vx * q, py = y + vy * q + 900 * q * q; return <rect key={i} x={-9} y={-5} width={18} height={10} rx={3} fill={cols[i % 5]} transform={`translate(${px.toFixed(1)} ${py.toFixed(1)}) rotate(${(q * 400 * (rnd(i, 53) - 0.5)).toFixed(0)})`} opacity={clamp(2.2 - q)} />; })}</g>;
};

// Tostada quemada
const Tostada: React.FC<{x: number; y: number; s?: number; r?: number; quema?: number}> = ({x, y, s = 1, r = 0, quema = 1}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <Sombra x={0} y={70} rx={110} ry={16} />
    <g filter="url(#cgVPap)">
      <path d="M-90 60 L-90 -40 C-110 -60 -104 -100 -60 -104 C-30 -128 30 -128 60 -104 C104 -100 110 -60 90 -40 L90 60 Z" fill="#8A4A1E" />
      <path d="M-74 50 L-74 -34 C-88 -50 -84 -84 -50 -88 C-24 -106 24 -106 50 -88 C84 -84 88 -50 74 -34 L74 50 Z" fill="#D9A060" />
      <path d="M-74 50 L-74 -34 C-88 -50 -84 -84 -50 -88 C-24 -106 24 -106 50 -88 C84 -84 88 -50 74 -34 L74 50 Z" fill="#2A1A14" opacity={0.85 * quema} />
      {[[-30, -30], [20, 0], [-10, 30], [40, -50]].map(([a, b], i) => <circle key={i} cx={a} cy={b} r={8} fill="#111" opacity={0.6 * quema} />)}
    </g>
  </g>
);

// Sartén vista de lado (mango a la derecha)
const Sarten: React.FC<{x: number; y: number; s?: number; r?: number; children?: React.ReactNode}> = ({x, y, s = 1, r = 0, children}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <g filter="url(#cgVMet)">
      <rect x={100} y={-16} width={170} height={26} rx={13} fill="#2E2A2E" />
      <path d="M-130 -20 L130 -20 L110 30 C60 48 -60 48 -110 30 Z" fill="#3A3640" />
      <ellipse cx={0} cy={-20} rx={130} ry={24} fill="#5A5660" />
      <ellipse cx={0} cy={-20} rx={112} ry={17} fill="#26222A" />
    </g>
    {children}
  </g>
);

// Olla con tapa y asas
const Olla: React.FC<{x: number; y: number; s?: number; r?: number; c?: string; tapa?: number; tapaR?: number}> = ({x, y, s = 1, r = 0, c = TOM, tapa = 0, tapaR = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <g filter="url(#cgVMet)">
      <rect x={-150} y={-90} width={40} height={24} rx={12} fill="#3A2A2A" />
      <rect x={110} y={-90} width={40} height={24} rx={12} fill="#3A2A2A" />
      <path d="M-120 -110 L120 -110 L110 40 C80 60 -80 60 -110 40 Z" fill={c} />
      <path d="M-100 -96 L-94 30" stroke="#fff" strokeWidth={10} opacity={0.3} strokeLinecap="round" />
      <g transform={`translate(0 ${-tapa * 40}) rotate(${tapaR} 0 -110)`}>
        <ellipse cx={0} cy={-112} rx={128} ry={22} fill="#D9D2C8" />
        <ellipse cx={0} cy={-124} rx={22} ry={12} fill="#3A2A2A" />
      </g>
    </g>
  </g>
);

// Receta: hoja con renglones (rotos si está arrugada)
const Receta: React.FC<{x: number; y: number; s?: number; r?: number; arrugada?: boolean; mancha?: boolean}> = ({x, y, s = 1, r = 0, arrugada = false, mancha = false}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <g filter="url(#cgVPap)">
      <path d={arrugada ? 'M-80 -110 L-20 -100 L30 -114 L84 -104 L76 -40 L88 20 L80 110 L20 100 L-40 114 L-86 104 L-78 30 L-90 -40 Z' : 'M-80 -110 L80 -110 L80 110 L-80 110 Z'} fill="#FFFBEE" />
      {[-70, -40, -10, 20, 50, 80].map((yy, i) => <path key={i} d={`M-56 ${yy} L${i % 2 ? 40 : 56} ${yy + (arrugada ? (i % 2 ? 6 : -4) : 0)}`} stroke="#9A8A7A" strokeWidth={7} strokeLinecap="round" />)}
      <circle cx={-62} cy={-70} r={7} fill={TOM} /><circle cx={-62} cy={-10} r={7} fill={TOM} /><circle cx={-62} cy={50} r={7} fill={TOM} />
      {mancha ? <path d="M20 30 C50 10 80 40 60 70 C40 90 0 80 10 54 Z" fill="#C8341E" opacity={0.75} /> : null}
    </g>
  </g>
);

// Tomate con carita
const Tomate: React.FC<{t: number; x: number; y: number; s?: number; r?: number; boca?: Boca; mx?: number; my?: number; hombros?: number}> = ({t, x, y, s = 1, r = 0, boca = 'feliz', mx = 0, my = 0, hombros = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${r + Math.sin(t * 2.4 + x) * 3}) scale(${s})`}>
    <Sombra x={0} y={6} rx={120} ry={20} />
    {hombros > 0 ? [-1, 1].map((l) => <path key={l} d={`M${l * 110} -90 Q${l * 160} ${-130 - hombros * 40} ${l * 150} ${-160 - hombros * 60}`} stroke="#B32A16" strokeWidth={18} fill="none" strokeLinecap="round" />) : null}
    <g filter="url(#cgVFru)">
      <path d="M0 -200 C80 -204 132 -150 130 -96 C128 -30 70 0 0 0 C-70 0 -128 -30 -130 -96 C-132 -150 -80 -204 0 -200 Z" fill="url(#cgTom)" />
      <path d="M-40 -186 C-30 -150 -34 -120 -44 -96 M40 -186 C30 -150 34 -120 44 -96" stroke="#C0301A" strokeWidth={6} fill="none" opacity={0.5} />
    </g>
    <path d="M0 -196 L-40 -222 L-14 -206 L-30 -240 L0 -212 L30 -240 L14 -206 L40 -222 Z" fill="#3E8A2E" />
    <rect x={-6} y={-246} width={12} height={34} rx={6} fill="#2E6A22" />
    <Cara t={t + 0.4} x={0} y={-110} s={0.45} mx={mx} my={my} boca={boca} />
  </g>
);

const Limon: React.FC<{t: number; x: number; y: number; s?: number; r?: number}> = ({t, x, y, s = 1, r = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${r + Math.sin(t * 2 + 1) * 3}) scale(${s})`}>
    <Sombra x={0} y={54} rx={100} ry={16} />
    <g filter="url(#cgVFru)">
      <path d="M-120 0 C-110 -60 -50 -80 0 -80 C50 -80 110 -60 120 0 C110 60 50 80 0 80 C-50 80 -110 60 -120 0 Z" fill="url(#cgLim)" />
      <ellipse cx={-126} cy={0} rx={14} ry={10} fill="#D6B020" /><ellipse cx={126} cy={0} rx={14} ry={10} fill="#D6B020" />
    </g>
    {Array.from({length: 12}, (_, i) => <circle key={i} cx={-80 + rnd(i, 61) * 160} cy={-50 + rnd(i, 62) * 100} r={3} fill="#C9A010" opacity={0.6} />)}
  </g>
);

// Plato con comida (guiso) y vapor
const Plato: React.FC<{t: number; x: number; y: number; s?: number; r?: number; feo?: boolean; cara?: boolean; boca?: Boca}> = ({t, x, y, s = 1, r = 0, feo = false, cara = false, boca = 'feliz'}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <Sombra x={0} y={40} rx={230} ry={30} />
    <g filter="url(#cgVMet)">
      <ellipse cx={0} cy={10} rx={220} ry={64} fill="#F4F0EA" />
      <ellipse cx={0} cy={4} rx={160} ry={42} fill="#E4DED4" />
    </g>
    <g filter="url(#cgVFru)">
      <path d={feo ? 'M-130 0 C-120 -60 -60 -40 -40 -80 C0 -50 40 -110 70 -60 C110 -70 140 -30 120 10 C60 30 -80 34 -130 0 Z' : 'M-130 0 C-120 -50 -60 -70 0 -70 C60 -70 120 -50 130 0 C70 24 -70 24 -130 0 Z'} fill="#D2632E" />
      {[[-70, -24, '#5AA040'], [-10, -46, '#F2D04A'], [50, -30, '#5AA040'], [10, -14, '#B8361E'], [-40, -6, '#F2D04A'], [80, -6, '#B8361E']].map(([a, b, cc], i) => <ellipse key={i} cx={a as number} cy={b as number} rx={feo ? 16 + i * 2 : 18} ry={feo ? 9 + (i % 3) * 4 : 11} fill={cc as string} transform={feo ? `rotate(${i * 37} ${a} ${b})` : undefined} />)}
    </g>
    <Vaho t={t} x={0} y={-60} w={160} n={5} alto={260} o={0.45} />
    {cara ? <Cara t={t + 1.1} x={0} y={-50} s={0.34} boca={boca} /> : null}
  </g>
);

// Persona estilizada de cintura para arriba tras una mesa (origen = centro de la mesa a la altura de las manos)
type Pose = 'mesa' | 'frente' | 'pulgar' | 'senala' | 'tablilla';
type PersP = {t: number; x: number; y: number; s?: number; r?: number; boca?: Boca; mx?: number; my?: number; piel?: string; pelo?: 'corto' | 'mono' | 'calvo' | 'largo'; cPelo?: string; camisa?: string; delantal?: string; ladeado?: number; pose?: Pose; hombros?: number; bigote?: boolean; cejas?: number; enMano?: React.ReactNode; bata?: boolean};
const Persona: React.FC<PersP> = ({t, x, y, s = 1, r = 0, boca = 'feliz', mx = 0, my = 0, piel = '#F2B48E', pelo = 'corto', cPelo = '#3A2418', camisa = TURQ, delantal, ladeado = 0, pose = 'mesa', hombros = 0, bigote = false, cejas = 0, enMano, bata = false}) => {
  const hb = hombros * 16, bob = Math.sin(t * 2.2 + x) * 3;
  const sD = {x: 98, y: -108 + hb}, sI = {x: -98, y: -108 + hb};
  const mI = pose === 'tablilla' ? {x: -50, y: -40} : {x: -128, y: 14};
  const cI = pose === 'tablilla' ? {x: -150, y: -10} : {x: -150, y: -40};
  const mD = pose === 'mesa' ? {x: 128, y: 14} : pose === 'frente' ? {x: 34, y: -292} : pose === 'pulgar' ? {x: 176, y: -214} : pose === 'senala' ? {x: 262, y: -246} : {x: 50, y: -40};
  const cD = pose === 'mesa' ? {x: 150, y: -40} : pose === 'frente' ? {x: 210, y: -190} : pose === 'pulgar' ? {x: 210, y: -60} : pose === 'senala' ? {x: 210, y: -150} : {x: 150, y: -10};
  const brazo = bata ? '#F4F6F6' : camisa;
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
      <g transform={`translate(0 ${bob})`}>
        <g filter="url(#cgVPer)">
          <path d={`M-140 60 L-128 ${-70 + hb} C-118 ${-116 + hb} -64 ${-128 + hb} 0 ${-128 + hb} C64 ${-128 + hb} 118 ${-116 + hb} 128 ${-70 + hb} L140 60 Z`} fill={bata ? '#F4F6F6' : camisa} />
          {bata ? <path d={`M-30 ${-124 + hb} L0 ${-60 + hb} L30 ${-124 + hb}`} stroke="#C9D2D4" strokeWidth={8} fill="none" /> : null}
          {delantal ? <g transform={`rotate(${ladeado} 0 -100)`}><path d={`M-70 ${-104 + hb} L70 ${-104 + hb} L88 60 L-88 60 Z`} fill={delantal} /><path d={`M-60 ${-104 + hb} L-40 -150 M60 ${-104 + hb} L40 -150`} stroke={delantal} strokeWidth={10} /></g> : null}
          <path d={`M${sI.x} ${sI.y} Q${cI.x} ${cI.y} ${mI.x} ${mI.y}`} stroke={brazo} strokeWidth={42} fill="none" strokeLinecap="round" />
          <circle cx={mI.x} cy={mI.y} r={26} fill={piel} />
          <rect x={-26} y={-168} width={52} height={50} rx={14} fill={piel} />
          <circle cx={0} cy={-220} r={90} fill="url(#cgPiel)" />
          {[-1, 1].map((l) => <ellipse key={l} cx={l * 88} cy={-212} rx={16} ry={22} fill={piel} />)}
          {pelo === 'corto' ? <path d="M-92 -226 C-100 -320 100 -330 92 -226 C70 -270 20 -280 -10 -264 C-40 -280 -80 -262 -92 -226 Z" fill={cPelo} /> : null}
          {pelo === 'largo' ? <path d="M-96 -200 C-110 -330 110 -330 96 -200 L100 -110 L70 -120 L72 -230 C40 -270 -40 -270 -72 -230 L-70 -120 L-100 -110 Z" fill={cPelo} /> : null}
          {pelo === 'mono' ? <g><path d="M-92 -222 C-96 -316 96 -316 92 -222 C70 -264 -70 -264 -92 -222 Z" fill={cPelo} /><circle cx={0} cy={-318} r={42} fill={cPelo} /></g> : null}
          {pelo === 'calvo' ? <path d="M-92 -210 C-96 -246 -80 -262 -70 -246 L-76 -200 Z M92 -210 C96 -246 80 -262 70 -246 L76 -200 Z" fill={cPelo} /> : null}
        </g>
        <Cara t={t + x * 0.002} x={0} y={-226} s={0.36} mx={mx} my={my} boca={boca} sep={74} />
        {cejas !== 0 ? [-1, 1].map((l) => <path key={l} d={`M${l * 14} ${-258 - cejas * 8} L${l * 42} ${-258 + cejas * 4}`} stroke="#2A1A12" strokeWidth={7} strokeLinecap="round" />) : null}
        {bigote ? <path d="M-34 -190 C-20 -204 -6 -200 0 -192 C6 -200 20 -204 34 -190 C20 -184 6 -186 0 -188 C-6 -186 -20 -184 -34 -190 Z" fill="#E8E4DC" /> : null}
        <g filter="url(#cgVPer)">
          <path d={`M${sD.x} ${sD.y} Q${cD.x} ${cD.y} ${mD.x} ${mD.y}`} stroke={brazo} strokeWidth={42} fill="none" strokeLinecap="round" />
          <circle cx={mD.x} cy={mD.y} r={26} fill={piel} />
          {pose === 'pulgar' ? <rect x={mD.x - 9} y={mD.y - 56} width={18} height={40} rx={9} fill={piel} /> : null}
          {pose === 'senala' ? <rect x={mD.x + 10} y={mD.y - 9} width={46} height={18} rx={9} fill={piel} /> : null}
        </g>
        {enMano ? <g transform={`translate(${mD.x} ${mD.y})`}>{enMano}</g> : null}
      </g>
    </g>
  );
};

// Calendario de pared con hoja que se arranca
const Calendario: React.FC<{x: number; y: number; s?: number; r?: number; texto: string; arranca?: number; sub?: string}> = ({x, y, s = 1, r = 0, texto, arranca = 0, sub = 'AÑO'}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <g filter="url(#cgVPap)">
      <rect x={-130} y={-150} width={260} height={300} rx={18} fill="#FFFBEE" />
      <rect x={-130} y={-150} width={260} height={80} rx={18} fill={TOM} />
      <rect x={-130} y={-96} width={260} height={26} fill={TOM} />
    </g>
    {[-60, 0, 60].map((xx) => <rect key={xx} x={xx - 7} y={-170} width={14} height={40} rx={7} fill="#5A4A4A" />)}
    <Txt x={0} y={-96} s={46} c="#fff">{sub}</Txt>
    <Txt x={0} y={90} s={150} c={TIN}>{texto}</Txt>
    {arranca > 0 && arranca < 1 ? (
      <g transform={`translate(${arranca * 360} ${-arranca * 220}) rotate(${arranca * 70} 0 -70)`} opacity={1 - arranca}>
        <rect x={-130} y={-70} width={260} height={220} fill="#FFFBEE" stroke="#E0D6C0" strokeWidth={4} />
      </g>
    ) : null}
  </g>
);

// Mapa de Japón (islas principales)
const JAPON = [
  'M180 -300 C200 -330 230 -350 270 -360 C300 -392 332 -382 342 -350 C362 -330 342 -298 302 -300 C272 -280 242 -270 222 -280 C202 -270 180 -285 180 -300 Z',
  'M-305 165 C-250 195 -160 200 -100 180 C-60 200 -20 205 20 190 C60 200 100 180 125 150 C150 120 150 80 170 30 C185 -20 195 -100 210 -170 C215 -210 210 -240 195 -258 C175 -250 160 -230 160 -200 C150 -140 130 -80 100 -20 C80 10 60 20 50 0 C30 -10 20 20 40 50 C0 90 -80 110 -160 125 C-230 135 -280 140 -305 165 Z',
  'M-190 205 C-150 200 -100 200 -70 210 C-80 235 -140 245 -185 235 C-200 225 -200 212 -190 205 Z',
  'M-320 185 C-290 180 -270 200 -275 240 C-280 280 -300 310 -320 305 C-345 290 -350 240 -340 210 C-335 195 -330 188 -320 185 Z',
];

// Mayor diminuto (para el mar de gente): cabeza, cuerpo y bastón
const Mini: React.FC<{x: number; y: number; s?: number; c?: string; pelo?: string; baston?: boolean}> = ({x, y, s = 1, c = TURQ, pelo = '#E8E4DC', baston = false}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-16 0 L-14 -30 C-14 -40 14 -40 14 -30 L16 0 Z" fill={c} />
    <circle cx={0} cy={-50} r={14} fill="#F2B48E" />
    <path d="M-14 -54 C-14 -70 14 -70 14 -54 C6 -62 -6 -62 -14 -54 Z" fill={pelo} />
    {baston ? <path d="M20 0 L20 -36 Q20 -44 12 -44" stroke="#7A4A22" strokeWidth={4} fill="none" /> : null}
  </g>
);

// Balanza de feria (brazo que gira ang grados; platos a ±L)
const Balanza: React.FC<{x: number; y: number; s?: number; ang: number; izq?: React.ReactNode; der?: React.ReactNode; L?: number}> = ({x, y, s = 1, ang, izq, der, L = 300}) => {
  const a = (ang * Math.PI) / 180;
  const pI = {x: -Math.cos(a) * L, y: -Math.sin(a) * L}, pD = {x: Math.cos(a) * L, y: Math.sin(a) * L};
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <g filter="url(#cgVMet)">
        <path d="M-90 520 L90 520 L40 470 L-40 470 Z" fill="#8A5A2A" />
        <rect x={-16} y={0} width={32} height={480} fill="#C9A24A" />
        <path d={`M${pI.x} ${pI.y} L${pD.x} ${pD.y}`} stroke="#E0B850" strokeWidth={22} strokeLinecap="round" />
        <circle r={30} fill={MOST} />
      </g>
      {[pI, pD].map((p, i) => (
        <g key={i} transform={`translate(${p.x} ${p.y})`}>
          <path d="M0 0 L-110 200 M0 0 L110 200" stroke="#9A7A3A" strokeWidth={6} />
          <g filter="url(#cgVMet)"><path d="M-140 200 L140 200 C120 250 -120 250 -140 200 Z" fill="#E0B850" /></g>
          <g transform="translate(0 200)">{i === 0 ? izq : der}</g>
        </g>
      ))}
    </g>
  );
};

// Bolsa de comida a domicilio
const Bolsa: React.FC<{x: number; y: number; s?: number; r?: number}> = ({x, y, s = 1, r = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <Sombra x={0} y={4} rx={110} ry={16} />
    <g filter="url(#cgVPap)">
      <path d="M-90 0 L-80 -200 L80 -200 L90 0 Z" fill="#C9935A" />
      <path d="M-80 -200 L-60 -230 L60 -230 L80 -200 Z" fill="#B07A44" />
      <path d="M-40 -200 C-40 -270 40 -270 40 -200" stroke="#8A5A2A" strokeWidth={10} fill="none" />
    </g>
    <circle cx={0} cy={-100} r={40} fill={TOM} />
    <path d="M-18 -112 L18 -112 L12 -84 L-12 -84 Z M-22 -112 h44" stroke="#fff" strokeWidth={6} fill="none" strokeLinejoin="round" />
  </g>
);

// Libro de recetas abierto
const Libro: React.FC<{x: number; y: number; s?: number; r?: number; cierra?: number; mancha?: boolean; tachado?: number}> = ({x, y, s = 1, r = 0, cierra = 0, mancha = true, tachado = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <Sombra x={0} y={20} rx={300} ry={30} />
    <g filter="url(#cgVPap)">
      <path d="M-290 0 L-280 -330 L0 -300 L280 -330 L290 0 L0 20 Z" fill="#7A2E3A" />
      <path d="M-270 -12 L-262 -310 L-4 -284 L-4 4 Z" fill="#FFF8E8" />
      <g transform={`translate(0 0) scale(${1 - cierra * 2} 1)`}><path d="M4 4 L4 -284 L262 -310 L270 -12 Z" fill="#FFF4E0" /></g>
    </g>
    {cierra < 0.5 ? <g>
      {[-250, -210, -170, -130, -90].map((yy, i) => <path key={i} d={`M-230 ${yy + 30} L-40 ${yy + 44}`} stroke="#A89480" strokeWidth={8} strokeLinecap="round" />)}
      {[-250, -210, -170, -130, -90].map((yy, i) => <path key={`d${i}`} d={`M40 ${yy + 44} L${i % 2 ? 200 : 230} ${yy + 30}`} stroke="#A89480" strokeWidth={8} strokeLinecap="round" />)}
      {mancha ? <path d="M-170 -60 C-120 -100 -60 -70 -80 -30 C-100 0 -180 -10 -170 -60 Z" fill="#C8341E" opacity={0.7} /> : null}
      {mancha ? <circle cx={150} cy={-80} r={22} fill="#C8341E" opacity={0.6} /> : null}
      {tachado > 0 ? <path d={`M30 -250 L${30 + 220 * tachado} ${-250 + 200 * tachado}`} stroke={TOM} strokeWidth={14} strokeLinecap="round" /> : null}
      {tachado > 0 ? <path d={`M250 -250 L${250 - 220 * tachado} ${-250 + 200 * tachado}`} stroke={TOM} strokeWidth={14} strokeLinecap="round" /> : null}
    </g> : null}
  </g>
);

// ═════════════════ SALAS de la cabeza-casa de muñecas (origen arriba-izquierda, w × h) ═════════════════
const Suelo: React.FC<{w: number; h: number}> = ({w, h}) => (
  <g>
    <rect x={0} y={h - 40} width={w} height={40} fill="url(#cgMadera)" />
    {[0.2, 0.45, 0.7, 0.9].map((q, i) => <line key={i} x1={w * q} y1={h - 40} x2={w * q - 10} y2={h} stroke="#7A4A22" strokeWidth={3} opacity={0.5} />)}
  </g>
);
const SalaPlanear: React.FC<{w: number; h: number; t: number; check?: number; luz?: number}> = ({w, h, t, check = 0, luz = 0}) => (
  <g>
    <rect width={w} height={h} fill="#F2CF7E" />
    <rect width={w} height={h} fill="#5A3A10" opacity={0.35 * (1 - luz)} />
    <g transform={`translate(${w * 0.12} ${h * 0.2})`}>
      <rect width={w * 0.56} height={h * 0.5} rx={10} fill="url(#cgPizarra)" stroke="#8A5A2A" strokeWidth={10} />
      {[0, 1, 2].map((i) => (
        <g key={i} transform={`translate(26 ${30 + i * h * 0.13})`}>
          <rect width={30} height={30} rx={5} fill="none" stroke="#F4F0E0" strokeWidth={5} />
          {check > i ? <path d={`M4 14 L14 26 L${4 + 30 * Math.min(1, check - i)} ${4 - 6 * Math.min(1, check - i)}`} stroke={MOST} strokeWidth={7} fill="none" strokeLinecap="round" strokeLinejoin="round" /> : null}
          <path d={`M44 15 L${w * 0.4} 15`} stroke="#F4F0E0" strokeWidth={6} strokeLinecap="round" opacity={0.8} />
        </g>
      ))}
    </g>
    <g transform={`translate(${w * 0.82} ${h * 0.34})`}>
      <rect x={-42} y={-50} width={84} height={100} rx={8} fill="#FFFBEE" /><rect x={-42} y={-50} width={84} height={26} rx={8} fill={TOM} />
      {[0, 1, 2, 3, 4, 5].map((i) => <rect key={i} x={-32 + (i % 3) * 24} y={-14 + Math.floor(i / 3) * 24} width={16} height={16} rx={3} fill="#C9BFA8" />)}
    </g>
    <Suelo w={w} h={h} />
  </g>
);
const SalaRecordar: React.FC<{w: number; h: number; t: number; abre?: number; luz?: number}> = ({w, h, t, abre = 0, luz = 0}) => (
  <g>
    <rect width={w} height={h} fill="#8FD3C8" />
    <rect width={w} height={h} fill="#0A3A3A" opacity={0.35 * (1 - luz)} />
    {[0.42, 0.74].map((q, k) => (
      <g key={k}>
        <rect x={w * 0.08} y={h * q} width={w * 0.84} height={18} rx={6} fill="url(#cgMadera)" />
        {[0, 1, 2].map((i) => {
          const n = k * 3 + i + 1, es2 = n === 2, xx = w * 0.14 + i * w * 0.27, bw = w * 0.2;
          return (
            <g key={i} transform={`translate(${xx} ${h * q})`}>
              {es2 && abre > 0 ? <g transform={`translate(${bw / 2} ${-bw * 0.5 - abre * 70})`}><rect x={-26} y={-30} width={52} height={60} rx={4} fill="#FFFBEE" transform={`rotate(${abre * 12})`} /><path d="M-14 -12 h28 M-14 0 h28 M-14 12 h20" stroke="#9A8A7A" strokeWidth={4} transform={`rotate(${abre * 12})`} /></g> : null}
              <rect x={0} y={-bw * 0.8} width={bw} height={bw * 0.8} rx={6} fill={[MOST, TOM, LILA][i]} />
              <g transform={`translate(0 ${-bw * 0.8}) rotate(${es2 ? -abre * 100 : 0})`}><rect x={0} y={-12} width={bw} height={14} rx={4} fill={['#C98A12', '#A8301E', '#7E4BA6'][i]} /></g>
              <text x={bw / 2} y={-bw * 0.22} textAnchor="middle" fontSize={bw * 0.5} fontWeight={900} fill="#fff" fontFamily="sans-serif">{n <= 3 ? n : ''}</text>
            </g>
          );
        })}
      </g>
    ))}
    <Suelo w={w} h={h} />
  </g>
);
const SalaVigilar: React.FC<{w: number; h: number; t: number; silba?: number; luz?: number}> = ({w, h, t, silba = 0, luz = 0}) => {
  const tb = Math.sin(t * 30) * 6 * silba;
  return (
    <g>
      <rect width={w} height={h} fill="#F4B29C" />
      {Array.from({length: 8}, (_, i) => <line key={i} x1={0} x2={w} y1={(i * h) / 8} y2={(i * h) / 8} stroke="#fff" strokeWidth={3} opacity={0.35} />)}
      {Array.from({length: 8}, (_, i) => <line key={`v${i}`} y1={0} y2={h * 0.66} x1={(i * w) / 7} x2={(i * w) / 7} stroke="#fff" strokeWidth={3} opacity={0.35} />)}
      <rect width={w} height={h} fill="#4A1A10" opacity={0.35 * (1 - luz)} />
      <rect x={0} y={h * 0.66} width={w} height={h * 0.34} fill="#3A3640" />
      <rect x={0} y={h * 0.66} width={w} height={14} fill="#6A6670" />
      {[0, 1, 2].map((i) => {
        const cx = w * (0.18 + i * 0.32), cy = h * 0.66;
        return (
          <g key={i}>
            <ellipse cx={cx} cy={cy + 2} rx={w * 0.12} ry={8} fill="#FF6A1A" opacity={0.5 + 0.3 * Math.sin(t * 9 + i)} />
            {i === 0 ? <Olla x={cx} y={cy - 8} s={w * 0.0011} c={TURQ} tapa={silba * (0.4 + 0.3 * Math.sin(t * 20))} tapaR={tb} /> : null}
            {i === 1 ? <Sarten x={cx - 10} y={cy - 6} s={w * 0.0012} r={tb * 0.5} /> : null}
            {i === 2 ? <g transform={`translate(${cx} ${cy - 8}) scale(${w * 0.0011})`}><path d="M-90 -120 L90 -120 L80 0 L-80 0 Z" fill="#E8E2D6" /><rect x={90} y={-100} width={120} height={22} rx={10} fill="#3A2A2A" /><path d={`M-92 -120 C-60 ${-150 - silba * 60} 60 ${-150 - silba * 60} 92 -120 Z`} fill="#FFFDF6" /></g> : null}
            <Vaho t={t + i} x={cx} y={cy - w * 0.16} w={w * 0.12} n={4} alto={h * 0.4 + silba * 80} o={0.35 + silba * 0.3} />
          </g>
        );
      })}
    </g>
  );
};
const SalaCocina: React.FC<{w: number; h: number; t: number; luz?: number}> = ({w, h, t, luz = 1}) => (
  <g>
    <rect width={w} height={h} fill="#FBE6C6" />
    <g transform={`translate(${w * 0.62} ${h * 0.12})`}>
      <rect width={w * 0.3} height={h * 0.3} rx={8} fill="#BFE8F0" stroke="#FFFFFF" strokeWidth={10} />
      <path d={`M${w * 0.15} 0 V${h * 0.3} M0 ${h * 0.15} H${w * 0.3}`} stroke="#fff" strokeWidth={6} />
    </g>
    <rect x={0} y={h * 0.6} width={w} height={h * 0.4} fill="#C98A5A" />
    <rect x={0} y={h * 0.6} width={w} height={16} fill="#E8B07A" />
    <rect width={w} height={h} fill="#4A2A10" opacity={0.3 * (1 - luz)} />
  </g>
);

// Cabeza de perfil (mira a la izquierda) cortada como casa de muñecas. Origen = centro del cráneo.
const CABEZA = 'M140 540 C140 430 280 390 350 270 C480 60 450 -310 230 -440 C40 -550 -270 -530 -390 -360 C-460 -260 -450 -170 -440 -100 C-450 -60 -510 0 -540 50 L-480 92 C-482 122 -492 140 -478 160 C-500 182 -480 202 -466 222 C-466 284 -426 324 -340 324 C-280 324 -240 344 -224 424 L-224 540 Z';
const Cabeza: React.FC<{t: number; x: number; y: number; s?: number; luces?: number[]; check?: number; abre?: number; silba?: number; children?: React.ReactNode}> = ({t, x, y, s = 1, luces = [0, 0, 0], check = 0, abre = 0, silba = 0, children}) => {
  const W1 = 380, W2 = 400, H = 360;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx={-40} cy={-40} rx={720} ry={700} fill="url(#cgHalo)" opacity={0.55} />
      <g filter="url(#cgVCab)"><path d={CABEZA} fill="url(#cgCab)" /></g>
      <clipPath id="cgClipCab"><path d={CABEZA} transform="translate(-20 6) scale(0.9)" /></clipPath>
      <g clipPath="url(#cgClipCab)">
        <rect x={-600} y={-600} width={1200} height={1200} fill="#3E1E58" />
        <g transform="translate(-400 -470)"><SalaPlanear w={W1} h={H} t={t} check={check} luz={luces[0]} /></g>
        <g transform="translate(-20 -470)"><SalaRecordar w={W2} h={H} t={t} abre={abre} luz={luces[1]} /></g>
        <g transform="translate(-400 -110)"><SalaVigilar w={W1} h={400} t={t} silba={silba} luz={luces[2]} /></g>
        <g transform="translate(-20 -110)"><SalaCocina w={W2} h={400} t={t} /></g>
        <rect x={-600} y={290} width={1200} height={300} fill="#4A2466" />
        {[0, 1, 2, 3].map((i) => <path key={i} d={`M${-180 + i * 40} 290 C${-170 + i * 40} 380 ${-120 + i * 30} 440 ${-110 + i * 30} 600`} stroke={['#F6ADD8', MOST, TURQ, '#F6ADD8'][i]} strokeWidth={14} fill="none" opacity={0.7} />)}
        <rect x={-600} y={-124} width={1200} height={22} fill="#6E3D8E" />
        <rect x={-600} y={276} width={1200} height={22} fill="#6E3D8E" />
        <rect x={-32} y={-600} width={20} height={900} fill="#6E3D8E" />
        {children}
        {[[-210, -470, 0], [190, -470, 1], [-210, -110, 2]].map(([bx, by, i]) => <Bombilla key={i} x={bx} y={by + 70} s={0.8} on={luces[i]} cable={50} r={Math.sin(t * 2 + i) * 4} />)}
      </g>
    </g>
  );
};

// ═════════════════════════ FONDOS ═════════════════════════
const Motas: React.FC<{t: number; n?: number; x0?: number; x1?: number; y0?: number; y1?: number; c?: string; o?: number}> = ({t, n = 14, x0 = 0, x1 = 1080, y0 = 500, y1 = 1500, c = '#FFE7A8', o = 0.35}) => (
  <g>{Array.from({length: n}, (_, i) => <circle key={i} cx={x0 + rnd(i, 71) * (x1 - x0) + Math.sin(t * 0.8 + i) * 24} cy={y0 + (((rnd(i, 72) * (y1 - y0) - t * (16 + rnd(i, 73) * 20)) % (y1 - y0)) + (y1 - y0)) % (y1 - y0)} r={3 + rnd(i, 74) * 5} fill={c} opacity={o} />)}</g>
);

// e0 · cocina turquesa con ventana y mantel de cuadros
const BgCocinaT: React.FC<{t: number}> = ({t}) => (
  <g>
    <rect x={-300} y={-300} width={1700} height={2600} fill="url(#cgTeal)" />
    <g opacity={0.22}>{Array.from({length: 9}, (_, i) => <line key={i} x1={-300} x2={1400} y1={900 + i * 70} y2={900 + i * 70} stroke="#BFF2EA" strokeWidth={3} />)}{Array.from({length: 18}, (_, i) => <line key={`v${i}`} x1={-60 + i * 70} x2={-60 + i * 70} y1={900} y2={1530} stroke="#BFF2EA" strokeWidth={3} />)}</g>
    <g filter="url(#b8)">
      <rect x={760} y={480} width={300} height={380} rx={20} fill="#FFE3A0" />
      <path d="M910 480 V860 M760 670 H1060" stroke="#2E6A66" strokeWidth={16} />
      {[0, 1, 2].map((i) => <rect key={i} x={-40 + i * 110} y={720 - i * 20} width={80} height={120 + i * 20} rx={18} fill={['#E5482F', '#F2B636', '#B77FD0'][i]} opacity={0.55} />)}
      <rect x={-80} y={850} width={420} height={20} fill="#5A3A20" opacity={0.6} />
    </g>
    <path d={`M760 520 L1060 500 L${300 + Math.sin(t * 0.5) * 10} 1560 L-200 1560 Z`} fill="url(#cgRayo)" opacity={0.5} />
    <Motas t={t} x0={200} x1={1000} y0={600} y1={1400} />
    <rect x={-300} y={1440} width={1700} height={700} fill="#FFF3DE" />
    <g opacity={0.55}>{Array.from({length: 14}, (_, i) => <rect key={i} x={-300 + i * 140} y={1440} width={70} height={700} fill={TOM} />)}{Array.from({length: 6}, (_, i) => <rect key={`h${i}`} x={-300} y={1440 + i * 120} width={1700} height={60} fill={TOM} opacity={0.6} />)}</g>
    <rect x={-300} y={1430} width={1700} height={26} fill="#fff" opacity={0.5} filter="url(#b8)" />
  </g>
);

// e1 · mesa de madera vista desde arriba con té
const BgMesa: React.FC<{t: number}> = ({t}) => (
  <g>
    <rect x={-300} y={-300} width={1700} height={2600} fill="#8A5230" />
    {Array.from({length: 8}, (_, i) => <rect key={i} x={-300 + i * 220} y={-300} width={214} height={2600} fill="url(#cgMadera)" opacity={0.85} />)}
    <rect x={-300} y={-300} width={1700} height={2600} fill="#fff" filter="url(#madera)" opacity={0.45} />
    <ellipse cx={540} cy={1000} rx={700} ry={800} fill="url(#cgHalo)" opacity={0.5} />
    <rect x={-300} y={-300} width={1700} height={800} fill="#1A0A04" opacity={0.45} />
  </g>
);
const Te: React.FC<{t: number; x: number; y: number; s?: number}> = ({t, x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={12} cy={16} rx={130} ry={130} fill="#2A1408" opacity={0.35} />
    <g filter="url(#cgVMet)"><circle r={124} fill="#F2EEE4" /><circle r={96} fill="#2E8A6A" /></g>
    <circle r={96} fill="#7ACB8A" opacity={0.55} />
    <ellipse cx={-30} cy={-30} rx={30} ry={12} fill="#fff" opacity={0.4} transform="rotate(-30)" />
    <Vaho t={t} x={0} y={-20} w={80} n={4} alto={200} o={0.35} />
  </g>
);

// e2 · cocina al amanecer
const BgAmanecer: React.FC<{t: number}> = ({t}) => (
  <g>
    <rect x={-300} y={-300} width={1700} height={2600} fill="url(#cgParedA)" />
    <g transform="translate(540 820)">
      <rect x={-330} y={-300} width={660} height={500} rx={24} fill="url(#cgAmanecer)" />
      <circle cx={80} cy={170} r={120} fill="#FFE9A0" opacity={0.95} />
      <path d="M-330 200 L-200 60 L-80 160 L40 40 L180 170 L330 80 L330 200 Z" fill="#5A3A6A" opacity={0.8} />
      <path d="M0 -300 V200 M-330 -50 H330" stroke="#FFF3DE" strokeWidth={18} />
      <rect x={-330} y={-300} width={660} height={500} rx={24} fill="none" stroke="#FFF3DE" strokeWidth={24} />
      <path d={`M-380 -340 C-340 -100 ${-370 + Math.sin(t * 1.4) * 16} 100 -330 230 L-420 230 L-420 -340 Z`} fill={TOM} opacity={0.9} />
      <path d={`M380 -340 C340 -100 ${370 + Math.sin(t * 1.3 + 1) * 16} 100 330 230 L420 230 L420 -340 Z`} fill={TOM} opacity={0.9} />
    </g>
    <path d={`M200 600 L880 600 L1300 1560 L-200 1560 Z`} fill="url(#cgRayo)" opacity={0.35} />
    <Motas t={t} y0={600} y1={1300} />
    <rect x={-300} y={1400} width={1700} height={900} fill="url(#cgMadera)" />
    <rect x={-300} y={1400} width={1700} height={900} fill="#fff" filter="url(#madera)" opacity={0.4} />
    <rect x={-300} y={1390} width={1700} height={22} fill="#FFE9C4" opacity={0.6} />
  </g>
);

// e3 · feria de noche con toldo y guirnalda
const BgFeria: React.FC<{t: number}> = ({t}) => (
  <g>
    <rect x={-300} y={-300} width={1700} height={2600} fill="url(#cgFeria)" />
    {Array.from({length: 20}, (_, i) => <circle key={i} cx={rnd(i, 81) * 1080} cy={150 + rnd(i, 82) * 300} r={2 + rnd(i, 83) * 3} fill="#fff" opacity={0.5} />)}
    <g filter="url(#b8)">{Array.from({length: 6}, (_, i) => <rect key={i} x={-60 + i * 200} y={1000 - rnd(i, 84) * 200} width={150} height={600} fill="#0A2236" opacity={0.7} />)}</g>
    {[0, 1].map((k) => <g key={k}>
      <path d={`M-100 ${560 + k * 60} Q540 ${720 + k * 60 + Math.sin(t * 1.5) * 10} 1180 ${560 + k * 60}`} stroke="#2A2A2A" strokeWidth={4} fill="none" />
      {Array.from({length: 12}, (_, i) => { const u = i / 11, xx = lerp(-100, 1180, u), yy = 560 + k * 60 + 2 * u * (1 - u) * (160 + Math.sin(t * 1.5) * 10); return <g key={i}><circle cx={xx} cy={yy + 16} r={30} fill="url(#cgBomb)" opacity={0.7} /><circle cx={xx} cy={yy + 14} r={10} fill={['#FFE680', '#FF9A7A', '#9FF2E2'][(i + k) % 3]} /></g>; })}
    </g>)}
    <rect x={-300} y={1380} width={1700} height={800} fill="url(#cgMadera)" />
    <rect x={-300} y={1380} width={1700} height={800} fill="#fff" filter="url(#madera)" opacity={0.4} />
    <rect x={-300} y={1370} width={1700} height={24} fill="#FFD89A" opacity={0.6} />
  </g>
);
const Toldo: React.FC<{t: number; y?: number}> = ({t, y = 440}) => (
  <g>
    {Array.from({length: 10}, (_, i) => <path key={i} d={`M${-40 + i * 120} ${y} h120 v90 q-60 ${40 + Math.sin(t * 2 + i) * 6} -120 0 Z`} fill={i % 2 ? CREMA : TOM} />)}
    <rect x={-60} y={y - 30} width={1200} height={34} fill="#8A2A1A" />
  </g>
);

// Interior de la cabeza: pared lila con papel de bombillitas y suelo de madera
const BgSala: React.FC<{t: number; suelo?: number}> = ({t, suelo = 1380}) => (
  <g>
    <rect x={-300} y={-300} width={1700} height={2600} fill="url(#cgSala)" />
    {Array.from({length: 40}, (_, i) => { const col = i % 8, fila = Math.floor(i / 8); return <g key={i} transform={`translate(${-20 + col * 150 + (fila % 2) * 75} ${560 + fila * 170})`} opacity={0.12}><circle r={22} fill="#FFE7A8" /><rect x={-9} y={20} width={18} height={14} fill="#FFE7A8" /></g>; })}
    <ellipse cx={540} cy={900} rx={600} ry={520} fill="url(#cgHalo)" opacity={0.45} />
    <Motas t={t} c="#F6CFF0" o={0.3} />
    <rect x={-300} y={suelo} width={1700} height={900} fill="url(#cgMadera)" />
    <rect x={-300} y={suelo} width={1700} height={900} fill="#fff" filter="url(#madera)" opacity={0.4} />
    <rect x={-300} y={suelo - 10} width={1700} height={22} fill="#6E3D8E" />
  </g>
);

// e6 · consulta turquesa con pizarra blanca
const BgConsulta: React.FC<{t: number}> = ({t}) => (
  <g>
    <rect x={-300} y={-300} width={1700} height={2600} fill="url(#cgTeal)" />
    <g filter="url(#b8)">
      {[0, 1, 2, 3].map((i) => <rect key={i} x={40 + i * 70} y={1080 - i * 30} width={50} height={200 + i * 30} rx={6} fill={['#E5482F', '#F2B636', '#FFF3DE', '#B77FD0'][i]} opacity={0.4} />)}
      <rect x={20} y={1290} width={320} height={16} fill="#5A3A20" opacity={0.5} />
    </g>
    <path d={`M1100 400 L1300 400 L${400 + Math.sin(t * 0.6) * 10} 1560 L100 1560 Z`} fill="url(#cgRayo)" opacity={0.4} />
    <Motas t={t} />
    <rect x={-300} y={1420} width={1700} height={700} fill="#E8D8BC" />
    <rect x={-300} y={1410} width={1700} height={22} fill="#fff" opacity={0.5} />
  </g>
);

// e7 · encimera terracota
const BgEncimera: React.FC<{t: number}> = ({t}) => (
  <g>
    <rect x={-300} y={-300} width={1700} height={2600} fill="url(#cgTerra)" />
    <g opacity={0.25}>{Array.from({length: 11}, (_, i) => <line key={i} x1={-300} x2={1400} y1={800 + i * 60} y2={800 + i * 60} stroke="#FFE0C8" strokeWidth={3} />)}{Array.from({length: 22}, (_, i) => <line key={`v${i}`} x1={i * 60 - (i % 2) * 0} x2={i * 60} y1={800} y2={1400} stroke="#FFE0C8" strokeWidth={3} />)}</g>
    <g filter="url(#b8)"><rect x={60} y={500} width={280} height={320} rx={18} fill="#FFE9B0" /><path d="M200 500 V820 M60 660 H340" stroke="#7A3420" strokeWidth={14} /></g>
    <path d={`M60 520 L340 500 L${1200 + Math.sin(t * 0.5) * 10} 1560 L600 1560 Z`} fill="url(#cgRayo)" opacity={0.45} />
    <Motas t={t} />
    <rect x={-300} y={1360} width={1700} height={800} fill="#F2E6D0" />
    <rect x={-300} y={1360} width={1700} height={800} fill="#fff" filter="url(#madera)" opacity={0.2} />
    <rect x={-300} y={1350} width={1700} height={24} fill="#fff" opacity={0.6} />
  </g>
);

// e8 · salón al atardecer con sofá
const BgSofa: React.FC<{t: number}> = ({t}) => (
  <g>
    <rect x={-300} y={-300} width={1700} height={2600} fill="url(#cgOcaso)" />
    <g filter="url(#b8)">
      <rect x={640} y={500} width={380} height={460} rx={20} fill="#FFB46A" opacity={0.85} />
      <circle cx={830} cy={860} r={90} fill="#FFE3A0" />
      <path d="M830 500 V960 M640 730 H1020" stroke="#4A2050" strokeWidth={14} />
      <path d="M120 600 L200 600 L230 700 L90 700 Z" fill="#F2B636" opacity={0.8} /><rect x={154} y={700} width={8} height={300} fill="#3A2030" />
    </g>
    <circle cx={160} cy={660} r={140} fill="url(#cgHalo)" opacity={0.6} />
    <Motas t={t} c="#FFD8A0" />
    <path d="M-200 1200 C-200 1100 1300 1100 1300 1200 L1300 2100 L-200 2100 Z" fill="#8E58B4" />
    <path d="M-200 1250 C200 1220 900 1220 1300 1250" stroke="#B77FD0" strokeWidth={30} fill="none" />
  </g>
);

// e9-e11 · la cocina de la persona: modo 'noche' (cálida de lámpara), 'fria' (problema), 'sol' (alivio)
const BgCasa: React.FC<{t: number; modo: 'noche' | 'fria' | 'sol'}> = ({t, modo}) => {
  const pared = modo === 'fria' ? ['#0A1426', '#1E3050', '#3A5272'] : modo === 'sol' ? ['#3A5A4A', '#8FC7A8', '#F6E2B0'] : ['#1A1030', '#4A2E5A', '#9A6A6A'];
  const cielo = modo === 'sol' ? '#9FE0F2' : '#16264A';
  return (
    <g>
      <linearGradient id={`cgCasa${modo}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={pared[0]} /><stop offset="0.5" stopColor={pared[1]} /><stop offset="1" stopColor={pared[2]} /></linearGradient>
      <rect x={-300} y={-300} width={1700} height={2600} fill={`url(#cgCasa${modo})`} />
      <g filter="url(#b8)">
        <rect x={80} y={560} width={360} height={420} rx={16} fill={cielo} />
        {modo !== 'sol' ? <g><circle cx={360} cy={650} r={40} fill="#F4F0D8" />{[0, 1, 2, 3, 4].map((i) => <circle key={i} cx={120 + rnd(i, 91) * 280} cy={600 + rnd(i, 92) * 300} r={4} fill="#fff" />)}</g> : <circle cx={340} cy={680} r={80} fill="#FFF2B0" />}
        <path d="M260 560 V980 M80 770 H440" stroke={modo === 'sol' ? '#FFF3DE' : '#2A2A40'} strokeWidth={16} />
        <rect x={600} y={480} width={520} height={240} rx={10} fill={modo === 'fria' ? '#2A3A50' : modo === 'sol' ? '#E8D2A8' : '#5A3A4A'} />
        {[0, 1].map((i) => <rect key={i} x={620 + i * 260} y={500} width={240} height={200} rx={8} fill="#000" opacity={0.12} />)}
      </g>
      {modo === 'sol' ? <path d={`M80 560 L440 560 L${1300 + Math.sin(t * 0.5) * 10} 1560 L500 1560 Z`} fill="url(#cgRayo)" opacity={0.55} /> : null}
      {modo === 'noche' ? <g><line x1={780} y1={300} x2={780} y2={520} stroke="#1A1018" strokeWidth={6} /><path d="M700 520 L860 520 L820 470 L740 470 Z" fill={MOST} /><ellipse cx={780} cy={560} rx={260} ry={180} fill="url(#cgHalo)" opacity={0.8} /></g> : null}
      {modo === 'fria' ? <rect x={-300} y={-300} width={1700} height={2600} fill="#2A4A8A" opacity={0.15} /> : null}
      <Motas t={t} c={modo === 'fria' ? '#BFD8FF' : '#FFE7A8'} o={0.25} />
      <rect x={-300} y={1330} width={1700} height={800} fill={modo === 'fria' ? '#5A6A7A' : 'url(#cgMadera)'} />
      <rect x={-300} y={1330} width={1700} height={800} fill="#fff" filter="url(#madera)" opacity={modo === 'fria' ? 0.15 : 0.35} />
      <rect x={-300} y={1320} width={1700} height={22} fill={modo === 'fria' ? '#9AB0C8' : '#FFE0B0'} opacity={0.6} />
    </g>
  );
};

// e12 · crema con detalles de cocina
const BgCrema: React.FC<{t: number}> = ({t}) => (
  <g>
    <rect x={-300} y={-300} width={1700} height={2600} fill="url(#cgCremaF)" />
    <ellipse cx={540} cy={1050} rx={640} ry={620} fill="url(#cgHaloT)" opacity={0.6} />
    <g opacity={0.5} transform={`translate(0 ${Math.sin(t) * 6})`}>
      <g transform="translate(130 1480) rotate(-20)"><rect x={-110} y={-60} width={220} height={120} rx={30} fill="#D69A5C" /><circle cx={80} cy={0} r={12} fill="#8A5A2A" /></g>
      <g transform="translate(960 1500) rotate(30)"><ellipse rx={36} ry={50} fill="#C98A5A" /><rect x={-8} y={40} width={16} height={160} rx={8} fill="#C98A5A" /></g>
      <path d="M940 520 C1000 470 1060 520 1040 580 C1000 600 950 580 940 520 Z" fill="#5AA040" />
    </g>
    <Motas t={t} c="#fff" o={0.4} />
  </g>
);

// Primer plano desenfocado que asoma por abajo (fuera de la cámara, se desliza despacio)
const Primer: React.FC<{t: number; tipo: 'cocina' | 'gente' | 'sala' | 'noche'}> = ({t, tipo}) => (
  <g transform={`translate(${-t * 14} 0)`} filter="url(#b8)">
    {tipo === 'gente' ? Array.from({length: 8}, (_, i) => <g key={i} transform={`translate(${-40 + i * 170} ${1790 + (i % 2) * 40})`}><circle cy={-110} r={78} fill="#050E16" /><path d="M-120 60 C-120 -40 120 -40 120 60 Z" fill="#050E16" /></g>) : null}
    {tipo === 'cocina' || tipo === 'noche' ? (
      <g opacity={tipo === 'noche' ? 0.85 : 1}>
        <g transform="translate(60 1800) rotate(-30)"><ellipse cx={0} cy={-140} rx={60} ry={84} fill="#B9763E" /><rect x={-16} y={-70} width={32} height={340} rx={16} fill="#B9763E" /></g>
        <circle cx={1010} cy={1800} r={150} fill="url(#cgTom)" />
        <path d="M1000 1650 l-40 -30 l30 10 l-10 -40 l30 30 l30 -30 l-10 40 l30 -10 l-40 30 Z" fill="#3E8A2E" />
        {[0, 1, 2, 3].map((i) => <ellipse key={i} cx={360 + i * 90} cy={1880 - (i % 2) * 30} rx={70} ry={28} fill={i % 2 ? '#4C9A40' : '#2A6E30'} transform={`rotate(${-20 + i * 15} ${360 + i * 90} ${1880 - (i % 2) * 30})`} />)}
        <ellipse cx={720} cy={1900} rx={90} ry={70} fill="#F4ECDC" />
      </g>
    ) : null}
    {tipo === 'sala' ? [0, 1, 2, 3, 4].map((i) => <g key={i} transform={`translate(${60 + i * 260} ${1830 + (i % 2) * 30})`}><circle r={95} fill={['#F6ADD8', MOST, TURQ, '#F6ADD8', MOST][i]} opacity={0.85} /><rect x={-30} y={-150} width={60} height={60} rx={10} fill="#9A958A" /></g>) : null}
  </g>
);

// ═════════════════════════ ESCENAS ═════════════════════════
const Def: React.FC = () => <><LuzDefs /><MisDefs /></>;
const Lupa: React.FC = () => <g transform="rotate(-30)"><rect x={-8} y={0} width={16} height={70} rx={8} fill="#6A3A1A" /><circle cy={-40} r={44} fill="#BFF2EA" opacity={0.45} /><circle cy={-40} r={44} fill="none" stroke={MOST} strokeWidth={12} /></g>;
const Trofeo: React.FC<{s?: number}> = ({s = 1}) => <g transform={`scale(${s})`} filter="url(#cgVMet)"><path d="M-50 -120 L50 -120 C50 -50 30 -30 0 -26 C-30 -30 -50 -50 -50 -120 Z" fill={MOST} /><path d="M-50 -106 C-90 -106 -86 -60 -46 -60 M50 -106 C90 -106 86 -60 46 -60" stroke={MOST} strokeWidth={10} fill="none" /><rect x={-10} y={-28} width={20} height={30} fill="#C98A12" /><rect x={-40} y={0} width={80} height={22} rx={6} fill="#8A5A2A" /></g>;

// e0 · «Cocinar mal podría ser lo mejor que le haces a tu cerebro.»
const EscGancho: React.FC<E> = ({t, c}) => {
  const tMal = c('mal'), tMej = c('mejor'), tHac = c('haces');
  const luces = [0, 1, 2].map((i) => easeOut(prog(t, tMej + i * 0.16, tMej + i * 0.16 + 0.14)));
  const push = ease(prog(t, tHac - 0.1, tHac + 0.25));
  const z = lerp(1 + 0.04 * prog(t, 0, tHac), 1.45, push);
  const fx = lerp(540, 700, push), fy = lerp(990, 1090, push);
  const humo = 0.35 + 0.6 * prog(t, tMal, tMal + 0.2);
  const boca: Boca = t < tMal ? 'o' : t < tMej ? 'triste' : 'risa';
  return (
    <g>
      <Def />
      <Cam z={z} fx={fx} fy={fy}>
        <BgCocinaT t={t} />
        <Cabeza t={t} x={540} y={1000} s={1.05} luces={luces} check={luces[0] * 2.2} abre={luces[1]} silba={luces[2]}>
          <Sarten x={290} y={128} s={0.42}><Humo t={t} x={-10} y={-40} n={5} alto={170} r0={13} o={humo} /></Sarten>
          <Seso t={t} x={130} y={274} s={0.8} gorro={1} torcido boca={boca} mx={t > tMej ? -0.9 : 0.4} my={t > tMej ? -0.5 : 0.5} manoD={{x: 100, y: -150}} manoI={{x: -110, y: -140}} enManoD={<Receta x={-50} y={-20} s={0.55} r={-12} arrugada />} sudor={prog(t, tMal, tMal + 0.3) * (1 - prog(t, tMej, tMej + 0.2))} salto={golpe(t, tMej, 0.3) * 40} />
        </Cabeza>
        <Tostada x={820} y={1500} s={0.85} r={8 + golpe(t, tMal, 0.3) * 10} />
        <Humo t={t} x={820} y={1420} n={6} alto={300 * humo} r0={20} o={humo * 0.8} />
        <Estalla x={820} y={1460} k={prog(t, tMal, tMal + 0.4)} r={110} c="#5A4A50" />
        <Tomate t={t} x={200} y={1570} s={0.6} r={t > tMal ? -12 : 0} boca={t < tMal ? 'feliz' : t < tMej ? 'o' : 'risa'} mx={t > tMal && t < tMej ? 0.9 : 0.4} my={0.3} />
        {[0, 1, 2].map((i) => <Estalla key={i} x={[330, 730, 330][i]} y={[480, 480, 840][i]} k={prog(t, tMej + i * 0.16, tMej + i * 0.16 + 0.45)} r={90} />)}
      </Cam>
      <Vin />
    </g>
  );
};

// e1 · «Mira qué hallaron en Japón con once mil personas.»
const HONSHU: P[] = [{x: -280, y: 158}, {x: -180, y: 160}, {x: -80, y: 155}, {x: 20, y: 150}, {x: 100, y: 120}, {x: 140, y: 50}, {x: 165, y: -30}, {x: 180, y: -120}, {x: 190, y: -210}];
const EscJapon: React.FC<E> = ({t, c}) => {
  const tJ = c('Japón'), tO = c('once'), tM = c('mil');
  const cae = back(prog(t, 0, 0.3));
  const z = lerp(1.12, 1.04, ease(prog(t, 0, tO))) - 0.06 * ease(prog(t, tO, tO + 0.3));
  const pin = easeOut(prog(t, tJ - 0.18, tJ));
  return (
    <g>
      <Def />
      <Cam z={z} fx={540} fy={1000}>
        <BgMesa t={t} />
        <Te t={t} x={940} y={560} />
        <g transform="translate(110 760) rotate(14)"><rect x={-12} y={-260} width={18} height={520} rx={8} fill="#7A3A1A" /><rect x={22} y={-260} width={18} height={520} rx={8} fill="#8A4A22" /></g>
        <g transform={`translate(560 1010) rotate(-4) scale(${lerp(1.25, 1, cae)})`} opacity={clamp(cae * 3)}>
          <Sombra x={20} y={510} rx={420} ry={40} />
          <g filter="url(#cgVPap)"><rect x={-390} y={-500} width={780} height={1000} rx={18} fill="#BFE8E2" /></g>
          {Array.from({length: 7}, (_, i) => <line key={i} x1={-390} x2={390} y1={-450 + i * 150} y2={-450 + i * 150} stroke={TURQ} strokeWidth={3} opacity={0.3} />)}
          {Array.from({length: 5}, (_, i) => <line key={`v${i}`} y1={-500} y2={500} x1={-300 + i * 150} x2={-300 + i * 150} stroke={TURQ} strokeWidth={3} opacity={0.3} />)}
          {Array.from({length: 6}, (_, i) => <path key={`o${i}`} d={`M${-340 + (i % 2) * 380} ${-420 + i * 150} q20 -14 40 0 t40 0`} stroke={TURQ} strokeWidth={5} fill="none" opacity={0.5} transform={`translate(${Math.sin(t * 2 + i) * 8} 0)`} />)}
          <g transform="scale(1.05)" filter="url(#cgVPap)">{JAPON.map((d, i) => <path key={i} d={d} fill={CREMA} stroke={MOST} strokeWidth={8} />)}</g>
          {Array.from({length: 80}, (_, i) => {
            const isla = i < 8 ? 'h' : i < 13 ? 'k' : i < 16 ? 's' : 'n';
            let p: P;
            if (isla === 'h') p = {x: 205 + rnd(i, 3) * 110, y: -335 + rnd(i, 4) * 40};
            else if (isla === 'k') p = {x: -335 + rnd(i, 3) * 45, y: 205 + rnd(i, 4) * 90};
            else if (isla === 's') p = {x: -180 + rnd(i, 3) * 90, y: 212 + rnd(i, 4) * 20};
            else { const u = rnd(i, 5) * (HONSHU.length - 1), j = Math.floor(u), f = u - j, a = HONSHU[j], b = HONSHU[Math.min(j + 1, HONSHU.length - 1)]; p = {x: lerp(a.x, b.x, f) + (rnd(i, 6) - 0.5) * 50, y: lerp(a.y, b.y, f) + (rnd(i, 7) - 0.5) * 40}; }
            const k = back(prog(t, tO - 0.1 + (p.x + 320) * 0.0009, tO + 0.1 + (p.x + 320) * 0.0009));
            return k > 0 ? <g key={i} transform={`translate(${(p.x * 1.05).toFixed(1)} ${(p.y * 1.05 + 20).toFixed(1)}) scale(${k})`}><Mini x={0} y={0} s={0.75} c={[TURQ, TOM, LILA, MOST][i % 4]} baston={i % 3 === 0} /></g> : null;
          })}
          {pin > 0 ? <g transform={`translate(${118 * 1.05} ${130 * 1.05 - (1 - pin) * 500}) scale(${1 + golpe(t, tJ, 0.25) * 0.3})`}><Sombra x={0} y={4} rx={30} ry={8} /><path d="M0 0 L-12 -50 L12 -50 Z" fill="#7A1A10" /><circle cy={-70} r={30} fill="url(#cgRojo)" /></g> : null}
        </g>
        <Rot x={300} y={600} ax={684} ay={1100} k={prog(t, tJ, tJ + 0.25)}>Japón</Rot>
        {t > tM - 0.05 ? <g transform={`translate(560 1430) scale(${back(prog(t, tM - 0.05, tM + 0.2))}) rotate(-3)`}><rect x={-270} y={-110} width={540} height={150} rx={40} fill={TIN} opacity={0.88} /><Txt x={0} y={10} s={130} c={MOST}>11.000</Txt></g> : null}
        <Seso t={t} x={190} y={1640} s={0.62} boca="o" mx={0.7} my={-0.6} manoD={{x: 170, y: -220}} enManoD={<Lupa />} r={8} />
        {[0, 1, 2].map((i) => <Mini key={i} x={[700, 850, 1000][i]} y={1760} s={3.4} c={[LILA, TURQ, TOM][i]} baston={i === 1} />)}
      </Cam>
      <Vin />
    </g>
  );
};

// e2 · «Siguieron seis años a casi once mil mayores y les preguntaron cuánto cocinaban.»
const EscSiguieron: React.FC<E> = ({t, c}) => {
  const tSeis = c('seis'), tOnce = c('once'), tLes = c('les'), tCu = c('cuánto'), tCo = c('cocinaban');
  const hojas = prog(t, tSeis - 0.05, tSeis + 0.55);
  const n = Math.min(6, 1 + Math.floor(hojas * 6));
  const ar = (hojas * 6) % 1;
  if (t < tLes) {
    return (
      <g>
        <Def />
        <Cam z={1 + 0.06 * prog(t, 0, tLes)} fx={540} fy={1000}>
          <BgAmanecer t={t} />
          <g transform="translate(900 770)"><rect x={-120} y={0} width={240} height={20} rx={6} fill="url(#cgMadera)" /><Seso t={t} x={0} y={2} s={0.4} boca="feliz" mx={-0.8} my={0.5} /></g>
          <Persona t={t} x={220} y={1440} s={1.2} pelo="calvo" cPelo="#E8E4DC" camisa={LILA2} bigote boca={t > tSeis ? 'o' : 'feliz'} mx={0.8} my={0.3} />
          <Persona t={t} x={860} y={1440} s={1.2} pelo="mono" cPelo="#E8E4DC" camisa={TOM} boca={t > tOnce ? 'risa' : 'feliz'} mx={-0.8} my={0.3} />
          <Olla x={160} y={1530} s={0.45} c={TURQ} /><Vaho t={t} x={160} y={1450} w={80} n={4} alto={220} o={0.4} />
          <Calendario x={540} y={1250} s={1.2 + golpe(t, tSeis + 0.55, 0.3) * 0.08} texto={`${n}`} sub={n === 1 ? 'AÑO' : 'AÑOS'} arranca={hojas > 0 && hojas < 1 ? ar : 0} />
          {Array.from({length: 6}, (_, i) => { const q = prog(t, tSeis + i * 0.09, tSeis + i * 0.09 + 0.6); return q > 0 && q < 1 ? <rect key={i} x={-60} y={-50} width={120} height={100} fill="#FFFBEE" transform={`translate(${540 + q * (i % 2 ? 420 : -420)} ${1100 - q * 400 + q * q * 300}) rotate(${q * 300 * (i % 2 ? 1 : -1)})`} opacity={1 - q} /> : null; })}
          <Chip x={540} y={640} texto="11.000 mayores" k={prog(t, tOnce - 0.1, tOnce + 0.15)} color={MOST} s={1.3} />
          <Fuente x={540} y={1500} texto="Tani et al. 2026 · JECH" k={prog(t, tSeis, tSeis + 0.25)} />
        </Cam>
        <Primer t={t} tipo="cocina" />
        <Vin />
      </g>
    );
  }
  const u = t - tLes;
  const icos = [0, 1, 2].map((i) => back(prog(t, tCu + i * 0.12, tCu + i * 0.12 + 0.2)));
  const semana = prog(t, tCo, tCo + 0.45);
  return (
    <g>
      <Def />
      <Cam z={1.04 + 0.05 * prog(u, 0, 1.5)} fx={540} fy={980}>
        <BgAmanecer t={t + 3} />
        <Persona t={t} x={270} y={1560} s={1.4} pelo="largo" cPelo="#5A2A1A" camisa={TURQO} pose="tablilla" boca={t > tCu ? 'o' : 'feliz'} mx={0.9} my={0} enMano={<g transform="translate(-50 -40)" filter="url(#cgVPap)"><rect x={-80} y={-110} width={160} height={210} rx={12} fill="#8A5A2A" /><rect x={-66} y={-90} width={132} height={176} fill="#FFFBEE" />{[0, 1, 2, 3].map((i) => <path key={i} d={`M-50 ${-60 + i * 40} h${70 + (i % 2) * 20}`} stroke="#9A8A7A" strokeWidth={8} strokeLinecap="round" />)}<path d={`M30 30 L${30 + 30 * prog(t, tCo, tCo + 0.3)} ${30 + 20 * prog(t, tCo, tCo + 0.3)}`} stroke={TOM} strokeWidth={8} /></g>} />
        <Persona t={t} x={820} y={1560} s={1.3} pelo="mono" cPelo="#E8E4DC" camisa={TOM} boca={t > tCo ? 'risa' : 'feliz'} mx={-0.6} my={-0.6} />
        <g transform={`translate(600 760) scale(${back(prog(t, tLes, tLes + 0.25)) * 0.95})`}>
          <path d="M-250 -150 L250 -150 C290 -150 300 -120 300 -90 L300 90 C300 130 270 150 240 150 L-120 150 L-200 210 L-180 150 L-250 150 C-280 150 -300 120 -300 90 L-300 -90 C-300 -130 -280 -150 -250 -150 Z" fill={CREMA} filter="url(#cgVPap)" />
          {icos[0] > 0 ? <g transform={`translate(-170 -40) scale(${icos[0] * 0.55})`}><Sarten x={-40} y={20} /></g> : null}
          {icos[1] > 0 ? <g transform={`translate(0 -30) scale(${icos[1] * 0.5})`}><Olla x={0} y={60} c={TURQ} /></g> : null}
          {icos[2] > 0 ? <g transform={`translate(170 -40) scale(${icos[2]}) rotate(30)`}><ellipse cx={0} cy={-50} rx={26} ry={36} fill="#C98A5A" /><rect x={-7} y={-20} width={14} height={110} rx={7} fill="#C98A5A" /></g> : null}
          {Array.from({length: 7}, (_, i) => <g key={i} transform={`translate(${-210 + i * 70} 90)`}><rect x={-26} y={-26} width={52} height={52} rx={10} fill="#fff" stroke={TURQ} strokeWidth={5} />{semana * 7 > i ? <path d="M-14 0 L-4 12 L16 -12" stroke={TURQ} strokeWidth={8} fill="none" strokeLinecap="round" /> : null}</g>)}
        </g>
        <Estalla x={600} y={720} k={prog(t, tCu, tCu + 0.4)} r={260} c={MOST} />
      </Cam>
      <Primer t={t} tipo="cocina" />
      <Vin />
    </g>
  );
};

// e3 · «Quien cocinaba cada semana tuvo menos demencia. Pero ¿a quién le sirvió más?»
const EscBalanza: React.FC<E> = ({t, c}) => {
  const tCo = c('cocinaba'), tMe = c('menos'), tPe = c('Pero'), tQ = c('quién'), tMas = c('más');
  if (t < tPe) {
    const baja = back(prog(t, tMe - 0.05, tMe + 0.3));
    const ang = lerp(Math.sin(t * 5) * 4, -16, baja);
    return (
      <g>
        <Def />
        <Cam z={1.02} fx={lerp(560, 520, prog(t, 0, tPe))} fy={1000}>
          <BgFeria t={t} />
          <Toldo t={t} y={450} />
          <Balanza x={540} y={720} s={1.3} ang={ang} L={250}
            izq={<g>{baja > 0.3 ? <circle cy={-130} r={190} fill="url(#cgHalo)" opacity={baja} /> : null}<g transform="translate(70 -6) rotate(-10) scale(0.5)"><rect x={-120} y={-30} width={240} height={50} rx={14} fill="url(#cgMadera)" /><rect x={-80} y={-60} width={140} height={20} rx={6} fill="#C9D2D4" /></g><Seso t={t} x={-30} y={-4} s={0.5} gorro={1} boca={baja > 0.5 ? 'risa' : 'feliz'} mx={0.6} my={-0.3} manoD={{x: 190, y: -300}} salto={golpe(t, tMe + 0.3, 0.3) * 30} /></g>}
            der={<g><Bolsa x={60} y={-4} s={0.45} r={8} /><Seso t={t} x={-40} y={-4} s={0.5} palido boca={baja > 0.5 ? 'triste' : 'feliz'} mx={-0.6} my={baja > 0.5 ? 0.6 : 0} /></g>} />
          {[0, 1, 2].map((i) => <Bombilla key={i} x={150 + i * 60} y={500 + i * 10} s={0.6} on={prog(t, tMe + 0.2 + i * 0.12, tMe + 0.35 + i * 0.12)} />)}
          <Chip x={200} y={1470} texto="Cocina" k={prog(t, tCo - 0.1, tCo + 0.15)} color={MOST} s={1.4} />
          <Chip x={860} y={1470} texto="No cocina" k={prog(t, tCo + 0.4, tCo + 0.6)} color="#C9C2D4" s={1.4} />
          <Rot x={330} y={1330} ax={200} ay={1150} k={prog(t, tMe + 0.25, tMe + 0.5)}>menos demencia</Rot>
          {Array.from({length: 9}, (_, i) => <g key={i} transform={`translate(${-20 + i * 140} ${1660 + (i % 2) * 30})`}><circle cy={-80} r={60} fill="#06121C" /><path d="M-90 40 C-90 -30 90 -30 90 40 Z" fill="#06121C" /></g>)}
        </Cam>
        <Vin />
      </g>
    );
  }
  const u = t - tPe;
  const gira = prog(t, tQ - 0.1, tQ + 0.5);
  const foco = prog(t, tMas - 0.1, tMas + 0.2);
  return (
    <g>
      <Def />
      <Cam z={1.08 + 0.06 * prog(u, 0, 1.4)} fx={540} fy={1040}>
        <BgFeria t={t + 2} />
        <path d="M-100 400 C80 700 60 1200 120 1500 L-100 1500 Z" fill="#9A1A2A" /><path d="M1180 400 C1000 700 1020 1200 960 1500 L1180 1500 Z" fill="#9A1A2A" />
        <path d={`M300 420 L${lerp(540, 180, foco)} 1400 L${lerp(700, 460, foco)} 1400 Z`} fill="#FFF2C0" opacity={0.18 + 0.12 * foco} />
        <Seso t={t} x={290} y={1480} s={1.0} gorro={1} torcido boca={t > tQ ? 'o' : 'feliz'} mx={0.3} my={-0.8} sudor={prog(t, tQ, tQ + 0.2)} manoD={{x: 90, y: -320 + Math.sin(t * 16) * 12}} />
        <Seso t={t} x={800} y={1480} s={1.0} gorro={2} bigote boca="feliz" mx={-0.5} my={-0.6} manoD={{x: 40, y: -90}} manoI={{x: -40, y: -96}} />
        <Rot x={250} y={1560} ax={290} ay={1420} k={prog(u, 0.05, 0.3)}>novato</Rot>
        <Rot x={800} y={1560} ax={800} ay={1420} k={prog(u, 0.2, 0.45)}>experto</Rot>
        <g transform={`translate(540 760) scale(${back(prog(t, tPe, tPe + 0.3)) * Math.cos(gira * Math.PI * 2)} ${back(prog(t, tPe, tPe + 0.3))})`}>
          <circle r={160} fill="url(#cgHalo)" />
          <text y={90} textAnchor="middle" fontSize={300} fontWeight={900} fill={MOST} fontFamily="sans-serif" filter="url(#cgVMet)">?</text>
        </g>
      </Cam>
      <Primer t={t} tipo="gente" />
      <Vin />
    </g>
  );
};

// e4 · «¡A los novatos! Entre ellos la diferencia fue la mayor.»
const EscNovatos: React.FC<E> = ({t, d, c}) => {
  const tNo = c('novatos'), tEn = c('Entre'), tDi = c('diferencia'), tMa = c('mayor');
  if (t < tEn) {
    const sube = back(prog(t, tNo - 0.15, tNo + 0.1));
    return (
      <g>
        <Def />
        <Cam z={lerp(1.15, 1.05, ease(prog(t, 0, tEn)))} fx={540} fy={1040}>
          <BgSala t={t} />
          <g transform="translate(190 760)"><rect x={-150} y={-120} width={300} height={220} rx={10} fill="url(#cgPizarra)" stroke="#8A5A2A" strokeWidth={10} />{[0, 1, 2].map((i) => <path key={i} d={`M-110 ${-70 + i * 60} h${180 - i * 30}`} stroke="#F4F0E0" strokeWidth={6} strokeLinecap="round" opacity={0.7} />)}</g>
          <circle cx={480} cy={1100} r={360} fill="url(#cgHalo)" opacity={0.3 + 0.5 * sube} />
          <Seso t={t} x={460} y={1480} s={1.35} gorro={1} torcido boca={t > tNo ? 'risa' : 'o'} mx={0.2} my={-0.4} manoD={{x: lerp(186, 150, sube), y: lerp(-46, -380, sube)}} salto={golpe(t, tNo, 0.35) * 80} />
          <Seso t={t} x={900} y={1480} s={0.75} gorro={2} bigote boca="o" mx={-0.9} my={-0.2} manoD={{x: 40, y: -90}} manoI={{x: -40, y: -96}} r={-6} />
          <Confeti t={t} t0={tNo} x={460} y={800} />
          <Estalla x={660} y={820} k={prog(t, tNo, tNo + 0.4)} r={120} />
        </Cam>
        <Primer t={t} tipo="sala" />
        <Vin />
      </g>
    );
  }
  const u = t - tEn;
  const cadena = (i: number) => prog(t, tDi + i * 0.12, tDi + i * 0.12 + 0.1);
  const bump = golpe(t, tMa, 0.35);
  return (
    <g>
      <Def />
      <Cam z={1.0} fx={540} fy={lerp(1000, 920, ease(prog(u, 0, d - tEn)))}>
        <BgSala t={t + 1} suelo={1420} />
        {Array.from({length: 6}, (_, i) => <Bombilla key={i} x={300} y={1190 - i * 118 - (i === 5 ? bump * 40 : 0)} s={0.85 + (i === 5 ? bump * 0.2 : 0)} on={cadena(i)} />)}
        {Array.from({length: 2}, (_, i) => <Bombilla key={`e${i}`} x={790} y={1190 - i * 118} s={0.85} on={prog(t, tEn + 0.1 + i * 0.12, tEn + 0.2 + i * 0.12)} />)}
        <rect x={190} y={1250} width={220} height={40} rx={10} fill={MOST} /><rect x={680} y={1250} width={220} height={40} rx={10} fill="#C9C2D4" />
        <Seso t={t} x={300} y={1440} s={0.55} gorro={1} torcido boca={t > tMa ? 'risa' : 'feliz'} mx={0} my={-1} salto={golpe(t, tMa, 0.3) * 50} manoD={{x: 150, y: -380}} />
        <Seso t={t} x={790} y={1440} s={0.55} gorro={2} bigote boca={t > tMa ? 'o' : 'feliz'} mx={-0.9} my={-0.6} manoD={{x: 40, y: -90}} manoI={{x: -40, y: -96}} />
        <Chip x={300} y={1525} texto="Novatos" k={prog(u, 0, 0.2)} color={MOST} s={1.3} />
        <Chip x={790} y={1525} texto="Expertos" k={prog(u, 0.1, 0.3)} color="#E6DFF0" s={1.3} />
        <Estalla x={300} y={600} k={prog(t, tMa, tMa + 0.45)} r={150} />
      </Cam>
      <Primer t={t + 1} tipo="sala" />
      <Vin />
    </g>
  );
};

// e5 · «¿Por qué ellos? Cocinar algo nuevo es planear, recordar y vigilar tres cosas.»
const EscPorQue: React.FC<E> = ({t, c}) => {
  const tCo = c('Cocinar'), tPl = c('planear'), tRe = c('recordar'), tVi = c('vigilar'), tTr = c('tres');
  if (t < tCo) {
    return (
      <g>
        <Def />
        <Cam z={lerp(1.0, 1.1, ease(prog(t, 0, tCo)))} fx={540} fy={1060}>
          <BgSala t={t + 2} suelo={1500} />
          <Seso t={t} x={540} y={1560} s={1.75} gorro={1} torcido boca="o" mx={-0.4} my={-0.9} manoD={{x: 60, y: -300 + Math.sin(t * 18) * 14}} manoI={{x: -150, y: -110}} enManoI={<Receta x={-20} y={0} s={0.6} r={170} />} />
          {[0, 1, 2].map((i) => { const k = back(prog(t, 0.05 + i * 0.15, 0.25 + i * 0.15)); return k > 0 ? <text key={i} x={[260, 540, 820][i]} y={[760, 640, 760][i]} textAnchor="middle" fontSize={150 * k} fontWeight={900} fill={[MOST, TURQ, TOM][i]} fontFamily="sans-serif" transform={`rotate(${(i - 1) * 14 + Math.sin(t * 4 + i) * 5} ${[260, 540, 820][i]} ${[760, 640, 760][i]})`}>?</text> : null; })}
        </Cam>
        <Vin />
      </g>
    );
  }
  const kP = ease(prog(t, tPl - 0.25, tPl + 0.05)), kR = ease(prog(t, tRe - 0.25, tRe + 0.05)), kV = ease(prog(t, tVi - 0.25, tVi + 0.05));
  const fy = lerp(lerp(lerp(760, 740, kP), 980, kR), 1210, kV);
  const W = 900, H = 360, X0 = 90, Y = [450, 810, 1170];
  const piso = t < tRe - 0.1 ? 0 : t < tVi - 0.1 ? 1 : 2;
  const sx = [380, 640, 540][piso] + (piso === 2 ? Math.sin(t * 7) * 160 : 0);
  const caeS = golpe(t, piso === 1 ? tRe - 0.1 : tVi - 0.1, 0.25);
  return (
    <g>
      <Def />
      <Cam z={1.22} fx={540} fy={fy}>
        <rect x={-300} y={-300} width={1700} height={2600} fill="url(#cgSala)" />
        <path d="M30 2000 L30 600 C30 300 300 200 540 200 C780 200 1050 300 1050 600 L1050 2000 Z" fill="url(#cgCab)" filter="url(#cgVCab)" />
        <g transform={`translate(${X0} ${Y[0]})`}><SalaPlanear w={W} h={H} t={t} check={prog(t, tPl, tPl + 0.5) * 3} luz={0.3 + 0.7 * kP * (1 - kR * 0.6)} /></g>
        <g transform={`translate(${X0} ${Y[1]})`}><SalaRecordar w={W} h={H} t={t} abre={back(prog(t, tRe, tRe + 0.3))} luz={0.3 + 0.7 * kR * (1 - kV * 0.6)} /></g>
        <g transform={`translate(${X0} ${Y[2]})`}><SalaVigilar w={W} h={H + 40} t={t} silba={prog(t, tVi + 0.1, tVi + 0.3)} luz={0.3 + 0.7 * kV} /></g>
        {[Y[1], Y[2]].map((yy) => <rect key={yy} x={X0} y={yy - 10} width={W} height={20} fill="#6E3D8E" />)}
        <Seso t={t} x={sx} y={Y[piso] + H - 36 - caeS * 120} s={0.55} gorro={1} boca={piso === 2 ? 'o' : 'feliz'} mx={piso === 2 ? Math.sin(t * 7) : 0.6} my={0} sudor={piso === 2 ? 1 : 0} />
        <rect x={X0} y={Y[2] + H + 40} width={W} height={500} fill="#4A2466" />
        {[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${200 + i * 170} ${Y[2] + H + 40} C${220 + i * 170} ${Y[2] + H + 200} ${160 + i * 170} ${Y[2] + H + 300} ${190 + i * 170} 2100`} stroke={['#F6ADD8', MOST, TURQ, '#F6ADD8', MOST][i]} strokeWidth={16} fill="none" opacity={0.7} />)}
        <Rot x={830} y={Y[0] + 70} ax={430} ay={Y[0] + 150} k={prog(t, tPl, tPl + 0.2) * (1 - prog(t, tRe - 0.3, tRe - 0.1))}>planear</Rot>
        <Rot x={300} y={Y[1] + 60} ax={540} ay={Y[1] + 200} k={prog(t, tRe, tRe + 0.2) * (1 - prog(t, tVi - 0.3, tVi - 0.1))}>recordar</Rot>
        <Rot x={540} y={Y[2] + 90} ax={300} ay={Y[2] + 190} k={prog(t, tVi, tVi + 0.2)}>vigilar</Rot>
        {[0, 1, 2].map((i) => <Estalla key={i} x={X0 + W * (0.18 + i * 0.32)} y={Y[2] + 120} k={prog(t, tTr + i * 0.08, tTr + 0.4 + i * 0.08)} r={70} c="#fff" />)}
      </Cam>
      <Vin />
    </g>
  );
};

// Sartén con carita y patitas (para «van de la mano»)
const SartenP: React.FC<{t: number; x: number; y: number; s?: number; mano: P; boca?: Boca; mx?: number}> = ({t, x, y, s = 1, mano, boca = 'feliz', mx = 0.6}) => {
  const paso = Math.sin(t * 9);
  return (
    <g transform={`translate(${x} ${y - Math.abs(paso) * 10}) scale(${s})`}>
      <Sombra x={0} y={Math.abs(paso) * 10 + 4} rx={140} ry={20} />
      <g filter="url(#cgVMet)">
        {[-1, 1].map((l) => <path key={l} d={`M${l * 40} -60 L${l * 40 + paso * l * 16} 0`} stroke="#2E2A30" strokeWidth={20} strokeLinecap="round" />)}
        <rect x={-210} y={-260} width={130} height={30} rx={15} fill="#5A3A22" transform="rotate(-30 -100 -200)" />
        <circle cx={0} cy={-190} r={130} fill="#3A3640" />
        <circle cx={0} cy={-190} r={108} fill="#2A262E" />
        <path d={`M110 -170 Q${(110 + mano.x) / 2 + 20} ${(-170 + mano.y) / 2 + 30} ${mano.x} ${mano.y}`} stroke="#2E2A30" strokeWidth={18} fill="none" strokeLinecap="round" />
        <circle cx={mano.x} cy={mano.y} r={18} fill="#5A5660" />
      </g>
      <Cara t={t + 0.7} x={0} y={-200} s={0.42} boca={boca} mx={mx} my={0} />
    </g>
  );
};

// e6 · «Ojo: ¿prueba algo? No; solo muestra que van de la mano.»
const EscOjo: React.FC<E> = ({t, c}) => {
  const tPr = c('prueba'), tNo = c('No'), tMu = c('muestra'), tVan = c('van'), tMa = c('mano');
  if (t < tMu) {
    const flecha = ease(prog(t, tPr - 0.1, tPr + 0.3));
    const x = back(prog(t, tNo - 0.05, tNo + 0.15));
    return (
      <g>
        <Def />
        <Cam z={lerp(1.04, 1.1, prog(t, 0, tMu))} fx={560} fy={920}>
          <BgConsulta t={t} />
          <g filter="url(#cgVPap)"><rect x={400} y={560} width={630} height={560} rx={16} fill="#FBFBF6" /><rect x={400} y={1100} width={630} height={26} rx={8} fill="#B9C2C4" /></g>
          <rect x={392} y={552} width={646} height={576} rx={20} fill="none" stroke="#9AA6A8" strokeWidth={10} />
          <Sarten x={520} y={860} s={0.48} r={-10} />
          <Seso t={t} x={900} y={960} s={0.42} boca={t > tNo ? 'o' : 'feliz'} mx={-0.6} />
          {flecha > 0 ? <g opacity={1 - 0.5 * x}><path d={`M610 820 L${610 + 170 * flecha} 820`} stroke={LILA2} strokeWidth={16} strokeLinecap="round" /><path d={`M${600 + 170 * flecha} 790 L${640 + 170 * flecha} 820 L${600 + 170 * flecha} 850`} stroke={LILA2} strokeWidth={16} fill="none" strokeLinecap="round" strokeLinejoin="round" /></g> : null}
          <Txt x={715} y={1040} s={56} c={LILA2} o={flecha}>¿causa?</Txt>
          {x > 0 ? <g transform={`translate(715 830) scale(${x * (1 + golpe(t, tNo + 0.15, 0.25) * 0.15)}) rotate(-6)`}><path d="M-150 -150 L150 150 M150 -150 L-150 150" stroke={TOM} strokeWidth={44} strokeLinecap="round" /></g> : null}
          <g transform={`translate(240 650) rotate(${Math.sin(t * 3) * 4}) scale(${back(prog(t, 0, 0.25)) * (1 + golpe(t, 0.12, 0.3) * 0.15)})`}>
            <path d="M0 -150 L150 110 L-150 110 Z" fill={MOST} stroke="#C98A12" strokeWidth={20} strokeLinejoin="round" filter="url(#cgVMet)" />
            <Txt x={0} y={80} s={96} c={TIN} w={900}>OJO</Txt>
          </g>
          <rect x={-300} y={1400} width={1700} height={60} fill="#8A5A2A" />
          <Persona t={t} x={220} y={1420} s={1.15} bata pelo="largo" cPelo="#2A1A12" pose="senala" boca={t > tNo ? 'o' : 'feliz'} mx={0.8} my={-0.2} />
          <Seso t={t} x={870} y={1470} s={0.55} boca={t > tNo ? 'o' : 'feliz'} mx={-0.6} my={-0.6} manoD={{x: 60, y: -60}} enManoD={<Receta x={0} y={-20} s={0.5} r={10} />} />
          <Estalla x={715} y={830} k={prog(t, tNo, tNo + 0.4)} r={200} c={TOM} />
        </Cam>
        <Vin />
      </g>
    );
  }
  const junta = ease(prog(t, tVan - 0.1, tMa));
  const fl = (t * 260) % 160;
  const mS: P = {x: lerp(150, 200, junta), y: lerp(-90, -120, junta)};
  const mB: P = {x: lerp(-186, -235, junta), y: lerp(-46, -105, junta)};
  return (
    <g>
      <Def />
      <Cam z={lerp(1.05, 1.15, ease(prog(t, tMu, tMa + 0.3)))} fx={540} fy={1010}>
        <rect x={-300} y={-300} width={1700} height={2600} fill="url(#cgTeal)" />
        <circle cx={540} cy={1100} r={620} fill="url(#cgHaloT)" />
        {[0, 1].map((i) => <g key={i}>
          <path d={`M-100 ${720 + i * 190} L1060 ${720 + i * 190}`} stroke={i ? TURQ : MOST} strokeWidth={70} strokeLinecap="round" opacity={0.9} />
          <path d={`M1040 ${660 + i * 190} L1130 ${720 + i * 190} L1040 ${780 + i * 190} Z`} fill={i ? TURQ : MOST} />
          {Array.from({length: 9}, (_, k) => <path key={k} d={`M${-160 + k * 160 + fl} ${720 + i * 190} h60`} stroke="#fff" strokeWidth={12} strokeLinecap="round" opacity={0.5} />)}
        </g>)}
        <Chip x={260} y={720} texto="cocinar" k={prog(t, tMu, tMu + 0.2)} color={CREMA} s={1.3} />
        <Chip x={640} y={910} texto="menos demencia" k={prog(t, tMu + 0.15, tMu + 0.35)} color={CREMA} s={1.3} />
        <rect x={-300} y={1440} width={1700} height={600} fill="#0A3238" />
        {Array.from({length: 8}, (_, k) => <rect key={k} x={-200 + ((k * 200 - t * 260) % 1600 + 1600) % 1600} y={1470} width={80} height={14} rx={7} fill="#5FE0CF" opacity={0.4} />)}
        <SartenP t={t} x={330} y={1440} s={0.95} mano={mS} boca={t > tMa ? 'risa' : 'feliz'} />
        <Seso t={t} x={760} y={1440 - Math.abs(Math.sin(t * 9 + 1)) * 10} s={0.8} boca={t > tMa ? 'risa' : 'feliz'} mx={-0.7} manoI={mB} gorro={1} />
        {t > tMa ? [0, 1, 2].map((i) => { const q = prog(t, tMa + i * 0.1, tMa + 0.8 + i * 0.1); return q > 0 && q < 1 ? <path key={i} d="M0 10 C-30 -20 -20 -40 0 -24 C20 -40 30 -20 0 10 Z" fill={TOM} transform={`translate(${540 + (i - 1) * 60} ${1300 - q * 300}) scale(${1.4 + q})`} opacity={1 - q} /> : null; }) : null}
        <Estalla x={545} y={1330} k={prog(t, tMa, tMa + 0.35)} r={70} c="#fff" />
      </Cam>
      <Vin />
    </g>
  );
};

// e7 · «Esa receta que nunca te sale podría ser la que más te entrena.»
const EscReceta: React.FC<E> = ({t, c}) => {
  const tRe = c('receta'), tNu = c('nunca'), tPo = c('podría'), tMas = c('más'), tEn = c('entrena');
  if (t < tPo) {
    const enc = prog(t, tNu, tNu + 0.2) * (1 - prog(t, tNu + 0.55, tNu + 0.7));
    return (
      <g>
        <Def />
        <Cam z={lerp(1.04, 1.12, ease(prog(t, 0, tPo)))} fx={540} fy={990}>
          <BgEncimera t={t} />
          <path d="M440 1360 L540 1180 L640 1360" stroke="#5A3A20" strokeWidth={22} fill="none" strokeLinecap="round" />
          <Libro x={540} y={1260} s={1.1} r={-4} tachado={ease(prog(t, tNu, tNu + 0.25))} />
          <Rot x={620} y={620} ax={680} ay={1000} k={prog(t, tRe, tRe + 0.25)}>mi pesadilla</Rot>
          <Olla x={890} y={1340} s={0.6} c={LILA2} tapa={0.3 + 0.2 * Math.sin(t * 16)} />
          <Humo t={t} x={890} y={1220} n={6} alto={320} r0={18} o={0.6} />
          <Limon t={t} x={720} y={1480} s={0.5} r={20} />
          <Tomate t={t} x={210} y={1460} s={0.8} hombros={enc} boca={t > tNu ? 'triste' : 'feliz'} mx={0.7} my={-0.4} r={enc * -8} />
          <g transform="translate(380 1500) rotate(-70)"><ellipse cx={0} cy={-60} rx={30} ry={42} fill="#C98A5A" /><rect x={-8} y={-24} width={16} height={190} rx={8} fill="#C98A5A" /></g>
        </Cam>
        <Primer t={t} tipo="cocina" />
        <Vin />
      </g>
    );
  }
  const flex = back(prog(t, tEn - 0.15, tEn + 0.12));
  return (
    <g>
      <Def />
      <Cam z={lerp(1.06, 1.16, ease(prog(t, tPo, tEn)))} fx={600} fy={1010}>
        <BgEncimera t={t + 3} />
        <circle cx={650} cy={1080} r={460} fill="url(#cgHalo)" opacity={0.4 + 0.5 * prog(t, tMas, tEn)} />
        <Libro x={200} y={1200} s={0.5} r={8} />
        {[0, 1, 2, 3].map((i) => <Bombilla key={i} x={[420, 560, 760, 900][i]} y={[760, 640, 640, 760][i]} s={0.6} r={Math.sin(t * 3 + i) * 6} on={prog(t, tMas + i * 0.07, tMas + 0.1 + i * 0.07)} cable={200} />)}
        <Seso t={t} x={650} y={1430} s={1.15} gorro={1} boca={t > tEn ? 'risa' : 'feliz'} mx={0.3} my={-0.2} flex={flex} manoD={{x: lerp(186, 210, flex), y: lerp(-46, -310, flex)}} manoI={{x: -150, y: -90}} salto={golpe(t, tEn, 0.3) * 30} />
        {flex > 0 ? <Bombilla x={935} y={1040 - flex * 30} s={0.75 * flex} on={flex} /> : null}
        <Estalla x={935} y={1060} k={prog(t, tEn, tEn + 0.4)} r={140} />
        <Plato t={t} x={260} y={1500} s={0.9} />
      </Cam>
      <Primer t={t + 2} tipo="cocina" />
      <Vin />
    </g>
  );
};

// Teléfono genérico (no es Caluru)
const Telefono: React.FC<{x: number; y: number; s?: number; r?: number; id: string; children?: React.ReactNode; fondo?: string}> = ({x, y, s = 1, r = 0, id, children, fondo = '#F7F3E8'}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <Sombra x={30} y={600} rx={400} ry={50} />
    <rect x={-372} y={-575} width={744} height={1150} rx={86} fill="#16181C" filter="url(#cgVMet)" />
    <clipPath id={`cgTel${id}`}><rect x={-350} y={-550} width={700} height={1100} rx={64} /></clipPath>
    <g clipPath={`url(#cgTel${id})`}><rect x={-350} y={-550} width={700} height={1100} fill={fondo} />{children}</g>
    <rect x={-80} y={-537} width={160} height={30} rx={15} fill="#16181C" />
  </g>
);

// e8 · «Mándaselo a quien dice «yo no sé cocinar».»
const EscManda: React.FC<E> = ({t, c}) => {
  const tMa = c('Mándaselo'), tDi = c('dice'), tNo = c('no');
  const vuela = prog(t, tMa, tMa + 0.7);
  const resp = back(prog(t, tNo - 0.3, tNo - 0.05));
  return (
    <g>
      <Def />
      <Cam z={lerp(1.0, 1.14, ease(prog(t, tDi, tNo + 0.2)))} fx={540} fy={lerp(990, 1080, ease(prog(t, tDi, tNo + 0.2)))}>
        <BgSofa t={t} />
        <g transform="translate(170 1330) rotate(-14)" filter="url(#cgVPap)"><rect x={-130} y={-110} width={260} height={220} rx={60} fill={LILA} /><path d="M-90 -60 Q0 -20 90 -60" stroke="#8E58B4" strokeWidth={8} fill="none" /></g>
        <Bolsa x={930} y={1430} s={0.75} r={10} />
        <g transform="translate(150 1530)" filter="url(#cgVPap)"><rect x={-110} y={-60} width={220} height={110} rx={20} fill="#E8F4F2" opacity={0.9} /><rect x={-120} y={-80} width={240} height={34} rx={14} fill={TURQ} /></g>
        <Telefono x={540} y={1070} s={0.82} r={-5} id="ch">
          <rect x={-350} y={-550} width={700} height={170} fill={TURQO} />
          <circle cx={-250} cy={-450} r={50} fill={CREMA} />
          <g transform="translate(-250 -420) scale(0.11)"><path d={CABEZA} fill={LILA} /></g>
          <Txt x={-180} y={-430} s={52} c="#fff" a="start">Hermano</Txt>
          <g transform={`translate(150 -200) scale(${back(prog(t, 0, 0.2))})`}>
            <rect x={-170} y={-140} width={340} height={280} rx={30} fill="#BFEFE6" />
            <rect x={-140} y={-110} width={280} height={170} rx={16} fill={LILA2} />
            <g transform="translate(0 -14) scale(0.13)"><path d={CABEZA} fill="#DDB3F0" /></g>
            <path d="M-20 -60 L30 -26 L-20 8 Z" fill="#fff" opacity={0.85} />
            <Txt x={110} y={110} s={36} c={TURQO} a="end">✓✓</Txt>
          </g>
          {resp > 0 ? <g transform={`translate(-30 170) scale(${resp})`}>
            <rect x={-300} y={-90} width={560} height={180} rx={36} fill="#fff" />
            <Txt x={-270} y={22} s={52} c={TIN} a="start">yo no sé cocinar</Txt>
            <g transform="translate(240 -96)"><circle r={60} fill={MOST} /><Cara t={t} x={0} y={-10} s={0.32} boca="triste" my={0.6} /><path d={`M46 -50 C56 -30 62 -18 52 -8 C42 0 32 -10 36 -24 Z`} fill="#9FE0FF" transform={`translate(0 ${prog(t, tNo, tNo + 0.6) * 30})`} /></g>
          </g> : null}
          <g transform="translate(0 470)"><rect x={-310} y={-50} width={620} height={100} rx={50} fill="#fff" stroke="#DDD6C6" strokeWidth={4} /><circle cx={250} cy={0} r={38} fill={TURQ} /></g>
        </Telefono>
        {vuela > 0 && vuela < 1 ? <g>
          {Array.from({length: 6}, (_, i) => { const q = Math.max(0, vuela - i * 0.05); return <circle key={i} cx={lerp(640, 1000, q)} cy={lerp(880, 680, q) - Math.sin(q * Math.PI) * 120} r={12 - i * 1.6} fill={MOST} opacity={0.7 - i * 0.1} />; })}
          <g transform={`translate(${lerp(640, 1000, vuela)} ${lerp(880, 680, vuela) - Math.sin(vuela * Math.PI) * 120}) rotate(-25) scale(1.3)`}><path d="M-60 0 L60 -40 L10 40 L0 10 Z" fill="#fff" /><path d="M0 10 L60 -40" stroke="#C9C2B0" strokeWidth={4} /></g>
        </g> : null}
        {[0, 1, 2].map((i) => { const q = prog(t, tNo + 0.1 + i * 0.12, tNo + 0.9 + i * 0.12); return q > 0 && q < 1 ? <path key={i} d="M0 10 C-30 -20 -20 -40 0 -24 C20 -40 30 -20 0 10 Z" fill={TOM} transform={`translate(${250 + i * 50} ${1100 - q * 280}) scale(${1.3 + q})`} opacity={1 - q} /> : null; })}
      </Cam>
      <Vin />
    </g>
  );
};

// La persona protagonista (mismo aspecto en regla, problema y alivio)
const YO = {pelo: 'corto' as const, cPelo: '#2A1A12', camisa: LILA2, piel: '#E8A57C'};

// e9 · «Hoy cocina una receta nueva entera, aunque salga fea.»
const EscRegla: React.FC<E> = ({t, c}) => {
  const tNu = c('nueva'), tEn = c('entera'), tAu = c('aunque'), tFe = c('fea');
  if (t < tAu) {
    const cae = easeIn(prog(t, tNu - 0.25, tNu));
    return (
      <g>
        <Def />
        <Cam z={lerp(1.02, 1.09, prog(t, 0, tAu))} fx={540} fy={950}>
          <BgCasa t={t} modo="noche" />
          <g transform="translate(160 760)"><circle r={74} fill="#FFFBEE" filter="url(#cgVMet)" /><line x1={0} y1={0} x2={0} y2={-50} stroke={TIN} strokeWidth={8} strokeLinecap="round" transform={`rotate(${t * 120})`} /><line x1={0} y1={0} x2={34} y2={0} stroke={TIN} strokeWidth={8} strokeLinecap="round" /></g>
          <g transform="translate(880 830) rotate(4)">
            <g filter="url(#cgVPap)"><rect x={-130} y={-170} width={260} height={340} rx={10} fill="#FFFBEE" /></g>
            <circle cx={0} cy={-158} r={12} fill={TOM} />
            {[0, 1, 2, 3].map((i) => { const k = prog(t, tEn + i * 0.08, tEn + i * 0.08 + 0.08); return <g key={i} transform={`translate(-100 ${-100 + i * 72})`}><rect x={0} y={-20} width={40} height={40} rx={6} fill="none" stroke="#9A8A7A" strokeWidth={5} />{k > 0 ? <path d={`M6 0 L16 ${12 * k} L${16 + 22 * k} ${12 - 34 * k}`} stroke={TURQ} strokeWidth={8} fill="none" strokeLinecap="round" /> : null}<path d="M60 0 h130" stroke="#9A8A7A" strokeWidth={8} strokeLinecap="round" /></g>; })}
          </g>
          <Persona t={t} x={540} y={1360} s={1.1} {...YO} delantal={MOST} boca={t > tNu ? 'risa' : 'feliz'} mx={t > tEn ? 0.8 : -0.6} my={0.5} />
          <g transform="translate(260 1440)" filter="url(#cgVPap)"><rect x={-150} y={-30} width={300} height={70} rx={16} fill="url(#cgMadera)" /></g>
          {[0, 1, 2, 3, 4].map((i) => <ellipse key={i} cx={170 + i * 44} cy={1420} rx={14 + (i % 3) * 8} ry={10 + (i % 2) * 6} fill={i % 2 ? '#F28A2E' : '#5AA040'} transform={`rotate(${i * 30} ${170 + i * 44} 1420)`} />)}
          <Sarten x={820} y={1430} s={0.55}><g transform="translate(0 -24)"><ellipse rx={70} ry={14} fill="#fff" /><circle cx={6} cy={-4} r={20} fill={MOST} /></g></Sarten>
          {t > tNu - 0.25 ? <g transform={`translate(${lerp(260, 300, cae)} ${lerp(700, 1450, cae)}) rotate(${lerp(-30, -4, cae)})`}><Libro x={0} y={0} s={0.42} mancha={false} /></g> : null}
          <Estalla x={300} y={1420} k={prog(t, tNu, tNu + 0.4)} r={170} />
        </Cam>
        <Primer t={t} tipo="noche" />
        <Vin />
      </g>
    );
  }
  const da = back(prog(t, tFe - 0.1, tFe + 0.25));
  const trof: P = {x: lerp(900, 700, da), y: lerp(890, 1150, da) - Math.sin(da * Math.PI) * 120};
  return (
    <g>
      <Def />
      <Cam z={lerp(1.05, 1.15, prog(t, tAu, tAu + 1))} fx={540} fy={1020}>
        <BgCasa t={t + 4} modo="noche" />
        <g transform="translate(860 900)"><rect x={-170} y={0} width={340} height={22} rx={6} fill="url(#cgMadera)" /></g>
        <Seso t={t} x={860} y={902} s={0.55} gorro={1} boca={t > tFe ? 'risa' : 'feliz'} mx={-0.7} my={0.6} manoD={t > tFe ? {x: -200, y: -40} : {x: 170, y: -120}} manoI={{x: -150, y: -200 - golpe(t, tFe, 0.3) * 40}} />
        <g transform={`translate(${trof.x} ${trof.y})`}><Trofeo s={0.7 + 0.2 * da} /></g>
        <Plato t={t} x={480} y={1330} s={1.5} r={-6 + golpe(t, tFe, 0.3) * 8} feo cara boca={t > tFe ? 'risa' : 'o'} />
        <Chip x={500} y={640} texto="aunque salga fea" k={prog(t, tAu, tAu + 0.2)} color={MOST} s={1.3} />
        <Confeti t={t} t0={tFe} x={540} y={1000} />
        <Estalla x={700} y={1120} k={prog(t, tFe + 0.15, tFe + 0.55)} r={120} />
      </Cam>
      <Vin />
    </g>
  );
};

// Pantalla de receta en el teléfono genérico (problema)
const PantallaPaso3: React.FC<{t: number; t3: number}> = ({t, t3}) => (
  <g>
    <rect x={-350} y={-550} width={700} height={170} fill="#9AA0A8" />
    <Txt x={-300} y={-440} s={56} c="#fff" a="start">Receta</Txt>
    {[0, 1, 2].map((i) => (
      <g key={i} transform={`translate(0 ${-280 + i * 200})`}>
        <rect x={-310} y={-80} width={620} height={160} rx={24} fill={i === 2 ? '#FFE4DE' : '#fff'} stroke={i === 2 ? TOM : '#DDD6C6'} strokeWidth={6} />
        <Txt x={-270} y={20} s={64} c={i === 2 ? TOM : TIN} a="start">{`Paso ${i + 1}`}</Txt>
        {i < 2 ? <path d="M190 0 L220 30 L270 -30" stroke={TURQ} strokeWidth={14} fill="none" strokeLinecap="round" /> : <g transform={`translate(230 0) scale(${1 + golpe(t, t3, 0.4) * 0.6})`}><circle r={56} fill={TOM} /><Txt x={0} y={30} s={86} c="#fff">?</Txt></g>}
      </g>
    ))}
    {[0, 1, 2].map((i) => <path key={i} d={`M-300 ${380 + i * 50} h${500 - i * 90}`} stroke="#C9C2B0" strokeWidth={14} strokeLinecap="round" />)}
  </g>
);

// e10 · «Pero abres la receta, no entiendes el paso tres y pides comida.»
const EscProblema: React.FC<E> = ({t, d, c}) => {
  const tAb = c('abres'), tPa = c('paso'), tY = c('y'), tPi = c('pides'), tCo = c('comida');
  if (t < tY) {
    const agarra = t > tPa - 0.1;
    return (
      <g>
        <Def />
        <Cam z={lerp(1.02, 1.1, prog(t, 0, tY))} fx={560} fy={970}>
          <BgCasa t={t} modo="fria" />
          <g transform="translate(900 720)"><circle r={74} fill="#E8ECF2" filter="url(#cgVMet)" /><line x1={0} y1={0} x2={0} y2={-52} stroke={TIN} strokeWidth={8} strokeLinecap="round" /><line x1={0} y1={0} x2={-38} y2={0} stroke={TIN} strokeWidth={8} strokeLinecap="round" /></g>
          <Persona t={t} x={600} y={1360} s={1.1} {...YO} delantal={MOST} ladeado={14} cejas={1} pose={agarra ? 'frente' : 'mesa'} boca={agarra ? 'o' : 'triste'} mx={-0.9} my={0.4} />
          <g transform="translate(250 1440)">
            <g filter="url(#cgVMet)"><path d="M-80 -120 L80 -120 L70 0 L-70 0 Z" fill="#E8ECF2" /><path d="M80 -100 C130 -100 130 -30 76 -30" stroke="#E8ECF2" strokeWidth={16} fill="none" /></g>
            <g transform={`translate(0 -300) rotate(-8) scale(${0.36 * (1 + golpe(t, tAb, 0.3) * 0.08)})`}><Telefono x={0} y={0} id="pq"><PantallaPaso3 t={t} t3={tPa} /></Telefono></g>
          </g>
          <Rot x={300} y={700} ax={300} ay={1060} k={prog(t, tPa, tPa + 0.2)}>paso 3</Rot>
          <Olla x={900} y={1380} s={0.6} c="#7A8A9A" tapa={0.4 + 0.3 * Math.sin(t * 22)} tapaR={Math.sin(t * 30) * 8} />
          <Vaho t={t} x={900} y={1250} w={140} n={7} alto={420} o={0.7} />
          {[0, 1, 2].map((i) => <path key={i} d={`M${840 + i * 50} 1300 q10 ${30 + i * 10} 0 ${60 + i * 20}`} stroke="#F4F0E6" strokeWidth={16} strokeLinecap="round" fill="none" />)}
          <Estalla x={300} y={1080} k={prog(t, tPa, tPa + 0.4)} r={140} c={TOM} />
        </Cam>
        <Primer t={t} tipo="noche" />
        <Vin />
      </g>
    );
  }
  const cambia = ease(prog(t, tPi - 0.1, tPi + 0.15));
  const dedo = ease(prog(t, tPi, tCo));
  const gris = prog(t, d - 0.35, d);
  return (
    <g>
      <Def />
      <Cam z={lerp(1.0, 1.06, prog(t, tY, d))} fx={540} fy={1000}>
        <BgCasa t={t + 2} modo="fria" />
        <Telefono x={540} y={1000} s={0.82} r={3} id="pg" fondo="#fff">
          <g transform={`translate(${-cambia * 700} 0)`}><PantallaPaso3 t={t} t3={-9} /></g>
          <g transform={`translate(${(1 - cambia) * 700} 0)`}>
            <rect x={-350} y={-550} width={700} height={170} fill={TOM} />
            <Txt x={-300} y={-440} s={56} c="#fff" a="start">A domicilio</Txt>
            {[0, 1].map((i) => <g key={i} transform={`translate(0 ${-240 + i * 300})`}>
              <rect x={-310} y={-120} width={620} height={240} rx={28} fill="#FFF4EC" />
              {i === 0 ? <g transform="translate(-180 0)"><circle r={90} fill="#E9B860" /><circle r={74} fill="#D9482A" />{[[-30, -20], [24, -30], [10, 30], [-30, 30]].map(([a, b], k) => <circle key={k} cx={a} cy={b} r={14} fill="#FFE9A0" />)}</g>
                : <g transform="translate(-180 0)"><path d="M-90 -10 C-90 -90 90 -90 90 -10 Z" fill="#E9A050" /><rect x={-94} y={-10} width={188} height={26} rx={10} fill="#5AA040" /><rect x={-94} y={16} width={188} height={30} rx={10} fill="#7A3A1A" /><path d="M-90 46 L90 46 C90 80 -90 80 -90 46 Z" fill="#E9A050" /></g>}
              {[0, 1].map((k) => <path key={k} d={`M-40 ${-30 + k * 60} h${220 - k * 80}`} stroke="#C9B8A8" strokeWidth={18} strokeLinecap="round" />)}
            </g>)}
            <g transform={`translate(0 400) scale(${1 - golpe(t, tCo, 0.25) * 0.12})`}><rect x={-280} y={-70} width={560} height={140} rx={70} fill={TOM} /><Txt x={0} y={24} s={70} c="#fff">Pedir</Txt></g>
          </g>
        </Telefono>
        <g transform={`translate(${lerp(1000, 560, dedo)} ${lerp(1900, 1350, dedo)}) rotate(-20)`} filter="url(#cgVPer)">
          <rect x={-22} y={-150} width={44} height={180} rx={22} fill="#E8A57C" />
          <path d="M-70 0 C-80 -40 70 -40 70 0 L80 300 L-80 300 Z" fill="#E8A57C" />
          <path d="M-80 120 L80 120 L90 320 L-90 320 Z" fill={LILA2} />
        </g>
        <Estalla x={560} y={1330} k={prog(t, tCo, tCo + 0.35)} r={90} c={TOM} />
        <rect x={-300} y={-300} width={1700} height={2600} fill="#6A6E78" opacity={gris * 0.6} />
      </Cam>
      <Vin />
    </g>
  );
};

// Pantalla del modo cocina de Caluru (dentro del Movil del kit)
const PasoCaluru: React.FC<{t: number; tCheck: number; tOtro: number}> = ({t, tCheck, tOtro}) => {
  const sale = ease(prog(t, tOtro - 0.1, tOtro + 0.2));
  const hecho = prog(t, tCheck - 0.05, tCheck + 0.1);
  const una = (n: number, l1: string, l2: string, tomate: boolean, chk: number) => (
    <g>
      <g transform="translate(-310 -350)"><rect width={290} height={66} rx={33} fill="#2F9468" /><Txt x={145} y={46} s={40} c="#fff">{`Paso ${n} de 6`}</Txt></g>
      {Array.from({length: 6}, (_, i) => <circle key={i} cx={60 + i * 44} cy={-317} r={14} fill={i < n - 1 + chk ? '#2F9468' : '#D9D2C2'} />)}
      <Txt x={-310} y={-190} s={76} c={TIN} a="start">{l1}</Txt>
      <Txt x={-310} y={-100} s={76} c={TIN} a="start">{l2}</Txt>
      <g transform="translate(0 110)">
        <Sarten x={-20} y={40} s={0.95} />
        {tomate ? [0, 1, 2].map((i) => <circle key={i} cx={-70 + i * 50} cy={10} r={24} fill="url(#cgTom)" />) : [0, 1, 2, 3].map((i) => <ellipse key={i} cx={-80 + i * 44} cy={12} rx={22} ry={12} fill="#F4E6C8" stroke="#D9B880" strokeWidth={4} />)}
      </g>
      <g transform={`translate(0 400) scale(${1 + golpe(t, tCheck, 0.25) * 0.1 * (tomate ? 0 : 1)})`}>
        <rect x={-290} y={-75} width={580} height={150} rx={75} fill={chk > 0 ? '#2F9468' : '#fff'} stroke="#2F9468" strokeWidth={8} />
        <Txt x={0} y={26} s={66} c={chk > 0 ? '#fff' : '#2F9468'}>{chk > 0 ? '✓ Hecho' : 'Hecho'}</Txt>
      </g>
    </g>
  );
  return (
    <g>
      <g transform={`translate(${-sale * 700} 0)`}>{una(3, 'Sofríe la', 'cebolla', false, hecho)}</g>
      {sale > 0 ? <g transform={`translate(${(1 - sale) * 700} 0)`}>{una(4, 'Añade el', 'tomate', true, 0)}</g> : null}
    </g>
  );
};

// e11 · «Con Caluru sigues un paso, luego otro, y cocinar deja de darte miedo.»
const EscCaluru: React.FC<E> = ({t, c}) => {
  const tCa = c('Caluru'), tPa = c('paso'), tOt = c('otro'), tCo = c('cocinar'), tMi = c('miedo');
  const movil = <Movil id="cl" x={770} y={960} s={0.75} r={3} titulo="Caluru" seccion="Cocina" brillo={golpe(t, tCa, 0.5)}><PasoCaluru t={t} tCheck={tPa} tOtro={tOt} /></Movil>;
  if (t < tCo) {
    return (
      <g>
        <Def />
        <Cam z={lerp(1.02, 1.07, prog(t, 0, tCo))} fx={560} fy={950}>
          <BgCasa t={t} modo="sol" />
          <circle cx={770} cy={960} r={560} fill="url(#cgHalo)" opacity={0.6} />
          <g transform="translate(170 790)"><rect x={-150} y={0} width={300} height={22} rx={6} fill="url(#cgMadera)" /><Seso t={t} x={0} y={2} s={0.42} gorro={1} boca="risa" mx={0.9} my={0.4} manoD={{x: 170, y: -260}} /></g>
          <Persona t={t} x={290} y={1360} s={1.1} {...YO} delantal={MOST} hombros={-0.6} boca="feliz" mx={0.9} my={-0.1} />
          {movil}
          <Plato t={t} x={300} y={1490} s={0.6} />
          <Tomate t={t} x={600} y={1520} s={0.45} boca="risa" mx={0.6} my={-0.9} />
          <Estalla x={770} y={1360} k={prog(t, tPa, tPa + 0.35)} r={110} c="#2F9468" />
          <Estalla x={770} y={760} k={prog(t, tOt, tOt + 0.35)} r={160} c={MOST} />
        </Cam>
        <Primer t={t} tipo="cocina" />
        <Vin />
      </g>
    );
  }
  const alivio = ease(prog(t, tMi - 0.2, tMi + 0.2));
  return (
    <g>
      <Def />
      <Cam z={lerp(1.4, 1.48, prog(t, tCo, tCo + 1.5))} fx={400} fy={1080}>
        <BgCasa t={t} modo="sol" />
        <circle cx={300} cy={1000} r={420} fill="url(#cgHalo)" opacity={0.4 + 0.5 * alivio} />
        <g transform="translate(110 1000)"><rect x={-150} y={0} width={300} height={22} rx={6} fill="url(#cgMadera)" /><Seso t={t} x={0} y={2} s={0.42} gorro={1} boca="risa" mx={0.9} my={0.4} manoD={{x: 170, y: -260}} manoI={{x: -170, y: -260 * alivio - 40}} salto={golpe(t, tMi, 0.3) * 30} /></g>
        <Bombilla x={330} y={830} s={0.7} on={alivio} cable={60} />
        <Persona t={t} x={290} y={1360} s={1.1} {...YO} delantal={MOST} hombros={lerp(-0.6, 0.4, alivio)} boca={alivio > 0.5 ? 'risa' : 'feliz'} pose={alivio > 0.5 ? 'pulgar' : 'mesa'} mx={0.9 * (1 - alivio)} my={-0.1} />
        {movil}
        <Plato t={t} x={300} y={1490} s={0.6} />
        <Estalla x={300} y={790} k={prog(t, tMi, tMi + 0.4)} r={140} />
      </Cam>
      <Vin />
    </g>
  );
};

// e12 · «Si tienes iPhone, comenta APP y te envío Caluru.»
const EscCTA: React.FC<E> = ({t, d, c}) => {
  const tI = c('iPhone'), tCm = c('comenta'), tEv = c('envío');
  const z = 1 + 0.06 * ease(prog(t, tEv, tEv + 0.4)) * (1 - ease(prog(t, d - 0.5, d)));
  return (
    <g>
      <Def />
      <Cam z={z} fx={540} fy={1000}>
        <BgCrema t={t} />
        <Cabeza t={t} x={590} y={1390} s={0.36} luces={[1, 1, 1]} check={3} abre={1} silba={0.4}>
          <Seso t={t} x={150} y={274} s={0.8} gorro={1} boca="risa" mx={-0.6} my={-0.4} manoD={{x: 180, y: -300}} />
        </Cabeza>
        <Movil id="ct" x={220} y={1260} s={0.46} r={-8} entra={back(prog(t, tI - 0.2, tI + 0.15))} titulo="Caluru" seccion="Cocina"><PasoCaluru t={t} tCheck={tEv} tOtro={99} /></Movil>
        <path d={`M300 970 C300 920 330 900 380 880`} stroke={TURQ} strokeWidth={12} fill="none" strokeLinecap="round" strokeDasharray="300" strokeDashoffset={300 * (1 - prog(t, tCm, tCm + 0.3))} />
        <ComentarioAPP t={t} tCom={tCm} tApp={-1} tEnv={tEv} y={780} acento={TURQ} titulo="Comenta" tarjetaPos={{x: 650, y: 1130}} avatar={<Seso t={t} x={0} y={60} s={0.3} boca="feliz" />} />
        <Bombilla x={900} y={1260} s={0.6} on={prog(t, tEv, tEv + 0.2)} cable={0} />
        <Seso t={t} x={880} y={1600} s={0.7} gorro={1} boca="risa" mx={-0.6} my={-0.5} manoD={{x: 190 + Math.sin(t * 10) * 20, y: -300}} />
        <Tomate t={t} x={420} y={1600} s={0.5} boca="risa" mx={0.4} my={-0.8} />
        <Estalla x={540} y={760} k={prog(t, tCm + 0.4, tCm + 0.8)} r={200} c={TURQ} />
      </Cam>
      <Vin />
    </g>
  );
};

export const tramos: Tramo[] = [
  {de: 0, a: 0, C: EscGancho},
  {de: 1, a: 1, C: EscJapon},
  {de: 2, a: 2, C: EscSiguieron},
  {de: 3, a: 3, C: EscBalanza},
  {de: 4, a: 4, C: EscNovatos},
  {de: 5, a: 5, C: EscPorQue},
  {de: 6, a: 6, C: EscOjo},
  {de: 7, a: 7, C: EscReceta},
  {de: 8, a: 8, C: EscManda},
  {de: 9, a: 9, C: EscRegla},
  {de: 10, a: 10, C: EscProblema},
  {de: 11, a: 11, C: EscCaluru},
  {de: 12, a: 12, C: EscCTA},
];
