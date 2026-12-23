import React from 'react';
import {Cam, Fuente, back, clamp, ease, easeIn, easeOut, golpe, lerp, prog, rnd, E, P, Tramo} from '../base';
import {LuzDefs, Vol, G, Sombra, Vin, Cara, Boca, Rot} from '../luz';
import {Movil, PantallaLista, ComentarioAPP, TarjetaCaluru} from '../kit';

// Reel «La leche en la puerta del refri»: el refrigerador como edificio de vecinos, de noche.

const MisDefs: React.FC = () => (
  <defs>
    <Vol id="rfPlast" b={14} s="#3E5A78" so={0.45} lo={0.7} e={0.7} ex={30} />
    <Vol id="rfBote" b={12} s="#5A1A08" so={0.5} lo={0.55} e={0.8} ex={36} />
    <Vol id="rfCarne" b={10} s="#4A0A10" so={0.5} lo={0.35} e={0.6} ex={22} tex={['0.04', 3]} />
    <Vol id="rfPiel" b={16} s="#7A3A1E" so={0.45} lo={0.4} e={0.3} ex={20} />
    <Vol id="rfTela" b={12} s="#1A2440" so={0.5} lo={0.35} e={0.2} ex={18} tex={['0.05', 2]} />
    <Vol id="rfCaja" b={10} s="#304860" so={0.4} lo={0.6} e={0.4} ex={30} />
    <linearGradient id="rfCocina" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#141A3A" /><stop offset="0.6" stopColor="#2A2350" /><stop offset="1" stopColor="#3A2440" /></linearGradient>
    <linearGradient id="rfCalida" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#5A3020" /><stop offset="0.6" stopColor="#B86A34" /><stop offset="1" stopColor="#E8A050" /></linearGradient>
    <linearGradient id="rfEncimera" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#C88A52" /><stop offset="0.12" stopColor="#8A5430" /><stop offset="1" stopColor="#3A2014" /></linearGradient>
    <linearGradient id="rfInt" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#F4FBFF" /><stop offset="0.5" stopColor="#CFE8F8" /><stop offset="1" stopColor="#8EBEE0" /></linearGradient>
    <linearGradient id="rfLiner" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#B8CCDC" /><stop offset="0.5" stopColor="#E6F0F8" /><stop offset="1" stopColor="#C4D6E4" /></linearGradient>
    <linearGradient id="rfCasco" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#FFFFFF" /><stop offset="0.6" stopColor="#E8EEF3" /><stop offset="1" stopColor="#A9B8C6" /></linearGradient>
    <linearGradient id="rfPasillo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0B2A5A" /><stop offset="0.5" stopColor="#1C5A9A" /><stop offset="1" stopColor="#0A2248" /></linearGradient>
    <linearGradient id="rfRepisa" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFFFFF" stopOpacity="0.85" /><stop offset="1" stopColor="#9FD0F0" stopOpacity="0.45" /></linearGradient>
    <linearGradient id="rfBin" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#E8F6FF" stopOpacity="0.8" /><stop offset="1" stopColor="#7FB4DA" stopOpacity="0.6" /></linearGradient>
    <G id="rfLeche" cx="34%" cy="30%" r="80%" c={[[0, '#FFFFFF'], [0.6, '#F2F5F8'], [1, '#C7D2DC']]} />
    <G id="rfTapa" c={[[0, '#7FC0FF'], [0.6, '#2F7FD8'], [1, '#164C94']]} />
    <G id="rfAder" c={[[0, '#FFC27A'], [0.5, '#F0812E'], [1, '#A8400E']]} />
    <G id="rfMost" c={[[0, '#FFF6A0'], [0.5, '#F7CF22'], [1, '#B88A06']]} />
    <G id="rfTom" c={[[0, '#FF8A70'], [0.5, '#D82A1C'], [1, '#7A0E08']]} />
    <G id="rfHuevo" c={[[0, '#FFF8EE'], [0.6, '#F4E2C6'], [1, '#D2AE80']]} />
    <G id="rfCarneG" cx="40%" cy="35%" r="75%" c={[[0, '#F2707A'], [0.6, '#C8283A'], [1, '#7E0C1C']]} />
    <G id="rfHoja" c={[[0, '#B6EA7A'], [0.6, '#5EAE3C'], [1, '#2C6E22']]} />
    <G id="rfMicro" cx="50%" cy="45%" r="70%" c={[[0, '#FFD08A'], [0.5, '#E8862E'], [1, '#6A240A']]} />
    <G id="rfAzucar" c={[[0, '#FFFFFF'], [0.5, '#FFF0B8'], [1, '#E8B23A']]} />
    <G id="rfBact" c={[[0, '#D8F0A0'], [0.6, '#8AB848'], [1, '#4A6E20']]} />
    <G id="rfLamp" cx="50%" cy="50%" r="50%" c={[[0, '#FFD490', 0.85], [0.4, '#FF9A40', 0.35], [1, '#FF7A20', 0]]} />
    <G id="rfFrio" cx="50%" cy="50%" r="50%" c={[[0, '#FFFFFF', 0.9], [0.35, '#D8F0FF', 0.45], [1, '#9AD4FF', 0]]} />
    <G id="rfVerde" cx="50%" cy="40%" r="80%" c={[[0, '#5FCB8E'], [0.5, '#2F9468'], [1, '#0E3F2A']]} />
    <G id="rfPielG" c={[[0, '#F6C9A2'], [0.6, '#E2A57A'], [1, '#B4744C']]} />
    <G id="rfOro" c={[[0, '#FFF6C0'], [0.5, '#F7C83A'], [1, '#B07A0A']]} />
    <G id="rfOlor" cx="50%" cy="50%" r="50%" c={[[0, '#A6D04A', 0.75], [0.6, '#7AA830', 0.4], [1, '#5A8A20', 0]]} />
  </defs>
);

const GOTA = 'M0 -60 C20 -30 34 -6 34 14 C34 34 18 48 0 48 C-18 48 -34 34 -34 14 C-34 -6 -20 -30 0 -60 Z';
const OSC = '#1C100B';

// ───────── piezas ─────────
// Brazo de personaje-envase: del hombro a la mano, con mano redonda
const Brazo: React.FC<{a: P; b: P; c?: string; w?: number; pulgar?: boolean}> = ({a, b, c = '#F4F7FA', w = 13, pulgar}) => {
  const m = {x: (a.x + b.x) / 2 + (b.y - a.y) * 0.18, y: (a.y + b.y) / 2 - Math.abs(b.x - a.x) * 0.12};
  return (
    <g>
      <path d={`M${a.x} ${a.y} Q${m.x} ${m.y} ${b.x} ${b.y}`} stroke="#5A6A7A" strokeWidth={w + 5} fill="none" strokeLinecap="round" opacity={0.6} />
      <path d={`M${a.x} ${a.y} Q${m.x} ${m.y} ${b.x} ${b.y}`} stroke={c} strokeWidth={w} fill="none" strokeLinecap="round" />
      <circle cx={b.x} cy={b.y} r={w * 1.15} fill={c} stroke="#5A6A7A" strokeWidth={3} />
      {pulgar ? <rect x={b.x - 6} y={b.y - w * 2.6} width={12} height={w * 1.8} rx={6} fill={c} stroke="#5A6A7A" strokeWidth={3} /> : null}
    </g>
  );
};

// Botella de leche (origen: base, 300 de alto)
const Leche: React.FC<{t: number; x: number; y: number; s?: number; r?: number; boca?: Boca; mx?: number; my?: number; sudor?: number; palida?: number; sq?: number; brazos?: number; manta?: number; pulgar?: boolean}> = ({t, x, y, s = 1, r = 0, boca = 'feliz', mx = 0, my = 0, sudor = 0, palida = 0, sq = 0, brazos = 0, manta = 0, pulgar = false}) => {
  const st = 1 + sq * 0.14;
  const cuerpo = 'M-75 -12 Q-75 0 -62 0 L62 0 Q75 0 75 -12 L75 -186 Q75 -212 50 -228 L40 -236 L40 -262 L-40 -262 L-40 -236 L-50 -228 Q-75 -212 -75 -186 Z';
  const bz = clamp(brazos, -1, 1.2);
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s * st} ${s / st})`}>
      <Sombra x={0} y={4} rx={100} ry={18} />
      <Brazo a={{x: -66, y: -120}} b={{x: -112, y: -70 - bz * 150}} />
      <Brazo a={{x: 66, y: -120}} b={{x: 112, y: -70 - bz * 150}} pulgar={pulgar} />
      <g filter="url(#rfPlast)">
        <path d={cuerpo} fill="url(#rfLeche)" />
        <rect x={-46} y={-300} width={92} height={46} rx={12} fill="url(#rfTapa)" />
      </g>
      {[-30, -15, 0, 15, 30].map((xx) => <line key={xx} x1={xx} y1={-294} x2={xx} y2={-262} stroke="#123E7A" strokeWidth={3} opacity={0.5} />)}
      <path d="M-75 -112 Q-38 -126 0 -112 T75 -112 L75 -34 L-75 -34 Z" fill="#2E7BD6" />
      <path d="M-75 -40 Q-38 -52 0 -40 T75 -40 L75 -30 L-75 -30 Z" fill="#7FC0FF" opacity={0.7} />
      <text x={0} y={-58} textAnchor="middle" fontFamily="sans-serif" fontWeight={900} fontSize={34} fill="#fff" letterSpacing={2}>LECHE</text>
      <path d="M-58 -200 Q-62 -120 -56 -40" stroke="#fff" strokeWidth={10} fill="none" strokeLinecap="round" opacity={0.7} />
      {palida > 0 ? <path d={cuerpo} fill="#B8E0B0" opacity={palida * 0.55} /> : null}
      <Cara t={t} x={4} y={-190} s={0.42} sep={56} mx={mx} my={my} boca={boca} />
      {sudor > 0 ? [0, 1].map((i) => { const q = (t * 1.4 + i * 0.5) % 1; return <path key={i} d={GOTA} transform={`translate(${i ? 70 : -72} ${-232 + q * 70}) scale(0.32)`} fill="#A8DCFF" opacity={sudor * (1 - q)} />; }) : null}
      {manta > 0 ? <g opacity={manta}><path d="M-86 -150 Q0 -128 86 -150 L92 -10 Q0 8 -92 -10 Z" fill="#E86A6A" /><path d="M-86 -150 Q0 -128 86 -150 L92 -10 Q0 8 -92 -10 Z" fill="none" stroke="#FFD0C0" strokeWidth={6} strokeDasharray="10 14" /><path d="M-60 -140 L-50 -6 M-20 -134 L-14 -2 M20 -134 L16 -2 M60 -140 L52 -6" stroke="#B84040" strokeWidth={6} opacity={0.5} /></g> : null}
    </g>
  );
};

type TipoBote = 'ader' | 'most' | 'tom';
// Botes de la puerta: aderezo (naranja), mostaza (amarillo), tomate (rojo, cristal). Origen: base.
const Bote: React.FC<{t: number; x: number; y: number; tipo: TipoBote; s?: number; r?: number; boca?: Boca; mx?: number; my?: number; gafas?: number; brazos?: number; flex?: number; corona?: number; capa?: number; sq?: number; pulgar?: boolean; cruzados?: boolean}> = ({t, x, y, tipo, s = 1, r = 0, boca = 'feliz', mx = 0, my = 0, gafas = 0, brazos = 0, flex = 0, corona = 0, capa = 0, sq = 0, pulgar = false, cruzados = false}) => {
  const st = 1 + sq * 0.14;
  const fill = tipo === 'ader' ? 'url(#rfAder)' : tipo === 'most' ? 'url(#rfMost)' : 'url(#rfTom)';
  const cuerpo = tipo === 'tom'
    ? 'M-62 -12 Q-62 0 -50 0 L50 0 Q62 0 62 -12 L62 -150 Q62 -180 30 -200 L26 -246 L-26 -246 L-30 -200 Q-62 -180 -62 -150 Z'
    : tipo === 'most'
      ? 'M-60 -14 Q-60 0 -46 0 L46 0 Q60 0 60 -14 L58 -200 Q56 -226 30 -232 L-30 -232 Q-56 -226 -58 -200 Z'
      : 'M-70 -16 Q-70 0 -54 0 L54 0 Q70 0 70 -16 L70 -170 Q70 -214 40 -222 L-40 -222 Q-70 -214 -70 -170 Z';
  const label = tipo === 'ader' ? 'ADEREZO' : tipo === 'most' ? 'MOSTAZA' : 'TOMATE';
  const lc = tipo === 'ader' ? '#FFF1D6' : tipo === 'most' ? '#FFFFFF' : '#FFF4E0';
  const ink = tipo === 'ader' ? '#8A3A0A' : tipo === 'most' ? '#2E7A2E' : '#A01810';
  const hw = tipo === 'ader' ? 70 : 60;
  const fy = tipo === 'tom' ? -132 : -160;
  const hy = -104;
  const fl = clamp(flex);
  const mano = (l: number): P => cruzados ? {x: -l * 30, y: -70} : fl > 0 ? {x: l * lerp(hw + 40, hw + 30, fl), y: lerp(-60, -190, fl)} : {x: l * (hw + 40), y: -50 - brazos * 140};
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s * st} ${s / st})`}>
      {capa > 0 ? <path d={`M-60 -200 Q${-120 - Math.sin(t * 5) * 14} -60 ${-110 - Math.sin(t * 4) * 20} 10 L110 10 Q${120 + Math.sin(t * 5) * 14} -60 60 -200 Z`} fill="#D42A3A" opacity={capa} /> : null}
      <Sombra x={0} y={4} rx={hw + 22} ry={16} />
      {!cruzados ? <Brazo a={{x: -hw + 8, y: hy}} b={mano(-1)} c={tipo === 'most' ? '#F7D84A' : tipo === 'ader' ? '#F7A050' : '#E8483A'} /> : null}
      {!cruzados ? <Brazo a={{x: hw - 8, y: hy}} b={mano(1)} c={tipo === 'most' ? '#F7D84A' : tipo === 'ader' ? '#F7A050' : '#E8483A'} pulgar={pulgar} /> : null}
      {fl > 0.4 ? [-1, 1].map((l) => <circle key={l} cx={l * (hw + 24)} cy={-120} r={18 * fl} fill={tipo === 'most' ? '#F7D84A' : tipo === 'ader' ? '#F7A050' : '#E8483A'} stroke="#5A6A7A" strokeWidth={3} />) : null}
      <g filter="url(#rfBote)">
        <path d={cuerpo} fill={fill} />
        {tipo === 'ader' ? <rect x={-44} y={-262} width={88} height={44} rx={12} fill="#2F6A3A" /> : null}
        {tipo === 'most' ? <path d="M-34 -232 L34 -232 L30 -258 L8 -264 L4 -310 L-4 -310 L-8 -264 L-30 -258 Z" fill="#D8262A" /> : null}
        {tipo === 'tom' ? <rect x={-30} y={-276} width={60} height={34} rx={8} fill="#F4F0E6" /> : null}
      </g>
      <rect x={-hw} y={-120} width={hw * 2} height={78} fill={lc} opacity={0.95} />
      <text x={0} y={-70} textAnchor="middle" fontFamily="sans-serif" fontWeight={900} fontSize={tipo === 'ader' ? 24 : 22} fill={ink}>{label}</text>
      <path d={`M${-hw + 14} -190 Q${-hw + 8} -110 ${-hw + 14} -30`} stroke="#fff" strokeWidth={9} fill="none" strokeLinecap="round" opacity={0.5} />
      <Cara t={t + x * 0.01} x={0} y={fy} s={0.36} sep={56} mx={mx} my={my} boca={boca} />
      {gafas > 0 ? (
        <g transform={`translate(0 ${fy + (1 - gafas) * 34})`}>
          <path d="M-56 0 L56 0" stroke="#111" strokeWidth={6} />
          {[-1, 1].map((l) => <path key={l} d={`M${l * 4} -12 L${l * 50} -12 Q${l * 52} 22 ${l * 28} 22 Q${l * 6} 22 ${l * 4} -12 Z`} fill="#111" />)}
          {[-1, 1].map((l) => <path key={`b${l}`} d={`M${l * 14} -6 L${l * 26} -6`} stroke="#8AA0C0" strokeWidth={4} strokeLinecap="round" />)}
        </g>
      ) : null}
      {cruzados ? <g><path d="M-74 -96 Q0 -66 74 -96" stroke={tipo === 'most' ? '#F7D84A' : tipo === 'ader' ? '#F7A050' : '#E8483A'} strokeWidth={20} fill="none" strokeLinecap="round" /><path d="M-74 -96 Q0 -66 74 -96" stroke="#5A6A7A" strokeWidth={3} fill="none" opacity={0.5} /></g> : null}
      {corona > 0 ? (
        <g transform={`translate(0 ${(tipo === 'ader' ? -262 : -300) - (1 - corona) * 120}) scale(${corona})`}>
          <path d="M-54 0 L-60 -60 L-30 -30 L0 -74 L30 -30 L60 -60 L54 0 Z" fill="url(#rfOro)" filter="url(#vDuro)" />
          {[-30, 0, 30].map((xx, i) => <circle key={i} cx={xx} cy={-12} r={7} fill={i === 1 ? '#3A8AE8' : '#E83A4A'} />)}
        </g>
      ) : null}
    </g>
  );
};

// Huevo con carita (origen: base)
const Huevo: React.FC<{t: number; x: number; y: number; s?: number; r?: number; boca?: Boca; mx?: number; my?: number; duerme?: boolean; patas?: boolean}> = ({t, x, y, s = 1, r = 0, boca = 'feliz', mx = 0, my = 0, duerme = false, patas = false}) => {
  const paso = Math.sin(t * 14 + x);
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
      {patas ? [-1, 1].map((l) => <path key={l} d={`M${l * 22} -10 L${l * 26 + l * paso * 8} 10`} stroke="#E8C08A" strokeWidth={10} strokeLinecap="round" />) : null}
      <path d="M0 -150 C40 -150 64 -90 64 -54 C64 -16 36 0 0 0 C-36 0 -64 -16 -64 -54 C-64 -90 -40 -150 0 -150 Z" fill="url(#rfHuevo)" filter="url(#vBola)" />
      <path d="M-34 -110 Q-40 -80 -38 -60" stroke="#fff" strokeWidth={8} fill="none" opacity={0.7} strokeLinecap="round" />
      {duerme ? (
        <g>
          <rect x={-56} y={-86} width={112} height={30} rx={14} fill="#3A3A7A" />
          <path d="M-40 -70 q12 8 24 0 M16 -70 q12 8 24 0" stroke="#AAB0FF" strokeWidth={4} fill="none" />
          <path d="M-10 -32 q10 6 20 0" stroke={OSC} strokeWidth={5} fill="none" strokeLinecap="round" />
        </g>
      ) : <Cara t={t + x * 0.013} x={0} y={-74} s={0.26} sep={56} mx={mx} my={my} boca={boca} />}
    </g>
  );
};

// Huevera de cartón con 6 huevos (3 delante, 3 detrás). Origen: base
const Huevera: React.FC<{t: number; x: number; y: number; s?: number; r?: number; boca?: Boca; miedo?: number; duerme?: boolean; mx?: number}> = ({t, x, y, s = 1, r = 0, boca = 'feliz', miedo = 0, duerme = false, mx = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <Sombra x={0} y={4} rx={230} ry={20} />
    <path d="M-220 -70 L220 -70 L206 0 L-206 0 Z" fill="#B89A74" filter="url(#rfCaja)" />
    {[-130, 0, 130].map((xx, i) => <Huevo key={`b${i}`} t={t} x={xx + 65 + Math.sin(t * 40 + i) * 5 * miedo} y={-86} s={0.62} boca={boca} mx={mx} duerme={duerme} />)}
    <path d="M-210 -60 L210 -60 L200 -20 L-200 -20 Z" fill="#9A7C58" />
    {[-130, 0, 130].map((xx, i) => <Huevo key={`f${i}`} t={t + 0.7} x={xx + Math.sin(t * 40 + i * 2) * 6 * miedo} y={-40} s={0.72} boca={boca} mx={mx} duerme={duerme} />)}
    <path d="M-222 -46 Q-195 -10 -165 -46 Q-130 -10 -95 -46 Q-65 -10 -35 -46 Q0 -10 35 -46 Q65 -10 95 -46 Q130 -10 165 -46 Q195 -10 222 -46 L208 0 L-208 0 Z" fill="#C9AC84" filter="url(#rfCaja)" />
  </g>
);

// Bandeja de carne cruda envasada (origen: base, ~300 de ancho)
const Filete: React.FC<{t: number; x: number; y: number; s?: number; r?: number; boca?: Boca; mx?: number; my?: number; casco?: number; pulgar?: boolean; sudor?: number}> = ({t, x, y, s = 1, r = 0, boca = 'feliz', mx = 0, my = 0, casco = 0, pulgar = false, sudor = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <Sombra x={0} y={4} rx={180} ry={18} />
    <path d="M-170 -70 L170 -70 L150 0 L-150 0 Z" fill="#F2F4F6" filter="url(#rfCaja)" />
    <path d="M-150 -76 C-150 -150 -60 -170 10 -164 C100 -160 156 -130 150 -84 C146 -60 -150 -50 -150 -76 Z" fill="url(#rfCarneG)" filter="url(#rfCarne)" />
    <path d="M-150 -76 C-150 -150 -60 -170 10 -164" stroke="#FFF0E6" strokeWidth={14} fill="none" strokeLinecap="round" />
    <path d="M-80 -130 Q-40 -110 0 -132 M20 -120 Q60 -100 100 -124 M-110 -96 Q-70 -84 -30 -100" stroke="#FFE0E0" strokeWidth={6} fill="none" opacity={0.75} strokeLinecap="round" />
    <path d="M-170 -70 C-176 -170 -60 -190 14 -184 C110 -180 178 -150 170 -70 Z" fill="#E8F4FF" opacity={0.18} />
    <path d="M-120 -160 Q-40 -186 60 -176" stroke="#fff" strokeWidth={8} fill="none" opacity={0.65} strokeLinecap="round" />
    <rect x={40} y={-60} width={96} height={44} rx={6} fill="#FFFFFF" /><rect x={48} y={-52} width={46} height={8} fill="#D84040" /><rect x={48} y={-38} width={70} height={6} fill="#999" />
    <Cara t={t + 0.4} x={-30} y={-122} s={0.34} sep={56} mx={mx} my={my} boca={boca} />
    {pulgar ? <Brazo a={{x: 150, y: -100}} b={{x: 200, y: -170}} c="#E05060" pulgar /> : null}
    {sudor > 0 ? <path d={GOTA} transform={`translate(-110 ${-160 + ((t * 1.3) % 1) * 60}) scale(0.3)`} fill="#A8DCFF" opacity={sudor} /> : null}
    {casco > 0 ? (
      <g transform={`translate(-30 ${-168 - (1 - casco) * 140})`} opacity={casco}>
        <path d="M-74 0 C-74 -70 74 -70 74 0 Z" fill="#F7C21A" filter="url(#vDuro)" />
        <rect x={-92} y={-8} width={184} height={18} rx={8} fill="#E0A800" />
        <rect x={-10} y={-62} width={20} height={56} rx={6} fill="#FFE070" />
      </g>
    ) : null}
  </g>
);

// Táper de sobras con tapa azul (origen: base)
const Sobras: React.FC<{t: number; x: number; y: number; s?: number; r?: number; boca?: Boca; mx?: number; my?: number; paraguas?: number}> = ({t, x, y, s = 1, r = 0, boca = 'feliz', mx = 0, my = 0, paraguas = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <Sombra x={0} y={4} rx={140} ry={16} />
    {paraguas > 0 ? <Paraguas x={0} y={-150} k={paraguas} c="#4AA8E8" /> : null}
    <path d="M-120 -120 L120 -120 L110 0 L-110 0 Z" fill="#DDEFF8" opacity={0.85} filter="url(#rfCaja)" />
    <path d="M-108 -70 Q-60 -96 0 -78 Q60 -98 108 -72 L104 -6 L-104 -6 Z" fill="#B8682C" />
    {[-70, -20, 40, 80].map((xx, i) => <circle key={i} cx={xx} cy={-60 + (i % 2) * 14} r={12} fill={i % 2 ? '#F0C040' : '#6AA83A'} />)}
    <rect x={-132} y={-146} width={264} height={34} rx={14} fill="#3A7AC8" filter="url(#rfCaja)" />
    <Cara t={t + 1.1} x={0} y={-44} s={0.3} sep={56} mx={mx} my={my} boca={boca} />
  </g>
);

const Ensalada: React.FC<{t: number; x: number; y: number; s?: number; r?: number; boca?: Boca; mx?: number; my?: number; paraguas?: number; check?: number}> = ({t, x, y, s = 1, r = 0, boca = 'feliz', mx = 0, my = 0, paraguas = 0, check = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <Sombra x={0} y={4} rx={150} ry={16} />
    {paraguas > 0 ? <Paraguas x={0} y={-180} k={paraguas} c="#F06A8A" /> : null}
    <g filter="url(#vHoja)">
      {Array.from({length: 7}, (_, i) => <path key={i} d={`M${-110 + i * 36} -86 q${-30 + rnd(i, 3) * 20} -70 ${10 + rnd(i, 4) * 30} -60 q30 10 ${16} 60 Z`} fill={i % 2 ? '#5EAE3C' : '#8ACF52'} transform={`rotate(${Math.sin(t * 2 + i) * 4} ${-110 + i * 36} -86)`} />)}
      <circle cx={-40} cy={-110} r={22} fill="#E8402E" /><circle cx={50} cy={-104} r={20} fill="#E8402E" />
    </g>
    <path d="M-140 -90 L140 -90 Q130 0 0 0 Q-130 0 -140 -90 Z" fill="#E8D0A8" filter="url(#vDuro)" />
    <path d="M-130 -76 L130 -76" stroke="#B88A5A" strokeWidth={6} />
    <Cara t={t + 1.7} x={0} y={-50} s={0.28} sep={56} mx={mx} my={my} boca={boca} />
    {check > 0 ? <Check x={0} y={-250} k={check} s={1} /> : null}
  </g>
);

const Paraguas: React.FC<{x: number; y: number; k: number; c: string}> = ({x, y, k, c}) => (
  <g transform={`translate(${x} ${y}) scale(${back(k)})`}>
    <path d="M0 -40 L0 70 q0 16 -16 16" stroke="#555" strokeWidth={6} fill="none" strokeLinecap="round" />
    <path d="M-110 -30 Q0 -130 110 -30 Q82 -46 55 -30 Q28 -46 0 -30 Q-28 -46 -55 -30 Q-82 -46 -110 -30 Z" fill={c} filter="url(#vDuro)" />
  </g>
);

const Check: React.FC<{x: number; y: number; k: number; s?: number}> = ({x, y, k, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${back(k) * s})`}>
    <circle r={56} fill="#2FB66A" filter="url(#vBola)" />
    <path d="M-26 2 L-6 22 L28 -18" stroke="#fff" strokeWidth={14} fill="none" strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - clamp(k * 1.5)} />
  </g>
);

// Termómetro de pared (origen: centro del tubo; 420 de alto). nivel 0→1
const Termo: React.FC<{x: number; y: number; s?: number; r?: number; nivel: number; frio?: boolean}> = ({x, y, s = 1, r = 0, nivel, frio = false}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <rect x={-60} y={-230} width={120} height={460} rx={56} fill="#F4F0E6" filter="url(#vDuro)" />
    {Array.from({length: 9}, (_, i) => <line key={i} x1={22} x2={i % 2 ? 40 : 48} y1={-170 + i * 36} y2={-170 + i * 36} stroke="#5A5048" strokeWidth={4} />)}
    <rect x={-16} y={-190} width={32} height={340} rx={16} fill="#E6EEF4" stroke="#B8C4CC" strokeWidth={3} />
    <rect x={-10} y={lerp(140, -180, clamp(nivel))} width={20} height={lerp(10, 330, clamp(nivel))} rx={10} fill={frio ? '#3A9AE8' : '#E2302A'} />
    <circle cx={0} cy={172} r={36} fill={frio ? '#3A9AE8' : '#E2302A'} filter="url(#vBola)" />
    <rect x={-8} y={-184} width={6} height={300} rx={3} fill="#fff" opacity={0.7} />
  </g>
);

// Mano que entra desde fuera del cuadro (de A, fuera, a la palma en B). gira = ángulo de la palma
const Mano: React.FC<{a: P; b: P; gira?: number; guante?: boolean; agarra?: number; manga?: string}> = ({a, b, gira = 0, guante = false, agarra = 0, manga = '#3A4E8A'}) => {
  const ang = (Math.atan2(b.y - a.y, b.x - a.x) * 180) / Math.PI;
  const piel = guante ? '#E85A4A' : 'url(#rfPielG)';
  const dedo = 1 - agarra * 0.5;
  return (
    <g>
      <path d={`M${a.x} ${a.y} L${b.x} ${b.y}`} stroke={manga} strokeWidth={96} strokeLinecap="round" />
      <path d={`M${lerp(a.x, b.x, 0.7)} ${lerp(a.y, b.y, 0.7)} L${b.x} ${b.y}`} stroke={guante ? '#C84030' : '#E2A57A'} strokeWidth={70} strokeLinecap="round" />
      <g transform={`translate(${b.x} ${b.y}) rotate(${ang + gira})`} filter="url(#rfPiel)">
        <ellipse cx={30} cy={0} rx={62} ry={54} fill={piel} />
        {[-36, -12, 12, 34].map((yy, i) => <rect key={i} x={60} y={yy - 11} width={(i === 0 || i === 3 ? 58 : 72) * dedo} height={22} rx={11} fill={piel} />)}
        <rect x={10} y={-80} width={60} height={26} rx={13} fill={piel} transform="rotate(-30 10 -60)" />
      </g>
    </g>
  );
};

// Ondas de aire (naranja cálido o azul frío) que avanzan en dirección dir (1 → derecha)
const Ondas: React.FC<{t: number; x: number; y: number; k: number; c?: string; dir?: number; alto?: number; largo?: number; n?: number}> = ({t, x, y, k, c = '#FF9A3A', dir = 1, alto = 260, largo = 420, n = 4}) => {
  if (k <= 0) return null;
  return (
    <g opacity={clamp(k)}>
      {Array.from({length: n}, (_, i) => {
        const q = (t * 1.1 + i / n) % 1;
        const xx = x + dir * q * largo;
        const h = alto * (0.6 + q * 0.5);
        return <path key={i} d={`M${xx} ${y - h / 2} Q${xx + dir * 60} ${y} ${xx} ${y + h / 2}`} stroke={c} strokeWidth={22 - q * 10} fill="none" strokeLinecap="round" opacity={Math.sin(q * Math.PI) * 0.9} />;
      })}
    </g>
  );
};

const Copos: React.FC<{t: number; n?: number; x0?: number; x1?: number; y0?: number; y1?: number; o?: number}> = ({t, n = 16, x0 = 0, x1 = 1080, y0 = 420, y1 = 1600, o = 0.7}) => (
  <g>{Array.from({length: n}, (_, i) => {
    const yy = y0 + (((rnd(i, 51) * (y1 - y0) + t * (30 + rnd(i, 52) * 40)) % (y1 - y0)) + (y1 - y0)) % (y1 - y0);
    const xx = x0 + rnd(i, 53) * (x1 - x0) + Math.sin(t * 1.3 + i) * 18;
    const rr = 6 + rnd(i, 54) * 10;
    return <g key={i} transform={`translate(${xx} ${yy}) rotate(${t * 30 + i * 20})`} opacity={o}><path d={`M${-rr} 0 L${rr} 0 M0 ${-rr} L0 ${rr} M${-rr * 0.7} ${-rr * 0.7} L${rr * 0.7} ${rr * 0.7} M${-rr * 0.7} ${rr * 0.7} L${rr * 0.7} ${-rr * 0.7}`} stroke="#fff" strokeWidth={3} strokeLinecap="round" /></g>;
  })}</g>
);

// Interior del refri (cavidad): de (x,y) a (x+w, y+h), con repisas de cristal en ys
const Cavidad: React.FC<{t: number; x: number; y: number; w: number; h: number; ys: number[]; luz?: number; children?: React.ReactNode; delante?: React.ReactNode}> = ({t, x, y, w, h, ys, luz = 1, children, delante}) => (
  <g>
    <rect x={x} y={y} width={w} height={h} fill="url(#rfInt)" />
    <path d={`M${x} ${y} L${x + 40} ${y + 40} L${x + 40} ${y + h - 30} L${x} ${y + h} Z`} fill="#9EC2DC" opacity={0.7} />
    <path d={`M${x + w} ${y} L${x + w - 40} ${y + 40} L${x + w - 40} ${y + h - 30} L${x + w} ${y + h} Z`} fill="#7FA8C8" opacity={0.7} />
    <ellipse cx={x + w / 2} cy={y + 60} rx={w * 0.55} ry={h * 0.35} fill="url(#rfFrio)" opacity={luz * (0.85 + Math.sin(t * 20) * 0.02)} />
    <rect x={x + w / 2 - 60} y={y + 6} width={120} height={22} rx={10} fill="#FFFFFF" />
    {children}
    {ys.map((yy, i) => (
      <g key={i}>
        <rect x={x + 10} y={yy} width={w - 20} height={18} rx={4} fill="url(#rfRepisa)" />
        <rect x={x + 10} y={yy} width={w - 20} height={4} fill="#fff" opacity={0.9} />
      </g>
    ))}
    {delante}
  </g>
);

// Cara interior de la puerta: panel con repisas-cubeta en ys (cada ys es el fondo de la cubeta)
const PuertaIn: React.FC<{x: number; y: number; w: number; h: number; ys: number[]; children?: React.ReactNode}> = ({x, y, w, h, ys, children}) => (
  <g>
    <rect x={x} y={y} width={w} height={h} rx={34} fill="url(#rfCasco)" filter="url(#rfCaja)" />
    <rect x={x + 18} y={y + 18} width={w - 36} height={h - 36} rx={22} fill="url(#rfLiner)" />
    <rect x={x + 18} y={y + 18} width={w - 36} height={h - 36} rx={22} fill="none" stroke="#9AAABA" strokeWidth={8} opacity={0.6} />
    {children}
    {ys.map((yy, i) => (
      <g key={i}>
        <path d={`M${x + 22} ${yy - 74} L${x + w - 22} ${yy - 74} L${x + w - 30} ${yy} L${x + 30} ${yy} Z`} fill="url(#rfBin)" />
        <path d={`M${x + 22} ${yy - 74} L${x + w - 22} ${yy - 74}`} stroke="#fff" strokeWidth={6} strokeLinecap="round" />
      </g>
    ))}
  </g>
);

// Cara exterior de la puerta (cerrada)
const PuertaFuera: React.FC<{x: number; y: number; w: number; h: number; asa?: 'izq' | 'der'}> = ({x, y, w, h, asa = 'izq'}) => (
  <g>
    <rect x={x} y={y} width={w} height={h} rx={30} fill="url(#rfCasco)" filter="url(#rfCaja)" />
    <rect x={asa === 'izq' ? x + 30 : x + w - 52} y={y + h * 0.2} width={22} height={h * 0.3} rx={11} fill="#8A9AAA" />
    <rect x={x + 30} y={y + 30} width={18} height={h - 60} rx={9} fill="#fff" opacity={0.5} />
  </g>
);

// ───────── fondos ─────────
const CocinaNoche: React.FC<{t: number; calida?: number; mesa?: number}> = ({t, calida = 0, mesa = 1500}) => (
  <g>
    <rect x={-400} y={-400} width={1880} height={2720} fill="url(#rfCocina)" />
    {calida > 0 ? <rect x={-400} y={-400} width={1880} height={2720} fill="url(#rfCalida)" opacity={calida} /> : null}
    {Array.from({length: 12}, (_, i) => <line key={`v${i}`} x1={-60 + i * 100} x2={-60 + i * 100} y1={900} y2={mesa} stroke="#fff" strokeOpacity={0.05} strokeWidth={4} />)}
    {Array.from({length: 7}, (_, i) => <line key={`h${i}`} x1={-400} x2={1480} y1={900 + i * 100} y2={900 + i * 100} stroke="#fff" strokeOpacity={0.05} strokeWidth={4} />)}
    <g opacity={1 - calida * 0.6}>
      <rect x={60} y={120} width={300} height={380} rx={20} fill="#0A1030" stroke="#3A3A6A" strokeWidth={14} />
      <circle cx={260} cy={220} r={50} fill="#F4F0D0" opacity={0.9} /><circle cx={240} cy={206} r={44} fill="#0A1030" opacity={0.6} />
      {Array.from({length: 7}, (_, i) => <circle key={i} cx={90 + rnd(i, 61) * 240} cy={150 + rnd(i, 62) * 320} r={2 + rnd(i, 63) * 3} fill="#fff" opacity={0.4 + 0.5 * Math.abs(Math.sin(t * 2 + i))} />)}
      <path d="M210 120 L210 500 M60 310 L360 310" stroke="#3A3A6A" strokeWidth={10} />
    </g>
    <rect x={500} y={100} width={520} height={300} rx={14} fill="#3A2E5A" opacity={0.8} />
    <path d="M760 100 L760 400" stroke="#2A2048" strokeWidth={8} />
    <circle cx={700} cy={250} r={10} fill="#8A7AB0" /><circle cx={820} cy={250} r={10} fill="#8A7AB0" />
    <ellipse cx={620} cy={560} rx={420} ry={360} fill="url(#rfLamp)" opacity={0.55 + calida * 0.4 + Math.sin(t * 3) * 0.03} />
    <line x1={620} y1={-100} x2={620} y2={470} stroke="#222" strokeWidth={6} />
    <path d="M560 470 L680 470 L650 420 L590 420 Z" fill="#E8A040" />
    <rect x={-400} y={mesa} width={1880} height={900} fill="url(#rfEncimera)" />
    <rect x={-400} y={mesa} width={1880} height={10} fill="#F0C080" opacity={0.6} />
  </g>
);

const Pasillo: React.FC<{t: number}> = ({t}) => (
  <g>
    <rect x={-400} y={-400} width={1880} height={2720} fill="url(#rfPasillo)" />
    {[-1, 1].map((l) => Array.from({length: 5}, (_, i) => {
      const yy = 560 + i * 240;
      return <path key={`${l}${i}`} d={`M${540 + l * 700} ${yy - 120} L${540 + l * 230} ${960 + (yy - 960) * 0.35}`} stroke="#BFE4FF" strokeWidth={16} opacity={0.25} />;
    }))}
    <rect x={310} y={760} width={460} height={400} rx={10} fill="#0A1C3A" opacity={0.5} />
    <ellipse cx={540} cy={420} rx={600} ry={300} fill="url(#rfFrio)" opacity={0.5} />
    <Copos t={t} n={22} o={0.5} />
  </g>
);

// Refri completo en corte frontal: origen en la base, cuerpo x -320…320, y -1180…0; puerta abierta a la derecha
const Refri: React.FC<{t: number; x: number; y: number; s?: number; abre?: number; luz?: number; dentro?: React.ReactNode; puerta?: React.ReactNode; tiembla?: number}> = ({t, x, y, s = 1, abre = 1, luz = 1, dentro, puerta, tiembla = 0}) => {
  const sx = lerp(-2, 1, clamp(abre, 0, 1));
  const tx = Math.sin(t * 60) * 10 * tiembla;
  return (
    <g transform={`translate(${x + tx} ${y}) scale(${s})`}>
      <Sombra x={150} y={10} rx={560} ry={50} />
      <rect x={-320} y={-1180} width={640} height={1180} rx={40} fill="url(#rfCasco)" filter="url(#rfCaja)" />
      <rect x={-300} y={-1160} width={600} height={210} rx={16} fill="#DDEFFA" />
      {Array.from({length: 6}, (_, i) => <path key={i} d={`M${-280 + i * 100} -1160 l20 ${30 + rnd(i, 71) * 30} l20 ${-20 - rnd(i, 72) * 20}`} stroke="#fff" strokeWidth={6} fill="none" />)}
      <rect x={-200} y={-1030} width={160} height={60} rx={8} fill="#BFE0F4" /><rect x={20} y={-1040} width={200} height={70} rx={8} fill="#A8D2EC" />
      <rect x={-320} y={-950} width={640} height={30} fill="#D8E2EA" />
      <Cavidad t={t} x={-300} y={-920} w={600} h={900} ys={[-700, -470, -250]} luz={luz}>{dentro}</Cavidad>
      <rect x={-300} y={-20} width={600} height={14} fill="#9AB0C4" />
      <rect x={-260} y={-4} width={520} height={30} rx={6} fill="#5A6878" />
      {sx > 0 ? (
        <g transform={`translate(330 0) scale(${sx} 1)`}>
          <PuertaIn x={0} y={-1180} w={300} h={1180} ys={[-850, -560, -270]}>{puerta}</PuertaIn>
        </g>
      ) : <PuertaFuera x={320 + 320 * sx} y={-1180} w={-320 * sx} h={1180} />}
    </g>
  );
};

// Persona (de cintura para arriba, un solo brazo visible). Origen: base del torso (déjala fuera del cuadro)
type Humor = 'asco' | 'alivio' | 'cansada';
const Persona: React.FC<{t: number; x: number; y: number; s?: number; humor: Humor; mano: P; tela?: string; mira?: number; children?: React.ReactNode}> = ({t, x, y, s = 1, humor, mano, tela = '#4A5AA8', mira = 0, children}) => {
  const resp = Math.sin(t * 2.4) * 4;
  const hombro = {x: 170, y: -330};
  const codo = {x: (hombro.x + mano.x) / 2 + 70, y: Math.max(hombro.y, mano.y) + 60};
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <g transform={`translate(0 ${resp})`}>
        <path d="M-230 0 L-230 -260 Q-226 -360 -110 -380 L110 -380 Q226 -360 230 -260 L230 0 Z" fill={tela} filter="url(#rfTela)" />
        {Array.from({length: 5}, (_, i) => <circle key={i} cx={-150 + i * 70} cy={-200 + (i % 2) * 90} r={14} fill="#fff" opacity={0.35} />)}
        <path d="M-60 -380 L0 -300 L60 -380" stroke="#fff" strokeWidth={12} fill="none" opacity={0.6} strokeLinejoin="round" />
        <rect x={-44} y={-430} width={88} height={70} fill="#D89A70" />
        <g transform={`translate(0 -560) rotate(${humor === 'asco' ? -6 : humor === 'alivio' ? 4 : 0})`}>
          <ellipse cx={-128} cy={10} rx={22} ry={34} fill="#E2A57A" />
          <ellipse cx={128} cy={10} rx={22} ry={34} fill="#E2A57A" />
          <ellipse cx={0} cy={0} rx={128} ry={150} fill="url(#rfPielG)" filter="url(#rfPiel)" />
          <path d="M-132 -10 C-150 -150 -40 -190 20 -176 C110 -170 160 -110 132 -10 C120 -80 70 -110 20 -104 C-40 -100 -100 -90 -132 -10 Z" fill="#3A2418" />
          <path d="M-60 -150 Q0 -168 60 -150" stroke="#6A4430" strokeWidth={6} fill="none" opacity={0.6} />
          {[-1, 1].map((l) => (
            <g key={l} transform={`translate(${l * 48} -6)`}>
              {humor === 'asco' ? <path d="M-16 0 Q0 -10 16 0" stroke={OSC} strokeWidth={7} fill="none" strokeLinecap="round" />
                : <><ellipse rx={15} ry={humor === 'cansada' ? 9 : 18} fill={OSC} /><circle cx={-5 + mira * 6} cy={-6} r={5} fill="#fff" /></>}
              <path d={humor === 'asco' ? `M${-l * 24} -30 L${l * 20} -22` : humor === 'alivio' ? 'M-22 -34 Q0 -46 22 -34' : `M${-l * 22} -30 L${l * 22} -36`} stroke="#3A2418" strokeWidth={8} strokeLinecap="round" fill="none" />
            </g>
          ))}
          <path d="M0 10 Q-14 44 0 52 Q10 54 14 46" stroke="#B4744C" strokeWidth={6} fill="none" strokeLinecap="round" />
          {humor === 'asco' ? <path d="M-30 92 Q-14 80 0 90 Q14 80 30 92" stroke={OSC} strokeWidth={8} fill="none" strokeLinecap="round" />
            : humor === 'alivio' ? <path d="M-40 80 Q0 116 40 80" stroke={OSC} strokeWidth={8} fill="#8A2A20" strokeLinecap="round" />
              : <path d="M-26 92 L26 92" stroke={OSC} strokeWidth={8} strokeLinecap="round" />}
          <circle cx={-80} cy={50} r={22} fill="#FF8F6B" opacity={humor === 'alivio' ? 0.5 : 0.2} />
          <circle cx={80} cy={50} r={22} fill="#FF8F6B" opacity={humor === 'alivio' ? 0.5 : 0.2} />
        </g>
        {children}
        <path d={`M${hombro.x} ${hombro.y} Q${codo.x} ${codo.y} ${(codo.x + mano.x) / 2} ${(codo.y + mano.y) / 2}`} stroke={tela} strokeWidth={84} fill="none" strokeLinecap="round" />
        <path d={`M${(codo.x + mano.x) / 2} ${(codo.y + mano.y) / 2} L${mano.x} ${mano.y}`} stroke="#E2A57A" strokeWidth={56} strokeLinecap="round" />
        <g transform={`translate(${mano.x} ${mano.y})`} filter="url(#rfPiel)">
          <circle r={46} fill="url(#rfPielG)" />
          {[-30, -10, 10, 30].map((xx, i) => <rect key={i} x={xx - 10} y={-80} width={20} height={50} rx={10} fill="url(#rfPielG)" />)}
        </g>
      </g>
    </g>
  );
};

// Piezas menores
const Tomate: React.FC<{t: number; x: number; y: number; s?: number; boca?: Boca}> = ({t, x, y, s = 1, boca}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <Sombra x={0} y={4} rx={80} ry={12} />
    <ellipse cx={0} cy={-62} rx={78} ry={64} fill="url(#rfTom)" filter="url(#vBola)" />
    <path d="M0 -124 l-30 -6 l22 14 l-26 14 l30 -6 l4 20 l6 -22 l28 8 l-20 -18 l20 -14 l-30 6 Z" fill="#3E8A2A" />
    <rect x={-4} y={-146} width={8} height={22} rx={4} fill="#3E8A2A" />
    {boca ? <Cara t={t + 2} x={0} y={-62} s={0.24} sep={56} boca={boca} /> : null}
  </g>
);
const Tarro: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-60} y={-170} width={120} height={170} rx={20} fill="#9ACB5A" opacity={0.9} filter="url(#rfBote)" />
    {[-30, 0, 28].map((xx, i) => <rect key={i} x={xx - 12} y={-150} width={24} height={130} rx={12} fill="#4A8A2A" opacity={0.8} />)}
    <rect x={-64} y={-196} width={128} height={30} rx={8} fill="#C8A040" filter="url(#vDuro)" />
  </g>
);
const Yogur: React.FC<{x: number; y: number; s?: number; c?: string}> = ({x, y, s = 1, c = '#E85A8A'}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-50 -110 L50 -110 L40 0 L-40 0 Z" fill="#FFFFFF" filter="url(#rfCaja)" />
    <rect x={-46} y={-80} width={92} height={40} fill={c} />
    <circle cx={0} cy={-60} r={14} fill="#fff" />
    <ellipse cx={0} cy={-112} rx={54} ry={10} fill="#D8D8E0" />
  </g>
);
const Queso: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-90 0 L-90 -70 L90 -110 L90 0 Z" fill="#F7D04A" filter="url(#vQueso)" />
    <circle cx={-40} cy={-34} r={14} fill="#D8A820" /><circle cx={30} cy={-50} r={10} fill="#D8A820" /><circle cx={50} cy={-20} r={12} fill="#D8A820" />
  </g>
);
const Jugo: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-50 0 L-50 -200 L0 -240 L50 -200 L50 0 Z" fill="#FF9A2A" filter="url(#rfCaja)" />
    <circle cx={0} cy={-110} r={34} fill="#FFD040" /><path d="M0 -240 L0 -264" stroke="#fff" strokeWidth={10} />
  </g>
);
const Lupa: React.FC<{id: string; x: number; y: number; r: number; k?: number; children?: React.ReactNode}> = ({id, x, y, r, k = 1, children}) => (
  <g transform={`translate(${x} ${y}) scale(${back(k)})`}>
    <path d={`M${r * 0.7} ${r * 0.7} L${r * 1.5} ${r * 1.5}`} stroke="#5A3A20" strokeWidth={r * 0.22} strokeLinecap="round" />
    <clipPath id={`rfLu${id}`}><circle r={r} /></clipPath>
    <g clipPath={`url(#rfLu${id})`}>{children}</g>
    <circle r={r} fill="none" stroke="#C8D0D8" strokeWidth={r * 0.12} />
    <path d={`M${-r * 0.6} ${-r * 0.4} A${r * 0.75} ${r * 0.75} 0 0 1 ${-r * 0.2} ${-r * 0.72}`} stroke="#fff" strokeWidth={r * 0.06} fill="none" strokeLinecap="round" opacity={0.8} />
  </g>
);
const Destellos: React.FC<{x: number; y: number; k: number; n?: number; r?: number; c?: string}> = ({x, y, k, n = 8, r = 160, c = '#FFE27A'}) => {
  if (k <= 0 || k >= 1) return null;
  return <g>{Array.from({length: n}, (_, i) => { const a = (i / n) * Math.PI * 2; const r0 = r * 0.4 + r * k, r1 = r0 + 50 * (1 - k); return <line key={i} x1={x + Math.cos(a) * r0} y1={y + Math.sin(a) * r0} x2={x + Math.cos(a) * r1} y2={y + Math.sin(a) * r1} stroke={c} strokeWidth={12} strokeLinecap="round" opacity={1 - k} />; })}</g>;
};
const Cartel: React.FC<{x: number; y: number; texto: string; k: number; c?: string; tinta?: string; r?: number}> = ({x, y, texto, k, c = '#FFF4D6', tinta = '#2A1710', r = 0}) => {
  if (k <= 0) return null;
  const w = texto.length * 28 + 60;
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${back(k)})`}>
      <rect x={-w / 2} y={-38} width={w} height={76} rx={20} fill={c} filter="url(#rfCaja)" />
      <text y={16} textAnchor="middle" fontFamily="sans-serif" fontWeight={900} fontSize={46} fill={tinta}>{texto}</text>
    </g>
  );
};
const sac = (t: number, t0: number, a: number, dur = 0.35) => golpe(t, t0, dur) * Math.sin(t * 70) * a;

// ───────── escenas ─────────
// e0 · «¿Dónde guardas la leche? ¿En la puerta? Cuidado.»
const EscGancho: React.FC<E> = ({t, d, c}) => {
  const tL = c('leche'), tP = c('puerta'), tC = c('Cuidado');
  const salto = back(prog(t, tL - 0.05, tL + 0.2)) * (1 - ease(prog(t, tL + 0.5, tL + 0.9)));
  const cierra = t < tC ? 1 : t < tC + 0.16 ? lerp(1, 0.3, easeIn(prog(t, tC, tC + 0.16))) : lerp(0.3, 0.7, easeOut(prog(t, tC + 0.16, tC + 0.45)));
  const bam = golpe(t, tC + 0.16, 0.4);
  const z = lerp(1.0, 1.1, ease(prog(t, tP - 0.1, tP + 0.15))) + 0.3 * easeIn(prog(t, d - 0.35, d));
  const borde = 530 + (30 - 530) * cierra;
  const manoX = t < tC ? lerp(-260, borde - 70, easeOut(prog(t, 0.9, tC))) : borde - 70;
  const tamb = Math.sin(t * 22) * 14 * bam + Math.sin(t * 9) * 3;
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={z} fx={lerp(540, 330, ease(prog(t, tP - 0.1, tP + 0.15)))} fy={1080} rot={sac(t, tC + 0.16, 1.2)}>
        <CocinaNoche t={t} />
        <rect x={540} y={330} width={700} height={1440} rx={30} fill="url(#rfCasco)" />
        <Cavidad t={t} x={560} y={350} w={660} h={1400} ys={[820, 1180, 1530]}>
          <Huevera t={t} x={790} y={820} s={0.8} boca="feliz" mx={-0.6} />
          <Tomate t={t} x={680} y={1180} s={1} />
          <Ensalada t={t} x={880} y={1180} s={0.8} boca="o" mx={-1} />
          <Yogur x={690} y={1530} s={1} /><Queso x={850} y={1530} s={0.9} />
        </Cavidad>
        <Ondas t={t} x={-120} y={950} k={1} largo={700} alto={300} />
        <Ondas t={t + 0.4} x={-120} y={1350} k={1} largo={700} alto={240} />
        <g transform={`translate(530 0) scale(${cierra} 1) translate(-530 0)`}>
          <PuertaIn x={30} y={360} w={500} h={1400} ys={[830, 1200, 1560]}>
            <Bote t={t} x={170} y={820} tipo="most" s={0.82} gafas={1} cruzados />
            <Bote t={t} x={380} y={820} tipo="tom" s={0.86} gafas={1} brazos={0.2} />
            <Leche t={t} x={200} y={1190 - salto * 70} r={tamb} s={1.05} boca={t > tC ? 'o' : t > tL ? 'o' : 'triste'} sudor={1} brazos={salto > 0.05 ? 1 : 0.15 + Math.sin(t * 9) * 0.1} mx={t < tL ? 0.6 : -0.3} my={-0.3} sq={golpe(t, tL, 0.3)} />
            <Bote t={t} x={410} y={1190} tipo="ader" s={0.8} gafas={1} cruzados r={sac(t, tC + 0.16, 1)} />
            <Tarro x={170} y={1550} s={0.8} /><Tarro x={360} y={1550} s={0.75} />
          </PuertaIn>
        </g>
        <Mano a={{x: manoX - 400, y: 1700}} b={{x: manoX, y: 1290}} gira={-20} />
        <Destellos x={borde} y={1100} k={prog(t, tC + 0.16, tC + 0.5)} r={200} c="#FFFFFF" />
      </Cam>
      <Vin />
    </g>
  );
};

// e1 · «Repartimos el refri; el inquilino de la puerta te sorprenderá.»
const EscEdificio: React.FC<E> = ({t, d, c}) => {
  const tR = c('Repartimos'), tI = c('inquilino'), tP = c('puerta'), tS = c('sorprenderá');
  const zoom = ease(prog(t, tI - 0.12, tI + 0.2));
  const z = lerp(1, 1.65, zoom) + 0.04 * prog(t, tI, d);
  const fx = lerp(540, 830, zoom), fy = lerp(1000, 1010, zoom);
  const pisos = [{n: 'ARRIBA', y: 760}, {n: 'MEDIO', y: 990}, {n: 'ABAJO', y: 1440}];
  const haz = t < tP ? lerp(560, 960, ease(prog(t, tR, tP))) : 830;
  const hazY = t < tP ? lerp(700, 1060, ease(prog(t, tR, tP))) : 1060;
  const lado = (tt: number) => Math.sin(tt * 6) * 3;
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={z} fx={fx} fy={fy} rot={sac(t, tS, 0.8)}>
        <CocinaNoche t={t} mesa={1600} />
        <Refri t={t} x={380} y={1590} s={0.92}
          dentro={<>
            <Huevera t={t} x={-120} y={-700} s={0.55} mx={1} />
            <Jugo x={160} y={-700} s={0.85} />
            <Sobras t={t} x={-130} y={-470} s={0.7} boca="feliz" />
            <Ensalada t={t} x={140} y={-470} s={0.7} />
            <Yogur x={-150} y={-250} s={0.9} /><Queso x={110} y={-250} s={0.9} />
            <Filete t={t} x={0} y={-24} s={0.8} boca="feliz" />
          </>}
          puerta={<>
            <Bote t={t} x={90} y={-860} tipo="most" s={0.55} gafas={t < tP ? 1 : 1 - ease(prog(t, tP, tP + 0.25))} mx={-0.5} boca={t > tP ? 'o' : 'feliz'} />
            <Bote t={t} x={210} y={-860} tipo="tom" s={0.55} gafas={1} />
            <Leche t={t} x={90} y={-570} s={0.5} boca={t > tS ? 'o' : 'triste'} sudor={1} r={lado(t)} />
            <Bote t={t} x={215} y={-570} tipo="ader" s={0.5} gafas={1} cruzados r={sac(t, tS, 4)} />
            <Tarro x={150} y={-280} s={0.7} />
          </>}
        />
        {pisos.map((p, i) => {
          const k = prog(t, tR + i * 0.3, tR + i * 0.3 + 0.22);
          return <g key={i}>
            {k > 0 ? <rect x={110} y={p.y - 120} width={540} height={200} fill="#FFF4A0" opacity={0.18 * k * (1 - zoom)} /> : null}
            <Cartel x={160} y={p.y - 30} texto={p.n} k={k} c={i === 2 ? '#FF8A6A' : '#FFF4D6'} r={-4} />
          </g>;
        })}
        <Cartel x={835} y={1660} texto="PUERTA" k={prog(t, tR + 0.95, tR + 1.15)} c="#FFD24A" r={3} />
        <path d={`M-200 1900 L${haz - 110} ${hazY - 90} L${haz + 110} ${hazY + 90} Z`} fill="#FFF6C8" opacity={0.18} />
        <ellipse cx={haz} cy={hazY} rx={150} ry={150} fill="#FFF6C8" opacity={0.22} />
        {t > tP ? (
          <g transform={`translate(960 ${905 + Math.sin(t * 8) * 6}) scale(${back(prog(t, tP, tP + 0.25))})`}>
            <circle r={44} fill="#FFD24A" filter="url(#vBola)" />
            <text y={22} textAnchor="middle" fontFamily="sans-serif" fontWeight={900} fontSize={66} fill="#2A1710">?</text>
          </g>
        ) : null}
      </Cam>
      <Vin />
    </g>
  );
};

// e2 · «Cada vez que abres, entra aire de la cocina.»
const EscAire: React.FC<E> = ({t, d, c}) => {
  const tAb = c('abres'), tAi = c('aire'), tCo = c('cocina');
  const ab = t < tAb ? 0.12 : t < d - 0.3 ? 0.12 + 0.88 * back(prog(t, tAb, tAb + 0.3)) : lerp(1, 0.1, easeIn(prog(t, d - 0.3, d - 0.12)));
  const nivel = lerp(0.25, 0.85, ease(prog(t, tAi - 0.1, tAi + 0.5))) + Math.sin(t * 12) * 0.03 * prog(t, tAi, tAi + 0.2);
  const zoom = ease(prog(t, tAi - 0.1, tAi + 0.2));
  const mareo = prog(t, tAi, tAi + 0.3);
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={lerp(1, 1.3, zoom)} fx={lerp(540, 380, zoom)} fy={lerp(1000, 1080, zoom)} rot={sac(t, d - 0.12, 1.5)}>
        <CocinaNoche t={t} calida={0.35} mesa={1620} />
        <ellipse cx={200} cy={900} rx={500} ry={600} fill="url(#rfLamp)" opacity={0.6} />
        <rect x={600} y={300} width={640} height={1380} fill="url(#rfCasco)" />
        <Cavidad t={t} x={620} y={330} w={600} h={1320} ys={[780, 1140, 1500]}>
          <Huevera t={t} x={860} y={780} s={0.6} mx={-1} boca={ab > 0.5 ? 'o' : 'feliz'} />
          <Sobras t={t} x={820} y={1140} s={0.7} boca={ab > 0.5 ? 'o' : 'feliz'} mx={-1} />
          <Queso x={820} y={1500} s={0.9} />
        </Cavidad>
        <Ondas t={t} x={100} y={720} k={ab > 0.5 ? 1 : 0.2} largo={760} alto={300} n={5} />
        <Ondas t={t + 0.3} x={150} y={1000} k={ab > 0.5 ? 1 : 0.2} largo={700} alto={240} n={4} />
        <Ondas t={t} x={1000} y={1480} k={ab > 0.5 ? 0.9 : 0} largo={700} alto={180} c="#7FD0FF" dir={-1} />
        <Rot x={250} y={840} ax={420} ay={720} k={prog(t, tAi, tAi + 0.25)}>aire cálido</Rot>
        <g transform={`translate(600 0) scale(${ab} 1)`}>
          <PuertaIn x={-460} y={310} w={460} h={1380} ys={[1000, 1280, 1560]}>
            <Termo x={-230} y={640} s={0.7} nivel={nivel} />
            <Bote t={t} x={-340} y={990} tipo="most" s={0.7} gafas={1} />
            <Bote t={t} x={-140} y={990} tipo="tom" s={0.7} gafas={1} />
            <Leche t={t} x={-330} y={1270} s={0.82} boca={mareo > 0 ? 'o' : 'triste'} r={Math.sin(t * 7) * 9 * mareo} mx={Math.sin(t * 9) * mareo} my={Math.cos(t * 9) * mareo} sudor={1} />
            <Bote t={t} x={-130} y={1270} tipo="ader" s={0.72} gafas={1} cruzados />
          </PuertaIn>
        </g>
        {mareo > 0 ? [0, 1, 2].map((i) => <circle key={i} cx={270 + Math.cos(t * 6 + i * 2.1) * 70} cy={980 + Math.sin(t * 6 + i * 2.1) * 20} r={12} fill="#FFE27A" opacity={mareo} />) : null}
        <Mano a={{x: lerp(-300, -150, ab), y: 1800}} b={{x: 600 - 440 * ab - 40, y: 1300}} gira={-10} agarra={1} />
        {ab > 0.5 ? <Rot x={850} y={1620} ax={930} ay={1480} k={prog(t, tCo - 0.3, tCo)}>frío sale</Rot> : null}
      </Cam>
      <Vin />
    </g>
  );
};

// e3 · «Algunos aguantan ese vaivén. Otros no. ¿Quiénes?»
const EscBandos: React.FC<E> = ({t, d, c}) => {
  const tA = c('aguantan'), tV = c('vaivén'), tO = c('Otros'), tN = c('no'), tQ = c('Quiénes');
  const plano = t < tO ? 0 : t < tQ ? 1 : 2;
  const fl = ease(prog(t, tA, tA + 0.25));
  const vai = Math.sin((t - tV) * 9) * 4 * clamp(1 - (t - tV) / 0.8) * (t > tV ? 1 : 0);
  return (
    <g>
      <LuzDefs /><MisDefs />
      <rect x={-50} y={-50} width={1180} height={2020} fill="url(#rfLiner)" />
      <ellipse cx={540} cy={700} rx={700} ry={600} fill="url(#rfFrio)" opacity={0.7} />
      {plano === 0 ? (
        <Cam z={1 + 0.06 * prog(t, 0, tO)} fx={540} fy={1060} rot={vai}>
          <rect x={-100} y={1450} width={1280} height={700} fill="#8EB0CC" />
          <Ondas t={t} x={-160} y={1100} k={t > tV - 0.1 ? 1 : 0.3} largo={500} alto={460} n={4} />
          <Bote t={t} x={150} y={1460} tipo="ader" s={1.5} gafas={1} flex={fl} boca="risa" />
          <Bote t={t} x={360} y={1460} tipo="most" s={1.4} gafas={1} flex={fl} boca="feliz" r={-vai * 0.2} />
          <Bote t={t} x={560} y={1460} tipo="tom" s={1.4} gafas={1} flex={fl} boca="risa" />
          <path d="M690 1460 L690 900" stroke="#fff" strokeWidth={8} strokeDasharray="20 20" opacity={0.7} />
          <Leche t={t} x={830} y={1460} s={1.05} r={vai * 3} boca="triste" sudor={1} mx={-0.7} />
          <Huevera t={t} x={830} y={1700} s={0.6} miedo={prog(t, tV, tV + 0.2)} boca="o" />
          <path d="M-100 1460 L1180 1460 L1180 1540 L-100 1540 Z" fill="url(#rfBin)" />
          <rect x={-100} y={1456} width={1280} height={8} fill="#fff" />
          <Tarro x={200} y={1780} s={0.9} /><Tarro x={420} y={1780} s={0.85} />
          <g transform={`translate(540 560) rotate(${Math.sin(t * 3) * 5})`}>
            <path d="M-150 -90 L0 -150 L150 -90" stroke="#8A6A4A" strokeWidth={6} fill="none" />
            <Cartel x={0} y={0} texto="¿QUIÉN AGUANTA?" k={1} c="#FFD24A" />
          </g>
        </Cam>
      ) : plano === 1 ? (
        <Cam z={1} fx={540} fy={960} rot={sac(t, tN, 1.4)}>
          <rect x={-100} y={1420} width={1280} height={700} fill="#8EB0CC" />
          <ellipse cx={540} cy={1000} rx={600} ry={500} fill="#C8E8FF" opacity={0.5} />
          <Ondas t={t} x={-160} y={900} k={1} largo={400} alto={500} n={4} />
          <Leche t={t - tO} x={360} y={1430} s={1.75} boca="o" palida={ease(prog(t, tO, tO + 0.3))} sudor={1} brazos={1.1} r={Math.sin(t * 30) * 3} mx={0.6} sq={golpe(t, tO, 0.3)} />
          <Huevera t={t} x={780} y={1430} s={0.95} boca="o" miedo={1} mx={-0.8} />
          <path d="M-100 1420 L1180 1420 L1180 1520 L-100 1520 Z" fill="url(#rfBin)" />
          {[0, 1, 2, 3].map((i) => <path key={i} d={`M${620 + i * 90} ${700 + Math.sin(t * 20 + i) * 10} l20 -40`} stroke="#5AA0E8" strokeWidth={10} strokeLinecap="round" opacity={prog(t, tN, tN + 0.1)} />)}
        </Cam>
      ) : (
        <Cam z={1.05} fx={540} fy={1000} rot={0}>
          <rect x={-100} y={1500} width={1280} height={700} fill="#8EB0CC" />
          <Bote t={t} x={200} y={1510} tipo="tom" s={1.4} gafas={1} cruzados />
          <Bote t={t} x={540} y={1510} tipo="ader" s={1.65} gafas={1} cruzados />
          <Bote t={t} x={870} y={1510} tipo="most" s={1.4} gafas={1} cruzados />
          <path d="M-100 1500 L1180 1500 L1180 1590 L-100 1590 Z" fill="url(#rfBin)" />
          <Lupa id="e3" x={lerp(1000, 560, easeOut(prog(t, tQ, tQ + 0.3)))} y={lerp(800, 1150, easeOut(prog(t, tQ, tQ + 0.3)))} r={220} k={prog(t, tQ, tQ + 0.2)}>
            <circle r={230} fill="url(#rfMicro)" />
            {Array.from({length: 10}, (_, i) => <rect key={i} x={-180 + rnd(i, 81) * 340} y={-180 + rnd(i, 82) * 340} width={30} height={30} rx={4} fill="url(#rfAzucar)" transform={`rotate(${i * 30 + t * 40} ${-165 + rnd(i, 81) * 340} ${-165 + rnd(i, 82) * 340})`} />)}
          </Lupa>
        </Cam>
      )}
      <Vin />
    </g>
  );
};

// e4 · «Aguantan salsas y aderezos: azúcar y acidez los protegen.»
const EscMicro: React.FC<E> = ({t, d, c}) => {
  const tS = c('salsas'), tAd = c('aderezos'), tAz = c('azúcar'), tAc = c('acidez'), tPr = c('protegen');
  const micro = t >= tAz - 0.15;
  const esc = ease(prog(t, tAz, tAz + 0.3));
  const huye = easeOut(prog(t, tAc, tAc + 0.5));
  if (!micro) {
    const lz = prog(t, tAd + 0.3, tAz - 0.15);
    return (
      <g>
        <LuzDefs /><MisDefs />
        <rect x={-50} y={-50} width={1180} height={2020} fill="#1C3A5A" />
        <ellipse cx={540} cy={800} rx={700} ry={600} fill="url(#rfFrio)" opacity={0.45} />
        <Cam z={1 + 0.3 * easeIn(lz)} fx={lerp(540, 800, ease(lz))} fy={lerp(1000, 1150, ease(lz))} rot={0}>
          <PuertaIn x={-60} y={440} w={1200} h={1500} ys={[1360, 1820]}>
            <Ondas t={t} x={-100} y={900} k={1} largo={1000} alto={380} n={5} />
            <Bote t={t} x={210} y={1350} tipo="tom" s={1.55} gafas={1} sq={golpe(t, tS, 0.3)} boca="risa" brazos={t > tS ? 1 : 0} />
            <Bote t={t} x={510} y={1350} tipo="most" s={1.55} gafas={1} sq={golpe(t, tS + 0.12, 0.3)} brazos={t > tS ? 1 : 0} />
            <Bote t={t} x={810} y={1350} tipo="ader" s={1.65} gafas={1} sq={golpe(t, tAd, 0.3)} boca="risa" flex={prog(t, tAd, tAd + 0.2)} />
            <Tarro x={200} y={1810} s={1.1} /><Tarro x={450} y={1810} s={1} /><Tarro x={700} y={1810} s={1.05} />
          </PuertaIn>
          <Rot x={300} y={820} ax={230} ay={1000} k={prog(t, tS, tS + 0.2)}>salsas</Rot>
          <Rot x={680} y={820} ax={800} ay={980} k={prog(t, tAd, tAd + 0.2)}>aderezos</Rot>
        </Cam>
        <Vin />
      </g>
    );
  }
  const cx = 540, cy = 980;
  return (
    <g>
      <LuzDefs /><MisDefs />
      <rect x={-50} y={-50} width={1180} height={2020} fill="url(#rfMicro)" />
      <Cam z={lerp(1.25, 1, esc) + 0.05 * prog(t, tPr, d)} fx={540} fy={1000} rot={sac(t, tAc, 1)}>
        {Array.from({length: 18}, (_, i) => { const q = (t * 0.3 + rnd(i, 91)) % 1; return <circle key={i} cx={rnd(i, 92) * 1080} cy={1600 - q * 1200} r={8 + rnd(i, 93) * 18} fill="none" stroke="#FFE0B0" strokeWidth={4} opacity={0.4 * (1 - q)} />; })}
        {Array.from({length: 7}, (_, i) => {
          const a = (i / 7) * Math.PI * 2 + 0.4;
          const R = lerp(430, 560 + i * 20, huye) + Math.sin(t * 5 + i) * 14 - (1 - huye) * prog(t, tAz - 0.15, tAc) * 60;
          const bx = cx + Math.cos(a) * R, by = cy + Math.sin(a) * R * 0.95;
          if (by < 520) return null;
          return (
            <g key={i} transform={`translate(${bx} ${by}) rotate(${Math.sin(t * 6 + i) * 14})`}>
              <rect x={-66} y={-36} width={132} height={72} rx={36} fill="url(#rfBact)" />
              {[-40, -10, 20, 48].map((xx, j) => <path key={j} d={`M${xx} 34 q6 20 -4 34`} stroke="#6A8A30" strokeWidth={5} fill="none" />)}
              <Cara t={t + i} x={0} y={-10} s={0.22} sep={56} boca={huye > 0.1 ? 'o' : 'triste'} />
            </g>
          );
        })}
        <g filter="url(#vQueso)">
          {Array.from({length: 9}, (_, i) => {
            const a = Math.PI * (0.05 + i / 8 * 0.9) + Math.PI;
            const desde = {x: rnd(i, 95) * 1080, y: 1500 + rnd(i, 96) * 200};
            const k = back(prog(t, tAz - 0.1 + i * 0.04, tAz + 0.25 + i * 0.04));
            const px = lerp(desde.x, cx + Math.cos(a) * 300, k), py = lerp(desde.y, cy + 60 + Math.sin(a) * 300 * -1 * -1, k);
            return <g key={i} transform={`translate(${px} ${py}) rotate(${i * 17 + Math.sin(t * 3 + i) * 6})`}><rect x={-38} y={-38} width={76} height={76} rx={8} fill="url(#rfAzucar)" /><path d="M-38 -38 L-20 -54 L54 -54 L38 -38 Z" fill="#FFFFFF" opacity={0.8} /></g>;
          })}
          {Array.from({length: 9}, (_, i) => {
            const a = Math.PI * (0.05 + i / 8 * 0.9) + Math.PI + 0.2;
            const k = back(prog(t, tAz + 0.1 + i * 0.04, tAz + 0.45 + i * 0.04));
            return <g key={`b${i}`} transform={`translate(${lerp(cx, cx + Math.cos(a) * 370, k)} ${lerp(1700, cy + 60 + Math.sin(a) * 370, k)})`}><rect x={-30} y={-30} width={60} height={60} rx={8} fill="url(#rfAzucar)" /></g>;
          })}
        </g>
        {Array.from({length: 5}, (_, i) => {
          const a = -Math.PI / 2 + (i - 2) * 0.55;
          const k = prog(t, tAc + i * 0.05, tAc + 0.25 + i * 0.05);
          if (k <= 0) return null;
          const x1 = cx + Math.cos(a) * 140, y1 = cy + 60 + Math.sin(a) * 140, x2 = cx + Math.cos(a) * lerp(140, 560, k), y2 = cy + 60 + Math.sin(a) * lerp(140, 560, k);
          const mx = (x1 + x2) / 2 + 30, my = (y1 + y2) / 2;
          return <path key={i} d={`M${x1} ${y1} L${mx} ${my} L${mx - 50} ${my + 10} L${x2} ${y2}`} stroke="#FFF24A" strokeWidth={16} fill="none" strokeLinejoin="round" opacity={1 - prog(t, tAc + 0.5, tAc + 0.9) * 0.6} />;
        })}
        {[-1, 0, 1].map((l) => (
          <g key={l} transform={`translate(${cx + l * 150} ${cy + 160 + Math.abs(l) * -40 + Math.sin(t * 4 + l) * 8})`}>
            <path d={GOTA} transform="scale(1.4)" fill="#FFF7A0" filter="url(#vBola)" />
            <Cara t={t + l} x={0} y={20} s={0.26} sep={56} boca={t > tAc ? 'risa' : 'feliz'} mx={l * 0.5} my={-0.5} />
          </g>
        ))}
        <Bote t={t} x={cx} y={1620} tipo="ader" s={1.25} gafas={0} boca={t > tPr ? 'risa' : 'feliz'} pulgar={t > tPr} brazos={t > tPr ? 0.9 : 0} sq={golpe(t, tPr, 0.3)} my={-1} />
        <Rot x={250} y={700} ax={cx - 260} ay={cy - 120} k={prog(t, tAz + 0.1, tAz + 0.3)}>azúcar</Rot>
        <Rot x={820} y={640} ax={cx + 120} ay={cy - 220} k={prog(t, tAc, tAc + 0.2)}>acidez</Rot>
      </Cam>
      <Vin />
    </g>
  );
};

// e5 · «Leche y huevos, dentro, donde el frío es estable.»
const EscDentro: React.FC<E> = ({t, d, c}) => {
  const tL = c('Leche'), tH = c('huevos'), tDe = c('dentro'), tDo = c('donde'), tF = c('frío'), tE = c('estable');
  if (t < tDo) {
    const baja = easeOut(prog(t, tL - 0.1, tL + 0.45));
    const lx = lerp(1000, 330, baja), ly = lerp(700, 1300, baja) - Math.sin(baja * Math.PI) * 160;
    return (
      <g>
        <LuzDefs /><MisDefs />
        <Cam z={1.02 + 0.05 * prog(t, 0, tDo)} fx={540} fy={1000} rot={0}>
          <rect x={-50} y={-50} width={1180} height={2020} fill="#8EBEE0" />
          <Cavidad t={t} x={-40} y={330} w={1160} h={1400} ys={[880, 1310]}>
            <Termo x={980} y={620} s={0.55} nivel={0.2} frio />
            <Jugo x={150} y={880} s={0.9} /><Queso x={420} y={880} s={1} /><Yogur x={660} y={880} s={1} /><Yogur x={800} y={880} s={0.9} c="#7A9AE8" />
            <Copos t={t} n={14} o={0.6} />
            {Array.from({length: 6}, (_, i) => {
              const k = easeOut(prog(t, tH + i * 0.07, tH + 0.35 + i * 0.07));
              const hx = lerp(-120 - i * 90, 560 + (i % 3) * 130 - 130 + (i > 2 ? 65 : 0), k);
              return prog(t, tH, tH + 0.6) < 1 ? <Huevo key={i} t={t} x={hx} y={1310 - (i > 2 ? 46 : 0) - Math.abs(Math.sin(t * 14 + i)) * 20 * (1 - k)} s={0.6} patas boca="risa" mx={1} /> : null;
            })}
            <rect x={20} y={1350} width={1040} height={340} rx={24} fill="#DDF0FA" opacity={0.55} />
            <g filter="url(#vHoja)">
              {Array.from({length: 6}, (_, i) => <path key={i} d={`M${120 + i * 150} 1680 q${-70 + Math.sin(t * 2 + i) * 6} -150 ${10} -230 q${70} 90 ${20} 230 Z`} fill={i % 2 ? '#5EAE3C' : '#8ACF52'} />)}
              {[0, 1, 2].map((i) => <path key={`z${i}`} d={`M${200 + i * 300} 1660 l-30 -200 q30 -20 60 0 Z`} fill="#F08A2A" transform={`rotate(${20 - i * 15} ${200 + i * 300} 1560)`} />)}
            </g>
            <rect x={20} y={1520} width={1040} height={170} rx={20} fill="#BFE0F6" opacity={0.6} />
            <rect x={460} y={1560} width={160} height={30} rx={15} fill="#fff" opacity={0.8} />
            {prog(t, tH, tH + 0.6) >= 1 ? <Huevera t={t} x={690} y={1310} s={0.85} boca="feliz" mx={-0.8} /> : <path d="M500 1240 L880 1240 L868 1310 L512 1310 Z" fill="#B89A74" filter="url(#rfCaja)" />}
          </Cavidad>
          <Leche t={t} x={lx} y={ly} s={1.05} r={lerp(-20, 0, baja)} boca={baja > 0.9 ? 'feliz' : 'o'} brazos={baja < 0.9 ? 1 : 0} mx={0.6} sq={golpe(t, tL + 0.45, 0.3)} />
          {baja < 1 ? <Mano a={{x: lx + 500, y: ly - 700}} b={{x: lx + 70, y: ly - 200}} gira={160} agarra={1} /> : null}
          <Rot x={320} y={640} ax={330} ay={1020} k={prog(t, tDe, tDe + 0.2)}>dentro</Rot>
        </Cam>
        <Vin />
      </g>
    );
  }
  const manta = back(prog(t, tDo, tDo + 0.3));
  const frio = ease(prog(t, tF - 0.1, tF + 0.3));
  return (
    <g>
      <LuzDefs /><MisDefs />
      <rect x={-50} y={-50} width={1180} height={2020} fill="url(#rfPasillo)" />
      <ellipse cx={540} cy={700} rx={700} ry={500} fill="url(#rfFrio)" opacity={0.55} />
      <Cam z={1.08 - 0.05 * prog(t, tDo, d)} fx={540} fy={1000} rot={0}>
        <Copos t={t} n={26} o={0.8} />
        <rect x={-100} y={1460} width={1280} height={500} fill="#BFE0F6" opacity={0.6} />
        <rect x={-100} y={1452} width={1280} height={10} fill="#fff" />
        <Leche t={t} x={330} y={1470} s={1.6} manta={manta} boca="feliz" mx={0.5} my={0.3} />
        {[0, 1, 2].map((i) => <Huevo key={i} t={t} x={600 + i * 110} y={1470} s={0.75} duerme={t > tE - 0.2} boca="feliz" />)}
        {t > tE ? [0, 1, 2].map((i) => <text key={i} x={760 + i * 30} y={1180 - i * 50 - ((t * 40) % 40)} fontFamily="sans-serif" fontWeight={900} fontSize={44 + i * 8} fill="#fff" opacity={0.8}>z</text>) : null}
        <Termo x={900} y={900} s={0.95} nivel={lerp(0.6, 0.22, frio)} frio />
        <g transform="translate(560 720)" opacity={prog(t, tE - 0.1, tE + 0.2)}>
          <rect x={-150} y={-60} width={300} height={120} rx={20} fill="#0A2248" filter="url(#rfCaja)" />
          <path d={`M-120 0 L120 0`} stroke="#5AF0A0" strokeWidth={10} strokeLinecap="round" strokeDasharray="300" strokeDashoffset={300 * (1 - prog(t, tE, tE + 0.3))} />
        </g>
        <Rot x={540} y={560} ax={830} ay={900} k={prog(t, tE, tE + 0.2)}>estable</Rot>
      </Cam>
      <Vin />
    </g>
  );
};

// e6 · «Pero falta lo más delicado: la carne cruda.»
const EscDuda: React.FC<E> = ({t, d, c}) => {
  const tDe = c('delicado'), tCa = c('carne'), tCr = c('cruda');
  const duda = Math.sin(t * 5) * 140;
  const zoom = ease(prog(t, tCa - 0.1, tCa + 0.15));
  const encoge = ease(prog(t, tDe, tDe + 0.2));
  const tx = 760, ty = 1150 + duda * (1 - zoom * 0.7);
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={lerp(1, 1.45, zoom)} fx={lerp(540, tx - 80, zoom)} fy={lerp(1000, ty - 40, zoom)} rot={0}>
        <rect x={-50} y={-50} width={1180} height={2020} fill="#8EBEE0" />
        <Cavidad t={t} x={-40} y={340} w={1160} h={1400} ys={[880, 1320]}>
          <Sobras t={t} x={lerp(230, 180, encoge)} y={880} s={lerp(1, 0.85, encoge)} boca={t > tDe ? 'o' : 'triste'} mx={1} />
          <Ensalada t={t} x={lerp(520, 470, encoge)} y={880} s={lerp(1, 0.85, encoge)} boca={t > tDe ? 'o' : 'feliz'} mx={1} />
          <Yogur x={160} y={1320} /><Queso x={360} y={1320} />
          <rect x={-40} y={1340} width={1160} height={400} fill="#0A1C3A" opacity={0.55} />
          <text x={300} y={1600} textAnchor="middle" fontFamily="sans-serif" fontWeight={900} fontSize={160} fill="#fff" opacity={0.35}>?</text>
        </Cavidad>
        {[[640, 760], [640, 1200], [640, 1600]].map(([x, y], i) => (
          <g key={i} opacity={(1 - zoom) * prog(t, 0.1 + i * 0.15, 0.3 + i * 0.15)}>
            <path d={`M${tx - 180} ${ty - 60} Q${x - 60} ${(ty + y) / 2} ${x - 140} ${y}`} stroke="#FFD24A" strokeWidth={10} fill="none" strokeDasharray="22 16" strokeDashoffset={-t * 80} />
            <circle cx={x - 140} cy={y} r={34} fill="#FFD24A" /><text x={x - 140} y={y + 18} textAnchor="middle" fontFamily="sans-serif" fontWeight={900} fontSize={50} fill="#2A1710">?</text>
          </g>
        ))}
        <Filete t={t} x={tx} y={ty} s={1.05} r={Math.sin(t * 5) * 6} boca={t > tCr ? 'o' : 'triste'} sudor={1} mx={-0.6} />
        <Mano a={{x: 1400, y: ty + 200}} b={{x: tx + 180, y: ty - 30}} gira={180} guante agarra={1} />
        {t > tCr ? [0, 1].map((i) => { const q = prog(t, tCr + i * 0.25, tCr + 0.45 + i * 0.25); return q > 0 && q < 1 ? <path key={i} d={GOTA} transform={`translate(${tx - 60 + i * 40} ${ty + 10 + easeIn(q) * 400}) scale(0.45)`} fill="#C8203A" filter="url(#vBola)" /> : null; }) : null}
      </Cam>
      <Vin />
    </g>
  );
};

// e7 · «¡Abajo del todo! Así, si gotea, no cae sobre nada listo.»
const EscAbajo: React.FC<E> = ({t, d, c}) => {
  const tA = c('Abajo'), tT = c('todo'), tAs = c('Así'), tG = c('gotea'), tNo = c('no'), tNa = c('nada'), tLi = c('listo');
  if (t < tAs) {
    const cae = easeIn(prog(t, 0, tA + 0.22));
    const clac = tA + 0.22;
    return (
      <g>
        <LuzDefs /><MisDefs />
        <Cam z={1} fx={540} fy={960} rot={sac(t, clac, 1.5)}>
          <rect x={-50} y={-50} width={1180} height={2020} fill="#7FA8C8" />
          <Cavidad t={t} x={-40} y={330} w={1160} h={1420} ys={[760, 1100, 1530]}>
            <Ensalada t={t} x={280} y={760} s={0.85} boca="o" mx={1} my={1} />
            <Sobras t={t} x={680} y={760} s={0.85} boca="o" mx={-1} my={1} />
            <Yogur x={250} y={1100} s={1} /><Queso x={720} y={1100} s={1} /><Jugo x={500} y={1100} s={0.9} />
            <rect x={-40} y={1130} width={1160} height={400} fill="#FFF4A0" opacity={0.15 + golpe(t, clac, 0.5) * 0.3} />
          </Cavidad>
          {[200, 880].map((x, i) => <path key={i} d={`M${x} 700 L${x} 1300`} stroke="#FFD24A" strokeWidth={14} strokeDasharray="30 20" strokeDashoffset={-t * 200} opacity={1 - prog(t, clac, clac + 0.3)} />)}
          <Filete t={t} x={540} y={lerp(700, 1520, cae)} s={1.2} r={lerp(-20, 0, cae)} boca={t > clac ? 'feliz' : 'o'} casco={back(prog(t, tT - 0.05, tT + 0.25))} pulgar={t > tT + 0.2} />
          <Destellos x={540} y={1500} k={prog(t, clac, clac + 0.4)} r={260} c="#FFFFFF" />
          <Cartel x={540} y={1420 - 300} texto="¡ABAJO!" k={prog(t, clac, clac + 0.2)} c="#FF8A6A" tinta="#fff" />
        </Cam>
        <Vin />
      </g>
    );
  }
  const caeG = prog(t, tG, tG + 0.55);
  const plop = tG + 0.55;
  const alivio = ease(prog(t, tNa - 0.1, tNa + 0.2));
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={1.0 + 0.12 * prog(t, tAs, d)} fx={540 + Math.sin(t * 1.5) * 20} fy={1040} rot={sac(t, plop, 0.6) + Math.sin(t * 2) * 0.6}>
        <rect x={-50} y={-50} width={1180} height={2020} fill="#7FA8C8" />
        <Cavidad t={t} x={-40} y={330} w={1160} h={1440} ys={[900]}>
          <Ensalada t={t} x={300} y={900} s={1.05} paraguas={back(prog(t, tAs, tAs + 0.25))} boca={alivio > 0.5 ? 'risa' : 'o'} check={prog(t, tLi, tLi + 0.25)} my={1} />
          <Sobras t={t} x={760} y={900} s={1} paraguas={back(prog(t, tAs + 0.12, tAs + 0.37))} boca={alivio > 0.5 ? 'risa' : 'o'} my={1} />
          <rect x={-40} y={920} width={1160} height={850} fill="#FFF4A0" opacity={0.12} />
        </Cavidad>
        <rect x={-40} y={1500} width={1160} height={30} fill="#9AB0C4" />
        <Filete t={t} x={480} y={1400} s={1.25} casco={1} boca="feliz" pulgar mx={0.4} my={-0.6} />
        <g transform="translate(760 1480)" filter="url(#vDuro)">
          <ellipse rx={110} ry={22} fill="#F4F0E6" />
          <ellipse cy={-6} rx={80} ry={12} fill="#D8D0C0" />
          {t > plop ? <ellipse cy={-6} rx={30 + 10 * prog(t, plop, plop + 0.3)} ry={6} fill="#B81A30" /> : null}
        </g>
        {caeG > 0 && caeG < 1 ? <path d={GOTA} transform={`translate(${lerp(640, 760, caeG)} ${lerp(1330, 1460, easeIn(caeG))}) scale(0.55)`} fill="#C8203A" filter="url(#vBola)" /> : null}
        {t > plop ? <circle cx={760} cy={1470} r={60 * prog(t, plop, plop + 0.3)} fill="none" stroke="#FF8090" strokeWidth={6} opacity={1 - prog(t, plop, plop + 0.4)} /> : null}
        {[0, 1].map((i) => { const q = prog(t, tNo + i * 0.4, tNo + 0.5 + i * 0.4); return q > 0 && q < 1 ? <path key={`g${i}`} d={GOTA} transform={`translate(${lerp(640, 760, q)} ${lerp(1330, 1460, easeIn(q))}) scale(0.45)`} fill="#C8203A" /> : null; })}
        {[200, 880].map((x, i) => <path key={`f${i}`} d={`M${x} 1000 L${x} 1380 M${x - 30} 1340 L${x} 1385 L${x + 30} 1340`} stroke="#FFD24A" strokeWidth={12} fill="none" strokeLinecap="round" strokeDasharray="28 18" strokeDashoffset={-t * 120} opacity={prog(t, tG - 0.1, tG + 0.1)} />)}
        {Array.from({length: 4}, (_, i) => { const q = (t * 0.8 + i * 0.25) % 1; return <path key={`b${i}`} d={`M${330 + i * 140} ${1500 - q * 120} q8 -10 0 -20`} stroke="#fff" strokeWidth={5} fill="none" opacity={0.5 * (1 - q)} />; })}
        {alivio > 0 ? [300, 760].map((x, i) => <path key={i} d={GOTA} transform={`translate(${x + 90} ${700 + alivio * 60}) scale(0.25)`} fill="#A8DCFF" opacity={1 - alivio * 0.5} />) : null}
        <Rot x={830} y={1180} ax={600} ay={1300} k={prog(t, tAs, tAs + 0.2)}>cruda: abajo</Rot>
      </Cam>
      <Vin />
    </g>
  );
};

// e8-e9 · «¿Y cuánto frío hace falta?» «Por debajo de cinco grados, dice la OMS.»
const EscFrio: React.FC<E> = ({t, d, c}) => {
  const tCu = c('cuánto'), tF = c('frío'), tDe = c('debajo'), tCi = c('cinco'), tDi = c('dice'), tO = c('OMS');
  const on = t >= tDe - 0.12;
  const tiri = t > tF && !on ? Math.sin(t * 50) * 5 : 0;
  const lejos = ease(prog(t, tDi - 0.15, tDi + 0.2));
  const z = on ? lerp(1.35, 1, lejos) : 1 + 0.08 * prog(t, 0, tDe);
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={z} fx={540} fy={on ? lerp(900, 1000, lejos) : 1000} rot={sac(t, tDe - 0.12, 1)}>
        <Pasillo t={t} />
        <g transform={`translate(540 940)`}>
          <rect x={-250} y={-190} width={500} height={380} rx={40} fill="#E6EEF4" filter="url(#rfCaja)" />
          <rect x={-210} y={-150} width={420} height={300} rx={24} fill={on ? '#06281A' : '#0A1220'} />
          {on ? (
            <g>
              <text x={20} y={70} textAnchor="middle" fontFamily="monospace" fontWeight={900} fontSize={200} fill="#5AF0A0" opacity={0.6 + 0.4 * golpe(t, tCi, 0.4) + 0.4}>{'<5°'}</text>
              <path d={`M-170 ${lerp(-110, 60, easeOut(prog(t, tDe, tDe + 0.35)))} l0 60 m-26 -26 l26 26 l26 -26`} stroke="#5AF0A0" strokeWidth={12} fill="none" strokeLinecap="round" strokeLinejoin="round" />
              <circle cx={170} cy={-110} r={18} fill="#9AD4FF" />
            </g>
          ) : <text y={60} textAnchor="middle" fontFamily="monospace" fontWeight={900} fontSize={170} fill="#2A3A50" opacity={0.5 + 0.5 * Math.abs(Math.sin(t * 8))}>--</text>}
        </g>
        {on ? <Destellos x={540} y={940} k={prog(t, tCi, tCi + 0.4)} r={300} c="#5AF0A0" /> : null}
        {!on ? (
          <g transform={`translate(540 ${640 + Math.sin(t * 4) * 8}) scale(${0.5 + back(prog(t, tCu - 0.1, tCu + 0.25)) * 0.7})`}>
            <circle r={70} fill="#FFD24A" filter="url(#vBola)" />
            <text y={34} textAnchor="middle" fontFamily="sans-serif" fontWeight={900} fontSize={100} fill="#2A1710">?</text>
          </g>
        ) : null}
        <g transform={`translate(${tiri} 0)`}>
          <Leche t={t} x={190} y={1420} s={0.9} boca={on ? 'feliz' : 'o'} mx={1} my={-0.5} pulgar={t > tO} brazos={t > tO ? 0.8 : 0.3} />
          <Huevera t={t} x={830} y={1500} s={0.6} boca={on ? 'risa' : 'o'} mx={-1} miedo={t > tF && !on ? 1 : 0} />
          <Sobras t={t} x={330} y={1620} s={0.7} boca={on ? 'feliz' : 'o'} mx={1} my={-1} />
          <Filete t={t} x={720} y={1690} s={0.7} boca={on ? 'risa' : 'o'} mx={-1} my={-1} pulgar={t > tO} />
        </g>
        <g transform={`translate(930 ${1250 + Math.abs(Math.sin(t * 8)) * -14 * (t > tO ? 1 : 0)})`}>
          <ellipse cx={0} cy={0} rx={60} ry={86} fill="#1A2030" filter="url(#vBola)" />
          <ellipse cx={0} cy={14} rx={40} ry={64} fill="#F4F4F4" />
          <path d="M-14 -40 L14 -40 L0 -26 Z" fill="#F7A21A" />
          <circle cx={-16} cy={-56} r={8} fill="#fff" /><circle cx={16} cy={-56} r={8} fill="#fff" /><circle cx={-16} cy={-56} r={4} fill="#111" /><circle cx={16} cy={-56} r={4} fill="#111" />
          <path d="M-56 -16 Q0 4 56 -16 L56 0 Q0 20 -56 0 Z" fill="#E83A4A" />
          <path d={`M-58 10 L${-90} ${-10 - (t > tO ? Math.abs(Math.sin(t * 10)) * 40 : 0)}`} stroke="#1A2030" strokeWidth={18} strokeLinecap="round" />
          <path d={`M58 10 L${90} ${-10 - (t > tO ? Math.abs(Math.sin(t * 10)) * 40 : 0)}`} stroke="#1A2030" strokeWidth={18} strokeLinecap="round" />
        </g>
        <Cartel x={540} y={1240} texto="por debajo de 5 °C" k={prog(t, tCi, tCi + 0.25)} c="#5AF0A0" tinta="#06281A" />
        <Fuente x={540} y={1340} texto="OMS" k={prog(t, tO - 0.1, tO + 0.2)} />
      </Cam>
      <Vin />
    </g>
  );
};

// e10 · «¡Y el rey de la puerta es el aderezo: aguanta cualquier portazo!»
const EscRey: React.FC<E> = ({t, d, c}) => {
  const tR = c('rey'), tP = c('puerta'), tAd = c('aderezo'), tAg = c('aguanta'), tPo = c('portazo');
  const conf = (k: number, n: number, x0: number, y0: number) => k > 0 ? Array.from({length: n}, (_, i) => {
    const a = rnd(i, 101) * Math.PI * 2, v = 300 + rnd(i, 102) * 500;
    const px = x0 + Math.cos(a) * v * k, py = y0 + Math.sin(a) * v * k + 600 * k * k;
    return py > 440 ? <rect key={i} x={px} y={py} width={22} height={12} fill={['#FFD24A', '#FF6A8A', '#5AF0A0', '#7FC0FF'][i % 4]} transform={`rotate(${i * 40 + k * 720} ${px} ${py})`} /> : null;
  }) : null;
  if (t < tAg) {
    const zoom = ease(prog(t, tAd - 0.1, tAd + 0.25));
    return (
      <g>
        <LuzDefs /><MisDefs />
        <Cam z={lerp(1, 1.55, zoom)} fx={lerp(540, 840, zoom)} fy={lerp(1000, 1080, zoom)} rot={0}>
          <CocinaNoche t={t} mesa={1600} />
          <Refri t={t} x={380} y={1590} s={0.92}
            dentro={<>
              <Leche t={t} x={-160} y={-700} s={0.6} boca="feliz" mx={1} />
              <Huevera t={t} x={110} y={-700} s={0.5} boca="feliz" mx={1} />
              <Sobras t={t} x={-130} y={-470} s={0.7} mx={1} />
              <Ensalada t={t} x={140} y={-470} s={0.7} mx={1} />
              <Yogur x={-150} y={-250} s={0.9} /><Queso x={110} y={-250} s={0.9} />
              <Filete t={t} x={0} y={-24} s={0.8} boca="feliz" casco={1} mx={1} />
            </>}
            puerta={<>
              <Bote t={t} x={90} y={-860} tipo="most" s={0.55} gafas={1} brazos={1} />
              <Bote t={t} x={210} y={-860} tipo="tom" s={0.55} gafas={1} brazos={1} />
              <rect x={70} y={-660} width={160} height={50} rx={8} fill="url(#rfOro)" filter="url(#vDuro)" />
              <Bote t={t} x={150} y={-610 - back(prog(t, tR, tR + 0.3)) * 50} tipo="ader" s={0.62} gafas={1} corona={back(prog(t, tR - 0.05, tR + 0.25))} capa={prog(t, tR, tR + 0.3)} brazos={1} boca="risa" />
              <Tarro x={150} y={-280} s={0.7} />
            </>}
          />
          {[[220, 900], [220, 1130], [220, 1560]].map(([x, y], i) => <Check key={i} x={x} y={y} k={prog(t, 0.05 + i * 0.12, 0.3 + i * 0.12)} s={0.6} />)}
          <ellipse cx={830} cy={1020} rx={200} ry={560} fill="#FFF6C8" opacity={0.25 * prog(t, tP - 0.1, tP + 0.1)} />
          {conf(prog(t, tR, tR + 1.4), 30, 830, 900)}
        </Cam>
        <Vin />
      </g>
    );
  }
  const bam = golpe(t, tPo + 0.12, 0.5);
  const cierra = t < tPo ? 1 : t < tPo + 0.12 ? lerp(1, 0.25, easeIn(prog(t, tPo, tPo + 0.12))) : lerp(0.25, 0.9, easeOut(prog(t, tPo + 0.12, tPo + 0.5)));
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={1 + 0.06 * bam + 0.04 * prog(t, tAg, d)} fx={540} fy={1000} rot={sac(t, tPo + 0.12, 2.5, 0.5)}>
        <CocinaNoche t={t} calida={0.2} mesa={1700} />
        {Array.from({length: 16}, (_, i) => { const a = (i / 16) * Math.PI * 2; return <path key={i} d={`M540 1060 L${540 + Math.cos(a - 0.08) * 1400} ${1060 + Math.sin(a - 0.08) * 1400} L${540 + Math.cos(a + 0.08) * 1400} ${1060 + Math.sin(a + 0.08) * 1400} Z`} fill="#FFD24A" opacity={0.07 + bam * 0.15} />; })}
        <g transform={`translate(1000 0) scale(${cierra} 1) translate(-1000 0)`}>
          <PuertaIn x={80} y={380} w={920} h={1420} ys={[760, 1440]}>
            <Bote t={t} x={260} y={750} tipo="most" s={0.95} gafas={1} r={sac(t, tPo + 0.12, 12, 0.5)} boca={bam > 0 ? 'o' : 'feliz'} />
            <Bote t={t} x={800} y={750} tipo="tom" s={0.95} gafas={1} r={sac(t, tPo + 0.12, -12, 0.5)} boca={bam > 0 ? 'o' : 'feliz'} />
            <rect x={370} y={1380} width={340} height={60} rx={10} fill="url(#rfOro)" filter="url(#vDuro)" />
            <Bote t={t} x={540} y={1385} tipo="ader" s={1.75} gafas={1} corona={1} capa={1} pulgar boca="risa" brazos={t > tAg ? 1 : 0.4} sq={golpe(t, tAg, 0.3)} />
          </PuertaIn>
        </g>
        {t > tPo ? [0, 1, 2].map((i) => { const k = prog(t, tPo + 0.12 + i * 0.08, tPo + 0.7 + i * 0.08); return k > 0 && k < 1 ? <circle key={i} cx={540} cy={1060} r={200 + k * 700} fill="none" stroke="#FFFFFF" strokeWidth={30 * (1 - k)} opacity={1 - k} /> : null; }) : null}
        <Ondas t={t} x={-120} y={1000} k={1} largo={420} alto={420} />
        {conf(prog(t, tPo + 0.12, tPo + 1.2), 40, 540, 1000)}
        <Cartel x={540} y={560} texto="¡PORTAZO!" k={prog(t, tPo + 0.1, tPo + 0.3)} c="#FF5A5A" tinta="#fff" r={-5} />
      </Cam>
      <Vin />
    </g>
  );
};

// e11 · «Mándaselo a quien guarda la leche en la puerta.»
const EscEnvia: React.FC<E> = ({t, d, c}) => {
  const tM = c('Mándaselo'), tL = c('leche'), tP = c('puerta');
  const vuela = easeInOut(prog(t, tM + 0.1, tM + 0.9));
  const bx = lerp(470, 900, vuela), by = lerp(900, 640, vuela) - Math.sin(vuela * Math.PI) * 120;
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={1.02 + 0.04 * prog(t, 0, d)} fx={540} fy={1000} rot={0}>
        <CocinaNoche t={t} calida={0.25} mesa={1380} />
        <g opacity={0.75}>
          <PuertaFuera x={680} y={420} w={460} h={960} asa="izq" />
          <rect x={760} y={560} width={150} height={140} fill="#FFE46A" transform="rotate(-6 835 630)" filter="url(#rfCaja)" />
          <text x={835} y={640} textAnchor="middle" fontFamily="sans-serif" fontWeight={900} fontSize={42} fill="#5A3A10" transform="rotate(-6 835 630)">¡mira!</text>
        </g>
        <g transform={`translate(400 1080) rotate(-8)`}>
          <rect x={-230} y={-420} width={460} height={840} rx={60} fill="#111820" filter="url(#rfCaja)" />
          <rect x={-206} y={-396} width={412} height={792} rx={40} fill="#F4F0E8" />
          <rect x={-206} y={-396} width={412} height={100} fill="#2F9468" />
          <circle cx={-140} cy={-346} r={30} fill="#FFE0C0" />
          <rect x={-90} y={-360} width={180} height={26} rx={13} fill="#fff" opacity={0.8} />
          <rect x={-180} y={-240} width={260} height={70} rx={30} fill="#E6E2D8" />
          <rect x={-60} y={-150} width={240} height={70} rx={30} fill="#BDE8C8" />
          {vuela < 0.05 ? <g transform="translate(60 40)"><rect x={-150} y={-110} width={300} height={220} rx={40} fill="#3A8AE8" /><Leche t={t} x={0} y={90} s={0.55} boca="feliz" brazos={1} /></g> : null}
          <rect x={-180} y={300} width={300} height={60} rx={30} fill="#fff" stroke="#C8C0B0" strokeWidth={4} />
          <g transform={`translate(160 330) scale(${1 + golpe(t, tM, 0.3) * 0.4})`}><circle r={44} fill="#2F9468" /><path d="M-16 -18 L22 0 L-16 18 L-10 0 Z" fill="#fff" /></g>
        </g>
        <Mano a={{x: 600, y: 1950}} b={{x: lerp(640, 560, golpe(t, tM, 0.3) * 0 + prog(t, 0, tM)), y: lerp(1650, 1460, prog(t, 0, tM))}} gira={-70} />
        {vuela >= 0.05 ? (
          <g transform={`translate(${bx} ${by}) rotate(${vuela * 20}) scale(${1 - vuela * 0.3})`}>
            <rect x={-150} y={-110} width={300} height={220} rx={40} fill="#3A8AE8" filter="url(#rfCaja)" />
            <path d="M-110 100 L-140 150 L-60 110 Z" fill="#3A8AE8" />
            <Leche t={t} x={0} y={90} s={0.55} boca={t > tL ? 'risa' : 'feliz'} brazos={t > tL ? 1.1 : 0.6} r={t > tL ? Math.sin(t * 12) * 8 : 0} />
          </g>
        ) : null}
        {[0, 1, 2].map((i) => { const k = prog(t, tM + 0.3 + i * 0.2, tM + 1.2 + i * 0.2); return k > 0 && k < 1 ? <path key={i} d="M0 -20 C-30 -60 -70 -10 0 30 C70 -10 30 -60 0 -20 Z" transform={`translate(${lerp(500, 820 + i * 40, k)} ${lerp(880, 520, k)}) scale(${0.8 + i * 0.2})`} fill="#FF5A7A" opacity={1 - k} /> : null; })}
        {t > tP - 0.1 ? (
          <g transform={`translate(${bx + 160} ${by})`}>
            <rect x={-6} y={-130} width={110} height={220} rx={8} fill="#8A5A30" filter="url(#vDuro)" transform={`scale(${Math.abs(Math.cos(prog(t, tP, tP + 0.4) * Math.PI))} 1)`} />
          </g>
        ) : null}
      </Cam>
      <Vin />
    </g>
  );
};
const easeInOut = (x: number) => ease(x);

// e12 · «Hoy: leche dentro, carne abajo, salsas en la puerta.»
const EscRegla: React.FC<E> = ({t, d, c}) => {
  const tL = c('leche'), tCa = c('carne'), tS = c('salsas'), tPu = c('puerta');
  const k1 = ease(prog(t, tL - 0.2, tL + 0.1)), k2 = ease(prog(t, tCa - 0.2, tCa + 0.1)), k3 = ease(prog(t, tS - 0.2, tS + 0.1)), k4 = ease(prog(t, tPu + 0.1, tPu + 0.4));
  const fx = lerp(lerp(lerp(lerp(540, 330, k1), 360, k2), 830, k3), 540, k4);
  const fy = lerp(lerp(lerp(lerp(1000, 900, k1), 1440, k2), 1000, k3), 1000, k4);
  const z = lerp(lerp(1, 1.45, k1), 1, k4);
  const baja = easeOut(prog(t, tL - 0.05, tL + 0.25));
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={z} fx={fx} fy={fy} rot={0}>
        <CocinaNoche t={t} mesa={1600} />
        <Refri t={t} x={380} y={1590} s={0.92}
          dentro={<>
            <Leche t={t} x={-120} y={-700 - (1 - baja) * 200} s={0.62} boca="risa" brazos={1} sq={golpe(t, tL + 0.25, 0.3)} />
            <Huevera t={t} x={140} y={-700} s={0.5} boca="feliz" />
            <Sobras t={t} x={-130} y={-470} s={0.7} /><Ensalada t={t} x={140} y={-470} s={0.7} />
            <Yogur x={-150} y={-250} s={0.9} /><Queso x={110} y={-250} s={0.9} />
            <Filete t={t} x={0} y={-24 - (1 - easeOut(prog(t, tCa - 0.05, tCa + 0.25))) * 220} s={0.8} boca="risa" casco={1} />
          </>}
          puerta={<>
            <Bote t={t} x={90} y={-860 - (1 - back(prog(t, tS - 0.05, tS + 0.2))) * 80} tipo="most" s={0.55} gafas={1} brazos={1} />
            <Bote t={t} x={210} y={-860 - (1 - back(prog(t, tS + 0.05, tS + 0.3))) * 80} tipo="tom" s={0.55} gafas={1} brazos={1} />
            <Bote t={t} x={150} y={-570 - (1 - back(prog(t, tS + 0.15, tS + 0.4))) * 80} tipo="ader" s={0.62} gafas={1} corona={1} brazos={1} />
            <Tarro x={150} y={-280} s={0.7} />
          </>}
        />
        <Check x={380} y={850} k={prog(t, tL + 0.2, tL + 0.45)} s={0.8} />
        <Rot x={200} y={700} ax={300} ay={900} k={prog(t, tL + 0.25, tL + 0.45)}>dentro</Rot>
        <Check x={560} y={1480} k={prog(t, tCa + 0.25, tCa + 0.5)} s={0.8} />
        <Rot x={180} y={1420} ax={340} ay={1520} k={prog(t, tCa + 0.3, tCa + 0.5)}>abajo</Rot>
        <Check x={980} y={1170} k={prog(t, tS + 0.4, tS + 0.65)} s={0.8} />
        <Rot x={830} y={640} ax={830} ay={830} k={prog(t, tS + 0.3, tS + 0.5)}>puerta</Rot>
      </Cam>
      <Vin />
    </g>
  );
};

// e13 · «Abres el refri, huele raro y tiras otra bolsa de comida.»
const EscProblema: React.FC<E> = ({t, d, c}) => {
  const tAb = c('Abres'), tH = c('huele'), tT = c('tiras'), tO = c('otra'), tB = c('bolsa');
  if (t < tT) {
    const abre = easeOut(prog(t, tAb, tAb + 0.35));
    const nube = ease(prog(t, tH - 0.15, tH + 0.5));
    const mano = t > tH + 0.2 ? {x: lerp(170, 10, ease(prog(t, tH + 0.2, tH + 0.45))), y: lerp(-150, -480, ease(prog(t, tH + 0.2, tH + 0.45)))} : {x: 170, y: -150};
    return (
      <g>
        <LuzDefs /><MisDefs />
        <Cam z={1.02 + 0.05 * prog(t, 0, tT)} fx={540} fy={1000} rot={0}>
          <CocinaNoche t={t} mesa={2400} />
          <rect x={-100} y={-100} width={1280} height={2200} fill="#BFE4FF" opacity={0.25 * abre} />
          <Persona t={t} x={540} y={1800 + (t > tH ? 30 * ease(prog(t, tH, tH + 0.3)) : 0)} s={1.25} humor={t > tH ? 'asco' : 'cansada'} mano={mano} tela="#5A6AB8" />
          <rect x={-100} y={1380} width={1280} height={30} fill="#E8F4FF" opacity={0.9} />
          <rect x={-100} y={1410} width={1280} height={600} fill="#9EC2DC" opacity={0.85} />
          <g transform="translate(220 1400)">
            <path d="M-120 -90 L120 -90 L110 0 L-110 0 Z" fill="#DDEFF8" opacity={0.9} filter="url(#rfCaja)" />
            <path d="M-100 -60 Q0 -80 100 -60 L100 -6 L-100 -6 Z" fill="#6A7A3A" />
            <rect x={-132} y={-120} width={180} height={34} rx={14} fill="#3A7AC8" transform={`rotate(${-20 * abre} -132 -103)`} />
          </g>
          <g transform="translate(820 1400)">
            <path d="M-80 0 Q-90 -60 -60 -110 Q-30 -60 -40 0 Z" fill="#8A9A4A" filter="url(#vHoja)" transform="rotate(30 -60 0)" />
            <path d="M0 0 Q-10 -90 40 -120 Q50 -60 30 0 Z" fill="#A0A050" filter="url(#vHoja)" transform="rotate(50 20 0)" />
            <ellipse cx={-120} cy={-30} rx={60} ry={34} fill="#C88A50" filter="url(#vBola)" />
          </g>
          {nube > 0 ? Array.from({length: 7}, (_, i) => <ellipse key={i} cx={220 + Math.sin(t * 2 + i) * 40 + i * 40 * nube} cy={1330 - nube * (150 + i * 90)} rx={90 + i * 10} ry={60 + i * 8} fill="url(#rfOlor)" opacity={nube * 0.9} />) : null}
          {nube > 0.5 ? [0, 1, 2].map((i) => <path key={i} d={`M${300 + i * 60} ${900 - i * 30} q20 -30 0 -60 q-20 -30 0 -60`} stroke="#9ACB3A" strokeWidth={10} fill="none" strokeLinecap="round" opacity={0.8} transform={`translate(0 ${-((t * 60) % 40)})`} />) : null}
          <rect x={-60} y={300} width={120} height={1700} fill="#E8EEF3" opacity={0.6} />
          <rect x={960} y={300} width={180} height={1700} fill="#E8EEF3" opacity={0.6} />
        </Cam>
        <Vin />
      </g>
    );
  }
  const cae = easeIn(prog(t, tT + 0.1, tT + 0.45));
  const recibo = lerp(300, 820, ease(prog(t, tO - 0.05, tO + 0.4)));
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={1.05} fx={540} fy={1000} rot={sac(t, tT + 0.45, 1)}>
        <CocinaNoche t={t} mesa={2400} />
        <rect x={-100} y={1500} width={1280} height={600} fill="#2A2040" />
        <PuertaFuera x={700} y={300} w={460} h={1300} asa="izq" />
        <g transform="translate(800 520)">
          <rect x={-60} y={-20} width={120} height={recibo} fill="#FFFDF4" filter="url(#rfCaja)" />
          {Array.from({length: Math.floor(recibo / 44)}, (_, i) => <rect key={i} x={-44} y={10 + i * 44} width={60 + (i % 3) * 14} height={10} fill="#8A8A8A" opacity={0.6} />)}
          <rect x={-30} y={-40} width={60} height={40} rx={10} fill="#E85A5A" />
        </g>
        <Persona t={t} x={330} y={1990} s={1.2} humor="cansada" mano={{x: 175, y: cae > 0.05 ? -700 : -842}} tela="#5A6AB8" />
        <g transform="translate(640 1430)">
          <path d="M-150 -170 L150 -170 L130 130 L-130 130 Z" fill="#5A6A7A" filter="url(#vDuro)" />
          <path d="M-140 -170 Q-60 -230 10 -200 Q80 -240 140 -170 Z" fill="#2A2A2A" />
          <path d="M-90 -180 Q-100 -250 -60 -280 Q-40 -230 -50 -180 Z" fill="#7A8A3A" /><ellipse cx={40} cy={-210} rx={50} ry={30} fill="#C88A50" />
          <rect x={60} y={-260} width={60} height={70} fill="#fff" transform="rotate(20 90 -225)" /><rect x={64} y={-240} width={52} height={20} fill="#E85A8A" transform="rotate(20 90 -225)" />
        </g>
        <g transform={`translate(${lerp(540, 640, cae)} ${lerp(1110, 1260, cae)}) rotate(${cae * 25})`}>
          <path d="M-90 -100 Q-110 60 -70 110 L70 110 Q110 60 90 -100 Q0 -130 -90 -100 Z" fill="#3A3A40" filter="url(#rfTela)" />
          <path d="M-30 -110 L0 -150 L30 -110" stroke="#3A3A40" strokeWidth={14} fill="none" />
          <path d="M-60 -100 Q-70 -150 -30 -170 Q-20 -130 -30 -100 Z" fill="#8A9A4A" />
        </g>
        {t > tB ? <Destellos x={640} y={1260} k={prog(t, tB, tB + 0.4)} r={180} c="#9ACB3A" /> : null}
      </Cam>
      <Vin />
    </g>
  );
};

// e14 · «Con Caluru la lista sale sola: compras lo justo y respiras.»
const EscCaluru: React.FC<E> = ({t, d, c}) => {
  const tC = c('Caluru'), tSo = c('sola'), tCo = c('compras'), tJ = c('justo'), tR = c('respiras');
  const items = [{nombre: 'Leche'}, {nombre: 'Huevos'}, {nombre: 'Carne picada'}, {nombre: 'Tomates'}, {nombre: 'Lechuga'}, {nombre: 'Yogur'}];
  const zoom = ease(prog(t, tCo - 0.1, tCo + 0.2));
  const suspiro = prog(t, tR, tR + 0.6);
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={lerp(1, 0.94, zoom)} fx={540} fy={lerp(1000, 1040, zoom)} rot={0}>
        <CocinaNoche t={t} calida={1} mesa={1480} />
        <g opacity={0.9}>
          <rect x={760} y={420} width={420} height={1060} rx={26} fill="url(#rfCasco)" />
          <rect x={790} y={450} width={360} height={1000} fill="#FFE8C0" />
          {[750, 1050, 1350].map((y) => <rect key={y} x={790} y={y} width={360} height={14} fill="#fff" opacity={0.8} />)}
        </g>
        <Leche t={t} x={800} y={1530} s={0.7} boca="risa" mx={-1} my={-1} />
        <Huevo t={t} x={660} y={1550} s={0.55} boca="feliz" mx={-1} my={-1} />
        <g transform={`translate(970 1480) scale(${back(prog(t, tCo, tCo + 0.3))})`}>
          <path d="M-90 0 L-80 -150 L80 -150 L90 0 Z" fill="#E8C890" filter="url(#rfCaja)" />
          <path d="M-40 -150 Q0 -220 40 -150" stroke="#B08A50" strokeWidth={10} fill="none" />
          <circle cx={-30} cy={-160} r={26} fill="#E8402E" /><path d="M10 -150 Q20 -210 50 -200 Q40 -170 30 -150 Z" fill="#5EAE3C" />
        </g>
        <Persona t={t} x={230} y={2050} s={1.15} humor="alivio" mano={{x: 150, y: -740}} tela="#E8905A" mira={1}>
          {suspiro > 0 && suspiro < 1 ? <ellipse cx={lerp(60, 160, suspiro)} cy={lerp(-460, -620, suspiro)} rx={40 + suspiro * 30} ry={26 + suspiro * 20} fill="#fff" opacity={0.7 * (1 - suspiro)} /> : null}
        </Persona>
        <Movil id="e14" x={600} y={980} s={0.66} r={-3 + Math.sin(t * 2) * 1} brillo={golpe(t, tC, 0.6)} latido={golpe(t, tC, 0.4)} sub="tu semana">
          <PantallaLista t={t} items={items} tItems={-2} tMarca={tSo} paso={0.14} />
        </Movil>
        <Destellos x={410} y={680} k={prog(t, tC, tC + 0.4)} r={120} c="#FFFFFF" />
        <Rot x={300} y={560} ax={430} ay={700} k={prog(t, tJ, tJ + 0.2)}>lo justo</Rot>
      </Cam>
      <Vin />
    </g>
  );
};

// e15 · CTA «Si tienes iPhone, comenta APP y te envío Caluru.»
const C0: (p: string, n?: number) => number = (p) => ({leche: 0.65, puerta: 1.44, Cuidado: 2.05} as Record<string, number>)[p] ?? 0;
const EscCTA: React.FC<E> = ({t, d, c, f}) => {
  const tCo = c('comenta'), tA = c('APP'), tE = c('envío'), tC = c('Caluru');
  const vuelta = prog(t, d - 0.5, d - 0.3);
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={1 + 0.03 * Math.sin(t * 2)} fx={540} fy={960} rot={0}>
        <rect x={-50} y={-50} width={1180} height={2020} fill="url(#rfVerde)" />
        {Array.from({length: 14}, (_, i) => { const q = (t * 0.25 + rnd(i, 111)) % 1; return <path key={i} d="M0 -26 C16 -12 16 12 0 26 C-16 12 -16 -12 0 -26 Z" transform={`translate(${rnd(i, 112) * 1080 + Math.sin(t + i) * 30} ${1700 - q * 1300}) rotate(${t * 60 + i * 30})`} fill="#9FE8B8" opacity={0.35} />; })}
        <g transform={`translate(540 ${700 + Math.sin(t * 3) * 6}) scale(${1 + golpe(t, tA, 0.35) * 0.18})`}>
          <text y={90} textAnchor="middle" fontFamily="sans-serif" fontWeight={900} fontSize={260} fill="#0B2A1C" opacity={0.35} transform="translate(8 10)">APP</text>
          <text y={90} textAnchor="middle" fontFamily="sans-serif" fontWeight={900} fontSize={260} fill="#FFFFFF" letterSpacing={10}>APP</text>
        </g>
        <ComentarioAPP t={t} tCom={tCo} tApp={tA} tEnv={tE} y={1040} s={0.9} escribe={false} tarjeta={false}
          avatar={<Leche t={t} x={0} y={52} s={0.32} boca="risa" />} />
        {t >= tA ? <text x={352} y={1112} fontFamily="sans-serif" fontWeight={900} fontSize={118} fill="#1E6A4A" letterSpacing={6}>{'APP'.slice(0, Math.min(3, 1 + Math.floor((t - tA) / 0.08)))}</text> : null}
        <TarjetaCaluru t={t} t0={tE} x={560} y={1330} />
        <Destellos x={560} y={1330} k={prog(t, tC, tC + 0.5)} r={300} c="#FFF6A0" />
        <Leche t={t} x={150} y={1560} s={0.75} boca="risa" brazos={1} mx={1} my={-1} sq={golpe(t, tA, 0.3)} />
        <Bote t={t} x={900} y={1560} tipo="ader" s={0.75} gafas={1} corona={1} brazos={1} boca="risa" sq={golpe(t, tE, 0.3)} />
        <Huevo t={t} x={300} y={1600} s={0.6} boca="risa" mx={1} my={-1} />
        <Bote t={t} x={760} y={1600} tipo="most" s={0.55} gafas={1} brazos={1} />
      </Cam>
      {vuelta > 0 ? <g opacity={vuelta}><EscGancho t={0.25 + (t - (d - 0.5))} d={2.68} c={C0} f={f} /></g> : null}
      <Vin />
    </g>
  );
};

export const tramos: Tramo[] = [
  {de: 0, a: 0, C: EscGancho},
  {de: 1, a: 1, C: EscEdificio},
  {de: 2, a: 2, C: EscAire},
  {de: 3, a: 3, C: EscBandos},
  {de: 4, a: 4, C: EscMicro},
  {de: 5, a: 5, C: EscDentro},
  {de: 6, a: 6, C: EscDuda},
  {de: 7, a: 7, C: EscAbajo},
  {de: 8, a: 9, C: EscFrio},
  {de: 10, a: 10, C: EscRey},
  {de: 11, a: 11, C: EscEnvia},
  {de: 12, a: 12, C: EscRegla},
  {de: 13, a: 13, C: EscProblema},
  {de: 14, a: 14, C: EscCaluru},
  {de: 15, a: 15, C: EscCTA},
];
