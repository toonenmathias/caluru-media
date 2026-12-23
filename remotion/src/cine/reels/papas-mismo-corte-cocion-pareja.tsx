import React from 'react';
import {Cam, Txt, Fuente, back, clamp, ease, easeIn, easeOut, golpe, lerp, prog, rnd, E, P, Tramo} from '../base';
import {LuzDefs, Vol, G, Sombra, Vaho, Vin, Cara, Boca, blob, Rot, TINTA} from '../luz';
import {Movil, TarjetaCaluru, EnvioVuela} from '../kit';

// Reel «papas: mismo corte, cocción pareja». Paleta: celeste de ventana, azulejo turquesa, rojo esmalte, mostaza y crema.
const ROJ = '#D7362B', NAR = '#FF8A2A', PIELO = '#6E4321', VERDE = '#2F9468';

const MisDefs: React.FC = () => (
  <defs>
    <Vol id="ppPiel" b={9} s="#4A2A10" so={0.55} lo={0.45} e={0.35} ex={26} tex={['0.045', 3.2]} />
    <Vol id="ppPulpa" b={12} s="#A87A2E" so={0.45} lo={0.6} e={0.4} ex={30} tex={['0.06', 1.6]} />
    <Vol id="ppRojo" b={16} s="#5A0A06" so={0.55} lo={0.5} e={1.0} ex={44} />
    <Vol id="ppMetal" b={6} s="#2E343C" so={0.5} lo={0.7} e={1.1} ex={50} />
    <Vol id="ppCarne" b={12} s="#7A3A1E" so={0.45} lo={0.45} e={0.35} ex={28} />
    <Vol id="ppTela" b={10} s="#0E2A3A" so={0.45} lo={0.35} e={0.2} ex={20} />
    <Vol id="ppCelda" b={14} s="#8A6A10" so={0.4} lo={0.6} e={0.7} ex={30} />
    <G id="ppGPulpa" c={[[0, '#FFF4CF'], [0.6, '#F6DFA0'], [1, '#E3BC6C']]} />
    <G id="ppGCocida" c={[[0, '#FFE9A0'], [0.6, '#F7C552'], [1, '#D9952A']]} />
    <G id="ppGPiel" c={[[0, '#C99460'], [0.6, '#A8743F'], [1, '#734621']]} />
    <G id="ppGCalor" c={[[0, '#FFF1A8'], [0.45, '#FFB13A'], [1, '#E8601A']]} />
    <G id="ppGHalo" cx="50%" cy="50%" r="50%" c={[[0, '#FFB040', 0.6], [1, '#FF8A20', 0]]} />
    <G id="ppGCentro" cx="50%" cy="50%" r="50%" c={[[0, '#FFF4CF'], [0.82, '#F6DFA0'], [1, '#F6DFA0', 0]]} />
    <G id="ppGRojo" c={[[0, '#FF7A5E'], [0.45, '#E03A2C'], [1, '#9A1A12']]} />
    <G id="ppGAgua" cx="50%" cy="45%" r="60%" c={[[0, '#CFF3F5'], [0.6, '#8ED6DE'], [1, '#5FB4C4']]} />
    <G id="ppGAmar" c={[[0, '#FFF3B0'], [0.5, '#F7CB3A'], [1, '#C98F12']]} />
    <G id="ppGCelda" c={[[0, '#FFF6C8', 0.9], [0.7, '#F7DA7A', 0.8], [1, '#E5B444', 0.95]]} />
    <G id="ppGGota" c={[[0, '#E6FBFF'], [0.5, '#7FD3F0'], [1, '#2E8EC0']]} />
    <G id="ppGLlamaA" cx="50%" cy="70%" r="70%" c={[[0, '#E8FBFF'], [0.4, '#5FC8FF'], [1, '#1E5ED8']]} />
    <G id="ppGLlamaN" cx="50%" cy="75%" r="75%" c={[[0, '#FFF6C0'], [0.4, '#FFB23A'], [1, '#F0501A']]} />
    <G id="ppGFoco" cx="50%" cy="50%" r="50%" c={[[0, '#FFF3B8', 0.85], [0.6, '#FFE07A', 0.35], [1, '#FFE07A', 0]]} />
    <G id="ppGPiel2" c={[[0, '#F6CBA2'], [0.6, '#E5A97C'], [1, '#C27F55']]} />
    <G id="ppGTrebol" c={[[0, '#9CE07A'], [0.6, '#4CA83E'], [1, '#22682A']]} />
    <linearGradient id="ppLAgua" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#A6E4EC" /><stop offset="1" stopColor="#3E8FA6" /></linearGradient>
    <linearGradient id="ppLInt" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#6A1A12" /><stop offset="1" stopColor="#2A0604" /></linearGradient>
    <linearGradient id="ppLHoja" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#F4F7FA" /><stop offset="0.55" stopColor="#B8C2CC" /><stop offset="1" stopColor="#7C8792" /></linearGradient>
    <linearGradient id="ppLMadera" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#F2D3A0" /><stop offset="1" stopColor="#C38C52" /></linearGradient>
    <linearGradient id="ppLCielo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#E9F8FF" /><stop offset="1" stopColor="#9ED8F2" /></linearGradient>
    <linearGradient id="ppLAlba" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFE2A0" /><stop offset="1" stopColor="#FF9F6A" /></linearGradient>
    <linearGradient id="ppLNoche" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#141C44" /><stop offset="1" stopColor="#2E3A6E" /></linearGradient>
    <linearGradient id="ppLMicro" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1F8F92" /><stop offset="1" stopColor="#0C4256" /></linearGradient>
    <linearGradient id="ppLMango" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8A5A34" /><stop offset="1" stopColor="#4E2E16" /></linearGradient>
    <pattern id="ppAzul" width={110} height={110} patternUnits="userSpaceOnUse"><rect width={110} height={110} fill="#E3F2EE" /><rect x={5} y={5} width={100} height={100} rx={10} fill="#46B9B0" /><rect x={14} y={12} width={46} height={16} rx={8} fill="#fff" opacity={0.25} /></pattern>
    <pattern id="ppCrema" width={260} height={260} patternUnits="userSpaceOnUse"><rect width={260} height={260} fill="#FFF1D8" /><ellipse cx={70} cy={80} rx={46} ry={34} fill="#F3DCB2" transform="rotate(-20 70 80)" /><circle cx={190} cy={190} r={18} fill="none" stroke="#F3DCB2" strokeWidth={6} /><circle cx={210} cy={60} r={10} fill="none" stroke="#F3DCB2" strokeWidth={5} /></pattern>
  </defs>
);

// ═══════════════════ PIEZAS ═══════════════════
const PUNTOS = Array.from({length: 14}, (_, i) => ({x: -100 + rnd(i, 3) * 190, y: -45 + rnd(i, 4) * 170, r: 3 + rnd(i, 5) * 4}));

// Cubo grueso de papa (3/4): caras cortadas color pulpa, cara de arriba con piel. Cara en la cara frontal.
const PapaCubo: React.FC<{t: number; x: number; y: number; s?: number; r?: number; boca?: Boca; mx?: number; my?: number; ceja?: number; sudor?: number; cocido?: number; sq?: number; brillo?: number; lagrima?: number}> = ({t, x, y, s = 1, r = 0, boca = 'feliz', mx = 0, my = 0, ceja = 0, sudor = 0, cocido = 0, sq = 0, brillo = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s * (1 + sq * 0.12)} ${s * (1 - sq * 0.12)})`}>
    {brillo > 0 ? <circle cx={10} cy={30} r={260} fill="url(#ppGHalo)" opacity={brillo} /> : null}
    <g filter="url(#ppPulpa)">
      <path d="M96 -58 L156 -112 L156 86 L96 140 Z" fill={cocido > 0.5 ? '#D99A30' : '#DDBB70'} />
      <path d="M-120 -58 L-60 -112 L156 -112 L96 -58 Z" fill="url(#ppGPiel)" />
      <rect x={-120} y={-60} width={218} height={200} rx={14} fill={cocido > 0.5 ? 'url(#ppGCocida)' : 'url(#ppGPulpa)'} />
    </g>
    {cocido > 0 && cocido <= 0.5 ? <rect x={-120} y={-60} width={218} height={200} rx={14} fill="#F7C04A" opacity={cocido} /> : null}
    {[[-40, -86], [40, -96], [100, -80]].map(([a, b], i) => <ellipse key={i} cx={a} cy={b} rx={9} ry={4} fill={PIELO} opacity={0.8} />)}
    {PUNTOS.map((p, i) => <circle key={i} cx={p.x} cy={p.y} r={p.r} fill="#D9B060" opacity={0.45} />)}
    <path d="M-104 -44 L-104 120" stroke="#fff" strokeWidth={8} opacity={0.35} strokeLinecap="round" />
    <Cara t={t} x={-12} y={34} s={0.4} mx={mx} my={my} boca={boca} sep={60} />
    {ceja > 0 ? <path d={`M${-12 + 6} ${8 - ceja * 18} Q${-12 + 26} ${-4 - ceja * 26} ${-12 + 46} ${8 - ceja * 18}`} stroke={TINTA} strokeWidth={8} fill="none" strokeLinecap="round" /> : null}
    {ceja > 0 ? <path d="M-58 10 L-22 10" stroke={TINTA} strokeWidth={8} strokeLinecap="round" /> : null}
    {sudor > 0 ? [0, 1].map((i) => { const q = (t * 1.4 + i * 0.5) % 1; return <path key={i} d="M0 -16 C8 -4 12 4 12 10 A12 12 0 0 1 -12 10 C-12 4 -8 -4 0 -16 Z" transform={`translate(${-100 + i * 200} ${-10 + q * 60})`} fill="#BFEFFF" stroke="#5AB8E0" strokeWidth={3} opacity={sudor * (1 - q)} />; }) : null}
  </g>
);

const GRIETAS = ['M-70 -50 L-30 -14 L-44 26 L-6 62', 'M44 -78 L22 -36 L64 -4 L54 40', 'M-128 8 L-84 22 L-74 66', 'M110 30 L76 56 L92 92'];
// Rodaja fina: disco con piel en el borde, aro vascular y grietas que se abren. rompe: se deforma y suelta migas.
const PapaRodaja: React.FC<{t: number; x: number; y: number; s?: number; r?: number; boca?: Boca; mx?: number; my?: number; grieta?: number; rompe?: number; sudor?: number; llora?: number; sq?: number; cocido?: number}> = ({t, x, y, s = 1, r = 0, boca = 'o', mx = 0, my = 0, grieta = 0, rompe = 0, sudor = 0, llora = 0, sq = 0, cocido = 0}) => {
  const forma = blob(140, 14, 5, rompe * 0.55, t * 3);
  return (
    <g transform={`translate(${x} ${y}) rotate(${r + Math.sin(t * 9) * sudor * 3}) scale(${s * (1 + sq * 0.14)} ${s * (1 - sq * 0.14)})`}>
      <path d={forma} transform="translate(0 18) scale(1.07 0.86)" fill="#B88A44" />
      <g filter="url(#ppPulpa)"><path d={forma} transform="scale(1.07 0.86)" fill={cocido > 0.5 ? 'url(#ppGCocida)' : 'url(#ppGPulpa)'} stroke={PIELO} strokeWidth={12} /></g>
      <ellipse rx={112} ry={88} fill="none" stroke="#E9CB86" strokeWidth={6} opacity={0.75} />
      {GRIETAS.map((d, i) => <path key={i} d={d} stroke="#9A6A2A" strokeWidth={7} fill="none" strokeLinecap="round" strokeLinejoin="round" strokeDasharray={200} strokeDashoffset={200 * (1 - clamp(grieta * 1.6 - i * 0.2))} />)}
      <Cara t={t} x={0} y={-14} s={0.36} mx={mx} my={my} boca={boca} sep={58} />
      {llora > 0 ? [-1, 1].map((l) => { const q = (t * 1.8 + (l + 1) * 0.3) % 1; return <ellipse key={l} cx={l * 21} cy={10 + q * 70} rx={7} ry={10} fill="#9FE3FF" opacity={llora * (1 - q * 0.6)} />; }) : null}
      {sudor > 0 ? [0, 1, 2].map((i) => { const q = (t * 1.6 + i * 0.33) % 1; return <path key={i} d="M0 -14 C7 -4 10 4 10 9 A10 10 0 0 1 -10 9 C-10 4 -7 -4 0 -14 Z" transform={`translate(${-120 + i * 120} ${-90 + q * 50})`} fill="#BFEFFF" stroke="#5AB8E0" strokeWidth={3} opacity={sudor * (1 - q)} />; }) : null}
    </g>
  );
};

// Papa entera con piel y ojos de la papa
const PapaEntera: React.FC<{t: number; x: number; y: number; s?: number; r?: number; cara?: boolean; boca?: Boca; mx?: number}> = ({t, x, y, s = 1, r = 0, cara = false, boca = 'feliz', mx = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <g filter="url(#ppPiel)"><path d={blob(120, 11, 7, 0.16)} transform="scale(1.4 1)" fill="url(#ppGPiel)" /></g>
    {[[-110, -30], [-40, 50], [70, -50], [120, 30], [10, -70]].map(([a, b], i) => <g key={i}><ellipse cx={a} cy={b} rx={10} ry={6} fill={PIELO} /><ellipse cx={a + 2} cy={b - 3} rx={5} ry={2} fill="#D8A878" /></g>)}
    <path d="M-120 -60 Q-60 -100 10 -96" stroke="#fff" strokeWidth={10} opacity={0.25} fill="none" strokeLinecap="round" />
    {cara ? <Cara t={t} x={0} y={-6} s={0.4} mx={mx} boca={boca} /> : null}
  </g>
);

// Calorcito: bolita naranja con carita y patitas que camina
const Calor: React.FC<{t: number; x: number; y: number; s?: number; boca?: Boca; fase?: number; camina?: number; mx?: number; my?: number; o?: number; sienta?: number}> = ({t, x, y, s = 1, boca = 'feliz', fase = 0, camina = 0, mx = 0, my = 0, o = 1, sienta = 0}) => {
  const p = Math.sin(t * 16 + fase) * camina, bob = Math.abs(p) * 6;
  return (
    <g transform={`translate(${x} ${y - bob}) scale(${s})`} opacity={o}>
      <circle r={50} fill="url(#ppGHalo)" />
      {sienta > 0 ? <path d="M-12 26 L-30 34 M12 26 L30 34" stroke="#B9420C" strokeWidth={8} strokeLinecap="round" /> : <path d={`M-10 24 L${-14 + p * 10} 42 M10 24 L${14 - p * 10} 42`} stroke="#B9420C" strokeWidth={8} strokeLinecap="round" />}
      <path d={`M-26 4 L-40 ${-6 - p * 10} M26 4 L40 ${sienta > 0 ? -26 + Math.sin(t * 20) * 10 : -6 + p * 10}`} stroke="#B9420C" strokeWidth={7} strokeLinecap="round" />
      <circle r={30} fill="url(#ppGCalor)" />
      <circle cx={-10} cy={-14} r={8} fill="#fff" opacity={0.5} />
      <Cara t={t + fase} x={0} y={-6} s={0.18} mx={mx} my={my} boca={boca} />
    </g>
  );
};

// Llama de gas con cara
const Llama: React.FC<{t: number; x: number; y: number; s?: number; boca?: Boca; niega?: number; manos?: number}> = ({t, x, y, s = 1, boca = 'feliz', niega = 0, manos = 0}) => {
  const fl = 1 + Math.sin(t * 13) * 0.05;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {[-1, 1].map((l) => <g key={l}><path d={`M${l * 70} -10 L${l * lerp(110, 120, manos)} ${lerp(30, -110, manos)}`} stroke="#E8601A" strokeWidth={14} strokeLinecap="round" /><circle cx={l * lerp(110, 120, manos)} cy={lerp(30, -110, manos)} r={16} fill="#FFC04A" /></g>)}
      <g transform={`scale(1 ${fl})`}>
        <path d="M0 -180 C40 -120 96 -80 96 0 C96 64 52 96 0 96 C-52 96 -96 64 -96 0 C-96 -80 -40 -120 0 -180 Z" fill="url(#ppGLlamaN)" />
        <path d="M0 -90 C24 -56 52 -30 52 14 C52 46 28 64 0 64 C-28 64 -52 46 -52 14 C-52 -30 -24 -56 0 -90 Z" fill="#FFF3B0" opacity={0.6} />
      </g>
      <Cara t={t} x={Math.sin(t * 16) * niega * 14} y={-10} s={0.3} boca={boca} r={Math.sin(t * 16) * niega * 10} />
    </g>
  );
};

// Fila de llamitas azules del fogón
const Fogon: React.FC<{t: number; x: number; y: number; w: number; n?: number}> = ({t, x, y, w, n = 9}) => (
  <g>{Array.from({length: n}, (_, i) => { const xx = x - w / 2 + (i + 0.5) * (w / n), h = 70 + Math.sin(t * 15 + i * 2) * 14; return <path key={i} d={`M${xx} ${y - h} C${xx + 22} ${y - h * 0.5} ${xx + 26} ${y} ${xx} ${y} C${xx - 26} ${y} ${xx - 22} ${y - h * 0.5} ${xx} ${y - h} Z`} fill="url(#ppGLlamaA)" opacity={0.9} />; })}</g>
);

// Temporizador amarillo de cocina
const Reloj: React.FC<{t: number; x: number; y: number; s?: number; ang: number; suena?: number}> = ({t, x, y, s = 1, ang, suena = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${suena * Math.sin(t * 60) * 8}) scale(${s})`}>
    <rect x={-24} y={-122} width={48} height={34} rx={9} fill="#B07A10" />
    <g filter="url(#vBola)"><circle r={95} fill="url(#ppGAmar)" /></g>
    <circle r={70} fill="#FFF8E6" stroke="#C98F12" strokeWidth={6} />
    {Array.from({length: 12}, (_, i) => <line key={i} x1={0} y1={-60} x2={0} y2={i % 3 ? -52 : -46} transform={`rotate(${i * 30})`} stroke={TINTA} strokeWidth={i % 3 ? 3 : 6} />)}
    <line x1={0} y1={8} x2={0} y2={-56} transform={`rotate(${ang})`} stroke={ROJ} strokeWidth={9} strokeLinecap="round" />
    <circle r={10} fill={TINTA} />
    {suena > 0 ? [-1, 1].map((l) => <path key={l} d={`M${l * 110} -60 q${l * 24} 30 0 60 M${l * 134} -76 q${l * 30} 46 0 92`} stroke="#F7B733" strokeWidth={8} fill="none" strokeLinecap="round" opacity={suena} />) : null}
  </g>
);

// Cuchillo: origen en la unión mango-hoja; hoja hacia +x con el filo abajo
const Cuchillo: React.FC<{x: number; y: number; s?: number; r?: number}> = ({x, y, s = 1, r = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <g filter="url(#ppMetal)"><path d="M0 -34 L330 -30 Q392 -26 420 30 L0 40 Z" fill="url(#ppLHoja)" /></g>
    <path d="M20 -20 L330 -18" stroke="#fff" strokeWidth={5} opacity={0.6} />
    <g filter="url(#vDuro)"><rect x={-170} y={-28} width={176} height={58} rx={22} fill="url(#ppLMango)" /></g>
    {[-120, -60].map((xx) => <circle key={xx} cx={xx} cy={1} r={7} fill="#E8E2D2" />)}
  </g>
);

// Mano que entra desde la izquierda (manga + puño) sujetando el cuchillo. Origen en el puño.
const ManoCuchillo: React.FC<{x: number; y: number; r?: number; s?: number}> = ({x, y, r = 0, s = 1}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <Cuchillo x={30} y={4} s={1} />
    <g filter="url(#ppTela)"><rect x={-760} y={-58} width={680} height={116} rx={40} fill="#2E86A0" /></g>
    <rect x={-110} y={-40} width={70} height={80} rx={24} fill="#E5A97C" />
    <g filter="url(#ppCarne)">
      <ellipse cx={0} cy={0} rx={64} ry={54} fill="url(#ppGPiel2)" />
      {[0, 1, 2, 3].map((i) => <rect key={i} x={-34 + i * 22} y={-6} width={24} height={52} rx={12} fill="#E9AF84" />)}
      <ellipse cx={-30} cy={-34} rx={30} ry={18} fill="#EDB78C" />
    </g>
  </g>
);

// Tenedor (punta hacia abajo; origen en la punta)
const Tenedor: React.FC<{x: number; y: number; s?: number; r?: number}> = ({x, y, s = 1, r = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <g filter="url(#ppMetal)">
      {[-27, -9, 9, 27].map((xx) => <rect key={xx} x={xx - 5} y={-90} width={10} height={90} rx={5} fill="#C9D1D8" />)}
      <path d="M-36 -90 L36 -90 Q36 -130 12 -140 L12 -420 L-12 -420 L-12 -140 Q-36 -130 -36 -90 Z" fill="url(#ppLHoja)" />
    </g>
  </g>
);

// Persona estilizada de hombros a cintura (tras la encimera). hl / hr: dónde están SUS dos manos (coordenadas locales).
const Persona: React.FC<{t: number; x: number; y: number; s?: number; hl: P; hr: P; boca?: Boca; agobio?: number; mx?: number; my?: number; caida?: number; camisa?: string; delantal?: boolean}> = ({t, x, y, s = 1, hl, hr, boca = 'feliz', agobio = 0, mx = 0, my = 0, caida = 0, camisa = '#F2B53A', delantal = false}) => {
  const sh = caida * 16, resp = Math.sin(t * 2.4) * 4;
  const L0: P = {x: -112, y: -150 + sh}, R0: P = {x: 112, y: -150 + sh};
  const brazo = (a: P, b: P, l: number) => { const m = {x: (a.x + b.x) / 2 + l * 80, y: (a.y + b.y) / 2 + 40}; return `M${a.x} ${a.y} Q${m.x} ${m.y} ${b.x} ${b.y}`; };
  return (
    <g transform={`translate(${x} ${y + resp}) scale(${s})`}>
      <g filter="url(#ppTela)"><path d={`M-150 ${-140 + sh} Q0 ${-190 + sh} 150 ${-140 + sh} Q190 40 200 300 L-200 300 Q-190 40 -150 ${-140 + sh} Z`} fill={camisa} /></g>
      {delantal ? <path d={`M-96 ${-40 + sh} L96 ${-40 + sh} L110 300 L-110 300 Z M-70 ${-40 + sh} L-50 ${-160 + sh} M70 ${-40 + sh} L50 ${-160 + sh}`} fill="#3E9C6A" stroke="#2E7A52" strokeWidth={10} /> : null}
      <rect x={-34} y={-200 + sh} width={68} height={70} rx={20} fill="#D99A6E" />
      <g filter="url(#ppCarne)">
        <ellipse cx={-102} cy={-290 + sh} rx={20} ry={28} fill="#E3A57A" /><ellipse cx={102} cy={-290 + sh} rx={20} ry={28} fill="#E3A57A" />
        <ellipse cx={0} cy={-290 + sh} rx={102} ry={114} fill="url(#ppGPiel2)" />
      </g>
      <path d={`M-104 ${-300 + sh} C-112 ${-420 + sh} 112 ${-430 + sh} 104 ${-300 + sh} C90 ${-350 + sh} 40 ${-372 + sh} -10 ${-356 + sh} C-50 ${-372 + sh} -90 ${-350 + sh} -104 ${-300 + sh} Z`} fill="#3A2416" />
      <Cara t={t} x={0} y={-292 + sh} s={0.46} mx={mx} my={my} boca={boca} sep={56} />
      {agobio > 0 ? <g opacity={agobio}><path d={`M-58 ${-340 + sh} L-14 ${-326 + sh} M58 ${-340 + sh} L14 ${-326 + sh}`} stroke={TINTA} strokeWidth={9} strokeLinecap="round" transform={`translate(0 0)`} /><path d={`M-48 ${-258 + sh} q22 10 40 0 M8 ${-258 + sh} q22 10 40 0`} stroke="#8A5A6A" strokeWidth={6} fill="none" opacity={0.7} /></g> : null}
      {[[L0, hl, -1], [R0, hr, 1]].map(([a, b, l], i) => (
        <g key={i}>
          <path d={brazo(a as P, b as P, l as number)} stroke={camisa} strokeWidth={52} fill="none" strokeLinecap="round" />
          <path d={brazo(a as P, b as P, l as number)} stroke="#000" strokeWidth={52} fill="none" strokeLinecap="round" opacity={0.08} />
          <circle cx={(b as P).x} cy={(b as P).y} r={32} fill="url(#ppGPiel2)" />
        </g>
      ))}
    </g>
  );
};

// Cartel de madera clara (texto ≥ 42 px)
const Cartel: React.FC<{x: number; y: number; texto: string; k: number; r?: number; c?: string; tinta?: string; s?: number}> = ({x, y, texto, k, r = 0, c = '#F7E3B5', tinta = TINTA, s = 1}) => {
  if (k <= 0) return null;
  const w = texto.length * 31 + 64;
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${back(k) * s})`}>
      <rect x={-w / 2 + 6} y={-38} width={w} height={88} rx={22} fill="#000" opacity={0.18} />
      <rect x={-w / 2} y={-44} width={w} height={88} rx={22} fill={c} stroke={TINTA} strokeWidth={6} />
      <rect x={-w / 2 + 10} y={-36} width={w - 20} height={14} rx={7} fill="#fff" opacity={0.4} />
      <Txt x={0} y={17} s={50} c={tinta}>{texto}</Txt>
    </g>
  );
};

const Marca: React.FC<{x: number; y: number; k: number; ok?: boolean; s?: number}> = ({x, y, k, ok = false, s = 1}) => (k <= 0 ? null : (
  <g transform={`translate(${x} ${y}) scale(${back(k) * s})`}>
    <circle r={48} fill={ok ? '#3DBE6A' : '#E5402F'} stroke={TINTA} strokeWidth={6} />
    <path d={ok ? 'M-24 2 L-6 20 L26 -18' : 'M-20 -20 L20 20 M20 -20 L-20 20'} stroke="#fff" strokeWidth={13} fill="none" strokeLinecap="round" strokeLinejoin="round" />
  </g>
));

const Chispas: React.FC<{x: number; y: number; k: number; n?: number; R?: number; c?: string}> = ({x, y, k, n = 8, R = 110, c = '#FFD54A'}) => (k <= 0 || k >= 1 ? null : (
  <g transform={`translate(${x} ${y})`}>{Array.from({length: n}, (_, i) => { const a = (i / n) * Math.PI * 2, r0 = R * (0.5 + k * 0.7); return <line key={i} x1={Math.cos(a) * r0} y1={Math.sin(a) * r0} x2={Math.cos(a) * (r0 + 46 * (1 - k))} y2={Math.sin(a) * (r0 + 46 * (1 - k))} stroke={c} strokeWidth={10} strokeLinecap="round" opacity={1 - k * 0.6} />; })}</g>
));

const Estrella: React.FC<{x: number; y: number; s?: number; r?: number; c?: string}> = ({x, y, s = 1, r = 0, c = '#FFD54A'}) => (
  <path d="M0 -30 L8 -8 L30 0 L8 8 L0 30 L-8 8 L-30 0 L-8 -8 Z" transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} fill={c} />
);

// Migas de papa deshecha
const Migas: React.FC<{t: number; x: number; y: number; n?: number; R?: number; k?: number; sem?: number}> = ({t, x, y, n = 14, R = 150, k = 1, sem = 1}) => (
  <g>{Array.from({length: n}, (_, i) => { const a = rnd(i, sem) * Math.PI * 2, d = R * Math.sqrt(rnd(i, sem + 1)) * k; return <path key={i} d={blob(14 + rnd(i, sem + 2) * 16, 7, i + sem, 0.5)} transform={`translate(${x + Math.cos(a) * d} ${y + Math.sin(a) * d * 0.7 + Math.sin(t * 3 + i) * 3}) rotate(${i * 40})`} fill={i % 3 ? '#F4D98E' : '#E7BF62'} />; })}</g>
);

// ═══════════════════ FONDOS ═══════════════════
// Cocina de mercado: azulejo turquesa, ventana, estante con frascos y mesa de madera
const Cocina: React.FC<{t: number; mesa?: number; vx?: number; luz?: 'dia' | 'noche' | 'alba'}> = ({t, mesa = 1300, vx = 700, luz = 'dia'}) => (
  <g>
    <rect x={-500} y={-500} width={2100} height={3000} fill="url(#ppAzul)" />
    <g transform={`translate(${vx} 450)`}>
      <rect x={-200} y={-10} width={400} height={540} rx={26} fill="#F4EFE2" />
      <rect x={-176} y={14} width={352} height={492} rx={14} fill={luz === 'noche' ? 'url(#ppLNoche)' : luz === 'alba' ? 'url(#ppLAlba)' : 'url(#ppLCielo)'} />
      {luz === 'noche' ? <g><circle cx={80} cy={120} r={40} fill="#FFF4C8" /><circle cx={98} cy={108} r={36} fill="#1E2858" />{[0, 1, 2, 3].map((i) => <circle key={i} cx={-120 + rnd(i, 9) * 240} cy={60 + rnd(i, 8) * 300} r={4} fill="#fff" opacity={0.6 + 0.4 * Math.sin(t * 3 + i)} />)}</g>
        : <g><circle cx={luz === 'alba' ? 0 : 90} cy={luz === 'alba' ? 380 : 110} r={luz === 'alba' ? 90 : 50} fill="#FFF6C8" opacity={0.9} />{[0, 1].map((i) => <ellipse key={i} cx={((i * 200 + t * 20) % 420) - 160} cy={200 + i * 110} rx={70} ry={22} fill="#fff" opacity={0.8} />)}</g>}
      <rect x={-8} y={14} width={16} height={492} fill="#F4EFE2" /><rect x={-176} y={250} width={352} height={14} fill="#F4EFE2" />
      <rect x={-220} y={520} width={440} height={30} rx={10} fill="#E6DCC6" />
      <g transform={`translate(-120 480) rotate(${Math.sin(t * 1.5) * 3})`}><rect x={-34} y={0} width={68} height={50} rx={10} fill="#C8643A" />{[-1, 0, 1].map((l) => <ellipse key={l} cx={l * 26} cy={-24} rx={16} ry={36} transform={`rotate(${l * 30} ${l * 26} -24)`} fill="#4CA83E" />)}</g>
    </g>
    {luz !== 'noche' ? <path d={`M${vx - 180} 470 L${vx + 180} 470 L${vx + 40 + Math.sin(t) * 20} ${mesa} L${vx - 560} ${mesa} Z`} fill="#FFFBE6" opacity={luz === 'alba' ? 0.22 : 0.14} /> : null}
    <g transform={`translate(${vx > 540 ? 160 : 860} 700)`}>
      <rect x={-200} y={60} width={400} height={22} rx={6} fill="#B07A44" />
      {[0, 1, 2].map((i) => <g key={i} transform={`translate(${-130 + i * 130} 0)`}><rect x={-38} y={-34 + i * 6} width={76} height={94 - i * 6} rx={16} fill={['#F7E9C8', '#E9C46A', '#D9694A'][i]} opacity={0.9} /><rect x={-40} y={-46 + i * 6} width={80} height={18} rx={6} fill="#8A5A34" /><rect x={-26} y={-20 + i * 6} width={12} height={60} rx={6} fill="#fff" opacity={0.35} /></g>)}
    </g>
    <rect x={-500} y={mesa} width={2100} height={1400} fill="url(#ppLMadera)" />
    {Array.from({length: 7}, (_, i) => <path key={i} d={`M-100 ${mesa + 40 + i * 70} Q300 ${mesa + 20 + i * 74} 600 ${mesa + 46 + i * 70} T1300 ${mesa + 36 + i * 72}`} stroke="#A9733E" strokeWidth={4} fill="none" opacity={0.35} />)}
    <rect x={-500} y={mesa - 6} width={2100} height={20} fill="#FFF0D0" opacity={0.6} />
    {luz === 'noche' ? <g><rect x={-500} y={-500} width={2100} height={3000} fill="#0A1030" opacity={0.5} /><path d="M540 -100 L540 380" stroke="#222" strokeWidth={6} /><path d="M440 470 L640 470 L600 380 L480 380 Z" fill="#3A2A20" /><ellipse cx={540} cy={470} rx={100} ry={14} fill="#FFE7A0" /><path d="M440 470 L640 470 L960 1500 L120 1500 Z" fill="#FFD27A" opacity={0.18} /></g> : null}
    {luz === 'alba' ? <rect x={-500} y={-500} width={2100} height={3000} fill="#FFB060" opacity={0.12} /> : null}
  </g>
);

// Encimera vista desde arriba: tablero de madera con franja de azulejo arriba
const Encimera: React.FC<{t: number}> = ({t}) => (
  <g>
    <rect x={-500} y={-500} width={2100} height={3000} fill="url(#ppLMadera)" />
    {Array.from({length: 16}, (_, i) => <path key={i} d={`M${-200 + i * 100} -200 Q${-180 + i * 100 + Math.sin(i) * 30} 900 ${-210 + i * 100} 2200`} stroke="#B07A44" strokeWidth={5} fill="none" opacity={0.28} />)}
    <rect x={-500} y={-500} width={2100} height={1000} fill="url(#ppAzul)" />
    <rect x={-500} y={490} width={2100} height={20} fill="#9A6A3A" opacity={0.5} />
    {Array.from({length: 8}, (_, i) => <circle key={i} cx={rnd(i, 21) * 1080} cy={600 + rnd(i, 22) * 1300} r={4 + rnd(i, 23) * 6} fill="#FFF3C8" opacity={0.3 + 0.2 * Math.sin(t * 2 + i)} />)}
  </g>
);

// Olla de esmalte rojo vista desde arriba con agua hirviendo
const OllaArriba: React.FC<{t: number; x?: number; y?: number; R?: number; turbia?: number; hierve?: number}> = ({t, x = 540, y = 1000, R = 500, turbia = 0, hierve = 1}) => (
  <g transform={`translate(${x} ${y})`}>
    <Sombra x={40} y={50} rx={R + 60} ry={R + 20} o={0.7} />
    <g filter="url(#ppRojo)">
      <rect x={R - 30} y={-52} width={150} height={104} rx={46} fill="#B8261C" />
      <rect x={-R - 120} y={-52} width={150} height={104} rx={46} fill="#B8261C" />
      <circle r={R} fill="url(#ppGRojo)" />
    </g>
    <circle r={R - 30} fill="#F6EEDC" />
    <circle r={R - 56} fill="url(#ppGAgua)" />
    {turbia > 0 ? <circle r={R - 56} fill="#E9CF7E" opacity={turbia * 0.75} /> : null}
    <path d={`M${-R + 80} ${-R * 0.4} A${R - 60} ${R - 60} 0 0 1 ${-R * 0.3} ${-R + 70}`} stroke="#fff" strokeWidth={14} fill="none" opacity={0.4} strokeLinecap="round" />
    {[0, 1, 2].map((i) => { const q = (t * 0.5 + i / 3) % 1; return <circle key={i} r={(R - 60) * q} fill="none" stroke="#fff" strokeWidth={5} opacity={0.22 * (1 - q)} />; })}
    {Array.from({length: Math.round(34 * hierve)}, (_, i) => { const a = rnd(i, 31) * Math.PI * 2, d = (R - 90) * Math.sqrt(rnd(i, 32)), q = (t * (1.1 + rnd(i, 33)) + rnd(i, 34)) % 1; return <circle key={i} cx={Math.cos(a) * d} cy={Math.sin(a) * d} r={5 + q * 22} fill="#fff" fillOpacity={0.18} stroke="#fff" strokeWidth={3} opacity={1 - q} />; })}
  </g>
);

// Olla en corte, vista de lado: paredes rojas, agua con burbujas y el fogón debajo
const OllaCorte: React.FC<{t: number; agua?: number; turbia?: number; base?: number; hierve?: number}> = ({t, agua = 700, turbia = 0, base = 1400, hierve = 1}) => {
  const xs = Array.from({length: 23}, (_, i) => 40 + i * 45);
  const ola = xs.map((x, i) => `${i ? 'L' : 'M'}${x} ${(agua + Math.sin(x * 0.02 + t * 5) * 10).toFixed(1)}`).join(' ');
  return (
    <g>
      <rect x={-500} y={-500} width={2100} height={3000} fill="url(#ppLInt)" />
      <path d={`${ola} L1030 ${base} L40 ${base} Z`} fill="url(#ppLAgua)" />
      {turbia > 0 ? <path d={`${ola} L1030 ${base} L40 ${base} Z`} fill="#E9CF7E" opacity={turbia * 0.6} /> : null}
      <path d={ola} stroke="#E8FBFF" strokeWidth={8} fill="none" opacity={0.7} />
      {Array.from({length: Math.round(28 * hierve)}, (_, i) => { const q = (t * (0.5 + rnd(i, 41) * 0.6) + rnd(i, 42)) % 1; return <circle key={i} cx={80 + rnd(i, 43) * 920 + Math.sin(t * 6 + i) * 10} cy={lerp(base - 30, agua + 20, q)} r={6 + rnd(i, 44) * 16 + q * 6} fill="#fff" fillOpacity={0.15} stroke="#fff" strokeWidth={3} opacity={0.75} />; })}
      <g filter="url(#ppRojo)">
        <rect x={-40} y={300} width={90} height={base + 60 - 300} rx={30} fill="#C42E22" />
        <rect x={1030} y={300} width={90} height={base + 60 - 300} rx={30} fill="#C42E22" />
        <rect x={-40} y={base} width={1160} height={70} rx={30} fill="#A8241A" />
      </g>
      <rect x={-500} y={base + 70} width={2100} height={600} fill="#1A1210" />
      <rect x={-500} y={base + 130} width={2100} height={30} fill="#3A3230" />
      <Fogon t={t} x={540} y={base + 150} w={980} n={11} />
    </g>
  );
};

// Sección grande de papa: piel, pulpa con células y el calor (naranja) que entra desde fuera: k 0→1
const Corte: React.FC<{t: number; x: number; y: number; R: number; k: number; sem?: number}> = ({t, x, y, R, k, sem = 3}) => {
  const ri = R * 0.92, rc = ri * (1 - clamp(k));
  return (
    <g transform={`translate(${x} ${y})`}>
      <g filter="url(#ppPiel)"><path d={blob(R, 16, sem, 0.06)} fill="url(#ppGPiel)" /></g>
      <path d={blob(ri, 16, sem, 0.06)} fill={k > 0 ? '#FFAE45' : 'url(#ppGPulpa)'} />
      {k > 0 ? <circle r={rc * 1.12} fill="url(#ppGCentro)" /> : null}
      {k > 0 && rc > 20 ? <circle r={rc} fill="none" stroke="#FF8A2A" strokeWidth={10} opacity={0.5 + 0.3 * Math.sin(t * 8)} strokeDasharray="30 18" strokeDashoffset={t * 60} /> : null}
      {Array.from({length: 40}, (_, i) => { const a = rnd(i, sem + 10) * Math.PI * 2, d = ri * 0.9 * Math.sqrt(rnd(i, sem + 11)); return <circle key={i} cx={Math.cos(a) * d} cy={Math.sin(a) * d} r={ri * 0.06} fill="none" stroke="#C99A44" strokeWidth={3} opacity={0.3} />; })}
      <ellipse rx={ri * 0.78} ry={ri * 0.74} fill="none" stroke="#E2C27A" strokeWidth={8} opacity={0.5} />
    </g>
  );
};

// ═══════════════════ ESCENAS ═══════════════════
// Cámara del reel: baja y acerca el encuadre para llenar hasta y ≈ 1500 sin tocar los subtítulos
const CamR: React.FC<{z: number; fx: number; fy: number; rot?: number; children: React.ReactNode}> = (p) => (
  <g transform="translate(540 1060) scale(1.08) translate(-540 -960)"><Cam {...p} /></g>
);
const flash = (t: number, t0: number) => <rect x={-100} y={-100} width={1280} height={2120} fill="#FFFBEA" opacity={golpe(t, t0, 0.14) * 0.45} />;

// e0 · «Misma olla, misma papa: ¡una se deshace y otra sigue dura!»
const EscGancho: React.FC<E> = ({t, c}) => {
  const tOl = c('olla'), tPa = c('papa'), tUna = c('una'), tDes = c('deshace'), tOtra = c('otra'), tDur = c('dura');
  const pB = ease(prog(t, tUna - 0.1, tUna + 0.06)), pC = ease(prog(t, tOtra - 0.08, tOtra + 0.06));
  const z = lerp(lerp(1 + 0.04 * t, 1.55, pB), 1.6, pC);
  const fx = lerp(lerp(540, 350, pB), 745, pC), fy = lerp(lerp(1000, 1010, pB), 960, pC);
  const gri = ease(prog(t, tDes, tDes + 0.6));
  const tap = golpe(t, tDur, 0.35);
  const forkY = t < tDur ? lerp(300, 846, easeIn(prog(t, tDur - 0.28, tDur))) : 846 - Math.sin(prog(t, tDur, tDur + 0.45) * Math.PI) * 110;
  const kOl = prog(t, tOl - 0.1, tOl + 0.15) * (1 - pB), kPa = prog(t, tPa - 0.1, tPa + 0.15) * (1 - pB);
  const rx = 330 + Math.sin(t * 2.2) * 10, ry = 1010 + Math.sin(t * 3) * 10, cx = 750 + Math.sin(t * 2 + 1) * 6, cy = 985 + Math.sin(t * 2.6 + 2) * 8;
  return (
    <g>
      <LuzDefs /><MisDefs />
      <CamR z={z} fx={fx} fy={fy} rot={Math.sin(t * 1.3) * 0.8}>
        <Encimera t={t} />
        <Reloj t={t} x={120} y={1360} s={0.8} ang={t * 240} />
        <g transform="translate(905 1505) rotate(-35)"><rect x={-26} y={-260} width={52} height={300} rx={20} fill="#C98A4E" /><ellipse cx={0} cy={-300} rx={66} ry={90} fill="#D79A5E" /></g>
        {[0, 1, 2].map((i) => <path key={i} d="M0 0 q40 -30 90 -6 q-30 26 -90 6 Z" transform={`translate(${60 + i * 50} ${560 + i * 40}) rotate(${i * 50})`} fill="#9A6634" />)}
        <OllaArriba t={t} />
        <Sombra x={rx + 10} y={ry + 120} rx={150} ry={30} o={0.5} />
        <Sombra x={cx + 20} y={cy + 150} rx={170} ry={34} o={0.5} />
        <Migas t={t} x={rx} y={ry + 40} n={16} R={200} k={gri} sem={3} />
        <PapaRodaja t={t} x={rx} y={ry} s={1.2} r={Math.sin(t * 2) * 6} boca={t > tDes ? 'o' : 'triste'} mx={t > tOtra ? 1 : 0.3} my={-0.2} grieta={0.2 + gri} rompe={gri * 0.5} sudor={1} sq={golpe(t, tDes, 0.3)} />
        <PapaCubo t={t} x={cx} y={cy} s={1.25} r={Math.sin(t * 1.6) * 3} boca={t > tDur ? 'feliz' : 'feliz'} mx={-0.4} my={t > tOtra ? -0.8 : 0} ceja={lerp(0.35, 1, ease(prog(t, tDur, tDur + 0.15)))} sq={tap} />
        {t > tOtra - 0.1 ? <Tenedor x={770} y={forkY} s={0.8} r={8} /> : null}
        <Chispas x={760} y={880} k={prog(t, tDur, tDur + 0.4)} R={70} />
        {kPa > 0 ? <g opacity={kPa}><path d={`M540 770 Q420 830 ${rx + 40} ${ry - 100} M540 770 Q660 830 ${cx - 20} ${cy - 120}`} stroke="#FFF6D8" strokeWidth={8} strokeDasharray="18 14" strokeDashoffset={-t * 60} fill="none" /><PapaEntera t={t} x={540} y={760} s={0.42 * back(kPa)} /></g> : null}
        <Cartel x={540} y={640} texto="MISMA PAPA" k={kPa} r={-3} />
        <Cartel x={540} y={1380} texto="MISMA OLLA" k={kOl} r={2} c="#FFE9B8" />
        <Vaho t={t} x={540} y={800} w={700} n={8} alto={300} o={0.45} />
      </CamR>
      {flash(t, tUna)}{flash(t, tOtra)}
      <Vin />
    </g>
  );
};

// e1 · «Y no es el fuego. Míralo por dentro.»
const EscFuego: React.FC<E> = ({t, c}) => {
  const tFu = c('fuego'), tMi = c('Míralo'), tDe = c('dentro');
  const pB = ease(prog(t, tMi - 0.05, tMi + 0.2));
  const z = lerp(1.02 + 0.03 * t, 1.42, pB), fx = lerp(540, 700, pB), fy = lerp(1010, 1000, pB);
  const lup = easeOut(prog(t, tMi, tMi + 0.25)), ab = ease(prog(t, tDe - 0.05, tDe + 0.2));
  const L = {x: lerp(1250, 735, lup), y: lerp(1400, 1020, lup)};
  const niega = prog(t, tFu - 0.15, tFu) * (1 - prog(t, tMi, tMi + 0.2));
  return (
    <g>
      <LuzDefs /><MisDefs />
      <CamR z={z} fx={fx} fy={fy}>
        <OllaCorte t={t} agua={640} base={1300} />
        <PapaRodaja t={t} x={320} y={960 + Math.sin(t * 3) * 10} s={0.92} r={-24} boca="o" mx={0.6} grieta={0.9} rompe={0.35} sudor={1} />
        <Migas t={t} x={300} y={1080} n={10} R={120} sem={7} />
        <PapaCubo t={t} x={735} y={1020 + Math.sin(t * 2.4) * 8} s={1.05} boca="feliz" mx={-0.6} my={0.5} ceja={0.8} />
        <Llama t={t} x={540} y={1460} s={0.62} boca={t > tFu ? 'o' : 'feliz'} niega={niega} manos={ease(prog(t, 0.1, 0.35))} />
        {lup > 0 ? (
          <g transform={`translate(${L.x} ${L.y})`}>
            <clipPath id="ppLupa"><circle r={205} /></clipPath>
            <g clipPath="url(#ppLupa)">
              <rect x={-220} y={-220} width={440} height={440} fill="#7FC9D6" />
              <g transform={`scale(${lerp(1.3, 1.7, ab)})`}>
                <rect x={-120} y={-90} width={240} height={220} rx={10} fill="url(#ppGPulpa)" />
                <rect x={-120} y={-110} width={240} height={30} rx={8} fill="url(#ppGPiel)" />
                {ab > 0 ? <g opacity={ab}>{Array.from({length: 18}, (_, i) => <circle key={i} cx={-100 + (i % 6) * 40} cy={-60 + Math.floor(i / 6) * 60} r={18} fill="none" stroke="#C99A44" strokeWidth={3} opacity={0.55} />)}<rect x={-120} y={-90} width={240} height={220} rx={10} fill="none" stroke={NAR} strokeWidth={14} opacity={0.6} /></g> : null}
                <Cara t={t} x={0} y={10} s={0.3} boca={ab > 0.5 ? 'o' : 'feliz'} mx={0} my={-0.3} />
              </g>
              {ab > 0 ? [[-170, -40], [170, 20], [-120, 150], [130, -150]].map(([a, b], i) => <Calor key={i} t={t} x={a} y={b} s={back(prog(t, tDe + i * 0.06, tDe + 0.25 + i * 0.06)) * 0.9} fase={i} mx={-Math.sign(a)} />) : null}
            </g>
            <g filter="url(#ppMetal)"><circle r={205} fill="none" stroke="#E2B13A" strokeWidth={30} /><rect x={150} y={150} width={60} height={240} rx={26} transform="rotate(-45 180 270)" fill="#7A4A26" /></g>
            <path d="M-150 -90 A170 170 0 0 1 -60 -170" stroke="#fff" strokeWidth={14} fill="none" opacity={0.6} strokeLinecap="round" />
          </g>
        ) : null}
        <Cartel x={540} y={540} texto="¿QUIÉN FUE?" k={prog(t, 0, 0.18) * (1 - prog(t, tMi - 0.25, tMi - 0.05))} r={-4} c="#FFE07A" />
        <Vaho t={t} x={540} y={600} w={800} n={6} alto={200} o={0.35} />
      </CamR>
      {flash(t, tMi)}
      <Vin />
    </g>
  );
};

// e2 · «El calor entra por fuera y avanza hacia el centro.»
const EscCalor: React.FC<E> = ({t, d, c}) => {
  const tEn = c('entra'), tFu = c('fuera'), tAv = c('avanza'), tCe = c('centro');
  const R = 460, ri = R * 0.92;
  const k = ease(prog(t, tFu - 0.1, d)) * 0.58, rc = ri * (1 - k);
  const pB = ease(prog(t, tAv - 0.05, tAv + 0.15));
  const z = lerp(1, 1.28, pB) + 0.03 * t;
  return (
    <g>
      <LuzDefs /><MisDefs />
      <CamR z={z} fx={540} fy={1000} rot={lerp(-2, 1, pB)}>
        <rect x={-500} y={-500} width={2100} height={3000} fill="url(#ppLAgua)" />
        <rect x={-500} y={1560} width={2100} height={600} fill="#7A1A12" />
        {Array.from({length: 22}, (_, i) => { const q = (t * (0.4 + rnd(i, 51) * 0.5) + rnd(i, 52)) % 1; return <circle key={i} cx={rnd(i, 53) * 1080} cy={lerp(1700, 300, q)} r={8 + rnd(i, 54) * 18} fill="#fff" fillOpacity={0.12} stroke="#fff" strokeWidth={3} opacity={0.6} />; })}
        <Corte t={t} x={540} y={1000} R={R} k={k} />
        {Array.from({length: 8}, (_, i) => {
          const a = (i / 8) * Math.PI * 2 + Math.PI / 8, te = tEn + i * 0.05;
          const hop = prog(t, te, te + 0.22);
          const r0 = lerp(R + 110 + Math.sin(t * 4 + i) * 10, R - 60, ease(hop));
          const r = Math.min(r0, rc + 48);
          const lift = Math.sin(hop * Math.PI) * 50;
          return <Calor key={i} t={t} x={540 + Math.cos(a) * r} y={1000 + Math.sin(a) * r - lift} s={1.25} fase={i * 0.7} camina={t > tAv ? 1 : 0.3} mx={-Math.cos(a)} my={-Math.sin(a)} boca={hop > 0 && hop < 1 ? 'risa' : 'feliz'} />;
        })}
        {t > tCe - 0.1 ? <g transform={`translate(540 1000) scale(${back(prog(t, tCe - 0.1, tCe + 0.2))})`}>{[60, 42, 24].map((r, i) => <circle key={i} r={r} fill={i % 2 ? '#fff' : ROJ} />)}</g> : null}
        <PapaCubo t={t} x={150} y={1370} s={0.42} boca="o" sudor={1} mx={0.7} my={-0.6} />
        <Rot x={300} y={520} ax={215} ay={675} k={prog(t, tEn - 0.1, tEn + 0.15) * (1 - pB)}>PIEL</Rot>
        <Rot x={780} y={1340} ax={560} ay={1030} k={prog(t, tCe - 0.1, tCe + 0.15)}>CENTRO</Rot>
      </CamR>
      {flash(t, tAv)}
      <Vin />
    </g>
  );
};

const CELDAS = [{x: 180, y: 640, r: 150}, {x: 470, y: 700, r: 135}, {x: 190, y: 960, r: 150}, {x: 470, y: 1020, r: 145}, {x: 200, y: 1290, r: 150}, {x: 480, y: 1340, r: 135}];
// e3 · «Más de tres cuartas partes de una papa son agua.»
const EscAgua: React.FC<E> = ({t, c}) => {
  const tTr = c('tres'), tPar = c('partes'), tPa = c('papa'), tAg = c('agua');
  const iris = easeOut(prog(t, 0, 0.35));
  const nivel = 0.775 * ease(prog(t, tTr, tPar + 0.3)), resto = ease(prog(t, tPa - 0.1, tPa + 0.2));
  const pB = ease(prog(t, tPa - 0.05, tPa + 0.15));
  const z = lerp(1, 1.22, pB) + 0.02 * t, fx = lerp(540, 680, pB), fy = lerp(1000, 1040, pB);
  const GX = 680, GW = 220, GT = 800, GH = 600;
  const guino = golpe(t, tAg, 0.6);
  return (
    <g>
      <LuzDefs /><MisDefs />
      <CamR z={z} fx={fx} fy={fy}>
        <rect x={-500} y={-500} width={2100} height={3000} fill="url(#ppLAgua)" />
        <Corte t={t} x={540} y={1000} R={460} k={0} />
        <clipPath id="ppIris"><circle cx={420} cy={1000} r={iris * 1600} /></clipPath>
        <g clipPath="url(#ppIris)">
          <rect x={-500} y={-500} width={2100} height={3000} fill="url(#ppLMicro)" />
          {Array.from({length: 16}, (_, i) => <circle key={i} cx={rnd(i, 61) * 1080} cy={((rnd(i, 62) * 1400 - t * 40) % 1400 + 1400) % 1400 + 400} r={4 + rnd(i, 63) * 8} fill="#BFF4F0" opacity={0.25} />)}
          <g filter="url(#ppCelda)">{CELDAS.map((p, i) => <path key={i} d={blob(p.r, 9, i + 2, 0.18, t * 2)} transform={`translate(${p.x} ${p.y})`} fill="url(#ppGCelda)" stroke="#E0A93A" strokeWidth={14} />)}</g>
          {CELDAS.map((p, i) => [0, 1].map((j) => {
            const salta = j === 0 ? prog(t, tTr + i * 0.09, tTr + i * 0.09 + 0.45) : 0;
            const x0 = p.x + (j ? 40 : -40), y0 = p.y + (j ? 30 : -20) + Math.sin(t * 3 + i + j) * 8;
            const x = lerp(x0, GX + GW / 2, ease(salta)), y = lerp(y0, GT + 40, ease(salta)) - Math.sin(salta * Math.PI) * 160;
            if (salta >= 1) return null;
            return (
              <g key={`${i}${j}`} transform={`translate(${x} ${y}) scale(${(1 + guino * 0.3) * (1 - salta * 0.4)})`}>
                <path d="M0 -60 C26 -24 40 0 40 18 A40 40 0 0 1 -40 18 C-40 0 -26 -24 0 -60 Z" fill="url(#ppGGota)" />
                <ellipse cx={-14} cy={-6} rx={8} ry={14} fill="#fff" opacity={0.6} />
                <Cara t={t + i} x={0} y={14} s={0.16} boca={t > tAg ? 'risa' : 'feliz'} mx={salta > 0 ? 1 : 0} />
              </g>
            );
          }))}
          <g>
            <rect x={GX - 10} y={GT - 10} width={GW + 20} height={GH + 20} rx={30} fill="#E8FBFF" opacity={0.25} />
            <clipPath id="ppVaso"><rect x={GX} y={GT} width={GW} height={GH} rx={24} /></clipPath>
            <g clipPath="url(#ppVaso)">
              <rect x={GX} y={GT} width={GW} height={GH} fill="#0E3A48" opacity={0.5} />
              <path d={`M${GX} ${GT + GH * (1 - nivel) + Math.sin(t * 6) * 6} Q${GX + GW / 2} ${GT + GH * (1 - nivel) - 14} ${GX + GW} ${GT + GH * (1 - nivel) + Math.sin(t * 6 + 2) * 6} L${GX + GW} ${GT + GH} L${GX} ${GT + GH} Z`} fill="url(#ppGGota)" />
              {resto > 0 ? <g><rect x={GX} y={GT + GH * (0.225 * (1 - resto)) - 4} width={GW} height={GH * 0.225 * resto + 4} fill="url(#ppGPulpa)" />{[0, 1, 2, 3].map((i) => <circle key={i} cx={GX + 40 + i * 48} cy={GT + 70} r={7} fill="#D9B060" opacity={resto} />)}</g> : null}
            </g>
            {[0.25, 0.5, 0.75].map((m) => <g key={m}><line x1={GX + GW - 60} y1={GT + GH * (1 - m)} x2={GX + GW + 6} y2={GT + GH * (1 - m)} stroke="#fff" strokeWidth={6} /></g>)}
            <rect x={GX + 22} y={GT + 30} width={22} height={GH - 80} rx={11} fill="#fff" opacity={0.35} />
            <rect x={GX - 10} y={GT - 10} width={GW + 20} height={GH + 20} rx={30} fill="none" stroke="#E8FBFF" strokeWidth={8} opacity={0.9} />
          </g>
          {t > tTr ? <g transform={`translate(790 730) scale(${back(prog(t, tTr - 0.05, tTr + 0.25)) * (1 + golpe(t, tPar, 0.3) * 0.15)})`}><Txt x={0} y={0} s={120} c="#FFE07A">3/4</Txt></g> : null}
          <Rot x={330} y={520} ax={260} ay={600} k={prog(t, 0.3, 0.5) * (1 - pB)}>CÉLULAS</Rot>
          <Rot x={560} y={1180} ax={760} ay={1260} k={prog(t, tAg - 0.1, tAg + 0.15)}>AGUA</Rot>
        </g>
      </CamR>
      <Fuente x={540} y={1480} texto="USDA" k={prog(t, tTr, tTr + 0.25)} />
      {flash(t, tPa)}
      <Vin />
    </g>
  );
};

// Tabla de cortar vista de frente (tablero sobre la mesa)
const TablaFrente: React.FC<{x0: number; x1: number; y: number}> = ({x0, x1, y}) => (
  <g>
    <Sombra x={(x0 + x1) / 2} y={y + 70} rx={(x1 - x0) / 2 + 30} ry={22} />
    <g filter="url(#vDuro)">
      <path d={`M${x0 + 30} ${y - 30} L${x1 - 30} ${y - 30} L${x1} ${y + 20} L${x0} ${y + 20} Z`} fill="#E7B67A" />
      <rect x={x0} y={y + 20} width={x1 - x0} height={44} rx={10} fill="#B87A42" />
    </g>
    <path d={`M${x0 + 60} ${y - 6} L${x1 - 60} ${y - 6}`} stroke="#C99258" strokeWidth={4} opacity={0.6} />
  </g>
);

// e4 · «Corta dos piezas: una fina, otra gruesa. ¿Cuál termina antes?»
const EscCorta: React.FC<E> = ({t, c}) => {
  const tCo = c('Corta'), tUna = c('una'), tFi = c('fina'), tGr = c('gruesa'), tCu = c('Cuál'), tAn = c('antes');
  const baja = easeIn(prog(t, tCo, tCo + 0.16)), corte = tCo + 0.16;
  const sube = easeIn(prog(t, corte + 0.35, corte + 0.9));
  const hy = lerp(lerp(640, 840, baja), 300, sube);
  const sep = easeOut(prog(t, corte, corte + 0.3));
  const pB = ease(prog(t, tUna - 0.06, tUna + 0.1)), pC = ease(prog(t, tCu - 0.06, tCu + 0.1));
  const z = lerp(lerp(1.02, 1.34, pB), 0.98, pC), fx = lerp(lerp(540, 520, pB), 540, pC), fy = lerp(lerp(1060, 1130, pB), 1030, pC);
  const infla = ease(prog(t, tGr - 0.05, tGr + 0.2));
  const mira = pC > 0.5;
  return (
    <g>
      <LuzDefs /><MisDefs />
      <CamR z={z} fx={fx} fy={fy}>
        <Cocina t={t} mesa={1290} vx={720} />
        <TablaFrente x0={110} x1={970} y={1270} />
        <g transform="translate(70 1330)">{[-1, 0, 1].map((l) => <path key={l} d={`M0 0 Q${l * 40} -120 ${l * 70} -200`} stroke="#4CA83E" strokeWidth={10} fill="none" />)}{[-1, 0, 1].map((l) => <ellipse key={`h${l}`} cx={l * 70} cy={-200} rx={22} ry={34} fill="#5CB84A" />)}</g>
        {t < corte ? <PapaEntera t={t} x={560} y={1150} s={1.1} /> : null}
        {t >= corte ? (
          <g>
            <Sombra x={lerp(520, 320, sep)} y={1265} rx={120} ry={18} />
            <Sombra x={lerp(600, 740, sep)} y={1262} rx={150} ry={22} />
            <PapaRodaja t={t} x={lerp(520, 320, sep)} y={1130 - golpe(t, tFi, 0.3) * 40} s={0.78} r={lerp(-30, 0, sep) + Math.sin(t * 18) * (t > tFi ? 5 : 0)} boca={t > tFi ? 'o' : 'triste'} mx={mira ? 1 : 0.5} my={mira ? -0.9 : 0} sudor={t > tFi ? 1 : 0} sq={golpe(t, tFi, 0.3)} />
            <PapaCubo t={t} x={lerp(600, 740, sep)} y={1120 - infla * 20} s={0.95 * (1 + infla * 0.16)} r={lerp(20, 0, sep)} boca={t > tGr ? 'risa' : 'feliz'} mx={mira ? 0.6 : -0.6} my={mira ? -0.9 : 0} ceja={0.4 + infla * 0.6} sq={golpe(t, tGr, 0.3)} brillo={golpe(t, tGr, 0.6)} />
            <Migas t={t} x={560} y={1220} n={8} R={90} k={sep} sem={11} />
          </g>
        ) : null}
        <Chispas x={560} y={1150} k={prog(t, corte, corte + 0.35)} R={120} c="#FFF6D8" />
        {sube < 1 ? <ManoCuchillo x={500} y={hy} r={80} s={0.9} /> : null}
        {pC > 0 ? <g transform={`translate(540 ${640 - golpe(t, tAn, 0.4) * 40}) scale(${back(prog(t, tCu - 0.05, tCu + 0.25))}) rotate(${Math.sin(t * 5) * 8})`}><Txt x={6} y={86} s={260} c="#7A4A10" o={0.35}>?</Txt><Txt x={0} y={80} s={260} c="#F7B733">?</Txt></g> : null}
        {pC > 0 ? <Reloj t={t} x={850} y={780} s={0.75 * back(prog(t, tCu, tCu + 0.25))} ang={(t - tCu) * 400} /> : null}
      </CamR>
      {flash(t, corte)}{flash(t, tUna)}{flash(t, tCu)}
      <Vin />
    </g>
  );
};

// Sección rectangular de una pieza con el calor entrando desde los bordes (dd = cuánto ha avanzado)
const Seccion: React.FC<{x: number; y: number; w: number; h: number; dd: number}> = ({x, y, w, h, dd}) => {
  const ins = Math.min(dd, w / 2, h / 2);
  return (
    <g>
      <Sombra x={x} y={y + h / 2 + 14} rx={w / 2 + 30} ry={16} />
      <g filter="url(#ppPulpa)"><rect x={x - w / 2} y={y - h / 2} width={w} height={h} rx={18} fill="#FFAE45" stroke={PIELO} strokeWidth={10} /></g>
      {ins < Math.min(w, h) / 2 - 2 ? <rect x={x - w / 2 + ins + 6} y={y - h / 2 + ins + 6} width={Math.max(0, w - 2 * ins - 12)} height={Math.max(0, h - 2 * ins - 12)} rx={12} fill="url(#ppGPulpa)" /> : null}
      {Array.from({length: Math.round((w * h) / 9000)}, (_, i) => <circle key={i} cx={x - w / 2 + 16 + rnd(i, 71) * (w - 32)} cy={y - h / 2 + 16 + rnd(i, 72) * (h - 32)} r={10} fill="none" stroke="#C99A44" strokeWidth={3} opacity={0.35} />)}
      {[34, 22, 10].map((r, i) => <circle key={i} cx={x} cy={y + 30} r={r} fill={i % 2 ? '#fff' : ROJ} />)}
    </g>
  );
};
const Regla: React.FC<{x0: number; x1: number; y: number; cx: number; col: string}> = ({x0, x1, y, cx, col}) => (
  <g>
    <g filter="url(#vDuro)"><rect x={x0 - 20} y={y} width={x1 - x0 + 40} height={60} rx={8} fill="#F2CF86" /></g>
    {Array.from({length: Math.floor((x1 - x0 + 40) / 22) + 1}, (_, i) => <line key={i} x1={x0 - 20 + i * 22} y1={y} x2={x0 - 20 + i * 22} y2={y + (i % 5 ? 16 : 30)} stroke="#7A4A20" strokeWidth={3} />)}
    <path d={`M${x0} ${y + 44} L${cx} ${y + 44}`} stroke={col} strokeWidth={12} strokeLinecap="round" />
    <path d={`M${cx - 16} ${y + 34} L${cx} ${y + 44} L${cx - 16} ${y + 54}`} stroke={col} strokeWidth={8} fill="none" strokeLinecap="round" />
  </g>
);

// e5 · «La fina tiene el centro cerquita; la gruesa, un camino larguísimo.»
const EscCamino: React.FC<E> = ({t, d, c}) => {
  const tFi = c('fina'), tCq = c('cerquita'), tGr = c('gruesa'), tLa = tGr - 0.14, tLg = c('larguísimo');
  const dF = 65 * ease(prog(t, tFi, tCq));
  const dG = 26 * ease(prog(t, tFi, tLa)) + 50 * ease(prog(t, tGr, d));
  const pB = ease(prog(t, tLa - 0.06, tLa + 0.1));
  const z = lerp(1 + 0.02 * t, 1.45, pB), fx = lerp(540, 700, pB), fy = lerp(1010, 1020, pB);
  const FX = 255, GX = 700, SY = 1000;
  return (
    <g>
      <LuzDefs /><MisDefs />
      <CamR z={z} fx={fx} fy={fy}>
        <Cocina t={t} mesa={1270} vx={300} />
        <Seccion x={FX} y={SY} w={130} h={460} dd={dF} />
        <Seccion x={GX} y={SY} w={440} h={440} dd={dG} />
        <Cara t={t} x={FX} y={870} s={0.24} boca={t > tCq ? 'risa' : 'feliz'} mx={0.3} />
        <Cara t={t} x={GX} y={880} s={0.42} boca={t > tGr ? 'o' : 'feliz'} mx={-0.5} my={0.3} />
        {t > tGr ? [0, 1].map((i) => { const q = (t * 1.5 + i * 0.5) % 1; return <ellipse key={i} cx={GX - 160 + i * 320} cy={820 + q * 50} rx={8} ry={12} fill="#BFEFFF" opacity={1 - q} />; }) : null}
        {[-1, 1].map((l) => { const x = FX + l * lerp(80, 26, ease(prog(t, tFi, tCq))); return <Calor key={l} t={t} x={x} y={SY + 30 - (t > tCq ? Math.abs(Math.sin(t * 10)) * 30 : 0)} s={0.8} fase={l} camina={t < tCq ? 1 : 0} mx={-l} boca={t > tCq ? 'risa' : 'feliz'} />; })}
        {[-1, 1].map((l) => [0, 1].map((j) => {
          const prog0 = 0.12 * ease(prog(t, tFi, tLa)) + 0.3 * ease(prog(t, tGr, d)) - j * 0.05;
          const x = GX + l * lerp(250, 40, clamp(prog0)), y = SY + 30 + (j ? 110 : -110) * 0.5;
          const sienta = l === 1 && j === 1 && t > tLg ? 1 : 0;
          return (
            <g key={`${l}${j}`}>
              {Array.from({length: 6}, (_, k) => { const fx2 = GX + l * (250 - k * 22); return Math.abs(fx2 - GX) > Math.abs(x - GX) + 10 ? <ellipse key={k} cx={fx2} cy={y + 34 + (k % 2) * 8} rx={7} ry={4} fill="#B9420C" opacity={0.6} /> : null; })}
              <Calor t={t} x={sienta ? GX + l * 190 : x} y={y} s={0.85} fase={l + j} camina={sienta ? 0 : 1} mx={-l} sienta={sienta} boca={sienta ? 'o' : 'feliz'} />
            </g>
          );
        }))}
        <Regla x0={FX - 65} x1={FX + 65} y={1280} cx={FX} col="#3DBE6A" />
        <Regla x0={GX - 220} x1={GX + 220} y={1280} cx={GX} col={NAR} />
        <Cartel x={FX} y={700} texto="CAMINO CORTO" k={prog(t, tFi - 0.1, tFi + 0.15) * (1 - pB)} s={0.82} c="#CFF5D6" r={-2} />
        <Cartel x={GX} y={700} texto="CAMINO LARGO" k={prog(t, tGr - 0.1, tGr + 0.15)} s={0.82} c="#FFD9B0" r={2} />
        <Marca x={FX + 90} y={1180} k={prog(t, tCq, tCq + 0.2)} ok s={0.8} />
      </CamR>
      {flash(t, tLa)}
      <Vin />
    </g>
  );
};

// e6 · «Pero mientras esperas, ¡la fina se está rindiendo!»
const EscRinde: React.FC<E> = ({t, c}) => {
  const tMi = c('mientras'), tEs = c('esperas'), tLa = c('la'), tRi = c('rindiendo');
  const pB = ease(prog(t, tLa - 0.06, tLa + 0.12));
  const z = lerp(1.05, 1.5, pB), fx = lerp(560, 360, pB), fy = lerp(1000, 980, pB);
  const ban = back(prog(t, tRi - 0.05, tRi + 0.25)), cae = prog(t, tRi + 0.1, tRi + 0.6);
  return (
    <g>
      <LuzDefs /><MisDefs />
      <CamR z={z} fx={fx} fy={fy} rot={lerp(-4, 2, pB)}>
        <OllaCorte t={t} agua={600} base={1360} hierve={1.5} />
        <Reloj t={t} x={870} y={560} s={0.75} ang={t * 200 + ease(prog(t, tMi, tEs + 0.4)) * 1080} suena={prog(t, tMi, tMi + 0.1) * (1 - prog(t, tEs + 0.4, tEs + 0.6))} />
        <PapaCubo t={t} x={760} y={1060 + Math.sin(t * 2.4) * 8} s={1.05} boca={t > tEs ? 'o' : 'feliz'} mx={0.6} my={-0.9} ceja={0.7} />
        {ban > 0 ? <g transform={`translate(${380} ${900}) rotate(${12}) scale(${ban})`}><rect x={-6} y={-220} width={12} height={220} rx={6} fill="#8A5A34" /><path d={`M6 -220 Q60 ${-240 + Math.sin(t * 10) * 12} 120 -214 L120 -140 Q60 ${-160 + Math.sin(t * 10 + 1) * 12} 6 -146 Z`} fill="#fff" stroke="#D8D2C4" strokeWidth={4} /></g> : null}
        <PapaRodaja t={t} x={330} y={1000 + Math.sin(t * 3) * 10} s={1} r={-12} boca="triste" mx={0.3} my={-0.3} grieta={1} rompe={0.55 + cae * 0.15} sudor={1} llora={1} sq={golpe(t, tRi, 0.3)} />
        {cae > 0 ? <path d={blob(40, 8, 9, 0.4)} transform={`translate(${lerp(450, 500, cae)} ${lerp(1050, 1320, easeIn(cae))}) rotate(${cae * 200})`} fill="url(#ppGPulpa)" stroke={PIELO} strokeWidth={6} /> : null}
        <Migas t={t} x={330} y={1180} n={14} R={150} sem={13} />
        <Cartel x={720} y={800} texto="¡PERO FALTA!" k={prog(t, tEs - 0.1, tEs + 0.15) * (1 - pB)} r={3} c="#FFE07A" />
        <Vaho t={t} x={560} y={560} w={900} n={8} alto={160} o={0.4} />
      </CamR>
      {flash(t, tLa)}
      <Vin />
    </g>
  );
};

// Campanita dorada
const Campana: React.FC<{t: number; x: number; y: number; s?: number; suena?: number}> = ({t, x, y, s = 1, suena = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${Math.sin(t * 40) * 18 * suena}) scale(${s})`}>
    <g filter="url(#ppMetal)"><path d="M0 -80 C50 -80 60 -30 62 10 C64 40 80 50 84 60 L-84 60 C-80 50 -64 40 -62 10 C-60 -30 -50 -80 0 -80 Z" fill="url(#ppGAmar)" /></g>
    <circle cy={-90} r={14} fill="#C98F12" /><circle cy={74} r={18} fill="#B07A10" />
    {suena > 0 ? [-1, 1].map((l) => <path key={l} d={`M${l * 100} -30 q${l * 22} 30 0 60`} stroke="#F7B733" strokeWidth={8} fill="none" strokeLinecap="round" opacity={suena} />) : null}
  </g>
);

// e7 · «Cuando la gruesa por fin está lista, la fina ya se deshizo.»
const EscLista: React.FC<E> = ({t, c}) => {
  const tFin = c('fin'), tLi = c('lista'), tLa = c('la', 1), tDz = c('deshizo');
  const pB = ease(prog(t, tLa - 0.06, tLa + 0.12));
  const z = lerp(1 + 0.03 * t, 1.6, pB), fx = lerp(540, 380, pB), fy = lerp(1000, 1060, pB);
  const forkY = lerp(260, 850, easeIn(prog(t, tLi - 0.25, tLi)));
  const hunde = ease(prog(t, tDz - 0.1, tDz + 0.4));
  return (
    <g>
      <LuzDefs /><MisDefs />
      <CamR z={z} fx={fx} fy={fy} rot={Math.sin(t * 1.2) * 1}>
        <Encimera t={t} />
        <OllaArriba t={t} turbia={0.85} hierve={0.7} />
        <Migas t={t} x={370} y={1060} n={26} R={220} sem={17} />
        <Cara t={t} x={370} y={lerp(985, 1040, hunde)} s={0.3} r={lerp(0, -28, hunde)} boca={t > tLa ? 'o' : 'triste'} mx={0.6} my={-0.6} />
        <path d={blob(150, 10, 4, 0.3, t * 2)} transform="translate(370 1110) scale(1.35 0.62)" fill="#F2D27E" />
        <path d={blob(90, 8, 6, 0.3, t * 2)} transform="translate(300 1090) scale(1.2 0.5)" fill="#F7DE98" />
        {hunde > 0.6 ? [0, 1].map((i) => { const q = (t * 1.6 + i * 0.5) % 1; return <circle key={i} cx={400 + i * 20} cy={1030 - q * 60} r={8 + q * 10} fill="none" stroke="#fff" strokeWidth={4} opacity={1 - q} />; }) : null}
        <Sombra x={710} y={1110} rx={170} ry={34} o={0.5} />
        <PapaCubo t={t} x={690} y={960} s={1.15} cocido={1} boca={t > tFin ? 'risa' : 'feliz'} mx={-0.3} my={-0.4} ceja={1} brillo={0.3 + golpe(t, tFin, 0.8)} sq={golpe(t, tLi, 0.3)} />
        {t > tLi - 0.25 ? <Tenedor x={720} y={forkY} s={0.8} r={-6} /> : null}
        <Campana t={t} x={880} y={640} s={0.8} suena={prog(t, tFin, tFin + 0.05) * (1 - prog(t, tFin + 0.6, tFin + 0.8))} />
        {[0, 1, 2, 3, 4].map((i) => <Estrella key={i} x={690 + Math.cos(i * 1.3) * 230} y={960 + Math.sin(i * 1.3) * 200} s={back(prog(t, tFin + i * 0.05, tFin + 0.3 + i * 0.05)) * (1 - prog(t, tFin + 0.9, tFin + 1.2))} r={t * 90} />)}
        <Cartel x={700} y={1330} texto="LISTA" k={prog(t, tLi - 0.05, tLi + 0.2) * (1 - pB)} c="#CFF5D6" r={-3} />
        <Rot x={560} y={830} ax={390} ay={1020} k={prog(t, tLa + 0.1, tLa + 0.35)}>¿Y LA FINA?</Rot>
        <Vaho t={t} x={540} y={900} w={800} n={10} alto={360} o={0.55} />
      </CamR>
      {flash(t, tLa)}
      <Vin />
    </g>
  );
};

// Olla roja pequeña vista de lado (con cara opcional y aureola de «inocente»)
const OllaPeq: React.FC<{t: number; x: number; y: number; s?: number; cara?: boolean; boca?: Boca; halo?: number; mx?: number}> = ({t, x, y, s = 1, cara = false, boca = 'feliz', halo = 0, mx = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <Sombra x={0} y={156} rx={200} ry={26} />
    <g filter="url(#ppRojo)">
      <rect x={-214} y={-72} width={70} height={36} rx={18} fill="#B8261C" />
      <rect x={144} y={-72} width={70} height={36} rx={18} fill="#B8261C" />
      <path d="M-162 -100 L162 -100 L152 118 Q150 150 118 150 L-118 150 Q-150 150 -152 118 Z" fill="url(#ppGRojo)" />
    </g>
    <ellipse cx={0} cy={-100} rx={166} ry={26} fill="#F6EEDC" />
    <ellipse cx={0} cy={-96} rx={142} ry={17} fill="#8ED6DE" />
    <path d="M-124 -60 L-118 110" stroke="#fff" strokeWidth={14} opacity={0.35} strokeLinecap="round" />
    {cara ? <Cara t={t} x={0} y={14} s={0.45} boca={boca} mx={mx} /> : null}
    {halo > 0 ? <ellipse cx={0} cy={-180 + Math.sin(t * 4) * 6} rx={110 * back(halo)} ry={24 * back(halo)} fill="none" stroke="#FFD54A" strokeWidth={14} /> : null}
  </g>
);

const HOJA = 'M0 0 C-10 -30 -62 -40 -62 -82 C-62 -112 -20 -122 0 -92 C20 -122 62 -112 62 -82 C62 -40 10 -30 0 0 Z';
const Trebol: React.FC<{x: number; y: number; s?: number; r?: number; parte?: number}> = ({x, y, s = 1, r = 0, parte = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <path d={`M0 0 Q${20 + parte * 30} 120 ${-10} 230`} stroke="#3C8A34" strokeWidth={16} fill="none" strokeLinecap="round" />
    <g filter="url(#vHoja)">{[0, 1, 2, 3].map((i) => <path key={i} d={HOJA} transform={`rotate(${i * 90 + 45 + parte * (i % 2 ? 25 : -25)}) translate(0 ${-parte * 60})`} fill="url(#ppGTrebol)" />)}</g>
    {[0, 1, 2, 3].map((i) => <path key={i} d="M0 -10 L0 -70" transform={`rotate(${i * 90 + 45 + parte * (i % 2 ? 25 : -25)}) translate(0 ${-parte * 60})`} stroke="#2E7A2A" strokeWidth={5} opacity={0.6} />)}
  </g>
);

// e8 · «El problema no es la olla ni tu suerte: es el cuchillo.»
const EscCuchillo: React.FC<E> = ({t, c}) => {
  const tOl = c('olla'), tSu = c('suerte'), tEs = c('es', 1), tCu = c('cuchillo');
  const pB = ease(prog(t, tEs - 0.05, tEs + 0.15));
  const z = lerp(1 + 0.02 * t, 1.4, pB), fx = lerp(540, 790, pB), fy = lerp(1050, 1060, pB);
  const encoge = Math.sin(prog(t, tCu + 0.1, tCu + 0.7) * Math.PI);
  const foco = ease(prog(t, tCu - 0.15, tCu + 0.1));
  return (
    <g>
      <LuzDefs /><MisDefs />
      <CamR z={z} fx={fx} fy={fy}>
        <Cocina t={t} mesa={1300} vx={540} />
        <TablaFrente x0={600} x1={1040} y={1300} />
        <OllaPeq t={t} x={230} y={1150} s={0.85} cara boca={t > tOl ? 'feliz' : 'o'} halo={prog(t, tOl, tOl + 0.25)} mx={0.5} />
        <Trebol x={540} y={1020 + Math.sin(t * 2) * 10} s={0.9} r={Math.sin(t * 1.5) * 6} parte={ease(prog(t, tSu, tSu + 0.3))} />
        {t > tSu ? <path d="M450 920 L630 1110 M630 920 L450 1110" stroke="#E5402F" strokeWidth={22} strokeLinecap="round" strokeDasharray={300} strokeDashoffset={300 * (1 - prog(t, tSu, tSu + 0.2))} /> : null}
        {foco > 0 ? <g opacity={foco}><rect x={-500} y={-500} width={2100} height={3000} fill="#0A0A20" opacity={0.45} /><path d="M740 420 L880 420 L1060 1320 L580 1320 Z" fill="#FFF3B8" opacity={0.3} /><ellipse cx={820} cy={1300} rx={240} ry={44} fill="url(#ppGFoco)" /></g> : null}
        <g transform={`translate(810 ${1265 - encoge * 20})`}>
          {[-1, 1].map((l) => <g key={l}><path d={`M${l * 40} -200 L${l * 100} ${-200 - encoge * 70}`} stroke="#8A97A3" strokeWidth={12} strokeLinecap="round" /><circle cx={l * 100} cy={-200 - encoge * 70} r={14} fill="#B8C2CC" /></g>)}
          <Cuchillo x={0} y={0} s={1.15} r={-90} />
          <Cara t={t} x={0} y={-230} s={0.3} boca={t > tCu ? 'risa' : 'feliz'} mx={-0.4} r={encoge * 10} />
          {t < tCu ? <path d="M-30 -270 L-10 -262 M30 -270 L10 -262" stroke={TINTA} strokeWidth={6} strokeLinecap="round" /> : null}
        </g>
        <Cartel x={230} y={790} texto="OLLA" k={prog(t, 0, 0.2)} s={0.85} r={-3} />
        <Cartel x={540} y={790} texto="SUERTE" k={prog(t, 0.1, 0.3)} s={0.85} r={2} />
        <Cartel x={820} y={790} texto="CUCHILLO" k={prog(t, 0.2, 0.4)} s={0.85} r={-2} c={foco > 0.5 ? '#FFE07A' : '#F7E3B5'} />
        <Marca x={320} y={745} k={prog(t, tOl, tOl + 0.2)} s={0.8} />
        <Marca x={655} y={745} k={prog(t, tSu, tSu + 0.2)} s={0.8} />
        <Marca x={950} y={745} k={prog(t, tCu, tCu + 0.2)} ok s={0.8} />
        <Chispas x={810} y={1000} k={prog(t, tCu, tCu + 0.5)} R={160} />
      </CamR>
      {flash(t, tEs)}
      <Vin />
    </g>
  );
};

const Sobre: React.FC = () => (
  <g>
    <rect x={-90} y={-60} width={180} height={120} rx={14} fill="#FFF6E4" stroke="#C98F12" strokeWidth={6} />
    <path d="M-86 -54 L0 14 L86 -54" stroke="#C98F12" strokeWidth={6} fill="none" />
    <circle cx={0} cy={12} r={18} fill={ROJ} />
  </g>
);

// e9 · «Mándaselo a quien jura que las papas le salen raras.»
const EscEnvia: React.FC<E> = ({t, d, c}) => {
  const tMa = c('Mándaselo'), tJu = c('jura'), tPa = c('papas'), tRa = c('raras');
  const pB = ease(prog(t, tPa - 0.06, tPa + 0.12));
  const z = lerp(1.02, 1.45, pB), fx = lerp(540, 560, pB), fy = lerp(1020, 1150, pB);
  const jura = ease(prog(t, tJu - 0.1, tJu + 0.15));
  const PX = 330, PY = 1140;
  const gira = ease(prog(t, tRa - 0.1, tRa + 0.4)) * 360;
  return (
    <g>
      <LuzDefs /><MisDefs />
      <CamR z={z} fx={fx} fy={fy}>
        <rect x={-500} y={-500} width={2100} height={3000} fill="#F6D2A6" />
        {Array.from({length: 12}, (_, i) => <rect key={i} x={-100 + i * 110} y={-500} width={50} height={1800} fill="#F0C490" opacity={0.5} />)}
        <g transform="translate(160 470)"><rect x={-130} y={0} width={300} height={520} rx={20} fill="#F4EFE2" /><rect x={-110} y={20} width={260} height={480} rx={10} fill="url(#ppLCielo)" /><rect x={10} y={20} width={14} height={480} fill="#F4EFE2" /><circle cx={80} cy={110} r={40} fill="#FFF6C8" /></g>
        <g transform="translate(850 560)"><rect x={-110} y={-80} width={220} height={170} rx={10} fill="#C98A4E" /><rect x={-92} y={-62} width={184} height={134} fill="#9FD8C8" /><path d="M-92 72 L-30 0 L20 50 L60 10 L92 50 L92 72 Z" fill="#4CA83E" /></g>
        <path d={`M560 ${600 + Math.sin(t) * 4} q-30 -60 0 -110`} stroke="#4CA83E" strokeWidth={0} />
        <rect x={-500} y={1300} width={2100} height={1000} fill="#B87A42" />
        <rect x={-500} y={1300} width={2100} height={22} fill="#E8B880" />
        <Persona t={t} x={PX} y={PY} s={0.95} hl={{x: -150, y: 165}} hr={{x: lerp(150, 175, jura), y: lerp(165, -370, jura)}} boca={jura > 0.5 ? 'risa' : 'feliz'} mx={t < tPa ? 0.7 : 0.5} my={t < tPa ? -0.3 : 0.7} camisa="#3E7BC4" delantal />
        <Sombra x={570} y={1350} rx={230} ry={30} />
        <ellipse cx={570} cy={1330} rx={230} ry={56} fill="#F8F4EC" />
        <ellipse cx={570} cy={1322} rx={170} ry={36} fill="#E9E2D2" />
        <path d={blob(70, 8, 3, 0.4, t * 2)} transform="translate(470 1300) scale(1.2 0.55)" fill="#F2D27E" />
        <g transform={`rotate(${gira} 690 1250)`}><PapaCubo t={t} x={690} y={1250} s={0.38} boca="risa" mx={-0.6} ceja={1} /></g>
        <g transform={`rotate(${-gira} 560 1270)`}><PapaRodaja t={t} x={560} y={1270} s={0.34} boca="risa" grieta={0.6} mx={0.4} /></g>
        {t > tRa - 0.05 ? [[470, 1150], [690, 1080], [580, 1110]].map(([a, b], i) => <g key={i} transform={`translate(${a} ${b - Math.abs(Math.sin(t * 8 + i)) * 20}) scale(${back(prog(t, tRa + i * 0.06, tRa + 0.25 + i * 0.06))})`}><Txt x={0} y={20} s={70} c="#C0421C">?</Txt></g>) : null}
        <g transform={`translate(800 950) rotate(8)`}>
          <rect x={-125} y={-220} width={250} height={440} rx={40} fill="#1C2620" />
          <rect x={-108} y={-200} width={216} height={400} rx={28} fill="#F7F3E8" />
          <rect x={-108} y={-200} width={216} height={70} fill={VERDE} />
          <g transform={`translate(0 80) scale(${1 + golpe(t, tMa, 0.3) * 0.2})`}><circle r={60} fill={NAR} /><path d="M-26 6 L28 -20 L6 30 L0 10 Z" fill="#fff" /></g>
        </g>
        <g opacity={1 - pB}>
          {[[540, 640, 60], [620, 600, 70], [700, 650, 55], [610, 690, 50]].map(([a, b, r], i) => <circle key={i} cx={a} cy={b} r={r} fill="#fff" opacity={0.95} />)}
          <circle cx={470} cy={740} r={20} fill="#fff" /><circle cx={440} cy={780} r={12} fill="#fff" />
          <Txt x={620} y={670} s={90} c="#8A5A34">?</Txt>
        </g>
        <EnvioVuela t={t} t0={tMa} t1={tMa + 0.55} de={{x: 800, y: 1030}} a={{x: 420, y: 900}} alto={220} s0={0.9} s1={0.6}><Sobre /></EnvioVuela>
      </CamR>
      {flash(t, tPa)}
      <Vin />
    </g>
  );
};

const POS6 = [0, 1, 2, 3, 4, 5].map((i) => ({x: 330 + (i % 3) * 210, y: i < 3 ? 860 : 1120}));
// e10 · «Corta todo igual y la cocción sale pareja.»
const EscIgual: React.FC<E> = ({t, c}) => {
  const tCo = c('Corta'), tIg = c('igual'), tCc = c('cocción'), tPj = c('pareja');
  const enOlla = t >= tCc - 0.05;
  const cubT = (i: number) => tCo + 0.05 + i * 0.1;
  const z = enOlla ? 1.04 + 0.04 * (t - tCc) : 1 + 0.03 * t;
  const dor = ease(prog(t, tPj - 0.1, tPj + 0.2));
  return (
    <g>
      <LuzDefs /><MisDefs />
      {!enOlla ? (
        <CamR z={z} fx={540} fy={1000}>
          <Encimera t={t} />
          <Sombra x={560} y={1060} rx={500} ry={480} o={0.6} />
          <g filter="url(#vDuro)"><rect x={70} y={560} width={940} height={900} rx={60} fill="url(#gTabla)" /></g>
          {Array.from({length: 9}, (_, i) => <path key={i} d={`M100 ${620 + i * 96} Q540 ${600 + i * 100} 980 ${625 + i * 96}`} stroke="#8A5A2A" strokeWidth={4} fill="none" opacity={0.3} />)}
          {POS6.map((p, i) => t > cubT(i) ? <g key={i}><Sombra x={p.x + 10} y={p.y + 90} rx={90} ry={18} /><PapaCubo t={t + i} x={p.x} y={p.y} s={0.62 * back(prog(t, cubT(i), cubT(i) + 0.18))} boca="feliz" mx={0} my={-0.4} sq={golpe(t, cubT(i), 0.25)} /></g> : null)}
          <Regla x0={230} x1={850} y={1330} cx={850} col="#3DBE6A" />
          {t > tIg ? [0, 1, 2].map((i) => <path key={i} d={`M${245 + i * 210} 1300 L${415 + i * 210} 1300`} stroke="#3DBE6A" strokeWidth={14} strokeLinecap="round" opacity={prog(t, tIg + i * 0.06, tIg + 0.15 + i * 0.06)} />) : null}
          <ManoCuchillo x={lerp(130, 190, Math.abs(Math.sin(t * 9)))} y={1000 + golpe(t, cubT(Math.min(5, Math.max(0, Math.floor((t - tCo) / 0.1)))), 0.1) * 30} r={-70} s={0.9} />
          <Cartel x={560} y={640} texto="TODO IGUAL" k={prog(t, tIg - 0.1, tIg + 0.15)} r={-2} c="#CFF5D6" />
        </CamR>
      ) : (
        <CamR z={z} fx={540} fy={1000} rot={Math.sin(t * 1.3) * 1.2}>
          <Encimera t={t} />
          <OllaArriba t={t} hierve={1} />
          {POS6.map((p, i) => { const ent = prog(t, tCc + i * 0.05, tCc + 0.3 + i * 0.05); const x = lerp(p.x, 360 + (i % 3) * 180, ent), y = lerp(560, p.y + (i < 3 ? 30 : 10), ent) - Math.sin(ent * Math.PI) * 160; return ent > 0 ? <g key={i}><circle cx={360 + (i % 3) * 180} cy={p.y + 30} r={golpe(t, tCc + 0.3 + i * 0.05, 0.5) * 120} fill="none" stroke="#fff" strokeWidth={8} opacity={0.7} /><PapaCubo t={t + i} x={x} y={y + Math.sin(t * 3 + i) * 6} s={0.5} cocido={dor} boca={dor > 0.5 ? 'risa' : 'feliz'} sq={golpe(t, tPj, 0.3)} brillo={golpe(t, tPj, 0.7)} /></g> : null; })}
          <Reloj t={t} x={120} y={1340} s={0.8} ang={360 * prog(t, tCc, tPj)} suena={prog(t, tPj, tPj + 0.05)} />
          <Marca x={540} y={600} k={prog(t, tPj, tPj + 0.25)} ok s={1.3} />
          <Vaho t={t} x={540} y={850} w={700} n={7} alto={280} o={0.45} />
        </CamR>
      )}
      {flash(t, tCc)}{flash(t, tPj)}
      <Vin />
    </g>
  );
};

// e11 · «Sigues la receta y aun así te sale crudo y pasado.»
const EscProblema: React.FC<E> = ({t, c}) => {
  const tSi = c('Sigues'), tTe = c('te'), tCr = c('crudo'), tPs = c('pasado');
  const pB = ease(prog(t, tTe - 0.06, tTe + 0.12));
  const z = lerp(1.02, 1.38, pB), fx = lerp(540, 580, pB), fy = lerp(1020, 1110, pB);
  const mano = ease(prog(t, tCr - 0.05, tCr + 0.2));
  const dedo = Math.sin(t * 6) * 20 * (1 - mano);
  const forkY = t < tCr ? lerp(800, 1150, easeIn(prog(t, tCr - 0.25, tCr))) : 1150 - Math.sin(prog(t, tCr, tCr + 0.4) * Math.PI) * 120;
  const deshace = ease(prog(t, tPs, tPs + 0.4));
  return (
    <g>
      <LuzDefs /><MisDefs />
      <CamR z={z} fx={fx} fy={fy}>
        <Cocina t={t} mesa={1290} vx={760} luz="noche" />
        <Reloj t={t} x={870} y={800} s={0.55} ang={0} suena={0.5 + 0.5 * Math.sin(t * 10)} />
        <OllaPeq t={t} x={640} y={1150} s={0.5} />
        <Vaho t={t} x={640} y={1080} w={160} n={5} alto={240} o={0.5} />
        <Persona t={t} x={300} y={1150} hl={{x: -96, y: -392}} hr={{x: lerp(170 + dedo, 96, mano), y: lerp(125, -392, mano)}} boca={t > tCr ? 'o' : 'triste'} agobio={1} mx={mano > 0.5 ? 0.8 : 0.5} my={0.7} caida={deshace} camisa="#F2B53A" />
        <g transform="translate(470 1272)"><path d="M-130 -10 L0 0 L0 30 L-140 20 Z" fill="#FFFDF4" /><path d="M130 -10 L0 0 L0 30 L140 20 Z" fill="#F4EEDD" />{[0, 1, 2].map((i) => <path key={i} d={`M-110 ${0 + i * 7} L-20 ${6 + i * 7} M20 ${6 + i * 7} L110 ${0 + i * 7}`} stroke="#B9A88A" strokeWidth={3} />)}<rect x={-140} y={20} width={280} height={14} rx={5} fill="#C0421C" /></g>
        <Sombra x={790} y={1310} rx={200} ry={28} />
        <ellipse cx={790} cy={1290} rx={200} ry={50} fill="#F8F4EC" />
        <PapaCubo t={t} x={720} y={1222} s={0.42} boca={t > tCr ? 'o' : 'feliz'} ceja={1} sq={golpe(t, tCr, 0.3)} />
        <PapaRodaja t={t} x={870} y={1250 + deshace * 20} s={0.38} boca={deshace > 0.3 ? 'triste' : 'o'} grieta={0.5 + deshace} rompe={deshace * 0.8} sq={-deshace * 0.8} />
        <Migas t={t} x={870} y={1270} n={10} R={90} k={deshace} sem={23} />
        {t > tCr - 0.3 ? <Tenedor x={730} y={forkY} s={0.6} r={10} /> : null}
        <Chispas x={730} y={1140} k={prog(t, tCr, tCr + 0.4)} R={60} c="#FFF6D8" />
        <g opacity={1 - pB}>
          {[[500, 600, 70], [600, 560, 80], [700, 600, 70], [620, 640, 70], [760, 640, 50], [440, 650, 50]].map(([a, b, r], i) => <circle key={i} cx={a} cy={b} r={r * back(prog(t, 0, 0.25))} fill="#C9D2DC" />)}
          <circle cx={420} cy={740} r={18} fill="#C9D2DC" /><circle cx={390} cy={780} r={11} fill="#C9D2DC" />
          {t > 0.1 ? <Txt x={600} y={630} s={46} c="#2A3448">¿Qué hago mal?</Txt> : null}
        </g>
      </CamR>
      {flash(t, tTe)}
      <Vin />
    </g>
  );
};

// Pantalla de modo cocina de este reel (paso 1 → paso 2)
const PantallaPapas: React.FC<{t: number; tSig: number; tLuz?: number}> = ({t, tSig, tLuz = -1}) => {
  const sl = ease(prog(t, tSig, tSig + 0.25));
  const paso = (n: number, l1: string, l2: string, dib: React.ReactNode) => (
    <g>
      <g transform="translate(-310 -350)"><rect width={230} height={62} rx={31} fill={VERDE} /><Txt x={115} y={44} s={38} c="#fff">{`Paso ${n}`}</Txt></g>
      <Txt x={-310} y={-200} s={50} c="#163A2A" a="start">{l1}</Txt>
      <Txt x={-310} y={-138} s={50} c="#163A2A" a="start">{l2}</Txt>
      <g transform="translate(0 90)">{dib}</g>
    </g>
  );
  return (
    <g>
      {tLuz >= 0 ? <rect x={-330} y={-370} width={270} height={82} rx={41} fill="#FFE07A" opacity={golpe(t, tLuz, 0.6)} /> : null}
      <g transform={`translate(${-sl * 700} 0)`}>{paso(1, 'Corta las papas', 'del mismo tamaño', <g>{[-1, 0, 1].map((l) => <PapaCubo key={l} t={t + l} x={l * 200} y={0} s={0.45} boca="feliz" mx={0.3} my={-0.3} />)}</g>)}</g>
      <g transform={`translate(${(1 - sl) * 700} 0)`}>{paso(2, 'Ponlas juntas', 'en la olla', <g><OllaPeq t={t} x={0} y={30} s={0.8} />{[-1, 0, 1].map((l) => <PapaCubo key={l} t={t + l} x={l * 80} y={-90} s={0.3} cocido={0.4} boca="feliz" my={-0.5} />)}</g>)}</g>
      <g transform={`translate(0 430) scale(${1 - golpe(t, tSig, 0.25) * 0.1})`}><rect x={-220} y={-56} width={440} height={112} rx={56} fill={VERDE} /><Txt x={0} y={18} s={50} c="#fff">Siguiente</Txt></g>
    </g>
  );
};

// e12 · «Con Caluru sigues un paso, luego otro, y cocinar da menos miedo.»
const EscCaluru: React.FC<E> = ({t, c}) => {
  const tUn = c('un'), tLu = c('luego'), tCo = c('cocinar'), tMe = c('menos'), tMi = c('miedo');
  const pB = ease(prog(t, tUn - 0.06, tUn + 0.12)), pC = ease(prog(t, tCo - 0.06, tCo + 0.12));
  const z = lerp(lerp(1.02, 1.3, pB), 1.12, pC), fx = lerp(lerp(540, 670, pB), 470, pC), fy = lerp(lerp(1020, 960, pB), 1010, pC);
  const alivio = ease(prog(t, tMe, tMi + 0.3));
  return (
    <g>
      <LuzDefs /><MisDefs />
      <CamR z={z} fx={fx} fy={fy}>
        <Cocina t={t} mesa={1290} vx={760} luz="alba" />
        <circle cx={300} cy={860} r={380} fill="url(#ppGHalo)" opacity={0.25 + alivio * 0.4} />
        <Persona t={t} x={300} y={1150} hl={{x: -150, y: 130}} hr={{x: lerp(150, 30, alivio), y: lerp(130, -40, alivio)}} boca={alivio > 0.4 ? 'risa' : 'feliz'} mx={alivio > 0.4 ? 0.2 : 0.8} my={alivio > 0.4 ? 0 : 0.2} caida={-alivio * 0.6} camisa="#F2B53A" delantal />
        <Movil id="ppE12" x={670} y={1000} s={0.7} sub="Modo cocina" brillo={0.5 + 0.5 * golpe(t, tLu, 0.5)}>
          <PantallaPapas t={t} tSig={tLu} tLuz={tUn} />
        </Movil>
        <Sombra x={250} y={1400} rx={210} ry={28} />
        <ellipse cx={250} cy={1370} rx={210} ry={52} fill="#F8F4EC" />
        {[-1, 0, 1].map((l) => <PapaCubo key={l} t={t + l} x={250 + l * 110} y={1320 + Math.abs(l) * 10} s={0.3} cocido={1} boca="feliz" mx={1} my={-0.6} />)}
        <PapaCubo t={t} x={840} y={1370} s={0.4} cocido={1} boca={alivio > 0.4 ? 'risa' : 'feliz'} mx={-0.6} my={-0.8} ceja={0.6} />
        {[0, 1, 2, 3, 4, 5].map((i) => { const q = (t * 0.6 + i / 6) % 1; return <Estrella key={i} x={140 + i * 70 + Math.sin(t * 2 + i) * 20} y={lerp(1150, 620, q)} s={(0.5 + alivio) * Math.sin(q * Math.PI)} r={t * 80} c="#FFE07A" />; })}
        <Chispas x={300} y={860} k={prog(t, tMi, tMi + 0.5)} R={200} />
      </CamR>
      {flash(t, tUn)}{flash(t, tCo)}
      <Vin />
    </g>
  );
};

// e13 · «Si tienes iPhone, comenta APP y te envío Caluru.»
const EscCTA: React.FC<E> = ({t, d, c, f}) => {
  const tCm = c('comenta'), tAp = c('APP'), tEn = c('envío'), tCa = c('Caluru');
  const vuelve = ease(prog(t, d - 0.5, d - 0.3));
  const ent = back(prog(t, 0, 0.25)) * (1 + golpe(t, tAp, 0.3) * 0.12 + golpe(t, tCm, 0.3) * 0.05);
  const saluda = (i: number) => Math.sin(t * 12 + i) * 30 * prog(t, tCa - 0.1, tCa + 0.1);
  return (
    <g>
      <LuzDefs /><MisDefs />
      <CamR z={1 + 0.03 * t} fx={540} fy={1000}>
        <rect x={-500} y={-500} width={2100} height={3000} fill="url(#ppCrema)" />
        {Array.from({length: 12}, (_, i) => { const q = (t * 0.3 + rnd(i, 81)) % 1; return <circle key={i} cx={rnd(i, 82) * 1080} cy={lerp(1600, 500, q)} r={8 + rnd(i, 83) * 16} fill="none" stroke="#F0C890" strokeWidth={4} opacity={0.7} />; })}
        <g transform={`translate(340 640) scale(${ent})`}>
          <path d="M-230 -110 L230 -110 Q260 -110 260 -80 L260 80 Q260 110 230 110 L60 110 L10 170 L0 110 L-230 110 Q-260 110 -260 80 L-260 -80 Q-260 -110 -230 -110 Z" fill="#fff" stroke={VERDE} strokeWidth={10} />
          <Txt x={0} y={55} s={160} c={VERDE} ls={6}>APP</Txt>
        </g>
        <Movil id="ppE13" x={730} y={950} s={0.5} sub="Modo cocina" latido={golpe(t, tCa, 0.5)} brillo={golpe(t, tCa, 0.6)}>
          <PantallaPapas t={t} tSig={-10} />
        </Movil>
        <g transform={`rotate(${saluda(0) * 0.3} 200 980)`}>
          <path d={`M330 980 L${400} ${890 - saluda(0)}`} stroke="#C99A44" strokeWidth={14} strokeLinecap="round" /><circle cx={400} cy={890 - saluda(0)} r={20} fill="#E3BC6C" />
          <PapaCubo t={t} x={200} y={980} s={0.85} boca="risa" mx={1} my={-0.3} ceja={1} />
        </g>
        <g transform={`rotate(${saluda(1) * 0.3} 200 1230)`}>
          <path d={`M330 1220 L${390} ${1140 - saluda(1)}`} stroke="#C99A44" strokeWidth={14} strokeLinecap="round" /><circle cx={390} cy={1140 - saluda(1)} r={20} fill="#E3BC6C" />
          <PapaRodaja t={t} x={200} y={1230} s={0.72} boca="risa" mx={1} my={-0.3} />
        </g>
        <EnvioVuela t={t} t0={tEn - 0.3} t1={tEn + 0.15} de={{x: 380, y: 760}} a={{x: 730, y: 900}} alto={160}><Sobre /></EnvioVuela>
        <TarjetaCaluru t={t} t0={tEn} x={590} y={1320} s={0.95} />
        {[0, 1, 2, 3].map((i) => <Estrella key={i} x={730 + Math.cos(i * 1.6) * 330} y={1060 + Math.sin(i * 1.6) * 360} s={back(prog(t, tCa + i * 0.05, tCa + 0.3 + i * 0.05))} r={t * 90} />)}
      </CamR>
      <Vin />
      {vuelve > 0 ? <g opacity={vuelve}><EscGancho t={0.1 + Math.max(0, t - (d - 0.5))} d={3.85} c={() => 99} f={f} /></g> : null}
    </g>
  );
};

export const tramos: Tramo[] = [
  {de: 0, a: 0, C: EscGancho},
  {de: 1, a: 1, C: EscFuego},
  {de: 2, a: 2, C: EscCalor},
  {de: 3, a: 3, C: EscAgua},
  {de: 4, a: 4, C: EscCorta},
  {de: 5, a: 5, C: EscCamino},
  {de: 6, a: 6, C: EscRinde},
  {de: 7, a: 7, C: EscLista},
  {de: 8, a: 8, C: EscCuchillo},
  {de: 9, a: 9, C: EscEnvia},
  {de: 10, a: 10, C: EscIgual},
  {de: 11, a: 11, C: EscProblema},
  {de: 12, a: 12, C: EscCaluru},
  {de: 13, a: 13, C: EscCTA},
];
