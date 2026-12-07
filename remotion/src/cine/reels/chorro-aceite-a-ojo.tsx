// «Ese chorro de aceite a ojo puede tener las calorías de cinco huevos» — reel cine del 2026-12-08.
// El viaje no es por el cuerpo: sigue al aceite desde la botella hasta la sartén, la berenjena y el plato.
import React from 'react';
import {Cam, Chip, Fuente, K, Txt, Vineta, back, ease, easeIn, easeOut, golpe, lerp, lerpP, prog, rnd} from '../base';
import type {E, P, Tramo} from '../base';
import {CaluCuerpo} from '../CaluCuerpo';

const BER = {piel: '#5B2A6E', pielOsc: '#3A1648', pulpa: '#F3E6C4'};

// ── degradados propios (prefijo ac) ─────────────────────────────────────────────────────
const DefsAc: React.FC = () => (
  <defs>
    <linearGradient id="acAceite" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFE98F" /><stop offset="0.45" stopColor="#F2B62E" /><stop offset="1" stopColor="#A8680A" /></linearGradient>
    <radialGradient id="acCharco" cx="45%" cy="40%" r="60%"><stop offset="0" stopColor="#FFE98F" stopOpacity="0.95" /><stop offset="0.7" stopColor="#E9A923" stopOpacity="0.9" /><stop offset="1" stopColor="#B9770E" stopOpacity="0.85" /></radialGradient>
    <linearGradient id="acVidrio" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#0F3A1F" /><stop offset="0.35" stopColor="#2E7A45" /><stop offset="1" stopColor="#0B2A16" /></linearGradient>
    <linearGradient id="acPared" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1A3F37" /><stop offset="1" stopColor="#071612" /></linearGradient>
    <linearGradient id="acMadera" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#B07A4A" /><stop offset="1" stopColor="#6E4424" /></linearGradient>
    <linearGradient id="acMesa" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#7A4C2A" /><stop offset="1" stopColor="#3B2111" /></linearGradient>
    <radialGradient id="acAcero" cx="42%" cy="38%" r="70%"><stop offset="0" stopColor="#4A5258" /><stop offset="0.7" stopColor="#23282C" /><stop offset="1" stopColor="#111416" /></radialGradient>
    <radialGradient id="acSol" cx="50%" cy="50%" r="50%"><stop offset="0" stopColor="#FFD86B" stopOpacity="0.55" /><stop offset="1" stopColor="#FFD86B" stopOpacity="0" /></radialGradient>
    <radialGradient id="acNoche" cx="50%" cy="55%" r="75%"><stop offset="0" stopColor="#3A2508" /><stop offset="0.6" stopColor="#1B1206" /><stop offset="1" stopColor="#070402" /></radialGradient>
    <radialGradient id="acCelda" cx="50%" cy="50%" r="60%"><stop offset="0" stopColor="#FFF8E4" /><stop offset="1" stopColor="#E9D7A6" /></radialGradient>
    <radialGradient id="acGota" cx="35%" cy="30%" r="70%"><stop offset="0" stopColor="#FFF3B0" /><stop offset="0.5" stopColor="#F5BE34" /><stop offset="1" stopColor="#B9770E" /></radialGradient>
  </defs>
);

// Círculo con borde ondulado (charcos, bordes de líquido)
const circOnda = (cx: number, cy: number, R: number, t: number, amp = 0.035) =>
  Array.from({length: 49}, (_, i) => {
    const a = (i / 48) * Math.PI * 2;
    const r = R * (1 + amp * Math.sin(a * 6 + t * 3) + amp * 0.6 * Math.sin(a * 11 - t * 2));
    return `${i ? 'L' : 'M'}${(cx + Math.cos(a) * r).toFixed(1)} ${(cy + Math.sin(a) * r).toFixed(1)}`;
  }).join(' ') + ' Z';

// ── piezas dibujadas ────────────────────────────────────────────────────────────────────
const CUERPO_B = 'M-70 170 Q-82 170 -82 150 L-82 -30 Q-82 -88 -42 -118 L-30 -150 L-30 -218 L30 -218 L30 -150 L42 -118 Q82 -88 82 -30 L82 150 Q82 170 70 170 Z';
const Botella: React.FC<{x: number; y: number; r?: number; s?: number; nivel?: number}> = ({x, y, r = 0, s = 1, nivel = 0.75}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <clipPath id="acClipB"><path d={CUERPO_B} /></clipPath>
    <path d={CUERPO_B} fill="url(#acVidrio)" />
    <g clipPath="url(#acClipB)"><rect x={-90} y={170 - 330 * nivel} width={180} height={420} fill="url(#acAceite)" opacity={0.7} /></g>
    <rect x={-74} y={-6} width={148} height={104} rx={10} fill={K.crema} stroke={K.linea} strokeWidth={5} />
    <path d="M-44 60 Q0 14 44 40" stroke="#4E7A2E" strokeWidth={6} fill="none" strokeLinecap="round" />
    {[[-30, 46, -20], [-8, 32, 15], [16, 28, -25], [34, 40, 20]].map(([a, b, rr], i) => <ellipse key={i} cx={a} cy={b} rx={14} ry={6} fill="#7FA34A" transform={`rotate(${rr} ${a} ${b})`} />)}
    <ellipse cx={6} cy={60} rx={9} ry={11} fill="#3E4F22" />
    <Txt x={0} y={90} s={20} c={K.linea}>OLIVA</Txt>
    <rect x={-62} y={-90} width={14} height={230} rx={7} fill="#fff" opacity={0.25} />
    <path d={CUERPO_B} fill="none" stroke={K.linea} strokeWidth={8} strokeLinejoin="round" />
    <rect x={-34} y={-224} width={68} height={16} rx={6} fill="#C9A44A" stroke={K.linea} strokeWidth={5} />
  </g>
);
// la boca de la botella (0,-224) girada y escalada
const boca = (x: number, y: number, r: number, s: number): P => ({x: x + 224 * s * Math.sin((r * Math.PI) / 180), y: y - 224 * s * Math.cos((r * Math.PI) / 180)});

const HUEVO = 'M0 -64 C34 -64 54 -16 54 14 C54 48 30 68 0 68 C-30 68 -54 48 -54 14 C-54 -16 -34 -64 0 -64 Z';
const Huevo: React.FC<{x: number; y: number; s?: number; r?: number}> = ({x, y, s = 1, r = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <path d={HUEVO} fill="#F7E9D2" stroke={K.linea} strokeWidth={7} />
    <path d="M30 -32 C50 0 52 32 28 54 C40 22 40 -6 30 -32 Z" fill="#E2C9A4" />
    <ellipse cx={-18} cy={-26} rx={10} ry={18} fill="#fff" opacity={0.85} transform="rotate(20 -18 -26)" />
    <circle cx={10} cy={30} r={3} fill="#D9BF98" /><circle cx={-14} cy={40} r={2.5} fill="#D9BF98" />
  </g>
);

// Cuchara medidora vista de lado: el cuenco en el origen, el mango hacia la derecha
const Cuchara: React.FC<{x: number; y: number; s?: number; r?: number; lleno?: number; t?: number}> = ({x, y, s = 1, r = 0, lleno = 0, t = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <rect x={60} y={-14} width={170} height={28} rx={14} fill="#C9D2D8" stroke={K.linea} strokeWidth={7} />
    <circle cx={205} cy={0} r={7} fill={K.linea} />
    <path d="M-80 0 A80 62 0 0 0 80 0 Z" fill="#B9C4CB" stroke={K.linea} strokeWidth={8} strokeLinejoin="round" />
    <ellipse cx={0} cy={0} rx={80} ry={26} fill="#5E6A72" stroke={K.linea} strokeWidth={7} />
    {lleno > 0 ? <ellipse cx={0} cy={1} rx={72 * lleno} ry={21 * lleno} fill="url(#acAceite)" /> : null}
    {lleno > 0.6 ? <ellipse cx={-22 + Math.sin(t * 4) * 6} cy={-5} rx={22} ry={6} fill="#FFF6C8" opacity={0.85} /> : null}
    <path d="M-62 14 A70 50 0 0 0 -10 52" stroke="#fff" strokeWidth={6} fill="none" opacity={0.5} strokeLinecap="round" />
  </g>
);

// Dado de berenjena visto desde arriba: pulpa crema, piel morada en un lado, semillas; se dora con el aceite
const Dado: React.FC<{x: number; y: number; s?: number; r?: number; dorado?: number}> = ({x, y, s = 1, r = 0, dorado = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <rect x={-40} y={-40} width={80} height={80} rx={14} fill={BER.pulpa} />
    <rect x={-40} y={-40} width={80} height={80} rx={14} fill="#E3A43A" opacity={dorado * 0.75} />
    <path d="M-40 -12 L-40 -26 Q-40 -40 -26 -40 L26 -40 Q40 -40 40 -26 L40 -12 Q0 -6 -40 -12 Z" fill={BER.piel} />
    <path d="M-28 -30 L20 -30" stroke="#B57ACB" strokeWidth={5} strokeLinecap="round" opacity={0.8} />
    {[[-16, 0], [10, -6], [-4, 18], [18, 16], [-22, 22]].map(([a, b], i) => <ellipse key={i} cx={a} cy={b} rx={4} ry={6} fill="#B79B5C" opacity={0.8} transform={`rotate(${i * 40} ${a} ${b})`} />)}
    {dorado > 0.3 ? <path d="M-26 -12 Q-10 -18 6 -12" stroke="#FFF3C0" strokeWidth={6} fill="none" strokeLinecap="round" opacity={dorado} /> : null}
    <rect x={-40} y={-40} width={80} height={80} rx={14} fill="none" stroke={K.linea} strokeWidth={6} />
  </g>
);

// Pared de cocina de noche: azulejos, ventana con luna, lámpara cálida, utensilios colgados que se mecen
const Pared: React.FC<{t: number}> = ({t}) => (
  <g>
    <rect x={-800} y={-800} width={2680} height={3600} fill="url(#acPared)" />
    {Array.from({length: 22 * 9}, (_, i) => { const fila = Math.floor(i / 9), col = i % 9; return <rect key={i} x={-140 + col * 150 + (fila % 2 ? 75 : 0)} y={-200 + fila * 76} width={140} height={66} rx={8} fill="none" stroke={K.menta} strokeOpacity={0.07} strokeWidth={3} />; })}
    <circle cx={560} cy={600} r={560} fill="url(#acSol)" opacity={0.5 + Math.sin(t * 2) * 0.05} />
    <g transform="translate(90 470)">
      <rect width={250} height={300} rx={22} fill="#0A1A33" stroke={K.linea} strokeWidth={9} />
      <circle cx={170} cy={86} r={40} fill={K.crema} opacity={0.9} /><circle cx={188} cy={76} r={36} fill="#0A1A33" />
      {[[40, 40], [90, 200], [200, 230], [60, 120], [150, 180]].map(([a, b], i) => <circle key={i} cx={a} cy={b} r={4 + (i % 2) * 2} fill="#fff" opacity={0.4 + 0.4 * Math.sin(t * 3 + i)} />)}
      <line x1={125} y1={0} x2={125} y2={300} stroke={K.linea} strokeWidth={9} /><line x1={0} y1={150} x2={250} y2={150} stroke={K.linea} strokeWidth={9} />
    </g>
    <line x1={620} y1={470} x2={1020} y2={470} stroke="#9AA6AD" strokeWidth={10} strokeLinecap="round" />
    <g transform={`rotate(${Math.sin(t * 1.6) * 5} 700 470)`}>
      <line x1={700} y1={470} x2={700} y2={640} stroke="#C9D2D8" strokeWidth={12} strokeLinecap="round" />
      <path d="M664 640 A36 36 0 0 0 736 640 Z" fill="#C9D2D8" stroke={K.linea} strokeWidth={6} />
    </g>
    <g transform={`rotate(${Math.sin(t * 1.3 + 1) * 6} 820 470)`}>
      <line x1={820} y1={470} x2={820} y2={620} stroke="#7B5234" strokeWidth={12} strokeLinecap="round" />
      <rect x={792} y={610} width={56} height={84} rx={14} fill="#A06C42" stroke={K.linea} strokeWidth={6} />
    </g>
    <g transform={`rotate(${Math.sin(t * 1.9 + 2) * 4} 940 470)`}>
      <line x1={940} y1={470} x2={940} y2={600} stroke="#C9D2D8" strokeWidth={10} strokeLinecap="round" />
      {[-14, 0, 14].map((dx) => <line key={dx} x1={940 + dx} y1={600} x2={940 + dx} y2={660} stroke="#C9D2D8" strokeWidth={7} strokeLinecap="round" />)}
    </g>
  </g>
);

const Encimera: React.FC<{y: number}> = ({y}) => (
  <g>
    <rect x={-800} y={y + 34} width={2680} height={1400} fill="#0C211B" />
    {Array.from({length: 8}, (_, i) => <rect key={i} x={-60 + i * 300} y={y + 70} width={270} height={600} rx={16} fill="none" stroke={K.menta} strokeOpacity={0.08} strokeWidth={5} />)}
    <rect x={-800} y={y} width={2680} height={44} fill="url(#acMadera)" stroke={K.linea} strokeWidth={8} />
    <rect x={-800} y={y + 6} width={2680} height={8} fill="#fff" opacity={0.15} />
  </g>
);

// Sartén de lado, sobre el fuego
const SartenLado: React.FC<{x: number; y: number; t: number; aceite?: number; s?: number}> = ({x, y, t, aceite = 0, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {Array.from({length: 9}, (_, i) => { const h = 34 + Math.sin(t * 20 + i * 1.7) * 10, xx = -120 + i * 30; return <path key={i} d={`M${xx - 12} 70 Q${xx - 8} ${70 - h * 0.5} ${xx} ${70 - h} Q${xx + 8} ${70 - h * 0.5} ${xx + 12} 70 Z`} fill={i % 2 ? '#5FB4FF' : '#A8DAFF'} opacity={0.9} />; })}
    <rect x={-160} y={62} width={320} height={14} rx={7} fill="#2A2F33" stroke={K.linea} strokeWidth={5} />
    <path d="M170 -34 L380 -58 Q398 -60 400 -44 Q402 -30 386 -28 L176 -10 Z" fill="#2B2420" stroke={K.linea} strokeWidth={8} strokeLinejoin="round" />
    <path d="M-176 -40 L176 -40 L152 26 Q146 40 128 40 L-128 40 Q-146 40 -152 26 Z" fill="#3A4147" stroke={K.linea} strokeWidth={9} strokeLinejoin="round" />
    <path d="M-150 -14 L150 -14" stroke="#fff" strokeOpacity={0.18} strokeWidth={8} strokeLinecap="round" />
    <ellipse cx={0} cy={-40} rx={176} ry={24} fill="#15191C" stroke={K.linea} strokeWidth={8} />
    {aceite > 0 ? <ellipse cx={0} cy={-38} rx={150 * Math.min(1, 0.35 + aceite)} ry={15 * Math.min(1, 0.35 + aceite)} fill="url(#acAceite)" /> : null}
    {aceite > 0 ? <ellipse cx={-40 + Math.sin(t * 3) * 20} cy={-42} rx={40} ry={5} fill="#FFF6C8" opacity={0.7} /> : null}
  </g>
);

// Sartén desde arriba, con su corona de llamas y el charco de aceite de radio R
const SartenArriba: React.FC<{t: number; R: number; cx?: number; cy?: number}> = ({t, R, cx = 540, cy = 1000}) => (
  <g>
    {Array.from({length: 22}, (_, i) => {
      const a = (i / 22) * Math.PI * 2 + 0.1, h = 52 + Math.sin(t * 18 + i * 2.1) * 14, w = 0.09;
      const p = (rr: number, aa: number) => `${(cx + Math.cos(aa) * rr).toFixed(1)} ${(cy + Math.sin(aa) * rr).toFixed(1)}`;
      return <path key={i} d={`M${p(392, a - w)} Q${p(405 + h * 0.6, a - w * 0.3)} ${p(400 + h, a)} Q${p(405 + h * 0.6, a + w * 0.3)} ${p(392, a + w)} Z`} fill={i % 2 ? '#5FB4FF' : '#A8DAFF'} opacity={0.9} />;
    })}
    <g transform={`rotate(40 ${cx} ${cy})`}><rect x={cx + 380} y={cy - 36} width={420} height={72} rx={32} fill="#2B2420" stroke={K.linea} strokeWidth={9} /><circle cx={cx + 760} cy={cy} r={14} fill={K.linea} /></g>
    <circle cx={cx} cy={cy} r={406} fill="#3A4147" stroke={K.linea} strokeWidth={10} />
    <circle cx={cx} cy={cy} r={372} fill="url(#acAcero)" stroke="#0E1215" strokeWidth={6} />
    {[300, 220, 140].map((r) => <circle key={r} cx={cx} cy={cy} r={r} fill="none" stroke="#fff" strokeOpacity={0.04} strokeWidth={6} />)}
    <path d={`M${cx - 330} ${cy - 120} A350 350 0 0 1 ${cx - 120} ${cy - 330}`} stroke="#fff" strokeOpacity={0.12} strokeWidth={14} fill="none" strokeLinecap="round" />
    {R > 2 ? <path d={circOnda(cx, cy, R, t)} fill="url(#acCharco)" stroke="#C98A1E" strokeWidth={5} /> : null}
    {R > 40 ? <ellipse cx={cx - R * 0.3} cy={cy - R * 0.38} rx={R * 0.34} ry={R * 0.07} fill="#FFF6C8" opacity={0.55} transform={`rotate(-28 ${cx - R * 0.3} ${cy - R * 0.38})`} /> : null}
  </g>
);

// ── e0 · Calu echa un chorro largo de aceite a la sartén; aparecen cinco huevos ─────────
const EscChorro: React.FC<E> = ({t, d, c, f}) => {
  const tCinco = c('cinco'), tCal = c('calorías');
  const abre = easeOut(prog(t, 0, 0.9)), zf = easeIn(prog(t, d - 0.32, d));
  const z = lerp(1.6, 1.18, abre) * lerp(1, 6, zf);
  const fx = lerp(lerp(680, 560, abre), 575, zf), fy = lerp(lerp(1000, 900, abre), 870, zf);
  const temb = Math.sin(t * 9) * 4;
  const mano: P = {x: 230 + temb * 0.5, y: -700 + Math.sin(t * 7) * 5};
  const rB = 118 + Math.sin(t * 5) * 3, sB = 0.62;
  const H: P = {x: 330 + mano.x, y: 1560 + mano.y};
  const N = boca(H.x, H.y, rB, sB);
  const sup = 1088;
  const sorpresa = t > tCinco;
  return (
    <>
      <DefsAc />
      <Cam z={z} fx={fx} fy={fy}>
        <Pared t={t} />
        <g transform="translate(330 1560)">
          <CaluCuerpo frame={f} manoD={mano} manoI={{x: -170, y: -380}} cabeza={6} mira={{x: 0.9, y: 0.7}} boca={sorpresa ? 'o' : 'sonrisa'} ojos={sorpresa ? 'grandes' : 'abiertos'} cejas={sorpresa ? 0.9 : 0.2}
            enManoD={<Botella x={0} y={0} r={rB} s={sB} nivel={lerp(0.8, 0.55, prog(t, 0, d))} />} />
        </g>
        <Encimera y={1200} />
        <SartenLado x={700} y={1126} t={t} aceite={lerp(0.3, 1, prog(t, 0, d))} />
        <path d={`M${N.x - 11} ${N.y} Q${N.x + 6 + Math.sin(t * 30) * 4} ${(N.y + sup) / 2} ${692 + Math.sin(t * 23) * 3 - 16} ${sup} L${692 + Math.sin(t * 23) * 3 + 16} ${sup} Q${N.x + 20 + Math.sin(t * 27) * 4} ${(N.y + sup) / 2} ${N.x + 11} ${N.y} Z`} fill="url(#acAceite)" stroke="#9A5E08" strokeWidth={3} />
        <path d={`M${N.x - 2} ${N.y + 10} Q${N.x + 8} ${(N.y + sup) / 2} ${690} ${sup - 8}`} stroke="#FFF6C8" strokeWidth={4} fill="none" opacity={0.7} strokeDasharray="20 26" strokeDashoffset={-t * 300} />
        {Array.from({length: 12}, (_, i) => { const q = (t * 1.8 + rnd(i, 2)) % 1; return <circle key={i} cx={700 + (rnd(i) - 0.5) * 280 + Math.sin(i) * q * 30} cy={sup - 10 - q * 80 * (0.5 + rnd(i, 3))} r={3 + rnd(i, 4) * 4} fill={i % 3 ? '#fff' : '#FFE58A'} opacity={1 - q} />; })}
        {Array.from({length: 6}, (_, i) => { const q = (t * 2.4 + i / 6) % 1, a = -Math.PI / 2 + (i - 2.5) * 0.45; return <circle key={i} cx={692 + Math.cos(a) * q * 70} cy={sup + Math.sin(a) * q * 60 + q * q * 50} r={6 * (1 - q) + 2} fill="#F2B62E" />; })}
        {t > tCal - 0.1 && t < tCinco ? <g transform={`translate(860 760) scale(${back(prog(t, tCal - 0.1, tCal + 0.15))})`}><rect x={-110} y={-40} width={220} height={80} rx={40} fill={K.coral} stroke={K.linea} strokeWidth={7} /><Txt x={0} y={15} s={42}>kcal ?</Txt></g> : null}
      </Cam>
      {Array.from({length: 5}, (_, i) => {
        const q = prog(t, tCinco - 0.05 + i * 0.09, tCinco + 0.2 + i * 0.09);
        return q > 0 ? <Huevo key={i} x={620 + (i % 3) * 120 + (i > 2 ? 60 : 0)} y={(i > 2 ? 640 : 520) - golpe(t, tCinco + 0.2 + i * 0.09, 0.25) * 20} s={back(q) * 0.85 * (1 - zf)} r={Math.sin(t * 4 + i) * 6} /> : null;
      })}
      <Chip x={740} y={780} texto="= 5 HUEVOS" k={prog(t, tCinco + 0.45, tCinco + 0.65) * (1 - zf)} color={K.ambar} s={1.15} />
      <Vineta />
    </>
  );
};

// ── e1 · Dentro de la botella: sube el «glug» de aire y la cámara baja con el aceite hasta el cuello ──
const VIDRIO = 'M140 -700 L140 1250 C140 1450 430 1500 440 1700 L440 2150 L640 2150 L640 1700 C650 1500 940 1450 940 1250 L940 -700 Z';
const EscBotella: React.FC<E> = ({t, d, c}) => {
  const tAc = c('aceite'), tBot = c('botella'), tPla = c('plato');
  const baja = ease(prog(t, tBot - 0.4, tPla + 0.2));
  const fy = lerp(820, 1750, baja) + easeIn(prog(t, d - 0.45, d)) * 700;
  const z = lerp(1.35, 1.0, easeOut(prog(t, 0, 0.45)));
  const sup = 640 + Math.sin(t * 2.2) * 14;
  const glugs = [0.05, 0.6, 1.15, 1.7, 2.25, 2.8, 3.35];
  const superficie = `M100 ${sup} ` + Array.from({length: 20}, (_, i) => `L${100 + i * 46} ${sup + Math.sin(t * 4 + i * 0.7) * 10 + (i - 10) * Math.sin(t * 1.4) * 2}`).join(' ') + ' L1000 2300 L100 2300 Z';
  return (
    <>
      <DefsAc />
      <rect width={1080} height={1920} fill="#04110A" />
      <Cam z={z} fx={540} fy={fy}>
        <rect x={-600} y={-1000} width={2280} height={4200} fill="#0A1C12" />
        <clipPath id="acClipVid"><path d={VIDRIO} /></clipPath>
        <g clipPath="url(#acClipVid)">
          <rect x={0} y={-800} width={1080} height={3200} fill="#123A22" />
          {[0, 1, 2].map((i) => <path key={i} d={`M${200 + i * 260} -700 L${320 + i * 260} -700 L${520 + i * 200} 2200 L${420 + i * 200} 2200 Z`} fill="#fff" opacity={0.04 + 0.02 * Math.sin(t * 2 + i)} />)}
          <rect x={150} y={250} width={170} height={600} rx={12} fill={K.crema} opacity={0.22} />
          {[0, 1, 2, 3].map((i) => <rect key={i} x={170} y={300 + i * 120} width={120} height={14} rx={7} fill={K.crema} opacity={0.18} />)}
          <path d={superficie} fill="url(#acAceite)" opacity={0.92} />
          <path d={superficie.split(' L1000')[0]} stroke="#FFF3B8" strokeWidth={8} fill="none" opacity={0.8} />
          {Array.from({length: 16}, (_, i) => { const yy = sup + 80 + ((rnd(i) * 1500 + t * 520) % 1500); return <rect key={i} x={200 + rnd(i, 2) * 680 + (yy > 1300 ? (540 - (200 + rnd(i, 2) * 680)) * prog(yy, 1300, 1700) : 0)} y={yy} width={6} height={70} rx={3} fill="#FFF3B8" opacity={0.35} />; })}
          {glugs.map((g0, i) => {
            const q = prog(t, g0, g0 + 0.85);
            if (q <= 0 || q >= 1) return null;
            const y = lerp(2050, sup + 30, easeIn(q)), r = lerp(70, 105, q) + Math.sin(t * 14 + i) * 9;
            return (
              <g key={i}>
                <ellipse cx={540 + Math.sin(q * 9 + i) * 40} cy={y} rx={r * 1.2} ry={r} fill="#FFFBEA" opacity={0.45} stroke="#fff" strokeWidth={9} />
                <path d={`M${540 + Math.sin(q * 9 + i) * 40 - r * 0.6} ${y - r * 0.3} Q${540 + Math.sin(q * 9 + i) * 40 - r * 0.2} ${y - r * 0.8} ${540 + Math.sin(q * 9 + i) * 40 + r * 0.3} ${y - r * 0.7}`} stroke="#fff" strokeWidth={7} fill="none" strokeLinecap="round" opacity={0.7} />
              </g>
            );
          })}
          {glugs.map((g0, i) => { const p = golpe(t, g0 + 0.85, 0.35); return p > 0 ? <ellipse key={i} cx={540} cy={sup} rx={60 + (1 - p) * 220} ry={14 + (1 - p) * 30} fill="none" stroke="#FFF3B8" strokeWidth={7} opacity={p} /> : null; })}
        </g>
        <path d={VIDRIO} fill="none" stroke="#3F9A5E" strokeWidth={46} opacity={0.35} />
        <path d={VIDRIO} fill="none" stroke={K.linea} strokeWidth={12} strokeLinejoin="round" />
        <path d="M180 -600 L180 1150" stroke="#fff" strokeWidth={14} opacity={0.18} strokeLinecap="round" />
        <rect x={470 + Math.sin(t * 30) * 4} y={2150} width={140} height={800} fill="url(#acAceite)" />
        <rect x={492} y={2150} width={10} height={800} fill="#FFF3B8" opacity={0.6} />
        <ellipse cx={540} cy={2960} rx={420} ry={80} fill="#1A1D20" stroke="#5FB4FF" strokeWidth={10} opacity={0.9} />
      </Cam>
      <Chip x={540} y={500} texto="ACEITE DE OLIVA" k={prog(t, tAc - 0.1, tAc + 0.15) * (1 - prog(t, d - 0.4, d - 0.2))} color={K.ambar} />
      {t > tPla - 0.1 ? [0, 1, 2].map((i) => { const q = ((t - tPla) * 2 + i / 3) % 1; return <path key={i} d="M-50 -20 L0 25 L50 -20" transform={`translate(540 ${1200 + q * 300})`} stroke={K.crema} strokeWidth={14} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={(1 - q) * 0.8} />; }) : null}
      <Vineta />
    </>
  );
};

// ── e2 · Sartén desde arriba: el chorro golpea el centro y el charco se abre brillando ────────
const EscSarten: React.FC<E> = ({t, d, c}) => {
  const tCal = c('caliente'), tExt = c('extiende'), tBri = c('brillando');
  const R = Math.max(lerp(0, 70, easeOut(prog(t, 0.12, 0.6))), lerp(70, 340, easeOut(prog(t, tExt - 0.25, tBri + 0.5))));
  const imp = golpe(t, 0.12, 0.5);
  return (
    <>
      <DefsAc />
      <Cam z={lerp(1.5, 1.0, easeOut(prog(t, 0, 0.5))) * lerp(1, 1.05, prog(t, 0.5, d))} fx={540} fy={1000} rot={lerp(-6, 6, prog(t, 0, d))}>
        <rect x={-800} y={-600} width={2680} height={3200} fill="#15191B" />
        {Array.from({length: 4}, (_, i) => <rect key={i} x={-800} y={560 + i * 300} width={2680} height={18} fill="#2A3034" />)}
        {Array.from({length: 4}, (_, i) => <rect key={i} x={60 + i * 320} y={-600} width={18} height={3200} fill="#2A3034" />)}
        <SartenArriba t={t} R={R} />
        {Array.from({length: 3}, (_, i) => { const q = (t * 0.8 + i / 3) % 1; return R > 60 ? <circle key={i} cx={540} cy={1000} r={40 + q * (R - 40)} fill="none" stroke="#FFF3B8" strokeWidth={6} opacity={(1 - q) * 0.6} /> : null; })}
        <path d={`M${560 + Math.sin(t * 20) * 4} -300 L${600 + Math.sin(t * 20) * 4} -300 L${560} 1000 L${520} 1000 Z`} fill="url(#acAceite)" opacity={0.95} />
        <circle cx={540} cy={1000} r={44 + Math.sin(t * 25) * 5} fill="#FFE98F" stroke="#C98A1E" strokeWidth={6} />
        {imp > 0 ? Array.from({length: 12}, (_, i) => { const a = (i / 12) * Math.PI * 2, q = 1 - imp; return <circle key={i} cx={540 + Math.cos(a) * (50 + q * 260)} cy={1000 + Math.sin(a) * (50 + q * 260)} r={14 * imp + 3} fill="#F2B62E" stroke={K.linea} strokeWidth={3} />; }) : null}
        {Array.from({length: 9}, (_, i) => {
          const q = prog(t, tBri - 0.1 + i * 0.08, tBri + 0.3 + i * 0.08), a = i * 2.4, rr = 80 + rnd(i) * 220;
          const s = q > 0 ? Math.sin(Math.min(1, q) * Math.PI) * 1 + 0.3 * Math.sin(t * 10 + i) : 0;
          return s > 0 && rr < R ? <path key={i} d="M0 -34 L8 -8 L34 0 L8 8 L0 34 L-8 8 L-34 0 L-8 -8 Z" transform={`translate(${540 + Math.cos(a) * rr} ${1000 + Math.sin(a) * rr}) scale(${s})`} fill="#fff" /> : null;
        })}
        {Array.from({length: 7}, (_, i) => <path key={i} d={`M${260 + i * 90} ${1200} q20 -40 0 -80 q-20 -40 0 -80 q20 -40 0 -80`} transform={`translate(0 ${-((t * 60 + i * 30) % 120)})`} stroke="#fff" strokeWidth={6} fill="none" opacity={0.07} strokeLinecap="round" />)}
      </Cam>
      <Chip x={540} y={1490} texto="SARTÉN CALIENTE" k={prog(t, tCal - 0.1, tCal + 0.15)} color={K.coral} tinta="#fff" />
      <Vineta />
    </>
  );
};

// ── e3 · Tres cucharas medidoras se llenan bajo el chorro (1, 2, 3) y se vuelcan en la sartén ──
const EscCucharas: React.FC<E> = ({t, d, c}) => {
  const tU = c('una'), tD = c('dos'), tT = c('tres'), tN = c('notarlo');
  const ts = [tU, tD, tT], xs = [300, 540, 780], ys = [840, 920, 1000];
  const bx = lerp(lerp(lerp(540, 300, ease(prog(t, tU - 0.32, tU - 0.1))), 540, ease(prog(t, tD - 0.24, tD - 0.06))), 780, ease(prog(t, tT - 0.24, tT - 0.06)));
  const bR = 172, bS = 0.7, by = 580;
  const N = boca(bx, by, bR, bS);
  const cual = ts.findIndex((x) => t > x - 0.14 && t < x + 0.16);
  const yFin = t < tU - 0.3 ? 1326 : cual >= 0 ? ys[cual] : -1;
  const n = ts.filter((x) => t >= x + 0.05).length;
  const vuelca = ease(prog(t, tN - 0.15, tN + 0.2));
  const aceite = lerp(0.2, 0.4, prog(t, 0, 0.6)) + 0.6 * prog(t, tN, tN + 0.6);
  return (
    <>
      <DefsAc />
      <Cam z={lerp(1.3, 1.1, easeOut(prog(t, 0, 0.35))) * lerp(1, 1.04, prog(t, 0.35, d))} fx={540} fy={lerp(930, 960, prog(t, 0, d))}>
        <Pared t={t} />
        <Encimera y={1440} />
        <SartenLado x={540} y={1366} t={t} aceite={aceite} />
        {yFin > 0 ? <path d={`M${N.x - 10} ${N.y} L${N.x + 10} ${N.y} L${bx + 14 + Math.sin(t * 30) * 3} ${yFin} L${bx - 14 + Math.sin(t * 30) * 3} ${yFin} Z`} fill="url(#acAceite)" stroke="#9A5E08" strokeWidth={3} /> : null}
        <Botella x={bx} y={by + Math.sin(t * 6) * 4} r={bR} s={bS} nivel={lerp(0.55, 0.3, prog(t, 0, d))} />
        {xs.map((x, i) => {
          const ap = back(prog(t, 0.05 + i * 0.08, 0.35 + i * 0.08));
          const ll = ease(prog(t, ts[i] - 0.12, ts[i] + 0.16));
          const r = -lerp(0, 118, vuelca);
          const pop = golpe(t, ts[i] + 0.16, 0.25);
          return ap > 0 ? <g key={i}>
            <Cuchara x={x} y={ys[i] + pop * 10} s={0.95 * ap * (1 + pop * 0.1)} r={r} lleno={ll * (1 - prog(t, tN, tN + 0.3))} t={t} />
            {pop > 0 ? <circle cx={x} cy={ys[i]} r={70 + (1 - pop) * 70} fill="none" stroke="#FFE58A" strokeWidth={7} opacity={pop} /> : null}
          </g> : null;
        })}
        {vuelca > 0.3 ? xs.map((x, i) => Array.from({length: 4}, (_, j) => { const q = prog(t, tN + 0.05 + j * 0.07 + i * 0.03, tN + 0.45 + j * 0.07 + i * 0.03); return q > 0 && q < 1 ? <path key={`${i}-${j}`} d="M0 -22 C12 -4 14 8 0 20 C-14 8 -12 -4 0 -22 Z" transform={`translate(${lerp(x - 70, 540 + (x - 540) * 0.4, q)} ${lerp(ys[i] - 10, 1320, q * q)})`} fill="url(#acGota)" stroke={K.linea} strokeWidth={4} /> : null; })) : null}
      </Cam>
      {n > 0 ? (
        <g transform={`translate(540 1150) scale(${1 + Math.max(...ts.map((x) => golpe(t, x + 0.05, 0.3))) * 0.25})`}>
          <Txt x={0} y={40} s={170} c={K.ambar}>{n}</Txt>
          <Txt x={0} y={104} s={48} c={K.crema}>{n === 1 ? 'cucharada' : 'cucharadas'}</Txt>
        </g>
      ) : null}
      <Chip x={540} y={1180} texto="A OJO" k={prog(t, 0.05, 0.3) * (1 - prog(t, tU - 0.3, tU - 0.1))} color={K.crema} s={1.3} />
      <Vineta />
    </>
  );
};

// ── e4 · Macro de una cucharada que brilla como un sol; el número sube hasta 120 kcal ─────────
const EscKcal: React.FC<E> = ({t, d, c}) => {
  const tCu = c('cucharada'), tCal = c('calorías');
  const k = ease(prog(t, tCu, tCal + 0.25));
  const n = Math.round(120 * k);
  const fin = golpe(t, tCal + 0.25, 0.4);
  return (
    <>
      <DefsAc />
      <Cam z={lerp(1.25, 1.0, easeOut(prog(t, 0, 0.4))) * lerp(1, 1.06, prog(t, 0.4, d))} fx={540} fy={lerp(1000, 960, prog(t, 0, d))}>
        <rect x={-800} y={-600} width={2680} height={3200} fill="url(#acNoche)" />
        {Array.from({length: 14}, (_, i) => <circle key={i} cx={rnd(i) * 1080 + Math.sin(t * 0.8 + i) * 30} cy={500 + rnd(i, 2) * 1100 + Math.cos(t * 0.6 + i) * 20} r={30 + rnd(i, 3) * 70} fill={i % 2 ? '#FFB84D' : '#FFE08A'} opacity={0.06 + rnd(i, 4) * 0.06} />)}
        <circle cx={470} cy={1080} r={460 + k * 120 + fin * 60} fill="url(#acSol)" opacity={0.6 + k * 0.4} />
        <g transform={`rotate(${t * 20} 470 1080)`}>
          {Array.from({length: 16}, (_, i) => { const a = (i / 16) * Math.PI * 2; return <line key={i} x1={470 + Math.cos(a) * 300} y1={1080 + Math.sin(a) * 300} x2={470 + Math.cos(a) * (360 + k * 120)} y2={1080 + Math.sin(a) * (360 + k * 120)} stroke={K.ambar} strokeWidth={14} strokeLinecap="round" opacity={0.15 + k * 0.35} />; })}
        </g>
        <Cuchara x={470} y={1080} s={3.0} r={-5 + Math.sin(t * 2) * 2} lleno={1} t={t} />
        {[0, 1, 2].map((i) => <path key={i} d={`M${300 + i * 40} ${1078 + i * 8} q60 ${-10 + Math.sin(t * 5 + i) * 6} 120 0 t120 0`} stroke="#FFF6C8" strokeWidth={6} fill="none" opacity={0.45} strokeLinecap="round" />)}
        {[0, 1].map((i) => { const q = (t * 0.9 + i * 0.5) % 1; return <path key={i} d="M0 -26 C14 -6 18 8 0 26 C-18 8 -14 -6 0 -26 Z" transform={`translate(${452} ${1262 + q * 300}) scale(${1.4 - q * 0.4})`} fill="url(#acGota)" stroke={K.linea} strokeWidth={4} opacity={1 - q * 0.8} />; })}
      </Cam>
      <g transform={`translate(540 760) scale(${1 + fin * 0.18})`}>
        {t > tCu - 0.05 ? <><Txt x={0} y={0} s={230} c={K.ambar}>{n}</Txt><Txt x={0} y={78} s={64} c={K.crema}>kcal</Txt></> : null}
      </g>
      <Chip x={540} y={500} texto="1 CUCHARADA" k={prog(t, tCu - 0.1, tCu + 0.15)} color={K.crema} />
      <Fuente x={830} y={930} texto="USDA" k={prog(t, tCal, tCal + 0.25)} />
      <Vineta />
    </>
  );
};

// ── e5 · Balanza: tres cucharadas en un platillo, cinco huevos en el otro; queda casi nivelada ──
const EscBalanza: React.FC<E> = ({t, d, c}) => {
  const tTres = c('Tres'), tCasi = c('casi'), tHue = c('huevos');
  const te = (i: number) => lerp(tCasi - 0.45, tHue - 0.15, i / 4);
  const m = [0, 1, 2, 3, 4].filter((i) => t >= te(i) + 0.3).length;
  const golpes = Math.max(golpe(t, tTres + 0.3, 0.5), ...[0, 1, 2, 3, 4].map((i) => golpe(t, te(i) + 0.3, 0.45)));
  const aDeg = -15 * ease(prog(t, tTres + 0.1, tTres + 0.45)) + [0, 1, 2, 3, 4].reduce((s, i) => s + 2.7 * ease(prog(t, te(i) + 0.3, te(i) + 0.55)), 0) + Math.sin(t * 16) * 2 * golpes;
  const a = (aDeg * Math.PI) / 180, PV: P = {x: 540, y: 640};
  const EL: P = {x: PV.x - 300 * Math.cos(a), y: PV.y - 300 * Math.sin(a)}, ER: P = {x: PV.x + 300 * Math.cos(a), y: PV.y + 300 * Math.sin(a)};
  const PL: P = {x: EL.x, y: EL.y + 330}, PR: P = {x: ER.x, y: ER.y + 330};
  const nido: P[] = [{x: -70, y: -40}, {x: 0, y: -44}, {x: 70, y: -40}, {x: -35, y: -116}, {x: 35, y: -116}];
  const Platillo: React.FC<{E: P; Pp: P}> = ({E: e, Pp}) => (
    <g>
      <line x1={e.x} y1={e.y} x2={Pp.x - 140} y2={Pp.y} stroke="#C9A44A" strokeWidth={6} /><line x1={e.x} y1={e.y} x2={Pp.x + 140} y2={Pp.y} stroke="#C9A44A" strokeWidth={6} />
      <path d={`M${Pp.x - 160} ${Pp.y} Q${Pp.x} ${Pp.y + 80} ${Pp.x + 160} ${Pp.y} Z`} fill="#E3B54A" stroke={K.linea} strokeWidth={8} strokeLinejoin="round" />
      <ellipse cx={Pp.x} cy={Pp.y} rx={160} ry={16} fill="#F7D57A" stroke={K.linea} strokeWidth={6} />
    </g>
  );
  return (
    <>
      <DefsAc />
      <Cam z={lerp(1.15, 1.0, easeOut(prog(t, 0, 0.35))) * lerp(1, 1.04, prog(t, 0.35, d))} fx={540 + Math.sin(t * 60) * 6 * golpes} fy={980}>
        <rect x={-800} y={-600} width={2680} height={3200} fill="#0B1A16" />
        <path d="M380 -200 L700 -200 L1060 1480 L20 1480 Z" fill="#FFE8A8" opacity={0.07} />
        <circle cx={540} cy={1000} r={600} fill="url(#acSol)" opacity={0.35} />
        <Encimera y={1480} />
        <path d="M430 1480 L650 1480 L600 1420 L480 1420 Z" fill="#C9A44A" stroke={K.linea} strokeWidth={8} strokeLinejoin="round" />
        <rect x={522} y={660} width={36} height={770} rx={14} fill="#D9B456" stroke={K.linea} strokeWidth={8} />
        <Platillo E={EL} Pp={PL} />
        <Platillo E={ER} Pp={PR} />
        <g transform={`rotate(${aDeg} ${PV.x} ${PV.y})`}>
          <rect x={220} y={624} width={640} height={32} rx={16} fill="#E3B54A" stroke={K.linea} strokeWidth={8} />
          <circle cx={240} cy={640} r={14} fill={K.linea} /><circle cx={840} cy={640} r={14} fill={K.linea} />
        </g>
        <path d={`M540 610 L520 560 L560 560 Z`} fill={K.coral} stroke={K.linea} strokeWidth={6} transform={`rotate(${aDeg * 2} 540 640)`} />
        <circle cx={540} cy={640} r={26} fill="#F7D57A" stroke={K.linea} strokeWidth={8} />
        {[0, 1, 2].map((i) => { const q = prog(t, tTres - 0.15 + i * 0.1, tTres + 0.25 + i * 0.1); return q > 0 ? <Cuchara key={i} x={PL.x - 80 + i * 20} y={lerp(PL.y - 400, PL.y - 24 - i * 34, easeIn(q))} s={0.62 * Math.min(1, q * 3)} r={-6 + i * 5} lleno={1} t={t} /> : null; })}
        {[0, 1, 2, 3, 4].map((i) => { const q = prog(t, te(i), te(i) + 0.3); return q > 0 ? <Huevo key={i} x={PR.x + nido[i].x * 1.08} y={lerp(PR.y - 440, PR.y + nido[i].y * 1.08, easeIn(q))} s={0.72 * Math.min(1, q * 3)} r={(1 - q) * 120 + i * 9} /> : null; })}
      </Cam>
      <Chip x={240} y={1320} texto="3 CDAS" k={prog(t, tTres + 0.2, tTres + 0.45)} color={K.ambar} />
      {m > 0 ? <g transform={`translate(800 1340) scale(${1 + Math.max(...[0, 1, 2, 3, 4].map((i) => golpe(t, te(i) + 0.3, 0.3))) * 0.2})`}><Txt x={0} y={0} s={96} c={K.crema}>{m}</Txt><Txt x={0} y={50} s={38} c={K.crema}>{m === 1 ? 'huevo' : 'huevos'}</Txt></g> : null}
      <Chip x={540} y={500} texto="≈ 360 KCAL" k={prog(t, tHue + 0.1, tHue + 0.3)} color={K.ambar} s={1.2} />
      <Fuente x={540} y={1528} texto="USDA" k={prog(t, tHue + 0.15, tHue + 0.35)} />
      <Vineta />
    </>
  );
};

// ── e6 · Caen los dados de berenjena: el charco se encoge hasta desaparecer y se doran ───────
const DADOS = Array.from({length: 15}, (_, i) => { const a = i * 2.4, r = 60 + Math.sqrt(i / 15) * 230; return {x: 540 + Math.cos(a) * r, y: 1000 + Math.sin(a) * r, r: rnd(i, 7) * 80 - 40}; });
const EscBerenjena: React.FC<E> = ({t, d, c}) => {
  const tBer = c('berenjena'), tSeg = c('segundos'), tSeca = c('seca');
  const R = lerp(340, 0, ease(prog(t, tSeg - 0.2, tSeca + 0.15)));
  const dor = ease(prog(t, tSeg - 0.1, tSeca + 0.4));
  const zf = easeIn(prog(t, d - 0.3, d));
  const D0 = DADOS[0];
  return (
    <>
      <DefsAc />
      <Cam z={lerp(1.0, 1.2, easeOut(prog(t, 0, 0.6))) * lerp(1, 7, zf)} fx={lerp(540, D0.x, zf)} fy={lerp(1000, D0.y, zf)} rot={lerp(-10, -4, prog(t, 0, d))}>
        <rect x={-800} y={-600} width={2680} height={3200} fill="#15191B" />
        {Array.from({length: 4}, (_, i) => <rect key={i} x={-800} y={560 + i * 300} width={2680} height={18} fill="#2A3034" />)}
        <SartenArriba t={t} R={R} />
        {DADOS.map((p, i) => {
          const t0 = tBer - 0.15 + i * 0.05, q = prog(t, t0, t0 + 0.3);
          if (q <= 0) return null;
          const bote = golpe(t, t0 + 0.3, 0.25);
          return <g key={i}>
            {R > Math.hypot(p.x - 540, p.y - 1000) ? [0, 1, 2].map((j) => { const qq = (t * 3 + j / 3 + rnd(i)) % 1; return <circle key={j} cx={p.x + Math.cos(j * 2.1 + i) * 52} cy={p.y + Math.sin(j * 2.1 + i) * 52} r={4 + qq * 8} fill="none" stroke="#FFF3B8" strokeWidth={3} opacity={1 - qq} />; }) : null}
            <Dado x={p.x} y={p.y} s={lerp(2.6, 1, easeIn(q)) * (1 + bote * 0.12)} r={p.r + (1 - q) * 90} dorado={dor} />
          </g>;
        })}
        {Array.from({length: 6}, (_, i) => { const q = (t * 0.5 + i / 6) % 1; return <path key={i} d="M0 0 c30 -20 -10 -50 20 -80 c30 -30 -10 -60 20 -90" transform={`translate(${300 + i * 90 + q * 60} ${1100 - q * 300}) scale(${1 + q})`} stroke="#fff" strokeWidth={14} fill="none" opacity={0.12 * (1 - q) * prog(t, tBer, tBer + 0.4)} strokeLinecap="round" />; })}
      </Cam>
      <Chip x={540} y={500} texto="BERENJENA" k={prog(t, tBer - 0.1, tBer + 0.15) * (1 - prog(t, tSeg - 0.2, tSeg))} color={K.crema} />
      <Chip x={540} y={500} texto="SARTÉN SECA" k={prog(t, tSeca - 0.15, tSeca + 0.1) * (1 - prog(zf, 0, 0.15))} color={K.coral} tinta="#fff" s={1.2} />
      <Vineta />
    </>
  );
};

// ── e7 · Microscopio dentro de un dado: celdas con aire que el aceite va llenando de fuera adentro ──
const CELDAS = (() => {
  const out: {x: number; y: number; d: number; path: string}[] = [];
  for (let r = -6; r <= 6; r++) for (let q = -6; q <= 6; q++) {
    const x = 540 + q * 124 + (r % 2 ? 62 : 0), y = 980 + r * 108, dd = Math.hypot(x - 540, y - 980);
    if (dd > 480) continue;
    const i = out.length;
    const path = Array.from({length: 6}, (_, k) => { const a = (k / 6) * Math.PI * 2 + Math.PI / 6, rr = 66 + rnd(i * 6 + k, 3) * 10; return `${k ? 'L' : 'M'}${(x + Math.cos(a) * rr).toFixed(1)} ${(y + Math.sin(a) * rr).toFixed(1)}`; }).join(' ') + ' Z';
    out.push({x, y, d: dd, path});
  }
  return out;
})();
const EscLupa: React.FC<E> = ({t, d, c}) => {
  const tHue = c('huecos'), tAire = c('aire'), tAc = c('aceite'), tLle = c('llenando');
  const fin = Math.max(tLle + 0.6, d - 0.3);
  const llena = (dd: number) => ease(prog(t, lerp(tAc - 0.15, fin - 0.45, 1 - dd / 480), lerp(tAc - 0.15, fin - 0.45, 1 - dd / 480) + 0.4));
  const late = golpe(t, tAire, 0.4) + golpe(t, tHue, 0.4) * 0.6;
  return (
    <>
      <DefsAc />
      <rect width={1080} height={1920} fill="#06120E" />
      <Cam z={lerp(1.9, 1.0, easeOut(prog(t, 0, 0.55)))} fx={540} fy={980} rot={t * 2}>
        <clipPath id="acClipLente"><circle cx={540} cy={980} r={440} /></clipPath>
        <g clipPath="url(#acClipLente)">
          <rect x={80} y={520} width={920} height={920} fill="#D8C48E" />
          {CELDAS.map((cc, i) => {
            const f = llena(cc.d), bx = cc.x + Math.sin(t * 2 + i) * 4, by = cc.y + Math.cos(t * 2.3 + i) * 4;
            const hueco = back(prog(t, tHue - 0.35 + rnd(i, 9) * 0.6, tHue - 0.05 + rnd(i, 9) * 0.6));
            return <g key={i}>
              <path d={cc.path} fill="url(#acCelda)" stroke="#B49A5A" strokeWidth={7} strokeLinejoin="round" />
              {f < 1 && hueco > 0 ? <circle cx={bx} cy={by} r={36 * hueco * (1 - f) * (1 + late * 0.2)} fill="#fff" stroke="#9FC3D2" strokeWidth={5} /> : null}
              {f < 0.9 && hueco > 0 ? <circle cx={bx - 10} cy={by - 12} r={8 * hueco * (1 - f)} fill="#E8F6FB" stroke="#9CB8C4" strokeWidth={2} /> : null}
              {f > 0 ? <path d={circOnda(cc.x, cc.y, 50 * f, t + i, 0.06)} fill="url(#acGota)" opacity={0.95} /> : null}
            </g>;
          })}
          {Array.from({length: 16}, (_, i) => { const a = (i / 16) * Math.PI * 2 + 0.2, q = prog(t, tAc - 0.2 + (i % 4) * 0.12, tAc + 0.5 + (i % 4) * 0.12); return q > 0 && q < 1 ? <circle key={i} cx={540 + Math.cos(a) * lerp(470, 260, q)} cy={980 + Math.sin(a) * lerp(470, 260, q)} r={16} fill="url(#acGota)" stroke={K.linea} strokeWidth={3} /> : null; })}
        </g>
        <circle cx={540} cy={980} r={452} fill="none" stroke="#2C3A36" strokeWidth={44} />
        <circle cx={540} cy={980} r={440} fill="none" stroke={K.linea} strokeWidth={10} />
        <circle cx={540} cy={980} r={476} fill="none" stroke={K.linea} strokeWidth={8} />
        {Array.from({length: 36}, (_, i) => { const a = (i / 36) * Math.PI * 2; return <line key={i} x1={540 + Math.cos(a) * 456} y1={980 + Math.sin(a) * 456} x2={540 + Math.cos(a) * (i % 3 ? 468 : 474)} y2={980 + Math.sin(a) * (i % 3 ? 468 : 474)} stroke={K.menta} strokeWidth={4} opacity={0.5} />; })}
        <path d="M250 700 A400 400 0 0 1 520 580" stroke="#fff" strokeWidth={18} fill="none" opacity={0.25} strokeLinecap="round" />
      </Cam>
      <Chip x={300} y={480} texto="AIRE" k={prog(t, tAire - 0.1, tAire + 0.15)} color="#fff" />
      <Chip x={780} y={480} texto="ACEITE" k={prog(t, tAc - 0.1, tAc + 0.15)} color={K.ambar} />
      <Txt x={540} y={1505} s={40} c={K.menta} o={0.8}>dentro de la berenjena</Txt>
      <Vineta />
    </>
  );
};

// ── e8 · El plato servido parece normal; la lupa revela las gotas de aceite escondidas ───────
const PILA = Array.from({length: 18}, (_, i) => { const a = i * 2.4, r = 20 + Math.sqrt(i / 18) * 190; return {x: 540 + Math.cos(a) * r, y: 1000 + Math.sin(a) * r * 0.95, r: rnd(i, 5) * 90}; });
const EscPlato: React.FC<E> = ({t, d, c}) => {
  const tPla = c('plato'), tVes = c('ves'), tSig = c('sigue');
  const L = lerpP({x: 300, y: 760}, {x: 600, y: 1040}, ease(prog(t, tPla + 0.1, tSig + 0.1)));
  const Lw: P = {x: L.x + Math.sin(t * 3) * 8, y: L.y + Math.cos(t * 2.5) * 6};
  const lat = golpe(t, tSig, 0.5);
  return (
    <>
      <DefsAc />
      <Cam z={lerp(1.2, 1.0, easeOut(prog(t, 0, 0.4))) * lerp(1, 1.05, prog(t, 0.4, d))} fx={540} fy={1000}>
        <rect x={-800} y={-600} width={2680} height={3200} fill="url(#acMesa)" />
        {Array.from({length: 9}, (_, i) => <rect key={i} x={-260 + i * 200} y={-600} width={8} height={3200} fill="#2A160A" opacity={0.6} />)}
        {Array.from({length: 14}, (_, i) => <path key={i} d={`M${-200 + (i % 7) * 200 + 40} ${300 + Math.floor(i / 7) * 700} q40 120 0 240 q-40 120 0 240`} stroke="#9A6A42" strokeWidth={5} fill="none" opacity={0.35} />)}
        <rect x={20} y={1250} width={220} height={300} rx={20} fill="#E6EFE9" stroke={K.linea} strokeWidth={7} transform="rotate(-8 130 1400)" />
        <g transform="translate(920 1000)"><rect x={-14} y={-260} width={28} height={420} rx={14} fill="#C9D2D8" stroke={K.linea} strokeWidth={7} />{[-26, -9, 9, 26].map((x) => <rect key={x} x={x - 5} y={-370} width={10} height={130} rx={5} fill="#C9D2D8" stroke={K.linea} strokeWidth={4} />)}</g>
        <circle cx={548} cy={1014} r={345} fill="#000" opacity={0.3} />
        <circle cx={540} cy={1000} r={340} fill={K.crema} stroke={K.linea} strokeWidth={10} />
        <circle cx={540} cy={1000} r={250} fill="#FBF7EC" stroke="#D9CFB6" strokeWidth={6} />
        {PILA.map((p, i) => <Dado key={i} x={p.x} y={p.y} s={0.95} r={p.r + Math.sin(t * 2 + i) * 2} dorado={0.55} />)}
        {Array.from({length: 10}, (_, i) => <ellipse key={i} cx={420 + rnd(i) * 240} cy={880 + rnd(i, 2) * 240} rx={9} ry={5} fill="#4FA04A" transform={`rotate(${i * 50} ${420 + rnd(i) * 240} ${880 + rnd(i, 2) * 240})`} />)}
        <clipPath id="acClipLupa"><circle cx={Lw.x} cy={Lw.y} r={160} /></clipPath>
        <g clipPath="url(#acClipLupa)">
          <rect x={0} y={0} width={1080} height={1920} fill="#3B2410" opacity={0.35} />
          {PILA.map((p, i) => [0, 1, 2].map((j) => { const x = p.x + Math.cos(j * 2.2 + i) * 22, y = p.y + Math.sin(j * 2.2 + i) * 22, s = 1 + 0.25 * Math.sin(t * 6 + i + j) + lat * 0.5; return <g key={`${i}-${j}`} transform={`translate(${x} ${y}) scale(${s})`}><circle r={20} fill="#FFD34D" opacity={0.35} /><circle r={11} fill="url(#acGota)" stroke="#8A5206" strokeWidth={3} /><circle cx={-3} cy={-4} r={3} fill="#fff" /></g>; }))}
        </g>
        <g transform={`rotate(40 ${Lw.x} ${Lw.y})`}><rect x={Lw.x + 172} y={Lw.y - 26} width={280} height={52} rx={26} fill="#7B5234" stroke={K.linea} strokeWidth={8} /></g>
        <circle cx={Lw.x} cy={Lw.y} r={168} fill="none" stroke="#C9D2D8" strokeWidth={22} />
        <circle cx={Lw.x} cy={Lw.y} r={180} fill="none" stroke={K.linea} strokeWidth={7} /><circle cx={Lw.x} cy={Lw.y} r={156} fill="none" stroke={K.linea} strokeWidth={6} />
        <path d={`M${Lw.x - 110} ${Lw.y - 60} A130 130 0 0 1 ${Lw.x - 40} ${Lw.y - 120}`} stroke="#fff" strokeWidth={12} fill="none" opacity={0.5} strokeLinecap="round" />
        {lat > 0 ? <circle cx={Lw.x} cy={Lw.y} r={180 + (1 - lat) * 200} fill="none" stroke={K.ambar} strokeWidth={10} opacity={lat} /> : null}
      </Cam>
      <Chip x={540} y={500} texto="NO SE VE" k={prog(t, tVes - 0.1, tVes + 0.15) * (1 - prog(t, tSig - 0.15, tSig))} color={K.crema} />
      <Chip x={540} y={500} texto="PERO SIGUE AHÍ" k={prog(t, tSig - 0.05, tSig + 0.2)} color={K.ambar} />
      <Chip x={260} y={640} texto="3 CDAS" k={prog(t, tSig + 0.1, tSig + 0.35)} color={K.coral} tinta="#fff" />
      <Vineta />
    </>
  );
};

// ── e9 · Calu en la mesa duda: piensa en el chorro «a ojo» y la ficha del aceite no se decide ──
const EscDuda: React.FC<E> = ({t, d, c, f}) => {
  const tCoc = c('cocinas'), tOjo = c('ojo'), tNun = c('nunca'), tCu = c('cuánto');
  const rasca = Math.sin(t * 14) * 14;
  const sabe = t > tCu;
  const flick = Math.floor(t * 14);
  const kcalAzar = 90 + Math.floor(rnd(flick, 11) * 420);
  const nube = back(prog(t, tCoc - 0.2, tCoc + 0.15));
  return (
    <>
      <DefsAc />
      <Cam z={lerp(1.2, 1.0, easeOut(prog(t, 0, 0.4))) * lerp(1, 1.05, prog(t, 0.4, d))} fx={540} fy={980}>
        <Pared t={t} />
        <g transform="translate(540 1700)">
          <CaluCuerpo frame={f} manoD={{x: 180, y: -470 + Math.sin(t * 3) * 6}} manoI={{x: -150, y: -880 + rasca}} cabeza={-6 + Math.sin(t * 2) * 2} boca={sabe ? 'o' : 'seria'} ojos={sabe ? 'grandes' : 'abiertos'} cejas={sabe ? 0.9 : -0.6} mira={{x: 0.8, y: -0.5}}
            enManoD={<g transform="rotate(-20)"><rect x={-6} y={-150} width={12} height={150} rx={6} fill="#C9D2D8" stroke={K.linea} strokeWidth={4} />{[-12, 0, 12].map((x) => <rect key={x} x={x - 3} y={-200} width={6} height={56} rx={3} fill="#C9D2D8" stroke={K.linea} strokeWidth={3} />)}</g>} />
        </g>
        <rect x={-800} y={1250} width={2680} height={1200} fill="url(#acMesa)" />
        <rect x={-800} y={1250} width={2680} height={22} fill="#C08A58" />
        <ellipse cx={560} cy={1290} rx={250} ry={56} fill={K.crema} stroke={K.linea} strokeWidth={8} />
        <ellipse cx={560} cy={1284} rx={170} ry={32} fill="#FBF7EC" stroke="#D9CFB6" strokeWidth={4} />
        {Array.from({length: 7}, (_, i) => <Dado key={i} x={470 + i * 30} y={1268 - (i % 2) * 14} s={0.5} r={i * 23} dorado={0.55} />)}
        {nube > 0 ? (
          <g transform={`translate(210 640) scale(${nube})`}>
            <circle cx={150} cy={170} r={18} fill={K.crema} stroke={K.linea} strokeWidth={5} /><circle cx={190} cy={210} r={11} fill={K.crema} stroke={K.linea} strokeWidth={4} />
            <ellipse rx={170} ry={130} fill={K.crema} stroke={K.linea} strokeWidth={8} />
            <Botella x={-30} y={-10 + Math.sin(t * 9) * 6} r={140 + Math.sin(t * 7) * 8} s={0.36} nivel={0.6} />
            {t > tOjo ? <path d={`M${44} ${30} Q${60 + Math.sin(t * 20) * 4} 70 ${50} 110`} stroke="#F2B62E" strokeWidth={14} fill="none" strokeLinecap="round" /> : null}
            <Txt x={30} y={-82} s={38} c={K.linea}>A OJO</Txt>
          </g>
        ) : null}
        {t > tNun - 0.3 ? (
          <g transform={`translate(820 650) scale(${back(prog(t, tNun - 0.3, tNun)) * (1 + golpe(t, tCu, 0.35) * 0.12)}) rotate(${Math.sin(t * 5) * 3})`}>
            <rect x={-150} y={-110} width={300} height={220} rx={30} fill={K.crema} stroke={K.linea} strokeWidth={9} />
            <path d="M-120 -56 L120 -56" stroke="#D9CFB6" strokeWidth={4} />
            <Txt x={0} y={-68} s={38} c={K.linea}>ACEITE</Txt>
            {sabe ? <Txt x={0} y={74} s={110} c={K.coral}>¿?</Txt> : <><Txt x={0} y={40} s={74} c="#6B7C72">{kcalAzar}</Txt><Txt x={0} y={88} s={30} c="#6B7C72">kcal</Txt></>}
          </g>
        ) : null}
        {sabe ? [0, 1, 2].map((i) => { const q = ((t - tCu) * 0.9 + i / 3) % 1; return <g key={i} transform={`translate(${430 + i * 110} ${800 - q * 160}) rotate(${(i - 1) * 18}) scale(${0.6 + q * 0.5})`} opacity={1 - q}><Txt x={0} y={0} s={90} c={K.ambar}>?</Txt></g>; }) : null}
      </Cam>
      <Vineta />
    </>
  );
};

// ── e10 · Caluru en el móvil: la receta con cantidades; la línea del aceite se ilumina y la cuchara vierte justo una ──
const ICONO: React.FC<{i: number}> = ({i}) => (
  i === 0 ? <g><ellipse cx={0} cy={4} rx={16} ry={24} fill={BER.piel} stroke={K.linea} strokeWidth={4} transform="rotate(30)" /><path d="M8 -22 L18 -30" stroke="#4E7A2E" strokeWidth={8} strokeLinecap="round" /></g>
    : i === 1 ? <path d="M0 -26 C14 -6 18 8 0 24 C-18 8 -14 -6 0 -26 Z" fill="url(#acGota)" stroke={K.linea} strokeWidth={4} />
    : i === 2 ? <g><path d="M0 -24 C18 -10 22 14 0 22 C-22 14 -18 -10 0 -24 Z" fill="#FBF7EC" stroke={K.linea} strokeWidth={4} /><path d="M0 -20 L0 18" stroke="#D9CFB6" strokeWidth={3} /></g>
    : <g><rect x={-14} y={-14} width={28} height={36} rx={8} fill="#fff" stroke={K.linea} strokeWidth={4} /><rect x={-14} y={-26} width={28} height={14} rx={5} fill="#C9D2D8" stroke={K.linea} strokeWidth={4} /></g>
);
const Brote: React.FC<{x: number; y: number; s?: number; col?: string}> = ({x, y, s = 1, col = K.crema}) => (
  <path transform={`translate(${x} ${y}) scale(${s})`} d="M0 26 L0 -8 M0 -8 C0 -40 -32 -44 -38 -40 C-36 -14 -16 -4 0 -8 M0 -18 C2 -46 30 -52 38 -48 C36 -24 18 -12 0 -18" stroke={col} strokeWidth={9} fill="none" strokeLinecap="round" strokeLinejoin="round" />
);
const EscReceta: React.FC<E> = ({t, d, c}) => {
  const tCal = c('Caluru'), tRec = c('receta'), tCan = c('cantidades'), tExa = c('exactas'), tTam = c('también'), tAc0 = c('aceite');
  const tAc = Math.min(tAc0, tTam + 0.2);
  const entra = easeOut(prog(t, tCal - 0.15, tCal + 0.35));
  const FILAS = [['Berenjena', '1 grande'], ['Aceite de oliva', '1 cda'], ['Ajo', '1 diente'], ['Sal', '1 pizca']];
  const luz = prog(t, tTam - 0.15, tTam + 0.1);
  const vierte = ease(prog(t, tAc - 0.15, tAc + 0.15));
  const ll = ease(prog(t, tExa - 0.3, tExa + 0.1));
  return (
    <>
      <DefsAc />
      <Cam z={lerp(1.12, 1.0, easeOut(prog(t, 0, 0.4))) * lerp(1, 1.04, prog(t, 0.4, d))} fx={540} fy={980}>
        <Pared t={t} />
        <Encimera y={1460} />
        <SartenLado x={830} y={1401} t={t} aceite={0.3 + 0.7 * prog(t, tAc + 0.2, tAc + 0.5)} s={0.8} />
        <g transform={`translate(0 ${(1 - entra) * 1100}) rotate(${(1 - entra) * -8} 340 960)`}>
          <rect x={60} y={430} width={560} height={1070} rx={70} fill={K.linea} />
          <rect x={80} y={450} width={520} height={1030} rx={54} fill={K.crema} />
          <rect x={80} y={450} width={520} height={170} rx={54} fill={K.camiseta} /><rect x={80} y={560} width={520} height={60} fill={K.camiseta} />
          <Brote x={130} y={512} s={0.8} />
          <Txt x={170} y={520} s={30} c={K.crema} a="start">Caluru · receta</Txt>
          <Txt x={104} y={592} s={42} c="#fff" a="start">Berenjena salteada</Txt>
          <g transform={`translate(340 720) rotate(${t * 10})`}>
            <circle r={88} fill="#fff" stroke={K.linea} strokeWidth={6} /><circle r={64} fill="#FBF7EC" stroke="#D9CFB6" strokeWidth={4} />
            {[0, 1, 2, 3, 4].map((i) => <Dado key={i} x={Math.cos(i * 1.3) * 34} y={Math.sin(i * 1.3) * 34} s={0.34} r={i * 30} dorado={0.5} />)}
          </g>
          <Txt x={104} y={856} s={26} c="#6B7C72" a="start" ls={2}>INGREDIENTES</Txt>
          {FILAS.map((fi, i) => {
            const q = easeOut(prog(t, tRec - 0.1 + i * 0.12, tRec + 0.25 + i * 0.12));
            if (q <= 0) return null;
            const qq = back(prog(t, tCan - 0.05 + i * 0.1, tCan + 0.2 + i * 0.1));
            const esAc = i === 1, brillo = esAc ? luz : 0;
            return (
              <g key={i} transform={`translate(${(1 - q) * 600} ${880 + i * 118}) ${esAc ? `scale(${1 + brillo * 0.04 + golpe(t, tAc, 0.3) * 0.04})` : ''}`}>
                <rect x={96} y={0} width={488} height={100} rx={26} fill={esAc ? (brillo > 0 ? '#FFE7A6' : '#fff') : '#fff'} stroke={esAc && brillo > 0 ? K.ambar : K.linea} strokeWidth={esAc && brillo > 0 ? 9 : 5} />
                <g transform="translate(142 50)"><ICONO i={i} /></g>
                <Txt x={178} y={60} s={28} c={K.linea} a="start">{fi[0]}</Txt>
                {qq > 0 ? <g transform={`translate(508 50) scale(${qq})`}><rect x={-64} y={-25} width={128} height={50} rx={25} fill={esAc ? K.ambar : '#E6EFE9'} stroke={K.linea} strokeWidth={4} /><Txt x={0} y={9} s={24} c={K.linea}>{fi[1]}</Txt></g> : null}
              </g>
            );
          })}
          <rect x={110} y={1380} width={460} height={70} rx={35} fill={K.camiseta} /><Txt x={340} y={1426} s={30} c="#fff">Agregar al diario</Txt>
          <circle cx={340} cy={470} r={6} fill="#1A1D20" />
        </g>
        {luz > 0 ? <path d="M600 1040 C700 1040 720 1100 760 1130" stroke={K.ambar} strokeWidth={8} fill="none" strokeDasharray="16 14" strokeDashoffset={-t * 80} opacity={luz} /> : null}
        {t > tExa - 0.4 ? <Cuchara x={830} y={1160} s={1.0 * back(prog(t, tExa - 0.4, tExa - 0.15))} r={-lerp(0, 100, vierte)} lleno={ll * (1 - prog(t, tAc, tAc + 0.25))} t={t} /> : null}
        {vierte > 0.3 ? [0, 1, 2].map((j) => { const q = prog(t, tAc + j * 0.07, tAc + 0.25 + j * 0.07); return q > 0 && q < 1 ? <path key={j} d="M0 -18 C10 -4 12 6 0 16 C-12 6 -10 -4 0 -18 Z" transform={`translate(${800} ${lerp(1170, 1360, q * q)}) scale(1.3)`} fill="url(#acGota)" stroke={K.linea} strokeWidth={3} /> : null; }) : null}
      </Cam>
      <Chip x={820} y={940} texto="1 CDA ✓" k={prog(t, tAc + 0.3, tAc + 0.5)} color={K.menta} s={1.15} />
      <Vineta />
    </>
  );
};

// ── e11 · CTA: se teclea «APP» en un comentario (A, P, P) y baja la notificación de Caluru; Calu celebra ──
const TECLAS = ['QWERTYUIOP', 'ASDFGHJKL', 'ZXCVBNM'];
const EscCTA: React.FC<E> = ({t, d, c, f}) => {
  const tIph = c('iPhone'), tCom = c('comenta'), tApp = c('APP'), tEnv = c('envío');
  const tL = [tApp, tApp + 0.1, tApp + 0.2];
  const letras = tL.filter((x) => t >= x).length;
  const env = prog(t, tEnv - 0.05, tEnv + 0.25);
  const pulsa = (letra: string) => { const idx = 'APP'.split('').map((l, i) => (l === letra ? i : -1)).filter((i) => i >= 0); return idx.reduce((m, i) => Math.max(m, golpe(t, tL[i], 0.2)), 0); };
  const enviado = t > tEnv - 0.15;
  const fiesta = enviado ? golpe(t, tEnv + 0.2, 0.5) : 0;
  return (
    <>
      <DefsAc />
      <Cam z={lerp(1.15, 1.0, easeOut(prog(t, 0, 0.35))) * lerp(1, 1.04, prog(t, 0.35, d))} fx={540} fy={970}>
        <Pared t={t} />
        {enviado ? Array.from({length: 24}, (_, i) => { const q = ((t - tEnv) * 0.6 + rnd(i)) % 1; return i % 2 ? <ellipse key={i} cx={rnd(i, 2) * 1080} cy={430 + q * 1200} rx={16} ry={11} fill="#7FA34A" stroke={K.linea} strokeWidth={3} transform={`rotate(${t * 200 + i * 40} ${rnd(i, 2) * 1080} ${430 + q * 1200})`} opacity={1 - q} /> : <path key={i} d="M0 -14 C8 -3 10 4 0 12 C-10 4 -8 -3 0 -14 Z" transform={`translate(${rnd(i, 2) * 1080} ${430 + q * 1200})`} fill="#F2B62E" opacity={1 - q} />; }) : null}
        <g transform={`translate(540 965) scale(${lerp(0.9, 1, back(prog(t, tIph - 0.15, tIph + 0.2)))}) translate(-540 -965)`}>
          <rect x={250} y={430} width={580} height={1070} rx={70} fill={K.linea} />
          <rect x={270} y={450} width={540} height={1030} rx={54} fill="#FBF9F3" />
          <Txt x={540} y={520} s={34} c={K.linea}>Comentarios</Txt>
          <line x1={290} x2={790} y1={548} y2={548} stroke="#E2DDCE" strokeWidth={4} />
          {[0, 1].map((i) => <g key={i} transform={`translate(0 ${590 + i * 100})`}><circle cx={320} cy={20} r={26} fill={i ? '#E7B8A0' : '#A9BFA4'} /><rect x={364} y={0} width={180 + i * 60} height={16} rx={8} fill="#D8D2C2" /><rect x={364} y={28} width={300 - i * 70} height={16} rx={8} fill="#E6E1D3" /></g>)}
          {enviado ? <g transform={`translate(0 ${lerp(1010, 790, easeOut(env))})`} opacity={prog(env, 0, 0.3)}>
            <rect x={286} y={-16} width={508} height={124} rx={28} fill="#FFF1C9" stroke={K.ambar} strokeWidth={5 + Math.sin(t * 10) * 2} />
            <circle cx={330} cy={30} r={28} fill={K.ambar} stroke={K.linea} strokeWidth={4} /><Txt x={376} y={22} s={24} c="#6B7C72" a="start">tú · ahora</Txt><Txt x={376} y={90} s={72} c={K.camisetaOsc} a="start" ls={4}>APP</Txt>
            <path d="M740 30 C740 14 760 10 766 24 C772 10 792 14 792 30 C792 48 766 60 766 66 C766 60 740 48 740 30 Z" fill={K.coral} transform={`translate(766 40) scale(${0.6 + back(prog(t, tEnv + 0.3, tEnv + 0.5)) * 0.4}) translate(-766 -40)`} />
          </g> : null}
          <rect x={290} y={1000} width={500} height={84} rx={42} fill="#fff" stroke={tCom < t ? K.camiseta : '#D8D2C2'} strokeWidth={5} />
          <circle cx={334} cy={1042} r={26} fill={K.ambar} />
          {!enviado && letras > 0 ? <Txt x={378} y={1062} s={54} c={K.camisetaOsc} a="start" ls={4}>{'APP'.slice(0, letras)}</Txt> : null}
          {!enviado && letras === 0 && t > tCom - 0.1 ? <Txt x={378} y={1054} s={30} c="#A7A08E" a="start">Escribe un comentario…</Txt> : null}
          {!enviado && Math.floor(t * 4) % 2 === 0 ? <rect x={378 + letras * 40} y={1014} width={6} height={56} rx={3} fill={K.linea} /> : null}
          <g transform={`translate(748 1042) scale(${1 - golpe(t, tEnv - 0.15, 0.25) * 0.25})`}><circle r={30} fill={letras ? K.camiseta : '#C9C2AE'} /><path d="M-10 10 L12 0 L-10 -10 L-6 0 Z" fill="#fff" /></g>
          <rect x={270} y={1110} width={540} height={370} fill="#D5D9DC" />
          {TECLAS.map((fila, r) => fila.split('').map((l, i) => {
            const x = 540 + (i - (fila.length - 1) / 2) * 52, y = 1170 + r * 86, p = pulsa(l);
            return <g key={l}>
              <rect x={x - 23} y={y - 34} width={46} height={68} rx={9} fill={p > 0 ? K.ambar : '#fff'} stroke="#9AA3A8" strokeWidth={2} />
              <Txt x={x} y={y + 11} s={30} c={K.linea} w={600}>{l}</Txt>
              {p > 0 ? <g transform={`translate(${x} ${y - 90}) scale(${0.8 + p * 0.4})`}><rect x={-36} y={-44} width={72} height={88} rx={14} fill="#fff" stroke="#9AA3A8" strokeWidth={3} /><Txt x={0} y={18} s={52} c={K.linea}>{l}</Txt></g> : null}
            </g>;
          }))}
          <rect x={380} y={1405} width={320} height={56} rx={9} fill="#fff" stroke="#9AA3A8" strokeWidth={2} />
        </g>
        <g transform="translate(200 1990) scale(0.74)">
          <CaluCuerpo frame={f} manoD={{x: 220, y: -760}} manoI={{x: -200, y: enviado ? -960 + Math.sin(t * 12) * 20 : -560}} boca={enviado ? 'feliz' : 'sonrisa'} cejas={0.5} mira={{x: 0.9, y: -0.4}} salto={fiesta * 40} />
        </g>
      </Cam>
      {env > 0 ? (
        <g transform={`translate(540 540) scale(${back(env) * (1 + golpe(t, tEnv + 0.25, 0.25) * 0.06)})`} opacity={prog(env, 0, 0.4)}>
          <rect x={-300} y={-70} width={600} height={140} rx={40} fill={K.camiseta} stroke={K.linea} strokeWidth={9} />
          <rect x={-276} y={-48} width={96} height={96} rx={24} fill={K.crema} stroke={K.linea} strokeWidth={6} />
          <Brote x={-228} y={6} s={0.85} col={K.camisetaOsc} />
          <Txt x={-160} y={-6} s={50} c="#fff" a="start">Caluru</Txt>
          <Txt x={-160} y={40} s={28} c={K.crema} a="start" w={600}>te llegó la app ✓</Txt>
        </g>
      ) : null}
      <Vineta />
    </>
  );
};

// Qué frase cubre cada escena (cada frase, su plano)
export const tramos: Tramo[] = [
  {de: 0, a: 0, C: EscChorro}, {de: 1, a: 1, C: EscBotella}, {de: 2, a: 2, C: EscSarten}, {de: 3, a: 3, C: EscCucharas},
  {de: 4, a: 4, C: EscKcal}, {de: 5, a: 5, C: EscBalanza}, {de: 6, a: 6, C: EscBerenjena}, {de: 7, a: 7, C: EscLupa},
  {de: 8, a: 8, C: EscPlato}, {de: 9, a: 9, C: EscDuda}, {de: 10, a: 10, C: EscReceta}, {de: 11, a: 11, C: EscCTA},
];
