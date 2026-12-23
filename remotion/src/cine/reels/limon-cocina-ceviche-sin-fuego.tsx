import React from 'react';
import {Cam, Txt, Fuente, E, P, Tramo, back, clamp, ease, easeIn, easeOut, golpe, lerp, prog, rnd} from '../base';
import {LuzDefs, Vol, G, Sombra, Vaho, Vin, Cara, Rot, blob, Boca} from '../luz';
import {Movil, PantallaLista, ComentarioAPP} from '../kit';

// ═════════════════════ defs propias (prefijo cv) ═════════════════════
const MisDefs: React.FC = () => (
  <defs>
    <Vol id="cvPezF" b={16} s="#B04A62" so={0.42} lo={0.7} e={0.7} ex={30} />
    <Vol id="cvPezW" b={16} s="#9A8A86" so={0.4} lo={0.8} e={0.6} ex={26} />
    <Vol id="cvLimaF" b={14} s="#1F5410" so={0.5} lo={0.45} e={0.6} ex={30} tex={['0.06', 2.2]} />
    <Vol id="cvGotaF" b={9} s="#2A6A10" so={0.45} lo={0.8} e={0.9} ex={22} />
    <Vol id="cvCerF" b={14} s="#06474E" so={0.5} lo={0.55} e={0.7} ex={36} />
    <Vol id="cvResF" b={6} s="#3A1030" so={0.45} lo={0.8} e={0.7} ex={20} />
    <Vol id="cvMicF" b={9} s="#1A4A16" so={0.5} lo={0.6} e={0.6} ex={22} tex={['0.05', 2]} />
    <Vol id="cvPielF" b={12} s="#8A4A2A" so={0.4} lo={0.45} e={0.3} ex={24} />
    <Vol id="cvObjF" b={10} s="#2A2A3A" so={0.45} lo={0.5} e={0.5} ex={30} />
    <linearGradient id="cvCielo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3B2B6E" /><stop offset="0.35" stopColor="#B4507E" /><stop offset="0.7" stopColor="#FF8A5C" /><stop offset="1" stopColor="#FFC870" /></linearGradient>
    <linearGradient id="cvMar" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3FA8B4" /><stop offset="1" stopColor="#0E4A5E" /></linearGradient>
    <linearGradient id="cvArena" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#F6D29A" /><stop offset="1" stopColor="#D69A5E" /></linearGradient>
    <linearGradient id="cvTabla" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#B87440" /><stop offset="0.5" stopColor="#D69458" /><stop offset="1" stopColor="#A8642F" /></linearGradient>
    <linearGradient id="cvMesaL" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#E0A46A" /><stop offset="1" stopColor="#8A4E24" /></linearGradient>
    <G id="cvCuenco" cx="38%" cy="32%" r="75%" c={[[0, '#A8FFF6'], [0.45, '#34C4C4'], [0.85, '#0F8A94'], [1, '#08606A']]} />
    <G id="cvLeche" cx="45%" cy="40%" r="65%" c={[[0, '#FFFBEA'], [0.6, '#F4ECCB'], [1, '#D9CB98']]} />
    <G id="cvPez" cx="35%" cy="28%" r="85%" c={[[0, '#FFE6E8', 0.85], [0.5, '#F7A9B6', 0.72], [1, '#D86A84', 0.85]]} />
    <G id="cvPezB" cx="35%" cy="28%" r="85%" c={[[0, '#FFFFFF'], [0.6, '#F7F1EA'], [1, '#D8CDC4']]} />
    <G id="cvLima" cx="35%" cy="28%" r="80%" c={[[0, '#D4F78A'], [0.5, '#6CC23A'], [1, '#2C741C']]} />
    <G id="cvPulpa" cx="50%" cy="50%" r="55%" c={[[0, '#FBFFD8'], [0.55, '#DDF08E'], [1, '#A6D24C']]} />
    <G id="cvGota" cx="35%" cy="30%" r="80%" c={[[0, '#F2FFC4', 0.95], [0.45, '#9BE04A', 0.9], [1, '#3E9A1E', 0.95]]} />
    <G id="cvCarne" cx="50%" cy="25%" r="90%" c={[[0, '#FFD3D8'], [0.45, '#F28AA0'], [0.8, '#B6406A'], [1, '#5E1838']]} />
    <G id="cvCarneB" cx="50%" cy="25%" r="90%" c={[[0, '#FFFFFF'], [0.5, '#F4ECE8'], [0.85, '#CFC2C2'], [1, '#8E7E84']]} />
    <G id="cvMicro" cx="35%" cy="30%" r="80%" c={[[0, '#E6FFAE'], [0.5, '#6CCB4E'], [1, '#22702C']]} />
    <G id="cvPiel" cx="38%" cy="30%" r="80%" c={[[0, '#FFD9BC'], [0.6, '#E8A97C'], [1, '#B8744C']]} />
    <G id="cvSol" cx="50%" cy="50%" r="50%" c={[[0, '#FFF6C8'], [0.35, '#FFD27A', 0.9], [1, '#FF9A5A', 0]]} />
    <G id="cvHalo" cx="50%" cy="50%" r="50%" c={[[0, '#FFF2B0', 0.8], [1, '#FFF2B0', 0]]} />
    <G id="cvFrio" cx="50%" cy="50%" r="50%" c={[[0, '#DFF6FF', 0.9], [0.5, '#9AD8FF', 0.45], [1, '#5AB0FF', 0]]} />
    <G id="cvAgua" cx="35%" cy="30%" r="80%" c={[[0, '#F2FDFF', 0.8], [0.6, '#A8E4F4', 0.6], [1, '#5AB4D4', 0.8]]} />
    <G id="cvVerde" cx="50%" cy="35%" r="85%" c={[[0, '#5FD69A'], [0.55, '#2F9468'], [1, '#0E3F2B']]} />
    <linearGradient id="cvRayo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFF3A0" stopOpacity="0.85" /><stop offset="1" stopColor="#FFF3A0" stopOpacity="0" /></linearGradient>
    <linearGradient id="cvParedD" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFE7C4" /><stop offset="1" stopColor="#F2B884" /></linearGradient>
    <linearGradient id="cvParedN" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1A2444" /><stop offset="1" stopColor="#0A0F22" /></linearGradient>
    <linearGradient id="cvHielo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#F4FCFF" /><stop offset="1" stopColor="#9CCCE4" /></linearGradient>
    <linearGradient id="cvPezEnt" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#4E6A88" /><stop offset="0.45" stopColor="#A8C4D8" /><stop offset="0.6" stopColor="#E8F0F4" /><stop offset="1" stopColor="#FFFFFF" /></linearGradient>
    <linearGradient id="cvNev" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#E8EEF2" /><stop offset="1" stopColor="#B4C2CC" /></linearGradient>
    <linearGradient id="cvPH" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stopColor="#E0242C" /><stop offset="0.15" stopColor="#FF7A1E" /><stop offset="0.3" stopColor="#FFD630" /><stop offset="0.5" stopColor="#4CC43C" /><stop offset="0.7" stopColor="#2A9AD8" /><stop offset="1" stopColor="#5A2A9A" /></linearGradient>
  </defs>
);

// ═════════════════════ piezas ═════════════════════
const PEZ_SIL = 'M-100 -66 Q-100 -100 -66 -104 L-40 -138 Q-30 -150 -10 -150 L110 -150 Q140 -150 140 -120 L140 34 Q140 56 120 74 L92 98 Q84 104 66 104 L-66 104 Q-100 104 -100 70 Z';
const PEZ_TOP = 'M-96 -92 Q-90 -104 -66 -104 L84 -104 Q100 -104 112 -116 L134 -138 Q128 -150 110 -150 L-10 -150 Q-30 -150 -40 -138 Z';
const PEZ_LADO = 'M100 -70 Q100 -100 112 -116 L134 -138 Q140 -132 140 -120 L140 34 Q140 56 120 74 L100 92 Z';

// Cubo de pescado: b 0 translúcido → 1 blanco y firme. dentro: se ven los resortes enrollados a través
const Cubo: React.FC<{t: number; x: number; y: number; s?: number; r?: number; b?: number; boca?: Boca; mx?: number; my?: number; sq?: number; dentro?: number; gorro?: number; fase?: number; f?: boolean; gris?: number}> = ({t, x, y, s = 1, r = 0, b = 0, boca = 'feliz', mx = 0, my = 0, sq = 0, dentro = 0, gorro = 0, fase = 0, f = true, gris = 0}) => {
  const res = Math.sin(t * 2.2 + fase) * 0.02;
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s * (1 + sq * 0.18 + res)} ${s * (1 - sq * 0.2 - res)})`}>
      <g filter={f ? (b > 0.5 ? 'url(#cvPezW)' : 'url(#cvPezF)') : undefined}>
        <path d={PEZ_SIL} fill="url(#cvPez)" />
        {b > 0 ? <path d={PEZ_SIL} fill="url(#cvPezB)" opacity={b} /> : null}
        {gris > 0 ? <path d={PEZ_SIL} fill="#8A9480" opacity={gris * 0.75} /> : null}
        <path d={PEZ_TOP} fill="#fff" opacity={0.28 + b * 0.2} />
        <path d={PEZ_LADO} fill={b > 0.5 ? '#B8ACA4' : '#C0506E'} opacity={0.3} />
      </g>
      {dentro * (1 - b) > 0.02 ? (
        <g opacity={dentro * (1 - b) * 0.75}>
          {[[-50, -40, '#FF7A5A'], [20, 10, '#F2C230'], [60, -60, '#34B8C4'], [-30, 50, '#9A5AD8']].map(([cx, cy, c], i) => (
            <path key={i} d={espiral(0, 0, 50, 15, 4, t * 2 + i)} transform={`translate(${cx} ${cy}) rotate(${i * 40})`} stroke={c as string} strokeWidth={6} fill="none" strokeLinecap="round" />
          ))}
        </g>
      ) : null}
      {[-50, 0, 50].map((yy, i) => <path key={i} d={`M-86 ${yy - 10} Q-44 ${yy + 18} 0 ${yy - 6} Q44 ${yy - 30} 96 ${yy - 4}`} stroke="#fff" strokeWidth={5} fill="none" opacity={0.35 + b * 0.25} strokeLinecap="round" />)}
      <path d="M-80 -80 Q-80 -94 -60 -94" stroke="#fff" strokeWidth={9} fill="none" opacity={0.7} strokeLinecap="round" />
      {gorro > 0 ? (
        <g transform={`translate(30 ${-150 - (1 - gorro) * 60}) scale(${back(gorro)})`}>
          <rect x={-62} y={-30} width={124} height={34} rx={8} fill="#fff" stroke="#D8D0C8" strokeWidth={4} />
          <path d={blob(56, 9, 7, 0.25)} transform="translate(0 -72)" fill="#fff" stroke="#D8D0C8" strokeWidth={4} />
        </g>
      ) : null}
      <Cara t={t + fase} x={0} y={-10} s={0.5} mx={mx} my={my} boca={boca} sep={58} />
    </g>
  );
};

// espiral (resorte visto de lado): len largo, R radio, n vueltas
function espiral(x0: number, y0: number, len: number, R: number, n: number, fase = 0, pasos = 90) {
  const pts: string[] = [];
  for (let i = 0; i <= pasos; i++) {
    const u = i / pasos, a = u * n * Math.PI * 2 + fase;
    pts.push(`${(x0 + u * len - len / 2 + Math.sin(a) * R * 0.9).toFixed(1)} ${(y0 + Math.cos(a) * R).toFixed(1)}`);
  }
  return `M${pts.join(' L')}`;
}

// Resorte de proteína con carita: e 0 enrollado → 1 cuerda recta y larga
const Resorte: React.FC<{t: number; x: number; y: number; s?: number; r?: number; c: string; e?: number; boca?: Boca; mx?: number; my?: number; fase?: number; sq?: number; cara?: boolean}> = ({t, x, y, s = 1, r = 0, c, e = 0, boca = 'feliz', mx = 0, my = 0, fase = 0, sq = 0, cara = true}) => {
  const len = lerp(170, 560, e), R = lerp(46, 10, e) * (1 - sq * 0.35), n = lerp(5, 2.2, e);
  const ondula = Math.sin(t * 2 + fase) * 8;
  const d = espiral(0, ondula * (1 - e) * 0.3, len * (1 + sq * 0.25), R, n, t * (1 + e) + fase);
  return (
    <g transform={`translate(${x} ${y}) rotate(${r + Math.sin(t * 1.3 + fase) * 4}) scale(${s})`}>
      <g filter="url(#cvResF)">
        <path d={d} stroke={c} strokeWidth={22} fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <path d={d} stroke="#fff" strokeWidth={6} fill="none" opacity={0.35} strokeLinecap="round" transform="translate(-3 -5)" />
        {cara ? <circle cx={len * (1 + sq * 0.25) / 2 + 40} cy={0} r={52} fill={c} /> : null}
      </g>
      {cara ? <Cara t={t + fase} x={len * (1 + sq * 0.25) / 2 + 40} y={-12} s={0.34} mx={mx} my={my} boca={boca} sep={52} /> : null}
    </g>
  );
};

// Gota de lima con carita; capa = héroe; brazos -1..1 (1 arriba); x: brazos en X
const GOTA = 'M0 -120 C30 -70 78 -24 78 28 C78 74 42 100 0 100 C-42 100 -78 74 -78 28 C-78 -24 -30 -70 0 -120 Z';
const Gota: React.FC<{t: number; x: number; y: number; s?: number; r?: number; boca?: Boca; mx?: number; my?: number; capa?: boolean; brazos?: number; cruz?: number; tira?: number; fase?: number; f?: boolean}> = ({t, x, y, s = 1, r = 0, boca = 'feliz', mx = 0, my = 0, capa = false, brazos = 0, cruz = 0, tira = 0, fase = 0, f = true}) => {
  const ba = Math.sin(t * 6 + fase) * 0.2;
  const mano = (l: number): P => cruz > 0
    ? {x: lerp(l * 100, -l * 40, cruz), y: lerp(20 - brazos * 60, 30, cruz)}
    : tira > 0 ? {x: l * 30 + 110 * tira, y: 30} : {x: l * 104, y: 30 - (brazos + ba) * 70};
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
      {capa ? <path d={`M-40 -40 Q-110 ${60 + Math.sin(t * 8 + fase) * 14} -70 120 L70 120 Q110 ${60 + Math.sin(t * 8 + fase + 1) * 14} 40 -40 Z`} fill="#E8384A" /> : null}
      {[-1, 1].map((l) => { const m = mano(l); return <g key={l}><path d={`M${l * 62} 34 Q${(l * 62 + m.x) / 2 + l * 10} ${(34 + m.y) / 2 + 14} ${m.x} ${m.y}`} stroke="#3E9A1E" strokeWidth={14} fill="none" strokeLinecap="round" /><circle cx={m.x} cy={m.y} r={13} fill="#8EDB3C" /></g>; })}
      <g filter={f ? 'url(#cvGotaF)' : undefined}><path d={GOTA} fill="url(#cvGota)" /></g>
      <path d="M-36 -10 Q-40 -50 -14 -76" stroke="#fff" strokeWidth={10} fill="none" opacity={0.7} strokeLinecap="round" />
      {capa ? <path d="M-74 -8 Q0 -34 74 -8 L72 12 Q0 -10 -72 12 Z" fill="#E8384A" /> : null}
      <Cara t={t + fase} x={0} y={18} s={0.36} mx={mx} my={my} boca={boca} sep={54} />
    </g>
  );
};

// Media lima: corte visto de frente (disco). sq aplasta al exprimir
const LimaCorte: React.FC<{x: number; y: number; s?: number; r?: number; sq?: number; inclina?: number}> = ({x, y, s = 1, r = 0, sq = 0, inclina = 1}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s * (1 + sq * 0.1)} ${s * inclina * (1 - sq * 0.15)})`}>
    <g filter="url(#cvLimaF)">
      <circle r={110} fill="#3A8A1E" />
      <circle r={100} fill="#EAF6C2" />
      {Array.from({length: 9}, (_, i) => {
        const a0 = (i / 9) * Math.PI * 2 + 0.05, a1 = ((i + 1) / 9) * Math.PI * 2 - 0.05;
        return <path key={i} d={`M${Math.cos(a0) * 10} ${Math.sin(a0) * 10} L${Math.cos(a0) * 90} ${Math.sin(a0) * 90} A90 90 0 0 1 ${Math.cos(a1) * 90} ${Math.sin(a1) * 90} Z`} fill="url(#cvPulpa)" />;
      })}
    </g>
    {Array.from({length: 14}, (_, i) => <ellipse key={i} cx={Math.cos(i * 2.1) * (30 + rnd(i, 3) * 50)} cy={Math.sin(i * 2.1) * (30 + rnd(i, 3) * 50)} rx={4} ry={9} transform={`rotate(${i * 2.1 * 57} ${Math.cos(i * 2.1) * (30 + rnd(i, 3) * 50)} ${Math.sin(i * 2.1) * (30 + rnd(i, 3) * 50)})`} fill="#fff" opacity={0.55} />)}
    <circle r={12} fill="#F4FAD8" />
    <path d="M-70 -50 A86 86 0 0 1 -20 -84" stroke="#fff" strokeWidth={10} fill="none" opacity={0.6} strokeLinecap="round" />
  </g>
);

// Lima entera con carita
const LIMA = 'M-132 0 Q-140 -20 -118 -40 C-90 -92 90 -92 118 -40 Q140 -20 132 0 Q140 20 118 40 C90 92 -90 92 -118 40 Q-140 20 -132 0 Z';
const Lima: React.FC<{t: number; x: number; y: number; s?: number; r?: number; boca?: Boca; mx?: number; my?: number; sq?: number; fase?: number}> = ({t, x, y, s = 1, r = 0, boca = 'feliz', mx = 0, my = 0, sq = 0, fase = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${r + Math.sin(t * 1.6 + fase) * 3}) scale(${s * (1 + sq * 0.15)} ${s * (1 - sq * 0.15)})`}>
    <g filter="url(#cvLimaF)"><path d={LIMA} fill="url(#cvLima)" /></g>
    <ellipse cx={-134} cy={0} rx={10} ry={8} fill="#4E9A2A" />
    <path d="M-80 -54 Q-30 -76 30 -70" stroke="#F4FFD0" strokeWidth={12} fill="none" opacity={0.55} strokeLinecap="round" />
    <Cara t={t + fase} x={0} y={-6} s={0.5} mx={mx} my={my} boca={boca} sep={56} />
  </g>
);

// Cebolla morada en rodaja (aros)
const Cebolla: React.FC<{x: number; y: number; s?: number; r?: number}> = ({x, y, s = 1, r = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <g filter="url(#vQueso)">
      {[90, 72, 54, 36, 18].map((rr, i) => <ellipse key={i} rx={rr} ry={rr * 0.86} fill={i % 2 ? '#F4E4F0' : '#8E2A78'} />)}
    </g>
    {[90, 72, 54, 36].map((rr, i) => <ellipse key={i} rx={rr - 4} ry={(rr - 4) * 0.86} fill="none" stroke="#C25AAE" strokeWidth={3} opacity={0.6} />)}
  </g>
);

// Ramita de cilantro
const Cilantro: React.FC<{x: number; y: number; s?: number; r?: number; t?: number}> = ({x, y, s = 1, r = 0, t = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${r + Math.sin(t * 1.4 + x) * 3}) scale(${s})`}>
    <path d="M0 0 Q10 -80 0 -170 M0 -80 Q-40 -110 -70 -120 M2 -120 Q40 -140 64 -170" stroke="#5E9A2E" strokeWidth={7} fill="none" strokeLinecap="round" />
    <g filter="url(#vHoja)">
      {[[0, -180, 0], [-74, -126, -40], [68, -178, 40], [-30, -60, -60], [30, -100, 50]].map(([a, b2, rr], i) => (
        <path key={i} d="M0 0 C-30 -6 -40 -30 -26 -44 C-30 -60 -10 -70 0 -58 C10 -70 30 -60 26 -44 C40 -30 30 -6 0 0 Z" transform={`translate(${a} ${b2}) rotate(${rr}) scale(1.1)`} fill="url(#gHoja)" />
      ))}
    </g>
  </g>
);

// Vela con llama; ap 0..1 apagada
const Vela: React.FC<{t: number; x: number; y: number; s?: number; ap?: number}> = ({t, x, y, s = 1, ap = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={10} rx={70} ry={24} fill="#C8B49A" />
    <g filter="url(#vQueso)"><rect x={-34} y={-110} width={68} height={120} rx={14} fill="#FFF1D6" /></g>
    <path d="M-34 -100 Q-20 -80 -26 -60" stroke="#F4DDB4" strokeWidth={10} fill="none" />
    <line x1={0} y1={-110} x2={0} y2={-128} stroke="#3A2A1A" strokeWidth={5} />
    {ap < 1 ? (
      <g opacity={1 - ap} transform={`translate(0 -150) scale(${(1 - ap) * (1 + Math.sin(t * 22) * 0.08)}) rotate(${Math.sin(t * 9) * 6})`}>
        <circle r={90} fill="url(#gFuego)" opacity={0.5} />
        <path d="M0 -50 C22 -20 26 10 0 26 C-26 10 -22 -20 0 -50 Z" fill="#FFB43A" />
        <path d="M0 -26 C10 -10 12 6 0 16 C-12 6 -10 -10 0 -26 Z" fill="#FFF6C8" />
      </g>
    ) : null}
    {ap > 0 ? Array.from({length: 4}, (_, i) => { const q = ((t * 0.8 + i / 4) % 1); return <circle key={i} cx={Math.sin(q * 6 + i) * 20} cy={-140 - q * 160} r={14 + q * 26} fill="#BFB6B0" opacity={ap * (1 - q) * 0.6} />; }) : null}
  </g>
);

// Cuenco turquesa visto desde arriba
const Cuenco: React.FC<{x: number; y: number; s?: number; children?: React.ReactNode; inclina?: number}> = ({x, y, s = 1, children, inclina = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s} ${s * inclina})`}>
    <g filter="url(#cvCerF)"><circle r={340} fill="url(#cvCuenco)" /></g>
    <circle r={300} fill="#0B6E78" />
    <circle r={290} fill="url(#cvLeche)" />
    <circle r={290} fill="none" stroke="#7FE6E0" strokeWidth={8} opacity={0.6} />
    <path d="M-240 -190 A310 310 0 0 1 -60 -310" stroke="#fff" strokeWidth={14} fill="none" opacity={0.55} strokeLinecap="round" />
    {Array.from({length: 10}, (_, i) => <circle key={i} cx={Math.cos(i * 0.63) * 320} cy={Math.sin(i * 0.63) * 320} r={6} fill="#E8FFFB" opacity={0.45} />)}
    <g transform={`scale(1 ${1 / inclina})`}>{children}</g>
  </g>
);

// Farolillo colgante
const Farol: React.FC<{t: number; x: number; y: number; s?: number; c?: string}> = ({t, x, y, s = 1, c = '#FF7A3A'}) => (
  <g transform={`translate(${x} ${y}) rotate(${Math.sin(t * 1.5 + x) * 5}) scale(${s})`}>
    <circle r={110} fill="url(#cvHalo)" opacity={0.7} />
    <ellipse rx={46} ry={56} fill={c} />
    {[-24, 0, 24].map((xx) => <path key={xx} d={`M${xx} -54 Q${xx * 1.6} 0 ${xx} 54`} stroke="#000" strokeWidth={3} opacity={0.18} fill="none" />)}
    <ellipse rx={20} ry={30} fill="#FFF2B0" opacity={0.6} />
    <rect x={-20} y={-66} width={40} height={14} rx={4} fill="#3A2A1A" />
  </g>
);

// Cartel amarillo de aviso
const Aviso: React.FC<{x: number; y: number; s?: number; r?: number}> = ({x, y, s = 1, r = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <g filter="url(#cvObjF)"><path d="M0 -120 L120 90 Q126 104 110 104 L-110 104 Q-126 104 -120 90 Z" fill="#FFCC2A" /></g>
    <path d="M0 -92 L96 82 L-96 82 Z" fill="none" stroke="#2A1A0A" strokeWidth={10} strokeLinejoin="round" />
    <rect x={-11} y={-40} width={22} height={74} rx={11} fill="#2A1A0A" />
    <circle cx={0} cy={58} r={13} fill="#2A1A0A" />
  </g>
);

// Microbio con pelillos y carita pícara
const Microbio: React.FC<{t: number; x: number; y: number; s?: number; r?: number; boca?: Boca; mx?: number; my?: number; fase?: number; lengua?: number; saluda?: number; c?: string}> = ({t, x, y, s = 1, r = 0, boca = 'risa', mx = 0, my = 0, fase = 0, lengua = 0, saluda = 0, c = 'url(#cvMicro)'}) => (
  <g transform={`translate(${x} ${y}) rotate(${r + Math.sin(t * 3 + fase) * 6}) scale(${s})`}>
    {Array.from({length: 14}, (_, i) => { const a = (i / 14) * Math.PI * 2; const w = Math.sin(t * 10 + i + fase) * 10; return <path key={i} d={`M${Math.cos(a) * 82} ${Math.sin(a) * 72} q${Math.cos(a) * 20 + w} ${Math.sin(a) * 20} ${Math.cos(a) * 34} ${Math.sin(a) * 34}`} stroke="#3E8A2A" strokeWidth={7} fill="none" strokeLinecap="round" />; })}
    {saluda > 0 ? <g><path d={`M70 10 Q110 ${-20 - saluda * 20} ${120 + Math.sin(t * 14) * 14} ${-70}`} stroke="#3E8A2A" strokeWidth={14} fill="none" strokeLinecap="round" /><circle cx={120 + Math.sin(t * 14) * 14} cy={-70} r={16} fill="#8EDB5C" /></g> : null}
    <g filter="url(#cvMicF)"><path d={blob(86, 9, 5 + fase, 0.18, t * 2)} transform="scale(1 0.85)" fill={c} /></g>
    {[[-40, 30], [30, 40], [10, -40]].map(([a, b2], i) => <circle key={i} cx={a} cy={b2} r={8} fill="#2A6A22" opacity={0.4} />)}
    <Cara t={t + fase} x={0} y={-12} s={0.4} mx={mx} my={my} boca={boca} sep={54} />
    {lengua > 0 ? <path d={`M-12 ${26} Q0 ${26 + 40 * lengua} 12 26 Z`} fill="#FF6A8A" stroke="#1C100B" strokeWidth={4} /> : null}
  </g>
);

// Persona de hombros arriba (y = base del torso). mD y mI: manos derecha (de la imagen) e izquierda, en coordenadas propias
type Animo = 'cansado' | 'feliz' | 'satisfecho';
const Persona: React.FC<{t: number; x: number; y: number; s?: number; animo: Animo; mD: P; mI: P; camisa?: string; delantal?: boolean; mira?: number; childD?: React.ReactNode}> = ({t, x, y, s = 1, animo, mD, mI, camisa = '#2F8A9A', delantal = false, mira = 0, childD}) => {
  const res = Math.sin(t * 2) * 4;
  const brazo = (h: P, m: P, l: number) => {
    const mx = (h.x + m.x) / 2 + l * 46, my = (h.y + m.y) / 2 + 30;
    return `M${h.x} ${h.y} Q${mx} ${my} ${m.x} ${m.y}`;
  };
  const hD: P = {x: 150, y: -320}, hI: P = {x: -150, y: -320};
  const parp = ((t + 0.4) % 3.1) < 0.12;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <g filter="url(#cvPielF)">
        <path d="M-200 0 L-196 -250 Q-190 -330 -90 -350 L90 -350 Q190 -330 196 -250 L200 0 Z" fill={camisa} />
        <rect x={-38} y={-420} width={76} height={90} rx={30} fill="url(#cvPiel)" />
      </g>
      {delantal ? <path d="M-110 0 L-110 -250 Q0 -275 110 -250 L110 0 Z" fill="#F4EEDD" opacity={0.95} /> : null}
      {delantal ? <path d="M-80 -250 L-50 -350 M80 -250 L50 -350" stroke="#F4EEDD" strokeWidth={14} /> : null}
      <path d="M-48 -350 Q0 -310 48 -350" stroke="#000" strokeWidth={6} fill="none" opacity={0.2} />
      <g transform={`translate(0 ${res})`}>
        <g filter="url(#cvPielF)">
          <ellipse cx={-104} cy={-520} rx={20} ry={30} fill="#D9966A" />
          <ellipse cx={104} cy={-520} rx={20} ry={30} fill="#D9966A" />
          <ellipse cx={0} cy={-530} rx={104} ry={126} fill="url(#cvPiel)" />
        </g>
        <path d="M-108 -530 Q-118 -640 -20 -664 Q90 -680 112 -580 Q116 -540 106 -520 Q96 -600 40 -612 Q-30 -600 -70 -620 Q-100 -590 -108 -530 Z" fill="#3A2418" />
        {[-1, 1].map((l) => (
          <g key={l} transform={`translate(${l * 42 + mira * 6} -540)`}>
            {animo === 'cansado' ? <path d="M-22 22 Q0 34 22 22" stroke="#7A4A5A" strokeWidth={7} fill="none" opacity={0.7} /> : null}
            <ellipse rx={18} ry={parp ? 2 : animo === 'cansado' ? 9 : 16} fill="#fff" />
            {!parp ? <circle cx={mira * 6} cy={animo === 'cansado' ? 2 : 0} r={animo === 'cansado' ? 7 : 10} fill="#2A1A10" /> : null}
            {animo === 'cansado' ? <path d="M-20 -6 L20 -6" stroke="#B8744C" strokeWidth={8} strokeLinecap="round" /> : null}
            <path d={animo === 'cansado' ? `M${-20} ${-24 + l * -4} L20 ${-24 + l * 4}` : 'M-20 -28 Q0 -38 20 -28'} stroke="#3A2418" strokeWidth={7} fill="none" strokeLinecap="round" transform={`scale(${l} 1)`} />
          </g>
        ))}
        <path d="M0 -526 Q-10 -494 4 -488" stroke="#B8744C" strokeWidth={6} fill="none" strokeLinecap="round" />
        {animo === 'cansado' ? <path d="M-26 -446 Q0 -462 26 -446" stroke="#6A2A1A" strokeWidth={8} fill="none" strokeLinecap="round" />
          : animo === 'feliz' ? <path d="M-40 -468 Q0 -420 40 -468 Z" fill="#7A2A1A" stroke="#6A2A1A" strokeWidth={6} strokeLinejoin="round" />
          : <path d="M-34 -462 Q0 -436 34 -462" stroke="#6A2A1A" strokeWidth={8} fill="none" strokeLinecap="round" />}
        {animo !== 'cansado' ? [-1, 1].map((l) => <circle key={l} cx={l * 66} cy={-480} r={20} fill="#FF8F6B" opacity={0.35} />) : null}
      </g>
      {[[hD, mD, 1], [hI, mI, -1]].map(([h, m, l], i) => (
        <g key={i}>
          <path d={brazo(h as P, m as P, l as number)} stroke={camisa} strokeWidth={70} fill="none" strokeLinecap="round" />
          <path d={brazo(h as P, m as P, l as number)} stroke="#fff" strokeWidth={10} fill="none" opacity={0.12} strokeLinecap="round" transform="translate(-10 -12)" />
          <circle cx={(m as P).x} cy={(m as P).y} r={36} fill="url(#cvPiel)" />
          <ellipse cx={(m as P).x - (l as number) * 26} cy={(m as P).y - 16} rx={13} ry={20} fill="#E8A97C" transform={`rotate(${(l as number) * 30} ${(m as P).x - (l as number) * 26} ${(m as P).y - 16})`} />
        </g>
      ))}
      {childD ? <g transform={`translate(${mD.x} ${mD.y})`}>{childD}</g> : null}
    </g>
  );
};

// Pescado entero brillante
const Pescado: React.FC<{t: number; x: number; y: number; s?: number; r?: number; boca?: Boca; brillo?: number}> = ({t, x, y, s = 1, r = 0, boca = 'feliz', brillo = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${r + Math.sin(t * 2) * 2}) scale(${s})`}>
    {brillo > 0 ? <ellipse rx={420} ry={220} fill="url(#cvHalo)" opacity={brillo} /> : null}
    <path d={`M250 0 L380 ${-90 + Math.sin(t * 5) * 10} Q350 0 380 ${90 + Math.sin(t * 5) * 10} Z`} fill="#6A8AA6" />
    <g filter="url(#cvObjF)"><path d="M-330 10 C-300 -110 -100 -150 60 -130 C180 -116 250 -50 262 0 C250 50 180 110 60 120 C-100 136 -300 110 -330 10 Z" fill="url(#cvPezEnt)" /></g>
    <path d="M-60 -120 Q0 -190 90 -126" fill="#5A7A96" />
    {Array.from({length: 18}, (_, i) => <path key={i} d={`M${-150 + (i % 6) * 60} ${-60 + Math.floor(i / 6) * 40} q18 14 0 28`} stroke="#fff" strokeWidth={4} fill="none" opacity={0.4} />)}
    <path d="M-200 -60 Q-210 0 -190 70" stroke="#3E5A74" strokeWidth={7} fill="none" opacity={0.6} />
    <path d="M-240 -80 Q-60 -130 140 -90" stroke="#fff" strokeWidth={12} fill="none" opacity={0.6} strokeLinecap="round" />
    <Cara t={t} x={-262} y={-28} s={0.34} boca={boca} sep={44} />
  </g>
);

// Calendario de pared: dia = número visible; circulo 0..1
const Calendario: React.FC<{x: number; y: number; s?: number; dia: number; circulo?: number; giro?: number; texto?: string}> = ({x, y, s = 1, dia, circulo = 0, giro = 0, texto}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <g filter="url(#cvObjF)"><rect x={-120} y={-130} width={240} height={250} rx={18} fill="#FFFDF6" /></g>
    <rect x={-120} y={-130} width={240} height={64} rx={18} fill="#E8443A" />
    <rect x={-120} y={-90} width={240} height={24} fill="#E8443A" />
    {[-60, 60].map((xx) => <rect key={xx} x={xx - 8} y={-150} width={16} height={40} rx={8} fill="#4A4A5A" />)}
    <g transform={`translate(0 30) scale(1 ${1 - Math.sin(giro * Math.PI) * 0.9})`}>
      <Txt x={0} y={44} s={130} c="#2A2A3A">{String(dia)}</Txt>
    </g>
    {texto ? <Txt x={0} y={-82} s={40} c="#fff">{texto}</Txt> : null}
    {circulo > 0 ? <circle cx={0} cy={30} r={86} fill="none" stroke="#2FB06A" strokeWidth={14} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - circulo} strokeLinecap="round" transform="rotate(-90 0 30)" /> : null}
  </g>
);

// Nevera: ab 0..1 abierta; frio color de luz
const Nevera: React.FC<{t: number; x: number; y: number; s?: number; ab?: number; luz?: string; orden?: boolean; children?: React.ReactNode}> = ({t, x, y, s = 1, ab = 1, luz = '#BFE6FF', orden = false, children}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <g filter="url(#cvObjF)"><rect x={-200} y={-520} width={400} height={1040} rx={30} fill="url(#cvNev)" /></g>
    <rect x={-176} y={-496} width={352} height={992} rx={16} fill={luz} opacity={ab} />
    {ab > 0.1 ? (
      <g opacity={ab}>
        <circle cx={0} cy={-420} r={160} fill="url(#cvFrio)" />
        {[-200, 60, 300].map((yy) => <rect key={yy} x={-176} y={yy} width={352} height={10} fill="#fff" opacity={0.8} />)}
        {children}
        {orden ? <g>
          <rect x={-150} y={-280} width={110} height={70} rx={14} fill="#F7A9B6" /><circle cx={30} cy={-250} r={40} fill="#6CC23A" /><circle cx={110} cy={-248} r={34} fill="#8E2A78" />
          <rect x={-150} y={-30} width={300} height={80} rx={18} fill="#A8E4F4" opacity={0.7} />
        </g> : null}
      </g>
    ) : null}
    {ab < 1 ? <rect x={-200} y={-520} width={400 * (1 - ab)} height={1040} rx={30} fill="#DDE6EC" /> : null}
    {ab < 0.9 ? <rect x={-200 + 400 * (1 - ab) - 50} y={-200} width={16} height={180} rx={8} fill="#8A9AA6" /> : null}
    {ab > 0 ? <path d={`M-200 -520 L${-200 - 150 * ab} -560 L${-200 - 150 * ab} 560 L-200 520 Z`} fill="#C8D4DC" /> : null}
  </g>
);

// Bolsa de compra con productos asomando
const Bolsa: React.FC<{t: number; x: number; y: number; s?: number; children?: React.ReactNode}> = ({t, x, y, s = 1, children}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <g transform="translate(0 -170)">{children}</g>
    <g filter="url(#vMiga)"><path d="M-150 -170 L150 -170 L130 100 L-130 100 Z" fill="#D9B07A" /></g>
    <path d="M-150 -170 L150 -170 L146 -130 L-146 -130 Z" fill="#B88A54" />
    <path d="M-60 -170 Q-60 -250 0 -250 Q60 -250 60 -170" stroke="#8A6034" strokeWidth={12} fill="none" />
    <Sombra x={0} y={104} rx={170} ry={24} />
  </g>
);

// Ladrillo de pescado (filete) en bandeja
const Filete: React.FC<{x: number; y: number; s?: number; r?: number; c?: string}> = ({x, y, s = 1, r = 0, c = '#F7A9B6'}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <path d="M-120 -30 Q-60 -60 60 -50 Q130 -40 130 0 Q120 40 40 44 Q-80 50 -120 30 Q-140 0 -120 -30 Z" fill={c} />
    {[-60, -10, 40].map((xx) => <path key={xx} d={`M${xx} -46 q-14 46 0 88`} stroke="#fff" strokeWidth={5} fill="none" opacity={0.5} />)}
  </g>
);

// Reloj de arena
const RelojArena: React.FC<{t: number; x: number; y: number; s?: number; giro: number}> = ({t, x, y, s = 1, giro}) => {
  const q = clamp((t % 4) / 4);
  return (
    <g transform={`translate(${x} ${y}) rotate(${giro * 180}) scale(${s})`}>
      <rect x={-80} y={-130} width={160} height={22} rx={10} fill="#8A5228" />
      <rect x={-80} y={108} width={160} height={22} rx={10} fill="#8A5228" />
      <path d="M-60 -108 L60 -108 Q60 -40 8 0 Q60 40 60 108 L-60 108 Q-60 40 -8 0 Q-60 -40 -60 -108 Z" fill="#DFF4FF" opacity={0.55} stroke="#fff" strokeWidth={4} />
      <path d={`M${-50 + q * 30} ${-100 + q * 80} L${50 - q * 30} ${-100 + q * 80} L0 -6 Z`} fill="#F2B544" />
      <path d={`M-56 104 L56 104 L${30 - q * 20} ${100 - q * 60} L${-30 + q * 20} ${100 - q * 60} Z`} fill="#F2B544" />
      <line x1={0} y1={0} x2={0} y2={100} stroke="#F2B544" strokeWidth={4} />
    </g>
  );
};

// Móvil dibujado pequeño que lanza un mensaje
const MovilDib: React.FC<{x: number; y: number; s?: number; r?: number}> = ({x, y, s = 1, r = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <g filter="url(#cvObjF)"><rect x={-70} y={-130} width={140} height={260} rx={24} fill="#1A2A24" /></g>
    <rect x={-58} y={-112} width={116} height={224} rx={14} fill="#2F9468" />
    <path d="M-30 -10 L34 -36 L14 30 L2 6 Z" fill="#fff" />
  </g>
);

// ═════════════════════ fondos ═════════════════════
// Playa al atardecer, vista frontal: cielo, sol, mar con olas, farolillos y barra de madera
const Playa: React.FC<{t: number; hor?: number; faroles?: boolean}> = ({t, hor = 900, faroles = true}) => (
  <g>
    <rect x={-600} y={-600} width={2280} height={hor + 600} fill="url(#cvCielo)" />
    <circle cx={760} cy={hor - 60} r={220} fill="url(#cvSol)" />
    <circle cx={760} cy={hor - 40} r={90} fill="#FFE7A0" />
    {Array.from({length: 4}, (_, i) => <ellipse key={i} cx={((rnd(i, 3) * 1600 + t * (10 + i * 4)) % 1800) - 300} cy={300 + i * 90} rx={180 + rnd(i, 5) * 120} ry={26} fill="#FFD4C0" opacity={0.35} />)}
    <rect x={-600} y={hor} width={2280} height={500} fill="url(#cvMar)" />
    {Array.from({length: 7}, (_, i) => { const yy = hor + 20 + i * 38; return <path key={i} d={`M-600 ${yy} ${Array.from({length: 24}, (_, k) => `q50 ${(-10 - i * 2) * (Math.sin(t * 2 + k + i) > 0 ? 1 : 0.6)} 100 0`).join(' ')}`} stroke="#E8FFFF" strokeWidth={4 + i} fill="none" opacity={0.3} transform={`translate(${((t * (20 + i * 8)) % 100) - 50} 0)`} />; })}
    <path d={`M600 ${hor + 10} L920 ${hor + 10} L1000 ${hor + 300} L520 ${hor + 300} Z`} fill="#FFD27A" opacity={0.25} />
    {faroles ? <g>
      <path d="M-100 470 Q540 600 1180 470" stroke="#3A2A1A" strokeWidth={4} fill="none" />
      {[80, 300, 540, 780, 1000].map((xx, i) => <Farol key={i} t={t} x={xx} y={510 + Math.sin((xx / 1080) * Math.PI) * 70} s={0.7} c={['#FF7A3A', '#FFCC2A', '#34C4C4', '#FF5A7A', '#FFCC2A'][i]} />)}
    </g> : null}
  </g>
);

// Mesa de madera vista desde arriba
const MesaArriba: React.FC<{t: number}> = ({t}) => (
  <g>
    <rect x={-600} y={-600} width={2280} height={3120} fill="url(#cvMesaL)" />
    {Array.from({length: 9}, (_, i) => <rect key={i} x={-600 + i * 270} y={-600} width={262} height={3120} fill="url(#cvTabla)" opacity={0.85} />)}
    <rect x={-600} y={-600} width={2280} height={3120} fill="#fff" filter="url(#madera)" opacity={0.45} />
    {Array.from({length: 9}, (_, i) => <rect key={`r${i}`} x={-600 + i * 270 + 262} y={-600} width={8} height={3120} fill="#4A2810" opacity={0.5} />)}
    {Array.from({length: 40}, (_, i) => <circle key={`s${i}`} cx={rnd(i, 21) * 1080} cy={300 + rnd(i, 22) * 1400} r={3 + rnd(i, 23) * 4} fill="#fff" opacity={0.6} />)}
    <ellipse cx={200 + Math.sin(t * 0.7) * 30} cy={700} rx={500} ry={300} fill="#FFB070" opacity={0.15} />
  </g>
);

// Interior de la carne: rosa translúcido con fibras, rayos de luz y burbujas. blanco 0..1
const Carne: React.FC<{t: number; blanco?: number; rayos?: number; barre?: number}> = ({t, blanco = 0, rayos = 1, barre}) => (
  <g>
    <rect x={-800} y={-800} width={2680} height={3520} fill="url(#cvCarne)" />
    {blanco > 0 ? (barre !== undefined
      ? <rect x={-800} y={-800} width={(2680) * barre} height={3520} fill="url(#cvCarneB)" />
      : <rect x={-800} y={-800} width={2680} height={3520} fill="url(#cvCarneB)" opacity={blanco} />) : null}
    {Array.from({length: 12}, (_, i) => {
      const y = 300 + i * 120;
      return <path key={i} d={`M-400 ${y} q180 ${-30 + 14 * Math.sin(t + i)} 360 0 t360 0 t360 0 t360 0 t360 0`} stroke="#fff" strokeWidth={10} fill="none" opacity={0.12} />;
    })}
    {rayos > 0 ? [0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${100 + i * 220 + Math.sin(t * 0.8 + i) * 20} -100 L${170 + i * 220} -100 L${260 + i * 220} 1700 L${80 + i * 220} 1700 Z`} fill="url(#cvRayo)" opacity={0.28 * rayos} />) : null}
    {Array.from({length: 22}, (_, i) => <circle key={`b${i}`} cx={rnd(i, 61) * 1080 + Math.sin(t + i) * 16} cy={((rnd(i, 62) * 1800 - t * (30 + rnd(i, 63) * 40)) % 1800 + 1800) % 1800} r={6 + rnd(i, 64) * 14} fill="none" stroke="#fff" strokeWidth={4} opacity={0.35} />)}
  </g>
);

// Cocina de casa: noche 0 → día 1
const Cocina: React.FC<{t: number; dia: number}> = ({t, dia}) => (
  <g>
    <rect x={-600} y={-600} width={2280} height={3120} fill="url(#cvParedN)" />
    <rect x={-600} y={-600} width={2280} height={3120} fill="url(#cvParedD)" opacity={dia} />
    {Array.from({length: 60}, (_, i) => <rect key={i} x={-60 + (i % 10) * 130} y={700 + Math.floor(i / 10) * 110} width={124} height={104} rx={8} fill="#fff" opacity={0.06 + dia * 0.12} />)}
    <g>
      <rect x={60} y={480} width={340} height={360} rx={20} fill={dia > 0.5 ? '#BFE8FF' : '#0A1638'} />
      <rect x={60} y={480} width={340} height={360} rx={20} fill="#FFE9A8" opacity={dia * 0.4} />
      {dia < 0.5 ? <circle cx={300} cy={560} r={34} fill="#F4F0D8" /> : <circle cx={300} cy={560} r={60} fill="url(#cvSol)" />}
      <rect x={222} y={480} width={14} height={360} fill="#8A6A4A" /><rect x={60} y={652} width={340} height={14} fill="#8A6A4A" />
      <rect x={40} y={830} width={380} height={24} rx={8} fill="#8A6A4A" />
    </g>
    <rect x={-600} y={1380} width={2280} height={60} fill="#6A4A30" />
    <rect x={-600} y={1380} width={2280} height={18} fill="#C8A070" />
    <rect x={-600} y={1440} width={2280} height={1000} fill="#3A2A20" />
    <rect x={-600} y={1440} width={2280} height={1000} fill="#8A5A3A" opacity={dia * 0.5} />
    {Array.from({length: 5}, (_, i) => <rect key={`p${i}`} x={-40 + i * 260} y={1480} width={240} height={300} rx={12} fill="#000" opacity={0.15} />)}
  </g>
);

// Cubo de basura abierto
const Basura: React.FC<{x: number; y: number; s?: number; tapa?: number}> = ({x, y, s = 1, tapa = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <g filter="url(#cvObjF)"><path d="M-110 -160 L110 -160 L90 120 L-90 120 Z" fill="#5A6A7A" /></g>
    {[-50, 0, 50].map((xx) => <line key={xx} x1={xx} y1={-130} x2={xx * 0.85} y2={100} stroke="#3A4A5A" strokeWidth={8} />)}
    <ellipse cx={0} cy={-160} rx={110} ry={24} fill="#1A222A" />
    <g transform={`rotate(${-tapa * 70} -110 -170)`}><rect x={-120} y={-186} width={240} height={26} rx={12} fill="#7A8A9A" /></g>
  </g>
);

// Salero visto desde arriba
const Salero: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <Sombra x={14} y={20} rx={80} ry={60} />
    <g filter="url(#cvObjF)"><circle r={66} fill="#E8EEF2" /></g>
    <circle r={48} fill="#C8D2DA" />
    {Array.from({length: 7}, (_, i) => <circle key={i} cx={i ? Math.cos(i) * 24 : 0} cy={i ? Math.sin(i) * 24 : 0} r={6} fill="#4A5A66" />)}
  </g>
);

// Lluvia de gotitas (sin cara) desde (x,y) hasta yf
const Chorro: React.FC<{t: number; x: number; y: number; yf: number; n?: number; vel?: number; ancho?: number; o?: number}> = ({t, x, y, yf, n = 10, vel = 1.6, ancho = 60, o = 1}) => (
  <g opacity={o}>
    {Array.from({length: n}, (_, i) => {
      const q = (t * vel + i / n) % 1;
      return <path key={i} d={GOTA} transform={`translate(${x + (rnd(i, 9) - 0.5) * ancho * (0.4 + q)} ${lerp(y, yf, q * q)}) scale(${0.16 + rnd(i, 4) * 0.08})`} fill="url(#cvGota)" />;
    })}
  </g>
);

// Mesa del ceviche desde arriba (gancho y cierre)
const CUBOS: P[] = [{x: -150, y: -120}, {x: 30, y: -170}, {x: 170, y: -20}, {x: -175, y: 60}, {x: 15, y: 30}, {x: 140, y: 160}];
const MesaCenital: React.FC<{t: number; limaY: number; exprime: number; chorro: number; apaga: number; sopla: number; mira: number; salto: number}> = ({t, limaY, exprime, chorro, apaga, sopla, mira, salto}) => (
  <g>
    <MesaArriba t={t} />
    <Farol t={t} x={940} y={560} s={0.8} c="#FFCC2A" />
    <Cebolla x={190} y={660} s={0.95} r={20} />
    <Cebolla x={300} y={560} s={0.6} r={-30} />
    <Cilantro x={860} y={820} s={1.1} r={30} t={t} />
    <Salero x={880} y={1420} s={0.9} />
    <Vela t={t} x={170} y={1420} s={0.85} ap={apaga} />
    {sopla > 0 && sopla < 1 ? [0, 1, 2].map((i) => <path key={i} d={`M${330 - sopla * 80} ${1200 + i * 30} q-40 -10 -80 10`} stroke="#fff" strokeWidth={8} fill="none" opacity={(1 - sopla) * 0.9} strokeLinecap="round" />) : null}
    <Cebolla x={330} y={1560} s={0.8} r={40} />
    <LimaCorte x={820} y={1600} s={0.9} inclina={0.9} r={20} />
    <Cilantro x={620} y={1700} s={1.2} r={-10} t={t} />
    <Sombra x={560} y={1150} rx={420} ry={100} />
    <Cuenco x={540} y={1100} s={1.12}>
      <g filter="url(#cvPezF)">
      {CUBOS.map((p, i) => (
        <Cubo key={i} t={t} x={p.x * 1.08} y={p.y * 1.08 - salto * (20 + i * 4)} s={0.6} r={i === 3 ? Math.sin(t * 8) * 8 * apaga : (i - 2.5) * 5} dentro={1} fase={i}
          boca={i === 3 && sopla > 0 ? 'o' : salto > 0.3 ? 'o' : i % 2 ? 'feliz' : 'risa'} mx={i === 3 && sopla > 0 ? -0.9 : (rnd(i, 2) - 0.5) * 0.6} my={lerp(0.6, -0.9, mira)} sq={golpe(t, 0.79 + i * 0.05, 0.3) * 0.6} f={false} />
      ))}
      </g>
      {Array.from({length: 5}, (_, i) => { const q = (t * 1.4 + i / 5) % 1; return <circle key={i} cx={-60 + rnd(i, 8) * 140} cy={-40 + rnd(i, 7) * 120} r={20 + q * 70} fill="none" stroke="#8EDB3C" strokeWidth={6} opacity={chorro * (1 - q) * 0.7} />; })}
    </Cuenco>
    <Chorro t={t} x={560} y={limaY + 50} yf={1080} n={16} o={chorro} ancho={140} />
    <g transform={`translate(${560} ${limaY}) rotate(${-10 + Math.sin(t * 3) * 4}) scale(1.35)`}>
      <ellipse cx={30} cy={420} rx={160} ry={50} fill="#2A1A0A" opacity={0.18} />
      <g filter="url(#cvLimaF)"><path d={`M-130 0 A130 ${110 - exprime * 30} 0 0 1 130 0 Z`} fill="url(#cvLima)" /></g>
      <LimaCorte x={0} y={0} s={1.18} inclina={0.32} sq={exprime} />
    </g>
    <Cilantro x={40} y={1760} s={2.2} r={-30} t={t} />
  </g>
);

// ═════════════════════ escenas ═════════════════════
// e0 · «¿Cómo cocina un limón un pescado sin llama?»
const EscGancho: React.FC<E> = ({t, d, c}) => {
  const tL = c('limón'), tP = c('pescado'), tLl = c('llama');
  const limaY = lerp(120, 640, easeOut(prog(t, 0, 0.5)));
  const exprime = t > tL ? 0.5 + 0.5 * Math.sin((t - tL) * 14) : 0.2 * Math.sin(t * 10);
  const chorro = 0.5 + 0.5 * prog(t, tL, tL + 0.2);
  const apaga = prog(t, tLl + 0.05, tLl + 0.3), sopla = prog(t, tLl - 0.15, tLl + 0.35);
  const zoom = easeIn(prog(t, d - 0.45, d));
  const z = lerp(1.02, 1.08, t / d) + golpe(t, tL, 0.25) * 0.04 + golpe(t, tP, 0.25) * 0.03 + zoom * 0.9;
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={z} fx={lerp(540, 555, zoom)} fy={lerp(990, 1135, zoom)} rot={Math.sin(t * 1.3) * 0.8}>
        <MesaCenital t={t} limaY={limaY} exprime={exprime} chorro={chorro} apaga={apaga} sopla={sopla} mira={prog(t, tL - 0.2, tL + 0.1)} salto={golpe(t, tP, 0.4)} />
      </Cam>
      <Vin />
    </g>
  );
};

// e1 · «Entra al cubo de pescado; al final, un aviso importante.»
const EscLupa: React.FC<E> = ({t, d, c}) => {
  const tEn = c('Entra'), tCu = c('cubo'), tFi = c('final'), tAv = c('aviso');
  const ll = back(prog(t, tEn - 0.1, tCu + 0.1));
  const lx = lerp(1300, 770, ll), ly = lerp(1500, 770, ll);
  const crece = easeIn(prog(t, d - 0.45, d));
  const lr = 170 + crece * 1500;
  const planoB = t >= tFi;
  const z = planoB ? lerp(1.32, 1.42, prog(t, tFi, d)) : lerp(1.0, 1.06, t / tFi);
  const asoma = prog(t, tAv - 0.05, tAv + 0.2) * (1 - prog(t, tAv + 0.55, tAv + 0.8));
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={z} fx={planoB ? lerp(660, 770, crece) : 540} fy={planoB ? lerp(960, 770, crece) : 1000} rot={planoB ? -1.5 : 0.5}>
        <Playa t={t} hor={1000} />
        <rect x={-600} y={1250} width={2280} height={900} fill="url(#cvMesaL)" />
        <rect x={-600} y={1250} width={2280} height={900} fill="#fff" filter="url(#madera)" opacity={0.4} />
        <rect x={-600} y={1244} width={2280} height={14} fill="#FFE2B0" opacity={0.7} />
        <g filter="url(#b8)" opacity={0.9}>
          <path d="M-60 1150 Q-60 1270 120 1270 Q300 1270 300 1150 Z" fill="#1BA3A8" /><ellipse cx={120} cy={1150} rx={180} ry={30} fill="#7FE6E0" />
          <ellipse cx={940} cy={1200} rx={120} ry={80} fill="#6CC23A" />
          <ellipse cx={980} cy={1290} rx={90} ry={70} fill="#8E2A78" />
        </g>
        <Sombra x={560} y={1255} rx={360} ry={44} />
        <Cubo t={t} x={540} y={1000} s={2.4} dentro={0.7} boca={t > tCu + 0.3 && t < tFi ? 'risa' : t > tAv ? 'o' : 'feliz'} mx={lerp(0, 0.7, ll)} my={lerp(0, 0.3, ll)} sq={golpe(t, tCu + 0.15, 0.3) * 0.5} />
        {/* lupa con el interior aumentado */}
        <clipPath id="cvLente"><circle cx={lx} cy={ly} r={lr} /></clipPath>
        <g clipPath="url(#cvLente)">
          <Carne t={t} />
          <Resorte t={t} x={lx - 60} y={ly - 50} s={0.6} c="#FF7A5A" boca="feliz" fase={0} />
          <Resorte t={t} x={lx + 10} y={ly + 60} s={0.5} c="#34B8C4" boca="o" fase={2} />
          <Resorte t={t} x={lx - 100} y={ly + 120} s={0.4} c="#F2C230" fase={4} />
        </g>
        {crece < 0.6 ? (
          <g opacity={1 - crece / 0.6}>
            <path d={`M${lx + lr * 0.7} ${ly + lr * 0.7} L${lx + lr * 0.7 + 200} ${ly + lr * 0.7 + 200}`} stroke="#6A3A1A" strokeWidth={46} strokeLinecap="round" />
            <circle cx={lx} cy={ly} r={lr} fill="none" stroke="#3A3A44" strokeWidth={26} />
            <circle cx={lx} cy={ly} r={lr - 14} fill="none" stroke="#C8D2DA" strokeWidth={6} />
            <path d={`M${lx - lr * 0.6} ${ly - lr * 0.3} A${lr * 0.7} ${lr * 0.7} 0 0 1 ${lx - lr * 0.2} ${ly - lr * 0.65}`} stroke="#fff" strokeWidth={12} fill="none" opacity={0.7} strokeLinecap="round" />
          </g>
        ) : null}
        <LimaCorte x={250} y={1400} s={0.8} inclina={0.45} r={-10} />
        <Cebolla x={820} y={1420} s={0.75} r={10} />
        <Cebolla x={700} y={1500} s={0.5} r={-20} />
        {asoma > 0 ? <Aviso x={190} y={1640 - asoma * 380} s={1.0} r={-12 + Math.sin(t * 10) * 4} /> : null}
        <Cilantro x={1060} y={1700} s={1.8} r={20} t={t} />
        <Salero x={-20} y={1500} s={1.3} />
      </Cam>
      <Vin />
    </g>
  );
};

// Olla humeante y termómetro (para «como hervido»)
const Olla: React.FC<{t: number; x: number; y: number; s?: number}> = ({t, x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <Vaho t={t} x={0} y={-120} w={140} n={5} alto={260} o={0.7} />
    <g filter="url(#cvObjF)"><path d="M-130 -100 L130 -100 L118 90 Q110 120 80 120 L-80 120 Q-110 120 -118 90 Z" fill="#9AA8B4" /></g>
    <rect x={-150} y={-116} width={300} height={26} rx={12} fill="#C8D2DA" />
    <rect x={-190} y={-80} width={60} height={22} rx={10} fill="#5A6A76" /><rect x={130} y={-80} width={60} height={22} rx={10} fill="#5A6A76" />
    <path d="M-100 -80 L-90 80" stroke="#fff" strokeWidth={10} opacity={0.4} strokeLinecap="round" />
  </g>
);

// e2 · «Entra transparente. Sale blanco y firme, como hervido.»
const EscAntes: React.FC<E> = ({t, d, c}) => {
  const tEn = c('Entra'), tTr = c('transparente'), tSa = c('Sale'), tBl = c('blanco'), tFi = c('firme'), tHe = c('hervido');
  const planoB = t >= tSa;
  const z = planoB ? lerp(1.0, 1.04, prog(t, tSa, d)) + golpe(t, tFi, 0.3) * 0.04 : lerp(1.3, 1.36, t / tSa);
  const entra = easeOut(prog(t, tEn - 0.05, tEn + 0.25));
  const rayos = prog(t, tTr - 0.1, tTr + 0.3);
  const baja = easeIn(prog(t, tSa - 0.1, tSa + 0.2));
  const olla = back(prog(t, tHe - 0.05, tHe + 0.25));
  const cruz = prog(t, tHe + 0.2, tHe + 0.45);
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={z} fx={540} fy={planoB ? 980 : 780} rot={planoB ? 0 : -1}>
        {/* panel de arriba: ANTES */}
        <rect x={-600} y={-600} width={2280} height={1600} fill="url(#cvMar)" />
        <rect x={-600} y={-600} width={2280} height={1600} fill="#0A2A3A" opacity={0.35} />
        {Array.from({length: 18}, (_, i) => <circle key={i} cx={rnd(i, 31) * 1080} cy={460 + rnd(i, 32) * 520} r={4 + rnd(i, 33) * 8} fill="#BFF6FF" opacity={0.3} />)}
        <rect x={-600} y={900} width={2280} height={100} fill="#3A6A6A" />
        <Sombra x={560} y={906} rx={220} ry={30} o={1 - rayos * 0.5} />
        {rayos > 0 ? <g opacity={rayos}>
          {[-90, -30, 30, 90].map((dx, i) => <path key={i} d={`M${540 + dx * 1.4 - 30} 430 L${540 + dx * 1.4 + 30} 430 L${540 + dx + 26} 990 L${540 + dx - 26} 990 Z`} fill="url(#cvRayo)" opacity={0.75} />)}
          <ellipse cx={540} cy={920} rx={200} ry={34} fill="#FFF3A0" opacity={0.7} />
        </g> : null}
        <Cubo t={t} x={lerp(-300, 540, entra)} y={760} s={1.45} r={(1 - entra) * -20} boca="feliz" my={-0.3} dentro={0.8} />
        <Txt x={190} y={590} s={58} c="#E8FFFF" a="start">ANTES</Txt>
        {/* panel de abajo: DESPUÉS */}
        <rect x={-600} y={1000} width={2280} height={1400} fill="url(#cvParedD)" />
        <rect x={-600} y={1440} width={2280} height={900} fill="url(#cvMesaL)" />
        <rect x={-600} y={1440} width={2280} height={900} fill="#fff" filter="url(#madera)" opacity={0.4} />
        <rect x={-600} y={992} width={2280} height={16} fill="#fff" />
        <Txt x={190} y={1090} s={58} c="#7A3A1A" a="start">DESPUÉS</Txt>
        {baja < 0.3 ? <g transform={`translate(540 1300) scale(${1 + Math.sin(t * 5) * 0.03})`} opacity={1 - baja * 3}>
          <rect x={-150} y={-150} width={300} height={290} rx={46} fill="#fff" opacity={0.35} stroke="#7A3A1A" strokeWidth={8} strokeDasharray="26 18" />
          <Txt x={0} y={50} s={160} c="#7A3A1A">?</Txt>
        </g> : null}
        <LimaCorte x={130} y={1400} s={0.55} inclina={0.9} />
        <Cebolla x={130} y={1250} s={0.55} />
        <Sombra x={540} y={1444} rx={200 * (0.5 + baja * 0.5)} ry={30} />
        {baja > 0 ? <Cubo t={t} x={540} y={lerp(900, 1295, baja)} s={1.35} b={1} boca={t > tFi ? 'risa' : 'o'} gorro={prog(t, tBl - 0.05, tBl + 0.2)} sq={golpe(t, tSa + 0.15, 0.25) * 0.7 + golpe(t, tFi, 0.3) * 0.8} my={-0.2} /> : null}
        {golpe(t, tFi, 0.4) > 0 ? [0, 1, 2, 3].map((i) => <path key={i} d={`M${540 + (i < 2 ? -260 : 260)} ${1360 + (i % 2) * 60} l${i < 2 ? -50 : 50} 0`} stroke="#7A3A1A" strokeWidth={10} strokeLinecap="round" opacity={golpe(t, tFi, 0.4)} />) : null}
        {olla > 0 ? (
          <g transform={`translate(840 1320) scale(${olla * 0.75})`}>
            <Olla t={t} x={0} y={0} />
            <path d={`M-150 -150 L${-150 + 300 * cruz} ${-150 + 300 * cruz}`} stroke="#E8303A" strokeWidth={30} strokeLinecap="round" />
            <path d={`M150 -150 L${150 - 300 * cruz} ${-150 + 300 * cruz}`} stroke="#E8303A" strokeWidth={30} strokeLinecap="round" />
          </g>
        ) : null}
        {olla > 0 ? <g transform={`translate(250 1290) scale(${olla * 0.9})`}>
          <rect x={-22} y={-150} width={44} height={240} rx={22} fill="#fff" stroke="#9AA8B4" strokeWidth={6} />
          <circle cx={0} cy={110} r={40} fill="#3A9AE8" /><rect x={-10} y={30} width={20} height={80} fill="#3A9AE8" />
          <path d="M44 -120 h20 M44 -80 h20 M44 -40 h20 M44 0 h20" stroke="#9AA8B4" strokeWidth={6} />
        </g> : null}
      </Cam>
      <Vin />
    </g>
  );
};

// Resortes del interior (posiciones fijas del reel)
const RES = [
  {x: 300, y: 640, s: 0.85, c: '#FF7A5A'}, {x: 760, y: 610, s: 0.7, c: '#F2C230'}, {x: 520, y: 900, s: 1.3, c: '#34B8C4'}, {x: 200, y: 1130, s: 0.7, c: '#9A5AD8'},
  {x: 800, y: 1120, s: 0.9, c: '#FF5A8A'}, {x: 420, y: 1390, s: 0.8, c: '#F2C230'}, {x: 760, y: 1400, s: 0.6, c: '#9A5AD8'}, {x: 130, y: 860, s: 0.5, c: '#34B8C4'},
];

// e3 · «Su carne es proteína: hilitos enrollados como resortes.»
const EscResortes: React.FC<E> = ({t, d, c}) => {
  const tPr = c('proteína'), tHi = c('hilitos'), tRe = c('resortes');
  const planoB = t >= tHi && t < tRe - 0.05;
  const z = planoB ? lerp(1.45, 1.55, prog(t, tHi, tRe)) : t < tHi ? lerp(1.4, 1.0, easeOut(prog(t, 0, 0.3))) + t * 0.02 : 1.0 + golpe(t, tRe, 0.4) * 0.08;
  const estira = Math.sin(prog(t, tHi, tRe - 0.1) * Math.PI) * 0.75;
  const boing = golpe(t, tRe, 0.5);
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={z} fx={planoB ? 600 : 540} fy={planoB ? 900 : 960} rot={planoB ? 2 : t >= tRe ? -1.5 : 0}>
        <Carne t={t} />
        {RES.map((r, i) => (
          <Resorte key={i} t={t} x={r.x} y={r.y + Math.sin(t * 1.5 + i) * 10} s={r.s * (1 + boing * 0.15 * Math.sin((t - tRe) * 30))} c={r.c} e={i === 2 ? estira : 0} fase={i * 1.3}
            boca={i === 2 && estira > 0.2 ? 'o' : boing > 0 ? 'risa' : 'feliz'} mx={i === 2 ? 0 : (r.x < 540 ? 0.6 : -0.6)} my={-0.2} sq={boing * Math.sin((t - tRe) * 30) * 0.8} />
        ))}
        <Rot x={540} y={1200} ax={600} ay={960} k={prog(t, tPr - 0.05, tPr + 0.25)}>PROTEÍNA</Rot>
        {[0, 1].map((i) => <circle key={i} cx={i ? 1060 : 20} cy={i ? 1500 : 560} r={150} fill="none" stroke="#fff" strokeWidth={14} opacity={0.18} />)}
      </Cam>
      <Vin />
    </g>
  );
};

// e4 · «Cae el limón. ¿Qué les hace a esos resortes?»
const EscCae: React.FC<E> = ({t, d, c}) => {
  const tCa = c('Cae'), tQu = c('Qué'), tHa = c('hace');
  const planoB = t >= tQu;
  const gy = lerp(140, 760, easeOut(prog(t, tCa - 0.1, tQu))) + easeIn(prog(t, d - 0.45, d - 0.15)) * 500;
  const splash = prog(t, d - 0.2, d);
  const encoge = prog(t, tHa - 0.1, tHa + 0.2);
  const z = planoB ? lerp(1.0, 1.06, prog(t, tQu, d)) : lerp(1.35, 1.45, t / tQu);
  const bajos = [{x: 180, y: 1300, c: '#FF7A5A'}, {x: 420, y: 1420, c: '#34B8C4'}, {x: 640, y: 1290, c: '#F2C230'}, {x: 860, y: 1410, c: '#9A5AD8'}, {x: 330, y: 1150, c: '#FF5A8A'}];
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={z} fx={540} fy={planoB ? 980 : lerp(620, 760, t / tQu)} rot={planoB ? 1.5 : -1}>
        <Carne t={t} />
        <path d={`M-400 520 ${Array.from({length: 20}, (_, k) => `q50 ${Math.sin(t * 3 + k) * 14} 100 0`).join(' ')} L1680 -400 L-400 -400 Z`} fill="#FFE6EA" opacity={0.55} />
        {bajos.map((r, i) => (
          <g key={i}>
            <Resorte t={t} x={r.x} y={r.y} s={0.62 * (1 - encoge * 0.15)} c={r.c} fase={i * 1.7} boca="o" mx={0} my={-1} sq={encoge * 0.8} r={-8 + i * 4} />
            {encoge > 0 ? <Txt x={r.x + 60} y={r.y - 90 - Math.sin(t * 6 + i) * 8} s={80 * back(encoge)} c="#FFF6C8">?</Txt> : null}
          </g>
        ))}
        <Gota t={t} x={540} y={gy} s={1.7} boca="risa" my={0.9} mx={0} brazos={0.4} />
        {Array.from({length: 6}, (_, i) => <path key={i} d={GOTA} transform={`translate(${540 + (i - 2.5) * 70} ${gy - 220 - i * 30 - ((t * 300) % 80)}) scale(0.14)`} fill="url(#cvGota)" opacity={0.6} />)}
      </Cam>
      {splash > 0 ? <g>
        <circle cx={540} cy={1250} r={splash * 1500} fill="#9BE04A" opacity={0.9} />
        {Array.from({length: 10}, (_, i) => <path key={i} d={GOTA} transform={`translate(${540 + Math.cos(i) * splash * 700} ${1250 + Math.sin(i) * splash * 700 - splash * 200}) scale(0.4)`} fill="url(#cvGota)" />)}
      </g> : null}
      <Vin />
    </g>
  );
};

// Vaso de agua con carita
const Vaso: React.FC<{t: number; x: number; y: number; s?: number; boca?: Boca; mx?: number; r?: number}> = ({t, x, y, s = 1, boca = 'feliz', mx = 0, r = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <Sombra x={0} y={130} rx={110} ry={20} />
    <path d="M-90 -130 L90 -130 L74 126 Q72 134 60 134 L-60 134 Q-72 134 -74 126 Z" fill="#E8FAFF" opacity={0.45} stroke="#fff" strokeWidth={6} />
    <path d={`M-84 -50 Q0 ${-60 + Math.sin(t * 4) * 6} 84 -50 L74 126 L-74 126 Z`} fill="url(#cvAgua)" />
    <path d="M-60 -110 L-50 110" stroke="#fff" strokeWidth={10} opacity={0.6} strokeLinecap="round" />
    <Cara t={t} x={0} y={20} s={0.42} boca={boca} mx={mx} sep={54} />
  </g>
);

// e5 · «El limón es muy ácido: su pH ronda el 2.»
const EscPH: React.FC<E> = ({t, d, c}) => {
  const tLi = c('limón'), tAc = c('ácido'), tSu = c('su'), tPH = c('pH'), tDos = c('ronda') + 0.8;
  const planoB = t >= tSu;
  const yPH = (v: number) => 1480 - (v / 14) * 960;
  const baja = back(prog(t, tAc - 0.1, tAc + 0.4));
  const vf = lerp(7, 2, baja);
  const asusta = prog(t, tAc, tAc + 0.25);
  const dos = back(prog(t, tDos - 0.05, tDos + 0.2));
  const z = planoB ? lerp(1.0, 1.05, prog(t, tSu, tDos)) + dos * 0.1 : lerp(1.3, 1.38, t / tSu);
  const gotea = prog(t, d - 0.45, d);
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={z} fx={planoB ? lerp(540, 600, dos) : 420} fy={planoB ? lerp(980, 920, dos) : 1000} rot={planoB ? -0.8 : 1}>
        <Playa t={t} hor={1060} faroles={false} />
        <rect x={-600} y={1300} width={2280} height={900} fill="url(#cvMesaL)" />
        <rect x={-600} y={1300} width={2280} height={900} fill="#fff" filter="url(#madera)" opacity={0.4} />
        <rect x={-600} y={1294} width={2280} height={14} fill="#FFE2B0" opacity={0.7} />
        <Cebolla x={150} y={1420} s={0.5} r={10} />
        {/* regla de pH */}
        <g filter="url(#cvObjF)"><rect x={780} y={500} width={90} height={1000} rx={30} fill="#FFFDF6" /></g>
        <rect x={795} y={520} width={60} height={960} rx={20} fill="url(#cvPH)" />
        {[0, 2, 7, 14].map((v) => <g key={v}><line x1={780} x2={870} y1={yPH(v)} y2={yPH(v)} stroke="#2A1A10" strokeWidth={5} /><Txt x={900} y={yPH(v) + 16} s={46} c="#2A1A10" a="start">{String(v)}</Txt></g>)}
        <g transform={`translate(770 ${yPH(vf)})`}><path d="M-60 -34 L0 0 L-60 34 Z" fill="#2A1A10" stroke="#fff" strokeWidth={5} /></g>
        <Vaso t={t} x={lerp(620, 670, asusta) + Math.sin(t * 40) * 6 * asusta} y={1160} s={0.75} boca={asusta > 0 ? 'o' : 'feliz'} mx={asusta > 0 ? -0.8 : -0.5} r={asusta * 8} />
        {asusta > 0 && asusta < 1 ? null : null}
        <Lima t={t} x={330} y={1060} s={1.55} boca={t > tAc ? 'risa' : 'feliz'} mx={planoB ? 0.8 : 0.2} my={0} sq={golpe(t, tLi, 0.3) * 0.6 + golpe(t, tAc, 0.3)} />
        <Sombra x={330} y={1250} rx={220} ry={30} />
        {gotea > 0 ? <path d={GOTA} transform={`translate(${520} ${1080 + gotea * 300}) scale(${0.3 + gotea * 0.2})`} fill="url(#cvGota)" /> : null}
        {dos > 0 ? <g transform={`translate(560 820) scale(${dos * (1 + Math.sin(t * 12) * 0.04)})`}>
          <circle r={150} fill="#FFF3C8" opacity={0.9} /><circle r={150} fill="none" stroke="#E0242C" strokeWidth={12} />
          <Txt x={0} y={80} s={240} c="#E0242C">2</Txt>
        </g> : null}
        <Fuente x={420} y={1470} texto="Penniston 2008" k={prog(t, tPH - 0.1, tPH + 0.2)} />
      </Cam>
      <Vin />
    </g>
  );
};

// e6 · «¡Zas! El ácido desenrolla los resortes.»
const EscZas: React.FC<E> = ({t, d, c}) => {
  const tZ = c('Zas'), tDe = c('desenrolla');
  const planoB = t >= tDe;
  const tiras = [{y: 640, s: 0.62, c: '#FF7A5A'}, {y: 840, s: 0.72, c: '#F2C230'}, {y: 1040, s: 0.85, c: '#34B8C4'}, {y: 1240, s: 0.72, c: '#FF5A8A'}, {y: 1430, s: 0.6, c: '#9A5AD8'}];
  const flash = golpe(t, tZ, 0.35);
  const sh = golpe(t, tZ, 0.4) * 14;
  const z = planoB ? lerp(0.96, 1.0, prog(t, tDe, d)) : 1.22 + golpe(t, tZ, 0.3) * 0.06;
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={z} fx={540 + Math.sin(t * 50) * sh} fy={960} rot={planoB ? -2 : 1}>
        <Carne t={t} />
        <rect x={-800} y={-800} width={2680} height={3520} fill="#8EDB3C" opacity={0.12} />
        {tiras.map((r, i) => {
          const e = ease(prog(t, tDe + i * 0.08, tDe + 0.5 + i * 0.08));
          const len = lerp(170, 560, e) * r.s, cx = 640 - e * 120;
          const cola = cx - len / 2 - 20;
          const aterriza = easeOut(prog(t, tZ - 0.15 + i * 0.05, tZ + 0.2 + i * 0.05));
          return (
            <g key={i}>
              <Resorte t={t} x={cx} y={r.y} s={r.s} c={r.c} e={e} fase={i * 1.1} boca={e > 0.1 ? 'o' : 'feliz'} mx={-0.8} my={0} r={0} />
              {e > 0.1 && e < 0.95 ? [0, 1, 2].map((k) => <path key={k} d="M0 -22 L6 -6 L22 0 L6 6 L0 22 L-6 6 L-22 0 L-6 -6 Z" transform={`translate(${cola + 40 + k * 60} ${r.y - 50 + k * 30}) scale(${1 - e})`} fill="#FFF6A0" />) : null}
              <Gota t={t} x={cola - 70} y={lerp(-200, r.y + 10, aterriza)} s={0.62} capa boca={e > 0.1 ? 'risa' : 'feliz'} mx={0.8} tira={e > 0 && e < 1 ? 1 : 0} brazos={aterriza < 1 ? 1 : 0.2} fase={i} f={i % 2 === 0} />
            </g>
          );
        })}
      </Cam>
      {flash > 0 ? <g>
        <rect x={0} y={0} width={1080} height={1920} fill="#fff" opacity={flash * 0.7} />
        <circle cx={540} cy={1000} r={(1 - flash) * 900 + 50} fill="none" stroke="#fff" strokeWidth={40 * flash} />
      </g> : null}
      <Vin />
    </g>
  );
};

// Malla: m 0 cuerdas sueltas → 1 malla tejida
const segsMalla = (m: number, t: number) => Array.from({length: 8}, (_, i) => {
  const k = i % 4, fam = i < 4 ? 0 : 1;
  const sA: P = {x: 160 + rnd(i, 5) * 80, y: 560 + i * 120}, sB: P = {x: 860 - rnd(i, 6) * 60, y: 560 + i * 120 + (rnd(i, 7) - 0.5) * 80};
  const mA: P = fam ? {x: 180, y: 820 + k * 220} : {x: 180, y: 520 + k * 220};
  const mB: P = fam ? {x: 900, y: 520 + k * 220} : {x: 900, y: 820 + k * 220};
  const a = {x: lerp(sA.x, mA.x, m), y: lerp(sA.y, mA.y, m)}, b = {x: lerp(sB.x, mB.x, m), y: lerp(sB.y, mB.y, m)};
  const w = (1 - m * 0.85) * 40;
  return {a, b, w, i};
});
const NUDOS: P[] = [[540, 670], [540, 890], [540, 1110], [540, 1330], [276, 780], [276, 1000], [276, 1220], [804, 780], [804, 1000], [804, 1220]].map(([x, y]) => ({x, y}));
const COLS = ['#FF7A5A', '#F2C230', '#34B8C4', '#9A5AD8', '#FF5A8A', '#5ACB7A', '#FF9A3A', '#4A8AE8'];
const Malla: React.FC<{t: number; m: number; nudos: number; caras?: boolean; claro?: number; mueve?: number}> = ({t, m, nudos, caras = true, claro = 0, mueve = 0}) => (
  <g>
    <g filter="url(#cvResF)">
      {segsMalla(m, t).map(({a, b, w, i}) => {
        const dy = i === 3 ? mueve * 70 : 0;
        const ctl = {x: (a.x + b.x) / 2 + Math.sin(t * 2 + i) * w, y: (a.y + b.y) / 2 + dy + Math.cos(t * 2.4 + i) * w};
        const dd = `M${a.x} ${a.y + dy} Q${ctl.x} ${ctl.y} ${b.x} ${b.y + dy}`;
        return <g key={i}><path d={dd} stroke={COLS[i]} strokeWidth={24} fill="none" strokeLinecap="round" />{claro > 0 ? <path d={dd} stroke="#fff" strokeWidth={24} fill="none" opacity={claro * 0.55} strokeLinecap="round" /> : null}{caras ? <circle cx={b.x + 30} cy={b.y + dy} r={44} fill={COLS[i]} /> : null}</g>;
      })}
      {nudos > 0 ? NUDOS.map((p, i) => <circle key={i} cx={p.x} cy={p.y} r={22 * back(clamp(nudos * 1.4 - i * 0.04))} fill={COLS[i % 8]} />) : null}
    </g>
    {segsMalla(m, t).map(({a, b, w, i}) => <path key={i} d={`M${a.x} ${a.y + (i === 3 ? mueve * 70 : 0)} Q${(a.x + b.x) / 2 + Math.sin(t * 2 + i) * w} ${(a.y + b.y) / 2 + (i === 3 ? mueve * 70 : 0) + Math.cos(t * 2.4 + i) * w} ${b.x} ${b.y + (i === 3 ? mueve * 70 : 0)}`} stroke="#fff" strokeWidth={5} fill="none" opacity={0.35} transform="translate(-3 -6)" />)}
    {caras ? segsMalla(m, t).map(({b, i}) => <Cara key={i} t={t + i} x={b.x + 30} y={b.y - 8 + (i === 3 ? mueve * 70 : 0)} s={0.28} mx={i % 2 ? -0.8 : 0.6} my={m > 0.5 ? -0.6 : 0} boca={m > 0.9 ? 'risa' : i % 3 ? 'o' : 'feliz'} sep={52} />) : null}
  </g>
);

// e7-e8 · «¡Pero ahí viene lo raro!» + «Se enredan en una malla que tapa la luz: blanco y opaco.»
const EscMalla: React.FC<E> = ({t, d, c}) => {
  const tVi = c('viene'), tRa = c('raro'), tEn = c('enredan'), tMa = c('malla'), tTa = c('tapa'), tLu = c('luz'), tBl = c('blanco');
  const m = ease(prog(t, tEn - 0.1, tMa + 0.05));
  const nudos = prog(t, tMa - 0.05, tMa + 0.3);
  const tapa = prog(t, tTa - 0.1, tTa + 0.3);
  const barre = ease(prog(t, tBl - 0.1, tBl + 0.55));
  const fase = t < tEn ? 0 : t < tLu ? 1 : t < tBl ? 2 : 3;
  const sh = golpe(t, tRa, 0.4) * 12 + golpe(t, tMa, 0.3) * 10;
  const z = fase === 0 ? 1.3 + t * 0.03 : fase === 1 ? lerp(0.88, 0.95, prog(t, tEn, tLu)) : fase === 2 ? 1.35 : lerp(0.96, 1.0, prog(t, tBl, d));
  const fy = fase === 0 ? 930 : fase === 2 ? 720 : 980;
  const excl = back(prog(t, tRa - 0.05, tRa + 0.2)) * (1 - prog(t, tEn, tEn + 0.15));
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={z} fx={540 + Math.sin(t * 47) * sh} fy={fy} rot={fase === 0 ? 2 : fase === 2 ? -1 : 0}>
        <Carne t={t} blanco={barre > 0 ? 1 : 0} barre={barre} rayos={0} />
        {/* rayos de luz desde arriba */}
        {[0, 1, 2, 3, 4, 5].map((i) => {
          const x = 180 + i * 145, fin = lerp(1700, 600 + (i % 2) * 60, tapa);
          return <g key={i}>
            <path d={`M${x - 26} -200 L${x + 26} -200 L${x + 40} ${fin} L${x - 40} ${fin} Z`} fill="url(#cvRayo)" opacity={0.55} />
            {tapa > 0.6 ? <path d={`M${x} ${fin} l${(i % 2 ? 1 : -1) * 90} -160`} stroke="#FFF3A0" strokeWidth={14} strokeLinecap="round" opacity={(tapa - 0.6) * 2 * (0.6 + 0.4 * Math.sin(t * 20 + i))} strokeDasharray="30 20" strokeDashoffset={-t * 200} /> : null}
          </g>;
        })}
        {tapa > 0 ? <ellipse cx={540} cy={1500} rx={460} ry={80} fill="#3A0A20" opacity={0.35 * tapa} /> : null}
        <Malla t={t} m={m} nudos={nudos} claro={barre} mueve={ease(prog(t, tVi, tRa + 0.2)) * (1 - m)} />
        {golpe(t, tMa, 0.35) > 0 ? <circle cx={540} cy={1000} r={(1 - golpe(t, tMa, 0.35)) * 600} fill="none" stroke="#fff" strokeWidth={20} opacity={golpe(t, tMa, 0.35)} /> : null}
        {[{x: 280, y: 1470}, {x: 540, y: 1500}, {x: 800, y: 1470}].map((p, i) => <Gota key={i} t={t} x={p.x} y={p.y} s={0.45} boca={m > 0.5 ? 'o' : 'feliz'} my={-0.9} brazos={m > 0.5 ? 1 : 0} fase={i} f={false} />)}
        {excl > 0 ? <g transform={`translate(540 600) scale(${excl}) rotate(${Math.sin(t * 20) * 6})`}>
          <circle r={90} fill="#fff" /><Txt x={0} y={58} s={170} c="#E8303A">!</Txt>
        </g> : null}
      </Cam>
      <Vin />
    </g>
  );
};

// e9 · «Y el aviso: cambiar la textura no mata a todos los microbios.»
const EscMicrobios: React.FC<E> = ({t, d, c}) => {
  const tAv = c('aviso'), tCa = c('cambiar'), tNo = c('no'), tTo = c('todos'), tMi = c('microbios');
  const planoB = t >= tNo;
  const av = back(prog(t, tAv - 0.05, tAv + 0.2));
  const z = planoB ? lerp(1.55, 1.65, prog(t, tNo, d)) : lerp(1.0, 1.06, t / tNo) + golpe(t, tAv, 0.3) * 0.05;
  const rutas: {a: P; m: P; b: P; t0: number}[] = [
    {a: {x: 1150, y: 700}, m: {x: 672, y: 835}, b: {x: 300, y: 760}, t0: 0},
    {a: {x: -100, y: 1150}, m: {x: 408, y: 1055}, b: {x: 408, y: 1055}, t0: 0.2},
    {a: {x: 1150, y: 1500}, m: {x: 672, y: 1275}, b: {x: 672, y: 1275}, t0: 0.1},
    {a: {x: -150, y: 700}, m: {x: 408, y: 835}, b: {x: 408, y: 835}, t0: tCa - 0.5},
  ];
  const cruz = ease(prog(t, tNo - 0.05, tNo + 0.25));
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={z} fx={planoB ? 560 : 540} fy={planoB ? 1340 : 980} rot={planoB ? -2 : 0.6}>
        <Carne t={t} blanco={1} rayos={0.4} />
        <Malla t={t} m={1} nudos={1} claro={0.75} caras={false} />
        {rutas.map((r, i) => {
          const q1 = easeOut(prog(t, r.t0, r.t0 + 1.0)), q2 = ease(prog(t, r.t0 + 1.2, r.t0 + 2.2));
          const p = q2 > 0 ? {x: lerp(r.m.x, r.b.x, q2), y: lerp(r.m.y, r.b.y, q2)} : {x: lerp(r.a.x, r.m.x, q1), y: lerp(r.a.y, r.m.y, q1)};
          if (planoB && (i === 0 || i === 3)) return null;
          return <Microbio key={i} t={t} x={p.x} y={p.y + Math.sin(t * 5 + i) * 6} s={i === 2 && planoB ? 0.62 : 0.5} fase={i} boca={t > tMi ? 'risa' : i === 2 && planoB ? 'feliz' : 'risa'} mx={i === 2 ? -0.7 : 0.3} my={i === 2 ? 0.6 : 0} saluda={i === 1 ? 1 : 0} lengua={i === 2 ? prog(t, tTo - 0.1, tTo + 0.15) : 0} />;
        })}
        {[{x: 300, y: 1470}, {x: 470, y: 1460}, {x: 780, y: 1490}].map((p, i) => (
          <Gota key={i} t={t} x={p.x} y={p.y} s={i === 1 ? 0.62 : 0.45} boca={i === 1 && planoB ? 'o' : 'triste'} my={-0.6} mx={i === 1 ? 0.6 : 0} cruz={i === 1 ? cruz : 0} brazos={-0.6} fase={i} f={i === 1} />
        ))}
        {av > 0 ? <Aviso x={860} y={620} s={0.85 * av} r={Math.sin(t * 6) * 5} /> : null}
        <Rot x={250} y={600} ax={408} ay={835} k={planoB ? 0 : prog(t, tCa - 0.1, tCa + 0.2)}>MICROBIO</Rot>
      </Cam>
      <Vin />
    </g>
  );
};

// e10 · «Por eso el pescado tiene que estar fresquísimo.»
const EscPescaderia: React.FC<E> = ({t, d, c}) => {
  const tTi = c('tiene'), tFr = c('fresquísimo');
  const planoB = t >= tTi;
  const brillo = prog(t, tFr - 0.05, tFr + 0.2);
  const sello = back(prog(t, tFr, tFr + 0.25));
  const saca = easeIn(prog(t, tFr + 0.1, tFr + 0.6));
  const z = planoB ? lerp(1.0, 1.05, prog(t, tTi, d)) + golpe(t, tFr, 0.3) * 0.05 : lerp(1.45, 1.5, t / tTi);
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={z} fx={planoB ? 540 : 360} fy={planoB ? 980 : 1000} rot={planoB ? 0.8 : -1.2}>
        <rect x={-600} y={-600} width={2280} height={3120} fill="#CFE8F4" />
        {Array.from({length: 70}, (_, i) => <rect key={i} x={-120 + (i % 10) * 140} y={420 + Math.floor(i / 10) * 110} width={134} height={104} rx={6} fill="#fff" opacity={0.45} />)}
        <rect x={-600} y={-600} width={2280} height={1000} fill="#2F6A8A" />
        {/* hielo picado */}
        <path d={`M-200 1060 ${Array.from({length: 26}, (_, k) => `q25 ${-18 - rnd(k, 3) * 20} 50 0`).join(' ')} L1300 1400 L-200 1400 Z`} fill="url(#cvHielo)" />
        {Array.from({length: 46}, (_, i) => <path key={i} d={`M0 -14 L14 -4 L10 14 L-10 14 L-14 -4 Z`} transform={`translate(${rnd(i, 41) * 1080} ${1080 + rnd(i, 42) * 300}) rotate(${rnd(i, 43) * 90}) scale(${1 + rnd(i, 44)})`} fill="#fff" opacity={0.75} />)}
        <g filter="url(#cvObjF)"><rect x={-600} y={1390} width={2280} height={700} fill="#B4C2CC" /></g>
        <rect x={-600} y={1390} width={2280} height={18} fill="#fff" opacity={0.8} />
        <LimaCorte x={130} y={1330} s={0.6} inclina={0.6} r={-10} />
        <LimaCorte x={300} y={1350} s={0.55} inclina={0.6} r={20} />
        <Cilantro x={650} y={1400} s={0.9} r={-20} t={t} />
        <Cebolla x={480} y={1360} s={0.5} r={10} />
        <g transform="translate(540 1490)"><rect x={-260} y={-50} width={520} height={100} rx={20} fill="#2F6A8A" /><Txt x={0} y={22} s={60} c="#fff">PESCADO DEL DÍA</Txt></g>
        {/* cubo marchito que se descarta con unas pinzas */}
        <g transform={`translate(${lerp(190, -200, saca)} ${lerp(1000, 520, saca)}) rotate(${saca * -30})`}>
          <Cubo t={t} x={0} y={0} s={0.55} gris={1} boca="triste" mx={0.5} />
          {brillo > 0 ? <path d="M-30 -260 L-10 -90 M30 -260 L10 -90" stroke="#8A9AA6" strokeWidth={14} strokeLinecap="round" /> : null}
        </g>
        <Pescado t={t} x={560} y={1050} s={1.15} boca={t > tFr ? 'risa' : 'feliz'} brillo={brillo} />
        <g transform="translate(850 1270)">
          <rect x={-150} y={-60} width={300} height={120} rx={20} fill="#fff" />
          <Filete x={-50} y={0} s={0.6} r={-8} /><Filete x={60} y={6} s={0.6} r={6} />
        </g>
        <g transform={`translate(210 650) rotate(${-6 + Math.sin(t * 2) * 2})`}>
          <rect x={-110} y={-70} width={220} height={140} rx={16} fill="#FFCC2A" />
          <Txt x={0} y={28} s={78} c="#2A1A0A">HOY</Txt>
        </g>
        <g transform="translate(880 640)">
          <rect x={-26} y={-150} width={52} height={260} rx={26} fill="#fff" stroke="#9AA8B4" strokeWidth={6} />
          <circle cx={0} cy={110} r={44} fill="#3A9AE8" /><rect x={-12} y={-10} width={24} height={120} fill="#3A9AE8" />
          <path d="M-12 -150 l24 0" stroke="#3A9AE8" strokeWidth={0} />
        </g>
        {Array.from({length: 14}, (_, i) => { const y = ((rnd(i, 51) * 1100 + t * 120) % 1100) + 440; const x = rnd(i, 52) * 1080 + Math.sin(t * 2 + i) * 20; return <g key={i} transform={`translate(${x} ${y}) rotate(${t * 60 + i * 20})`} opacity={0.8}><path d="M-16 0 L16 0 M0 -16 L0 16 M-11 -11 L11 11 M-11 11 L11 -11" stroke="#fff" strokeWidth={4} strokeLinecap="round" /></g>; })}
        {brillo > 0 ? [0, 1, 2, 3, 4].map((i) => <path key={i} d="M0 -30 L8 -8 L30 0 L8 8 L0 30 L-8 8 L-30 0 L-8 -8 Z" transform={`translate(${560 + Math.cos(i * 1.3) * 320} ${1000 + Math.sin(i * 1.3) * 140}) scale(${brillo * (0.8 + 0.4 * Math.sin(t * 10 + i))})`} fill="#FFF6A0" />) : null}
        {sello > 0 ? <g transform={`translate(780 820) scale(${sello}) rotate(-12)`}>
          <circle r={90} fill="#2FB06A" stroke="#fff" strokeWidth={10} />
          <path d="M-40 0 L-10 32 L44 -30" stroke="#fff" strokeWidth={20} fill="none" strokeLinecap="round" strokeLinejoin="round" />
        </g> : null}
      </Cam>
      <Vin />
    </g>
  );
};

// Cuenco visto de lado
const CuencoLado: React.FC<{x: number; y: number; s?: number; children?: React.ReactNode}> = ({x, y, s = 1, children}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <Sombra x={0} y={110} rx={220} ry={30} />
    <ellipse cx={0} cy={-60} rx={190} ry={40} fill="#0B6E78" />
    <ellipse cx={0} cy={-58} rx={176} ry={32} fill="url(#cvLeche)" />
    {children}
    <g filter="url(#cvCerF)"><path d="M-200 -60 Q-200 110 0 110 Q200 110 200 -60 Q100 -20 0 -20 Q-100 -20 -200 -60 Z" fill="url(#cvCuenco)" /></g>
    <path d="M-170 -20 Q-150 60 -80 86" stroke="#fff" strokeWidth={10} fill="none" opacity={0.5} strokeLinecap="round" />
  </g>
);

// e11 · «Mándaselo a quien exprime limón y se queda tranquilo.»
const EscEnvia: React.FC<E> = ({t, d, c}) => {
  const tMa = c('Mándaselo'), tEx = c('exprime'), tLi = c('limón'), tTr = c('tranquilo');
  const planoB = t >= tLi;
  const vuela = ease(prog(t, tMa - 0.1, tMa + 0.7));
  const avion: P = {x: lerp(160, 330, vuela), y: lerp(1380, 820, vuela) - Math.sin(vuela * Math.PI) * 250};
  const bur = back(prog(t, 0.05, 0.3)) * (1 - easeIn(prog(t, tLi - 0.25, tLi)));
  const cartel = back(prog(t, tTr - 0.05, tTr + 0.2));
  const z = planoB ? lerp(1.3, 1.36, prog(t, tLi, d)) : lerp(1.0, 1.05, t / tLi);
  const giro = Math.sin(t * 8) * 10 * prog(t, tEx - 0.1, tEx);
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={z} fx={planoB ? 640 : 540} fy={planoB ? 1180 : 1000} rot={planoB ? 1.5 : -0.5}>
        <Playa t={t} hor={980} />
        <Persona t={t} x={360} y={1680} s={1.1} animo="satisfecho" delantal camisa="#E8604A" mD={{x: 290, y: -330}} mI={{x: -210, y: -90}} mira={0.6}
          childD={<g transform={`rotate(${giro}) translate(0 50)`}><LimaCorte x={0} y={0} s={0.7} inclina={0.5} r={180} sq={t > tEx ? 0.5 + 0.5 * Math.sin(t * 16) : 0} /></g>} />
        <rect x={-600} y={1420} width={2280} height={800} fill="url(#cvMesaL)" />
        <rect x={-600} y={1420} width={2280} height={800} fill="#fff" filter="url(#madera)" opacity={0.4} />
        <rect x={-600} y={1414} width={2280} height={14} fill="#FFE2B0" opacity={0.7} />
        <Chorro t={t} x={680} y={1400} yf={1470} n={8} o={prog(t, tEx - 0.1, tEx + 0.1)} ancho={30} />
        <CuencoLado x={700} y={1480} s={0.9}>
          <Cubo t={t} x={-80} y={-90} s={0.3} boca="feliz" my={-0.8} fase={1} f={false} />
          <Cubo t={t} x={90} y={-100} s={0.38} boca={t > tTr ? 'o' : 'feliz'} mx={-0.6} my={-0.6} fase={2} f={false} />
        </CuencoLado>
        {cartel > 0 ? <g transform={`translate(830 1200) scale(${cartel}) rotate(${8 + Math.sin(t * 7) * 4})`}>
          <rect x={-6} y={0} width={12} height={170} fill="#8A5A30" />
          <rect x={-150} y={-70} width={300} height={110} rx={16} fill="#FFCC2A" stroke="#2A1A0A" strokeWidth={6} />
          <Txt x={0} y={8} s={50} c="#2A1A0A">¿SEGURO?</Txt>
        </g> : null}
        {bur > 0 ? <g transform={`translate(330 720) scale(${bur})`}>
          <ellipse rx={230} ry={90} fill="#fff" />
          <path d="M-10 80 L-60 150 L50 80 Z" fill="#fff" />
          <Txt x={0} y={20} s={60} c="#2A1A10">¡Ya está!</Txt>
        </g> : null}
        <MovilDib x={150} y={1420} s={0.9} r={-14} />
        {vuela > 0 && vuela < 1 ? <g transform={`translate(${avion.x} ${avion.y}) rotate(${-30 + vuela * 40})`}>
          <path d="M-50 0 L50 -30 L10 30 L0 6 Z" fill="#fff" stroke="#2F9468" strokeWidth={5} strokeLinejoin="round" />
        </g> : null}
        {vuela > 0 && vuela < 1 ? <path d={`M160 1380 Q${lerp(160, 330, vuela * 0.5)} ${lerp(1380, 820, vuela * 0.5) - 260} ${avion.x} ${avion.y}`} stroke="#fff" strokeWidth={6} strokeDasharray="14 14" fill="none" opacity={0.7} /> : null}
      </Cam>
      <Vin />
    </g>
  );
};

// e12 · «Cómpralo hoy, guárdalo frío y úsalo pronto.»
const EscRegla: React.FC<E> = ({t, d, c}) => {
  const tHo = c('hoy'), tGu = c('guárdalo'), tFr = c('frío'), tUs = c('úsalo'), tPr = c('pronto');
  const fase = t < tGu ? 0 : t < tUs ? 1 : 2;
  const z = fase === 0 ? lerp(1.3, 1.36, t / tGu) : fase === 1 ? lerp(1.3, 1.35, prog(t, tGu, tUs)) : 1.0 + golpe(t, tPr, 0.3) * 0.04;
  const ab = ease(prog(t, tGu - 0.05, tGu + 0.25));
  const mete = ease(prog(t, tFr - 0.15, tFr + 0.25));
  const reloj = back(prog(t, tUs - 0.05, tUs + 0.2));
  const gira = ease(prog(t, tPr, tPr + 0.35));
  const pez: P = {x: lerp(330, 830, mete), y: lerp(1180, 960, mete) - Math.sin(mete * Math.PI) * 200};
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={z} fx={fase === 0 ? 420 : fase === 1 ? 760 : 540} fy={fase === 0 ? 1000 : fase === 1 ? 1000 : 980} rot={fase === 1 ? -1 : 0.5}>
        <Cocina t={t} dia={1} />
        <Calendario x={500} y={830} s={1.05} dia={1} texto="HOY" circulo={prog(t, tHo - 0.05, tHo + 0.35)} />
        <Nevera t={t} x={830} y={930} s={0.85} ab={ab}>
          <g transform="translate(0 -350)">
            <rect x={-20} y={-80} width={40} height={150} rx={20} fill="#fff" stroke="#9AA8B4" strokeWidth={5} /><circle cx={0} cy={70} r={30} fill="#3A9AE8" />
            <path d="M80 -40 l0 60 M50 -10 l60 0 M58 -32 l44 44 M58 12 l44 -44" stroke="#fff" strokeWidth={8} strokeLinecap="round" />
          </g>
          {mete >= 1 ? <Filete x={0} y={20} s={1} /> : null}
        </Nevera>
        {mete > 0.9 ? <Vaho t={t} x={830} y={900} w={300} n={6} alto={300} o={0.8} /> : null}
        {ab > 0 ? <ellipse cx={830} cy={950} rx={340 * ab} ry={520} fill="url(#cvFrio)" opacity={0.5} /> : null}
        <Bolsa t={t} x={330} y={1380} s={1}>
          <Pescado t={t} x={-10} y={-10} s={0.3} r={-70} />
          <Lima t={t} x={80} y={10} s={0.35} r={20} />
          <Cilantro x={-80} y={20} s={0.6} t={t} />
        </Bolsa>
        {mete > 0 && mete < 1 ? <Filete x={pez.x} y={pez.y} s={0.9} r={mete * 360} /> : null}
        {reloj > 0 ? <RelojArena t={t} x={560} y={1230} s={1.05 * reloj} giro={gira} /> : null}
        <Lima t={t} x={640} y={1340} s={0.32} mx={-0.5} />
      </Cam>
      <Vin />
    </g>
  );
};

// Paquete de pescado: gris 0 fresco → 1 pasado
const Paquete: React.FC<{t: number; x: number; y: number; s?: number; r?: number; gris: number; moscas?: number}> = ({t, x, y, s = 1, r = 0, gris, moscas = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <rect x={-150} y={-60} width={300} height={120} rx={20} fill="#F4F0E8" />
    <Filete x={0} y={0} s={0.95} c={gris > 0.5 ? '#B8B4A0' : '#F7A9B6'} />
    {gris > 0 ? <rect x={-150} y={-60} width={300} height={120} rx={20} fill="#7A8A60" opacity={gris * 0.35} /> : null}
    <rect x={-150} y={-60} width={300} height={120} rx={20} fill="#E8F8FF" opacity={0.3} />
    <path d="M-130 -46 L120 -46" stroke="#fff" strokeWidth={8} opacity={0.6} strokeLinecap="round" />
    <Cara t={t} x={0} y={-6} s={0.28} boca={gris > 0.4 ? 'triste' : 'feliz'} sep={50} />
    {moscas > 0 ? [0, 1, 2].map((i) => { const a = t * 6 + i * 2.1; return <g key={i} transform={`translate(${Math.cos(a) * 170} ${-60 + Math.sin(a * 1.3) * 60})`} opacity={moscas}><ellipse rx={10} ry={8} fill="#2A2A2A" /><ellipse cx={-6} cy={-8} rx={8} ry={5} fill="#fff" opacity={0.7} /><ellipse cx={6} cy={-8} rx={8} ry={5} fill="#fff" opacity={0.7} /></g>; }) : null}
  </g>
);

// e13 · «Compras pescado fresquísimo y, tres días después, lo tiras.»
const EscProblema: React.FC<E> = ({t, d, c}) => {
  const tCo = c('Compras'), tTr = c('tres'), tDe = c('después'), tTi = c('tiras');
  const fase = t < tTr ? 0 : t < tTi - 0.1 ? 1 : 2;
  const z = fase === 0 ? lerp(1.0, 1.04, t / tTr) : fase === 1 ? lerp(1.2, 1.26, prog(t, tTr, tTi)) : 1.05;
  const dia = t < tTr ? 1 : t < tDe ? 2 : 3;
  const giro = Math.max(golpe(t, tTr, 0.2), golpe(t, tDe, 0.2));
  const gris = ease(prog(t, tTr, tDe + 0.4));
  const cae = easeIn(prog(t, tTi, tTi + 0.3));
  const mD: P = {x: 300, y: -300};
  const bolsa = back(prog(t, tCo - 0.05, tCo + 0.2)) * (1 - prog(t, tTr - 0.2, tTr));
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={z} fx={fase === 1 ? 760 : fase === 2 ? 680 : 540} fy={fase === 1 ? 1100 : fase === 2 ? 1160 : 1000} rot={fase === 1 ? 1.2 : -0.6}>
        <Cocina t={t} dia={0} />
        <Nevera t={t} x={280} y={970} s={0.9} ab={1} luz="#9ACBEA">
          <g transform="translate(0 -110)"><rect x={-120} y={-50} width={110} height={60} rx={10} fill="#C8C4B0" /><circle cx={60} cy={-20} r={34} fill="#8A9A60" /></g>
        </Nevera>
        <ellipse cx={330} cy={1000} rx={520} ry={700} fill="url(#cvFrio)" opacity={0.35} />
        <Calendario x={840} y={860} s={0.85} dia={dia} giro={giro} />
        <Basura x={830} y={1470} s={0.9} tapa={1} />
        <Persona t={t} x={480} y={1660} s={1.0} animo="cansado" camisa="#4A5A8A" mD={mD} mI={{x: -120, y: -620}} mira={0.8} />
        <Paquete t={t} x={480 + mD.x + 40} y={1660 + mD.y + lerp(10, 330, cae)} s={0.72} r={cae * 40 - 8} gris={gris} moscas={prog(t, tDe, tDe + 0.3)} />
        {golpe(t, tTi + 0.3, 0.4) > 0 ? <circle cx={830} cy={1320} r={(1 - golpe(t, tTi + 0.3, 0.4)) * 200} fill="none" stroke="#fff" strokeWidth={10} opacity={golpe(t, tTi + 0.3, 0.4)} /> : null}
      </Cam>
      <rect x={0} y={0} width={1080} height={1920} fill="#0A1030" opacity={0.15} />
      <Vin />
    </g>
  );
};

// e14 · «Con Caluru la lista sale sola: compras lo justo y nada se pierde.»
const EscCaluru: React.FC<E> = ({t, d, c}) => {
  const tLi = c('lista'), tCo = c('compras'), tNa = c('nada');
  const planoB = t >= tNa;
  const ab = ease(prog(t, tNa - 0.05, tNa + 0.25));
  const z = planoB ? lerp(1.12, 1.16, prog(t, tNa, d)) : lerp(1.0, 1.05, prog(t, 0, tNa));
  const items = [
    {nombre: 'Pescado fresco', icono: <ellipse rx={26} ry={14} fill="#A8C4D8" />},
    {nombre: 'Limones', icono: <ellipse rx={22} ry={18} fill="#6CC23A" />},
    {nombre: 'Cebolla morada', icono: <circle r={20} fill="#8E2A78" />},
    {nombre: 'Cilantro', icono: <path d={blob(20, 7, 3, 0.5)} fill="#4C9A40" />},
  ];
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={z} fx={planoB ? 470 : 540} fy={planoB ? 1000 : 980} rot={planoB ? -1 : 0.4}>
        <Cocina t={t} dia={1} />
        <rect x={-600} y={-600} width={2280} height={3120} fill="#FFC870" opacity={0.12} />
        <Nevera t={t} x={280} y={970} s={0.9} ab={ab} luz="#FFF6E0" orden>
          {ab > 0.5 ? <Cara t={t} x={0} y={180} s={0.5} boca="risa" /> : null}
        </Nevera>
        <Lima t={t} x={920} y={600} s={0.45} r={-10} mx={-0.9} boca="risa" sq={golpe(t, tLi, 0.3)} />
        <Cubo t={t} x={935} y={1000} s={0.42} mx={-0.9} my={-0.3} boca="feliz" b={0.2} sq={golpe(t, tCo, 0.3)} />
        <Bolsa t={t} x={810} y={1420} s={0.7}>
          <Pescado t={t} x={-20} y={0} s={0.28} r={-70} />
          <Lima t={t} x={70} y={20} s={0.3} r={20} />
          <Cilantro x={-90} y={20} s={0.5} t={t} />
        </Bolsa>
        <Movil id="cv14" x={650} y={960} s={0.6 + golpe(t, tLi, 0.3) * 0.02} r={-3} seccion="Lista" brillo={0.4 + 0.3 * Math.sin(t * 3)}>
          <PantallaLista t={t} items={items} tItems={-1} tMarca={tLi} paso={0.22} />
        </Movil>
        <Persona t={t} x={230} y={1720} s={1.0} animo="feliz" camisa="#4A5A8A" mD={{x: 410, y: -400}} mI={{x: -200, y: -90}} mira={0.9} />
      </Cam>
      <Vin />
    </g>
  );
};

// e15 · «Si tienes iPhone, comenta APP y te envío Caluru.»
const EscCTA: React.FC<E> = ({t, d, c}) => {
  const tCm = c('comenta'), tEn = c('envío'), tCa = c('Caluru');
  const vuelve = ease(prog(t, d - 0.5, d - 0.3));
  const salto = golpe(t, tCa, 0.4);
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={1 + t * 0.01} fx={540} fy={960}>
        <rect x={-600} y={-600} width={2280} height={3120} fill="url(#cvVerde)" />
        <circle cx={800} cy={480} r={420} fill="url(#cvSol)" opacity={0.35} />
        {Array.from({length: 12}, (_, i) => <circle key={i} cx={rnd(i, 71) * 1080 + Math.sin(t + i) * 20} cy={500 + rnd(i, 72) * 1100} r={30 + rnd(i, 73) * 50} fill="url(#gBok)" opacity={0.25} />)}
        <Sombra x={540} y={1500} rx={300} ry={40} />
        <CuencoLado x={540} y={1440} s={1.1}>
          <Cubo t={t} x={-100} y={-110 - salto * 40} s={0.4} boca="risa" my={-0.6} fase={1} f={false} />
          <Cubo t={t} x={20} y={-130 - salto * 50} s={0.45} boca="feliz" my={-0.7} fase={2} />
          <Cubo t={t} x={130} y={-100 - salto * 30} s={0.38} boca="risa" my={-0.6} fase={3} f={false} />
        </CuencoLado>
        <Lima t={t} x={170} y={1300 - salto * 60} s={0.6} r={-14} boca="risa" mx={0.6} my={-0.6} />
        <Gota t={t} x={880} y={1300 - salto * 60} s={0.6} boca="risa" mx={-0.6} my={-0.6} brazos={salto > 0 ? 1 : 0.4} capa />
        <ComentarioAPP t={t} tCom={tCm} tApp={-1} tEnv={tEn} x={540} y={720} avatar={<g><path d={PEZ_SIL} transform="scale(0.36)" fill="#F7A9B6" /><Cara t={t} x={0} y={-4} s={0.2} sep={58} /></g>} tarjetaPos={{x: 540, y: 1060}} />
      </Cam>
      {vuelve > 0 ? <g opacity={vuelve}>
        <MesaCenital t={t} limaY={640} exprime={0.3} chorro={0.6} apaga={0} sopla={0} mira={1} salto={0} />
        <Vin />
      </g> : null}
      <Vin />
    </g>
  );
};

export const tramos: Tramo[] = [
  {de: 0, a: 0, C: EscGancho},
  {de: 1, a: 1, C: EscLupa},
  {de: 2, a: 2, C: EscAntes},
  {de: 3, a: 3, C: EscResortes},
  {de: 4, a: 4, C: EscCae},
  {de: 5, a: 5, C: EscPH},
  {de: 6, a: 6, C: EscZas},
  {de: 7, a: 8, C: EscMalla},
  {de: 9, a: 9, C: EscMicrobios},
  {de: 10, a: 10, C: EscPescaderia},
  {de: 11, a: 11, C: EscEnvia},
  {de: 12, a: 12, C: EscRegla},
  {de: 13, a: 13, C: EscProblema},
  {de: 14, a: 14, C: EscCaluru},
  {de: 15, a: 15, C: EscCTA},
];
