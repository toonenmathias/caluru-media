import React from 'react';
import {Cam, Txt, Fuente, back, clamp, ease, easeIn, easeOut, golpe, lerp, prog, rnd, E, P, Tramo} from '../base';
import {LuzDefs, Vol, G, Sombra, Vaho, Vin, Cara, blob, Rot, Boca} from '../luz';
import {Movil, PantallaMacros, ComentarioAPP, EnvioVuela} from '../kit';

// «Tu cena cobra comisión»: la caja de cobro dentro de tu barriga. Paleta: coral, turquesa, oro y crema.
const TI = '#2A1710';

const CmDefs: React.FC = () => (
  <defs>
    <G id="cmOro" cx="35%" cy="30%" c={[[0, '#FFF6C2'], [0.45, '#FFD44A'], [0.85, '#E39E16'], [1, '#B87309']]} />
    <G id="cmPollo" cx="38%" cy="30%" c={[[0, '#FFDCA6'], [0.45, '#E9A055'], [0.85, '#B9642A'], [1, '#7E3C12']]} />
    <G id="cmCarne" cx="38%" cy="30%" c={[[0, '#FFF1E4'], [0.6, '#F4CDB2'], [1, '#CF9478']]} />
    <G id="cmHuevo" cx="36%" cy="28%" c={[[0, '#FFFFFF'], [0.4, '#FBEBD6'], [0.85, '#E4BF92'], [1, '#B98C5C']]} />
    <G id="cmArroz" cx="36%" cy="28%" c={[[0, '#FFFFFF'], [0.6, '#F6F1E2'], [1, '#CFC4A2']]} />
    <G id="cmMiga" cx="45%" cy="40%" c={[[0, '#FFF4D2'], [0.7, '#F4DBA0'], [1, '#E2BD78']]} />
    <G id="cmCerdo" cx="36%" cy="30%" c={[[0, '#FFE6EE'], [0.55, '#FFA7BD'], [1, '#D9627E']]} />
    <G id="cmEstom" cx="36%" cy="30%" c={[[0, '#FFE0DA'], [0.55, '#FF9A8A'], [1, '#D9524A']]} />
    <G id="cmHalo" cx="50%" cy="50%" r="50%" c={[[0, '#FFF2C0', 0.85], [0.5, '#FFD27A', 0.35], [1, '#FFB050', 0]]} />
    <G id="cmHaloR" cx="50%" cy="50%" r="50%" c={[[0, '#FF8A7A', 0.85], [0.5, '#FF3A3A', 0.3], [1, '#FF2020', 0]]} />
    <G id="cmHaloT" cx="50%" cy="50%" r="50%" c={[[0, '#C8FFF4', 0.75], [0.5, '#5FE0CF', 0.25], [1, '#2FB8A8', 0]]} />
    <G id="cmBur" cx="35%" cy="30%" c={[[0, '#FFFFFF', 0.7], [0.6, '#FFD0C0', 0.2], [1, '#FFB0A0', 0.45]]} />
    <linearGradient id="cmTubo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3E0B1E" /><stop offset="0.35" stopColor="#9A2A3A" /><stop offset="0.7" stopColor="#E0604E" /><stop offset="1" stopColor="#86203A" /></linearGradient>
    <linearGradient id="cmPared" x1="0" y1="0" x2="0.4" y2="1"><stop offset="0" stopColor="#245E5A" /><stop offset="0.5" stopColor="#4FA396" /><stop offset="1" stopColor="#86CDBD" /></linearGradient>
    <linearGradient id="cmBanco" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#082A30" /><stop offset="0.55" stopColor="#13696A" /><stop offset="1" stopColor="#0C4248" /></linearGradient>
    <linearGradient id="cmSuelo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#E9C690" /><stop offset="1" stopColor="#8E5530" /></linearGradient>
    <linearGradient id="cmCaja" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FF9474" /><stop offset="0.55" stopColor="#E04E34" /><stop offset="1" stopColor="#9C2A1A" /></linearGradient>
    <linearGradient id="cmCielo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8ED3EE" /><stop offset="1" stopColor="#FFE6AE" /></linearGradient>
    <linearGradient id="cmNoche" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#060E2C" /><stop offset="1" stopColor="#24306A" /></linearGradient>
    <linearGradient id="cmSalon" x1="0" y1="0" x2="0.3" y2="1"><stop offset="0" stopColor="#0E2440" /><stop offset="0.55" stopColor="#1F4E72" /><stop offset="1" stopColor="#10263C" /></linearGradient>
    <linearGradient id="cmSofa" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FF916E" /><stop offset="1" stopColor="#B8402E" /></linearGradient>
    <linearGradient id="cmIntest" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#4A0C28" /><stop offset="0.5" stopColor="#A8344F" /><stop offset="1" stopColor="#E98080" /></linearGradient>
    <linearGradient id="cmVell" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#E4607A" /><stop offset="0.4" stopColor="#FFB8BE" /><stop offset="1" stopColor="#D04A68" /></linearGradient>
    <linearGradient id="cmCrema" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFF3E0" /><stop offset="1" stopColor="#FFD9B4" /></linearGradient>
    <linearGradient id="cmAceite" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#D99410" /><stop offset="0.35" stopColor="#FFE27A" /><stop offset="1" stopColor="#C98208" /></linearGradient>
    <linearGradient id="cmYog" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#FFFFFF" /><stop offset="0.6" stopColor="#EEF3F6" /><stop offset="1" stopColor="#BFCCD6" /></linearGradient>
    <linearGradient id="cmPila" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#A86A0A" /><stop offset="0.28" stopColor="#FFE58A" /><stop offset="0.6" stopColor="#EFAE22" /><stop offset="1" stopColor="#8E5608" /></linearGradient>
    <linearGradient id="cmMesaF" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#C98A52" /><stop offset="0.2" stopColor="#A8683A" /><stop offset="1" stopColor="#5E3418" /></linearGradient>
    <linearGradient id="cmTelon" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#7A1424" /><stop offset="0.5" stopColor="#E0483E" /><stop offset="1" stopColor="#7A1424" /></linearGradient>
    <Vol id="cmVEnz" b={14} s="#0E4A48" so={0.5} lo={0.55} e={0.6} ex={30} />
    <Vol id="cmVGota" b={14} s="#A8650A" so={0.45} lo={0.7} e={0.9} ex={40} />
    <Vol id="cmVPollo" b={12} s="#6A2A08" so={0.5} lo={0.4} e={0.45} ex={26} tex={['0.04', 3]} />
    <Vol id="cmVBlanco" b={12} s="#8A6A40" so={0.4} lo={0.6} e={0.5} ex={34} />
    <Vol id="cmVMueble" b={8} s="#3A1008" so={0.5} lo={0.45} e={0.4} ex={30} />
    <Vol id="cmVPiel" b={10} s="#8A4A2A" so={0.45} lo={0.45} e={0.3} ex={24} />
  </defs>
);
const Defs2: React.FC = () => <><LuzDefs /><CmDefs /></>;

// ───────────────────────── piezas ─────────────────────────
const Moneda: React.FC<{x: number; y: number; s?: number; r?: number; o?: number}> = ({x, y, s = 1, r = 0, o = 1}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} opacity={o}>
    <circle r={46} fill="#9A600A" />
    <circle r={41} cy={-3} fill="url(#cmOro)" />
    <circle r={30} cy={-3} fill="none" stroke="#C98A12" strokeWidth={4} />
    <Txt x={0} y={5} s={22} c="#8A5206">kcal</Txt>
    <path d="M-26 -24 Q-12 -38 10 -38" stroke="#FFFBE0" strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.85} />
  </g>
);
const arco = (a: P, b: P, k: number, alto = 200): P => ({x: lerp(a.x, b.x, k), y: lerp(a.y, b.y, k) - Math.sin(k * Math.PI) * alto});
// Moneda que salta de a a b entre t0 y t0+dur
const Vuela: React.FC<{t: number; t0: number; dur?: number; a: P; b: P; alto?: number; s?: number}> = ({t, t0, dur = 0.4, a, b, alto = 200, s = 1}) => {
  const k = prog(t, t0, t0 + dur);
  if (k <= 0 || k >= 1) return null;
  const p = arco(a, b, ease(k), alto);
  return <Moneda x={p.x} y={p.y} s={s} r={k * 300} />;
};
// Monedas que caen en una bandeja en los instantes dados y se quedan
const Caen: React.FC<{t: number; ts: number[]; x: number; y: number; s?: number; ancho?: number; alto?: number}> = ({t, ts, x, y, s = 1, ancho = 220, alto = 420}) => (
  <g>
    {ts.map((t0, i) => {
      const k = prog(t, t0, t0 + 0.2);
      if (k <= 0) return null;
      const px = x + ((i % 5) - 2) * ancho / 4.5 + (rnd(i, 7) - 0.5) * 14, py = y - Math.floor(i / 5) * 30 * s;
      const hop = golpe(t, t0 + 0.2, 0.18) * 18 * s;
      return <Moneda key={i} x={px} y={lerp(py - alto, py, easeIn(k)) - hop} s={s} r={(rnd(i, 3) - 0.5) * 30} />;
    })}
  </g>
);

type Util = 'caja' | 'tijeras' | 'lupa' | 'abaco' | 'regla' | 'nada';
const UtilDib: React.FC<{u: Util; t: number}> = ({u, t}) => {
  if (u === 'caja') return (<g transform="translate(30 -34)"><rect x={-46} y={-20} width={92} height={58} rx={10} fill="url(#cmCaja)" /><rect x={-32} y={-54} width={64} height={36} rx={6} fill={TI} /><rect x={-26} y={-48} width={52} height={24} rx={4} fill="#9FF0C8" /><rect x={-38} y={24} width={76} height={14} rx={4} fill="#FFD44A" /><rect x={-30} y={-6} width={60} height={8} rx={3} fill="#FFF3E6" opacity={0.8} /></g>);
  if (u === 'tijeras') { const a = Math.abs(Math.sin(t * 14)) * 22; return (<g transform="translate(26 -10)"><g transform={`rotate(${-a})`}><path d="M0 0 L96 -8 L98 5 Z" fill="#E4ECF0" stroke="#6A7A82" strokeWidth={3} /></g><g transform={`rotate(${a})`}><path d="M0 0 L96 8 L98 -5 Z" fill="#C9D4DA" stroke="#6A7A82" strokeWidth={3} /></g><circle cx={-16} cy={-14} r={14} fill="none" stroke="#FF6B4A" strokeWidth={7} /><circle cx={-16} cy={14} r={14} fill="none" stroke="#FF6B4A" strokeWidth={7} /><circle r={5} fill="#6A7A82" /></g>); }
  if (u === 'lupa') return (<g transform="translate(10 -10)"><line x1={0} y1={0} x2={34} y2={-40} stroke="#7A4A20" strokeWidth={14} strokeLinecap="round" /><circle cx={62} cy={-74} r={46} fill="#CFF4FF" opacity={0.4} /><circle cx={62} cy={-74} r={46} fill="none" stroke="#E8C05A" strokeWidth={10} /><path d="M38 -96 Q50 -110 68 -108" stroke="#fff" strokeWidth={6} fill="none" strokeLinecap="round" /></g>);
  if (u === 'abaco') return (<g transform="translate(34 -44)"><rect x={-54} y={-50} width={108} height={96} rx={8} fill="#FFF3E0" opacity={0.25} stroke="#8A5A2A" strokeWidth={8} />{[0, 1, 2].map((f) => <g key={f}><line x1={-50} y1={-24 + f * 28} x2={50} y2={-24 + f * 28} stroke="#8A5A2A" strokeWidth={3} />{[0, 1, 2].map((b) => <circle key={b} cx={-36 + b * 17 + (b === 2 ? Math.max(0, Math.sin(t * 6 + f)) * 40 : 0)} cy={-24 + f * 28} r={8} fill={['#FF6B4A', '#3FB8AE', '#FFD44A'][f]} />)}</g>)}</g>);
  if (u === 'regla') return (<g transform="rotate(-72)"><rect x={-10} y={-15} width={220} height={30} rx={4} fill="#FFD44A" stroke="#B88A10" strokeWidth={3} />{Array.from({length: 10}, (_, i) => <line key={i} x1={10 + i * 20} y1={-15} x2={10 + i * 20} y2={i % 2 ? -5 : 3} stroke="#8A6A10" strokeWidth={3} />)}</g>);
  return null;
};

// Enzi: el enzima cobrador (bolita turquesa con visera). alza: sube la mano derecha · tapa: se tapa la boca con la izquierda
const Enzi: React.FC<{x: number; y: number; s?: number; t: number; r?: number; boca?: Boca; mx?: number; my?: number; alza?: number; tapa?: number; util?: Util; casco?: boolean; salta?: number; sudor?: number}> = ({x, y, s = 1, t, r = 0, boca = 'feliz', mx = 0, my = 0, alza = 0, tapa = 0, util = 'caja', casco = false, salta = 0, sudor = 0}) => {
  const bob = Math.abs(Math.sin(t * 6 + x * 0.013)) * 5 + salta * 70;
  const hR: P = {x: 120, y: lerp(30, -122, alza) + Math.sin(t * 7 + x) * 4};
  const hL: P = {x: lerp(-120, -20, tapa), y: lerp(38, 46, tapa)};
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
      <ellipse cx={0} cy={114} rx={84} ry={14} fill="#000" opacity={0.22 * (1 - salta * 0.5)} />
      <g transform={`translate(0 ${-bob})`}>
        <ellipse cx={-40} cy={102} rx={30} ry={15} fill="#145753" />
        <ellipse cx={40} cy={102} rx={30} ry={15} fill="#145753" />
        <line x1={90} y1={12} x2={hR.x} y2={hR.y} stroke="#14605A" strokeWidth={15} strokeLinecap="round" />
        <g filter="url(#cmVEnz)"><circle r={100} fill="url(#gCal)" /></g>
        {casco ? <g><path d="M-96 -38 C-96 -140 96 -140 96 -38 Z" fill="#FFC93C" /><rect x={-110} y={-48} width={220} height={18} rx={9} fill="#E8A21A" /><rect x={-10} y={-130} width={20} height={74} rx={8} fill="#FFE08A" /></g>
          : <g><path d="M-90 -46 C-90 -134 90 -134 90 -46 Z" fill="#FF6B4A" /><path d="M-30 -52 L152 -56 Q168 -42 148 -32 L-30 -36 Z" fill="#D9442A" /><circle cx={0} cy={-126} r={10} fill="#FFB199" /><path d="M-60 -98 Q-30 -120 10 -118" stroke="#FFC2B0" strokeWidth={8} fill="none" strokeLinecap="round" opacity={0.7} /></g>}
        <Cara t={t + x * 0.01} x={0} y={6} s={0.5} sep={62} mx={mx} my={my} boca={boca} />
        {sudor > 0 ? [0, 1].map((i) => { const q = (t * 1.5 + i * 0.5) % 1; return <path key={i} d="M0 -14 C8 -2 10 6 0 10 C-10 6 -8 -2 0 -14 Z" transform={`translate(${-96 + i * 192} ${-40 + q * 50}) scale(1.6)`} fill="#BFF4FF" opacity={sudor * (1 - q)} />; }) : null}
        <line x1={-90} y1={16} x2={hL.x} y2={hL.y} stroke="#14605A" strokeWidth={15} strokeLinecap="round" />
        <circle cx={hL.x} cy={hL.y} r={18} fill="#9FE3D6" stroke="#14605A" strokeWidth={4} />
        <g transform={`translate(${hR.x} ${hR.y})`}><UtilDib u={util} t={t} /></g>
        <circle cx={hR.x} cy={hR.y} r={18} fill="#9FE3D6" stroke="#14605A" strokeWidth={4} />
      </g>
    </g>
  );
};

const Mochila: React.FC = () => <g><rect x={62} y={-120} width={110} height={160} rx={34} fill="#6A4A8A" /><rect x={76} y={-34} width={84} height={46} rx={14} fill="#523672" /><path d="M86 -112 Q118 -136 150 -112" stroke="#523672" strokeWidth={10} fill="none" /></g>;
const Corona: React.FC<{k: number; y: number}> = ({k, y}) => k > 0 ? (
  <g transform={`translate(0 ${y - (1 - easeOut(k)) * 300}) rotate(${(1 - k) * 30})`}>
    <path d="M-70 30 L-80 -40 L-40 -6 L0 -56 L40 -6 L80 -40 L70 30 Z" fill="url(#cmOro)" stroke="#A86A0A" strokeWidth={6} strokeLinejoin="round" />
    {[-40, 0, 40].map((xx, i) => <circle key={i} cx={xx} cy={12} r={9} fill={['#FF6B4A', '#3FB8AE', '#FF6B4A'][i]} />)}
  </g>
) : null;

const GOTA = 'M0 -175 C34 -118 112 -46 112 32 C112 102 62 142 0 142 C-62 142 -112 102 -112 32 C-112 -46 -34 -118 0 -175 Z';
const Gota: React.FC<{x: number; y: number; s?: number; t: number; r?: number; boca?: Boca; mx?: number; my?: number; toalla?: boolean; estira?: number}> = ({x, y, s = 1, t, r = 0, boca = 'feliz', mx = 0, my = 0, toalla = false, estira = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${r + Math.sin(t * 2.2 + x * 0.01) * 3}) scale(${s * (1 + estira * 0.07)} ${s * (1 - estira * 0.05)})`}>
    <ellipse cy={146} rx={98} ry={16} fill="#5A3000" opacity={0.25} />
    <g filter="url(#cmVGota)"><path d={GOTA} fill="url(#gGrasaF)" /></g>
    <path d="M-62 -6 Q-72 -66 -24 -120" stroke="#FFFBE6" strokeWidth={14} fill="none" strokeLinecap="round" opacity={0.75} />
    <ellipse cx={-66} cy={72} rx={10} ry={18} fill="#FFFBE6" opacity={0.55} />
    <Cara t={t + 0.7} x={0} y={22} s={0.55} sep={56} mx={mx} my={my} boca={boca} />
    {toalla ? <g><path d="M38 -104 Q92 -62 108 30 L82 42 Q66 -40 18 -88 Z" fill="#3FB8AE" /><path d="M50 -88 Q88 -52 98 12" stroke="#fff" strokeWidth={6} fill="none" strokeDasharray="12 10" /></g> : null}
  </g>
);

const Grano: React.FC<{x: number; y: number; s?: number; t: number; r?: number; boca?: Boca; mx?: number; my?: number}> = ({x, y, s = 1, t, r = 0, boca = 'feliz', mx = 0, my = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${r + Math.sin(t * 2.6 + x * 0.02) * 3}) scale(${s})`}>
    <ellipse cy={152} rx={72} ry={12} fill="#000" opacity={0.2} />
    <g filter="url(#cmVBlanco)"><path d="M0 -150 C62 -150 80 -60 78 10 C76 90 52 150 0 150 C-52 150 -76 90 -78 10 C-80 -60 -62 -150 0 -150 Z" fill="url(#cmArroz)" /></g>
    <path d="M-34 -116 Q-52 -40 -46 40" stroke="#fff" strokeWidth={10} fill="none" strokeLinecap="round" opacity={0.85} />
    <path d="M8 -148 Q16 -136 12 -124" stroke="#D2C29A" strokeWidth={7} fill="none" strokeLinecap="round" />
    <Cara t={t + 1.3} x={0} y={-6} s={0.42} sep={50} mx={mx} my={my} boca={boca} />
  </g>
);

const PAN = 'M-128 -40 C-176 -120 -110 -190 -40 -178 C-10 -200 10 -200 40 -178 C110 -190 176 -120 128 -40 L118 140 Q0 156 -118 140 Z';
const Pan: React.FC<{x: number; y: number; s?: number; t: number; r?: number; boca?: Boca; mx?: number; my?: number}> = ({x, y, s = 1, t, r = 0, boca = 'feliz', mx = 0, my = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${r + Math.sin(t * 2 + 1) * 3}) scale(${s})`}>
    <ellipse cy={146} rx={120} ry={14} fill="#000" opacity={0.2} />
    <g filter="url(#vMiga)"><path d={PAN} fill="#B8682A" /><path d={PAN} fill="url(#cmMiga)" transform="translate(0 10) scale(0.84)" /></g>
    {[[-60, 80], [50, 60], [-20, -90], [70, -60], [-80, -40]].map(([a, b], i) => <ellipse key={i} cx={a} cy={b} rx={7} ry={5} fill="#D6A860" />)}
    <Cara t={t + 0.4} x={0} y={0} s={0.5} sep={54} mx={mx} my={my} boca={boca} />
  </g>
);

const MUSLO = 'M0 -172 C96 -172 134 -74 116 6 C102 66 56 98 30 118 L-30 118 C-56 98 -102 66 -116 6 C-134 -74 -96 -172 0 -172 Z';
const Pollo: React.FC<{x: number; y: number; s?: number; t: number; r?: number; boca?: Boca; mx?: number; my?: number; mochila?: boolean; corona?: number}> = ({x, y, s = 1, t, r = 0, boca = 'feliz', mx = 0, my = 0, mochila = false, corona = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${r + Math.sin(t * 2.4 + x * 0.01) * 2.5}) scale(${s})`}>
    <ellipse cy={238} rx={92} ry={14} fill="#000" opacity={0.22} />
    {mochila ? <Mochila /> : null}
    <rect x={-20} y={96} width={40} height={116} rx={14} fill="#F4ECDA" />
    <circle cx={-22} cy={214} r={24} fill="#F4ECDA" /><circle cx={22} cy={214} r={24} fill="#F4ECDA" />
    <path d="M-12 110 L-12 200" stroke="#fff" strokeWidth={6} opacity={0.7} strokeLinecap="round" />
    <g filter="url(#cmVPollo)"><path d={MUSLO} fill="url(#cmPollo)" /></g>
    <path d="M-80 20 Q-60 60 -20 80 M70 -110 Q96 -80 100 -40 M-90 -80 Q-96 -40 -86 -10" stroke="#8E4616" strokeWidth={6} fill="none" opacity={0.45} strokeLinecap="round" />
    <path d="M-70 -122 Q-40 -154 4 -152" stroke="#FFE6BA" strokeWidth={12} fill="none" opacity={0.6} strokeLinecap="round" />
    <Cara t={t + 0.2} x={0} y={-46} s={0.55} sep={52} mx={mx} my={my} boca={boca} />
    {mochila ? <path d="M78 -112 Q58 -30 80 40" stroke="#523672" strokeWidth={16} fill="none" strokeLinecap="round" /> : null}
    <Corona k={corona} y={-200} />
  </g>
);

const HUE = 'M0 -150 C66 -150 106 -48 106 26 C106 98 60 140 0 140 C-60 140 -106 98 -106 26 C-106 -48 -66 -150 0 -150 Z';
const Huevo: React.FC<{x: number; y: number; s?: number; t: number; r?: number; boca?: Boca; mx?: number; my?: number; mochila?: boolean}> = ({x, y, s = 1, t, r = 0, boca = 'feliz', mx = 0, my = 0, mochila = false}) => (
  <g transform={`translate(${x} ${y}) rotate(${r + Math.sin(t * 2.1 + 2) * 3}) scale(${s})`}>
    <ellipse cy={142} rx={92} ry={14} fill="#000" opacity={0.22} />
    {mochila ? <Mochila /> : null}
    <g filter="url(#cmVBlanco)"><path d={HUE} fill="url(#cmHuevo)" /></g>
    <path d="M-56 -70 Q-34 -122 8 -128" stroke="#fff" strokeWidth={12} fill="none" opacity={0.8} strokeLinecap="round" />
    {[[40, 90], [-50, 100], [70, 30]].map(([a, b], i) => <circle key={i} cx={a} cy={b} r={4} fill="#C99A6A" opacity={0.6} />)}
    <Cara t={t + 1.1} x={0} y={8} s={0.5} sep={52} mx={mx} my={my} boca={boca} />
    {mochila ? <path d="M72 -96 Q56 -20 78 40" stroke="#523672" strokeWidth={16} fill="none" strokeLinecap="round" /> : null}
  </g>
);

const Yogur: React.FC<{x: number; y: number; s?: number; t: number; r?: number; boca?: Boca; mx?: number; my?: number; mochila?: boolean}> = ({x, y, s = 1, t, r = 0, boca = 'feliz', mx = 0, my = 0, mochila = false}) => (
  <g transform={`translate(${x} ${y}) rotate(${r + Math.sin(t * 2.3 + 3) * 3}) scale(${s})`}>
    <ellipse cy={140} rx={100} ry={14} fill="#000" opacity={0.22} />
    {mochila ? <Mochila /> : null}
    <g filter="url(#cmVBlanco)"><path d="M-104 -110 L104 -110 L84 132 Q0 148 -84 132 Z" fill="url(#cmYog)" /></g>
    <path d="M-97 -28 L97 -28 L90 54 L-90 54 Z" fill="#2E7FD0" />
    <path d="M-97 -28 L97 -28 L96 -16 L-96 -16 Z" fill="#7FB8F0" />
    <Txt x={0} y={30} s={40} c="#fff">GRIEGO</Txt>
    <ellipse cy={-112} rx={110} ry={22} fill="#D8DEE4" />
    <path d="M56 -124 Q120 -172 146 -132 L98 -106 Z" fill="#EEF2F5" />
    <path d="M-84 -96 L-70 120" stroke="#fff" strokeWidth={10} opacity={0.7} strokeLinecap="round" />
    <Cara t={t + 1.7} x={0} y={-72} s={0.42} sep={50} mx={mx} my={my} boca={boca} />
  </g>
);

// Caja registradora grande. abre: el cajón sale · pant: lo que marca la pantalla
const Caja: React.FC<{x: number; y: number; s?: number; abre?: number; pant?: string; bote?: number}> = ({x, y, s = 1, abre = 0, pant = '', bote = 0}) => (
  <g transform={`translate(${x} ${y - bote * 24}) scale(${s})`}>
    <Sombra x={0} y={156} rx={260} />
    <g transform={`translate(0 ${abre * 48}) scale(${1 + abre * 0.08})`}>
      <rect x={-196} y={94} width={392} height={60} rx={10} fill="#B8382A" />
      <rect x={-176} y={104} width={352} height={20} rx={6} fill="#6A160E" />
      {abre > 0.3 ? [0, 1, 2, 3].map((i) => <circle key={i} cx={-120 + i * 80} cy={108} r={18} fill="url(#cmOro)" />) : null}
      <rect x={-30} y={132} width={60} height={10} rx={5} fill="#FFD44A" />
    </g>
    <g filter="url(#cmVMueble)">
      <path d="M-216 130 L-182 -40 L182 -40 L216 130 Z" fill="url(#cmCaja)" />
      <rect x={-112} y={-196} width={224} height={160} rx={18} fill="#C2412E" />
    </g>
    <rect x={-92} y={-178} width={184} height={96} rx={12} fill="#14231F" />
    <rect x={-82} y={-168} width={164} height={76} rx={8} fill="#7CF0C0" />
    <Txt x={0} y={-114} s={46} c="#0B3A2A">{pant}</Txt>
    {Array.from({length: 15}, (_, i) => { const f = Math.floor(i / 5), col = i % 5; return <rect key={i} x={-150 + col * 62 - (2 - f) * 6} y={-18 + f * 40} width={48} height={28} rx={7} fill={i === 14 ? '#FFD44A' : '#FFF3E6'} />; })}
    <path d="M198 20 Q244 -10 240 -62" stroke="#E8C05A" strokeWidth={12} fill="none" strokeLinecap="round" />
    <circle cx={240} cy={-68} r={17} fill="url(#cmOro)" />
  </g>
);

const Hucha: React.FC<{x: number; y: number; s?: number; t: number; traga?: number}> = ({x, y, s = 1, t, traga = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s * (1 + traga * 0.08)} ${s * (1 - traga * 0.05)})`}>
    <Sombra x={0} y={128} rx={160} />
    {[-80, -30, 40, 90].map((xx, i) => <rect key={i} x={xx - 20} y={60} width={40} height={66} rx={14} fill="#E0738E" />)}
    <path d="M-150 -10 q-40 -10 -36 -40 q4 -20 22 -10" stroke="#E0738E" strokeWidth={10} fill="none" strokeLinecap="round" />
    <g filter="url(#vBola)"><ellipse rx={154} ry={112} fill="url(#cmCerdo)" /></g>
    <path d="M40 -96 L70 -150 L96 -84 Z" fill="#F28FA8" />
    <ellipse cx={150} cy={16} rx={36} ry={44} fill="#FF95AE" />
    <ellipse cx={142} cy={4} rx={8} ry={12} fill="#B8405E" /><ellipse cx={162} cy={26} rx={8} ry={12} fill="#B8405E" />
    <circle cx={86} cy={-30} r={12} fill={TI} /><circle cx={82} cy={-34} r={4} fill="#fff" />
    <rect x={-50} y={-116} width={100} height={16} rx={8} fill="#7A2840" />
    <path d="M-110 -50 Q-80 -90 -30 -96" stroke="#fff" strokeWidth={12} fill="none" opacity={0.5} strokeLinecap="round" />
    {traga > 0 ? <circle cx={0} cy={-150} r={50 + (1 - traga) * 60} fill="none" stroke="#FFD44A" strokeWidth={8} opacity={traga} /> : null}
  </g>
);

const Plato: React.FC<{x: number; y: number; rx: number; ry: number; children?: React.ReactNode}> = ({x, y, rx, ry, children}) => (
  <g transform={`translate(${x} ${y})`}>
    <ellipse cy={ry * 0.22} rx={rx * 1.03} ry={ry * 1.02} fill="#2A1200" opacity={0.2} />
    <ellipse rx={rx} ry={ry} fill="#F7F4EC" />
    <ellipse rx={rx * 0.74} ry={ry * 0.74} fill="#E9E2D2" />
    <path d={`M${-rx * 0.9} ${-ry * 0.2} A${rx} ${ry} 0 0 1 ${-rx * 0.2} ${-ry * 0.96}`} stroke="#fff" strokeWidth={8} fill="none" strokeLinecap="round" opacity={0.9} />
    {children}
  </g>
);

// 100 calorías: cuadrícula de 10×10 moneditas. k: aparición · quita: cuántas se han ido (de arriba abajo)
const Cien: React.FC<{x: number; y: number; s?: number; k?: number; quita?: number; o?: number}> = ({x, y, s = 1, k = 1, quita = 0, o = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <rect x={-216} y={-216} width={432} height={432} rx={34} fill="#3A1A08" opacity={0.35} />
    {Array.from({length: 100}, (_, i) => {
      const f = Math.floor(i / 10), col = i % 10, ap = clamp(k * 2 - f * 0.1);
      if (ap <= 0) return null;
      if (i < quita) return <circle key={i} cx={(col - 4.5) * 40} cy={(f - 4.5) * 40} r={13} fill="none" stroke="#FFD44A" strokeWidth={3} strokeDasharray="5 5" opacity={0.6} />;
      return <circle key={i} cx={(col - 4.5) * 40} cy={(f - 4.5) * 40} r={16 * back(ap)} fill="url(#cmOro)" />;
    })}
  </g>
);
const puntoCien = (i: number, x: number, y: number, s: number): P => ({x: x + ((i % 10) - 4.5) * 40 * s, y: y + (Math.floor(i / 10) - 4.5) * 40 * s});

// Pila de monedas vista de lado
const Pila: React.FC<{x: number; y: number; h: number; w?: number}> = ({x, y, h, w = 160}) => (
  <g>
    <ellipse cx={x} cy={y + 6} rx={w * 0.62} ry={w * 0.14} fill="#2A1200" opacity={0.3} />
    <rect x={x - w / 2} y={y - h} width={w} height={h} fill="url(#cmPila)" />
    {Array.from({length: Math.max(0, Math.floor(h / 18))}, (_, i) => <path key={i} d={`M${x - w / 2} ${y - i * 18} q${w / 2} ${w * 0.1} ${w} 0`} stroke="#9A5E08" strokeWidth={3} fill="none" opacity={0.7} />)}
    <ellipse cx={x} cy={y - h} rx={w / 2} ry={w * 0.15} fill="#FFE58A" stroke="#C98A12" strokeWidth={4} />
    <ellipse cx={x} cy={y - h} rx={w * 0.3} ry={w * 0.08} fill="none" stroke="#E0A21A" strokeWidth={3} />
  </g>
);

// Ventanilla de cobro (arco con cristal, mostrador y cartel). children: lo que hay dentro, detrás del mostrador
const Ventanilla: React.FC<{x: number; y: number; s?: number; color: string; luz?: number; halo?: string; cartel?: string; cartelC?: string; children?: React.ReactNode; delante?: React.ReactNode}> = ({x, y, s = 1, color, luz = 0, halo = 'cmHalo', cartel, cartelC = '#FFF6DC', children, delante}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {luz > 0 ? <ellipse cx={0} cy={-40} rx={360} ry={400} fill={`url(#${halo})`} opacity={luz} /> : null}
    <g filter="url(#cmVMueble)"><path d="M-236 270 L-236 -150 Q-236 -340 0 -340 Q236 -340 236 -150 L236 270 Z" fill={color} /></g>
    <path d="M-176 120 L-176 -134 Q-176 -270 0 -270 Q176 -270 176 -134 L176 120 Z" fill="#1C3038" />
    <path d="M-176 120 L-176 -134 Q-176 -270 0 -270 Q176 -270 176 -134 L176 120 Z" fill="#FFE9B0" opacity={0.12 + luz * 0.2} />
    {children}
    <path d="M-120 -230 L-40 -250 L-150 100 L-176 100 Z" fill="#fff" opacity={0.08} />
    <rect x={-268} y={108} width={536} height={52} rx={12} fill="#E8B878" />
    <rect x={-268} y={108} width={536} height={14} rx={7} fill="#FFE2B0" opacity={0.8} />
    <rect x={-236} y={160} width={472} height={110} fill="#000" opacity={0.18} />
    {[-150, 0, 150].map((xx) => <rect key={xx} x={xx - 50} y={180} width={100} height={70} rx={10} fill="#fff" opacity={0.08} />)}
    {delante}
    {cartel ? <g transform="translate(0 -386)"><rect x={-cartel.length * 15 - 40} y={-44} width={cartel.length * 30 + 80} height={88} rx={22} fill={cartelC} stroke={TI} strokeWidth={6} /><Txt x={0} y={17} s={50} c={TI}>{cartel}</Txt></g> : null}
  </g>
);

// Sábana con pies (para esconder quién es quién)
const Sabana: React.FC<{x: number; y: number; s?: number; t: number; pies: 'gota' | 'grano' | 'hueso'; tiembla?: number; vuela?: number}> = ({x, y, s = 1, t, pies, tiembla = 0, vuela = 0}) => {
  const w = Math.sin(t * 30) * 6 * tiembla;
  return (
    <g transform={`translate(${x + w} ${y}) scale(${s})`}>
      <ellipse cy={210} rx={110} ry={16} fill="#000" opacity={0.25} />
      {pies === 'gota' ? [-40, 40].map((xx) => <path key={xx} d={`M${xx} 160 C${xx + 20} 180 ${xx + 26} 200 ${xx} 210 C${xx - 26} 200 ${xx - 20} 180 ${xx} 160 Z`} fill="url(#gGrasaF)" />) : null}
      {pies === 'grano' ? [-40, 40].map((xx) => <ellipse key={xx} cx={xx} cy={194} rx={16} ry={22} fill="#F6F1E2" stroke="#CFC4A2" strokeWidth={3} />) : null}
      {pies === 'hueso' ? [-40, 40].map((xx) => <g key={xx}><rect x={xx - 9} y={160} width={18} height={40} rx={6} fill="#F4ECDA" /><circle cx={xx - 9} cy={204} r={11} fill="#F4ECDA" /><circle cx={xx + 9} cy={204} r={11} fill="#F4ECDA" /></g>) : null}
      <g transform={`translate(0 ${-vuela * 900}) rotate(${vuela * 40})`} opacity={1 - vuela * 0.6}>
        <path d={`M-120 180 C-130 40 -110 -160 0 -170 C110 -160 130 40 120 180 Q90 ${160 + Math.sin(t * 4) * 8} 60 182 Q30 160 0 184 Q-30 160 -60 182 Q-90 ${160 + Math.sin(t * 4 + 1) * 8} -120 180 Z`} fill="#F4EEE4" />
        <path d="M-60 -120 Q-80 0 -70 160 M40 -140 Q70 0 60 170" stroke="#C9BFB0" strokeWidth={6} fill="none" opacity={0.6} />
        <ellipse cx={-34} cy={-70} rx={16} ry={20} fill="#2A1A14" /><ellipse cx={34} cy={-70} rx={16} ry={20} fill="#2A1A14" />
        <circle cx={-30 + Math.sin(t * 3) * 4} cy={-74} r={6} fill="#fff" /><circle cx={38 + Math.sin(t * 3) * 4} cy={-74} r={6} fill="#fff" />
      </g>
    </g>
  );
};

// Persona (de cintura para arriba): exactamente dos brazos unidos a los hombros. mano: dónde va la mano derecha (coordenadas propias)
const Persona: React.FC<{x: number; y: number; s?: number; t: number; boca?: Boca; mx?: number; my?: number; cansa?: number; mano: P; manoIzq?: P; cabeza?: number; camisa?: string; item?: 'lapiz' | 'cuchara' | 'nada'}> = ({x, y, s = 1, t, boca = 'feliz', mx = 0, my = 0, cansa = 0, mano, manoIzq = {x: -60, y: -40}, cabeza = 0, camisa = '#3FB8AE', item = 'nada'}) => {
  const resp = Math.sin(t * 2) * 3;
  const brazo = (h: P, m: P, lado: number) => {
    const mid = {x: (h.x + m.x) / 2 + lado * 70, y: (h.y + m.y) / 2 + 50};
    return (
      <g>
        <path d={`M${h.x} ${h.y} Q${mid.x} ${mid.y} ${m.x} ${m.y}`} stroke={camisa} strokeWidth={74} fill="none" strokeLinecap="round" />
        <path d={`M${lerp(h.x, mid.x, 0.5)} ${lerp(h.y, mid.y, 0.5)} Q${mid.x} ${mid.y} ${m.x} ${m.y}`} stroke="#E6A77A" strokeWidth={50} fill="none" strokeLinecap="round" />
        <circle cx={m.x} cy={m.y} r={36} fill="#EDB088" />
      </g>
    );
  };
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <g filter="url(#cmVPiel)">
        <path d={`M-210 0 C-214 -190 -180 ${-300 + resp} 0 ${-304 + resp} C180 ${-300 + resp} 214 -190 210 0 Z`} fill={camisa} />
        <rect x={-46} y={-350 + resp} width={92} height={70} rx={20} fill="#D99A6C" />
        <path d={`M-60 ${-300 + resp} Q0 ${-250 + resp} 60 ${-300 + resp}`} stroke="#fff" strokeWidth={10} fill="none" opacity={0.35} />
      </g>
      {brazo({x: -158, y: -240 + resp}, manoIzq, -1)}
      <g transform={`translate(0 ${cansa * 26 + resp}) rotate(${cabeza} 0 -330)`}>
        <g filter="url(#cmVPiel)">
          <circle cx={-118} cy={-440} r={26} fill="#E6A77A" /><circle cx={118} cy={-440} r={26} fill="#E6A77A" />
          <circle cx={0} cy={-450} r={124} fill="#EDB088" />
          <path d="M-128 -470 C-140 -600 140 -610 128 -470 C110 -520 40 -540 -10 -520 C-60 -540 -110 -520 -128 -470 Z" fill="#4A2A1A" />
        </g>
        <Cara t={t + 2.1} x={0} y={-440} s={0.5} sep={56} mx={mx} my={my} boca={boca} />
        {cansa > 0.3 ? [-1, 1].map((d) => <g key={d}><path d={`M${d * 28 - 21} -440 A21 21 0 0 1 ${d * 28 + 21} -440 Z`} fill="#E3A47E" /><path d={`M${d * 28 - 18} -414 Q${d * 28} -404 ${d * 28 + 18} -414`} stroke="#8A5A8A" strokeWidth={5} fill="none" opacity={0.6} /></g>) : null}
      </g>
      {brazo({x: 158, y: -240 + resp}, mano, 1)}
      {item === 'lapiz' ? <g transform={`translate(${mano.x} ${mano.y}) rotate(-30)`}><rect x={-8} y={-110} width={16} height={110} rx={4} fill="#FFC93C" /><path d="M-8 0 L8 0 L0 22 Z" fill="#F2D2A0" /><rect x={-8} y={-118} width={16} height={14} rx={3} fill="#FF8FA8" /></g> : null}
      {item === 'cuchara' ? <g transform={`translate(${mano.x} ${mano.y}) rotate(-50)`}><rect x={-6} y={-20} width={12} height={110} rx={6} fill="#C9D4DA" /><ellipse cx={0} cy={-40} rx={22} ry={30} fill="#E4ECF0" /><ellipse cx={0} cy={-48} rx={16} ry={14} fill="#F4D27A" /></g> : null}
      <circle cx={mano.x} cy={mano.y} r={36} fill="#EDB088" />
    </g>
  );
};

const Grillo: React.FC<{x: number; y: number; s?: number; t: number}> = ({x, y, s = 1, t}) => (
  <g transform={`translate(${x} ${y - Math.abs(Math.sin(t * 9)) * 30}) scale(${s})`}>
    <path d="M-40 0 L-70 30 M0 0 L-10 34 M30 -4 L70 -60 L90 30" stroke="#2E6A1E" strokeWidth={7} fill="none" strokeLinecap="round" strokeLinejoin="round" />
    <ellipse rx={60} ry={24} fill="#5FA83A" /><ellipse cx={-10} cy={-6} rx={44} ry={12} fill="#8ED05A" />
    <circle cx={56} cy={-8} r={20} fill="#5FA83A" /><circle cx={62} cy={-14} r={6} fill={TI} />
    <path d="M66 -22 Q100 -80 140 -70 M60 -24 Q80 -90 120 -100" stroke="#2E6A1E" strokeWidth={4} fill="none" />
  </g>
);

const Botella: React.FC<{x: number; y: number; s?: number; r?: number}> = ({x, y, s = 1, r = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <Sombra x={0} y={150} rx={100} />
    <path d="M-30 -200 L30 -200 L30 -130 Q86 -100 86 -30 L86 130 Q86 150 66 150 L-66 150 Q-86 150 -86 130 L-86 -30 Q-86 -100 -30 -130 Z" fill="#D8F0E8" opacity={0.55} />
    <path d="M-80 -20 Q-80 -60 -40 -80 L40 -80 Q80 -60 80 -20 L80 130 Q80 144 66 144 L-66 144 Q-80 144 -80 130 Z" fill="url(#cmAceite)" />
    <rect x={-34} y={-236} width={68} height={42} rx={10} fill="#3F7A3A" />
    <rect x={-80} y={10} width={160} height={84} rx={10} fill="#FFF6DC" />
    <path d="M-50 52 Q0 20 50 52" stroke="#4C8A3A" strokeWidth={10} fill="none" />
    <ellipse cx={-20} cy={44} rx={14} ry={22} fill="#7AB04A" transform="rotate(-30 -20 44)" />
    <path d="M-62 -60 L-62 120" stroke="#fff" strokeWidth={12} opacity={0.5} strokeLinecap="round" />
  </g>
);

const Estomago: React.FC<{x: number; y: number; s?: number; t: number; boca?: Boca}> = ({x, y, s = 1, t, boca = 'feliz'}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-30 -170 Q-20 -120 -40 -90" stroke="#E07A6A" strokeWidth={40} fill="none" strokeLinecap="round" />
    <g filter="url(#vBola)"><path d="M-60 -110 C-150 -100 -170 40 -110 110 C-40 190 120 170 150 70 C170 0 130 -40 70 -30 C20 -24 10 -90 -60 -110 Z" fill="url(#cmEstom)" /></g>
    <path d="M140 70 Q170 110 200 110" stroke="#E07A6A" strokeWidth={34} fill="none" strokeLinecap="round" />
    <Cara t={t} x={0} y={30} s={0.5} sep={56} boca={boca} />
  </g>
);

const Calcu: React.FC<{x: number; y: number; s?: number; r?: number; pant?: string}> = ({x, y, s = 1, r = 0, pant = '0'}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <g filter="url(#cmVMueble)"><rect x={-90} y={-130} width={180} height={260} rx={22} fill="#3A4A52" /></g>
    <rect x={-70} y={-110} width={140} height={60} rx={8} fill="#BFE8C8" />
    <Txt x={60} y={-64} s={40} c="#1A3A2A" a="end">{pant}</Txt>
    {Array.from({length: 12}, (_, i) => <rect key={i} x={-70 + (i % 3) * 50} y={-34 + Math.floor(i / 3) * 40} width={40} height={30} rx={7} fill={i % 3 === 2 ? '#FF8A5A' : '#E8EEF0'} />)}
  </g>
);

const Libreta: React.FC<{x: number; y: number; s?: number; r?: number; cierra?: number; lineas?: number}> = ({x, y, s = 1, r = 0, cierra = 0, lineas = 0}) => {
  const NUM = ['165 kcal', '31 g', '72 kcal', '6,3 g', '205 kcal', '100 g', '17 g'];
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
      <ellipse cy={110} rx={240} ry={22} fill="#000" opacity={0.25} />
      <path d="M-230 -100 L0 -90 L0 110 L-230 100 Z" fill="#FFFDF2" />
      <path d="M0 -90 L230 -100 L230 100 L0 110 Z" fill="#F6F1E0" />
      {Array.from({length: 6}, (_, i) => <path key={i} d={`M-210 ${-60 + i * 28} L-20 ${-54 + i * 28} M20 ${-54 + i * 28} L210 ${-60 + i * 28}`} stroke="#B8D4E8" strokeWidth={3} />)}
      {NUM.slice(0, Math.min(NUM.length, Math.floor(lineas))).map((n, i) => <Txt key={i} x={i < 4 ? -120 : 115} y={-48 + (i % 4) * 40} s={30} c="#3A3A9A" w={700}>{n}</Txt>)}
      {lineas > 3 ? <path d="M-200 -40 L-40 40 M-190 30 L-50 -50" stroke="#D04040" strokeWidth={5} opacity={0.7} /> : null}
      {cierra > 0 ? <g transform={`scale(${1 - cierra * 2} 1)`}><path d="M0 -94 L230 -104 L230 104 L0 112 Z" fill="#FF6B4A" /><path d="M20 -80 L210 -88" stroke="#fff" strokeWidth={6} opacity={0.4} /></g> : null}
      <path d="M0 -92 L0 112" stroke="#C9BFA6" strokeWidth={4} />
    </g>
  );
};

const Bascula: React.FC<{x: number; y: number; s?: number; t: number}> = ({x, y, s = 1, t}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <Sombra x={0} y={60} rx={170} />
    <g filter="url(#cmVMueble)"><path d="M-150 60 L-130 -20 L130 -20 L150 60 Z" fill="#E8EEF0" /></g>
    <rect x={-60} y={4} width={120} height={40} rx={8} fill="#14231F" />
    <Txt x={0} y={36} s={30} c="#7CF0C0">{`${Math.min(100, Math.floor(prog(t, 0, 0.6) * 100))} g`}</Txt>
    <ellipse cx={0} cy={-24} rx={150} ry={22} fill="#C9D4DA" />
    <g transform="translate(0 -50)"><path d="M-80 0 C-90 -60 60 -80 90 -20 C100 10 -60 20 -80 0 Z" fill="url(#cmCarne)" /><path d="M-60 -10 Q0 -40 70 -24 M-50 -2 Q10 -26 76 -10" stroke="#D9A088" strokeWidth={4} fill="none" /></g>
  </g>
);

const Reloj: React.FC<{x: number; y: number; s?: number; t: number; hora?: number}> = ({x, y, s = 1, t, hora = 10}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <circle r={90} fill="#FFF6E0" stroke="#8A5A2A" strokeWidth={12} />
    {Array.from({length: 12}, (_, i) => { const a = (i / 12) * Math.PI * 2; return <circle key={i} cx={Math.sin(a) * 68} cy={-Math.cos(a) * 68} r={5} fill="#8A5A2A" />; })}
    <line x1={0} y1={0} x2={Math.sin((hora / 12) * Math.PI * 2) * 40} y2={-Math.cos((hora / 12) * Math.PI * 2) * 40} stroke={TI} strokeWidth={10} strokeLinecap="round" />
    <line x1={0} y1={0} x2={Math.sin(t * 4) * 62} y2={-Math.cos(t * 4) * 62} stroke="#D04030" strokeWidth={5} strokeLinecap="round" />
    <circle r={8} fill={TI} />
  </g>
);

const Luna: React.FC<{x: number; y: number; r: number; o?: number}> = ({x, y, r, o = 1}) => (
  <g opacity={o}><circle cx={x} cy={y} r={r * 2.2} fill="url(#cmHalo)" opacity={0.3} /><circle cx={x} cy={y} r={r} fill="#FFF2C4" /><circle cx={x + r * 0.45} cy={y - r * 0.2} r={r * 0.9} fill="#1C2656" /></g>
);

// ───────────────────────── fondos ─────────────────────────
// Cocina con azulejo verde agua, ventana con luz y mesa de madera. noche 0→1
const Cocina: React.FC<{t: number; noche?: number; mesa?: number}> = ({t, noche = 0, mesa = 1180}) => (
  <g>
    <rect x={-400} y={-400} width={1880} height={2800} fill="url(#cmPared)" />
    <path d={Array.from({length: 14}, (_, i) => `M-400 ${i * 110} H1480`).join(' ') + ' ' + Array.from({length: 16}, (_, i) => `M${-200 + i * 110} 0 V${mesa}`).join(' ')} stroke="#CFEFE6" strokeWidth={6} opacity={0.35} />
    {Array.from({length: 22}, (_, i) => <rect key={i} x={-190 + (i % 11) * 110 + 14} y={(Math.floor(i / 11) * 5 + 2 + (i % 3)) * 110 + 14} width={34} height={12} rx={6} fill="#fff" opacity={0.18} />)}
    <g>
      <rect x={590} y={440} width={400} height={480} rx={20} fill="#F4E8D0" />
      <rect x={614} y={464} width={352} height={432} rx={10} fill={noche > 0.5 ? 'url(#cmNoche)' : 'url(#cmCielo)'} />
      {noche > 0.5 ? <Luna x={860} y={560} r={46} /> : <g><circle cx={850} cy={580} r={70} fill="#FFF4C0" opacity={0.9} /><circle cx={850} cy={580} r={130} fill="url(#cmHalo)" /></g>}
      {noche > 0.5 ? null : [0, 1].map((i) => <ellipse key={i} cx={((680 + i * 170 + t * 14) % 420) + 600} cy={680 + i * 60} rx={70} ry={22} fill="#fff" opacity={0.7} />)}
      <rect x={782} y={464} width={16} height={432} fill="#F4E8D0" /><rect x={614} y={672} width={352} height={16} fill="#F4E8D0" />
      <rect x={570} y={906} width={440} height={30} rx={8} fill="#E2CFA8" />
      <g transform={`translate(660 900) rotate(${Math.sin(t * 1.3) * 3})`}><rect x={-34} y={-50} width={68} height={56} rx={10} fill="#D9694A" />{[-30, 0, 30].map((a, i) => <ellipse key={i} cx={a * 0.8} cy={-80} rx={18} ry={44} fill={i % 2 ? '#5FA83A' : '#3E8A2E'} transform={`rotate(${a} ${a * 0.8} -50)`} />)}</g>
    </g>
    {noche < 0.5 ? <g>
      <path d="M614 464 L966 464 L520 1500 L-200 1500 Z" fill="#FFF3C8" opacity={0.16} />
      {Array.from({length: 12}, (_, i) => <circle key={i} cx={lerp(700, 200, rnd(i, 21)) + Math.sin(t * 0.8 + i) * 20} cy={500 + ((rnd(i, 22) * 900 + t * 30) % 900)} r={3 + rnd(i, 23) * 4} fill="#FFF6D0" opacity={0.5} />)}
    </g> : <g>
      <rect x={-400} y={-400} width={1880} height={2800} fill="#060A28" opacity={0.5 * noche} />
      <line x1={300} y1={-100} x2={300} y2={500} stroke="#2A1A10" strokeWidth={6} />
      <circle cx={300} cy={560} r={300} fill="url(#cmHalo)" opacity={0.7} />
      <path d="M240 500 L360 500 L330 470 L270 470 Z" fill="#3A2A20" /><circle cx={300} cy={536} r={34} fill="#FFE9A0" />
    </g>}
    <rect x={-400} y={mesa} width={1880} height={1400} fill="url(#gMesa)" />
    <rect x={-400} y={mesa} width={1880} height={1400} fill="#fff" filter="url(#madera)" opacity={0.55} />
    <rect x={-400} y={mesa - 6} width={1880} height={22} fill="#FFE9C4" opacity={0.5} />
    {noche > 0 ? <rect x={-400} y={mesa} width={1880} height={1400} fill="#0A0A30" opacity={0.42 * noche} /> : null}
  </g>
);

// Dentro de la barriga: túnel coral con pliegues y burbujas de jugo
const Tubo: React.FC<{t: number; cx?: number; cy?: number}> = ({t, cx = 540, cy = 860}) => (
  <g>
    <rect x={-600} y={-600} width={2280} height={3200} fill="url(#cmTubo)" />
    {Array.from({length: 7}, (_, i) => { const k = ((i + (t * 0.25) % 1) / 7); return <ellipse key={i} cx={cx} cy={cy} rx={120 + k * 1200} ry={90 + k * 1000} fill="none" stroke="#FFB59A" strokeWidth={10 + k * 50} opacity={0.14 * (1 - k) + 0.04} />; })}
    <ellipse cx={cx} cy={cy} rx={140} ry={110} fill="#2A0614" opacity={0.6} />
    {Array.from({length: 6}, (_, i) => <path key={i} d={`M-200 ${1250 + i * 70} Q270 ${1210 + i * 70 + Math.sin(t * 1.5 + i) * 18} 540 ${1250 + i * 70} T1280 ${1250 + i * 70}`} stroke="#FF9E86" strokeWidth={10} fill="none" opacity={0.25} />)}
    <circle cx={150} cy={500} r={420} fill="url(#cmHalo)" opacity={0.35} />
    {Array.from({length: 14}, (_, i) => <circle key={i} cx={rnd(i, 51) * 1080 + Math.sin(t + i) * 20} cy={((rnd(i, 52) * 1300 - t * (30 + rnd(i, 53) * 40)) % 1300 + 1300) % 1300 + 450} r={8 + rnd(i, 54) * 18} fill="url(#cmBur)" />)}
  </g>
);

// Sala de ventanillas: pared turquesa con arcos, telón coral y suelo de baldosa
const Banco: React.FC<{t: number; tinte?: string; oscuro?: number}> = ({t, tinte, oscuro = 0}) => (
  <g>
    <rect x={-600} y={-600} width={2280} height={3200} fill="url(#cmBanco)" />
    {[-260, 180, 620, 1060].map((x, i) => <path key={i} d={`M${x} 1320 L${x} 560 Q${x} 380 ${x + 200} 380 Q${x + 400} 380 ${x + 400} 560 L${x + 400} 1320 Z`} fill="#1E8A86" opacity={0.35} />)}
    {[-60, 380, 820].map((x, i) => <rect key={i} x={x - 22} y={360} width={44} height={960} fill="#0B4A4C" opacity={0.6} />)}
    {tinte ? <rect x={-600} y={-600} width={2280} height={3200} fill={tinte} opacity={0.22} /> : null}
    <rect x={-600} y={1320} width={2280} height={1300} fill="url(#cmSuelo)" />
    {Array.from({length: 15}, (_, i) => <line key={i} x1={540 + (i - 7) * 70} y1={1320} x2={540 + (i - 7) * 420} y2={2200} stroke="#8E5530" strokeWidth={4} opacity={0.4} />)}
    {[0, 1, 2, 3, 4].map((i) => { const y = 1320 + Math.pow(i / 5, 1.6) * 600 + 30; return <line key={i} x1={-600} x2={1680} y1={y} y2={y} stroke="#8E5530" strokeWidth={4} opacity={0.35} />; })}
    <rect x={-600} y={1310} width={2280} height={20} fill="#FFE2B0" opacity={0.4} />
    {[-1, 1].map((l) => <path key={l} d={l < 0 ? `M-100 -100 L330 -100 Q${260 + Math.sin(t) * 10} 300 120 560 Q40 760 -100 820 Z` : `M1180 -100 L750 -100 Q${820 + Math.sin(t + 1) * 10} 300 960 560 Q1040 760 1180 820 Z`} fill="url(#cmTelon)" />)}
    {[-1, 1].map((l) => <path key={`p${l}`} d={l < 0 ? 'M60 -100 Q120 300 40 700 M180 -100 Q220 200 110 600' : 'M1020 -100 Q960 300 1040 700 M900 -100 Q860 200 970 600'} stroke="#5A0A18" strokeWidth={10} fill="none" opacity={0.5} />)}
    {[200, 540, 880].map((x, i) => <path key={i} d={`M${x - 30} 300 L${x + 30} 300 L${x + 200} 1320 L${x - 200} 1320 Z`} fill="#FFF3C8" opacity={0.05} />)}
    {Array.from({length: 12}, (_, i) => <circle key={i} cx={rnd(i, 61) * 1080 + Math.sin(t * 0.7 + i) * 16} cy={500 + ((rnd(i, 62) * 800 + t * 20) % 800)} r={3 + rnd(i, 63) * 4} fill="#FFF6D0" opacity={0.35} />)}
    {oscuro > 0 ? <rect x={-600} y={-600} width={2280} height={3200} fill="#04080C" opacity={oscuro} /> : null}
  </g>
);

// Pared del intestino de cerca: vellosidades como alfombra
const Intestino: React.FC<{t: number; ola?: number; traga?: number; tragaX?: number}> = ({t, ola = 0, traga = 0, tragaX = 700}) => (
  <g>
    <rect x={-600} y={-600} width={2280} height={3200} fill="url(#cmIntest)" />
    {Array.from({length: 18}, (_, i) => <circle key={i} cx={rnd(i, 71) * 1300 - 100} cy={500 + rnd(i, 72) * 700} r={40 + rnd(i, 73) * 50} fill="#FFC0C0" opacity={0.08} />)}
    <circle cx={200} cy={560} r={460} fill="url(#cmHalo)" opacity={0.25} />
    {Array.from({length: 13}, (_, i) => {
      const x = -60 + i * 100, w = Math.sin(i * 0.9 - t * 7) * 40 * ola, h = 300 + rnd(i, 74) * 80 + (Math.abs(x - tragaX) < 60 ? traga * 40 : 0);
      const top = 1580 - h + w * 0.6;
      return (
        <g key={i}>
          <path d={`M${x - 42} 1700 C${x - 46} ${top + 120} ${x - 40 + w} ${top} ${x + w} ${top} C${x + 40 + w} ${top} ${x + 46} ${top + 120} ${x + 42} 1700 Z`} fill="url(#cmVell)" />
          <path d={`M${x - 16 + w * 0.5} ${top + 40} Q${x - 22} ${top + 160} ${x - 20} 1600`} stroke="#FFE0E4" strokeWidth={8} fill="none" opacity={0.6} strokeLinecap="round" />
          <path d={`M${x + 6} 1680 Q${x + 4 + w * 0.5} ${top + 100} ${x + w} ${top + 30}`} stroke="#D02A4A" strokeWidth={5} fill="none" opacity={0.5} />
        </g>
      );
    })}
  </g>
);

// Salón de noche con lámpara cálida y sofá coral
const Salon: React.FC<{t: number}> = ({t}) => (
  <g>
    <rect x={-600} y={-600} width={2280} height={3200} fill="url(#cmSalon)" />
    <rect x={120} y={520} width={300} height={380} rx={14} fill="#F4E8D0" /><rect x={140} y={540} width={260} height={340} rx={8} fill="url(#cmNoche)" />
    <Luna x={330} y={620} r={36} />
    {Array.from({length: 8}, (_, i) => <rect key={i} x={160 + i * 30} y={760 - rnd(i, 81) * 90} width={24} height={200} fill="#0A1430" />)}
    {Array.from({length: 10}, (_, i) => <rect key={`w${i}`} x={166 + (i % 8) * 30} y={720 + Math.floor(i / 8) * 40} width={8} height={10} fill="#FFD27A" opacity={0.6} />)}
    <rect x={262} y={540} width={14} height={340} fill="#F4E8D0" />
    <circle cx={900} cy={660} r={420} fill="url(#cmHalo)" opacity={0.75} />
    <line x1={900} y1={760} x2={900} y2={1240} stroke="#2A1A10" strokeWidth={14} />
    <path d="M800 760 L1000 760 L950 620 L850 620 Z" fill="#FFE2A0" />
    <rect x={720} y={640} width={140} height={180} rx={10} fill="#C98A52" opacity={0.0} />
    <path d="M-100 1060 Q-100 980 0 980 L1080 980 Q1180 980 1180 1060 L1180 1700 L-100 1700 Z" fill="url(#cmSofa)" />
    <path d="M-100 1200 L1180 1200" stroke="#8E2A1E" strokeWidth={8} opacity={0.4} />
    {[60, 1020].map((x) => <rect key={x} x={x - 90} y={1120} width={180} height={300} rx={60} fill="#D9583E" />)}
    <path d="M60 1140 Q120 1100 200 1110 L240 1300 Q140 1320 70 1300 Z" fill="#3FB8AE" opacity={0.8} />
    {Array.from({length: 6}, (_, i) => <circle key={i} cx={700 + rnd(i, 91) * 400 + Math.sin(t + i) * 10} cy={560 + ((rnd(i, 92) * 400 + t * 16) % 400)} r={3 + rnd(i, 93) * 3} fill="#FFF0C0" opacity={0.5} />)}
  </g>
);

// Mesa de madera vista de frente con cocina turquesa desenfocada detrás
const MesaFrente: React.FC<{t: number; y0?: number}> = ({t, y0 = 1380}) => (
  <g>
    <rect x={-600} y={-600} width={2280} height={3200} fill="url(#cmBanco)" />
    <g filter="url(#b22)">
      <rect x={-100} y={700} width={1300} height={30} fill="#0A3A3A" opacity={0.6} />
      {[0, 1, 2, 3, 4].map((i) => <rect key={i} x={60 + i * 200} y={560 - (i % 2) * 40} width={110} height={140 + (i % 2) * 40} rx={24} fill={['#FF6B4A', '#F4E8D0', '#FFD44A', '#3FB8AE', '#FF9A7A'][i]} opacity={0.5} />)}
      <rect x={-100} y={1000} width={1300} height={30} fill="#0A3A3A" opacity={0.6} />
    </g>
    {Array.from({length: 9}, (_, i) => <circle key={i} cx={rnd(i, 101) * 1100 + Math.sin(t * 0.5 + i) * 14} cy={520 + rnd(i, 102) * 600} r={40 + rnd(i, 103) * 60} fill="url(#gBok)" opacity={0.25} />)}
    <circle cx={160} cy={520} r={500} fill="url(#cmHalo)" opacity={0.3} />
    <rect x={-600} y={y0} width={2280} height={1200} fill="url(#cmMesaF)" />
    <rect x={-600} y={y0} width={2280} height={1200} fill="#fff" filter="url(#madera)" opacity={0.45} />
    <rect x={-600} y={y0 - 4} width={2280} height={16} fill="#FFD9A0" opacity={0.6} />
  </g>
);

// Fondo del CTA: crema con manchas coral y turquesa y una trama de moneditas
const CtaFondo: React.FC<{t: number}> = ({t}) => (
  <g>
    <rect x={-600} y={-600} width={2280} height={3200} fill="url(#cmCrema)" />
    {Array.from({length: 40}, (_, i) => <circle key={i} cx={(i % 8) * 150 + 15 + (Math.floor(i / 8) % 2) * 75} cy={480 + Math.floor(i / 8) * 260 + ((t * 30) % 260)} r={22} fill="#FFD44A" opacity={0.18} />)}
    <path d={blob(260, 9, 3, 0.5, t)} transform="translate(80 1500)" fill="#FF8A6A" opacity={0.35} />
    <path d={blob(220, 9, 5, 0.5, t)} transform="translate(1020 640)" fill="#3FB8AE" opacity={0.3} />
    <path d={blob(160, 8, 7, 0.5, t)} transform="translate(1000 1560)" fill="#FFD44A" opacity={0.35} />
    <path d={blob(150, 8, 9, 0.5, t)} transform="translate(60 700)" fill="#3FB8AE" opacity={0.22} />
  </g>
);

// ───────────────────────── ayudas de escena ─────────────────────────
const Chispas: React.FC<{x: number; y: number; k: number; c?: string; r?: number; n?: number}> = ({x, y, k, c = '#FFE27A', r = 70, n = 8}) => k > 0 && k < 1 ? (
  <g transform={`translate(${x} ${y})`} opacity={1 - k}>
    {Array.from({length: n}, (_, i) => { const a = (i / n) * Math.PI * 2 + 0.3, r0 = r * (0.5 + k); return <line key={i} x1={Math.cos(a) * r0} y1={Math.sin(a) * r0} x2={Math.cos(a) * (r0 + 34)} y2={Math.sin(a) * (r0 + 34)} stroke={c} strokeWidth={9} strokeLinecap="round" />; })}
  </g>
) : null;
const Pastilla: React.FC<{x: number; y: number; texto: string; k: number; c?: string; tinta?: string; s?: number}> = ({x, y, texto, k, c = '#FFD44A', tinta = TI, s = 1}) => {
  if (k <= 0) return null;
  const w = texto.length * 27 + 70;
  return (
    <g transform={`translate(${x} ${y}) scale(${back(k) * s})`}>
      <rect x={-w / 2 + 6} y={-36} width={w} height={84} rx={42} fill="#000" opacity={0.25} />
      <rect x={-w / 2} y={-44} width={w} height={84} rx={42} fill={c} stroke={TI} strokeWidth={6} />
      <Txt x={0} y={14} s={48} c={tinta}>{texto}</Txt>
    </g>
  );
};
// Cifra grande con sombra
const Cifra: React.FC<{x: number; y: number; s: number; k: number; children: string; c?: string}> = ({x, y, s, k, children, c = '#FFD44A'}) => k > 0 ? (
  <g transform={`translate(${x} ${y}) scale(${back(k)})`}>
    <Txt x={6} y={8} s={s} c="#2A0A04" o={0.55}>{children}</Txt>
    <Txt x={0} y={0} s={s} c={c}>{children}</Txt>
  </g>
) : null;
const Sobre: React.FC<{s?: number}> = ({s = 1}) => (
  <g transform={`scale(${s})`}>
    <rect x={-110} y={-72} width={220} height={144} rx={14} fill="#FFF8EC" stroke={TI} strokeWidth={6} />
    <path d="M-104 -66 L0 14 L104 -66" stroke={TI} strokeWidth={6} fill="none" strokeLinejoin="round" />
    <path d="M0 22 C-20 4 -44 18 -30 38 L0 62 L30 38 C44 18 20 4 0 22 Z" fill="#FF6B4A" />
  </g>
);
// Siluetas de la cola (huevo, muslo, vasito)
const Silueta: React.FC<{x: number; y: number; s: number; k: number; t: number; i: number}> = ({x, y, s, k, t, i}) => (
  <g transform={`translate(${x} ${y + Math.abs(Math.sin(t * 3 + i)) * -6}) scale(${s})`}>
    {k === 0 ? <path d={HUE} fill="#1A0A12" stroke="#FF5A4A" strokeWidth={8} /> : k === 1 ? <g><path d={MUSLO} fill="#1A0A12" stroke="#FF5A4A" strokeWidth={8} /><rect x={-20} y={96} width={40} height={110} fill="#1A0A12" stroke="#FF5A4A" strokeWidth={6} /></g> : <path d="M-104 -110 L104 -110 L84 132 Q0 148 -84 132 Z" fill="#1A0A12" stroke="#FF5A4A" strokeWidth={8} />}
  </g>
);
const Cubo: React.FC<{x: number; y: number; s?: number; t: number; r?: number; boca?: Boca}> = ({x, y, s = 1, t, r = 0, boca = 'feliz'}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <rect x={-80} y={-80} width={160} height={160} rx={34} fill="url(#cmCarne)" />
    <path d="M-60 -40 Q0 -60 60 -40 M-64 0 Q0 -20 64 0 M-60 40 Q0 20 60 40" stroke="#D9A088" strokeWidth={5} fill="none" />
    <path d="M-60 -64 Q-20 -76 20 -72" stroke="#fff" strokeWidth={8} fill="none" opacity={0.7} strokeLinecap="round" />
    <Cara t={t + x * 0.01} x={0} y={-6} s={0.34} sep={60} boca={boca} />
  </g>
);
const Trozo: React.FC<{x: number; y: number; s?: number; t: number; boca?: Boca; mx?: number}> = ({x, y, s = 1, t, boca = 'o', mx = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${Math.sin(t * 2) * 2}) scale(${s})`}>
    <ellipse cy={170} rx={210} ry={22} fill="#3A0010" opacity={0.3} />
    <g filter="url(#vBola)"><path d="M-200 40 C-220 -90 -90 -170 30 -160 C160 -150 230 -60 210 50 C196 140 90 176 -20 170 C-130 166 -190 120 -200 40 Z" fill="url(#cmCarne)" /></g>
    {Array.from({length: 6}, (_, i) => <path key={i} d={`M${-170 + i * 10} ${-80 + i * 40} Q0 ${-110 + i * 40} ${180 - i * 14} ${-60 + i * 40}`} stroke="#D9A088" strokeWidth={6} fill="none" opacity={0.7} />)}
    <path d="M-150 -60 Q-90 -140 0 -140" stroke="#fff" strokeWidth={14} fill="none" opacity={0.6} strokeLinecap="round" />
    <Cara t={t} x={0} y={-10} s={0.6} sep={60} mx={mx} boca={boca} />
  </g>
);

// Cámara del reel: acerca un 10 % y baja el encuadre para llenar el alto útil (k = 0: sin ajuste)
const CamR: React.FC<{z: number; fx: number; fy: number; rot?: number; k?: number; children: React.ReactNode}> = ({z, fx, fy, rot = 0, k = 1, children}) => (
  <Cam z={z * (1 + 0.1 * k)} fx={fx} fy={fy - 110 * k} rot={rot}>{children}</Cam>
);

// ───────────────────────── escenas ─────────────────────────
// e0 · «¡Tu cuerpo cobra una comisión por digerir tu cena!»
const EscGancho: React.FC<E> = ({t, d, c}) => {
  const tCo = c('cobra'), tCm = c('comisión'), tDi = c('digerir'), tCe = c('cena');
  if (t < tDi) {
    const q = easeOut(prog(t, 0, tDi));
    const cae = easeIn(prog(t, tCo - 0.1, tCo + 0.12));
    const llega = tCo + 0.42;
    return (
      <g>
        <Defs2 />
        <CamR k={0} z={lerp(1, 1.14, q)} fx={540} fy={lerp(990, 1120, q)}>
          <Cocina t={t} mesa={600} />
          <path d="M120 600 L960 600 L1400 1800 L-320 1800 Z" fill="#FFF3C8" opacity={0.1} />
          <g transform="translate(140 830) rotate(-8)"><rect x={-14} y={-150} width={28} height={300} rx={12} fill="#C9D4DA" />{[-18, -6, 6, 18].map((xx) => <rect key={xx} x={xx - 4} y={-210} width={8} height={70} rx={4} fill="#C9D4DA" />)}</g>
          <g transform="translate(940 830) rotate(8)"><rect x={-12} y={-30} width={24} height={180} rx={10} fill="#7A4A2A" /><path d="M-14 -30 L-14 -220 Q20 -200 16 -30 Z" fill="#DDE6EA" /></g>
          <Plato x={540} y={830} rx={330} ry={130}>
            {Array.from({length: 26}, (_, i) => <ellipse key={i} cx={90 + (rnd(i, 5) - 0.5) * 200} cy={-10 + (rnd(i, 6) - 0.5) * 80} rx={16} ry={7} fill={i % 3 ? '#FFFFFF' : '#EDE6D2'} transform={`rotate(${rnd(i, 8) * 180} ${90 + (rnd(i, 5) - 0.5) * 200} ${-10 + (rnd(i, 6) - 0.5) * 80})`} />)}
          </Plato>
          <Vaho t={t} x={540} y={760} w={380} n={6} alto={260} o={0.4} />
          <g transform={`translate(${Math.sin(t * 50) * 6 * golpe(t, tCe, 0.4)} 0)`}>
            <Pollo x={400} y={700} s={0.52} t={t} r={-6} boca={t > tCo ? 'o' : 'feliz'} mx={t > tCo ? 0.6 : 0.2} my={t > tCo ? 1 : 0} />
            <Grano x={640} y={710} s={0.42} t={t} boca={t > tCm ? 'o' : 'risa'} mx={-0.4} my={t > tCm ? 1 : 0} />
            <Gota x={810} y={780} s={0.32} t={t} boca={t > tCm + 0.25 ? 'o' : 'feliz'} mx={-0.6} my={0.6} />
          </g>
          <path d="M270 940 Q150 1010 230 1080" stroke="#FFF6DC" strokeWidth={14} fill="none" strokeDasharray="26 18" strokeDashoffset={-t * 80} strokeLinecap="round" />
          <path d="M200 1066 L236 1100 L252 1052" stroke="#FFF6DC" strokeWidth={14} fill="none" strokeLinecap="round" strokeLinejoin="round" />
          <clipPath id="cmVen0"><ellipse cx={540} cy={1300} rx={430} ry={260} /></clipPath>
          <g clipPath="url(#cmVen0)">
            <Tubo t={t} cx={540} cy={1180} />
            {[300, 520, 830].map((x, i) => <Moneda key={i} x={x} y={1470 - i * 6} s={0.55} r={i * 20 - 20} />)}
            <Enzi x={370} y={1330} s={0.8} t={t} alza={back(prog(t, tCo, tCo + 0.25))} boca={t > tCo ? 'risa' : 'feliz'} mx={0.6} my={-0.6} />
            <Caja x={700} y={1340} s={0.62} abre={clamp(golpe(t, llega, 0.7) * 1.4)} bote={golpe(t, llega, 0.25)} pant={t > llega ? '+kcal' : 'kcal'} />
            <g transform={`translate(700 ${lerp(880, 1110, cae)}) rotate(${Math.sin((t - tCo) * 9) * 5 * golpe(t, tCo + 0.12, 1.2)})`}>
              <line x1={-120} y1={-40} x2={-150} y2={-300} stroke="#5A2A10" strokeWidth={6} /><line x1={120} y1={-40} x2={150} y2={-300} stroke="#5A2A10" strokeWidth={6} />
              <rect x={-170} y={-46} width={340} height={92} rx={18} fill="#FFF6DC" stroke={TI} strokeWidth={6} />
              <Txt x={0} y={16} s={52} c="#C2412E">COMISIÓN</Txt>
            </g>
            <Chispas x={700} y={1110} k={prog(t, tCo + 0.12, tCo + 0.5)} />
          </g>
          <ellipse cx={540} cy={1300} rx={430} ry={260} fill="none" stroke="#FF9E8A" strokeWidth={30} />
          <ellipse cx={540} cy={1300} rx={448} ry={278} fill="none" stroke="#8E2433" strokeWidth={8} opacity={0.6} />
          <Vuela t={t} t0={tCo} dur={0.42} a={{x: 400, y: 660}} b={{x: 700, y: 1200}} alto={170} s={0.7} />
          <Vuela t={t} t0={tCm + 0.05} dur={0.42} a={{x: 640, y: 660}} b={{x: 700, y: 1200}} alto={120} s={0.6} />
          <Vuela t={t} t0={tCm + 0.25} dur={0.4} a={{x: 810, y: 740}} b={{x: 700, y: 1200}} alto={80} s={0.45} />
          <Rot x={860} y={1000} ax={850} ay={1110} k={prog(t, 0.05, 0.35)}>tu barriga</Rot>
        </CamR>
        <Vin />
      </g>
    );
  }
  const u = prog(t, tDi, d);
  return (
    <g>
      <Defs2 />
      <CamR k={0} z={lerp(1.04, 1.12, ease(u))} fx={560} fy={1000}>
        <Tubo t={t} cx={760} cy={760} />
        <g transform={`translate(${lerp(-40, 200, easeOut(prog(t, tCe - 0.1, tCe + 0.3)))} ${lerp(480, 760, easeOut(prog(t, tCe - 0.1, tCe + 0.3)))}) rotate(${Math.sin(t * 40) * 6 * golpe(t, tCe, 0.5)})`}>
          <Pollo x={0} y={0} s={0.42} t={t} r={30} boca="o" mx={1} my={1} />
        </g>
        <g transform={`translate(760 ${760 + Math.sin(t * 3) * 6}) rotate(${Math.sin(t * 4) * 3})`}>
          <line x1={-130} y1={-40} x2={-170} y2={-320} stroke="#5A2A10" strokeWidth={7} /><line x1={130} y1={-40} x2={170} y2={-320} stroke="#5A2A10" strokeWidth={7} />
          <rect x={-200} y={-54} width={400} height={108} rx={22} fill="#FFF6DC" stroke={TI} strokeWidth={7} />
          <Txt x={0} y={20} s={64} c="#C2412E">COMISIÓN</Txt>
        </g>
        <Caja x={780} y={1230} s={0.95} abre={1} bote={golpe(t, tDi + 0.3, 0.25) + golpe(t, tDi + 0.6, 0.25)} pant="+kcal" />
        <Caen t={t} ts={[0, 1, 2, 3, 4, 5, 6, 7].map((i) => tDi + i * 0.09)} x={780} y={1300} s={0.55} ancho={300} alto={700} />
        <Enzi x={330} y={1200} s={1.9} t={t} alza={1} boca="risa" mx={0.8} my={-0.3} />
        <path d="M-100 400 Q60 900 -20 1700 L-200 1700 L-200 400 Z" fill="#6A1424" opacity={0.85} />
        <path d="M1180 500 Q1010 1000 1100 1700 L1300 1700 L1300 500 Z" fill="#6A1424" opacity={0.85} />
        <path d="M-60 500 Q90 900 10 1500" stroke="#FF9E86" strokeWidth={12} fill="none" opacity={0.4} />
      </CamR>
      <Vin />
    </g>
  );
};

// e1 · «Verás qué plato paga más y cuál casi nada.»
const EscPlato: React.FC<E> = ({t, d, c}) => {
  const tPl = c('plato'), tMa = c('más'), tCu = c('cuál'), tNa = c('nada');
  if (t < tCu) {
    const q = easeOut(prog(t, 0, tCu));
    const luz3 = ease(prog(t, tMa - 0.1, tMa + 0.1));
    const X = [180, 530, 870];
    return (
      <g>
        <Defs2 />
        <CamR z={lerp(1.02, 1.08, q)} fx={lerp(540, 600, q)} fy={1010}>
          <Tubo t={t} cx={540} cy={640} />
          <Ventanilla x={X[0]} y={1010} s={0.52} color="#F2B636"><Enzi x={0} y={10} s={0.6} t={t} boca="o" util="nada" my={1} /></Ventanilla>
          <Ventanilla x={X[1]} y={1010} s={0.52} color="#EADFC4"><Enzi x={0} y={10} s={0.6} t={t} util="abaco" /></Ventanilla>
          <Ventanilla x={X[2]} y={1010} s={0.52} color="#FF6B4A" luz={luz3}><Enzi x={0} y={10} s={0.6} t={t} alza={back(prog(t, tMa, tMa + 0.2))} boca={t > tMa ? 'risa' : 'feliz'} /></Ventanilla>
          {X.map((x, i) => (
            <g key={i} transform={`translate(${x} 800) scale(${1 + golpe(t, i === 2 ? tMa : tPl, 0.3) * 0.2})`}>
              <circle r={62} fill="#FFF6DC" stroke={TI} strokeWidth={6} />
              {i === 0 ? <path d={GOTA} transform="translate(0 6) scale(0.26)" fill="url(#gGrasaF)" /> : i === 1 ? <path d="M0 -150 C62 -150 80 -60 78 10 C76 90 52 150 0 150 C-52 150 -76 90 -78 10 C-80 -60 -62 -150 0 -150 Z" transform="scale(0.3)" fill="#F2EAD4" stroke="#B8AC88" strokeWidth={12} /> : <path d={HUE} transform="translate(0 2) scale(0.3)" fill="url(#cmHuevo)" />}
            </g>
          ))}
          {Array.from({length: 12}, (_, j) => <Vuela key={j} t={t} t0={tMa + j * 0.035} dur={0.45} a={{x: X[2], y: 980}} b={{x: X[2] - 260 + j * 46, y: 1250}} alto={260 + rnd(j, 4) * 120} s={0.5} />)}
          <rect x={-200} y={1330} width={1480} height={80} rx={40} fill="#2A3A40" />
          <rect x={-200} y={1330} width={1480} height={26} rx={13} fill="#5A6E76" />
          {Array.from({length: 22}, (_, i) => { const x = ((i * 80 + t * 260) % 1760) - 300; return <line key={i} x1={x} y1={1340} x2={x + 30} y2={1340} stroke="#8EA4AC" strokeWidth={6} strokeLinecap="round" />; })}
          {[-100, 1180].map((x) => <circle key={x} cx={x} cy={1370} r={44} fill="#5A6E76" stroke="#2A3A40" strokeWidth={8} />)}
          <Gota x={X[0] + t * 30} y={1257} s={0.5} t={t} boca="risa" mx={1} />
          <Grano x={X[1] + t * 30} y={1246} s={0.55} t={t} mx={1} my={-0.3} />
          <Pollo x={720 + t * 30} y={1230} s={0.42} t={t} mochila boca={t > tMa ? 'o' : 'feliz'} my={-1} />
          <Huevo x={835 + t * 30} y={1270} s={0.42} t={t} mochila boca={t > tMa ? 'o' : 'feliz'} my={-1} />
          <Yogur x={940 + t * 30} y={1274} s={0.4} t={t} mochila boca={t > tMa ? 'triste' : 'feliz'} my={-1} />
        </CamR>
        <Vin />
      </g>
    );
  }
  const u = prog(t, tCu, d);
  const gx = lerp(80, 980, prog(t, tCu, d + 0.2));
  return (
    <g>
      <Defs2 />
      <CamR z={lerp(1.0, 1.07, ease(u))} fx={540} fy={1000}>
        <Tubo t={t} cx={540} cy={600} />
        <Ventanilla x={540} y={990} s={1.22} color="#F2B636" cartel="GRASA">
          <Enzi x={40} y={-10} s={0.85} t={t} boca="o" util="caja" my={0.4} mx={-0.4} r={-8} />
          <path d={`M120 -150 q20 -20 40 0 q20 -20 40 0`} stroke="#fff" strokeWidth={6} fill="none" opacity={0.6} transform={`translate(0 ${-((t * 30) % 40)})`} />
        </Ventanilla>
        <ellipse cx={420} cy={1140} rx={150} ry={34} fill="#C9D4DA" /><ellipse cx={420} cy={1134} rx={126} ry={24} fill="#E8EEF0" />
        <Grillo x={gx} y={1112} s={0.75} t={t} />
        {t > tNa - 0.1 ? <g opacity={prog(t, tNa - 0.1, tNa + 0.05)} transform={`translate(${gx + 40} ${1000 - (t - tNa) * 40})`}><Txt x={0} y={0} s={48} c="#E8FFD0">cri, cri</Txt></g> : null}
        <Gota x={280} y={1370} s={0.95} t={t} toalla boca="feliz" mx={0.6} my={-0.6} r={-6} />
        {[0, 1, 2].map((i) => { const q = (t * 0.9 + i / 3) % 1; return <g key={i} transform={`translate(${380 + q * 120 + i * 10} ${1200 - q * 160})`} opacity={1 - q}><circle r={14} fill="#FFF6DC" /><rect x={10} y={-56} width={7} height={56} fill="#FFF6DC" /></g>; })}
        <Caja x={820} y={1420} s={0.48} pant="0" />
      </CamR>
      <Vin />
    </g>
  );
};

// e2 · «Digerir es trabajo: romper, mover, absorber.»
const EscTrabajo: React.FC<E> = ({t, d, c}) => {
  const tTr = c('trabajo'), tRo = c('romper'), tMo = c('mover'), tAb = c('absorber');
  if (t < tRo) {
    const q = easeOut(prog(t, 0, tRo));
    const entra = easeOut(prog(t, 0, 0.3));
    const sud = prog(t, tTr, tTr + 0.2);
    return (
      <g>
        <Defs2 />
        <CamR z={lerp(1.1, 1.0, q)} fx={540} fy={1050}>
          <Intestino t={t} ola={0.25} />
          <Caja x={860} y={700} s={0.45} pant="kcal" bote={golpe(t, tTr + 0.35, 0.25)} />
          <Trozo x={lerp(-300, 520, entra)} y={1120} s={1.0} t={t} boca={t > tTr ? 'o' : 'feliz'} mx={0.5} />
          {[{x: 200, y: 1370, s: 0.62, u: 'tijeras' as Util}, {x: 820, y: 1360, s: 0.62, u: 'nada' as Util}, {x: 560, y: 880, s: 0.55, u: 'nada' as Util}].map((e, i) => (
            <Enzi key={i} x={lerp(1300, e.x, easeOut(prog(t, 0.05 + i * 0.12, 0.4 + i * 0.12)))} y={e.y} s={e.s} t={t + i} casco util={e.u} sudor={sud} alza={i === 0 ? 0.5 : 0} boca={t > tTr ? 'risa' : 'feliz'} mx={-0.6} my={0.4} />
          ))}
          <Vuela t={t} t0={tTr} dur={0.35} a={{x: 520, y: 1000}} b={{x: 860, y: 640}} alto={180} s={0.5} />
          <Rot x={260} y={640} ax={240} ay={1290} k={prog(t, 0.15, 0.45)}>intestino</Rot>
          <Rot x={760} y={880} ax={620} ay={1000} k={prog(t, 0.35, 0.6)}>pollo</Rot>
        </CamR>
        <Vin />
      </g>
    );
  }
  if (t < tMo) {
    const sp = easeOut(prog(t, tRo, tRo + 0.25));
    return (
      <g>
        <Defs2 />
        <CamR z={lerp(1.0, 1.06, prog(t, tRo, tMo))} fx={540} fy={1040}>
          <Intestino t={t} ola={0.1} />
          {[[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([a, b], i) => <Cubo key={i} x={560 + a * (90 + sp * 70)} y={1000 + b * (90 + sp * 60)} s={1.05} r={a * b * sp * 10} t={t} boca={sp > 0.5 ? 'o' : 'feliz'} />)}
          {sp < 1 ? <path d="M560 760 L560 1240 M320 1000 L800 1000" stroke="#fff" strokeWidth={14} opacity={1 - sp} strokeLinecap="round" /> : null}
          {Array.from({length: 10}, (_, i) => { const k = prog(t, tRo, tRo + 0.5), a = i * 0.63; return k > 0 && k < 1 ? <circle key={i} cx={560 + Math.cos(a) * (60 + k * 300)} cy={1000 + Math.sin(a) * (60 + k * 260)} r={10} fill="#F4CDB2" opacity={1 - k} /> : null; })}
          <Enzi x={200} y={1390} s={1.15} t={t} casco util="tijeras" alza={0.8} boca="risa" mx={1} my={-0.6} />
          <Enzi x={900} y={1420} s={0.85} t={t + 2} casco util="nada" sudor={1} boca="o" mx={-1} my={-0.5} />
          <Caja x={870} y={650} s={0.4} pant="kcal" bote={golpe(t, tRo + 0.45, 0.25)} />
          <Vuela t={t} t0={tRo + 0.12} dur={0.33} a={{x: 650, y: 900}} b={{x: 870, y: 600}} alto={140} s={0.5} />
          <Chispas x={560} y={1000} k={prog(t, tRo, tRo + 0.35)} c="#FFFFFF" r={120} />
        </CamR>
        <Vin />
      </g>
    );
  }
  const u = t - tMo;
  const hunde = easeIn(prog(t, tAb, tAb + 0.3));
  return (
    <g>
      <Defs2 />
      <CamR z={1.02} fx={lerp(520, 580, prog(t, tMo, d))} fy={1040}>
        <Intestino t={t} ola={1} traga={golpe(t, tAb + 0.25, 0.5)} tragaX={640} />
        {[0, 1, 2, 3].map((j) => {
          const x = 120 + j * 170 + u * 140, yb = 1180 + Math.sin(x * 0.012 - t * 7) * 40;
          const h = j === 3 ? hunde : 0;
          return h >= 1 ? null : <Cubo key={j} x={j === 3 ? lerp(x, 650, h) : x} y={yb + h * 160} s={0.72 * (1 - h * 0.7)} r={Math.sin(t * 6 + j) * 14} t={t} boca={j === 3 && t > tAb - 0.2 ? 'o' : 'risa'} />;
        })}
        <Enzi x={260 + u * 140} y={1000 + Math.sin(260 * 0.012 - t * 7) * 30} s={0.55} r={Math.sin(t * 7) * 12} t={t} casco util="nada" boca="risa" alza={1} />
        <path d="M200 820 Q540 700 860 820" stroke="#FFF6DC" strokeWidth={16} fill="none" strokeLinecap="round" strokeDasharray="900" strokeDashoffset={(1 - easeOut(prog(t, tMo, tMo + 0.3))) * 900} />
        <path d="M820 776 L866 822 L806 846" stroke="#FFF6DC" strokeWidth={16} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={prog(t, tMo + 0.25, tMo + 0.35)} />
        <Caja x={150} y={650} s={0.4} pant="kcal" bote={golpe(t, tMo + 0.4, 0.25) + golpe(t, tAb + 0.5, 0.25)} />
        <Vuela t={t} t0={tMo + 0.08} dur={0.32} a={{x: 400, y: 1100}} b={{x: 150, y: 600}} alto={160} s={0.5} />
        <Vuela t={t} t0={tAb + 0.2} dur={0.32} a={{x: 650, y: 1250}} b={{x: 150, y: 600}} alto={200} s={0.5} />
        <Rot x={780} y={600} ax={650} ay={1250} k={prog(t, tAb - 0.1, tAb + 0.15)}>vellosidad</Rot>
      </CamR>
      <Vin />
    </g>
  );
};

// e3 · «Pero no todos pagan igual. ¿Quién se libra casi gratis?»
const EscIgual: React.FC<E> = ({t, d, c}) => {
  const tPg = c('pagan'), tIg = c('igual'), tQu = c('Quién'), tGr = c('gratis');
  if (t < tQu) {
    const luz = ease(prog(t, tPg - 0.1, tPg + 0.1)) * 0.7;
    const crece = easeOut(prog(t, tIg - 0.05, tIg + 0.35));
    const X = [200, 540, 880], H = [14, 60, 170], CO = ['#F2B636', '#EADFC4', '#FF6B4A'];
    return (
      <g>
        <Defs2 />
        <CamR z={lerp(1.0, 1.05, prog(t, 0, tQu))} fx={540} fy={1000}>
          <Banco t={t} />
          {X.map((x, i) => (
            <Ventanilla key={i} x={x} y={1000} s={0.55} color={CO[i]} luz={luz} cartel="?" delante={crece > 0 ? <Pila x={0} y={124} h={H[i] * crece * 1.8} w={130} /> : null}>
              <Enzi x={0} y={0} s={0.55} t={t + i} util="nada" boca={i === 0 ? 'risa' : i === 2 ? 'o' : 'feliz'} />
            </Ventanilla>
          ))}
          {crece > 0 ? <g transform={`translate(540 640) scale(${back(crece)})`}>
            <rect x={-70} y={-36} width={140} height={22} rx={11} fill="#FFF6DC" /><rect x={-70} y={14} width={140} height={22} rx={11} fill="#FFF6DC" />
            <line x1={-50} y1={70} x2={50} y2={-70} stroke="#FF4A3A" strokeWidth={22} strokeLinecap="round" />
          </g> : null}
          <Chispas x={540} y={640} k={prog(t, tIg, tIg + 0.4)} r={110} c="#FF8A6A" />
          {X.map((x, i) => <Sabana key={i} x={x} y={1330} s={0.68} t={t + i * 0.7} pies={(['gota', 'grano', 'hueso'] as const)[i]} />)}
        </CamR>
        <Vin />
      </g>
    );
  }
  const kM = prog(t, tGr - 0.1, tGr + 0.2), abre = ease(prog(t, tGr + 0.25, tGr + 0.45));
  return (
    <g>
      <Defs2 />
      <CamR z={lerp(1.0, 1.06, prog(t, tQu, d))} fx={500} fy={1040}>
        <Banco t={t} oscuro={0.25} />
        <ellipse cx={230} cy={1250} rx={300} ry={420} fill="url(#cmHalo)" opacity={0.5 * kM} />
        <Sabana x={230} y={1180} s={1.05} t={t} pies="gota" tiembla={prog(t, tGr, tGr + 0.1)} />
        <Sabana x={570} y={1180} s={1.0} t={t + 0.6} pies="grano" />
        <Sabana x={900} y={1180} s={1.0} t={t + 1.2} pies="hueso" />
        <Enzi x={150} y={1440} s={0.62} t={t} util="lupa" alza={0.35} boca="o" mx={0.8} my={0.6} />
        {kM > 0 ? <g transform={`translate(260 ${760 + Math.sin(t * 3) * 6}) scale(${back(kM) * 1.6})`}>
          <path d={`M-30 -40 L-30 ${-70 - abre * 26} Q-30 ${-104 - abre * 26} 0 ${-104 - abre * 26} Q30 ${-104 - abre * 26} 30 ${-70 - abre * 26} L30 -40`} stroke="#9AA4AE" strokeWidth={12} fill="none" />
          <Moneda x={0} y={10} s={1.2} />
          <rect x={-34} y={-46} width={68} height={50} rx={10} fill="#6A7A82" /><circle cx={0} cy={-24} r={8} fill={TI} />
        </g> : null}
        <Chispas x={260} y={760} k={prog(t, tGr, tGr + 0.4)} r={120} />
      </CamR>
      <Vin />
    </g>
  );
};

// e4 · «La grasa. Cien calorías de aceite: gasta tres, como mucho.»
const EscGrasa: React.FC<E> = ({t, d, c}) => {
  const tGa = c('grasa'), tCi = c('Cien'), tAc = c('aceite'), tGs = c('gasta'), tTr = c('tres'), tMu = c('mucho');
  if (t < tCi) {
    const vu = easeIn(prog(t, 0, 0.35));
    return (
      <g>
        <Defs2 />
        <CamR z={lerp(1.08, 1.0, easeOut(prog(t, 0, tCi)))} fx={540} fy={1040}>
          <Banco t={t} tinte="#FFB020" />
          <Ventanilla x={540} y={980} s={1.05} color="#F2B636" luz={0.6} cartel="GRASA">
            <Enzi x={0} y={-30} s={0.7} t={t} boca="o" util="caja" mx={0} my={1} />
          </Ventanilla>
          <Gota x={540} y={1330} s={1.0 + golpe(t, tGa, 0.3) * 0.08} t={t} toalla boca="risa" mx={0.3} my={-0.4} />
          {vu < 1 ? <g transform={`translate(${540 + vu * 500} ${1250 - vu * 900}) rotate(${vu * 60})`} opacity={1 - vu * 0.5}><path d="M-150 160 C-170 0 -130 -200 0 -210 C130 -200 170 0 150 160 Q75 140 0 166 Q-75 140 -150 160 Z" fill="#F4EEE4" /></g> : null}
          <Chispas x={540} y={1200} k={prog(t, tGa, tGa + 0.4)} r={200} />
        </CamR>
        <Vin />
      </g>
    );
  }
  if (t < tGs) {
    const kc = prog(t, tCi - 0.05, tCi + 0.3);
    const bo = easeOut(prog(t, tAc - 0.15, tAc + 0.15));
    return (
      <g>
        <Defs2 />
        <CamR z={lerp(1.0, 1.05, prog(t, tCi, tGs))} fx={540} fy={1000}>
          <Banco t={t} tinte="#FFB020" oscuro={0.15} />
          <rect x={-200} y={1420} width={1480} height={300} fill="#E8B878" /><rect x={-200} y={1420} width={1480} height={16} fill="#FFE2B0" />
          <Cien x={680} y={920} s={0.92} k={kc} />
          <Cifra x={680} y={1290} s={84} k={prog(t, tCi + 0.1, tCi + 0.35)}>100 kcal</Cifra>
          <Gota x={250} y={1250} s={0.82} t={t} toalla boca={t > tAc ? 'o' : 'feliz'} mx={t > tAc ? 1 : 0.8} my={-0.3} />
          <Botella x={lerp(1300, 560, bo)} y={1360} s={0.62} r={(1 - bo) * 20} />
        </CamR>
        <Vin />
      </g>
    );
  }
  const ts = [tTr - 0.05, tTr + 0.08, tTr + 0.21];
  const quita = ts.filter((x) => t > x).length;
  const bandeja = [{x: 440, y: 1240}, {x: 540, y: 1250}, {x: 640, y: 1240}];
  const bost = ease(prog(t, tMu - 0.1, tMu + 0.2)) * (1 - prog(t, tMu + 0.5, d));
  return (
    <g>
      <Defs2 />
      <CamR z={lerp(1.0, 1.06, prog(t, tGs, d))} fx={540} fy={1020}>
        <Banco t={t} tinte="#FFB020" oscuro={0.3} />
        <Cien x={540} y={760} s={0.72} quita={quita} />
        <ellipse cx={540} cy={1280} rx={300} ry={70} fill="#8E9AA2" /><ellipse cx={540} cy={1268} rx={280} ry={56} fill="#DDE4E8" /><ellipse cx={540} cy={1268} rx={230} ry={40} fill="#C9D4DA" />
        {ts.map((t0, j) => {
          const k = prog(t, t0, t0 + 0.3);
          if (k <= 0) return null;
          const a = puntoCien(j, 540, 760, 0.72);
          if (k < 1) { const p = arco(a, bandeja[j], ease(k), 120); return <Moneda key={j} x={p.x} y={p.y} s={0.75} r={k * 300} />; }
          return <Moneda key={j} x={bandeja[j].x} y={bandeja[j].y - golpe(t, t0 + 0.3, 0.2) * 20} s={0.75} />;
        })}
        <Cifra x={210} y={1150} s={220} k={prog(t, tTr, tTr + 0.25)}>3</Cifra>
        <Cifra x={210} y={1240} s={56} k={prog(t, tTr + 0.1, tTr + 0.35)} c="#FFF6DC">de 100</Cifra>
        <Gota x={835} y={1250} s={0.76} t={t} toalla estira={bost} boca={bost > 0.3 ? 'o' : 'risa'} mx={-0.8} my={0.4} />
        <Enzi x={540} y={1450} s={0.55} t={t} boca="triste" util="caja" mx={0} my={-1} />
      </CamR>
      <Vin />
    </g>
  );
};

// e5 · «El arroz y el pan pagan de cinco a diez. ¿Y la proteína?»
const EscArroz: React.FC<E> = ({t, d, c}) => {
  const tAr = c('arroz'), tPn = c('pan'), tPg = c('pagan'), tCi = c('cinco'), tDz = c('diez'), tLa = c('la'), tPr = c('proteína');
  const tY = tLa - 0.1;
  if (t < tPg) {
    const kA = prog(t, tAr - 0.1, tAr + 0.15), kP = prog(t, tPn - 0.1, tPn + 0.15);
    return (
      <g>
        <Defs2 />
        <CamR z={lerp(1.0, 1.06, prog(t, 0, tPg))} fx={540} fy={1020}>
          <Banco t={t} tinte="#7FFFE8" />
          <Ventanilla x={540} y={980} s={1.0} color="#EADFC4" luz={0.5} halo="cmHaloT" cartel="CARBOHIDRATOS">
            <Enzi x={0} y={-30} s={0.7} t={t} util="abaco" alza={0.4} boca="feliz" mx={0} my={1} />
          </Ventanilla>
          {[0, 1, 2].map((i) => <Grano key={i} x={-40 + i * 70 + t * 60} y={1260} s={0.3} t={t + i} mx={1} />)}
          {kA > 0 ? <g transform={`translate(300 1330) scale(${back(kA)})`}><Grano x={0} y={0} s={0.85} t={t} boca="risa" mx={0.6} my={-0.4} /></g> : null}
          {kP > 0 ? <g transform={`translate(790 1340) scale(${back(kP)})`}><Pan x={0} y={0} s={0.78} t={t} boca="risa" mx={-0.6} my={-0.4} /></g> : null}
          <Chispas x={300} y={1200} k={prog(t, tAr, tAr + 0.35)} r={120} />
          <Chispas x={790} y={1200} k={prog(t, tPn, tPn + 0.35)} r={120} />
        </CamR>
        <Vin />
      </g>
    );
  }
  if (t < tY) {
    const ts = [...[0, 1, 2, 3, 4].map((i) => tCi - 0.05 + i * 0.06), ...[0, 1, 2, 3, 4].map((i) => tDz - 0.05 + i * 0.06)];
    const n = ts.filter((x) => t > x + 0.2).length;
    return (
      <g>
        <Defs2 />
        <CamR z={lerp(1.0, 1.05, prog(t, tPg, tY))} fx={540} fy={1020}>
          <Banco t={t} tinte="#7FFFE8" oscuro={0.2} />
          <Cien x={220} y={1010} s={0.42} quita={Math.ceil(n / 2)} />
          <Cien x={860} y={1010} s={0.42} quita={Math.floor(n / 2)} />
          <ellipse cx={540} cy={1290} rx={250} ry={62} fill="#8E9AA2" /><ellipse cx={540} cy={1278} rx={232} ry={50} fill="#DDE4E8" />
          <Caen t={t} ts={ts} x={540} y={1270} s={0.62} ancho={330} alto={600} />
          <Cifra x={540} y={760} s={150} k={prog(t, tCi - 0.05, tCi + 0.2)}>{t > tDz - 0.05 ? '5 a 10' : '5'}</Cifra>
          <Grano x={200} y={1390} s={0.6} t={t} boca="o" mx={1} my={-0.4} />
          <Pan x={880} y={1400} s={0.55} t={t} boca="o" mx={-1} my={-0.4} />
          <Enzi x={540} y={1470} s={0.45} t={t} util="abaco" boca="feliz" my={-1} />
        </CamR>
        <Vin />
      </g>
    );
  }
  const pr = prog(t, tPr - 0.05, tPr + 0.1);
  return (
    <g>
      <Defs2 />
      <CamR z={lerp(1.0, 1.14, easeOut(prog(t, tY, d)))} fx={540} fy={940}>
        <Banco t={t} oscuro={0.45} />
        <ellipse cx={540} cy={820} rx={420} ry={360} fill="url(#cmHaloR)" opacity={pr * 0.8} />
        <rect x={250} y={600} width={580} height={430} rx={40} fill="#2A0A12" stroke={pr > 0 ? '#FF5A4A' : '#5A3A40'} strokeWidth={12} />
        <Silueta x={380} y={800} s={0.55} k={0} t={t} i={0} />
        <Silueta x={540} y={770} s={0.55} k={1} t={t} i={1} />
        <Silueta x={700} y={810} s={0.5} k={2} t={t} i={2} />
        <Cifra x={540} y={1000} s={110} k={pr} c="#FF6B4A">?</Cifra>
        <Grano x={230} y={1390} s={0.75} t={t} boca="o" mx={0.6} my={-1} r={8} />
        <Pan x={850} y={1400} s={0.7} t={t} boca="o" mx={-0.6} my={-1} r={-8} />
      </CamR>
      <Vin />
    </g>
  );
};

// e6 · «Pista: paga la tarifa más alta, y te llena.»
const EscPista: React.FC<E> = ({t, d, c}) => {
  const tPi = c('Pista'), tTa = c('tarifa'), tAl = c('alta'), tLl = c('llena');
  if (t < tTa) {
    const q = easeOut(prog(t, 0, tTa));
    const cola = Array.from({length: 9}, (_, i) => { const u = i / 8; return {x: lerp(140, 540, Math.pow(u, 0.7)) + Math.sin(u * 5) * 80, y: lerp(1480, 1010, Math.pow(u, 0.6)), s: lerp(0.55, 0.16, Math.pow(u, 0.6))}; });
    return (
      <g>
        <Defs2 />
        <CamR z={lerp(1.0, 1.22, q)} fx={540} fy={lerp(1000, 900, q)}>
          <Banco t={t} oscuro={0.6} />
          <path d="M480 300 L600 300 L780 1100 L300 1100 Z" fill="#FF4A3A" opacity={0.16} />
          <Ventanilla x={540} y={860} s={0.42} color="#FF6B4A" luz={0.8} halo="cmHaloR" />
          {cola.slice().reverse().map((p, i) => <Silueta key={i} x={p.x} y={p.y} s={p.s} k={(8 - i) % 3} t={t} i={i} />)}
          <Cifra x={840} y={720} s={200} k={prog(t, tPi - 0.05, tPi + 0.2)} c="#FF8A6A">?</Cifra>
        </CamR>
        <Vin />
      </g>
    );
  }
  const cae = easeIn(prog(t, tTa - 0.05, tTa + 0.12));
  const kE = prog(t, tLl - 0.05, tLl + 0.2);
  return (
    <g>
      <Defs2 />
      <CamR z={lerp(1.0, 1.06, prog(t, tTa, d))} fx={540} fy={1020}>
        <Banco t={t} tinte="#FF3A2A" oscuro={0.25} />
        <ellipse cx={540} cy={900} rx={500} ry={520} fill="url(#cmHaloR)" opacity={0.4 + golpe(t, tTa + 0.12, 0.5) * 0.5} />
        <Ventanilla x={540} y={1010} s={1.0} color="#FF6B4A" luz={0.5} halo="cmHaloR">
          {kE > 0 ? <g transform={`scale(${back(kE)})`}><Estomago x={0} y={-80} s={0.85} t={t} boca="risa" /></g> : null}
        </Ventanilla>
        <g transform={`translate(540 ${lerp(440, 590, cae)}) scale(${lerp(1.4, 1, cae)})`}>
          <rect x={-250} y={-56} width={500} height={112} rx={24} fill="#FFF6DC" stroke={TI} strokeWidth={7} />
          <Txt x={0} y={22} s={66} c="#D9302A">TARIFA ALTA</Txt>
        </g>
        <Chispas x={540} y={590} k={prog(t, tTa + 0.12, tTa + 0.5)} r={260} c="#FFE27A" />
        <Pila x={850} y={1470} h={lerp(30, 520, easeOut(prog(t, tTa, tAl + 0.3)))} w={150} />
        <Enzi x={250} y={1400} s={0.9} t={t} util="nada" tapa={ease(prog(t, tTa + 0.1, tTa + 0.3))} boca="o" mx={0.4} my={-1} />
        <Silueta x={60} y={1480} s={0.6} k={1} t={t} i={0} />
      </CamR>
      <Vin />
    </g>
  );
};

// e7 · «¡Pollo, huevo, yogur griego! De cien calorías, gasta entre veinte y treinta.»
const EscTrio: React.FC<E> = ({t, d, c}) => {
  const tPo = c('Pollo'), tHu = c('huevo'), tYo = c('yogur'), tDe = c('De'), tCi = c('cien'), tGs = c('gasta'), tVe = c('veinte'), tTr = c('treinta');
  if (t < tDe) {
    const paso = (t0: number) => back(prog(t, t0 - 0.08, t0 + 0.2));
    const pos = [{x: 240, y: 1330, s: 0.72, t0: tPo}, {x: 540, y: 1370, s: 0.66, t0: tHu}, {x: 830, y: 1370, s: 0.62, t0: tYo}];
    const ding = Math.max(golpe(t, tPo + 0.1, 0.25), golpe(t, tHu + 0.1, 0.25), golpe(t, tYo + 0.1, 0.25));
    return (
      <g>
        <Defs2 />
        <CamR z={lerp(1.06, 1.0, easeOut(prog(t, 0, tDe)))} fx={540} fy={1030}>
          <Banco t={t} tinte="#FF6B4A" />
          <Ventanilla x={540} y={930} s={1.0} color="#FF6B4A" luz={0.9} cartel="PROTEÍNA" delante={<g transform="translate(-130 40) scale(0.42)"><Caja x={0} y={0} pant="+kcal" bote={ding} abre={ding} /></g>}>
            <Enzi x={70} y={-40} s={0.7} t={t} util="caja" alza={ding} boca="risa" mx={-0.4} my={0.8} />
          </Ventanilla>
          {Array.from({length: 16}, (_, i) => { const a = Math.PI + (i / 15) * Math.PI; return <circle key={i} cx={540 + Math.cos(a) * 250} cy={760 + Math.sin(a) * 230} r={11} fill={(i + Math.floor(t * 4)) % 3 ? '#FFE27A' : '#FFF6DC'} />; })}
          {pos.map((p, i) => {
            const k = paso(p.t0);
            const X = p.x, Y = lerp(p.y - 90, p.y, k), S = p.s * lerp(0.8, 1, k);
            const o = lerp(0.55, 1, clamp(k));
            const ch = i === 0 ? <Pollo x={X} y={Y} s={S} t={t} mochila boca="triste" mx={0} my={-0.2} /> : i === 1 ? <Huevo x={X} y={Y} s={S} t={t} mochila boca="triste" /> : <Yogur x={X} y={Y} s={S} t={t} mochila boca="triste" />;
            return <g key={i} opacity={o}>{ch}</g>;
          })}
          {pos.map((p, i) => <Chispas key={i} x={p.x} y={p.y - 150} k={prog(t, p.t0, p.t0 + 0.35)} r={110} />)}
        </CamR>
        {golpe(t, 0, 0.22) > 0 ? <rect x={0} y={0} width={1080} height={1920} fill="#fff" opacity={golpe(t, 0, 0.22)} /> : null}
        <Vin />
      </g>
    );
  }
  const n = Math.floor(20 * prog(t, tGs, tVe + 0.05) + 10 * prog(t, tVe + 0.05, tTr + 0.1));
  const tj = (j: number) => (j < 20 ? lerp(tGs, tVe + 0.05, j / 20) : lerp(tVe + 0.05, tTr + 0.1, (j - 20) / 10));
  const kc = prog(t, tCi - 0.1, tCi + 0.25), cor = prog(t, tTr, tTr + 0.25);
  return (
    <g>
      <Defs2 />
      <CamR z={lerp(1.0, 1.05, prog(t, tDe, d))} fx={540} fy={1010}>
        <Banco t={t} tinte="#FF6B4A" oscuro={0.2} />
        <Cien x={540} y={770} s={0.8} k={kc} quita={n} />
        {Array.from({length: 30}, (_, j) => <Vuela key={j} t={t} t0={tj(j)} dur={0.35} a={puntoCien(j, 540, 770, 0.8)} b={{x: 820, y: 1170}} alto={140} s={0.45} />)}
        <Caja x={820} y={1250} s={0.58} abre={n > 0 ? 1 : 0} pant={`+${n}`} bote={n > 0 ? Math.abs(Math.sin(t * 18)) * 0.3 : 0} />
        <Cifra x={360} y={1130} s={150} k={prog(t, tVe - 0.05, tVe + 0.2)}>{t > tTr - 0.05 ? '20–30' : '20'}</Cifra>
        <Pollo x={160} y={1380} s={0.58} t={t} mochila corona={cor} boca={cor > 0.5 ? 'risa' : 'o'} mx={0.6} my={-1} />
        <Huevo x={360} y={1430} s={0.52} t={t} mochila boca={cor > 0.5 ? 'risa' : 'o'} mx={0.6} my={-1} />
        <Yogur x={560} y={1430} s={0.5} t={t} mochila boca={cor > 0.5 ? 'risa' : 'o'} mx={0.6} my={-1} />
        {cor > 0 ? Array.from({length: 24}, (_, i) => { const k = prog(t, tTr + rnd(i, 3) * 0.2, tTr + 1.2); return <rect key={i} x={rnd(i, 1) * 1000 + 40 + Math.sin(t * 5 + i) * 30} y={lerp(470, 1500, k)} width={18} height={30} rx={4} fill={['#FFD44A', '#3FB8AE', '#FF6B4A', '#FFF6DC'][i % 4]} transform={`rotate(${t * 300 + i * 40} ${rnd(i, 1) * 1000 + 40} ${lerp(470, 1500, k)})`} opacity={k < 1 ? 1 : 0} />; }) : null}
        <Fuente x={780} y={1470} texto="Westerterp 2004" k={prog(t, tVe, tVe + 0.3)} />
      </CamR>
      <Vin />
    </g>
  );
};

// e8 · «Cien calorías de proteína te dejan unas setenta; de aceite, casi las cien.»
const EscMontones: React.FC<E> = ({t, d, c}) => {
  const tPr = c('proteína'), tSe = c('setenta'), tAc = c('aceite'), tCa = c('casi');
  if (t < tAc) {
    const Y0 = 1380, H = 620;
    const baja = ease(prog(t, tPr, tSe));
    const hP = H * lerp(1, 0.7, baja), hC = H * 0.93, hG = H * 0.98;
    const q = ease(prog(t, 0, tAc));
    return (
      <g>
        <Defs2 />
        <CamR k={0} z={lerp(1.12, 1.03, q)} fx={lerp(420, 520, q)} fy={1060}>
          <MesaFrente t={t} y0={Y0} />
          <line x1={150} y1={Y0 - H} x2={940} y2={Y0 - H} stroke="#FFF6DC" strokeWidth={6} strokeDasharray="22 14" />
          <Txt x={110} y={Y0 - H + 16} s={46} c="#FFF6DC">100</Txt>
          <Pila x={290} y={Y0} h={hP} w={170} />
          <Pila x={540} y={Y0} h={hC} w={170} />
          <Pila x={790} y={Y0} h={hG} w={170} />
          <Pollo x={290} y={Y0 - hP - 98} s={0.4} t={t} boca={t > tSe ? 'risa' : 'o'} mx={-0.6} my={0.6} />
          <Grano x={540} y={Y0 - hC - 64} s={0.38} t={t} boca="feliz" mx={-0.6} />
          <Gota x={790} y={Y0 - hG - 60} s={0.36} t={t} boca="feliz" mx={-0.8} />
          <Hucha x={110} y={1470} s={0.42} t={t} traga={golpe(t, tSe, 0.4)} />
          {Array.from({length: 12}, (_, j) => <Vuela key={j} t={t} t0={lerp(tPr, tSe - 0.25, j / 12)} dur={0.35} a={{x: 290, y: Y0 - H + 20}} b={{x: 110, y: 1420}} alto={160} s={0.42} />)}
          <Cifra x={290} y={Y0 - 160} s={96} k={prog(t, tSe - 0.05, tSe + 0.2)} c="#FFFFFF">70</Cifra>
          <Enzi x={415} y={1330} s={0.42} t={t} util="regla" alza={0.6} boca={t > tSe ? 'o' : 'feliz'} mx={-1} my={-0.5} />
        </CamR>
        <Vin />
      </g>
    );
  }
  const Y0 = 1460, H = 800;
  const hG = H * 0.97, hP = H * 0.7;
  const kc = prog(t, tCa - 0.05, tCa + 0.2);
  return (
    <g>
      <Defs2 />
      <CamR k={0} z={lerp(1.0, 1.05, prog(t, tAc, d))} fx={560} fy={1040}>
        <MesaFrente t={t + 3} y0={Y0} />
        <line x1={100} y1={Y0 - H} x2={900} y2={Y0 - H} stroke="#FFF6DC" strokeWidth={7} strokeDasharray="24 14" />
        <Txt x={160} y={Y0 - H - 24} s={50} c="#FFF6DC">100</Txt>
        <Pila x={250} y={Y0} h={hP} w={190} />
        <Pollo x={250} y={Y0 - hP - 108} s={0.44} t={t} boca="feliz" mx={0.8} my={-0.4} />
        <Cifra x={250} y={Y0 - 200} s={96} k={1} c="#FFFFFF">70</Cifra>
        <Pila x={620} y={Y0} h={hG} w={280} />
        <Gota x={620} y={Y0 - hG - 76} s={0.54} t={t} toalla boca={t > tCa ? 'risa' : 'feliz'} mx={-0.3} my={0.2} />
        <Cifra x={620} y={Y0 - 260} s={88} k={kc} c="#FFFFFF">casi 100</Cifra>
        <Hucha x={870} y={1340} s={0.4} t={t} traga={golpe(t, tCa + 0.4, 0.4)} />
        <Vuela t={t} t0={tCa + 0.05} dur={0.35} a={{x: 700, y: Y0 - hG}} b={{x: 870, y: 1290}} alto={120} s={0.36} />
        <Chispas x={620} y={Y0 - H} k={prog(t, tAc, tAc + 0.4)} r={90} c="#FFF6DC" />
      </CamR>
      <Vin />
    </g>
  );
};

// e9 · «Mándaselo a quien cuenta calorías con calculadora.»
const EscEnvia: React.FC<E> = ({t, d, c}) => {
  const tMd = c('Mándaselo'), tCu = c('cuenta'), tCl = c('calculadora');
  const NUMS = ['165', '+31', '×2', '÷4', '=?', '72'];
  if (t < tCl) {
    return (
      <g>
        <Defs2 />
        <CamR z={lerp(1.0, 1.06, prog(t, 0, tCl))} fx={560} fy={1000}>
          <Salon t={t} />
          <Persona x={680} y={1330} s={0.72} t={t} boca="triste" mx={-0.3} my={0.6} cansa={0.4} camisa="#3FB8AE" mano={{x: -40 + Math.sin(t * 22) * 12, y: -130 - Math.abs(Math.sin(t * 22)) * 16}} manoIzq={{x: -140, y: -70}} />
          <Calcu x={610} y={1250} s={0.62} r={-6} pant={NUMS[Math.floor(t * 6) % NUMS.length]} />
          {NUMS.map((n, i) => { const q = ((t * 0.9 + i / NUMS.length) % 1); return <Txt key={i} x={600 + Math.sin(i * 2.3) * 160} y={960 - q * 420} s={52} c="#FFE9A0" o={Math.sin(q * Math.PI) * 0.9}>{n}</Txt>; })}
          <g transform="translate(250 1220) rotate(-8)">
            <rect x={-160} y={-300} width={320} height={600} rx={46} fill="#14231F" />
            <rect x={-140} y={-276} width={280} height={552} rx={30} fill="#164A34" />
            <Enzi x={0} y={-40} s={0.75} t={t} util="caja" alza={0.6} boca="risa" />
            <g transform={`translate(0 190) scale(${1 + golpe(t, tMd, 0.3) * 0.25})`}><circle r={52} fill="#FF6B4A" stroke={TI} strokeWidth={6} /><path d="M-20 -22 L26 0 L-20 22 L-12 0 Z" fill="#fff" /></g>
          </g>
          <EnvioVuela t={t} t0={tMd} t1={tMd + 0.85} de={{x: 250, y: 1000}} a={{x: 640, y: 1000}} alto={260} s0={0.6} s1={0.45} color="#FFD44A" rotulo="cuenta calorías" tRotulo={tCu} rotuloPos={{x: 600, y: 600}} rotuloColor="#FF6B4A"><Sobre /></EnvioVuela>
          <g transform="translate(980 1240)"><rect x={-40} y={-10} width={80} height={90} rx={14} fill="#FFF6DC" /><path d="M40 10 q30 0 30 24 q0 24 -30 24" stroke="#FFF6DC" strokeWidth={10} fill="none" /></g>
          <Vaho t={t} x={980} y={1210} w={60} n={4} alto={160} o={0.4} />
        </CamR>
        <Vin />
      </g>
    );
  }
  const ll = back(prog(t, tCl - 0.05, tCl + 0.2));
  return (
    <g>
      <Defs2 />
      <CamR z={lerp(1.0, 1.05, prog(t, tCl, d))} fx={560} fy={1060}>
        <Salon t={t} />
        <rect x={-200} y={-200} width={1480} height={2400} fill="#0A1A30" opacity={0.25} />
        <Persona x={640} y={1690} s={1.12} t={t} boca={t > tCl + 0.2 ? 'feliz' : 'o'} mx={-0.4} my={0.5} camisa="#3FB8AE" mano={{x: 30, y: -250}} manoIzq={{x: -190, y: -240}} />
        <Calcu x={560} y={1380} s={1.0} r={-4} pant="=?" />
        <g transform={`translate(560 ${lerp(900, 1240, ll)}) rotate(${(1 - ll) * 30}) scale(${0.9 * ll})`}><Sobre /></g>
        <Chispas x={560} y={1240} k={prog(t, tCl + 0.1, tCl + 0.45)} r={140} />
        {NUMS.map((n, i) => { const k = prog(t, tCl + 0.1, tCl + 0.6), a = i * 1.05 - 2.6; return k > 0 && k < 1 ? <Txt key={i} x={560 + Math.cos(a) * (120 + k * 300)} y={1240 + Math.sin(a) * (120 + k * 300)} s={52} c="#FFE9A0" o={1 - k}>{n}</Txt> : null; })}
      </CamR>
      <Vin />
    </g>
  );
};

// Encimera vista desde arriba (madera, tabla, luz de mañana)
const Encimera: React.FC<{t: number}> = ({t}) => (
  <g>
    <rect x={-600} y={-600} width={2280} height={3200} fill="url(#gMesa)" />
    <rect x={-600} y={-600} width={2280} height={3200} fill="#fff" filter="url(#madera)" opacity={0.6} />
    <g transform="translate(150 560) rotate(-14)"><rect x={-230} y={-130} width={460} height={260} rx={40} fill="url(#gTabla)" /><circle cx={190} cy={0} r={18} fill="#7A4A2A" /></g>
    <path d="M-200 300 L700 300 L1500 1700 L300 1700 Z" fill="#FFF6D0" opacity={0.18} />
    {Array.from({length: 7}, (_, i) => <ellipse key={i} cx={900 + Math.sin(t * 0.8 + i) * 14 + (i % 3) * 60} cy={520 + i * 40} rx={50} ry={18} fill="#1E3A1A" opacity={0.1} transform={`rotate(${30 + i * 20} ${900 + (i % 3) * 60} ${520 + i * 40})`} />)}
  </g>
);
const Lentejas: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <circle r={130} fill="#F4E8D0" /><circle r={104} fill="#C9A878" />
    {Array.from({length: 40}, (_, i) => { const a = rnd(i, 3) * Math.PI * 2, r = Math.sqrt(rnd(i, 4)) * 92; return <ellipse key={i} cx={Math.cos(a) * r} cy={Math.sin(a) * r} rx={14} ry={10} fill={i % 3 ? '#8A6A2A' : '#6A7A2A'} transform={`rotate(${rnd(i, 5) * 180} ${Math.cos(a) * r} ${Math.sin(a) * r})`} />; })}
    <path d="M-90 -50 Q-60 -100 0 -110" stroke="#fff" strokeWidth={10} fill="none" opacity={0.5} strokeLinecap="round" />
  </g>
);

// e10 · «Hoy, pon una proteína en cada plato: gasta más al digerirse.»
const EscRegla: React.FC<E> = ({t, d, c}) => {
  const tPr = c('proteína'), tCa = c('cada'), tPl = c('plato'), tGa = c('gasta'), tDi = c('digerirse');
  if (t < tGa) {
    const P3 = [{x: 290, y: 850, t0: tPr}, {x: 790, y: 850, t0: tCa}, {x: 540, y: 1290, t0: tPl}];
    return (
      <g>
        <Defs2 />
        <CamR z={lerp(1.08, 1.0, easeOut(prog(t, 0, tGa)))} fx={540} fy={1040}>
          <Encimera t={t} />
          <Lentejas x={140} y={1290} s={0.7} />
          <g transform="translate(900 1330) rotate(30)"><rect x={-10} y={-20} width={20} height={150} rx={10} fill="#C9D4DA" /><ellipse cx={0} cy={-50} rx={34} ry={46} fill="#E4ECF0" /></g>
          {[[870, 560], [940, 620], [820, 640]].map(([x, y], i) => <ellipse key={i} cx={x} cy={y} rx={36} ry={16} fill="#4C9A40" transform={`rotate(${i * 50} ${x} ${y})`} />)}
          {P3.map((p, i) => {
            const k = prog(t, p.t0 - 0.12, p.t0 + 0.08), aro = prog(t, p.t0 + 0.08, p.t0 + 0.3);
            return (
              <g key={i}>
                <Plato x={p.x} y={p.y} rx={190} ry={190} />
                {aro > 0 ? <circle cx={p.x} cy={p.y} r={205 + (1 - aro) * 30} fill="none" stroke="#5FD08A" strokeWidth={14} opacity={clamp(aro * 2)} /> : null}
                {k > 0 ? <g transform={`translate(${p.x} ${p.y - (1 - easeIn(k)) * 200}) scale(${lerp(1.4, 1, easeIn(k))})`}>
                  {i === 0 ? <Pollo x={0} y={-30} s={0.5} t={t} boca="risa" /> : i === 1 ? <Huevo x={0} y={0} s={0.62} t={t} boca="risa" /> : <Yogur x={0} y={0} s={0.6} t={t} boca="risa" />}
                </g> : null}
                <Chispas x={p.x} y={p.y} k={prog(t, p.t0 + 0.08, p.t0 + 0.4)} r={150} c="#BFFFD0" />
              </g>
            );
          })}
          <Enzi x={150} y={560} s={0.5} t={t} util="nada" alza={1} salta={Math.max(golpe(t, tPr + 0.1, 0.35), golpe(t, tCa + 0.1, 0.35), golpe(t, tPl + 0.1, 0.35))} boca="risa" mx={0.8} my={0.6} />
        </CamR>
        <Vin />
      </g>
    );
  }
  const ts = [tGa + 0.02, tGa + 0.2, tDi - 0.05, tDi + 0.15];
  return (
    <g>
      <Defs2 />
      <CamR z={lerp(1.0, 1.06, prog(t, tGa, d))} fx={540} fy={1040}>
        <Encimera t={t + 4} />
        <Plato x={500} y={1080} rx={340} ry={340} />
        <Vaho t={t} x={500} y={880} w={240} n={6} alto={300} o={0.45} />
        <Pollo x={500} y={980} s={0.95} t={t} boca="risa" mx={0.7} my={-0.2} />
        <Caja x={850} y={1380} s={0.55} abre={1} pant="+kcal" bote={Math.max(...ts.map((x) => golpe(t, x + 0.33, 0.2)))} />
        {ts.map((t0, j) => <Vuela key={j} t={t} t0={t0} dur={0.35} a={{x: 560, y: 920}} b={{x: 850, y: 1330}} alto={260} s={0.55} />)}
        <Pastilla x={540} y={600} texto="gasta más" k={prog(t, tGa - 0.05, tGa + 0.2)} c="#5FD08A" />
        <Enzi x={170} y={1400} s={0.7} t={t} util="caja" alza={1} salta={golpe(t, tDi, 0.4)} boca="risa" mx={1} my={-0.4} />
      </CamR>
      <Vin />
    </g>
  );
};

// e11 · «Apuntas cada gramo a mano y a la tercera noche lo dejas.»
const EscProblema: React.FC<E> = ({t, d, c}) => {
  const tGr = c('gramo'), tTe = c('tercera'), tNo = c('noche'), tDj = c('dejas');
  if (t < tTe) {
    return (
      <g>
        <Defs2 />
        <CamR z={lerp(1.0, 1.07, prog(t, 0, tTe))} fx={540} fy={1040}>
          <Cocina t={t} noche={1} mesa={1250} />
          <Reloj x={170} y={760} s={0.75} t={t} hora={10} />
          <Persona x={620} y={1260} s={0.82} t={t} boca="triste" mx={-0.5} my={0.8} cansa={0.6} cabeza={-8} camisa="#FF8A6A" item="lapiz" mano={{x: -180 + Math.sin(t * 26) * 16, y: 80 + Math.cos(t * 31) * 8}} manoIzq={{x: -110, y: -330}} />
          <Libreta x={450} y={1360} s={0.72} r={-4} lineas={1 + prog(t, 0, tTe) * 7} />
          <Bascula x={860} y={1330} s={0.58} t={t - tGr + 0.3} />
          <Calcu x={150} y={1380} s={0.5} r={-14} pant="165" />
          {[[90, 1490], [270, 1510], [700, 1500]].map(([x, y], i) => <g key={i} transform={`translate(${x} ${y})`}><path d={blob(40, 7, i + 3, 0.5)} fill="#F4EEE4" /><path d="M-20 -10 L10 6 L-4 20" stroke="#C9BFB0" strokeWidth={4} fill="none" /></g>)}
          {['31 g', '165', '6,3 g', '72'].map((n, i) => { const k = prog(t, tGr + i * 0.15, tGr + 0.9 + i * 0.15); return k > 0 && k < 1 ? <Txt key={i} x={380 + i * 70} y={1250 - k * 520} s={50} c="#FFE9A0" o={Math.sin(k * Math.PI)}>{n}</Txt> : null; })}
        </CamR>
        <Vin />
      </g>
    );
  }
  const cierra = easeIn(prog(t, tDj - 0.15, tDj));
  const despues = ease(prog(t, tDj, tDj + 0.25));
  const mano: P = t < tDj - 0.15 ? {x: -200 + Math.sin(t * 22) * 10, y: 40} : t < tDj ? {x: lerp(-200, -300, cierra), y: lerp(40, -40, Math.sin(cierra * Math.PI))} : {x: lerp(-300, 40, despues), y: lerp(-40, -540, despues)};
  return (
    <g>
      <Defs2 />
      <CamR z={lerp(1.0, 1.06, prog(t, tTe, d))} fx={540} fy={1060}>
        <Cocina t={t} noche={1} mesa={1380} />
        <rect x={-300} y={-300} width={1680} height={2400} fill="#050820" opacity={0.3} />
        {[0, 1, 2].map((i) => {
          const k = i < 2 ? 1 : prog(t, tNo - 0.05, tNo + 0.15);
          if (k <= 0) return null;
          return (
            <g key={i} transform={`translate(${210 + i * 230} 680) scale(${back(k)})`}>
              <rect x={-95} y={-110} width={190} height={220} rx={20} fill="#1C2656" stroke="#FFF2C4" strokeWidth={6} />
              <Luna x={0} y={-30} r={38} />
              <Txt x={0} y={86} s={50} c="#FFF2C4">{`${i + 1}`}</Txt>
              {i === 2 ? <path d="M-70 -90 L70 90 M70 -90 L-70 90" stroke="#FF5A4A" strokeWidth={14} strokeLinecap="round" opacity={prog(t, tDj, tDj + 0.1)} /> : null}
            </g>
          );
        })}
        <Persona x={760} y={1520} s={1.0} t={t} boca="triste" mx={-0.6} my={0.6} cansa={lerp(0.6, 1, despues)} cabeza={-6 - despues * 6} camisa="#FF8A6A" item={t < tDj ? 'lapiz' : 'nada'} mano={mano} manoIzq={{x: -140, y: -20}} />
        <Libreta x={380} y={1450} s={0.95} r={-3} lineas={7} cierra={cierra} />
        <Chispas x={380} y={1440} k={prog(t, tDj, tDj + 0.35)} r={220} c="#FFF6DC" />
        {t > tDj + 0.15 ? <g opacity={1 - prog(t, tDj + 0.5, d)}><path d={blob(50, 8, 4, 0.4)} transform={`translate(${620 - (t - tDj) * 120} ${1000 - (t - tDj) * 60})`} fill="#DDE6F0" opacity={0.6} /></g> : null}
      </CamR>
      <Vin />
    </g>
  );
};

// e12 · «Con Caluru calorías y proteína ya vienen contadas, y tú solo comes.»
const ICO: React.FC<{k: number; t: number}> = ({k, t}) => k === 0 ? <Pollo x={0} y={-14} s={0.2} t={t} /> : k === 1 ? <Yogur x={0} y={0} s={0.26} t={t} /> : <Huevo x={0} y={0} s={0.28} t={t} />;
const PantallaCena: React.FC<{t: number; tCal: number; tPro: number}> = ({t, tCal, tPro}) => (
  <g>
    <PantallaMacros t={t} tItems={-2} tBarras={-2}
      comidas={[{momento: 'Cena', nombre: 'Pechuga 100 g', kcal: '165 kcal', prot: '31 g', icono: <ICO k={0} t={t} />}, {nombre: 'Yogur griego', kcal: '100 kcal', prot: '17 g', icono: <ICO k={1} t={t} />}, {nombre: '1 huevo', kcal: '72 kcal', prot: '6 g', icono: <ICO k={2} t={t} />}]}
      barras={[{etiqueta: 'Calorías', valor: '337 kcal', k: 0.62, color: '#F7B733'}, {etiqueta: 'Proteína', valor: '54 g', k: 0.8, color: '#2F9468'}]} />
    {golpe(t, tCal, 0.5) > 0 ? <rect x={150} y={-370} width={170} height={520} rx={30} fill="none" stroke="#F7B733" strokeWidth={10} opacity={golpe(t, tCal, 0.5)} /> : null}
    {golpe(t, tPro, 0.5) > 0 ? <rect x={150} y={-310} width={170} height={520} rx={30} fill="none" stroke="#2F9468" strokeWidth={10} opacity={golpe(t, tPro, 0.5)} /> : null}
  </g>
);
const EscCaluru: React.FC<E> = ({t, d, c}) => {
  const tCa = c('calorías'), tPr = c('proteína'), tCo = c('contadas'), tCm = c('comes');
  if (t < tCo) {
    return (
      <g>
        <Defs2 />
        <CamR z={lerp(1.0, 1.05, prog(t, 0, tCo))} fx={560} fy={1000}>
          <Cocina t={t} noche={0} mesa={1250} />
          <circle cx={800} cy={620} r={420} fill="url(#cmHalo)" opacity={0.5} />
          <Persona x={830} y={1260} s={0.66} t={t} boca="feliz" mx={-0.8} my={0.3} camisa="#FF8A6A" item="cuchara" mano={{x: 90, y: 60}} manoIzq={{x: -120, y: 40}} />
          <Plato x={800} y={1400} rx={200} ry={60}><ellipse cx={-50} cy={-8} rx={80} ry={24} fill="#F6F1E2" /><ellipse cx={60} cy={-10} rx={70} ry={26} fill="#E9A055" /></Plato>
          <Vaho t={t} x={800} y={1340} w={200} n={5} alto={240} o={0.4} />
          <Libreta x={150} y={1450} s={0.42} r={-12} cierra={1} />
          <Movil x={400} y={980} s={0.6} id="cm12" titulo="Caluru" sub="Cena de hoy">
            <PantallaCena t={t} tCal={tCa} tPro={tPr} />
          </Movil>
          <Enzi x={650} y={680} s={0.4} t={t} util="nada" alza={1} boca="risa" mx={-0.6} />
          <Huevo x={620} y={1420} s={0.26} t={t} boca="risa" mx={-1} my={-0.6} />
        </CamR>
        <Vin />
      </g>
    );
  }
  const bocado = ease(prog(t, tCm - 0.35, tCm));
  const mano: P = {x: lerp(-170, -30, bocado), y: lerp(90, -340, bocado)};
  return (
    <g>
      <Defs2 />
      <CamR z={lerp(1.0, 1.05, prog(t, tCo, d))} fx={540} fy={1060}>
        <Cocina t={t} noche={0} mesa={1380} />
        <circle cx={760} cy={700} r={480} fill="url(#cmHalo)" opacity={0.6} />
        <Persona x={700} y={1400} s={1.0} t={t} boca={t > tCm ? 'risa' : 'feliz'} mx={-0.6} my={0.4} camisa="#FF8A6A" item="cuchara" mano={mano} manoIzq={{x: -100, y: 60}} />
        <Plato x={380} y={1480} rx={300} ry={90}><ellipse cx={-80} cy={-12} rx={110} ry={30} fill="#F6F1E2" /><ellipse cx={80} cy={-14} rx={100} ry={32} fill="#E9A055" /><ellipse cx={30} cy={-34} rx={40} ry={26} fill="#FFFFFF" /><circle cx={30} cy={-34} r={16} fill="#FFC93C" /></Plato>
        <Vaho t={t} x={380} y={1400} w={300} n={6} alto={300} o={0.45} />
        <Pastilla x={300} y={980} texto="165 kcal" k={prog(t, tCo - 0.05, tCo + 0.15)} c="#F7B733" />
        <Pastilla x={330} y={1110} texto="31 g proteína" k={prog(t, tCo + 0.1, tCo + 0.3)} c="#7CF0C0" />
        <Movil x={170} y={700} s={0.26} id="cm12b" titulo="Caluru">
          <PantallaCena t={t} tCal={-9} tPro={-9} />
        </Movil>
      </CamR>
      <Vin />
    </g>
  );
};

// e13 · «Si tienes iPhone, comenta APP y te envío Caluru.»
const EscCta: React.FC<E> = ({t, c}) => {
  const tIp = c('iPhone'), tCm = c('comenta'), tEn = c('envío');
  const salta = (i: number) => golpe(t, tEn + 0.25 + i * 0.05, 0.4) * 0.6;
  return (
    <g>
      <Defs2 />
      <CamR k={0} z={1} fx={540} fy={960}>
        <CtaFondo t={t} />
        <ComentarioAPP t={t} tCom={tCm} tApp={-1} tEnv={tEn} avatar={<Enzi x={0} y={12} s={0.42} t={t} util="nada" />} x={540} y={720} s={1} tema="claro" marco marcoY={985} tarjetaPos={{x: 540, y: 1100}} tarjetaDesde="derecha" />
        {golpe(t, tIp, 0.5) > 0 ? <path d={`M${lerp(0, 1100, prog(t, tIp, tIp + 0.5))} 440 l-140 1100 l60 0 l140 -1100 Z`} fill="#fff" opacity={0.35 * golpe(t, tIp, 0.5)} /> : null}
        <Pollo x={150} y={1360} s={0.46} t={t} boca="risa" mx={0.6} my={-0.6} r={salta(0) * -20} />
        <Huevo x={320} y={1420} s={0.42} t={t} boca="risa" mx={0.6} my={-0.8} />
        <Enzi x={540} y={1410} s={0.6} t={t} util="caja" alza={t > tEn ? 1 : 0.3} salta={salta(1)} boca="risa" my={-1} />
        <Yogur x={750} y={1420} s={0.4} t={t} boca="risa" mx={-0.6} my={-0.8} />
        <Gota x={905} y={1360} s={0.4} t={t} boca="risa" mx={-0.8} my={-0.6} />
        {Array.from({length: 14}, (_, i) => { const q = ((t * 0.5 + rnd(i, 9)) % 1); return <Moneda key={i} x={rnd(i, 8) * 1000 + 40} y={460 + q * 1100} s={0.35} r={t * 120 + i * 30} o={0.8 * Math.sin(q * Math.PI)} />; })}
      </CamR>
      <Vin />
    </g>
  );
};

export const tramos: Tramo[] = [
  {de: 0, a: 0, C: EscGancho},
  {de: 1, a: 1, C: EscPlato},
  {de: 2, a: 2, C: EscTrabajo},
  {de: 3, a: 3, C: EscIgual},
  {de: 4, a: 4, C: EscGrasa},
  {de: 5, a: 5, C: EscArroz},
  {de: 6, a: 6, C: EscPista},
  {de: 7, a: 7, C: EscTrio},
  {de: 8, a: 8, C: EscMontones},
  {de: 9, a: 9, C: EscEnvia},
  {de: 10, a: 10, C: EscRegla},
  {de: 11, a: 11, C: EscProblema},
  {de: 12, a: 12, C: EscCaluru},
  {de: 13, a: 13, C: EscCta},
];
