import React from 'react';
import {Cam, Txt, Fuente, back, clamp, ease, easeIn, easeOut, golpe, lerp, prog, rnd, E, Tramo} from '../base';
import {LuzDefs, Vol, G, Sombra, Vaho, Vin, Cara, blob, Rot, Boca} from '../luz';
import {Movil, PantallaPlan, ComentarioAPP} from '../kit';

// EL TALLER DE LA MERIENDA · yogur griego · paleta: azul griego, blanco yogur, miel, rosa estómago
const AZ = '#2C63C6', AZO = '#163C86', MIEL = '#F2B544', TIN = '#2A1710';

const MisDefs: React.FC = () => (
  <defs>
    <Vol id="ygVCup" b={16} s="#6E7896" so={0.42} lo={0.75} e={0.6} ex={30} />
    <Vol id="ygVHuevo" b={18} s="#9A6A38" so={0.45} lo={0.6} e={0.5} ex={30} />
    <Vol id="ygVRosa" b={14} s="#6A1430" so={0.5} lo={0.4} e={0.5} ex={26} />
    <Vol id="ygVPiel" b={14} s="#9A5A3A" so={0.4} lo={0.45} e={0.3} ex={26} />
    <Vol id="ygVMueble" b={10} s="#2A1E18" so={0.45} lo={0.4} e={0.45} ex={30} />
    <Vol id="ygVGrumo" b={12} s="#B08A6A" so={0.4} lo={0.7} e={0.5} ex={24} tex={['0.04', 2.4]} />
    <linearGradient id="ygCup" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#D6D2C8" /><stop offset="0.35" stopColor="#FFFFFF" /><stop offset="1" stopColor="#C9C3B6" /></linearGradient>
    <linearGradient id="ygAzul" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#1A4598" /><stop offset="0.35" stopColor="#3B7BE0" /><stop offset="1" stopColor="#143780" /></linearGradient>
    <G id="ygCrema" c={[[0, '#FFFFFF'], [0.6, '#FBF6EA'], [1, '#E4D9C2']]} />
    <G id="ygHuevo" c={[[0, '#FFF6E6'], [0.55, '#F3D7AE'], [1, '#C9935C']]} />
    <G id="ygManz" c={[[0, '#FF9A7A'], [0.5, '#E0362A'], [1, '#8E1A16']]} />
    <G id="ygGota" c={[[0, '#FFFDE0', 0.95], [0.6, '#EAE58A', 0.85], [1, '#B5AE44', 0.95]]} />
    <G id="ygAcido" c={[[0, '#FFE7B0'], [0.5, '#FFA23A'], [1, '#D9650E']]} />
    <G id="ygGalleta" c={[[0, '#F4C47A'], [0.7, '#D9903E'], [1, '#9E5A22']]} />
    <G id="ygFresa" c={[[0, '#FF8A8A'], [0.6, '#E02A3A'], [1, '#8E0F1E']]} />
    <G id="ygArand" c={[[0, '#8A9AE0'], [0.6, '#3A3E9A'], [1, '#1A1A50']]} />
    <G id="ygHalo" cx="50%" cy="50%" r="50%" c={[[0, '#FFF1C4', 0.8], [0.5, '#FFD98A', 0.35], [1, '#FFD98A', 0]]} />
    <G id="ygHaloAz" cx="50%" cy="50%" r="50%" c={[[0, '#CFE3FF', 0.85], [0.5, '#7FB0FF', 0.35], [1, '#7FB0FF', 0]]} />
    <G id="ygHaloFrio" cx="50%" cy="50%" r="50%" c={[[0, '#F2FAFF', 0.95], [0.45, '#BFE4FF', 0.45], [1, '#BFE4FF', 0]]} />
    <G id="ygMus" c={[[0, '#FF9AA0'], [0.5, '#D9465A'], [1, '#7E1A2C']]} />
    <G id="ygEst" cx="50%" cy="45%" r="70%" c={[[0, '#FFB3C0'], [0.45, '#E0607A'], [0.8, '#9A2444'], [1, '#4A0C22']]} />
    <G id="ygCuerpo" cx="50%" cy="45%" r="75%" c={[[0, '#4F8FE6'], [0.5, '#1E4A9A'], [1, '#0A1A44']]} />
    <G id="ygVitrina" cx="50%" cy="55%" r="70%" c={[[0, '#3F79D6'], [0.55, '#183C82'], [1, '#081638']]} />
    <G id="ygSol" cx="50%" cy="50%" r="50%" c={[[0, '#FFF8DA', 1], [0.4, '#FFE39A', 0.6], [1, '#FFC860', 0]]} />
    <linearGradient id="ygPared" x1="0" y1="0" x2="0.35" y2="1"><stop offset="0" stopColor="#5E3424" /><stop offset="0.4" stopColor="#C9773F" /><stop offset="1" stopColor="#F3BF78" /></linearGradient>
    <linearGradient id="ygCielo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFC97A" /><stop offset="0.6" stopColor="#FFE6A8" /><stop offset="1" stopColor="#FFB45E" /></linearGradient>
    <linearGradient id="ygRayo" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#FFF4D0" stopOpacity="0.55" /><stop offset="1" stopColor="#FFF4D0" stopOpacity="0" /></linearGradient>
    <linearGradient id="ygMadera" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#C98A52" /><stop offset="0.4" stopColor="#A8693A" /><stop offset="1" stopColor="#6E3E1E" /></linearGradient>
    <linearGradient id="ygMarmol" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#F4EFE6" /><stop offset="1" stopColor="#C9C0B0" /></linearGradient>
    <linearGradient id="ygNoche" x1="0" y1="0" x2="0.3" y2="1"><stop offset="0" stopColor="#0A1024" /><stop offset="0.5" stopColor="#1A2848" /><stop offset="1" stopColor="#2A3A5E" /></linearGradient>
    <linearGradient id="ygCalida" x1="0" y1="0" x2="0.3" y2="1"><stop offset="0" stopColor="#4A2414" /><stop offset="0.5" stopColor="#B8642E" /><stop offset="1" stopColor="#F0B064" /></linearGradient>
    <linearGradient id="ygOfi" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2C3A5A" /><stop offset="0.6" stopColor="#5A6A8A" /><stop offset="1" stopColor="#8A93A8" /></linearGradient>
    <linearGradient id="ygAtard" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#6A4AA0" /><stop offset="0.5" stopColor="#FF8A5A" /><stop offset="1" stopColor="#FFD08A" /></linearGradient>
    <linearGradient id="ygSuper" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0E2A3A" /><stop offset="0.5" stopColor="#1E5A70" /><stop offset="1" stopColor="#2E7A8A" /></linearGradient>
    <linearGradient id="ygVidrio" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#fff" stopOpacity="0.28" /><stop offset="0.3" stopColor="#fff" stopOpacity="0.06" /><stop offset="1" stopColor="#fff" stopOpacity="0.18" /></linearGradient>
    <linearGradient id="ygMetal" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#5A6068" /><stop offset="0.4" stopColor="#C8CED6" /><stop offset="1" stopColor="#4A5058" /></linearGradient>
    <linearGradient id="ygCamisa" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#1E8A6A" /><stop offset="0.45" stopColor="#36B08A" /><stop offset="1" stopColor="#166A50" /></linearGradient>
    <pattern id="ygAzulejo" width="90" height="90" patternUnits="userSpaceOnUse"><rect width="90" height="90" fill="#9FB6DA" /><rect x="3" y="3" width="84" height="84" rx="6" fill="#E6EEF9" /><path d="M45 18 L72 45 L45 72 L18 45 Z" fill="#3B6FC2" opacity="0.55" /><circle cx="45" cy="45" r="8" fill="#F2B544" opacity="0.8" /><rect x="9" y="9" width="30" height="9" rx="4" fill="#fff" opacity="0.7" /></pattern>
    <pattern id="ygCuadros" width="70" height="70" patternUnits="userSpaceOnUse"><rect width="70" height="70" fill="#F7F2E6" /><rect width="35" height="70" fill="#4A7FD0" opacity="0.5" /><rect width="70" height="35" fill="#4A7FD0" opacity="0.5" /></pattern>
    <pattern id="ygTrama" width="16" height="16" patternUnits="userSpaceOnUse"><rect width="16" height="16" fill="#FBF7EE" /><path d="M0 8 H16 M8 0 V16" stroke="#D9CFBC" strokeWidth="2.5" /></pattern>
  </defs>
);

const sw = (t: number, k: number, f = 2, ph = 0) => Math.sin(t * f + ph) * k;

// ───────────────────────── piezas ─────────────────────────
// Griego: vaso de yogur griego (blanco y azul con meandro), corona de laurel y crema que asoma. ver = corte transparente con la proteína dentro
const CUP = 'M-160 -360 L-128 -18 Q-126 0 -104 0 L104 0 Q126 0 128 -18 L160 -360 Z';
const VENT = 'M-138 -330 L-112 -40 L112 -40 L138 -330 Z';
const BLQ_IN: [number, number][] = [[-80, -300], [-20, -280], [50, -305], [95, -260], [-95, -230], [-35, -205], [30, -225], [85, -180], [-75, -150], [-10, -130], [60, -120], [-60, -80], [10, -70], [70, -65]];
const Laurel: React.FC<{s?: number}> = ({s = 1}) => (
  <g transform={`scale(${s})`} filter="url(#vHoja)">
    {[-1, 1].map((l) => (
      <g key={l}>
        <path d={`M${l * 10} -392 Q${l * 100} -420 ${l * 168} -372`} stroke="#5A7A2A" strokeWidth={7} fill="none" strokeLinecap="round" />
        {Array.from({length: 7}, (_, i) => {
          const u = (i + 0.5) / 7, x = l * lerp(14, 162, u), y = -392 - Math.sin(u * Math.PI) * 22 + u * 18;
          return <g key={i} transform={`translate(${x} ${y}) rotate(${l * (-30 + u * 70) + (i % 2 ? -50 : 50) * l})`}><ellipse rx={26} ry={11} fill={i % 2 ? '#7DB04A' : '#9CC75A'} /><path d="M-20 0 H20" stroke="#4E7A26" strokeWidth={3} /></g>;
        })}
      </g>
    ))}
    <circle cx={0} cy={-396} r={12} fill={MIEL} />
  </g>
);
type PG = {t: number; x: number; y: number; s?: number; r?: number; boca?: Boca; mx?: number; my?: number; ver?: number; brillo?: number; sq?: number; corona?: boolean; sudor?: number; cejas?: number};
const Griego: React.FC<PG> = ({t, x, y, s = 1, r = 0, boca = 'feliz', mx = 0, my = 0, ver = 0, brillo = 0, sq = 0, corona = true, sudor = 0, cejas = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s * (1 - sq * 0.07)} ${s * (1 + sq * 0.09)})`}>
    <g filter="url(#ygVCup)">
      <path d={CUP} fill="url(#ygCup)" />
      <path d="M-145.5 -205 L-136 -105 L136 -105 L145.5 -205 Z" fill="url(#ygAzul)" />
      <path d="M-145 -196 L145 -196 M-137 -114 L137 -114" stroke="#fff" strokeWidth={4} opacity={0.8} />
      {[-3, -2, -1, 0, 1, 2, 3].map((i) => <path key={i} d={`M${i * 38 - 14} -124 v-56 h28 v38 h-14 v-18`} stroke="#fff" strokeWidth={5} fill="none" strokeLinejoin="round" opacity={0.9} />)}
      <ellipse cx={0} cy={-360} rx={166} ry={30} fill="#EDE8DC" />
      <path d="M-150 -364 Q-136 -404 -76 -398 Q-40 -446 6 -420 Q54 -452 98 -404 Q148 -402 150 -364 Q0 -340 -150 -364 Z" fill="url(#ygCrema)" />
      <path d="M-40 -418 Q-6 -432 22 -412" stroke="#E2D6BE" strokeWidth={6} fill="none" strokeLinecap="round" />
    </g>
    {ver > 0 ? (
      <g opacity={ver}>
        <path d={VENT} fill="url(#ygCrema)" />
        {Array.from({length: 22}, (_, i) => <circle key={`c${i}`} cx={-110 + rnd(i, 61) * 220} cy={-320 + rnd(i, 62) * 270} r={6 + rnd(i, 63) * 10} fill="#EDE3CC" opacity={0.7} />)}
        {brillo > 0 ? BLQ_IN.map(([bx, by], i) => <circle key={`h${i}`} cx={bx} cy={by} r={36} fill="url(#ygHaloAz)" opacity={brillo} />) : null}
        {BLQ_IN.map(([bx, by], i) => <Bloque key={i} x={bx + sw(t, 3, 3, i)} y={by + sw(t, 3, 2.4, i * 2)} s={0.62} r={rnd(i, 64) * 40 - 20} />)}
        <path d={VENT} fill="url(#ygVidrio)" stroke="#A9C6EE" strokeWidth={6} />
      </g>
    ) : null}
    <Cara t={t} x={0} y={-292} s={0.58} mx={mx} my={my} boca={boca} sep={74} />
    {cejas !== 0 ? <path d={`M-62 ${-334 - cejas * 8} L-24 ${-326 + cejas * 4} M24 ${-326 + cejas * 4} L62 ${-334 - cejas * 8}`} stroke={TIN} strokeWidth={7} strokeLinecap="round" /> : null}
    {corona ? <Laurel /> : null}
    {sudor > 0 ? [0, 1].map((i) => { const q = (t * 1.4 + i * 0.5) % 1; return <path key={i} d="M0 -16 Q10 0 0 8 Q-10 0 0 -16 Z" transform={`translate(${i ? 120 : -122} ${-330 + q * 70}) scale(1.6)`} fill="#BFE6FF" stroke="#5A9AD0" strokeWidth={2} opacity={sudor * (1 - q)} />; }) : null}
  </g>
);

// Bloque de proteína: cubito azul con caras de luz (sin filtro: van muchos)
const Bloque: React.FC<{x: number; y: number; s?: number; r?: number; o?: number; brillo?: number; t?: number; cara?: boolean}> = ({x, y, s = 1, r = 0, o = 1, brillo = 0, t = 0, cara = false}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} opacity={o}>
    {brillo > 0 ? <circle r={58} fill="url(#ygHaloAz)" opacity={brillo} /> : null}
    <path d="M-24 -14 L-12 -26 L28 -26 L16 -14 Z" fill="#9CC2FF" />
    <path d="M16 -14 L28 -26 L28 14 L16 26 Z" fill="#1D4AA8" />
    <rect x={-24} y={-14} width={40} height={40} rx={4} fill="#3B7BE0" />
    <rect x={-19} y={-9} width={12} height={22} rx={5} fill="#fff" opacity={0.35} />
    {cara ? <Cara t={t + x * 0.01} x={-4} y={2} s={0.13} boca="feliz" sep={70} /> : null}
  </g>
);

// Huevo moreno con carita; esc = ceja escéptica
const HUEVO = 'M0 -262 C72 -262 116 -158 116 -100 C116 -34 66 0 0 0 C-66 0 -116 -34 -116 -100 C-116 -158 -72 -262 0 -262 Z';
const Huevo: React.FC<{t: number; x: number; y: number; s?: number; r?: number; boca?: Boca; mx?: number; my?: number; esc?: number; sq?: number; fase?: number}> = ({t, x, y, s = 1, r = 0, boca = 'feliz', mx = 0, my = 0, esc = 0, sq = 0, fase = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s * (1 + sq * 0.08)} ${s * (1 - sq * 0.1)})`}>
    <g filter="url(#ygVHuevo)">
      <path d={HUEVO} fill="url(#ygHuevo)" />
      {Array.from({length: 9}, (_, i) => <circle key={i} cx={-80 + rnd(i, 21) * 160} cy={-220 + rnd(i, 22) * 180} r={3 + rnd(i, 23) * 4} fill="#B07A48" opacity={0.45} />)}
    </g>
    <Cara t={t + fase} x={0} y={-128} s={0.48} mx={mx} my={my} boca={boca} sep={70} />
    {esc > 0 ? <path d={`M-58 ${-170 - esc * 14} Q-34 ${-184 - esc * 16} -12 ${-170 - esc * 8} M14 -168 L58 -164`} stroke={TIN} strokeWidth={6} fill="none" strokeLinecap="round" /> : null}
  </g>
);

const Manzana: React.FC<{t: number; x: number; y: number; s?: number; r?: number; boca?: Boca; mx?: number; my?: number; cara?: boolean}> = ({t, x, y, s = 1, r = 0, boca = 'feliz', mx = 0, my = 0, cara = true}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <g filter="url(#vBola)">
      <path d="M0 -180 C40 -210 130 -200 130 -100 C130 -20 70 10 30 0 Q0 -8 -30 0 C-70 10 -130 -20 -130 -100 C-130 -200 -40 -210 0 -180 Z" fill="url(#ygManz)" />
    </g>
    <path d="M-80 -150 Q-96 -110 -88 -80" stroke="#fff" strokeWidth={12} opacity={0.4} fill="none" strokeLinecap="round" />
    <path d="M0 -178 Q4 -210 14 -232" stroke="#5A3A1A" strokeWidth={10} fill="none" strokeLinecap="round" />
    <path d="M14 -216 Q60 -250 86 -214 Q50 -196 14 -216 Z" fill="#6FAE3A" />
    {cara ? <Cara t={t + 0.7} x={0} y={-104} s={0.44} mx={mx} my={my} boca={boca} sep={70} /> : null}
  </g>
);

const Galleta: React.FC<{x: number; y: number; s?: number; r?: number}> = ({x, y, s = 1, r = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <path d={blob(60, 11, 7, 0.12)} fill="url(#ygGalleta)" />
    {[[-24, -18], [18, -26], [26, 14], [-12, 22], [-30, 6], [4, -2]].map(([a, b], i) => <ellipse key={i} cx={a} cy={b} rx={8} ry={6} fill="#4A2410" />)}
    <path d="M-36 -30 Q-20 -44 0 -42" stroke="#FFE2A8" strokeWidth={6} opacity={0.6} fill="none" strokeLinecap="round" />
  </g>
);

const Taza: React.FC<{t: number; x: number; y: number; s?: number}> = ({t, x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <Vaho t={t} x={0} y={-160} w={80} n={6} alto={300} o={0.45} />
    <g filter="url(#ygVCup)">
      <path d="M78 -110 Q140 -110 136 -60 Q132 -14 74 -20" stroke="#2C63C6" strokeWidth={20} fill="none" />
      <path d="M-90 -150 L90 -150 L76 -10 Q70 0 56 0 L-56 0 Q-70 0 -76 -10 Z" fill="#2C63C6" />
      <ellipse cx={0} cy={-150} rx={90} ry={18} fill="#6A3A1E" />
    </g>
    <path d="M-60 -126 L-50 -30" stroke="#fff" strokeWidth={10} opacity={0.35} strokeLinecap="round" />
  </g>
);

const Cuchara: React.FC<{x: number; y: number; s?: number; r?: number; madera?: boolean}> = ({x, y, s = 1, r = 0, madera = false}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} filter="url(#vDuro)">
    <rect x={-8} y={-10} width={16} height={190} rx={8} fill={madera ? '#C98A4A' : 'url(#ygMetal)'} />
    <ellipse cx={0} cy={-46} rx={34} ry={48} fill={madera ? '#D99A5A' : 'url(#ygMetal)'} />
  </g>
);

// Reloj de pared: h = hora (decimal)
const Reloj: React.FC<{t: number; x: number; y: number; s?: number; h: number; r?: number}> = ({t, x, y, s = 1, h, r = 0}) => {
  const am = (h % 1) * 360, ah = ((h % 12) / 12) * 360;
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
      <g filter="url(#vDuro)"><circle r={130} fill="#6A3E22" /><circle r={112} fill="#FFF6E2" /></g>
      {Array.from({length: 12}, (_, i) => <rect key={i} x={-5} y={-104} width={10} height={i % 3 ? 18 : 30} rx={4} fill={i % 3 ? '#8A7A6A' : AZO} transform={`rotate(${i * 30})`} />)}
      <rect x={-7} y={-62} width={14} height={68} rx={7} fill={TIN} transform={`rotate(${ah})`} />
      <rect x={-5} y={-92} width={10} height={98} rx={5} fill={TIN} transform={`rotate(${am})`} />
      <rect x={-2} y={-96} width={4} height={110} rx={2} fill="#D9463A" transform={`rotate(${Math.floor(t * 2) * 12})`} />
      <circle r={12} fill={MIEL} stroke={TIN} strokeWidth={4} />
      <path d="M-80 -60 Q-40 -96 10 -100" stroke="#fff" strokeWidth={10} fill="none" opacity={0.5} strokeLinecap="round" />
    </g>
  );
};

const Lupa: React.FC<{x: number; y: number; s?: number; r?: number; children?: React.ReactNode; id: string}> = ({x, y, s = 1, r = 0, children, id}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <rect x={-22} y={110} width={44} height={240} rx={20} fill="#7A4A22" transform="rotate(-35)" />
    <clipPath id={`ygLu${id}`}><circle r={120} /></clipPath>
    <circle r={120} fill="#EAF4FF" />
    <g clipPath={`url(#ygLu${id})`}>{children}</g>
    <circle r={120} fill="url(#ygVidrio)" />
    <circle r={128} fill="none" stroke="url(#ygMetal)" strokeWidth={22} />
    <path d="M-80 -50 Q-60 -90 -16 -100" stroke="#fff" strokeWidth={12} fill="none" opacity={0.7} strokeLinecap="round" />
  </g>
);

// Gota (suero o ácido) con carita opcional
const Gota: React.FC<{t: number; x: number; y: number; s?: number; r?: number; tipo?: 'suero' | 'acido'; cara?: boolean; boca?: Boca; o?: number}> = ({t, x, y, s = 1, r = 0, tipo = 'suero', cara = false, boca = 'feliz', o = 1}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} opacity={o}>
    <path d="M0 -70 C20 -40 46 -10 46 18 C46 46 24 62 0 62 C-24 62 -46 46 -46 18 C-46 -10 -20 -40 0 -70 Z" fill={tipo === 'suero' ? 'url(#ygGota)' : 'url(#ygAcido)'} />
    <path d="M-24 4 Q-26 -14 -12 -30" stroke="#fff" strokeWidth={8} opacity={0.7} fill="none" strokeLinecap="round" />
    {cara ? <Cara t={t + x * 0.003} x={0} y={14} s={0.26} boca={boca} sep={70} /> : null}
  </g>
);

// Persona (de hombros para arriba): origen en la base del cuello
const Persona: React.FC<{t: number; x: number; y: number; s?: number; r?: number; boca?: Boca; mx?: number; my?: number; cansada?: number; hombros?: number; frio?: number}> = ({t, x, y, s = 1, r = 0, boca = 'feliz', mx = 0, my = 0, cansada = 0, hombros = 0, frio = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <g transform={`translate(0 ${hombros * 18})`} filter="url(#ygVPiel)">
      <path d="M-215 620 L-222 130 Q-214 24 -110 4 L110 4 Q214 24 222 130 L215 620 Z" fill="url(#ygCamisa)" />
      <path d="M-58 4 L0 90 L58 4 Z" fill="#E7AE86" />
    </g>
    <g transform={`rotate(${r} 0 0)`}>
      <g filter="url(#ygVPiel)">
        <rect x={-44} y={-70} width={88} height={84} rx={20} fill="#D99A72" />
        <ellipse cx={-118} cy={-176} rx={22} ry={32} fill="#E2A47C" /><ellipse cx={118} cy={-176} rx={22} ry={32} fill="#E2A47C" />
        <ellipse cx={0} cy={-184} rx={118} ry={134} fill="#EDB48C" />
        <path d="M-126 -190 Q-138 -336 0 -336 Q138 -336 126 -190 Q112 -262 30 -270 Q-30 -236 -80 -262 Q-110 -240 -126 -190 Z" fill="#3A2418" />
        <ellipse cx={60} cy={-330} rx={56} ry={44} fill="#3A2418" />
      </g>
      <Cara t={t} x={0} y={-178} s={0.6} mx={mx} my={my} boca={boca} sep={76} />
      {cansada > 0 ? <g opacity={cansada}>
        <path d="M-74 -214 L-24 -230 M24 -230 L74 -214" stroke="#3A2418" strokeWidth={8} strokeLinecap="round" transform="translate(0 0)" />
        <path d="M-66 -136 Q-46 -128 -26 -136 M26 -136 Q46 -128 66 -136" stroke="#9A6A8A" strokeWidth={5} fill="none" strokeLinecap="round" opacity={0.7} />
      </g> : <path d="M-74 -226 Q-46 -240 -20 -228 M20 -228 Q46 -240 74 -226" stroke="#3A2418" strokeWidth={7} fill="none" strokeLinecap="round" />}
    </g>
    {frio > 0 ? <ellipse cx={0} cy={-100} rx={300} ry={460} fill="#BFE4FF" opacity={0.18 * frio} /> : null}
  </g>
);

// Grumo de yogur cuajado (blando), con bloques atrapados
const Grumo: React.FC<{t: number; x: number; y: number; s?: number; r?: number; sq?: number; boca?: Boca; seed?: number; cara?: boolean; mx?: number}> = ({t, x, y, s = 1, r = 0, sq = 0, boca = 'feliz', seed = 1, cara = true, mx = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s * (1 + sq * 0.14)} ${s * (1 - sq * 0.16)})`}>
    <g filter="url(#ygVGrumo)"><path d={blob(90, 9, seed, 0.3, t * 0.8)} fill="#FBF4E4" /></g>
    {[0, 1, 2].map((i) => <Bloque key={i} x={-46 + i * 42 + rnd(i, seed) * 10} y={-38 + rnd(i, seed + 3) * 70} s={0.45} r={rnd(i, seed + 5) * 50} o={0.8} />)}
    <path d={blob(90, 9, seed, 0.3, t * 0.8)} fill="#FFFDF6" opacity={0.35} />
    {cara ? <Cara t={t + seed} x={0} y={-6} s={0.32} boca={boca} mx={mx} sep={72} /> : null}
  </g>
);

const RelojArena: React.FC<{t: number; x: number; y: number; s?: number; q: number; r?: number}> = ({t, x, y, s = 1, q, r = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <g filter="url(#vDuro)"><rect x={-110} y={-200} width={220} height={26} rx={10} fill="#8A5A2A" /><rect x={-110} y={174} width={220} height={26} rx={10} fill="#8A5A2A" />
      <rect x={-100} y={-180} width={14} height={360} fill="#6A421E" /><rect x={86} y={-180} width={14} height={360} fill="#6A421E" /></g>
    <path d="M-76 -174 Q-76 -40 -10 0 Q-76 40 -76 174 L76 174 Q76 40 10 0 Q76 -40 76 -174 Z" fill="#EAF6FF" opacity={0.55} stroke="#BFE0F0" strokeWidth={5} />
    <path d={`M${-70 + q * 50} ${-150 + q * 140} Q0 ${-100 + q * 100} ${70 - q * 50} ${-150 + q * 140} Q40 -30 0 -6 Q-40 -30 ${-70 + q * 50} ${-150 + q * 140} Z`} fill={MIEL} opacity={1 - q * 0.9} />
    <rect x={-3} y={-4} width={6} height={170} fill={MIEL} opacity={0.8} />
    <path d={`M-72 172 Q0 ${172 - 40 - q * 90} 72 172 Z`} fill={MIEL} />
    <path d="M-50 -150 Q-48 -90 -20 -40" stroke="#fff" strokeWidth={8} opacity={0.6} fill="none" strokeLinecap="round" />
  </g>
);

const Bol: React.FC<{id: string; x: number; y: number; s?: number; nivel?: number; color?: string; t?: number; children?: React.ReactNode}> = ({id, x, y, s = 1, nivel = 0.3, color = '#E8E28A', t = 0, children}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={-150} rx={230} ry={46} fill="#DCEAF6" opacity={0.5} />
    {children}
    <clipPath id={`ygBo${id}`}><path d="M-230 -150 Q-210 0 0 0 Q210 0 230 -150 Z" /></clipPath>
    <path clipPath={`url(#ygBo${id})`} d={`M-240 ${-nivel * 150} Q-120 ${-nivel * 150 - 10 + sw(t, 6, 3)} 0 ${-nivel * 150} T240 ${-nivel * 150} L240 10 L-240 10 Z`} fill={color} opacity={0.9} />
    <path d="M-230 -150 Q-210 0 0 0 Q210 0 230 -150" fill="url(#ygVidrio)" stroke="#BFD8EE" strokeWidth={8} />
    <path d="M-190 -120 Q-170 -50 -120 -26" stroke="#fff" strokeWidth={10} opacity={0.65} fill="none" strokeLinecap="round" />
    <ellipse cx={0} cy={-150} rx={230} ry={46} fill="none" stroke="#E6F2FC" strokeWidth={8} />
  </g>
);

// Sartén
const Sarten: React.FC<{x: number; y: number; s?: number; tapa?: number; tela?: number}> = ({x, y, s = 1, tapa = 0, tela = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <g filter="url(#vDuro)">
      <rect x={180} y={-34} width={260} height={34} rx={16} fill="#2A2A2E" />
      <ellipse cx={0} cy={0} rx={220} ry={70} fill="#3A3A40" />
      <ellipse cx={0} cy={-8} rx={196} ry={56} fill="#1C1C20" />
    </g>
    {tela > 0 ? <g opacity={tela} stroke="#E8E8F0" strokeWidth={3} fill="none">{[0, 1, 2, 3, 4, 5].map((i) => <path key={i} d={`M-40 -30 L${Math.cos(i) * 170} ${-30 + Math.sin(i) * 50}`} />)}<ellipse cx={-40} cy={-30} rx={60} ry={20} /><ellipse cx={-40} cy={-30} rx={110} ry={36} /></g> : null}
    {tapa > 0 ? <g transform={`translate(0 ${-(1 - tapa) * 500})`} filter="url(#vDuro)"><path d="M-206 -14 Q0 -150 206 -14 Z" fill="url(#ygMetal)" /><rect x={-30} y={-110} width={60} height={26} rx={12} fill="#2A2A2E" /></g> : null}
  </g>
);

// ───────────────────────── fondos ─────────────────────────
const Motas: React.FC<{t: number; x0: number; x1: number; y0: number; y1: number; n?: number; c?: string; o?: number; vel?: number; seed?: number}> = ({t, x0, x1, y0, y1, n = 14, c = '#FFF2C8', o = 0.4, vel = 18, seed = 5}) => (
  <g>{Array.from({length: n}, (_, i) => {
    const h = y1 - y0;
    return <circle key={i} cx={x0 + rnd(i, seed) * (x1 - x0) + sw(t, 18, 0.7, i)} cy={y0 + ((rnd(i, seed + 1) * h - t * vel * (0.6 + rnd(i, seed + 2))) % h + h) % h} r={3 + rnd(i, seed + 3) * 5} fill={c} opacity={o * (0.5 + rnd(i, seed + 4) * 0.5)} />;
  })}</g>
);

// Cocina a las cinco: ventana dorada a la izquierda, rayo de luz, azulejo griego y mesa de madera
const CocinaTarde: React.FC<{t: number; mesa?: number; estante?: boolean}> = ({t, mesa = 1300, estante = true}) => (
  <g>
    <rect x={-500} y={-500} width={2080} height={3000} fill="url(#ygPared)" />
    <g>
      <rect x={40} y={460} width={380} height={530} rx={16} fill="url(#ygCielo)" />
      <circle cx={290} cy={760} r={110} fill="url(#ygSol)" />
      <path d="M40 840 Q150 790 260 830 Q340 860 420 812 L420 990 L40 990 Z" fill="#E9A15A" opacity={0.75} />
      <path d="M40 905 Q180 870 300 905 Q380 925 420 895 L420 990 L40 990 Z" fill="#B86E3C" opacity={0.85} />
      <rect x={40} y={460} width={380} height={530} rx={16} fill="none" stroke="#F4E3C6" strokeWidth={22} />
      <rect x={221} y={460} width={18} height={530} fill="#F4E3C6" /><rect x={40} y={716} width={380} height={18} fill="#F4E3C6" />
      <rect x={10} y={986} width={440} height={30} rx={8} fill="#EBD3AE" />
      <path d={`M-10 430 Q${60 + sw(t, 14, 1.3)} 720 ${30 + sw(t, 22, 1.1)} 1010 L-120 1010 L-120 430 Z`} fill="#2C63C6" opacity={0.95} />
      <path d={`M10 440 Q${50 + sw(t, 12, 1.3)} 720 ${20 + sw(t, 18, 1.1)} 1000`} stroke="#5A8AE0" strokeWidth={8} fill="none" opacity={0.7} />
      <g transform="translate(350 986)"><path d="M-40 0 L-30 -70 L30 -70 L40 0 Z" fill="#C8643A" />{[-1, 0, 1].map((i) => <ellipse key={i} cx={i * 24} cy={-110 + Math.abs(i) * 20} rx={18} ry={44} fill="#5E9A3A" transform={`rotate(${i * 25 + sw(t, 3, 1.5, i)} ${i * 10} -70)`} />)}</g>
    </g>
    <path d="M60 470 L430 470 L1300 1700 L380 1980 Z" fill="url(#ygRayo)" opacity={0.55} />
    <Motas t={t} x0={150} x1={900} y0={520} y1={1250} n={16} o={0.45} />
    {estante ? <g filter="url(#vDuro)">
      <rect x={600} y={940} width={560} height={26} rx={6} fill="#8A5A32" />
      <rect x={640} y={860} width={70} height={80} rx={14} fill={MIEL} opacity={0.9} /><rect x={636} y={846} width={78} height={20} rx={6} fill="#C88A2A" />
      <rect x={740} y={830} width={60} height={110} rx={16} fill="#3B6FC2" /><rect x={830} y={880} width={110} height={60} rx={14} fill="#F2E6CC" />
    </g> : null}
    <rect x={-500} y={mesa - 250} width={2080} height={250} fill="url(#ygAzulejo)" />
    <rect x={-500} y={mesa - 250} width={2080} height={250} fill="#2A1408" opacity={0.18} />
    <rect x={-500} y={mesa} width={2080} height={1300} fill="url(#ygMadera)" />
    <rect x={-500} y={mesa} width={2080} height={1300} fill="#fff" filter="url(#madera)" opacity={0.5} />
    <rect x={-500} y={mesa - 6} width={2080} height={18} fill="#FFE2B0" opacity={0.65} />
  </g>
);

// Pared de azulejo griego con encimera de mármol
const Encimera: React.FC<{t: number; y?: number}> = ({t, y = 1420}) => (
  <g>
    <rect x={-500} y={-500} width={2080} height={3000} fill="url(#ygAzulejo)" />
    <rect x={-500} y={-500} width={2080} height={3000} fill="#0E1E3E" opacity={0.25} />
    <rect x={-500} y={-500} width={2080} height={1000} fill="#0A1428" opacity={0.35} />
    <path d={`M-200 400 L500 400 L${1300 + sw(t, 10, 0.5)} 1500 L200 1500 Z`} fill="#FFE7B0" opacity={0.28} />
    <ellipse cx={420} cy={900} rx={420} ry={520} fill="url(#ygHalo)" opacity={0.6} />
    <Motas t={t} x0={100} x1={1000} y0={520} y1={1400} n={12} o={0.4} seed={9} />
    <rect x={-500} y={y} width={2080} height={1200} fill="url(#ygMarmol)" />
    <path d={`M-100 ${y + 60} Q300 ${y + 30} 600 ${y + 90} T1300 ${y + 70}`} stroke="#B8B0A0" strokeWidth={4} fill="none" opacity={0.6} />
    <rect x={-500} y={y - 8} width={2080} height={20} fill="#fff" opacity={0.7} />
  </g>
);

// Cueva rosada del estómago
const Estomago: React.FC<{t: number; vel?: number; nivel?: number}> = ({t, vel = 1, nivel = 1500}) => (
  <g>
    <rect x={-600} y={-600} width={2280} height={3200} fill="url(#ygEst)" />
    {Array.from({length: 8}, (_, i) => {
      const y = 480 + i * 150, a = 30 + i * 4;
      return <path key={i} d={`M-200 ${y} Q100 ${y - a + sw(t * vel, 10, 1, i)} 300 ${y + 10} T700 ${y} T1300 ${y + 6}`} stroke="#7A1A36" strokeWidth={26} fill="none" opacity={0.35} strokeLinecap="round" />;
    })}
    {Array.from({length: 8}, (_, i) => {
      const y = 470 + i * 150, a = 30 + i * 4;
      return <path key={`b${i}`} d={`M-200 ${y} Q100 ${y - a + sw(t * vel, 10, 1, i)} 300 ${y + 10} T700 ${y} T1300 ${y + 6}`} stroke="#FFC6D0" strokeWidth={6} fill="none" opacity={0.35} strokeLinecap="round" />;
    })}
    <ellipse cx={540} cy={900} rx={520} ry={600} fill="url(#ygHalo)" opacity={0.35} />
    <Motas t={t * vel} x0={0} x1={1080} y0={450} y1={1600} n={18} c="#FFE0E8" o={0.35} seed={14} />
    <path d={`M-300 ${nivel} Q200 ${nivel - 30 + sw(t * vel, 14, 1.5)} 540 ${nivel} T1400 ${nivel} L1400 2400 L-300 2400 Z`} fill="url(#ygAcido)" opacity={0.75} />
    {Array.from({length: 8}, (_, i) => { const q = (t * vel * 0.5 + rnd(i, 51)) % 1; return <circle key={i} cx={80 + rnd(i, 52) * 920} cy={nivel + 160 - q * 150} r={8 + rnd(i, 53) * 10} fill="none" stroke="#FFE7B0" strokeWidth={4} opacity={0.6 * (1 - q)} />; })}
  </g>
);

// Interior del cuerpo en azul (venas al fondo)
const Cuerpo: React.FC<{t: number}> = ({t}) => (
  <g>
    <rect x={-600} y={-600} width={2280} height={3200} fill="url(#ygCuerpo)" />
    {Array.from({length: 6}, (_, i) => <path key={i} d={`M${-100 + i * 220} 400 Q${i * 220 + 60} 900 ${-40 + i * 230} 1300 T${60 + i * 200} 2000`} stroke="#C8465A" strokeWidth={16 + (i % 3) * 8} fill="none" opacity={0.22} strokeLinecap="round" />)}
    <Motas t={t} x0={0} x1={1080} y0={450} y1={1700} n={20} c="#CFE3FF" o={0.35} seed={23} />
  </g>
);

// Cocina de noche (calida: 0 fría → 1 lámpara ámbar)
const CocinaNoche: React.FC<{t: number; calida?: number}> = ({t, calida = 0}) => (
  <g>
    <rect x={-500} y={-500} width={2080} height={3000} fill="url(#ygNoche)" />
    <rect x={-500} y={-500} width={2080} height={3000} fill="url(#ygCalida)" opacity={calida} />
    <g>
      <rect x={60} y={480} width={330} height={420} rx={14} fill="#0E1A3A" />
      <circle cx={300} cy={580} r={44} fill="#FFF6D8" opacity={0.9} /><circle cx={318} cy={568} r={40} fill="#0E1A3A" />
      {Array.from({length: 8}, (_, i) => <circle key={i} cx={90 + rnd(i, 31) * 270} cy={510 + rnd(i, 32) * 200} r={2 + rnd(i, 33) * 3} fill="#fff" opacity={0.5 + 0.4 * Math.max(0, Math.sin(t * 2 + i * 1.7))} />)}
      <path d="M60 820 L120 760 L170 800 L240 720 L300 780 L390 740 L390 900 L60 900 Z" fill="#1A2448" />
      <rect x={60} y={480} width={330} height={420} rx={14} fill="none" stroke="#8A93A8" strokeWidth={16} />
      <rect x={217} y={480} width={14} height={420} fill="#8A93A8" />
    </g>
    {calida > 0 ? <g opacity={calida}>
      <path d="M700 430 L760 430 L840 560 L620 560 Z" fill="#E8A04A" /><rect x={726} y={-100} width={8} height={530} fill="#3A2418" />
      <path d="M620 560 L840 560 L1200 1600 L300 1600 Z" fill="#FFD890" opacity={0.18} />
      <ellipse cx={730} cy={600} rx={260} ry={200} fill="url(#ygHalo)" />
      <Motas t={t} x0={420} x1={1050} y0={600} y1={1400} n={12} o={0.4} seed={41} />
    </g> : null}
    <rect x={-500} y={1260} width={2080} height={240} fill="url(#ygAzulejo)" opacity={0.6} />
    <rect x={-500} y={1260} width={2080} height={240} fill="#0A1024" opacity={0.55 * (1 - calida)} />
    <rect x={-500} y={1500} width={2080} height={1000} fill="url(#ygMadera)" />
    <rect x={-500} y={1500} width={2080} height={1000} fill="#0A1024" opacity={0.45 * (1 - calida)} />
  </g>
);

// Nevera abierta (abre 0→1)
const Nevera: React.FC<{t: number; x: number; y: number; s?: number; abre: number; luz?: number}> = ({t, x, y, s = 1, abre, luz = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <g filter="url(#ygVMueble)"><rect x={-230} y={-1000} width={460} height={1000} rx={30} fill="#D8DEE6" /></g>
    <rect x={-200} y={-960} width={400} height={920} rx={14} fill="#EAF4FB" />
    <rect x={-200} y={-960} width={400} height={920} rx={14} fill="url(#ygHaloFrio)" opacity={luz} />
    {[-700, -460, -230].map((yy) => <rect key={yy} x={-200} y={yy} width={400} height={12} fill="#BFD4E4" />)}
    <g transform="translate(-90 -724)"><path d="M0 -50 C40 -50 60 -20 60 0 C60 30 30 44 0 44 C-30 44 -60 30 -60 0 C-60 -20 -40 -50 0 -50 Z" fill="#F4E04A" /><path d="M-30 -20 Q-20 -34 0 -36" stroke="#fff" strokeWidth={6} opacity={0.6} fill="none" /></g>
    <g transform="translate(80 -480)"><path d="M-60 0 Q-64 -70 -20 -76 L50 -76 Q60 -30 50 0 Z" fill="#E0402A" /><path d="M-20 -76 Q-14 -96 0 -100" stroke="#4A8A2A" strokeWidth={10} fill="none" /><path d="M-40 -60 Q-44 -30 -34 -10" stroke="#fff" strokeWidth={6} opacity={0.5} fill="none" /></g>
    <g transform="translate(-60 -250)"><rect x={-90} y={-50} width={180} height={50} rx={8} fill="#C9A87A" />{[0, 1, 2].map((i) => <ellipse key={i} cx={-55 + i * 55} cy={-50} rx={24} ry={20} fill="#F3D7AE" />)}</g>
    <g transform={`translate(-230 0) scale(${lerp(1, -0.25, abre)} 1)`} filter="url(#ygVMueble)"><rect x={0} y={-1000} width={460} height={1000} rx={30} fill="#CDD5DE" /><rect x={400} y={-760} width={22} height={260} rx={10} fill="#8A93A8" /></g>
  </g>
);

// ESCENAS
// e0 · «¿Tu yogur de las cinco te llena o solo te distrae?»
const EscGancho: React.FC<E> = ({t, d, c}) => {
  const tCi = c('cinco'), tLl = c('llena'), tDi = c('distrae');
  const z = lerp(1.15, 1.3, ease(prog(t, 0, d))), fy = lerp(1000, 1030, ease(prog(t, 0, d)));
  const orgullo = golpe(t, tLl, 0.5), ver = ease(prog(t, tLl, tLl + 0.25));
  const gx = lerp(1250, -250, prog(t, tDi - 0.4, tDi + 0.8));
  const mira = t > tDi - 0.4 ? clamp((gx - 540) / 380, -1, 1) : t > tLl ? 0 : -0.3;
  const bocaG: Boca = t > tDi - 0.1 ? 'o' : t > tLl ? 'risa' : 'feliz';
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={z} fx={540} fy={fy}>
        <CocinaTarde t={t} mesa={1300} />
        <g transform={`translate(830 700) scale(${1 + golpe(t, tCi, 0.3) * 0.12}) translate(-830 -700)`}><Reloj t={t} x={830} y={700} h={5} r={sw(t, 1.5, 8) * golpe(t, tCi, 0.6)} /></g>
        <ellipse cx={540} cy={1250} rx={400} ry={360} fill="url(#ygHalo)" opacity={0.7 + orgullo * 0.3} />
        {Array.from({length: 10}, (_, i) => <ellipse key={i} cx={300 + rnd(i, 3) * 520} cy={1520 + rnd(i, 4) * 30} rx={6 + rnd(i, 5) * 6} ry={4} fill="#B8743A" />)}
        <Sombra x={860} y={1430} rx={110} /><Taza t={t} x={860} y={1428} s={0.85} />
        <Cuchara x={720} y={1520} s={0.8} r={-75} />
        <Sombra x={230} y={1452} rx={100} /><Huevo t={t} x={230} y={1450} s={0.78} esc={1} r={sw(t, 3, 2.4)} mx={t > tDi - 0.4 ? mira : 1} my={-0.2} boca={t > tDi ? 'o' : 'feliz'} sq={golpe(t, tLl + 0.15, 0.3)} />
        <Manzana t={t} x={80} y={1560} s={0.55} r={-8} mx={1} boca={t > tLl ? 'o' : 'feliz'} />
        <Sombra x={540} y={1484} rx={190} />
        <Griego t={t} x={540} y={1482} s={1.05} r={sw(t, 1.5, 2)} sq={-orgullo * 1.2 + golpe(t, 0, 0.3) * 0.5} ver={ver} brillo={ver * 0.7} boca={bocaG} mx={mira} my={t > tDi - 0.4 ? 0.3 : 0} cejas={t < tLl ? 1 : 0} />
        <g transform={`translate(${gx} 1490) rotate(${-gx * 0.6})`}><Sombra x={0} y={50} rx={60} /><Galleta x={0} y={0} s={0.9} /></g>
      </Cam>
      <g filter="url(#b8)" opacity={0.85}><Galleta x={980} y={1700} s={2.2} r={20} /><circle cx={60} cy={1720} r={120} fill="#2C63C6" opacity={0.7} /></g>
      <Vin />
    </g>
  );
};

// e1 · «Verás qué hace por dentro, y lo de los huevos.»
const Huevera: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} filter="url(#vMiga)">
    <path d="M-380 -60 Q-320 -110 -250 -60 Q-180 -110 -120 -60 Q-60 -110 0 -60 Q60 -110 120 -60 Q180 -110 250 -60 Q320 -110 380 -60 L360 80 L-360 80 Z" fill="#C9A87A" />
    <rect x={-360} y={20} width={720} height={60} fill="#B08A5A" />
  </g>
);
const EscVitrina: React.FC<E> = ({t, d, c}) => {
  const tDe = c('dentro'), tY = c('y'), tHu = c('huevos');
  const corte = tY - 0.05;
  if (t < corte) {
    const lu = easeOut(prog(t, 0, tDe + 0.1)), br = ease(prog(t, tDe, tDe + 0.2));
    return (
      <g>
        <LuzDefs /><MisDefs />
        <Cam z={lerp(1.04, 1.12, prog(t, 0, corte))} fx={540} fy={1120}>
          <rect x={-500} y={-500} width={2080} height={3000} fill="url(#ygVitrina)" />
          {[700, 1020, 1340].map((yy) => <g key={yy}><rect x={-200} y={yy} width={1480} height={14} fill="#9FC4F0" opacity={0.35} /><rect x={-200} y={yy + 14} width={1480} height={30} fill="#06122E" opacity={0.3} /></g>)}
          {Array.from({length: 10}, (_, i) => <Bloque key={i} x={60 + rnd(i, 7) * 960} y={560 + rnd(i, 8) * 900 - t * 30} s={0.5} r={t * 40 + i * 30} o={0.25} />)}
          {[0, 1, 2].map((i) => <Txt key={i} x={140 + i * 380} y={640 + i * 120 + sw(t, 14, 2, i)} s={110} c="#9FC4F0" o={0.2}>?</Txt>)}
          <path d="M380 420 L700 420 L1020 1800 L60 1800 Z" fill="#DDEBFF" opacity={0.1} />
          <ellipse cx={540} cy={1300} rx={460} ry={520} fill="url(#ygHaloAz)" opacity={0.5 + br * 0.4} />
          <Sombra x={540} y={1690} rx={320} />
          <Griego t={t} x={540} y={1690} s={2.0} ver={1} brillo={br} boca={t > tDe ? 'o' : 'feliz'} mx={lerp(0.5, 0.8, lu)} my={0.4} sq={golpe(t, tDe, 0.3) * 0.4} />
          <Huevo t={t} x={60} y={1580} s={0.8} r={18} esc={1} mx={1} my={0} boca={t > tDe ? 'o' : 'feliz'} />
        </Cam>
        <Lupa id="v" x={lerp(1080, 700, lu)} y={lerp(560, 1150, lu)} s={1.15} r={-6}>
          <rect x={-130} y={-130} width={260} height={260} fill="#FBF6EA" />
          {[[-50, -40], [40, -50], [-10, 40], [60, 50], [-70, 60]].map(([a, b], i) => <Bloque key={i} t={t} x={a} y={b + sw(t, 4, 3, i)} s={1.5} r={i * 15 - 20} brillo={br} cara />)}
        </Lupa>
        <Vin />
      </g>
    );
  }
  const tb = t - corte, gira = ease(prog(t, tHu - 0.15, tHu + 0.15));
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={lerp(1.4, 1.3, easeOut(prog(tb, 0, 0.4)))} fx={540} fy={1105}>
        <Encimera t={t} y={1400} />
        <Reloj t={t} x={820} y={660} s={0.8} h={5} />
        <ellipse cx={540} cy={1150} rx={460} ry={360} fill="url(#ygHalo)" opacity={0.6} />
        {[340, 540, 740].map((x, i) => (
          <g key={i}><Huevo t={t} x={x} y={1390 - golpe(t, tHu + i * 0.06, 0.3) * 40} s={0.85} r={lerp(0, -10, gira) + sw(t, 2, 3, i)} mx={lerp(0.6, -1, gira)} my={lerp(-0.3, 0, gira)} boca={t > tHu ? 'o' : 'feliz'} esc={i === 1 ? 1 : 0} fase={i * 0.5} /></g>
        ))}
        <Huevera x={540} y={1440} s={1} />
        <Sombra x={230} y={1540} rx={90} />
        <Griego t={t} x={230} y={1540} s={0.55} r={8} boca="risa" mx={1} cejas={1} />
        <Cuchara x={900} y={1520} s={0.9} r={70} />
      </Cam>
      <Vin />
    </g>
  );
};

// e2 · «Cuelgan el yogur en una tela. ¿Y qué gotea?»
const TELA = 'M-40 0 Q-210 60 -200 250 Q-180 410 0 430 Q180 410 200 250 Q210 60 40 0 Z';
const EscTela: React.FC<E> = ({t, d, c}) => {
  const tCu = c('Cuelgan'), tTe = c('tela'), tY = c('Y'), tGo = c('gotea');
  const corte = tY - 0.05, B = t >= corte;
  const sube = back(prog(t, tCu, tCu + 0.3)), ty = lerp(90, 0, sube) + golpe(t, tTe, 0.4) * 18;
  const gotas: number[] = B ? [tGo, tGo + 0.17, tGo + 0.34] : [0.3, 0.75, 1.2];
  const cae = (t0: number) => prog(t, t0, t0 + 0.32);
  const fin = easeIn(prog(t, d - 0.25, d));
  const nivel = 0.3 + 0.08 * prog(t, 0, d);
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={B ? 1.45 : lerp(1.12, 1.17, prog(t, 0, corte))} fx={540} fy={B ? 1100 : 990}>
        <Encimera t={t} y={1440} />
        <Reloj t={t} x={190} y={640} s={0.75} h={5.1} />
        <g filter="url(#vDuro)"><rect x={300} y={430} width={480} height={26} rx={10} fill="#8A5A32" /><path d="M540 456 L540 500 Q540 530 560 530 Q580 530 580 510" stroke="url(#ygMetal)" strokeWidth={12} fill="none" strokeLinecap="round" /></g>
        <path d={`M560 520 L${540 + sw(t, 4, 3)} ${600 + ty}`} stroke="#E8DCC0" strokeWidth={8} />
        <g transform={`translate(${540 + sw(t, 6, 2.6)} ${600 + ty}) rotate(${sw(t, 2, 2.6)})`}>
          <g filter="url(#vMiga)"><path d={TELA} fill="url(#ygTrama)" transform={`scale(${1 - golpe(t, tTe, 0.4) * 0.05} ${1 + golpe(t, tTe, 0.4) * 0.06})`} /></g>
          <path d="M-120 80 Q-140 250 -60 380 M100 70 Q150 230 70 390 M0 30 Q20 200 0 420" stroke="#D9CFBC" strokeWidth={6} fill="none" opacity={0.8} />
          <path d="M-40 0 Q0 -30 40 0 L30 24 L-30 24 Z" fill="#E8DCC0" />
          <g transform="translate(0 330) scale(0.55)"><Laurel /></g>
          <Cara t={t} x={0} y={210} s={0.62} boca={t < tCu + 0.4 ? 'o' : t > tGo ? 'risa' : 'feliz'} mx={B ? 0 : sw(t, 0.4, 2)} my={0.6} />
          {t > tTe ? [-1, 1].map((l) => { const q = ((t - tTe) * 1.4) % 1; return <path key={l} d="M0 -16 Q10 0 0 8 Q-10 0 0 -16 Z" transform={`translate(${l * 150} ${170 + q * 60}) scale(1.6)`} fill="#BFE6FF" opacity={1 - q} />; }) : null}
        </g>
        <Sombra x={540} y={1462} rx={250} />
        <Bol id="t" x={540} y={1462} nivel={nivel} t={t}>
          {gotas.map((g0, i) => { const k = golpe(t, g0 + 0.32, 0.6); return k > 0 ? <ellipse key={i} cx={540 - 540} cy={-nivel * 150} rx={40 + (1 - k) * 160} ry={10 + (1 - k) * 30} fill="none" stroke="#FFF8C0" strokeWidth={5} opacity={k} /> : null; })}
        </Bol>
        {gotas.map((g0, i) => { const q = cae(g0); return q > 0 && q < 1 ? <Gota key={i} t={t} x={540 + (i - 1) * 30} y={lerp(1030 + ty, 1462 - nivel * 150, easeIn(q))} s={B ? 0.75 : 0.5} cara={B} boca="risa" /> : null; })}
        {!B ? <Gota t={t} x={540} y={1036 + ty + (t % 0.45) * 30} s={0.4 * prog(t % 0.45, 0, 0.45)} /> : null}
        <Cuchara x={880} y={1430} s={1.1} r={22} madera />
        <g transform="translate(200 1440)" filter="url(#vDuro)"><rect x={-70} y={-150} width={140} height={150} rx={24} fill="#3B6FC2" /><rect x={-76} y={-168} width={152} height={30} rx={10} fill="#C88A2A" /></g>
      </Cam>
      {B ? <Rot x={250} y={1150} ax={450} ay={1400} k={prog(t, tGo + 0.25, tGo + 0.5)}>suero</Rot> : null}
      {fin > 0 ? <circle cx={540} cy={1250} r={fin * 1500} fill="#EAE58A" /> : null}
      <Vin />
    </g>
  );
};

// e3 · «Suero, y se queda la proteína: unos diecisiete gramos en un vaso.»
const Balanza: React.FC<{x: number; y: number; s?: number; lectura: string; luz?: number}> = ({x, y, s = 1, lectura, luz = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <g filter="url(#vDuro)">
      <rect x={-250} y={0} width={500} height={110} rx={26} fill={AZ} />
      <rect x={-240} y={-28} width={480} height={34} rx={14} fill="url(#ygMetal)" />
    </g>
    <rect x={-120} y={26} width={240} height={64} rx={12} fill="#0A1A2A" />
    {luz > 0 ? <rect x={-130} y={16} width={260} height={84} rx={16} fill="#7CF0C0" opacity={0.35 * luz} /> : null}
    <text x={100} y={78} textAnchor="end" fontFamily="monospace" fontWeight={800} fontSize={50} fill="#7CF0C0">{lectura}</text>
  </g>
);
const PILA: [number, number][] = (() => { const out: [number, number][] = []; [5, 5, 4, 3].forEach((n, r) => { for (let j = 0; j < n; j++) out.push([(j - (n - 1) / 2) * 50, -r * 46]); }); return out; })();
const EscBalanza: React.FC<E> = ({t, d, c}) => {
  const tSu = c('Suero'), tPr = c('proteína'), tUn = c('unos'), tDi = c('diecisiete'), tGr = c('gramos'), tVa = c('vaso');
  const corte = tUn - 0.05;
  if (t < corte) {
    const sal = prog(t, tSu, tSu + 0.9), ver = ease(prog(t, tPr - 0.1, tPr + 0.2));
    return (
      <g>
        <LuzDefs /><MisDefs />
        <Cam z={lerp(1.3, 1.38, prog(t, 0, corte))} fx={660} fy={1180}>
          <CocinaTarde t={t} mesa={1420} />
          <ellipse cx={640} cy={1200} rx={380} ry={360} fill="url(#ygHalo)" opacity={0.8} />
          <Balanza x={640} y={1420} s={1} lectura="170 g" />
          <Griego t={t} x={640} y={1392} s={1.1} ver={ver} brillo={ver} boca={t > tPr ? 'risa' : t > tSu ? 'o' : 'feliz'} mx={t < tPr ? -0.8 : 0} my={0.2} sq={golpe(t, tPr, 0.3) * -0.6} />
          {sal > 0 && sal < 1 ? <Gota t={t} x={lerp(500, 300, sal)} y={940 + 900 * sal * sal - 260 * Math.sin(sal * Math.PI)} s={0.7} r={-sal * 60} cara boca="risa" /> : null}
          <Huevo t={t} x={380} y={1440} s={0.6} esc={1} mx={1} my={-0.4} boca={t > tPr ? 'o' : 'feliz'} r={-6} />
        </Cam>
        <Vin />
      </g>
    );
  }
  const n = Math.round(170 * ease(prog(t, tUn, tVa)));
  const lbl = back(prog(t, tGr - 0.05, tGr + 0.25));
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={lerp(1.1, 1.14, prog(t, corte, d))} fx={540} fy={1030}>
        <CocinaTarde t={t} mesa={1440} />
        <ellipse cx={330} cy={1220} rx={300} ry={300} fill="url(#ygHalo)" opacity={0.7} />
        <Balanza x={330} y={1440} s={0.82} lectura={`${n} g`} luz={golpe(t, tVa, 0.6)} />
        <Griego t={t} x={330} y={1417} s={0.8} ver={1} brillo={0.6} boca="risa" mx={0.8} my={0.2} sq={PILA.reduce((a, _, i) => a + golpe(t, tDi + i * 0.05, 0.12), 0) * 0.15} />
        <g filter="url(#vDuro)"><path d="M590 1440 L930 1440 L905 1470 L615 1470 Z" fill="url(#ygMetal)" /></g>
        {PILA.map(([px, py], i) => {
          const t0 = tDi + i * 0.05, q = prog(t, t0, t0 + 0.28);
          if (q <= 0) return null;
          const x0 = 330, y0 = 1080, x1 = 760 + px, y1 = 1412 + py;
          return <Bloque key={i} t={t} x={lerp(x0, x1, q)} y={lerp(y0, y1, q) - Math.sin(q * Math.PI) * 220} s={1.05} r={(1 - q) * 300} brillo={golpe(t, t0 + 0.28, 0.3)} />;
        })}
        {lbl > 0 ? <g transform={`translate(760 1030) scale(${lbl})`}><Txt x={4} y={6} s={150} c={AZO}>17 g</Txt><Txt x={0} y={0} s={150} c="#fff">17 g</Txt><Txt x={0} y={64} s={48} c="#FFF2C8">de proteína</Txt></g> : null}
        <Huevo t={t} x={560} y={1520} s={0.45} esc={1} mx={1} my={-0.6} boca={t > tGr ? 'o' : 'feliz'} r={-6} />
      </Cam>
      <Fuente x={786} y={1095} texto="USDA" k={prog(t, tGr + 0.1, tGr + 0.35)} />
      <Vin />
    </g>
  );
};

// e4 · «¿Es mucho? Ponlo junto a un huevo: seis gramos.»
const COL = (n: number): [number, number][] => Array.from({length: n}, (_, i) => [(i % 2) * 50 - 25, -Math.floor(i / 2) * 46]);
const EscHuevo: React.FC<E> = ({t, d, c}) => {
  const tMu = c('mucho'), tPo = c('Ponlo'), tHu = c('huevo'), tSe = c('seis');
  const abre = ease(prog(t, tPo - 0.05, tPo + 0.3));
  const z = lerp(1.4, 1.12, abre), fx = lerp(780, 540, abre), fy = lerp(1150, 970, abre);
  const entra = easeOut(prog(t, tPo, tPo + 0.4)), seis = back(prog(t, tSe - 0.05, tSe + 0.25));
  const hx = lerp(-200, 290, entra);
  const egg = COL(6), yog = COL(17);
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={z} fx={fx} fy={fy}>
        <rect x={-500} y={-500} width={2080} height={3000} fill="url(#ygVitrina)" />
        <path d="M200 380 L520 380 L900 1300 L-100 1300 Z" fill="#FFE7B0" opacity={0.12} />
        <g filter="url(#vDuro)"><rect x={536} y={-200} width={8} height={640} fill="#1A1A1A" /><path d="M450 520 Q540 410 630 520 Z" fill={MIEL} /></g>
        <ellipse cx={540} cy={560} rx={260} ry={160} fill="url(#ygHalo)" opacity={0.7} />
        <Motas t={t} x0={100} x1={1000} y0={560} y1={1250} n={12} o={0.35} seed={33} />
        <path d="M-500 1180 L1580 1180 L1580 2500 L-500 2500 Z" fill="url(#ygCuadros)" />
        <rect x={-500} y={1180} width={2080} height={1320} fill="#3A2410" opacity={0.12} />
        <g filter="url(#vDuro)"><rect x={515} y={600} width={50} height={860} rx={6} fill="#F7D24A" /></g>
        {Array.from({length: 18}, (_, i) => <rect key={i} x={515} y={1450 - i * 46} width={i % 2 ? 16 : 30} height={5} fill={TIN} />)}
        <Sombra x={780} y={1460} rx={110} />
        {yog.map(([px, py], i) => <Bloque key={i} t={t} x={780 + px} y={1432 + py} s={1.05} cara={i === 16} />)}
        <Griego t={t} x={780} y={1432 - 8 * 46 - 30} s={0.55} boca={t > tSe ? 'risa' : 'feliz'} mx={t > tPo ? -1 : 0} my={0.3} cejas={1} sq={golpe(t, tMu, 0.4) * -0.8} />
        <g transform={`translate(560 ${880 + sw(t, 10, 3)}) scale(${back(prog(t, tMu - 0.1, tMu + 0.2)) * (1 - seis * 0.3)})`}><Txt x={0} y={0} s={200} c={MIEL}>?</Txt></g>
        <g transform={`translate(780 700) scale(${0.8 + 0.2 * abre})`}><Txt x={4} y={4} s={92} c={AZO}>17 g</Txt><Txt x={0} y={0} s={92} c="#fff">17 g</Txt></g>
        {egg.map(([px, py], i) => { const q = back(prog(t, tHu + i * 0.06, tHu + 0.2 + i * 0.06)); return q > 0 ? <g key={i} transform={`translate(${290 + px} ${1432 + py}) scale(${q})`}><Bloque x={0} y={0} s={1.05} /></g> : null; })}
        <Sombra x={hx} y={1460} rx={110} o={entra} />
        <Huevo t={t} x={hx} y={lerp(1460, 1312, ease(prog(t, tHu, tHu + 0.45)))} s={0.62} r={(1 - entra) * -30 + sw(t, 2, 3)} mx={t > tSe ? 1 : 0.6} my={t > tSe ? -0.2 : 0} esc={t > tSe ? 0 : 1} boca={t > tSe ? 'o' : 'feliz'} sq={golpe(t, tSe, 0.35)} />
        {seis > 0 ? <g transform={`translate(290 1050) scale(${seis})`}><Txt x={4} y={4} s={92} c={AZO}>6 g</Txt><Txt x={0} y={0} s={92} c="#fff">6 g</Txt></g> : null}
        <Manzana t={t} x={420} y={1480} s={0.45} mx={t > tSe ? -1 : 1} my={-1} boca={t > tSe ? 'o' : 'feliz'} r={sw(t, 4, 3)} />
      </Cam>
      <Fuente x={260} y={1110} texto="USDA" k={prog(t, tSe + 0.1, tSe + 0.35)} />
      <Vin />
    </g>
  );
};

// e5 · «¿Y tu estómago? Ahí viene lo lento.»
const Cucharada: React.FC<{t: number; x: number; y: number; s?: number; r?: number; boca?: Boca; sudor?: number; mx?: number; my?: number}> = ({t, x, y, s = 1, r = 0, boca = 'o', sudor = 0, mx = 0, my = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <g filter="url(#ygVGrumo)"><path d="M-150 30 Q-170 -60 -90 -100 Q-60 -170 10 -150 Q80 -190 120 -110 Q190 -70 160 20 Q150 90 0 96 Q-150 96 -150 30 Z" fill="#FDF8EC" /></g>
    <path d="M-40 -130 Q0 -150 30 -128" stroke="#E6DAC2" strokeWidth={7} fill="none" strokeLinecap="round" />
    <g transform="translate(0 50) scale(0.5)"><Laurel /></g>
    <Cara t={t} x={0} y={-10} s={0.5} boca={boca} mx={mx} my={my} sep={74} />
    {sudor > 0 ? [-1, 1].map((l) => { const q = (t * 1.6 + (l + 1) * 0.3) % 1; return <path key={l} d="M0 -16 Q10 0 0 8 Q-10 0 0 -16 Z" transform={`translate(${l * 130} ${-60 + q * 50}) scale(1.5)`} fill="#BFE6FF" opacity={sudor * (1 - q)} />; }) : null}
  </g>
);
const EscEstomago: React.FC<E> = ({t, d, c}) => {
  const tEs = c('estómago'), tLe = c('lento');
  const tt = t < tLe ? t : tLe + (t - tLe) * 0.3;
  const abre = easeOut(prog(t, tEs - 0.1, tEs + 0.3));
  const yC = t < tLe ? lerp(600, 980, easeOut(prog(t, 0, tLe))) : 980 + (t - tLe) * 50;
  const para = back(prog(t, tLe - 0.05, tLe + 0.25)), flip = ease(prog(t, tLe - 0.1, tLe + 0.2));
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={lerp(1.35, 1.0, abre) + 0.03 * prog(t, tLe, d)} fx={540} fy={1000}>
        <Estomago t={tt} vel={t < tLe ? 1 : 0.4} nivel={1460} />
        {Array.from({length: 7}, (_, i) => { const q = (tt * 0.5 + rnd(i, 71)) % 1; return <Gota key={i} t={t} x={100 + rnd(i, 72) * 880} y={500 + q * 1000} s={0.35 + rnd(i, 73) * 0.2} tipo="acido" cara={i < 3} boca="risa" o={Math.min(1, (1 - q) * 4)} />; })}
        {Array.from({length: 6}, (_, i) => <Bloque key={i} x={150 + rnd(i, 74) * 780} y={1100 + rnd(i, 75) * 300 + sw(tt, 14, 1.4, i)} s={0.8} r={tt * 30 + i * 40} />)}
        <g transform={`translate(790 1200) rotate(${lerp(90, 0, flip)}) scale(${1 + golpe(t, tLe + 0.2, 0.3) * 0.08})`}><RelojArena t={t} x={0} y={0} s={0.75} q={prog(t, tLe, tLe + 8)} /></g>
        {para > 0 ? <g transform={`translate(${430 + sw(t, 10, 1.5)} ${yC}) scale(${para})`}>
          <path d="M-60 -60 L-170 -250 M60 -60 L170 -250 M0 -90 L0 -260" stroke="#E8DCC0" strokeWidth={5} />
          <g filter="url(#vMiga)"><path d="M-210 -230 Q0 -400 210 -230 Q160 -250 105 -226 Q50 -256 0 -228 Q-50 -256 -105 -226 Q-160 -250 -210 -230 Z" fill="url(#ygTrama)" /></g>
        </g> : null}
        <Cucharada t={t} x={430 + sw(t, 10, 1.5)} y={yC} s={0.9} r={t < tLe ? sw(t, 12, 9) : sw(t, 4, 1.5)} boca={t < tLe ? 'o' : 'feliz'} sudor={t < tLe ? 1 : 0} my={t < tLe ? 1 : 0} mx={t > tLe ? 0.8 : 0} />
      </Cam>
      <Rot x={250} y={1470} ax={330} ay={1330} k={prog(t, tEs + 0.05, tEs + 0.3)}>estómago</Rot>
      <Vin />
    </g>
  );
};

// e6 · «El ácido la apelmaza en grumos blandos; puede llenarte más rato.»
const GRU: [number, number, number][] = [[330, 1180, 1], [560, 1110, 1.1], [790, 1190, 0.95], [430, 1390, 1], [690, 1400, 1.05]];
const ESTOM = 'M440 560 Q420 700 390 820 Q330 1100 420 1300 Q540 1500 760 1420 Q910 1340 890 1140 Q870 960 730 900 Q630 860 610 760 Q600 650 580 560 Z';
const EscGrumos: React.FC<E> = ({t, d, c}) => {
  const tAc = c('ácido'), tAp = c('apelmaza'), tGr = c('grumos'), tBl = c('blandos'), tPu = c('puede'), tLl = c('llenarte');
  const corte = tPu - 0.05;
  if (t < corte) {
    const k = prog(t, tAp, tAp + 0.35);
    return (
      <g>
        <LuzDefs /><MisDefs />
        <Cam z={lerp(1.1, 1.18, prog(t, 0, corte))} fx={560} fy={1180}>
          <Estomago t={t} nivel={1560} />
          <ellipse cx={560} cy={1260} rx={480} ry={300} fill="url(#ygHalo)" opacity={0.5} />
          {k < 1 ? <g opacity={1 - k} filter="url(#ygVGrumo)"><path d={blob(1, 12, 3, 0.15, t)} transform="translate(560 1270) scale(400 210)" fill="#FDF8EC" /></g> : null}
          {GRU.map(([x, y, s], i) => { const q = back(prog(t, tAp + i * 0.06, tAp + 0.3 + i * 0.06)); return q > 0 ? <Grumo key={i} t={t} x={x + sw(t, 6, 1.2, i)} y={y} s={s * q} seed={i + 2} sq={golpe(t, tAp + 0.3 + i * 0.06, 0.3) + (i === 1 ? golpe(t, tBl, 0.4) * 1.5 : 0)} boca={i === 1 && t > tBl ? 'risa' : 'feliz'} mx={i < 2 ? 1 : -1} /> : null; })}
          {[0, 1, 2].map((i) => { const t0 = tAc - 0.3 + i * 0.12, q = prog(t, t0, t0 + 0.45); return q > 0 && q < 1 ? <Gota key={i} t={t} x={380 + i * 180} y={lerp(640, 1180, easeIn(q))} s={0.6} tipo="acido" cara boca="risa" /> : null; })}
          {(() => { const q = prog(t, tBl - 0.3, tBl); return q > 0 && t < tBl + 0.4 ? <Gota t={t} x={560} y={lerp(700, 1010, easeIn(q))} s={0.55} tipo="acido" cara boca="risa" /> : null; })()}
          {Array.from({length: 6}, (_, i) => { const q = (t * 0.6 + rnd(i, 81)) % 1; return <Gota key={`a${i}`} t={t} x={150 + rnd(i, 82) * 820} y={560 + q * 500} s={0.3} tipo="acido" o={0.7 * (1 - q)} />; })}
        </Cam>
        <Rot x={300} y={820} ax={430} ay={1040} k={prog(t, tGr, tGr + 0.25)}>grumos</Rot>
        <Vin />
      </g>
    );
  }
  const ll = ease(prog(t, tLl, d + 0.3));
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={lerp(1.0, 1.05, prog(t, corte, d))} fx={540} fy={1000}>
        <Cuerpo t={t} />
        <ellipse cx={640} cy={1100} rx={420} ry={500} fill="url(#ygHalo)" opacity={0.35 + ll * 0.25} />
        <g filter="url(#ygVRosa)"><path d="M470 430 L560 430 L580 600 L440 600 Z" fill="#D9607A" /><path d={ESTOM} fill="#E8708A" /><path d="M880 1150 Q960 1260 900 1380 Q860 1460 900 1560" stroke="#E8708A" strokeWidth={60} fill="none" strokeLinecap="round" /></g>
        <path d={ESTOM} transform="translate(640 1140) scale(0.82) translate(-640 -1140)" fill="url(#ygEst)" />
        {Array.from({length: 5}, (_, i) => <path key={i} d={`M${480 + i * 40} ${900 + i * 60} q60 ${-20 + sw(t, 6, 1, i)} 120 0 t120 0`} stroke="#7A1A36" strokeWidth={10} fill="none" opacity={0.35} />)}
        <path d={`M440 1290 Q560 ${1240 + sw(t, 6, 1.4)} 820 1230 Q840 1330 760 1370 Q560 1430 450 1320 Z`} fill="url(#ygAcido)" opacity={0.6} />
        {[[520, 1250, 0.55], [640, 1290, 0.6], [760, 1220, 0.5], [580, 1170, 0.45]].map(([x, y, s], i) => <Grumo key={i} t={t} x={x + (t - corte) * 8} y={y + sw(t, 4, 1, i)} s={s} seed={i + 4} boca="feliz" mx={-1} />)}
        <g transform="translate(190 0)" filter="url(#vDuro)"><rect x={-46} y={700} width={92} height={620} rx={46} fill="#EAF2FF" opacity={0.9} /></g>
        <rect x={164} y={lerp(1110, 790, ll)} width={52} height={lerp(190, 510, ll)} rx={26} fill={MIEL} />
        {[0, 1, 2, 3].map((i) => <rect key={i} x={150} y={800 + i * 120} width={26} height={6} fill={AZO} />)}
        <circle cx={190} cy={1320} r={56} fill={MIEL} />
        <RelojArena t={t} x={880} y={760} s={0.5} q={prog(t, corte, corte + 6) * 0.5 + 0.1} />
      </Cam>
      <Rot x={250} y={600} ax={190} ay={750} k={prog(t, tLl, tLl + 0.25)}>llenura</Rot>
      <Vin />
    </g>
  );
};

// e7 · «Luego viaja en piezas diminutas hasta tus músculos.»
const Glob: React.FC<{x: number; y: number; s?: number; r?: number}> = ({x, y, s = 1, r = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}><ellipse rx={50} ry={32} fill="#E0404E" /><ellipse rx={24} ry={12} fill="#A8202E" /><path d="M-34 -14 Q-16 -26 8 -24" stroke="#FFB0B8" strokeWidth={6} fill="none" strokeLinecap="round" /></g>
);
const COLA = ['#5AA0FF', '#FFC04A', '#7CE0A0', '#FF8AA8'];
const Bolita: React.FC<{t: number; x: number; y: number; s?: number; i: number; cara?: boolean; brillo?: number}> = ({t, x, y, s = 1, i, cara = false, brillo = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {brillo > 0 ? <circle r={50} fill="url(#ygHaloAz)" opacity={brillo} /> : null}
    <circle r={28} fill={COLA[i % 4]} />
    <circle cx={-9} cy={-10} r={9} fill="#fff" opacity={0.6} />
    {cara ? <Cara t={t + i} x={0} y={2} s={0.16} boca="feliz" sep={70} /> : null}
  </g>
);
const EscMusculo: React.FC<E> = ({t, d, c}) => {
  const tPi = c('piezas'), tDi = c('diminutas'), tHa = c('hasta'), tMu = c('músculos');
  const corte = tHa - 0.05;
  if (t < corte) {
    const parte = ease(prog(t, tPi, tDi + 0.15));
    const vy = (x: number) => 1480 - (x + 100) * 0.62;
    return (
      <g>
        <LuzDefs /><MisDefs />
        <Cam z={lerp(1.05, 1.15, prog(t, 0, corte))} fx={540} fy={1060}>
          <Cuerpo t={t} />
          <path d="M-200 1650 L1300 720 L1300 1100 L-200 2030 Z" fill="#8A1A2C" opacity={0.95} />
          <path d="M-200 1700 L1300 770 L1300 1050 L-200 1980 Z" fill="#C8384A" />
          <path d="M-200 1700 L1300 770" stroke="#FF9AA8" strokeWidth={8} opacity={0.6} />
          {Array.from({length: 9}, (_, i) => { const x = ((rnd(i, 91) * 1500 + t * 260) % 1500) - 200; return <Glob key={i} x={x} y={vy(x) + 260 + (rnd(i, 92) - 0.5) * 120} s={0.9} r={-32 + sw(t, 20, 2, i)} />; })}
          {Array.from({length: 4}, (_, b) => {
            const x0 = -40 + b * 230 + t * 160, y0 = vy(x0) + 240 + (b % 2 ? 50 : -30);
            return parte < 0.05 ? <Bloque key={b} t={t} x={x0} y={y0} s={1.6} r={t * 60 + b * 20} cara />
              : <g key={b}>{[0, 1, 2, 3].map((j) => { const a = j * 1.57 + b, rr = parte * 70; return <Bolita key={j} t={t} i={j + b} x={x0 + Math.cos(a) * rr + parte * j * 26} y={y0 + Math.sin(a) * rr * 0.6} s={0.9} cara={j === 0} />; })}</g>;
          })}
          <Grumo t={t} x={90} y={1640} s={0.8} seed={5} boca="risa" mx={1} />
        </Cam>
        <Rot x={680} y={760} ax={560} ay={1020} k={prog(t, tPi + 0.05, tPi + 0.3)}>piezas</Rot>
        <Vin />
      </g>
    );
  }
  const flex = back(prog(t, tMu - 0.05, tMu + 0.3)) * (t > tMu - 0.05 ? 1 : 0);
  const MUS = 'M-480 0 Q-300 -230 0 -250 Q300 -230 480 0 Q300 230 0 250 Q-300 230 -480 0 Z';
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={lerp(1.08, 1.0, easeOut(prog(t, corte, corte + 0.3)))} fx={540} fy={1060}>
        <Cuerpo t={t} />
        {Array.from({length: 14}, (_, i) => <circle key={i} cx={rnd(i, 95) * 1080} cy={560 + rnd(i, 96) * 1000} r={40 + rnd(i, 97) * 50} fill="#C8465A" opacity={0.18} />)}
        <ellipse cx={540} cy={1100} rx={560} ry={380} fill="url(#ygHalo)" opacity={0.4 + flex * 0.3} />
        <rect x={-60} y={1080} width={140} height={44} rx={22} fill="#F2E8DA" /><rect x={1000} y={1080} width={140} height={44} rx={22} fill="#F2E8DA" />
        <g transform={`translate(540 1100) scale(${1 - flex * 0.06} ${1 + flex * 0.14})`}>
          <g filter="url(#ygVRosa)"><path d={MUS} fill="url(#ygMus)" /></g>
          {Array.from({length: 9}, (_, i) => { const y = -200 + i * 50; return <path key={i} d={`M${-420 + Math.abs(y) * 0.6} ${y} Q0 ${y * 1.08} ${420 - Math.abs(y) * 0.6} ${y}`} stroke="#FFB8C0" strokeWidth={5} fill="none" opacity={0.45} />; })}
          {Array.from({length: 12}, (_, i) => { const a = (i / 12) * Math.PI * 2, q = prog(t, tHa + i * 0.04, tHa + 0.25 + i * 0.04); return q > 0 ? <Bolita key={i} t={t} i={i} x={lerp(Math.cos(a) * 700, Math.cos(a) * 280, q)} y={lerp(Math.sin(a) * 500, Math.sin(a) * 150, q)} s={0.7} brillo={golpe(t, tHa + 0.25 + i * 0.04, 0.4)} /> : null; })}
          <Cara t={t} x={0} y={-30} s={0.95} boca={t > tMu ? 'risa' : 'o'} my={-0.2} sep={80} />
        </g>
      </Cam>
      <Rot x={300} y={700} ax={420} ay={900} k={prog(t, tMu, tMu + 0.25)}>músculo</Rot>
      <Vin />
    </g>
  );
};

// e8 · «Casi tres huevos de proteína en un vaso, sin encender la sartén.»
const EscTresHuevos: React.FC<E> = ({t, d, c}) => {
  const tTr = c('tres'), tHv = c('huevos'), tVa = c('vaso'), tSin = c('sin'), tSa = c('sartén');
  const corte = tSin - 0.05;
  if (t < corte) {
    const llegan = [tTr - 0.1, tTr + 0.08, tHv + 0.05];
    const peso = llegan.reduce((a, t0) => a + ease(prog(t, t0 + 0.3, t0 + 0.5)), 0);
    const ang = -14 + peso * 4.2 + golpe(t, llegan[2] + 0.5, 0.5) * 3 * Math.sin(t * 20);
    const rad = (ang * Math.PI) / 180, L = 320, py = 860;
    const pL = {x: 540 - L * Math.cos(rad), y: py - L * Math.sin(rad)}, pR = {x: 540 + L * Math.cos(rad), y: py + L * Math.sin(rad)};
    const lbl = back(prog(t, tHv + 0.2, tHv + 0.5));
    return (
      <g>
        <LuzDefs /><MisDefs />
        <Cam z={lerp(1.12, 1.18, prog(t, 0, corte))} fx={540} fy={960}>
          <CocinaTarde t={t} mesa={1450} estante={false} />
          <ellipse cx={540} cy={1050} rx={480} ry={420} fill="url(#ygHalo)" opacity={0.8} />
          <g filter="url(#vDuro)">
            <rect x={520} y={py} width={40} height={1450 - py - 40} fill="#C89A3A" />
            <path d="M400 1450 Q540 1380 680 1450 Z" fill="#B08024" />
            <path d={`M${pL.x} ${pL.y} L${pR.x} ${pR.y}`} stroke="#D9AA44" strokeWidth={22} strokeLinecap="round" />
            <circle cx={540} cy={py} r={26} fill="#F2C860" />
          </g>
          {[pL, pR].map((p, i) => (
            <g key={i}>
              <path d={`M${p.x} ${p.y} L${p.x - 150} ${p.y + 260} M${p.x} ${p.y} L${p.x + 150} ${p.y + 260}`} stroke="#8A6A2A" strokeWidth={5} />
              <g filter="url(#vDuro)"><path d={`M${p.x - 170} ${p.y + 260} Q${p.x} ${p.y + 340} ${p.x + 170} ${p.y + 260} Z`} fill="#D9AA44" /></g>
            </g>
          ))}
          <Griego t={t} x={pL.x} y={pL.y + 275} s={0.62} boca={t > tHv + 0.5 ? 'risa' : 'feliz'} mx={1} my={0.2} cejas={t > tHv + 0.5 ? 0 : 1} />
          {llegan.map((t0, i) => {
            const q = prog(t, t0, t0 + 0.32), x1 = pR.x - 90 + i * 90, y1 = pR.y + 285 - (i === 1 ? 20 : 0);
            return q > 0 ? <Huevo key={i} t={t} x={lerp(1250, x1, q)} y={lerp(1300, y1, q) - Math.sin(q * Math.PI) * 300} s={0.48} r={(1 - q) * -200 + sw(t, 3, 3, i)} mx={-1} boca={q < 1 ? 'o' : 'risa'} sq={golpe(t, t0 + 0.32, 0.3)} fase={i * 0.6} /> : null;
          })}
          {[pL, pR].map((p, i) => <g key={`l${i}`}><Txt x={p.x} y={p.y + 380} s={50} c="#fff">{i ? '3 huevos' : '1 vaso'}</Txt></g>)}
          {lbl > 0 ? <g transform={`translate(540 640) scale(${lbl})`}><Txt x={4} y={4} s={96} c="#6A3010">casi iguales</Txt><Txt x={0} y={0} s={96} c="#FFF6E0">casi iguales</Txt></g> : null}
        </Cam>
        <Fuente x={540} y={1505} texto="USDA" k={prog(t, tVa, tVa + 0.3)} />
        <Vin />
      </g>
    );
  }
  const tapa = easeIn(prog(t, tSa - 0.2, tSa)), tela = ease(prog(t, tSin, tSin + 0.4));
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={lerp(1.3, 1.2, easeOut(prog(t, corte, corte + 0.3))) + golpe(t, tSa, 0.2) * 0.02} fx={540} fy={1200}>
        <Encimera t={t} y={1300} />
        <g filter="url(#ygVMueble)"><rect x={-200} y={1300} width={1480} height={900} fill="#2A2C32" /></g>
        {[-260, 0, 260].map((dx, i) => <g key={i}><ellipse cx={540 + dx} cy={1520} rx={44} ry={20} fill="#1A1A1E" /><rect x={536 + dx} y={1492} width={8} height={30} rx={4} fill="#E8E8F0" /></g>)}
        <ellipse cx={540} cy={1360} rx={260} ry={60} fill="#1A1A1E" />
        <Sarten x={540} y={1340} s={1.05} tapa={tapa} tela={tela} />
        {[0, 1, 2].map((i) => <Huevo key={i} t={t} x={150 + i * 95} y={1300 - (i === 1 ? 10 : 0)} s={0.5} r={sw(t, 3, 2, i)} mx={1} my={0.4} boca={t > tSa ? 'triste' : 'o'} fase={i} sq={golpe(t, tSa + 0.05, 0.3)} />)}
        <Griego t={t} x={830} y={1300} s={0.6} boca="risa" mx={-1} my={0.3} />
      </Cam>
      <Vin />
    </g>
  );
};

// e9 · «Mándaselo a quien merienda galletas y luego pide cena.»
const EscOficina: React.FC<E> = ({t, d, c}) => {
  const tMa = c('Mándaselo'), tGa = c('galletas'), tLu = c('luego'), tCe = c('cena');
  const zoom = ease(prog(t, tLu - 0.05, tLu + 0.2));
  const hora = lerp(5, 7, ease(prog(t, tLu, tLu + 0.5)));
  const vuela = prog(t, tMa, tMa + 0.9), burb = back(prog(t, tCe - 0.05, tCe + 0.25));
  const mastica = t > tGa && t < tLu ? Math.abs(Math.sin(t * 14)) : 0;
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={lerp(1.12, 1.4, zoom)} fx={lerp(540, 600, zoom)} fy={lerp(930, 880, zoom)}>
        <rect x={-500} y={-500} width={2080} height={3000} fill="url(#ygOfi)" />
        <rect x={-60} y={440} width={560} height={560} rx={14} fill="url(#ygAtard)" />
        {Array.from({length: 9}, (_, i) => { const h = 140 + rnd(i, 101) * 260; return <g key={i}><rect x={-60 + i * 64} y={1000 - h} width={56} height={h} fill="#2A2448" />{Array.from({length: 4}, (_, j) => <rect key={j} x={-48 + i * 64} y={1000 - h + 20 + j * 34} width={12} height={14} fill="#FFD890" opacity={rnd(i * 4 + j, 103) > 0.5 ? 0.8 : 0.15} />)}</g>; })}
        <rect x={-60} y={440} width={560} height={560} rx={14} fill="none" stroke="#C8CED6" strokeWidth={18} /><rect x={212} y={440} width={14} height={560} fill="#C8CED6" />
        <Reloj t={t} x={850} y={610} s={0.7} h={hora} r={golpe(t, tLu + 0.5, 0.4) * sw(t, 6, 30)} />
        <g filter="url(#vHoja)"><path d="M700 1000 L740 900 L780 1000 Z" fill="#C8643A" />{[-1, 0, 1].map((i) => <ellipse key={i} cx={740 + i * 30} cy={850} rx={22} ry={60} fill="#4E8A3A" transform={`rotate(${i * 25 + sw(t, 3, 1.4, i)} 740 900)`} />)}</g>
        <Persona t={t} x={400} y={1170} s={0.85} boca={t > tCe ? 'o' : mastica > 0.5 ? 'risa' : 'feliz'} mx={t > tLu ? 1 : 0.3} my={t > tLu ? -0.6 : 0.6} r={t > tLu ? 6 : 0} />
        <rect x={-200} y={1250} width={1480} height={500} fill="#6A4A3A" />
        <rect x={-200} y={1250} width={1480} height={500} fill="#fff" filter="url(#madera)" opacity={0.35} />
        <rect x={-200} y={1244} width={1480} height={14} fill="#B08A6A" />
        <path d="M245 1200 Q230 1260 300 1310" stroke="url(#ygCamisa)" strokeWidth={60} fill="none" strokeLinecap="round" />
        <path d="M555 1200 Q580 1260 520 1310" stroke="url(#ygCamisa)" strokeWidth={60} fill="none" strokeLinecap="round" />
        <circle cx={306} cy={1318} r={30} fill="#EDB48C" /><circle cx={514} cy={1318} r={30} fill="#EDB48C" />
        <g transform="translate(640 1370) rotate(-8)" filter="url(#vDuro)"><rect x={-90} y={-60} width={180} height={110} rx={14} fill="#E8403A" /><rect x={-90} y={-60} width={180} height={30} rx={10} fill="#F2B544" /></g>
        {Array.from({length: 4}, (_, i) => { const q = easeOut(prog(t, tGa + i * 0.06, tGa + 0.4 + i * 0.06)); return <Galleta key={i} x={640 + q * (i - 1.5) * 90} y={1330 + q * (60 + i * 18)} s={0.55} r={q * 120 * (i - 1.5)} />; })}
        {Array.from({length: 12}, (_, i) => { const q = easeOut(prog(t, tGa, tGa + 0.5)); return <circle key={`m${i}`} cx={640 + (rnd(i, 105) - 0.5) * 300 * q} cy={1400 + rnd(i, 106) * 80 * q} r={5} fill="#B8743A" opacity={q} />; })}
        <Griego t={t} x={140} y={1440} s={0.4} r={-10} boca="feliz" mx={1} cejas={1} />
        <g transform="translate(790 1320) rotate(10)" filter="url(#vDuro)"><rect x={-110} y={-200} width={220} height={400} rx={30} fill="#1A1A1E" /><rect x={-96} y={-184} width={192} height={368} rx={20} fill="#F4F6FA" /></g>
        <g transform="translate(790 1320) rotate(10)">
          <rect x={-80} y={-150} width={140} height={60} rx={20} fill="#DDE3EA" /><rect x={-30} y={-70} width={110} height={56} rx={20} fill="#36B08A" />
          <circle cx={0} cy={130} r={30} fill={AZ} /><path d="M-12 118 L16 130 L-12 142 L-6 130 Z" fill="#fff" />
        </g>
        {vuela > 0 && vuela < 1 ? <g transform={`translate(${lerp(830, 1150, vuela)} ${lerp(1450, 700, vuela) - Math.sin(vuela * Math.PI) * 200}) rotate(-25) scale(1.4)`}><path d="M-40 0 L40 -26 L10 30 L0 8 Z" fill="#fff" stroke={AZ} strokeWidth={4} strokeLinejoin="round" /></g> : null}
        {burb > 0 ? <g transform={`translate(620 840) scale(${burb})`}>
          <circle cx={-90} cy={110} r={12} fill="#fff" /><circle cx={-60} cy={80} r={18} fill="#fff" />
          <ellipse rx={120} ry={90} fill="#fff" />
          <ellipse cx={-20} cy={10} rx={58} ry={22} fill="#E6E8EE" /><ellipse cx={-20} cy={2} rx={46} ry={14} fill="#fff" stroke="#C8CED6" strokeWidth={4} />
          <Txt x={66} y={30} s={80} c={AZ}>?</Txt>
        </g> : null}
      </Cam>
      <Vin />
    </g>
  );
};

// e10 · «Mañana mira la etiqueta: natural, sin azúcar, y fruta encima.»
const Rosa: React.FC<{t: number; x: number; y: number; s?: number; r?: number; boca?: Boca; mx?: number; my?: number}> = ({t, x, y, s = 1, r = 0, boca = 'feliz', mx = 0, my = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <g filter="url(#ygVCup)">
      <path d={CUP} fill="#FF9AC0" />
      <path d="M-145.5 -205 L-136 -105 L136 -105 L145.5 -205 Z" fill="#E0407A" />
      <ellipse cx={0} cy={-360} rx={166} ry={30} fill="#FFD0E0" />
      <path d="M-150 -364 Q-100 -420 0 -410 Q100 -420 150 -364 Q0 -340 -150 -364 Z" fill="#FFC0D8" />
    </g>
    {Array.from({length: 12}, (_, i) => <rect key={i} x={-120 + rnd(i, 111) * 240} y={-400 + rnd(i, 112) * 30} width={18} height={6} rx={3} fill={['#FFE04A', '#4AC8FF', '#7CE0A0', '#fff'][i % 4]} transform={`rotate(${rnd(i, 113) * 180} ${-120 + rnd(i, 111) * 240} ${-400 + rnd(i, 112) * 30})`} />)}
    <Cara t={t + 1.3} x={0} y={-292} s={0.58} mx={mx} my={my} boca={boca} sep={74} />
  </g>
);
const Tic: React.FC<{x: number; y: number; k: number; mal?: boolean}> = ({x, y, k, mal = false}) => k <= 0 ? null : (
  <g transform={`translate(${x} ${y}) scale(${back(k)})`}>
    <circle r={34} fill={mal ? '#E0402A' : '#36B08A'} />
    <path d={mal ? 'M-13 -13 L13 13 M13 -13 L-13 13' : 'M-15 0 L-4 12 L16 -12'} stroke="#fff" strokeWidth={9} fill="none" strokeLinecap="round" strokeLinejoin="round" />
  </g>
);
const EscSuper: React.FC<E> = ({t, d, c}) => {
  const tEt = c('etiqueta'), tNa = c('natural'), tSi = c('sin'), tAz = c('azúcar'), tFr = c('fruta');
  const corte = tFr - 0.05;
  if (t < corte) {
    const lu = easeOut(prog(t, 0, tEt + 0.1)), card = back(prog(t, tEt, tEt + 0.3));
    return (
      <g>
        <LuzDefs /><MisDefs />
        <Cam z={lerp(1.08, 1.12, prog(t, 0, corte))} fx={540} fy={925}>
          <rect x={-500} y={-500} width={2080} height={3000} fill="url(#ygSuper)" />
          <rect x={-200} y={450} width={1480} height={22} fill="#EAF8FF" opacity={0.9} /><rect x={-200} y={430} width={1480} height={80} fill="#EAF8FF" opacity={0.12} />
          {[0, 1, 2, 3].map((f) => <g key={f}>
            <rect x={-200} y={640 + f * 230} width={1480} height={14} fill="#9FC8D8" opacity={0.6} />
            {Array.from({length: 12}, (_, i) => <g key={i} transform={`translate(${-60 + i * 100} ${640 + f * 230}) scale(0.3)`}><path d={CUP} fill={['#F4F2EC', '#FF9AC0', '#FFE08A', '#9FC8FF'][(i + f) % 4]} opacity={0.75} /><rect x={-140} y={-200} width={280} height={80} fill={['#3B6FC2', '#E0407A', '#E8A020', '#2C63C6'][(i + f) % 4]} opacity={0.6} /></g>)}
          </g>)}
          {[0, 360, 720].map((x) => <g key={x}><rect x={x - 10} y={480} width={20} height={1100} fill="#C8D8E0" opacity={0.7} /><rect x={x + 10} y={480} width={340} height={1100} fill="url(#ygVidrio)" /></g>)}
          <rect x={-200} y={1450} width={1480} height={600} fill="#123040" />
          <path d="M-200 1450 L1280 1450" stroke="#9FC8D8" strokeWidth={8} />
          <ellipse cx={540} cy={1250} rx={500} ry={300} fill="url(#ygHaloFrio)" opacity={0.5} />
          <Sombra x={360} y={1452} rx={150} /><Griego t={t} x={360} y={1450} s={0.95} boca={t > tSi ? 'risa' : 'feliz'} mx={t > tAz ? 1 : 0} my={-0.5} sq={golpe(t, tNa, 0.3) * -0.6} />
          <Sombra x={760} y={1452} rx={140} /><Rosa t={t} x={760} y={1450 + golpe(t, tAz + 0.1, 0.3) * 20} s={0.9} r={t > tAz ? -6 : 0} boca={t > tAz + 0.1 ? 'triste' : 'feliz'} mx={-1} my={t > tAz ? 0.8 : -0.4} />
          {t > tAz ? Array.from({length: 5}, (_, i) => { const q = prog(t, tAz + 0.1 + i * 0.08, tAz + 0.6 + i * 0.08); return q > 0 && q < 1 ? <g key={i} transform={`translate(${700 + i * 30 + q * (i - 2) * 50} ${1080 + q * 360}) rotate(${q * 200})`}><rect x={-16} y={-16} width={32} height={32} rx={4} fill="#fff" stroke="#C8D0D8" strokeWidth={3} /></g> : null; }) : null}
        </Cam>
        {card > 0 ? <g transform={`translate(540 760) scale(${card})`} filter="url(#vDuro)"><rect x={-330} y={-150} width={660} height={300} rx={30} fill="#FFFDF6" /></g> : null}
        {card > 0 ? <g transform={`translate(540 760) scale(${card})`}>
          <rect x={-330} y={-150} width={660} height={60} rx={30} fill={AZ} />
          <Txt x={-200} y={-4} s={58} c={TIN} a="start">natural</Txt>
          <Txt x={-200} y={96} s={58} c={TIN} a="start">sin azúcar</Txt>
          <Tic x={-250} y={-24} k={prog(t, tNa, tNa + 0.2)} />
          <Tic x={-250} y={76} k={prog(t, tAz, tAz + 0.2)} />
        </g> : null}
        <Lupa id="s" x={lerp(1100, 345, lu)} y={lerp(1600, 1375, lu)} s={0.75} r={-10}>
          <rect x={-130} y={-130} width={260} height={260} fill={AZ} />
          {[-2, -1, 0, 1, 2].map((i) => <path key={i} d={`M${i * 50 - 18} 40 v-70 h36 v50 h-18 v-24`} stroke="#fff" strokeWidth={6} fill="none" />)}
        </Lupa>
        <Vin />
      </g>
    );
  }
  const FR: [string, number, number][] = [['m', -150, 0], ['f', 60, 0.08], ['a', -40, 0.14], ['f', 170, 0.22], ['m', 20, 0.3], ['a', 110, 0.36], ['a', -190, 0.42], ['f', -90, 0.5]];
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={lerp(1.1, 1.0, easeOut(prog(t, corte, corte + 0.3)))} fx={540} fy={1060}>
        <CocinaTarde t={t} mesa={1420} />
        <ellipse cx={540} cy={1250} rx={460} ry={340} fill="url(#ygHalo)" opacity={0.8} />
        <Sombra x={540} y={1560} rx={320} />
        <g transform="translate(540 1400)">
          <g filter="url(#ygVCup)"><path d="M-320 -40 Q-310 170 0 180 Q310 170 320 -40 Z" fill={AZ} /></g>
          {[-2, -1, 0, 1, 2].map((i) => <path key={i} d={`M${i * 90 - 20} 90 v-60 h40 v40 h-20 v-20`} stroke="#fff" strokeWidth={6} fill="none" opacity={0.8} />)}
          <ellipse cx={0} cy={-40} rx={318} ry={64} fill="url(#ygCrema)" />
          <path d="M-120 -50 Q-40 -80 60 -56 Q130 -40 180 -60" stroke="#E6DAC2" strokeWidth={8} fill="none" strokeLinecap="round" />
          {FR.map(([k, x, dt], i) => {
            const t0 = tFr - 0.05 + dt, q = prog(t, t0, t0 + 0.3);
            if (q <= 0) return null;
            const y = lerp(-700, -50 + (i % 3) * 12, easeIn(q)), rr = q * 180 + i * 40;
            return <g key={i} transform={`translate(${x} ${y}) rotate(${rr}) scale(${1 + golpe(t, t0 + 0.3, 0.25) * 0.2})`}>
              {k === 'm' ? <g><rect x={-30} y={-30} width={60} height={60} rx={10} fill="#FFF2D0" /><path d="M-30 -30 h60 v14 h-60 Z" fill="#D9362A" /></g>
                : k === 'f' ? <g><path d="M0 -40 C30 -40 44 -10 36 14 C26 40 8 48 0 48 C-8 48 -26 40 -36 14 C-44 -10 -30 -40 0 -40 Z" fill="url(#ygFresa)" />{[[-14, -6], [12, 0], [-4, 18], [16, 22], [-18, 20]].map(([a, b], j) => <ellipse key={j} cx={a} cy={b} rx={3} ry={5} fill="#FFE04A" />)}<path d="M-20 -38 L0 -52 L20 -38 L0 -32 Z" fill="#4E8A3A" /></g>
                : <g><circle r={24} fill="url(#ygArand)" /><path d="M-6 -20 L0 -14 L6 -20" stroke="#1A1A40" strokeWidth={4} fill="none" /></g>}
            </g>;
          })}
        </g>
        <Griego t={t} x={170} y={1460} s={0.6} r={sw(t, 6, 6)} boca="risa" mx={1} my={0.3} sq={golpe(t, tFr + 0.3, 0.3) * -0.6} />
        <Manzana t={t} x={860} y={1320} s={0.45} r={sw(t, 5, 5)} mx={-1} my={0.4} boca="risa" />
      </Cam>
      <Vin />
    </g>
  );
};

// e11 · «A las siete abres la nevera con hambre y no sabes qué cenar.»
const EscNevera: React.FC<E> = ({t, d, c}) => {
  const tSi = c('siete'), tAb = c('abres'), tHa = c('hambre'), tNo = c('no'), tSa = c('sabes');
  const B = t >= tNo - 0.05, abre = lerp(0.35, 1, ease(prog(t, tAb - 0.1, tAb + 0.4)));
  const parp = t > tSi && t < tSi + 0.12 ? 0.3 : 1;
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={B ? lerp(1.32, 1.38, prog(t, tNo, d)) : lerp(1.0, 1.05, prog(t, 0, tNo))} fx={B ? 430 : 540} fy={B ? 1060 : 1000}>
        <CocinaNoche t={t} />
        <Reloj t={t} x={530} y={620} s={0.7} h={7} r={golpe(t, tSi, 0.5) * sw(t, 8, 30)} />
        <ellipse cx={600} cy={1150} rx={520} ry={600} fill="url(#ygHaloFrio)" opacity={0.55 * abre * parp} />
        <Nevera t={t} x={830} y={1520} s={0.85} abre={abre} luz={parp} />
        <Persona t={t} x={360} y={1270} s={0.9} cansada={1} frio={abre} boca={t > tSa ? 'triste' : 'o'} mx={t > tNo ? 0 : 1} my={t > tNo ? -1 : 0.2} r={t > tNo ? lerp(0, 9, ease(prog(t, tNo, tNo + 0.3))) : 0} />
        {t > tHa ? [0, 1, 2].map((i) => { const q = ((t - tHa) * 2 + i * 0.33) % 1; return <path key={i} d={`M${260 + i * 0} ${1500 - i * 40} q20 -16 40 0 t40 0 t40 0`} transform={`translate(${-q * 30} 0)`} stroke="#FFD890" strokeWidth={7} fill="none" opacity={(1 - q) * prog(t, tHa, tHa + 0.2)} strokeLinecap="round" />; }) : null}
        {[0, 1, 2].map((i) => { const k = back(prog(t, tSa - 0.1 + i * 0.1, tSa + 0.15 + i * 0.1)); return k > 0 ? <g key={i} transform={`translate(${280 + i * 90} ${880 - (i === 1 ? 50 : 0) + sw(t, 8, 3, i)}) scale(${k}) rotate(${(i - 1) * 15})`}><Txt x={0} y={0} s={110} c="#FFF6D8">?</Txt></g> : null; })}
      </Cam>
      <Vin />
    </g>
  );
};

// e12 · «Con Caluru la semana ya está decidida, y esa hora se vuelve tranquila.»
const Plato: React.FC<{a: string; b: string; c2: string}> = ({a, b, c2}) => (
  <g><circle r={56} fill="#fff" stroke="#D8DEE6" strokeWidth={6} /><circle r={42} fill="#F4F2EC" /><ellipse cx={-12} cy={-6} rx={22} ry={16} fill={a} /><ellipse cx={16} cy={8} rx={18} ry={14} fill={b} /><circle cx={-6} cy={20} r={10} fill={c2} /></g>
);
const EscCaluru: React.FC<E> = ({t, d, c}) => {
  const tCa = c('Caluru'), tDe = c('decidida'), tEs = c('esa'), tTr = c('tranquila');
  const B = t >= tEs - 0.05;
  const hoy = t < tDe ? 0 : Math.min(6, Math.floor((t - tDe) * 9));
  const alivio = ease(prog(t, tTr - 0.1, tTr + 0.4));
  const filas = [
    {titulo: 'Pollo al horno', sub: 'con verduras', icono: <Plato a="#D9903E" b="#5E9A3A" c2="#E0402A" />},
    {titulo: 'Lentejas', sub: 'con arroz', icono: <Plato a="#8A5A2A" b="#F4F0E0" c2="#E8A020" />},
    {titulo: 'Tortilla', sub: 'y ensalada', icono: <Plato a="#F2C84A" b="#6FAE3A" c2="#E0402A" />},
    {titulo: 'Merluza', sub: 'con judías', icono: <Plato a="#F4EEE0" b="#4E8A3A" c2="#F2B544" />},
  ];
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={B ? lerp(1.42, 1.48, prog(t, tEs, d)) : lerp(1.0, 1.04, prog(t, 0, tEs))} fx={B ? 440 : 540} fy={B ? 1060 : 1000}>
        <CocinaNoche t={t} calida={1} />
        <Reloj t={t} x={530} y={640} s={0.6} h={7} />
        <g transform="translate(990 980) scale(0.75)">
          <Vaho t={t} x={0} y={-140} w={120} n={8} alto={420} o={0.5 + alivio * 0.3} />
          <g filter="url(#vDuro)"><rect x={-130} y={-120} width={260} height={150} rx={30} fill="#C8463A" /><rect x={-150} y={-140} width={300} height={30} rx={14} fill="#A8362A" /></g>
        </g>
        <ellipse cx={600} cy={1100} rx={460} ry={520} fill="url(#ygHalo)" opacity={0.6 + golpe(t, tCa, 0.8) * 0.4 + alivio * 0.2} />
        <Persona t={t} x={300} y={1240} s={0.9} hombros={lerp(-1, 0.4, alivio)} boca={t > tTr ? 'risa' : 'feliz'} mx={B ? 0.2 : 1} my={B ? 0 : 0.5} r={B ? lerp(0, -5, alivio) : 0} />
        <g transform={`translate(0 ${lerp(-16, 6, alivio)})`}>
          <path d="M130 1290 Q300 1380 470 1310" stroke="url(#ygCamisa)" strokeWidth={62} fill="none" strokeLinecap="round" />
          <path d="M470 1290 Q700 1420 880 1300" stroke="url(#ygCamisa)" strokeWidth={62} fill="none" strokeLinecap="round" />
        </g>
        <Movil id="yg" x={680} y={1150} s={0.6} sub="Tu semana" brillo={golpe(t, tCa, 0.8)} latido={golpe(t, tCa, 0.5)}>
          <PantallaPlan t={t} tDias={-2} tFilas={-2} filas={filas} hoy={hoy} destaca={t > tDe ? Math.min(3, Math.floor((t - tDe) * 4)) : undefined} tDestaca={tDe + Math.min(3, Math.floor(Math.max(0, t - tDe) * 4)) / 4} />
        </Movil>
        <g transform={`translate(0 ${lerp(-16, 6, alivio)})`}><ellipse cx={470} cy={1312} rx={34} ry={42} fill="#EDB48C" /><ellipse cx={882} cy={1298} rx={34} ry={42} fill="#EDB48C" /></g>
        <Griego t={t} x={140} y={1548} s={0.42} r={sw(t, 4, 4)} boca="risa" mx={1} my={-1} />
        <Huevo t={t} x={300} y={1552} s={0.4} r={sw(t, 4, 4, 1)} boca="risa" mx={1} my={-1} />
      </Cam>
      <Vin />
    </g>
  );
};

// e13 · «Si tienes iPhone, comenta APP y te envío Caluru.»
const EscCTA: React.FC<E> = ({t, d, c}) => {
  const tCo = c('comenta'), tAp = c('APP'), tEn = c('envío');
  const z = t > d - 0.5 ? lerp(1.05, 1.0, ease(prog(t, d - 0.5, d))) : lerp(1.0, 1.05, ease(prog(t, 0, d - 0.5)));
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={z} fx={540} fy={1000}>
        <CocinaTarde t={t} mesa={1440} />
        <rect x={-500} y={-500} width={2080} height={3000} fill="#3A1A08" opacity={0.35} />
        <g transform={`translate(540 1000) rotate(${t * 8})`} opacity={0.18}>{Array.from({length: 12}, (_, i) => <path key={i} d="M0 0 L-90 -1200 L90 -1200 Z" fill="#FFE6A0" transform={`rotate(${i * 30})`} />)}</g>
        <ellipse cx={540} cy={980} rx={520} ry={420} fill="url(#ygHalo)" opacity={0.7} />
        {Array.from({length: 16}, (_, i) => { const q = prog(t, tAp, tAp + 0.9), a = rnd(i, 121) * Math.PI * 2; return q > 0 && q < 1 ? <rect key={i} x={540 + Math.cos(a) * 520 * q} y={980 + Math.sin(a) * 420 * q + q * q * 200} width={22} height={12} rx={4} fill={[MIEL, AZ, '#7CE0A0', '#FF8AA8'][i % 4]} transform={`rotate(${q * 400 + i * 30} ${540 + Math.cos(a) * 520 * q} ${980 + Math.sin(a) * 420 * q + q * q * 200})`} opacity={1 - q} /> : null; })}
        <Griego t={t} x={160} y={1595} s={0.7} r={sw(t, 8, 5)} boca="risa" mx={0.5} my={-1} sq={golpe(t, tAp, 0.3) * -0.8} />
        <Manzana t={t} x={700} y={1600} s={0.5} r={sw(t, 8, 5, 2)} boca="risa" mx={-0.6} my={-1} />
        <Huevo t={t} x={868} y={1595} s={0.5} r={sw(t, 8, 5, 1)} boca="risa" mx={-0.6} my={-1} sq={golpe(t, tAp + 0.1, 0.3)} />
      </Cam>
      <g transform={`translate(540 650) scale(${back(prog(t, 0, 0.25)) * (1 + golpe(t, tAp, 0.3) * 0.08)})`}><Txt x={5} y={6} s={124} c={AZO}>Comenta APP</Txt><Txt x={0} y={0} s={124} c="#FFF6E0">Comenta APP</Txt></g>
      <ComentarioAPP t={t} tCom={tCo} tApp={0} tEnv={tEn} x={540} y={960} s={0.9} tema="claro" acento={AZ} avatar={<g transform="translate(0 52)"><Griego t={t} x={0} y={0} s={0.27} boca="risa" corona={false} /></g>} tarjeta tarjetaPos={{x: 560, y: 1260}} tarjetaDesde="derecha" />
      <Vin />
    </g>
  );
};

export const tramos: Tramo[] = [
  {de: 0, a: 0, C: EscGancho},
  {de: 1, a: 1, C: EscVitrina},
  {de: 2, a: 2, C: EscTela},
  {de: 3, a: 3, C: EscBalanza},
  {de: 4, a: 4, C: EscHuevo},
  {de: 5, a: 5, C: EscEstomago},
  {de: 6, a: 6, C: EscGrumos},
  {de: 7, a: 7, C: EscMusculo},
  {de: 8, a: 8, C: EscTresHuevos},
  {de: 9, a: 9, C: EscOficina},
  {de: 10, a: 10, C: EscSuper},
  {de: 11, a: 11, C: EscNevera},
  {de: 12, a: 12, C: EscCaluru},
  {de: 13, a: 13, C: EscCTA},
];
