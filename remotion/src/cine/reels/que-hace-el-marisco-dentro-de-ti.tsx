import React from 'react';
import {Cam, Fuente, Txt, back, clamp, ease, easeIn, easeOut, golpe, lerp, prog, rnd, E, Tramo} from '../base';
import {LuzDefs, Vol, G, Sombra, Vaho, Vin, Cara, Boca, Rot} from '../luz';
import {Movil, PantallaPlan, TarjetaCaluru} from '../kit';

// Paleta del reel: azul marino, coral, hielo, limón y verde alga
const AZ = '#14305E', CO = '#FF7A5C', LI = '#F7D23E', AL = '#3C8A5E', TI = '#1C100B';
const PI = Math.PI;
const pol = (r: number, a: number): [number, number] => [Math.cos((a * PI) / 180) * r, Math.sin((a * PI) / 180) * r];
const arco = (r1: number, r2: number, a0: number, a1: number, n = 18) => {
  const o = Array.from({length: n + 1}, (_, i) => pol(r1, lerp(a0, a1, i / n)));
  const inn = Array.from({length: n + 1}, (_, i) => pol(r2, lerp(a1, a0, i / n)));
  return 'M' + [...o, ...inn].map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join(' L') + ' Z';
};
const salta = (t: number, t0: number, dur = 0.4) => Math.sin(prog(t, t0, t0 + dur) * PI);

const MrDefs: React.FC = () => (
  <defs>
    <Vol id="mrVConcha" b={16} s="#06122E" so={0.6} lo={0.45} e={0.7} ex={30} />
    <Vol id="mrVCoral" b={10} s="#8A2A10" so={0.5} lo={0.55} e={0.6} ex={26} />
    <Vol id="mrVPlata" b={9} s="#14304E" so={0.5} lo={0.6} e={0.9} ex={34} />
    <Vol id="mrVCor" b={18} s="#5A0616" so={0.55} lo={0.4} e={0.6} ex={28} />
    <Vol id="mrVPiel" b={12} s="#8A4A2A" so={0.45} lo={0.4} e={0.25} ex={20} />
    <Vol id="mrVMetal" b={6} s="#3A2A10" so={0.5} lo={0.6} e={0.9} ex={40} />
    <Vol id="mrVPan" b={10} s="#7A4010" so={0.5} lo={0.4} e={0.2} ex={20} tex={['0.04', 3]} />
    <Vol id="mrVBlando" b={14} s="#6A1020" so={0.45} lo={0.5} e={0.5} ex={24} />
    <G id="mrConcha" cx="38%" cy="30%" c={[[0, '#6E9BE0'], [0.45, '#2F5BA8'], [0.85, '#183C7C'], [1, '#0E2350']]} />
    <G id="mrNacar" cx="40%" cy="35%" c={[[0, '#FFFFFF'], [0.4, '#E6F0FF'], [0.75, '#C9D8F5'], [1, '#9BB0E0']]} />
    <G id="mrCarne" cx="40%" cy="35%" c={[[0, '#FFF4E8'], [0.6, '#F7D2B8'], [1, '#E3A27E']]} />
    <G id="mrHalo" cx="50%" cy="50%" r="50%" c={[[0, '#BFEFFF', 0.9], [0.4, '#6FC8FF', 0.45], [1, '#2E8BFF', 0]]} />
    <G id="mrLuzC" cx="50%" cy="50%" r="50%" c={[[0, '#FFE6A8', 0.75], [0.5, '#FFC870', 0.3], [1, '#FFB050', 0]]} />
    <G id="mrOroH" cx="50%" cy="50%" r="50%" c={[[0, '#FFF0A0', 0.9], [0.5, '#FFCC40', 0.4], [1, '#FFAA20', 0]]} />
    <G id="mrLiq" cx="40%" cy="30%" c={[[0, '#BDF0FF'], [0.5, '#3FA8FF'], [1, '#1A5ED8']]} />
    <G id="mrCoralG" cx="35%" cy="30%" c={[[0, '#FFD2B8'], [0.45, '#FF9A70'], [0.85, '#F0603C'], [1, '#C23E22']]} />
    <G id="mrCremaG" cx="35%" cy="28%" c={[[0, '#FFFBF2'], [0.5, '#F7E7CF'], [1, '#D9B58E']]} />
    <G id="mrGlobG" cx="35%" cy="30%" c={[[0, '#FF9A9A'], [0.5, '#E8333F'], [1, '#9C1022']]} />
    <G id="mrGlobP" cx="35%" cy="30%" c={[[0, '#FFF0EE'], [0.5, '#F3C4C0'], [1, '#C98F8C']]} />
    <G id="mrCorG" cx="35%" cy="28%" c={[[0, '#FF9B8E'], [0.45, '#E8414A'], [0.85, '#B01E30'], [1, '#7A0E1E']]} />
    <G id="mrOroG" cx="35%" cy="28%" c={[[0, '#FFFBD8'], [0.45, '#FFD84A'], [1, '#D9920E']]} />
    <G id="mrLadG" cx="35%" cy="28%" c={[[0, '#FFD9A0'], [0.5, '#FF9A3C'], [1, '#C8601A']]} />
    <G id="mrPielG" cx="38%" cy="30%" c={[[0, '#FFE2C8'], [0.55, '#F2B48C'], [1, '#D08A5E']]} />
    <G id="mrLimG" cx="50%" cy="50%" r="50%" c={[[0, '#FFFBD0'], [0.75, '#FBE36A'], [0.88, '#F7D23E'], [1, '#E0B010']]} />
    <G id="mrPanG" cx="45%" cy="40%" c={[[0, '#FBE2A8'], [0.7, '#EFC27A'], [1, '#D89A50']]} />
    <G id="mrVaporG" cx="50%" cy="50%" r="50%" c={[[0, '#FFFFFF', 0.7], [1, '#FFFFFF', 0]]} />
    <G id="mrRayos" cx="45%" cy="40%" c={[[0, '#C8F6FF', 0.4], [0.7, '#7FE3FF', 0.22], [1, '#4FC8F0', 0.12]]} />
    <linearGradient id="mrPlataG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1E4A78" /><stop offset="0.35" stopColor="#4F7FAE" /><stop offset="0.55" stopColor="#C9D8E4" /><stop offset="1" stopColor="#F4F8FB" /></linearGradient>
    <linearGradient id="mrVidrio" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#E8F8FF" stopOpacity="0.85" /><stop offset="0.5" stopColor="#BFE8FF" stopOpacity="0.5" /><stop offset="1" stopColor="#E8F8FF" stopOpacity="0.8" /></linearGradient>
    <linearGradient id="mrLaton" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#FFE9A8" /><stop offset="0.5" stopColor="#D9A441" /><stop offset="1" stopColor="#8A5A18" /></linearGradient>
    <linearGradient id="mrAcero" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#F4F8FA" /><stop offset="0.5" stopColor="#A9B8C2" /><stop offset="1" stopColor="#6A7A86" /></linearGradient>
    <linearGradient id="mrParedL" x1="0" y1="0" x2="0.25" y2="1"><stop offset="0" stopColor="#0A1E36" /><stop offset="0.45" stopColor="#164468" /><stop offset="1" stopColor="#2A7590" /></linearGradient>
    <linearGradient id="mrHieloG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#F4FCFF" /><stop offset="0.4" stopColor="#CDEBF7" /><stop offset="1" stopColor="#8FC2DC" /></linearGradient>
    <linearGradient id="mrSangreF" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2A0510" /><stop offset="0.5" stopColor="#7A1424" /><stop offset="1" stopColor="#2A0510" /></linearGradient>
    <linearGradient id="mrParedV" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#F7A9B0" /><stop offset="1" stopColor="#C2546A" /></linearGradient>
    <linearGradient id="mrNervioF" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#140C30" /><stop offset="0.5" stopColor="#35206A" /><stop offset="1" stopColor="#140C30" /></linearGradient>
    <linearGradient id="mrTabla" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#0D2442" /><stop offset="0.6" stopColor="#173E66" /><stop offset="1" stopColor="#0A1A30" /></linearGradient>
    <linearGradient id="mrFibra" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFB0A0" /><stop offset="0.4" stopColor="#E25A50" /><stop offset="1" stopColor="#8E2228" /></linearGradient>
    <radialGradient id="mrPechoG" cx="55%" cy="45%" r="75%"><stop offset="0" stopColor="#FFB070" /><stop offset="0.45" stopColor="#C2402E" /><stop offset="1" stopColor="#3A0A10" /></radialGradient>
    <linearGradient id="mrCielo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3A3A7A" /><stop offset="0.45" stopColor="#E86A6A" /><stop offset="0.8" stopColor="#FFB45A" /><stop offset="1" stopColor="#FFE08A" /></linearGradient>
    <linearGradient id="mrMar" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2A4E8A" /><stop offset="1" stopColor="#0E2448" /></linearGradient>
    <linearGradient id="mrParedR" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3A6E78" /><stop offset="1" stopColor="#1C3E48" /></linearGradient>
    <linearGradient id="mrCocinaN" x1="0" y1="0" x2="0.2" y2="1"><stop offset="0" stopColor="#0A1428" /><stop offset="0.6" stopColor="#1A2C4E" /><stop offset="1" stopColor="#223A5E" /></linearGradient>
    <linearGradient id="mrCocinaC" x1="0" y1="0" x2="0.2" y2="1"><stop offset="0" stopColor="#5A3A2A" /><stop offset="0.5" stopColor="#C2774A" /><stop offset="1" stopColor="#F2B878" /></linearGradient>
    <linearGradient id="mrMadera" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#F2D2A0" /><stop offset="0.5" stopColor="#DDAF74" /><stop offset="1" stopColor="#B67E48" /></linearGradient>
    <linearGradient id="mrVerdeF" x1="0" y1="0" x2="0.3" y2="1"><stop offset="0" stopColor="#0B3A28" /><stop offset="0.5" stopColor="#1E7A52" /><stop offset="1" stopColor="#2F9468" /></linearGradient>
    <linearGradient id="mrLuzFria" x1="1" y1="0" x2="0" y2="0"><stop offset="0" stopColor="#BFE6FF" stopOpacity="0.55" /><stop offset="1" stopColor="#BFE6FF" stopOpacity="0" /></linearGradient>
    <linearGradient id="mrRayo" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#FFF3C8" stopOpacity="0.32" /><stop offset="1" stopColor="#FFF3C8" stopOpacity="0" /></linearGradient>
  </defs>
);

// ═════════════════════ PIEZAS ═════════════════════
// Abelina, la almeja azul marino. abre 0→1 levanta la valva superior y deja ver el nácar y la carne
const VALVA_B = 'M-270 0 C-262 120 -130 200 0 200 C130 200 262 120 270 0 C180 -18 -180 -18 -270 0 Z';
const VALVA_A = 'M-270 0 C-262 -140 -130 -220 0 -220 C130 -220 262 -140 270 0 C180 18 -180 18 -270 0 Z';
const Almeja: React.FC<{t: number; x: number; y: number; s?: number; r?: number; abre?: number; boca?: Boca; mx?: number; my?: number; salto?: number; brillo?: number; sombra?: boolean; children?: React.ReactNode}> = ({t, x, y, s = 1, r = 0, abre = 0, boca = 'feliz', mx = 0, my = 0, salto = 0, brillo = 0, sombra = true, children}) => {
  const a = clamp(abre);
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {sombra ? <Sombra x={0} y={196} rx={270 - salto * 60} ry={44} o={1 - salto * 0.5} /> : null}
      <g transform={`translate(0 ${-salto * 90}) rotate(${r + Math.sin(t * 2.2) * 2})`}>
        {brillo > 0 ? <ellipse cx={0} cy={-80} rx={330} ry={300} fill="url(#mrHalo)" opacity={brillo} /> : null}
        <g transform={`translate(0 ${-a * 70}) scale(1 ${lerp(1, 0.7, a)})`}>
          <path d={VALVA_A} fill="url(#mrConcha)" filter="url(#mrVConcha)" />
          {[-60, -38, -18, 0, 18, 38, 60].map((g, i) => { const [ex, ey] = pol(250, g - 90); return <path key={i} d={`M0 -10 L${ex * 0.98} ${ey * 0.85}`} stroke="#8DB4F0" strokeWidth={6} opacity={0.35 * (1 - a)} strokeLinecap="round" />; })}
          {[0.5, 0.75].map((k, i) => <path key={`c${i}`} d={`M${-250 * k} ${-12} Q0 ${-230 * k} ${250 * k} -12`} stroke="#0A1A3C" strokeWidth={5} fill="none" opacity={0.3 * (1 - a)} />)}
          {a > 0 ? <path d={VALVA_A} transform="scale(0.9 0.86) translate(0 -6)" fill="url(#mrNacar)" opacity={a * 0.95} /> : null}
        </g>
        {a > 0 ? <g>
          <ellipse cx={0} cy={-14 * a} rx={252} ry={10 + 70 * a} fill="#0B1C38" />
          <ellipse cx={0} cy={-6 * a} rx={210} ry={8 + 48 * a} fill="url(#mrCarne)" />
          <path d={`M-150 ${-6 * a} Q0 ${-40 * a} 150 ${-6 * a}`} stroke="#FFF" strokeWidth={6} opacity={0.45} fill="none" strokeLinecap="round" />
        </g> : null}
        {children}
        <path d={VALVA_B} fill="url(#mrConcha)" filter="url(#mrVConcha)" />
        {[20, 45, 70, 90, 110, 135, 160].map((g, i) => { const [ex, ey] = pol(255, g); return <path key={i} d={`M0 -6 L${ex * 0.96} ${ey * 0.74}`} stroke="#8DB4F0" strokeWidth={6} opacity={0.32} strokeLinecap="round" />; })}
        {[0.45, 0.72].map((k, i) => <path key={`b${i}`} d={`M${-262 * k - 10} ${10} Q0 ${200 * k + 20} ${262 * k + 10} 10`} stroke="#0A1A3C" strokeWidth={5} fill="none" opacity={0.28} />)}
        <path d="M-240 12 C-180 4 180 4 240 12" stroke="#B8D4FF" strokeWidth={7} fill="none" opacity={0.6} strokeLinecap="round" />
        <Cara t={t} x={0} y={70} s={0.72} mx={mx} my={my} boca={boca} />
      </g>
    </g>
  );
};

// Frasquito de B12 con líquido azul luminoso
const Frasco: React.FC<{t: number; x: number; y: number; s?: number; r?: number; cara?: boolean; boca?: Boca; mx?: number; my?: number; luz?: number; etq?: string; o?: number}> = ({t, x, y, s = 1, r = 0, cara = true, boca = 'feliz', mx = 0, my = 0, luz = 0.6, etq = 'B12', o = 1}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} opacity={o}>
    {luz > 0 ? <circle r={140} fill="url(#mrHalo)" opacity={luz} /> : null}
    <rect x={-50} y={-74} width={100} height={156} rx={32} fill="url(#mrVidrio)" stroke="#DFF5FF" strokeWidth={4} />
    <rect x={-42} y={-30} width={84} height={104} rx={26} fill="url(#mrLiq)" />
    <rect x={-32} y={-108} width={64} height={40} rx={12} fill="url(#mrAcero)" filter="url(#mrVMetal)" />
    <rect x={-44} y={-70} width={88} height={40} rx={10} fill="#F6FBFF" stroke="#9ACBF0" strokeWidth={3} />
    <Txt x={0} y={-38} s={etq.length > 1 ? 32 : 36} c={AZ}>{etq}</Txt>
    <path d="M-36 -24 Q-40 20 -34 60" stroke="#fff" strokeWidth={8} opacity={0.55} fill="none" strokeLinecap="round" />
    {cara ? <Cara t={t + x * 0.01} x={0} y={14} s={0.24} mx={mx} my={my} boca={boca} /> : null}
  </g>
);

// Camarón coral enroscado
const Camaron: React.FC<{t: number; x: number; y: number; s?: number; r?: number; boca?: Boca; mx?: number; my?: number; esp?: boolean; children?: React.ReactNode}> = ({t, x, y, s = 1, r = 0, boca = 'feliz', mx = 0, my = 0, esp = false, children}) => {
  const ant = Math.sin(t * 3 + x) * 6;
  return (
    <g transform={`translate(${x} ${y}) rotate(${r + Math.sin(t * 2.6 + x) * 3}) scale(${esp ? -s : s} ${s})`}>
      {[0, 1].map((i) => <path key={i} d={`M88 -78 C140 ${-170 - i * 30 + ant} 200 ${-200 + i * 20} ${260 - i * 40} ${-150 - i * 50 + ant}`} stroke="#E0603C" strokeWidth={5} fill="none" strokeLinecap="round" />)}
      <g filter="url(#mrVCoral)">
        <path d={arco(112, 46, -45, 205)} fill="url(#mrCoralG)" />
        <ellipse cx={74} cy={-70} rx={62} ry={46} transform="rotate(-38 74 -70)" fill="url(#mrCoralG)" />
        <path d="M-96 -46 L-178 -96 L-150 -40 L-190 -10 L-110 -16 Z" fill="#FF8A60" />
      </g>
      {[0, 30, 60, 90, 120, 150, 180].map((g, i) => { const [a1, b1] = pol(110, g); const [a2, b2] = pol(50, g); return <path key={i} d={`M${a1} ${b1} L${a2} ${b2}`} stroke="#C2401E" strokeWidth={4} opacity={0.45} />; })}
      {[20, 50, 80, 110].map((g, i) => { const [a1, b1] = pol(46, g); return <path key={`p${i}`} d={`M${a1} ${b1} l${-8} ${-18}`} stroke="#E0603C" strokeWidth={5} strokeLinecap="round" />; })}
      <path d="M-70 -60 Q0 -112 70 -40" stroke="#FFE2D0" strokeWidth={7} fill="none" opacity={0.6} strokeLinecap="round" />
      <g transform={`scale(${esp ? -1 : 1} 1)`}><Cara t={t + 0.4} x={0} y={56} s={0.3} mx={esp ? -mx : mx} my={my} boca={boca} /></g>
      {children}
    </g>
  );
};

// Calamar crema con aletas y tentáculos
const Calamar: React.FC<{t: number; x: number; y: number; s?: number; r?: number; boca?: Boca; mx?: number; my?: number}> = ({t, x, y, s = 1, r = 0, boca = 'feliz', mx = 0, my = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${r + Math.sin(t * 2 + x) * 3}) scale(${s})`}>
    {Array.from({length: 8}, (_, i) => { const xx = -60 + i * 17; const w = Math.sin(t * 4 + i) * 18; return <path key={i} d={`M${xx} 50 C${xx + w} 100 ${xx - w} 150 ${xx + w * 0.6} ${190 + (i % 3) * 20}`} stroke={i % 2 ? '#E9C6A6' : '#F3DCC0'} strokeWidth={14 - (i % 2) * 3} fill="none" strokeLinecap="round" />; })}
    <g filter="url(#vBola)">
      <path d="M0 -190 C30 -170 46 -140 50 -110 L110 -60 L54 -40 C64 0 70 30 70 60 L-70 60 C-70 30 -64 0 -54 -40 L-110 -60 L-50 -110 C-46 -140 -30 -170 0 -190 Z" fill="url(#mrCremaG)" />
    </g>
    {Array.from({length: 9}, (_, i) => <circle key={i} cx={-40 + rnd(i, 5) * 80} cy={-150 + rnd(i, 6) * 120} r={4 + rnd(i, 7) * 6} fill="#E8957A" opacity={0.6} />)}
    <path d="M-30 -150 Q-44 -80 -40 -20" stroke="#fff" strokeWidth={8} opacity={0.5} fill="none" strokeLinecap="round" />
    <Cara t={t + 0.7} x={0} y={4} s={0.36} mx={mx} my={my} boca={boca} />
  </g>
);

// Sardina plateada (mira a la derecha). sombrero: gorro de detective
const Sardina: React.FC<{t: number; x: number; y: number; s?: number; r?: number; boca?: Boca; mx?: number; my?: number; esp?: boolean; sombrero?: boolean; aleta?: number}> = ({t, x, y, s = 1, r = 0, boca = 'feliz', mx = 0, my = 0, esp = false, sombrero = false, aleta = 0}) => {
  const cola = Math.sin(t * 6 + x) * 8;
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${esp ? -s : s} ${s})`}>
      <path d={`M-140 0 L-205 ${-48 + cola} L-185 0 L-205 ${48 + cola} Z`} fill="#6F94B8" />
      <g filter="url(#mrVPlata)">
        <path d="M-150 0 C-100 -58 60 -64 135 -12 C146 -2 146 6 135 14 C60 58 -100 52 -150 0 Z" fill="url(#mrPlataG)" />
      </g>
      {Array.from({length: 6}, (_, i) => <circle key={i} cx={-60 + i * 22} cy={-14} r={5} fill="#1E3A5A" opacity={0.55} />)}
      <path d="M-40 -46 L-10 -78 L20 -48" fill="#4F7FAE" />
      <path d="M80 -28 Q96 0 80 26" stroke="#1E4A78" strokeWidth={4} fill="none" opacity={0.6} />
      <path d="M-110 -10 Q0 -36 110 -14" stroke="#fff" strokeWidth={5} opacity={0.6} fill="none" strokeLinecap="round" />
      <path d={`M20 18 Q${40 + aleta * 20} ${44 + aleta * 30} ${0} ${40 + aleta * 10} Z`} fill="#9FB6C8" />
      <g transform={`scale(${esp ? -1 : 1} 1)`}><Cara t={t + 1.1} x={esp ? -42 : 42} y={-8} s={0.27} mx={esp ? -mx : mx} my={my} boca={boca} sep={70} /></g>
      {sombrero ? <g transform="translate(30 -58) rotate(-8)">
        <ellipse rx={72} ry={14} fill="#1A2C54" />
        <path d="M-44 0 C-44 -50 44 -50 44 0 Z" fill="#24406E" />
        <rect x={-44} y={-14} width={88} height={12} fill="#F7D23E" />
      </g> : null}
    </g>
  );
};

// Glóbulo rojo con carita: rojo 0→1 pasa de pálido a rojo vivo
const Glob: React.FC<{t: number; x: number; y: number; s?: number; r?: number; rojo?: number; boca?: Boca; mx?: number; my?: number; cara?: boolean}> = ({t, x, y, s = 1, r = 0, rojo = 1, boca = 'feliz', mx = 0, my = 0, cara = true}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <ellipse rx={74} ry={52} fill="url(#mrGlobP)" />
    <ellipse rx={74} ry={52} fill="url(#mrGlobG)" opacity={rojo} />
    <ellipse cx={0} cy={4} rx={40} ry={20} fill={rojo > 0.5 ? '#A81226' : '#C49A98'} opacity={0.55} />
    <path d="M-52 -22 Q-26 -44 12 -42" stroke="#fff" strokeWidth={7} opacity={0.55} fill="none" strokeLinecap="round" />
    {cara ? <Cara t={t + x * 0.003} x={0} y={-14} s={0.3} mx={mx} my={my} boca={boca} /> : null}
  </g>
);

// Corazón con arterias
const Corazon: React.FC<{t: number; x: number; y: number; s?: number; r?: number; boca?: Boca; mx?: number; my?: number; late?: number; brillo?: number}> = ({t, x, y, s = 1, r = 0, boca = 'feliz', mx = 0, my = 0, late = 0, brillo = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s * (1 + late * 0.07)} ${s * (1 - late * 0.03)})`}>
    {brillo > 0 ? <circle r={330} fill="url(#mrOroH)" opacity={brillo} /> : null}
    <path d="M-40 -110 C-50 -250 150 -270 160 -140" stroke="#C8354A" strokeWidth={62} fill="none" strokeLinecap="round" />
    <path d="M-40 -110 C-50 -250 150 -270 160 -140" stroke="#FF8A90" strokeWidth={14} fill="none" opacity={0.5} strokeLinecap="round" />
    <path d="M-110 -80 L-130 -230" stroke="#4A66B8" strokeWidth={46} strokeLinecap="round" />
    <path d="M40 -120 L60 -250" stroke="#D84A5A" strokeWidth={40} strokeLinecap="round" />
    <g filter="url(#mrVCor)">
      <path d="M0 -70 C-40 -170 -220 -150 -220 -20 C-220 100 -70 170 0 250 C70 170 220 100 220 -20 C220 -150 40 -170 0 -70 Z" fill="url(#mrCorG)" />
    </g>
    <path d="M-30 -60 C-10 40 40 120 30 220" stroke="#8A1426" strokeWidth={8} fill="none" opacity={0.5} />
    <path d="M-150 -90 C-190 -40 -180 20 -150 60" stroke="#fff" strokeWidth={12} fill="none" opacity={0.4} strokeLinecap="round" />
    <Cara t={t + 0.3} x={0} y={0} s={0.7} mx={mx} my={my} boca={boca} />
  </g>
);

const GOTA = 'M0 -62 C22 -30 44 -6 44 20 C44 46 24 62 0 62 C-24 62 -44 46 -44 20 C-44 -6 -22 -30 0 -62 Z';
const Gota: React.FC<{t: number; x: number; y: number; s?: number; r?: number; boca?: Boca; mx?: number; o?: number}> = ({t, x, y, s = 1, r = 0, boca = 'feliz', mx = 0, o = 1}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} opacity={o}>
    <path d={GOTA} fill="url(#mrOroG)" />
    <path d="M-20 -10 Q-28 14 -20 34" stroke="#fff" strokeWidth={7} opacity={0.6} fill="none" strokeLinecap="round" />
    <Cara t={t + x * 0.01} x={0} y={14} s={0.2} mx={mx} boca={boca} />
  </g>
);

// Ladrillito de proteína (aminoácido) con carita
const Ladrillo: React.FC<{t: number; x: number; y: number; s?: number; r?: number}> = ({t, x, y, s = 1, r = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <rect x={-40} y={-26} width={80} height={52} rx={12} fill="url(#mrLadG)" />
    {[-18, 18].map((xx) => <ellipse key={xx} cx={xx} cy={-27} rx={11} ry={5} fill="#FFC890" />)}
    <Cara t={t + x * 0.02} x={0} y={-6} s={0.16} boca="feliz" />
  </g>
);

// Balanza de platillos de latón. ang < 0 = baja el platillo izquierdo
const Balanza: React.FC<{x: number; y: number; s?: number; ang?: number; izq?: React.ReactNode; der?: React.ReactNode; alto?: number}> = ({x, y, s = 1, ang = 0, izq, der, alto = 520}) => {
  const [cx, cy] = pol(300, ang);
  const pans: [number, number][] = [[-cx, -cy + 210], [cx, cy + 210]];
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <Sombra x={0} y={alto + 10} rx={200} ry={30} />
      <g filter="url(#mrVMetal)">
        <path d={`M-150 ${alto} L150 ${alto} L110 ${alto - 50} L-110 ${alto - 50} Z`} fill="url(#mrLaton)" />
        <rect x={-18} y={0} width={36} height={alto - 40} fill="url(#mrLaton)" />
        <g transform={`rotate(${ang})`}><rect x={-320} y={-14} width={640} height={28} rx={14} fill="url(#mrLaton)" /></g>
        <circle r={34} fill="url(#mrLaton)" />
      </g>
      <circle r={12} fill="#6A4210" />
      <path d="M0 -34 L-14 -80 L14 -80 Z" fill="#D9A441" />
      {pans.map(([px, py], i) => (
        <g key={i}>
          <path d={`M${i ? cx : -cx} ${i ? cy : -cy} L${px - 140} ${py} M${i ? cx : -cx} ${i ? cy : -cy} L${px + 140} ${py}`} stroke="#B8862E" strokeWidth={5} />
          <g transform={`translate(${px} ${py})`}>
            {i ? der : izq}
            <path d="M-160 0 C-150 60 150 60 160 0 Z" fill="url(#mrLaton)" filter="url(#mrVMetal)" />
            <ellipse rx={160} ry={18} fill="#F2D48A" opacity={0.8} />
          </g>
        </g>
      ))}
    </g>
  );
};

// Persona de medio cuerpo (cabeza, cuello, torso y dos brazos unidos a los hombros). mano: 'baja' | 'cabeza'
const Persona: React.FC<{t: number; x: number; y: number; s?: number; r?: number; boca?: Boca; mx?: number; my?: number; mano?: 'baja' | 'cabeza'; ropa?: string; lengua?: boolean; sube?: number; luz?: string; luzO?: number}> = ({t, x, y, s = 1, r = 0, boca = 'feliz', mx = 0, my = 0, mano = 'baja', ropa = '#3C8A5E', lengua = false, sube = 0, luz, luzO = 0}) => {
  const resp = Math.sin(t * 1.6) * 3;
  const hD = {x: 122, y: 200}, codo = mano === 'cabeza' ? {x: 210, y: 80} : {x: 150, y: 320}, manoD = mano === 'cabeza' ? {x: 112, y: -50} : {x: 160, y: 430};
  return (
    <g transform={`translate(${x} ${y - sube * 18}) rotate(${r}) scale(${s})`}>
      <g filter="url(#mrVPiel)">
        <path d={`M-170 470 C-176 300 -150 200 -60 176 L60 176 C150 200 176 300 170 470 Z`} fill={ropa} />
        <rect x={-36} y={90} width={72} height={100} rx={20} fill="url(#mrPielG)" />
        <path d={`M-122 200 Q-160 320 -160 440`} stroke={ropa} strokeWidth={58} fill="none" strokeLinecap="round" />
        <path d={`M${hD.x} ${hD.y} Q${codo.x} ${codo.y} ${codo.x} ${codo.y}`} stroke={ropa} strokeWidth={58} fill="none" strokeLinecap="round" />
        <path d={`M${codo.x} ${codo.y} L${manoD.x} ${manoD.y}`} stroke="url(#mrPielG)" strokeWidth={46} fill="none" strokeLinecap="round" />
        <ellipse cx={-108} cy={6 + resp * 0.2} rx={22} ry={32} fill="url(#mrPielG)" />
        <ellipse cx={108} cy={6 + resp * 0.2} rx={22} ry={32} fill="url(#mrPielG)" />
        <circle cx={0} cy={resp * 0.3} r={112} fill="url(#mrPielG)" />
      </g>
      <path d={`M-114 ${-10 + resp * 0.3} C-130 -120 -40 -150 20 -140 C90 -136 136 -90 116 ${-10 + resp * 0.3} C100 -60 60 -84 0 -86 C-60 -84 -96 -60 -114 ${-10 + resp * 0.3} Z`} fill="#3A2418" />
      <path d="M-60 -116 Q0 -136 60 -112" stroke="#6A4430" strokeWidth={6} fill="none" opacity={0.6} />
      <circle cx={manoD.x} cy={manoD.y} r={30} fill="url(#mrPielG)" />
      <Cara t={t + 0.5} x={0} y={-6 + resp * 0.3} s={0.56} mx={mx} my={my} boca={boca} sep={74} />
      {lengua ? <path d={`M-12 ${36 + resp * 0.3} Q0 ${66 + resp * 0.3} 14 ${36 + resp * 0.3} Z`} fill="#E8606A" stroke={TI} strokeWidth={4} /> : null}
      <path d="M-60 186 Q0 230 60 186" stroke="#fff" strokeWidth={6} fill="none" opacity={0.3} />
      {luz && luzO > 0 ? <path d={`M-170 470 C-176 300 -150 200 -60 176 L60 176 C150 200 176 300 170 470 Z M0 -120 a112 112 0 1 0 0.1 0 Z`} fill={luz} opacity={luzO} /> : null}
    </g>
  );
};

// Silueta de torso en rayos X (de perfil, mira a la izquierda) con sus puntos
const Rayos: React.FC<{t: number; x: number; y: number; s?: number; luz?: number; pS?: number; pM?: number; pC?: number}> = ({t, x, y, s = 1, luz = 0, pS = 0, pM = 0, pC = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <g opacity={0.85}>
      <circle cx={0} cy={-380} r={120} fill="url(#mrRayos)" stroke="#A8F0FF" strokeWidth={6} />
      <path d="M-120 -380 L-150 -340 L-118 -330" fill="none" stroke="#A8F0FF" strokeWidth={6} strokeLinejoin="round" />
      <path d="M-40 -262 L-40 -220 M40 -262 L40 -220" stroke="#A8F0FF" strokeWidth={6} />
      <path d="M-150 -120 C-150 -190 -90 -220 0 -220 C100 -220 170 -190 170 -100 L190 560 L-170 560 C-180 300 -190 40 -150 -120 Z" fill="url(#mrRayos)" stroke="#A8F0FF" strokeWidth={6} />
      <path d="M60 -170 C80 -40 70 120 40 230 C20 290 -60 320 -170 330" stroke="#A8F0FF" strokeWidth={60} fill="none" opacity={0.25} strokeLinecap="round" />
      <path d="M60 -170 C80 -40 70 120 40 230 C20 290 -60 320 -170 330" stroke="#A8F0FF" strokeWidth={4} fill="none" opacity={0.7} strokeDasharray="10 8" />
      {Array.from({length: 7}, (_, i) => <path key={i} d={`M120 ${-130 + i * 50} Q0 ${-150 + i * 50} -120 ${-110 + i * 54}`} stroke="#CFF8FF" strokeWidth={8} fill="none" opacity={0.28} />)}
      {Array.from({length: 13}, (_, i) => <rect key={`v${i}`} x={110} y={-200 + i * 50} width={34} height={36} rx={8} fill="#CFF8FF" opacity={0.3} />)}
      <path d="M-20 -180 C-60 0 -40 200 -10 500" stroke="#FF6A7A" strokeWidth={6} fill="none" opacity={0.5 + pS * 0.5} />
      <path d="M128 -260 L128 520" stroke={LI} strokeWidth={5} fill="none" opacity={0.4 + pS * 0.5} strokeDasharray="14 10" strokeDashoffset={-t * 60} />
    </g>
    {luz > 0 ? <path d="M-150 -120 C-150 -190 -90 -220 0 -220 C100 -220 170 -190 170 -100 L190 560 L-170 560 C-180 300 -190 40 -150 -120 Z" fill="#E8FCFF" opacity={luz * 0.35} /> : null}
    {[[pS, -20, 200, '#4FB0FF'], [pM, 50, 120, CO], [pC, -40, -80, LI]].map(([p, px, py, col], i) => (Number(p) > 0 ? (
      <g key={i} transform={`translate(${px} ${py})`}>
        <circle r={90 * Number(p)} fill={String(col)} opacity={0.25} />
        <circle r={34 * back(Number(p))} fill={String(col)} stroke="#fff" strokeWidth={6} />
        {i === 2 ? <path d="M0 10 C-8 -6 -26 -4 -26 8 C-26 20 -8 28 0 36 C8 28 26 20 26 8 C26 -4 8 -6 0 10 Z" transform={`scale(${back(Number(p))}) translate(0 -18)`} fill="#fff" /> : null}
      </g>
    ) : null))}
  </g>
);

// Plato visto desde arriba
const Plato: React.FC<{x: number; y: number; s?: number; children?: React.ReactNode}> = ({x, y, s = 1, children}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <Sombra x={0} y={60} rx={300} ry={60} />
    <ellipse rx={290} ry={120} fill="#E8F0F4" filter="url(#vDuro)" />
    <ellipse rx={220} ry={86} fill="#FFFFFF" />
    <ellipse rx={220} ry={86} fill="none" stroke="#C9D8E0" strokeWidth={4} />
    <path d="M-250 -40 Q-140 -110 60 -112" stroke="#fff" strokeWidth={8} fill="none" opacity={0.8} strokeLinecap="round" />
    {children}
  </g>
);

// Mini almeja cocida abierta (para montones)
const AlmejaMini: React.FC<{x: number; y: number; s?: number; r?: number}> = ({x, y, s = 1, r = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <path d="M-60 0 C-58 -40 -30 -56 0 -56 C30 -56 58 -40 60 0 Z" fill="#2F5BA8" />
    <path d="M-50 -2 C-48 -32 -24 -44 0 -44 C24 -44 48 -32 50 -2 Z" fill="#DDE8FA" />
    <ellipse cx={0} cy={-6} rx={36} ry={14} fill="url(#mrCarne)" />
    <path d="M-60 0 C-58 30 -30 42 0 42 C30 42 58 30 60 0 Z" fill="url(#mrConcha)" />
    <path d="M-30 6 L-24 34 M0 8 L0 40 M30 6 L24 34" stroke="#8DB4F0" strokeWidth={4} opacity={0.5} />
  </g>
);

// Rodaja de limón
const Limon: React.FC<{x: number; y: number; s?: number; r?: number}> = ({x, y, s = 1, r = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <circle r={70} fill="url(#mrLimG)" filter="url(#vQueso)" />
    <circle r={56} fill="#FFF6B8" />
    {Array.from({length: 8}, (_, i) => <path key={i} d={`M0 0 L${pol(52, i * 45 + 6)[0]} ${pol(52, i * 45 + 6)[1]} A52 52 0 0 1 ${pol(52, i * 45 + 39)[0]} ${pol(52, i * 45 + 39)[1]} Z`} fill="#FBE36A" />)}
    <circle r={8} fill="#FFF6B8" />
  </g>
);

// Ramita de perejil
const Perejil: React.FC<{x: number; y: number; s?: number; r?: number}> = ({x, y, s = 1, r = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} filter="url(#vHoja)">
    <path d="M0 0 L0 -90" stroke="#2E7A3E" strokeWidth={6} />
    {[[-30, -80], [30, -84], [0, -110], [-36, -40], [34, -46]].map(([a, b], i) => <circle key={i} cx={a} cy={b} r={26} fill={i % 2 ? '#4C9A40' : AL} />)}
  </g>
);

// Chispa / destello de un golpe (k 0→1)
const Destello: React.FC<{x: number; y: number; k: number; s?: number; c?: string}> = ({x, y, k, s = 1, c = '#FFF7C8'}) => {
  if (k <= 0 || k >= 1) return null;
  return (
    <g transform={`translate(${x} ${y}) scale(${s * (0.4 + k)})`} opacity={1 - k}>
      {Array.from({length: 8}, (_, i) => { const [a, b] = pol(60, i * 45); const [a2, b2] = pol(120, i * 45); return <path key={i} d={`M${a} ${b} L${a2} ${b2}`} stroke={c} strokeWidth={12} strokeLinecap="round" />; })}
      <path d="M0 -50 L12 -12 L50 0 L12 12 L0 50 L-12 12 L-50 0 L-12 -12 Z" fill={c} />
    </g>
  );
};

// ═════════════════════ FONDOS ═════════════════════
// Hielo picado (mostrador de pescadería)
const Hielo: React.FC<{y0: number; t: number; n?: number}> = ({y0, t, n = 70}) => (
  <g>
    <rect x={-400} y={y0} width={1880} height={1200} fill="url(#mrHieloG)" />
    <path d={`M-400 ${y0} Q540 ${y0 - 40} 1480 ${y0} L1480 ${y0 + 30} L-400 ${y0 + 30} Z`} fill="#fff" opacity={0.7} />
    {Array.from({length: n}, (_, i) => {
      const cx = -100 + rnd(i, 21) * 1300, cy = y0 + 20 + rnd(i, 22) * 700, rr = 18 + rnd(i, 23) * 34;
      return <path key={i} d={`M${cx - rr} ${cy} L${cx - rr * 0.3} ${cy - rr * 0.8} L${cx + rr} ${cy - rr * 0.4} L${cx + rr * 0.6} ${cy + rr * 0.6} L${cx - rr * 0.5} ${cy + rr * 0.7} Z`} fill={i % 3 ? '#FFFFFF' : '#B8DDEE'} opacity={0.55 + rnd(i, 24) * 0.35} />;
    })}
    {Array.from({length: 8}, (_, i) => { const q = (t * 0.7 + i / 8) % 1; return <circle key={`b${i}`} cx={rnd(i, 25) * 1080} cy={y0 + 60 + rnd(i, 26) * 400} r={5 + 8 * Math.sin(q * PI)} fill="#fff" opacity={0.6 * Math.sin(q * PI)} />; })}
  </g>
);

// La lonja: pared de azulejos azul petróleo, lámparas cálidas, rayo de luz, pizarra
const Lonja: React.FC<{t: number; hielo?: number; pizarra?: React.ReactNode; px?: number; py?: number}> = ({t, hielo = 1180, pizarra, px = 250, py = 700}) => (
  <g>
    <rect x={-400} y={-400} width={1880} height={2800} fill="url(#mrParedL)" />
    {Array.from({length: 9}, (_, f) => Array.from({length: 9}, (_, c) => <rect key={`${f}-${c}`} x={-200 + c * 170 + (f % 2) * 40} y={440 + f * 96} width={160} height={86} rx={10} fill="#BFE6F2" opacity={0.06 + rnd(f * 9 + c, 3) * 0.05} />))}
    <path d="M-300 -100 L420 -100 L1300 1500 L300 1500 Z" fill="url(#mrRayo)" />
    {Array.from({length: 12}, (_, i) => <circle key={i} cx={rnd(i, 41) * 900 + Math.sin(t * 0.6 + i) * 20} cy={500 + ((rnd(i, 42) * 700 - t * 20) % 700 + 700) % 700} r={3 + rnd(i, 43) * 4} fill="#FFF3C8" opacity={0.35} />)}
    {[200, 860].map((lx, i) => (
      <g key={i} transform={`rotate(${Math.sin(t * 0.8 + i) * 1.5} ${lx} 0)`}>
        <path d={`M${lx} 0 L${lx} 250`} stroke="#0A1A2C" strokeWidth={5} />
        <path d={`M${lx - 90} 330 C${lx - 80} 260 ${lx + 80} 260 ${lx + 90} 330 Z`} fill="#1F5A4A" />
        <ellipse cx={lx} cy={330} rx={90} ry={16} fill="#FFE6A0" />
        <ellipse cx={lx} cy={380} rx={260} ry={200} fill="url(#mrLuzC)" opacity={0.5} />
      </g>
    ))}
    {pizarra ? <g transform={`translate(${px} ${py}) rotate(-4)`}>
      <rect x={-170} y={-120} width={340} height={240} rx={16} fill="#8A5A30" filter="url(#vDuro)" />
      <rect x={-150} y={-100} width={300} height={200} rx={8} fill="#1E2A28" />
      {pizarra}
    </g> : null}
    <rect x={-400} y={hielo - 40} width={1880} height={50} fill="url(#mrAcero)" opacity={0.9} />
    <Hielo y0={hielo} t={t} />
  </g>
);

// Dentro de un vaso sanguíneo: paredes arriba y abajo, corriente con glóbulos lejanos
const Vaso: React.FC<{t: number; y1?: number; y2?: number; vel?: number}> = ({t, y1 = 520, y2 = 1560, vel = 120}) => (
  <g>
    <rect x={-400} y={-400} width={1880} height={2800} fill="url(#mrSangreF)" />
    <path d={`M-400 ${y1} ${Array.from({length: 12}, (_, i) => `Q${-260 + i * 180} ${y1 + 40 + Math.sin(t + i) * 8} ${-170 + i * 180} ${y1}`).join(' ')} L1480 -400 L-400 -400 Z`} fill="url(#mrParedV)" opacity={0.85} />
    <path d={`M-400 ${y2} ${Array.from({length: 12}, (_, i) => `Q${-260 + i * 180} ${y2 - 40 + Math.sin(t * 1.2 + i) * 8} ${-170 + i * 180} ${y2}`).join(' ')} L1480 2400 L-400 2400 Z`} fill="url(#mrParedV)" opacity={0.85} />
    {Array.from({length: 14}, (_, i) => <ellipse key={i} cx={-200 + rnd(i, 51) * 1500} cy={y1 + 40 + rnd(i, 52) * 30} rx={30} ry={14} fill="#FFD0D6" opacity={0.25} />)}
    <g filter="url(#b8)">
      {Array.from({length: 10}, (_, i) => { const xx = ((rnd(i, 53) * 1600 + t * vel) % 1600) - 260; return <ellipse key={i} cx={xx} cy={y1 + 120 + rnd(i, 54) * (y2 - y1 - 240)} rx={46} ry={30} fill="#C8283C" opacity={0.45} />; })}
    </g>
    {Array.from({length: 10}, (_, i) => { const xx = ((rnd(i, 55) * 1500 + t * vel * 1.8) % 1500) - 200; return <path key={`f${i}`} d={`M${xx} ${y1 + 100 + rnd(i, 56) * (y2 - y1 - 200)} h${60 + rnd(i, 57) * 80}`} stroke="#FF8A9A" strokeWidth={5} strokeLinecap="round" opacity={0.3} />; })}
  </g>
);

// Interior del pecho: costillas lejanas y luz cálida
const Pecho: React.FC<{t: number; calma?: number}> = ({t, calma = 0}) => (
  <g>
    <rect x={-400} y={-400} width={1880} height={2800} fill="url(#mrPechoG)" />
    {calma > 0 ? <rect x={-400} y={-400} width={1880} height={2800} fill="#FFB050" opacity={calma * 0.18} /> : null}
    <g filter="url(#b8)" opacity={0.35}>
      {Array.from({length: 7}, (_, i) => <path key={i} d={`M-100 ${520 + i * 160} C200 ${440 + i * 160} 880 ${440 + i * 160} 1180 ${520 + i * 160}`} stroke="#FFE0C8" strokeWidth={40} fill="none" />)}
    </g>
    <rect x={500} y={420} width={80} height={1300} rx={30} fill="#FFE0C8" opacity={0.08} />
    {Array.from({length: 14}, (_, i) => <circle key={i} cx={rnd(i, 61) * 1080 + Math.sin(t + i) * 15} cy={520 + ((rnd(i, 62) * 1100 - t * 30) % 1100 + 1100) % 1100} r={4 + rnd(i, 63) * 8} fill="#FFE6C0" opacity={0.25} />)}
  </g>
);

// Cocina de casa, de noche (calida=0) o con luz cálida (calida=1): ventana, azulejos, reloj, encimera
const Cocina: React.FC<{t: number; calida: number; hora?: number; reloj?: [number, number, number]}> = ({t, calida, hora = 9, reloj = [760, 640, 1]}) => {
  const ah = (hora % 12) * 30 - 90, am = ((hora % 1) * 360) - 90;
  return (
    <g>
      <rect x={-400} y={-400} width={1880} height={2800} fill="url(#mrCocinaN)" />
      <rect x={-400} y={-400} width={1880} height={2800} fill="url(#mrCocinaC)" opacity={calida} />
      {Array.from({length: 7}, (_, f) => Array.from({length: 9}, (_, c) => <rect key={`${f}-${c}`} x={-120 + c * 150} y={820 + f * 90} width={144} height={84} rx={6} fill="#fff" opacity={0.05 + 0.04 * calida} />))}
      <g transform="translate(250 640)">
        <rect x={-170} y={-200} width={340} height={380} rx={14} fill="#3A2A1C" />
        <rect x={-150} y={-180} width={300} height={340} fill={calida > 0.5 ? '#2A3E6A' : '#0A1430'} />
        <circle cx={70} cy={-90} r={36} fill="#F4F0D8" opacity={0.9} />
        {Array.from({length: 7}, (_, i) => <circle key={i} cx={-120 + rnd(i, 71) * 240} cy={-160 + rnd(i, 72) * 200} r={3} fill="#fff" opacity={0.4 + 0.4 * Math.sin(t * 2 + i)} />)}
        <rect x={-6} y={-180} width={12} height={340} fill="#3A2A1C" />
        <rect x={-150} y={-12} width={300} height={12} fill="#3A2A1C" />
        <path d={`M-160 -190 Q${-120 + Math.sin(t) * 10} 0 -150 170 L-110 170 Q${-90 + Math.sin(t) * 8} 0 -120 -190 Z`} fill="#C85A3A" opacity={0.8} />
      </g>
      <g transform={`translate(${reloj[0]} ${reloj[1]}) scale(${reloj[2]})`}>
        <circle r={92} fill="#F4EEDD" filter="url(#vDuro)" />
        <circle r={78} fill="#FFFDF4" />
        {Array.from({length: 12}, (_, i) => { const [a, b] = pol(66, i * 30); return <circle key={i} cx={a} cy={b} r={i % 3 ? 4 : 7} fill={TI} />; })}
        <path d={`M0 0 L${pol(40, ah)[0]} ${pol(40, ah)[1]}`} stroke={TI} strokeWidth={10} strokeLinecap="round" />
        <path d={`M0 0 L${pol(60, am)[0]} ${pol(60, am)[1]}`} stroke={TI} strokeWidth={6} strokeLinecap="round" />
        <circle r={8} fill={CO} />
      </g>
      {calida > 0 ? <g opacity={calida}>
        <path d="M540 0 L540 170" stroke="#2A1A10" strokeWidth={5} />
        <path d="M440 240 C450 170 630 170 640 240 Z" fill="#E8A040" />
        <ellipse cx={540} cy={560} rx={520} ry={420} fill="url(#mrLuzC)" opacity={0.6} />
      </g> : null}
      {Array.from({length: 10}, (_, i) => <circle key={`m${i}`} cx={rnd(i, 73) * 1080 + Math.sin(t * 0.5 + i) * 18} cy={500 + ((rnd(i, 74) * 900 - t * 16) % 900 + 900) % 900} r={3 + rnd(i, 75) * 3} fill={calida > 0.5 ? '#FFE6B0' : '#9FC8FF'} opacity={0.3} />)}
    </g>
  );
};

// Encimera de madera vista desde arriba con luz de mañana
const Encimera: React.FC<{t: number}> = ({t}) => (
  <g>
    <rect x={-400} y={-400} width={1880} height={2800} fill="url(#mrMadera)" />
    <rect x={-400} y={-400} width={1880} height={2800} fill="#fff" filter="url(#madera)" opacity={0.55} />
    {Array.from({length: 6}, (_, i) => <path key={i} d={`M-400 ${300 + i * 300} L1480 ${260 + i * 300}`} stroke="#8A5A30" strokeWidth={4} opacity={0.35} />)}
    <path d="M-300 200 L700 -200 L1500 900 L300 1500 Z" fill="#FFF6D8" opacity={0.18} />
    {Array.from({length: 10}, (_, i) => <circle key={i} cx={rnd(i, 81) * 1080 + Math.sin(t * 0.7 + i) * 20} cy={500 + ((rnd(i, 82) * 1000 - t * 18) % 1000 + 1000) % 1000} r={3 + rnd(i, 83) * 4} fill="#FFF8E0" opacity={0.4} />)}
    <path d={`M760 -400 Q${820 + Math.sin(t) * 20} 600 760 2400 L1480 2400 L1480 -400 Z`} fill="#3A2A1A" opacity={0.1} />
  </g>
);

// ═════════════════════ ESCENAS ═════════════════════
const Base: React.FC<{children: React.ReactNode}> = ({children}) => <g><LuzDefs /><MrDefs />{children}<Vin /></g>;

// e0 · «¿Una almeja con más vitamina B12 que todo tu día?»
const EscGancho: React.FC<E> = ({t, d, c}) => {
  const tA = c('almeja'), tB = c('B12'), tTodo = c('todo'), tDia = c('día');
  if (t < tB) {
    const abre = back(prog(t, 0, 0.2));
    const fr = back(prog(t, 0.06, 0.4));
    const z = lerp(1, 1.08, ease(prog(t, 0, tB)));
    const sj = salta(t, tA, 0.42);
    const mira = t > 0.2 ? -0.6 : 0;
    return (
      <Base>
        <Cam z={z} fx={520} fy={1010}>
          <Lonja t={t} hielo={1220} px={830} py={640} pizarra={<><Txt x={0} y={30} s={92} c="#F4F4EA" w={700}>B12?</Txt><path d="M-110 64 Q0 84 110 58" stroke="#F4F4EA" strokeWidth={5} fill="none" opacity={0.7} /></>} />
          <Calamar t={t} x={170} y={1130} s={0.58} r={-8} boca="o" mx={1} my={-0.6} />
          <Balanza x={890} y={900} s={0.4} ang={Math.sin(t * 3) * 3} izq={<Frasco t={t} x={0} y={-60} s={0.5} cara={false} luz={0} />} der={<Limon x={0} y={-30} s={0.8} />} />
          <Almeja t={t} x={520} y={1190} s={1} abre={abre} salto={sj} boca={t < tA ? 'o' : 'risa'} my={-0.7} brillo={0.5 * fr}>
            <Frasco t={t} x={0} y={lerp(-10, -330, fr)} s={lerp(0.6, 1.3, fr)} r={Math.sin(t * 4) * 5} luz={0.9} boca="feliz" my={0.3} />
          </Almeja>
          <Destello x={520} y={880} k={prog(t, 0.12, 0.6)} s={1.4} c="#BFEFFF" />
          <Camaron t={t} x={170} y={1450} s={0.78} r={-10} boca="o" mx={1} my={mira} />
          <Camaron t={t} x={380} y={1600} s={0.6} r={20} boca="feliz" mx={0.8} my={-1} />
          <Sardina t={t} x={830} y={1480} s={0.85} esp r={-6} boca="o" mx={-1} my={-0.8} />
          <Limon x={60} y={1290} s={0.9} r={20} />
          <Limon x={1000} y={1580} s={1.1} r={-10} />
          <Perejil x={970} y={1360} s={0.9} r={14} />
        </Cam>
      </Base>
    );
  }
  const u = t - tB;
  const ang = t < tTodo ? Math.sin(u * 7) * 2 : lerp(0, -15, back(prog(t, tTodo, tTodo + 0.3)));
  const [cx, cy] = pol(300, ang);
  const zf = easeIn(prog(t, d - 0.32, d));
  const fx = lerp(540, 540 - cx, zf), fy = lerp(930, 720 - cy - 190, zf);
  const tiembla = t > tTodo ? 'o' : 'feliz';
  return (
    <Base>
      <Cam z={lerp(1.02, 1.5, zf) + 0.04 * ease(prog(t, tB, d))} fx={fx} fy={fy}>
        <Lonja t={t} hielo={1250} />
        <Balanza x={540} y={720} s={1} ang={ang}
          izq={<g>
            <Almeja t={t} x={0} y={-100} s={0.52} abre={1} boca={t > tTodo ? 'risa' : 'feliz'} salto={salta(t, tTodo, 0.4) * 0.5} sombra={false} my={-0.6}>
              <Frasco t={t} x={0} y={-330} s={1.3} luz={0.9} boca="risa" my={0.2} />
            </Almeja>
          </g>}
          der={<g transform={`translate(0 ${-110 - salta(t, tTodo, 0.5) * 60}) rotate(${t > tTodo ? 8 : 0})`}>
            <rect x={-95} y={-110} width={190} height={210} rx={16} fill="#FFFDF4" filter="url(#vDuro)" />
            <rect x={-95} y={-110} width={190} height={60} rx={16} fill={CO} />
            {[-50, 0, 50].map((xx) => <circle key={xx} cx={xx} cy={-110} r={9} fill="#6A7A86" />)}
            <Txt x={0} y={30} s={84} c={AZ}>1</Txt>
            <Txt x={0} y={82} s={42} c={AZ}>DÍA</Txt>
          </g>} />
        <Destello x={540 - cx} y={720 - cy - 120} k={prog(t, tTodo, tTodo + 0.45)} s={1.2} />
        <Camaron t={t} x={170} y={1420} s={0.85} r={-6} boca={tiembla} mx={1} my={-1} />
        <Calamar t={t} x={860} y={1330} s={0.62} r={6} boca={tiembla} mx={-1} my={-1} />
        <Sardina t={t} x={560} y={1470} s={0.8} r={-4} boca="feliz" mx={0.4} my={-1} />
        <Limon x={360} y={1360} s={0.8} r={30} />
        <Perejil x={980} y={1250} s={0.8} r={-10} />
        <Limon x={60} y={1600} s={1} />
      </Cam>
    </Base>
  );
};

// e1 · «Te enseño qué hace cada bocado dentro de ti.»
const EscBocado: React.FC<E> = ({t, d, c}) => {
  const tCada = c('cada'), tBoc = c('bocado'), tDen = c('dentro');
  const ent = easeOut(prog(t, 0, 0.25));
  const sube = ease(prog(t, tBoc - 0.25, tDen - 0.05));
  const P0 = {x: 400, y: 1390}, P1 = {x: 600, y: 760};
  const fx0 = lerp(P0.x, P1.x, sube), fy0 = lerp(P0.y, P1.y, sube) - Math.sin(sube * PI) * 160;
  const comido = t > tDen - 0.05;
  const z = lerp(1, 1.2, ease(prog(t, tDen, d)));
  const bajar = prog(t, tDen, tDen + 0.5);
  return (
    <Base>
      <Cam z={z} fx={lerp(540, 700, ease(prog(t, tDen, d)))} fy={lerp(1000, 1060, ease(prog(t, tDen, d)))}>
        <Lonja t={t} hielo={1320} />
        <rect x={-400} y={-400} width={1880} height={2800} fill="#06142A" opacity={0.45} />
        <g opacity={ent} transform={`translate(${(1 - ent) * 200} 0)`}>
          <Rayos t={t} x={720} y={1080} s={0.9} luz={golpe(t, tDen, 0.6)} pS={back(prog(t, tDen, tDen + 0.25))} pM={back(prog(t, tDen + 0.12, tDen + 0.37))} pC={back(prog(t, tDen + 0.24, tDen + 0.5))} />
        </g>
        {[0, 1, 2].map((i) => { const k = prog(t, tCada - 0.2 + i * 0.08, tCada + 0.3 + i * 0.08); return k > 0 ? <path key={i} d={`M${300 + i * 90} 1320 C${320 + i * 60} ${1000 - i * 40} ${560 + i * 30} ${960 - i * 60} ${700 + i * 20} ${1250 - i * 180}`} stroke="#6FC8FF" strokeWidth={10} fill="none" strokeDasharray="24 18" strokeDashoffset={-t * 120} opacity={0.75 * k} strokeLinecap="round" pathLength={1000} /> : null; })}
        {comido && bajar < 1 ? <circle cx={lerp(640, 690, bajar)} cy={lerp(780, 1000, bajar)} r={24} fill="#FFB08A" opacity={1 - bajar} /> : null}
        <Plato x={330} y={1440} s={0.95}>
          <AlmejaMini x={-140} y={10} s={0.9} r={-10} />
          <AlmejaMini x={-60} y={40} s={0.8} r={8} />
          <Almeja t={t} x={130} y={-10} s={0.26} abre={0.6} boca="risa" mx={0.5} my={-1} sombra={false} />
          {[0, 1].map((i) => <ellipse key={i} cx={-10 + i * 60} cy={-40 + i * 10} rx={34} ry={20} fill="none" stroke="#F3DCC0" strokeWidth={14} />)}
          {!comido && sube <= 0 ? <Camaron t={t} x={60} y={30} s={0.34} r={10} boca="feliz" /> : null}
        </Plato>
        <Limon x={720} y={1520} s={0.9} r={-20} />
        <g transform="translate(110 1260) rotate(-12)">
          <rect x={-90} y={-60} width={180} height={120} rx={10} fill="#E8F0FA" />
          {[-60, -20, 20, 60].map((xx) => <rect key={xx} x={xx - 10} y={-60} width={20} height={120} fill="#4F7FC8" opacity={0.35} />)}
          {[-30, 10].map((yy) => <rect key={yy} x={-90} y={yy} width={180} height={20} fill="#4F7FC8" opacity={0.35} />)}
        </g>
        {!comido ? <g transform={`translate(${fx0} ${fy0}) rotate(${lerp(-30, -60, sube)})`}>
          <rect x={-8} y={0} width={16} height={240} rx={8} fill="url(#mrAcero)" />
          <path d="M-36 -70 L-36 0 Q0 30 36 0 L36 -70 M-12 -70 L-12 -4 M12 -70 L12 -4" stroke="#C9D4DA" strokeWidth={9} fill="none" strokeLinecap="round" />
          {sube > 0 ? <Camaron t={t} x={0} y={-90} s={0.34} r={60} boca="o" mx={0.4} my={-0.4} /> : null}
        </g> : null}
        <Destello x={620} y={760} k={prog(t, tDen - 0.05, tDen + 0.4)} s={0.8} />
      </Cam>
    </Base>
  );
};

// e2 · «Una ración de almejas: siete veces la B12 que necesitas al día.»
const DIAS = ['L', 'M', 'X', 'J', 'V', 'S', 'D'];
const POS7 = [[-120, -76], [-40, -76], [40, -76], [120, -76], [-80, -176], [0, -176], [80, -176]];
const EscBalanza: React.FC<E> = ({t, d, c}) => {
  const tR = c('ración'), tS = c('siete'), tB = c('B12'), tAl = c('al'), tDia = c('día');
  const monton = back(prog(t, tR - 0.25, tR + 0.05));
  const llegan = DIAS.map((_, i) => back(prog(t, tS + i * 0.13, tS + 0.22 + i * 0.13)));
  const n = DIAS.reduce((a, _, i) => a + ease(prog(t, tS + i * 0.13, tS + 0.22 + i * 0.13)), 0);
  const ang = t < tS ? lerp(0, -16, back(prog(t, tR, tR + 0.3))) : lerp(-16, 0, n / 7) + golpe(t, tS + 0.95, 0.4) * 2;
  const sale = ease(prog(t, tDia - 0.1, tDia + 0.25));
  const pila = (
    <g transform={`translate(0 ${-(1 - monton) * 400})`} opacity={clamp(monton * 2)}>
      {[[-90, -20], [-20, -26], [60, -18], [110, -24], [-50, -60], [30, -66], [-110, -50]].map(([a, b], i) => <AlmejaMini key={i} x={a} y={b} s={0.85} r={(i - 3) * 8} />)}
      <Almeja t={t} x={0} y={-140} s={0.28} abre={0.5} boca={t > tS ? 'o' : 'risa'} salto={salta(t, tR + 0.05, 0.4)} sombra={false} mx={t > tS ? 1 : 0} my={-0.5} />
    </g>
  );
  const frascos = (
    <g>
      {DIAS.map((l, i) => {
        if (llegan[i] <= 0) return null;
        const fuera = i === 0 ? sale : 0;
        const [a, b] = POS7[i];
        return <Frasco key={l} t={t} x={lerp(a, -60, fuera)} y={b - (1 - llegan[i]) * 300 + fuera * 60} s={0.52 * (1 + fuera * 0.4)} etq={l} luz={0.35 + fuera * 0.4} boca={t > tDia ? 'risa' : 'feliz'} mx={-0.5} />;
      })}
    </g>
  );
  const b = t >= tS;
  return (
    <Base>
      <Cam z={b ? lerp(1.08, 1.14, prog(t, tS, d)) : lerp(1, 1.05, prog(t, 0, tS))} fx={b ? 600 : 540} fy={b ? 960 : 1000}>
        <Lonja t={t} hielo={1330} px={b ? 860 : 220} py={b ? 600 : 590} pizarra={<Txt x={0} y={30} s={b ? 64 : 84} c="#F4F4EA" w={700}>{b ? '×7' : '85 g'}</Txt>} />
        <Balanza x={540} y={760} s={1.08} ang={ang} izq={pila} der={frascos} />
        <Destello x={540 - 300 * 1.08} y={1000} k={prog(t, tR, tR + 0.45)} s={1.2} />
        {b ? <g transform={`translate(${lerp(-300, 290, easeOut(prog(t, tS, tS + 0.3)))} 1370) rotate(-3)`}>
          <rect x={-230} y={-150} width={460} height={300} rx={18} fill="#8A5A30" filter="url(#vDuro)" />
          <rect x={-206} y={-126} width={412} height={252} rx={10} fill="#1E2A28" />
          <g opacity={prog(t, tB - 0.2, tB + 0.1)}>
            <Txt x={0} y={-20} s={88} c={LI} w={800}>17 mcg</Txt>
            <path d="M-170 10 L170 10" stroke="#F4F4EA" strokeWidth={4} opacity={0.6} />
          </g>
          <g opacity={prog(t, tAl - 0.4, tAl)}><Txt x={0} y={86} s={58} c="#F4F4EA" w={700}>2,4 al día</Txt></g>
        </g> : null}
        {!b ? <Camaron t={t} x={200} y={1470} s={0.85} boca={t > tR ? 'o' : 'feliz'} mx={0.8} my={-1} /> : null}
        {!b ? <Sardina t={t} x={760} y={1480} s={0.9} esp boca={t > tR ? 'o' : 'feliz'} mx={-0.6} my={-1} /> : <Calamar t={t} x={800} y={1430} s={0.6} boca="risa" mx={-1} my={-1} />}
        <Limon x={b ? 990 : 980} y={1600} s={1} r={10} />
        {sale > 0 ? <Rot x={720} y={1160} ax={540 + 300 * 1.08 - 70} ay={970} k={prog(t, tDia, tDia + 0.25)}>1 día</Rot> : null}
      </Cam>
      <Fuente x={540} y={1540} texto="NIH (EE. UU.)" k={prog(t, tB, tB + 0.3)} />
    </Base>
  );
};

// e3 · «¿Para qué quiere tu cuerpo tanta B12?»
const EscPregunta: React.FC<E> = ({t, d, c}) => {
  const tQ = c('qué'), tCu = c('cuerpo'), tTa = c('tanta');
  const tres = back(prog(t, tTa, tTa + 0.28));
  const lanza = easeIn(prog(t, d - 0.3, d));
  const mira = t > tQ ? 1 : 0;
  return (
    <Base>
      <Cam z={lerp(1.04, 1.12, ease(prog(t, 0, d)))} fx={lerp(560, 500, prog(t, 0, d))} fy={1000}>
        <Vaso t={t} />
        <g opacity={0.5 + 0.5 * golpe(t, tCu, 0.3) * 0}>
          <path d={`M-200 1480 C200 1380 600 1520 1300 1360`} stroke="#C8A030" strokeWidth={26} fill="none" opacity={0.6} />
          <path d={`M-200 1480 C200 1380 600 1520 1300 1360`} stroke="#FFE58A" strokeWidth={8} fill="none" opacity={0.3} strokeDasharray="30 60" />
        </g>
        {[[190, 860, 1], [250, 1130, 0.9], [130, 1360, 0.8], [880, 700, 0.7]].map(([x, y, s], i) => (
          <Glob key={i} t={t} x={x + lanza * 80} y={y} s={s * 1.5} rojo={0} r={Math.sin(t * 2 + i) * 6} boca={t > tTa ? 'o' : 'triste'} mx={i === 3 ? -mira : mira} my={0.1} />
        ))}
        {[-1, 0, 1].map((k) => {
          if (k !== 0 && tres <= 0) return null;
          const xx = 560 + k * 220 * tres - lanza * 380, yy = 1000 + Math.abs(k) * 120 * tres + Math.sin(t * 3 + k) * 12;
          return <Frasco key={k} t={t} x={xx} y={yy} s={k === 0 ? 1.4 : 1.1 * tres} r={k * 10 + Math.sin(t * 4 + k) * 6} luz={0.8} boca={t > tTa ? 'risa' : 'feliz'} mx={-1} />;
        })}
        {Array.from({length: 12}, (_, i) => {
          const q = clamp(prog(t, tQ - 0.1 + i * 0.03, tQ + 0.2 + i * 0.03));
          const [px, py] = i < 10 ? pol(80, 180 + i * 30) : i === 10 ? [0, 120] : [0, 200];
          return q > 0 ? <circle key={i} cx={560 + px + Math.sin(t * 3 + i) * 3} cy={640 + py} r={(i === 11 ? 24 : 16) * back(q)} fill="#FFD0DA" stroke="#fff" strokeWidth={3} opacity={0.8} /> : null;
        })}
        <Destello x={560} y={1000} k={prog(t, tTa, tTa + 0.4)} s={1.3} c="#BFEFFF" />
      </Cam>
    </Base>
  );
};

// e4 · «Ayuda a fabricar tus glóbulos rojos y a cuidar tus nervios.»
const EscFabrica: React.FC<E> = ({t, d, c}) => {
  const tFab = c('fabricar'), tGlo = c('glóbulos'), tRoj = c('rojos'), tCui = c('cuidar'), tNer = c('nervios');
  if (t < tCui - 0.06) {
    const rojo = ease(prog(t, tGlo, tRoj));
    const llega = ease(prog(t, 0, tGlo));
    return (
      <Base>
        <Cam z={lerp(1, 1.08, prog(t, 0, tCui))} fx={560} fy={1010}>
          <Vaso t={t} y1={540} y2={1540} />
          {[[200, 700, 0.8], [880, 1380, 0.9], [160, 1350, 0.7]].map(([x, y, s], i) => <Glob key={i} t={t} x={x} y={y} s={s * 1.4} rojo={0.1} boca="triste" r={i * 20} mx={0.6} />)}
          <Glob t={t} x={600} y={1040} s={2.5} rojo={rojo} boca={t > tRoj ? 'risa' : t > tGlo ? 'o' : 'triste'} mx={-0.8} my={0} r={Math.sin(t * 2) * 3} />
          <Frasco t={t} x={lerp(-120, 300, llega) - golpe(t, tGlo, 0.3) * 30} y={1000 + Math.sin(t * 5) * 10} s={1.2} r={lerp(-30, 20, llega)} luz={0.9} boca="feliz" mx={1} />
          {[0, 1, 2].map((i) => { const k = prog(t, tRoj + i * 0.12, tRoj + 0.9 + i * 0.12); return k > 0 ? <Glob key={`n${i}`} t={t} x={760 + k * 420} y={760 + i * 140} s={1.1 * back(clamp(k * 3))} rojo={1} boca="risa" mx={1} /> : null; })}
          <Destello x={600} y={1040} k={prog(t, tRoj, tRoj + 0.5)} s={2} />
          <Rot x={700} y={620} ax={640} ay={900} k={prog(t, tRoj, tRoj + 0.25)}>glóbulo rojo</Rot>
        </Cam>
      </Base>
    );
  }
  const env = ease(prog(t, tCui - 0.05, tCui + 0.4));
  const chis = prog(t, tNer - 0.1, d - 0.12);
  const xs = [-40, 180, 400, 620, 840];
  return (
    <Base>
      <Cam z={lerp(1.45, 1.32, prog(t, tCui, d))} fx={560} fy={1000}>
        <rect x={-400} y={-400} width={1880} height={2800} fill="url(#mrNervioF)" />
        <g filter="url(#b8)" opacity={0.35}>
          {[[200, 640], [860, 700], [300, 1420], [880, 1450]].map(([x, y], i) => <g key={i}><circle cx={x} cy={y} r={60} fill="#B08AFF" />{[0, 1, 2, 3].map((k) => <path key={k} d={`M${x} ${y} l${pol(160, k * 90 + i * 20)[0]} ${pol(160, k * 90 + i * 20)[1]}`} stroke="#B08AFF" strokeWidth={14} />)}</g>)}
        </g>
        {Array.from({length: 12}, (_, i) => <circle key={i} cx={rnd(i, 91) * 1080} cy={520 + ((rnd(i, 92) * 1000 - t * 25) % 1000 + 1000) % 1000} r={4 + rnd(i, 93) * 5} fill="#E0D0FF" opacity={0.3} />)}
        <path d="M-200 1050 L1180 1050" stroke="#C8A030" strokeWidth={46} strokeLinecap="round" />
        <path d="M-200 1050 L1180 1050" stroke={LI} strokeWidth={22} strokeLinecap="round" opacity={0.4 + 0.6 * clamp(chis * 3)} />
        <g filter="url(#vBola)">
          {xs.map((x, i) => i === 2 ? null : <rect key={i} x={x} y={990} width={190} height={120} rx={58} fill="#F4F0FA" />)}
          {env > 0 ? <rect x={400 + 95 * (1 - env)} y={990} width={190 * env} height={120} rx={58} fill="#F4F0FA" /> : null}
        </g>
        <path d="M392 1000 C430 960 450 1140 490 1100 C530 1060 550 960 590 1000" stroke="#6FC8FF" strokeWidth={10} fill="none" strokeDasharray="400" strokeDashoffset={400 * (1 - env)} strokeLinecap="round" />
        <Frasco t={t} x={495 + Math.sin(t * 6) * 6 * (1 - env)} y={lerp(800, 860, env)} s={1.1} r={Math.sin(t * 5) * 6} luz={0.7} boca={t > tNer ? 'risa' : 'feliz'} my={1} />
        {chis > 0 && chis < 1 ? <g transform={`translate(${lerp(100, 800, chis)} 1050)`}><circle r={60} fill="url(#mrOroH)" /><Destello x={0} y={0} k={(t * 3) % 1} s={0.5} c="#FFF2A0" /></g> : null}
        <g transform="translate(800 860) scale(0.8)">
          <path d="M0 190 L0 80" stroke="#C8A030" strokeWidth={14} />
          {chis >= 1 ? <circle r={150} fill="url(#mrOroH)" opacity={0.9} /> : null}
          <circle r={64} fill={chis >= 1 ? '#FFF6B0' : '#5A5070'} stroke="#E8E0FF" strokeWidth={5} />
          <rect x={-30} y={56} width={60} height={34} rx={6} fill="url(#mrAcero)" />
          <path d="M-20 10 Q0 -24 20 10" stroke={chis >= 1 ? '#C88A10' : '#8A80A0'} strokeWidth={5} fill="none" />
        </g>
        <Rot x={330} y={800} ax={280} ay={1030} k={prog(t, tCui, tCui + 0.25)}>nervio</Rot>
        <Glob t={t} x={300} y={1300} s={0.8} rojo={1} boca="risa" mx={1} my={-1} r={-10} />
        <Glob t={t} x={760} y={1290} s={0.7} rojo={1} boca="feliz" mx={-1} my={-1} r={14} />
      </Cam>
    </Base>
  );
};

// e5 · «Camarones y calamares: proteína para tu músculo y poca grasa.»
const HUECOS = [[300, 820], [640, 1010], [420, 1200], [820, 820], [200, 1010], [760, 1200]];
const EscMusculo: React.FC<E> = ({t, d, c}) => {
  const tCam = c('Camarones'), tCal = c('calamares'), tPro = c('proteína'), tMus = c('músculo'), tPoca = c('poca'), tGra = c('grasa');
  if (t < tPro) {
    const j1 = back(prog(t, tCam - 0.12, tCam + 0.18)), j2 = back(prog(t, tCam, tCam + 0.3)), j3 = back(prog(t, tCal - 0.1, tCal + 0.2));
    return (
      <Base>
        <Cam z={lerp(1, 1.07, prog(t, 0, tPro))} fx={540} fy={1060}>
          <Lonja t={t} hielo={1260} px={800} py={620} pizarra={<><Txt x={-60} y={10} s={50} c="#F4F4EA" w={700}>hoy</Txt><Txt x={20} y={70} s={50} c={LI} w={700}>fresco</Txt></>} />
          <Perejil x={80} y={1320} s={1} r={-20} />
          <Camaron t={t} x={270} y={lerp(1900, 1180, j1)} s={1.35} r={-8} boca={t > tCal ? 'risa' : 'feliz'} mx={0.5} my={-0.4}>
            <g transform="rotate(8)">{[[-50, -170], [40, -175], [-5, -222]].map(([a, b], i) => <Ladrillo key={i} t={t} x={a} y={b} s={1} r={i * 6 - 6} />)}</g>
          </Camaron>
          <Camaron t={t} x={560} y={lerp(1900, 1340, j2)} s={1.05} esp r={6} boca="feliz" mx={-0.4} my={-0.4}>
            <g transform="rotate(-6)">{[[-30, -168], [40, -168]].map(([a, b], i) => <Ladrillo key={i} t={t} x={a} y={b} s={1} />)}</g>
          </Camaron>
          <g transform={`translate(0 ${(1 - j3) * 800})`}>
            <Calamar t={t} x={830} y={1080} s={1.1} r={-6} boca={t > tCal + 0.2 ? 'risa' : 'o'} mx={-0.6} my={-0.3} />
            <Ladrillo t={t} x={830} y={830} s={1.1} r={8} />
          </g>
          <Destello x={830} y={1000} k={prog(t, tCal, tCal + 0.4)} s={1} />
          <Limon x={980} y={1560} s={1} r={14} />
          <Limon x={100} y={1600} s={0.9} />
        </Cam>
      </Base>
    );
  }
  const flex = back(prog(t, tMus - 0.05, tMus + 0.3));
  const gx = lerp(640, 850, ease(prog(t, tGra, tGra + 0.3))), gs = lerp(0.55, 0.3, ease(prog(t, tGra, tGra + 0.35)));
  return (
    <Base>
      <Cam z={lerp(1.08, 1.0, ease(prog(t, tPro, d)))} fx={540} fy={1040}>
        <rect x={-400} y={-400} width={1880} height={2800} fill="url(#mrTabla)" />
        {Array.from({length: 8}, (_, i) => <path key={i} d={`M-400 ${500 + i * 160} L1480 ${470 + i * 160}`} stroke="#2A5A88" strokeWidth={3} opacity={0.3} />)}
        <ellipse cx={540} cy={1000} rx={700} ry={460} fill="url(#mrLuzC)" opacity={0.25} />
        <g filter="url(#mrVBlando)">
          {[820, 1010, 1200].map((y, i) => { const b = 60 * flex * (i === 1 ? 1 : 0.7); return <path key={i} d={`M-150 ${y - 78} Q540 ${y - 78 - b} 1230 ${y - 78} L1230 ${y + 78} Q540 ${y + 78 + b * 0.4} -150 ${y + 78} Z`} fill="url(#mrFibra)" />; })}
        </g>
        {[820, 1010, 1200].map((y, i) => Array.from({length: 22}, (_, k) => <path key={`${i}-${k}`} d={`M${-120 + k * 60} ${y - 66} L${-120 + k * 60} ${y + 66}`} stroke="#7A1A20" strokeWidth={4} opacity={0.25} />))}
        {[820, 1010, 1200].map((y, i) => <path key={`h${i}`} d={`M-120 ${y - 40} Q540 ${y - 60 - 30 * flex} 1200 ${y - 40}`} stroke="#FFD0C8" strokeWidth={8} fill="none" opacity={0.4} strokeLinecap="round" />)}
        {HUECOS.map(([hx, hy], i) => {
          const t0 = tPro - 0.05 + i * 0.1, k = ease(prog(t, t0, t0 + 0.28));
          const de = i % 2 ? {x: 960, y: 1400} : {x: 120, y: 1400};
          const yy = hy - (i === 1 ? 60 : 42) * flex;
          return (
            <g key={i}>
              <ellipse cx={hx} cy={yy} rx={46} ry={30} fill="#4A0A12" opacity={1 - k} />
              {k > 0 ? <Ladrillo t={t} x={lerp(de.x, hx, k)} y={lerp(de.y, yy, k) - Math.sin(k * PI) * 200} s={lerp(0.8, 1.1, k)} r={(1 - k) * 200} /> : null}
            </g>
          );
        })}
        <Camaron t={t} x={130} y={1430} s={0.8} r={-10} boca={t > tMus ? 'risa' : 'feliz'} mx={1} my={-1} />
        <Camaron t={t} x={330} y={1560} s={0.6} r={12} boca="feliz" mx={1} my={-1} />
        <Calamar t={t} x={880} y={1400} s={0.8} r={8} boca={t > tMus ? 'risa' : 'feliz'} mx={-1} my={-1} />
        {t > tPoca - 0.1 ? <g transform={`translate(${gx} 1470) scale(${gs * back(prog(t, tPoca - 0.1, tPoca + 0.15))})`}>
          <path d={GOTA} fill="url(#mrOroG)" opacity={0.9} />
          <Cara t={t} x={0} y={14} s={0.22} boca="o" mx={1} />
        </g> : null}
        <Destello x={540} y={940} k={prog(t, tMus, tMus + 0.4)} s={1.3} />
        <Rot x={540} y={640} ax={300} ay={790} k={prog(t, tPro + 0.1, tPro + 0.35)}>proteína</Rot>
        <Rot x={420} y={1330} ax={gx - 30} ay={1460} k={prog(t, tPoca, tPoca + 0.25)}>poca grasa</Rot>
      </Cam>
    </Base>
  );
};

// e6 · «¿Y el corazón? Entra una sardina plateada.»
const EscCorazon: React.FC<E> = ({t, d, c}) => {
  const tCor = c('corazón'), tEnt = c('Entra'), tSar = c('sardina'), tPla = c('plateada');
  const sx = lerp(-320, 320, easeOut(prog(t, tEnt - 0.1, tEnt + 0.4)));
  const mira = t < tEnt ? Math.sin(t * 5) : -1;
  return (
    <Base>
      <Cam z={lerp(1.12, 1.0, ease(prog(t, 0, d)))} fx={lerp(600, 520, ease(prog(t, tEnt, d)))} fy={1020}>
        <Pecho t={t} />
        <g filter="url(#b8)" opacity={0.55}>
          <path d="M-60 640 C120 560 260 700 260 1000 C260 1300 120 1440 -60 1400 Z" fill="#F08A90" />
          <path d="M1140 640 C960 560 820 700 820 1000 C820 1300 960 1440 1140 1400 Z" fill="#F08A90" />
        </g>
        <path d="M-100 1300 C200 1200 400 1420 600 1300" stroke="#8A1A30" strokeWidth={36} fill="none" opacity={0.5} />
        <Corazon t={t} x={620} y={1000} s={1.15} late={golpe(t, tCor, 0.3) + golpe(t, tSar + 0.1, 0.3) * 0.6} boca={t > tSar ? 'feliz' : 'o'} mx={mira} my={t < tEnt ? -0.3 : 0.6} r={Math.sin(t * 1.5) * 2} />
        {Array.from({length: 6}, (_, i) => { const k = prog(t, tPla + i * 0.06, tPla + 0.6 + i * 0.06); return k > 0 ? <Gota key={i} t={t} x={sx + 60 + i * 50 + k * 80} y={1330 - k * (180 + i * 30)} s={0.55} r={Math.sin(t * 3 + i) * 10} boca="feliz" mx={1} o={clamp(k * 4)} /> : null; })}
        <Sardina t={t} x={sx} y={1400 + Math.sin(t * 3) * 10} s={1.3} r={-6} sombrero boca={t > tSar ? 'risa' : 'feliz'} mx={1} my={-0.6} />
        <Destello x={sx + 60} y={1370} k={prog(t, tSar, tSar + 0.45)} s={1.4} c="#E8F4FF" />
        {[0, 1, 2].map((i) => <path key={i} d={`M${-200 + (sx + 120)} ${1360 + i * 40} h${-80 - i * 40}`} stroke="#E8F4FF" strokeWidth={8} strokeLinecap="round" opacity={0.6 * (1 - prog(t, tEnt + 0.35, tEnt + 0.6))} />)}
      </Cam>
    </Base>
  );
};

// e7 · «Su omega 3 se asocia con un corazón más cuidado.»
const POSG = [240, 400, 560, 720, 880, 320, 640, 800];
const EscOmega: React.FC<E> = ({t, d, c}) => {
  const tOm = c('omega'), t3 = c('3'), tCo = c('corazón'), tMas = c('más'), tCui = c('cuidado');
  if (t < tCo) {
    const brilla = ease(prog(t, t3, t3 + 0.6));
    return (
      <Base>
        <Cam z={lerp(1.0, 1.08, prog(t, 0, tCo))} fx={540} fy={1030}>
          <Pecho t={t} calma={0.3} />
          <rect x={-400} y={700} width={1880} height={660} fill="url(#mrParedV)" />
          <rect x={-400} y={780} width={1880} height={480} fill="url(#mrSangreF)" />
          <path d="M-400 1262 L1480 1262" stroke="#FFC8D0" strokeWidth={14} />
          <path d="M-400 1250 L1480 1250" stroke={LI} strokeWidth={18} opacity={brilla * 0.7} />
          {Array.from({length: 6}, (_, i) => { const xx = ((rnd(i, 95) * 1500 + t * 260) % 1500) - 200; return <Glob key={i} t={t} x={xx} y={900 + rnd(i, 96) * 220} s={0.8} rojo={1} cara={i % 2 === 0} boca="feliz" mx={1} r={Math.sin(t * 2 + i) * 15} />; })}
          {POSG.map((gx, i) => {
            const t0 = (i < 4 ? tOm : t3) + (i % 4) * 0.07, k = easeIn(prog(t, t0 - 0.2, t0 + 0.12));
            return k > 0 ? <Gota key={i} t={t} x={gx + (1 - k) * -120} y={lerp(560, 1212, k)} s={0.75 * (1 - golpe(t, t0 + 0.12, 0.25) * -0.15)} boca={k >= 1 ? 'risa' : 'o'} mx={0} /> : null;
          })}
          <Rot x={330} y={620} ax={240} ay={1180} k={prog(t, tOm + 0.1, tOm + 0.35)}>omega 3</Rot>
          <Sardina t={t} x={880} y={1470} s={0.8} esp boca="risa" mx={-1} my={-1} aleta={Math.sin(t * 8)} />
          <Destello x={560} y={1220} k={prog(t, t3 + 0.1, t3 + 0.5)} s={1.2} />
        </Cam>
      </Base>
    );
  }
  const u = t - tCo;
  return (
    <Base>
      <Cam z={lerp(1.1, 1.0, ease(prog(t, tCo, d)))} fx={540} fy={1020}>
        <Pecho t={t} calma={1} />
        <Corazon t={t} x={560} y={1010} s={1.25} brillo={0.35 + 0.4 * ease(prog(t, tCo, tCo + 0.4))} boca={t > tMas ? 'risa' : 'feliz'} mx={-0.4} my={0.3} late={golpe(t, tCo + 0.1, 0.4) * 0.5} />
        {Array.from({length: 7}, (_, i) => { const a = i * (360 / 7) + u * 30; const [gx, gy] = pol(360, a); return <Gota key={i} t={t} x={560 + gx} y={1010 + gy * 0.8} s={0.5} r={a * 0.2} boca="feliz" />; })}
        {t > tMas ? <g transform={`translate(${830 + Math.sin(u * 4) * 20} ${lerp(760, 600, prog(t, tMas, d))})`} opacity={1 - prog(t, d - 0.2, d)}>
          <path d="M0 0 L0 -90 L50 -110 L50 -20" stroke="#FFF6D8" strokeWidth={10} fill="none" />
          <ellipse cx={-14} cy={0} rx={22} ry={16} fill="#FFF6D8" /><ellipse cx={36} cy={-20} rx={22} ry={16} fill="#FFF6D8" />
        </g> : null}
        {t > tCui ? <g transform={`translate(${lerp(400, 330, prog(t, tCui, d))} 1100)`} opacity={0.8 * (1 - prog(t, d - 0.15, d))}>
          {[0, 1, 2].map((i) => <circle key={i} cx={-i * 40} cy={i * 10} r={(30 - i * 6) * back(prog(t, tCui + i * 0.06, tCui + 0.25 + i * 0.06))} fill="#FFF6E8" />)}
        </g> : null}
        <path d={`M-100 1480 ${Array.from({length: 8}, (_, i) => `l60 0 l15 -40 l15 70 l15 -30 l55 0`).join(' ')}`} stroke="#FFF0C8" strokeWidth={8} fill="none" opacity={0.6} strokeDasharray="1600" strokeDashoffset={1600 * (1 - prog(t, tCo, d))} />
        <Sardina t={t} x={210} y={1400} s={0.95} boca="risa" mx={1} my={-0.5} aleta={Math.sin(t * 9)} sombrero />
      </Cam>
    </Base>
  );
};

// Contenido de los tres platos
const PlatoAlmejas: React.FC<{t: number}> = ({t}) => <g>{[[-120, 0], [-40, 30], [110, 20], [40, -30]].map(([a, b], i) => <AlmejaMini key={i} x={a} y={b} s={0.9} r={(i - 2) * 10} />)}<Almeja t={t} x={0} y={-20} s={0.24} abre={0.5} boca="risa" sombra={false} my={-1} /></g>;
const PlatoCamCal: React.FC<{t: number}> = ({t}) => <g><Camaron t={t} x={-90} y={0} s={0.42} boca="feliz" my={-1} /><Calamar t={t} x={90} y={-30} s={0.36} r={20} boca="feliz" my={-1} /></g>;
const PlatoSardinas: React.FC<{t: number}> = ({t}) => <g><Sardina t={t} x={0} y={-30} s={0.6} boca="feliz" my={-1} /><Sardina t={t + 1} x={10} y={40} s={0.55} esp boca="risa" my={-1} /><Limon x={150} y={-40} s={0.45} /></g>;

// e8 · «Tres platos de mar, tres trabajos: sangre, músculo y corazón.»
const EscTres: React.FC<E> = ({t, d, c}) => {
  const tPl = c('platos'), tMar = c('mar'), tTr = c('trabajos'), tSan = c('sangre'), tMus = c('músculo'), tCor = c('corazón');
  const llega = [0.05, tPl, tMar].map((a) => easeOut(prog(t, a - 0.05, a + 0.25)));
  if (t < tSan) {
    const PL: [number, number][] = [[230, 1250], [560, 1380], [850, 1230]];
    return (
      <Base>
        <Cam z={lerp(1, 1.06, prog(t, 0, tSan))} fx={540} fy={1040}>
          <Lonja t={t} hielo={1150} />
          <g opacity={0.5 * ease(prog(t, tTr - 0.3, tTr + 0.3))}><Rayos t={t} x={540} y={1000} s={0.75} /></g>
          {PL.map(([px, py], i) => { const k = prog(t, tTr + i * 0.1, tTr + 0.5 + i * 0.1); const col = ['#4FB0FF', CO, LI][i]; return k > 0 ? <path key={`c${i}`} d={`M${px} ${py - 60} C${px} ${py - 300} 540 ${py - 300} 540 ${lerp(py - 60, 800, k)}`} stroke={col} strokeWidth={16} fill="none" strokeLinecap="round" opacity={0.9} /> : null; })}
          {PL.map(([px, py], i) => (
            <g key={i} transform={`translate(${(1 - llega[i]) * 1100} 0)`}>
              <Plato x={px} y={py} s={0.82}>{i === 0 ? <PlatoAlmejas t={t} /> : i === 1 ? <PlatoCamCal t={t} /> : <PlatoSardinas t={t} />}</Plato>
              <Destello x={px} y={py - 40} k={prog(t, [0.05, tPl, tMar][i] + 0.2, [0.05, tPl, tMar][i] + 0.55)} s={0.8} />
            </g>
          ))}
          {PL.map(([px, py], i) => <g key={`n${i}`} transform={`translate(${px + (1 - llega[i]) * 1100} ${py + 150}) scale(${back(llega[i])})`}><circle r={38} fill={['#4FB0FF', CO, LI][i]} /><Txt x={0} y={18} s={52} c="#fff">{i + 1}</Txt></g>)}
          <Limon x={60} y={1600} s={0.9} />
          <Perejil x={1010} y={1180} s={0.9} />
        </Cam>
      </Base>
    );
  }
  const pS = back(prog(t, tSan, tSan + 0.25)), pM = back(prog(t, tMus, tMus + 0.25)), pC = back(prog(t, tCor, tCor + 0.25));
  const CB: [number, number, number, number, string, number][] = [[200, 1440, 520, 1210, '#4FB0FF', pS], [540, 1470, 590, 1130, CO, pM], [880, 1440, 500, 930, LI, pC]];
  const flash = golpe(t, d - 0.25, 0.25);
  return (
    <Base>
      <Cam z={lerp(1.06, 1.0, ease(prog(t, tSan, d)))} fx={540} fy={1040}>
        <Lonja t={t} hielo={1420} />
        <rect x={-400} y={-400} width={1880} height={2800} fill="#06142A" opacity={0.4} />
        <Rayos t={t} x={540} y={1010} s={1} pS={pS} pM={pM} pC={pC} luz={0.3 * ease(prog(t, tCor, d))} />
        {CB.map(([x1, y1, x2, y2, col, k], i) => k > 0 ? <path key={i} d={`M${x1} ${y1} C${x1} ${y1 - 200} ${x2} ${y2 + 200} ${x2} ${y2}`} stroke={col} strokeWidth={14} fill="none" strokeLinecap="round" strokeDasharray="900" strokeDashoffset={900 * (1 - clamp(k))} /> : null)}
        {[[200, 1460], [540, 1500], [880, 1460]].map(([px, py], i) => <Plato key={i} x={px} y={py} s={0.42}>{i === 0 ? <PlatoAlmejas t={t} /> : i === 1 ? <PlatoCamCal t={t} /> : <PlatoSardinas t={t} />}</Plato>)}
        <Rot x={210} y={1110} ax={520} ay={1210} k={prog(t, tSan, tSan + 0.25)}>sangre</Rot>
        <Rot x={850} y={1010} ax={590} ay={1130} k={prog(t, tMus, tMus + 0.25)}>músculo</Rot>
        <Rot x={240} y={820} ax={500} ay={930} k={prog(t, tCor, tCor + 0.25)}>corazón</Rot>
      </Cam>
      {flash > 0 ? <rect x={0} y={0} width={1080} height={1920} fill="#FFFFFF" opacity={flash * 0.7} /> : null}
    </Base>
  );
};

// Móvil pequeño propio (para escenas de mesa)
const MovilP: React.FC<{t: number; x: number; y: number; s?: number; r?: number; children?: React.ReactNode}> = ({x, y, s = 1, r = 0, children}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <rect x={-80} y={-150} width={160} height={300} rx={28} fill="#14201C" filter="url(#vDuro)" />
    <rect x={-68} y={-136} width={136} height={272} rx={20} fill="#1E7A52" />
    {children}
  </g>
);

// e9 · «Mándaselo a quien pone cara de asco ante las almejas.»
const EscEnvia: React.FC<E> = ({t, d, c}) => {
  const tMan = c('Mándaselo'), tQui = c('quien'), tCara = c('cara'), tAsco = c('asco'), tAlm = c('almejas');
  const asco = ease(prog(t, tAsco - 0.1, tAsco + 0.2));
  const vu = ease(prog(t, tMan, tQui + 0.35));
  const av = {x: lerp(860, 400, vu), y: lerp(1200, 960, vu) - Math.sin(vu * PI) * 300};
  return (
    <Base>
      <Cam z={lerp(1.0, 1.08, ease(prog(t, 0, d)))} fx={lerp(560, 500, ease(prog(t, tCara, d)))} fy={1060}>
        <rect x={-400} y={-400} width={1880} height={2800} fill="url(#mrParedR)" />
        <g>
          <rect x={60} y={470} width={960} height={720} rx={20} fill="#3A2418" />
          <rect x={90} y={500} width={900} height={660} fill="url(#mrCielo)" />
          <circle cx={700} cy={960} r={110} fill="#FFE8A0" />
          <circle cx={700} cy={960} r={200} fill="url(#mrLuzC)" />
          <rect x={90} y={960} width={900} height={200} fill="url(#mrMar)" />
          {Array.from({length: 7}, (_, i) => <path key={i} d={`M${640 - i * 8 + Math.sin(t * 2 + i) * 10} ${980 + i * 24} h${120 + i * 16}`} stroke="#FFD88A" strokeWidth={6} opacity={0.6 - i * 0.06} strokeLinecap="round" />)}
          {[0, 1].map((i) => { const gx = ((t * 60 + i * 300) % 900) + 100; return <path key={`g${i}`} d={`M${gx - 22} ${640 + i * 60} q11 -12 22 0 q11 -12 22 0`} stroke="#3A2A3A" strokeWidth={5} fill="none" />; })}
          <rect x={530} y={500} width={20} height={660} fill="#3A2418" />
          <rect x={90} y={820} width={900} height={18} fill="#3A2418" />
          <path d={`M90 500 Q${200 + Math.sin(t) * 12} 800 140 1160 L90 1160 Z`} fill="#F4EEDD" opacity={0.9} />
          <path d={`M990 500 Q${880 + Math.sin(t + 1) * 12} 800 940 1160 L990 1160 Z`} fill="#F4EEDD" opacity={0.9} />
        </g>
        <Persona t={t} x={lerp(290, 260, asco)} y={990} s={1.25} r={lerp(0, -14, asco)} boca={t > tAsco ? 'triste' : t > tCara ? 'o' : 'feliz'} lengua={t > tAsco} mx={t > tCara ? 1 : 0.4} my={0.5} ropa="#C85A3A" />
        <g>
          <rect x={-400} y={1260} width={1880} height={800} fill="#F4F8FB" />
          {Array.from({length: 12}, (_, i) => <rect key={i} x={-120 + i * 110} y={1260} width={55} height={800} fill="#3A6EC8" opacity={0.45} />)}
          {Array.from({length: 8}, (_, i) => <rect key={`h${i}`} x={-400} y={1260 + i * 110} width={1880} height={55} fill="#3A6EC8" opacity={0.35} />)}
          <rect x={-400} y={1250} width={1880} height={20} fill="#FFFFFF" opacity={0.6} />
        </g>
        <Plato x={660} y={1420} s={0.75}>
          <Limon x={-170} y={20} s={0.6} r={10} />
          <Perejil x={170} y={40} s={0.6} r={20} />
          <Almeja t={t} x={0} y={-50} s={0.5} abre={0.55} boca={t > tAlm ? 'risa' : 'feliz'} salto={salta(t, tAlm, 0.4)} sombra={false} mx={-1} my={-0.3} />
        </Plato>
        <g transform="translate(470 1330)"><rect x={-40} y={-90} width={80} height={130} rx={14} fill="#FFF6B8" opacity={0.75} stroke="#fff" strokeWidth={4} /><Limon x={30} y={-90} s={0.45} r={20} /></g>
        <MovilP t={t} x={880} y={1330} s={0.8} r={-8}>
          <Almeja t={t} x={0} y={0} s={0.18} abre={0.4} boca="risa" sombra={false} />
        </MovilP>
        {vu > 0 && vu < 1 ? <path d={`M860 1200 Q${lerp(860, 600, vu)} ${900} ${av.x} ${av.y}`} stroke="#FFFFFF" strokeWidth={6} fill="none" strokeDasharray="14 14" opacity={0.7} /> : null}
        {t > tMan - 0.05 && vu < 1 ? <g transform={`translate(${av.x} ${av.y}) rotate(${-150 + vu * 40}) scale(1.4)`}>
          <path d="M0 0 L70 -24 L20 10 Z" fill="#FFFFFF" />
          <path d="M0 0 L70 -24 L30 24 Z" fill="#DDE8F4" />
        </g> : null}
        <Destello x={400} y={960} k={prog(t, tQui + 0.35, tQui + 0.75)} s={0.9} />
      </Cam>
    </Base>
  );
};

// Lata de sardinas abierta (vista desde arriba). abre 0→1 enrolla la tapa
const Lata: React.FC<{t: number; x: number; y: number; s?: number; r?: number; abre?: number; n?: number; boca?: Boca; tBrillo?: number}> = ({t, x, y, s = 1, r = 0, abre = 1, n = 3, boca = 'feliz', tBrillo = 99}) => {
  const lx = -320 + 640 * clamp(abre);
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
      <Sombra x={10} y={200} rx={330} ry={50} />
      <rect x={-320} y={-200} width={640} height={400} rx={90} fill="url(#mrAcero)" filter="url(#mrVMetal)" />
      <rect x={-296} y={-176} width={592} height={352} rx={72} fill="#D9A43A" />
      {Array.from({length: n}, (_, i) => <Sardina key={i} t={t + i} x={i % 2 ? 10 : -10} y={-110 + i * 110} s={0.95} esp={i % 2 === 1} boca={boca} my={-0.5} />)}
      {Array.from({length: n}, (_, i) => <Destello key={`d${i}`} x={(i % 2 ? -1 : 1) * 60} y={-110 + i * 110} k={prog(t, tBrillo + i * 0.08, tBrillo + 0.4 + i * 0.08)} s={0.7} />)}
      {abre < 1 ? <g>
        <rect x={lx} y={-200} width={320 - lx} height={400} rx={60} fill="url(#mrAcero)" />
        {[0, 1, 2].map((i) => <rect key={i} x={lx + 20} y={-150 + i * 110} width={Math.max(0, 260 - lx)} height={60} rx={30} fill="#fff" opacity={0.25} />)}
        <rect x={lx - 30} y={-210} width={60} height={420} rx={30} fill="url(#mrAcero)" filter="url(#mrVMetal)" />
      </g> : <rect x={290} y={-210} width={60} height={420} rx={30} fill="url(#mrAcero)" filter="url(#mrVMetal)" />}
      <circle cx={abre < 1 ? lx : 320} cy={0} r={26} fill="none" stroke="#8A9AA6" strokeWidth={10} />
    </g>
  );
};

const Tostada: React.FC<{x: number; y: number; s?: number; r?: number}> = ({x, y, s = 1, r = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <Sombra x={0} y={180} rx={200} ry={36} />
    <path d="M-170 -120 C-190 -200 -60 -220 0 -176 C60 -220 190 -200 170 -120 L160 150 C160 170 150 180 130 180 L-130 180 C-150 180 -160 170 -160 150 Z" fill="#B8742E" filter="url(#mrVPan)" />
    <path d="M-146 -110 C-160 -176 -56 -192 0 -152 C56 -192 160 -176 146 -110 L138 136 C138 150 130 158 116 158 L-116 158 C-130 158 -138 150 -138 136 Z" fill="url(#mrPanG)" filter="url(#vMiga)" />
    {Array.from({length: 14}, (_, i) => <ellipse key={i} cx={-110 + rnd(i, 31) * 220} cy={-120 + rnd(i, 32) * 260} rx={5 + rnd(i, 33) * 6} ry={3 + rnd(i, 34) * 4} fill="#C88A40" opacity={0.6} />)}
  </g>
);

// e10 · «Hoy: sardinas de lata sobre pan, con limón.»
const EscLata: React.FC<E> = ({t, d, c}) => {
  const tHoy = c('Hoy'), tSar = c('sardinas'), tSob = c('sobre'), tPan = c('pan'), tLim = c('limón');
  if (t < tSob) {
    const abre = ease(prog(t, tHoy - 0.05, tHoy + 0.35));
    return (
      <Base>
        <Cam z={lerp(1.0, 1.08, prog(t, 0, tSob))} fx={540} fy={1040} rot={lerp(-2, 0, prog(t, 0, tSob))}>
          <Encimera t={t} />
          <g transform="translate(210 640)"><circle r={130} fill="#F4EEDD" filter="url(#vDuro)" />{[[-40, -30], [30, -40], [0, 30], [50, 30], [-50, 40]].map(([a, b], i) => <ellipse key={i} cx={a} cy={b} rx={34} ry={26} fill={i % 2 ? '#5A6E2A' : '#3A4A1A'} filter="url(#vBola)" />)}</g>
          <g transform="translate(900 620) rotate(30)"><rect x={-10} y={-40} width={20} height={240} rx={10} fill="url(#mrAcero)" /><path d="M-30 -130 L-30 -40 Q0 -20 30 -40 L30 -130 M-10 -130 L-10 -44 M10 -130 L10 -44" stroke="#C9D4DA" strokeWidth={9} fill="none" strokeLinecap="round" /></g>
          <Lata t={t} x={540} y={1030} s={1} abre={abre} boca={t > tSar ? 'risa' : 'feliz'} tBrillo={tSar} />
          <Destello x={lerp(220, 860, abre)} y={1030} k={prog(t, tHoy, tHoy + 0.4)} s={1} />
          <Tostada x={890} y={1470} s={1} r={-12} />
          <g transform="translate(180 1440)"><circle r={130} fill="url(#mrLimG)" filter="url(#vQueso)" /><circle r={110} fill="#FFF6B8" />{Array.from({length: 9}, (_, i) => <path key={i} d={`M0 0 L${pol(100, i * 40 + 5)[0]} ${pol(100, i * 40 + 5)[1]} A100 100 0 0 1 ${pol(100, i * 40 + 35)[0]} ${pol(100, i * 40 + 35)[1]} Z`} fill="#FBE36A" />)}</g>
          <Perejil x={420} y={1560} s={1} r={-30} />
        </Cam>
      </Base>
    );
  }
  const exprime = golpe(t, tLim, 0.5);
  return (
    <Base>
      <Cam z={lerp(1.08, 1.0, ease(prog(t, tSob, d)))} fx={540} fy={1060}>
        <Encimera t={t + 3} />
        <Lata t={t} x={300} y={620} s={0.62} r={-14} n={Math.max(0, 3 - [0, 1, 2].filter((i) => t > tPan - 0.2 + i * 0.12).length)} boca="risa" />
        <Tostada x={560} y={1170} s={1.55} r={-6} />
        {[0, 1, 2].map((i) => {
          const t0 = tPan - 0.2 + i * 0.12, k = ease(prog(t, t0, t0 + 0.3));
          if (k <= 0) return null;
          const de = {x: 300, y: 620}, a = {x: 470 + i * 90, y: 1000 + i * 150};
          return <Sardina key={i} t={t + i} x={lerp(de.x, a.x, k)} y={lerp(de.y, a.y, k) - Math.sin(k * PI) * 220} s={lerp(0.6, 0.85, k)} r={-24 + (1 - k) * 90} esp={i === 1} boca={t > tLim + 0.1 ? 'risa' : 'feliz'} my={-0.6} mx={0.6} />;
        })}
        <g transform={`translate(840 780) rotate(-10) scale(${1 + exprime * 0.14} ${1 - exprime * 0.18})`}>
          <circle r={140} fill="url(#mrLimG)" filter="url(#vQueso)" />
          <circle r={118} fill="#FFF6B8" />
          {Array.from({length: 9}, (_, i) => <path key={i} d={`M0 0 L${pol(108, i * 40 + 5)[0]} ${pol(108, i * 40 + 5)[1]} A108 108 0 0 1 ${pol(108, i * 40 + 35)[0]} ${pol(108, i * 40 + 35)[1]} Z`} fill="#FBE36A" />)}
          <circle r={14} fill="#FFF6B8" />
          <Cara t={t} x={0} y={-20} s={0.42} boca={t > tLim ? 'risa' : 'feliz'} mx={-0.8} my={0.6} />
        </g>
        {Array.from({length: 8}, (_, i) => { const k = prog(t, tLim + i * 0.05, tLim + 0.45 + i * 0.05); return k > 0 && k < 1 ? <path key={i} d={GOTA} transform={`translate(${800 - i * 30 - k * 140} ${800 + k * 360}) scale(0.18)`} fill="#FFF2A0" opacity={0.9} /> : null; })}
        <Perejil x={980} y={1450} s={1} r={20} />
        <Destello x={560} y={1150} k={prog(t, tPan + 0.15, tPan + 0.55)} s={1.2} />
      </Cam>
    </Base>
  );
};

// Nevera con la puerta que se abre (o 0→1)
const Nevera: React.FC<{t: number; x: number; y: number; o: number}> = ({t, x, y, o}) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-210} y={-560} width={420} height={1120} rx={30} fill="#C9D4DC" filter="url(#vDuro)" />
    <rect x={-190} y={-540} width={380} height={1080} rx={16} fill={o > 0 ? '#EAF6FF' : '#AEBCC6'} />
    {o > 0 ? <g>
      <rect x={-190} y={-540} width={380} height={1080} rx={16} fill="#FFFFFF" opacity={0.4 * o} />
      {[-300, -60, 180].map((yy) => <rect key={yy} x={-180} y={yy} width={360} height={12} fill="#BFD4E0" />)}
      {[[-110, -360, '#E8A040'], [0, -350, '#C85A3A']].map(([a, b, col], i) => <rect key={i} x={Number(a) - 40} y={Number(b) - 60} width={80} height={120} rx={14} fill={String(col)} opacity={0.85} />)}
      <rect x={70} y={-400} width={90} height={100} rx={10} fill="#F4F4EA" />
      {[[-120, -100], [-70, -100], [-20, -100]].map(([a, b], i) => <ellipse key={i} cx={a} cy={b} rx={24} ry={32} fill="#FFF8EA" stroke="#E0D4C0" strokeWidth={3} />)}
      <path d="M60 -80 C60 -130 160 -130 160 -80 Z" fill={LI} />
      <rect x={-140} y={110} width={150} height={70} rx={22} fill="url(#mrAcero)" />
      <rect x={60} y={90} width={70} height={90} rx={10} fill="#FFFFFF" stroke="#BFD4E0" strokeWidth={3} />
      <rect x={-180} y={260} width={360} height={260} rx={10} fill="#D8EEE0" opacity={0.6} />
    </g> : null}
    <g transform={`translate(190 0) scale(${lerp(1, 0.12, o)} 1)`}>
      <rect x={-380} y={-540} width={380} height={1080} rx={16} fill="#DDE6EC" filter="url(#vDuro)" />
      <rect x={-340} y={-200} width={20} height={200} rx={10} fill="#8A9AA6" />
    </g>
  </g>
);

// e11 · «Son las nueve, abres la nevera y otra vez no sabes qué cenar.»
const EscNevera: React.FC<E> = ({t, d, c}) => {
  const tNue = c('nueve'), tAbr = c('abres'), tOtr = c('otra'), tSab = c('sabes'), tCen = c('cenar');
  if (t < tAbr) {
    const hora = t < tNue ? lerp(8.7, 8.97, t / tNue) : 9;
    return (
      <Base>
        <Cam z={lerp(1.0, 1.06, prog(t, 0, tAbr))} fx={540} fy={1000}>
          <Cocina t={t} calida={0} hora={hora} reloj={[680, 720, 1.8 * (1 + golpe(t, tNue, 0.25) * 0.06)]} />
          <Persona t={t} x={300} y={1180} s={1.3} boca="o" mx={0.8} my={-0.8} ropa="#3C6E8A" r={-4} />
          <rect x={-400} y={1440} width={1880} height={600} fill="#2A2018" />
          <rect x={-400} y={1440} width={1880} height={20} fill="#6A5A4A" />
          <ellipse cx={720} cy={1500} rx={140} ry={34} fill="#DDE6EC" opacity={0.9} />
          <ellipse cx={720} cy={1500} rx={100} ry={22} fill="#F4F8FA" />
          <Destello x={680} y={720} k={prog(t, tNue, tNue + 0.4)} s={1.6} c="#DDEBFF" />
        </Cam>
      </Base>
    );
  }
  const o = ease(prog(t, tAbr - 0.05, tAbr + 0.3));
  const cabeza = t > tSab - 0.1;
  return (
    <Base>
      <Cam z={lerp(1.0, 1.06, prog(t, tAbr, d))} fx={lerp(560, 520, prog(t, tAbr, d))} fy={1020}>
        <Cocina t={t} calida={0} hora={9} reloj={[150, 640, 0.75]} />
        <Nevera t={t} x={830} y={1080} o={o} />
        <path d="M620 520 L620 1640 L-300 1900 L-300 300 Z" fill="url(#mrLuzFria)" opacity={o} />
        <Persona t={t} x={330} y={1160} s={1.1} boca={t > tOtr ? 'triste' : 'o'} mx={t > tSab ? 0 : 1} my={t > tCen ? 0.6 : 0} mano={cabeza ? 'cabeza' : 'baja'} ropa="#3C6E8A" luz="#BFE6FF" luzO={0.22 * o} />
        {[0, 1, 2].map((i) => { const k = prog(t, tOtr + i * 0.2, tOtr + 1.2 + i * 0.2); return k > 0 ? <g key={i} transform={`translate(${200 + i * 140 + Math.sin(t * 3 + i) * 10} ${lerp(860, 600, k)}) rotate(${(i - 1) * 14}) scale(${back(clamp(k * 4))})`} opacity={1 - clamp((k - 0.8) * 5)}><Txt x={0} y={30} s={110} c="#DDEBFF">?</Txt></g> : null; })}
        {t > tCen ? <g transform={`translate(${lerp(240, 140, prog(t, tCen, d))} 1180)`} opacity={0.85 * (1 - prog(t, d - 0.1, d))}>{[0, 1, 2].map((i) => <circle key={i} cx={-i * 46} cy={i * 8} r={(34 - i * 8) * back(prog(t, tCen + i * 0.05, tCen + 0.2 + i * 0.05))} fill="#DDEBFF" />)}</g> : null}
        <rect x={-400} y={1500} width={1880} height={600} fill="#2A2018" />
        <rect x={-400} y={1500} width={1880} height={20} fill="#6A5A4A" />
        <ellipse cx={180} cy={1560} rx={130} ry={30} fill="#DDE6EC" opacity={0.9} />
      </Cam>
    </Base>
  );
};

// Olla con tapa y vapor
const Olla: React.FC<{t: number; x: number; y: number; s?: number; tapa?: number; vapor?: number}> = ({t, x, y, s = 1, tapa = 0, vapor = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {vapor > 0 ? <Vaho t={t} x={0} y={-90} w={180} n={8} alto={380} o={0.7 * vapor} /> : null}
    <Sombra x={0} y={130} rx={200} ry={30} />
    <g filter="url(#mrVMetal)">
      <path d="M-170 -60 L170 -60 L150 120 C150 135 135 140 120 140 L-120 140 C-135 140 -150 135 -150 120 Z" fill="#C83A2A" />
      <rect x={-220} y={-40} width={60} height={26} rx={13} fill="#3A2A20" />
      <rect x={160} y={-40} width={60} height={26} rx={13} fill="#3A2A20" />
    </g>
    <g transform={`translate(${tapa * 40} ${-tapa * 50}) rotate(${tapa * 14})`}>
      <ellipse cx={0} cy={-64} rx={180} ry={30} fill="url(#mrAcero)" />
      <rect x={-26} y={-104} width={52} height={30} rx={12} fill="#3A2A20" />
    </g>
  </g>
);

const PLATOS_SEMANA = (t: number) => [
  {titulo: 'Almejas al vapor', sub: 'con perejil', icono: <AlmejaMini x={0} y={10} s={1.4} />},
  {titulo: 'Sardinas en pan', sub: 'con limón', icono: <Sardina t={t} x={0} y={0} s={0.36} />},
  {titulo: 'Camarones al ajillo', sub: 'con arroz', icono: <Camaron t={t} x={0} y={0} s={0.38} />},
  {titulo: 'Calamares', sub: 'a la plancha', icono: <Calamar t={t} x={0} y={-10} s={0.3} />},
];

// e12 · «Con Caluru la semana ya viene decidida: abres, cocinas y respiras tranquilo.»
const EscCaluru: React.FC<E> = ({t, d, c}) => {
  const tSem = c('semana'), tDec = c('decidida'), tAbr = c('abres'), tCoc = c('cocinas'), tRes = c('respiras');
  if (t < tAbr) {
    return (
      <Base>
        <Cam z={lerp(1.0, 1.05, prog(t, 0, tAbr))} fx={540} fy={1000}>
          <Cocina t={t} calida={1} hora={9} reloj={[150, 640, 0.75]} />
          <Persona t={t} x={180} y={1190} s={0.95} boca={t > tDec ? 'risa' : 'feliz'} mx={1} my={0.2} ropa="#3C6E8A" />
          <Movil id="mrA" x={650} y={1000} s={0.74} brillo={golpe(t, tDec, 0.5)} latido={golpe(t, 0.25, 0.4)}>
            <PantallaPlan t={t} tDias={tSem} tFilas={-1} filas={PLATOS_SEMANA(t)} destaca={0} tDestaca={tDec} />
          </Movil>
          <rect x={-400} y={1450} width={1880} height={600} fill="#7A4A2A" />
          <rect x={-400} y={1450} width={1880} height={22} fill="#E0A870" />
          <Almeja t={t} x={880} y={1500} s={0.3} abre={0.4} boca={t > tDec ? 'risa' : 'feliz'} mx={-0.6} my={-1} salto={salta(t, tDec, 0.4)} />
          <Sardina t={t} x={470} y={1540} s={0.6} boca="feliz" mx={0.4} my={-1} />
          <Destello x={650} y={700} k={prog(t, tDec, tDec + 0.45)} s={1.4} />
        </Cam>
      </Base>
    );
  }
  const tapa = ease(prog(t, tCoc - 0.1, tCoc + 0.2));
  const sube = Math.sin(prog(t, tRes - 0.1, tRes + 0.7) * PI);
  return (
    <Base>
      <Cam z={lerp(1.06, 1.0, ease(prog(t, tAbr, d)))} fx={540} fy={1020}>
        <Cocina t={t} calida={1} hora={9} reloj={[150, 640, 0.75]} />
        <Persona t={t} x={360} y={1080} s={1.1} sube={sube} boca={t > tRes ? 'risa' : 'feliz'} mx={t > tCoc && t < tRes ? 1 : 0.3} my={0.2} ropa="#3C6E8A" />
        {t > tRes + 0.2 ? <g transform={`translate(${lerp(220, 120, prog(t, tRes + 0.2, d))} 1120)`} opacity={0.85 * (1 - prog(t, d - 0.15, d))}>{[0, 1, 2].map((i) => <circle key={i} cx={-i * 44} cy={-i * 10} r={(32 - i * 8) * back(prog(t, tRes + 0.2 + i * 0.05, tRes + 0.4 + i * 0.05))} fill="#FFF6E8" />)}</g> : null}
        <rect x={-400} y={1420} width={1880} height={600} fill="#7A4A2A" />
        <rect x={-400} y={1420} width={1880} height={22} fill="#E0A870" />
        <Olla t={t} x={790} y={1310} s={1.15} tapa={tapa} vapor={ease(prog(t, tCoc - 0.1, tCoc + 0.4))} />
        <MovilP t={t} x={150} y={1330} s={0.75} r={-8}>
          {[0, 1, 2, 3].map((i) => <rect key={i} x={-56} y={-110 + i * 60} width={112} height={48} rx={10} fill="#FFFFFF" />)}
          {[0, 1, 2, 3].map((i) => <circle key={`c${i}`} cx={-34} cy={-86 + i * 60} r={14} fill={['#2F5BA8', '#9FB6C8', CO, '#F3DCC0'][i]} />)}
        </MovilP>
        <Almeja t={t} x={560} y={1480} s={0.3} abre={0.4} boca="risa" mx={1} my={-1} />
        <Camaron t={t} x={1000} y={1500} s={0.5} boca="risa" mx={-1} my={-1} esp />
        <Destello x={790} y={1190} k={prog(t, tCoc, tCoc + 0.4)} s={1} />
      </Cam>
    </Base>
  );
};

// e13 · «Si tienes iPhone, comenta APP y te envío Caluru.»
const EscCTA: React.FC<E> = ({t, d, c}) => {
  const tIph = c('iPhone'), tCom = c('comenta'), tApp = c('APP'), tEnv = c('envío');
  const z = lerp(1 + 0.06 * ease(prog(t, 0, d - 0.5)), 1, ease(prog(t, d - 0.5, d)));
  const burb = lerp(0.88, 1, back(prog(t, 0, 0.22))) * (1 + golpe(t, tCom, 0.3) * 0.06 + golpe(t, tApp, 0.3) * 0.08);
  const sobre = prog(t, tEnv, tEnv + 0.5);
  return (
    <Base>
      <Cam z={z} fx={540} fy={1000}>
        <rect x={-400} y={-400} width={1880} height={2800} fill="url(#mrVerdeF)" />
        {Array.from({length: 6}, (_, i) => <path key={i} d={`M-400 ${560 + i * 180} ${Array.from({length: 10}, (_, k) => `q90 ${k % 2 ? 30 : -30} 180 0`).join(' ')}`} transform={`translate(${-((t * 40 + i * 50) % 360)} 0)`} stroke="#7CF0C0" strokeWidth={6} fill="none" opacity={0.08} />)}
        <ellipse cx={540} cy={1000} rx={620} ry={560} fill="url(#mrLuzC)" opacity={0.35} />
        <Hielo y0={1500} t={t} n={40} />
        <g transform={`translate(540 760) scale(${burb})`}>
          <path d="M-330 140 L-340 240 L-240 140 Z" fill="#F4EEDD" />
          <rect x={-430} y={-160} width={860} height={310} rx={60} fill="#F4EEDD" filter="url(#vDuro)" />
          <g transform="translate(-300 0)"><circle r={90} fill="#FFFFFF" /><Almeja t={t} x={0} y={-6} s={0.22} abre={0.4} boca="risa" sombra={false} /></g>
          <Txt x={110} y={72} s={200} c="#1E6A4A" ls={10}>APP</Txt>
        </g>
        <g transform={`translate(0 ${-salta(t, tIph, 0.4) * 50})`}>
          <Movil id="mrC" x={540} y={1300} s={0.4} brillo={golpe(t, tIph, 0.5)}>
            <PantallaPlan t={t + 5} tDias={0} tFilas={0} filas={PLATOS_SEMANA(t)} />
          </Movil>
        </g>
        <TarjetaCaluru t={t} t0={tEnv} x={540} y={1310} desde="abajo" sub="enlace enviado ✓" />
        <Calamar t={t} x={140} y={1150} s={0.62} r={-10} boca={t > tApp ? 'risa' : 'feliz'} mx={1} my={-0.6} />
        <Camaron t={t} x={910} y={1060} s={0.72} esp boca={t > tApp ? 'risa' : 'feliz'} mx={-1} my={-0.6} />
        <Almeja t={t} x={190} y={1480} s={0.42} abre={0.5} boca="risa" salto={salta(t, tEnv + 0.2, 0.4)} mx={1} my={-0.8} />
        <Sardina t={t} x={830} y={1540} s={0.75} esp boca="risa" mx={-1} my={-1} />
        {[0, 1].map((i) => { const k = back(prog(t, tApp + i * 0.1, tApp + 0.3 + i * 0.1)); return k > 0 ? <path key={i} d="M0 10 C-8 -6 -26 -4 -26 8 C-26 20 -8 28 0 36 C8 28 26 20 26 8 C26 -4 8 -6 0 10 Z" transform={`translate(${880 - i * 90} ${560 - i * 20}) scale(${1.8 * k})`} fill={CO} /> : null; })}
      </Cam>
      {sobre > 0 && sobre < 1 ? <g transform={`translate(540 ${lerp(1300, 1000, sobre)}) scale(${lerp(0.4, 3.2, easeIn(sobre))})`} opacity={1 - sobre}>
        <rect x={-80} y={-55} width={160} height={110} rx={10} fill="#FFFDF4" />
        <path d="M-80 -55 L0 10 L80 -55" stroke="#C9A060" strokeWidth={6} fill="none" />
      </g> : null}
    </Base>
  );
};

export const tramos: Tramo[] = [
  {de: 0, a: 0, C: EscGancho},
  {de: 1, a: 1, C: EscBocado},
  {de: 2, a: 2, C: EscBalanza},
  {de: 3, a: 3, C: EscPregunta},
  {de: 4, a: 4, C: EscFabrica},
  {de: 5, a: 5, C: EscMusculo},
  {de: 6, a: 6, C: EscCorazon},
  {de: 7, a: 7, C: EscOmega},
  {de: 8, a: 8, C: EscTres},
  {de: 9, a: 9, C: EscEnvia},
  {de: 10, a: 10, C: EscLata},
  {de: 11, a: 11, C: EscNevera},
  {de: 12, a: 12, C: EscCaluru},
  {de: 13, a: 13, C: EscCTA},
];
