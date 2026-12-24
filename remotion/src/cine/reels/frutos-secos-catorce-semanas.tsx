import React from 'react';
import {Cam, Txt, Fuente, back, clamp, ease, easeIn, easeOut, golpe, lerp, prog, rnd, E, P, Tramo} from '../base';
import {LuzDefs, Vol, G, Sombra, Vaho, Vin, Fondo, Cara, Rot, Boca} from '../luz';
import {Movil, PantallaPlan, ComentarioAPP} from '../kit';

// Reel «frutos secos y catorce semanas». Paleta: azul petróleo, miel de nuez, crema, coral y verde hoja.
const PET = '#0F4250', PETO = '#06222B', MIEL = '#D29447', CREMA = '#F7EBD3', CORAL = '#FF6B4A', HOJA = '#4FA65A', AZUL = '#4FA8E0';

const FsDefs: React.FC = () => (
  <defs>
    <Vol id="fsVCasc" b={12} s="#4A2A10" so={0.55} lo={0.45} e={0.35} ex={26} tex={['0.045', 4]} />
    <Vol id="fsVPiel" b={8} s="#4A2008" so={0.5} lo={0.45} e={0.4} ex={28} tex={['0.06', 2.5]} />
    <Vol id="fsVLiso" b={10} s="#0A2A3A" so={0.42} lo={0.55} e={0.55} ex={30} />
    <Vol id="fsVPapel" b={6} s="#7A5A30" so={0.3} lo={0.6} e={0.2} ex={20} />
    <Vol id="fsVMad" b={12} s="#3A1A06" so={0.55} lo={0.4} e={0.35} ex={30} tex={['0.012 0.09', 3]} />
    <G id="fsNuez" c={[[0, '#F4D49C'], [0.5, '#C99052'], [1, '#7E4C20']]} />
    <G id="fsAlm" c={[[0, '#EBAE72'], [0.55, '#B06A34'], [1, '#6A3616']]} />
    <G id="fsAve" c={[[0, '#DDA468'], [0.55, '#9A5A2A'], [1, '#5A2E12']]} />
    <G id="fsAveCap" c={[[0, '#F7E8C6'], [1, '#C8A26C']]} />
    <G id="fsEsp" c={[[0, '#F2FBFF'], [0.45, '#9ED8F6'], [1, '#2F7FB8']]} />
    <G id="fsEspP" c={[[0, '#F2F4F6'], [1, '#A8B4BE']]} />
    <G id="fsLente" cx="45%" cy="40%" r="70%" c={[[0, '#2A7A8C'], [0.6, '#0F3F4E'], [1, '#041820']]} />
    <G id="fsHalo" cx="50%" cy="50%" r="50%" c={[[0, '#FFE6B0', 0.75], [0.5, '#FFD48A', 0.28], [1, '#FFD48A', 0]]} />
    <G id="fsHaloV" cx="50%" cy="50%" r="50%" c={[[0, '#B8FFC8', 0.8], [0.5, '#7CF0A0', 0.3], [1, '#7CF0A0', 0]]} />
    <G id="fsPiel" c={[[0, '#F8D0A8'], [0.6, '#E6A878'], [1, '#B87448']]} />
    <G id="fsPlato" cx="40%" cy="35%" c={[[0, '#FFFFFF'], [0.7, '#F1ECE2'], [1, '#C9C0B0']]} />
    <G id="fsTomate" c={[[0, '#FF9A7A'], [0.6, '#E2432A'], [1, '#A42412']]} />
    <G id="fsNaranja" c={[[0, '#FFD08A'], [0.6, '#F59A2A'], [1, '#C0620E']]} />
    <G id="fsManzana" c={[[0, '#FFB0A0'], [0.6, '#D8342A'], [1, '#8E1A12']]} />
    <linearGradient id="fsPared" x1="0" y1="0" x2="0.25" y2="1"><stop offset="0" stopColor="#061F27" /><stop offset="0.3" stopColor="#0F4654" /><stop offset="1" stopColor="#1D6C7A" /></linearGradient>
    <linearGradient id="fsParedN" x1="0" y1="0" x2="0.2" y2="1"><stop offset="0" stopColor="#040A16" /><stop offset="0.4" stopColor="#0C1C34" /><stop offset="1" stopColor="#1A2E4C" /></linearGradient>
    <linearGradient id="fsCielo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFF4CC" /><stop offset="1" stopColor="#FFC48A" /></linearGradient>
    <linearGradient id="fsMadera" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#CF9050" /><stop offset="1" stopColor="#7A4420" /></linearGradient>
    <linearGradient id="fsEncimera" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#EAB87E" /><stop offset="1" stopColor="#A8683A" /></linearGradient>
    <linearGradient id="fsHoja" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFFCF2" /><stop offset="1" stopColor="#F0DFBC" /></linearGradient>
    <linearGradient id="fsRayo" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#FFE2A8" stopOpacity="0.55" /><stop offset="1" stopColor="#FFE2A8" stopOpacity="0" /></linearGradient>
    <linearGradient id="fsVidrio" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#fff" stopOpacity="0.38" /><stop offset="0.3" stopColor="#fff" stopOpacity="0.06" /><stop offset="0.85" stopColor="#fff" stopOpacity="0.04" /><stop offset="1" stopColor="#fff" stopOpacity="0.25" /></linearGradient>
    <linearGradient id="fsPizarra" x1="0" y1="0" x2="0.3" y2="1"><stop offset="0" stopColor="#2F6A4C" /><stop offset="1" stopColor="#173A28" /></linearGradient>
    <linearGradient id="fsMetal" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#F4F7F8" /><stop offset="1" stopColor="#93A2AA" /></linearGradient>
    <linearGradient id="fsSala" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2E5E70" /><stop offset="0.32" stopColor="#9CCCDC" /><stop offset="1" stopColor="#6FA8BE" /></linearGradient>
    <linearGradient id="fsAmbar" x1="0" y1="0" x2="0.2" y2="1"><stop offset="0" stopColor="#2A1206" /><stop offset="0.4" stopColor="#7A3E16" /><stop offset="1" stopColor="#C27A36" /></linearGradient>
    <linearGradient id="fsConsulta" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3A4E48" /><stop offset="0.3" stopColor="#E9DCC2" /><stop offset="1" stopColor="#D2BC96" /></linearGradient>
    <linearGradient id="fsNevera" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#F2F6F6" /><stop offset="1" stopColor="#B8C6CA" /></linearGradient>
    <linearGradient id="fsTela" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#FF8A6A" /><stop offset="1" stopColor="#C8402A" /></linearGradient>
    <pattern id="fsCuadros" width="160" height="160" patternUnits="userSpaceOnUse">
      <rect width="160" height="160" fill="#F7EBD3" />
      <rect width="80" height="160" fill="#FF8A6A" opacity="0.42" />
      <rect width="160" height="80" fill="#FF8A6A" opacity="0.42" />
      <path d="M0 20 H160 M0 60 H160 M0 100 H160 M0 140 H160" stroke="#fff" strokeWidth="2" opacity="0.18" />
    </pattern>
  </defs>
);

// ───────────────────────── personajes: nuez, almendra, avellana ─────────────────────────
type Fruto = {t: number; x: number; y: number; s?: number; r?: number; boca?: Boca; mx?: number; my?: number; cara?: boolean; f?: boolean; brazo?: number; aplaude?: number; encoge?: number};
// Bracitos: brazo sube el derecho (saludo / pulgar), aplaude junta las dos manos, encoge sube las dos (no sé)
const Brazos: React.FC<{t: number; w: number; y: number; brazo: number; aplaude: number; encoge: number; c: string}> = ({t, w, y, brazo, aplaude, encoge, c}) => {
  const ap = aplaude > 0 ? Math.abs(Math.sin(t * 13)) * aplaude : 0;
  const hI: P = aplaude > 0 ? {x: lerp(-w - 30, -26, ap), y: y - 20} : {x: lerp(-w - 34, -w - 60, encoge), y: lerp(y + 44, y - 50, encoge)};
  const hD: P = aplaude > 0 ? {x: lerp(w + 30, 26, ap), y: y - 20} : {x: lerp(w + 34, w + 56, Math.max(brazo, encoge)), y: lerp(y + 44, y - 80 + Math.sin(t * 9) * 12 * brazo, Math.max(brazo, encoge))};
  const uno = (sx: number, h: P, k: string) => (
    <g key={k}>
      <path d={`M${sx * w * 0.86} ${y} Q${sx * (w + 26)} ${y + 6} ${h.x} ${h.y}`} stroke={c} strokeWidth={13} fill="none" strokeLinecap="round" />
      <circle cx={h.x} cy={h.y} r={15} fill={c} />
    </g>
  );
  return <g>{uno(-1, hI, 'i')}{uno(1, hD, 'd')}</g>;
};
const NUEZ = 'M0 -112 C10 -104 30 -102 52 -92 C92 -74 108 -36 108 4 C108 62 64 102 0 104 C-64 102 -108 62 -108 4 C-108 -36 -92 -74 -52 -92 C-30 -102 -10 -104 0 -112 Z';
const ARRUGA = ['M-84 -44 C-64 -36 -76 -12 -56 -2 C-36 8 -56 30 -36 46', 'M-62 -80 C-46 -66 -62 -50 -42 -40', 'M-96 22 C-76 32 -86 54 -64 72', 'M-30 -96 C-24 -80 -36 -70 -26 -56', 'M-40 70 C-30 80 -36 90 -24 96'];
const Nuez: React.FC<Fruto> = ({t, x, y, s = 1, r = 0, boca = 'feliz', mx = 0, my = 0, cara = true, f = true, brazo = 0, aplaude = 0, encoge = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <g filter={f ? 'url(#fsVCasc)' : undefined}>
      <path d={NUEZ} fill="url(#fsNuez)" />
      {[1, -1].map((sx) => <g key={sx} transform={`scale(${sx} 1)`}>{ARRUGA.map((d, i) => <path key={i} d={d} stroke="#8A5524" strokeWidth={7} fill="none" strokeLinecap="round" opacity={0.55} />)}</g>)}
      <path d="M0 -112 C-7 -60 7 -20 0 20 C-7 60 5 84 0 104" stroke="#6A3A14" strokeWidth={9} fill="none" strokeLinecap="round" />
    </g>
    <path d="M5 -104 C-1 -60 11 -20 5 18" stroke="#FBE2B0" strokeWidth={3} fill="none" opacity={0.6} />
    {cara ? <><Brazos t={t} w={100} y={26} brazo={brazo} aplaude={aplaude} encoge={encoge} c="#6A3A16" /><Cara t={t + x * 0.003} y={4} s={0.4} sep={74} mx={mx} my={my} boca={boca} /></> : null}
  </g>
);
const ALM = 'M0 -124 C34 -100 70 -36 68 30 C66 86 36 112 0 112 C-36 112 -66 86 -68 30 C-70 -36 -34 -100 0 -124 Z';
const Almendra: React.FC<Fruto> = ({t, x, y, s = 1, r = 0, boca = 'feliz', mx = 0, my = 0, cara = true, f = true, brazo = 0, aplaude = 0, encoge = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <g filter={f ? 'url(#fsVPiel)' : undefined}>
      <path d={ALM} fill="url(#fsAlm)" />
      {Array.from({length: 26}, (_, i) => { const yy = -96 + rnd(i, 61) * 196; const half = yy < -36 ? (yy + 124) * 0.66 : 60; return <ellipse key={i} cx={(rnd(i, 62) - 0.5) * 1.6 * half} cy={yy} rx={5} ry={3} fill="#5A2C10" opacity={0.35} />; })}
      <path d="M0 -120 C-22 -60 -26 40 -8 108" stroke="#7A3E18" strokeWidth={4} fill="none" opacity={0.4} />
    </g>
    {cara ? <><Brazos t={t} w={62} y={34} brazo={brazo} aplaude={aplaude} encoge={encoge} c="#6A3616" /><Cara t={t + 0.7 + x * 0.003} y={20} s={0.33} sep={74} mx={mx} my={my} boca={boca} /></> : null}
  </g>
);
const AVE = 'M0 -98 C16 -86 74 -60 80 4 C84 56 46 86 0 86 C-46 86 -84 56 -80 4 C-74 -60 -16 -86 0 -98 Z';
const Avellana: React.FC<Fruto> = ({t, x, y, s = 1, r = 0, boca = 'feliz', mx = 0, my = 0, cara = true, f = true, brazo = 0, aplaude = 0, encoge = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <g filter={f ? 'url(#fsVPiel)' : undefined}>
      <path d={AVE} fill="url(#fsAve)" />
      {[-46, -22, 22, 46].map((xx, i) => <path key={i} d={`M0 -94 C${xx * 0.6} -60 ${xx} -10 ${xx * 0.9} 60`} stroke="#4A2208" strokeWidth={4} fill="none" opacity={0.35} />)}
      <path d="M-62 46 C-40 92 40 92 62 46 C30 62 -30 62 -62 46 Z" fill="url(#fsAveCap)" />
      {[-30, -10, 10, 30].map((xx) => <circle key={xx} cx={xx} cy={70 + Math.abs(xx) * -0.2} r={3} fill="#A88050" opacity={0.6} />)}
    </g>
    {cara ? <><Brazos t={t} w={74} y={20} brazo={brazo} aplaude={aplaude} encoge={encoge} c="#5A2E12" /><Cara t={t + 1.3 + x * 0.003} y={0} s={0.31} sep={74} mx={mx} my={my} boca={boca} /></> : null}
  </g>
);
// Montón de frutos secos sin cara (un solo filtro)
const Monton: React.FC<{t: number; w?: number; n?: number; y?: number; s?: number; seed?: number}> = ({t, w = 240, n = 14, y = 0, s = 0.34, seed = 0}) => (
  <g filter="url(#fsVPiel)">
    {Array.from({length: n}, (_, i) => {
      const k = (i + seed) % 3, xx = (rnd(i, 51 + seed) - 0.5) * 2 * w, yy = y - rnd(i, 52 + seed) * 46 + Math.abs(xx) * 0.06;
      const p = {t, x: xx, y: yy, s: s * (0.9 + rnd(i, 53) * 0.25), r: (rnd(i, 54 + seed) - 0.5) * 90, cara: false, f: false};
      return k === 0 ? <Nuez key={i} {...p} /> : k === 1 ? <Almendra key={i} {...p} /> : <Avellana key={i} {...p} />;
    })}
  </g>
);
// Cuenco de madera visto de frente; children = lo de dentro (en coordenadas del cuenco, borde en y 0)
const Cuenco: React.FC<{x: number; y: number; s?: number; children?: React.ReactNode}> = ({x, y, s = 1, children}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse rx={302} ry={58} fill="#5A3014" />
    <ellipse cy={8} rx={282} ry={46} fill="#2E1606" />
    {children}
    <g filter="url(#fsVMad)">
      <path d="M-304 0 C-296 160 -160 230 0 230 C160 230 296 160 304 0 C240 50 120 62 0 62 C-120 62 -240 50 -304 0 Z" fill="url(#fsMadera)" />
    </g>
    {[0, 1, 2, 3].map((i) => <path key={i} d={`M${-268 + i * 26} ${70 + i * 38} C-100 ${112 + i * 38} 100 ${112 + i * 38} ${268 - i * 26} ${70 + i * 38}`} stroke="#6A3812" strokeWidth={3} opacity={0.35} fill="none" />)}
    <path d="M-300 2 C-240 52 -120 64 0 64 C120 64 240 52 300 2" stroke="#F4C890" strokeWidth={6} fill="none" opacity={0.75} />
  </g>
);
type TrioP = {t: number; x: number; y: number; s?: number; bN?: Boca; bA?: Boca; bV?: Boca; mx?: number; my?: number; salta?: number; aplaude?: number; brazo?: number; encoge?: number; asienteN?: number};
const TrioCuenco: React.FC<TrioP> = ({t, x, y, s = 1, bN = 'feliz', bA = 'feliz', bV = 'feliz', mx = 0, my = 0, salta = 0, aplaude = 0, brazo = 0, encoge = 0, asienteN = 0}) => (
  <Cuenco x={x} y={y} s={s}>
    <Monton t={t} w={230} n={12} y={-6} />
    <Almendra t={t} x={-170} y={-70 - salta * 30} s={0.78} r={-10 + Math.sin(t * 2.2) * 4} boca={bA} mx={mx} my={my} aplaude={aplaude} encoge={encoge} />
    <Avellana t={t} x={170} y={-50 - salta * 20} s={0.74} r={8 + Math.sin(t * 2.6 + 1) * 4} boca={bV} mx={mx} my={my} aplaude={aplaude} />
    <Nuez t={t} x={0} y={-96 - salta * 50} s={0.95} r={Math.sin(t * 1.8) * 3 + Math.sin(t * 16) * 6 * asienteN} boca={bN} mx={mx} my={my + asienteN * Math.sin(t * 16) * 0.5} aplaude={aplaude} brazo={brazo} />
    <Monton t={t} w={250} n={7} y={36} seed={5} />
  </Cuenco>
);

// ───────────────────────── objetos del tiempo ─────────────────────────
const Calendario: React.FC<{t: number; x: number; y: number; s?: number; num: string; mes?: string; hoy?: number; pasa?: number; r?: number; ts?: number}> = ({x, y, s = 1, num, mes = 'DIC', hoy = 0, pasa = 0, r = 0, ts = 300}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <rect x={-256} y={-292} width={540} height={630} rx={26} fill="#000" opacity={0.28} />
    <g filter="url(#fsVPapel)">
      <rect x={-270} y={-310} width={540} height={630} rx={26} fill="url(#fsHoja)" />
      <rect x={-270} y={-310} width={540} height={130} rx={26} fill={CORAL} />
      <rect x={-270} y={-210} width={540} height={30} fill={CORAL} />
    </g>
    <Txt x={0} y={-224} s={66} c="#fff" ls={4}>{mes}</Txt>
    {[-180, -60, 60, 180].map((xx) => <g key={xx}><rect x={xx - 10} y={-338} width={20} height={58} rx={10} fill="#33454C" /><rect x={xx - 5} y={-334} width={6} height={40} rx={3} fill="#fff" opacity={0.4} /></g>)}
    <Txt x={0} y={ts * 0.36} s={ts} c={PETO}>{num}</Txt>
    {Array.from({length: 7}, (_, i) => <rect key={i} x={-210 + i * 62} y={238} width={44} height={44} rx={8} fill={i === 3 ? CORAL : '#E2D2B0'} opacity={0.8} />)}
    {hoy > 0 ? <circle cx={0} cy={0} r={180 * back(hoy)} fill="none" stroke={CORAL} strokeWidth={18} /> : null}
    {pasa > 0 && pasa < 1 ? <path d={`M-262 -180 L262 -180 L262 ${-180 + 500 * (1 - pasa)} Q0 ${-180 + 560 * (1 - pasa)} -262 ${-180 + 500 * (1 - pasa)} Z`} fill="#FFFDF5" stroke="#D8C49E" strokeWidth={4} /> : null}
  </g>
);
const HojaVuela: React.FC<{x: number; y: number; r?: number; s?: number; num: string; o?: number; ts?: number; luz?: number}> = ({x, y, r = 0, s = 1, num, o = 1, ts = 96, luz = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} opacity={o}>
    {luz > 0 ? <circle r={170} fill="url(#fsHalo)" opacity={luz} /> : null}
    <rect x={-84} y={-98} width={180} height={210} rx={12} fill="#000" opacity={0.22} />
    <rect x={-90} y={-105} width={180} height={210} rx={12} fill="url(#fsHoja)" />
    <rect x={-90} y={-105} width={180} height={46} rx={12} fill={CORAL} />
    <rect x={-90} y={-74} width={180} height={15} fill={CORAL} />
    <Txt x={0} y={30 + ts * 0.36} s={ts} c={PETO}>{num}</Txt>
  </g>
);
const Reloj: React.FC<{t: number; x: number; y: number; s?: number; vel?: number; boca?: Boca; mx?: number; my?: number}> = ({t, x, y, s = 1, vel = 1, boca = 'o', mx = 0, my = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <g filter="url(#fsVLiso)"><circle r={150} fill={CORAL} /><circle r={124} fill="#FFF8EA" /></g>
    {Array.from({length: 12}, (_, i) => <rect key={i} x={-4} y={-118} width={8} height={i % 3 ? 14 : 26} rx={4} fill={PETO} transform={`rotate(${i * 30})`} />)}
    <Cara t={t + 0.4} y={40} s={0.34} sep={84} boca={boca} mx={mx} my={my} />
    <g transform={`rotate(${t * vel * 360})`}><rect x={-5} y={-100} width={10} height={100} rx={5} fill={PETO} /></g>
    <g transform={`rotate(${t * vel * 30 + 120})`}><rect x={-7} y={-64} width={14} height={64} rx={7} fill={CORAL} /></g>
    <circle r={13} fill={PETO} />
  </g>
);
const Taza: React.FC<{t: number; x: number; y: number; s?: number}> = ({t, x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <Sombra x={0} y={72} rx={100} o={0.7} />
    <Vaho t={t} x={0} y={-90} w={60} n={5} alto={240} o={0.4} />
    <g filter="url(#fsVLiso)">
      <path d="M70 -50 C134 -50 134 30 66 30" stroke={CREMA} strokeWidth={18} fill="none" />
      <path d="M-80 -80 L80 -80 L66 60 C60 84 -60 84 -66 60 Z" fill={CREMA} />
    </g>
    <ellipse cy={-80} rx={80} ry={16} fill="#5A2E14" />
    <path d="M-72 -20 L72 -20" stroke={CORAL} strokeWidth={12} opacity={0.85} />
  </g>
);
// Espermatozoide estilizado: cabeza ovalada con carita (que siempre queda derecha) y cola que ondula
const Esperma: React.FC<{t: number; x: number; y: number; s?: number; r?: number; o?: number; nit?: number; fase?: number; boca?: Boca; vel?: number; cola?: number; mx?: number}> = ({t, x, y, s = 1, r = 0, o = 1, nit = 1, fase = 0, boca = 'feliz', vel = 8, cola = 1, mx = 1}) => {
  const pts: string[] = [];
  for (let i = 0; i <= 18; i++) { const u = i / 18; pts.push(`${(-40 - u * 180 * cola).toFixed(1)} ${(Math.sin(u * 7 - t * vel + fase) * (4 + u * 24) * (vel > 0.5 ? 1 : 0.35)).toFixed(1)}`); }
  const d = `M${pts.join(' L')}`;
  const col = nit > 0.5 ? '#CBEBFB' : '#DDE3E8';
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
      <g transform={`rotate(${r})`}>
        <path d={d} stroke={col} strokeWidth={9} fill="none" strokeLinecap="round" />
        <path d={`M${pts.slice(0, 7).join(' L')}`} stroke={col} strokeWidth={15} fill="none" strokeLinecap="round" />
        <ellipse rx={50} ry={37} fill={nit > 0.5 ? 'url(#fsEsp)' : 'url(#fsEspP)'} />
        <ellipse cx={-10} cy={-14} rx={20} ry={9} fill="#fff" opacity={0.55} />
      </g>
      <Cara t={t + fase} x={0} y={-4} s={0.21} sep={80} boca={boca} mx={mx} />
    </g>
  );
};

// Persona: una cabeza, dos brazos (manoD/manoI en coordenadas locales), camiseta. y = cintura (borde de la encimera)
const Persona: React.FC<{t: number; x: number; y: number; s?: number; boca?: Boca; mx?: number; my?: number; caido?: number; manoD?: P; manoI?: P; camiseta?: string; ladeo?: number}> = ({t, x, y, s = 1, boca = 'feliz', mx = 0, my = 0, caido = 0, manoD, manoI, camiseta = '#3E9A5E', ladeo = 0}) => {
  const hy = caido * 26;
  const hD: P = manoD ?? {x: 160, y: -10};
  const hI: P = manoI ?? {x: -160, y: -10};
  const sD: P = {x: 112, y: -232 + hy}, sI: P = {x: -112, y: -232 + hy};
  const brazo = (sh: P, h: P, k: string) => {
    const m: P = {x: (sh.x + h.x) / 2 + (sh.x > 0 ? 34 : -34), y: (sh.y + h.y) / 2 + 12};
    return (
      <g key={k}>
        <path d={`M${sh.x} ${sh.y} Q${m.x} ${m.y} ${h.x} ${h.y}`} stroke="#E0A070" strokeWidth={38} fill="none" strokeLinecap="round" />
        <path d={`M${sh.x} ${sh.y} L${lerp(sh.x, m.x, 0.75)} ${lerp(sh.y, m.y, 0.75)}`} stroke={camiseta} strokeWidth={54} strokeLinecap="round" />
        <circle cx={h.x} cy={h.y} r={28} fill="#EBAE80" />
      </g>
    );
  };
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <g filter="url(#fsVLiso)">
        <rect x={-32} y={-300 + hy} width={64} height={70} rx={20} fill="#D2905F" />
        <path d={`M-156 40 C-156 -140 -146 ${-222 + hy} -104 ${-246 + hy} L104 ${-246 + hy} C146 ${-222 + hy} 156 -140 156 40 Z`} fill={camiseta} />
      </g>
      <path d={`M-44 ${-246 + hy} Q0 ${-204 + hy} 44 ${-246 + hy}`} stroke="#F0C8A0" strokeWidth={12} fill="none" strokeLinecap="round" />
      <g transform={`translate(0 ${-392 + hy * 1.5}) rotate(${ladeo})`}>
        <g filter="url(#fsVLiso)">
          <circle cx={-104} cy={14} r={22} fill="#E0A070" /><circle cx={104} cy={14} r={22} fill="#E0A070" />
          <circle r={106} fill="url(#fsPiel)" />
        </g>
        <path d="M-110 -4 C-116 -92 -52 -130 10 -126 C82 -122 118 -72 108 -4 C96 -48 64 -72 22 -68 C-20 -64 -72 -60 -110 -4 Z" fill="#3A2416" />
        <Cara t={t} y={14} s={0.5} sep={70} boca={boca} mx={mx} my={my} />
        {caido > 0.5 ? <path d="M-60 48 Q-35 60 -10 48 M10 48 Q35 60 60 48" stroke="#9A5A40" strokeWidth={5} opacity={0.6} fill="none" /> : null}
      </g>
      {brazo(sI, hI, 'i')}{brazo(sD, hD, 'd')}
    </g>
  );
};
const Picto: React.FC<{x: number; y: number; s?: number; c: string; o?: number}> = ({x, y, s = 1, c, o = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <circle cy={-62} r={21} fill="#F2C8A0" />
    <path d="M-29 0 C-29 -34 -18 -40 0 -40 C18 -40 29 -34 29 0 Z" fill={c} />
  </g>
);
const Bascula: React.FC<{x: number; y: number; s?: number; g: number}> = ({x, y, s = 1, g}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <Sombra x={0} y={6} rx={190} o={0.8} />
    <g filter="url(#fsVLiso)">
      <path d="M-160 0 L160 0 L138 -110 L-138 -110 Z" fill="url(#fsMetal)" />
      <ellipse cy={-122} rx={170} ry={22} fill="#E2E8EB" />
    </g>
    <rect x={-92} y={-92} width={184} height={66} rx={12} fill="#12302A" />
    <Txt x={0} y={-42} s={50} c="#9CFFB8">{`${Math.round(g)} g`}</Txt>
  </g>
);
const Lupa: React.FC<{x: number; y: number; s?: number; r?: number}> = ({x, y, s = 1, r = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <rect x={-14} y={60} width={28} height={130} rx={12} fill="#6A3A16" />
    <circle r={74} fill="#BFE8FF" opacity={0.3} />
    <circle r={74} fill="none" stroke="#33454C" strokeWidth={16} />
    <path d="M-40 -30 Q-30 -50 -6 -56" stroke="#fff" strokeWidth={8} fill="none" opacity={0.7} strokeLinecap="round" />
  </g>
);
const Avion: React.FC<{x: number; y: number; s?: number; r?: number}> = ({x, y, s = 1, r = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <path d="M-80 10 L90 -40 L-40 40 Z" fill="#FFB49E" />
    <path d="M-80 10 L90 -40 L-20 -4 Z" fill={CORAL} />
    <path d="M-20 -4 L90 -40 L-10 50 Z" fill="#E0482A" />
  </g>
);
const Sandwich: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cy={30} rx={170} ry={44} fill="url(#fsPlato)" />
    <ellipse cy={26} rx={130} ry={30} fill="#fff" opacity={0.6} />
    <g filter="url(#fsVPiel)">
      <path d="M-110 20 L0 -70 L110 20 Z" fill="#E8B46A" />
      <path d="M-104 10 Q-50 -6 0 8 Q50 -6 104 10 L110 24 L-110 24 Z" fill="#6BBA4A" />
      <path d="M-96 0 L96 0 L80 10 L-80 10 Z" fill="url(#fsTomate)" />
      <path d="M-100 -4 L0 -84 L100 -4 Z" fill="#F2C47E" />
    </g>
    <path d="M-80 -10 L0 -74 L80 -10" stroke="#B8742E" strokeWidth={6} fill="none" opacity={0.6} />
  </g>
);
const Vaso: React.FC<{t: number; x: number; y: number; s?: number; boca?: Boca; mx?: number; my?: number; cara?: boolean}> = ({t, x, y, s = 1, boca = 'triste', mx = 0, my = 0, cara = true}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <Sombra x={0} y={4} rx={80} o={0.6} />
    <path d="M-66 -200 L66 -200 L54 0 L-54 0 Z" fill="#CFEFFF" opacity={0.35} />
    <path d="M-60 -120 L60 -120 L54 0 L-54 0 Z" fill="#8FD0F0" opacity={0.6} />
    <path d="M-66 -200 L66 -200 L54 0 L-54 0 Z" fill="url(#fsVidrio)" stroke="#fff" strokeWidth={4} strokeOpacity={0.6} />
    {cara ? <Cara t={t + 0.2} y={-80} s={0.3} sep={80} boca={boca} mx={mx} my={my} /> : null}
  </g>
);
const Tarro: React.FC<{t: number; x: number; y: number; s?: number; lleno?: number; tapa?: number; polvo?: number; children?: React.ReactNode}> = ({t, x, y, s = 1, lleno = 1, tapa = 0, polvo = 0, children}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <Sombra x={0} y={6} rx={190} o={0.8} />
    <rect x={-160} y={-400} width={320} height={400} rx={44} fill="#DFF4F6" opacity={0.16} />
    {lleno > 0 ? <g>
      {Array.from({length: Math.round(lleno * 4)}, (_, row) => <g key={row} transform={`translate(0 ${-34 - row * 62})`}><Monton t={t} w={110} n={6} y={0} s={0.3} seed={row * 3} /></g>)}
    </g> : null}
    {children}
    <rect x={-160} y={-400} width={320} height={400} rx={44} fill="url(#fsVidrio)" stroke="#fff" strokeWidth={5} strokeOpacity={0.55} />
    {polvo > 0 ? <g opacity={polvo}>{Array.from({length: 26}, (_, i) => <circle key={i} cx={-140 + rnd(i, 91) * 280} cy={-390 + rnd(i, 92) * 380} r={3 + rnd(i, 93) * 4} fill="#C8C0A8" />)}<path d="M120 -400 L160 -330 M100 -400 L160 -360 M140 -400 L160 -380" stroke="#E8E8E8" strokeWidth={2} opacity={0.7} /></g> : null}
    <g transform={`translate(${tapa * 60} ${-tapa * 220}) rotate(${tapa * 30})`}>
      <g filter="url(#fsVMad)"><rect x={-150} y={-452} width={300} height={62} rx={18} fill="url(#fsMadera)" /></g>
    </g>
  </g>
);
const Nevera: React.FC<{x: number; y: number; s?: number; children?: React.ReactNode}> = ({x, y, s = 1, children}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <g filter="url(#fsVLiso)">
      <rect x={0} y={0} width={360} height={1100} rx={36} fill="url(#fsNevera)" />
    </g>
    <path d="M0 400 H360" stroke="#8A9AA0" strokeWidth={6} />
    <rect x={30} y={180} width={18} height={160} rx={9} fill="#8A9AA0" /><rect x={30} y={460} width={18} height={200} rx={9} fill="#8A9AA0" />
    {children}
  </g>
);

// ───────────────────────── fondos ─────────────────────────
// Cocina azul petróleo con ventana: luz de mañana en diagonal (noche: luna y lámpara; calido: luz dorada)
const BgCocina: React.FC<{t: number; noche?: number; calido?: number; enc?: number}> = ({t, noche = 0, calido = 0, enc = 1320}) => {
  const dia = 1 - noche;
  return (
    <g>
      <rect x={-500} y={-500} width={2080} height={3000} fill="url(#fsPared)" />
      {noche > 0 ? <rect x={-500} y={-500} width={2080} height={3000} fill="url(#fsParedN)" opacity={noche} /> : null}
      <rect x={60} y={520} width={380} height={500} rx={20} fill={noche > 0.5 ? '#122546' : 'url(#fsCielo)'} />
      {noche > 0.5 ? <g><circle cx={330} cy={640} r={44} fill="#F4F0DC" /><circle cx={348} cy={628} r={40} fill="#122546" />{[0, 1, 2, 3, 4].map((i) => <circle key={i} cx={110 + rnd(i, 7) * 300} cy={570 + rnd(i, 8) * 260} r={4} fill="#fff" opacity={0.5 + 0.4 * Math.sin(t * 2 + i)} />)}</g>
        : <circle cx={170} cy={860} r={150} fill="url(#fsHalo)" />}
      <path d="M60 930 Q160 870 260 920 T440 900 L440 1020 L60 1020 Z" fill={noche > 0.5 ? '#1C3434' : '#7FB08A'} opacity={0.8} />
      <path d="M60 970 Q200 930 300 975 T440 960 L440 1020 L60 1020 Z" fill={noche > 0.5 ? '#142828' : '#5E9A6A'} opacity={0.9} />
      <rect x={60} y={520} width={380} height={500} rx={20} fill="none" stroke={CREMA} strokeWidth={22} />
      <path d="M250 520 V1020 M60 760 H440" stroke={CREMA} strokeWidth={14} />
      <rect x={36} y={1012} width={428} height={30} rx={8} fill={CREMA} />
      <path d={`M24 496 Q${70 + Math.sin(t * 1.3) * 14} 760 ${36 + Math.sin(t * 1.3 + 1) * 18} 1046 L126 1046 Q${124 + Math.sin(t * 1.3) * 12} 760 112 496 Z`} fill={CORAL} opacity={0.88} />
      <path d={`M60 520 Q${80 + Math.sin(t * 1.3) * 10} 760 70 1040`} stroke="#fff" strokeWidth={5} opacity={0.2} fill="none" />
      {dia > 0 ? <path d="M70 540 L440 520 L1400 1720 L560 1860 Z" fill="url(#fsRayo)" opacity={dia * (0.6 + calido * 0.35)} /> : null}
      {dia > 0 ? Array.from({length: 12}, (_, i) => { const q = (t * 0.06 + rnd(i, 21)) % 1; return <circle key={i} cx={260 + q * 600 + rnd(i, 22) * 200} cy={620 + q * 760 + Math.sin(t + i) * 20} r={3 + rnd(i, 23) * 4} fill="#FFF0C8" opacity={0.45 * dia} />; }) : null}
      <g filter="url(#b8)" opacity={0.75}>
        <rect x={590} y={720} width={520} height={20} fill="#3A2A1E" />
        {[0, 1, 2].map((i) => <rect key={i} x={630 + i * 110} y={620 - i * 12} width={78} height={100 + i * 12} rx={18} fill={['#E9D8B4', '#D29447', '#8FB8A8'][i]} opacity={0.75} />)}
        <path d="M980 720 L1000 640 L1060 640 L1080 720 Z" fill="#C8643A" />
        {Array.from({length: 7}, (_, i) => <ellipse key={i} cx={1030 + Math.cos(i) * 50} cy={600 - Math.abs(Math.sin(i)) * 60} rx={42} ry={16} fill="#5E9A55" transform={`rotate(${i * 26 - 70} ${1030 + Math.cos(i) * 50} ${600 - Math.abs(Math.sin(i)) * 60})`} />)}
      </g>
      <g opacity={0.55}>
        <rect x={-500} y={1060} width={2080} height={enc - 1060} fill="#2A7C8C" opacity={0.45} />
        {Array.from({length: 4}, (_, r) => <path key={`h${r}`} d={`M-500 ${1060 + r * 70} H1580`} stroke="#BFE2E6" strokeWidth={4} opacity={0.5} />)}
        {Array.from({length: 16}, (_, i) => <path key={`v${i}`} d={`M${-40 + i * 80} 1060 V${enc}`} stroke="#BFE2E6" strokeWidth={4} opacity={0.5} />)}
      </g>
      {noche > 0 ? <g opacity={noche}><circle cx={780} cy={600} r={340} fill="url(#fsHalo)" opacity={0.7} /><path d="M780 400 V520" stroke="#222" strokeWidth={4} /><path d="M720 560 Q780 500 840 560 Z" fill="#E8B048" /></g> : null}
      <rect x={-500} y={enc} width={2080} height={64} fill="url(#fsEncimera)" />
      <rect x={-500} y={enc} width={2080} height={64} fill="#fff" filter="url(#madera)" opacity={0.45} />
      <rect x={-500} y={enc - 2} width={2080} height={8} fill="#FFE2B8" opacity={0.7} />
      <rect x={-500} y={enc + 64} width={2080} height={1200} fill="#0A2F3A" />
      {[0, 1, 2, 3].map((i) => <g key={i}><rect x={-20 + i * 290} y={enc + 90} width={260} height={600} rx={14} fill="#0E3C48" /><rect x={90 + i * 290} y={enc + 120} width={40} height={10} rx={5} fill="#C9A06A" /></g>)}
      {calido > 0 ? <rect x={-500} y={-500} width={2080} height={3000} fill="#FFB060" opacity={calido * 0.1} /> : null}
      {noche > 0 ? <rect x={-500} y={-500} width={2080} height={3000} fill="#05102A" opacity={noche * 0.22} /> : null}
    </g>
  );
};
// Laboratorio oscuro: azul petróleo con rayas de luz y motas
const BgLab: React.FC<{t: number}> = ({t}) => (
  <g>
    <rect x={-500} y={-500} width={2080} height={3000} fill={PETO} />
    <circle cx={540} cy={960} r={900} fill="#16596A" opacity={0.55} filter="url(#b22)" />
    {Array.from({length: 7}, (_, i) => <path key={i} d={`M${-300 + i * 260 + ((t * 30) % 260)} 300 l500 1500`} stroke="#9FE0F0" strokeWidth={30 + i * 6} opacity={0.035} />)}
    {Array.from({length: 22}, (_, i) => <circle key={i} cx={rnd(i, 31) * 1080 + Math.sin(t + i) * 16} cy={((rnd(i, 32) * 1700 - t * (16 + rnd(i, 33) * 22)) % 1700 + 1700) % 1700 + 300} r={3 + rnd(i, 34) * 6} fill="#BFF0FF" opacity={0.18} />)}
  </g>
);
// Mantel de cuadros visto desde arriba, con la mancha de luz de la ventana
const BgMantel: React.FC<{t: number}> = ({t}) => (
  <g>
    <rect x={-500} y={-500} width={2080} height={3000} fill="url(#fsCuadros)" />
    <path d={`M${-300 + Math.sin(t * 0.5) * 20} 300 L700 200 L1300 1500 L200 1700 Z`} fill="#FFF3C8" opacity={0.22} />
    <rect x={-500} y={-500} width={2080} height={1000} fill={PETO} opacity={0.55} />
    <rect x={-500} y={-500} width={2080} height={3000} fill="url(#gVin2)" />
  </g>
);
// Sala del ensayo: azul claro, zócalo, mapa de la península en la pared
const ESPANA = 'M-190 -120 L-90 -150 L20 -140 L120 -130 L190 -96 L176 -60 L120 -20 L96 30 L110 70 L60 116 L-20 140 L-80 124 L-130 136 L-186 110 L-170 50 L-176 -10 L-206 -60 Z';
const BgSala: React.FC<{t: number; punto?: number}> = ({t, punto = 0}) => (
  <g>
    <rect x={-500} y={-500} width={2080} height={3000} fill="url(#fsSala)" />
    {Array.from({length: 9}, (_, i) => <rect key={i} x={-60 + i * 140} y={300} width={6} height={1200} fill="#fff" opacity={0.06} />)}
    <g transform="translate(790 690)">
      <rect x={-250} y={-190} width={500} height={380} rx={20} fill="#F4EEDD" />
      <rect x={-250} y={-190} width={500} height={380} rx={20} fill="none" stroke="#6A4A2A" strokeWidth={12} />
      <path d={ESPANA} fill="#F2B878" stroke="#B87838" strokeWidth={6} />
      <path d="M-170 -20 L-120 -20 L-130 60 L-176 100" stroke="#B87838" strokeWidth={4} fill="none" strokeDasharray="10 8" opacity={0.7} />
      {punto > 0 ? <g><circle cx={0} cy={0} r={18 * back(punto)} fill={CORAL} /><circle cx={0} cy={0} r={18 + 50 * clamp(punto)} fill="none" stroke={CORAL} strokeWidth={6} opacity={1 - clamp(punto)} /></g> : null}
    </g>
    <rect x={-500} y={1320} width={2080} height={1200} fill="#E8D8B8" />
    <rect x={-500} y={1320} width={2080} height={1200} fill="#fff" filter="url(#madera)" opacity={0.4} />
    <rect x={-500} y={1312} width={2080} height={14} fill="#FFFFFF" opacity={0.6} />
    <circle cx={200} cy={620} r={260} fill="#fff" opacity={0.12} filter="url(#b22)" />
    {Array.from({length: 8}, (_, i) => <circle key={i} cx={rnd(i, 41) * 1080} cy={600 + ((rnd(i, 42) * 700 + t * 20) % 700)} r={4} fill="#fff" opacity={0.3} />)}
  </g>
);
// Mesa cálida ámbar (envío)
const BgAmbar: React.FC<{t: number}> = ({t}) => (
  <g>
    <rect x={-500} y={-500} width={2080} height={3000} fill="url(#fsAmbar)" />
    <rect x={-500} y={700} width={2080} height={2000} fill="#fff" filter="url(#madera)" opacity={0.5} />
    <circle cx={850} cy={600} r={420} fill="url(#fsHalo)" />
    {Array.from({length: 10}, (_, i) => <circle key={i} cx={rnd(i, 71) * 1200 + Math.sin(t * 0.5 + i) * 14} cy={560 + rnd(i, 72) * 900} r={30 + rnd(i, 73) * 50} fill="url(#gBok)" opacity={0.3} />)}
  </g>
);
// Consulta: pared crema, tablón de corcho y cruz verde
const BgConsulta: React.FC<{t: number}> = ({t}) => (
  <g>
    <rect x={-500} y={-500} width={2080} height={3000} fill="url(#fsConsulta)" />
    <rect x={-500} y={1180} width={2080} height={40} fill="#B89A70" />
    <rect x={-500} y={1220} width={2080} height={1200} fill="#C8E0D8" opacity={0.7} />
    <g transform="translate(150 820)" filter="url(#b8)" opacity={0.9}>
      <rect x={-140} y={-200} width={280} height={360} rx={14} fill="#C89A62" />
      {[0, 1, 2, 3].map((i) => <rect key={i} x={-110 + (i % 2) * 120} y={-170 + Math.floor(i / 2) * 160} width={100} height={120} fill={['#FFF6B0', '#BFE8FF', '#FFD0C8', '#E0F8D0'][i]} transform={`rotate(${(rnd(i, 3) - 0.5) * 12})`} />)}
    </g>
    <g transform="translate(930 640)">
      <circle r={90} fill="url(#fsHaloV)" opacity={0.6 + 0.1 * Math.sin(t * 2)} />
      <path d="M-22 -60 H22 V-22 H60 V22 H22 V60 H-22 V22 H-60 V-22 H-22 Z" fill={HOJA} />
    </g>
    <path d="M800 1180 Q840 1000 820 900 M820 1180 Q860 1040 900 960 M810 1180 Q780 1060 740 1000" stroke="#4A8A4A" strokeWidth={10} fill="none" />
    <circle cx={560} cy={600} r={300} fill="#FFF6DC" opacity={0.25} filter="url(#b22)" />
  </g>
);

// ───────────────────────── piezas de escena ─────────────────────────
const Etiqueta: React.FC<{x: number; y: number; texto: string; k: number; c?: string; tinta?: string; s?: number}> = ({x, y, texto, k, c = CORAL, tinta = '#fff', s = 1}) => {
  if (k <= 0) return null;
  const w = texto.length * 31 + 76;
  return (
    <g transform={`translate(${x} ${y}) scale(${back(k) * s})`}>
      <rect x={-w / 2 + 8} y={-38} width={w} height={96} rx={48} fill="#000" opacity={0.25} />
      <rect x={-w / 2} y={-48} width={w} height={96} rx={48} fill={c} />
      <rect x={-w / 2 + 20} y={-40} width={w - 40} height={22} rx={11} fill="#fff" opacity={0.2} />
      <Txt x={0} y={19} s={56} c={tinta}>{texto}</Txt>
    </g>
  );
};
const Lente: React.FC<{x: number; y: number; r: number; id: string; children: React.ReactNode}> = ({x, y, r, id, children}) => (
  <g>
    <circle cx={x + 16} cy={y + 22} r={r + 40} fill="#000" opacity={0.35} />
    <circle cx={x} cy={y} r={r + 36} fill="#0A1E24" />
    <clipPath id={id}><circle cx={x} cy={y} r={r} /></clipPath>
    <g clipPath={`url(#${id})`}>
      <circle cx={x} cy={y} r={r} fill="url(#fsLente)" />
      {children}
      <ellipse cx={x - r * 0.35} cy={y - r * 0.5} rx={r * 0.5} ry={r * 0.2} fill="#fff" opacity={0.1} transform={`rotate(-30 ${x - r * 0.35} ${y - r * 0.5})`} />
    </g>
    <circle cx={x} cy={y} r={r + 17} fill="none" stroke="#A9BEC4" strokeWidth={22} />
    <circle cx={x} cy={y} r={r + 31} fill="none" stroke="#3E555C" strokeWidth={8} />
    <path d={`M${x - r * 0.9} ${y - r * 0.55} A${r + 17} ${r + 17} 0 0 1 ${x - r * 0.2} ${y - r - 10}`} stroke="#fff" strokeWidth={6} fill="none" opacity={0.5} strokeLinecap="round" />
  </g>
);
// Túbulo en corte: anillos de células por fuera y espermatozoides con la cola hacia el centro
const Tubulo: React.FC<{t: number; x: number; y: number; s?: number; vel?: number}> = ({t, x, y, s = 1, vel = 8}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <circle r={360} fill="#E89AB0" />
    <circle r={330} fill="#F2B4C4" />
    {Array.from({length: 22}, (_, i) => { const a = (i / 22) * Math.PI * 2; return <g key={i} transform={`translate(${Math.cos(a) * 284} ${Math.sin(a) * 284})`}><circle r={42} fill="#F8CCD8" stroke="#D88AA4" strokeWidth={4} /><circle r={17} fill="#A8507A" /><circle cx={-5} cy={-6} r={5} fill="#fff" opacity={0.4} /></g>; })}
    {Array.from({length: 18}, (_, i) => { const a = (i / 18) * Math.PI * 2 + 0.17; return <g key={i} transform={`translate(${Math.cos(a) * 214} ${Math.sin(a) * 214})`}><circle r={27} fill="#FBDDE4" stroke="#E0A0B4" strokeWidth={3} /><circle r={10} fill="#B86A90" /></g>; })}
    <circle r={160} fill="#FFF3F5" />
    {Array.from({length: 9}, (_, i) => { const a = (i / 9) * Math.PI * 2 + 0.3; return <Esperma key={i} t={t} x={Math.cos(a) * 170} y={Math.sin(a) * 170} s={0.55} r={(a * 180) / Math.PI} fase={i} vel={vel} cola={0.75} boca={i % 3 ? 'feliz' : 'o'} mx={-Math.cos(a)} />; })}
  </g>
);
const Lapiz: React.FC<{x: number; y: number; r?: number; s?: number}> = ({x, y, r = 0, s = 1}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <path d="M0 0 L24 -44 L-24 -44 Z" fill="#F2D2A0" /><path d="M0 0 L8 -15 L-8 -15 Z" fill="#333" />
    <rect x={-24} y={-300} width={48} height={256} fill="#F2B533" />
    <rect x={-24} y={-300} width={16} height={256} fill="#FFD466" />
    <rect x={-24} y={-344} width={48} height={44} rx={10} fill="#FF8FA8" />
  </g>
);
// Cuenco visto desde arriba (lleno de frutos secos)
const CuencoTop: React.FC<{t: number; x: number; y: number; s?: number; children?: React.ReactNode}> = ({t, x, y, s = 1, children}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <circle cx={20} cy={30} r={304} fill="#3A1A08" opacity={0.35} />
    <g filter="url(#fsVMad)"><circle r={290} fill="url(#fsMadera)" /></g>
    <circle r={240} fill="#3E1E08" />
    <g filter="url(#fsVPiel)">{Array.from({length: 30}, (_, i) => { const a = rnd(i, 81) * Math.PI * 2, rr = Math.sqrt(rnd(i, 82)) * 200; const p = {t, x: Math.cos(a) * rr, y: Math.sin(a) * rr, s: 0.36, r: rnd(i, 83) * 360, cara: false, f: false}; const k = i % 3; return k === 0 ? <Nuez key={i} {...p} /> : k === 1 ? <Almendra key={i} {...p} /> : <Avellana key={i} {...p} />; })}</g>
    {children}
  </g>
);
const Cuchara: React.FC<{t: number; x: number; y: number; r?: number; s?: number; carga?: number}> = ({t, x, y, r = 0, s = 1, carga = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <ellipse cx={30} cy={36} rx={110} ry={80} fill="#000" opacity={0.2} />
    <g filter="url(#fsVMad)"><rect x={60} y={-20} width={380} height={40} rx={20} fill="url(#fsMadera)" /><ellipse rx={100} ry={78} fill="url(#fsMadera)" /></g>
    <ellipse rx={78} ry={58} fill="#7A4420" />
    {carga > 0 ? <g transform={`scale(${back(carga)})`}><Monton t={t} w={40} n={5} y={10} s={0.3} seed={2} /></g> : null}
  </g>
);
const Bandeja: React.FC<{x: number; y: number; s?: number; children?: React.ReactNode}> = ({x, y, s = 1, children}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <Sombra x={0} y={60} rx={270} o={0.8} />
    <g filter="url(#fsVLiso)"><path d="M-230 -70 L230 -70 L262 56 L-262 56 Z" fill="#E9DCC0" /></g>
    <path d="M-210 -56 L210 -56 L236 44 L-236 44 Z" fill="#F5EBD6" />
    {children}
  </g>
);
const Arena: React.FC<{t: number; x: number; y: number; s?: number; k?: number}> = ({t, x, y, s = 1, k = 0.5}) => (
  <g transform={`translate(${x} ${y}) scale(${s}) rotate(${Math.sin(t * 2) * 3})`}>
    <path d="M-70 -110 L70 -110 L10 0 L70 110 L-70 110 L-10 0 Z" fill="#DFF4F8" opacity={0.3} />
    <path d={`M${-70 + 60 * k} ${-110 + 110 * k} L${70 - 60 * k} ${-110 + 110 * k} L10 0 L-10 0 Z`} fill="#F2C46A" />
    <path d={`M-70 110 L70 110 L${30 + 30 * (1 - k)} ${110 - 80 * k} L${-30 - 30 * (1 - k)} ${110 - 80 * k} Z`} fill="#F2C46A" />
    <path d="M-3 0 L3 0 L3 100 L-3 100 Z" fill="#F2C46A" opacity={0.8} />
    <path d="M-70 -110 L70 -110 L10 0 L70 110 L-70 110 L-10 0 Z" fill="none" stroke="#fff" strokeWidth={5} opacity={0.6} />
    <g filter="url(#fsVMad)"><rect x={-90} y={-134} width={180} height={28} rx={10} fill="url(#fsMadera)" /><rect x={-90} y={106} width={180} height={28} rx={10} fill="url(#fsMadera)" /></g>
  </g>
);
const Tic: React.FC<{x: number; y: number; k: number; s?: number; c?: string}> = ({x, y, k, s = 1, c = HOJA}) => k > 0 ? (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-40 0 L-12 30 L44 -36" stroke={c} strokeWidth={18} fill="none" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="140" strokeDashoffset={140 * (1 - clamp(k))} />
  </g>
) : null;
const Cruz: React.FC<{x: number; y: number; k: number; s?: number; c?: string}> = ({x, y, k, s = 1, c = CORAL}) => k > 0 ? (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-34 -34 L34 34" stroke={c} strokeWidth={18} strokeLinecap="round" strokeDasharray="100" strokeDashoffset={100 * (1 - clamp(k * 2))} />
    <path d="M34 -34 L-34 34" stroke={c} strokeWidth={18} strokeLinecap="round" strokeDasharray="100" strokeDashoffset={100 * (1 - clamp(k * 2 - 1))} />
  </g>
) : null;

// ───────────────────────── escenas ─────────────────────────
const DIAS = ['14', '15', '16', '17', '18', '19', '20', '21', '22', '23'];
// e0 · «Tus espermatozoides de hoy se empezaron a fabricar hace unos tres meses.»
const EscGancho: React.FC<E> = ({t, c}) => {
  const tHoy = c('hoy'), tFab = c('fabricar'), tTres = c('tres'), tMes = c('meses');
  if (t < tFab - 0.04) {
    const tl = (i: number) => ((i + 1) / (DIAS.length - 1)) * (tHoy - 0.1);
    let n = 0;
    for (let i = 0; i < DIAS.length - 1; i++) if (t >= tl(i)) n = i + 1;
    const z = lerp(1, 1.1, ease(prog(t, 0, tFab)));
    const sus = t > tHoy;
    return (
      <g>
        <LuzDefs /><FsDefs />
        <Cam z={z} fx={540} fy={980}>
          <BgCocina t={t} />
          <Reloj t={t} x={890} y={640} s={0.66} vel={4} boca="o" mx={-0.7} my={0.5} />
          <Calendario t={t} x={500} y={900} num={DIAS[n]} hoy={prog(t, tHoy - 0.05, tHoy + 0.25)} />
          <g>
            {DIAS.slice(0, -1).map((num, i) => {
              const a = t - tl(i);
              if (a < 0 || a > 1.1) return null;
              const sd = i % 2 ? 1 : -1;
              return <HojaVuela key={i} x={500 + sd * a * 820} y={880 - a * 200 + a * a * 760} r={sd * a * 300} s={lerp(2.6, 1.1, easeOut(a))} num={num} />;
            })}
          </g>
          <Taza t={t} x={160} y={1245} s={0.9} />
          <Sombra x={520} y={1622} rx={320} o={0.8} />
          <TrioCuenco t={t} x={520} y={1400} s={0.95} my={-1} mx={-0.15} bN={sus ? 'o' : 'feliz'} bA="o" bV={sus ? 'o' : 'feliz'} salta={golpe(t, tHoy, 0.35)} />
        </Cam>
        <Vin />
      </g>
    );
  }
  const tb = t - tFab;
  const z = lerp(1.35, 1, easeOut(prog(tb, 0, 0.5)));
  const MESES = ['OCT', 'NOV', 'DIC'];
  const kM = prog(t, tMes - 0.05, tMes + 0.25);
  return (
    <g>
      <LuzDefs /><FsDefs />
      <Cam z={z} fx={540} fy={930}>
        <BgLab t={t} />
        <Lente x={540} y={880} r={350} id="fsL0"><Tubulo t={t} x={540} y={880} s={1.1} vel={6 + 6 * prog(t, tTres, tMes)} /></Lente>
        <Reloj t={t} x={880} y={592} s={0.45} vel={-5} boca="o" mx={-1} my={1} />
        <Rot x={262} y={566} ax={400} ay={720} k={prog(tb, 0.05, 0.3)}>se fabrican aquí</Rot>
        <Nuez t={t} x={100} y={1200} s={0.8} r={22} boca="o" mx={1} my={-0.4} />
        {MESES.map((m, i) => { const k = prog(t, tTres - 0.12 + i * 0.1, tTres + 0.12 + i * 0.1); return k > 0 ? <HojaVuela key={m} x={250 + i * 290} y={1470} s={1.05 * back(k)} r={(i - 1) * 7} num={m} ts={64} /> : null; })}
        <Etiqueta x={540} y={1290} texto="≈ 3 meses" k={kM} s={1.15} />
      </Cam>
      <Vin />
    </g>
  );
};

// e1 · «Mira qué hizo un puñado diario en catorce semanas.»
const EscPunado: React.FC<E> = ({t, c}) => {
  const tPu = c('puñado'), tCa = c('catorce');
  if (t < tCa - 0.04) {
    const z = lerp(1.1, 1.0, ease(prog(t, 0, tCa)));
    const ent = easeOut(prog(t, 0, tPu)), sal = ease(prog(t, tPu + 0.12, tPu + 0.6));
    const cx = lerp(lerp(1040, 650, ent), 820, sal), cy = lerp(lerp(1380, 960, ent), 1390, sal);
    const enPlato = t > tPu + 0.6;
    return (
      <g>
        <LuzDefs /><FsDefs />
        <Cam z={z} fx={540} fy={1000}>
          <BgMantel t={t} />
          <g transform="translate(190 1440) rotate(-12)" filter="url(#fsVPapel)"><rect x={-150} y={-150} width={300} height={300} rx={10} fill="#FFFDF5" /><path d="M-150 -110 H150 M-150 110 H150" stroke={HOJA} strokeWidth={10} /></g>
          <Lapiz x={330} y={1540} r={-70} s={0.8} />
          <g transform="translate(880 640)"><circle cx={14} cy={18} r={120} fill="#000" opacity={0.2} /><g filter="url(#fsVLiso)"><circle r={115} fill={CREMA} /><rect x={100} y={-22} width={70} height={44} rx={22} fill={CREMA} /></g><circle r={84} fill="#5A2E14" /><ellipse cx={-24} cy={-26} rx={28} ry={12} fill="#fff" opacity={0.25} /></g>
          <g transform="translate(225 600) rotate(-6)" filter="url(#fsVPapel)">
            <rect x={-160} y={-100} width={320} height={200} rx={14} fill="#FFFCF2" />
            <rect x={-160} y={-100} width={320} height={44} rx={14} fill={CORAL} />
            {Array.from({length: 14}, (_, i) => <rect key={i} x={-140 + (i % 7) * 40} y={-36 + Math.floor(i / 7) * 56} width={32} height={44} rx={6} fill="#EADBB8" />)}
          </g>
          <CuencoTop t={t} x={520} y={990}>
            <Almendra t={t} x={-150} y={70} s={0.8} r={-12} boca={t > tPu ? 'o' : 'feliz'} mx={0.8} my={-0.2} />
            <Avellana t={t} x={160} y={90} s={0.72} r={10} boca="feliz" mx={0.8} />
            <Nuez t={t} x={0} y={-40} s={1.0} r={Math.sin(t * 2) * 3} boca={t > tPu ? 'risa' : 'feliz'} mx={0.7} my={0.3} />
          </CuencoTop>
          <g transform="translate(820 1400)"><Sombra x={0} y={30} rx={140} /><g filter="url(#fsVLiso)"><circle r={120} fill="url(#fsPlato)" /></g><circle r={86} fill="#fff" opacity={0.5} />{enPlato ? <g transform={`scale(${back(prog(t, tPu + 0.6, tPu + 0.85))})`}><Monton t={t} w={50} n={6} y={20} s={0.34} seed={4} /></g> : null}</g>
          <Cuchara t={t} x={cx} y={cy} r={-24} carga={t > tPu ? prog(t, tPu, tPu + 0.2) * (enPlato ? 0 : 1) : 0} />
        </Cam>
        <Vin />
      </g>
    );
  }
  const tb = t - tCa;
  const z = lerp(1.22, 1.05, easeOut(prog(tb, 0, 0.6)));
  const tach = clamp((t - tCa - 0.02) / 0.075, 0, 14);
  const cur = Math.min(13, Math.floor(tach));
  const cel = (i: number): P => ({x: 138 + (i % 7) * 134, y: 900 + Math.floor(i / 7) * 160});
  const pl = cel(cur);
  return (
    <g>
      <LuzDefs /><FsDefs />
      <Cam z={z} fx={540} fy={1060}>
        <BgMantel t={t} />
        <CuencoTop t={t} x={540} y={1760} />
        <g filter="url(#fsVPapel)">
          <rect x={50} y={700} width={980} height={440} rx={24} fill="#FFFCF2" />
          <rect x={50} y={700} width={980} height={100} rx={24} fill={CORAL} />
          <rect x={50} y={770} width={980} height={30} fill={CORAL} />
        </g>
        <Txt x={540} y={772} s={60} c="#fff" ls={3}>14 semanas</Txt>
        {Array.from({length: 14}, (_, i) => {
          const p = cel(i), k = clamp(tach - i);
          return (
            <g key={i}>
              <rect x={p.x - 56} y={p.y - 66} width={112} height={132} rx={14} fill={k >= 1 ? '#FFE3D8' : '#F1E4C6'} />
              <Txt x={p.x} y={p.y + 20} s={56} c={PETO} o={k >= 1 ? 0.35 : 1}>{String(i + 1)}</Txt>
              <Tic x={p.x} y={p.y} k={k} s={1.05} c={CORAL} />
            </g>
          );
        })}
        <Lapiz x={pl.x + 20 + Math.sin(t * 40) * 8} y={pl.y + 10} r={24} s={0.85} />
        <Almendra t={t} x={250} y={1350} s={1.05} r={-6} boca="o" mx={0.6} my={-1} encoge={ease(prog(tb, 0.3, 0.6))} />
        <path d={`M330 ${1230 + ((t * 2) % 1) * 40} q12 20 0 30 q-12 -10 0 -30 Z`} fill="#BFE8FF" opacity={0.9} />
        <Avellana t={t} x={560} y={1400} s={0.75} boca="o" mx={0} my={-1} />
        <Nuez t={t} x={830} y={1350} s={0.95} r={8} boca="risa" mx={-0.6} my={-1} brazo={prog(tb, 0.6, 0.9)} />
      </Cam>
      <Vin />
    </g>
  );
};

const COLS = [CORAL, HOJA, MIEL, AZUL, '#E8C890', '#9A7AD0'];
// e2 · «En España, 119 hombres jóvenes y sanos se dividieron en dos grupos.»
const EscGrupos: React.FC<E> = ({t, d, c}) => {
  const tEs = c('España'), t119 = c('119'), tJo = c('jóvenes'), tSa = c('sanos'), tDi = c('dividieron'), tDos = c('dos');
  const B = t >= tJo - 0.04;
  const cuenta = Math.round(119 * ease(prog(t, t119 - 0.05, t119 + 0.55)));
  const parte = ease(prog(t, tDi, tDi + 0.4));
  const zonas = prog(t, tDos - 0.05, tDos + 0.25);
  const z = B ? lerp(1.16, 1.1, ease(prog(t, tJo, d))) : lerp(1.0, 1.06, ease(prog(t, 0, tJo)));
  const fy = B ? 1010 : 960;
  return (
    <g>
      <LuzDefs /><FsDefs />
      <Cam z={z} fx={540} fy={fy}>
        <BgSala t={t} punto={prog(t, tEs - 0.05, tEs + 0.4)} />
        <g transform="translate(300 720)">
          <rect x={-230} y={-130} width={460} height={240} rx={30} fill={PETO} opacity={0.9} />
          <Txt x={0} y={60} s={190} c="#fff" o={t > t119 - 0.1 ? 1 : 0.3}>{String(cuenta)}</Txt>
        </g>
        {zonas > 0 ? <g opacity={clamp(zonas)}>
          <rect x={50} y={930} width={470} height={500} rx={40} fill={MIEL} opacity={0.4} transform={`translate(${-parte * 30} 0)`} />
          <rect x={560} y={930} width={470} height={500} rx={40} fill={AZUL} opacity={0.4} transform={`translate(${parte * 30} 0)`} />
        </g> : null}
        {Array.from({length: 119}, (_, i) => {
          const col = i % 17, row = Math.floor(i / 17);
          const k = prog(t, t119 - 0.05 + col * 0.03, t119 + 0.15 + col * 0.03);
          if (k <= 0) return null;
          const lado = col <= 8 ? -1 : 1;
          const salto = golpe(t, tDi + 0.4 + col * 0.01, 0.3) * 24 + golpe(t, tDos + 0.1, 0.3) * 14;
          return <Picto key={i} x={92 + col * 56 + lado * parte * 40} y={1010 + row * 62 - salto} s={0.74 * back(k)} c={COLS[(i * 7) % 6]} />;
        })}
        {parte > 0 ? <path d={`M540 920 V${920 + 520 * parte}`} stroke="#fff" strokeWidth={12} strokeLinecap="round" strokeDasharray="30 18" /> : null}
        <Etiqueta x={300} y={880} texto="jóvenes" k={prog(t, tJo - 0.05, tJo + 0.2)} c={PET} />
        <Etiqueta x={770} y={880} texto="sanos ✓" k={prog(t, tSa - 0.05, tSa + 0.2)} c={HOJA} />
        <Avellana t={t} x={110} y={1500} s={0.85} r={14} boca={B ? 'risa' : 'o'} mx={0.8} my={-0.8} aplaude={t > tDos ? 1 : 0} />
        <Fuente x={600} y={1500} texto="Am J Clin Nutr 2018" k={prog(t, t119, t119 + 0.3)} />
      </Cam>
      <Vin />
    </g>
  );
};

// e3 · «Unos sumaron sesenta gramos de frutos secos al día. Otros, nada.»
const EscBandejas: React.FC<E> = ({t, d, c}) => {
  const tSe = c('sesenta'), tGr = c('gramos'), tFr = c('frutos'), tOt = c('Otros'), tNa = c('nada');
  const gramos = 60 * ease(prog(t, tSe - 0.05, tGr + 0.4));
  if (t < tOt - 0.04) {
    const z = lerp(1.5, 1.42, ease(prog(t, 0, tOt)));
    return (
      <g>
        <LuzDefs /><FsDefs />
        <Cam z={z} fx={500} fy={1190}>
          <Fondo t={t} tono="salvia" mesa={1270} />
          <Bandeja x={180} y={1440}><Sandwich x={10} y={-50} s={0.75} /><Vaso t={t} x={-150} y={-10} s={0.55} cara={false} /></Bandeja>
          <Bandeja x={1000} y={1440}><Sandwich x={-20} y={-50} s={0.75} /></Bandeja>
          <Bascula x={500} y={1420} s={1.15} g={gramos} />
          <g transform="translate(500 1092) scale(0.6)">
            <Cuenco x={0} y={0}>
              <g transform={`translate(0 ${30 - 60 * prog(t, tSe, tGr + 0.4)})`}><Monton t={t} w={230} n={16} y={0} /></g>
            </Cuenco>
          </g>
          {Array.from({length: 10}, (_, i) => {
            const t0 = tSe - 0.1 + i * 0.065, q = prog(t, t0, t0 + 0.38);
            if (q <= 0 || q >= 1) return null;
            const p = {t, x: 500 + (rnd(i, 3) - 0.5) * 200, y: lerp(560, 1060, easeIn(q)), s: 0.42, r: q * 400 + i * 40, cara: false};
            return i % 3 === 0 ? <Nuez key={i} {...p} /> : i % 3 === 1 ? <Almendra key={i} {...p} /> : <Avellana key={i} {...p} />;
          })}
          <Nuez t={t} x={720} y={1170} s={0.8} r={-6} boca={t > tFr ? 'risa' : 'o'} mx={-0.8} my={-0.3} brazo={prog(t, tFr, tFr + 0.25)} />
          <Avellana t={t} x={350} y={1250} s={0.55} boca="o" mx={1} my={-0.6} />
          <Etiqueta x={330} y={920} texto="60 g al día" k={prog(t, tGr, tGr + 0.25)} c={MIEL} />
        </Cam>
        <Vin />
      </g>
    );
  }
  const tb = t - tOt;
  const z = lerp(1.62, 1.54, ease(prog(tb, 0, d - tOt)));
  const k0 = prog(t, tNa - 0.05, tNa + 0.25);
  return (
    <g>
      <LuzDefs /><FsDefs />
      <Cam z={z} fx={760} fy={1240}>
        <Fondo t={t} tono="salvia" mesa={1270} />
        <Bandeja x={760} y={1440}><Sandwich x={-40} y={-50} s={0.8} /></Bandeja>
        <Vaso t={t} x={640} y={1410} s={0.75} boca="triste" mx={1} my={0.4} />
        <g transform="translate(930 1290)">
          <ellipse rx={120} ry={46} fill="none" stroke={PETO} strokeWidth={8} strokeDasharray="20 14" opacity={0.6} />
          {k0 > 0 ? <g transform={`scale(${back(k0)})`}><Txt x={0} y={-30} s={110} c={CORAL}>0 g</Txt></g> : null}
        </g>
        <circle cx={lerp(700, 1000, prog(tb, 0, 1))} cy={1395} r={9} fill="#E8B46A" transform={`rotate(${tb * 400} ${lerp(700, 1000, prog(tb, 0, 1))} 1395)`} />
        <Etiqueta x={760} y={1030} texto="sin frutos secos" k={prog(tb, 0.05, 0.3)} c={AZUL} s={0.75} />
        <Nuez t={t} x={500} y={1250} s={0.8} r={16} boca="o" mx={1} my={0} />
      </Cam>
      <Vin />
    </g>
  );
};

// e4 · «Catorce semanas después, midieron cuatro cosas.»
const EscSemanas: React.FC<E> = ({t, c}) => {
  const tDe = c('después'), tMi = c('midieron'), tCu = c('cuatro'), tCo = c('cosas');
  if (t < tMi - 0.04) {
    const z = lerp(1.0, 1.08, ease(prog(t, 0, tMi)));
    return (
      <g>
        <LuzDefs /><FsDefs />
        <Cam z={z} fx={540} fy={1000}>
          <BgCocina t={t} />
          <g>
            {Array.from({length: 14}, (_, i) => {
              const ti = 0.04 + i * 0.052, k = prog(t, ti, ti + 0.12);
              const x = 120 + (i % 7) * 140, y = 640 + Math.floor(i / 7) * 240;
              return <HojaVuela key={i} x={x} y={y} s={0.68 * (k > 0 ? 1 + 0.15 * golpe(t, ti + 0.12, 0.2) : 0.9)} r={(rnd(i, 5) - 0.5) * 8} num={k > 0 ? String(i + 1) : ''} luz={i === 13 ? golpe(t, tDe, 0.6) : 0} />;
            })}
          </g>
          {t > tDe - 0.05 ? <circle cx={960} cy={880} r={110 * back(prog(t, tDe - 0.05, tDe + 0.2))} fill="none" stroke={CORAL} strokeWidth={14} /> : null}
          <Etiqueta x={540} y={1170} texto="semana 14" k={prog(t, tDe - 0.05, tDe + 0.2)} />
          <Reloj t={t} x={560} y={1430} s={0.85} vel={7} boca="o" mx={0.4} my={-0.6} />
          <Sombra x={210} y={1560} rx={160} />
          <TrioCuenco t={t} x={210} y={1460} s={0.48} my={-1} bN="o" bA="o" bV="o" />
          <Taza t={t} x={880} y={1250} s={0.8} />
        </Cam>
        <Vin />
      </g>
    );
  }
  const tb = t - tMi;
  const z = lerp(1.12, 1.0, easeOut(prog(tb, 0, 0.5)));
  const cae = easeIn(prog(t, tCu - 0.05, tCu + 0.32));
  return (
    <g>
      <LuzDefs /><FsDefs />
      <Cam z={z} fx={540} fy={1000}>
        <BgCocina t={t} />
        <g filter="url(#fsVMad)"><rect x={90} y={560} width={900} height={700} rx={24} fill="url(#fsMadera)" /></g>
        <rect x={120} y={590} width={840} height={640} rx={12} fill="url(#fsPizarra)" />
        {Array.from({length: 4}, (_, i) => {
          const x = 330 + (i % 2) * 420, y = 750 + Math.floor(i / 2) * 320, lat = golpe(t, tCo + i * 0.1, 0.3);
          return (
            <g key={i} transform={`translate(${x} ${y}) scale(${1 + lat * 0.18})`}>
              <rect x={-170} y={-130} width={340} height={260} rx={20} fill="none" stroke="#E8F0E0" strokeWidth={8} strokeDasharray="22 14" opacity={0.8} />
              <Txt x={0} y={60} s={170} c="#F4F8EE">?</Txt>
            </g>
          );
        })}
        {cae < 1 ? <g transform={`translate(0 ${cae * 1000}) rotate(${cae * 8} 540 900)`}>
          <path d={`M80 560 Q540 ${520 + Math.sin(t * 3) * 10} 1000 560 L1010 1290 Q540 1330 70 1290 Z`} fill="url(#fsTela)" />
          {[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${200 + i * 170} 570 Q${220 + i * 170} 900 ${190 + i * 170} 1290`} stroke="#A83020" strokeWidth={8} fill="none" opacity={0.4} />)}
        </g> : null}
        <Sombra x={860} y={1560} rx={150} />
        <Nuez t={t} x={860} y={1440} s={0.95} r={-8} boca={t > tCu ? 'o' : 'feliz'} mx={-0.8} my={-0.6} />
        <Lupa x={740} y={1380} s={0.8} r={-30} />
        <Almendra t={t} x={200} y={1450} s={0.8} boca="o" mx={0.6} my={-1} />
      </Cam>
      <Vin />
    </g>
  );
};

// Iconos de tiza de los cuatro medidores
const Icono: React.FC<{i: number}> = ({i}) => {
  const k = '#F4F8EE';
  if (i === 0) return <g>{Array.from({length: 9}, (_, j) => <ellipse key={j} cx={-40 + (j % 3) * 40} cy={-40 + Math.floor(j / 3) * 40} rx={14} ry={10} stroke={k} strokeWidth={5} fill="none" />)}</g>;
  if (i === 1) return <path d="M0 44 C-66 0 -66 -54 -28 -54 C-10 -54 0 -40 0 -28 C0 -40 10 -54 28 -54 C66 -54 66 0 0 44 Z" stroke={k} strokeWidth={7} fill="none" strokeLinejoin="round" />;
  if (i === 2) return <g><ellipse cx={34} cy={0} rx={22} ry={16} stroke={k} strokeWidth={6} fill="none" /><path d="M12 0 Q-6 -16 -24 0 T-60 0" stroke={k} strokeWidth={6} fill="none" strokeLinecap="round" /><path d="M66 -22 L86 0 L66 22" stroke={k} strokeWidth={6} fill="none" strokeLinecap="round" /></g>;
  return <g><ellipse cx={24} cy={0} rx={36} ry={25} stroke={k} strokeWidth={6} fill="none" /><path d="M-12 0 Q-28 -16 -44 0 T-80 0" stroke={k} strokeWidth={6} fill="none" strokeLinecap="round" /></g>;
};
const MEDS4 = ['cantidad', 'vitalidad', 'movimiento', 'forma'];
// e5 · «Cantidad, vitalidad, movimiento y forma salieron mejor con frutos secos.»
const EscMedidores: React.FC<E> = ({t, d, c}) => {
  const tw = [c('Cantidad'), c('vitalidad'), c('movimiento'), c('forma')];
  const tSal = c('salieron'), tFr = c('frutos');
  const fase = t < tw[2] - 0.04 ? 0 : t < tSal - 0.04 ? 1 : 2;
  const z = fase === 0 ? lerp(1.34, 1.28, prog(t, 0, tw[2])) : fase === 1 ? lerp(1.26, 1.2, prog(t, tw[2], tSal)) : lerp(1.0, 1.05, ease(prog(t, tSal, d)));
  const fy = fase === 0 ? 840 : fase === 1 ? 1110 : 1010;
  const brillo = golpe(t, tSal, 0.6);
  const salto = Math.abs(Math.sin(prog(t, tFr - 0.1, tFr + 0.5) * Math.PI)) * 90;
  return (
    <g>
      <LuzDefs /><FsDefs />
      <Cam z={z} fx={540} fy={fy}>
        <BgCocina t={t} calido={0.2} />
        <g filter="url(#fsVMad)"><rect x={40} y={520} width={1000} height={1010} rx={26} fill="url(#fsMadera)" /></g>
        <rect x={70} y={550} width={940} height={950} rx={14} fill="url(#fsPizarra)" />
        {Array.from({length: 6}, (_, i) => <ellipse key={i} cx={150 + rnd(i, 4) * 800} cy={620 + rnd(i, 5) * 820} rx={120} ry={30} fill="#fff" opacity={0.04} transform={`rotate(${rnd(i, 6) * 40 - 20} ${150 + rnd(i, 4) * 800} ${620 + rnd(i, 5) * 820})`} />)}
        {MEDS4.map((m, i) => {
          const x = 305 + (i % 2) * 470, y = 840 + Math.floor(i / 2) * 350;
          const kM = prog(t, tw[i] - 0.05, tw[i] + 0.25);
          const hA = 140, hM = 140 + 70 * back(kM);
          const act = golpe(t, tw[i], 0.5);
          return (
            <g key={m} transform={`translate(${x} ${y})`}>
              <rect x={-215} y={-165} width={430} height={330} rx={18} fill="#fff" opacity={0.04 + act * 0.12} />
              <Txt x={0} y={-108} s={52} c="#F4F8EE">{m}</Txt>
              <g transform="translate(-112 40)"><Icono i={i} /></g>
              <line x1={14} y1={135} x2={200} y2={135} stroke="#F4F8EE" strokeWidth={5} />
              <rect x={30} y={135 - hA} width={64} height={hA} rx={8} fill={AZUL} />
              <rect x={112} y={135 - hM} width={64} height={hM} rx={8} fill={MIEL} />
              {brillo > 0 ? <rect x={104} y={127 - hM} width={80} height={hM + 14} rx={12} fill="none" stroke="#FFE6A0" strokeWidth={7} opacity={brillo} /> : null}
              {kM > 0 ? <Txt x={144} y={118 - hM} s={50} c="#FFE6A0" o={clamp(kM * 2)}>+</Txt> : null}
            </g>
          );
        })}
        <rect x={120} y={1418} width={52} height={40} rx={8} fill={MIEL} />
        <Txt x={186} y={1452} s={42} c="#F4F8EE" a="start">con frutos secos</Txt>
        <rect x={660} y={1418} width={52} height={40} rx={8} fill={AZUL} />
        <Txt x={726} y={1452} s={42} c="#F4F8EE" a="start">sin</Txt>
        {fase === 2 ? <g>
          <Sombra x={250} y={1650} rx={120} o={1 - salto / 150} />
          <Nuez t={t} x={250} y={1600 - salto * 0.5} s={0.9} r={-8} boca="risa" mx={0.8} my={-0.6} brazo={1} />
          <Fuente x={700} y={1580} texto="Am J Clin Nutr 2018" k={prog(t, tSal, tSal + 0.3)} />
        </g> : null}
      </Cam>
      <Vin />
    </g>
  );
};

// e6 · «¿Y por qué justo catorce semanas?»
const EscPorQue: React.FC<E> = ({t, d, c}) => {
  const tPor = c('por'), tCa = c('catorce');
  const B = t >= tCa - 0.04;
  const z = B ? lerp(1.0, 1.04, prog(t, tCa, d)) : lerp(1.24, 1.16, prog(t, 0, tCa));
  const vel = B ? lerp(0.3, 9, prog(t, tCa, tCa + 0.4)) : 0.3;
  const kQ = prog(t, tPor - 0.1, tPor + 0.2);
  const ang = (-32 * Math.PI) / 180;
  return (
    <g>
      <LuzDefs /><FsDefs />
      <Cam z={z} fx={540} fy={B ? 1010 : 930}>
        <BgLab t={t} />
        <Lente x={540} y={900} r={360} id="fsL6">
          <g transform="translate(540 900) rotate(-32)">
            <rect x={-700} y={-125} width={1400} height={250} fill="#7CC8D8" opacity={0.22} />
            <path d="M-700 -125 H700 M-700 125 H700" stroke="#BFF0FA" strokeWidth={10} opacity={0.6} />
            <path d="M-700 -100 H700" stroke="#fff" strokeWidth={4} opacity={0.3} />
          </g>
          {Array.from({length: 6}, (_, i) => {
            const u = -300 + i * 120 + (B ? prog(t, tCa, d) * 60 : 0), v = i % 2 ? -50 : 50;
            return <Esperma key={i} t={t} x={540 + u * Math.cos(ang) - v * Math.sin(ang)} y={900 + u * Math.sin(ang) + v * Math.cos(ang)} s={0.75} r={-32} fase={i * 1.3} vel={vel} boca={B ? 'feliz' : 'o'} mx={B ? 1 : 0.7} />;
          })}
        </Lente>
        {kQ > 0 ? <g transform={`translate(840 700) scale(${back(kQ)}) rotate(${Math.sin(t * 5) * 6})`}><circle r={130} fill={CREMA} /><circle r={130} fill="none" stroke={CORAL} strokeWidth={12} /><Txt x={0} y={80} s={230} c={CORAL}>?</Txt></g> : null}
        <Arena t={t} x={150} y={1390} s={0.9} k={prog(t, 0, d)} />
        <Reloj t={t} x={860} y={1340} s={0.5} vel={3} boca="o" mx={-1} my={-1} />
        <g transform="translate(520 1470)">
          <rect x={-240} y={-110} width={480} height={220} rx={18} fill="url(#fsHoja)" />
          <rect x={-240} y={-110} width={480} height={50} rx={18} fill={CORAL} />
          {Array.from({length: 14}, (_, i) => { const on = B && t > tCa + i * 0.04; return <rect key={i} x={-214 + (i % 7) * 62} y={-46 + Math.floor(i / 7) * 74} width={50} height={62} rx={8} fill={on ? CORAL : '#E6D6B4'} opacity={on ? 0.9 : 0.8} />; })}
        </g>
      </Cam>
      <Vin />
    </g>
  );
};

// e7 · «Una tanda nueva de espermatozoides tarda unos tres meses en estar lista.»
const EscTanda: React.FC<E> = ({t, d, c}) => {
  const tTa = c('tanda'), tTar = c('tarda'), tTr = c('tres'), tMe = c('meses'), tLi = c('lista');
  const B = t >= tTar - 0.04;
  const av = ease(prog(t, tTr - 0.4, tLi));
  const z = B ? lerp(1.0, 1.04, prog(t, tTar, d)) : lerp(1.4, 1.32, prog(t, 0, tTar));
  const listo = t > tLi;
  return (
    <g>
      <LuzDefs /><FsDefs />
      <Cam z={z} fx={B ? 540 : 330} fy={B ? 890 : 960}>
        <BgLab t={t} />
        <rect x={-300} y={820} width={1500} height={240} fill="#7CC8D8" opacity={0.18} />
        <path d={`M-300 940 H1200`} stroke="#BFF0FA" strokeWidth={70} strokeDasharray="60 140" strokeDashoffset={-t * 160} opacity={0.06} />
        <path d="M-300 820 H1200 M-300 1060 H1200" stroke="#BFF0FA" strokeWidth={12} opacity={0.65} />
        <path d="M-300 846 H1200" stroke="#fff" strokeWidth={5} opacity={0.3} />
        <ellipse cx={120} cy={940} rx={40} ry={128} fill="none" stroke="#BFF0FA" strokeWidth={8} opacity={0.5} />
        <g transform="translate(980 940)">
          {listo ? <circle r={220} fill="url(#fsHaloV)" opacity={0.5 + 0.5 * golpe(t, tLi, 0.6)} /> : null}
          <rect x={-24} y={-150} width={64} height={300} rx={22} fill={listo ? HOJA : '#3E555C'} />
        </g>
        <Etiqueta x={860} y={700} texto="lista" k={1} c={listo ? HOJA : '#3E555C'} s={1 + 0.15 * golpe(t, tLi, 0.35)} />
        <Reloj t={t} x={160} y={640} s={0.45} vel={5} boca="o" mx={1} my={1} />
        <g>
          <rect x={90} y={1200} width={300} height={100} fill="#2F6A7A" />
          <rect x={390} y={1200} width={300} height={100} fill="#3F8A8A" />
          <rect x={690} y={1200} width={300} height={100} fill="#5FA87A" />
          <rect x={90} y={1200} width={900 * av} height={100} fill="#FFE6A0" opacity={0.3} />
          {[0, 1, 2].map((i) => <Txt key={i} x={240 + i * 300} y={1267} s={48} c={CREMA}>{`mes ${i + 1}`}</Txt>)}
          <rect x={90} y={1200} width={900} height={100} rx={8} fill="none" stroke={CREMA} strokeWidth={6} />
          <path d={`M${90 + 900 * av - 26} 1160 L${90 + 900 * av + 26} 1160 L${90 + 900 * av} 1196 Z`} fill={CORAL} />
        </g>
        {Array.from({length: 9}, (_, i) => {
          const pop = prog(t, tTa - 0.05 + i * 0.03, tTa + 0.15 + i * 0.03);
          if (pop <= 0) return null;
          const bx = lerp(270, 800, av) + (rnd(i, 11) - 0.5) * 260, by = 940 + (rnd(i, 12) - 0.5) * 150 - golpe(t, tLi + i * 0.02, 0.4) * 40;
          return <Esperma key={i} t={t} x={bx} y={by} s={lerp(0.5, 0.68, av) * back(pop)} r={listo ? -18 : 0} o={lerp(0.65, 1, av)} nit={av} fase={i * 1.7} vel={8} boca={listo ? 'risa' : av > 0.5 ? 'feliz' : 'o'} mx={1} />;
        })}
        <Rot x={330} y={700} ax={300} ay={860} k={B ? 0 : prog(t, tTa, tTa + 0.25)}>tanda nueva</Rot>
        {B ? <Etiqueta x={540} y={1440} texto="≈ 3 meses" k={prog(t, tMe - 0.05, tMe + 0.2)} /> : null}
        {B ? <Nuez t={t} x={170} y={1460} s={0.8} r={10} boca={listo ? 'risa' : 'o'} mx={1} my={-0.6} brazo={listo ? 1 : 0} /> : null}
      </Cam>
      <Vin />
    </g>
  );
};

const MiniCuenco: React.FC<{x: number; y: number; s?: number; luz?: number; apagado?: number}> = ({x, y, s = 1, luz = 0, apagado = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {luz > 0 ? <circle cy={-40} r={120} fill="url(#fsHalo)" opacity={luz} /> : null}
    <ellipse cy={4} rx={70} ry={12} fill="#000" opacity={0.25} />
    <ellipse cy={-60} rx={62} ry={14} fill="#3A1C0A" />
    {[-30, 0, 30, -15, 15].map((xx, i) => <ellipse key={i} cx={xx} cy={-66 - (i > 2 ? 14 : 0)} rx={17} ry={13} fill={['#C99052', '#B06A34', '#9A5A2A'][i % 3]} />)}
    <path d="M-64 -60 C-60 -10 -30 0 0 0 C30 0 60 -10 64 -60 C40 -48 -40 -48 -64 -60 Z" fill="url(#fsMadera)" />
    <path d="M-60 -56 C-40 -44 40 -44 60 -56" stroke="#F4C890" strokeWidth={4} fill="none" opacity={0.7} />
    {apagado > 0 ? <ellipse cy={-40} rx={74} ry={52} fill={PETO} opacity={apagado * 0.5} /> : null}
  </g>
);
// e8 · «Catorce semanas: casi una tanda entera. Un día no basta; los seguidos, quizá.»
const EscSeguidos: React.FC<E> = ({t, c}) => {
  const tCasi = c('casi'), tEn = c('entera'), tUn = c('Un'), tNo = c('no'), tBa = c('basta'), tLos = c('los');
  const fase = t < tUn - 0.04 ? 0 : t < tLos - 0.04 ? 1 : 2;
  if (fase === 1) {
    const z = lerp(1.0, 1.06, prog(t, tUn, tLos));
    return (
      <g>
        <LuzDefs /><FsDefs />
        <Cam z={z} fx={540} fy={1020}>
          <BgCocina t={t} noche={0.45} />
          <HojaVuela x={760} y={700} s={1.1} r={6} num="1" />
          <Sombra x={400} y={1330} rx={240} />
          <g transform="translate(400 1150) scale(0.75)">
            <Cuenco x={0} y={0}><Monton t={t} w={220} n={14} y={0} /></Cuenco>
            <ellipse cy={80} rx={330} ry={170} fill={PETO} opacity={0.45} />
          </g>
          <Etiqueta x={400} y={820} texto="1 día" k={prog(t, tUn - 0.05, tUn + 0.2)} c="#5A6E74" />
          <Cruz x={400} y={1010} k={prog(t, tNo - 0.05, tBa + 0.25)} s={1.7} c="#FF8A70" />
          <Almendra t={t} x={790} y={1250} s={1.2} r={-6} boca="triste" mx={-1} my={0.3} encoge={ease(prog(t, tNo - 0.1, tNo + 0.25))} />
          <Avellana t={t} x={160} y={1460} s={0.75} r={10} boca="o" mx={1} my={-0.6} />
        </Cam>
        <Vin />
      </g>
    );
  }
  const z = fase === 0 ? lerp(1.0, 1.06, ease(prog(t, 0, tUn))) : lerp(1.14, 1.0, easeOut(prog(t, tLos, tLos + 0.6)));
  const fl = golpe(t, tLos, 0.7);
  return (
    <g>
      <LuzDefs /><FsDefs />
      <Cam z={z} fx={540} fy={1110}>
        <BgCocina t={t} calido={fase === 2 ? 0.6 + 0.4 * fl : 0.2} />
        <g transform="translate(0 0)">
          <rect x={80} y={1080} width={920} height={74} rx={37} fill={PET} />
          <rect x={80} y={1080} width={920 * (fase === 2 ? 1 : prog(t, tCasi, tEn + 0.25))} height={74} rx={37} fill={MIEL} />
          <Txt x={540} y={1133} s={46} c="#fff">1 tanda ≈ 3 meses</Txt>
        </g>
        {Array.from({length: 14}, (_, i) => {
          const ti = tCasi + i * ((tEn + 0.2 - tCasi) / 14);
          const on = fase === 2 ? 1 : prog(t, ti, ti + 0.1);
          return <MiniCuenco key={i} x={104 + i * 67} y={1318} s={0.5} luz={on * (fase === 2 ? 0.75 + 0.25 * fl : 0.55)} />;
        })}
        <Etiqueta x={540} y={880} texto="días seguidos" k={fase === 2 ? prog(t, tLos, tLos + 0.25) : 0} c={HOJA} />
        <Sombra x={540} y={1650} rx={260} />
        <TrioCuenco t={t} x={540} y={1530} s={0.72} my={-1} mx={0} bN={fase === 2 ? 'risa' : 'o'} bA={fase === 2 ? 'feliz' : 'o'} bV="feliz" aplaude={fase === 2 ? 1 : 0} asienteN={fase === 2 ? 1 - prog(t, tLos + 0.6, tLos + 0.9) : 0} />
      </Cam>
      <Vin />
    </g>
  );
};

// e9 · «Ojo: midieron semen, no embarazos.»
const EscOjo: React.FC<E> = ({t, d, c}) => {
  const tOjo = c('Ojo'), tSem = c('semen'), tNo = c('no'), tEmb = c('embarazos');
  const z = lerp(1.0, 1.1, ease(prog(t, 0, d)));
  const sacude = golpe(t, tOjo, 0.45);
  return (
    <g>
      <LuzDefs /><FsDefs />
      <Cam z={z} fx={540} fy={1000}>
        <BgConsulta t={t} />
        <g transform={`translate(540 1010) rotate(${Math.sin(t * 40) * 3 * sacude})`}>
          <rect x={-306} y={-382} width={640} height={800} rx={30} fill="#000" opacity={0.25} />
          <g filter="url(#fsVMad)"><rect x={-320} y={-400} width={640} height={800} rx={30} fill="url(#fsMadera)" /></g>
          <g filter="url(#fsVPapel)"><rect x={-280} y={-340} width={560} height={710} rx={10} fill="url(#fsHoja)" /></g>
          <g filter="url(#fsVLiso)"><rect x={-110} y={-430} width={220} height={90} rx={20} fill="url(#fsMetal)" /></g>
          <Txt x={0} y={-250} s={52} c={PETO}>Qué midieron</Txt>
          <line x1={-230} y1={-212} x2={230} y2={-212} stroke={PETO} strokeWidth={4} opacity={0.3} />
          <Txt x={-235} y={-80} s={70} c={PETO} a="start">semen</Txt>
          <Txt x={-235} y={-20} s={42} c="#5A7A70" a="start" w={600}>se midió</Txt>
          <rect x={130} y={-140} width={110} height={110} rx={16} fill="none" stroke={PETO} strokeWidth={6} opacity={0.5} />
          <Tic x={185} y={-88} k={prog(t, tSem, tSem + 0.25)} s={1.25} />
          <Txt x={-235} y={160} s={62} c={PETO} a="start">embarazos</Txt>
          <Txt x={-235} y={220} s={42} c="#5A7A70" a="start" w={600}>no se midió</Txt>
          <rect x={130} y={100} width={110} height={110} rx={16} fill="none" stroke={PETO} strokeWidth={6} opacity={0.5} />
          <Cruz x={185} y={155} k={prog(t, tNo, tEmb + 0.3)} s={1.1} c="#FF8A70" />
          {t > tOjo - 0.05 ? <g transform={`translate(-300 -380) scale(${back(prog(t, tOjo - 0.05, tOjo + 0.2))})`}><circle r={62} fill={CORAL} /><Txt x={0} y={30} s={90} c="#fff">!</Txt></g> : null}
        </g>
        <g transform="translate(170 1430) rotate(12)">
          <rect x={-34} y={-150} width={68} height={240} rx={34} fill="#DFF4F8" opacity={0.5} />
          <rect x={-34} y={-20} width={68} height={110} rx={30} fill="#F4E9C8" opacity={0.9} />
          <rect x={-40} y={-180} width={80} height={44} rx={10} fill={AZUL} />
          <rect x={-22} y={-140} width={12} height={200} rx={6} fill="#fff" opacity={0.5} />
        </g>
        <Sombra x={880} y={1540} rx={130} />
        <Nuez t={t} x={880} y={1430} s={0.85} r={-6} boca={t > tEmb ? 'feliz' : 'o'} mx={-0.8} my={-0.5 + (t > tEmb ? Math.sin(t * 16) * 0.5 : 0)} />
        <Lupa x={760} y={1370} s={0.75} r={-30} />
      </Cam>
      <Vin />
    </g>
  );
};

const Biberon: React.FC<{x: number; y: number; s?: number; r?: number}> = ({x, y, s = 1, r = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <g filter="url(#fsVLiso)">
      <path d="M-26 -170 C-26 -214 26 -214 26 -170 L32 -140 L-32 -140 Z" fill="#E8B88A" />
      <rect x={-60} y={-148} width={120} height={32} rx={10} fill={AZUL} />
      <rect x={-54} y={-120} width={108} height={224} rx={36} fill="#F4FAFF" />
    </g>
    <rect x={-46} y={-30} width={92} height={126} rx={28} fill="#FFFDF2" />
    {[0, 1, 2].map((i) => <path key={i} d={`M-54 ${-80 + i * 40} h24`} stroke={AZUL} strokeWidth={5} />)}
    <rect x={-40} y={-108} width={14} height={190} rx={7} fill="#fff" opacity={0.6} />
  </g>
);
const Corazon: React.FC<{x: number; y: number; s?: number; o?: number}> = ({x, y, s = 1, o = 1}) => (
  <path d="M0 30 C-50 0 -50 -40 -22 -40 C-8 -40 0 -30 0 -20 C0 -30 8 -40 22 -40 C50 -40 50 0 0 30 Z" fill={CORAL} transform={`translate(${x} ${y}) scale(${s})`} opacity={o} />
);
const Telefono: React.FC<{t: number; x: number; y: number; r?: number; env?: number}> = ({t, x, y, r = 0, env = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${r})`}>
    <rect x={-216} y={-424} width={460} height={880} rx={62} fill="#000" opacity={0.3} />
    <g filter="url(#fsVLiso)"><rect x={-230} y={-440} width={460} height={880} rx={62} fill="#1C2024" /></g>
    <rect x={-206} y={-412} width={412} height={824} rx={44} fill="#EAF2EE" />
    <rect x={-206} y={-412} width={412} height={120} rx={44} fill={PET} />
    <rect x={-206} y={-340} width={412} height={48} fill={PET} />
    <circle cx={-140} cy={-344} r={34} fill={AZUL} /><circle cx={-140} cy={-354} r={13} fill="#fff" /><path d="M-162 -326 Q-140 -346 -118 -326" stroke="#fff" strokeWidth={8} fill="none" />
    <Txt x={-90} y={-328} s={46} c="#fff" a="start">Amigo</Txt>
    <rect x={-186} y={-250} width={250} height={84} rx={30} fill="#fff" />
    <Txt x={-160} y={-194} s={42} c={PETO} a="start" w={600}>¿Qué tal?</Txt>
    {env > 0 ? <g transform={`translate(70 0) scale(${back(env)}) translate(-70 0)`}>
      <rect x={-50} y={-130} width={236} height={230} rx={30} fill="#BDEBC8" />
      <g transform="translate(68 -10)"><Monton t={t} w={60} n={6} y={20} s={0.36} seed={7} /></g>
      <rect x={-30} y={120} width={216} height={84} rx={30} fill="#BDEBC8" />
      <Txt x={78} y={176} s={42} c={PETO} w={700}>mira esto</Txt>
    </g> : null}
    <rect x={-186} y={300} width={300} height={74} rx={37} fill="#fff" />
    <circle cx={150} cy={337} r={40} fill={env > 0 ? HOJA : '#9AB0A8'} />
    <Avion x={150} y={337} s={0.34} r={-10} />
  </g>
);
// e10 · «Mándaselo a ese amigo que quiere ser papá.»
const EscManda: React.FC<E> = ({t, d, c}) => {
  const tMa = c('Mándaselo'), tPa = c('papá');
  const fx = lerp(500, 580, ease(prog(t, 0, d)));
  const v = ease(prog(t, tMa + 0.05, tMa + 0.6)), llega = t > tMa + 0.6;
  const px = lerp(470, 880, v), py = lerp(820, 1300, v) - Math.sin(v * Math.PI) * 300;
  const kB = prog(t, tPa - 0.08, tPa + 0.2);
  return (
    <g>
      <LuzDefs /><FsDefs />
      <Cam z={1.05} fx={fx} fy={1020}>
        <BgAmbar t={t} />
        <Taza t={t} x={880} y={640} s={0.7} />
        <Telefono t={t} x={370} y={950} r={-6} env={prog(t, tMa - 0.05, tMa + 0.2)} />
        {kB > 0 ? <g>
          <circle cx={700} cy={800} r={170} fill="url(#fsHalo)" opacity={golpe(t, tPa, 0.6)} />
          <Biberon x={700} y={830} s={0.95 * back(kB)} r={Math.sin(t * 6) * 6} />
          {[0, 1, 2].map((i) => { const q = (t - tPa + i * 0.15) % 0.6; return q > 0 ? <Corazon key={i} x={620 + i * 80} y={640 - q * 160} s={0.7} o={1 - q / 0.6} /> : null; })}
        </g> : null}
        <Persona t={t} x={810} y={1650} s={0.6} camiseta="#3A78C8" boca={llega ? 'risa' : 'o'} mx={-0.8} my={-0.6} manoD={{x: 180, y: lerp(-10, -420, prog(t, tMa + 0.3, tMa + 0.6))}} />
        {v > 0 && v < 1 ? <g>{Array.from({length: 6}, (_, i) => { const vv = Math.max(0, v - i * 0.05); return <circle key={i} cx={lerp(470, 880, vv)} cy={lerp(820, 1300, vv) - Math.sin(vv * Math.PI) * 300} r={12 - i * 1.6} fill={CORAL} opacity={0.7 - i * 0.1} />; })}<Avion x={px} y={py} s={1.1} r={-10 + v * 40} /></g> : null}
        {llega ? <Avion x={810 + 180 * 0.6} y={1650 - 420 * 0.6 - 30} s={0.6} r={-20} /> : null}
        <Sombra x={240} y={1640} rx={170} />
        <TrioCuenco t={t} x={240} y={1540} s={0.5} my={-1} mx={0.5} bN={t > tPa ? 'risa' : 'feliz'} bA="feliz" bV={t > tPa ? 'risa' : 'o'} aplaude={t > tPa ? 1 : 0} />
      </Cam>
      <Vin />
    </g>
  );
};

const Cafetera: React.FC<{t: number; x: number; y: number; s?: number}> = ({t, x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <Sombra x={0} y={4} rx={110} />
    <Vaho t={t} x={-60} y={-330} w={30} n={4} alto={200} o={0.35} />
    <g filter="url(#fsVLiso)">
      <path d="M-80 0 L-60 -150 L60 -150 L80 0 Z" fill="url(#fsMetal)" />
      <path d="M-60 -160 L-76 -300 L76 -300 L60 -160 Z" fill="url(#fsMetal)" />
      <path d="M-82 -300 L82 -300 L60 -334 L-60 -334 Z" fill="#C8D2D6" />
    </g>
    <path d="M74 -282 C134 -272 134 -182 70 -172" stroke="#222" strokeWidth={22} fill="none" strokeLinecap="round" />
    <circle cy={-348} r={16} fill="#222" />
    <path d="M-62 -156 H62" stroke="#7A8A90" strokeWidth={10} />
  </g>
);
const Frutero: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <Sombra x={0} y={4} rx={150} />
    <g filter="url(#fsVLiso)">
      <circle cx={-50} cy={-96} r={62} fill="url(#fsNaranja)" />
      <circle cx={52} cy={-90} r={58} fill="url(#fsManzana)" />
      <path d="M-120 -120 Q0 -210 110 -150 Q0 -168 -120 -100 Z" fill="#F2D24A" />
      <path d="M-140 -60 C-130 10 -60 30 0 30 C60 30 130 10 140 -60 Z" fill="#E8F0F2" />
    </g>
    <path d="M52 -148 Q70 -170 90 -164 Q72 -150 52 -148 Z" fill={HOJA} />
    <path d="M-130 -36 C-80 -10 80 -10 130 -36" stroke={CORAL} strokeWidth={8} fill="none" />
  </g>
);
// e11 · «Hoy, deja un puñado de nueces a la vista.»
const EscHoy: React.FC<E> = ({t, d, c}) => {
  const tHoy = c('Hoy'), tPu = c('puñado'), tVi = c('vista');
  const B = t >= tPu - 0.04;
  const z = B ? lerp(1.0, 1.06, ease(prog(t, tPu, d))) : lerp(1.42, 1.34, prog(t, 0, tPu));
  const tapa = B ? ease(prog(t, tPu, tPu + 0.25)) * (1 - ease(prog(t, tVi - 0.25, tVi + 0.05))) : 0;
  const halo = golpe(t, tVi, 0.8);
  const kH = prog(t, tHoy - 0.05, tHoy + 0.2);
  return (
    <g>
      <LuzDefs /><FsDefs />
      <Cam z={z} fx={540} fy={B ? 920 : 1010}>
        <BgCocina t={t} calido={0.5} />
        <Cafetera t={t} x={170} y={1322} s={0.9} />
        <Frutero x={870} y={1322} s={0.85} />
        <g transform="translate(330 1316)"><circle cx={-20} cy={-10} r={20} fill="none" stroke="#C9A06A" strokeWidth={7} /><rect x={-6} y={-16} width={70} height={14} rx={6} fill="#C9C9C9" /><rect x={50} y={-22} width={12} height={22} fill="#C9C9C9" /></g>
        {halo > 0 ? <circle cx={540} cy={1100} r={430} fill="url(#fsHalo)" opacity={halo} /> : null}
        <Tarro t={t} x={540} y={1322} s={1.0} lleno={0.6} tapa={tapa}>
          <Almendra t={t} x={-82} y={-160} s={0.55} r={-8} boca={B ? 'risa' : 'feliz'} mx={0.3} my={-0.3} />
          <Avellana t={t} x={86} y={-150} s={0.5} r={8} boca={B ? 'risa' : 'o'} mx={-0.3} />
          <Nuez t={t} x={0} y={-268 - golpe(t, tPu, 0.4) * 40} s={0.72} r={Math.sin(t * 14) * 5 * prog(t, tPu, tPu + 0.2) * (1 - prog(t, tPu + 0.6, tPu + 0.8))} boca={B ? 'risa' : 'feliz'} mx={0.2} my={-0.2} />
        </Tarro>
        <g transform="translate(660 1240) rotate(8)">
          {kH > 0 ? <circle r={110} fill="url(#fsHalo)" opacity={golpe(t, tHoy, 0.6)} /> : null}
          <rect x={-62} y={-52} width={124} height={104} rx={6} fill="#FFF3A0" />
          <rect x={-62} y={-52} width={124} height={22} fill="#F2DA60" />
          <Tic x={0} y={6} k={kH} s={0.85} />
        </g>
        <g transform="translate(770 1312)"><ellipse rx={100} ry={22} fill="url(#fsPlato)" /><ellipse cy={-4} rx={70} ry={12} fill="#fff" opacity={0.6} /></g>
        {B ? Array.from({length: 5}, (_, i) => {
          const t0 = tPu + 0.08 + i * 0.06, q = prog(t, t0, t0 + 0.4);
          if (q <= 0) return null;
          const p = {t, x: lerp(540 + (i - 2) * 20, 740 + i * 14, q), y: lerp(900, 1290 - (i % 2) * 14, q) - Math.sin(q * Math.PI) * 220, s: 0.34, r: q * 360, cara: false};
          return i % 3 === 0 ? <Nuez key={i} {...p} /> : i % 3 === 1 ? <Almendra key={i} {...p} /> : <Avellana key={i} {...p} />;
        }) : null}
        {B ? <Etiqueta x={540} y={700} texto="a la vista" k={prog(t, tVi - 0.05, tVi + 0.2)} c={HOJA} /> : null}
      </Cam>
      <Vin />
    </g>
  );
};

// e12 · «Es lunes y empiezas bien. El jueves, ya ni te acuerdas.»
const EscLunes: React.FC<E> = ({t, d, c}) => {
  const tLu = c('lunes'), tBi = c('bien'), tEl = c('El'), tAc = c('acuerdas');
  if (t < tEl - 0.04) {
    const z = lerp(1.04, 1.1, ease(prog(t, 0, tEl)));
    const t1 = tBi + 0.02, t2 = tBi + 0.22;
    const dia = t < t1 ? 'LUN' : t < t2 ? 'MAR' : 'MIÉ';
    return (
      <g>
        <LuzDefs /><FsDefs />
        <Cam z={z} fx={540} fy={1060}>
          <BgCocina t={t} />
          <Nevera x={740} y={470} s={0.9}>
            <HojaVuela x={180} y={270} s={1.15} num={dia} ts={64} />
            <Tic x={250} y={190} k={dia === 'LUN' ? prog(t, tLu, tLu + 0.25) : 1} s={0.8} />
          </Nevera>
          {[['LUN', t1], ['MAR', t2]].map(([n, t0], i) => { const a = t - (t0 as number); return a > 0 && a < 0.8 ? <HojaVuela key={i} x={902 - a * 500} y={713 - a * 200 + a * a * 900} r={-a * 260} s={1.0} num={n as string} ts={64} /> : null; })}
          <Tarro t={t} x={560} y={1322} s={0.62} lleno={1} />
          <Persona t={t} x={300} y={1640} s={0.95} boca="risa" mx={0.6} my={-0.2} manoD={{x: 200, y: -330}} />
          <Nuez t={t} x={300 + 200 * 0.95} y={1640 - 330 * 0.95 - 30} s={0.34} cara={false} />
        </Cam>
        <Vin />
      </g>
    );
  }
  const z = lerp(1.04, 1.12, ease(prog(t, tEl, d)));
  const kN = prog(t, tAc - 0.15, tAc + 0.15);
  return (
    <g>
      <LuzDefs /><FsDefs />
      <Cam z={z} fx={540} fy={1060}>
        <BgCocina t={t} noche={1} />
        <Nevera x={740} y={470} s={0.9}>
          <HojaVuela x={180} y={270} s={1.15} num="JUE" ts={64} />
        </Nevera>
        <g transform="translate(140 1290)">
          <g filter="url(#fsVPapel)"><rect x={-150} y={-46} width={300} height={46} rx={6} fill="#E2C090" /><rect x={-150} y={-92} width={300} height={46} rx={6} fill="#D6B07C" /></g>
          <circle cx={0} cy={-69} r={16} fill={CORAL} />
        </g>
        <Tarro t={t} x={560} y={1322} s={0.62} lleno={0} polvo={1} />
        <Persona t={t} x={300} y={1640} s={0.95} boca="triste" mx={1} my={0.2} caido={1} ladeo={-8} manoI={{x: -120, y: -430}} />
        {kN > 0 ? <g transform={`translate(600 870) scale(${back(kN)})`}>
          {[[-70, 10, 70], [0, -30, 90], [80, 10, 70], [0, 40, 70]].map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r} fill="#F4F6FA" opacity={0.95} />)}
          <circle cx={-170} cy={120} r={22} fill="#F4F6FA" opacity={0.9} /><circle cx={-220} cy={170} r={13} fill="#F4F6FA" opacity={0.9} />
          <Txt x={0} y={40} s={110} c={PETO}>¿?</Txt>
        </g> : null}
      </Cam>
      <Vin />
    </g>
  );
};

// e13 · «Con Caluru la semana ya viene decidida, y mantenerlo deja de pesar.»
const EscCaluru: React.FC<E> = ({t, c}) => {
  const tCa = c('Caluru'), tDe = c('decidida'), tMa = c('mantenerlo'), tPe = c('pesar');
  const B = t >= tMa - 0.04;
  const z = B ? lerp(1.08, 1.0, easeOut(prog(t, tMa, tMa + 0.6))) : lerp(1.22, 1.16, prog(t, 0, tMa));
  const alivio = prog(t, tPe - 0.15, tPe + 0.25);
  const tick = golpe(t, tDe, 0.6);
  const filas = [
    {titulo: 'Yogur y nueces', sub: 'desayuno', icono: <Nuez t={t} x={0} y={0} s={0.42} cara={false} f={false} />},
    {titulo: 'Lentejas', sub: 'comida', icono: <g><ellipse rx={56} ry={40} fill="#C8743A" /><ellipse cy={-8} rx={46} ry={24} fill="#8A4A1E" /></g>},
    {titulo: 'Un puñado', sub: 'media tarde', icono: <Almendra t={t} x={0} y={0} s={0.38} cara={false} f={false} />},
    {titulo: 'Tortilla', sub: 'cena', icono: <g><circle r={50} fill="#F2C94A" /><circle r={50} fill="none" stroke="#D89A2A" strokeWidth={6} /></g>},
  ];
  return (
    <g>
      <LuzDefs /><FsDefs />
      <Cam z={z} fx={B ? 540 : 610} fy={B ? 1080 : 990}>
        <BgCocina t={t} calido={1} />
        <Nevera x={760} y={470} s={0.9}>
          <HojaVuela x={190} y={250} s={1.05} num="" luz={tick} />
          <Tic x={190} y={270} k={prog(t, tDe - 0.05, tDe + 0.2)} s={1.3} />
        </Nevera>
        <circle cx={650} cy={990} r={480} fill="url(#fsHalo)" opacity={0.5 + 0.4 * golpe(t, tCa, 0.7)} />
        <Movil id="fs13" x={650} y={990} s={0.6} titulo="Caluru" sub="Tu semana" brillo={golpe(t, tCa, 0.7)}>
          <PantallaPlan t={t} tDias={-1} tFilas={-1} filas={filas} hoy={2} destaca={2} tDestaca={tDe} />
          {tick > 0 ? <rect x={-320} y={-345} width={640} height={90} rx={45} fill="#7CF0A0" opacity={tick * 0.45} /> : null}
        </Movil>
        <Persona t={t} x={240} y={1640} s={0.9} boca={alivio > 0.5 ? 'risa' : 'feliz'} mx={0.8} my={-0.3} caido={0.45 * alivio} ladeo={alivio * 6} manoD={{x: 211, y: -422}} />
        {alivio > 0 && alivio < 1 ? <ellipse cx={290 - alivio * 120} cy={1300 - alivio * 30} rx={30 + alivio * 30} ry={18 + alivio * 14} fill="#fff" opacity={0.6 * (1 - alivio)} /> : null}
        <Sombra x={640} y={1610} rx={170} />
        <TrioCuenco t={t} x={640} y={1500} s={0.5} my={-1} bN={t > tDe ? 'risa' : 'o'} bA={t > tDe ? 'feliz' : 'o'} bV="feliz" aplaude={t > tDe ? 1 : 0} />
      </Cam>
      <Vin />
    </g>
  );
};

// e14 · «Si tienes iPhone, comenta APP y te envío Caluru.»
const EscCTA: React.FC<E> = ({t, d, c}) => {
  const tCo = c('comenta'), tEn = c('envío');
  const fade = 1 - ease(prog(t, d - 0.5, d - 0.25));
  const v = prog(t, tEn + 0.1, tEn + 0.6);
  return (
    <g>
      <LuzDefs /><FsDefs />
      <Cam z={1} fx={540} fy={980}>
        <BgCocina t={t} />
        <Reloj t={t} x={890} y={640} s={0.66} vel={1} boca="feliz" mx={-0.6} my={0.5} />
        <Calendario t={t} x={500} y={900} num="14" />
        <Taza t={t} x={160} y={1245} s={0.9} />
        <rect x={-100} y={-100} width={1280} height={2120} fill={PETO} opacity={0.68 * fade} />
        <Sombra x={520} y={1622} rx={320} o={0.8} />
        <TrioCuenco t={t} x={520} y={1400} s={0.95} my={-0.8} mx={0} bN="risa" bA="feliz" bV="risa" brazo={fade} salta={golpe(t, tEn + 0.25, 0.4)} />
      </Cam>
      <g opacity={fade}>
        <ComentarioAPP t={t} tCom={tCo} tApp={-1} tEnv={tEn} avatar={<Nuez t={t} x={0} y={8} s={0.5} f={false} />} x={540} y={700} tema="claro" tarjetaPos={{x: 560, y: 1080}} />
        {v > 0 && v < 1 ? <Avion x={lerp(560, 760, v)} y={lerp(1080, 1300, v)} s={lerp(0.7, 3.2, v)} r={-14} /> : null}
      </g>
      <Vin />
    </g>
  );
};

export const tramos: Tramo[] = [
  {de: 0, a: 0, C: EscGancho},
  {de: 1, a: 1, C: EscPunado},
  {de: 2, a: 2, C: EscGrupos},
  {de: 3, a: 3, C: EscBandejas},
  {de: 4, a: 4, C: EscSemanas},
  {de: 5, a: 5, C: EscMedidores},
  {de: 6, a: 6, C: EscPorQue},
  {de: 7, a: 7, C: EscTanda},
  {de: 8, a: 8, C: EscSeguidos},
  {de: 9, a: 9, C: EscOjo},
  {de: 10, a: 10, C: EscManda},
  {de: 11, a: 11, C: EscHoy},
  {de: 12, a: 12, C: EscLunes},
  {de: 13, a: 13, C: EscCaluru},
  {de: 14, a: 14, C: EscCTA},
];
