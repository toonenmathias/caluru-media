import React from 'react';
import {Cam, Txt, Fuente, K, back, clamp, ease, easeIn, easeOut, golpe, lerp, prog, rnd, E, P, Tramo} from '../base';
import {LuzDefs, Vol, G, Sombra, Vaho, Vin, Cara, Rot, blob, Boca} from '../luz';
import {Movil, PantallaMacros, ComentarioAPP} from '../kit';

// ═══ Reel: «La freidora de aire no fríe» · mundo: la freidora por dentro ═══
// Paleta: naranja brasa · azul agua · gris metal azulado · dorado crujiente (+ cocina nocturna azul)

const MisDefs: React.FC = () => (
  <defs>
    <linearGradient id="faPapa" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#D2AA52" /><stop offset="0.3" stopColor="#FBEAA8" /><stop offset="0.7" stopColor="#F1D27C" /><stop offset="1" stopColor="#BF923A" /></linearGradient>
    <linearGradient id="faPapaD" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#A85A16" /><stop offset="0.3" stopColor="#F4B650" /><stop offset="0.7" stopColor="#E39A30" /><stop offset="1" stopColor="#954C12" /></linearGradient>
    <linearGradient id="faCorteP" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFF6CF" /><stop offset="1" stopColor="#F2D688" /></linearGradient>
    <G id="faAgua" cx="34%" cy="30%" r="80%" c={[[0, '#F2FBFF'], [0.35, '#9EDCF8'], [0.8, '#3D9EDC'], [1, '#1F6EAE']]} />
    <G id="faVapor" cx="50%" cy="50%" r="50%" c={[[0, '#FFFFFF', 0.85], [0.6, '#E8F6FF', 0.4], [1, '#E8F6FF', 0]]} />
    <linearGradient id="faMetal" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#4E5864" /><stop offset="0.35" stopColor="#AEB9C4" /><stop offset="0.6" stopColor="#8794A2" /><stop offset="1" stopColor="#3C444E" /></linearGradient>
    <G id="faRejilla" cx="45%" cy="40%" r="70%" c={[[0, '#C9D2DB'], [0.6, '#8E9AA7'], [1, '#4A535E']]} />
    <linearGradient id="faNegro" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#1A1D22" /><stop offset="0.3" stopColor="#4A505A" /><stop offset="0.65" stopColor="#30353D" /><stop offset="1" stopColor="#15171B" /></linearGradient>
    <linearGradient id="faBrasa" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#FF5A1E" /><stop offset="0.5" stopColor="#FFD24A" /><stop offset="1" stopColor="#FF5A1E" /></linearGradient>
    <G id="faCamara" cx="50%" cy="36%" r="85%" c={[[0, '#FFB25A'], [0.22, '#C8642A'], [0.55, '#4A3130'], [1, '#14151B']]} />
    <G id="faHalo" cx="50%" cy="50%" r="50%" c={[[0, '#FFD98A', 0.75], [0.5, '#FFB04A', 0.3], [1, '#FF8A2A', 0]]} />
    <G id="faHaloAzul" cx="50%" cy="50%" r="50%" c={[[0, '#BFE8FF', 0.6], [0.5, '#7FC8F0', 0.22], [1, '#4FA0E0', 0]]} />
    <linearGradient id="faNoche" x1="0" y1="0" x2="0.2" y2="1"><stop offset="0" stopColor="#0E1630" /><stop offset="0.55" stopColor="#1F2E55" /><stop offset="1" stopColor="#2C3A62" /></linearGradient>
    <linearGradient id="faCalida" x1="0" y1="0" x2="0.2" y2="1"><stop offset="0" stopColor="#3A2238" /><stop offset="0.55" stopColor="#8A4A3A" /><stop offset="1" stopColor="#C07A4A" /></linearGradient>
    <linearGradient id="faCielo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1A1C24" /><stop offset="0.55" stopColor="#5A3A30" /><stop offset="1" stopColor="#E08A3C" /></linearGradient>
    <linearGradient id="faSuelo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#E9CF84" /><stop offset="1" stopColor="#F8E8B0" /></linearGradient>
    <linearGradient id="faSueloD" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#C77A26" /><stop offset="1" stopColor="#F2B656" /></linearGradient>
    <G id="faPulpa" cx="45%" cy="35%" r="80%" c={[[0, '#FFF8D8'], [0.5, '#F6E2A0'], [1, '#C99E4E']]} />
    <G id="faMicro" cx="50%" cy="40%" r="80%" c={[[0, '#FFC66A'], [0.5, '#E07E2A'], [1, '#6A2A0E']]} />
    <linearGradient id="faMad" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#B87444" /><stop offset="1" stopColor="#6E3E1E" /></linearGradient>
    <linearGradient id="faMadTop" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#D69A62" /><stop offset="1" stopColor="#99582C" /></linearGradient>
    <linearGradient id="faAceite" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#9A8A1E" /><stop offset="0.35" stopColor="#F2E06A" /><stop offset="1" stopColor="#7A6A12" /></linearGradient>
    <G id="faPan" cx="38%" cy="30%" r="80%" c={[[0, '#F6C978'], [0.55, '#D98C3A'], [1, '#8A4416']]} />
    <G id="faPiel" cx="38%" cy="30%" r="80%" c={[[0, '#F6C9A0'], [0.7, '#E0A47A'], [1, '#B87650']]} />
    <linearGradient id="faCamiseta" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#4C5562" /><stop offset="0.4" stopColor="#7C8696" /><stop offset="1" stopColor="#3E4652" /></linearGradient>
    <G id="faCrema" cx="50%" cy="38%" r="85%" c={[[0, '#FFF6E2'], [0.6, '#F7DDB0'], [1, '#D69A5A']]} />
    <G id="faRayo" cx="50%" cy="0%" r="100%" c={[[0, '#FFE3A0', 0.55], [1, '#FFE3A0', 0]]} />
    <Vol id="faVPapa" b={11} s="#8A5A16" so={0.5} lo={0.55} e={0.5} ex={26} tex={['0.04', 2.2]} />
    <Vol id="faVMetal" b={9} s="#12161C" so={0.6} lo={0.45} e={0.7} ex={34} />
    <Vol id="faVGota" b={9} s="#103E6A" so={0.5} lo={0.8} e={1.0} ex={30} />
    <Vol id="faVPiel" b={12} s="#8A4A2A" so={0.45} lo={0.4} e={0.3} ex={24} />
  </defs>
);

// ───────────────────────── piezas ─────────────────────────
const GOTA = 'M0 -62 C18 -34 44 -8 44 18 C44 44 24 62 0 62 C-24 62 -44 44 -44 18 C-44 -8 -18 -34 0 -62 Z';

// Papa bastón con carita. dorado 0→1 (cruda→dorada), moja 0→1 (brillo de agua), gotas = gotitas pegadas a la piel
const Papa: React.FC<{t: number; x: number; y: number; s?: number; r?: number; dorado?: number; moja?: number; boca?: Boca; mx?: number; my?: number; cara?: boolean; largo?: number; fase?: number}> = ({t, x, y, s = 1, r = 0, dorado = 0, moja = 0, boca = 'feliz', mx = 0, my = 0, cara = true, largo = 1, fase = 0}) => {
  const h = 190 * largo;
  const d = `M-58 ${-h + 20} Q-62 ${-h} -40 ${-h - 4} L40 ${-h - 2} Q62 ${-h + 2} 58 ${-h + 22} L62 ${h - 22} Q60 ${h} 38 ${h + 2} L-40 ${h} Q-62 ${h - 2} -60 ${h - 22} Z`;
  return (
    <g transform={`translate(${x} ${y}) rotate(${r + Math.sin(t * 2.2 + fase) * 2}) scale(${s})`}>
      <g filter="url(#faVPapa)">
        <path d={d} fill="url(#faPapa)" />
        {dorado > 0 ? <path d={d} fill="url(#faPapaD)" opacity={dorado} /> : null}
        <path d={`M-58 ${-h + 20} Q-62 ${-h} -40 ${-h - 4} L40 ${-h - 2} Q62 ${-h + 2} 58 ${-h + 22} L58 ${-h + 34} Q0 ${-h + 46} -58 ${-h + 32} Z`} fill={dorado > 0.5 ? '#7A3A10' : '#B88A48'} opacity={0.75} />
        {[0, 1, 2, 3].map((i) => <ellipse key={i} cx={-30 + rnd(i, 7 + fase) * 60} cy={-h * 0.5 + rnd(i, 9 + fase) * h * 1.3} rx={5} ry={3} fill={dorado > 0.5 ? '#8A4A14' : '#C9A050'} opacity={0.6} />)}
      </g>
      {moja > 0 ? (
        <g opacity={moja}>
          <path d={`M-38 ${-h + 50} L-40 ${h - 40}`} stroke="#FFFFFF" strokeWidth={10} strokeLinecap="round" opacity={0.55} />
          {[0, 1, 2, 3, 4].map((i) => <ellipse key={i} cx={-30 + rnd(i, 3 + fase) * 64} cy={-h + 60 + rnd(i, 5 + fase) * (h * 2 - 120)} rx={7} ry={10} fill="#E8F8FF" stroke="#7FC8F0" strokeWidth={2} opacity={0.85} />)}
        </g>
      ) : null}
      {dorado > 0.6 ? <path d={`M-44 ${-h + 70} L-46 ${h - 50}`} stroke="#FFE7A8" strokeWidth={6} strokeLinecap="round" opacity={0.5} /> : null}
      {cara ? <Cara t={t + fase} x={0} y={-h * 0.38} s={0.36} mx={mx} my={my} boca={boca} sep={68} /> : null}
    </g>
  );
};

// Gotita de agua con carita (asustada por defecto). tiembla 0→1
const Gota: React.FC<{t: number; x: number; y: number; s?: number; r?: number; boca?: Boca; mx?: number; my?: number; tiembla?: number; fase?: number; o?: number; suda?: boolean}> = ({t, x, y, s = 1, r = 0, boca = 'o', mx = 0, my = 0, tiembla = 0, fase = 0, o = 1, suda = false}) => {
  const dx = Math.sin(t * 40 + fase) * 4 * tiembla;
  return (
    <g transform={`translate(${x + dx} ${y}) rotate(${r + Math.sin(t * 3 + fase) * 4}) scale(${s})`} opacity={o}>
      <path d={GOTA} fill="url(#faAgua)" filter="url(#faVGota)" />
      <path d="M-22 -4 Q-24 -24 -8 -40" stroke="#fff" strokeWidth={8} fill="none" strokeLinecap="round" opacity={0.75} />
      <Cara t={t + fase} x={0} y={8} s={0.2} mx={mx} my={my} boca={boca} sep={62} />
      {suda ? <path d={GOTA} transform={`translate(52 ${-30 + ((t * 1.4 + fase) % 1) * 30}) scale(0.18)`} fill="#CFEFFF" /> : null}
    </g>
  );
};

// Ventu: la hélice del ventilador con carita. ang = giro (grados), sopla 0→1 (mejillas infladas)
const Helice: React.FC<{t: number; x: number; y: number; s?: number; ang: number; sopla?: number; boca?: Boca; mx?: number; my?: number; esfuerzo?: number}> = ({t, x, y, s = 1, ang, sopla = 0, boca = 'feliz', mx = 0, my = 0, esfuerzo = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <circle r={250} fill="url(#faHaloAzul)" opacity={0.5} />
    <g transform={`rotate(${ang})`} filter="url(#faVMetal)">
      {[0, 1, 2, 3, 4].map((i) => (
        <path key={i} transform={`rotate(${i * 72})`} d="M0 -40 C40 -70 90 -150 60 -210 C30 -232 -26 -200 -34 -150 C-40 -110 -30 -70 0 -40 Z" fill="url(#faMetal)" />
      ))}
    </g>
    <circle r={84} fill="url(#faRejilla)" filter="url(#faVMetal)" />
    {sopla > 0 ? [-1, 1].map((l) => <ellipse key={l} cx={l * 54} cy={26} rx={26 * sopla} ry={20 * sopla} fill="#FF9A8A" opacity={0.7} />) : null}
    {esfuerzo > 0 ? [-1, 1].map((l) => <path key={`c${l}`} d={`M${l * 46} -44 L${l * 14} ${-34 + esfuerzo * 6}`} stroke="#1C100B" strokeWidth={7} strokeLinecap="round" />) : null}
    <Cara t={t} x={0} y={-10} s={0.34} mx={mx} my={my} boca={boca} sep={70} />
  </g>
);

// Resistencia en zigzag que se pone al rojo (calor 0→1)
const Resistencia: React.FC<{x: number; y: number; w: number; calor: number; t: number}> = ({x, y, w, calor, t}) => {
  const n = 9, pts = Array.from({length: n + 1}, (_, i) => `${(x - w / 2 + (w * i) / n).toFixed(0)} ${y + (i % 2 ? 34 : -34)}`).join(' L');
  const col = calor > 0.5 ? '#FF6A2A' : '#7A2A1A';
  return (
    <g>
      {calor > 0 ? <ellipse cx={x} cy={y + 40} rx={w * 0.62} ry={130} fill="url(#faHalo)" opacity={calor * (0.85 + 0.15 * Math.sin(t * 9))} /> : null}
      <path d={`M${pts}`} stroke="#2A1A16" strokeWidth={34} fill="none" strokeLinejoin="round" strokeLinecap="round" />
      <path d={`M${pts}`} stroke={col} strokeWidth={24} fill="none" strokeLinejoin="round" strokeLinecap="round" />
      {calor > 0 ? <path d={`M${pts}`} stroke="url(#faBrasa)" strokeWidth={12} fill="none" strokeLinejoin="round" strokeLinecap="round" opacity={calor} /> : null}
      {calor > 0 ? <path d={`M${pts}`} stroke="#FFF2B0" strokeWidth={4} fill="none" strokeLinejoin="round" opacity={calor * 0.8} /> : null}
    </g>
  );
};

// Flechas de aire en espiral alrededor de (cx, cy), radios rx/ry, bajando
const Espiral: React.FC<{t: number; cx: number; cy: number; rx: number; ry: number; n?: number; vel?: number; col?: string; o?: number; ancho?: number}> = ({t, cx, cy, rx, ry, n = 6, vel = 2.4, col = '#FFB04A', o = 1, ancho = 12}) => (
  <g opacity={o}>
    {Array.from({length: n}, (_, i) => {
      const a0 = t * vel + (i / n) * Math.PI * 2, baja = ((t * 0.5 + i / n) % 1) * 120;
      const pts = Array.from({length: 9}, (_, k) => { const a = a0 + k * 0.12; return [cx + Math.cos(a) * rx, cy + Math.sin(a) * ry + baja + k * 4]; });
      const [ex, ey] = pts[8], [px, py] = pts[7], an = Math.atan2(ey - py, ex - px) * 180 / Math.PI;
      const del = Math.sin(a0 + 0.5) > -0.2;
      return (
        <g key={i} opacity={del ? 1 : 0.35}>
          <path d={`M${pts.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(' L')}`} stroke={col} strokeWidth={ancho} fill="none" strokeLinecap="round" />
          <path d="M0 -16 L26 0 L0 16 Z" transform={`translate(${ex.toFixed(1)} ${ey.toFixed(1)}) rotate(${an.toFixed(1)})`} fill={col} />
        </g>
      );
    })}
  </g>
);

// Rayas de viento horizontales (de derecha a izquierda)
const Viento: React.FC<{t: number; y0: number; y1: number; n?: number; vel?: number; o?: number; col?: string}> = ({t, y0, y1, n = 12, vel = 1600, o = 0.7, col = '#FFE2B0'}) => (
  <g opacity={o}>
    {Array.from({length: n}, (_, i) => {
      const w = 140 + rnd(i, 21) * 220, x = 1300 - ((rnd(i, 22) * 1800 + t * vel * (0.7 + rnd(i, 23) * 0.6)) % 1800);
      const y = y0 + rnd(i, 24) * (y1 - y0);
      return <path key={i} d={`M${x.toFixed(0)} ${y.toFixed(0)} h${w.toFixed(0)}`} stroke={col} strokeWidth={6 + rnd(i, 25) * 6} strokeLinecap="round" />;
    })}
  </g>
);

// Termómetro grande: k = nivel (1 = marca de 100), tope = barra blanca que lo bloquea
const Termometro: React.FC<{x: number; y: number; s?: number; k: number; tope?: number; rompe?: number; ding?: number}> = ({x, y, s = 1, k, tope = 0, rompe = 0, ding = 0}) => {
  const H = 560, base = 250, m100 = base - 380, nivel = base - lerp(0, 380, k);
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x={-46} y={-H + 250 - 40} width={92} height={H + 40} rx={46} fill="#E8EEF2" stroke="#5A6470" strokeWidth={6} filter="url(#faVMetal)" />
      <circle cy={base + 40} r={70} fill="#E8EEF2" stroke="#5A6470" strokeWidth={6} />
      <circle cy={base + 40} r={52} fill="#E5322A" />
      <rect x={-22} y={nivel} width={44} height={base + 40 - nivel} rx={22} fill="#E5322A" />
      <circle cx={-18} cy={base + 22} r={14} fill="#FFB0A0" opacity={0.8} />
      {Array.from({length: 8}, (_, i) => <path key={i} d={`M46 ${base - i * 60} h${i % 2 ? 18 : 30}`} stroke="#5A6470" strokeWidth={5} />)}
      <path d={`M-60 ${m100} h120`} stroke="#1C2630" strokeWidth={8} strokeLinecap="round" />
      <Txt x={92} y={m100 + 16} s={48} c="#FFF6E4" a="start">100°</Txt>
      {tope > 0 ? <rect x={-62} y={m100 - 20} width={124} height={24} rx={8} fill="#fff" stroke="#1C2630" strokeWidth={5} transform={`scale(${back(tope)} 1)`} /> : null}
      {rompe > 0 ? [0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${-60 + i * 30} ${m100 - 10} l${(i - 2) * 30 * rompe} ${-40 * rompe - 20 * rnd(i, 3) * rompe}`} stroke="#fff" strokeWidth={6} strokeLinecap="round" opacity={1 - rompe} />) : null}
      {ding > 0 ? <circle cy={m100} r={60 + (1 - ding) * 80} fill="none" stroke="#FFE07A" strokeWidth={10} opacity={ding} /> : null}
    </g>
  );
};

// Freidora de aire vista de frente (cerrada). luz = brillo naranja del cesto · abre = el cajón sale hacia abajo-delante
const Freidora: React.FC<{t: number; x: number; y: number; s?: number; luz?: number; abre?: number; apagada?: number; cinta?: number}> = ({t, x, y, s = 1, luz = 0, abre = 0, apagada = 0, cinta = 0}) => {
  const ad = abre * 60;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <Sombra x={0} y={6} rx={300} ry={40} />
      {luz > 0 ? <ellipse cx={0} cy={-120} rx={420} ry={260} fill="url(#faHalo)" opacity={luz * 0.7} /> : null}
      <g filter="url(#faVMetal)">
        <path d="M-230 -560 Q-240 -660 -150 -680 L150 -680 Q240 -660 230 -560 L250 -20 Q250 0 230 0 L-230 0 Q-250 0 -250 -20 Z" fill="url(#faNegro)" />
        <rect x={-150} y={-640} width={300} height={110} rx={30} fill="#11141A" />
      </g>
      <rect x={-130} y={-626} width={260} height={82} rx={22} fill={apagada > 0.5 ? '#1E242C' : '#132A22'} />
      <circle cx={-70} cy={-585} r={24} fill="none" stroke={apagada > 0.5 ? '#3A4048' : K.menta} strokeWidth={6} />
      <path d="M-70 -600 v14" stroke={apagada > 0.5 ? '#3A4048' : K.menta} strokeWidth={6} strokeLinecap="round" />
      {[0, 1, 2].map((i) => <rect key={i} x={-20 + i * 40} y={-596} width={26} height={22} rx={6} fill={apagada > 0.5 ? '#2A3038' : i === 1 ? '#FFB04A' : '#3F8F6A'} />)}
      {[0, 1, 2, 3, 4, 5].map((i) => <rect key={`r${i}`} x={-120 + i * 46} y={-500} width={22} height={6} rx={3} fill="#0E1014" />)}
      <g transform={`translate(0 ${ad})`}>
        <path d="M-236 -380 L236 -380 L246 -40 Q246 -16 222 -16 L-222 -16 Q-246 -16 -246 -40 Z" fill="url(#faNegro)" filter="url(#faVMetal)" />
        <rect x={-150} y={-330} width={300} height={170} rx={40} fill="#1A0E08" />
        {luz > 0 ? <rect x={-150} y={-330} width={300} height={170} rx={40} fill="url(#faHalo)" opacity={luz * (0.9 + 0.1 * Math.sin(t * 7))} /> : null}
        {luz > 0.2 ? [0, 1, 2].map((i) => <rect key={i} x={-90 + i * 60} y={-270 + Math.sin(t * 3 + i) * 4} width={26} height={90} rx={10} fill="#E6A640" opacity={0.75 * luz} transform={`rotate(${-12 + i * 12} ${-77 + i * 60} -225)`} />) : null}
        <path d="M-130 -320 L-60 -320 L-110 -170 L-150 -170 Z" fill="#fff" opacity={0.12} />
        <rect x={-110} y={-130} width={220} height={60} rx={30} fill="#0E1014" />
        <rect x={-96} y={-122} width={192} height={18} rx={9} fill="#5A616C" />
      </g>
      {cinta > 0 ? (
        <g>
          <rect x={-252} y={-470} width={504} height={40} fill="#D8343A" opacity={1 - cinta} />
          <g transform={`translate(0 -450) rotate(${cinta * 40})`} opacity={1 - cinta * 0.8}>
            <path d="M0 0 C-60 -70 -130 -40 -90 10 Z M0 0 C60 -70 130 -40 90 10 Z" fill="#E8444A" />
            <circle r={22} fill="#B02028" />
          </g>
        </g>
      ) : null}
    </g>
  );
};

// Cesto de la freidora visto desde arriba (rejilla redonda de metal)
const CestoArriba: React.FC<{id: string; x: number; y: number; r: number; calor?: number}> = ({id, x, y, r, calor = 0}) => (
  <g transform={`translate(${x} ${y})`}>
    <circle r={r + 60} fill="#1A1D22" />
    <circle r={r + 44} fill="url(#faMetal)" filter="url(#faVMetal)" />
    <circle r={r} fill="#2A2E35" />
    <clipPath id={`faClipC${id}`}><circle r={r - 6} /></clipPath>
    <g clipPath={`url(#faClipC${id})`}>
      <circle r={r} fill="url(#faRejilla)" />
      {Array.from({length: 23 * 23}, (_, i) => {
        const cx = -r + (i % 23) * (r / 11), cy = -r + Math.floor(i / 23) * (r / 11);
        return Math.hypot(cx, cy) < r ? <circle key={i} cx={cx} cy={cy} r={r / 34} fill="#20242A" /> : null;
      })}
      {calor > 0 ? <circle r={r} fill="url(#faHalo)" opacity={calor * 0.6} /> : null}
    </g>
  </g>
);

// Persona de la cocina (hombros, cabeza y dos brazos apoyados en la mesa). yMesa = línea de la mesa.
// mano 0→1: la mano derecha sube a la barbilla (la misma mano). gesto: 'duda' | 'alivio' | 'sorpresa'
const Persona: React.FC<{t: number; x: number; yMesa: number; s?: number; mano?: number; gesto?: 'duda' | 'alivio' | 'sorpresa'; mx?: number; my?: number; inclina?: number}> = ({t, x, yMesa, s = 1, mano = 0, gesto = 'duda', mx = 0, my = 0, inclina = 0}) => {
  const resp = Math.sin(t * 1.6) * 3;
  const cab: P = {x: 0, y: -430 + resp};
  const codoD: P = {x: 170, y: -20}, manoD: P = {x: lerp(110, 60, mano), y: lerp(-10, cab.y + 118, mano)};
  const codoI: P = {x: -175, y: -20}, manoI: P = {x: -70, y: -6};
  const boca: Boca = gesto === 'alivio' ? 'risa' : gesto === 'sorpresa' ? 'o' : 'triste';
  return (
    <g transform={`translate(${x} ${yMesa}) scale(${s}) rotate(${inclina})`}>
      <g filter="url(#faVPiel)">
        <path d={`M-200 30 L-190 -200 Q-180 -270 -90 -290 L90 -290 Q180 -270 190 -200 L200 30 Z`} fill="url(#faCamiseta)" />
        <path d="M-50 -292 Q0 -250 50 -292 Z" fill="#E0A47A" />
        <rect x={-34} y={-340 + resp} width={68} height={70} rx={20} fill="#E0A47A" />
        <ellipse cx={cab.x} cy={cab.y} rx={112} ry={124} fill="url(#faPiel)" />
        <ellipse cx={-110} cy={cab.y + 10} rx={20} ry={30} fill="#D8966C" />
        <ellipse cx={110} cy={cab.y + 10} rx={20} ry={30} fill="#D8966C" />
        <path d={`M-118 ${cab.y - 10} Q-130 ${cab.y - 150} 0 ${cab.y - 140} Q130 ${cab.y - 150} 118 ${cab.y - 10} Q100 ${cab.y - 80} 40 ${cab.y - 92} Q-40 ${cab.y - 70} -100 ${cab.y - 40} Z`} fill="#3A2418" />
      </g>
      {gesto === 'duda' ? <g><path d={`M-90 ${cab.y - 52} L-36 ${cab.y - 40}`} stroke="#3A2418" strokeWidth={10} strokeLinecap="round" /><path d={`M90 ${cab.y - 52} L36 ${cab.y - 40}`} stroke="#3A2418" strokeWidth={10} strokeLinecap="round" /></g> : null}
      {gesto === 'alivio' ? <g><path d={`M-90 ${cab.y - 56} Q-62 ${cab.y - 72} -36 ${cab.y - 58}`} stroke="#3A2418" strokeWidth={9} fill="none" strokeLinecap="round" /><path d={`M90 ${cab.y - 56} Q62 ${cab.y - 72} 36 ${cab.y - 58}`} stroke="#3A2418" strokeWidth={9} fill="none" strokeLinecap="round" /></g> : null}
      {gesto === 'sorpresa' ? <g><path d={`M-90 ${cab.y - 64} Q-62 ${cab.y - 84} -36 ${cab.y - 66}`} stroke="#3A2418" strokeWidth={9} fill="none" strokeLinecap="round" /><path d={`M90 ${cab.y - 64} Q62 ${cab.y - 84} 36 ${cab.y - 66}`} stroke="#3A2418" strokeWidth={9} fill="none" strokeLinecap="round" /></g> : null}
      <Cara t={t} x={0} y={cab.y - 8} s={0.48} mx={mx} my={my} boca={boca} sep={74} />
      {/* brazo izquierdo apoyado */}
      <path d={`M-170 -230 Q-210 -120 ${codoI.x} ${codoI.y} L${manoI.x} ${manoI.y}`} stroke="#6C7686" strokeWidth={62} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <path d={`M${codoI.x + 40} ${codoI.y + 4} L${manoI.x} ${manoI.y}`} stroke="#E0A47A" strokeWidth={50} strokeLinecap="round" />
      <circle cx={manoI.x} cy={manoI.y} r={32} fill="#E8B08A" />
      {/* brazo derecho: la misma mano viaja a la barbilla */}
      <path d={`M170 -230 Q210 -120 ${codoD.x} ${codoD.y}`} stroke="#6C7686" strokeWidth={62} fill="none" strokeLinecap="round" />
      <path d={`M${codoD.x} ${codoD.y} L${manoD.x} ${manoD.y}`} stroke="#E0A47A" strokeWidth={50} strokeLinecap="round" />
      <circle cx={manoD.x} cy={manoD.y} r={34} fill="#E8B08A" />
    </g>
  );
};

// Botellita de aceite con carita. encoge 0→1 (gesto de «yo no fui»)
const Aceite: React.FC<{t: number; x: number; y: number; s?: number; r?: number; encoge?: number; mx?: number; my?: number; boca?: Boca}> = ({t, x, y, s = 1, r = 0, encoge = 0, mx = 0, my = 0, boca = 'feliz'}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s} ${s * (1 - encoge * 0.12)})`}>
    <Sombra x={0} y={4} rx={110} ry={20} />
    <g filter="url(#faVMetal)">
      <path d="M-34 -330 L34 -330 L34 -250 Q100 -200 100 -120 L100 -20 Q100 0 80 0 L-80 0 Q-100 0 -100 -20 L-100 -120 Q-100 -200 -34 -250 Z" fill="url(#faAceite)" opacity={0.92} />
      <rect x={-42} y={-380} width={84} height={56} rx={12} fill="#2F7A4A" />
    </g>
    <rect x={-84} y={-150} width={168} height={100} rx={14} fill="#FFF6DC" opacity={0.95} />
    <path d="M-50 -100 q20 -30 40 0 q20 30 40 0" stroke="#5A8A2A" strokeWidth={8} fill="none" strokeLinecap="round" />
    <path d="M-70 -230 Q-84 -180 -80 -150" stroke="#fff" strokeWidth={10} fill="none" opacity={0.5} strokeLinecap="round" />
    <Cara t={t + 0.4} x={0} y={-212} s={0.3} mx={mx} my={my} boca={boca} sep={66} />
  </g>
);

// Pan de corteza crujiente con carita
const Pan: React.FC<{t: number; x: number; y: number; s?: number; r?: number; boca?: Boca; mx?: number; my?: number}> = ({t, x, y, s = 1, r = 0, boca = 'feliz', mx = 0, my = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <Sombra x={0} y={110} rx={280} ry={34} />
    <path d="M-300 40 C-300 -80 -160 -130 0 -130 C160 -130 300 -80 300 40 C300 110 200 120 0 120 C-200 120 -300 110 -300 40 Z" fill="url(#faPan)" filter="url(#vMasa)" />
    {[-170, -60, 50, 160].map((xx, i) => <path key={i} d={`M${xx - 50} -40 Q${xx} -110 ${xx + 60} -70`} stroke="#FBE2A8" strokeWidth={18} fill="none" strokeLinecap="round" opacity={0.85} />)}
    <Cara t={t + 1.1} x={0} y={-10} s={0.4} mx={mx} my={my} boca={boca} sep={72} />
  </g>
);

// Azúcar (cuadrito dorado) y proteína (cadena enrollada) con carita. tost 0→1 los oscurece
const Azucar: React.FC<{t: number; x: number; y: number; s?: number; r?: number; tost?: number; fase?: number; boca?: Boca}> = ({t, x, y, s = 1, r = 0, tost = 0, fase = 0, boca = 'feliz'}) => (
  <g transform={`translate(${x} ${y}) rotate(${r + Math.sin(t * 3 + fase) * 6}) scale(${s})`}>
    <rect x={-56} y={-56} width={112} height={112} rx={18} fill={tost > 0.5 ? '#B8641E' : '#FFF2C4'} stroke={tost > 0.5 ? '#6A300C' : '#E0B44A'} strokeWidth={6} />
    <rect x={-56} y={-56} width={112} height={112} rx={18} fill="#9A4A10" opacity={tost * 0.5} />
    <path d="M-38 -38 h40" stroke="#fff" strokeWidth={8} strokeLinecap="round" opacity={0.7} />
    <Cara t={t + fase} x={0} y={-6} s={0.24} boca={boca} sep={64} />
  </g>
);
const Proteina: React.FC<{t: number; x: number; y: number; s?: number; r?: number; tost?: number; fase?: number; boca?: Boca}> = ({t, x, y, s = 1, r = 0, tost = 0, fase = 0, boca = 'feliz'}) => {
  const pts = Array.from({length: 14}, (_, i) => `${(i * 16 - 104).toFixed(0)} ${(Math.sin(i * 1.3 + t * 4 + fase) * 26).toFixed(1)}`).join(' L');
  const col = tost > 0.5 ? '#9A3E12' : '#F07A3A';
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
      <path d={`M${pts}`} stroke="#5A200A" strokeWidth={30} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <path d={`M${pts}`} stroke={col} strokeWidth={22} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx={-110} cy={0} r={46} fill={col} stroke="#5A200A" strokeWidth={6} />
      <Cara t={t + fase} x={-110} y={-8} s={0.2} boca={boca} sep={60} />
    </g>
  );
};

// Chispa / estrellita
const Chispa: React.FC<{x: number; y: number; k: number; s?: number; c?: string}> = ({x, y, k, s = 1, c = '#FFE07A'}) => {
  if (k <= 0 || k >= 1) return null;
  const e = Math.sin(k * Math.PI);
  return <path d="M0 -40 L10 -10 L40 0 L10 10 L0 40 L-10 10 L-40 0 L-10 -10 Z" transform={`translate(${x} ${y}) scale(${s * e}) rotate(${k * 90})`} fill={c} />;
};

// Sello de tinta (rótulo grande con rebote)
const Sello: React.FC<{x: number; y: number; k: number; texto: string; c?: string; r?: number; s?: number; tachado?: number}> = ({x, y, k, texto, c = '#E8407A', r = -8, s = 1, tachado = 0}) => {
  if (k <= 0) return null;
  const w = texto.length * 58 + 80;
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s * lerp(1.8, 1, back(k))})`} opacity={clamp(k * 3)}>
      <rect x={-w / 2} y={-62} width={w} height={124} rx={22} fill="#FFF6EC" opacity={0.92} stroke={c} strokeWidth={12} />
      <Txt x={0} y={30} s={88} c={c} ls={4}>{texto}</Txt>
      {tachado > 0 ? <path d={`M${-w / 2 - 20} 40 L${-w / 2 - 20 + (w + 40) * tachado} -40`} stroke="#1C100B" strokeWidth={22} strokeLinecap="round" /> : null}
    </g>
  );
};

// Vapor que sube (bolitas blancas)
const VaporSube: React.FC<{t: number; x: number; y: number; w: number; n?: number; alto?: number; o?: number}> = ({t, x, y, w, n = 8, alto = 300, o = 0.7}) => (
  <g>{Array.from({length: n}, (_, i) => { const q = (t * 0.8 + rnd(i, 51)) % 1; return <circle key={i} cx={x + (rnd(i, 52) - 0.5) * w + Math.sin(q * 6 + i) * 20} cy={y - q * alto} r={16 + q * 40} fill="url(#faVapor)" opacity={o * Math.sin(q * Math.PI)} />; })}</g>
);

// ───────────────────────── fondos ─────────────────────────
// Cocina de noche: ventana con luna, azulejos, lámpara colgante con su cono de luz y encimera de madera. calido 0→1 la caldea
const FondoCocina: React.FC<{t: number; calido?: number; mesa?: number; lampX?: number}> = ({t, calido = 0, mesa = 1330, lampX = 720}) => {
  const bal = Math.sin(t * 0.9) * 1.5;
  return (
    <g>
      <rect x={-400} y={-400} width={1880} height={2800} fill="url(#faNoche)" />
      {calido > 0 ? <rect x={-400} y={-400} width={1880} height={2800} fill="url(#faCalida)" opacity={calido} /> : null}
      {/* ventana con cielo nocturno */}
      <g>
        <rect x={60} y={470} width={380} height={470} rx={18} fill="#5A4030" />
        <rect x={80} y={490} width={340} height={430} rx={8} fill={calido > 0.5 ? '#3A2A4A' : '#0A1230'} />
        <circle cx={330} cy={590} r={46} fill="#FFF4D0" opacity={0.9} />
        <circle cx={348} cy={578} r={42} fill={calido > 0.5 ? '#3A2A4A' : '#0A1230'} />
        {Array.from({length: 9}, (_, i) => <circle key={i} cx={100 + rnd(i, 61) * 300} cy={510 + rnd(i, 62) * 380} r={2 + rnd(i, 63) * 3} fill="#fff" opacity={0.35 + 0.35 * Math.sin(t * 2 + i * 1.7) ** 2} />)}
        <path d="M80 760 L170 690 L250 740 L330 670 L420 730 L420 920 L80 920 Z" fill="#0F1A26" opacity={0.85} />
        <rect x={244} y={490} width={14} height={430} fill="#5A4030" /><rect x={80} y={698} width={340} height={14} fill="#5A4030" />
        <path d={`M40 460 Q${110 + Math.sin(t * 1.3) * 12} 700 ${70 + Math.sin(t * 1.1) * 18} 960 L20 960 L20 460 Z`} fill="#8A3A3A" opacity={0.9} />
      </g>
      {/* azulejos con junta y brillo */}
      <g opacity={0.5}>
        {Array.from({length: 6}, (_, f) => <path key={`f${f}`} d={`M-100 ${1000 + f * 60} H1200`} stroke="#0A1022" strokeWidth={4} />)}
        {Array.from({length: 30}, (_, i) => <path key={`c${i}`} d={`M${-100 + (i % 15) * 90 + (Math.floor(i / 15) % 2) * 45} ${1000 + Math.floor(i / 15) * 180} v${mesa - 1000}`} stroke="#0A1022" strokeWidth={4} />)}
        {Array.from({length: 7}, (_, i) => <rect key={`b${i}`} x={30 + i * 150} y={1010 + (i % 3) * 60} width={40} height={8} rx={4} fill="#fff" opacity={0.25} />)}
      </g>
      {/* lámpara colgante y su cono de luz diagonal */}
      <g transform={`rotate(${bal} ${lampX} -100)`}>
        <path d={`M${lampX} -100 V520`} stroke="#11131A" strokeWidth={6} />
        <path d={`M${lampX - 330} ${mesa + 40} L${lampX - 60} 590 L${lampX + 60} 590 L${lampX + 380} ${mesa + 40} Z`} fill="url(#faRayo)" opacity={0.55 + calido * 0.25} />
        <path d={`M${lampX - 110} 600 Q${lampX} 470 ${lampX + 110} 600 Z`} fill="#2E3440" />
        <ellipse cx={lampX} cy={600} rx={110} ry={20} fill="#FFE7A8" />
        <ellipse cx={lampX} cy={600} rx={200} ry={90} fill="url(#faHalo)" opacity={0.7} />
        {Array.from({length: 10}, (_, i) => { const q = (t * 0.12 + rnd(i, 64)) % 1; return <circle key={i} cx={lampX - 200 + rnd(i, 65) * 400 + Math.sin(t + i) * 20} cy={640 + q * (mesa - 680)} r={3 + rnd(i, 66) * 3} fill="#FFF0C0" opacity={0.5 * Math.sin(q * Math.PI)} />; })}
      </g>
      {/* encimera */}
      <rect x={-400} y={mesa} width={1880} height={1000} fill="url(#faMad)" />
      <rect x={-400} y={mesa} width={1880} height={1000} fill="#fff" filter="url(#madera)" opacity={0.45} />
      <rect x={-400} y={mesa - 4} width={1880} height={16} fill="#F2C48E" opacity={0.55} />
      <ellipse cx={lampX} cy={mesa + 60} rx={380} ry={60} fill="url(#faHalo)" opacity={0.5 + calido * 0.3} />
    </g>
  );
};

// Interior de la freidora: cámara metálica con paredes perforadas, resplandor naranja y brasas que suben
const FondoCamara: React.FC<{t: number; calor?: number}> = ({t, calor = 1}) => (
  <g>
    <rect x={-600} y={-600} width={2280} height={3200} fill="#15161C" />
    <rect x={-600} y={-600} width={2280} height={3200} fill="url(#faCamara)" opacity={0.55 + 0.45 * calor} />
    <rect x={-600} y={-600} width={2280} height={1100} fill="#0C0D12" opacity={0.45} />
    {[-1, 1].map((l) => (
      <g key={l} opacity={0.5}>
        {Array.from({length: 60}, (_, i) => {
          const col = i % 5, fila = Math.floor(i / 5), x = l < 0 ? 30 + col * 40 + fila * 3 : 1050 - col * 40 - fila * 3;
          return <ellipse key={i} cx={x} cy={520 + fila * 95} rx={10 - col} ry={14} fill="#07080B" />;
        })}
      </g>
    ))}
    {Array.from({length: 4}, (_, i) => <path key={`o${i}`} d={`M${200 + i * 220} 1700 q30 -120 0 -240 t0 -240 t0 -240`} stroke="#FFC27A" strokeWidth={5} fill="none" opacity={0.08 + 0.04 * Math.sin(t * 2 + i)} transform={`translate(${Math.sin(t * 1.5 + i) * 14} 0)`} />)}
    {Array.from({length: 16}, (_, i) => { const q = (t * (0.2 + rnd(i, 71) * 0.25) + rnd(i, 72)) % 1; return <circle key={`b${i}`} cx={rnd(i, 73) * 1080 + Math.sin(t * 2 + i) * 18} cy={1700 - q * 1200} r={3 + rnd(i, 74) * 5} fill="#FFB04A" opacity={0.6 * Math.sin(q * Math.PI) * calor} />; })}
  </g>
);

// Por dentro de la papa: células con gránulos de almidón y agua
const FondoPulpa: React.FC<{t: number; z?: number}> = ({t, z = 1}) => (
  <g>
    <rect x={-600} y={-600} width={2280} height={3200} fill="url(#faPulpa)" />
    <g>
      {Array.from({length: 54}, (_, i) => {
        const col = i % 6, fila = Math.floor(i / 6), R = 105 * z;
        const cx = -60 + col * 2 * R * 1.02 + (fila % 2) * R, cy = 300 + fila * R * 1.75;
        return (
          <g key={i} transform={`translate(${cx} ${cy})`}>
            <path d={blob(R * 0.96, 9, i + 3, 0.12, t * 0.6 + i)} fill="#FFF3C4" stroke="#E0BE6A" strokeWidth={6} opacity={0.75} />
            {[0, 1, 2].map((k) => <ellipse key={k} cx={(rnd(i * 3 + k, 81) - 0.5) * R} cy={(rnd(i * 3 + k, 82) - 0.5) * R} rx={R * 0.16} ry={R * 0.12} fill="#FFFDF0" stroke="#E8CF8A" strokeWidth={3} />)}
          </g>
        );
      })}
    </g>
    <rect x={-600} y={-600} width={2280} height={1100} fill="#6A4A18" opacity={0.35} />
  </g>
);

// La superficie de la papa a ras: cielo de metal con resplandor y un campo amarillo. moja = charcos; dorado = tostada
const FondoSuperficie: React.FC<{t: number; moja?: number; dorado?: number; hor?: number; dx?: number}> = ({t, moja = 1, dorado = 0, hor = 1120, dx = 0}) => (
  <g>
    <rect x={-600} y={-600} width={2280} height={hor + 620} fill="url(#faCielo)" />
    {Array.from({length: 40}, (_, i) => <circle key={i} cx={-200 + (i % 20) * 80 + dx * 0.2} cy={hor - 300 + Math.floor(i / 20) * 70} r={12} fill="#0A0A0E" opacity={0.35} />)}
    <rect x={-600} y={hor} width={2280} height={1600} fill="url(#faSuelo)" />
    {dorado > 0 ? <rect x={-600} y={hor} width={2280} height={1600} fill="url(#faSueloD)" opacity={dorado} /> : null}
    <rect x={-600} y={hor - 14} width={2280} height={28} fill="#FFE2A0" opacity={0.5} filter="url(#b8)" />
    {Array.from({length: 7}, (_, f) => {
      const y = hor + Math.pow((f + 1) / 7, 1.8) * 760, k = (f + 1) / 7;
      return Array.from({length: 9}, (_, i) => <ellipse key={`${f}-${i}`} cx={((i * 160 + f * 70 - dx * k) % 1440 + 1440) % 1440 - 180} cy={y} rx={30 * k + 6} ry={8 * k + 2} fill={dorado > 0.5 ? '#8A4A14' : '#C9A458'} opacity={0.45} />);
    })}
    {moja > 0 ? (
      <g opacity={moja}>
        {[[200, 1250, 230], [760, 1330, 280], [420, 1480, 340], [980, 1210, 160]].map(([x, y, w], i) => (
          <g key={i}>
            <ellipse cx={x - dx * 0.6} cy={y} rx={w * (0.4 + 0.6 * moja)} ry={w * 0.16 * (0.4 + 0.6 * moja)} fill="#8FD4F4" opacity={0.75} />
            <ellipse cx={x - dx * 0.6 - w * 0.2} cy={y - w * 0.04} rx={w * 0.25 * moja} ry={w * 0.03} fill="#fff" opacity={0.8} />
          </g>
        ))}
      </g>
    ) : null}
  </g>
);

// Microzoom de la superficie dorada (tablero cálido)
const FondoMicro: React.FC<{t: number; tost?: number}> = ({t, tost = 0}) => (
  <g>
    <rect x={-600} y={-600} width={2280} height={3200} fill="url(#faMicro)" />
    {tost > 0 ? <rect x={-600} y={-600} width={2280} height={3200} fill="#5A1E06" opacity={tost * 0.35} /> : null}
    {Array.from({length: 40}, (_, i) => {
      const col = i % 5, fila = Math.floor(i / 5);
      return <path key={i} d="M0 -90 L78 -45 L78 45 L0 90 L-78 45 L-78 -45 Z" transform={`translate(${60 + col * 240 + (fila % 2) * 120} ${380 + fila * 190})`} fill="none" stroke="#FFD08A" strokeWidth={4} opacity={0.18} />;
    })}
    {Array.from({length: 18}, (_, i) => { const q = (t * 0.3 + rnd(i, 91)) % 1; return <circle key={`p${i}`} cx={rnd(i, 92) * 1080} cy={1600 - q * 1100} r={4 + rnd(i, 93) * 6} fill="#FFE7A0" opacity={0.5 * Math.sin(q * Math.PI)} />; })}
    <rect x={-600} y={-600} width={2280} height={1100} fill="#2A0E04" opacity={0.4} />
  </g>
);

// ───────────────────────── escenas ─────────────────────────
// e0 · «Tu freidora de aire no fríe absolutamente nada.»
const EscGancho: React.FC<E> = ({t, d, c}) => {
  const tNo = c('no'), tAbs = c('absolutamente'), tNada = c('nada');
  const tacha = easeOut(prog(t, tNo - 0.05, tNo + 0.18));
  const cae = easeIn(prog(t, tNo + 0.3, tNo + 0.85));
  const B = t >= tAbs;
  const z = B ? lerp(1.55, 1.68, prog(t, tAbs, d)) : lerp(1.0, 1.07, prog(t, 0, tAbs));
  const fy = B ? lerp(1010, 990, prog(t, tAbs, d)) : lerp(1010, 1030, prog(t, 0, tAbs));
  const sorpresa = golpe(t, tNada, 0.35);
  const bocaP: Boca = t > tNada ? 'o' : t > tNo ? 'o' : 'feliz';
  const ang = t * 420;
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={z} fx={540} fy={fy}>
        <FondoCamara t={t} />
        <CestoArriba id="g0" x={540} y={1090} r={400} calor={0.5} />
        <Papa t={t} x={250} y={1230} s={0.7} r={-80} fase={3} cara={false} moja={1} />
        <Papa t={t} x={820} y={1270} s={0.7} r={75} fase={4} cara={false} moja={1} />
        <Papa t={t} x={330} y={1080} s={0.88} r={-16} fase={1} moja={1} boca={t > tNo ? 'o' : 'feliz'} mx={0.4} my={-0.8} />
        <Papa t={t} x={760} y={1070} s={0.88} r={14} fase={2} moja={1} boca={t > tNo ? 'o' : 'feliz'} mx={-0.4} my={-0.8} />
        <g transform={`translate(540 1080) scale(${1 + sorpresa * 0.06}) translate(-540 -1080)`}>
          <Papa t={t} x={540} y={1080} s={1.08} r={0} moja={1} boca={bocaP} mx={0} my={t > tNo ? -1 : -0.6} />
        </g>
        <Gota t={t} x={486} y={1180} s={0.42} r={-20} tiembla={1} fase={0.3} mx={0.5} my={-0.6} />
        <Gota t={t} x={598} y={1010} s={0.38} r={18} tiembla={1} fase={1.3} mx={-0.5} my={-0.6} />
        <Gota t={t} x={500} y={900} s={0.34} r={-10} tiembla={1} fase={2.1} mx={0.3} my={-1} />
        <Espiral t={t} cx={540} cy={860} rx={380} ry={110} n={6} vel={2.6} />
        {!B ? <Resistencia x={540} y={560} w={880} calor={0.9} t={t} /> : null}
        {!B ? <Helice t={t} x={170} y={640} s={0.5} ang={ang} sopla={0.6} boca="o" mx={0.8} my={0.6} esfuerzo={1} /> : null}
      </Cam>
      {/* cartel «FRÍE» que se tacha y cae (en pantalla) */}
      {cae < 1 ? <Sello x={540 + cae * 120} y={B ? 650 + cae * 1100 : 700 + cae * 1100} k={1} texto="FRÍE" r={-8 + cae * 50} s={1.15} tachado={tacha} /> : null}
      <Vin />
    </g>
  );
};

// e1 · «Mira qué le pasa a tu papa. El final sorprende.»
const EscFinal: React.FC<E> = ({t, d, c}) => {
  const tPapa = c('papa'), tEl = c('El'), tFin = c('final');
  const salto = prog(t, tPapa - 0.45, tPapa + 0.05);
  const B = t >= tEl;
  const z = B ? lerp(1.75, 1.95, prog(t, tEl, d)) : lerp(1.1, 1.16, prog(t, 0, tEl));
  const fx = B ? 600 : 560, fy = B ? 1150 : lerp(960, 940, prog(t, 0, tEl));
  const pS = {x: lerp(860, 600, salto), y: lerp(1170, 1130, salto) - Math.sin(salto * Math.PI) * 330};
  const luz = 0.6 + 0.4 * prog(t, tEl, tFin);
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={z} fx={fx} fy={fy}>
        <FondoCocina t={t} mesa={1340} lampX={640} />
        {/* reloj de pared: es de noche */}
        <g transform="translate(870 700)">
          <circle r={70} fill="#F4EEDD" stroke="#2A2E36" strokeWidth={10} filter="url(#faVMetal)" />
          <path d={`M0 0 L${Math.cos(-2.6) * 34} ${Math.sin(-2.6) * 34}`} stroke="#1C100B" strokeWidth={8} strokeLinecap="round" />
          <path d={`M0 0 L${Math.cos(-Math.PI / 2 + t * 0.5) * 52} ${Math.sin(-Math.PI / 2 + t * 0.5) * 52}`} stroke="#1C100B" strokeWidth={5} strokeLinecap="round" />
        </g>
        <Persona t={t} x={220} yMesa={1345} s={0.72} gesto={salto > 0.2 ? 'sorpresa' : 'alivio'} mx={salto > 0 ? 0.9 : 0.6} my={0} />
        <Freidora t={t} x={600} y={1345} s={0.82} luz={luz} />
        {/* papa que asoma por la ventanita del cajón */}
        {salto >= 1 ? <Papa t={t} x={600} y={1135} s={0.3} r={-6} boca={t > tFin ? 'o' : 'feliz'} mx={0} my={0.2} moja={1} /> : null}
        {/* bolsa de papas */}
        <g transform="translate(880 1345)">
          <Sombra x={0} y={4} rx={130} ry={24} />
          {[-50, -10, 30, 60].map((xx, i) => <rect key={i} x={xx - 16} y={-300 + i * 14} width={32} height={140} rx={8} fill="#F4DA8A" stroke="#C9A050" strokeWidth={3} transform={`rotate(${-12 + i * 9} ${xx} -200)`} />)}
          <path d="M-110 -210 L110 -210 L120 0 L-120 0 Z" fill="#C49A62" filter="url(#faVMetal)" />
          <path d="M-110 -210 L-96 -232 L-60 -214 L-30 -234 L0 -214 L30 -234 L60 -214 L96 -232 L110 -210 Z" fill="#A87C48" />
          <path d="M-70 -150 L-80 -20 M70 -150 L80 -20" stroke="#9A7040" strokeWidth={5} opacity={0.6} />
          <Papa t={t} x={0} y={-95} s={0.2} r={90} cara={false} />
        </g>
        {salto > 0 && salto < 1 ? <Papa t={t} x={pS.x} y={pS.y} s={0.5} r={salto * 380} boca="risa" moja={1} /> : null}
        {salto >= 1 ? <VaporSube t={t} x={600} y={1060} w={200} n={5} alto={200} o={0.5} /> : null}
        {B ? <Vaho t={t} x={600} y={1020} w={260} n={5} alto={240} o={0.35} /> : null}
      </Cam>
      {B ? (
        <g>
          <g transform={`translate(540 640) scale(${back(prog(t, tFin - 0.1, tFin + 0.15))}) rotate(-4)`}>
            <rect x={-260} y={-70} width={520} height={140} rx={30} fill="#1A0E10" stroke="#FF7AA8" strokeWidth={10} opacity={0.92} />
            <Txt x={0} y={30} s={84} c="#FFD0E0" ls={4}>EL FINAL</Txt>
          </g>
        </g>
      ) : null}
      <Vin />
    </g>
  );
};

// e2 · «Es un horno pequeñito: resistencia arriba, ventilador empujando aire caliente.»
const EscHorno: React.FC<E> = ({t, d, c}) => {
  const tHor = c('horno'), tPeq = c('pequeñito'), tRes = c('resistencia'), tVen = c('ventilador'), tEmp = c('empujando'), tAir = c('aire');
  const plano = t < tRes ? 0 : t < tVen ? 1 : 2;
  const z = plano === 0 ? lerp(0.98, 1.04, prog(t, 0, tRes)) : plano === 1 ? lerp(1.6, 1.7, prog(t, tRes, tVen)) : lerp(1.55, 1.05, ease(prog(t, tVen, d)));
  const fy = plano === 0 ? 1000 : plano === 1 ? 820 : lerp(760, 1040, ease(prog(t, tVen, d)));
  const calor = plano === 0 ? 0.35 : easeOut(prog(t, tRes, tRes + 0.3));
  const peq = golpe(t, tPeq, 0.4);
  const vel = t < tVen ? 300 : lerp(300, 1300, prog(t, tVen, tVen + 0.4));
  const ang = t * 300 + Math.max(0, t - tVen) * 1000;
  const flujo = prog(t, tEmp - 0.2, tEmp + 0.3);
  const papasMiran = t > tAir;
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={z} fx={540} fy={fy}>
        <FondoCamara t={t} calor={0.4 + 0.6 * calor} />
        {/* carcasa cortada de la freidora */}
        <g transform={`translate(540 1560) scale(${1 - peq * 0.08} ${1 + peq * 0.05}) translate(-540 -1560)`}>
          <path d="M140 1560 L120 640 Q120 520 260 500 L820 500 Q960 520 960 640 L940 1560 Z" fill="none" stroke="#2A2E36" strokeWidth={60} strokeLinejoin="round" filter="url(#faVMetal)" />
          <path d="M140 1560 L120 640 Q120 520 260 500 L820 500 Q960 520 960 640 L940 1560" fill="none" stroke="#7A8592" strokeWidth={8} strokeLinejoin="round" />
          {/* gorrito de chef sobre el tejado */}
          <g transform={`translate(860 488) rotate(14) scale(${back(prog(t, tHor - 0.1, tHor + 0.2))})`}>
            <rect x={-46} y={-30} width={92} height={40} rx={8} fill="#FFFFFF" />
            <circle cx={-30} cy={-50} r={32} fill="#FFFFFF" /><circle cx={10} cy={-66} r={38} fill="#FFFFFF" /><circle cx={40} cy={-44} r={28} fill="#FFFFFF" />
          </g>
        </g>
        <Helice t={t} x={540} y={640} s={0.62} ang={ang} sopla={plano === 2 ? 1 : 0.3} esfuerzo={plano === 2 ? 1 : 0} boca={plano === 2 ? 'o' : 'feliz'} my={1} />
        <Resistencia x={540} y={840} w={720} calor={calor} t={t} />
        {/* aire que baja por el centro y sube por las paredes */}
        {[-1, 1].map((l) => (
          <path key={l} d={`M540 720 C${540 + l * 120} 980 ${540 + l * 200} 1160 ${540 + l * 300} 1200 C${540 + l * 380} 1180 ${540 + l * 380} 900 ${540 + l * 250} 720`} stroke="#FFB04A" strokeWidth={14 + flujo * 8} fill="none" strokeDasharray="40 34" strokeDashoffset={-t * vel * 0.5} strokeLinecap="round" opacity={0.85} />
        ))}
        <Espiral t={t} cx={540} cy={1000} rx={240} ry={60} n={5} vel={2 + flujo * 4} />
        {/* cesto en corte con tres papas */}
        <g>
          <path d="M260 1230 L820 1230 L780 1500 L300 1500 Z" fill="#2A2E35" opacity={0.6} />
          <Papa t={t} x={420} y={1360} s={0.55} r={-18} fase={1} boca={papasMiran ? 'o' : 'feliz'} my={-1} mx={0.3} moja={1} />
          <Papa t={t} x={540} y={1350} s={0.6} r={0} fase={2} boca={papasMiran ? 'o' : 'feliz'} my={-1} moja={1} />
          <Papa t={t} x={660} y={1360} s={0.55} r={18} fase={3} boca={papasMiran ? 'o' : 'feliz'} my={-1} mx={-0.3} moja={1} />
          {Array.from({length: 12}, (_, i) => <path key={i} d={`M${270 + i * 46} 1230 L${305 + i * 40} 1500`} stroke="#8E9AA7" strokeWidth={6} />)}
          {[1290, 1360, 1430].map((y) => <path key={y} d={`M${260 + (y - 1230) * 0.15} ${y} H${820 - (y - 1230) * 0.15}`} stroke="#8E9AA7" strokeWidth={6} />)}
          <path d="M260 1230 L820 1230 L780 1500 L300 1500 Z" fill="none" stroke="#B8C3CE" strokeWidth={10} strokeLinejoin="round" />
        </g>
      </Cam>
      <Sello x={540} y={plano === 0 ? 1450 : 1480} k={plano === 0 ? prog(t, tHor - 0.1, tHor + 0.15) : 0} texto="HORNO" c="#E0662A" r={-6} />
      {plano === 1 ? <Rot x={540} y={1300} ax={540} ay={1020} k={prog(t, tRes, tRes + 0.25)}>resistencia</Rot> : null}
      {plano === 2 ? <Rot x={790} y={1010} ax={540 + 100 * z} ay={960 + (640 - fy) * z + 60 * z} k={prog(t, tVen, tVen + 0.25) * (1 - prog(t, tAir, tAir + 0.2))}>ventilador</Rot> : null}
      <Vin />
    </g>
  );
};

// e3 · «Ocho de cada diez gramos de una papa cruda son agua.»
const EscAgua: React.FC<E> = ({t, d, c}) => {
  const tOcho = c('Ocho'), tDiez = c('diez'), tPapa = c('papa'), tAgua = c('agua');
  const B = t >= tPapa;
  const z = B ? lerp(1.0, 1.08, prog(t, tPapa, d)) : lerp(1.12, 1.0, prog(t, 0, tPapa));
  const nivel = ease(prog(t, tOcho, tDiez + 0.3));
  const vaso = ease(prog(t, tPapa + 0.2, tAgua + 0.1));
  return (
    <g>
      <LuzDefs /><MisDefs />
      {!B ? (
        <Cam z={z} fx={540} fy={1000}>
          <FondoPulpa t={t} />
          {/* papa partida a lo largo: se ve la pulpa y el agua que la llena */}
          <g transform="translate(330 1080) rotate(-6)">
            <circle r={520} fill="url(#faHaloAzul)" opacity={0.6} />
            <Papa t={t} x={0} y={0} s={1.75} moja={1} boca={t > tDiez ? 'o' : 'feliz'} mx={0.8} my={-0.4} />
            <clipPath id="faClipAgua"><rect x={-90} y={-300} width={180} height={620} rx={30} /></clipPath>
            <g clipPath="url(#faClipAgua)">
              <rect x={-100} y={320 - nivel * 620 * 0.8} width={200} height={700} fill="#4FB0E8" opacity={0.55} />
              <path d={`M-100 ${320 - nivel * 496} q25 ${-10 + Math.sin(t * 6) * 6} 50 0 t50 0 t50 0 t50 0`} stroke="#E8F8FF" strokeWidth={8} fill="none" />
            </g>
          </g>
          <Gota t={t} x={180} y={760} s={0.5} r={-14} tiembla={0.6} fase={0.2} mx={0.6} />
          <Gota t={t} x={470} y={1420} s={0.45} r={12} tiembla={0.6} fase={1.1} mx={-0.4} my={-0.5} />
          {/* diez cubitos: se llenan ocho */}
          {Array.from({length: 10}, (_, i) => {
            const col = i % 2, fila = Math.floor(i / 2), x = 770 + col * 140, y = 620 + fila * 150;
            const lleno = i < 8 ? back(prog(t, tOcho + i * 0.07, tOcho + i * 0.07 + 0.18)) : 0;
            const aparece = back(prog(t, i * 0.03 - 0.1, i * 0.03 + 0.1));
            return (
              <g key={i} transform={`translate(${x} ${y}) scale(${aparece})`}>
                <rect x={-58} y={-58} width={116} height={116} rx={20} fill="#FFF3C4" stroke="#C9A050" strokeWidth={6} />
                {lleno > 0 ? <rect x={-52} y={-52} width={104} height={104} rx={16} fill="url(#faAgua)" transform={`scale(${lleno})`} /> : null}
                {i >= 8 && t > tDiez ? <rect x={-62} y={-62} width={124} height={124} rx={22} fill="none" stroke="#FFF" strokeWidth={6} opacity={golpe(t, tDiez, 0.5)} /> : null}
              </g>
            );
          })}
          <g transform={`translate(840 1420) scale(${back(prog(t, tOcho + 0.5, tOcho + 0.75))})`}>
            <Txt x={0} y={0} s={130} c="#1F6EAE">8</Txt><Txt x={110} y={0} s={70} c="#7A5A20">/10</Txt>
          </g>
        </Cam>
      ) : (
        <Cam z={z} fx={540} fy={1000}>
          <FondoPulpa t={t} z={1.7} />
          {/* células grandes con su gota de agua dentro */}
          {[[260, 760, 0.62], [470, 1120, 0.7], [210, 1400, 0.56], [640, 700, 0.5]].map(([x, y, s], i) => (
            <g key={i}>
              <circle cx={x} cy={y} r={200 * s + 60} fill="#FFF8D8" opacity={0.5} />
              <Gota t={t} x={x} y={y} s={s * 2.2} r={Math.sin(t * 2 + i) * 8} boca={t > tAgua ? 'risa' : 'o'} fase={i} mx={0.6} my={0} />
            </g>
          ))}
          {/* vaso que se llena hasta 79 g de cada 100 */}
          <g transform="translate(840 1130)">
            <circle r={300} fill="url(#faHaloAzul)" opacity={0.7} />
            <clipPath id="faClipVaso"><path d="M-130 -260 L130 -260 L104 250 L-104 250 Z" /></clipPath>
            <g clipPath="url(#faClipVaso)">
              <rect x={-140} y={250 - vaso * 510 * 0.79} width={280} height={600} fill="url(#faAgua)" />
              <path d={`M-140 ${250 - vaso * 403} q35 ${-12 + Math.sin(t * 7) * 8} 70 0 t70 0 t70 0 t70 0`} stroke="#fff" strokeWidth={8} fill="none" opacity={0.8} />
            </g>
            <path d="M-130 -260 L130 -260 L104 250 L-104 250 Z" fill="none" stroke="#E8F4FA" strokeWidth={12} strokeLinejoin="round" />
            <path d="M-100 -220 L-82 200" stroke="#fff" strokeWidth={10} opacity={0.45} strokeLinecap="round" />
            <path d="M-150 -146 h40" stroke="#1F3A5A" strokeWidth={6} />
            {vaso > 0.6 ? <g transform={`scale(${back(prog(t, tAgua - 0.1, tAgua + 0.15))})`}><Txt x={0} y={60} s={92} c="#fff">79 g</Txt><Txt x={0} y={118} s={44} c="#E8F8FF">de 100 g</Txt></g> : null}
          </g>
          <Rot x={330} y={560} ax={260} ay={700} k={prog(t, tPapa + 0.1, tPapa + 0.35)}>agua</Rot>
        </Cam>
      )}
      {B ? <Fuente x={540} y={1490} texto="USDA · papa cruda" k={prog(t, tAgua - 0.3, tAgua)} /> : null}
      <Vin />
    </g>
  );
};

// e4 · «Mientras haya agua fuera, la papa no pasa de cien grados.»
const EscCien: React.FC<E> = ({t, d, c}) => {
  const tAgua = c('agua'), tFuera = c('fuera'), tPapa = c('papa'), tCien = c('cien'), tGra = c('grados');
  const B = t >= tPapa;
  const brillo = prog(t, tAgua - 0.1, tAgua + 0.45);
  const k = B ? (t < tCien ? lerp(0.4, 1, ease(prog(t, tPapa, tCien))) : 1 + Math.abs(Math.sin(t * 30)) * 0.012) : 0;
  const ding = golpe(t, tCien, 0.5), tope = prog(t, tGra - 0.05, tGra + 0.2);
  return (
    <g>
      <LuzDefs /><MisDefs />
      {!B ? (
        <Cam z={lerp(1.14, 1.2, prog(t, 0, tPapa))} fx={540} fy={1040}>
          <FondoSuperficie t={t} moja={1} dx={t * 160} hor={1000} />
          {brillo > 0 && brillo < 1 ? <path d={`M${lerp(-500, 1500, brillo)} 1120 l140 0 l-260 500 l-140 0 Z`} fill="#FFFFFF" opacity={0.45 * Math.sin(brillo * Math.PI)} /> : null}
          <Viento t={t} y0={860} y1={1060} n={10} vel={1400} col="#FFB04A" o={0.6} />
          <VaporSube t={t} x={760} y={1320} w={300} n={6} alto={360} o={0.55} />
          <VaporSube t={t + 0.5} x={240} y={1250} w={200} n={5} alto={300} o={0.5} />
          <Gota t={t} x={400} y={1170} s={0.6} r={6} suda fase={2} mx={0.4} my={-0.6} tiembla={0.3} />
          <Gota t={t} x={190} y={1330} s={0.95} r={-8} suda fase={0} mx={0.5} my={-0.5} tiembla={0.3} />
          <Gota t={t} x={800} y={1290} s={0.85} r={10} suda fase={1} mx={-0.6} my={-0.5} tiembla={0.3} />
          <Gota t={t} x={520} y={1440} s={1.15} r={-4} suda fase={3} mx={0} my={-0.8} tiembla={0.3} boca={t > tFuera ? 'triste' : 'o'} />
          <Gota t={t} x={860} y={1500} s={1.0} r={8} suda fase={4} mx={-0.5} my={-0.6} tiembla={0.3} />
          <Gota t={t} x={110} y={1530} s={0.8} r={-6} suda fase={5} mx={0.5} my={-0.6} tiembla={0.3} />
          <Rot x={720} y={720} ax={780} ay={1210} k={prog(t, tFuera - 0.05, tFuera + 0.2)}>aún mojada</Rot>
        </Cam>
      ) : (
        <Cam z={lerp(1.1, 1.15, prog(t, tPapa, d))} fx={540} fy={990}>
          <FondoSuperficie t={t} moja={1} hor={960} dx={400 + t * 60} />
          <Viento t={t} y0={820} y1={980} n={8} vel={1400} col="#FFB04A" o={0.5} />
          <circle cx={300} cy={1020} r={380} fill="url(#faHalo)" opacity={0.35 + ding * 0.4} />
          <Termometro x={300} y={1150} s={1.05} k={k} tope={tope} ding={ding} />
          <VaporSube t={t} x={740} y={1220} w={260} n={6} alto={340} o={0.6} />
          <Gota t={t} x={720} y={1260} s={1.25} r={-6} suda fase={0} mx={-1} my={-0.3} tiembla={t > tCien ? 1 : 0.3} boca={t > tCien ? 'o' : 'triste'} />
          <Gota t={t} x={880} y={1450} s={0.85} r={8} suda fase={1.5} mx={-1} my={-0.5} tiembla={0.4} />
          <Gota t={t} x={600} y={1480} s={0.7} r={-12} suda fase={2.5} mx={-1} my={-0.6} tiembla={0.4} />
          <Gota t={t} x={900} y={1080} s={0.55} r={12} suda fase={3.5} mx={-1} my={0} tiembla={0.4} />
        </Cam>
      )}
      <Vin />
    </g>
  );
};

// e5 · «El aire rápido se la va quitando. ¿Y luego?»
const EscViento: React.FC<E> = ({t, d, c}) => {
  const tAire = c('aire'), tQuit = c('quitando'), tLuego = c('luego');
  const B = t >= tQuit;
  const empuje = easeOut(prog(t, tAire - 0.05, tAire + 0.3));
  const aplasta = golpe(t, tAire, 0.3);
  const charco = lerp(1, 0.55, prog(t, 0, tQuit));
  return (
    <g>
      <LuzDefs /><MisDefs />
      {!B ? (
        <Cam z={lerp(1.1, 1.16, prog(t, 0, tQuit))} fx={540} fy={1080} rot={-1.5}>
          <FondoSuperficie t={t} moja={charco} dx={t * 300} hor={1020} />
          <Helice t={t} x={870} y={800} s={1.45} ang={t * 1400} sopla={1} esfuerzo={1} boca="o" mx={-1} my={0.4} />
          <Viento t={t} y0={760} y1={1500} n={16} vel={2200} o={0.25 + 0.55 * empuje} />
          {[[160, 1180, 0.6], [420, 1240, 0.75], [660, 1300, 0.8], [260, 1420, 1.0], [560, 1470, 0.9], [120, 1520, 0.7], [800, 1460, 0.7]].map(([x, y, s], i) => (
            <g key={i} transform={`translate(${x - empuje * (60 + i * 12)} ${y}) scale(${1 + aplasta * 0.25} ${1 - aplasta * 0.25}) translate(${-x} ${-y})`}>
              <Gota t={t} x={x} y={y} s={s} r={-22 * empuje} tiembla={1} fase={i * 0.7} mx={0.8} my={0} boca="o" />
            </g>
          ))}
        </Cam>
      ) : (
        <Cam z={lerp(1.3, 1.38, prog(t, tQuit, d))} fx={540} fy={1000}>
          <FondoSuperficie t={t} moja={lerp(0.55, 0.25, prog(t, tQuit, d))} dx={t * 300} />
          <Viento t={t} y0={800} y1={1400} n={12} vel={2200} o={0.5} />
          {[[360, 1180], [540, 1240], [720, 1170]].map(([x, y], i) => {
            const q = prog(t, tQuit + i * 0.12, tQuit + 0.5 + i * 0.12);
            return (
              <g key={i}>
                <Gota t={t} x={x} y={y - q * 260} s={1.15 * (1 - q * 0.5)} o={1 - q} tiembla={1} fase={i} boca="o" my={-1} />
                {q > 0 ? <VaporSube t={t - tQuit} x={x} y={y - q * 100} w={140} n={5} alto={320} o={0.8} /> : null}
              </g>
            );
          })}
          <ellipse cx={540} cy={1330} rx={lerp(180, 70, prog(t, tQuit, d))} ry={lerp(30, 12, prog(t, tQuit, d))} fill="#8FD4F4" opacity={0.85} />
          <Gota t={t} x={540} y={1290} s={0.85} fase={4} boca={t > tLuego ? 'o' : 'triste'} mx={0} my={-1} tiembla={0.6} />
        </Cam>
      )}
      {B && t > tLuego - 0.1 ? (
        <g transform={`translate(540 760) scale(${back(prog(t, tLuego - 0.1, tLuego + 0.15))}) rotate(${Math.sin(t * 5) * 4})`}>
          <circle r={150} fill="#FFF6EC" opacity={0.92} />
          <Txt x={0} y={90} s={260} c="#E0662A">?</Txt>
        </g>
      ) : null}
      <Vin />
    </g>
  );
};

// e6 · «¡Seca la superficie, por fin sube y se dora!»
const EscDora: React.FC<E> = ({t, d, c}) => {
  const tSeca = c('Seca'), tSup = c('superficie'), tPor = c('por'), tSube = c('sube'), tDora = c('dora');
  const B = t >= tPor;
  const seca = prog(t, 0, tSup);
  const dor = ease(prog(t, tDora - 0.15, tDora + 0.25));
  const k = t < tSube - 0.1 ? 1 : lerp(1, 1.55, easeOut(prog(t, tSube - 0.1, tSube + 0.5)));
  const flash = golpe(t, tDora, 0.4);
  return (
    <g>
      <LuzDefs /><MisDefs />
      {!B ? (
        <Cam z={lerp(1.22, 1.15, prog(t, 0, tPor))} fx={540} fy={1070}>
          <FondoSuperficie t={t} moja={1 - seca} dorado={0.15} dx={t * 80} />
          <Resistencia x={540} y={730} w={1000} calor={1} t={t} />
          <Espiral t={t} cx={540} cy={900} rx={340} ry={80} n={6} vel={3} />
          <ellipse cx={540} cy={1150} rx={360} ry={420} fill="url(#faHalo)" opacity={0.5} />
          <Sombra x={540} y={1450} rx={220} ry={36} />
          <Papa t={t} x={540} y={1150} s={1.5} moja={1 - seca} dorado={0.1} boca={t > tSeca + 0.2 ? 'risa' : 'o'} mx={0} my={-0.4} />
          <Gota t={t} x={240} y={1400 - seca * 300} s={0.5} o={1 - seca} fase={1} boca="o" my={-1} />
          <Gota t={t} x={840} y={1380 - seca * 340} s={0.5} o={1 - seca} fase={2} boca="o" my={-1} />
        </Cam>
      ) : (
        <Cam z={lerp(1.15, 1.21, prog(t, tPor, d))} fx={540} fy={1050}>
          <FondoSuperficie t={t} moja={0} dorado={0.15 + 0.85 * dor} dx={300 + t * 80} />
          <circle cx={700} cy={1140} r={420} fill="url(#faHalo)" opacity={0.5 + flash * 0.4} />
          <Termometro x={250} y={1130} s={1.0} k={k} rompe={prog(t, tSube, tSube + 0.4)} />
          <Sombra x={700} y={1430} rx={200} ry={34} />
          <Papa t={t} x={700} y={1140} s={1.35} dorado={dor} boca={t > tDora ? 'risa' : 'feliz'} mx={-0.6} my={-0.4} />
          {[0, 1, 2, 3, 4, 5, 6].map((i) => <Chispa key={i} x={700 + Math.cos(i * 0.9) * 280} y={1080 + Math.sin(i * 1.7) * 320} k={prog(t, tDora + i * 0.04, tDora + 0.4 + i * 0.04)} s={1.2} />)}
          <Espiral t={t} cx={700} cy={860} rx={260} ry={60} n={5} vel={3} col="#FFD27A" />
        </Cam>
      )}
      {!B ? <Sello x={540} y={640} k={prog(t, tSeca - 0.1, tSeca + 0.15)} texto="SECA" c="#2F9E5A" r={-7} /> : null}
      {flash > 0 ? <rect x={0} y={0} width={1080} height={1920} fill="#FFE7A0" opacity={flash * 0.45} /> : null}
      <Vin />
    </g>
  );
};

// e7 · «Azúcares y proteínas se tuestan: Maillard, como la corteza del pan.»
const AZ: P[] = [{x: 200, y: 700}, {x: 470, y: 620}, {x: 780, y: 690}, {x: 880, y: 940}, {x: 300, y: 1000}, {x: 620, y: 980}, {x: 190, y: 1310}, {x: 760, y: 1260}, {x: 480, y: 1420}];
const EscMaillard: React.FC<E> = ({t, d, c}) => {
  const tAz = c('Azúcares'), tPro = c('proteínas'), tTue = c('tuestan'), tMai = c('Maillard'), tCor = c('corteza'), tPan = c('pan');
  const B = t >= tMai;
  const tost = ease(prog(t, tTue - 0.05, tTue + 0.35));
  const junta = ease(prog(t, tPro, tTue));
  const flash = golpe(t, tTue + 0.1, 0.4);
  const panK = easeOut(prog(t, tCor - 0.35, tCor + 0.05));
  return (
    <g>
      <LuzDefs /><MisDefs />
      {!B ? (
        <Cam z={lerp(1.45, 1.1, easeOut(prog(t, 0, 0.6)))} fx={540} fy={880}>
          <FondoMicro t={t} tost={tost} />
          {AZ.map((p, i) => {
            const k = back(prog(t, tAz - 0.12 + i * 0.05, tAz + 0.12 + i * 0.05));
            const salta = Math.abs(Math.sin(t * 7 + i)) * 20 * (1 - junta);
            return <g key={i} transform={`translate(${p.x} ${p.y - salta}) scale(${k}) translate(${-p.x} ${-p.y})`}><Azucar t={t} x={p.x} y={p.y} s={0.95} tost={tost} fase={i} boca={tost > 0.5 ? 'risa' : 'feliz'} /></g>;
          })}
          {AZ.slice(0, 7).map((p, i) => {
            const k = prog(t, tPro - 0.1 + i * 0.04, tPro + 0.1 + i * 0.04);
            const desde = {x: i % 2 ? 1300 : -250, y: p.y + 120};
            const a = {x: p.x + 150, y: p.y + 40};
            return k > 0 ? <Proteina key={i} t={t} x={lerp(desde.x, a.x, junta)} y={lerp(desde.y, a.y, junta)} s={0.9} r={i % 2 ? 10 : -10} tost={tost} fase={i} boca={tost > 0.5 ? 'risa' : 'feliz'} /> : null;
          })}
          {tost > 0 ? <VaporSube t={t} x={540} y={1300} w={900} n={10} alto={700} o={0.5 * tost} /> : null}
          {[0, 1, 2, 3, 4, 5].map((i) => <Chispa key={i} x={AZ[i].x + 70} y={AZ[i].y - 40} k={prog(t, tTue + i * 0.05, tTue + 0.4 + i * 0.05)} s={1.1} />)}
          <Rot x={300} y={540} ax={200} ay={650} k={prog(t, tAz, tAz + 0.25) * (1 - prog(t, tPro + 0.3, tPro + 0.5))}>azúcares</Rot>
          <Rot x={720} y={1390} ax={640} ay={1290} k={prog(t, tPro + 0.1, tPro + 0.35)}>proteínas</Rot>
        </Cam>
      ) : (
        <Cam z={lerp(1.08, 1.14, prog(t, tMai, d))} fx={540} fy={930}>
          <FondoMicro t={t} tost={1} />
          <circle cx={540} cy={860} r={330} fill="url(#faHalo)" opacity={0.6} />
          <g transform={`translate(540 860) rotate(${t * 120})`}>
            <circle r={290} fill="none" stroke="#FFE7A0" strokeWidth={22} strokeDasharray="300 155" />
            {[0, 1].map((i) => <path key={i} d="M0 -26 L44 0 L0 26 Z" transform={`rotate(${i * 180 + 30}) translate(0 -290) rotate(0)`} fill="#FFE7A0" />)}
          </g>
          <g transform={`translate(540 860) scale(${back(prog(t, tMai - 0.05, tMai + 0.2))})`}>
            <Txt x={0} y={32} s={96} c="#FFF6E2" ls={3}>MAILLARD</Txt>
          </g>
          {[0, 1, 2, 3].map((i) => {
            const a = t * 1.4 + i * Math.PI / 2;
            return (
              <g key={i}>
                <Azucar t={t} x={540 + Math.cos(a) * 400} y={860 + Math.sin(a) * 300} s={0.6} tost={1} fase={i} boca="risa" />
                <Proteina t={t} x={540 + Math.cos(a) * 400 + 100} y={860 + Math.sin(a) * 300 + 30} s={0.55} tost={1} fase={i} boca="risa" />
              </g>
            );
          })}
          {panK > 0 ? <Pan t={t} x={lerp(1400, 640, panK)} y={1340} s={0.95} r={Math.sin(t * 6) * 5 * (t > tPan ? 1 : 0.3)} boca={t > tPan ? 'risa' : 'feliz'} mx={-0.6} my={-0.6} /> : null}
          <Rot x={260} y={1440} ax={480} ay={1250} k={prog(t, tCor, tCor + 0.25)}>corteza</Rot>
        </Cam>
      )}
      {flash > 0 ? <rect x={0} y={0} width={1080} height={1920} fill="#FFD27A" opacity={flash * 0.4} /> : null}
      <Vin />
    </g>
  );
};

// e8 · «Lo crujiente no lo pone el aceite: lo pone el aire.»
const EscAire: React.FC<E> = ({t, d, c}) => {
  const tCru = c('crujiente'), tAce = c('aceite'), tAire = c('aire');
  const B = t >= tAce;
  const crack = golpe(t, tCru + 0.05, 0.35);
  const encoge = easeOut(prog(t, tAce, tAce + 0.35));
  const medalla = back(prog(t, tAire - 0.1, tAire + 0.2));
  return (
    <g>
      <LuzDefs /><MisDefs />
      {!B ? (
        <Cam z={lerp(1.0, 1.14, prog(t, 0, tAce))} fx={540} fy={1060}>
          <FondoCamara t={t} />
          <CestoArriba id="g8" x={540} y={1090} r={400} calor={0.8} />
          {[[360, 1000, -24, 0.8], [540, 1080, 4, 0.95], [720, 1010, 22, 0.8], [420, 1280, -70, 0.7], [680, 1290, 76, 0.7]].map(([x, y, r, s], i) => (
            <g key={i} transform={`translate(${x} ${y}) scale(${1 + crack * 0.06}) translate(${-x} ${-y})`}>
              <Papa t={t} x={x} y={y} s={s} r={r} dorado={1} boca={t > tCru ? 'risa' : 'feliz'} fase={i} mx={0} my={-0.6} cara={i < 3} />
            </g>
          ))}
          {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => <Chispa key={i} x={540 + Math.cos(i * 0.8) * 330} y={1080 + Math.sin(i * 0.8) * 300} k={prog(t, tCru + i * 0.03, tCru + 0.4 + i * 0.03)} s={1.3} c="#FFF2B0" />)}
          {crack > 0 ? [0, 1, 2].map((i) => <path key={i} d={`M${380 + i * 160} ${900 - crack * 40} l20 -30 l-14 -10 l24 -34`} stroke="#FFF2B0" strokeWidth={8} fill="none" strokeLinecap="round" opacity={crack} />) : null}
          <Espiral t={t} cx={540} cy={860} rx={380} ry={110} n={6} vel={2.6} col="#FFD27A" />
          <Resistencia x={540} y={560} w={880} calor={1} t={t} />
        </Cam>
      ) : (
        <Cam z={lerp(1.12, 1.17, prog(t, tAce, d))} fx={540} fy={1000}>
          <FondoCocina t={t} calido={0.45} mesa={1380} lampX={540} />
          {/* plato de papas doradas en el centro: el premio */}
          <g transform="translate(540 1400)">
            <Sombra x={0} y={20} rx={250} ry={40} />
            <ellipse rx={240} ry={64} fill="#F4F0E6" filter="url(#faVMetal)" />
            <ellipse rx={180} ry={42} fill="#E4DCCB" />
            {[-120, -60, 0, 60, 120].map((xx, i) => <Papa key={i} t={t} x={xx} y={-60} s={0.36} r={-30 + i * 15} dorado={1} cara={i === 2} boca="risa" fase={i} my={-0.5} />)}
          </g>
          {/* el aceite, encogido: «yo no fui» */}
          <Aceite t={t} x={200} y={1390} s={0.9} r={-8 - encoge * 6} encoge={encoge} mx={-1} my={0.3} boca="triste" />
          {encoge > 0.5 ? <path d={GOTA} transform={`translate(250 ${1040 + ((t * 1.5) % 1) * 50}) scale(0.25)`} fill="#CFEFFF" /> : null}
          {/* Ventu con su medalla */}
          <Helice t={t} x={800} y={880} s={0.72} ang={t * 900} sopla={0.4} boca={t > tAire ? 'risa' : 'feliz'} mx={-0.5} my={0.4} />
          {medalla > 0 ? (
            <g transform={`translate(800 1080) scale(${medalla})`}>
              <path d="M-40 -110 L0 -10 L40 -110" stroke="#D8343A" strokeWidth={22} fill="none" />
              <circle cx={0} cy={36} r={60 + golpe(t, tAire + 0.2, 0.4) * 30} fill="url(#faHalo)" />
              <circle cx={0} cy={36} r={54} fill="#F2B544" stroke="#B87A1A" strokeWidth={8} filter="url(#faVMetal)" />
              <path d="M0 6 L9 26 L30 28 L14 42 L19 64 L0 52 L-19 64 L-14 42 L-30 28 L-9 26 Z" fill="#FFF2B0" />
            </g>
          ) : null}
          {[0, 1, 2, 3, 4].map((i) => <Chispa key={i} x={800 + Math.cos(i * 1.3) * 160} y={1100 + Math.sin(i * 1.3) * 120} k={prog(t, tAire + 0.1 + i * 0.05, tAire + 0.5 + i * 0.05)} s={1} />)}
        </Cam>
      )}
      {B ? <Sello x={540} y={640} k={prog(t, tAire - 0.08, tAire + 0.15)} texto="AIRE" c="#E0662A" r={-6} /> : null}
      <Vin />
    </g>
  );
};

// Móvil dibujado (el del espectador) con flecha de enviar
const MovilMano: React.FC<{x: number; y: number; s?: number; r?: number; pulsa?: number}> = ({x, y, s = 1, r = 0, pulsa = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <rect x={-110} y={-210} width={220} height={420} rx={34} fill="#14171C" filter="url(#faVMetal)" />
    <rect x={-96} y={-192} width={192} height={384} rx={24} fill="#1F3A2E" />
    <Papa t={0} x={0} y={-40} s={0.32} dorado={1} boca="risa" />
    <g transform={`translate(0 130) scale(${1 + pulsa * 0.3})`}>
      <circle r={44} fill={K.ambar} />
      <path d="M-18 -20 L24 0 L-18 20 L-10 0 Z" fill="#fff" />
    </g>
  </g>
);

// e9 · «Mándaselo a quien compró la freidora para cenar ligero.»
const EscEnvia: React.FC<E> = ({t, d, c}) => {
  const tMan = c('Mándaselo'), tFre = c('freidora'), tLig = c('ligero');
  const B = t >= tFre;
  const vuelo = ease(prog(t, tMan, tFre - 0.1));
  const pA = {x: lerp(230, 690, vuelo), y: lerp(1150, 960, vuelo) - Math.sin(vuelo * Math.PI) * 260};
  const llega = t > tFre - 0.1;
  const cinta = ease(prog(t, tFre, tFre + 0.4));
  const lig = golpe(t, tLig, 0.5);
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={B ? lerp(1.5, 1.6, prog(t, tFre, d)) : lerp(1.14, 1.19, prog(t, 0, tFre))} fx={B ? 520 : 540} fy={B ? 1180 : 1000}>
        <FondoCocina t={t} calido={0.3} mesa={1400} lampX={600} />
        <Persona t={t} x={720} yMesa={1405} s={0.72} gesto={llega ? 'sorpresa' : 'alivio'} mx={llega ? 0 : -0.8} my={llega ? -0.5 : 0} />
        <Freidora t={t} x={350} y={1405} s={0.7} cinta={B ? cinta + 0.0001 : 0.0001} luz={0.15} />
        {/* caja de cartón con la etiqueta «LIGERO» delante de la persona */}
        <g transform="translate(720 1405)">
          <Sombra x={0} y={6} rx={200} ry={30} />
          <path d="M-190 -250 L190 -250 L190 0 L-190 0 Z" fill="#C9965A" filter="url(#faVMetal)" />
          <path d="M-190 -250 L-230 -310 L-30 -310 L0 -250 Z" fill="#B07E46" />
          <path d="M190 -250 L230 -300 L40 -300 L0 -250 Z" fill="#D8A868" />
          <path d="M-190 -200 H190" stroke="#9A6A36" strokeWidth={6} />
          <g transform={`translate(0 -110) rotate(-4) scale(${1 + lig * 0.15})`}>
            {lig > 0 ? <rect x={-160} y={-62} width={320} height={124} rx={20} fill="url(#faHalo)" opacity={lig} /> : null}
            <rect x={-140} y={-48} width={280} height={96} rx={14} fill="#FFF6DC" stroke="#2F9E5A" strokeWidth={6} />
            <Txt x={0} y={20} s={58} c="#2F7A4A">LIGERO</Txt>
          </g>
          {t > tLig ? <g transform={`translate(150 -190) scale(${back(prog(t, tLig, tLig + 0.2))})`}><circle r={46} fill="#E0662A" /><Txt x={0} y={26} s={72} c="#fff">?</Txt></g> : null}
        </g>
        {llega ? <g transform={`translate(690 ${930 - prog(t, tFre - 0.1, tFre + 0.5) * 60}) scale(${back(prog(t, tFre - 0.1, tFre + 0.15))})`} opacity={1 - prog(t, tFre + 0.6, tFre + 0.9)}><path d="M0 30 C-60 -20 -40 -70 0 -40 C40 -70 60 -20 0 30 Z" fill="#FF5A7A" /></g> : null}
        {!B ? <MovilMano x={190} y={1300} s={0.9} r={-12} pulsa={golpe(t, tMan, 0.3)} /> : null}
        {vuelo > 0 && vuelo < 1 ? (
          <g transform={`translate(${pA.x} ${pA.y}) rotate(${-20 + vuelo * 40}) scale(1.1)`}>
            <path d="M-60 0 L60 -30 L-20 30 Z" fill="#FFFFFF" />
            <path d="M-20 30 L60 -30 L-6 6 Z" fill="#C8D4DC" />
          </g>
        ) : null}
        {vuelo > 0 && vuelo < 1 ? <path d={`M230 1150 Q460 ${780} ${pA.x} ${pA.y}`} stroke="#FFFFFF" strokeWidth={6} strokeDasharray="14 16" fill="none" opacity={0.5} /> : null}
      </Cam>
      <Vin />
    </g>
  );
};

// e10 · «Seca bien tus papas y no amontones el cesto.»
const Tabla: React.FC = () => (
  <g>
    <rect x={-400} y={-400} width={1880} height={2800} fill="url(#faMadTop)" />
    <rect x={-400} y={-400} width={1880} height={2800} fill="#fff" filter="url(#madera)" opacity={0.5} />
    {[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M-400 ${300 + i * 330} H1480`} stroke="#5A3018" strokeWidth={6} opacity={0.5} />)}
    <rect x={-400} y={-400} width={1880} height={900} fill="#2A140A" opacity={0.35} />
  </g>
);
const Pano: React.FC<{x: number; y: number; w: number; h: number; r?: number}> = ({x, y, w, h, r = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${r})`}>
    <rect x={-w / 2 + 10} y={-h / 2 + 14} width={w} height={h} rx={20} fill="#000" opacity={0.25} />
    <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={20} fill="#F6F0E4" />
    {Array.from({length: Math.floor(w / 80)}, (_, i) => <rect key={`v${i}`} x={-w / 2 + i * 80 + 20} y={-h / 2} width={40} height={h} fill="#D84A4A" opacity={0.45} />)}
    {Array.from({length: Math.floor(h / 80)}, (_, i) => <rect key={`h${i}`} x={-w / 2} y={-h / 2 + i * 80 + 20} width={w} height={40} fill="#D84A4A" opacity={0.45} />)}
  </g>
);
const EscSeca: React.FC<E> = ({t, d, c}) => {
  const tSeca = c('Seca'), tPapas = c('papas'), tNo = c('no'), tAmon = c('amontones'), tCesto = c('cesto');
  const B = t >= tNo;
  const barre = ease(prog(t, tSeca, tPapas + 0.25));
  const xBarre = lerp(-260, 1340, barre);
  const tache = back(prog(t, tAmon - 0.05, tAmon + 0.2)), check = back(prog(t, tCesto - 0.05, tCesto + 0.2));
  return (
    <g>
      <LuzDefs /><MisDefs />
      {!B ? (
        <Cam z={lerp(1.16, 1.22, prog(t, 0, tNo))} fx={540} fy={1060}>
          <Tabla />
          <Pano x={540} y={1060} w={900} h={760} r={-3} />
          {[0, 1, 2, 3, 4].map((i) => {
            const x = 180 + i * 180, seco = x < xBarre ? 1 : 0;
            return <Papa key={i} t={t} x={x} y={1060 + (i % 2) * 40} s={0.72} r={4 - i * 2} moja={1 - seco} boca={seco ? 'risa' : 'o'} fase={i} mx={0} my={-0.3} />;
          })}
          {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => {
            const x0 = 180 + (i % 5) * 180, q = prog(xBarre, x0 - 40, x0 + 260);
            return q > 0 && q < 1 ? <Gota key={i} t={t} x={x0 + q * 220} y={980 + (i > 4 ? 140 : 0) - Math.sin(q * Math.PI) * 220} s={0.3} r={q * 200} o={1 - q} fase={i} /> : null;
          })}
          {barre > 0 && barre < 1 ? <Pano x={xBarre} y={1060} w={260} h={720} r={8} /> : null}
          {[0, 1, 2, 3].map((i) => <Chispa key={i} x={200 + i * 220} y={900} k={prog(t, tSeca + 0.2 + i * 0.12, tSeca + 0.6 + i * 0.12)} s={1} c="#FFFFFF" />)}
        </Cam>
      ) : (
        <Cam z={lerp(0.98, 1.02, prog(t, tNo, d))} fx={540} fy={1080}>
          <Tabla />
          <CestoArriba id="g10a" x={270} y={1100} r={230} />
          <CestoArriba id="g10b" x={810} y={1100} r={230} calor={0.5} />
          {Array.from({length: 10}, (_, i) => <Papa key={i} t={t} x={270 + (rnd(i, 5) - 0.5) * 260} y={1100 + (rnd(i, 6) - 0.5) * 260} s={0.48} r={rnd(i, 7) * 180} moja={1} cara={i % 3 === 0} boca="o" fase={i} />)}
          <VaporSube t={t} x={270} y={1100} w={300} n={7} alto={340} o={0.7} />
          {[-105, -35, 35, 105].map((dx, i) => <Papa key={i} t={t} x={810 + dx} y={1100} s={0.5} r={0} dorado={0.7} boca="risa" fase={i} my={-0.4} />)}
          <path d="M700 1300 L650 1300 M920 1300 L970 1300" stroke="#FFF6DC" strokeWidth={10} strokeLinecap="round" />
          <path d="M645 1300 l18 -14 M645 1300 l18 14 M975 1300 l-18 -14 M975 1300 l-18 14" stroke="#FFF6DC" strokeWidth={10} strokeLinecap="round" />
        </Cam>
      )}
      {B ? (
        <g>
          <g transform={`translate(270 980) scale(${tache})`}>{tache > 0 ? <path d="M-170 -170 L170 170 M170 -170 L-170 170" stroke="#D8343A" strokeWidth={38} strokeLinecap="round" /> : null}</g>
          <g transform={`translate(810 690) scale(${check})`}>{check > 0 ? <g><circle r={70} fill="#2F9E5A" /><path d="M-32 0 L-8 26 L36 -26" stroke="#fff" strokeWidth={16} fill="none" strokeLinecap="round" strokeLinejoin="round" /></g> : null}</g>
          <Rot x={810} y={1440} ax={810} ay={1310} k={prog(t, tCesto, tCesto + 0.25)}>espacio</Rot>
        </g>
      ) : null}
      <Vin />
    </g>
  );
};

// e11 · «Cenas en la freidora, no ves cambios y no sabes qué falla.»
const Reloj: React.FC<{x: number; y: number; t: number}> = ({x, y, t}) => (
  <g transform={`translate(${x} ${y})`}>
    <circle r={66} fill="#F4EEDD" stroke="#2A2E36" strokeWidth={10} filter="url(#faVMetal)" />
    {[0, 1, 2, 3].map((i) => <circle key={i} cx={Math.cos(i * Math.PI / 2) * 50} cy={Math.sin(i * Math.PI / 2) * 50} r={5} fill="#2A2E36" />)}
    <path d="M0 0 L-36 0" stroke="#1C100B" strokeWidth={8} strokeLinecap="round" />
    <path d={`M0 0 L${Math.cos(-Math.PI / 2 + t * 0.4) * 50} ${Math.sin(-Math.PI / 2 + t * 0.4) * 50}`} stroke="#1C100B" strokeWidth={5} strokeLinecap="round" />
  </g>
);
const Plato: React.FC<{t: number; x: number; y: number; s?: number; lleno?: boolean}> = ({t, x, y, s = 1, lleno = false}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <Sombra x={0} y={16} rx={210} ry={36} />
    <ellipse rx={200} ry={56} fill="#F4F0E6" filter="url(#faVMetal)" />
    <ellipse rx={150} ry={38} fill="#E4DCCB" />
    {lleno ? (
      <g>
        <path d="M10 -40 C40 -80 130 -70 140 -30 C150 0 60 10 20 -4 Z" fill="#E8B878" filter="url(#vMasa)" />
        {[-110, -70, -30].map((xx, i) => <Papa key={i} t={t} x={xx} y={-40} s={0.3} r={-40 + i * 20} dorado={1} cara={i === 1} boca="risa" fase={i} />)}
      </g>
    ) : (
      [-60, 0, 60].map((xx, i) => <Papa key={i} t={t} x={xx} y={-30} s={0.26} r={70 + i * 20} dorado={0.7} cara={false} fase={i} />)
    )}
  </g>
);
const Nube: React.FC<{x: number; y: number; k: number; t: number; disipa?: number}> = ({x, y, k, t, disipa = 0}) => {
  if (k <= 0 || disipa >= 1) return null;
  return (
    <g transform={`translate(${x} ${y + Math.sin(t * 2) * 6}) scale(${back(k) * (1 + disipa * 0.6)})`} opacity={1 - disipa}>
      {[[-90, 10, 60], [-30, -30, 74], [50, -20, 70], [100, 20, 54], [0, 30, 70]].map(([cx, cy, r], i) => <circle key={i} cx={cx} cy={cy} r={r} fill="#8A93A6" />)}
      <Txt x={-40} y={30} s={80} c="#1E2640">?</Txt><Txt x={40} y={10} s={64} c="#1E2640">?</Txt>
    </g>
  );
};
const EscProblema: React.FC<E> = ({t, d, c}) => {
  const tFre = c('freidora'), tCam = c('cambios'), tFal = c('falla');
  const B = t >= tCam;
  const apaga = prog(t, tFre, tFre + 0.35);
  const parpa = apaga > 0 && apaga < 1 ? (Math.sin(t * 60) > 0 ? 0.6 : 0.1) : apaga >= 1 ? 0 : 0.5;
  const arruga = easeOut(prog(t, tCam, tCam + 0.3));
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={B ? lerp(1.45, 1.52, prog(t, tCam, d)) : lerp(1.12, 1.17, prog(t, 0, tCam))} fx={B ? 520 : 540} fy={B ? 1020 : 1000}>
        <FondoCocina t={t} calido={0} mesa={1300} lampX={480} />
        <Reloj x={880} y={640} t={t} />
        <Freidora t={t} x={870} y={1300} s={0.5} luz={parpa} apagada={apaga} />
        <Persona t={t} x={480} yMesa={1305} s={0.95} mano={1} gesto="duda" mx={-0.3} my={0.6} />
        <Plato t={t} x={260} y={1420} s={0.85} />
        {/* papel con calorías a mano, tachadas */}
        <g transform={`translate(700 1440) rotate(${-8 + arruga * 30}) scale(${1 - arruga * 0.55} ${1 - arruga * 0.7})`}>
          <rect x={-120} y={-80} width={240} height={160} rx={8} fill="#FFFDF4" filter="url(#faVMetal)" />
          {[0, 1, 2, 3].map((i) => <g key={i}><path d={`M-90 ${-50 + i * 34} h${120 + rnd(i, 4) * 50}`} stroke="#5A6A8A" strokeWidth={6} strokeLinecap="round" /><path d={`M-96 ${-46 + i * 34} l${150 + rnd(i, 5) * 30} -8`} stroke="#D8343A" strokeWidth={5} strokeLinecap="round" /></g>)}
        </g>
        <Nube x={480} y={B ? 730 : 660} k={prog(t, 0, 0.3)} t={t} />
      </Cam>
      {t > tFal - 0.1 ? (
        <g transform={`translate(800 700) scale(${back(prog(t, tFal - 0.1, tFal + 0.15))}) rotate(10)`}>
          <circle r={110} fill="#FFF6EC" opacity={0.9} />
          <Txt x={0} y={66} s={190} c="#D8343A">?</Txt>
        </g>
      ) : null}
      <Vin />
    </g>
  );
};

// e12 · «Con Caluru las calorías y la proteína ya vienen contadas, y dejas de adivinar.»
const PantallaCena: React.FC<{t: number; tSello: number}> = ({t, tSello}) => (
  <PantallaMacros t={t} tItems={-2} tBarras={1e9} comidas={[
    {momento: 'Cena · 100 g', nombre: 'Pechuga de pollo', kcal: '165 kcal', prot: '31 g prot'},
    {momento: '1 grande', nombre: 'Huevo', kcal: '72 kcal', prot: '6,3 g prot'},
    {momento: '1 cucharada', nombre: 'Aceite de oliva', kcal: '119 kcal'},
    {momento: '1 taza cocida', nombre: 'Lentejas', kcal: '230 kcal', prot: '18 g prot'},
    {momento: 'Postre · 170 g', nombre: 'Yogur griego', kcal: '100 kcal', prot: '17 g prot'},
  ]} barras={[]} sello="Contado" tSello={tSello} />
);
const EscCaluru: React.FC<E> = ({t, d, c}) => {
  const tCal = c('Caluru'), tKcal = c('calorías'), tPro = c('proteína'), tCon = c('contadas'), tY = c('y', 1), tAdi = c('adivinar');
  const B = t >= tY;
  const sube = golpe(t, tCal, 0.35);
  return (
    <g>
      <LuzDefs /><MisDefs />
      {!B ? (
        <Cam z={lerp(1.0, 1.04, prog(t, 0, tY))} fx={540} fy={950}>
          <FondoCocina t={t} calido={1} mesa={1300} lampX={480} />
          <Persona t={t} x={170} yMesa={1305} s={0.85} gesto="alivio" mx={1} my={0.2} />
          <Freidora t={t} x={900} y={1300} s={0.45} luz={0.6} />
          <Movil id="e12" x={610} y={1010} s={0.74 * (1 + sube * 0.05)} sub="Tu cena" brillo={sube}>
            <PantallaCena t={t} tSello={tCon} />
          </Movil>
          <Plato t={t} x={250} y={1470} s={0.75} lleno />
          <Aceite t={t} x={900} y={1520} s={0.45} mx={-1} my={-0.6} />
        </Cam>
      ) : (
        <Cam z={lerp(1.12, 1.17, prog(t, tY, d))} fx={540} fy={1000}>
          <FondoCocina t={t} calido={1} mesa={1300} lampX={480} />
          <Freidora t={t} x={870} y={1300} s={0.5} luz={0.7} />
          <Persona t={t} x={440} yMesa={1305} s={0.95} gesto="alivio" mx={0.6} my={0.5} />
          <Plato t={t} x={250} y={1420} s={0.85} lleno />
          <Movil id="e12b" x={760} y={1380} s={0.3} r={-10} sub="Tu cena">
            <PantallaCena t={t} tSello={-1} />
          </Movil>
          <Nube x={440} y={640} k={1} t={t} disipa={prog(t, tAdi - 0.1, tAdi + 0.4)} />
          {[0, 1, 2, 3, 4, 5].map((i) => <Chispa key={i} x={440 + Math.cos(i * 1.05) * 300} y={760 + Math.sin(i * 1.05) * 180} k={prog(t, tAdi + i * 0.05, tAdi + 0.45 + i * 0.05)} s={1.1} c="#FFF2B0" />)}
        </Cam>
      )}
      {!B ? <Rot x={790} y={530} ax={788} ay={772} k={prog(t, tKcal - 0.05, tKcal + 0.2)}>calorías</Rot> : null}
      {!B ? <Rot x={800} y={1520} ax={788} ay={1350} k={prog(t, tPro - 0.05, tPro + 0.2)}>proteína</Rot> : null}
      <Vin />
    </g>
  );
};

// e13 · «Si tienes iPhone, comenta APP y te envío Caluru.»
const EscCTA: React.FC<E> = ({t, d, c}) => {
  const tIph = c('iPhone'), tCom = c('comenta'), tEnv = c('envío'), tCal = c('Caluru');
  const z = t < d - 0.5 ? lerp(1.0, 1.05, prog(t, 0, d - 0.5)) : lerp(1.05, 1.0, ease(prog(t, d - 0.5, d)));
  const pop = golpe(t, tIph, 0.35);
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={z} fx={540} fy={980}>
        <FondoCocina t={t} calido={1} mesa={1380} lampX={540} />
        <g transform={`translate(540 1000) scale(${1 + pop * 0.04}) translate(-540 -1000)`}>
          <ComentarioAPP t={t} tCom={tCom} tApp={-1} tEnv={tEnv} avatar={<Papa t={t} x={0} y={30} s={0.26} dorado={1} boca="risa" />} y={720} marco marcoY={1000} tarjetaPos={{x: 540, y: 1030}} tarjetaDesde="abajo" />
        </g>
        {golpe(t, tCal, 0.5) > 0 ? <circle cx={540} cy={1030} r={200 + (1 - golpe(t, tCal, 0.5)) * 200} fill="none" stroke={K.menta} strokeWidth={12} opacity={golpe(t, tCal, 0.5)} /> : null}
        <Plato t={t} x={540} y={1440} s={0.95} lleno />
        <Papa t={t} x={230} y={1330} s={0.72} r={-10} dorado={1} boca={t > tEnv ? 'risa' : 'feliz'} mx={0.6} my={-0.8} />
        <Helice t={t} x={830} y={1270} s={0.5} ang={t * 500} boca="risa" mx={-0.6} my={-0.8} />
        <Gota t={t} x={900} y={600} s={0.5} r={10} boca="feliz" mx={-0.7} my={0.4} />
        <Aceite t={t} x={700} y={1460} s={0.42} r={6} mx={-0.6} my={-0.8} boca="feliz" />
        {[0, 1, 2, 3, 4, 5].map((i) => <Chispa key={i} x={540 + Math.cos(i * 1.05) * 380} y={1030 + Math.sin(i * 1.05) * 200} k={prog(t, tEnv + i * 0.05, tEnv + 0.45 + i * 0.05)} s={1.1} />)}
      </Cam>
      <Vin />
    </g>
  );
};

export const tramos: Tramo[] = [
  {de: 0, a: 0, C: EscGancho},
  {de: 1, a: 1, C: EscFinal},
  {de: 2, a: 2, C: EscHorno},
  {de: 3, a: 3, C: EscAgua},
  {de: 4, a: 4, C: EscCien},
  {de: 5, a: 5, C: EscViento},
  {de: 6, a: 6, C: EscDora},
  {de: 7, a: 7, C: EscMaillard},
  {de: 8, a: 8, C: EscAire},
  {de: 9, a: 9, C: EscEnvia},
  {de: 10, a: 10, C: EscSeca},
  {de: 11, a: 11, C: EscProblema},
  {de: 12, a: 12, C: EscCaluru},
  {de: 13, a: 13, C: EscCTA},
];
