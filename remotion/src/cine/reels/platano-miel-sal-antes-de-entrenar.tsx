import React from 'react';
import {Cam, Fuente, back, clamp, ease, easeIn, easeOut, golpe, lerp, prog, rnd, E, P, Tramo} from '../base';
import {LuzDefs, Vol, G, Sombra, Vaho, Vin, Cara, Rot, Boca} from '../luz';
import {Movil, PantallaLista, ComentarioAPP} from '../kit';

// ═══ Plátano maduro + miel + sal: la carrera de los azúcares hasta las piernas ═══
const L = '#2A1710';
const TUR = '#1FA7A0', TUR2 = '#0E5A63', CRE = '#FFF4DC', MAN = '#6B3E12', MIE = '#F39C1E', AMA = '#FFD23F';

const PmDefs: React.FC = () => (
  <defs>
    <Vol id="pmPiel" b={16} s="#9A6A08" so={0.5} lo={0.55} e={0.5} ex={30} />
    <Vol id="pmVid" b={14} s="#8A4A06" so={0.45} lo={0.7} e={0.9} ex={40} />
    <Vol id="pmBla" b={10} s="#5A6A7A" so={0.45} lo={0.7} e={0.7} ex={30} />
    <Vol id="pmGota" b={9} s="#9A4A06" so={0.4} lo={0.8} e={0.9} ex={36} />
    <Vol id="pmCarne" b={22} s="#9A2A48" so={0.45} lo={0.35} e={0.35} ex={24} tex={['0.025', 2.4]} />
    <Vol id="pmPers" b={12} s="#7A3A20" so={0.4} lo={0.45} e={0.3} ex={24} />
    <Vol id="pmMet" b={8} s="#20303A" so={0.5} lo={0.6} e={0.8} ex={30} />
    <linearGradient id="pmBan" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#E3A010" /><stop offset="0.45" stopColor="#FFDA4E" /><stop offset="1" stopColor="#F4BC1C" /></linearGradient>
    <linearGradient id="pmBanV" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#6E9E22" /><stop offset="0.45" stopColor="#B4D84A" /><stop offset="1" stopColor="#8DBA30" /></linearGradient>
    <linearGradient id="pmMiel" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFCB4A" /><stop offset="0.5" stopColor="#F08A10" /><stop offset="1" stopColor="#A84E06" /></linearGradient>
    <linearGradient id="pmCielo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3BA9A6" /><stop offset="0.45" stopColor="#9FD8C8" /><stop offset="0.75" stopColor="#FFD2A0" /><stop offset="1" stopColor="#FF9F72" /></linearGradient>
    <linearGradient id="pmPared" x1="0" y1="0" x2="0.4" y2="1"><stop offset="0" stopColor="#072A33" /><stop offset="0.5" stopColor="#11555C" /><stop offset="1" stopColor="#0B3E46" /></linearGradient>
    <linearGradient id="pmMadera" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#F0C48C" /><stop offset="0.4" stopColor="#D9995A" /><stop offset="1" stopColor="#9A5E30" /></linearGradient>
    <linearGradient id="pmPista" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#F6DCAE" /><stop offset="1" stopColor="#CF9558" /></linearGradient>
    <linearGradient id="pmNoche" x1="0" y1="0" x2="0.3" y2="1"><stop offset="0" stopColor="#141432" /><stop offset="0.55" stopColor="#2E2444" /><stop offset="1" stopColor="#4A3028" /></linearGradient>
    <linearGradient id="pmDia" x1="0" y1="0" x2="0.3" y2="1"><stop offset="0" stopColor="#CDEFE8" /><stop offset="0.55" stopColor="#FFE6BE" /><stop offset="1" stopColor="#F4B27A" /></linearGradient>
    <linearGradient id="pmLata" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#14142A" /><stop offset="0.4" stopColor="#3E3E66" /><stop offset="1" stopColor="#101020" /></linearGradient>
    <linearGradient id="pmGym" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#10243A" /><stop offset="0.6" stopColor="#24405A" /><stop offset="1" stopColor="#3A3A48" /></linearGradient>
    <linearGradient id="pmMesa" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#F7EBD2" /><stop offset="1" stopColor="#E2CFA8" /></linearGradient>
    <G id="pmPulpa" cx="50%" cy="45%" r="70%" c={[[0, '#FFFBE6'], [0.55, '#FBE8A8'], [1, '#E4B95A']]} />
    <G id="pmIntes" cx="50%" cy="45%" r="75%" c={[[0, '#FFB4C0'], [0.5, '#E2607C'], [1, '#6A1430']]} />
    <G id="pmTurq" cx="50%" cy="42%" r="75%" c={[[0, '#5FE0D0'], [0.5, '#178C8A'], [1, '#06343C']]} />
    <G id="pmHalo" cx="50%" cy="50%" r="50%" c={[[0, '#FFF2B0', 0.8], [0.6, '#FFE08A', 0.3], [1, '#FFE08A', 0]]} />
    <G id="pmOro" cx="35%" cy="30%" r="80%" c={[[0, '#FFFBE0'], [0.4, '#FFD84A'], [1, '#C9860A']]} />
    <G id="pmAlm" cx="35%" cy="30%" r="80%" c={[[0, '#FFFFFF'], [0.6, '#E6E2D8'], [1, '#B4AEA0']]} />
    <G id="pmSol" cx="50%" cy="50%" r="50%" c={[[0, '#FFF6D0'], [0.4, '#FFD27A', 0.9], [1, '#FF9A5A', 0]]} />
    <G id="pmGlu" cx="35%" cy="30%" r="80%" c={[[0, '#FFFBD0'], [0.5, '#FFE04A'], [1, '#D9A800']]} />
    <G id="pmFru" cx="35%" cy="30%" r="80%" c={[[0, '#FFE2B8'], [0.5, '#FF9A2E'], [1, '#C25A06']]} />
    <G id="pmPiso" cx="50%" cy="30%" r="80%" c={[[0, '#3FB8A8'], [1, '#0F5A58']]} />
  </defs>
);

// ───────────────────────── piezas ─────────────────────────
const BAN = 'M-10 -236 C-130 -150 -150 60 -70 200 C-40 248 20 266 50 248 C74 232 66 206 56 186 C20 90 40 -100 60 -206 C64 -236 30 -256 -10 -236 Z';
const MANCH: [number, number, number, number][] = [[-100, 80, 18, 12], [-40, 140, 13, 10], [-108, -124, 12, 9], [2, -150, 10, 8], [-76, 186, 11, 8], [8, 64, 9, 13], [-26, -196, 8, 6], [-128, 60, 7, 10], [-60, 40, 9, 7], [-10, 200, 8, 6]];

type PlP = {t: number; x: number; y: number; s?: number; r?: number; boca?: Boca; mx?: number; my?: number; manchas?: number; negro?: number; gorra?: boolean; verde?: boolean; mI?: P; mD?: P; piernas?: boolean; sq?: number; corte?: number};
// Manchas: plátano de pie (origen en el centro; pies en y ≈ +300)
const Platano: React.FC<PlP> = ({t, x, y, s = 1, r = 0, boca = 'feliz', mx = 0, my = 0, manchas = 1, negro = 0, gorra = true, verde = false, mI = {x: -190, y: 120}, mD = {x: 130, y: 110}, piernas = true, sq = 0, corte = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s * (1 + sq * 0.08)} ${s * (1 - sq * 0.08)})`}>
    {piernas ? (
      <g>
        <path d="M-50 220 L-62 294 M24 236 L34 294" stroke={L} strokeWidth={11} strokeLinecap="round" fill="none" />
        <ellipse cx={-74} cy={298} rx={28} ry={13} fill="#F4F4F4" stroke={L} strokeWidth={5} />
        <ellipse cx={46} cy={298} rx={28} ry={13} fill="#F4F4F4" stroke={L} strokeWidth={5} />
      </g>
    ) : null}
    <path d={`M-118 20 Q${(-118 + mI.x) / 2 - 20} ${(20 + mI.y) / 2 + 24} ${mI.x} ${mI.y}`} stroke={L} strokeWidth={11} fill="none" strokeLinecap="round" />
    <path d={`M34 10 Q${(34 + mD.x) / 2 + 20} ${(10 + mD.y) / 2 + 24} ${mD.x} ${mD.y}`} stroke={L} strokeWidth={11} fill="none" strokeLinecap="round" />
    <g filter="url(#pmPiel)">
      <path d={BAN} fill={verde ? 'url(#pmBanV)' : 'url(#pmBan)'} />
      <path d="M-4 -226 C-70 -120 -84 60 -20 230" stroke={verde ? '#6E9A22' : '#D49A0C'} strokeWidth={6} fill="none" opacity={0.55} />
      {!verde ? MANCH.map(([a, b, rx, ry], i) => <ellipse key={i} cx={a} cy={b} rx={rx * (0.4 + 0.6 * manchas)} ry={ry * (0.4 + 0.6 * manchas)} fill={MAN} opacity={0.9 * clamp(manchas * 1.4)} />) : null}
      {negro > 0 ? <path d={BAN} fill="#21140A" opacity={negro} /> : null}
      <path d="M-6 -232 L6 -292 L32 -288 L30 -226 Z" fill={verde ? '#4E7A1E' : '#6A5A1E'} />
      <ellipse cx={46} cy={246} rx={14} ry={10} fill="#3A2410" />
    </g>
    {corte > 0 ? (
      <g transform={`translate(-50 70) scale(${back(corte)})`}>
        <ellipse rx={74} ry={84} fill="#FFF6D6" stroke="#D9A020" strokeWidth={8} />
        {Array.from({length: 7}, (_, i) => <path key={i} d="M0 0 L0 -64" transform={`rotate(${i * 51})`} stroke="#E8D49A" strokeWidth={4} />)}
        {Array.from({length: 6}, (_, i) => <path key={`c${i}`} d="M0 -14 L12 0 L0 14 L-12 0 Z" transform={`translate(${Math.cos(i * 1.05 + t * 2) * 40} ${Math.sin(i * 1.05 + t * 2) * 46})`} fill="url(#pmOro)" stroke="#B87A08" strokeWidth={2} />)}
        <circle r={10} fill="#8A6A3A" />
      </g>
    ) : null}
    {gorra ? (
      <g>
        <path d="M-80 -168 C-88 -246 44 -262 54 -196 C12 -184 -40 -176 -80 -168 Z" fill={TUR} />
        <path d="M-22 -246 C-32 -220 -36 -196 -36 -176" stroke="#fff" strokeWidth={10} fill="none" />
        <path d="M-60 -232 C-66 -210 -70 -190 -70 -172" stroke="#FFD23F" strokeWidth={7} fill="none" />
        <path d="M42 -200 C72 -206 104 -198 116 -184 C92 -178 62 -180 40 -186 Z" fill={TUR2} />
      </g>
    ) : null}
    <circle cx={mI.x} cy={mI.y} r={17} fill="#FFFDF4" stroke={L} strokeWidth={5} />
    <circle cx={mD.x} cy={mD.y} r={17} fill="#FFFDF4" stroke={L} strokeWidth={5} />
    <Cara t={t} x={-52} y={-44} s={0.4} mx={mx} my={my} boca={boca} />
  </g>
);

// Tarro de miel con tapa de tela
const Tarro: React.FC<{t: number; x: number; y: number; s?: number; r?: number; boca?: Boca; mx?: number; my?: number; gotea?: number; sq?: number}> = ({t, x, y, s = 1, r = 0, boca = 'feliz', mx = 0, my = 0, gotea = 0, sq = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s * (1 + sq * 0.08)} ${s * (1 - sq * 0.08)})`}>
    <g filter="url(#pmVid)">
      <path d="M-104 -96 C-126 -60 -126 110 -96 132 C-60 150 60 150 96 132 C126 110 126 -60 104 -96 Z" fill="url(#pmMiel)" />
      <rect x={-96} y={-126} width={192} height={38} rx={14} fill="#F0D6A4" />
      <path d="M-122 -128 C-100 -172 100 -172 122 -128 L110 -106 C60 -94 -60 -94 -110 -106 Z" fill="#E2503E" />
    </g>
    {[-80, -40, 0, 40, 80].map((xx, i) => <circle key={i} cx={xx} cy={-130 + (i % 2) * 10} r={7} fill="#fff" opacity={0.85} />)}
    <rect x={-112} y={-112} width={224} height={10} rx={5} fill="#7A3A1A" />
    <path d="M-92 -70 C-104 -20 -104 60 -88 104" stroke="#fff" strokeWidth={12} fill="none" opacity={0.35} strokeLinecap="round" />
    <path d="M-60 20 L-30 2 L30 2 L60 20 L60 66 L30 84 L-30 84 L-60 66 Z" fill={CRE} stroke="#A0601A" strokeWidth={4} />
    <text x={0} y={56} textAnchor="middle" fontFamily="sans-serif" fontWeight={900} fontSize={30} fill="#8A4A06">MIEL</text>
    {gotea > 0 ? <path d={`M96 -100 C108 -80 104 ${-60 + gotea * 80} 100 ${-40 + gotea * 120} C96 ${-30 + gotea * 120} 92 ${-50 + gotea * 100} 92 -90 Z`} fill="#F7A21E" /> : null}
    <Cara t={t + 0.7} x={0} y={-50} s={0.4} mx={mx} my={my} boca={boca} />
  </g>
);

// Salero con gorra de portero
const Salero: React.FC<{t: number; x: number; y: number; s?: number; r?: number; boca?: Boca; mx?: number; my?: number; sq?: number}> = ({t, x, y, s = 1, r = 0, boca = 'feliz', mx = 0, my = 0, sq = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s * (1 + sq * 0.08)} ${s * (1 - sq * 0.08)})`}>
    <g filter="url(#pmBla)">
      <path d="M-64 -60 C-72 20 -76 90 -66 122 C-30 138 30 138 66 122 C76 90 72 20 64 -60 Z" fill="#EEF4F8" />
      <path d="M-66 40 C-72 80 -72 104 -66 122 C-30 138 30 138 66 122 C72 104 72 80 66 40 C30 50 -30 50 -66 40 Z" fill="#FFFFFF" />
      <path d="M-62 -60 C-62 -118 62 -118 62 -60 Z" fill="#B8C4CE" />
    </g>
    {Array.from({length: 14}, (_, i) => <rect key={i} x={-56 + rnd(i, 3) * 104} y={58 + rnd(i, 4) * 60} width={8} height={8} fill="#D8E2EA" transform={`rotate(${rnd(i, 5) * 90} ${-52 + rnd(i, 3) * 104} ${62 + rnd(i, 4) * 60})`} />)}
    <path d="M-50 -40 C-58 10 -58 60 -50 100" stroke="#fff" strokeWidth={9} fill="none" opacity={0.6} strokeLinecap="round" />
    <g transform="rotate(-8 0 -110)">
      <rect x={-58} y={-150} width={116} height={46} rx={12} fill="#24406A" />
      <path d="M-64 -108 L84 -108 L102 -92 L-64 -96 Z" fill="#14264A" />
      <circle cx={0} cy={-128} r={11} fill="#FFD23F" stroke="#9A7A10" strokeWidth={3} />
    </g>
    <text x={0} y={100} textAnchor="middle" fontFamily="sans-serif" fontWeight={900} fontSize={28} fill="#7A8A9A">SAL</text>
    <Cara t={t + 1.3} x={0} y={-8} s={0.32} mx={mx} my={my} boca={boca} />
  </g>
);

// Lata de energético chulesca
const Lata: React.FC<{t: number; x: number; y: number; s?: number; r?: number; boca?: Boca; mx?: number; infla?: number}> = ({t, x, y, s = 1, r = 0, boca = 'risa', mx = 0, infla = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s * (1 + infla * 0.18)} ${s * (1 + infla * 0.06)})`}>
    <g filter="url(#pmMet)">
      <rect x={-64} y={-160} width={128} height={320} rx={22} fill="url(#pmLata)" />
      <ellipse cx={0} cy={-160} rx={56} ry={14} fill="#C8D0D8" />
      <path d="M14 -110 L-28 -10 L4 -10 L-16 90 L36 -30 L4 -30 L28 -110 Z" fill="#7CFF6A" />
    </g>
    <rect x={-50} y={-140} width={10} height={270} rx={5} fill="#fff" opacity={0.25} />
    <ellipse cx={10} cy={-162} rx={14} ry={5} fill="#5A6470" />
    <path d="M-44 -96 L-10 -104 M44 -96 L10 -104" stroke="#7CFF6A" strokeWidth={8} strokeLinecap="round" />
    <Cara t={t + 0.4} x={0} y={-60} s={0.34} mx={mx} boca={boca} />
  </g>
);

const GOTA = 'M0 -62 C22 -30 46 0 46 24 C46 50 26 66 0 66 C-26 66 -46 50 -46 24 C-46 0 -22 -30 0 -62 Z';
const Gota: React.FC<{t: number; x: number; y: number; s?: number; r?: number; tipo?: 'glu' | 'fru'; boca?: Boca; mx?: number; my?: number}> = ({t, x, y, s = 1, r = 0, tipo = 'glu', boca = 'feliz', mx = 0, my = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <path d={GOTA} fill={tipo === 'glu' ? 'url(#pmGlu)' : 'url(#pmFru)'} stroke={tipo === 'glu' ? '#B08A00' : '#A04A06'} strokeWidth={4} />
    <ellipse cx={-20} cy={-6} rx={8} ry={16} fill="#fff" opacity={0.6} transform="rotate(20 -20 -6)" />
    <Cara t={t + x * 0.01} x={0} y={20} s={0.24} mx={mx} my={my} boca={boca} sep={70} />
  </g>
);

const Almidon: React.FC<{t: number; x: number; y: number; s?: number; r?: number; boca?: Boca; my?: number}> = ({t, x, y, s = 1, r = 0, boca = 'o', my = 0.6}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <path d="M-22 -54 L22 -54 L54 -22 L54 22 L22 54 L-22 54 L-54 22 L-54 -22 Z" fill="url(#pmAlm)" stroke="#9A9486" strokeWidth={4} />
    <path d="M-30 -24 C-20 -40 0 -44 16 -40" stroke="#fff" strokeWidth={6} fill="none" strokeLinecap="round" />
    <Cara t={t + x * 0.013} x={0} y={-4} s={0.24} my={my} boca={boca} sep={70} />
  </g>
);

const Cristal: React.FC<{t: number; x: number; y: number; s?: number; r?: number; boca?: Boca; mx?: number}> = ({t, x, y, s = 1, r = 0, boca = 'risa', mx = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <path d="M0 -60 L48 -24 L36 50 L-36 50 L-48 -24 Z" fill="url(#pmOro)" stroke="#B07A08" strokeWidth={4} strokeLinejoin="round" />
    <path d="M0 -60 L-14 -10 L0 50 M-48 -24 L-14 -10 L48 -24" stroke="#FFF6C0" strokeWidth={3} fill="none" opacity={0.8} />
    <Cara t={t + x * 0.011} x={0} y={0} s={0.2} mx={mx} boca={boca} sep={70} />
  </g>
);

const GranoSal: React.FC<{t: number; x: number; y: number; s?: number; r?: number; boca?: Boca; mx?: number}> = ({t, x, y, s = 1, r = 0, boca = 'feliz', mx = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <rect x={-40} y={-40} width={80} height={80} rx={12} fill="#FFFFFF" stroke="#9AB0C0" strokeWidth={5} />
    <path d="M-40 -28 L-28 -40 L40 -40 L40 28 L28 40" stroke="#D8E6F0" strokeWidth={5} fill="none" />
    <Cara t={t + 0.3} x={0} y={-6} s={0.2} mx={mx} boca={boca} sep={68} />
  </g>
);

const Mosca: React.FC<{t: number; x: number; y: number; s?: number}> = ({t, x, y, s = 1}) => {
  const a = 0.4 + 0.6 * Math.abs(Math.sin(t * 50));
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx={-10} cy={-16} rx={18} ry={26 * a} fill="#DDF2FF" opacity={0.7} transform="rotate(-30 -10 -16)" />
      <ellipse cx={10} cy={-16} rx={18} ry={26 * a} fill="#DDF2FF" opacity={0.7} transform="rotate(30 10 -16)" />
      <ellipse rx={18} ry={14} fill="#26303A" />
      <circle cx={14} cy={-4} r={9} fill="#8A1A1A" />
    </g>
  );
};

const Reloj: React.FC<{x: number; y: number; s?: number; min: number; marca?: number}> = ({x, y, s = 1, min, marca = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <circle r={96} fill="#F4F0E6" stroke="#3A2A20" strokeWidth={12} filter="url(#pmMet)" />
    {marca > 0 ? <path d={`M0 0 L0 -80 A80 80 0 ${marca > 0.5 ? 1 : 0} 1 ${Math.sin(marca * Math.PI * 2) * 80} ${-Math.cos(marca * Math.PI * 2) * 80} Z`} fill={TUR} opacity={0.45} /> : null}
    {Array.from({length: 12}, (_, i) => <line key={i} x1={0} y1={-70} x2={0} y2={i % 3 ? -80 : -86} transform={`rotate(${i * 30})`} stroke="#3A2A20" strokeWidth={i % 3 ? 4 : 8} />)}
    <line x1={0} y1={0} x2={0} y2={-46} transform={`rotate(${min * 0.5 + 210})`} stroke="#3A2A20" strokeWidth={10} strokeLinecap="round" />
    <line x1={0} y1={0} x2={0} y2={-70} transform={`rotate(${min * 6})`} stroke="#E2503E" strokeWidth={6} strokeLinecap="round" />
    <circle r={9} fill="#3A2A20" />
  </g>
);

// Ciclista de lado, mirando a la derecha (origen en el eje del pedal)
const Ciclista: React.FC<{t: number; x: number; y: number; s?: number; col?: string; casco?: string; vel?: number; fase?: number; alza?: number; lleva?: 'platano' | 'bidon' | 'nada'; boca?: Boca; bolsillo?: boolean; cabeza?: React.ReactNode}> = ({t, x, y, s = 1, col = TUR, casco = AMA, vel = 8, fase = 0, alza = 0, lleva = 'nada', boca = 'feliz', bolsillo = false, cabeza}) => {
  const a = t * vel + fase, sp = t * vel * 40;
  const pie = (k: number): P => ({x: Math.cos(a + k * Math.PI) * 20, y: Math.sin(a + k * Math.PI) * 20});
  const cad: P = {x: -14, y: -92};
  const rod = (f: P): P => ({x: (cad.x + f.x) / 2 + 22, y: (cad.y + f.y) / 2 - 14});
  const hom: P = {x: 34, y: -146};
  const mano: P = {x: lerp(62, 40, alza), y: lerp(-88, -250, alza)};
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {[-74, 74].map((wx) => (
        <g key={wx} transform={`translate(${wx} 0)`}>
          <circle r={46} fill="none" stroke="#1E1E24" strokeWidth={9} />
          <g transform={`rotate(${sp})`} stroke="#9AA4AE" strokeWidth={3}>{[0, 45, 90, 135].map((g) => <line key={g} x1={-40} y1={0} x2={40} y2={0} transform={`rotate(${g})`} />)}</g>
          <circle r={6} fill="#9AA4AE" />
        </g>
      ))}
      {(() => { const f = pie(1), k = rod(f); return <path d={`M${cad.x} ${cad.y} L${k.x} ${k.y} L${f.x} ${f.y}`} stroke="#3A2A28" strokeWidth={10} fill="none" strokeLinecap="round" strokeLinejoin="round" />; })()}
      <path d="M-74 0 L-12 -64 L58 -64 L74 0 M-12 -64 L0 0 L-74 0 M58 -64 L64 -86 L80 -88 M-12 -64 L-18 -84" stroke={col} strokeWidth={8} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <path d={`M${hom.x} ${hom.y} L${lerp(58, 30, alza * 0.3)} -90`} stroke="#D49A70" strokeWidth={9} strokeLinecap="round" />
      <path d={`M${cad.x} ${cad.y} L${hom.x} ${hom.y}`} stroke={col} strokeWidth={30} strokeLinecap="round" />
      {bolsillo ? <g transform="translate(-14 -112) rotate(-60) scale(0.12)"><path d={BAN} fill="#FFD23F" /></g> : null}
      {(() => { const f = pie(0), k = rod(f); return <path d={`M${cad.x} ${cad.y} L${k.x} ${k.y} L${f.x} ${f.y}`} stroke="#4A3A38" strokeWidth={11} fill="none" strokeLinecap="round" strokeLinejoin="round" />; })()}
      <path d={`M${hom.x} ${hom.y} L${mano.x} ${mano.y}`} stroke="#F0B88C" strokeWidth={10} strokeLinecap="round" />
      <circle cx={mano.x} cy={mano.y} r={8} fill="#F0B88C" />
      {lleva === 'platano' ? <g transform={`translate(${mano.x} ${mano.y - 30}) rotate(20) scale(0.2)`}><path d={BAN} fill="url(#pmBan)" stroke="#B07A08" strokeWidth={12} /></g> : null}
      {lleva === 'bidon' ? <g transform={`translate(${mano.x} ${mano.y - 30})`}><rect x={-16} y={-34} width={32} height={66} rx={10} fill="#2E7CE0" stroke="#123A7A" strokeWidth={4} /><rect x={-8} y={-46} width={16} height={14} rx={3} fill="#fff" /></g> : null}
      {cabeza ? <g transform="translate(50 -190)">{cabeza}</g> : (
        <g>
          <circle cx={52} cy={-180} r={25} fill="#F2C9A0" />
          <path d="M24 -184 C24 -216 82 -218 84 -184 Z" fill={casco} stroke="#3A2A20" strokeWidth={3} />
          <Cara t={t + fase} x={58} y={-178} s={0.13} mx={0.8} boca={boca} sep={64} />
        </g>
      )}
    </g>
  );
};

// Persona de cintura para arriba (origen = centro del pecho a la altura de la encimera)
const Persona: React.FC<{t: number; x: number; y: number; s?: number; boca?: Boca; mx?: number; my?: number; mI: P; mD: P; cansada?: number; camisa?: string; r?: number}> = ({t, x, y, s = 1, boca = 'feliz', mx = 0, my = 0, mI, mD, cansada = 0, camisa = '#E2703A', r = 0}) => {
  const hI: P = {x: -122, y: -176}, hD: P = {x: 122, y: -176};
  const codo = (h: P, m: P, l: number): P => ({x: (h.x + m.x) / 2 + l * 46, y: (h.y + m.y) / 2 + 34});
  const cI = codo(hI, mI, -1), cD = codo(hD, mD, 1);
  const PIEL = '#E8AC80';
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
      <g filter="url(#pmPers)">
        <path d="M-160 40 C-160 -140 -120 -210 0 -210 C120 -210 160 -140 160 40 Z" fill={camisa} />
        <rect x={-28} y={-250} width={56} height={56} rx={14} fill="#D0946A" />
        <ellipse cx={-102} cy={-330} rx={18} ry={24} fill={PIEL} />
        <ellipse cx={102} cy={-330} rx={18} ry={24} fill={PIEL} />
        <ellipse cx={0} cy={-330} rx={102} ry={114} fill={PIEL} />
        <path d="M-108 -330 C-118 -440 -20 -470 40 -452 C100 -440 120 -380 106 -330 C90 -380 50 -410 -20 -400 C-60 -396 -90 -370 -108 -330 Z" fill="#3A2418" />
      </g>
      <path d="M-40 -196 L0 -160 L40 -196" stroke="#fff" strokeWidth={8} fill="none" opacity={0.5} />
      <path d={`M-66 ${-382 + cansada * 8} L-14 ${-388 - cansada * 4} M66 ${-382 + cansada * 8} L14 ${-388 - cansada * 4}`} stroke="#3A2418" strokeWidth={9} strokeLinecap="round" />
      {cansada > 0 ? <path d="M-60 -306 Q-36 -296 -14 -306 M14 -306 Q36 -296 60 -306" stroke="#9A5A6A" strokeWidth={6} fill="none" opacity={cansada * 0.7} /> : null}
      <Cara t={t + 0.2} x={0} y={-342} s={0.48} mx={mx} my={my} boca={boca} sep={74} />
      {([[hI, cI, mI], [hD, cD, mD]] as [P, P, P][]).map(([h, c, m], i) => (
        <g key={i}>
          <path d={`M${h.x} ${h.y} L${c.x} ${c.y}`} stroke={camisa} strokeWidth={46} strokeLinecap="round" />
          <path d={`M${c.x} ${c.y} L${m.x} ${m.y}`} stroke={PIEL} strokeWidth={32} strokeLinecap="round" />
          <circle cx={m.x} cy={m.y} r={26} fill={PIEL} stroke="#C07A50" strokeWidth={3} />
        </g>
      ))}
    </g>
  );
};

const Racimo: React.FC<{x: number; y: number; s?: number; r?: number; negro?: number; manchas?: number}> = ({x, y, s = 1, r = 0, negro = 0, manchas = 0.2}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    {[-30, -10, 10, 30].map((g, i) => (
      <g key={i} transform={`rotate(${g}) translate(0 124) scale(0.44 0.5)`}>
        <g filter="url(#pmPiel)">
          <path d={BAN} fill="url(#pmBan)" />
          {MANCH.slice(0, 6).map(([a, b, rx, ry], j) => <ellipse key={j} cx={a} cy={b} rx={rx} ry={ry} fill={MAN} opacity={manchas} />)}
          <path d={BAN} fill="#1E1208" opacity={negro} />
        </g>
      </g>
    ))}
    <rect x={-16} y={-30} width={32} height={50} rx={8} fill={negro > 0.5 ? '#2A1A10' : '#6A5A1E'} />
  </g>
);

// ───────────────────────── fondos ─────────────────────────
const Motas: React.FC<{t: number; x0: number; y0: number; w: number; h: number; n?: number; c?: string; o?: number; sem?: number}> = ({t, x0, y0, w, h, n = 14, c = '#FFE7A8', o = 0.35, sem = 1}) => (
  <g>{Array.from({length: n}, (_, i) => <circle key={i} cx={x0 + rnd(i, 71 + sem) * w + Math.sin(t * 0.8 + i) * 24} cy={y0 + (((rnd(i, 72 + sem) * h - t * (16 + rnd(i, sem) * 22)) % h) + h) % h} r={3 + rnd(i, 73 + sem) * 5} fill={c} opacity={o} />)}</g>
);

// Cocina al amanecer: azulejos turquesa, ventana con el sol saliendo, rayo de luz y encimera de madera
const CocinaAlba: React.FC<{t: number; mesa?: number; sol?: number}> = ({t, mesa = 1290, sol = 0}) => (
  <g>
    <rect x={-500} y={-500} width={2080} height={3000} fill="url(#pmPared)" />
    {Array.from({length: 80}, (_, i) => { const c = i % 10, f = Math.floor(i / 10); return <rect key={i} x={-260 + c * 160} y={430 + f * 120} width={154} height={114} rx={10} fill="#16666C" stroke="#08343A" strokeWidth={6} opacity={0.75} />; })}
    {Array.from({length: 10}, (_, i) => <rect key={`b${i}`} x={-240 + (i % 5) * 320 + (i > 4 ? 160 : 0)} y={446 + (i > 4 ? 240 : 0)} width={40} height={10} rx={5} fill="#fff" opacity={0.18} />)}
    <g transform={`translate(${-t * 6} 0)`}>
      <rect x={570} y={330} width={470} height={640} rx={26} fill="url(#pmCielo)" />
      <circle cx={800} cy={lerp(930, 780, clamp(t / 3.5)) - sol * 120} r={120 + sol * 40} fill="url(#pmSol)" />
      <path d="M570 900 C660 840 740 870 820 830 C900 800 980 850 1040 830 L1040 970 L570 970 Z" fill="#3E7A70" opacity={0.75} />
      <path d="M570 940 C700 900 860 930 1040 900 L1040 970 L570 970 Z" fill="#2A5A54" />
      <rect x={797} y={330} width={18} height={640} fill="#EADCC4" />
      <rect x={570} y={640} width={470} height={18} fill="#EADCC4" />
      <rect x={570} y={330} width={470} height={640} rx={26} fill="none" stroke="#EADCC4" strokeWidth={24} />
      <rect x={540} y={962} width={530} height={34} rx={8} fill="#D9C2A0" />
      <path d={`M920 962 C916 920 926 900 944 880 M944 962 C950 920 970 900 990 896 M960 962 C962 930 944 910 926 900`} stroke="#3E8A4A" strokeWidth={12} fill="none" strokeLinecap="round" />
      <path d="M900 962 L990 962 L978 900 L912 900 Z" fill="#C8643A" transform="translate(0 0)" />
    </g>
    <path d={`M600 350 L1030 960 L420 ${mesa + 260} L-260 ${mesa + 260} Z`} fill="#FFE2A8" opacity={0.11} />
    <Motas t={t} x0={200} y0={500} w={700} h={800} n={16} />
    <g filter="url(#b8)">
      <rect x={60} y={mesa - 170} width={230} height={170} rx={44} fill="#B8C4CC" />
      <rect x={100} y={mesa - 184} width={60} height={20} rx={8} fill="#5A6670" /><rect x={190} y={mesa - 184} width={60} height={20} rx={8} fill="#5A6670" />
      <rect x={340} y={mesa - 120} width={100} height={120} rx={18} fill="#F2E6D0" />
      <path d={`M440 ${mesa - 100} C480 ${mesa - 100} 480 ${mesa - 40} 440 ${mesa - 40}`} stroke="#F2E6D0" strokeWidth={14} fill="none" />
    </g>
    <Vaho t={t} x={390} y={mesa - 140} w={60} n={5} alto={260} o={0.35} />
    <rect x={-500} y={mesa} width={2080} height={1200} fill="url(#pmMadera)" />
    <rect x={-500} y={mesa} width={2080} height={1200} fill="#fff" filter="url(#madera)" opacity={0.5} />
    <rect x={-500} y={mesa - 4} width={2080} height={14} fill="#FFE9C4" opacity={0.6} />
  </g>
);

const FruteroAtras: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}><ellipse rx={330} ry={60} fill="#6A3A18" /><ellipse rx={300} ry={46} fill="#4A2410" /></g>
);
const FruteroDelante: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <g filter="url(#pmPiel)"><path d="M-330 0 C-320 140 -180 200 0 200 C180 200 320 140 330 0 C240 40 -240 40 -330 0 Z" fill="#A8622E" /></g>
    {[0, 1, 2, 3].map((i) => <path key={i} d={`M${-300 + i * 10} ${30 + i * 36} C-150 ${70 + i * 40} 150 ${70 + i * 40} ${300 - i * 10} ${30 + i * 36}`} stroke="#7A4018" strokeWidth={4} fill="none" opacity={0.5} />)}
    <path d="M-250 60 C-180 120 -80 140 0 144" stroke="#F2C48E" strokeWidth={8} fill="none" opacity={0.5} strokeLinecap="round" />
    <ellipse cx={0} cy={210} rx={110} ry={18} fill="#6A3A18" />
  </g>
);

// Mesa vista desde arriba: mantel de cuadros turquesa, luz de ventana en diagonal
const MesaCenital: React.FC<{t: number}> = ({t}) => (
  <g>
    <rect x={-500} y={-500} width={2080} height={3000} fill="#8A5A30" />
    <rect x={-500} y={-500} width={2080} height={3000} fill="#fff" filter="url(#madera)" opacity={0.4} />
    <g transform="rotate(-6 540 1000)">
      <rect x={-60} y={380} width={1200} height={1400} fill={CRE} />
      {Array.from({length: 72}, (_, i) => { const c = i % 8, f = Math.floor(i / 8); return (c + f) % 2 ? <rect key={i} x={-60 + c * 150} y={380 + f * 156} width={150} height={156} fill={TUR} opacity={0.55} /> : null; })}
      {Array.from({length: 9}, (_, i) => <line key={`h${i}`} x1={-60} x2={1140} y1={380 + i * 156 + 78} y2={380 + i * 156 + 78} stroke={TUR2} strokeWidth={3} opacity={0.25} />)}
    </g>
    <path d="M-200 300 L700 300 L1300 1800 L200 1800 Z" fill="#FFF0C8" opacity={0.14} />
    {Array.from({length: 10}, (_, i) => <circle key={i} cx={120 + rnd(i, 5) * 840} cy={520 + rnd(i, 6) * 1000} r={4 + rnd(i, 7) * 5} fill="#C89A5A" opacity={0.7} />)}
    <Motas t={t} x0={0} y0={500} w={1080} h={1000} n={10} c="#FFF6D8" o={0.3} />
  </g>
);

// Dentro de la pulpa: crema con fibras, cáscara con manchas a los lados
const Pulpa: React.FC<{t: number; manchas?: number}> = ({t, manchas = 1}) => (
  <g>
    <rect x={-500} y={-500} width={2080} height={3000} fill="url(#pmPulpa)" />
    {Array.from({length: 12}, (_, i) => <path key={i} d={`M${60 + i * 86} -100 C${30 + i * 86 + Math.sin(t + i) * 10} 700 ${100 + i * 86} 1300 ${60 + i * 86} 2100`} stroke="#EED48A" strokeWidth={5} fill="none" opacity={0.55} />)}
    <path d={`M540 -100 C500 600 580 1300 540 2100`} stroke="#C9A050" strokeWidth={26} fill="none" opacity={0.25} />
    {Array.from({length: 12}, (_, i) => <ellipse key={`s${i}`} cx={540 + Math.sin(i * 0.8) * 20} cy={480 + i * 100} rx={9} ry={6} fill="#5A3A1A" opacity={0.55} />)}
    {[-1, 1].map((l) => (
      <g key={l} filter="url(#pmPiel)">
        <path d={l < 0 ? 'M-200 -200 L110 -200 C60 600 60 1300 110 2200 L-200 2200 Z' : 'M1280 -200 L970 -200 C1020 600 1020 1300 970 2200 L1280 2200 Z'} fill="url(#pmBan)" />
        {Array.from({length: 7}, (_, i) => <ellipse key={i} cx={l < 0 ? 40 + rnd(i, 9) * 40 : 1040 - rnd(i, 9) * 40} cy={500 + i * 180} rx={(14 + rnd(i, 8) * 16) * (0.3 + manchas * 0.9)} ry={(10 + rnd(i, 7) * 10) * (0.3 + manchas * 0.9)} fill={MAN} opacity={clamp(manchas * 1.5)} />)}
      </g>
    ))}
  </g>
);

// Velódromo al amanecer: cielo melocotón-turquesa, gradas con público, pista peraltada de madera
const Velodromo: React.FC<{t: number; cy?: number; rx?: number; ry?: number; luz?: number}> = ({t, cy = 1180, rx = 900, ry = 430, luz = 0}) => (
  <g>
    <rect x={-600} y={-600} width={2280} height={3200} fill="url(#pmCielo)" />
    <circle cx={820} cy={cy - ry - 120} r={150} fill="url(#pmSol)" opacity={0.9 + luz * 0.1} />
    {[0, 1, 2].map((i) => <ellipse key={i} cx={200 + i * 380 + ((t * 20 + i * 200) % 400) - 200} cy={540 + i * 50} rx={130} ry={30} fill="#fff" opacity={0.35} />)}
    <path d={`M-600 ${cy - ry - 40} C-200 ${cy - ry - 210} 1280 ${cy - ry - 210} 1680 ${cy - ry - 40} L1680 ${cy} L-600 ${cy} Z`} fill="#1A4A54" />
    {Array.from({length: 90}, (_, i) => { const f = Math.floor(i / 18), c = i % 18; return <circle key={i} cx={-280 + c * 92 + (f % 2) * 46} cy={cy - ry - 120 + f * 30 + Math.abs(Math.sin(t * 6 + i)) * -4 * luz} r={12} fill={['#FF8A5A', '#FFD23F', '#F4F0E6', '#5FE0D0', '#E2503E'][i % 5]} opacity={0.85} />; })}
    <ellipse cx={540} cy={cy} rx={rx} ry={ry} fill="url(#pmPista)" />
    <ellipse cx={540} cy={cy} rx={rx} ry={ry} fill="#fff" filter="url(#madera)" opacity={0.35} />
    <ellipse cx={540} cy={cy} rx={rx * 0.86} ry={ry * 0.8} fill="none" stroke="#E2503E" strokeWidth={6} />
    <ellipse cx={540} cy={cy} rx={rx * 0.8} ry={ry * 0.7} fill="none" stroke="#1E1E24" strokeWidth={6} />
    <ellipse cx={540} cy={cy} rx={rx * 0.74} ry={ry * 0.6} fill="none" stroke="#2E7CE0" strokeWidth={24} />
    <ellipse cx={540} cy={cy} rx={rx * 0.68} ry={ry * 0.5} fill="url(#pmPiso)" />
    {Array.from({length: 6}, (_, i) => <line key={i} x1={540 + (i - 2.5) * 140} y1={cy - ry * 0.42} x2={540 + (i - 2.5) * 140} y2={cy + ry * 0.42} stroke="#fff" strokeWidth={3} opacity={0.12} />)}
  </g>
);

// Pared del intestino: rosa, vellosidades como alfombra que ondulan
const Intestino: React.FC<{t: number; y0?: number}> = ({t, y0 = 1320}) => (
  <g>
    <rect x={-600} y={-600} width={2280} height={3200} fill="url(#pmIntes)" />
    {Array.from({length: 7}, (_, i) => <path key={i} d={`M-300 ${520 + i * 130} C100 ${480 + i * 130 + Math.sin(t + i) * 14} 700 ${560 + i * 130} 1400 ${510 + i * 130}`} stroke="#FFC6D0" strokeWidth={8} fill="none" opacity={0.18} />)}
    <g filter="url(#pmCarne)">
      {Array.from({length: 16}, (_, i) => {
        const x = -120 + i * 86, sw = Math.sin(t * 2.2 + i * 0.7) * 10;
        return <path key={i} d={`M${x - 34} ${y0 + 400} L${x - 30} ${y0 + 40} C${x - 30 + sw} ${y0 - 70} ${x + 30 + sw} ${y0 - 70} ${x + 30} ${y0 + 40} L${x + 34} ${y0 + 400} Z`} fill={i % 2 ? '#F07A92' : '#E4627E'} />;
      })}
    </g>
    <Motas t={t} x0={0} y0={500} w={1080} h={900} n={14} c="#FFE0E8" o={0.3} sem={5} />
  </g>
);

const Puerta: React.FC<{x: number; y: number; s?: number; abre?: number; col?: string; letra: string; luz?: number}> = ({x, y, s = 1, abre = 0, col = AMA, letra, luz = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-150 200 L-150 -60 C-150 -200 150 -200 150 -60 L150 200 Z" fill="#7A1A36" />
    <path d="M-118 200 L-118 -50 C-118 -160 118 -160 118 -50 L118 200 Z" fill={luz > 0 ? '#FFF2C0' : '#4A0A20'} opacity={luz > 0 ? 0.4 + luz * 0.6 : 1} />
    <g filter="url(#pmCarne)">
      <path d={`M-118 200 L-118 -50 C-118 -110 -60 -150 0 -158 L0 200 Z`} transform={`translate(${-abre * 112} 0) scale(${1 - abre * 0.85} 1)`} fill={col} />
      <path d={`M118 200 L118 -50 C118 -110 60 -150 0 -158 L0 200 Z`} transform={`translate(${abre * 112} 0) scale(${1 - abre * 0.85} 1)`} fill={col} />
    </g>
    <path d="M-150 200 L-150 -60 C-150 -200 150 -200 150 -60 L150 200" stroke="#FFB0C0" strokeWidth={10} fill="none" />
    {letra ? <circle cx={0} cy={-210} r={44} fill={col} stroke="#7A1A36" strokeWidth={6} /> : null}
    {letra ? <text x={0} y={-194} textAnchor="middle" fontFamily="sans-serif" fontWeight={900} fontSize={48} fill="#5A1028">{letra}</text> : null}
  </g>
);

// Cocina de casa: de noche (lámpara) o de día (dia 0→1)
const CocinaCasa: React.FC<{t: number; dia: number; mesa?: number}> = ({t, dia, mesa = 1330}) => (
  <g>
    <rect x={-500} y={-500} width={2080} height={3000} fill="url(#pmNoche)" />
    <rect x={-500} y={-500} width={2080} height={3000} fill="url(#pmDia)" opacity={dia} />
    {Array.from({length: 9}, (_, i) => <line key={i} x1={-100 + i * 150} y1={430} x2={-100 + i * 150} y2={mesa} stroke={dia > 0.5 ? '#E8C89A' : '#3A2E50'} strokeWidth={4} opacity={0.5} />)}
    <rect x={90} y={500} width={380} height={460} rx={20} fill={dia > 0.5 ? '#BFEFFF' : '#0C1030'} />
    {dia > 0.5 ? <circle cx={380} cy={600} r={60} fill="url(#pmSol)" /> : <circle cx={380} cy={600} r={40} fill="#F4F0D0" opacity={0.9} />}
    {dia <= 0.5 ? Array.from({length: 8}, (_, i) => <circle key={i} cx={120 + rnd(i, 2) * 320} cy={530 + rnd(i, 3) * 380} r={3} fill="#fff" opacity={0.6} />) : null}
    <rect x={272} y={500} width={16} height={460} fill="#E8DCC8" /><rect x={90} y={720} width={380} height={16} fill="#E8DCC8" />
    <rect x={90} y={500} width={380} height={460} rx={20} fill="none" stroke="#E8DCC8" strokeWidth={20} />
    {dia > 0.5 ? <path d={`M470 520 L1100 ${mesa} L600 ${mesa} L90 960 Z`} fill="#FFF0C0" opacity={0.18} /> : null}
    <line x1={640} y1={-100} x2={640} y2={480} stroke="#1A1420" strokeWidth={6} />
    <path d="M560 540 L720 540 L680 470 L600 470 Z" fill={dia > 0.5 ? '#E2A050' : '#F2A040'} />
    {dia <= 0.5 ? <ellipse cx={640} cy={720} rx={360} ry={300} fill="url(#pmHalo)" opacity={0.55} /> : null}
    <Motas t={t} x0={300} y0={520} w={700} h={700} n={10} c={dia > 0.5 ? '#FFF6D0' : '#FFD08A'} o={0.28} sem={8} />
    <rect x={-500} y={mesa} width={2080} height={1200} fill="url(#pmMadera)" />
    <rect x={-500} y={mesa} width={2080} height={1200} fill="#fff" filter="url(#madera)" opacity={0.45} />
    <rect x={-500} y={mesa} width={2080} height={1200} fill="#1A1030" opacity={(1 - dia) * 0.45} />
    <rect x={-500} y={mesa - 4} width={2080} height={12} fill="#FFE9C4" opacity={0.5} />
  </g>
);

const Calendario: React.FC<{x: number; y: number; dia: string; marca: 'ok' | 'mal'; flip?: number}> = ({x, y, dia, marca, flip = 0}) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-120} y={-130} width={240} height={270} rx={18} fill="#FFFDF4" filter="url(#pmBla)" />
    <rect x={-120} y={-130} width={240} height={70} rx={18} fill="#E2503E" />
    {[-70, 70].map((xx) => <circle key={xx} cx={xx} cy={-130} r={12} fill="#5A6670" />)}
    <g transform={`scale(1 ${1 - flip})`}>
      <text x={0} y={-80} textAnchor="middle" fontFamily="sans-serif" fontWeight={900} fontSize={44} fill="#fff">{dia}</text>
      {marca === 'ok' ? <path d="M-50 30 L-14 70 L56 -16" stroke="#2F9468" strokeWidth={22} fill="none" strokeLinecap="round" strokeLinejoin="round" /> : <path d="M-46 -10 L46 82 M46 -10 L-46 82" stroke="#E2503E" strokeWidth={22} strokeLinecap="round" />}
    </g>
  </g>
);

const Cubo: React.FC<{x: number; y: number; s?: number; tapa?: number; lleno?: boolean}> = ({x, y, s = 1, tapa = 0, lleno = false}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <g filter="url(#pmMet)"><path d="M-130 -150 L130 -150 L110 160 L-110 160 Z" fill="#6A7A86" /></g>
    {[-60, 0, 60].map((xx) => <line key={xx} x1={xx} y1={-120} x2={xx * 0.85} y2={140} stroke="#4A5660" strokeWidth={6} />)}
    {lleno ? <ellipse cx={0} cy={-150} rx={120} ry={22} fill="#2A2018" /> : <ellipse cx={0} cy={-150} rx={120} ry={22} fill="#3A444C" />}
    <g transform={`rotate(${-lerp(70, 0, tapa)} -130 -160)`}><rect x={-140} y={-176} width={280} height={30} rx={12} fill="#8A9AA6" /><rect x={-24} y={-196} width={48} height={24} rx={8} fill="#5A6670" /></g>
  </g>
);

const Gimnasio: React.FC<{t: number; suelo?: number}> = ({t, suelo = 1300}) => (
  <g>
    <rect x={-500} y={-500} width={2080} height={3000} fill="url(#pmGym)" />
    <rect x={620} y={460} width={420} height={360} rx={16} fill="#5FA8C8" opacity={0.55} />
    <path d="M620 640 L1040 600" stroke="#B8E6F0" strokeWidth={6} opacity={0.4} />
    <path d={`M620 470 L1040 470 L700 ${suelo} L100 ${suelo} Z`} fill="#BFE8FF" opacity={0.07} />
    <g filter="url(#pmMet)">
      <rect x={60} y={720} width={30} height={suelo - 720} fill="#2A2A30" /><rect x={460} y={720} width={30} height={suelo - 720} fill="#2A2A30" />
      {[0, 1, 2].map((i) => <g key={i}><rect x={80} y={800 + i * 150} width={390} height={16} fill="#3A3A44" />{[0, 1, 2, 3].map((j) => <g key={j}><rect x={110 + j * 90} y={770 + i * 150} width={22} height={44} rx={6} fill="#E2503E" /><rect x={130 + j * 90} y={786 + i * 150} width={30} height={12} fill="#8A8A90" /><rect x={158 + j * 90} y={770 + i * 150} width={22} height={44} rx={6} fill="#E2503E" /></g>)}</g>)}
    </g>
    <rect x={-500} y={suelo} width={2080} height={1200} fill="#3A3440" />
    {Array.from({length: 8}, (_, i) => <line key={i} x1={-200 + i * 220} y1={suelo} x2={-600 + i * 330} y2={suelo + 700} stroke="#4A4452" strokeWidth={5} />)}
    <Motas t={t} x0={500} y0={500} w={600} h={800} n={10} c="#DFF6FF" o={0.25} sem={11} />
  </g>
);

const FondoCTA: React.FC<{t: number}> = ({t}) => (
  <g>
    <rect x={-500} y={-500} width={2080} height={3000} fill="url(#pmTurq)" />
    {Array.from({length: 26}, (_, i) => {
      const y = ((rnd(i, 4) * 1700 + t * (90 + rnd(i, 6) * 90)) % 1700) + 300, x = rnd(i, 3) * 1080 + Math.sin(t * 2 + i) * 30;
      return i % 2 ? <rect key={i} x={x} y={y} width={20} height={20} rx={4} fill="#fff" opacity={0.7} transform={`rotate(${t * 90 + i * 20} ${x + 10} ${y + 10})`} /> : <path key={i} d={GOTA} transform={`translate(${x} ${y}) scale(0.28)`} fill={i % 4 ? MIE : AMA} opacity={0.8} />;
    })}
  </g>
);

// Piernas de corredor (destino del viaje)
const Piernas: React.FC<{x: number; y: number; s?: number; patada?: number; luz?: number}> = ({x, y, s = 1, patada = 0, luz = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {luz > 0 ? <ellipse cx={0} cy={110} rx={200} ry={220} fill="url(#pmHalo)" opacity={luz} /> : null}
    <g filter="url(#pmPers)">
      <path d="M-46 20 L-56 226" stroke="#E8AC80" strokeWidth={44} strokeLinecap="round" />
      <path d={`M46 20 L${56 + patada * 70} ${226 - patada * 50}`} stroke="#E8AC80" strokeWidth={44} strokeLinecap="round" />
      <path d="M-96 -60 L96 -60 L104 60 L8 60 L0 30 L-8 60 L-104 60 Z" fill={TUR2} />
    </g>
    <path d="M-80 -40 L-80 50 M80 -40 L80 50" stroke="#fff" strokeWidth={6} opacity={0.6} />
    <ellipse cx={-70} cy={240} rx={46} ry={20} fill="#E2503E" stroke="#fff" strokeWidth={6} />
    <ellipse cx={70 + patada * 74} cy={240 - patada * 50} rx={46} ry={20} fill="#E2503E" stroke="#fff" strokeWidth={6} />
  </g>
);

const RUTA: P[] = [{x: 380, y: 790}, {x: 650, y: 830}, {x: 760, y: 960}, {x: 560, y: 1060}, {x: 340, y: 1110}, {x: 320, y: 1250}, {x: 520, y: 1320}, {x: 700, y: 1250}];
const sobreRuta = (pts: P[], k: number): P[] => {
  const segs = pts.slice(1).map((p, i) => Math.hypot(p.x - pts[i].x, p.y - pts[i].y));
  let rest = clamp(k) * segs.reduce((a, b) => a + b, 0);
  const out: P[] = [pts[0]];
  for (let i = 0; i < segs.length; i++) {
    if (rest >= segs[i]) { out.push(pts[i + 1]); rest -= segs[i]; } else { const q = rest / segs[i]; out.push({x: lerp(pts[i].x, pts[i + 1].x, q), y: lerp(pts[i].y, pts[i + 1].y, q)}); break; }
  }
  return out;
};
const dP = (pts: P[]) => 'M' + pts.map((p) => `${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(' L');
const Destello: React.FC<{x: number; y: number; k: number; s?: number; c?: string}> = ({x, y, k, s = 1, c = '#FFF6C0'}) => (k <= 0 || k >= 1 ? null : (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={1 - k}>
    {Array.from({length: 8}, (_, i) => <line key={i} x1={0} y1={-30 - k * 40} x2={0} y2={-60 - k * 90} transform={`rotate(${i * 45})`} stroke={c} strokeWidth={10} strokeLinecap="round" />)}
  </g>
));

// ───────────────────────── escenas ─────────────────────────
// e0 · «¿Y si tu mejor energía para entrenar se está pudriendo en tu frutero?»
const EscGancho: React.FC<E> = ({t, d, c}) => {
  const tE = c('energía'), tP = c('pudriendo'), tF = c('frutero');
  const B = t >= tP;
  const infla = back(prog(t, tE - 0.05, tE + 0.22)) * (1 - prog(t, tP - 0.3, tP));
  const rayo = golpe(t, tE, 0.9);
  const z = B ? lerp(1.62, 1.8, ease(prog(t, tP, d))) : lerp(1.0, 1.08, prog(t, 0, tP));
  const mk = prog(t, tP - 0.9, tP + 0.05), huye = easeIn(prog(t, tP + 0.42, tP + 0.85));
  const mosca: P = {x: lerp(980, 575, ease(mk)) + Math.sin(t * 9) * 30 * (1 - mk) + huye * 600, y: lerp(640, 905, ease(mk)) + Math.cos(t * 11) * 24 * (1 - mk) - huye * 420};
  const mano = prog(t, tP + 0.2, tP + 0.4) * (1 - prog(t, tP + 0.6, tP + 0.9));
  const est = Math.sin(t * 5);
  const mD: P = B ? {x: lerp(140, 70, mano), y: lerp(100, -150, mano)} : {x: 150, y: -110 + est * 60};
  const mI: P = B ? {x: -200, y: 90} : {x: -210, y: -110 - est * 60};
  const corte = prog(t, tF, tF + 0.28);
  const cubre = prog(t, d - 0.25, d);
  return (
    <g>
      <LuzDefs /><PmDefs />
      <Cam z={z} fx={B ? 500 : 540} fy={B ? lerp(985, 1010, prog(t, tF, d)) : 1020}>
        <CocinaAlba t={t} />
        <Reloj x={250} y={640} s={0.85} min={t * 40} />
        <ellipse cx={540} cy={980} rx={400} ry={440} fill="url(#pmHalo)" opacity={0.75} />
        <FruteroAtras x={540} y={1290} />
        <Platano t={t} x={250} y={1075} s={0.66} r={-12} verde gorra={false} mx={0.9} my={-0.3} boca={t > tE ? 'o' : 'feliz'} mI={{x: -170, y: 150}} mD={{x: 110, y: 170}} piernas={false} />
        <Platano t={t} x={540} y={1050} s={0.98} r={B ? 0 : est * 3} boca={B ? (corte > 0 ? 'risa' : 'o') : 'feliz'} mx={B ? (corte > 0 ? -0.2 : 0.7) : 0.2} my={B ? (corte > 0 ? 0.7 : -0.6) : 0} mI={mI} mD={mD} corte={corte} piernas={false} sq={golpe(t, tP + 0.32, 0.3)} />
        <Lata t={t} x={850} y={1130} s={0.95} r={-4 + infla * 6} infla={infla} mx={-0.7} boca={B ? 'o' : 'risa'} />
        {rayo > 0 ? <path d="M880 690 L800 840 L870 840 L790 1000" stroke="#9CFF7A" strokeWidth={20} fill="none" strokeLinejoin="round" strokeLinecap="round" opacity={rayo} /> : null}
        {t > tE + 0.5 && t < tP ? <path d="M880 700 L860 740 M820 820 L800 860" stroke="#7A8A7A" strokeWidth={10} strokeLinecap="round" opacity={0.6} /> : null}
        <FruteroDelante x={540} y={1290} />
        <Vaho t={t} x={500} y={930} w={140} n={6} alto={300} o={0.3 + corte * 0.35} />
        <Motas t={t} x0={400} y0={720} w={260} h={420} n={12} c="#FFD86A" o={0.65} sem={3} />
        {huye < 1 ? <Mosca t={t} x={mosca.x} y={mosca.y} s={1.15} /> : null}
        <Destello x={575} y={905} k={prog(t, tP + 0.35, tP + 0.65)} s={0.7} />
        <g filter="url(#b22)"><circle cx={-30} cy={1580} r={210} fill="#E89A2A" /><circle cx={1110} cy={1500} r={180} fill="#C9443A" /></g>
      </Cam>
      {cubre > 0 ? <rect x={0} y={0} width={1080} height={1920} fill="#FFE7A0" opacity={cubre} /> : null}
      <Vin />
    </g>
  );
};

// e1 · «Plátano, miel y sal: mira cómo viajan hasta tus piernas.»
const EscTrio: React.FC<E> = ({t, d, c}) => {
  const tPl = c('Plátano'), tMi = c('miel'), tSa = c('sal'), tMr = c('mira'), tPi = c('piernas');
  const B = t >= tMr;
  const cae = (t0: number) => ({k: back(prog(t, t0 - 0.1, t0 + 0.18)), y: (1 - easeOut(prog(t, t0 - 0.12, t0 + 0.06))) * -800});
  const a = cae(tPl), b = cae(tMi), s = cae(tSa);
  const gota = prog(t, tMi + 0.1, tMi + 0.45);
  const incl = prog(t, tSa, tSa + 0.12) * (1 - prog(t, tSa + 0.45, tSa + 0.6));
  const ruta = sobreRuta(RUTA, ease(prog(t, tMr + 0.05, tPi)));
  const fin = ruta[ruta.length - 1];
  const pi = prog(t, tPi, tPi + 0.2);
  const barre = prog(t, d - 0.24, d);
  return (
    <g>
      <LuzDefs /><PmDefs />
      {!B ? (
        <Cam z={lerp(1.2, 1.13, prog(t, 0, tMr))} fx={540} fy={990} rot={lerp(-2, 0, prog(t, 0, tMr))}>
          <MesaCenital t={t} />
          <g filter="url(#pmBla)"><circle cx={40} cy={1560} r={280} fill="#FFFDF4" /></g>
          <circle cx={40} cy={1560} r={200} fill="none" stroke="#E8DCC8" strokeWidth={8} />
          <g transform="translate(1030 760) rotate(14)" filter="url(#pmMet)"><rect x={-14} y={-260} width={28} height={420} rx={12} fill="#C8D0D8" />{[-12, 0, 12].map((xx) => <rect key={xx} x={xx - 3} y={-340} width={6} height={90} fill="#C8D0D8" />)}</g>
          {b.k > 0 ? <Sombra x={250} y={1210} rx={140 * b.k} /> : null}
          {a.k > 0 ? <Sombra x={560} y={1300} rx={130 * a.k} /> : null}
          {s.k > 0 ? <Sombra x={860} y={1230} rx={90 * s.k} /> : null}
          {gota > 0 ? <Gota t={t} x={lerp(350, 400, gota)} y={lerp(960, 1200, easeIn(gota))} s={0.7} boca="risa" mx={0.6} /> : null}
          {b.k > 0 ? <g transform={`translate(0 ${b.y})`}><Tarro t={t} x={250} y={1070} s={0.95 * b.k} boca="risa" mx={0.5} gotea={prog(t, tMi, tMi + 0.3)} sq={golpe(t, tMi + 0.08, 0.3)} /></g> : null}
          {a.k > 0 ? <g transform={`translate(0 ${a.y})`}><Platano t={t} x={560} y={1000} s={0.95 * a.k} boca="feliz" mx={0} my={0.2} mD={t > tPl + 0.15 ? {x: 150, y: -170 + Math.sin(t * 14) * 30} : {x: 130, y: 110}} sq={golpe(t, tPl + 0.06, 0.3)} /></g> : null}
          {s.k > 0 ? <g transform={`translate(0 ${s.y})`}><Salero t={t} x={860} y={1110} s={0.85 * s.k} r={-28 * incl} mx={-0.6} sq={golpe(t, tSa + 0.06, 0.3)} /></g> : null}
          {[0, 1, 2].map((i) => { const k = prog(t, tSa + 0.12 + i * 0.07, tSa + 0.45 + i * 0.07); return k > 0 ? <rect key={i} x={790 + i * 34} y={lerp(1000, 1240, easeIn(k))} width={22} height={22} rx={4} fill="#fff" stroke="#9AB0C0" strokeWidth={3} transform={`rotate(${k * 200} ${800 + i * 34} ${lerp(1010, 1250, easeIn(k))})`} /> : null; })}
        </Cam>
      ) : (
        <Cam z={lerp(1.0, 1.06, prog(t, tMr, d))} fx={540} fy={1010}>
          <MesaCenital t={t} />
          <g transform="rotate(-3 540 1000)">
            <g filter="url(#pmBla)"><rect x={110} y={500} width={860} height={1030} rx={20} fill="#FFF8E6" /></g>
            {Array.from({length: 8}, (_, i) => <line key={i} x1={150} x2={930} y1={560 + i * 130} y2={560 + i * 130} stroke="#E8DCC0" strokeWidth={3} />)}
          </g>
          <path d="M300 1040 C380 990 540 990 580 1060 C620 1130 470 1170 380 1150 C290 1130 280 1220 360 1240" stroke="#C04A66" strokeWidth={70} fill="none" strokeLinecap="round" opacity={0.35} />
          <path d="M300 1040 C380 990 540 990 580 1060 C620 1130 470 1170 380 1150 C290 1130 280 1220 360 1240" stroke="#F28AA0" strokeWidth={50} fill="none" strokeLinecap="round" />
          <path d={dP(RUTA)} stroke="#8A6A4A" strokeWidth={8} fill="none" strokeDasharray="4 22" strokeLinecap="round" opacity={0.6} />
          <path d={dP(ruta)} stroke={MIE} strokeWidth={14} fill="none" strokeDasharray="18 14" strokeLinecap="round" strokeDashoffset={-t * 80} />
          <Tarro t={t} x={170} y={640} s={0.45} boca="risa" mx={0.6} my={0.5} />
          <Platano t={t} x={330} y={610} s={0.44} boca="feliz" mx={0.5} my={0.6} mD={{x: 160, y: 40}} />
          <Salero t={t} x={480} y={660} s={0.42} mx={0.3} my={0.6} />
          <Piernas x={800} y={1180} s={0.95} patada={Math.sin(prog(t, tPi, tPi + 0.4) * Math.PI)} luz={pi} />
          <Gota t={t} x={fin.x} y={fin.y - 30} s={0.62} tipo={ruta.length % 2 ? 'glu' : 'fru'} boca="risa" mx={0.7} />
          <Destello x={800} y={1300} k={prog(t, tPi, tPi + 0.4)} s={1.4} c={AMA} />
        </Cam>
      )}
      {barre > 0 ? <g transform={`translate(${lerp(1200, -1400, barre)} 0) skewX(-20)`}>{['#2E7CE0', '#1E1E24', '#E2503E', '#F6DCAE'].map((k, i) => <rect key={i} x={i * 220} y={-200} width={i === 3 ? 1400 : 200} height={2400} fill={k} />)}</g> : null}
      <Vin />
    </g>
  );
};

// e2 · «Un plátano manchado ya convirtió su almidón en azúcar.»
const GRAN: P[] = [{x: 250, y: 600}, {x: 520, y: 560}, {x: 800, y: 620}, {x: 330, y: 820}, {x: 640, y: 800}, {x: 860, y: 900}, {x: 220, y: 1060}, {x: 480, y: 1060}, {x: 740, y: 1120}, {x: 330, y: 1300}, {x: 600, y: 1330}, {x: 850, y: 1360}];
const ANILLO: P[] = Array.from({length: 6}, (_, i) => ({x: 540 + Math.cos(i * 1.047 + 0.5) * 270, y: 960 + Math.sin(i * 1.047 + 0.5) * 230}));
const EscAlmidon: React.FC<E> = ({t, d, c}) => {
  const tMa = c('manchado'), tAl = c('almidón'), tAz = c('azúcar');
  const B = t >= tAl;
  const man = ease(prog(t, tMa - 0.1, tMa + 0.4));
  const rompe = easeOut(prog(t, tAz, tAz + 0.35));
  const agita = prog(t, tAl, tAl + 0.1) * (1 - rompe);
  const zEnd = easeIn(prog(t, d - 0.28, d));
  return (
    <g>
      <LuzDefs /><PmDefs />
      {!B ? (
        <Cam z={lerp(1.0, 1.1, prog(t, 0, tAl))} fx={540} fy={980}>
          <Pulpa t={t} manchas={0.1 + man * 0.9} />
          <g filter="url(#pmBla)">{GRAN.map((g, i) => <path key={i} d="M-22 -54 L22 -54 L54 -22 L54 22 L22 54 L-22 54 L-54 22 L-54 -22 Z" transform={`translate(${g.x} ${g.y + Math.sin(t * 2 + i) * 6}) rotate(${i * 17}) scale(0.95)`} fill="url(#pmAlm)" />)}</g>
          {GRAN.map((g, i) => <Cara key={i} t={t + i * 0.37} x={g.x} y={g.y - 4 + Math.sin(t * 2 + i) * 6} s={0.22} my={0.8} boca={t > tMa + 0.2 && i % 3 === 0 ? 'o' : 'feliz'} sep={70} />)}
          {GRAN.map((g, i) => (i % 4 === 1 ? <text key={`z${i}`} x={g.x + 40} y={g.y - 50 - ((t * 40 + i * 13) % 40)} fontFamily="sans-serif" fontWeight={800} fontSize={42} fill="#8A7A5A" opacity={0.7}>z</text> : null))}
          <Destello x={80} y={900} k={prog(t, tMa, tMa + 0.4)} s={1.2} c={MAN} />
          <Destello x={1000} y={700} k={prog(t, tMa + 0.1, tMa + 0.5)} s={1.2} c={MAN} />
        </Cam>
      ) : (
        <Cam z={lerp(1.0, 1.55, zEnd)} fx={lerp(540, ANILLO[5].x, zEnd)} fy={lerp(960, ANILLO[5].y, zEnd)}>
          <Pulpa t={t} manchas={1} />
          <ellipse cx={540} cy={960} rx={420} ry={380} fill="url(#pmHalo)" opacity={0.3 + rompe * 0.6} />
          {ANILLO.map((g, i) => (rompe < 1 ? <Almidon key={i} t={t} x={g.x + Math.sin(t * 40 + i) * 8 * agita} y={g.y} s={1.6 * (1 - rompe)} r={i * 14 + Math.sin(t * 30 + i) * 10 * agita} boca="o" my={agita > 0 ? -0.4 : 0.7} /> : null))}
          {rompe > 0 ? ANILLO.map((g, i) => [0, 1, 2].map((j) => {
            const a = i * 1.047 + j * 2.09 + 0.3, r = 40 + rompe * 110;
            return <Cristal key={`${i}${j}`} t={t} x={g.x + Math.cos(a) * r} y={g.y + Math.sin(a) * r * 0.8} s={0.8 * back(rompe)} r={rompe * 180 + j * 40} boca="risa" mx={Math.cos(a)} />;
          })) : null}
          {ANILLO.map((g, i) => <Destello key={`d${i}`} x={g.x} y={g.y} k={prog(t, tAz + 0.02, tAz + 0.4)} s={1.1} />)}
          <Platano t={t} x={170} y={1350} s={0.34} verde gorra={false} boca="feliz" mx={0.7} piernas={false} />
          <Platano t={t} x={890} y={1350} s={0.34} boca={rompe > 0 ? 'risa' : 'feliz'} mx={-0.7} piernas={false} />
          <path d="M290 1400 L760 1400 M720 1370 L762 1400 L720 1430" stroke="#8A6A2A" strokeWidth={12} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={0.7} />
          <Rot x={200} y={1130} ax={175} ay={1250} k={prog(t, tAl, tAl + 0.25)}>almidón</Rot>
          <Rot x={860} y={1130} ax={885} ay={1250} k={prog(t, tAz, tAz + 0.25)}>azúcar</Rot>
        </Cam>
      )}
      <Vin />
    </g>
  );
};

// e3 · «Pero un solo azúcar no basta. Falta la miel.»
const EscCarril: React.FC<E> = ({t, d, c}) => {
  const tSo = c('solo'), tBa = c('basta'), tFa = c('Falta'), tMi = c('miel');
  const B = t >= tFa;
  const cy = 1150, RX = 900 * 0.74, RY = 430 * 0.6;
  const th = 0.9 + t * 0.9 - Math.max(0, t - tBa) * 0.5;
  const pos: P = {x: 540 + Math.cos(th) * RX, y: cy + Math.sin(th) * RY};
  const izq = Math.sin(th) > 0;
  const rueda = easeOut(prog(t, tFa, tFa + 0.38));
  const salta = back(prog(t, tMi, tMi + 0.25)) * (1 - prog(t, tMi + 0.25, tMi + 0.35));
  const vuelca = easeIn(prog(t, d - 0.25, d));
  const crist = (b: Boca, mx: number) => <Cristal t={t} x={0} y={0} s={0.7} boca={b} mx={mx} />;
  return (
    <g>
      <LuzDefs /><PmDefs />
      {!B ? (
        <Cam z={lerp(1.0, 1.06, prog(t, 0, tFa))} fx={540} fy={1060}>
          <Velodromo t={t} cy={cy} />
          <ellipse cx={540} cy={cy} rx={RX} ry={RY} fill="none" stroke={AMA} strokeWidth={40} opacity={0.75 * prog(t, tSo, tSo + 0.2)} />
          <g transform={`translate(${pos.x} ${pos.y}) scale(${izq ? -1 : 1} 1)`}>
            <Ciclista t={t} x={0} y={0} s={1.15} col="#E3A010" vel={lerp(9, 3, prog(t, tBa, tBa + 0.3))} cabeza={crist(t > tBa ? 'triste' : 'feliz', 0.8)} />
          </g>
          {[0, 1, 2].map((i) => { const q = (t * 2 + i / 3) % 1; return <path key={i} d={GOTA} transform={`translate(${pos.x + (i - 1) * 30} ${pos.y - 170 + q * 50}) scale(0.18)`} fill="#9FE0FF" opacity={(1 - q) * prog(t, tSo, tSo + 0.3)} />; })}
          <Rot x={540} y={1110} ax={540} ay={cy + RY - 10} k={prog(t, tSo, tSo + 0.25)}>un carril</Rot>
          {t > tBa ? (
            <g transform={`translate(830 690) scale(${back(prog(t, tBa, tBa + 0.25))})`}>
              {[[-60, 10, 70], [0, -20, 80], [60, 10, 70], [0, 30, 90]].map(([a, b, r], i) => <circle key={i} cx={a} cy={b} r={r} fill="#C8D2DA" />)}
              <text x={0} y={52} textAnchor="middle" fontFamily="sans-serif" fontWeight={900} fontSize={110} fill="#3A4A5A">?</text>
            </g>
          ) : null}
          <g filter="url(#b8)"><rect x={-100} y={1530} width={1300} height={30} fill="#8A9AA6" />{Array.from({length: 8}, (_, i) => <rect key={i} x={-40 + i * 160} y={1530} width={20} height={300} fill="#6A7A86" />)}</g>
        </Cam>
      ) : (
        <Cam z={lerp(1.35, 1.42, prog(t, tFa, d))} fx={700} fy={1180}>
          <Velodromo t={t} cy={cy} />
          <g transform="translate(470 1330)"><Ciclista t={t} x={0} y={0} s={0.85} col="#E3A010" vel={0} cabeza={crist(t > tMi ? 'risa' : 'o', 1)} /></g>
          <Sombra x={lerp(1250, 820, rueda)} y={1395} rx={120} />
          <Tarro t={t} x={lerp(1250, 820, rueda)} y={1250 - salta * 70} s={0.9} r={(1 - rueda) * 400 + vuelca * -70} boca={t > tMi ? 'risa' : 'o'} mx={-0.8} sq={golpe(t, tFa + 0.38, 0.3)} />
          <Destello x={800} y={1150} k={prog(t, tMi, tMi + 0.35)} s={1.2} c={AMA} />
          <path d="M1000 1330 L1100 1330 M1010 1290 L1120 1290 M1020 1370 L1090 1370" stroke="#fff" strokeWidth={8} strokeLinecap="round" opacity={0.6 * (1 - rueda)} />
        </Cam>
      )}
      <Vin />
    </g>
  );
};

// e4 · «La miel trae glucosa y fructosa: cada una entra por su propia puerta.»
const EscPuertas: React.FC<E> = ({t, d, c}) => {
  const tMi = c('miel'), tGl = c('glucosa'), tFr = c('fructosa'), tCa = c('cada'), tEn = c('entra'), tPu = c('puerta');
  const B = t >= tCa;
  const abre = easeOut(prog(t, tEn, tEn + 0.25));
  const zz = easeOut(prog(t, tPu - 0.05, d));
  return (
    <g>
      <LuzDefs /><PmDefs />
      {!B ? (
        <Cam z={lerp(1.06, 1.0, prog(t, 0, tCa))} fx={540} fy={1000}>
          <Intestino t={t} />
          <path d={`M548 740 C${548 + Math.sin(t * 6) * 10} 880 ${540 - Math.sin(t * 5) * 10} 980 540 1080`} stroke={MIE} strokeWidth={30} fill="none" strokeLinecap="round" opacity={prog(t, 0, 0.15)} />
          <ellipse cx={540} cy={1110} rx={130} ry={30} fill={MIE} opacity={0.8} />
          <Tarro t={t} x={540} y={630} s={0.88} r={168} boca="risa" mx={0} my={-0.6} />
          {[0, 1, 2, 3, 4, 5].map((i) => {
            const glu = i < 3, j = i % 3;
            const nace = prog(t, tMi - 0.2 + i * 0.07, tMi + 0.1 + i * 0.07);
            const va = glu ? ease(prog(t, tGl, tGl + 0.3)) : ease(prog(t, tFr, tFr + 0.3));
            const p0: P = {x: 540 + (i - 2.5) * 50, y: 1080};
            const p1: P = glu ? {x: 170 + j * 125, y: 1220} : {x: 660 + j * 125, y: 1220};
            return nace > 0 ? <Gota key={i} t={t} x={lerp(p0.x, p1.x, va)} y={lerp(lerp(780, p0.y, easeIn(nace)), p1.y, va) - Math.sin(va * Math.PI) * 80} s={1.3} tipo={glu ? 'glu' : 'fru'} boca={va > 0.9 ? 'risa' : 'feliz'} mx={glu ? -0.6 : 0.6} /> : null;
          })}
          <Rot x={290} y={960} ax={295} ay={1120} k={prog(t, tGl, tGl + 0.25)}>glucosa</Rot>
          <Rot x={790} y={960} ax={785} ay={1120} k={prog(t, tFr, tFr + 0.25)}>fructosa</Rot>
        </Cam>
      ) : (
        <Cam z={lerp(1.0, 1.5, zz)} fx={lerp(540, 300, zz)} fy={lerp(1010, 1060, zz)}>
          <Intestino t={t} y0={1360} />
          <Puerta x={290} y={1020} s={1.15} col={AMA} letra="A" abre={abre} luz={abre} />
          <Puerta x={790} y={1020} s={1.15} col={MIE} letra="B" abre={abre} luz={abre} />
          {[0, 1, 2, 3, 4, 5].map((i) => {
            const glu = i < 3, j = i % 3, dx = glu ? 290 : 790;
            const k = ease(prog(t, tEn + 0.1 + j * 0.12, tEn + 0.55 + j * 0.12));
            const x = lerp(dx + (j - 1) * 120, dx, k), y = lerp(1360, 1110, k);
            return k < 1 ? <Gota key={i} t={t} x={x} y={y + Math.abs(Math.sin(t * 10 + i)) * -14 * (1 - k)} s={lerp(1.15, 0.55, k)} tipo={glu ? 'glu' : 'fru'} boca={k > 0.2 ? 'risa' : 'feliz'} my={-0.7} /> : null;
          })}
          <path d="M470 1400 L470 1300 M440 1330 L470 1296 L500 1330 M610 1400 L610 1300 M580 1330 L610 1296 L640 1330" stroke="#FFE0E8" strokeWidth={12} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={0.7} />
          <Destello x={300} y={980} k={prog(t, tEn, tEn + 0.4)} s={1.4} c={AMA} />
          <Destello x={780} y={980} k={prog(t, tEn, tEn + 0.4)} s={1.4} c={MIE} />
        </Cam>
      )}
      <Vin />
    </g>
  );
};

// e5 · «¿Y para qué la sal? La glucosa solo pasa con sodio.»
const EscSodio: React.FC<E> = ({t, d, c}) => {
  const tSa = c('sal'), tGl = c('glucosa'), tSo = c('solo'), tPa = c('pasa'), tSd = c('sodio');
  const B = t >= tGl;
  const entra = back(prog(t, tSa - 0.1, tSa + 0.2));
  const choque = t < tSa ? Math.max(0, Math.sin(t * 10)) : 0;
  const abre = easeOut(prog(t, tSd - 0.05, tSd + 0.2));
  const pasa = ease(prog(t, tSd + 0.1, d));
  const incl = prog(t, tSo - 0.1, tSo + 0.1);
  const hop = ease(prog(t, tPa - 0.15, tPa + 0.1));
  const g: P = {x: lerp(450, 520, pasa) + choque * 24, y: lerp(1300, 1120, pasa)};
  const sal: P = {x: lerp(lerp(700, 610, hop), 580, pasa), y: lerp(1380 - Math.sin(hop * Math.PI) * 90, 1130, pasa)};
  const flash = prog(t, d - 0.18, d);
  const escena = (
    <g>
      <Intestino t={t} y0={1420} />
      <Puerta x={540} y={950} s={1.45} col={AMA} letra={B ? '' : 'A'} abre={abre} luz={abre} />
      <circle cx={790} cy={760} r={26} fill={abre > 0 ? '#5AE07A' : '#FF4A3A'} stroke="#5A1028" strokeWidth={6} />
      {t > tSo ? [0, 1, 2].map((i) => { const k = prog(t, tSo + i * 0.1, tSo + 0.5 + i * 0.1); return i > 0 && k > 0 ? <rect key={i} x={700 + i * 40} y={lerp(1110, 1400, k)} width={26} height={26} rx={5} fill="#fff" stroke="#9AB0C0" strokeWidth={3} /> : null; }) : null}
      {t > tSo ? <GranoSal t={t} x={sal.x} y={t < tPa - 0.15 ? lerp(1110, 1380, prog(t, tSo, tSo + 0.5)) : sal.y} s={lerp(0.9, 0.6, pasa)} r={t < tPa ? t * 200 : 0} boca="risa" mx={-0.8} /> : null}
      {hop > 0.9 ? <path d={`M${g.x + 40} ${g.y + 30} Q${(g.x + sal.x) / 2} ${g.y + 60} ${sal.x - 30} ${sal.y + 10}`} stroke="#FFF6D0" strokeWidth={10} fill="none" strokeLinecap="round" /> : null}
      <Gota t={t} x={g.x} y={g.y} s={lerp(1.35, 0.75, pasa)} r={choque * -8} boca={t < tPa ? 'triste' : 'risa'} mx={t < tSa ? 0.6 : 0.9} my={t < tSa ? -0.6 : 0.3} />
      <Sombra x={lerp(1300, 830, entra)} y={1360} rx={100} />
      <Salero t={t} x={lerp(1300, 830, clamp(entra, 0, 1.2))} y={1230} s={1.05} r={-40 * incl * (1 - prog(t, tPa, tPa + 0.2))} boca={abre > 0 ? 'risa' : 'feliz'} mx={-0.8} my={0.3} sq={golpe(t, tSa + 0.1, 0.3)} />
      <Destello x={540} y={1000} k={prog(t, tSd, tSd + 0.4)} s={2} />
      <Rot x={300} y={1500} ax={sal.x - 20} ay={sal.y + 20} k={prog(t, tSd, tSd + 0.25)}>sodio</Rot>
    </g>
  );
  return (
    <g>
      <LuzDefs /><PmDefs />
      {!B ? <Cam z={lerp(1.0, 1.05, prog(t, 0, tGl))} fx={540} fy={1000}>{escena}</Cam> : <Cam z={lerp(1.28, 1.36, prog(t, tGl, d))} fx={600} fy={1190}>{escena}</Cam>}
      {flash > 0 ? <rect x={0} y={0} width={1080} height={1920} fill="#fff" opacity={flash * 0.85} /> : null}
      <Vin />
    </g>
  );
};

// e6 · «¿Y sirve de verdad? Catorce ciclistas lo probaron en plena carrera.»
const EscCatorce: React.FC<E> = ({t, d, c}) => {
  const tSi = c('sirve'), tCa = c('Catorce'), tCi = c('ciclistas'), tCr = c('carrera');
  const B = t >= tCa;
  const n = Math.min(14, Math.max(0, Math.ceil(prog(t, tCa, tCi + 0.4) * 14)));
  const sprint = easeIn(prog(t, tCr, d)) * 260;
  const preg = prog(t, tSi - 0.15, tCa + 0.1);
  return (
    <g>
      <LuzDefs /><PmDefs />
      {!B ? (
        <Cam z={lerp(1.0, 1.08, prog(t, 0, tCa))} fx={540} fy={1000}>
          <Velodromo t={t} cy={1250} rx={1000} ry={380} />
          {preg > 0 ? <g transform={`translate(${lerp(-150, 1250, preg)} 900) rotate(${Math.sin(t * 6) * 12})`}><text x={6} y={8} textAnchor="middle" fontFamily="sans-serif" fontWeight={900} fontSize={420} fill="#0E3A44" opacity={0.4}>?</text><text x={0} y={0} textAnchor="middle" fontFamily="sans-serif" fontWeight={900} fontSize={420} fill="#FFF4DC">?</text></g> : null}
          <Sombra x={230} y={1500} rx={140} />
          <Platano t={t} x={230} y={1200} s={0.8} boca="o" mx={0.8} my={-0.7} mI={{x: -140, y: -210}} mD={{x: 130, y: 110}} r={Math.sin(t * 3) * 3} />
          <Sombra x={830} y={1470} rx={100} />
          <Tarro t={t} x={830} y={1340} s={0.62} boca="o" mx={-0.3} my={-0.8} />
          <Salero t={t} x={620} y={1390} s={0.5} mx={0.4} my={-0.8} boca="o" />
          <g filter="url(#b8)"><rect x={-100} y={1530} width={1300} height={34} fill="#8A9AA6" />{Array.from({length: 8}, (_, i) => <rect key={i} x={-30 + i * 160} y={1530} width={22} height={300} fill="#6A7A86" />)}</g>
        </Cam>
      ) : (
        <Cam z={lerp(1.0, 1.1, prog(t, tCa, d))} fx={540} fy={lerp(1000, 1080, easeOut(prog(t, tCr, d)))}>
          <Velodromo t={t} cy={900} rx={1300} ry={540} luz={1} />
          {Array.from({length: 14}, (_, i) => {
            const r = Math.floor(i / 7), j = i % 7;
            const x = 40 + j * 150 + r * 75 + (t - tCa) * 70 + sprint * (0.8 + rnd(i, 3) * 0.4);
            const y = 1290 + r * 170;
            return (
              <g key={i}>
                {i < n ? <ellipse cx={x} cy={y + 40} rx={110} ry={26} fill={AMA} opacity={0.55} /> : null}
                <Ciclista t={t} x={x} y={y} s={0.85 + r * 0.12} fase={i * 0.9} col={i % 2 ? '#E2503E' : TUR} casco={AMA} vel={10} bolsillo boca={i < n ? 'risa' : 'feliz'} />
              </g>
            );
          })}
          <g transform={`translate(540 780) scale(${1 + golpe(t, tCa + Math.ceil(prog(t, tCa, tCi + 0.4) * 14) * ((tCi + 0.4 - tCa) / 14), 0.12) * 0.08})`}>
            <text x={8} y={10} textAnchor="middle" fontFamily="sans-serif" fontWeight={900} fontSize={250} fill="#0E3A44" opacity={0.45}>{n}</text>
            <text x={0} y={0} textAnchor="middle" fontFamily="sans-serif" fontWeight={900} fontSize={250} fill="#FFF4DC">{n}</text>
          </g>
          <text x={540} y={880} textAnchor="middle" fontFamily="sans-serif" fontWeight={800} fontSize={64} fill="#FFF4DC" opacity={prog(t, tCi, tCi + 0.2)}>ciclistas</text>
          {t > tCr ? Array.from({length: 6}, (_, i) => <line key={i} x1={-100 + ((t * 2000 + i * 300) % 1400)} y1={1150 + i * 50} x2={-260 + ((t * 2000 + i * 300) % 1400)} y2={1150 + i * 50} stroke="#fff" strokeWidth={6} opacity={0.6} />) : null}
          <Fuente x={540} y={1060} texto="Nieman 2012" k={prog(t, tCi, tCi + 0.3)} />
        </Cam>
      )}
      <Vin />
    </g>
  );
};

// e7 · «Plátano contra bebida deportiva: ¡rindieron parecido!»
const EscMeta: React.FC<E> = ({t, d, c}) => {
  const tPl = c('Plátano'), tCo = c('contra'), tBe = c('bebida'), tRi = c('rindieron'), tPa = c('parecido');
  const B = t >= tRi;
  const llega = ease(prog(t, tRi, tPa + 0.1));
  const rompe = easeOut(prog(t, tPa, tPa + 0.4));
  const conf = prog(t, d - 0.4, d);
  const h1 = lerp(0, 300, ease(prog(t, tRi + 0.05, tPa))), h2 = lerp(0, 300, ease(prog(t, tRi + 0.15, tPa)));
  return (
    <g>
      <LuzDefs /><PmDefs />
      {!B ? (
        <Cam z={lerp(1.1, 1.0, prog(t, 0, tRi))} fx={540} fy={1060}>
          <Velodromo t={t} cy={1760} rx={1700} ry={760} luz={1} />
          <ellipse cx={540} cy={1060} rx={200} ry={200} fill="url(#pmHalo)" opacity={back(prog(t, tCo, tCo + 0.25))} />
          <Sombra x={270} y={1545} rx={230} />
          <Sombra x={810} y={1545} rx={230} />
          <Ciclista t={t} x={270} y={1480} s={1.6} col="#F2B544" casco={TUR} vel={2} alza={back(prog(t, tPl, tPl + 0.25))} lleva="platano" boca="risa" />
          <g transform="translate(810 1480) scale(-1 1)"><Ciclista t={t} x={0} y={0} s={1.6} col="#2E7CE0" casco="#E2503E" vel={2} alza={back(prog(t, tBe, tBe + 0.25))} lleva="bidon" boca="feliz" /></g>
          {t > tCo ? <g transform={`translate(540 1120) scale(${back(prog(t, tCo, tCo + 0.22))}) rotate(-6)`}><text x={6} y={8} textAnchor="middle" fontFamily="sans-serif" fontWeight={900} fontSize={150} fill="#5A1A10">VS</text><text x={0} y={0} textAnchor="middle" fontFamily="sans-serif" fontWeight={900} fontSize={150} fill={AMA}>VS</text></g> : null}
          <Destello x={540} y={1030} k={prog(t, tCo, tCo + 0.4)} s={2} c={AMA} />
        </Cam>
      ) : (
        <Cam z={lerp(1.0, 1.05, prog(t, tRi, d))} fx={540} fy={1010}>
          <Velodromo t={t} cy={1760} rx={1700} ry={760} luz={1} />
          <g filter="url(#pmMet)"><rect x={190} y={520} width={700} height={430} rx={30} fill="#14202A" /></g>
          <rect x={300} y={900 - h1} width={150} height={h1} rx={14} fill={AMA} />
          <rect x={630} y={900 - h2} width={150} height={h2} rx={14} fill="#2E7CE0" />
          <g transform="translate(375 940) rotate(-70) scale(0.12)"><path d={BAN} fill={AMA} /></g>
          <rect x={690} y={918} width={30} height={46} rx={8} fill="#2E7CE0" stroke="#fff" strokeWidth={3} />
          {t > tPa ? <g transform={`translate(540 780) scale(${back(prog(t, tPa, tPa + 0.22))})`}><text x={0} y={50} textAnchor="middle" fontFamily="sans-serif" fontWeight={900} fontSize={170} fill="#FFF4DC">=</text></g> : null}
          <Platano t={t} x={110} y={1050} s={0.4} boca="risa" mx={0.8} mI={{x: -170, y: -170}} mD={{x: 120, y: -190}} />
          {[0, 1].map((i) => <g key={i} transform={`rotate(${(i ? 1 : -1) * rompe * 70} 840 ${i ? 1580 : 1100})`}><line x1={840} y1={i ? 1340 : 1100} x2={840} y2={i ? 1580 : 1330} stroke="#E2503E" strokeWidth={16} strokeLinecap="round" /></g>)}
          {Array.from({length: 10}, (_, i) => <rect key={i} x={870} y={1080 + i * 50} width={28} height={28} fill={i % 2 ? '#1E1E24' : '#fff'} />)}
          <Ciclista t={t} x={lerp(80, 720, llega)} y={1370} s={1.3} col="#2E7CE0" casco="#E2503E" vel={12} lleva="bidon" alza={rompe} boca="risa" />
          <Ciclista t={t} x={lerp(80, 720, llega)} y={1520} s={1.45} col="#F2B544" casco={TUR} vel={12} lleva="platano" alza={rompe} boca="risa" />
          <Fuente x={540} y={1000} texto="Nieman 2012" k={1} />
        </Cam>
      )}
      {conf > 0 ? <g>{Array.from({length: 60}, (_, i) => <rect key={i} x={rnd(i, 2) * 1080} y={lerp(-100 - rnd(i, 3) * 600, 2100, conf * (0.8 + rnd(i, 4) * 0.5))} width={24} height={14} fill={[AMA, '#FFF4DC', MIE, TUR][i % 4]} transform={`rotate(${i * 37 + conf * 400} ${rnd(i, 2) * 1080} ${lerp(-100 - rnd(i, 3) * 600, 2100, conf)})`} />)}</g> : null}
      <Vin />
    </g>
  );
};

// e8 · «Prueba: plátano maduro, miel y pizca de sal, media hora antes.»
const Zapas: React.FC<{x: number; y: number; s?: number; salto?: number}> = ({x, y, s = 1, salto = 0}) => (
  <g transform={`translate(${x} ${y - salto * 60}) scale(${s})`}>
    {[-1, 1].map((l) => (
      <g key={l} transform={`translate(${l * 80} ${l * 10})`} filter="url(#pmPers)">
        <path d="M-90 20 C-90 -30 -60 -60 -20 -60 L20 -60 C30 -20 70 -10 100 0 C120 6 120 30 110 40 L-90 40 Z" fill="#E2503E" />
        <rect x={-94} y={30} width={210} height={22} rx={10} fill="#FFFDF4" />
        <path d="M-10 -40 L30 -20 M-20 -26 L24 -6" stroke="#fff" strokeWidth={6} strokeLinecap="round" />
      </g>
    ))}
  </g>
);
const EscReceta: React.FC<E> = ({t, d, c}) => {
  const tPl = c('plátano'), tMa = c('maduro'), tMi = c('miel'), tPi = c('pizca'), tSa = c('sal'), tMe = c('media'), tHo = c('hora');
  const P1 = t < tMi, P3 = t >= tMe;
  const flex = back(prog(t, tMa, tMa + 0.25));
  const hiloK = prog(t, tMi, tMi + 0.3);
  const saleroK = back(prog(t, tPi - 0.15, tPi + 0.1));
  const min = lerp(0, 30, ease(prog(t, tMe, tHo + 0.25)));
  return (
    <g>
      <LuzDefs /><PmDefs />
      {P1 ? (
        <Cam z={lerp(1.12, 1.18, prog(t, 0, tMi))} fx={540} fy={1110}>
          <CocinaAlba t={t + 3} sol={1} />
          <Reloj x={190} y={800} s={0.8} min={t * 10} />
          <ellipse cx={540} cy={1000} rx={360} ry={400} fill="url(#pmHalo)" opacity={0.5 + flex * 0.3} />
          <g filter="url(#pmPiel)"><rect x={250} y={1250} width={580} height={70} rx={30} fill="#C88A50" /><circle cx={860} cy={1285} r={30} fill="#C88A50" /></g>
          <Sombra x={540} y={1262} rx={160} />
          <Platano t={t} x={540} y={960} s={0.92} boca={t > tMa ? 'risa' : 'feliz'} mx={0} my={0.3} mI={flex > 0 ? {x: -210, y: -140} : {x: -190, y: 120}} mD={flex > 0 ? {x: 160, y: -150} : {x: 130, y: 110}} sq={golpe(t, tPl, 0.3) + golpe(t, tMa, 0.3)} />
          {MANCH.slice(0, 5).map(([a, b], i) => <Destello key={i} x={540 + a * 0.92} y={960 + b * 0.92} k={prog(t, tMa + i * 0.04, tMa + 0.35 + i * 0.04)} s={0.45} c={AMA} />)}
          <Sombra x={200} y={1270} rx={110} />
          <Tarro t={t} x={200} y={1170} s={0.72} mx={0.7} boca="feliz" />
          <path d="M240 1080 L300 920" stroke="#C8D0D8" strokeWidth={14} strokeLinecap="round" />
          <Sombra x={880} y={1270} rx={80} />
          <Salero t={t} x={880} y={1180} s={0.68} mx={-0.7} />
        </Cam>
      ) : !P3 ? (
        <Cam z={lerp(1.42, 1.5, prog(t, tMi, tMe))} fx={540} fy={980}>
          <CocinaAlba t={t + 3} sol={1} />
          <Platano t={t} x={540} y={1060} s={0.92} boca="risa" mx={-0.3} my={-0.8} mI={{x: -200, y: -60}} mD={{x: 150, y: -60}} />
          <path d={`M410 700 C${430 + Math.sin(t * 8) * 6} 760 ${500 + Math.sin(t * 7) * 6} 800 ${lerp(430, 510, hiloK)} ${lerp(720, 830, hiloK)}`} stroke={MIE} strokeWidth={16} fill="none" strokeLinecap="round" />
          <ellipse cx={510} cy={830} rx={70 * hiloK} ry={22 * hiloK} fill={MIE} opacity={0.9} />
          <g transform="translate(380 680) rotate(-30)" filter="url(#pmMet)"><ellipse rx={56} ry={30} fill="#C8D0D8" /><rect x={-200} y={-8} width={150} height={16} rx={8} fill="#B8C0C8" /></g>
          <ellipse cx={380} cy={684} rx={40} ry={16} fill={MIE} transform="rotate(-30 380 684)" />
          {saleroK > 0 ? <Salero t={t} x={lerp(1100, 730, clamp(saleroK, 0, 1.1))} y={760} s={0.6} r={-140} mx={-0.5} my={0.8} boca="risa" /> : null}
          {[0, 1, 2].map((i) => { const k = prog(t, tSa + i * 0.06, tSa + 0.3 + i * 0.06); return k > 0 ? <rect key={i} x={680 - i * 30} y={lerp(830, 880, k)} width={20} height={20} rx={4} fill="#fff" stroke="#9AB0C0" strokeWidth={3} opacity={1 - prog(t, tMe - 0.1, tMe)} /> : null; })}
          <Tarro t={t} x={230} y={1240} s={0.62} mx={0.8} my={-0.6} boca="o" />
        </Cam>
      ) : (
        <Cam z={lerp(1.0, 1.06, prog(t, tMe, d))} fx={540} fy={1000}>
          <CocinaAlba t={t + 3} sol={1} />
          <ellipse cx={540} cy={860} rx={320} ry={320} fill="url(#pmHalo)" opacity={0.7} />
          <Reloj x={540} y={860} s={2.0} min={min} marca={min / 60} />
          <text x={540} y={1215} textAnchor="middle" fontFamily="sans-serif" fontWeight={900} fontSize={96} fill="#FFF4DC" opacity={prog(t, tHo, tHo + 0.15)}>30 min</text>
          <Platano t={t} x={200} y={1290} s={0.68} boca="risa" mx={0.7} my={-0.6} mD={{x: 150, y: -170}} />
          <ellipse cx={180} cy={1130} rx={46} ry={16} fill={MIE} />
          <Tarro t={t} x={890} y={1180} s={0.55} boca="risa" mx={-0.7} my={-0.5} />
          <Zapas x={720} y={1490} s={0.9} salto={Math.abs(Math.sin(prog(t, tHo, d) * Math.PI * 2))} />
        </Cam>
      )}
      <Vin />
    </g>
  );
};

// e9 · «Mándaselo a quien entrena sin fuerzas.»
const Bateria: React.FC<{x: number; y: number; nivel: number; rojo: boolean}> = ({x, y, nivel, rojo}) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-80} y={-40} width={160} height={80} rx={14} fill="#1A1A24" stroke="#FFF4DC" strokeWidth={8} />
    <rect x={82} y={-16} width={14} height={32} rx={4} fill="#FFF4DC" />
    <rect x={-70} y={-30} width={140 * nivel} height={60} rx={8} fill={rojo ? '#FF4A3A' : '#5AE07A'} />
  </g>
);
const EscEnvia: React.FC<E> = ({t, d, c}) => {
  const tMa = c('Mándaselo'), tEn = c('entrena'), tSi = c('sin'), tFu = c('fuerzas');
  const llega = easeOut(prog(t, 0, 0.4));
  const mx = lerp(-200, 340, llega);
  const vuela = ease(prog(t, tMa + 0.05, tEn + 0.1));
  const de: P = {x: mx + 0.62 * 190, y: 1035}, a: P = {x: 800, y: 1290};
  const bub: P = {x: lerp(de.x, a.x, vuela), y: lerp(de.y, a.y, vuela) - Math.sin(vuela * Math.PI) * 260};
  const llena = ease(prog(t, tFu + 0.2, tFu + 0.5));
  const rojo = llena < 0.5;
  const parpa = t > tSi && t < tFu + 0.2 ? (Math.floor(t * 10) % 2 === 0) : true;
  const anima = llena > 0.4;
  return (
    <g>
      <LuzDefs /><PmDefs />
      <Cam z={lerp(1.36, 1.5, ease(prog(t, 0, d)))} fx={lerp(610, 640, prog(t, tSi, d))} fy={1140}>
        <Gimnasio t={t} />
        <path d="M260 1330 L1060 1330 L1120 1440 L200 1440 Z" fill="#2E7CE0" />
        <path d="M260 1330 L1060 1330" stroke="#7AB8FF" strokeWidth={6} />
        <Persona t={t} x={660} y={1380} s={0.78} r={anima ? 0 : 7} boca={anima ? 'feliz' : 'triste'} cansada={anima ? 0 : 1} mx={vuela > 0.9 ? 0.7 : -0.6} my={vuela > 0.9 ? 0.6 : 0.4} mI={{x: -210, y: anima ? -120 : 20}} mD={{x: 180, y: -80}} camisa="#6A5ACD" />
        <g transform="translate(800 1312) rotate(8)"><rect x={-28} y={-46} width={56} height={92} rx={10} fill="#1A1A24" /><rect x={-22} y={-38} width={44} height={74} rx={6} fill={vuela >= 1 ? '#9FFFD0' : '#3A4A5A'} opacity={vuela >= 1 ? 0.6 + 0.4 * golpe(t, tEn + 0.1, 0.4) : 1} /></g>
        {[[-60, 0, 60], [10, -30, 70], [80, 0, 60]].map(([xx, yy, r], i) => <circle key={i} cx={540 + xx} cy={880 + yy} r={r} fill="#6A7280" opacity={(1 - llena) * 0.9} />)}
        {parpa ? <Bateria x={680} y={955} nivel={lerp(0.12, 0.55, llena)} rojo={rojo} /> : <Bateria x={680} y={955} nivel={0} rojo />}
        <Destello x={680} y={955} k={prog(t, tFu + 0.35, tFu + 0.7)} s={1.5} c="#5AE07A" />
        <g filter="url(#pmMet)"><rect x={180} y={1380} width={160} height={22} rx={8} fill="#5A5A64" /><circle cx={190} cy={1391} r={34} fill="#2A2A30" /><circle cx={330} cy={1391} r={34} fill="#2A2A30" /></g>
        <rect x={920} y={1240} width={50} height={120} rx={16} fill="#7AD0FF" opacity={0.8} />
        {[-60, 70].map((wx) => <g key={wx} transform={`translate(${mx + wx} 1240)`}><circle r={52} fill="none" stroke="#1E1E24" strokeWidth={10} /><g transform={`rotate(${t * 600})`}>{[0, 60, 120].map((g) => <line key={g} x1={-46} x2={46} y1={0} y2={0} transform={`rotate(${g})`} stroke="#9AA4AE" strokeWidth={4} />)}</g></g>)}
        <path d={`M${mx - 60} 1240 L${mx} 1180 L${mx + 70} 1240 M${mx} 1180 L${mx + 50} 1150`} stroke={TUR} strokeWidth={10} fill="none" strokeLinecap="round" />
        <Platano t={t} x={mx} y={1060} s={0.6} boca="risa" mx={0.8} piernas={false} mD={{x: 190, y: -40}} mI={{x: -120, y: 200}} r={(1 - llega) * -10} />
        {vuela > 0 && vuela < 1 ? (
          <g transform={`translate(${bub.x} ${bub.y}) scale(${0.8 + Math.sin(vuela * Math.PI) * 0.4})`}>
            <rect x={-70} y={-46} width={140} height={92} rx={30} fill="#FFFDF4" stroke={L} strokeWidth={6} />
            <path d="M-30 -20 L36 0 L-30 20 L-18 0 Z" fill={TUR} />
          </g>
        ) : null}
      </Cam>
      <Vin />
    </g>
  );
};

// La encimera por delante de la persona (para que quede detrás)
const Frente: React.FC<{mesa: number; dia: number}> = ({mesa, dia}) => (
  <g>
    <rect x={-500} y={mesa} width={2080} height={1200} fill="url(#pmMadera)" />
    <rect x={-500} y={mesa} width={2080} height={1200} fill="#fff" filter="url(#madera)" opacity={0.45} />
    <rect x={-500} y={mesa} width={2080} height={1200} fill="#1A1030" opacity={(1 - dia) * 0.45} />
    <rect x={-500} y={mesa - 4} width={2080} height={12} fill="#FFE9C4" opacity={0.5} />
  </g>
);

// e10 · «Compras plátanos el domingo y el jueves están negros.»
const EscProblema: React.FC<E> = ({t, d, c}) => {
  const tPl = c('plátanos'), tDo = c('domingo'), tJu = c('jueves'), tNe = c('negros');
  const B = t >= tJu;
  const negro = ease(prog(t, tJu, tJu + 0.35));
  const cae = easeIn(prog(t, tNe + 0.05, tNe + 0.32));
  const tapa = easeOut(prog(t, d - 0.18, d));
  return (
    <g>
      <LuzDefs /><PmDefs />
      {!B ? (
        <Cam z={lerp(1.28, 1.34, prog(t, 0, tJu))} fx={560} fy={1150}>
          <CocinaCasa t={t} dia={0} />
          <Calendario x={800} y={1010} dia="DOM" marca="ok" flip={1 - back(prog(t, tDo, tDo + 0.2))} />
          <Persona t={t} x={380} y={1370} s={0.95} boca="feliz" mx={0.8} my={0.2} mI={{x: -170, y: -10}} mD={{x: 190, y: -20}} camisa="#E2703A" />
          <Frente mesa={1330} dia={0} />
          <Sombra x={720} y={1340} rx={170} />
          {t > tPl - 0.1 ? <g transform={`translate(0 ${(1 - back(prog(t, tPl - 0.1, tPl + 0.15))) * -500})`}><Racimo x={600} y={1270} s={0.78} r={-80} /></g> : null}
          <Destello x={760} y={1250} k={prog(t, tDo, tDo + 0.4)} s={1.2} c={AMA} />
        </Cam>
      ) : (
        <Cam z={lerp(1.36, 1.42, prog(t, tJu, d))} fx={580} fy={1190}>
          <CocinaCasa t={t} dia={0} />
          <Calendario x={830} y={1020} dia="JUE" marca="mal" flip={1 - back(prog(t, tJu, tJu + 0.2))} />
          <Persona t={t} x={400} y={1370} s={0.95} boca="triste" cansada={1} mx={0.8} my={0.5} mI={{x: -50, y: -405}} mD={{x: 305, y: -230}} camisa="#E2703A" />
          <Frente mesa={1330} dia={0} />
          <Racimo x={690} y={1150 + cae * 380} s={0.7} r={cae * 30} negro={negro} manchas={0.6} />
          <Cubo x={720} y={1520} s={0.72} tapa={tapa} lleno={cae > 0.9} />
          {[0, 1, 2].map((i) => <Mosca key={i} t={t + i} x={690 + Math.cos(t * 6 + i * 2.1) * 120} y={1240 + Math.sin(t * 7 + i * 2.1) * 70 + cae * 200} s={0.8} />)}
          <Vaho t={t} x={420} y={1000} w={40} n={3} alto={160} o={0.4 * prog(t, tNe, tNe + 0.2)} />
        </Cam>
      )}
      <Vin />
    </g>
  );
};

// e11 · «Con Caluru la lista del súper sale hecha y compras lo justo.»
const LISTA = [{nombre: 'Plátanos'}, {nombre: 'Miel'}, {nombre: 'Sal'}, {nombre: 'Avena'}, {nombre: 'Yogur natural'}];
const EscCaluru: React.FC<E> = ({t, d, c}) => {
  const tCa = c('Caluru'), tLi = c('lista'), tHe = c('hecha'), tJu = c('justo');
  const B = t >= tHe;
  const fila = back(prog(t, tJu - 0.1, tJu + 0.2));
  return (
    <g>
      <LuzDefs /><PmDefs />
      {!B ? (
        <Cam z={lerp(1.22, 1.28, prog(t, 0, tHe))} fx={560} fy={1120}>
          <CocinaCasa t={t} dia={1} />
          <ellipse cx={720} cy={1060} rx={380} ry={460} fill="url(#pmHalo)" opacity={0.6 + golpe(t, tCa, 0.5) * 0.4} />
          <Persona t={t} x={290} y={1390} s={0.9} boca="feliz" mx={0.9} my={0.2} mI={{x: -190, y: -60}} mD={{x: 278, y: -133}} camisa="#E2703A" />
          <Frente mesa={1340} dia={1} />
          <Movil id="pmA" x={735} y={1065} s={0.56} brillo={golpe(t, tCa, 0.5)} latido={golpe(t, tCa, 0.4)}>
            <PantallaLista t={t} items={LISTA} tItems={-3} tMarca={tLi} paso={0.17} />
          </Movil>
          <Platano t={t} x={190} y={1262} s={0.27} boca="risa" mx={1} my={-0.5} />
          <Platano t={t} x={410} y={1272} s={0.25} boca="feliz" mx={1} my={-0.6} manchas={0.4} />
        </Cam>
      ) : (
        <Cam z={lerp(1.3, 1.36, prog(t, tHe, d))} fx={560} fy={1220}>
          <CocinaCasa t={t} dia={1} />
          <Persona t={t} x={310} y={1390} s={0.9} boca={t > tJu ? 'risa' : 'feliz'} mx={0.8} my={0.4} mI={{x: -40, y: -90}} mD={{x: 50, y: -100}} camisa="#E2703A" />
          <Frente mesa={1340} dia={1} />
          <Movil id="pmB" x={800} y={1060} s={0.34} r={6}>
            <PantallaLista t={t} items={LISTA} tItems={-3} tMarca={tLi} paso={0.17} />
          </Movil>
          <Sombra x={600} y={1345} rx={240} />
          {[0, 1, 2, 3, 4].map((i) => {
            const x0 = 470 + rnd(i, 5) * 260, y0 = 1170 + rnd(i, 6) * 50, x1 = 455 + i * 72, y1 = 1205;
            return <Platano key={i} t={t + i * 0.3} x={lerp(x0, x1, fila)} y={lerp(y0, y1, fila) - Math.sin(clamp(fila) * Math.PI) * 60} s={0.3} r={lerp(rnd(i, 7) * 40 - 20, 0, clamp(fila))} boca="risa" mx={-0.4} manchas={i % 2 ? 0.2 : 0.8} piernas={false} />;
          })}
          <g filter="url(#pmPiel)"><path d="M420 1270 L780 1270 L750 1360 L450 1360 Z" fill="#C8904A" /></g>
          {[0, 1, 2].map((i) => <line key={i} x1={430 + i * 6} y1={1290 + i * 24} x2={770 - i * 6} y2={1290 + i * 24} stroke="#8A5A2A" strokeWidth={5} />)}
          <Cubo x={820} y={1490} s={0.5} tapa={1} />
          <Destello x={820} y={1390} k={prog(t, tJu, tJu + 0.4)} s={0.9} />
          <Vaho t={t} x={370} y={1080} w={30} n={3} alto={120} o={0.5 * prog(t, tJu, tJu + 0.2)} />
        </Cam>
      )}
      <Vin />
    </g>
  );
};

// e12 · «Si tienes iPhone, comenta APP y te envío Caluru.»
const EscCTA: React.FC<E> = ({t, d, c}) => {
  const tIp = c('iPhone'), tCo = c('comenta'), tEv = c('envío'), tCa = c('Caluru');
  const vuelve = ease(prog(t, d - 0.5, d));
  const z = lerp(lerp(1.0, 1.07, ease(prog(t, 0, d - 0.5))), 1.0, vuelve);
  const victoria = prog(t, tCa + 0.3, tCa + 0.5);
  return (
    <g>
      <LuzDefs /><PmDefs />
      <Cam z={z} fx={540} fy={1000}>
        <FondoCTA t={t} />
        <ellipse cx={540} cy={1180} rx={420} ry={500} fill="url(#pmHalo)" opacity={0.5 + golpe(t, tCa, 0.6) * 0.5} />
        <Movil id="pmC" x={540} y={1190} s={0.58} entra={lerp(0.82, 1, back(prog(t, tIp - 0.25, tIp + 0.1)))} latido={golpe(t, tCa, 0.4)}>
          <PantallaLista t={t} items={LISTA} tItems={-3} tMarca={-3} />
        </Movil>
        <Platano t={t} x={150} y={1200} s={0.68} boca="risa" mx={0.8} my={-0.4} mI={victoria > 0 ? {x: -200, y: -260} : {x: -190, y: 120}} mD={victoria > 0 ? {x: 150, y: -270} : {x: 160, y: -170 + Math.sin(t * 12) * 30}} />
        <Tarro t={t} x={920} y={1000} s={0.66} boca="risa" mx={-0.8} my={-0.3} sq={golpe(t, tEv, 0.3)} />
        <Salero t={t} x={860} y={1390} s={0.6} mx={-0.8} my={-0.6} boca="risa" r={Math.sin(t * 4) * 5} />
        <Gota t={t} x={150} y={1500} s={0.9} boca="risa" mx={0.8} my={-0.6} />
        <Gota t={t} x={270} y={1520} s={0.8} tipo="fru" boca="risa" mx={0.8} my={-0.6} />
        <ComentarioAPP t={t} tCom={tCo} tApp={-1} tEnv={tEv} y={660} s={0.95} avatar={<Platano t={t} x={0} y={0} s={0.2} boca="risa" piernas={false} />} tarjetaPos={{x: 560, y: 1200}} tarjetaDesde="abajo" />
      </Cam>
      <Vin />
    </g>
  );
};

export const tramos: Tramo[] = [
  {de: 0, a: 0, C: EscGancho},
  {de: 1, a: 1, C: EscTrio},
  {de: 2, a: 2, C: EscAlmidon},
  {de: 3, a: 3, C: EscCarril},
  {de: 4, a: 4, C: EscPuertas},
  {de: 5, a: 5, C: EscSodio},
  {de: 6, a: 6, C: EscCatorce},
  {de: 7, a: 7, C: EscMeta},
  {de: 8, a: 8, C: EscReceta},
  {de: 9, a: 9, C: EscEnvia},
  {de: 10, a: 10, C: EscProblema},
  {de: 11, a: 11, C: EscCaluru},
  {de: 12, a: 12, C: EscCTA},
];
