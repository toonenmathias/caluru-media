import React from 'react';
import {Cam, Txt, Fuente, back, clamp, ease, easeIn, easeOut, golpe, lerp, prog, rnd, E, P, Tramo} from '../base';
import {LuzDefs, Vol, G, Sombra, Vaho, Vin, Cara, Boca, blob} from '../luz';
import {Movil, PantallaMacros, TarjetaCaluru} from '../kit';

// Paleta del reel: madera miel, azul acero, dorado latón y verde menta
const ORO = '#E8B64A', ORO_O = '#7A4E12', ACERO = '#3E6E8E', ACERO_O = '#1E3C55', MENTA = '#7FD8BE', CORAL = '#FF7A5C', TINTA = '#2A1710', CREMA = '#FFF6E0';

const MisDefs: React.FC = () => (
  <defs>
    <G id="cxOro" c={[[0, '#FFF3BE'], [0.42, '#F4C658'], [0.82, '#C88E28'], [1, '#8A5A14']]} />
    <G id="cxAcero" c={[[0, '#D2E4F0'], [0.5, '#7BA2BE'], [1, '#2E4E68']]} />
    <G id="cxPiel" c={[[0, '#FFDCC2'], [0.6, '#F0B48E'], [1, '#CC8A62']]} />
    <G id="cxPan" c={[[0, '#FFE0A6'], [0.55, '#EDA350'], [1, '#B8631E']]} />
    <G id="cxCarne" c={[[0, '#9A5634'], [1, '#4A2010']]} />
    <G id="cxLech" c={[[0, '#D8F59A'], [0.55, '#86CC4E'], [1, '#3F8A2C']]} />
    <G id="cxPlato" c={[[0, '#FFFFFF'], [0.7, '#F1F4F6'], [1, '#C9D3DA']]} />
    <G id="cxMenta" c={[[0, '#E6FFF6'], [0.5, '#8FE3C8'], [1, '#3E9E86']]} />
    <G id="cxCoral" c={[[0, '#FFD0C2'], [0.5, '#FF8A6C'], [1, '#C9482E']]} />
    <G id="cxBlanco" c={[[0, '#FFFFFF'], [0.6, '#EEF3F5'], [1, '#B9C6CE']]} />
    <G id="cxNegro" c={[[0, '#7A8A96'], [0.5, '#33404A'], [1, '#12181E']]} />
    <G id="cxHalo" cx="50%" cy="50%" r="50%" c={[[0, '#FFE9A8', 0.75], [0.5, '#FFD77A', 0.3], [1, '#FFD77A', 0]]} />
    <G id="cxHaloM" cx="50%" cy="50%" r="50%" c={[[0, '#C8FFEC', 0.6], [0.55, '#7FD8BE', 0.22], [1, '#7FD8BE', 0]]} />
    <G id="cxFrio" cx="50%" cy="50%" r="50%" c={[[0, '#BFE6FF', 0.55], [1, '#BFE6FF', 0]]} />
    <linearGradient id="cxCam" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#5A97D6" /><stop offset="1" stopColor="#2A5690" /></linearGradient>
    <linearGradient id="cxCamC" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FF9A80" /><stop offset="1" stopColor="#D2553C" /></linearGradient>
    <linearGradient id="cxCamN" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFB45C" /><stop offset="1" stopColor="#D8701E" /></linearGradient>
    <linearGradient id="cxCamP" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#B9D8F0" /><stop offset="1" stopColor="#7FA6C8" /></linearGradient>
    <linearGradient id="cxParedDia" x1="0" y1="0" x2="0.25" y2="1"><stop offset="0" stopColor="#173B4C" /><stop offset="0.35" stopColor="#2F6577" /><stop offset="1" stopColor="#5E9C9C" /></linearGradient>
    <linearGradient id="cxParedNoche" x1="0" y1="0" x2="0.25" y2="1"><stop offset="0" stopColor="#070F1C" /><stop offset="0.4" stopColor="#12243B" /><stop offset="1" stopColor="#22405C" /></linearGradient>
    <linearGradient id="cxParedCal" x1="0" y1="0" x2="0.25" y2="1"><stop offset="0" stopColor="#2C4A4C" /><stop offset="0.4" stopColor="#5E8B80" /><stop offset="1" stopColor="#E9C48E" /></linearGradient>
    <linearGradient id="cxCieloDia" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#9FD6F0" /><stop offset="1" stopColor="#FFF0C4" /></linearGradient>
    <linearGradient id="cxCieloNoche" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0A1430" /><stop offset="1" stopColor="#2A3E6E" /></linearGradient>
    <linearGradient id="cxCieloCal" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFB98A" /><stop offset="1" stopColor="#FFE9B0" /></linearGradient>
    <linearGradient id="cxMiel" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#E9B06A" /><stop offset="0.4" stopColor="#D2924A" /><stop offset="1" stopColor="#9A5E2A" /></linearGradient>
    <linearGradient id="cxMielT" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#F0BE78" /><stop offset="0.5" stopColor="#D69A52" /><stop offset="1" stopColor="#A9682F" /></linearGradient>
    <linearGradient id="cxPizarra" x1="0" y1="0" x2="0.2" y2="1"><stop offset="0" stopColor="#0F2E2A" /><stop offset="0.35" stopColor="#1F5A4E" /><stop offset="1" stopColor="#2F7E6B" /></linearGradient>
    <linearGradient id="cxGym" x1="0" y1="0" x2="0.2" y2="1"><stop offset="0" stopColor="#0E1C2A" /><stop offset="0.4" stopColor="#1E3A50" /><stop offset="1" stopColor="#3B6A84" /></linearGradient>
    <linearGradient id="cxGoma" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3C8460" /><stop offset="1" stopColor="#173E2C" /></linearGradient>
    <linearGradient id="cxRayas" x1="0" y1="0" x2="0.2" y2="1"><stop offset="0" stopColor="#13283A" /><stop offset="0.4" stopColor="#2C5470" /><stop offset="1" stopColor="#4D7F94" /></linearGradient>
    <linearGradient id="cxSalon" x1="0" y1="0" x2="0.2" y2="1"><stop offset="0" stopColor="#123236" /><stop offset="0.4" stopColor="#24585A" /><stop offset="1" stopColor="#3F8079" /></linearGradient>
    <linearGradient id="cxSol" x1="0" y1="0" x2="0.3" y2="1"><stop offset="0" stopColor="#2A1A10" /><stop offset="0.35" stopColor="#7A3E1A" /><stop offset="1" stopColor="#E89A4A" /></linearGradient>
    <linearGradient id="cxRayo" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#FFF1C4" stopOpacity="0.42" /><stop offset="1" stopColor="#FFF1C4" stopOpacity="0" /></linearGradient>
    <linearGradient id="cxLingote" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFE58A" /><stop offset="0.5" stopColor="#E9B13C" /><stop offset="1" stopColor="#A9741C" /></linearGradient>
    <linearGradient id="cxSofa" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#5C8FB0" /><stop offset="1" stopColor="#2C5470" /></linearGradient>
    <Vol id="cxVPiel" b={10} s="#7A3A1E" so={0.45} lo={0.45} e={0.35} ex={26} />
    <Vol id="cxVMet" b={9} s="#4A2A08" so={0.55} lo={0.55} e={0.7} ex={30} />
    <Vol id="cxVPapel" b={6} s="#7A6440" so={0.35} lo={0.5} e={0.2} ex={20} />
    <Vol id="cxVMueble" b={12} s="#2A1606" so={0.5} lo={0.35} e={0.3} ex={24} />
    <clipPath id="cxRev5"><rect x={120} y={1180} width={840} height={180} /></clipPath>
  </defs>
);

// ───────────────────────── utilidades ─────────────────────────
const rueda = (r: number, n: number, h = 0.17) => {
  const pts: string[] = [];
  for (let i = 0; i < n; i++) {
    const a0 = (i / n) * Math.PI * 2, da = (Math.PI * 2) / n;
    ([[a0, r], [a0 + da * 0.14, r * (1 + h)], [a0 + da * 0.42, r * (1 + h)], [a0 + da * 0.56, r]] as [number, number][]).forEach(([a, q]) => pts.push(`${(Math.cos(a) * q).toFixed(1)} ${(Math.sin(a) * q).toFixed(1)}`));
  }
  return `M${pts.join(' L')} Z`;
};
const arco = (r: number, a0: number, a1: number) => {
  const p = (a: number) => `${(Math.cos((a * Math.PI) / 180) * r).toFixed(1)} ${(Math.sin((a * Math.PI) / 180) * r).toFixed(1)}`;
  return `M${p(a0)} A${r} ${r} 0 ${a1 - a0 > 180 ? 1 : 0} 1 ${p(a1)}`;
};
const temblor = (t: number, t0: number, dur: number, amp: number) => Math.sin(t * 55) * amp * golpe(t, t0, dur);

// Cifra grande con sombra
const Num: React.FC<{x: number; y: number; s: number; txt: string; c?: string; k?: number; r?: number}> = ({x, y, s, txt, c = ORO, k = 1, r = 0}) => {
  if (k <= 0) return null;
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${back(k)})`}>
      <Txt x={4} y={8} s={s} c={TINTA} o={0.55}>{txt}</Txt>
      <Txt x={0} y={0} s={s} c={c}>{txt}</Txt>
    </g>
  );
};
// Cartel redondeado (≥ 44 px)
const Tag: React.FC<{x: number; y: number; txt: string; k: number; col?: string; tinta?: string; s?: number; r?: number}> = ({x, y, txt, k, col = CREMA, tinta = TINTA, s = 1, r = 0}) => {
  if (k <= 0) return null;
  const w = txt.length * 26 + 64;
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${back(k) * s})`}>
      <rect x={-w / 2 + 4} y={-34} width={w} height={80} rx={40} fill={TINTA} opacity={0.35} />
      <rect x={-w / 2} y={-40} width={w} height={80} rx={40} fill={col} stroke={TINTA} strokeWidth={5} />
      <Txt x={0} y={16} s={46} c={tinta}>{txt}</Txt>
    </g>
  );
};
// Insignia redonda con el número del paso
const Paso: React.FC<{x: number; y: number; n: string; k: number}> = ({x, y, n, k}) => (k <= 0 ? null : (
  <g transform={`translate(${x} ${y}) scale(${back(k)}) rotate(${(1 - clamp(k)) * -90})`}>
    <circle r={78} fill="url(#cxOro)" filter="url(#cxVMet)" />
    <circle r={60} fill="none" stroke={ORO_O} strokeWidth={5} strokeDasharray="10 8" />
    <Txt x={0} y={34} s={96} c={TINTA}>{n}</Txt>
  </g>
));

// ───────────────────────── personas ─────────────────────────
type Pelo = 'corto' | 'mono' | 'capucha';
const Persona: React.FC<{t: number; x: number; y: number; s?: number; r?: number; cam?: string; pelo?: Pelo; boca?: Boca; mx?: number; my?: number; mi?: P; md?: P; piernas?: boolean; corre?: number; pijama?: boolean; cabeza?: number; children?: React.ReactNode}> = ({t, x, y, s = 1, r = 0, cam = 'url(#cxCam)', pelo = 'corto', boca = 'feliz', mx = 0, my = 0, mi = {x: -118, y: -205}, md = {x: 118, y: -205}, piernas = true, corre = 0, pijama = false, cabeza = 0, children}) => {
  const sh = {i: {x: -80, y: -385}, d: {x: 80, y: -385}};
  const brazo = (a: P, b: P, lado: number, key: string) => {
    const m = {x: (a.x + b.x) / 2 + lado * 34, y: (a.y + b.y) / 2 + 10};
    const d = `M${a.x} ${a.y} Q${m.x} ${m.y} ${b.x} ${b.y}`;
    return (
      <g key={key}>
        <path d={d} stroke="#E4A47E" strokeWidth={36} fill="none" strokeLinecap="round" />
        <path d={`M${a.x} ${a.y} L${lerp(a.x, m.x, 0.55)} ${lerp(a.y, m.y, 0.55)}`} stroke={cam} strokeWidth={50} fill="none" strokeLinecap="round" />
        <circle cx={b.x} cy={b.y} r={26} fill="url(#cxPiel)" />
      </g>
    );
  };
  const pc = corre ? Math.sin(t * 16) * 16 * corre : 0;
  const pelC = pelo === 'mono' ? '#5A2A16' : pelo === 'capucha' ? '#2A1A12' : '#3A2416';
  return (
    <g transform={`translate(${x} ${y - Math.abs(pc) * 1.2}) rotate(${r}) scale(${s})`}>
      {piernas ? <Sombra x={0} y={6} rx={130} ry={22} /> : null}
      <g filter="url(#cxVPiel)">
        {piernas ? [-1, 1].map((l) => (
          <g key={l} transform={`rotate(${l * pc} ${l * 40} -200)`}>
            <path d={`M${l * 40 - 34} -205 L${l * 40 + 34} -205 L${l * 44 + 28} -26 L${l * 44 - 28} -26 Z`} fill={pijama ? '#8FB3D6' : '#2B3A4A'} />
            <path d={`M${l * 44 - 36} -30 Q${l * 44 - 36} -48 ${l * 44} -48 Q${l * 44 + 44} -48 ${l * 44 + 44} -6 L${l * 44 - 36} -6 Z`} fill={pijama ? '#F1E6D6' : '#F4EEDD'} />
          </g>
        )) : null}
        {pelo === 'capucha' ? <circle cx={0} cy={-500} r={122} fill={cam} /> : null}
        <rect x={-24} y={-450} width={48} height={50} fill="#E4A47E" />
        <path d="M-96 -390 Q-98 -418 -62 -420 L62 -420 Q98 -418 96 -390 L108 -196 Q0 -178 -108 -196 Z" fill={cam} />
        {pijama ? [0, 1, 2, 3].map((i) => <path key={i} d={`M${-100 + i * 2} ${-370 + i * 45} L${100 - i * 2} ${-370 + i * 45}`} stroke="#fff" strokeWidth={8} opacity={0.5} />) : null}
        <path d="M-30 -420 Q0 -396 30 -420" stroke="#E4A47E" strokeWidth={12} fill="none" />
        <g transform={`rotate(${cabeza} 0 -440)`}>
          <circle cx={-90} cy={-515} r={20} fill="#E4A47E" /><circle cx={90} cy={-515} r={20} fill="#E4A47E" />
          <circle cx={0} cy={-515} r={92} fill="url(#cxPiel)" />
          {pelo === 'mono' ? <circle cx={0} cy={-622} r={40} fill={pelC} /> : null}
          <path d="M-96 -515 C-104 -628 104 -628 96 -515 C86 -566 40 -590 -10 -576 C-50 -590 -82 -566 -96 -515 Z" fill={pelC} />
        </g>
        {brazo(sh.i, mi, -1, 'i')}
        {brazo(sh.d, md, 1, 'd')}
      </g>
      <Cara t={t} x={Math.sin((cabeza * Math.PI) / 180) * 75} y={-525 + Math.abs(cabeza) * 0.3} s={0.4} sep={80} mx={mx} my={my} boca={boca} r={cabeza} />
      {children}
    </g>
  );
};

// ───────────────────────── objetos ─────────────────────────
const Engranaje: React.FC<{x: number; y: number; r: number; n?: number; rot?: number; txt?: string; acero?: boolean; k?: number; ts?: number}> = ({x, y, r, n = 14, rot = 0, txt, acero = false, k = 1, ts}) => {
  if (k <= 0) return null;
  const osc = acero ? ACERO_O : ORO_O, fs = ts ?? Math.max(44, r * 0.34);
  return (
    <g transform={`translate(${x} ${y}) scale(${back(k)})`}>
      <g transform={`rotate(${rot})`} filter="url(#cxVMet)">
        <path d={rueda(r, n)} fill={acero ? 'url(#cxAcero)' : 'url(#cxOro)'} />
        {Array.from({length: 6}, (_, i) => { const a = (i * Math.PI) / 3; return <circle key={i} cx={Math.cos(a) * r * 0.66} cy={Math.sin(a) * r * 0.66} r={r * 0.11} fill={osc} />; })}
      </g>
      <circle r={r * 0.56} fill={CREMA} stroke={osc} strokeWidth={6} />
      {txt ? <Txt x={0} y={fs * 0.36} s={fs} c={TINTA}>{txt}</Txt> : null}
    </g>
  );
};

const Reloj: React.FC<{t: number; x: number; y: number; r: number; vel?: number; boca?: Boca; mx?: number; my?: number; late?: number}> = ({t, x, y, r, vel = 1, boca = 'feliz', mx = 0, my = 0, late = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${1 + late * 0.06})`}>
    <Sombra x={0} y={r * 1.05} rx={r * 0.9} ry={r * 0.14} />
    <circle r={r * 1.1} fill="url(#cxOro)" filter="url(#cxVMet)" />
    <circle r={r * 0.97} fill="#10263A" />
    <g filter="url(#cxVMet)">
      <g transform={`translate(${-r * 0.42} ${-r * 0.3}) rotate(${t * 60 * vel})`}><path d={rueda(r * 0.34, 12)} fill="url(#cxOro)" /></g>
      <g transform={`translate(${r * 0.4} ${-r * 0.36}) rotate(${-t * 80 * vel})`}><path d={rueda(r * 0.26, 10)} fill="url(#cxAcero)" /></g>
      <g transform={`translate(${r * 0.18} ${r * 0.46}) rotate(${t * 50 * vel})`}><path d={rueda(r * 0.38, 14)} fill="url(#cxOro)" /></g>
      <g transform={`translate(${-r * 0.5} ${r * 0.42}) rotate(${-t * 90 * vel})`}><path d={rueda(r * 0.2, 9)} fill="url(#cxAcero)" /></g>
    </g>
    {Array.from({length: 12}, (_, i) => { const a = (i / 12) * Math.PI * 2; return <line key={i} x1={Math.cos(a) * r * 0.82} y1={Math.sin(a) * r * 0.82} x2={Math.cos(a) * r * 0.94} y2={Math.sin(a) * r * 0.94} stroke={CREMA} strokeWidth={i % 3 ? 6 : 12} strokeLinecap="round" />; })}
    <g transform={`rotate(${t * 40 * vel})`}><path d={`M-8 0 L0 ${-r * 0.86} L8 0 Z`} fill={CORAL} /></g>
    <g transform={`rotate(${t * 6 * vel + 120})`}><path d={`M-12 0 L0 ${-r * 0.62} L12 0 Z`} fill={CREMA} /></g>
    <circle r={r * 0.42} fill="url(#cxBlanco)" filter="url(#cxVPapel)" />
    <Cara t={t} x={0} y={-r * 0.1} s={r * 0.0021} mx={mx} my={my} boca={boca} />
  </g>
);

const Crono: React.FC<{x: number; y: number; s?: number; frac: number; txt: string; sacude?: number}> = ({x, y, s = 1, frac, txt, sacude = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${sacude}) scale(${s})`}>
    <Sombra x={0} y={130} rx={110} />
    <rect x={-26} y={-158} width={52} height={40} rx={10} fill="url(#cxAcero)" />
    <circle r={130} fill="url(#cxCoral)" filter="url(#cxVMet)" />
    <circle r={98} fill={CREMA} />
    <path d={arco(80, -90, -90 + 359.9 * clamp(frac))} stroke={MENTA} strokeWidth={22} fill="none" strokeLinecap="round" />
    {Array.from({length: 12}, (_, i) => { const a = (i / 12) * Math.PI * 2; return <line key={i} x1={Math.cos(a) * 92} y1={Math.sin(a) * 92} x2={Math.cos(a) * 100} y2={Math.sin(a) * 100} stroke={TINTA} strokeWidth={5} />; })}
    <Txt x={0} y={22} s={64} c={TINTA}>{txt}</Txt>
  </g>
);

const Bascula: React.FC<{x: number; y: number; s?: number; ang: number}> = ({x, y, s = 1, ang}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <Sombra x={0} y={34} rx={240} ry={34} />
    <rect x={-205} y={-40} width={410} height={70} rx={30} fill="#7E98A8" />
    <g filter="url(#cxVMet)"><rect x={-205} y={-215} width={410} height={210} rx={46} fill="url(#cxBlanco)" /></g>
    <rect x={-112} y={-200} width={224} height={92} rx={24} fill="#FFFBEF" stroke="#3A4A55" strokeWidth={6} />
    {Array.from({length: 11}, (_, i) => { const a = ((-60 + i * 12) * Math.PI) / 180; return <line key={i} x1={Math.sin(a) * 62} y1={-118 - Math.cos(a) * 62} x2={Math.sin(a) * (i % 5 ? 72 : 80)} y2={-118 - Math.cos(a) * (i % 5 ? 72 : 80)} stroke="#3A4A55" strokeWidth={4} />; })}
    <line x1={0} y1={-118} x2={Math.sin((ang * Math.PI) / 180) * 74} y2={-118 - Math.cos((ang * Math.PI) / 180) * 74} stroke="#E0402A" strokeWidth={7} strokeLinecap="round" />
    <circle cx={0} cy={-118} r={9} fill="#3A4A55" />
    {[-1, 1].map((l) => (
      <g key={l}>
        <rect x={l * 90 - 62} y={-96} width={124} height={74} rx={26} fill="#AFC0CA" />
        {[0, 1, 2, 3].map((i) => <line key={i} x1={l * 90 - 46 + i * 30} y1={-86} x2={l * 90 - 46 + i * 30} y2={-32} stroke="#8EA2AE" strokeWidth={6} strokeLinecap="round" />)}
      </g>
    ))}
  </g>
);

const Hoja: React.FC<{x: number; y: number; s?: number; r?: number}> = ({x, y, s = 1, r = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <path d="M0 0 C-60 -16 -78 -120 -10 -170 C-2 -150 18 -152 22 -168 C80 -110 62 -18 0 0 Z" fill="url(#cxLech)" />
    <path d="M0 -6 Q4 -80 4 -150 M2 -50 L-36 -84 M3 -80 L38 -112 M2 -110 L-28 -138" stroke="#E8FFC8" strokeWidth={5} fill="none" opacity={0.8} strokeLinecap="round" />
  </g>
);
const Plato: React.FC<{x: number; y: number; s?: number; children?: React.ReactNode}> = ({x, y, s = 1, children}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <Sombra x={0} y={22} rx={210} ry={30} />
    <g filter="url(#vBola)"><ellipse rx={200} ry={56} fill="url(#cxPlato)" /></g>
    <ellipse rx={140} ry={36} fill="#E6ECEF" />
    {children}
  </g>
);

const Burger: React.FC<{t: number; x: number; y: number; s?: number; r?: number; boca?: Boca; mx?: number; my?: number; saluda?: number; anda?: number}> = ({t, x, y, s = 1, r = 0, boca = 'feliz', mx = 0, my = 0, saluda = 0, anda = 0}) => {
  const w = Math.sin(t * 14) * 28 * saluda, pa = Math.sin(t * 14) * 14 * anda;
  return (
    <g transform={`translate(${x} ${y - Math.abs(pa) * 0.8}) rotate(${r}) scale(${s})`}>
      <Sombra x={0} y={50} rx={140} ry={20} />
      {[-1, 1].map((l) => <path key={l} d={`M${l * 50} 10 L${l * 50 + l * pa} 48`} stroke="#B8631E" strokeWidth={14} strokeLinecap="round" />)}
      <g filter="url(#vMiga)">
        <path d="M-122 -14 Q-124 22 -96 24 L96 24 Q124 22 122 -14 Z" fill="url(#cxPan)" />
        <rect x={-134} y={-70} width={268} height={58} rx={29} fill="url(#cxCarne)" />
        <path d="M-130 -72 L130 -72 L104 -30 L66 -52 L24 -22 L-24 -52 L-70 -26 Z" fill="#FFC93C" />
        <path d="M-140 -78 Q-120 -60 -100 -80 Q-80 -60 -60 -80 Q-40 -60 -20 -80 Q0 -60 20 -80 Q40 -60 60 -80 Q80 -60 100 -80 Q120 -60 140 -78 L140 -90 L-140 -90 Z" fill="#6CC24A" />
        <path d="M-128 -84 C-128 -206 128 -206 128 -84 Z" fill="url(#cxPan)" />
      </g>
      {[[-70, -150], [-20, -172], [36, -165], [80, -140], [-90, -116], [96, -108]].map(([a, b], i) => <ellipse key={i} cx={a} cy={b} rx={9} ry={5} fill="#FFF4D6" transform={`rotate(${i * 30} ${a} ${b})`} />)}
      <Cara t={t + 0.4} x={0} y={-140} s={0.36} mx={mx} my={my} boca={boca} />
      {saluda > 0 ? <g><path d={`M128 -110 Q170 -130 ${180 + w * 0.3} ${-180 + w}`} stroke="#E89B47" strokeWidth={14} fill="none" strokeLinecap="round" /><circle cx={180 + w * 0.3} cy={-180 + w} r={14} fill="#E89B47" /></g> : null}
    </g>
  );
};

const Balanza: React.FC<{x: number; y: number; s?: number; ang: number; alto?: number; izq?: React.ReactNode; der?: React.ReactNode}> = ({x, y, s = 1, ang, alto = 560, izq, der}) => {
  const L2 = 300, a = (ang * Math.PI) / 180;
  const ext = (l: number): P => ({x: l * L2 * Math.cos(a), y: l * L2 * Math.sin(a)});
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <Sombra x={0} y={alto + 20} rx={220} ry={30} />
      <g filter="url(#cxVMet)">
        <path d={`M-170 ${alto + 18} Q-170 ${alto - 30} -60 ${alto - 40} L60 ${alto - 40} Q170 ${alto - 30} 170 ${alto + 18} Z`} fill="url(#cxOro)" />
        <rect x={-18} y={-10} width={36} height={alto - 30} rx={14} fill="url(#cxOro)" />
        <g transform={`rotate(${ang})`}><rect x={-L2 - 20} y={-16} width={(L2 + 20) * 2} height={32} rx={16} fill="url(#cxOro)" /></g>
      </g>
      <path d="M-26 -10 L0 -70 L26 -10 Z" fill={ORO_O} />
      {[-1, 1].map((l) => {
        const e = ext(l), py = e.y + 270;
        return (
          <g key={l}>
            <path d={`M${e.x} ${e.y} L${e.x - 120} ${py} M${e.x} ${e.y} L${e.x + 120} ${py} M${e.x} ${e.y} L${e.x} ${py}`} stroke="#B08A3E" strokeWidth={5} />
            <circle cx={e.x} cy={e.y} r={18} fill={ORO_O} />
            <g transform={`translate(${e.x} ${py})`}>
              {l < 0 ? izq : der}
              <g filter="url(#cxVMet)"><path d="M-140 0 Q-120 74 0 78 Q120 74 140 0 Z" fill="url(#cxOro)" /></g>
              <ellipse rx={140} ry={16} fill="#F7D57E" opacity={0.6} />
            </g>
          </g>
        );
      })}
    </g>
  );
};

const Dial: React.FC<{t: number; x: number; y: number; r: number; ang: number; marca?: number; iconos?: boolean}> = ({t, x, y, r, ang, marca = -1, iconos = true}) => {
  const cols = [MENTA, ORO, CORAL], txt = ['1,2', '1,55', '1,7'];
  const fs = Math.max(46, r * 0.13);
  return (
    <g transform={`translate(${x} ${y})`}>
      <g filter="url(#cxVMet)"><path d={`M${-r * 1.08} 40 A${r * 1.08} ${r * 1.08} 0 0 1 ${r * 1.08} 40 Z`} fill="url(#cxAcero)" /></g>
      <path d={`M${-r} 20 A${r} ${r} 0 0 1 ${r} 20 Z`} fill="#0F2233" />
      {[0, 1, 2].map((i) => <path key={i} d={arco(r * 0.82, 181 + i * 60, 239 + i * 60)} stroke={cols[i]} strokeWidth={r * 0.17 * (i === marca ? 1.25 : 1)} fill="none" opacity={i === marca || marca < 0 ? 1 : 0.55} />)}
      {Array.from({length: 19}, (_, i) => { const a = Math.PI + (i / 18) * Math.PI; return <line key={i} x1={Math.cos(a) * r * 0.64} y1={Math.sin(a) * r * 0.64} x2={Math.cos(a) * r * (i % 3 ? 0.68 : 0.71)} y2={Math.sin(a) * r * (i % 3 ? 0.68 : 0.71)} stroke={CREMA} strokeWidth={4} opacity={0.7} />; })}
      {[0, 1, 2].map((i) => { const a = ((210 + i * 60) * Math.PI) / 180; return <Txt key={i} x={Math.cos(a) * r * 0.5} y={Math.sin(a) * r * 0.5 + fs * 0.35} s={fs} c={i === marca ? '#fff' : CREMA}>{txt[i]}</Txt>; })}
      {iconos ? (
        <g>
          <g transform={`translate(${-r * 1.0} ${-r * 0.5}) scale(${r / 520})`}><Sofa t={t} x={0} y={0} s={0.5} /></g>
          <g transform={`translate(0 ${-r * 1.2}) scale(${r / 420})`}><Mancuerna x={0} y={0} s={0.5} r={-10} /></g>
          <g transform={`translate(${r * 1.0} ${-r * 0.48}) scale(${r / 420})`}><Zapa x={0} y={0} s={0.5} /></g>
        </g>
      ) : null}
      <g transform={`rotate(${ang})`}><path d={`M0 -16 L${r * 0.86} -3 L${r * 0.86} 3 L0 16 Z`} fill="#FF5A3A" /></g>
      <circle r={r * 0.11} fill="url(#cxOro)" filter="url(#cxVMet)" />
    </g>
  );
};

const Sofa: React.FC<{t: number; x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <Sombra x={0} y={150} rx={420} ry={40} />
    <g filter="url(#cxVMueble)">
      <rect x={-380} y={-170} width={760} height={230} rx={60} fill="url(#cxSofa)" />
      <rect x={-400} y={20} width={800} height={120} rx={40} fill="url(#cxSofa)" />
      <rect x={-440} y={-60} width={110} height={210} rx={50} fill="#3D6A88" />
      <rect x={330} y={-60} width={110} height={210} rx={50} fill="#3D6A88" />
    </g>
    <path d="M0 -150 L0 40" stroke="#24465C" strokeWidth={6} opacity={0.6} />
    <rect x={-360} y={140} width={30} height={40} rx={6} fill="#5A3A1A" /><rect x={330} y={140} width={30} height={40} rx={6} fill="#5A3A1A" />
  </g>
);
const Mancuerna: React.FC<{x: number; y: number; s?: number; r?: number}> = ({x, y, s = 1, r = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} filter="url(#cxVMet)">
    <rect x={-110} y={-14} width={220} height={28} rx={10} fill="#9AA8B2" />
    {[-1, 1].map((l) => <g key={l}><rect x={l * 110 - 30} y={-70} width={60} height={140} rx={18} fill="url(#cxNegro)" /><rect x={l * 70 - 16} y={-52} width={32} height={104} rx={12} fill="url(#cxNegro)" /></g>)}
  </g>
);
const Zapa: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} filter="url(#cxVMueble)">
    <path d="M-120 40 L-120 -30 Q-110 -70 -60 -60 Q-20 -10 40 -10 Q120 0 130 30 L130 40 Z" fill={CORAL} />
    <rect x={-128} y={30} width={266} height={30} rx={14} fill={CREMA} />
    {[0, 1, 2].map((i) => <line key={i} x1={-70 + i * 24} y1={-44 + i * 10} x2={-40 + i * 24} y2={-50 + i * 10} stroke="#fff" strokeWidth={7} strokeLinecap="round" />)}
  </g>
);
const PesaRusa: React.FC<{x: number; y: number; s?: number; r?: number}> = ({x, y, s = 1, r = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <Sombra x={0} y={96} rx={100} ry={18} />
    <g filter="url(#cxVMet)">
      <path d="M-60 -60 Q-66 -130 0 -132 Q66 -130 60 -60" stroke="#2E3A44" strokeWidth={30} fill="none" />
      <circle cx={0} cy={10} r={96} fill="url(#cxNegro)" />
    </g>
  </g>
);
const Pesita: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-34 0 L-26 -46 L26 -46 L34 0 Z" fill="url(#cxOro)" />
    <rect x={-10} y={-62} width={20} height={18} rx={6} fill="#C88E28" />
    <path d="M-22 -40 L-28 -6" stroke="#FFF3BE" strokeWidth={5} opacity={0.8} />
  </g>
);
const Moneda: React.FC<{x: number; y: number; s?: number; r?: number}> = ({x, y, s = 1, r = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <ellipse cx={0} cy={10} rx={58} ry={22} fill="#A9741C" />
    <ellipse cx={0} cy={0} rx={58} ry={22} fill="url(#cxOro)" />
    <path d="M-4 -14 Q14 -4 4 8 Q16 4 12 -6" stroke="#B8631E" strokeWidth={4} fill="none" />
  </g>
);
const Pila: React.FC<{x: number; y: number; n: number; s?: number}> = ({x, y, n, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <Sombra x={0} y={20} rx={90} ry={16} />
    <g filter="url(#cxVMet)">{Array.from({length: Math.max(0, Math.floor(n))}, (_, i) => <Moneda key={i} x={Math.sin(i * 1.7) * 6} y={-i * 20} />)}</g>
  </g>
);

const Libreta: React.FC<{x: number; y: number; w: number; h: number; r?: number; cierra?: number; children?: React.ReactNode}> = ({x, y, w, h, r = 0, cierra = 0, children}) => (
  <g transform={`translate(${x} ${y}) rotate(${r})`}>
    <rect x={-w / 2 + 14} y={-h / 2 + 18} width={w} height={h} rx={18} fill="#000" opacity={0.25} />
    <g filter="url(#cxVPapel)"><rect x={-w / 2} y={-h / 2} width={w} height={h} rx={18} fill="#FFFBEE" /></g>
    {Array.from({length: Math.floor(h / 70) - 1}, (_, i) => <line key={i} x1={-w / 2 + 20} x2={w / 2 - 20} y1={-h / 2 + 90 + i * 70} y2={-h / 2 + 90 + i * 70} stroke="#9EC3DA" strokeWidth={3} />)}
    <line x1={-w / 2 + 70} x2={-w / 2 + 70} y1={-h / 2} y2={h / 2} stroke="#F09A8A" strokeWidth={4} />
    {children}
    {Array.from({length: Math.floor(w / 70)}, (_, i) => <rect key={`a${i}`} x={-w / 2 + 40 + i * 70} y={-h / 2 - 18} width={16} height={40} rx={8} fill="#8A96A0" />)}
    {cierra > 0 ? <g transform={`translate(0 ${-h / 2}) scale(1 ${cierra})`}><rect x={-w / 2} y={0} width={w} height={h} rx={18} fill={ACERO} /><rect x={-w / 2 + 30} y={40} width={w * 0.5} height={70} rx={12} fill={CREMA} opacity={0.85} /></g> : null}
  </g>
);

const Calendario: React.FC<{x: number; y: number; s?: number; r?: number; flip?: number; txt?: string; marcas?: number[]}> = ({x, y, s = 1, r = 0, flip = 0, txt, marcas = []}) => {
  const f = flip % 1;
  const hoja = (k: number) => (
    <g>
      <rect x={-200} y={-150} width={400} height={340} rx={10} fill="#FFFDF4" />
      {Array.from({length: 28}, (_, i) => <rect key={i} x={-178 + (i % 7) * 51} y={-128 + Math.floor(i / 7) * 76} width={44} height={66} rx={6} fill={i % 7 > 4 ? '#F6E2D6' : '#EEF2F2'} />)}
      {k > 0 ? marcas.map((m, i) => (m > 0 ? <path key={`m${i}`} d={`M${-168 + (i % 7) * 51} ${-96 + Math.floor(i / 7) * 76} l12 16 l22 -30`} stroke="#2FA27A" strokeWidth={9} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={clamp(m * 3)} transform={`scale(1)`} /> : null)) : null}
    </g>
  );
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
      <rect x={-196} y={-226} width={400} height={430} rx={14} fill="#000" opacity={0.25} transform="translate(10 12)" />
      <g filter="url(#cxVPapel)">
        <rect x={-200} y={-230} width={400} height={420} rx={14} fill="#FFFDF4" />
        <rect x={-200} y={-230} width={400} height={84} rx={14} fill={CORAL} />
      </g>
      {txt ? <Txt x={0} y={-172} s={46} c="#fff">{txt}</Txt> : null}
      {hoja(1)}
      {flip > 0 && f > 0.02 ? <g transform={`translate(0 -150) scale(1 ${Math.cos(f * Math.PI)}) translate(0 150)`} opacity={1 - f * 0.6}>{hoja(0)}</g> : null}
      {[-120, 0, 120].map((xx) => <rect key={xx} x={xx - 8} y={-250} width={16} height={44} rx={8} fill="#5A6670" />)}
    </g>
  );
};

const Calculadora: React.FC<{t: number; x: number; y: number; s?: number; r?: number; boca?: Boca; humo?: number; duerme?: boolean}> = ({t, x, y, s = 1, r = 0, boca = 'o', humo = 0, duerme = false}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <Sombra x={0} y={150} rx={130} />
    {humo > 0 ? <g opacity={humo}><Vaho t={t} x={0} y={-160} w={120} n={6} alto={300} o={0.7} /></g> : null}
    <g filter="url(#cxVMueble)"><rect x={-120} y={-160} width={240} height={310} rx={30} fill="#56636E" /></g>
    <rect x={-96} y={-136} width={192} height={70} rx={10} fill={duerme ? '#5E6B60' : '#B9E8B0'} />
    {Array.from({length: 12}, (_, i) => <rect key={i} x={-94 + (i % 4) * 48} y={-48 + Math.floor(i / 4) * 54} width={38} height={42} rx={8} fill={i % 4 === 3 ? CORAL : '#E8ECEF'} />)}
    <Cara t={duerme ? 0.95 : t} x={0} y={-112} s={0.26} boca={boca} />
    {duerme ? <Txt x={130} y={-170 - ((t * 30) % 40)} s={48} c={CREMA} o={0.8}>z</Txt> : null}
  </g>
);

const Lapiz: React.FC<{t: number; x: number; y: number; s?: number; r?: number}> = ({t, x, y, s = 1, r = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <g filter="url(#cxVMueble)">
      <rect x={-34} y={-260} width={68} height={240} rx={10} fill="#F6C443" />
      <rect x={-34} y={-290} width={68} height={40} rx={10} fill="#F29AA0" />
    </g>
    <path d="M-34 -20 L0 60 L34 -20 Z" fill="#F2D2A6" /><path d="M-10 36 L0 60 L10 36 Z" fill={TINTA} />
    <Cara t={t + 1.1} x={0} y={-160} s={0.22} sep={70} boca="feliz" />
  </g>
);

const Botella: React.FC<{t: number; x: number; y: number; s?: number; r?: number; boca?: Boca; mx?: number}> = ({t, x, y, s = 1, r = 0, boca = 'feliz', mx = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <Sombra x={0} y={4} rx={80} ry={14} />
    <g filter="url(#vBola)">
      <rect x={-62} y={-280} width={124} height={280} rx={40} fill="url(#cxMenta)" />
      <rect x={-30} y={-330} width={60} height={60} rx={14} fill={ACERO} />
    </g>
    <rect x={-62} y={-170} width={124} height={50} fill="#fff" opacity={0.5} />
    <Cara t={t + 0.6} x={0} y={-220} s={0.27} sep={70} mx={mx} boca={boca} />
  </g>
);

const Nevera: React.FC<{t: number; x: number; y: number; s?: number; boca?: Boca; mx?: number; children?: React.ReactNode}> = ({t, x, y, s = 1, boca = 'o', mx = 0, children}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <g filter="url(#cxVMueble)"><rect x={-200} y={-1000} width={400} height={1000} rx={40} fill="url(#cxBlanco)" /></g>
    <line x1={-200} x2={200} y1={-640} y2={-640} stroke="#9AAAB4" strokeWidth={6} />
    <rect x={-170} y={-600} width={18} height={180} rx={9} fill="#8A9AA4" /><rect x={-170} y={-900} width={18} height={120} rx={9} fill="#8A9AA4" />
    <Cara t={t + 0.3} x={20} y={-520} s={0.42} mx={mx} boca={boca} />
    {children}
  </g>
);

const Taza: React.FC<{t: number; x: number; y: number; s?: number; vapor?: boolean}> = ({t, x, y, s = 1, vapor = true}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <Sombra x={0} y={4} rx={90} ry={14} />
    {vapor ? <Vaho t={t} x={0} y={-140} w={80} n={5} alto={260} o={0.5} /> : null}
    <g filter="url(#vBola)">
      <path d="M60 -110 Q120 -110 116 -60 Q112 -20 56 -24" stroke={CORAL} strokeWidth={18} fill="none" />
      <path d="M-70 -140 L70 -140 L60 -10 Q0 10 -60 -10 Z" fill="url(#cxCoral)" />
    </g>
    <ellipse cx={0} cy={-140} rx={70} ry={16} fill="#5A2E14" />
  </g>
);

const Pasta: React.FC<{t: number; x: number; y: number; s?: number; boca?: Boca; mitad?: boolean}> = ({t, x, y, s = 1, boca = 'feliz', mitad = false}) => (
  <Plato x={x} y={y} s={s}>
    <g filter="url(#vHilo)">
      {Array.from({length: mitad ? 5 : 11}, (_, i) => <path key={i} d={`M${-110 + rnd(i, 3) * 120} ${-10 - rnd(i, 4) * 40} q40 -50 80 -10 t70 -6`} stroke="#F4C766" strokeWidth={14} fill="none" strokeLinecap="round" />)}
      {mitad ? null : <path d="M-90 -30 C-90 -110 90 -110 90 -30 Z" fill="#F2BE58" />}
    </g>
    {Array.from({length: mitad ? 2 : 5}, (_, i) => <circle key={i} cx={-60 + i * 30} cy={-50 - (i % 2) * 22} r={16} fill="#D9452A" />)}
    {mitad ? null : <Cara t={t + 0.2} x={0} y={-70} s={0.26} boca={boca} />}
  </Plato>
);

const Avion: React.FC<{x: number; y: number; s?: number; r?: number}> = ({x, y, s = 1, r = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} filter="url(#cxVPapel)">
    <path d="M-80 0 L90 -40 L-30 40 Z" fill="#FFFFFF" />
    <path d="M-30 40 L90 -40 L-10 10 Z" fill="#D6E2EA" />
  </g>
);

const Globo: React.FC<{x: number; y: number; s?: number; r?: number; children?: React.ReactNode; colaX?: number; colaY?: number}> = ({x, y, s = 1, r = 0, children, colaX = 60, colaY = 230}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <g filter="url(#vBola)">
      {[[-110, 0, 100], [0, -40, 120], [110, 0, 100], [0, 50, 110], [-60, 60, 80], [70, 60, 80]].map(([a, b, rr], i) => <circle key={i} cx={a} cy={b} r={rr} fill="#FFFFFF" />)}
      <circle cx={colaX * 0.6} cy={colaY * 0.62} r={30} fill="#FFFFFF" />
      <circle cx={colaX} cy={colaY} r={18} fill="#FFFFFF" />
    </g>
    {children}
  </g>
);

// ───────────────────────── fondos ─────────────────────────
type Modo = 'dia' | 'noche' | 'calida';
const Motas: React.FC<{t: number; x0: number; y0: number; w: number; h: number; n?: number; c?: string; o?: number}> = ({t, x0, y0, w, h, n = 14, c = '#FFF1C4', o = 0.35}) => (
  <g>{Array.from({length: n}, (_, i) => <circle key={i} cx={x0 + rnd(i, 51) * w + Math.sin(t * 0.7 + i) * 18} cy={y0 + (((rnd(i, 52) * h - t * (12 + rnd(i, 53) * 16)) % h) + h) % h} r={3 + rnd(i, 54) * 5} fill={c} opacity={o * (0.5 + rnd(i, 55) * 0.5)} />)}</g>
);

const Cocina: React.FC<{t: number; modo?: Modo; mesa?: number; ventana?: boolean}> = ({t, modo = 'dia', mesa = 1300, ventana = true}) => {
  const pared = modo === 'dia' ? 'url(#cxParedDia)' : modo === 'noche' ? 'url(#cxParedNoche)' : 'url(#cxParedCal)';
  const cielo = modo === 'dia' ? 'url(#cxCieloDia)' : modo === 'noche' ? 'url(#cxCieloNoche)' : 'url(#cxCieloCal)';
  const cort = Math.sin(t * 1.3) * 10;
  return (
    <g>
      <rect x={-400} y={-400} width={1880} height={mesa + 400} fill={pared} />
      {/* azulejos con junta y brillo */}
      <g opacity={modo === 'noche' ? 0.5 : 0.85}>
        {Array.from({length: 13 * 5}, (_, i) => {
          const c = i % 13, f = Math.floor(i / 13);
          return <rect key={i} x={-120 + c * 100} y={mesa - 400 + f * 80} width={94} height={74} rx={8} fill={modo === 'noche' ? '#2A4A66' : '#E3F1EC'} opacity={0.22 + (rnd(i, 7) * 0.08)} />;
        })}
      </g>
      {ventana ? (
        <g>
          <rect x={60} y={560} width={360} height={470} rx={18} fill="#8A5A2E" />
          <rect x={80} y={580} width={320} height={430} rx={10} fill={cielo} />
          {modo === 'noche' ? <g><circle cx={320} cy={680} r={46} fill="#F4F0D8" /><circle cx={340} cy={668} r={44} fill="#1A2A50" />{Array.from({length: 8}, (_, i) => <circle key={i} cx={100 + rnd(i, 61) * 280} cy={600 + rnd(i, 62) * 300} r={3} fill="#fff" opacity={0.7} />)}</g>
            : <g><circle cx={300} cy={modo === 'dia' ? 700 : 900} r={70} fill="#FFF6D0" opacity={0.9} /><path d="M80 900 Q160 840 240 880 T400 860 L400 1010 L80 1010 Z" fill="#7FB58A" opacity={0.8} /></g>}
          <rect x={232} y={580} width={16} height={430} fill="#8A5A2E" /><rect x={80} y={786} width={320} height={16} fill="#8A5A2E" />
          <path d={`M60 560 Q${100 + cort} 800 ${70 + cort} 1040 L40 1040 L40 560 Z`} fill={modo === 'noche' ? '#3A5A7A' : '#F2D6A8'} opacity={0.9} />
          <path d={`M420 560 Q${380 - cort} 800 ${410 - cort} 1040 L440 1040 L440 560 Z`} fill={modo === 'noche' ? '#3A5A7A' : '#F2D6A8'} opacity={0.9} />
          {modo !== 'noche' ? <path d={`M80 580 L400 580 L${1200} ${mesa + 300} L${520} ${mesa + 300} Z`} fill="url(#cxRayo)" opacity={modo === 'calida' ? 0.9 : 0.7} /> : null}
          {modo !== 'noche' ? <Motas t={t} x0={200} y0={620} w={700} h={700} n={12} /> : null}
        </g>
      ) : null}
      {/* armarios altos de madera miel */}
      <g filter="url(#cxVMueble)">
        <rect x={560} y={470} width={600} height={290} rx={14} fill="url(#cxMiel)" />
      </g>
      {[0, 1, 2].map((i) => <g key={i}><rect x={580 + i * 190} y={490} width={170} height={250} rx={10} fill="none" stroke="#8A5226" strokeWidth={5} opacity={0.6} /><circle cx={740 + i * 190 - 150 + (i % 2 ? 0 : 130)} cy={720} r={8} fill={ORO} /></g>)}
      {/* lámpara colgante */}
      <line x1={760} y1={-100} x2={760} y2={800} stroke="#2A1A10" strokeWidth={5} opacity={0.6} />
      <path d="M690 800 Q760 730 830 800 Z" fill={ACERO} />
      <ellipse cx={760} cy={820} rx={220} ry={150} fill={modo === 'noche' ? 'url(#cxFrio)' : 'url(#cxHalo)'} opacity={0.45} />
      {/* encimera */}
      <rect x={-400} y={mesa} width={1880} height={1000} fill="url(#cxMielT)" />
      <rect x={-400} y={mesa} width={1880} height={1000} fill="#fff" filter="url(#madera)" opacity={0.5} />
      <rect x={-400} y={mesa} width={1880} height={22} fill="#FFE2B0" opacity={0.7} />
      <rect x={-400} y={mesa + 130} width={1880} height={8} fill="#5A3416" opacity={0.4} />
      <rect x={-400} y={mesa + 170} width={1880} height={900} fill="#6A3C1A" opacity={0.6} />
      {Array.from({length: 5}, (_, i) => <g key={`p${i}`}><rect x={-80 + i * 300} y={mesa + 200} width={270} height={620} rx={14} fill="#8A5226" opacity={0.55} stroke="#4A2810" strokeWidth={5} /><rect x={50 + i * 300} y={mesa + 230} width={70} height={14} rx={7} fill={ORO} opacity={0.8} /></g>)}
      <rect x={-400} y={mesa + 170} width={1880} height={16} fill="#FFE2B0" opacity={0.25} />
      {modo === 'noche' ? <rect x={-400} y={-400} width={1880} height={2800} fill="#0A1A3A" opacity={0.35} /> : null}
    </g>
  );
};

// Mesa del relojero vista desde arriba
const Taller: React.FC<{t: number; luz?: number}> = ({t, luz = 1}) => (
  <g>
    <rect x={-400} y={-400} width={1880} height={2800} fill="url(#cxMielT)" />
    <rect x={-400} y={-400} width={1880} height={2800} fill="#fff" filter="url(#madera)" opacity={0.55} />
    {[0, 1, 2, 3, 4].map((i) => <rect key={i} x={-300 + i * 340} y={-400} width={6} height={2800} fill="#5A3416" opacity={0.35} />)}
    <ellipse cx={600} cy={1000} rx={760} ry={820} fill="url(#cxHalo)" opacity={0.55 * luz} />
    <rect x={-400} y={-400} width={1880} height={900} fill="#1A0E06" opacity={0.35} />
    {/* tornillos y muelles sueltos */}
    {Array.from({length: 9}, (_, i) => <g key={i} transform={`translate(${60 + rnd(i, 71) * 960} ${560 + rnd(i, 72) * 1000}) rotate(${rnd(i, 73) * 180})`} opacity={0.75}><rect x={-6} y={-22} width={12} height={36} rx={3} fill="#9AA8B2" /><circle cx={0} cy={-22} r={11} fill="#BFCAD2" /><line x1={-7} y1={-22} x2={7} y2={-22} stroke="#5A6670" strokeWidth={3} /></g>)}
    {/* destornillador y regla */}
    <g transform="translate(980 640) rotate(35)" opacity={0.9}><rect x={-14} y={-150} width={28} height={130} rx={12} fill={CORAL} /><rect x={-5} y={-20} width={10} height={120} fill="#BFCAD2" /></g>
    <g transform="translate(150 1540) rotate(-8)" opacity={0.85}><rect x={-260} y={-30} width={520} height={60} rx={6} fill="#F2E2B0" />{Array.from({length: 26}, (_, i) => <line key={i} x1={-250 + i * 20} x2={-250 + i * 20} y1={-30} y2={i % 5 ? -14 : 0} stroke={TINTA} strokeWidth={3} />)}</g>
    <Motas t={t} x0={0} y0={560} w={1080} h={1000} n={10} o={0.25} />
    <g filter="url(#b8)" opacity={0.95}>
      <g transform={`translate(90 1830) rotate(${t * 12})`}><path d={rueda(210, 16)} fill="url(#cxOro)" /><circle r={80} fill="#7A4E12" /></g>
      <g transform="translate(860 1790) rotate(-10)"><rect x={-200} y={-80} width={400} height={300} rx={20} fill="#FFFBEE" /><line x1={-180} x2={180} y1={-20} y2={-20} stroke="#9EC3DA" strokeWidth={5} /><line x1={-180} x2={180} y1={40} y2={40} stroke="#9EC3DA" strokeWidth={5} /></g>
      <g transform="translate(470 1760) rotate(80)"><rect x={-20} y={-200} width={40} height={360} rx={10} fill="#F6C443" /><rect x={-20} y={-230} width={40} height={40} rx={10} fill="#F29AA0" /></g>
    </g>
  </g>
);

const Gimnasio: React.FC<{t: number}> = ({t}) => (
  <g>
    <rect x={-400} y={-400} width={1880} height={1900} fill="url(#cxGym)" />
    {[0, 1, 2].map((i) => <rect key={i} x={40 + i * 350} y={520} width={300} height={160} rx={10} fill="#BFE6FF" opacity={0.18} />)}
    <path d="M40 520 L340 520 L700 1500 L300 1500 Z" fill="url(#cxRayo)" opacity={0.6} />
    {/* espejo */}
    <rect x={80} y={740} width={920} height={560} rx={12} fill="#5F8FA8" opacity={0.35} stroke="#9FC2D4" strokeWidth={8} />
    {[0, 1, 2].map((i) => <path key={i} d={`M${200 + i * 260} 740 L${320 + i * 260} 740 L${200 + i * 260} 1300 L${80 + i * 260} 1300 Z`} fill="#fff" opacity={0.06} />)}
    {/* estante de mancuernas en el reflejo */}
    {Array.from({length: 6}, (_, i) => <g key={i} transform={`translate(${200 + i * 130} 1220)`} opacity={0.45}><rect x={-40} y={-8} width={80} height={16} fill="#9AA8B2" /><rect x={-50} y={-26} width={22} height={52} rx={6} fill="#22303A" /><rect x={28} y={-26} width={22} height={52} rx={6} fill="#22303A" /></g>)}
    <rect x={-400} y={1300} width={1880} height={1100} fill="url(#cxGoma)" />
    {Array.from({length: 11}, (_, i) => <line key={i} x1={540 + (i - 5) * 60} y1={1300} x2={540 + (i - 5) * 380} y2={2000} stroke="#0E2A1E" strokeWidth={4} opacity={0.4} />)}
    {Array.from({length: 30}, (_, i) => <circle key={`p${i}`} cx={rnd(i, 81) * 1080} cy={1320 + rnd(i, 82) * 500} r={3} fill="#9FE0B8" opacity={0.3} />)}
    <Motas t={t} x0={60} y0={540} w={700} h={800} n={10} o={0.25} />
    <g filter="url(#b8)">
      <path d="M-100 1700 L1180 1660 L1180 1800 L-100 1840 Z" fill={CORAL} opacity={0.8} />
      <g transform="translate(860 1820) rotate(-8)"><rect x={-170} y={-22} width={340} height={44} rx={14} fill="#9AA8B2" />{[-1, 1].map((l) => <rect key={l} x={l * 170 - 45} y={-100} width={90} height={200} rx={24} fill="#22303A" />)}</g>
      <g transform="translate(160 1830)"><circle r={120} fill="#22303A" /><path d="M-80 -90 Q0 -200 80 -90" stroke="#2E3A44" strokeWidth={40} fill="none" /></g>
    </g>
  </g>
);

const Pizarra: React.FC<{t: number}> = ({t}) => (
  <g>
    <rect x={-400} y={-400} width={1880} height={2800} fill="url(#cxPizarra)" />
    {Array.from({length: 7}, (_, i) => <path key={i} d={`M${80 + rnd(i, 91) * 900} ${560 + rnd(i, 92) * 300} q30 -30 60 0 t60 0 t60 0`} stroke="#E8FFF4" strokeWidth={5} fill="none" opacity={0.12} />)}
    {Array.from({length: 5}, (_, i) => <circle key={`c${i}`} cx={120 + i * 210} cy={540 + (i % 2) * 60} r={34} fill="none" stroke="#E8FFF4" strokeWidth={4} opacity={0.1} />)}
    <rect x={-400} y={1450} width={1880} height={60} fill="url(#cxMiel)" />
    <rect x={-400} y={1510} width={1880} height={900} fill="#16332E" />
    <ellipse cx={540} cy={900} rx={700} ry={600} fill="url(#cxHaloM)" opacity={0.35} />
    <Motas t={t} x0={0} y0={560} w={1080} h={900} n={12} c="#E8FFF4" o={0.25} />
    <g filter="url(#cxVMueble)">
      <rect x={-100} y={1640} width={1280} height={70} rx={20} fill="url(#cxMiel)" />
      {[80, 540, 1000].map((x) => <rect key={x} x={x - 20} y={1700} width={40} height={260} fill="#6A3C1A" />)}
    </g>
    <path d="M180 1640 Q260 1700 240 1800 L380 1800 Q400 1700 460 1640 Z" fill={CORAL} opacity={0.9} />
    <g transform="translate(800 1600)"><rect x={-90} y={0} width={180} height={50} rx={20} fill={CREMA} /><rect x={-70} y={-40} width={140} height={50} rx={20} fill={MENTA} /></g>
  </g>
);

const ParedRayas: React.FC<{t: number}> = ({t}) => (
  <g>
    <rect x={-400} y={-400} width={1880} height={2800} fill="url(#cxRayas)" />
    {Array.from({length: 16}, (_, i) => <rect key={i} x={-300 + i * 110} y={-400} width={44} height={2000} fill="#fff" opacity={0.05} />)}
    <path d="M-100 400 L300 400 L1180 1500 L600 1560 Z" fill="url(#cxRayo)" opacity={0.7} />
    <rect x={-400} y={1500} width={1880} height={900} fill="url(#cxMielT)" />
    <rect x={-400} y={1500} width={1880} height={900} fill="#fff" filter="url(#madera)" opacity={0.45} />
    <rect x={-400} y={1490} width={1880} height={20} fill="#FFE2B0" opacity={0.6} />
    <Motas t={t} x0={100} y0={500} w={900} h={1000} n={12} />
    <ellipse cx={540} cy={1760} rx={620} ry={120} fill={ACERO} opacity={0.6} />
    <ellipse cx={540} cy={1760} rx={540} ry={95} fill="none" stroke={CREMA} strokeWidth={6} opacity={0.35} strokeDasharray="22 14" />
    <g filter="url(#b8)">
      <g transform="translate(950 1790)"><path d="M-110 -40 L110 -40 L80 160 L-80 160 Z" fill={CORAL} />{[-60, 0, 60].map((a, i) => <path key={i} d={`M0 -40 Q${a} -240 ${a * 1.8} -300`} stroke="#3F8A2C" strokeWidth={30} fill="none" strokeLinecap="round" />)}</g>
      <g transform="translate(130 1800) rotate(-12)"><path d="M-90 30 Q-90 -40 0 -40 Q90 -40 90 30 Z" fill="#8FB3D6" /><path d="M10 30 Q10 -20 80 -20 Q160 -20 160 30 Z" fill="#8FB3D6" /></g>
    </g>
  </g>
);

const Salon: React.FC<{t: number}> = ({t}) => (
  <g>
    <rect x={-400} y={-400} width={1880} height={2800} fill="url(#cxSalon)" />
    <rect x={700} y={560} width={300} height={400} rx={14} fill="#8A5A2E" /><rect x={716} y={576} width={268} height={368} rx={8} fill="url(#cxCieloCal)" />
    <path d="M700 560 L1000 560 L400 1500 L-100 1500 Z" fill="url(#cxRayo)" opacity={0.6} />
    {[[180, 640, 130, 160, CORAL], [380, 700, 110, 90, MENTA]].map(([x, y, w, h, c], i) => <g key={i}><rect x={Number(x) - 8} y={Number(y) - 8} width={Number(w) + 16} height={Number(h) + 16} rx={8} fill="#E9C48E" /><rect x={Number(x)} y={Number(y)} width={Number(w)} height={Number(h)} rx={4} fill={String(c)} opacity={0.75} /></g>)}
    <rect x={-400} y={1380} width={1880} height={1000} fill="url(#cxMielT)" />
    <rect x={-400} y={1380} width={1880} height={1000} fill="#fff" filter="url(#madera)" opacity={0.45} />
    <ellipse cx={540} cy={1500} rx={520} ry={90} fill={CORAL} opacity={0.5} />
    <ellipse cx={540} cy={1500} rx={440} ry={66} fill="none" stroke={CREMA} strokeWidth={6} opacity={0.4} strokeDasharray="20 14" />
    <Motas t={t} x0={300} y0={600} w={700} h={800} n={12} />
    <g filter="url(#b8)">
      <rect x={120} y={1700} width={840} height={70} rx={24} fill="url(#cxMiel)" />
      <rect x={180} y={1760} width={40} height={200} fill="#6A3C1A" /><rect x={860} y={1760} width={40} height={200} fill="#6A3C1A" />
      <path d="M620 1700 L760 1700 L740 1590 L640 1590 Z" fill={CORAL} />
      <rect x={260} y={1640} width={240} height={60} rx={10} fill={MENTA} />
    </g>
  </g>
);

// ───────────────────────── escenas ─────────────────────────
const Lupa: React.FC<{x: number; y: number; s?: number; r?: number}> = ({x, y, s = 1, r = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <rect x={-22} y={110} width={44} height={200} rx={18} fill="#5A3416" />
    <circle r={130} fill="#CFEFFF" opacity={0.18} />
    <circle r={130} fill="none" stroke="url(#cxOro)" strokeWidth={22} filter="url(#cxVMet)" />
    <path d="M-80 -60 Q-60 -96 -20 -106" stroke="#fff" strokeWidth={10} fill="none" opacity={0.6} strokeLinecap="round" />
  </g>
);

// e0 · «Comes poco y no bajas. ¿Tu número está mal?»
const EscGancho: React.FC<E> = ({t, c}) => {
  const tBaj = c('bajas'), tNum = c('número'), tMal = c('mal');
  const enc = 1 - 0.32 * easeOut(prog(t, 0.02, 0.3));
  const agu = 24 + temblor(t, tBaj, 0.7, 16);
  if (t < tNum - 0.04) {
    const z = lerp(1.03, 1.12, ease(prog(t, 0, tNum)));
    return (
      <g>
        <LuzDefs /><MisDefs />
        <Cam z={z} fx={540} fy={1080}>
          <Cocina t={t} modo="dia" mesa={1300} />
          <Calendario x={560} y={960} s={0.5} flip={t * 2.4} txt="DIC" />
          <ellipse cx={840} cy={980} rx={300} ry={300} fill="url(#cxHalo)" opacity={0.5} />
          <Persona t={t} x={840} y={1640} s={1.25} mi={{x: 64, y: -300}} md={{x: -60, y: -286}} boca="triste" mx={-0.8} my={0.6} r={Math.sin(t * 2) * 1.2} />
          <Bascula x={300} y={1410} s={0.95} ang={agu} />
          <Plato x={600} y={1390} s={0.78 * enc + temblor(t, 0.02, 0.5, 0.02)}>
            <Hoja x={-60} y={-6} s={0.5} r={-70} /><Hoja x={50} y={-4} s={0.45} r={64} />
            <Hoja x={0} y={-10} s={0.62} r={temblor(t, 0.02, 0.5, 8)} />
            <Cara t={t} x={4} y={-62} s={0.22} boca="triste" my={-0.4} mx={0.6} />
          </Plato>
          <Globo x={820} y={740} s={0.55} r={Math.sin(t * 5) * 3}>
            <Txt x={0} y={40} s={120} c={ACERO_O}>¿?</Txt>
          </Globo>
          <Libreta x={120} y={1490} w={260} h={200} r={-12}>
            <Txt x={0} y={10} s={44} c={TINTA} o={0.7}>kcal</Txt>
          </Libreta>
          <Taza t={t} x={980} y={1500} s={0.85} />
        </Cam>
        <Vin />
      </g>
    );
  }
  const u = t - tNum;
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={1.55 + 0.08 * ease(prog(u, 0, 0.8))} fx={620} fy={1000}>
        <Cocina t={t} modo="dia" mesa={1300} />
      </Cam>
      <ellipse cx={520} cy={820} rx={420} ry={360} fill="url(#cxHalo)" opacity={0.6} />
      <Persona t={t} x={780} y={2080} s={1.75} piernas={false} mi={{x: -200, y: -330}} md={{x: 200, y: -330}} boca="o" mx={-0.6} my={-0.7} cabeza={-6 + temblor(t, tMal, 0.4, 4)} />
      <Globo x={430} y={800} s={1.0 * back(prog(u, 0, 0.25))} r={temblor(t, tMal, 0.5, 6) + Math.sin(t * 4) * 2}>
        <Txt x={0} y={40} s={104} c={ACERO_O}>¿kcal?</Txt>
      </Globo>
      <Bascula x={220} y={1520} s={1.15} ang={agu + temblor(t, tMal, 0.5, 10)} />
      <Plato x={560} y={1560} s={0.6}>
        <Hoja x={-40} y={-6} s={0.5} r={-60} /><Hoja x={30} y={-8} s={0.55} r={50} />
      </Plato>
      <Vin />
    </g>
  );
};

// e1 · «Se calcula en un minuto, con ejemplo.»
const EscMinuto: React.FC<E> = ({t, c}) => {
  const tCal = c('calcula'), tMin = c('minuto'), tEj = c('ejemplo');
  const vel = 1 + 2 * ease(prog(t, tCal, tCal + 0.4));
  const ent = easeOut(prog(t, 0, 0.35)), push = ease(prog(t, tEj - 0.1, tEj + 0.5));
  const z = lerp(lerp(1.25, 1.0, ent), 1.15, push);
  const seg = t < tMin ? 60 : 60 - Math.floor(t - tMin);
  const sal = prog(t, tEj - 0.05, tEj + 0.2);
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={z} fx={lerp(540, 700, push)} fy={lerp(1060, 1150, push)}>
        <Taller t={t} />
        <Engranaje x={210} y={1330} r={95} rot={t * 50 * vel} k={back(prog(t, 0, 0.25))} />
        <Engranaje x={850} y={890} r={85} rot={-t * 60 * vel} acero k={back(prog(t, 0.06, 0.3))} />
        <Engranaje x={250} y={1560} r={70} rot={-t * 70 * vel} k={1} />
        <Reloj t={t} x={500} y={1020} r={240} vel={vel} boca={t > tEj ? 'risa' : 'feliz'} mx={t > tEj ? 0.8 : -0.6} my={t > tEj ? 0.6 : -0.4} late={golpe(t, tMin, 0.3)} />
        <Crono x={180} y={790} s={0.85} frac={1 - prog(t, tMin, tMin + 60)} txt={String(seg)} sacude={temblor(t, tMin, 0.5, 8)} />
        <Persona t={t} x={830} y={1500} s={0.6} boca={t > tEj ? 'risa' : 'feliz'} mx={-0.6} my={-0.2} md={sal > 0 ? {x: 170, y: -560 + Math.sin(t * 16) * 30 * sal} : {x: 118, y: -205}} />
        <Tag x={590} y={1430} txt="Tomás, 30 años" k={prog(t, tEj, tEj + 0.25)} col={CREMA} />
        <Lupa x={230} y={1320} s={0.9} r={-30} />
      </Cam>
      <Vin />
    </g>
  );
};

// e2 · «Uno: gasto en reposo. Diez por tus kilos.»
const EscReposo: React.FC<E> = ({t, c}) => {
  const tUno = c('Uno'), tRep = c('reposo'), tDiez = c('Diez'), tKil = c('kilos');
  if (t < tDiez - 0.04) {
    return (
      <g>
        <LuzDefs /><MisDefs />
        <Cam z={lerp(1.1, 1.0, easeOut(prog(t, 0, 0.4)))} fx={540} fy={1060}>
          <Salon t={t} />
          <Reloj t={t} x={540} y={760} r={120} vel={0.8} boca="feliz" mx={0} my={0.8} late={golpe(t, tRep, 0.3)} />
          {Array.from({length: 5}, (_, i) => { const q = (t * 0.7 + i / 5) % 1; return <g key={i} opacity={Math.sin(q * Math.PI)}><Moneda x={lerp(420 + i * 30, 540, q)} y={lerp(1080, 880, q)} s={0.6} r={q * 30} /></g>; })}
          <Sofa t={t} x={540} y={1250} s={1.05} />
          <Persona t={t} x={790} y={1170} r={-90} s={0.72} boca="feliz" mx={0.2} my={-1} cam="url(#cxCam)" />
          <g transform="translate(250 1110) rotate(-8)"><rect x={-70} y={-50} width={140} height={100} rx={40} fill={CREMA} filter="url(#cxVPapel)" /></g>
          {[0, 1, 2].map((i) => { const q = (t * 0.8 + i / 3) % 1; return <Txt key={i} x={330 + q * 60 + i * 10} y={960 - q * 160} s={48 + i * 6} c={CREMA} o={Math.sin(q * Math.PI)}>z</Txt>; })}
          <Paso x={150} y={640} n="1" k={prog(t, tUno - 0.05, tUno + 0.25)} />
          <Tag x={540} y={1500} txt="en reposo" k={prog(t, tRep - 0.1, tRep + 0.15)} col={MENTA} />
          <Botella t={t} x={960} y={1480} s={0.7} mx={-1} />
        </Cam>
        <Vin />
      </g>
    );
  }
  const u = t - tDiez;
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={1.0 + 0.05 * ease(prog(u, 0, 1))} fx={540} fy={1060}>
        <Taller t={t} />
        <Bascula x={250} y={1510} s={0.82} ang={lerp(-40, 40, easeOut(prog(u, 0, 0.3)))} />
        <Persona t={t} x={250} y={1440} s={0.9} boca={u > 0.5 ? 'risa' : 'o'} mx={0.8} my={0} md={{x: 150, y: -300}} />
        <Tag x={250} y={800} txt="80 kg" k={prog(u, 0, 0.2)} col={CREMA} />
        <Engranaje x={640} y={920} r={140} rot={-30 + 30 * back(prog(u, 0, 0.25)) + t * 20} txt="×10" ts={70} k={prog(u, -0.05, 0.2)} />
        <Plato x={790} y={1360} s={0.75} />
        {Array.from({length: 10}, (_, i) => {
          const q = ease(prog(t, tDiez + 0.1 + i * 0.05, tDiez + 0.28 + i * 0.05));
          if (q <= 0) return null;
          const dx = 700 + (i % 5) * 45, dy = 1340 - Math.floor(i / 5) * 52;
          return <g key={i} filter="url(#cxVMet)"><Pesita x={lerp(640, dx, q)} y={lerp(1080, dy, q) - Math.sin(q * Math.PI) * 120} s={0.9} /></g>;
        })}
        <Num x={640} y={1230} s={120} txt="= 800" k={prog(t, tKil + 0.05, tKil + 0.3)} />
      </Cam>
      <Vin />
    </g>
  );
};

// e3 · «Más seis coma veinticinco por altura, menos cinco por edad.»
const EscAltura: React.FC<E> = ({t, c}) => {
  const tSeis = c('seis'), tVei = c('veinticinco'), tAlt = c('altura'), tMen = c('menos'), tEdad = c('edad');
  if (t < tMen - 0.04) {
    const sube = ease(prog(t, tSeis, tAlt));
    const my = lerp(1500, 712, sube);
    return (
      <g>
        <LuzDefs /><MisDefs />
        <Cam z={lerp(1.08, 1.0, easeOut(prog(t, 0, 0.5)))} fx={540} fy={1060}>
          <ParedRayas t={t} />
          <g filter="url(#cxVPapel)"><rect x={215} y={540} width={90} height={960} rx={6} fill="#F6D35A" /></g>
          {Array.from({length: 48}, (_, i) => <line key={i} x1={215} x2={i % 5 ? 245 : 270} y1={1500 - i * 20} y2={1500 - i * 20} stroke={TINTA} strokeWidth={i % 5 ? 3 : 5} />)}
          <Persona t={t} x={470} y={1500} s={1.3} boca="feliz" mx={-0.7} my={lerp(0.6, -0.8, sube)} r={Math.sin(t * 2) * 0.8} />
          <g transform={`translate(260 ${my})`}><rect x={-70} y={-8} width={330} height={16} rx={8} fill={CORAL} /><path d="M-70 -30 L-30 0 L-70 30 Z" fill={CORAL} /></g>
          <Tag x={170} y={620} txt="175 cm" k={prog(t, tAlt - 0.15, tAlt + 0.1)} col="#F6D35A" />
          <Engranaje x={720} y={1010} r={70} rot={-t * 120} acero k={prog(t, tSeis - 0.1, tSeis + 0.15)} />
          <Engranaje x={830} y={800} r={125} rot={t * 100 + 40 * back(prog(t, tVei, tVei + 0.3))} txt="×6,25" ts={50} k={prog(t, tSeis - 0.15, tSeis + 0.12) * (1 + golpe(t, tVei, 0.25) * 0.08)} />
          <Num x={760} y={1260} s={104} txt="+1.094" k={prog(t, tAlt + 0.05, tAlt + 0.3)} />
          <PesaRusa x={900} y={1420} s={0.6} />
        </Cam>
        <Vin />
      </g>
    );
  }
  const u = t - tMen;
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={1.0 + 0.04 * ease(prog(u, 0, 1))} fx={540} fy={1060}>
        <ParedRayas t={t + 3} />
        <Calendario x={330} y={920} s={1.12} flip={u * 7} txt="30 años" />
        {Array.from({length: 7}, (_, i) => {
          const q = prog(u, 0.1 + i * 0.09, 0.6 + i * 0.09);
          if (q <= 0 || q >= 1) return null;
          return <g key={i} transform={`translate(${lerp(330, -120, q)} ${lerp(900, 760 + i * 70, q) - Math.sin(q * Math.PI) * 80}) rotate(${q * 220 * (i % 2 ? 1 : -1)})`} opacity={1 - q * 0.6}><rect x={-90} y={-80} width={180} height={160} rx={8} fill="#FFFDF4" /><rect x={-90} y={-80} width={180} height={34} rx={8} fill={CORAL} /></g>;
        })}
        <Engranaje x={650} y={650} r={62} rot={t * 160} k={1} />
        <Engranaje x={810} y={800} r={118} rot={-t * 140} txt="×5" ts={64} acero k={prog(u, -0.02, 0.2)} />
        <Persona t={t} x={800} y={1720} s={1.1} piernas={false} boca="o" mx={-0.8} my={-0.3} mi={{x: -150, y: -260}} md={{x: 150, y: -260}} />
        <Num x={360} y={1480} s={116} txt="−150" c={CORAL} k={prog(t, tEdad, tEdad + 0.25)} />
      </Cam>
      <Vin />
    </g>
  );
};

// Taquilla de vestuario que se abre (bisagra a la izquierda)
const Taquilla: React.FC<{x: number; abre: number; children?: React.ReactNode}> = ({x, abre, children}) => (
  <g>
    <rect x={x - 205} y={600} width={410} height={850} rx={16} fill="#0B1A20" />
    <ellipse cx={x} cy={1000} rx={240} ry={380} fill="url(#cxHalo)" opacity={0.5 * abre} />
    {children}
    <g transform={`translate(${x - 205} 0) scale(${1 - 0.86 * abre} 1) translate(${-(x - 205)} 0)`}>
      <g filter="url(#cxVMueble)"><rect x={x - 205} y={600} width={410} height={850} rx={16} fill="url(#cxAcero)" /></g>
      {[0, 1, 2, 3].map((i) => <rect key={i} x={x - 90} y={640 + i * 26} width={180} height={12} rx={6} fill={ACERO_O} opacity={0.7} />)}
      <rect x={x + 140} y={980} width={24} height={110} rx={12} fill="#D2E4F0" />
    </g>
  </g>
);

// e4 · «Hombre, sumas cinco. Mujer, restas ciento sesenta y uno.»
const EscSexo: React.FC<E> = ({t, c}) => {
  const tHom = c('Hombre'), tSum = c('sumas'), tCin = c('cinco'), tMuj = c('Mujer'), tRes = c('restas'), tCie = c('ciento'), tUno = c('uno');
  const B = t >= tMuj - 0.04;
  const ab1 = back(prog(t, tHom - 0.12, tHom + 0.2)), ab2 = back(prog(t, tMuj - 0.08, tMuj + 0.22));
  const v5 = ease(prog(t, tCin + 0.1, tCin + 0.45)), v161 = easeIn(prog(t, tUno - 0.15, tUno + 0.15));
  const z = B ? 1.18 + 0.04 * prog(t, tMuj, tMuj + 2) : 1.2 + 0.04 * prog(t, 0, tMuj);
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={z} fx={B ? 720 : 360} fy={1090}>
        <Pizarra t={t} />
        <Taquilla x={295} abre={clamp(ab1, 0, 1.05)}>
          <Persona t={t} x={295} y={1440} s={0.92} boca={t > tSum ? 'risa' : 'feliz'} mx={0.5} my={-0.3} md={t > tHom ? {x: 170, y: -560 + Math.sin(t * 14) * 30} : {x: 118, y: -205}} />
        </Taquilla>
        <Taquilla x={785} abre={clamp(ab2, 0, 1.05)}>
          <Persona t={t} x={785} y={1440} s={0.92} pelo="mono" cam="url(#cxCamC)" boca={t > tRes ? 'risa' : 'feliz'} mx={-0.5} my={-0.3} mi={t > tMuj ? {x: -170, y: -560 + Math.sin(t * 14) * 30} : {x: -118, y: -205}} />
        </Taquilla>
        <Tag x={295} y={700} txt="hombre" k={1} col={CREMA} />
        <Tag x={785} y={700} txt="mujer" k={1} col={CREMA} />
        <Libreta x={540} y={1400} w={330} h={220} r={-3}>
          {v5 >= 1 ? <Txt x={-40} y={20} s={64} c={ORO_O}>+5</Txt> : null}
          {v161 >= 1 ? <Txt x={60} y={20} s={64} c={ACERO_O}>−161</Txt> : null}
        </Libreta>
        <Engranaje x={540} y={1180} r={58} rot={t * 40 + 360 * ease(prog(t, tCie, tCie + 0.6))} k={1} />
        {v5 < 1 ? <Num x={lerp(295, 500, v5)} y={lerp(840, 1420, v5)} s={lerp(130, 64, v5)} txt="+5" k={prog(t, tSum - 0.05, tSum + 0.2)} /> : null}
        {v161 < 1 ? <Num x={lerp(785, 600, v161)} y={lerp(840, 1420, v161)} s={lerp(120, 64, v161)} txt="−161" c="#9FD8FF" k={prog(t, tRes - 0.05, tRes + 0.2)} /> : null}
      </Cam>
      <Vin />
    </g>
  );
};

// e5 · «Tomás: ochenta kilos, uno setenta y cinco: mil setecientas cincuenta.»
const EscTomas: React.FC<E> = ({t, c}) => {
  const tTom = c('Tomás'), tOch = c('ochenta'), tSet = c('setenta'), tCin = c('cinco'), tMil = c('mil'), tCincu = c('cincuenta');
  const B = t >= tMil - 0.04;
  const lineas: [string, string, number][] = [['10 × 80', '800', tOch + 0.1], ['6,25 × 175', '+ 1.094', tSet], ['5 × 30', '− 150', tCin - 0.05], ['hombre', '+ 5', tCin + 0.2]];
  const z = B ? lerp(1.12, 1.2, ease(prog(t, tMil, tMil + 1))) : lerp(1.05, 1.0, easeOut(prog(t, 0, 0.4)));
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={z} fx={540} fy={B ? 1150 : 1060}>
        <Taller t={t} />
        <Libreta x={540} y={1060} w={860} h={1040}>
          {lineas.map(([a, b, t0], i) => {
            const q = prog(t, t0, t0 + 0.2);
            return q > 0 ? <g key={i} opacity={q} transform={`translate(${(1 - q) * 40} ${-260 + i * 100})`}><Txt x={-330} y={0} s={60} c="#5A6670" a="start" w={700}>{a}</Txt><Txt x={350} y={0} s={66} c={TINTA} a="end">{b}</Txt></g> : null;
          })}
          <line x1={-340} x2={360} y1={110} y2={110} stroke={TINTA} strokeWidth={8} strokeLinecap="round" strokeDasharray="700" strokeDashoffset={700 * (1 - prog(t, tMil - 0.2, tMil + 0.1))} />
        </Libreta>
        {!B ? <Tag x={240} y={640} txt="Tomás" k={prog(t, tTom, tTom + 0.2)} col={MENTA} /> : null}
        {!B ? <Tag x={530} y={640} txt="80 kg" k={prog(t, tOch, tOch + 0.2)} col={CREMA} /> : null}
        {!B ? <Tag x={810} y={640} txt="175 cm" k={prog(t, tSet - 0.05, tSet + 0.15)} col="#F6D35A" /> : null}
        <Num x={470} y={1300} s={96} txt="≈ 1.750 kcal" k={prog(t, tMil, tMil + 0.3)} />
        <Reloj t={t} x={210} y={1440} r={82} boca={B ? 'risa' : 'feliz'} mx={0.8} my={-0.6} late={golpe(t, tCincu, 0.35)} />
        {B ? Array.from({length: 4}, (_, i) => { const q = prog(t, tMil + 0.2 + i * 0.15, tMil + 0.55 + i * 0.15); return q > 0 && q < 1 ? <Moneda key={i} x={lerp(420 + i * 60, 220, q)} y={lerp(1260, 1420, q) - Math.sin(q * Math.PI) * 90} s={0.6} r={q * 200} /> : null; }) : null}
        <Persona t={t} x={880} y={1500} s={0.5} boca={t > tCincu + 0.3 ? 'o' : 'feliz'} mx={-0.8} my={-0.5} md={t > tCincu + 0.3 ? {x: 60, y: -480} : {x: 118, y: -205}} />
        <Fuente x={540} y={1440} texto="Mifflin-St Jeor, 1990" k={prog(t, tMil, tMil + 0.3)} />
        <Lapiz t={t} x={980} y={900} s={0.7} r={30 + Math.sin(t * 8) * 4} />
      </Cam>
      <Vin />
    </g>
  );
};

const Cinta: React.FC<{t: number; x: number; y: number; s?: number; vel?: number}> = ({t, x, y, s = 1, vel = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <Sombra x={0} y={40} rx={380} ry={34} />
    <g filter="url(#cxVMet)">
      <rect x={-360} y={-40} width={720} height={70} rx={34} fill="url(#cxNegro)" />
      <path d="M300 -30 L350 -440 L380 -440 L340 -30 Z" fill="#7A8A96" />
      <rect x={300} y={-500} width={170} height={80} rx={18} fill="#33404A" />
    </g>
    <rect x={318} y={-486} width={134} height={50} rx={10} fill={MENTA} opacity={0.85} />
    <path d="M330 -420 Q200 -420 180 -360" stroke="#9AA8B2" strokeWidth={14} fill="none" strokeLinecap="round" />
    {Array.from({length: 9}, (_, i) => { const xx = -330 + ((i * 80 - t * 400 * vel) % 720 + 720) % 680; return <line key={i} x1={xx} x2={xx + 30} y1={-30} y2={-30} stroke="#5A6670" strokeWidth={6} strokeLinecap="round" />; })}
  </g>
);
const Lingote: React.FC<{x: number; y: number; w: number; h: number; txt: string; r?: number; brillo?: number}> = ({x, y, w, h, txt, r = 0, brillo = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${r})`}>
    {brillo > 0 ? <ellipse rx={w * 0.8} ry={h * 1.6} fill="url(#cxHalo)" opacity={brillo} /> : null}
    <Sombra x={0} y={h / 2 + 10} rx={w * 0.55} ry={20} />
    <g filter="url(#cxVMet)"><path d={`M${-w / 2} ${h / 2} L${-w / 2 + 40} ${-h / 2} L${w / 2 - 40} ${-h / 2} L${w / 2} ${h / 2} Z`} fill="url(#cxLingote)" /></g>
    <Txt x={0} y={h * 0.2} s={h * 0.5} c={ORO_O}>{txt}</Txt>
  </g>
);
const Cuchillo: React.FC<{x: number; y: number; s?: number; r?: number}> = ({x, y, s = 1, r = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <g filter="url(#cxVMet)">
      <path d="M-20 0 L20 0 L20 -300 Q0 -330 -20 -300 Z" fill="url(#cxAcero)" />
      <rect x={-26} y={-460} width={52} height={170} rx={16} fill="#6A3A1A" />
    </g>
    <path d="M-12 -20 L-12 -280" stroke="#fff" strokeWidth={5} opacity={0.6} />
  </g>
);
const Corazon: React.FC<{x: number; y: number; s?: number; o?: number}> = ({x, y, s = 1, o = 1}) => (
  <path d="M0 30 C-60 -10 -40 -60 0 -30 C40 -60 60 -10 0 30 Z" transform={`translate(${x} ${y}) scale(${s})`} fill={CORAL} opacity={o} />
);
const RelojPared: React.FC<{t: number; x: number; y: number; r: number}> = ({t, x, y, r}) => (
  <g transform={`translate(${x} ${y})`}>
    <circle r={r} fill={CREMA} stroke="#8A5226" strokeWidth={10} />
    {Array.from({length: 12}, (_, i) => { const a = (i / 12) * Math.PI * 2; return <line key={i} x1={Math.cos(a) * r * 0.75} y1={Math.sin(a) * r * 0.75} x2={Math.cos(a) * r * 0.88} y2={Math.sin(a) * r * 0.88} stroke={TINTA} strokeWidth={4} />; })}
    <line x1={0} y1={0} x2={0} y2={-r * 0.7} stroke={TINTA} strokeWidth={6} strokeLinecap="round" transform={`rotate(${t * 60})`} />
    <line x1={0} y1={0} x2={-r * 0.45} y2={-r * 0.2} stroke={TINTA} strokeWidth={8} strokeLinecap="round" />
  </g>
);

// e6 · «Pero nadie vive quieto. Aquí viene el multiplicador.»
const EscQuieto: React.FC<E> = ({t, c}) => {
  const tNad = c('nadie'), tQui = c('quieto'), tAqu = c('Aquí'), tMul = c('multiplicador');
  if (t < tAqu - 0.04) {
    const salta = ease(prog(t, tNad - 0.2, tNad + 0.15));
    const corre = prog(t, tNad + 0.1, tNad + 0.3) * (1 + 0.4 * prog(t, tQui, tQui + 0.3));
    const px = lerp(170, 500, salta), py = 1420 - Math.sin(salta * Math.PI) * 160;
    return (
      <g>
        <LuzDefs /><MisDefs />
        <Cam z={lerp(1.12, 1.02, easeOut(prog(t, 0, 0.5)))} fx={540} fy={1080}>
          <Gimnasio t={t} />
          <RelojPared t={t} x={900} y={640} r={70} />
          <Dial t={t} x={300} y={760} r={150} ang={180 + 80 * corre + Math.sin(t * 20) * 3 * corre} iconos={false} />
          <Cinta t={t} x={520} y={1450} s={1} vel={corre} />
          <Persona t={t} x={px} y={py} s={1.05} corre={corre} boca={corre > 0.5 ? 'risa' : 'o'} mx={0.3} my={0} mi={corre > 0 ? {x: -120, y: -300 + Math.sin(t * 16) * 60} : {x: -118, y: -205}} md={corre > 0 ? {x: 120, y: -300 - Math.sin(t * 16) * 60} : {x: 118, y: -205}} />
          {corre > 0.3 ? [0, 1, 2].map((i) => { const q = (t * 2 + i / 3) % 1; return <path key={i} d="M0 -20 Q14 0 0 10 Q-14 0 0 -20 Z" transform={`translate(${px + (i - 1) * 90} ${py - 640 + q * 90})`} fill="#BFE6FF" opacity={1 - q} />; }) : null}
          <Botella t={t} x={150} y={1500} s={0.75} boca={t > tQui ? 'risa' : 'o'} mx={1} />
          <PesaRusa x={880} y={1500} s={0.7} />
          <g transform="translate(830 1580) rotate(-6)"><rect x={-260} y={-30} width={300} height={56} rx={28} fill={CORAL} opacity={0.85} /></g>
        </Cam>
        <Vin />
      </g>
    );
  }
  const u = t - tAqu;
  const x = prog(t, tMul - 0.1, tMul + 0.25);
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={lerp(1.15, 1.0, easeOut(prog(u, 0, 0.4)))} fx={540} fy={1100}>
        <Gimnasio t={t + 2} />
        <Dial t={t} x={540} y={1300} r={420} ang={lerp(180, 222, ease(prog(u, 0, 1.2))) + Math.sin(t * 25) * 2} iconos={false} />
        <ellipse cx={540} cy={700} rx={260} ry={200} fill="url(#cxHalo)" opacity={x} />
        <Num x={540} y={790} s={300} txt="×" k={x} r={(1 - x) * -180} />
        <Persona t={t} x={190} y={1545} s={0.45} corre={1} boca="risa" mx={0.6} mi={{x: -120, y: -300 + Math.sin(t * 16) * 60}} md={{x: 120, y: -300 - Math.sin(t * 16) * 60}} />
        <Botella t={t} x={900} y={1540} s={0.6} boca={x > 0.5 ? 'risa' : 'o'} mx={-1} />
      </Cam>
      <Vin />
    </g>
  );
};

// e7 · «Dos: multiplica por cuánto te mueves. Entrenando cuatro días, uno cincuenta y cinco.»
const EscActividad: React.FC<E> = ({t, c}) => {
  const tDos = c('Dos'), tMul = c('multiplica'), tCua = c('cuánto'), tMue = c('mueves'), tEnt = c('Entrenando'), tCuatro = c('cuatro'), tUno = c('uno'), tCinc = c('cincuenta');
  if (t < tEnt - 0.04) {
    const a = lerp(lerp(180, 345, ease(prog(t, tMul, tMul + 0.45))), 205, ease(prog(t, tCua, tMue + 0.2)));
    const marca = a < 240 ? 0 : a < 300 ? 1 : 2;
    const lev = Math.sin(t * 7);
    return (
      <g>
        <LuzDefs /><MisDefs />
        <Cam z={lerp(1.08, 1.0, easeOut(prog(t, 0, 0.4)))} fx={540} fy={1080}>
          <Gimnasio t={t + 4} />
          <ellipse cx={540} cy={1150} rx={600} ry={500} fill="url(#cxHalo)" opacity={0.35} />
          <Dial t={t} x={540} y={1260} r={430} ang={a} marca={t > tMul ? marca : -1} />
          <Paso x={150} y={640} n="2" k={prog(t, tDos - 0.05, tDos + 0.25)} />
          <Persona t={t} x={190} y={1545} s={0.5} boca="risa" mx={0.6} my={-0.6} md={{x: 150, y: -330 - lev * 140}}>
            <Mancuerna x={150} y={-330 - lev * 140} s={0.55} />
          </Persona>
          <Persona t={t} x={880} y={1545} s={0.5} pelo="mono" cam="url(#cxCamC)" boca="feliz" mx={-0.6} my={-0.6} />
        </Cam>
        <Vin />
      </g>
    );
  }
  const dias = ['L', 'M', 'X', 'J', 'V', 'S', 'D'], marc = [0, 1, 3, 4];
  const a = t < tUno ? 300 + Math.sin(t * 9) * 40 : 270 + temblor(t, tUno, 0.35, 8);
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={1.0 + 0.04 * ease(prog(t, tEnt, tEnt + 2))} fx={540} fy={1080}>
        <Gimnasio t={t + 4} />
        <g filter="url(#cxVPapel)"><rect x={90} y={620} width={900} height={290} rx={30} fill="#FFFDF4" /></g>
        <rect x={90} y={620} width={900} height={70} rx={30} fill={CORAL} />
        {dias.map((dd, i) => {
          const j = marc.indexOf(i), q = j >= 0 ? prog(t, tCuatro - 0.1 + j * 0.14, tCuatro + 0.05 + j * 0.14) : 0;
          return (
            <g key={i} transform={`translate(${160 + i * 126} 0)`}>
              <Txt x={0} y={670} s={46} c="#fff">{dd}</Txt>
              <rect x={-50} y={720} width={100} height={150} rx={16} fill={q > 0 ? '#DFF7EC' : '#EEF2F2'} />
              {q > 0 ? <path d="M-30 800 L-8 828 L34 762" stroke="#2FA27A" strokeWidth={14} fill="none" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="120" strokeDashoffset={120 * (1 - q)} /> : null}
            </g>
          );
        })}
        <Num x={540} y={1070} s={140} txt="×1,55" k={prog(t, tCinc - 0.05, tCinc + 0.25)} />
        <Dial t={t} x={540} y={1450} r={300} ang={a} marca={t > tUno ? 1 : -1} iconos={false} />
        {Array.from({length: 10}, (_, i) => { const q = prog(t, tCinc, tCinc + 0.6); const an = (i / 10) * Math.PI * 2; return q > 0 && q < 1 ? <circle key={i} cx={540 + Math.cos(an) * 260 * q} cy={1030 + Math.sin(an) * 140 * q} r={12 * (1 - q)} fill={ORO} /> : null; })}
        <Persona t={t} x={130} y={1545} s={0.45} boca="risa" mx={0.8} my={-0.6} md={{x: 150, y: -330 - Math.sin(t * 7) * 140}}>
          <Mancuerna x={150} y={-330 - Math.sin(t * 7) * 140} s={0.55} />
        </Persona>
      </Cam>
      <Vin />
    </g>
  );
};

// e8 · «¡Dos mil setecientas! Pero aún no es tu número.»
const EscDosMil: React.FC<E> = ({t, c}) => {
  const tDos = c('Dos'), tMil = c('mil'), tSet = c('setecientas'), tPero = c('Pero'), tNo = c('no'), tNum = c('número');
  if (t < tPero - 0.04) {
    const n = lerp(3, 14, easeOut(prog(t, tDos, tSet + 0.3)));
    return (
      <g>
        <LuzDefs /><MisDefs />
        <Cam z={lerp(1.15, 1.0, easeOut(prog(t, 0, 0.35)))} fx={540} fy={1080}>
          <Cocina t={t} modo="calida" mesa={1350} />
          <Nevera t={t} x={1000} y={1350} s={0.95} boca="o" mx={-1}>
            <Calendario x={-10} y={-400} s={0.38} marcas={[1, 1, 0, 1, 1]} />
          </Nevera>
          <Reloj t={t} x={220} y={1090} r={150} vel={5} boca="risa" mx={0.8} my={-0.4} late={golpe(t, tSet, 0.3)} />
          <Persona t={t} x={760} y={1700} s={1.2} boca="risa" mx={-0.6} my={-0.6} md={{x: 160, y: -600 + Math.sin(t * 6) * 30}} mi={{x: -130, y: -330}}>
            <PesaRusa x={160} y={-520 + Math.sin(t * 6) * 30} s={0.45} />
          </Persona>
          <g transform={`translate(0 ${-golpe(t, tSet, 0.3) * 30})`}><Pila x={500} y={1430} n={n} s={1.1} /></g>
          <Num x={500} y={820} s={108} txt="≈ 2.700 kcal" k={prog(t, tMil - 0.1, tMil + 0.2) * (1 + golpe(t, tSet + 0.1, 0.3) * 0.1)} />
        </Cam>
        <Vin />
      </g>
    );
  }
  const u = t - tPero, sello = prog(t, tNo - 0.05, tNo + 0.12);
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={1.5} fx={560} fy={1000}>
        <Cocina t={t} modo="calida" mesa={1350} />
      </Cam>
      <ellipse cx={500} cy={1000} rx={500} ry={420} fill="url(#cxHalo)" opacity={0.5} />
      <g transform={`translate(480 980) rotate(${-4 + Math.sin(t * 3) * 2 + temblor(t, tNo, 0.4, 4)}) scale(${back(prog(u, 0, 0.2))})`}>
        <g filter="url(#cxVMet)"><rect x={-330} y={-150} width={660} height={300} rx={40} fill="url(#cxLingote)" /></g>
        <Txt x={0} y={30} s={150} c={ORO_O}>2.700</Txt>
        <Txt x={0} y={110} s={52} c={ORO_O}>kcal</Txt>
      </g>
      {sello > 0 ? <g transform={`translate(520 1060) rotate(-12) scale(${lerp(2.2, 1, easeIn(sello))})`} opacity={sello}>
        <rect x={-230} y={-80} width={460} height={150} rx={20} fill="#FFF6E0" fillOpacity={0.85} stroke={CORAL} strokeWidth={14} />
        <Txt x={0} y={30} s={96} c={CORAL}>aún no</Txt>
      </g> : null}
      <Persona t={t} x={830} y={2010} s={1.55} piernas={false} boca="o" mx={-0.8} my={-0.5} md={{x: 70, y: -650}} cabeza={8} />
      <Burger t={t} x={lerp(1250, 560, back(prog(t, tNum - 0.15, tNum + 0.3)))} y={1560} s={0.7} r={lerp(-200, -10, ease(prog(t, tNum - 0.1, tNum + 0.25)))} boca="o" mx={-1} />
      <Vin />
    </g>
  );
};

// e9 · «Falta el paso que casi nadie hace.»
const EscPaso3: React.FC<E> = ({t, c}) => {
  const tPaso = c('paso'), tCasi = c('casi'), tHace = c('hace');
  const ang = lerp(-12, 6, ease(prog(t, tHace - 0.05, tHace + 0.2))) + temblor(t, tHace + 0.2, 0.8, 2) + Math.sin(t * 2) * 0.8;
  const cae = prog(t, tPaso - 0.12, tPaso + 0.12);
  const asoma = back(prog(t, tCasi - 0.1, tCasi + 0.2));
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={lerp(1.1, 1.02, easeOut(prog(t, 0, 0.4)))} fx={540} fy={1080}>
        <Cocina t={t + 5} modo="dia" mesa={1330} ventana={false} />
        <ellipse cx={540} cy={1000} rx={520} ry={460} fill="url(#cxHalo)" opacity={0.5} />
        <Persona t={t} x={110} y={1850} s={1.12} boca="o" mx={0.8} my={-0.6} md={{x: 20, y: -420}} mi={{x: -118, y: -320}} cabeza={Math.sin(t * 3) * 4} />
        <Balanza x={540} y={810} ang={ang} alto={500}
          izq={<g><Pila x={0} y={-6} n={7} s={0.8} /><Tag x={0} y={-230} txt="2.700" k={1} col={ORO} /></g>}
          der={<g transform={`rotate(${Math.sin(t * 5) * 8})`}><Txt x={0} y={-30} s={120} c={CREMA}>?</Txt></g>} />
        {cae > 0 ? <g transform={`translate(540 ${lerp(560, 650, easeOut(cae))}) rotate(${Math.sin(t * 9) * 10 * golpe(t, tPaso + 0.1, 1.2)})`}><Tag x={0} y={0} txt="paso 3" k={cae} col={CORAL} tinta="#fff" s={1.25} /></g> : null}
        <Libreta x={360} y={1490} w={300} h={170} r={-6}>
          {[0, 1, 2].map((i) => <g key={i}><rect x={-90 + i * 70} y={-30} width={50} height={50} rx={8} fill="none" stroke={TINTA} strokeWidth={5} />{i < 2 ? <path d={`M${-82 + i * 70} -6 l12 14 l22 -26`} stroke="#2FA27A" strokeWidth={8} fill="none" strokeLinecap="round" /> : null}</g>)}
        </Libreta>
        {asoma > 0 ? <Burger t={t} x={lerp(1200, 880, asoma)} y={1470} s={0.75} r={-8} boca="o" mx={-1} my={-0.5} /> : null}
      </Cam>
      <Vin />
    </g>
  );
};

// e10 · «Tres: réstale quinientas, una hamburguesa. Quedan dos mil doscientas.»
const EscResta: React.FC<E> = ({t, c}) => {
  const tTres = c('Tres'), tRes = c('réstale'), tQui = c('quinientas'), tUna = c('una'), tHam = c('hamburguesa'), tQue = c('Quedan'), tDoscientas = c('doscientas');
  if (t < tUna - 0.04) {
    const baja = easeIn(prog(t, tRes - 0.12, tRes + 0.08)), sube = ease(prog(t, tRes + 0.15, tRes + 0.5));
    const cortado = t > tRes + 0.08;
    const cae = easeIn(prog(t, tQui - 0.1, tQui + 0.4));
    return (
      <g>
        <LuzDefs /><MisDefs />
        <Cam z={lerp(1.1, 1.0, easeOut(prog(t, 0, 0.4))) + 0.06 * golpe(t, tRes + 0.08, 0.3)} fx={540} fy={1080}>
          <Taller t={t + 2} />
          <Paso x={150} y={640} n="3" k={prog(t, tTres - 0.05, tTres + 0.25)} />
          {!cortado ? <Lingote x={540} y={1000} w={720} h={200} txt="2.700" /> : (
            <g>
              <Lingote x={460 - golpe(t, tRes + 0.08, 0.3) * 20} y={1000} w={560} h={200} txt="2.200" />
              <Lingote x={lerp(830, 900, ease(prog(t, tRes + 0.1, tQui - 0.1)))} y={lerp(1000, 1480, cae)} w={200} h={200 - 40 * cae} txt="500" r={cae * 30} />
            </g>
          )}
          {t > tRes - 0.3 && sube < 1 ? <g opacity={prog(t, tRes - 0.3, tRes - 0.15) * (1 - sube)}><Cuchillo x={765} y={lerp(820, 990, baja) - sube * 60} s={1} /></g> : null}
          {golpe(t, tRes + 0.08, 0.3) > 0 ? <g opacity={golpe(t, tRes + 0.08, 0.3)}>{[0, 1, 2, 3, 4].map((i) => <line key={i} x1={765} y1={980} x2={765 + Math.cos(i * 1.2) * 140} y2={980 + Math.sin(i * 1.2) * 140} stroke="#FFF3BE" strokeWidth={10} strokeLinecap="round" />)}</g> : null}
          <Plato x={880} y={1500} s={0.6} />
          <Persona t={t} x={200} y={1560} s={0.72} boca={cortado ? 'o' : 'feliz'} mx={0.8} my={-0.6} />
        </Cam>
        <Vin />
      </g>
    );
  }
  const vaSe = ease(prog(t, tQue - 0.2, tQue + 0.8));
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={lerp(1.0, 1.05, prog(t, tUna, tUna + 2))} fx={540} fy={1080}>
        <Taller t={t + 2} luz={1 + 0.5 * prog(t, tQue, tQue + 0.4)} />
        <Reloj t={t} x={870} y={960} r={80} vel={2} boca={t > tQue ? 'risa' : 'o'} mx={-0.8} my={0.4} late={golpe(t, tDoscientas, 0.35)} />
        <Pila x={250} y={1060} n={5 + 4 * prog(t, tQue, tQue + 0.5)} s={0.8} />
        <Lingote x={500} y={1220} w={540} h={170} txt="2.200" brillo={0.3 + 0.7 * prog(t, tDoscientas - 0.2, tDoscientas + 0.2)} />
        <Num x={540} y={830} s={120} txt="≈ 2.200 kcal" k={prog(t, tQue + 0.2, tQue + 0.5)} />
        <Plato x={lerp(780, 1300, vaSe)} y={1440} s={0.6} />
        <Burger t={t} x={lerp(780, 1300, vaSe)} y={1420} s={1.0} saluda={prog(t, tHam - 0.2, tHam)} anda={vaSe > 0 && vaSe < 1 ? 1 : 0} boca="feliz" mx={-0.8} />
        <Tag x={lerp(780, 1300, vaSe)} y={1150} txt="−500" k={prog(t, tUna - 0.05, tUna + 0.2)} col={CORAL} tinta="#fff" />
        <Persona t={t} x={140} y={1580} s={0.68} boca={t > tQue ? 'risa' : 'feliz'} mx={0.8} my={-0.4} md={t > tQue ? {x: 150, y: -460} : {x: 118, y: -205}}>
          {t > tQue ? <rect x={138} y={-530} width={24} height={50} rx={12} fill="#F0B48E" /> : null}
        </Persona>
      </Cam>
      <Vin />
    </g>
  );
};

// e11 · «Pésate cada semana y ajusta.»
const EscSemana: React.FC<E> = ({t, c}) => {
  const tPes = c('Pésate'), tSem = c('semana'), tAju = c('ajusta');
  const sube = ease(prog(t, tPes - 0.1, tPes + 0.2));
  const flip = 4 * ease(prog(t, tSem - 0.15, tSem + 0.45));
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={lerp(1.12, 1.02, easeOut(prog(t, 0, 0.5)))} fx={lerp(500, 580, prog(t, 0, 1.6))} fy={1080}>
        <Cocina t={t + 8} modo="dia" mesa={1560} />
        <RelojPared t={t} x={490} y={640} r={60} />
        <Calendario x={720} y={900} s={0.9} flip={flip} txt="SEMANA" marcas={[1, 0, 0, 0, 0, 0, 0, prog(flip, 1, 1.3), 0, 0, 0, 0, 0, 0, prog(flip, 2, 2.3), 0, 0, 0, 0, 0, 0, prog(flip, 3, 3.3)]} />
        <Bascula x={300} y={1560} s={0.75} ang={lerp(-50, 18, ease(prog(t, tPes + 0.1, tPes + 0.45))) + temblor(t, tPes + 0.3, 0.5, 6)} />
        <Persona t={t} x={lerp(140, 300, sube)} y={1490 - Math.sin(sube * Math.PI) * 80} s={1.0} pijama cam="url(#cxCamP)" boca={t > tAju ? 'risa' : 'feliz'} mx={0.6} my={0.6} />
        <Libreta x={720} y={1360} w={380} h={240} r={3}>
          {[0, 1, 2, 3].map((i) => (flip > i ? <path key={i} d={`M${-140 + i * 80} -10 l16 20 l30 -40`} stroke="#2FA27A" strokeWidth={10} fill="none" strokeLinecap="round" /> : null))}
        </Libreta>
        <Tag x={720} y={1170} txt="ajusta" k={prog(t, tAju - 0.05, tAju + 0.2)} col={MENTA} />
        <path d="M560 1210 Q520 1120 600 1090" stroke={MENTA} strokeWidth={12} fill="none" strokeLinecap="round" strokeDasharray="200" strokeDashoffset={200 * (1 - prog(t, tAju, tAju + 0.3))} />
        <Lapiz t={t} x={930 - 30 * Math.sin(t * 10) * prog(t, tAju - 0.1, tAju + 0.1)} y={1330} s={0.7} r={30} />
      </Cam>
      <Vin />
    </g>
  );
};

// Cojín con carita
const Cojin: React.FC<{t: number; x: number; y: number; s?: number; r?: number; boca?: Boca}> = ({t, x, y, s = 1, r = 0, boca = 'feliz'}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <g filter="url(#vBola)"><path d="M-110 -90 Q0 -70 110 -90 Q90 0 110 90 Q0 70 -110 90 Q-90 0 -110 -90 Z" fill="url(#cxMenta)" /></g>
    <Cara t={t + 1.7} x={0} y={-20} s={0.3} boca={boca} />
  </g>
);

// e12 · «Mándaselo a quien come poco y no baja.»
const EscEnvia: React.FC<E> = ({t, c}) => {
  const tMan = c('Mándaselo'), tCome = c('come'), tBaja = c('baja');
  const v = ease(prog(t, tMan, tMan + 0.55));
  const de = {x: 250, y: 1240}, a = {x: 560, y: 800};
  const pv = {x: lerp(de.x, a.x, v), y: lerp(de.y, a.y, v) - Math.sin(v * Math.PI) * 200};
  const lev = back(prog(t, tCome - 0.1, tCome + 0.2));
  const mi: P = {x: -150, y: lerp(-250, -560, clamp(lev, 0, 1.1))};
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={lerp(1.12, 1.0, easeOut(prog(t, 0, 0.4))) + 0.06 * ease(prog(t, 0.4, 2))} fx={lerp(520, 600, prog(t, 0, 2))} fy={1080}>
        <Salon t={t + 3} />
        <rect x={-400} y={-400} width={1880} height={2800} fill="url(#cxSol)" opacity={0.25} />
        <g transform="translate(940 820)"><line x1={0} y1={-260} x2={0} y2={600} stroke="#2A1A10" strokeWidth={8} /><path d="M-90 -260 L90 -260 L60 -380 L-60 -380 Z" fill={CREMA} /><ellipse cx={0} cy={-240} rx={200} ry={140} fill="url(#cxHalo)" opacity={0.7} /></g>
        <Sofa t={t} x={580} y={1290} s={0.85} />
        <Persona t={t} x={580} y={1300} s={0.95} piernas={false} pelo="capucha" cam="url(#cxCamN)" boca={t > tBaja ? 'o' : t > tCome ? 'risa' : 'feliz'} mx={t > tBaja ? 0.6 : -0.6} my={t > tBaja ? 0.8 : -0.3} mi={mi}>
          <g transform={`translate(${mi.x} ${mi.y - 40})`}><ellipse rx={90} ry={24} fill="url(#cxPlato)" /><Hoja x={-10} y={-4} s={0.32} r={-30} /><Hoja x={16} y={-4} s={0.28} r={40} /></g>
        </Persona>
        <Cojin t={t} x={850} y={1150} s={0.7} r={8} boca={t > tBaja ? 'o' : 'feliz'} />
        <Bascula x={800} y={1520} s={0.55} ang={22 + temblor(t, tBaja - 0.05, 0.6, 14)} />
        <Tag x={560} y={600} txt="come poco" k={prog(t, tCome - 0.05, tCome + 0.2)} col={CREMA} />
        {v > 0 && v < 1 ? <g><path d={`M${de.x} ${de.y} Q${(de.x + pv.x) / 2} ${Math.min(de.y, pv.y) - 120} ${pv.x} ${pv.y}`} stroke={CREMA} strokeWidth={6} strokeDasharray="14 14" fill="none" opacity={0.7} /><Avion x={pv.x} y={pv.y} s={1.1} r={-30 + v * 40} /></g> : null}
        {t > tMan + 0.55 ? <Corazon x={700} y={760 - (t - tMan - 0.55) * 60} s={1 + golpe(t, tMan + 0.55, 0.3) * 0.4} o={clamp(1.6 - (t - tMan - 0.55))} /> : null}
        <Movil x={230} y={1450} s={0.42} r={-10} id="cx12" titulo="Caluru" fondo="#1A3A4A">
          <Reloj t={t} x={0} y={-60} r={170} vel={2} boca="feliz" />
          <Txt x={0} y={260} s={72} c={CREMA}>1 minuto</Txt>
        </Movil>
      </Cam>
      <Vin />
    </g>
  );
};

// e13 · «Apuntas todo a mano y a la semana te rindes.»
const EscProblema: React.FC<E> = ({t, c}) => {
  const tApu = c('Apuntas'), tMano = c('mano'), tSem = c('semana'), tRin = c('rindes');
  const cae = ease(prog(t, tRin - 0.05, tRin + 0.3));
  const z = t < tSem - 0.04 ? lerp(1.05, 1.0, easeOut(prog(t, 0, 0.4))) : 1.3 + 0.05 * prog(t, tSem, tSem + 1);
  const notas: [string, number, number, string][] = [['320', -150, -60, TINTA], ['+ 145', 40, -60, TINTA], ['¿cuánto era?', -40, 10, '#C9482E'], ['+ 90 + 2…', -110, 80, TINTA]];
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={z} fx={t < tSem - 0.04 ? 540 : 520} fy={t < tSem - 0.04 ? 1080 : 1180}>
        <Cocina t={t} modo="noche" mesa={1260} />
        <ellipse cx={1050} cy={1000} rx={420} ry={600} fill="url(#cxFrio)" opacity={0.7} />
        <RelojPared t={t} x={880} y={640} r={70} />
        <Persona t={t} x={430} y={1720 + cae * 40} s={1.32} piernas={false} pelo="mono" cam="url(#cxCamC)" boca="triste" mx={0.3} my={0.8} cabeza={cae * 24} r={cae * 5} mi={{x: -150, y: -350}} md={{x: 150 + Math.sin(t * 14) * 12 * (1 - cae), y: -350}} />
        <Libreta x={570} y={1390} w={440} h={250} r={-4} cierra={cae}>
          {notas.map(([s, x, y, col], i) => { const q = prog(t, tApu + i * 0.3, tApu + 0.15 + i * 0.3); return q > 0 ? <g key={i} opacity={q}><Txt x={x} y={y} s={46} c={col} a="start" w={700}>{s}</Txt>{i === 1 ? <line x1={x - 6} y1={y - 16} x2={x + 130} y2={y - 16} stroke="#C9482E" strokeWidth={6} /> : null}</g> : null; })}
        </Libreta>
        <Calculadora t={t} x={870} y={1360} s={0.8} r={6 + temblor(t, tMano, 0.6, 6)} boca="o" humo={prog(t, tMano - 0.1, tMano + 0.3)} />
        <Pasta t={t} x={180} y={1420} s={0.55} mitad />
        {[[700, 1530], [990, 1520], [80, 1545], [300, 1600]].map(([x, y], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${i * 50})`} filter="url(#cxVPapel)"><path d={blob(44, 9, i + 3, 0.5)} fill="#F2F0E8" /><path d="M-20 -10 L6 4 L-4 22 M10 -24 L18 2" stroke="#B9B4A4" strokeWidth={4} fill="none" /></g>)}
      </Cam>
      <Vin />
    </g>
  );
};

const PANT_COMIDAS = [
  {momento: 'Desayuno', nombre: 'Yogur griego', kcal: '100 kcal', prot: '17 g'},
  {momento: 'Comida', nombre: 'Lentejas', kcal: '230 kcal', prot: '18 g'},
  {momento: 'Cena', nombre: 'Pollo 100 g', kcal: '165 kcal', prot: '31 g'},
];

// e14 · «Con Caluru las calorías ya vienen contadas, y comer deja de ser cuenta.»
const EscCaluru: React.FC<E> = ({t, c}) => {
  const tCal = c('Caluru'), tCont = c('contadas'), tCom = c('comer'), tCue = c('cuenta');
  const pant = (tt: number) => <PantallaMacros t={tt + 3} tItems={0} tBarras={0.4} comidas={PANT_COMIDAS} barras={[{etiqueta: 'Proteína', valor: '66 g', k: 0.55, color: MENTA}]} />;
  if (t < tCom - 0.04) {
    return (
      <g>
        <LuzDefs /><MisDefs />
        <Cam z={lerp(1.08, 1.0, easeOut(prog(t, 0, 0.4))) + 0.07 * ease(prog(t, 0.4, tCom))} fx={lerp(540, 640, ease(prog(t, 0.4, tCom)))} fy={1080}>
          <Cocina t={t} modo="calida" mesa={1300} />
          <ellipse cx={700} cy={1000} rx={480} ry={560} fill="url(#cxHaloM)" opacity={0.6 + 0.4 * golpe(t, tCal, 0.6)} />
          <Persona t={t} x={290} y={1720} s={1.3} piernas={false} pelo="mono" cam="url(#cxCamC)" boca="risa" mx={0.9} my={Math.sin(t * 3) * 0.3} md={{x: 240 + Math.sin(t * 5) * 14, y: -440 + Math.cos(t * 5) * 10}} mi={{x: -150, y: -330}} cabeza={Math.sin(t * 2.4) * 4} />
          <Movil x={710} y={1000} s={0.62} r={3} id="cx14" sub="Hoy" brillo={golpe(t, tCal, 0.6)}>{pant(t)}</Movil>
          <Libreta x={560} y={1470} w={300} h={170} r={-6} cierra={ease(prog(t, tCont - 0.1, tCont + 0.2))} />
          <Calculadora t={t} x={140} y={1440} s={0.55} r={-8} boca="feliz" duerme />
          <Pasta t={t} x={950} y={1470} s={0.5} boca="feliz" />
        </Cam>
        <Vin />
      </g>
    );
  }
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={lerp(1.14, 1.0, easeOut(prog(t, tCom, tCom + 0.5))) + 0.06 * ease(prog(t, tCom + 0.5, tCom + 1.6))} fx={lerp(540, 470, prog(t, tCom, tCom + 1.6))} fy={1080}>        <Cocina t={t} modo="calida" mesa={1300} />
        <ellipse cx={420} cy={1000} rx={520} ry={520} fill="url(#cxHalo)" opacity={0.6} />
        <Persona t={t} x={400} y={1720} s={1.22} piernas={false} pelo="mono" cam="url(#cxCamC)" boca={t > tCue ? 'feliz' : 'risa'} mx={0.2} my={0.8} mi={{x: -150, y: -330}} md={{x: 120, y: -420 + Math.sin(t * 6) * 20}} cabeza={Math.sin(t * 2) * 3} />
        <Pasta t={t} x={420} y={1430} s={0.85} boca="risa" />
        <Vaho t={t} x={420} y={1330} w={160} n={6} alto={260} o={0.4} />
        <Movil x={820} y={1120} s={0.4} r={8} id="cx14b" sub="Hoy">{pant(t)}</Movil>
        <Libreta x={160} y={1490} w={240} h={150} r={-8} cierra={1} />
        <Calculadora t={t} x={960} y={1460} s={0.5} r={10} boca="feliz" duerme />
        <Taza t={t} x={640} y={1480} s={0.6} />
        {Array.from({length: 4}, (_, i) => { const q = prog(t, tCom + 0.4 + i * 0.3, tCom + 1.3 + i * 0.3); return q > 0 && q < 1 ? <Corazon key={i} x={250 + i * 110} y={1000 - q * 260} s={0.7} o={1 - q} /> : null; })}
      </Cam>
      <Vin />
    </g>
  );
};

// e15 · «Si tienes iPhone, comenta APP y te envío Caluru.»
const EscCTA: React.FC<E> = (props) => {
  const {t, d, c} = props;
  const tIph = c('iPhone'), tApp = c('APP'), tEnv = c('envío'), tCalu = c('Caluru');
  const vuelta = prog(t, d - 0.3, d - 0.08);
  const z = lerp(1.0, 1.05, prog(t, 0, d - 0.5));
  const dias = ['Lunes', 'Martes', 'Miércoles', 'Jueves'], cols = [MENTA, ORO, CORAL, '#9FD8FF'];
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={z} fx={540} fy={1060}>
        <rect x={-400} y={-400} width={1880} height={2800} fill="url(#cxSol)" />
        <g transform={`translate(540 1120) rotate(${t * 12})`} opacity={0.9}>
          {Array.from({length: 12}, (_, i) => <path key={i} d="M-30 -460 L30 -460 L12 -980 L-12 -980 Z" fill="#FFE29A" opacity={0.12} transform={`rotate(${i * 30})`} />)}
        </g>
        <Engranaje x={540} y={1120} r={400} n={24} rot={t * 14} k={1} />
        <ellipse cx={540} cy={1120} rx={460} ry={460} fill="url(#cxHalo)" opacity={0.5 + 0.4 * golpe(t, tCalu, 0.6)} />
        <Persona t={t} x={330} y={1440} s={0.55} pelo="capucha" cam="url(#cxCamN)" boca="risa" mx={0.6} my={-0.4} />
        <Movil x={540} y={1110} s={0.46} r={-4 + 4 * ease(prog(t, tIph - 0.1, tIph + 0.3))} id="cx15" sub="Tu semana" brillo={golpe(t, tIph, 0.5)}>
          {dias.map((dd, i) => (
            <g key={i} transform={`translate(0 ${-300 + i * 190})`}>
              <rect x={-310} y={-80} width={620} height={160} rx={30} fill="#fff" stroke="#E4DCC8" strokeWidth={4} />
              <circle cx={-220} cy={0} r={56} fill={cols[i]} />
              <Txt x={-140} y={20} s={56} c={TINTA} a="start">{dd}</Txt>
            </g>
          ))}
        </Movil>
        <Persona t={t} x={160} y={1650} s={0.9} boca="risa" mx={0.7} my={-0.5} md={{x: 160, y: -560 + Math.sin(t * 14) * 30}} />
        <Persona t={t} x={910} y={1650} s={0.9} pelo="mono" cam="url(#cxCamC)" boca="risa" mx={-0.7} my={-0.5} mi={{x: -160, y: -560 + Math.sin(t * 14 + 1) * 30}} />
        <g transform={`translate(540 660) scale(${back(prog(t, 0, 0.2)) * (1 + golpe(t, tApp, 0.3) * 0.08)})`}>
          <path d="M-60 110 L-110 190 L20 110 Z" fill="#fff" />
          <g filter="url(#vBola)"><rect x={-330} y={-120} width={660} height={240} rx={70} fill="#fff" /></g>
          <circle cx={-220} cy={0} r={70} fill="url(#cxMenta)" />
          <Hoja x={-220} y={50} s={0.55} r={0} />
          <Txt x={60} y={62} s={170} c="#2F9468">APP</Txt>
        </g>
        <rect x={-400} y={1600} width={1880} height={800} fill="url(#cxMielT)" />
        <rect x={-400} y={1600} width={1880} height={20} fill="#FFE2B0" opacity={0.6} />
        <Burger t={t} x={250} y={1760} s={0.6} boca="risa" mx={0.6} my={-0.8} saluda={1} />
        <Reloj t={t} x={820} y={1730} r={100} vel={2} boca="risa" mx={-0.6} my={-0.8} late={golpe(t, tCalu, 0.35)} />
        <TarjetaCaluru t={t} t0={tEnv} x={540} y={1440} desde="abajo" s={0.85} />
      </Cam>
      {vuelta > 0 ? <g opacity={vuelta}><EscGancho t={0} d={d} c={() => 99} f={0} /></g> : null}
      <Vin />
    </g>
  );
};

export const tramos: Tramo[] = [
  {de: 0, a: 0, C: EscGancho},
  {de: 1, a: 1, C: EscMinuto},
  {de: 2, a: 2, C: EscReposo},
  {de: 3, a: 3, C: EscAltura},
  {de: 4, a: 4, C: EscSexo},
  {de: 5, a: 5, C: EscTomas},
  {de: 6, a: 6, C: EscQuieto},
  {de: 7, a: 7, C: EscActividad},
  {de: 8, a: 8, C: EscDosMil},
  {de: 9, a: 9, C: EscPaso3},
  {de: 10, a: 10, C: EscResta},
  {de: 11, a: 11, C: EscSemana},
  {de: 12, a: 12, C: EscEnvia},
  {de: 13, a: 13, C: EscProblema},
  {de: 14, a: 14, C: EscCaluru},
  {de: 15, a: 15, C: EscCTA},
];
