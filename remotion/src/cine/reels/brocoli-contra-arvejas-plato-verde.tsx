import React from 'react';
import {Cam, Txt, Fuente, back, clamp, ease, easeIn, easeOut, golpe, lerp, prog, rnd, E, P, Tramo} from '../base';
import {LuzDefs, Vol, G, Sombra, Vaho, Vin, Cara, Rot, Boca} from '../luz';
import {Movil, PantallaMacros, ComentarioAPP} from '../kit';

// Reel «brócoli contra arvejas»: la balanza de cocina como ring de pesaje. Paleta: verdes del alimento, terracota/ámbar de fondo, azul de la proteína.

const MisDefs: React.FC = () => (
  <defs>
    <Vol id="bvVBroc" b={9} s="#0F3A14" so={0.55} lo={0.35} e={0.35} ex={20} tex={['0.07', 3]} />
    <Vol id="bvVTallo" b={8} s="#3E6A1E" so={0.45} lo={0.5} e={0.4} ex={26} />
    <Vol id="bvVArv" b={12} s="#1C4A12" so={0.5} lo={0.45} e={0.7} ex={30} />
    <Vol id="bvVAcero" b={8} s="#4A524E" so={0.45} lo={0.6} e={0.6} ex={34} />
    <Vol id="bvVPiel" b={12} s="#8A4426" so={0.4} lo={0.4} e={0.3} ex={24} />
    <Vol id="bvVLoza" b={10} s="#8A7A64" so={0.35} lo={0.6} e={0.5} ex={30} />
    <Vol id="bvVOro" b={9} s="#7A4A08" so={0.5} lo={0.6} e={0.8} ex={30} />
    <G id="bvCopa" c={[[0, '#8ED05A'], [0.5, '#4E9A34'], [1, '#25601E']]} />
    <G id="bvArv" c={[[0, '#E2F79A'], [0.35, '#93D24E'], [0.8, '#4E9A30'], [1, '#2E6E1E']]} />
    <G id="bvProt" c={[[0, '#F0FAFF'], [0.35, '#86CCFF'], [0.8, '#2F7FDB'], [1, '#1B4E9E']]} />
    <G id="bvLlama" cx="50%" cy="70%" r="70%" c={[[0, '#FFF8C0'], [0.4, '#FFC43A'], [1, '#FF5A14']]} />
    <G id="bvAceite" c={[[0, '#FFF6B0'], [0.45, '#F3C83A'], [1, '#B5850E']]} />
    <G id="bvOro" c={[[0, '#FFF4C0'], [0.4, '#F7C83E'], [1, '#B07A10']]} />
    <G id="bvPiel" c={[[0, '#F8C7A0'], [0.6, '#E8A97C'], [1, '#C8805A']]} />
    <G id="bvBarro" c={[[0, '#F09A6A'], [0.6, '#C8603A'], [1, '#8A3A1E']]} />
    <G id="bvHalo" cx="50%" cy="50%" r="50%" c={[[0, '#FFE7A8', 0.75], [0.5, '#FFD27A', 0.28], [1, '#FFD27A', 0]]} />
    <G id="bvHaloFrio" cx="50%" cy="50%" r="50%" c={[[0, '#CFEFFF', 0.85], [0.5, '#8FCBFF', 0.3], [1, '#8FCBFF', 0]]} />
    <G id="bvCelula" cx="45%" cy="40%" r="75%" c={[[0, '#F4FCD0'], [0.6, '#C4E584'], [1, '#86B84E']]} />
    <G id="bvInterior" cx="50%" cy="45%" r="80%" c={[[0, '#D6EE98'], [0.6, '#8CC456'], [1, '#3E7A28']]} />
    <G id="bvRing" cx="50%" cy="45%" r="75%" c={[[0, '#8A3A22'], [0.5, '#4A1810'], [1, '#1A0806']]} />
    <G id="bvFuego" cx="50%" cy="62%" r="80%" c={[[0, '#C8502A'], [0.45, '#6E1E12'], [1, '#1E0604']]} />
    <G id="bvCrema" cx="50%" cy="52%" r="80%" c={[[0, '#FFF1D2'], [0.5, '#F0BE84'], [1, '#9A4E2A']]} />
    <G id="bvVerde" cx="50%" cy="50%" r="80%" c={[[0, '#3FA06A'], [0.55, '#1C5E3E'], [1, '#0A2A1C']]} />
    <G id="bvMorado" cx="40%" cy="40%" r="85%" c={[[0, '#6A4A8E'], [0.55, '#33224E'], [1, '#120A20']]} />
    <G id="bvBok" cx="50%" cy="50%" r="50%" c={[[0, '#FFE6B0', 0.7], [0.75, '#FFD898', 0.4], [1, '#FFD898', 0]]} />
    <linearGradient id="bvPared" x1="0" y1="0" x2="0.25" y2="1"><stop offset="0" stopColor="#2E120C" /><stop offset="0.3" stopColor="#6E2E1C" /><stop offset="0.7" stopColor="#B4623A" /><stop offset="1" stopColor="#DA9460" /></linearGradient>
    <linearGradient id="bvComedor" x1="0" y1="0" x2="0.2" y2="1"><stop offset="0" stopColor="#3A1A10" /><stop offset="0.35" stopColor="#8E4A2A" /><stop offset="1" stopColor="#E8B47A" /></linearGradient>
    <linearGradient id="bvNoche" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0B1638" /><stop offset="1" stopColor="#2C4A86" /></linearGradient>
    <linearGradient id="bvAtardecer" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#4A2A6A" /><stop offset="0.5" stopColor="#E0784A" /><stop offset="1" stopColor="#FFD08A" /></linearGradient>
    <linearGradient id="bvCono" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFE6A8" stopOpacity="0.6" /><stop offset="1" stopColor="#FFE6A8" stopOpacity="0" /></linearGradient>
    <linearGradient id="bvConoFrio" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#D8F2FF" stopOpacity="0.75" /><stop offset="1" stopColor="#D8F2FF" stopOpacity="0" /></linearGradient>
    <linearGradient id="bvAcero" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFFFFF" /><stop offset="0.5" stopColor="#DCE0DA" /><stop offset="1" stopColor="#B4BBB5" /></linearGradient>
    <linearGradient id="bvLcd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#22402E" /><stop offset="1" stopColor="#0C2016" /></linearGradient>
    <linearGradient id="bvTallo" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#6E9E3E" /><stop offset="0.4" stopColor="#CDE890" /><stop offset="1" stopColor="#5E8E34" /></linearGradient>
    <linearGradient id="bvCinta" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFE77A" /><stop offset="1" stopColor="#E0AE18" /></linearGradient>
    <linearGradient id="bvNev" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#C9D4DA" /><stop offset="0.5" stopColor="#F2F6F8" /><stop offset="1" stopColor="#B8C4CA" /></linearGradient>
    <pattern id="bvAzulejo" width="96" height="96" patternUnits="userSpaceOnUse"><rect width="96" height="96" fill="#6A2A18" /><rect x="4" y="4" width="88" height="88" rx="8" fill="#F4E0BE" /><path d="M14 18 Q34 10 56 16" stroke="#fff" strokeWidth="5" opacity="0.7" fill="none" /></pattern>
    <pattern id="bvCuadros" width="160" height="160" patternUnits="userSpaceOnUse"><rect width="160" height="160" fill="#F8EEDA" /><rect width="80" height="80" fill="#D24E36" /><rect x="80" y="80" width="80" height="80" fill="#F8EEDA" /><rect x="80" width="80" height="80" fill="#E8907A" /><rect y="80" width="80" height="80" fill="#E8907A" /><path d="M0 40 H160 M0 120 H160 M40 0 V160 M120 0 V160" stroke="#fff" strokeWidth="3" opacity="0.25" /></pattern>
    <clipPath id="bvMitI"><rect x={-400} y={-500} width={400} height={900} /></clipPath>
    <clipPath id="bvMitD"><rect x={0} y={-500} width={400} height={900} /></clipPath>
  </defs>
);

// ───────────────────────── piezas ─────────────────────────
type PB = {t: number; x: number; y: number; s?: number; r?: number; boca?: Boca; mx?: number; my?: number; fase?: number; sq?: number};

const COPA: [number, number, number][] = [[-150, -270, 78], [150, -270, 78], [-118, -215, 58], [118, -215, 58], [-95, -365, 88], [95, -365, 88], [0, -400, 96], [-55, -285, 92], [55, -285, 92], [0, -320, 100]];
const BOTONES: [number, number, number][] = Array.from({length: 70}, (_, i) => { const a = rnd(i, 3) * Math.PI * 2, q = Math.sqrt(rnd(i, 4)); return [Math.cos(a) * q * 200, -322 + Math.sin(a) * q * 140, 5 + rnd(i, 5) * 7] as [number, number, number]; });

// Brocolino: copa de arbolitos con botones, tallo con carita y bíceps. bi/bd: brazo 0 abajo → 1 arriba flexionado
const Brocoli: React.FC<PB & {bi?: number; bd?: number; guantes?: boolean; plano?: boolean}> = ({t, x, y, s = 1, r = 0, boca = 'feliz', mx = 0, my = 0, fase = 0, sq = 0, bi = 0, bd = 0, guantes = false, plano = false}) => {
  const bal = Math.sin(t * 2.4 + fase) * 2;
  const brazo = (l: number, k: number) => {
    const sh = {x: l * 56, y: -128};
    const el = {x: l * lerp(120, 136, k), y: lerp(-70, -150, k)};
    const ha = {x: l * lerp(130, 100, k), y: lerp(-8, -236, k) + Math.sin(t * 7 + fase + l) * 5 * k};
    const d = `M${sh.x} ${sh.y} L${el.x} ${el.y} L${ha.x} ${ha.y}`;
    return (
      <g key={l}>
        <path d={d} stroke="#4E7E2C" strokeWidth={34} fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <path d={d} stroke="#9CCB5E" strokeWidth={23} fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <ellipse cx={lerp(sh.x, el.x, 0.55) + l * 4} cy={lerp(sh.y, el.y, 0.55) - 8 * k} rx={17 + 9 * k} ry={13 + 7 * k} fill="#B2DA74" />
        {guantes ? <g><circle cx={ha.x} cy={ha.y} r={32} fill="#D8382C" stroke="#7A140E" strokeWidth={5} /><ellipse cx={ha.x - 8} cy={ha.y - 12} rx={11} ry={7} fill="#fff" opacity={0.5} /></g> : <circle cx={ha.x} cy={ha.y} r={17} fill="#A9D46A" stroke="#4E7E2C" strokeWidth={5} />}
      </g>
    );
  };
  return (
    <g transform={`translate(${x} ${y}) rotate(${r + bal}) scale(${s * (1 + sq * 0.1)} ${s * (1 - sq * 0.1)})`}>
      {brazo(-1, bi)}{brazo(1, bd)}
      <g filter={plano ? undefined : 'url(#bvVTallo)'}>
        <path d="M-40 -180 Q-90 -210 -130 -250 M40 -180 Q90 -210 130 -250 M0 -190 L0 -270" stroke="#86B84E" strokeWidth={40} strokeLinecap="round" fill="none" />
        <path d="M-64 0 C-56 -70 -60 -140 -80 -210 L80 -210 C60 -140 56 -70 64 0 Q0 14 -64 0 Z" fill="url(#bvTallo)" />
        <ellipse cx={0} cy={2} rx={62} ry={11} fill="#E4F2B8" />
      </g>
      {[-34, 34].map((xx, i) => <path key={i} d={`M${xx} -14 Q${xx * 1.15} -100 ${xx * 1.5} -196`} stroke="#E6F5BE" strokeWidth={4} opacity={0.35} fill="none" />)}
      <g filter={plano ? undefined : 'url(#bvVBroc)'}>
        {COPA.map(([cx, cy, rr], i) => <circle key={i} cx={cx} cy={cy} r={rr} fill="url(#bvCopa)" />)}
        {BOTONES.map(([bx, by, br], i) => <circle key={`b${i}`} cx={bx} cy={by} r={br} fill={i % 3 ? '#2F6E24' : '#A6DC6A'} opacity={0.5} />)}
      </g>
      <Cara t={t + fase} x={0} y={-118} s={0.38} mx={mx} my={my} boca={boca} />
    </g>
  );
};

// Arveja: bolita verde con brillo, carita y bracitos. rayos: se ve la proteína dentro
const Arveja: React.FC<PB & {rayos?: number; guantes?: boolean; brazos?: number; sudor?: number}> = ({t, x, y, s = 1, r = 0, boca = 'feliz', mx = 0, my = 0, fase = 0, sq = 0, rayos = 0, guantes = false, brazos = -1, sudor = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s * (1 + sq * 0.12)} ${s * (1 - sq * 0.12)})`}>
    {brazos >= 0 ? [-1, 1].map((l) => {
      const h = {x: l * lerp(70, 60, brazos), y: lerp(34, -70, brazos) + Math.sin(t * 9 + fase + l) * 5 * brazos};
      return <g key={l}><path d={`M${l * 44} 14 Q${l * 66} ${lerp(20, -20, brazos)} ${h.x} ${h.y}`} stroke="#3E7E26" strokeWidth={10} fill="none" strokeLinecap="round" />{guantes ? <circle cx={h.x} cy={h.y} r={17} fill="#D8382C" stroke="#7A140E" strokeWidth={4} /> : <circle cx={h.x} cy={h.y} r={9} fill="#7CC244" stroke="#3E7E26" strokeWidth={4} />}</g>;
    }) : null}
    <circle r={52} fill="url(#bvArv)" />
    <path d="M-6 -50 Q0 -62 10 -64" stroke="#5E9A34" strokeWidth={5} fill="none" strokeLinecap="round" />
    {rayos > 0 ? <g opacity={rayos}><circle r={46} fill="#E8FBFF" opacity={0.5} /><circle cx={0} cy={26} r={22} fill="url(#bvHaloFrio)" /><Prote t={t} x={0} y={28} s={0.52} cara={false} /></g> : null}
    <ellipse cx={-20} cy={-26} rx={15} ry={9} fill="#fff" opacity={0.7} transform="rotate(-30 -20 -26)" />
    <Cara t={t + fase} y={rayos > 0 ? -22 : -12} s={0.3} mx={mx} my={my} boca={boca} />
    {sudor > 0 ? <path d="M48 -46 C40 -32 42 -22 50 -22 C58 -22 60 -32 48 -46 Z" fill="#9FE0FF" opacity={sudor} transform={`translate(0 ${((t * 1.5) % 1) * 14})`} /> : null}
  </g>
);

// Bolita de proteína (azul) con carita y bracitos
const Prote: React.FC<{t: number; x: number; y: number; s?: number; boca?: Boca; mx?: number; my?: number; fase?: number; o?: number; cara?: boolean; brillo?: number}> = ({t, x, y, s = 1, boca = 'feliz', mx = 0, my = 0, fase = 0, o = 1, cara = true, brillo = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    {brillo > 0 ? <circle r={62} fill="url(#bvHaloFrio)" opacity={brillo} /> : null}
    {cara ? [-1, 1].map((l) => <path key={l} d={`M${l * 26} 6 q${l * 14} ${-6 + Math.sin(t * 8 + fase + l) * 6} ${l * 22} -14`} stroke="#1B4E9E" strokeWidth={6} strokeLinecap="round" fill="none" />) : null}
    <circle r={30} fill="url(#bvProt)" />
    <ellipse cx={-10} cy={-13} rx={9} ry={5.5} fill="#fff" opacity={0.75} />
    {cara ? <Cara t={t + fase} y={-4} s={0.17} mx={mx} my={my} boca={boca} /> : null}
  </g>
);

// Llamita de energía (caloría)
const Llama: React.FC<{t: number; x: number; y: number; s?: number; fase?: number; cara?: boolean; o?: number}> = ({t, x, y, s = 1, fase = 0, cara = true, o = 1}) => {
  const fl = 1 + Math.sin(t * 13 + fase) * 0.07;
  return (
    <g transform={`translate(${x} ${y}) scale(${s} ${s * fl})`} opacity={o}>
      <path d="M0 -62 C22 -34 38 -12 32 14 C28 34 14 44 0 44 C-14 44 -28 34 -32 14 C-38 -12 -18 -30 -4 -40 C-2 -26 6 -20 8 -14 C10 -30 6 -46 0 -62 Z" fill="url(#bvLlama)" />
      <path d="M0 -8 C10 4 16 14 12 26 C9 34 -9 34 -12 26 C-16 14 -8 4 0 -8 Z" fill="#FFF4B8" opacity={0.85} />
      {cara ? <Cara t={t + fase} y={12} s={0.14} /> : null}
    </g>
  );
};

// Balanza digital de cocina en 3/4, con su pantalla y el platillo de acero (children encima del platillo)
const Balanza: React.FC<{x: number; y: number; s?: number; txt?: string; reb?: number; lcd?: string; children?: React.ReactNode}> = ({x, y, s = 1, txt = '100 g', reb = 0, lcd = '#8CF7A8', children}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <Sombra x={0} y={86} rx={390} ry={46} />
    <g filter="url(#bvVAcero)">
      <path d="M-300 -110 L300 -110 L336 -36 L-336 -36 Z" fill="url(#bvAcero)" />
      <path d="M-336 -36 L336 -36 L310 64 Q306 80 288 80 L-288 80 Q-306 80 -310 64 Z" fill="#C3C9C3" />
    </g>
    <path d="M-330 -34 L330 -34" stroke="#fff" strokeWidth={4} opacity={0.8} />
    <rect x={-150} y={-22} width={300} height={86} rx={16} fill="url(#bvLcd)" stroke="#4E5852" strokeWidth={6} />
    <Txt x={0} y={40} s={58} c={lcd}>{txt}</Txt>
    <circle cx={228} cy={22} r={18} fill="#E0564A" stroke="#7A2A22" strokeWidth={4} /><circle cx={-228} cy={22} r={18} fill="#6E7A74" stroke="#3A423E" strokeWidth={4} />
    <g transform={`translate(0 ${-reb * 16})`}>
      <ellipse cx={0} cy={-70} rx={236} ry={30} fill="#9AA29C" />
      <ellipse cx={0} cy={-78} rx={232} ry={28} fill="#EEF1EC" />
      <ellipse cx={-60} cy={-86} rx={120} ry={8} fill="#fff" opacity={0.7} />
      <g transform="translate(0 -80)">{children}</g>
    </g>
  </g>
);

// Plato de loza en 3/4 con filete azul (children encima)
const PlatoL: React.FC<{x: number; y: number; s?: number; rx?: number; children?: React.ReactNode}> = ({x, y, s = 1, rx = 210, children}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <Sombra x={0} y={rx * 0.1} rx={rx * 1.08} ry={rx * 0.14} />
    <g filter="url(#bvVLoza)"><ellipse rx={rx} ry={rx * 0.28} fill="#F7F2E8" /></g>
    <ellipse cy={-2} rx={rx * 0.72} ry={rx * 0.19} fill="#E9E1D0" />
    <ellipse rx={rx * 0.93} ry={rx * 0.25} fill="none" stroke="#5A8FC4" strokeWidth={5} opacity={0.6} />
    {children}
  </g>
);

// Cuenco de barro: back = fondo del cuenco, children = contenido, luego el frente
const Cuenco: React.FC<{x: number; y: number; s?: number; r?: number; children?: React.ReactNode}> = ({x, y, s = 1, r = 0, children}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <Sombra x={0} y={150} rx={210} ry={26} />
    <ellipse rx={200} ry={44} fill="#9A4A26" /><ellipse cy={6} rx={176} ry={34} fill="#6E2E14" />
    {children}
    <g filter="url(#bvVLoza)"><path d="M-200 0 Q-196 150 0 156 Q196 150 200 0 Q100 40 0 42 Q-100 40 -200 0 Z" fill="url(#bvBarro)" /></g>
    <path d="M-150 60 Q0 100 150 60" stroke="#FFE1C0" strokeWidth={10} fill="none" opacity={0.45} strokeLinecap="round" />
    <path d="M-200 0 Q0 46 200 0" stroke="#F4B48A" strokeWidth={8} fill="none" />
  </g>
);

// Vaso de proteína: una bolita = 1 g, en columna. ts = cuándo cae cada una; ult = tamaño de la última (fracción)
const VASO = 'M-76 -356 L76 -356 L66 -14 Q64 0 50 0 L-50 0 Q-64 0 -66 -14 Z';
const Vaso: React.FC<{t: number; x: number; y: number; s?: number; ts: number[]; ult?: number; desde?: number}> = ({t, x, y, s = 1, ts, ult = 1, desde = -620}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <Sombra x={0} y={8} rx={110} ry={18} />
    <path d={VASO} fill="#CFEFFF" fillOpacity={0.16} />
    {[1, 2, 3, 4, 5, 6].map((i) => <path key={i} d={`M44 ${-i * 56 + 22} L68 ${-i * 56 + 22}`} stroke="#fff" strokeWidth={5} opacity={0.6} strokeLinecap="round" />)}
    {ts.map((t0, i) => {
      const k = prog(t, t0, t0 + 0.26);
      if (k <= 0) return null;
      const sc = i === ts.length - 1 ? ult : 1;
      const yy = lerp(desde, -30 * sc - i * 56 - (i === ts.length - 1 ? 0 : 0), easeIn(k)) - golpe(t, t0 + 0.26, 0.25) * 16;
      return <Prote key={i} t={t} x={0} y={yy} s={0.9 * sc} fase={i} boca={k < 1 ? 'o' : 'feliz'} my={k < 1 ? 1 : -0.4} />;
    })}
    <path d={VASO} fill="none" stroke="#EAF7FF" strokeWidth={7} opacity={0.85} />
    <path d="M-56 -330 L-46 -30" stroke="#fff" strokeWidth={13} opacity={0.32} strokeLinecap="round" />
    <ellipse cx={0} cy={-356} rx={76} ry={13} fill="none" stroke="#EAF7FF" strokeWidth={5} opacity={0.7} />
  </g>
);

// Balanza de dos platillos: ang en grados (positivo = baja el derecho)
const Platillos: React.FC<{x: number; y: number; s?: number; ang: number; izq?: React.ReactNode; der?: React.ReactNode}> = ({x, y, s = 1, ang, izq, der}) => {
  const a = (ang * Math.PI) / 180, L = 330;
  const pI = {x: -L * Math.cos(a), y: -L * Math.sin(a)}, pD = {x: L * Math.cos(a), y: L * Math.sin(a)};
  const plat = (p: P, ch: React.ReactNode, k: number) => (
    <g key={k} transform={`translate(${p.x} ${p.y})`}>
      <path d="M0 0 L-160 230 M0 0 L160 230" stroke="#8A6A2A" strokeWidth={6} />
      <ellipse cy={230} rx={186} ry={30} fill="#9A6A18" />
      <g transform="translate(0 232)">{ch}</g>
      <g filter="url(#bvVOro)"><path d="M-186 230 Q0 330 186 230 Q0 262 -186 230 Z" fill="url(#bvOro)" /></g>
      <circle r={16} fill="url(#bvOro)" />
    </g>
  );
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <Sombra x={0} y={770} rx={260} ry={34} />
      <g filter="url(#bvVOro)">
        <path d="M-26 0 L26 0 L40 740 L-40 740 Z" fill="url(#bvOro)" />
        <ellipse cx={0} cy={750} rx={170} ry={40} fill="url(#bvOro)" />
        <g transform={`rotate(${ang})`}><rect x={-356} y={-16} width={712} height={32} rx={16} fill="url(#bvOro)" /></g>
        <circle r={38} fill="url(#bvOro)" />
      </g>
      <path d="M0 -40 L0 -110" stroke="#B07A10" strokeWidth={10} strokeLinecap="round" />
      <path d={`M0 -96 L${Math.sin(a) * 140} -40`} stroke="#D83A2A" strokeWidth={8} strokeLinecap="round" />
      {plat(pI, izq, 0)}{plat(pD, der, 1)}
    </g>
  );
};

// Trofeo dorado; parte: 0 entero → 1 partido en dos mitades
const Trofeo: React.FC<{x: number; y: number; s?: number; r?: number; parte?: number}> = ({x, y, s = 1, r = 0, parte = 0}) => {
  const copa = (
    <g>
      <path d="M-104 -160 C-170 -160 -170 -70 -80 -70 M104 -160 C170 -160 170 -70 80 -70" stroke="#C8901A" strokeWidth={18} fill="none" strokeLinecap="round" />
      <path d="M-100 -210 L100 -210 C100 -90 56 -44 0 -40 C-56 -44 -100 -90 -100 -210 Z" fill="url(#bvOro)" />
      <rect x={-16} y={-44} width={32} height={60} fill="#D9A22A" />
      <rect x={-76} y={14} width={152} height={40} rx={8} fill="url(#bvOro)" />
      <path d="M0 -176 L12 -146 L44 -146 L18 -126 L28 -96 L0 -114 L-28 -96 L-18 -126 L-44 -146 L-12 -146 Z" fill="#FFF6C8" />
      <path d="M-74 -190 Q-70 -110 -30 -74" stroke="#fff" strokeWidth={10} fill="none" opacity={0.5} strokeLinecap="round" />
    </g>
  );
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} filter="url(#bvVOro)">
      <g transform={`translate(${-parte * 90} ${parte * 20}) rotate(${-parte * 16})`} clipPath="url(#bvMitI)">{copa}</g>
      <g transform={`translate(${parte * 90} ${parte * 20}) rotate(${parte * 16})`} clipPath="url(#bvMitD)">{copa}</g>
    </g>
  );
};

// Persona de hombros para arriba (una cabeza, sin manos): gesto con cejas, boca, hombros
const Persona: React.FC<{t: number; x: number; y: number; s?: number; boca?: Boca; mx?: number; my?: number; cejas?: number; caida?: number; ropa?: string; pelo?: string; r?: number; despeinado?: number}> = ({t, x, y, s = 1, boca = 'feliz', mx = 0, my = 0, cejas = 0, caida = 0, ropa = '#5B7FB8', pelo = '#3A2418', r = 0, despeinado = 0}) => {
  const resp = Math.sin(t * 1.6) * 1.5;
  const hy = caida * 22;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d={`M-236 340 C-238 ${176 + caida * 34} -176 ${100 + caida * 30} -70 ${88 + hy} L70 ${88 + hy} C176 ${100 + caida * 30} 238 ${176 + caida * 34} 236 340 Z`} fill={ropa} />
      {[-150, -75, 75, 150].map((xx) => <path key={xx} d={`M${xx} ${150 + Math.abs(xx) * 0.2 + caida * 20} L${xx * 1.05} 340`} stroke="#fff" strokeWidth={10} opacity={0.16} />)}
      <path d={`M-38 30 L-40 ${100 + hy} Q0 ${120 + hy} 40 ${100 + hy} L38 30 Z`} fill="#C8805A" />
      <path d={`M-66 ${90 + hy} L0 ${156 + hy} L66 ${90 + hy}`} stroke="#fff" strokeWidth={10} fill="none" opacity={0.55} strokeLinejoin="round" />
      <g transform={`translate(0 ${hy * 0.6}) rotate(${r + resp})`}>
        <g filter="url(#bvVPiel)">
          <circle cx={-114} cy={-40} r={26} fill="url(#bvPiel)" /><circle cx={114} cy={-40} r={26} fill="url(#bvPiel)" />
          <ellipse cx={0} cy={-60} rx={116} ry={130} fill="url(#bvPiel)" />
        </g>
        <path d="M-124 -62 C-142 -192 -40 -232 20 -216 C112 -202 152 -140 124 -62 C110 -112 70 -152 0 -152 C-60 -150 -102 -122 -124 -62 Z" fill={pelo} />
        <path d={`M-20 -214 Q${-40 - despeinado * 30} ${-262 - despeinado * 20} ${-6 - despeinado * 40} -248 M20 -214 Q${30 + despeinado * 40} ${-258 - despeinado * 26} ${50 + despeinado * 30} -236`} stroke={pelo} strokeWidth={16} fill="none" strokeLinecap="round" />
        <path d={`M-66 ${-92 + cejas * 4} L-24 ${-100 - cejas * 12}`} stroke="#3A2418" strokeWidth={9} strokeLinecap="round" />
        <path d={`M66 ${-92 + cejas * 4} L24 ${-100 - cejas * 12}`} stroke="#3A2418" strokeWidth={9} strokeLinecap="round" />
        <Cara t={t} x={0} y={-50} s={0.4} mx={mx} my={my} boca={boca} sep={80} />
      </g>
    </g>
  );
};

// Cuchara de acero con aceite dorado, gafas de sol
const Cuchara: React.FC<{t: number; x: number; y: number; s?: number; r?: number; brillo?: number; boca?: Boca}> = ({t, x, y, s = 1, r = 0, brillo = 0, boca = 'feliz'}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <g filter="url(#bvVAcero)">
      <path d="M92 -14 L380 -52 Q398 -40 384 -24 L96 18 Z" fill="#C9CFCA" />
      <ellipse rx={116} ry={66} fill="#D7DCD6" />
    </g>
    <ellipse cx={-4} cy={-6} rx={96} ry={50} fill="url(#bvAceite)" />
    <ellipse cx={-36} cy={-26} rx={30} ry={10} fill="#FFFBE0" opacity={0.85} />
    <Cara t={t} x={-4} y={-10} s={0.26} boca={boca} />
    <g transform="translate(-4 -10)">
      <rect x={-46} y={-14} width={36} height={26} rx={9} fill="#1A1A22" /><rect x={10} y={-14} width={36} height={26} rx={9} fill="#1A1A22" />
      <path d="M-10 -4 L10 -4" stroke="#1A1A22" strokeWidth={5} />
      <path d="M-40 -8 L-26 -8" stroke="#fff" strokeWidth={3} opacity={0.6} /><path d="M16 -8 L30 -8" stroke="#fff" strokeWidth={3} opacity={0.6} />
    </g>
    {brillo > 0 ? <g opacity={brillo}><path d="M60 -110 L72 -70 L112 -58 L72 -46 L60 -6 L48 -46 L8 -58 L48 -70 Z" fill="#FFF8D0" /><circle cx={0} cy={0} r={170} fill="url(#bvHalo)" /></g> : null}
  </g>
);

// Botella de aceite de oliva con aceituna en la etiqueta
const Botella: React.FC<{t: number; x: number; y: number; s?: number; r?: number; guino?: number}> = ({t, x, y, s = 1, r = 0, guino = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <Sombra x={0} y={6} rx={100} ry={16} />
    <g filter="url(#bvVLoza)">
      <path d="M-24 -380 L24 -380 L24 -300 C24 -260 80 -250 80 -190 L80 -14 Q80 0 66 0 L-66 0 Q-80 0 -80 -14 L-80 -190 C-80 -250 -24 -260 -24 -300 Z" fill="#6E7A1E" />
    </g>
    <path d="M-60 -170 L-60 -30" stroke="#E8F08A" strokeWidth={12} opacity={0.4} strokeLinecap="round" />
    <rect x={-30} y={-410} width={60} height={40} rx={8} fill="#2E4A2A" />
    <rect x={-66} y={-170} width={132} height={110} rx={12} fill="#F4E8C8" />
    <ellipse cx={0} cy={-115} rx={22} ry={30} fill="#4E6A1E" transform="rotate(20 0 -115)" />
    <path d="M10 -140 Q30 -160 46 -150" stroke="#3E5A1A" strokeWidth={6} fill="none" />
    <Cara t={t} x={0} y={-236} s={0.2} boca={guino > 0.5 ? 'risa' : 'feliz'} sep={70} />
    {guino > 0 ? <rect x={-30} y={-252} width={30} height={30 * guino} fill="#6E7A1E" /> : null}
  </g>
);

// ───────────────────────── fondos ─────────────────────────
const Motas: React.FC<{t: number; x0: number; x1: number; y0: number; y1: number; n?: number; c?: string; o?: number; vel?: number; semilla?: number}> = ({t, x0, x1, y0, y1, n = 12, c = '#FFE7A8', o = 0.35, vel = 16, semilla = 1}) => (
  <g>{Array.from({length: n}, (_, i) => <circle key={i} cx={x0 + rnd(i, semilla) * (x1 - x0) + Math.sin(t * 0.8 + i) * 18} cy={y0 + (((rnd(i, semilla + 1) * (y1 - y0) - t * vel * (0.6 + rnd(i, semilla + 2))) % (y1 - y0)) + (y1 - y0)) % (y1 - y0)} r={3 + rnd(i, semilla + 3) * 5} fill={c} opacity={o} />)}</g>
);

// Cocina de noche: pared terracota con azulejos, ventana con luna, estante, lámpara colgante y encimera de madera
const Cocina: React.FC<{t: number; enc?: number; frio?: number; reloj?: string; lamp?: number; ventanaX?: number; lampX?: number; relojP?: P}> = ({t, enc = 1260, frio = 0, reloj, lamp = 1, ventanaX = 70, lampX = 760, relojP = {x: 860, y: 540}}) => (
  <g>
    <rect x={-500} y={-500} width={2080} height={enc + 500} fill="url(#bvPared)" />
    <rect x={-500} y={760} width={2080} height={enc - 760} fill="url(#bvAzulejo)" opacity={0.28} />
    <g transform={`translate(${ventanaX} 0)`}>
      <rect x={0} y={520} width={330} height={400} rx={18} fill="#5A2C18" />
      <rect x={18} y={538} width={294} height={364} rx={10} fill="url(#bvNoche)" />
      {Array.from({length: 9}, (_, i) => <circle key={i} cx={30 + rnd(i, 21) * 270} cy={550 + rnd(i, 22) * 160} r={2 + rnd(i, 23) * 3} fill="#fff" opacity={0.5 + 0.3 * Math.sin(t * 2 + i)} />)}
      <circle cx={232} cy={612} r={34} fill="#FFF4D0" /><circle cx={248} cy={602} r={30} fill="#16264E" />
      <path d="M18 860 L80 800 L130 830 L200 770 L312 850 L312 902 L18 902 Z" fill="#0A1228" opacity={0.8} />
      <rect x={158} y={538} width={14} height={364} fill="#5A2C18" /><rect x={18} y={712} width={294} height={14} fill="#5A2C18" />
      <path d={`M-14 500 Q${50 + Math.sin(t * 1.3) * 10} 700 ${34 + Math.sin(t * 1.1) * 14} 950 L-40 950 Z`} fill="#C9553A" />
      <path d={`M344 500 Q${284 - Math.sin(t * 1.2) * 10} 700 ${300 - Math.sin(t * 1.0) * 14} 950 L370 950 Z`} fill="#C9553A" />
    </g>
    <g filter="url(#b8)" opacity={0.9}>
      <rect x={540} y={700} width={620} height={22} fill="#4A2214" />
      {[0, 1, 2, 3].map((i) => <rect key={i} x={580 + i * 120} y={600 - (i % 2) * 30} width={80} height={100 + (i % 2) * 30} rx={16} fill={['#E8C070', '#9CC46A', '#E07A4A', '#F2E0C0'][i]} opacity={0.85} />)}
      <circle cx={1060} cy={630} r={60} fill="#5E9A4A" /><rect x={1030} y={650} width={60} height={50} fill="#B4502E" />
    </g>
    {reloj ? <g transform={`translate(${relojP.x} ${relojP.y})`}><rect x={-120} y={-50} width={240} height={100} rx={18} fill="#1A0E0A" stroke="#6A3A22" strokeWidth={6} /><Txt x={0} y={24} s={64} c={frio > 0.5 ? '#FF5A4A' : '#8CF7A8'}>{reloj}</Txt></g> : null}
    <g transform={`translate(${lampX - 760} 0)`}>
      <path d="M760 -100 L760 450" stroke="#1A0A06" strokeWidth={6} />
      <path d="M650 540 Q656 440 760 436 Q864 440 870 540 Z" fill="#2E5A44" />
      <path d="M680 520 Q690 460 760 456" stroke="#6AA88A" strokeWidth={6} fill="none" opacity={0.6} />
      <ellipse cx={760} cy={540} rx={110} ry={16} fill={lamp > 0.3 ? '#FFE6A0' : '#6A5A40'} />
      <path d={`M670 546 L850 546 L1240 ${enc + 300} L180 ${enc + 300} Z`} fill="url(#bvCono)" opacity={0.6 * lamp} />
      <circle cx={760} cy={560} r={260} fill="url(#bvHalo)" opacity={lamp} />
      <Motas t={t} x0={420} x1={1080} y0={580} y1={enc} n={12} o={0.3 * lamp} semilla={5} />
    </g>
    <rect x={-500} y={enc} width={2080} height={1300} fill="url(#gMesa)" />
    <rect x={-500} y={enc} width={2080} height={1300} fill="#fff" filter="url(#madera)" opacity={0.55} />
    <rect x={-500} y={enc - 8} width={2080} height={18} fill="#FFE2B0" opacity={0.6} />
    {frio > 0 ? <rect x={-500} y={-500} width={2080} height={3000} fill="#0A1C3A" opacity={0.62 * frio} /> : null}
  </g>
);

// Ring de pesaje: arena oscura con público, cartel, focos y cuerdas de cinta métrica
const Ring: React.FC<{t: number; fi?: number; fd?: number; cartel?: string}> = ({t, fi = 0.4, fd = 0.4, cartel = '100 g  VS  100 g'}) => (
  <g>
    <rect x={-500} y={-500} width={2080} height={3000} fill="url(#bvRing)" />
    {[0, 1, 2].map((f) => Array.from({length: 13}, (_, i) => {
      const xx = -40 + i * 95 + (f % 2) * 46, yy = 800 + f * 70 + Math.abs(Math.sin(t * 5 + i * 1.7 + f)) * -8;
      return <g key={`${f}-${i}`} opacity={0.75}><circle cx={xx} cy={yy} r={28} fill={f === 2 ? '#3E1810' : '#2A0E08'} /><rect x={xx - 40} y={yy + 20} width={80} height={90} rx={30} fill={f === 2 ? '#3E1810' : '#2A0E08'} /></g>;
    }))}
    {Array.from({length: 6}, (_, i) => { const q = (t * 1.1 + rnd(i, 61)) % 1.6; return q < 0.08 ? <circle key={`fl${i}`} cx={rnd(i, 62) * 1080} cy={790 + rnd(i, 63) * 160} r={14} fill="#FFF8E0" opacity={0.9} /> : null; })}
    {cartel ? <g transform={`translate(540 ${700 + Math.sin(t * 2) * 4})`}>
      <path d="M-300 -80 L-300 -400 M300 -80 L300 -400" stroke="#2A140C" strokeWidth={6} />
      <rect x={-380} y={-80} width={760} height={150} rx={20} fill="#B8281E" stroke="url(#bvCinta)" strokeWidth={10} />
      <Txt x={0} y={22} s={72} c="#FFF4D0">{cartel}</Txt>
    </g> : null}
    <path d="M160 -200 L340 -200 L520 1420 L60 1420 Z" fill="url(#bvCono)" opacity={fi} />
    <path d="M740 -200 L920 -200 L1020 1420 L560 1420 Z" fill="url(#bvCono)" opacity={fd} />
    <path d="M-100 1180 L1180 1180 L1320 1640 L-240 1640 Z" fill="#E2DED2" />
    <path d="M-100 1180 L1180 1180" stroke="#fff" strokeWidth={6} />
    <ellipse cx={300} cy={1380} rx={260} ry={60} fill="#FFF3C8" opacity={fi * 0.7} />
    <ellipse cx={780} cy={1380} rx={260} ry={60} fill="#FFF3C8" opacity={fd * 0.7} />
    <path d="M-240 1640 L1320 1640 L1320 1900 L-240 1900 Z" fill="#9AA29C" />
    {[40, 1040].map((xx) => <g key={xx}><rect x={xx - 18} y={930} width={36} height={300} rx={12} fill="url(#bvOro)" /><circle cx={xx} cy={930} r={26} fill="url(#bvOro)" /></g>)}
    {[1000, 1090].map((yy, j) => (
      <g key={yy}>
        <path d={`M40 ${yy} Q540 ${yy + 26 + Math.sin(t * 3 + j) * 6} 1040 ${yy}`} stroke="url(#bvCinta)" strokeWidth={26} fill="none" />
        <path d={`M40 ${yy} Q540 ${yy + 26 + Math.sin(t * 3 + j) * 6} 1040 ${yy}`} stroke="#4A3008" strokeWidth={12} fill="none" strokeDasharray="3 22" opacity={0.7} />
      </g>
    ))}
  </g>
);

// Escenario oscuro con brillo central y partículas (fuego: brasas que suben; crema: polvo dorado)
const Estrado: React.FC<{t: number; tono: 'fuego' | 'crema'; brillo?: number}> = ({t, tono, brillo = 0}) => (
  <g>
    <rect x={-500} y={-500} width={2080} height={3000} fill={tono === 'fuego' ? 'url(#bvFuego)' : 'url(#bvCrema)'} />
    {[0, 1, 2].map((i) => <path key={i} d={`M${120 + i * 380} -200 L${260 + i * 380} -200 L${400 + i * 300} 1700 L${80 + i * 300} 1700 Z`} fill="#FFF0C8" opacity={0.06} />)}
    <circle cx={540} cy={1050} r={620} fill="url(#bvHalo)" opacity={0.55 + brillo * 0.4} />
    <ellipse cx={540} cy={1560} rx={760} ry={130} fill={tono === 'fuego' ? '#2A0A04' : '#7A3A1E'} opacity={0.55} />
    <Motas t={t} x0={-50} x1={1130} y0={520} y1={1700} n={tono === 'fuego' ? 22 : 14} c={tono === 'fuego' ? '#FFB04A' : '#FFF4D8'} o={tono === 'fuego' ? 0.55 : 0.4} vel={tono === 'fuego' ? 70 : 18} semilla={tono === 'fuego' ? 9 : 13} />
  </g>
);

// Desenfoque de cocina en macro (bokeh cálido) sobre la madera
const Bokeh: React.FC<{t: number; enc?: number; tono?: string}> = ({t, enc = 1300, tono = 'url(#bvComedor)'}) => (
  <g>
    <rect x={-500} y={-500} width={2080} height={enc + 500} fill={tono} />
    {Array.from({length: 13}, (_, i) => <circle key={i} cx={rnd(i, 31) * 1200 - 60 + Math.sin(t * 0.5 + i) * 16 - t * 10} cy={520 + rnd(i, 32) * (enc - 560)} r={50 + rnd(i, 33) * 80} fill="url(#bvBok)" opacity={0.35 + 0.3 * rnd(i, 34)} />)}
    <rect x={-500} y={enc} width={2080} height={1300} fill="url(#gMesa)" />
    <rect x={-500} y={enc} width={2080} height={1300} fill="#fff" filter="url(#madera)" opacity={0.55} />
    <rect x={-500} y={enc - 8} width={2080} height={18} fill="#FFE2B0" opacity={0.6} />
  </g>
);

// Comedor al atardecer: ventana grande, cortinas, cuadro, planta y mesa con mantel de cuadros
const Comedor: React.FC<{t: number; enc?: number; calor?: number}> = ({t, enc = 1300, calor = 0}) => (
  <g>
    <rect x={-500} y={-500} width={2080} height={enc + 500} fill="url(#bvComedor)" />
    <rect x={180} y={520} width={720} height={560} rx={24} fill="#4A2414" />
    <rect x={200} y={540} width={680} height={520} rx={14} fill="url(#bvAtardecer)" />
    <circle cx={640} cy={900} r={90} fill="#FFE9A8" opacity={0.9} />
    <path d="M200 960 L320 900 L420 940 L560 880 L700 930 L880 890 L880 1060 L200 1060 Z" fill="#5A2A3A" opacity={0.75} />
    <rect x={532} y={540} width={16} height={520} fill="#4A2414" /><rect x={200} y={790} width={680} height={16} fill="#4A2414" />
    <path d={`M150 500 Q${230 + Math.sin(t * 1.2) * 12} 800 ${200 + Math.sin(t) * 16} 1100 L90 1100 Z`} fill="#2E6A5A" />
    <path d={`M930 500 Q${850 - Math.sin(t * 1.1) * 12} 800 ${880 - Math.sin(t * 0.9) * 16} 1100 L990 1100 Z`} fill="#2E6A5A" />
    <g transform="translate(1010 900)"><rect x={-44} y={60} width={88} height={110} rx={10} fill="#B4502E" />{[0, 1, 2, 3, 4].map((i) => <ellipse key={i} cx={Math.cos(i * 1.3) * 50} cy={10 - i * 34} rx={60} ry={22} fill={i % 2 ? '#4E8A3A' : '#6AAA4A'} transform={`rotate(${-40 + i * 22 + Math.sin(t + i) * 4} ${Math.cos(i * 1.3) * 50} ${10 - i * 34})`} />)}</g>
    <circle cx={540} cy={800} r={520} fill="url(#bvHalo)" opacity={0.45 + calor * 0.45} />
    <rect x={-500} y={enc} width={2080} height={1300} fill="url(#bvCuadros)" />
    <rect x={-500} y={enc} width={2080} height={1300} fill="#5A2A10" opacity={0.18} />
    <rect x={-500} y={enc - 10} width={2080} height={22} fill="#FFF0D0" opacity={0.55} />
  </g>
);

// Mantel de cuadros visto desde arriba, con cubiertos, vaso de agua y servilleta
const Mantel: React.FC<{t: number; calor?: number}> = ({t, calor = 0}) => (
  <g>
    <rect x={-500} y={-500} width={2080} height={3000} fill="url(#bvCuadros)" transform="rotate(8 540 960)" />
    <rect x={-500} y={-500} width={2080} height={3000} fill="#3A1408" opacity={0.25} />
    <g transform="translate(120 1000) rotate(-6)" filter="url(#bvVAcero)"><rect x={-14} y={-260} width={28} height={420} rx={14} fill="#D9DED8" />{[-20, -7, 7, 20].map((xx) => <rect key={xx} x={xx - 3} y={-330} width={6} height={90} rx={3} fill="#D9DED8" />)}</g>
    <g transform="translate(960 1020) rotate(5)" filter="url(#bvVAcero)"><path d="M-16 -330 Q22 -300 18 -120 L-16 -120 Z" fill="#E4E8E2" /><rect x={-16} y={-130} width={32} height={300} rx={14} fill="#B07A44" /></g>
    <g transform="translate(900 600)"><circle r={95} fill="#CFEFFF" opacity={0.35} /><circle r={95} fill="none" stroke="#fff" strokeWidth={8} opacity={0.7} /><circle r={70} fill="#9AD4F0" opacity={0.25} /><path d="M-60 -40 Q-30 -70 10 -72" stroke="#fff" strokeWidth={10} opacity={0.6} fill="none" strokeLinecap="round" /></g>
    <path d="M60 1500 L300 1440 L340 1660 L80 1720 Z" fill="#F4E8C8" opacity={0.9} />
    <circle cx={540} cy={1000} r={700} fill="url(#bvHalo)" opacity={0.3 + calor * 0.5} />
    <Motas t={t} x0={0} x1={1080} y0={520} y1={1600} n={10} o={0.25} vel={10} semilla={17} />
  </g>
);

// ───────────────────────── ayudas ─────────────────────────
const Interrog: React.FC<{x: number; y: number; s?: number; r?: number; o?: number; c?: string}> = ({x, y, s = 1, r = 0, o = 1, c = '#FFC83A'}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} opacity={o}>
    <Txt x={8} y={12} s={260} c="#2A0E06" o={0.45}>?</Txt>
    <Txt x={0} y={0} s={260} c={c}>?</Txt>
  </g>
);
const Destello: React.FC<{x: number; y: number; k: number; s?: number; c?: string}> = ({x, y, k, s = 1, c = '#FFF6C8'}) => {
  if (k <= 0 || k >= 1) return null;
  return (
    <g transform={`translate(${x} ${y}) rotate(${k * 30}) scale(${s * (0.5 + k)})`} opacity={1 - k}>
      {Array.from({length: 8}, (_, i) => <path key={i} d="M0 -40 L10 -120 L0 -150 L-10 -120 Z" fill={c} transform={`rotate(${i * 45})`} />)}
      <circle r={36} fill={c} />
    </g>
  );
};
const Confeti: React.FC<{t: number; t0: number; x: number; y: number; n?: number; semilla?: number; v?: number}> = ({t, t0, x, y, n = 24, semilla = 1, v = 420}) => {
  const q = t - t0;
  if (q < 0 || q > 2) return null;
  return (
    <g>
      {Array.from({length: n}, (_, i) => {
        const a = -Math.PI / 2 + (rnd(i, semilla) - 0.5) * 2.6, vv = v * (0.5 + rnd(i, semilla + 1));
        const px = x + Math.cos(a) * vv * q, py = y + Math.sin(a) * vv * q + 900 * q * q;
        return <rect key={i} x={px - 11} y={py - 7} width={22} height={14} rx={3} fill={['#FFC83A', '#7CF0C0', '#FF6B4A', '#86CCFF', '#fff'][i % 5]} transform={`rotate(${q * 700 * (rnd(i, semilla + 2) - 0.5)} ${px} ${py})`} opacity={clamp(2 - q)} />;
      })}
    </g>
  );
};
const Placa: React.FC<{x: number; y: number; k: number; txt: string; s?: number; c?: string; fondo?: string}> = ({x, y, k, txt, s = 1, c = '#FFC83A', fondo = '#1A0E0A'}) => {
  if (k <= 0) return null;
  const w = txt.length * 62 + 70;
  return (
    <g transform={`translate(${x} ${y}) scale(${back(k) * s})`}>
      <rect x={-w / 2} y={-80} width={w} height={150} rx={34} fill={fondo} stroke="url(#bvCinta)" strokeWidth={8} />
      <Txt x={0} y={30} s={110} c={c}>{txt}</Txt>
    </g>
  );
};
// Bolita voladora en arco (de a hasta b entre t0 y t1)
const Vuela: React.FC<{t: number; t0: number; t1: number; a: P; b: P; alto?: number; s?: number; i?: number}> = ({t, t0, t1, a, b, alto = 260, s = 1, i = 0}) => {
  const k = prog(t, t0, t1);
  if (k <= 0 || k >= 1) return null;
  const x = lerp(a.x, b.x, k), y = lerp(a.y, b.y, k) - Math.sin(k * Math.PI) * alto;
  return <Prote t={t} x={x} y={y} s={s} fase={i} boca="risa" my={-0.5} />;
};

// Nevera con puerta que se abre (abre 0→1) y luz fría
const Nevera: React.FC<{t: number; x: number; y: number; abre: number}> = ({t, x, y, abre}) => {
  const w = 380, h = 1000, th = abre * 1.95, xe = w * Math.cos(th), ex = Math.sin(th) * 46;
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect x={-10} y={-10} width={w + 20} height={h + 20} rx={30} fill="#5A6A72" />
      <rect x={0} y={0} width={w} height={h} rx={24} fill="url(#bvNev)" />
      {abre > 0 ? (
        <g>
          <rect x={18} y={18} width={w - 36} height={h - 36} rx={14} fill="#EAF8FF" />
          {[300, 560, 800].map((yy) => <rect key={yy} x={18} y={yy} width={w - 36} height={12} fill="#A8D4E8" />)}
          <rect x={50} y={160} width={80} height={140} rx={8} fill="#F4F4F0" /><path d="M50 160 L90 120 L130 160 Z" fill="#E0E4E0" /><rect x={58} y={200} width={64} height={40} fill="#5A9AD8" />
          <rect x={170} y={210} width={80} height={90} rx={14} fill="#E86A3A" /><rect x={166} y={196} width={88} height={22} rx={6} fill="#C8502A" />
          <rect x={280} y={180} width={60} height={120} rx={12} fill="#F2D66A" />
          <g transform="translate(250 500)"><path d="M-90 -110 L90 -110 L80 60 L-80 60 Z" fill="#3E8A3A" /><rect x={-90} y={-122} width={180} height={20} rx={6} fill="#2E6A2A" />{[[-40, -40], [10, -60], [50, -20], [-20, 10], [40, 30]].map(([px, py], i) => <circle key={i} cx={px} cy={py} r={20} fill="url(#bvArv)" />)}<circle cx={0} cy={-25} r={160} fill="url(#bvHaloFrio)" opacity={0.25 + 0.15 * Math.sin(t * 3)} /></g>
          <path d="M60 540 L150 540 L150 500 Z" fill="#F6D87A" />
          {[0, 1, 2].map((i) => <rect key={i} x={60 + i * 100} y={640 + (i % 2) * 20} width={60} height={160 - (i % 2) * 20} rx={18} fill={['#9AD4F0', '#F49A7A', '#C8E890'][i]} opacity={0.9} />)}
          <circle cx={190} cy={110} r={240} fill="url(#bvHaloFrio)" opacity={abre} />
        </g>
      ) : (
        <g><rect x={w - 50} y={240} width={16} height={260} rx={8} fill="#8A9AA2" /><path d={`M0 ${h * 0.36} L${w} ${h * 0.36}`} stroke="#9AA8AE" strokeWidth={5} /></g>
      )}
      {abre > 0 ? <path d={`M0 0 L${xe} ${-ex} L${xe} ${h + ex} L0 ${h} Z`} fill={xe > 0 ? '#DCE4E8' : '#C8D6DC'} stroke="#7A8A92" strokeWidth={4} /> : null}
      {abre > 0 && xe < 0 ? [200, 420, 640, 860].map((yy) => <path key={yy} d={`M${xe * 0.1} ${yy} L${xe * 0.9} ${yy}`} stroke="#9AB4C0" strokeWidth={10} />) : null}
      {abre > 0 ? <path d={`M18 ${h} L${w - 18} ${h} L${w + 260} ${h + 560} L-260 ${h + 560} Z`} fill="url(#bvConoFrio)" opacity={abre * 0.8} /> : null}
    </g>
  );
};

// Móvil propio para el chat (no es Caluru)
const Telefono: React.FC<{x: number; y: number; s?: number; r?: number; children?: React.ReactNode}> = ({x, y, s = 1, r = 0, children}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <Sombra x={20} y={470} rx={260} ry={40} />
    <rect x={-232} y={-444} width={464} height={888} rx={64} fill="#14201A" />
    <rect x={-210} y={-420} width={420} height={840} rx={46} fill="#F4EFE4" />
    <rect x={-210} y={-420} width={420} height={120} rx={46} fill="#2F5A8A" /><rect x={-210} y={-340} width={420} height={40} fill="#2F5A8A" />
    <circle cx={-140} cy={-354} r={34} fill="#F2C098" /><path d="M-170 -366 Q-140 -404 -110 -366" fill="#6A3A1A" />
    <rect x={-60} y={-410} width={120} height={22} rx={11} fill="#14201A" />
    {children}
  </g>
);

// ───────────────────────── e0 · gancho ─────────────────────────
const ARV0: [number, number][] = [[150, 1505], [262, 1530], [372, 1508], [205, 1420], [318, 1432]];
const MundoGancho: React.FC<{t: number; tVerde?: number; tProt?: number; tDa?: number}> = ({t, tVerde = 0.39, tProt = 99, tDa = 99}) => {
  const saca = back(prog(t, tVerde - 0.1, tVerde + 0.2));
  const rayos = ease(prog(t, tProt - 0.1, tProt + 0.15));
  const reb = golpe(t, tDa, 0.3);
  const lcd = Math.floor(t * 3) % 2 ? '#8CF7A8' : '#4EC878';
  return (
    <g>
      <Cocina t={t} enc={1330} />
      <g transform="translate(130 1338)">{[0, 1, 2, 3].map((i) => <g key={i}><ellipse cy={-i * 18} rx={130} ry={26} fill="#CFC4B0" /><ellipse cy={-i * 18 - 4} rx={126} ry={22} fill="#F8F3EA" /></g>)}</g>
      <g transform="translate(990 1335)">
        <path d="M-26 -150 L-64 -330 M10 -150 L26 -360 M34 -150 L84 -320" stroke="#B07A44" strokeWidth={14} strokeLinecap="round" />
        <ellipse cx={-66} cy={-345} rx={22} ry={36} fill="#C08A50" transform="rotate(-12 -66 -345)" /><ellipse cx={88} cy={-334} rx={20} ry={32} fill="#C08A50" transform="rotate(16 88 -334)" />
        <g filter="url(#bvVLoza)"><rect x={-72} y={-176} width={144} height={176} rx={24} fill="url(#bvBarro)" /></g>
      </g>
      <Vaho t={t} x={990} y={1150} w={120} n={4} alto={260} o={0.25} />
      <Balanza x={620} y={1440} s={1.0} txt="100 g" lcd={lcd} reb={reb}>
        <PlatoL x={0} y={0} s={0.95}>
          <Brocoli t={t} x={0} y={6} s={0.82} bi={0.3 + 0.7 * saca} bd={0.3 + 0.7 * saca} boca={t < tProt ? 'risa' : 'o'} mx={-0.7} my={0.3} sq={golpe(t, tVerde, 0.3) + reb * 0.6} />
        </PlatoL>
      </Balanza>
      <g filter="url(#bvVArv)">
        {ARV0.map(([ax, ay], i) => {
          const k = easeOut(prog(t, -0.6 + i * 0.12, 0.6 + i * 0.12));
          const xx = lerp(ax - 520, ax, k);
          return <Arveja key={i} t={t} x={xx} y={ay - Math.abs(Math.sin(k * 9)) * 20 * (1 - k)} s={0.9} r={(xx - ax) * 1.1} boca={rayos > 0.5 ? 'risa' : 'o'} mx={0.9} my={-0.4} fase={i} rayos={rayos} brazos={rayos > 0.5 ? 0.9 : 0.15} />;
        })}
      </g>
      <g filter="url(#b8)"><path d="M-80 1900 L290 1600" stroke="#B07A44" strokeWidth={40} strokeLinecap="round" /><ellipse cx={320} cy={1576} rx={74} ry={46} fill="#C08A50" transform="rotate(-38 320 1576)" /></g>
      <g transform="translate(1010 1650) rotate(-20)">
        <path d="M-210 0 Q0 -96 210 0 Q0 64 -210 0 Z" fill="#5E9E34" />
        {[-125, -42, 42, 125].map((xx) => <circle key={xx} cx={xx} cy={-8} r={36} fill="url(#bvArv)" />)}
        <path d="M-210 0 Q0 -40 210 0" stroke="#3E7A22" strokeWidth={8} fill="none" />
      </g>
    </g>
  );
};

const EscGancho: React.FC<E> = ({t, c}) => {
  const tCu = c('cuánta'), tPr = c('proteína');
  const B = t >= tCu;
  const z = B ? lerp(1.66, 1.74, prog(t, tCu, 2.6)) : lerp(1.3, 1.4, prog(t, 0, tCu));
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={z} fx={B ? 400 : 500} fy={B ? 1300 : 1130}>
        <MundoGancho t={t} tVerde={c('verde')} tProt={tPr} tDa={c('da')} />
        {B ? <Interrog x={530} y={1205} s={back(prog(t, tCu + 0.02, tCu + 0.25)) * 0.8} r={Math.sin(t * 5) * 6} /> : null}
        <Rot x={250} y={1250} ax={205} ay={1440} k={prog(t, tPr + 0.05, tPr + 0.3)}>proteína</Rot>
      </Cam>
      <Vin />
    </g>
  );
};

// ───────────────────────── e1 · ring ─────────────────────────
const ARV1: [number, number][] = [[700, 1420], [815, 1430], [930, 1420], [757, 1325], [872, 1330]];
const EscRing: React.FC<E> = ({t, c}) => {
  const tDos = c('dos'), tVer = c('verdes'), tUno = c('uno'), tGana = c('gana');
  const fi = 0.15 + 0.85 * prog(t, tDos - 0.08, tDos + 0.08), fd = 0.15 + 0.85 * prog(t, tVer - 0.08, tVer + 0.08);
  const tro = back(prog(t, tUno - 0.05, tUno + 0.25));
  const mira = t > tGana ? -1 : 0.1;
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={lerp(1.18, 1.26, ease(prog(t, 0, 2.1)))} fx={540} fy={1020}>
        <Ring t={t} fi={fi} fd={fd} />
        <Brocoli t={t} x={300} y={1440} s={0.8} guantes bi={0.5 + 0.5 * Math.sin(t * 11)} bd={0.5 + 0.5 * Math.sin(t * 11 + 3)} boca={t > tDos ? 'risa' : 'feliz'} mx={t > tGana ? 0.6 : 0.9} my={mira} sq={golpe(t, tDos, 0.3)} />
        <g filter="url(#bvVArv)">
          {ARV1.map(([ax, ay], i) => <Arveja key={i} t={t} x={ax} y={ay - Math.abs(Math.sin(t * 8 + i)) * 22} s={0.95} guantes brazos={0.55} boca={t > tVer ? 'risa' : 'o'} mx={t > tGana ? -0.6 : -0.9} my={mira} fase={i} sq={golpe(t, tVer, 0.3)} />)}
        </g>
        {tro > 0 ? <g transform={`translate(540 960) scale(${tro})`}><circle r={190} fill="url(#bvHalo)" /><Trofeo x={0} y={60} s={0.62} r={Math.sin(t * 6) * 22} /></g> : null}
        <Destello x={540} y={900} k={prog(t, tGana, tGana + 0.4)} s={1.1} />
      </Cam>
      <Vin />
    </g>
  );
};

// ───────────────────────── e2 · 100 g de brócoli ─────────────────────────
const CELDAS: [number, number][] = [[0, 0], [-70, -40], [70, -40], [-70, 40], [70, 40], [0, -80], [0, 80]];
const EscBrocoli100: React.FC<E> = ({t, c}) => {
  const tCasi = c('casi'), tTres = c('tres'), tGr = c('gramos', 1), tPro = c('proteína');
  if (t < tCasi) {
    const peso = Math.round(lerp(0, 100, ease(prog(t, 0.05, c('brócoli') + 0.1))));
    const cae = (t0: number) => easeIn(prog(t, t0 - 0.22, t0));
    const tC = c('brócoli');
    return (
      <g>
        <LuzDefs /><MisDefs />
        <Cam z={lerp(1.35, 1.45, prog(t, 0, tCasi))} fx={540} fy={1190}>
          <Bokeh t={t} enc={1420} tono="url(#bvPared)" />
          <Balanza x={540} y={1500} s={1.15} txt={`${peso} g`} reb={golpe(t, tC, 0.3)}>
            <PlatoL x={0} y={0} s={1}>
              <Brocoli t={t} x={-150} y={0} s={0.42 * back(cae(c('Cien')))} plano boca="feliz" mx={0.6} fase={1} />
              <Brocoli t={t} x={150} y={0} s={0.42 * back(cae(c('gramos')))} plano boca="feliz" mx={-0.6} fase={2} />
              <Brocoli t={t} x={0} y={10} s={0.66 * back(cae(tC))} bi={0.9} bd={0.9} boca="risa" my={-0.3} sq={golpe(t, tC, 0.3)} />
            </PlatoL>
          </Balanza>
          <g filter="url(#bvVArv)">
            <Arveja t={t} x={975} y={1560} s={1.3} boca="o" mx={-1} my={-0.6} brazos={0.2} />
            <Arveja t={t} x={95} y={1600} s={1.1} boca="o" mx={1} my={-0.8} fase={2} />
          </g>
          <Destello x={540} y={1100} k={prog(t, tC, tC + 0.35)} s={1} />
        </Cam>
        <Vin />
      </g>
    );
  }
  const ts = [tCasi + 0.22, tTres + 0.16, tGr + 0.1];
  const VX = 790, VY = 1470, VS = 1.15, CX = 300, CY = 1450 - 320 * 0.85;
  const encoge = t > tPro ? ease(prog(t, tPro, tPro + 0.2)) * 0.5 : 0.1;
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={lerp(1.2, 1.25, prog(t, tCasi, 2.84))} fx={540} fy={1180}>
        <Estrado t={t} tono="crema" />
        <g transform="translate(790 905) scale(0.8)">
          <rect x={-210} y={-120} width={420} height={240} rx={28} fill="#1A0E0A" stroke="url(#bvCinta)" strokeWidth={10} />
          <Txt x={0} y={-48} s={46} c="#FFC83A">PROTEÍNA</Txt>
          {t > tGr ? <g transform={`translate(0 70) scale(${back(prog(t, tGr, tGr + 0.25))})`}><Txt x={0} y={0} s={120} c="#86CCFF">2,8 g</Txt></g> : <Txt x={0} y={70} s={120} c="#2A4A6A">0,0 g</Txt>}
        </g>
        <Brocoli t={t} x={CX} y={1450} s={0.85} bi={encoge} bd={encoge} boca={t > tPro ? 'o' : 'feliz'} mx={0.9} my={-0.3} />
        <g transform={`translate(${CX} ${CY})`}>
          <circle r={132} fill="url(#bvCelula)" stroke="#F2FAD0" strokeWidth={10} />
          {CELDAS.map(([px, py], i) => <circle key={i} cx={px} cy={py} r={42} fill="none" stroke="#7FB04A" strokeWidth={5} opacity={0.7} />)}
          {[0, 1, 2].map((i) => (t < ts[i] - 0.3 ? <Prote key={i} t={t} x={-60 + 60 * i} y={i === 1 ? -40 : 30} s={0.85 * (i === 2 ? 0.8 : 1)} fase={i} boca="feliz" mx={1} /> : null))}
        </g>
        <Rot x={300} y={930} ax={300} ay={CY - 132} k={prog(t, tCasi + 0.05, tCasi + 0.3)}>por dentro</Rot>
        {[0, 1, 2].map((i) => <Vuela key={i} t={t} t0={ts[i] - 0.3} t1={ts[i]} a={{x: CX - 60 + 60 * i, y: CY + (i === 1 ? -40 : 30)}} b={{x: VX, y: VY - 400 * VS}} s={VS * 0.9 * (i === 2 ? 0.8 : 1)} i={i} />)}
        <Vaso t={t} x={VX} y={VY} s={VS} ts={ts} ult={0.8} desde={-400} />
        <Fuente x={540} y={1560} texto="USDA" k={prog(t, tPro, tPro + 0.2)} />
      </Cam>
      <Vin />
    </g>
  );
};

// ───────────────────────── e3 · 100 g de arvejas ─────────────────────────
const PILA: [number, number][] = [[-125, -5], [-62, -5], [0, -5], [62, -5], [125, -5], [-94, -62], [-31, -62], [31, -62], [94, -62], [-62, -118], [0, -118], [62, -118], [-30, -170], [30, -170]];
const EscArvejas100: React.FC<E> = ({t, c}) => {
  const tArv = c('arvejas'), tMas = c('más'), tCin = c('cinco');
  const B = t >= tMas;
  const ts = [tArv + 0.12, tArv + 0.27, tArv + 0.42, tArv + 0.57, tMas + 0.08, tCin + 0.02];
  const VA = {x: 850, y: 1480}, VB = {x: 650, y: 1480}, VS = 0.85;
  const fiesta = prog(t, tCin, tCin + 0.15);
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={B ? lerp(1.38, 1.44, prog(t, tMas, 2.3)) : lerp(1.5, 1.6, prog(t, 0, tMas))} fx={B ? 600 : 340} fy={B ? 1250 : 1180}>
        <Cocina t={t} enc={1360} ventanaX={150} lampX={830} />
        <Balanza x={300} y={1450} s={0.9} txt="100 g">
          <Cuenco x={0} y={-20} s={0.9}>
            <g filter="url(#bvVArv)">
              {PILA.map(([px, py], i) => <Arveja key={i} t={t} x={px} y={py - (fiesta > 0 ? Math.abs(Math.sin(t * 10 + i)) * 26 : 0)} s={0.75} rayos={1} boca={fiesta > 0 ? 'risa' : i % 3 ? 'feliz' : 'o'} mx={0.8} my={-0.3} fase={i} brazos={fiesta > 0 ? 1 : -1} />)}
            </g>
          </Cuenco>
        </Balanza>
        <Rot x={120} y={1070} ax={335} ay={1240} k={B ? 0 : prog(t, 0.15, 0.4)}>proteína</Rot>
        <Vaso t={t} x={VB.x} y={VB.y} s={VS} ts={[-3, -2.9, -2.8]} ult={0.8} />
        <Vaso t={t} x={VA.x} y={VA.y} s={VS} ts={ts} ult={0.45} desde={-400} />
        {ts.map((t1, i) => <Vuela key={i} t={t} t0={t1 - 0.32} t1={t1} a={{x: 300 + (i % 3 - 1) * 40, y: 1200}} b={{x: VA.x, y: VA.y - 400 * VS}} alto={200} s={0.8 * (i === 5 ? 0.45 : 1)} i={i} />)}
        <Brocoli t={t} x={VB.x} y={1590} s={0.2} plano boca={B ? 'o' : 'feliz'} mx={0.8} />
        <Arveja t={t} x={VA.x} y={1560} s={0.6} boca="risa" mx={-0.5} />
        {B ? <Placa x={VB.x} y={1060} k={1} txt="2,8 g" s={0.5} c="#CFE6FF" /> : null}
        <Placa x={VA.x - 10} y={990} k={prog(t, tCin, tCin + 0.25)} txt="5,4 g" s={0.85} c="#86CCFF" />
        <Confeti t={t} t0={tCin + 0.05} x={VA.x} y={1100} n={18} semilla={3} v={380} />
      </Cam>
      <Vin />
    </g>
  );
};

// ───────────────────────── e4 · la letra pequeña ─────────────────────────
const EscLetra: React.FC<E> = ({t, c}) => {
  const tEsp = c('Espera'), tFal = c('falta'), tLet = c('letra');
  const B = t >= tEsp;
  const lupa = easeOut(prog(t, tLet - 0.25, tLet + 0.08));
  const L0 = {x: 1300, y: 1500}, L1 = {x: 880, y: 1250};
  const lx = lerp(L0.x, L1.x, lupa), ly = lerp(L0.y, L1.y, lupa);
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={B ? lerp(1.48, 1.54, prog(t, tEsp, 2.77)) : lerp(1.28, 1.34, prog(t, 0, tEsp))} fx={B ? 760 : 470} fy={B ? 1080 : 1125}>
        <Bokeh t={t} enc={1440} tono="url(#bvComedor)" />
        {!B ? <g transform={`translate(${lerp(560, 700, ease(prog(t, 0, 1.1)))} ${820 + Math.sin(t * 3) * 10})`}><circle r={160} fill="url(#bvHalo)" /><Trofeo x={0} y={60} s={0.45} r={Math.sin(t * 5) * 10} /></g> : null}
        <Vaso t={t} x={380} y={1440} ts={[-3, -2.9, -2.8]} ult={0.8} />
        <Vaso t={t} x={700} y={1440} ts={[-3, -2.9, -2.8, -2.7, -2.6, -2.5]} ult={0.45} />
        <path d="M760 1092 Q800 1130 850 1180" stroke="#F4E0BE" strokeWidth={4} fill="none" />
        <g transform="translate(880 1250) rotate(8)"><rect x={-72} y={-60} width={144} height={120} rx={14} fill="#FFF6E2" stroke="#C8A06A" strokeWidth={5} /><Txt x={0} y={52} s={120} c="#C8502A">*</Txt></g>
        <g filter="url(#bvVArv)">
          {[640, 700, 760].map((px, i) => {
            const salta = B ? 0 : Math.abs(Math.sin(t * 9 + i)) * 34;
            const mira = t > tFal ? (i === 0 ? 1 : i === 2 ? -1 : (Math.sin(t * 6) > 0 ? 1 : -1)) : 0;
            return <Arveja key={i} t={t} x={px} y={1040 - salta} s={0.6} brazos={B ? 0.1 : 1} boca={B ? 'o' : 'risa'} mx={mira} my={B ? 0 : -0.6} fase={i} sq={golpe(t, tEsp, 0.3)} />;
          })}
        </g>
        <Brocoli t={t} x={B ? 480 : 170} y={1470} s={0.62} bi={B ? 0.2 : 0.3} bd={B ? 1 : 0.3} boca={B ? 'o' : 'feliz'} mx={B ? 0.9 : 0.4 * Math.sin(t * 4)} my={B ? -0.6 : -1} sq={golpe(t, tEsp, 0.3)} />
        {!B ? <Confeti t={t} t0={0.05} x={700} y={1010} n={22} semilla={7} v={360} /> : null}
        {lupa > 0 ? (
          <g transform={`translate(${lx} ${ly})`}>
            <path d="M110 110 L260 260" stroke="#5A3A22" strokeWidth={40} strokeLinecap="round" />
            <circle r={156} fill="#FFF6E2" />
            {[-70, -40, 60, 90].map((yy, i) => <rect key={i} x={-110} y={yy} width={i % 2 ? 160 : 210} height={12} rx={6} fill="#C8B49A" />)}
            <Llama t={t} x={-50} y={10} s={1.1} />
            <Txt x={50} y={34} s={56} c="#C8502A">kcal</Txt>
            <circle r={156} fill="#CFEFFF" opacity={0.12} />
            <circle r={156} fill="none" stroke="#3A2414" strokeWidth={18} />
            <path d="M-100 -90 Q-60 -130 -10 -136" stroke="#fff" strokeWidth={12} fill="none" opacity={0.6} strokeLinecap="round" />
          </g>
        ) : null}
      </Cam>
      <Vin />
    </g>
  );
};

// ───────────────────────── e5 · calorías ─────────────────────────
const LLD: [number, number][] = Array.from({length: 16}, (_, j) => [((j * 97) % 300) - 150, -110 - ((j * 53) % 230)]);
const EscCalorias: React.FC<E> = ({t, c}) => {
  const tMas = c('más'), tDob = c('doble'), tCal = c('calorías'), tOch = c('ochenta'), tCon = c('contra'), tTre = c('treinta');
  const ang = lerp(0, 14, back(prog(t, tDob - 0.1, tDob + 0.25)));
  const nD = Math.floor(lerp(4, 16.9, prog(t, tMas, tOch + 0.4)));
  const sh = t < tOch ? 0 : t < tCon ? 1 : 2;
  const z = sh === 0 ? lerp(1.12, 1.18, prog(t, 0, tOch)) : sh === 1 ? lerp(1.45, 1.52, prog(t, tOch, tCon)) : lerp(1.45, 1.52, prog(t, tCon, 3.5));
  const izq = (
    <g>
      {[[-130, -120], [140, -150], [-110, -290]].map(([px, py], j) => <Llama key={j} t={t} x={px} y={py} s={0.5} fase={j} o={0.85} />)}
      <Brocoli t={t} x={0} y={-6} s={0.5} boca={sh === 2 ? 'risa' : 'feliz'} mx={sh === 2 ? 0.8 : 0.9} my={0.2} bi={sh === 2 ? 1 : 0.2} bd={sh === 2 ? 1 : 0.2} sq={golpe(t, tTre, 0.3)} />
    </g>
  );
  const der = (
    <g>
      <Cuenco x={0} y={-36} s={0.55}>
        <g filter="url(#bvVArv)">{[[-100, 0], [0, 0], [100, 0], [-50, -70], [50, -70], [0, -140]].map(([px, py], i) => <Arveja key={i} t={t} x={px} y={py} s={0.75} boca={t > tDob ? 'o' : 'feliz'} sudor={prog(t, tDob, tDob + 0.3)} mx={-0.6} my={-0.6} fase={i} />)}</g>
      </Cuenco>
      {LLD.slice(0, nD).map(([px, py], j) => <Llama key={j} t={t} x={px * 1.1} y={py - 40} s={back(prog(t, tMas + j * 0.06, tMas + j * 0.06 + 0.2)) * 0.8} fase={j} />)}
    </g>
  );
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={z} fx={sh === 0 ? 540 : sh === 1 ? 870 : 240} fy={sh === 0 ? 1000 : sh === 1 ? 920 : 780}>
        <Estrado t={t} tono="fuego" brillo={prog(t, tDob, tDob + 0.3)} />
        <Platillos x={540} y={760} ang={ang} izq={izq} der={der} />
        {sh === 0 ? <g>
          <Placa x={540} y={630} k={prog(t, tCal - 0.05, tCal + 0.2)} txt="kcal" s={0.75} />
          <g transform={`translate(890 640) scale(${back(prog(t, tDob, tDob + 0.25))})`}><Txt x={0} y={40} s={130} c="#FFE07A">×2</Txt></g>
        </g> : null}
        {sh === 1 ? <g><g transform={`translate(660 960) scale(${1 + golpe(t, c('una'), 0.25) * 0.15})`}><Txt x={6} y={8} s={190} c="#2A0A04" o={0.6}>{Math.round(lerp(0, 81, ease(prog(t, tOch, tOch + 0.4))))}</Txt><Txt x={0} y={0} s={190} c="#FFC83A">{Math.round(lerp(0, 81, ease(prog(t, tOch, tOch + 0.4))))}</Txt></g><Txt x={660} y={1040} s={60} c="#FFE7C0">kcal</Txt></g> : null}
        {sh === 2 ? <g><g transform={`translate(405 800) scale(${back(prog(t, tTre - 0.05, tTre + 0.2))})`}><Txt x={6} y={8} s={190} c="#2A0A04" o={0.6}>34</Txt><Txt x={0} y={0} s={190} c="#9CE07A">34</Txt></g><Txt x={405} y={880} s={60} c="#FFE7C0">kcal</Txt></g> : null}
      </Cam>
      <Vin />
    </g>
  );
};

// ───────────────────────── e6 · el plato entero ─────────────────────────
const MONTE: [number, number, number][] = [[-110, -70, 0], [-35, -70, 1], [40, -70, 2], [115, -70, 3], [-150, 0, 4], [-75, 0, 5], [0, 0, 6], [75, 0, 7], [150, 0, 8]];
const EscPlato: React.FC<E> = ({t, c}) => {
  const tPla = c('plato'), tEnt = c('entero');
  const z = lerp(1.75, 1.0, easeOut(prog(t, 0, 1.1)));
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={z} fx={540} fy={lerp(1150, 1160, prog(t, 0, 1))}>
        <Comedor t={t} enc={1330} calor={prog(t, tPla, tEnt)} />
        <g filter="url(#b8)"><path d="M120 1560 L250 1180" stroke="#B07A44" strokeWidth={34} strokeLinecap="round" /><ellipse cx={262} cy={1150} rx={46} ry={64} fill="#C08A50" transform="rotate(18 262 1150)" /></g>
        <Botella t={t} x={900} y={1480} s={0.8} r={Math.sin(t * 2) * 3} guino={golpe(t, tEnt + 0.25, 0.4) > 0 ? 1 : 0} />
        <Cuenco x={540} y={1430} s={1.55}>
          {MONTE.map(([px, py, j]) => {
            const t0 = 0.3 + j * 0.1 + (j > 4 ? tPla - 0.9 : 0);
            const k = easeIn(prog(t, t0 - 0.25, t0));
            return k > 0 ? <Brocoli key={j} t={t} x={px} y={lerp(-170, py, k) - golpe(t, t0, 0.25) * 20} s={0.32} plano boca={j % 2 ? 'feliz' : 'risa'} mx={(rnd(j, 4) - 0.5) * 2} my={-0.4} fase={j} /> : null;
          })}
          <Brocoli t={t} x={0} y={-120} s={0.45} bi={0.2} bd={0.7 + 0.3 * Math.sin(t * 9)} boca="risa" mx={0.5} my={0.2} sq={golpe(t, tEnt, 0.3)} />
        </Cuenco>
        <Destello x={540} y={1050} k={prog(t, tEnt, tEnt + 0.4)} s={1.1} />
      </Cam>
      <Vin />
    </g>
  );
};

const MesaFrente: React.FC<{y: number}> = ({y}) => (
  <g>
    <rect x={-500} y={y} width={2080} height={1300} fill="url(#gMesa)" />
    <rect x={-500} y={y} width={2080} height={1300} fill="#fff" filter="url(#madera)" opacity={0.5} />
    <rect x={-500} y={y - 6} width={2080} height={16} fill="#FFE2B0" opacity={0.65} />
  </g>
);

// ───────────────────────── e7 · 200 g de brócoli contra una cucharada de aceite ─────────────────────────
const PILA7: [number, number][] = [[-80, -40], [0, -44], [80, -40], [-130, 0], [-45, 0], [45, 0], [130, 0]];
const EscAceite: React.FC<E> = ({t, c}) => {
  const tCue = c('cuentan'), tMen = c('menos'), tCuc = c('cucharada'), tAce = c('aceite');
  const B = t >= tMen;
  const llega = easeIn(prog(t, tCuc - 0.3, tCuc));
  const ang = t < tCuc ? lerp(0, -12, back(prog(t, 0.1, 0.5))) : lerp(-12, 15, back(prog(t, tCuc, tCuc + 0.3)));
  const asombro = t > tCuc;
  const izq = (
    <g>
      {PILA7.map(([px, py], j) => {
        const t0 = 0.08 + j * 0.1;
        const k = easeIn(prog(t, t0 - 0.2, t0));
        return k > 0 ? <Brocoli key={j} t={t} x={px} y={lerp(-300, py, k) - golpe(t, tCuc + 0.15, 0.3) * 40} s={0.27} plano boca={asombro ? 'o' : 'feliz'} mx={asombro ? 0.9 : (rnd(j, 2) - 0.5) * 2} my={asombro ? 0.4 : -0.3} fase={j} /> : null;
      })}
      <Brocoli t={t} x={0} y={-90 - golpe(t, tCuc + 0.15, 0.3) * 50} s={0.36} boca={asombro ? 'o' : 'risa'} bi={asombro ? 1 : 0.8} bd={asombro ? 1 : 0.8} mx={asombro ? 1 : 0} my={0.2} />
    </g>
  );
  const der = llega > 0 ? <Cuchara t={t} x={0} y={-60 - (1 - llega) * 360} s={0.82} r={(1 - llega) * -20} brillo={golpe(t, tCuc, 0.5)} boca="risa" /> : null;
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={B ? lerp(1.1, 1.15, prog(t, tMen, 3.26)) : lerp(1.4, 1.46, prog(t, 0, tMen))} fx={B ? 540 : 300} fy={B ? 1030 : 980}>
        <Ring t={t} fi={0.9} fd={B ? 0.9 : 0.3} cartel="" />
        <Platillos x={540} y={820} s={0.95} ang={ang} izq={izq} der={der} />
        {!B ? <Placa x={240} y={700} k={prog(t, c('Doscientos'), c('Doscientos') + 0.2)} txt={t < tCue ? '200 g' : '68 kcal'} s={0.6} c={t < tCue ? '#FFC83A' : '#9CE07A'} /> : <Placa x={240} y={655} k={1} txt="68 kcal" s={0.6} c="#9CE07A" />}
        <Placa x={760} y={1330} k={prog(t, tAce - 0.05, tAce + 0.2)} txt="119 kcal" s={0.6} c="#FFC83A" />
        <Fuente x={540} y={1520} texto="USDA" k={prog(t, tAce, tAce + 0.2)} />
      </Cam>
      <Vin />
    </g>
  );
};

// ───────────────────────── e8 · no compiten, se juntan ─────────────────────────
const BR8: [number, number, number][] = [[250, 1000, 0.34], [390, 930, 0.34], [210, 1170, 0.34], [450, 1110, 0.32]];
const AR8: [number, number][] = [[640, 960], [745, 935], [845, 985], [660, 1070], [770, 1060], [870, 1110], [690, 1180], [800, 1190]];
const EscJuntan: React.FC<E> = ({t, c}) => {
  const tBr = c('brócoli'), tLl = c('llena'), tArv = c('arvejas'), tPro = c('proteína'), tNo = c('no'), tCom = c('compiten'), tJun = c('juntan');
  const sh = t < tArv ? 0 : t < tNo ? 1 : 2;
  if (sh < 2) {
    const llena = 1 + 0.18 * ease(prog(t, tLl - 0.05, tLl + 0.2));
    return (
      <g>
        <LuzDefs /><MisDefs />
        <Cam z={sh === 0 ? lerp(1.4, 1.46, prog(t, 0, tArv)) : lerp(1.4, 1.46, prog(t, tArv, tNo))} fx={sh === 0 ? 380 : 700} fy={1110}>
          <Mantel t={t} />
          <g filter="url(#bvVLoza)"><ellipse cx={540} cy={1090} rx={450} ry={370} fill="#F7F2E8" /></g>
          <ellipse cx={540} cy={1090} rx={340} ry={275} fill="#ECE4D4" />
          <ellipse cx={540} cy={1090} rx={420} ry={344} fill="none" stroke="#5A8FC4" strokeWidth={6} opacity={0.6} />
          <path d="M540 760 L540 1420" stroke="#D8CDB8" strokeWidth={6} strokeDasharray="20 16" opacity={0.7} />
          {BR8.map(([bx, by, bs], j) => <Brocoli key={j} t={t} x={bx} y={by} s={bs * back(prog(t, tBr - 0.2 + j * 0.06, tBr + 0.1 + j * 0.06)) * llena} plano boca={t > tLl ? 'risa' : 'feliz'} mx={(rnd(j, 8) - 0.5) * 2} fase={j} />)}
          <Brocoli t={t} x={330} y={1290} s={0.44 * llena} bi={t > tLl ? 1 : 0.3} bd={t > tLl ? 1 : 0.3} boca="risa" mx={sh === 1 ? 1 : 0} sq={golpe(t, tLl, 0.3)} />
          <g filter="url(#bvVArv)">
            {AR8.map(([ax, ay], i) => {
              const k = easeOut(prog(t, tArv - 0.1 + i * 0.05, tArv + 0.3 + i * 0.05));
              const xx = lerp(ax + 650, ax, k);
              return k > 0 ? <Arveja key={i} t={t} x={xx} y={ay} s={0.78} r={(xx - ax) * 1.2} boca={t > tPro ? 'risa' : 'feliz'} mx={-0.6} fase={i} brazos={t > tPro ? 1 : -1} /> : null;
            })}
          </g>
          {AR8.filter((_, i) => i % 2 === 0).map(([ax, ay], i) => <Prote key={i} t={t} x={ax} y={ay - 95} s={back(prog(t, tPro - 0.05 + i * 0.06, tPro + 0.2 + i * 0.06)) * 0.6} brillo={0.7} fase={i} />)}
          <Rot x={230} y={1390} ax={250} ay={1230} k={sh === 0 ? prog(t, tLl, tLl + 0.25) : 0}>volumen</Rot>
          <Rot x={800} y={1390} ax={780} ay={1230} k={sh === 1 ? prog(t, tPro, tPro + 0.25) : 0}>proteína</Rot>
        </Cam>
        <Vin />
      </g>
    );
  }
  const jun = ease(prog(t, tJun - 0.2, tJun));
  const sacude = t > tCom && t < tCom + 0.5 ? Math.sin((t - tCom) * 30) * 8 : 0;
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={lerp(1.0, 1.1, prog(t, tNo, 4))} fx={540} fy={1100}>
        <Mantel t={t} calor={prog(t, tJun, tJun + 0.3)} />
        <g filter="url(#bvVLoza)"><ellipse cx={540} cy={1500} rx={640} ry={330} fill="#F7F2E8" /></g>
        <ellipse cx={540} cy={1500} rx={500} ry={240} fill="#ECE4D4" />
        <g filter="url(#bvVArv)">{[[860, 1470], [930, 1400], [800, 1560]].map(([ax, ay], i) => <Arveja key={i} t={t} x={ax} y={ay} s={0.7} boca={t > tJun ? 'risa' : 'o'} mx={-1} fase={i + 3} />)}</g>
        {[[150, 1450], [230, 1530]].map(([bx, by], j) => <Brocoli key={j} t={t} x={bx} y={by} s={0.3} plano boca={t > tJun ? 'risa' : 'o'} mx={1} fase={j} />)}
        <Brocoli t={t} x={lerp(420, 462, jun)} y={1420} s={0.75} r={sacude} bi={0.3} bd={lerp(0.2, 0.45, jun)} boca={t > tJun ? 'risa' : 'o'} mx={1} my={0} sq={golpe(t, tJun, 0.3)} />
        <g filter="url(#bvVArv)"><Arveja t={t} x={lerp(700, 645, jun)} y={1340} s={1.6} r={-sacude} brazos={lerp(0.2, 0.5, jun)} boca={t > tJun ? 'risa' : 'o'} mx={-1} sq={golpe(t, tJun, 0.3)} /></g>
        <Destello x={548} y={1305} k={prog(t, tJun, tJun + 0.4)} s={0.9} />
        <g transform={`translate(555 ${880 + Math.sin(t * 3) * 6})`}><circle r={200} fill="url(#bvHalo)" opacity={0.8} /><Trofeo x={0} y={60} s={0.5} r={t < tJun ? Math.sin(t * 7) * 16 : 0} parte={ease(prog(t, tJun, tJun + 0.3))} /></g>
        <Confeti t={t} t0={tJun} x={548} y={1250} n={26} semilla={11} v={420} />
      </Cam>
      <Vin />
    </g>
  );
};

// ───────────────────────── e9 · mándaselo ─────────────────────────
const Avion: React.FC<{x: number; y: number; s?: number; r?: number}> = ({x, y, s = 1, r = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <path d="M-60 0 L70 -40 L-20 20 Z" fill="#FFFFFF" /><path d="M-20 20 L70 -40 L-10 44 Z" fill="#D8E4EC" /><path d="M-60 0 L-20 20" stroke="#9AB0BE" strokeWidth={3} />
  </g>
);
const EscEnvia: React.FC<E> = ({t, c}) => {
  const tM = c('Mándaselo'), tBr = c('brócoli'), tQue = c('queda'), tHam = c('hambre');
  if (t < tBr) {
    const v = prog(t, tM + 0.1, tM + 0.75);
    const ax = lerp(560, 1250, easeIn(v)), ay = lerp(1290, 720, v) - Math.sin(v * Math.PI) * 120;
    return (
      <g>
        <LuzDefs /><MisDefs />
        <Cam z={lerp(1.25, 1.32, prog(t, 0, tBr))} fx={540} fy={1040}>
          <rect x={-500} y={-500} width={2080} height={3000} fill="url(#bvMorado)" />
          {Array.from({length: 14}, (_, i) => <circle key={i} cx={rnd(i, 41) * 1200 - 60 - t * 12} cy={520 + rnd(i, 42) * 1100} r={40 + rnd(i, 43) * 70} fill="url(#bvBok)" opacity={0.25 + 0.25 * rnd(i, 44)} />)}
          <MesaFrente y={1500} />
          <Telefono x={470} y={1080} s={0.92} r={-5}>
            <g transform="translate(40 -60)">
              <rect x={-150} y={-190} width={330} height={330} rx={30} fill="#7CD4A0" />
              <rect x={-130} y={-170} width={290} height={230} rx={18} fill="#F6E6C8" />
              <ellipse cx={15} cy={30} rx={120} ry={26} fill="#fff" />
              <Brocoli t={t} x={-30} y={34} s={0.2} plano boca="risa" />
              <Arveja t={t} x={60} y={20} s={0.42} boca="risa" fase={2} />
              <Arveja t={t} x={100} y={30} s={0.36} boca="feliz" fase={4} />
              <circle cx={15} cy={-80} r={34} fill="#000" opacity={0.35} /><path d="M3 -98 L35 -80 L3 -62 Z" fill="#fff" />
              <Txt x={15} y={118} s={42} c="#14402A">¡Mira!</Txt>
            </g>
            <rect x={-190} y={300} width={300} height={80} rx={40} fill="#fff" stroke="#C8C2B4" strokeWidth={4} />
            <g transform={`translate(160 340) scale(${1 + golpe(t, tM, 0.3) * 0.3})`}><circle r={46} fill="#2F9468" /><path d="M-18 -20 L24 0 L-18 20 L-10 0 Z" fill="#fff" /></g>
          </Telefono>
          {v > 0 && v < 1 ? <g><path d={`M560 1290 Q${(560 + ax) / 2} ${Math.min(ay, 1290) - 160} ${ax} ${ay}`} stroke="#fff" strokeWidth={6} strokeDasharray="14 16" fill="none" opacity={0.5} /><Avion x={ax} y={ay} s={1.3} r={-20} /></g> : null}
          <Brocoli t={t} x={170} y={1510} s={0.55} bi={0.2} bd={0.6 + 0.4 * Math.sin(t * 10)} boca="risa" mx={0.6} my={-0.6} />
          <g filter="url(#bvVArv)">{[[790, 1380], [880, 1440]].map(([px, py], i) => <Arveja key={i} t={t} x={px} y={py - Math.abs(Math.sin(t * 8 + i)) * 20} s={0.9} brazos={1} boca="risa" mx={-0.8} my={-0.6} fase={i} />)}</g>
        </Cam>
        <Vin />
      </g>
    );
  }
  const llega = easeOut(prog(t, tBr, tBr + 0.45));
  const grr = prog(t, tHam - 0.1, tHam + 0.4);
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={lerp(1.36, 1.42, prog(t, tBr, 2.65))} fx={540} fy={1120}>
        <Cocina t={t} enc={1420} frio={0.3} lamp={0.7} ventanaX={650} lampX={300} />
        <Persona t={t} x={540} y={1170} s={0.9} ropa="#C8503A" pelo="#1E120C" boca={t > tQue ? 'o' : 'triste'} cejas={1} caida={0.6} mx={t > tBr + 0.3 && t < tQue ? 1 : 0} my={t > tQue ? 0.8 : 0} />
        <MesaFrente y={1440} />
        <PlatoL x={540} y={1520} s={0.9}><Brocoli t={t} x={0} y={4} s={0.36} boca="triste" my={-0.6} /></PlatoL>
        {llega < 1 ? <Avion x={lerp(-100, 790, llega)} y={lerp(800, 960, llega)} s={1.2} r={-8} /> : (
          <g transform={`translate(800 950) scale(${back(prog(t, tBr + 0.45, tBr + 0.65))})`}>
            <rect x={-110} y={-70} width={220} height={140} rx={30} fill="#fff" />
            <path d="M-60 70 L-90 110 L-20 70 Z" fill="#fff" />
            <Brocoli t={t} x={-40} y={40} s={0.16} plano />
            <Arveja t={t} x={40} y={10} s={0.4} fase={3} />
            <circle cx={100} cy={-62} r={26} fill="#E0463A" /><Txt x={100} y={-50} s={34} c="#fff">1</Txt>
          </g>
        )}
        {grr > 0 ? <g opacity={1 - prog(t, tHam + 0.5, 2.65) * 0.3}>
          {[0, 1, 2].map((i) => { const q = ((t - tHam) * 2 + i / 3) % 1; return q > 0 ? <ellipse key={i} cx={540} cy={1420} rx={120 + q * 260} ry={40 + q * 70} fill="none" stroke="#FFD27A" strokeWidth={10} opacity={(1 - q) * 0.8} /> : null; })}
          <g transform={`translate(${740 + Math.sin(t * 40) * 6} 1320) scale(${back(grr) * 0.85})`}><Txt x={0} y={0} s={80} c="#FFD27A">GRRR</Txt></g>
        </g> : null}
      </Cam>
      <Vin />
    </g>
  );
};

// ───────────────────────── e10 · la regla ─────────────────────────
const CAEN: [number, number][] = [[60, -10], [120, -20], [180, -6], [90, 24], [150, 22], [200, 30], [40, 28], [170, -38]];
const EscRegla: React.FC<E> = ({t, c}) => {
  const tHoy = c('Hoy'), tPun = c('puñado'), tArv = c('arvejas'), tJun = c('junto'), tBr = c('brócoli');
  const incl = ease(prog(t, tHoy + 0.2, tPun + 0.1));
  const abre = lerp(0.2, 0.9, ease(prog(t, tArv, tJun)));
  const PX = 470, PY = 1440, PS = 1.25;
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={lerp(1.26, 1.36, prog(t, 0, 2.19))} fx={560} fy={1110}>
        <Bokeh t={t} enc={1320} tono="url(#bvPared)" />
        <g transform={`translate(260 760) rotate(${lerp(-40, 0, back(prog(t, tHoy - 0.12, tHoy + 0.2)))})`}>
          <path d="M0 -10 L-90 30 M0 -10 L90 30" stroke="#3A2014" strokeWidth={5} />
          <rect x={-170} y={30} width={340} height={200} rx={16} fill="#8A5A34" />
          <rect x={-152} y={46} width={304} height={168} rx={8} fill="#24402E" />
          <Txt x={0} y={170} s={110} c="#F4F0E0">HOY</Txt>
        </g>
        <g transform="translate(60 1480) rotate(-8)">
          <rect x={-220} y={-110} width={400} height={240} rx={14} fill="#F4EEDD" />
          {[-80, -30, 20, 70].map((yy) => <rect key={yy} x={-220} y={yy} width={400} height={18} fill="#3E7CB1" opacity={0.75} />)}
        </g>
        <PlatoL x={PX} y={PY} s={PS}>
          <Brocoli t={t} x={-200} y={2} s={0.36} plano boca="feliz" mx={0.8} my={-0.5} fase={2} />
          <Brocoli t={t} x={-70} y={6} s={0.56} bi={abre} bd={abre} boca={t > tArv ? 'risa' : 'feliz'} mx={0.9} my={-0.7} sq={golpe(t, tBr, 0.3)} />
        </PlatoL>
        <g filter="url(#bvVArv)">
          {CAEN.map(([px, py], i) => {
            const t0 = tPun + i * 0.1, k = prog(t, t0, t0 + 0.42);
            if (k <= 0) return null;
            const a = {x: 650, y: 1000}, b = {x: PX + px * PS, y: PY + py * PS - 40};
            const x = lerp(a.x, b.x, k), y = lerp(a.y, b.y, easeIn(k)) - Math.sin(k * Math.PI) * 60 - golpe(t, t0 + 0.42, 0.25) * 22;
            return <Arveja key={i} t={t} x={x} y={y} s={0.55} r={k < 1 ? k * 400 : 0} boca={k < 1 ? 'o' : 'risa'} mx={-0.6} my={0.4} fase={i} />;
          })}
        </g>
        <Cuenco x={800} y={960} s={0.62} r={-50 * incl}>
          <g filter="url(#bvVArv)">{[[-100, -10], [0, -14], [100, -10], [-50, -60], [50, -60]].map(([px, py], i) => <Arveja key={i} t={t} x={px} y={py} s={0.8} boca="o" mx={-0.8} fase={i + 2} />)}</g>
          {[[-150, 30], [120, 60], [40, 100]].map(([px, py], i) => <path key={i} d={`M${px} ${py} l14 -14 l14 14 l-14 14 Z`} fill="#E8F8FF" opacity={0.8} />)}
        </Cuenco>
        <Destello x={PX} y={PY - 260} k={prog(t, tBr, tBr + 0.4)} s={1.2} />
      </Cam>
      <Vin />
    </g>
  );
};

// ───────────────────────── e11 / e12 · la misma cocina, de noche y a la hora de cenar ─────────────────────────
const Casa: React.FC<{t: number; noche: number; abre: number; reloj: string}> = ({t, noche, abre, reloj}) => (
  <g>
    <Cocina t={t} enc={1400} frio={noche} lamp={1 - noche} ventanaX={30} lampX={480} reloj={reloj} relojP={{x: 440, y: 800}} />
    <Nevera t={t} x={650} y={500} abre={abre} />
  </g>
);

const EscProblema: React.FC<E> = ({t, c}) => {
  const tVer = c('verde'), tLev = c('levantas'), tHam = c('hambre'), tNo = c('no'), tQue = c('qué'), tFal = c('faltó');
  const B = t >= tLev;
  const grr = prog(t, tHam - 0.1, tHam + 0.3);
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={B ? lerp(1.42, 1.5, prog(t, tLev, 3.13)) : lerp(1.14, 1.2, prog(t, 0, tLev))} fx={B ? 480 : 540} fy={B ? 1060 : 1050}>
        <Casa t={t} noche={1} abre={ease(prog(t, -0.3, 0.5))} reloj="1:07" />
        <circle cx={520} cy={1150} r={360} fill="url(#bvHaloFrio)" opacity={0.45} />
        <Persona t={t} x={470} y={1190} s={0.9} ropa="#5B7FB8" boca={t > tHam ? 'o' : 'triste'} cejas={1} caida={1} despeinado={1} mx={B ? (t > tQue ? -0.6 : 0) : 0.9} my={B ? (t > tNo ? -0.8 : 0.6) : 0.3} />
        <MesaFrente y={1450} />
        <PlatoL x={210} y={1530} s={0.8}><Brocoli t={t} x={-30} y={6} s={0.22} plano boca="triste" my={0.5} /><path d="M40 -6 L120 -30" stroke="#86B84E" strokeWidth={16} strokeLinecap="round" /></PlatoL>
        <Rot x={250} y={1300} ax={210} ay={1500} k={B ? 0 : prog(t, tVer, tVer + 0.25)}>solo verde</Rot>
        {grr > 0 ? <g>
          {[0, 1, 2].map((i) => { const q = ((t - tHam) * 2 + i / 3) % 1; return q > 0 ? <ellipse key={i} cx={470} cy={1430} rx={110 + q * 240} ry={34 + q * 60} fill="none" stroke="#FFD27A" strokeWidth={9} opacity={(1 - q) * 0.85} /> : null; })}
          <g transform={`translate(${690 + Math.sin(t * 40) * 5} 1360) scale(${back(grr) * 0.8})`}><Txt x={0} y={0} s={80} c="#FFD27A">GRRR</Txt></g>
        </g> : null}
        {t > tNo ? <Interrog x={260} y={1010} s={back(prog(t, tNo, tNo + 0.25)) * 0.75} r={Math.sin(t * 4) * 8} /> : null}
        {t > tQue ? (
          <g transform={`translate(620 880) scale(${back(prog(t, tQue, tQue + 0.25))})`}>
            {[[-150, 40, 40], [-110, 90, 22], [-60, 110, 12]].map(([px, py, rr], i) => <circle key={i} cx={px - 40} cy={py + 40} r={rr} fill="#F4F0FF" opacity={0.9} />)}
            <ellipse rx={200} ry={110} fill="#F4F0FF" opacity={0.95} />
            <Brocoli t={t} x={-80} y={70} s={0.22} plano />
            <path d="M-130 -60 L-110 -40 L-70 -86" stroke="#2F9468" strokeWidth={12} fill="none" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx={80} cy={0} r={66} fill="none" stroke="#8A7AA8" strokeWidth={8} strokeDasharray="16 12" />
            <Txt x={80} y={34} s={96} c="#8A7AA8">?</Txt>
          </g>
        ) : null}
      </Cam>
      <Vin />
    </g>
  );
};

const EscCaluru: React.FC<E> = ({t, c}) => {
  const tCal = c('calorías'), tPro = c('proteína'), tYa = c('ya'), tCon = c('contadas'), tDej = c('dejas'), tAdi = c('adivinar');
  const B = t >= tYa;
  const desinfla = ease(prog(t, tDej, tAdi + 0.15));
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={B ? lerp(1.36, 1.42, prog(t, tYa, 3.48)) : lerp(1.14, 1.2, prog(t, 0, tYa))} fx={B ? 680 : 540} fy={B ? 1000 : 1040}>
        <Casa t={t} noche={0} abre={0} reloj="20:30" />
        <circle cx={720} cy={1040} r={520} fill="url(#bvHalo)" opacity={0.7 + golpe(t, tCon, 0.5) * 0.3} />
        <Persona t={t} x={290} y={1190} s={0.9} ropa="#5B7FB8" boca={t > tAdi ? 'risa' : 'feliz'} cejas={0} caida={0} mx={0.9} my={0.2} />
        {desinfla < 1 ? <Interrog x={330 + Math.sin(t * 9) * 8 * desinfla} y={990} s={0.7 * (1 - desinfla)} r={desinfla * 160} o={0.9} c="#CFC6E0" /> : null}
        <Movil x={760} y={1060} s={0.56} r={3} id="bvM" sub="Cena de hoy" brillo={golpe(t, tCon, 0.6)} latido={golpe(t, c('Caluru'), 0.4)}>
          <PantallaMacros t={t} tItems={-2} tBarras={-2} comidas={[
            {momento: 'Cena', nombre: 'Brócoli 100 g', icono: <Brocoli t={t} x={0} y={44} s={0.17} plano />, kcal: '34 kcal', prot: '2,8 g'},
            {momento: 'Cena', nombre: 'Arvejas 100 g', icono: <Arveja t={t} x={0} y={0} s={0.8} />, kcal: '81 kcal', prot: '5,4 g'},
          ]} barras={[{etiqueta: 'Calorías', valor: '115 kcal', k: 0.55}, {etiqueta: 'Proteína', valor: '8,2 g', k: 0.45, color: '#2F7FDB'}]} sello="Contado" tSello={tCon} />
        </Movil>
        <MesaFrente y={1450} />
        <PlatoL x={400} y={1530} s={0.85}>
          <Brocoli t={t} x={-70} y={4} s={0.3} plano boca="risa" mx={1} my={-0.6} />
          <g filter="url(#bvVArv)">{[[60, -8], [120, 6], [90, -40], [150, -28]].map(([px, py], i) => <Arveja key={i} t={t} x={px} y={py} s={0.5} boca="risa" mx={1} my={-0.8} fase={i} />)}</g>
        </PlatoL>
        <Destello x={720} y={880} k={prog(t, tCon, tCon + 0.4)} s={0.9} c="#BFF5D8" />
        <Destello x={600} y={1330} k={prog(t, tCal, tCal + 0.35)} s={0.5} c="#FFE07A" />
        <Destello x={600} y={1430} k={prog(t, tPro, tPro + 0.35)} s={0.5} c="#BFE4FF" />
      </Cam>
      <Vin />
    </g>
  );
};

// ───────────────────────── e13 · CTA ─────────────────────────
const EscCta: React.FC<E> = ({t, d, c}) => {
  const tCom = c('comenta'), tEnv = c('envío');
  const vuelta = prog(t, d - 0.5, d - 0.3);
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={lerp(1.08, 1.0, easeOut(prog(t, 0, 0.6)))} fx={540} fy={1000}>
        <rect x={-500} y={-500} width={2080} height={3000} fill="url(#bvVerde)" />
        <g transform={`rotate(${t * 6} 540 980)`}>{Array.from({length: 12}, (_, i) => <path key={i} d="M540 980 L470 -800 L610 -800 Z" fill="#FFF6D8" opacity={0.05} transform={`rotate(${i * 30} 540 980)`} />)}</g>
        <circle cx={540} cy={980} r={560} fill="url(#bvHalo)" opacity={0.45} />
        <Motas t={t} x0={0} x1={1080} y0={520} y1={1700} n={16} c="#FFF4D8" o={0.35} semilla={23} />
        <ComentarioAPP t={t} tCom={tCom} tApp={-1} tEnv={tEnv} avatar={<Brocoli t={t} x={0} y={50} s={0.2} plano boca="risa" />} y={760} cola titulo="Comenta" tarjetaPos={{x: 560, y: 1150}} />
        <Prote t={t} x={140} y={1080 + Math.sin(t * 3) * 14} s={1.1} boca="risa" mx={0.6} />
        <Prote t={t} x={950} y={980 + Math.sin(t * 3 + 2) * 14} s={0.9} boca="risa" mx={-0.6} fase={2} />
        <Brocoli t={t} x={170} y={1540} s={0.85} bi={0.2} bd={0.6 + 0.4 * Math.sin(t * 9)} boca="risa" mx={0.6} my={-0.6} sq={golpe(t, tEnv + 0.2, 0.3)} />
        <g filter="url(#bvVArv)">{[[560, 1420], [700, 1390], [840, 1430], [630, 1520], [780, 1530]].map(([px, py], i) => <Arveja key={i} t={t} x={px} y={py - Math.abs(Math.sin(t * 8 + i)) * 24} s={1.25} brazos={1} boca="risa" mx={-0.4} my={-0.7} fase={i} />)}</g>
        <Confeti t={t} t0={tEnv + 0.2} x={560} y={1460} n={24} semilla={19} v={300} />
      </Cam>
      {vuelta > 0 ? <g opacity={vuelta}><Cam z={1.3} fx={500} fy={1130}><MundoGancho t={t - d + 0.5} /></Cam></g> : null}
      <Vin />
    </g>
  );
};

export const tramos: Tramo[] = [
  {de: 0, a: 0, C: EscGancho},
  {de: 1, a: 1, C: EscRing},
  {de: 2, a: 2, C: EscBrocoli100},
  {de: 3, a: 3, C: EscArvejas100},
  {de: 4, a: 4, C: EscLetra},
  {de: 5, a: 5, C: EscCalorias},
  {de: 6, a: 6, C: EscPlato},
  {de: 7, a: 7, C: EscAceite},
  {de: 8, a: 8, C: EscJuntan},
  {de: 9, a: 9, C: EscEnvia},
  {de: 10, a: 10, C: EscRegla},
  {de: 11, a: 11, C: EscProblema},
  {de: 12, a: 12, C: EscCaluru},
  {de: 13, a: 13, C: EscCta},
];
