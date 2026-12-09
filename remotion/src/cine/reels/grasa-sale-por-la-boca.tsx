// «Cuando pierdes grasa, no se quema: sale por tu boca.» — La embotelladora al revés.
// Por dentro, el cuerpo es un taller de gaseosa antiguo de cobre y cristal. Las gotas de grasa (ámbar, simpáticas) están hechas
// de canicas: carbono (negras), hidrógeno (blancas, pequeñas) y oxígeno (azules). Los mensajeros de oxígeno las desmontan y los
// trocitos suben como burbujas de refresco por una chimenea-trombón hasta la boca. Una báscula antigua de pesas lleva la cuenta.
import React from 'react';
import {Cam, Chip, Fuente, K, Txt, Vineta, back, clamp, ease, easeIn, easeOut, golpe, lerp, lerpP, prog, rnd} from '../base';
import type {E, P, Tramo} from '../base';
import {CaluCuerpo} from '../CaluCuerpo';
import {Cabeza, ComentarioAPP, EnvioVuela, MiniReel, Movil, MovilMini, Vapor} from '../kit';

// ── Paleta del taller ────────────────────────────────────────────────────────────────────
const C = {
  cobre: '#C8743A', cobreLuz: '#F2A86A', cobreOsc: '#7A3E1A', laton: '#D9A441', latonOsc: '#8E6420',
  hierro: '#3A3F44', hierroLuz: '#6B737A', madera: '#7A4A26', maderaOsc: '#3E2210', cuero: '#8A3220', cueroOsc: '#4E1A10',
  agua: '#7FD8F5', aguaOsc: '#2A8BB5', teal: '#2EC4B6', espuma: '#E6FFF8', rojo: '#E0393E', verde: '#3DBE6E', papel: '#FBF3DE',
};
const FUENTE = 'Meerman y Brown, BMJ, 2014';

const GrDefs: React.FC = () => (
  <defs>
    <radialGradient id="grGota" cx="36%" cy="30%" r="80%"><stop offset="0" stopColor="#FFEBA6" /><stop offset="0.55" stopColor="#F7B733" /><stop offset="1" stopColor="#C9791A" /></radialGradient>
    <radialGradient id="grC" cx="35%" cy="30%" r="75%"><stop offset="0" stopColor="#70707E" /><stop offset="1" stopColor="#121216" /></radialGradient>
    <radialGradient id="grH" cx="35%" cy="30%" r="75%"><stop offset="0" stopColor="#FFFFFF" /><stop offset="1" stopColor="#C4C8BE" /></radialGradient>
    <radialGradient id="grO" cx="35%" cy="30%" r="75%"><stop offset="0" stopColor="#9CCBFF" /><stop offset="1" stopColor="#1A4FA8" /></radialGradient>
    <linearGradient id="grCobre" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#6A3416" /><stop offset="0.32" stopColor="#F2A86A" /><stop offset="0.6" stopColor="#C8743A" /><stop offset="1" stopColor="#5E2E12" /></linearGradient>
    <linearGradient id="grCobreV" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#F2A86A" /><stop offset="0.45" stopColor="#C8743A" /><stop offset="1" stopColor="#5E2E12" /></linearGradient>
    <linearGradient id="grPared" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0B2826" /><stop offset="0.55" stopColor="#17302A" /><stop offset="1" stopColor="#2A1A10" /></linearGradient>
    <radialGradient id="grLuz" cx="50%" cy="50%" r="50%"><stop offset="0" stopColor="#FFD08A" stopOpacity="0.42" /><stop offset="1" stopColor="#FFD08A" stopOpacity="0" /></radialGradient>
    <linearGradient id="grMadera" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8A5530" /><stop offset="1" stopColor="#2E180A" /></linearGradient>
    <linearGradient id="grRefresco" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFE08A" /><stop offset="0.5" stopColor="#F2B53E" /><stop offset="1" stopColor="#B86A14" /></linearGradient>
    <linearGradient id="grAgua" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#B8F0FF" /><stop offset="1" stopColor="#2A8BB5" /></linearGradient>
    <linearGradient id="grVidrio" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#fff" stopOpacity="0.32" /><stop offset="0.25" stopColor="#fff" stopOpacity="0.06" /><stop offset="0.8" stopColor="#fff" stopOpacity="0.04" /><stop offset="1" stopColor="#fff" stopOpacity="0.22" /></linearGradient>
    <linearGradient id="grHierro" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#25292D" /><stop offset="0.35" stopColor="#6B737A" /><stop offset="1" stopColor="#202427" /></linearGradient>
    <linearGradient id="grSauna" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#C9864A" /><stop offset="1" stopColor="#6A3A1A" /></linearGradient>
  </defs>
);

// ── Fondo: el taller de gaseosa (px = desplazamiento de paralaje) ──────────────────────────
const Taller: React.FC<{t: number; px?: number; luz?: number; x0?: number; ancho?: number}> = ({t, px = 0, luz = 1, x0 = -1200, ancho = 3480}) => (
  <g>
    <rect x={x0} y={-1200} width={ancho} height={4400} fill="url(#grPared)" />
    <g transform={`translate(${px * 0.3} 0)`}>
      {Array.from({length: Math.ceil(ancho / 360)}, (_, i) => (
        <g key={i}>
          <rect x={x0 + 20 + i * 360} y={420} width={340} height={1120} rx={18} fill="#173B36" opacity={0.5} stroke="#081A17" strokeWidth={8} />
          {Array.from({length: 8}, (_, j) => <circle key={j} cx={x0 + 40 + i * 360 + (j % 2) * 300} cy={452 + Math.floor(j / 2) * 350} r={8} fill={C.cobre} opacity={0.55} />)}
        </g>
      ))}
    </g>
    <g transform={`translate(${px * 0.55} 0)`}>
      {[-180, 110, 990, 1250, 1900, 2250].map((x, i) => (
        <g key={i}>
          <rect x={x} y={-600} width={46} height={2200} fill="url(#grCobre)" opacity={0.5} />
          {[700, 1180].map((y, j) => <rect key={j} x={x - 8} y={y + i * 30} width={62} height={26} rx={6} fill={C.cobreOsc} opacity={0.7} />)}
        </g>
      ))}
      {[40, 1030, 2100].map((x, i) => (
        <g key={i}>
          <rect x={x - 26} y={480} width={52} height={1000} rx={26} fill={C.espuma} opacity={0.1} stroke={C.espuma} strokeOpacity={0.3} strokeWidth={5} />
          {Array.from({length: 7}, (_, j) => { const q = (t * 0.45 + rnd(j, i + 3)) % 1; return <circle key={j} cx={x + Math.sin(t * 3 + j) * 8} cy={1460 - q * 960} r={6 + rnd(j, i) * 7} fill="none" stroke={C.espuma} strokeWidth={3} opacity={0.6 * (1 - q)} />; })}
        </g>
      ))}
    </g>
    <ellipse cx={540 + px * 0.2} cy={760} rx={760} ry={680} fill="url(#grLuz)" opacity={luz * (0.9 + Math.sin(t * 7) * 0.06)} />
    <rect x={x0} y={1560} width={ancho} height={900} fill="url(#grMadera)" />
    {Array.from({length: Math.ceil(ancho / 260)}, (_, i) => <line key={i} x1={x0 + i * 260 + px} y1={1560} x2={x0 - 300 + i * 330 + px * 1.3} y2={2300} stroke="#24120A" strokeWidth={5} opacity={0.6} />)}
    <rect x={x0} y={1552} width={ancho} height={14} fill={C.cobre} opacity={0.5} />
    {Array.from({length: 18}, (_, i) => { const y = ((rnd(i, 2) * 1600 - t * (30 + rnd(i, 5) * 40)) % 1600 + 1600) % 1600 + 300; return <circle key={i} cx={rnd(i) * 1080 + Math.sin(t + i) * 24} cy={y} r={4 + rnd(i, 7) * 8} fill="#FFE2B8" opacity={0.08 + rnd(i, 9) * 0.08} />; })}
  </g>
);

// ── Personajes y piezas ──────────────────────────────────────────────────────────────────
// Gota de grasa: ámbar, con cara. vidrio (0-1) la vuelve translúcida; children se dibujan dentro (coordenadas de la gota, ~200 de ancho)
const GOTA = 'M0 -138 C34 -92 100 -40 100 22 C100 84 56 120 0 120 C-56 120 -100 84 -100 22 C-100 -40 -34 -92 0 -138 Z';
type Boca = 'sonrisa' | 'o' | 'feliz' | 'apurada';
const Gota: React.FC<{x: number; y: number; s?: number; r?: number; o?: number; boca?: Boca; mira?: P; t?: number; aplasta?: number; vidrio?: number; sombra?: boolean; cara?: number; children?: React.ReactNode}> = ({x, y, s = 1, r = 0, o = 1, boca = 'sonrisa', mira = {x: 0, y: 0}, t = 0, aplasta = 0, vidrio = 0, sombra = true, cara = 1, children}) => {
  const parpadea = (t * 1.1 + x * 0.013) % 2.7 < 0.1;
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s * (1 + aplasta * 0.14)} ${s * (1 - aplasta * 0.14)})`} opacity={o}>
      {sombra ? <ellipse cx={0} cy={126} rx={80} ry={14} fill="#000" opacity={0.25} /> : null}
      <path d={GOTA} fill="url(#grGota)" fillOpacity={1 - vidrio * 0.78} stroke={K.linea} strokeWidth={9} strokeLinejoin="round" />
      {children}
      <path d="M-60 -8 C-62 -46 -38 -76 -14 -98" stroke="#FFF6D0" strokeWidth={14} fill="none" strokeLinecap="round" opacity={0.8} />
      <circle cx={-56} cy={20} r={9} fill="#FFF6D0" opacity={0.8} />
      <g opacity={cara}>
        {parpadea ? <path d="M-46 30 h28 M18 30 h28" stroke={K.linea} strokeWidth={8} strokeLinecap="round" /> : (
          <>
            <ellipse cx={-32} cy={28} rx={15} ry={19} fill="#fff" stroke={K.linea} strokeWidth={5} />
            <ellipse cx={32} cy={28} rx={15} ry={19} fill="#fff" stroke={K.linea} strokeWidth={5} />
            <circle cx={-32 + mira.x * 6} cy={30 + mira.y * 7} r={8} fill={K.linea} />
            <circle cx={32 + mira.x * 6} cy={30 + mira.y * 7} r={8} fill={K.linea} />
          </>
        )}
        <circle cx={-62} cy={62} r={13} fill="#E9735A" opacity={0.45} /><circle cx={62} cy={62} r={13} fill="#E9735A" opacity={0.45} />
        {boca === 'sonrisa' ? <path d="M-20 66 Q0 84 20 66" stroke={K.linea} strokeWidth={7} fill="none" strokeLinecap="round" /> : null}
        {boca === 'o' ? <ellipse cx={0} cy={74} rx={11} ry={13} fill="#6B2A12" stroke={K.linea} strokeWidth={5} /> : null}
        {boca === 'feliz' ? <path d="M-24 62 Q0 100 24 62 Z" fill="#6B2A12" stroke={K.linea} strokeWidth={6} strokeLinejoin="round" /> : null}
        {boca === 'apurada' ? <path d="M-20 76 Q-10 66 0 76 Q10 86 20 76" stroke={K.linea} strokeWidth={7} fill="none" strokeLinecap="round" /> : null}
      </g>
    </g>
  );
};

// Canicas: c carbono (negra), h hidrógeno (blanca, pequeña), o oxígeno (azul)
type Tipo = 'c' | 'h' | 'o';
const RAD: Record<Tipo, number> = {c: 30, h: 19, o: 30};
const RELL: Record<Tipo, string> = {c: 'url(#grC)', h: 'url(#grH)', o: 'url(#grO)'};
const HALO: Record<Tipo, string> = {c: '#FFD36A', h: '#FFFFFF', o: '#7CC0FF'};
const Canica: React.FC<{x: number; y: number; tipo: Tipo; s?: number; luz?: number; o?: number}> = ({x, y, tipo, s = 1, luz = 0, o = 1}) => {
  const R = RAD[tipo];
  return (
    <g transform={`translate(${x} ${y}) scale(${s * (1 + luz * 0.22)})`} opacity={o}>
      {luz > 0 ? <circle r={R + 15} fill={HALO[tipo]} opacity={0.5 * luz} /> : null}
      <circle r={R} fill={RELL[tipo]} stroke={K.linea} strokeWidth={5} />
      <ellipse cx={-R * 0.35} cy={-R * 0.4} rx={R * 0.32} ry={R * 0.19} fill="#fff" opacity={0.8} transform={`rotate(-30 ${-R * 0.35} ${-R * 0.4})`} />
    </g>
  );
};

// Trocitos en los que se rompe la gota: CO₂ (carbono + 2 oxígenos, en línea) y agua (oxígeno + 2 hidrógenos, en V)
const Trozo: React.FC<{x: number; y: number; tipo: 'co2' | 'h2o'; s?: number; r?: number; o?: number}> = ({x, y, tipo, s = 1, r = 0, o = 1}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} opacity={o}>
    {tipo === 'co2' ? (
      <>
        <line x1={-52} y1={0} x2={52} y2={0} stroke={K.linea} strokeWidth={10} />
        <Canica x={-52} y={0} tipo="o" s={0.85} /><Canica x={52} y={0} tipo="o" s={0.85} /><Canica x={0} y={0} tipo="c" s={0.9} />
      </>
    ) : (
      <>
        <path d="M-32 30 L0 0 L32 30" stroke={K.linea} strokeWidth={9} fill="none" />
        <Canica x={-32} y={30} tipo="h" s={0.9} /><Canica x={32} y={30} tipo="h" s={0.9} /><Canica x={0} y={0} tipo="o" s={0.85} />
      </>
    )}
  </g>
);

// Mensajero de oxígeno: canica azul con cara, gorra y bracitos
const Mensajero: React.FC<{x: number; y: number; s?: number; r?: number; brazos?: number; t: number; i?: number}> = ({x, y, s = 1, r = 0, brazos = 0, t, i = 0}) => {
  const b = brazos * 34 + Math.sin(t * 9 + i) * 6;
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
      <path d={`M-28 6 Q-50 ${-4 - b * 0.4} -56 ${-14 - b}`} stroke={K.linea} strokeWidth={9} fill="none" strokeLinecap="round" />
      <path d={`M28 6 Q50 ${-4 - b * 0.4} 56 ${-14 - b}`} stroke={K.linea} strokeWidth={9} fill="none" strokeLinecap="round" />
      <circle cx={-56} cy={-14 - b} r={8} fill="#9CCBFF" stroke={K.linea} strokeWidth={4} /><circle cx={56} cy={-14 - b} r={8} fill="#9CCBFF" stroke={K.linea} strokeWidth={4} />
      <circle r={34} fill="url(#grO)" stroke={K.linea} strokeWidth={6} />
      <path d="M-28 -18 Q0 -50 28 -18 Z" fill={C.teal} stroke={K.linea} strokeWidth={5} strokeLinejoin="round" />
      <path d="M18 -20 L40 -16" stroke={K.linea} strokeWidth={7} strokeLinecap="round" />
      <circle cx={-11} cy={0} r={8} fill="#fff" /><circle cx={11} cy={0} r={8} fill="#fff" />
      <circle cx={-10} cy={1} r={4} fill={K.linea} /><circle cx={12} cy={1} r={4} fill={K.linea} />
      <path d="M-9 14 Q0 21 9 14" stroke={K.linea} strokeWidth={4} fill="none" strokeLinecap="round" />
    </g>
  );
};

// Burbuja de refresco
const Burbuja: React.FC<{x: number; y: number; r: number; o?: number}> = ({x, y, r, o = 1}) => (
  <g opacity={o}>
    <circle cx={x} cy={y} r={r} fill={C.espuma} fillOpacity={0.14} stroke={C.espuma} strokeWidth={Math.max(3, r * 0.11)} />
    <path d={`M${x - r * 0.55} ${y - r * 0.15} A${r * 0.6} ${r * 0.6} 0 0 1 ${x - r * 0.12} ${y - r * 0.6}`} stroke="#fff" strokeWidth={Math.max(2.5, r * 0.13)} fill="none" strokeLinecap="round" />
  </g>
);

// Pesa de hierro de un kilo (origen en la base). parte: lo que queda de ella (0-1)
const Pesa: React.FC<{x: number; y: number; s?: number; o?: number; r?: number; parte?: number; derrite?: number}> = ({x, y, s = 1, o = 1, r = 0, parte = 1, derrite = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s * (1 + derrite * 0.25)} ${s * parte * (1 - derrite * 0.6)})`} opacity={o}>
    <path d="M-46 0 L46 0 L38 -72 L-38 -72 Z" fill="url(#grHierro)" stroke={K.linea} strokeWidth={7} strokeLinejoin="round" />
    <path d="M-20 -72 Q-20 -104 0 -104 Q20 -104 20 -72" stroke={K.linea} strokeWidth={16} fill="none" />
    <path d="M-20 -72 Q-20 -104 0 -104 Q20 -104 20 -72" stroke={C.hierroLuz} strokeWidth={7} fill="none" />
    <path d="M-24 -44 h48 M-30 -24 h60" stroke="#1A1D20" strokeWidth={5} strokeLinecap="round" opacity={0.7} />
    <path d="M-34 -62 L-40 -8" stroke="#fff" strokeWidth={5} opacity={0.25} strokeLinecap="round" />
  </g>
);

// Fuelle de cobre y cuero (un pulmón del taller). Origen en la tabla de abajo; la boquilla apunta arriba
const Fuelle: React.FC<{x: number; y: number; s?: number; abre: number; r?: number}> = ({x, y, s = 1, abre, r = 0}) => {
  const H = 50 + abre * 90;
  const pliegues = 5;
  const pts = Array.from({length: pliegues * 2 + 1}, (_, i) => ({y: -26 - (H * i) / (pliegues * 2), w: i % 2 ? 104 : 128}));
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
      <path d={'M' + pts.map((p) => `${-p.w} ${p.y}`).join(' L') + ' L' + pts.slice().reverse().map((p) => `${p.w} ${p.y}`).join(' L') + ' Z'} fill={C.cuero} stroke={K.linea} strokeWidth={7} strokeLinejoin="round" />
      {pts.filter((_, i) => i % 2 === 0).map((p, i) => <line key={i} x1={-p.w} y1={p.y} x2={p.w} y2={p.y} stroke={C.cueroOsc} strokeWidth={6} />)}
      <rect x={-150} y={-30} width={300} height={34} rx={16} fill={C.madera} stroke={K.linea} strokeWidth={7} />
      <rect x={-150} y={-30 - H - 30} width={300} height={34} rx={16} fill={C.madera} stroke={K.linea} strokeWidth={7} />
      {[-110, 0, 110].map((xx) => <circle key={xx} cx={xx} cy={-30 - H - 13} r={6} fill={C.laton} />)}
      <path d={`M-30 ${-60 - H} L-18 ${-130 - H} L18 ${-130 - H} L30 ${-60 - H} Z`} fill="url(#grCobre)" stroke={K.linea} strokeWidth={7} strokeLinejoin="round" />
      <rect x={-26} y={-142 - H} width={52} height={18} rx={6} fill={C.laton} stroke={K.linea} strokeWidth={5} />
    </g>
  );
};

// Báscula antigua de plataforma (origen en el suelo, centro de la plataforma). aguja: 0 (cero) … 1 (todo el peso)
const Bascula: React.FC<{x: number; y: number; s?: number; aguja: number; t: number; dial?: boolean}> = ({x, y, s = 1, aguja, t, dial = true}) => {
  const a = lerp(-70, 70, aguja) + Math.sin(t * 13) * 1.5;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx={0} cy={6} rx={480} ry={26} fill="#000" opacity={0.3} />
      {[-400, 400].map((xx) => <path key={xx} d={`M${xx - 30} 0 L${xx + 30} 0 L${xx + 18} -40 L${xx - 18} -40 Z`} fill={C.hierro} stroke={K.linea} strokeWidth={7} />)}
      <rect x={-450} y={-84} width={900} height={48} rx={10} fill="url(#grHierro)" stroke={K.linea} strokeWidth={8} />
      <rect x={-430} y={-98} width={860} height={18} rx={6} fill={C.laton} stroke={K.linea} strokeWidth={6} />
      {Array.from({length: 9}, (_, i) => <circle key={i} cx={-400 + i * 100} cy={-60} r={6} fill={C.laton} />)}
      {dial ? (
        <g>
          <rect x={-472} y={-560} width={56} height={470} rx={14} fill="url(#grHierro)" stroke={K.linea} strokeWidth={8} />
          <g transform="translate(-444 -640)">
            <circle r={128} fill={C.laton} stroke={K.linea} strokeWidth={9} />
            <circle r={106} fill={C.papel} stroke={C.latonOsc} strokeWidth={5} />
            {Array.from({length: 15}, (_, i) => { const an = ((-70 + i * 10) * Math.PI) / 180; return <line key={i} x1={Math.sin(an) * 82} y1={-Math.cos(an) * 82} x2={Math.sin(an) * (i % 7 === 0 ? 62 : 72)} y2={-Math.cos(an) * (i % 7 === 0 ? 62 : 72)} stroke={K.linea} strokeWidth={i % 7 === 0 ? 7 : 4} />; })}
            <g transform={`rotate(${a})`}><path d="M-8 18 L0 -92 L8 18 Z" fill={C.rojo} stroke={K.linea} strokeWidth={4} strokeLinejoin="round" /></g>
            <circle r={14} fill={C.laton} stroke={K.linea} strokeWidth={5} />
            <path d="M-80 -60 A100 100 0 0 1 -20 -98" stroke="#fff" strokeWidth={10} fill="none" opacity={0.5} strokeLinecap="round" />
          </g>
        </g>
      ) : null}
    </g>
  );
};

// Balanza de dos platos (para «comes» y «gastas»). inc > 0: baja el plato derecho
const Balanza: React.FC<{x: number; y: number; s?: number; inc: number; izq?: React.ReactNode; der?: React.ReactNode; tI: string; tD: string}> = ({x, y, s = 1, inc, izq, der, tI, tD}) => {
  const dy = inc * 46;
  const plato = (xx: number, yy: number, hijo: React.ReactNode, rot: string) => (
    <g transform={`translate(${xx} ${yy})`}>
      <rect x={-12} y={-6} width={24} height={60} fill={C.latonOsc} stroke={K.linea} strokeWidth={6} />
      <path d="M-170 -8 Q0 46 170 -8 Z" fill={C.laton} stroke={K.linea} strokeWidth={8} strokeLinejoin="round" />
      <path d="M-140 -2 Q0 30 140 -2" stroke="#FFE7A8" strokeWidth={6} fill="none" opacity={0.6} />
      <g transform="translate(0 -10)">{hijo}</g>
      <g transform="translate(0 112)">
        <rect x={-120} y={-34} width={240} height={64} rx={12} fill={C.papel} stroke={K.linea} strokeWidth={6} />
        <Txt x={0} y={14} s={44} c={K.linea}>{rot}</Txt>
      </g>
    </g>
  );
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx={0} cy={6} rx={300} ry={24} fill="#000" opacity={0.3} />
      <path d="M-160 0 L160 0 L100 -60 L-100 -60 Z" fill="url(#grHierro)" stroke={K.linea} strokeWidth={8} strokeLinejoin="round" />
      <rect x={-26} y={-300} width={52} height={250} rx={12} fill="url(#grHierro)" stroke={K.linea} strokeWidth={8} />
      <g transform={`rotate(${inc * 7} 0 -300)`}>
        <rect x={-330} y={-318} width={660} height={36} rx={18} fill={C.laton} stroke={K.linea} strokeWidth={8} />
        <path d="M0 -300 L0 -400" stroke={K.linea} strokeWidth={9} />
        <path d="M-6 -300 L0 -390 L6 -300 Z" fill={C.rojo} stroke={K.linea} strokeWidth={4} />
      </g>
      <circle cx={0} cy={-300} r={22} fill={C.laton} stroke={K.linea} strokeWidth={6} />
      {plato(-320, -360 - dy, izq, tI)}
      {plato(320, -360 + dy, der, tD)}
    </g>
  );
};

// Calu de perfil (mira a la derecha), en primer plano. sopla 0-1 (labios en «o» y moflete inflado)
const CaluPerfil: React.FC<{x: number; y: number; s?: number; sopla: number; cejas?: number; mira?: P; t: number; ojos?: 'abiertos' | 'cerrados'}> = ({x, y, s = 1, sopla, cejas = 0, mira = {x: 1, y: 0}, t, ojos = 'abiertos'}) => {
  const parp = (t * 0.9 + 0.4) % 3 < 0.09 || ojos === 'cerrados';
  const resp = Math.sin(t * 2.4) * 4;
  return (
    <g transform={`translate(${x} ${y + resp}) scale(${s})`}>
      <path d="M-300 380 C-280 240 -140 200 -40 206 C60 210 140 250 170 380 Z" fill={K.camiseta} stroke={K.linea} strokeWidth={10} strokeLinejoin="round" />
      <path d="M-70 208 Q0 250 70 214" stroke={K.camisetaOsc} strokeWidth={14} fill="none" strokeLinecap="round" />
      <path d="M-56 120 L-60 222 Q0 246 52 220 L48 120 Z" fill={K.pielSombra} stroke={K.linea} strokeWidth={9} strokeLinejoin="round" />
      <path d="M-150 -40 C-160 -170 -40 -215 50 -200 C140 -186 180 -110 176 -30 C174 0 186 20 198 38 C206 52 194 62 180 64 C184 82 182 102 174 114 C160 152 110 174 40 178 C-60 182 -140 122 -150 -40 Z" fill={K.piel} stroke={K.linea} strokeWidth={11} strokeLinejoin="round" />
      <circle cx={112 + sopla * 6} cy={86} r={30 + sopla * 22} fill="#E9735A" opacity={0.28 + sopla * 0.2} />
      <path d="M-158 -28 C-176 -160 -60 -230 50 -214 C140 -202 188 -142 180 -72 C150 -122 90 -142 30 -130 C-30 -120 -60 -84 -70 -30 C-92 -42 -122 -32 -158 -28 Z" fill={K.pelo} stroke={K.linea} strokeWidth={10} strokeLinejoin="round" />
      <path d="M20 -212 C26 -250 60 -262 84 -246 C62 -240 52 -226 50 -210 Z" fill={K.pelo} stroke={K.linea} strokeWidth={8} strokeLinejoin="round" />
      <ellipse cx={-42} cy={14} rx={34} ry={46} fill={K.pielSombra} stroke={K.linea} strokeWidth={9} />
      <path d="M-50 -6 Q-28 10 -46 34" stroke={K.linea} strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.6} />
      <rect x={72} y={-84 - cejas * 16} width={66} height={14} rx={7} fill={K.pelo} transform={`rotate(${-6 - cejas * 6} 105 ${-77 - cejas * 16})`} />
      {parp ? <path d="M88 -18 Q110 -4 132 -18" stroke={K.linea} strokeWidth={9} fill="none" strokeLinecap="round" /> : (
        <g>
          <ellipse cx={112} cy={-22} rx={23} ry={29} fill="#fff" stroke={K.linea} strokeWidth={6} />
          <circle cx={116 + mira.x * 7} cy={-20 + mira.y * 8} r={12} fill={K.linea} />
          <circle cx={120 + mira.x * 7} cy={-25 + mira.y * 8} r={4} fill="#fff" />
        </g>
      )}
      {sopla > 0.3 ? (
        <g>
          <ellipse cx={188} cy={100} rx={16 + sopla * 4} ry={20} fill={K.pielSombra} stroke={K.linea} strokeWidth={7} />
          <ellipse cx={194} cy={100} rx={8} ry={11} fill="#5B2A22" />
        </g>
      ) : <path d="M150 100 Q166 112 178 100" stroke={K.linea} strokeWidth={9} fill="none" strokeLinecap="round" />}
    </g>
  );
};

// Chorro de burbujas que sale de una boca (b) hacia la derecha y arriba; algunas llevan dentro una gotita de grasa deshaciéndose
const Chorro: React.FC<{t: number; b: P; n?: number; largo?: number; sube?: number; fuerza?: number; gotas?: boolean; semilla?: number}> = ({t, b, n = 26, largo = 720, sube = 320, fuerza = 1, gotas = true, semilla = 1}) => (
  <g>
    {Array.from({length: n}, (_, i) => {
      const q = (t * (0.42 + rnd(i, semilla + 4) * 0.25) * fuerza + rnd(i, semilla)) % 1;
      const x = b.x + 20 + q * largo + Math.sin(t * 3 + i) * 14 * q;
      const y = b.y - q * sube + (rnd(i, semilla + 2) - 0.5) * 220 * q + Math.cos(t * 2.4 + i) * 10;
      const r = 10 + q * (26 + rnd(i, semilla + 6) * 40);
      const o = Math.min(1, q * 6) * (1 - easeIn(prog(q, 0.75, 1)));
      const conGota = gotas && i % 4 === 0;
      return (
        <g key={i}>
          <Burbuja x={x} y={y} r={r} o={o} />
          {conGota && q < 0.7 ? (
            <g opacity={o}>
              <Gota x={x} y={y + 4} s={(r / 150) * (1 - q * 1.2)} t={t} sombra={false} cara={q < 0.35 ? 1 : 0} boca="feliz" />
              {[0, 1, 2].map((j) => <circle key={j} cx={x + Math.cos(j * 2.1 + t * 4) * r * 0.5 * q * 1.6} cy={y + Math.sin(j * 2.1 + t * 4) * r * 0.5 * q * 1.6} r={3 + q * 3} fill={j ? '#2B2B33' : '#5DA0FF'} opacity={prog(q, 0.15, 0.3)} />)}
            </g>
          ) : null}
        </g>
      );
    })}
  </g>
);

// Plano del soplido (fotograma 0 y bucle del final)
const PlanoSoplo: React.FC<{t: number; aguja: number; fuerza?: number}> = ({t, aguja, fuerza = 1}) => {
  const boca: P = {x: 230 + 194 * 1.3, y: 900 + 100 * 1.3};
  return (
    <g>
      <Taller t={t} />
      <g opacity={0.75}><Bascula x={830} y={1330} s={0.42} aguja={aguja} t={t} /></g>
      <Chorro t={t} b={boca} fuerza={fuerza} />
      <CaluPerfil x={230} y={900} s={1.3} sopla={1} cejas={0.3} t={t} />
      {Array.from({length: 5}, (_, i) => { const q = (t * 2.2 + i / 5) % 1; return <path key={i} d={`M${boca.x + 30 + q * 160} ${boca.y - 30 + (i - 2) * 26} q30 ${-6 + i * 3} 60 0`} stroke="#fff" strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.35 * (1 - q)} />; })}
    </g>
  );
};

// ═════════════════════════════════════════════════════════════════════════════════════════
// e0 · Calu de perfil sopla burbujas de refresco con gotas de grasa dentro; una cerilla intenta prender una y se apaga
const EscSoplo: React.FC<E> = ({t, d, c}) => {
  const tQ = c('quema'), tSale = c('sale'), tBoca = c('boca');
  const cer = ease(prog(t, tQ - 0.75, tQ - 0.15)) * (1 - ease(prog(t, tQ + 0.75, tQ + 1.15)));
  const llama = t < tQ + 0.3 ? prog(t, tQ - 0.4, tQ - 0.15) : 1 - prog(t, tQ + 0.3, tQ + 0.42);
  const humo = prog(t, tQ + 0.38, tQ + 1.25);
  const deshace = ease(prog(t, tSale - 0.05, tBoca + 0.05));
  const heroe: P = {x: 760 + Math.sin(t * 2) * 12, y: 1160 + Math.cos(t * 1.7) * 12 - ease(prog(t, tSale - 0.2, tBoca)) * 240};
  const llena = easeIn(prog(t, tBoca - 0.2, d));
  const abre = ease(prog(t, 0, 2.4));
  const z = lerp(1.24, 1.04, abre) * lerp(1, 1.5, llena);
  const fx = lerp(lerp(500, 560, abre), 760, llena), fy = lerp(1010, 960, abre);
  const punta: P = {x: lerp(1180, 820, cer), y: lerp(1560, 1262, cer)};
  const parpadeo = 1 + Math.sin(t * 40) * 0.12;
  const sorpresa = t > tQ - 0.4 && t < tQ + 0.5;
  return (
    <>
      <GrDefs />
      <Cam z={z} fx={fx} fy={fy} rot={Math.sin(t * 0.8) * 0.6}>
        <PlanoSoplo t={t + 0.6} aguja={lerp(0.85, 0.3, ease(prog(t, 0, d)))} fuerza={1 + llena * 0.8} />
        {deshace < 1 ? (
          <g>
            <Burbuja x={heroe.x} y={heroe.y + 6} r={lerp(112, 150, deshace)} o={1 - deshace * 0.5} />
            <Gota x={heroe.x} y={heroe.y} s={0.62 * (1 - deshace)} t={t} sombra={false} boca={sorpresa ? 'o' : t > tQ ? 'feliz' : 'sonrisa'} mira={t < tQ + 0.6 ? {x: 0.7, y: 0.8} : {x: -0.6, y: -0.3}} aplasta={golpe(t, tQ + 0.4, 0.3)} />
            {deshace > 0 ? Array.from({length: 8}, (_, i) => { const an = (i / 8) * Math.PI * 2 + t; const rr = deshace * 150; return <Canica key={i} x={heroe.x + Math.cos(an) * rr} y={heroe.y + Math.sin(an) * rr - deshace * 80} tipo={i % 3 === 0 ? 'c' : i % 3 === 1 ? 'h' : 'o'} s={0.8} o={1 - deshace * 0.6} />; }) : null}
          </g>
        ) : null}
        {cer > 0 ? (
          <g>
            <line x1={punta.x} y1={punta.y} x2={punta.x + 170} y2={punta.y + 250} stroke={K.linea} strokeWidth={26} strokeLinecap="round" />
            <line x1={punta.x} y1={punta.y} x2={punta.x + 170} y2={punta.y + 250} stroke="#E8C48A" strokeWidth={14} strokeLinecap="round" />
            <ellipse cx={punta.x} cy={punta.y} rx={18} ry={24} fill={humo > 0 ? '#3A2A22' : C.rojo} stroke={K.linea} strokeWidth={6} transform={`rotate(-34 ${punta.x} ${punta.y})`} />
            {llama > 0 ? (
              <g transform={`translate(${punta.x} ${punta.y - 18}) scale(${llama * parpadeo} ${llama * (1 + Math.sin(t * 33) * 0.15)})`}>
                <path d="M0 -96 C30 -60 40 -30 34 -4 C28 20 -28 20 -34 -4 C-40 -30 -20 -50 0 -96 Z" fill="#FF8A2A" stroke={K.linea} strokeWidth={6} />
                <path d="M0 -56 C14 -36 18 -18 14 -4 C8 8 -8 8 -14 -4 C-18 -18 -8 -32 0 -56 Z" fill="#FFE27A" />
              </g>
            ) : null}
            {humo > 0 && humo < 1 ? (
              <g opacity={1 - humo}>
                {[0, 1, 2].map((i) => <path key={i} d={`M${punta.x + (i - 1) * 16} ${punta.y - 30 - humo * 150 - i * 30} q-22 -30 0 -60 q22 -30 0 -60`} stroke="#C9CCC4" strokeWidth={12} fill="none" strokeLinecap="round" />)}
                <g transform={`translate(${punta.x - 120} ${punta.y - 150 - humo * 40}) scale(${back(prog(humo, 0, 0.25))})`}><Txt x={0} y={0} s={70} c={K.crema}>pff</Txt></g>
              </g>
            ) : null}
          </g>
        ) : null}
      </Cam>
      {llena > 0 ? Array.from({length: 26}, (_, i) => {
        const q = prog(t, tBoca - 0.2 + rnd(i, 3) * 0.3, d);
        if (q <= 0) return null;
        return <Burbuja key={i} x={rnd(i) * 1080} y={1500 - rnd(i, 2) * 1000 - q * 260} r={30 + easeOut(q) * (60 + rnd(i, 5) * 110)} o={Math.min(1, q * 3)} />;
      }) : null}
      <Vineta />
    </>
  );
};

// e1 · El tablero de fichas: batas y silbatos, casi todas con una llamita (la respuesta equivocada) y sello rojo
const BIEN = [4, 7];
const Ficha: React.FC<{tipo: 'med' | 'ent'; bien: boolean; t: number; i: number}> = ({tipo, bien, t, i}) => (
  <g>
    <rect x={-118} y={-128} width={236} height={256} rx={14} fill="#000" opacity={0.3} transform="translate(8 10)" />
    <rect x={-118} y={-128} width={236} height={256} rx={14} fill={C.papel} stroke={K.linea} strokeWidth={7} />
    <path d="M-118 -60 L118 -60" stroke="#E0B8A0" strokeWidth={4} />
    {tipo === 'med' ? (
      <g transform="translate(0 -92)">
        <path d="M-40 -22 L-16 -30 L0 2 L16 -30 L40 -22 L46 30 L-46 30 Z" fill="#fff" stroke={K.linea} strokeWidth={5} strokeLinejoin="round" />
        <path d="M-16 -30 L0 2 L16 -30" stroke={K.linea} strokeWidth={4} fill="none" />
        <path d="M-12 -6 Q-20 22 0 24 Q20 22 12 -6" stroke={C.teal} strokeWidth={5} fill="none" /><circle cx={0} cy={24} r={6} fill={C.teal} stroke={K.linea} strokeWidth={3} />
      </g>
    ) : (
      <g transform={`translate(0 -92) rotate(${Math.sin(t * 3 + i) * 6})`}>
        <path d="M-50 -30 Q0 -6 50 -30" stroke={C.rojo} strokeWidth={5} fill="none" />
        <ellipse cx={4} cy={6} rx={34} ry={22} fill="#C9D2D8" stroke={K.linea} strokeWidth={5} />
        <rect x={-46} y={-8} width={30} height={16} rx={4} fill="#C9D2D8" stroke={K.linea} strokeWidth={5} />
        <circle cx={10} cy={2} r={7} fill={K.linea} />
      </g>
    )}
    {[0, 1].map((j) => <path key={j} d={`M-90 ${-30 + j * 26} h${120 - j * 40}`} stroke="#B8AE98" strokeWidth={8} strokeLinecap="round" />)}
    {bien ? (
      <g transform="translate(10 62)">
        {[[-36, 10, 20], [8, -10, 26], [42, 16, 15], [-4, 36, 12]].map((b, j) => <circle key={j} cx={b[0]} cy={b[1] + Math.sin(t * 4 + j) * 4} r={b[2]} fill="none" stroke={C.aguaOsc} strokeWidth={6} />)}
      </g>
    ) : (
      <g transform={`translate(0 66) scale(${1 + Math.sin(t * 14 + i) * 0.06})`}>
        <path d="M0 -50 C22 -24 30 -6 26 10 C22 30 -22 30 -26 10 C-30 -6 -14 -22 0 -50 Z" fill="#FF8A2A" stroke={K.linea} strokeWidth={5} />
        <path d="M0 -20 C10 -8 12 2 10 10 C6 18 -6 18 -10 10 C-12 2 -6 -10 0 -20 Z" fill="#FFE27A" />
      </g>
    )}
  </g>
);
const EscExamen: React.FC<E> = ({t, d, c}) => {
  const tMed = c('médicos'), tEnt = c('entrenadores'), tFal = c('falló');
  const sello = (i: number) => tFal - 0.45 + [0, 3, 1, 5, 7, 2, 8, 6, 4].indexOf(i) * 0.075;
  const sacude = Array.from({length: 9}, (_, i) => golpe(t, sello(i) + 0.12, 0.18)).reduce((a, b) => Math.max(a, b), 0);
  const nervios = t > sello(0) && t < tFal + 0.3;
  return (
    <>
      <GrDefs />
      <Cam z={lerp(1.25, 1.0, easeOut(prog(t, 0, 0.6))) * lerp(1, 1.04, prog(t, 0.6, d)) + sacude * 0.02} fx={540 + Math.sin(t * 70) * 8 * sacude} fy={980} rot={lerp(-3, 0, ease(prog(t, 0, 0.8)))}>
        <Taller t={t} px={-t * 40} />
        <rect x={84} y={520} width={912} height={900} rx={26} fill={C.cobreOsc} stroke={K.linea} strokeWidth={10} />
        <rect x={110} y={546} width={860} height={848} rx={14} fill="#B98A56" />
        {Array.from({length: 60}, (_, i) => <circle key={i} cx={130 + rnd(i, 4) * 820} cy={566 + rnd(i, 8) * 808} r={3 + rnd(i, 2) * 4} fill="#8A6038" opacity={0.6} />)}
        {Array.from({length: 9}, (_, i) => {
          const tipo = i % 2 === 0 ? 'med' : 'ent';
          const k = i % 2 === 0 ? i / 2 : (i - 1) / 2;
          const t0 = (tipo === 'med' ? tMed : tEnt) - 0.18 + k * 0.07;
          const q = easeOut(prog(t, t0, t0 + 0.3));
          if (q <= 0) return null;
          const x = 250 + (i % 3) * 290, y = 700 + Math.floor(i / 3) * 280;
          const ts = sello(i), ks = prog(t, ts, ts + 0.14);
          const bien = BIEN.includes(i);
          return (
            <g key={i} transform={`translate(${x} ${lerp(y + 1000, y, q)}) rotate(${lerp(i % 2 ? 30 : -30, (rnd(i) - 0.5) * 6, q)})`}>
              <Ficha tipo={tipo} bien={bien} t={t} i={i} />
              <circle cx={0} cy={-118} r={13} fill={C.rojo} stroke={K.linea} strokeWidth={5} />
              {ks > 0 ? (
                <g transform={`rotate(${(rnd(i, 7) - 0.5) * 24}) scale(${lerp(1.9, 1, easeIn(ks))})`} opacity={Math.min(1, ks * 3)}>
                  {bien ? (
                    <g><circle r={78} fill="none" stroke={C.verde} strokeWidth={16} /><path d="M-36 0 L-8 28 L40 -30" stroke={C.verde} strokeWidth={20} fill="none" strokeLinecap="round" strokeLinejoin="round" /></g>
                  ) : (
                    <g><path d="M-70 -70 L70 70 M70 -70 L-70 70" stroke={C.rojo} strokeWidth={26} strokeLinecap="round" opacity={0.92} /><path d="M-70 -70 L70 70 M70 -70 L-70 70" stroke="#FF8A8A" strokeWidth={6} strokeLinecap="round" strokeDasharray="10 26" /></g>
                  )}
                </g>
              ) : null}
            </g>
          );
        })}
        <Gota x={140} y={1440 + Math.sin(t * 3) * 6} s={0.5} r={14} t={t} boca={t > tFal ? 'feliz' : nervios ? 'apurada' : 'sonrisa'} mira={{x: 0.8, y: -0.8}} aplasta={sacude * 0.4} />
        <Burbuja x={226} y={1372 - ((t * 60) % 60)} r={16} />
      </Cam>
      <Fuente x={560} y={1480} texto={FUENTE} k={prog(t, tFal - 0.1, tFal + 0.15)} />
      <Vineta />
    </>
  );
};

// e2 · Dentro de la gota: canicas negras (carbono), blancas pequeñas (hidrógeno) y unas pocas azules (oxígeno)
const CANICAS: {x: number; y: number; tipo: Tipo}[] = (() => {
  const out: {x: number; y: number; tipo: Tipo}[] = [];
  for (let fila = 0; fila < 9; fila++) {
    const y = -96 + fila * 26;
    for (let col = -4; col <= 4; col++) {
      const x = col * 28 + (fila % 2 ? 14 : 0);
      const dentro = (x / 80) ** 2 + ((y - 24) / 88) ** 2 < 1 || (y < 6 && y > -110 && Math.abs(x) < (y + 128) * 0.5);
      if (dentro) out.push({x, y, tipo: (out.length % 3 === 0 ? 'c' : 'h') as Tipo});
    }
  }
  const n = out.length;
  [0.18, 0.44, 0.63, 0.86].forEach((f) => { out[Math.floor(n * f)].tipo = 'o'; });
  return out;
})();
const EscCanicas: React.FC<E> = ({t, d, c}) => {
  const tGota = c('gota'), tCar = c('carbono'), tHid = c('hidrógeno'), tOxi = c('oxígeno');
  const vid = ease(prog(t, 0.75, 1.55));
  const entra = back(prog(t, 0, 0.42));
  const activo = (tipo: Tipo) => (tipo === 'c' ? prog(t, tCar - 0.08, tCar + 0.12) * (1 - prog(t, tHid - 0.1, tHid + 0.05)) : tipo === 'h' ? prog(t, tHid - 0.08, tHid + 0.12) * (1 - prog(t, tOxi - 0.1, tOxi + 0.05)) : prog(t, tOxi - 0.08, tOxi + 0.12));
  const tNom: Record<Tipo, number> = {c: tCar, h: tHid, o: tOxi};
  const alguno = t > tCar - 0.08;
  const z = lerp(1.0, 1.32, ease(prog(t, 0.6, 1.7))) * lerp(1, 1.06, prog(t, 1.7, d));
  return (
    <>
      <GrDefs />
      <Cam z={z} fx={540 + Math.sin(t * 0.9) * 10} fy={lerp(960, 1040, ease(prog(t, 0.6, 1.7)))}>
        <Taller t={t} px={t * 30} />
        <ellipse cx={540} cy={1376} rx={260} ry={46} fill={C.cobreOsc} stroke={K.linea} strokeWidth={9} />
        <path d="M330 1376 L380 1500 L700 1500 L750 1376" fill="url(#grCobreV)" stroke={K.linea} strokeWidth={9} strokeLinejoin="round" />
        <ellipse cx={540} cy={1370} rx={240} ry={34} fill={C.cobreLuz} opacity={0.4} />
        <g transform={`translate(0 ${(1 - entra) * -700})`}>
          <Gota x={540} y={1010 + Math.sin(t * 2) * 8} s={2.7} t={t} vidrio={vid} boca={vid > 0.5 && t < tCar ? 'o' : alguno ? 'feliz' : 'sonrisa'} mira={vid > 0.4 ? {x: 0, y: 1} : {x: 0, y: 0}} aplasta={golpe(t, tGota, 0.3) + golpe(t, 0.42, 0.25)} cara={1 - vid * 0.35}>
            {vid > 0 ? CANICAS.map((m, i) => {
              const a = activo(m.tipo);
              const bote = golpe(t, tNom[m.tipo] + (i % 7) * 0.02, 0.32);
              return <Canica key={i} x={m.x + Math.sin(t * 2 + i) * 1.5} y={m.y - bote * 7} tipo={m.tipo} s={0.38} luz={a} o={vid * (alguno && a < 0.1 && t < d - 0.1 ? 0.55 : 1)} />;
            }) : null}
          </Gota>
        </g>
      </Cam>
      <Chip x={540} y={486} texto="CARBONO" k={activo('c')} color="#2B2B33" tinta="#fff" s={1.7} />
      <Chip x={540} y={486} texto="HIDRÓGENO" k={activo('h')} color="#FFFFFF" s={1.7} />
      <Chip x={540} y={486} texto="OXÍGENO" k={activo('o')} color="#3D7FE0" tinta="#fff" s={1.7} />
      <Vineta />
    </>
  );
};

// e3 · Con la inspiración, el fuelle baja mensajeros de oxígeno por el tubo; se agarran a la gota y la desmontan en trocitos
const EscRespira: React.FC<E> = ({t, d, c}) => {
  const tJun = c('junta'), tOxi = c('oxígeno'), tRes = c('respiras'), tRom = c('rompe'), tTro = c('trocitos');
  const D: P = {x: 540, y: 1250};
  const inspira = ease(prog(t, tJun - 0.3, tRes + 0.2)) * (1 - ease(prog(t, tRom, d)) * 0.6);
  const rom = ease(prog(t, tRom - 0.04, tRom + 0.22));
  const temblor = Math.sin(t * 60) * 9 * prog(t, tRom - 0.55, tRom) * (1 - rom);
  const q = prog(t, tRom, d);
  const ts = (i: number) => tOxi - 0.55 + i * 0.13;
  return (
    <>
      <GrDefs />
      <Cam z={lerp(1.14, 1.0, easeOut(prog(t, 0, 0.5))) + golpe(t, tRom, 0.4) * 0.06} fx={540} fy={lerp(840, 1100, ease(prog(t, tOxi - 0.3, tRes + 0.5)))}>
        <Taller t={t} px={-t * 25} />
        <path d="M330 590 C330 470 540 470 540 430" stroke={C.cobreOsc} strokeWidth={40} fill="none" />
        <path d="M330 590 C330 470 540 470 540 430" stroke="url(#grCobre)" strokeWidth={26} fill="none" />
        <Fuelle x={300} y={820} s={0.7} abre={inspira} r={-8} />
        <rect x={495} y={300} width={90} height={600} rx={20} fill={C.espuma} opacity={0.12} />
        <rect x={495} y={300} width={90} height={600} rx={20} fill="url(#grVidrio)" stroke={C.espuma} strokeOpacity={0.6} strokeWidth={7} />
        {[420, 640, 860].map((y) => <rect key={y} x={485} y={y} width={110} height={22} rx={8} fill={C.laton} stroke={K.linea} strokeWidth={5} />)}
        <path d="M470 900 L610 900 L660 980 L420 980 Z" fill="url(#grCobreV)" stroke={K.linea} strokeWidth={8} strokeLinejoin="round" />
        <ellipse cx={D.x} cy={D.y + 170} rx={230} ry={40} fill={C.cobreOsc} stroke={K.linea} strokeWidth={9} />
        <path d="M340 1420 L380 1540 L700 1540 L740 1420" fill="url(#grCobreV)" stroke={K.linea} strokeWidth={9} strokeLinejoin="round" />
        {rom < 1 ? <Gota x={D.x + temblor} y={D.y} s={1.25 * (1 + rom * 0.3)} o={1 - rom} t={t} boca={t > tRes ? 'o' : 'sonrisa'} mira={t < tRes ? {x: 0, y: -1} : {x: 0.4, y: -0.6}} aplasta={golpe(t, tRes + 0.1, 0.3) * 0.6} /> : null}
        {Array.from({length: 6}, (_, i) => {
          const t0 = ts(i);
          if (t < t0) return null;
          const an = ((-160 + i * 28) * Math.PI) / 180;
          const agarre: P = {x: D.x + Math.cos(an) * 170, y: D.y + 20 + Math.sin(an) * 170};
          const baja = prog(t, t0, t0 + 0.45), vuela = ease(prog(t, t0 + 0.45, t0 + 0.85));
          const tira = ease(prog(t, tRom - 0.35, tRom)) * 40;
          let p: P = baja < 1 ? {x: 540 + Math.sin(t * 8 + i) * 8, y: lerp(320, 940, easeIn(baja))} : lerpP({x: 540, y: 960}, agarre, vuela);
          if (vuela >= 1) p = {x: agarre.x + Math.cos(an) * tira + Math.sin(t * 7 + i) * 3, y: agarre.y + Math.sin(an) * tira};
          return <g key={i} opacity={1 - rom}><Mensajero x={p.x} y={p.y} s={0.95} r={vuela >= 1 ? (an * 180) / Math.PI + 90 : 0} brazos={vuela} t={t} i={i} /></g>;
        })}
        {q > 0 ? Array.from({length: 10}, (_, j) => {
          const an = (j / 10) * Math.PI * 2 - Math.PI / 2 + rnd(j) * 0.4;
          const dist = easeOut(q) * (240 + rnd(j, 2) * 160);
          const x = D.x + Math.cos(an) * dist, y = D.y + Math.sin(an) * dist * 0.8 - q * q * 260;
          const ch = golpe(t, tRom + 0.04 + j * 0.02, 0.5);
          return (
            <g key={j}>
              <Trozo x={x} y={y} tipo={j % 2 ? 'h2o' : 'co2'} s={1.2 * back(prog(q, 0, 0.2))} r={(rnd(j, 3) - 0.5) * 360 * q} />
              {ch > 0 ? Array.from({length: 6}, (_, k) => { const a2 = (k / 6) * Math.PI * 2; return <line key={k} x1={x + Math.cos(a2) * (50 + (1 - ch) * 40)} y1={y + Math.sin(a2) * (50 + (1 - ch) * 40)} x2={x + Math.cos(a2) * (74 + (1 - ch) * 60)} y2={y + Math.sin(a2) * (74 + (1 - ch) * 60)} stroke="#FFE27A" strokeWidth={7} strokeLinecap="round" opacity={ch} />; }) : null}
            </g>
          );
        }) : null}
        {t > tTro - 0.2 ? Array.from({length: 14}, (_, i) => { const qq = ((t - tTro + 0.2) * 0.9 + rnd(i, 6) * 0.3) % 1; return <Burbuja key={i} x={260 + rnd(i) * 560 + Math.sin(t * 3 + i) * 12} y={D.y - 100 - qq * 600} r={12 + rnd(i, 3) * 20} o={(1 - qq) * 0.8} />; }) : null}
      </Cam>
      <Vineta />
    </>
  );
};

// e4 · Diez pesas en la báscula; ocho y casi media se vuelven burbujas que suben por los dos fuelles y la chimenea-trombón hasta la boca
const XP = (i: number) => 580 + (i - 4.5) * 70;
const EscPesas: React.FC<E> = ({t, d, c}) => {
  const tKil = c('kilos'), tCasi = c('casi'), tPul = c('pulmones');
  const tc = (j: number) => lerp(tCasi - 0.15, tPul - 0.3, j / 8);
  const llega = (i: number) => 0.04 + i * 0.07;
  const n = Array.from({length: 10}, (_, i) => i).filter((i) => t >= llega(i) + 0.22).length;
  const conv = (j: number) => prog(t, tc(j), tc(j) + 0.22);
  const perdido = Array.from({length: 9}, (_, j) => (j < 8 ? conv(j) : conv(j) * 0.4)).reduce((a, b) => a + b, 0);
  const bombea = t > tCasi - 0.2 ? 0.5 + 0.5 * Math.sin(t * 11) : 0.3 + 0.1 * Math.sin(t * 3);
  const golpeSuelo = Array.from({length: 10}, (_, i) => golpe(t, llega(i) + 0.22, 0.15)).reduce((a, b) => Math.max(a, b), 0);
  const lleno = prog(t, tCasi, tPul + 0.15);
  const camino = (bx: number): P[] => [{x: bx, y: 990}, {x: bx, y: 850}, {x: bx, y: 760}, {x: 545, y: 700}, {x: 560, y: 610}, {x: 700, y: 590}, {x: 790, y: 610}, {x: 872, y: 548}, {x: 1010, y: 420}];
  const sobre = (pts: P[], u: number): P => { const s = clamp(u) * (pts.length - 1), k = Math.min(pts.length - 2, Math.floor(s)); return lerpP(pts[k], pts[k + 1], s - k); };
  const tubo = (dd: string) => (
    <g>
      <path d={dd} stroke={K.linea} strokeWidth={58} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <path d={dd} stroke="#1E4A44" strokeWidth={44} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <path d={dd} stroke={C.espuma} strokeOpacity={0.25} strokeWidth={12} fill="none" strokeLinecap="round" transform="translate(-10 -4)" />
    </g>
  );
  return (
    <>
      <GrDefs />
      <Cam z={lerp(1.12, 1.0, easeOut(prog(t, 0, 0.5))) * lerp(1, 1.03, prog(t, 0.5, d))} fx={540 + Math.sin(t * 0.7) * 8} fy={960 + golpeSuelo * 6}>
        <Taller t={t} px={t * 20} />
        {tubo('M390 860 L390 760 Q390 700 470 700 L545 700 M700 860 L700 760 Q700 700 620 700 L545 700 M545 700 L560 610 Q600 570 700 590 Q760 600 790 610')}
        {[[390, 790], [700, 790], [560, 640]].map((r, i) => <rect key={i} x={r[0] - 36} y={r[1] - 10} width={72} height={20} rx={7} fill={C.laton} stroke={K.linea} strokeWidth={5} />)}
        <Fuelle x={390} y={1010} s={0.62} abre={bombea} />
        <Fuelle x={700} y={1010} s={0.62} abre={1 - bombea} />
        <CaluPerfil x={790} y={500} s={0.42} sopla={t > tCasi ? 1 : 0} t={t} cejas={t > tCasi ? 0.6 : 0} />
        <Bascula x={540} y={1500} s={0.75} aguja={n / 10 - perdido / 10} t={t} />
        {Array.from({length: 10}, (_, i) => {
          const q = prog(t, llega(i), llega(i) + 0.22);
          if (q <= 0) return null;
          const j = 9 - i;
          const cv = j <= 8 ? conv(j) : 0;
          const parcial = j === 8;
          const y = lerp(900, 1426, easeIn(q));
          if (!parcial && cv >= 1) return null;
          return <Pesa key={i} x={XP(i)} y={y} s={0.75} parte={parcial ? lerp(1, 0.6, cv) : 1} o={parcial ? 1 : 1 - cv} derrite={parcial ? 0 : cv} r={(1 - q) * (i % 2 ? 20 : -20)} />;
        })}
        {Array.from({length: 9}, (_, j) => Array.from({length: j === 8 ? 2 : 4}, (_, k) => {
          const t0 = tc(j) + k * 0.05, u = prog(t, t0, t0 + 1.25);
          if (u <= 0 || u >= 1) return null;
          const i = 9 - j, bx = j % 2 ? 390 : 700;
          const p = u < 0.18 ? lerpP({x: XP(i), y: 1380}, {x: bx, y: 990}, u / 0.18) : sobre(camino(bx), (u - 0.18) / 0.82);
          return <Burbuja key={`${j}-${k}`} x={p.x + Math.sin(t * 9 + k) * 6} y={p.y} r={lerp(26, 16, u) + (u > 0.92 ? (u - 0.92) * 300 : 0)} />;
        }))}
        <g transform={`translate(600 1320) scale(${back(prog(t, tKil - 0.1, tKil + 0.2))})`}><Txt x={0} y={0} s={96} c={K.ambar}>10 kg</Txt></g>
      </Cam>
      <clipPath id="grClip84"><rect x={0} y={680 - 96 * lleno} width={600} height={140} /></clipPath>
      <g opacity={prog(t, tCasi - 0.2, tCasi)}>
        <Txt x={240} y={680} s={112} c="#000" o={0.35}>8,4 kg</Txt>
        <g clipPath="url(#grClip84)"><Txt x={240} y={680} s={112} c={C.espuma}>8,4 kg</Txt></g>
      </g>
      <Fuente x={560} y={1218} texto={FUENTE} k={prog(t, tCasi, tCasi + 0.25)} />
      <Vineta />
    </>
  );
};

// e5 · Las burbujas son las de un vaso de refresco recién servido
const EscVaso: React.FC<E> = ({t, d, c}) => {
  const tGas = c('gas'), tRef = c('refrescos');
  const abre = easeOut(prog(t, 0, 0.75));
  const nivel = 770;
  const VASO = 'M300 640 L360 1450 Q366 1480 400 1480 L680 1480 Q714 1480 720 1450 L780 640';
  const fizz = prog(t, tRef - 0.1, d);
  return (
    <>
      <GrDefs />
      <Cam z={lerp(2.6, 1.0, abre) * lerp(1, 1.04, prog(t, 0.75, d))} fx={lerp(560, 540, abre)} fy={lerp(1180, 1010, abre)}>
        <Taller t={t} px={t * 40} />
        <rect x={-400} y={1480} width={1900} height={90} fill={C.madera} stroke={K.linea} strokeWidth={8} />
        <rect x={-400} y={1480} width={1900} height={16} fill="#B97A46" />
        <ellipse cx={540} cy={1488} rx={250} ry={22} fill="#000" opacity={0.3} />
        <clipPath id="grClipVaso"><path d={`${VASO} Z`} /></clipPath>
        <g clipPath="url(#grClipVaso)">
          <rect x={280} y={nivel} width={520} height={760} fill="url(#grRefresco)" />
          <rect x={280} y={nivel - 8} width={520} height={22} fill="#FFF3C8" opacity={0.85} />
          {Array.from({length: 46}, (_, i) => {
            const qq = (t * (0.5 + rnd(i, 3) * 0.6) + rnd(i, 1)) % 1;
            return <Burbuja key={i} x={330 + rnd(i) * 420 + Math.sin(t * 4 + i) * 6} y={1470 - qq * (1470 - nivel)} r={4 + rnd(i, 5) * 11 + qq * 4} o={0.9} />;
          })}
          {[[400, 830, 12], [560, 800, -16], [470, 920, 30]].map((q2, i) => (
            <g key={i} transform={`translate(${q2[0]} ${q2[1] + Math.sin(t * 3 + i) * 10}) rotate(${q2[2] + Math.sin(t * 2 + i) * 5})`}>
              <rect x={-58} y={-58} width={116} height={116} rx={22} fill="#E8FBFF" opacity={0.75} stroke="#fff" strokeWidth={6} />
              <path d="M-38 -30 L-38 20 M-28 -40 L24 -40" stroke="#fff" strokeWidth={9} strokeLinecap="round" />
            </g>
          ))}
        </g>
        <path d={VASO} fill="url(#grVidrio)" stroke="#E6FFF8" strokeWidth={10} strokeLinejoin="round" />
        <path d={VASO} fill="none" stroke={K.linea} strokeWidth={4} opacity={0.5} />
        <path d="M330 700 L380 1400" stroke="#fff" strokeWidth={14} opacity={0.35} strokeLinecap="round" />
        <g transform={`rotate(${Math.sin(t * 2) * 2} 640 1300)`}>
          <line x1={640} y1={1300} x2={840} y2={500} stroke={K.linea} strokeWidth={34} strokeLinecap="round" />
          <line x1={640} y1={1300} x2={840} y2={500} stroke="#fff" strokeWidth={22} strokeLinecap="round" />
          <line x1={640} y1={1300} x2={840} y2={500} stroke={C.teal} strokeWidth={22} strokeDasharray="34 34" />
        </g>
        <g transform="translate(762 650) rotate(18)">
          <circle r={70} fill="#F7E04A" stroke={K.linea} strokeWidth={8} />
          <circle r={54} fill="#FFF7B0" />
          {Array.from({length: 8}, (_, i) => <line key={i} x1={0} y1={0} x2={Math.cos((i * Math.PI) / 4) * 50} y2={Math.sin((i * Math.PI) / 4) * 50} stroke="#F7E04A" strokeWidth={6} />)}
        </g>
        {fizz > 0 ? Array.from({length: 18}, (_, i) => {
          const qq = (fizz * 1.6 + rnd(i, 4)) % 1;
          const x = 320 + rnd(i) * 440 + (rnd(i, 2) - 0.5) * 120 * qq, y = nivel - Math.sin(qq * Math.PI) * (80 + rnd(i, 5) * 160);
          return <circle key={i} cx={x} cy={y} r={5 + rnd(i, 6) * 6} fill="#FFF3C8" opacity={1 - qq} />;
        }) : null}
      </Cam>
      {t > tGas - 0.1 ? (
        <g transform={`translate(540 520) scale(${back(prog(t, tGas - 0.1, tGas + 0.15)) * (1 + golpe(t, tRef, 0.3) * 0.08)}) rotate(-4)`}>
          <rect x={-150} y={-80} width={300} height={160} rx={40} fill={C.teal} stroke={K.linea} strokeWidth={9} />
          <Txt x={-22} y={36} s={110} c="#fff">CO</Txt>
          <Txt x={96} y={64} s={60} c="#fff">2</Txt>
        </g>
      ) : null}
      <Vineta />
    </>
  );
};

// e6 · La pesa y media que queda se derrite en agua que cae a tres frascos: sudor, pis y lágrimas
const FX = [230, 540, 830];
const Icono: React.FC<{i: number; t: number; g: number}> = ({i, t, g}) => (
  <g transform={`scale(${1 + g * 0.25})`}>
    <circle r={62} fill={C.papel} stroke={K.linea} strokeWidth={7} />
    {i === 0 ? (
      <g>
        <path d="M-44 20 Q0 -40 44 20" stroke={K.pielSombra} strokeWidth={30} fill="none" strokeLinecap="round" />
        <path d="M-30 -2 h22 M8 -2 h22" stroke={K.pelo} strokeWidth={8} strokeLinecap="round" />
        <path d={`M14 ${-30 + ((t * 40) % 40)} C22 ${-18 + ((t * 40) % 40)} 24 ${-8 + ((t * 40) % 40)} 14 ${0 + ((t * 40) % 40)} C4 ${-8 + ((t * 40) % 40)} 6 ${-18 + ((t * 40) % 40)} 14 ${-30 + ((t * 40) % 40)} Z`} fill={C.agua} stroke={K.linea} strokeWidth={4} />
      </g>
    ) : i === 1 ? (
      <g transform="translate(0 6)">
        <rect x={-18} y={-44} width={36} height={30} rx={6} fill="#fff" stroke={K.linea} strokeWidth={5} />
        <g transform={`rotate(${-g * 50} -30 -14)`}><path d="M-34 -14 L34 -14" stroke={K.linea} strokeWidth={8} strokeLinecap="round" /></g>
        <path d="M-36 -8 Q-36 26 0 28 Q36 26 36 -8 Z" fill="#fff" stroke={K.linea} strokeWidth={5} strokeLinejoin="round" />
        <path d="M-14 28 L-10 44 L10 44 L14 28" fill="#fff" stroke={K.linea} strokeWidth={5} strokeLinejoin="round" />
        <circle cx={-10} cy={6} r={4} fill={K.linea} /><circle cx={10} cy={6} r={4} fill={K.linea} />
        <path d="M-6 14 Q0 19 6 14" stroke={K.linea} strokeWidth={3} fill="none" strokeLinecap="round" />
      </g>
    ) : (
      <g>
        <path d="M-40 -6 Q0 -40 40 -6 Q0 24 -40 -6 Z" fill="#fff" stroke={K.linea} strokeWidth={5} />
        <circle cx={0} cy={-8} r={12} fill={K.linea} />
        <path d={`M24 ${10 + ((t * 36) % 34)} C30 ${20 + ((t * 36) % 34)} 30 ${28 + ((t * 36) % 34)} 24 ${32 + ((t * 36) % 34)} C18 ${28 + ((t * 36) % 34)} 18 ${20 + ((t * 36) % 34)} 24 ${10 + ((t * 36) % 34)} Z`} fill={C.agua} stroke={K.linea} strokeWidth={4} />
      </g>
    )}
  </g>
);
const EscAgua: React.FC<E> = ({t, d, c}) => {
  const tRes = c('resto'), tAgua = c('agua'), tw = [c('sudor'), c('pis'), c('lágrimas')];
  const der = ease(prog(t, tAgua - 0.1, tw[2] + 0.4));
  const llena = (i: number) => ease(prog(t, tw[i] - 0.3, tw[i] + 0.45));
  const ruta = (i: number): P[] => [{x: 540, y: 900}, {x: 540, y: 990}, {x: FX[i], y: 1060}, {x: FX[i], y: 1170}];
  const sobre = (pts: P[], u: number): P => { const s = clamp(u) * (pts.length - 1), k = Math.min(pts.length - 2, Math.floor(s)); return lerpP(pts[k], pts[k + 1], s - k); };
  const fx = 540 - 50 * ease(prog(t, tw[0] - 0.4, tw[0])) + 50 * ease(prog(t, tw[1] - 0.4, tw[1])) + 50 * ease(prog(t, tw[2] - 0.4, tw[2]));
  return (
    <>
      <GrDefs />
      <Cam z={lerp(1.14, 1.0, easeOut(prog(t, 0, 0.5)))} fx={fx} fy={lerp(840, 1010, ease(prog(t, tAgua - 0.1, tw[0])))}>
        <Taller t={t} px={-t * 30} />
        <rect x={300} y={738} width={480} height={34} rx={12} fill="url(#grCobreV)" stroke={K.linea} strokeWidth={8} />
        <path d="M400 772 L680 772 L580 880 L500 880 Z" fill="url(#grCobreV)" stroke={K.linea} strokeWidth={8} strokeLinejoin="round" />
        {[0, 1, 2].map((i) => {
          const dd = `M540 880 L540 990 Q540 1040 ${FX[i] === 540 ? 540 : FX[i] + (FX[i] < 540 ? 40 : -40)} 1060 ${FX[i] === 540 ? '' : `L${FX[i]} 1060`} L${FX[i]} 1170`;
          return <g key={i}><path d={dd} stroke={K.linea} strokeWidth={50} fill="none" strokeLinejoin="round" /><path d={dd} stroke="#1E4A44" strokeWidth={36} fill="none" strokeLinejoin="round" /><path d={dd} stroke={C.espuma} strokeOpacity={0.25} strokeWidth={10} fill="none" transform="translate(-8 0)" /></g>;
        })}
        <Pesa x={480} y={740} s={1.0} parte={1 - der * 0.85} derrite={der * 0.6} />
        <Pesa x={600} y={740} s={1.0} parte={0.6 * (1 - der * 0.85)} derrite={der * 0.6} />
        {der > 0 && der < 1 ? Array.from({length: 6}, (_, k) => { const qq = (t * 2.2 + k / 6) % 1; return <path key={k} d="M0 -16 C10 -2 12 6 0 14 C-12 6 -10 -2 0 -16 Z" transform={`translate(${470 + k * 26} ${750 + qq * 130}) scale(${1.2 - qq * 0.4})`} fill={C.agua} stroke={K.linea} strokeWidth={4} opacity={1 - qq * 0.6} />; }) : null}
        {[0, 1, 2].map((i) => Array.from({length: 7}, (_, k) => {
          const t0 = tw[i] - 0.75 + k * 0.1, u = prog(t, t0, t0 + 0.5);
          if (u <= 0 || u >= 1) return null;
          const p = sobre(ruta(i), u);
          return <path key={`${i}-${k}`} d="M0 -16 C10 -2 12 6 0 14 C-12 6 -10 -2 0 -16 Z" transform={`translate(${p.x} ${p.y}) scale(1.3)`} fill={C.agua} stroke={K.linea} strokeWidth={4} />;
        }))}
        {[0, 1, 2].map((i) => {
          const x = FX[i], ll = llena(i), g = golpe(t, tw[i], 0.4);
          return (
            <g key={i}>
              <ellipse cx={x} cy={1508} rx={130} ry={16} fill="#000" opacity={0.3} />
              <clipPath id={`grFr${i}`}><circle cx={x} cy={1380} r={118} /></clipPath>
              <circle cx={x} cy={1380} r={120} fill={C.espuma} opacity={0.1} />
              <g clipPath={`url(#grFr${i})`}>
                <rect x={x - 130} y={lerp(1500, 1300, ll) + Math.sin(t * 5 + i) * 5 * ll} width={260} height={260} fill="url(#grAgua)" />
                {ll > 0 ? Array.from({length: 5}, (_, k) => { const qq = (t * 0.8 + rnd(k, i)) % 1; return <circle key={k} cx={x - 70 + rnd(k, i + 2) * 140} cy={1490 - qq * 180 * ll} r={5 + rnd(k) * 5} fill="none" stroke="#fff" strokeWidth={3} opacity={0.7} />; }) : null}
              </g>
              <rect x={x - 36} y={1160} width={72} height={130} rx={10} fill={C.espuma} opacity={0.1} />
              <path d={`M${x - 36} 1160 L${x - 36} 1270 A120 120 0 1 0 ${x + 36} 1270 L${x + 36} 1160`} fill="url(#grVidrio)" stroke={C.espuma} strokeWidth={8} strokeLinejoin="round" />
              <rect x={x - 46} y={1150} width={92} height={22} rx={8} fill={C.laton} stroke={K.linea} strokeWidth={5} />
              <path d={`M${x - 80} 1330 Q${x - 90} 1400 ${x - 60} 1450`} stroke="#fff" strokeWidth={10} fill="none" opacity={0.35} strokeLinecap="round" />
              <g transform={`translate(${x} ${1395})`}><Icono i={i} t={t} g={g} /></g>
            </g>
          );
        })}
        <g transform={`translate(540 620) scale(${back(prog(t, tRes - 0.1, tRes + 0.2))})`}><Txt x={0} y={0} s={96} c={C.agua}>1,6 kg</Txt></g>
      </Cam>
      <Vineta />
    </>
  );
};

// e7 · Calu manda el reel a alguien envuelto en plástico dentro de una sauna; al llegar, se lo quita y respira
const EscSauna: React.FC<E> = ({t, d, c, f}) => {
  const tMan = c('Mándaselo'), tCree = c('cree'), tGra = c('grasa'), tSuda = c('suda');
  const t0 = tMan + 0.12, t1 = tCree + 0.12;
  const quita = ease(prog(t, tGra - 0.05, tGra + 0.45));
  const respira = prog(t, tGra + 0.2, tSuda + 0.3);
  const tacha = ease(prog(t, tSuda + 0.12, tSuda + 0.42));
  const mini = (
    <MiniReel id="grMini">
      <rect x={-90} y={-150} width={180} height={300} fill="#17302A" />
      <circle cx={-40} cy={30} r={30} fill={K.piel} stroke={K.linea} strokeWidth={5} />
      {[0, 1, 2, 3].map((i) => <circle key={i} cx={-4 + i * 26} cy={10 - i * 22} r={8 + i * 4} fill="none" stroke={C.espuma} strokeWidth={4} />)}
      <path d="M40 -60 C52 -46 58 -34 54 -24 C50 -12 30 -12 26 -24 C22 -34 28 -46 40 -60 Z" fill={K.ambar} stroke={K.linea} strokeWidth={4} />
    </MiniReel>
  );
  return (
    <>
      <GrDefs />
      <Cam z={lerp(1.12, 1.0, easeOut(prog(t, 0, 0.5)))} fx={lerp(500, 590, ease(prog(t, 0.2, 1.2)))} fy={1000}>
        <Taller t={t} px={t * 30} />
        <rect x={450} y={630} width={500} height={880} rx={20} fill="url(#grSauna)" stroke={K.linea} strokeWidth={10} />
        {Array.from({length: 9}, (_, i) => <line key={i} x1={480 + i * 55} y1={650} x2={480 + i * 55} y2={1490} stroke="#6A3A1A" strokeWidth={5} opacity={0.6} />)}
        <rect x={470} y={1300} width={460} height={40} rx={10} fill="#A8683A" stroke={K.linea} strokeWidth={7} />
        <rect x={480} y={1400} width={110} height={100} rx={10} fill={C.hierro} stroke={K.linea} strokeWidth={7} />
        {[0, 1, 2, 3].map((i) => <ellipse key={i} cx={500 + i * 24} cy={1396 - (i % 2) * 10} rx={18} ry={13} fill={i % 2 ? '#8A8F94' : '#B05030'} stroke={K.linea} strokeWidth={4} />)}
        <Vapor t={t} x={700} y={1300} ancho={380} n={5} alto={560} o={0.35 * (1 - quita * 0.5)} />
        <g transform="translate(880 760)"><rect x={-16} y={-70} width={32} height={140} rx={16} fill="#fff" stroke={K.linea} strokeWidth={6} /><rect x={-7} y={-40 - (1 - quita) * 20} width={14} height={100 + (1 - quita) * 20} rx={7} fill={C.rojo} /><circle cx={0} cy={66} r={20} fill={C.rojo} stroke={K.linea} strokeWidth={6} /></g>
        <g transform={`translate(0 ${-respira * 8})`}>
          <Cabeza x={700} y={1060} s={1.9} boca={respira > 0.05 && respira < 0.75 ? 'o' : quita > 0.5 ? 'feliz' : 'seria'} mira={quita > 0.3 ? {x: 0, y: -1} : {x: -1, y: 0}} ropa="#E06A4A" peinado={1} pelo="#5A3A22" piel="#D9956A" />
          {quita < 1 ? (
            <g transform={`translate(${quita * 160} ${-quita * 520}) rotate(${quita * 40} 700 1180)`} opacity={1 - quita * 0.8}>
              <path d="M570 1150 Q560 960 700 950 Q840 960 830 1150 L840 1310 Q700 1340 560 1310 Z" fill="#DDF6FF" fillOpacity={0.35} stroke="#fff" strokeWidth={6} strokeOpacity={0.8} />
              {[0, 1, 2, 3].map((i) => <path key={i} d={`M${600 + i * 60} ${1000 + i * 30} Q${640 + i * 50} ${1120} ${610 + i * 60} ${1260}`} stroke="#fff" strokeWidth={8} fill="none" opacity={0.55} strokeLinecap="round" />)}
            </g>
          ) : null}
          {quita < 0.6 ? Array.from({length: 6}, (_, i) => { const qq = (t * 1.4 + i / 6) % 1; return <path key={i} d="M0 -14 C9 -2 11 5 0 12 C-11 5 -9 -2 0 -14 Z" transform={`translate(${620 + i * 30} ${1000 + qq * 300}) scale(1.4)`} fill={C.agua} stroke={K.linea} strokeWidth={3} opacity={1 - qq} />; }) : null}
          {respira > 0 && respira < 1 ? [0, 1, 2].map((i) => <path key={i} d={`M${560 - i * 10 - respira * 60} ${1050 + i * 24} q-40 -10 -80 0`} stroke="#fff" strokeWidth={7} fill="none" strokeLinecap="round" opacity={(1 - respira) * 0.8} />) : null}
        </g>
        <g transform="translate(215 1540) scale(0.66)">
          <CaluCuerpo frame={f} manoD={{x: 150, y: lerp(-560, -820, ease(prog(t, 0, 0.3)))}} manoI={{x: -150, y: -430}} boca="feliz" cejas={0.4} mira={{x: 1, y: -0.2}} cabeza={6} enManoD={<MovilMini id="grMm" luz={golpe(t, t0, 0.4)} enviado={t > t0 + 0.05} s={1.3}>{mini}</MovilMini>} />
        </g>
        <EnvioVuela t={t} t0={t0} t1={t1} de={{x: 320, y: 930}} a={{x: 830, y: 1120}} alto={420} s0={0.9} s1={0.6} color={C.teal}>{mini}</EnvioVuela>
        {t > t1 ? <g transform={`translate(840 1150) scale(${back(prog(t, t1, t1 + 0.25)) * 0.9})`}><MovilMini id="grMm2" luz={golpe(t, t1, 0.5)} r={8}>{mini}</MovilMini></g> : null}
      </Cam>
      <Chip x={540} y={520} texto="¿SE SUDA?" k={prog(t, tSuda - 0.15, tSuda + 0.05)} color={K.crema} s={2} />
      {tacha > 0 ? <line x1={290} y1={532} x2={290 + 500 * tacha} y2={508} stroke={C.rojo} strokeWidth={16} strokeLinecap="round" /> : null}
      <Vineta />
    </>
  );
};

// e8 · Calu respira a toda prisa: los fuelles se agitan y no sale ni una burbuja más; se marea. Al moverse, sí salen
const EscDeprisa: React.FC<E> = ({t, d, c, f}) => {
  const tNo = c('no'), tMar = c('mareas'), tMue = c('muévete');
  const anda = prog(t, tMue - 0.05, tMue + 0.1);
  const rapido = anda < 0.5;
  const abre = rapido ? 0.5 + 0.5 * Math.sin(t * 32) : 0.5 + 0.5 * Math.sin(t * 11);
  const mareo = prog(t, tMar - 0.25, tMar + 0.05) * (1 - anda);
  const paso = Math.sin(t * 11);
  const nivel = lerp(0.28, 0.9, easeOut(prog(t, tMue + 0.05, d)));
  const boca: P = {x: 420, y: 1470 - 762 * 0.95};
  return (
    <>
      <GrDefs />
      <Cam z={1.04 + golpe(t, tMue, 0.4) * 0.05} fx={560} fy={1000} rot={Math.sin(t * 5) * 3 * mareo}>
        <Taller t={t} px={-t * 20 - anda * (t - tMue) * 200} />
        <g transform={`rotate(${anda * paso * 7} 420 1500)`}>
          <rect x={180} y={1478} width={480} height={30} rx={12} fill={C.madera} stroke={K.linea} strokeWidth={8} />
        </g>
        <path d="M400 1508 L420 1470 L440 1508 Z" fill={C.cobre} stroke={K.linea} strokeWidth={6} />
        <g transform={`translate(420 1470) scale(0.95)`}>
          <CaluCuerpo frame={f} rayos={0.42} salto={anda * Math.abs(paso) * 22} manoI={anda > 0 ? {x: -170 + paso * 60, y: -440} : {x: -150, y: -430}} manoD={anda > 0 ? {x: 170 - paso * 60, y: -440} : {x: 150, y: -430}} boca={anda > 0 ? 'feliz' : Math.sin(t * 32) > 0 ? 'o' : 'seria'} cejas={mareo > 0.3 ? -0.6 : 0.5} ojos={mareo > 0.6 ? 'grandes' : 'abiertos'} mira={mareo > 0.3 ? {x: Math.cos(t * 12), y: Math.sin(t * 12)} : {x: 0.8, y: -0.2}} cabeza={Math.sin(t * 6) * 9 * mareo} />
          <g transform={`translate(0 ${-anda * Math.abs(paso) * 22})`}>
            <Fuelle x={-58} y={-470} s={0.3} abre={abre} r={-6} />
            <Fuelle x={58} y={-470} s={0.3} abre={abre} r={6} />
          </g>
        </g>
        {rapido ? Array.from({length: 4}, (_, i) => { const qq = (t * 4 + i / 4) % 1; return <path key={i} d={`M${boca.x + 60 + qq * 120} ${boca.y - 10 + (i - 1.5) * 20} q24 -4 48 0`} stroke="#fff" strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.6 * (1 - qq)} />; }) : null}
        <Chorro t={t} b={{x: boca.x + 20, y: boca.y}} n={rapido ? 4 : 30} largo={380} sube={420} fuerza={rapido ? 0.5 : 2.2} gotas={false} semilla={3} />
        {mareo > 0 ? Array.from({length: 5}, (_, i) => {
          const an = t * 6 + (i / 5) * Math.PI * 2;
          return <path key={i} d="M0 -22 L6 -7 L22 -7 L9 3 L14 19 L0 9 L-14 19 L-9 3 L-22 -7 L-6 -7 Z" transform={`translate(${420 + Math.cos(an) * 150} ${640 + Math.sin(an) * 40}) scale(${mareo * 1.2})`} fill={K.ambar} stroke={K.linea} strokeWidth={4} />;
        }) : null}
        <g transform="translate(830 0)">
          <rect x={-60} y={620} width={120} height={780} rx={60} fill={C.espuma} opacity={0.1} />
          <clipPath id="grMedidor"><rect x={-52} y={628} width={104} height={764} rx={52} /></clipPath>
          <g clipPath="url(#grMedidor)">
            <rect x={-60} y={1392 - 764 * nivel + Math.sin(t * 6) * 4} width={120} height={800} fill="url(#grRefresco)" />
            {Array.from({length: 8}, (_, i) => { const qq = (t * (rapido ? 0.3 : 1.4) + rnd(i)) % 1; return <circle key={i} cx={-30 + rnd(i, 2) * 60} cy={1390 - qq * 764 * nivel} r={6 + rnd(i, 3) * 6} fill="none" stroke="#fff" strokeWidth={3} opacity={0.8} />; })}
          </g>
          <rect x={-60} y={620} width={120} height={780} rx={60} fill="url(#grVidrio)" stroke={C.espuma} strokeWidth={8} />
          {[0.25, 0.5, 0.75].map((k) => <line key={k} x1={-60} x2={-30} y1={1392 - 764 * k} y2={1392 - 764 * k} stroke={C.laton} strokeWidth={6} />)}
          <rect x={-74} y={600} width={148} height={30} rx={10} fill={C.laton} stroke={K.linea} strokeWidth={6} />
          <rect x={-74} y={1390} width={148} height={40} rx={10} fill={C.laton} stroke={K.linea} strokeWidth={6} />
          {t > tNo && rapido ? <g transform={`translate(0 540) scale(${back(prog(t, tNo, tNo + 0.25))})`}><circle r={50} fill={C.rojo} stroke={K.linea} strokeWidth={7} /><path d="M-20 -20 L20 20 M20 -20 L-20 20" stroke="#fff" strokeWidth={12} strokeLinecap="round" /></g> : null}
          {!rapido ? <g transform={`translate(0 540) scale(${back(prog(t, tMue, tMue + 0.25))})`}><circle r={50} fill={C.verde} stroke={K.linea} strokeWidth={7} /><path d="M-22 0 L-6 16 L22 -16" stroke="#fff" strokeWidth={12} fill="none" strokeLinecap="round" strokeLinejoin="round" /></g> : null}
        </g>
      </Cam>
      <Vineta />
    </>
  );
};

// e9 · La balanza «COMES / GASTAS»: un plato un poco más pequeño la inclina hacia «gastas». Luego Calu, ahogado en papelitos
const PlatoReal: React.FC<{t: number}> = ({t}) => (
  <g>
    <ellipse cx={0} cy={-6} rx={140} ry={30} fill="#FBF6EA" stroke={K.linea} strokeWidth={7} />
    <ellipse cx={0} cy={-10} rx={104} ry={18} fill="#E9DFC8" />
    <path d="M-96 -18 Q-80 -70 -40 -58 Q-30 -90 0 -66 Q10 -40 -20 -16 Z" fill="#5DBE5A" stroke={K.linea} strokeWidth={5} strokeLinejoin="round" />
    <path d="M-70 -30 Q-60 -54 -40 -48" stroke="#2E8A3A" strokeWidth={5} fill="none" />
    <path d="M-6 -18 Q20 -62 60 -48 Q84 -40 78 -20 Z" fill="#FFF7E6" stroke={K.linea} strokeWidth={5} strokeLinejoin="round" />
    {[0, 1, 2, 3].map((i) => <ellipse key={i} cx={14 + i * 14} cy={-34 + (i % 2) * 6} rx={6} ry={3} fill="#E8DCC0" />)}
    <g transform={`rotate(${Math.sin(t * 3) * 3} 60 -40)`}>
      <path d="M30 -30 Q30 -80 70 -86 Q104 -86 102 -56 Q100 -36 70 -34 L50 -28 Z" fill="#C8783A" stroke={K.linea} strokeWidth={5} strokeLinejoin="round" />
      <path d="M44 -40 Q60 -70 84 -72" stroke="#E8A26A" strokeWidth={6} fill="none" strokeLinecap="round" />
    </g>
    <circle cx={-56} cy={-44} r={16} fill={C.rojo} stroke={K.linea} strokeWidth={5} /><path d="M-60 -58 l4 -6 l4 6" stroke="#2E8A3A" strokeWidth={4} fill="none" />
  </g>
);
const Zapatilla: React.FC<{t: number}> = ({t}) => (
  <g transform={`translate(0 ${-Math.abs(Math.sin(t * 6)) * 6})`}>
    <path d="M-110 -8 Q-112 -60 -70 -64 L-30 -66 Q-10 -36 30 -32 Q96 -28 108 -8 Z" fill={C.teal} stroke={K.linea} strokeWidth={7} strokeLinejoin="round" />
    <path d="M-116 -6 L112 -6 Q112 8 96 10 L-104 10 Q-118 8 -116 -6 Z" fill="#fff" stroke={K.linea} strokeWidth={6} />
    {[0, 1, 2].map((i) => <line key={i} x1={-50 + i * 18} y1={-56 + i * 6} x2={-30 + i * 18} y2={-44 + i * 6} stroke="#fff" strokeWidth={5} strokeLinecap="round" />)}
    {[0, 1, 2].map((i) => <line key={i} x1={-150 - i * 10} y1={-50 + i * 20} x2={-190 - i * 20} y2={-50 + i * 20} stroke="#fff" strokeWidth={6} strokeLinecap="round" opacity={0.5 + 0.5 * Math.sin(t * 10 + i)} />)}
  </g>
);
const Papelito: React.FC<{x: number; y: number; r: number; s?: number; i: number}> = ({x, y, r, s = 1, i}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <rect x={-80} y={-48} width={160} height={96} rx={8} fill={C.papel} stroke={K.linea} strokeWidth={6} />
    <Txt x={-20} y={14} s={44} c="#5A4A3A">kcal</Txt>
    <Txt x={52} y={16} s={52} c={C.rojo}>{i % 2 ? '?' : '+'}</Txt>
    <path d="M-60 30 h80" stroke="#B8AE98" strokeWidth={5} strokeLinecap="round" />
  </g>
);
const EscBalanza: React.FC<E> = ({t, d, c, f}) => {
  const tCome = c('come'), tMen = c('menos'), tGas = c('gastas'), tCon = c('Contarlo'), tPes = c('pesado');
  const llega = back(prog(t, tCome - 0.1, tCome + 0.25));
  const encoge = lerp(1, 0.82, ease(prog(t, tMen - 0.1, tMen + 0.25)));
  const inc = t < tCome + 0.15 ? lerp(0.5, -0.35, ease(prog(t, tCome, tCome + 0.3))) : lerp(-0.35, 0.38, back(prog(t, tMen, tGas + 0.15)));
  const pan = ease(prog(t, tCon - 0.35, tCon + 0.3));
  const cae = ease(prog(t, tPes + 0.05, tPes + 0.5));
  const escribe = Math.sin(t * 26);
  return (
    <>
      <GrDefs />
      <Cam z={lerp(1.12, 1.0, easeOut(prog(t, 0, 0.5))) + golpe(t, tGas + 0.1, 0.3) * 0.03} fx={lerp(540, 1640, pan)} fy={lerp(1000, 1020, pan)}>
        <Taller t={t} x0={-1200} ancho={3800} />
        <Balanza x={540} y={1440} s={0.9} inc={inc} tI="COMES" tD="GASTAS" izq={llega > 0 ? <g transform={`translate(0 ${(1 - llega) * -400}) scale(${encoge})`}><PlatoReal t={t} /></g> : null} der={<Zapatilla t={t} />} />
        <g transform="translate(1660 1560) scale(0.85)">
          <CaluCuerpo frame={f} manoI={{x: -150, y: -470}} manoD={{x: 60 + escribe * 14, y: -440 + Math.cos(t * 26) * 6}} boca={cae > 0.1 ? 'o' : 'seria'} cejas={-0.8} mira={cae > 0.1 ? {x: 0.6, y: 0.8} : {x: -0.3, y: 0.9}} cabeza={-6}
            enManoI={<g transform="rotate(-10)"><rect x={-50} y={-70} width={100} height={130} rx={14} fill="#5A6066" stroke={K.linea} strokeWidth={6} /><rect x={-38} y={-58} width={76} height={30} rx={4} fill="#BFE8C0" />{Array.from({length: 9}, (_, i) => <rect key={i} x={-36 + (i % 3) * 26} y={-18 + Math.floor(i / 3) * 24} width={20} height={18} rx={4} fill={K.crema} />)}</g>}
            enManoD={<g transform="rotate(30)"><rect x={-8} y={-90} width={16} height={110} rx={3} fill={K.ambar} stroke={K.linea} strokeWidth={5} /><path d="M-8 20 L0 40 L8 20 Z" fill="#E8C48A" stroke={K.linea} strokeWidth={4} /></g>} />
        </g>
        <rect x={1300} y={1290} width={760} height={40} rx={12} fill={C.madera} stroke={K.linea} strokeWidth={8} />
        <rect x={1330} y={1330} width={40} height={230} fill={C.maderaOsc} stroke={K.linea} strokeWidth={6} /><rect x={1990} y={1330} width={40} height={230} fill={C.maderaOsc} stroke={K.linea} strokeWidth={6} />
        {Array.from({length: 14}, (_, i) => {
          const t0 = tCon - 0.1 + i * 0.065;
          const q = easeOut(prog(t, t0, t0 + 0.28));
          if (q <= 0) return null;
          const base: P = {x: 1440 + (rnd(i) - 0.5) * 50, y: 1262 - i * 13};
          let p = lerpP({x: 1900 + rnd(i, 2) * 300, y: 300}, base, q);
          let r = lerp(180 * (rnd(i, 3) - 0.5), (rnd(i, 4) - 0.5) * 22, q);
          if (cae > 0) { const s2 = (rnd(i, 5) - 0.3) * 520; p = {x: base.x + s2 * cae, y: base.y + cae * (180 + i * 22) - Math.sin(cae * Math.PI) * 90}; r += cae * (rnd(i, 6) - 0.5) * 300; }
          return <Papelito key={i} x={p.x} y={p.y} r={r} s={0.8} i={i} />;
        })}
        {cae > 0 && cae < 1 ? <g opacity={1 - cae}>{[0, 1, 2].map((i) => <path key={i} d={`M${1690 + i * 30} ${700 - i * 10} q10 -30 0 -50`} stroke="#fff" strokeWidth={7} fill="none" strokeLinecap="round" />)}</g> : null}
      </Cam>
      <Vineta />
    </>
  );
};

// e10 · Caluru: las comidas del día, cada una con sus calorías ya contadas (el reloj de la báscula se asienta y sale «kcal ✓»)
const Icomida: React.FC<{i: number}> = ({i}) => (
  i === 0 ? (
    <g><path d="M-48 -6 Q0 60 48 -6 Z" fill="#FBF6EA" stroke={K.linea} strokeWidth={6} /><ellipse cx={0} cy={-8} rx={46} ry={12} fill="#E8D2A0" stroke={K.linea} strokeWidth={5} /><circle cx={-12} cy={-14} r={7} fill={C.rojo} /><circle cx={12} cy={-12} r={7} fill="#5A3AA0" /></g>
  ) : i === 1 ? (
    <g><ellipse rx={52} ry={22} fill="#FBF6EA" stroke={K.linea} strokeWidth={6} /><path d="M-36 -4 Q-30 -26 -8 -20 Q-4 -4 -20 4 Z" fill="#5DBE5A" stroke={K.linea} strokeWidth={4} /><path d="M2 -6 Q20 -30 40 -14 Q36 4 10 4 Z" fill="#C8783A" stroke={K.linea} strokeWidth={4} /></g>
  ) : i === 2 ? (
    <g><circle cx={-14} cy={4} r={26} fill={C.rojo} stroke={K.linea} strokeWidth={6} /><path d="M-14 -22 q4 -14 14 -16" stroke="#2E8A3A" strokeWidth={5} fill="none" /><path d="M18 -10 Q40 -26 44 10 Q40 30 22 26 Z" fill="#F7E04A" stroke={K.linea} strokeWidth={5} /></g>
  ) : (
    <g><path d="M-50 -10 Q-50 40 0 40 Q50 40 50 -10 Z" fill="#E06A4A" stroke={K.linea} strokeWidth={6} /><ellipse cx={0} cy={-10} rx={50} ry={12} fill="#F2A060" stroke={K.linea} strokeWidth={5} /><path d="M-14 -30 q-8 -14 0 -26 M10 -30 q-8 -14 0 -26" stroke="#fff" strokeWidth={5} fill="none" opacity={0.7} /></g>
  )
);
const COMIDAS = ['Desayuno', 'Comida', 'Merienda', 'Cena'];
const EscApp: React.FC<E> = ({t, d, c}) => {
  const tCal = c('Caluru'), tCalo = c('calorías'), tCom = c('comida'), tCont = c('contadas');
  const entra = easeOut(prog(t, 0, 0.38));
  const tk = (i: number) => tCalo - 0.15 + i * 0.25;
  return (
    <>
      <GrDefs />
      <Cam z={lerp(1.1, 1.0, easeOut(prog(t, 0, 0.5))) * lerp(1, 1.03, prog(t, 0.5, d))} fx={540} fy={990 + Math.sin(t * 1.4) * 6}>
        <Taller t={t} px={t * 25} />
        {Array.from({length: 12}, (_, i) => { const q = prog(t, rnd(i, 3) * 0.25, 0.75 + rnd(i, 3) * 0.25); return q < 1 ? <Papelito key={i} x={lerp(300 + rnd(i) * 500, -300 + rnd(i, 2) * 300, easeIn(q))} y={lerp(700 + rnd(i, 4) * 700, 300 + rnd(i, 5) * 400, q)} r={q * 400 * (rnd(i, 6) - 0.5)} s={0.7} i={i} /> : null; })}
        <Movil id="grApp" x={540} y={1010} s={0.76} r={lerp(-5, 0, entra) + Math.sin(t * 1.6) * 0.8} entra={entra} sub="Hoy" latido={golpe(t, tCal, 0.4)} brillo={golpe(t, tCont, 0.6)}>
          {COMIDAS.map((nom, i) => {
            const q = easeOut(prog(t, 0.05 + i * 0.1, 0.35 + i * 0.1));
            if (q <= 0) return null;
            const y = -372 + i * 176, k = prog(t, tk(i), tk(i) + 0.22);
            const ag = k > 0 ? lerp(-70, 20 + i * 8, ease(k)) + Math.sin(t * 30) * 8 * (1 - k) : -70 + Math.sin(t * 18 + i) * 50;
            return (
              <g key={i} transform={`translate(${(1 - q) * 760} ${y})`}>
                <rect x={-322} y={0} width={644} height={156} rx={34} fill="#fff" stroke={k >= 1 ? C.teal : K.linea} strokeWidth={6} />
                <g transform={`translate(-240 80) rotate(${Math.sin(t * 4 + i) * 5})`}><Icomida i={i} /></g>
                <Txt x={-168} y={96} s={50} c={K.linea} a="start">{nom}</Txt>
                <g transform="translate(130 78)">
                  <circle r={40} fill={C.laton} stroke={K.linea} strokeWidth={5} /><circle r={30} fill={C.papel} />
                  <g transform={`rotate(${ag})`}><path d="M-4 6 L0 -28 L4 6 Z" fill={C.rojo} stroke={K.linea} strokeWidth={2} /></g>
                </g>
                {k > 0 ? (
                  <g transform={`translate(250 78) scale(${back(k)})`}>
                    <rect x={-66} y={-34} width={132} height={68} rx={34} fill={K.ambar} stroke={K.linea} strokeWidth={5} />
                    <Txt x={-12} y={14} s={42} c={K.linea}>kcal</Txt>
                    <circle cx={44} cy={0} r={20} fill={C.teal} stroke={K.linea} strokeWidth={4} />
                    <path d="M35 0 L42 8 L54 -8" stroke="#fff" strokeWidth={5} fill="none" strokeLinecap="round" strokeLinejoin="round" />
                  </g>
                ) : null}
              </g>
            );
          })}
          {t > tCont - 0.1 ? (
            <g transform={`translate(0 400) rotate(-4) scale(${back(prog(t, tCont - 0.1, tCont + 0.15)) * (1 + golpe(t, tCont + 0.15, 0.3) * 0.1)})`}>
              <rect x={-250} y={-58} width={500} height={116} rx={30} fill={C.teal} stroke={K.linea} strokeWidth={8} />
              <Txt x={-30} y={20} s={58} c="#fff">CONTADAS</Txt>
              <circle cx={190} cy={0} r={34} fill="#fff" stroke={K.linea} strokeWidth={5} />
              <path d="M174 0 L186 13 L206 -13" stroke={C.teal} strokeWidth={8} fill="none" strokeLinecap="round" strokeLinejoin="round" />
            </g>
          ) : null}
        </Movil>
        <Gota x={150} y={1400 + Math.sin(t * 4) * 10} s={0.55} r={Math.sin(t * 5) * 10} t={t} boca={t > tCom ? 'feliz' : 'sonrisa'} mira={{x: 1, y: -0.6}} />
        {t > tCont ? Array.from({length: 16}, (_, i) => { const qq = prog(t, tCont + rnd(i) * 0.3, d); return qq > 0 ? <Burbuja key={i} x={120 + rnd(i, 2) * 840} y={1500 - qq * (600 + rnd(i, 3) * 500)} r={14 + rnd(i, 4) * 24} o={1 - qq * 0.6} /> : null; }) : null}
      </Cam>
      <Vineta />
    </>
  );
};

// e11 · CTA: «APP» escrito con burbujas desde el primer instante; comentario, llega Caluru y vuelve el soplido del principio
const TRAZOS: P[][][] = [
  [[{x: 0, y: 260}, {x: 100, y: 0}, {x: 200, y: 260}], [{x: 48, y: 150}, {x: 152, y: 150}]],
  [[{x: 0, y: 260}, {x: 0, y: 0}, {x: 110, y: 0}, {x: 160, y: 24}, {x: 176, y: 70}, {x: 160, y: 116}, {x: 110, y: 140}, {x: 0, y: 140}]],
];
const PUNTOS: P[] = (() => {
  const out: P[] = [];
  const letras: [number, number][] = [[175, 0], [445, 1], [690, 1]];
  letras.forEach(([ox, li]) => TRAZOS[li].forEach((tr) => {
    for (let k = 0; k < tr.length - 1; k++) {
      const a = tr[k], b = tr[k + 1], n = Math.max(1, Math.round(Math.hypot(b.x - a.x, b.y - a.y) / 34));
      for (let j = 0; j < n; j++) out.push({x: ox + lerp(a.x, b.x, j / n), y: 560 + lerp(a.y, b.y, j / n)});
    }
    const u = tr[tr.length - 1];
    out.push({x: ox + u.x, y: 560 + u.y});
  }));
  return out;
})();
const EscCTA: React.FC<E> = ({t, d, c}) => {
  const tCom = c('comenta'), tEnv = c('envío');
  const bl = ease(prog(t, d - 0.5, d - 0.2));
  return (
    <>
      <GrDefs />
      <Cam z={lerp(1.06, 1.0, easeOut(prog(t, 0, 0.4)))} fx={540} fy={980}>
        <Taller t={t} px={t * 20} />
        <ellipse cx={540} cy={700} rx={520} ry={260} fill="url(#grLuz)" opacity={0.9} />
        {PUNTOS.map((p, i) => {
          const r = 22 + rnd(i, 3) * 8 + Math.sin(t * 5 + i) * 2.5;
          return <g key={i}><circle cx={p.x + Math.sin(t * 3 + i) * 3} cy={p.y + Math.cos(t * 2.6 + i) * 3} r={r + 6} fill={C.teal} opacity={0.25} /><Burbuja x={p.x + Math.sin(t * 3 + i) * 3} y={p.y + Math.cos(t * 2.6 + i) * 3} r={r} /></g>;
        })}
        {Array.from({length: 14}, (_, i) => { const qq = (t * 0.6 + rnd(i, 7)) % 1; return <Burbuja key={i} x={120 + rnd(i) * 840 + Math.sin(t * 3 + i) * 10} y={900 - qq * 520} r={8 + rnd(i, 2) * 12} o={(1 - qq) * 0.7} />; })}
        <ComentarioAPP t={t} tCom={tCom} tApp={0.1} tEnv={tEnv} x={540} y={1090} s={0.95} tema="oscuro" acento={C.teal} cola tarjetaPos={{x: 560, y: 1380}} tarjetaDesde="abajo" avatar={<Gota x={0} y={10} s={0.42} t={t} sombra={false} boca="feliz" />} />
      </Cam>
      {bl > 0 ? (
        <g opacity={bl}>
          <Cam z={lerp(1.5, 1.24, bl)} fx={500} fy={1010}>
            <PlanoSoplo t={t - d + 0.6} aguja={0.85} />
          </Cam>
        </g>
      ) : null}
      <Vineta />
    </>
  );
};

export const tramos: Tramo[] = [
  {de: 0, a: 0, C: EscSoplo}, {de: 1, a: 1, C: EscExamen}, {de: 2, a: 2, C: EscCanicas}, {de: 3, a: 3, C: EscRespira},
  {de: 4, a: 4, C: EscPesas}, {de: 5, a: 5, C: EscVaso}, {de: 6, a: 6, C: EscAgua}, {de: 7, a: 7, C: EscSauna},
  {de: 8, a: 8, C: EscDeprisa}, {de: 9, a: 9, C: EscBalanza}, {de: 10, a: 10, C: EscApp}, {de: 11, a: 11, C: EscCTA},
];
