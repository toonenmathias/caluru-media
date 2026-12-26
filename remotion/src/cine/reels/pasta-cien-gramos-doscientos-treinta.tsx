// «Cien gramos de pasta acaban en doscientos treinta» — EL BALNEARIO DE LA OLLA.
// La olla es un spa termal visto en corte: Espagui (espagueti seco con bata) se baña, las Gotas entran por sus poros
// y los Granos de almidón beben. Después, la báscula y el cuaderno de Calu: la etiqueta equivocada rompe la cuenta.
import React from 'react';
import {Cam, Fuente, K, Txt, back, clamp, ease, easeIn, easeOut, golpe, lerp, prog, rnd} from '../base';
import type {E, P, Tramo} from '../base';
import {LuzDefs, Cara, Rot} from '../luz';
import type {Boca} from '../luz';
import {Movil, PantallaMacros, ComentarioAPP, EnvioVuela} from '../kit';
import {CaluCuerpo} from '../CaluCuerpo';
import type {Pose} from '../CaluCuerpo';

// ───────────────────────── paleta ─────────────────────────
const L = K.linea;
const AMB = '#F2B33D', AMB2 = '#B97714';
const COC = '#FCE7A6', COC2 = '#E2B65A';
const TUR = '#6FE3D6';
const AZU = '#2F6FB5';
const ROSA = '#FF8FA8', ROSA2 = '#D9577A';
const CREMA = '#FFF1C9', ROJO = '#E8413A', VERDE = '#3FAE5A', GOTA = '#5BC2F2';

const PaDefs: React.FC = () => (
  <defs>
    <linearGradient id="paSpa" x1="0" y1="0" x2="0.3" y2="1"><stop offset="0" stopColor="#0B3352" /><stop offset="0.55" stopColor="#11507A" /><stop offset="1" stopColor="#082238" /></linearGradient>
    <linearGradient id="paAgua" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#7CEBDF" /><stop offset="0.4" stopColor="#2BB3BE" /><stop offset="1" stopColor="#0E5470" /></linearGradient>
    <linearGradient id="paOlla" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#6E8290" /><stop offset="0.3" stopColor="#E2EAF0" /><stop offset="0.7" stopColor="#A9BAC6" /><stop offset="1" stopColor="#5A6C78" /></linearGradient>
    <linearGradient id="paSeco" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#D8921E" /><stop offset="0.35" stopColor="#FFD066" /><stop offset="1" stopColor="#C27C12" /></linearGradient>
    <linearGradient id="paCocido" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#E9C36C" /><stop offset="0.35" stopColor="#FFF4C8" /><stop offset="1" stopColor="#DDB054" /></linearGradient>
    <linearGradient id="paMadera" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#EDBE84" /><stop offset="1" stopColor="#B8783F" /></linearGradient>
    <linearGradient id="paFrente" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8A5530" /><stop offset="1" stopColor="#3E220E" /></linearGradient>
    <linearGradient id="paNoche" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#14203E" /><stop offset="0.6" stopColor="#24386A" /><stop offset="1" stopColor="#0C1328" /></linearGradient>
    <linearGradient id="paCalida" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#5A2A1E" /><stop offset="0.55" stopColor="#C56A3A" /><stop offset="1" stopColor="#4A2012" /></linearGradient>
    <linearGradient id="paDia" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2E6F86" /><stop offset="0.6" stopColor="#6FB7C2" /><stop offset="1" stopColor="#2C5F70" /></linearGradient>
    <radialGradient id="paCueva" cx="50%" cy="50%" r="50%"><stop offset="0" stopColor="#FFE29A" /><stop offset="0.7" stopColor="#F2B33D" /><stop offset="1" stopColor="#B97714" /></radialGradient>
    <radialGradient id="paGrano" cx="36%" cy="30%" r="75%"><stop offset="0" stopColor="#FFFFFF" /><stop offset="0.5" stopColor="#FFF1C9" /><stop offset="1" stopColor="#E9C98A" /></radialGradient>
    <radialGradient id="paGota" cx="36%" cy="40%" r="70%"><stop offset="0" stopColor="#D8F4FF" /><stop offset="0.45" stopColor="#5BC2F2" /><stop offset="1" stopColor="#2178B8" /></radialGradient>
    <radialGradient id="paVapor" cx="50%" cy="50%" r="50%"><stop offset="0" stopColor="#E8FFFB" stopOpacity="0.55" /><stop offset="1" stopColor="#E8FFFB" stopOpacity="0" /></radialGradient>
    <radialGradient id="paHalo" cx="50%" cy="50%" r="50%"><stop offset="0" stopColor="#FFE9A8" stopOpacity="0.55" /><stop offset="1" stopColor="#FFE9A8" stopOpacity="0" /></radialGradient>
    <radialGradient id="paFuego" cx="50%" cy="70%" r="60%"><stop offset="0" stopColor="#FFF4B0" /><stop offset="0.5" stopColor="#FFA23A" /><stop offset="1" stopColor="#E8412A" /></radialGradient>
    <linearGradient id="paRayo" x1="0" y1="0" x2="0.6" y2="1"><stop offset="0" stopColor="#FFF2C4" stopOpacity="0.32" /><stop offset="1" stopColor="#FFF2C4" stopOpacity="0" /></linearGradient>
    <pattern id="paMosaico" width="96" height="96" patternUnits="userSpaceOnUse">
      <rect width="96" height="96" fill="#0C3456" />
      <rect x="3" y="3" width="42" height="42" rx="6" fill="#2F6FB5" /><rect x="51" y="3" width="42" height="42" rx="6" fill="#1D5590" />
      <rect x="3" y="51" width="42" height="42" rx="6" fill="#246AA0" /><rect x="51" y="51" width="42" height="42" rx="6" fill="#3A86C4" />
      <rect x="8" y="8" width="16" height="6" rx="3" fill="#fff" opacity="0.18" /><rect x="56" y="56" width="16" height="6" rx="3" fill="#fff" opacity="0.18" />
    </pattern>
    <pattern id="paAzulejo" width="120" height="120" patternUnits="userSpaceOnUse">
      <rect width="120" height="120" fill="#C9D9E0" /><rect x="4" y="4" width="112" height="112" rx="8" fill="#EAF3F5" />
      <path d="M60 22 L98 60 L60 98 L22 60 Z" fill="none" stroke="#9DC3D2" strokeWidth="5" /><circle cx="60" cy="60" r="9" fill="#F2B33D" opacity="0.7" />
    </pattern>
  </defs>
);

// ───────────────────────── utilidades ─────────────────────────
const arco = (a: P, b: P, alto: number, q: number): P => ({x: lerp(a.x, b.x, q), y: lerp(a.y, b.y, q) - Math.sin(Math.PI * clamp(q)) * alto});
const GOTA_D = 'M0 -62 C22 -32 42 -6 42 18 C42 44 23 60 0 60 C-23 60 -42 44 -42 18 C-42 -6 -22 -32 0 -62 Z';

// Letrero colgado de cuerda (como los del vestuario del spa)
const Letrero: React.FC<{x: number; y: number; texto: string; s?: number; r?: number; c?: string; tinta?: string; k?: number; tam?: number; cuerda?: number}> = ({x, y, texto, s = 1, r = 0, c = CREMA, tinta = L, k = 1, tam = 92, cuerda = 0}) => {
  if (k <= 0) return null;
  const w = texto.length * tam * 0.62 + 70, h = tam + 44;
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s * back(k)})`}>
      {cuerda > 0 ? <path d={`M${-w * 0.3} ${-h / 2} L0 ${-h / 2 - cuerda} L${w * 0.3} ${-h / 2}`} stroke="#E8D8B0" strokeWidth={6} fill="none" /> : null}
      <rect x={-w / 2 + 8} y={-h / 2 + 10} width={w} height={h} rx={26} fill="#000" opacity={0.25} />
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={26} fill={c} stroke={L} strokeWidth={8} />
      <rect x={-w / 2 + 18} y={-h / 2 + 12} width={w - 36} height={12} rx={6} fill="#fff" opacity={0.4} />
      <Txt x={0} y={tam * 0.36} s={tam} c={tinta}>{texto}</Txt>
    </g>
  );
};

// Etiqueta de paquete con agujero y cordel
const Etiqueta: React.FC<{x: number; y: number; texto: string; s?: number; r?: number; c?: string; k?: number}> = ({x, y, texto, s = 1, r = 0, c = AMB, k = 1}) => {
  if (k <= 0) return null;
  const w = texto.length * 34 + 90;
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s * back(k)})`}>
      <path d={`M${-w / 2 + 40} -44 L${w / 2} -44 L${w / 2} 44 L${-w / 2 + 40} 44 L${-w / 2} 0 Z`} fill={c} stroke={L} strokeWidth={7} strokeLinejoin="round" />
      <circle cx={-w / 2 + 34} cy={0} r={10} fill="#fff" stroke={L} strokeWidth={5} />
      <Txt x={22} y={17} s={50} c={L}>{texto}</Txt>
    </g>
  );
};

// ───────────────────────── personajes ─────────────────────────
// Espagui: espagueti de pie (origen en los pies). h: 0 seco y tieso → 1 cocido, gordo, pálido y ondulado.
type EspProps = {x: number; y: number; t: number; s?: number; r?: number; h?: number; bata?: number; boca?: Boca; mx?: number; my?: number; manoI?: P; manoD?: P; enManoD?: React.ReactNode; enManoI?: React.ReactNode; mojado?: number; pajita?: number};
const Espagui: React.FC<EspProps> = ({x, y, t, s = 1, r = 0, h = 0, bata = 1, boca = 'feliz', mx = 0, my = 0, manoI, manoD, enManoD, enManoI, mojado = 0, pajita = 0}) => {
  const alto = lerp(560, 540, h), w = lerp(66, 128, h), onda = h * 16;
  const N = 16;
  const izq: string[] = [], der: string[] = [];
  for (let i = 0; i <= N; i++) {
    const u = i / N, yy = -u * alto, dx = Math.sin(u * 7 + t * 2.2) * onda * Math.sin(u * Math.PI);
    izq.push(`${(dx - w / 2).toFixed(1)} ${yy.toFixed(1)}`);
    der.unshift(`${(dx + w / 2).toFixed(1)} ${yy.toFixed(1)}`);
  }
  const cuerpo = `M${izq.join(' L')} Q0 ${-alto - w * 0.6} ${der[0]} L${der.join(' L')} Q0 ${w * 0.35} ${izq[0]} Z`;
  const hI = manoI ?? {x: -w / 2 - 70, y: -230}, hD = manoD ?? {x: w / 2 + 70, y: -230};
  const yH = -alto * 0.62;
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
      <ellipse cx={0} cy={6} rx={w * 0.9} ry={12} fill="#000" opacity={0.25} />
      <path d={cuerpo} fill="url(#paSeco)" stroke={L} strokeWidth={8} strokeLinejoin="round" />
      {h > 0 ? <path d={cuerpo} fill="url(#paCocido)" opacity={h} /> : null}
      <path d={`M${-w * 0.22} ${-alto * 0.08} L${-w * 0.22} ${-alto * 0.9}`} stroke="#fff" strokeWidth={9} opacity={0.4} strokeLinecap="round" />
      {Array.from({length: 7}, (_, i) => <circle key={i} cx={(rnd(i, 3) - 0.5) * w * 0.6} cy={-60 - rnd(i, 4) * alto * 0.85} r={3.5} fill={AMB2} opacity={0.45 * (1 - h)} />)}
      {bata > 0 ? (
        <g opacity={bata}>
          <path d={`M${-w / 2 - 26} ${-alto * 0.66} L${w / 2 + 26} ${-alto * 0.66} L${w / 2 + 46} ${-alto * 0.2} L${-w / 2 - 46} ${-alto * 0.2} Z`} fill="#FBFBF6" stroke={L} strokeWidth={7} strokeLinejoin="round" />
          <path d={`M${-w / 2 - 26} ${-alto * 0.66} L0 ${-alto * 0.5} L${w / 2 + 26} ${-alto * 0.66}`} fill="none" stroke="#D5D9DC" strokeWidth={8} />
          <path d={`M0 ${-alto * 0.5} L0 ${-alto * 0.2}`} stroke="#D5D9DC" strokeWidth={5} />
          <rect x={-w / 2 - 40} y={-alto * 0.42} width={w + 80} height={20} rx={10} fill={ROSA} stroke={L} strokeWidth={5} />
          {mojado > 0 ? <path d={`M${-w / 2 - 40} ${-alto * 0.2} L${w / 2 + 44} ${-alto * 0.2} L${w / 2 + 38} ${-alto * 0.32} Q0 ${-alto * 0.27} ${-w / 2 - 36} ${-alto * 0.32} Z`} fill="#9FD9E6" opacity={0.8 * mojado} /> : null}
        </g>
      ) : null}
      {[[-1, hI], [1, hD]].map(([l, m], i) => {
        const mm = m as P, ll = l as number;
        return (
          <g key={i}>
            <path d={`M${ll * w * 0.42} ${yH} Q${(ll * w * 0.42 + mm.x) / 2 + ll * 20} ${(yH + mm.y) / 2 + 30} ${mm.x} ${mm.y}`} stroke={L} strokeWidth={20} fill="none" strokeLinecap="round" />
            <path d={`M${ll * w * 0.42} ${yH} Q${(ll * w * 0.42 + mm.x) / 2 + ll * 20} ${(yH + mm.y) / 2 + 30} ${mm.x} ${mm.y}`} stroke={bata > 0.5 ? '#FBFBF6' : h > 0.5 ? COC : AMB} strokeWidth={9} fill="none" strokeLinecap="round" />
            {i === 0 && enManoI ? <g transform={`translate(${mm.x} ${mm.y})`}>{enManoI}</g> : null}
            {i === 1 && enManoD ? <g transform={`translate(${mm.x} ${mm.y})`}>{enManoD}</g> : null}
            <circle cx={mm.x} cy={mm.y} r={15} fill={h > 0.5 ? COC : AMB} stroke={L} strokeWidth={6} />
          </g>
        );
      })}
      <Cara t={t + x * 0.003} x={0} y={-alto * 0.86} s={lerp(0.3, 0.38, h)} sep={lerp(70, 84, h)} mx={mx} my={my} boca={boca} />
      {pajita > 0 ? (
        <g opacity={pajita}>
          <path d={`M4 ${-alto * 0.86 + 30} L110 ${-alto * 0.86 + 150}`} stroke={L} strokeWidth={20} strokeLinecap="round" />
          <path d={`M4 ${-alto * 0.86 + 30} L110 ${-alto * 0.86 + 150}`} stroke={ROSA} strokeWidth={10} strokeLinecap="round" strokeDasharray="14 12" />
        </g>
      ) : null}
    </g>
  );
};

// Grano de almidón (canica crema con cara). hinch 0→1: se hincha de agua
const Grano: React.FC<{x: number; y: number; t: number; s?: number; hinch?: number; boca?: Boca; mx?: number; my?: number; ap?: number; r?: number}> = ({x, y, t, s = 1, hinch = 0, boca = 'feliz', mx = 0, my = 0, ap = 0, r = 0}) => {
  const R = 64 * (1 + hinch * 0.42);
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s * (1 + ap * 0.08)} ${s * (1 - ap * 0.1)})`}>
      <ellipse rx={R} ry={R * 0.94} fill="url(#paGrano)" stroke={L} strokeWidth={7} />
      {hinch > 0.1 ? <ellipse rx={R * 0.55} ry={R * 0.45} cy={R * 0.2} fill="#BFE9F2" opacity={0.5 * hinch} /> : null}
      <path d={`M${-R * 0.6} ${-R * 0.35} Q${-R * 0.4} ${-R * 0.75} ${R * 0.05} ${-R * 0.78}`} stroke="#fff" strokeWidth={8} fill="none" strokeLinecap="round" opacity={0.8} />
      {[0, 1, 2].map((i) => <ellipse key={i} rx={R * (0.25 + i * 0.22)} ry={R * (0.2 + i * 0.2)} cy={R * 0.12} fill="none" stroke="#E2C27E" strokeWidth={2.5} opacity={0.5} />)}
      <Cara t={t + x * 0.01} x={0} y={-R * 0.18} s={0.3 + hinch * 0.06} sep={70} mx={mx} my={my} boca={boca} />
    </g>
  );
};

// Gota de agua con cara
const Gotita: React.FC<{x: number; y: number; t: number; s?: number; r?: number; boca?: Boca; mx?: number; my?: number; guino?: boolean}> = ({x, y, t, s = 1, r = 0, boca = 'feliz', mx = 0, my = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <path d={GOTA_D} fill="url(#paGota)" stroke={L} strokeWidth={6} strokeLinejoin="round" />
    <path d="M-22 4 Q-24 -16 -10 -34" stroke="#fff" strokeWidth={7} fill="none" strokeLinecap="round" opacity={0.8} />
    <Cara t={t + x * 0.02} x={0} y={14} s={0.24} sep={66} mx={mx} my={my} boca={boca} />
  </g>
);

// Calu (cuerpo entero) colocado en x,y (pies) a escala s
const Calu: React.FC<{x: number; y: number; s: number; r?: number} & Pose> = ({x, y, s, r = 0, ...pose}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}><CaluCuerpo {...pose} /></g>
);

// ───────────────────────── objetos ─────────────────────────
// Haz de espaguetis secos (origen en el centro)
const Haz: React.FC<{x: number; y: number; s?: number; r?: number; n?: number; largo?: number}> = ({x, y, s = 1, r = 0, n = 11, largo = 300}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    {Array.from({length: n}, (_, i) => {
      const dx = (i - (n - 1) / 2) * 13, a = (rnd(i, 7) - 0.5) * 6;
      return <g key={i} transform={`rotate(${a})`}><line x1={dx} y1={-largo / 2} x2={dx} y2={largo / 2} stroke={L} strokeWidth={13} strokeLinecap="round" /><line x1={dx} y1={-largo / 2} x2={dx} y2={largo / 2} stroke={i % 3 ? AMB : '#FFD066'} strokeWidth={6} strokeLinecap="round" /></g>;
    })}
    <rect x={-n * 7 - 4} y={-16} width={n * 14 + 8} height={32} rx={8} fill={ROSA} stroke={L} strokeWidth={6} />
  </g>
);

// Plato hondo con pasta cocida (origen en el borde). lleno 0→1
const Plato: React.FC<{x: number; y: number; t: number; s?: number; lleno?: number; vapor?: number; seca?: boolean}> = ({x, y, t, s = 1, lleno = 1, vapor = 1, seca = false}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={150} rx={170} ry={22} fill="#000" opacity={0.3} />
    <path d="M-210 0 Q-190 150 0 150 Q190 150 210 0 Z" fill="#F4F1EA" stroke={L} strokeWidth={9} strokeLinejoin="round" />
    <path d="M-170 40 Q-150 120 -40 136" stroke="#fff" strokeWidth={12} fill="none" opacity={0.7} strokeLinecap="round" />
    <path d="M-190 60 Q0 100 190 60" stroke={ROSA} strokeWidth={10} fill="none" opacity={0.8} />
    <ellipse cx={0} cy={0} rx={210} ry={44} fill="#E7E2D6" stroke={L} strokeWidth={9} />
    {lleno > 0 ? (
      <g transform={`scale(${lerp(0.5, 1, lleno)})`}>
        {seca ? <Haz x={0} y={-30} r={78} s={0.9} n={10} largo={330} /> : (
          <g>
            <path d="M-180 4 C-170 -90 -90 -150 0 -150 C90 -150 170 -90 180 4 Q0 40 -180 4 Z" fill={COC} stroke={L} strokeWidth={8} strokeLinejoin="round" />
            {Array.from({length: 9}, (_, i) => {
              const yy = -120 + i * 14, ww = 60 + Math.sin((i / 8) * Math.PI) * 110;
              return <path key={i} d={`M${-ww} ${yy} q${ww / 3} -26 ${ww * 0.66} 0 t${ww * 0.66} 0 t${ww * 0.66} 0`} stroke={COC2} strokeWidth={7} fill="none" strokeLinecap="round" />;
            })}
            <path d="M-110 -100 Q-60 -140 10 -136" stroke="#fff" strokeWidth={10} fill="none" opacity={0.7} strokeLinecap="round" />
          </g>
        )}
      </g>
    ) : null}
    {vapor > 0 ? [0, 1, 2].map((i) => {
      const q = (t * 0.6 + i / 3) % 1;
      return <path key={i} d={`M${-70 + i * 70} ${-120 - q * 220} q-24 -30 0 -60 t0 -60`} stroke="#fff" strokeWidth={10} fill="none" strokeLinecap="round" opacity={vapor * 0.6 * Math.sin(q * Math.PI)} />;
    }) : null}
  </g>
);

// Báscula de cocina vista de frente (origen en el plato de pesar)
const Bascula: React.FC<{x: number; y: number; s?: number; valor: string; luz?: number; gorro?: number; t?: number}> = ({x, y, s = 1, valor, luz = 0, gorro = 0, t = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={182} rx={250} ry={26} fill="#000" opacity={0.3} />
    <path d="M-230 20 L230 20 L250 170 L-250 170 Z" fill="#F2EFE7" stroke={L} strokeWidth={9} strokeLinejoin="round" />
    <path d="M-222 30 L-238 160" stroke="#fff" strokeWidth={10} opacity={0.8} strokeLinecap="round" />
    <rect x={-120} y={52} width={240} height={96} rx={16} fill="#1C3A2E" stroke={L} strokeWidth={7} />
    {luz > 0 ? <rect x={-120} y={52} width={240} height={96} rx={16} fill="#7CF0C0" opacity={0.3 * luz} /> : null}
    <Txt x={30} y={124} s={70} c="#8CFFCB">{valor}</Txt>
    <Txt x={94} y={124} s={34} c="#8CFFCB" w={700}>g</Txt>
    <circle cx={180} cy={100} r={18} fill={ROSA} stroke={L} strokeWidth={5} />
    <ellipse cx={0} cy={14} rx={240} ry={30} fill="url(#paOlla)" stroke={L} strokeWidth={8} />
    {gorro > 0 ? (
      <g opacity={gorro}>
        <path d="M-80 90 Q-40 20 70 50 Q110 60 140 20" stroke="#fff" strokeWidth={0} fill="none" />
        <path d="M-150 30 Q-60 -110 120 -60 L170 -20 Q40 -30 -150 30 Z" fill="#5A7BD8" stroke={L} strokeWidth={7} strokeLinejoin="round" transform="translate(0 30)" />
        <circle cx={176} cy={8} r={20} fill="#fff" stroke={L} strokeWidth={5} />
        {[0, 1, 2].map((i) => { const q = (t * 0.7 + i / 3) % 1; return <Txt key={i} x={200 + q * 80} y={-40 - q * 120} s={44 + i * 6} c="#CFE0FF" o={Math.sin(q * Math.PI)}>z</Txt>; })}
      </g>
    ) : null}
  </g>
);

// Cuaderno abierto (origen en el centro). roto 0→1: se parte en dos
const Cuaderno: React.FC<{x: number; y: number; s?: number; r?: number; roto?: number; children?: React.ReactNode; cerrado?: number}> = ({x, y, s = 1, r = 0, roto = 0, children, cerrado = 0}) => {
  const ab = 1 - cerrado;
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
      <rect x={-300 + 10} y={-200 + 14} width={600} height={400} rx={20} fill="#000" opacity={0.25} />
      {[-1, 1].map((l) => (
        <g key={l} transform={`translate(${l * roto * 90} ${roto * 40}) rotate(${l * roto * 14})`}>
          <g transform={l > 0 ? `scale(${lerp(1, -1, cerrado)} 1)` : undefined}>
            <path d={l < 0 ? 'M0 -200 L-300 -190 L-300 190 L0 200 Z' : 'M0 -200 L300 -190 L300 190 L0 200 Z'} fill={l < 0 ? '#FFFDF4' : '#FBF6E6'} stroke={L} strokeWidth={8} strokeLinejoin="round" />
            {ab > 0.3 ? Array.from({length: 7}, (_, i) => <line key={i} x1={l * 24} x2={l * 280} y1={-140 + i * 48} y2={-140 + i * 48} stroke="#A9C8E2" strokeWidth={3} />) : null}
            {cerrado > 0.5 ? <rect x={0} y={-200} width={300} height={400} fill={ROSA2} stroke={L} strokeWidth={8} /> : null}
          </g>
        </g>
      ))}
      {roto > 0 ? <path d="M0 -200 L18 -120 L-14 -50 L16 30 L-12 110 L0 200" stroke={L} strokeWidth={7} fill="none" opacity={1 - roto * 0.3} /> : null}
      {ab > 0.5 ? <g transform={`translate(0 ${roto * 30})`}>{children}</g> : null}
      {Array.from({length: 8}, (_, i) => <circle key={i} cx={0} cy={-170 + i * 48} r={10} fill="none" stroke="#5A6C78" strokeWidth={6} />)}
    </g>
  );
};

// Paquete de pasta seca con ventana y etiqueta
const Paquete: React.FC<{x: number; y: number; s?: number; r?: number; brillo?: number}> = ({x, y, s = 1, r = 0, brillo = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <ellipse cx={0} cy={10} rx={150} ry={20} fill="#000" opacity={0.3} />
    <path d="M-120 0 L-120 -520 L120 -520 L120 0 Z" fill="#2F6FB5" stroke={L} strokeWidth={9} strokeLinejoin="round" />
    <path d="M120 -520 L160 -550 L160 -30 L120 0 Z" fill="#1A4785" stroke={L} strokeWidth={8} strokeLinejoin="round" />
    <path d="M-120 -520 L-80 -550 L160 -550 L120 -520 Z" fill="#4C8ED0" stroke={L} strokeWidth={8} strokeLinejoin="round" />
    <rect x={-88} y={-490} width={176} height={150} rx={18} fill="#FFF4D6" stroke={L} strokeWidth={6} />
    {Array.from({length: 9}, (_, i) => <line key={i} x1={-70 + i * 17} x2={-70 + i * 17} y1={-478} y2={-352} stroke={AMB} strokeWidth={7} strokeLinecap="round" />)}
    {brillo > 0 ? <rect x={-106} y={-318} width={212} height={292} rx={20} fill="#FFE9A8" opacity={0.7 * brillo} /> : null}
    <rect x={-96} y={-310} width={192} height={276} rx={16} fill={CREMA} stroke={L} strokeWidth={6} />
    <Txt x={0} y={-250} s={46} c={L}>SECA</Txt>
    <line x1={-76} x2={76} y1={-226} y2={-226} stroke={L} strokeWidth={4} />
    <Txt x={0} y={-160} s={62} c={ROJO}>371</Txt>
    <Txt x={0} y={-114} s={32} c={L} w={700}>kcal</Txt>
    <Txt x={0} y={-62} s={30} c="#5A6C78" w={700}>por 100 g</Txt>
  </g>
);

// Llamita de calorías
const Llama: React.FC<{x: number; y: number; t: number; s?: number}> = ({x, y, t, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s}) rotate(${Math.sin(t * 9 + x) * 4})`}>
    <path d="M0 -110 C30 -70 60 -40 52 0 C46 34 22 46 0 46 C-22 46 -46 34 -52 0 C-58 -36 -20 -50 -10 -80 C-4 -60 0 -46 10 -40 C14 -70 8 -90 0 -110 Z" fill="url(#paFuego)" stroke={L} strokeWidth={7} strokeLinejoin="round" />
    <path d="M0 -10 C14 0 18 14 12 26 C6 34 -6 34 -12 26 C-18 14 -10 4 0 -10 Z" fill="#FFF7C8" />
  </g>
);

// Lupa (origen en el centro del cristal)
const Lupa: React.FC<{x: number; y: number; s?: number; r?: number; R?: number; children?: React.ReactNode; id: string}> = ({x, y, s = 1, r = 0, R = 220, children, id}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <g transform={`rotate(40) translate(0 ${R + 20})`}><rect x={-34} y={0} width={68} height={260} rx={30} fill="#8A4A2A" stroke={L} strokeWidth={9} /><rect x={-20} y={20} width={14} height={200} rx={7} fill="#C77E52" /></g>
    <clipPath id={`paLu${id}`}><circle r={R} /></clipPath>
    <g clipPath={`url(#paLu${id})`}>{children}</g>
    <circle r={R} fill="#CFF6FF" opacity={0.12} />
    <path d={`M${-R * 0.6} ${-R * 0.35} A${R * 0.75} ${R * 0.75} 0 0 1 ${-R * 0.1} ${-R * 0.7}`} stroke="#fff" strokeWidth={16} fill="none" opacity={0.6} strokeLinecap="round" />
    <circle r={R} fill="none" stroke="#3A4A55" strokeWidth={30} />
    <circle r={R} fill="none" stroke={L} strokeWidth={8} />
    <circle r={R + 15} fill="none" stroke={L} strokeWidth={6} />
  </g>
);

// Interrogación grande
const Duda: React.FC<{x: number; y: number; k: number; s?: number; c?: string; r?: number}> = ({x, y, k, s = 1, c = ROJO, r = 0}) => {
  if (k <= 0) return null;
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s * back(k)})`}>
      <circle r={78} fill={CREMA} stroke={L} strokeWidth={8} />
      <Txt x={0} y={40} s={120} c={c}>?</Txt>
    </g>
  );
};

// Chispa / destello de un golpe
const Chispa: React.FC<{x: number; y: number; k: number; s?: number; c?: string}> = ({x, y, k, s = 1, c = '#FFF2B0'}) => {
  if (k <= 0 || k >= 1) return null;
  return (
    <g transform={`translate(${x} ${y}) rotate(${k * 90}) scale(${s * Math.sin(k * Math.PI)})`}>
      <path d="M0 -50 C8 -10 10 -8 50 0 C10 8 8 10 0 50 C-8 10 -10 8 -50 0 C-10 -8 -8 -10 0 -50 Z" fill={c} stroke={L} strokeWidth={5} strokeLinejoin="round" />
    </g>
  );
};

// Salpicadura de gotas turquesa que tapa la pantalla (transición)
const Chapuzon: React.FC<{k: number}> = ({k}) => {
  if (k <= 0) return null;
  return (
    <g>
      {Array.from({length: 16}, (_, i) => {
        const x = rnd(i, 51) * 1180 - 50, y0 = 2100, y1 = 300 + rnd(i, 52) * 1300;
        const q = clamp(k * 1.4 - rnd(i, 53) * 0.4);
        return <path key={i} d={GOTA_D} transform={`translate(${x} ${lerp(y0, y1, easeOut(q))}) scale(${2 + rnd(i, 54) * 3.5})`} fill={i % 2 ? TUR : '#2BB3BE'} stroke={L} strokeWidth={3} />;
      })}
      <rect x={0} y={0} width={1080} height={1920} fill="#2BB3BE" opacity={easeIn(prog(k, 0.55, 1))} />
    </g>
  );
};

// Burbujas que suben dentro de un rectángulo
const Burbus: React.FC<{t: number; x: number; y: number; w: number; h: number; n?: number; v?: number}> = ({t, x, y, w, h, n = 14, v = 1}) => (
  <g>
    {Array.from({length: n}, (_, i) => {
      const q = (t * (0.4 + rnd(i, 61) * 0.5) * v + rnd(i, 62)) % 1;
      return <circle key={i} cx={x + rnd(i, 63) * w + Math.sin(t * 3 + i) * 10} cy={y + h * (1 - q)} r={8 + rnd(i, 64) * 16} fill="#E8FFFB" fillOpacity={0.25} stroke="#E8FFFB" strokeWidth={4} opacity={0.8 * Math.sin(q * Math.PI)} />;
    })}
  </g>
);

// Vapor turquesa que sube
const Vapor: React.FC<{t: number; x: number; y: number; w: number; n?: number; alto?: number; o?: number}> = ({t, x, y, w, n = 7, alto = 500, o = 1}) => (
  <g>{Array.from({length: n}, (_, i) => { const q = (t * 0.32 + i / n) % 1; return <ellipse key={i} cx={x + (rnd(i, 71) - 0.5) * w + Math.sin(q * 5 + i) * 40} cy={y - q * alto} rx={70 + q * 110} ry={60 + q * 90} fill="url(#paVapor)" opacity={o * Math.sin(q * Math.PI)} />; })}</g>
);

// ───────────────────────── lugares ─────────────────────────
// El spa: pared de mosaico azul, ventana de luz cálida, rayo en diagonal, toalla rosa, planta, vapor y suelo de baldosa
const Spa: React.FC<{t: number; suelo?: number; dx?: number}> = ({t, suelo = 1560, dx = 0}) => (
  <g>
    <rect x={-900} y={-900} width={2880} height={3800} fill="url(#paSpa)" />
    <g transform={`translate(${dx * 0.4} 0)`}>
      <rect x={-900} y={430} width={2880} height={suelo - 430} fill="url(#paMosaico)" opacity={0.9} />
      <rect x={-900} y={-900} width={2880} height={1400} fill="#082238" opacity={0.55} />
      <rect x={-900} y={480} width={2880} height={26} fill="#0A2A44" opacity={0.7} />
      <path d="M760 1060 L760 700 A150 150 0 0 1 1060 700 L1060 1060 Z" fill="#FFE6A8" stroke={L} strokeWidth={10} />
      <path d="M910 560 L910 1060 M760 820 L1060 820" stroke="#C99A44" strokeWidth={12} />
      <path d="M760 1060 L1060 1060 L1080 1090 L740 1090 Z" fill="#E8D8B0" stroke={L} strokeWidth={7} />
      <rect x={-40} y={640} width={330} height={18} rx={9} fill="#C9D3DA" stroke={L} strokeWidth={6} />
      <path d={`M40 650 L220 650 L${226 + Math.sin(t * 1.4) * 8} 960 L${34 + Math.sin(t * 1.4 + 0.5) * 8} 960 Z`} fill={ROSA} stroke={L} strokeWidth={8} strokeLinejoin="round" />
      {[0, 1, 2].map((i) => <line key={i} x1={50} x2={214} y1={880 + i * 22} y2={880 + i * 22} stroke={ROSA2} strokeWidth={6} />)}
      <g transform="translate(130 1120)">
        {[-50, -20, 10, 40].map((a, i) => <path key={i} d="M0 0 C-20 -60 -10 -130 0 -170 C14 -120 18 -60 0 0 Z" fill={i % 2 ? '#3FAE5A' : '#2C7F40'} stroke={L} strokeWidth={6} transform={`rotate(${a + Math.sin(t * 1.2 + i) * 4})`} />)}
        <path d="M-60 0 L60 0 L46 90 L-46 90 Z" fill="#E8D8B0" stroke={L} strokeWidth={7} strokeLinejoin="round" />
      </g>
    </g>
    <path d="M760 560 L1060 560 L560 2000 L-200 2000 Z" fill="url(#paRayo)" />
    {Array.from({length: 12}, (_, i) => (
      <circle key={i} cx={300 + rnd(i, 81) * 700 + Math.sin(t * 0.7 + i) * 30} cy={((rnd(i, 82) * 1300 - t * (18 + rnd(i) * 20)) % 1300 + 1300) % 1300 + 500} r={3 + rnd(i, 83) * 4} fill="#FFF2C4" opacity={0.35} />
    ))}
    <rect x={-900} y={suelo} width={2880} height={900} fill="url(#paAzulejo)" />
    <rect x={-900} y={suelo} width={2880} height={900} fill="#0B3352" opacity={0.35} />
    <rect x={-900} y={suelo - 8} width={2880} height={20} fill="#E8F4F6" stroke={L} strokeWidth={6} />
  </g>
);

// La olla-spa en corte: paredes de acero, agua turquesa, burbujas. Los bañistas van en children (detrás del agua de delante)
const Olla: React.FC<{t: number; x: number; y: number; w: number; h: number; nivel?: number; hierve?: number; children?: React.ReactNode; fuego?: boolean}> = ({t, x, y, w, h, nivel = 0.3, hierve = 1, children, fuego = true}) => {
  const yA = y + h * nivel;
  const ola = Array.from({length: 13}, (_, i) => `${i ? 'L' : 'M'}${(x + (w * i) / 12).toFixed(0)} ${(yA + Math.sin(i * 1.3 + t * 4) * 8 * hierve).toFixed(1)}`).join(' ');
  const asa = (l: number) => (l < 0 ? `M${x - 26} ${y + 60} q-90 0 -90 50 q0 40 90 40` : `M${x + w + 26} ${y + 60} q90 0 90 50 q0 40 -90 40`);
  return (
    <g>
      {fuego ? <g>
        <rect x={x - 30} y={y + h + 20} width={w + 60} height={50} rx={12} fill="#2A2F36" stroke={L} strokeWidth={8} />
        {Array.from({length: 7}, (_, i) => <Llama key={i} x={x + 40 + (i * (w - 80)) / 6} y={y + h + 18} t={t + i} s={0.5 + 0.08 * Math.sin(t * 8 + i)} />)}
      </g> : null}
      {[-1, 1].map((l) => <path key={l} d={asa(l)} fill="none" stroke={L} strokeWidth={30} strokeLinecap="round" />)}
      {[-1, 1].map((l) => <path key={`a${l}`} d={asa(l)} fill="none" stroke="#C9D3DA" strokeWidth={16} strokeLinecap="round" />)}
      <path d={`M${x - 26} ${y} L${x - 26} ${y + h + 26} L${x + w + 26} ${y + h + 26} L${x + w + 26} ${y}`} fill="url(#paOlla)" stroke={L} strokeWidth={10} strokeLinejoin="round" />
      <rect x={x} y={y} width={w} height={h} fill="#0C3A4C" />
      <rect x={x} y={y} width={w} height={h} fill="url(#paMosaico)" opacity={0.35} />
      <path d={`${ola} L${x + w} ${y + h} L${x} ${y + h} Z`} fill="url(#paAgua)" />
      {children}
      <path d={`${ola} L${x + w} ${y + h} L${x} ${y + h} Z`} fill="#2BB3BE" opacity={0.42} />
      <path d={ola} stroke="#D8FFF8" strokeWidth={8} fill="none" strokeLinecap="round" />
      <Burbus t={t} x={x + 20} y={yA + 20} w={w - 40} h={y + h - yA - 30} n={Math.round(8 + 10 * hierve)} v={0.6 + hierve} />
      <rect x={x - 34} y={y - 22} width={w + 68} height={34} rx={14} fill="#DCE6EC" stroke={L} strokeWidth={9} />
      <rect x={x - 26} y={y - 14} width={w + 52} height={8} rx={4} fill="#fff" opacity={0.8} />
      <Vapor t={t} x={x + w / 2} y={y - 40} w={w * 0.8} n={6} alto={480} o={0.9} />
    </g>
  );
};

type Luz = 'noche' | 'calida' | 'dia';
// La cocina de Calu: pared, ventana con luna o sol, reloj, lámpara, nevera con imanes y encimera de madera
const Cocina: React.FC<{t: number; luz: Luz; mezcla?: number; encimera?: number; reloj?: number; nevera?: boolean}> = ({t, luz, mezcla = 0, encimera = 1300, reloj = 0, nevera = true}) => {
  const bg = luz === 'noche' ? 'url(#paNoche)' : luz === 'calida' ? 'url(#paCalida)' : 'url(#paDia)';
  const oscura = luz === 'noche' && mezcla < 0.5;
  const cristal = luz === 'dia' ? '#BFEFFF' : oscura ? '#1C2E5C' : '#3A2A5A';
  return (
    <g>
      <rect x={-900} y={-900} width={2880} height={3800} fill={bg} />
      {mezcla > 0 ? <rect x={-900} y={-900} width={2880} height={3800} fill="url(#paCalida)" opacity={mezcla} /> : null}
      <rect x={-900} y={560} width={2880} height={encimera - 560} fill="url(#paAzulejo)" opacity={oscura ? 0.22 : 0.4} />
      <g transform="translate(150 720)">
        <rect x={-150} y={-170} width={300} height={340} rx={16} fill={cristal} stroke={L} strokeWidth={10} />
        {luz === 'dia' ? <circle cx={50} cy={-60} r={56} fill="#FFE27A" stroke={L} strokeWidth={6} /> : <g><circle cx={50} cy={-70} r={48} fill="#FFF4C8" stroke={L} strokeWidth={6} /><circle cx={72} cy={-84} r={40} fill={cristal} /></g>}
        {luz !== 'dia' ? [0, 1, 2, 3].map((i) => <circle key={i} cx={-110 + rnd(i, 91) * 220} cy={-130 + rnd(i, 92) * 240} r={4} fill="#fff" opacity={0.7} />) : null}
        <path d="M0 -170 L0 170 M-150 0 L150 0" stroke={L} strokeWidth={10} />
        <path d={`M-170 -190 Q${-120 + Math.sin(t) * 6} 0 -176 190 L-196 190 L-196 -190 Z`} fill={ROSA} stroke={L} strokeWidth={6} />
      </g>
      <g transform="translate(560 640)">
        <circle r={78} fill={CREMA} stroke={L} strokeWidth={9} />
        {Array.from({length: 12}, (_, i) => { const a = (i / 12) * Math.PI * 2; return <line key={i} x1={Math.sin(a) * 58} y1={-Math.cos(a) * 58} x2={Math.sin(a) * 66} y2={-Math.cos(a) * 66} stroke={L} strokeWidth={5} />; })}
        <line x1={0} y1={0} x2={Math.sin(((600 + reloj * 10) / 720) * Math.PI * 2) * 34} y2={-Math.cos(((600 + reloj * 10) / 720) * Math.PI * 2) * 34} stroke={L} strokeWidth={9} strokeLinecap="round" />
        <line x1={0} y1={0} x2={Math.sin((reloj / 60) * Math.PI * 2) * 54} y2={-Math.cos((reloj / 60) * Math.PI * 2) * 54} stroke={L} strokeWidth={6} strokeLinecap="round" />
        <circle r={8} fill={L} />
      </g>
      <g transform="translate(560 430)">
        <line x1={0} y1={-500} x2={0} y2={-10} stroke={L} strokeWidth={6} />
        {!oscura ? <path d={`M-70 40 L70 40 L340 ${encimera - 430} L-340 ${encimera - 430} Z`} fill="#FFE9A8" opacity={0.13} /> : null}
        <path d="M-70 40 Q0 -40 70 40 Z" fill={AMB} stroke={L} strokeWidth={7} />
        <circle cx={0} cy={44} r={16} fill={oscura ? '#7A6A4A' : '#FFF4C8'} stroke={L} strokeWidth={5} />
      </g>
      {nevera ? <g transform={`translate(900 ${encimera})`}>
        <rect x={-150} y={-760} width={330} height={800} rx={30} fill={oscura ? '#9FB2CE' : '#F2EFE7'} stroke={L} strokeWidth={10} />
        <line x1={-150} x2={180} y1={-500} y2={-500} stroke={L} strokeWidth={8} />
        <rect x={-120} y={-470} width={18} height={140} rx={9} fill="#5A6C78" stroke={L} strokeWidth={4} />
        <rect x={-120} y={-680} width={18} height={110} rx={9} fill="#5A6C78" stroke={L} strokeWidth={4} />
        <circle cx={-20} cy={-640} r={20} fill={ROJO} stroke={L} strokeWidth={5} /><rect x={30} y={-700} width={50} height={40} rx={8} fill={AMB} stroke={L} strokeWidth={5} /><circle cx={0} cy={-380} r={18} fill={VERDE} stroke={L} strokeWidth={5} />
      </g> : null}
      <rect x={-900} y={encimera + 40} width={2880} height={1200} fill="url(#paFrente)" stroke={L} strokeWidth={9} />
      {[-200, 300, 800].map((xx) => <g key={xx}><rect x={xx - 200} y={encimera + 90} width={400} height={300} rx={14} fill="#6E3E1E" stroke={L} strokeWidth={6} /><circle cx={xx} cy={encimera + 140} r={14} fill={AMB} stroke={L} strokeWidth={5} /></g>)}
      <rect x={-900} y={encimera} width={2880} height={50} fill="url(#paMadera)" stroke={L} strokeWidth={9} />
      <path d={`M-900 ${encimera + 10} L1980 ${encimera + 10}`} stroke="#FFE2B0" strokeWidth={5} opacity={0.6} />
    </g>
  );
};

// Cámara por planos: cada plano [desde, z, fx, fy]; el paso entre planos es un corte rápido (0,2 s)
const planos = (t: number, ps: [number, number, number, number][], tr = 0.2) => {
  let z = ps[0][1], fx = ps[0][2], fy = ps[0][3];
  for (let i = 1; i < ps.length; i++) { const k = ease(prog(t, ps[i][0], ps[i][0] + tr)); z = lerp(z, ps[i][1], k); fx = lerp(fx, ps[i][2], k); fy = lerp(fy, ps[i][3], k); }
  return {z, fx, fy};
};

// Báscula de bolsillo (en la mano)
const BasculaMini: React.FC<{valor?: string}> = ({valor = '0'}) => (
  <g transform="rotate(-12)">
    <rect x={-70} y={-50} width={140} height={100} rx={18} fill="#F2EFE7" stroke={L} strokeWidth={9} />
    <rect x={-48} y={-30} width={96} height={44} rx={8} fill="#1C3A2E" stroke={L} strokeWidth={5} />
    <Txt x={0} y={4} s={34} c="#8CFFCB">{valor}</Txt>
  </g>
);

// Móvil pequeño en la mano de Calu
const MovilMano: React.FC<{luz?: number}> = ({luz = 0}) => (
  <g transform="rotate(-8)">
    {luz > 0 ? <rect x={-70} y={-120} width={140} height={240} rx={30} fill="#7CF0C0" opacity={0.35 * luz} /> : null}
    <rect x={-52} y={-100} width={104} height={200} rx={20} fill={L} />
    <rect x={-44} y={-86} width={88} height={172} rx={12} fill="#F7F3E8" />
    <rect x={-44} y={-86} width={88} height={34} fill={K.camiseta} />
    <rect x={-32} y={-38} width={64} height={22} rx={6} fill={AMB} /><rect x={-32} y={-8} width={64} height={22} rx={6} fill="#7CF0C0" />
    <path d="M-14 40 L18 52 L-14 64 Z" fill={K.camiseta} />
  </g>
);

// Mesa vista desde arriba (madera con vetas y mantel)
const MesaArriba: React.FC<{t: number; tono?: string}> = ({t, tono = '#3A7A8A'}) => (
  <g>
    <rect x={-900} y={-900} width={2880} height={3800} fill="url(#paMadera)" />
    {Array.from({length: 22}, (_, i) => <path key={i} d={`M-300 ${-200 + i * 110} q300 ${20 + rnd(i, 5) * 30} 700 0 t700 0 t700 0`} stroke="#A9692F" strokeWidth={4 + rnd(i, 6) * 4} fill="none" opacity={0.45} />)}
    {Array.from({length: 9}, (_, i) => <line key={`r${i}`} x1={-900} x2={1980} y1={-160 + i * 250} y2={-160 + i * 250} stroke="#7A4A22" strokeWidth={6} opacity={0.6} />)}
    <rect x={-300} y={1480} width={1700} height={700} fill={tono} opacity={0.9} />
    {Array.from({length: 18}, (_, i) => <line key={`m${i}`} x1={-300 + i * 100} x2={-300 + i * 100} y1={1480} y2={2200} stroke="#fff" strokeWidth={10} opacity={0.18} />)}
    <rect x={-300} y={1480} width={1700} height={16} fill="#fff" opacity={0.3} />
    {[0, 1, 2].map((i) => { const q = (t * 0.25 + i / 3) % 1; return <circle key={i} cx={200 + i * 320 + Math.sin(t + i) * 30} cy={500 + q * 900} r={5} fill="#FFF2C4" opacity={0.4 * Math.sin(q * Math.PI)} />; })}
  </g>
);

// Corte del interior de un espagueti: cueva ámbar con muro de proteína alrededor
const Interior: React.FC<{t: number; cx?: number; cy?: number; R?: number; grietas?: number; agua?: number}> = ({t, cx = 540, cy = 1060, R = 600, grietas = 0, agua = 0}) => (
  <g>
    <rect x={-900} y={-900} width={2880} height={3800} fill="#2A1404" />
    {Array.from({length: 10}, (_, i) => <circle key={i} cx={rnd(i, 3) * 1080} cy={rnd(i, 4) * 1920} r={4 + rnd(i, 5) * 6} fill="#FFD27A" opacity={0.2} />)}
    <circle cx={cx} cy={cy} r={R} fill="url(#paCueva)" stroke={L} strokeWidth={12} />
    {agua > 0 ? <circle cx={cx} cy={cy} r={R} fill="#7FD8E6" opacity={0.28 * agua} /> : null}
    <circle cx={cx} cy={cy} r={R - 50} fill="none" stroke="#C47A18" strokeWidth={96} />
    {Array.from({length: 44}, (_, i) => {
      const a = (i / 44) * Math.PI * 2, a2 = ((i + 0.5) / 44) * Math.PI * 2, r1 = R - 98, r2 = R - 2, rm = R - 50;
      return <g key={i}><line x1={cx + Math.cos(a) * r1} y1={cy + Math.sin(a) * r1} x2={cx + Math.cos(a) * r2} y2={cy + Math.sin(a) * r2} stroke="#7A4410" strokeWidth={6} /><line x1={cx + Math.cos(a) * rm} y1={cy + Math.sin(a) * rm} x2={cx + Math.cos(a2) * rm} y2={cy + Math.sin(a2) * rm} stroke="#7A4410" strokeWidth={5} /></g>;
    })}
    <circle cx={cx} cy={cy} r={R - 100} fill="none" stroke={L} strokeWidth={8} />
    {grietas > 0 ? [0.4, 2.1, 3.9, 5.2].map((a, i) => (
      <path key={i} d={`M${cx + Math.cos(a) * (R - 100)} ${cy + Math.sin(a) * (R - 100)} l${Math.cos(a) * 40 + 18} ${Math.sin(a) * 40 - 14} l${Math.cos(a) * 40 - 20} ${Math.sin(a) * 40 + 10}`} stroke={L} strokeWidth={8} fill="none" strokeLinecap="round" strokeDasharray="200" strokeDashoffset={(1 - grietas) * 200} />
    )) : null}
    {Array.from({length: 8}, (_, i) => <circle key={`p${i}`} cx={cx + (rnd(i, 21) - 0.5) * R * 1.2 + Math.sin(t + i) * 12} cy={cy + (rnd(i, 22) - 0.5) * R * 1.2 + Math.cos(t * 0.8 + i) * 12} r={5} fill="#FFF6D0" opacity={0.4} />)}
  </g>
);

// Malla de granos apretados (hexagonal) dentro del círculo
const HEX: P[] = (() => {
  const out: P[] = [];
  for (let fila = -4; fila <= 4; fila++) for (let col = -4; col <= 4; col++) {
    const x = 540 + col * 124 + (fila % 2 ? 62 : 0), y = 1060 + fila * 108;
    if (Math.hypot(x - 540, y - 1060) < 420) out.push({x, y});
  }
  return out;
})();

// ───────────────────────── escenas ─────────────────────────
// El primer plano del reel (lo reutiliza el CTA para volver al principio)
const Gancho: React.FC<{t: number; f: number; t1: number; t2: number; t3: number; t4: number}> = ({t, f, t1, t2, t3, t4}) => {
  const p230 = golpe(t, t2, 0.45), p100 = golpe(t, t1, 0.45);
  const dudar = ease(prog(t, t3 - 0.12, t3 + 0.12));
  const bal = Math.sin((t - t3) * 9) * dudar;
  const sac = golpe(t, t4, 0.55) * Math.sin(t * 40) * 4;
  const lleno = lerp(0.72, 1, back(prog(t, t2 - 0.05, t2 + 0.3)));
  const mira = t < t2 - 0.2 ? {x: -0.9, y: 0.3} : t < t3 - 0.12 ? {x: 0.9, y: 0.3} : {x: Math.sin((t - t3) * 9) * 0.9, y: 0};
  const rasca = t > t2 + 0.25 && t < t3 - 0.12;
  const manoD: P = dudar > 0 ? {x: lerp(200, 250, dudar), y: lerp(-560, -690, dudar) - bal * 50} : rasca ? {x: 110, y: -960 + Math.sin(t * 20) * 14} : {x: 210, y: -560};
  const manoI: P = dudar > 0 ? {x: lerp(-180, -250, dudar), y: lerp(-520, -690, dudar) + bal * 50} : {x: -190, y: -520};
  return (
    <g>
      <Spa t={t} />
      <rect x={630} y={1290} width={460} height={290} rx={18} fill="url(#paAzulejo)" stroke={L} strokeWidth={9} />
      <rect x={620} y={1270} width={480} height={36} rx={12} fill="#E8F4F6" stroke={L} strokeWidth={8} />
      <g transform={`rotate(${-sac} 860 1270)`}><Plato x={860} y={1130} t={t} s={1} lleno={lleno} vapor={t >= t2 ? 1 : 0.35} /></g>
      <g transform={`rotate(${sac} 260 1200)`}>
        <Olla t={t} x={50} y={1010} w={420} h={400} nivel={0.42}>
          <Espagui x={145} y={1360} s={0.6} t={t} r={-8 + Math.sin(t * 2) * 3} boca="feliz" mx={0.5} />
          <Espagui x={262} y={1372} s={0.64} t={t + 1} r={Math.sin(t * 2 + 1) * 3} boca={t >= t2 ? 'o' : 'feliz'} mx={t >= t2 ? 1 : 0.3} />
          <Espagui x={378} y={1360} s={0.6} t={t + 2} r={8 + Math.sin(t * 2 + 2) * 3} boca="feliz" mx={-0.4} />
        </Olla>
      </g>
      <Letrero x={260} y={830 + Math.sin(t * 1.5) * 6} texto="100 g" s={1 + p100 * 0.2} r={-4 + Math.sin(t * 1.3) * 2} cuerda={110} tam={100} />
      <Letrero x={860} y={810 + Math.sin(t * 1.5 + 1) * 6} texto="230 g" s={(t < t2 ? 0.8 : 1.05) + p230 * 0.25} r={4 + Math.sin(t * 1.2) * 2} cuerda={110} tam={100} c={t >= t2 ? '#BFF5EA' : CREMA} />
      {[0, 1].map((i) => { const q = ((t * 0.9 + i * 0.5) % 1); return <Gotita key={i} x={180 + i * 170} y={1180 - Math.sin(q * Math.PI) * 220} t={t} s={0.45} r={q * 200 - 100} boca="risa" />; })}
      <Calu x={560} y={1610} s={0.55} frame={f} mira={mira} boca={dudar > 0.5 ? 'o' : 'seria'} cejas={dudar > 0.5 ? -0.7 : 0.4} cabeza={rasca ? -9 : bal * 6} manoI={manoI} manoD={manoD} enManoD={dudar < 0.5 && !rasca ? <BasculaMini valor="?" /> : undefined} />
      <Chispa x={860} y={1000} k={prog(t, t2, t2 + 0.4)} s={1.4} />
      <Chispa x={260} y={1000} k={prog(t, t1 + 0.05, t1 + 0.45)} s={1.1} />
    </g>
  );
};

// e0 · «Cien gramos de pasta se convierten en doscientos treinta. ¿Cuáles cuentas?»
const EscGancho: React.FC<E> = ({t, d, c, f}) => {
  const t1 = c('Cien'), t2 = c('doscientos'), t3 = c('Cuáles'), t4 = c('cuentas');
  const cam = planos(t, [[0, 1.3, 330, 1130], [t2 - 0.12, 1.3, 760, 1110], [t3 - 0.15, 1.0, 540, 1000]]);
  return (
    <g>
      <LuzDefs /><PaDefs />
      <Cam z={cam.z * (1 + 0.03 * prog(t, 0, d))} fx={cam.fx + t * 12} fy={cam.fy}>
        <Gancho t={t} f={f} t1={t1} t2={t2} t3={t3} t4={t4} />
      </Cam>
      <Chapuzon k={prog(t, d - 0.3, d)} />
    </g>
  );
};

// e1 · «Verás qué se cuela en el espagueti y cambia tu cuenta.»
const EscCuela: React.FC<E> = ({t, d, c, f}) => {
  const tV = c('Verás'), tCu = c('cuela'), tCa = c('cambia'), tCt = c('cuenta');
  const lupaK = easeOut(prog(t, tV - 0.05, tV + 0.3));
  const salta = prog(t, tCu - 0.15, tCu + 0.3);
  const dentro = t > tCu + 0.3;
  const poro: P = {x: 598, y: 1230};
  const g2 = arco({x: 800, y: 1400}, poro, 260, ease(salta));
  const cam = planos(t, [[0, 1.0, 540, 1000], [tCu - 0.3, 1.7, 600, 1180], [tCa - 0.1, 1.05, 560, 1020]]);
  const fin = easeIn(prog(t, d - 0.3, d));
  const lx = lerp(-260, poro.x, lupaK), ly = lerp(1500, poro.y, lupaK);
  const sacude = golpe(t, tCt, 0.5);
  const sorpresa = golpe(t, tCu + 0.3, 0.6);
  return (
    <g>
      <LuzDefs /><PaDefs />
      <Cam z={cam.z} fx={cam.fx} fy={cam.fy}>
        <Spa t={t + 3} suelo={1700} />
        <Letrero x={250} y={900} texto="SECA" s={0.7} r={-5 + Math.sin(t * 1.4) * 2} cuerda={80} tam={80} c={AMB} />
        <rect x={-900} y={1330} width={2880} height={40} fill="#E8F4F6" stroke={L} strokeWidth={8} />
        <rect x={-900} y={1370} width={2880} height={800} fill="url(#paAgua)" />
        <Espagui x={560} y={1560} s={1.15} t={t} boca={dentro ? 'o' : 'feliz'} mx={salta > 0 && !dentro ? 0.9 : dentro ? 0.6 : -0.2} my={dentro ? 0.5 : 0} manoI={{x: -110, y: -300 - sorpresa * 60}} manoD={{x: 120, y: -330 - sorpresa * 80}} r={sorpresa * 4} />
        {[[598, 1230], [524, 1150], [598, 1090], [528, 1300]].map(([x, y], i) => <ellipse key={i} cx={x} cy={y} rx={9} ry={6} fill="#7A4410" stroke={L} strokeWidth={3} />)}
        {dentro ? <circle cx={poro.x} cy={poro.y} r={20 + golpe(t, tCu + 0.3, 0.4) * 50} fill="none" stroke={TUR} strokeWidth={8} opacity={golpe(t, tCu + 0.3, 0.4)} /> : null}
        <rect x={-900} y={1400} width={2880} height={800} fill="#2BB3BE" opacity={0.45} />
        <path d={`M-900 1400 ${Array.from({length: 30}, (_, i) => `L${-900 + i * 100} ${1400 + Math.sin(i + t * 4) * 8}`).join(' ')}`} stroke="#D8FFF8" strokeWidth={8} fill="none" />
        <Burbus t={t} x={-50} y={1420} w={1100} h={400} n={12} />
        <Gotita x={260} y={1410 + Math.sin(t * 3) * 8} t={t} s={0.9} mx={0.8} my={-0.6} boca={dentro ? 'risa' : 'feliz'} />
        <Gotita x={420} y={1450 + Math.sin(t * 3 + 1) * 8} t={t + 1} s={0.75} mx={0.6} my={-0.6} boca="o" />
        {salta < 1 ? <Gotita x={g2.x} y={g2.y} t={t + 2} s={lerp(0.9, 0.25, easeIn(salta))} r={salta * 60} mx={-0.8} my={-0.3} boca={salta > 0 ? 'risa' : 'feliz'} /> : null}
        <Lupa id="e1" x={lx} y={ly} R={170} s={1 + fin * 9} r={-10}>
          <rect x={-200} y={-200} width={400} height={400} fill="#F7C258" />
          {Array.from({length: 10}, (_, i) => <line key={i} x1={-200 + i * 44} y1={-200} x2={-200 + i * 44} y2={200} stroke="#E0A030" strokeWidth={12} opacity={0.6} />)}
          <ellipse cx={0} cy={0} rx={34} ry={24} fill="#7A4410" stroke={L} strokeWidth={6} />
          <ellipse cx={-110} cy={-120} rx={26} ry={18} fill="#7A4410" stroke={L} strokeWidth={5} />
          <ellipse cx={100} cy={110} rx={22} ry={16} fill="#7A4410" stroke={L} strokeWidth={5} />
          {salta > 0.6 && salta < 1 ? <Gotita x={lerp(140, 0, (salta - 0.6) / 0.4)} y={lerp(-60, 0, (salta - 0.6) / 0.4)} t={t} s={lerp(1.1, 0.3, (salta - 0.6) / 0.4)} boca="risa" mx={-1} /> : null}
          {dentro ? <path d={`M0 0 L${-60 - (t - tCu) * 40} 60`} stroke={TUR} strokeWidth={18} strokeLinecap="round" opacity={0.8} /> : null}
        </Lupa>
        <g transform={`translate(${Math.sin(t * 50) * 8 * sacude} 0)`}>
          <Cuaderno x={850} y={760} s={0.42 * back(prog(t, tCa - 0.2, tCa + 0.1))} r={8}>
            <Txt x={-150} y={20} s={110} c={L}>371</Txt>
            <Txt x={150} y={40} s={170} c={ROJO}>?</Txt>
          </Cuaderno>
        </g>
      </Cam>
    </g>
  );
};

// e2 · «Seca, la pasta es dura y casi sin agua.»
const EscSeca: React.FC<E> = ({t, d, c}) => {
  const tPa = c('pasta'), tDu = c('dura'), tCa = c('casi'), tAg = c('agua');
  const cam = planos(t, [[0, 1.0, 540, 1060], [tCa - 0.12, 1.6, 690, 1010]]);
  const entra = 1 + 0.25 * (1 - easeOut(prog(t, 0, 0.35)));
  const empuja = golpe(t, tDu, 0.5);
  const temb = empuja * Math.sin(t * 60) * 6;
  const rueda = ease(prog(t, tCa, tAg));
  const chorro = prog(t, d - 0.35, d);
  return (
    <g>
      <LuzDefs /><PaDefs />
      <Cam z={cam.z * entra} fx={cam.fx + temb} fy={cam.fy}>
        <Interior t={t} grietas={ease(prog(t, tDu, tDu + 0.25))} />
        {HEX.map((p, i) => <Grano key={i} x={p.x + Math.sin(t * 6 + i) * 2} y={p.y} t={t + i * 0.3} s={0.98} ap={0.25 + empuja * 0.7} boca={i % 3 ? 'triste' : 'o'} mx={(rnd(i, 9) - 0.5) * 1.6} my={rnd(i, 8) - 0.5} r={(rnd(i, 7) - 0.5) * 20} />)}
        <Gotita x={478} y={1006} t={t} s={0.28} boca="triste" />
        <Gotita x={lerp(726, 700, rueda)} y={lerp(1166, 1250, rueda)} t={t + 1} s={lerp(0.28, 0.5, rueda)} r={rueda * 360 + (t > tAg ? Math.sin(t * 14) * 12 : 0)} boca={t > tAg ? 'triste' : 'o'} mx={t > tAg ? 0 : 0.5} my={0.3} />
        {t > tAg ? [-1, 1].map((l) => <path key={l} d={`M${700 + l * 30} 1205 q${l * 18} -16 ${l * 30} -6`} stroke={L} strokeWidth={5} fill="none" strokeLinecap="round" />) : null}
        <Rot x={780} y={560} ax={664} ay={740} k={t < tCa - 0.12 ? prog(t, tPa - 0.1, tPa + 0.2) : 0}>almidón</Rot>
        {Array.from({length: 6}, (_, i) => { const q = prog(t, tDu + i * 0.04, tDu + 0.5); return q > 0 && q < 1 ? <circle key={i} cx={540 + Math.cos(i) * (200 + q * 300)} cy={1060 + Math.sin(i) * (200 + q * 300)} r={10 * (1 - q)} fill="#FFF1C9" /> : null; })}
        {chorro > 0 ? <path d={`M1160 900 Q900 980 ${lerp(1160, 560, chorro)} ${lerp(900, 1080, chorro)}`} stroke={GOTA} strokeWidth={70} fill="none" strokeLinecap="round" opacity={0.9} /> : null}
      </Cam>
    </g>
  );
};

// e3 · «En la olla, sus granitos de almidón empiezan a beber.»
const EscBeber: React.FC<E> = ({t, d, c}) => {
  const tOl = c('olla'), tGr = c('granitos'), tAl = c('almidón'), tEm = c('empiezan'), tBe = c('beber');
  const dentro = t >= tGr - 0.1;
  const pop = golpe(t, tOl + 0.15, 0.4);
  const bub = prog(t, 0, tOl + 0.15);
  const bebe = ease(prog(t, tEm, tBe + 0.35));
  const cam = dentro ? {z: lerp(1.25, 1.0, easeOut(prog(t, tGr - 0.1, tGr + 0.25))), fx: 540, fy: 1060} : {z: 1 + 0.04 * prog(t, 0, tGr), fx: 540, fy: 1000};
  const hipo = golpe(t, d - 0.25, 0.25);
  return (
    <g>
      <LuzDefs /><PaDefs />
      <Cam z={cam.z} fx={cam.fx} fy={cam.fy}>
        {!dentro ? (
          <g>
            <Spa t={t + 6} />
            <Olla t={t} x={110} y={760} w={860} h={700} nivel={0.47} hierve={1.6}>
              <Espagui x={380} y={1500} s={0.95} t={t} r={-6 + Math.sin(t * 3) * 3} boca="risa" mx={0.6} my={0.3} manoI={{x: -120, y: -380}} manoD={{x: 130, y: -400}} mojado={1} />
              {bub < 1 ? <circle cx={720} cy={lerp(1400, 1100, bub)} r={lerp(20, 60, bub)} fill="#E8FFFB" fillOpacity={0.3} stroke="#fff" strokeWidth={6} /> : null}
            </Olla>
            {pop > 0 ? Array.from({length: 8}, (_, i) => { const a = (i / 8) * Math.PI * 2; return <line key={i} x1={720 + Math.cos(a) * (40 + (1 - pop) * 60)} y1={1090 + Math.sin(a) * (40 + (1 - pop) * 60)} x2={720 + Math.cos(a) * (70 + (1 - pop) * 80)} y2={1090 + Math.sin(a) * (70 + (1 - pop) * 80)} stroke="#fff" strokeWidth={8} strokeLinecap="round" opacity={pop} />; }) : null}
            <Lupa id="e3" x={740} y={1260} R={150} r={-20}>
              <rect x={-200} y={-200} width={400} height={400} fill="#F2B33D" />
              <Grano x={-50} y={-10} t={t} s={0.9} boca="o" />
              <Grano x={80} y={70} t={t + 1} s={0.8} boca="o" />
              <Gotita x={110} y={-80} t={t} s={0.5} boca="risa" mx={-1} />
            </Lupa>
          </g>
        ) : (
          <g>
            <Interior t={t} agua={bebe} R={640} />
            {[{x: 330, y: 1000, s: 1.5}, {x: 700, y: 900, s: 1.35}, {x: 560, y: 1280, s: 1.45}].map((g, i) => {
              const h = bebe * (0.55 + i * 0.1) + golpe(t, tBe + i * 0.08, 0.3) * 0.15;
              const gota: P = {x: lerp(i === 1 ? 1100 : -60, g.x + (i === 1 ? 120 : -130) * g.s, ease(prog(t, tGr + i * 0.2, tEm + i * 0.15))), y: lerp(g.y - 260, g.y - 40 * g.s, ease(prog(t, tGr + i * 0.2, tEm + i * 0.15)))};
              const ya = t > tBe + 0.3 + i * 0.1;
              return (
                <g key={i}>
                  {!ya ? <path d={`M${g.x + (i === 1 ? 30 : -30)} ${g.y + 10} Q${(g.x + gota.x) / 2} ${g.y - 120} ${gota.x} ${gota.y}`} stroke={L} strokeWidth={18} fill="none" strokeLinecap="round" opacity={prog(t, tEm - 0.1, tEm + 0.1)} /> : null}
                  {!ya ? <path d={`M${g.x + (i === 1 ? 30 : -30)} ${g.y + 10} Q${(g.x + gota.x) / 2} ${g.y - 120} ${gota.x} ${gota.y}`} stroke={ROSA} strokeWidth={9} fill="none" strokeLinecap="round" strokeDasharray="12 10" strokeDashoffset={-t * 80} opacity={prog(t, tEm - 0.1, tEm + 0.1)} /> : null}
                  <Grano x={g.x} y={g.y} t={t + i} s={g.s} hinch={h} boca={t > tBe ? 'feliz' : 'o'} mx={i === 1 ? 0.8 : -0.8} my={-0.5} ap={-golpe(t, d - 0.25, 0.25) * (i === 0 ? 1 : 0)} />
                  {!ya ? <Gotita x={gota.x} y={gota.y} t={t + i * 0.5} s={lerp(0.9, 0.6, bebe) * (i === 1 ? 1 : 0.9)} boca="risa" mx={i === 1 ? -1 : 1} r={Math.sin(t * 6 + i) * 10} /> : null}
                </g>
              );
            })}
            <Rot x={760} y={560} ax={680} ay={800} k={prog(t, tAl - 0.1, tAl + 0.2)}>almidón</Rot>
            {hipo > 0 ? <Txt x={250} y={760} s={64} c={CREMA} o={hipo}>¡hip!</Txt> : null}
          </g>
        )}
      </Cam>
    </g>
  );
};

// e4 · «¿Cuánto puede beber un solo espagueti?»
const EscCuanto: React.FC<E> = ({t, d, c}) => {
  const tCu = c('Cuánto'), tBe = c('beber'), tSo = c('solo');
  const jarra = back(prog(t, tCu - 0.15, tCu + 0.15));
  const llena = ease(prog(t, tCu, d));
  const sorbe = ease(prog(t, tBe - 0.05, tBe + 0.4));
  const cam = planos(t, [[0, 1.0, 560, 1040], [tSo - 0.1, 1.18, 580, 1080]]);
  return (
    <g>
      <LuzDefs /><PaDefs />
      <Cam z={cam.z} fx={cam.fx} fy={cam.fy}>
        <Spa t={t + 9} suelo={1300} />
        <g transform={`rotate(${Math.sin(t * 5) * 18} 300 760)`}>
          <rect x={286} y={760} width={28} height={380} rx={14} fill="#C98A52" stroke={L} strokeWidth={7} />
          <ellipse cx={300} cy={1160} rx={44} ry={70} fill="#C98A52" stroke={L} strokeWidth={7} />
        </g>
        <rect x={-900} y={1300} width={2880} height={800} fill="url(#paAgua)" />
        <Espagui x={560} y={1880} s={1.3} t={t} h={0.3 + sorbe * 0.35} boca="o" mx={-0.7} my={0} pajita={1} mojado={1} manoI={{x: -150, y: -330}} manoD={{x: 170, y: -420}} />
        {[0, 1, 2].map((i) => (
          <g key={i} transform={`translate(${770 + i * 70} ${1290 + Math.sin(t * 4 + i) * 8})`}>
            <Gotita x={0} y={0} t={t + i} s={0.62} mx={-1} boca={i === 0 ? 'risa' : 'feliz'} />
            <rect x={-30} y={-58} width={60} height={22} rx={10} fill={ROSA} stroke={L} strokeWidth={5} transform="rotate(-10)" />
          </g>
        ))}
        <rect x={-900} y={1320} width={2880} height={800} fill="#2BB3BE" opacity={0.4} />
        <path d={`M-900 1320 ${Array.from({length: 30}, (_, i) => `L${-900 + i * 100} ${1320 + Math.sin(i + t * 4) * 8}`).join(' ')}`} stroke="#D8FFF8" strokeWidth={8} fill="none" />
        <Burbus t={t} x={-50} y={1340} w={1100} h={500} n={14} v={1.5} />
        {jarra > 0 ? (
          <g transform={`translate(190 1380) scale(${jarra}) rotate(-6)`}>
            <path d="M-120 -260 L120 -260 L100 140 L-100 140 Z" fill="#E8FAFF" fillOpacity={0.35} stroke={L} strokeWidth={9} strokeLinejoin="round" />
            <path d={`M${-100 - 20 * (1 - llena)} ${140 - 380 * llena} L${100 + 20 * (1 - llena)} ${140 - 380 * llena} L100 140 L-100 140 Z`} fill={GOTA} opacity={0.75} />
            {Array.from({length: 6}, (_, i) => <line key={i} x1={-100} x2={-40 - (i % 2) * 20} y1={100 - i * 60} y2={100 - i * 60} stroke={L} strokeWidth={6} opacity={prog(t, tCu + i * 0.08, tCu + 0.1 + i * 0.08)} />)}
            <path d="M120 -200 Q190 -150 160 -40 Q140 20 108 30" fill="none" stroke={L} strokeWidth={12} />
            <path d="M-90 -230 L-80 90" stroke="#fff" strokeWidth={10} opacity={0.7} strokeLinecap="round" />
          </g>
        ) : null}
        <Duda x={600} y={760} k={prog(t, tSo - 0.15, tSo + 0.1)} s={1.4} c={AZU} r={Math.sin(t * 5) * 6} />
        {[0, 1, 2].map((i) => <Chispa key={i} x={600 + Math.cos(i * 2) * 150} y={760 + Math.sin(i * 2) * 120} k={prog(t, tSo + i * 0.06, tSo + 0.4 + i * 0.06)} />)}
      </Cam>
    </g>
  );
};

// Tubo de cristal con pasta seca abajo (amb px) y agua encima (azul px). Origen abajo
const Tubo: React.FC<{x: number; y: number; amb: number; azul: number; t: number}> = ({x, y, amb, azul, t}) => (
  <g transform={`translate(${x} ${y})`}>
    <ellipse cx={0} cy={8} rx={110} ry={18} fill="#000" opacity={0.3} />
    <rect x={-80} y={-720} width={160} height={720} rx={20} fill="#E8FAFF" fillOpacity={0.25} />
    <rect x={-80} y={-amb} width={160} height={amb} fill={AMB} />
    {Array.from({length: 9}, (_, i) => <line key={i} x1={-64 + i * 16} x2={-64 + i * 16} y1={-amb + 8} y2={-6} stroke={AMB2} strokeWidth={5} />)}
    {azul > 0 ? <path d={`M-80 ${-amb} L-80 ${-amb - azul + Math.sin(t * 5) * 6} Q0 ${-amb - azul - 16 + Math.sin(t * 5 + 1) * 6} 80 ${-amb - azul + Math.sin(t * 5 + 2) * 6} L80 ${-amb} Z`} fill={GOTA} opacity={0.85} /> : null}
    {azul > 0 ? <Burbus t={t} x={-70} y={-amb - azul} w={140} h={azul} n={4} /> : null}
    <rect x={-80} y={-720} width={160} height={720} rx={20} fill="none" stroke={L} strokeWidth={9} />
    <path d="M-56 -690 L-56 -40" stroke="#fff" strokeWidth={10} opacity={0.6} strokeLinecap="round" />
    {Array.from({length: 7}, (_, i) => <line key={`m${i}`} x1={50} x2={80} y1={-100 - i * 90} y2={-100 - i * 90} stroke={L} strokeWidth={5} />)}
  </g>
);

// e5 · «¡Más que su peso! Cien gramos acaban en unos doscientos treinta.»
const EscPeso: React.FC<E> = ({t, d, c, f}) => {
  const tMa = c('Más'), tPe = c('peso'), tCi = c('Cien'), tAc = c('acaban'), tUn = c('unos'), tTr = c('treinta');
  const bascula = t >= tCi - 0.1;
  const azul = 390 * ease(prog(t, tMa - 0.05, tPe + 0.35));
  const cae = easeIn(prog(t, tAc - 0.05, tAc + 0.25));
  const valor = t < tUn ? '100' : String(Math.round(lerp(100, 230, ease(prog(t, tUn, tTr)))));
  const ding = golpe(t, tTr, 0.5);
  const susto = t >= tTr;
  const cam = bascula ? {z: lerp(1.2, 1.0, easeOut(prog(t, tCi - 0.1, tCi + 0.2))) + 0.04 * prog(t, tCi, d), fx: 560, fy: 1060} : {z: 1.12 + 0.05 * prog(t, 0, tCi), fx: 560, fy: 1050};
  return (
    <g>
      <LuzDefs /><PaDefs />
      <Cam z={cam.z} fx={cam.fx} fy={cam.fy}>
        <Cocina t={t} luz="dia" encimera={1380} nevera={bascula} />
        {!bascula ? (
          <g>
            <Tubo x={330} y={1380} amb={300} azul={0} t={t} />
            <Tubo x={790} y={1380} amb={300} azul={azul} t={t + 1} />
            <Etiqueta x={330} y={720} texto="SECA" s={0.9} r={-6} />
            <Etiqueta x={790} y={720} texto="COCIDA" s={0.9} r={5} c="#BFF5EA" />
            {Array.from({length: 7}, (_, i) => { const q = prog(t, tMa - 0.1 + i * 0.1, tMa + 0.25 + i * 0.1); return q > 0 && q < 1 ? <Gotita key={i} x={740 + (i % 3) * 50} y={lerp(470, 1380 - 300 - azul, easeIn(q))} t={t + i} s={0.5} boca="risa" r={(i % 2 ? 1 : -1) * 12} /> : null; })}
            <Espagui x={560} y={1380} s={0.6} t={t} h={1} mojado={1} boca={t > tPe ? 'risa' : 'o'} mx={0.9} my={-0.4} manoI={{x: -120, y: t > tPe ? -560 : -260}} manoD={{x: 130, y: t > tPe ? -580 : -260}} />
          </g>
        ) : (
          <g>
            <Bascula x={560} y={1210} s={1.1} valor={valor} luz={ding} />
            {cae < 1 ? <Haz x={560} y={1170 - cae * 10} r={90} s={0.95} n={12} largo={340} /> : null}
            {t >= tAc - 0.05 ? <Plato x={560} y={lerp(560, 1140, cae)} t={t} s={0.72} lleno={1} vapor={cae} /> : null}
            {cae >= 1 && t < tAc + 0.6 ? Array.from({length: 6}, (_, i) => <Gotita key={i} x={560 + Math.cos(i) * (160 + (t - tAc) * 300)} y={1100 - Math.sin(i * 1.3) * 60 - (t - tAc) * 200} t={t} s={0.35} boca="risa" />) : null}
            <Calu x={190} y={1660} s={0.6} frame={f} mira={{x: 0.9, y: susto ? 0 : 0.4}} boca={susto ? 'o' : 'seria'} ojos={susto ? 'grandes' : 'abiertos'} cejas={susto ? 1 : 0.2} salto={golpe(t, tTr, 0.45) * 90} manoI={susto ? {x: -80, y: -770} : undefined} manoD={susto ? {x: 80, y: -770} : {x: 200, y: -480}} />
            <Espagui x={880} y={1380} s={0.56} t={t} h={1} mojado={1} boca={susto ? 'risa' : 'feliz'} mx={-0.8} manoI={{x: -110, y: susto ? -560 : -250}} manoD={{x: 120, y: susto ? -560 : -250}} r={golpe(t, tTr, 0.4) * 10} />
            <Chispa x={600} y={1240} k={prog(t, tTr, tTr + 0.4)} s={1.6} c="#8CFFCB" />
            <Fuente x={540} y={1490} texto="USDA" k={prog(t, tCi, tCi + 0.3)} />
          </g>
        )}
      </Cam>
    </g>
  );
};

// e6 · «Solo entra agua. Las calorías no cambian.»
const EscIgual: React.FC<E> = ({t, d, c, f}) => {
  const tEn = c('entra'), tAg = c('agua'), tLa = c('Las'), tCal = c('calorías'), tCam = c('cambian');
  const h = ease(prog(t, tEn, tAg + 0.5));
  const regla = easeOut(prog(t, tCal - 0.1, tCal + 0.2));
  const ok = t >= tCam;
  const cam = planos(t, [[0, 1.22, 700, 920], [tLa - 0.1, 1.0, 540, 1000]]);
  return (
    <g>
      <LuzDefs /><PaDefs />
      <Cam z={cam.z} fx={cam.fx} fy={cam.fy}>
        <Spa t={t + 12} />
        <rect x={-900} y={1240} width={2880} height={340} fill="url(#paAgua)" opacity={0.9} />
        <rect x={522} y={450} width={36} height={1120} fill="#E8F4F6" stroke={L} strokeWidth={7} />
        {Array.from({length: 9}, (_, i) => <rect key={i} x={522} y={470 + i * 120} width={36} height={14} fill={AZU} />)}
        <Espagui x={270} y={1460} s={0.9} t={t} h={0} boca="feliz" mx={0.4} manoI={{x: -110, y: -240}} manoD={{x: 110, y: -240}} />
        <Espagui x={810} y={1460} s={0.9} t={t + 1} h={h} mojado={h} boca={h > 0.5 ? 'risa' : 'o'} mx={-0.4} manoI={{x: -150, y: -260}} manoD={{x: 150, y: -260}} />
        {Array.from({length: 6}, (_, i) => {
          const a = t * 2.5 + (i / 6) * Math.PI * 2, orb: P = {x: 810 + Math.cos(a) * 190, y: 1200 + Math.sin(a) * 110};
          const q = ease(prog(t, tEn + i * 0.06, tEn + 0.32 + i * 0.06));
          return q < 1 ? <Gotita key={i} x={lerp(orb.x, 810, q)} y={lerp(orb.y, 1240, q)} t={t + i} s={0.5 * (1 - q * 0.7)} boca="risa" mx={810 > orb.x ? 1 : -1} /> : null;
        })}
        <rect x={-900} y={1260} width={2880} height={320} fill="#2BB3BE" opacity={0.35} />
        <Etiqueta x={270} y={545} texto="SECA" s={0.8} r={-5 + Math.sin(t * 2) * 2} />
        <Etiqueta x={810} y={545} texto="COCIDA" s={0.85} r={5 + Math.sin(t * 2 + 1) * 2} c="#BFF5EA" />
        {[270, 810].map((x, i) => (
          <g key={i}>
            <Llama x={x - 60} y={740} t={t + i} s={1.05} />
            <Letrero x={x + 70} y={700} texto="371" s={0.62} tam={80} />
            {ok ? <g transform={`translate(${x + 140} 650) scale(${back(prog(t, tCam + i * 0.08, tCam + 0.25 + i * 0.08))})`}><circle r={40} fill={VERDE} stroke={L} strokeWidth={6} /><path d="M-18 0 l12 14 l24 -28" stroke="#fff" strokeWidth={10} fill="none" strokeLinecap="round" strokeLinejoin="round" /></g> : null}
          </g>
        ))}
        {regla > 0 ? (
          <g transform={`translate(0 ${(1 - regla) * -120})`} opacity={regla}>
            <rect x={150} y={600} width={780} height={40} rx={6} fill="#FFD84A" stroke={L} strokeWidth={7} />
            {Array.from({length: 26}, (_, i) => <line key={i} x1={170 + i * 29} x2={170 + i * 29} y1={600} y2={i % 5 ? 614 : 626} stroke={L} strokeWidth={4} />)}
          </g>
        ) : null}
        <Calu x={540} y={1660} s={0.44} frame={f} mira={{x: t < tLa ? 0.8 : 0, y: -0.6}} boca={ok ? 'feliz' : 'sonrisa'} cejas={0.4} cabeza={Math.sin(t * 8) * 5 * prog(t, tLa, tCal)} manoD={ok ? {x: 180, y: -830} : {x: 170, y: -480}} manoI={{x: -150, y: -560}} enManoI={<Cuaderno x={0} y={-40} s={0.32} r={-10}><Txt x={-150} y={30} s={90} c={L}>371</Txt><Txt x={150} y={30} s={90} c={L}>371</Txt></Cuaderno>} />
      </Cam>
    </g>
  );
};

// e7 · «Y aquí se rompe tu cuenta.»
const EscRompe: React.FC<E> = ({t, d, c, f}) => {
  const tAq = c('aquí'), tRo = c('rompe'), tCu = c('cuenta');
  const flecha = easeIn(prog(t, tAq - 0.1, tAq + 0.2));
  const roto = ease(prog(t, tRo, tRo + 0.25));
  const vuela = prog(t, tCu - 0.1, d);
  const salto = t >= tRo;
  const cam = {z: 1.08 - 0.06 * ease(prog(t, tRo, tRo + 0.3)), fx: 540 + golpe(t, tRo, 0.3) * Math.sin(t * 70) * 14, fy: 1020};
  return (
    <g>
      <LuzDefs /><PaDefs />
      <Cam z={cam.z} fx={cam.fx} fy={cam.fy}>
        <Cocina t={t} luz="noche" encimera={1320} />
        <Etiqueta x={330} y={580} texto="SECA" s={0.8} r={-8 + Math.sin(t * 3) * 4} />
        <Etiqueta x={790} y={580} texto="COCIDA" s={0.8} r={8 + Math.sin(t * 3 + 1) * 4} c="#BFF5EA" />
        <Bascula x={880} y={1230} s={0.48} valor="230" />
        <Plato x={880} y={1215} t={t} s={0.42} vapor={0.6} />
        <path d="M480 1320 L560 1180 L640 1320" stroke={L} strokeWidth={14} fill="none" />
        <Cuaderno x={560} y={1010} s={0.9} r={-3} roto={roto}>
          <Txt x={-150} y={-60} s={62} c={L}>230 g</Txt>
          <Txt x={-150} y={40} s={62} c={L}>× 371</Txt>
          <path d="M-260 70 Q-150 30 -40 80 M-250 -10 Q-150 -40 -50 0" stroke={ROJO} strokeWidth={9} fill="none" opacity={prog(t, 0.1, 0.4)} />
          <Txt x={150} y={30} s={130} c={ROJO}>?</Txt>
        </Cuaderno>
        {flecha > 0 && roto < 1 ? (
          <g transform={`translate(560 ${lerp(600, 790, flecha)})`}>
            <path d="M-30 -120 L30 -120 L30 -20 L70 -20 L0 60 L-70 -20 L-30 -20 Z" fill={ROJO} stroke={L} strokeWidth={8} strokeLinejoin="round" />
          </g>
        ) : null}
        {vuela > 0 ? ['230', '371', 'g', '×', '100'].map((s, i) => {
          const a = -0.4 - i * 0.6, q = easeOut(vuela);
          return <Txt key={i} x={560 + Math.cos(a) * 420 * q} y={1000 + Math.sin(a) * 280 * q + 120 * q * q} s={70} c={i % 2 ? ROJO : CREMA} o={1 - vuela * 0.5}>{s}</Txt>;
        }) : null}
        <Duda x={560} y={760} k={prog(t, tCu + 0.05, tCu + 0.3)} s={1.1} />
        <Calu x={salto ? 150 : 190} y={1660} s={0.58} frame={f} salto={golpe(t, tRo, 0.4) * 90} mira={{x: 0.9, y: salto ? -0.2 : 0.2}} boca={salto ? 'o' : 'seria'} ojos={salto ? 'grandes' : 'abiertos'} cejas={salto ? 1 : -0.2} manoD={salto ? {x: 200, y: -860} : {x: 300, y: -790 + Math.sin(t * 22) * 14}} manoI={salto ? {x: -200, y: -820} : undefined} enManoD={!salto ? <g transform="rotate(30)"><rect x={-8} y={-70} width={16} height={90} rx={5} fill={ROJO} stroke={L} strokeWidth={4} /></g> : undefined} />
        <Chispa x={560} y={1010} k={prog(t, tRo, tRo + 0.35)} s={2} c="#FFD84A" />
      </Cam>
    </g>
  );
};

// e8 · «¿Y si pesas el plato cocido pero miras la etiqueta de la seca?»
const EscEtiqueta: React.FC<E> = ({t, d, c, f}) => {
  const tPe = c('pesas'), tCo = c('cocido'), tPero = c('pero'), tMi = c('miras'), tEt = c('etiqueta'), tSe = c('seca');
  const cae = easeIn(prog(t, tPe - 0.15, tPe + 0.15));
  const señala = ease(prog(t, tMi - 0.05, tEt));
  const niega = t > tMi ? Math.sin(t * 16) * 12 : 0;
  const neq = prog(t, tSe - 0.1, tSe + 0.15);
  const cam = planos(t, [[0, 1.45, 790, 1110], [tPero - 0.1, 1.0, 560, 1010]]);
  return (
    <g>
      <LuzDefs /><PaDefs />
      <Cam z={cam.z} fx={cam.fx} fy={cam.fy}>
        <Cocina t={t + 4} luz="dia" encimera={1330} nevera={false} />
        <Paquete x={460} y={1330} s={0.8} r={-2} brillo={golpe(t, tEt, 0.6) + (t > tSe ? 0.3 : 0)} />
        <Bascula x={810} y={1205} s={0.62} valor={t > tPe + 0.15 ? '230' : '0'} luz={golpe(t, tPe + 0.15, 0.5)} />
        <Plato x={810} y={lerp(860, 1190, cae)} t={t} s={0.52} vapor={0.4 + golpe(t, tCo, 0.8)} />
        {neq > 0 ? (
          <g>
            <path d="M720 1040 Q640 930 560 1050" stroke={ROJO} strokeWidth={12} fill="none" strokeDasharray="24 14" strokeDashoffset={-t * 60} />
            <g transform={`translate(640 930) scale(${back(neq) * (1 + 0.12 * golpe(t, tSe + 0.2, 0.3))})`}>
              <circle r={66} fill="#fff" stroke={ROJO} strokeWidth={10} />
              <Txt x={0} y={34} s={100} c={ROJO}>≠</Txt>
            </g>
          </g>
        ) : null}
        <Espagui x={650} y={1330} s={0.48} t={t} h={1} mojado={1} boca={t > tMi ? 'triste' : 'feliz'} mx={-0.8} r={niega * 0.3} manoI={{x: -120, y: -250}} manoD={{x: 110, y: -600}} enManoD={<Letrero x={0} y={-80} texto="COCIDA" s={0.8} tam={70} c="#BFF5EA" />} />
        <Calu x={220} y={1660} s={0.58} frame={f} mira={{x: lerp(1, 0.5, señala), y: 0.3}} boca={t > tPero ? 'seria' : 'sonrisa'} cejas={0.3} manoD={señala > 0 ? {x: lerp(200, 340, señala), y: lerp(-500, -900, señala)} : {x: 200, y: -500}} />
      </Cam>
    </g>
  );
};

// e9 · «Tu cuenta sale más del doble: calorías que nunca comiste.»
const Barras: React.FC<{t: number; hR: number; kV: number; kX: number}> = ({hR, kV, kX}) => (
  <g>
    <Txt x={-150} y={-150} s={44} c={ROJO}>apuntas</Txt>
    <Txt x={150} y={-150} s={44} c="#2C7F40">comiste</Txt>
    <rect x={-195} y={180 - hR} width={90} height={hR} rx={10} fill={ROJO} stroke={L} strokeWidth={6} />
    {kV > 0 ? <rect x={105} y={180 - 120 * kV} width={90} height={120 * kV} rx={10} fill={VERDE} stroke={L} strokeWidth={6} /> : null}
    {kV > 0 ? <Txt x={150} y={40} s={50} c="#2C7F40" o={kV}>371</Txt> : null}
    {kX > 0 ? <g transform={`translate(-30 ${170 - hR}) scale(${back(kX)})`}><Txt x={0} y={0} s={56} c={ROJO}>×2,3</Txt></g> : null}
  </g>
);
const Globo: React.FC<{x: number; y: number; t: number; k: number; desinfla: number; base: P}> = ({x, y, t, k, desinfla, base}) => {
  if (k <= 0) return null;
  const sy = 1 - desinfla * 0.75, yy = lerp(base.y, y, easeOut(k)) + desinfla * 260;
  return (
    <g>
      <path d={`M${base.x} ${base.y} Q${(base.x + x) / 2 + Math.sin(t * 3) * 20} ${(base.y + yy) / 2} ${x} ${yy + 70 * sy}`} stroke="#fff" strokeWidth={4} fill="none" opacity={0.6} />
      <g transform={`translate(${x + Math.sin(t * 2 + x) * 10} ${yy}) scale(${(1 - desinfla * 0.4) * k} ${sy * k}) rotate(${desinfla * Math.sin(t * 30) * 20})`}>
        <ellipse rx={74} ry={86} fill="#FFFFFF" fillOpacity={0.28} stroke="#fff" strokeWidth={6} strokeDasharray="16 10" />
        <Llama x={0} y={20} t={t} s={0.42} />
      </g>
    </g>
  );
};
const EscDoble: React.FC<E> = ({t, d, c, f}) => {
  const tCu = c('cuenta'), tSa = c('sale'), tDo = c('doble'), tCa = c('calorías'), tNu = c('nunca'), tCo = c('comiste');
  const hR = lerp(120, 280, ease(prog(t, tSa, tDo + 0.2)));
  const kV = ease(prog(t, tCu - 0.1, tCu + 0.2));
  const kX = prog(t, tDo - 0.05, tDo + 0.2);
  const plato = t >= tCa - 0.1;
  const des = ease(prog(t, tNu, tNu + 0.45));
  const cam = plato ? {z: lerp(1.15, 1.0, easeOut(prog(t, tCa - 0.1, tCa + 0.2))), fx: 540, fy: 1020} : {z: lerp(1.0, 1.1, prog(t, 0, tCa)), fx: 540, fy: 1040};
  const base: P = {x: 560, y: 1080};
  return (
    <g>
      <LuzDefs /><PaDefs />
      <Cam z={cam.z} fx={cam.fx} fy={cam.fy}>
        {!plato ? (
          <g>
            <MesaArriba t={t} />
            <g transform="translate(160 1560) rotate(-30)"><rect x={-14} y={-150} width={28} height={300} rx={8} fill={AMB} stroke={L} strokeWidth={6} /><path d="M-14 150 L0 190 L14 150 Z" fill="#F4D2A0" stroke={L} strokeWidth={5} /></g>
            <g transform="translate(900 640)"><circle r={110} fill="#F4F1EA" stroke={L} strokeWidth={9} /><circle r={78} fill="#7A4A2A" /><path d={`M-30 -40 q20 -30 0 -60`} stroke="#fff" strokeWidth={8} fill="none" opacity={0.5} /></g>
            <Cuaderno x={540} y={1050} s={1.5} r={-3}><Barras t={t} hR={hR} kV={kV} kX={kX} /></Cuaderno>
            <Chispa x={420} y={760} k={prog(t, tDo, tDo + 0.4)} s={1.4} />
          </g>
        ) : (
          <g>
            <Cocina t={t} luz="noche" encimera={1320} />
            <Plato x={560} y={1180} t={t} s={0.8} vapor={0.8} />
            {[{x: 360, y: 760}, {x: 520, y: 650}, {x: 690, y: 720}, {x: 820, y: 860}].map((g, i) => <Globo key={i} x={g.x} y={g.y} t={t + i} k={prog(t, tCa - 0.05 + i * 0.08, tCa + 0.4 + i * 0.08)} desinfla={des} base={base} />)}
            {des > 0 && des < 1 ? <Txt x={700} y={1000} s={60} c={CREMA} o={Math.sin(des * Math.PI)}>pfff</Txt> : null}
            <Cuaderno x={880} y={1190} s={0.36} r={6}><Barras t={t} hR={280} kV={1} kX={1} /></Cuaderno>
            <Calu x={190} y={1660} s={0.58} frame={f} mira={{x: t > tCo ? 1 : 0.6, y: t > tCo ? 0.3 : -0.6}} boca={t > tCo ? 'seria' : 'o'} cejas={t > tCo ? -1 : 1} cabeza={t > tCo ? 10 : 0} manoI={{x: -110, y: -930}} manoD={{x: 110, y: -930}} />
          </g>
        )}
      </Cam>
    </g>
  );
};

// Amiga sentada a la mesa (de pecho para arriba, dos brazos apoyados). Origen: borde de la mesa en el centro
const Amiga: React.FC<{x: number; y: number; t: number; s?: number; escribe?: number; rasca?: number; boca?: Boca}> = ({x, y, t, s = 1, escribe = 0, rasca = 0, boca = 'feliz'}) => {
  const mD: P = {x: lerp(70 + Math.sin(t * 26) * 26 * escribe, 96, rasca), y: lerp(-10 + Math.cos(t * 26) * 6 * escribe, -400, rasca)};
  const hI: P = {x: -100, y: -200}, hD: P = {x: 100, y: -200}, mI: P = {x: -120, y: -8};
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M-150 30 L-140 -170 Q-130 -220 -60 -226 L60 -226 Q130 -220 140 -170 L150 30 Z" fill="#E86A5A" stroke={L} strokeWidth={8} strokeLinejoin="round" />
      <rect x={-24} y={-270} width={48} height={60} fill="#C98557" stroke={L} strokeWidth={6} />
      <path d="M-120 -330 C-130 -440 -60 -470 0 -470 C60 -470 130 -440 120 -330 L120 -250 L-120 -250 Z" fill="#3A2418" stroke={L} strokeWidth={7} strokeLinejoin="round" />
      <ellipse cx={0} cy={-340} rx={96} ry={104} fill="#E8A97C" stroke={L} strokeWidth={8} />
      <path d="M-96 -360 C-90 -450 90 -450 96 -360 C60 -400 -40 -410 -96 -360 Z" fill="#3A2418" />
      <Cara t={t + 1.3} x={0} y={-350} s={0.34} sep={68} mx={rasca > 0.5 ? 0 : -0.2} my={rasca > 0.5 ? -0.6 : 0.7} boca={boca} />
      <rect x={-260} y={0} width={520} height={44} rx={10} fill="url(#paMadera)" stroke={L} strokeWidth={8} />
      <g transform="translate(-10 -6) rotate(-4)">
        <rect x={-120} y={-20} width={220} height={26} rx={4} fill="#FFFDF4" stroke={L} strokeWidth={5} />
        {Array.from({length: 5}, (_, i) => <line key={i} x1={-100 + i * 40} x2={-76 + i * 40} y1={-8} y2={-8} stroke={ROJO} strokeWidth={4} opacity={prog(escribe * 5, i, i + 1)} />)}
      </g>
      {[[hI, mI], [hD, mD]].map(([h, m], i) => (
        <g key={i}>
          <line x1={h.x} y1={h.y} x2={m.x} y2={m.y} stroke={L} strokeWidth={48} strokeLinecap="round" />
          <line x1={h.x} y1={h.y} x2={m.x} y2={m.y} stroke="#E86A5A" strokeWidth={34} strokeLinecap="round" />
          {i === 1 ? <g transform={`translate(${m.x} ${m.y}) rotate(-30)`}><rect x={-7} y={-70} width={14} height={80} rx={4} fill={AMB} stroke={L} strokeWidth={4} /></g> : null}
          <circle cx={m.x} cy={m.y} r={22} fill="#E8A97C" stroke={L} strokeWidth={6} />
        </g>
      ))}
    </g>
  );
};

// e10 · «Mándaselo a quien apunta todo y no entiende por qué.»
const EscEnvia: React.FC<E> = ({t, d, c, f}) => {
  const tMa = c('Mándaselo'), tAp = c('apunta'), tEn = c('entiende');
  const escribe = prog(t, tAp - 0.05, tEn - 0.1);
  const rasca = ease(prog(t, tEn - 0.1, tEn + 0.15));
  const cam = planos(t, [[0, 1.0, 540, 1000], [tAp - 0.1, 1.15, 590, 1020]]);
  return (
    <g>
      <LuzDefs /><PaDefs />
      <Cam z={cam.z} fx={cam.fx} fy={cam.fy}>
        <Cocina t={t + 2} luz="calida" encimera={1500} nevera={false} reloj={5} />
        <Bascula x={300} y={1420} s={0.4} valor="100" />
        <Amiga x={780} y={1230} t={t} s={1} escribe={escribe} rasca={rasca} boca={rasca > 0.5 ? 'o' : 'feliz'} />
        <g transform="translate(940 1190)"><rect x={-40} y={-80} width={80} height={90} rx={12} fill={ROSA} stroke={L} strokeWidth={6} /><path d="M40 -60 q36 0 36 26 q0 26 -36 26" fill="none" stroke={L} strokeWidth={8} /></g>
        <Calu x={230} y={1660} s={0.6} frame={f} mira={{x: t > tMa + 0.3 ? 1 : 0.4, y: t > tMa + 0.3 ? 0 : 0.5}} boca="sonrisa" cejas={0.3} manoD={{x: lerp(160, 230, golpe(t, tMa, 0.4)), y: -720}} enManoD={<MovilMano luz={golpe(t, tMa, 0.5)} />} />
        <EnvioVuela t={t} t0={tMa} t1={tMa + 0.55} de={{x: 330, y: 1230}} a={{x: 760, y: 860}} alto={260} s0={0.5} s1={0.9}>
          <g><rect x={-70} y={-100} width={140} height={200} rx={22} fill={L} /><rect x={-60} y={-90} width={120} height={180} rx={14} fill="#0E5470" /><Espagui x={0} y={70} s={0.25} t={t} h={0.5} boca="risa" /></g>
        </EnvioVuela>
        <Duda x={900} y={760} k={prog(t, tEn + 0.05, tEn + 0.3)} s={0.9} />
      </Cam>
    </g>
  );
};

// e11 · «Pesa en seco, usa la etiqueta seca. Nunca las mezcles.»
const EscRegla: React.FC<E> = ({t, d, c, f}) => {
  const tPe = c('Pesa'), tSe = c('seco'), tUs = c('usa'), tSe2 = c('seca'), tNu = c('Nunca'), tMe = c('mezcles');
  const baja = easeOut(prog(t, tPe - 0.1, tPe + 0.25));
  const corta = t >= tMe;
  const vuela = easeIn(prog(t, tMe, tMe + 0.45));
  const tijera = 1 - golpe(t, tMe, 0.25);
  const cam = planos(t, [[0, 1.25, 560, 1150], [tUs - 0.1, 1.35, 820, 1080], [tNu - 0.12, 1.0, 540, 1010]]);
  const cuerda = (x0: number, x1: number) => `M${x0} 1110 Q${(x0 + x1) / 2} 1150 ${x1} 1110`;
  return (
    <g>
      <LuzDefs /><PaDefs />
      <Cam z={cam.z} fx={cam.fx} fy={cam.fy}>
        <Cocina t={t + 8} luz="dia" encimera={1340} nevera={false} reloj={20} />
        <Paquete x={880} y={1340} s={0.68} brillo={golpe(t, tSe2, 0.6)} />
        <g transform={`translate(800 830) scale(${back(prog(t, tSe2 - 0.1, tSe2 + 0.15))})`}><circle r={70} fill={VERDE} stroke={L} strokeWidth={8} /><path d="M-32 0 l22 24 l42 -48" stroke="#fff" strokeWidth={16} fill="none" strokeLinecap="round" strokeLinejoin="round" /></g>
        <Bascula x={620} y={1200} s={0.72} valor={t > tSe ? '100' : '0'} luz={golpe(t, tSe, 0.5)} />
        <Haz x={620} y={lerp(760, 1170, baja)} r={90} s={0.8} n={11} largo={320} />
        <rect x={286} y={1080} width={16} height={260} fill="#8A5530" stroke={L} strokeWidth={5} />
        <rect x={488} y={1080} width={16} height={260} fill="#8A5530" stroke={L} strokeWidth={5} />
        {!corta ? <path d={cuerda(294, 496)} stroke="#E8D8B0" strokeWidth={6} fill="none" /> : <g><path d={`M294 1110 Q330 1150 ${360 - vuela * 40} ${1150 + vuela * 60}`} stroke="#E8D8B0" strokeWidth={6} fill="none" /><path d="M496 1110 Q460 1150 420 1160" stroke="#E8D8B0" strokeWidth={6} fill="none" /></g>}
        <g transform={`translate(${-vuela * 500} ${vuela * 300}) rotate(${-vuela * 90} 340 1180)`}>
          <Etiqueta x={340} y={1200} texto="COCIDA" s={0.55} r={80 + Math.sin(t * 3) * 4} c="#BFF5EA" />
          <path d="M310 1120 L370 1280 M370 1120 L310 1280" stroke={ROJO} strokeWidth={14} strokeLinecap="round" opacity={prog(t, tNu, tNu + 0.2)} />
        </g>
        <Etiqueta x={455} y={1200} texto="SECA" s={0.55} r={90 + Math.sin(t * 3 + 1) * 4 + golpe(t, tMe, 0.5) * 20} />
        <Calu x={190} y={1660} s={0.62} frame={f} mira={{x: 0.9, y: t > tNu ? -0.1 : 0.4}} boca={corta ? 'feliz' : 'sonrisa'} cejas={0.4} manoD={{x: 323, y: -855}} enManoD={<g transform={`rotate(-30)`}>{[-1, 1].map((l) => <g key={l} transform={`rotate(${l * 14 * tijera})`}><path d="M0 0 L70 -8" stroke="#C9D3DA" strokeWidth={12} strokeLinecap="round" /><circle cx={-24} cy={l * 16} r={16} fill="none" stroke={ROJO} strokeWidth={8} /></g>)}</g>} manoI={corta ? {x: -200, y: -830} : undefined} />
        <Chispa x={395} y={1140} k={prog(t, tMe, tMe + 0.35)} s={1.2} />
      </Cam>
    </g>
  );
};

// e12 · «Pesas, apuntas, pasas hambre y no sabes qué número falló.»
const EscProblema: React.FC<E> = ({t, d, c, f}) => {
  const tPe = c('Pesas'), tAp = c('apuntas'), tHa = c('hambre'), tNu = c('número'), tFa = c('falló');
  const ruge = golpe(t, tHa, 0.7);
  const hambre = t >= tHa - 0.1;
  const nums = ['100', '230', '371', '?', '235'];
  const flota = prog(t, tNu - 0.5, tNu);
  const cam = planos(t, [[0, 1.0, 560, 1000], [tHa - 0.12, 1.45, 690, 1150]]);
  const val = t > tPe && t < tAp + 0.3 ? nums[Math.floor(t * 10) % 3] : '230';
  return (
    <g>
      <LuzDefs /><PaDefs />
      <Cam z={cam.z} fx={cam.fx + (hambre ? Math.sin(t * 60) * ruge * 8 : 0)} fy={cam.fy}>
        <Cocina t={t} luz="noche" encimera={1300} reloj={0} />
        <Bascula x={270} y={1210} s={0.56} valor={val} luz={golpe(t, tPe, 0.4)} />
        <Plato x={270} y={1196} t={t} s={0.44} vapor={0} />
        <Calu x={680} y={1660} s={0.66} r={-3} frame={f} mira={hambre ? {x: Math.sin(t * 3) * 0.8, y: -0.4} : {x: -0.3, y: 0.8}} boca={hambre && t < tHa + 0.6 ? 'o' : 'seria'} ojos={t > tFa ? 'cerrados' : 'abiertos'} cejas={-0.9} cabeza={-6} manoI={{x: -150, y: -560}} enManoI={<Cuaderno x={0} y={-60} s={0.42} r={-14}><Txt x={-150} y={30} s={80} c={L}>230</Txt><path d="M-260 0 L-40 40 M-260 60 L-40 -20" stroke={ROJO} strokeWidth={10} /><Txt x={150} y={30} s={80} c={L}>371</Txt><path d="M40 0 L260 40" stroke={ROJO} strokeWidth={10} opacity={prog(t, tAp, tAp + 0.3)} /></Cuaderno>} manoD={hambre ? {x: 50, y: -470} : {x: -10 + Math.sin(t * 24) * 26, y: -610}} enManoD={!hambre ? <g transform="rotate(25)"><rect x={-8} y={-70} width={16} height={90} rx={5} fill={AMB} stroke={L} strokeWidth={4} /></g> : undefined} />
        {ruge > 0 ? <g opacity={ruge}><Txt x={900} y={1360} s={78} c={CREMA}>GRRR</Txt>{[0, 1, 2].map((i) => <path key={i} d={`M${780 + i * 6} ${1300 + i * 30} q30 -14 60 0`} stroke={CREMA} strokeWidth={7} fill="none" strokeLinecap="round" transform={`translate(${(1 - ruge) * 40} 0)`} />)}</g> : null}
        {flota > 0 ? nums.map((n, i) => { const a = t * 1.6 + (i / nums.length) * Math.PI * 2; return <Txt key={i} x={680 + Math.cos(a) * 260} y={1000 + Math.sin(a) * 170 * flota} s={60} c={i === 3 ? ROJO : CREMA} o={flota}>{n}</Txt>; }) : null}
      </Cam>
    </g>
  );
};

// e13 · «Con Caluru calorías y proteína ya vienen contadas, y dejas de adivinar.»
const EscCaluru: React.FC<E> = ({t, d, c, f}) => {
  const tCa = c('Caluru'), tCal = c('calorías'), tPr = c('proteína'), tYa = c('ya'), tCo = c('contadas'), tDe = c('dejas'), tAd = c('adivinar');
  const calida = ease(prog(t, 0, 0.3));
  const cam = planos(t, [[0, 1.0, 560, 1000], [tYa - 0.1, 1.25, 640, 1020]]);
  const cierra = ease(prog(t, tDe - 0.05, tDe + 0.2));
  const vuelan = [prog(t, tCal, tCo), prog(t, tPr, tCo + 0.2)];
  return (
    <g>
      <LuzDefs /><PaDefs />
      <Cam z={cam.z} fx={cam.fx} fy={cam.fy}>
        <Cocina t={t} luz="noche" mezcla={calida} encimera={1300} reloj={10} />
        <Bascula x={100} y={1215} s={0.42} valor="0" gorro={1} t={t} />
        <Plato x={880} y={1250} t={t} s={0.55} vapor={1} />
        <Movil id="e13" x={640} y={1010} s={0.6} brillo={golpe(t, tCa, 0.6)} sub="tu plan de hoy">
          <PantallaMacros t={t} tItems={-1} tBarras={-0.6} comidas={[{momento: 'Comida · 100 g en seco', nombre: 'Espaguetis', icono: <g transform="translate(0 10)"><Plato x={0} y={-10} t={t} s={0.22} vapor={0} /></g>, kcal: '371 kcal', prot: '13 g prot'}]} barras={[{etiqueta: 'Calorías', valor: '371 kcal', k: 0.62}, {etiqueta: 'Proteína', valor: '13 g', k: 0.4, color: K.menta}]} sello="Contadas" tSello={tCo} />
        </Movil>
        {vuelan.map((q, i) => q > 0 && q < 1 ? (
          <g key={i} transform={`translate(${lerp(640, 860 + i * 40, ease(q))} ${lerp(860 + i * 90, 1150, ease(q)) - Math.sin(q * Math.PI) * 160}) scale(${1 - q * 0.4})`}>
            <rect x={-120} y={-40} width={240} height={80} rx={40} fill={i ? K.menta : K.ambar} stroke={L} strokeWidth={7} />
            <Txt x={0} y={15} s={42} c={L}>{i ? '13 g' : '371 kcal'}</Txt>
          </g>
        ) : null)}
        <Calu x={220} y={1660} s={0.6} frame={f} mira={{x: 1, y: 0.2}} boca={t > tDe ? 'feliz' : 'sonrisa'} ojos={t > tAd + 0.1 && t < tAd + 0.5 ? 'cerrados' : 'abiertos'} cejas={0.5} cabeza={t > tDe ? -5 : 0} manoD={{x: 333, y: -817}} manoI={{x: -180, y: -560 + golpe(t, tDe, 0.3) * 40}} enManoI={<Cuaderno x={0} y={-40} s={0.36} r={-10} cerrado={cierra}><Txt x={-150} y={30} s={80} c={L}>230</Txt><path d="M-260 0 L-40 40" stroke={ROJO} strokeWidth={10} /></Cuaderno>} />
        <Chispa x={640} y={700} k={prog(t, tCa, tCa + 0.4)} s={1.5} c="#C8FFE6" />
      </Cam>
    </g>
  );
};

// e14 · «Si tienes iPhone, comenta APP y te envío Caluru.»
const EscCTA: React.FC<E> = ({t, d, c, f}) => {
  const tIp = c('iPhone'), tAPP = c('APP'), tEnv = c('envío');
  const vuelve = ease(prog(t, d - 0.5, d - 0.22));
  const sube = ease(prog(t, tIp - 0.15, tIp + 0.15));
  return (
    <g>
      <LuzDefs /><PaDefs />
      <Cam z={1.0 + 0.04 * prog(t, 0, d)} fx={540} fy={1000}>
        <Cocina t={t} luz="calida" encimera={1320} reloj={15} />
        <Plato x={560} y={1260} t={t} s={0.6} vapor={1} />
        <Bascula x={120} y={1235} s={0.4} valor="0" gorro={1} t={t} />
        <ComentarioAPP t={t} tCom={0} tApp={-1} tEnv={tEnv} avatar={<Espagui x={0} y={56} s={0.2} t={t} h={0.6} boca="risa" bata={1} />} x={540} y={640} tarjetaPos={{x: 560, y: 1080}} />
        <Calu x={200} y={1660} s={0.6} frame={f} mira={{x: 0.6, y: -0.6}} boca="feliz" cejas={0.6} manoD={{x: lerp(150, 200, sube), y: lerp(-620, -860, sube)}} enManoD={<MovilMano luz={sube} />} />
        <Espagui x={860} y={1560} s={0.72} t={t} h={1} boca="risa" mx={-0.6} my={-0.4} manoI={{x: -160, y: -520 + Math.sin(t * 10) * 40}} manoD={{x: 140, y: -640}} enManoD={<Letrero x={0} y={-60} texto="APP" s={1 + golpe(t, tAPP, 0.4) * 0.3} tam={90} c="#FFD84A" />} />
        {[0, 1, 2].map((i) => <Chispa key={i} x={420 + i * 120} y={600 - (i % 2) * 60} k={prog(t, tAPP + i * 0.06, tAPP + 0.4 + i * 0.06)} s={1.1} />)}
      </Cam>
      {vuelve > 0 ? (
        <g opacity={vuelve}>
          <Cam z={1.3} fx={330} fy={1130}><Gancho t={0.02} f={f} t1={-9} t2={9} t3={9} t4={9} /></Cam>
        </g>
      ) : null}
    </g>
  );
};

export const tramos: Tramo[] = [
  {de: 0, a: 0, C: EscGancho},
  {de: 1, a: 1, C: EscCuela},
  {de: 2, a: 2, C: EscSeca},
  {de: 3, a: 3, C: EscBeber},
  {de: 4, a: 4, C: EscCuanto},
  {de: 5, a: 5, C: EscPeso},
  {de: 6, a: 6, C: EscIgual},
  {de: 7, a: 7, C: EscRompe},
  {de: 8, a: 8, C: EscEtiqueta},
  {de: 9, a: 9, C: EscDoble},
  {de: 10, a: 10, C: EscEnvia},
  {de: 11, a: 11, C: EscRegla},
  {de: 12, a: 12, C: EscProblema},
  {de: 13, a: 13, C: EscCaluru},
  {de: 14, a: 14, C: EscCTA},
];
