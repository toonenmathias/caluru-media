import React from 'react';
import {Cam, Txt, Fuente, back, clamp, ease, easeIn, easeOut, golpe, lerp, prog, rnd, E, Tramo} from '../base';
import {LuzDefs, Vol, G, Sombra, Vaho, Vin, Cara, Rot, Boca} from '../luz';
import {Movil, PantallaPlan, ComentarioAPP, EnvioVuela} from '../kit';

// Reel «El abrigo invisible del huevo»: Pepa (sin lavar, con cutícula-abrigo) y Sam (lavado, siempre en frío).
// Paleta: crema, marrón huevo, turquesa, azul hielo, naranja cálido.

const MisDefs: React.FC = () => (
  <defs>
    <Vol id="hvCasc" b={16} s="#7A3E18" so={0.5} lo={0.55} e={0.5} ex={30} tex={['0.045', 1.6]} />
    <Vol id="hvCascF" b={16} s="#2C4F80" so={0.5} lo={0.6} e={0.6} ex={30} tex={['0.045', 1.4]} />
    <Vol id="hvBlando" b={14} s="#8A3A12" so={0.45} lo={0.5} e={0.4} ex={24} />
    <Vol id="hvPluma" b={10} s="#9A4A16" so={0.5} lo={0.55} e={0.25} ex={20} tex={['0.03', 2.2]} />
    <Vol id="hvCaliza" b={10} s="#7A5A30" so={0.45} lo={0.5} e={0.2} ex={20} tex={['0.06', 3.4]} />
    <Vol id="hvMetal" b={8} s="#20343E" so={0.5} lo={0.6} e={0.8} ex={40} />
    <Vol id="hvVidrio" b={10} s="#1C5A7A" so={0.35} lo={0.8} e={0.9} ex={46} />
    <G id="hvMarron" c={[[0, '#FBE0BC'], [0.45, '#EDB27A'], [0.85, '#C97B44'], [1, '#9E5426']]} />
    <G id="hvFrio" c={[[0, '#F2FAFF'], [0.45, '#BCD9F2'], [0.85, '#7EA8D4'], [1, '#4E78A8']]} />
    <G id="hvRosa" c={[[0, '#FFE6DA'], [0.45, '#F9B79C'], [0.85, '#E07B5E'], [1, '#B4523A']]} />
    <G id="hvAbr" cx="30%" cy="25%" r="85%" c={[[0, '#FFFFFF', 0.75], [0.35, '#D6FBFF', 0.3], [0.8, '#9EEBF2', 0.18], [1, '#6ED8E6', 0.5]]} />
    <G id="hvGall" c={[[0, '#FFF0D2'], [0.5, '#F6B866'], [0.9, '#D97E32'], [1, '#A85520']]} />
    <G id="hvBac" c={[[0, '#E6CCFF'], [0.5, '#A774E0'], [1, '#5E2E9A']]} />
    <G id="hvGota" c={[[0, '#FFFFFF', 0.95], [0.4, '#BFEFFF', 0.7], [0.9, '#5EC2EE', 0.75], [1, '#2E88C0', 0.9]]} />
    <G id="hvEsp" c={[[0, '#FFF6B0'], [0.6, '#F7D54A'], [1, '#C9A11C']]} />
    <G id="hvPiel" c={[[0, '#FFE2C8'], [0.6, '#F2B48C'], [1, '#C98058']]} />
    <G id="hvHalo" cx="50%" cy="50%" r="50%" c={[[0, '#FFF4C8', 0.75], [0.5, '#FFD98A', 0.3], [1, '#FFD98A', 0]]} />
    <G id="hvHaloF" cx="50%" cy="50%" r="50%" c={[[0, '#E8FBFF', 0.7], [0.5, '#9EDCF5', 0.28], [1, '#9EDCF5', 0]]} />
    <G id="hvPoroLuz" cx="50%" cy="50%" r="50%" c={[[0, '#FFF6B8', 0.95], [0.5, '#FFD54A', 0.5], [1, '#FFB020', 0]]} />
    <G id="hvTomate" c={[[0, '#FF9C7A'], [0.5, '#E8432A'], [1, '#A82014']]} />
    <G id="hvLimon" c={[[0, '#FFFBC0'], [0.5, '#F7DE3A'], [1, '#C9A812']]} />
    <G id="hvHielo" c={[[0, '#FFFFFF', 0.95], [0.5, '#D8F4FF', 0.8], [1, '#8CCBEB', 0.9]]} />
    <linearGradient id="hvCocina" x1="0" y1="0" x2="0.25" y2="1"><stop offset="0" stopColor="#14423F" /><stop offset="0.3" stopColor="#3F8F84" /><stop offset="0.65" stopColor="#8FD0C2" /><stop offset="1" stopColor="#5BA898" /></linearGradient>
    <linearGradient id="hvNocheC" x1="0" y1="0" x2="0.2" y2="1"><stop offset="0" stopColor="#070C1E" /><stop offset="0.45" stopColor="#18264A" /><stop offset="1" stopColor="#2C3C66" /></linearGradient>
    <linearGradient id="hvCalidaC" x1="0" y1="0" x2="0.2" y2="1"><stop offset="0" stopColor="#2A140C" /><stop offset="0.4" stopColor="#8A4A24" /><stop offset="1" stopColor="#E0A060" /></linearGradient>
    <linearGradient id="hvBano" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0B3A48" /><stop offset="0.4" stopColor="#2A9AB0" /><stop offset="1" stopColor="#7CD8E2" /></linearGradient>
    <linearGradient id="hvMicro" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#081C26" /><stop offset="0.45" stopColor="#174E5E" /><stop offset="1" stopColor="#2B7A86" /></linearGradient>
    <linearGradient id="hvCalizaG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#F7E8CC" /><stop offset="0.6" stopColor="#E3C394" /><stop offset="1" stopColor="#C49A62" /></linearGradient>
    <linearGradient id="hvMembr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFF9EE" /><stop offset="1" stopColor="#E8DCC8" /></linearGradient>
    <linearGradient id="hvGranero" x1="0" y1="0" x2="0.3" y2="1"><stop offset="0" stopColor="#2A1408" /><stop offset="0.4" stopColor="#7A3E1A" /><stop offset="1" stopColor="#D88A40" /></linearGradient>
    <linearGradient id="hvPaja" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFDA70" /><stop offset="1" stopColor="#B07A1E" /></linearGradient>
    <linearGradient id="hvFabrica" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0A2630" /><stop offset="0.5" stopColor="#1E5866" /><stop offset="1" stopColor="#2E7480" /></linearGradient>
    <linearGradient id="hvCinta" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#5A6A72" /><stop offset="0.5" stopColor="#9AAAB2" /><stop offset="1" stopColor="#5A6A72" /></linearGradient>
    <linearGradient id="hvNoche" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#050A1A" /><stop offset="0.5" stopColor="#12204A" /><stop offset="1" stopColor="#24346A" /></linearGradient>
    <linearGradient id="hvFrigo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#CFEFFF" /><stop offset="1" stopColor="#8CC0E2" /></linearGradient>
    <linearGradient id="hvSuper" x1="0" y1="0" x2="0.3" y2="1"><stop offset="0" stopColor="#2E1A0C" /><stop offset="0.4" stopColor="#9A5A28" /><stop offset="1" stopColor="#F2C27A" /></linearGradient>
    <linearGradient id="hvMadera" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#F0C48C" /><stop offset="0.4" stopColor="#D49A5C" /><stop offset="1" stopColor="#9A5E30" /></linearGradient>
    <linearGradient id="hvNevera" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFFFFF" /><stop offset="0.5" stopColor="#E4F4FC" /><stop offset="1" stopColor="#B8DCEE" /></linearGradient>
    <linearGradient id="hvVerdeC" x1="0" y1="0" x2="0.3" y2="1"><stop offset="0" stopColor="#0A2A1E" /><stop offset="0.45" stopColor="#1E6A4A" /><stop offset="1" stopColor="#3FA878" /></linearGradient>
    <linearGradient id="hvRayo" x1="0" y1="0" x2="0.4" y2="1"><stop offset="0" stopColor="#FFF6D0" stopOpacity="0.55" /><stop offset="1" stopColor="#FFF6D0" stopOpacity="0" /></linearGradient>
    <linearGradient id="hvRayoF" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#E4F8FF" stopOpacity="0.6" /><stop offset="1" stopColor="#E4F8FF" stopOpacity="0" /></linearGradient>
  </defs>
);

// ═══════════════════════ PIEZAS ═══════════════════════
const HV = 'M0 -300 C82 -300 128 -172 128 -102 C128 -36 72 0 0 0 C-72 0 -128 -36 -128 -102 C-128 -172 -82 -300 0 -300 Z';
type Col = 'marron' | 'frio' | 'rosa';
type HP = {t: number; x: number; y: number; s?: number; r?: number; col?: Col; boca?: Boca; mx?: number; my?: number; abrigo?: number; gorro?: number; bufanda?: number; sombrero?: number; sudor?: number; brazos?: number; brazoD?: number; tirita?: number; sq?: number; cejas?: number; mojado?: number; manta?: number; fase?: number; destello?: number};
// Huevo con carita: Pepa (marrón, con abrigo = cutícula) o Sam (con gorro de ducha / bufanda)
const Huevo: React.FC<HP> = ({t, x, y, s = 1, r = 0, col = 'marron', boca = 'feliz', mx = 0, my = 0, abrigo = 0, gorro = 0, bufanda = 0, sombrero = 0, sudor = 0, brazos = 0, brazoD, tirita = 0, sq = 0, cejas = 0, mojado = 0, manta = 0, fase = 0, destello = 0}) => {
  const sh = Math.sin(t * 40 + fase) * 5 * tirita;
  const bal = Math.sin(t * 2.1 + fase) * 2.2;
  const sx = 1 + sq * 0.1, sy = 1 - sq * 0.1;
  const piel = col === 'marron' ? '#9E5426' : col === 'frio' ? '#4E78A8' : '#B4523A';
  const brazo = (l: number, k: number) => {
    const hx = l * lerp(168, 178, k), hy = lerp(-30, -232, k);
    return (
      <g key={l}>
        <path d={`M${l * 118} -112 Q${l * 176} ${lerp(-90, -120, k)} ${hx} ${hy}`} stroke={piel} strokeWidth={13} fill="none" strokeLinecap="round" />
        <circle cx={hx} cy={hy} r={16} fill={piel} />
        <circle cx={hx - l * 4} cy={hy - 5} r={6} fill="#fff" opacity={0.3} />
      </g>
    );
  };
  return (
    <g transform={`translate(${x + sh} ${y}) rotate(${r + bal}) scale(${s * sx} ${s * sy})`}>
      {destello > 0 ? <ellipse cx={0} cy={-150} rx={260} ry={300} fill={col === 'frio' ? 'url(#hvHaloF)' : 'url(#hvHalo)'} opacity={destello} /> : null}
      {brazo(-1, brazos)}{brazo(1, brazoD ?? brazos)}
      <g filter={col === 'frio' ? 'url(#hvCascF)' : 'url(#hvCasc)'}>
        <path d={HV} fill={col === 'marron' ? 'url(#hvMarron)' : col === 'frio' ? 'url(#hvFrio)' : 'url(#hvRosa)'} />
        {col !== 'frio' ? Array.from({length: 9}, (_, i) => <ellipse key={i} cx={-80 + rnd(i, 3) * 160} cy={-250 + rnd(i, 4) * 220} rx={3 + rnd(i, 5) * 4} ry={2 + rnd(i, 6) * 3} fill="#7A3A16" opacity={0.28} />) : null}
      </g>
      <path d="M-70 -236 Q-104 -180 -100 -116" stroke="#fff" strokeWidth={12} fill="none" opacity={0.35} strokeLinecap="round" />
      {mojado > 0 ? <g opacity={mojado}>{Array.from({length: 7}, (_, i) => <ellipse key={i} cx={-90 + rnd(i, 7) * 180} cy={-260 + rnd(i, 8) * 230 + ((t * 40 + i * 30) % 40)} rx={7} ry={10} fill="#E8FAFF" opacity={0.85} />)}</g> : null}
      {abrigo > 0 ? (
        <g opacity={abrigo}>
          <path d={HV} transform="translate(0 -150) scale(1.08) translate(0 150)" fill="url(#hvAbr)" stroke="#E6FDFF" strokeWidth={7} />
          <path d="M-74 -78 Q-30 -66 0 -50 Q30 -66 74 -78" stroke="#E6FDFF" strokeWidth={7} fill="none" strokeLinecap="round" />
          <path d="M0 -50 L0 -6" stroke="#E6FDFF" strokeWidth={5} opacity={0.8} />
          {[-34, -16].map((yy) => <circle key={yy} cx={14} cy={yy} r={6} fill="#FFFFFF" opacity={0.9} />)}
          <path d="M-60 -268 Q-118 -200 -112 -120" stroke="#fff" strokeWidth={16} fill="none" opacity={0.75} strokeLinecap="round" />
          <g transform={`translate(78 -236) rotate(${t * 40})`}><path d="M0 -26 L6 -6 L26 0 L6 6 L0 26 L-6 6 L-26 0 L-6 -6 Z" fill="#fff" /></g>
        </g>
      ) : null}
      {manta > 0 ? (
        <g transform={`translate(0 ${(1 - manta) * 40})`} opacity={manta}>
          <path d="M-132 -92 Q-60 -110 0 -96 Q60 -110 132 -92 L128 -30 Q70 6 0 6 Q-70 6 -128 -30 Z" fill="#E86A5A" />
          {[-80, -30, 20, 70].map((xx) => <path key={xx} d={`M${xx} -100 L${xx + 6} 4`} stroke="#FFD0B0" strokeWidth={6} opacity={0.6} />)}
          <path d="M-130 -64 Q0 -48 130 -64" stroke="#FFD0B0" strokeWidth={6} fill="none" opacity={0.6} />
        </g>
      ) : null}
      {bufanda > 0 ? (
        <g opacity={bufanda}>
          <path d="M80 -78 L100 6 L138 -4 L112 -86 Z" fill="#D93A3A" />
          <path d="M-126 -96 Q0 -60 126 -96 L122 -56 Q0 -18 -122 -56 Z" fill="#E84848" />
          {[-80, -36, 8, 52, 96].map((xx) => <path key={xx} d={`M${xx} ${-84 + Math.abs(xx) * 0.08} l14 34`} stroke="#fff" strokeWidth={10} opacity={0.85} />)}
          <path d="M104 -40 l22 -6 M110 -20 l22 -6" stroke="#fff" strokeWidth={8} />
        </g>
      ) : null}
      <Cara t={t + fase} x={0} y={-150} s={0.5} mx={mx} my={my} boca={boca} sep={74} />
      {cejas > 0 ? [-1, 1].map((l) => <path key={l} d={`M${l * 24} ${-186 - cejas * 14} Q${l * 37} ${-196 - cejas * 16} ${l * 52} ${-186 - cejas * 12}`} stroke="#2A1710" strokeWidth={6} fill="none" strokeLinecap="round" />) : null}
      {gorro > 0 ? (
        <g transform={`translate(0 ${-272 - (1 - gorro) * 120})`} opacity={clamp(gorro * 2)}>
          <path d="M-96 6 C-96 -64 96 -64 96 6 Z" fill="#FF9EC6" />
          {Array.from({length: 9}, (_, i) => <circle key={i} cx={-96 + i * 24} cy={8} r={13} fill="#FF9EC6" />)}
          {Array.from({length: 7}, (_, i) => <circle key={`p${i}`} cx={-60 + i * 20} cy={-22 + (i % 2) * 14} r={5} fill="#fff" opacity={0.75} />)}
          <path d="M-60 -30 Q-30 -48 0 -50" stroke="#fff" strokeWidth={7} fill="none" opacity={0.6} strokeLinecap="round" />
        </g>
      ) : null}
      {sombrero > 0 ? (
        <g transform={`translate(0 ${-266 - (1 - sombrero) * 120}) rotate(-8)`} opacity={clamp(sombrero * 2)}>
          <ellipse cx={0} cy={0} rx={150} ry={30} fill="#E8C060" />
          <path d="M-76 -2 C-76 -86 76 -86 76 -2 Z" fill="#F2D27A" />
          <path d="M-74 -18 Q0 -6 74 -18 L76 -2 Q0 10 -76 -2 Z" fill="#C83A30" />
          {[-110, -50, 10, 70].map((xx) => <path key={xx} d={`M${xx} -6 l30 10`} stroke="#B8902E" strokeWidth={4} opacity={0.7} />)}
        </g>
      ) : null}
      {sudor > 0 ? [0, 1, 2].map((i) => {
        const q = (t * 1.4 + i * 0.37 + fase) % 1, l = i % 2 ? 1 : -1;
        return <path key={i} d="M0 -16 C8 -4 12 4 12 10 C12 18 6 22 0 22 C-6 22 -12 18 -12 10 C-12 4 -8 -4 0 -16 Z" transform={`translate(${l * (90 + i * 10)} ${-220 + i * 30 + q * 140}) scale(${1.2})`} fill="#BFEFFF" stroke="#4AA8D8" strokeWidth={3} opacity={sudor * (1 - q)} />;
      }) : null}
    </g>
  );
};

// Gallina de frente sobre su nido de paja
const Gallina: React.FC<{t: number; x: number; y: number; s?: number; boca?: Boca; mx?: number; my?: number; empuja?: number}> = ({t, x, y, s = 1, boca = 'feliz', mx = 0, my = 0, empuja = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${Math.sin(t * 1.7) * 2}) scale(${s * (1 + empuja * 0.05)} ${s * (1 - empuja * 0.05)})`}>
    <g filter="url(#hvPluma)">
      {[-1, 0, 1].map((i) => <path key={i} d={`M150 -120 Q${250 + i * 20} ${-300 + i * 50} ${200 + i * 50} ${-200 + i * 60} Q190 -160 150 -60 Z`} fill={['#B85A22', '#D9772E', '#8E3E16'][i + 1]} />)}
      <ellipse cx={0} cy={-120} rx={230} ry={185} fill="url(#hvGall)" />
      <ellipse cx={-180} cy={-110} rx={70} ry={120} transform="rotate(18 -180 -110)" fill="#E09048" />
      <ellipse cx={180} cy={-110} rx={70} ry={120} transform="rotate(-18 180 -110)" fill="#E09048" />
      <circle cx={0} cy={-330} r={118} fill="url(#hvGall)" />
      {[-44, 0, 44].map((xx, i) => <circle key={xx} cx={xx} cy={-446 + (i === 1 ? -12 : 0)} r={34} fill="#E0302A" />)}
    </g>
    {[-1, 1].map((l) => [0, 1, 2].map((i) => <path key={`${l}${i}`} d={`M${l * (150 + i * 14)} ${-150 + i * 34} q${l * 30} 10 ${l * 46} 34`} stroke="#B8642A" strokeWidth={6} fill="none" opacity={0.6} strokeLinecap="round" />))}
    <Cara t={t} x={0} y={-350} s={0.58} mx={mx} my={my} boca={boca} sep={70} />
    <path d="M-26 -312 L26 -312 L0 -268 Z" fill="#F7B42C" stroke="#C07A10" strokeWidth={4} strokeLinejoin="round" />
    <path d="M-12 -268 Q0 -226 14 -268" fill="#E0302A" />
  </g>
);

const Nido: React.FC<{x: number; y: number; s?: number; t: number}> = ({x, y, s = 1, t}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={0} rx={300} ry={90} fill="url(#hvPaja)" />
    {Array.from({length: 34}, (_, i) => {
      const a = rnd(i, 21) * Math.PI, xx = (rnd(i, 22) - 0.5) * 560, yy = (rnd(i, 23) - 0.5) * 120;
      return <path key={i} d={`M${xx} ${yy} l${Math.cos(a) * 90} ${Math.sin(a) * 26 + Math.sin(t + i) * 2}`} stroke={i % 3 ? '#E8B440' : '#9A6A18'} strokeWidth={7} strokeLinecap="round" />;
    })}
  </g>
);

const Bacteria: React.FC<{t: number; x: number; y: number; s?: number; r?: number; boca?: Boca; mx?: number; my?: number; fase?: number}> = ({t, x, y, s = 1, r = 0, boca = 'feliz', mx = 0, my = 0, fase = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${r + Math.sin(t * 3 + fase) * 6}) scale(${s})`}>
    {[-1, 0, 1].map((i) => <path key={i} d={`M-70 ${i * 16} q-30 ${Math.sin(t * 9 + i + fase) * 18} -60 0 t-50 0`} stroke="#7A4AB8" strokeWidth={6} fill="none" strokeLinecap="round" />)}
    <rect x={-80} y={-46} width={160} height={92} rx={46} fill="url(#hvBac)" />
    <ellipse cx={-30} cy={-26} rx={30} ry={10} fill="#fff" opacity={0.4} />
    <Cara t={t + fase} x={6} y={-10} s={0.32} mx={mx} my={my} boca={boca} sep={62} />
  </g>
);

const GOTA = 'M0 -130 C44 -66 88 -20 88 34 C88 88 46 120 0 120 C-46 120 -88 88 -88 34 C-88 -20 -44 -66 0 -130 Z';
const Gota: React.FC<{t: number; x: number; y: number; s?: number; r?: number; boca?: Boca; mx?: number; my?: number; fase?: number}> = ({t, x, y, s = 1, r = 0, boca = 'feliz', mx = 0, my = 0, fase = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${r + Math.sin(t * 2.5 + fase) * 3}) scale(${s})`}>
    <path d={GOTA} fill="url(#hvGota)" stroke="#BFF0FF" strokeWidth={4} />
    <path d="M-40 -20 Q-56 20 -44 60" stroke="#fff" strokeWidth={12} fill="none" opacity={0.7} strokeLinecap="round" />
    <Cara t={t + fase} x={0} y={30} s={0.4} mx={mx} my={my} boca={boca} sep={64} />
  </g>
);

const Esponja: React.FC<{t: number; x: number; y: number; s?: number; r?: number; boca?: Boca}> = ({t, x, y, s = 1, r = 0, boca = 'risa'}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <g filter="url(#hvBlando)">
      <rect x={-130} y={-70} width={260} height={150} rx={30} fill="url(#hvEsp)" />
      <rect x={-130} y={-110} width={260} height={56} rx={20} fill="#3FA858" />
    </g>
    {Array.from({length: 12}, (_, i) => <circle key={i} cx={-100 + rnd(i, 31) * 200} cy={-30 + rnd(i, 32) * 90} r={4 + rnd(i, 33) * 6} fill="#C9A11C" opacity={0.5} />)}
    <Cara t={t} x={0} y={-6} s={0.42} boca={boca} sep={70} />
  </g>
);

const Termo: React.FC<{x: number; y: number; s?: number; nivel: number; frio?: boolean}> = ({x, y, s = 1, nivel, frio = false}) => {
  const c = frio ? '#3F9EE8' : '#E8402A';
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <g filter="url(#hvVidrio)">
        <rect x={-34} y={-330} width={68} height={360} rx={34} fill="#F4FBFF" />
        <circle cx={0} cy={50} r={62} fill="#F4FBFF" />
      </g>
      <rect x={-16} y={-300 + (1 - nivel) * 300} width={32} height={340 - (1 - nivel) * 300} rx={16} fill={c} />
      <circle cx={0} cy={50} r={44} fill={c} />
      {Array.from({length: 7}, (_, i) => <path key={i} d={`M34 ${-280 + i * 44} h22`} stroke="#4A5A66" strokeWidth={5} strokeLinecap="round" />)}
      <path d="M-18 -300 L-18 0" stroke="#fff" strokeWidth={7} opacity={0.6} strokeLinecap="round" />
    </g>
  );
};

// Persona de hombros para arriba (pijama). mano: 0 brazo abajo, 1 mano en la frente
const Persona: React.FC<{t: number; x: number; y: number; s?: number; feliz?: number; mano?: number; mx?: number; my?: number; suspiro?: number}> = ({t, x, y, s = 1, feliz = 0, mano = 0, mx = 0, my = 0, suspiro = 0}) => {
  const k = ease(mano);
  const codo = {x: lerp(200, 270, k), y: lerp(160, 110, k)}, palma = {x: lerp(212, 64, k), y: lerp(330, -250, k)};
  const cae = suspiro * 14;
  return (
    <g transform={`translate(${x} ${y + cae}) rotate(${Math.sin(t * 1.3) * 1.2}) scale(${s})`}>
      <g filter="url(#hvBlando)">
        <path d="M-200 360 C-210 120 -170 0 -60 -30 L60 -30 C170 0 210 120 200 360 Z" fill={feliz > 0.5 ? '#5A9AD8' : '#4A6A9A'} />
        <path d="M-200 360 C-210 120 -170 0 -60 -30 L60 -30 C170 0 210 120 200 360 Z" fill="none" />
      </g>
      {Array.from({length: 5}, (_, i) => <circle key={i} cx={-130 + i * 65} cy={120 + (i % 2) * 70} r={12} fill="#fff" opacity={0.35} />)}
      <path d="M-60 -30 L0 50 L60 -30" fill="#F2F6FF" stroke="#C8D4E8" strokeWidth={5} />
      <rect x={-46} y={-110} width={92} height={90} rx={30} fill="#E8A880" />
      <path d={`M-150 -10 Q-200 150 -212 330`} stroke="#4A6A9A" strokeWidth={70} fill="none" strokeLinecap="round" />
      <g filter="url(#hvBlando)">
        <ellipse cx={0} cy={-230} rx={130} ry={150} fill="url(#hvPiel)" />
        <ellipse cx={-130} cy={-220} rx={24} ry={36} fill="#E8A880" /><ellipse cx={130} cy={-220} rx={24} ry={36} fill="#E8A880" />
        <path d="M-136 -250 C-150 -380 -40 -420 20 -400 C110 -390 160 -330 136 -250 C120 -300 70 -320 10 -320 C-50 -318 -110 -300 -136 -250 Z" fill="#3A2418" />
      </g>
      <Cara t={t} x={0} y={-250} s={0.62} mx={mx} my={my} boca={feliz > 0.5 ? 'feliz' : suspiro > 0.3 ? 'o' : 'triste'} sep={62} />
      {feliz < 0.5 ? [-1, 1].map((l) => <path key={l} d={`M${l * 62 - 22} -214 Q${l * 62} -200 ${l * 62 + 22} -214`} stroke="#9A5A6A" strokeWidth={6} fill="none" opacity={0.7} strokeLinecap="round" />) : null}
      {[-1, 1].map((l) => <path key={`c${l}`} d={feliz > 0.5 ? `M${l * 62 - 24} -300 Q${l * 62} -312 ${l * 62 + 24} -300` : `M${l * 62 - 24} ${l < 0 ? -296 : -306} L${l * 62 + 24} ${l < 0 ? -306 : -296}`} stroke="#3A2418" strokeWidth={9} fill="none" strokeLinecap="round" />)}
      <path d={`M150 -10 Q${codo.x} ${codo.y - 40} ${codo.x} ${codo.y} L${palma.x} ${palma.y}`} stroke={feliz > 0.5 ? '#5A9AD8' : '#4A6A9A'} strokeWidth={66} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <g transform={`translate(${palma.x} ${palma.y}) rotate(${lerp(0, -70, k)})`}>
        <ellipse cx={0} cy={0} rx={44} ry={38} fill="#E8A880" />
        <ellipse cx={-36} cy={-12} rx={14} ry={22} transform="rotate(-30 -36 -12)" fill="#E8A880" />
        {[-20, 0, 20].map((xx) => <path key={xx} d={`M${xx} -24 L${xx} -40`} stroke="#C98058" strokeWidth={4} opacity={0.5} />)}
      </g>
    </g>
  );
};

// Caja de cartón de huevos abierta
const Caja: React.FC<{x: number; y: number; s?: number; n?: number}> = ({x, y, s = 1, n = 6}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <g filter="url(#hvBlando)">
      <path d="M-200 -150 L200 -150 L180 -40 L-180 -40 Z" fill="#C9B494" />
      <path d="M-210 -40 L210 -40 L190 40 L-190 40 Z" fill="#D8C4A0" />
    </g>
    {Array.from({length: n}, (_, i) => <g key={i} transform={`translate(${-150 + i * 60} -42)`}><ellipse cx={0} cy={-36} rx={30} ry={40} fill="url(#hvMarron)" /><path d="M-14 -60 Q-22 -44 -20 -28" stroke="#fff" strokeWidth={5} opacity={0.4} fill="none" /></g>)}
    {Array.from({length: 6}, (_, i) => <circle key={`h${i}`} cx={-170 + i * 68} cy={0} r={18} fill="#B8A07C" />)}
  </g>
);

const Estrella: React.FC<{x: number; y: number; k: number; s?: number; c?: string}> = ({x, y, k, s = 1, c = '#FFF6C8'}) => {
  if (k <= 0 || k >= 1) return null;
  return (
    <g transform={`translate(${x} ${y}) scale(${s * (0.4 + k)}) rotate(${k * 90})`} opacity={1 - k}>
      <path d="M0 -60 L12 -12 L60 0 L12 12 L0 60 L-12 12 L-60 0 L-12 -12 Z" fill={c} />
    </g>
  );
};

const Check: React.FC<{x: number; y: number; k: number; s?: number; bien?: boolean}> = ({x, y, k, s = 1, bien = true}) => {
  if (k <= 0) return null;
  return (
    <g transform={`translate(${x} ${y}) scale(${s * back(k)})`}>
      <circle r={70} fill={bien ? '#2FAE5E' : '#E0402E'} />
      <circle r={70} fill="none" stroke="#fff" strokeWidth={8} />
      {bien ? <path d="M-34 0 L-8 26 L36 -24" stroke="#fff" strokeWidth={18} fill="none" strokeLinecap="round" strokeLinejoin="round" /> : <path d="M-28 -28 L28 28 M28 -28 L-28 28" stroke="#fff" strokeWidth={18} strokeLinecap="round" />}
    </g>
  );
};

const Cartel: React.FC<{x: number; y: number; texto: string; k: number; c?: string; tinta?: string; s?: number; r?: number}> = ({x, y, texto, k, c = '#FFF3DC', tinta = '#2A1710', s = 1, r = 0}) => {
  if (k <= 0) return null;
  const w = texto.length * 30 + 60;
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s * back(k)})`}>
      <rect x={-w / 2 + 6} y={-34} width={w} height={84} rx={20} fill="#000" opacity={0.25} />
      <rect x={-w / 2} y={-42} width={w} height={84} rx={20} fill={c} stroke={tinta} strokeWidth={5} />
      <Txt x={0} y={16} s={46} c={tinta}>{texto}</Txt>
    </g>
  );
};

const Lupa: React.FC<{x: number; y: number; s?: number; r?: number}> = ({x, y, s = 1, r = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <path d="M40 40 L110 110" stroke="#6A3A1A" strokeWidth={26} strokeLinecap="round" />
    <circle r={60} fill="#CFF4FF" opacity={0.35} stroke="#3A4A54" strokeWidth={14} />
    <path d="M-30 -24 Q-10 -44 14 -40" stroke="#fff" strokeWidth={8} fill="none" strokeLinecap="round" />
  </g>
);

const Burbujas: React.FC<{t: number; x: number; y: number; w: number; h: number; n?: number; k?: number}> = ({t, x, y, w, h, n = 12, k = 1}) => (
  <g opacity={k}>
    {Array.from({length: n}, (_, i) => {
      const q = (t * (0.5 + rnd(i, 41) * 0.6) + rnd(i, 42)) % 1, r = 12 + rnd(i, 43) * 26;
      return <g key={i}><circle cx={x + rnd(i, 44) * w + Math.sin(t * 3 + i) * 14} cy={y - q * h} r={r} fill="#E8FCFF" opacity={0.25 * (1 - q)} stroke="#fff" strokeWidth={3} strokeOpacity={0.7 * (1 - q)} /><circle cx={x + rnd(i, 44) * w + Math.sin(t * 3 + i) * 14 - r * 0.35} cy={y - q * h - r * 0.35} r={r * 0.2} fill="#fff" opacity={0.8 * (1 - q)} /></g>;
    })}
  </g>
);

const Motas: React.FC<{t: number; x: number; y: number; w: number; h: number; n?: number; c?: string; o?: number}> = ({t, x, y, w, h, n = 14, c = '#FFF2C8', o = 0.35}) => (
  <g>{Array.from({length: n}, (_, i) => <circle key={i} cx={x + rnd(i, 51) * w + Math.sin(t * 0.7 + i) * 16} cy={y + ((rnd(i, 52) * h - t * (12 + rnd(i, 53) * 16)) % h + h) % h} r={2.5 + rnd(i, 54) * 4} fill={c} opacity={o} />)}</g>
);

// ═══════════════════════ FONDOS ═══════════════════════
// Cocina de azulejos verde agua con ventana y rayo de luz. modo: día, noche (luz de nevera) o cálida
const Cocina: React.FC<{t: number; modo?: 'dia' | 'noche' | 'calida'; mesa?: number; dx?: number}> = ({t, modo = 'dia', mesa = 1300, dx = 0}) => {
  const noche = modo === 'noche', calida = modo === 'calida';
  return (
    <g>
      <rect x={-600} y={-600} width={2400} height={3200} fill={noche ? 'url(#hvNocheC)' : calida ? 'url(#hvCalidaC)' : 'url(#hvCocina)'} />
      <g transform={`translate(${dx} 0)`}>
        <g opacity={noche ? 0.12 : 0.3}>
          {Array.from({length: 12}, (_, i) => <path key={`h${i}`} d={`M-600 ${480 + i * 100} H1800`} stroke={calida ? '#FFE0B0' : '#E8FFF8'} strokeWidth={5} />)}
          {Array.from({length: 26}, (_, i) => <path key={`v${i}`} d={`M${-560 + i * 100} 480 V${mesa}`} stroke={calida ? '#FFE0B0' : '#E8FFF8'} strokeWidth={5} />)}
        </g>
        {Array.from({length: 10}, (_, i) => <rect key={`b${i}`} x={-540 + (i * 230) % 2200} y={500 + (i % 7) * 100} width={60} height={14} rx={7} fill="#fff" opacity={noche ? 0.05 : 0.18} />)}
        {/* ventana */}
        <rect x={560} y={500} width={420} height={520} rx={18} fill={noche ? '#0B1430' : calida ? '#2A1E40' : '#FFF6D8'} />
        {noche || calida ? <g><circle cx={880} cy={600} r={46} fill="#FFF6D8" opacity={0.9} />{Array.from({length: 8}, (_, i) => <circle key={i} cx={600 + rnd(i, 61) * 340} cy={530 + rnd(i, 62) * 300} r={3} fill="#fff" opacity={0.7} />)}</g>
          : <g><ellipse cx={700} cy={880} rx={200} ry={80} fill="#9FD48A" opacity={0.7} /><ellipse cx={900} cy={860} rx={160} ry={90} fill="#7CC070" opacity={0.7} /><circle cx={860} cy={600} r={60} fill="#FFFBE8" /></g>}
        <path d="M770 500 V1020 M560 760 H980" stroke={noche ? '#2A3A5E' : '#F4EEDD'} strokeWidth={18} />
        <rect x={560} y={500} width={420} height={520} rx={18} fill="none" stroke={noche ? '#2A3A5E' : '#F4EEDD'} strokeWidth={22} />
        <rect x={540} y={1010} width={460} height={34} rx={10} fill={noche ? '#3A4A6E' : '#E8DCC0'} />
        <g transform={`translate(640 1000) rotate(${Math.sin(t * 1.2) * 3})`}><path d="M-30 0 L-24 -60 L24 -60 L30 0 Z" fill="#C8603A" />{[-1, 0, 1].map((i) => <ellipse key={i} cx={i * 22} cy={-90 - (i === 0 ? 20 : 0)} rx={16} ry={38} transform={`rotate(${i * 25} ${i * 22} -80)`} fill="#4CA048" />)}</g>
        <g transform="translate(880 1004)"><rect x={-28} y={-70} width={56} height={70} rx={10} fill="#F4EEDD" opacity={0.9} /><rect x={-28} y={-50} width={56} height={22} fill="#E86A4A" opacity={0.8} /></g>
        {/* trapo colgado */}
        <g transform={`translate(160 760) rotate(${Math.sin(t * 1.6) * 2.5})`}>
          <rect x={-90} y={-14} width={180} height={18} rx={9} fill="#B8C0C4" />
          <path d="M-60 0 L60 0 L66 220 L-66 220 Z" fill={noche ? '#5A5A8A' : '#F4EEDD'} />
          {[30, 80, 130, 180].map((yy) => <path key={yy} d={`M-62 ${yy} L62 ${yy}`} stroke="#E04A3A" strokeWidth={8} opacity={0.7} />)}
          {[-30, 0, 30].map((xx) => <path key={xx} d={`M${xx} 4 L${xx * 1.05} 216`} stroke="#E04A3A" strokeWidth={6} opacity={0.5} />)}
        </g>
      </g>
      {!noche ? <path d={`M560 500 L980 500 L${700 + dx * 0.5} ${mesa + 300} L${-200 + dx * 0.5} ${mesa + 300} Z`} fill="url(#hvRayo)" opacity={calida ? 0.5 : 0.8} /> : <path d={`M-100 ${mesa - 600} L500 ${mesa - 200} L500 ${mesa + 400} L-300 ${mesa + 400} Z`} fill="url(#hvRayoF)" opacity={0.5} />}
      <Motas t={t} x={0} y={600} w={900} h={900} n={16} c={noche ? '#CFEFFF' : '#FFF2C8'} o={0.35} />
      {/* encimera */}
      <rect x={-600} y={mesa} width={2400} height={60} fill={noche ? '#4A4A6A' : '#E8DCC8'} />
      <rect x={-600} y={mesa} width={2400} height={14} fill="#fff" opacity={0.4} />
      <rect x={-600} y={mesa + 60} width={2400} height={900} fill={noche ? '#1C2442' : calida ? '#7A3E1E' : '#2E6E64'} />
      {Array.from({length: 6}, (_, i) => <rect key={i} x={-560 + i * 380} y={mesa + 100} width={340} height={700} rx={16} fill="none" stroke="#000" strokeOpacity={0.18} strokeWidth={8} />)}
      {Array.from({length: 6}, (_, i) => <rect key={`t${i}`} x={-420 + i * 380} y={mesa + 140} width={80} height={14} rx={7} fill="#D8D0C0" opacity={0.7} />)}
    </g>
  );
};

// Corte de la cáscara al microscopio: caliza con túneles (poros), membrana debajo y cutícula (capa brillante) encima
const CorteCascara: React.FC<{t: number; y0: number; poros: number[]; alto?: number; luz?: (i: number) => number; tapa?: (i: number) => number; capa?: number; x0?: number; x1?: number}> = ({t, y0, poros, alto = 520, luz = () => 0, tapa = () => 0, capa = 0, x0 = -300, x1 = 1380}) => {
  const W = x1 - x0;
  const sup = Array.from({length: 40}, (_, i) => `${i ? 'L' : 'M'}${(x0 + (W * i) / 39).toFixed(0)} ${(y0 + Math.sin(i * 1.7) * 10 + rnd(i, 71) * 8).toFixed(0)}`).join(' ');
  return (
    <g>
      <rect x={x0} y={y0 + alto - 10} width={W} height={700} fill="url(#hvMembr)" />
      {Array.from({length: 16}, (_, i) => <path key={i} d={`M${x0} ${y0 + alto + 30 + i * 22} q${W / 8} ${Math.sin(i + t * 0.6) * 14} ${W / 4} 0 t${W / 4} 0 t${W / 4} 0 t${W / 4} 0`} stroke="#D8C8B0" strokeWidth={5} fill="none" opacity={0.7} />)}
      <g filter="url(#hvCaliza)">
        <path d={`${sup} L${x1} ${y0 + alto} L${x0} ${y0 + alto} Z`} fill="url(#hvCalizaG)" />
        {Array.from({length: 22}, (_, i) => <circle key={i} cx={x0 + 40 + i * (W / 22)} cy={y0 + alto} r={34} fill="#D9B88A" />)}
      </g>
      {Array.from({length: 30}, (_, i) => <path key={`c${i}`} d={`M${x0 + i * (W / 30)} ${y0 + 40} L${x0 + i * (W / 30) + 8} ${y0 + alto - 40}`} stroke="#B8946A" strokeWidth={4} opacity={0.22} />)}
      {poros.map((px, i) => {
        const l = luz(i), tp = clamp(tapa(i));
        const d = `M${px - 22} ${y0 - 4} C${px - 30} ${y0 + alto * 0.3} ${px - 12} ${y0 + alto * 0.6} ${px - 20} ${y0 + alto + 10} L${px + 20} ${y0 + alto + 10} C${px + 12} ${y0 + alto * 0.6} ${px + 30} ${y0 + alto * 0.3} ${px + 22} ${y0 - 4} Z`;
        return (
          <g key={i}>
            <path d={d} fill="#3A2614" />
            <path d={d} fill="#FFD54A" opacity={l * 0.9} />
            {l > 0 ? <ellipse cx={px} cy={y0 + alto * 0.5} rx={70} ry={alto * 0.55} fill="url(#hvPoroLuz)" opacity={l * 0.8} /> : null}
            {tp > 0 ? <g><rect x={px - 30} y={y0 - 12} width={60} height={20 + tp * 90} rx={14} fill="#B8F6FF" opacity={0.85} /><path d={`M${px - 14} ${y0} L${px - 14} ${y0 + tp * 90}`} stroke="#fff" strokeWidth={6} opacity={0.8} strokeLinecap="round" /></g> : null}
          </g>
        );
      })}
      {capa > 0 ? (
        <g opacity={capa}>
          <path d={`${sup} L${x1} ${y0 - 40} L${x0} ${y0 - 40} Z`} fill="#A8F2FF" opacity={0.55} />
          <path d={sup} transform="translate(0 -36)" stroke="#E8FDFF" strokeWidth={8} fill="none" />
          {Array.from({length: 8}, (_, i) => <ellipse key={i} cx={x0 + 120 + i * (W / 8)} cy={y0 - 26} rx={40} ry={6} fill="#fff" opacity={0.7} />)}
        </g>
      ) : null}
    </g>
  );
};

const Micro: React.FC<{t: number}> = ({t}) => (
  <g>
    <rect x={-600} y={-600} width={2400} height={3200} fill="url(#hvMicro)" />
    {Array.from({length: 9}, (_, i) => <circle key={i} cx={rnd(i, 81) * 1080} cy={520 + rnd(i, 82) * 500 + Math.sin(t + i) * 20} r={40 + rnd(i, 83) * 70} fill="#5EC8D8" opacity={0.08} />)}
    <Motas t={t} x={-100} y={420} w={1300} h={700} n={22} c="#BFF4FF" o={0.4} />
  </g>
);

const Bano: React.FC<{t: number; x0?: number; x1?: number}> = ({t, x0 = -600, x1 = 1800}) => (
  <g>
    <rect x={x0} y={-600} width={x1 - x0} height={3200} fill="url(#hvBano)" />
    <g opacity={0.3}>
      {Array.from({length: 14}, (_, i) => <path key={`h${i}`} d={`M${x0} ${460 + i * 90} H${x1}`} stroke="#E8FFFF" strokeWidth={5} />)}
      {Array.from({length: 30}, (_, i) => <path key={`v${i}`} d={`M${x0 + i * 90} 460 V1800`} stroke="#E8FFFF" strokeWidth={5} />)}
    </g>
    <Burbujas t={t} x={x0 + 40} y={1500} w={x1 - x0 - 80} h={1000} n={10} k={0.6} />
  </g>
);

const Granero: React.FC<{t: number}> = ({t}) => (
  <g>
    <rect x={-600} y={-600} width={2400} height={3200} fill="url(#hvGranero)" />
    {Array.from({length: 14}, (_, i) => <rect key={i} x={-600 + i * 170} y={-200} width={150} height={1800} fill="#5A2A10" opacity={0.25} />)}
    {Array.from({length: 14}, (_, i) => <path key={`n${i}`} d={`M${-520 + i * 170} 500 v900`} stroke="#3A1A08" strokeWidth={4} opacity={0.3} />)}
    <rect x={640} y={500} width={300} height={300} rx={10} fill="#FFD88A" opacity={0.9} />
    <path d="M790 500 V800 M640 650 H940" stroke="#5A2A10" strokeWidth={16} />
    <path d="M640 500 L940 500 L600 1700 L-200 1700 Z" fill="url(#hvRayo)" opacity={0.9} />
    <Motas t={t} x={0} y={600} w={1000} h={900} n={20} c="#FFE8A0" o={0.5} />
    <rect x={-600} y={1380} width={2400} height={900} fill="#C8902E" />
    {Array.from({length: 40}, (_, i) => <path key={`p${i}`} d={`M${rnd(i, 91) * 1300 - 100} ${1400 + rnd(i, 92) * 300} l${50 + rnd(i, 93) * 40} ${-10 + rnd(i, 94) * 20}`} stroke={i % 2 ? '#F2C255' : '#9A6A18'} strokeWidth={6} strokeLinecap="round" />)}
  </g>
);

const Fabrica: React.FC<{t: number}> = ({t}) => (
  <g>
    <rect x={-600} y={-600} width={2400} height={3200} fill="url(#hvFabrica)" />
    {Array.from({length: 8}, (_, i) => <rect key={i} x={-200 + i * 220} y={460} width={30} height={1400} fill="#0A2028" opacity={0.4} />)}
    {Array.from({length: 5}, (_, i) => <g key={`l${i}`}><path d={`M${80 + i * 230} 440 l-60 120 h120 z`} fill="#F4F0D0" opacity={0.25} /><circle cx={80 + i * 230} cy={560} r={20} fill="#FFF6C8" opacity={0.7} /></g>)}
    <Vaho t={t} x={540} y={1300} w={1000} n={10} alto={800} o={0.35} />
  </g>
);

const NocheRuta: React.FC<{t: number}> = ({t}) => (
  <g>
    <rect x={-600} y={-600} width={2400} height={3200} fill="url(#hvNoche)" />
    {Array.from({length: 30}, (_, i) => <circle key={i} cx={rnd(i, 101) * 1300 - 100} cy={rnd(i, 102) * 700} r={2 + rnd(i, 103) * 3} fill="#fff" opacity={0.3 + 0.5 * rnd(i, 104)} />)}
    <circle cx={860} cy={300} r={70} fill="#FFF6D8" opacity={0.85} />
    <g transform={`translate(${-((t * 260) % 600)} 0)`}>
      {Array.from({length: 6}, (_, i) => <path key={i} d={`M${-300 + i * 600} 1180 l160 -220 l120 140 l90 -120 l230 200 Z`} fill="#0E1838" />)}
    </g>
    <rect x={-600} y={1180} width={2400} height={800} fill="#1A1E2E" />
    <g transform={`translate(${-((t * 900) % 300)} 0)`}>{Array.from({length: 10}, (_, i) => <rect key={i} x={-300 + i * 300} y={1440} width={160} height={16} rx={8} fill="#F2D27A" opacity={0.8} />)}</g>
  </g>
);

const Super: React.FC<{t: number}> = ({t}) => (
  <g>
    <rect x={-600} y={-600} width={2400} height={3200} fill="url(#hvSuper)" />
    {[0, 1, 2].map((i) => <g key={i}><circle cx={200 + i * 340} cy={470} r={30} fill="#FFF2C0" opacity={0.9} /><ellipse cx={200 + i * 340} cy={620} rx={180} ry={160} fill="url(#hvHalo)" opacity={0.6} /></g>)}
    {[640, 900].map((yy, j) => (
      <g key={yy} opacity={0.55}>
        {Array.from({length: 9}, (_, i) => <rect key={i} x={-200 + i * 160} y={yy - 90} width={110} height={90} rx={14} fill={['#E86A3A', '#F2C24A', '#7CB85A', '#C84A6A'][(i + j) % 4]} />)}
        <rect x={-600} y={yy} width={2400} height={22} fill="#7A4A22" />
      </g>
    ))}
    <Motas t={t} x={0} y={500} w={1080} h={800} n={14} c="#FFF0C0" o={0.4} />
  </g>
);

const Sarten: React.FC<{t: number; x: number; y: number; s?: number; vapor?: number}> = ({t, x, y, s = 1, vapor = 0.5}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <Vaho t={t} x={0} y={-30} w={160} n={6} alto={300} o={vapor} />
    <g filter="url(#hvMetal)">
      <path d="M120 -20 L300 -50 L304 -30 L126 4 Z" fill="#3A3A3A" />
      <ellipse cx={0} cy={0} rx={150} ry={46} fill="#2E3438" />
    </g>
    <ellipse cx={0} cy={-6} rx={124} ry={32} fill="#1C2024" />
  </g>
);

const Taza: React.FC<{x: number; y: number; s?: number; c?: string}> = ({x, y, s = 1, c = '#E86A4A'}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <g filter="url(#hvBlando)">
      <path d="M50 -90 C110 -90 110 -20 46 -24" stroke={c} strokeWidth={18} fill="none" />
      <path d="M-60 -120 L60 -120 L50 0 L-50 0 Z" fill={c} />
    </g>
    <ellipse cx={0} cy={-120} rx={60} ry={14} fill="#7A3A1A" />
  </g>
);

// ═══════════════════════ ESCENAS ═══════════════════════
// e0 · «¡Tu huevo lleva un abrigo invisible!»
const EscGancho: React.FC<E> = ({t, d, c}) => {
  const tAb = c('abrigo'), tIn = c('invisible');
  const ab = ease(prog(t, tAb - 0.12, tAb + 0.12));
  const inv = ease(prog(t, tIn, tIn + 0.3));
  const lente = back(prog(t, tIn - 0.05, tIn + 0.25));
  const gx = lerp(1120, 900, easeOut(prog(t, 0, 0.6))) + golpe(t, tAb, 0.5) * 120;
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={lerp(1, 1.1, ease(prog(t, 0, d)))} fx={540} fy={1080}>
        <Cocina t={t} mesa={1300} />
        <Sarten t={t} x={880} y={1300} s={0.9} vapor={0.6} />
        <Taza x={300} y={1300} s={0.8} c="#3FA0B8" />
        <ellipse cx={540} cy={1100} rx={520} ry={560} fill="url(#hvHalo)" opacity={0.7} />
        <Sombra x={540} y={1530} rx={360} ry={50} />
        <Huevo t={t} x={540} y={1530} s={3} boca={t < tAb ? 'o' : t < tIn ? 'feliz' : 'o'} mx={t < tAb ? 0.8 : t < tIn ? 0.2 : -0.3} my={t < tIn ? -0.2 : 1} abrigo={lerp(ab, 0.45, inv)} brazos={ab * 0.7} sq={golpe(t, tAb + 0.1, 0.3)} destello={golpe(t, tAb + 0.1, 0.5)} cejas={inv} />
        <Estrella x={760} y={760} k={prog(t, tAb, tAb + 0.4)} s={1.6} />
        <Estrella x={330} y={1000} k={prog(t, tAb + 0.08, tAb + 0.5)} s={1.1} />
        <Gota t={t} x={gx} y={1150 + Math.sin(t * 9) * 8} s={0.75} r={-10 + golpe(t, tAb, 0.5) * 30} boca="o" mx={-1} my={0.3} fase={1} />
        <Burbujas t={t} x={820} y={1250} w={200} h={400} n={6} />
        <Caja x={170} y={1600} s={1.05} />
        {lente > 0 ? (
          <g transform={`translate(260 880) scale(${lente})`}>
            <path d="M120 120 L260 330" stroke="#3A4A54" strokeWidth={22} strokeLinecap="round" />
            <clipPath id="hvLente0"><circle r={170} /></clipPath>
            <g clipPath="url(#hvLente0)">
              <rect x={-200} y={-200} width={400} height={400} fill="#174E5E" />
              <g transform="translate(-540 -80) scale(1)"><CorteCascara t={t} y0={40} alto={300} poros={[380, 540, 700]} capa={1} tapa={() => 1} /></g>
            </g>
            <circle r={170} fill="none" stroke="#3A4A54" strokeWidth={18} />
            <path d="M-110 -100 Q-60 -150 0 -150" stroke="#fff" strokeWidth={10} fill="none" opacity={0.6} strokeLinecap="round" />
          </g>
        ) : null}
        <Rot x={300} y={1130} ax={260} ay={840} k={prog(t, tIn + 0.15, tIn + 0.4)}>abrigo</Rot>
      </Cam>
      <Vin />
    </g>
  );
};

// e1 · «Un país lo lava, otro no. Los dos tienen razón.»
const EscDuelo: React.FC<E> = ({t, d, c}) => {
  const tLa = c('lava'), tNo = c('no'), tLos = c('Los'), tDos = c('dos'), tRa = c('razón');
  if (t < tLos) {
    const ducha = prog(t, tLa - 0.05, tLa + 0.1);
    const ent = easeOut(prog(t, 0, 0.3));
    return (
      <g>
        <LuzDefs /><MisDefs />
        <Cam z={lerp(1.08, 1, ease(prog(t, 0, tLos)))} fx={540} fy={1060}>
          <clipPath id="hvIzq"><rect x={-600} y={-600} width={1140} height={3200} /></clipPath>
          <clipPath id="hvDer"><rect x={540} y={-600} width={1400} height={3200} /></clipPath>
          <g clipPath="url(#hvIzq)" transform={`translate(${(1 - ent) * -500} 0)`}>
            <Cocina t={t} mesa={1380} dx={-300} />
            <ellipse cx={270} cy={1200} rx={280} ry={360} fill="url(#hvHalo)" />
            <Sombra x={270} y={1440} rx={170} ry={30} />
            <Huevo t={t} x={270} y={1440} s={1.6} abrigo={1} boca="feliz" mx={t > tNo ? 0.6 : 0} brazos={t > tNo ? 0.9 : 0.3} r={t > tNo ? Math.sin((t - tNo) * 18) * 6 * golpe(t, tNo, 0.5) : 0} destello={golpe(t, tNo, 0.5)} />
            <Cartel x={270} y={680} texto="SIN LAVAR" k={prog(t, 0.1, 0.35)} c="#FFE8B8" r={-4} />
            <Caja x={110} y={1560} s={0.7} />
          </g>
          <g clipPath="url(#hvDer)" transform={`translate(${(1 - ent) * 500} 0)`}>
            <Bano t={t} x0={540} />
            <g transform="translate(930 560)"><rect x={-20} y={-160} width={30} height={160} fill="#B8C4CC" /><path d="M-120 0 L60 0 L40 40 L-100 40 Z" fill="#D8E4EA" />
              {ducha > 0 ? Array.from({length: 9}, (_, i) => <path key={i} d={`M${-100 + i * 18} 44 l${-40 - i * 6} ${600 + ((t * 900 + i * 70) % 120)}`} stroke="#E8FCFF" strokeWidth={6} opacity={0.6 * ducha} strokeDasharray="40 30" strokeDashoffset={-t * 900} />) : null}
            </g>
            <Burbujas t={t} x={640} y={1400} w={340} h={700} n={10} k={0.3 + ducha * 0.7} />
            <Sombra x={810} y={1440} rx={170} ry={30} />
            <Huevo t={t} x={810} y={1440} s={1.6} gorro={1} mojado={ducha} boca={ducha > 0 && t < tLa + 0.4 ? 'o' : 'risa'} mx={-0.5} sq={golpe(t, tLa + 0.15, 0.3)} brazos={0.2} fase={2} />
            <Cartel x={810} y={680} texto="LAVADO" k={prog(t, 0.2, 0.45)} c="#C8F4FF" r={4} />
            <g transform="translate(930 1500)"><rect x={-70} y={-90} width={140} height={90} rx={20} fill="#F4EEDD" /><rect x={-70} y={-70} width={140} height={16} fill="#FF9EC6" /></g>
          </g>
          <path d="M540 380 L520 620 L560 800 L515 1000 L565 1220 L520 1420 L555 1700" stroke="#FFD25A" strokeWidth={18} fill="none" strokeLinejoin="round" />
          <path d="M540 380 L520 620 L560 800 L515 1000 L565 1220 L520 1420 L555 1700" stroke="#FFF6C8" strokeWidth={6} fill="none" strokeLinejoin="round" />
        </Cam>
        <Vin />
      </g>
    );
  }
  const tl = t - tLos;
  const eyes = t > tDos ? 1 : 0;
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={lerp(1.18, 1.02, easeOut(prog(tl, 0, d - tLos)))} fx={540} fy={1200}>
        <Granero t={t} />
        <Gallina t={t} x={540} y={1290} s={0.85} boca={t > tRa ? 'risa' : 'feliz'} mx={Math.sin(t * 2) * 0.6} my={0.6} />
        <Nido x={540} y={1440} s={1.25} t={t} />
        <Huevo t={t} x={370} y={1460} s={1.15} abrigo={1} boca={t > tRa ? 'risa' : 'feliz'} mx={eyes} cejas={eyes * golpe(t, tDos, 0.6) + (t > tRa ? 0.4 : 0)} r={8} brazos={t > tRa ? 1 : 0.2} />
        <Huevo t={t} x={710} y={1460} s={1.15} gorro={1} boca={t > tRa ? 'risa' : 'feliz'} mx={-eyes} cejas={eyes * golpe(t, tDos, 0.6) + (t > tRa ? 0.4 : 0)} r={-8} brazos={t > tRa ? 1 : 0.2} fase={2} />
        <Check x={200} y={1060} k={prog(t, tRa - 0.1, tRa + 0.15)} s={1} />
        <Check x={880} y={1060} k={prog(t, tRa, tRa + 0.25)} s={1} />
        {Array.from({length: 8}, (_, i) => <path key={i} d={`M${rnd(i, 111) * 1080} ${1500 + rnd(i, 112) * 100} l50 -12`} stroke="#F2C255" strokeWidth={8} strokeLinecap="round" />)}
      </Cam>
      <rect x={0} y={0} width={1080} height={1920} fill="#fff" opacity={golpe(tl, 0, 0.25) * 0.8} />
      <Vin />
    </g>
  );
};

// e2 · «La cáscara parece pared, pero está llena de poros.»
const EscPoros: React.FC<E> = ({t, d, c}) => {
  const tPa = c('pared'), tPe = c('pero'), tLl = c('llena'), tPo = c('poros');
  const POR = [120, 330, 540, 750, 960];
  const b = t >= tPe;
  const luz = (i: number) => (b ? ease(prog(t, tLl - 0.1 + i * 0.12, tLl + 0.1 + i * 0.12)) : 0);
  const toc = golpe(t, tPa, 0.25) + golpe(t, tPa + 0.2, 0.25);
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={b ? lerp(1.25, 1.4, ease(prog(t, tPe, d))) : lerp(0.92, 1, ease(prog(t, 0, tPe)))} fx={540} fy={b ? 1130 : 1060}>
        <Micro t={t} />
        <CorteCascara t={t} y0={900} alto={560} poros={b ? POR : []} luz={luz} />
        {!b ? <g>{[0, 1, 2, 3].map((i) => <path key={i} d={`M${100 + i * 280} 1000 h200 M${240 + i * 280} 1140 h200 M${100 + i * 280} 1280 h200`} stroke="#B8946A" strokeWidth={6} opacity={0.35} />)}</g> : null}
        {b ? POR.map((px, i) => <Estrella key={i} x={px} y={1180} k={prog(t, tLl + i * 0.12, tLl + 0.4 + i * 0.12)} s={0.8} />) : null}
        <Bacteria t={t} x={b ? 300 : 200} y={850} s={0.7} r={b ? 20 : 0} boca={b ? 'o' : 'feliz'} mx={0.6} my={0.8} />
        <Bacteria t={t} x={b ? 790 : 880} y={850} s={0.65} r={b ? -20 : 0} boca={b ? 'risa' : 'feliz'} mx={-0.6} my={0.8} fase={2} />
        <Bacteria t={t} x={1000} y={640} s={0.5} boca="feliz" mx={-1} fase={4} />
        <Huevo t={t} x={540 + (b ? -40 : 0)} y={904} s={0.62} abrigo={0.3} boca={b ? 'o' : 'feliz'} my={1} mx={b ? 0.5 : 0} sq={toc} brazoD={0.6} brazos={0.1} />
        <Lupa x={640} y={720} s={0.9} r={-20 + toc * 20} />
        {!b ? <g opacity={toc}>{[0, 1, 2].map((i) => <path key={i} d={`M${600 + i * 30} ${860 - i * 20} l30 -20`} stroke="#fff" strokeWidth={8} strokeLinecap="round" />)}</g> : null}
        <Rot x={540} y={1250} ax={540} ay={1080} k={b ? 0 : prog(t, 0.2, 0.5)}>cáscara</Rot>
        <Rot x={700} y={1520} ax={750} ay={1350} k={prog(t, tPo - 0.05, tPo + 0.2)}>poros</Rot>
      </Cam>
      {b ? <rect x={0} y={0} width={1080} height={1920} fill="#FFF6C8" opacity={golpe(t, tPe, 0.2) * 0.5} /> : null}
      <Vin />
    </g>
  );
};

// e3 · «La gallina los tapa con una capa: la cutícula.»
const EscGallina: React.FC<E> = ({t, d, c}) => {
  const tGa = c('gallina'), tTa = c('tapa'), tCa = c('capa'), tCu = c('cutícula');
  if (t < tCa) {
    const ent = back(prog(t, tGa - 0.2, tGa + 0.1));
    const sale = easeOut(prog(t, tTa - 0.1, tTa + 0.25));
    return (
      <g>
        <LuzDefs /><MisDefs />
        <Cam z={lerp(1.0, 1.12, ease(prog(t, 0, tCa)))} fx={540} fy={1150}>
          <Granero t={t} />
          <Nido x={540} y={1430} s={1.4} t={t} />
          <g transform={`translate(0 ${(1 - ent) * 900})`}>
            <Gallina t={t} x={540} y={1360} s={1.0} boca={t > tTa && t < tTa + 0.5 ? 'o' : 'feliz'} mx={t > tTa ? 0.4 : 0} my={t > tTa ? 1 : 0} empuja={golpe(t, tTa, 0.35)} />
          </g>
          {sale > 0 ? <g><Sombra x={540 + sale * 120} y={1530} rx={110} ry={20} /><Huevo t={t} x={540 + sale * 120} y={lerp(1380, 1530, sale)} s={0.85} r={lerp(30, 0, sale)} abrigo={0.8} mojado={1} boca={t < tTa + 0.3 ? 'o' : 'feliz'} mx={-0.5} my={-0.5} destello={golpe(t, tTa + 0.2, 0.5)} sq={golpe(t, tTa + 0.25, 0.3)} /></g> : null}
          <Estrella x={680} y={1240} k={prog(t, tTa + 0.15, tTa + 0.5)} s={1.2} />
          <Huevo t={t} x={300} y={1480} s={0.6} boca="feliz" mx={1} r={-10} fase={3} />
          {Array.from({length: 10}, (_, i) => <path key={i} d={`M${rnd(i, 121) * 1080} ${1540 + rnd(i, 122) * 40} l60 -16`} stroke="#F2C255" strokeWidth={9} strokeLinecap="round" />)}
        </Cam>
        <Vin />
      </g>
    );
  }
  const POR = [130, 380, 630, 880];
  const tapa = (i: number) => ease(prog(t, tCa + 0.15 + i * 0.13, tCa + 0.4 + i * 0.13));
  const capa = ease(prog(t, tCa + 0.05, tCa + 0.5));
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={lerp(1.15, 1.25, ease(prog(t, tCa, d)))} fx={540} fy={1080}>
        <Micro t={t} />
        <CorteCascara t={t} y0={880} alto={520} poros={POR} tapa={tapa} capa={capa} luz={(i) => 0.5 * (1 - tapa(i))} />
        {POR.map((px, i) => <g key={i} transform={`translate(${px} ${790 - golpe(t, tCa + 0.4 + i * 0.13, 0.4) * 80})`}><Bacteria t={t} x={0} y={0} s={0.5} boca={tapa(i) > 0.5 ? 'o' : 'feliz'} my={1} fase={i} r={tapa(i) > 0.5 ? 30 : 0} /></g>)}
        <Huevo t={t} x={180} y={880} s={0.55} abrigo={1} boca="risa" mx={1} brazos={0.8} />
        <Rot x={760} y={700} ax={640} ay={845} k={prog(t, tCu - 0.1, tCu + 0.15)}>cutícula</Rot>
      </Cam>
      <rect x={0} y={0} width={1080} height={1920} fill="#fff" opacity={golpe(t, tCa, 0.25) * 0.85} />
      <Vin />
    </g>
  );
};

// Cinta de lavado con rodillos que avanzan
const Cinta: React.FC<{t: number; y: number; vel?: number}> = ({t, y, vel = 260}) => (
  <g>
    <g filter="url(#hvMetal)">
      <rect x={-400} y={y - 20} width={1900} height={40} fill="#8A9AA2" />
      <rect x={-400} y={y + 20} width={1900} height={120} fill="url(#hvCinta)" />
    </g>
    {Array.from({length: 20}, (_, i) => <path key={i} d={`M${-400 + ((i * 100 - t * vel) % 2000 + 2000) % 2000} ${y + 24} v112`} stroke="#4A5A62" strokeWidth={8} opacity={0.6} />)}
  </g>
);

const Cepillo: React.FC<{t: number; x: number; y: number; s?: number; c?: string; v?: number}> = ({t, x, y, s = 1, c = '#3FA0E8', v = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <g transform={`rotate(${t * 400 * v})`}>
      {Array.from({length: 16}, (_, i) => <path key={i} d="M0 0 L0 -110" transform={`rotate(${i * 22.5})`} stroke={c} strokeWidth={16} strokeLinecap="round" />)}
    </g>
    <circle r={40} fill="#E8EEF2" filter="url(#hvMetal)" />
  </g>
);

// e4 · «¿Y si la lavas con agua caliente?»
const EscLavado: React.FC<E> = ({t, d, c}) => {
  const tLv = c('lavas'), tCal = c('caliente');
  const ag = prog(t, tLv - 0.05, tLv + 0.1), cal = ease(prog(t, tCal - 0.05, tCal + 0.3));
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={lerp(1, 1.14, ease(prog(t, 0, d)))} fx={540} fy={1120} rot={-1}>
        <Fabrica t={t} />
        {[180, 540, 900].map((x, i) => (
          <g key={x}>
            <g filter="url(#hvMetal)"><rect x={x - 60} y={600} width={120} height={70} rx={16} fill="#B8C4CC" /><rect x={x - 14} y={460} width={28} height={140} fill="#8A9AA2" /></g>
            {ag > 0 ? Array.from({length: 6}, (_, j) => <path key={j} d={`M${x - 40 + j * 16} 676 L${x - 70 + j * 28} 1060`} stroke={lerp(0, 1, cal) > 0.5 ? '#9FE0FF' : '#5EC2EE'} strokeWidth={9} opacity={0.75 * ag} strokeDasharray="50 26" strokeDashoffset={-t * 1200 - i * 30} />) : null}
          </g>
        ))}
        <Cepillo t={t} x={360} y={1000} s={0.8} c="#FF7A5A" />
        <Cepillo t={t} x={720} y={1000} s={0.8} c="#3FA0E8" v={-1} />
        <Cinta t={t} y={1180} />
        {[0, 1, 2, 3, 4, 5].map((i) => {
          const xx = ((i * 230 + 200 - t * 260) % 1380 + 1380) % 1380 - 150;
          return <Huevo key={i} t={t} x={xx} y={1176} s={0.5} boca={cal > 0.5 ? 'o' : 'risa'} mx={-0.5} mojado={ag} fase={i} />;
        })}
        <Vaho t={t} x={540} y={1150} w={900} n={12} alto={700} o={cal * 0.8} />
        <Burbujas t={t} x={100} y={1180} w={880} h={400} n={10} k={ag} />
        <Termo x={890} y={1130} s={0.75} nivel={lerp(0.25, 0.95, cal)} />
        <Txt x={540} y={850} s={130} c="#FFF6C8" o={prog(t, tCal, tCal + 0.15) * (Math.floor(t * 8) % 2 ? 1 : 0.6)}>¿?</Txt>
        <Huevo t={t} x={540} y={1640} s={1.55} gorro={1} boca="o" mx={0} my={-1} brazos={1} tirita={0.4 + cal} mojado={ag} sudor={cal} cejas={1} fase={2} />
      </Cam>
      <Vin />
    </g>
  );
};

// e5 · «En EE. UU. se hace, y puede llevarse la cutícula.»
const EscEEUU: React.FC<E> = ({t, d, c}) => {
  const tHa = c('hace'), tY = c('y'), tLl = c('llevarse'), tCu = c('cutícula');
  if (t < tY) {
    const ban = back(prog(t, 0.05, 0.35));
    return (
      <g>
        <LuzDefs /><MisDefs />
        <Cam z={lerp(1.05, 1.15, ease(prog(t, 0, tY)))} fx={540} fy={1080}>
          <Fabrica t={t} />
          <g transform={`translate(540 ${lerp(300, 640, ban)}) rotate(${Math.sin(t * 3) * 3})`}>
            <path d="M-200 -170 L-150 -60 M200 -170 L150 -60" stroke="#8A9AA2" strokeWidth={6} />
            <rect x={-230} y={-80} width={460} height={190} rx={16} fill="#F4F4F4" />
            {[0, 1, 2, 3].map((i) => <rect key={i} x={-230} y={-80 + 22 + i * 44} width={460} height={22} fill="#D8343A" />)}
            <rect x={-230} y={-80} width={180} height={110} fill="#2A4A9A" />
            {Array.from({length: 9}, (_, i) => <circle key={i} cx={-200 + (i % 3) * 56} cy={-56 + Math.floor(i / 3) * 32} r={8} fill="#fff" />)}
            <rect x={-26} y={36} width={250} height={66} rx={14} fill="#fff" />
            <Txt x={98} y={86} s={50} c="#2A4A9A">EE. UU.</Txt>
          </g>
          <Cinta t={t} y={1300} vel={320} />
          <Cepillo t={t} x={540} y={1080} s={1.2} c="#3FA0E8" v={1.5} />
          {[0, 1, 2, 3, 4].map((i) => {
            const xx = ((i * 260 + 120 - t * 320) % 1300 + 1300) % 1300 - 110;
            return <Huevo key={i} t={t} x={xx} y={1296} s={0.62} gorro={i === 2 ? 1 : 0} boca={Math.abs(xx - 540) < 160 ? 'o' : 'feliz'} mx={-0.4} mojado={1} sq={Math.abs(xx - 540) < 120 ? 0.6 : 0} fase={i} />;
          })}
          <Burbujas t={t} x={200} y={1300} w={700} h={500} n={12} />
          <Vaho t={t} x={540} y={1250} w={900} n={8} alto={500} o={0.5} />
          <Estrella x={540} y={1150} k={prog(t, tHa, tHa + 0.35)} s={1.4} c="#C8F4FF" />
          <Burbujas t={t} x={240} y={1600} w={600} h={300} n={8} />
          <Huevo t={t} x={540} y={1640} s={1.3} gorro={1} mojado={1} boca={t > tHa ? 'o' : 'feliz'} mx={0} my={-1} brazos={0.9} tirita={t > tHa ? 0.6 : 0} cejas={t > tHa ? 1 : 0} fase={2} />
        </Cam>
        <Vin />
      </g>
    );
  }
  const capa = 1 - ease(prog(t, tLl - 0.1, tLl + 0.35));
  const POR = [160, 420, 680, 940];
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={lerp(1.12, 1.24, ease(prog(t, tY, d)))} fx={540} fy={1100}>
        <Micro t={t} />
        <CorteCascara t={t} y0={980} alto={500} poros={POR} capa={capa} tapa={() => capa} />
        {Array.from({length: 10}, (_, i) => {
          const q = clamp(prog(t, tY + 0.05 + i * 0.07, tY + 0.9 + i * 0.07));
          const sx = 60 + i * 100, ex = 940, ey = 1500;
          const ang = q * 6;
          const px = lerp(sx, ex, q) + Math.cos(ang * 3) * 80 * q * (1 - q) * 2, py = lerp(950, ey, q * q) + Math.sin(ang * 3) * 40 * q;
          return q > 0 && q < 1 ? <rect key={i} x={px - 40} y={py - 10} width={80} height={20} rx={10} fill="#B8F6FF" opacity={0.85 * (1 - q * 0.6)} transform={`rotate(${q * 400 + i * 20} ${px} ${py})`} /> : null;
        })}
        {Array.from({length: 6}, (_, i) => <circle key={`s${i}`} cx={lerp(200 + i * 130, 940, prog(t, tY + i * 0.1, tY + 1 + i * 0.1))} cy={lerp(940, 1500, prog(t, tY + i * 0.1, tY + 1 + i * 0.1))} r={10} fill="#7A4A22" opacity={0.7} />)}
        <g transform="translate(940 1500)">
          <ellipse rx={130} ry={44} fill="#2A3A44" />
          {[0, 1, 2].map((i) => <ellipse key={i} rx={110 - i * 32} ry={36 - i * 10} fill="none" stroke="#9FE0FF" strokeWidth={6} strokeDasharray="30 20" strokeDashoffset={t * 200 * (i + 1)} opacity={0.7} />)}
        </g>
        <Bacteria t={t} x={420} y={900} s={0.55} boca="risa" my={1} fase={1} r={capa < 0.5 ? 25 : 0} />
        <Huevo t={t} x={170} y={980} s={0.6} gorro={1} boca={capa < 0.5 ? 'triste' : 'o'} my={1} mx={0.5} tirita={1 - capa} brazos={0.5} fase={2} />
        <Rot x={700} y={720} ax={680} ay={950} k={prog(t, tCu - 0.1, tCu + 0.15)}>cutícula</Rot>
      </Cam>
      <rect x={0} y={0} width={1080} height={1920} fill="#C8F4FF" opacity={golpe(t, tY, 0.2) * 0.6} />
      <Vin />
    </g>
  );
};

// Caja de huevos cerrada (en el camión)
const Cajon: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-80} y={-60} width={160} height={60} rx={8} fill="#D8C4A0" />
    {[-50, 0, 50].map((xx) => <ellipse key={xx} cx={xx} cy={-60} rx={22} ry={12} fill="#C9B494" />)}
    <rect x={-80} y={-60} width={160} height={10} fill="#fff" opacity={0.3} />
  </g>
);

// e6 · «Por eso van siempre en frío: siete grados o menos.»
const EscCamion: React.FC<E> = ({t, d, c}) => {
  const tSi = c('siempre'), tFr = c('frío'), tSe = c('siete'), tMe = c('menos');
  if (t < tSe) {
    const ruta = ease(prog(t, tSi - 0.1, tFr + 0.2));
    const bote = Math.abs(Math.sin(t * 14)) * 5;
    return (
      <g>
        <LuzDefs /><MisDefs />
        <Cam z={lerp(1.0, 1.1, ease(prog(t, 0, tSe)))} fx={540} fy={1060}>
          <NocheRuta t={t} />
          <g transform={`translate(${lerp(-200, 0, easeOut(prog(t, 0, 0.35)))} ${130 - bote})`}>
            <g filter="url(#hvMetal)">
              <rect x={40} y={860} width={740} height={460} rx={24} fill="#2E6EA8" />
              <path d="M790 1000 L930 1000 L1020 1120 L1020 1320 L790 1320 Z" fill="#3A86C8" />
            </g>
            <path d="M820 1020 L920 1020 L990 1120 L820 1120 Z" fill="#BFE6FF" />
            <rect x={70} y={890} width={680} height={400} rx={14} fill="url(#hvFrigo)" />
            {Array.from({length: 14}, (_, i) => <path key={i} d={`M${80 + i * 48} 890 l12 ${20 + rnd(i, 131) * 30} l12 ${-20 - rnd(i, 131) * 30}`} fill="#fff" opacity={0.85} />)}
            {[0, 1, 2].map((r) => [0, 1, 2].map((k) => <Cajon key={`${r}${k}`} x={150 + k * 170} y={1280 - r * 70} s={0.95} />))}
            <Huevo t={t} x={640} y={1282} s={0.95} bufanda={1} boca="o" tirita={1} brazos={0.4} mx={-0.4} fase={2} />
            {Array.from({length: 8}, (_, i) => <path key={`f${i}`} d="M0 -14 V14 M-12 -7 L12 7 M-12 7 L12 -7" transform={`translate(${100 + rnd(i, 132) * 640} ${920 + ((rnd(i, 133) * 380 + t * 60) % 380)})`} stroke="#fff" strokeWidth={4} opacity={0.8} />)}
            {[230, 640, 900].map((x) => <g key={x}><circle cx={x} cy={1330} r={70} fill="#1C1C22" /><circle cx={x} cy={1330} r={30} fill="#8A9AA2" /><path d={`M${x} 1300 V1360`} transform={`rotate(${t * 900} ${x} 1330)`} stroke="#4A5A62" strokeWidth={8} /></g>)}
            <circle cx={1010} cy={1220} r={24} fill="#FFF2A8" />
          </g>
          {/* ruta sin cortes de la granja a la nevera */}
          <g>
            <g transform="translate(150 700)"><path d="M-80 60 L-80 -20 L0 -80 L80 -20 L80 60 Z" fill="#C8382E" /><rect x={-26} y={10} width={52} height={50} fill="#fff" /></g>
            <path d="M240 700 Q540 560 840 700" stroke="#9FE0FF" strokeWidth={12} fill="none" strokeDasharray="28 18" opacity={0.95} />
            <path d="M240 700 Q540 560 840 700" stroke="#123" strokeWidth={16} fill="none" pathLength={100} strokeDasharray="100" strokeDashoffset={-ruta * 100} />
            <g transform="translate(920 700)"><rect x={-60} y={-100} width={120} height={180} rx={16} fill="#E8F4FA" /><path d="M-60 -20 H60" stroke="#9AB4C4" strokeWidth={5} /><rect x={36} y={-80} width={8} height={40} rx={4} fill="#9AB4C4" /></g>
            {ruta > 0.95 ? <Check x={540} y={560} k={prog(t, tFr + 0.15, tFr + 0.35)} s={0.6} /> : null}
          </g>
        </Cam>
        <Vin />
      </g>
    );
  }
  const niv = ease(prog(t, tSe - 0.05, tSe + 0.35));
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={lerp(1.08, 1.0, easeOut(prog(t, tSe, d)))} fx={540} fy={1060}>
        <rect x={-600} y={-600} width={2400} height={3200} fill="url(#hvFrigo)" />
        <rect x={-600} y={-600} width={2400} height={1100} fill="#0E2E4A" opacity={0.55} />
        {Array.from({length: 18}, (_, i) => <path key={i} d="M0 -22 V22 M-19 -11 L19 11 M-19 11 L19 -11" transform={`translate(${rnd(i, 141) * 1080} ${480 + ((rnd(i, 142) * 1100 + t * 80) % 1100)}) rotate(${t * 40 + i * 20})`} stroke="#fff" strokeWidth={6} opacity={0.6} strokeLinecap="round" />)}
        <ellipse cx={420} cy={1050} rx={300} ry={460} fill="url(#hvHaloF)" />
        <Termo x={420} y={1250} s={1.55} nivel={lerp(0.05, 0.42, niv)} frio />
        <path d={`M500 ${lerp(1250 - 0.05 * 465, 1250 - 0.42 * 465, niv) - 0} L620 ${lerp(1230, 1050, niv)}`} stroke="#2A4A6A" strokeWidth={8} strokeLinecap="round" />
        <g transform={`translate(780 ${lerp(1230, 1050, niv)}) scale(${back(prog(t, tSe, tSe + 0.25))})`}>
          <Txt x={0} y={40} s={150} c="#0E3A5E">7 °C</Txt>
        </g>
        <g transform={`translate(780 1200) scale(${back(prog(t, tMe - 0.1, tMe + 0.15))})`}>
          <rect x={-150} y={-44} width={300} height={88} rx={44} fill="#2E6EA8" />
          <Txt x={0} y={16} s={46} c="#fff">o menos</Txt>
        </g>
        {[0, 1, 2, 3, 4, 5].map((k) => <Cajon key={k} x={-20 + k * 220} y={1620 - (k % 2) * 60} s={1.4} />)}
        <Huevo t={t} x={760} y={1500} s={0.95} bufanda={1} boca="feliz" tirita={0.6} brazos={0.9} mx={-1} my={-0.6} fase={2} />
        <Fuente x={540} y={1480} texto="USDA" k={prog(t, tSe + 0.2, tSe + 0.4)} />
      </Cam>
      <rect x={0} y={0} width={1080} height={1920} fill="#fff" opacity={golpe(t, tSe, 0.2) * 0.6} />
      <Vin />
    </g>
  );
};

// e7 · «En Europa, al revés: ni lavan ni enfrían en tienda.»
const Pan: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} filter="url(#hvBlando)">
    <path d="M-110 0 C-120 -70 -60 -100 0 -100 C60 -100 120 -70 110 0 Z" fill="#D89048" />
    {[-50, 0, 50].map((xx) => <path key={xx} d={`M${xx - 20} -80 Q${xx} -60 ${xx + 20} -84`} stroke="#F2C890" strokeWidth={8} fill="none" />)}
  </g>
);
const Tomate: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <circle cx={0} cy={-50} r={52} fill="url(#hvTomate)" filter="url(#hvBlando)" />
    <path d="M0 -100 l-18 -6 l14 14 l-20 8 l24 0 l0 14 l6 -14 l22 6 l-16 -14 l16 -12 z" fill="#3E8E38" />
  </g>
);

const EscEuropa: React.FC<E> = ({t, d, c}) => {
  const tEu = c('Europa'), tAl = c('al'), tNi = c('ni'), tLa = c('lavan'), tEn = c('enfrían'), tTi = c('tienda');
  const flip = Math.cos(Math.PI * 2 * ease(prog(t, tAl, tAl + 0.4)));
  if (t < tNi) {
    return (
      <g>
        <LuzDefs /><MisDefs />
        <g transform={`translate(540 0) scale(${flip < 0 ? Math.min(-0.05, flip) : Math.max(0.05, flip)} 1) translate(-540 0)`}>
          <Cam z={lerp(1.12, 1.0, easeOut(prog(t, 0, tNi)))} fx={540} fy={1100}>
            <Super t={t} />
            <g transform={`translate(540 ${lerp(300, 650, back(prog(t, tEu - 0.15, tEu + 0.15)))})`}>
              <rect x={-230} y={-90} width={460} height={180} rx={24} fill="#1E3A9A" />
              {Array.from({length: 12}, (_, i) => { const a = (i / 12) * Math.PI * 2; return <path key={i} d="M0 -12 L3.5 -4 L12 -4 L5 1.5 L8 10 L0 5 L-8 10 L-5 1.5 L-12 -4 L-3.5 -4 Z" transform={`translate(${-140 + Math.cos(a) * 60} ${Math.sin(a) * 60})`} fill="#FFD84A" />; })}
              <Txt x={60} y={20} s={60} c="#FFD84A">EUROPA</Txt>
            </g>
            <ellipse cx={540} cy={1150} rx={360} ry={380} fill="url(#hvHalo)" />
            <rect x={-200} y={1330} width={1500} height={50} fill="url(#hvMadera)" filter="url(#hvBlando)" />
            <rect x={-200} y={1380} width={1500} height={600} fill="#5A3418" />
            <Pan x={170} y={1330} s={1.1} />
            <Tomate x={860} y={1330} s={1.1} />
            <Tomate x={960} y={1330} s={0.9} />
            <Caja x={300} y={1600} s={0.9} />
            <Sombra x={540} y={1335} rx={150} ry={26} />
            <Huevo t={t} x={540} y={1330} s={1.4} abrigo={1} sombrero={1} boca={t > tAl ? 'risa' : 'feliz'} mx={t > tAl ? 0 : -0.5} brazos={0.8} destello={golpe(t, tEu, 0.6)} />
            <Estrella x={760} y={950} k={prog(t, tEu, tEu + 0.4)} s={1.2} />
          </Cam>
        </g>
        <Vin />
      </g>
    );
  }
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={lerp(1.0, 1.1, ease(prog(t, tNi, d)))} fx={540} fy={1100}>
        <Super t={t} />
        {/* ducha tachada */}
        <g transform={`translate(260 760) scale(${back(prog(t, tLa - 0.15, tLa + 0.1))})`}>
          <circle r={150} fill="#CFF4FF" opacity={0.9} />
          <path d="M-20 -110 V-60 M-80 -60 H40 L20 -30 H-60 Z" stroke="#5A7A8A" strokeWidth={14} fill="#8AA4B4" strokeLinejoin="round" />
          {Array.from({length: 5}, (_, i) => <path key={i} d={`M${-60 + i * 20} -10 l-10 90`} stroke="#3FA0E8" strokeWidth={8} strokeLinecap="round" />)}
        </g>
        <Check x={340} y={850} k={prog(t, tLa + 0.05, tLa + 0.3)} bien={false} s={0.9} />
        {/* vitrina fría tachada */}
        <g transform={`translate(800 1060) scale(${back(prog(t, tEn - 0.2, tEn + 0.1))})`}>
          <g filter="url(#hvVidrio)"><rect x={-190} y={-260} width={380} height={520} rx={24} fill="#BFE8FF" /></g>
          <rect x={-160} y={-230} width={320} height={460} rx={12} fill="#E8F8FF" opacity={0.8} />
          {[-120, 20, 160].map((yy) => <rect key={yy} x={-160} y={yy} width={320} height={10} fill="#8AB4CC" />)}
          {Array.from({length: 6}, (_, i) => <path key={i} d="M0 -16 V16 M-14 -8 L14 8 M-14 8 L14 -8" transform={`translate(${-100 + (i % 3) * 100} ${-180 + Math.floor(i / 3) * 140})`} stroke="#5EC2EE" strokeWidth={5} />)}
          <Txt x={0} y={100} s={60} c="#2E6EA8">FRÍO</Txt>
        </g>
        <Check x={900} y={900} k={prog(t, tEn + 0.05, tEn + 0.3)} bien={false} s={0.9} />
        <Cartel x={560} y={640} texto="TIENDA" k={prog(t, tTi - 0.1, tTi + 0.15)} c="#FFE8B8" r={-5} />
        <rect x={-200} y={1480} width={1500} height={50} fill="url(#hvMadera)" filter="url(#hvBlando)" />
        <rect x={-200} y={1530} width={1500} height={600} fill="#5A3418" />
        <Sombra x={300} y={1484} rx={140} ry={24} />
        <Huevo t={t} x={300} y={1484} s={1.25} abrigo={1} sombrero={1} boca="risa" mx={1} my={-0.6} brazos={1} brazoD={golpe(t, tEn, 0.5) + 0.4} sq={golpe(t, tLa + 0.1, 0.3) + golpe(t, tEn + 0.1, 0.3)} />
        <Pan x={620} y={1480} s={0.9} />
        <Tomate x={760} y={1480} s={0.9} />
      </Cam>
      <rect x={0} y={0} width={1080} height={1920} fill="#FFE8B8" opacity={golpe(t, tNi, 0.2) * 0.5} />
      <Vin />
    </g>
  );
};

// e8 · «Un huevo frío que pasa al calor, suda.»
const EscSuda: React.FC<E> = ({t, d, c}) => {
  const tFr = c('frío'), tPa = c('pasa'), tCa = c('calor'), tSu = c('suda');
  const mov = ease(prog(t, tPa - 0.1, tCa + 0.1));
  const rosa = ease(prog(t, tSu - 0.1, tSu + 0.25));
  const x = lerp(290, 760, mov);
  const zoom = ease(prog(t, tSu, d));
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={lerp(1.0, 1.35, zoom)} fx={lerp(540, x, zoom)} fy={lerp(1080, 1180, zoom)}>
        <clipPath id="hvFrioL"><path d={`M-600 -600 L540 -600 ${Array.from({length: 12}, (_, i) => `L${540 + Math.sin(i * 1.3 + t * 3) * 30} ${i * 220}`).join(' ')} L-600 2600 Z`} /></clipPath>
        <Cocina t={t} modo="calida" mesa={1440} />
        <Vaho t={t} x={860} y={1300} w={200} n={5} alto={400} o={0.4} />
        <g transform="translate(860 700)"><circle r={110} fill="#FFF6E8" stroke="#7A3E1E" strokeWidth={14} />{Array.from({length: 12}, (_, i) => <path key={i} d="M0 -90 V-76" transform={`rotate(${i * 30})`} stroke="#7A3E1E" strokeWidth={6} />)}<path d="M0 0 V-62" transform={`rotate(${lerp(0, 90, prog(t, 0, d))})`} stroke="#2A1710" strokeWidth={10} strokeLinecap="round" /><path d="M0 0 L40 0" stroke="#2A1710" strokeWidth={12} strokeLinecap="round" /></g>
        <g clipPath="url(#hvFrioL)">
          <rect x={-600} y={-600} width={1800} height={3200} fill="url(#hvFrigo)" />
          <rect x={-600} y={-600} width={1800} height={1000} fill="#0E2E4A" opacity={0.6} />
          {[760, 1080].map((yy) => <rect key={yy} x={-100} y={yy} width={700} height={16} fill="#E8F8FF" />)}
          <g transform="translate(100 760)"><rect x={-50} y={-180} width={100} height={180} rx={14} fill="#fff" /><rect x={-50} y={-120} width={100} height={40} fill="#3FA0E8" /></g>
          <Tomate x={300} y={760} s={0.8} />
          <Tomate x={180} y={1080} s={0.7} />
          <rect x={-100} y={1440} width={700} height={500} fill="#CFE6F2" />
          {Array.from({length: 6}, (_, i) => <path key={i} d="M0 -16 V16 M-14 -8 L14 8 M-14 8 L14 -8" transform={`translate(${rnd(i, 151) * 500} ${500 + rnd(i, 152) * 900}) rotate(${t * 50})`} stroke="#fff" strokeWidth={5} opacity={0.8} />)}
        </g>
        <Termo x={540} y={900} s={0.5} nivel={lerp(0.2, 0.8, mov)} frio={mov < 0.5} />
        <Sombra x={x} y={1445} rx={130} ry={22} />
        <g opacity={1 - rosa}><Huevo t={t} x={x} y={1440} s={1.2} col="frio" bufanda={1} boca="o" tirita={t > tFr - 0.1 && mov < 0.6 ? 1 : 0} brazos={0.3} mx={1} my={-0.2} /></g>
        {rosa > 0 ? <g opacity={rosa}><Huevo t={t} x={x} y={1440} s={1.2} col="rosa" bufanda={1} boca="o" sudor={1} mojado={1} brazos={0.9} cejas={1} mx={0} my={-0.5} sq={golpe(t, tSu, 0.3)} /></g> : null}
      </Cam>
      <Vin />
    </g>
  );
};

// e9 · «Esas gotas pueden guiar bacterias por los poros.»
const EscGotas: React.FC<E> = ({t, d, c}) => {
  const tGo = c('gotas'), tGu = c('guiar'), tBa = c('bacterias'), tPo = c('poros');
  const POR = [280, 820];
  const ent = back(prog(t, tGo - 0.2, tGo + 0.1));
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={lerp(1.0, 1.12, ease(prog(t, 0, d)))} fx={540} fy={1100}>
        <Micro t={t} />
        <CorteCascara t={t} y0={1180} alto={440} poros={POR} luz={(i) => ease(prog(t, tPo - 0.1 + i * 0.1, tPo + 0.15 + i * 0.1))} tapa={(i) => (i === 0 ? 0.5 : 0)} />
        <g transform={`translate(0 ${(1 - ent) * -600})`}>
          <Gota t={t} x={560} y={1060} s={1.5} boca="o" mx={0.8} my={0.6} />
        </g>
        {[0, 1, 2].map((i) => {
          const q = ease(prog(t, tGu - 0.05 + i * 0.18, tGu + 0.55 + i * 0.18));
          const a = lerp(-1.3, 0.4, q);
          const bx = q < 1 ? 560 + Math.cos(a) * 170 * (1 + q * 0.5) : 820, by = q < 1 ? 1050 + Math.sin(a) * 190 : 1180;
          return <Bacteria key={i} t={t} x={lerp(bx, 820, easeIn(prog(q, 0.8, 1)))} y={lerp(by, 1200 + i * 40, easeIn(prog(q, 0.85, 1)))} s={0.55} r={q * 60} boca={q > 0.1 ? 'risa' : 'feliz'} mx={0.6} my={0.6} fase={i} />;
        })}
        <Bacteria t={t} x={150} y={720} s={0.5} boca="feliz" mx={1} fase={5} />
        <Huevo t={t} x={130} y={1184} s={0.6} abrigo={1} boca="o" mx={1} cejas={1} brazos={0.9} />
        <Cartel x={170} y={780} texto="¡ALTO!" k={prog(t, tBa - 0.1, tBa + 0.15)} c="#E0402E" tinta="#fff" r={-8} />
        <Rot x={820} y={700} ax={640} ay={940} k={prog(t, tGo, tGo + 0.25)}>gota</Rot>
        <Rot x={640} y={1500} ax={820} ay={1350} k={prog(t, tPo - 0.05, tPo + 0.2)}>poro</Rot>
      </Cam>
      <Vin />
    </g>
  );
};

const Balanza: React.FC<{t: number; x: number; y: number; s?: number; k?: number}> = ({t, x, y, s = 1, k = 1}) => {
  const inc = Math.sin(t * 2.4) * 6 * (1 - k);
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <g filter="url(#hvMetal)">
        <path d="M-80 0 L80 0 L30 -30 L-30 -30 Z" fill="#C8A040" />
        <rect x={-12} y={-330} width={24} height={300} fill="#D8B050" />
      </g>
      <g transform={`translate(0 -330) rotate(${inc})`}>
        <rect x={-240} y={-10} width={480} height={20} rx={10} fill="#E8C060" />
        {[-1, 1].map((l) => (
          <g key={l} transform={`translate(${l * 220} 0) rotate(${-inc})`}>
            <path d="M0 0 L-80 140 M0 0 L80 140" stroke="#B8902E" strokeWidth={5} />
            <path d="M-100 140 Q0 190 100 140 Z" fill="#E8C060" />
            <path d="M-50 140 Q-40 100 0 96 Q40 100 50 140 Z" fill={l < 0 ? 'url(#hvMarron)' : 'url(#hvFrio)'} />
          </g>
        ))}
      </g>
      <g transform={`translate(0 -440) scale(${k})`}>
        <path d="M0 -70 L60 -46 L56 10 Q40 50 0 70 Q-40 50 -56 10 L-60 -46 Z" fill="#2FAE5E" />
        <path d="M-24 0 L-6 18 L26 -18" stroke="#fff" strokeWidth={12} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      </g>
    </g>
  );
};

// e10 · «Uno, sin lavarse; el otro, lavado y siempre en frío.»
const EscEmpate: React.FC<E> = ({t, d, c}) => {
  const tSin = c('sin'), tEl = c('el'), tLa = c('lavado'), tSi = c('siempre'), tFr = c('frío');
  const a = ease(prog(t, tEl - 0.1, tEl + 0.2)), b = ease(prog(t, tSi - 0.1, tSi + 0.25));
  const fx = lerp(lerp(300, 780, a), 540, b), z = lerp(1.38, 1.0, b);
  const junta = easeOut(prog(t, tFr - 0.15, tFr + 0.05)) * (1 - easeIn(prog(t, tFr + 0.15, d)) * 0.6);
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={z} fx={fx} fy={lerp(1130, 1100, b)}>
        <Cocina t={t} mesa={1380} dx={-fx * 0.15} />
        <rect x={-600} y={1380} width={2400} height={700} fill="url(#hvMadera)" />
        <ellipse cx={300} cy={1150} rx={300} ry={360} fill="url(#hvHalo)" opacity={0.6 + golpe(t, tSin, 0.6)} />
        <ellipse cx={780} cy={1150} rx={300} ry={360} fill="url(#hvHaloF)" opacity={0.6} />
        <Balanza t={t} x={540} y={1390} s={0.85} k={b} />
        <Sombra x={300 + junta * 60} y={1390} rx={150} ry={26} />
        <Huevo t={t} x={300 + junta * 60} y={1390} s={1.3} abrigo={1} boca={t > tFr ? 'risa' : 'feliz'} mx={a > 0.5 ? 1 : 0} brazos={0.5} brazoD={0.5 + junta * 0.5} destello={golpe(t, tSin, 0.7)} r={junta * 8} />
        <Sombra x={780 - junta * 60} y={1390} rx={150} ry={26} />
        <Huevo t={t} x={780 - junta * 60} y={1390} s={1.3} bufanda={1} boca={t > tFr ? 'risa' : t > tSi ? 'feliz' : 'o'} mx={-1} tirita={t > tSi ? 0.5 : 0} brazos={0.5 + junta * 0.5} brazoD={0.5} r={-junta * 8} fase={2} />
        <g transform={`translate(960 1340) rotate(${Math.sin(t * 2) * 4}) scale(${back(prog(t, tLa, tLa + 0.25))})`}><rect x={-50} y={-50} width={100} height={100} rx={18} fill="url(#hvHielo)" filter="url(#hvVidrio)" /></g>
        <Cartel x={300} y={880} texto="SIN LAVAR" k={prog(t, tSin - 0.1, tSin + 0.15)} c="#FFE8B8" r={-4} />
        <Cartel x={780} y={880} texto="LAVADO + FRÍO" k={prog(t, tLa - 0.1, tLa + 0.15)} c="#C8F4FF" r={4} />
        <Estrella x={540} y={1180} k={prog(t, tFr, tFr + 0.4)} s={2} />
        {t > tFr ? Array.from({length: 22}, (_, i) => {
          const q = prog(t, tFr + rnd(i, 161) * 0.1, tFr + 0.9);
          return <rect key={i} x={540 + (rnd(i, 162) - 0.5) * 900 * q} y={1100 - 400 * Math.sin(q * 2.5) * rnd(i, 163) + q * 300} width={18} height={10} fill={['#FFD84A', '#7CF0C0', '#FF6B4A', '#9FE0FF'][i % 4]} transform={`rotate(${q * 500 + i * 40} ${540 + (rnd(i, 162) - 0.5) * 900 * q} ${1100})`} />;
        }) : null}
      </Cam>
      <Vin />
    </g>
  );
};

// e11 · «Mándaselo a quien lava los huevos.»
const EscEnvia: React.FC<E> = ({t, d, c}) => {
  const tMa = c('Mándaselo'), tLa = c('lava'), tHu = c('huevos');
  const frota = prog(t, tLa - 0.1, tLa + 0.05);
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={lerp(1.0, 1.12, ease(prog(t, 0, d)))} fx={540} fy={1150}>
        <Cocina t={t} mesa={1260} />
        <g filter="url(#hvMetal)">
          <path d="M150 1260 L930 1260 L880 1560 L200 1560 Z" fill="#B8C4CC" />
          <rect x={140} y={1240} width={800} height={30} rx={12} fill="#D8E4EA" />
          <path d="M260 1240 L260 1060 Q260 1000 330 1000 L420 1000 L420 1040" stroke="#C8D4DA" strokeWidth={30} fill="none" strokeLinecap="round" />
        </g>
        <path d="M230 1290 L850 1290 L810 1540 L270 1540 Z" fill="#6A7A84" />
        <path d={`M420 1050 Q${424 + Math.sin(t * 20) * 4} 1250 430 1420`} stroke="#BFEFFF" strokeWidth={30} fill="none" opacity={0.75} strokeLinecap="round" />
        <ellipse cx={540} cy={1470} rx={260} ry={50} fill="#9FE0FF" opacity={0.45} />
        <Huevo t={t} x={540} y={1500} s={1.05} boca="o" mx={0.8} my={-0.6} brazos={1} cejas={1} mojado={1} tirita={frota * 0.6} r={Math.sin(t * 22) * 4 * frota} />
        <Esponja t={t} x={720 + Math.sin(t * 24) * 40 * frota} y={1300 + Math.cos(t * 24) * 20 * frota} s={0.7} r={-20 + Math.sin(t * 24) * 10 * frota} boca="risa" />
        <Burbujas t={t} x={360} y={1460} w={460} h={500} n={16} k={frota} />
        <Caja x={150} y={1600} s={0.7} />
        {/* móvil en la ventana que envía */}
        <g transform="translate(770 860) rotate(-6)">
          <rect x={-90} y={-160} width={180} height={300} rx={28} fill="#0B1F17" />
          <rect x={-78} y={-146} width={156} height={272} rx={20} fill="#F4EEDD" />
          <circle cx={0} cy={-40} r={50} fill="#2F9468" />
          <path d="M-26 -36 L30 -60 L8 -10 L0 -28 Z" fill="#fff" />
          <rect x={-56} y={40} width={112} height={20} rx={10} fill="#C8D4CC" />
        </g>
        <g transform={`translate(330 860) scale(${back(prog(t, tMa, tMa + 0.3))})`}>
          <circle r={90} fill="#F4EEDD" />
          <circle r={90} fill="none" stroke="#2F9468" strokeWidth={10} />
          <circle cx={0} cy={-18} r={30} fill="#C98058" />
          <path d="M-50 54 Q0 0 50 54" fill="#C98058" />
          <g transform={`translate(64 -64) scale(${1 + golpe(t, tHu, 0.4) * 0.5})`}><path d="M0 12 C-30 -10 -18 -36 0 -20 C18 -36 30 -10 0 12 Z" fill="#E8402E" /></g>
        </g>
        <EnvioVuela t={t} t0={tMa} t1={tHu} de={{x: 770, y: 840}} a={{x: 330, y: 860}} alto={120} s0={1.1} s1={0.7} color="#7CF0C0">
          <path d="M-60 0 L60 -40 L20 50 L0 10 Z" fill="#fff" stroke="#2F9468" strokeWidth={6} strokeLinejoin="round" />
        </EnvioVuela>
      </Cam>
      <Vin />
    </g>
  );
};

const Leche: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} filter="url(#hvBlando)">
    <path d="M-50 0 L-50 -170 L0 -220 L50 -170 L50 0 Z" fill="#F8F8F8" />
    <rect x={-50} y={-130} width={100} height={60} fill="#3FA0E8" />
  </g>
);
const Tupper: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-100} y={-90} width={200} height={90} rx={16} fill="#E8F4FA" opacity={0.85} filter="url(#hvVidrio)" />
    <rect x={-104} y={-104} width={208} height={24} rx={10} fill="#3FA858" />
    <ellipse cx={-30} cy={-40} rx={40} ry={20} fill="#E8A040" opacity={0.7} /><ellipse cx={40} cy={-36} rx={30} ry={18} fill="#7CB85A" opacity={0.7} />
  </g>
);
const Limon: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={-50} rx={70} ry={50} fill="url(#hvLimon)" filter="url(#hvBlando)" />
    <ellipse cx={74} cy={-50} rx={10} ry={8} fill="#D8B820" />
  </g>
);
const Pimiento: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-80 -90 C-90 -20 -50 0 0 0 C50 0 90 -20 80 -90 Z" fill="url(#hvTomate)" filter="url(#hvBlando)" />
    <ellipse cx={0} cy={-90} rx={80} ry={22} fill="#F8E8D8" />
    {Array.from({length: 7}, (_, i) => <ellipse key={i} cx={-30 + i * 10} cy={-88 + (i % 2) * 6} rx={5} ry={3} fill="#F2D27A" />)}
    <path d="M0 -100 Q6 -130 20 -134" stroke="#3E8E38" strokeWidth={12} fill="none" strokeLinecap="round" />
  </g>
);

// e12 · «En casa, mejor en un estante que en la puerta.»
const EscNevera: React.FC<E> = ({t, d, c}) => {
  const tEs = c('estante'), tQu = c('que'), tPu = c('puerta');
  const pan = ease(prog(t, tQu - 0.15, tQu + 0.25));
  const abre = t > tPu ? Math.abs(Math.sin((t - tPu) * 9)) : 0;
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={lerp(1.22, 1.14, pan)} fx={lerp(400, 700, pan)} fy={1060}>
        <Cocina t={t} mesa={1560} />
        <g filter="url(#hvBlando)"><rect x={40} y={440} width={680} height={1160} rx={40} fill="#E8EEF2" /></g>
        <rect x={80} y={480} width={600} height={1080} rx={20} fill="url(#hvNevera)" />
        <rect x={80} y={480} width={600} height={60} fill="#fff" opacity={0.8} />
        {[820, 1120, 1380].map((yy) => <g key={yy}><rect x={80} y={yy} width={600} height={16} fill="#CFE6F2" /><rect x={80} y={yy} width={600} height={4} fill="#fff" /></g>)}
        <Leche x={170} y={820} s={0.9} />
        <Tomate x={340} y={820} s={0.8} />
        <Tomate x={430} y={820} s={0.7} />
        <Tupper x={560} y={820} s={0.8} />
        <Limon x={180} y={1380} s={0.9} />
        <Pimiento x={560} y={1380} s={0.8} />
        {/* caja en el estante con Pepa y Sam tapados */}
        <g filter="url(#hvBlando)"><path d="M150 1120 L610 1120 L590 1060 L170 1060 Z" fill="#D8C4A0" /></g>
        <Huevo t={t} x={290} y={1100} s={0.62} abrigo={1} manta={1} boca="feliz" mx={0.4} my={0.4} fase={1} />
        <Huevo t={t} x={470} y={1100} s={0.62} gorro={1} manta={1} boca="feliz" mx={-0.4} my={0.4} fase={3} />
        <Check x={380} y={900} k={prog(t, tEs - 0.1, tEs + 0.15)} s={0.85} />
        {/* puerta abierta con huevera */}
        <g transform={`translate(720 0) scale(${lerp(1, 0.25, abre)} 1)`}>
          <g filter="url(#hvBlando)"><path d="M0 440 L300 500 L300 1540 L0 1600 Z" fill="#DCE6EC" /></g>
          <path d="M20 480 L280 530 L280 1500 L20 1560 Z" fill="#F4FAFD" />
          <path d="M30 720 L270 730 L270 790 L30 800 Z" fill="#CFE6F2" />
          {[0, 1, 2].map((i) => <Huevo key={i} t={t} x={80 + i * 80} y={740} s={0.28} boca="o" tirita={1} mx={-0.5} fase={i} />)}
          <path d="M30 1000 L270 1010 L270 1070 L30 1080 Z" fill="#CFE6F2" />
          <Leche x={110} y={1000} s={0.5} />
          <g transform="translate(200 1260)"><Termo x={0} y={0} s={0.35} nivel={0.4 + 0.3 * Math.abs(Math.sin(t * 6)) * (t > tPu ? 1 : 0.2)} frio /></g>
        </g>
        <Check x={870} y={800} k={prog(t, tPu - 0.1, tPu + 0.15)} bien={false} s={0.85} />
        {t > tPu ? <g opacity={0.8}><path d="M760 920 a100 100 0 1 1 0 4" stroke="#E8402E" strokeWidth={10} fill="none" strokeDasharray="30 20" strokeDashoffset={-t * 300} /></g> : null}
      </Cam>
      <Vin />
    </g>
  );
};

const Reloj: React.FC<{x: number; y: number; s?: number; h: number}> = ({x, y, s = 1, h}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <circle r={110} fill="#F4EEDD" stroke="#5A4A3A" strokeWidth={14} />
    {Array.from({length: 12}, (_, i) => <path key={i} d="M0 -90 V-74" transform={`rotate(${i * 30})`} stroke="#5A4A3A" strokeWidth={6} />)}
    <path d="M0 0 V-80" stroke="#2A1710" strokeWidth={8} strokeLinecap="round" />
    <path d="M0 0 V-54" transform={`rotate(${h * 30})`} stroke="#2A1710" strokeWidth={12} strokeLinecap="round" />
    <circle r={10} fill="#2A1710" />
  </g>
);

// e13 · «Son las nueve, abres la nevera y no sabes qué cenar.»
const EscProblema: React.FC<E> = ({t, d, c}) => {
  const tNu = c('nueve'), tAb = c('abres'), tNe = c('nevera'), tY = c('y'), tNo = c('no'), tCe = c('cenar');
  if (t < tY) {
    const puerta = ease(prog(t, tAb - 0.1, tAb + 0.25));
    return (
      <g>
        <LuzDefs /><MisDefs />
        <Cam z={lerp(1.0, 1.12, ease(prog(t, 0, tY)))} fx={540} fy={1060}>
          <Cocina t={t} modo="noche" mesa={1480} />
          <Reloj x={230} y={620} s={0.9} h={lerp(8.5, 9, ease(prog(t, tNu - 0.1, tNu + 0.2)))} />
          <g filter="url(#hvBlando)"><rect x={580} y={560} width={460} height={1000} rx={30} fill="#D8E0E8" /></g>
          <rect x={610} y={590} width={400} height={940} rx={16} fill="url(#hvNevera)" opacity={puerta} />
          <rect x={610} y={590} width={400} height={940} rx={16} fill="#8A9AA8" opacity={1 - puerta} />
          {puerta > 0 ? <g opacity={puerta}>
            {[880, 1180].map((yy) => <rect key={yy} x={610} y={yy} width={400} height={12} fill="#CFE6F2" />)}
            {[0, 1, 2].map((i) => <Huevo key={i} t={t} x={680 + i * 90} y={880} s={0.3} boca={t > tNe ? 'o' : 'feliz'} mx={-1} fase={i} />)}
            <Limon x={700} y={1180} s={0.7} />
            <Pimiento x={880} y={1180} s={0.6} />
            <Tupper x={800} y={1520} s={0.8} />
          </g> : null}
          <path d={`M610 590 L${lerp(1010, 1080, puerta)} ${lerp(590, 520, puerta)} L${lerp(1010, 1080, puerta)} ${lerp(1530, 1600, puerta)} L610 1530 Z`} fill="#C8D2DA" opacity={1 - puerta * 0.85} />
          <path d={`M610 590 L-100 ${lerp(590, 900, puerta)} L-200 1700 L610 1530 Z`} fill="url(#hvRayoF)" opacity={puerta * 0.6} />
          <Persona t={t} x={300} y={1310} s={0.95} mano={prog(t, tAb, tNe + 0.2)} mx={0.8} my={0} />
        </Cam>
        <Vin />
      </g>
    );
  }
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={lerp(1.08, 1.0, ease(prog(t, tY, d)))} fx={540} fy={1080}>
        <Cocina t={t} modo="noche" mesa={1700} />
        <ellipse cx={540} cy={950} rx={480} ry={520} fill="#CFEFFF" opacity={0.25} />
        <Persona t={t} x={540} y={1300} s={1.25} mano={1 - ease(prog(t, tCe, d)) * 0.3} suspiro={ease(prog(t, tCe - 0.1, tCe + 0.3))} mx={0} my={0.8} />
        <g transform={`translate(860 ${lerp(760, 700, ease(prog(t, tNo, tNo + 0.3)))}) scale(${back(prog(t, tNo - 0.1, tNo + 0.2))})`}>
          <Txt x={0} y={60} s={200} c="#B8C4D0">?</Txt>
        </g>
        {/* marco de la nevera, visto desde dentro */}
        <rect x={-100} y={1380} width={1300} height={700} fill="#E4F2FA" />
        <rect x={-100} y={1380} width={1300} height={18} fill="#fff" />
        <rect x={-100} y={380} width={90} height={1700} fill="#DCE8F0" />
        <rect x={1000} y={380} width={200} height={1700} fill="#DCE8F0" />
        <Limon x={110} y={1420} s={1.1} />
        {[0, 1, 2].map((i) => <Huevo key={i} t={t} x={350 + i * 190} y={1560} s={0.7} boca="o" mx={0} my={-1} cejas={1} fase={i} sq={golpe(t, tCe + i * 0.08, 0.3)} />)}
        <Pimiento x={930} y={1440} s={0.9} />
      </Cam>
      <rect x={0} y={0} width={1080} height={1920} fill="#CFEFFF" opacity={golpe(t, tY, 0.2) * 0.4} />
      <Vin />
    </g>
  );
};

// e14 · «Con Caluru la semana ya está decidida: abres, cocinas y listo.»
const FILAS = [
  {titulo: 'Tortilla de patatas', sub: 'lunes'},
  {titulo: 'Huevos con pisto', sub: 'martes'},
  {titulo: 'Crema de calabaza', sub: 'miércoles'},
];
const EscCaluru: React.FC<E> = ({t, d, c}) => {
  const tCa = c('Caluru'), tSe = c('semana'), tDe = c('decidida'), tAb = c('abres'), tCo = c('cocinas'), tLi = c('listo');
  if (t < tAb) {
    return (
      <g>
        <LuzDefs /><MisDefs />
        <Cam z={lerp(1.0, 1.08, ease(prog(t, 0, tAb)))} fx={560} fy={1060}>
          <Cocina t={t} modo="calida" mesa={1460} />
          <Reloj x={200} y={600} s={0.8} h={9} />
          <ellipse cx={700} cy={1000} rx={420} ry={520} fill="url(#hvHalo)" opacity={0.8 + golpe(t, tCa, 0.6)} />
          <Persona t={t} x={250} y={1330} s={0.85} feliz={1} mx={1} my={0.3} />
          <Movil id="hvM1" x={720} y={1010} s={0.6} r={4} sub="tu semana" brillo={golpe(t, tCa, 0.6)} latido={golpe(t, tDe, 0.4)}>
            <PantallaPlan t={t} tDias={tSe} tFilas={-1} filas={FILAS} recorre={false} hoy={0} destaca={0} tDestaca={tDe} />
          </Movil>
          <Huevo t={t} x={470} y={1470} s={0.5} abrigo={1} boca="risa" mx={1} my={-0.8} fase={1} />
          <Huevo t={t} x={930} y={1470} s={0.45} bufanda={1} boca="risa" mx={-1} my={-0.8} fase={3} />
        </Cam>
        <Vin />
      </g>
    );
  }
  const va = ease(prog(t, tCo - 0.1, tCo + 0.3));
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={lerp(1.1, 1.0, easeOut(prog(t, tAb, d)))} fx={540} fy={1100}>
        <Cocina t={t} modo="calida" mesa={1300} />
        <ellipse cx={600} cy={1200} rx={500} ry={400} fill="url(#hvHalo)" opacity={0.8} />
        <rect x={-100} y={1300} width={1300} height={60} fill="#2A2A2E" />
        <ellipse cx={600} cy={1330} rx={260} ry={40} fill="#FF7A1E" opacity={0.6 + Math.sin(t * 20) * 0.05} />
        <Vaho t={t} x={600} y={1200} w={300} n={9} alto={600} o={0.3 + va * 0.5} />
        <g transform="translate(600 1300)" filter="url(#hvMetal)">
          <path d="M240 -30 L470 -70 L474 -46 L246 -6 Z" fill="#3A3A3A" />
          <ellipse cx={0} cy={-20} rx={260} ry={80} fill="#2E3438" />
        </g>
        <ellipse cx={600} cy={1290} rx={220} ry={60} fill="#C8442A" />
        {Array.from({length: 14}, (_, i) => <rect key={i} x={430 + rnd(i, 171) * 330} y={1262 + rnd(i, 172) * 50} width={28} height={22} rx={6} fill={i % 3 ? '#E8402E' : '#4CA048'} transform={`rotate(${rnd(i, 173) * 90} ${444 + rnd(i, 171) * 330} ${1272 + rnd(i, 172) * 50})`} />)}
        {[520, 690].map((x) => <g key={x}><ellipse cx={x} cy={1282} rx={64} ry={26} fill="#FFFBF0" /><circle cx={x + 4} cy={1276} r={20} fill="#F7B42C" /><circle cx={x - 2} cy={1270} r={6} fill="#fff" opacity={0.6} /></g>)}
        <Movil id="hvM2" x={250} y={880} s={0.42} r={-6} sub="tu semana">
          <PantallaPlan t={t} tDias={-1} tFilas={-1} filas={FILAS} hoy={1} destaca={1} tDestaca={tAb} />
        </Movil>
        <Persona t={t} x={880} y={1250} s={0.7} feliz={1} mx={-1} my={0.6} />
        <Check x={640} y={880} k={prog(t, tLi - 0.1, tLi + 0.15)} s={1.1} />
      </Cam>
      <rect x={0} y={0} width={1080} height={1920} fill="#FFE8B8" opacity={golpe(t, tAb, 0.2) * 0.5} />
      <Vin />
    </g>
  );
};

// e15 · «Si tienes iPhone, comenta APP y te envío Caluru.»
const EscCTA: React.FC<E> = ({t, d, c}) => {
  const tCo = c('comenta'), tApp = c('APP'), tEn = c('envío'), tCa = c('Caluru');
  const vuelve = ease(prog(t, d - 0.5, d - 0.2));
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={lerp(1.0, 1.06, ease(prog(t, 0, d - 0.5)))} fx={540} fy={1000}>
        <rect x={-600} y={-600} width={2400} height={3200} fill="url(#hvVerdeC)" />
        <g opacity={0.15}>{Array.from({length: 12}, (_, i) => <path key={i} d={`M-600 ${480 + i * 110} H1800`} stroke="#BFF0D8" strokeWidth={4} />)}</g>
        <Motas t={t} x={0} y={500} w={1080} h={1100} n={18} c="#CFFFE8" o={0.4} />
        <ellipse cx={540} cy={1000} rx={520} ry={520} fill="url(#hvHalo)" opacity={0.35} />
        <Movil id="hvM3" x={540} y={1330} s={0.4} sub="tu semana" brillo={golpe(t, tCa, 0.6)} latido={golpe(t, tCa, 0.4)}>
          <PantallaPlan t={t} tDias={-1} tFilas={-1} filas={FILAS} hoy={0} />
        </Movil>
        <ComentarioAPP t={t} tCom={tCo} tApp={0} tEnv={tEn} x={540} y={700} escribe={false} tarjetaPos={{x: 540, y: 990}} tarjetaDesde="abajo" avatar={<Huevo t={t} x={0} y={52} s={0.36} abrigo={1} boca="risa" />} />
        <g transform={`translate(330 780) scale(${1 + golpe(t, tApp, 0.4) * 0.15})`}>
          <Txt x={0} y={0} s={150} c="#1E6A4A" a="start" ls={8}>APP</Txt>
        </g>
        <EnvioVuela t={t} t0={tEn - 0.45} t1={tEn} de={{x: 860, y: 720}} a={{x: 540, y: 990}} alto={120} s0={1} s1={0.6} color="#7CF0C0">
          <path d="M-60 0 L60 -40 L20 50 L0 10 Z" fill="#fff" stroke="#1E6A4A" strokeWidth={6} strokeLinejoin="round" />
        </EnvioVuela>
        <Huevo t={t} x={170} y={1560} s={1.2} abrigo={1} boca={t > tApp ? 'risa' : 'feliz'} mx={0.8} my={-0.8} brazos={t > tEn ? 1 : 0.4} sq={golpe(t, tCa, 0.3)} />
        <Huevo t={t} x={900} y={1560} s={1.2} bufanda={1} boca={t > tApp ? 'risa' : 'feliz'} mx={-0.8} my={-0.8} brazos={t > tEn ? 1 : 0.4} sq={golpe(t, tCa + 0.1, 0.3)} fase={2} />
        <Estrella x={540} y={990} k={prog(t, tCa, tCa + 0.4)} s={2} c="#CFFFE8" />
      </Cam>
      {vuelve > 0 ? (
        <g opacity={vuelve}>
          <Cocina t={t} mesa={1300} />
          <ellipse cx={540} cy={1100} rx={520} ry={560} fill="url(#hvHalo)" opacity={0.7} />
          <Sombra x={540} y={1530} rx={360} ry={50} />
          <Huevo t={t} x={540} y={1530} s={3} boca="risa" abrigo={0.8} brazos={0.9} />
          <Caja x={170} y={1600} s={1.05} />
        </g>
      ) : null}
      <Vin />
    </g>
  );
};

export const tramos: Tramo[] = [
  {de: 0, a: 0, C: EscGancho},
  {de: 1, a: 1, C: EscDuelo},
  {de: 2, a: 2, C: EscPoros},
  {de: 3, a: 3, C: EscGallina},
  {de: 4, a: 4, C: EscLavado},
  {de: 5, a: 5, C: EscEEUU},
  {de: 6, a: 6, C: EscCamion},
  {de: 7, a: 7, C: EscEuropa},
  {de: 8, a: 8, C: EscSuda},
  {de: 9, a: 9, C: EscGotas},
  {de: 10, a: 10, C: EscEmpate},
  {de: 11, a: 11, C: EscEnvia},
  {de: 12, a: 12, C: EscNevera},
  {de: 13, a: 13, C: EscProblema},
  {de: 14, a: 14, C: EscCaluru},
  {de: 15, a: 15, C: EscCTA},
];
