import React from 'react';
import {Cam, Txt, Fuente, E, Tramo, back, clamp, ease, easeIn, easeOut, golpe, lerp, prog, rnd} from '../base';
import {LuzDefs, Vol, G, Sombra, Vaho, Vin, Cara, Boca, blob, Rot} from '../luz';
import {Movil, PantallaFamilia, ComentarioAPP, EnvioVuela} from '../kit';

// ═══════════ nugget-zona-segura-isla · el plato infantil como mapa de islas ═══════════
const NUG = blob(118, 9, 7, 0.2);
const NIDO = 'M-150 10 C-150 -60 -80 -92 0 -92 C80 -92 150 -60 150 10 C150 70 80 100 0 100 C-80 100 -150 70 -150 10 Z';

const NzDefs: React.FC = () => (
  <defs>
    <Vol id="nzMiga" b={12} s="#8A4A12" so={0.5} lo={0.55} e={0.25} tex={['0.09', 3.5]} />
    <Vol id="nzCasc" b={16} s="#A8400A" so={0.45} lo={0.5} e={0.6} ex={30} tex={['0.11', 1.6]} />
    <Vol id="nzPiel" b={14} s="#9A5A3A" so={0.35} lo={0.45} e={0.3} ex={30} />
    <Vol id="nzLiso" b={10} s="#3A4A60" so={0.35} lo={0.6} e={0.5} ex={30} />
    <G id="nzNug" c={[[0, '#FFE29A'], [0.45, '#F2B451'], [0.85, '#D68A2C'], [1, '#A85E1A']]} />
    <G id="nzChal" c={[[0, '#FFB070'], [0.6, '#FF7A2A'], [1, '#D2531A']]} />
    <G id="nzMand" c={[[0, '#FFC46A'], [0.5, '#FF9A1F'], [0.9, '#E8700E'], [1, '#B9520A']]} />
    <G id="nzBroc" c={[[0, '#9BD36A'], [0.55, '#4E9A3A'], [1, '#24602A']]} />
    <G id="nzTallo" c={[[0, '#E2F2B0'], [1, '#8DBB5A']]} />
    <G id="nzMar" cx="50%" cy="50%" r="50%" c={[[0, '#8EDCEC'], [0.55, '#3BA2C8'], [1, '#1E6A9A']]} />
    <G id="nzIsla" cx="45%" cy="40%" r="60%" c={[[0, '#FFF1B8'], [0.7, '#FBD772'], [1, '#E9B54A']]} />
    <G id="nzVerde" cx="45%" cy="40%" r="60%" c={[[0, '#D8F0A0'], [0.7, '#9CCB5E'], [1, '#6E9E3A']]} />
    <G id="nzPlato" cx="40%" cy="35%" r="70%" c={[[0, '#FFFFFF'], [0.8, '#F1ECE0'], [1, '#CFC6B2']]} />
    <G id="nzHalo" cx="50%" cy="50%" r="50%" c={[[0, '#FFF4C8', 0.75], [0.6, '#FFE08A', 0.25], [1, '#FFE08A', 0]]} />
    <G id="nzPielH" c={[[0, '#FFE2CC'], [0.7, '#F2B892'], [1, '#D98F6A']]} />
    <G id="nzTort" c={[[0, '#FBE3AE'], [0.7, '#EBC27A'], [1, '#C99446']]} />
    <G id="nzPasta" c={[[0, '#FFF1B0'], [0.7, '#F4D06A'], [1, '#D9A63C']]} />
    <G id="nzCerebro" cx="50%" cy="40%" r="70%" c={[[0, '#FFD6CC'], [0.6, '#F29A9A'], [1, '#B8506A']]} />
    <G id="nzLuzAmb" cx="50%" cy="50%" r="50%" c={[[0, '#FFF1B0', 0.95], [0.45, '#FFC24A', 0.45], [1, '#FFB020', 0]]} />
    <G id="nzLuzRoja" cx="50%" cy="50%" r="50%" c={[[0, '#FFD0C0', 0.9], [0.45, '#FF5A3A', 0.45], [1, '#FF3A20', 0]]} />
    <linearGradient id="nzMadera" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#E3B07A" /><stop offset="1" stopColor="#B07440" /></linearGradient>
    <linearGradient id="nzMesaV" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#C98A50" /><stop offset="1" stopColor="#7A4522" /></linearGradient>
    <linearGradient id="nzCielo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1E2C52" /><stop offset="0.45" stopColor="#8A5A86" /><stop offset="0.8" stopColor="#F09A6A" /><stop offset="1" stopColor="#FFD38A" /></linearGradient>
    <linearGradient id="nzAgua" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3FB0CF" /><stop offset="0.45" stopColor="#1F6E9A" /><stop offset="1" stopColor="#0A2442" /></linearGradient>
    <linearGradient id="nzTeal" x1="0" y1="0" x2="0.3" y2="1"><stop offset="0" stopColor="#0C2E38" /><stop offset="0.55" stopColor="#1F6670" /><stop offset="1" stopColor="#3A9A90" /></linearGradient>
    <linearGradient id="nzTerra" x1="0" y1="0" x2="0.2" y2="1"><stop offset="0" stopColor="#4A1C12" /><stop offset="0.5" stopColor="#B4583A" /><stop offset="1" stopColor="#F0A874" /></linearGradient>
    <linearGradient id="nzLila" x1="0" y1="0" x2="0.2" y2="1"><stop offset="0" stopColor="#241A44" /><stop offset="0.55" stopColor="#5A4A8E" /><stop offset="1" stopColor="#9C8AD0" /></linearGradient>
    <linearGradient id="nzNoche" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#080F26" /><stop offset="0.7" stopColor="#1A2B52" /><stop offset="1" stopColor="#2A3E66" /></linearGradient>
    <linearGradient id="nzCalida" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3A1C10" /><stop offset="0.5" stopColor="#B8643A" /><stop offset="1" stopColor="#F6C47E" /></linearGradient>
    <linearGradient id="nzAzulCon" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#123A52" /><stop offset="0.6" stopColor="#4D8FA8" /><stop offset="1" stopColor="#A8D8DE" /></linearGradient>
    <linearGradient id="nzEncimera" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#EDE2CC" /><stop offset="1" stopColor="#BFAE90" /></linearGradient>
    <linearGradient id="nzRayo" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#FFF3C8" stopOpacity="0.45" /><stop offset="1" stopColor="#FFF3C8" stopOpacity="0" /></linearGradient>
    <linearGradient id="nzVeloArr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#140904" stopOpacity="0.55" /><stop offset="1" stopColor="#140904" stopOpacity="0" /></linearGradient>
    <pattern id="nzCuadros" width="140" height="140" patternUnits="userSpaceOnUse"><rect width="140" height="140" fill="#F6EBD6" /><rect width="70" height="140" fill="#D9483A" opacity="0.5" /><rect width="140" height="70" fill="#D9483A" opacity="0.5" /></pattern>
    <pattern id="nzAzulejo" width="120" height="120" patternUnits="userSpaceOnUse"><rect width="120" height="120" fill="#FFFFFF" opacity="0.06" /><rect x="3" y="3" width="114" height="114" rx="8" fill="none" stroke="#FFFFFF" strokeOpacity="0.1" strokeWidth="4" /></pattern>
    <clipPath id="nzNugClip"><path d={NUG} /></clipPath>
    <clipPath id="nzNidoClip"><path d={NIDO} /></clipPath>
    <clipPath id="nzBajo"><rect x={-200} y={-40} width={400} height={300} /></clipPath>
    <clipPath id="nzAlto"><rect x={-200} y={-300} width={400} height={260} /></clipPath>
  </defs>
);

// ─────────── adornos ───────────
const Estallido: React.FC<{x: number; y: number; k: number; c?: string; n?: number; r?: number}> = ({x, y, k, c = '#FFE07A', n = 9, r = 90}) => {
  if (k <= 0 || k >= 1) return null;
  const e = easeOut(k);
  return (
    <g transform={`translate(${x} ${y})`} opacity={1 - k}>
      {Array.from({length: n}, (_, i) => { const a = (i / n) * Math.PI * 2 + 0.3, r0 = r * 0.45 + e * r, r1 = r0 + r * 0.45 * (1 - k) + 14; return <line key={i} x1={Math.cos(a) * r0} y1={Math.sin(a) * r0} x2={Math.cos(a) * r1} y2={Math.sin(a) * r1} stroke={c} strokeWidth={11} strokeLinecap="round" />; })}
    </g>
  );
};
const CORAZON = 'M0 34 C-70 -8 -46 -66 0 -32 C46 -66 70 -8 0 34 Z';
const ESTRELLA = 'M0 -40 L11 -13 L40 -12 L17 6 L25 36 L0 19 L-25 36 L-17 6 L-40 -12 L-11 -13 Z';
const GOTA = 'M0 -26 C10 -10 17 0 17 10 A17 17 0 0 1 -17 10 C-17 0 -10 -10 0 -26 Z';
const Corazon: React.FC<{x: number; y: number; s?: number; k?: number; c?: string}> = ({x, y, s = 1, k = 1, c = '#FF5A6A'}) => (k <= 0 ? null : <g transform={`translate(${x} ${y}) scale(${s * back(k)})`}><path d={CORAZON} fill={c} stroke="#7A1A24" strokeWidth={5} /><path d="M-30 -20 Q-24 -34 -12 -32" stroke="#fff" strokeWidth={7} fill="none" opacity={0.7} strokeLinecap="round" /></g>);
const Estrella: React.FC<{x: number; y: number; s?: number; k?: number; r?: number}> = ({x, y, s = 1, k = 1, r = 0}) => (k <= 0 ? null : <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s * back(k)})`}><path d={ESTRELLA} fill="#FFD84A" stroke="#8A5A0A" strokeWidth={5} strokeLinejoin="round" /></g>);
const Sudor: React.FC<{x: number; y: number; k: number; s?: number}> = ({x, y, k, s = 1}) => (k <= 0 || k >= 1 ? null : <g transform={`translate(${x + k * 50} ${y + k * k * 90}) scale(${s})`} opacity={1 - k}><path d={GOTA} fill="#9EE0FF" stroke="#2A6A9A" strokeWidth={4} /></g>);
const Bandera: React.FC<{t: number; x: number; y: number; s?: number; c?: string; f?: number}> = ({t, x, y, s = 1, c = '#FF6A3A', f = 0}) => {
  const w = Math.sin(t * 7 + f) * 9;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <line x1={0} y1={0} x2={0} y2={-130} stroke="#6A4A2A" strokeWidth={7} strokeLinecap="round" />
      <path d={`M2 -128 C28 ${-136 + w} 50 ${-118 - w} 78 ${-126 + w} L78 -86 C50 ${-78 - w} 28 ${-96 + w} 2 -88 Z`} fill={c} stroke="#5A2A10" strokeWidth={4} strokeLinejoin="round" />
      <circle cx={0} cy={-132} r={7} fill="#FFD84A" />
    </g>
  );
};

// ─────────── personajes de comida ───────────
type Pz = {t: number; x: number; y: number; s?: number; r?: number; boca?: Boca; mx?: number; my?: number; sq?: number};

// Nico: nugget empanado con chaleco salvavidas
const Nugget: React.FC<Pz & {ola?: number; brazos?: number; chaleco?: boolean}> = ({t, x, y, s = 1, r = 0, boca = 'feliz', mx = 0, my = 0, sq = 0, ola = 0, brazos = 0, chaleco = true}) => {
  const aL = lerp(38, 150, brazos), aR = -lerp(38, 150, Math.max(brazos, ola > 0 ? 1 : 0)) + Math.sin(t * 11) * 22 * ola;
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
      <g transform={`translate(0 110) scale(${1 + sq * 0.14} ${1 - sq * 0.14}) translate(0 -110)`}>
        <g filter="url(#nzMiga)">
          {([[-100, 10, aL], [100, 10, aR]] as number[][]).map(([ax, ay, a], i) => (
            <g key={i} transform={`translate(${ax} ${ay}) rotate(${a})`}><path d="M0 0 L0 72" stroke="#E2A04A" strokeWidth={28} strokeLinecap="round" /><circle cx={0} cy={80} r={19} fill="#EDB25A" /></g>
          ))}
          <path d={NUG} fill="url(#nzNug)" />
        </g>
        {Array.from({length: 16}, (_, i) => { const a = rnd(i, 3) * 6.283, rr = Math.sqrt(rnd(i, 4)) * 96; return <circle key={i} cx={Math.cos(a) * rr} cy={Math.sin(a) * rr} r={3 + rnd(i, 5) * 5} fill="#B8681E" opacity={0.45} />; })}
        {chaleco ? (
          <g clipPath="url(#nzNugClip)">
            <path d="M-140 40 Q0 72 140 40 L140 160 L-140 160 Z" fill="url(#nzChal)" />
            <path d="M-140 80 Q0 112 140 80" stroke="#FFF4E0" strokeWidth={12} fill="none" opacity={0.85} />
            <rect x={-98} y={-70} width={26} height={124} rx={12} fill="#FF8A3A" />
            <rect x={72} y={-70} width={26} height={124} rx={12} fill="#FF8A3A" />
            <rect x={-16} y={62} width={32} height={24} rx={6} fill="#3A2A20" />
          </g>
        ) : null}
        <path d="M-62 -90 Q-22 -110 24 -102" stroke="#FFF6D8" strokeWidth={10} fill="none" opacity={0.6} strokeLinecap="round" />
        <Cara t={t} x={0} y={-30} s={0.52} mx={mx} my={my} boca={boca} />
      </g>
    </g>
  );
};

// Pasti: nido de espagueti con un cubito de mantequilla
const Pasta: React.FC<Pz & {derrite?: number}> = ({t, x, y, s = 1, r = 0, boca = 'feliz', mx = 0, my = 0, sq = 0, derrite = 0.3}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <g transform={`translate(0 100) scale(${1 + sq * 0.14} ${1 - sq * 0.14}) translate(0 -100)`}>
      <g filter="url(#vHilo)">
        <path d={NIDO} fill="url(#nzPasta)" />
        <g clipPath="url(#nzNidoClip)">
          {Array.from({length: 18}, (_, i) => <ellipse key={i} cx={(rnd(i, 24) - 0.5) * 140} cy={(rnd(i, 25) - 0.5) * 90} rx={50 + rnd(i, 22) * 70} ry={24 + rnd(i, 23) * 36} transform={`rotate(${rnd(i, 21) * 180})`} fill="none" stroke={i % 3 ? '#F9E08E' : '#E0AE48'} strokeWidth={9} />)}
        </g>
      </g>
      <g transform="translate(34 -96)">
        <path d={`M-40 30 Q-44 ${46 + derrite * 40} -30 ${50 + derrite * 44} Q-22 40 -10 44 L44 30 Z`} fill="#FFF2A8" opacity={0.9} />
        <path d="M-40 -10 L4 -30 L48 -12 L4 8 Z" fill="#FFFBD6" />
        <path d="M-40 -10 L4 8 L4 46 L-40 28 Z" fill="#FFE88A" />
        <path d="M4 8 L48 -12 L48 26 L4 46 Z" fill="#F2CF5A" />
        <path d="M-28 -10 L4 -24" stroke="#fff" strokeWidth={5} strokeLinecap="round" opacity={0.8} />
      </g>
      <Cara t={t + 0.6} x={0} y={8} s={0.44} mx={mx} my={my} boca={boca} />
    </g>
  </g>
);

// Quesi: triángulo de quesadilla con queso que asoma
const Quesadilla: React.FC<Pz & {hilo?: number}> = ({t, x, y, s = 1, r = 0, boca = 'feliz', mx = 0, my = 0, sq = 0, hilo = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <g transform={`translate(0 100) scale(${1 + sq * 0.14} ${1 - sq * 0.14}) translate(0 -100)`}>
      <path d={`M-118 92 Q-80 ${120 + hilo * 50} -60 ${106 + hilo * 70} Q-40 ${120 + hilo * 30} -10 100 Q30 ${126 + hilo * 60} 50 ${104 + hilo * 40} Q80 ${122 + hilo * 20} 118 92 Z`} fill="#FFD43A" stroke="#E0A010" strokeWidth={4} />
      <g filter="url(#vMasa)">
        <path d="M-134 78 Q-146 100 -118 104 L118 104 Q146 100 134 78 L16 -130 Q0 -150 -16 -130 Z" fill="url(#nzTort)" />
      </g>
      {Array.from({length: 9}, (_, i) => <ellipse key={i} cx={(rnd(i, 61) - 0.5) * 150 * (0.4 + rnd(i, 62) * 0.6)} cy={-60 + rnd(i, 62) * 140} rx={8 + rnd(i, 63) * 12} ry={5 + rnd(i, 64) * 7} fill="#A8642A" opacity={0.45} />)}
      <path d="M-100 80 L-6 -112" stroke="#FFF6DA" strokeWidth={8} opacity={0.5} strokeLinecap="round" />
      <Cara t={t + 1.2} x={0} y={18} s={0.4} mx={mx} my={my} boca={boca} />
    </g>
  </g>
);

// Mandarina con poros; abre 0→1: se levanta la tapa y se ven los gajos (tipo dulce / ácida / seca)
const GAJO = ['#FFA028', '#FFE04A', '#EAC9A0'];
const Mandarina: React.FC<Pz & {abre?: number; tipo?: 0 | 1 | 2}> = ({t, x, y, s = 1, r = 0, boca = 'feliz', mx = 0, my = 0, sq = 0, abre = 0, tipo = 0}) => {
  const a = ease(abre);
  const cuerpo = <g filter="url(#nzCasc)"><ellipse rx={118} ry={104} fill="url(#nzMand)" /></g>;
  const gajos = (
    <g transform="translate(0 -40) scale(1 0.34)">
      <circle r={110} fill="#FF8A1A" />
      <circle r={98} fill="#FFF3DC" />
      {Array.from({length: 10}, (_, i) => { const a0 = (i / 10) * 6.283 + 0.04, a1 = ((i + 1) / 10) * 6.283 - 0.04, R = 92; return <path key={i} d={`M${Math.cos(a0) * 8} ${Math.sin(a0) * 8} L${Math.cos(a0) * R} ${Math.sin(a0) * R} A${R} ${R} 0 0 1 ${Math.cos(a1) * R} ${Math.sin(a1) * R} Z`} fill={GAJO[tipo]} stroke="#FFF3DC" strokeWidth={4} />; })}
      {tipo === 0 ? Array.from({length: 10}, (_, i) => { const an = (i / 10) * 6.283 + 0.3; return <ellipse key={i} cx={Math.cos(an) * 56} cy={Math.sin(an) * 56} rx={12} ry={18} fill="#fff" opacity={0.55} />; }) : null}
      {tipo === 2 ? Array.from({length: 8}, (_, i) => { const an = (i / 8) * 6.283; return <path key={i} d={`M${Math.cos(an) * 30} ${Math.sin(an) * 30} L${Math.cos(an + 0.2) * 70} ${Math.sin(an + 0.2) * 70}`} stroke="#B08A60" strokeWidth={5} />; }) : null}
      <circle r={12} fill="#FFF8EA" />
    </g>
  );
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
      <g transform={`translate(0 104) scale(${1 + sq * 0.14} ${1 - sq * 0.14}) translate(0 -104)`}>
        {a > 0 ? <g clipPath="url(#nzBajo)">{cuerpo}</g> : cuerpo}
        {a > 0 ? gajos : null}
        {a > 0 ? (
          <g transform={`translate(${a * 40} ${-a * 130}) rotate(${-a * 28})`}>
            <g clipPath="url(#nzAlto)">{cuerpo}</g>
            <path d="M0 -102 l4 -22" stroke="#5A3A1A" strokeWidth={8} strokeLinecap="round" />
            <path d="M4 -120 C40 -152 92 -138 102 -112 C70 -100 30 -100 4 -120 Z" fill="url(#nzBroc)" />
          </g>
        ) : (
          <g>
            <path d="M0 -102 l4 -22" stroke="#5A3A1A" strokeWidth={8} strokeLinecap="round" />
            <path d="M4 -120 C40 -152 92 -138 102 -112 C70 -100 30 -100 4 -120 Z" fill="url(#nzBroc)" />
            <path d="M-70 -50 Q-50 -80 -16 -86" stroke="#FFE6B8" strokeWidth={10} fill="none" opacity={0.6} strokeLinecap="round" />
          </g>
        )}
        <Cara t={t + 0.3} x={0} y={a > 0 ? 24 : 6} s={0.44} mx={mx} my={my} boca={boca} />
      </g>
    </g>
  );
};

const FLOR: [number, number, number][] = [[-84, -24, 60], [84, -24, 60], [-44, -96, 58], [46, -100, 58], [0, -62, 70], [0, 4, 56]];
const Brocoli: React.FC<Pz> = ({t, x, y, s = 1, r = 0, boca = 'feliz', mx = 0, my = 0, sq = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <g transform={`translate(0 130) scale(${1 + sq * 0.14} ${1 - sq * 0.14}) translate(0 -130)`}>
      <g filter="url(#vHoja)">
        <path d="M-44 130 Q-50 60 -34 20 L34 20 Q50 60 44 130 Q0 142 -44 130 Z" fill="url(#nzTallo)" />
        {FLOR.map(([cx, cy, rr], i) => <circle key={i} cx={cx} cy={cy} r={rr} fill="url(#nzBroc)" />)}
      </g>
      {FLOR.map(([cx, cy, rr], i) => Array.from({length: 7}, (_, j) => { const an = (j / 7) * 6.283 + i; return <circle key={`${i}-${j}`} cx={cx + Math.cos(an) * rr * 0.55} cy={cy + Math.sin(an) * rr * 0.55} r={rr * 0.16} fill="#2E6E2A" opacity={0.45} />; }))}
      <path d="M-14 120 L-10 40 M14 120 L10 40" stroke="#B9D88A" strokeWidth={6} strokeLinecap="round" />
      <Cara t={t + 1.7} x={0} y={-44} s={0.4} mx={mx} my={my} boca={boca} />
    </g>
  </g>
);

const Pepino: React.FC<Pz> = ({t, x, y, s = 1, r = 0, boca = 'feliz', mx = 0, my = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <g filter="url(#nzLiso)">
      <circle r={92} fill="#2F6A2A" />
      <circle r={84} fill="#86BA5E" />
      <circle r={72} fill="#DDF0B4" />
    </g>
    {Array.from({length: 8}, (_, i) => { const an = (i / 8) * 6.283; return <ellipse key={i} cx={Math.cos(an) * 36} cy={Math.sin(an) * 36} rx={6} ry={11} transform={`rotate(${(an * 180) / Math.PI + 90} ${Math.cos(an) * 36} ${Math.sin(an) * 36})`} fill="#F6FBE4" />; })}
    <Cara t={t + 2.1} x={0} y={-6} s={0.32} mx={mx} my={my} boca={boca} />
  </g>
);

// ─────────── personas (de hombros para arriba) ───────────
type PersT = 'nino' | 'adulto' | 'pedi';
const Persona: React.FC<{t: number; x: number; y: number; s?: number; r?: number; boca?: Boca; mx?: number; my?: number; giro?: number; tipo?: PersT; ropa?: string; ojeras?: number; sudor?: number}> = ({t, x, y, s = 1, r = 0, boca = 'feliz', mx = 0, my = 0, giro = 0, tipo = 'nino', ropa = '#3FA3C8', ojeras = 0, sudor = -1}) => {
  const adulto = tipo !== 'nino';
  const hw = adulto ? 150 : 172, hh = adulto ? 178 : 160;
  const pelo = tipo === 'pedi' ? '#2A1A14' : adulto ? '#6A3A22' : '#8A5A2A';
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
      <g filter="url(#nzPiel)">
        <path d="M-270 440 Q-262 226 0 212 Q262 226 270 440 Z" fill={tipo === 'pedi' ? '#F4F6F8' : ropa} />
        <rect x={-48} y={128} width={96} height={104} rx={30} fill="#E4A07A" />
      </g>
      {tipo === 'pedi' ? (
        <g>
          <path d="M-64 220 L0 340 L64 220" stroke="#C9D2DA" strokeWidth={10} fill="none" />
          <path d="M-96 236 Q-116 372 -20 390 Q46 390 56 336" stroke="#3A4A5A" strokeWidth={11} fill="none" strokeLinecap="round" />
          <circle cx={56} cy={326} r={20} fill="#9AA8B4" stroke="#3A4A5A" strokeWidth={6} />
        </g>
      ) : <path d="M-62 220 Q0 256 62 220" stroke="#fff" strokeWidth={10} fill="none" opacity={0.45} />}
      <g transform={`translate(${giro * 30} 0) rotate(${giro * 9})`}>
        {adulto && tipo !== 'pedi' ? <path d={`M${-hw - 16} -40 Q${-hw - 34} 150 ${-hw + 6} 176 L${hw - 6} 176 Q${hw + 34} 150 ${hw + 16} -40 Z`} fill={pelo} /> : null}
        {tipo === 'pedi' ? <circle cx={0} cy={-hh - 16} r={58} fill={pelo} /> : null}
        <circle cx={-hw + 4} cy={24} r={34} fill="#E4A07A" /><circle cx={hw - 4} cy={24} r={34} fill="#E4A07A" />
        <g filter="url(#nzPiel)"><ellipse rx={hw} ry={hh} fill="url(#nzPielH)" /></g>
        <path d={`M${-hw - 8} 10 C${-hw - 12} ${-hh - 70} ${hw + 12} ${-hh - 70} ${hw + 8} 10 C${hw - 26} -64 ${hw * 0.3} ${-hh * 0.72} ${-hw * 0.15} ${-hh * 0.6} C${-hw * 0.5} ${-hh * 0.66} ${-hw + 22} -60 ${-hw - 8} 10 Z`} fill={pelo} />
        <path d={`M${-hw * 0.6} ${-hh * 0.78} Q${-hw * 0.2} ${-hh - 10} ${hw * 0.3} ${-hh * 0.92}`} stroke="#fff" strokeWidth={8} fill="none" opacity={0.25} strokeLinecap="round" />
        {ojeras > 0 ? [-1, 1].map((l) => <path key={l} d={`M${l * 46 + giro * 40 - 28} 34 Q${l * 46 + giro * 40} 50 ${l * 46 + giro * 40 + 28} 34`} stroke="#7A5A8A" strokeWidth={8} fill="none" opacity={ojeras * 0.75} strokeLinecap="round" />) : null}
        <Cara t={t + (adulto ? 0.5 : 1.1)} x={giro * 40} y={0} s={0.6} mx={mx} my={my} boca={boca} />
        <Sudor x={hw - 30} y={-hh * 0.5} k={sudor} s={1.4} />
      </g>
    </g>
  );
};

// Bracito de niño que entra desde abajo (una sola mano)
const Brazo: React.FC<{x0: number; y0: number; x: number; y: number; s?: number}> = ({x0, y0, x, y, s = 1}) => (
  <g>
    <path d={`M${x0} ${y0} Q${(x0 + x) / 2 + 50} ${(y0 + y) / 2} ${x} ${y + 40 * s}`} stroke="#E8A882" strokeWidth={84 * s} fill="none" strokeLinecap="round" />
    <path d={`M${x0} ${y0 + 60} L${lerp(x0, x, 0.22)} ${lerp(y0, y, 0.22)}`} stroke="#3FA3C8" strokeWidth={104 * s} strokeLinecap="round" />
    <g transform={`translate(${x} ${y}) scale(${s})`} filter="url(#nzPiel)">
      <ellipse cx={0} cy={12} rx={58} ry={52} fill="#F0B28E" />
      {[-38, -13, 12, 37].map((fx, i) => <rect key={i} x={fx - 12} y={-64 + Math.abs(fx) * 0.45} width={24} height={66} rx={12} fill="#F0B28E" />)}
      <rect x={44} y={-4} width={24} height={54} rx={12} fill="#F0B28E" transform="rotate(-34 56 22)" />
    </g>
  </g>
);

// ─────────── lugares ───────────
const Mantel: React.FC<{t: number; luz?: number}> = ({t, luz = 0}) => (
  <g>
    <rect x={-900} y={-900} width={2900} height={3800} fill="url(#nzCuadros)" />
    <rect x={-900} y={-900} width={2900} height={3800} fill="#5A2A10" opacity={0.18} />
    <path d={`M${-300 + Math.sin(t * 0.4) * 20} -200 L500 -200 L1500 2200 L600 2200 Z`} fill="url(#nzRayo)" opacity={0.8 + luz * 0.6} />
    {Array.from({length: 10}, (_, i) => <circle key={i} cx={rnd(i, 81) * 1200 + Math.sin(t * 0.7 + i) * 24} cy={((rnd(i, 82) * 1800 - t * (16 + rnd(i, 83) * 14)) % 1800 + 1800) % 1800} r={4 + rnd(i, 84) * 5} fill="#FFF4D0" opacity={0.35} />)}
    {luz > 0 ? <rect x={-900} y={-900} width={2900} height={3800} fill="#FFD86A" opacity={luz * 0.18} /> : null}
  </g>
);

const Plato: React.FC<{t: number; x: number; y: number; r: number; id: string; isla?: number; anillo?: number}> = ({t, x, y, r, id, isla = 0.45, anillo = 0}) => {
  const ir = r * isla, sr = r * 0.86;
  return (
    <g transform={`translate(${x} ${y})`}>
      <ellipse cx={22} cy={40} rx={r * 1.04} ry={r * 1.02} fill="#3A1A0A" opacity={0.3} />
      <g filter="url(#nzLiso)"><circle r={r} fill="url(#nzPlato)" /></g>
      <circle r={sr + 9} fill="none" stroke="#D9D0BC" strokeWidth={6} />
      <clipPath id={`nzMarC${id}`}><circle r={sr} /></clipPath>
      <g clipPath={`url(#nzMarC${id})`}>
        <circle r={sr} fill="url(#nzMar)" />
        {[0, 1, 2, 3].map((k) => { const q = (t * 0.22 + k * 0.25) % 1; return <circle key={k} r={ir * 1.08 + q * (sr - ir)} fill="none" stroke="#E8FAFF" strokeWidth={6} opacity={0.4 * (1 - q)} />; })}
        {Array.from({length: 18}, (_, i) => { const a = rnd(i, 51) * 6.283, rr = ir * 1.25 + rnd(i, 52) * Math.max(10, sr - ir * 1.25 - 20); const px = Math.cos(a) * rr + Math.sin(t * 1.3 + i) * 7, py = Math.sin(a) * rr; return <path key={i} d={`M${(px - 18).toFixed(1)} ${py.toFixed(1)} q9 -10 18 0 t18 0`} stroke="#FFFFFF" strokeWidth={5} fill="none" opacity={0.55} strokeLinecap="round" />; })}
        <path d={`M${-sr} ${-sr * 0.2} L${-sr * 0.2} ${-sr} L${sr * 0.1} ${-sr} L${-sr} ${sr * 0.1} Z`} fill="#fff" opacity={0.1} />
      </g>
      <path d={blob(ir + 16, 11, 3, 0.16, t * 2)} fill="#F2FCFF" opacity={0.75} />
      <g filter="url(#vQueso)"><path d={blob(ir, 11, 3, 0.16)} fill="url(#nzIsla)" /></g>
      {Array.from({length: 6}, (_, i) => { const a = rnd(i, 55) * 6.283, rr = ir * (0.55 + rnd(i, 56) * 0.25); return <path key={i} d={`M${Math.cos(a) * rr - 10} ${Math.sin(a) * rr} l6 -18 l4 14 l6 -16 l4 20`} stroke="#7AAE48" strokeWidth={4} fill="none" strokeLinecap="round" />; })}
      {anillo > 0 ? <circle r={ir * 1.2} fill="none" stroke="#FFD84A" strokeWidth={18} strokeDasharray={`${anillo * ir * 7.6} 3000`} strokeLinecap="round" transform="rotate(-90)" /> : null}
    </g>
  );
};

const Islote: React.FC<{t: number; x: number; y: number; r: number; verde?: boolean; s?: number}> = ({t, x, y, r, verde = false, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d={blob(r + 12, 8, 9, 0.2, t * 2)} fill="#F2FCFF" opacity={0.7} />
    <path d={blob(r, 8, 9, 0.2)} fill={verde ? 'url(#nzVerde)' : 'url(#nzIsla)'} />
  </g>
);

const Cuchara: React.FC<{x: number; y: number; s?: number; r?: number}> = ({x, y, s = 1, r = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <g filter="url(#vDuro)">
      <rect x={-300} y={-22} width={340} height={44} rx={22} fill="url(#nzMadera)" />
      <ellipse cx={120} cy={0} rx={110} ry={84} fill="url(#nzMadera)" />
    </g>
    <ellipse cx={128} cy={4} rx={80} ry={58} fill="#9A5E30" opacity={0.45} />
    <path d="M-280 -8 L20 -8" stroke="#F4D2A4" strokeWidth={5} opacity={0.6} strokeLinecap="round" />
  </g>
);

const Barca: React.FC<{t: number; x: number; y: number; s?: number; r?: number; children?: React.ReactNode}> = ({t, x, y, s = 1, r = 0, children}) => (
  <g transform={`translate(${x} ${y + Math.sin(t * 4) * 6}) rotate(${r + Math.sin(t * 3) * 4}) scale(${s})`}>
    <line x1={10} y1={0} x2={10} y2={-150} stroke="#6A4A2A" strokeWidth={7} />
    <path d="M16 -146 L16 -30 L96 -30 Z" fill="#FFF8EA" stroke="#C9B48A" strokeWidth={4} strokeLinejoin="round" />
    {children}
    <g filter="url(#vDuro)"><path d="M-110 -10 L120 -10 L86 40 L-80 40 Z" fill="url(#nzMadera)" /></g>
    <path d="M-100 4 L110 4" stroke="#FF6A3A" strokeWidth={8} />
  </g>
);

const Reloj: React.FC<{t: number; x: number; y: number; r?: number; vel?: number}> = ({t, x, y, r = 110, vel = 1}) => (
  <g transform={`translate(${x} ${y})`}>
    <g filter="url(#nzLiso)"><circle r={r} fill="#FFF8EA" stroke="#B9562A" strokeWidth={14} /></g>
    {Array.from({length: 12}, (_, i) => { const a = (i / 12) * 6.283; return <line key={i} x1={Math.cos(a) * r * 0.78} y1={Math.sin(a) * r * 0.78} x2={Math.cos(a) * r * 0.9} y2={Math.sin(a) * r * 0.9} stroke="#4A2A1A" strokeWidth={i % 3 ? 4 : 8} />; })}
    <line x1={0} y1={0} x2={0} y2={-r * 0.5} stroke="#2A1710" strokeWidth={10} strokeLinecap="round" transform={`rotate(${t * 60 * vel})`} />
    <line x1={0} y1={0} x2={0} y2={-r * 0.75} stroke="#D9483A" strokeWidth={6} strokeLinecap="round" transform={`rotate(${t * 720 * vel})`} />
    <circle r={10} fill="#2A1710" />
  </g>
);

const Sello: React.FC<{x: number; y: number; k: number; texto: string; c?: string; r?: number; s?: number}> = ({x, y, k, texto, c = '#2E9A5A', r = -8, s = 1}) => {
  if (k <= 0) return null;
  const e = clamp(k), w = texto.length * 40 + 70;
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s * lerp(1.8, 1, easeOut(e))})`} opacity={clamp(e * 3)}>
      <rect x={-w / 2} y={-56} width={w} height={112} rx={22} fill="#FFF8EA" stroke={c} strokeWidth={12} />
      <rect x={-w / 2 + 14} y={-42} width={w - 28} height={84} rx={14} fill="none" stroke={c} strokeWidth={4} />
      <Txt x={0} y={22} s={64} c={c}>{texto}</Txt>
    </g>
  );
};

// ═══════════ ESCENAS ═══════════
const Velo: React.FC = () => <rect x={-20} y={-20} width={1120} height={560} fill="url(#nzVeloArr)" />;
const Pill: React.FC<{x: number; y: number; k: number; texto: string; c?: string; tinta?: string}> = ({x, y, k, texto, c = '#FFF8EA', tinta = '#2A1710'}) => {
  if (k <= 0) return null;
  const w = texto.length * 30 + 60;
  return <g transform={`translate(${x} ${y}) scale(${back(k)})`}><rect x={-w / 2} y={-38} width={w} height={76} rx={38} fill={c} stroke="#2A1710" strokeWidth={6} /><Txt x={0} y={16} s={46} c={tinta}>{texto}</Txt></g>;
};

// e0 · «¿Tu hijo solo come nuggets, pasta y quesadillas?»
const EscGancho: React.FC<E> = ({t, d, c}) => {
  const tN = c('nuggets'), tP = c('pasta'), tQ = c('quesadillas');
  const B = t >= tP - 0.04;
  const z = B ? lerp(1.5, 1.6, prog(t, tP, d)) : lerp(1.0, 1.1, ease(prog(t, 0, tP)));
  const fy = B ? 1050 : 1000;
  const salto = Math.sin(prog(t, tN - 0.05, tN + 0.42) * Math.PI) * 90;
  const sP = Math.sin(prog(t, tP - 0.02, tP + 0.36) * Math.PI) * 60, sQ = Math.sin(prog(t, tQ - 0.02, tQ + 0.36) * Math.PI) * 60;
  const ab = t * 0.9 + 2.4;
  return (
    <g>
      <LuzDefs /><NzDefs />
      <Cam z={z} fx={540} fy={fy}>
        <Mantel t={t} />
        <g transform="translate(120 540)">
          <circle cx={16} cy={22} r={112} fill="#3A1A0A" opacity={0.25} />
          <g filter="url(#nzLiso)"><circle r={104} fill="#DDEBF2" /></g>
          <circle r={82} fill="#FFFFFF" /><ellipse cx={-26} cy={-28} rx={28} ry={14} fill="#fff" />
        </g>
        <Cuchara x={940} y={1560} s={0.9} r={-55} />
        <Plato t={t} x={540} y={1000} r={470} id="g0" isla={0.5} />
        <Islote t={t} x={300} y={760} r={70} verde />
        <Brocoli t={t} x={300} y={720} s={0.38} mx={0.6} my={0.5} boca="o" />
        <Islote t={t} x={800} y={760} r={64} />
        <Mandarina t={t} x={800} y={735} s={0.42} mx={-0.6} my={0.5} boca="o" />
        <Islote t={t} x={770} y={1300} r={62} verde />
        <Pepino t={t} x={770} y={1288} s={0.48} mx={-0.6} my={-0.5} />
        <Barca t={t} x={540 + Math.cos(ab) * 345} y={1000 + Math.sin(ab) * 335} s={0.32} />
        <Bandera t={t} x={660} y={880} s={0.9} />
        <Sombra x={540} y={1075} rx={130} />
        <Pasta t={t} x={392} y={1092 - sP} s={0.62} mx={0.6} my={-0.4} sq={golpe(t, tP + 0.36, 0.25)} boca={t > tP ? 'risa' : 'feliz'} />
        <Quesadilla t={t} x={695} y={1095 - sQ} s={0.62} mx={-0.6} my={-0.4} hilo={ease(prog(t, tQ, tQ + 0.4))} boca={t > tQ ? 'risa' : 'feliz'} sq={golpe(t, tQ + 0.36, 0.25)} />
        <Nugget t={t} x={540} y={962 - salto} s={1.0} ola={t < tN - 0.05 ? 1 : 0} brazos={salto > 10 ? 1 : 0} boca={t > tN ? 'risa' : 'feliz'} sq={golpe(t, tN + 0.42, 0.3)} my={0.2} />
        <Estallido x={540} y={900} k={prog(t, tN + 0.1, tN + 0.55)} r={150} />
        <Estallido x={392} y={1040} k={prog(t, tP + 0.05, tP + 0.45)} r={90} c="#FFF2A8" />
        <Estallido x={695} y={1040} k={prog(t, tQ + 0.05, tQ + 0.45)} r={90} c="#FFD43A" />
      </Cam>
      <Velo /><Vin />
    </g>
  );
};

// e1 · «No es capricho, y al final verás cómo ayudarle.»  (la isla vista de lado, con su parte bajo el agua)
const EscCapricho: React.FC<E> = ({t, d, c}) => {
  const tNo = c('No'), tCap = c('capricho'), tF = c('final'), tAy = c('ayudarle');
  const cae = easeIn(prog(t, tNo - 0.12, tNo + 0.16));
  const choque = golpe(t, tNo + 0.16, 0.35);
  const B = t >= tF - 0.05;
  const fx = B ? lerp(560, 820, ease(prog(t, tF - 0.05, tF + 0.45))) : 540;
  const z = B ? 1.0 : lerp(1.12, 1.04, prog(t, 0, tF));
  const alivio = t > tCap + 0.25;
  const remo = ease(prog(t, tAy - 0.15, d));
  const S = 1030;
  const faro = 0.35 + 0.65 * ease(prog(t, tF - 0.1, tF + 0.3));
  return (
    <g>
      <LuzDefs /><NzDefs />
      <Cam z={z} fx={fx} fy={1000} rot={choque * 1.2}>
        <rect x={-600} y={-600} width={2600} height={S + 600} fill="url(#nzCielo)" />
        {[0, 1, 2, 3].map((i) => <ellipse key={i} cx={((i * 420 + t * 18) % 1800) - 300} cy={560 + i * 70} rx={170 + i * 30} ry={34} fill="#FFE6D0" opacity={0.22} />)}
        <circle cx={1190} cy={S - 20} r={360} fill="url(#nzLuzAmb)" opacity={faro} />
        <path d={`M-600 ${S} L-200 ${S - 60} L80 ${S - 20} L300 ${S} Z M900 ${S} L1500 ${S - 70} L1900 ${S} Z`} fill="#6A4A7A" opacity={0.5} />
        <g transform={`translate(1210 ${S - 6})`}>
          <path d="M-26 0 L-16 -170 L16 -170 L26 0 Z" fill="#FFF8EA" />
          {[0, 1, 2].map((i) => <path key={i} d={`M${-24 + i * 3} ${-20 - i * 56} L${-21 + i * 3} ${-48 - i * 56} L${21 - i * 3} ${-48 - i * 56} L${24 - i * 3} ${-20 - i * 56} Z`} fill="#E0483A" />)}
          <rect x={-22} y={-200} width={44} height={30} rx={6} fill="#FFE9A0" />
          <path d="M-26 -200 L0 -228 L26 -200 Z" fill="#B0402A" />
          <g transform={`translate(0 -186) rotate(${Math.sin(t * 2.2) * 30})`} opacity={faro * 0.8}><path d="M0 0 L-380 -60 L-380 60 Z" fill="#FFF1B0" opacity={0.35} /></g>
        </g>
        <rect x={-600} y={S} width={2600} height={1400} fill="url(#nzAgua)" />
        {Array.from({length: 7}, (_, i) => <path key={i} d={`M${1100 - i * 20} ${S + 24 + i * 22} h${120 - i * 12}`} stroke="#FFE6A0" strokeWidth={8} opacity={0.5 * faro} strokeLinecap="round" />)}
        <path d={Array.from({length: 40}, (_, i) => `${i ? 'L' : 'M'}${-600 + i * 70} ${S + Math.sin(i * 0.9 + t * 3) * 7}`).join(' ')} stroke="#DFF6FF" strokeWidth={8} fill="none" opacity={0.8} />
        {/* la isla por dentro: capas de tierra bajo el agua */}
        <path d={`M230 ${S} C200 1200 160 1500 120 1960 L960 1960 C920 1500 880 1200 850 ${S} Z`} fill="#D9A866" />
        <path d={`M268 ${S + 70} C240 1260 210 1520 180 1960 L900 1960 C870 1520 840 1260 812 ${S + 70} Z`} fill="#B98048" />
        <path d={`M310 ${S + 190} C290 1340 260 1560 240 1960 L840 1960 C820 1560 790 1340 770 ${S + 190} Z`} fill="#8E5A32" />
        {[0, 1, 2, 3].map((i) => <path key={`es${i}`} d={`M${200 + i * 10} ${1180 + i * 150} q100 -30 200 0 t200 0 t200 0 t160 0`} stroke={i % 2 ? '#E9BE7A' : '#6A4024'} strokeWidth={10} fill="none" opacity={0.5} />)}
        {[330, 420, 540, 650, 750].map((x, i) => <path key={`ra${i}`} d={`M${x} ${S + 40} q${20 - i * 10} 80 ${-10 + i * 5} 160 q-20 60 ${10 + i * 4} ${120 + i * 20}`} stroke="#F2DDB0" strokeWidth={8} fill="none" strokeLinecap="round" opacity={0.75} />)}
        <g transform="translate(470 1640) rotate(-20)"><path d="M0 0 m-50 0 a50 50 0 1 1 100 0 a38 38 0 1 1 -76 0 a26 26 0 1 1 52 0 a14 14 0 1 1 -28 0" stroke="#F6E6C8" strokeWidth={10} fill="none" /></g>
        <g transform="translate(640 1420) rotate(15)"><path d="M-60 0 Q0 -50 60 0 Q0 30 -60 0 Z" fill="#F0D8A8" opacity={0.85} />{[-30, -10, 10, 30].map((x) => <line key={x} x1={x} y1={-20} x2={x * 0.6} y2={10} stroke="#B98048" strokeWidth={4} />)}</g>
        <g transform={`translate(930 1560) rotate(${Math.sin(t * 1.5) * 8})`}><path d={ESTRELLA} transform="scale(1.6)" fill="#FF7A5A" /></g>
        <g transform={`translate(150 1700) rotate(${-Math.sin(t * 1.5) * 8})`}><path d={ESTRELLA} transform="scale(1.3)" fill="#FFB04A" /></g>
        {Array.from({length: 14}, (_, i) => <ellipse key={i} cx={300 + rnd(i, 91) * 480} cy={S + 60 + rnd(i, 92) * 480} rx={10 + rnd(i, 93) * 16} ry={7 + rnd(i, 94) * 9} fill="#5A3A20" opacity={0.45} />)}
        {[60, 1010].map((x0, i) => <path key={i} d={`M${x0} 1960 Q${x0 + 40 + Math.sin(t * 2 + i) * 30} 1700 ${x0 + Math.sin(t * 2.4 + i) * 40} 1420`} stroke="#3E9A5A" strokeWidth={22} fill="none" strokeLinecap="round" opacity={0.85} />)}
        {Array.from({length: 3}, (_, i) => { const fxx = ((t * 110 + i * 520) % 1500) - 250, fyy = 1250 + i * 110 + Math.sin(t * 3 + i) * 12; return <g key={i} transform={`translate(${i === 1 ? 1080 - fxx : fxx} ${fyy}) scale(${i === 1 ? -1 : 1} 1)`}><ellipse rx={44} ry={24} fill={i === 1 ? '#FFD24A' : '#FF8A4A'} /><path d="M-40 0 L-72 -22 L-72 22 Z" fill={i === 1 ? '#FFD24A' : '#FF8A4A'} /><circle cx={22} cy={-6} r={6} fill="#1C100B" /></g>; })}
        {Array.from({length: 10}, (_, i) => { const q = (t * 0.5 + rnd(i, 95)) % 1; return <circle key={i} cx={150 + rnd(i, 96) * 800 + Math.sin(t * 3 + i) * 10} cy={1800 - q * 760} r={6 + rnd(i, 97) * 8} fill="none" stroke="#DFF6FF" strokeWidth={3} opacity={0.6 * (1 - q)} />; })}
        <g filter="url(#vQueso)"><path d={`M210 ${S + 12} Q300 836 540 826 Q780 836 870 ${S + 12} Z`} fill="url(#nzIsla)" /></g>
        <path d={`M210 ${S + 12} Q300 836 540 826 Q780 836 870 ${S + 12}`} stroke="#9CCB5E" strokeWidth={14} fill="none" opacity={0.7} />
        {/* cartel que cae */}
        <g transform={`translate(824 940) scale(${back(cae)}) rotate(${choque * 4}) translate(-44 -940)`} opacity={cae > 0 ? 1 : 0}>
          <rect x={30} y={660} width={28} height={280} rx={8} fill="#8A5A30" />
          <g filter="url(#vDuro)"><rect x={-250} y={530} width={500} height={140} rx={18} fill="url(#nzMadera)" /></g>
          <Txt x={0} y={622} s={60} c="#3A1A0A">NO ES CAPRICHO</Txt>
        </g>
        <Estallido x={820} y={940} k={prog(t, tNo + 0.16, tNo + 0.55)} r={120} c="#FFF1B0" />
        <Pasta t={t} x={385} y={830} s={0.45} mx={0.8} my={-0.6} boca={alivio ? 'feliz' : 'o'} sq={choque * 0.6} />
        <Quesadilla t={t} x={690} y={832} s={0.45} mx={0.6} my={-0.6} boca={alivio ? 'feliz' : 'o'} sq={choque * 0.6} />
        <Nugget t={t} x={540} y={742} s={0.72} mx={B ? 1 : 0.6} my={B ? 0 : -0.5} boca={alivio ? 'feliz' : 'o'} brazos={alivio && !B ? 0.55 : 0} sq={choque} />
        <Sudor x={600} y={650} k={prog(t, tCap + 0.25, tCap + 0.85)} s={1.2} />
        <Cuchara x={lerp(930, 1110, remo)} y={S + 4} s={0.42} />
        <Rot x={980} y={780} ax={1190} ay={900} k={prog(t, tF, tF + 0.3)}>al final</Rot>
      </Cam>
      <Velo /><Vin />
    </g>
  );
};

// e2 · «El nugget sabe igual hoy y dentro de un año.»
const EscIgual: React.FC<E> = ({t, d, c}) => {
  const tIg = c('igual'), tHoy = c('hoy'), tDe = c('dentro'), tAn = c('año');
  const B = t >= tHoy - 0.04;
  const z = B ? lerp(1.22, 1.28, prog(t, tHoy, d)) : lerp(1.6, 1.75, prog(t, 0, tHoy));
  const fy = B ? 1190 : 1170;
  const bal = Math.sin(t * 3) * 4;
  const vel = t > tAn ? 7 : 1.5;
  const MESA = 1240;
  const crunch = prog(t, tIg, tIg + 0.5);
  const xs = [220, 540, 860], ss = [0.66, 0.95, 0.66];
  const tags: [string, number][] = [['HOY', tHoy], ['MAÑANA', tDe], ['EN 1 AÑO', tAn]];
  return (
    <g>
      <LuzDefs /><NzDefs />
      <Cam z={z} fx={540} fy={fy}>
        <rect x={-600} y={-600} width={2400} height={MESA + 600} fill="url(#nzTeal)" />
        <rect x={-600} y={820} width={2400} height={MESA - 820} fill="url(#nzAzulejo)" />
        <g transform="translate(160 640)">
          <rect x={-150} y={-200} width={300} height={380} rx={20} fill="#FFE9B8" opacity={0.85} />
          <rect x={-150} y={-200} width={300} height={380} rx={20} fill="none" stroke="#F6EBD6" strokeWidth={18} />
          <path d="M0 -200 L0 180 M-150 -10 L150 -10" stroke="#F6EBD6" strokeWidth={12} />
        </g>
        <path d="M10 450 L310 450 L1100 1300 L600 1300 Z" fill="url(#nzRayo)" />
        <Reloj t={t} x={600} y={630} r={120} vel={vel} />
        {Array.from({length: 7}, (_, i) => { const px = ((rnd(i, 71) * 1500 + t * vel * 70) % 1500) - 250, py = 520 + rnd(i, 72) * 420 + Math.sin(t * 2 + i) * 20; return <g key={i} transform={`translate(${px} ${py}) rotate(${t * 90 * (i % 2 ? 1 : -1) + i * 40})`} opacity={0.75}><rect x={-44} y={-54} width={88} height={108} rx={8} fill="#FFF8EA" /><rect x={-44} y={-54} width={88} height={26} rx={8} fill="#D9483A" /><path d="M-26 -6 h52 M-26 14 h52 M-26 34 h34" stroke="#B0A890" strokeWidth={6} /></g>; })}
        <rect x={-600} y={MESA} width={2400} height={900} fill="url(#nzMesaV)" />
        <rect x={-600} y={MESA} width={2400} height={900} fill="#fff" filter="url(#madera)" opacity={0.5} />
        <rect x={-600} y={MESA + 60} width={2400} height={170} fill="url(#nzCuadros)" opacity={0.92} />
        <rect x={-600} y={MESA - 6} width={2400} height={14} fill="#FFE2B0" opacity={0.5} />
        <g filter="url(#nzLiso)">{xs.map((x, i) => <ellipse key={i} cx={x} cy={MESA + 92} rx={i === 1 ? 210 : 165} ry={i === 1 ? 54 : 44} fill="url(#nzPlato)" />)}</g>
        {xs.map((x, i) => <Nugget key={i} t={t} x={x} y={MESA + 80 - 110 * ss[i]} s={ss[i]} r={bal} boca={t > tIg ? 'risa' : 'feliz'} sq={golpe(t, tIg, 0.3) * 0.8} my={-0.1} />)}
        {xs.map((x, i) => (crunch > 0 && crunch < 1 ? <g key={`m${i}`}>{Array.from({length: 8}, (_, j) => { const an = -0.3 - (j / 7) * 2.5; return <circle key={j} cx={x + Math.cos(an) * (40 + crunch * 160) * ss[i]} cy={MESA - 60 + Math.sin(an) * (40 + crunch * 160) * ss[i] + crunch * crunch * 120} r={7} fill="#C97A2A" opacity={1 - crunch} />; })}</g> : null))}
        {[380, 700].map((x, i) => <g key={`eq${i}`} transform={`translate(${x} ${MESA - 40}) scale(${back(prog(t, tIg - 0.05, tIg + 0.2))})`}><rect x={-34} y={-24} width={68} height={16} rx={8} fill="#FFF8EA" stroke="#2A1710" strokeWidth={4} /><rect x={-34} y={8} width={68} height={16} rx={8} fill="#FFF8EA" stroke="#2A1710" strokeWidth={4} /></g>)}
        <g transform="translate(150 1590)"><ellipse cx={10} cy={20} rx={120} ry={40} fill="#3A1A0A" opacity={0.3} /><g filter="url(#nzLiso)"><ellipse rx={110} ry={44} fill="#F6EBD6" /></g><ellipse cy={-4} rx={84} ry={30} fill="#D9302A" /><ellipse cx={-24} cy={-14} rx={24} ry={8} fill="#FF8A7A" /></g>
        <g transform="translate(900 1600) rotate(-30)" filter="url(#vDuro)"><rect x={-180} y={-14} width={260} height={28} rx={14} fill="#C9D2DA" /><path d="M80 -30 L150 -30 L150 30 L80 30 Z M90 -30 v60 M110 -30 v60 M130 -30 v60" fill="#C9D2DA" stroke="#9AA8B4" strokeWidth={4} /></g>
        {Array.from({length: 10}, (_, i) => <circle key={`cr${i}`} cx={300 + rnd(i, 77) * 500} cy={1560 + rnd(i, 78) * 80} r={5 + rnd(i, 79) * 5} fill="#C97A2A" opacity={0.7} />)}
        {tags.map(([tx, tt], i) => <Pill key={i} x={[230, 540, 830][i]} y={MESA + 260} k={prog(t, tt - 0.05, tt + 0.2)} texto={tx} c={i === 1 ? '#FFD84A' : '#FFF8EA'} />)}
      </Cam>
      <Velo /><Vin />
    </g>
  );
};

// e3 · «Una mandarina es una apuesta: dulce, ácida o seca. ¿Por qué?»
const EscMandarina: React.FC<E> = ({t, d, c}) => {
  const tAp = c('apuesta'), tDu = c('dulce'), tAc = c('ácida'), tSe = c('seca'), tPor = c('Por');
  const fase = t < tDu - 0.04 ? 0 : t < tPor - 0.04 ? 1 : 2;
  const z = fase === 0 ? lerp(1.1, 1.16, prog(t, 0, tDu)) : fase === 1 ? lerp(1.1, 1.14, prog(t, tDu, tPor)) : lerp(1.22, 1.28, prog(t, tPor, d));
  const fy = fase === 0 ? 1100 : fase === 1 ? 1130 : 1150;
  const fx = fase === 1 ? lerp(520, 560, prog(t, tDu, tPor)) : 540;
  const MESA = 1250;
  const caeD = easeIn(prog(t, tAp - 0.1, tAp + 0.2));
  const kA = [tDu, tAc, tSe].map((tt) => ease(prog(t, tt - 0.05, tt + 0.25)));
  const tiembla = t > tAc && t < tAc + 0.5 ? Math.sin(t * 50) * 6 : 0;
  const preg = fase === 0 ? back(prog(t, tAp, tAp + 0.3)) : fase === 2 ? back(prog(t, tPor, tPor + 0.3)) : 0;
  return (
    <g>
      <LuzDefs /><NzDefs />
      <Cam z={z} fx={fx} fy={fy}>
        <rect x={-600} y={-600} width={2400} height={MESA + 600} fill="url(#nzTeal)" />
        <g filter="url(#b22)" opacity={0.7}>
          <rect x={620} y={500} width={420} height={500} rx={30} fill="#FFE9B8" />
          {[0, 1, 2, 3].map((i) => <rect key={i} x={40 + i * 130} y={700 - (i % 2) * 30} width={90} height={150 + (i % 2) * 30} rx={20} fill={['#E9874A', '#9CCB5E', '#F6EBD6', '#D9483A'][i]} />)}
          <rect x={-100} y={860} width={640} height={22} fill="#7A4522" />
        </g>
        <path d="M640 450 L1040 450 L700 1300 L200 1300 Z" fill="url(#nzRayo)" />
        {Array.from({length: 6}, (_, i) => <circle key={i} cx={700 + rnd(i, 31) * 360 + Math.sin(t + i) * 20} cy={560 + ((rnd(i, 32) * 600 - t * 20) % 600 + 600) % 600} r={4 + rnd(i, 33) * 4} fill="#FFF4D0" opacity={0.5} />)}
        <rect x={-600} y={MESA} width={2400} height={900} fill="url(#nzMesaV)" />
        <rect x={-600} y={MESA} width={2400} height={900} fill="#fff" filter="url(#madera)" opacity={0.5} />
        {fase === 0 ? (
          <g>
            <Sombra x={540} y={MESA + 10} rx={240} />
            <Mandarina t={t} x={540} y={1050} s={1.9} mx={Math.sin(t * 2.4) * 0.9} my={0.1} boca={t > tAp ? 'o' : 'feliz'} sq={golpe(t, tAp + 0.2, 0.3) * 0.5} />
            <g transform={`translate(0 ${lerp(-250, 0, caeD)})`} opacity={caeD > 0 ? 1 : 0}>
              {[0, 1].map((i) => <g key={i} transform={`translate(${250 + i * 120} ${MESA + 90 - i * 10}) rotate(${(1 - caeD) * 200 + i * 20 + 10})`} filter="url(#nzLiso)"><rect x={-50} y={-50} width={100} height={100} rx={18} fill="#FFFFFF" /><circle r={11} fill="#D9483A" /><circle cx={-26} cy={-26} r={10} fill="#2A1710" /><circle cx={26} cy={26} r={10} fill="#2A1710" /></g>)}
              {[0, 1, 2, 3, 4].map((i) => <g key={`f${i}`} transform={`translate(${820} ${MESA + 110 - i * 22})`}><ellipse rx={70} ry={24} fill={i % 2 ? '#2E6AB0' : '#D9483A'} stroke="#fff" strokeWidth={5} strokeDasharray="14 10" /></g>)}
            </g>
          </g>
        ) : (
          <g>
            <g filter="url(#vDuro)"><path d={`M60 ${MESA - 30} L1020 ${MESA - 30} L980 ${MESA + 40} L100 ${MESA + 40} Z`} fill="url(#nzMadera)" /></g>
            {[230, 540, 850].map((x, i) => <Sombra key={`s${i}`} x={x} y={MESA - 28} rx={120} />)}
            {[230, 540, 850].map((x, i) => (
              <Mandarina key={i} t={t} x={x + (i === 1 ? tiembla : 0)} y={MESA - 130} s={0.95} abre={kA[i]} tipo={i as 0 | 1 | 2}
                boca={kA[i] > 0.3 ? (['risa', 'o', 'triste'] as Boca[])[i] : 'feliz'} mx={fase === 2 ? 0 : (i - 1) * -0.5} my={fase === 2 ? 1 : 0} sq={golpe(t, [tDu, tAc, tSe][i] + 0.2, 0.3) * 0.6} />
            ))}
            <Corazon x={230} y={lerp(1000, 820, ease(prog(t, tDu + 0.15, tDu + 0.9)))} s={0.9} k={prog(t, tDu + 0.1, tDu + 0.35)} />
            <Estallido x={540} y={1020} k={prog(t, tAc + 0.1, tAc + 0.6)} r={140} c="#FFE04A" />
            {Array.from({length: 6}, (_, i) => { const q = prog(t, tSe + 0.1 + i * 0.04, tSe + 0.9 + i * 0.04); return q > 0 && q < 1 ? <circle key={i} cx={850 + Math.cos(i * 1.1) * (30 + q * 120)} cy={1010 - q * 140 + Math.sin(i * 2) * 30} r={20 + q * 30} fill="#D8C8B0" opacity={0.7 * (1 - q)} /> : null; })}
            {(['DULCE', 'ÁCIDA', 'SECA'] as string[]).map((tx, i) => <Pill key={tx} x={[230, 540, 850][i]} y={MESA + 150} k={prog(t, [tDu, tAc, tSe][i], [tDu, tAc, tSe][i] + 0.2)} texto={tx} c={['#FFB060', '#FFE04A', '#E6D6BC'][i]} />)}
            {fase === 2 ? <Brazo x0={620} y0={2100} x={540 + Math.sin(t * 5) * 70} y={1520 + Math.sin(t * 7) * 10} s={0.9} /> : null}
          </g>
        )}
        <path d="M-60 1560 C40 1500 160 1520 240 1600 C140 1640 20 1640 -60 1560 Z" fill="url(#nzBroc)" opacity={0.9} />
        <Mandarina t={t + 0.4} x={70} y={1640} s={1.25} r={14} mx={0.6} my={-0.8} boca={fase === 1 && t > tAc ? 'risa' : 'o'} />
        <Mandarina t={t + 1.1} x={1010} y={1660} s={1.15} r={-12} mx={-0.6} my={-0.8} boca={fase === 1 && t > tSe ? 'risa' : 'o'} />
        {preg > 0 ? <g transform={`translate(${fase === 0 ? 830 : 540} ${fase === 0 ? 820 : 880}) scale(${preg}) rotate(${Math.sin(t * 4) * 6})`}><Txt x={0} y={70} s={220} c="#FFD84A">?</Txt></g> : null}
      </Cam>
      <Velo /><Vin />
    </g>
  );
};

// e4 · «Hacia los dos años, el cerebro desconfía de lo nuevo. ¿Hasta cuándo?»
const VENTANA = `M${540 - 353} 1180 A360 360 0 1 1 ${540 + 353} 1180 Z`;
const EscCerebro: React.FC<E> = ({t, d, c}) => {
  const tDos = c('dos'), tCer = c('cerebro'), tDes = c('desconfía'), tNu = c('nuevo'), tHa = c('Hasta');
  const B = t >= tCer - 0.04;
  const llega = easeOut(prog(t, tCer, tDes + 0.1));
  const rojo = t > tDes;
  const ban = back(prog(t, tNu - 0.1, tNu + 0.2));
  const zB = t < tHa ? lerp(1.12, 1.04, prog(t, tCer, tHa)) : lerp(1.04, 0.94, ease(prog(t, tHa - 0.05, tHa + 0.4)));
  const arena = prog(t, tHa, d);
  return (
    <g>
      <LuzDefs /><NzDefs />
      {!B ? (
        <Cam z={lerp(1.04, 1.12, prog(t, 0, tCer))} fx={540} fy={1040}>
          <rect x={-600} y={-600} width={2400} height={3200} fill="url(#nzLila)" />
          {[0, 1].map((k) => <path key={k} d={`M-100 ${520 + k * 90} Q540 ${640 + k * 90} 1180 ${520 + k * 90}`} stroke="#F6EBD6" strokeWidth={4} fill="none" opacity={0.7} />)}
          {Array.from({length: 18}, (_, i) => { const k = i % 2, u = (i >> 1) / 8, x = -100 + u * 1280, y = 520 + k * 90 + Math.sin(u * Math.PI) * 120 * (1 - 0.0) - 0; return <path key={i} d={`M${x - 34} ${y} L${x + 34} ${y} L${x} ${y + 70 + Math.sin(t * 3 + i) * 5} Z`} fill={['#FF6A3A', '#FFD84A', '#5ACB8A', '#4AA8E0'][i % 4]} />; })}
          {[[150, 760, '#FF6A8A'], [930, 700, '#FFD84A'], [880, 880, '#5ACBE0']].map(([x, y, col], i) => <g key={`g${i}`} transform={`translate(${x as number} ${(y as number) + Math.sin(t * 2 + i) * 14})`}><path d="M0 70 Q8 160 -6 260" stroke="#F6EBD6" strokeWidth={3} fill="none" /><g filter="url(#nzLiso)"><ellipse rx={62} ry={74} fill={col as string} /></g></g>)}
          <rect x={-600} y={1380} width={2400} height={900} fill="url(#nzMesaV)" />
          <Persona t={t} x={360} y={1060} s={1.15} boca="risa" mx={0.8} my={0.3} ropa="#3FA3C8" />
          <g transform={`translate(790 1330) scale(${back(prog(t, tDos - 0.12, tDos + 0.15))})`}>
            <g filter="url(#nzLiso)"><ellipse cx={0} cy={60} rx={230} ry={50} fill="url(#nzPlato)" /><rect x={-170} y={-120} width={340} height={180} rx={30} fill="#FF9AB0" /></g>
            <path d="M-170 -90 Q-140 -50 -110 -90 Q-80 -50 -50 -90 Q-20 -50 10 -90 Q40 -50 70 -90 Q100 -50 130 -90 Q150 -60 170 -90 L170 -120 L-170 -120 Z" fill="#FFF8EA" />
            {[-50, 50].map((x, i) => <g key={i} transform={`translate(${x} -120)`}><rect x={-12} y={-110} width={24} height={110} rx={8} fill={i ? '#5ACBE0' : '#FFD84A'} /><ellipse cx={0} cy={-132} rx={16 + Math.sin(t * 20 + i) * 3} ry={28} fill="#FFB020" /><ellipse cx={0} cy={-126} rx={8} ry={15} fill="#FFF1B0" /></g>)}
          </g>
          <Rot x={820} y={880} ax={790} ay={1060} k={prog(t, tDos, tDos + 0.25)}>2 años</Rot>
        </Cam>
      ) : (
        <Cam z={zB} fx={540} fy={1100}>
          <rect x={-600} y={-600} width={2400} height={3200} fill="url(#nzLila)" />
          {Array.from({length: 12}, (_, i) => <circle key={i} cx={rnd(i, 41) * 1080} cy={500 + rnd(i, 42) * 1300} r={3 + rnd(i, 43) * 5} fill="#FFF4D0" opacity={0.3 + 0.3 * rnd(i, 44)} />)}
          <g filter="url(#nzPiel)"><path d="M120 1960 Q140 1600 540 1580 Q940 1600 960 1960 Z" fill="#3FA3C8" /></g>
          <circle cx={140} cy={1280} r={60} fill="#E4A07A" /><circle cx={940} cy={1280} r={60} fill="#E4A07A" />
          <g filter="url(#nzPiel)"><circle cx={540} cy={1250} r={400} fill="url(#nzPielH)" /></g>
          <path d={VENTANA} fill="url(#nzCerebro)" />
          {Array.from({length: 7}, (_, i) => <path key={i} d={`M${260 + i * 80} ${1150 - (i % 2) * 40} q30 -60 0 -110 q-30 -50 10 -100`} stroke="#C8607A" strokeWidth={9} fill="none" opacity={0.45} strokeLinecap="round" />)}
          <path d={VENTANA} fill="none" stroke="#F6E2CC" strokeWidth={24} />
          <path d={`M${540 - 380} 1120 Q${540 - 420} 900 ${540 - 300} 960 M${540 + 380} 1120 Q${540 + 420} 900 ${540 + 300} 960`} stroke="#8A5A2A" strokeWidth={40} fill="none" strokeLinecap="round" />
          {/* el faro del vigía */}
          <g filter="url(#nzLiso)"><path d="M370 1170 L392 930 L468 930 L490 1170 Z" fill="#FFF8EA" /></g>
          {[0, 1].map((i) => <path key={i} d={`M${374 + i * 9} ${1130 - i * 100} L${380 + i * 9} ${1080 - i * 100} L${480 - i * 9} ${1080 - i * 100} L${486 - i * 9} ${1130 - i * 100} Z`} fill="#E0483A" />)}
          <rect x={380} y={910} width={100} height={22} rx={6} fill="#6A4A2A" />
          {(() => { const col = rojo ? '#FF5A3A' : '#FFC24A'; const tx = lerp(1100, 900, llega); return <path d={`M470 860 L${tx} ${770} L${tx} ${1100} Z`} fill={col} opacity={0.3 * llega} />; })()}
          <circle cx={470} cy={860} r={70} fill={rojo ? 'url(#nzLuzRoja)' : 'url(#nzLuzAmb)'} />
          <g transform={`translate(430 ${850 + Math.sin(t * 4) * 4})`}>
            <g filter="url(#vBola)"><circle r={62} fill="#FFC24A" /></g>
            <path d="M-60 -30 Q0 -96 60 -30 Z" fill="#2E5AA0" /><rect x={-70} y={-36} width={140} height={14} rx={7} fill="#2E5AA0" />
            <Cara t={t} x={0} y={-2} s={0.32} mx={1} my={0} boca={rojo ? 'o' : 'feliz'} />
          </g>
          {ban > 0 ? <g transform={`translate(300 960) rotate(${-10 + Math.sin(t * 8) * 4}) scale(${ban})`}><line x1={0} y1={0} x2={0} y2={-220} stroke="#6A4A2A" strokeWidth={8} /><path d="M4 -216 L250 -200 L250 -116 L4 -128 Z" fill="#E0302A" stroke="#7A1010" strokeWidth={5} /><Txt x={127} y={-144} s={44} c="#FFF8EA">CUIDADO</Txt></g> : null}
          <Mandarina t={t} x={lerp(1200, 860, llega)} y={830} s={0.5} mx={-1} my={0} boca={rojo ? 'o' : 'feliz'} r={rojo ? Math.sin(t * 30) * 4 : 0} />
          <Brocoli t={t} x={lerp(1260, 900, llega)} y={1010} s={0.5} mx={-1} my={0} boca={rojo ? 'o' : 'feliz'} r={rojo ? Math.sin(t * 30 + 1) * 4 : 0} />
          <Cara t={t} x={540} y={1330} s={0.85} mx={0.7} my={0} boca={rojo ? 'o' : 'feliz'} />
          <Rot x={780} y={690} ax={600} ay={980} k={prog(t, tCer, tCer + 0.3)}>cerebro</Rot>
          {t > tHa - 0.1 ? (
            <g transform={`translate(170 760) scale(${back(prog(t, tHa - 0.1, tHa + 0.2))}) rotate(${(1 - ease(prog(t, tHa - 0.1, tHa + 0.3))) * 180})`}>
              <rect x={-80} y={-130} width={160} height={20} rx={8} fill="#8A5A30" /><rect x={-80} y={110} width={160} height={20} rx={8} fill="#8A5A30" />
              <path d="M-60 -110 Q-60 -20 -8 0 Q-60 20 -60 110 L60 110 Q60 20 8 0 Q60 -20 60 -110 Z" fill="#E8F6FF" opacity={0.85} stroke="#9AB8C8" strokeWidth={5} />
              <path d={`M${-48 + arena * 30} ${-100 + arena * 80} Q0 ${-30 + arena * 20} ${48 - arena * 30} ${-100 + arena * 80} L6 -4 L-6 -4 Z`} fill="#F2C05A" />
              <path d={`M-52 106 Q0 ${106 - 30 - arena * 50} 52 106 Z`} fill="#F2C05A" />
              <line x1={0} y1={0} x2={0} y2={100} stroke="#F2C05A" strokeWidth={5} />
            </g>
          ) : null}
        </Cam>
      )}
      <Velo /><Vin />
    </g>
  );
};

// e5 · «Aceptar un alimento nuevo puede necesitar ocho intentos o más.»
const EscOcho: React.FC<E> = ({t, d, c}) => {
  const tNu = c('nuevo'), tPu = c('puede'), tNe = c('necesitar'), tO = c('ocho'), tMas = c('más');
  const B = t >= tPu - 0.04;
  const tk = (k: number) => tNe + k * 0.16;
  const sellos = Array.from({length: 8}, (_, k) => prog(t, tk(k), tk(k) + 0.15));
  const listo = t > tk(7) + 0.1;
  const extra = easeOut(prog(t, tMas - 0.1, tMas + 0.3));
  return (
    <g>
      <LuzDefs /><NzDefs />
      {!B ? (
        <Cam z={lerp(1.1, 1.18, prog(t, 0, tPu))} fx={540} fy={1080}>
          <rect x={-600} y={-600} width={2400} height={3200} fill="url(#nzTerra)" />
          <rect x={-600} y={760} width={2400} height={600} fill="url(#nzAzulejo)" />
          <path d="M700 400 L1100 400 L800 1400 L300 1400 Z" fill="url(#nzRayo)" />
          <rect x={-600} y={1330} width={2400} height={900} fill="url(#nzMesaV)" />
          <Persona t={t} x={330} y={1100} s={1.1} giro={-ease(prog(t, tNu - 0.3, tNu + 0.1))} boca={t > tNu - 0.2 ? 'triste' : 'feliz'} mx={t > tNu - 0.2 ? -1 : 0.8} ropa="#5ACB8A" />
          <g transform={`translate(${lerp(1300, 790, easeOut(prog(t, 0, 0.45)))} 0)`}>
            <g filter="url(#nzLiso)"><ellipse cx={0} cy={1340} rx={190} ry={48} fill="url(#nzPlato)" /></g>
            <Brocoli t={t} x={0} y={1200} s={0.95} boca="o" mx={-1} my={0} r={Math.sin(t * 25) * 2} />
            <Sudor x={60} y={1030} k={prog(t, 0.5, 1.1)} s={1.2} />
          </g>
        </Cam>
      ) : (
        <Cam z={1.0} fx={lerp(540, 640, extra)} fy={1000}>
          <rect x={-600} y={-600} width={2600} height={3200} fill="url(#nzTerra)" />
          <rect x={-600} y={-600} width={2600} height={3200} fill="url(#nzAzulejo)" />
          <path d="M-200 400 L200 400 L900 1600 L300 1600 Z" fill="url(#nzRayo)" />
          <rect x={-600} y={1300} width={2600} height={900} fill="url(#nzMesaV)" />
          <g filter="url(#nzLiso)"><rect x={100} y={580} width={880 + extra * 600} height={560} rx={24} fill="#FFF8EA" /></g>
          <rect x={100} y={580} width={880 + extra * 600} height={80} rx={24} fill="#D9483A" />
          {[220, 420, 660, 860].map((x) => <rect key={x} x={x} y={560} width={16} height={50} rx={8} fill="#4A3A30" />)}
          {Array.from({length: 11}, (_, k) => {
            const col = k % 4, fila = Math.floor(k / 4);
            const ext = k >= 8;
            const x = ext ? 120 + (4 + Math.floor((k - 8) / 2)) * 210 : 120 + col * 210;
            if (ext && extra <= 0) return null;
            const yy = ext ? 680 + ((k - 8) % 2) * 225 : 680 + fila * 225;
            return (
              <g key={k} opacity={ext ? extra : 1}>
                <rect x={x} y={yy} width={190} height={205} rx={16} fill={ext ? 'none' : '#FFFFFF'} stroke={ext ? '#B4583A' : '#E0D4BC'} strokeWidth={5} strokeDasharray={ext ? '16 12' : undefined} />
                <Txt x={x + 22} y={yy + 50} s={44} c="#5A3A2A" a="start">{`${k + 1}`}</Txt>
                {!ext ? <Brocoli t={t + k} x={x + 105} y={yy + 120} s={0.26} boca={k < 4 ? 'triste' : k < 7 ? 'o' : sellos[7] > 0.5 ? 'risa' : 'o'} mx={0} my={0} /> : null}
                {!ext && sellos[k] > 0 ? <g transform={`translate(${x + 150} ${yy + 46}) scale(${back(sellos[k])})`}><circle r={32} fill="#2E9A5A" /><path d="M-15 0 L-4 12 L17 -12" stroke="#fff" strokeWidth={9} fill="none" strokeLinecap="round" strokeLinejoin="round" /></g> : null}
              </g>
            );
          })}
          <g transform={`translate(560 1260) scale(${back(prog(t, tO - 0.08, tO + 0.2))})`}>
            <circle r={110} fill="#2E9A5A" stroke="#FFF8EA" strokeWidth={10} />
            <Txt x={0} y={66} s={190} c="#FFF8EA">8</Txt>
          </g>
          <Pill x={800} y={1270} k={prog(t, tMas - 0.05, tMas + 0.2)} texto="o más" c="#FFD84A" />
          <Brocoli t={t} x={210} y={1290} s={0.75} boca={listo ? 'risa' : 'o'} mx={0.7} my={-0.6} sq={golpe(t, tk(7) + 0.1, 0.3)} />
          <Estallido x={560} y={1260} k={prog(t, tO + 0.1, tO + 0.5)} r={150} />
        </Cam>
      )}
      {B ? <Fuente x={540} y={1470} texto="USDA, revisión" k={prog(t, tO, tO + 0.3)} /> : null}
      <Velo /><Vin />
    </g>
  );
};

// e6 · «Pon un poquito de lo nuevo junto a lo que ya le gusta.»
const EscPoquito: React.FC<E> = ({t, d, c}) => {
  const tPo = c('poquito'), tJu = c('junto'), tGu = c('gusta');
  const B = t >= tJu - 0.04;
  const z = B ? lerp(1.75, 1.85, prog(t, tJu, d)) : lerp(1.2, 1.3, prog(t, 0, tJu));
  const fx = B ? 690 : 620, fy = B ? 1010 : 1000;
  const bx = lerp(1000, 805, easeOut(prog(t, 0, tJu)));
  const abraza = ease(prog(t, tGu - 0.15, tGu + 0.2));
  return (
    <g>
      <LuzDefs /><NzDefs />
      <Cam z={z} fx={fx} fy={fy} rot={-5}>
        <Mantel t={t} />
        <Plato t={t} x={540} y={1000} r={470} id="g6" isla={0.5} />
        <Islote t={t} x={300} y={1300} r={60} />
        <Mandarina t={t} x={300} y={1272} s={0.4} mx={0.6} my={-0.6} />
        <Bandera t={t} x={470} y={860} s={0.8} c="#5ACB8A" />
        <Sombra x={600} y={1060} rx={110} />
        <Pasta t={t} x={430} y={1090} s={0.55} r={abraza * 14} mx={1} my={-0.2} boca={abraza > 0.5 ? 'risa' : 'feliz'} />
        <Quesadilla t={t} x={650} y={1160} s={0.55} r={abraza * 18} mx={1} my={-0.6} boca={abraza > 0.5 ? 'risa' : 'feliz'} />
        <Nugget t={t} x={600} y={975} s={0.9} mx={1} my={0.1} boca={abraza > 0.5 ? 'risa' : 'o'} brazos={abraza} sq={golpe(t, tGu, 0.3)} />
        <Barca t={t} x={bx} y={1010} s={0.5} r={-4}>
          <Brocoli t={t} x={-30} y={-58} s={0.22} mx={-1} my={0} boca={abraza > 0.5 ? 'risa' : 'o'} />
        </Barca>
        {[0, 1].map((i) => <Corazon key={i} x={720 + i * 60} y={lerp(960, 850, prog(t, tGu + i * 0.1, d)) - i * 30} s={0.5} k={prog(t, tGu + i * 0.1, tGu + 0.3 + i * 0.1)} />)}
        <Estallido x={790} y={990} k={prog(t, tJu, tJu + 0.4)} r={70} c="#FFFFFF" />
        <Rot x={830} y={790} ax={792} ay={940} k={prog(t, tPo, tPo + 0.3) * (B ? 0 : 1)}>un poquito</Rot>
      </Cam>
      <Velo /><Vin />
    </g>
  );
};

// e7 · «Verlo, olerlo y tocarlo también cuenta.»
const Icono: React.FC<{x: number; y: number; k: number; ok: number; tipo: 0 | 1 | 2; texto: string}> = ({x, y, k, ok, tipo, texto}) => {
  if (k <= 0) return null;
  return (
    <g transform={`translate(${x} ${y}) scale(${back(k)})`}>
      <circle r={96} fill="#FFF8EA" stroke="#2A1710" strokeWidth={7} />
      {tipo === 0 ? <g><path d="M-62 0 Q0 -50 62 0 Q0 50 -62 0 Z" fill="#fff" stroke="#2A1710" strokeWidth={6} /><circle r={26} fill="#3A7AC0" /><circle r={12} fill="#1C100B" /><circle cx={-8} cy={-8} r={5} fill="#fff" /></g> : null}
      {tipo === 1 ? <g><path d="M-6 -56 Q-14 4 -40 24 Q-26 46 0 36 Q26 46 40 24 Q14 4 6 -56 Z" fill="#F2B892" stroke="#2A1710" strokeWidth={6} strokeLinejoin="round" /><path d="M40 -30 q10 -10 0 -20 q-10 -10 0 -20 M60 -10 q10 -10 0 -20 q-10 -10 0 -20" stroke="#5ACB8A" strokeWidth={6} fill="none" strokeLinecap="round" /></g> : null}
      {tipo === 2 ? <g transform="scale(0.85)"><ellipse cx={0} cy={18} rx={46} ry={42} fill="#F2B892" stroke="#2A1710" strokeWidth={6} />{[-30, -10, 10, 30].map((fx, i) => <rect key={i} x={fx - 9} y={-52 + Math.abs(fx) * 0.5} width={18} height={56} rx={9} fill="#F2B892" stroke="#2A1710" strokeWidth={5} />)}<rect x={36} y={0} width={18} height={44} rx={9} fill="#F2B892" stroke="#2A1710" strokeWidth={5} transform="rotate(-36 45 22)" /></g> : null}
      {ok > 0 ? <g transform={`translate(66 62) scale(${back(ok)})`}><circle r={30} fill="#2E9A5A" stroke="#FFF8EA" strokeWidth={5} /><path d="M-13 0 L-3 11 L15 -11" stroke="#fff" strokeWidth={8} fill="none" strokeLinecap="round" strokeLinejoin="round" /></g> : null}
      <Txt x={0} y={160} s={46} c="#FFF8EA">{texto}</Txt>
    </g>
  );
};
const EscSentidos: React.FC<E> = ({t, d, c}) => {
  const tV = c('Verlo'), tO = c('olerlo'), tT = c('tocarlo'), tC = c('cuenta');
  const B = t >= tT - 0.04;
  const z = B ? lerp(1.22, 1.28, prog(t, tT, d)) : lerp(1.08, 1.13, prog(t, 0, tT));
  const fy = B ? 1110 : 1060;
  const toca = easeOut(prog(t, tT - 0.05, tT + 0.3));
  const huele = prog(t, tO, tO + 0.3);
  const MESA = 1320;
  return (
    <g>
      <LuzDefs /><NzDefs />
      <Cam z={z} fx={540} fy={fy}>
        <rect x={-600} y={-600} width={2400} height={3200} fill="url(#nzTerra)" />
        <g filter="url(#b22)" opacity={0.75}>
          <rect x={-60} y={520} width={360} height={460} rx={30} fill="#FFE9B8" />
          <rect x={720} y={700} width={420} height={24} fill="#6A3018" />
          {[0, 1, 2].map((i) => <circle key={i} cx={790 + i * 110} cy={660} r={46} fill={['#FFB060', '#9CCB5E', '#F6EBD6'][i]} />)}
        </g>
        <path d="M-40 450 L300 450 L1000 1500 L500 1500 Z" fill="url(#nzRayo)" />
        {Array.from({length: 8}, (_, i) => <circle key={i} cx={100 + rnd(i, 21) * 600 + Math.sin(t + i) * 20} cy={600 + ((rnd(i, 22) * 800 - t * 24) % 800 + 800) % 800} r={4 + rnd(i, 23) * 4} fill="#FFF4D0" opacity={0.45} />)}
        <rect x={-600} y={MESA} width={2400} height={900} fill="url(#nzMesaV)" />
        <rect x={-600} y={MESA} width={2400} height={900} fill="#fff" filter="url(#madera)" opacity={0.5} />
        <Mandarina t={t} x={165} y={1230} s={0.58} mx={0.8} my={0} boca={B ? 'risa' : 'feliz'} />
        <Pepino t={t} x={925} y={1250} s={0.62} mx={-0.8} my={0} boca={B ? 'risa' : 'feliz'} />
        <g filter="url(#nzLiso)"><ellipse cx={540} cy={MESA + 70} rx={300} ry={80} fill="url(#nzPlato)" /></g>
        <ellipse cx={540} cy={MESA + 64} rx={230} ry={56} fill="#7FD3E6" opacity={0.5} />
        <Brocoli t={t} x={540} y={1200} s={1.45} r={B ? Math.sin(t * 18) * 3 * (1 - prog(t, tT + 0.6, tT + 1)) : 0} mx={B ? 0.4 : t > tO ? 0 : 0} my={B ? 0.8 : -0.8} boca={B ? 'risa' : t > tO ? 'o' : 'feliz'} sq={golpe(t, tT + 0.25, 0.3)} />
        {huele > 0 ? [0, 1, 2].map((i) => { const q = (t * 0.8 + i / 3) % 1; return <path key={i} d={`M${470 + i * 70} ${920 - q * 180} q18 -24 0 -48 q-18 -24 0 -48`} stroke="#B6F08A" strokeWidth={9} fill="none" strokeLinecap="round" opacity={huele * Math.sin(q * Math.PI)} />; }) : null}
        {B ? <Brazo x0={900} y0={2100} x={lerp(860, 690, toca)} y={lerp(1700, 1300, toca)} s={0.85} /> : null}
        <Estallido x={640} y={1230} k={prog(t, tT + 0.25, tT + 0.65)} r={90} c="#FFF1B0" />
      </Cam>
      <Icono x={220} y={570} k={prog(t, tV - 0.05, tV + 0.2)} ok={prog(t, tV + 0.3, tV + 0.5)} tipo={0} texto="ver" />
      <Icono x={540} y={570} k={prog(t, tO - 0.05, tO + 0.2)} ok={prog(t, tO + 0.3, tO + 0.5)} tipo={1} texto="oler" />
      <Icono x={860} y={570} k={prog(t, tT - 0.05, tT + 0.2)} ok={prog(t, tT + 0.3, tT + 0.5)} tipo={2} texto="tocar" />
      <Sello x={540} y={1400} k={prog(t, tC - 0.05, tC + 0.2)} texto="¡CUENTA!" s={1.1} />
      {[0, 1, 2, 3, 4].map((i) => <Estrella key={i} x={540 + Math.cos(i * 1.26) * 330} y={1400 + Math.sin(i * 1.26) * 140} s={0.9} k={prog(t, tC + 0.1 + i * 0.04, tC + 0.35 + i * 0.04)} r={t * 60} />)}
      <Velo /><Vin />
    </g>
  );
};

// e8 · «Si baja de peso o comer le angustia, llévalo al pediatra.»
const Consulta: React.FC<{t: number}> = ({t}) => (
  <g>
    <rect x={-600} y={-600} width={2400} height={3200} fill="url(#nzAzulCon)" />
    <g transform="translate(180 640)">
      <rect x={-170} y={-170} width={340} height={360} rx={24} fill="#FFF4D8" opacity={0.9} />
      <path d="M0 -170 L0 190 M-170 10 L170 10" stroke="#E6F2F4" strokeWidth={16} />
      <rect x={-190} y={-190} width={380} height={400} rx={30} fill="none" stroke="#E6F2F4" strokeWidth={20} />
    </g>
    <path d="M20 470 L360 470 L1100 1500 L620 1500 Z" fill="url(#nzRayo)" />
    {[0, 1].map((i) => <g key={i} transform={`translate(${640 + i * 200} ${600 + i * 30}) rotate(${Math.sin(t * 1.2 + i) * 1.5})`}><rect x={-70} y={-54} width={140} height={108} rx={8} fill="#FFF8EA" stroke="#C9A060" strokeWidth={8} /><path d="M-40 -14 h80 M-40 10 h60" stroke="#B0A890" strokeWidth={7} /></g>)}
    <g transform="translate(1000 1180)"><rect x={-50} y={-40} width={100} height={120} rx={20} fill="#C8643A" />{[0, 1, 2, 3, 4].map((i) => <ellipse key={i} cx={Math.cos(i * 1.3) * 50} cy={-90 - i * 20} rx={50} ry={20} transform={`rotate(${-40 + i * 25 + Math.sin(t * 1.5 + i) * 4} ${Math.cos(i * 1.3) * 50} ${-90 - i * 20})`} fill="#4E9A3A" />)}</g>
  </g>
);
const EscPediatra: React.FC<E> = ({t, d, c}) => {
  const tPe = c('peso'), tCo = c('comer'), tAn = c('angustia'), tLl = c('llévalo'), tPd = c('pediatra');
  const fase = t < tCo - 0.04 ? 0 : t < tLl - 0.04 ? 1 : 2;
  const aguja = lerp(30, -35, ease(prog(t, tPe - 0.1, tPe + 0.35)));
  const entra = easeOut(prog(t, tLl - 0.05, tLl + 0.4));
  return (
    <g>
      <LuzDefs /><NzDefs />
      {fase === 0 ? (
        <Cam z={lerp(1.2, 1.26, prog(t, 0, tCo))} fx={540} fy={1150}>
          <Consulta t={t} />
          <rect x={-600} y={1330} width={2400} height={900} fill="#C9D8D8" />
          <ellipse cx={540} cy={1560} rx={560} ry={150} fill="#F2B860" opacity={0.85} />
          <ellipse cx={540} cy={1560} rx={460} ry={110} fill="none" stroke="#FFF4D8" strokeWidth={10} strokeDasharray="30 20" />
          {[['#E0483A', 180, 1500, -8], ['#3FA3C8', 280, 1530, 12], ['#FFD84A', 225, 1440, 4]].map(([col, x, y, r], i) => <g key={`bl${i}`} transform={`translate(${x} ${y}) rotate(${r})`} filter="url(#vDuro)"><rect x={-50} y={-50} width={100} height={100} rx={14} fill={col as string} /></g>)}
          <g transform="translate(560 1480)"><path d="M0 0 C60 -10 120 20 180 0 L200 40 C140 60 70 30 0 40 Z" fill="#FFF8EA" stroke="#D9C9A8" strokeWidth={4} />{[20, 50, 80, 110, 140, 170].map((x) => <line key={x} x1={x} y1={4} x2={x} y2={22} stroke="#B9562A" strokeWidth={4} />)}</g>
          <Persona t={t} x={300} y={1080} s={0.95} boca="o" mx={1} my={0.4} ropa="#5ACB8A" />
          <g transform="translate(770 1150)">
            <g filter="url(#nzLiso)"><rect x={-170} y={-60} width={340} height={260} rx={40} fill="#F4F6F8" /><rect x={-200} y={180} width={400} height={40} rx={20} fill="#D0D8DC" /></g>
            <circle cx={0} cy={40} r={110} fill="#FFFFFF" stroke="#5A7A8A" strokeWidth={10} />
            {Array.from({length: 7}, (_, i) => { const a = ((-150 + i * 20) * Math.PI) / 180; return <line key={i} x1={Math.cos(a) * 80} y1={40 + Math.sin(a) * 80} x2={Math.cos(a) * 96} y2={40 + Math.sin(a) * 96} stroke="#5A7A8A" strokeWidth={6} />; })}
            <line x1={0} y1={40} x2={0} y2={-46} stroke="#E0302A" strokeWidth={9} strokeLinecap="round" transform={`rotate(${aguja} 0 40)`} />
            <circle cx={0} cy={40} r={12} fill="#2A1710" />
          </g>
          {t > tPe ? <g transform={`translate(970 ${1000 + ease(prog(t, tPe, tPe + 0.4)) * 60})`} opacity={prog(t, tPe, tPe + 0.15)}><path d="M-20 -60 L20 -60 L20 10 L44 10 L0 60 L-44 10 L-20 10 Z" fill="#E0302A" stroke="#7A1010" strokeWidth={5} /></g> : null}
          <Pill x={770} y={1440} k={prog(t, tPe - 0.05, tPe + 0.2)} texto="peso" />
        </Cam>
      ) : fase === 1 ? (
        <Cam z={lerp(1.0, 1.06, prog(t, tCo, tLl))} fx={540} fy={1040}>
          <Consulta t={t} />
          <rect x={-600} y={1380} width={2400} height={900} fill="url(#nzMesaV)" />
          <g transform={`translate(560 ${640 + Math.sin(t * 2) * 8})`} opacity={0.85}>
            <ellipse cx={-60} cy={0} rx={90} ry={60} fill="#8A96A8" /><ellipse cx={50} cy={-20} rx={100} ry={74} fill="#9AA6B8" /><ellipse cx={0} cy={20} rx={140} ry={50} fill="#8A96A8" />
            {[0, 1, 2].map((i) => { const q = (t * 1.6 + i / 3) % 1; return <path key={i} d={GOTA} transform={`translate(${-60 + i * 60} ${70 + q * 90}) scale(0.5)`} fill="#9EE0FF" opacity={1 - q} />; })}
          </g>
          <Persona t={t} x={540} y={1120} s={1.15} boca="triste" mx={0} my={0.8} ropa="#5ACB8A" sudor={((t - tCo) * 1.4) % 1} />
          <g filter="url(#nzLiso)"><ellipse cx={540} cy={1500} rx={260} ry={64} fill="url(#nzPlato)" /></g>
          <Brocoli t={t} x={470} y={1400} s={0.45} boca="o" mx={0.6} my={-1} />
          <Mandarina t={t} x={620} y={1420} s={0.4} boca="o" mx={-0.6} my={-1} />
          <Pill x={820} y={800} k={prog(t, tAn - 0.05, tAn + 0.2)} texto="angustia" c="#C8D4F0" />
        </Cam>
      ) : (
        <Cam z={lerp(1.22, 1.27, prog(t, tLl, d))} fx={520} fy={1120}>
          <Consulta t={t} />
          <Persona t={t} x={760} y={1000} s={0.95} tipo="pedi" boca="feliz" mx={-0.8} my={0.2} />
          <Persona t={t} x={lerp(-250, 220, entra)} y={1000} s={0.88} tipo="adulto" ropa="#C8607A" boca="feliz" mx={0.8} my={0.1} />
          <Persona t={t} x={lerp(-150, 420, entra)} y={1150} s={0.62} boca="feliz" mx={0.8} my={-0.2} ropa="#5ACB8A" />
          <g filter="url(#vDuro)"><rect x={-100} y={1260} width={1280} height={60} rx={14} fill="url(#nzMadera)" /></g>
          <rect x={-100} y={1310} width={1280} height={700} fill="#8A5A34" />
          <rect x={-100} y={1310} width={1280} height={700} fill="#fff" filter="url(#madera)" opacity={0.4} />
          <Pill x={300} y={1420} k={prog(t, tLl + 0.1, tLl + 0.3)} texto="peso" />
          <Pill x={700} y={1420} k={prog(t, tLl + 0.25, tLl + 0.45)} texto="angustia" c="#C8D4F0" />
          <Corazon x={900} y={lerp(860, 760, prog(t, tPd, d))} s={1.0} k={prog(t, tPd - 0.05, tPd + 0.25)} c="#5ACB8A" />
          <Estallido x={900} y={820} k={prog(t, tPd, tPd + 0.4)} r={90} c="#B6F08A" />
        </Cam>
      )}
      <Velo /><Vin />
    </g>
  );
};

// e9 · «El nugget no es el enemigo: es su zona segura. Agrándala.»
const NUEVAS: [number, number][] = [[-0.9, 0], [2.6, 1], [1.5, 2]];
const EscZona: React.FC<E> = ({t, d, c}) => {
  const tNg = c('nugget'), tNo = c('no'), tEn = c('enemigo'), tEs = c('es', 1), tZo = c('zona'), tSe = c('segura'), tAg = c('Agrándala');
  const B = t >= tEs - 0.04;
  const crece = easeOut(prog(t, tAg - 0.05, tAg + 0.5));
  const anillo = ease(prog(t, tZo - 0.1, tSe + 0.3));
  const cartel = back(prog(t, tNg - 0.1, tNg + 0.2));
  const cae = easeIn(prog(t, tEn + 0.2, tEn + 0.6));
  return (
    <g>
      <LuzDefs /><NzDefs />
      {!B ? (
        <g>
          <Cam z={lerp(1.6, 1.68, prog(t, 0, tEs))} fx={440} fy={900}>
            <Mantel t={t} />
            <Plato t={t} x={540} y={1000} r={470} id="g9a" isla={0.5} />
            <Bandera t={t} x={650} y={870} s={0.8} />
            <Pasta t={t} x={392} y={1092} s={0.6} mx={-1} my={-0.4} boca={t > tEn + 0.2 ? 'risa' : 'o'} />
            <Quesadilla t={t} x={700} y={1110} s={0.6} mx={-1} my={-0.4} boca={t > tEn + 0.2 ? 'risa' : 'o'} />
            <Nugget t={t} x={540} y={962} s={1.0} mx={-1} my={0} boca={t > tEn + 0.2 ? 'risa' : t > tNg ? 'o' : 'feliz'} brazos={t > tEn + 0.2 ? 1 : 0} sq={golpe(t, tEn + 0.2, 0.3)} />
          </Cam>
          {cartel > 0 ? (
            <g transform={`translate(${280 - cae * 120} ${830 + cae * 900}) rotate(${-6 - cae * 50}) scale(${cartel})`}>
              <g filter="url(#nzLiso)"><rect x={-160} y={-210} width={320} height={420} rx={12} fill="#F4E2B8" /></g>
              <Txt x={0} y={-140} s={52} c="#7A1A10">ENEMIGO</Txt>
              <rect x={-120} y={-110} width={240} height={230} rx={10} fill="#E9CF98" />
              <Nugget t={t} x={0} y={0} s={0.62} chaleco={false} boca="triste" mx={0} my={0} />
              <path d="M-110 160 h220 M-110 186 h150" stroke="#A88A5A" strokeWidth={8} />
              <Sello x={0} y={20} k={prog(t, tNo - 0.05, tNo + 0.15)} texto="NO" c="#D9302A" r={-14} s={1.2} />
            </g>
          ) : null}
        </g>
      ) : (
        <Cam z={lerp(1.18, 1.06, ease(prog(t, tAg - 0.1, tAg + 0.6)))} fx={540} fy={1010}>
          <Mantel t={t} luz={crece} />
          <Plato t={t} x={540} y={1000} r={470} id="g9b" isla={lerp(0.5, 0.64, crece)} anillo={anillo} />
          {NUEVAS.map(([a, i]) => {
            const k = back(prog(t, tAg + i * 0.12, tAg + 0.3 + i * 0.12));
            if (k <= 0) return null;
            const px = 540 + Math.cos(a) * 330, py = 1000 + Math.sin(a) * 330;
            return (
              <g key={i} transform={`translate(${px} ${py}) scale(${k})`}>
                <path d={blob(96, 8, 20 + i, 0.2)} fill="#F2FCFF" opacity={0.7} />
                <g filter="url(#vQueso)"><path d={blob(84, 8, 20 + i, 0.2)} fill="url(#nzVerde)" /></g>
                <Bandera t={t} x={40} y={-10} s={0.6} c={['#FF8A1A', '#5ACB8A', '#3FA3C8'][i]} f={i} />
                {i === 0 ? <Mandarina t={t} x={-10} y={-10} s={0.42} mx={-0.8} my={0.4} boca="risa" /> : null}
                {i === 1 ? <Brocoli t={t} x={-10} y={-30} s={0.42} mx={0.8} my={0} boca="risa" /> : null}
                {i === 2 ? <Pepino t={t} x={-10} y={-6} s={0.5} mx={0} my={-0.8} boca="risa" /> : null}
              </g>
            );
          })}
          {[0.4, 2.0, 3.6, 5.0].map((a, i) => { const q = prog(t, tAg, tAg + 0.6); return q > 0 && q < 1 ? <g key={i} transform={`translate(${540 + Math.cos(a) * (250 + q * 180)} ${1000 + Math.sin(a) * (250 + q * 180)}) rotate(${(a * 180) / Math.PI})`} opacity={1 - q}><path d="M-40 -14 L10 -14 L10 -34 L46 0 L10 34 L10 14 L-40 14 Z" fill="#FFD84A" stroke="#8A5A0A" strokeWidth={5} strokeLinejoin="round" /></g> : null; })}
          <Bandera t={t} x={660} y={870} s={0.9} />
          <Pasta t={t} x={392} y={1092} s={0.62} mx={0} my={-0.6} boca={crece > 0 ? 'risa' : 'feliz'} sq={golpe(t, tAg + 0.2, 0.3)} />
          <Quesadilla t={t} x={695} y={1098} s={0.62} mx={0} my={-0.6} boca={crece > 0 ? 'risa' : 'feliz'} sq={golpe(t, tAg + 0.2, 0.3)} />
          <Nugget t={t} x={540} y={962} s={1.0} brazos={1} boca="risa" mx={0} my={0.3} sq={golpe(t, tAg, 0.3)} />
          {[0, 1, 2, 3, 4, 5].map((i) => <Estrella key={i} x={540 + Math.cos(i * 1.05) * 420} y={1000 + Math.sin(i * 1.05) * 420} s={0.8} k={prog(t, tAg + 0.2 + i * 0.05, tAg + 0.45 + i * 0.05)} r={t * 50} />)}
        </Cam>
      )}
      <Velo /><Vin />
    </g>
  );
};

// e10 · «Mándaselo a quien sirve nuggets cada noche.»
const Telefono: React.FC<{x: number; y: number; s?: number; r?: number; children?: React.ReactNode}> = ({x, y, s = 1, r = 0, children}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <rect x={-250} y={-490} width={500} height={980} rx={70} fill="#16181E" />
    <rect x={-230} y={-470} width={460} height={940} rx={54} fill="#F7F3E8" />
    <rect x={-60} y={-458} width={120} height={26} rx={13} fill="#16181E" />
    {children}
  </g>
);
const EscEnvia: React.FC<E> = ({t, d, c}) => {
  const tMa = c('Mándaselo'), tQu = c('quien'), tNg = c('nuggets'), tCa = c('cada'), tNo = c('noche');
  const llego = t > tNg + 0.1;
  return (
    <g>
      <LuzDefs /><NzDefs />
      <Cam z={lerp(1.0, 1.06, prog(t, 0, d))} fx={540} fy={1000}>
        <rect x={-600} y={-600} width={2400} height={3200} fill="url(#nzEncimera)" />
        {Array.from({length: 6}, (_, i) => <path key={i} d={`M${-100 + i * 240} 300 Q${100 + i * 200} 900 ${-40 + i * 260} 1900`} stroke="#A89A80" strokeWidth={4} fill="none" opacity={0.35} />)}
        <path d="M600 300 L1100 300 L700 1700 L200 1700 Z" fill="url(#nzRayo)" />
        <g transform="translate(120 1520) rotate(-14)"><rect x={-300} y={-150} width={560} height={320} fill="url(#nzCuadros)" /><rect x={-300} y={-150} width={560} height={320} fill="#5A2A10" opacity={0.12} /></g>
        <g transform="translate(880 1340)">
          <ellipse cx={14} cy={20} rx={170} ry={164} fill="#3A1A0A" opacity={0.25} />
          <g filter="url(#nzLiso)"><circle r={160} fill="url(#nzPlato)" /></g>
          <Nugget t={t} x={-50} y={-30} s={0.32} chaleco={false} r={-10} mx={-0.8} my={-0.6} />
          <Nugget t={t + 0.7} x={50} y={-20} s={0.32} chaleco={false} r={12} mx={-0.8} my={-0.6} />
          <Nugget t={t + 1.3} x={0} y={60} s={0.32} chaleco={false} mx={-0.8} my={-0.6} boca="risa" />
        </g>
        <Telefono x={390} y={1010} s={0.68} r={-6}>
          <rect x={-230} y={-420} width={460} height={110} fill="#2A3E66" />
          <Txt x={0} y={-350} s={44} c="#FFF8EA">Compartir</Txt>
          <g transform="translate(0 -90)">
            <rect x={-180} y={-180} width={360} height={360} rx={30} fill="#F6EBD6" />
            <circle r={150} fill="#FFFFFF" /><circle r={128} fill="#3BA2C8" /><path d={blob(60, 9, 3, 0.16)} fill="#FBD772" />
            <Nugget t={t} x={0} y={-6} s={0.34} />
            <path d="M-30 90 L40 128 L-30 166 Z" fill="#fff" opacity={0.0} />
          </g>
          <g transform={`translate(0 230) scale(${1 - golpe(t, tQu, 0.25) * 0.15})`}>
            <rect x={-170} y={-56} width={340} height={112} rx={56} fill={t > tQu ? '#2E9A5A' : '#3FA35A'} stroke="#16181E" strokeWidth={6} />
            <Txt x={0} y={18} s={52} c="#fff">Enviar</Txt>
          </g>
        </Telefono>
        <Telefono x={850} y={760} s={0.36} r={10}>
          <rect x={-230} y={-420} width={460} height={110} fill="#2A3E66" />
          {llego ? <g transform={`translate(-20 -60) scale(${back(prog(t, tNg + 0.1, tNg + 0.35))})`}><rect x={-170} y={-150} width={340} height={300} rx={40} fill="#D8F0E0" stroke="#2E9A5A" strokeWidth={8} /><Nugget t={t} x={0} y={0} s={0.7} boca="risa" /></g> : null}
        </Telefono>
        <EnvioVuela t={t} t0={tQu} t1={tNg + 0.1} de={{x: 400, y: 920}} a={{x: 850, y: 740}} alto={260} s0={0.7} s1={0.45}>
          <Nugget t={t} x={0} y={0} s={0.6} boca="risa" />
        </EnvioVuela>
        <Corazon x={980} y={lerp(640, 560, prog(t, tCa, d))} s={0.8} k={prog(t, tCa - 0.05, tCa + 0.2)} />
        {Array.from({length: 7}, (_, i) => { const k = prog(t, tNo - 0.1 + i * 0.05, tNo + 0.15 + i * 0.05); return k > 0 ? <g key={i} transform={`translate(${150 + i * 118} 1500) scale(${back(k)})`}><circle r={40} fill="#1E2C52" /><path d="M8 -30 A32 32 0 1 0 8 30 A24 24 0 1 1 8 -30 Z" fill="#FFE07A" /></g> : null; })}
      </Cam>
      <Velo /><Vin />
    </g>
  );
};

// e11 · «Cocinas nuggets para él, otra cena para ti.»  (cocina de noche)
const Cocina: React.FC<{t: number; calida: number}> = ({t, calida}) => (
  <g>
    <rect x={-600} y={-600} width={2400} height={3200} fill="url(#nzNoche)" />
    <rect x={-600} y={-600} width={2400} height={3200} fill="url(#nzCalida)" opacity={calida} />
    <rect x={-600} y={760} width={2400} height={500} fill="url(#nzAzulejo)" />
    <g transform="translate(200 680)">
      <rect x={-150} y={-180} width={300} height={340} rx={16} fill="#0E1A3A" />
      <circle cx={50} cy={-80} r={44} fill="#FFF4C8" /><circle cx={70} cy={-90} r={40} fill="#0E1A3A" />
      {Array.from({length: 6}, (_, i) => <circle key={i} cx={-120 + rnd(i, 61) * 240} cy={-160 + rnd(i, 62) * 300} r={3} fill="#fff" opacity={0.6 + 0.4 * Math.sin(t * 2 + i) * 0.5} />)}
      <path d="M0 -180 L0 160 M-150 -10 L150 -10" stroke="#3A4A6A" strokeWidth={14} />
      <rect x={-160} y={-190} width={320} height={360} rx={20} fill="none" stroke="#3A4A6A" strokeWidth={20} />
    </g>
    <line x1={560} y1={-100} x2={560} y2={450} stroke="#1A1A22" strokeWidth={6} />
    <path d="M490 450 L630 450 L600 500 L520 500 Z" fill={calida > 0.5 ? '#E9A040' : '#5A6A8A'} />
    <path d="M520 500 L600 500 L1000 1400 L120 1400 Z" fill={calida > 0.5 ? '#FFD88A' : '#A8C0FF'} opacity={calida > 0.5 ? 0.22 : 0.08} />
    <circle cx={560} cy={500} r={90} fill={calida > 0.5 ? 'url(#nzLuzAmb)' : 'url(#nzHalo)'} opacity={calida > 0.5 ? 1 : 0.35} />
  </g>
);
const Sarten: React.FC<{x: number; y: number; children?: React.ReactNode; flip?: boolean}> = ({x, y, children, flip = false}) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={flip ? -360 : 150} y={-14} width={210} height={30} rx={15} fill="#1A1A20" />
    <g filter="url(#vDuro)"><ellipse rx={190} ry={66} fill="#2A2A32" /></g>
    <ellipse cy={-6} rx={166} ry={52} fill="#3E3E48" />
    {children}
  </g>
);
const EscProblema: React.FC<E> = ({t, d, c}) => {
  const tNg = c('nuggets'), tOt = c('otra'), tCe = c('cena');
  const B = t >= tOt - 0.04;
  const z = B ? lerp(1.3, 1.4, prog(t, tOt, d)) : lerp(1.12, 1.17, prog(t, 0, tOt));
  const fy = B ? 1080 : 1130;
  const chis = t > tNg;
  return (
    <g>
      <LuzDefs /><NzDefs />
      <Cam z={z} fx={540} fy={fy}>
        <Cocina t={t} calida={0} />
        <g transform="translate(850 790)">
          <rect x={-130} y={-60} width={260} height={120} rx={20} fill="#10141C" stroke="#3A4A6A" strokeWidth={6} />
          <Txt x={0} y={24} s={66} c="#7CF0C0">21:15</Txt>
        </g>
        <g transform="translate(880 960)" opacity={0.85}>
          <rect x={-90} y={-130} width={180} height={30} rx={12} fill="#4A3020" /><rect x={-80} y={-100} width={22} height={200} fill="#4A3020" /><rect x={58} y={-100} width={22} height={200} fill="#4A3020" /><rect x={-80} y={-20} width={160} height={22} fill="#4A3020" />
        </g>
        <Persona t={t} x={500} y={1010} s={1.0} tipo="adulto" ropa="#7A8AA0" ojeras={1} boca="triste" mx={t < tOt ? -0.7 : 0.7} my={0.7} r={B ? -5 : 0} sudor={prog(t, tOt + 0.1, tOt + 0.7)} />
        <rect x={-600} y={1200} width={2400} height={64} fill="url(#nzEncimera)" />
        <rect x={-600} y={1260} width={2400} height={900} fill="#2A3550" />
        {[0, 1, 2, 3].map((i) => <rect key={i} x={-40 + i * 300} y={1300} width={260} height={600} rx={16} fill="none" stroke="#3E4C70" strokeWidth={6} />)}
        <Sarten x={290} y={1240} flip>
          {[[-80, -10], [0, -18], [80, -8], [-30, 20], [50, 18]].map(([px, py], i) => <Nugget key={i} t={t + i} x={px} y={py - 20 + (chis ? Math.sin(t * 30 + i) * 3 : 0)} s={0.2} chaleco={false} boca={chis ? 'o' : 'feliz'} mx={0} my={-1} />)}
          {chis ? Array.from({length: 10}, (_, i) => { const q = (t * 2.2 + rnd(i, 71)) % 1; return <circle key={i} cx={(rnd(i, 72) - 0.5) * 300} cy={-30 - q * 120} r={5} fill="#FFD84A" opacity={1 - q} />; }) : null}
        </Sarten>
        <Sarten x={790} y={1240}>
          {Array.from({length: 7}, (_, i) => <circle key={i} cx={-110 + i * 36} cy={-10 + (i % 2) * 22} r={22} fill={i % 3 === 0 ? '#FF8A2A' : '#4E9A3A'} />)}
          {Array.from({length: 4}, (_, i) => <circle key={`b${i}`} cx={-80 + i * 52} cy={-14 + (i % 2) * 16} r={8} fill="#2E6E2A" />)}
        </Sarten>
        {t > tOt ? <Vaho t={t} x={790} y={1180} w={220} n={6} alto={360} o={0.5 * prog(t, tOt, tOt + 0.3)} /> : null}
        <Estallido x={290} y={1150} k={prog(t, tNg, tNg + 0.4)} r={110} c="#FFD84A" />
        <g filter="url(#nzLiso)"><ellipse cx={320} cy={1450} rx={170} ry={48} fill="url(#nzPlato)" /><ellipse cx={760} cy={1460} rx={190} ry={52} fill="url(#nzPlato)" /></g>
        <ellipse cx={320} cy={1446} rx={120} ry={30} fill="#3BA2C8" /><path d={`M270 1446 Q320 1420 370 1446 Q320 1466 270 1446 Z`} fill="#FBD772" />
        <ellipse cx={760} cy={1454} rx={130} ry={32} fill="#EEE6D4" />
        <Pill x={320} y={1540} k={prog(t, tNg + 0.1, tNg + 0.3)} texto="para él" c="#FFD84A" />
        <Pill x={760} y={1540} k={prog(t, tCe, tCe + 0.2)} texto="para ti" c="#B6F08A" />
      </Cam>
      <Velo /><Vin />
    </g>
  );
};

// e12 · «Con Caluru, una receta con cantidades para cada uno: una sola mesa.»
const EscCaluru: React.FC<E> = ({t, d, c}) => {
  const tCal = c('Caluru'), tCan = c('cantidades'), tCa = c('cada'), tUn = c('una', 1), tSo = c('sola'), tMe = c('mesa');
  const B = t >= tUn - 0.04;
  const junta = easeOut(prog(t, tSo - 0.1, tMe));
  const PL: [number, number, number, number][] = [[-250, 1600, 250, 1420], [540, 2000, 540, 1490], [1330, 1600, 830, 1420]];
  return (
    <g>
      <LuzDefs /><NzDefs />
      {!B ? (
        <Cam z={lerp(1.12, 1.17, prog(t, 0, tUn))} fx={540} fy={1110}>
          <Cocina t={t} calida={1} />
          <Persona t={t} x={240} y={1060} s={0.85} tipo="adulto" ropa="#7A8AA0" boca="risa" mx={1} my={0.3} />
          <rect x={-600} y={1360} width={2400} height={64} fill="url(#nzEncimera)" />
          <rect x={-600} y={1420} width={2400} height={900} fill="#7A4A2A" />
          {[0, 1, 2, 3].map((i) => <g key={`pu${i}`}><rect x={-40 + i * 300} y={1450} width={260} height={500} rx={16} fill="#8A5634" stroke="#5A3018" strokeWidth={6} /><rect x={70 + i * 300} y={1490} width={40} height={14} rx={7} fill="#E9C9A0" /></g>)}
          <g transform="translate(560 1395)"><g filter="url(#vDuro)"><rect x={-130} y={-24} width={260} height={48} rx={14} fill="url(#nzMadera)" /></g>{[-80, -30, 20].map((x, i) => <circle key={x} cx={x} cy={-30} r={20} fill={i === 1 ? '#FF8A2A' : '#4E9A3A'} />)}</g>
          <Movil x={725} y={1050} s={0.62} r={3} id="e12" sub="Una receta" brillo={golpe(t, tCal, 0.5)}>
            <PantallaFamilia t={t} tGrupo={-1} tEntra={-1} tLlena={tCan} tOk={tCa + 0.1} relleno="#F4C24A" grano="#E0A030"
              personas={[{nombre: 'Mamá', parte: 1, peinado: 1, ropa: '#C8607A'}, {nombre: 'Papá', parte: 1, peinado: 0, ropa: '#7A8AA0'}, {nombre: 'Peque', parte: 0.55, peinado: 2, s: 0.8, ropa: '#5ACB8A'}]} />
          </Movil>
          <Nugget t={t} x={150} y={1290} s={0.5} mx={1} my={-0.6} boca="risa" />
          <Pasta t={t} x={380} y={1320} s={0.42} mx={1} my={-0.8} boca="feliz" />
        </Cam>
      ) : (
        <Cam z={lerp(1.0, 1.05, prog(t, tUn, d))} fx={540} fy={1060}>
          <Cocina t={t} calida={1} />
          <g transform="translate(300 850)" opacity={0.95}><rect x={-120} y={-60} width={240} height={40} rx={14} fill="#6A3A20" /></g>
          <Persona t={t} x={280} y={980} s={0.8} tipo="adulto" ropa="#7A8AA0" boca="risa" mx={0.6} my={0.6} />
          <g transform="translate(800 880)"><rect x={-110} y={-90} width={220} height={36} rx={14} fill="#6A3A20" /><rect x={-100} y={-60} width={20} height={200} fill="#6A3A20" /><rect x={80} y={-60} width={20} height={200} fill="#6A3A20" /></g>
          <Persona t={t} x={800} y={1040} s={0.62} boca="risa" mx={-0.6} my={0.6} ropa="#5ACB8A" />
          <rect x={-600} y={1200} width={2400} height={900} fill="url(#nzMesaV)" />
          <rect x={-600} y={1220} width={2400} height={900} fill="url(#nzCuadros)" opacity={0.85} />
          <g transform="translate(540 1250)">
            <Sombra x={0} y={60} rx={200} />
            <g filter="url(#vDuro)"><path d="M-170 -60 L170 -60 L150 60 Q0 90 -150 60 Z" fill="#C8402A" /><ellipse cx={0} cy={-62} rx={176} ry={34} fill="#A8301E" /></g>
            <ellipse cx={0} cy={-62} rx={150} ry={24} fill="#F4C24A" />
            <rect x={-220} y={-40} width={50} height={22} rx={10} fill="#8A2A1A" /><rect x={170} y={-40} width={50} height={22} rx={10} fill="#8A2A1A" />
          </g>
          <Vaho t={t} x={540} y={1170} w={200} n={6} alto={380} o={0.5} />
          {PL.map(([x0, y0, x1, y1], i) => {
            const x = lerp(x0, x1, junta), y = lerp(y0, y1, junta);
            return (
              <g key={i}>
                <g filter="url(#nzLiso)"><ellipse cx={x} cy={y + 30} rx={i === 1 ? 140 : 160} ry={i === 1 ? 44 : 50} fill="url(#nzPlato)" /></g>
                {i === 1 ? <g><ellipse cx={x} cy={y + 26} rx={104} ry={30} fill="#3BA2C8" /><Nugget t={t} x={x} y={y - 26} s={0.42} boca="risa" mx={0} my={-0.6} /></g>
                  : <Pasta t={t + i} x={x} y={y - 6} s={0.46} boca="feliz" mx={i ? -0.6 : 0.6} my={-0.4} />}
              </g>
            );
          })}
          <Estallido x={540} y={1400} k={prog(t, tMe, tMe + 0.45)} r={260} c="#FFE07A" />
          {[0, 1, 2].map((i) => <Corazon key={i} x={300 + i * 240} y={lerp(1200, 1080, prog(t, tMe + i * 0.08, d)) - i * 20} s={0.55} k={prog(t, tMe + i * 0.08, tMe + 0.3 + i * 0.08)} />)}
        </Cam>
      )}
      <Velo /><Vin />
    </g>
  );
};

// e13 · «Si tienes iPhone, comenta APP y te envío Caluru.»
const EscCTA: React.FC<E> = ({t, d, c}) => {
  const tCo = c('comenta'), tEn = c('envío'), tCa = c('Caluru');
  const fin = ease(prog(t, d - 0.5, d));
  const T = t + 0.4;
  return (
    <g>
      <LuzDefs /><NzDefs />
      <Cam z={lerp(1, 1.88, fin)} fx={540} fy={lerp(960, 1379, fin)}>
        <Mantel t={t} luz={0.6} />
        <g transform="translate(40 1200)"><g filter="url(#nzLiso)"><circle r={180} fill="url(#nzPlato)" /></g></g>
        <Mandarina t={t} x={80} y={1170} s={0.55} mx={0.9} my={-0.6} boca="risa" />
        <g transform="translate(1040 1100)"><g filter="url(#nzLiso)"><circle r={180} fill="url(#nzPlato)" /></g></g>
        <Brocoli t={t} x={995} y={1050} s={0.5} mx={-0.9} my={-0.6} boca="risa" />
        <Cuchara x={940} y={1680} s={0.7} r={-55} />
        <Plato t={t} x={540} y={1400} r={250} id="g13" isla={0.5} />
        <Pasta t={t} x={458} y={1442} s={0.3} mx={0.5} my={-1} boca="risa" />
        <Quesadilla t={t} x={624} y={1446} s={0.3} mx={-0.5} my={-1} boca="risa" />
        <Nugget t={t} x={540} y={1380} s={0.52} ola={1} boca="risa" mx={0} my={-1} />
        <g opacity={1 - clamp(fin * 6)}><ComentarioAPP t={T} tCom={tCo + 0.4} tApp={0} tEnv={tEn + 0.4} avatar={<Nugget t={t} x={0} y={6} s={0.42} />} x={540} y={720} tarjetaPos={{x: 540, y: 1080}} />
        <Corazon x={860} y={lerp(1000, 820, prog(t, tCa, d))} s={0.8} k={prog(t, tCa - 0.05, tCa + 0.2)} />
        {[0, 1, 2, 3].map((i) => <Estrella key={i} x={[200, 880, 160, 920][i]} y={[960, 960, 1500, 1480][i]} s={0.7} k={prog(t, tEn + i * 0.06, tEn + 0.25 + i * 0.06)} r={t * 50} />)}
        </g>
      </Cam>
      <Velo /><Vin />
    </g>
  );
};

export const tramos: Tramo[] = [
  {de: 0, a: 0, C: EscGancho},
  {de: 1, a: 1, C: EscCapricho},
  {de: 2, a: 2, C: EscIgual},
  {de: 3, a: 3, C: EscMandarina},
  {de: 4, a: 4, C: EscCerebro},
  {de: 5, a: 5, C: EscOcho},
  {de: 6, a: 6, C: EscPoquito},
  {de: 7, a: 7, C: EscSentidos},
  {de: 8, a: 8, C: EscPediatra},
  {de: 9, a: 9, C: EscZona},
  {de: 10, a: 10, C: EscEnvia},
  {de: 11, a: 11, C: EscProblema},
  {de: 12, a: 12, C: EscCaluru},
  {de: 13, a: 13, C: EscCTA},
];
