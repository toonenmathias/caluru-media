// «Veinte personas vivieron un mes en un laboratorio…» — el experimento de las dos bandejas (Hall et al., 2019).
// Cada frase tiene su plano. Todo se dibuja aquí; del kit solo salen la cámara, el estudio, Calu y piezas pequeñas.
import React from 'react';
import {Burbujas, Cam, Chip, Estudio, Fuente, Globulo, Interior, K, Lata, Llave, Terron, Txt, Vineta, back, clamp, ease, easeIn, easeOut, golpe, lerp, lerpP, prog, rnd} from '../base';
import type {E, P, Tramo} from '../base';
import {BOCA, CaluCuerpo, HOMBRO_D, HOMBRO_I, REPOSO_D, REPOSO_I, Tubo, brazo} from '../CaluCuerpo';

const LabDefs: React.FC = () => (
  <defs>
    <linearGradient id="lbFondo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#164845" /><stop offset="0.6" stopColor="#0B2826" /><stop offset="1" stopColor="#04100E" /></linearGradient>
    <linearGradient id="lbCuarto" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#EEF8F2" /><stop offset="1" stopColor="#A6D4C0" /></linearGradient>
    <linearGradient id="lbMetal" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#6F7F86" /><stop offset="0.32" stopColor="#F4F8F9" /><stop offset="0.6" stopColor="#C3CED3" /><stop offset="1" stopColor="#56666D" /></linearGradient>
    <linearGradient id="lbMesa" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#BFCDD1" /><stop offset="1" stopColor="#4B5B61" /></linearGradient>
    <linearGradient id="lbBandeja" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#E2ECEE" /><stop offset="1" stopColor="#A2B5BB" /></linearGradient>
    <linearGradient id="lbBolsa" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#DD8A16" /><stop offset="0.45" stopColor="#FFD45E" /><stop offset="1" stopColor="#D57A12" /></linearGradient>
    <linearGradient id="lbMadera" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#D9A066" /><stop offset="1" stopColor="#8E5A2B" /></linearGradient>
    <linearGradient id="lbCocina" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#F6ECD6" /><stop offset="1" stopColor="#D8BF94" /></linearGradient>
    <linearGradient id="lbSalon" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3E2860" /><stop offset="1" stopColor="#120A20" /></linearGradient>
    <linearGradient id="lbFoco" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFF3C8" stopOpacity="0.05" /><stop offset="1" stopColor="#FFF3C8" stopOpacity="0.5" /></linearGradient>
    <linearGradient id="lbVaso" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#FF7FA0" /><stop offset="0.4" stopColor="#FFB7CB" /><stop offset="1" stopColor="#E65C84" /></linearGradient>
    <linearGradient id="lbEstante" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#F3EFE3" /><stop offset="1" stopColor="#CFC6AE" /></linearGradient>
  </defs>
);

// Fondo de laboratorio de noche: rejilla de azulejos y luces que flotan
const FondoLab: React.FC<{t: number; tinte?: string; o?: number}> = ({t, tinte, o = 0}) => (
  <g>
    <rect x={-900} y={-900} width={2880} height={3720} fill="url(#lbFondo)" />
    {Array.from({length: 13}, (_, i) => <line key={'v' + i} x1={-180 + i * 120} y1={-900} x2={-180 + i * 120} y2={2820} stroke={K.menta} strokeOpacity={0.05} strokeWidth={3} />)}
    {Array.from({length: 26}, (_, i) => <line key={'h' + i} x1={-900} x2={1980} y1={-300 + i * 120} y2={-300 + i * 120} stroke={K.menta} strokeOpacity={0.05} strokeWidth={3} />)}
    {Array.from({length: 5}, (_, i) => (
      <circle key={i} cx={140 + i * 200 + Math.sin(t * 0.6 + i) * 50} cy={500 + rnd(i, 4) * 900 + Math.cos(t * 0.5 + i) * 40} r={120 + rnd(i) * 80} fill={i % 2 ? K.menta : K.ambar} opacity={0.07} filter="url(#suave)" />
    ))}
    {tinte ? <rect x={-900} y={-900} width={2880} height={3720} fill={tinte} opacity={o} /> : null}
  </g>
);

// ---------- Bandejas (origen en el centro; ~410 de ancho) ----------
const BaseBandeja: React.FC = () => (
  <g>
    <path d="M-205 70 L205 70 L188 108 L-188 108 Z" fill="#7F959C" stroke={K.linea} strokeWidth={7} strokeLinejoin="round" />
    <path d="M-170 -10 L170 -10 L205 70 L-205 70 Z" fill="url(#lbBandeja)" stroke={K.linea} strokeWidth={7} strokeLinejoin="round" />
    <path d="M-150 2 L150 2 L176 58 L-176 58 Z" fill="#fff" opacity={0.28} />
  </g>
);
const BOLSA = 'M-58 -150 L-48 -166 L-38 -150 L-28 -166 L-18 -150 L-8 -166 L2 -150 L12 -166 L22 -150 L32 -166 L42 -150 L52 -166 L58 -150 C68 -100 68 -40 58 0 L-58 0 C-68 -40 -68 -100 -58 -150 Z';
const BandejaPaquete: React.FC = () => (
  <g>
    <BaseBandeja />
    <Lata x={-18} y={-44} s={0.72} />
    <g transform="translate(-122 32)">
      <path d={BOLSA} fill="url(#lbBolsa)" stroke={K.linea} strokeWidth={7} strokeLinejoin="round" />
      <path d="M-63 -122 L63 -122 L65 -96 L-65 -96 Z" fill={K.coral} />
      <ellipse cx={0} cy={-52} rx={34} ry={23} fill="#FFE9A6" stroke={K.linea} strokeWidth={5} />
      <path d="M-22 -58 Q0 -70 22 -58 M-18 -45 Q0 -55 18 -45" stroke="#D9962A" strokeWidth={4} fill="none" strokeLinecap="round" />
      <path d="M-44 -138 C-52 -100 -52 -50 -44 -14" stroke="#fff" strokeWidth={9} fill="none" strokeLinecap="round" opacity={0.5} />
    </g>
    <g transform="translate(96 40)">
      <path d="M-55 -140 L-40 -156 L70 -156 L55 -140 Z" fill="#6E95E6" stroke={K.linea} strokeWidth={6} strokeLinejoin="round" />
      <path d="M55 -140 L70 -156 L70 -16 L55 0 Z" fill="#2B4E9A" stroke={K.linea} strokeWidth={6} strokeLinejoin="round" />
      <rect x={-55} y={-140} width={110} height={140} fill="#3F6FD1" stroke={K.linea} strokeWidth={7} strokeLinejoin="round" />
      <rect x={-40} y={-128} width={80} height={14} rx={7} fill={K.ambar} />
      <rect x={-40} y={-104} width={80} height={58} rx={10} fill="#FFF1D6" stroke={K.linea} strokeWidth={5} />
      {[-18, 4, 24].map((cx, i) => (
        <g key={i}>
          <circle cx={cx} cy={-76 + (i % 2) * 6} r={15} fill="#C07A35" stroke={K.linea} strokeWidth={3.5} />
          <circle cx={cx - 4} cy={-79 + (i % 2) * 6} r={3} fill="#5A2E10" /><circle cx={cx + 5} cy={-71 + (i % 2) * 6} r={3} fill="#5A2E10" />
        </g>
      ))}
      <rect x={-40} y={-34} width={56} height={12} rx={6} fill="#fff" opacity={0.7} />
    </g>
    <g transform="translate(20 62) rotate(-7)">
      <path d="M-74 -20 L74 -20 L82 -12 L74 -4 L82 4 L74 12 L74 20 L-74 20 L-82 12 L-74 4 L-82 -4 L-74 -12 Z" fill={K.rosa} stroke={K.linea} strokeWidth={6} strokeLinejoin="round" />
      <rect x={-40} y={-10} width={80} height={20} rx={10} fill="#fff" opacity={0.8} />
      <rect x={-30} y={-5} width={40} height={10} rx={5} fill={K.rosaOsc} />
    </g>
  </g>
);
const BandejaReal: React.FC = () => (
  <g>
    <BaseBandeja />
    <g transform="translate(-162 24)">
      <path d="M-34 -122 L34 -122 L26 10 L-26 10 Z" fill="#D4F1FB" opacity={0.9} stroke={K.linea} strokeWidth={6} strokeLinejoin="round" />
      <path d="M-31 -88 L31 -88 L26 6 L-26 6 Z" fill="#7FD3F0" opacity={0.75} />
      <path d="M-18 -108 L-14 -6" stroke="#fff" strokeWidth={7} strokeLinecap="round" opacity={0.85} />
    </g>
    <g transform="translate(-6 36)">
      <ellipse rx={128} ry={44} fill="#FDFBF5" stroke={K.linea} strokeWidth={7} />
      <ellipse rx={98} ry={31} fill="#EEE7D6" />
      <path d="M-102 8 C-106 -42 -38 -54 -22 8 Z" fill="#fff" stroke={K.linea} strokeWidth={5} strokeLinejoin="round" />
      {[[-80, -6], [-64, -18], [-50, -4], [-70, 2], [-40, -12]].map((p, i) => <ellipse key={i} cx={p[0]} cy={p[1]} rx={5} ry={3} fill="#E5DFCF" />)}
      <path d="M-28 12 C-38 -28 12 -46 50 -32 C82 -20 80 10 58 18 Z" fill="#C9803E" stroke={K.linea} strokeWidth={5} strokeLinejoin="round" />
      <path d="M-8 -18 L16 6 M12 -30 L40 -2 M36 -30 L58 -8" stroke="#8A4A1E" strokeWidth={5} strokeLinecap="round" />
      <g transform="translate(80 -4)">
        <path d="M-6 22 L-4 0 M6 22 L4 0" stroke="#7DBA55" strokeWidth={8} strokeLinecap="round" />
        <circle cx={-14} cy={-8} r={16} fill="#3E9A4E" stroke={K.linea} strokeWidth={4} />
        <circle cx={11} cy={-13} r={18} fill="#4FB05E" stroke={K.linea} strokeWidth={4} />
        <circle cx={0} cy={-27} r={14} fill="#5BC06A" stroke={K.linea} strokeWidth={4} />
      </g>
    </g>
    <g transform="translate(152 12)">
      <path d="M0 -40 C-26 -56 -54 -30 -48 0 C-42 26 -18 38 0 28 C18 38 42 26 48 0 C54 -30 26 -56 0 -40 Z" fill="#E8463A" stroke={K.linea} strokeWidth={6} strokeLinejoin="round" />
      <path d="M0 -40 Q2 -56 10 -64" stroke="#6B3A1A" strokeWidth={6} fill="none" strokeLinecap="round" />
      <path d="M8 -56 C24 -70 40 -62 42 -54 C28 -46 16 -48 8 -56 Z" fill="#5DBB63" stroke={K.linea} strokeWidth={4} />
      <path d="M-30 -20 Q-34 -4 -26 10" stroke="#fff" strokeWidth={7} fill="none" strokeLinecap="round" opacity={0.6} />
    </g>
  </g>
);

// Campana metálica que tapa la bandeja
const Campana: React.FC<{x: number; y: number; s?: number; alza?: number; bote?: number}> = ({x, y, s = 1, alza = 0, bote = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <g transform={`translate(${-alza * 160} ${-alza * 1100 - bote * 14}) rotate(${-alza * 38})`} opacity={1 - prog(alza, 0.7, 1)}>
      <path d="M-175 0 C-175 -130 -95 -200 0 -200 C95 -200 175 -130 175 0 Z" fill="url(#lbMetal)" stroke={K.linea} strokeWidth={9} strokeLinejoin="round" />
      <path d="M-122 -40 C-120 -110 -72 -160 -22 -170" stroke="#fff" strokeWidth={14} fill="none" strokeLinecap="round" opacity={0.65} />
      <rect x={-192} y={-12} width={384} height={24} rx={12} fill="#AEBBC0" stroke={K.linea} strokeWidth={7} />
      <ellipse cx={0} cy={-204} rx={34} ry={13} fill="#DDE5E8" stroke={K.linea} strokeWidth={6} />
      <circle cx={0} cy={-228} r={22} fill="#E9EEF0" stroke={K.linea} strokeWidth={7} />
      <Txt x={0} y={-62} s={110} c="#56666D">?</Txt>
    </g>
  </g>
);

// Persona estilizada (origen en la base del tronco)
const PIELES = ['#E8B48A', '#C68B63', '#8D5A3B', '#F1C9A5', '#A86F4C'];
const ROPAS = ['#4A7BD0', '#E86A92', '#F7B733', '#7C5CC4', '#3FB27F', '#FF6B4A'];
const PELOS = ['#33231A', '#141414', '#7A4A22', '#C9A15A', '#5A3A2A'];
const Persona: React.FC<{x: number; y: number; s?: number; i: number; come?: number; triste?: boolean; o?: number}> = ({x, y, s = 1, i, come = 0, triste = false, o = 1}) => {
  const piel = PIELES[i % 5], ropa = ROPAS[i % 6], pelo = PELOS[(i * 3) % 5];
  const mano = {x: lerp(34, 12, come), y: lerp(-14, -80, come)};
  const brazoD = `M28 -50 Q44 -30 ${mano.x} ${mano.y}`;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
      <path d="M-44 0 L-40 -44 Q-36 -62 -14 -64 L14 -64 Q36 -62 40 -44 L44 0 Z" fill={ropa} stroke={K.linea} strokeWidth={6} strokeLinejoin="round" />
      <circle cx={0} cy={-92} r={27} fill={piel} stroke={K.linea} strokeWidth={6} />
      <path d={i % 2 ? 'M-28 -96 C-30 -128 30 -130 28 -96 C18 -112 -14 -114 -28 -96 Z' : 'M-29 -92 C-34 -124 26 -132 30 -100 C34 -82 30 -72 26 -68 C28 -90 12 -104 -6 -106 C-18 -104 -26 -98 -29 -92 Z'} fill={pelo} stroke={K.linea} strokeWidth={5} strokeLinejoin="round" />
      <circle cx={-9} cy={-90} r={3.8} fill={K.linea} /><circle cx={9} cy={-90} r={3.8} fill={K.linea} />
      <path d={triste ? 'M-9 -74 Q0 -80 9 -74' : 'M-9 -79 Q0 -71 9 -79'} stroke={K.linea} strokeWidth={3.5} fill="none" strokeLinecap="round" />
      <path d={brazoD} stroke={K.linea} strokeWidth={15} fill="none" strokeLinecap="round" />
      <path d={brazoD} stroke={ropa} strokeWidth={8} fill="none" strokeLinecap="round" />
      <circle cx={mano.x} cy={mano.y} r={8} fill={piel} stroke={K.linea} strokeWidth={4} />
    </g>
  );
};

// ---------- El laboratorio: 20 habitaciones en corte (4 × 5) ----------
const SALAS = Array.from({length: 20}, (_, j) => ({col: j % 4, fila: Math.floor(j / 4)}));
const HEROE = 9;
const ORDEN = SALAS.map((s, j) => ({j, dd: j === HEROE ? -1 : Math.hypot(s.col - 1, (s.fila - 2) * 0.85) + rnd(j, 8) * 0.35})).sort((a, b) => a.dd - b.dd).map((o) => o.j);
const llegaSala = (j: number) => (j === HEROE ? 0.55 : 0.95 + (ORDEN.indexOf(j) - 1) * 0.062);
const SX = (j: number) => 90 + SALAS[j].col * 225;
const SY = (j: number) => 690 + SALAS[j].fila * 160;

const Sala: React.FC<{x: number; y: number; i: number; q: number; puerta: number; rueda: number; come: number; platos: number; real: boolean; luz: number}> = ({x, y, i, q, puerta, rueda, come, platos, real, luz}) => {
  const tx = lerp(214, 114, q);
  return (
    <g transform={`translate(${x} ${y})`}>
      <clipPath id={`lbSala${i}`}><rect x={4} y={4} width={217} height={152} /></clipPath>
      <g clipPath={`url(#lbSala${i})`}>
        <rect x={4} y={4} width={217} height={152} fill="url(#lbCuarto)" />
        <path d="M86 4 L56 84 L170 84 L140 4 Z" fill="#FFF6D0" opacity={0.4 * luz} />
        <rect x={88} y={4} width={50} height={8} rx={4} fill={luz > 0.5 ? K.ambar : '#5C6B66'} />
        <rect x={4} y={128} width={217} height={28} fill="#8DBBA8" />
        <rect x={170} y={62} width={51} height={64} fill="#1E3A35" stroke={K.linea} strokeWidth={3} />
        <Persona x={64} y={124} s={0.42} i={i} come={come} />
        {Array.from({length: platos}, (_, k) => <ellipse key={k} cx={30} cy={104 - k * 5} rx={16} ry={4.5} fill="#fff" stroke={K.linea} strokeWidth={2.5} />)}
        <rect x={14} y={108} width={160} height={8} rx={3} fill={K.crema} stroke={K.linea} strokeWidth={3} />
        <path d="M28 116 L28 130 M160 116 L160 130" stroke={K.linea} strokeWidth={4} />
        {q > 0 && q < 1 ? [0, 1, 2].map((k) => <line key={k} x1={tx + 46 + k * 6} x2={tx + 70 + k * 10} y1={70 + k * 14} y2={70 + k * 14} stroke="#fff" strokeWidth={3} strokeLinecap="round" opacity={0.85} />) : null}
        <g transform={`translate(${tx} 92) scale(0.19)`}>{real ? <BandejaReal /> : <BandejaPaquete />}</g>
        <rect x={170} y={62} width={51} height={64 * puerta} fill="#9FB0B5" stroke={K.linea} strokeWidth={3} />
        <g transform={`translate(195 ${62 + 32 * puerta}) rotate(${rueda})`} opacity={puerta}>
          <circle r={11} fill="#DDE5E8" stroke={K.linea} strokeWidth={3} />
          <path d="M-11 0 L11 0 M0 -11 L0 11" stroke={K.linea} strokeWidth={3} />
        </g>
        <rect x={4} y={4} width={217} height={152} fill="#04100E" opacity={0.62 * (1 - luz)} />
      </g>
      <rect x={4} y={4} width={217} height={152} fill="none" stroke={K.linea} strokeWidth={4} />
    </g>
  );
};

const MundoLab: React.FC<{t: number; cartel?: number}> = ({t, cartel = 0}) => (
  <g>
    <FondoLab t={t} />
    {Array.from({length: 40}, (_, i) => <circle key={i} cx={rnd(i, 3) * 1080} cy={80 + rnd(i, 5) * 480} r={2 + rnd(i, 7) * 3} fill="#fff" opacity={0.25 + 0.25 * Math.sin(t * 3 + i)} />)}
    <rect x={-900} y={1500} width={2880} height={1400} fill="#061512" />
    <rect x={70} y={670} width={940} height={840} rx={10} fill="#16302C" stroke={K.linea} strokeWidth={10} />
    <rect x={40} y={636} width={1000} height={48} rx={12} fill="#24504A" stroke={K.linea} strokeWidth={8} />
    {SALAS.map((s, j) => {
      const ta = llegaSala(j);
      const q = j === HEROE ? ease(prog(t, -0.45, 0.6)) : easeOut(prog(t, ta - 0.32, ta));
      const puerta = j === HEROE ? easeIn(prog(t, 0.5, 0.66)) : ease(prog(t, ta, ta + 0.16));
      const rueda = j === HEROE ? 300 * easeOut(prog(t, 0.66, 1.15)) : 200 * prog(t, ta + 0.1, ta + 0.5);
      const come = t > 2.35 ? 0.5 - 0.5 * Math.cos((t - 2.35) * (5 + rnd(j, 3) * 2) + rnd(j) * 6) : 0;
      const platos = t > 2.6 ? clamp(Math.floor((t - 2.6 - rnd(j, 5) * 0.35) * 2.8), 0, 4) : 0;
      const luz = j === HEROE ? 1 : prog(t, ta - 0.2, ta + 0.05);
      return <Sala key={j} x={SX(j)} y={SY(j)} i={j} q={q} puerta={puerta} rueda={rueda} come={come} platos={platos} real={(s.col + s.fila) % 2 === 0} luz={luz} />;
    })}
    {cartel > 0 ? (
      <g transform={`translate(540 600) scale(${back(cartel)})`}>
        <path d="M-120 36 L-120 60 M120 36 L120 60" stroke={K.linea} strokeWidth={8} />
        <rect x={-172} y={-36} width={344} height={72} rx={14} fill={K.crema} stroke={K.linea} strokeWidth={7} />
        <path d="M-150 -18 L-138 -18 L-138 -4 L-126 16 L-162 16 L-150 -4 Z" fill={K.menta} stroke={K.linea} strokeWidth={4} strokeLinejoin="round" />
        <Txt x={14} y={14} s={38} c={K.linea}>LABORATORIO</Txt>
      </g>
    ) : null}
  </g>
);

// 0 · Hook: la bandeja entra por la ventanilla, el cerrojo gira y la cámara se abre: 20 habitaciones, 20 personas, un mes
const EscLaboratorio: React.FC<E> = ({t, d, c}) => {
  const tMes = c('mes'), tLab = c('laboratorio'), tTodo = c('todo');
  const e = ease(prog(t, 0.8, 2.15));
  const sac = golpe(t, 0.66, 0.3);
  const entra = easeIn(prog(t, d - 0.5, d));
  const z = Math.exp(Math.log(5.6) * (1 - e)) * lerp(1, 1.04, prog(t, 2.15, d - 0.5)) * lerp(1, 2.6, entra);
  const fx = lerp(lerp(462, 540, e), SX(HEROE) + 114, entra), fy = lerp(lerp(1082, 945, e), SY(HEROE) + 80, entra);
  const n = SALAS.filter((_, j) => t >= llegaSala(j)).length;
  const bump = SALAS.map((_, j) => golpe(t, llegaSala(j), 0.15)).reduce((a, b) => Math.max(a, b), 0);
  const dia = 1 + Math.floor(27 * prog(t, tMes + 0.05, d - 0.45));
  const fr = (prog(t, tMes + 0.05, d - 0.45) * 27) % 1;
  const kCont = prog(t, 0.95, 1.2), kCal = prog(t, tMes - 0.05, tMes + 0.2);
  const ov = 1 - prog(t, d - 0.45, d - 0.2);
  return (
    <>
      <LabDefs />
      <Cam z={z} fx={fx + Math.sin(t * 90) * 3 * sac} fy={fy + Math.cos(t * 70) * 3 * sac}>
        <MundoLab t={t} cartel={prog(t, tLab - 0.1, tLab + 0.2)} />
      </Cam>
      {kCont > 0 ? (
        <g transform={`translate(235 505) scale(${back(kCont) * (1 + bump * 0.08)})`} opacity={ov}>
          <rect x={-135} y={-64} width={270} height={128} rx={34} fill="#06130E" opacity={0.88} stroke={K.menta} strokeWidth={5} />
          <Persona x={-82} y={40} s={0.62} i={2} />
          <Txt x={40} y={22} s={88} c={K.ambar}>{n}</Txt>
          <Txt x={40} y={54} s={26} c={K.crema}>PERSONAS</Txt>
        </g>
      ) : null}
      {kCal > 0 ? (
        <g transform={`translate(812 505) scale(${back(kCal)})`} opacity={ov}>
          <rect x={-95} y={-72} width={190} height={146} rx={18} fill={K.crema} stroke={K.linea} strokeWidth={7} />
          <path d="M-95 -50 Q-95 -72 -73 -72 L73 -72 Q95 -72 95 -50 L95 -30 L-95 -30 Z" fill={K.coral} stroke={K.linea} strokeWidth={7} strokeLinejoin="round" />
          <rect x={-58} y={-86} width={14} height={30} rx={7} fill="#8A9A96" stroke={K.linea} strokeWidth={4} /><rect x={44} y={-86} width={14} height={30} rx={7} fill="#8A9A96" stroke={K.linea} strokeWidth={4} />
          <Txt x={0} y={-40} s={26} c="#fff">DÍA</Txt>
          <Txt x={0} y={50} s={80} c={K.linea}>{dia}</Txt>
          {dia < 28 && t > tMes ? (
            <g transform={`translate(${-fr * 150} ${-fr * 120}) rotate(${-fr * 50})`} opacity={1 - fr}>
              <rect x={-90} y={-28} width={180} height={98} rx={10} fill={K.crema} stroke={K.linea} strokeWidth={5} />
            </g>
          ) : null}
        </g>
      ) : null}
      {t > tTodo - 0.1 ? (
        <g transform={`translate(540 1095) rotate(-8) scale(${back(prog(t, tTodo - 0.1, tTodo + 0.15)) * (1 + golpe(t, tTodo + 0.15, 0.25) * 0.1)})`} opacity={ov}>
          <rect x={-252} y={-66} width={504} height={132} rx={18} fill={K.coral} opacity={0.94} stroke={K.linea} strokeWidth={8} />
          <rect x={-234} y={-48} width={468} height={96} rx={10} fill="none" stroke="#fff" strokeWidth={5} strokeDasharray="14 10" />
          <Txt x={0} y={24} s={70} c="#fff">SIN LÍMITE</Txt>
        </g>
      ) : null}
      <Vineta />
    </>
  );
};

// Mesa de laboratorio con matraces al fondo
const Matraz: React.FC<{x: number; y: number; col: string; t: number; i: number}> = ({x, y, col, t, i}) => (
  <g transform={`translate(${x} ${y})`} opacity={0.75}>
    <path d="M-16 -96 L16 -96 L16 -52 L52 0 L-52 0 L-16 -52 Z" fill="#CFE9F2" opacity={0.35} stroke={K.linea} strokeWidth={6} strokeLinejoin="round" />
    <path d="M-30 -32 L30 -32 L48 -4 L-48 -4 Z" fill={col} opacity={0.85} />
    {[0, 1, 2].map((k) => { const q = (t * 0.8 + k / 3 + i * 0.2) % 1; return <circle key={k} cx={Math.sin(k * 2 + i) * 8} cy={-30 - q * 90} r={5 + k * 2} fill="none" stroke={col} strokeWidth={3} opacity={1 - q} />; })}
  </g>
);
const MesaLab: React.FC<{t: number}> = ({t}) => (
  <g>
    <FondoLab t={t} />
    <rect x={-300} y={878} width={1680} height={16} fill="#2D5A52" stroke={K.linea} strokeWidth={5} />
    <Matraz x={110} y={878} col={K.menta} t={t} i={0} /><Matraz x={460} y={878} col={K.ambar} t={t} i={1} />
    <Matraz x={620} y={878} col={K.rosa} t={t} i={2} /><Matraz x={980} y={878} col={K.menta} t={t} i={3} />
    <path d="M-300 1060 L1380 1060 L1640 2400 L-560 2400 Z" fill="url(#lbMesa)" stroke={K.linea} strokeWidth={8} />
    <path d="M-300 1062 L1380 1062" stroke="#fff" strokeWidth={6} opacity={0.5} />
    {[0, 1, 2].map((i) => <path key={i} d={`M${100 + i * 330} 1120 L${180 + i * 330} 1120 L${120 + i * 380} 1900 L${20 + i * 380} 1900 Z`} fill="#fff" opacity={0.06} />)}
  </g>
);

// 1 · Golpe: dos bandejas tapadas. Sobre una se apilan +100, +200… +500 kcal, cada día
const EscCampanas: React.FC<E> = ({t, d, c}) => {
  const tMenu = c('menú'), tQ = c('quinientas'), tMas = c('más'), tCada = c('cada');
  const sac = golpe(t, tMas, 0.45);
  const caida = (i: number) => tQ - 0.1 + i * 0.19;
  const nB = [0, 1, 2, 3, 4].filter((i) => t >= caida(i) + 0.16).length;
  const tiembla = [0, 1, 2, 3, 4].map((i) => golpe(t, caida(i) + 0.16, 0.2)).reduce((a, b) => Math.max(a, b), 0);
  const z = lerp(1.25, 1.0, easeOut(prog(t, 0, 0.45))) * lerp(1, 1.04, prog(t, 0.45, d)) + sac * 0.04;
  return (
    <>
      <LabDefs />
      <Cam z={z} fx={540 + Math.sin(t * 95) * 14 * sac} fy={1010 + Math.cos(t * 80) * 10 * sac}>
        <MesaLab t={t} />
        <g transform="translate(290 1180) scale(0.9)"><BaseBandeja /></g>
        <g transform="translate(760 1180) scale(0.9)"><BaseBandeja /></g>
        <Campana x={290} y={1240} s={1.05} bote={tiembla} />
        <Campana x={760} y={1240} s={1.05} bote={Math.sin(t * 3) * 0.2} />
        {[0, 1, 2, 3, 4].map((i) => {
          const q = prog(t, caida(i), caida(i) + 0.16);
          if (q <= 0) return null;
          const yF = 971 - 46 - i * 82, y = lerp(yF - 300, yF, easeIn(q));
          const sq = golpe(t, caida(i) + 0.16, 0.2);
          return (
            <g key={i} transform={`translate(${290 + Math.sin(i * 2.1) * 8} ${y}) scale(${1 + sq * 0.12} ${1 - sq * 0.1})`}>
              <rect x={-128} y={-38} width={256} height={76} rx={22} fill={K.coral} stroke={K.linea} strokeWidth={7} />
              <rect x={-110} y={-30} width={220} height={13} rx={6.5} fill="#fff" opacity={0.35} />
              <Txt x={0} y={15} s={38} c="#fff">+100 kcal</Txt>
            </g>
          );
        })}
        {nB > 0 ? (
          <g transform={`translate(660 700) scale(${1 + sac * 0.25 + golpe(t, caida(nB - 1) + 0.16, 0.18) * 0.1})`}>
            <Txt x={0} y={0} s={150} c={nB >= 5 ? K.coral : K.ambar}>{`+${nB * 100}`}</Txt>
            <Txt x={0} y={60} s={44} c={K.crema}>kcal al día</Txt>
          </g>
        ) : null}
        <Chip x={290} y={1362} texto="MENÚ A" k={prog(t, tMenu, tMenu + 0.25)} color={K.crema} />
        <Chip x={760} y={1362} texto="MENÚ B" k={prog(t, tMenu + 0.1, tMenu + 0.35)} color={K.crema} />
        {['L', 'M', 'X', 'J', 'V', 'S', 'D'].map((dd, i) => {
          const q = prog(t, tCada - 0.05 + i * 0.07, tCada + 0.12 + i * 0.07);
          return (
            <g key={i} transform={`translate(${170 + i * 118} 1470) scale(${0.7 + 0.3 * back(q)})`} opacity={0.35 + 0.65 * q}>
              <circle r={42} fill={q > 0.5 ? K.coral : '#24443E'} stroke={K.linea} strokeWidth={6} />
              <Txt x={0} y={14} s={38} c="#fff">{dd}</Txt>
            </g>
          );
        })}
      </Cam>
      <Vineta />
      {sac > 0 ? <rect width={1080} height={1920} fill={K.coral} opacity={sac * 0.28} /> : null}
    </>
  );
};

// Hoja de calendario de 14 días
const Hoja: React.FC<{x: number; y: number; k: number; color: string; tinta: string; llenos: number}> = ({x, y, k, color, tinta, llenos}) => {
  if (k <= 0) return null;
  return (
    <g transform={`translate(${x} ${y}) scale(${back(k)})`}>
      <rect x={-190} y={-115} width={380} height={230} rx={24} fill={K.crema} stroke={K.linea} strokeWidth={8} />
      <path d="M-190 -91 Q-190 -115 -166 -115 L166 -115 Q190 -115 190 -91 L190 -55 L-190 -55 Z" fill={color} stroke={K.linea} strokeWidth={8} strokeLinejoin="round" />
      {[-110, 110].map((rx) => <rect key={rx} x={rx - 8} y={-134} width={16} height={36} rx={8} fill="#8A9A96" stroke={K.linea} strokeWidth={5} />)}
      <Txt x={0} y={-72} s={34} c={tinta}>2 SEMANAS</Txt>
      {Array.from({length: 14}, (_, i) => {
        const cx = -156 + (i % 7) * 52, cy = -8 + Math.floor(i / 7) * 58, on = i < llenos;
        return (
          <g key={i}>
            <rect x={cx - 22} y={cy - 22} width={44} height={44} rx={10} fill={on ? color : '#E3DCC8'} stroke={K.linea} strokeWidth={4} />
            {on ? <path d={`M${cx - 10} ${cy} L${cx - 3} ${cy + 8} L${cx + 11} ${cy - 9}`} stroke={tinta} strokeWidth={5} fill="none" strokeLinecap="round" strokeLinejoin="round" /> : null}
          </g>
        );
      })}
    </g>
  );
};

const Destello: React.FC<{x: number; y: number; k: number; col?: string}> = ({x, y, k, col = '#fff'}) => (k <= 0 || k >= 1 ? null : (
  <g transform={`translate(${x} ${y})`} opacity={1 - k}>
    {Array.from({length: 10}, (_, i) => { const a = (i / 10) * Math.PI * 2; return <line key={i} x1={Math.cos(a) * (120 + k * 120)} y1={Math.sin(a) * (80 + k * 90)} x2={Math.cos(a) * (160 + k * 200)} y2={Math.sin(a) * (110 + k * 150)} stroke={col} strokeWidth={9} strokeLinecap="round" />; })}
  </g>
));

// 2 · Se levantan las campanas: dos semanas de comida de paquete y dos de comida real
const EscDestapa: React.FC<E> = ({t, d, c}) => {
  const tSem = c('semanas'), tPaq = c('paquete'), tSem2 = c('semanas', 1), tReal = c('real');
  const aI = easeIn(prog(t, tPaq - 0.2, tPaq + 0.3)), aD = easeIn(prog(t, tReal - 0.32, tReal + 0.12));
  const z = lerp(1.12, 1.0, ease(prog(t, 0, 0.6))) * lerp(1, 1.03, prog(t, 0.6, d));
  const fy = lerp(1120, 960, ease(prog(t, 0, 0.6)));
  return (
    <>
      <LabDefs />
      <Cam z={z} fx={540} fy={fy}>
        <MesaLab t={t} />
        <g transform="translate(290 1180) scale(0.9)"><BandejaPaquete /></g>
        <g transform="translate(760 1180) scale(0.9)"><BandejaReal /></g>
        <Campana x={290} y={1240} s={1.05} alza={aI} />
        <Campana x={760} y={1240} s={1.05} alza={aD} />
        <Destello x={290} y={1120} k={prog(t, tPaq + 0.05, tPaq + 0.5)} col={K.ambar} />
        <Destello x={760} y={1120} k={prog(t, tReal - 0.05, tReal + 0.4)} col={K.menta} />
        <Hoja x={290} y={650} k={prog(t, tSem - 0.15, tSem + 0.15)} color={K.coral} tinta="#fff" llenos={Math.floor(14 * prog(t, tSem + 0.1, tPaq + 0.35))} />
        <Hoja x={760} y={650} k={prog(t, tSem2 - 0.25, tSem2 + 0.05)} color={K.menta} tinta={K.linea} llenos={Math.floor(14 * prog(t, tSem2 + 0.05, tReal + 0.2))} />
        <Chip x={290} y={1372} texto="PAQUETE" k={prog(t, tPaq + 0.1, tPaq + 0.35)} color={K.coral} tinta="#fff" s={1.1} />
        <Chip x={760} y={1372} texto="REAL" k={prog(t, tReal - 0.05, tReal + 0.2)} color={K.menta} s={1.1} />
      </Cam>
      <Vineta />
    </>
  );
};

// 3 · La balanza: las dos bandejas pesan igual y las cuatro barras salen iguales
const EscBalanza: React.FC<E> = ({t, d, c}) => {
  const tMis = c('mismas'), tCal = c('calorías'), tAz = c('azúcar'), tGr = c('grasa'), tFi = c('fibra');
  const amp = 13 * (1 - ease(prog(t, 0.15, tMis + 0.3)));
  const ang = amp * Math.sin(t * 6.5 + 0.6) + Math.sin(t * 2) * 0.4;
  const rad = (ang * Math.PI) / 180;
  const ext = (s: number): P => ({x: 540 + s * 340 * Math.cos(rad), y: 700 + s * 340 * Math.sin(rad)});
  const entra = easeOut(prog(t, 0, 0.35));
  const filas = [{n: 'CALORÍAS', t0: tCal}, {n: 'AZÚCAR', t0: tAz}, {n: 'GRASA', t0: tGr}, {n: 'FIBRA', t0: tFi}];
  const igual = prog(t, tMis - 0.05, tMis + 0.2);
  const plato = (s: number, real: boolean) => {
    const E0 = ext(s), Pp = {x: E0.x, y: E0.y + 190};
    return (
      <g>
        <path d={`M${E0.x} ${E0.y} L${Pp.x - 140} ${Pp.y} M${E0.x} ${E0.y} L${Pp.x + 140} ${Pp.y}`} stroke="#C9D3D9" strokeWidth={5} />
        <g transform={`translate(${Pp.x} ${Pp.y - 62}) scale(0.55)`}>{real ? <BandejaReal /> : <BandejaPaquete />}</g>
        <path d={`M${Pp.x - 152} ${Pp.y} Q${Pp.x} ${Pp.y + 84} ${Pp.x + 152} ${Pp.y} Z`} fill="url(#lbMetal)" stroke={K.linea} strokeWidth={7} strokeLinejoin="round" />
      </g>
    );
  };
  return (
    <>
      <LabDefs />
      <Cam z={lerp(1.15, 1, entra) * lerp(1, 1.04, prog(t, 0.35, d))} fx={540} fy={lerp(880, 990, ease(prog(t, 0.2, tCal)))}>
        <FondoLab t={t} />
        <path d="M400 1080 L680 1080 L640 1030 L440 1030 Z" fill="url(#lbMetal)" stroke={K.linea} strokeWidth={7} strokeLinejoin="round" />
        <rect x={524} y={700} width={32} height={335} fill="url(#lbMetal)" stroke={K.linea} strokeWidth={6} />
        {plato(-1, false)}
        {plato(1, true)}
        <g transform={`translate(540 700) rotate(${ang})`}>
          <rect x={-352} y={-14} width={704} height={28} rx={14} fill="url(#lbMetal)" stroke={K.linea} strokeWidth={7} />
          <circle cx={-340} cy={0} r={12} fill={K.ambar} stroke={K.linea} strokeWidth={5} /><circle cx={340} cy={0} r={12} fill={K.ambar} stroke={K.linea} strokeWidth={5} />
          <path d="M-12 0 L0 -96 L12 0 Z" fill={K.coral} stroke={K.linea} strokeWidth={5} strokeLinejoin="round" />
        </g>
        <path d="M480 588 A70 70 0 0 1 600 588" stroke={K.crema} strokeWidth={8} fill="none" opacity={0.6} />
        <circle cx={540} cy={700} r={30} fill={K.ambar} stroke={K.linea} strokeWidth={8} />
        {igual > 0 ? (
          <g transform={`translate(540 900) scale(${back(igual) * (1 + golpe(t, tMis + 0.2, 0.3) * 0.15)})`}>
            <circle r={74} fill={K.menta} stroke={K.linea} strokeWidth={9} />
            <rect x={-38} y={-26} width={76} height={16} rx={8} fill={K.linea} /><rect x={-38} y={10} width={76} height={16} rx={8} fill={K.linea} />
          </g>
        ) : null}
        {filas.map((r, i) => {
          const q = easeOut(prog(t, r.t0 - 0.05, r.t0 + 0.35)), k = prog(t, r.t0 - 0.12, r.t0 + 0.1);
          if (k <= 0) return null;
          const y = 1190 + i * 92, ok = golpe(t, r.t0 + 0.35, 0.3);
          return (
            <g key={i}>
              <rect x={440 - 280 * q} y={y - 26} width={280 * q} height={52} rx={26} fill={K.coral} stroke={K.linea} strokeWidth={6} />
              <rect x={640} y={y - 26} width={280 * q} height={52} rx={26} fill={K.menta} stroke={K.linea} strokeWidth={6} />
              <g transform={`translate(540 ${y}) scale(${back(k) * (1 + ok * 0.12)})`}>
                <rect x={-110} y={-34} width={220} height={68} rx={20} fill={K.crema} stroke={K.linea} strokeWidth={6} />
                <Txt x={0} y={13} s={34} c={K.linea}>{r.n}</Txt>
              </g>
            </g>
          );
        })}
      </Cam>
      <Vineta />
    </>
  );
};

// Estómago-depósito con marca de LLENO
const ESTOMAGO = 'M-78 -190 L-34 -190 L-34 -120 C-34 -86 6 -74 52 -74 C124 -74 156 -6 146 58 C134 140 44 182 -36 162 C-118 144 -152 72 -134 2 C-120 -46 -82 -66 -78 -106 Z';
// Científico tras la ventana, con su libreta
const Cientifico: React.FC<{t: number; encoge: number; escribe: number}> = ({t, encoge, escribe}) => (
  <g transform={`translate(0 ${-encoge * 12})`}>
    <path d="M-92 130 L-80 26 Q-70 -6 -24 -10 L24 -10 Q70 -6 80 26 L92 130 Z" fill="#F7FAFA" stroke={K.linea} strokeWidth={7} strokeLinejoin="round" />
    <path d="M-24 -10 L0 40 L24 -10" stroke={K.linea} strokeWidth={5} fill="#8FC9E8" strokeLinejoin="round" />
    <g transform={`rotate(${Math.sin(t * 9) * 7 * encoge} 0 -50)`}>
      <circle cx={0} cy={-58} r={46} fill="#F1C9A5" stroke={K.linea} strokeWidth={7} />
      <path d="M-46 -60 C-50 -112 48 -114 46 -60 C34 -88 -32 -88 -46 -60 Z" fill="#B9BFC2" stroke={K.linea} strokeWidth={5} strokeLinejoin="round" />
      <circle cx={-17} cy={-56} r={14} fill="#fff" fillOpacity={0.45} stroke={K.linea} strokeWidth={4} /><circle cx={17} cy={-56} r={14} fill="#fff" fillOpacity={0.45} stroke={K.linea} strokeWidth={4} />
      <circle cx={-17} cy={-52} r={4} fill={K.linea} /><circle cx={17} cy={-52} r={4} fill={K.linea} />
      <path d="M-12 -24 L12 -24" stroke={K.linea} strokeWidth={5} strokeLinecap="round" />
    </g>
    <g transform="translate(-30 64) rotate(-10)">
      <rect x={-46} y={-56} width={92} height={112} rx={8} fill="#A9743F" stroke={K.linea} strokeWidth={6} />
      <rect x={-36} y={-42} width={72} height={88} rx={4} fill="#fff" />
      {[0, 1, 2, 3].map((k) => <line key={k} x1={-28} x2={-28 + 56 * clamp(escribe * 4 - k)} y1={-26 + k * 20} y2={-26 + k * 20} stroke="#5A6A70" strokeWidth={4} strokeLinecap="round" />)}
    </g>
    <g transform={`translate(${-20 + Math.sin(t * 14) * 14} ${50 + Math.cos(t * 9) * 6})`}>
      <circle r={16} fill="#F1C9A5" stroke={K.linea} strokeWidth={5} />
      <path d="M4 -6 L30 -44" stroke={K.coral} strokeWidth={7} strokeLinecap="round" />
    </g>
  </g>
);

const Tenedor: React.FC = () => (
  <g transform="rotate(-30)">
    <path d="M0 0 L0 -70" stroke="#C3CED3" strokeWidth={9} strokeLinecap="round" />
    <path d="M-12 -70 L-12 -100 M0 -70 L0 -104 M12 -70 L12 -100 M-12 -70 L12 -70" stroke="#C3CED3" strokeWidth={6} strokeLinecap="round" />
    <circle cx={0} cy={-104} r={10} fill={K.ambar} stroke={K.linea} strokeWidth={4} />
  </g>
);

// 4 · Calu come hasta llenarse (el depósito sube hasta LLENO); el científico solo apunta: nadie le dice cuánto
const EscComer: React.FC<E> = ({t, d, c, f}) => {
  const tLle = c('llenarse'), tNad = c('Nadie'), tDec = c('decía'), tCua = c('cuánto');
  const fin = tLle + 0.45;
  const fase = (t - 0.1) / 0.42;
  const bocado = t > 0.1 && t < fin ? 0.5 - 0.5 * Math.cos(fase * Math.PI * 2) : 0;
  const lleno = ease(prog(t, 0.15, fin));
  const satis = ease(prog(t, fin, fin + 0.3));
  const manoD: P = t < fin ? lerpP({x: 80, y: -470}, {x: 30, y: -742}, bocado) : lerpP({x: 80, y: -470}, {x: 40, y: -478}, satis);
  const manoI: P = lerpP({x: -150, y: -430}, {x: -40, y: -490}, satis);
  const nivel = lerp(160, -46, lleno);
  const llega = golpe(t, fin, 0.4);
  return (
    <>
      <LabDefs />
      <Cam z={lerp(1.12, 1, easeOut(prog(t, 0, 0.35))) * lerp(1, 1.04, prog(t, 0.35, d))} fx={540} fy={960}>
        <rect x={-300} y={-300} width={1680} height={2520} fill="url(#lbCuarto)" />
        {Array.from({length: 10}, (_, i) => <line key={i} x1={-300} x2={1380} y1={300 + i * 110} y2={300 + i * 110} stroke="#7FB3A0" strokeOpacity={0.25} strokeWidth={3} />)}
        <path d="M330 300 L220 760 L440 760 Z" fill="#FFF6D0" opacity={0.35} />
        <g transform="translate(790 590)">
          <rect x={-160} y={-140} width={320} height={280} rx={18} fill="#244A52" stroke={K.linea} strokeWidth={10} />
          <clipPath id="lbVentana"><rect x={-150} y={-130} width={300} height={260} rx={10} /></clipPath>
          <g clipPath="url(#lbVentana)">
            <rect x={-150} y={-130} width={300} height={260} fill="#BFE0EA" />
            <rect x={-150} y={-60} width={300} height={10} fill="#8FB7C4" />
            <Matraz x={-100} y={-60} col={K.menta} t={t} i={4} />
            <g transform="translate(20 30)"><Cientifico t={t} encoge={ease(prog(t, tDec - 0.1, tDec + 0.15)) * (1 - prog(t, d - 0.3, d))} escribe={prog(t, 0.2, d)} /></g>
            <path d="M-150 -130 L-60 -130 L-150 -20 Z" fill="#fff" opacity={0.25} />
          </g>
        </g>
        <rect x={-300} y={1240} width={1680} height={30} fill="#E9F1EE" stroke={K.linea} strokeWidth={8} />
        <g transform="translate(320 1660)">
          <CaluCuerpo frame={f} manoD={manoD} manoI={manoI} enManoD={t < fin ? <Tenedor /> : undefined} boca={t < fin ? (bocado > 0.75 ? 'beber' : 'sonrisa') : 'feliz'} ojos={t > fin + 0.1 && t < fin + 0.6 ? 'cerrados' : 'abiertos'} cejas={t > tNad ? 0.7 : 0.2} mira={t > tNad - 0.2 ? {x: 1, y: -0.6} : {x: 0.4, y: 0.8}} cabeza={t > tNad - 0.2 ? 6 : -4} />
        </g>
        <rect x={-300} y={1262} width={1680} height={800} fill="#CFE2DA" stroke={K.linea} strokeWidth={8} />
        <g transform="translate(400 1196) scale(0.55)"><BandejaPaquete /></g>
        {[0, 1, 2, 3].map((k) => { const tb = 0.1 + (k + 0.5) * 0.42; const g2 = golpe(t, tb, 0.25); return g2 > 0 && t < fin ? <circle key={k} cx={420} cy={1120} r={30 + (1 - g2) * 40} fill="none" stroke="#fff" strokeWidth={6} opacity={g2} /> : null; })}
        <g transform="translate(775 1170) scale(1.15)">
          <clipPath id="lbEstom"><path d={ESTOMAGO} /></clipPath>
          <path d={ESTOMAGO} fill="#3B0A1F" />
          <g clipPath="url(#lbEstom)">
            <path d={`M-200 ${nivel} ` + Array.from({length: 14}, (_, i) => `L${-200 + i * 32} ${nivel + Math.sin(t * 6 + i) * 6}`).join(' ') + ' L240 260 L-200 260 Z'} fill="#E8A050" />
            {Array.from({length: 14}, (_, i) => { const yy = nivel + 30 + rnd(i, 2) * 160; return <rect key={i} x={-130 + rnd(i) * 250} y={yy} width={22 + rnd(i, 4) * 14} height={16} rx={6} fill={[K.coral, K.ambar, K.rosa, '#C07A35'][i % 4]} stroke={K.linea} strokeWidth={3} transform={`rotate(${rnd(i, 6) * 60 - 30} ${-120 + rnd(i) * 250} ${yy})`} />; })}
            {[0, 1, 2, 3].map((k) => { const tb = 0.1 + (k + 0.5) * 0.42, q = prog(t, tb, tb + 0.35); return q > 0 && q < 1 ? <rect key={k} x={-66 + Math.sin(k) * 8} y={lerp(-200, nivel, easeIn(q))} width={30} height={20} rx={7} fill={[K.coral, K.ambar, K.rosa, '#C07A35'][k]} stroke={K.linea} strokeWidth={3} /> : null; })}
          </g>
          <path d={ESTOMAGO} fill="none" stroke={K.rosa} strokeWidth={14} strokeLinejoin="round" />
          <line x1={-150} x2={150} y1={-46} y2={-46} stroke={llega > 0 ? '#fff' : K.menta} strokeWidth={7} strokeDasharray="18 12" />
          <Txt x={10} y={-4} s={36} c="#fff">LLENO</Txt>
          {satis > 0 ? <g transform={`translate(96 -120) scale(${back(satis)})`}><circle r={34} fill={K.menta} stroke={K.linea} strokeWidth={6} /><path d="M-14 0 L-4 12 L16 -12" stroke={K.linea} strokeWidth={7} fill="none" strokeLinecap="round" strokeLinejoin="round" /></g> : null}
        </g>
        {t > tNad - 0.15 ? (
          <g transform={`translate(330 560) scale(${back(prog(t, tNad - 0.15, tNad + 0.1))})`}>
            <path d="M-150 -55 H150 Q172 -55 172 -33 V33 Q172 55 150 55 H10 L-10 90 L-30 55 H-150 Q-172 55 -172 33 V-33 Q-172 -55 -150 -55 Z" fill="#fff" stroke={K.linea} strokeWidth={7} strokeLinejoin="round" />
            <Txt x={0} y={18} s={52} c={K.linea}>¿CUÁNTO?</Txt>
          </g>
        ) : null}
        {t > tDec - 0.1 ? (
          <g transform={`translate(880 480) scale(${back(prog(t, tDec - 0.1, tDec + 0.12))})`}>
            <rect x={-56} y={-34} width={112} height={68} rx={28} fill="#fff" stroke={K.linea} strokeWidth={6} />
            {[0, 1, 2].map((k) => <circle key={k} cx={-26 + k * 26} cy={0 + Math.sin(t * 10 - k) * 5} r={8} fill="#8E9A90" />)}
          </g>
        ) : null}
        <Chip x={540} y={1430} texto="TÚ DECIDES" k={prog(t, tCua - 0.05, tCua + 0.2)} color={K.ambar} s={1.25} />
      </Cam>
      <Vineta />
    </>
  );
};

// Esfera de peso: −1 … +1 kg
const Esfera: React.FC<{kg: number; col: string; brillo: number}> = ({kg, col, brillo}) => {
  const R = 230;
  const pt = (a: number, r: number) => ({x: Math.sin((a * Math.PI) / 180) * r, y: -Math.cos((a * Math.PI) / 180) * r});
  const arco = (a0: number, a1: number) => { const p0 = pt(a0, R - 34), p1 = pt(a1, R - 34); return `M${p0.x} ${p0.y} A${R - 34} ${R - 34} 0 0 1 ${p1.x} ${p1.y}`; };
  const v = clamp(kg, -0.9, 0.9);
  const lectura = Math.abs(v) < 0.05 ? '0 kg' : `${v > 0 ? '+' : '−'}${Math.abs(v).toFixed(1).replace('.', ',')} kg`;
  return (
    <g>
      <circle r={R + 30} fill="#0B1F1B" stroke={K.linea} strokeWidth={10} />
      {brillo > 0 ? <circle r={R + 40} fill="none" stroke={col} strokeWidth={14} opacity={brillo} /> : null}
      <circle r={R} fill={K.crema} stroke={K.linea} strokeWidth={8} />
      <path d={arco(-100, 0)} stroke={K.menta} strokeWidth={30} fill="none" opacity={0.55} />
      <path d={arco(0, 100)} stroke={K.coral} strokeWidth={30} fill="none" opacity={0.45} />
      {Array.from({length: 21}, (_, i) => { const a = (i - 10) * 10, l = i % 5 === 0 ? 40 : 20, p0 = pt(a, R - 12), p1 = pt(a, R - 12 - l); return <line key={i} x1={p0.x} y1={p0.y} x2={p1.x} y2={p1.y} stroke={K.linea} strokeWidth={i % 5 === 0 ? 7 : 4} strokeLinecap="round" />; })}
      <Txt x={pt(-100, R - 86).x} y={pt(-100, R - 86).y + 14} s={36} c={K.linea}>−1</Txt>
      <Txt x={0} y={-R + 100} s={36} c={K.linea}>0</Txt>
      <Txt x={pt(100, R - 86).x} y={pt(100, R - 86).y + 14} s={36} c={K.linea}>+1</Txt>
      <Txt x={0} y={64} s={30} c="#6B7C72">PESO</Txt>
      <g transform={`rotate(${kg * 100})`}>
        <path d={`M-13 0 L0 ${-R + 46} L13 0 Z`} fill={col} stroke={K.linea} strokeWidth={6} strokeLinejoin="round" />
      </g>
      <circle r={26} fill={K.linea} />
      <rect x={-130} y={94} width={260} height={84} rx={22} fill={K.linea} />
      <Txt x={0} y={156} s={58} c={col}>{lectura}</Txt>
    </g>
  );
};

// 5-6 · El resultado: con la de paquete, +500 kcal al día y la aguja a +0,9 kg; cambian de bandeja y baja a −0,9 kg
const EscBascula: React.FC<E> = ({t, d, c}) => {
  const tPaq = c('paquete'), tQ = c('quinientas'), tDia = c('día'), tCasi = c('casi'), tKilo = c('kilo');
  const tCom = c('comida'), tReal = c('real'), tMis = c('mismas'), tBaj = c('bajaron'), tKilo2 = c('kilo', 1);
  const e6 = tCom - 0.41;
  const kg = t < e6 ? 0.9 * back(prog(t, tCasi - 0.1, tKilo + 0.3)) : lerp(0.9, -0.9, back(prog(t, tBaj - 0.1, tKilo2 + 0.25)));
  const kcal = Math.round(500 * easeOut(prog(t, tQ - 0.05, tDia + 0.1)));
  const salePaq = easeIn(prog(t, tCom - 0.35, tCom)), entraReal = easeOut(prog(t, tCom, tCom + 0.35));
  const whip = golpe(t, e6, 0.45);
  const mismas = prog(t, tMis - 0.1, tMis + 0.15);
  const col = t < e6 ? K.coral : K.menta;
  const brillo = Math.max(golpe(t, tKilo + 0.3, 0.6), golpe(t, tKilo2 + 0.25, 0.6));
  return (
    <>
      <LabDefs />
      <Cam z={lerp(1.1, 1, easeOut(prog(t, 0, 0.35))) * lerp(1, 1.03, prog(t, 0.35, d)) + whip * 0.05} fx={540 + whip * 60 * Math.sin(t * 40)} fy={960}>
        <FondoLab t={t} tinte={t < e6 ? K.coral : K.menta} o={0.1} />
        {mismas > 0 ? <rect x={90} y={460} width={900} height={200} rx={30} fill={K.menta} opacity={0.18 * mismas} stroke={K.menta} strokeWidth={6} strokeOpacity={mismas} /> : null}
        {Array.from({length: 20}, (_, i) => <Persona key={i} x={144 + (i % 10) * 88} y={i < 10 ? 548 : 642} s={0.5} i={i} come={mismas > 0 ? 0.5 + 0.5 * Math.sin(t * 8 + i) : 0} />)}
        <g transform={`translate(${300 - 760 * salePaq} 832) scale(0.62)`}><BandejaPaquete /></g>
        {entraReal > 0 ? <g transform={`translate(${lerp(-400, 300, entraReal)} 832) scale(0.62)`}><BandejaReal /></g> : null}
        {t < e6 + 0.2 && kcal > 0 ? (
          <g transform={`translate(780 830) scale(${1 + golpe(t, tDia + 0.1, 0.3) * 0.15})`} opacity={1 - prog(t, e6, e6 + 0.2)}>
            <Txt x={0} y={0} s={130} c={K.ambar}>{`+${kcal}`}</Txt>
            <Txt x={0} y={52} s={40} c={K.crema}>kcal al día</Txt>
          </g>
        ) : null}
        <Fuente x={780} y={948} texto="Hall et al., 2019" k={prog(t, tQ + 0.3, tQ + 0.55) * (1 - prog(t, e6, e6 + 0.2))} />
        <Chip x={780} y={840} texto="COMIDA REAL" k={prog(t, tReal - 0.1, tReal + 0.15)} color={K.menta} s={1.05} />
        <Chip x={540} y={700} texto="MISMAS PERSONAS" k={mismas} color={K.crema} />
        <g transform="translate(540 1235)"><Esfera kg={kg} col={col} brillo={brillo} /></g>
        <Chip x={160} y={1240} texto="2 SEMANAS" k={prog(t, tCasi - 0.2, tCasi + 0.05) * (1 - prog(t, e6 - 0.1, e6 + 0.1)) + prog(t, tBaj - 0.2, tBaj + 0.05)} color={K.crema} s={0.85} />
      </Cam>
      <Vineta />
      {whip > 0.3 ? <rect width={1080} height={1920} fill="#fff" opacity={(whip - 0.3) * 0.35} /> : null}
    </>
  );
};

// 7 · «No era su fuerza de voluntad»: el brazo se tacha y la cámara baja a la bandeja iluminada
const EscVoluntad: React.FC<E> = ({t, d, c}) => {
  const tVol = c('voluntad'), tEra = c('era', 1), tHab = c('había'), tBan = c('bandeja');
  const sello = prog(t, tVol + 0.05, tVol + 0.25);
  const sac = golpe(t, tVol + 0.25, 0.4);
  const baja = ease(prog(t, tEra - 0.15, tEra + 0.35));
  const flex = 1 + Math.sin(t * 7) * 0.03 * (1 - sello);
  const vaiven = Math.sin(t * 2.4) * 10;
  return (
    <>
      <LabDefs />
      <Cam z={lerp(1.12, 1, easeOut(prog(t, 0, 0.3))) * lerp(1, 1.06, prog(t, tEra + 0.35, d))} fx={540 + Math.sin(t * 90) * 14 * sac} fy={lerp(880, 1500, baja) + Math.cos(t * 70) * 10 * sac}>
        <FondoLab t={t} />
        <rect x={-900} y={-900} width={2880} height={3720} fill="#000" opacity={0.25} />
        <g transform={`translate(520 800) scale(${flex})`} opacity={1 - baja}>
          <path d="M-420 40 L-250 20 L-240 170 L-420 180 Z" fill={K.camiseta} stroke={K.linea} strokeWidth={9} strokeLinejoin="round" />
          <path d="M-250 30 C-180 -60 -40 -110 50 -40 C100 0 110 110 60 150 L-240 165 Z" fill={K.piel} stroke={K.linea} strokeWidth={9} strokeLinejoin="round" />
          <path d="M-170 -10 C-110 -70 -20 -80 30 -40" stroke="#fff" strokeWidth={12} fill="none" strokeLinecap="round" opacity={0.4} />
          <path d="M10 140 C80 90 80 -80 70 -190 L190 -200 C190 -80 180 60 120 160 Z" fill={K.piel} stroke={K.linea} strokeWidth={9} strokeLinejoin="round" />
          <g transform="translate(130 -250) rotate(-8)">
            <rect x={-82} y={-64} width={164} height={128} rx={44} fill={K.piel} stroke={K.linea} strokeWidth={9} />
            <path d="M-40 -64 L-40 -10 M0 -64 L0 -10 M40 -64 L40 -10" stroke={K.pielSombra} strokeWidth={7} strokeLinecap="round" />
          </g>
          <path d="M-260 26 L-246 172" stroke={K.camisetaOsc} strokeWidth={10} />
          <g transform="translate(-90 300)">
            <rect x={-250} y={-70} width={500} height={150} rx={26} fill={K.crema} stroke={K.linea} strokeWidth={8} />
            <Txt x={0} y={-8} s={54} c={K.linea}>FUERZA DE</Txt>
            <Txt x={0} y={52} s={54} c={K.linea}>VOLUNTAD</Txt>
          </g>
          {sello > 0 ? (
            <g transform={`translate(-30 30) scale(${lerp(2.2, 1, easeIn(sello))}) rotate(-12)`} opacity={sello}>
              <circle r={300} fill="none" stroke={K.coral} strokeWidth={36} />
              <line x1={-212} y1={212} x2={212} y2={-212} stroke={K.coral} strokeWidth={36} strokeLinecap="round" />
            </g>
          ) : null}
        </g>
        <g transform={`rotate(${vaiven} 540 900)`}>
          <line x1={540} y1={1150} x2={540} y2={1290} stroke="#2D3E3A" strokeWidth={8} />
          <path d={`M540 1300 L240 ${1800} L840 1800 Z`} fill="url(#lbFoco)" opacity={baja} />
          <path d="M470 1340 Q540 1260 610 1340 Z" fill={K.ambar} stroke={K.linea} strokeWidth={8} strokeLinejoin="round" />
          <ellipse cx={540} cy={1342} rx={34} ry={10} fill="#FFF6D0" />
        </g>
        <ellipse cx={540} cy={1790} rx={330} ry={44} fill="#FFF3C8" opacity={0.3 * baja} />
        <rect x={250} y={1780} width={580} height={200} rx={20} fill="#1A2B28" stroke={K.linea} strokeWidth={9} />
        <g transform="translate(540 1660) scale(1.15)">
          <BandejaPaquete />
        </g>
        {baja > 0 ? <g opacity={baja}>{[0, 1, 2, 3, 4, 5].map((k) => { const a = -Math.PI / 2 + (k - 2.5) * 0.45, q = (t * 1.2 + k / 6) % 1; return <line key={k} x1={540 + Math.cos(a) * (270 + q * 40)} y1={1580 + Math.sin(a) * (150 + q * 30)} x2={540 + Math.cos(a) * (310 + q * 60)} y2={1580 + Math.sin(a) * (180 + q * 40)} stroke={K.ambar} strokeWidth={9} strokeLinecap="round" opacity={1 - q} />; })}</g> : null}
        <Chip x={540} y={1890} texto="ERA LA BANDEJA" k={prog(t, tBan - 0.15, tBan + 0.12)} color={K.ambar} s={1.3} />
        <Destello x={540} y={1600} k={prog(t, tHab, tHab + 0.4)} col={K.ambar} />
      </Cam>
      {baja > 0.05 && baja < 0.95 ? Array.from({length: 10}, (_, i) => <rect key={i} x={40 + rnd(i) * 1000} y={((rnd(i, 2) * 1920 - t * 2600) % 2300 + 2300) % 2300 - 300} width={6} height={240} rx={3} fill="#fff" opacity={0.2} />) : null}
      <Vineta />
    </>
  );
};

// Amiga en el sofá (estilizada)
const Amiga: React.FC<{t: number; animo: number; brilla: number}> = ({t, animo, brilla}) => (
  <g>
    <path d="M-80 -10 L80 -10 L84 60 L-84 60 Z" fill="#33415C" stroke={K.linea} strokeWidth={7} strokeLinejoin="round" />
    <path d="M-80 50 L-74 190 M74 50 L68 190" stroke={K.linea} strokeWidth={50} strokeLinecap="round" />
    <path d="M-80 50 L-74 190 M74 50 L68 190" stroke="#33415C" strokeWidth={36} strokeLinecap="round" />
    <ellipse cx={-80} cy={200} rx={44} ry={20} fill={K.crema} stroke={K.linea} strokeWidth={6} /><ellipse cx={74} cy={200} rx={44} ry={20} fill={K.crema} stroke={K.linea} strokeWidth={6} />
    <path d="M-96 0 L-86 -150 Q-76 -190 -26 -196 L26 -196 Q76 -190 86 -150 L96 0 Z" fill="#7C5CC4" stroke={K.linea} strokeWidth={8} strokeLinejoin="round" />
    <g transform={`translate(0 ${-262 + (1 - animo) * 14}) rotate(${(1 - animo) * 10})`}>
      <circle cx={0} cy={0} r={64} fill="#C68B63" stroke={K.linea} strokeWidth={8} />
      <path d="M-64 0 C-70 -78 66 -86 64 -4 C50 -46 -40 -52 -64 0 Z" fill="#2A1A14" stroke={K.linea} strokeWidth={6} strokeLinejoin="round" />
      <circle cx={30} cy={-62} r={24} fill="#2A1A14" stroke={K.linea} strokeWidth={6} />
      {animo > 0.5 ? (
        <>
          <path d="M-32 4 Q-20 -10 -8 4" stroke={K.linea} strokeWidth={7} fill="none" strokeLinecap="round" />
          <path d="M8 4 Q20 -10 32 4" stroke={K.linea} strokeWidth={7} fill="none" strokeLinecap="round" />
          <path d="M-20 26 Q0 46 20 26" stroke={K.linea} strokeWidth={7} fill="none" strokeLinecap="round" />
        </>
      ) : (
        <>
          <path d="M-32 10 L-8 10 M8 10 L32 10" stroke={K.linea} strokeWidth={7} strokeLinecap="round" />
          <path d="M-16 36 Q0 26 16 36" stroke={K.linea} strokeWidth={7} fill="none" strokeLinecap="round" />
        </>
      )}
      <circle cx={-40} cy={24} r={11} fill="#E9735A" opacity={0.45} /><circle cx={40} cy={24} r={11} fill="#E9735A" opacity={0.45} />
    </g>
    <path d="M-76 -140 Q-90 -60 -20 -100" stroke={K.linea} strokeWidth={34} fill="none" strokeLinecap="round" />
    <path d="M-76 -140 Q-90 -60 -20 -100" stroke="#7C5CC4" strokeWidth={22} fill="none" strokeLinecap="round" />
    <path d="M76 -140 Q90 -60 20 -100" stroke={K.linea} strokeWidth={34} fill="none" strokeLinecap="round" />
    <path d="M76 -140 Q90 -60 20 -100" stroke="#7C5CC4" strokeWidth={22} fill="none" strokeLinecap="round" />
    <g transform="translate(0 -120) rotate(-6)">
      {brilla > 0 ? <rect x={-60} y={-80} width={120} height={160} rx={30} fill={K.ambar} opacity={0.35 * brilla} filter="url(#glow)" /> : null}
      <rect x={-34} y={-56} width={68} height={112} rx={14} fill={K.linea} />
      <rect x={-27} y={-48} width={54} height={96} rx={9} fill={brilla > 0 ? '#FFF6E0' : '#3B4A5C'} />
      {brilla > 0 ? <g transform="scale(0.12)"><BandejaPaquete /></g> : null}
    </g>
    <circle cx={-22} cy={-98} r={16} fill="#C68B63" stroke={K.linea} strokeWidth={5} /><circle cx={22} cy={-98} r={16} fill="#C68B63" stroke={K.linea} strokeWidth={5} />
  </g>
);

// Miniatura del reel: las dos bandejas y un «play»
const Miniatura: React.FC = () => (
  <g>
    <rect x={-100} y={-140} width={200} height={280} rx={24} fill="#0B2826" stroke={K.linea} strokeWidth={7} />
    <g transform="translate(-48 -30) scale(0.22)"><BandejaPaquete /></g>
    <g transform="translate(48 -30) scale(0.22)"><BandejaReal /></g>
    <Txt x={0} y={60} s={28} c={K.ambar}>VS</Txt>
    <circle cx={0} cy={100} r={22} fill="#fff" opacity={0.9} />
    <path d="M-7 88 L13 100 L-7 112 Z" fill={K.linea} />
  </g>
);

// 8 · Envía: la miniatura sale del móvil de Calu y llega al de una amiga que cree que «no tiene voluntad»; la nube gris se deshace
const EscEnvia: React.FC<E> = ({t, d, c}) => {
  const tQui = c('quien'), tCree = c('cree'), tVol = c('voluntad');
  const q = prog(t, 0.22, 0.95);
  const ini: P = {x: 270, y: 1130}, fin: P = {x: 700, y: 1140};
  const p = lerpP(ini, fin, ease(q));
  const yv = p.y - Math.sin(q * Math.PI) * 420;
  const llega = golpe(t, 0.95, 0.4);
  const disuelve = ease(prog(t, tVol - 0.1, tVol + 0.45));
  const animo = prog(t, tVol + 0.05, tVol + 0.25);
  const tap = golpe(t, 0.12, 0.25);
  return (
    <>
      <LabDefs />
      <Cam z={lerp(1.12, 1, easeOut(prog(t, 0, 0.3))) * lerp(1, 1.05, prog(t, 0.3, d))} fx={540} fy={960}>
        <rect x={-300} y={-300} width={1680} height={2520} fill="url(#lbSalon)" />
        <g transform="translate(250 600)">
          <rect x={-150} y={-130} width={300} height={260} rx={14} fill="#1B2D52" stroke={K.linea} strokeWidth={10} />
          <circle cx={60} cy={-50} r={44} fill="#FFF3C8" />
          <circle cx={78} cy={-62} r={40} fill="#1B2D52" />
          {[0, 1, 2, 3].map((k) => <circle key={k} cx={-90 + k * 50} cy={-70 + rnd(k, 3) * 120} r={4} fill="#fff" opacity={0.5 + 0.5 * Math.sin(t * 4 + k)} />)}
          <path d="M0 -130 L0 130 M-150 0 L150 0" stroke={K.linea} strokeWidth={8} />
        </g>
        <g transform="translate(700 1250)">
          <path d="M-300 -280 Q-300 -320 -260 -320 L260 -320 Q300 -320 300 -280 L300 40 L-300 40 Z" fill="#8A5BB0" stroke={K.linea} strokeWidth={9} strokeLinejoin="round" />
          <path d="M-320 -40 L320 -40 L320 130 L-320 130 Z" fill="#6E4596" stroke={K.linea} strokeWidth={9} strokeLinejoin="round" />
          <rect x={-360} y={-140} width={90} height={270} rx={30} fill="#8A5BB0" stroke={K.linea} strokeWidth={9} />
          <rect x={270} y={-140} width={90} height={270} rx={30} fill="#8A5BB0" stroke={K.linea} strokeWidth={9} />
          <g transform="translate(-180 -60) rotate(-24) scale(0.55)">
            <path d={BOLSA} fill="url(#lbBolsa)" stroke={K.linea} strokeWidth={9} strokeLinejoin="round" transform="scale(1 0.7)" />
          </g>
          <g transform="translate(20 -40)"><Amiga t={t} animo={animo} brilla={prog(t, 0.9, 1.1)} /></g>
        </g>
        {disuelve < 1 ? (
          <g transform={`translate(720 ${850 - disuelve * 60}) scale(${1 - disuelve * 0.5})`} opacity={(1 - disuelve) * prog(t, 0, 0.2)}>
            <path d="M-150 30 C-190 30 -190 -40 -140 -44 C-140 -100 -60 -110 -40 -70 C-20 -120 80 -120 80 -60 C140 -80 180 -10 140 30 Z" fill="#7F8A96" stroke={K.linea} strokeWidth={8} strokeLinejoin="round" />
            {[0, 1, 2, 3, 4].map((k) => { const qq = (t * 1.8 + k / 5) % 1; return <line key={k} x1={-100 + k * 50} y1={50 + qq * 120} x2={-108 + k * 50} y2={78 + qq * 120} stroke="#9FC3E8" strokeWidth={6} strokeLinecap="round" opacity={1 - qq} />; })}
          </g>
        ) : null}
        {disuelve > 0 ? Array.from({length: 8}, (_, k) => { const a = (k / 8) * Math.PI * 2; return <circle key={k} cx={720 + Math.cos(a) * (60 + disuelve * 160)} cy={850 + Math.sin(a) * (40 + disuelve * 110)} r={10 * (1 - disuelve) + 3} fill={K.ambar} opacity={1 - disuelve} />; }) : null}
        {t > tCree - 0.1 ? (
          <g transform={`translate(650 640) scale(${back(prog(t, tCree - 0.1, tCree + 0.15)) * (1 - 0.15 * disuelve)})`} opacity={1 - prog(t, d - 0.3, d)}>
            <rect x={-290} y={-56} width={580} height={112} rx={40} fill="#fff" stroke={K.linea} strokeWidth={7} />
            <circle cx={30} cy={84} r={16} fill="#fff" stroke={K.linea} strokeWidth={6} /><circle cx={56} cy={124} r={10} fill="#fff" stroke={K.linea} strokeWidth={5} />
            <Txt x={0} y={15} s={40} c={K.linea}>«NO TENGO VOLUNTAD»</Txt>
            {animo > 0 ? <line x1={-260} y1={0} x2={-260 + 520 * animo} y2={0} stroke={K.coral} strokeWidth={10} strokeLinecap="round" /> : null}
          </g>
        ) : null}
        <g transform={`translate(270 1240) rotate(-10)`}>
          <path d="M-150 260 L-110 40 L40 40 L90 260 Z" fill={K.camiseta} stroke={K.linea} strokeWidth={9} strokeLinejoin="round" />
          <rect x={-120} y={-230} width={240} height={430} rx={40} fill={K.linea} />
          <rect x={-106} y={-216} width={212} height={402} rx={28} fill={K.crema} />
          <rect x={-106} y={-216} width={212} height={70} rx={28} fill={K.camiseta} />
          <Txt x={0} y={-168} s={30} c="#fff">Enviar a…</Txt>
          {q <= 0 ? <g transform="translate(0 0) scale(0.75)"><Miniatura /></g> : <rect x={-75} y={-105} width={150} height={210} rx={18} fill="none" stroke="#B9B2A0" strokeWidth={5} strokeDasharray="14 10" />}
          <g transform={`scale(${1 + tap * 0.15})`}><rect x={-80} y={124} width={160} height={50} rx={25} fill={K.ambar} stroke={K.linea} strokeWidth={5} /><Txt x={0} y={160} s={30} c={K.linea}>ENVIAR</Txt></g>
          <path d="M-140 130 C-150 60 -120 30 -96 60 L-80 150 C-60 200 -100 260 -150 250 Z" fill={K.piel} stroke={K.linea} strokeWidth={8} strokeLinejoin="round" />
          <g transform={`translate(${30 - tap * 6} ${190 - tap * 30})`}><ellipse rx={30} ry={22} fill={K.piel} stroke={K.linea} strokeWidth={7} transform="rotate(-30)" /></g>
        </g>
        {q > 0 && q < 1 ? (
          <g>
            {Array.from({length: 7}, (_, k) => { const qq = clamp(q - k * 0.04); const pp = lerpP(ini, fin, ease(qq)); return <circle key={k} cx={pp.x} cy={pp.y - Math.sin(qq * Math.PI) * 420} r={14 - k * 1.6} fill={K.ambar} opacity={0.8 - k * 0.1} />; })}
            <g transform={`translate(${p.x} ${yv}) rotate(${q * 30 - 10}) scale(${lerp(0.75, 0.3, q)})`}><Miniatura /></g>
          </g>
        ) : null}
        {llega > 0 ? <circle cx={720} cy={1090} r={50 + (1 - llega) * 140} fill="none" stroke={K.ambar} strokeWidth={10} opacity={llega} /> : null}
        <Chip x={760} y={1490} texto="MÁNDASELO" k={prog(t, tQui - 0.3, tQui)} color={K.ambar} />
      </Cam>
      <Vineta />
    </>
  );
};

// Vasito de yogur de sabores (de paquete) y bol de yogur natural con fruta
const VasoYogur: React.FC<{tapa: number}> = ({tapa}) => (
  <g>
    <path d="M-110 -230 L110 -230 L86 0 L-86 0 Z" fill="url(#lbVaso)" stroke={K.linea} strokeWidth={9} strokeLinejoin="round" />
    <path d="M-104 -170 L104 -170 L96 -90 L-96 -90 Z" fill="#fff" />
    <path d="M-100 -150 Q-50 -120 0 -150 T100 -150" stroke={K.rosa} strokeWidth={10} fill="none" />
    <g transform="translate(0 -118)">
      <path d="M0 -18 C-20 -34 -38 -8 -26 8 L0 30 L26 8 C38 -8 20 -34 0 -18 Z" fill="#E8463A" stroke={K.linea} strokeWidth={5} strokeLinejoin="round" />
      <circle cx={-8} cy={0} r={2.5} fill="#FFE08A" /><circle cx={8} cy={4} r={2.5} fill="#FFE08A" /><circle cx={0} cy={14} r={2.5} fill="#FFE08A" />
    </g>
    <path d="M-80 -60 L-70 -14" stroke="#fff" strokeWidth={10} strokeLinecap="round" opacity={0.5} />
    <g transform={`rotate(${-tapa * 115} -114 -230)`}>
      <ellipse cx={0} cy={-232} rx={118} ry={22} fill="url(#lbMetal)" stroke={K.linea} strokeWidth={7} />
      <path d="M110 -236 L146 -250 L140 -226 Z" fill="#C3CED3" stroke={K.linea} strokeWidth={5} strokeLinejoin="round" />
    </g>
  </g>
);
const BolYogur: React.FC = () => (
  <g>
    <path d="M-170 -60 L170 -60 C160 40 96 86 0 86 C-96 86 -160 40 -170 -60 Z" fill="#D6ECF4" stroke={K.linea} strokeWidth={9} strokeLinejoin="round" />
    <path d="M-150 -30 C-130 30 -80 58 -40 64" stroke="#fff" strokeWidth={12} fill="none" strokeLinecap="round" opacity={0.6} />
    <ellipse cx={0} cy={-60} rx={170} ry={34} fill="#FFFDF5" stroke={K.linea} strokeWidth={8} />
    {[[-80, -66], [-10, -76], [60, -62]].map((p, i) => (
      <g key={i} transform={`translate(${p[0]} ${p[1]}) rotate(${i * 25 - 20})`}>
        <path d="M0 -20 C-22 -36 -40 -6 -26 10 L0 30 L26 10 C40 -6 22 -36 0 -20 Z" fill="#E8463A" stroke={K.linea} strokeWidth={5} strokeLinejoin="round" />
        <path d="M-10 -24 L0 -34 L10 -24" stroke="#5DBB63" strokeWidth={6} fill="none" strokeLinecap="round" />
        <circle cx={-8} cy={0} r={2.5} fill="#FFE08A" /><circle cx={8} cy={4} r={2.5} fill="#FFE08A" />
      </g>
    ))}
    {[[-120, -58], [110, -56], [30, -48]].map((p, i) => (
      <g key={i}><ellipse cx={p[0]} cy={p[1]} rx={26} ry={14} fill="#FFE7A0" stroke={K.linea} strokeWidth={5} /><circle cx={p[0]} cy={p[1]} r={4} fill="#C9A15A" /></g>
    ))}
    <path d="M128 -82 C140 -104 166 -100 170 -92 C156 -78 142 -76 128 -82 Z" fill="#5DBB63" stroke={K.linea} strokeWidth={4} />
  </g>
);

// 9 · Regla: en la encimera, el yogur de sabores se aparta y sale su versión de verdad
const EscCambio: React.FC<E> = ({t, d, c}) => {
  const tHoy = c('Hoy'), tCam = c('cambia'), tPaq = c('paquete'), tPor = c('por'), tVer = c('versión'), tVerd = c('verdad');
  const agarra = ease(prog(t, tCam - 0.1, tCam + 0.35));
  const tapa = back(prog(t, tPaq - 0.1, tPaq + 0.2));
  const fuera = easeIn(prog(t, tPor - 0.1, tPor + 0.3));
  const sube = back(prog(t, tPor + 0.05, tVer + 0.15));
  const flecha = prog(t, tPor - 0.15, tVerd);
  const manoX = lerp(1240, 700, agarra) + fuera * 560, manoY = 1080 - fuera * 80;
  return (
    <>
      <LabDefs />
      <Cam z={lerp(1.12, 1, easeOut(prog(t, 0, 0.3))) * lerp(1, 1.05, prog(t, 0.3, d))} fx={540} fy={960}>
        <rect x={-300} y={-300} width={1680} height={2520} fill="url(#lbCocina)" />
        {Array.from({length: 12}, (_, i) => <line key={'a' + i} x1={-300 + i * 140} x2={-300 + i * 140} y1={-300} y2={1260} stroke="#C9B48C" strokeOpacity={0.45} strokeWidth={4} />)}
        {Array.from({length: 12}, (_, i) => <line key={'b' + i} x1={-300} x2={1380} y1={300 + i * 100} y2={300 + i * 100} stroke="#C9B48C" strokeOpacity={0.45} strokeWidth={4} />)}
        <g transform="translate(820 600)">
          <rect x={-150} y={-150} width={300} height={260} rx={14} fill="#BDE6F5" stroke={K.linea} strokeWidth={10} />
          <path d="M0 -150 L0 110 M-150 -20 L150 -20" stroke={K.linea} strokeWidth={8} />
          <path d="M-150 110 L-60 -150 L-10 -150 L-100 110 Z" fill="#fff" opacity={0.35} />
        </g>
        <path d="M820 700 L540 1260 L1100 1260 Z" fill="#FFF6D0" opacity={0.18} />
        {t > tHoy - 0.1 ? (
          <g transform={`translate(240 600) rotate(-6) scale(${back(prog(t, tHoy - 0.1, tHoy + 0.15))})`}>
            <rect x={-110} y={-100} width={220} height={200} fill="#FFE36E" stroke={K.linea} strokeWidth={7} />
            <rect x={-110} y={-100} width={220} height={36} fill="#F7C948" />
            <Txt x={0} y={40} s={86} c={K.linea}>HOY</Txt>
          </g>
        ) : null}
        <rect x={-300} y={1250} width={1680} height={34} fill="url(#lbMadera)" stroke={K.linea} strokeWidth={8} />
        <rect x={-300} y={1284} width={1680} height={800} fill="#6E4A2A" stroke={K.linea} strokeWidth={8} />
        {[0, 1, 2].map((i) => <rect key={i} x={-60 + i * 420} y={1330} width={360} height={600} rx={16} fill="#7E5833" stroke={K.linea} strokeWidth={6} />)}
        {sube > 0 ? (
          <g transform={`translate(540 ${lerp(1500, 1170, sube)}) scale(${0.6 + 0.4 * sube})`}>
            <ellipse cx={0} cy={86} rx={190} ry={26} fill="#000" opacity={0.18} />
            <BolYogur />
          </g>
        ) : null}
        <g transform={`translate(${540 + fuera * 600} ${1258 - fuera * 120}) rotate(${fuera * 24})`}>
          <ellipse cx={0} cy={4} rx={110} ry={18} fill="#000" opacity={0.18 * (1 - fuera)} />
          <VasoYogur tapa={tapa} />
        </g>
        <g transform={`translate(${manoX} ${manoY})`}>
          <path d="M60 -40 L520 -90 L540 80 L60 60 Z" fill={K.camiseta} stroke={K.linea} strokeWidth={9} strokeLinejoin="round" />
          <path d="M-60 -50 C-30 -80 50 -70 70 -40 L70 60 C40 80 -40 80 -70 50 C-90 20 -80 -20 -60 -50 Z" fill={K.piel} stroke={K.linea} strokeWidth={9} strokeLinejoin="round" />
          <path d="M-60 -10 L-110 -4 M-62 20 L-112 28" stroke={K.linea} strokeWidth={30} strokeLinecap="round" />
          <path d="M-60 -10 L-110 -4 M-62 20 L-112 28" stroke={K.piel} strokeWidth={18} strokeLinecap="round" />
        </g>
        {flecha > 0 ? (
          <g transform={`translate(540 1060) rotate(${flecha * 200})`} opacity={1 - prog(t, tVerd + 0.1, d)}>
            <path d="M-230 0 A230 230 0 0 1 120 -196" stroke={K.menta} strokeWidth={16} fill="none" strokeLinecap="round" />
            <path d="M120 -196 L80 -220 M120 -196 L104 -150" stroke={K.menta} strokeWidth={16} strokeLinecap="round" />
            <path d="M230 0 A230 230 0 0 1 -120 196" stroke={K.menta} strokeWidth={16} fill="none" strokeLinecap="round" />
            <path d="M-120 196 L-80 220 M-120 196 L-104 150" stroke={K.menta} strokeWidth={16} strokeLinecap="round" />
          </g>
        ) : null}
        <Destello x={540} y={1120} k={prog(t, tVer - 0.05, tVer + 0.4)} col={K.ambar} />
        <Chip x={540} y={1440} texto="1 CAMBIO" k={prog(t, tVerd - 0.15, tVerd + 0.1)} color={K.menta} s={1.35} />
      </Cam>
      <Vineta />
    </>
  );
};

// Producto del súper con cara y brazos que hacen señas
const COLP = ['#FF6B4A', '#F7B733', '#4A7BD0', '#E86A92', '#7C5CC4', '#3FB27F'];
const Producto: React.FC<{x: number; y: number; s: number; i: number; t: number; brazos?: boolean}> = ({x, y, s, i, t, brazos = false}) => {
  const col = COLP[i % 6], tipo = i % 3;
  const saluda = Math.sin(t * 9 + i) * 18;
  return (
    <g transform={`translate(${x} ${y}) scale(${s}) rotate(${Math.sin(t * 5 + i) * 4})`}>
      {brazos ? (
        <g>
          <path d={`M-40 -60 L-78 ${-108 + saluda}`} stroke={K.linea} strokeWidth={9} strokeLinecap="round" />
          <path d={`M40 -60 L78 ${-108 - saluda}`} stroke={K.linea} strokeWidth={9} strokeLinecap="round" />
          <circle cx={-78} cy={-108 + saluda} r={11} fill="#fff" stroke={K.linea} strokeWidth={5} /><circle cx={78} cy={-108 - saluda} r={11} fill="#fff" stroke={K.linea} strokeWidth={5} />
        </g>
      ) : null}
      {tipo === 0 ? <rect x={-42} y={-124} width={84} height={124} rx={6} fill={col} stroke={K.linea} strokeWidth={6} /> : tipo === 1 ? (
        <path d="M-44 -100 L-34 -112 L-24 -100 L-14 -112 L-4 -100 L6 -112 L16 -100 L26 -112 L36 -100 L44 -100 C52 -70 52 -30 44 0 L-44 0 C-52 -30 -52 -70 -44 -100 Z" fill={col} stroke={K.linea} strokeWidth={6} strokeLinejoin="round" />
      ) : (
        <path d="M-22 -124 L22 -124 L22 -102 C44 -92 44 -64 44 -44 L44 0 L-44 0 L-44 -44 C-44 -64 -44 -92 -22 -102 Z" fill={col} stroke={K.linea} strokeWidth={6} strokeLinejoin="round" />
      )}
      <rect x={-32} y={-78} width={64} height={30} rx={8} fill="#fff" opacity={0.9} />
      {brazos ? (
        <g><circle cx={-12} cy={-63} r={5} fill={K.linea} /><circle cx={12} cy={-63} r={5} fill={K.linea} /><path d="M-10 -36 Q0 -26 10 -36" stroke={K.linea} strokeWidth={5} fill="none" strokeLinecap="round" /></g>
      ) : <rect x={-24} y={-68} width={48} height={10} rx={5} fill={K.linea} opacity={0.3} />}
    </g>
  );
};

// 10 · Problema: el pasillo del súper visto desde el carrito; los envases hacen señas y al fondo, la puerta de casa
const EscSuper: React.FC<E> = ({t, d, c}) => {
  const tSup = c('súper'), tDec = c('decides'), tEnt = c('entra'), tCasa = c('casa');
  const X = (u: number) => lerp(-90, 430, u);
  const Yt = (u: number) => lerp(170, 640, u), Yb = (u: number) => lerp(1750, 980, u);
  const Y = (u: number, h: number) => lerp(Yt(u), Yb(u), h);
  const NIV = [0.2, 0.42, 0.64, 0.86];
  const US = [0, 0.2, 0.36, 0.5, 0.61, 0.7, 0.78, 0.85, 0.91];
  const avanza = lerp(1, 1.1, ease(prog(t, 0, tDec))) * lerp(1, 1.55, easeIn(prog(t, tEnt - 0.2, d)));
  const abre = ease(prog(t, tCasa - 0.25, tCasa + 0.2));
  const bob = Math.sin(t * 9) * 4 * (1 - prog(t, tDec - 0.2, tDec));
  const salta = [0, 1, 2, 3].map((k) => tSup - 0.1 + k * 0.2);
  const lado = (s: 1 | -1) => {
    const xx = (x: number) => (s === 1 ? x : 1080 - x);
    return (
      <g>
        <path d={`M${xx(X(0))} ${Yt(0)} L${xx(X(1))} ${Yt(1)} L${xx(X(1))} ${Yb(1)} L${xx(X(0))} ${Yb(0)} Z`} fill="url(#lbEstante)" stroke={K.linea} strokeWidth={8} strokeLinejoin="round" />
        {NIV.map((h, n) => (
          <g key={n}>
            {US.map((u, k) => { const id = n * 9 + k + (s === 1 ? 0 : 40); const sc = lerp(1.05, 0.3, u); const cerca = u < 0.4 && (id % 3 !== 1); return <Producto key={k} x={xx(X(u) + 70 * sc)} y={Y(u, h) - 4} s={sc} i={id} t={t} brazos={cerca} />; })}
            <path d={`M${xx(X(0))} ${Y(0, h)} L${xx(X(1))} ${Y(1, h)}`} stroke={K.linea} strokeWidth={14} />
            <path d={`M${xx(X(0))} ${Y(0, h)} L${xx(X(1))} ${Y(1, h)}`} stroke="#E6DCC4" strokeWidth={7} />
          </g>
        ))}
      </g>
    );
  };
  return (
    <>
      <LabDefs />
      <Cam z={avanza} fx={540} fy={lerp(960, 880, prog(t, tEnt - 0.2, d))}>
        <rect x={-300} y={-300} width={1680} height={2520} fill="#DDE6DA" />
        <path d={`M-200 0 L1280 0 L650 640 L430 640 Z`} fill="#EEF3EA" />
        {[0.15, 0.4, 0.62].map((u, i) => <path key={i} d={`M${lerp(200, 500, u)} ${lerp(60, 620, u)} L${lerp(880, 580, u)} ${lerp(60, 620, u)}`} stroke="#fff" strokeWidth={lerp(26, 6, u)} opacity={0.9} />)}
        <path d="M-90 1750 L430 980 L650 980 L1170 1750 L1170 2200 L-90 2200 Z" fill="#B9B3A2" />
        {[0.25, 0.5, 0.75].map((u, i) => <path key={i} d={`M${lerp(-90, 430, 0)} ${lerp(1750, 980, u)} L${lerp(1170, 650, 0)} ${lerp(1750, 980, u)}`} stroke="#A39D8C" strokeWidth={4} opacity={0} />)}
        <path d="M540 980 L540 1900" stroke="#CFC9B6" strokeWidth={10} strokeDasharray="40 40" />
        <rect x={430} y={640} width={220} height={340} fill={abre > 0 ? '#FCEFD2' : '#F4EEDD'} stroke={K.linea} strokeWidth={6} />
        <g>
          {abre > 0 ? <path d="M450 845 L540 790 L630 845" stroke={K.ambar} strokeWidth={10} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={abre} /> : null}
          <rect x={495} y={860} width={90} height={120} fill="#FFD98A" />
          {abre > 0 ? <path d="M540 980 L380 1200 L700 1200 Z" fill="#FFD98A" opacity={0.35 * abre} /> : null}
          <rect x={495} y={860} width={90 * (1 - abre * 0.8)} height={120} fill="#9A5B2E" stroke={K.linea} strokeWidth={5} />
          <circle cx={495 + 90 * (1 - abre * 0.8) - 14} cy={922} r={5} fill={K.ambar} />
        </g>
        {lado(1)}
        {lado(-1)}
        {salta.map((t0, k) => {
          const q = prog(t, t0, t0 + 0.45);
          if (q <= 0 || q >= 1) return null;
          const a: P = {x: k % 2 ? 900 : 180, y: k % 2 ? 980 : 1020}, b: P = {x: 540 + (k - 1.5) * 60, y: 1500};
          const pp = lerpP(a, b, q);
          return <Producto key={k} x={pp.x} y={pp.y - Math.sin(q * Math.PI) * 300} s={lerp(0.8, 1.1, q)} i={k * 7 + 2} t={t} brazos />;
        })}
      </Cam>
      <g transform={`translate(0 ${bob})`}>
        <path d="M230 1330 L850 1330 L770 1110 L310 1110 Z" fill="#9FB0B5" opacity={0.35} stroke="#56666D" strokeWidth={10} strokeLinejoin="round" />
        {Array.from({length: 9}, (_, i) => <line key={i} x1={lerp(230, 850, i / 8)} y1={1330} x2={lerp(310, 770, i / 8)} y2={1110} stroke="#56666D" strokeWidth={5} opacity={0.7} />)}
        {[0.33, 0.66].map((u, i) => <line key={i} x1={lerp(230, 310, u)} y1={lerp(1330, 1110, u)} x2={lerp(850, 770, u)} y2={lerp(1330, 1110, u)} stroke="#56666D" strokeWidth={5} opacity={0.7} />)}
        {salta.map((t0, k) => (t >= t0 + 0.45 ? <Producto key={k} x={400 + k * 90} y={1300 - (k % 2) * 40} s={0.9} i={k * 7 + 2} t={t * 0.4} /> : null))}
        <rect x={190} y={1380} width={700} height={44} rx={22} fill={K.camiseta} stroke={K.linea} strokeWidth={8} />
        <path d="M230 1330 L210 1390 M850 1330 L870 1390" stroke="#56666D" strokeWidth={10} />
        <path d="M200 1960 L360 1410" stroke={K.linea} strokeWidth={96} strokeLinecap="round" />
        <path d="M200 1960 L360 1410" stroke={K.camiseta} strokeWidth={80} strokeLinecap="round" />
        <path d="M880 1960 L720 1410" stroke={K.linea} strokeWidth={96} strokeLinecap="round" />
        <path d="M880 1960 L720 1410" stroke={K.camiseta} strokeWidth={80} strokeLinecap="round" />
        {[360, 720].map((x, i) => <g key={i} transform={`translate(${x} 1402) scale(${1 + golpe(t, tDec, 0.35) * 0.1})`}><ellipse rx={62} ry={40} fill={K.piel} stroke={K.linea} strokeWidth={8} /><path d="M-30 -30 L-30 10 M-6 -36 L-6 12 M18 -32 L18 10" stroke={K.pielSombra} strokeWidth={6} strokeLinecap="round" /></g>)}
      </g>
      {t > tEnt - 0.15 ? (
        <g opacity={1}>
          <g transform={`translate(540 540) scale(${back(prog(t, tEnt - 0.15, tEnt + 0.1))})`}>
            <rect x={-230} y={-50} width={460} height={100} rx={50} fill={K.ambar} stroke={K.linea} strokeWidth={8} />
            <Txt x={0} y={18} s={52} c={K.linea}>LO QUE ENTRA</Txt>
          </g>
          <path d={`M540 610 L540 ${lerp(620, 760, ease(prog(t, tEnt, tCasa)))}`} stroke={K.ambar} strokeWidth={14} strokeLinecap="round" />
          <path d={`M510 ${lerp(600, 740, ease(prog(t, tEnt, tCasa)))} L540 ${lerp(630, 770, ease(prog(t, tEnt, tCasa)))} L570 ${lerp(600, 740, ease(prog(t, tEnt, tCasa)))}`} stroke={K.ambar} strokeWidth={14} fill="none" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      ) : null}
      <Vineta />
    </>
  );
};

// Iconos de la lista de la compra (comida real)
const Icono: React.FC<{tipo: number}> = ({tipo}) => {
  if (tipo === 0) return (
    <g><path d="M-30 14 C-44 -10 -20 -38 8 -30 C30 -24 34 0 18 14 C8 22 -20 26 -30 14 Z" fill="#C9803E" stroke={K.linea} strokeWidth={5} /><path d="M14 10 L34 30" stroke="#FDFBF5" strokeWidth={10} strokeLinecap="round" /><circle cx={36} cy={32} r={7} fill="#FDFBF5" stroke={K.linea} strokeWidth={3} /></g>
  );
  if (tipo === 1) return (
    <g><ellipse cx={-14} cy={4} rx={20} ry={26} fill="#FFF6E8" stroke={K.linea} strokeWidth={5} /><ellipse cx={16} cy={8} rx={18} ry={23} fill="#F3DEC0" stroke={K.linea} strokeWidth={5} /></g>
  );
  if (tipo === 2) return (
    <g><path d="M-36 -4 L36 -4 C34 24 18 34 0 34 C-18 34 -34 24 -36 -4 Z" fill="#E6D3B3" stroke={K.linea} strokeWidth={5} strokeLinejoin="round" />{[-20, -6, 8, 22, -13, 1, 15].map((x, i) => <circle key={i} cx={x} cy={i < 4 ? -8 : -16} r={6} fill="#A0632C" stroke={K.linea} strokeWidth={2} />)}</g>
  );
  if (tipo === 3) return (
    <g><circle cx={0} cy={4} r={28} fill="#E8463A" stroke={K.linea} strokeWidth={5} /><path d="M-12 -22 L0 -14 L12 -22 L6 -26 L0 -30 L-6 -26 Z" fill="#5DBB63" stroke={K.linea} strokeWidth={3} strokeLinejoin="round" /><path d="M-14 -4 Q-16 8 -8 16" stroke="#fff" strokeWidth={5} fill="none" strokeLinecap="round" opacity={0.6} /></g>
  );
  if (tipo === 4) return (
    <g><path d="M-26 -28 L26 -28 L20 30 L-20 30 Z" fill="#FFFDF5" stroke={K.linea} strokeWidth={5} strokeLinejoin="round" /><rect x={-28} y={-36} width={56} height={10} rx={4} fill="#9FB0B5" stroke={K.linea} strokeWidth={3} /><rect x={-20} y={-6} width={40} height={14} rx={4} fill={K.menta} /></g>
  );
  return (
    <g><path d="M-34 -10 C-20 26 22 30 38 -4 C26 12 -14 14 -34 -10 Z" fill="#FFD84D" stroke={K.linea} strokeWidth={5} strokeLinejoin="round" /><path d="M-30 -6 C-16 18 20 20 34 -2" stroke="#E0A800" strokeWidth={4} fill="none" /><path d="M36 -6 L42 -14" stroke="#6B4A1E" strokeWidth={6} strokeLinecap="round" /></g>
  );
};

// 11 · Caluru: el móvil sube y la lista de la compra se llena sola de comida real
const EscLista: React.FC<E> = ({t, d, c}) => {
  const tK = c('Caluru'), tLis = c('lista'), tCom = c('comida');
  const sube = easeOut(prog(t, 0, 0.35));
  const ITEMS = ['Pollo', 'Huevos', 'Lentejas', 'Tomates', 'Yogur natural', 'Plátanos'];
  const ti = (i: number) => tLis - 0.15 + i * 0.17;
  return (
    <>
      <LabDefs />
      <Estudio t={t} />
      {Array.from({length: 6}, (_, i) => { const q = (t * 0.25 + rnd(i, 3)) % 1; return <g key={i} transform={`translate(${i % 2 ? 960 : 110} ${1500 - q * 1100}) rotate(${t * 40 + i * 60}) scale(1.2)`} opacity={0.35 * Math.sin(q * Math.PI)}><Icono tipo={i} /></g>; })}
      <g transform={`translate(0 ${(1 - sube) * 1200}) rotate(${(1 - sube) * 8} 540 980)`}>
        <g transform={`translate(540 980) scale(${lerp(1, 1.03, prog(t, 0.35, d))}) translate(-540 -980)`}>
          <rect x={228} y={438} width={624} height={1084} rx={84} fill={K.linea} />
          <rect x={250} y={460} width={580} height={1040} rx={64} fill={K.crema} />
          <path d="M250 640 L250 524 Q250 460 314 460 L766 460 Q830 460 830 524 L830 640 Z" fill={K.camiseta} />
          <g transform="translate(300 556)">
            <path d="M0 20 L0 -12 M0 -12 C0 -36 -24 -40 -30 -36 C-28 -14 -14 -8 0 -12 M0 -20 C2 -44 24 -48 30 -44 C28 -22 14 -14 0 -20" stroke={K.crema} strokeWidth={7} fill="none" strokeLinecap="round" strokeLinejoin="round" />
          </g>
          <Txt x={345} y={578} s={44} c="#fff" a="start">Lista de la compra</Txt>
          <Txt x={345} y={622} s={27} c={K.menta} a="start" w={600}>De tu plan de la semana</Txt>
          {ITEMS.map((nom, i) => {
            const q = easeOut(prog(t, ti(i), ti(i) + 0.22));
            if (q <= 0) return null;
            const y = 668 + i * 118, ok = prog(t, ti(i) + 0.15, ti(i) + 0.3);
            return (
              <g key={i} transform={`translate(${(1 - q) * 640} 0)`}>
                <rect x={276} y={y} width={528} height={100} rx={26} fill="#fff" stroke={K.linea} strokeWidth={5} />
                <g transform={`translate(340 ${y + 52})`}><Icono tipo={i} /></g>
                <Txt x={400} y={y + 64} s={40} c={ok > 0.5 ? '#6B7C72' : K.linea} a="start">{nom}</Txt>
                <g transform={`translate(752 ${y + 50})`}>
                  <rect x={-24} y={-24} width={48} height={48} rx={12} fill={ok > 0.5 ? K.camiseta : '#fff'} stroke={K.linea} strokeWidth={5} />
                  {ok > 0 ? <path d="M-12 0 L-3 10 L14 -10" stroke="#fff" strokeWidth={7} fill="none" strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - ok} /> : null}
                </g>
              </g>
            );
          })}
          {t > tCom - 0.1 ? (
            <g transform={`translate(540 1430) rotate(-6) scale(${back(prog(t, tCom - 0.1, tCom + 0.15)) * (1 + golpe(t, tCom + 0.15, 0.25) * 0.1)})`}>
              <rect x={-230} y={-46} width={460} height={92} rx={20} fill={K.menta} stroke={K.linea} strokeWidth={8} />
              <Txt x={0} y={18} s={50} c={K.linea}>COMIDA REAL ✓</Txt>
            </g>
          ) : null}
        </g>
      </g>
      <Chip x={540} y={455} texto="CALURU" k={prog(t, tK - 0.1, tK + 0.15) * (1 - prog(t, tLis + 0.2, tLis + 0.4))} color={K.ambar} />
      <Vineta />
    </>
  );
};

// 12 · CTA: Calu escribe «APP» en un comentario; por la ventanilla llega Caluru en una bandeja; vuelve al primer plano
const EscFinal: React.FC<E> = ({t, d, c, f}) => {
  const tIph = c('iPhone'), tCom = c('comenta'), tApp = c('APP'), tEnv = c('envío');
  const letras = t < tApp ? 0 : Math.min(3, 1 + Math.floor((t - tApp) / 0.09));
  const abre = ease(prog(t, tEnv - 0.45, tEnv - 0.2));
  const sale = easeOut(prog(t, tEnv - 0.25, tEnv + 0.05));
  const vuela = ease(prog(t, tEnv + 0.05, tEnv + 0.3));
  const bucle = prog(t, d - 0.36, d - 0.18);
  const tt = t - d;
  return (
    <>
      <LabDefs />
      <Cam z={lerp(1.12, 1, easeOut(prog(t, 0, 0.3))) * lerp(1, 1.05, prog(t, 0.3, d))} fx={540} fy={960}>
        <rect x={-300} y={-300} width={1680} height={2520} fill="url(#lbCuarto)" />
        <path d="M430 300 L300 900 L780 900 L650 300 Z" fill="#FFF6D0" opacity={0.35} />
        <rect x={-300} y={1500} width={1680} height={700} fill="#8DBBA8" stroke={K.linea} strokeWidth={8} />
        <g transform="translate(820 1060)">
          <rect x={-140} y={-130} width={280} height={260} rx={10} fill="#1E3A35" stroke={K.linea} strokeWidth={9} />
          <rect x={-140} y={-130} width={280} height={260 * (1 - abre)} fill="#9FB0B5" stroke={K.linea} strokeWidth={7} />
          <g transform={`translate(0 ${-130 * abre}) rotate(${abre * 360})`} opacity={1 - abre * 0.6}>
            <circle r={44} fill="#DDE5E8" stroke={K.linea} strokeWidth={7} /><path d="M-44 0 L44 0 M0 -44 L0 44" stroke={K.linea} strokeWidth={7} />
          </g>
        </g>
        <rect x={500} y={1190} width={500} height={30} rx={8} fill={K.crema} stroke={K.linea} strokeWidth={6} />
        {sale > 0 && vuela < 1 ? (
          <g transform={`translate(${lerp(880, 700, sale)} ${1160}) scale(0.45)`}>
            <BaseBandeja />
            <g transform="translate(0 -60)">
              <rect x={-150} y={-90} width={300} height={170} rx={36} fill={K.camiseta} stroke={K.linea} strokeWidth={9} />
              <Txt x={0} y={20} s={60} c="#fff">Caluru</Txt>
            </g>
          </g>
        ) : null}
        <g transform="translate(300 1640) scale(0.98)">
          <CaluCuerpo frame={f} manoD={{x: 150, y: -640 - golpe(t, tApp, 0.3) * 30}} manoI={{x: 40, y: -600}} boca={t > tEnv + 0.2 ? 'feliz' : 'sonrisa'} cejas={0.5} mira={t > tEnv - 0.3 ? {x: 1, y: 0.3} : {x: 0.6, y: 0.8}} salto={golpe(t, tEnv + 0.3, 0.3) * 40}
            enManoD={<g transform="rotate(-12)"><rect x={-50} y={-140} width={100} height={190} rx={20} fill={K.linea} /><rect x={-41} y={-130} width={82} height={170} rx={13} fill={K.crema} /><rect x={-32} y={-114} width={64} height={30} rx={8} fill={K.camiseta} /><rect x={-32} y={-72} width={64} height={14} rx={7} fill="#C9C2AE" /><rect x={-32} y={-48} width={44} height={14} rx={7} fill="#C9C2AE" /><rect x={-32} y={8} width={64} height={22} rx={8} fill={K.ambar} /></g>} />
        </g>
        <g transform={`translate(540 560) scale(${back(prog(t, tCom - 0.25, tCom))})`}>
          <rect x={-420} y={-100} width={840} height={200} rx={36} fill="#fff" stroke={K.linea} strokeWidth={9} />
          <circle cx={-330} cy={0} r={50} fill={K.camiseta} stroke={K.linea} strokeWidth={7} />
          <circle cx={-330} cy={-12} r={17} fill={K.crema} /><path d="M-360 30 Q-330 -4 -300 30" fill={K.crema} />
          <rect x={-260} y={-60} width={560} height={120} rx={60} fill="#F1F3F0" stroke="#C9CFC9" strokeWidth={5} />
          {letras === 0 ? <Txt x={-230} y={14} s={38} c="#9AA39C" a="start" w={600}>Añade un comentario…</Txt> : <Txt x={-226} y={42} s={110} c={K.camisetaOsc} a="start" ls={8}>{'APP'.slice(0, letras)}</Txt>}
          {letras > 0 && Math.floor(t * 4) % 2 === 0 && t < tEnv - 0.2 ? <rect x={-226 + letras * 84 + 6} y={-46} width={9} height={94} rx={4} fill={K.linea} /> : null}
          <g transform={`translate(360 0) scale(${1 + golpe(t, tEnv - 0.2, 0.3) * 0.3})`}>
            <circle r={44} fill={letras > 0 ? K.ambar : '#DCDCD4'} stroke={K.linea} strokeWidth={6} />
            <path d="M-16 -18 L22 0 L-16 18 L-8 0 Z" fill={K.linea} />
          </g>
        </g>
        {vuela > 0 ? (
          <g transform={`translate(${lerp(700, 685, vuela)} ${lerp(1130, 835, vuela)}) scale(${lerp(0.45, 1, back(vuela)) * (1 + golpe(t, tEnv + 0.3, 0.25) * 0.08)}) rotate(${(1 - vuela) * -12})`}>
            <rect x={-250} y={-100} width={500} height={200} rx={48} fill={K.camiseta} stroke={K.linea} strokeWidth={10} />
            <rect x={-220} y={-70} width={140} height={140} rx={34} fill={K.crema} stroke={K.linea} strokeWidth={7} />
            <path d="M-150 38 L-150 -6 M-150 -6 C-150 -40 -184 -44 -190 -40 C-188 -14 -166 -2 -150 -6 M-150 -16 C-148 -46 -118 -52 -110 -48 C-112 -24 -132 -12 -150 -16" stroke={K.camisetaOsc} strokeWidth={10} fill="none" strokeLinecap="round" strokeLinejoin="round" />
            <Txt x={-56} y={-4} s={64} c="#fff" a="start">Caluru</Txt>
            <Txt x={-56} y={50} s={32} c={K.crema} a="start" w={600}>enlace enviado ✓</Txt>
          </g>
        ) : null}
        <Chip x={770} y={1430} texto="SOLO iPHONE" k={prog(t, tIph - 0.1, tIph + 0.15) * (1 - prog(t, tEnv - 0.3, tEnv))} color={K.crema} />
      </Cam>
      <Vineta />
      {bucle > 0 ? (
        <g opacity={bucle}>
          <Cam z={5.6} fx={462} fy={1082}>
            <MundoLab t={tt} />
          </Cam>
          <Vineta />
        </g>
      ) : null}
    </>
  );
};

// Qué frases cubre cada escena (índices desde 0, ambos incluidos)
export const tramos: Tramo[] = [
  {de: 0, a: 0, C: EscLaboratorio}, {de: 1, a: 1, C: EscCampanas}, {de: 2, a: 2, C: EscDestapa}, {de: 3, a: 3, C: EscBalanza},
  {de: 4, a: 4, C: EscComer}, {de: 5, a: 6, C: EscBascula}, {de: 7, a: 7, C: EscVoluntad}, {de: 8, a: 8, C: EscEnvia},
  {de: 9, a: 9, C: EscCambio}, {de: 10, a: 10, C: EscSuper}, {de: 11, a: 11, C: EscLista}, {de: 12, a: 12, C: EscFinal},
];
