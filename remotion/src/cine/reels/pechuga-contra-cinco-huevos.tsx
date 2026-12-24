import React from 'react';
import {Cam, Txt, Fuente, back, clamp, ease, easeIn, easeOut, golpe, lerp, prog, rnd, E, P, Tramo} from '../base';
import {LuzDefs, Vol, G, Sombra, Vaho, Vin, Cara, Boca, Rot, blob} from '../luz';
import {Movil, PantallaMacros, TarjetaCaluru} from '../kit';

// Reel 2026-12-23-j · «Pechuga contra cinco huevos». Paleta: madera cálida, azul proteína, amarillo grasa, naranja calorías, verde Caluru.

const MisDefs: React.FC = () => (
  <defs>
    <Vol id="phVPech" b={16} s="#A2602E" so={0.5} lo={0.55} e={0.4} ex={30} tex={['0.035', 2.2]} />
    <Vol id="phVHuevo" b={16} s="#8C7A5E" so={0.42} lo={0.6} e={0.75} ex={40} />
    <Vol id="phVMet" b={10} s="#22323C" so={0.5} lo={0.5} e={0.6} ex={40} />
    <Vol id="phVPer" b={14} s="#5A2E1A" so={0.45} lo={0.4} e={0.35} ex={30} />
    <G id="phPech" cx="40%" cy="32%" r="80%" c={[[0, '#FFEBD6'], [0.5, '#F3C9A0'], [0.85, '#DFA06A'], [1, '#C4834E']]} />
    <G id="phInt" cx="45%" cy="45%" r="65%" c={[[0, '#FFE9DA'], [0.7, '#F7CDB4'], [1, '#E4A486']]} />
    <G id="phClara" cx="38%" cy="30%" r="80%" c={[[0, '#FFFFFF'], [0.6, '#F7F2E6'], [1, '#D9CDB2']]} />
    <G id="phYema" cx="40%" cy="35%" r="70%" c={[[0, '#FFE58A'], [0.6, '#F9BC2E'], [1, '#DC8A12']]} />
    <G id="phProt" cx="36%" cy="30%" r="75%" c={[[0, '#E2F4FF'], [0.4, '#6FBEFF'], [1, '#1F5BB8']]} />
    <G id="phKcal" cx="36%" cy="30%" r="75%" c={[[0, '#FFE3C0'], [0.5, '#FF9A3C'], [1, '#D2561A']]} />
    <G id="phGr" cx="35%" cy="28%" r="80%" c={[[0, '#FFF7CF'], [0.5, '#FBD873'], [1, '#D99A2B']]} />
    <G id="phLamp" cx="50%" cy="50%" r="50%" c={[[0, '#FFE2A8', 0.6], [0.6, '#FFC870', 0.22], [1, '#FFC870', 0]]} />
    <G id="phFrio" cx="50%" cy="50%" r="50%" c={[[0, '#CFF2FF', 0.55], [0.6, '#8FD8FF', 0.18], [1, '#8FD8FF', 0]]} />
    <G id="phHalo" cx="50%" cy="50%" r="50%" c={[[0, '#FFF4D6', 0.75], [1, '#FFF4D6', 0]]} />
    <G id="phHaloV" cx="50%" cy="50%" r="50%" c={[[0, '#C9FFE0', 0.7], [1, '#C9FFE0', 0]]} />
    <G id="phAzul" cx="50%" cy="38%" r="85%" c={[[0, '#2B7A90'], [0.55, '#134456'], [1, '#071C26']]} />
    <G id="phNoche" cx="30%" cy="25%" r="95%" c={[[0, '#3A5A86'], [0.5, '#1B2E52'], [1, '#0A1328']]} />
    <G id="phVerde" cx="50%" cy="40%" r="85%" c={[[0, '#5ED39A'], [0.55, '#22895B'], [1, '#0B3A26']]} />
    <G id="phRing" cx="50%" cy="30%" r="80%" c={[[0, '#3B2A6E'], [0.55, '#1A1238'], [1, '#08061A']]} />
    <G id="phFoco" cx="50%" cy="50%" r="50%" c={[[0, '#FFF6D8', 0.8], [0.7, '#FFE8A8', 0.25], [1, '#FFE8A8', 0]]} />
    <G id="phAmbar" cx="50%" cy="40%" r="85%" c={[[0, '#C8622A'], [0.55, '#6E2A16'], [1, '#2A0C08']]} />
    <G id="phPiel" cx="40%" cy="32%" r="78%" c={[[0, '#FFD9BA'], [0.6, '#EDB48A'], [1, '#C98557']]} />
    <linearGradient id="phMad" x1="0" y1="0" x2="1" y2="0.15"><stop offset="0" stopColor="#C98A4E" /><stop offset="0.5" stopColor="#A8662F" /><stop offset="1" stopColor="#87491F" /></linearGradient>
    <linearGradient id="phMadV" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#D79A5C" /><stop offset="1" stopColor="#8A4E22" /></linearGradient>
    <linearGradient id="phVidrio" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#fff" stopOpacity="0.28" /><stop offset="0.25" stopColor="#fff" stopOpacity="0.06" /><stop offset="0.8" stopColor="#fff" stopOpacity="0.04" /><stop offset="1" stopColor="#fff" stopOpacity="0.22" /></linearGradient>
    <linearGradient id="phMetal" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#FBFDFE" /><stop offset="0.6" stopColor="#D3DCE1" /><stop offset="1" stopColor="#9EABB3" /></linearGradient>
    <linearGradient id="phLiq" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFE680" /><stop offset="1" stopColor="#F0A524" /></linearGradient>
    <linearGradient id="phMantel" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#24707F" /><stop offset="1" stopColor="#164A57" /></linearGradient>
    <linearGradient id="phSuelo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2A2230" /><stop offset="1" stopColor="#100C14" /></linearGradient>
  </defs>
);

// ═════════════════════════ PIEZAS ═════════════════════════
const PECH = 'M-180 10 C-190 -88 -64 -130 36 -122 C140 -114 192 -52 182 18 C172 88 64 112 -40 102 C-128 94 -174 70 -180 10 Z';
type Brazos = 'cruz' | 'arriba' | 'lado' | 'ok' | 'nada';
const brazoPech = (t: number, b: Brazos): [P, P, P, P] => {
  const w = Math.sin(t * 5) * 8;
  if (b === 'cruz') return [{x: -150, y: 30}, {x: 60, y: 78}, {x: 150, y: 30}, {x: -60, y: 78}];
  if (b === 'arriba') return [{x: -150, y: -10}, {x: -235, y: -175 + w}, {x: 150, y: -10}, {x: 235, y: -175 - w}];
  if (b === 'ok') return [{x: -160, y: 20}, {x: -225, y: 80}, {x: 160, y: 0}, {x: 250, y: -95}];
  return [{x: -160, y: 20}, {x: -230, y: 78 + w}, {x: 160, y: 20}, {x: 230, y: 78 - w}];
};
const Pechuga: React.FC<{t: number; x: number; y: number; s?: number; r?: number; boca?: Boca; mx?: number; my?: number; brazos?: Brazos; sq?: number; sudor?: number; corte?: number; bol?: number; id?: string; cinturon?: boolean}> = ({t, x, y, s = 1, r = 0, boca = 'feliz', mx = 0, my = 0, brazos = 'lado', sq = 0, sudor = 0, corte = 0, bol = 0, id = 'a', cinturon = false}) => {
  const [a1, m1, a2, m2] = brazoPech(t, brazos);
  const bz = (a: P, m: P, k: number) => <g key={k}><path d={`M${a.x} ${a.y} Q${(a.x + m.x) / 2} ${(a.y + m.y) / 2 + 26} ${m.x} ${m.y}`} stroke="#DDA470" strokeWidth={20} fill="none" strokeLinecap="round" /><circle cx={m.x} cy={m.y} r={17} fill="#F2C595" />{brazos === 'ok' && k === 1 ? <rect x={m.x - 6} y={m.y - 44} width={13} height={34} rx={6} fill="#F2C595" /> : null}</g>;
  const delante = brazos === 'cruz';
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s * (1 + sq * 0.12)} ${s * (1 - sq * 0.12)})`}>
      {!delante && brazos !== 'nada' ? [bz(a1, m1, 0), bz(a2, m2, 1)] : null}
      <g filter="url(#phVPech)">
        <path d={PECH} fill="url(#phPech)" />
        {[[-122, -60, -74, 62], [-42, -98, 6, 84], [48, -104, 96, 66]].map(([a, b, c2, d], i) => <path key={i} d={`M${a} ${b} L${c2} ${d}`} stroke="#B36A34" strokeWidth={15} strokeLinecap="round" opacity={0.5} />)}
        {[0, 1, 2, 3].map((i) => <path key={`f${i}`} d={`M${-150 + i * 18} ${-30 + i * 26} Q0 ${-70 + i * 30} ${150 - i * 14} ${-20 + i * 22}`} stroke="#FFF1DE" strokeWidth={4} fill="none" opacity={0.45} />)}
      </g>
      {corte > 0 ? (
        <g opacity={clamp(corte)}>
          <clipPath id={`phPc${id}`}><path d={PECH} transform="scale(0.9)" /></clipPath>
          <g clipPath={`url(#phPc${id})`}>
            <rect x={-200} y={-140} width={400} height={260} fill="url(#phInt)" />
            {Array.from({length: 9}, (_, i) => <path key={i} d={`M-200 ${-110 + i * 26} Q-60 ${-130 + i * 26 + Math.sin(t * 2 + i) * 6} 60 ${-104 + i * 26} T220 ${-112 + i * 26}`} stroke="#E79A84" strokeWidth={9} fill="none" opacity={0.7} />)}
            {Array.from({length: 14}, (_, i) => i < bol ? <Bolita key={i} t={t} f={i * 0.37} x={-130 + (i % 7) * 44 + (Math.floor(i / 7) % 2) * 20} y={-60 + Math.floor(i / 7) * 64 + Math.sin(t * 3 + i) * 4} s={0.85} /> : null)}
          </g>
        </g>
      ) : null}
      {cinturon ? <g><path d="M-178 40 Q0 92 180 34 L176 70 Q0 128 -172 76 Z" fill="#E2B23A" /><ellipse cx={0} cy={86} rx={56} ry={36} fill="#FFE07A" stroke="#B4801A" strokeWidth={6} /><circle cx={0} cy={86} r={16} fill="#E04A3A" /></g> : null}
      <Cara t={t} x={8} y={-34} s={0.6} mx={mx} my={my} boca={boca} sep={70} />
      {delante ? [bz(a1, m1, 0), bz(a2, m2, 1)] : null}
      {sudor > 0 ? <path d="M0 -24 C8 -10 14 0 14 9 C14 19 7 24 0 24 C-7 24 -14 19 -14 9 C-14 0 -8 -10 0 -24 Z" transform={`translate(${118} ${-90 + ((t * 1.3) % 1) * 40}) scale(1.2)`} fill="#AEE6FF" opacity={sudor} /> : null}
    </g>
  );
};

const HUE = 'M0 -200 C56 -200 82 -112 82 -62 C82 -16 46 0 0 0 C-46 0 -82 -16 -82 -62 C-82 -112 -56 -200 0 -200 Z';
type ManoH = 'nada' | 'lado' | 'boca' | 'saluda';
const Huevo: React.FC<{t: number; x: number; y: number; s?: number; r?: number; boca?: Boca; mx?: number; my?: number; mitad?: boolean; sq?: number; sudor?: number; mano?: ManoH; guino?: boolean; f?: number}> = ({t, x, y, s = 1, r = 0, boca = 'feliz', mx = 0, my = 0, mitad = false, sq = 0, sudor = 0, mano = 'nada', guino = false, f = 0}) => {
  const w = Math.sin(t * 9 + f) * 22;
  const brazo = (a: P, m: P, k: number) => <g key={k}><path d={`M${a.x} ${a.y} Q${(a.x + m.x) / 2} ${(a.y + m.y) / 2 + 14} ${m.x} ${m.y}`} stroke="#E9E0CC" strokeWidth={13} fill="none" strokeLinecap="round" /><circle cx={m.x} cy={m.y} r={12} fill="#FBF6EA" /></g>;
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s * (1 + sq * 0.14)} ${s * (1 - sq * 0.14)})`}>
      {mano !== 'nada' ? brazo({x: -78, y: -60}, {x: -112, y: -22 + Math.sin(t * 4 + f) * 6}, 0) : null}
      {mano === 'lado' ? brazo({x: 78, y: -60}, {x: 112, y: -22 + Math.cos(t * 4 + f) * 6}, 1) : null}
      {mano === 'saluda' ? brazo({x: 78, y: -70}, {x: 128 + w * 0.6, y: -150}, 1) : null}
      <g filter="url(#phVHuevo)">
        <path d={HUE} fill="url(#phClara)" />
        {mitad ? <ellipse cx={0} cy={-64} rx={52} ry={48} fill="url(#phYema)" /> : null}
      </g>
      {mitad ? <ellipse cx={-16} cy={-84} rx={16} ry={9} fill="#FFF6C8" opacity={0.7} /> : <ellipse cx={-34} cy={-150} rx={14} ry={26} fill="#fff" opacity={0.8} transform="rotate(20 -34 -150)" />}
      <Cara t={t + f} x={0} y={mitad ? -112 : -100} s={0.38} mx={mx} my={my} boca={boca} sep={68} />
      {guino ? <g><circle cx={26} cy={mitad ? -112 : -100} r={18} fill={mitad ? '#FBF3DE' : '#FBF7EE'} /><path d={`M12 ${mitad ? -110 : -98} Q26 ${mitad ? -100 : -88} 40 ${mitad ? -110 : -98}`} stroke="#1C100B" strokeWidth={5} fill="none" strokeLinecap="round" /></g> : null}
      {mano === 'boca' ? brazo({x: 78, y: -60}, {x: 6, y: -70}, 1) : null}
      {sudor > 0 ? <path d="M0 -24 C8 -10 14 0 14 9 C14 19 7 24 0 24 C-7 24 -14 19 -14 9 C-14 0 -8 -10 0 -24 Z" transform={`translate(${58} ${-150 + ((t * 1.4 + f) % 1) * 30})`} fill="#AEE6FF" opacity={sudor} /> : null}
    </g>
  );
};

// Proteína: bolita azul con carita
const Bolita: React.FC<{t: number; x: number; y: number; s?: number; f?: number; mx?: number; boca?: Boca}> = ({t, x, y, s = 1, f = 0, mx = 0, boca = 'feliz'}) => (
  <g transform={`translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${s})`}>
    <circle r={22} fill="url(#phProt)" />
    <circle cx={-8} cy={-10} r={5} fill="#fff" opacity={0.75} />
    <Cara t={t + f} y={-5} s={0.15} sep={62} mx={mx} boca={boca} />
  </g>
);
// Grasa: gotita amarilla con carita
const GOTA = 'M0 -34 C12 -14 24 -2 24 12 C24 28 13 36 0 36 C-13 36 -24 28 -24 12 C-24 -2 -12 -14 0 -34 Z';
const Gota: React.FC<{t: number; x: number; y: number; s?: number; f?: number; boca?: Boca; o?: number}> = ({t, x, y, s = 1, f = 0, boca = 'feliz', o = 1}) => (
  <g transform={`translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${s})`} opacity={o}>
    <path d={GOTA} fill="url(#phGr)" stroke="#C98A1E" strokeWidth={2} />
    <ellipse cx={-9} cy={0} rx={5} ry={9} fill="#fff" opacity={0.7} />
    <Cara t={t + f} y={10} s={0.14} sep={62} boca={boca} />
  </g>
);
const LLAMA = 'M0 -60 C20 -36 44 -18 40 14 C36 44 16 58 0 58 C-22 58 -42 42 -40 14 C-38 -6 -22 -14 -18 -34 C-8 -22 -4 -12 0 -60 Z';
const Llama: React.FC<{x: number; y: number; s?: number; t: number}> = ({x, y, s = 1, t}) => (
  <g transform={`translate(${x} ${y}) scale(${s}) skewX(${Math.sin(t * 7) * 4})`}>
    <path d={LLAMA} fill="url(#phKcal)" />
    <path d="M0 -6 C10 8 18 18 16 32 C14 44 6 50 0 50 C-8 50 -16 44 -16 32 C-16 20 -6 14 0 -6 Z" fill="#FFE27A" />
  </g>
);

// Báscula de cocina vista de lado: y = plato de arriba; ang = aguja
const BasculaLado: React.FC<{x: number; y: number; s?: number; ang: number; txt?: string; color?: string}> = ({x, y, s = 1, ang, txt, color = '#E04A3A'}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <Sombra x={0} y={250} rx={230} ry={30} />
    <g filter="url(#phVMet)">
      <path d="M-150 30 L150 30 L176 240 L-176 240 Z" fill={color} />
      <rect x={-190} y={226} width={380} height={30} rx={14} fill="#7A2A20" />
      <rect x={-40} y={6} width={80} height={30} fill="#B9C4CA" />
      <ellipse cx={0} cy={0} rx={210} ry={30} fill="url(#phMetal)" />
    </g>
    <circle cx={0} cy={135} r={84} fill="#FFFDF4" stroke="#3A2A24" strokeWidth={8} />
    {Array.from({length: 11}, (_, i) => { const a = (-120 + i * 24) * Math.PI / 180; return <line key={i} x1={Math.sin(a) * 62} y1={135 - Math.cos(a) * 62} x2={Math.sin(a) * 74} y2={135 - Math.cos(a) * 74} stroke="#3A2A24" strokeWidth={i % 5 ? 4 : 7} />; })}
    <g transform={`translate(0 135) rotate(${ang})`}><path d="M-5 10 L0 -66 L5 10 Z" fill="#D62A1A" /><circle r={10} fill="#3A2A24" /></g>
    {txt ? <Txt x={0} y={192} s={30} c="#3A2A24">{txt}</Txt> : null}
    <path d="M-130 50 L-150 220" stroke="#fff" strokeWidth={10} opacity={0.25} strokeLinecap="round" />
  </g>
);
// Báscula vista desde arriba (plato cuadrado y pantalla)
const BasculaArriba: React.FC<{x: number; y: number; txt: string; brillo?: number}> = ({x, y, txt, brillo = 0}) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-222} y={-212} width={444} height={480} rx={50} fill="#000" opacity={0.3} transform="translate(16 22)" />
    <g filter="url(#phVMet)">
      <rect x={-222} y={-222} width={444} height={480} rx={50} fill="url(#phMetal)" />
      <rect x={-196} y={-196} width={392} height={370} rx={36} fill="#EEF3F5" />
    </g>
    <rect x={-120} y={186} width={240} height={58} rx={14} fill="#16302A" />
    <Txt x={0} y={229} s={40} c={brillo > 0 ? '#9CFFC8' : '#7CF0C0'}>{txt}</Txt>
  </g>
);

// Vaso medidor lleno de bolitas de proteína (n = cuántas)
const VasoBolitas: React.FC<{t: number; x: number; y: number; n: number; cols?: number; marcas?: [string, number][]; s?: number}> = ({t, x, y, n, cols = 5, marcas = [], s = 1}) => {
  const dx = 46, dy = 40, w = cols * dx + 44, rows = 8, h = rows * dy + 70;
  const yRow = (q: number) => -34 - Math.max(0, Math.ceil(q / cols) - 1) * dy;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <Sombra x={0} y={6} rx={w * 0.6} ry={18} />
      <rect x={-w / 2} y={-h} width={w} height={h} rx={24} fill="#DFF3FF" opacity={0.1} />
      {Array.from({length: Math.floor(n)}, (_, i) => {
        const row = Math.floor(i / cols), col = i % cols;
        return <Bolita key={i} t={t} f={i * 0.29} x={-((cols - 1) / 2) * dx + col * dx + (row % 2 ? 6 : -6)} y={-30 - row * dy + Math.sin(t * 4 + i) * 1.5} s={0.95} />;
      })}
      <rect x={-w / 2} y={-h} width={w} height={h} rx={24} fill="url(#phVidrio)" stroke="#E8F6FF" strokeWidth={6} strokeOpacity={0.8} />
      <ellipse cx={0} cy={-h} rx={w / 2} ry={14} fill="none" stroke="#E8F6FF" strokeWidth={5} opacity={0.7} />
      {marcas.map(([v, q], i) => <g key={i}><line x1={-w / 2} x2={-w / 2 + 34} y1={yRow(q) - dy / 2} y2={yRow(q) - dy / 2} stroke="#E8F6FF" strokeWidth={5} /><Txt x={-w / 2 - 14} y={yRow(q) - dy / 2 + 14} s={42} a="end" c="#E8F6FF">{v}</Txt></g>)}
    </g>
  );
};
// Vaso medidor de grasa: líquido amarillo con gotitas en la superficie (nivel 0..1)
const VasoGrasa: React.FC<{t: number; x: number; y: number; w: number; h: number; nivel: number; marcas?: [string, number][]; gotas?: number; agita?: number}> = ({t, x, y, w, h, nivel, marcas = [], gotas = 0, agita = 0}) => {
  const top = -18 - (h - 36) * clamp(nivel);
  const ola = Array.from({length: 13}, (_, i) => { const xx = -w / 2 + 8 + ((w - 16) * i) / 12; return `${i ? 'L' : 'M'}${xx.toFixed(1)} ${(top + Math.sin(t * 6 + i * 0.9) * (3 + agita * 8)).toFixed(1)}`; }).join(' ');
  return (
    <g transform={`translate(${x} ${y})`}>
      <Sombra x={0} y={6} rx={w * 0.6} ry={18} />
      <rect x={-w / 2} y={-h} width={w} height={h} rx={24} fill="#FFF6D8" opacity={0.08} />
      {nivel > 0.005 ? <path d={`${ola} L${w / 2 - 8} -10 Q${w / 2 - 8} -8 ${w / 2 - 24} -8 L${-w / 2 + 24} -8 Q${-w / 2 + 8} -8 ${-w / 2 + 8} -10 Z`} fill="url(#phLiq)" opacity={0.95} /> : null}
      {Array.from({length: gotas}, (_, i) => <Gota key={i} t={t} f={i * 0.4} x={-w / 2 + 40 + ((i * 53) % (w - 80))} y={top - 12 + Math.sin(t * 5 + i) * 4} s={0.8} />)}
      <rect x={-w / 2} y={-h} width={w} height={h} rx={24} fill="url(#phVidrio)" stroke="#FFF3D0" strokeWidth={6} strokeOpacity={0.85} />
      {marcas.map(([v, q], i) => { const yy = -18 - (h - 36) * q; return <g key={i}><line x1={w / 2 - 36} x2={w / 2} y1={yy} y2={yy} stroke="#FFF3D0" strokeWidth={5} /><Txt x={w / 2 + 14} y={yy + 14} s={42} a="start" c="#FFF3D0">{v}</Txt></g>; })}
    </g>
  );
};

const Plato: React.FC<{x: number; y: number; r?: number}> = ({x, y, r = 230}) => (
  <g transform={`translate(${x} ${y})`}>
    <circle r={r} fill="#000" opacity={0.3} transform="translate(14 20)" />
    <circle r={r} fill="#F4F1EA" />
    <circle r={r * 0.74} fill="#FFFFFF" stroke="#E2DCCF" strokeWidth={5} />
    <path d={`M${-r * 0.8} ${-r * 0.3} A${r * 0.86} ${r * 0.86} 0 0 1 ${-r * 0.2} ${-r * 0.84}`} stroke="#fff" strokeWidth={14} fill="none" opacity={0.8} strokeLinecap="round" />
  </g>
);

// Marcador de pelea (estilo videojuego)
const Marcador: React.FC<{x: number; y: number; w?: number; s?: number; children: React.ReactNode; borde?: string}> = ({x, y, w = 420, s = 1, children, borde = '#FFD24A'}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-w / 2 + 10} y={-82} width={w} height={170} rx={34} fill="#000" opacity={0.35} />
    <rect x={-w / 2} y={-92} width={w} height={170} rx={34} fill="#0E1E28" stroke={borde} strokeWidth={10} />
    <rect x={-w / 2 + 20} y={-76} width={w - 40} height={30} rx={14} fill="#fff" opacity={0.07} />
    {children}
  </g>
);

// Contador de calorías tipo velocímetro: v = valor actual, vmax = tope
const Contador: React.FC<{x: number; y: number; v: number; vmax: number; s?: number; rojo?: number}> = ({x, y, v, vmax, s = 1, rojo = 0}) => {
  const k = clamp(v / vmax), a0 = Math.PI, a = Math.PI + Math.PI * k, R = 150;
  const arco = `M${-R} 0 A${R} ${R} 0 ${k > 0.5 ? 0 : 0} 1 ${(Math.cos(a) * R).toFixed(1)} ${(Math.sin(a) * R).toFixed(1)}`;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d={`M-196 30 A196 196 0 0 1 196 30 L196 110 L-196 110 Z`} fill="#10202A" stroke={rojo > 0.5 ? '#FF4A3A' : '#FFB04A'} strokeWidth={8} />
      <path d={`M${-R} 0 A${R} ${R} 0 0 1 ${R} 0`} stroke="#2A3A44" strokeWidth={26} fill="none" strokeLinecap="round" />
      {k > 0.01 ? <path d={arco} stroke={rojo > 0.5 ? '#FF4A3A' : '#FF9A3C'} strokeWidth={26} fill="none" strokeLinecap="round" /> : null}
      <g transform={`rotate(${(a - a0) * 180 / Math.PI - 90})`}><path d="M-7 0 L0 -128 L7 0 Z" fill="#FFF3E0" /><circle r={16} fill="#FFF3E0" /></g>
      <Txt x={0} y={92} s={78} c={rojo > 0.5 ? '#FF6A5A' : '#FFE0B0'}>{Math.round(v)}</Txt>
      <Txt x={150} y={92} s={30} c="#FFE0B0" a="middle">kcal</Txt>
    </g>
  );
};

// Persona sentada detrás de la mesa (cabeza en 0,0). parte «cuerpo» = torso; «frente» = brazos, manos y cabeza (van delante de la mesa)
const Persona: React.FC<{t: number; x: number; y: number; s?: number; parte: 'cuerpo' | 'frente'; camisa?: string; cansado?: number; baja?: number; boca?: Boca; mx?: number; my?: number; manoI?: P; manoD?: P; relaja?: number; children?: React.ReactNode}> = ({t, x, y, s = 1, parte, camisa = '#3A6EA5', cansado = 0, baja = 0, boca = 'feliz', mx = 0, my = 0, manoI = {x: -150, y: 380}, manoD = {x: 150, y: 380}, relaja = 0, children}) => {
  const resp = Math.sin(t * 1.6) * 3;
  if (parte === 'cuerpo') {
    return (
      <g transform={`translate(${x} ${y}) scale(${s})`}>
        <g filter="url(#phVPer)">
          {baja < 0.2 ? <rect x={-34} y={80} width={68} height={70} fill="#D99A6E" /> : null}
          <path d={`M-160 ${190 + resp} Q-150 ${150 + resp} -60 ${140 + resp} L60 ${140 + resp} Q150 ${150 + resp} 160 ${190 + resp} L200 560 L-200 560 Z`} fill={camisa} />
          <path d={`M-46 ${140 + resp} Q0 ${186 + resp} 46 ${140 + resp}`} fill="#D99A6E" />
        </g>
      </g>
    );
  }
  const hI: P = {x: -142, y: 186 + resp}, hD: P = {x: 142, y: 186 + resp};
  const codo = (a: P, b: P, l: number): P => ({x: (a.x + b.x) / 2 + l * 70, y: (a.y + b.y) / 2 + 40});
  const brazo = (a: P, b: P, l: number) => { const c = codo(a, b, l); return <path d={`M${a.x} ${a.y} Q${c.x} ${c.y} ${b.x} ${b.y}`} stroke={camisa} strokeWidth={64} fill="none" strokeLinecap="round" />; };
  const cab = {x: baja * 10, y: baja * 250 + relaja * 8};
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <g transform={`translate(${cab.x} ${cab.y}) rotate(${baja * 12 - relaja * 3})`}>
        <g filter="url(#phVPer)">
          <ellipse cx={-98} cy={14} rx={20} ry={28} fill="#E3A57A" /><ellipse cx={98} cy={14} rx={20} ry={28} fill="#E3A57A" />
          <ellipse cx={0} cy={0} rx={100} ry={112} fill="url(#phPiel)" />
          <path d="M-104 -6 C-112 -110 -40 -136 10 -132 C80 -128 116 -84 104 -6 C92 -54 60 -76 10 -74 C-40 -72 -80 -60 -104 -6 Z" fill="#3A2418" />
        </g>
        <Cara t={t} x={0} y={0} s={0.5} mx={mx} my={my} boca={boca} sep={74} />
        {cansado > 0 ? <g opacity={cansado}>
          {[-1, 1].map((l) => <g key={l}><path d={`M${l * 37 - 24} -26 L${l * 37 + 24} -26 L${l * 37 + 24} ${-26 + 18 * cansado} Q${l * 37} ${-18 + 18 * cansado} ${l * 37 - 24} ${-26 + 18 * cansado} Z`} fill="#E8AE84" stroke="#9A5A3A" strokeWidth={3} /><path d={`M${l * 37 - 18} 26 Q${l * 37} 34 ${l * 37 + 18} 26`} stroke="#8A5A8A" strokeWidth={5} fill="none" opacity={0.7} strokeLinecap="round" /></g>)}
        </g> : null}
      </g>
      {brazo(hI, manoI, -1)}
      {brazo(hD, manoD, 1)}
      {children}
      <g filter="url(#phVPer)"><circle cx={manoI.x} cy={manoI.y} r={34} fill="#EDB48A" /><circle cx={manoD.x} cy={manoD.y} r={34} fill="#EDB48A" /></g>
    </g>
  );
};

// ═════════════════════════ FONDOS ═════════════════════════
// Mesa de madera vista desde arriba, de noche, con mantel en el centro y la luz de la lámpara
const MesaArriba: React.FC<{t: number; luz?: number; mantel?: string; y0?: number; y1?: number}> = ({t, luz = 1, mantel = 'url(#phMantel)', y0 = 860, y1 = 1520}) => (
  <g>
    <rect x={-600} y={-600} width={2280} height={3200} fill="url(#phMad)" />
    {Array.from({length: 12}, (_, i) => <rect key={i} x={-600 + i * 200} y={-600} width={8} height={3200} fill="#5A2E12" opacity={0.55} />)}
    {Array.from({length: 26}, (_, i) => { const x = -560 + i * 92 + rnd(i, 3) * 40; return <path key={`v${i}`} d={`M${x} -600 C${x + 30} 200 ${x - 30} 900 ${x + 20} 1500 S${x - 10} 2300 ${x} 2600`} stroke={i % 3 ? '#E2A468' : '#6E3A16'} strokeWidth={3 + rnd(i, 5) * 4} fill="none" opacity={0.28} />; })}
    <rect x={-600} y={y0} width={2280} height={y1 - y0} fill={mantel} />
    {Array.from({length: 40}, (_, i) => <line key={`m${i}`} x1={-600} x2={1680} y1={y0 + 8 + i * ((y1 - y0) / 40)} y2={y0 + 8 + i * ((y1 - y0) / 40)} stroke="#fff" strokeWidth={2} opacity={0.06} />)}
    {Array.from({length: 60}, (_, i) => <line key={`n${i}`} y1={y0} y2={y1} x1={-600 + i * 40} x2={-600 + i * 40} stroke="#000" strokeWidth={2} opacity={0.06} />)}
    <rect x={-600} y={y0 - 4} width={2280} height={18} fill="#0A2A32" opacity={0.5} />
    <rect x={-600} y={y1 - 14} width={2280} height={18} fill="#0A2A32" opacity={0.5} />
    {/* objetos del lugar: salero, vaso de agua, cuchillo, perejil */}
    <g transform="translate(130 640)"><circle r={52} fill="#000" opacity={0.3} transform="translate(10 14)" /><circle r={52} fill="#EDEFF2" /><circle r={36} fill="#C9CFD6" />{[0, 1, 2, 3, 4].map((i) => <circle key={i} cx={Math.cos(i * 1.26) * 16} cy={Math.sin(i * 1.26) * 16} r={4} fill="#5A6470" />)}</g>
    <g transform="translate(960 600)"><circle r={74} fill="#000" opacity={0.25} transform="translate(12 16)" /><circle r={74} fill="#BFE6F2" opacity={0.35} /><circle r={60} fill="none" stroke="#E8F8FF" strokeWidth={6} opacity={0.6} /><path d="M-40 -40 A56 56 0 0 1 20 -56" stroke="#fff" strokeWidth={8} opacity={0.7} fill="none" strokeLinecap="round" /></g>
    <g transform="translate(80 1700) rotate(-30)"><rect x={-20} y={-160} width={40} height={150} rx={14} fill="#3A2418" /><path d="M-22 -10 L22 -10 L16 230 Q0 250 -16 230 Z" fill="url(#phMetal)" /></g>
    {Array.from({length: 7}, (_, i) => <path key={`p${i}`} d="M0 0 C18 -20 40 -18 46 0 C40 18 18 20 0 0 Z" fill={i % 2 ? '#4C9A40' : '#6FBF52'} transform={`translate(${900 + Math.cos(i) * 60} ${1680 + Math.sin(i * 1.7) * 50}) rotate(${i * 52 + Math.sin(t * 1.5 + i) * 4}) scale(1.6)`} />)}
    <ellipse cx={540} cy={1150} rx={820} ry={760} fill="url(#phLamp)" opacity={luz} />
    {Array.from({length: 12}, (_, i) => <circle key={`d${i}`} cx={rnd(i, 21) * 1080 + Math.sin(t * 0.7 + i) * 26} cy={500 + ((rnd(i, 22) * 1200 + t * 22) % 1200)} r={3 + rnd(i, 23) * 4} fill="#FFE7B0" opacity={0.3 * luz} />)}
  </g>
);

// Cocina de noche vista de lado: azulejos, ventana con luna, lámpara colgante, mesa (superficie y 1130-1260)
const CocinaLado: React.FC<{t: number; calida?: number; nevera?: number; mesaY?: number}> = ({t, calida = 0, nevera = 0, mesaY = 1130}) => (
  <g>
    <rect x={-600} y={-600} width={2280} height={3200} fill="url(#phNoche)" />
    <rect x={-600} y={-600} width={2280} height={3200} fill="#B86A34" opacity={0.55 * calida} />
    <rect x={-600} y={640} width={2280} height={mesaY - 640} fill="#2E6F86" opacity={0.55} />
    {Array.from({length: 14}, (_, i) => <line key={`h${i}`} x1={-600} x2={1680} y1={640 + i * 70} y2={640 + i * 70} stroke="#0E2A38" strokeWidth={5} opacity={0.7} />)}
    {Array.from({length: 30}, (_, i) => <line key={`w${i}`} y1={640} y2={mesaY} x1={-600 + i * 80} x2={-600 + i * 80} stroke="#0E2A38" strokeWidth={5} opacity={0.7} />)}
    {Array.from({length: 10}, (_, i) => <rect key={`b${i}`} x={-560 + i * 240 + 10} y={652 + (i % 3) * 140} width={30} height={12} rx={6} fill="#fff" opacity={0.18} />)}
    {/* ventana con luna */}
    <g transform="translate(830 560)">
      <rect x={-170} y={-230} width={340} height={420} rx={14} fill="#0C1A36" />
      <circle cx={60} cy={-120} r={44} fill="#FFF6D8" opacity={0.95 - calida * 0.5} />
      <circle cx={80} cy={-134} r={40} fill="#0C1A36" opacity={0.95 - calida * 0.5} />
      {Array.from({length: 8}, (_, i) => <circle key={i} cx={-140 + rnd(i, 31) * 280} cy={-210 + rnd(i, 32) * 360} r={2 + rnd(i, 33) * 3} fill="#fff" opacity={0.4 + 0.4 * Math.abs(Math.sin(t * 1.3 + i))} />)}
      <rect x={-170} y={-230} width={340} height={420} rx={14} fill="none" stroke="#8A5A34" strokeWidth={22} />
      <rect x={-8} y={-230} width={16} height={420} fill="#8A5A34" /><rect x={-170} y={-28} width={340} height={16} fill="#8A5A34" />
      <path d={`M-180 -250 Q${-150 + Math.sin(t * 1.2) * 12} -20 -196 200 L-230 200 L-230 -250 Z`} fill="#C9604A" opacity={0.9} />
    </g>
    {/* estante con tarros */}
    <g transform="translate(220 520)"><rect x={-200} y={0} width={400} height={20} fill="#6E3A16" />{[0, 1, 2].map((i) => <g key={i}><rect x={-170 + i * 120} y={-110 + i * 10} width={84} height={110 - i * 10} rx={16} fill={['#E8C28A', '#BFD8C8', '#E89A6A'][i]} opacity={0.8} /><rect x={-174 + i * 120} y={-122 + i * 10} width={92} height={18} rx={6} fill="#8A5A34" /></g>)}</g>
    {/* lámpara colgante y su luz */}
    <line x1={540} y1={-100} x2={540} y2={360} stroke="#1A1A1A" strokeWidth={6} />
    <path d="M440 440 Q440 360 540 356 Q640 360 640 440 Z" fill="#2E4A3A" />
    <ellipse cx={540} cy={442} rx={100} ry={16} fill="#FFE8B0" opacity={0.5 + 0.5 * Math.max(calida, 0.4)} />
    <path d="M440 446 L120 1300 L960 1300 L640 446 Z" fill="#FFE2A0" opacity={0.08 + 0.12 * calida} />
    {Array.from({length: 10}, (_, i) => <circle key={`m${i}`} cx={360 + rnd(i, 41) * 360 + Math.sin(t * 0.8 + i) * 20} cy={500 + ((rnd(i, 42) * 700 + t * 18) % 700)} r={3 + rnd(i, 43) * 3} fill="#FFE7B0" opacity={0.35} />)}
    {/* nevera abierta (luz fría) */}
    {nevera > 0 ? <g opacity={nevera}>
      <rect x={-60} y={520} width={300} height={820} rx={20} fill="#C9D6DE" />
      <rect x={-40} y={560} width={250} height={740} rx={10} fill="#E8FBFF" />
      {[0, 1, 2].map((i) => <rect key={i} x={-40} y={720 + i * 180} width={250} height={8} fill="#9FC4D4" />)}
      <rect x={-20} y={640} width={60} height={80} rx={10} fill="#F2C24A" /><rect x={80} y={830} width={90} height={70} rx={12} fill="#E86A4A" /><circle cx={30} cy={1040} r={36} fill="#8FCB62" />
      <path d="M240 520 L420 470 L420 1390 L240 1340 Z" fill="#D9E4EA" /><rect x={390} y={820} width={14} height={160} rx={7} fill="#8A9AA4" />
      <path d="M210 560 L1000 900 L1000 1500 L210 1300 Z" fill="url(#phFrio)" opacity={0.7} />
    </g> : null}
    {/* mesa */}
    <rect x={-600} y={mesaY} width={2280} height={130} fill="url(#phMadV)" />
    {Array.from({length: 6}, (_, i) => <path key={`g${i}`} d={`M-600 ${mesaY + 18 + i * 20} Q300 ${mesaY + 8 + i * 22} 1680 ${mesaY + 20 + i * 20}`} stroke="#6E3A16" strokeWidth={3} fill="none" opacity={0.35} />)}
    <rect x={-600} y={mesaY + 130} width={2280} height={70} fill="#6A3614" />
    <rect x={-600} y={mesaY + 200} width={2280} height={900} fill="url(#phSuelo)" />
    {[120, 960].map((x) => <rect key={x} x={x - 26} y={mesaY + 200} width={52} height={420} fill="#4A2410" />)}
  </g>
);

// Encimera de noche en azul profundo (corte lateral): mármol, luces redondas, estante en sombra
const Encimera: React.FC<{t: number; y?: number; tono?: string}> = ({t, y = 1470, tono = 'url(#phAzul)'}) => (
  <g>
    <rect x={-600} y={-600} width={2280} height={3200} fill={tono} />
    <g filter="url(#b22)" opacity={0.6}>
      <rect x={-100} y={560} width={1300} height={18} fill="#0A1E28" />
      {[0, 1, 2, 3, 4].map((i) => <rect key={i} x={40 + i * 220} y={420 + (i % 2) * 30} width={110} height={140 - (i % 2) * 30} rx={20} fill={['#C9604A', '#E8C28A', '#6FA88A', '#E89A6A', '#9FC4D4'][i]} opacity={0.6} />)}
    </g>
    {Array.from({length: 10}, (_, i) => <circle key={i} cx={rnd(i, 51) * 1080 + Math.sin(t * 0.5 + i) * 20} cy={620 + rnd(i, 52) * 700} r={40 + rnd(i, 53) * 70} fill="url(#gBok)" opacity={0.18 + 0.12 * rnd(i, 54)} />)}
    <rect x={-600} y={y} width={2280} height={1200} fill="#DCD8D2" />
    {Array.from({length: 8}, (_, i) => <path key={`v${i}`} d={`M${-200 + i * 180} ${y} C${-100 + i * 180} ${y + 120} ${-180 + i * 180} ${y + 260} ${-60 + i * 180} ${y + 500}`} stroke="#A8A49E" strokeWidth={3} fill="none" opacity={0.6} />)}
    <rect x={-600} y={y} width={2280} height={14} fill="#fff" opacity={0.5} />
    <rect x={-600} y={y + 14} width={2280} height={600} fill="#0A1E28" opacity={0.25} />
  </g>
);

// Pared de azulejos con rayo de luz por la ventana (tono verde o ámbar de alarma)
const Azulejos: React.FC<{t: number; ambar?: number; y?: number}> = ({t, ambar = 0, y = 1450}) => (
  <g>
    <rect x={-600} y={-600} width={2280} height={3200} fill="#1E5A54" />
    <rect x={-600} y={-600} width={2280} height={3200} fill="url(#phAmbar)" opacity={ambar} />
    {Array.from({length: 22}, (_, i) => <line key={`h${i}`} x1={-600} x2={1680} y1={300 + i * 110} y2={300 + i * 110} stroke="#0A2420" strokeWidth={6} opacity={0.6} />)}
    {Array.from({length: 22}, (_, i) => <line key={`w${i}`} y1={-600} y2={y} x1={-560 + i * 110} x2={-560 + i * 110} stroke="#0A2420" strokeWidth={6} opacity={0.6} />)}
    {Array.from({length: 12}, (_, i) => <rect key={`s${i}`} x={-540 + (i % 6) * 330} y={330 + Math.floor(i / 6) * 440 + (i % 2) * 110} width={40} height={14} rx={7} fill="#fff" opacity={0.15} />)}
    <path d={`M${-200 + Math.sin(t * 0.4) * 10} 300 L380 300 L1200 1500 L500 1500 Z`} fill={ambar > 0.5 ? '#FFB070' : '#FFF3C0'} opacity={0.1} />
    {Array.from({length: 12}, (_, i) => <circle key={`m${i}`} cx={200 + rnd(i, 61) * 700 + Math.sin(t * 0.8 + i) * 20} cy={450 + ((rnd(i, 62) * 900 + t * 20) % 900)} r={3 + rnd(i, 63) * 4} fill="#FFF3C0" opacity={0.3} />)}
    <rect x={-600} y={y} width={2280} height={1200} fill="url(#phMadV)" />
    <rect x={-600} y={y} width={2280} height={12} fill="#FFE2B0" opacity={0.5} />
    {Array.from({length: 5}, (_, i) => <path key={`g${i}`} d={`M-600 ${y + 40 + i * 50} Q300 ${y + 26 + i * 52} 1680 ${y + 44 + i * 50}`} stroke="#6E3A16" strokeWidth={3} fill="none" opacity={0.35} />)}
  </g>
);

// Mantel de cuadros visto desde arriba
const Cuadros: React.FC<{t: number}> = ({t}) => (
  <g>
    <rect x={-600} y={-600} width={2280} height={3200} fill="#F3EEE2" />
    {Array.from({length: 24}, (_, i) => <rect key={`a${i}`} x={-600 + i * 100} y={-600} width={50} height={3200} fill="#2C8A8A" opacity={0.45} />)}
    {Array.from({length: 36}, (_, i) => <rect key={`b${i}`} y={-600 + i * 100} x={-600} height={50} width={2280} fill="#2C8A8A" opacity={0.45} />)}
    <ellipse cx={540} cy={1100} rx={900} ry={800} fill="url(#phLamp)" />
    <rect x={-600} y={-600} width={2280} height={1100} fill="#0A2A30" opacity={0.35} />
    {Array.from({length: 10}, (_, i) => <circle key={i} cx={rnd(i, 71) * 1080 + Math.sin(t + i) * 15} cy={600 + ((rnd(i, 72) * 1000 + t * 20) % 1000)} r={3 + rnd(i, 73) * 4} fill="#fff" opacity={0.3} />)}
  </g>
);

// Ring de combate con focos y público desenfocado
const Ring: React.FC<{t: number; luz?: number}> = ({t, luz = 1}) => (
  <g>
    <rect x={-600} y={-600} width={2280} height={3200} fill="url(#phRing)" />
    {Array.from({length: 26}, (_, i) => <circle key={i} cx={-40 + (i % 13) * 92 + Math.sin(t * 2 + i) * 4} cy={700 + Math.floor(i / 13) * 80 + Math.abs(Math.sin(t * 3 + i)) * -14} r={40} fill="#0A0818" opacity={0.85} />)}
    {Array.from({length: 14}, (_, i) => <circle key={`f${i}`} cx={rnd(i, 81) * 1080} cy={520 + rnd(i, 82) * 200} r={4 + rnd(i, 83) * 6} fill="#FFF3C0" opacity={0.4 * Math.abs(Math.sin(t * 2 + i * 1.3))} />)}
    {[-1, 1].map((l) => <path key={l} d={`M${540 + l * 620} 300 L${540 + l * 160} 1500 L${540 + l * 420} 1500 Z`} fill="#FFF0C0" opacity={0.1 * luz} />)}
    <path d="M-200 1120 L1280 1120 L1500 1700 L-420 1700 Z" fill="#E8E2F4" />
    <path d="M-200 1120 L1280 1120 L1500 1700 L-420 1700 Z" fill="#5A4A8A" opacity={0.25} />
    <ellipse cx={540} cy={1320} rx={560} ry={160} fill="url(#phFoco)" opacity={luz} />
    {[960, 1010, 1060].map((y, i) => <path key={i} d={`M-200 ${y} Q540 ${y + 40 + Math.sin(t * 2 + i) * 4} 1280 ${y}`} stroke={['#E04A3A', '#F4EEDD', '#3A6EE0'][i]} strokeWidth={14} fill="none" />)}
    {[60, 1020].map((x) => <rect key={x} x={x - 22} y={900} width={44} height={300} rx={10} fill="#C9C2D8" />)}
  </g>
);

// Salón con sofá y ventana
const Salon: React.FC<{t: number}> = ({t}) => (
  <g>
    <rect x={-600} y={-600} width={2280} height={3200} fill="url(#phNoche)" />
    <rect x={-600} y={-600} width={2280} height={3200} fill="#3A6E6A" opacity={0.5} />
    {Array.from({length: 18}, (_, i) => <rect key={i} x={-600 + i * 130} y={-600} width={4} height={2000} fill="#fff" opacity={0.05} />)}
    <g transform="translate(830 640)">
      <rect x={-180} y={-200} width={360} height={380} rx={14} fill="#16284A" />
      {Array.from({length: 7}, (_, i) => <rect key={i} x={-160 + i * 48} y={60 - (i % 3) * 50} width={36} height={120 + (i % 3) * 50} fill="#0A1428" />)}
      {Array.from({length: 10}, (_, i) => <rect key={`l${i}`} x={-150 + (i % 7) * 48} y={90 - (i % 3) * 40} width={10} height={12} fill="#FFD98A" opacity={0.6 + 0.3 * Math.sin(t + i)} />)}
      <rect x={-180} y={-200} width={360} height={380} rx={14} fill="none" stroke="#E8E2D4" strokeWidth={18} />
    </g>
    <g transform="translate(160 600)"><rect x={-90} y={0} width={180} height={14} fill="#6E3A16" /><path d="M-40 0 C-60 -80 -20 -150 0 -160 C20 -150 60 -80 40 0 Z" fill="#4C9A40" />{[0, 1, 2, 3].map((i) => <path key={i} d={`M0 -20 Q${-60 + i * 40} ${-110 - i * 6 + Math.sin(t * 1.4 + i) * 6} ${-80 + i * 54} -150`} stroke="#2A6E30" strokeWidth={10} fill="none" strokeLinecap="round" />)}</g>
    <ellipse cx={300} cy={760} rx={360} ry={300} fill="url(#phLamp)" />
    <path d="M-200 1040 Q540 1000 1280 1040 L1280 1500 L-200 1500 Z" fill="#B04A3A" />
    <path d="M-200 1040 Q540 1000 1280 1040 L1280 1080 Q540 1050 -200 1080 Z" fill="#fff" opacity={0.15} />
    <rect x={-200} y={1300} width={1480} height={260} rx={40} fill="#8A3428" />
    <rect x={-600} y={1560} width={2280} height={800} fill="url(#phSuelo)" />
  </g>
);

// Verde Caluru con anillos de luz
const Verde: React.FC<{t: number}> = ({t}) => (
  <g>
    <rect x={-600} y={-600} width={2280} height={3200} fill="url(#phVerde)" />
    {Array.from({length: 6}, (_, i) => <circle key={i} cx={540} cy={1050} r={((t * 140 + i * 180) % 1080) + 60} fill="none" stroke="#C9FFE0" strokeWidth={6} opacity={0.14 * (1 - ((t * 140 + i * 180) % 1080) / 1080)} />)}
    {Array.from({length: 14}, (_, i) => <circle key={`m${i}`} cx={rnd(i, 91) * 1080 + Math.sin(t + i) * 20} cy={500 + ((rnd(i, 92) * 1100 - t * 30) % 1100 + 1100) % 1100} r={4 + rnd(i, 93) * 6} fill="#E8FFF0" opacity={0.3} />)}
    <rect x={-600} y={1380} width={2280} height={900} fill="url(#phMadV)" />
    <rect x={-600} y={1380} width={2280} height={12} fill="#FFE2B0" opacity={0.6} />
  </g>
);

// ═════════════════════════ ESCENAS ═════════════════════════
const HUEVOS5: [number, number][] = [[-130, -20], [0, -20], [130, -20], [-65, 130], [65, 130]];
// Chispa de golpe (estrella de rayas)
const Estallido: React.FC<{x: number; y: number; k: number; c?: string; r?: number}> = ({x, y, k, c = '#FFE27A', r = 120}) => k <= 0 || k >= 1 ? null : (
  <g transform={`translate(${x} ${y})`} opacity={1 - k}>
    {Array.from({length: 10}, (_, i) => { const a = (i / 10) * Math.PI * 2; return <line key={i} x1={Math.cos(a) * r * 0.4 * (0.5 + k)} y1={Math.sin(a) * r * 0.4 * (0.5 + k)} x2={Math.cos(a) * r * (0.5 + k)} y2={Math.sin(a) * r * (0.5 + k)} stroke={c} strokeWidth={12} strokeLinecap="round" />; })}
  </g>
);
const Confeti: React.FC<{t: number; t0: number; x: number; y: number; n?: number}> = ({t, t0, x, y, n = 26}) => {
  if (t < t0) return null;
  const q = t - t0;
  return <g>{Array.from({length: n}, (_, i) => { const a = rnd(i, 7) * Math.PI * 2, v = 380 + rnd(i, 8) * 520; return <rect key={i} x={x + Math.cos(a) * v * q} y={y + Math.sin(a) * v * q + 600 * q * q} width={18} height={30} rx={4} fill={['#6FBEFF', '#FFD24A', '#FF7A5A', '#7CF0C0', '#fff'][i % 5]} transform={`rotate(${q * 400 + i * 40} ${x + Math.cos(a) * v * q} ${y + Math.sin(a) * v * q + 600 * q * q})`} opacity={clamp(1.6 - q)} />; })}</g>;
};

// e0 · «¿Una pechuga o cinco huevos: quién gana en proteína?»
const EscGancho: React.FC<E> = ({t, d, c}) => {
  const tP = c('pechuga'), tC = c('cinco'), tQ = c('quién'), tPr = c('proteína');
  const b = t >= tQ;
  const z = b ? lerp(1.17, 1.24, ease(prog(t, tQ, d))) : lerp(1.0, 1.06, prog(t, 0, tQ));
  const fy = b ? 950 : 970;
  const rayos = ease(prog(t, tPr - 0.1, tPr + 0.25));
  const hinche = 1 + 0.16 * golpe(t, tP, 0.45);
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={z} fx={540} fy={fy}>
        <MesaArriba t={t} />
        <BasculaArriba x={280} y={1110} txt="100 g" />
        <BasculaArriba x={800} y={1110} txt="250 g" />
        <Vaho t={t} x={280} y={1000} w={260} alto={420} o={0.35} />
        <Vaho t={t + 1.3} x={800} y={1000} w={300} alto={420} o={0.35} />
        {rayos > 0 ? <ellipse cx={280} cy={1080} rx={240} ry={190} fill="#6FBEFF" opacity={0.25 * rayos} /> : null}
        <Pechuga t={t} x={280} y={1085} s={0.96 * hinche} r={-6} brazos="cruz" boca={t < tQ ? 'feliz' : 'o'} mx={0.9} my={-0.2} corte={rayos} bol={14} id="g0" />
        {HUEVOS5.map(([ex, ey], i) => {
          const t0 = tC + i * 0.09, salto = Math.sin(Math.PI * prog(t, t0, t0 + 0.32)) * 70;
          return <Huevo key={i} t={t} f={i * 0.7} x={800 + ex} y={1110 + ey + 40 - salto} s={0.62} r={Math.sin(t * 3 + i) * 4} boca={b ? 'o' : 'risa'} mx={-0.9} my={-0.3} mitad={rayos > 0.5} sq={golpe(t, t0 + 0.32, 0.25)} />;
        })}
        {rayos > 0 ? HUEVOS5.map(([ex, ey], i) => [0, 1].map((j) => <Bolita key={`${i}-${j}`} t={t} f={i + j} x={800 + ex + (j ? 44 : -44)} y={1110 + ey + 30 - rayos * (30 + j * 20)} s={0.7 * rayos} />)) : null}
        <Marcador x={540} y={705} w={480} s={1 + 0.1 * golpe(t, tQ, 0.3)}>
          <Bolita t={t} x={-160} y={-6} s={1.3} />
          <Txt x={-80} y={22} s={74} c="#9FD4FF">?</Txt>
          <Txt x={0} y={14} s={44} c="#FFD24A">VS</Txt>
          <Txt x={80} y={22} s={74} c="#9FD4FF">?</Txt>
          <Bolita t={t} f={1} x={160} y={-6} s={1.3} />
        </Marcador>
        <Estallido x={540} y={705} k={prog(t, tQ, tQ + 0.4)} r={300} />
        <Estallido x={280} y={1080} k={prog(t, tP, tP + 0.35)} r={260} c="#FFF3D0" />
      </Cam>
      <Vin />
    </g>
  );
};

// e1 · «Los ponemos en la báscula, y el empate tiene truco.»
const EscBascula: React.FC<E> = ({t, d, c}) => {
  const tPo = c('ponemos'), tB = c('báscula'), tE = c('empate'), tT = c('truco');
  const b = t >= tE;
  const z = b ? lerp(1.5, 1.6, prog(t, tE, d)) : lerp(1.1, 1.15, prog(t, 0, tE));
  const fy = b ? 990 : 940;
  const cae1 = easeIn(prog(t, tPo - 0.1, tPo + 0.28)), cae2 = easeIn(prog(t, tPo + 0.2, tB));
  const l1 = tPo + 0.28, l2 = tB;
  const aguja = (tl: number, fin: number) => t < tl ? -120 : fin + (-120 - fin) * Math.exp(-(t - tl) * 4) * Math.cos((t - tl) * 14);
  const huevos: [number, number][] = [[-100, 0], [0, 0], [100, 0], [-50, -108], [50, -108]];
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={z} fx={540} fy={fy}>
        <CocinaLado t={t} mesaY={1240} />
        {/* frutero al fondo */}
        <g transform="translate(540 1235)"><ellipse cx={0} cy={0} rx={110} ry={20} fill="#000" opacity={0.3} /><path d="M-100 -40 Q0 30 100 -40 Z" fill="#C9C2B0" />{[[-50, -70, '#E04A3A'], [10, -84, '#F2B544'], [60, -66, '#8FCB62']].map(([x, y, col], i) => <circle key={i} cx={Number(x)} cy={Number(y)} r={36} fill={String(col)} />)}</g>
        <BasculaLado x={290} y={990} s={0.95} ang={aguja(l1, -40)} />
        <BasculaLado x={790} y={990} s={0.95} ang={aguja(l2, 70)} color="#2F8AA8" />
        <Pechuga t={t} x={290} y={lerp(690, 900, cae1)} s={0.86} brazos={b ? 'cruz' : 'lado'} boca={t < l1 ? 'o' : 'feliz'} mx={t > tT ? 1 : 0} my={t < l1 ? -0.6 : 0} sq={golpe(t, l1, 0.3)} />
        {huevos.map(([ex, ey], i) => <Huevo key={i} t={t} f={i} x={790 + ex} y={lerp(760, 976, cae2) + ey} s={0.52} r={Math.sin(t * 4 + i) * 3} boca={t < l2 ? 'o' : 'risa'} mx={-0.7} guino={i === 3 && t > tT && t < tT + 0.6} sq={golpe(t, l2, 0.3)} mano={i === 3 && t > tT ? 'saluda' : 'nada'} />)}
        <Estallido x={290} y={960} k={prog(t, l1, l1 + 0.3)} r={200} c="#FFF3D0" />
        <Estallido x={790} y={960} k={prog(t, l2, l2 + 0.3)} r={200} c="#FFF3D0" />
        {b ? <g transform={`translate(540 1010) scale(${back(prog(t, tE, tE + 0.25))})`}>
          <rect x={-74} y={-66} width={148} height={132} rx={30} fill="#0E1E28" stroke="#FFD24A" strokeWidth={8} />
          <rect x={-46} y={-28} width={92} height={18} rx={9} fill="#FFD24A" /><rect x={-46} y={12} width={92} height={18} rx={9} fill="#FFD24A" />
        </g> : null}
        {t > tT ? <g transform={`translate(${700} ${790}) scale(${back(prog(t, tT, tT + 0.25))})`}><path d="M0 -40 L10 -10 L40 -10 L16 8 L26 38 L0 20 L-26 38 L-16 8 L-40 -10 L-10 -10 Z" fill="#FFE27A" /></g> : null}
      </Cam>
      <Vin />
    </g>
  );
};

// Bolitas que vuelan en arco de A a B (corriente continua entre t0 y t1)
const Chorro: React.FC<{t: number; t0: number; t1: number; a: P; b: P; alto?: number; n?: number; s?: number}> = ({t, t0, t1, a, b, alto = 260, n = 12, s = 0.9}) => (
  <g>{Array.from({length: n}, (_, i) => {
    const st = t0 + (i / n) * (t1 - t0 - 0.35), q = prog(t, st, st + 0.35);
    if (q <= 0 || q >= 1) return null;
    const x = lerp(a.x, b.x, q) + (rnd(i, 3) - 0.5) * 40, y = lerp(a.y, b.y, q) - Math.sin(q * Math.PI) * alto;
    return <Bolita key={i} t={t} f={i} x={x} y={y} s={s} boca="risa" />;
  })}</g>
);

// e2 · «Cien gramos de pechuga cocida: treinta y un gramos de proteína.»
const EscPechugaDentro: React.FC<E> = ({t, d, c}) => {
  const tCi = c('Cien'), tCo = c('cocida'), tTr = c('treinta'), tPr = c('proteína');
  const b = t >= tTr;
  const z = b ? lerp(1.28, 1.34, prog(t, tTr, d)) : lerp(1.0, 1.05, prog(t, 0, tTr));
  const fx = b ? 680 : 540, fy = b ? 1080 : 1040;
  const n = 31 * ease(prog(t, tTr + 0.25, tPr + 0.2));
  const pesa = easeIn(prog(t, tCi - 0.05, tCi + 0.22)), quita = easeIn(prog(t, tCo + 0.3, tCo + 0.6));
  const lleno = n > 30.5;
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={z} fx={fx} fy={fy}>
        <Encimera t={t} />
        <Sombra x={360} y={1330} rx={300} ry={40} />
        <path d="M80 1330 L640 1330 L600 1370 L120 1370 Z" fill="#8A5A34" />
        <rect x={80} y={1316} width={560} height={18} rx={8} fill="#C98A4E" />
        <Vaho t={t} x={360} y={1060} w={300} alto={400} o={0.3 + 0.3 * prog(t, tCo, tCo + 0.3)} />
        <Pechuga t={t} x={360} y={1190} s={1.3 * (1 + 0.08 * golpe(t, tCi + 0.22, 0.3))} boca={lleno ? 'risa' : t < tCi + 0.22 ? 'feliz' : b ? 'feliz' : 'o'} brazos={lleno ? 'arriba' : 'lado'} mx={b ? 1 : 0} my={b ? -0.3 : -0.8} corte={1} bol={Math.round(14 * (1 - n / 31))} id="e2" sq={golpe(t, tCi + 0.22, 0.3)} />
        {quita < 1 ? <g transform={`translate(${360 + quita * 700} ${lerp(720, 1000, pesa) - quita * 200})`}>
          <path d="M-90 0 L90 0 L70 -120 L-70 -120 Z" fill="#3A4048" />
          <path d="M-40 -120 Q-40 -170 0 -170 Q40 -170 40 -120" stroke="#3A4048" strokeWidth={20} fill="none" />
          <path d="M-70 -10 L-56 -110" stroke="#fff" strokeWidth={8} opacity={0.2} />
          <Txt x={0} y={-42} s={50} c="#FFF3E0">100 g</Txt>
        </g> : null}
        {t > tCo && t < tCo + 0.6 ? <Rot x={160} y={900} ax={260} ay={1100} k={prog(t, tCo, tCo + 0.2)}>cocida</Rot> : null}
        <VasoBolitas t={t} x={820} y={1470} n={n} marcas={[['10', 10], ['20', 20], ['31', 31]]} />
        <Chorro t={t} t0={tTr + 0.1} t1={tPr + 0.35} a={{x: 470, y: 1150}} b={{x: 820, y: 1100}} n={16} />
        {lleno ? <g transform={`translate(820 980) scale(${back(prog(t, tPr + 0.2, tPr + 0.45))})`}>
          <rect x={-150} y={-70} width={300} height={120} rx={30} fill="#1F5BB8" />
          <Txt x={0} y={30} s={88} c="#fff">31 g</Txt>
        </g> : null}
        <Estallido x={820} y={980} k={prog(t, tPr + 0.2, tPr + 0.55)} r={220} c="#9FD4FF" />
      </Cam>
      <Fuente x={540} y={1490} texto="USDA" k={prog(t, tTr, tTr + 0.3)} />
      <Vin />
    </g>
  );
};

// e3 · «Cinco huevos duros: ¡también unos treinta y uno! Empate.»
const EscHuevosDentro: React.FC<E> = ({t, d, c}) => {
  const tCi = c('Cinco'), tTa = c('también'), tUno = c('uno'), tEm = c('Empate');
  const b = t >= tTa;
  const z = b ? lerp(1.0, 1.06, prog(t, tTa, d)) : lerp(1.6, 1.68, prog(t, 0, tTa));
  const fx = b ? 540 : 800, fy = b ? 1100 : 990;
  const n2 = 31 * ease(prog(t, tTa + 0.2, tUno + 0.3));
  const em = t >= tEm;
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={z} fx={fx} fy={fy}>
        <Encimera t={t} tono="url(#phNoche)" />
        <VasoBolitas t={t} x={260} y={1470} n={31} marcas={[['31', 31]]} />
        <Pechuga t={t} x={260} y={1010} s={0.55} boca={em ? 'risa' : 'feliz'} mx={1} brazos={em ? 'arriba' : 'cruz'} />
        <VasoBolitas t={t} x={810} y={1470} n={n2} />
        <rect x={545} y={922} width={510} height={26} rx={12} fill="#C98A4E" />
        <rect x={545} y={944} width={510} height={14} rx={6} fill="#6E3A16" />
        {[0, 1, 2, 3, 4].map((i) => {
          const tn = tCi + i * 0.13;
          return (
            <g key={i}>
              <Huevo t={t} f={i * 0.8} x={600 + i * 100} y={925} s={0.48} mitad r={Math.sin(t * 3 + i) * 4} boca={em ? 'risa' : b ? 'feliz' : 'o'} mx={b ? -0.6 : 0} my={b ? 0.6 : 0} sq={golpe(t, tn, 0.25)} />
              {t > tn && !em ? <g transform={`translate(${600 + i * 100} 770) scale(${back(prog(t, tn, tn + 0.2))})`}><circle r={34} fill="#FFD24A" /><Txt x={0} y={17} s={46} c="#2A1710">{i + 1}</Txt></g> : null}
            </g>
          );
        })}
        <Chorro t={t} t0={tTa + 0.05} t1={tUno + 0.4} a={{x: 800, y: 880}} b={{x: 810, y: 1150}} alto={60} n={18} />
        {em ? <path d="M110 1220 L960 1220" stroke="#FFD24A" strokeWidth={8} strokeDasharray="30 20" strokeDashoffset={-t * 120} /> : null}
        {em ? <g transform={`translate(540 750) scale(${back(prog(t, tEm, tEm + 0.25))})`}>
          <rect x={-250} y={-80} width={500} height={130} rx={36} fill="#0E1E28" stroke="#FFD24A" strokeWidth={9} />
          <Txt x={0} y={28} s={92} c="#FFE27A">31 = 31</Txt>
        </g> : null}
        <Confeti t={t} t0={tEm} x={540} y={740} />
      </Cam>
      <Fuente x={540} y={1490} texto="USDA" k={prog(t, tTa, tTa + 0.3)} />
      <Vin />
    </g>
  );
};

// e4 · «¿Empate? Pero en el plato viene algo más.»
const EscLinterna: React.FC<E> = ({t, d, c}) => {
  const tEm = c('Empate'), tPe = c('Pero'), tAl = c('algo');
  const b = t >= tPe;
  const bx = lerp(-150, 1150, ease(prog(t, tPe, tAl)));
  const ver = ease(prog(t, tAl, tAl + 0.3));
  const osc = b ? 0.82 * (1 - ver * 0.7) : 0;
  const gotasP: P[] = [{x: 180, y: 1000}, {x: 410, y: 1290}, {x: 160, y: 1290}];
  const gotasH: P[] = Array.from({length: 12}, (_, i) => ({x: 800 + Math.cos(i * 0.52) * 200 * (0.85 + rnd(i, 4) * 0.2), y: 1150 + Math.sin(i * 0.52) * 200 * (0.85 + rnd(i, 5) * 0.2)}));
  return (
    <g>
      <LuzDefs /><MisDefs />
      <defs><mask id="phMk4"><rect x={-600} y={-600} width={2280} height={3200} fill="#fff" /><ellipse cx={bx} cy={1150} rx={280} ry={330} fill="#000" filter="url(#b22)" /></mask></defs>
      {!b ? (
        <Cam z={lerp(1.15, 1.22, prog(t, 0, tPe))} fx={540 + Math.sin(t * 30) * 4 * golpe(t, tEm, 0.4)} fy={930}>
          <MesaArriba t={t} luz={0.6} />
          <Plato x={300} y={1150} /><Plato x={790} y={1150} />
          <Pechuga t={t} x={300} y={1140} s={0.8} brazos="cruz" boca="feliz" mx={0.5} my={-1} />
          {HUEVOS5.map(([ex, ey], i) => <Huevo key={i} t={t} f={i} x={790 + ex * 0.85} y={1110 + ey * 0.85 + 30} s={0.5} boca="feliz" my={-1} />)}
          <Marcador x={540} y={760} w={520} s={1 + 0.08 * golpe(t, tEm, 0.3)}>
            <Txt x={0} y={30} s={96} c="#FFE27A">31 = 31</Txt>
          </Marcador>
          {t > tEm ? <g transform={`translate(830 640) scale(${back(prog(t, tEm, tEm + 0.25))}) rotate(${Math.sin(t * 6) * 8})`}><circle r={52} fill="#FF7A5A" /><Txt x={0} y={26} s={74} c="#fff">?</Txt></g> : null}
        </Cam>
      ) : (
        <Cam z={lerp(1.0, 1.05, prog(t, tPe, d))} fx={540} fy={1080}>
          <MesaArriba t={t} luz={0.5} />
          <Plato x={300} y={1150} /><Plato x={790} y={1150} />
          {gotasP.map((p, i) => <g key={i}><Gota t={t} f={i} x={p.x} y={p.y} s={0.9 + ver * 0.3} boca="o" /><path d={GOTA} transform={`translate(${p.x} ${p.y}) scale(${0.9 + ver * 0.3})`} fill="#2A1C08" opacity={0.85 * (1 - ver)} /></g>)}
          {gotasH.map((p, i) => <g key={`h${i}`}><Gota t={t} f={i} x={p.x} y={p.y} s={0.9 + ver * 0.4} boca="risa" /><path d={GOTA} transform={`translate(${p.x} ${p.y}) scale(${0.9 + ver * 0.4})`} fill="#2A1C08" opacity={0.85 * (1 - ver)} /></g>)}
          <Pechuga t={t} x={300} y={1140} s={0.8} brazos="lado" boca={ver > 0.3 ? 'o' : 'feliz'} mx={(bx - 300) / 600} sudor={ver} sq={golpe(t, tAl + 0.1, 0.3) * 0.6} />
          {HUEVOS5.map(([ex, ey], i) => <Huevo key={i} t={t} f={i} x={790 + ex * 0.85} y={1110 + ey * 0.85 + 30} s={0.5} boca={ver > 0.3 ? 'o' : 'feliz'} mx={clamp((bx - 790) / 400, -1, 1)} sudor={ver * 0.8} />)}
          <rect x={-600} y={-600} width={2280} height={3200} fill="#050A14" opacity={osc} mask="url(#phMk4)" />
          <ellipse cx={bx} cy={1150} rx={300} ry={340} fill="url(#phHalo)" opacity={0.35 * (1 - ver)} />
          {/* linterna en primer plano */}
          <g transform={`translate(540 1780) rotate(${Math.atan2(bx - 540, 630) * 180 / Math.PI})`}>
            <rect x={-46} y={-60} width={92} height={260} rx={20} fill="#2A2E36" />
            <path d="M-70 -60 L70 -60 L56 -130 L-56 -130 Z" fill="#4A505A" />
            <ellipse cx={0} cy={-130} rx={56} ry={14} fill="#FFF6D0" />
          </g>
        </Cam>
      )}
      <Vin />
    </g>
  );
};

// Rejilla metálica de enfriar (vista de lado)
const Rejilla: React.FC<{x: number; y: number; w: number}> = ({x, y, w}) => (
  <g filter="url(#phVMet)">
    <rect x={x - w / 2} y={y} width={w} height={12} rx={6} fill="url(#phMetal)" />
    {Array.from({length: Math.floor(w / 40)}, (_, i) => <rect key={i} x={x - w / 2 + 14 + i * 40} y={y - 4} width={6} height={20} fill="#B9C4CA" />)}
    <path d={`M${x - w / 2 + 20} ${y + 10} L${x - w / 2 + 6} ${y + 120} M${x + w / 2 - 20} ${y + 10} L${x + w / 2 - 6} ${y + 120}`} stroke="#B9C4CA" strokeWidth={10} strokeLinecap="round" />
  </g>
);
// Gotas que caen de A a un punto de destino entre t0 y t1 (n gotas)
const Lluvia: React.FC<{t: number; t0: number; t1: number; xs: number[]; y0: number; y1: number; n: number; dur?: number}> = ({t, t0, t1, xs, y0, y1, n, dur = 0.32}) => (
  <g>{Array.from({length: n}, (_, i) => {
    const st = t0 + (i / n) * (t1 - t0), q = prog(t, st, st + dur);
    if (q <= 0 || q >= 1) return null;
    return <Gota key={i} t={t} f={i} x={xs[i % xs.length] + (rnd(i, 9) - 0.5) * 30} y={lerp(y0, y1, easeIn(q))} s={0.85} boca="o" />;
  })}</g>
);

// e5 · «La pechuga trae menos de cuatro gramos de grasa.»
const EscGrasaPechuga: React.FC<E> = ({t, d, c}) => {
  const tTr = c('trae'), tCu = c('cuatro'), tGr = c('gramos');
  const b = t >= tCu;
  const z = b ? lerp(1.32, 1.4, prog(t, tCu, d)) : lerp(1.0, 1.05, prog(t, 0, tCu));
  const fy = b ? 1110 : 1080;
  const caidas = [tTr, tTr + 0.18, tTr + 0.36];
  const llegadas = caidas.filter((q) => t > q + 0.32).length;
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={z} fx={540} fy={fy}>
        <Azulejos t={t} />
        {/* paño colgado, molinillo, limón y maceta */}
        <g transform={`translate(110 900) rotate(${Math.sin(t * 1.2) * 2})`}><rect x={-10} y={-20} width={20} height={20} fill="#8A9AA4" /><path d="M-70 0 L70 0 L60 330 L-60 330 Z" fill="#F4EEDD" />{[0, 1, 2, 3].map((i) => <rect key={i} x={-66 + i * 2} y={50 + i * 70} width={128 - i * 4} height={18} fill="#E04A3A" opacity={0.8} />)}</g>
        <g transform="translate(900 1450)"><Sombra x={0} y={0} rx={70} /><rect x={-34} y={-200} width={68} height={200} rx={20} fill="#4A2A18" /><circle cx={0} cy={-214} r={22} fill="#C9CFD6" /></g>
        <g transform="translate(990 1430)" filter="url(#vBola)"><ellipse rx={56} ry={40} fill="#F7D33A" /><ellipse cx={56} cy={0} rx={12} ry={9} fill="#F7D33A" /></g>
        <Rejilla x={540} y={950} w={520} />
        <Pechuga t={t} x={540} y={850} s={0.95} boca={b ? 'risa' : 'feliz'} brazos={b ? 'ok' : 'lado'} mx={0} my={0.8} />
        <Lluvia t={t} t0={tTr} t1={tTr + 0.54} xs={[480, 560, 610]} y0={960} y1={1400} n={3} />
        <VasoGrasa t={t} x={540} y={1450} w={300} h={370} nivel={0.04 * llegadas} gotas={llegadas} />
        {b ? <g transform={`translate(540 1250) scale(${back(prog(t, tCu, tCu + 0.25))})`}><rect x={-120} y={-58} width={240} height={96} rx={26} fill="#2A1710" opacity={0.85} /><Txt x={0} y={22} s={68} c="#FFE27A">{'< 4 g'}</Txt></g> : null}
        {t > tGr ? <g transform={`translate(760 1180) scale(${back(prog(t, tGr, tGr + 0.25))})`}><rect x={-90} y={-40} width={180} height={76} rx={22} fill="#FFE27A" /><Txt x={0} y={16} s={48} c="#2A1710">3,6 g</Txt></g> : null}
        <Estallido x={540} y={1250} k={prog(t, tCu, tCu + 0.35)} r={200} />
        <g transform="translate(-40 1520)">{[0, 1, 2, 3, 4].map((i) => <path key={i} d="M0 0 C20 -40 60 -60 90 -40 C60 -10 30 0 0 0 Z" fill="#4C9A40" transform={`rotate(${-80 + i * 25 + Math.sin(t * 1.6 + i) * 4}) scale(2)`} />)}</g>
      </Cam>
      <Vin />
    </g>
  );
};

// e6 · «Y los cinco huevos... ¡atento a esa grasa!»
const EscGrasaHuevos: React.FC<E> = ({t, d, c}) => {
  const tCi = c('cinco'), tAt = c('atento');
  const b = t >= tAt;
  const z = b ? lerp(1.0, 1.06, prog(t, tAt, d)) : lerp(1.38, 1.45, prog(t, 0, tAt));
  const fy = b ? 1090 : 900;
  const nivel = 0.72 * ease(prog(t, 0.45, d));
  const xs = [300, 420, 540, 660, 780];
  const alarma = ease(prog(t, tAt - 0.2, tAt + 0.2));
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={z} fx={540} fy={fy}>
        <Azulejos t={t} ambar={0.35 + 0.55 * alarma} />
        <g transform="translate(940 560)"><rect x={-40} y={-10} width={80} height={40} rx={8} fill="#3A2A24" /><path d="M-40 0 Q-40 -70 0 -70 Q40 -70 40 0 Z" fill="#FF4A2A" opacity={0.6 + 0.4 * alarma} />
          {alarma > 0 ? <path d={`M0 -36 L${Math.cos(t * 8) * 700} ${-36 + Math.sin(t * 8) * 300} L${Math.cos(t * 8 + 0.4) * 700} ${-36 + Math.sin(t * 8 + 0.4) * 300} Z`} fill="#FF6A3A" opacity={0.18 * alarma} /> : null}
        </g>
        <Rejilla x={540} y={830} w={640} />
        <VasoGrasa t={t} x={540} y={1450} w={540} h={520} nivel={nivel} marcas={[['10', 0.32], ['20', 0.64]]} gotas={Math.min(8, Math.floor(nivel * 14))} agita={1} />
        <Lluvia t={t} t0={0.1} t1={d} xs={xs} y0={840} y1={1450 - 18 - 484 * nivel} n={34} dur={0.3} />
        {xs.map((x, i) => {
          const mira = t < tCi ? 0 : i < 2 ? 1 : i > 2 ? -1 : (Math.sin(t * 6) > 0 ? 1 : -1);
          return <Huevo key={i} t={t} f={i * 0.6} x={x} y={832} s={0.5} mitad r={Math.sin(t * 5 + i) * 4} boca={b ? 'o' : 'risa'} mx={b ? 0 : mira} my={b ? 1 : 0} mano={b && i === 2 ? 'boca' : 'nada'} sudor={b ? 1 : 0} sq={golpe(t, tCi + i * 0.06, 0.25)} />;
        })}
        {b ? <g transform={`translate(190 1150) scale(${back(prog(t, tAt, tAt + 0.25))}) rotate(${Math.sin(t * 10) * 6})`}><path d="M0 -70 L70 50 L-70 50 Z" fill="#FFD24A" stroke="#2A1710" strokeWidth={8} strokeLinejoin="round" /><Txt x={0} y={36} s={80} c="#2A1710">!</Txt></g> : null}
      </Cam>
      <Vin />
    </g>
  );
};

// Balanza de platillos: ang > 0 baja el lado derecho
const Balanza: React.FC<{t: number; x: number; y: number; ang: number; izq?: React.ReactNode; der?: React.ReactNode}> = ({t, x, y, ang, izq, der}) => {
  const a = ang * Math.PI / 180, L = 170;
  const pI = {x: -Math.cos(a) * L, y: -Math.sin(a) * L}, pD = {x: Math.cos(a) * L, y: Math.sin(a) * L};
  const plato = (p: P, k: number, hijo?: React.ReactNode) => (
    <g key={k}>
      <path d={`M${p.x} ${p.y} L${p.x - 90} ${p.y + 170} M${p.x} ${p.y} L${p.x + 90} ${p.y + 170}`} stroke="#C9A54A" strokeWidth={5} />
      <g transform={`translate(${p.x} ${p.y + 170})`}>{hijo}<path d="M-110 0 Q0 50 110 0 Z" fill="#E2B23A" /></g>
    </g>
  );
  return (
    <g transform={`translate(${x} ${y})`}>
      <g filter="url(#phVMet)"><rect x={-16} y={0} width={32} height={540} fill="#C9A54A" /><path d="M-110 560 L110 560 L80 520 L-80 520 Z" fill="#A8842A" /></g>
      <g filter="url(#phVMet)"><path d={`M${pI.x} ${pI.y} L${pD.x} ${pD.y}`} stroke="#E2B23A" strokeWidth={20} strokeLinecap="round" /><circle r={26} fill="#FFE07A" /></g>
      {plato(pI, 0, izq)}{plato(pD, 1, der)}
      <circle cx={0} cy={-36} r={8 + Math.abs(Math.sin(t * 2)) * 2} fill="#FFF3C0" opacity={0.6} />
    </g>
  );
};

// e7 · «Más de veintiséis gramos de grasa, contra menos de cuatro.»
const EscComparaGrasa: React.FC<E> = ({t, d, c}) => {
  const tVe = c('veintiséis'), tCo = c('contra'), tCu = c('cuatro');
  const b = t >= tCo;
  const z = b ? lerp(0.98, 1.03, prog(t, tCo, d)) : lerp(1.25, 1.3, prog(t, 0, tCo));
  const fx = b ? 540 : 760, fy = b ? 1060 : 1080;
  const ang = b ? 16 * easeOut(prog(t, tCo, tCo + 0.35)) + 3 * golpe(t, tCo + 0.35, 0.3) : Math.sin(t * 3) * 3;
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={z} fx={fx} fy={fy}>
        <rect x={-600} y={-600} width={1140} height={3200} fill="url(#phAzul)" />
        <rect x={540} y={-600} width={1140} height={3200} fill="url(#phAmbar)" />
        <path d={`M540 300 L${520 + Math.sin(t * 20) * 6} 700 L560 900 L${525 + Math.sin(t * 17) * 6} 1200 L540 1460`} stroke="#FFF3C0" strokeWidth={6} fill="none" opacity={0.5} />
        {Array.from({length: 12}, (_, i) => <circle key={i} cx={rnd(i, 101) * 1080} cy={520 + ((rnd(i, 102) * 900 + t * 30) % 900)} r={4 + rnd(i, 103) * 5} fill={i % 2 ? '#9FD4FF' : '#FFE27A'} opacity={0.3} />)}
        <rect x={-600} y={1460} width={2280} height={800} fill="url(#phMadV)" />
        <rect x={-600} y={1460} width={2280} height={12} fill="#FFE2B0" opacity={0.5} />
        <Balanza t={t} x={470} y={900} ang={ang}
          izq={<Pechuga t={t} x={0} y={-40} s={0.28} brazos="nada" boca="risa" />}
          der={<g>{[-50, 0, 50].map((x, i) => <Huevo key={i} t={t} f={i} x={x} y={-4} s={0.3} mitad boca="o" />)}</g>} />
        <VasoGrasa t={t} x={200} y={1460} w={220} h={320} nivel={0.12} gotas={3} />
        <VasoGrasa t={t} x={870} y={1460} w={300} h={620} nivel={0.88} gotas={5} agita={0.5} />
        <g transform={`translate(200 1060) scale(${b ? back(prog(t, tCu - 0.2, tCu + 0.05)) : 0})`}><rect x={-100} y={-46} width={200} height={84} rx={24} fill="#FFE27A" /><Txt x={0} y={18} s={56} c="#2A1710">3,6 g</Txt></g>
        <g transform={`translate(850 760) scale(${back(prog(t, tVe, tVe + 0.25)) * (1 + 0.1 * golpe(t, tCo, 0.3))})`}><rect x={-170} y={-62} width={340} height={110} rx={30} fill="#D2561A" stroke="#FFE27A" strokeWidth={6} /><Txt x={0} y={24} s={76} c="#fff">26,5 g</Txt></g>
        {b ? <g transform={`translate(540 1300) scale(${back(prog(t, tCo, tCo + 0.25))})`}><path d="M-160 0 L-60 -40 L-60 -16 L60 -16 L60 -40 L160 0 L60 40 L60 16 L-60 16 L-60 40 Z" fill="#FF4A3A" /></g> : null}
        <Estallido x={540} y={1300} k={prog(t, tCo, tCo + 0.35)} r={220} c="#FF8A6A" />
      </Cam>
      <Fuente x={540} y={1500} texto="USDA" k={prog(t, tVe, tVe + 0.3)} />
      <Vin />
    </g>
  );
};

// e8 · «Y en calorías: unas ciento sesenta y cinco contra casi trescientas noventa.»
const EscCalorias: React.FC<E> = ({t, d, c}) => {
  const tCa = c('calorías'), tUn = c('unas'), tCi = c('cinco'), tCo = c('contra'), tTr = c('trescientas'), tNo = c('noventa');
  const plano = t < tUn ? 0 : t < tCo ? 1 : 2;
  const z = plano === 0 ? lerp(1.0, 1.05, prog(t, 0, tUn)) : plano === 1 ? lerp(1.38, 1.44, prog(t, tUn, tCo)) : lerp(1.38, 1.46, prog(t, tCo, d));
  const fx = plano === 0 ? 540 : plano === 1 ? 320 : 770, fy = plano === 0 ? 1060 : 1010;
  const v1 = 165 * ease(prog(t, tCa, tCi + 0.1)), v2 = 388 * easeOut(prog(t, tCa, tNo + 0.3));
  const rojo = t > tTr ? 1 : 0;
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={z} fx={fx} fy={fy}>
        <Cuadros t={t} />
        <g transform="translate(540 1650)"><rect x={-60} y={-40} width={120} height={80} rx={20} fill="#fff" opacity={0.9} /></g>
        {[[80, 1560], [1000, 1540]].map(([x, y], i) => <g key={i} transform={`translate(${x} ${y})`}><rect x={-14} y={-160} width={28} height={190} rx={12} fill="url(#phMetal)" /><rect x={-30} y={-200} width={60} height={60} rx={20} fill="url(#phMetal)" /></g>)}
        <Plato x={300} y={1200} /><Plato x={790} y={1200} />
        <Pechuga t={t} x={300} y={1190} s={0.78} brazos={t > tCi ? 'ok' : 'lado'} boca={t > tCi ? 'risa' : 'feliz'} my={-1} />
        {HUEVOS5.map(([ex, ey], i) => <Huevo key={i} t={t} f={i} x={790 + ex * 0.85} y={1160 + ey * 0.85 + 30} s={0.5} boca={rojo ? 'o' : 'feliz'} my={-1} sudor={rojo} sq={golpe(t, tNo, 0.3)} />)}
        <Contador x={300} y={840} v={v1} vmax={400} s={0.78} />
        <Contador x={790} y={840} v={v2} vmax={400} s={0.78} rojo={rojo} />
        {t > tCi ? <g transform={`translate(300 680) scale(${back(prog(t, tCi, tCi + 0.25))})`}><rect x={-70} y={-34} width={140} height={60} rx={30} fill="#7CF0C0" /><Txt x={0} y={14} s={40} c="#0B3A26">STOP</Txt></g> : null}
        {[0, 1, 2].map((i) => <Llama key={i} t={t + i} x={680 + i * 110} y={1420 + (i % 2) * 20} s={rojo ? 0.9 + 0.2 * prog(t, tTr, tNo) : 0.5} />)}
        <Llama t={t} x={180} y={1420} s={0.45} />
        <Estallido x={790} y={760} k={prog(t, tNo, tNo + 0.35)} r={240} c="#FF6A3A" />
        <Estallido x={300} y={760} k={prog(t, tCi, tCi + 0.35)} r={220} c="#7CF0C0" />
      </Cam>
      <Fuente x={540} y={1500} texto="USDA" k={prog(t, tUn, tUn + 0.3)} />
      <Vin />
    </g>
  );
};

// e9 · «¡La misma proteína con menos de la mitad de calorías!»
const EscCampeona: React.FC<E> = ({t, d, c}) => {
  const tPr = c('proteína'), tCon = c('con'), tMi = c('mitad'), tCa = c('calorías');
  const b = t >= tCon;
  const corta = ease(prog(t, tMi - 0.15, tMi + 0.15));
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={b ? lerp(1.0, 1.05, prog(t, tCon, d)) : lerp(1.08, 1.14, prog(t, 0, tCon))} fx={540} fy={b ? 1060 : 1040}>
        <Ring t={t} luz={1} />
        {!b ? (
          <g>
            <ellipse cx={300} cy={1260} rx={240} ry={60} fill="url(#phFoco)" />
            <Pechuga t={t} x={300} y={1180} s={0.95} cinturon brazos="cruz" boca="feliz" mx={0.8} />
            {HUEVOS5.map(([ex, ey], i) => <Huevo key={i} t={t} f={i} x={790 + ex * 0.8} y={1180 + ey * 0.8} s={0.5} boca="feliz" mx={-0.8} />)}
            <Marcador x={540} y={720} w={620} s={back(prog(t, tPr - 0.1, tPr + 0.15))}>
              <Txt x={0} y={30} s={84} c="#9FD4FF">31 g = 31 g</Txt>
            </Marcador>
            <Estallido x={540} y={720} k={prog(t, tPr + 0.1, tPr + 0.45)} r={340} c="#9FD4FF" />
          </g>
        ) : (
          <g>
            <rect x={110} y={700} width={860} height={380} rx={40} fill="#0E1E28" opacity={0.9} stroke="#FFD24A" strokeWidth={8} />
            <Pechuga t={t} x={180} y={790} s={0.22} brazos="nada" />
            <rect x={250} y={755} width={264 * easeOut(prog(t, tCon, tCon + 0.3))} height={70} rx={20} fill="#7CF0C0" />
            <Txt x={534} y={810} s={52} c="#7CF0C0" a="start">165</Txt>
            {[-40, 0, 40].map((x, i) => <Huevo key={i} t={t} f={i} x={180 + x} y={955} s={0.24} />)}
            <rect x={250} y={895} width={310 * easeOut(prog(t, tCon, tCon + 0.3))} height={70} rx={20} fill="#FF7A3A" />
            <rect x={560} y={895} width={311 * easeOut(prog(t, tCon, tCon + 0.3))} height={70} rx={20} fill="#FF7A3A" transform={`translate(${corta * 30} ${corta * 26}) rotate(${corta * 6} 560 930)`} />
            <Txt x={830} y={1045} s={46} c="#FFB07A">388</Txt>
            {corta > 0 ? <path d="M560 860 L560 1000" stroke="#fff" strokeWidth={6} strokeDasharray="14 10" /> : null}
            <g transform={`translate(${lerp(980, 562, ease(prog(t, tMi - 0.4, tMi)))} 930) rotate(${-90 + Math.sin(t * 30) * 12 * (t < tMi + 0.1 ? 1 : 0)})`}>
              <circle cx={-30} cy={70} r={24} fill="none" stroke="#E04A3A" strokeWidth={12} /><circle cx={30} cy={70} r={24} fill="none" stroke="#E04A3A" strokeWidth={12} />
              <path d="M-20 50 L10 -70 L18 -66 L-8 52 Z" fill="url(#phMetal)" /><path d="M20 50 L-10 -70 L-18 -66 L8 52 Z" fill="url(#phMetal)" />
            </g>
            {t > tMi ? <g transform={`translate(540 1160) scale(${back(prog(t, tMi, tMi + 0.25))})`}><rect x={-260} y={-46} width={520} height={84} rx={42} fill="#FFD24A" /><Txt x={0} y={16} s={50} c="#2A1710">menos de la mitad</Txt></g> : null}
            <ellipse cx={300} cy={1440} rx={240} ry={60} fill="url(#phFoco)" />
            <Pechuga t={t} x={300} y={1360} s={0.78} cinturon brazos={t > tMi ? 'arriba' : 'cruz'} boca={t > tMi ? 'risa' : 'feliz'} sq={golpe(t, tMi, 0.3)} my={-0.6} />
            {HUEVOS5.map(([ex, ey], i) => <Huevo key={i} t={t} f={i} x={800 + ex * 0.65} y={1380 + ey * 0.65} s={0.42} boca="o" my={-0.8} sudor={t > tMi ? 1 : 0} />)}
            <Confeti t={t} t0={tCa} x={300} y={1200} n={30} />
          </g>
        )}
      </Cam>
      <Vin />
    </g>
  );
};

// Móvil pequeño de mano (dibujado aquí) con pantalla de enviar
const MovilMano: React.FC<{x: number; y: number; r?: number; s?: number; t: number; enviado?: number}> = ({x, y, r = 0, s = 1, t, enviado = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <rect x={-60} y={-110} width={120} height={220} rx={20} fill="#1A1A1A" />
    <rect x={-50} y={-98} width={100} height={196} rx={12} fill={enviado > 0.5 ? '#2F9468' : '#F4EEDD'} />
    <circle cx={0} cy={0} r={30} fill={enviado > 0.5 ? '#fff' : '#2F9468'} />
    <path d="M-12 -14 L16 0 L-12 14 L-6 0 Z" fill={enviado > 0.5 ? '#2F9468' : '#fff'} transform={`translate(0 ${Math.sin(t * 6) * 2})`} />
  </g>
);
const Avion: React.FC<{x: number; y: number; r?: number; s?: number}> = ({x, y, r = 0, s = 1}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <path d="M-80 0 L90 -40 L-30 30 Z" fill="#FFFFFF" /><path d="M-30 30 L90 -40 L-10 50 Z" fill="#D9E4EA" /><path d="M-80 0 L-30 30 L-40 10 Z" fill="#B9C4CA" />
  </g>
);

// e10 · «Mándaselo a quien cuenta su proteína solo en huevos.»
const EscEnvia: React.FC<E> = ({t, d, c}) => {
  const tMa = c('Mándaselo'), tQu = c('quien'), tSo = c('solo'), tHu = c('huevos');
  const b = t >= tSo;
  const vuela = easeIn(prog(t, tQu, tSo - 0.1));
  const av = {x: lerp(760, 880, vuela) + Math.sin(vuela * 6) * 30, y: lerp(1010, 600, vuela)};
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={b ? lerp(1.6, 1.7, prog(t, tSo, d)) : lerp(1.0, 1.06, prog(t, 0, tSo))} fx={b ? 380 : 540} fy={b ? 1110 : 1040}>
        <Salon t={t} />
        <Persona t={t} x={540} y={800} parte="cuerpo" camisa="#D0453A" />
        <Persona t={t} x={540} y={800} parte="frente" camisa="#D0453A" boca={t > tMa ? 'risa' : 'feliz'} mx={b ? -0.8 : 0.6} my={b ? 0.8 : 0.2} manoI={{x: -180, y: 330}} manoD={{x: 210, y: 220}}>
          <g transform="translate(-180 300)">
            <path d="M-150 -20 Q-150 110 0 110 Q150 110 150 -20 Z" fill="#E8E2D4" />
            {[-80, 0, 80].map((x, i) => <Huevo key={i} t={t} f={i} x={x} y={10 - (i === 1 ? 20 : 0)} s={0.42} boca={b ? 'risa' : 'feliz'} mano={b || t > tHu ? 'saluda' : 'nada'} my={-0.4} mx={0.5} />)}
            <path d="M-150 -20 Q-150 110 0 110 Q150 110 150 -20 Q0 20 -150 -20 Z" fill="#F4EEDD" />
            <path d="M-130 10 Q-90 70 -30 84" stroke="#fff" strokeWidth={10} fill="none" opacity={0.6} strokeLinecap="round" />
          </g>
          <MovilMano x={220} y={140} r={12} s={1} t={t} enviado={prog(t, tQu, tQu + 0.1)} />
        </Persona>
        {/* cáscaras */}
        {Array.from({length: 9}, (_, i) => <path key={i} d="M0 0 L30 -10 L40 14 L12 26 Z" fill="#F4EEDD" stroke="#D9CDB2" strokeWidth={3} transform={`translate(${120 + rnd(i, 111) * 840} ${1180 + rnd(i, 112) * 280}) rotate(${rnd(i, 113) * 360})`} />)}
        {t < tSo ? <Avion x={av.x} y={av.y} r={-20 + vuela * 10} s={1 - vuela * 0.5} /> : null}
        {t > tMa && t < tSo ? <g transform={`translate(760 1260) scale(${back(prog(t, tMa, tMa + 0.25))})`}><rect x={-170} y={-46} width={340} height={84} rx={42} fill="#2F9468" /><Txt x={0} y={14} s={46} c="#fff">Mándaselo</Txt></g> : null}
        {t > tSo ? <Rot x={420} y={1300} ax={380} ay={1120} k={prog(t, tSo, tSo + 0.2)}>solo huevos</Rot> : null}
      </Cam>
      <Vin />
    </g>
  );
};

// e11 · «Hoy mismo mira proteína, grasa y calorías juntas.»
const EscRegla: React.FC<E> = ({t, d, c}) => {
  const tMi = c('mira'), tPr = c('proteína'), tGr = c('grasa'), tCa = c('calorías'), tJu = c('juntas');
  const b = t >= tGr;
  const tics = [tPr, tGr, tCa];
  const xs = [290, 540, 790];
  const cierra = ease(prog(t, tJu - 0.05, tJu + 0.2));
  const lap = t < tPr ? {x: 900, y: 1500} : t < tGr ? {x: 290, y: 1180} : t < tCa ? {x: 540, y: 1180} : {x: 790, y: 1180};
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={b ? lerp(1.18, 1.24, prog(t, tGr, d)) : lerp(1.0, 1.05, prog(t, 0, tGr))} fx={b ? 600 : 540} fy={b ? 1080 : 1060} rot={b ? 2 : 0}>
        <MesaArriba t={t} mantel="#E9DCC0" y0={820} y1={1480} />
        <Pechuga t={t} x={60} y={1050} s={0.8} r={70} brazos="nada" boca={cierra > 0.5 ? 'risa' : 'feliz'} mx={1} />
        <Huevo t={t} x={1050} y={1100} s={0.7} r={-70} boca={cierra > 0.5 ? 'risa' : 'feliz'} mx={-1} />
        <g transform={`translate(540 1060) scale(${back(prog(t, 0, 0.25))}) rotate(${-2 + golpe(t, tMi, 0.3) * 2})`}>
          <rect x={-410} y={-330} width={840} height={660} rx={30} fill="#000" opacity={0.3} transform="translate(14 18)" />
          <rect x={-420} y={-340} width={840} height={660} rx={30} fill="#FFFDF6" />
          <rect x={-420} y={-340} width={840} height={20} rx={10} fill="#2A1710" />
          {[-125, 125].map((x) => <line key={x} x1={x} x2={x} y1={-300} y2={290} stroke="#D9CDB2" strokeWidth={4} />)}
        </g>
        {xs.map((x, i) => {
          const k = back(prog(t, 0.05 + i * 0.1, 0.3 + i * 0.1));
          const tk = prog(t, tics[i], tics[i] + 0.25);
          return (
            <g key={i}>
              <g transform={`translate(${x} 900) scale(${k * (1 + 0.15 * golpe(t, tics[i], 0.3))})`}>
                {i === 0 ? <Bolita t={t} x={0} y={0} s={2.6} /> : i === 1 ? <Gota t={t} x={0} y={0} s={2.3} /> : <Llama t={t} x={0} y={0} s={1.2} />}
              </g>
              <Txt x={x} y={1080} s={44} c="#2A1710">{['Proteína', 'Grasa', 'Calorías'][i]}</Txt>
              <rect x={x - 50} y={1130} width={100} height={100} rx={18} fill="none" stroke="#2A1710" strokeWidth={6} />
              {tk > 0 ? <path d={`M${x - 32} ${1180} L${x - 8} ${1206} L${x + 38} ${1146}`} stroke="#2F9468" strokeWidth={16} fill="none" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="120" strokeDashoffset={120 * (1 - tk)} /> : null}
            </g>
          );
        })}
        {/* cuerda que une los tres y candado */}
        <path d={`M290 980 Q415 ${1010 + 30 * (1 - cierra)} 540 980 Q665 ${1010 + 30 * (1 - cierra)} 790 980`} stroke="#C9604A" strokeWidth={10} fill="none" strokeDasharray={t > tCa - 0.2 ? 'none' : '20 16'} opacity={clamp(prog(t, tCa - 0.3, tCa))} />
        <g transform={`translate(540 1300) scale(${back(prog(t, tCa, tCa + 0.25))})`}>
          <path d={`M-30 ${-10 - 30 * (1 - cierra)} L-30 -46 Q-30 -80 0 -80 Q30 -80 30 -46 L30 -10`} stroke="#B9C4CA" strokeWidth={14} fill="none" transform={`translate(0 ${-20 * (1 - cierra)})`} />
          <rect x={-50} y={-14} width={100} height={84} rx={16} fill="#E2B23A" />
          <circle cx={0} cy={22} r={10} fill="#6E4A10" />
        </g>
        <Estallido x={540} y={1300} k={prog(t, tJu + 0.15, tJu + 0.5)} r={170} c="#7CF0C0" />
        <g transform={`translate(${lap.x + 40} ${lap.y - 60}) rotate(30)`}><rect x={-12} y={-150} width={24} height={150} fill="#F2B544" /><path d="M-12 0 L12 0 L0 30 Z" fill="#E9C9A0" /><rect x={-12} y={-170} width={24} height={20} fill="#E86A8A" /></g>
      </Cam>
      <Vin />
    </g>
  );
};

// e12 · «Y apuntar eso a mano, cada comida, cansa hasta rendirte.»
const EscProblema: React.FC<E> = ({t, d, c}) => {
  const tCa = c('cada'), tCn = c('cansa'), tRe = c('rendirte');
  const b = t >= tCa;
  const baja = easeIn(prog(t, tRe - 0.05, tRe + 0.3));
  const escribe = t < tRe ? Math.sin(t * 22) * 10 : 0;
  const lapCae = prog(t, tRe + 0.1, tRe + 0.45);
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={b ? lerp(1.28, 1.36, prog(t, tCa, d)) : lerp(1.0, 1.05, prog(t, 0, tCa))} fx={540} fy={b ? 1010 : 1040}>
        <CocinaLado t={t} nevera={1} />
        {/* hojas de calendario volando (detrás de la persona) */}
        {['LUN', 'MAR', 'MIÉ', 'JUE', 'VIE'].map((dia, i) => {
          const q = prog(t, tCa + i * 0.12, tCa + 0.9 + i * 0.12);
          if (q <= 0 || q >= 1) return null;
          return <g key={i} transform={`translate(${lerp(-100, 1180, q)} ${660 + i * 40 + Math.sin(q * 8 + i) * 30}) rotate(${q * 300 + i * 30})`}><rect x={-60} y={-70} width={120} height={140} rx={10} fill="#FFFDF6" /><rect x={-60} y={-70} width={120} height={36} rx={10} fill="#E04A3A" /><Txt x={0} y={30} s={44} c="#2A1710">{dia}</Txt></g>;
        })}
        <Persona t={t} x={540} y={800} parte="cuerpo" baja={baja} />
        {/* sobre la mesa: plato, libreta, calculadora */}
        <g transform="translate(220 1185)"><ellipse rx={130} ry={36} fill="#F4F1EA" /><ellipse rx={96} ry={24} fill="#fff" /><Pechuga t={t} x={-30} y={-30} s={0.3} brazos="nada" boca="triste" mx={1} /><Huevo t={t} x={50} y={-6} s={0.3} boca="triste" mx={1} /></g>
        <g transform="translate(560 1190)">
          <path d="M-200 -36 L200 -36 L230 40 L-230 40 Z" fill="#FFFDF6" /><line x1={0} y1={-36} x2={0} y2={40} stroke="#D9CDB2" strokeWidth={4} />
          {Array.from({length: 6}, (_, i) => <g key={i}><line x1={-190 + (i % 2) * 210} x2={-30 + (i % 2) * 210} y1={-22 + Math.floor(i / 2) * 20} y2={-22 + Math.floor(i / 2) * 20} stroke="#3A6EA5" strokeWidth={4} opacity={prog(t, i * 0.25, i * 0.25 + 0.2)} /><line x1={-170 + (i % 2) * 210} x2={-60 + (i % 2) * 210} y1={-16 + Math.floor(i / 2) * 20} y2={-28 + Math.floor(i / 2) * 20} stroke="#E04A3A" strokeWidth={5} opacity={prog(t, 0.3 + i * 0.3, 0.4 + i * 0.3)} /></g>)}
        </g>
        <g transform="translate(860 1175)"><rect x={-70} y={-40} width={140} height={90} rx={12} fill="#3A4048" /><rect x={-56} y={-30} width={112} height={26} rx={4} fill="#9FC48A" />{Array.from({length: 8}, (_, i) => <rect key={i} x={-52 + (i % 4) * 28} y={4 + Math.floor(i / 4) * 20} width={20} height={14} rx={3} fill="#C9CFD6" />)}</g>
        <Persona t={t} x={540} y={800} parte="frente" cansado={lerp(0.5, 1, prog(t, 0, tCn))} baja={baja} boca={t > tCn ? 'triste' : 'feliz'} mx={0.2} my={1} manoI={{x: -170, y: 390}} manoD={{x: lerp(90 + escribe, 170, baja), y: 380}}>
          {lapCae < 1 ? <g transform={`translate(${lerp(110 + escribe, 260, lapCae)} ${lerp(340, 400, lapCae)}) rotate(${lerp(30, 100, lapCae)})`}><rect x={-10} y={-120} width={20} height={120} fill="#F2B544" /><path d="M-10 0 L10 0 L0 26 Z" fill="#E9C9A0" /></g> : null}
        </Persona>
        {/* papeles arrugados en el suelo */}
        <g filter="url(#vMiga)">{[[150, 1470, 0], [420, 1540, 1], [700, 1450, 2], [880, 1520, 3]].map(([x, y, i]) => <g key={i} transform={`translate(${x} ${y}) rotate(${i * 50})`}><path d={blob(46, 9, i + 3, 0.5)} fill="#F4EEDD" /><path d="M-26 -8 L-4 -20 L8 4 L26 -6 M-14 14 L6 4 L20 18" fill="none" stroke="#B9AE96" strokeWidth={4} /></g>)}</g>
        <g transform="translate(980 1480) rotate(-20)"><rect x={-60} y={-40} width={120} height={80} fill="#FFFDF6" /><line x1={-44} x2={40} y1={-14} y2={-14} stroke="#3A6EA5" strokeWidth={4} /><line x1={-44} x2={30} y1={8} y2={8} stroke="#3A6EA5" strokeWidth={4} /><line x1={-40} x2={36} y1={14} y2={-20} stroke="#E04A3A" strokeWidth={5} /></g>
        {t > tRe ? <Txt x={720} y={980} s={60} c="#9FD4FF" o={prog(t, tRe + 0.2, tRe + 0.4)}>z z z</Txt> : null}
      </Cam>
      <Vin />
    </g>
  );
};

const COMIDAS = [
  {momento: 'Comida', nombre: 'Pechuga 100 g', kcal: '165 kcal', prot: '31 g prot'},
  {momento: 'Cena', nombre: '5 huevos duros', kcal: '388 kcal', prot: '31 g prot'},
];
const IconoPech: React.FC<{t: number}> = ({t}) => <Pechuga t={t} x={0} y={0} s={0.28} brazos="nada" />;
const IconoHuevo: React.FC<{t: number}> = ({t}) => <Huevo t={t} x={0} y={36} s={0.34} />;

// e13 · «Con Caluru las calorías y la proteína ya vienen contadas, y comes tranquilo.»
const EscCaluru: React.FC<E> = ({t, d, c}) => {
  const tCal = c('calorías'), tPr = c('proteína'), tCo = c('contadas'), tTr = c('tranquilo');
  const b = t >= tCo;
  const comidas = [{...COMIDAS[0], icono: <IconoPech t={t} />}, {...COMIDAS[1], icono: <IconoHuevo t={t} />}];
  const pantalla = <PantallaMacros t={t + 2} tItems={0} tBarras={1e9} comidas={comidas} barras={[]} />;
  return (
    <g>
      <LuzDefs /><MisDefs />
      {!b ? (
        <Cam z={lerp(1.0, 1.05, prog(t, 0, tCo))} fx={540} fy={1000}>
          <CocinaLado t={t} calida={1} />
          <ellipse cx={540} cy={1000} rx={560} ry={700} fill="url(#phHaloV)" opacity={0.5} />
          <Movil id="e13a" x={540} y={1010} s={0.72} r={-2} brillo={golpe(t, tCal, 0.4) + golpe(t, tPr, 0.4)} latido={golpe(t, 0.25, 0.4)}>{pantalla}
            <g transform="translate(0 250)">
              <circle r={210} fill="#E8E2D4" /><circle r={160} fill="#fff" stroke="#E2DCCF" strokeWidth={5} />
              <Pechuga t={t} x={-50} y={-10} s={0.5} r={-8} brazos="nada" boca="risa" mx={0.5} />
              <Huevo t={t} x={90} y={70} s={0.42} mitad boca="risa" mx={-0.5} />
            </g>
            {[[tCal, -366], [tPr, -186]].map(([tk, y], i) => t > tk ? <g key={i} transform={`translate(-300 ${y}) scale(${back(prog(t, tk, tk + 0.25))})`}><circle r={30} fill="#2F9468" /><path d="M-14 0 L-4 12 L16 -12" stroke="#fff" strokeWidth={8} fill="none" strokeLinecap="round" strokeLinejoin="round" /></g> : null)}
          </Movil>
          {t > tCal ? <g transform={`translate(830 760) scale(${back(prog(t, tCal, tCal + 0.25))})`}><Llama t={t} x={0} y={0} s={0.9} /></g> : null}
          {t > tPr ? <g transform={`translate(250 760) scale(${back(prog(t, tPr, tPr + 0.25))})`}><Bolita t={t} x={0} y={0} s={2} /></g> : null}
          <Pechuga t={t} x={170} y={1420} s={0.62} r={-10} brazos="arriba" boca="risa" mx={0.6} my={-1} />
          <Huevo t={t} x={880} y={1480} s={0.62} r={8} boca="risa" mx={-0.6} my={-1} mano="saluda" />
        </Cam>
      ) : (
        <Cam z={lerp(1.12, 1.2, prog(t, tCo, d))} fx={540} fy={1000}>
          <CocinaLado t={t} calida={1} />
          <Persona t={t} x={480} y={800} parte="cuerpo" />
          <g transform="translate(200 1185)"><ellipse rx={130} ry={36} fill="#F4F1EA" /><ellipse rx={96} ry={24} fill="#fff" /><Pechuga t={t} x={-30} y={-32} s={0.32} brazos="arriba" boca="risa" mx={1} /><Huevo t={t} x={50} y={-6} s={0.32} boca="risa" mx={1} /></g>
          <g transform="translate(830 1190)"><path d="M-110 -30 L110 -30 L120 30 L-120 30 Z" fill="#3A6EA5" /><rect x={-114} y={-34} width={10} height={64} fill="#2A4E7A" /></g>
          <g transform="translate(960 1150)"><path d="M-40 -50 L40 -50 L34 40 L-34 40 Z" fill="#E86A4A" /><rect x={-6} y={-150} width={14} height={110} fill="#F2B544" transform="rotate(8)" /></g>
          <Persona t={t} x={480} y={800} parte="frente" boca="risa" mx={0.6} my={0.4} relaja={ease(prog(t, tTr, tTr + 0.4))} manoI={{x: -160, y: 380}} manoD={{x: 210, y: 290}}>
            <Movil id="e13b" x={220} y={140} s={0.3} r={8} brillo={golpe(t, tCo, 0.5)}>{pantalla}</Movil>
          </Persona>
          <Vaho t={t} x={200} y={1140} w={120} alto={260} o={0.4} />
          {Array.from({length: 6}, (_, i) => { const q = prog(t, tCo + i * 0.08, tCo + 0.6 + i * 0.08); return q > 0 && q < 1 ? <circle key={i} cx={700 + Math.cos(i) * 140 * q} cy={900 - q * 200 + Math.sin(i) * 60} r={10} fill="#7CF0C0" opacity={1 - q} /> : null; })}
        </Cam>
      )}
      <Vin />
    </g>
  );
};

// e14 · «Si tienes iPhone, comenta APP y te envío Caluru.»
const EscCTA: React.FC<E> = ({t, d, c}) => {
  const tIp = c('iPhone'), tCo = c('comenta'), tApp = c('APP'), tEn = c('envío');
  const vuelve = ease(prog(t, d - 0.5, d));
  const z = lerp(lerp(1.0, 1.07, ease(prog(t, 0, d - 0.5))), 1.0, vuelve);
  const comidas = [{...COMIDAS[0], icono: <IconoPech t={t} />}, {...COMIDAS[1], icono: <IconoHuevo t={t} />}];
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={z} fx={540} fy={1000}>
        <Verde t={t} />
        <Movil id="e14" x={540} y={1130} s={0.44} r={-3} latido={golpe(t, tIp, 0.4)} brillo={golpe(t, tEn, 0.5)}>
          <PantallaMacros t={t + 2} tItems={0} tBarras={1e9} comidas={comidas} barras={[]} />
        </Movil>
        <g transform={`translate(540 ${650}) scale(${(0.9 + 0.1 * back(prog(t, 0, 0.25))) * (1 + 0.08 * golpe(t, tCo, 0.3) + 0.12 * golpe(t, tApp, 0.3))})`}>
          <path d="M-250 100 L-270 170 L-180 100 Z" fill="#F4EEDD" />
          <rect x={-360} y={-110} width={720} height={220} rx={60} fill="#F4EEDD" />
          <g transform="translate(-260 0)"><circle r={70} fill="#fff" /><Pechuga t={t} x={0} y={6} s={0.3} brazos="nada" /></g>
          <Txt x={70} y={56} s={150} c="#1E6A4A" ls={10}>APP</Txt>
        </g>
        <Estallido x={540} y={650} k={prog(t, tApp, tApp + 0.35)} r={420} c="#FFF3C0" />
        <Pechuga t={t} x={180} y={1300} s={0.62} r={-8} brazos="arriba" boca="risa" mx={0.6} my={-0.6} sq={golpe(t, tApp, 0.3)} />
        {[[830, 1360], [910, 1280], [750, 1300]].map(([x, y], i) => <Huevo key={i} t={t} f={i} x={x} y={y} s={0.5} boca="risa" mx={-0.6} my={-0.6} mano="saluda" sq={golpe(t, tApp + i * 0.06, 0.3)} />)}
        <TarjetaCaluru t={t} t0={tEn} x={540} y={1250} desde="abajo" sub="enlace enviado ✓" s={0.95} />
        <Txt x={540} y={1530} s={64} c="#FFFDF4">Comenta APP</Txt>
      </Cam>
      <Vin />
    </g>
  );
};

export const tramos: Tramo[] = [
  {de: 0, a: 0, C: EscGancho},
  {de: 1, a: 1, C: EscBascula},
  {de: 2, a: 2, C: EscPechugaDentro},
  {de: 3, a: 3, C: EscHuevosDentro},
  {de: 4, a: 4, C: EscLinterna},
  {de: 5, a: 5, C: EscGrasaPechuga},
  {de: 6, a: 6, C: EscGrasaHuevos},
  {de: 7, a: 7, C: EscComparaGrasa},
  {de: 8, a: 8, C: EscCalorias},
  {de: 9, a: 9, C: EscCampeona},
  {de: 10, a: 10, C: EscEnvia},
  {de: 11, a: 11, C: EscRegla},
  {de: 12, a: 12, C: EscProblema},
  {de: 13, a: 13, C: EscCaluru},
  {de: 14, a: 14, C: EscCTA},
];
