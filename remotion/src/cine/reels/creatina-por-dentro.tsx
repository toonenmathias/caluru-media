// «¿Qué le hace la creatina a tu cuerpo desde que la tomas?» — reel cine.
// Mundo: la central eléctrica del cuerpo, de noche. La cucharada cae en el vaso, sus granos se vuelven chispas, viajan por cables
// luminosos hasta el músculo (sala de baterías), suben a la torre de control (cerebro, turno de noche) y pasan por las dos
// estaciones de filtrado (riñones) con inspectores de bata. Al final la cucharita queda diminuta junto a un gran plato de comida real.
import React from 'react';
import {ArteCtx, Cam, Fuente, K, Txt, Vineta, back, clamp, ease, easeIn, easeOut, golpe, lerp, lerpP, prog, rnd} from '../base';
import type {E, P, Tramo} from '../base';
import {CaluCuerpo} from '../CaluCuerpo';
import {fontFamily} from '../../tema';
import {Cabeza, EnvioVuela, MiniReel, Movil, MovilMini, Sello, TarjetaCaluru, Vapor} from '../kit';

// ── Paleta propia del reel ──────────────────────────────────────────────────────────────
const V = '#7B2FF7'; // acento (violeta eléctrico)
const VL = '#B98CFF';
const CI = '#7DF9FF'; // chispa cian
const VERDE = '#6BFFB0'; // carga de batería

const CrDefs: React.FC = () => (
  <defs>
    <linearGradient id="crNoche" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#04020C" /><stop offset="0.55" stopColor="#170C38" /><stop offset="1" stopColor="#2A1258" /></linearGradient>
    <linearGradient id="crAgua" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#7FC4FF" stopOpacity="0.5" /><stop offset="1" stopColor="#2B2490" stopOpacity="0.88" /></linearGradient>
    <linearGradient id="crVidrio" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#fff" stopOpacity="0.3" /><stop offset="0.22" stopColor="#fff" stopOpacity="0.04" /><stop offset="0.78" stopColor="#fff" stopOpacity="0.05" /><stop offset="1" stopColor="#fff" stopOpacity="0.24" /></linearGradient>
    <radialGradient id="crHalo" cx="50%" cy="50%" r="50%"><stop offset="0" stopColor="#fff" stopOpacity="1" /><stop offset="0.22" stopColor="#D9C2FF" stopOpacity="0.85" /><stop offset="0.6" stopColor="#7B2FF7" stopOpacity="0.35" /><stop offset="1" stopColor="#7B2FF7" stopOpacity="0" /></radialGradient>
    <radialGradient id="crHaloC" cx="50%" cy="50%" r="50%"><stop offset="0" stopColor="#fff" stopOpacity="0.9" /><stop offset="0.35" stopColor="#7DF9FF" stopOpacity="0.45" /><stop offset="1" stopColor="#7DF9FF" stopOpacity="0" /></radialGradient>
    <radialGradient id="crHaloA" cx="50%" cy="50%" r="50%"><stop offset="0" stopColor="#FFE9A8" stopOpacity="0.8" /><stop offset="1" stopColor="#F7B733" stopOpacity="0" /></radialGradient>
    <linearGradient id="crMusculo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#E8455A" /><stop offset="1" stopColor="#7A0F26" /></linearGradient>
    <linearGradient id="crFibra" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#B42340" /><stop offset="0.5" stopColor="#FF6F84" /><stop offset="1" stopColor="#B42340" /></linearGradient>
    <linearGradient id="crBat" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#231C3A" /><stop offset="0.3" stopColor="#4D4274" /><stop offset="0.55" stopColor="#332A52" /><stop offset="1" stopColor="#15102A" /></linearGradient>
    <linearGradient id="crCarga" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stopColor="#2FE08A" /><stop offset="1" stopColor="#C6FF7A" /></linearGradient>
    <linearGradient id="crSala" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2A0716" /><stop offset="0.7" stopColor="#4A0E26" /><stop offset="1" stopColor="#1A040D" /></linearGradient>
    <linearGradient id="crSuelo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2A1438" /><stop offset="1" stopColor="#06030B" /></linearGradient>
    <radialGradient id="crLuna" cx="40%" cy="38%" r="62%"><stop offset="0" stopColor="#FFFBE6" /><stop offset="1" stopColor="#E6D38E" /></radialGradient>
    <linearGradient id="crRinon" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#D86A82" /><stop offset="1" stopColor="#7E2444" /></linearGradient>
    <linearGradient id="crMetal" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#5C6478" /><stop offset="0.4" stopColor="#B9C2D6" /><stop offset="1" stopColor="#4A5266" /></linearGradient>
    <linearGradient id="crPantalla" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#21436A" /><stop offset="1" stopColor="#0B1828" /></linearGradient>
    <linearGradient id="crTorre" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#1C1638" /><stop offset="0.45" stopColor="#3B3266" /><stop offset="1" stopColor="#120E26" /></linearGradient>
    <radialGradient id="crCerebro" cx="45%" cy="35%" r="70%"><stop offset="0" stopColor="#FFB8CF" /><stop offset="1" stopColor="#D0567E" /></radialGradient>
    <linearGradient id="crMesa" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#5A3A6E" /><stop offset="1" stopColor="#1E1028" /></linearGradient>
    <linearGradient id="crTierra" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3A2148" /><stop offset="1" stopColor="#120818" /></linearGradient>
  </defs>
);

// Fuente grande y legible (la de base mide 27 px: aquí se escala)
const FuenteG: React.FC<{x: number; y: number; texto: string; k: number; s?: number}> = ({x, y, texto, k, s = 1.6}) => (
  k <= 0 ? null : <ArteCtx.Provider value={{fuente: fontFamily, peso: 700, acento: V}}><g transform={`translate(${x} ${y}) scale(${s})`}><Fuente x={0} y={0} texto={texto} k={k} /></g></ArteCtx.Provider>
);

// Chispa eléctrica (grano de creatina convertido en energía). Sin filtros: se puede ampliar con la cámara.
const Chispa: React.FC<{x: number; y: number; s?: number; t: number; i?: number; o?: number; cian?: boolean}> = ({x, y, s = 1, t, i = 0, o = 1, cian = false}) => {
  const fl = 0.82 + 0.18 * Math.sin(t * 38 + i * 2.3);
  return (
    <g transform={`translate(${x} ${y}) scale(${s * fl})`} opacity={o}>
      <circle r={40} fill={cian ? 'url(#crHaloC)' : 'url(#crHalo)'} />
      <g transform={`rotate(${t * 220 + i * 37})`}>
        <path d="M0 -26 L5 -6 L26 0 L5 6 L0 26 L-5 6 L-26 0 L-5 -6 Z" fill="#fff" />
      </g>
      <circle r={6} fill={cian ? '#fff' : CI} />
    </g>
  );
};

// Grano de polvo blanco
const Grano: React.FC<{x: number; y: number; s?: number; r?: number; o?: number}> = ({x, y, s = 1, r = 0, o = 1}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} opacity={o}>
    <path d="M-9 -6 L-2 -11 L9 -7 L10 4 L2 10 L-8 7 Z" fill="#FBFBFF" stroke="#8C86B0" strokeWidth={2.5} strokeLinejoin="round" />
    <path d="M-5 -5 L3 -7" stroke="#fff" strokeWidth={3} strokeLinecap="round" />
  </g>
);

// Cuchara de perfil: el cuenco en el origen, el mango hacia la izquierda. polvo 0-1: montoncito de creatina.
const Cuchara: React.FC<{x: number; y: number; r?: number; s?: number; polvo?: number}> = ({x, y, r = 0, s = 1, polvo = 1}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <path d="M-80 -8 L-250 -34 Q-272 -36 -272 -18 Q-270 -2 -250 -2 L-80 12 Z" fill="url(#crMetal)" stroke={K.linea} strokeWidth={8} strokeLinejoin="round" />
    <path d="M-240 -24 L-110 -8" stroke="#fff" strokeWidth={6} strokeLinecap="round" opacity={0.55} />
    <path d="M-104 -6 C-96 66 86 74 104 -6 Z" fill="url(#crMetal)" stroke={K.linea} strokeWidth={8} strokeLinejoin="round" />
    <path d="M-70 18 C-40 44 30 48 64 22" stroke="#fff" strokeWidth={7} fill="none" strokeLinecap="round" opacity={0.5} />
    {polvo > 0 ? (
      <g>
        <path d={`M-98 -6 C-70 ${-6 - 58 * polvo} 64 ${-6 - 62 * polvo} 98 -6 Z`} fill="#FAFAFF" stroke={K.linea} strokeWidth={6} strokeLinejoin="round" />
        {[0, 1, 2, 3, 4].map((i) => <circle key={i} cx={-50 + i * 24} cy={-14 - 22 * polvo * Math.sin((i + 1) * 0.55)} r={3.5} fill="#C9C4E4" />)}
      </g>
    ) : null}
  </g>
);

// Bote genérico, sin marca
const Bote: React.FC<{x: number; y: number; s?: number; r?: number}> = ({x, y, s = 1, r = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <ellipse cx={0} cy={112} rx={82} ry={14} fill="#000" opacity={0.35} />
    <rect x={-74} y={-86} width={148} height={196} rx={28} fill="#EDEFF7" stroke={K.linea} strokeWidth={8} />
    <rect x={-80} y={-120} width={160} height={46} rx={14} fill="#3B2C6B" stroke={K.linea} strokeWidth={8} />
    <rect x={-74} y={-30} width={148} height={78} fill={VL} opacity={0.55} />
    <path d="M-6 -20 L-24 14 L-4 14 L-14 40 L20 2 L0 2 L10 -20 Z" fill="#fff" stroke={K.linea} strokeWidth={4} strokeLinejoin="round" />
    <rect x={-56} y={-70} width={14} height={160} rx={7} fill="#fff" opacity={0.6} />
  </g>
);

// Cielo nocturno con estrellas y la silueta de la central al fondo (ventanas encendidas)
const Noche: React.FC<{t: number; px?: number; horizonte?: number; luna?: P | null; ventanas?: number}> = ({t, px = 0, horizonte = 1250, luna = null, ventanas = 1}) => (
  <g>
    <rect x={-1200} y={-1200} width={3480} height={4400} fill="url(#crNoche)" />
    {Array.from({length: 46}, (_, i) => (
      <circle key={i} cx={-300 + rnd(i, 11) * 1680 + px * 0.1} cy={-200 + rnd(i, 12) * (horizonte + 100)} r={2 + rnd(i, 13) * 3.5} fill="#fff" opacity={0.25 + 0.55 * Math.abs(Math.sin(t * 1.3 + i))} />
    ))}
    {luna ? (
      <g transform={`translate(${luna.x} ${luna.y})`}>
        <circle r={150} fill="url(#crHaloA)" opacity={0.35} />
        <circle r={72} fill="url(#crLuna)" stroke={K.linea} strokeWidth={6} />
        <circle cx={-20} cy={-12} r={13} fill="#D8C47E" /><circle cx={22} cy={18} r={9} fill="#D8C47E" /><circle cx={14} cy={-30} r={6} fill="#D8C47E" />
      </g>
    ) : null}
    {Array.from({length: 16}, (_, i) => {
      const w = 80 + rnd(i, 21) * 100, h = 110 + rnd(i, 22) * 300, x = -420 + i * 125 + px * 0.4;
      return (
        <g key={i}>
          <rect x={x} y={horizonte - h} width={w} height={h + 1400} fill="#120A28" stroke="#2C1A55" strokeWidth={3} />
          {i % 3 === 0 ? <path d={`M${x + w * 0.3} ${horizonte - h} L${x + w * 0.35} ${horizonte - h - 70} L${x + w * 0.5} ${horizonte - h - 70} L${x + w * 0.55} ${horizonte - h}`} fill="#120A28" stroke="#2C1A55" strokeWidth={3} /> : null}
          {Array.from({length: 6}, (_, j) => {
            const on = rnd(i * 7 + j, 3) < 0.55 * ventanas + 0.1 * Math.sin(t * 2 + i + j);
            return on ? <rect key={j} x={x + 14 + (j % 2) * (w / 2 - 6)} y={horizonte - h + 26 + Math.floor(j / 2) * 52} width={w / 2 - 28} height={24} rx={4} fill={j % 3 ? '#F7C25A' : VL} opacity={0.75} /> : null;
          })}
        </g>
      );
    })}
  </g>
);

// Cable luminoso con corriente que fluye (dash animado)
const Cable: React.FC<{d: string; t: number; w?: number; vel?: number; o?: number; color?: string}> = ({d, t, w = 26, vel = 260, o = 1, color = VL}) => (
  <g opacity={o}>
    <path d={d} stroke={K.linea} strokeWidth={w + 14} fill="none" strokeLinecap="round" strokeLinejoin="round" />
    <path d={d} stroke="#2A1D55" strokeWidth={w} fill="none" strokeLinecap="round" strokeLinejoin="round" />
    <path d={d} stroke={color} strokeWidth={w * 0.32} fill="none" strokeLinecap="round" strokeDasharray="30 46" strokeDashoffset={-t * vel} opacity={0.85} />
  </g>
);

// ── e0 · Fotograma 0: la cucharada cae a cámara lenta en el vaso; el remolino se enciende en chispas ──
const VASO = {top: 720, bot: 1540, rT: 300, rB: 236, agua: 900};
const xVaso = (y: number, lado: 1 | -1) => 540 + lado * lerp(VASO.rT, VASO.rB, clamp((y - VASO.top) / (VASO.bot - VASO.top)));

const MundoVaso: React.FC<{t: number; conv?: number}> = ({t, conv = 0}) => {
  const {top, bot, rT, rB, agua} = VASO;
  const inclina = lerp(4, 15, easeOut(prog(t, 0, 0.6))) + Math.sin(t * 3) * 1.2;
  const lip: P = {x: 586, y: 714};
  const superficie = Array.from({length: 19}, (_, i) => {
    const x = lerp(xVaso(agua, -1) + 4, xVaso(agua, 1) - 4, i / 18);
    const imp = Math.exp(-Math.pow((x - 552) / 70, 2)) * 14 * (0.6 + 0.4 * Math.sin(t * 14));
    return `L${x.toFixed(1)} ${(agua + Math.sin(t * 5 + i * 0.8) * 6 + imp).toFixed(1)}`;
  }).join(' ');
  const cuerpo = `M${540 - rT} ${top} L${540 - rB} ${bot} Q540 ${bot + 46} ${540 + rB} ${bot} L${540 + rT} ${top} Z`;
  const aguaD = `M${xVaso(agua, -1) + 4} ${agua} ${superficie} L${540 + rB} ${bot} Q540 ${bot + 46} ${540 - rB} ${bot} Z`;
  const granos = Array.from({length: 72}, (_, i) => {
    const ts = -1.1 + i * 0.045, u = t - ts, caida = 0.62;
    if (u < 0) return null;
    if (u < caida) {
      const q = u / caida;
      return <Grano key={i} x={lip.x + (rnd(i) - 0.5) * 56 * q + Math.sin(i + t * 3) * 5 * q} y={lerp(lip.y, agua + 6, q * 0.55 + q * q * 0.45)} s={1.5} r={t * 120 + i * 40} />;
    }
    const w = u - caida, a = w * 2.8 + rnd(i, 2) * 6.28, R = lerp(40, 236 - rnd(i, 3) * 120, easeOut(prog(w, 0, 0.9)));
    const x = 540 + Math.cos(a) * R, y = lerp(agua + 26, 1120 + rnd(i, 4) * 240, easeOut(prog(w, 0, 0.8))) + Math.sin(a) * R * 0.28;
    const k = clamp(prog(w, 0.12, 0.45) + conv);
    return (
      <g key={i}>
        {k < 1 ? <Grano x={x} y={y} s={1.1 * (1 - k)} r={t * 90 + i * 30} o={1 - k} /> : null}
        {k > 0 ? <Chispa x={x} y={y} s={0.85 * k + 0.15 * Math.sin(t * 9 + i)} t={t} i={i} cian={i % 3 === 0} /> : null}
      </g>
    );
  });
  return (
    <g>
      <rect x={-1200} y={-1200} width={3480} height={4400} fill="#0A0620" />
      <rect x={-1200} y={-1200} width={3480} height={2600} fill="url(#crNoche)" opacity={0.9} />
      {Array.from({length: 9}, (_, i) => <circle key={i} cx={80 + rnd(i, 5) * 920 + Math.sin(t * 0.6 + i) * 30} cy={480 + rnd(i, 6) * 760} r={60 + rnd(i, 7) * 90} fill={i % 2 ? V : '#F7C25A'} opacity={0.09} />)}
      <rect x={-1200} y={1470} width={3480} height={1400} fill="url(#crMesa)" />
      <path d="M-1200 1470 L2280 1470" stroke={VL} strokeWidth={4} opacity={0.4} />
      <ellipse cx={540} cy={1558} rx={300} ry={40} fill="#000" opacity={0.45} />
      <ellipse cx={540} cy={1570} rx={210} ry={22} fill={V} opacity={0.25 + 0.15 * Math.sin(t * 6)} />
      {/* fondo del vaso */}
      <ellipse cx={540} cy={top} rx={rT} ry={46} fill="#1D1640" stroke="#C9D4FF" strokeWidth={5} opacity={0.6} />
      <clipPath id="crClipVaso"><path d={cuerpo} /></clipPath>
      <g clipPath="url(#crClipVaso)">
        <path d={aguaD} fill="url(#crAgua)" />
        <ellipse cx={540} cy={1230} rx={250} ry={200} fill={V} opacity={0.18 + 0.12 * conv + 0.06 * Math.sin(t * 7)} />
        {[0, 1, 2].map((j) => <ellipse key={j} cx={540} cy={1080 + j * 120} rx={210 - j * 50} ry={40 - j * 8} fill="none" stroke="#DCE8FF" strokeWidth={5} opacity={0.35} strokeDasharray="60 40" strokeDashoffset={t * (180 + j * 60)} />)}
        {Array.from({length: 12}, (_, i) => { const q = (t * 0.5 + rnd(i, 8)) % 1; return <circle key={i} cx={300 + rnd(i, 9) * 480 + Math.sin(t * 3 + i) * 10} cy={lerp(1510, agua + 20, q)} r={5 + rnd(i, 3) * 7} fill="none" stroke="#E6F0FF" strokeWidth={3} opacity={0.6 * (1 - q)} />; })}
        {granos}
        {/* reflejo de la sala de baterías en el cristal */}
        <g opacity={0.2} transform={`translate(${Math.sin(t * 0.8) * 8} 0)`}>
          {[0, 1, 2, 3].map((j) => (
            <g key={j} transform={`translate(${600 + j * 58} ${980 + j * 22}) skewY(-8)`}>
              <rect x={0} y={0} width={44} height={170} rx={10} fill="none" stroke="#fff" strokeWidth={5} />
              <rect x={14} y={-14} width={16} height={14} fill="#fff" />
              {[0, 1, 2, 3].map((m) => <rect key={m} x={8} y={130 - m * 36} width={28} height={26} rx={4} fill={m < 2 + (j % 2) ? VERDE : '#fff'} opacity={m < 2 + (j % 2) ? 1 : 0.3} />)}
            </g>
          ))}
        </g>
        <path d={aguaD.split(' L' + (540 + rB))[0]} stroke="#EAF4FF" strokeWidth={6} fill="none" opacity={0.85} />
      </g>
      {/* chorro de polvo y cuchara */}
      <g opacity={1 - prog(t, 2.0, 2.3)}><Cuchara x={482} y={690} r={inclina} s={1.1} polvo={lerp(1, 0.35, prog(t, 0, 2.6))} /></g>
      {Array.from({length: 10}, (_, i) => { const q = (t * 1.4 + i / 10) % 1; return <circle key={i} cx={lip.x + Math.sin(i * 2 + t) * 26 * q} cy={lerp(lip.y, agua, q)} r={14 - q * 6} fill="#F4F2FF" opacity={0.18 * (1 - q)} />; })}
      {/* cristal */}
      <path d={cuerpo} fill="url(#crVidrio)" stroke="#D6DEFF" strokeWidth={9} strokeLinejoin="round" opacity={0.95} />
      <path d={`M${540 - rT + 36} ${top + 60} L${540 - rB + 30} ${bot - 70}`} stroke="#fff" strokeWidth={16} strokeLinecap="round" opacity={0.35} />
      <path d={`M${540 + rT - 46} ${top + 90} L${540 + rB - 40} ${bot - 200}`} stroke="#fff" strokeWidth={8} strokeLinecap="round" opacity={0.22} />
      <path d={`M${540 - rT} ${top} A${rT} 46 0 0 0 ${540 + rT} ${top}`} fill="none" stroke="#EEF2FF" strokeWidth={9} />
      <path d={`M${540 - rB} ${bot} Q540 ${bot + 46} ${540 + rB} ${bot}`} fill="none" stroke="#EEF2FF" strokeWidth={10} />
    </g>
  );
};

const EscVaso: React.FC<E> = ({t, d, c}) => {
  const tCre = c('creatina'), tTomas = c('tomas');
  const conv = 0.5 * golpe(t, tCre, 0.9) + 0.25 * prog(t, tCre, tTomas);
  const abre = easeOut(prog(t, 0, 0.9)), entra = easeIn(prog(t, tTomas - 0.05, d));
  const z = lerp(1.3, 1.25, abre) * lerp(1, 3.0, entra);
  const fy = lerp(lerp(1020, 1030, abre), 1220, ease(prog(t, tTomas - 0.3, d)));
  const pulso = golpe(t, tCre, 0.4);
  return (
    <>
      <CrDefs />
      <Cam z={z + pulso * 0.03} fx={540} fy={fy}>
        <MundoVaso t={t} conv={conv} />
        {pulso > 0 ? <circle cx={540} cy={1230} r={120 + (1 - pulso) * 260} fill="none" stroke={CI} strokeWidth={10} opacity={pulso} /> : null}
      </Cam>
      <Vineta />
      <rect width={1080} height={1920} fill={VL} opacity={0.85 * prog(t, d - 0.16, d)} />
    </>
  );
};

// ── e1 · Las chispas corren por la red de cables; casi todas toman el desvío al edificio MÚSCULO ──
const EDIF = {x0: 430, x1: 1020, top: 640, base: 1240};
const puntoRed = (u: number, rama: boolean): P => {
  if (u < 0.42) return {x: lerp(-200, 380, u / 0.42), y: 1400};
  if (!rama) return {x: lerp(380, 1340, (u - 0.42) / 0.58), y: 1400};
  if (u < 0.82) {
    const q = (u - 0.42) / 0.4, a: P = {x: 380, y: 1400}, b: P = {x: 520, y: 1400}, cc: P = {x: 640, y: 1360}, e: P = {x: 660, y: 1250};
    const m = 1 - q;
    return {x: m * m * m * a.x + 3 * m * m * q * b.x + 3 * m * q * q * cc.x + q * q * q * e.x, y: m * m * m * a.y + 3 * m * m * q * b.y + 3 * m * q * q * cc.y + q * q * q * e.y};
  }
  return {x: 660, y: lerp(1250, 1150, (u - 0.82) / 0.18)};
};
const SIGUEN = [5, 13, 21];

const EscRed: React.FC<E> = ({t, d, c}) => {
  const tM = c('músculos'), tViaja = c('viaja');
  const camK = ease(prog(t, 0, tM + 0.1));
  const z = lerp(1.28, 1.0, camK), fx = lerp(330, 600, camK), fy = lerp(1230, 990, camK);
  const N = 28, viaje = 1.05;
  const ts = (i: number) => -0.55 + i * 0.072;
  const dentro = Array.from({length: N}, (_, i) => i).filter((i) => !SIGUEN.includes(i) && t >= ts(i) + viaje).length;
  const luz = clamp(dentro / 20);
  const llega = Array.from({length: N}, (_, i) => (SIGUEN.includes(i) ? 0 : golpe(t, ts(i) + viaje, 0.25))).reduce((a, b) => Math.max(a, b), 0);
  const cartel = prog(t, tM - 0.1, tM + 0.15);
  const {x0, x1, top, base} = EDIF;
  return (
    <>
      <CrDefs />
      <Cam z={z} fx={fx + Math.sin(t * 40) * 3 * llega} fy={fy}>
        <Noche t={t} px={-t * 40} horizonte={1180} luna={{x: 180, y: 600}} />
        <rect x={-1200} y={1240} width={3480} height={1600} fill="url(#crTierra)" />
        {Array.from({length: 7}, (_, i) => <line key={i} x1={-400 + i * 260} y1={1240} x2={-900 + i * 420} y2={1900} stroke={VL} strokeOpacity={0.08} strokeWidth={4} />)}
        {/* cables secundarios de la red */}
        <Cable d="M-300 1520 C100 1520 300 1470 500 1500 S900 1560 1400 1520" t={t} w={14} vel={180} o={0.55} color={CI} />
        <Cable d="M-300 1300 C0 1300 120 1260 200 1180 S260 900 160 760" t={t} w={12} vel={150} o={0.45} />
        {/* edificio MÚSCULO */}
        <g transform={`translate(0 ${golpe(t, tM, 0.3) * -6})`}>
          <rect x={x0 - 30} y={base - 20} width={x1 - x0 + 60} height={40} rx={10} fill="#1B0E2A" stroke={K.linea} strokeWidth={8} />
          <path d={`M${x0} ${base} L${x0} ${top + 70} L${x0 + 100} ${top} L${x0 + 200} ${top + 70} L${x0 + 300} ${top} L${x0 + 400} ${top + 70} L${x0 + 500} ${top} L${x1} ${top + 50} L${x1} ${base} Z`} fill="url(#crMusculo)" stroke={K.linea} strokeWidth={10} strokeLinejoin="round" />
          {Array.from({length: 9}, (_, i) => {
            const x = x0 + 34 + i * 62;
            return (
              <g key={i}>
                <rect x={x} y={top + 110} width={40} height={base - top - 250} rx={20} fill="url(#crFibra)" stroke="#5A0716" strokeWidth={5} />
                {[0, 1, 2, 3, 4].map((j) => <line key={j} x1={x + 6} x2={x + 34} y1={top + 160 + j * 72 + Math.sin(t * 3 + i) * 4} y2={top + 160 + j * 72 + Math.sin(t * 3 + i) * 4} stroke="#FFB3BF" strokeWidth={4} opacity={0.6} />)}
                <rect x={x + 4} y={top + 150} width={32} height={(base - top - 320) * luz} rx={14} fill={VERDE} opacity={0.35} />
              </g>
            );
          })}
          {/* ventanas que se encienden con cada chispa que entra */}
          {Array.from({length: 8}, (_, i) => <rect key={i} x={x0 + 30 + i * 70} y={top + 82 + (i % 2) * 6} width={46} height={22} rx={6} fill={i / 8 < luz ? '#FFE48A' : '#3A0A18'} stroke={K.linea} strokeWidth={4} />)}
          <path d={`M620 ${base} L620 1170 Q660 1120 700 1170 L700 ${base} Z`} fill="#16081E" stroke={K.linea} strokeWidth={8} />
          <rect x={622} y={1172} width={76} height={base - 1172} fill={CI} opacity={0.25 + 0.6 * llega} />
          <rect x={x1 - 120} y={top - 30} width={56} height={120} fill="#5A1024" stroke={K.linea} strokeWidth={8} />
          <Vapor t={t} x={x1 - 92} y={top - 40} ancho={60} n={3} alto={160} o={0.25} />
          <path d={`M${x0} ${base} L${x0} ${top + 70} L${x0 + 100} ${top}`} stroke="#FF9AAA" strokeWidth={6} fill="none" opacity={0.6} />
        </g>
        {/* cartel luminoso en el tejado */}
        {cartel > 0 ? (
          <g transform={`translate(760 ${top - 70}) scale(${back(cartel)})`}>
            <rect x={-210} y={-52} width={420} height={104} rx={20} fill="#1A0A24" stroke={K.linea} strokeWidth={9} />
            <rect x={-200} y={-42} width={400} height={84} rx={14} fill="none" stroke={K.coral} strokeWidth={5} opacity={0.8 + 0.2 * Math.sin(t * 30)} />
            <Txt x={0} y={26} s={74} c="#FFD1D8">MÚSCULO</Txt>
            <line x1={-150} y1={52} x2={-150} y2={80} stroke={K.linea} strokeWidth={10} /><line x1={150} y1={52} x2={150} y2={80} stroke={K.linea} strokeWidth={10} />
          </g>
        ) : null}
        {/* cable principal + desvío */}
        <Cable d="M-200 1400 L1340 1400" t={t} w={34} vel={420} color={VL} />
        <Cable d="M380 1400 C520 1400 640 1360 660 1250 L660 1150" t={t} w={30} vel={420} color={CI} />
        <circle cx={380} cy={1400} r={30} fill="#2A1D55" stroke={K.linea} strokeWidth={8} />
        {Array.from({length: N}, (_, i) => {
          const u = (t - ts(i)) / viaje;
          if (u < 0 || u > 1) return null;
          const p = puntoRed(u, !SIGUEN.includes(i));
          return <Chispa key={i} x={p.x} y={p.y + Math.sin(t * 20 + i) * 4} s={0.95} t={t} i={i} cian={SIGUEN.includes(i)} />;
        })}
        {/* las pocas que siguen de largo: un rastro que se va */}
        {t > tViaja ? <path d="M760 1400 L1340 1400" stroke={CI} strokeWidth={6} strokeDasharray="12 30" strokeDashoffset={-t * 500} opacity={0.6} /> : null}
      </Cam>
      <FuenteG x={540} y={1505} texto="Kreider et al., ISSN, 2017" k={prog(t, tM - 0.2, tM + 0.1)} s={1.75} />
      <Vineta />
      {t < 0.18 ? <rect width={1080} height={1920} fill={VL} opacity={0.85 * (1 - t / 0.18)} /> : null}
    </>
  );
};

// ── e2 · Dentro del músculo: la sala de baterías se carga; «cortos e intensos»: la pesa sube y el velocista sale disparado ──
const Bateria: React.FC<{x: number; y: number; w: number; h: number; k: number; t: number; i: number; flash?: number}> = ({x, y, w, h, k, t, i, flash = 0}) => {
  const segs = 6, sh = (h - 120) / segs;
  return (
    <g transform={`translate(${x} ${y})`}>
      <ellipse cx={0} cy={h + 8} rx={w * 0.62} ry={18} fill="#000" opacity={0.45} />
      <rect x={-w * 0.18} y={-30} width={w * 0.36} height={40} rx={10} fill="url(#crMetal)" stroke={K.linea} strokeWidth={7} />
      <rect x={-w / 2} y={0} width={w} height={h} rx={34} fill="url(#crBat)" stroke={K.linea} strokeWidth={10} />
      <rect x={-w / 2 + 22} y={34} width={w - 44} height={h - 90} rx={18} fill="#0D0A1C" stroke={K.linea} strokeWidth={6} />
      {Array.from({length: segs}, (_, j) => {
        const lleno = clamp(k * segs - j);
        return lleno > 0 ? <rect key={j} x={-w / 2 + 32} y={34 + h - 100 - (j + 1) * sh + 8} width={(w - 64)} height={sh - 10} rx={8} fill="url(#crCarga)" opacity={0.35 + 0.65 * lleno} /> : null;
      })}
      <rect x={-w / 2 + 32} y={40 + ((t * 160 + i * 70) % (h - 110))} width={w - 64} height={10} rx={5} fill="#fff" opacity={0.25 * k} />
      <path d={`M${-w / 2 + 16} 40 L${-w / 2 + 16} ${h - 40}`} stroke="#fff" strokeWidth={8} strokeLinecap="round" opacity={0.25} />
      <path d={`M-8 ${h - 46} L-22 ${h - 22} L-6 ${h - 22} L-14 ${h - 4} L14 ${h - 32} L-2 ${h - 32} L6 ${h - 46} Z`} fill={k > 0.5 ? VERDE : VL} stroke={K.linea} strokeWidth={3} />
      {flash > 0 ? <rect x={-w / 2 - 20} y={-40} width={w + 40} height={h + 60} rx={40} fill="#fff" opacity={flash * 0.85} /> : null}
    </g>
  );
};

// Figura de palitos (líneas gruesas claras con contorno)
const Palo: React.FC<{a: P; b: P; w?: number}> = ({a, b, w = 20}) => (
  <g>
    <line x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke={K.linea} strokeWidth={w + 14} strokeLinecap="round" />
    <line x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke={K.crema} strokeWidth={w} strokeLinecap="round" />
  </g>
);

const Rayo: React.FC<{a: P; b: P; k: number; i?: number}> = ({a, b, k, i = 0}) => {
  if (k <= 0) return null;
  const pts = Array.from({length: 8}, (_, j) => { const p = lerpP(a, b, j / 7); const off = j === 0 || j === 7 ? 0 : (rnd(j + i * 9, Math.floor(k * 12)) - 0.5) * 70; return `${p.x + off},${p.y}`; }).join(' ');
  return (
    <g opacity={k}>
      <polyline points={pts} fill="none" stroke={V} strokeWidth={26} strokeLinejoin="round" opacity={0.5} />
      <polyline points={pts} fill="none" stroke="#fff" strokeWidth={9} strokeLinejoin="round" />
    </g>
  );
};

const EscBaterias: React.FC<E> = ({t, d, c}) => {
  const tBat = c('batería'), tCor = c('cortos'), tInt = c('intensos'), tGu = c('guarda');
  const xs = [190, 420, 660, 890], top = 560, alto = 520, ancho = 190;
  const nivel = (i: number) => {
    let k = lerp(0.1, 0.95, ease(prog(t, tGu - 0.3 + i * 0.12, tBat + 0.9 + i * 0.12)));
    if (i === 0) k -= 0.7 * ease(prog(t, tCor, tCor + 0.25));
    if (i === 2) k -= 0.75 * ease(prog(t, tInt, tInt + 0.25));
    return clamp(k);
  };
  const fl = (i: number) => (i === 0 ? golpe(t, tCor, 0.3) : i === 2 ? golpe(t, tInt, 0.3) : golpe(t, tBat + i * 0.08, 0.25) * 0.5);
  const temb = Math.max(golpe(t, tCor, 0.3), golpe(t, tInt, 0.3));
  const sube = easeOut(prog(t, tCor - 0.06, tCor + 0.14));
  const corre = easeIn(prog(t, tInt - 0.02, tInt + 0.55));
  const L0: P = {x: 260, y: 1490};
  const manoY = lerp(-150, -370, sube) + Math.sin(t * 30) * 6 * golpe(t, tCor + 0.14, 0.5);
  const sx = 740 + corre * 820, fase = t * (corre > 0 ? 22 : 4);
  const inclin = corre > 0 ? 0.35 : 0.5 + Math.sin(t * 5) * 0.04;
  const cad: P = {x: sx, y: 1340}, hom: P = {x: sx + 120 * inclin, y: 1340 - 150 + 30 * inclin};
  const piernaS = (s: number): [P, P] => { const a = fase + s * Math.PI; return [{x: cad.x + Math.sin(a) * 60, y: cad.y + 70 + Math.cos(a) * 14}, {x: cad.x + Math.sin(a) * 110 - 10, y: 1490 - Math.max(0, Math.cos(a)) * 40}]; };
  const brazoS = (s: number): [P, P] => { const a = fase + s * Math.PI + Math.PI; return [{x: hom.x + Math.sin(a) * 60, y: hom.y + 60}, {x: hom.x + Math.sin(a) * 100 + 20, y: hom.y + 20 + Math.cos(a) * 30}]; };
  return (
    <>
      <CrDefs />
      <Cam z={lerp(1.22, 1.0, easeOut(prog(t, 0, 0.6))) * lerp(1, 1.04, prog(t, 0.6, d)) + temb * 0.02} fx={lerp(300, 540, easeOut(prog(t, 0, 0.8))) + Math.sin(t * 70) * 8 * temb} fy={980 + Math.cos(t * 60) * 6 * temb}>
        <rect x={-1200} y={-1200} width={3480} height={4400} fill="url(#crSala)" />
        {/* paredes de fibra muscular */}
        {Array.from({length: 11}, (_, i) => (
          <rect key={i} x={-300 + ((i * 37) % 5) * 30 - (t * (30 + i * 4)) % 60} y={440 + i * 62} width={1700} height={44} rx={22} fill={i % 2 ? '#5E1230' : '#4A0D26'} stroke="#2A0614" strokeWidth={4} />
        ))}
        {Array.from({length: 6}, (_, i) => <path key={i} d={`M${-100 + i * 240} 430 Q${-40 + i * 240} 520 ${-100 + i * 240} 600`} stroke="#7A1C3C" strokeWidth={10} fill="none" opacity={0.6} />)}
        <rect x={-1200} y={1100} width={3480} height={1500} fill="url(#crSuelo)" />
        {Array.from({length: 9}, (_, i) => <line key={i} x1={540 + (i - 4) * 80} y1={1100} x2={540 + (i - 4) * 420} y2={1900} stroke={VL} strokeOpacity={0.1} strokeWidth={4} />)}
        <line x1={-1200} x2={2280} y1={1100} y2={1100} stroke={VL} strokeOpacity={0.4} strokeWidth={5} />
        {/* cable de suelo que alimenta las baterías */}
        <Cable d={`M-200 1120 L${xs[3]} 1120`} t={t} w={22} vel={380} color={CI} />
        {xs.map((x, i) => <Cable key={i} d={`M${x} 1120 L${x} ${top + alto - 10}`} t={t} w={18} vel={300} color={CI} />)}
        {Array.from({length: 22}, (_, i) => {
          const ts0 = -0.2 + i * 0.1, u = (t - ts0) / 0.9;
          if (u < 0 || u > 1 || t > tCor + 0.6) return null;
          const dest = xs[i % 4], xx = lerp(-200, dest, Math.min(1, u / 0.8)), yy = u < 0.8 ? 1120 : lerp(1120, top + alto, (u - 0.8) / 0.2);
          return <Chispa key={i} x={xx} y={yy} s={0.75} t={t} i={i} cian />;
        })}
        {xs.map((x, i) => <Bateria key={i} x={x} y={top} w={ancho} h={alto} k={nivel(i)} t={t} i={i} flash={fl(i)} />)}
        {/* levantador de palitos */}
        <g>
          <ellipse cx={L0.x} cy={L0.y + 6} rx={150} ry={20} fill="#000" opacity={0.4} />
          <Palo a={{x: L0.x - 20, y: L0.y - 160}} b={{x: L0.x - 70, y: L0.y - 70}} /><Palo a={{x: L0.x - 70, y: L0.y - 70}} b={{x: L0.x - 80, y: L0.y}} />
          <Palo a={{x: L0.x + 20, y: L0.y - 160}} b={{x: L0.x + 70, y: L0.y - 70}} /><Palo a={{x: L0.x + 70, y: L0.y - 70}} b={{x: L0.x + 80, y: L0.y}} />
          <Palo a={{x: L0.x, y: L0.y - 160}} b={{x: L0.x, y: L0.y - 300}} w={26} />
          <Palo a={{x: L0.x - 10, y: L0.y - 290}} b={{x: L0.x - 90, y: L0.y + lerp(-210, -330, sube)}} /><Palo a={{x: L0.x - 90, y: L0.y + lerp(-210, -330, sube)}} b={{x: L0.x - 110, y: L0.y + manoY}} />
          <Palo a={{x: L0.x + 10, y: L0.y - 290}} b={{x: L0.x + 90, y: L0.y + lerp(-210, -330, sube)}} /><Palo a={{x: L0.x + 90, y: L0.y + lerp(-210, -330, sube)}} b={{x: L0.x + 110, y: L0.y + manoY}} />
          <circle cx={L0.x} cy={L0.y - 345} r={44} fill={K.crema} stroke={K.linea} strokeWidth={8} />
          <circle cx={L0.x - 14} cy={L0.y - 350} r={6} fill={K.linea} /><circle cx={L0.x + 14} cy={L0.y - 350} r={6} fill={K.linea} />
          {sube > 0.5 ? <path d={`M${L0.x - 14} ${L0.y - 328} Q${L0.x} ${L0.y - 316} ${L0.x + 14} ${L0.y - 328}`} stroke={K.linea} strokeWidth={6} fill="none" strokeLinecap="round" /> : <line x1={L0.x - 12} x2={L0.x + 12} y1={L0.y - 326} y2={L0.y - 326} stroke={K.linea} strokeWidth={6} strokeLinecap="round" />}
          <g transform={`translate(${L0.x} ${L0.y + manoY}) rotate(${Math.sin(t * 25) * 3 * golpe(t, tCor + 0.14, 0.5)})`}>
            <rect x={-210} y={-9} width={420} height={18} rx={9} fill="url(#crMetal)" stroke={K.linea} strokeWidth={6} />
            {[-1, 1].map((s) => <g key={s}><rect x={s * 160 - 22} y={-80} width={44} height={160} rx={12} fill="#3B2C6B" stroke={K.linea} strokeWidth={8} /><rect x={s * 196 - 14} y={-56} width={28} height={112} rx={10} fill="#5A4796" stroke={K.linea} strokeWidth={7} /></g>)}
          </g>
          {sube > 0 && sube < 1 ? [0, 1, 2].map((j) => <line key={j} x1={L0.x - 120 + j * 120} x2={L0.x - 120 + j * 120} y1={L0.y - 150} y2={L0.y - 230} stroke="#fff" strokeWidth={8} strokeLinecap="round" opacity={0.6} />) : null}
        </g>
        {/* velocista de palitos */}
        <g>
          <ellipse cx={sx} cy={1496} rx={110} ry={16} fill="#000" opacity={0.4} />
          {[0, 1].map((s) => { const [rod, pie] = piernaS(s); return <g key={s}><Palo a={cad} b={rod} /><Palo a={rod} b={pie} /></g>; })}
          <Palo a={cad} b={hom} w={26} />
          {[0, 1].map((s) => { const [codo, mano] = brazoS(s); return <g key={s}><Palo a={hom} b={codo} /><Palo a={codo} b={mano} /></g>; })}
          <circle cx={hom.x + 40} cy={hom.y - 50} r={44} fill={K.crema} stroke={K.linea} strokeWidth={8} />
          <circle cx={hom.x + 56} cy={hom.y - 56} r={6} fill={K.linea} />
          <path d={`M${hom.x + 44} ${hom.y - 32} L${hom.x + 70} ${hom.y - 34}`} stroke={K.linea} strokeWidth={6} strokeLinecap="round" />
          {corre > 0 ? Array.from({length: 6}, (_, j) => <line key={j} x1={sx - 140 - j * 40} x2={sx - 340 - j * 60} y1={1200 + j * 50} y2={1200 + j * 50} stroke="#fff" strokeWidth={9} strokeLinecap="round" opacity={0.6 * (1 - j / 6)} />) : null}
          {corre > 0 ? [0, 1, 2].map((j) => { const q = prog(t, tInt + j * 0.08, tInt + 0.5 + j * 0.08); return q > 0 && q < 1 ? <circle key={j} cx={740 - j * 40 - q * 60} cy={1480 - q * 50} r={20 + q * 40} fill="#B9A6D8" opacity={0.5 * (1 - q)} /> : null; }) : null}
        </g>
        <Rayo a={{x: xs[0], y: top + alto}} b={{x: L0.x, y: L0.y - 300}} k={golpe(t, tCor - 0.04, 0.35)} />
        <Rayo a={{x: xs[2], y: top + alto}} b={{x: 760, y: 1220}} k={golpe(t, tInt - 0.04, 0.35)} i={3} />
      </Cam>
      <Vineta />
      {temb > 0.6 ? <rect width={1080} height={1920} fill="#fff" opacity={(temb - 0.6) * 0.5} /> : null}
    </>
  );
};

// ── e3 · «3–5 g» al día: el calendario arranca hojas, la cucharita vuelca y la central se va llenando planta a planta ──
const DIAS = ['L', 'M', 'X', 'J', 'V', 'S', 'D'];
const EscCalendario: React.FC<E> = ({t, d, c}) => {
  const tTres = c('tres'), tGr = c('gramos'), tDia = c('día'), tLl = c('llenando'), tRes = c('reservas');
  const tD = (i: number) => tDia - 0.1 + i * 0.235;
  const hechos = Array.from({length: 7}, (_, i) => i).filter((i) => t >= tD(i)).length;
  const vuelca = Math.max(...Array.from({length: 7}, (_, i) => Math.sin(Math.PI * prog(t, tD(i) - 0.05, tD(i) + 0.2))));
  const B = {x0: 590, x1: 990, top: 540, piso: 128};
  const pisoLleno = (j: number) => (j < 6 ? ease(prog(t, tD(j) + 0.2, tD(j) + 0.42)) : 0.55 * ease(prog(t, tD(6) + 0.2, tD(6) + 0.42)) + 0.08 * Math.sin(t * 18));
  const etiqueta = prog(t, tTres - 0.05, tTres + 0.2);
  return (
    <>
      <CrDefs />
      <Cam z={lerp(1.12, 1.0, easeOut(prog(t, 0, 0.5))) * lerp(1, 1.05, prog(t, 0.5, d))} fx={540} fy={1010}>
        <Noche t={t} px={t * 20} horizonte={1180} ventanas={0.4} />
        <rect x={-1200} y={1240} width={3480} height={1600} fill="url(#crTierra)" />
        {/* calendario de hojas en un poste */}
        <rect x={270} y={1010} width={26} height={240} fill="#2A1D55" stroke={K.linea} strokeWidth={7} />
        <g transform={`rotate(${Math.sin(t * 2) * 1.2} 283 600)`}>
          <rect x={90} y={560} width={386} height={460} rx={30} fill="#F4EEDD" stroke={K.linea} strokeWidth={10} />
          <rect x={90} y={560} width={386} height={110} rx={30} fill={V} stroke={K.linea} strokeWidth={10} />
          {[160, 283, 406].map((x, i) => <rect key={i} x={x - 10} y={540} width={20} height={56} rx={10} fill="url(#crMetal)" stroke={K.linea} strokeWidth={5} />)}
          <Txt x={283} y={928} s={250} c={hechos >= 7 ? V : K.linea}>{DIAS[Math.min(6, hechos)]}</Txt>
          {Array.from({length: 7}, (_, i) => <circle key={i} cx={130 + i * 51} cy={980} r={14} fill={i < hechos ? VERDE : '#D8D0BC'} stroke={K.linea} strokeWidth={4} />)}
        </g>
        {Array.from({length: 7}, (_, i) => {
          const q = prog(t, tD(i), tD(i) + 0.55);
          if (q <= 0 || q >= 1) return null;
          return (
            <g key={i} transform={`translate(${283 - q * 420} ${800 - Math.sin(q * Math.PI) * 260 + q * q * 500}) rotate(${-q * 260})`} opacity={1 - q * 0.6}>
              <rect x={-170} y={-150} width={340} height={300} rx={22} fill="#FFF9EA" stroke={K.linea} strokeWidth={8} />
              <Txt x={0} y={80} s={200} c={K.linea}>{DIAS[i]}</Txt>
            </g>
          );
        })}
        {/* cucharita que vuelca cada día */}
        <Cuchara x={330} y={1160} r={-8 + vuelca * 40} s={1.2} polvo={1 - vuelca * 0.8} />
        {Array.from({length: 7}, (_, i) => Array.from({length: 6}, (_, j) => {
          const q = prog(t, tD(i) + 0.02 + j * 0.02, tD(i) + 0.3 + j * 0.02);
          return q > 0 && q < 1 ? <Grano key={i * 10 + j} x={420 + j * 8 + q * 40} y={1180 + q * 120} s={1.3} r={q * 300} /> : null;
        }))}
        {/* tubería al edificio */}
        <Cable d={`M430 1310 L${B.x0 + 40} 1310 L${B.x0 + 40} 1420`} t={t} w={24} vel={400} color={CI} />
        {Array.from({length: 7}, (_, i) => { const q = prog(t, tD(i) + 0.12, tD(i) + 0.32); return q > 0 && q < 1 ? <Chispa key={i} x={lerp(430, B.x0 + 40, q)} y={1310} s={0.9} t={t} i={i} cian /> : null; })}
        {/* la central: 7 plantas de baterías */}
        <rect x={B.x0 - 20} y={B.top - 40} width={B.x1 - B.x0 + 40} height={60} rx={14} fill="#2A1D55" stroke={K.linea} strokeWidth={8} />
        <rect x={B.x0} y={B.top} width={B.x1 - B.x0} height={7 * B.piso + 30} fill="url(#crTorre)" stroke={K.linea} strokeWidth={10} />
        {Array.from({length: 7}, (_, j) => {
          const y = B.top + 7 * B.piso - (j + 1) * B.piso + 15, k = clamp(pisoLleno(j));
          return (
            <g key={j}>
              <line x1={B.x0} x2={B.x1} y1={y + B.piso} y2={y + B.piso} stroke={K.linea} strokeWidth={6} />
              {[0, 1, 2, 3].map((m) => (
                <g key={m} transform={`translate(${B.x0 + 30 + m * 92} ${y + 16})`}>
                  <rect x={0} y={0} width={70} height={B.piso - 32} rx={12} fill="#0D0A1C" stroke={K.linea} strokeWidth={5} />
                  <rect x={26} y={-8} width={18} height={10} fill="url(#crMetal)" />
                  {k > 0 ? <rect x={8} y={8 + (B.piso - 48) * (1 - k)} width={54} height={(B.piso - 48) * k} rx={6} fill="url(#crCarga)" /> : null}
                </g>
              ))}
              {golpe(t, tD(j) + 0.42, 0.3) > 0 ? <rect x={B.x0} y={y} width={B.x1 - B.x0} height={B.piso} fill="#fff" opacity={golpe(t, tD(j) + 0.42, 0.3) * 0.5} /> : null}
            </g>
          );
        })}
        <path d={`M${B.x0 + 12} ${B.top + 10} L${B.x0 + 12} ${B.top + 7 * B.piso}`} stroke="#fff" strokeWidth={8} opacity={0.18} strokeLinecap="round" />
        {/* etiqueta «3–5 g» de la cucharita */}
        {etiqueta > 0 ? (
          <g transform={`translate(260 1420) rotate(-4) scale(${back(etiqueta) * (1 + golpe(t, tGr, 0.3) * 0.08)})`}>
            <rect x={-200} y={-80} width={400} height={160} rx={44} fill={V} stroke={K.linea} strokeWidth={10} />
            <text x={0} y={46} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={124} fill="#fff">3–5 g</text>
          </g>
        ) : null}
        {t > tRes ? <circle cx={790} cy={B.top + 400} r={300 + golpe(t, tRes, 0.5) * 30} fill="none" stroke={VERDE} strokeWidth={8} opacity={0.4 * golpe(t, tRes, 0.6)} /> : null}
      </Cam>
      <FuenteG x={540} y={470} texto="Kreider et al., ISSN, 2017" k={prog(t, tGr - 0.1, tGr + 0.2)} s={1.75} />
      <Vineta />
    </>
  );
};

// ── e4 · El cable sube a la torre de control (el cerebro) en turno de noche; llega la chispa y las pantallas despiertan ──
const Cara: React.FC<{sueno: number; t: number; i: number}> = ({sueno, t, i}) => {
  const bost = sueno > 0.5 ? Math.max(0, Math.sin(t * 2.2 + i * 1.7)) : 0;
  const ab = lerp(1, 0.12, sueno);
  return (
    <g>
      {[-1, 1].map((s) => (
        <g key={s} transform={`translate(${s * 48} -14)`}>
          <ellipse rx={30} ry={30 * ab + 3} fill="#fff" stroke={K.linea} strokeWidth={6} />
          {ab > 0.3 ? <circle cx={0} cy={2} r={12} fill={K.linea} /> : null}
          {sueno > 0.3 ? <path d={`M-32 ${-30 * ab} Q0 ${-30 * ab - 10} 32 ${-30 * ab}`} stroke={K.linea} strokeWidth={7} fill="none" /> : null}
        </g>
      ))}
      {bost > 0.2 ? <ellipse cx={0} cy={44} rx={22 + bost * 10} ry={14 + bost * 30} fill="#3A1426" stroke={K.linea} strokeWidth={6} /> : sueno > 0.5 ? <path d="M-24 46 L24 46" stroke={K.linea} strokeWidth={7} strokeLinecap="round" /> : <path d="M-34 36 Q0 70 34 36" stroke={K.linea} strokeWidth={8} fill="none" strokeLinecap="round" />}
    </g>
  );
};

const Pieza: React.FC<{x: number; y: number; color: string; macho: boolean; s?: number}> = ({x, y, color, macho, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {macho
      ? <path d="M-70 -60 L40 -60 L40 -22 Q78 -30 78 0 Q78 30 40 22 L40 60 L-70 60 Z" fill={color} stroke={K.linea} strokeWidth={7} strokeLinejoin="round" />
      : <path d="M-40 -60 L70 -60 L70 60 L-40 60 L-40 22 Q-2 30 -2 0 Q-2 -30 -40 -22 Z" fill={color} stroke={K.linea} strokeWidth={7} strokeLinejoin="round" />}
  </g>
);

const Taza: React.FC<{x: number; y: number; s?: number; t: number; color?: string}> = ({x, y, s = 1, t, color = '#E9E2F7'}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={112} rx={110} ry={20} fill="#000" opacity={0.4} />
    <path d="M78 -20 Q150 -20 148 40 Q146 96 70 90" stroke={K.linea} strokeWidth={30} fill="none" />
    <path d="M78 -20 Q150 -20 148 40 Q146 96 70 90" stroke={color} strokeWidth={16} fill="none" />
    <path d="M-92 -60 L92 -60 L80 100 Q0 122 -80 100 Z" fill={color} stroke={K.linea} strokeWidth={9} strokeLinejoin="round" />
    <ellipse cx={0} cy={-60} rx={92} ry={20} fill="#3A1E12" stroke={K.linea} strokeWidth={8} />
    <ellipse cx={-20} cy={-62} rx={40} ry={7} fill="#6B3A22" />
    <rect x={-70} y={-30} width={16} height={110} rx={8} fill="#fff" opacity={0.6} />
    <Vapor t={t} x={0} y={-80} ancho={110} n={3} alto={200} o={0.4} />
  </g>
);

const EscTorre: React.FC<E> = ({t, d, c}) => {
  const tLl = c('llega'), tCer = c('cerebro'), tAle = c('Alemania'), tDos = c('dosis'), tAy = c('ayudó'), tRen = c('rendir'), tSin = c('sin');
  const tIn = tAle + 0.38;
  if (t < tIn) {
    const sube = ease(prog(t, tLl - 0.3, tCer));
    const zoom = easeIn(prog(t, tIn - 0.35, tIn));
    const bandera = prog(t, tAle - 0.1, tAle + 0.15);
    const cabina = golpe(t, tCer, 0.5);
    return (
      <>
        <CrDefs />
        <Cam z={lerp(1.0, 4.2, zoom)} fx={540} fy={lerp(lerp(1020, 900, easeOut(prog(t, 0, tCer))), 800, zoom)}>
          <Noche t={t} horizonte={1350} luna={{x: 190, y: 560}} ventanas={0.3} />
          <path d="M-600 1500 Q100 1260 540 1300 Q980 1260 1700 1500 L1700 2600 L-600 2600 Z" fill="#160B2C" stroke="#2C1A55" strokeWidth={6} />
          {/* fuste de la torre */}
          <path d="M470 1420 L490 920 L590 920 L610 1420 Z" fill="url(#crTorre)" stroke={K.linea} strokeWidth={10} strokeLinejoin="round" />
          {[0, 1, 2, 3].map((j) => <line key={j} x1={480 - j * 3} x2={600 + j * 3} y1={1000 + j * 110} y2={1000 + j * 110} stroke={K.linea} strokeWidth={6} />)}
          {/* reloj de madrugada (sin números) */}
          <g transform="translate(540 1110)">
            <circle r={62} fill={K.crema} stroke={K.linea} strokeWidth={8} />
            {Array.from({length: 12}, (_, j) => <line key={j} x1={Math.sin(j * 0.5236) * 46} y1={-Math.cos(j * 0.5236) * 46} x2={Math.sin(j * 0.5236) * 54} y2={-Math.cos(j * 0.5236) * 54} stroke={K.linea} strokeWidth={5} />)}
            <line x1={0} y1={0} x2={34} y2={6} stroke={K.linea} strokeWidth={9} strokeLinecap="round" />
            <line x1={0} y1={0} x2={Math.sin(t * 2) * 46} y2={-Math.cos(t * 2) * 46} stroke={V} strokeWidth={6} strokeLinecap="round" />
          </g>
          {/* cabina de control con cúpula de cerebro */}
          <g transform={`translate(540 840) scale(${1 + cabina * 0.04})`}>
            <path d="M-290 -10 L290 -10 L250 110 L-250 110 Z" fill="#2A1D55" stroke={K.linea} strokeWidth={10} strokeLinejoin="round" />
            {[-3, -2, -1, 0, 1, 2].map((j) => <rect key={j} x={j * 82 + 6} y={6} width={70} height={84} rx={10} fill={CI} opacity={0.25 + 0.35 * cabina + 0.12 * Math.sin(t * 3 + j)} stroke={K.linea} strokeWidth={5} />)}
            <path d="M-300 -10 C-320 -170 -190 -260 -60 -240 C10 -300 170 -280 220 -200 C320 -190 340 -60 300 -10 Z" fill="url(#crCerebro)" stroke={K.linea} strokeWidth={10} strokeLinejoin="round" />
            {['M-230 -60 C-200 -120 -140 -90 -150 -150', 'M-80 -40 C-60 -120 20 -80 0 -180', 'M60 -60 C110 -130 150 -60 180 -150', 'M-20 -220 C40 -200 80 -230 120 -210', 'M200 -60 C240 -90 250 -40 280 -70'].map((p, j) => <path key={j} d={p} stroke="#A83A62" strokeWidth={9} fill="none" strokeLinecap="round" />)}
            <path d="M-250 -80 C-240 -160 -170 -210 -90 -210" stroke="#fff" strokeWidth={10} fill="none" strokeLinecap="round" opacity={0.5} />
            {bandera > 0 ? (
              <g transform={`translate(-58 ${150 + Math.sin(t * 3) * 3}) scale(${back(bandera)})`}>
                {[['#111', 0], ['#DD2C2C', 1], ['#F7C80A', 2]].map(([col, j]) => <path key={j as number} d={`M0 ${(j as number) * 22} Q30 ${(j as number) * 22 + Math.sin(t * 9) * 8} 60 ${(j as number) * 22} Q90 ${(j as number) * 22 - Math.sin(t * 9) * 8} 116 ${(j as number) * 22} L116 ${(j as number) * 22 + 22} Q90 ${(j as number) * 22 + 22 - Math.sin(t * 9) * 8} 60 ${(j as number) * 22 + 22} Q30 ${(j as number) * 22 + 22 + Math.sin(t * 9) * 8} 0 ${(j as number) * 22 + 22} Z`} fill={col as string} stroke={K.linea} strokeWidth={3} />)}
              </g>
            ) : null}
          </g>
          {/* el cable sube por la ladera y el fuste */}
          <Cable d="M-200 1560 C100 1500 300 1460 430 1440 L470 1420 L500 950" t={t} w={22} vel={420} color={CI} />
          {sube > 0 && sube < 1 ? (() => {
            const p = sube < 0.55 ? {x: lerp(-200, 470, sube / 0.55), y: lerp(1560, 1420, sube / 0.55)} : {x: lerp(470, 500, (sube - 0.55) / 0.45), y: lerp(1420, 950, (sube - 0.55) / 0.45)};
            return <Chispa x={p.x} y={p.y} s={1.4} t={t} i={1} />;
          })() : null}
          {cabina > 0 ? <circle cx={540} cy={800} r={200 + (1 - cabina) * 300} fill="none" stroke={CI} strokeWidth={10} opacity={cabina} /> : null}
        </Cam>
        <Vineta />
        {t < 0.15 ? <rect width={1080} height={1920} fill={VL} opacity={0.8 * (1 - t / 0.15)} /> : null}
        <rect width={1080} height={1920} fill={CI} opacity={0.7 * prog(t, tIn - 0.12, tIn)} />
      </>
    );
  }
  // Dentro de la sala de control
  const u = t - tIn;
  const llegaChispa = prog(t, tDos - 0.4, tDos);
  const despierta = ease(prog(t, tAy - 0.1, tAy + 0.3));
  const sueno = 1 - despierta;
  const encaja = easeOut(prog(t, tRen - 0.1, tRen + 0.35));
  const flash = golpe(t, tDos, 0.4);
  const pant = [{x: 540, y: 760, w: 470, h: 380, s: 1.45}, {x: 160, y: 800, w: 250, h: 270, s: 0.95}, {x: 920, y: 800, w: 250, h: 270, s: 0.95}];
  return (
    <>
      <CrDefs />
      <Cam z={lerp(1.25, 1.0, easeOut(prog(u, 0, 0.45))) * lerp(1, 1.04, prog(t, tAy, d)) + flash * 0.02} fx={540} fy={lerp(900, 960, easeOut(prog(u, 0, 0.5)))}>
        <rect x={-1200} y={-1200} width={3480} height={4400} fill="#0E0B24" />
        <rect x={-1200} y={460} width={3480} height={600} fill="#161236" />
        {Array.from({length: 8}, (_, j) => <line key={j} x1={-100 + j * 170} x2={-100 + j * 170} y1={460} y2={1060} stroke="#211B4A" strokeWidth={6} />)}
        {/* reloj de pared con luna */}
        <g transform="translate(160 560)">
          <circle r={44} fill="url(#crLuna)" stroke={K.linea} strokeWidth={6} />
          <circle cx={16} cy={-8} r={36} fill="#161236" />
          <circle r={4} fill="#fff" opacity={0} />
        </g>
        {pant.map((p, i) => {
          const on = 0.3 + 0.7 * despierta + 0.05 * Math.sin(t * 9 + i);
          return (
            <g key={i} transform={`translate(${p.x} ${p.y})`}>
              <rect x={-p.w / 2 - 18} y={-p.h / 2 - 18} width={p.w + 36} height={p.h + 36} rx={26} fill="#2A2350" stroke={K.linea} strokeWidth={10} />
              <rect x={-p.w / 2} y={-p.h / 2} width={p.w} height={p.h} rx={14} fill="url(#crPantalla)" />
              <rect x={-p.w / 2} y={-p.h / 2} width={p.w} height={p.h} rx={14} fill={despierta > 0.5 ? CI : '#3A4E7A'} opacity={0.18 + 0.2 * on} />
              {i === 0 && encaja > 0 ? (
                <g>
                  <Pieza x={lerp(-170, -48, encaja)} y={0} color={VERDE} macho s={1.05} />
                  <Pieza x={lerp(170, 48, encaja)} y={0} color={VL} macho={false} s={1.05} />
                  {encaja >= 1 ? <circle cx={150} cy={-100} r={30 * back(prog(t, tRen + 0.35, tRen + 0.55))} fill={VERDE} stroke={K.linea} strokeWidth={5} /> : null}
                </g>
              ) : (
                <g transform={`scale(${p.s}) translate(0 ${sueno * 10 + Math.sin(t * 2 + i) * 4})`} opacity={0.55 + 0.45 * on}><Cara sueno={sueno} t={t} i={i} /></g>
              )}
              {i > 0 && despierta > 0.5 ? [0, 1, 2].map((m) => <rect key={m} x={-90 + m * 64} y={60 - 50 * Math.abs(Math.sin(t * 5 + m + i))} width={40} height={50 * Math.abs(Math.sin(t * 5 + m + i)) + 20} rx={6} fill={VERDE} opacity={0.7} />) : null}
              {sueno > 0.4 ? [0, 1].map((m) => { const q = (t * 0.6 + m * 0.5 + i * 0.3) % 1; return <g key={m} transform={`translate(${p.w / 2 - 40 + q * 30} ${-p.h / 2 + 50 - q * 80})`} opacity={(1 - q) * sueno}><Txt x={0} y={0} s={40 + m * 14} c="#CFE0FF">z</Txt></g>; }) : null}
            </g>
          );
        })}
        {/* consola */}
        <path d="M-200 1080 L1280 1080 L1280 1230 L-200 1230 Z" fill="#2A1D55" stroke={K.linea} strokeWidth={10} />
        <path d="M-200 1060 L1280 1060 L1280 1100 L-200 1100 Z" fill="#3B2C6B" stroke={K.linea} strokeWidth={8} />
        {Array.from({length: 14}, (_, j) => <circle key={j} cx={60 + j * 72} cy={1150} r={16} fill={j % 3 === 0 ? K.coral : j % 3 === 1 ? VERDE : K.ambar} opacity={(despierta > 0.5 ? 0.6 : 0.2) + 0.4 * Math.abs(Math.sin(t * (3 + j % 4) + j))} stroke={K.linea} strokeWidth={4} />)}
        <rect x={-200} y={1230} width={1480} height={600} fill="url(#crSuelo)" />
        {/* el cable entra en la consola con la chispa (la dosis) */}
        <Cable d="M-200 1290 C200 1290 380 1260 540 1120" t={t} w={22} vel={420} color={CI} />
        {llegaChispa > 0 && llegaChispa < 1 ? <Chispa x={lerp(-200, 540, llegaChispa)} y={lerp(1290, 1120, llegaChispa * llegaChispa)} s={1.6} t={t} i={4} /> : null}
        {flash > 0 ? <g><circle cx={540} cy={1100} r={60 + (1 - flash) * 520} fill="none" stroke={CI} strokeWidth={14} opacity={flash} /><circle cx={540} cy={1100} r={140} fill="url(#crHalo)" opacity={flash} /></g> : null}
        {/* primer plano: tazas de café */}
        <Taza x={180} y={1350} s={1.05} t={t} />
        <Taza x={850} y={1330} s={0.92} t={t + 1} color="#F7C25A" />
        <g transform={`translate(540 1420) scale(${1 + golpe(t, tSin, 0.4) * 0.15})`} opacity={prog(t, tSin - 0.2, tSin + 0.1)}>
          <circle r={56} fill="url(#crLuna)" stroke={K.linea} strokeWidth={7} />
          <circle cx={22} cy={-10} r={46} fill="#0E0B24" />
        </g>
      </Cam>
      <FuenteG x={540} y={1520} texto="Gordji-Nejad et al., Sci Rep, 2024" k={prog(t, tDos - 0.1, tDos + 0.2)} s={1.5} />
      <Vineta />
      {u < 0.2 ? <rect width={1080} height={1920} fill={CI} opacity={0.7 * (1 - u / 0.2)} /> : null}
    </>
  );
};

// ── e5 · Las dos estaciones de filtrado (riñones) funcionan limpias; los inspectores revisan y sellan «SIN DAÑO» ──
const RINON = 'M110 -270 C-80 -300 -220 -170 -215 0 C-210 170 -80 300 110 268 C200 250 220 130 135 70 C90 38 90 -34 140 -72 C228 -136 210 -256 110 -270 Z';
const Inspector: React.FC<{x: number; y: number; s?: number; t: number; piel?: string; pelo?: string; peinado?: 0 | 1 | 2; boca?: 'feliz' | 'seria' | 'o'; mira?: P; manoD: P; manoI: P; enD?: React.ReactNode; enI?: React.ReactNode; cabeza?: number; esteto?: boolean; anda?: number}> = ({x, y, s = 1, t, piel = K.piel, pelo = K.pelo, peinado = 0, boca = 'feliz', mira = {x: 0, y: 0}, manoD, manoI, enD, enI, cabeza = 0, esteto = false, anda = 0}) => {
  const paso = Math.sin(t * 12) * anda;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx={0} cy={470} rx={130} ry={20} fill="#000" opacity={0.4} />
      {[-1, 1].map((l) => <g key={l}><line x1={l * 40} y1={340} x2={l * 44 + paso * l * 30} y2={450} stroke={K.linea} strokeWidth={46} strokeLinecap="round" /><line x1={l * 40} y1={340} x2={l * 44 + paso * l * 30} y2={450} stroke="#2E2A48" strokeWidth={32} strokeLinecap="round" /><ellipse cx={l * 54 + paso * l * 30} cy={462} rx={44} ry={20} fill="#1B1730" stroke={K.linea} strokeWidth={6} /></g>)}
      <path d="M-88 64 Q-112 70 -116 120 L-134 370 L134 370 L116 120 Q112 70 88 64 Z" fill="#F7F8FC" stroke={K.linea} strokeWidth={9} strokeLinejoin="round" />
      <path d="M-30 64 L0 160 L30 64" fill="#C9D6E8" stroke={K.linea} strokeWidth={6} strokeLinejoin="round" />
      <line x1={0} y1={160} x2={0} y2={368} stroke="#B9C2D6" strokeWidth={6} />
      <rect x={40} y={190} width={56} height={14} rx={6} fill={V} />
      {esteto ? <path d="M-50 70 Q-70 200 -10 230 Q40 240 50 200 Q60 150 40 70" stroke="#3B2C6B" strokeWidth={9} fill="none" /> : null}
      {esteto ? <circle cx={-10} cy={236} r={16} fill="url(#crMetal)" stroke={K.linea} strokeWidth={5} /> : null}
      {[{S: {x: -92, y: 100}, M: manoI, o: enI}, {S: {x: 92, y: 100}, M: manoD, o: enD}].map((b, j) => {
        const E2 = lerpP(b.S, b.M, 0.5);
        const Eo: P = {x: E2.x + (j ? 30 : -30), y: E2.y + 30};
        return (
          <g key={j}>
            <path d={`M${b.S.x} ${b.S.y} L${Eo.x} ${Eo.y} L${b.M.x} ${b.M.y}`} stroke={K.linea} strokeWidth={52} fill="none" strokeLinecap="round" strokeLinejoin="round" />
            <path d={`M${b.S.x} ${b.S.y} L${Eo.x} ${Eo.y} L${b.M.x} ${b.M.y}`} stroke="#F7F8FC" strokeWidth={36} fill="none" strokeLinecap="round" strokeLinejoin="round" />
            {b.o ? <g transform={`translate(${b.M.x} ${b.M.y})`}>{b.o}</g> : null}
            <circle cx={b.M.x} cy={b.M.y} r={22} fill={piel} stroke={K.linea} strokeWidth={6} />
          </g>
        );
      })}
      <g transform={`rotate(${cabeza} 0 50)`}><Cabeza x={0} y={0} s={1.45} piel={piel} pelo={pelo} peinado={peinado} boca={boca} mira={mira} cuerpo={false} /></g>
    </g>
  );
};
const Lupa: React.FC<{t: number}> = ({t}) => (
  <g transform={`rotate(${-30 + Math.sin(t * 4) * 6})`}>
    <rect x={-10} y={0} width={20} height={90} rx={8} fill="#3B2C6B" stroke={K.linea} strokeWidth={5} transform="rotate(180)" />
    <circle cx={0} cy={-130} r={58} fill={CI} opacity={0.3} stroke={K.linea} strokeWidth={10} />
    <circle cx={0} cy={-130} r={58} fill="none" stroke="url(#crMetal)" strokeWidth={6} />
    <path d="M-30 -150 Q-20 -170 0 -172" stroke="#fff" strokeWidth={7} fill="none" strokeLinecap="round" />
  </g>
);
const Portapapeles: React.FC<{t: number; marcas: number}> = ({t, marcas}) => (
  <g transform={`rotate(${-8 + Math.sin(t * 2) * 2})`}>
    <rect x={-80} y={-110} width={160} height={210} rx={14} fill="#B07A44" stroke={K.linea} strokeWidth={7} />
    <rect x={-64} y={-90} width={128} height={176} rx={6} fill="#fff" />
    <rect x={-30} y={-124} width={60} height={30} rx={8} fill="url(#crMetal)" stroke={K.linea} strokeWidth={5} />
    {[0, 1, 2].map((m) => <g key={m}><line x1={-20} x2={50} y1={-54 + m * 46} y2={-54 + m * 46} stroke="#B9C2D6" strokeWidth={8} strokeLinecap="round" />{m < marcas ? <path d={`M-52 ${-56 + m * 46} l10 12 l18 -22`} stroke="#1FAE6A" strokeWidth={8} fill="none" strokeLinecap="round" strokeLinejoin="round" /> : <rect x={-54} y={-66 + m * 46} width={22} height={22} rx={4} fill="none" stroke="#B9C2D6" strokeWidth={4} />}</g>)}
  </g>
);

const EscRinones: React.FC<E> = ({t, d, c}) => {
  const tSan = c('sanas'), tEst = c('estudios'), tNo = c('no'), tDa = c('daño'), tRi = c('riñones');
  const entra1 = easeOut(prog(t, 0, 0.7)), entra2 = easeOut(prog(t, 0.1, 0.8));
  const marcas = Array.from({length: 3}, (_, m) => m).filter((m) => t > tNo + m * 0.18).length;
  const brilla = golpe(t, tRi, 0.6) + 0.3 * prog(t, tDa, d);
  const lupaX = lerp(-40, 140, 0.5 + 0.5 * Math.sin((t - tEst) * 3));
  return (
    <>
      <CrDefs />
      <Cam z={lerp(1.14, 1.0, easeOut(prog(t, 0, 0.6))) * lerp(1, 1.04, prog(t, 0.6, d))} fx={540} fy={lerp(900, 980, easeOut(prog(t, 0, 0.8)))}>
        <rect x={-1200} y={-1200} width={3480} height={4400} fill="#0D1526" />
        <rect x={-1200} y={460} width={3480} height={700} fill="#12203A" />
        {Array.from({length: 12}, (_, j) => <rect key={j} x={-200 + j * 130} y={470} width={110} height={680} fill="#152745" stroke="#0A1424" strokeWidth={5} />)}
        <rect x={-1200} y={1160} width={3480} height={1400} fill="url(#crSuelo)" />
        <line x1={-1200} x2={2280} y1={1160} y2={1160} stroke={CI} strokeOpacity={0.35} strokeWidth={5} />
        {/* tuberías: entra agua por fuera, sale limpia al tanque central */}
        <Cable d="M-200 700 L120 700" t={t} w={34} vel={300} color={CI} />
        <Cable d="M1280 700 L960 700" t={t} w={34} vel={300} color={CI} />
        <Cable d="M410 830 L540 830 L540 1140" t={t} w={30} vel={300} color={CI} />
        <Cable d="M670 830 L540 830" t={t} w={30} vel={300} color={CI} />
        <g transform="translate(540 1200)">
          <rect x={-150} y={-60} width={300} height={170} rx={30} fill="#1C3456" stroke={K.linea} strokeWidth={9} />
          <rect x={-130} y={-40 + 30 * (1 - prog(t, 0, d))} width={260} height={130 - 30 * (1 - prog(t, 0, d))} rx={20} fill={CI} opacity={0.45} />
          {Array.from({length: 5}, (_, j) => { const q = (t * 0.8 + j / 5) % 1; return <circle key={j} cx={-90 + j * 45} cy={90 - q * 120} r={7} fill="#fff" opacity={0.6 * (1 - q)} />; })}
        </g>
        {[{x: 300, sx: -1}, {x: 780, sx: 1}].map((r, i) => (
          <g key={i} transform={`translate(${r.x} 820) scale(${r.sx * 0.98 * (1 + Math.sin(t * 3 + i) * 0.01 + brilla * 0.03)} ${0.98 * (1 + Math.sin(t * 3 + i) * 0.01)})`}>
            <path d={RINON} fill={VERDE} opacity={0.25 * brilla} transform="scale(1.08)" />
            <path d={RINON} fill="url(#crRinon)" stroke={K.linea} strokeWidth={11} strokeLinejoin="round" />
            <clipPath id={`crRi${i}`}><path d={RINON} /></clipPath>
            <g clipPath={`url(#crRi${i})`}>
              {Array.from({length: 7}, (_, j) => <path key={j} d={`M-200 ${-210 + j * 70} C-120 ${-250 + j * 70} -60 ${-170 + j * 70} 40 ${-210 + j * 70} S120 ${-180 + j * 70} 160 ${-200 + j * 70}`} stroke="#F2A3B6" strokeWidth={14} fill="none" opacity={0.55} />)}
              {Array.from({length: 7}, (_, j) => <path key={j} d={`M-200 ${-210 + j * 70} C-120 ${-250 + j * 70} -60 ${-170 + j * 70} 40 ${-210 + j * 70} S120 ${-180 + j * 70} 160 ${-200 + j * 70}`} stroke={CI} strokeWidth={6} fill="none" strokeDasharray="14 40" strokeDashoffset={-t * 160 - j * 20} />)}
            </g>
            <path d="M40 -230 C-60 -240 -160 -150 -170 -40" stroke="#fff" strokeWidth={12} fill="none" strokeLinecap="round" opacity={0.4} />
            {/* manómetro de la estación */}
            <g transform={`translate(-40 -150) scale(${r.sx} 1)`}>
              <circle r={46} fill={K.crema} stroke={K.linea} strokeWidth={7} />
              <path d="M-34 10 A36 36 0 0 1 34 10" stroke={VERDE} strokeWidth={10} fill="none" />
              <line x1={0} y1={0} x2={Math.sin(0.4 + Math.sin(t * 4 + i) * 0.15) * 34} y2={-Math.cos(0.4 + Math.sin(t * 4 + i) * 0.15) * 34} stroke={K.linea} strokeWidth={6} strokeLinecap="round" />
              <circle r={7} fill={K.linea} />
            </g>
            {[0, 1, 2, 3, 4, 5].map((j) => <circle key={j} cx={Math.cos(j * 1.05) * 190 - 20} cy={Math.sin(j * 1.05) * 250} r={9} fill="url(#crMetal)" stroke={K.linea} strokeWidth={3} />)}
          </g>
        ))}
        {/* gotas limpias que salen de cada estación */}
        {Array.from({length: 10}, (_, j) => { const q = (t * 0.9 + j / 10) % 1; const p = q < 0.5 ? {x: lerp(j % 2 ? 670 : 410, 540, q * 2), y: 830} : {x: 540, y: lerp(830, 1140, (q - 0.5) * 2)}; return <path key={j} d="M0 -16 C10 -2 12 8 0 14 C-12 8 -10 -2 0 -16 Z" transform={`translate(${p.x} ${p.y}) scale(1.4)`} fill={CI} stroke={K.linea} strokeWidth={3} />; })}
        {/* inspectores */}
        <Inspector x={lerp(-260, 210, entra1)} y={1030} s={0.9} t={t} anda={1 - entra1} pelo="#5A3A22" boca={t > tDa ? 'feliz' : 'seria'} mira={{x: 0.6, y: -0.6}} cabeza={Math.sin(t * 3) * 3} manoD={{x: 150, y: -10 + Math.sin(t * 5) * 6}} manoI={{x: -110, y: 230}} enD={<g transform={`translate(${t > tEst ? lupaX - 60 : 0} 0)`}><Lupa t={t} /></g>} />
        <Inspector x={lerp(1340, 870, entra2)} y={1030} s={0.9} t={t} anda={1 - entra2} piel="#C98557" pelo="#1B1B1B" peinado={1} boca={t > tDa ? 'feliz' : 'o'} mira={{x: -0.5, y: 0.2}} cabeza={t > tDa ? Math.sin(t * 10) * 6 : 0} manoD={{x: 110, y: 230}} manoI={{x: -120, y: 120}} enI={<Portapapeles t={t} marcas={marcas} />} />
        <Sello t={t} t0={tDa} x={540} y={1000} texto="SIN DAÑO" color={VERDE} r={-7} s={1.45} />
        {t > tSan && t < tSan + 0.5 ? <circle cx={540} cy={820} r={300 + (t - tSan) * 400} fill="none" stroke={VERDE} strokeWidth={8} opacity={1 - (t - tSan) * 2} /> : null}
      </Cam>
      <FuenteG x={540} y={470} texto="Antonio et al., JISSN, 2021" k={prog(t, tEst - 0.1, tEst + 0.2)} s={1.75} />
      <Vineta />
    </>
  );
};

// Miniatura del gancho (la cucharada cayendo en el vaso) para el envío y el CTA
const MiniVaso: React.FC<{t: number}> = ({t}) => (
  <g>
    <rect x={-90} y={-150} width={180} height={300} fill="#170C38" />
    <path d="M-60 -20 L-48 120 Q0 132 48 120 L60 -20 Z" fill="#4A4AB8" opacity={0.7} />
    {Array.from({length: 8}, (_, i) => { const a = t * 3 + i * 0.8; return <circle key={i} cx={Math.cos(a) * 34} cy={60 + Math.sin(a) * 12} r={6} fill={i % 2 ? CI : '#fff'} />; })}
    {Array.from({length: 6}, (_, i) => { const q = (t * 1.5 + i / 6) % 1; return <rect key={i} x={6 + Math.sin(i) * 6} y={-90 + q * 80} width={7} height={7} fill="#fff" />; })}
    <path d="M-66 -40 L-50 124 Q0 138 50 124 L66 -40" fill="none" stroke="#E6ECFF" strokeWidth={6} />
    <path d="M-80 -110 L10 -96 Q40 -100 44 -86 Q30 -70 6 -80 L-80 -94 Z" fill="#C9CED6" stroke={K.linea} strokeWidth={4} />
  </g>
);

// ── e6 · Calu envía el reel al amigo que aparta el bote asustado; al llegar, la calavera imaginaria se cae ──
const EscEnvia: React.FC<E> = ({t, d, c, f}) => {
  const tEnv = c('Envíaselo'), tAm = c('amigo'), tCree = c('cree'), tDa = c('daña'), tRi = c('riñones');
  const t0 = tEnv + 0.05, t1 = tAm + 0.25;
  const levanta = easeOut(prog(t, 0, 0.35));
  const empuja = ease(prog(t, 0.1, 0.6)) - 0.3 * ease(prog(t, tRi, tRi + 0.4));
  const cae = easeIn(prog(t, tDa + 0.05, tDa + 0.6));
  const alivio = t > tRi;
  const susto = Math.sin(t * 40) * 3 * (1 - (alivio ? 1 : 0));
  return (
    <>
      <CrDefs />
      <Cam z={lerp(1.15, 1.0, easeOut(prog(t, 0, 0.5))) * lerp(1, 1.04, prog(t, 0.5, d))} fx={540} fy={lerp(1000, 960, easeOut(prog(t, 0, 0.5)))}>
        <Noche t={t} horizonte={1200} luna={{x: 900, y: 560}} ventanas={0.7} />
        <rect x={-1200} y={1200} width={3480} height={1400} fill="url(#crSuelo)" />
        {/* mesa del amigo */}
        <rect x={500} y={1190} width={700} height={36} rx={12} fill="#7A4A8E" stroke={K.linea} strokeWidth={8} />
        <rect x={520} y={1226} width={660} height={360} fill="#3B2050" stroke={K.linea} strokeWidth={8} />
        <Bote x={lerp(700, 600, empuja)} y={1080} s={0.95} r={lerp(0, -8, empuja) + susto * 0.3} />
        {/* el amigo */}
        <g transform={`translate(${susto} 0)`}>
          <path d="M680 1200 Q690 1020 790 1000 Q890 1020 900 1200 Z" fill="#E0703E" stroke={K.linea} strokeWidth={9} />
          <path d={`M720 1040 L${lerp(700, 640, empuja)} 1110`} stroke={K.linea} strokeWidth={46} strokeLinecap="round" /><path d={`M720 1040 L${lerp(700, 640, empuja)} 1110`} stroke="#E0703E" strokeWidth={30} strokeLinecap="round" />
          <circle cx={lerp(700, 650, empuja)} cy={1110} r={24} fill="#F0B48C" stroke={K.linea} strokeWidth={6} />
          <path d="M860 1060 L930 1010" stroke={K.linea} strokeWidth={46} strokeLinecap="round" /><path d="M860 1060 L930 1010" stroke="#E0703E" strokeWidth={30} strokeLinecap="round" />
          {t > t1 ? <g transform="translate(930 1000)"><MovilMini id="crMA" luz={golpe(t, t1, 0.5)} r={14} s={0.85}><MiniReel id="crMRa"><MiniVaso t={t} /></MiniReel></MovilMini></g> : null}
          <circle cx={930} cy={1010} r={24} fill="#F0B48C" stroke={K.linea} strokeWidth={6} />
          <Cabeza x={790} y={880} s={2.3} piel="#F0B48C" pelo="#7A3B12" peinado={1} boca={alivio ? 'feliz' : 'o'} mira={t > t1 ? {x: 1, y: 0.6} : {x: -0.8, y: 0.4}} cuerpo={false} />
          {!alivio ? <path d="M740 840 Q750 800 760 840 Z" fill={CI} opacity={0.8} /> : null}
        </g>
        {/* bocadillo con la calavera imaginaria */}
        <g opacity={1 - prog(cae, 0.6, 1)}>
          <circle cx={735} cy={760} r={14} fill={K.crema} stroke={K.linea} strokeWidth={5} />
          <circle cx={705} cy={712} r={22} fill={K.crema} stroke={K.linea} strokeWidth={5} />
          <g transform={`translate(640 590) scale(${back(prog(t, 0, 0.3)) * (1 - cae * 0.6)})`}>
            <ellipse rx={150} ry={112} fill={K.crema} stroke={K.linea} strokeWidth={8} />
          </g>
        </g>
        <g transform={`translate(640 ${590 + cae * 800}) rotate(${cae * 200 + Math.sin(t * 8) * 5 * (1 - cae)}) scale(${back(prog(t, 0, 0.3))})`}>
          <path d="M-58 10 C-62 -60 62 -60 58 10 C58 34 40 40 36 56 L-36 56 C-40 40 -58 34 -58 10 Z" fill="#fff" stroke={K.linea} strokeWidth={7} strokeLinejoin="round" />
          <ellipse cx={-24} cy={2} rx={17} ry={19} fill={K.linea} /><ellipse cx={24} cy={2} rx={17} ry={19} fill={K.linea} />
          <path d="M0 22 L-8 36 L8 36 Z" fill={K.linea} />
          {[-20, -6, 8, 22].map((x) => <line key={x} x1={x} y1={46} x2={x} y2={60} stroke={K.linea} strokeWidth={5} />)}
        </g>
        {/* Calu envía */}
        <g transform="translate(250 1560) scale(0.92)">
          <CaluCuerpo frame={f} manoD={{x: lerp(160, 120, levanta), y: lerp(-420, -660, levanta)}} manoI={{x: -150, y: -420 + Math.sin(t * 4) * 10}} boca={alivio ? 'feliz' : 'sonrisa'} cejas={t > tCree ? 0.6 : 0.2} mira={{x: 1, y: -0.3}} cabeza={4}
            enManoD={<MovilMini id="crMC" luz={golpe(t, t0, 0.4)} enviado={t > t0 + 0.2} r={-6} s={1.45}><MiniReel id="crMRc"><MiniVaso t={t} /></MiniReel></MovilMini>} />
        </g>
        <EnvioVuela t={t} t0={t0} t1={t1} de={{x: 380, y: 860}} a={{x: 930, y: 940}} alto={380} s0={0.9} s1={0.55} color={VL} rotulo="CREE QUE DAÑA" tRotulo={tCree} rotuloPos={{x: 540, y: 470}} rotuloColor={V}>
          <MiniReel id="crMRv"><MiniVaso t={t} /></MiniReel>
        </EnvioVuela>
        {alivio ? [0, 1, 2].map((j) => { const q = prog(t, tRi + j * 0.1, tRi + 0.5 + j * 0.1); return q > 0 && q < 1 ? <Chispa key={j} x={760 + (j - 1) * 90} y={800 - q * 140} s={0.8} t={t} i={j} /> : null; }) : null}
      </Cam>
      <Vineta />
    </>
  );
};

// ── e7 · Calu enseña la hoja de análisis a la médica; ella asiente y anota ──
const Hoja: React.FC<{t: number; marca: number}> = ({t, marca}) => (
  <g transform="translate(70 -300)">
    <rect x={-150} y={-200} width={300} height={400} rx={14} fill="#fff" stroke={K.linea} strokeWidth={8} />
    <rect x={-150} y={-200} width={300} height={56} rx={14} fill={V} />
    {Array.from({length: 7}, (_, j) => (
      <g key={j}>
        <rect x={-120} y={-118 + j * 44} width={110} height={14} rx={7} fill="#C9CED9" />
        <rect x={20} y={-118 + j * 44} width={50 + rnd(j, 4) * 50} height={14} rx={7} fill={j === 4 ? V : '#8E9AB0'} />
      </g>
    ))}
    {marca > 0 ? <rect x={-136} y={-118 + 4 * 44 - 14} width={272} height={42} rx={10} fill="none" stroke={K.coral} strokeWidth={6} opacity={marca} /> : null}
    {marca > 0 ? (
      <g transform={`translate(160 ${-118 + 4 * 44 + 6}) scale(${back(marca)}) rotate(${Math.sin(t * 6) * 8})`}>
        <circle r={44} fill={K.coral} stroke={K.linea} strokeWidth={7} />
        <Txt x={0} y={22} s={64} c="#fff">?</Txt>
      </g>
    ) : null}
  </g>
);

const EscMedico: React.FC<E> = ({t, d, c, f}) => {
  const tAn = c('análisis'), tAv = c('avisa'), tMed = c('médico');
  const ensena = easeOut(prog(t, tAn - 0.35, tAn + 0.05));
  const marca = prog(t, tAn + 0.1, tAn + 0.35);
  const senala = ease(prog(t, tAv - 0.2, tAv + 0.15));
  const asiente = t > tAv ? Math.sin((t - tAv) * 14) * 7 * (1 - prog(t, tMed + 0.4, d)) : 0;
  const escribe = prog(t, tMed - 0.1, d);
  return (
    <>
      <CrDefs />
      <Cam z={lerp(1.12, 1.0, easeOut(prog(t, 0, 0.5))) * lerp(1, 1.04, prog(t, 0.5, d))} fx={540} fy={970}>
        <rect x={-1200} y={-1200} width={3480} height={4400} fill="#151A33" />
        <rect x={-1200} y={460} width={3480} height={900} fill="#1E2547" />
        {/* ventana con la central de noche */}
        <g>
          <clipPath id="crVent"><rect x={360} y={480} width={360} height={300} rx={16} /></clipPath>
          <g clipPath="url(#crVent)"><g transform="translate(360 480) scale(0.33)"><Noche t={t} horizonte={800} ventanas={0.9} /></g></g>
          <rect x={360} y={480} width={360} height={300} rx={16} fill="none" stroke={K.linea} strokeWidth={12} />
          <line x1={540} x2={540} y1={480} y2={780} stroke={K.linea} strokeWidth={8} />
        </g>
        <g transform="translate(890 560)"><rect x={-26} y={-70} width={52} height={140} rx={10} fill={VERDE} stroke={K.linea} strokeWidth={6} /><rect x={-70} y={-26} width={140} height={52} rx={10} fill={VERDE} stroke={K.linea} strokeWidth={6} /></g>
        <rect x={-1200} y={1360} width={3480} height={1400} fill="url(#crSuelo)" />
        {/* la médica */}
        <Inspector x={870} y={800} s={1.25} t={t} piel="#B9764A" pelo="#2A1A12" peinado={2} boca="feliz" mira={{x: -0.8, y: 0.4}} cabeza={asiente} esteto manoI={{x: -110, y: 170}} manoD={{x: 60 + Math.sin(t * 30) * 8 * escribe, y: 190}}
          enI={<g><rect x={-60} y={-90} width={130} height={170} rx={12} fill="#B07A44" stroke={K.linea} strokeWidth={6} /><rect x={-48} y={-74} width={106} height={140} rx={5} fill="#fff" />{[0, 1, 2].map((m) => <path key={m} d={`M-36 ${-50 + m * 40} q12 -12 24 0 t24 0 t24 0`} stroke="#3B2C6B" strokeWidth={5} fill="none" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - clamp(escribe * 3 - m)} />)}</g>} />
        {/* mostrador con el bote */}
        <rect x={-200} y={1330} width={1480} height={40} rx={12} fill="#7A4A8E" stroke={K.linea} strokeWidth={8} />
        <rect x={-200} y={1370} width={1480} height={400} fill="#3B2050" stroke={K.linea} strokeWidth={8} />
        <Bote x={560} y={1218} s={0.95} r={senala > 0.5 ? Math.sin(t * 12) * 3 : 0} />
        {senala > 0.5 ? <circle cx={560} cy={1210} r={120 + golpe(t, tAv + 0.15, 0.5) * 30} fill="none" stroke={V} strokeWidth={8} opacity={0.6 * golpe(t, tAv + 0.15, 0.6) + 0.2} /> : null}
        {/* Calu */}
        <g transform="translate(230 1560) scale(0.9)">
          <CaluCuerpo frame={f} manoD={{x: lerp(150, 190, ensena), y: lerp(-420, -640, ensena)}} manoI={lerpP({x: -150, y: -420}, {x: 150, y: -300}, senala)} boca={t > tMed ? 'feliz' : 'o'} cejas={t < tAv ? 0.7 : 0.2} mira={{x: 1, y: 0}} cabeza={5}
            enManoD={<g transform={`scale(${lerp(0.5, 1.15, ensena)})`}><Hoja t={t} marca={marca} /></g>} />
        </g>
      </Cam>
      <Vineta />
    </>
  );
};

// ── Comida real dibujada (para el plato grande y el plan de la semana) ──
const Huevo: React.FC<{x: number; y: number; s?: number; r?: number}> = ({x, y, s = 1, r = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <path d="M-62 -10 C-70 -52 -20 -66 6 -58 C40 -70 74 -40 64 -2 C72 34 40 62 4 56 C-36 66 -72 36 -62 -10 Z" fill="#fff" stroke={K.linea} strokeWidth={6} strokeLinejoin="round" />
    <circle cx={2} cy={-2} r={26} fill="#FFB52E" stroke={K.linea} strokeWidth={5} />
    <circle cx={-6} cy={-10} r={8} fill="#FFE29A" />
  </g>
);
const Brocoli: React.FC<{x: number; y: number; s?: number; r?: number}> = ({x, y, s = 1, r = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <path d="M-10 10 L-14 50 L14 50 L10 10 Z" fill="#9BD46A" stroke={K.linea} strokeWidth={5} strokeLinejoin="round" />
    {[[-26, -4, 24], [0, -22, 28], [26, -4, 24], [-12, 10, 20], [14, 10, 20]].map(([cx, cy, rr], i) => <circle key={i} cx={cx} cy={cy} r={rr} fill={i % 2 ? '#3FA64A' : '#2E8B3E'} stroke={K.linea} strokeWidth={5} />)}
    <circle cx={-6} cy={-30} r={6} fill="#7FD07A" />
  </g>
);
const Legumbres: React.FC<{x: number; y: number; s?: number; color?: string}> = ({x, y, s = 1, color = '#9A5A2A'}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {Array.from({length: 22}, (_, i) => <ellipse key={i} cx={(rnd(i, 31) - 0.5) * 120} cy={(rnd(i, 32) - 0.5) * 80} rx={12} ry={9} fill={i % 4 ? color : '#C77A3A'} stroke={K.linea} strokeWidth={3} transform={`rotate(${rnd(i, 33) * 180} ${(rnd(i, 31) - 0.5) * 120} ${(rnd(i, 32) - 0.5) * 80})`} />)}
  </g>
);
const Arroz: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse rx={74} ry={52} fill="#FBF7EC" stroke={K.linea} strokeWidth={5} />
    {Array.from({length: 16}, (_, i) => <ellipse key={i} cx={(rnd(i, 41) - 0.5) * 110} cy={(rnd(i, 42) - 0.5) * 70} rx={7} ry={3} fill="#E2DCC8" transform={`rotate(${rnd(i, 43) * 180} ${(rnd(i, 41) - 0.5) * 110} ${(rnd(i, 42) - 0.5) * 70})`} />)}
  </g>
);
const Tomate: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <circle r={30} fill="#E8402E" stroke={K.linea} strokeWidth={5} />
    <circle r={20} fill="#F26A52" /><circle cx={-8} cy={-4} r={4} fill="#FFE29A" /><circle cx={8} cy={4} r={4} fill="#FFE29A" /><circle cx={2} cy={-12} r={4} fill="#FFE29A" />
  </g>
);
// Plato pequeño con comida (icono del plan)
const PlatoMini: React.FC<{tipo: number; s?: number}> = ({tipo, s = 1}) => (
  <g transform={`scale(${s})`}>
    <circle r={52} fill="#FBF6EA" stroke={K.linea} strokeWidth={5} />
    <circle r={40} fill="#EFE5CE" />
    {tipo === 0 ? <g><Huevo x={-8} y={-4} s={0.48} /><Brocoli x={22} y={16} s={0.42} /></g> : null}
    {tipo === 1 ? <g><Legumbres x={0} y={0} s={0.55} /><Tomate x={20} y={-16} s={0.45} /></g> : null}
    {tipo === 2 ? <g><Arroz x={-8} y={4} s={0.45} /><Brocoli x={22} y={-8} s={0.4} /></g> : null}
    {tipo === 3 ? <g><Legumbres x={-4} y={4} s={0.55} color="#E0B24A" /><Brocoli x={20} y={-14} s={0.38} /></g> : null}
    {tipo === 4 ? <g><path d="M-30 -8 Q0 -30 34 -6 Q8 14 -30 -8 Z" fill="#F2A878" stroke={K.linea} strokeWidth={4} /><Arroz x={0} y={20} s={0.35} /></g> : null}
    {tipo === 5 ? <g><Huevo x={-10} y={-6} s={0.45} /><Tomate x={20} y={16} s={0.5} /></g> : null}
    {tipo === 6 ? <g><Legumbres x={-6} y={-4} s={0.5} color="#EFE6D2" /><Tomate x={22} y={14} s={0.42} /></g> : null}
  </g>
);

// ── e8 · «Pero es un extra»: la cucharita diminuta; entra el gran plato de comida real y los cimientos son platos ──
const EscBase: React.FC<E> = ({t, d, c}) => {
  const tEx = c('extra'), tBa = c('base'), tCo = c('comida'), tRe = c('real');
  const abre = ease(prog(t, tEx + 0.15, tBa + 0.15));
  const plato = easeOut(prog(t, tEx + 0.2, tBa));
  const cimiento = (i: number) => easeOut(prog(t, tBa + 0.05 + i * 0.07, tBa + 0.35 + i * 0.07));
  const pop = (i: number) => back(prog(t, tCo - 0.25 + i * 0.1, tCo + 0.05 + i * 0.1));
  const comida = [
    {k: 0, el: <Huevo x={-70} y={-80} s={1.1} r={-10} />}, {k: 1, el: <Huevo x={60} y={-96} s={0.95} r={14} />},
    {k: 2, el: <Legumbres x={-80} y={60} s={1.1} />}, {k: 3, el: <Arroz x={70} y={50} s={1.0} />},
    {k: 4, el: <Brocoli x={-10} y={-10} s={1.1} />}, {k: 5, el: <Tomate x={120} y={-20} s={1.0} />}, {k: 6, el: <Brocoli x={20} y={110} s={0.9} r={20} />},
  ];
  return (
    <>
      <CrDefs />
      <Cam z={lerp(3.3, 1.0, abre)} fx={lerp(880, 540, abre)} fy={lerp(610, 960, abre)}>
        <Noche t={t} horizonte={560} ventanas={0.8} />
        <rect x={-1200} y={560} width={3480} height={800} fill="#1C1036" />
        {Array.from({length: 8}, (_, i) => <line key={i} x1={540 + (i - 4) * 60} y1={560} x2={540 + (i - 4) * 360} y2={1340} stroke={VL} strokeOpacity={0.1} strokeWidth={4} />)}
        {/* corte del suelo: los cimientos son platos apilados */}
        <rect x={-1200} y={1340} width={3480} height={1400} fill="url(#crTierra)" />
        <line x1={-1200} x2={2280} y1={1340} y2={1340} stroke={VL} strokeWidth={6} opacity={0.5} />
        {Array.from({length: 9}, (_, i) => {
          const fila = Math.floor(i / 5), col = i % 5, k = cimiento(i);
          const x = 130 + col * 205 + (fila ? 102 : 0), y = 1400 + fila * 80;
          return k > 0 ? (
            <g key={i} transform={`translate(${x} ${y + (1 - k) * 200}) scale(0.38)`} opacity={k}>
              <path d="M-250 0 C-244 96 -150 132 0 132 C150 132 244 96 250 0 Z" fill="#FBF6EA" stroke={K.linea} strokeWidth={14} />
              <ellipse rx={250} ry={70} fill="#FBF6EA" stroke={K.linea} strokeWidth={14} />
              <ellipse cy={6} rx={200} ry={46} fill={['#E8402E', '#3FA64A', '#9A5A2A', '#FFB52E', '#E0B24A'][i % 5]} opacity={0.85} />
            </g>
          ) : null;
        })}
        {/* el gran plato de comida real */}
        <g transform={`translate(${lerp(-700, 520, plato)} 950) rotate(${(1 - plato) * -30}) scale(1.0 0.86)`}>
          <ellipse cx={20} cy={40} rx={450} ry={440} fill="#000" opacity={0.35} />
          <circle r={430} fill="#FBF6EA" stroke={K.linea} strokeWidth={12} />
          <circle r={392} fill="none" stroke={V} strokeWidth={9} />
          <circle r={336} fill="#EFE5CE" stroke={K.linea} strokeWidth={7} />
          <path d="M-360 -200 A420 420 0 0 1 -110 -400" stroke="#fff" strokeWidth={20} fill="none" strokeLinecap="round" opacity={0.6} />
          <g transform="scale(2.0)">
            {comida.map((m) => { const q = pop(m.k); return q > 0 ? <g key={m.k} transform={`scale(${q})`} opacity={clamp(q)}>{m.el}</g> : null; })}
          </g>
          {t > tRe ? <circle r={440 + golpe(t, tRe, 0.5) * 40} fill="none" stroke={VERDE} strokeWidth={10} opacity={golpe(t, tRe, 0.6)} /> : null}
        </g>
        {/* la cucharita, diminuta, bajo un foco */}
        <g opacity={1 - abre * 0.7}>
          <path d={`M${880 - 30} 380 L${880 - 150} 680 L${880 + 150} 680 L${880 + 30} 380 Z`} fill="#FFF3C4" opacity={0.12 + 0.03 * Math.sin(t * 9)} />
          <ellipse cx={880} cy={672} rx={150} ry={26} fill="#FFF3C4" opacity={0.25} />
          {Array.from({length: 8}, (_, i) => { const q = (t * 0.5 + rnd(i, 51)) % 1; return <circle key={i} cx={820 + rnd(i, 52) * 120} cy={660 - q * 260} r={2.5} fill="#FFF3C4" opacity={0.7 * (1 - q)} />; })}
        </g>
        <g transform={`translate(${lerp(880, 930, abre)} ${lerp(640, 560, abre)})`}>
          <Cuchara x={0} y={0} r={-14 + Math.sin(t * 3) * 4} s={0.32} polvo={0.8} />
          <Chispa x={10} y={-26} s={0.35 + 0.1 * Math.sin(t * 10)} t={t} i={2} />
        </g>
      </Cam>
      <Vineta />
    </>
  );
};

// ── e9 · Dentro del móvil: Caluru arma la semana; los siete días se llenan de platos de comida real ──
const SEMANA = ['Huevos y verdura', 'Lentejas guisadas', 'Arroz con brócoli', 'Garbanzos', 'Pescado y arroz', 'Tortilla y tomate', 'Alubias blancas'];
const EscPlan: React.FC<E> = ({t, d, c}) => {
  const tCal = c('Caluru'), tPlan = c('plan'), tSem = c('semana'), tCo = c('comida');
  const entra = easeOut(prog(t, 0, 0.45));
  const fila = (i: number) => prog(t, tPlan - 0.25 + i * 0.16, tPlan + 0.05 + i * 0.16);
  return (
    <>
      <CrDefs />
      <Cam z={lerp(1.08, 1.0, entra) * lerp(1, 1.03, prog(t, 0.5, d))} fx={540} fy={980}>
        <Noche t={t} px={-t * 30} horizonte={1250} luna={{x: 170, y: 540}} ventanas={0.4 + 0.6 * prog(t, tSem, tCo)} />
        <rect x={-1200} y={1250} width={3480} height={1400} fill="url(#crTierra)" />
        {Array.from({length: 8}, (_, i) => { const q = (t * 0.7 + i / 8) % 1; return <Chispa key={i} x={-60 + q * 1200} y={1300 + (i % 3) * 70} s={0.5} t={t} i={i} cian={i % 2 === 0} />; })}
        <Movil id="crMov" x={540} y={1000} s={0.96} r={lerp(-6, -2, entra)} entra={entra} titulo="Caluru" seccion="Semana" color={V} fondo="#F6F2FF" brillo={golpe(t, tCal, 0.5)} latido={golpe(t, tCal + 0.1, 0.4)}>
          {SEMANA.map((nom, i) => {
            const q = fila(i), y = -372 + i * 128;
            return (
              <g key={i}>
                <rect x={-322} y={y} width={644} height={116} rx={26} fill={q > 0 ? '#fff' : '#ECE6F8'} stroke={K.linea} strokeWidth={q > 0 ? 5 : 3} opacity={q > 0 ? 1 : 0.6} />
                <g transform={`translate(-262 ${y + 58})`}>
                  <circle r={38} fill={q > 0 ? V : '#D6CCEB'} stroke={K.linea} strokeWidth={5} />
                  <Txt x={0} y={14} s={42} c="#fff">{DIAS[i]}</Txt>
                </g>
                {q > 0 ? (
                  <g>
                    <g transform={`translate(-140 ${y + 58}) scale(${back(q)}) rotate(${Math.sin(t * 4 + i) * 5})`}><PlatoMini tipo={i} s={1.0} /></g>
                    <g opacity={clamp(q * 2)} transform={`translate(${(1 - q) * 60} 0)`}><Txt x={-70} y={y + 72} s={42} c={K.linea} a="start">{nom}</Txt></g>
                    <g transform={`translate(282 ${y + 58}) scale(${back(prog(t, tCo - 0.2 + i * 0.05, tCo + 0.1 + i * 0.05))})`}>
                      <circle r={22} fill={VERDE} stroke={K.linea} strokeWidth={4} />
                      <path d="M-9 0 L-2 8 L10 -8" stroke={K.linea} strokeWidth={5} fill="none" strokeLinecap="round" strokeLinejoin="round" />
                    </g>
                  </g>
                ) : <rect x={-180} y={y + 50} width={300} height={16} rx={8} fill="#D6CCEB" />}
              </g>
            );
          })}
        </Movil>
        {/* la cucharita queda a un lado, pequeña */}
        <g transform="translate(100 1470)">
          <Cuchara x={0} y={0} r={-70} s={0.36} polvo={0.8} />
        </g>
      </Cam>
      <Vineta />
    </>
  );
};

// ── e10 · CTA: «APP» escrito con chispas desde el primer instante; llega Caluru; el final vuelve al vaso ──
const EscCTA: React.FC<E> = ({t, d, c}) => {
  const tCom = c('comenta'), tEnv = c('envío');
  const bucle = prog(t, d - 0.45, d - 0.28);
  const latido = 1 + golpe(t, tCom, 0.35) * 0.06 + golpe(t, c('APP'), 0.35) * 0.08;
  const pBox: P = {x: 540, y: 860};
  return (
    <>
      <CrDefs />
      <Cam z={lerp(1.05, 1.0, easeOut(prog(t, 0, 0.4)))} fx={540} fy={960}>
        <Noche t={t} horizonte={1250} luna={{x: 880, y: 1080}} ventanas={1} />
        <rect x={-1200} y={1250} width={3480} height={1400} fill="url(#crTierra)" />
        {/* cables de toda la central convergen en el comentario */}
        <Cable d="M-200 1480 C200 1480 300 1200 360 1000" t={t} w={20} vel={420} color={CI} />
        <Cable d="M1280 1500 C900 1500 800 1220 720 1000" t={t} w={20} vel={420} color={VL} />
        {Array.from({length: 10}, (_, i) => {
          const q = (t * 0.9 + i / 10) % 1, izq = i % 2 === 0;
          const p = izq ? {x: lerp(-200, 360, q), y: lerp(1480, 1000, q * q)} : {x: lerp(1280, 720, q), y: lerp(1500, 1000, q * q)};
          return <Chispa key={i} x={p.x} y={p.y} s={0.7} t={t} i={i} cian={izq} />;
        })}
        {/* caja del comentario (desde el primer fotograma) */}
        <g transform={`translate(${pBox.x} ${pBox.y}) scale(${latido * 1.12})`}>
          <path d="M-330 136 L-340 230 L-250 136 Z" fill="#120A28" stroke={VL} strokeWidth={7} strokeLinejoin="round" />
          <rect x={-430} y={-150} width={860} height={300} rx={54} fill="#120A28" stroke={VL} strokeWidth={7} />
          <g transform="translate(-320 0)">
            <circle r={74} fill="#F6F2FF" stroke={K.linea} strokeWidth={7} />
            <g transform="scale(0.7)"><MiniVasoIcono t={t} /></g>
          </g>
          <circle cx={-10} cy={0} r={170} fill="url(#crHalo)" opacity={0.5 + 0.2 * Math.sin(t * 8)} />
          <Txt x={-200} y={72} s={190} c={V} a="start" ls={10}>APP</Txt>
          <Txt x={-206} y={64} s={190} c="#fff" a="start" ls={10}>APP</Txt>
          {Array.from({length: 14}, (_, i) => { const a = t * 3 + i * 0.45; return <Chispa key={i} x={-190 + ((i * 47 + t * 160) % 400)} y={-60 + Math.sin(a) * 70 + (i % 3) * 40} s={0.32} t={t} i={i} cian={i % 2 === 1} />; })}
          <g transform={`translate(345 0) scale(${1 - golpe(t, tEnv - 0.15, 0.25) * 0.25})`}>
            <circle r={58} fill={V} stroke={K.linea} strokeWidth={7} />
            <path d="M-22 -24 L28 0 L-22 24 L-13 0 Z" fill="#fff" stroke={K.linea} strokeWidth={4} strokeLinejoin="round" />
          </g>
        </g>
        <TarjetaCaluru t={t} t0={tEnv} x={540} y={1300} desde="abajo" sub="te lo envío ✓" s={1.25} color={V} />
        {t > tEnv + 0.2 ? Array.from({length: 12}, (_, i) => { const q = prog(t, tEnv + 0.2 + i * 0.03, tEnv + 0.8 + i * 0.03); const a = i * 0.52; return q > 0 && q < 1 ? <Chispa key={i} x={540 + Math.cos(a) * (120 + q * 360)} y={1300 + Math.sin(a) * (60 + q * 220)} s={0.6 * (1 - q)} t={t} i={i} /> : null; }) : null}
      </Cam>
      <Vineta />
      {/* bucle: el último medio segundo vuelve el vaso del primer fotograma */}
      {bucle > 0 ? (
        <g opacity={bucle}>
          <Cam z={1.3} fx={540} fy={1020}>
            <MundoVaso t={t - (d - 0.45)} />
          </Cam>
          <Vineta />
        </g>
      ) : null}
    </>
  );
};
const MiniVasoIcono: React.FC<{t: number}> = ({t}) => (
  <g>
    <path d="M-60 -60 L-46 70 Q0 84 46 70 L60 -60 Z" fill="#B9D4FF" stroke={K.linea} strokeWidth={7} strokeLinejoin="round" />
    <path d="M-54 -10 L-46 70 Q0 84 46 70 L54 -10 Z" fill="#4A4AB8" opacity={0.8} />
    {Array.from({length: 5}, (_, i) => { const a = t * 4 + i * 1.25; return <circle key={i} cx={Math.cos(a) * 28} cy={30 + Math.sin(a) * 10} r={7} fill={i % 2 ? CI : '#fff'} />; })}
  </g>
);

export const tramos: Tramo[] = [
  {de: 0, a: 0, C: EscVaso}, {de: 1, a: 1, C: EscRed}, {de: 2, a: 2, C: EscBaterias}, {de: 3, a: 3, C: EscCalendario},
  {de: 4, a: 4, C: EscTorre}, {de: 5, a: 5, C: EscRinones}, {de: 6, a: 6, C: EscEnvia}, {de: 7, a: 7, C: EscMedico},
  {de: 8, a: 8, C: EscBase}, {de: 9, a: 9, C: EscPlan}, {de: 10, a: 10, C: EscCTA},
];
