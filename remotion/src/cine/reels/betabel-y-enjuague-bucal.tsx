import React from 'react';
import {Cam, Txt, Fuente, Chip, back, clamp, ease, easeIn, easeOut, golpe, lerp, prog, rnd} from '../base';
import type {E, P, Tramo} from '../base';
import {LuzDefs, Vol, G, Cara, Sombra, Vin, Fondo, Rot} from '../luz';
import type {Boca} from '../luz';
import {Movil, PantallaMacros, MiniReel, EnvioVuela, ComentarioAPP} from '../kit';

// Betabel y enjuague bucal · paleta: magenta betabel, azul noche, amarillo señal de metro, crema, verde hoja
const MAG = '#C8186A', MAG2 = '#8E0F4C', AMAR = '#FFD23A', CREMA = '#FFF4E0', AZUL = '#2F8FE8';

const BtDefs: React.FC = () => (
  <defs>
    <Vol id="btPiel" b={20} s="#3A0320" so={0.6} lo={0.35} e={0.5} ex={30} tex={['0.04', 2.5]} />
    <Vol id="btLiso" b={12} s="#1A1030" so={0.5} lo={0.5} e={0.55} ex={30} />
    <Vol id="btPlast" b={16} s="#06205A" so={0.55} lo={0.6} e={0.9} ex={36} />
    <Vol id="btCarne" b={16} s="#6A1030" so={0.5} lo={0.45} e={0.4} ex={24} tex={['0.05', 1.6]} />
    <Vol id="btAmarV" b={12} s="#8A5A00" so={0.5} lo={0.6} e={0.7} ex={30} />
    <Vol id="btBacV" b={12} s="#1E5A1A" so={0.5} lo={0.55} e={0.7} ex={28} />
    <G id="btBeet" cx="38%" cy="30%" r="80%" c={[[0, '#F25C9A'], [0.45, '#C21C62'], [1, '#55072C']]} />
    <G id="btRaja" cx="50%" cy="50%" r="50%" c={[[0, '#FFC2DA'], [0.14, '#E0347A'], [0.28, '#FF8CBA'], [0.42, '#C41A62'], [0.56, '#F27AAE'], [0.72, '#B0124F'], [0.88, '#E25A96'], [0.95, '#7A0838'], [1, '#4A0424']]} />
    <G id="btHoja" c={[[0, '#A8E888'], [0.6, '#4FAE48'], [1, '#2A6E30']]} />
    <G id="btBac" c={[[0, '#DFFFAE'], [0.5, '#8FD65A'], [1, '#3E8A34']]} />
    <G id="btBacG" c={[[0, '#D8DCE0'], [1, '#6A7480']]} />
    <G id="btAmar" c={[[0, '#FFF6B8'], [0.5, '#FFD23A'], [1, '#D89A10']]} />
    <G id="btBot" cx="32%" cy="28%" c={[[0, '#C8EEFF'], [0.4, '#45A8F5'], [1, '#0E4AA8']]} />
    <G id="btGota" c={[[0, '#FFF0F6'], [0.45, '#FF94C6'], [1, '#D2367A']]} />
    <G id="btPielP" c={[[0, '#FFDDC2'], [0.6, '#EAAA7E'], [1, '#B8754A']]} />
    <G id="btHalo" cx="50%" cy="50%" r="50%" c={[[0, '#FFF6D0', 0.85], [0.5, '#FFE08A', 0.3], [1, '#FFE08A', 0]]} />
    <G id="btHaloM" cx="50%" cy="50%" r="50%" c={[[0, '#FF8AC0', 0.75], [0.5, '#FF3D8B', 0.25], [1, '#FF3D8B', 0]]} />
    <G id="btHaloA" cx="50%" cy="50%" r="50%" c={[[0, '#BFEAFF', 0.75], [0.5, '#3AA0F0', 0.25], [1, '#3AA0F0', 0]]} />
    <G id="btHaloV" cx="50%" cy="50%" r="50%" c={[[0, '#C8FFB0', 0.8], [0.5, '#6FD65A', 0.25], [1, '#6FD65A', 0]]} />
    <G id="btNO" cx="50%" cy="50%" r="50%" c={[[0, '#FFFFFF'], [0.6, '#FFFDE8'], [1, '#FFE89A']]} />
    <G id="btRoja" cx="38%" cy="32%" c={[[0, '#FF9AA8'], [0.5, '#E0304C'], [1, '#8E1028']]} />
    <G id="btLengua" cx="50%" cy="30%" r="75%" c={[[0, '#FFB4C4'], [0.55, '#F07A96'], [1, '#B83A5E']]} />
    <G id="btPollo" c={[[0, '#FFE8BE'], [0.6, '#E8B878'], [1, '#B87A40']]} />
    <linearGradient id="btJugo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FF4A98" /><stop offset="0.5" stopColor="#D0186A" /><stop offset="1" stopColor="#6E0838" /></linearGradient>
    <linearGradient id="btVidrio" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#fff" stopOpacity="0.42" /><stop offset="0.16" stopColor="#fff" stopOpacity="0.08" /><stop offset="0.8" stopColor="#fff" stopOpacity="0.04" /><stop offset="1" stopColor="#fff" stopOpacity="0.32" /></linearGradient>
    <linearGradient id="btNoche" x1="0" y1="0" x2="0.2" y2="1"><stop offset="0" stopColor="#0A1222" /><stop offset="0.45" stopColor="#1A2A48" /><stop offset="1" stopColor="#26406A" /></linearGradient>
    <linearGradient id="btHaz" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#FFE7A0" stopOpacity="0.5" /><stop offset="1" stopColor="#FFE7A0" stopOpacity="0" /></linearGradient>
    <linearGradient id="btHazF" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#CFEFFF" stopOpacity="0.55" /><stop offset="1" stopColor="#CFEFFF" stopOpacity="0" /></linearGradient>
    <linearGradient id="btMadera" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#C08450" /><stop offset="1" stopColor="#6A3E20" /></linearGradient>
    <linearGradient id="btMaderaO" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#5A3A2A" /><stop offset="1" stopColor="#24160E" /></linearGradient>
    <linearGradient id="btTaquilla" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#2E7A5A" /><stop offset="0.5" stopColor="#3E9A72" /><stop offset="1" stopColor="#24604A" /></linearGradient>
    <linearGradient id="btTunel" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3A0614" /><stop offset="0.5" stopColor="#8A1428" /><stop offset="1" stopColor="#3A0614" /></linearGradient>
    <linearGradient id="btMusculo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#F49AAA" /><stop offset="1" stopColor="#C8506A" /></linearGradient>
    <linearGradient id="btPaladar" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#4A0A1E" /><stop offset="0.6" stopColor="#A8304E" /><stop offset="1" stopColor="#D85A78" /></linearGradient>
    <linearGradient id="btGarganta" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#5A0A20" /><stop offset="1" stopColor="#1A0208" /></linearGradient>
  </defs>
);

// ═══════════════════════ piezas ═══════════════════════

// Beti: betabel con hojas, raíz y gorra de corredor
const Beti: React.FC<{t: number; x: number; y: number; s?: number; r?: number; boca?: Boca; mx?: number; my?: number; gorra?: boolean; bL?: number; bR?: number; sq?: number; pies?: number; rubor?: number; sudor?: number; brazos?: boolean}> = ({t, x, y, s = 1, r = 0, boca = 'feliz', mx = 0, my = 0, gorra = true, bL = -30, bR = -30, sq = 0, pies = 0, rubor = 0, sudor = 0, brazos = true}) => {
  const hoja = Math.sin(t * 2.4) * 5;
  const brazo = (l: number, a: number) => {
    const ar = (a * Math.PI) / 180, x0 = l * 140, y0 = 30;
    const e = {x: x0 + l * Math.cos(ar) * 60, y: y0 - Math.sin(ar) * 60};
    const h = {x: e.x + l * Math.cos(ar + 0.5) * 55, y: e.y - Math.sin(ar + 0.5) * 55};
    return (
      <g key={l}>
        <path d={`M${x0} ${y0} Q${e.x} ${e.y} ${h.x} ${h.y}`} stroke="#7E0C40" strokeWidth={17} fill="none" strokeLinecap="round" />
        <circle cx={h.x} cy={h.y} r={18} fill="#D83A78" />
        <circle cx={h.x - 5} cy={h.y - 6} r={6} fill="#FFB0D0" opacity={0.6} />
      </g>
    );
  };
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s * (1 + sq * 0.1)} ${s * (1 - sq * 0.1)})`}>
      <g filter="url(#vHoja)">
        {[-1, 0, 1].map((k) => (
          <g key={k} transform={`rotate(${k * 28 + hoja * (1 + k * 0.4)} 0 -120)`}>
            <path d={`M0 -120 Q${k * 8} -190 ${k * 10} -250`} stroke="#D0225E" strokeWidth={14} fill="none" strokeLinecap="round" />
            <path d={`M${k * 10} -244 C${k * 10 - 66} -280 ${k * 10 - 58} -380 ${k * 10} -410 C${k * 10 + 58} -380 ${k * 10 + 66} -280 ${k * 10} -244 Z`} fill="url(#btHoja)" />
            <path d={`M${k * 10} -250 L${k * 10} -395 M${k * 10} -300 l-30 -22 M${k * 10} -300 l30 -22 M${k * 10} -345 l-24 -20 M${k * 10} -345 l24 -20`} stroke="#C02A5A" strokeWidth={5} fill="none" strokeLinecap="round" opacity={0.85} />
          </g>
        ))}
      </g>
      {pies > 0 ? [-1, 1].map((l) => {
        const w = Math.sin(t * 11 + (l > 0 ? Math.PI : 0)) * 26 * pies;
        return <g key={`p${l}`}><path d={`M${l * 36} 140 Q${l * 44 + w * 0.5} 200 ${l * 40 + w} ${150 + 110 * pies}`} stroke="#9E1452" strokeWidth={16} fill="none" strokeLinecap="round" /><path d={`M${l * 40 + w} ${150 + 110 * pies} l${l * 26} 8 M${l * 40 + w} ${150 + 110 * pies} l${l * 4} 22`} stroke="#E8C8A8" strokeWidth={6} strokeLinecap="round" /></g>;
      }) : null}
      <g filter="url(#btPiel)">
        <path d="M-24 150 Q-10 250 6 336 Q16 250 28 150 Z" fill="#8E1048" />
        <path d="M0 -150 C96 -150 160 -82 158 8 C156 96 84 148 24 164 Q0 170 -24 164 C-84 148 -156 96 -158 8 C-160 -82 -96 -150 0 -150 Z" fill="url(#btBeet)" />
      </g>
      <path d="M6 260 q-24 14 -36 40 M10 210 q22 10 30 30 M4 300 q14 12 12 30" stroke="#E8B8C8" strokeWidth={4} fill="none" strokeLinecap="round" opacity={0.7} />
      {[-40, 30, 92].map((yy, i) => <path key={i} d={`M${-130 + i * 10} ${yy} Q0 ${yy + 30} ${130 - i * 10} ${yy}`} stroke="#5A0630" strokeWidth={4} fill="none" opacity={0.28} />)}
      <path d="M-108 -70 Q-90 -118 -36 -132" stroke="#FFD0E4" strokeWidth={12} fill="none" strokeLinecap="round" opacity={0.5} />
      {gorra ? (
        <g transform="rotate(-8)">
          <path d="M-118 -92 C-118 -196 118 -196 118 -92 Z" fill={AMAR} />
          <path d="M-118 -92 C-118 -196 118 -196 118 -92 Z" fill="url(#btAmar)" opacity={0.7} />
          <path d="M-40 -178 C-30 -150 -28 -120 -30 -94 M40 -178 C30 -150 28 -120 30 -94" stroke={MAG} strokeWidth={10} fill="none" />
          <path d="M60 -100 Q176 -112 214 -82 Q160 -72 60 -84 Z" fill="#E0A818" />
          <path d="M-90 -132 Q-70 -168 -20 -178" stroke="#fff" strokeWidth={9} fill="none" opacity={0.55} strokeLinecap="round" />
          <circle cx={0} cy={-184} r={10} fill={MAG} />
        </g>
      ) : null}
      {brazos ? <>{brazo(-1, bL)}{brazo(1, bR)}</> : null}
      <Cara t={t} x={0} y={4} s={0.72} sep={58} mx={mx} my={my} boca={boca} />
      {rubor > 0 ? <g opacity={rubor}><ellipse cx={-92} cy={50} rx={36} ry={20} fill="#FF2F7A" /><ellipse cx={92} cy={50} rx={36} ry={20} fill="#FF2F7A" /></g> : null}
      {sudor > 0 ? <path d="M120 -60 C130 -40 142 -26 142 -12 C142 4 120 4 120 -12 C120 -26 112 -40 120 -60 Z" fill="#BFE8FF" stroke="#4A8AC0" strokeWidth={4} opacity={sudor} transform={`translate(0 ${(t * 40) % 30})`} /> : null}
    </g>
  );
};

// Rodaja de betabel vista de frente: los anillos del corte
const Rodaja: React.FC<{x: number; y: number; s?: number; r?: number}> = ({x, y, s = 1, r = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <ellipse cx={0} cy={18} rx={128} ry={40} fill="#3A0420" />
    <g filter="url(#btCarne)"><circle r={124} fill="url(#btRaja)" /></g>
    {Array.from({length: 14}, (_, i) => { const a = (i / 14) * Math.PI * 2; return <line key={i} x1={Math.cos(a) * 18} y1={Math.sin(a) * 18} x2={Math.cos(a) * 104} y2={Math.sin(a) * 104} stroke="#FFD0E4" strokeWidth={3} opacity={0.35} />; })}
    <path d="M-80 -70 Q-40 -104 10 -108" stroke="#fff" strokeWidth={10} fill="none" opacity={0.45} strokeLinecap="round" />
  </g>
);

// Vaso de jugo (y = base). nivel 0..1, brillo = destello único, children = lo que flota dentro del jugo
const Vaso: React.FC<{t: number; x: number; y: number; s?: number; nivel?: number; brillo?: number; color?: string; children?: React.ReactNode; frente?: React.ReactNode}> = ({t, x, y, s = 1, nivel = 0.82, brillo = 0, color = 'url(#btJugo)', children, frente}) => {
  const yJ = lerp(-20, -520, nivel), hw = 135 + 35 * (-yJ / 560);
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx={0} cy={6} rx={190} ry={34} fill="#000" opacity={0.35} />
      <ellipse cx={0} cy={-560} rx={170} ry={30} fill="#fff" opacity={0.12} stroke="#E8F4FF" strokeWidth={4} strokeOpacity={0.5} />
      <g filter="url(#btLiso)">
        <path d={`M${-hw} ${yJ} L-132 -16 Q-130 -6 -116 -6 L116 -6 Q130 -6 132 -16 L${hw} ${yJ} Z`} fill={color} />
      </g>
      <ellipse cx={0} cy={yJ} rx={hw} ry={24} fill="#FF73AE" />
      <ellipse cx={-hw * 0.3} cy={yJ - 4} rx={hw * 0.4} ry={8} fill="#FFC2DC" opacity={0.6} />
      {Array.from({length: 12}, (_, i) => {
        const q = (t * (0.4 + rnd(i, 4) * 0.5) + rnd(i, 2)) % 1, yy = lerp(-30, yJ + 20, q);
        return <circle key={i} cx={(rnd(i, 7) - 0.5) * 200 + Math.sin(t * 3 + i) * 8} cy={yy} r={5 + rnd(i, 3) * 9} fill="none" stroke="#FFC8E0" strokeWidth={3} opacity={0.7 * (1 - q)} />;
      })}
      {children}
      {brillo > 0 ? <path d={`M${-hw} ${yJ} L-132 -16 L132 -16 L${hw} ${yJ} Z`} fill="#fff" opacity={brillo * 0.45} /> : null}
      {frente}
      <path d="M-170 -560 L-135 -12 Q-133 4 -116 4 L116 4 Q133 4 135 -12 L170 -560" fill="url(#btVidrio)" stroke="#EAF4FF" strokeWidth={6} strokeOpacity={0.7} />
      <rect x={-136} y={-20} width={272} height={26} rx={10} fill="#fff" opacity={0.18} />
      <path d="M-138 -500 L-110 -60" stroke="#fff" strokeWidth={16} opacity={0.4} strokeLinecap="round" />
      <path d="M128 -480 L112 -260" stroke="#fff" strokeWidth={8} opacity={0.3} strokeLinecap="round" />
      {Array.from({length: 9}, (_, i) => <ellipse key={`g${i}`} cx={-120 + rnd(i, 21) * 240} cy={-480 + rnd(i, 22) * 400} rx={5} ry={7} fill="#fff" opacity={0.45} />)}
    </g>
  );
};

// Cronómetro amarillo (ang en grados, 0 = arriba)
const Crono: React.FC<{x: number; y: number; s?: number; ang: number; r?: number; texto?: string; golpeo?: number}> = ({x, y, s = 1, ang, r = 0, texto, golpeo = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s * (1 + golpeo * 0.06)})`}>
    <rect x={-34} y={-262} width={68} height={56} rx={14} fill="#C88A10" />
    <rect x={-48} y={-282} width={96} height={30} rx={12} fill={AMAR} />
    <rect x={140} y={-200} width={50} height={36} rx={12} fill="#C88A10" transform="rotate(40 165 -182)" />
    <g filter="url(#btAmarV)"><circle r={210} fill="url(#btAmar)" /></g>
    <circle r={168} fill={CREMA} />
    <circle r={168} fill="none" stroke="#D8C8A0" strokeWidth={6} />
    {Array.from({length: 60}, (_, i) => { const a = (i / 60) * Math.PI * 2, l = i % 5 ? 12 : 28; return <line key={i} x1={Math.sin(a) * 150} y1={-Math.cos(a) * 150} x2={Math.sin(a) * (150 - l)} y2={-Math.cos(a) * (150 - l)} stroke="#3A2A20" strokeWidth={i % 5 ? 3 : 7} strokeLinecap="round" />; })}
    {texto ? <Txt x={0} y={86} s={62} c="#2A1A10">{texto}</Txt> : null}
    <g transform={`rotate(${ang})`}><path d="M-7 30 L0 -140 L7 30 Z" fill={MAG} /><circle r={18} fill={MAG2} /></g>
    <path d="M-120 -110 Q-60 -170 20 -172" stroke="#fff" strokeWidth={14} fill="none" opacity={0.6} strokeLinecap="round" />
  </g>
);

// Bacteria de la lengua con chaleco amarillo. ap = apagada (0..1), br = brazos arriba (0..1)
const Bac: React.FC<{t: number; x: number; y: number; s?: number; r?: number; boca?: Boca; mx?: number; my?: number; ap?: number; br?: number; fase?: number}> = ({t, x, y, s = 1, r = 0, boca = 'feliz', mx = 0, my = 0, ap = 0, br = 0, fase = 0}) => {
  const bal = ap > 0.5 ? 0 : Math.sin(t * 3 + fase) * 4;
  return (
    <g transform={`translate(${x} ${y}) rotate(${r + bal}) scale(${s})`}>
      <ellipse cx={0} cy={78} rx={110} ry={16} fill="#3A0A18" opacity={0.35} />
      {[0, 1, 2].map((i) => <path key={i} d={`M${-112} ${-20 + i * 20} q-24 ${Math.sin(t * 8 + i + fase) * 14} -48 0 t-40 0`} stroke={ap > 0.5 ? '#8A949C' : '#6FBE4A'} strokeWidth={6} fill="none" strokeLinecap="round" />)}
      {[-1, 1].map((l) => {
        const a = lerp(-0.6, 1.3, br) + Math.sin(t * 5 + fase + l) * 0.12;
        return <g key={l}><path d={`M${l * 96} 20 L${l * (96 + Math.cos(a) * 54)} ${20 - Math.sin(a) * 54}`} stroke={ap > 0.5 ? '#6A7480' : '#3E8A34'} strokeWidth={13} strokeLinecap="round" /><circle cx={l * (96 + Math.cos(a) * 54)} cy={20 - Math.sin(a) * 54} r={13} fill={ap > 0.5 ? '#B8C0C8' : '#B8F27A'} /></g>;
      })}
      <g filter="url(#btBacV)"><rect x={-112} y={-72} width={224} height={144} rx={72} fill={ap > 0.5 ? 'url(#btBacG)' : 'url(#btBac)'} /></g>
      {[[-60, -40], [50, -46], [70, 10]].map(([a, b], i) => <circle key={i} cx={a} cy={b} r={7} fill="#2E6A26" opacity={0.35} />)}
      <path d="M-92 10 L92 10 L104 52 Q0 84 -104 52 Z" fill={ap > 0.5 ? '#B8A870' : AMAR} />
      <path d="M-98 32 L98 32" stroke={ap > 0.5 ? '#9A9A9A' : '#F4FBFF'} strokeWidth={9} />
      <path d="M-20 12 L-6 60 M20 12 L6 60" stroke="#C89A10" strokeWidth={5} opacity={0.6} />
      <Cara t={t + fase} x={0} y={-30} s={0.36} sep={56} mx={mx} my={ap > 0.5 ? 0.8 : my} boca={ap > 0.5 ? 'triste' : boca} />
      {ap > 0 ? <rect x={-112} y={-72} width={224} height={144} rx={72} fill="#4A5A70" opacity={ap * 0.35} /> : null}
    </g>
  );
};

// Maletita de nitrato (verde, NO₃) o nitrito (amarilla, NO₂). abre 0..1 levanta la tapa
const Maleta: React.FC<{x: number; y: number; s?: number; r?: number; tipo: 'no3' | 'no2'; abre?: number; o?: number}> = ({x, y, s = 1, r = 0, tipo, abre = 0, o = 1}) => {
  const v = tipo === 'no3';
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} opacity={o}>
      <ellipse cx={0} cy={50} rx={70} ry={12} fill="#000" opacity={0.25} />
      <path d="M-26 -44 L-26 -66 Q-26 -76 -16 -76 L16 -76 Q26 -76 26 -66 L26 -44" stroke={v ? '#1E6A30' : '#A87A08'} strokeWidth={10} fill="none" />
      <rect x={-72} y={-46} width={144} height={92} rx={16} fill={v ? '#3DB45A' : '#FFC633'} />
      <rect x={-72} y={-46} width={144} height={92} rx={16} fill="url(#btVidrio)" opacity={0.8} />
      <rect x={-72} y={20} width={144} height={26} rx={10} fill="#000" opacity={0.14} />
      <rect x={-52} y={-46} width={12} height={92} fill={v ? '#2A8A40' : '#D89A10'} /><rect x={40} y={-46} width={12} height={92} fill={v ? '#2A8A40' : '#D89A10'} />
      <Txt x={0} y={14} s={42} c={v ? '#fff' : '#3A2A00'}>{v ? 'NO₃' : 'NO₂'}</Txt>
      {abre > 0 ? <g transform={`rotate(${-abre * 70} -72 -46)`}><rect x={-72} y={-62} width={144} height={20} rx={8} fill={v ? '#5AD078' : '#FFE070'} /></g> : null}
    </g>
  );
};

// Óxido nítrico: destello blanco con carita
const NOx: React.FC<{t: number; x: number; y: number; s?: number; k?: number}> = ({t, x, y, s = 1, k = 1}) => (
  k <= 0 ? null : (
    <g transform={`translate(${x} ${y}) rotate(${t * 60}) scale(${s * back(k)})`}>
      <circle r={90} fill="url(#btHalo)" />
      <path d="M0 -70 Q12 -12 70 0 Q12 12 0 70 Q-12 12 -70 0 Q-12 -12 0 -70 Z" fill="url(#btNO)" />
      <g transform={`rotate(${-t * 60})`}><Cara t={t} x={0} y={-6} s={0.2} sep={52} boca="feliz" /></g>
    </g>
  )
);

// Botella de enjuague con gorra de guardia. cruza 0..1 cruza los brazos
const Botella: React.FC<{t: number; x: number; y: number; s?: number; r?: number; boca?: Boca; mx?: number; my?: number; cruza?: number; sq?: number; seria?: number}> = ({t, x, y, s = 1, r = 0, boca = 'feliz', mx = 0, my = 0, cruza = 0, sq = 0, seria = 0}) => {
  const c = ease(cruza);
  const mano = (l: number) => ({x: lerp(l * 150, -l * 70, c), y: lerp(-110, -190, c)});
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s * (1 + sq * 0.06)} ${s * (1 - sq * 0.06)})`}>
      <ellipse cx={0} cy={6} rx={150} ry={26} fill="#000" opacity={0.3} />
      {[-1, 1].map((l) => { const m = mano(l); return c < 0.5 ? <g key={l}><path d={`M${l * 116} -250 Q${l * 160} -190 ${m.x} ${m.y}`} stroke="#145AB8" strokeWidth={24} fill="none" strokeLinecap="round" /><circle cx={m.x} cy={m.y} r={24} fill="#F4F8FF" /></g> : null; })}
      <g filter="url(#btPlast)">
        <path d="M-120 -40 L-120 -330 Q-120 -392 -62 -402 L-52 -440 L52 -440 L62 -402 Q120 -392 120 -330 L120 -40 Q120 0 80 0 L-80 0 Q-120 0 -120 -40 Z" fill="url(#btBot)" />
      </g>
      <path d="M-96 -330 L-96 -60" stroke="#fff" strokeWidth={16} opacity={0.35} strokeLinecap="round" />
      <rect x={-104} y={-200} width={208} height={150} rx={22} fill="#F4FBFF" />
      <path d="M-104 -90 Q-50 -120 0 -90 T104 -90 L104 -72 Q104 -50 82 -50 L-82 -50 Q-104 -50 -104 -72 Z" fill="#7ACBFF" />
      <path d="M-30 -178 C-44 -178 -48 -160 -44 -146 C-40 -130 -36 -112 -28 -112 C-20 -112 -18 -134 0 -134 C18 -134 20 -112 28 -112 C36 -112 40 -130 44 -146 C48 -160 44 -178 30 -178 C16 -178 10 -170 0 -170 C-10 -170 -16 -178 -30 -178 Z" fill="#fff" stroke="#3A8AD8" strokeWidth={5} />
      <path d="M-62 -440 L-98 -506 Q0 -532 98 -506 L62 -440 Z" fill="#1B2A5A" />
      <rect x={-66} y={-458} width={132} height={22} rx={6} fill="#0A1230" />
      <path d="M-66 -440 Q0 -414 66 -440 L60 -432 Q0 -424 -60 -432 Z" fill="#0A1230" />
      <path d="M0 -500 l7 14 15 2 -11 10 3 15 -14 -8 -14 8 3 -15 -11 -10 15 -2 Z" fill={AMAR} />
      <Cara t={t} x={0} y={-312} s={0.5} sep={56} mx={mx} my={my} boca={boca} />
      {seria > 0 ? <path d="M-62 -364 L-18 -348 M62 -364 L18 -348" stroke="#0A1230" strokeWidth={9} strokeLinecap="round" opacity={seria} /> : null}
      {c >= 0.5 ? <g>
        <path d="M-116 -250 Q-150 -170 60 -180" stroke="#145AB8" strokeWidth={26} fill="none" strokeLinecap="round" />
        <path d="M116 -250 Q150 -200 -60 -200" stroke="#1A66C8" strokeWidth={26} fill="none" strokeLinecap="round" />
        <circle cx={60} cy={-180} r={24} fill="#F4F8FF" /><circle cx={-60} cy={-200} r={24} fill="#F4F8FF" />
      </g> : null}
    </g>
  );
};

// Corredor visto de lado (y = suelo). cae 0..1 se sienta agotado
const Corredor: React.FC<{t: number; x: number; y: number; s?: number; gorra?: string; cam?: string; vel?: number; jadeo?: number; cae?: number; boca?: Boca; fase?: number}> = ({t, x, y, s = 1, gorra = MAG, cam = '#2A3A5A', vel = 11, jadeo = 0, cae = 0, boca = 'feliz', fase = 0}) => {
  const cc = ease(cae), ph = t * vel + fase;
  const bob = Math.abs(Math.sin(ph)) * 10 * (1 - cc);
  const hip: P = {x: 0, y: lerp(-190 - bob, -70, cc)};
  const R = Math.PI / 180;
  const pierna = (i: number) => {
    const a = lerp(Math.sin(ph + i * Math.PI) * 38, 78 - i * 10, cc), fl = lerp(20 + Math.max(0, Math.cos(ph + i * Math.PI)) * 70, 8, cc);
    const knee = {x: hip.x + Math.sin(a * R) * 95, y: hip.y + Math.cos(a * R) * 95};
    const foot = {x: knee.x + Math.sin((a - fl) * R) * 95, y: knee.y + Math.cos((a - fl) * R) * 95};
    return {knee, foot};
  };
  const sh: P = {x: hip.x + lerp(24, -40, cc), y: hip.y - 128};
  const head: P = {x: sh.x + lerp(16, -6, cc), y: sh.y - 72};
  const brazo = (i: number) => {
    const a = lerp(-Math.sin(ph + i * Math.PI) * 50, 14 + i * 8, cc), b = a + lerp(95, 20, cc);
    const el = {x: sh.x + Math.sin(a * R) * 72, y: sh.y + Math.cos(a * R) * 72};
    const h = {x: el.x + Math.sin(b * R) * 64, y: el.y + Math.cos(b * R) * 64};
    return {el, h};
  };
  const piel = '#E8A97C', pielO = '#C98557';
  const Lp = (i: number, col: string) => { const p = pierna(i); return <g key={`l${i}`}><path d={`M${hip.x} ${hip.y} L${p.knee.x} ${p.knee.y} L${p.foot.x} ${p.foot.y}`} stroke={col} strokeWidth={26} fill="none" strokeLinecap="round" strokeLinejoin="round" /><ellipse cx={p.foot.x + 12} cy={p.foot.y + 4} rx={30} ry={14} fill="#F4EEDD" /><path d={`M${p.foot.x - 6} ${p.foot.y + 2} l30 0`} stroke={gorra} strokeWidth={5} /></g>; };
  const Lb = (i: number, col: string) => { const b = brazo(i); return <g key={`b${i}`}><path d={`M${sh.x} ${sh.y} L${b.el.x} ${b.el.y} L${b.h.x} ${b.h.y}`} stroke={col} strokeWidth={20} fill="none" strokeLinecap="round" strokeLinejoin="round" /><circle cx={b.h.x} cy={b.h.y} r={14} fill={col} /></g>; };
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx={0} cy={4} rx={110} ry={14} fill="#000" opacity={0.3} />
      <g filter="url(#btLiso)">
        {Lb(1, pielO)}
        {Lp(1, pielO)}
        <rect x={hip.x - 34} y={hip.y - 20} width={68} height={50} rx={18} fill="#1E2A40" />
        {Lp(0, piel)}
        <path d={`M${hip.x} ${hip.y} L${sh.x} ${sh.y}`} stroke={cam} strokeWidth={66} strokeLinecap="round" />
        <circle cx={head.x} cy={head.y} r={52} fill={piel} />
        <path d={`M${head.x - 52} ${head.y - 14} C${head.x - 52} ${head.y - 74} ${head.x + 52} ${head.y - 74} ${head.x + 52} ${head.y - 14} Z`} fill={gorra} />
        <path d={`M${head.x + 30} ${head.y - 20} Q${head.x + 90} ${head.y - 24} ${head.x + 100} ${head.y - 8} Q${head.x + 60} ${head.y - 6} ${head.x + 30} ${head.y - 10} Z`} fill={gorra} />
        {Lb(0, piel)}
      </g>
      <path d={`M${sh.x - 12} ${sh.y + 10} L${hip.x - 10} ${hip.y - 14}`} stroke="#fff" strokeWidth={8} opacity={0.25} strokeLinecap="round" />
      <Cara t={t + fase} x={head.x + 6} y={head.y - 2} s={0.34} sep={44} mx={0.7} my={cc > 0.5 ? 0.6 : 0} boca={boca} />
      {jadeo > 0 ? [0, 1, 2].map((i) => { const q = (t * 1.8 + i * 0.33) % 1; return <path key={i} d="M0 -16 C6 -6 12 0 12 8 C12 16 -12 16 -12 8 C-12 0 -6 -6 0 -16 Z" transform={`translate(${head.x - 60 + i * 50} ${head.y - 50 + q * 70}) scale(1.4)`} fill="#BFE8FF" stroke="#4A8AC0" strokeWidth={3} opacity={jadeo * (1 - q)} />; }) : null}
    </g>
  );
};

// Cinta de correr vista de lado (y = superficie de la banda)
const Cinta: React.FC<{t: number; x: number; y: number; w?: number; s?: number; vel?: number; pantalla?: string; colorP?: string}> = ({t, x, y, w = 460, s = 1, vel = 300, pantalla, colorP = AMAR}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d={`M${w / 2 - 30} 0 L${w / 2 + 40} -250`} stroke="#3A4A60" strokeWidth={18} strokeLinecap="round" />
    <rect x={w / 2 - 10} y={-300} width={120} height={70} rx={14} fill="#1A2234" stroke="#5A6A80" strokeWidth={5} />
    {pantalla ? <Txt x={w / 2 + 50} y={-250} s={44} c={colorP}>{pantalla}</Txt> : null}
    <rect x={-w / 2} y={-6} width={w} height={40} rx={20} fill="#222A38" />
    {Array.from({length: 14}, (_, i) => { const xx = -w / 2 + (((i * 40 - t * vel) % w) + w) % w; return <rect key={i} x={xx} y={-6} width={6} height={12} fill="#4A5670" />; })}
    <circle cx={-w / 2 + 20} cy={14} r={18} fill="#5A6A80" /><circle cx={w / 2 - 20} cy={14} r={18} fill="#5A6A80" />
    <rect x={-w / 2 - 10} y={30} width={w + 20} height={22} rx={10} fill="#3A4A60" />
  </g>
);

// Personita pequeña (para los ocho del estudio). on 0..1 se enciende
const Mini: React.FC<{t: number; x: number; y: number; s?: number; on?: number; i?: number}> = ({t, x, y, s = 1, on = 0, i = 0}) => {
  const k = clamp(on), cam = k > 0.5 ? ['#2F8FE8', '#E85A3A', '#3DB45A', '#8A5AE0'][i % 4] : '#4A5568';
  const saluda = Math.sin(t * 9 + i) * 20 * k;
  return (
    <g transform={`translate(${x} ${y}) scale(${s * (0.92 + 0.08 * back(k))})`} opacity={0.45 + 0.55 * k}>
      <ellipse cx={0} cy={4} rx={50} ry={10} fill="#000" opacity={0.3} />
      <path d="M-18 -60 L-20 0 M18 -60 L20 0" stroke="#2A3448" strokeWidth={16} strokeLinecap="round" />
      <rect x={-38} y={-150} width={76} height={100} rx={30} fill={cam} />
      <path d="M-36 -130 L-62 -70" stroke={cam} strokeWidth={15} strokeLinecap="round" />
      <path d={`M36 -130 L${62 + saluda * 0.3} ${-180 - saluda * 0.4}`} stroke={cam} strokeWidth={15} strokeLinecap="round" />
      <circle cx={-62} cy={-70} r={9} fill="#E8A97C" /><circle cx={62 + saluda * 0.3} cy={-180 - saluda * 0.4} r={9} fill="#E8A97C" />
      <circle cx={0} cy={-190} r={40} fill="#E8A97C" />
      <path d="M-40 -198 C-40 -246 40 -246 40 -198 Z" fill={k > 0.5 ? MAG : '#6A7488'} />
      <path d="M24 -204 Q60 -208 68 -196 Q44 -194 24 -198 Z" fill={k > 0.5 ? MAG : '#6A7488'} />
      <Cara t={t + i * 0.3} x={0} y={-186} s={0.26} sep={46} boca={k > 0.5 ? 'feliz' : 'o'} />
      {k > 0 ? <circle cx={0} cy={-120} r={110} fill="url(#btHalo)" opacity={golpe(on, 0.6, 0.4) * 0.8} /> : null}
    </g>
  );
};

// Persona a la mesa, de cintura para arriba (y = borde de la mesa). mano = mano derecha (la que se mueve)
const Persona: React.FC<{t: number; x: number; y: number; s?: number; boca?: Boca; mx?: number; my?: number; mano?: P; preocupa?: number; sudadera?: string; children?: React.ReactNode}> = ({t, x, y, s = 1, boca = 'feliz', mx = 0, my = 0, mano = {x: 120, y: -10}, preocupa = 0, sudadera = '#3A5A8A', children}) => {
  const resp = Math.sin(t * 1.6) * 3;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <g filter="url(#btLiso)">
        <path d={`M-200 20 L-190 -200 Q-170 ${-280 + resp} -80 ${-290 + resp} L80 ${-290 + resp} Q170 ${-280 + resp} 190 -200 L200 20 Z`} fill={sudadera} />
        <path d="M-60 -290 Q0 -230 60 -290" stroke="#2A4268" strokeWidth={14} fill="none" />
        <rect x={-34} y={-330 + resp} width={68} height={60} fill="#C98557" />
        <circle cx={0} cy={-420 + resp} r={108} fill="url(#btPielP)" />
        <circle cx={-104} cy={-410 + resp} r={22} fill="#D8956A" /><circle cx={104} cy={-410 + resp} r={22} fill="#D8956A" />
        <path d={`M-112 ${-430 + resp} C-120 ${-560 + resp} 120 ${-560 + resp} 112 ${-430 + resp} C90 ${-500 + resp} 30 ${-510 + resp} -10 ${-490 + resp} C-50 ${-500 + resp} -96 ${-490 + resp} -112 ${-430 + resp} Z`} fill="#3A2418" />
        <path d={`M-150 -220 Q-230 -110 -170 -20 L-40 -10`} stroke={sudadera} strokeWidth={58} fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <path d={`M150 -220 Q${lerp(220, mano.x + 60, 0.5)} ${lerp(-120, mano.y, 0.5)} ${mano.x} ${mano.y}`} stroke="#34527E" strokeWidth={58} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      </g>
      <circle cx={-40} cy={-10} r={30} fill="#E8A97C" />
      {children}
      <circle cx={mano.x} cy={mano.y} r={30} fill="#E8A97C" />
      <Cara t={t} x={0} y={-410 + resp} s={0.56} sep={58} mx={mx} my={my} boca={boca} />
      {preocupa > 0 ? <path d={`M-76 ${-450 + resp} L-30 ${-472 + resp} M76 ${-450 + resp} L30 ${-472 + resp}`} stroke="#3A2418" strokeWidth={9} strokeLinecap="round" opacity={preocupa} transform={`rotate(0)`} /> : null}
    </g>
  );
};

// Gota rosa con carita
const Gota: React.FC<{t: number; x: number; y: number; s?: number; r?: number; boca?: Boca; mx?: number; my?: number; sq?: number}> = ({t, x, y, s = 1, r = 0, boca = 'feliz', mx = 0, my = 0, sq = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s * (1 + sq * 0.12)} ${s * (1 - sq * 0.12)})`}>
    <ellipse cx={0} cy={92} rx={56} ry={10} fill="#000" opacity={0.25} />
    <g filter="url(#btLiso)"><path d="M0 -96 C30 -44 64 -10 64 26 C64 66 34 92 0 92 C-34 92 -64 66 -64 26 C-64 -10 -30 -44 0 -96 Z" fill="url(#btGota)" /></g>
    <path d="M-34 0 Q-40 30 -24 54" stroke="#fff" strokeWidth={9} fill="none" opacity={0.6} strokeLinecap="round" />
    <Cara t={t} x={0} y={18} s={0.32} sep={52} mx={mx} my={my} boca={boca} />
  </g>
);

// Reloj de pared (h, m en horas y minutos)
const Reloj: React.FC<{x: number; y: number; s?: number; h: number; m: number; frio?: boolean}> = ({x, y, s = 1, h, m, frio = false}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <g filter="url(#btLiso)"><circle r={150} fill={frio ? '#6A8AB0' : '#D8603A'} /></g>
    <circle r={124} fill={frio ? '#DDE8F4' : CREMA} />
    {Array.from({length: 12}, (_, i) => { const a = (i / 12) * Math.PI * 2; return <circle key={i} cx={Math.sin(a) * 104} cy={-Math.cos(a) * 104} r={i % 3 ? 5 : 10} fill="#2A1A10" />; })}
    <line x1={0} y1={0} x2={Math.sin(((h % 12) / 12 + m / 720) * Math.PI * 2) * 60} y2={-Math.cos(((h % 12) / 12 + m / 720) * Math.PI * 2) * 60} stroke="#2A1A10" strokeWidth={14} strokeLinecap="round" />
    <line x1={0} y1={0} x2={Math.sin((m / 60) * Math.PI * 2) * 92} y2={-Math.cos((m / 60) * Math.PI * 2) * 92} stroke="#2A1A10" strokeWidth={8} strokeLinecap="round" />
    <circle r={12} fill={MAG} />
    <path d="M-90 -70 Q-40 -116 20 -118" stroke="#fff" strokeWidth={10} fill="none" opacity={0.5} strokeLinecap="round" />
  </g>
);

// Plato con pechuga a la plancha y lentejas
const Plato: React.FC<{t: number; x: number; y: number; s?: number; caras?: boolean; mx?: number; brillo?: number; medio?: boolean}> = ({t, x, y, s = 1, caras = false, mx = 0, brillo = 0, medio = false}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={20} rx={250} ry={66} fill="#000" opacity={0.3} />
    <ellipse cx={0} cy={0} rx={240} ry={78} fill="#F4F4F0" />
    <ellipse cx={0} cy={-4} rx={180} ry={52} fill="#E4E4DE" />
    <g filter="url(#btCarne)">
      <path d={medio ? 'M-150 -10 C-150 -60 -40 -70 10 -40 C30 -20 -20 10 -60 14 C-110 16 -150 10 -150 -10 Z' : 'M-170 -10 C-170 -70 -30 -86 40 -50 C70 -30 30 16 -40 20 C-110 24 -170 14 -170 -10 Z'} fill="url(#btPollo)" />
    </g>
    {[-130, -90, -50, -10].map((xx, i) => <path key={i} d={`M${xx} -50 l40 50`} stroke="#8A5020" strokeWidth={7} opacity={0.7} strokeLinecap="round" />)}
    {Array.from({length: medio ? 16 : 30}, (_, i) => <ellipse key={i} cx={60 + rnd(i, 51) * 110} cy={-34 + rnd(i, 52) * 50} rx={10} ry={7} fill={i % 3 ? '#8A5A30' : '#6A4020'} stroke="#4A2A10" strokeWidth={2} />)}
    {[0, 1, 2].map((i) => <path key={`h${i}`} d={`M${20 + i * 30} -54 q8 -16 18 0 q-8 10 -18 0`} fill="#4FAE48" />)}
    {brillo > 0 ? <ellipse cx={0} cy={-10} rx={230} ry={70} fill="url(#btHalo)" opacity={brillo} /> : null}
    {caras ? <><Cara t={t} x={-80} y={-28} s={0.24} sep={52} mx={mx} boca="feliz" /><Cara t={t + 0.5} x={118} y={-12} s={0.2} sep={52} mx={mx} boca="feliz" /></> : null}
  </g>
);

// Zapatillas de correr (par)
const Zapas: React.FC<{x: number; y: number; s?: number; r?: number; t: number; salto?: number}> = ({x, y, s = 1, r = 0, t, salto = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    {[0, 1].map((i) => {
      const hop = salto * Math.abs(Math.sin(t * 12 + i * 1.6)) * 30;
      return (
        <g key={i} transform={`translate(${i * 110} ${-hop})`}>
          <ellipse cx={0} cy={hop + 10} rx={80} ry={12} fill="#000" opacity={0.3} />
          <path d="M-80 0 L-70 -50 Q-40 -70 -10 -60 L30 -30 Q76 -24 84 -6 L84 4 L-80 4 Z" fill={i ? '#E85A3A' : '#FF7A50'} />
          <rect x={-82} y={-6} width={168} height={14} rx={7} fill="#F4EEDD" />
          <path d="M-40 -56 L-10 -30 M-30 -62 L0 -36" stroke="#fff" strokeWidth={5} strokeLinecap="round" />
          <path d="M-60 -30 Q-20 -40 20 -20" stroke="#fff" strokeWidth={6} fill="none" opacity={0.5} />
        </g>
      );
    })}
  </g>
);

// Cuaderno: tacha = tachones (0..1), error = X roja, cerrado
const Cuaderno: React.FC<{x: number; y: number; s?: number; r?: number; tacha?: number; error?: number; cerrado?: boolean}> = ({x, y, s = 1, r = 0, tacha = 0, error = 0, cerrado = false}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <rect x={-150} y={-100} width={300} height={200} rx={10} fill="#000" opacity={0.25} transform="translate(8 10)" />
    {cerrado ? <><rect x={-150} y={-100} width={300} height={200} rx={14} fill="#3DB45A" /><rect x={-150} y={-100} width={30} height={200} fill="#2A8A40" /><rect x={-60} y={-40} width={150} height={60} rx={8} fill={CREMA} /></> : (
      <>
        <rect x={-150} y={-100} width={300} height={200} rx={10} fill="#FFFDF4" />
        {[0, 1, 2, 3, 4].map((i) => <line key={i} x1={-130} y1={-66 + i * 36} x2={130} y2={-66 + i * 36} stroke="#A8C8E8" strokeWidth={3} />)}
        <line x1={-100} y1={-100} x2={-100} y2={100} stroke="#F08080" strokeWidth={3} />
        {[0, 1, 2, 3].map((i) => <Txt key={i} x={-80 + (i % 2) * 110} y={-46 + i * 36} s={30} c="#3A3A5A" a="start" w={600}>{['165?', '+230', '=??', '31g?'][i]}</Txt>)}
        {Array.from({length: 5}, (_, i) => { const k = clamp(tacha * 5 - i); return k > 0 ? <path key={`t${i}`} d={`M${-110 + rnd(i, 61) * 60} ${-60 + i * 34} l${170 * k} ${(rnd(i, 62) - 0.5) * 20}`} stroke="#2A2A4A" strokeWidth={7} strokeLinecap="round" /> : null; })}
        {error > 0 ? <path d="M-80 -60 L80 60 M80 -60 L-80 60" stroke="#E0304C" strokeWidth={18} strokeLinecap="round" opacity={clamp(error * 3)} transform={`scale(${back(clamp(error * 2))})`} /> : null}
      </>
    )}
  </g>
);

// Calendario de pared con casillas tachadas
const Calendario: React.FC<{x: number; y: number; s?: number; n: number; t: number}> = ({x, y, s = 1, n, t}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <g filter="url(#btLiso)"><rect x={-180} y={-160} width={360} height={320} rx={20} fill={CREMA} /></g>
    <rect x={-180} y={-160} width={360} height={70} rx={20} fill={MAG} />
    <circle cx={-100} cy={-160} r={12} fill="#444" /><circle cx={100} cy={-160} r={12} fill="#444" />
    {Array.from({length: 6}, (_, i) => {
      const cx = -110 + (i % 3) * 110, cy = -30 + Math.floor(i / 3) * 100, k = clamp(n - i);
      return (
        <g key={i}>
          <rect x={cx - 44} y={cy - 38} width={88} height={76} rx={10} fill="#fff" stroke="#D8C8B0" strokeWidth={4} />
          <Txt x={cx} y={cy + 14} s={42} c="#8A7A6A">{String(i + 1)}</Txt>
          {k > 0 ? <path d={`M${cx - 30} ${cy - 24} L${lerp(cx - 30, cx + 30, k)} ${lerp(cy - 24, cy + 24, k)} M${cx + 30} ${cy - 24} L${lerp(cx + 30, cx - 30, clamp(k * 2 - 1))} ${lerp(cy - 24, cy + 24, clamp(k * 2 - 1))}`} stroke={MAG} strokeWidth={11} strokeLinecap="round" /> : null}
        </g>
      );
    })}
  </g>
);

// Jarra medidora de medio litro (y = base). nivel 0..1
const Jarra: React.FC<{t: number; x: number; y: number; s?: number; nivel: number}> = ({t, x, y, s = 1, nivel}) => {
  const yJ = lerp(-10, -440, nivel), hw = 170 + 20 * (-yJ / 480);
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx={0} cy={8} rx={220} ry={36} fill="#000" opacity={0.35} />
      <path d="M190 -400 Q300 -380 290 -240 Q280 -130 180 -110" stroke="#EAF4FF" strokeWidth={26} fill="none" opacity={0.5} />
      {nivel > 0.01 ? <g filter="url(#btLiso)"><path d={`M${-hw} ${yJ} L-170 -14 Q-168 -4 -150 -4 L150 -4 Q168 -4 170 -14 L${hw} ${yJ} Z`} fill="url(#btJugo)" /></g> : null}
      {nivel > 0.01 ? <ellipse cx={0} cy={yJ} rx={hw} ry={22} fill="#FF73AE" /> : null}
      {Array.from({length: 8}, (_, i) => { const q = (t * 0.7 + rnd(i, 9)) % 1; return nivel > 0.1 ? <circle key={i} cx={(rnd(i, 5) - 0.5) * 240} cy={lerp(-20, yJ + 20, q)} r={6 + rnd(i) * 8} fill="none" stroke="#FFC8E0" strokeWidth={3} opacity={0.7 * (1 - q)} /> : null; })}
      <path d="M-190 -480 L-170 -10 Q-168 4 -150 4 L150 4 Q168 4 170 -10 L190 -480 L230 -500 L-190 -480" fill="url(#btVidrio)" stroke="#EAF4FF" strokeWidth={6} strokeOpacity={0.75} />
      {[0.25, 0.5, 0.75, 1].map((q, i) => <g key={i}><line x1={-150} y1={lerp(-10, -440, q)} x2={i % 2 ? -100 : -120} y2={lerp(-10, -440, q)} stroke="#fff" strokeWidth={6} opacity={0.8} /></g>)}
      <path d="M-170 -440 L-150 -60" stroke="#fff" strokeWidth={14} opacity={0.35} strokeLinecap="round" />
    </g>
  );
};

// Bolsa de deporte
const Bolsa: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={110} rx={240} ry={24} fill="#000" opacity={0.35} />
    <path d="M-150 -60 Q0 -200 150 -60" stroke="#1A2A4A" strokeWidth={22} fill="none" />
    <g filter="url(#btLiso)"><rect x={-230} y={-80} width={460} height={190} rx={90} fill="#2A4A8A" /></g>
    <rect x={-230} y={-10} width={460} height={20} fill={AMAR} opacity={0.9} />
    <rect x={-60} y={-60} width={120} height={60} rx={14} fill="#1E3A6A" />
    <path d="M-180 -40 Q-120 -76 -40 -76" stroke="#fff" strokeWidth={10} fill="none" opacity={0.35} strokeLinecap="round" />
  </g>
);

// Motas de luz que flotan
const Motas: React.FC<{t: number; n?: number; x0?: number; y0?: number; w?: number; h?: number; c?: string; o?: number; seed?: number}> = ({t, n = 14, x0 = 0, y0 = 500, w = 1080, h = 1100, c = '#FFE7A8', o = 0.35, seed = 1}) => (
  <g>{Array.from({length: n}, (_, i) => <circle key={i} cx={x0 + rnd(i, 71 + seed) * w + Math.sin(t * 0.8 + i) * 24} cy={y0 + (((rnd(i, 72 + seed) * h - t * (16 + rnd(i, seed) * 20)) % h) + h) % h} r={3 + rnd(i, 73 + seed) * 5} fill={c} opacity={o} />)}</g>
);

// Azulejos con junta y brillo
const Azulejos: React.FC<{x: number; y: number; w: number; h: number; l: number; c: string; j: string; brillo?: number}> = ({x, y, w, h, l, c, j, brillo = 0.12}) => {
  const nx = Math.ceil(w / l), ny = Math.ceil(h / l);
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} fill={c} />
      {Array.from({length: nx + 1}, (_, i) => <rect key={`v${i}`} x={x + i * l - 3} y={y} width={6} height={h} fill={j} />)}
      {Array.from({length: ny + 1}, (_, i) => <rect key={`h${i}`} x={x} y={y + i * l - 3} width={w} height={6} fill={j} />)}
      {Array.from({length: nx * ny}, (_, i) => { const a = x + (i % nx) * l, b = y + Math.floor(i / nx) * l; return <path key={i} d={`M${a + 14} ${b + l * 0.42} L${a + 14} ${b + 14} L${a + l * 0.42} ${b + 14}`} stroke="#fff" strokeWidth={5} fill="none" opacity={brillo} strokeLinecap="round" />; })}
    </g>
  );
};

// Líneas de metro (mapa) con estaciones
const Lineas: React.FC<{t: number; o?: number; y0?: number}> = ({t, o = 0.5, y0 = 0}) => {
  const L = [
    {c: MAG, d: `M-100 ${y0 + 700} L300 ${y0 + 700} L500 ${y0 + 900} L1200 ${y0 + 900}`},
    {c: AMAR, d: `M200 ${y0 + 400} L200 ${y0 + 1100} L420 ${y0 + 1320} L1200 ${y0 + 1320}`},
    {c: '#4FCB6A', d: `M-100 ${y0 + 1500} L640 ${y0 + 1500} L860 ${y0 + 1280} L860 ${y0 + 400}`},
    {c: AZUL, d: `M-100 ${y0 + 1100} L1200 ${y0 + 1100}`},
  ];
  return (
    <g opacity={o}>
      {L.map((l, i) => <path key={i} d={l.d} stroke={l.c} strokeWidth={26} fill="none" strokeLinejoin="round" />)}
      {L.map((l, i) => <path key={`p${i}`} d={l.d} stroke="#fff" strokeWidth={8} fill="none" strokeDasharray="6 70" strokeDashoffset={-t * 120 - i * 30} strokeLinecap="round" opacity={0.7} />)}
      {[[300, 700], [500, 900], [200, 1100], [860, 1100], [640, 1500], [860, 900], [420, 1320]].map(([a, b], i) => <circle key={`e${i}`} cx={a} cy={b + y0} r={22} fill="#fff" stroke="#1A2234" strokeWidth={8} />)}
    </g>
  );
};

// Signo de interrogación grande
const Interroga: React.FC<{x: number; y: number; s?: number; r?: number; c?: string; o?: number}> = ({x, y, s = 1, r = 0, c = AMAR, o = 1}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} opacity={o}>
    <path d="M-50 -60 C-50 -120 50 -120 50 -60 C50 -20 0 -10 0 30" stroke="#1A1020" strokeWidth={40} fill="none" strokeLinecap="round" opacity={0.3} transform="translate(6 8)" />
    <path d="M-50 -60 C-50 -120 50 -120 50 -60 C50 -20 0 -10 0 30" stroke={c} strokeWidth={34} fill="none" strokeLinecap="round" />
    <circle cx={0} cy={86} r={22} fill={c} />
  </g>
);

// Burbuja azul de enjuague
const Burbujas2: React.FC<{t: number; n: number; x: number; y: number; w: number; h: number; k?: number; seed?: number; c?: string}> = ({t, n, x, y, w, h, k = 1, seed = 3, c = '#9FDcff'}) => (
  <g>{Array.from({length: n}, (_, i) => { const q = (t * (0.5 + rnd(i, seed) * 0.6) + rnd(i, seed + 1)) % 1; const r = (14 + rnd(i, seed + 2) * 30) * k; return <g key={i} transform={`translate(${x + rnd(i, seed + 3) * w + Math.sin(t * 2 + i) * 16} ${y + h * (1 - q)})`} opacity={0.8 * (1 - q * 0.6)}><circle r={r} fill="#DFF4FF" fillOpacity={0.25} stroke={c} strokeWidth={4} /><circle cx={-r * 0.35} cy={-r * 0.35} r={r * 0.22} fill="#fff" /></g>; })}</g>
);

// Salpicaduras magenta (k 0..1 desde el golpe)
const Salpica: React.FC<{x: number; y: number; k: number; n?: number; s?: number; c?: string}> = ({x, y, k, n = 12, s = 1, c = '#FF3D8B'}) => (
  k <= 0 || k >= 1 ? null : <g>{Array.from({length: n}, (_, i) => { const a = -Math.PI * (0.1 + 0.8 * rnd(i, 91)), v = (260 + rnd(i, 92) * 260) * s; const px = x + Math.cos(a) * v * k, py = y + Math.sin(a) * v * k + 600 * k * k * s; return <ellipse key={i} cx={px} cy={py} rx={(12 + rnd(i, 93) * 14) * s * (1 - k * 0.5)} ry={(16 + rnd(i, 94) * 16) * s * (1 - k * 0.5)} fill={c} />; })}</g>
);

// Sobre de mensaje
const Sobre: React.FC<{s?: number; c?: string}> = ({s = 1, c = MAG}) => (
  <g transform={`scale(${s})`}>
    <rect x={-80} y={-54} width={160} height={108} rx={14} fill={c} />
    <path d="M-80 -50 L0 10 L80 -50" stroke="#fff" strokeWidth={9} fill="none" strokeLinejoin="round" />
    <path d="M-30 30 Q0 50 30 30" stroke="#FFC2DC" strokeWidth={6} fill="none" />
  </g>
);

// Chispas de golpe (una vez)
const Chispas: React.FC<{x: number; y: number; k: number; c?: string; s?: number; n?: number}> = ({x, y, k, c = AMAR, s = 1, n = 8}) => (
  k <= 0 || k >= 1 ? null : <g transform={`translate(${x} ${y}) scale(${s})`}>{Array.from({length: n}, (_, i) => { const a = (i / n) * Math.PI * 2 + 0.3, r0 = 50 + k * 110; return <line key={i} x1={Math.cos(a) * r0} y1={Math.sin(a) * r0} x2={Math.cos(a) * (r0 + 46 * (1 - k))} y2={Math.sin(a) * (r0 + 46 * (1 - k))} stroke={c} strokeWidth={12} strokeLinecap="round" />; })}</g>
);

// ═══════════════════════ fondos ═══════════════════════
// Barra de cocina nocturna vista desde arriba: azulejo oscuro, mapa de metro, rayo de luz amarilla y tabla de cortar
const FondoBarra: React.FC<{t: number}> = ({t}) => (
  <g>
    <rect x={-500} y={-500} width={2080} height={2900} fill="url(#btNoche)" />
    <Azulejos x={-420} y={-420} w={1960} h={2800} l={140} c="#1E2C48" j="#0C1426" brillo={0.1} />
    <Lineas t={t} o={0.36} />
    <path d="M-400 -300 L420 -300 L1400 1600 L260 1900 Z" fill="url(#btHaz)" opacity={0.5} />
    <ellipse cx={560} cy={1150} rx={560} ry={480} fill="url(#btHaloM)" opacity={0.45} />
    <g transform="translate(200 1450) rotate(-10)">
      <g filter="url(#vDuro)"><rect x={-280} y={-150} width={560} height={300} rx={40} fill="url(#btMadera)" /></g>
      <rect x={-280} y={-150} width={560} height={300} rx={40} fill="#fff" filter="url(#madera)" opacity={0.35} />
      <circle cx={220} cy={-96} r={22} fill="#3A2010" />
    </g>
    <Motas t={t} n={16} x0={0} y0={500} w={900} h={1200} o={0.4} />
  </g>
);

// Baño: azulejo blanco azulado, espejo, ventana con luz fría y lavabo
const FondoBano: React.FC<{t: number}> = ({t}) => (
  <g>
    <Azulejos x={-300} y={-300} w={1700} h={1640} l={120} c="#CFE2EE" j="#9EBACC" brillo={0.3} />
    <rect x={-300} y={-300} width={1700} height={800} fill="#0E1A2A" opacity={0.45} />
    <path d="M700 -300 L1400 -300 L900 1400 L200 1400 Z" fill="url(#btHazF)" opacity={0.6} />
    <g transform="translate(540 760)">
      <rect x={-380} y={-260} width={760} height={520} rx={60} fill="#8AA6BC" />
      <rect x={-360} y={-240} width={720} height={480} rx={48} fill="#4A6A88" />
      <path d="M-200 -240 L-60 -240 L-260 240 L-360 240 L-360 160 Z" fill="#fff" opacity={0.18} />
      <path d="M40 -240 L90 -240 L-110 240 L-160 240 Z" fill="#fff" opacity={0.12} />
    </g>
    <rect x={-300} y={1300} width={1700} height={700} fill="#E8EEF2" />
    <rect x={-300} y={1290} width={1700} height={30} fill="#fff" />
    <rect x={-300} y={1380} width={1700} height={700} fill="url(#btMaderaO)" />
    <rect x={-300} y={1380} width={1700} height={700} fill="#fff" filter="url(#madera)" opacity={0.2} />
    {[160, 540, 920].map((x) => <rect key={x} x={x - 8} y={1440} width={16} height={90} rx={8} fill="#C8D0D8" />)}
    <Motas t={t} n={10} x0={300} y0={500} w={700} h={800} c="#E8F8FF" o={0.4} seed={4} />
  </g>
);

// Laboratorio-cocina: pared de azulejo gris azulado, estante con matraces y mesa crema
const FondoLab: React.FC<{t: number}> = ({t}) => (
  <g>
    <Azulejos x={-300} y={-300} w={1700} h={1600} l={110} c="#5E7892" j="#3E546C" brillo={0.16} />
    <rect x={-300} y={-300} width={1700} height={760} fill="#0A1422" opacity={0.5} />
    <ellipse cx={620} cy={820} rx={620} ry={420} fill="url(#btHalo)" opacity={0.35} />
    <rect x={-300} y={640} width={1700} height={24} fill="#2A3A4C" />
    {[0, 1, 2, 3, 4].map((i) => <g key={i} transform={`translate(${120 + i * 210} 640)`}><path d="M-22 -110 L-22 -60 L-56 -4 L56 -4 L22 -60 L22 -110 Z" fill={['#FF73AE', '#9FE0FF', '#FFE070', '#B8F27A', '#FF73AE'][i]} opacity={0.55} /><rect x={-26} y={-120} width={52} height={14} rx={6} fill="#DDE8F0" opacity={0.6} /></g>)}
    <rect x={-300} y={1250} width={1700} height={800} fill="#F2E6CE" />
    <rect x={-300} y={1250} width={1700} height={800} fill="#fff" filter="url(#madera)" opacity={0.18} />
    <rect x={-300} y={1240} width={1700} height={22} fill="#FFF8EA" />
    <Motas t={t} n={10} x0={100} y0={500} w={900} h={700} o={0.3} seed={6} />
  </g>
);

// Gimnasio en el metro, de lado: pared de túnel con franja amarilla, luces que pasan y suelo
const FondoGym: React.FC<{t: number; vel?: number; calor?: number}> = ({t, vel = 420, calor = 0}) => (
  <g>
    <rect x={-400} y={-400} width={1880} height={2600} fill="url(#btNoche)" />
    <Azulejos x={-400} y={500} w={1880} h={1100} l={100} c="#24324E" j="#141C30" brillo={0.12} />
    <rect x={-400} y={780} width={1880} height={40} fill={AMAR} opacity={0.85} />
    <rect x={-400} y={830} width={1880} height={14} fill={MAG} opacity={0.8} />
    {Array.from({length: 7}, (_, i) => { const xx = ((i * 320 - t * vel) % 2240 + 2240) % 2240 - 500; return <g key={i}><rect x={xx} y={560} width={180} height={26} rx={13} fill="#FFF2C0" opacity={0.85} /><ellipse cx={xx + 90} cy={600} rx={200} ry={70} fill="url(#btHalo)" opacity={0.5} /></g>; })}
    {calor > 0 ? <rect x={-400} y={-400} width={1880} height={2600} fill="#FF3D6A" opacity={calor * 0.18} /> : null}
    <rect x={-400} y={1560} width={1880} height={700} fill="#141A28" />
    {Array.from({length: 10}, (_, i) => { const xx = ((i * 230 - t * vel * 1.3) % 2300 + 2300) % 2300 - 600; return <line key={i} x1={xx} y1={1580} x2={xx - 120} y2={2000} stroke="#2E3A52" strokeWidth={10} />; })}
  </g>
);

// Dentro de la boca: paladar, dientes de arriba y de abajo, garganta y lengua enorme. frio 0..1 = luz azul y gris
const FondoBoca: React.FC<{t: number; frio?: number}> = ({t, frio = 0}) => (
  <g>
    <rect x={-400} y={-400} width={1880} height={2800} fill="url(#btPaladar)" />
    {Array.from({length: 6}, (_, i) => <path key={i} d={`M${-100} ${420 + i * 46} Q540 ${500 + i * 60} 1180 ${420 + i * 46}`} stroke="#F48AA4" strokeWidth={10} fill="none" opacity={0.22} />)}
    <ellipse cx={540} cy={920} rx={300} ry={230} fill="url(#btGarganta)" />
    <path d={`M510 700 Q540 ${820 + Math.sin(t * 2) * 6} 570 700 Z`} fill="#E06A88" />
    <circle cx={540} cy={810 + Math.sin(t * 2) * 6} r={26} fill="#E06A88" />
    {Array.from({length: 9}, (_, i) => { const x = 60 + i * 120, y = 620 + Math.pow((i - 4) / 4, 2) * -90; return <g key={i} filter={i === 4 ? 'url(#btLiso)' : undefined}><rect x={x - 50} y={y - 90} width={100} height={120} rx={34} fill="#FFFDF4" /><path d={`M${x - 30} ${y - 70} L${x - 30} ${y}`} stroke="#fff" strokeWidth={10} opacity={0.8} strokeLinecap="round" /><rect x={x - 50} y={y - 90} width={100} height={30} fill="#E8D8C8" opacity={0.4} /></g>; })}
    <path d="M-300 1040 Q540 880 1380 1040 L1380 2100 L-300 2100 Z" fill="url(#btLengua)" />
    <path d="M540 960 Q530 1300 540 1700" stroke="#C04A6A" strokeWidth={12} fill="none" opacity={0.5} />
    {Array.from({length: 60}, (_, i) => { const yy = 1020 + rnd(i, 31) * 700, xx = -100 + rnd(i, 32) * 1280; return <ellipse key={i} cx={xx} cy={yy} rx={6 + (yy - 1000) * 0.012} ry={4 + (yy - 1000) * 0.008} fill="#FFC8D4" opacity={0.5} />; })}
    <path d="M100 1100 Q300 1060 500 1080" stroke="#fff" strokeWidth={14} fill="none" opacity={0.25} strokeLinecap="round" />
    {Array.from({length: 9}, (_, i) => { const x = 60 + i * 120, y = 1680 + Math.pow((i - 4) / 4, 2) * 80; return <rect key={i} x={x - 50} y={y - 40} width={100} height={120} rx={34} fill="#FFFDF4" opacity={0.95} />; })}
    {frio > 0 ? <rect x={-400} y={-400} width={1880} height={2800} fill="#1A3A7A" opacity={frio * 0.45} /> : null}
  </g>
);

// Superficie de la lengua de cerca: papilas en perspectiva y brillo de saliva
const FondoLengua: React.FC<{t: number}> = ({t}) => (
  <g>
    <rect x={-400} y={-400} width={1880} height={2800} fill="url(#btGarganta)" />
    <ellipse cx={540} cy={560} rx={700} ry={260} fill="#7A1A34" opacity={0.7} />
    <path d="M-400 760 Q540 640 1480 760 L1480 2400 L-400 2400 Z" fill="url(#btLengua)" />
    {Array.from({length: 9}, (_, f) => {
      const y = 790 + Math.pow(f / 8, 1.5) * 900, k = 0.35 + f * 0.11, n = 14 - f;
      return Array.from({length: n}, (_, i) => { const x = -60 + (i + (f % 2) * 0.5) * (1200 / n); return <g key={`${f}-${i}`}><ellipse cx={x} cy={y + 8 * k} rx={34 * k} ry={14 * k} fill="#A8304E" opacity={0.45} /><ellipse cx={x} cy={y} rx={30 * k} ry={22 * k} fill="#FFB0C2" /><ellipse cx={x - 8 * k} cy={y - 8 * k} rx={9 * k} ry={6 * k} fill="#fff" opacity={0.6} /></g>; });
    })}
    <path d={`M-200 ${1100 + Math.sin(t) * 10} Q300 1040 800 1120 T1400 1080`} stroke="#fff" strokeWidth={18} fill="none" opacity={0.18} strokeLinecap="round" />
  </g>
);

// Vaso sanguíneo en corte, como túnel de metro. H = media altura de la luz del vaso
const FondoTunel: React.FC<{t: number; H: number; cy?: number}> = ({t, H, cy = 1000}) => (
  <g>
    <rect x={-400} y={-400} width={1880} height={2800} fill="#5A1428" />
    {Array.from({length: 26}, (_, i) => <circle key={i} cx={rnd(i, 41) * 1300 - 100} cy={rnd(i, 42) * 1800 + 100} r={40 + rnd(i, 43) * 50} fill="#7A2238" opacity={0.6} />)}
    <rect x={-400} y={cy - H} width={1880} height={H * 2} fill="url(#btTunel)" />
    {[-1, 1].map((l) => (
      <g key={l}>
        <rect x={-400} y={l < 0 ? cy - H - 110 : cy + H} width={1880} height={110} fill="url(#btMusculo)" />
        {Array.from({length: 22}, (_, i) => { const x = -300 + i * 80; return <path key={i} d={`M${x} ${l < 0 ? cy - H - 100 : cy + H + 10} q30 50 0 90`} stroke="#B84060" strokeWidth={6} fill="none" opacity={0.5} />; })}
        <rect x={-400} y={l < 0 ? cy - H - 8 : cy + H - 4} width={1880} height={12} fill="#FFC8D4" opacity={0.6} />
      </g>
    ))}
    {Array.from({length: 8}, (_, i) => { const xx = ((i * 220 + t * 260) % 1760) - 300; return <path key={`f${i}`} d={`M${xx} ${cy + (rnd(i, 7) - 0.5) * H} l60 0 l-16 -14 M${xx + 60} ${cy + (rnd(i, 7) - 0.5) * H} l-16 14`} stroke="#7AC8FF" strokeWidth={8} fill="none" strokeLinecap="round" opacity={0.55} />; })}
  </g>
);

// Baño del metro: pared de azulejo menta y crema, puerta con cartel
const FondoAseo: React.FC<{t: number}> = ({t}) => (
  <g>
    <Azulejos x={-300} y={-300} w={1700} h={2400} l={100} c="#BFE0CC" j="#8EB8A0" brillo={0.3} />
    <rect x={-300} y={-300} width={1700} height={820} fill="#0E1E1A" opacity={0.5} />
    <rect x={-300} y={1000} width={1700} height={60} fill={MAG} opacity={0.75} />
    <path d="M-200 -300 L500 -300 L1100 1700 L300 1700 Z" fill="url(#btHaz)" opacity={0.45} />
    <rect x={-300} y={1560} width={1700} height={700} fill="#4A5A58" />
    <Motas t={t} n={10} x0={100} y0={600} w={900} h={800} o={0.35} seed={9} />
  </g>
);

// Vestuario del gimnasio: taquillas verdes, banco de madera y lámpara cálida
const FondoVestuario: React.FC<{t: number}> = ({t}) => (
  <g>
    <rect x={-300} y={-300} width={1700} height={2600} fill="#16302A" />
    {Array.from({length: 7}, (_, i) => (
      <g key={i} transform={`translate(${-120 + i * 200} 420)`}>
        <rect x={-92} y={0} width={184} height={1060} rx={10} fill="url(#btTaquilla)" />
        {[0, 1, 2, 3].map((k) => <rect key={k} x={-50} y={60 + k * 26} width={100} height={12} rx={6} fill="#1A4A38" />)}
        <rect x={50} y={420} width={16} height={70} rx={8} fill="#D8E0D8" />
        <rect x={-60} y={200} width={120} height={56} rx={10} fill="#E8F0E0" opacity={0.8} />
        <Txt x={0} y={242} s={44} c="#1A4A38">{String(11 + i)}</Txt>
      </g>
    ))}
    <ellipse cx={540} cy={700} rx={600} ry={500} fill="url(#btHalo)" opacity={0.4} />
    <rect x={-300} y={-300} width={1700} height={720} fill="#08140F" opacity={0.6} />
    <rect x={-300} y={1480} width={1700} height={800} fill="#2A3A34" />
    <Motas t={t} n={12} x0={100} y0={500} w={900} h={900} o={0.35} seed={12} />
  </g>
);

// Cocina de noche: ventana con ciudad, nevera, lámpara y mesa. calido 0..1 pasa de luz fría a cálida
const FondoCocina: React.FC<{t: number; calido: number; abierta?: number}> = ({t, calido, abierta = 0}) => (
  <g>
    <rect x={-300} y={-300} width={1700} height={2600} fill="#1A2440" />
    <rect x={-300} y={-300} width={1700} height={2600} fill="#5A3020" opacity={calido * 0.55} />
    <Azulejos x={-300} y={760} w={1700} h={520} l={90} c={calido > 0.5 ? '#E8D2B0' : '#7A90B0'} j={calido > 0.5 ? '#B89870' : '#4A6080'} brillo={0.2} />
    <g transform="translate(760 560)">
      <rect x={-230} y={-200} width={460} height={340} rx={20} fill="#0A1430" />
      <circle cx={130} cy={-110} r={44} fill="#FFF6D0" opacity={0.9} />
      {Array.from({length: 12}, (_, i) => <rect key={i} x={-210 + i * 36} y={40 - rnd(i, 3) * 120} width={30} height={200} fill="#1E2A50" />)}
      {Array.from({length: 18}, (_, i) => <rect key={`v${i}`} x={-200 + rnd(i, 5) * 400} y={-40 + rnd(i, 6) * 120} width={10} height={12} fill="#FFD870" opacity={0.7} />)}
      <rect x={-230} y={-200} width={460} height={340} rx={20} fill="none" stroke="#D8C8A8" strokeWidth={20} />
      <rect x={-8} y={-200} width={16} height={340} fill="#D8C8A8" />
    </g>
    <g transform="translate(60 900)">
      <rect x={-200} y={-520} width={340} height={900} rx={30} fill="#C8D4E0" />
      <rect x={-200} y={-520} width={340} height={320} rx={30} fill="#B8C4D0" />
      <rect x={100} y={-420} width={18} height={140} rx={9} fill="#8A98A8" /><rect x={100} y={-140} width={18} height={180} rx={9} fill="#8A98A8" />
      {abierta > 0 ? <g opacity={abierta}><path d="M140 -190 L700 400 L-100 400 Z" fill="url(#btHazF)" /><rect x={-190} y={-190} width={320} height={560} fill="#EAF8FF" opacity={0.85} /></g> : null}
    </g>
    <g transform={`translate(540 0)`}>
      <line x1={0} y1={-100} x2={0} y2={560} stroke="#222" strokeWidth={6} />
      <path d="M-110 640 Q0 520 110 640 Z" fill={calido > 0.5 ? '#E8A040' : '#4A5A70'} />
      {calido > 0 ? <ellipse cx={0} cy={900} rx={700} ry={600} fill="url(#btHalo)" opacity={calido * 0.75} /> : null}
    </g>
    <rect x={-300} y={1250} width={1700} height={900} fill={calido > 0.5 ? 'url(#btMadera)' : 'url(#btMaderaO)'} />
    <rect x={-300} y={1250} width={1700} height={900} fill="#fff" filter="url(#madera)" opacity={0.25} />
    <rect x={-300} y={1244} width={1700} height={16} fill={calido > 0.5 ? '#FFE0B0' : '#8AA0C0'} opacity={0.7} />
    <Motas t={t} n={10} x0={200} y0={600} w={700} h={600} c={calido > 0.5 ? '#FFE7A8' : '#CFEFFF'} o={0.35} seed={15} />
  </g>
);

// Mapa de metro nocturno para el cierre
const FondoMetro: React.FC<{t: number}> = ({t}) => (
  <g>
    <rect x={-400} y={-400} width={1880} height={2800} fill="url(#btNoche)" />
    {Array.from({length: 14}, (_, i) => <circle key={i} cx={rnd(i, 81) * 1080} cy={500 + rnd(i, 82) * 1200} r={60 + rnd(i, 83) * 90} fill="url(#btHaloM)" opacity={0.25} />)}
    <Lineas t={t} o={0.55} y0={60} />
    <rect x={-400} y={-400} width={1880} height={880} fill="#060C18" opacity={0.45} />
    <Motas t={t} n={16} x0={0} y0={500} w={1080} h={1200} c="#FFE070" o={0.45} seed={18} />
  </g>
);

// ═══════════════════════ escenas ═══════════════════════
// El mundo del gancho (vuelve en el último medio segundo del cierre)
const MundoBarra: React.FC<{t: number; tl: number; brillo: number; ang: number; corre: number; cartel: number}> = ({t, tl, brillo, ang, corre, cartel}) => {
  const cae = easeIn(prog(t, -0.05, tl));
  const bx = t < tl ? lerp(-150, 0, cae) : 0, by = t < tl ? lerp(-740, -450, cae) : -450 + Math.sin(t * 5) * 6;
  const sq = golpe(t, tl, 0.35);
  return (
    <g>
      <FondoBarra t={t} />
      <g opacity={cartel}>
        <rect x={70} y={520} width={470} height={86} rx={18} fill="#0E1626" stroke={AMAR} strokeWidth={6} />
        <Txt x={305} y={578} s={46} c={AMAR}>BOCA → SANGRE</Txt>
      </g>
      <Crono x={830} y={830} s={0.82} ang={ang} r={8} />
      <Cinta t={t} x={190} y={1140} w={300} s={0.75} vel={300 * corre} />
      <Corredor t={t} x={170} y={1136} s={0.42} vel={11 * corre} gorra={MAG} cam="#3A2A5A" />
      <Rodaja x={190} y={1450} s={0.82} r={-10} />
      <ellipse cx={580} cy={1080} rx={420} ry={420} fill="url(#btHaloM)" opacity={0.5 + brillo * 0.5} />
      <Vaso t={t} x={590} y={1500} s={1.25} nivel={0.8} brillo={brillo}
        frente={<path d="M-161 -420 L-132 -16 Q-130 -6 -116 -6 L116 -6 Q130 -6 132 -16 L161 -420 Z" fill="url(#btJugo)" opacity={0.62} />}>
        {[0, 1, 2].map((i) => <Maleta key={i} tipo="no3" x={-80 + i * 80} y={-130 - i * 70 + Math.sin(t * 2 + i) * 10} s={0.55} r={Math.sin(t * 1.5 + i) * 14} />)}
        <Beti t={t} x={bx} y={by} s={0.5} sq={sq} r={t < tl ? -20 + cae * 20 : Math.sin(t * 4) * 4} boca="risa" bL={70} bR={70} mx={-0.2} my={-0.4} />
      </Vaso>
      <Salpica x={590} y={985} k={prog(t, tl, tl + 0.75)} n={14} s={1} />
      <Chispas x={590} y={1500 - 300 * 1.25} k={prog(t, tl + 0.35, tl + 0.8) * (brillo > 0 ? 1 : 1)} c="#FFE0F0" s={1.5} />
      <g filter="url(#b8)" opacity={0.85}>
        <path d={`M1000 1980 C900 1800 920 1640 1040 1560 C1120 1660 1120 1820 1000 1980 Z`} fill="#3E8A34" transform={`rotate(${Math.sin(t * 1.2) * 4} 1000 1980)`} />
        <path d="M-40 1900 C-20 1760 60 1700 140 1720 C120 1820 60 1880 -40 1900 Z" fill="#2E6A26" />
      </g>
    </g>
  );
};

// e0 · «¿Un vaso de jugo de betabel te deja entrenar más tiempo?»
const EscGancho: React.FC<E> = ({t, d, c}) => {
  const tB = c('betabel'), tE = c('entrenar'), tM = c('más');
  const z = lerp(1, 1.1, ease(prog(t, 0, 1.8))) + 0.5 * easeIn(prog(t, 1.85, d));
  const fy = lerp(1030, 990, ease(prog(t, 1.6, d)));
  return (
    <g>
      <LuzDefs /><BtDefs />
      <Cam z={z} fx={575} fy={fy}>
        <MundoBarra t={t} tl={0.3} brillo={golpe(t, tB, 0.6)} ang={t * 140 + easeIn(prog(t, tM - 0.1, d)) * 900} corre={t > tE ? 1.7 : 0.6} cartel={1 - prog(t, 1.7, 1.85)} />
      </Cam>
      <Vin />
    </g>
  );
};

// e1 · «Y por qué el enjuague bucal lo estropea.»
const EscEnjuague: React.FC<E> = ({t, d, c}) => {
  const tE = c('enjuague'), tS = c('estropea');
  const paso = back(prog(t, tE - 0.05, tE + 0.25));
  const z = 1.1 + 0.05 * prog(t, 0, d) + 0.1 * easeOut(prog(t, tE, tE + 0.2));
  const tapa = easeIn(prog(t, d - 0.32, d));
  const rojo = t > tS;
  return (
    <g>
      <LuzDefs /><BtDefs />
      <Cam z={z} fx={600} fy={910}>
        <FondoBano t={t} />
        <g transform={`translate(330 700) rotate(${-4 + golpe(t, tS, 0.4) * 8}) scale(${1 + golpe(t, tS, 0.3) * 0.15})`}>
          <rect x={-175} y={-62} width={350} height={124} rx={22} fill={rojo ? '#E0304C' : '#DDE3E8'} stroke="#fff" strokeWidth={8} />
          <Txt x={0} y={18} s={52} c={rojo ? '#fff' : '#7A8590'}>NO PASAR</Txt>
        </g>
        <ellipse cx={560} cy={1318} rx={230} ry={30} fill="#B8C8D4" />
        <path d="M120 1300 L120 1190 Q120 1150 170 1150 L262 1150" stroke="#C8D4DE" strokeWidth={34} fill="none" strokeLinecap="round" />
        <path d="M120 1300 L120 1190 Q120 1150 170 1150 L262 1150" stroke="#fff" strokeWidth={8} fill="none" strokeLinecap="round" opacity={0.6} />
        <g transform={`rotate(${Math.sin(t * 3) * 10} 262 1160)`}>
          <line x1={262} y1={1160} x2={262} y2={1200} stroke="#333" strokeWidth={4} />
          <Crono x={262} y={1262} s={0.24} ang={t * 220} />
        </g>
        <Vaso t={t} x={420} y={1300} s={0.32} nivel={0.7} />
        <Beti t={t} x={250} y={1205} s={0.4} boca="o" sudor={prog(t, tE, tE + 0.2)} mx={1} my={-0.2} bL={10} bR={50} r={-golpe(t, tS, 0.4) * 10} />
        <ellipse cx={720} cy={900} rx={380} ry={420} fill="url(#btHaloA)" opacity={0.55} />
        {t > tE ? <Burbujas2 t={t - tE} n={12} x={540} y={520} w={360} h={420} k={prog(t, tE, tE + 0.3)} /> : null}
        <Botella t={t} x={720} y={1300 + paso * 16} s={1.12 + paso * 0.14} boca={t < tE ? 'feliz' : t < tS ? 'o' : 'triste'} seria={prog(t, tS - 0.1, tS + 0.1)} cruza={prog(t, tS - 0.1, tS + 0.15)} mx={-0.8} sq={golpe(t, tE, 0.3)} />
        <g transform="translate(990 1310)">
          <rect x={-60} y={-130} width={120} height={140} rx={20} fill="#F4A8C8" />
          <rect x={-40} y={-330} width={18} height={220} rx={9} fill="#4FCB6A" transform="rotate(-10)" />
          <rect x={10} y={-320} width={18} height={210} rx={9} fill={AZUL} transform="rotate(12)" />
          <rect x={-52} y={-120} width={20} height={110} rx={10} fill="#fff" opacity={0.4} />
        </g>
      </Cam>
      {tapa > 0 ? <g>{Array.from({length: 10}, (_, i) => <circle key={i} cx={rnd(i, 5) * 1080} cy={500 + rnd(i, 6) * 1300} r={tapa * (220 + rnd(i, 7) * 200)} fill="#BFE6FF" opacity={0.85} stroke="#7AC8FF" strokeWidth={10} />)}</g> : null}
      <Vin />
    </g>
  );
};

// e2 · «Ocho hombres tomaron medio litro al día durante seis días.»
const EscOcho: React.FC<E> = ({t, d, c}) => {
  const tO = c('Ocho'), tH = c('hombres'), tM = c('medio'), tL = c('litro'), tS = c('seis'), tD = c('días');
  if (t < tM) {
    const z = 1.1 + 0.06 * prog(t, 0, tM);
    return (
      <g>
        <LuzDefs /><BtDefs />
        <Cam z={z} fx={lerp(520, 560, prog(t, 0, tM))} fy={980}>
          <FondoLab t={t} />
          <g transform={`translate(540 720) scale(${back(prog(t, tO - 0.05, tO + 0.2))})`}>
            <circle r={150} fill="url(#btHalo)" opacity={0.7} />
            <Txt x={0} y={72} s={220} c={AMAR}>8</Txt>
          </g>
          <g transform={`translate(540 860) scale(${back(prog(t, tH - 0.05, tH + 0.2))})`}><Txt x={0} y={20} s={60} c="#fff">HOMBRES</Txt></g>
          {Array.from({length: 8}, (_, i) => <Mini key={i} t={t} i={i} x={110 + i * 123} y={1215 - (i % 2) * 20} s={0.92} on={prog(t, tO + i * 0.08, tO + i * 0.08 + 0.18)} />)}
          {Array.from({length: 8}, (_, i) => <Vaso key={`v${i}`} t={t + i} x={240 + i * 100} y={1490} s={0.22} nivel={0.78} />)}
          <Beti t={t} x={105} y={1470} s={0.36} boca="risa" mx={0.6} my={-0.6} bL={60} bR={20} />
        </Cam>
        <Vin />
      </g>
    );
  }
  const u = t - tM;
  const nivel = ease(prog(t, tM + 0.05, tL + 0.45));
  const chorro = prog(t, tM, tM + 0.1) * (1 - prog(t, tL + 0.45, tL + 0.6));
  const yJ = 1480 - lerp(10, 440, nivel) * 1.1;
  return (
    <g>
      <LuzDefs /><BtDefs />
      <Cam z={1.06 + 0.05 * prog(t, tM, d)} fx={540} fy={970}>
        <FondoLab t={t} />
        <Calendario x={250} y={760} s={0.82} n={6 * ease(prog(t, tS - 0.1, tD + 0.25))} t={t} />
        <g transform={`translate(720 640) rotate(${lerp(-10, -128, ease(prog(t, tM - 0.1, tM + 0.15)))})`}>
          <g filter="url(#btLiso)"><path d="M-80 -150 L80 -150 L80 130 L-80 130 Z" fill={MAG} /><path d="M-80 -150 L0 -220 L80 -150 Z" fill="#E8508E" /></g>
          <rect x={-80} y={-60} width={160} height={110} fill={CREMA} />
          <path d="M0 -40 C34 -40 48 -10 46 12 C44 34 20 44 0 46 C-20 44 -44 34 -46 12 C-48 -10 -34 -40 0 -40 Z" fill={MAG} />
          <path d="M0 -40 Q-10 -60 -20 -70 M0 -40 Q10 -64 20 -72" stroke="#4FAE48" strokeWidth={8} fill="none" />
        </g>
        {chorro > 0 ? <path d={`M600 760 Q${598 + Math.sin(t * 20) * 4} ${(760 + yJ) / 2} 590 ${yJ}`} stroke="url(#btJugo)" strokeWidth={34 * chorro} fill="none" strokeLinecap="round" /> : null}
        <Jarra t={t} x={560} y={1480} s={1.1} nivel={nivel} />
        {chorro > 0 ? <Salpica x={590} y={yJ} k={(u * 3) % 1} n={6} s={0.4} /> : null}
        <Rot x={250} y={1050} ax={390} ay={1480 - 440 * 1.1} k={prog(t, tL - 0.05, tL + 0.25)}>500 ml</Rot>
        <Rot x={560} y={540} ax={330} ay={640} k={prog(t, tS - 0.05, tS + 0.25)}>6 DÍAS</Rot>
        <Beti t={t} x={880} y={1440} s={0.42} boca={t > tS ? 'risa' : 'o'} mx={-1} my={-0.6} bL={t > tS ? 80 : 0} bR={t > tS ? 80 : 0} sq={golpe(t, tS, 0.3)} />
        <Chispas x={330} y={640} k={prog(t, tD, tD + 0.4)} c={MAG} />
      </Cam>
      <Vin />
    </g>
  );
};

// Tanque de oxígeno a la espalda (nivel 0..1)
const Tanque: React.FC<{x: number; y: number; s?: number; nivel: number}> = ({x, y, s = 1, nivel}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-46} y={-130} width={92} height={260} rx={46} fill="#DDE8F4" />
    <rect x={-46} y={130 - 260 * nivel} width={92} height={260 * nivel} rx={Math.min(46, 130 * nivel)} fill="#45A8F5" />
    <rect x={-46} y={-130} width={92} height={260} rx={46} fill="url(#btVidrio)" stroke="#fff" strokeWidth={6} />
    <rect x={-16} y={-160} width={32} height={34} rx={6} fill="#8A98A8" />
    <Txt x={0} y={14} s={44} c="#0E2A50">O₂</Txt>
  </g>
);

// e3 · «Al mismo ritmo, gastaron menos oxígeno.»
const EscRitmo: React.FC<E> = ({t, d, c}) => {
  const tMi = c('mismo'), tR = c('ritmo'), tG = c('gastaron'), tMe = c('menos');
  const gasta = ease(prog(t, tG, d));
  const igual = back(prog(t, tMi - 0.05, tMi + 0.2)) * (1 + golpe(t, tR, 0.3) * 0.25);
  return (
    <g>
      <LuzDefs /><BtDefs />
      <Cam z={1.06} fx={lerp(520, 570, prog(t, 0, d))} fy={950}>
        <FondoGym t={t} />
        <Cinta t={t} x={470} y={1000} w={560} vel={330} pantalla="12" />
        <Tanque x={330} y={720} s={0.8} nivel={lerp(1, 0.68, gasta)} />
        <Corredor t={t} x={430} y={996} s={0.9} gorra={MAG} cam="#5A1A44" vel={11} boca="feliz" />
        <Chip x={830} y={660} texto="CON JUGO" k={prog(t, 0, 0.2)} color={MAG} tinta="#fff" s={1.2} />
        <Cinta t={t} x={470} y={1440} w={560} vel={330} pantalla="12" />
        <Tanque x={330} y={1160} s={0.8} nivel={lerp(1, 0.3, gasta)} />
        <Corredor t={t} x={430} y={1436} s={0.9} gorra="#8A94A0" cam="#3A4A5A" vel={11} boca={t > tMe ? 'o' : 'feliz'} jadeo={prog(t, tMe, tMe + 0.3)} />
        <Chip x={830} y={1100} texto="PLACEBO" k={prog(t, 0.05, 0.25)} color="#8A94A0" tinta="#fff" s={1.2} />
        <g transform={`translate(880 880) scale(${igual})`}>
          <rect x={-60} y={-40} width={120} height={26} rx={13} fill={AMAR} /><rect x={-60} y={14} width={120} height={26} rx={13} fill={AMAR} />
        </g>
        <Rot x={250} y={530} ax={330} ay={680} k={prog(t, tMe - 0.05, tMe + 0.25)}>MENOS O₂</Rot>
        <Beti t={t} x={120} y={1470} s={0.36} boca={t > tMe ? 'risa' : 'feliz'} bR={t > tMe ? 85 : 0} bL={-20} mx={0.8} my={-0.5} sq={golpe(t, tMe, 0.3)} />
      </Cam>
      <Vin />
    </g>
  );
};

// Entrada de la estación Boca: labios enormes como boca de metro
const EntradaBoca: React.FC<{t: number; luz: number}> = ({t, luz}) => (
  <g>
    <rect x={-400} y={-400} width={1880} height={2800} fill="url(#btNoche)" />
    <Azulejos x={-400} y={420} w={1880} h={1200} l={120} c="#22304E" j="#121A2E" brillo={0.12} />
    <ellipse cx={540} cy={1000} rx={560} ry={420} fill="url(#btHaloM)" opacity={0.6} />
    <g filter="url(#btCarne)"><path d="M90 1010 Q300 640 540 740 Q780 640 990 1010 Q540 1420 90 1010 Z" fill="#D8405E" /></g>
    <path d="M190 1010 Q540 820 890 1010 Q540 1250 190 1010 Z" fill="#2A0410" />
    <path d="M260 960 Q540 860 820 960 L800 1000 Q540 920 280 1000 Z" fill="#FFFDF4" />
    <path d="M200 900 Q300 760 460 770" stroke="#FFB0C0" strokeWidth={16} fill="none" opacity={0.5} strokeLinecap="round" />
    <g transform="translate(540 560)">
      <rect x={-200} y={-50} width={400} height={100} rx={20} fill="#0E1626" stroke={AMAR} strokeWidth={8} />
      <Txt x={0} y={22} s={64} c={luz > 0.5 ? AMAR : '#8A7A40'}>BOCA</Txt>
    </g>
    <rect x={-400} y={1500} width={1880} height={700} fill="#141A28" />
    <rect x={-400} y={1500} width={1880} height={26} fill={AMAR} />
    <Motas t={t} n={12} x0={100} y0={600} w={900} h={800} o={0.35} seed={21} />
  </g>
);

// e4 · «¿Cómo lo hace una raíz? Empieza en tu boca.»
const EscRaiz: React.FC<E> = ({t, d, c}) => {
  const tC = c('Cómo'), tR = c('raíz'), tEm = c('Empieza'), tBo = c('boca');
  if (t < tEm) {
    const pies = back(prog(t, tR - 0.05, tR + 0.2));
    return (
      <g>
        <LuzDefs /><BtDefs />
        <Cam z={1.1 + 0.08 * prog(t, 0, tEm)} fx={540} fy={990}>
          <EntradaBoca t={t} luz={1} />
          {[[420, 1010], [660, 1010]].map(([x, y], i) => <Bac key={i} t={t} x={x} y={y} s={0.3} fase={i} mx={i ? -0.6 : 0.6} my={0.6} boca="o" />)}
          <Interroga x={860} y={840} s={1.4 * back(prog(t, tC - 0.05, tC + 0.2))} r={Math.sin(t * 3) * 8} />
          <Beti t={t} x={480} y={1250 - golpe(t, tR, 0.35) * 60 - pies * 40} s={0.9} boca={t > tR ? 'risa' : 'o'} pies={pies} mx={0.7} my={-0.7} bL={30} bR={t > tR ? 70 : 10} />
          <Rot x={820} y={1420} ax={560} ay={1480} k={prog(t, tR, tR + 0.2)}>RAÍZ</Rot>
        </Cam>
        <Vin />
      </g>
    );
  }
  const entra = ease(prog(t, tEm, tEm + 0.9));
  const mira = t > tBo - 0.1;
  const bx = lerp(-60, 250, entra);
  return (
    <g>
      <LuzDefs /><BtDefs />
      <Cam z={lerp(1.1, 1, ease(prog(t, tEm, d)))} fx={540} fy={1060}>
        <FondoBoca t={t} />
        <path d={`M900 640 Q${910 + Math.sin(t * 2) * 8} 900 890 1120`} stroke="#FFE0EA" strokeWidth={8} fill="none" opacity={0.6} />
        <g transform="translate(540 560)">
          <line x1={-140} y1={-60} x2={-140} y2={-120} stroke="#444" strokeWidth={6} /><line x1={140} y1={-60} x2={140} y2={-120} stroke="#444" strokeWidth={6} />
          <rect x={-270} y={-50} width={540} height={96} rx={20} fill="#0E1626" stroke={mira ? AMAR : '#5A5030'} strokeWidth={8} />
          {mira ? <rect x={-270} y={-50} width={540} height={96} rx={20} fill={AMAR} opacity={golpe(t, tBo, 0.5) * 0.6} /> : null}
          <Txt x={0} y={20} s={52} c={mira ? AMAR : '#8A7A40'}>ESTACIÓN BOCA</Txt>
        </g>
        {[[230, 1330], [480, 1440], [730, 1340], [860, 1480]].map(([x, y], i) => <Bac key={i} t={t} x={x} y={y} s={0.92} fase={i * 1.3} mx={mira ? -1 : (i % 2 ? 1 : -0.4)} my={mira ? 0 : -0.5} boca={mira ? 'o' : 'feliz'} br={mira ? 0.6 : 0} r={mira ? -6 : 0} />)}
        <Interroga x={820} y={800} s={1.1 * (1 - prog(t, tBo - 0.1, tBo + 0.1))} />
        {mira ? <g transform={`translate(700 860) rotate(200) scale(${back(prog(t, tBo, tBo + 0.25))})`}><path d="M-20 -80 L20 -80 L20 0 L50 0 L0 60 L-50 0 L-20 0 Z" fill={AMAR} /></g> : null}
        <Beti t={t} x={bx} y={1150} s={0.56} pies={1} boca="feliz" mx={0.8} bR={-10} bL={-40} />
        <Maleta tipo="no3" x={bx + 95} y={1240} s={0.75} r={Math.sin(t * 11) * 6} />
      </Cam>
      <Vin />
    </g>
  );
};

// Trozo de betabel mordido con los anillos por dentro
const Bocado: React.FC<{x: number; y: number; s?: number; r?: number}> = ({x, y, s = 1, r = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <ellipse cx={0} cy={130} rx={170} ry={26} fill="#3A0A18" opacity={0.4} />
    <g filter="url(#btPiel)"><path d="M-150 -20 L-120 120 L130 130 L160 -10 L120 -60 Q60 -40 20 -70 Q-30 -40 -70 -70 Z" fill="url(#btBeet)" /></g>
    <ellipse cx={0} cy={-40} rx={150} ry={50} fill="url(#btRaja)" />
    <path d="M-70 -70 Q-30 -40 20 -70 Q60 -40 120 -60" stroke="#FFE0EE" strokeWidth={5} fill="none" opacity={0.6} />
  </g>
);

// e5 · «El betabel trae nitrato; las bacterias de tu lengua lo vuelven nitrito.»
const EscNitrato: React.FC<E> = ({t, d, c}) => {
  const tB = c('betabel'), tN = c('nitrato'), tLas = c('las'), tBa = c('bacterias'), tLe = c('lengua'), tV = c('vuelven'), tNi = c('nitrito');
  if (t < tLas) {
    const cae = easeIn(prog(t, -0.1, tB));
    return (
      <g>
        <LuzDefs /><BtDefs />
        <Cam z={1.04 + 0.07 * prog(t, 0, tLas)} fx={540} fy={1010}>
          <FondoLengua t={t} />
          <Beti t={t} x={850} y={940} s={0.55} boca="risa" mx={-0.8} my={0.5} bL={40} bR={40} />
          <Sombra x={500} y={1330} rx={200} o={cae} />
          <Bocado x={500} y={lerp(560, 1180, cae)} s={1.25} r={lerp(-30, 0, cae) + golpe(t, tB, 0.3) * 6} />
          {Array.from({length: 5}, (_, i) => {
            const k = prog(t, tN + i * 0.06, tN + i * 0.06 + 0.4);
            const ex = 540 + (i - 2) * 175, ey = 1420 + (i % 2) * 90;
            return k > 0 ? <Maleta key={i} tipo="no3" x={lerp(500, ex, k)} y={lerp(1160, ey, k) - Math.sin(k * Math.PI) * 240} s={0.95} r={(1 - k) * 200 + (i - 2) * 6} /> : null;
          })}
          <Rot x={250} y={880} ax={360} ay={1400} k={prog(t, tN + 0.1, tN + 0.35)}>NITRATO</Rot>
        </Cam>
        <Vin />
      </g>
    );
  }
  const entra = ease(prog(t, tLas, tLas + 0.4)), sube = ease(prog(t, tBa, tBa + 0.25)), abre = prog(t, tLe, tV), cambia = t > tNi;
  const sale = easeIn(prog(t, tNi + 0.05, d)) * 260;
  const X = [230, 540, 850];
  return (
    <g>
      <LuzDefs /><BtDefs />
      <Cam z={lerp(1.08, 1, ease(prog(t, tLas, d)))} fx={540} fy={1010}>
        <FondoLengua t={t + 3} />
        <path d="M-200 1470 Q540 1440 1300 1480 L1300 1580 Q540 1550 -200 1570 Z" fill="#E8F6FF" opacity={0.4} />
        {Array.from({length: 9}, (_, i) => { const xx = ((i * 180 + t * 200) % 1620) - 260; return <path key={i} d={`M${xx} 1515 l70 0`} stroke="#fff" strokeWidth={6} opacity={0.5} strokeLinecap="round" />; })}
        {X.map((x, i) => {
          const mx = lerp(-250 - i * 180, x, entra);
          return (
            <g key={i}>
              <Bac t={t} x={x} y={1160} s={1.15} fase={i} br={sube} boca={cambia ? 'risa' : t > tLe ? 'o' : 'feliz'} mx={0} my={0.8} />
              <Maleta tipo={cambia ? 'no2' : 'no3'} x={mx + (cambia ? sale : 0)} y={lerp(1490, 1280, sube) + (cambia ? sale * 0.3 : 0)} s={cambia ? 0.85 : 1.0} abre={cambia ? 0 : abre} r={cambia ? 0 : Math.sin(t * 18 + i) * abre * 8} />
              <Chispas x={x} y={1280} k={prog(t, tNi, tNi + 0.35)} c={AMAR} s={0.8} />
            </g>
          );
        })}
        <Rot x={300} y={860} ax={230} ay={1080} k={prog(t, tBa, tBa + 0.25)}>BACTERIAS</Rot>
        <Rot x={790} y={860} ax={870} ay={1250} k={prog(t, tNi, tNi + 0.2)}>NITRITO</Rot>
      </Cam>
      <Vin />
    </g>
  );
};

// Glóbulo rojo
const Glob: React.FC<{x: number; y: number; s?: number; r?: number}> = ({x, y, s = 1, r = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <ellipse rx={58} ry={38} fill="url(#btRoja)" />
    <ellipse rx={28} ry={15} fill="#A8182E" />
    <path d="M-40 -16 Q-20 -32 10 -30" stroke="#FFC2CC" strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.8} />
  </g>
);

// e6 · «En la sangre pasa a óxido nítrico, que relaja los vasos.»
const EscSangre: React.FC<E> = ({t, d, c}) => {
  const tS = c('sangre'), tO = c('óxido'), tR = c('relaja');
  const rel = ease(prog(t, tR - 0.1, tR + 0.45));
  const H = lerp(230, 420, rel), cy = 1080;
  const filas = rel > 0.3 ? [-0.55, 0, 0.55] : [0];
  const globs = (n: number) => filas.flatMap((f, j) => Array.from({length: n}, (_, i) => {
    const xx = ((i * 260 + j * 90 + t * (rel > 0.3 ? 420 : 260)) % 1820) - 360;
    return <Glob key={`${j}-${i}`} x={xx} y={cy + f * H + Math.sin(t * 4 + i) * 6} s={rel > 0.3 ? 0.9 : 1.1} r={Math.sin(t * 2 + i) * 12} />;
  }));
  const pared = (boca: Boca) => <>
    <Cara t={t} x={300} y={cy - H - 55} s={0.3} sep={60} boca={boca} my={0.6} />
    <Cara t={t + 0.7} x={790} y={cy + H + 55} s={0.3} sep={60} boca={boca} my={-0.6} />
  </>;
  if (t < tO) {
    const ent = prog(t, tS - 0.3, tS + 0.2);
    return (
      <g>
        <LuzDefs /><BtDefs />
        <Cam z={1.25} fx={lerp(420, 480, prog(t, 0, tO))} fy={1000}>
          <FondoTunel t={t} H={H} cy={cy} />
          <g opacity={ent}>{globs(7)}</g>
          {[0, 1, 2].map((i) => { const xx = ((i * 300 + t * 260) % 1200) - 120; return <Maleta key={i} tipo="no2" x={xx} y={cy - 70} s={0.6} r={Math.sin(t * 5 + i) * 8} />; })}
          <Glob x={lerp(150, 560, prog(t, 0, tO))} y={cy + 50} s={1.7} />
          <Beti t={t} x={lerp(150, 560, prog(t, 0, tO))} y={cy - 50} s={0.5} boca="risa" bR={80} bL={0} mx={0.6} />
          {pared('o')}
          <Rot x={330} y={790} ax={380} ay={cy} k={prog(t, tS, tS + 0.25)}>SANGRE</Rot>
        </Cam>
        <Vin />
      </g>
    );
  }
  return (
    <g>
      <LuzDefs /><BtDefs />
      <Cam z={lerp(0.98, 1.04, prog(t, tO, d))} fx={540} fy={1010}>
        <FondoTunel t={t} H={H} cy={cy} />
        {globs(7)}
        {[0, 1, 2, 3].map((i) => {
          const tb = tO + i * 0.12, k = prog(t, tb, tb + 0.5);
          const x0 = 220 + i * 220;
          return t < tb ? <Maleta key={i} tipo="no2" x={x0} y={cy - 40} s={0.6} /> : (
            <g key={i}>
              <Chispas x={x0} y={cy - 40} k={prog(t, tb, tb + 0.3)} c="#fff" s={0.7} />
              <NOx t={t} x={x0 + (i % 2 ? 40 : -40) * k} y={lerp(cy - 40, i % 2 ? cy + H - 60 : cy - H + 60, ease(k))} s={0.75} k={prog(t, tb, tb + 0.2)} />
            </g>
          );
        })}
        {pared(rel > 0.5 ? 'feliz' : 'o')}
        {rel > 0 && rel < 1 ? [-1, 1].map((l) => <path key={l} d={`M200 ${cy + l * (H + 20)} L880 ${cy + l * (H + 20)}`} stroke="#fff" strokeWidth={6} strokeDasharray="30 30" opacity={0.6 * (1 - rel)} />) : null}
        <Rot x={740} y={1240} ax={480} ay={cy + 30} k={prog(t, tO + 0.1, tO + 0.35)}>ÓXIDO NÍTRICO</Rot>
        <Chispas x={540} y={cy} k={prog(t, tR, tR + 0.4)} c="#FFE0EA" s={2.4} n={12} />
      </Cam>
      <Vin />
    </g>
  );
};

// e7 · «En esfuerzo intenso aguantaron minuto y medio más.»
const EscAguante: React.FC<E> = ({t, d, c}) => {
  const tEs = c('esfuerzo'), tAg = c('aguantaron'), tMin = c('minuto'), tMe = c('medio'), tMas = c('más');
  if (t < tAg) {
    const vel = lerp(11, 17, prog(t, tEs, tEs + 0.3));
    return (
      <g>
        <LuzDefs /><BtDefs />
        <Cam z={1 + 0.06 * prog(t, 0, tAg)} fx={540} fy={1060}>
          <FondoGym t={t} vel={700} calor={prog(t, tEs, tAg)} />
          <Crono x={540} y={700} s={0.5} ang={t * 400} />
          <Corredor t={t} x={300} y={1740} s={1.55} gorra="#8A94A0" cam="#3A4A5A" vel={vel} jadeo={0.4 + prog(t, tEs, tAg) * 0.6} boca="o" />
          <Corredor t={t} x={760} y={1740} s={1.55} gorra={MAG} cam="#5A1A44" vel={vel} fase={1} jadeo={0.3} boca="feliz" />
        </Cam>
        <Vin />
      </g>
    );
  }
  const f = t < tMin ? 0.864 * ease(prog(t, tAg, tMin)) : 0.864 + 0.136 * ease(prog(t, tMin, tMas));
  const W = 760, cae = prog(t, tMin, tMin + 0.4);
  const seg = Math.round(lerp(0, 675, f / 1));
  return (
    <g>
      <LuzDefs /><BtDefs />
      <Cam z={1.04 + 0.05 * prog(t, tAg, d)} fx={540} fy={990}>
        <FondoGym t={t} vel={500} calor={0.5} />
        <Crono x={540} y={700} s={0.82} ang={f * 720} texto={`${seg} s`} golpeo={golpe(t, tMas, 0.4)} />
        <g>
          <rect x={110} y={930} width={W * Math.min(f, 0.864)} height={58} rx={29} fill="#8A94A0" />
          {t > tMin ? <Txt x={110 + W * 0.864 - 18} y={974} s={44} c="#fff" a="end">583 s</Txt> : null}
          <rect x={110} y={1010} width={W * f} height={58} rx={29} fill={MAG} />
          {t > tMas - 0.1 ? <Txt x={110 + W - 18} y={1054} s={44} c="#fff" a="end">675 s</Txt> : null}
        </g>
        <Cinta t={t} x={540} y={1470} w={900} vel={400} />
        <Corredor t={t} x={330} y={1466} s={0.85} gorra="#8A94A0" cam="#3A4A5A" vel={16} jadeo={1} cae={cae} boca="o" />
        <Corredor t={t} x={720} y={1466} s={0.85} gorra={MAG} cam="#5A1A44" vel={15} jadeo={0.3} boca={t > tMas ? 'risa' : 'feliz'} />
        <Chip x={790} y={1180} texto="+92 s" k={prog(t, tMe - 0.05, tMe + 0.2)} color={AMAR} s={1.6} />
        <Beti t={t} x={110} y={1260} s={0.3} boca="risa" bL={80} bR={80} mx={1} />
        <Fuente x={540} y={1545} texto="Bailey et al. 2009" k={prog(t, tAg, tAg + 0.3)} />
      </Cam>
      <Vin />
    </g>
  );
};

// e8 · «Ojo: el enjuague mata esas bacterias y el truco puede apagarse.»
const EscApaga: React.FC<E> = ({t, d, c}) => {
  const tO = c('Ojo'), tE = c('enjuague'), tM = c('mata'), tA = c('apagarse');
  if (t < tM) {
    const ola = ease(prog(t, tE, tE + 0.5)), frente = lerp(-300, 1500, ola);
    const bx = lerp(-320, 40, back(prog(t, 0.1, 0.45))), by = 900, R = 105, S = 0.85;
    const cuello = {x: bx + 440 * S * Math.sin((R * Math.PI) / 180), y: by - 440 * S * Math.cos((R * Math.PI) / 180)};
    const pts = Array.from({length: 24}, (_, i) => { const x = -400 + i * 80; return x < frente ? `L${x} ${(1030 + Math.sin(x * 0.02 + t * 7) * 22).toFixed(1)}` : ''; }).join(' ');
    return (
      <g>
        <LuzDefs /><BtDefs />
        <Cam z={lerp(1, 1.07, prog(t, 0, tM))} fx={540} fy={1060}>
          <FondoBoca t={t} frio={prog(t, tE, tM) * 0.7} />
          {[[250, 1240], [480, 1330], [710, 1250], [880, 1380]].map(([x, y], i) => <Bac key={i} t={t} x={x} y={y} s={0.66} fase={i} boca={t > tO ? 'o' : 'feliz'} mx={t > tE ? -1 : 0} my={t > tO && t < tE ? -0.9 : 0} br={t > tE ? 1 : 0} r={t > tE ? -10 : 0} />)}
          {[0, 1].map((i) => <Maleta key={i} tipo="no3" x={380 + i * 340} y={1470} s={0.7} r={i * 10 - 5} />)}
          {t > 0.3 && ola < 1 ? <path d={`M${cuello.x} ${cuello.y} Q${cuello.x + 160} ${cuello.y + 40} ${cuello.x + 200} 1200`} stroke="#45A8F5" strokeWidth={46} fill="none" strokeLinecap="round" opacity={0.85} /> : null}
          {ola > 0 ? (
            <g>
              <path d={`M-400 2200 L-400 1030 ${pts} Q${frente + 140} 960 ${frente + 30} 1240 L${frente} 2200 Z`} fill="#2F8FE8" opacity={0.72} />
              {Array.from({length: 14}, (_, i) => { const x = -300 + i * 110; return x < frente ? <circle key={i} cx={x} cy={1030 + Math.sin(x * 0.02 + t * 7) * 22} r={16 + rnd(i, 3) * 14} fill="#EAF8FF" opacity={0.85} /> : null; })}
              <Burbujas2 t={t} n={10} x={-100} y={1000} w={Math.max(0, frente + 100)} h={500} />
            </g>
          ) : null}
          <Botella t={t} x={bx} y={by} s={S} r={R} boca="risa" seria={1} mx={0.6} my={0.6} />
        </Cam>
        <Vin />
      </g>
    );
  }
  const apag = t > tA;
  return (
    <g>
      <LuzDefs /><BtDefs />
      <Cam z={lerp(1.06, 1, ease(prog(t, tM, d)))} fx={540} fy={1060}>
        <FondoLengua t={t} />
        <rect x={-400} y={-400} width={1880} height={2800} fill="#14306A" opacity={0.45 + (apag ? 0.2 : 0)} />
        <g transform="translate(540 610)">
          <line x1={-180} y1={-60} x2={-180} y2={-130} stroke="#444" strokeWidth={6} /><line x1={180} y1={-60} x2={180} y2={-130} stroke="#444" strokeWidth={6} />
          {!apag ? <ellipse cx={0} cy={0} rx={360} ry={130} fill="url(#btHalo)" opacity={0.6} /> : null}
          <rect x={-250} y={-55} width={500} height={110} rx={22} fill="#0E1626" stroke={apag ? '#E0304C' : AMAR} strokeWidth={8} />
          <Txt x={0} y={24} s={64} c={apag ? '#FF4A5E' : AMAR}>{apag ? 'CERRADO' : 'ABIERTO'}</Txt>
        </g>
        {Array.from({length: 5}, (_, i) => {
          const ti = tM + i * 0.24, ap = ease(prog(t, ti, ti + 0.3));
          return <Bac key={i} t={t} x={140 + i * 200} y={1100 + (i % 2) * 120 + ap * 40} s={0.72} fase={i} ap={ap} r={ap * (i % 2 ? 80 : -80)} boca="o" mx={i < 2 ? -1 : 1} />;
        })}
        {[[400, 1470, -8], [560, 1490, 6], [480, 1400, 12], [690, 1470, -4]].map(([x, y, r], i) => <Maleta key={i} tipo="no3" x={x} y={y} s={0.8} r={r} />)}
        <Beti t={t} x={860} y={1360} s={0.42} boca="o" sudor={1} mx={-0.8} my={0.2} bL={60} bR={60} r={-golpe(t, tA, 0.4) * 12} />
        <Maleta tipo="no3" x={860} y={1480} s={1.15} r={-4} />
        <Burbujas2 t={t} n={12} x={0} y={900} w={1080} h={700} k={0.8} seed={7} />
      </Cam>
      <Vin />
    </g>
  );
};

// e9 · «¿Pipí rosa? Tranquilo, es el pigmento del betabel.»
const EscPipi: React.FC<E> = ({t, d, c}) => {
  const tP = c('Pipí'), tRo = c('rosa'), tT = c('Tranquilo'), tPi = c('pigmento'), tBe = c('betabel');
  if (t < tT) {
    const k = prog(t, tP - 0.1, tP + 0.35);
    return (
      <g>
        <LuzDefs /><BtDefs />
        <Cam z={1 + 0.06 * prog(t, 0, tT)} fx={540} fy={1080}>
          <FondoAseo t={t} />
          <rect x={260} y={640} width={560} height={930} rx={14} fill="#3A2A20" />
          <g filter="url(#vDuro)"><rect x={285} y={665} width={510} height={900} rx={10} fill="#E8B060" /></g>
          <rect x={320} y={700} width={440} height={380} rx={14} fill="#D89A48" /><rect x={320} y={1120} width={440} height={400} rx={14} fill="#D89A48" />
          <circle cx={740} cy={1130} r={20} fill="#C8C8C8" />
          <circle cx={540} cy={860} r={84} fill="#fff" /><Txt x={540} y={884} s={64} c="#2A6A9A">WC</Txt>
          <Beti t={t} x={850} y={1160} s={0.62} r={-14} boca="o" rubor={0.6} mx={-0.8} my={0.3} bL={60} bR={-30} />
          <Gota t={t} x={lerp(560, 380, k)} y={lerp(1560, 1360, k) - Math.sin(k * Math.PI) * 280} s={0.95} boca="o" sq={golpe(t, tRo, 0.35)} mx={0.6} my={-0.3} r={(1 - k) * 40} />
          <Interroga x={230} y={1000} s={back(prog(t, tRo - 0.05, tRo + 0.2))} c="#FF73AE" r={-10} />
        </Cam>
        <Vin />
      </g>
    );
  }
  const rev = Math.sin(prog(t, tT, tT + 0.7) * Math.PI) * 28;
  return (
    <g>
      <LuzDefs /><BtDefs />
      <Cam z={1.6} fx={540} fy={980}><FondoAseo t={t} /></Cam>
      <rect x={-50} y={-50} width={1180} height={2020} fill="#0E3A3A" opacity={0.5} />
      <Cam z={1 + 0.04 * prog(t, tT, d)} fx={540} fy={1000}>
        <ellipse cx={440} cy={1240} rx={420} ry={420} fill="url(#btHaloM)" opacity={0.8} />
        <Sombra x={430} y={1470} rx={160} />
        <Gota t={t} x={430} y={1270 + rev * 1.5} s={2.4} r={rev} boca="feliz" mx={0.5} my={0.2} />
        <g transform={`translate(800 800) scale(${back(prog(t, tT + 0.15, tT + 0.4))})`}>
          <circle r={92} fill="#3DB45A" /><path d="M-40 0 L-10 32 L44 -30" stroke="#fff" strokeWidth={20} fill="none" strokeLinecap="round" strokeLinejoin="round" />
        </g>
        <Rot x={780} y={1040} ax={520} ay={1160} k={prog(t, tPi - 0.05, tPi + 0.2)}>PIGMENTO</Rot>
        <Beti t={t} x={810} y={1400} s={0.66} boca={t > tPi ? 'risa' : 'feliz'} rubor={prog(t, tPi, tPi + 0.2)} sq={golpe(t, tPi, 0.35)} mx={-0.8} bL={70} bR={-20} />
        <g transform={`translate(620 1500) scale(${back(prog(t, tBe - 0.05, tBe + 0.2))})`}><Rodaja x={0} y={0} s={0.55} /></g>
        {Array.from({length: 22}, (_, i) => { const y = (((rnd(i, 3) * 1400 + (t - tT) * (240 + rnd(i, 4) * 200)) % 1400) + 1400) % 1400 + 480; return <rect key={i} x={rnd(i, 5) * 1080} y={y} width={16} height={26} rx={4} fill={i % 3 ? '#FF73AE' : AMAR} transform={`rotate(${t * 200 + i * 40} ${rnd(i, 5) * 1080} ${y})`} opacity={0.8} />; })}
      </Cam>
      <Vin />
    </g>
  );
};

// e10 · «Mándaselo a quien siempre se enjuaga antes de entrenar.»
const EscManda: React.FC<E> = ({t, d, c}) => {
  const tM = c('Mándaselo'), tEn = c('enjuaga'), tAn = c('antes');
  const sube = back(prog(t, tEn - 0.1, tEn + 0.2));
  const mano = {x: lerp(130, 200, sube), y: lerp(-40, -330, sube)};
  return (
    <g>
      <LuzDefs /><BtDefs />
      <Cam z={1.04 + 0.08 * prog(t, 0, d)} fx={600} fy={1010}>
        <FondoVestuario t={t} />
        <Crono x={890} y={640} s={0.3} ang={Math.floor(t * 4) * 6 + (t > tAn ? 90 : 0)} golpeo={golpe(t, tAn, 0.3)} />
        <Persona t={t} x={630} y={1440} s={0.85} boca={t > tEn ? 'risa' : 'feliz'} mx={-0.5} my={0.1} mano={mano} sudadera="#2F6A9A">
          <Botella t={t} x={mano.x} y={mano.y + 60} s={0.28} boca="feliz" />
        </Persona>
        <g filter="url(#vDuro)"><rect x={-300} y={1430} width={1700} height={60} rx={12} fill="url(#btMadera)" /></g>
        <rect x={160} y={1490} width={30} height={120} fill="#3A2A20" /><rect x={900} y={1490} width={30} height={120} fill="#3A2A20" />
        <g transform="translate(250 880) rotate(-8)">
          <rect x={-124} y={-226} width={248} height={452} rx={38} fill="#0E0E12" />
          <rect x={-108} y={-208} width={216} height={416} rx={28} fill="#2A0A1E" />
          <g transform="translate(0 -36) scale(0.9)">
            <MiniReel id="bt10" fondo="#3A0A22">
              <Vaso t={t} x={0} y={120} s={0.3} nivel={0.8} />
              <Beti t={t} x={0} y={-30} s={0.16} boca="risa" />
            </MiniReel>
          </g>
          <g transform={`translate(0 168) scale(${1 + golpe(t, tM, 0.3) * 0.3})`}><circle r={30} fill={MAG} /><path d="M-12 -14 L16 0 L-12 14 L-6 0 Z" fill="#fff" /></g>
        </g>
        <EnvioVuela t={t} t0={tM} t1={tM + 0.6} de={{x: 250, y: 860}} a={{x: 800, y: 960}} alto={260} color={MAG}><Sobre s={0.8} /></EnvioVuela>
        <g transform={`translate(860 900) scale(${back(prog(t, tM + 0.6, tM + 0.85))})`}>
          <path d="M0 30 C-60 -10 -40 -60 0 -30 C40 -60 60 -10 0 30 Z" fill="#FF3D6A" transform="scale(1.4)" />
        </g>
        <Beti t={t} x={210} y={1420} s={0.38} boca="risa" bR={60 + Math.sin(t * 10) * 25} bL={-20} mx={0.7} my={-0.3} />
        <Bolsa x={200} y={1530} s={0.72} />
      </Cam>
      <Vin />
    </g>
  );
};

// posición de la mano derecha de Beti (para que sujete cosas)
const manoBeti = (a: number, x: number, y: number, s: number): P => {
  const ar = (a * Math.PI) / 180, e = {x: 140 + Math.cos(ar) * 60, y: 30 - Math.sin(ar) * 60};
  return {x: x + (e.x + Math.cos(ar + 0.5) * 55) * s, y: y + (e.y - Math.sin(ar + 0.5) * 55) * s};
};

// e11 · «Hoy: el jugo, un par de horas antes. El enjuague, después.»
const EscRegla: React.FC<E> = ({t, d, c}) => {
  const tJ = c('jugo'), tP = c('par'), tAn = c('antes'), tEl = c('El'), tEn = c('enjuague'), tDe = c('después');
  const hrs = 4 + 2 * ease(prog(t, tP - 0.1, tAn + 0.15));
  const B = t >= tEl;
  const bx = lerp(900, 660, ease(prog(t, tEn - 0.1, tEn + 0.35)));
  const aB = t > tJ ? 75 : 10, mb = manoBeti(aB, 320, 1160, 0.55);
  const arco = prog(t, tP - 0.1, tAn + 0.15);
  const mundo = (
    <g>
      <Fondo t={t} tono="rosa" mesa={1260} />
      <line x1={150} y1={600} x2={150} y2={680} stroke="#5A3A2A" strokeWidth={6} />
      <Bolsa x={150} y={760} s={0.45} />
      <Reloj x={720} y={740} s={1} h={hrs} m={(hrs % 1) * 60} />
      {arco > 0 ? <circle cx={720} cy={740} r={190} fill="none" stroke={MAG} strokeWidth={16} pathLength={1} strokeDasharray={`${arco / 6} 1`} transform="rotate(30 720 740)" strokeLinecap="round" /> : null}
      <Rot x={700} y={1020} ax={720} ay={930} k={B ? 0 : prog(t, tAn - 0.05, tAn + 0.2)}>2 HORAS ANTES</Rot>
      <Sombra x={320} y={1305} rx={110} />
      <Beti t={t} x={320} y={1160} s={0.55} bR={aB} bL={t > tJ ? 40 : -20} boca={t > tJ ? 'risa' : 'feliz'} mx={0.6} my={-0.2} sq={golpe(t, tJ, 0.3)} />
      <Vaso t={t} x={mb.x + 6} y={mb.y + 52} s={0.18} nivel={0.8} />
      <Chispas x={mb.x} y={mb.y - 40} k={prog(t, tJ, tJ + 0.4)} c={AMAR} s={0.7} />
      <Sombra x={bx} y={1268} rx={80} />
      <Botella t={t} x={bx} y={1262} s={0.42} boca={t > tDe ? 'risa' : 'feliz'} mx={-0.6} r={t > tEn - 0.1 && t < tEn + 0.35 ? Math.sin(t * 20) * 6 : 0} />
      <Chip x={bx} y={960} texto="DESPUÉS" k={prog(t, tDe - 0.05, tDe + 0.2)} color={AZUL} tinta="#fff" s={1.25} />
      <g transform="translate(780 1420)">
        <g filter="url(#btLiso)"><rect x={-190} y={-110} width={380} height={220} rx={20} fill="#FFFDF4" /></g>
        {[0, 1].map((i) => {
          const k = prog(t, i ? tDe : tJ, (i ? tDe : tJ) + 0.25);
          return (
            <g key={i} transform={`translate(0 ${-45 + i * 92})`}>
              <rect x={-160} y={-30} width={60} height={60} rx={10} fill="#fff" stroke="#8A7A6A" strokeWidth={5} />
              {k > 0 ? <path d={`M-148 0 L-132 18 L-108 -20`} stroke="#3DB45A" strokeWidth={10} fill="none" strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={`${k} 1`} /> : null}
              <Txt x={-80} y={16} s={44} c="#3A2A20" a="start">{i ? 'ENJUAGUE' : 'JUGO'}</Txt>
            </g>
          );
        })}
      </g>
    </g>
  );
  return (
    <g>
      <LuzDefs /><BtDefs />
      {B ? <Cam z={lerp(1.36, 1.3, prog(t, tEl, d))} fx={720} fy={1200}>{mundo}</Cam> : <Cam z={1 + 0.05 * prog(t, 0, tEl)} fx={560} fy={1060}>{mundo}</Cam>}
      <Vin />
    </g>
  );
};

// Móvil boca abajo y calculadora
const MovilAbajo: React.FC<{x: number; y: number}> = ({x, y}) => (
  <g transform={`translate(${x} ${y}) rotate(-12)`}><rect x={-70} y={-30} width={140} height={60} rx={16} fill="#1A1A22" /><rect x={-50} y={-18} width={30} height={20} rx={6} fill="#3A3A44" /></g>
);

// e12 · «Entrenas, comes bien y no sabes qué falla.»
const EscProblema: React.FC<E> = ({t, d, c}) => {
  const tE = c('Entrenas'), tCo = c('comes'), tB = c('bien'), tNo = c('no'), tF = c('falla');
  const B = t >= tNo;
  const m = ease(prog(t, tNo, tNo + 0.3));
  const mano = {x: lerp(130, 100, m), y: lerp(-10, -480, m)};
  const mundo = (
    <g>
      <FondoCocina t={t} calido={0} abierta={1} />
      <Reloj x={380} y={610} s={0.42} h={10} m={2} frio />
      <line x1={880} y1={680} x2={880} y2={760} stroke="#C8C8C8" strokeWidth={5} />
      <Zapas x={830} y={880} s={0.6} r={Math.sin(t * 2) * 4 - golpe(t, tE, 0.5) * 18} t={t} salto={golpe(t, tE, 0.8)} />
      <Persona t={t} x={560} y={1250} s={0.95} boca="triste" preocupa={B ? 1 : 0.6} mx={B ? 0 : -0.3} my={0.6} mano={mano} />
      <Plato t={t} x={560} y={1360} s={0.72} medio brillo={golpe(t, tCo, 0.5) + golpe(t, tB, 0.5)} />
      <Chispas x={560} y={1340} k={prog(t, tB, tB + 0.35)} c="#FFF0B0" s={1.2} />
      <Cuaderno x={870} y={1390} s={0.62} r={8} tacha={0.3 + 0.7 * prog(t, tNo, tF)} error={prog(t, tF, tF + 0.3)} />
      <MovilAbajo x={230} y={1420} />
      <g transform="translate(180 1330) rotate(-6)"><rect x={-50} y={-70} width={100} height={140} rx={14} fill="#4A5060" /><rect x={-38} y={-58} width={76} height={34} rx={6} fill="#B8D8A0" />{Array.from({length: 9}, (_, i) => <rect key={i} x={-36 + (i % 3) * 26} y={-12 + Math.floor(i / 3) * 24} width={20} height={18} rx={4} fill="#C8CCD4" />)}</g>
      {[[330, 720], [790, 700], [860, 980], [270, 980]].map(([x, y], i) => <Interroga key={i} x={x} y={y} s={0.75 * back(prog(t, tNo + i * 0.14, tNo + i * 0.14 + 0.2))} r={Math.sin(t * 3 + i) * 10} c={i % 2 ? '#9FDcff' : AMAR} />)}
    </g>
  );
  return (
    <g>
      <LuzDefs /><BtDefs />
      {B ? <Cam z={lerp(1.32, 1.4, prog(t, tNo, d))} fx={600} fy={1010}>{mundo}</Cam> : <Cam z={1.06 + 0.05 * prog(t, 0, tNo)} fx={560} fy={1000}>{mundo}</Cam>}
      <Vin />
    </g>
  );
};

// Iconos para la pantalla
const IconoPollo: React.FC = () => (
  <g><circle r={56} fill="#FFF1DC" /><path d="M-40 6 C-40 -30 20 -38 40 -14 C50 0 30 26 -6 28 C-30 30 -40 20 -40 6 Z" fill="#E0A860" /><path d="M-24 -14 l20 30 M0 -20 l20 30" stroke="#8A5020" strokeWidth={6} strokeLinecap="round" /></g>
);
const IconoLentejas: React.FC = () => (
  <g><circle r={56} fill="#FFF1DC" /><path d="M-44 -6 Q0 60 44 -6 Z" fill="#C8E0F0" />{Array.from({length: 9}, (_, i) => <ellipse key={i} cx={-30 + (i % 5) * 15} cy={-8 + Math.floor(i / 5) * 10} rx={8} ry={6} fill="#8A5A30" />)}</g>
);

// e13 · «Con Caluru tus calorías y proteína ya vienen contadas: dejas de adivinar.»
const EscCaluru: React.FC<E> = ({t, d, c}) => {
  const tC = c('Caluru'), tCa = c('calorías'), tP = c('proteína'), tCo = c('contadas'), tD = c('dejas');
  const cerca = t >= tCa && t < tD;
  const MX = 650, MY = 990, MS = 0.74;
  const resalta = (i: number, j: number, t0: number) => {
    const k = golpe(t, t0 + i * 0.12, 0.7);
    if (k <= 0) return null;
    const cy = -380 + i * 180 + (j ? 106 : 46) - 3;
    return <rect key={`${i}${j}`} x={MX + (240 - 86) * MS} y={MY + (cy - 32) * MS} width={172 * MS} height={64 * MS} rx={32 * MS} fill="none" stroke={j ? '#3DB45A' : AMAR} strokeWidth={10} opacity={k} />;
  };
  const conf = prog(t, tD, tD + 0.9);
  const mundo = (
    <g>
      <FondoCocina t={t} calido={lerp(0.6, 1, prog(t, 0, 0.4))} abierta={0} />
      <Reloj x={380} y={610} s={0.42} h={10} m={5} />
      <ellipse cx={MX} cy={MY} rx={520} ry={620} fill="url(#btHaloV)" opacity={0.35 + golpe(t, tC, 0.8) * 0.4} />
      <Persona t={t} x={210} y={1300} s={0.74} boca={t > tD ? 'risa' : 'feliz'} mx={1} my={0.2} mano={{x: 220, y: -150}} />
      {t < tD + 0.05 ? <Interroga x={210} y={740} s={0.7 * (1 - prog(t, tD - 0.05, tD + 0.05))} c="#8A94A0" r={Math.sin(t * 2) * 6} /> : null}
      {conf > 0 && conf < 1 ? Array.from({length: 26}, (_, i) => { const a = rnd(i, 3) * Math.PI * 2, v = 200 + rnd(i, 4) * 300; return <rect key={i} x={210 + Math.cos(a) * v * conf} y={740 + Math.sin(a) * v * conf + 500 * conf * conf} width={18} height={28} rx={5} fill={i % 2 ? '#4FCB6A' : AMAR} transform={`rotate(${i * 30 + t * 300} ${210 + Math.cos(a) * v * conf} ${740 + Math.sin(a) * v * conf + 500 * conf * conf})`} opacity={1 - conf * 0.5} />; }) : null}
      <Plato t={t} x={330} y={1420} s={0.6} caras mx={1} />
      <Zapas x={640} y={1545} s={0.5} t={t} />
      <Movil id="bt13" x={MX} y={MY} s={MS * (1 + golpe(t, tC, 0.4) * 0.04)} titulo="Caluru" sub="Cena de hoy" brillo={golpe(t, tC, 0.8)} latido={golpe(t, tC, 0.5)}>
        <PantallaMacros t={t} tItems={-1} tBarras={1e9} sello="Contado" tSello={tCo}
          comidas={[{momento: 'Cena · 100 g', nombre: 'Pechuga', icono: <IconoPollo />, kcal: '165 kcal', prot: '31 g'}, {momento: 'Cena · 1 taza', nombre: 'Lentejas', icono: <IconoLentejas />, kcal: '230 kcal', prot: '18 g'}]}
          barras={[]} />
        <g transform="translate(0 60)" opacity={prog(t, tCo - 0.1, tCo + 0.15)}>
          <rect x={-322} y={-50} width={644} height={120} rx={34} fill="#FFF4D8" stroke="#06130E" strokeWidth={6} />
          <Txt x={-290} y={24} s={40} c="#06130E" a="start">Total</Txt>
          <g transform="translate(60 10)"><rect x={-90} y={-30} width={180} height={56} rx={28} fill={AMAR} /><Txt x={0} y={10} s={32} c="#06130E">395 kcal</Txt></g>
          <g transform="translate(240 10)"><rect x={-74} y={-30} width={148} height={56} rx={28} fill="#7CF0C0" /><Txt x={0} y={10} s={32} c="#06130E">49 g</Txt></g>
        </g>
      </Movil>
      {[0, 1].map((i) => resalta(i, 0, tCa))}
      {[0, 1].map((i) => resalta(i, 1, tP))}
      <Chispas x={MX + 240 * MS} y={MY - 334 * MS} k={prog(t, tCa, tCa + 0.35)} c={AMAR} s={0.8} />
      <Chispas x={MX + 240 * MS} y={MY - 274 * MS + 180 * MS} k={prog(t, tP, tP + 0.35)} c="#4FCB6A" s={0.8} />
      <Beti t={t} x={890} y={1480} s={0.34} boca="risa" bL={40} bR={70} mx={-1} my={-0.4} />
    </g>
  );
  return (
    <g>
      <LuzDefs /><BtDefs />
      {cerca ? <Cam z={lerp(1.3, 1.36, prog(t, tCa, tD))} fx={640} fy={930}>{mundo}</Cam> : <Cam z={t < tCa ? 1 + 0.04 * prog(t, 0, tCa) : 1.04 - 0.04 * prog(t, tD, d)} fx={560} fy={1010}>{mundo}</Cam>}
      <Vin />
    </g>
  );
};

// e14 · «Si tienes iPhone, comenta APP y te envío Caluru.»
const EscCTA: React.FC<E> = ({t, d, c}) => {
  const tI = c('iPhone'), tCo = c('comenta'), tA = c('APP'), tEn = c('envío');
  const vuelve = prog(t, d - 0.5, d - 0.36);
  return (
    <g>
      <LuzDefs /><BtDefs />
      <Cam z={1 + 0.04 * prog(t, 0, d)} fx={540} fy={1000}>
        <FondoMetro t={t} />
        <ComentarioAPP t={t + 0.4} tCom={tCo + 0.4} tApp={0} tEnv={tEn + 0.4} avatar={<Beti t={t} x={0} y={34} s={0.24} brazos={false} />} x={540} y={720} tema="oscuro" acento={MAG} escribe={false} tarjetaPos={{x: 560, y: 1130}} />
        <g transform={`translate(328 800) scale(${1 + golpe(t, tA, 0.35) * 0.18})`}><Txt x={0} y={0} s={140} c="#fff" a="start" ls={8}>APP</Txt></g>
        <Chispas x={560} y={1130} k={prog(t, tEn + 0.1, tEn + 0.5)} c={AMAR} s={2.2} n={10} />
        <Beti t={t} x={170} y={1430} s={0.66} boca="risa" bR={t > tI ? 85 + Math.sin(t * 9) * 10 : 20} bL={-20} mx={0.8} my={-0.6} sq={golpe(t, tI, 0.3)} />
        <Gota t={t} x={420} y={1500} s={0.7} boca="feliz" mx={0.3} my={-0.8} />
        <Bac t={t} x={640} y={1520} s={0.5} br={1} boca="risa" my={-0.8} />
        <Bac t={t} x={830} y={1440} s={0.6} br={t > tEn ? 1 : 0.4} boca="feliz" my={-0.8} fase={2} />
      </Cam>
      {vuelve > 0 ? <g opacity={vuelve}><Cam z={1} fx={575} fy={1030}><MundoBarra t={t} tl={-1} brillo={0} ang={t * 140} corre={0.6} cartel={1} /></Cam></g> : null}
      <Vin />
    </g>
  );
};

export const tramos: Tramo[] = [
  {de: 0, a: 0, C: EscGancho},
  {de: 1, a: 1, C: EscEnjuague},
  {de: 2, a: 2, C: EscOcho},
  {de: 3, a: 3, C: EscRitmo},
  {de: 4, a: 4, C: EscRaiz},
  {de: 5, a: 5, C: EscNitrato},
  {de: 6, a: 6, C: EscSangre},
  {de: 7, a: 7, C: EscAguante},
  {de: 8, a: 8, C: EscApaga},
  {de: 9, a: 9, C: EscPipi},
  {de: 10, a: 10, C: EscManda},
  {de: 11, a: 11, C: EscRegla},
  {de: 12, a: 12, C: EscProblema},
  {de: 13, a: 13, C: EscCaluru},
  {de: 14, a: 14, C: EscCTA},
];
