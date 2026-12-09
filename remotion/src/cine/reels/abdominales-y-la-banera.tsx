// «¿Se puede perder la barriga haciendo abdominales?» — El laboratorio de la bañera.
// Un cuarto de baño antiguo de azulejos verdes convertido en laboratorio: los estudios son juguetes de cuerda de hojalata,
// la grasa es el agua ámbar de la bañera (con boyas de corcho rotuladas) y las tuberías de cobre son la sangre.
// No sale ningún cuerpo de persona: solo juguetes, boyas, una tableta de chocolate y la bañera.
import React from 'react';
import {Cam, Fuente, K, Txt, Vineta, back, clamp, ease, easeIn, easeOut, golpe, lerp, lerpP, prog, rnd} from '../base';
import type {E, P, Tramo} from '../base';
import {CaluCuerpo} from '../CaluCuerpo';
import {ComentarioAPP, EnvioVuela, MiniReel, Movil, MovilMini, PantallaPlan, Sello} from '../kit';

// ── Paleta y utilidades ─────────────────────────────────────────────────────────────────
const AC = '#3A86FF';
const L = K.linea;
const ROJO = '#D9483B';
const AZUL = '#2F6FD8';
const NARANJA = '#FF7A3D';
const rad = (a: number) => (a * Math.PI) / 180;
const pt = (a: number, l: number): P => ({x: Math.sin(rad(a)) * l, y: Math.cos(rad(a)) * l});
const sumP = (a: P, b: P): P => ({x: a.x + b.x, y: a.y + b.y});
const vaiven = (t: number, ritmo: number) => 0.5 - 0.5 * Math.cos(((t * ritmo) % 1) * Math.PI * 2);
const maxG = (t: number, ts: number[], dur: number) => ts.reduce((m, x) => Math.max(m, golpe(t, x, dur)), 0);

const BDefs: React.FC = () => (
  <defs>
    <linearGradient id="abTileLuz" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff" stopOpacity="0.2" /><stop offset="1" stopColor="#000" stopOpacity="0.14" /></linearGradient>
    <pattern id="abTiles" width={120} height={120} patternUnits="userSpaceOnUse">
      <rect width={120} height={120} fill="#244C3B" />
      <rect x={5} y={5} width={110} height={110} rx={12} fill="#4E8E70" />
      <rect x={5} y={5} width={110} height={110} rx={12} fill="url(#abTileLuz)" />
      <path d="M16 46 L16 24 Q16 16 24 16 L74 16" stroke="#A9E0C4" strokeWidth={7} strokeLinecap="round" fill="none" opacity={0.5} />
      <path d="M104 70 L104 96 Q104 104 96 104 L56 104" stroke="#1F4434" strokeWidth={6} strokeLinecap="round" fill="none" opacity={0.6} />
    </pattern>
    <pattern id="abSuelo" width={140} height={140} patternUnits="userSpaceOnUse">
      <rect width={140} height={140} fill="#E9E0CC" /><rect width={70} height={70} fill="#1E2B26" /><rect x={70} y={70} width={70} height={70} fill="#1E2B26" />
    </pattern>
    <radialGradient id="abSombra" cx="48%" cy="40%" r="78%"><stop offset="0.45" stopColor="#04130D" stopOpacity="0" /><stop offset="1" stopColor="#04130D" stopOpacity="0.72" /></radialGradient>
    <linearGradient id="abAgua" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFCB52" /><stop offset="0.35" stopColor="#EE9A22" /><stop offset="1" stopColor="#8E4410" /></linearGradient>
    <linearGradient id="abEsmalte" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFFFFF" /><stop offset="0.5" stopColor="#ECE5D6" /><stop offset="1" stopColor="#B9AE98" /></linearGradient>
    <linearGradient id="abInterior" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#C9BFAA" /><stop offset="1" stopColor="#F2ECDF" /></linearGradient>
    <linearGradient id="abCobre" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#F6B987" /><stop offset="0.45" stopColor="#C8743A" /><stop offset="1" stopColor="#6E3414" /></linearGradient>
    <linearGradient id="abCobreV" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#6E3414" /><stop offset="0.4" stopColor="#E59A5E" /><stop offset="0.6" stopColor="#C8743A" /><stop offset="1" stopColor="#6E3414" /></linearGradient>
    <radialGradient id="abCorcho" cx="35%" cy="30%" r="80%"><stop offset="0" stopColor="#EDBF87" /><stop offset="0.55" stopColor="#C08548" /><stop offset="1" stopColor="#7A4A22" /></radialGradient>
    <linearGradient id="abLata" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#fff" stopOpacity="0.42" /><stop offset="0.35" stopColor="#fff" stopOpacity="0" /><stop offset="1" stopColor="#000" stopOpacity="0.22" /></linearGradient>
    <linearGradient id="abNoche" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#22336E" /><stop offset="1" stopColor="#0A1030" /></linearGradient>
    <linearGradient id="abChoc" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#8A4A2A" /><stop offset="1" stopColor="#4A2212" /></linearGradient>
    <radialGradient id="abMusculo" cx="45%" cy="35%" r="75%"><stop offset="0" stopColor="#F2675E" /><stop offset="0.6" stopColor="#B8262F" /><stop offset="1" stopColor="#6E1219" /></radialGradient>
    <linearGradient id="abGrasa" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFE08A" /><stop offset="1" stopColor="#F0A232" /></linearGradient>
    <linearGradient id="abEspejo" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#E4F0EA" /><stop offset="0.5" stopColor="#A7C3B8" /><stop offset="1" stopColor="#D2E3DC" /></linearGradient>
    <radialGradient id="abLuna" cx="40%" cy="40%" r="60%"><stop offset="0" stopColor="#FFF8DA" /><stop offset="1" stopColor="#F2D98A" /></radialGradient>
    <radialGradient id="abHalo" cx="50%" cy="50%" r="50%"><stop offset="0" stopColor="#FFF3C8" stopOpacity="0.55" /><stop offset="1" stopColor="#FFF3C8" stopOpacity="0" /></radialGradient>
    <radialGradient id="abCorte" cx="50%" cy="45%" r="80%"><stop offset="0" stopColor="#5A2A1A" /><stop offset="1" stopColor="#1E0A06" /></radialGradient>
    <linearGradient id="abVidrio" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#fff" stopOpacity="0.32" /><stop offset="0.25" stopColor="#fff" stopOpacity="0.06" /><stop offset="1" stopColor="#fff" stopOpacity="0.2" /></linearGradient>
  </defs>
);

// ── Escenario: el baño-laboratorio ──────────────────────────────────────────────────────
const Bano: React.FC<{t: number; suelo?: number; luz?: number}> = ({t, suelo = 1580, luz = 1}) => (
  <g>
    <rect x={-800} y={-800} width={2680} height={3520} fill="url(#abTiles)" />
    <rect x={-800} y={suelo - 46} width={2680} height={46} fill="#173528" stroke={L} strokeWidth={6} />
    <rect x={-800} y={suelo} width={2680} height={1400} fill="url(#abSuelo)" />
    <path d={`M700 -300 L1250 -300 L760 ${suelo} L40 ${suelo} Z`} fill="#FFF3C8" opacity={(0.09 + 0.025 * Math.sin(t * 1.3)) * luz} />
    {Array.from({length: 16}, (_, i) => {
      const y = ((rnd(i, 2) * 1500 - t * (18 + rnd(i, 4) * 26)) % 1500 + 1500) % 1500 + 300;
      return <circle key={i} cx={300 + rnd(i) * 700 + Math.sin(t * 0.8 + i) * 30} cy={y} r={3 + rnd(i, 7) * 5} fill="#FFF6DA" opacity={0.25 * luz} />;
    })}
    <rect x={-800} y={-800} width={2680} height={3520} fill="url(#abSombra)" />
  </g>
);

// Tubería de cobre con collarines y una gota que corre por dentro (la sangre del laboratorio)
const Tuberia: React.FC<{t: number; y: number; x0?: number; x1?: number; grosor?: number; flujo?: number; ventana?: boolean}> = ({t, y, x0 = -200, x1 = 1280, grosor = 40, flujo = 0, ventana = false}) => (
  <g>
    <rect x={x0} y={y - grosor / 2} width={x1 - x0} height={grosor} fill="url(#abCobre)" stroke={L} strokeWidth={7} />
    <rect x={x0} y={y - grosor / 2 + 6} width={x1 - x0} height={5} fill="#FFE0C2" opacity={0.6} />
    {Array.from({length: Math.ceil((x1 - x0) / 290)}, (_, i) => (
      <g key={i}>
        <rect x={x0 + 120 + i * 290} y={y - grosor / 2 - 9} width={34} height={grosor + 18} rx={6} fill="url(#abCobreV)" stroke={L} strokeWidth={6} />
        <circle cx={x0 + 137 + i * 290} cy={y} r={4} fill={L} />
      </g>
    ))}
    {ventana ? Array.from({length: 7}, (_, i) => {
      const x = x0 + (((rnd(i) * (x1 - x0)) + t * 420 * (0.6 + flujo)) % (x1 - x0));
      return <ellipse key={i} cx={x} cy={y + Math.sin(t * 4 + i) * 3} rx={16} ry={9} fill="#E0304C" stroke="#7C0F24" strokeWidth={3} opacity={0.85} />;
    }) : null}
  </g>
);

// Bañera antigua en corte (laboratorio): esmalte, patas de cobre, agua ámbar y, opcional, tapón con remolino
type BanP = {t: number; id: string; x0: number; x1: number; yRim: number; yBot: number; nivel: number; patas?: boolean; tapon?: number; remolino?: number; children?: React.ReactNode};
const Banera: React.FC<BanP> = ({t, id, x0, x1, yRim, yBot, nivel, patas = true, tapon = 0, remolino = 0, children}) => {
  const out = `M${x0 - 30} ${yRim} L${x1 + 30} ${yRim} C${x1 + 20} ${yBot - 90} ${x1 - 30} ${yBot} ${x1 - 170} ${yBot} L${x0 + 170} ${yBot} C${x0 + 30} ${yBot} ${x0 - 20} ${yBot - 90} ${x0 - 30} ${yRim} Z`;
  const inn = `M${x0 + 10} ${yRim} L${x1 - 10} ${yRim} C${x1 - 16} ${yBot - 110} ${x1 - 60} ${yBot - 38} ${x1 - 180} ${yBot - 38} L${x0 + 180} ${yBot - 38} C${x0 + 60} ${yBot - 38} ${x0 + 16} ${yBot - 110} ${x0 + 10} ${yRim} Z`;
  const cx = (x0 + x1) / 2, dren = yBot - 38;
  const pts = Array.from({length: 30}, (_, i) => {
    const x = x0 - 40 + ((x1 - x0 + 80) * i) / 29;
    const hund = remolino * 46 * Math.exp(-Math.pow((x - cx) / 110, 2));
    return `${x.toFixed(1)} ${(nivel + Math.sin(t * 3 + i * 0.7) * 7 + hund).toFixed(1)}`;
  });
  const agua = `M${pts.join(' L')} L${x1 + 40} ${yBot + 200} L${x0 - 40} ${yBot + 200} Z`;
  const linea = `M${pts.join(' L')}`;
  return (
    <g>
      {patas ? [x0 + 150, x1 - 150].map((px, i) => (
        <g key={i} transform={`translate(${px} ${yBot - 20})`}>
          <path d="M-40 0 C-44 40 -60 70 -70 96 L-10 96 C-6 70 6 40 20 0 Z" fill="url(#abCobreV)" stroke={L} strokeWidth={8} strokeLinejoin="round" />
          <path d="M-74 96 Q-60 80 -44 96 Q-30 80 -14 96 Q-2 82 8 96" stroke={L} strokeWidth={6} fill="#B46A30" />
        </g>
      )) : null}
      <path d={out} fill="url(#abEsmalte)" stroke={L} strokeWidth={10} strokeLinejoin="round" />
      <clipPath id={`abCl${id}`}><path d={inn} /></clipPath>
      <path d={inn} fill="url(#abInterior)" stroke={L} strokeWidth={6} />
      <g clipPath={`url(#abCl${id})`}>
        <path d={agua} fill="url(#abAgua)" />
        {Array.from({length: 6}, (_, i) => <path key={i} d={`M${x0 + 60 + i * ((x1 - x0) / 6)} ${nivel + 70 + (i % 3) * 60} q40 ${-14 + Math.sin(t * 2 + i) * 10} 80 0 t80 0`} stroke="#FFE6A0" strokeWidth={6} fill="none" opacity={0.3} />)}
        {Array.from({length: 10}, (_, i) => {
          const q = (t * (0.3 + rnd(i, 3) * 0.4) + rnd(i, 5)) % 1;
          return <circle key={i} cx={x0 + 40 + rnd(i) * (x1 - x0 - 80)} cy={lerp(yBot - 60, nivel + 20, q)} r={5 + rnd(i, 6) * 7} fill="none" stroke="#FFE6A0" strokeWidth={3} opacity={0.5 * (1 - q)} />;
        })}
        {remolino > 0 ? Array.from({length: 4}, (_, i) => (
          <path key={i} d={`M${cx} ${dren - 10} m${-30 - i * 34} 0 a${30 + i * 34} ${10 + i * 9} 0 1 1 ${60 + i * 68} 0`} transform={`rotate(${(t * 260 + i * 70) % 360} ${cx} ${dren - 10})`} stroke="#FFF0C0" strokeWidth={7 - i} fill="none" opacity={remolino * (0.8 - i * 0.15)} />
        )) : null}
      </g>
      {children}
      <g clipPath={`url(#abCl${id})`}>
        <path d={agua} fill="#E8961F" opacity={0.42} />
        <path d={linea} stroke="#FFE6A0" strokeWidth={9} fill="none" opacity={0.9} />
      </g>
      <g transform={`translate(${cx} ${dren - tapon * 150})`}>
        <path d="M-40 -6 L40 -6 L30 26 L-30 26 Z" fill="#2B2B2B" stroke={L} strokeWidth={6} strokeLinejoin="round" />
        <circle cx={0} cy={-18} r={13} fill="none" stroke="#C9D3D8" strokeWidth={7} />
      </g>
      <rect x={x0 - 56} y={yRim - 27} width={x1 - x0 + 112} height={54} rx={27} fill="url(#abEsmalte)" stroke={L} strokeWidth={10} />
      <path d={`M${x0 - 30} ${yRim - 12} L${x1 + 30} ${yRim - 12}`} stroke="#fff" strokeWidth={8} strokeLinecap="round" opacity={0.85} />
      <path d={`M${x0 + 4} ${yRim + 60} C${x0} ${yBot - 140} ${x0 + 60} ${yBot - 40} ${x0 + 180} ${yBot - 18}`} stroke="#fff" strokeWidth={9} fill="none" opacity={0.35} strokeLinecap="round" />
    </g>
  );
};

// Boya de corcho rotulada (con cinta métrica opcional y, si hace falta, ojos)
const CUERPO_BOYA = 'M-82 -92 C-102 -40 -102 60 -80 100 Q0 126 80 100 C102 60 102 -40 82 -92 Q0 -112 -82 -92 Z';
const Boya: React.FC<{x: number; y: number; texto: string; t: number; s?: number; r?: number; cinta?: number; ojos?: number; sorpresa?: number; parpadeo?: number; mira?: number; brillo?: number}> = ({x, y, texto, t, s = 1, r = 0, cinta = 0, ojos = 0, sorpresa = 0, parpadeo = 0, mira = 0, brillo = 0}) => {
  const w = texto.length * 26 + 36, ty = ojos > 0 ? 34 : -30;
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
      {brillo > 0 ? <path d={CUERPO_BOYA} fill="none" stroke={AC} strokeWidth={30} opacity={brillo} /> : null}
      <path d={CUERPO_BOYA} fill="url(#abCorcho)" stroke={L} strokeWidth={9} />
      {Array.from({length: 18}, (_, i) => <ellipse key={i} cx={-62 + rnd(i, 3) * 124} cy={-70 + rnd(i, 8) * 160} rx={3 + rnd(i) * 4} ry={2 + rnd(i, 2) * 3} fill="#7A4A22" opacity={0.55} />)}
      <path d="M-82 -92 Q0 -112 82 -92 L88 -56 Q0 -74 -88 -56 Z" fill={ROJO} stroke={L} strokeWidth={7} strokeLinejoin="round" />
      <path d="M-62 -60 C-80 -10 -78 40 -64 78" stroke="#fff" strokeWidth={10} fill="none" opacity={0.3} strokeLinecap="round" />
      {ojos > 0 ? (
        <g transform={`translate(0 -18) scale(${1 + sorpresa * 0.25})`}>
          {[-30, 30].map((ex, i) => (
            <g key={i}>
              <ellipse cx={ex} cy={0} rx={21} ry={22 * (1 - parpadeo * 0.92)} fill="#fff" stroke={L} strokeWidth={6} />
              {parpadeo < 0.5 ? <circle cx={ex + mira * 8} cy={2} r={9} fill={L} /> : null}
              <path d={`M${ex - 20} ${-34 - sorpresa * 12} L${ex + 20} ${-36 - sorpresa * 12}`} stroke={L} strokeWidth={7} strokeLinecap="round" />
            </g>
          ))}
        </g>
      ) : null}
      <line x1={0} y1={-92} x2={0} y2={ty - 30} stroke={L} strokeWidth={4} opacity={ojos > 0 ? 0 : 1} />
      <rect x={-w / 2} y={ty - 30} width={w} height={60} rx={10} fill={K.crema} stroke={L} strokeWidth={6} />
      <Txt x={0} y={ty + 15} s={42} c={L} w={800}>{texto}</Txt>
      {cinta > 0 ? (
        <g opacity={cinta}>
          <path d="M-96 46 Q0 72 96 46 L96 86 Q0 112 -96 86 Z" fill="#F4D03F" stroke={L} strokeWidth={6} strokeLinejoin="round" />
          {Array.from({length: 13}, (_, i) => { const xx = -84 + i * 14; const yy = 52 + 22 * (1 - Math.pow(xx / 96, 2)); return <line key={i} x1={xx} y1={yy} x2={xx} y2={yy + (i % 4 === 0 ? 22 : 12)} stroke={L} strokeWidth={3} />; })}
          <line x1={10} y1={62} x2={10} y2={110} stroke={ROJO} strokeWidth={6} />
          <path d={`M96 66 C126 ${80 + Math.sin(t * 3) * 6} 120 140 ${132 + Math.sin(t * 2.4) * 8} 182`} stroke="#F4D03F" strokeWidth={24} fill="none" />
          <path d={`M96 66 C126 ${80 + Math.sin(t * 3) * 6} 120 140 ${132 + Math.sin(t * 2.4) * 8} 182`} stroke={L} strokeWidth={4} fill="none" strokeDasharray="4 10" />
          <rect x={118 + Math.sin(t * 2.4) * 8} y={178} width={30} height={20} rx={4} fill="#C9D3D8" stroke={L} strokeWidth={5} />
        </g>
      ) : null}
    </g>
  );
};

// ── El juguete de cuerda de hojalata ────────────────────────────────────────────────────
const MUSLO = 140, TIBIA = 135, HOMBRO: P = {x: 12, y: -196};
const LLAVE = 'M0 0 C-14 -30 -44 -78 -16 -88 C10 -94 14 -40 0 0 C14 40 10 94 -16 88 C-44 78 -14 30 0 0 Z';
const PiernaJ: React.FC<{a: number; b: number; col: string; atras?: boolean; lazo?: boolean; marca?: number}> = ({a, b, col, atras = false, lazo = false, marca = 0}) => {
  const R = pt(a, MUSLO), F = sumP(R, pt(b, TIBIA));
  const metal = atras ? '#8E9AA0' : '#C9D3D8';
  const d = `M0 0 L${R.x} ${R.y} L${F.x} ${F.y}`;
  const mid = lerpP(R, F, 0.48);
  return (
    <g>
      {marca > 0 ? <path d={d} stroke={AC} strokeWidth={100} strokeLinecap="round" strokeLinejoin="round" fill="none" opacity={0.45 * marca} /> : null}
      <path d={d} stroke={L} strokeWidth={58} strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <path d={d} stroke={metal} strokeWidth={42} strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <path d={`M${R.x * 0.2} ${R.y * 0.2} L${R.x * 0.8} ${R.y * 0.8}`} stroke="#fff" strokeWidth={8} opacity={0.5} strokeLinecap="round" />
      <circle cx={R.x} cy={R.y} r={27} fill={col} stroke={L} strokeWidth={7} />
      <circle cx={R.x} cy={R.y} r={7} fill={L} />
      <g transform={`translate(${F.x} ${F.y}) rotate(${-clamp((b - 60) / 30) * 90})`}>
        <path d="M-30 -22 L34 -22 Q68 -22 68 6 L68 24 L-30 24 Z" fill={atras ? '#3B2A24' : '#5E3D2E'} stroke={L} strokeWidth={7} strokeLinejoin="round" />
        <rect x={-26} y={14} width={92} height={9} fill={L} opacity={0.45} />
      </g>
      {lazo ? (
        <g transform={`translate(${mid.x} ${mid.y})`}>
          <path d="M0 0 L-50 -32 L-50 32 Z M0 0 L50 -32 L50 32 Z" fill="#FF8AB6" stroke={L} strokeWidth={6} strokeLinejoin="round" />
          <circle r={14} fill="#FF4F8B" stroke={L} strokeWidth={5} />
        </g>
      ) : null}
    </g>
  );
};
const BrazoJ: React.FC<{a1: number; a2: number; atras?: boolean; enMano?: React.ReactNode}> = ({a1, a2, atras = false, enMano}) => {
  const C = sumP(HOMBRO, pt(a1, 92)), M = sumP(C, pt(a2, 86));
  const metal = atras ? '#8E9AA0' : '#C9D3D8';
  const d = `M${HOMBRO.x} ${HOMBRO.y} L${C.x} ${C.y} L${M.x} ${M.y}`;
  return (
    <g>
      <path d={d} stroke={L} strokeWidth={46} strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <path d={d} stroke={metal} strokeWidth={31} strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <circle cx={C.x} cy={C.y} r={17} fill={metal} stroke={L} strokeWidth={6} />
      <g transform={`translate(${M.x} ${M.y})`}>
        {enMano}
        <circle r={28} fill={metal} stroke={L} strokeWidth={7} />
        <path d="M-12 -8 L12 -8 M-12 5 L12 5" stroke={L} strokeWidth={4} strokeLinecap="round" />
      </g>
    </g>
  );
};
type JugP = {x: number; y: number; s?: number; inc?: number; pA?: [number, number]; pD?: [number, number]; bA?: [number, number]; bD?: [number, number]; cuerda?: number; col?: string; franja?: string; mira?: P; ojos?: 'abiertos' | 'cerrados' | 'grandes'; boca?: 'o' | 'sonrisa' | 'seria' | 'grito'; cejas?: number; cabeza?: number; lazo?: boolean; marca?: number; enMano?: React.ReactNode; flip?: boolean; o?: number};
const Juguete: React.FC<JugP> = ({x, y, s = 1, inc = 0, pA = [6, 0], pD = [-4, 0], bA = [18, 40], bD = [-14, 20], cuerda = 0, col = ROJO, franja = K.crema, mira = {x: 0.4, y: 0}, ojos = 'abiertos', boca = 'sonrisa', cejas = 0, cabeza = 0, lazo = false, marca = 0, enMano, flip = false, o = 1}) => {
  const eR = ojos === 'grandes' ? 27 : 21;
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`} opacity={o}>
      <PiernaJ a={pA[0]} b={pA[1]} col={col} atras lazo={lazo} />
      <g transform={`rotate(${inc})`}>
        <BrazoJ a1={bA[0]} a2={bA[1]} atras />
        <g transform="translate(-76 -122)">
          <rect x={-36} y={-10} width={40} height={20} fill="#B88A2A" stroke={L} strokeWidth={5} />
          <g transform={`translate(-40 0) scale(1 ${Math.cos(cuerda) * 0.9 + (Math.cos(cuerda) >= 0 ? 0.1 : -0.1)})`}><path d={LLAVE} fill="#F2C14E" stroke={L} strokeWidth={6} strokeLinejoin="round" /></g>
        </g>
        <rect x={-76} y={-250} width={152} height={252} rx={48} fill={col} stroke={L} strokeWidth={9} />
        <rect x={-72} y={-196} width={144} height={30} fill={franja} />
        <rect x={-74} y={-108} width={148} height={30} fill={franja} />
        <rect x={-76} y={-250} width={152} height={252} rx={48} fill="url(#abLata)" />
        <rect x={-76} y={-250} width={152} height={252} rx={48} fill="none" stroke={L} strokeWidth={9} />
        {[-224, -40].map((ry) => [-50, 0, 50].map((rx) => <circle key={`${ry}${rx}`} cx={rx} cy={ry} r={6} fill="#FFE2C8" stroke={L} strokeWidth={3} />))}
        <g transform="translate(36 -137)">
          <circle r={24} fill={K.crema} stroke={L} strokeWidth={6} />
          <line x1={0} y1={0} x2={Math.sin(cuerda * 0.7) * 16} y2={-Math.cos(cuerda * 0.7) * 16} stroke={ROJO} strokeWidth={5} strokeLinecap="round" />
        </g>
        <rect x={-6} y={-292} width={40} height={48} fill="#8E9AA0" stroke={L} strokeWidth={6} />
      </g>
      <PiernaJ a={pD[0]} b={pD[1]} col={col} marca={marca} />
      <g transform={`rotate(${inc})`}>
        <g transform={`translate(14 -322) rotate(${cabeza})`}>
          <rect x={-86} y={-72} width={180} height={140} rx={52} fill="#DCE3E6" stroke={L} strokeWidth={9} />
          <rect x={-86} y={-72} width={180} height={140} rx={52} fill="url(#abLata)" />
          <rect x={-72} y={-14} width={150} height={14} fill={col} opacity={0.85} />
          <circle cx={-48} cy={4} r={17} fill={col} stroke={L} strokeWidth={6} />
          <path d="M-56 4 L-40 4 M-48 -4 L-48 12" stroke={L} strokeWidth={4} />
          <circle cx={4} cy={-74} r={13} fill={AC} stroke={L} strokeWidth={6} />
          {[34, 76].map((ex, i) => (
            <g key={i}>
              {ojos === 'cerrados' ? <path d={`M${ex - 18} -8 Q${ex} 4 ${ex + 18} -8`} stroke={L} strokeWidth={7} fill="none" strokeLinecap="round" />
                : <><circle cx={ex} cy={-10} r={eR} fill="#fff" stroke={L} strokeWidth={6} /><circle cx={ex + mira.x * 8} cy={-10 + mira.y * 8} r={10} fill={L} /></>}
              <path d={`M${ex - 18} ${-40 - cejas * 10 + (i ? cejas * 6 : -cejas * 6)} L${ex + 18} ${-40 - cejas * 10 + (i ? -cejas * 6 : cejas * 6)}`} stroke={L} strokeWidth={7} strokeLinecap="round" />
            </g>
          ))}
          {boca === 'sonrisa' ? <path d="M36 30 Q58 50 80 30" stroke={L} strokeWidth={7} fill="none" strokeLinecap="round" />
            : boca === 'o' ? <ellipse cx={58} cy={38} rx={12} ry={14} fill={L} />
            : boca === 'grito' ? <ellipse cx={58} cy={40} rx={18} ry={20} fill={L} />
            : <path d="M38 38 L80 36" stroke={L} strokeWidth={7} strokeLinecap="round" />}
        </g>
        <BrazoJ a1={bD[0]} a2={bD[1]} enMano={enMano} />
      </g>
    </g>
  );
};
// Pose de abdominal: up 0 (tumbado) → 1 (sentado)
const poseAbd = (up: number) => ({inc: lerp(-86, 4, up), pA: [136, 38] as [number, number], pD: [128, 34] as [number, number], bA: [30, 150] as [number, number], bD: [22, 156] as [number, number], cabeza: lerp(16, -4, up)});

// Contador mecánico de rodillos: gira (sin cifras), interroga (¿?) o fijo (texto)
const Rodillos: React.FC<{id: string; x: number; y: number; t: number; n?: number; s?: number; modo: 'gira' | 'interroga' | 'fijo' | 'ok'; texto?: string; vel?: number; golpeo?: number; golpeo0?: number; tinta?: string}> = ({id, x, y, t, n = 3, s = 1, modo, texto = '', vel = 1, golpeo = 0, golpeo0 = 0, tinta = L}) => {
  const w = n * 78 + 40;
  return (
    <g transform={`translate(${x} ${y}) scale(${s * (1 + golpeo * 0.08)})`}>
      <rect x={-w / 2 - 14} y={-82} width={w + 28} height={164} rx={26} fill="url(#abCobreV)" stroke={L} strokeWidth={8} />
      <rect x={-w / 2} y={-66} width={w} height={132} rx={16} fill="#22302A" stroke={L} strokeWidth={6} />
      <clipPath id={`abRd${id}`}>{Array.from({length: n}, (_, i) => <rect key={i} x={-w / 2 + 20 + i * 78} y={-52} width={66} height={104} rx={8} />)}</clipPath>
      {Array.from({length: n}, (_, i) => <rect key={i} x={-w / 2 + 20 + i * 78} y={-52} width={66} height={104} rx={8} fill={K.crema} />)}
      <g clipPath={`url(#abRd${id})`}>
        {Array.from({length: n}, (_, i) => {
          const cx = -w / 2 + 53 + i * 78;
          if (modo === 'fijo') return <Txt key={i} x={cx} y={30} s={84} c={tinta}>{texto[i] ?? ''}</Txt>;
          if (modo === 'ok') return <path key={i} d={`M${cx - 20} 0 L${cx - 5} 18 L${cx + 22} -20`} stroke={AC} strokeWidth={12} fill="none" strokeLinecap="round" strokeLinejoin="round" transform={`translate(${cx} 0) scale(${back(prog(t, golpeo0 + i * 0.08, golpeo0 + 0.25 + i * 0.08))}) translate(${-cx} 0)`} />;
          const off = ((t * vel * (1.4 + i * 0.9) * 150) % 120);
          if (modo === 'interroga') return <g key={i}>{[-1, 0, 1].map((k) => <Txt key={k} x={cx} y={30 + off + k * 120 - 60} s={80} c={AC}>?</Txt>)}</g>;
          return <g key={i}>{[0, 1, 2, 3].map((k) => <rect key={k} x={cx - 24} y={-60 + ((off + k * 30) % 120)} width={48} height={12} rx={6} fill="#5B6B64" opacity={0.7} />)}</g>;
        })}
      </g>
      <rect x={-w / 2} y={-66} width={w} height={40} rx={14} fill="#000" opacity={0.22} />
      <rect x={-w / 2} y={26} width={w} height={40} rx={14} fill="#000" opacity={0.22} />
      <circle cx={w / 2 + 30} cy={0} r={18} fill="#C9D3D8" stroke={L} strokeWidth={6} />
      <line x1={w / 2 + 30} y1={0} x2={w / 2 + 30 + Math.cos(t * vel * 9) * 34} y2={Math.sin(t * vel * 9) * 34} stroke={L} strokeWidth={9} strokeLinecap="round" />
    </g>
  );
};

// Espejo de baño con marco de cobre y vaho
const Espejo: React.FC<{id: string; x: number; y: number; w: number; h: number; t: number; vaho?: number; children?: React.ReactNode}> = ({id, x, y, w, h, t, vaho = 0.4, children}) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-20} y={-20} width={w + 40} height={h + 40} rx={44} fill="url(#abCobreV)" stroke={L} strokeWidth={9} />
    <rect x={0} y={0} width={w} height={h} rx={28} fill="url(#abEspejo)" stroke={L} strokeWidth={6} />
    <clipPath id={`abEsp${id}`}><rect x={0} y={0} width={w} height={h} rx={28} /></clipPath>
    <g clipPath={`url(#abEsp${id})`}>
      <path d={`M${w * 0.1} ${h} L${w * 0.55} 0 L${w * 0.7} 0 L${w * 0.25} ${h} Z`} fill="#fff" opacity={0.28} />
      <path d={`M${w * 0.62} ${h} L${w * 0.95} ${h * 0.2} L${w} ${h * 0.3} L${w * 0.7} ${h} Z`} fill="#fff" opacity={0.18} />
      <rect x={0} y={0} width={w} height={h} fill="#F4FAF7" opacity={vaho} />
      {Array.from({length: 14}, (_, i) => <circle key={i} cx={rnd(i) * w} cy={rnd(i, 3) * h + ((t * 8 * rnd(i, 5)) % 30)} r={3 + rnd(i, 2) * 5} fill="#fff" opacity={0.55} />)}
      {children}
    </g>
  </g>
);

// Rótulo de fuente agrandado (dos líneas, mismo texto que da `muestra`)
const FuenteG: React.FC<{y: number; l1: string; l2: string; k: number}> = ({y, l1, l2, k}) => (k <= 0 ? null : (
  <g>
    <g transform={`translate(540 ${y}) scale(1.6)`}><Fuente x={0} y={0} texto={l1} k={k} /></g>
    <g transform={`translate(540 ${y + 88}) scale(1.6)`}><Fuente x={0} y={0} texto={l2} k={clamp(k * 1.2 - 0.2)} /></g>
  </g>
));

// Líneas de velocidad: arcos alrededor de (x, y) entre los ángulos a1 y a2 (grados, 0 = derecha, 90 = arriba)
const Arcos: React.FC<{x: number; y: number; r: number; t: number; a1?: number; a2?: number; o?: number}> = ({x, y, r, t, a1 = 168, a2 = 112, o = 1}) => (
  <g opacity={o}>
    {[0, 1, 2].map((i) => {
      const rr = r + i * 40, j = Math.sin(t * 11 + i * 2) * 5;
      const p0 = {x: x + Math.cos(rad(a1 + j)) * rr, y: y - Math.sin(rad(a1 + j)) * rr}, p1 = {x: x + Math.cos(rad(a2 + j)) * rr, y: y - Math.sin(rad(a2 + j)) * rr};
      return <path key={i} d={`M${p0.x} ${p0.y} A${rr} ${rr} 0 0 1 ${p1.x} ${p1.y}`} stroke="#fff" strokeWidth={11 - i * 3} fill="none" strokeLinecap="round" opacity={0.6 - i * 0.15} />;
    })}
  </g>
);

// Mano de hojalata en una pinza extensible (para tirar de la cadena)
const Pinza: React.FC<{x0: number; y: number; x1: number; y1: number; cierra: number}> = ({x0, y, x1, y1, cierra}) => {
  const n = 6, seg = Array.from({length: n + 1}, (_, i) => lerpP({x: x0, y}, {x: x1, y: y1}, i / n));
  const alto = 40 * (1 - clamp((x1 - x0) / 700)) + 12;
  return (
    <g>
      {seg.slice(0, n).map((p, i) => { const q = seg[i + 1]; return <g key={i}><line x1={p.x} y1={p.y - alto} x2={q.x} y2={q.y + alto} stroke={L} strokeWidth={16} strokeLinecap="round" /><line x1={p.x} y1={p.y + alto} x2={q.x} y2={q.y - alto} stroke={L} strokeWidth={16} strokeLinecap="round" /><line x1={p.x} y1={p.y - alto} x2={q.x} y2={q.y + alto} stroke="#C9D3D8" strokeWidth={8} strokeLinecap="round" /><line x1={p.x} y1={p.y + alto} x2={q.x} y2={q.y - alto} stroke="#C9D3D8" strokeWidth={8} strokeLinecap="round" /><circle cx={lerp(p.x, q.x, 0.5)} cy={lerp(p.y, q.y, 0.5)} r={7} fill={ROJO} stroke={L} strokeWidth={3} /></g>; })}
      <g transform={`translate(${x1} ${y1})`}>
        <path d={`M0 -10 C30 -40 60 -30 58 ${-6 + cierra * 10} L40 ${-4 + cierra * 8} C36 -14 20 -12 10 0 Z`} fill="#C9D3D8" stroke={L} strokeWidth={6} strokeLinejoin="round" />
        <path d={`M0 10 C30 40 60 30 58 ${6 - cierra * 10} L40 ${4 - cierra * 8} C36 14 20 12 10 0 Z`} fill="#C9D3D8" stroke={L} strokeWidth={6} strokeLinejoin="round" />
        <circle r={20} fill={ROJO} stroke={L} strokeWidth={6} />
      </g>
    </g>
  );
};

// Grifo de latón con volante en cruz (lo que comes)
const Grifo: React.FC<{x: number; y: number; giro: number; chorro: number; t: number; s?: number; largo?: number}> = ({x, y, giro, chorro, t, s = 1, largo = 500}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-40} y={-60} width={110} height={120} rx={16} fill="url(#abCobreV)" stroke={L} strokeWidth={8} />
    <path d="M-30 -20 L-170 -20 Q-230 -20 -230 40 L-230 70 L-180 70 L-180 46 Q-180 26 -160 26 L-30 26 Z" fill="url(#abCobre)" stroke={L} strokeWidth={8} strokeLinejoin="round" />
    <rect x={-240} y={66} width={70} height={26} rx={8} fill="#B46A30" stroke={L} strokeWidth={7} />
    <rect x={-6} y={-112} width={34} height={56} fill="#B46A30" stroke={L} strokeWidth={7} />
    <g transform={`translate(11 -122) rotate(${giro})`}>
      {[0, 90].map((a) => <g key={a} transform={`rotate(${a})`}><rect x={-88} y={-15} width={176} height={30} rx={15} fill="#E7C46A" stroke={L} strokeWidth={7} /><circle cx={-88} cy={0} r={20} fill={K.crema} stroke={L} strokeWidth={6} /><circle cx={88} cy={0} r={20} fill={K.crema} stroke={L} strokeWidth={6} /></g>)}
      <circle r={26} fill={ROJO} stroke={L} strokeWidth={7} />
    </g>
    {chorro > 0.02 ? (
      <g>
        <rect x={-205 - 16 * chorro} y={92} width={32 * chorro} height={largo} fill="#F5A92A" opacity={0.92} />
        {Array.from({length: 6}, (_, i) => <rect key={i} x={-208 + Math.sin(i) * 6 * chorro} y={100 + ((t * 900 + i * 150) % Math.max(60, largo - 60))} width={6} height={50} rx={3} fill="#FFE6A0" opacity={0.8 * chorro} />)}
      </g>
    ) : null}
  </g>
);

// Portapapeles colgado de los azulejos, numerado, con su juguete dibujado
const Portapapeles: React.FC<{x: number; y: number; r?: number; n: string; o?: number; children?: React.ReactNode}> = ({x, y, r = 0, n, o = 1, children}) => (
  <g transform={`translate(${x} ${y}) rotate(${r} 0 -300)`} opacity={o}>
    <rect x={-196} y={-262} width={392} height={552} rx={28} fill="#04130D" opacity={0.3} transform="translate(14 16)" />
    <rect x={-196} y={-270} width={392} height={552} rx={28} fill="#B5824F" stroke={L} strokeWidth={9} />
    <rect x={-196} y={-270} width={392} height={552} rx={28} fill="url(#abLata)" opacity={0.6} />
    <rect x={-166} y={-226} width={332} height={480} rx={8} fill={K.crema} stroke={L} strokeWidth={5} />
    {[0, 1, 2].map((i) => <line key={i} x1={-130} x2={i === 2 ? 40 : 130} y1={186 + i * 24} y2={186 + i * 24} stroke="#9AA59F" strokeWidth={6} strokeLinecap="round" />)}
    <Txt x={-108} y={-118} s={104} c={AC}>{n}</Txt>
    <g transform="translate(30 60)">{children}</g>
    <rect x={-88} y={-298} width={176} height={76} rx={16} fill="#C9D3D8" stroke={L} strokeWidth={8} />
    <rect x={-88} y={-298} width={176} height={76} rx={16} fill="url(#abLata)" />
    <circle cx={0} cy={-300} r={17} fill="none" stroke={L} strokeWidth={8} />
  </g>
);

// Lupa de cobre sobre la cinta métrica: la raya roja y la marca del principio coinciden
const Lupa: React.FC<{x: number; y: number; t: number; ok: number}> = ({x, y, t, ok}) => (
  <g transform={`translate(${x} ${y})`}>
    <line x1={60} y1={60} x2={130} y2={150} stroke={L} strokeWidth={34} strokeLinecap="round" />
    <line x1={60} y1={60} x2={130} y2={150} stroke="#B46A30" strokeWidth={22} strokeLinecap="round" />
    <clipPath id="abLupa"><circle r={92} /></clipPath>
    <circle r={92} fill="#F4D03F" />
    <g clipPath="url(#abLupa)">
      {Array.from({length: 15}, (_, i) => <line key={i} x1={-140 + i * 20} x2={-140 + i * 20} y1={-90} y2={i % 5 === 0 ? -20 : -50} stroke={L} strokeWidth={i % 5 === 0 ? 7 : 4} />)}
      <rect x={-100} y={20} width={200} height={80} fill="#E8B830" />
      <line x1={-3} x2={-3} y1={-100} y2={100} stroke="#fff" strokeWidth={14} strokeDasharray="16 12" opacity={0.9} />
      <line x1={0} x2={0} y1={-100} y2={100} stroke={ROJO} strokeWidth={8} />
      <path d="M-70 -70 Q-40 -96 0 -96" stroke="#fff" strokeWidth={12} fill="none" opacity={0.5} strokeLinecap="round" />
    </g>
    {ok > 0 ? <circle r={92 + (1 - ok) * 40} fill="none" stroke={AC} strokeWidth={12} opacity={ok} /> : null}
    <circle r={92} fill="none" stroke="url(#abCobreV)" strokeWidth={20} />
    <circle r={102} fill="none" stroke={L} strokeWidth={6} />
    <circle r={82} fill="none" stroke={L} strokeWidth={5} />
    <circle cx={-30 + Math.sin(t * 2) * 4} cy={-40} r={10} fill="#fff" opacity={0.6} />
  </g>
);

// Probeta de cristal con boya dentro (nivel de grasa de una zona)
const Probeta: React.FC<{x: number; y0: number; y1: number; nivel: number; t: number; texto: string; brillo?: number; ojos?: number; sorpresa?: number; parpadeo?: number; mira?: number}> = ({x, y0, y1, nivel, t, texto, brillo = 0, ojos = 0, sorpresa = 0, parpadeo = 0, mira = 0}) => {
  const id = `abPr${texto}`;
  return (
    <g transform={`translate(${x} 0)`}>
      {brillo > 0 ? <rect x={-126} y={y0 - 20} width={252} height={y1 - y0 + 40} rx={30} fill="none" stroke={AC} strokeWidth={16} opacity={brillo} /> : null}
      <rect x={-106} y={y0} width={212} height={y1 - y0} rx={18} fill="#0E2A20" opacity={0.55} />
      <clipPath id={id}><rect x={-100} y={y0} width={200} height={y1 - y0} rx={14} /></clipPath>
      <g clipPath={`url(#${id})`}>
        <rect x={-102} y={nivel} width={204} height={y1 - nivel + 10} fill="url(#abAgua)" />
        <path d={`M-102 ${nivel} Q-50 ${nivel - 8 + Math.sin(t * 4) * 5} 0 ${nivel} T102 ${nivel}`} stroke="#FFE6A0" strokeWidth={8} fill="none" />
        {Array.from({length: 5}, (_, i) => { const q = (t * 0.5 + rnd(i, x)) % 1; return <circle key={i} cx={-50 + rnd(i, 2) * 100} cy={lerp(y1 - 10, nivel + 10, q)} r={5} fill="none" stroke="#FFE6A0" strokeWidth={3} opacity={1 - q} />; })}
        <Boya x={0} y={nivel + 6} s={0.96} texto={texto} t={t} ojos={ojos} sorpresa={sorpresa} parpadeo={parpadeo} mira={mira} r={Math.sin(t * 2 + x) * 3} />
        <rect x={-102} y={nivel} width={204} height={y1 - nivel + 10} fill="#E8961F" opacity={0.35} />
      </g>
      {Array.from({length: 9}, (_, i) => <line key={i} x1={74} x2={i % 2 ? 88 : 96} y1={y0 + 60 + i * ((y1 - y0 - 120) / 8)} y2={y0 + 60 + i * ((y1 - y0 - 120) / 8)} stroke="#fff" strokeWidth={4} opacity={0.6} />)}
      <rect x={-100} y={y0} width={200} height={y1 - y0} rx={14} fill="url(#abVidrio)" stroke={L} strokeWidth={7} />
      <rect x={-120} y={y0 - 34} width={240} height={46} rx={12} fill="url(#abCobre)" stroke={L} strokeWidth={7} />
      <rect x={-120} y={y1 - 12} width={240} height={46} rx={12} fill="url(#abCobre)" stroke={L} strokeWidth={7} />
      <rect x={-18} y={y1 + 34} width={36} height={120} fill="url(#abCobreV)" stroke={L} strokeWidth={6} />
    </g>
  );
};

// Icono de comida para la pantalla del plan
const Icono: React.FC<{tipo: number}> = ({tipo}) => (
  <g>
    <circle r={56} fill="#FFF3D6" stroke={L} strokeWidth={6} />
    {tipo === 0 ? <g><path d="M-38 -4 L38 -4 Q34 34 0 36 Q-34 34 -38 -4 Z" fill="#fff" stroke={L} strokeWidth={5} /><circle cx={-14} cy={-12} r={9} fill={ROJO} stroke={L} strokeWidth={3} /><circle cx={8} cy={-14} r={9} fill="#5B3A8C" stroke={L} strokeWidth={3} /><circle cx={22} cy={-8} r={7} fill="#F2B544" stroke={L} strokeWidth={3} /></g>
      : tipo === 1 ? <g><ellipse rx={40} ry={26} fill="#fff" stroke={L} strokeWidth={5} /><path d="M-24 -6 Q-6 -20 10 -6 Q-6 8 -24 -6 Z" fill="#C8743A" stroke={L} strokeWidth={3} /><circle cx={18} cy={6} r={10} fill="#5FAE5A" stroke={L} strokeWidth={3} /></g>
      : tipo === 2 ? <g><circle cx={0} cy={6} r={28} fill={ROJO} stroke={L} strokeWidth={5} /><path d="M0 -22 Q6 -36 18 -34" stroke={L} strokeWidth={5} fill="none" /><ellipse cx={14} cy={-30} rx={10} ry={5} fill="#5FAE5A" /></g>
      : <g><path d="M-36 -8 L36 -8 L30 28 L-30 28 Z" fill="#3B5A8C" stroke={L} strokeWidth={5} strokeLinejoin="round" /><path d="M-20 -18 Q-14 -30 -20 -40 M0 -18 Q6 -30 0 -40 M20 -18 Q26 -30 20 -40" stroke="#fff" strokeWidth={4} fill="none" opacity={0.8} /></g>}
  </g>
);

// ════════════════════════════════════════════════════════════════════════════════════════
// e0 · Gancho: el juguete hace abdominales a toda velocidad en el borde de la bañera; la boya «BARRIGA» no se mueve
const PlanoGancho: React.FC<{t: number; q?: number; pulso?: number}> = ({t, q = 1, pulso = 0}) => {
  const up = vaiven(t, 2.4);
  const clic = up > 0.9 ? (up - 0.9) * 10 : 0;
  return (
    <g>
      <Bano t={t} />
      <Tuberia t={t} y={915} />
      <Espejo id="g" x={64} y={512} w={330} h={330} t={t} vaho={0.42}>
        <path d="M100 118 C100 44 232 44 232 118 C232 178 168 180 168 232 L168 252" stroke="#fff" strokeWidth={30} fill="none" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="520" strokeDashoffset={520 * (1 - q)} opacity={0.9} />
        {q > 0.97 ? <circle cx={168} cy={296} r={19} fill="#fff" opacity={0.9} /> : null}
        {q > 0.5 ? [0, 1].map((i) => <rect key={i} x={i ? 226 : 94} y={120 + i * 20} width={9} height={40 + ((t * 30) % 60) * (q - 0.5) * 2} rx={4.5} fill="#fff" opacity={0.55} />) : null}
      </Espejo>
      <Rodillos id="g" x={846} y={792} t={t} n={3} s={0.86} modo="gira" vel={2.2} golpeo={clic} />
      <path d={`M846 872 Q846 960 760 1010`} stroke={L} strokeWidth={12} fill="none" />
      <path d={`M846 872 Q846 960 760 1010`} stroke="#C8743A" strokeWidth={6} fill="none" />
      <Arcos x={560} y={1048} r={500} t={t} a1={172} a2={108} o={0.5 + 0.5 * Math.sin(t * 15)} />
      <Juguete x={560} y={1050} s={1.45} {...poseAbd(up)} pD={[128, 50]} pA={[136, 52]} cuerda={t * 16} ojos={up > 0.75 ? 'cerrados' : 'abiertos'} boca={up > 0.55 ? 'grito' : 'seria'} cejas={-0.6} mira={{x: 0.9, y: 0.5}} />
      <Banera id="g0" t={t} x0={-160} x1={1260} yRim={1080} yBot={1800} nivel={1290} patas={false}>
        <Boya x={740} y={1322} s={1.8} texto="BARRIGA" t={t} cinta={1} brillo={pulso} />
      </Banera>
    </g>
  );
};

const EscGancho: React.FC<E> = ({t, d, c}) => {
  const tB = c('barriga'), tA = c('abdominales');
  return (
    <>
      <BDefs />
      <Cam z={lerp(1.05, 1.0, easeOut(prog(t, 0, d))) + golpe(t, tA, 0.3) * 0.015} fx={lerp(560, 545, prog(t, 0, d))} fy={lerp(980, 962, prog(t, 0, d))}>
        <PlanoGancho t={t} q={ease(prog(t, 0.15, 1.5))} pulso={golpe(t, tB, 0.7)} />
      </Cam>
      <Vineta />
    </>
  );
};

// e1 · Golpe: dos portapapeles caen y se cuelgan de los azulejos; sello «A PRUEBA»
const EscEstudios: React.FC<E> = ({t, d, c}) => {
  const t1 = c('Dos'), t2 = c('estudios'), tP = c('prueba');
  const caida = (t0: number) => {
    const q = prog(t, t0 - 0.12, t0 + 0.16);
    return {o: clamp(q * 3), dy: lerp(-110, 0, easeIn(q)), sw: golpe(t, t0 + 0.16, 1.4) * Math.sin((t - t0) * 13) * 11};
  };
  const a = caida(t1), b = caida(t2);
  const up = vaiven(t, 2.0), push = vaiven(t, 1.6);
  return (
    <>
      <BDefs />
      <Cam z={lerp(1.08, 1.0, easeOut(prog(t, 0, 0.6))) * (1 + golpe(t, tP, 0.3) * 0.03)} fx={540} fy={lerp(990, 960, ease(prog(t, 0, d)))}>
        <Bano t={t} />
        <Tuberia t={t} y={1330} />
        {[290, 790].map((x, i) => <g key={i}><circle cx={x} cy={566} r={13} fill="#C8743A" stroke={L} strokeWidth={6} /><circle cx={x - 3} cy={563} r={4} fill="#FFE0C2" /></g>)}
        <Portapapeles x={290} y={866 + a.dy} r={-3 + a.sw} n="1" o={a.o}>
          <Juguete x={20} y={150} s={0.4} {...poseAbd(up)} cuerda={t * 10} />
          <path d="M-120 210 L160 210" stroke="#C4C4BA" strokeWidth={10} strokeLinecap="round" />
        </Portapapeles>
        <Portapapeles x={790} y={866 + b.dy} r={3 + b.sw} n="2" o={b.o}>
          <Juguete x={-60} y={110} s={0.4} col={AZUL} inc={-8} pA={[92, 0]} pD={[lerp(122, 94, push), lerp(42, 94, push)]} bA={[10, 30]} bD={[-6, 22]} lazo cuerda={t * 10} />
          <rect x={60 + push * 40} y={40} width={16} height={140} rx={6} fill="#8E9AA0" stroke={L} strokeWidth={4} />
        </Portapapeles>
        <Banera id="e1" t={t} x0={-160} x1={1260} yRim={1450} yBot={2100} nivel={1580} patas={false} />
        <Sello t={t} t0={tP - 0.05} x={540} y={1200} texto="A PRUEBA" color={AC} tinta="#fff" r={-8} s={1.45} />
      </Cam>
      <Vineta />
    </>
  );
};

// e2 · Seis semanas, cinco días por semana: el calendario se llena y la cinta de «BARRIGA» marca lo mismo
const EscSeisSemanas: React.FC<E> = ({t, d, c}) => {
  const tS = c('Seis'), tCi = c('cinco'), tPor = c('por'), tG = c('grasa'), tB = c('barriga'), tNo = c('no'), tCa = c('cambió');
  const fin = tPor + 0.4;
  const marca = (i: number) => lerp(tS + 0.12, fin, i / 29);
  const up = vaiven(t, 2.1);
  const pan = ease(prog(t, tG - 0.5, tG + 0.3));
  const colX = (i: number) => 150 + (i + 0.5) * (780 / 7);
  const dias = ['L', 'M', 'X', 'J', 'V', 'S', 'D'];
  const pulsoDias = prog(t, tCi - 0.1, tCi + 0.15) * (1 - prog(t, tG - 0.2, tG));
  return (
    <>
      <BDefs />
      <Cam z={lerp(1.04, 1.0, prog(t, 0, tG)) + pan * 0.04} fx={lerp(540, 600, pan)} fy={lerp(955, 1010, pan)}>
        <Bano t={t} />
        <Tuberia t={t} y={1060} />
        <g transform={`rotate(${Math.sin(t * 1.2) * 0.6} 540 470)`}>
          <rect x={160} y={492} width={780} height={520} rx={18} fill="#04130D" opacity={0.3} />
          <rect x={150} y={480} width={780} height={520} rx={18} fill={K.crema} stroke={L} strokeWidth={8} />
          <rect x={150} y={480} width={780} height={92} rx={18} fill={AC} stroke={L} strokeWidth={8} />
          <Txt x={540} y={546} s={62} c="#fff">6 SEMANAS</Txt>
          {Array.from({length: 8}, (_, i) => <rect key={i} x={196 + i * 98} y={466} width={14} height={34} rx={7} fill="#C9D3D8" stroke={L} strokeWidth={4} />)}
          {dias.map((dd, i) => (
            <g key={i}>
              {i < 5 && pulsoDias > 0 ? <circle cx={colX(i)} cy={606} r={30 * back(pulsoDias)} fill={AC} opacity={0.35} /> : null}
              <Txt x={colX(i)} y={620} s={40} c={i < 5 ? L : '#9AA59F'}>{dd}</Txt>
            </g>
          ))}
          {Array.from({length: 7}, (_, i) => <line key={i} x1={150} x2={930} y1={642 + i * 59} y2={642 + i * 59} stroke="#C9C2AE" strokeWidth={3} />)}
          {Array.from({length: 6}, (_, i) => <line key={i} x1={150 + (i + 1) * (780 / 7)} x2={150 + (i + 1) * (780 / 7)} y1={642} y2={996} stroke="#C9C2AE" strokeWidth={3} />)}
          {Array.from({length: 30}, (_, i) => {
            const row = Math.floor(i / 5), col = i % 5, q = prog(t, marca(i), marca(i) + 0.1);
            if (q <= 0) return null;
            const cx = colX(col), cy = 672 + row * 59;
            return (
              <g key={i}>
                <line x1={cx - 20} y1={cy - 20} x2={lerp(cx - 20, cx + 20, clamp(q * 2))} y2={lerp(cy - 20, cy + 20, clamp(q * 2))} stroke={ROJO} strokeWidth={9} strokeLinecap="round" />
                {q > 0.5 ? <line x1={cx + 20} y1={cy - 20} x2={lerp(cx + 20, cx - 20, clamp(q * 2 - 1))} y2={lerp(cy - 20, cy + 20, clamp(q * 2 - 1))} stroke={ROJO} strokeWidth={9} strokeLinecap="round" /> : null}
              </g>
            );
          })}
        </g>
        <Juguete x={400} y={1150} s={1.05} {...poseAbd(up)} pD={[128, 50]} pA={[136, 52]} cuerda={t * 14} ojos={up > 0.75 ? 'cerrados' : 'abiertos'} boca={up > 0.55 ? 'grito' : 'seria'} cejas={-0.6} mira={{x: 0.9, y: 0.4}} />
        <Arcos x={400} y={1150} r={360} t={t} a1={172} a2={112} o={0.45} />
        <Banera id="e2" t={t} x0={-160} x1={1260} yRim={1178} yBot={1900} nivel={1300} patas={false}>
          <Boya x={800} y={1296} s={1.3} texto="BARRIGA" t={t} cinta={1} brillo={golpe(t, tB, 0.7)} />
          <g transform={`translate(560 1270) scale(${0.9 * back(prog(t, tB - 0.2, tB + 0.1))}) translate(-560 -1270)`}>
            <Lupa x={560} y={1270} t={t} ok={golpe(t, tCa, 0.7)} />
          </g>
        </Banera>
        <Sello t={t} t0={tNo - 0.05} x={700} y={1090} texto="SIN CAMBIO" color={K.crema} r={-6} s={1.25} />
      </Cam>
      <Vineta />
      <FuenteG y={1426} l1="Vispute et al.," l2="J Strength Cond Res, 2011" k={prog(t, tG - 0.2, tG + 0.15)} />
    </>
  );
};

// e3 · Otro estudio: el juguete azul empuja una prensa diminuta con UNA pierna; doce hojas de calendario vuelan
const EscUnaPierna: React.FC<E> = ({t, d, c}) => {
  const tO = c('otro'), tSo = c('sola'), tPi = c('pierna'), tDu = c('durante'), tDo = c('doce');
  const push = vaiven(t, 1.5);
  const a = lerp(122, 94, push), b = lerp(42, 94, push);
  const F = sumP(pt(a, MUSLO), pt(b, TIBIA));
  const S = 1.3, hx = 300, hy = 1170;
  const pieX = hx + S * (F.x + 68), pieY = hy + S * F.y;
  const hoja = (i: number) => lerp(tDu - 0.05, d - 0.3, i / 11);
  const quedan = 12 - Array.from({length: 12}, (_, i) => i).filter((i) => t >= hoja(i)).length;
  return (
    <>
      <BDefs />
      <Cam z={lerp(1.06, 1.0, easeOut(prog(t, 0, d)))} fx={lerp(600, 560, prog(t, 0, d))} fy={990}>
        <Bano t={t} suelo={1500} />
        <Tuberia t={t} y={930} x0={-200} x1={600} />
        <g transform="translate(800 0)">
          <rect x={-150} y={500} width={300} height={330} rx={16} fill="#04130D" opacity={0.3} transform="translate(10 12)" />
          <rect x={-150} y={500} width={300} height={330} rx={16} fill="#E9E0CC" stroke={L} strokeWidth={8} />
          <rect x={-150} y={500} width={300} height={84} rx={16} fill={AZUL} stroke={L} strokeWidth={8} />
          {t > tDo - 0.1 ? <g transform={`translate(0 558) scale(${back(prog(t, tDo - 0.1, tDo + 0.15))})`}><Txt x={0} y={0} s={46} c="#fff">12 SEMANAS</Txt></g> : null}
          {Array.from({length: Math.max(1, quedan)}, (_, i) => <rect key={i} x={-130} y={600 + i * 1.5} width={260} height={210} fill={i % 2 ? '#F7F1E2' : '#EFE6D2'} stroke="#B9AE98" strokeWidth={2} />)}
          {[0, 1, 2, 3].map((i) => <line key={i} x1={-100} x2={i === 3 ? 20 : 100} y1={650 + i * 40} y2={650 + i * 40} stroke="#9AA59F" strokeWidth={8} strokeLinecap="round" />)}
        </g>
        {Array.from({length: 12}, (_, i) => {
          const q = prog(t, hoja(i), hoja(i) + 0.7);
          if (q <= 0 || q >= 1) return null;
          const x = lerp(800, 160 + rnd(i) * 260, easeOut(q)), y = lerp(705, 900 + rnd(i, 2) * 260, q * q);
          return <g key={i} transform={`translate(${x} ${y}) rotate(${q * (300 + rnd(i, 3) * 200)}) scale(${1 - q * 0.3})`} opacity={1 - q * 0.6}><rect x={-120} y={-100} width={240} height={200} fill="#F7F1E2" stroke={L} strokeWidth={5} /><line x1={-80} x2={80} y1={-30} y2={-30} stroke="#9AA59F" strokeWidth={7} /><line x1={-80} x2={40} y1={10} y2={10} stroke="#9AA59F" strokeWidth={7} /></g>;
        })}
        <rect x={180} y={1206} width={250} height={40} rx={14} fill="#7A4A22" stroke={L} strokeWidth={8} />
        {[200, 400].map((x, i) => <rect key={i} x={x} y={1240} width={22} height={260} fill="#5E3D2E" stroke={L} strokeWidth={6} />)}
        <rect x={480} y={1330} width={460} height={44} rx={12} fill="url(#abCobre)" stroke={L} strokeWidth={8} />
        {[520, 880].map((x, i) => <rect key={i} x={x} y={1370} width={26} height={130} fill="#6E3414" stroke={L} strokeWidth={6} />)}
        <g transform={`translate(${pieX + 30} 0)`}>
          <rect x={-8} y={1100} width={34} height={236} rx={8} fill="#C9D3D8" stroke={L} strokeWidth={7} />
          <rect x={-8} y={1100} width={34} height={236} rx={8} fill="url(#abLata)" />
          <circle cx={9} cy={1338} r={14} fill={L} />
          <line x1={26} y1={1200} x2={860 - pieX - 30} y2={1200} stroke={L} strokeWidth={6} />
        </g>
        {[0, 1, 2, 3].map((i) => <rect key={i} x={836} y={1280 - i * 52 - push * 70} width={90} height={46} rx={12} fill="url(#abCorcho)" stroke={L} strokeWidth={6} />)}
        <rect x={826} y={1040} width={12} height={290} fill="#8E9AA0" stroke={L} strokeWidth={4} />
        <Juguete x={hx} y={hy} s={S} col={AZUL} inc={-8} pA={[92, 2]} pD={[a, b]} bA={[8, 26]} bD={[-6, 18]} lazo marca={prog(t, tSo - 0.1, tSo + 0.2) * (0.7 + 0.3 * Math.sin(t * 10))} cuerda={t * 12} mira={{x: 1, y: 0.7}} boca={push > 0.7 ? 'grito' : 'seria'} cejas={-0.7} ojos={push > 0.85 ? 'cerrados' : 'abiertos'} cabeza={6} />
        {golpe(t, tPi, 0.6) > 0 ? <circle cx={pieX} cy={pieY} r={60 + (1 - golpe(t, tPi, 0.6)) * 80} fill="none" stroke={AC} strokeWidth={10} opacity={golpe(t, tPi, 0.6)} /> : null}
      </Cam>
      <Vineta />
      <FuenteG y={1426} l1="Ramírez-Campillo et al.," l2="J Strength Cond Res, 2013" k={prog(t, tO + 0.1, tO + 0.4)} />
    </>
  );
};

// e4 · Giro: en las probetas, «PIERNA» no baja (parpadea); «BRAZOS» y «TRONCO» sí. El juguete se rasca la cabeza
const EscBoyas: React.FC<E> = ({t, d, c}) => {
  const tP = c('pierna'), tNo = c('no'), tPe = c('perdió'), tPer = c('perdieron'), tBr = c('brazos'), tTr = c('tronco');
  const nB = lerp(720, 1090, ease(prog(t, tBr - 0.35, tBr + 0.7)));
  const nT = lerp(720, 1090, ease(prog(t, tTr - 0.4, tTr + 0.55)));
  const nP = 720 + Math.sin(t * 3) * 3;
  const rasca = prog(t, tPer - 0.2, tPer + 0.1);
  const parp = t > tPe + 0.2 && t < tPe + 0.34 ? 1 : t > tTr + 0.2 && t < tTr + 0.32 ? 1 : 0;
  const gotas = (x: number, t0: number) => Array.from({length: 6}, (_, i) => { const q = ((t - t0) * 1.6 + i / 6) % 1; return t > t0 && t < t0 + 1.4 ? <circle key={i} cx={x} cy={lerp(1390, 1520, q)} r={9} fill="#F7B733" stroke={L} strokeWidth={3} opacity={1 - q} /> : null; });
  return (
    <>
      <BDefs />
      <Cam z={lerp(1.07, 1.0, easeOut(prog(t, 0, 0.6))) * lerp(1, 1.03, prog(t, 0.6, d))} fx={560} fy={lerp(990, 975, prog(t, 0, d))}>
        <Bano t={t} />
        <Tuberia t={t} y={1440} grosor={46} ventana flujo={prog(t, tBr, tTr)} />
        {gotas(600, tBr)}{gotas(825, tTr)}
        <Probeta x={375} y0={560} y1={1340} nivel={nP} t={t} texto="PIERNA" brillo={golpe(t, tP, 0.8)} ojos={1} sorpresa={prog(t, tNo - 0.1, tNo + 0.1)} parpadeo={parp} mira={lerp(0, 1, prog(t, tBr - 0.2, tBr + 0.1)) - 0.4 * prog(t, tPer - 0.3, tPer)} />
        <Probeta x={600} y0={560} y1={1340} nivel={nB} t={t} texto="BRAZOS" brillo={golpe(t, tBr, 0.6)} />
        <Probeta x={825} y0={560} y1={1340} nivel={nT} t={t} texto="TRONCO" brillo={golpe(t, tTr, 0.6)} />
        {[0, 1].map((i) => { const k = prog(t, (i ? tTr : tBr) + 0.1, (i ? tTr : tBr) + 0.35); return k > 0 ? <g key={i} transform={`translate(${600 + i * 225} ${lerp(720, 600, k)})`} opacity={k * (1 - prog(t, d - 0.3, d))}><path d="M-22 -30 L22 -30 L22 10 L44 10 L0 54 L-44 10 L-22 10 Z" fill={AC} stroke={L} strokeWidth={6} strokeLinejoin="round" /></g> : null; })}
        <Juguete x={140} y={1250} s={1.08} col={AZUL} pA={[4, 0]} pD={[-6, -2]} lazo marca={0.6 + 0.3 * Math.sin(t * 6)} bA={[14, 30]} bD={rasca > 0 ? [lerp(20, 168, rasca), lerp(20, 222 + Math.sin(t * 22) * 22, rasca)] : [-14, 20]} cuerda={t * 6} cabeza={lerp(16, -4, prog(t, tNo, tNo + 0.3)) + rasca * 8} mira={rasca > 0 ? {x: 1, y: -0.2} : {x: 0.6, y: 1}} ojos={t > tNo && t < tPer ? 'grandes' : 'abiertos'} boca={rasca > 0 ? 'o' : 'seria'} cejas={rasca > 0 ? 0.9 : 0} />
        {rasca > 0 ? <g transform={`translate(250 ${730 + Math.sin(t * 5) * 8}) scale(${back(rasca)})`}><Txt x={0} y={0} s={110} c={K.crema}>?</Txt></g> : null}
      </Cam>
      <Vineta />
    </>
  );
};

// e5 · Por dentro del juguete: el músculo trabaja, intenta morder la grasa de encima y no llega; la grasa sale de TODAS partes por la tubería de cobre
const EscCorte: React.FC<E> = ({t, d, c}) => {
  const tM = c('músculo'), tNo = c('no'), tCo = c('come'), tG = c('grasa'), tEn = c('encima');
  const pul = vaiven(t, 2.4);
  const muerde = ease(prog(t, tCo - 0.3, tCo + 0.05)) * (1 - ease(prog(t, tCo + 0.4, tCo + 0.7)));
  const niega = golpe(t, tNo, 0.6) * Math.sin(t * 30) * 6;
  const sale = prog(t, tG - 0.1, d);
  const yF = lerp(810, 770, sale);
  const origen = (i: number): P => (i < 18 ? {x: 110 + (i / 17) * 860, y: 590 + rnd(i, 2) * 150} : i < 24 ? {x: 30 + rnd(i) * 80, y: 860 + (i - 18) * 70} : {x: 970 + rnd(i) * 80, y: 860 + (i - 24) * 70});
  const gota = (i: number) => {
    const ts = tG - 0.1 + rnd(i, 4) * 0.8, q = prog(t, ts, ts + 1.0);
    if (q <= 0 || q >= 1) return null;
    const o = origen(i), cx = o.x < 540 ? 135 : 945;
    const p = q < 0.4 ? lerpP(o, {x: cx, y: Math.max(o.y, 820)}, ease(q / 0.4)) : lerpP({x: cx, y: Math.max(o.y, 820)}, {x: cx + (o.x < 540 ? 60 : -60), y: 1400}, ease((q - 0.4) / 0.6));
    return <path key={i} d="M0 -18 C8 -6 14 2 14 8 A14 14 0 0 1 -14 8 C-14 2 -8 -6 0 -18 Z" transform={`translate(${p.x} ${p.y}) scale(1.9)`} fill="#F7B733" stroke={L} strokeWidth={4} />;
  };
  return (
    <>
      <BDefs />
      <Cam z={lerp(1.08, 1.0, easeOut(prog(t, 0, 0.5)))} fx={540} fy={lerp(980, 960, prog(t, 0, d))}>
        <rect x={-300} y={-300} width={1680} height={2520} fill="url(#abCorte)" />
        <rect x={-300} y={450} width={1680} height={86} fill={ROJO} stroke={L} strokeWidth={9} />
        <rect x={-300} y={472} width={1680} height={22} fill={K.crema} />
        <rect x={-300} y={450} width={1680} height={86} fill="url(#abLata)" opacity={0.5} />
        {Array.from({length: 9}, (_, i) => <circle key={i} cx={20 + i * 130} cy={516} r={7} fill="#FFE2C8" stroke={L} strokeWidth={3} />)}
        <path d={`M-300 536 L1380 536 L1380 ${yF} ` + Array.from({length: 18}, (_, i) => `L${1380 - i * 100} ${yF + Math.sin(i * 1.3 + t * 2) * 14}`).join(' ') + ' Z'} fill="url(#abGrasa)" stroke={L} strokeWidth={8} />
        {Array.from({length: 26}, (_, i) => <circle key={i} cx={40 + (i % 13) * 82 + (i > 12 ? 40 : 0)} cy={(i > 12 ? 690 : 600) + Math.sin(t * 2 + i) * 4} r={30 - sale * 4} fill="#FFE9A8" stroke="#E39A2A" strokeWidth={4} opacity={0.8} />)}
        {[[-60, 100], [980, 1140]].map(([a0, a1], j) => <rect key={j} x={a0 + (j ? sale * 30 : 0)} y={830} width={a1 - a0 - sale * 30} height={500} rx={40} fill="url(#abGrasa)" stroke={L} strokeWidth={8} />)}
        <Tuberia t={t} y={1420} x0={-200} x1={1280} grosor={90} ventana flujo={sale} />
        {Array.from({length: 30}, (_, i) => gota(i))}
        <g transform={`translate(540 1040) rotate(${niega}) scale(${1 - pul * 0.05} ${1 + pul * 0.05})`}>
          <path d="M-370 -40 C-370 -170 -200 -200 0 -200 C200 -200 370 -170 370 -40 L370 40 C370 170 200 200 0 200 C-200 200 -370 170 -370 40 Z" fill="url(#abMusculo)" stroke={L} strokeWidth={10} />
          {Array.from({length: 7}, (_, i) => <path key={i} d={`M-330 ${-130 + i * 44} Q0 ${-150 + i * 44 + pul * 12} 330 ${-130 + i * 44}`} stroke="#FF9C94" strokeWidth={7} fill="none" opacity={0.55} strokeDasharray="60 26" strokeDashoffset={t * 120 * (i % 2 ? 1 : -1)} />)}
          <path d={`M-150 ${-200 - muerde * 30} Q0 ${-260 - muerde * 70} 150 ${-200 - muerde * 30}`} fill="url(#abMusculo)" stroke={L} strokeWidth={10} opacity={muerde > 0.02 ? 1 : 0} />
          {[-80, 80].map((ex, i) => <g key={i}><ellipse cx={ex} cy={-40} rx={34} ry={38} fill="#fff" stroke={L} strokeWidth={7} /><circle cx={ex + 4} cy={-52 - muerde * 10} r={15} fill={L} /><path d={`M${ex - 34} ${-96 - (i ? 1 : -1) * 6 - muerde * 6} L${ex + 34} ${-96 + (i ? 1 : -1) * 6 - muerde * 6}`} stroke={L} strokeWidth={9} strokeLinecap="round" /></g>)}
          <g transform={`translate(0 ${60 - muerde * 210})`}>
            <ellipse rx={60 + muerde * 20} ry={12 + muerde * 46} fill="#4A0A12" stroke={L} strokeWidth={7} />
            {muerde > 0.3 ? [-30, 0, 30].map((tx) => <path key={tx} d={`M${tx - 10} ${-8 - muerde * 40} L${tx} ${8 - muerde * 30} L${tx + 10} ${-8 - muerde * 40} Z`} fill="#fff" />) : null}
          </g>
          {golpe(t, tCo + 0.45, 0.6) > 0 ? <path d="M200 -150 C214 -126 220 -116 220 -104 A20 20 0 0 1 180 -104 C180 -116 186 -126 200 -150 Z" fill="#9FD8FF" stroke={L} strokeWidth={5} transform={`translate(0 ${(1 - golpe(t, tCo + 0.45, 0.6)) * 60})`} /> : null}
        </g>
        {golpe(t, tM, 0.5) > 0 ? <ellipse cx={540} cy={1040} rx={400 + (1 - golpe(t, tM, 0.5)) * 60} ry={230} fill="none" stroke={AC} strokeWidth={12} opacity={golpe(t, tM, 0.5)} /> : null}
        {t > tEn - 0.2 ? <g transform={`translate(540 ${lerp(760, 690, ease(prog(t, tEn - 0.2, tEn + 0.2)))})`} opacity={prog(t, tEn - 0.2, tEn)}><path d="M0 -40 L30 0 L12 0 L12 40 L-12 40 L-12 0 L-30 0 Z" fill={AC} stroke={L} strokeWidth={6} strokeLinejoin="round" /></g> : null}
      </Cam>
      <Vineta />
    </>
  );
};

// e6 · Como una bañera: la pinza quita el tapón, remolino, y el nivel baja igual en toda: las cuatro boyas a la vez
const EscTapon: React.FC<E> = ({t, d, c}) => {
  const tBa = c('bañera'), tQu = c('quitas'), tTa = c('tapón'), tAg = c('agua'), tIg = c('igual'), tTo = c('toda');
  const extiende = ease(prog(t, 0.1, tQu + 0.1));
  const tira = ease(prog(t, tTa - 0.15, tTa + 0.25));
  const baja = ease(prog(t, tTa + 0.15, d + 0.2));
  const nivel = lerp(800, 1150, baja);
  const rem = prog(t, tTa, tTa + 0.4);
  const hx = lerp(-60, 540, extiende), hy = lerp(560, 480, tira);
  const dren = 1432 - tira * 150;
  const boyas: [number, string][] = [[196, 'BARRIGA'], [381, 'BRAZOS'], [699, 'PIERNA'], [884, 'ESPALDA']];
  const linea = prog(t, tIg - 0.25, tIg + 0.05);
  return (
    <>
      <BDefs />
      <Cam z={lerp(1.0, 1.04, ease(prog(t, 0, d))) * (1 + golpe(t, tBa, 0.3) * 0.02)} fx={540} fy={lerp(960, 1010, baja)}>
        <Bano t={t} />
        <Tuberia t={t} y={600} />
        <rect x={522} y={1470} width={36} height={400} fill="url(#abCobreV)" stroke={L} strokeWidth={6} />
        {rem > 0 ? Array.from({length: 5}, (_, i) => <circle key={i} cx={540} cy={1490 + ((t * 500 + i * 80) % 400)} r={9} fill="#F7B733" stroke={L} strokeWidth={3} />) : null}
        <Banera id="e6" t={t} x0={90} x1={990} yRim={660} yBot={1470} nivel={nivel} tapon={tira} remolino={rem * (1 - prog(t, d - 0.2, d) * 0.5)}>
          {boyas.map(([x, txt], i) => <Boya key={i} x={x} y={nivel + 8} s={0.88} texto={txt} t={t} r={Math.sin(t * 2.4 + i) * 3} brillo={golpe(t, tTo, 0.5) * 0.8} />)}
        </Banera>
        {Array.from({length: Math.max(2, Math.floor((dren - hy) / 26))}, (_, i) => { const y = hy + 30 + i * 26; return y < dren - 20 ? <ellipse key={i} cx={hx + (extiende < 1 ? 0 : 0)} cy={y} rx={i % 2 ? 4 : 9} ry={13} fill="none" stroke="#C9D3D8" strokeWidth={5} /> : null; })}
        <Pinza x0={-80} y={520} x1={hx} y1={hy} cierra={prog(t, tQu - 0.1, tQu + 0.1)} />
        {linea > 0 ? (
          <g opacity={linea}>
            <line x1={120} x2={960} y1={nivel + 6} y2={nivel + 6} stroke={AC} strokeWidth={9} strokeDasharray="30 18" strokeDashoffset={-t * 80} />
            {boyas.map(([x], i) => <path key={i} d={`M${x - 20} ${nivel - 150} L${x + 20} ${nivel - 150} L${x + 20} ${nivel - 118} L${x + 38} ${nivel - 118} L${x} ${nivel - 80} L${x - 38} ${nivel - 118} L${x - 20} ${nivel - 118} Z`} fill={AC} stroke={L} strokeWidth={5} strokeLinejoin="round" opacity={baja < 1 ? 1 : 0.5} />)}
          </g>
        ) : null}
        {golpe(t, tAg, 0.5) > 0 ? <ellipse cx={540} cy={nivel} rx={420 * (1 - golpe(t, tAg, 0.5)) + 60} ry={24} fill="none" stroke="#FFF0C0" strokeWidth={8} opacity={golpe(t, tAg, 0.5)} /> : null}
      </Cam>
      <Vineta />
    </>
  );
};

// e7 · Envíaselo: Calu (en primer plano) manda el reel a la mesilla de un amigo-juguete que hace abdominales de noche con su contador «100»
const MiniGancho: React.FC<{t: number}> = ({t}) => (
  <g>
    <rect x={-100} y={-160} width={200} height={320} fill="url(#abTiles)" />
    <rect x={-100} y={50} width={200} height={110} fill="#E9E2D2" stroke={L} strokeWidth={5} />
    <Juguete x={10} y={40} s={0.24} {...poseAbd(vaiven(t, 2.4))} cuerda={t * 16} />
    <rect x={14} y={80} width={50} height={52} rx={14} fill="url(#abCorcho)" stroke={L} strokeWidth={4} />
  </g>
);
const EscEnvia: React.FC<E> = ({t, d, c, f}) => {
  const tE = c('Envíaselo'), tAm = c('amigo'), tCi = c('cien'), tCa = c('cada');
  const t0 = tE + 0.12, t1 = tAm + 0.55;
  const llega = t >= t1;
  const up = llega ? lerp(vaiven(t1, 2.0), 1, ease(prog(t, t1, t1 + 0.3))) : vaiven(t, 2.0);
  const sorpresa = prog(t, t1 + 0.1, t1 + 0.35);
  return (
    <>
      <BDefs />
      <Cam z={lerp(1.06, 1.0, easeOut(prog(t, 0, d)))} fx={lerp(520, 560, ease(prog(t, t0, t1)))} fy={980}>
        <rect x={-300} y={-300} width={1680} height={2520} fill="url(#abNoche)" />
        {Array.from({length: 9}, (_, i) => <rect key={i} x={-60 + i * 140} y={-300} width={60} height={1400} fill="#fff" opacity={0.03} />)}
        <g transform="translate(620 470)">
          <rect x={-12} y={-12} width={324} height={264} rx={16} fill="#5E3D2E" stroke={L} strokeWidth={8} />
          <rect x={0} y={0} width={300} height={240} rx={8} fill="#0B1442" />
          {Array.from({length: 10}, (_, i) => <circle key={i} cx={20 + rnd(i) * 260} cy={20 + rnd(i, 2) * 200} r={2 + rnd(i, 3) * 3} fill="#fff" opacity={0.4 + 0.5 * Math.sin(t * 3 + i)} />)}
          <circle cx={200} cy={90} r={52} fill="url(#abLuna)" />
          <circle cx={226} cy={74} r={46} fill="#0B1442" />
          <line x1={150} y1={0} x2={150} y2={240} stroke="#5E3D2E" strokeWidth={10} /><line x1={0} y1={120} x2={300} y2={120} stroke="#5E3D2E" strokeWidth={10} />
          <path d={`M-30 -20 Q${20 + Math.sin(t * 1.5) * 8} 120 -20 270 L-60 270 L-60 -20 Z`} fill="#8C3A4A" stroke={L} strokeWidth={6} />
        </g>
        <circle cx={540} cy={700} r={420} fill="url(#abHalo)" opacity={0.35} />
        <Rodillos id="cien" x={300} y={600} t={t} n={3} s={0.95} modo="fijo" texto="100" golpeo={Math.max(golpe(t, tCi, 0.4), up > 0.92 && !llega ? (up - 0.92) * 8 : 0)} tinta={ROJO} />
        <rect x={-300} y={1000} width={1680} height={1200} fill="#141C44" />
        <line x1={-300} x2={1380} y1={1000} y2={1000} stroke={L} strokeWidth={8} />
        <ellipse cx={600} cy={1110} rx={380} ry={80} fill="#B4475A" stroke={L} strokeWidth={8} />
        {[0, 1, 2].map((i) => <ellipse key={i} cx={600} cy={1110} rx={330 - i * 90} ry={66 - i * 18} fill="none" stroke="#F2C9A0" strokeWidth={8} opacity={0.6} />)}
        <g transform="translate(860 0)">
          <rect x={-90} y={1010} width={180} height={290} rx={12} fill="#7A4A22" stroke={L} strokeWidth={8} />
          <rect x={-70} y={1080} width={140} height={60} rx={8} fill="#5E3D2E" stroke={L} strokeWidth={5} />
          <circle cx={0} cy={1110} r={8} fill={K.crema} />
          <g transform="translate(0 990) rotate(-74)"><MovilMini id="amigo" luz={golpe(t, t1, 0.7)} r={0} s={0.7} encendido={llega}>{llega ? <MiniGancho t={t} /> : null}</MovilMini></g>
        </g>
        <Juguete x={640} y={1080} s={0.95} col={NARANJA} franja="#FFE7A8" {...poseAbd(up)} pD={[128, 50]} pA={[136, 52]} cuerda={llega ? t1 * 14 : t * 14} ojos={sorpresa > 0 ? 'grandes' : up > 0.75 ? 'cerrados' : 'abiertos'} boca={sorpresa > 0 ? 'o' : up > 0.55 ? 'grito' : 'seria'} cejas={sorpresa > 0 ? 1 : -0.5} mira={sorpresa > 0 ? {x: 1, y: 0.6} : {x: 0.9, y: 0.4}} cabeza={sorpresa * -10} />
        {!llega ? <Arcos x={640} y={1080} r={330} t={t} a1={172} a2={112} o={0.4} /> : null}
        {sorpresa > 0 ? <g transform={`translate(760 ${640 + Math.sin(t * 8) * 6}) scale(${back(sorpresa)})`}><Txt x={0} y={0} s={120} c={K.ambar}>!</Txt></g> : null}
        <EnvioVuela t={t} t0={t0} t1={t1} de={{x: 420, y: 1180}} a={{x: 860, y: 990}} alto={300} s0={0.7} s1={0.4} color={AC}>
          <MiniReel id="vuela" fondo="#244C3B"><MiniGancho t={t} /></MiniReel>
        </EnvioVuela>
        <g transform="translate(150 1990) scale(1.05)">
          <CaluCuerpo frame={f} manoD={{x: 250, y: lerp(-640, -700, golpe(t, tE, 0.4))}} manoI={{x: -150, y: -420}} mira={{x: 0.7, y: t < t1 ? 0.2 : -0.2}} boca={t > tCa ? 'feliz' : 'sonrisa'} cejas={0.3} cabeza={4} enManoD={<MovilMini id="calu" luz={golpe(t, t0, 0.5)} r={-8} s={1.05} enviado={t > t0 + 0.1}><MiniGancho t={t} /></MovilMini>} />
        </g>
      </Cam>
      <Vineta />
    </>
  );
};

// e8 · Regla: el juguete cincela la tableta (los abdominales), una manta ámbar la tapa y adelgaza entera y a la vez
const EscTableta: React.FC<E> = ({t, d, c}) => {
  const tAb = c('abdominales'), tTb = c('tableta'), tTa = c('tapa'), tVa = c('va'), tCu = c('cuerpo');
  const g0 = tAb - 0.05, g1 = tTb + 0.35;
  const golpes = Array.from({length: 8}, (_, i) => lerp(g0, g1, i / 7));
  const fase = t < g0 ? 0.5 + 0.5 * Math.sin(t * 6) * 0.3 : t < g1 + 0.2 ? ((t - g0) / ((g1 - g0) / 7)) % 1 : 0;
  const golpeH = maxG(t, golpes, 0.15);
  const manta = ease(prog(t, tTa - 0.4, tTa + 0.05));
  const adel = ease(prog(t, tVa - 0.1, tCu + 0.35));
  const onza = (i: number) => prog(t, lerp(g0, g1, i / 11) - 0.05, lerp(g0, g1, i / 11) + 0.15);
  const ox = 290, oy = 560, cw = 520 / 3, ch = 740 / 4;
  const swing = t < g1 + 0.2 ? Math.sin(fase * Math.PI) : 0;
  const alegre = prog(t, tCu - 0.1, tCu + 0.2);
  return (
    <>
      <BDefs />
      <Cam z={lerp(1.05, 1.0, easeOut(prog(t, 0, 0.8))) + golpeH * 0.008} fx={540} fy={lerp(975, 960, prog(t, 0, d))}>
        <Bano t={t} />
        {[150, 930].map((x, j) => (
          <g key={j} transform={`translate(${x} 0)`}>
            <rect x={-34} y={620} width={68} height={420} rx={14} fill="#0E2A20" opacity={0.5} />
            <rect x={-28} y={lerp(700, 960, adel)} width={56} height={1030 - lerp(700, 960, adel)} rx={8} fill="url(#abAgua)" />
            <rect x={-34} y={620} width={68} height={420} rx={14} fill="url(#abVidrio)" stroke={L} strokeWidth={6} />
            <rect x={-44} y={600} width={88} height={30} rx={8} fill="url(#abCobre)" stroke={L} strokeWidth={5} />
          </g>
        ))}
        <g transform={`rotate(-4 550 930) translate(0 ${golpeH * 4})`}>
          <rect x={ox + 16} y={oy + 20} width={520} height={740} rx={28} fill="#04130D" opacity={0.4} />
          <rect x={ox} y={oy} width={520} height={740} rx={28} fill="url(#abChoc)" stroke={L} strokeWidth={10} />
          {Array.from({length: 12}, (_, i) => {
            const col = i % 3, row = Math.floor(i / 3), k = onza(i), x = ox + col * cw, y = oy + row * ch;
            return (
              <g key={i}>
                <rect x={x + 14} y={y + 14} width={cw - 28} height={ch - 28} rx={14} fill="#6E3A20" opacity={k} />
                <path d={`M${x + 18} ${y + ch - 20} L${x + 18} ${y + 22} Q${x + 18} ${y + 18} ${x + 24} ${y + 18} L${x + cw - 20} ${y + 18}`} stroke="#B9774A" strokeWidth={10} fill="none" opacity={k} strokeLinecap="round" />
                <path d={`M${x + cw - 18} ${y + 22} L${x + cw - 18} ${y + ch - 18} L${x + 22} ${y + ch - 18}`} stroke="#2E1206" strokeWidth={10} fill="none" opacity={k} strokeLinecap="round" />
                {alegre > 0 ? <path d="M0 -22 L6 -6 L22 0 L6 6 L0 22 L-6 6 L-22 0 L-6 -6 Z" transform={`translate(${x + cw / 2 + 30} ${y + 50}) scale(${alegre * (0.6 + 0.4 * Math.sin(t * 10 + i))})`} fill="#fff" /> : null}
              </g>
            );
          })}
          <path d={`M${ox} ${oy + 600} L${ox + 520} ${oy + 560} L${ox + 520} ${oy + 712} Q${ox + 520} ${oy + 740} ${ox + 492} ${oy + 740} L${ox + 28} ${oy + 740} Q${ox} ${oy + 740} ${ox} ${oy + 712} Z`} fill="#C9D3D8" stroke={L} strokeWidth={8} />
          <path d={`M${ox} ${oy + 640} L${ox + 520} ${oy + 600} L${ox + 520} ${oy + 660} L${ox} ${oy + 700} Z`} fill={AC} />
          {manta > 0 ? (
            <g transform={`translate(0 ${lerp(-80, 0, manta)})`} opacity={manta * lerp(0.97, 0.1, adel)}>
              <rect x={ox - 40} y={oy - 30 + 26 * (1 - adel) + 4} width={600} height={720} rx={60} fill="#8E4410" />
              <rect x={ox - 40 + 10 * adel} y={oy - 30 + 10 * adel} width={600 - 20 * adel} height={720 - 20 * adel - 26 * (1 - adel)} rx={60} fill="url(#abAgua)" stroke={L} strokeWidth={8} />
              {Array.from({length: 5}, (_, i) => <path key={i} d={`M${ox - 20} ${oy + 90 + i * 130} Q${ox + 260} ${oy + 60 + i * 130 + Math.sin(t * 2 + i) * 12} ${ox + 540} ${oy + 90 + i * 130}`} stroke="#FFE6A0" strokeWidth={6} fill="none" strokeDasharray="18 14" opacity={0.8} />)}
            </g>
          ) : null}
        </g>
        {adel > 0 && adel < 1 ? [[550, 500, 0], [550, 1360, 180], [210, 930, -90], [890, 930, 90]].map(([x, y, r], i) => (
          <g key={i} transform={`translate(${x} ${y}) rotate(${r}) translate(0 ${-Math.sin(adel * Math.PI) * 30})`} opacity={Math.sin(adel * Math.PI)}>
            <path d="M0 -40 L32 0 L12 0 L12 36 L-12 36 L-12 0 L-32 0 Z" fill={AC} stroke={L} strokeWidth={6} strokeLinejoin="round" />
          </g>
        )) : null}
        <Juguete x={150} y={1340} s={0.78} col={ROJO} pA={[8, 0]} pD={[-6, -2]} bA={[16, 34]} bD={t < g1 + 0.2 ? [lerp(168, 82, swing), lerp(178, 92, swing)] : alegre > 0 ? [170, 176 + Math.sin(t * 14) * 10] : [30, 60]} cuerda={t * 10} inc={t < g1 + 0.2 ? swing * 6 : 0} mira={manta > 0.5 && alegre <= 0 ? {x: 0.5, y: -0.8} : {x: 1, y: 0.2}} ojos={manta > 0.5 && manta < 1 ? 'grandes' : 'abiertos'} boca={alegre > 0 ? 'sonrisa' : manta > 0.5 ? 'o' : 'seria'} cejas={alegre > 0 ? 0.6 : -0.4} enMano={<g transform="rotate(-90)"><rect x={-8} y={-10} width={16} height={90} rx={6} fill="#8A5A2E" stroke={L} strokeWidth={5} /><rect x={-34} y={70} width={68} height={38} rx={8} fill="#8E9AA0" stroke={L} strokeWidth={6} /></g>} />
        {golpeH > 0 ? <circle cx={330} cy={1180} r={30 + (1 - golpeH) * 50} fill="none" stroke="#fff" strokeWidth={8} opacity={golpeH} /> : null}
      </Cam>
      <Vineta />
    </>
  );
};

// e9 · Problema: el grifo es lo que comes; Calu lo abre y lo cierra a ojo, el nivel sube y baja y el contador gira con interrogantes
const EscGrifo: React.FC<E> = ({t, d, c, f}) => {
  const tCu = c('cuánto'), tCo = c('comes');
  const g = 0.5 + 0.5 * Math.sin(t * 4.4 - 0.6);
  const nivel = 1300 - 70 * Math.sin(t * 4.4 - 1.9);
  const giro = g * 140;
  const asa = {x: 341 + Math.cos(rad(giro + 30)) * 50, y: 678 + Math.sin(rad(giro + 30)) * 50};
  const S = 1.0, ox = 560, oy = 1580;
  const manoI = {x: (asa.x - ox) / S, y: (asa.y - oy) / S};
  return (
    <>
      <BDefs />
      <Cam z={lerp(1.06, 1.0, easeOut(prog(t, 0, 0.6))) + golpe(t, tCo, 0.3) * 0.02} fx={lerp(480, 520, prog(t, 0, d))} fy={980}>
        <Bano t={t} />
        <Tuberia t={t} y={580} x0={300} x1={1300} />
        <path d="M760 640 L760 700 Q760 740 720 740 L400 740" stroke={L} strokeWidth={18} fill="none" />
        <path d="M760 640 L760 700 Q760 740 720 740 L400 740" stroke="#C8743A" strokeWidth={9} fill="none" />
        <Rodillos id="grifo" x={760} y={556} t={t} n={3} s={0.82} modo="interroga" vel={1.6} golpeo={golpe(t, tCu, 0.35)} />
        <g transform={`translate(${ox} ${oy}) scale(${S})`}>
          <CaluCuerpo frame={f} manoI={manoI} manoD={{x: 210 + Math.sin(t * 5) * 20, y: -520 + Math.cos(t * 5) * 16}} mira={t > tCu - 0.1 && t < tCo + 0.3 ? {x: 0.8, y: -1} : {x: -0.9, y: -0.4}} boca="o" cejas={-0.6} cabeza={-6 + Math.sin(t * 3) * 3} />
        </g>
        <Grifo x={330} y={800} giro={giro} chorro={g} t={t} largo={nivel - 892} />
        <Banera id="e9" t={t} x0={-260} x1={420} yRim={1190} yBot={1760} nivel={nivel} patas={false} />
        <g opacity={0.9}>
          <line x1={-40} x2={400} y1={nivel} y2={nivel} stroke={AC} strokeWidth={7} strokeDasharray="22 14" />
          <path d={`M440 ${nivel} l-30 -20 l0 40 Z`} fill={AC} stroke={L} strokeWidth={4} />
          {[0, 1].map((i) => { const sube = Math.cos(t * 4.4 - 1.9) < 0; return <path key={i} d={sube ? 'M0 -26 L22 4 L-22 4 Z' : 'M0 26 L22 -4 L-22 -4 Z'} transform={`translate(${120 + i * 160} ${nivel - 70})`} fill={K.crema} stroke={L} strokeWidth={5} opacity={0.85} />; })}
        </g>
      </Cam>
      <Vineta />
    </>
  );
};

// e10 · Caluru: dentro del móvil, la semana con las calorías ya contadas; el contador del grifo deja los interrogantes; Calu suelta el grifo, tranquilo
const EscCaluru: React.FC<E> = ({t, d, c, f}) => {
  const tCa = c('Caluru'), tAr = c('arma'), tSe = c('semana'), tCal = c('calorías'), tCo = c('contadas');
  const suelta = ease(prog(t, tCo - 0.1, tCo + 0.35));
  const S = 0.62, ox = 190, oy = 1560;
  const asa = {x: 256, y: 1048};
  const manoD = lerpP({x: (asa.x - ox) / S, y: (asa.y - oy) / S}, {x: 150, y: -430}, suelta);
  const filas = [
    {titulo: 'Desayuno', extra: 'kcal ✓', icono: <Icono tipo={0} />},
    {titulo: 'Comida', extra: 'kcal ✓', icono: <Icono tipo={1} />},
    {titulo: 'Merienda', extra: 'kcal ✓', icono: <Icono tipo={2} />},
    {titulo: 'Cena', extra: 'kcal ✓', icono: <Icono tipo={3} />},
  ];
  return (
    <>
      <BDefs />
      <Cam z={lerp(1.04, 1.0, easeOut(prog(t, 0, 0.6)))} fx={540} fy={970}>
        <Bano t={t} />
        <Tuberia t={t} y={700} x0={-200} x1={330} />
        <Rodillos id="ok" x={196} y={860} t={t} n={3} s={0.72} modo={t < tCo ? 'interroga' : 'ok'} vel={lerp(1.6, 0.3, prog(t, tCal, tCo))} golpeo={golpe(t, tCo, 0.35)} golpeo0={tCo} />
        <path d="M196 920 L196 990" stroke={L} strokeWidth={16} /><path d="M196 920 L196 990" stroke="#C8743A" strokeWidth={8} />
        <Grifo x={245} y={1120} s={0.6} giro={60 + Math.sin(t * 2) * 2} chorro={0.55} t={t} largo={300} />
        <Banera id="e10" t={t} x0={-300} x1={150} yRim={1360} yBot={1800} nivel={1420} patas={false} />
        <g transform={`translate(${ox} ${oy}) scale(${S})`}>
          <CaluCuerpo frame={f} manoD={manoD} manoI={{x: -160, y: -420}} mira={{x: 1, y: -0.3}} boca={suelta > 0.5 ? 'feliz' : 'sonrisa'} cejas={0.3} cabeza={suelta * 4} ojos={suelta > 0.5 && suelta < 0.95 ? 'cerrados' : 'abiertos'} />
        </g>
        <Movil id="abApp" x={648} y={985} s={0.78} r={2 + Math.sin(t * 1.5) * 0.8} entra={easeOut(prog(t, 0, 0.35))} seccion="Semana" latido={golpe(t, tCa, 0.4)} brillo={golpe(t, tCo, 0.6)}>
          <PantallaPlan t={t} tDias={tSe - 0.1} tFilas={tAr} filas={filas} hoy={2} destaca={1} tDestaca={tCo} />
        </Movil>
        {golpe(t, tCal, 0.6) > 0 ? <rect x={770} y={870} width={160} height={510} rx={20} fill="none" stroke={AC} strokeWidth={10} opacity={golpe(t, tCal, 0.6)} /> : null}
      </Cam>
      <Vineta />
    </>
  );
};

// e11 · CTA: «APP» escrito con vaho en el espejo del baño, dentro de un comentario; llega Caluru; el final vuelve al juguete del principio
const EscCTA: React.FC<E> = ({t, d, c}) => {
  const tCm = c('comenta'), tAp = c('APP'), tEn = c('envío');
  const vuelta = ease(prog(t, d - 0.45, d - 0.05));
  return (
    <>
      <BDefs />
      <Cam z={lerp(1.04, 1.0, easeOut(prog(t, 0, 0.6)))} fx={540} fy={960}>
        <Bano t={t} />
        <Espejo id="cta" x={80} y={470} w={920} h={900} t={t} vaho={0.5}>
          {Array.from({length: 8}, (_, i) => <rect key={i} x={60 + i * 110} y={680 + rnd(i) * 80} width={8} height={60 + ((t * 20 + i * 13) % 80)} rx={4} fill="#fff" opacity={0.4} />)}
        </Espejo>
        <ComentarioAPP t={t} tCom={tCm} tApp={0} tEnv={tEn} x={540} y={760} s={1.04} tema="oscuro" acento={AC} escribe={false} avatar={<g><circle cx={0} cy={-46} r={9} fill={AC} stroke={L} strokeWidth={4} /><rect x={-48} y={-40} width={96} height={80} rx={30} fill="#DCE3E6" stroke={L} strokeWidth={6} /><rect x={-42} y={-4} width={84} height={10} fill={ROJO} />{[-18, 18].map((ex) => <g key={ex}><circle cx={ex} cy={-10} r={13} fill="#fff" stroke={L} strokeWidth={4} /><circle cx={ex + 4} cy={-10} r={6} fill={L} /></g>)}<path d="M-14 20 Q0 32 14 20" stroke={L} strokeWidth={5} fill="none" strokeLinecap="round" /></g>} tarjetaPos={{x: 560, y: 1150}} tarjetaDesde="derecha" />
        <g transform={`translate(${540 - 212 * 1.04} ${760 + 80 * 1.04}) scale(1.04)`}>
          <Txt x={4} y={6} s={158} c="#9FD0FF" a="start" ls={10} o={0.45}>APP</Txt>
          <Txt x={0} y={0} s={158} c="#fff" a="start" ls={10}>APP</Txt>
          <rect x={-10 + ((t * 0.9) % 1) * 360} y={-140} width={26} height={160} fill="#fff" opacity={0.18} transform="skewX(-18)" />
        </g>
        {golpe(t, tAp, 0.5) > 0 ? <rect x={300} y={600} width={520} height={300} rx={40} fill="none" stroke={AC} strokeWidth={12} opacity={golpe(t, tAp, 0.5)} /> : null}
        <rect x={-200} y={1420} width={1480} height={60} rx={20} fill="url(#abEsmalte)" stroke={L} strokeWidth={9} />
        <Juguete x={170} y={1400} s={0.8} col={ROJO} pA={[136, 52]} pD={[128, 50]} inc={-4} bA={[16, 30]} bD={[lerp(150, 165, vaiven(t, 1.2)), lerp(140, 175, vaiven(t, 1.2))]} cuerda={t * 8} mira={{x: 0.6, y: -1}} boca="sonrisa" cejas={0.5} />
      </Cam>
      {vuelta > 0 ? (
        <g opacity={vuelta}>
          <Cam z={1.05} fx={560} fy={980}><PlanoGancho t={t - d} q={0} /></Cam>
        </g>
      ) : null}
      <Vineta />
    </>
  );
};

export const tramos: Tramo[] = [
  {de: 0, a: 0, C: EscGancho}, {de: 1, a: 1, C: EscEstudios}, {de: 2, a: 2, C: EscSeisSemanas}, {de: 3, a: 3, C: EscUnaPierna},
  {de: 4, a: 4, C: EscBoyas}, {de: 5, a: 5, C: EscCorte}, {de: 6, a: 6, C: EscTapon}, {de: 7, a: 7, C: EscEnvia},
  {de: 8, a: 8, C: EscTableta}, {de: 9, a: 9, C: EscGrifo}, {de: 10, a: 10, C: EscCaluru}, {de: 11, a: 11, C: EscCTA},
];
