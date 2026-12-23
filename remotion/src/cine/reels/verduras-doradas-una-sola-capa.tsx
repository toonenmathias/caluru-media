import React from 'react';
import {Cam, Txt, Fuente, back, clamp, ease, easeIn, easeOut, golpe, lerp, prog, rnd, E, P, Tramo} from '../base';
import {LuzDefs, Vol, G, Sombra, Vaho, Vin, Cara, Boca, Rot, blob} from '../luz';
import {Movil, PantallaPlan, ComentarioAPP, EnvioVuela} from '../kit';

// ═════════════════════ Reel: verduras doradas, una sola capa (calabacín) ═════════════════════

const MisDefs: React.FC = () => (
  <defs>
    <Vol id="zuRod" b={9} s="#1E3A10" so={0.5} lo={0.55} e={0.6} ex={30} />
    <Vol id="zuGota" b={7} s="#0B4A86" so={0.45} lo={0.8} e={0.95} ex={40} />
    <Vol id="zuMetal" b={10} s="#1A0E08" so={0.55} lo={0.45} e={0.75} ex={30} />
    <Vol id="zuPiel" b={14} s="#8A4426" so={0.42} lo={0.45} e={0.3} ex={20} />
    <Vol id="zuTela" b={14} s="#141C34" so={0.5} lo={0.3} e={0.2} ex={20} tex={['0.035', 2]} />
    <Vol id="zuCel" b={12} s="#1E5A14" so={0.45} lo={0.5} e={0.5} ex={26} />
    <Vol id="zuCala" b={14} s="#0E2A08" so={0.55} lo={0.4} e={0.7} ex={34} tex={['0.05', 1.6]} />
    <G id="zuPielG" cx="50%" cy="50%" r="50%" c={[[0, '#6BA83E'], [0.84, '#4C8A2C'], [0.93, '#2C5A18'], [1, '#163410']]} />
    <G id="zuCarne" cx="42%" cy="38%" r="70%" c={[[0, '#FCFDE8'], [0.55, '#EEF3C6'], [1, '#C9DA8A']]} />
    <G id="zuDor" cx="42%" cy="38%" r="70%" c={[[0, '#FFE69A'], [0.55, '#F4B850'], [1, '#C8782A']]} />
    <G id="zuAgua" c={[[0, '#F0FCFF'], [0.35, '#9ADDF7'], [0.8, '#3DA2DA'], [1, '#1E6FAE']]} />
    <G id="zuSuelo" cx="45%" cy="40%" r="62%" c={[[0, '#4E443E'], [0.65, '#2B2421'], [1, '#120E0C']]} />
    <G id="zuAceite" cx="40%" cy="35%" r="60%" c={[[0, '#FFE7A0', 0.4], [0.5, '#F2B84A', 0.14], [1, '#F2B84A', 0]]} />
    <G id="zuLlama" cx="50%" cy="70%" r="60%" c={[[0, '#F2FAFF'], [0.4, '#6FBEFF'], [1, '#1E50E0', 0.2]]} />
    <G id="zuFuegoN" cx="50%" cy="75%" r="70%" c={[[0, '#FFF4B0'], [0.35, '#FFB43A'], [0.8, '#FF6A1A'], [1, '#E0400A', 0.3]]} />
    <G id="zuCalor" cx="50%" cy="50%" r="50%" c={[[0, '#FFB347', 0.55], [0.6, '#FF7A1E', 0.2], [1, '#FF5A10', 0]]} />
    <G id="zuFrio" cx="50%" cy="50%" r="50%" c={[[0, '#EAF8FF', 0.9], [0.5, '#9FD6FF', 0.35], [1, '#9FD6FF', 0]]} />
    <G id="zuLampara" cx="50%" cy="50%" r="50%" c={[[0, '#FFE2A0', 0.8], [0.5, '#FFB45A', 0.3], [1, '#FF9A3A', 0]]} />
    <G id="zuCelG" cx="40%" cy="35%" r="75%" c={[[0, '#E6F6C8'], [0.6, '#B6DA7E'], [1, '#7AAE48']]} />
    <G id="zuVerde" cx="50%" cy="40%" r="80%" c={[[0, '#3FAE74'], [0.6, '#1F7A4E'], [1, '#0B3A24']]} />
    <G id="zuNube" cx="45%" cy="40%" r="60%" c={[[0, '#FFFFFF', 0.97], [0.6, '#F2F6FA', 0.85], [1, '#DDE6EE', 0]]} />
    <G id="zuMercB" cx="38%" cy="32%" r="75%" c={[[0, '#FFB4A0'], [0.5, '#E8402E'], [1, '#8E1210']]} />
    <G id="zuLimon" cx="40%" cy="35%" r="75%" c={[[0, '#FFF9B0'], [0.6, '#FFE14A'], [1, '#D9A90E']]} />
    <G id="zuCebolla" cx="38%" cy="32%" r="78%" c={[[0, '#F6D2B0'], [0.5, '#C98A5A'], [1, '#7A4220']]} />
    <G id="zuHuevo" cx="38%" cy="30%" r="78%" c={[[0, '#FFFFFF'], [0.6, '#F6EBD8'], [1, '#D8C2A0']]} />
    <G id="zuHalo" cx="50%" cy="50%" r="50%" c={[[0, '#FFF2B0', 0.95], [0.45, '#FFD25A', 0.45], [1, '#FFB020', 0]]} />
    <linearGradient id="zuCobre" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#F8BC88" /><stop offset="0.45" stopColor="#C8682E" /><stop offset="1" stopColor="#7A3412" /></linearGradient>
    <linearGradient id="zuAcero" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#E2E6E8" /><stop offset="0.5" stopColor="#8A9399" /><stop offset="1" stopColor="#3E464B" /></linearGradient>
    <linearGradient id="zuNegra" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#6A625E" /><stop offset="0.5" stopColor="#2E2826" /><stop offset="1" stopColor="#0E0B0A" /></linearGradient>
    <linearGradient id="zuMadera" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#C07E46" /><stop offset="1" stopColor="#5E3216" /></linearGradient>
    <linearGradient id="zuMango" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#9A5A2A" /><stop offset="0.5" stopColor="#6A3A18" /><stop offset="1" stopColor="#3A1E0A" /></linearGradient>
    <linearGradient id="zuAzulejo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#F6F0E4" /><stop offset="1" stopColor="#CDBFA8" /></linearGradient>
    <linearGradient id="zuPiscina" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8AD6F4" stopOpacity="0.85" /><stop offset="1" stopColor="#1A5A96" stopOpacity="0.95" /></linearGradient>
    <linearGradient id="zuMerc" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#FF8A6A" /><stop offset="0.5" stopColor="#E0302A" /><stop offset="1" stopColor="#9A1414" /></linearGradient>
    <linearGradient id="zuNocheG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1C2440" /><stop offset="1" stopColor="#2E3048" /></linearGradient>
    <linearGradient id="zuCalidaG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#7A4426" /><stop offset="1" stopColor="#D08A48" /></linearGradient>
    <linearGradient id="zuNevera" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#F4F8FA" /><stop offset="1" stopColor="#AEB8BE" /></linearGradient>
    <linearGradient id="zuVidrio" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#FFFFFF" stopOpacity="0.7" /><stop offset="0.4" stopColor="#DDF2FA" stopOpacity="0.35" /><stop offset="1" stopColor="#FFFFFF" stopOpacity="0.6" /></linearGradient>
    <linearGradient id="zuOro" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFE38A" /><stop offset="1" stopColor="#D08A1E" /></linearGradient>
    <clipPath id="zuArriba"><path d="M-100 -100 L1180 -100 L1180 900 L-100 1120 Z" /></clipPath>
    <clipPath id="zuAbajo"><path d="M-100 1120 L1180 900 L1180 2100 L-100 2100 Z" /></clipPath>
    <clipPath id="zuLupa"><circle cx={0} cy={0} r={224} /></clipPath>
    <clipPath id="zuInset"><circle cx={0} cy={0} r={150} /></clipPath>
  </defs>
);

// ───────────────────────── piezas pequeñas ─────────────────────────
const Brillo: React.FC<{x: number; y: number; k: number; s?: number; c?: string}> = ({x, y, k, s = 1, c = '#FFE9A0'}) =>
  k <= 0 || k >= 1 ? null : <g transform={`translate(${x} ${y}) scale(${s * Math.sin(k * Math.PI)}) rotate(${k * 90})`}><path d="M0 -40 L9 -9 L40 0 L9 9 L0 40 L-9 9 L-40 0 L-9 -9 Z" fill={c} /></g>;

const Estallido: React.FC<{x: number; y: number; k: number; c?: string; r0?: number}> = ({x, y, k, c = '#FFE38A', r0 = 60}) =>
  k <= 0 ? null : <g transform={`translate(${x} ${y})`}>{Array.from({length: 10}, (_, i) => { const a = (i / 10) * Math.PI * 2, r = r0 + (1 - k) * 110; return <line key={i} x1={Math.cos(a) * r} y1={Math.sin(a) * r} x2={Math.cos(a) * (r + 46)} y2={Math.sin(a) * (r + 46)} stroke={c} strokeWidth={10} strokeLinecap="round" opacity={k} />; })}</g>;

// Rodaja de calabacín vista desde arriba (r = 100 a escala 1)
const SEM = Array.from({length: 10}, (_, i) => i);
const Rodaja: React.FC<{t: number; x: number; y: number; s?: number; r?: number; dor?: number; boca?: Boca; mx?: number; my?: number; moja?: number; sq?: number; cara?: boolean; fase?: number; fil?: boolean; o?: number}> = ({t, x, y, s = 1, r = 0, dor = 0, boca = 'feliz', mx = 0, my = 0, moja = 0, sq = 0, cara = true, fase = 0, fil = true, o = 1}) => {
  const resp = 1 + Math.sin(t * 3 + fase) * 0.025;
  return (
    <g transform={`translate(${x} ${y}) scale(${s * resp * (1 + sq * 0.14)} ${s * resp * (1 - sq * 0.14)})`} opacity={o}>
      <g transform={`rotate(${r})`} filter={fil ? 'url(#zuRod)' : undefined}>
        <circle r={100} fill="url(#zuPielG)" />
        {Array.from({length: 14}, (_, i) => { const a = (i / 14) * Math.PI * 2 + rnd(i, 2); return <circle key={i} cx={Math.cos(a) * 95} cy={Math.sin(a) * 95} r={2.5} fill="#B8D88A" opacity={0.7} />; })}
        <circle r={90} fill="#CFE08E" />
        <circle r={86} fill="url(#zuCarne)" />
        {dor > 0 ? <circle r={88} fill="url(#zuDor)" opacity={dor} /> : null}
        <circle r={46} fill={dor > 0.5 ? '#B86E22' : '#D9E59E'} opacity={dor > 0.5 ? 0.5 * dor : 0.7} />
        {SEM.map((i) => { const a = (i / 10) * Math.PI * 2; return <ellipse key={i} cx={Math.cos(a) * 30} cy={Math.sin(a) * 30} rx={10} ry={5.5} transform={`rotate(${(a * 180) / Math.PI} ${Math.cos(a) * 30} ${Math.sin(a) * 30})`} fill={dor > 0.6 ? '#F0C070' : '#FAF8DC'} stroke={dor > 0.6 ? '#A0601C' : '#AFC070'} strokeWidth={2} />; })}
        {dor > 0 ? Array.from({length: 8}, (_, i) => <ellipse key={`m${i}`} cx={(rnd(i, 11) - 0.5) * 120} cy={(rnd(i, 12) - 0.5) * 120} rx={10 + rnd(i, 13) * 14} ry={7 + rnd(i, 14) * 8} fill="#A85A18" opacity={0.3 * dor} />) : null}
      </g>
      <path d="M-62 -48 Q-40 -72 -8 -78" stroke="#fff" strokeWidth={9} fill="none" strokeLinecap="round" opacity={0.55 + moja * 0.3} />
      {moja > 0 ? Array.from({length: 7}, (_, i) => <g key={`w${i}`} opacity={moja}><circle cx={(rnd(i, 21) - 0.5) * 140} cy={(rnd(i, 22) - 0.5) * 140} r={6 + rnd(i, 23) * 7} fill="#BFEAFF" opacity={0.7} /><circle cx={(rnd(i, 21) - 0.5) * 140 - 2} cy={(rnd(i, 22) - 0.5) * 140 - 3} r={2.5} fill="#fff" /></g>) : null}
      {cara ? <Cara t={t + fase} y={-10} s={0.4} mx={mx} my={my} boca={boca} r={r * 0.05} /> : null}
    </g>
  );
};

// Rodaja en tres cuartos (para la sartén en corte, la mesa y el cuenco)
const Rodaja3D: React.FC<{t: number; x: number; y: number; s?: number; r?: number; dor?: number; boca?: Boca; mx?: number; my?: number; sq?: number; fase?: number; cara?: boolean; sudor?: number; brazos?: number}> = ({t, x, y, s = 1, r = 0, dor = 0, boca = 'feliz', mx = 0, my = 0, sq = 0, fase = 0, cara = true, sudor = 0, brazos = 0}) => (
  <g transform={`translate(${x} ${y + Math.sin(t * 3 + fase) * 3}) rotate(${r}) scale(${s * (1 + sq * 0.15)} ${s * (1 - sq * 0.25)})`}>
    {brazos > 0 ? [-1, 1].map((l) => { const w = Math.sin(t * 12 + fase + l) * 18; return <g key={`b${l}`}><path d={`M${l * 88} 6 Q${l * 130} -20 ${l * 120 + w} ${-100 * brazos}`} stroke="#2C5A18" strokeWidth={14} fill="none" strokeLinecap="round" /><circle cx={l * 120 + w} cy={-100 * brazos} r={14} fill="#6BA83E" /></g>; }) : null}
    <path d="M-100 0 L-100 26 A100 46 0 0 0 100 26 L100 0 Z" fill="#2C5A18" />
    <path d="M-100 8 L-100 26 A100 46 0 0 0 100 26 L100 8" fill="none" stroke="#5E9A38" strokeWidth={4} opacity={0.6} />
    <g transform="scale(1 0.46)" filter="url(#zuRod)">
      <circle r={100} fill="url(#zuPielG)" />
      <circle r={90} fill="#CFE08E" />
      <circle r={86} fill="url(#zuCarne)" />
      {dor > 0 ? <circle r={88} fill="url(#zuDor)" opacity={dor} /> : null}
      {SEM.map((i) => { const a = (i / 10) * Math.PI * 2; return <ellipse key={i} cx={Math.cos(a) * 30} cy={Math.sin(a) * 30} rx={10} ry={6} fill={dor > 0.6 ? '#F0C070' : '#FAF8DC'} stroke="#AFC070" strokeWidth={2} />; })}
    </g>
    <path d="M-60 -22 Q-30 -36 4 -38" stroke="#fff" strokeWidth={7} fill="none" strokeLinecap="round" opacity={0.6} />
    {cara ? <Cara t={t + fase} y={-14} s={0.3} mx={mx} my={my} boca={boca} /> : null}
    {sudor > 0 ? [0, 1].map((i) => { const k = (t * 1.4 + i * 0.5 + fase) % 1; return <path key={i} d="M0 -14 C5 -6 9 0 9 5 C9 11 4 14 0 14 C-4 14 -9 11 -9 5 C-9 0 -5 -6 0 -14 Z" transform={`translate(${-70 + i * 140} ${-30 + k * 50}) scale(1.4)`} fill="#9FE0FF" opacity={sudor * (1 - k)} />; }) : null}
  </g>
);

// Gota de agua con carita
const GOTA = 'M0 -72 C18 -44 48 -12 48 18 C48 48 26 66 0 66 C-26 66 -48 48 -48 18 C-48 -12 -18 -44 0 -72 Z';
const Gota: React.FC<{t: number; x: number; y: number; s?: number; r?: number; boca?: Boca; mx?: number; my?: number; alas?: number; casco?: boolean; brazos?: number; saluda?: boolean; fase?: number; estira?: number; gafas?: boolean}> = ({t, x, y, s = 1, r = 0, boca = 'feliz', mx = 0, my = 0, alas = 0, casco = false, brazos = 0, saluda = false, fase = 0, estira = 0, gafas = false}) => {
  const ala = Math.sin(t * 22 + fase) * 18;
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s * (1 - estira * 0.35)} ${s * (1 + estira * 0.6)})`}>
      {alas > 0 ? [-1, 1].map((l) => (
        <g key={l} transform={`translate(${l * 40} -6) rotate(${l * (20 + ala)})`} opacity={alas}>
          <ellipse cx={l * 42} cy={-10} rx={46} ry={26} fill="url(#zuNube)" />
          <ellipse cx={l * 70} cy={-24} rx={30} ry={20} fill="url(#zuNube)" />
        </g>
      )) : null}
      {brazos > 0 ? [-1, 1].map((l) => {
        const up = saluda && l > 0 ? -60 + Math.sin(t * 12 + fase) * 16 : -10 * brazos;
        return <g key={`b${l}`}><path d={`M${l * 40} 20 Q${l * 66} 14 ${l * 74} ${up}`} stroke="#3DA2DA" strokeWidth={11} fill="none" strokeLinecap="round" /><circle cx={l * 74} cy={up} r={10} fill="#9ADDF7" stroke="#2A8CCB" strokeWidth={3} /></g>;
      }) : null}
      <g filter="url(#zuGota)"><path d={GOTA} fill="url(#zuAgua)" /></g>
      <ellipse cx={-18} cy={-18} rx={9} ry={18} fill="#fff" opacity={0.75} transform="rotate(20 -18 -18)" />
      <Cara t={t + fase} y={12} s={0.27} mx={mx} my={my} boca={boca} />
      {gafas ? <g><rect x={-38} y={-6} width={76} height={34} rx={14} fill="#7FE0FF" opacity={0.45} stroke="#E8562A" strokeWidth={6} /><path d="M-40 8 L-50 8 M40 8 L50 8" stroke="#E8562A" strokeWidth={6} /></g> : null}
      {casco ? <g><path d="M-44 -18 C-44 -64 44 -64 44 -18 Z" fill="#FFC83A" stroke="#B07A10" strokeWidth={4} /><rect x={-52} y={-22} width={104} height={12} rx={6} fill="#FFB020" /><circle cx={0} cy={-58} r={7} fill="#fff" opacity={0.8} /></g> : null}
    </g>
  );
};

// Nube de vapor (con cara opcional)
const Nube: React.FC<{t: number; x: number; y: number; s?: number; o?: number; cara?: Boca; fase?: number; mx?: number; my?: number}> = ({t, x, y, s = 1, o = 1, cara, fase = 0, mx = 0, my = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s * (1 + Math.sin(t * 4 + fase) * 0.05)})`} opacity={o}>
    {[[-44, 10, 44], [0, -16, 56], [46, 8, 46], [0, 26, 48], [-22, -4, 40]].map(([a, b, r], i) => <circle key={i} cx={a} cy={b} r={r} fill="url(#zuNube)" />)}
    {cara ? <Cara t={t + fase} y={0} s={0.24} boca={cara} mx={mx} my={my} /> : null}
  </g>
);

// Calabacín entero tumbado
const CALA = 'M-260 -20 C-250 -60 -160 -64 -40 -58 C80 -54 200 -62 252 -36 C280 -20 280 22 252 38 C200 62 80 56 -40 58 C-160 62 -250 58 -260 20 Z';
const Calabacin: React.FC<{t: number; x: number; y: number; s?: number; r?: number; boca?: Boca; mx?: number; my?: number; cara?: boolean; brazos?: number; fase?: number}> = ({t, x, y, s = 1, r = 0, boca = 'feliz', mx = 0, my = 0, cara = true, brazos = 0, fase = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${r + Math.sin(t * 2 + fase) * 1.5}) scale(${s})`}>
    <Sombra x={0} y={64} rx={250} ry={22} />
    {brazos > 0 ? [-1, 1].map((l) => { const w = Math.sin(t * 10 + fase + l) * 20 * brazos; return <g key={l}><path d={`M${l * 120} -30 Q${l * 160} -90 ${l * 150 + w} -130`} stroke="#2E5A1C" strokeWidth={14} fill="none" strokeLinecap="round" /><circle cx={l * 150 + w} cy={-130} r={14} fill="#5C9A34" /></g>; }) : null}
    <g filter="url(#zuCala)">
      <path d={CALA} fill="#2F6A1E" />
      {[-30, -10, 12, 32].map((yy, i) => <path key={i} d={`M-230 ${yy * 0.9} C-100 ${yy * 1.1} 100 ${yy * 1.1} 240 ${yy * 0.7}`} stroke={i % 2 ? '#5E9C3A' : '#244E14'} strokeWidth={7} fill="none" opacity={0.6} strokeDasharray="30 14" />)}
      {Array.from({length: 22}, (_, i) => <circle key={i} cx={-220 + rnd(i, 3) * 450} cy={(rnd(i, 4) - 0.5) * 80} r={2.5 + rnd(i, 5) * 2} fill="#B6D88A" opacity={0.7} />)}
    </g>
    <path d="M-262 -16 L-300 -26 L-312 0 L-300 26 L-262 16 Z" fill="#6A7A3A" />
    <path d="M-300 -26 L-312 0 L-300 26" stroke="#3A4A1A" strokeWidth={5} fill="none" />
    <ellipse cx={262} cy={0} rx={12} ry={18} fill="#8A9A4A" />
    <path d="M-200 -40 C-100 -50 60 -48 200 -42" stroke="#fff" strokeWidth={9} fill="none" opacity={0.35} strokeLinecap="round" />
    {cara ? <Cara t={t + fase} x={40} y={-14} s={0.36} mx={mx} my={my} boca={boca} /> : null}
  </g>
);

// Sartén vista desde arriba
type TipoS = 'negra' | 'cobre' | 'alu';
const ARO: Record<TipoS, string> = {negra: 'url(#zuNegra)', cobre: 'url(#zuCobre)', alu: 'url(#zuAcero)'};
const Sarten: React.FC<{x: number; y: number; R: number; tipo?: TipoS; mango?: number}> = ({x, y, R, tipo = 'negra', mango = -18}) => (
  <g transform={`translate(${x} ${y})`}>
    <ellipse cx={20} cy={30} rx={R + 30} ry={R + 30} fill="#000" opacity={0.4} />
    <g transform={`rotate(${mango})`}>
      <rect x={R - 30} y={-26} width={120} height={52} rx={14} fill={ARO[tipo]} />
      <rect x={R + 70} y={-38} width={340} height={76} rx={36} fill={tipo === 'negra' ? 'url(#zuMango)' : ARO[tipo]} />
      <rect x={R + 90} y={-26} width={300} height={12} rx={6} fill="#fff" opacity={0.18} />
    </g>
    <g filter="url(#zuMetal)"><circle r={R} fill={ARO[tipo]} /></g>
    <circle r={R - 28} fill="url(#zuSuelo)" />
    <circle r={R - 28} fill="url(#zuAceite)" />
    <path d={`M${-R * 0.7} ${-R * 0.55} A${R - 12} ${R - 12} 0 0 1 ${R * 0.2} ${-R * 0.95}`} stroke="#fff" strokeWidth={10} fill="none" opacity={0.3} strokeLinecap="round" />
  </g>
);

// Corona de llamas azules que asoman alrededor de la sartén
const Corona: React.FC<{t: number; x: number; y: number; R: number; k?: number; n?: number}> = ({t, x, y, R, k = 1, n = 24}) => (
  <g>{Array.from({length: n}, (_, i) => {
    const a = (i / n) * Math.PI * 2, f = 0.75 + 0.25 * Math.sin(t * 14 + i * 2.3), L = (46 + 26 * rnd(i, 9)) * f * k;
    return <path key={i} transform={`translate(${x + Math.cos(a) * (R - 4)} ${y + Math.sin(a) * (R - 4)}) rotate(${(a * 180) / Math.PI + 90})`} d={`M-16 0 Q-12 ${-L * 0.6} 0 ${-L} Q12 ${-L * 0.6} 16 0 Z`} fill="url(#zuLlama)" />;
  })}</g>
);

// Sartén en tres cuartos: children = lo que hay dentro (coordenadas locales, centro del fondo)
const Sarten34: React.FC<{x: number; y: number; s?: number; tipo?: TipoS; mango?: number; children?: React.ReactNode; r?: number}> = ({x, y, s = 1, tipo = 'negra', mango = 1, children, r = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <Sombra x={0} y={96} rx={320} ry={46} />
    <g transform={`scale(${mango} 1)`}>
      <rect x={230} y={-10} width={90} height={36} rx={10} fill={ARO[tipo]} transform="rotate(-8)" />
      <rect x={310} y={-34} width={300} height={56} rx={28} fill={tipo === 'negra' ? 'url(#zuMango)' : ARO[tipo]} transform="rotate(-8)" />
    </g>
    <g filter="url(#zuMetal)">
      <path d="M-262 0 L-232 64 Q0 120 232 64 L262 0 Z" fill={ARO[tipo]} />
      <ellipse rx={262} ry={100} fill={ARO[tipo]} />
    </g>
    <ellipse rx={238} ry={86} fill="url(#zuSuelo)" />
    <ellipse rx={238} ry={86} fill="url(#zuAceite)" />
    {children}
    <path d="M-262 0 A262 100 0 0 0 262 0 L238 0 A238 86 0 0 1 -238 0 Z" fill={ARO[tipo]} />
    <path d="M-200 52 Q0 100 200 52" stroke="#fff" strokeWidth={6} fill="none" opacity={0.3} strokeLinecap="round" />
  </g>
);

// Termómetro de cocina con carita en el bulbo (origen en el centro del bulbo). tope: y del mercurio (negativo)
const Termo: React.FC<{t: number; x: number; y: number; s?: number; tope: number; boca?: Boca; mx?: number; my?: number; r?: number; brillo100?: number}> = ({t, x, y, s = 1, tope, boca = 'o', mx = 0, my = -1, r = 0, brillo100 = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <rect x={-60} y={-720} width={120} height={700} rx={60} fill="#EAF6FA" opacity={0.92} />
    <rect x={-24} y={tope} width={48} height={-tope + 10} fill="url(#zuMerc)" />
    <rect x={-24} y={-690} width={48} height={680} rx={24} fill="none" stroke="#9FB8C4" strokeWidth={4} />
    {Array.from({length: 11}, (_, i) => <line key={i} x1={30} x2={i % 2 ? 50 : 62} y1={-120 - i * 52} y2={-120 - i * 52} stroke="#4A5A64" strokeWidth={5} />)}
    <line x1={-66} x2={66} y1={-536} y2={-536} stroke="#E8402E" strokeWidth={8 + brillo100 * 8} opacity={0.6 + brillo100 * 0.4} />
    <rect x={-60} y={-720} width={120} height={700} rx={60} fill="url(#zuVidrio)" />
    <g filter="url(#zuGota)"><circle r={100} fill="url(#zuMercB)" /></g>
    <ellipse cx={-36} cy={-40} rx={22} ry={14} fill="#fff" opacity={0.6} />
    <Cara t={t} y={-4} s={0.44} boca={boca} mx={mx} my={my} />
  </g>
);

// Persona de dibujo (origen en la base del cuello). Brazos opcionales: manos en coordenadas locales
const PIEL = '#F2BE94';
const brazo = (a: P, b: P, lado: number) => { const m = {x: (a.x + b.x) / 2 + lado * 60, y: (a.y + b.y) / 2 + 40}; return `M${a.x} ${a.y} Q${m.x} ${m.y} ${b.x} ${b.y}`; };
const Persona: React.FC<{t: number; x: number; y: number; s?: number; manoI?: P; manoD?: P; brazos?: boolean; boca?: Boca; ojeras?: number; ceno?: number; mx?: number; my?: number; ropa?: string; raya?: string; pelo?: string; gorro?: boolean; hombros?: number; frio?: number; r?: number; delante?: React.ReactNode}> = ({t, x, y, s = 1, manoI = {x: -190, y: 520}, manoD = {x: 190, y: 520}, brazos = true, boca = 'feliz', ojeras = 0, ceno = 0, mx = 0, my = 0, ropa = '#5A7AB8', raya = '#AFC4EC', pelo = '#3A2418', gorro = false, hombros = 0, frio = 0, r = 0, delante}) => {
  const hb = hombros * 22, sI = {x: -150, y: 80 + hb}, sD = {x: 150, y: 80 + hb};
  const respira = Math.sin(t * 2.4) * 4;
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
      <g transform={`translate(0 ${respira * 0.5})`}>
        <g filter="url(#zuTela)">
          <path d={`M-160 ${60 + hb} Q-205 ${74 + hb} -218 210 L-240 760 L240 760 L218 210 Q205 ${74 + hb} 160 ${60 + hb} Q80 ${34 + hb} 0 ${40 + hb} Q-80 ${34 + hb} -160 ${60 + hb} Z`} fill={ropa} />
        </g>
        {[-150, -90, -30, 30, 90, 150].map((xx) => <path key={xx} d={`M${xx} ${120 + hb} L${xx * 1.08} 760`} stroke={raya} strokeWidth={14} opacity={0.4} />)}
        <path d={`M-60 ${44 + hb} L0 ${120 + hb} L60 ${44 + hb}`} stroke={raya} strokeWidth={12} fill="none" strokeLinejoin="round" />
      </g>
      <rect x={-40} y={-50} width={80} height={110} rx={20} fill="#D8996E" />
      <g transform={`translate(0 ${respira * 0.3})`}>
        <g filter="url(#zuPiel)">
          <ellipse cx={-132} cy={-160} rx={24} ry={34} fill={PIEL} />
          <ellipse cx={132} cy={-160} rx={24} ry={34} fill={PIEL} />
          <circle cx={0} cy={-165} r={136} fill={PIEL} />
        </g>
        {!gorro ? <path d="M-140 -170 C-150 -320 150 -320 140 -170 C128 -232 70 -258 10 -246 C-30 -270 -110 -250 -140 -170 Z" fill={pelo} /> : null}
        <Cara t={t} y={-172} s={0.5} mx={mx} my={my} boca={boca} />
        {ojeras > 0 ? [-1, 1].map((l) => <path key={l} d={`M${l * 50} -142 Q${l * 31} -130 ${l * 12} -142`} stroke="#8A5A8A" strokeWidth={7} fill="none" opacity={0.7 * ojeras} strokeLinecap="round" />) : null}
        {[-1, 1].map((l) => <path key={`c${l}`} d={`M${l * 58} -216 L${l * 12} ${-210 + ceno * 14}`} stroke={pelo} strokeWidth={10} strokeLinecap="round" />)}
        {gorro ? <g transform="rotate(14 0 -200)"><path d="M-146 -196 C-140 -340 140 -340 146 -196 Z" fill="#E2553A" /><rect x={-152} y={-214} width={304} height={40} rx={20} fill="#B8382A" /><circle cx={0} cy={-338} r={32} fill="#F4EEDD" />{[-90, -30, 30, 90].map((xx) => <path key={xx} d={`M${xx} -222 L${xx * 0.6} -320`} stroke="#B8382A" strokeWidth={6} opacity={0.5} />)}</g> : null}
        {frio > 0 ? <circle cx={-40} cy={-170} r={170} fill="#8FC8FF" opacity={0.22 * frio} /> : null}
      </g>
      {delante}
      {brazos ? [[sI, manoI, -1], [sD, manoD, 1]].map(([a, b, l], i) => (
        <g key={i}>
          <path d={brazo(a as P, b as P, l as number)} stroke={ropa} strokeWidth={66} fill="none" strokeLinecap="round" />
          <path d={brazo(a as P, b as P, l as number)} stroke={raya} strokeWidth={10} fill="none" strokeLinecap="round" opacity={0.3} strokeDasharray="20 40" />
          <g filter="url(#zuPiel)"><circle cx={(b as P).x} cy={(b as P).y} r={36} fill={PIEL} /></g>
          <ellipse cx={(b as P).x - (l as number) * 26} cy={(b as P).y - 18} rx={12} ry={18} fill={PIEL} transform={`rotate(${(l as number) * -30} ${(b as P).x - (l as number) * 26} ${(b as P).y - 18})`} />
        </g>
      )) : null}
    </g>
  );
};

// ───────────────────────── fondos ─────────────────────────
const Fogon: React.FC<{t: number; calor?: number}> = ({t, calor = 0.6}) => (
  <g>
    <rect x={-500} y={-500} width={2080} height={3000} fill="#3A2A20" />
    {Array.from({length: 44}, (_, i) => { const col = i % 11, fila = Math.floor(i / 11); return <rect key={i} x={-260 + col * 160 + (fila % 2) * 80} y={20 + fila * 112} width={150} height={102} rx={10} fill="url(#zuAzulejo)" opacity={0.6 - fila * 0.08} />; })}
    <ellipse cx={540} cy={260} rx={760} ry={320} fill="url(#zuLampara)" opacity={0.7} />
    <rect x={-500} y={480} width={2080} height={2200} fill="#26201C" />
    <rect x={-500} y={466} width={2080} height={24} fill="#A08A72" opacity={0.6} />
    {Array.from({length: 34}, (_, i) => <line key={i} x1={-500} x2={1580} y1={520 + i * 48} y2={520 + i * 48} stroke="#fff" opacity={0.025} strokeWidth={3} />)}
    <g stroke="#0A0706" strokeWidth={32} strokeLinecap="round" fill="none"><path d="M70 560 V1720 M1010 560 V1720 M20 600 H1060 M20 1660 H1060" /></g>
    <g stroke="#5A4C42" strokeWidth={6} strokeLinecap="round" fill="none" opacity={0.7}><path d="M62 570 V1710 M1002 570 V1710 M30 592 H1050 M30 1652 H1050" /></g>
    <ellipse cx={540} cy={1010} rx={620} ry={620} fill="url(#zuCalor)" opacity={calor} />
    {Array.from({length: 14}, (_, i) => { const q = (t * (0.3 + rnd(i, 7) * 0.3) + rnd(i, 8)) % 1; return <circle key={`e${i}`} cx={rnd(i, 9) * 1080} cy={1600 - q * 1100} r={3 + rnd(i, 10) * 4} fill="#FFB45A" opacity={0.5 * Math.sin(q * Math.PI)} />; })}
  </g>
);

const Bistro: React.FC<{t: number; mesa?: number; oscuro?: number}> = ({t, mesa = 1250, oscuro = 0}) => (
  <g>
    <rect x={-500} y={-500} width={2080} height={3000} fill="#2B1810" />
    {Array.from({length: 13 * 16}, (_, i) => { const col = i % 13, fila = Math.floor(i / 13), y = -120 + fila * 70; return y < mesa ? <rect key={i} x={-220 + col * 132 + (fila % 2) * 66} y={y} width={126} height={64} rx={9} fill="url(#zuAzulejo)" opacity={0.85} /> : null; })}
    <rect x={-500} y={-500} width={2080} height={3000} fill="#FF8A3A" opacity={0.14} />
    <ellipse cx={540} cy={180} rx={700} ry={520} fill="url(#zuLampara)" opacity={0.8} />
    <line x1={-200} x2={1280} y1={250} y2={250} stroke="#4A2A14" strokeWidth={14} />
    {[110, 330, 760, 970].map((xx, i) => {
      const w = Math.sin(t * 1.6 + i) * 3;
      return (
        <g key={i} transform={`rotate(${w} ${xx} 250)`}>
          <line x1={xx} x2={xx} y1={250} y2={300} stroke="#3A2010" strokeWidth={6} />
          <path d={`M${xx - 80 - i * 6} 300 L${xx + 80 + i * 6} 300 L${xx + 66} ${400 + i * 10} Q${xx} ${430 + i * 10} ${xx - 66} ${400 + i * 10} Z`} fill="url(#zuCobre)" />
          <path d={`M${xx - 60} 320 L${xx - 50} 380`} stroke="#FFE0C0" strokeWidth={8} opacity={0.5} strokeLinecap="round" />
        </g>
      );
    })}
    <rect x={-60} y={720} width={330} height={20} fill="#5A3418" />
    {[0, 1, 2].map((i) => <g key={i}><rect x={-20 + i * 100} y={600 - i * 16} width={74} height={120 + i * 16} rx={16} fill={['#C9A06A', '#9AB86A', '#D96A4A'][i]} opacity={0.85} /><rect x={-14 + i * 100} y={592 - i * 16} width={62} height={20} rx={6} fill="#6A4A2A" /></g>)}
    <rect x={800} y={720} width={340} height={20} fill="#5A3418" />
    {[0, 1, 2].map((i) => <g key={`b${i}`}><rect x={830 + i * 90} y={560 + (i % 2) * 30} width={56} height={160 - (i % 2) * 30} rx={20} fill={['#3A6A3A', '#8A2A2A', '#C8A040'][i]} opacity={0.8} /></g>)}
    <rect x={-500} y={mesa} width={2080} height={1200} fill="url(#zuMadera)" />
    <rect x={-500} y={mesa - 12} width={2080} height={28} fill="#E0A468" />
    {Array.from({length: 9}, (_, i) => <path key={`v${i}`} d={`M-100 ${mesa + 60 + i * 70} Q540 ${mesa + 40 + i * 70 + Math.sin(i) * 20} 1180 ${mesa + 70 + i * 70}`} stroke="#4A2410" strokeWidth={4} fill="none" opacity={0.3} />)}
    {oscuro > 0 ? <rect x={-500} y={-500} width={2080} height={3000} fill="#120804" opacity={oscuro} /> : null}
  </g>
);

// Cocina de casa: noche fría (calida 0) o cálida (calida 1). nevera: puerta abierta 0..1, luzN: luz de la nevera
const Casa: React.FC<{t: number; calida?: number; nevera?: number; luzN?: number; reloj?: number}> = ({t, calida = 0, nevera = 0, luzN = 0, reloj = 0}) => (
  <g>
    <rect x={-500} y={-500} width={2080} height={3000} fill="url(#zuNocheG)" />
    {calida > 0 ? <rect x={-500} y={-500} width={2080} height={3000} fill="url(#zuCalidaG)" opacity={calida} /> : null}
    {Array.from({length: 9}, (_, i) => <line key={i} x1={-500} x2={1580} y1={40 + i * 150} y2={40 + i * 150} stroke="#fff" opacity={0.04} strokeWidth={4} />)}
    <g>
      <rect x={560} y={470} width={250} height={300} rx={14} fill="#5A3A26" />
      <rect x={576} y={486} width={218} height={268} rx={8} fill={calida > 0.5 ? '#2A2050' : '#0E1430'} />
      <circle cx={740} cy={540} r={30} fill="#F6F0D0" opacity={0.9} />
      <circle cx={752} cy={532} r={26} fill={calida > 0.5 ? '#2A2050' : '#0E1430'} />
      {Array.from({length: 6}, (_, i) => <circle key={i} cx={600 + rnd(i, 4) * 170} cy={510 + rnd(i, 5) * 220} r={3 + 2 * Math.sin(t * 4 + i)} fill="#fff" opacity={0.7} />)}
      <rect x={681} y={486} width={8} height={268} fill="#5A3A26" /><rect x={576} y={616} width={218} height={8} fill="#5A3A26" />
    </g>
    <g transform={`translate(930 560) scale(${1 + reloj * 0.15})`}>
      <circle r={86} fill="#F4EEDD" stroke="#5A3A26" strokeWidth={12} />
      {Array.from({length: 12}, (_, i) => <line key={i} x1={Math.cos((i / 12) * Math.PI * 2) * 64} y1={Math.sin((i / 12) * Math.PI * 2) * 64} x2={Math.cos((i / 12) * Math.PI * 2) * 74} y2={Math.sin((i / 12) * Math.PI * 2) * 74} stroke="#3A2A20" strokeWidth={5} />)}
      <line x1={0} y1={0} x2={-50} y2={0} stroke="#2A1A10" strokeWidth={10} strokeLinecap="round" />
      <line x1={0} y1={0} x2={0} y2={-64} stroke="#2A1A10" strokeWidth={7} strokeLinecap="round" />
      <circle r={9} fill="#C8382A" />
    </g>
    {calida > 0 ? <g opacity={calida}><line x1={330} y1={-100} x2={330} y2={330} stroke="#2A1A10" strokeWidth={6} /><path d="M250 330 L410 330 L380 260 L280 260 Z" fill="#E8A040" /><ellipse cx={330} cy={420} rx={420} ry={300} fill="url(#zuLampara)" opacity={0.9} /></g> : null}
    <rect x={-500} y={1640} width={2080} height={800} fill={calida > 0.5 ? '#6A3E22' : '#1A1C2A'} />
    {Array.from({length: 10}, (_, i) => <line key={`s${i}`} x1={-200 + i * 160} y1={1640} x2={-400 + i * 200} y2={2100} stroke="#000" opacity={0.2} strokeWidth={4} />)}
    {/* nevera */}
    <g>
      <g filter="url(#zuMetal)"><rect x={30} y={450} width={420} height={1260} rx={36} fill="url(#zuNevera)" /></g>
      {nevera > 0 ? (
        <g>
          <rect x={56} y={480} width={368} height={1200} rx={20} fill={luzN > 0 ? '#EAF6FF' : '#2A3040'} />
          {luzN > 0 ? <rect x={56} y={480} width={368} height={1200} rx={20} fill="#2A3040" opacity={1 - luzN} /> : null}
          {[760, 1040, 1320].map((yy) => <rect key={yy} x={60} y={yy} width={360} height={12} fill="#BFD8E6" opacity={0.9} />)}
          <Calabacin t={t} x={240} y={725} s={0.32} boca="triste" mx={0.6} my={0.2} />
          <circle cx={150} cy={990} r={40} fill="url(#zuLimon)" /><rect x={260} y={940} width={70} height={90} rx={12} fill="#F4F4F0" />
          <ellipse cx={130} cy={1280} rx={30} ry={40} fill="url(#zuHuevo)" /><ellipse cx={200} cy={1284} rx={30} ry={40} fill="url(#zuHuevo)" />
          <rect x={290} y={1210} width={80} height={100} rx={14} fill="#9AC8C0" opacity={0.8} />
          <path d={`M450 470 L${450 + 0} 1690 L${450 - 300 * nevera} 1640 L${450 - 300 * nevera} 520 Z`} fill="#C6D0D6" opacity={0} />
          <ellipse cx={240} cy={1100} rx={420 * luzN} ry={700 * luzN} fill="url(#zuFrio)" opacity={0.7 * luzN} />
        </g>
      ) : <g><rect x={390} y={600} width={18} height={260} rx={9} fill="#7A868E" /><line x1={34} x2={446} y1={930} y2={930} stroke="#8A969E" strokeWidth={6} /></g>}
      {nevera > 0 ? <g><path d={`M30 450 L${30 - 280 * nevera} 500 L${30 - 280 * nevera} 1660 L30 1710 Z`} fill="url(#zuNevera)" /><rect x={30 - 280 * nevera + 30} y={640} width={16} height={240} rx={8} fill="#7A868E" /></g> : null}
    </g>
  </g>
);

// Sartén en corte lateral, con fuego debajo (base y = 1340)
const BASE = 1340, BORDE = 820;
const pared = (y: number) => lerp(150, 90, (BASE - y) / (BASE - BORDE));
const PanCorte: React.FC<{t: number; nivel?: number; hervor?: number; fuego?: number}> = ({t, nivel = 0, hervor = 0, fuego = 1}) => {
  const yl = BASE - 10 - nivel * 230;
  const xa = pared(yl), xb = 1080 - pared(yl);
  const ondas = Array.from({length: 25}, (_, i) => { const x = xa + (i / 24) * (xb - xa); return `${i ? 'L' : 'M'}${x.toFixed(0)} ${(yl + Math.sin(i * 0.9 + t * (4 + hervor * 7)) * (4 + hervor * 10)).toFixed(1)}`; }).join(' ');
  const nb = Math.round(8 + hervor * 26);
  return (
    <g>
      <rect x={-500} y={-500} width={2080} height={3000} fill="#1E1410" />
      {Array.from({length: 70}, (_, i) => { const col = i % 10, fila = Math.floor(i / 10); return <rect key={i} x={-120 + col * 140 + (fila % 2) * 70} y={-80 + fila * 140} width={132} height={132} rx={12} fill="url(#zuAzulejo)" opacity={0.16} />; })}
      <ellipse cx={540} cy={1420} rx={820} ry={520} fill="url(#zuCalor)" opacity={0.55 * fuego} />
      <path d={`M${pared(BORDE)} ${BORDE} L${pared(BASE)} ${BASE} L${1080 - pared(BASE)} ${BASE} L${1080 - pared(BORDE)} ${BORDE} Z`} fill="#3A2C26" />
      <ellipse cx={540} cy={BASE - 60} rx={420} ry={160} fill="#FFB04A" opacity={0.12} />
      {nivel > 0 ? <path d={`${ondas} L${1080 - pared(BASE)} ${BASE} L${pared(BASE)} ${BASE} Z`} fill="url(#zuPiscina)" /> : null}
      {nivel > 0 ? Array.from({length: nb}, (_, i) => { const q = (t * (0.8 + rnd(i, 3) * 0.8 + hervor) + rnd(i, 4)) % 1; const yy = lerp(BASE - 14, yl + 10, q); return <circle key={`b${i}`} cx={180 + rnd(i, 5) * 720 + Math.sin(t * 5 + i) * 8} cy={yy} r={4 + rnd(i, 6) * (6 + hervor * 10)} fill="none" stroke="#E6F8FF" strokeWidth={3} opacity={0.8 * (1 - q * 0.6)} />; }) : null}
      <g filter="url(#zuMetal)">
        <path d={`M${pared(BORDE) - 34} ${BORDE - 10} L${pared(BASE) - 30} ${BASE + 34} L${1080 - pared(BASE) + 30} ${BASE + 34} L${1080 - pared(BORDE) + 34} ${BORDE - 10} L${1080 - pared(BORDE)} ${BORDE - 10} L${1080 - pared(BASE)} ${BASE} L${pared(BASE)} ${BASE} L${pared(BORDE)} ${BORDE - 10} Z`} fill="url(#zuAcero)" />
      </g>
      <rect x={-400} y={BORDE + 6} width={470} height={60} rx={30} fill="url(#zuMango)" transform={`rotate(-6 70 ${BORDE + 30})`} />
      <rect x={120} y={BASE + 150} width={840} height={30} rx={10} fill="#0E0A08" />
      <Llamas t={t} y={BASE + 160} k={fuego} x0={190} x1={890} n={11} h={130} />
    </g>
  );
};

const Llamas: React.FC<{t: number; y: number; k?: number; x0?: number; x1?: number; n?: number; h?: number}> = ({t, y, k = 1, x0 = 140, x1 = 940, n = 12, h = 150}) => (
  <g>{Array.from({length: n}, (_, i) => {
    const x = lerp(x0, x1, i / (n - 1)), L = h * k * (0.7 + 0.3 * Math.sin(t * 13 + i * 1.9));
    return <g key={i}><path d={`M${x - 34} ${y} Q${x - 30} ${y - L * 0.55} ${x + Math.sin(t * 9 + i) * 10} ${y - L} Q${x + 30} ${y - L * 0.55} ${x + 34} ${y} Z`} fill="url(#zuFuegoN)" /><path d={`M${x - 14} ${y} Q${x - 10} ${y - L * 0.3} ${x} ${y - L * 0.5} Q${x + 10} ${y - L * 0.3} ${x + 14} ${y} Z`} fill="#FFF6C0" opacity={0.8} /></g>;
  })}</g>
);

// ───────────────────────── composiciones ─────────────────────────
const PILA = (() => { const a: {x: number; y: number; r: number; f: number}[] = []; let k = 0; for (let j = -3; j <= 3; j++) for (let i = -3; i <= 3; i++) { const x = i * 132 + (j % 2 ? 66 : 0), y = j * 118; if (Math.hypot(x, y) < 330) a.push({x: x + (rnd(k, 5) - 0.5) * 24, y: y + (rnd(k, 6) - 0.5) * 24, r: rnd(k, 7) * 360, f: rnd(k, 8) * 6}); k++; } return a; })();
const SIETE: P[] = [{x: 0, y: 0}, ...Array.from({length: 6}, (_, i) => ({x: Math.cos((i * Math.PI) / 3 + 0.3), y: Math.sin((i * Math.PI) / 3 + 0.3)}))];

const PilaAguada: React.FC<{t: number; tiembla?: number; triste?: number; mira?: P; gotas?: boolean}> = ({t, tiembla = 0, triste = 0, mira = {x: 0, y: 0}, gotas = true}) => (
  <g>
    <circle r={362} fill="none" stroke="#5BBDEB" strokeWidth={56} opacity={0.6} />
    <circle r={380} fill="none" stroke="#BFEAFF" strokeWidth={6} opacity={0.5} strokeDasharray="30 50" strokeDashoffset={-t * 40} />
    {Array.from({length: 18}, (_, i) => { const a = (i / 18) * Math.PI * 2 + rnd(i, 3), q = (t * (1.2 + rnd(i, 4)) + rnd(i, 5)) % 1; return <circle key={i} cx={Math.cos(a) * 362} cy={Math.sin(a) * 362} r={6 + q * 12} fill="none" stroke="#E6F8FF" strokeWidth={3} opacity={1 - q} />; })}
    <g transform="rotate(30) scale(0.95)">{PILA.map((p, i) => <Rodaja key={i} t={t} x={p.x} y={p.y} s={0.7} r={p.r} cara={false} fil={false} moja={0.6} />)}</g>
    <circle r={340} fill="#0A1A08" opacity={0.25} />
    {PILA.map((p, i) => <Rodaja key={`a${i}`} t={t} x={p.x + Math.sin(t * 40 + i) * tiembla * 6} y={p.y} s={0.74} r={p.r} moja={1} cara={i % 2 === 0} boca={triste > 0.5 ? (i % 4 === 0 ? 'o' : 'triste') : 'o'} mx={mira.x} my={mira.y} fase={p.f} />)}
    {gotas ? [0, 1, 2, 3, 4].map((i) => { const a = 2.0 + i * 0.24; return <Gota key={`g${i}`} t={t} x={Math.cos(a) * 362 + Math.sin(t * 36 + i) * tiembla * 6} y={Math.sin(a) * 362} s={0.42} boca={triste > 0.5 ? 'o' : 'feliz'} fase={i} mx={0.3} my={-0.4} />; }) : null}
  </g>
);

const Chisporroteo: React.FC<{t: number; r: number; n?: number; x?: number; y?: number}> = ({t, r, n = 22, x = 0, y = 0}) => (
  <g>{Array.from({length: n}, (_, i) => { const a = (i / n) * Math.PI * 2 + rnd(i, 7), q = (t * (2 + rnd(i, 8) * 2) + rnd(i, 9)) % 1, rr = r * (0.3 + rnd(i, 10) * 0.75); return <circle key={i} cx={x + Math.cos(a) * rr} cy={y + Math.sin(a) * rr} r={3 + q * 8} fill="none" stroke="#FFE7A0" strokeWidth={3} opacity={(1 - q) * 0.9} />; })}</g>
);

const PilaDorada: React.FC<{t: number; sep?: number; s?: number; dor?: number; boca?: Boca; mira?: P; anillo?: number}> = ({t, sep = 240, s = 0.72, dor = 1, boca = 'feliz', mira = {x: 0, y: 0}, anillo = 0}) => (
  <g>
    {SIETE.map((p, i) => (
      <g key={i}>
        {anillo > 0 ? <circle cx={p.x * sep} cy={p.y * sep} r={100 * s + 24} fill="none" stroke="#FFF4D0" strokeWidth={7} strokeDasharray="18 16" strokeDashoffset={-t * 40} opacity={anillo} /> : null}
        <Rodaja t={t} x={p.x * sep} y={p.y * sep} s={s} r={i * 47} dor={dor} boca={boca} mx={mira.x} my={mira.y} fase={i * 0.9} />
      </g>
    ))}
  </g>
);

const InsetCharco: React.FC<{t: number; k: number; x: number; y: number}> = ({t, k, x, y}) => (
  <g transform={`translate(${x} ${y}) scale(${k})`}>
    <circle r={172} fill="#000" opacity={0.35} transform="translate(8 12)" />
    <g clipPath="url(#zuInset)">
      <rect x={-160} y={-160} width={320} height={320} fill="#2E221C" />
      <path d={`M-160 ${20 + Math.sin(t * 4) * 5} Q-80 ${6 + Math.sin(t * 4 + 1) * 6} 0 20 T160 20 L160 160 L-160 160 Z`} fill="url(#zuPiscina)" />
      {Array.from({length: 9}, (_, i) => { const q = (t * 1.4 + rnd(i, 3)) % 1; return <circle key={i} cx={-130 + rnd(i, 4) * 260} cy={130 - q * 110} r={5 + rnd(i, 5) * 6} fill="none" stroke="#E6F8FF" strokeWidth={3} opacity={1 - q} />; })}
      <rect x={-160} y={128} width={320} height={40} fill="#666" />
      {[-95, 0, 95].map((xx, i) => <Rodaja3D key={i} t={t} x={xx} y={i === 1 ? -30 : 6} s={0.52} boca="triste" fase={i} sudor={1} />)}
    </g>
    <circle r={160} fill="none" stroke="url(#zuAcero)" strokeWidth={18} />
    <rect x={150} y={-16} width={150} height={32} rx={16} fill="url(#zuMango)" transform="rotate(40)" />
  </g>
);

// ═════════════════════ e0 · ¿Por qué tus verduras salen aguadas y en el restaurante, doradas? ═════════════════════
const EscGancho: React.FC<E> = ({t, d, c}) => {
  const tAg = c('aguadas'), tRe = c('restaurante'), tDo = c('doradas');
  const corte = tRe - 0.1;
  const tiem = t > tAg ? Math.max(0.35, golpe(t, tAg, 0.8)) : 0.12;
  if (t < corte) {
    const z = lerp(1.04, 1.18, ease(prog(t, 0, corte))) + golpe(t, tAg, 0.3) * 0.05;
    const ins = back(prog(t, 0.35, 0.62));
    return (
      <g>
        <LuzDefs /><MisDefs />
        <Cam z={z} fx={540} fy={1010} rot={Math.sin(t * 1.2) * 1.2}>
          <Fogon t={t} calor={0.7} />
          <g transform="translate(120 640) rotate(-12)"><g filter="url(#zuMetal)"><ellipse rx={170} ry={150} fill="url(#zuCobre)" /></g><ellipse rx={54} ry={38} fill="#7A3412" /><ellipse cx={-8} cy={-8} rx={34} ry={20} fill="#E8955A" /></g>
          <g transform="translate(985 640) rotate(28)"><ellipse rx={56} ry={78} fill="url(#zuMango)" /><rect x={-14} y={60} width={28} height={330} rx={14} fill="url(#zuMango)" /></g>
          <Corona t={t} x={540} y={1010} R={430} />
          <Sarten x={540} y={1010} R={430} mango={-24} />
          <g transform="translate(540 1010)"><PilaAguada t={t} tiembla={tiem} triste={t > tAg ? 1 : 0} mira={{x: 0.1, y: 0.4}} /></g>
          <Vaho t={t} x={540} y={980} w={620} n={8} alto={420} o={0.4} />
          <Calabacin t={t} x={250} y={1610} s={0.8} r={-10} boca={t > tAg ? 'o' : 'feliz'} mx={0.5} my={-0.8} />
        </Cam>
        {ins > 0 ? <InsetCharco t={t} k={ins} x={250} y={1250} /> : null}
        <Gota t={t} x={790} y={1330} s={0.95} boca="o" brazos={1} r={Math.sin(t * 30) * (t > tAg ? 7 : 2)} />
        <Vin />
      </g>
    );
  }
  const k = easeOut(prog(t, corte, corte + 0.22));
  const fl = golpe(t, tDo, 0.45);
  const dor = ease(prog(t, corte, tDo + 0.05));
  const zf = 1 + easeIn(prog(t, d - 0.28, d)) * 0.7;
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={zf + golpe(t, tDo, 0.3) * 0.04} fx={540} fy={lerp(960, 1300, easeIn(prog(t, d - 0.28, d)))}>
        <g clipPath="url(#zuAbajo)">
          <g transform="translate(0 420)">
            <Fogon t={t} calor={0.45} />
            <Corona t={t} x={540} y={1010} R={430} />
            <Sarten x={540} y={1010} R={430} mango={-24} />
            <g transform="translate(540 1010)"><PilaAguada t={t} tiembla={0.35} triste={1} mira={{x: -0.2, y: -1}} /></g>
          </g>
        </g>
        <g clipPath="url(#zuArriba)">
          <g transform={`translate(${(k - 1) * 1150} 0)`}>
            <g transform="translate(0 -290)"><Fogon t={t + 3} calor={1} /></g>
            <rect x={-200} y={-200} width={1480} height={1500} fill="#FFB040" opacity={0.1 + fl * 0.3} />
            <Corona t={t} x={560} y={730} R={300} k={1.2} />
            <Sarten x={560} y={730} R={300} tipo="cobre" mango={200} />
            <g transform="translate(560 730)">
              <PilaDorada t={t} sep={165} s={0.54} dor={lerp(0.55, 1, dor)} boca={t > tDo ? 'risa' : 'feliz'} mira={{x: 0.2, y: 0.5}} />
              <Chisporroteo t={t} r={240} />
            </g>
            <Vaho t={t} x={560} y={720} w={400} n={5} alto={260} o={0.3} />
            {[0, 1, 2, 3, 4, 5].map((i) => <Brillo key={i} x={360 + rnd(i, 3) * 420} y={560 + rnd(i, 4) * 340} k={prog(t, tDo + i * 0.05, tDo + 0.45 + i * 0.05)} s={1.3} />)}
            <Rot x={250} y={990} ax={390} ay={880} k={prog(t, corte + 0.1, corte + 0.35)}>restaurante</Rot>
          </g>
        </g>
        <path d="M-100 1120 L1180 900" stroke="#FFD86A" strokeWidth={14 + fl * 10} opacity={k} />
      </Cam>
      <Vin />
    </g>
  );
};

// ═════════════════════ e1 · No es la sartén. Mira el vapor por dentro. ═════════════════════
const MontonAguado: React.FC<{t: number; fase?: number; mira?: P}> = ({t, fase = 0, mira = {x: 0, y: 0}}) => (
  <g>
    <ellipse cx={0} cy={22} rx={205} ry={62} fill="#5BBDEB" opacity={0.6} />
    {[[-120, -4], [0, 6], [120, -4], [-62, -44], [62, -44], [0, -86]].map(([x, y], i) => <Rodaja3D key={i} t={t} x={x} y={y} s={0.56} boca={i === 5 ? 'o' : 'triste'} fase={fase + i} sudor={1} mx={mira.x} my={mira.y} />)}
  </g>
);

const Lupa: React.FC<{t: number}> = ({t}) => (
  <g>
    <rect x={160} y={-32} width={320} height={64} rx={32} fill="url(#zuMango)" transform="rotate(50)" />
    <g clipPath="url(#zuLupa)">
      <rect x={-240} y={-240} width={480} height={480} fill="#5E8A30" />
      {Array.from({length: 25}, (_, n) => { const i = (n % 5) - 2, j = Math.floor(n / 5) - 2, x = i * 118 + (j % 2 ? 59 : 0), y = j * 102; return (
        <g key={n} transform={`translate(${x} ${y})`}>
          <path d={blob(58, 9, n + 3, 0.12, t * 1.5 + n)} fill="url(#zuCelG)" stroke="#4E7A26" strokeWidth={5} />
          <path d={blob(45, 9, n + 7, 0.1, t * 2 + n)} fill="url(#zuAgua)" opacity={0.9} />
          {n % 2 === 0 ? <Gota t={t} x={0} y={4} s={0.26} boca="o" fase={n} my={-0.4} /> : null}
        </g>
      ); })}
    </g>
    <circle r={224} fill="url(#zuVidrio)" opacity={0.3} />
    <circle r={236} fill="none" stroke="url(#zuAcero)" strokeWidth={26} />
    <path d="M-150 -120 A190 190 0 0 1 -40 -190" stroke="#fff" strokeWidth={12} fill="none" opacity={0.6} strokeLinecap="round" />
  </g>
);

const EscGolpe: React.FC<E> = ({t, d, c}) => {
  const tSa = c('sartén'), tMi = c('Mira'), tVa = c('vapor');
  const corte = tMi - 0.08;
  if (t < corte) {
    const z = lerp(1.18, 1.0, easeOut(prog(t, 0, 0.35)));
    const xk = back(prog(t, tSa - 0.05, tSa + 0.18));
    const tag = back(prog(t, 0, 0.22));
    const ig = back(prog(t, tSa + 0.15, tSa + 0.4));
    return (
      <g>
        <LuzDefs /><MisDefs />
        <Cam z={z} fx={540} fy={1010} rot={golpe(t, tSa, 0.3) * 2.5}>
          <Bistro t={t} mesa={1200} />
          <Vaho t={t} x={290} y={1100} w={300} n={5} alto={360} o={0.4} />
          <Vaho t={t + 1} x={800} y={1100} w={300} n={5} alto={360} o={0.4} />
          <Sarten34 x={290} y={1200} s={0.82} tipo="cobre" mango={-1}><MontonAguado t={t} mira={{x: 0.8, y: 0}} /></Sarten34>
          <Sarten34 x={800} y={1200} s={0.82} tipo="alu" mango={1}><MontonAguado t={t} fase={2} mira={{x: -0.8, y: 0}} /></Sarten34>
          <g transform={`translate(290 890) rotate(${-8 + Math.sin(t * 3) * 3}) scale(${tag})`}>
            <line x1={0} y1={-100} x2={0} y2={-56} stroke="#3A2A20" strokeWidth={5} />
            <rect x={-125} y={-56} width={250} height={112} rx={18} fill="#F4EEDD" />
            <circle cx={-98} cy={-30} r={10} fill="#3A2A20" />
            <Txt x={12} y={26} s={76} c="#2A1A10">€€€</Txt>
            {xk > 0 ? <g transform={`scale(${xk})`}><path d="M-115 -62 L115 62 M115 -62 L-115 62" stroke="#E8302A" strokeWidth={22} strokeLinecap="round" /></g> : null}
          </g>
          <g transform={`translate(800 890) rotate(${6 + Math.sin(t * 3 + 1) * 3}) scale(${tag})`}>
            <line x1={0} y1={-100} x2={0} y2={-56} stroke="#3A2A20" strokeWidth={5} />
            <rect x={-85} y={-56} width={170} height={112} rx={18} fill="#F4EEDD" />
            <circle cx={-60} cy={-30} r={10} fill="#3A2A20" />
            <Txt x={8} y={26} s={76} c="#2A1A10">€</Txt>
          </g>
          {ig > 0 ? <g transform={`translate(545 1060) scale(${ig})`}><circle r={66} fill="#FFD86A" /><Txt x={0} y={36} s={110} c="#2A1A10">=</Txt></g> : null}
          <Calabacin t={t} x={540} y={1510} s={0.75} boca="o" mx={0} my={-1} />
        </Cam>
        <Vin />
      </g>
    );
  }
  const lx = lerp(1300, 540, easeOut(prog(t, corte, corte + 0.28)));
  const crece = easeIn(prog(t, d - 0.42, d));
  const vk = prog(t, tVa - 0.1, d);
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={1.55} fx={800} fy={1130}>
        <Bistro t={t} mesa={1200} />
        <Sarten34 x={800} y={1200} s={0.82} tipo="alu" mango={1}><MontonAguado t={t} fase={2} mira={{x: -0.3, y: -0.6}} /></Sarten34>
      </Cam>
      <g transform={`translate(${lx} 1000) scale(${1 + crece * 3.4})`}><Lupa t={t} /></g>
      {vk > 0 ? Array.from({length: 8}, (_, i) => { const q = clamp(vk * 1.7 - i * 0.1); if (q <= 0 || q >= 1) return null; const a = q * 9 + i, rr = 150 * (1 - q * 0.6); return <Nube key={i} t={t} x={540 + Math.cos(a) * rr} y={1300 - q * 640} s={0.5 + q * 0.4} o={Math.sin(q * Math.PI) * (1 - crece)} fase={i} />; }) : null}
      <Vin />
    </g>
  );
};

// ═════════════════════ e2 · Un calabacín es casi todo agua, y el calor la suelta. ═════════════════════
const CELS = (() => { const a: P[] = []; for (let j = 0; j < 8; j++) for (let i = -1; i < 6; i++) a.push({x: i * 236 + (j % 2) * 118, y: 380 + j * 205}); return a.filter((p) => Math.hypot(p.x - 540, p.y - 1060) > 330); })();
const Celula: React.FC<{t: number; x: number; y: number; r: number; i: number; calor?: number; sale?: number; cara?: boolean}> = ({t, x, y, r, i, calor = 0, sale = 0, cara = true}) => (
  <g transform={`translate(${x} ${y})`}>
    <path d={blob(r, 11, i + 3, 0.12, t * 1.5 + i)} fill="url(#zuCelG)" stroke="#4E7A26" strokeWidth={r * 0.07} />
    <path d={blob(r * 0.8, 11, i + 7, 0.1, t * 2 + i)} fill="url(#zuAgua)" opacity={0.92 - clamp(sale) * 0.55} />
    <circle cx={r * 0.42} cy={-r * 0.36} r={r * 0.13} fill="#7FA84A" opacity={0.9} />
    <path d={`M${-r * 0.5} ${-r * 0.45} Q${-r * 0.2} ${-r * 0.68} ${r * 0.1} ${-r * 0.66}`} stroke="#fff" strokeWidth={r * 0.06} fill="none" opacity={0.5} strokeLinecap="round" />
    {cara ? <Gota t={t} x={(rnd(i, 3) - 0.5) * r * 0.3} y={sale * r * 1.4 + Math.sin(t * 3 + i) * 4} s={r / 330} boca={calor > 0.5 ? 'o' : 'feliz'} fase={i} estira={sale > 0.05 && sale < 0.9 ? 0.6 : 0} my={calor > 0.5 ? 1 : 0} /> : null}
  </g>
);

const EscDato: React.FC<E> = ({t, d, c}) => {
  const tCa = c('casi'), tAg = c('agua'), tCal = c('calor'), tSu = c('suelta');
  const corte = tCal - 0.12;
  const B = t >= corte;
  const calor = ease(prog(t, corte, corte + 0.3));
  const sale = easeIn(prog(t, tSu - 0.08, d));
  const barra = ease(prog(t, tCa - 0.1, tAg + 0.15));
  const z = B ? lerp(1.3, 1.4, prog(t, corte, d)) : lerp(1.3, 1.0, easeOut(prog(t, 0, 0.45)));
  const fy = B ? 1200 : 1000;
  const pan = back(prog(t, 0.08, 0.32));
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={z} fx={540} fy={fy} rot={B ? Math.sin(t * 30) * calor * 0.5 : 0}>
        <rect x={-500} y={-500} width={2080} height={3000} fill="#3E6A22" />
        {CELS.map((p, i) => <Celula key={i} t={t} x={p.x} y={p.y} r={108} i={i} calor={calor} sale={sale * (0.8 + rnd(i, 4) * 0.4)} cara={i % 2 === 0} />)}
        <g transform="translate(540 1060)">
          <g filter="url(#zuCel)"><path d={blob(262, 13, 5, 0.08, t * 1.2)} fill="url(#zuCelG)" /></g>
          <path d={blob(262, 13, 5, 0.08, t * 1.2)} fill="none" stroke="#4E7A26" strokeWidth={16} />
          <path d={blob(214, 13, 9, 0.08, t * 1.6)} fill="url(#zuAgua)" opacity={0.92 - sale * 0.5} />
          <circle cx={120} cy={-130} r={30} fill="#7FA84A" />
        </g>
        <Gota t={t} x={540} y={1080 + sale * 440} s={1.25} brazos={1} saluda={!B} boca={B ? 'o' : 'risa'} estira={sale > 0.02 && sale < 0.7 ? 0.5 : 0} mx={B ? 0 : 0.2} my={B ? 1 : 0} />
        {B ? [0, 1, 2, 3].map((i) => { const q = (t * 1.8 + i * 0.25) % 1; return <path key={i} d={GOTA} transform={`translate(${470 + i * 46} ${960 - q * 60}) scale(0.14)`} fill="#CFF2FF" opacity={calor * (1 - q)} />; }) : null}
        {calor > 0 ? <rect x={-500} y={-500} width={2080} height={3000} fill="#FF6A1A" opacity={calor * 0.22} /> : null}
        {calor > 0 ? <g><ellipse cx={540} cy={1640} rx={700} ry={240} fill="url(#zuCalor)" opacity={calor} /><Llamas t={t} y={1700} k={calor} x0={120} x1={960} n={10} h={200} /></g> : null}
      </Cam>
      {!B ? (
        <g transform={`translate(0 ${(1 - pan) * -60})`} opacity={clamp(pan)}>
          <rect x={90} y={470} width={900} height={180} rx={36} fill="#10240A" opacity={0.88} stroke="#9ADDF7" strokeWidth={5} />
          <Rodaja t={t} x={190} y={560} s={0.6} boca="o" mx={0.7} />
          <rect x={290} y={522} width={650} height={80} rx={40} fill="#22384A" />
          <rect x={290} y={522} width={Math.max(80, 650 * 0.948 * barra)} height={80} rx={40} fill="url(#zuAgua)" opacity={barra > 0 ? 1 : 0} />
          {barra < 0.6 ? <Txt x={617} y={582} s={50} c="#0B2A44">{`${(94.8 * barra).toFixed(1).replace('.', ',')} % agua`}</Txt> : null}
          <Txt x={614} y={578} s={50} c={barra < 0.6 ? '#fff' : '#06223A'}>{`${(94.8 * barra).toFixed(1).replace('.', ',')} % agua`}</Txt>
        </g>
      ) : null}
      {!B ? <Rot x={810} y={1390} ax={700} ay={1230} k={prog(t, 0.4, 0.65)}>célula</Rot> : null}
      {!B ? <Fuente x={540} y={1480} texto="USDA" k={prog(t, tAg - 0.1, tAg + 0.15)} /> : null}
      {B ? <Rot x={300} y={1440} ax={480} ay={1330} k={prog(t, tSu - 0.05, tSu + 0.2)}>agua</Rot> : null}
      <Vin />
    </g>
  );
};

// ═════════════════════ e3 · Con espacio, el agua se escapa en vapor y se dora. ═════════════════════
const Campana: React.FC<{t: number}> = ({t}) => (
  <g>
    <path d="M140 -100 L940 -100 L1020 400 L60 400 Z" fill="url(#zuAcero)" opacity={0.9} />
    <g transform={`translate(540 230) rotate(${t * 420})`}>{[0, 1, 2, 3, 4].map((i) => <path key={i} d="M0 0 C40 -30 90 -40 120 -10 C90 10 40 10 0 0 Z" transform={`rotate(${i * 72})`} fill="#3A4248" />)}<circle r={22} fill="#8A9399" /></g>
    {Array.from({length: 9}, (_, i) => <rect key={i} x={170 + i * 84} y={110} width={30} height={250} rx={12} fill="#2A3036" opacity={0.45} />)}
    <rect x={60} y={380} width={960} height={40} rx={12} fill="#5A6268" />
  </g>
);

const EscEspacio: React.FC<E> = ({t, d, c}) => {
  const tEs = c('espacio'), tEsc = c('escapa'), tVa = c('vapor'), tDo = c('dora');
  const corte = tVa - 0.1;
  const B = t >= corte;
  const dor = lerp(0.1, 0.5, ease(prog(t, 0, corte))) + 0.5 * ease(prog(t, tDo - 0.1, tDo + 0.15));
  const anillo = ease(prog(t, tEs - 0.05, tEs + 0.25)) * (1 - prog(t, corte - 0.2, corte));
  const z = B ? lerp(1.75, 1.85, prog(t, corte, d)) + golpe(t, tDo, 0.3) * 0.08 : lerp(1.0, 1.08, prog(t, 0, corte));
  const fy = B ? 1090 : 980;
  const sy = (wy: number) => 960 + (wy - fy) * z;
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={z} fx={540} fy={fy}>
        <Fogon t={t} calor={0.5 + dor * 0.3} />
        <Campana t={t} />
        <Corona t={t} x={540} y={1060} R={420} k={1.1} />
        <Sarten x={540} y={1060} R={420} mango={-20} />
        <g transform="translate(540 1060)"><PilaDorada t={t} sep={250} s={0.74} dor={dor} boca={t > tDo ? 'risa' : 'feliz'} anillo={anillo} mira={{x: 0, y: -0.6}} /><Chisporroteo t={t} r={340} n={30} /></g>
        {SIETE.map((p, i) => [0, 1].map((j) => { const q = (t * 0.8 + i * 0.13 + j * 0.5) % 1, yy = 1020 + p.y * 250 - q * 520; return <Nube key={`${i}-${j}`} t={t} x={540 + p.x * 250 + Math.sin(q * 6 + i) * 20} y={yy} s={0.35 + q * 0.4} o={0.75 * Math.sin(q * Math.PI) * prog(sy(yy), 440, 620)} fase={i + j} />; }))}
        {SIETE.map((p, i) => { const q = prog(t, tEsc - 0.1 + i * 0.06, tEsc + 1.3 + i * 0.06); if (q <= 0) return null; const yy = 1060 + p.y * 250 - q * 520; const o = prog(sy(yy), 470, 600); return o > 0 ? <Gota key={`g${i}`} t={t} x={540 + p.x * 250 + Math.sin(t * 5 + i) * 30} y={yy} s={0.5} alas={1} boca="risa" fase={i} my={-0.6} r={Math.sin(t * 6 + i) * 10} /> : null; })}
      </Cam>
      {!B ? <Rot x={300} y={1500} ax={569} ay={1170} k={prog(t, tEs, tEs + 0.25)}>hueco</Rot> : null}
      {B ? <Gota t={t} x={lerp(160, 900, prog(t, corte, d))} y={lerp(1420, 620, prog(t, corte, d))} s={1.3} alas={1} boca="risa" fase={3} r={-20} /> : null}
      {B ? <Estallido x={540} y={960} k={golpe(t, tDo, 0.5)} r0={220} /> : null}
      {B ? [0, 1, 2, 3, 4].map((i) => <Brillo key={i} x={300 + rnd(i, 5) * 480} y={700 + rnd(i, 6) * 600} k={prog(t, tDo + i * 0.05, tDo + 0.4 + i * 0.05)} s={1.5} />) : null}
      <Vin />
    </g>
  );
};

// ═════════════════════ e4 · Pero amontónalas, y el vapor se queda atrapado. ═════════════════════
const EscAmonton: React.FC<E> = ({t, d, c}) => {
  const tAm = c('amontónalas'), tVa = c('vapor'), tQu = c('queda'), tAt = c('atrapado');
  const corte = tVa - 0.08;
  if (t < corte) {
    const cae = (i: number) => easeIn(prog(t, tAm - 0.12 + i * 0.035, tAm + 0.16 + i * 0.035));
    const shake = golpe(t, tAm + 0.3, 0.45);
    return (
      <g>
        <LuzDefs /><MisDefs />
        <Cam z={1.08 + shake * 0.05} fx={540 + Math.sin(t * 70) * shake * 16} fy={1000 + Math.cos(t * 60) * shake * 12}>
          <Fogon t={t} calor={0.6} />
          <Corona t={t} x={540} y={1060} R={420} />
          <Sarten x={540} y={1060} R={420} mango={-20} />
          <g transform="translate(540 1060)">
            <PilaDorada t={t} sep={250} s={0.74} dor={0.6} boca={t > tAm ? 'o' : 'feliz'} mira={{x: 0, y: -1}} />
            {PILA.slice(0, 18).map((p, i) => { const k = cae(i); if (k <= 0) return null; return <Rodaja key={i} t={t} x={p.x * 0.95} y={lerp(-1300, p.y * 0.95, k)} s={lerp(1.4, 0.76, k)} r={p.r + (1 - k) * 200} moja={0.5} boca={i % 3 ? 'triste' : 'o'} fase={p.f} cara={k > 0.8 && i % 2 === 0} sq={golpe(t, tAm + 0.16 + i * 0.035, 0.25)} />; })}
          </g>
        </Cam>
        <Estallido x={540} y={1060} k={shake} c="#FFFFFF" r0={300} />
        <Vin />
      </g>
    );
  }
  const jaula = easeIn(prog(t, tAt - 0.12, tAt + 0.05));
  const gk = golpe(t, tAt + 0.05, 0.35);
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={lerp(1.22, 1.3, prog(t, corte, d)) + gk * 0.04} fx={540} fy={1080}>
        <PanCorte t={t} nivel={0.12} hervor={0.3} />
        {[180, 360, 540, 720, 900].map((x, i) => <Rodaja3D key={i} t={t} x={x} y={1260} s={0.8} sq={0.35} boca="o" fase={i} sudor={1} my={-1} />)}
        {Array.from({length: 6}, (_, i) => { const ph = t * 4.2 + i * 1.1, yy = 1190 - Math.abs(Math.sin(ph)) * 220, arriba = Math.abs(Math.cos(ph)) < 0.3; return <Nube key={`n${i}`} t={t} x={180 + i * 144 + Math.sin(t * 2 + i) * 14} y={yy} s={0.55} cara={arriba ? 'o' : 'triste'} fase={i} my={arriba ? 1 : -1} />; })}
        <Gota t={t} x={540} y={1090} s={1.0} boca="o" my={-1} brazos={1} />
        {[150, 345, 540, 735, 930].map((x, i) => <Rodaja3D key={`t${i}`} t={t} x={x} y={880 - golpe(t, tQu + i * 0.04, 0.3) * 14} s={0.84} sq={0.3} boca="triste" fase={i + 3} sudor={0.8} my={1} />)}
        {jaula > 0 ? (
          <g transform={`translate(0 ${(1 - jaula) * -700})`} opacity={clamp(jaula * 3)}>
            {Array.from({length: 9}, (_, i) => <g key={i}><rect x={140 + i * 98} y={940} width={22} height={290} rx={11} fill="#3A4248" /><rect x={144 + i * 98} y={944} width={6} height={280} rx={3} fill="#AEB8BE" /></g>)}
            <rect x={110} y={926} width={860} height={26} rx={10} fill="#5A6268" />
            <rect x={110} y={1222} width={860} height={26} rx={10} fill="#5A6268" />
          </g>
        ) : null}
      </Cam>
      <Estallido x={540} y={1080} k={gk} c="#FFFFFF" r0={300} />
      <Vin />
    </g>
  );
};

// ═════════════════════ e5 · Cae al fondo. Ya no doras: hierves en su propio jugo. ═════════════════════
const EscFondo: React.FC<E> = ({t, d, c}) => {
  const tCa = c('Cae'), tFo = c('fondo'), tYa = c('Ya'), tDo = c('doras'), tHi = c('hierves'), tJu = c('jugo');
  const corte = tYa - 0.08;
  if (t < corte) {
    const nivel = easeOut(prog(t, tFo - 0.15, corte)) * 0.5;
    const yl = BASE - 10 - nivel * 230;
    return (
      <g>
        <LuzDefs /><MisDefs />
        <Cam z={lerp(1.3, 1.18, prog(t, 0, corte)) + golpe(t, tFo, 0.3) * 0.04} fx={540} fy={1110}>
          <PanCorte t={t} nivel={nivel} hervor={0.25} />
          <Termo t={t} x={800} y={1270} s={0.42} r={22} tope={lerp(-220, -430, prog(t, 0, corte))} boca="o" mx={-1} my={0.4} />
          {[180, 360, 540, 720, 900].map((x, i) => <Rodaja3D key={i} t={t} x={x} y={Math.min(1250, yl - 24)} s={0.8} sq={0.3} boca="o" fase={i} sudor={1} my={1} />)}
          {[150, 345, 540, 735, 930].map((x, i) => <Rodaja3D key={`t${i}`} t={t} x={x} y={Math.min(1080, yl - 196)} s={0.84} sq={0.3} boca="triste" fase={i + 3} sudor={0.8} my={1} />)}
          {Array.from({length: 7}, (_, i) => { const q = prog(t, tCa - 0.12 + i * 0.07, tCa + 0.38 + i * 0.07); if (q <= 0 || q >= 1) return null; return <Gota key={i} t={t} x={170 + i * 125} y={lerp(1130, yl + 6, easeIn(q))} s={0.42} estira={0.6} boca="o" fase={i} my={1} />; })}
          {Array.from({length: 7}, (_, i) => { const g = golpe(t, tCa + 0.38 + i * 0.07, 0.4); return g > 0 ? <ellipse key={`s${i}`} cx={170 + i * 125} cy={yl} rx={30 + (1 - g) * 70} ry={8 + (1 - g) * 14} fill="none" stroke="#E6F8FF" strokeWidth={5} opacity={g} /> : null; })}
        </Cam>
        <Rot x={300} y={1520} ax={420} ay={1310} k={prog(t, tFo, tFo + 0.25)}>agua</Rot>
        <Vin />
      </g>
    );
  }
  const hv = ease(prog(t, tHi - 0.1, tHi + 0.3));
  const pul = back(prog(t, tJu - 0.1, tJu + 0.15));
  const xd = back(prog(t, tDo - 0.05, tDo + 0.2));
  const sup = 840;
  const ondas = Array.from({length: 30}, (_, i) => `${i ? 'L' : 'M'}${(-100 + i * 44).toFixed(0)} ${(sup + Math.sin(i * 0.8 + t * (4 + hv * 8)) * (6 + hv * 14)).toFixed(1)}`).join(' ');
  const nb = Math.round(16 + hv * 40);
  const fl = Math.sin(t * 3) * 8;
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={1 + golpe(t, tHi, 0.3) * 0.05} fx={540} fy={960}>
        <rect x={-500} y={-500} width={2080} height={3000} fill="#2A1C16" />
        {Array.from({length: 40}, (_, i) => { const col = i % 8, fila = Math.floor(i / 8); return <rect key={i} x={-60 + col * 150 + (fila % 2) * 75} y={-60 + fila * 150} width={140} height={140} rx={12} fill="url(#zuAzulejo)" opacity={0.14} />; })}
        <ellipse cx={540} cy={1700} rx={900} ry={420} fill="url(#zuCalor)" opacity={0.6 + hv * 0.35} />
        <path d={`${ondas} L1180 1640 L-100 1640 Z`} fill="url(#zuPiscina)" />
        {Array.from({length: nb}, (_, i) => { const q = (t * (0.7 + rnd(i, 3) * 0.9 + hv) + rnd(i, 4)) % 1; return <circle key={`b${i}`} cx={rnd(i, 5) * 1080 + Math.sin(t * 5 + i) * 10} cy={lerp(1600, sup + 20, q)} r={5 + rnd(i, 6) * (8 + hv * 14)} fill="none" stroke="#E6F8FF" strokeWidth={4} opacity={0.85 * (1 - q * 0.5)} />; })}
        <rect x={-100} y={1610} width={1280} height={60} fill="url(#zuAcero)" />
        <Llamas t={t} y={1820} k={1 + hv * 0.3} x0={60} x1={1020} n={10} h={180} />
        {xd > 0 ? <g transform={`translate(190 1330) scale(${xd})`}><Rodaja t={t} x={0} y={0} s={0.7} dor={1} cara={false} /><path d="M-80 -80 L80 80 M80 -80 L-80 80" stroke="#E8302A" strokeWidth={20} strokeLinecap="round" /></g> : null}
        {[200, 540, 880].map((x, i) => <Rodaja3D key={i} t={t} x={x} y={660} s={1.05} sq={0.45} boca="triste" fase={i} sudor={1} my={1} />)}
        <g transform={`translate(0 ${fl})`}>
          <Rodaja3D t={t} x={230} y={sup + 14} s={1.1} boca="risa" fase={0} sudor={1} />
          <g transform={`translate(230 ${sup + 14 - 16})`}><rect x={-44} y={-18} width={88} height={34} rx={15} fill="#7FE0FF" opacity={0.55} stroke="#E8562A" strokeWidth={7} /><path d="M-44 0 L-100 6 M44 0 L100 6" stroke="#E8562A" strokeWidth={7} /></g>
          <Rodaja3D t={t} x={540} y={sup + 30} s={1.1} boca="feliz" fase={1} sudor={1} />
          <ellipse cx={540} cy={sup + 56} rx={150} ry={56} fill="none" stroke="#E8402E" strokeWidth={30} />
          <ellipse cx={540} cy={sup + 56} rx={150} ry={56} fill="none" stroke="#fff" strokeWidth={30} strokeDasharray="44 50" />
          <Rodaja3D t={t} x={850} y={sup + 14} s={1.1} boca={t > tJu ? 'risa' : 'o'} fase={2} sudor={1} />
          {pul > 0 ? <g transform={`translate(${850 - 120} ${sup}) scale(${pul})`}><path d="M0 0 Q-30 -40 -20 -110" stroke="#2C5A18" strokeWidth={18} fill="none" strokeLinecap="round" /><circle cx={-20} cy={-120} r={26} fill="#6BA83E" /><ellipse cx={-20} cy={-158} rx={11} ry={24} fill="#6BA83E" />{[0, 1].map((i) => <path key={i} d={GOTA} transform={`translate(${10 + i * 26} ${-150 + i * 20}) scale(0.12)`} fill="#CFF2FF" />)}</g> : null}
        </g>
      </Cam>
      <Estallido x={540} y={1300} k={golpe(t, tHi, 0.4)} c="#E6F8FF" r0={260} />
      <Vin />
    </g>
  );
};

// ═════════════════════ e6 · ¿Y el dorado? El agua hierve a cien grados y ahí te quedas. ═════════════════════
const Burbuja: React.FC<{t: number; x: number; y: number; r: number; fase: number}> = ({t, x, y, r, fase}) => {
  const q = (t * 0.9 + fase) % 1;
  if (q > 0.85) return <Estallido x={x} y={y - 0.85 * 200} k={1 - (q - 0.85) / 0.15} c="#E6F8FF" r0={r * 0.6} />;
  return <g transform={`translate(${x} ${y - q * 200})`}><circle r={r} fill="#BFEAFF" opacity={0.25} stroke="#E6F8FF" strokeWidth={4} /><circle cx={-r * 0.35} cy={-r * 0.35} r={r * 0.2} fill="#fff" opacity={0.8} /><Cara t={t + fase * 3} y={-4} s={r / 260} boca={q > 0.6 ? 'o' : 'feliz'} /></g>;
};

const EscCien: React.FC<E> = ({t, d, c}) => {
  const tHi = c('hierve'), tCi = c('cien'), tQu = c('quedas');
  const corte = c('agua') - 0.18;
  if (t < corte) {
    const sube = ease(prog(t, 0, corte));
    const pop = back(prog(t, 0, 0.25));
    return (
      <g>
        <LuzDefs /><MisDefs />
        <Cam z={1.05} fx={540} fy={lerp(1080, 980, sube)}>
          <PanCorte t={t} nivel={0.9} hervor={0.7} />
          <rect x={-500} y={-500} width={2080} height={3000} fill="#0E0806" opacity={0.3} />
          <g transform={`translate(540 700) rotate(${t * 40})`}>{Array.from({length: 12}, (_, i) => <path key={i} d="M0 0 L-26 -300 L26 -300 Z" transform={`rotate(${i * 30})`} fill="#FFE38A" opacity={0.16} />)}</g>
          <circle cx={540} cy={700} r={250 + Math.sin(t * 6) * 14} fill="url(#zuHalo)" />
          <rect x={320} y={790} width={440} height={30} rx={8} fill="url(#zuMadera)" />
          <path d="M360 820 L360 880 L420 820 Z M720 820 L720 880 L660 820 Z" fill="#5E3216" />
          <g transform={`translate(540 760) scale(${pop})`}><Rodaja3D t={t} x={0} y={0} s={1.35} dor={1} boca="risa" mx={0} my={0.6} /></g>
          {[0, 1, 2, 3].map((i) => <Brillo key={i} x={380 + i * 110} y={580 + (i % 2) * 120} k={((t * 1.5 + i * 0.27) % 1)} s={0.9} />)}
          {[260, 540, 820].map((x, i) => <Rodaja3D key={i} t={t} x={x} y={1100} s={0.9} boca="o" mx={0} my={-1} fase={i} sudor={1} brazos={1} />)}
          <Termo t={t} x={150} y={1290} s={0.4} tope={-420} boca="o" mx={0.6} my={-1} />
        </Cam>
        <Vin />
      </g>
    );
  }
  const subeM = easeOut(prog(t, tHi - 0.2, tCi));
  const bonk = golpe(t, tQu, 0.35);
  const tope = lerp(-180, -536, subeM) - bonk * 30 + (t > tCi ? Math.sin(t * 30) * 3 : 0);
  const lab = back(prog(t, tCi - 0.05, tCi + 0.2));
  const parp = t > tCi && Math.floor((t - tCi) * 8) % 2 === 0 ? 1 : 0;
  const TX = 250, TY = 1440;
  const y100 = TY - 536;
  const barTop = TY + tope;
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={1 + bonk * 0.04} fx={540} fy={960 - bonk * 8}>
        <PanCorte t={t} nivel={1} hervor={1} />
        <rect x={-500} y={-500} width={2080} height={3000} fill="#0E0806" opacity={0.5} />
        <rect x={720} y={barTop} width={100} height={TY + 40 - barTop} rx={16} fill="url(#zuAgua)" />
        <g transform={`translate(778 ${TY - 120}) rotate(-90)`}><Txt x={0} y={0} s={46} c="#0B2A44" a="start">agua</Txt></g>
        <rect x={840} y={640} width={90} height={TY + 40 - 640} rx={16} fill="none" stroke="#FFD86A" strokeWidth={6} strokeDasharray="20 14" />
        <rect x={840} y={barTop} width={90} height={TY + 40 - barTop} rx={16} fill="url(#zuOro)" opacity={0.55} />
        <Rodaja t={t} x={885} y={700} s={0.32} dor={1} cara={false} />
        <Brillo x={885} y={700} k={(t * 1.3) % 1} s={1.4} />
        <Txt x={872} y={610} s={42} c="#FFD86A">dorado</Txt>
        <line x1={TX + 70} x2={940} y1={y100} y2={y100} stroke="#FF5A3A" strokeWidth={8} strokeDasharray="22 14" opacity={subeM} />
        <Termo t={t} x={TX} y={TY} s={1} tope={tope} boca={bonk > 0 ? 'o' : t > tCi ? 'triste' : 'o'} mx={0.4} my={-1} brillo100={parp} />
        <Gota t={t} x={TX} y={TY + tope - 46 - bonk * 10} s={0.6} casco brazos={1} boca={bonk > 0 ? 'o' : 'feliz'} my={1} />
        {[0, 1, 2, 3, 4, 5].map((i) => <Burbuja key={i} t={t} x={420 + rnd(i, 3) * 180} y={1520} r={26 + rnd(i, 4) * 16} fase={i / 6} />)}
        <Estallido x={TX} y={TY + tope - 60} k={bonk} c="#FFE38A" r0={70} />
      </Cam>
      {lab > 0 ? <g transform={`translate(500 790) scale(${lab * (1 + golpe(t, tCi, 0.3) * 0.15)}) rotate(-4)`}><rect x={-180} y={-78} width={360} height={150} rx={30} fill="#E8402E" stroke="#FFE0D0" strokeWidth={parp ? 10 : 4} /><Txt x={0} y={40} s={104} c="#fff">100 °C</Txt></g> : null}
      <Vin />
    </g>
  );
};

// ═════════════════════ e7 · No te faltaba una sartén mejor: te sobraba verdura. ═════════════════════
const Lazo: React.FC<{x: number; y: number; s?: number; r?: number; o?: number}> = ({x, y, s = 1, r = 0, o = 1}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} opacity={o}>
    <path d="M0 0 L-30 70 L-10 66 L0 80 Z M0 0 L30 70 L10 66 L0 80 Z" fill="#B81E2E" />
    <path d="M0 0 C-40 -50 -110 -40 -90 10 C-80 40 -30 20 0 0 Z" fill="#E8303E" />
    <path d="M0 0 C40 -50 110 -40 90 10 C80 40 30 20 0 0 Z" fill="#E8303E" />
    <circle r={20} fill="#B81E2E" />
    <path d="M-70 -14 Q-50 -30 -30 -20" stroke="#FFB0B8" strokeWidth={6} fill="none" opacity={0.7} />
  </g>
);

const Cuenco: React.FC<{x: number; y: number; s?: number; children?: React.ReactNode}> = ({x, y, s = 1, children}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <Sombra x={0} y={190} rx={230} ry={30} />
    <ellipse rx={220} ry={60} fill="#9AA8B2" />
    {children}
    <g filter="url(#zuMetal)"><path d="M-220 0 A220 60 0 0 0 220 0 Q206 176 0 186 Q-206 176 -220 0 Z" fill="#EEF2F4" /></g>
    <path d="M-200 60 Q0 120 200 60" stroke="#3A7AB8" strokeWidth={14} fill="none" />
    <path d="M-180 90 Q0 150 180 90" stroke="#3A7AB8" strokeWidth={6} fill="none" opacity={0.6} />
  </g>
);

const EscSobra: React.FC<E> = ({t, d, c}) => {
  const tFa = c('faltaba'), tTe = c('te', 1), tSo = c('sobraba'), tVe = c('verdura');
  const corte = tTe - 0.07;
  if (t < corte) {
    const ang = lerp(0, 13, easeOut(prog(t, 0, 0.45))) + Math.sin(t * 5) * 1.2;
    const a = (ang * Math.PI) / 180;
    const L = {x: 540 - 320 * Math.cos(a), y: 760 - 320 * Math.sin(a)}, R = {x: 540 + 320 * Math.cos(a), y: 760 + 320 * Math.sin(a)};
    const vu = easeOut(prog(t, tFa - 0.05, tFa + 0.5));
    return (
      <g>
        <LuzDefs /><MisDefs />
        <Cam z={lerp(1.32, 1.2, easeOut(prog(t, 0, 0.4))) + golpe(t, tFa, 0.3) * 0.05} fx={540} fy={990}>
          <Bistro t={t} mesa={1270} />
          <ellipse cx={540} cy={1280} rx={150} ry={34} fill="url(#zuOro)" />
          <rect x={522} y={760} width={36} height={520} rx={12} fill="url(#zuOro)" />
          {[L, R].map((p, i) => <g key={i}><line x1={p.x} y1={p.y} x2={p.x - 150} y2={p.y + 250} stroke="#C8A040" strokeWidth={5} /><line x1={p.x} y1={p.y} x2={p.x + 150} y2={p.y + 250} stroke="#C8A040" strokeWidth={5} /><ellipse cx={p.x} cy={p.y + 250} rx={175} ry={34} fill="url(#zuOro)" /></g>)}
          <g transform={`rotate(${ang} 540 760)`}><rect x={210} y={744} width={660} height={32} rx={16} fill="url(#zuOro)" /></g>
          <circle cx={540} cy={760} r={34} fill="url(#zuOro)" />
          <Sarten34 x={L.x} y={L.y + 205} s={0.5} tipo="cobre" mango={-1}>
            <Cara t={t} y={-6} s={0.7} boca={t > tFa ? 'triste' : 'o'} mx={1} my={0.2} />
          </Sarten34>
          <Lazo x={L.x - 90 - vu * 200} y={L.y + 170 - vu * 320} s={0.8} r={vu * 260} o={1 - prog(vu, 0.7, 1)} />
          <Cuenco x={R.x} y={R.y + 190} s={0.72}>
            {[[-120, -10], [0, -4], [120, -10], [-60, -60], [60, -60], [0, -112], [-120, -100], [120, -100]].map(([x, y], i) => <Rodaja3D key={i} t={t} x={x} y={y} s={0.6} boca="triste" fase={i} mx={-1} my={0} sudor={i === 5 ? 1 : 0} />)}
          </Cuenco>
          <Calabacin t={t} x={290} y={1460} s={0.7} r={-6} boca="o" mx={0.6} my={-1} />
          {[0, 1].map((i) => <Rodaja3D key={`m${i}`} t={t} x={760 + i * 130} y={1430 - i * 20} s={0.6} boca="o" mx={-0.6} my={-1} fase={i + 4} />)}
        </Cam>
        <Vin />
      </g>
    );
  }
  const tag = back(prog(t, tSo - 0.05, tSo + 0.2));
  const der = prog(t, tVe - 0.05, tVe + 0.55);
  const FILAS: [number, number][] = [[-240, -10], [-80, -10], [80, -10], [240, -10], [-160, -95], [0, -95], [160, -95], [-80, -180], [80, -180], [0, -265]];
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={1 + golpe(t, tSo, 0.3) * 0.05} fx={540} fy={1020}>
        <Bistro t={t} mesa={1380} oscuro={0.15} />
        <Sarten34 x={-20} y={1240} s={0.75} tipo="cobre" mango={-1}><Cara t={t} y={-10} s={0.7} boca="o" mx={1} my={-0.2} /></Sarten34>
        <Cuenco x={560} y={1320} s={1.45}>
          {FILAS.map(([x, y], i) => { const cae = i >= 7 ? easeIn(der * (1 + (i - 7) * 0.2)) : 0; const lado = i === 7 ? -1 : 1; return <Rodaja3D key={i} t={t} x={x + cae * lado * 260} y={y + cae * cae * 500} r={cae * lado * 120} s={0.85} boca={cae > 0 ? 'o' : 'triste'} fase={i} mx={-0.7} my={0.2} sudor={i % 3 === 0 ? 1 : 0} />; })}
        </Cuenco>
      </Cam>
      {tag > 0 ? (
        <g transform={`translate(820 900) rotate(${12 - golpe(t, tSo + 0.2, 0.3) * 10}) scale(${tag})`}>
          <line x1={-130} y1={-20} x2={-200} y2={60} stroke="#3A2A20" strokeWidth={5} />
          <rect x={-130} y={-62} width={260} height={124} rx={20} fill="#E8302A" stroke="#FFD8D0" strokeWidth={5} />
          <circle cx={-104} cy={-34} r={11} fill="#7A1010" />
          <Txt x={10} y={22} s={62} c="#fff">de más</Txt>
        </g>
      ) : null}
      <Vin />
    </g>
  );
};

// ═════════════════════ e8 · Mándaselo a ese amigo que lo echa todo junto. ═════════════════════
const Avion: React.FC<{x: number; y: number; s?: number; r?: number}> = ({x, y, s = 1, r = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <path d="M-70 10 L80 -30 L-20 40 Z" fill="#FFFFFF" />
    <path d="M-20 40 L80 -30 L-10 14 Z" fill="#C8D4DC" />
    <path d="M-70 10 L-10 14 L-20 40 Z" fill="#E4ECF0" />
  </g>
);

const Bolsa: React.FC<{t: number}> = ({t}) => (
  <g>
    <g filter="url(#zuMetal)"><path d="M-130 -150 L130 -150 L150 160 L-150 160 Z" fill="#C8955A" /></g>
    <path d="M-130 -150 L-110 -170 L110 -170 L130 -150 Z" fill="#A87440" />
    <path d="M-60 -150 L-50 160 M60 -150 L50 160" stroke="#A87440" strokeWidth={4} opacity={0.5} />
    <path d="M-100 -150 C-80 -230 -10 -240 10 -170 C20 -230 90 -250 110 -160" stroke="#3E8A2A" strokeWidth={22} fill="none" strokeLinecap="round" />
    <ellipse cx={0} cy={-176} rx={60} ry={26} fill="#3A6A1E" />
    <rect x={-60} y={-20} width={120} height={60} rx={10} fill="#F4EEDD" opacity={0.8} />
    <path d="M-30 10 L30 10" stroke="#6A4A2A" strokeWidth={6} />
  </g>
);

const EscEnvia: React.FC<E> = ({t, d, c}) => {
  const tMa = c('Mándaselo'), tAm = c('amigo'), tEc = c('echa'), tJu = c('junto');
  const corte = tAm - 0.06;
  if (t < corte) {
    const pulsa = golpe(t, tMa + 0.05, 0.3);
    const v = easeIn(prog(t, tMa + 0.1, corte + 0.05));
    return (
      <g>
        <LuzDefs /><MisDefs />
        <Cam z={lerp(1.15, 1.05, easeOut(prog(t, 0, 0.3)))} fx={540} fy={1020}>
          <Casa t={t} calida={0.25} />
          <rect x={-200} y={1300} width={1480} height={700} fill="url(#zuMadera)" />
          <rect x={-200} y={1290} width={1480} height={24} fill="#E0A468" />
          <g transform="translate(540 1010) rotate(-4)">
            <Sombra x={20} y={330} rx={220} ry={30} />
            <g filter="url(#zuMetal)"><rect x={-180} y={-330} width={360} height={660} rx={50} fill="#141414" /></g>
            <rect x={-160} y={-306} width={320} height={612} rx={34} fill="#1E1A18" />
            <g transform="translate(0 -60) scale(0.36)"><Corona t={t} x={0} y={0} R={430} /><Sarten x={0} y={0} R={430} mango={-24} /><PilaDorada t={t} sep={250} s={0.74} dor={1} boca="risa" /></g>
            <g transform={`translate(0 222) scale(${1 - pulsa * 0.15})`}><rect x={-130} y={-44} width={260} height={88} rx={44} fill="#2F9468" /><Txt x={0} y={17} s={48} c="#fff">Enviar</Txt></g>
          </g>
          <Rodaja3D t={t} x={190} y={1420} s={0.8} boca="o" mx={0.8} my={-0.6} brazos={0.8} />
          <Rodaja3D t={t} x={880} y={1400} s={0.7} boca="risa" mx={-0.8} my={-0.6} fase={2} />
        </Cam>
        {v > 0 ? <Avion x={lerp(540, 1250, v)} y={lerp(1230, 520, v) - Math.sin(v * Math.PI) * 120} s={1.3} r={-30} /> : null}
        <Estallido x={540} y={1230} k={pulsa} c="#7CF0C0" r0={120} />
        <Vin />
      </g>
    );
  }
  const vuelca = ease(prog(t, tEc - 0.15, tEc + 0.2));
  const bAng = lerp(-10, 115, vuelca);
  const BX = 600, BY = 830;
  const rot = (p: P): P => { const a = (bAng * Math.PI) / 180; return {x: BX + p.x * Math.cos(a) - p.y * Math.sin(a), y: BY + p.x * Math.sin(a) + p.y * Math.cos(a)}; };
  const PX = 320, PY = 900, PS = 0.8;
  const loc = (p: P): P => ({x: (p.x - PX) / PS, y: (p.y - PY) / PS});
  const hI = loc(rot({x: -120, y: 110})), hD = loc(rot({x: 120, y: -40}));
  const bl = loc({x: BX, y: BY});
  const boca = rot({x: 0, y: -160});
  const av = prog(t, corte, tJu);
  const choca = golpe(t, tJu, 0.4);
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={1 + choca * 0.04} fx={540} fy={1000}>
        <Casa t={t} calida={0.15} />
        <rect x={-200} y={1320} width={1480} height={700} fill="url(#zuMadera)" />
        <rect x={-200} y={1310} width={1480} height={24} fill="#E0A468" />
        <Sarten34 x={700} y={1390} s={0.75} tipo="negra" mango={1}>
          <MontonAguado t={t} mira={{x: -0.6, y: -1}} />
          {[[-180, -40], [170, -50], [-90, -130], [100, -140]].map(([x, y], i) => <Rodaja3D key={i} t={t} x={x} y={y} s={0.56} boca="o" fase={i + 6} mx={-0.5} my={-1} brazos={1} />)}
        </Sarten34>
        <Persona t={t} x={PX} y={PY} s={PS} gorro ropa="#3A8A5A" raya="#9AE0B0" boca={t > tJu ? 'o' : 'risa'} mx={0.7} my={0.4} manoI={hI} manoD={hD}
          delante={<g transform={`translate(${bl.x} ${bl.y}) rotate(${bAng}) scale(${1 / PS})`}><Bolsa t={t} /></g>} />
        {Array.from({length: 9}, (_, i) => { const q = prog(t, tEc + i * 0.05, tEc + 0.45 + i * 0.05); if (q <= 0 || q >= 1) return null; const x = lerp(boca.x, 600 + (i % 3) * 90, q), y = lerp(boca.y, 1300, easeIn(q)) - Math.sin(q * Math.PI) * 120; return i === 4 ? <Calabacin key={i} t={t} x={x} y={y} s={0.4} r={q * 300} boca="o" /> : <Rodaja3D key={i} t={t} x={x} y={y} s={0.55} r={q * 400 * (i % 2 ? 1 : -1)} boca="o" fase={i} />; })}
        {av > 0 && av < 1 ? <Avion x={lerp(-80, 300, av)} y={lerp(560, 660, av)} s={1.1} r={10} /> : null}
        {t > tJu ? <Avion x={300 - (t - tJu) * 120} y={660 + (t - tJu) * 600} s={1.1} r={60 + (t - tJu) * 300} /> : null}
        <Estallido x={290} y={640} k={choca} c="#FFE38A" r0={60} />
      </Cam>
      <Vin />
    </g>
  );
};

// ═════════════════════ e9 · Hoy: sartén bien caliente, una capa, y dos tandas si sobra. ═════════════════════
const Regla: React.FC<{t: number; x: number; y: number; k: number; luz: number; icono: 'llama' | 'capa' | 'reloj'; texto: string; giro?: number}> = ({t, x, y, k, luz, icono, texto, giro = 0}) => {
  if (k <= 0) return null;
  const on = luz > 0.5;
  return (
    <g transform={`translate(${x} ${y}) scale(${back(k) * (1 + golpe(luz, 0.5, 0.5) * 0)})`}>
      {on ? <rect x={-166} y={-110} width={332} height={220} rx={40} fill="#FFB43A" opacity={0.35} /> : null}
      <rect x={-150} y={-96} width={300} height={192} rx={32} fill={on ? '#FFC24A' : '#2A1E18'} stroke={on ? '#FFF0C0' : '#6A5040'} strokeWidth={6} />
      <g transform="translate(0 -26)">
        {icono === 'llama' ? <g><path d="M0 -50 C30 -20 40 10 30 30 C20 50 -20 50 -30 30 C-40 10 -20 -10 -10 -20 C-8 0 4 4 6 -8 C10 -24 4 -40 0 -50 Z" fill="#FF6A1A" /><path d="M0 0 C14 14 16 28 6 36 C-4 44 -16 36 -14 24 C-12 14 -4 10 0 0 Z" fill="#FFE38A" /></g> : null}
        {icono === 'capa' ? <g>{Array.from({length: 6}, (_, i) => <circle key={i} cx={-60 + (i % 3) * 60} cy={-22 + Math.floor(i / 3) * 48} r={20} fill={on ? '#C9761E' : '#9AC860'} stroke={on ? '#7A3A0A' : '#4E7A26'} strokeWidth={4} />)}</g> : null}
        {icono === 'reloj' ? <g transform={`rotate(${giro})`}><path d="M-30 -46 L30 -46 L4 0 L30 46 L-30 46 L-4 0 Z" fill={on ? '#FFF6DC' : '#E8DCC0'} stroke="#6A4A2A" strokeWidth={6} strokeLinejoin="round" /><path d="M-18 -36 L18 -36 L2 -10 Z M-22 40 L22 40 L0 22 Z" fill="#E0A040" /></g> : null}
      </g>
      <Txt x={0} y={74} s={42} c={on ? '#2A1A10' : '#F4EEDD'}>{texto}</Txt>
    </g>
  );
};

const Espatula: React.FC<{x: number; y: number; r?: number}> = ({x, y, r = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${r})`}>
    <g filter="url(#zuMetal)"><rect x={-90} y={-70} width={180} height={130} rx={22} fill="url(#zuAcero)" /></g>
    {[-45, 0, 45].map((xx) => <rect key={xx} x={xx - 8} y={-50} width={16} height={80} rx={8} fill="#3A4248" />)}
    <rect x={-14} y={56} width={28} height={110} fill="url(#zuAcero)" />
    <rect x={-26} y={160} width={52} height={460} rx={24} fill="url(#zuMango)" />
  </g>
);

const ANILLO: P[] = [...Array.from({length: 7}, (_, i) => ({x: Math.cos((i / 7) * Math.PI * 2 - Math.PI / 2) * 250, y: Math.sin((i / 7) * Math.PI * 2 - Math.PI / 2) * 250})), ...[0, 1, 2].map((i) => ({x: Math.cos((i / 3) * Math.PI * 2 + 0.5) * 88, y: Math.sin((i / 3) * Math.PI * 2 + 0.5) * 88}))];

const EscRegla: React.FC<E> = ({t, d, c}) => {
  const tBi = c('bien'), tCal = c('caliente'), tUna = c('una'), tCa = c('capa'), tDos = c('dos'), tTa = c('tandas'), tSo = c('sobra');
  const corte = tUna - 0.06;
  const B = t >= corte;
  const l1 = prog(t, tCal - 0.05, tCal + 0.1), l2 = prog(t, tCa - 0.05, tCa + 0.1), l3 = prog(t, tTa - 0.1, tTa + 0.05);
  const fx = 540, fy = B ? 1150 : 1080, z = B ? lerp(1.14, 1.2, prog(t, corte, d)) : lerp(1.0, 1.06, prog(t, 0, corte)) + golpe(t, tCal, 0.3) * 0.04;
  const tF = tCa + 0.2, fl = prog(t, tF, tF + 0.32);
  const plato = easeOut(prog(t, tDos - 0.1, tDos + 0.25));
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={z} fx={fx} fy={fy}>
        <Fogon t={t} calor={0.6 + l1 * 0.4} />
        <Corona t={t} x={540} y={1150} R={380} k={1 + l1 * 0.5} />
        <Sarten x={540} y={1150} R={380} mango={-30} />
        {!B ? Array.from({length: 7}, (_, i) => { const x0 = 300 + i * 80; return <path key={i} d={`M${x0} 1400 Q${x0 + 30 * Math.sin(t * 6 + i)} 1250 ${x0} 1100 T${x0} 820`} stroke="#fff" strokeWidth={8} fill="none" opacity={0.1 + l1 * 0.12} />; }) : null}
        {!B && t > tBi - 0.1 ? <Gota t={t} x={540 + Math.sin(t * 11) * 130 * prog(t, tBi, tBi + 0.3)} y={lerp(700, 1150, easeIn(prog(t, tBi - 0.1, tBi + 0.05))) + Math.cos(t * 17) * 50 * prog(t, tBi, tBi + 0.3)} s={0.5} boca="risa" fase={1} r={Math.sin(t * 20) * 20} /> : null}
        {!B && t > tBi ? <Chisporroteo t={t} r={160} x={540} y={1150} n={14} /> : null}
        {B ? (
          <g transform="translate(540 1150)">
            {ANILLO.map((p, i) => {
              const k = back(prog(t, corte + i * 0.035, corte + 0.2 + i * 0.035));
              if (k <= 0) return null;
              const gira = i === 2 ? fl : 0, sy = Math.max(0.12, Math.abs(Math.cos(gira * Math.PI)));
              const dor = i === 2 ? (gira > 0.5 ? 1 : 0.45) : lerp(0.4, 0.95, prog(t, corte, d));
              return <g key={i} transform={`translate(${p.x} ${p.y - Math.sin(gira * Math.PI) * 80}) scale(${(2 - k) * 1} ${sy * (2 - k)})`}><Rodaja t={t} x={0} y={0} s={0.62} dor={dor} boca={i === 2 && gira > 0.5 ? 'risa' : 'feliz'} r={i * 40} fase={i} /></g>;
            })}
            <Chisporroteo t={t} r={330} n={30} />
          </g>
        ) : null}
        {B ? <Espatula x={lerp(1100, 540 + ANILLO[2].x + 30, easeOut(prog(t, tCa - 0.1, tF)))} y={lerp(1900, 1150 + ANILLO[2].y + 90, easeOut(prog(t, tCa - 0.1, tF))) - Math.sin(fl * Math.PI) * 60} r={-35 + fl * 20} /> : null}
        {B && fl > 0.5 ? <Brillo x={540 + ANILLO[2].x} y={1150 + ANILLO[2].y} k={prog(t, tF + 0.2, tF + 0.6)} s={1.6} /> : null}
        <Vaho t={t} x={540} y={1100} w={500} n={6} alto={300} o={0.3} />
      </Cam>
      <Regla t={t} x={190} y={575} k={prog(t, 0, 0.2)} luz={l1} icono="llama" texto="caliente" />
      <Regla t={t} x={540} y={575} k={prog(t, 0.08, 0.28)} luz={l2} icono="capa" texto="1 capa" />
      <Regla t={t} x={890} y={575} k={prog(t, 0.16, 0.36)} luz={l3} icono="reloj" texto="2 tandas" giro={ease(prog(t, tTa, tTa + 0.4)) * 180} />
      {plato > 0 ? (
        <g transform={`translate(${lerp(-300, 190, plato)} 1470)`}>
          <ellipse rx={200} ry={80} fill="#F4F4F0" stroke="#C8C8C0" strokeWidth={6} />
          <ellipse rx={150} ry={56} fill="#E4E4DC" />
          {[[-70, -10], [60, -10], [0, -40]].map(([x, y], i) => <Rodaja3D key={i} t={t} x={x} y={y} s={0.45} boca="feliz" fase={i} mx={0.6} my={-0.4} />)}
        </g>
      ) : null}
      <Rot x={330} y={1300} ax={200} ay={1420} k={prog(t, tSo - 0.2, tSo + 0.1)}>2.ª tanda</Rot>
      <Vin />
    </g>
  );
};

// ═════════════════════ e10 · Son las nueve, abres la nevera y otra vez no sabes qué cenar. ═════════════════════
const Cebolla: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <g filter="url(#zuRod)"><path d="M0 -70 C20 -50 70 -30 70 20 C70 60 40 80 0 80 C-40 80 -70 60 -70 20 C-70 -30 -20 -50 0 -70 Z" fill="url(#zuCebolla)" /></g>
    {[-30, 0, 30].map((xx) => <path key={xx} d={`M0 -64 Q${xx * 1.6} 0 ${xx * 0.6} 78`} stroke="#7A4220" strokeWidth={3} fill="none" opacity={0.6} />)}
    <path d="M0 -70 L-6 -96 M0 -70 L6 -94" stroke="#A8783A" strokeWidth={5} />
  </g>
);

const NeveraDentro: React.FC<{t: number}> = ({t}) => (
  <g>
    <rect x={-500} y={-500} width={2080} height={3000} fill="#DCEFFA" />
    <ellipse cx={400} cy={700} rx={700} ry={600} fill="url(#zuFrio)" />
    <rect x={-100} y={960} width={1280} height={22} fill="#A8C8DA" opacity={0.9} />
    <rect x={-100} y={982} width={1280} height={10} fill="#fff" opacity={0.8} />
    <rect x={-100} y={1380} width={1280} height={22} fill="#A8C8DA" opacity={0.9} />
    <rect x={-100} y={1402} width={1280} height={10} fill="#fff" opacity={0.8} />
    <rect x={-60} y={-500} width={40} height={3000} fill="#C8DCE8" />
    <Calabacin t={t} x={330} y={900} s={0.62} boca="triste" mx={0.7} my={0.1} brazos={0.4} />
    <g transform="translate(160 1300)"><g filter="url(#zuRod)"><path d="M-70 0 A70 70 0 0 1 70 0 Z" fill="url(#zuLimon)" /></g><path d="M-58 -4 A58 58 0 0 1 58 -4 Z" fill="#FFF6A8" />{[0, 1, 2, 3, 4].map((i) => <line key={i} x1={0} y1={-4} x2={Math.cos(Math.PI + (i + 0.5) * Math.PI / 5) * 54} y2={-4 + Math.sin(Math.PI + (i + 0.5) * Math.PI / 5) * 54} stroke="#F2E070" strokeWidth={4} />)}<rect x={-74} y={-4} width={148} height={10} rx={5} fill="#D9A90E" /></g>
    <g transform="translate(335 1290)"><path d="M-55 -70 L55 -70 L45 70 L-45 70 Z" fill="#F8F8F4" /><rect x={-60} y={-84} width={120} height={22} rx={8} fill="#7AB8E8" /><rect x={-40} y={-20} width={80} height={36} rx={8} fill="#BFDDF2" /></g>
    {[490, 560].map((x, i) => <g key={i} filter="url(#zuRod)"><ellipse cx={x} cy={1320} rx={34} ry={46} fill="url(#zuHuevo)" /></g>)}
    <g transform="translate(220 1640)"><rect x={-60} y={-110} width={120} height={150} rx={20} fill="#9AC8C0" opacity={0.85} /><rect x={-64} y={-130} width={128} height={30} rx={8} fill="#8A6A4A" /><rect x={-40} y={-80} width={18} height={100} rx={9} fill="#fff" opacity={0.4} /></g>
    <Cebolla x={420} y={1620} s={0.9} />
  </g>
);

const EscProblema: React.FC<E> = ({t, d, c}) => {
  const tNu = c('nueve'), tAb = c('abres'), tNe = c('nevera'), tOt = c('otra'), tNo = c('no');
  const corte = tOt - 0.06;
  if (t < corte) {
    const puerta = ease(prog(t, tAb - 0.05, tAb + 0.3));
    const luz = t < tNe - 0.05 ? 0 : clamp((t - tNe + 0.05) / 0.1) * (Math.sin(t * 60) > -0.6 || t > tNe + 0.25 ? 1 : 0.3);
    return (
      <g>
        <LuzDefs /><MisDefs />
        <Cam z={lerp(1.08, 1.0, easeOut(prog(t, 0, 0.5)))} fx={540} fy={1000}>
          <Casa t={t} calida={0} nevera={puerta} luzN={luz} reloj={golpe(t, tNu, 0.35)} />
          <g transform="translate(930 700)"><rect x={-84} y={-34} width={168} height={68} rx={34} fill="#14182A" stroke={t > tNu ? '#FF6A4A' : '#5A6080'} strokeWidth={5} /><Txt x={0} y={17} s={46} c={t > tNu ? '#FF8A6A' : '#C8D0E8'}>21:00</Txt></g>
          <Persona t={t} x={720} y={990} s={0.8} boca="triste" ojeras={1} ceno={1} mx={-0.8} my={0.1} frio={luz} manoI={{x: -110, y: -270}} manoD={{x: 210, y: 430}} ropa="#5A7AB8" raya="#AFC4EC" />
        </Cam>
        <Vin />
      </g>
    );
  }
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={lerp(1.0, 1.06, prog(t, corte, d))} fx={540} fy={1060}>
        <NeveraDentro t={t} />
        <Persona t={t} x={810} y={1290} s={1.0} brazos={false} boca="triste" ojeras={1} ceno={1} mx={-0.6} my={0.2} frio={1} ropa="#5A7AB8" raya="#AFC4EC" />
      </Cam>
      {[0, 1, 2].map((i) => { const k = prog(t, tNo + i * 0.16, tNo + 0.7 + i * 0.16); return k > 0 ? <g key={i} transform={`translate(${680 + i * 100} ${880 - k * 160}) scale(${back(clamp(k * 3))}) rotate(${(i - 1) * 14})`} opacity={1 - prog(k, 0.8, 1)}><Txt x={0} y={0} s={120} c="#2A3A6A">?</Txt></g> : null; })}
      <Vin />
    </g>
  );
};

// ═════════════════════ e11 · Con Caluru la semana ya está decidida: abres, cocinas y respiras. ═════════════════════
const IcoPollo: React.FC = () => <g><ellipse cx={8} cy={-6} rx={42} ry={34} fill="#C8782E" transform="rotate(-30)" /><rect x={-46} y={18} width={34} height={14} rx={7} fill="#F4EEDD" transform="rotate(-30)" /><circle cx={-50} cy={44} r={10} fill="#F4EEDD" /></g>;
const IcoLentejas: React.FC = () => <g><path d="M-50 -6 A50 30 0 0 0 50 -6 Z" fill="#D8C8A8" /><ellipse cx={0} cy={-6} rx={50} ry={14} fill="#8A5A2A" />{[-24, -8, 10, 26].map((x) => <circle key={x} cx={x} cy={-8} r={6} fill="#C8742E" />)}<circle cx={-4} cy={-12} r={7} fill="#E8602A" /></g>;
const IcoTortilla: React.FC = () => <g><circle r={46} fill="#F2C84A" /><circle r={46} fill="none" stroke="#C8902A" strokeWidth={6} /><path d="M0 0 L46 0 A46 46 0 0 1 23 40 Z" fill="#F8E0A0" /></g>;

const FILAS_PLAN = (t: number) => [
  {titulo: 'Calabacín dorado', sub: 'Hoy · cena', icono: <Rodaja t={t} x={0} y={0} s={0.5} dor={1} cara={false} fil={false} />},
  {titulo: 'Pollo al horno', sub: 'Jueves', icono: <IcoPollo />},
  {titulo: 'Lentejas con verduras', sub: 'Viernes', icono: <IcoLentejas />},
  {titulo: 'Tortilla de papa', sub: 'Sábado', icono: <IcoTortilla />},
];

const EscCaluru: React.FC<E> = ({t, d, c}) => {
  const tDe = c('decidida'), tAb = c('abres'), tCo = c('cocinas'), tRe = c('respiras');
  const corte = tAb - 0.08;
  if (t < corte) {
    return (
      <g>
        <LuzDefs /><MisDefs />
        <Cam z={lerp(0.96, 1.12, ease(prog(t, 0, corte))) + golpe(t, tDe, 0.3) * 0.05} fx={540} fy={1000} rot={Math.sin(t * 2.2) * 1.2}>
          <Casa t={t} calida={1} />
          <rect x={240} y={790} width={90} height={90} rx={8} fill="#FFE070" transform="rotate(-6 285 835)" />
          <Vaho t={t} x={540} y={1300} w={700} n={6} alto={600} o={0.25} />
          <Calabacin t={t} x={170} y={1500} s={0.62} r={-18} boca="feliz" mx={0.7} my={-0.7} brazos={1} />
          <Rodaja t={t} x={915} y={760} s={0.55} dor={1} boca="risa" mx={-0.8} my={0.2} />
          <Rodaja t={t} x={150} y={740} s={0.5} dor={0.85} boca="feliz" mx={0.8} my={0.3} fase={2} />
          {[0, 1, 2, 3, 4, 5].map((i) => <Brillo key={i} x={200 + rnd(i, 7) * 680} y={560 + rnd(i, 8) * 900} k={(t * 0.9 + i / 6) % 1} s={0.9} />)}
          <Movil id="zuM1" x={540} y={1010 + Math.sin(t * 2.6) * 10} r={Math.sin(t * 1.8) * 2} s={0.8} titulo="Caluru" sub="Tu semana" seccion="Plan" brillo={golpe(t, tDe, 0.5)}>
            <PantallaPlan t={t} tDias={-1} tFilas={-2} filas={FILAS_PLAN(t)} hoy={2} destaca={0} tDestaca={tDe} />
            {[0, 1, 2, 3].map((i) => { const k = prog(t, tDe - 0.05 + i * 0.11, tDe + 0.15 + i * 0.11); return k > 0 ? <g key={i} transform={`translate(262 ${-127 + i * 186}) scale(${back(k)})`}><circle r={32} fill="#2F9468" stroke="#06130E" strokeWidth={5} /><path d="M-14 0 L-4 11 L15 -11" stroke="#fff" strokeWidth={8} fill="none" strokeLinecap="round" strokeLinejoin="round" /></g> : null; })}
          </Movil>
        </Cam>
        <Vin />
      </g>
    );
  }
  const alivio = ease(prog(t, tRe - 0.05, tRe + 0.4));
  const sizz = golpe(t, tCo, 0.5);
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={lerp(1.0, 1.05, prog(t, corte, d))} fx={560} fy={1020}>
        <Casa t={t} calida={1} />
        <rect x={240} y={790} width={90} height={90} rx={8} fill="#FFE070" transform="rotate(-6 285 835)" />
        <Persona t={t} x={720} y={980} s={0.8} boca={t > tRe ? 'risa' : 'feliz'} hombros={alivio} mx={-0.2} my={0.5} ropa="#5A7AB8" raya="#AFC4EC" manoI={{x: -112, y: 350}} manoD={{x: 112, y: 350}}
          delante={<Movil id="zuM2" x={0} y={330} s={0.28} titulo="Caluru" sub="Tu semana"><PantallaPlan t={t} tDias={-1} tFilas={-2} filas={FILAS_PLAN(t)} hoy={2} /></Movil>} />
        <rect x={-200} y={1330} width={1480} height={700} fill="url(#zuMadera)" />
        <rect x={-200} y={1320} width={1480} height={24} fill="#F0B478" />
        <Sarten34 x={320} y={1400} s={0.66} tipo="negra" mango={-1}>
          {[[-110, -10], [0, 0], [110, -10]].map(([x, y], i) => <Rodaja3D key={i} t={t} x={x} y={y} s={0.6} dor={1} boca="risa" fase={i} mx={0.5} my={-0.6} />)}
          <Chisporroteo t={t} r={200} n={14} />
        </Sarten34>
        <Vaho t={t} x={320} y={1300} w={300} n={6} alto={400} o={0.35 + sizz * 0.3} />
        <g transform="translate(640 1420)"><path d="M-50 -60 L50 -60 L42 50 Q0 64 -42 50 Z" fill="#E8603A" /><path d="M50 -40 C90 -40 90 20 46 20" stroke="#E8603A" strokeWidth={14} fill="none" /><ellipse cy={-60} rx={50} ry={12} fill="#6A3A1A" /></g>
        <Vaho t={t + 2} x={640} y={1340} w={60} n={4} alto={220} o={0.4} />
        {[0, 1, 2, 3].map((i) => <Brillo key={i} x={220 + i * 70} y={1330 - (i % 2) * 40} k={prog(t, tCo + i * 0.06, tCo + 0.4 + i * 0.06)} s={1} />)}
        {alivio > 0 && alivio < 1 ? <Nube t={t} x={lerp(700, 560, alivio)} y={lerp(870, 800, alivio)} s={0.4 + alivio * 0.3} o={Math.sin(alivio * Math.PI)} /> : null}
      </Cam>
      <Vin />
    </g>
  );
};

// ═════════════════════ e12 · Si tienes iPhone, comenta APP y te envío Caluru. ═════════════════════
const EscCTA: React.FC<E> = ({t, d, c}) => {
  const tCom = c('comenta'), tEnv = c('envío'), tCal = c('Caluru');
  if (t > d - 0.5) {
    return (
      <g>
        <LuzDefs /><MisDefs />
        <Cam z={1.04} fx={540} fy={1010}>
          <Fogon t={t} calor={0.8} />
          <Corona t={t} x={540} y={1010} R={430} />
          <Sarten x={540} y={1010} R={430} mango={-24} />
          <g transform="translate(540 1010)"><PilaDorada t={t} sep={250} s={0.74} dor={1} boca="risa" /><Chisporroteo t={t} r={340} n={30} /></g>
          <Calabacin t={t} x={250} y={1610} s={0.8} r={-10} boca="risa" mx={0.5} my={-0.8} />
        </Cam>
        <rect x={0} y={0} width={1080} height={1920} fill="#fff" opacity={golpe(t, d - 0.5, 0.25) * 0.8} />
        <Vin />
      </g>
    );
  }
  return (
    <g>
      <LuzDefs /><MisDefs />
      <rect x={-100} y={-100} width={1280} height={2120} fill="url(#zuVerde)" />
      {Array.from({length: 40}, (_, i) => { const col = i % 6, fila = Math.floor(i / 6); return <path key={i} d="M0 -34 C20 -16 20 16 0 34 C-20 16 -20 -16 0 -34 Z" transform={`translate(${60 + col * 190 + (fila % 2) * 95} ${360 + fila * 200 + Math.sin(t + i) * 6}) rotate(${fila % 2 ? 24 : -24})`} fill="#BFF0D0" opacity={0.12} />; })}
      {Array.from({length: 12}, (_, i) => { const q = (t * (0.25 + rnd(i, 3) * 0.2) + rnd(i, 4)) % 1; return <Rodaja key={`c${i}`} t={t} x={rnd(i, 5) * 1080} y={lerp(460, 1700, q)} s={0.22} r={t * 90 + i * 40} dor={1} cara={false} fil={false} o={0.8} />; })}
      <ComentarioAPP t={t} tCom={tCom} tApp={-1} tEnv={tEnv + 0.05} x={540} y={700} avatar={<Rodaja t={t} x={0} y={0} s={0.55} dor={1} boca="risa" />} tarjetaPos={{x: 540, y: 1180}} tarjetaDesde="abajo" />
      <EnvioVuela t={t} t0={tEnv - 0.35} t1={tEnv + 0.05} de={{x: 870, y: 720}} a={{x: 540, y: 1180}} alto={200}><Rodaja t={t} x={0} y={0} s={0.5} dor={1} cara={false} /></EnvioVuela>
      <Rodaja t={t} x={160} y={1030} s={0.7} dor={1} boca="risa" mx={0.6} my={-0.6} />
      <Rodaja t={t} x={905} y={1000} s={0.62} dor={1} boca="feliz" mx={-0.6} my={-0.6} fase={2} />
      <Rodaja t={t} x={190} y={1420} s={0.62} dor={1} boca="feliz" mx={0.7} my={-0.4} fase={3} />
      <Rodaja t={t} x={830} y={1420} s={0.6} dor={1} boca="risa" mx={-0.7} my={-0.4} fase={4} />
      <Calabacin t={t} x={540} y={1460} s={0.6} boca="risa" mx={0} my={-0.8} brazos={1} />
      <Estallido x={540} y={1180} k={golpe(t, tCal, 0.5)} c="#FFE38A" r0={300} />
      <Vin />
    </g>
  );
};

export const tramos: Tramo[] = [
  {de: 0, a: 0, C: EscGancho},
  {de: 1, a: 1, C: EscGolpe},
  {de: 2, a: 2, C: EscDato},
  {de: 3, a: 3, C: EscEspacio},
  {de: 4, a: 4, C: EscAmonton},
  {de: 5, a: 5, C: EscFondo},
  {de: 6, a: 6, C: EscCien},
  {de: 7, a: 7, C: EscSobra},
  {de: 8, a: 8, C: EscEnvia},
  {de: 9, a: 9, C: EscRegla},
  {de: 10, a: 10, C: EscProblema},
  {de: 11, a: 11, C: EscCaluru},
  {de: 12, a: 12, C: EscCTA},
];

