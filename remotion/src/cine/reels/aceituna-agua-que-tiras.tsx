import React from 'react';
import {Cam as CamBase, Fuente, Txt, back, clamp, ease, easeIn, easeOut, golpe, lerp, prog, rnd, E, Tramo} from '../base';
import {LuzDefs, Vol, G, Sombra, Vaho, Vin, Cara, Rot, Boca} from '../luz';
import {Movil, PantallaLista, ComentarioAPP, TarjetaCaluru} from '../kit';

// Reel «El agua que tiras»: aceitunas caseras. Paleta: verde oliva, marrón té, azul agua profundo y crema, con rojo de pimiento.

const MisDefs: React.FC = () => (
  <defs>
    <Vol id="ajOli" b={16} s="#23340A" so={0.55} lo={0.55} e={0.75} ex={30} />
    <Vol id="ajHue" b={18} s="#A8835E" so={0.4} lo={0.6} e={0.5} ex={30} />
    <Vol id="ajVid" b={6} s="#2E5A66" so={0.3} lo={0.8} e={0.9} ex={40} />
    <Vol id="ajMad" b={8} s="#4A2410" so={0.5} lo={0.4} e={0.3} ex={24} tex={['0.02', 3]} />
    <Vol id="ajCar" b={10} s="#3A4A10" so={0.4} lo={0.35} e={0.25} ex={20} tex={['0.04', 2.5]} />
    <Vol id="ajPiel" b={12} s="#9A5A34" so={0.45} lo={0.45} e={0.3} ex={24} />
    <Vol id="ajTela" b={10} s="#1A2030" so={0.5} lo={0.3} e={0.15} ex={20} tex={['0.06', 2]} />
    <Vol id="ajMetal" b={9} s="#2A3238" so={0.5} lo={0.7} e={0.9} ex={36} />
    <Vol id="ajVerd" b={9} s="#4A1408" so={0.5} lo={0.5} e={0.6} ex={28} />
    <G id="ajOliG" cx="34%" cy="28%" r="78%" c={[[0, '#D4E07A'], [0.42, '#98B03A'], [1, '#4A6214']]} />
    <G id="ajOliAm" cx="34%" cy="28%" r="78%" c={[[0, '#F2EC8A'], [0.5, '#C6C03E'], [1, '#76781A']]} />
    <G id="ajCarG" cx="50%" cy="50%" r="60%" c={[[0, '#EEF0B8'], [0.6, '#D2D67A'], [1, '#9AAA44']]} />
    <G id="ajGota" cx="36%" cy="30%" r="80%" c={[[0, '#F0B878'], [0.5, '#A8642A'], [1, '#5A2E10']]} />
    <G id="ajHueG" cx="36%" cy="28%" r="80%" c={[[0, '#FFFFFF'], [0.6, '#F7EFE3'], [1, '#D9C6AC']]} />
    <G id="ajHalo" cx="50%" cy="50%" r="50%" c={[[0, '#FFE6A6', 0.75], [0.6, '#FFD27A', 0.25], [1, '#FFD27A', 0]]} />
    <G id="ajFrio" cx="50%" cy="40%" r="60%" c={[[0, '#F2FBFF', 1], [0.6, '#BFE6FF', 0.85], [1, '#7FB8E0', 0.7]]} />
    <G id="ajSol" cx="50%" cy="50%" r="50%" c={[[0, '#FFF6D0', 1], [0.35, '#FFD98A', 0.8], [1, '#FF9A5A', 0]]} />
    <G id="ajTom" cx="35%" cy="30%" r="80%" c={[[0, '#FF9A7A'], [0.5, '#D93A22'], [1, '#8E1A0C']]} />
    <G id="ajLech" cx="40%" cy="35%" r="75%" c={[[0, '#E6F5A6'], [0.5, '#8CC84E'], [1, '#3C7A26']]} />
    <G id="ajLimon" cx="35%" cy="30%" r="80%" c={[[0, '#FFF6B0'], [0.6, '#F2D23A'], [1, '#B8901A']]} />
    <G id="ajAjo" cx="35%" cy="30%" r="80%" c={[[0, '#FFFFFF'], [0.6, '#F2E8F0'], [1, '#C9AEC4']]} />
    <G id="ajPlato" cx="45%" cy="40%" r="60%" c={[[0, '#FFFFFF'], [0.8, '#F2EEE6'], [1, '#CFC7B8']]} />
    <G id="ajOro" cx="35%" cy="30%" r="80%" c={[[0, '#FFF6C0'], [0.5, '#F5C842'], [1, '#B8861A']]} />
    <linearGradient id="ajAguaM" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#B4793A" stopOpacity="0.85" /><stop offset="1" stopColor="#5E3412" stopOpacity="0.95" /></linearGradient>
    <linearGradient id="ajAguaC" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#CFF3F6" stopOpacity="0.5" /><stop offset="1" stopColor="#6FC0D2" stopOpacity="0.7" /></linearGradient>
    <linearGradient id="ajAguaT" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#6FF0E2" stopOpacity="0.7" /><stop offset="1" stopColor="#1698A8" stopOpacity="0.9" /></linearGradient>
    <linearGradient id="ajCocina" x1="0" y1="0" x2="0.2" y2="1"><stop offset="0" stopColor="#0A2A36" /><stop offset="0.45" stopColor="#174E5C" /><stop offset="1" stopColor="#2A7276" /></linearGradient>
    <linearGradient id="ajCielo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2C2458" /><stop offset="0.3" stopColor="#8A3E62" /><stop offset="0.55" stopColor="#F07A4A" /><stop offset="0.8" stopColor="#FFC46A" /><stop offset="1" stopColor="#FFE2A2" /></linearGradient>
    <linearGradient id="ajMesaG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#C9874A" /><stop offset="1" stopColor="#6E3A1A" /></linearGradient>
    <linearGradient id="ajAmbar" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2A1404" /><stop offset="0.35" stopColor="#6A3A0E" /><stop offset="0.75" stopColor="#B4721E" /><stop offset="1" stopColor="#D8963A" /></linearGradient>
    <linearGradient id="ajNoche" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#060C22" /><stop offset="0.5" stopColor="#12224A" /><stop offset="1" stopColor="#1C3260" /></linearGradient>
    <linearGradient id="ajAcero" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#6E7E86" /><stop offset="0.5" stopColor="#C9D6DC" /><stop offset="1" stopColor="#5E6C74" /></linearGradient>
    <linearGradient id="ajSalon" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1A0C14" /><stop offset="0.5" stopColor="#4A1E24" /><stop offset="1" stopColor="#7A3A2A" /></linearGradient>
    <linearGradient id="ajMantel" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#9E1E22" /><stop offset="1" stopColor="#5E0C12" /></linearGradient>
    <linearGradient id="ajCrema" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3A4A1E" /><stop offset="0.3" stopColor="#8A9A52" /><stop offset="1" stopColor="#F4E6C4" /></linearGradient>
  </defs>
);

// ───────────────────────── piezas ─────────────────────────
type H = [number, number];
const Brazo: React.FC<{de: H; a: H; c: string; w?: number; mano?: string; r?: number}> = ({de, a, c, w = 12, mano, r = 14}) => (
  <g>
    <path d={`M${de[0]} ${de[1]} Q${(de[0] + a[0]) / 2} ${(de[1] + a[1]) / 2 + 14} ${a[0]} ${a[1]}`} stroke={c} strokeWidth={w} fill="none" strokeLinecap="round" />
    <circle cx={a[0]} cy={a[1]} r={r} fill={mano ?? c} />
  </g>
);

const OLI = 'M0 -128 C62 -128 100 -70 100 0 C100 74 60 128 0 128 C-60 128 -100 74 -100 0 C-100 -70 -62 -128 0 -128 Z';
// Olivia y sus hermanas: aceituna verde con carita. grieta 0→1 abre la raja; amarga tiñe de amarillo; asco arruga la cara.
const Aceituna: React.FC<{t: number; x: number; y: number; s?: number; r?: number; boca?: Boca; mx?: number; my?: number; grieta?: number; amarga?: number; asco?: number; tirita?: boolean; cara?: boolean; sq?: number; bi?: H; bd?: H; rubor?: number; filtro?: boolean}> = ({t, x, y, s = 1, r = 0, boca = 'feliz', mx = 0, my = 0, grieta = 0, amarga = 0, asco = 0, tirita = false, cara = true, sq = 0, bi, bd, rubor = 0, filtro = true}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s * (1 + sq * 0.14)} ${s * (1 - sq * 0.14)})`}>
    {bi ? <Brazo de={[-90, 30]} a={bi} c="#4A6214" w={13} mano="#7E9A2E" /> : null}
    {bd ? <Brazo de={[90, 30]} a={bd} c="#4A6214" w={13} mano="#7E9A2E" /> : null}
    <g filter={filtro ? 'url(#ajOli)' : undefined}>
      <path d={OLI} fill="url(#ajOliG)" />
      {amarga > 0 ? <path d={OLI} fill="url(#ajOliAm)" opacity={amarga} /> : null}
    </g>
    <ellipse cx={4} cy={-122} rx={13} ry={6} fill="#5A4A1A" />
    {Array.from({length: 8}, (_, i) => <circle key={i} cx={(rnd(i, 3) - 0.5) * 140} cy={(rnd(i, 4) - 0.5) * 200} r={2.6} fill="#EEF4B0" opacity={0.55} />)}
    <ellipse cx={-46} cy={-70} rx={20} ry={38} fill="#fff" opacity={0.38} transform="rotate(22 -46 -70)" />
    {grieta > 0 ? (
      <g>
        <path d="M58 -104 L38 -64 L66 -26 L40 14 L66 52 L46 98" stroke="#2E3A0A" strokeWidth={13} fill="none" strokeLinejoin="round" strokeLinecap="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - clamp(grieta)} />
        <path d="M58 -104 L38 -64 L66 -26 L40 14 L66 52 L46 98" stroke="#E6EAA6" strokeWidth={4} fill="none" strokeLinejoin="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - clamp(grieta)} transform="translate(-6 0)" opacity={0.8} />
      </g>
    ) : null}
    {cara ? <Cara t={t} y={-14} s={0.52} mx={mx} my={my} boca={boca} sep={60} /> : null}
    {rubor > 0 ? <g opacity={rubor}><ellipse cx={-58} cy={18} rx={22} ry={12} fill="#FF7A7A" opacity={0.55} /><ellipse cx={58} cy={18} rx={22} ry={12} fill="#FF7A7A" opacity={0.55} /></g> : null}
    {asco > 0 ? (
      <g opacity={asco}>
        <path d="M-56 -52 L-18 -40 M56 -52 L18 -40" stroke="#1C100B" strokeWidth={8} strokeLinecap="round" />
        <path d="M-12 22 C-14 52 14 52 12 22 Z" fill="#E86A7A" stroke="#1C100B" strokeWidth={4} />
      </g>
    ) : null}
    {tirita ? (
      <g transform="translate(-50 -86) rotate(-30)">
        <rect x={-38} y={-13} width={76} height={26} rx={12} fill="#F2C9A0" />
        <rect x={-12} y={-11} width={24} height={22} rx={4} fill="#E2B088" />
        {[-28, -20, 20, 28].map((xx) => <circle key={xx} cx={xx} cy={0} r={2} fill="#C89068" />)}
      </g>
    ) : null}
  </g>
);

const GOTA = 'M0 -62 C20 -32 42 -6 42 20 C42 44 22 60 0 60 C-22 60 -42 44 -42 20 C-42 -6 -20 -32 0 -62 Z';
// Gotita de amargo (oleuropeína) con carita
const Gotita: React.FC<{t: number; x: number; y: number; s?: number; r?: number; boca?: Boca; mx?: number; my?: number; saluda?: number; panuelo?: boolean}> = ({t, x, y, s = 1, r = 0, boca = 'feliz', mx = 0, my = 0, saluda = 0, panuelo = false}) => {
  const ag = Math.sin(t * 14) * 0.5 + 0.5;
  const hd: H = saluda > 0 ? [lerp(44, 62, saluda), lerp(10, -40 - ag * 24, saluda)] : [46, 34];
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
      <Brazo de={[-34, 22]} a={[-50, 40]} c="#6A3814" w={8} r={9} />
      <Brazo de={[34, 22]} a={hd} c="#6A3814" w={8} r={9} />
      {panuelo && saluda > 0 ? <path d={`M${hd[0]} ${hd[1]} q${18 + ag * 10} -26 ${40 + ag * 6} -8 q-8 22 -40 8 Z`} fill="#FFFFFF" stroke="#C9C2B4" strokeWidth={2} /> : null}
      <path d={GOTA} fill="url(#ajGota)" />
      <ellipse cx={-16} cy={2} rx={8} ry={15} fill="#fff" opacity={0.45} />
      <Cara t={t + x * 0.01} y={14} s={0.25} mx={mx} my={my} boca={boca} sep={60} />
    </g>
  );
};

const HUEVO = 'M0 -150 C60 -150 98 -60 98 6 C98 70 54 104 0 104 C-54 104 -98 70 -98 6 C-98 -60 -60 -150 0 -150 Z';
// El huevo socorrista: gorro rojo con cruz y gafas de sol subidas a la frente
const Huevo: React.FC<{t: number; x: number; y: number; s?: number; r?: number; boca?: Boca; mx?: number; my?: number; bi?: H; bd?: H; pulgar?: boolean; cejas?: number}> = ({t, x, y, s = 1, r = 0, boca = 'feliz', mx = 0, my = 0, bi = [-120, 60], bd = [120, 60], pulgar = false, cejas = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <Brazo de={[-86, 30]} a={bi} c="#EFE4D2" w={15} r={16} />
    <Brazo de={[86, 30]} a={bd} c="#EFE4D2" w={15} r={16} />
    {pulgar ? <rect x={bd[0] - 6} y={bd[1] - 40} width={13} height={30} rx={6} fill="#EFE4D2" /> : null}
    <g filter="url(#ajHue)"><path d={HUEVO} fill="url(#ajHueG)" /></g>
    <path d="M-64 -104 C-46 -162 46 -162 64 -104 Q0 -90 -64 -104 Z" fill="#E23B2E" />
    <path d="M-8 -148 h16 v12 h12 v16 h-12 v12 h-16 v-12 h-12 v-16 h12 Z" fill="#fff" />
    <path d="M-50 -118 Q-20 -150 20 -146" stroke="#fff" strokeWidth={5} opacity={0.4} fill="none" strokeLinecap="round" />
    <g transform={`translate(0 ${-62 - cejas * 8})`}>
      <rect x={-62} y={-14} width={52} height={30} rx={13} fill="#1E2A36" />
      <rect x={10} y={-14} width={52} height={30} rx={13} fill="#1E2A36" />
      <path d="M-10 -2 L10 -2" stroke="#1E2A36" strokeWidth={6} />
      <path d="M-52 -6 l14 0 M20 -6 l14 0" stroke="#7FD0F0" strokeWidth={4} strokeLinecap="round" />
    </g>
    <Cara t={t + 0.4} y={0} s={0.46} mx={mx} my={my} boca={boca} sep={48} />
  </g>
);

const Ajo: React.FC<{x: number; y: number; s?: number; r?: number; t?: number; cara?: boolean; boca?: Boca}> = ({x, y, s = 1, r = 0, t = 0, cara = false, boca = 'feliz'}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <path d="M0 -70 C10 -50 54 -30 56 10 C58 44 30 56 0 56 C-30 56 -58 44 -56 10 C-54 -30 -10 -50 0 -70 Z" fill="url(#ajAjo)" />
    <path d="M-20 -30 Q-30 10 -16 50 M20 -30 Q30 10 16 50 M0 -50 Q4 0 0 54" stroke="#C9A8C2" strokeWidth={3} fill="none" opacity={0.8} />
    <path d="M-6 -70 Q0 -90 8 -96" stroke="#D8C6B0" strokeWidth={6} fill="none" strokeLinecap="round" />
    {cara ? <Cara t={t} y={6} s={0.3} sep={56} boca={boca} /> : null}
  </g>
);
const Tomillo: React.FC<{x: number; y: number; s?: number; r?: number}> = ({x, y, s = 1, r = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <path d="M0 80 Q6 0 -4 -90" stroke="#6A5A34" strokeWidth={5} fill="none" />
    {Array.from({length: 12}, (_, i) => { const yy = 70 - i * 14, l = i % 2 ? 1 : -1; return <ellipse key={i} cx={l * 10 + (i > 6 ? -2 : 2)} cy={yy} rx={9} ry={5} fill={i % 3 ? '#6E9A4A' : '#86B060'} transform={`rotate(${l * 35} ${l * 10} ${yy})`} />; })}
  </g>
);
const Hinojo: React.FC<{x: number; y: number; s?: number; r?: number}> = ({x, y, s = 1, r = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} stroke="#9AC85A" strokeWidth={3} fill="none" strokeLinecap="round">
    <path d="M0 70 L0 -70" strokeWidth={5} stroke="#7AA848" />
    {Array.from({length: 7}, (_, i) => { const yy = 50 - i * 18; return <path key={i} d={`M0 ${yy} q-24 -14 -36 -36 M0 ${yy} q24 -14 36 -36 M-18 ${yy - 10} l-14 4 M18 ${yy - 10} l14 4`} />; })}
  </g>
);
const Pimiento: React.FC<{x: number; y: number; s?: number; r?: number}> = ({x, y, s = 1, r = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <path d="M-60 -10 C-50 -30 50 -34 62 -12 C70 6 60 16 40 12 C10 8 -20 12 -48 14 C-64 14 -68 2 -60 -10 Z" fill="#D8301E" />
    <path d="M-44 -14 C-10 -24 30 -24 52 -14" stroke="#FF9A7A" strokeWidth={5} fill="none" opacity={0.7} strokeLinecap="round" />
  </g>
);
// Mano humana con manga que sale del borde (los dedos miran a -x; el brazo sigue hacia +x)
const Mano: React.FC<{x: number; y: number; r?: number; s?: number; manga?: string}> = ({x, y, r = 0, s = 1, manga = '#B8322A'}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <g filter="url(#ajTela)"><rect x={30} y={-60} width={900} height={120} rx={52} fill={manga} /></g>
    <rect x={18} y={-64} width={48} height={128} rx={18} fill="#F2E6CF" />
    <g filter="url(#ajPiel)">
      <path d="M34 -52 C-6 -62 -62 -58 -84 -38 L-84 42 C-62 60 -6 62 34 52 Z" fill="#E9A97C" />
      {[-38, -13, 12, 36].map((yy, i) => <rect key={i} x={-124} y={yy - 12} width={64} height={25} rx={12} fill="#E9A97C" />)}
      <path d="M-14 -50 C-46 -86 -88 -86 -100 -66" stroke="#E9A97C" strokeWidth={26} strokeLinecap="round" fill="none" />
    </g>
  </g>
);

// Frasco de cristal: centro en (x,y), cuerpo 340×460. El agua siempre queda horizontal aunque el frasco gire.
const Frasco: React.FC<{id: string; t: number; x: number; y: number; s?: number; r?: number; agua?: string; nivel?: number; marron?: number; turq?: number; tapa?: boolean; children?: React.ReactNode; fuera?: React.ReactNode; velo?: boolean}> = ({id, t, x, y, s = 1, r = 0, agua = 'url(#ajAguaC)', nivel = 0.82, marron = 0, turq = 0, tapa = false, children, fuera, velo = false}) => {
  const top = 226 - nivel * 452;
  const ola = Array.from({length: 13}, (_, i) => `${i ? 'L' : 'M'}${-420 + i * 70} ${(top + Math.sin(t * 3 + i * 0.9) * 6).toFixed(1)}`).join(' ');
  const capa = (o: number) => (
    <g transform={`rotate(${-r})`} opacity={o}>
      <path d={`${ola} L420 700 L-420 700 Z`} fill={agua} />
      {turq > 0 ? <path d={`${ola} L420 700 L-420 700 Z`} fill="url(#ajAguaT)" opacity={turq} /> : null}
      {marron > 0 ? <path d={`${ola} L420 ${top + (700 - top) * marron} L-420 ${top + (700 - top) * marron} Z`} fill="url(#ajAguaM)" /> : null}
      <path d={ola} stroke="#fff" strokeWidth={5} fill="none" opacity={0.55} />
    </g>
  );
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
      <clipPath id={`ajFr${id}`}><rect x={-166} y={-226} width={332} height={452} rx={56} /></clipPath>
      <rect x={-170} y={-230} width={340} height={460} rx={60} fill="#CFEFF2" opacity={0.18} />
      <g clipPath={`url(#ajFr${id})`}>
        {nivel > 0 ? capa(1) : null}
        {children}
      </g>
      {fuera}
      {velo && nivel > 0 ? <g clipPath={`url(#ajFr${id})`}>{capa(0.3)}</g> : null}
      <g filter="url(#ajVid)">
        <rect x={-170} y={-230} width={340} height={460} rx={60} fill="none" stroke="#EAFBFF" strokeWidth={10} opacity={0.8} />
        <rect x={-134} y={-278} width={268} height={52} rx={14} fill="#DDF4F6" opacity={0.5} stroke="#F4FFFF" strokeWidth={6} />
      </g>
      <path d="M-130 -176 Q-142 0 -130 168" stroke="#fff" strokeWidth={18} fill="none" opacity={0.3} strokeLinecap="round" />
      <path d="M120 -166 Q130 -60 122 40" stroke="#fff" strokeWidth={8} fill="none" opacity={0.25} strokeLinecap="round" />
      {tapa ? <g filter="url(#ajMetal)"><rect x={-146} y={-312} width={292} height={46} rx={12} fill="url(#ajAcero)" /></g> : null}
    </g>
  );
};

// Aceitunas dentro de un frasco (coordenadas del frasco)
const Relleno: React.FC<{t: number; n?: number; mx?: number; my?: number; boca?: Boca; amarga?: number; caras?: number}> = ({t, n = 7, mx = 0, my = 0, boca = 'feliz', amarga = 0, caras = 7}) => {
  const P: [number, number, number][] = [[-90, 160, -20], [20, 170, 10], [110, 150, 30], [-60, 60, 15], [60, 70, -25], [-110, -30, 40], [90, -20, -10], [0, -60, 5]];
  return <g>{P.slice(0, n).map(([x, y, r], i) => <Aceituna key={i} t={t + i * 0.37} x={x} y={y + Math.sin(t * 1.6 + i) * 4} s={0.44} r={r + Math.sin(t * 1.2 + i) * 3} grieta={1} amarga={amarga} cara={i < caras} boca={boca} mx={mx} my={my} filtro={false} />)}</g>;
};

const Mazo: React.FC<{x: number; y: number; r?: number; s?: number}> = ({x, y, r = 0, s = 1}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} filter="url(#ajMad)">
    <rect x={-22} y={0} width={44} height={420} rx={18} fill="#B07840" />
    <rect x={-110} y={-90} width={220} height={110} rx={30} fill="#C88A4E" />
    <rect x={-110} y={-90} width={30} height={110} rx={12} fill="#9A6230" />
    <rect x={80} y={-90} width={30} height={110} rx={12} fill="#9A6230" />
  </g>
);
const Estrellas: React.FC<{x: number; y: number; t: number; k: number; r?: number}> = ({x, y, t, k, r = 120}) => k <= 0 ? null : (
  <g opacity={clamp(k * 2)}>{Array.from({length: 5}, (_, i) => { const a = t * 5 + (i / 5) * Math.PI * 2; return <path key={i} transform={`translate(${x + Math.cos(a) * r} ${y + Math.sin(a) * r * 0.35}) scale(${0.8 + 0.3 * rnd(i)})`} d="M0 -22 L6 -7 L22 -6 L9 4 L14 20 L0 11 L-14 20 L-9 4 L-22 -6 L-6 -7 Z" fill="#FFE27A" stroke="#C89A2A" strokeWidth={3} />; })}</g>
);
const Destello: React.FC<{x: number; y: number; k: number; s?: number; c?: string}> = ({x, y, k, s = 1, c = '#FFF2B0'}) => k <= 0 || k >= 1 ? null : (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={1 - k}>{Array.from({length: 8}, (_, i) => { const a = (i / 8) * Math.PI * 2, r0 = 30 + k * 80; return <line key={i} x1={Math.cos(a) * r0} y1={Math.sin(a) * r0} x2={Math.cos(a) * (r0 + 40)} y2={Math.sin(a) * (r0 + 40)} stroke={c} strokeWidth={10} strokeLinecap="round" />; })}</g>
);
const Pregunta: React.FC<{x: number; y: number; k: number; s?: number; r?: number}> = ({x, y, k, s = 1, r = 0}) => k <= 0 ? null : (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${back(k) * s})`}>
    <circle r={56} fill="#FFF6E2" />
    <circle r={56} fill="none" stroke="#E2A33A" strokeWidth={7} />
    <Txt x={0} y={30} s={86} c="#2A1710">?</Txt>
  </g>
);
const Salero: React.FC<{x: number; y: number; r?: number; s?: number}> = ({x, y, r = 0, s = 1}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <g filter="url(#ajVid)"><path d="M-70 -90 L70 -90 L86 120 Q0 140 -86 120 Z" fill="#E6F4F6" opacity={0.85} /></g>
    <path d="M-62 -10 L62 -10 L80 116 Q0 134 -80 116 Z" fill="#FFFFFF" opacity={0.95} />
    {Array.from({length: 14}, (_, i) => <circle key={i} cx={(rnd(i, 5) - 0.5) * 130} cy={10 + rnd(i, 6) * 100} r={3} fill="#D8E2E6" />)}
    <g filter="url(#ajMetal)"><path d="M-72 -90 C-72 -150 72 -150 72 -90 Z" fill="url(#ajAcero)" /></g>
    {[-30, 0, 30, -15, 15].map((xx, i) => <circle key={i} cx={xx} cy={i < 3 ? -112 : -128} r={5} fill="#3A4448" />)}
    <path d="M-50 -70 L-60 100" stroke="#fff" strokeWidth={10} opacity={0.5} strokeLinecap="round" />
  </g>
);
const Reloj: React.FC<{x: number; y: number; s?: number; h: number; noche: number}> = ({x, y, s = 1, h, noche}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <g filter="url(#ajMad)"><circle r={100} fill="#C88A4E" /></g>
    <circle r={82} fill="#FFF8E8" />
    {Array.from({length: 12}, (_, i) => { const a = (i / 12) * Math.PI * 2; return <line key={i} x1={Math.sin(a) * 66} y1={-Math.cos(a) * 66} x2={Math.sin(a) * 76} y2={-Math.cos(a) * 76} stroke="#5A3A20" strokeWidth={i % 3 ? 3 : 6} />; })}
    <g opacity={1 - noche}><circle cx={0} cy={-34} r={16} fill="#FFC83A" />{Array.from({length: 8}, (_, i) => { const a = (i / 8) * Math.PI * 2; return <line key={i} x1={Math.cos(a) * 21} y1={-34 + Math.sin(a) * 21} x2={Math.cos(a) * 28} y2={-34 + Math.sin(a) * 28} stroke="#FFC83A" strokeWidth={4} />; })}</g>
    <g opacity={noche}><circle cx={0} cy={-34} r={17} fill="#F2E6A0" /><circle cx={8} cy={-40} r={15} fill="#FFF8E8" /></g>
    <line x1={0} y1={0} x2={Math.sin(h / 12 * Math.PI * 2) * 40} y2={-Math.cos(h / 12 * Math.PI * 2) * 40} stroke="#2A1710" strokeWidth={9} strokeLinecap="round" />
    <line x1={0} y1={0} x2={Math.sin(h * Math.PI * 2) * 62} y2={-Math.cos(h * Math.PI * 2) * 62} stroke="#2A1710" strokeWidth={5} strokeLinecap="round" />
    <circle r={8} fill="#C8301E" />
  </g>
);
// Comida olvidada de la nevera
const Lechuga: React.FC<{t: number; x: number; y: number; s?: number; r?: number; boca?: Boca; mustia?: number; cara?: boolean; mx?: number; my?: number}> = ({t, x, y, s = 1, r = 0, boca = 'feliz', mustia = 0, cara = true, mx = 0, my = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <g filter="url(#ajVerd)">{[-1, 0, 1].map((k) => <path key={k} d={`M${k * 50} 70 C${k * 90 - 80} ${30 + mustia * 30} ${k * 70 - 70} ${-80 + mustia * 60} ${k * 40} ${-90 + mustia * 50} C${k * 70 + 70} ${-80 + mustia * 60} ${k * 90 + 80} ${30 + mustia * 30} ${k * 50} 70 Z`} fill={mustia > 0.5 ? (k ? '#9AA650' : '#B4B866') : k ? '#6CB43E' : '#A6DA64'} />)}</g>
    <path d="M0 64 L0 -60 M0 0 L-40 -30 M0 20 L40 -14" stroke="#E6F5B0" strokeWidth={5} fill="none" opacity={0.7} />
    {cara ? <Cara t={t} y={-6} s={0.34} sep={56} boca={boca} mx={mx} my={my} /> : null}
  </g>
);
const Tomate: React.FC<{t: number; x: number; y: number; s?: number; r?: number; boca?: Boca; arrugas?: number; cara?: boolean; mx?: number; my?: number}> = ({t, x, y, s = 1, r = 0, boca = 'feliz', arrugas = 0, cara = true, mx = 0, my = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <g filter="url(#ajVerd)"><ellipse rx={70} ry={60} fill="url(#ajTom)" /></g>
    {arrugas > 0 ? <path d="M-40 -20 q10 10 0 20 M30 -30 q-8 12 4 24 M-10 30 q12 -6 22 4" stroke="#7A1A0C" strokeWidth={4} fill="none" opacity={arrugas} /> : null}
    <path d="M0 -58 l-24 -12 l20 4 l4 -18 l6 18 l22 -6 l-20 14 Z" fill="#3E8A2A" />
    <ellipse cx={-30} cy={-28} rx={14} ry={9} fill="#fff" opacity={0.4} />
    {cara ? <Cara t={t + 1} y={0} s={0.3} sep={56} boca={boca} mx={mx} my={my} /> : null}
  </g>
);
const Yogur: React.FC<{t: number; x: number; y: number; s?: number; r?: number; boca?: Boca; cara?: boolean}> = ({t, x, y, s = 1, r = 0, boca = 'feliz', cara = true}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <g filter="url(#ajHue)"><path d="M-56 -60 L56 -60 L44 64 L-44 64 Z" fill="#F7F4EC" /></g>
    <rect x={-60} y={-72} width={120} height={18} rx={5} fill="#5AA6D8" />
    <path d="M-50 -10 L50 -10 L46 30 L-46 30 Z" fill="#7FC0E8" opacity={0.6} />
    {cara ? <Cara t={t + 2} y={6} s={0.28} sep={56} boca={boca} /> : null}
  </g>
);
const Limon: React.FC<{t: number; x: number; y: number; s?: number; r?: number; boca?: Boca; seco?: number; cara?: boolean}> = ({t, x, y, s = 1, r = 0, boca = 'feliz', seco = 0, cara = true}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <path d="M-70 0 A70 64 0 0 0 70 0 Z" fill={seco > 0.5 ? '#C8A43A' : '#F2D23A'} />
    <path d="M-60 0 A60 54 0 0 0 60 0 Z" fill={seco > 0.5 ? '#E6CE86' : '#FFF2A8'} />
    {[-50, -20, 20, 50].map((a, i) => <line key={i} x1={0} y1={0} x2={Math.sin(a * Math.PI / 180) * 54} y2={Math.cos(a * Math.PI / 180) * 50} stroke="#E8C24A" strokeWidth={4} />)}
    <rect x={-72} y={-6} width={144} height={10} rx={5} fill={seco > 0.5 ? '#D8C690' : '#FFF8D0'} />
    {cara ? <Cara t={t + 3} y={-50} s={0.26} sep={56} boca={boca} /> : null}
  </g>
);
const Cubo: React.FC<{x: number; y: number; s?: number; tapa?: number}> = ({x, y, s = 1, tapa = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <Sombra x={0} y={200} rx={170} o={0.9} />
    <g filter="url(#ajMetal)"><path d="M-140 -160 L140 -160 L118 200 L-118 200 Z" fill="url(#ajAcero)" /></g>
    {[-80, -26, 26, 80].map((xx) => <line key={xx} x1={xx} y1={-130} x2={xx * 0.86} y2={180} stroke="#4A565C" strokeWidth={4} opacity={0.5} />)}
    <g transform={`rotate(${-tapa * 70} -140 -160)`}><g filter="url(#ajMetal)"><rect x={-150} y={-184} width={300} height={30} rx={14} fill="#8E9CA2" /></g></g>
  </g>
);
const Persona: React.FC<{t: number; x: number; y: number; s?: number; feliz?: number; mano?: H; mx?: number; my?: number; jersey?: string}> = ({t, x, y, s = 1, feliz = 0, mano, mx = 0, my = 0, jersey = '#C8942E'}) => {
  const caida = 1 - feliz, hy = -250 + caida * 18, hd = mano ?? [140, -10], piel = '#E9A97C';
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d={`M-104 ${hy + 24} Q-156 ${hy + 140} -130 -10`} stroke={jersey} strokeWidth={52} fill="none" strokeLinecap="round" />
      <circle cx={-130} cy={-2} r={29} fill={piel} />
      <g filter="url(#ajTela)"><path d={`M-122 ${hy + 34} Q-122 ${hy - 6} -70 ${hy - 10} L70 ${hy - 10} Q122 ${hy - 6} 122 ${hy + 34} L108 80 L-108 80 Z`} fill={jersey} /></g>
      <path d={`M-40 ${hy - 10} Q0 ${hy + 30} 40 ${hy - 10}`} stroke="#F2E6CF" strokeWidth={10} fill="none" />
      <rect x={-28} y={hy - 62} width={56} height={60} rx={20} fill="#C98557" />
      <g transform={`rotate(${caida * -7} 0 ${hy - 40})`}>
        <circle cx={-100} cy={hy - 146} r={22} fill="#D99068" /><circle cx={100} cy={hy - 146} r={22} fill="#D99068" />
        <g filter="url(#ajPiel)"><circle cx={0} cy={hy - 150} r={102} fill={piel} /></g>
        <path d={`M-108 ${hy - 132} C-126 ${hy - 290} 126 ${hy - 290} 108 ${hy - 132} C100 ${hy - 200} 40 ${hy - 226} -6 ${hy - 206} C-50 ${hy - 224} -98 ${hy - 196} -108 ${hy - 132} Z`} fill="#3A2418" />
        <circle cx={62} cy={hy - 262} r={44} fill="#3A2418" />
        <Cara t={t} x={0} y={hy - 156} s={0.44} sep={48} boca={feliz > 0.5 ? (feliz > 0.9 ? 'risa' : 'feliz') : 'triste'} mx={mx} my={my} />
        {caida > 0.5 ? <path d={`M-42 ${hy - 132} q14 8 28 0 M14 ${hy - 132} q14 8 28 0`} stroke="#8A5A4A" strokeWidth={4} fill="none" opacity={0.7} /> : null}
      </g>
      <path d={`M104 ${hy + 24} Q${(104 + hd[0]) / 2 + 40} ${(hy + 24 + hd[1]) / 2 + 40} ${hd[0]} ${hd[1]}`} stroke={jersey} strokeWidth={52} fill="none" strokeLinecap="round" />
      <circle cx={hd[0]} cy={hd[1]} r={31} fill={piel} />
    </g>
  );
};

// ───────────────────────── fondos ─────────────────────────
// Cocina de invierno: pared azul petróleo, ventana con atardecer, guirnalda, azulejos y mesa de madera
const BgCocina: React.FC<{t: number; mesa?: number; noche?: number; desliza?: number}> = ({t, mesa = 1300, noche = 0, desliza = 0}) => (
  <g>
    <rect x={-600} y={-400} width={2300} height={2800} fill="url(#ajCocina)" />
    <g transform={`translate(${desliza} 0)`}>
      <g>
        <rect x={40} y={520} width={360} height={480} rx={18} fill="#1A0E10" />
        <rect x={56} y={536} width={328} height={448} rx={10} fill="url(#ajCielo)" />
        <circle cx={250} cy={860} r={70} fill="url(#ajSol)" opacity={1 - noche} />
        <path d="M56 900 Q150 860 240 890 T384 880 L384 984 L56 984 Z" fill="#3A2A4A" opacity={0.8} />
        <rect x={56} y={536} width={328} height={448} fill="#0A1030" opacity={noche * 0.85} />
        {noche > 0.3 ? <g opacity={noche}><circle cx={300} cy={620} r={30} fill="#F2E6A0" /><circle cx={314} cy={610} r={28} fill="#0E1838" /></g> : null}
        <rect x={212} y={536} width={16} height={448} fill="#1A0E10" /><rect x={56} y={752} width={328} height={16} fill="#1A0E10" />
        <path d="M30 990 L410 990 L420 1020 L20 1020 Z" fill="#E8D8B8" />
      </g>
      <path d={`M384 540 L1300 ${1300 + Math.sin(t * 0.5) * 10} L1300 1700 L384 984 Z`} fill="#FFD9A0" opacity={0.08 * (1 - noche)} />
      {Array.from({length: 10}, (_, i) => <circle key={i} cx={480 + rnd(i, 21) * 560 + Math.sin(t * 0.7 + i) * 20} cy={720 + ((rnd(i, 22) * 500 - t * 16) % 500 + 500) % 500} r={3 + rnd(i, 23) * 4} fill="#FFE9B8" opacity={0.35 * (1 - noche)} />)}
      <g>
        {Array.from({length: 7}, (_, i) => <rect key={i} x={560 + i * 76} y={760 - (i % 3) * 18} width={54} height={90 + (i % 3) * 18} rx={14} fill={['#7FA05A', '#D86A3A', '#E8D4A0', '#5A8A6A'][i % 4]} opacity={0.4} filter="url(#b8)" />)}
        <rect x={520} y={850} width={620} height={18} fill="#5A3418" opacity={0.7} />
      </g>
      <path d="M-40 470 Q270 560 540 500 T1120 480" stroke="#2E5A2A" strokeWidth={26} fill="none" />
      {Array.from({length: 12}, (_, i) => { const xx = -10 + i * 98, yy = 470 + Math.sin(i * 1.3) * 30 + 40; return <g key={i}><circle cx={xx} cy={yy} r={22} fill={['#FFD86A', '#FF7A5A', '#9AE0A0', '#FFF2C0'][i % 4]} opacity={0.22 + 0.08 * (1 - noche)} /><circle cx={xx} cy={yy} r={8} fill={['#FFD86A', '#FF7A5A', '#9AE0A0', '#FFF2C0'][i % 4]} /></g>; })}
    </g>
    <g>
      <rect x={-600} y={1000} width={2300} height={mesa - 1000} fill="#2C6C6A" />
      {Array.from({length: 40}, (_, i) => <rect key={i} x={-600 + (i % 20) * 110 + ((Math.floor(i / 20)) % 2) * 55} y={1004 + Math.floor(i / 20) * 110} width={104} height={104} rx={6} fill="#3E8C86" opacity={0.6} />)}
      <rect x={-600} y={1000} width={2300} height={mesa - 1000} fill="#fff" opacity={0.04} />
    </g>
    <rect x={-600} y={mesa} width={2300} height={1200} fill="url(#ajMesaG)" />
    <rect x={-600} y={mesa} width={2300} height={1200} fill="#fff" filter="url(#madera)" opacity={0.55} />
    <rect x={-600} y={mesa - 4} width={2300} height={14} fill="#FFE2B0" opacity={0.5} />
    {noche > 0 ? <rect x={-600} y={-400} width={2300} height={2800} fill="#061032" opacity={noche * 0.45} /> : null}
  </g>
);

// Olivar al atardecer
const BgOlivar: React.FC<{t: number}> = ({t}) => (
  <g>
    <rect x={-600} y={-400} width={2300} height={2800} fill="url(#ajCielo)" />
    <circle cx={760} cy={1060} r={260} fill="url(#ajSol)" />
    {Array.from({length: 4}, (_, i) => <path key={`n${i}`} d={`M${(i * 330 + t * 14) % 1500 - 300} ${560 + i * 70} q60 -30 120 0 q50 -26 100 0 q40 20 -10 22 L${(i * 330 + t * 14) % 1500 - 310} ${582 + i * 70} Z`} fill="#FFB89A" opacity={0.35} />)}
    <path d="M-600 1180 Q-100 1060 300 1130 T1100 1090 T1700 1120 L1700 2400 L-600 2400 Z" fill="#8A5A7A" opacity={0.75} />
    <path d="M-600 1280 Q0 1190 500 1260 T1700 1230 L1700 2400 L-600 2400 Z" fill="#5E5A4A" />
    {Array.from({length: 9}, (_, i) => { const xx = -60 + i * 150, yy = 1250 + (i % 2) * 20; return <g key={i} opacity={0.9}><rect x={xx - 6} y={yy - 10} width={12} height={40} fill="#3A2A20" /><ellipse cx={xx} cy={yy - 30} rx={54} ry={36} fill="#4E5A3A" /><ellipse cx={xx - 14} cy={yy - 40} rx={30} ry={18} fill="#6E7A56" opacity={0.6} /></g>; })}
    <path d="M-600 1420 Q200 1360 1700 1440 L1700 2400 L-600 2400 Z" fill="#4A4430" />
    {Array.from({length: 30}, (_, i) => <path key={`h${i}`} d={`M${rnd(i, 61) * 1100} ${1450 + rnd(i, 62) * 200} q4 -30 ${Math.sin(t * 2 + i) * 8} -50`} stroke="#8A8A4A" strokeWidth={4} fill="none" opacity={0.6} />)}
    {Array.from({length: 12}, (_, i) => <circle key={`m${i}`} cx={rnd(i, 63) * 1080 + Math.sin(t + i) * 20} cy={620 + ((rnd(i, 64) * 900 - t * 20) % 900 + 900) % 900} r={3 + rnd(i, 65) * 3} fill="#FFF0C0" opacity={0.4} />)}
  </g>
);

// Interior del agua marrón: luz ámbar desde la superficie
const BgAmbar: React.FC<{t: number}> = ({t}) => (
  <g>
    <rect x={-600} y={-400} width={2300} height={2800} fill="url(#ajAmbar)" />
    {[0, 1, 2, 3].map((i) => <path key={i} d={`M${100 + i * 260 + Math.sin(t * 0.6 + i) * 20} 380 L${200 + i * 260} 380 L${360 + i * 300} 1700 L${160 + i * 300} 1700 Z`} fill="#FFE2A0" opacity={0.07} />)}
    <path d={`M-100 470 ${Array.from({length: 16}, (_, i) => `Q${-50 + i * 90} ${450 + (i % 2 ? 1 : -1) * 14 * Math.sin(t * 2 + i)} ${-10 + i * 90} 470`).join(' ')}`} stroke="#FFE6B0" strokeWidth={6} fill="none" opacity={0.35} />
    {Array.from({length: 22}, (_, i) => <circle key={i} cx={rnd(i, 71) * 1080 + Math.sin(t * 2 + i) * 14} cy={560 + ((rnd(i, 72) * 1100 - t * (60 + rnd(i, 73) * 80)) % 1100 + 1100) % 1100} r={4 + rnd(i, 74) * 10} fill="none" stroke="#FFE8C0" strokeWidth={3} opacity={0.4} />)}
    {Array.from({length: 16}, (_, i) => <circle key={`p${i}`} cx={rnd(i, 75) * 1080} cy={500 + rnd(i, 76) * 1100 + Math.sin(t + i) * 10} r={2 + rnd(i, 77) * 3} fill="#FFD9A0" opacity={0.3} />)}
    <path d="M-100 1560 Q300 1500 600 1540 T1200 1520 L1200 2000 L-100 2000 Z" fill="#3A1E08" opacity={0.6} />
  </g>
);

// Tabla de cortar vista desde arriba sobre encimera de azulejo azul
const BgTabla: React.FC<{t: number}> = ({t}) => (
  <g>
    <rect x={-600} y={-400} width={2300} height={2800} fill="#123E4E" />
    {Array.from({length: 120}, (_, i) => <rect key={i} x={-200 + (i % 12) * 130} y={-100 + Math.floor(i / 12) * 130} width={122} height={122} rx={8} fill="#1E5A6A" opacity={0.8} />)}
    <path d="M-200 300 L1400 1700" stroke="#FFF6D0" strokeWidth={600} opacity={0.05} />
    <g filter="url(#ajMad)"><rect x={60} y={560} width={960} height={1080} rx={60} fill="url(#ajMesaG)" /></g>
    <rect x={60} y={560} width={960} height={1080} rx={60} fill="#fff" filter="url(#madera)" opacity={0.5} />
    <circle cx={140} cy={640} r={26} fill="#4A2410" opacity={0.6} />
    {Array.from({length: 6}, (_, i) => <path key={i} d={`M${200 + i * 140} 620 l40 ${30 + i * 4}`} stroke="#5A2E10" strokeWidth={3} opacity={0.25} />)}
    {Array.from({length: 8}, (_, i) => <circle key={`m${i}`} cx={rnd(i, 81) * 1080} cy={500 + rnd(i, 82) * 1100 + Math.sin(t + i) * 8} r={3} fill="#FFF2C8" opacity={0.3} />)}
  </g>
);

const Arbol: React.FC<{x: number; y: number; s?: number; t: number; luz?: number}> = ({x, y, s = 1, t, luz = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-24} y={300} width={48} height={90} fill="#5A3418" />
    {[0, 1, 2, 3].map((i) => <path key={i} d={`M0 ${-420 + i * 150} L${150 + i * 50} ${-160 + i * 150} L${-150 - i * 50} ${-160 + i * 150} Z`} fill={i % 2 ? '#1E5A34' : '#2A7044'} />)}
    {Array.from({length: 22}, (_, i) => { const yy = -330 + (i / 22) * 640, w = 40 + (i / 22) * 220, xx = Math.sin(i * 2.3) * w * 0.8; const on = 0.5 + 0.5 * clamp(luz * 2 - (i / 22)); return <g key={i}><circle cx={xx} cy={yy} r={18} fill={['#FFD86A', '#FF6A5A', '#9AE0FF', '#FFF2C0'][i % 4]} opacity={0.25 * on} /><circle cx={xx} cy={yy} r={7 + 2 * on} fill={['#FFD86A', '#FF6A5A', '#9AE0FF', '#FFF2C0'][i % 4]} opacity={0.6 + 0.4 * on} /></g>; })}
    <path d="M0 -470 L12 -440 L44 -438 L18 -418 L28 -386 L0 -406 L-28 -386 L-18 -418 L-44 -438 L-12 -440 Z" fill="#FFD86A" />
    {[0, 1].map((i) => <circle key={`b${i}`} cx={i ? 80 : -60} cy={i ? -60 : 120} r={24} fill={i ? '#D8301E' : '#E8B84A'} />)}
  </g>
);
const Trapo: React.FC<{x: number; y: number; r?: number; s?: number}> = ({x, y, r = 0, s = 1}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <g filter="url(#ajTela)"><path d="M-160 -70 Q0 -96 160 -70 L170 80 Q0 60 -170 84 Z" fill="#F4EEDD" /></g>
    {[-120, -60, 0, 60, 120].map((xx) => <rect key={xx} x={xx - 14} y={-78} width={28} height={156} fill="#C8322A" opacity={0.55} />)}
    {[-40, 20].map((yy) => <rect key={yy} x={-168} y={yy - 14} width={336} height={28} fill="#C8322A" opacity={0.45} />)}
  </g>
);
const Fregadero: React.FC<{x: number; y: number; s?: number; t: number; remolino?: number}> = ({x, y, s = 1, t, remolino = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse rx={210} ry={70} fill="#5E6C74" />
    <ellipse rx={190} ry={58} fill="url(#ajAcero)" />
    <ellipse cy={8} rx={170} ry={46} fill="#2E383E" />
    <ellipse cy={20} rx={30} ry={10} fill="#11181C" />
    {remolino > 0 ? Array.from({length: 3}, (_, i) => <ellipse key={i} cy={20} rx={60 + i * 34} ry={(60 + i * 34) * 0.28} fill="none" stroke="#B4793A" strokeWidth={6} strokeDasharray="40 30" strokeDashoffset={-t * 300 * (i + 1)} opacity={remolino * (0.8 - i * 0.2)} />) : null}
  </g>
);

// Cámara del reel: acerca un 15 % y baja el encuadre para llenar de y 430 a 1560
const Cam: React.FC<{z: number; fx: number; fy: number; rot?: number; k?: number; children: React.ReactNode}> = ({z, fx, fy, rot = 0, k = 1.15, children}) => (
  <CamBase z={z * k} fx={fx} fy={fy - (k - 1) * 400} rot={rot}>{children}</CamBase>
);
// Chorro de agua que cae: tres hebras que ondulan y se abren al final
const Chorro: React.FC<{t: number; de: {x: number; y: number}; a: {x: number; y: number}; w?: number; c?: string; c2?: string}> = ({t, de, a, w = 60, c = '#8A4E1E', c2 = '#D89A54'}) => {
  const q = {x: de.x + (a.x - de.x) * 0.25 + 40, y: de.y + (a.y - de.y) * 0.1};
  return (
    <g>
      {[-1, 0, 1].map((k) => <path key={k} d={`M${de.x + k * w * 0.12} ${de.y} Q${q.x + k * w * 0.25} ${q.y} ${a.x + k * w * 0.5} ${a.y}`} stroke={c} strokeWidth={w * (k ? 0.45 : 0.7)} fill="none" strokeLinecap="round" opacity={k ? 0.7 : 0.9} />)}
      {[-1, 1].map((k) => <path key={`l${k}`} d={`M${de.x + k * w * 0.1} ${de.y} Q${q.x + k * w * 0.2} ${q.y} ${a.x + k * w * 0.35} ${a.y}`} stroke={c2} strokeWidth={w * 0.12} fill="none" strokeDasharray="34 26" strokeDashoffset={-t * 520 + k * 20} strokeLinecap="round" opacity={0.85} />)}
      {Array.from({length: 7}, (_, i) => { const u = (t * 2 + i / 7) % 1; const x = (1 - u) * (1 - u) * de.x + 2 * (1 - u) * u * q.x + u * u * a.x + Math.sin(i * 3) * w * 0.6, y = (1 - u) * (1 - u) * de.y + 2 * (1 - u) * u * q.y + u * u * a.y; return <circle key={i} cx={x} cy={y} r={w * 0.1} fill={c2} opacity={0.8} />; })}
    </g>
  );
};

// ───────────────────────── escenas ─────────────────────────
// e0 · «Tu aceituna aliñada sabe rica gracias al agua que alguien tiró.»
const EscGancho: React.FC<E> = ({t, d, c}) => {
  const tAli = c('aliñada'), tRica = c('rica'), tAgua = c('agua'), tTiro = c('tiró');
  const corte = tAgua - 0.16, B = t >= corte;
  const vuelca = easeOut(prog(t, tTiro - 0.14, tTiro + 0.22));
  const ang = lerp(lerp(2, 10, ease(prog(t, 0, corte))), 58, vuelca);
  const S = 1.35, CX = 500, CY = 950;
  const px = CX + 170 * S, py = CY + 230 * S, a = ang * Math.PI / 180;
  const cx2 = px + (CX - px) * Math.cos(a) - (CY - py) * Math.sin(a), cy2 = py + (CX - px) * Math.sin(a) + (CY - py) * Math.cos(a);
  const lip = {x: cx2 + 134 * S * Math.cos(a) + 262 * S * Math.sin(a), y: cy2 + 134 * S * Math.sin(a) - 262 * S * Math.cos(a)};
  const sink = {x: 990, y: 1390};
  const chorro = clamp(vuelca * 1.4 - 0.2);
  const z = B ? lerp(1.42, 1.5, prog(t, corte, d)) : lerp(1.0, 1.07, prog(t, 0, corte));
  const fx = B ? 800 : 540, fy = B ? 1150 : 990;
  const risa = t > tRica && t < tTiro - 0.1;
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={z} fx={fx} fy={fy} k={B ? 1 : 1.15}>
        <BgCocina t={t} mesa={1280} />
        <g filter="url(#ajMetal)"><path d="M70 640 Q70 560 160 560 Q250 560 250 650 L250 700" stroke="url(#ajAcero)" strokeWidth={34} fill="none" strokeLinecap="round" /><rect x={40} y={600} width={60} height={120} rx={14} fill="#8E9CA2" /></g>
        {Array.from({length: 3}, (_, i) => { const q = (t * 1.3 + i / 3) % 1; return <path key={i} d={GOTA} transform={`translate(250 ${720 + q * 540}) scale(0.16)`} fill="#BDEBF2" opacity={0.8 * (1 - q * 0.6)} />; })}
        <Fregadero x={sink.x} y={sink.y} t={t} remolino={chorro} />
        <Sombra x={CX + 40} y={CY + 236 * S} rx={260} o={1 - vuelca * 0.6} />
        <Frasco id="g0" t={t} x={cx2} y={cy2} s={S} r={ang} agua="url(#ajAguaM)" nivel={lerp(0.8, 0.42, prog(t, tTiro, d))}
          fuera={<Mano x={-188} y={-10} r={200} s={0.78} manga="#B8322A" />}>
          <Relleno t={t} boca={vuelca > 0.2 ? 'o' : risa ? 'risa' : 'feliz'} mx={vuelca > 0.2 ? 1 : 0.4} my={vuelca > 0.2 ? -0.6 : 0} />
        </Frasco>
        {!B ? Array.from({length: 3}, (_, i) => { const q = (t * 1.6 + i / 3) % 1; return <path key={i} d={GOTA} transform={`translate(${lip.x + 10} ${lip.y + q * (1290 - lip.y)}) scale(0.22)`} fill="#9A5A26" opacity={1 - q * 0.5} />; }) : null}
        {chorro > 0 ? (
          <g opacity={chorro}>
            <Chorro t={t} de={lip} a={{x: sink.x - 20, y: sink.y}} w={80} />
            {Array.from({length: 9}, (_, i) => { const q = (t * 2.2 + i / 9) % 1, an = -Math.PI * (0.15 + rnd(i, 7) * 0.7); return <circle key={i} cx={sink.x - 20 + Math.cos(an) * q * 160} cy={sink.y + Math.sin(an) * q * 120 + q * q * 90} r={10 * (1 - q) + 3} fill="#B4793A" />; })}
            <Vaho t={t} x={sink.x - 20} y={sink.y - 40} w={200} n={7} alto={380} o={0.55} />
          </g>
        ) : null}
        <Trapo x={150} y={1470} r={-6} />
        <g transform={`translate(400 1440) scale(${back(prog(t, tAli - 0.1, tAli + 0.2))}) translate(-400 -1440)`}><Ajo x={400} y={1440} s={1.1} r={-12} t={t} cara boca={risa ? 'risa' : vuelca > 0.2 ? 'o' : 'feliz'} /></g>
        <Tomillo x={560 + 30 * (1 - back(prog(t, tAli, tAli + 0.3)))} y={1460} s={1.2} r={70} />
        <Pimiento x={700} y={1500} s={1.2} r={-10} />
        {risa ? [0, 1, 2].map((i) => <Destello key={i} x={[300, 720, 520][i]} y={[720, 760, 620][i]} k={prog(t, tRica + i * 0.12, tRica + 0.5 + i * 0.12)} s={0.8} />) : null}
      </Cam>
      <Vin />
    </g>
  );
};

// e1 · «Y verás para qué sirve un huevo en el frasco.»
const EscHuevo: React.FC<E> = ({t, d, c}) => {
  const tHue = c('huevo'), tFra = c('frasco');
  const entra = back(prog(t, 0, 0.28));
  const S = 1.3, JX = 540 + (1 - entra) * 900, JY = 1070;
  const cae = easeIn(prog(t, tHue - 0.22, tHue + 0.04));
  const flota = golpe(t, tHue + 0.04, 0.6);
  const ey = t < tHue - 0.22 ? 470 : lerp(470, 900, cae) + Math.sin((t - tHue) * 14) * 26 * flota + Math.sin(t * 2.4) * 4;
  const visto = t > tHue - 0.22;
  const local = (wx: number, wy: number) => ({x: (wx - JX) / S, y: (wy - JY) / S});
  const eL = local(540, ey);
  const tras = t > tHue + 0.04;
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={lerp(1.0, 1.08, prog(t, 0, d))} fx={540} fy={1000}>
        <BgCocina t={t} mesa={1300} desliza={(1 - entra) * 120} />
        <Salero x={150} y={1320} s={0.85} r={-6} />
        <Sombra x={JX} y={JY + 300} rx={240} />
        <Frasco id="h1" t={t} x={JX} y={JY} s={S} nivel={0.74} velo
          fuera={visto ? <Huevo t={t} x={eL.x} y={eL.y} s={0.38} r={Math.sin(t * 3) * 6} boca={tras ? 'feliz' : 'o'} cejas={t > tFra ? 0.5 + 0.5 * Math.sin(t * 22) : 0} my={tras ? 0.5 : 1} bi={tras ? [-120, -20] : [-130, -80]} bd={tras ? [120, -20] : [130, -80]} /> : null}>
          <Relleno t={t} my={-1} mx={0} boca={tras ? 'risa' : 'o'} />
        </Frasco>
        {tras ? Array.from({length: 10}, (_, i) => { const q = prog(t, tHue + 0.04, tHue + 0.6), an = -Math.PI * (0.1 + (i / 9) * 0.8); return q < 1 ? <circle key={i} cx={540 + Math.cos(an) * q * 220} cy={930 + Math.sin(an) * q * 160 + q * q * 160} r={12 * (1 - q) + 2} fill="#CFF3F6" /> : null; }) : null}
        {tras ? <ellipse cx={540} cy={936} rx={60 + prog(t, tHue, tHue + 0.6) * 140} ry={14 + prog(t, tHue, tHue + 0.6) * 20} fill="none" stroke="#fff" strokeWidth={5} opacity={1 - prog(t, tHue, tHue + 0.6)} /> : null}
        <Pregunta x={760} y={640} k={prog(t, tFra - 0.1, tFra + 0.15)} r={10} />
        <Ajo x={880} y={1440} s={1.1} r={14} t={t} cara boca={tras ? 'risa' : 'o'} />
        <Tomillo x={990} y={1420} s={1.2} r={-30} />
        <Trapo x={300} y={1500} r={4} s={0.9} />
        {visto && !tras ? <ellipse cx={540} cy={938} rx={70 * cae} ry={14 * cae} fill="#0A2A36" opacity={0.25} /> : null}
      </Cam>
      <Vin />
    </g>
  );
};

// e2 · «Del árbol, la aceituna amarga muchísimo. ¿Cómo se arregla?»
const HOJA = 'M0 0 C24 -14 84 -14 130 0 C84 14 24 14 0 0 Z';
const Rama: React.FC<{t: number}> = ({t}) => {
  const pts = Array.from({length: 18}, (_, i) => { const u = i / 17; return {x: -60 + u * 1200, y: 780 - Math.sin(u * 3.1) * 70 + u * -60, a: (i % 2 ? -1 : 1) * (40 + rnd(i, 9) * 40) + Math.sin(t * 1.4 + i) * 5}; });
  return (
    <g>
      <g filter="url(#ajMad)">
        <path d="M-60 790 C300 680 720 830 1160 690" stroke="#5A4230" strokeWidth={34} fill="none" strokeLinecap="round" />
        <path d="M300 760 Q260 900 150 1020" stroke="#5A4230" strokeWidth={16} fill="none" strokeLinecap="round" />
        <path d="M820 760 Q900 900 960 1040" stroke="#5A4230" strokeWidth={16} fill="none" strokeLinecap="round" />
      </g>
      <g filter="url(#vHoja)">{pts.map((p, i) => <g key={i} transform={`translate(${p.x} ${p.y}) rotate(${p.a})`}><path d={HOJA} fill={i % 3 ? '#5E7A4A' : '#AEBDA0'} /><path d="M4 0 L120 0" stroke="#C8D4BC" strokeWidth={2} opacity={0.6} /></g>)}</g>
    </g>
  );
};
const EscAmarga: React.FC<E> = ({t, d, c}) => {
  const tArb = c('árbol'), tAma = c('amarga'), tMuc = c('muchísimo'), tCom = c('Cómo');
  const B = t >= tCom - 0.08;
  const am = ease(prog(t, tAma - 0.1, tAma + 0.2));
  const tiembla = am * Math.sin(t * 48) * (B ? 2 : 5);
  const tapa = ease(prog(t, tAma + 0.1, tAma + 0.35));
  const z = B ? lerp(1.7, 1.8, prog(t, tCom, d)) : lerp(1.0, 1.1, prog(t, 0, tCom));
  const otras: [number, number, number, number][] = [[230, 1010, 0.78, 760], [860, 990, 0.82, 772], [150, 1180, 0.66, 1020], [960, 1200, 0.68, 1040]];
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={z} fx={540} fy={B ? 1050 : 1000} k={1}>
        <BgOlivar t={t} />
        <Rama t={t} />
        {otras.map(([x, y, s, ty], i) => (
          <g key={i} transform={`rotate(${Math.sin(t * 1.6 + i) * 3} ${x} ${ty})`}>
            <line x1={x} y1={ty} x2={x} y2={y - 128 * s} stroke="#5A4230" strokeWidth={6} />
            <Aceituna t={t + i} x={x} y={y} s={s} r={Math.sin(t * 2 + i) * 3} boca={tapa > 0.5 ? 'o' : 'feliz'} mx={x < 540 ? 1 : -1} my={0.3} bi={tapa > 0 ? [lerp(-130, -26, tapa), lerp(60, 36, tapa)] : undefined} bd={tapa > 0 ? [lerp(130, 26, tapa), lerp(60, 36, tapa)] : undefined} amarga={am * 0.3} />
          </g>
        ))}
        <g transform={`rotate(${tiembla + Math.sin(t * 1.3) * 2} 540 790)`}>
          <line x1={540} y1={790} x2={540} y2={905} stroke="#5A4230" strokeWidth={9} />
          <ellipse cx={540} cy={1100} rx={260} ry={300} fill="url(#ajHalo)" opacity={0.6} />
          <Aceituna t={t} x={540} y={1100} s={1.52} sq={golpe(t, tAma, 0.3)} amarga={am} asco={B ? 0.3 : am} boca={B ? 'o' : am > 0.5 ? 'triste' : 'feliz'} mx={B ? 0 : lerp(0.2, 0, am)} my={B ? -0.6 : 0.2} bi={B ? [-150, -30] : undefined} bd={B ? [150, -30] : undefined} />
        </g>
        {t > tMuc - 0.1 && !B ? Array.from({length: 8}, (_, i) => { const an = (i / 8) * Math.PI * 2, q = prog(t, tMuc - 0.1 + i * 0.03, tMuc + 0.5 + i * 0.03); return <path key={i} d={`M${540 + Math.cos(an) * (190 + q * 120)} ${1090 + Math.sin(an) * (220 + q * 120)} q12 -12 0 -24 q-12 -12 0 -24`} transform={`rotate(${an * 57.3 + 90} ${540 + Math.cos(an) * (190 + q * 120)} ${1090 + Math.sin(an) * (220 + q * 120)})`} stroke="#D8D84A" strokeWidth={8} fill="none" strokeLinecap="round" opacity={(1 - q) * 0.9} />; }) : null}
        {!B && am > 0 ? (
          <g transform={`translate(${540 + Math.sin(t * 60) * 8 * am} 1500) scale(${back(prog(t, tAma, tAma + 0.25))}) rotate(${Math.sin(t * 40) * 3})`}>
            <rect x={-230} y={-66} width={460} height={124} rx={30} fill="#2E3A0A" />
            <Txt x={0} y={32} s={92} c="#E8E45A">AMARGO</Txt>
          </g>
        ) : null}
        {!B ? <g transform={`translate(0 ${(1 - easeOut(prog(t, tArb - 0.1, tArb + 0.3))) * 200})`} opacity={prog(t, tArb - 0.1, tArb + 0.2)}><Rot x={820} y={1330} ax={700} ay={1150} k={prog(t, tArb, tArb + 0.3) * (1 - prog(t, tAma - 0.1, tAma))}>del árbol</Rot></g> : null}
        {B ? [[360, 880, -14], [730, 860, 12], [560, 760, 0]].map(([x, y, r], i) => <Pregunta key={i} x={x} y={y} r={r} s={0.55} k={prog(t, tCom - 0.05 + i * 0.12, tCom + 0.2 + i * 0.12)} />) : null}
      </Cam>
      <Vin />
    </g>
  );
};

// e3 · «Primero, ¡golpe! Se parte para que el amargo tenga salida.»
const Carne: React.FC<{t: number; abre: number}> = ({t, abre}) => (
  <g>
    <rect x={-400} y={-400} width={1900} height={2800} fill="url(#ajCarG)" />
    <g filter="url(#ajCar)">
      {Array.from({length: 70}, (_, i) => { const col = i % 7, fila = Math.floor(i / 7); const x = -40 + col * 180 + (fila % 2) * 90, y = 480 + fila * 130; return <ellipse key={i} cx={x} cy={y} rx={78} ry={56} fill={(col + fila) % 3 ? '#E2E59A' : '#D6DA84'} />; })}
    </g>
    <path d="M-200 1700 C40 1500 120 1100 -60 760 L-200 760 Z" fill="#7A5A34" />
    <path d="M-200 1700 C30 1500 100 1100 -70 760" stroke="#5A3E20" strokeWidth={16} fill="none" />
    <path d="M500 380 C720 420 980 560 1200 820 L1200 380 Z" fill="#4A6214" />
    <path d="M500 380 C720 420 980 560 1200 820" stroke="#98B03A" strokeWidth={14} fill="none" />
    <path d={`M${870 + abre * 10} 520 L${780} 700 L${860} 860 L${700} 1060 L${770} 1240 L${600} 1460 L${560} 1700`} stroke="#22300A" strokeWidth={30 + abre * 50} fill="none" strokeLinejoin="round" strokeLinecap="round" />
    <path d="M870 520 L780 700 L860 860 L700 1060 L770 1240 L600 1460 L560 1700" stroke="#FFF6C8" strokeWidth={6 + abre * 6} fill="none" strokeLinejoin="round" opacity={0.5 + 0.2 * Math.sin(t * 3)} />
  </g>
);
const EscGolpe: React.FC<E> = ({t, d, c}) => {
  const tGol = c('golpe'), tPar = c('parte'), tAmg = c('amargo'), tSal = c('salida');
  const B = t >= tPar - 0.06;
  const sube = ease(prog(t, 0, tGol - 0.1)), baja = easeIn(prog(t, tGol - 0.1, tGol));
  const ang = t < tGol ? lerp(lerp(-5, 28, sube), -26, baja) : lerp(-26, -12, easeOut(prog(t, tGol, tGol + 0.4)));
  const sh = golpe(t, tGol, 0.35) * Math.sin(t * 80) * 16;
  const grieta = easeOut(prog(t, tGol, tGol + 0.2));
  const asoma = (i: number) => easeOut(prog(t, tSal - 0.5 + i * 0.07, tSal - 0.1 + i * 0.07));
  if (B) {
    const zB = lerp(1.12, 1.0, ease(prog(t, tPar, d)));
    const gotas: [number, number, number, number][] = [[620, 1180, 840, 760], [470, 1000, 900, 840], [380, 1360, 760, 720], [640, 1520, 820, 900], [280, 1150, 950, 780], [520, 1260, 700, 980]];
    return (
      <g>
        <LuzDefs /><MisDefs />
        <Cam z={zB} fx={600} fy={1020} k={1}>
          <Carne t={t} abre={prog(t, tPar - 0.06, tPar + 0.3)} />
          <path d="M870 520 L1000 400" stroke="#FFF6C8" strokeWidth={60} opacity={0.12} strokeLinecap="round" />
          {gotas.map(([x0, y0, x1, y1], i) => { const k = asoma(i); const x = lerp(x0, x1, k) + Math.sin(t * 5 + i) * 8, y = lerp(y0, y1, k) + Math.cos(t * 4 + i) * 6; return <Gotita key={i} t={t + i * 0.3} x={x} y={y} s={1.15} r={Math.sin(t * 3 + i) * 10} boca={k > 0.8 ? 'risa' : 'feliz'} mx={0.7} my={-0.7} saluda={t > tSal ? prog(t, tSal, tSal + 0.15) : 0} />; })}
          <Rot x={300} y={1440} ax={lerp(380, 760, asoma(2))} ay={lerp(1400, 760, asoma(2))} k={prog(t, tAmg - 0.1, tAmg + 0.2)}>amargo</Rot>
          <Rot x={820} y={600} ax={860} ay={540} k={prog(t, tPar + 0.2, tPar + 0.5)}>salida</Rot>
        </Cam>
        <Vin />
      </g>
    );
  }
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={lerp(1.0, 1.06, prog(t, 0, tPar))} fx={540 + sh} fy={1060}>
        <BgTabla t={t} />
        <g>
          <ellipse cx={210} cy={1360} rx={170} ry={150} fill="#E8DCC4" />
          <ellipse cx={210} cy={1360} rx={140} ry={120} fill="#C9B89A" />
          {[[-50, -30], [40, -40], [0, 30], [-60, 50], [60, 40]].map(([dx, dy], i) => <Aceituna key={i} t={t + i} x={210 + dx} y={1360 + dy} s={0.36} r={i * 40} filtro={false} cara={i === 2} boca={t > tGol ? 'o' : 'feliz'} mx={1} my={-0.6} />)}
        </g>
        <Ajo x={180} y={760} s={1.1} r={-20} />
        <Tomillo x={900} y={1450} s={1.4} r={-60} />
        <Aceituna t={t + 2} x={880} y={720} s={0.55} r={20} boca={t > tGol ? 'o' : 'feliz'} mx={-1} my={0.8} bi={t > tGol ? [-30, 40] : undefined} bd={t > tGol ? [30, 40] : undefined} />
        <Sombra x={560} y={1290} rx={190} />
        <Aceituna t={t} x={540} y={1080} s={1.5} sq={golpe(t, tGol, 0.4) * 1.4} grieta={grieta} boca={t > tGol ? 'o' : 'feliz'} mx={t < tGol ? 0.6 : 0} my={t < tGol ? -0.8 : 0} r={t > tGol ? Math.sin(t * 8) * 6 : 0} />
        <Estrellas x={540} y={860} t={t} k={prog(t, tGol, tGol + 0.1)} r={150} />
        <g transform={`translate(900 1500) rotate(${ang})`}><Mazo x={0} y={-590} s={0.85} /></g>
        <Destello x={640} y={930} k={prog(t, tGol, tGol + 0.4)} s={1.6} />
      </Cam>
      <rect x={0} y={0} width={1080} height={1920} fill="#FFFFFF" opacity={golpe(t, tGol, 0.18) * 0.7} />
      <Vin />
    </g>
  );
};

// e4 · «Al frasco con agua: en un día se pone marrón.»
const EscFrasco: React.FC<E> = ({t, d, c}) => {
  const tFra = c('frasco'), tDia = c('día'), tMar = c('marrón');
  const S = 1.32, JX = 560, JY = 1110;
  const P: [number, number, number][] = [[-90, 160, -20], [20, 170, 10], [110, 150, 30], [-60, 60, 15], [60, 70, -25], [-110, -30, 40]];
  const noche = ease(prog(t, tDia - 0.2, tMar + 0.15));
  const marron = ease(prog(t, tDia - 0.15, tMar + 0.12));
  const humo = prog(t, tDia - 0.45, tDia - 0.1);
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={lerp(1.0, 1.1, ease(prog(t, 0, d)))} fx={540} fy={1040}>
        <BgCocina t={t} mesa={1300} noche={noche} />
        <Reloj x={900} y={720} s={0.95} h={lerp(9, 21, ease(prog(t, tDia - 0.35, tMar + 0.05)))} noche={noche} />
        <Sombra x={JX} y={JY + 300} rx={240} />
        <Frasco id="f4" t={t} x={JX} y={JY} s={S} nivel={0.78} marron={marron} velo
          fuera={<g>
            {P.map(([x, y, r], i) => { const t0 = tFra - 0.08 + i * 0.13, q = easeIn(prog(t, t0, t0 + 0.28)); if (t < t0) return null; const yy = lerp(-320, y, q) + (q >= 1 ? Math.sin(t * 2 + i) * 4 : 0); return <Aceituna key={i} t={t + i * 0.4} x={lerp(x * 0.4, x, q)} y={yy} s={0.44} r={r + (1 - q) * 120} grieta={1} filtro={false} boca={q < 1 ? 'o' : marron > 0.5 ? 'risa' : 'feliz'} mx={0} my={-0.5} />; })}
            {humo > 0 ? P.map(([x, y], i) => <path key={`h${i}`} d={`M${x + 30} ${y - 20} q24 -40 0 -80 q-24 -40 0 -80 q24 -40 0 -80`} stroke="#7A4418" strokeWidth={12} fill="none" strokeLinecap="round" opacity={humo * 0.7 * (1 - marron * 0.6)} strokeDasharray="60 30" strokeDashoffset={-t * 120} />) : null}
            {Array.from({length: 14}, (_, i) => { const q = (t * 0.9 + rnd(i, 3)) % 1; return t > tFra ? <circle key={`b${i}`} cx={(rnd(i, 4) - 0.5) * 280 + Math.sin(t * 4 + i) * 8} cy={200 - q * 320} r={5 + rnd(i, 5) * 9} fill="none" stroke="#fff" strokeWidth={3} opacity={0.6 * (1 - q)} /> : null; })}
          </g>} />
        <g>
          <ellipse cx={170} cy={1440} rx={150} ry={50} fill="url(#ajPlato)" />
          <Aceituna t={t + 3} x={130} y={1400} s={0.42} r={-15} grieta={1} boca={marron > 0.5 ? 'o' : 'feliz'} mx={1} my={-0.4} />
          <Aceituna t={t + 4} x={225} y={1410} s={0.4} r={18} grieta={1} boca={marron > 0.5 ? 'o' : 'feliz'} mx={1} my={-0.5} />
        </g>
        <Ajo x={900} y={1450} s={1.1} r={10} t={t} cara boca={marron > 0.5 ? 'o' : 'feliz'} />
        {[0, 1, 2].map((i) => { const q = prog(t, tFra - 0.08 + i * 0.13 + 0.28, tFra + i * 0.13 + 0.6); return q > 0 && q < 1 ? <ellipse key={`s${i}`} cx={JX + [-60, 30, 120][i] * 0.6} cy={JY - 126 * S} rx={40 + q * 90} ry={10 + q * 12} fill="none" stroke="#fff" strokeWidth={5} opacity={1 - q} /> : null; })}
      </Cam>
      <Vin />
    </g>
  );
};

// e5 · «Ese marrón es el amargo escapando.»
const EscEscapa: React.FC<E> = ({t, d, c}) => {
  const tMar = c('marrón'), tAmg = c('amargo'), tEsc = c('escapando');
  const acel = easeIn(prog(t, tEsc - 0.1, tEsc + 0.35));
  const para = prog(t, d - 0.5, d - 0.3);
  const GR: H[] = [[58, -104], [38, -64], [66, -26], [40, 14], [66, 52], [46, 98], [50, -84], [52, 30]];
  const OX = 500, OY = 1220, OS = 2.0;
  const gotas = GR.map(([gx, gy], i) => {
    const x0 = OX + gx * OS, y0 = OY + gy * OS, t0 = -0.3 + i * 0.12, v = Math.max(0, t - t0);
    const sube = v * 140 + acel * 700 * (0.7 + rnd(i, 3) * 0.6);
    const yStop = 600 + (i % 3) * 90 + rnd(i, 4) * 40;
    const y = Math.max(yStop, y0 - sube), x = lerp(x0, 180 + i * 105, clamp((y0 - y) / (y0 - yStop))) + Math.sin(t * 4 + i) * 10;
    return {x, y, i};
  });
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={lerp(1.08, 1.0, ease(prog(t, 0, d)))} fx={540} fy={1060} k={1}>
        <BgAmbar t={t} />
        {Array.from({length: 4}, (_, i) => <path key={i} d={`M${OX + 100 + i * 20} ${OY - 60 - i * 30} q30 -60 0 -120 q-30 -60 0 -120 q30 -60 0 -120`} stroke="#7A4418" strokeWidth={22 - i * 3} fill="none" strokeLinecap="round" opacity={0.45} strokeDasharray="70 40" strokeDashoffset={-t * (160 + acel * 400)} />)}
        <ellipse cx={OX} cy={OY} rx={330} ry={380} fill="url(#ajHalo)" opacity={0.5} />
        <Aceituna t={t} x={OX} y={OY} s={OS} r={-8 + Math.sin(t * 1.5) * 2} grieta={1} boca={t > tEsc ? 'risa' : 'feliz'} mx={0.3} my={-1} rubor={prog(t, tEsc, tEsc + 0.3)} />
        {[0, 1, 2, 3].map((i) => <Aceituna key={`f${i}`} t={t + i} x={[110, 960, 140, 980][i]} y={[1500, 1480, 900, 960][i]} s={0.55} r={i * 30} grieta={1} boca={t > tEsc ? 'risa' : 'feliz'} my={-1} filtro={false} />)}
        {gotas.map(({x, y, i}) => <Gotita key={i} t={t + i * 0.2} x={x} y={y} s={0.95} r={para > 0 ? 0 : Math.sin(t * 6 + i) * 14} boca={para > 0 ? 'o' : 'risa'} mx={para > 0 ? (i % 2 ? -1 : 1) : 0} my={para > 0 ? 0 : -1} saluda={para > 0 ? 0 : 0.6} />)}
        {acel > 0 && para <= 0 ? gotas.map(({x, y, i}) => <path key={`v${i}`} d={`M${x} ${y + 70} l0 ${60 + acel * 80}`} stroke="#FFE6B0" strokeWidth={6} opacity={0.5} strokeLinecap="round" />) : null}
        <Pregunta x={540} y={lerp(530, 600, easeOut(prog(t, d - 0.45, d - 0.25)))} k={prog(t, d - 0.45, d - 0.3)} s={1.2} />
        <Rot x={250} y={800} ax={gotas[0].x} ay={gotas[0].y + 40} k={prog(t, tAmg - 0.1, tAmg + 0.2) * (1 - para)}>amargo</Rot>
        <Rot x={810} y={1500} ax={gotas[5].x} ay={gotas[5].y + 40} k={prog(t, tMar, tMar + 0.25) * (1 - para)}>oleuropeína</Rot>
      </Cam>
      <Vin />
    </g>
  );
};

// e6 · «Se tira, se rellena, y así una semana o más.»
const Calendario: React.FC<{t: number; x: number; y: number; s?: number; t0: number; paso?: number; n?: number}> = ({t, x, y, s = 1, t0, paso = 0.09, n = 7}) => {
  const arr = Array.from({length: n}, (_, i) => prog(t, t0 + i * paso, t0 + i * paso + 0.4));
  const hechas = arr.filter((q) => q > 0).length;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <Sombra x={0} y={310} rx={280} />
      <g filter="url(#ajMad)"><rect x={-270} y={-290} width={540} height={590} rx={30} fill="#C8322A" /></g>
      <rect x={-240} y={-200} width={480} height={470} rx={18} fill="#FFF8EC" />
      <Txt x={0} y={-130} s={52} c="#C8322A">DÍA</Txt>
      <Txt x={0} y={150} s={230} c="#2A1710">{String(Math.min(n, hechas) + 1)}</Txt>
      {[-150, -50, 50, 150].map((xx) => <rect key={xx} x={xx - 10} y={-320} width={20} height={70} rx={10} fill="#8E9CA2" />)}
      {arr.map((q, i) => q > 0 && q < 1 ? (
        <g key={i} transform={`translate(${q * 760} ${q * 260}) rotate(${q * 70})`} opacity={1 - q * 0.6}>
          <rect x={-240} y={-200} width={480} height={470} rx={18} fill="#FFFDF6" stroke="#E8D8C0" strokeWidth={4} />
          <Txt x={0} y={-130} s={52} c="#C8322A">DÍA</Txt>
          <Txt x={0} y={150} s={230} c="#2A1710">{String(i + 1)}</Txt>
        </g>
      ) : null)}
    </g>
  );
};
const EscCambia: React.FC<E> = ({t, d, c}) => {
  const tTir = c('tira'), tRel = c('rellena'), tAsi = c('así'), tSem = c('semana'), tMas = c('más');
  const B = t >= tAsi - 0.06;
  if (B) {
    const avance = ease(prog(t, tSem - 0.35, tSem + 0.5));
    return (
      <g>
        <LuzDefs /><MisDefs />
        <Cam z={lerp(1.04, 1.0, prog(t, tAsi, d))} fx={540} fy={1000}>
          <BgCocina t={t} mesa={1250} />
          <Calendario t={t} x={500} y={900} s={0.95} t0={tSem - 0.35} />
          {[0, 1, 2].map((i) => <g key={i}><Sombra x={220 + i * 320} y={1395} rx={110} /><Frasco id={`c6${i}`} t={t} x={220 + i * 320} y={1295} s={0.42} marron={lerp([1, 0.55, 0.15][i], [0.35, 0.1, 0][i], avance)} nivel={0.8}><Relleno t={t + i} n={5} caras={2} boca={avance > 0.5 ? 'risa' : 'feliz'} amarga={lerp(0.6 - i * 0.3, 0, avance)} /></Frasco></g>)}
          {t > tMas - 0.1 ? <g transform={`translate(840 690) scale(${back(prog(t, tMas - 0.1, tMas + 0.15))})`}><circle r={70} fill="#7FBF4A" /><Txt x={0} y={34} s={100} c="#fff">+</Txt></g> : null}
          <Fuente x={540} y={1460} texto="UC ANR (UC Davis)" k={prog(t, tSem - 0.1, tSem + 0.2)} />
        </Cam>
        <Vin />
      </g>
    );
  }
  const S = 0.62;
  const vuelca = easeOut(prog(t, tTir - 0.12, tTir + 0.25));
  const ang = 62 * vuelca, a = ang * Math.PI / 180;
  const CX = 230, CY = 1250 - 230 * S, px = CX + 170 * S, py = CY + 230 * S;
  const cx2 = px + (CX - px) * Math.cos(a) - (CY - py) * Math.sin(a), cy2 = py + (CX - px) * Math.sin(a) + (CY - py) * Math.cos(a);
  const lip = {x: cx2 + 134 * S * Math.cos(a) + 262 * S * Math.sin(a), y: cy2 + 134 * S * Math.sin(a) - 262 * S * Math.cos(a)};
  const llena = ease(prog(t, tRel - 0.05, tAsi));
  const grifo = prog(t, tRel - 0.1, tRel + 0.05);
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={lerp(1.0, 1.06, prog(t, 0, tAsi))} fx={540} fy={1020}>
        <BgCocina t={t} mesa={1250} />
        <g filter="url(#ajMetal)"><path d="M560 600 L560 700 Q560 760 620 760 L640 760" stroke="url(#ajAcero)" strokeWidth={0} fill="none" /><rect x={530} y={560} width={60} height={110} rx={12} fill="#8E9CA2" /><path d="M560 640 Q560 560 640 560 Q720 560 720 640 L720 760" stroke="#B4C2C8" strokeWidth={40} fill="none" strokeLinecap="round" /></g>
        <path d="M410 1250 L870 1250 L840 1330 L440 1330 Z" fill="#1E282C" />
        <Frasco id="c6b" t={t} x={720} y={1180} s={S} nivel={lerp(0.25, 0.86, llena)} marron={lerp(0.6, 0.15, llena)}>
          <Relleno t={t} n={6} caras={4} boca={llena > 0.5 ? 'risa' : 'o'} my={-1} />
        </Frasco>
        {grifo > 0 ? <rect x={710} y={770} width={22 * grifo} height={410 * grifo} rx={10} fill="#BDEBF2" opacity={0.85} /> : null}
        {grifo > 0 ? <path d={`M716 800 L716 ${800 + 360 * grifo}`} stroke="#fff" strokeWidth={4} strokeDasharray="20 24" strokeDashoffset={-t * 500} opacity={0.8} /> : null}
        <path d="M400 1320 L880 1320 L880 1350 L400 1350 Z" fill="#7A4420" />
        <Sombra x={CX} y={1252} rx={140} o={1 - vuelca} />
        <Frasco id="c6a" t={t} x={cx2} y={cy2} s={S} r={ang} marron={1} nivel={lerp(0.8, 0.4, prog(t, tTir, tAsi))} fuera={<Mano x={-196} y={-20} r={192} s={1.2} manga="#2F6E8A" />}>
          <Relleno t={t} n={6} caras={4} boca={vuelca > 0.3 ? 'o' : 'feliz'} mx={1} />
        </Frasco>
        {vuelca > 0.3 ? <Chorro t={t} de={lip} a={{x: 520, y: 1290}} w={44} /> : null}
        <Sombra x={960} y={1252} rx={120} />
        <Frasco id="c6c" t={t} x={960} y={1250 - 230 * S} s={S} marron={0.12}>
          <Relleno t={t + 2} n={6} caras={4} boca="risa" mx={-1} />
        </Frasco>
        <Ajo x={120} y={1440} s={1.1} r={-14} t={t} cara boca={vuelca > 0.3 ? 'o' : 'feliz'} />
        <Trapo x={760} y={1480} r={3} s={1.1} />
        <Rot x={280} y={1520} ax={480} ay={1300} k={prog(t, tTir + 0.15, tTir + 0.4)}>se tira</Rot>
      </Cam>
      <Vin />
    </g>
  );
};

// e7 · «Cuando ya no amarga, entra el huevo. ¿Para qué?»
const Tenedor: React.FC<{x: number; y: number; r?: number; s?: number}> = ({x, y, r = 0, s = 1}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} filter="url(#ajMetal)">
    <rect x={-12} y={0} width={24} height={300} rx={10} fill="#B4C2C8" />
    <path d="M-34 0 L34 0 L34 -30 Q34 -40 24 -40 L-24 -40 Q-34 -40 -34 -30 Z" fill="#B4C2C8" />
    {[-30, -10, 10, 30].map((xx) => <rect key={xx} x={xx - 4} y={-130} width={8} height={100} rx={4} fill="#B4C2C8" />)}
  </g>
);
const EscNoAmarga: React.FC<E> = ({t, d, c}) => {
  const tNo = c('no'), tAma = c('amarga'), tEnt = c('entra'), tHue = c('huevo'), tPar = c('Para');
  const B = t >= tEnt - 0.06;
  if (!B) {
    const lleva = easeOut(prog(t, 0, tNo + 0.05));
    return (
      <g>
        <LuzDefs /><MisDefs />
        <Cam z={lerp(1.2, 1.28, prog(t, 0, tEnt))} fx={560} fy={1080}>
          <BgCocina t={t} mesa={1300} />
          <Sombra x={230} y={1320} rx={200} />
          <Frasco id="n7a" t={t} x={230} y={1080} s={1.0} nivel={0.8}><Relleno t={t} boca="feliz" mx={1} /></Frasco>
          <ellipse cx={580} cy={1330} rx={250} ry={70} fill="url(#ajPlato)" />
          <ellipse cx={580} cy={1326} rx={190} ry={48} fill="#F7F2E8" />
          <Aceituna t={t} x={580} y={1180} s={1.1} grieta={1} boca={t > tAma ? 'risa' : t > tNo - 0.1 ? 'o' : 'feliz'} mx={0.6} my={-0.6} rubor={prog(t, tAma, tAma + 0.25)} sq={golpe(t, tAma, 0.3)} />
          <g transform={`translate(${lerp(1000, 760, lleva)} ${lerp(700, 1150, lleva)}) rotate(${lerp(-30, -55, lleva)})`}><Tenedor x={0} y={0} s={0.9} /><Aceituna t={t} x={0} y={-100} s={0.25} r={90} cara={false} filtro={false} /></g>
          <Destello x={580} y={1120} k={prog(t, tAma, tAma + 0.45)} s={1.8} c="#FFE27A" />
          {t > tAma ? [0, 1, 2, 3].map((i) => <path key={i} transform={`translate(${[420, 740, 380, 770][i]} ${[980, 960, 1210, 1220][i]}) scale(${back(prog(t, tAma + i * 0.06, tAma + 0.25 + i * 0.06)) * 1.2})`} d="M0 -22 L6 -7 L22 -6 L9 4 L14 20 L0 11 L-14 20 L-9 4 L-22 -6 L-6 -7 Z" fill="#FFE27A" />) : null}
          <Tomillo x={880} y={1450} s={1.3} r={60} />
        </Cam>
        <Vin />
      </g>
    );
  }
  const rueda = easeOut(prog(t, tEnt - 0.06, tHue + 0.15));
  const ex = lerp(1260, 810, rueda), choca = prog(t, tHue + 0.1, tHue + 0.3);
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={lerp(1.0, 1.06, prog(t, tEnt, d))} fx={600} fy={1060}>
        <BgCocina t={t} mesa={1300} />
        <Sombra x={330} y={1320} rx={230} />
        <Frasco id="n7b" t={t} x={330} y={1060} s={1.08} nivel={0.8}><Relleno t={t} boca="risa" mx={1} my={-0.3} /></Frasco>
        <ellipse cx={600} cy={1380} rx={170} ry={46} fill="url(#ajPlato)" />
        <Aceituna t={t} x={600} y={1300} s={0.72} grieta={1} boca="risa" mx={1} my={0} bd={[lerp(110, 140, choca), lerp(20, -20, choca)]} rubor={1} />
        <Sombra x={ex} y={1306} rx={80} />
        <Huevo t={t} x={ex} y={1236} s={0.6} r={(1 - rueda) * 400} boca={choca > 0 ? 'risa' : 'feliz'} mx={-1} bi={choca > 0 ? [lerp(-120, -170, choca), lerp(60, 120, choca)] : [-120, 60]} />
        <Destello x={705} y={1290} k={prog(t, tHue + 0.28, tHue + 0.6)} s={0.9} />
        <Pregunta x={810} y={920} k={prog(t, tPar - 0.08, tPar + 0.15)} r={8} />
        <Salero x={1010} y={1360} s={1.3} r={-8} />
        <Ajo x={120} y={1460} s={1.0} r={-10} t={t} cara boca="risa" />
      </Cam>
      <Vin />
    </g>
  );
};

// e8 · «Mide la sal: si flota, el agua está bien salada.»
const EscFlota: React.FC<E> = ({t, d, c}) => {
  const tSal = c('sal'), tFlo = c('flota'), tSad = c('salada');
  const B = t >= tSad - 0.1;
  const turq = ease(prog(t, tSal, tFlo + 0.1));
  const sube = back(prog(t, tFlo - 0.05, tFlo + 0.55));
  const agita = t > tSal - 0.15 && t < tFlo + 0.2 ? Math.sin(t * 42) * 12 : 0;
  const yR = lerp(172, -90, sube) + (sube >= 1 ? Math.sin(t * 2.4) * 5 : 0);
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={B ? lerp(1.42, 1.5, prog(t, tSad, d)) : lerp(1.0, 1.04, prog(t, 0, tSad))} fx={B ? 790 : 540} fy={B ? 1010 : 1020}>
        <BgCocina t={t} mesa={1330} />
        <path d="M540 560 L540 1420" stroke="#FFF6E2" strokeWidth={6} strokeDasharray="24 20" opacity={0.5} />
        <Sombra x={290} y={1330} rx={200} />
        <Frasco id="s8a" t={t} x={290} y={1110} s={0.95} nivel={0.75} velo
          fuera={<Huevo t={t} x={Math.sin(t * 30) * 3} y={172} s={0.46} boca="o" my={1} bi={[-110, -60]} bd={[110, -60]} />}>
          {Array.from({length: 5}, (_, i) => <circle key={i} cx={-60 + i * 30} cy={214} r={5} fill="#fff" />)}
        </Frasco>
        <Sombra x={790} y={1330} rx={200} />
        <Frasco id="s8b" t={t} x={790} y={1110} s={0.95} nivel={0.75} turq={turq} velo
          fuera={<Huevo t={t} x={0} y={yR} s={0.46} r={sube >= 1 ? Math.sin(t * 3) * 6 : 0} boca={sube > 0.5 ? 'risa' : 'o'} my={sube > 0.5 ? 0 : -1} pulgar={sube > 0.8} bi={sube > 0.8 ? [-130, -10] : [-110, -60]} bd={sube > 0.8 ? [130, -10] : [110, -60]} />}>
          {Array.from({length: 26}, (_, i) => <circle key={i} cx={-130 + rnd(i, 8) * 260} cy={214 - rnd(i, 9) * 14 * turq} r={4 + rnd(i, 10) * 3} fill="#fff" opacity={turq} />)}
        </Frasco>
        <g transform={`translate(${790 + agita} ${730}) rotate(${180 + agita * 0.6})`}><Salero x={0} y={0} s={0.7} /></g>
        {t > tSal - 0.1 && t < tFlo + 0.5 ? Array.from({length: 24}, (_, i) => { const q = (t * 1.8 + rnd(i, 11)) % 1; return <rect key={i} x={790 + (rnd(i, 12) - 0.5) * 90 + q * (rnd(i, 13) - 0.5) * 120} y={830 + q * 420} width={8} height={8} fill="#fff" transform={`rotate(45 ${790 + (rnd(i, 12) - 0.5) * 90} ${830 + q * 420})`} />; }) : null}
        <g transform={`translate(290 1460) scale(${back(prog(t, 0, 0.25)) * (B ? 0 : 1)})`}><rect x={-170} y={-50} width={340} height={96} rx={26} fill="#2A1710" /><Txt x={0} y={20} s={54} c="#FFB0A0">SE HUNDE</Txt></g>
        {t > tFlo ? <g transform={`translate(790 1460) scale(${back(prog(t, tFlo + 0.2, tFlo + 0.45))})`}><rect x={-140} y={-50} width={280} height={96} rx={26} fill="#1E6A4A" /><Txt x={0} y={20} s={56} c="#D8FFE8">FLOTA</Txt></g> : null}
        {t > tSal ? <g transform={`translate(600 860) scale(${back(prog(t, tSal, tSal + 0.2))})`}><Rot x={0} y={0} ax={150} ay={-100} k={1}>sal</Rot></g> : null}
        <Destello x={790} y={1010} k={prog(t, tFlo + 0.4, tFlo + 0.8)} s={1.2} />
      </Cam>
      <Vin />
    </g>
  );
};

// e9 · «El secreto no está en el aliño: está en el agua que tiraste.»
const Llave: React.FC<{x: number; y: number; s?: number; r?: number}> = ({x, y, s = 1, r = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} filter="url(#ajMetal)">
    <circle cx={-90} cy={0} r={52} fill="url(#ajOro)" /><circle cx={-90} cy={0} r={22} fill="#7A1218" />
    <rect x={-44} y={-14} width={170} height={28} rx={10} fill="url(#ajOro)" />
    <rect x={90} y={10} width={20} height={36} rx={4} fill="url(#ajOro)" /><rect x={56} y={10} width={18} height={26} rx={4} fill="url(#ajOro)" />
  </g>
);
const EscSecreto: React.FC<E> = ({t, d, c}) => {
  const tSec = c('secreto'), tAli = c('aliño'), tEst = c('está', 1), tAgu = c('agua'), tTir = c('tiraste');
  const B = t >= tEst - 0.06;
  if (!B) {
    const rev = golpe(t, tAli, 0.5);
    const ol: [number, number, number][] = [[400, 960, 20], [680, 950, -20], [380, 1150, 40], [700, 1160, -30], [540, 1260, 10], [520, 880, 60]];
    return (
      <g>
        <LuzDefs /><MisDefs />
        <Cam z={lerp(1.0, 1.08, prog(t, 0, tEst))} fx={540} fy={1060}>
          <rect x={-400} y={-400} width={1900} height={2800} fill="url(#ajMantel)" />
          {Array.from({length: 30}, (_, i) => <line key={i} x1={-200 + i * 60} y1={-100} x2={-200 + i * 60} y2={2100} stroke="#FFD0B0" strokeWidth={2} opacity={0.08} />)}
          {Array.from({length: 40}, (_, i) => <line key={`h${i}`} x1={-200} y1={-100 + i * 60} x2={1400} y2={-100 + i * 60} stroke="#FFD0B0" strokeWidth={2} opacity={0.06} />)}
          <path d="M-60 520 Q270 600 540 540 T1140 530" stroke="#1E4A2A" strokeWidth={60} fill="none" />
          {Array.from({length: 40}, (_, i) => <line key={`p${i}`} x1={-60 + i * 30} y1={540 + Math.sin(i) * 20} x2={-40 + i * 30 + (i % 2 ? 20 : -20)} y2={500 + Math.sin(i) * 20 + (i % 3) * 30} stroke="#3E7A44" strokeWidth={6} />)}
          {Array.from({length: 10}, (_, i) => <g key={`l${i}`}><circle cx={-10 + i * 120} cy={560 + Math.sin(i * 1.7) * 26} r={26} fill={['#FFD86A', '#FF7A5A', '#FFF2C0'][i % 3]} opacity={0.3} /><circle cx={-10 + i * 120} cy={560 + Math.sin(i * 1.7) * 26} r={10} fill={['#FFD86A', '#FF7A5A', '#FFF2C0'][i % 3]} /></g>)}
          <circle cx={150} cy={760} r={110} fill="url(#ajHalo)" />
          <circle cx={150} cy={760} r={42} fill="#F4E6C8" /><ellipse cx={150 + Math.sin(t * 8) * 3} cy={750} rx={12} ry={20} fill="#FFC84A" />
          <g filter="url(#ajVid)"><circle cx={920} cy={760} r={90} fill="#E8F6F8" opacity={0.5} /><circle cx={920} cy={760} r={66} fill="#8A1A2A" opacity={0.85} /></g>
          <ellipse cx={890} cy={730} rx={20} ry={12} fill="#fff" opacity={0.5} />
          <Trapo x={150} y={1480} r={-20} />
          <Sombra x={560} y={1120} rx={380} ry={360} o={0.5} />
          <g filter="url(#ajHue)"><circle cx={540} cy={1080} r={350} fill="url(#ajPlato)" /></g>
          <circle cx={540} cy={1080} r={280} fill="#F7F2E8" />
          {[[460, 1040, 30], [640, 1060, -40], [560, 1180, 80]].map(([x, y, r], i) => <Pimiento key={i} x={x} y={y} s={1.1} r={r} />)}
          {[[350, 1050, -30], [720, 1050, 40]].map(([x, y, r], i) => <Hinojo key={i} x={x} y={y} s={1.2} r={r} />)}
          {ol.map(([x, y, r], i) => <Aceituna key={i} t={t + i * 0.3} x={x} y={y} s={0.45} r={r} grieta={1} cara={i < 4} boca="risa" mx={0} my={-1} filtro={false} />)}
          <Aceituna t={t} x={540} y={1060} s={0.7} grieta={1} tirita boca="risa" my={-1} rubor={1} />
          <g transform={`rotate(${-rev * 30} 330 1200)`}><Ajo x={330} y={1200} s={1.0} t={t} cara boca="risa" r={-10} /></g>
          <g transform={`rotate(${rev * 30} 760 1220)`}><Ajo x={760} y={1220} s={0.95} t={t + 1} cara boca="risa" r={12} /></g>
          <g transform={`rotate(${-rev * 25} 600 900)`}><Tomillo x={600} y={900} s={1.3} r={80} /></g>
          <g transform={`rotate(${rev * 25} 450 1270)`}><Tomillo x={450} y={1270} s={1.2} r={-70} /></g>
          <ellipse cx={540} cy={660} rx={200} ry={100} fill="url(#ajHalo)" opacity={prog(t, tSec, tSec + 0.3)} />
          <g transform={`translate(540 ${660 + Math.sin(t * 2.6) * 6}) scale(${back(prog(t, tSec - 0.05, tSec + 0.25))})`}><Llave x={0} y={0} s={1.1} r={-8} /></g>
          <Destello x={540} y={660} k={prog(t, tSec, tSec + 0.4)} s={1.4} />
          <Rot x={820} y={1460} ax={700} ay={1240} k={prog(t, tAli - 0.05, tAli + 0.2)}>aliño</Rot>
        </Cam>
        <Vin />
      </g>
    );
  }
  const foco = ease(prog(t, tTir - 0.15, tTir + 0.15));
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={lerp(1.0, 1.1, ease(prog(t, tEst, d)))} fx={540} fy={1080}>
        <BgCocina t={t} mesa={1280} noche={0.5 - foco * 0.3} />
        <path d="M380 470 L700 470 L860 1340 L240 1340 Z" fill="#FFE2A0" opacity={0.28 * foco} />
        <Fregadero x={540} y={1360} s={1.7} t={t} remolino={prog(t, tAgu - 0.1, tAgu + 0.2)} />
        <ellipse cx={560} cy={1040} rx={260} ry={300} fill="url(#ajHalo)" opacity={0.3 + foco * 0.5} />
        <Gotita t={t} x={560} y={1150} s={2.6} r={Math.sin(t * 3) * 4} boca={foco > 0.5 ? 'risa' : 'feliz'} mx={-0.6} my={0.3} saluda={1} panuelo />
        <Aceituna t={t} x={150} y={1500} s={0.75} grieta={1} tirita boca="o" mx={1} my={-0.6} r={10} />
        <Aceituna t={t + 1} x={330} y={1560} s={0.6} grieta={1} boca="feliz" mx={1} my={-0.8} r={-10} />
        <Aceituna t={t + 2} x={900} y={1530} s={0.62} grieta={1} boca="feliz" mx={-1} my={-0.8} r={8} />
        <Destello x={560} y={980} k={prog(t, tTir, tTir + 0.45)} s={1.6} />
      </Cam>
      <Vin />
    </g>
  );
};

// e10 · «Prueba una cada día; cuando no amargue, aliña.»
const EscPrueba: React.FC<E> = ({t, d, c}) => {
  const tPru = c('Prueba'), tDia = c('día'), tCua = c('cuando'), tAmg = c('amargue'), tAli = c('aliña');
  const B = t >= tCua - 0.06;
  if (!B) {
    const pincha = easeOut(prog(t, tPru - 0.1, tPru + 0.2)), alza = ease(prog(t, tPru + 0.35, tPru + 0.7));
    const tacha = prog(t, tDia - 0.25, tDia + 0.1);
    return (
      <g>
        <LuzDefs /><MisDefs />
        <Cam z={lerp(1.0, 1.06, prog(t, 0, tCua))} fx={560} fy={1040}>
          <BgCocina t={t} mesa={1300} />
          <g transform="translate(800 800)">
            <g filter="url(#ajMad)"><rect x={-200} y={-190} width={400} height={380} rx={20} fill="#2F6E5A" /></g>
            <rect x={-176} y={-120} width={352} height={290} rx={10} fill="#FFF8EC" />
            <Txt x={0} y={-140} s={44} c="#FFF8EC">PRUEBA</Txt>
            {Array.from({length: 12}, (_, i) => { const cx = -132 + (i % 4) * 88, cy = -76 + Math.floor(i / 4) * 92; const k = i < 6 ? 1 : i === 6 ? tacha : 0; return <g key={i}><rect x={cx - 36} y={cy - 36} width={72} height={72} rx={8} fill="none" stroke="#C9B8A0" strokeWidth={4} />{k > 0 ? <path d={`M${cx - 24} ${cy - 24} L${cx + 24} ${cy + 24} M${cx + 24} ${cy - 24} L${cx - 24} ${cy + 24}`} stroke="#D8301E" strokeWidth={10} strokeLinecap="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - k} /> : null}</g>; })}
          </g>
          <Sombra x={230} y={1310} rx={190} />
          <Frasco id="p10" t={t} x={230} y={1080} s={0.95} nivel={0.8} marron={0.08}><Relleno t={t} boca="feliz" mx={1} my={-0.3} /></Frasco>
          <ellipse cx={620} cy={1370} rx={250} ry={66} fill="url(#ajPlato)" />
          <ellipse cx={620} cy={1366} rx={190} ry={46} fill="#F7F2E8" />
          <Aceituna t={t} x={520} y={1260} s={0.85} grieta={1} boca={t > tPru ? 'o' : 'feliz'} mx={1} my={-0.4} />
          <g transform={`translate(${lerp(980, 740, pincha)} ${lerp(820, 1230, pincha) - alza * 280}) rotate(${lerp(-40, -20, pincha)})`}>
            <Aceituna t={t} x={0} y={-90} s={0.4} r={80} grieta={1} cara={false} filtro={false} />
            <Tenedor x={0} y={0} s={0.85} />
          </g>
          <Destello x={740} y={1230} k={prog(t, tPru + 0.1, tPru + 0.4)} s={0.8} />
          <Tomillo x={950} y={1460} s={1.3} r={70} />
          <Ajo x={120} y={1470} s={1.0} r={-10} t={t} cara boca="feliz" />
        </Cam>
        <Vin />
      </g>
    );
  }
  const brilla = prog(t, tAmg, tAmg + 0.3);
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={lerp(1.0, 1.08, prog(t, tCua, d))} fx={540} fy={1060}>
        <BgCocina t={t} mesa={1200} />
        <ellipse cx={540} cy={1330} rx={460} ry={130} fill="url(#ajPlato)" />
        <ellipse cx={540} cy={1322} rx={370} ry={92} fill="#F7F2E8" />
        <ellipse cx={540} cy={1060} rx={300} ry={340} fill="url(#ajHalo)" opacity={brilla * 0.8} />
        <Destello x={540} y={1100} k={prog(t, tAmg, tAmg + 0.45)} s={2.6} c="#FFE27A" />
        {[[260, 1300, -20], [820, 1300, 20], [400, 1360, 40], [690, 1370, -30]].map(([x, y, r], i) => <Aceituna key={i} t={t + i} x={x} y={y - 60} s={0.6} r={r} grieta={1} boca={t > tAli ? 'risa' : 'feliz'} mx={i % 2 ? -1 : 1} my={-0.6} filtro={false} />)}
        <Aceituna t={t} x={540} y={1120} s={1.3} grieta={1} tirita boca={t > tAmg ? 'risa' : 'o'} my={-0.4} rubor={brilla} sq={golpe(t, tAmg, 0.3)} />
        {t > tAli - 0.15 ? Array.from({length: 16}, (_, i) => { const t0 = tAli - 0.15 + rnd(i, 14) * 0.3, q = easeIn(prog(t, t0, t0 + 0.4)); const x = 180 + rnd(i, 15) * 720, y = lerp(520, 1240 + rnd(i, 16) * 120, q); return q <= 0 ? null : i % 2 ? <Ajo key={i} x={x} y={y} s={0.45} r={rnd(i) * 360 + t * 200 * (1 - q)} /> : <Tomillo key={i} x={x} y={y} s={0.6} r={rnd(i) * 360 + t * 200 * (1 - q)} />; }) : null}
        <Rot x={830} y={860} ax={640} ay={1010} k={prog(t, tAmg - 0.05, tAmg + 0.2) * (1 - prog(t, tAli - 0.2, tAli))}>ya no amarga</Rot>
      </Cam>
      <Vin />
    </g>
  );
};

// e11 · «Mándaselo a quien aliña aceitunas en Navidad.»
const EscEnvia: React.FC<E> = ({t, d, c}) => {
  const tMan = c('Mándaselo'), tAli = c('aliña'), tNav = c('Navidad');
  const vuela = ease(prog(t, tMan + 0.05, tMan + 0.6));
  const bx = lerp(560, 960, vuela), by = lerp(1010, 600, vuela) - Math.sin(vuela * Math.PI) * 120;
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={lerp(1.0, 1.08, ease(prog(t, 0, d)))} fx={560} fy={1020} rot={0}>
        <rect x={-400} y={-400} width={1900} height={2800} fill="url(#ajSalon)" />
        <g>
          <rect x={700} y={500} width={330} height={420} rx={14} fill="#120A10" />
          <rect x={716} y={516} width={298} height={388} rx={8} fill="url(#ajNoche)" />
          {Array.from({length: 18}, (_, i) => <circle key={i} cx={720 + rnd(i, 31) * 290} cy={520 + ((rnd(i, 32) * 380 + t * 60) % 380)} r={3 + rnd(i, 33) * 3} fill="#fff" opacity={0.8} />)}
          <rect x={858} y={516} width={12} height={388} fill="#120A10" /><rect x={716} y={704} width={298} height={12} fill="#120A10" />
        </g>
        <ellipse cx={200} cy={1000} rx={330} ry={420} fill="url(#ajHalo)" opacity={0.35 + 0.4 * prog(t, tNav, tNav + 0.3)} />
        <Arbol x={210} y={1020} s={0.95} t={t} luz={prog(t, tNav - 0.1, tNav + 0.4)} />
        <rect x={-400} y={1400} width={1900} height={800} fill="url(#ajMesaG)" />
        <rect x={-400} y={1400} width={1900} height={800} fill="#fff" filter="url(#madera)" opacity={0.5} />
        <g>
          <ellipse cx={900} cy={1470} rx={170} ry={50} fill="#C88A4E" />
          <path d="M730 1470 Q900 1600 1070 1470 Z" fill="#A0602A" />
          {[0, 1, 2].map((i) => <Aceituna key={i} t={t + i} x={830 + i * 70} y={1420 - (i % 2) * 20} s={0.34} grieta={1} boca={t > tAli ? 'risa' : 'feliz'} mx={-1} my={-0.6} filtro={false} />)}
          <Ajo x={1000} y={1440} s={0.6} r={20} />
        </g>
        <Mano x={560} y={1450} r={90} s={1.15} manga="#2F6E5A" />
        <g transform="translate(560 1060) rotate(-5)">
          <rect x={-215} y={-410} width={430} height={820} rx={60} fill="#11181C" />
          <rect x={-195} y={-390} width={390} height={780} rx={44} fill="#EEE6D8" />
          <rect x={-195} y={-390} width={390} height={110} rx={44} fill="#1E6A4A" />
          <circle cx={-130} cy={-334} r={28} fill="#C8E8B0" /><Aceituna t={t} x={-130} y={-334} s={0.18} cara={false} filtro={false} />
          <Txt x={-86} y={-322} s={42} c="#fff" a="start">Chat</Txt>
          <rect x={-170} y={-240} width={250} height={70} rx={24} fill="#fff" /><rect x={-150} y={-218} width={180} height={10} rx={5} fill="#C9C2B4" /><rect x={-150} y={-196} width={120} height={10} rx={5} fill="#C9C2B4" />
          {vuela <= 0 ? <g><rect x={-60} y={-120} width={240} height={290} rx={30} fill="#BFE8A0" /><Frasco id="e11a" t={t} x={60} y={30} s={0.4} marron={0.1}><Relleno t={t} n={5} caras={3} boca="risa" /></Frasco></g> : <g><rect x={-60} y={-120} width={240} height={290} rx={30} fill="#BFE8A0" opacity={0.35} /><Txt x={150} y={200} s={42} c="#1E6A4A" a="end">✓✓</Txt></g>}
          <rect x={-170} y={290} width={340} height={64} rx={32} fill="#fff" stroke="#C9C2B4" strokeWidth={3} />
        </g>
        <ellipse cx={378} cy={1180} rx={34} ry={56} fill="#E9A97C" transform="rotate(-20 378 1180)" />
        {[0, 1, 2].map((i) => <ellipse key={i} cx={764} cy={1120 + i * 70} rx={30} ry={24} fill="#E9A97C" />)}
        {vuela > 0 && vuela < 1 ? (
          <g>
            {Array.from({length: 6}, (_, i) => { const q = Math.max(0, vuela - i * 0.05); return <circle key={i} cx={lerp(560, 960, q)} cy={lerp(1010, 600, q) - Math.sin(q * Math.PI) * 120} r={18 - i * 2.4} fill="#BFE8A0" opacity={0.7 - i * 0.1} />; })}
            <g transform={`translate(${bx} ${by}) rotate(${vuela * 30}) scale(${lerp(1, 0.55, vuela)})`}><rect x={-120} y={-145} width={240} height={290} rx={30} fill="#BFE8A0" /><Frasco id="e11b" t={t} x={0} y={0} s={0.4} marron={0.1}><Relleno t={t} n={5} caras={3} boca="risa" /></Frasco></g>
          </g>
        ) : null}
        <Destello x={960} y={600} k={prog(t, tMan + 0.6, tMan + 1.0)} s={1.2} />
      </Cam>
      <Vin />
    </g>
  );
};

// e12 · «Abres la nevera y tiras otra vez comida que nunca usaste.»
const Nevera: React.FC<{t: number; abre: number; calida?: number; children?: React.ReactNode}> = ({t, abre, calida = 0, children}) => (
  <g>
    <g filter="url(#ajMetal)"><rect x={600} y={500} width={440} height={1060} rx={36} fill="#DCE4E6" /></g>
    <rect x={624} y={524} width={392} height={1012} rx={20} fill={calida > 0.5 ? '#FFF4DC' : 'url(#ajFrio)'} opacity={abre} />
    {abre > 0 ? [780, 1040, 1300].map((y) => <rect key={y} x={624} y={y} width={392} height={14} fill="#C8D8DE" opacity={abre} />) : null}
    {abre > 0.3 ? <g opacity={clamp(abre * 1.5 - 0.3)}>{children}</g> : null}
    <g transform={`translate(1040 500) scale(${1 - abre * 0.82} 1)`}>
      <g filter="url(#ajMetal)"><rect x={-440} y={0} width={440} height={1060} rx={36} fill="#EEF2F2" /></g>
      <rect x={-400} y={300} width={22} height={260} rx={11} fill="#9AA6AA" />
    </g>
  </g>
);
const EscNevera: React.FC<E> = ({t, d, c}) => {
  const tNev = c('nevera'), tTir = c('tiras'), tCom = c('comida'), tNun = c('nunca');
  const B = t >= tCom - 0.06;
  if (B) {
    const cierra = ease(prog(t, d - 0.35, d - 0.05));
    return (
      <g>
        <LuzDefs /><MisDefs />
        <Cam z={lerp(1.0, 1.06, prog(t, tCom, d))} fx={540} fy={1060}>
          <BgCocina t={t} mesa={1500} noche={1} />
          <ellipse cx={540} cy={1000} rx={500} ry={600} fill="#9AD4FF" opacity={0.05} />
          <Cubo x={540} y={1260} s={1.6} tapa={1 - cierra} />
          <g opacity={1 - cierra}>
            <Lechuga t={t} x={400} y={980} s={0.9} r={-20} boca="triste" mustia={1} my={-0.3} />
            <Tomate t={t} x={560} y={960} s={0.9} r={10} boca="triste" arrugas={1} />
            <Yogur t={t} x={700} y={970} s={0.85} r={16} boca="triste" />
            <Limon t={t} x={500} y={1040} s={0.8} r={-8} boca="triste" seco={1} />
          </g>
          <g transform={`translate(540 1320) rotate(-4) scale(${back(prog(t, tNun - 0.1, tNun + 0.2))})`}><rect x={-200} y={-52} width={400} height={104} rx={20} fill="#FFE27A" /><Txt x={0} y={22} s={62} c="#7A1A0C">SIN USAR</Txt></g>
          {t > tNun + 0.3 ? [0, 1, 2].map((i) => { const q = ((t - tNun - 0.3) * 1.2 + i * 0.33) % 1; return <path key={i} d={`M${420 + i * 140} ${900 - q * 120} q12 -10 24 0 q12 10 24 0`} stroke="#BFE6FF" strokeWidth={6} fill="none" opacity={(1 - q) * 0.8 * (1 - cierra)} />; }) : null}
          <Persona t={t} x={130} y={1740} s={1.1} feliz={0} mx={1} my={0.6} jersey="#5A6E9A" mano={[200, -220]} />
        </Cam>
        <Vin />
      </g>
    );
  }
  const abre = easeOut(prog(t, tNev - 0.25, tNev + 0.15));
  const tira = (i: number) => easeIn(prog(t, tTir - 0.05 + i * 0.14, tTir + 0.35 + i * 0.14));
  const desde: H[] = [[730, 720], [900, 730], [740, 990], [900, 1000]];
  const pos = (i: number): H => { const q = tira(i); return [lerp(desde[i][0], 470, q), lerp(desde[i][1], 1240, q) - Math.sin(q * Math.PI) * 160]; };
  const brazo = ease(prog(t, tTir - 0.3, tTir));
  const PX = 230, PY = 1600, PS = 1.22;
  const manoW: H = [lerp(610, 520, brazo), lerp(1020, 1160, brazo)];
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={lerp(1.0, 1.05, prog(t, 0, tCom))} fx={560} fy={1030}>
        <BgCocina t={t} mesa={1520} noche={1} />
        <path d={`M620 520 L620 1540 L${lerp(620, 60, abre)} 1700 L${lerp(620, 140, abre)} 600 Z`} fill="#BFE6FF" opacity={0.16 * abre} />
        <Nevera t={t} abre={abre}>
          {tira(0) <= 0 ? <Lechuga t={t} x={730} y={720} s={0.62} boca="triste" mustia={1} /> : null}
          {tira(1) <= 0 ? <Tomate t={t} x={900} y={730} s={0.62} boca="triste" arrugas={1} /> : null}
          {tira(2) <= 0 ? <Yogur t={t} x={740} y={990} s={0.62} boca="triste" /> : null}
          {tira(3) <= 0 ? <Limon t={t} x={900} y={1000} s={0.62} boca="triste" seco={1} /> : null}
          <rect x={680} y={1170} width={130} height={110} rx={20} fill="#D8C8A8" opacity={0.8} />
          <Txt x={745} y={1240} s={44} c="#7A6A4A">?</Txt>
        </Nevera>
        <Cubo x={470} y={1420} s={0.8} tapa={1} />
        {[0, 1, 2, 3].map((i) => { const q = tira(i); if (q <= 0 || q >= 1) return null; const [x, y] = pos(i), r = q * 200; return i === 0 ? <Lechuga key={i} t={t} x={x} y={y} s={0.6} r={r} boca="o" mustia={1} /> : i === 1 ? <Tomate key={i} t={t} x={x} y={y} s={0.6} r={r} boca="o" arrugas={1} /> : i === 2 ? <Yogur key={i} t={t} x={x} y={y} s={0.6} r={r} boca="o" /> : <Limon key={i} t={t} x={x} y={y} s={0.6} r={r} boca="o" seco={1} />; })}
        <Persona t={t} x={PX} y={PY} s={PS} feliz={0} mx={1} my={brazo > 0.5 ? 0.8 : 0} jersey="#5A6E9A" mano={[(manoW[0] - PX) / PS, (manoW[1] - PY) / PS]} />
      </Cam>
      <Vin />
    </g>
  );
};

// e13 · «Con Caluru la compra sale sola y compras solo lo que comerás.»
const ICONOS = (t: number) => [
  {nombre: 'Lechuga', icono: <Lechuga t={t} x={0} y={0} s={0.3} cara={false} />},
  {nombre: 'Tomates', icono: <Tomate t={t} x={0} y={0} s={0.36} cara={false} />},
  {nombre: 'Yogur natural', icono: <Yogur t={t} x={0} y={0} s={0.34} cara={false} />},
  {nombre: 'Ajo', icono: <Ajo x={0} y={0} s={0.4} />},
  {nombre: 'Limones', icono: <Limon t={t} x={0} y={10} s={0.36} cara={false} />},
  {nombre: 'Aceitunas', icono: <Aceituna t={t} x={0} y={0} s={0.2} cara={false} filtro={false} />},
];
const EscCaluru: React.FC<E> = ({t, d, c}) => {
  const tCal = c('Caluru'), tSal = c('sale'), tCpr = c('compras'), tCom = c('comerás');
  const B = t >= tCpr - 0.06;
  if (!B) {
    return (
      <g>
        <LuzDefs /><MisDefs />
        <Cam z={lerp(1.0, 1.05, prog(t, 0, tCpr))} fx={560} fy={1010}>
          <BgCocina t={t} mesa={1520} />
          <ellipse cx={560} cy={1000} rx={520} ry={620} fill="url(#ajHalo)" opacity={0.5} />
          <Nevera t={t} abre={1} calida={1}>
            <Lechuga t={t} x={760} y={700} s={0.5} boca="feliz" mx={-1} />
            <Tomate t={t} x={920} y={960} s={0.5} boca="feliz" mx={-1} />
          </Nevera>
          <Movil id="c13a" x={600} y={1010} s={0.72} r={-3} titulo="Caluru" brillo={golpe(t, tCal, 0.5)}>
            <PantallaLista t={t} items={ICONOS(t)} tItems={-2} tMarca={tSal - 0.1} paso={0.11} />
          </Movil>
          <Persona t={t} x={190} y={1640} s={1.18} feliz={1} mx={1} my={-0.2} jersey="#C8942E" mano={[(330 - 190) / 1.18, (1240 - 1640) / 1.18]} />
          <Tomate t={t} x={960} y={1470} s={0.7} boca="risa" mx={-1} my={-0.6} />
          <Lechuga t={t} x={860} y={1500} s={0.6} boca="risa" mx={-1} my={-0.6} />
          {[0, 1, 2].map((i) => <Destello key={i} x={430} y={850 + i * 104} k={prog(t, tSal - 0.1 + i * 0.11 + 0.1, tSal + 0.3 + i * 0.11)} s={0.5} c="#7FE0A0" />)}
        </Cam>
        <Vin />
      </g>
    );
  }
  const entra = (i: number) => ease(prog(t, tCom - 0.35 + i * 0.12, tCom + 0.05 + i * 0.12));
  const desde: H[] = [[360, 1450], [500, 1480], [640, 1460]], hasta: H[] = [[740, 720], [900, 730], [760, 990]];
  const p = (i: number): H => { const q = entra(i); return [lerp(desde[i][0], hasta[i][0], q), lerp(desde[i][1], hasta[i][1], q) - Math.sin(q * Math.PI) * 200]; };
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={lerp(1.0, 1.05, prog(t, tCpr, d))} fx={560} fy={1030}>
        <BgCocina t={t} mesa={1520} />
        <path d="M620 520 L620 1540 L60 1700 L140 600 Z" fill="#FFE2A0" opacity={0.12} />
        <Nevera t={t} abre={1} calida={1}>
          <Ajo x={900} y={960} s={0.6} t={t} cara boca="risa" />
          <Frasco id="c13f" t={t} x={900} y={1210} s={0.3} marron={0.05}><Relleno t={t} n={5} caras={0} /></Frasco>
        </Nevera>
        <Cubo x={470} y={1420} s={0.8} tapa={0} />
        <Destello x={470} y={1250} k={prog(t, tCom, tCom + 0.4)} s={0.9} c="#9AE0A0" />
        {[0, 1, 2].map((i) => { const [x, y] = p(i); const bo: Boca = entra(i) > 0.9 ? 'risa' : 'feliz'; return i === 0 ? <Lechuga key={i} t={t} x={x} y={y} s={0.55} boca={bo} /> : i === 1 ? <Tomate key={i} t={t} x={x} y={y} s={0.55} boca={bo} /> : <Yogur key={i} t={t} x={x} y={y} s={0.55} boca={bo} />; })}
        <Persona t={t} x={200} y={1620} s={1.18} feliz={1} mx={1} my={-0.3} jersey="#C8942E" mano={[150, -380]} />
        <g transform="translate(378 1150) rotate(-12)"><rect x={-52} y={-90} width={104} height={180} rx={18} fill="#11181C" /><rect x={-44} y={-80} width={88} height={160} rx={12} fill="#F7F3E8" /><rect x={-44} y={-80} width={88} height={30} rx={12} fill="#2F9468" />{[0, 1, 2, 3].map((i) => <rect key={i} x={-34} y={-38 + i * 28} width={68} height={18} rx={5} fill="#fff" stroke="#2F9468" strokeWidth={3} />)}</g>
        <ellipse cx={346} cy={1186} rx={26} ry={34} fill="#E9A97C" />
      </Cam>
      <Vin />
    </g>
  );
};

// e14 · «Si tienes iPhone, comenta APP y te envío Caluru.»
const EscCTA: React.FC<E> = ({t, d, c}) => {
  const tCom = c('comenta'), tApp = c('APP'), tEnv = c('envío'), tCal = c('Caluru');
  const z = t < d - 0.5 ? lerp(1.0, 1.06, ease(prog(t, 0, d - 0.5))) : lerp(1.06, 1.0, ease(prog(t, d - 0.5, d)));
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={z} fx={540} fy={1000}>
        <rect x={-400} y={-400} width={1900} height={2800} fill="url(#ajCrema)" />
        {Array.from({length: 12}, (_, i) => <circle key={i} cx={rnd(i, 91) * 1080 + Math.sin(t * 0.6 + i) * 16} cy={560 + rnd(i, 92) * 800} r={40 + rnd(i, 93) * 50} fill="url(#ajHalo)" opacity={0.5} />)}
        <path d="M-60 480 Q270 560 540 500 T1140 490" stroke="#2E5A2A" strokeWidth={24} fill="none" />
        {Array.from({length: 11}, (_, i) => <circle key={`g${i}`} cx={-10 + i * 110} cy={510 + Math.sin(i * 1.3) * 26 + 30} r={9} fill={['#FFD86A', '#FF7A5A', '#9AE0A0'][i % 3]} />)}
        <rect x={-400} y={1380} width={1900} height={800} fill="url(#ajMesaG)" />
        <rect x={-400} y={1380} width={1900} height={800} fill="#fff" filter="url(#madera)" opacity={0.5} />
        <g transform={`translate(540 730) scale(${1 + golpe(t, tApp, 0.3) * 0.12})`}>
          <rect x={-250} y={-130} width={500} height={220} rx={50} fill="#1E6A4A" />
          <Txt x={0} y={60} s={190} c="#FFF6E2">APP</Txt>
        </g>
        <ComentarioAPP t={t} tCom={tCom} tApp={tApp} tEnv={tEnv} x={540} y={960} s={0.9} avatar={<Aceituna t={t} x={0} y={0} s={0.42} grieta={1} filtro={false} />} tarjeta={false} />
        <TarjetaCaluru t={t} t0={tEnv} x={560} y={1210} desde="derecha" />
        {t > tCom ? Array.from({length: 5}, (_, i) => { const q = prog(t, tCom + i * 0.18, tCom + 1.2 + i * 0.18); return q > 0 && q < 1 ? <g key={i} transform={`translate(${[150, 930, 260, 820, 120][i]} ${lerp(1560, 1000, q)})`} opacity={1 - q * q}><rect x={-80} y={-36} width={160} height={72} rx={36} fill="#FFF6E2" stroke="#1E6A4A" strokeWidth={5} /><Txt x={0} y={14} s={42} c="#1E6A4A">APP</Txt></g> : null; }) : null}
        <Sombra x={170} y={1500} rx={130} />
        <Frasco id="cta" t={t} x={170} y={1370} s={0.55} marron={0.05}><Relleno t={t} boca="risa" mx={1} my={-1} /></Frasco>
        <Huevo t={t} x={930} y={1400} s={0.55} r={Math.sin(t * 3) * 5} boca="risa" mx={-1} my={-0.6} bd={[110 + Math.sin(t * 10) * 20, -110]} />
        <Aceituna t={t} x={400} y={1470} s={0.62} grieta={1} tirita boca="risa" mx={1} my={-1} bi={[-140, -60]} />
        <Ajo x={690} y={1480} s={0.9} t={t} cara boca="risa" />
        <Destello x={560} y={1210} k={prog(t, tCal, tCal + 0.45)} s={1.8} c="#9AE0A0" />
      </Cam>
      <Vin />
    </g>
  );
};

export const tramos: Tramo[] = [
  {de: 0, a: 0, C: EscGancho},
  {de: 1, a: 1, C: EscHuevo},
  {de: 2, a: 2, C: EscAmarga},
  {de: 3, a: 3, C: EscGolpe},
  {de: 4, a: 4, C: EscFrasco},
  {de: 5, a: 5, C: EscEscapa},
  {de: 6, a: 6, C: EscCambia},
  {de: 7, a: 7, C: EscNoAmarga},
  {de: 8, a: 8, C: EscFlota},
  {de: 9, a: 9, C: EscSecreto},
  {de: 10, a: 10, C: EscPrueba},
  {de: 11, a: 11, C: EscEnvia},
  {de: 12, a: 12, C: EscNevera},
  {de: 13, a: 13, C: EscCaluru},
  {de: 14, a: 14, C: EscCTA},
];
