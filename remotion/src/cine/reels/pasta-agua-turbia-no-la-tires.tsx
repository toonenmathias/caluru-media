import React from 'react';
import {Cam, Txt, Fuente, back, clamp, ease, easeIn, easeOut, golpe, lerp, prog, rnd, E, P, Tramo} from '../base';
import {LuzDefs, Vol, G, Sombra, Vaho, Vin, Cara, blob, Rot} from '../luz';
import {Movil, PantallaCocina, TarjetaCaluru} from '../kit';

// Reel 2026-12-24-h · «El agua turbia de la pasta: no la tires». Paleta: turquesa agua, amarillo mantequilla, rojo tomate y crema.
type Bo = 'feliz' | 'o' | 'triste' | 'risa';
const ESP = '#F7D47E', ESPO = '#D39A36', ESPL = '#FFF3C9';
const TOM = '#D93A20';

const MisDefs: React.FC = () => (
  <defs>
    <Vol id="paVEsp" b={7} s="#A06814" so={0.5} lo={0.75} e={0.6} ex={24} />
    <Vol id="paVGota" b={16} s="#8A5A06" so={0.45} lo={0.75} e={0.9} ex={30} />
    <Vol id="paVGrano" b={9} s="#4F8781" so={0.45} lo={0.85} e={0.5} ex={26} />
    <Vol id="paVTom" b={14} s="#6E1206" so={0.5} lo={0.5} e={0.85} ex={30} />
    <Vol id="paVMet" b={10} s="#22313A" so={0.55} lo={0.8} e={1.0} ex={40} />
    <Vol id="paVPiel" b={12} s="#8A4A2A" so={0.4} lo={0.4} e={0.3} ex={20} />
    <Vol id="paVTela" b={10} s="#12301A" so={0.5} lo={0.3} e={0.2} ex={16} tex={['0.05', 2]} />
    <Vol id="paVMad" b={8} s="#5A2A10" so={0.5} lo={0.5} e={0.4} ex={30} tex={['0.012 0.1', 3]} />
    <Vol id="paVPap" b={6} s="#7A6A4A" so={0.4} lo={0.6} e={0.2} ex={20} />
    <linearGradient id="paAgua" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#74E8DC" /><stop offset="0.45" stopColor="#23A8B0" /><stop offset="1" stopColor="#0A4C61" /></linearGradient>
    <linearGradient id="paTurbia" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#E4F4EC" /><stop offset="0.5" stopColor="#B6E0D6" /><stop offset="1" stopColor="#6FAAA2" /></linearGradient>
    <linearGradient id="paCapa" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFF0A0" /><stop offset="0.5" stopColor="#FFCB3C" /><stop offset="1" stopColor="#D99410" /></linearGradient>
    <G id="paOro" c={[[0, '#FFF8D0'], [0.45, '#FFD457'], [0.85, '#E9A21C'], [1, '#B87508']]} />
    <G id="paCabeza" c={[[0, '#FFF6D8', 0], [0.68, '#E8A840', 0], [1, '#A86A14', 0.6]]} />
    <G id="paAguaC" cx="45%" cy="40%" r="60%" c={[[0, '#8AF0E2'], [0.6, '#2AB0B4'], [1, '#0C5468']]} />
    <G id="paTurbiaC" cx="45%" cy="40%" r="60%" c={[[0, '#F2FBF6'], [0.6, '#C4E6DC'], [1, '#86B8B0']]} />
    <G id="paGrano"c={[[0, '#FFFFFF'], [0.6, '#F4F8F3'], [1, '#C4DCD4']]} />
    <G id="paTomG" c={[[0, '#FF8460'], [0.5, '#E23B22'], [1, '#9E1C0C']]} />
    <linearGradient id="paAcero" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#56646C" /><stop offset="0.25" stopColor="#EEF3F5" /><stop offset="0.6" stopColor="#9AA7AF" /><stop offset="1" stopColor="#46525A" /></linearGradient>
    <linearGradient id="paAceroV" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#F2F6F8" /><stop offset="0.5" stopColor="#A7B3BA" /><stop offset="1" stopColor="#56636B" /></linearGradient>
    <G id="paLlama" cx="50%" cy="75%" r="65%" c={[[0, '#F2FDFF'], [0.35, '#6FD2FF'], [0.8, '#2A5FE0', 0.6], [1, '#1A3FD0', 0]]} />
    <linearGradient id="paPared" x1="0" y1="0" x2="0.25" y2="1"><stop offset="0" stopColor="#0B2F38" /><stop offset="0.3" stopColor="#1C6468" /><stop offset="1" stopColor="#3D9A8C" /></linearGradient>
    <linearGradient id="paParedN" x1="0" y1="0" x2="0.25" y2="1"><stop offset="0" stopColor="#080F22" /><stop offset="0.35" stopColor="#14284A" /><stop offset="1" stopColor="#2A4E70" /></linearGradient>
    <linearGradient id="paRayo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFF1C4" stopOpacity="0.6" /><stop offset="1" stopColor="#FFF1C4" stopOpacity="0" /></linearGradient>
    <G id="paHalo" cx="50%" cy="50%" r="50%" c={[[0, '#FFE9A8', 0.75], [0.6, '#FFD27A', 0.25], [1, '#FFD27A', 0]]} />
    <G id="paHaloV" cx="50%" cy="50%" r="50%" c={[[0, '#B8FFD0', 0.7], [0.6, '#7CF0A0', 0.22], [1, '#7CF0A0', 0]]} />
    <linearGradient id="paMadera" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#E6AC6A" /><stop offset="1" stopColor="#9A5C2A" /></linearGradient>
    <linearGradient id="paCuchara" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#F4CB92" /><stop offset="1" stopColor="#B97A3C" /></linearGradient>
    <pattern id="paAzu" width={110} height={110} patternUnits="userSpaceOnUse"><rect width={110} height={110} fill="#1F6E6A" /><rect x={4} y={4} width={102} height={102} rx={10} fill="#2F918A" /><path d="M16 20 Q32 11 54 15" stroke="#C8F5EA" strokeWidth={5} fill="none" opacity={0.45} strokeLinecap="round" /></pattern>
    <pattern id="paAzuC" width={100} height={100} patternUnits="userSpaceOnUse"><rect width={100} height={100} fill="#B99E74" /><rect x={3} y={3} width={94} height={94} rx={8} fill="#EBDDBE" /><path d="M14 18 Q30 10 48 14" stroke="#fff" strokeWidth={5} fill="none" opacity={0.6} strokeLinecap="round" /></pattern>
    <pattern id="paCuadros" width={140} height={140} patternUnits="userSpaceOnUse"><rect width={140} height={140} fill="#FFF3DE" /><rect width={70} height={140} fill="#D9473A" opacity={0.5} /><rect width={140} height={70} fill="#D9473A" opacity={0.5} /></pattern>
    <pattern id="paBaldosa" width={160} height={160} patternUnits="userSpaceOnUse"><rect width={160} height={160} fill="#0C1418" /><rect x={5} y={5} width={150} height={150} rx={10} fill="#1E2D36" /><path d="M20 26 Q50 14 86 20" stroke="#6E8C9A" strokeWidth={5} fill="none" opacity={0.35} strokeLinecap="round" /></pattern>
    <G id="paMicro" cx="50%" cy="45%" r="62%" c={[[0, '#D8F7EF'], [0.55, '#8AD6CC'], [1, '#246F78']]} />
    <G id="paCacao" c={[[0, '#C99464'], [0.7, '#8A5530'], [1, '#5E3518']]} />
    <G id="paPlato" cx="45%" cy="40%" r="62%" c={[[0, '#FFFFFF'], [0.75, '#F2EEE5'], [1, '#C4BCAE']]} />
    <G id="paPiel" c={[[0, '#F8CDA6'], [1, '#D8936A']]} />
    <G id="paTaza" c={[[0, '#7FB2F0'], [0.7, '#3E74C8'], [1, '#22488A']]} />
    <linearGradient id="paCielo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FF9E5E" /><stop offset="0.6" stopColor="#FFD08A" /><stop offset="1" stopColor="#FFF0C4" /></linearGradient>
    <linearGradient id="paCieloN" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0A1634" /><stop offset="1" stopColor="#2C4478" /></linearGradient>
    <linearGradient id="paCrema" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2A1A10" /><stop offset="0.3" stopColor="#7A4A26" /><stop offset="1" stopColor="#E8B676" /></linearGradient>
  </defs>
);

// ═══ PIEZAS ═══
const espPts = (len: number, amp: number, fase: number, ond = 0.016) => { const p: P[] = []; for (let u = 0; u <= len; u += 18) p.push({x: u, y: amp * Math.sin(u * ond + fase) * Math.min(1, u / 90)}); return p; };
const linea = (p: P[]) => 'M' + p.map((q) => `${q.x.toFixed(1)} ${q.y.toFixed(1)}`).join(' L');

// Espagueti con carita: la cabeza en (x, y) y el cuerpo sale hacia el ángulo ang. cap = gorro de baño rojo (Espagui)
type EspP = {t: number; x: number; y: number; ang?: number; len?: number; w?: number; amp?: number; fase?: number; vel?: number; ond?: number; cap?: boolean; boca?: Bo; mx?: number; my?: number; s?: number; liso?: number; salsa?: number; solo?: 'cuerpo' | 'cara'; cs?: number; rc?: number; fil?: boolean};
const Espag: React.FC<EspP> = ({t, x, y, ang = 0, len = 480, w = 44, amp = 26, fase = 0, vel = 2.2, ond = 0.016, cap = false, boca = 'feliz', mx = 0, my = 0, s = 1, liso = 0, salsa = 0, solo, cs = 0.4, rc = 0, fil = true}) => {
  const p = espPts(len, amp, fase + t * vel, ond);
  const d = linea(p);
  const R = w * 0.95;
  const roja = salsa > 0.5;
  return (
    <g transform={`translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${s})`}>
      {solo !== 'cara' ? (
        <g transform={`rotate(${ang})`} filter={fil ? 'url(#paVEsp)' : undefined}>
          <path d={d} stroke={roja ? '#8E1E10' : ESPO} strokeWidth={w + 8} fill="none" strokeLinecap="round" strokeLinejoin="round" />
          <path d={d} stroke={ESP} strokeWidth={w} fill="none" strokeLinecap="round" strokeLinejoin="round" />
          {salsa > 0 ? <path d={d} stroke={TOM} strokeWidth={w + 4} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={salsa} /> : null}
          <path d={d} stroke={roja ? '#FFB49A' : ESPL} strokeWidth={w * 0.22} fill="none" strokeLinecap="round" strokeLinejoin="round" transform={`translate(0 ${-w * 0.22})`} opacity={0.7 + liso * 0.3} />
          {liso < 0.98 && salsa < 0.5 ? p.filter((_, i) => i % 2 === 1).map((q, i) => <circle key={i} cx={q.x + (rnd(i, 3) - 0.5) * w * 0.5} cy={q.y + (rnd(i, 5) - 0.5) * w * 0.45} r={w * 0.12} fill="#FFFDF3" opacity={0.9 * (1 - liso)} />) : null}
        </g>
      ) : null}
      {solo !== 'cuerpo' ? (
        <g transform={`rotate(${rc})`}>
          <circle r={R + 4} fill={roja ? '#8E1E10' : ESPO} />
          <circle r={R} fill={roja ? '#E04A2E' : ESP} />
          <circle r={R} fill="url(#paCabeza)" />
          <ellipse cx={-R * 0.4} cy={-R * 0.45} rx={R * 0.3} ry={R * 0.17} fill="#fff" opacity={0.55} transform={`rotate(-30 ${-R * 0.4} ${-R * 0.45})`} />
          {cap ? (
            <g>
              <path d={`M${-R * 1.1} ${-R * 0.36} C${-R * 1.12} ${-R * 1.6} ${R * 1.12} ${-R * 1.6} ${R * 1.1} ${-R * 0.36} Z`} fill="#E5392B" />
              <path d={`M${-R * 1.1} ${-R * 0.36} Q0 ${-R * 0.62} ${R * 1.1} ${-R * 0.36}`} stroke="#A81E16" strokeWidth={R * 0.18} fill="none" strokeLinecap="round" />
              {[[-0.45, -1.0, 0.13], [0.2, -1.18, 0.1], [0.6, -0.8, 0.11]].map(([a, b, r], i) => <circle key={i} cx={R * a} cy={R * b} r={R * r} fill="#FFF4EE" />)}
              <path d={`M${-R * 0.75} ${-R * 0.92} Q${-R * 0.35} ${-R * 1.32} ${R * 0.15} ${-R * 1.32}`} stroke="#FFA090" strokeWidth={R * 0.1} fill="none" strokeLinecap="round" opacity={0.75} />
            </g>
          ) : null}
          <Cara t={t + fase} y={R * 0.04} s={(cs * w) / 44} sep={58} mx={mx} my={my} boca={boca} />
        </g>
      ) : null}
    </g>
  );
};

// Gota de aceite dorada con carita (gafas = gafas de sol)
const GOTA = 'M0 -125 C30 -72 84 -20 84 32 C84 84 46 114 0 114 C-46 114 -84 84 -84 32 C-84 -20 -30 -72 0 -125 Z';
const Gota: React.FC<{t: number; x: number; y: number; s?: number; r?: number; boca?: Bo; mx?: number; my?: number; gafas?: number; sq?: number}> = ({t, x, y, s = 1, r = 0, boca = 'feliz', mx = 0, my = 0, gafas = 0, sq = 0}) => (
  <g transform={`translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${r}) scale(${s * (1 + sq * 0.18)} ${s * (1 - sq * 0.18)})`}>
    <g filter="url(#paVGota)"><path d={GOTA} fill="url(#paOro)" /></g>
    <ellipse cx={-34} cy={-18} rx={13} ry={30} fill="#fff" opacity={0.65} transform="rotate(24 -34 -18)" />
    <Cara t={t + 0.4} y={22} s={0.5} sep={58} mx={mx} my={my} boca={boca} />
    {gafas > 0 ? (
      <g opacity={gafas}>
        <rect x={-58} y={8} width={52} height={32} rx={13} fill="#1C1A2A" /><rect x={6} y={8} width={52} height={32} rx={13} fill="#1C1A2A" />
        <path d="M-6 18 Q0 12 6 18" stroke="#1C1A2A" strokeWidth={6} fill="none" />
        <path d="M-50 16 L-30 16 M14 16 L34 16" stroke="#8A9AE0" strokeWidth={5} strokeLinecap="round" />
      </g>
    ) : null}
  </g>
);

// Granito de almidón: blanco, redondo, con anillos de crecimiento y bracitos
const Granito: React.FC<{t: number; x: number; y: number; s?: number; boca?: Bo; mx?: number; my?: number; brazos?: number; fase?: number; manos?: [P, P]}> = ({t, x, y, s = 1, boca = 'feliz', mx = 0, my = 0, brazos = 0.3, fase = 0, manos}) => {
  const ag = Math.sin(t * 7 + fase) * 10;
  const mA: P = manos ? manos[0] : {x: -74, y: lerp(30, -50, brazos) + ag};
  const mB: P = manos ? manos[1] : {x: 74, y: lerp(30, -50, brazos) - ag};
  return (
    <g transform={`translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${s * 1.35})`}>
      {[[{x: -36, y: 8}, mA], [{x: 36, y: 8}, mB]].map(([a, b], i) => (
        <g key={i}>
          <path d={`M${a.x} ${a.y} Q${(a.x + b.x) / 2} ${Math.max(a.y, b.y) + 10} ${b.x} ${b.y}`} stroke="#9FC4BC" strokeWidth={15} fill="none" strokeLinecap="round" />
          <path d={`M${a.x} ${a.y} Q${(a.x + b.x) / 2} ${Math.max(a.y, b.y) + 10} ${b.x} ${b.y}`} stroke="#F6FAF6" strokeWidth={10} fill="none" strokeLinecap="round" />
          <circle cx={b.x} cy={b.y} r={12} fill="#FFFFFF" stroke="#9FC4BC" strokeWidth={3} />
        </g>
      ))}
      <circle r={46} fill="url(#paGrano)" />
      <circle r={30} fill="none" stroke="#C9DED7" strokeWidth={3} opacity={0.7} />
      <circle r={17} fill="none" stroke="#C9DED7" strokeWidth={3} opacity={0.6} />
      <ellipse cx={-16} cy={-24} rx={12} ry={7} fill="#fff" />
      <Cara t={t + fase} y={-6} s={0.4} sep={46} mx={mx} my={my} boca={boca} />
    </g>
  );
};
const Granitos: React.FC<{t: number; pts: P[]; s?: number; boca?: Bo; brazos?: number; mx?: number; my?: number}> = ({t, pts, s = 1, boca = 'feliz', brazos = 0.3, mx = 0, my = 0}) => (
  <g filter="url(#paVGrano)">{pts.map((p, i) => <Granito key={i} t={t} x={p.x} y={p.y} s={s} boca={boca} brazos={brazos} fase={i * 1.3} mx={mx} my={my} />)}</g>
);

// Salsa de tomate con carita: charco brillante con trocitos de albahaca
const Salsa: React.FC<{t: number; x: number; y: number; s?: number; r?: number; boca?: Bo; mx?: number; my?: number; brillo?: number; estira?: number}> = ({t, x, y, s = 1, r = 0, boca = 'feliz', mx = 0, my = 0, brillo = 0, estira = 0}) => (
  <g transform={`translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${r}) scale(${s})`}>
    <g filter="url(#paVTom)"><path d={blob(120, 11, 7, 0.22, t * 2)} fill="url(#paTomG)" transform={`scale(${1.25 + estira * 0.4} ${0.85 - estira * 0.15})`} /></g>
    {[[-60, -30], [50, -44], [70, 30], [-80, 34]].map(([a, b], i) => <ellipse key={i} cx={a} cy={b} rx={11} ry={6} fill="#3E8A3A" transform={`rotate(${i * 40} ${a} ${b})`} />)}
    <ellipse cx={-56} cy={-52} rx={30} ry={12} fill="#fff" opacity={0.45 + brillo * 0.4} transform="rotate(-18 -56 -52)" />
    {brillo > 0 ? <ellipse cx={40} cy={-58} rx={18} ry={8} fill="#fff" opacity={brillo * 0.7} /> : null}
    <Cara t={t + 1.1} y={-12} s={0.5} sep={60} mx={mx} my={my} boca={boca} />
  </g>
);

// Olla en corte lateral: paredes de acero (x0..x1), agua desde ny hasta el fondo, burbujas y llamas debajo
const OllaCorte: React.FC<{t: number; x0?: number; x1?: number; ny?: number; fondo?: number; turbia?: number; nb?: number; hervor?: number}> = ({t, x0 = 70, x1 = 1010, ny = 820, fondo = 1560, turbia = 0, nb = 16, hervor = 1}) => {
  const W = x1 - x0;
  const sup = Array.from({length: 25}, (_, i) => { const x = x0 + (W * i) / 24; return `${i ? 'L' : 'M'}${x.toFixed(0)} ${(ny + (Math.sin(x * 0.018 + t * 3.2) * 9 + Math.sin(x * 0.041 - t * 2) * 4) * hervor).toFixed(1)}`; }).join(' ');
  return (
    <g>
      {Array.from({length: 9}, (_, i) => { const x = x0 + 60 + (i * (W - 120)) / 8, h = 80 + Math.sin(t * 9 + i * 1.7) * 16; return <path key={`f${i}`} d={`M${x - 30} ${fondo + 90} Q${x - 20} ${fondo + 90 - h * 0.6} ${x} ${fondo + 90 - h} Q${x + 20} ${fondo + 90 - h * 0.6} ${x + 30} ${fondo + 90} Z`} fill="url(#paLlama)" />; })}
      <path d={`${sup} L${x1} ${fondo} L${x0} ${fondo} Z`} fill="url(#paAgua)" />
      {turbia > 0 ? <path d={`${sup} L${x1} ${fondo} L${x0} ${fondo} Z`} fill="url(#paTurbia)" opacity={turbia} /> : null}
      {Array.from({length: 5}, (_, i) => { const y = ny + 120 + i * 130; return <path key={`c${i}`} d={`M${x0} ${y} q${W / 8} ${-26 + 10 * Math.sin(t * 1.5 + i)} ${W / 4} 0 t${W / 4} 0 t${W / 4} 0 t${W / 4} 0`} stroke="#DFFFF8" strokeWidth={5} fill="none" opacity={0.13} />; })}
      {Array.from({length: nb}, (_, i) => {
        const q = (t * (0.45 + rnd(i, 21) * 0.6) * hervor + rnd(i, 22)) % 1;
        const x = x0 + 40 + rnd(i, 23) * (W - 80) + Math.sin(t * 4 + i) * 12, y = lerp(fondo - 20, ny + 24, q), r = (8 + rnd(i, 24) * 20) * (0.6 + q * 0.6);
        return <g key={`b${i}`}><circle cx={x} cy={y} r={r} fill="#E9FFFC" fillOpacity={0.16} stroke="#E9FFFC" strokeWidth={3} strokeOpacity={0.75} /><circle cx={x - r * 0.35} cy={y - r * 0.35} r={r * 0.25} fill="#fff" opacity={0.85} /></g>;
      })}
      <path d={sup} stroke="#E6FFFB" strokeWidth={7} fill="none" opacity={0.75} />
      <g filter="url(#paVMet)">
        <rect x={x0 - 48} y={ny - 250} width={48} height={fondo - ny + 290} rx={12} fill="url(#paAcero)" />
        <rect x={x1} y={ny - 250} width={48} height={fondo - ny + 290} rx={12} fill="url(#paAcero)" />
        <rect x={x0 - 48} y={fondo} width={W + 96} height={44} rx={16} fill="url(#paAceroV)" />
        <rect x={x0 - 70} y={ny - 272} width={92} height={34} rx={17} fill="url(#paAceroV)" />
        <rect x={x1 - 22} y={ny - 272} width={92} height={34} rx={17} fill="url(#paAceroV)" />
      </g>
    </g>
  );
};

// Cocina de fondo: pared de azulejo turquesa, ventana con luz que cae en diagonal, motas en el rayo. noche: ventana oscura y lámpara
const Cocina: React.FC<{t: number; noche?: number; vx?: number; vy?: number; calido?: number; crema?: boolean; lampara?: number}> = ({t, noche = 0, vx = 760, vy = 540, calido = 0, crema = false, lampara = 300}) => (
  <g>
    <rect x={-700} y={-700} width={2480} height={3400} fill="url(#paPared)" />
    {noche > 0 ? <rect x={-700} y={-700} width={2480} height={3400} fill="url(#paParedN)" opacity={noche} /> : null}
    <rect x={-700} y={500} width={2480} height={2200} fill={crema ? 'url(#paAzuC)' : 'url(#paAzu)'} opacity={crema ? 0.75 : 0.55} />
    {noche > 0 ? <rect x={-700} y={500} width={2480} height={2200} fill="#0A1430" opacity={noche * 0.35} /> : null}
    <g>
      <rect x={vx - 196} y={vy - 16} width={392} height={472} rx={20} fill="#6B3E1E" />
      <rect x={vx - 172} y={vy + 8} width={344} height={424} rx={8} fill="url(#paCielo)" />
      {noche > 0 ? <rect x={vx - 172} y={vy + 8} width={344} height={424} rx={8} fill="url(#paCieloN)" opacity={noche} /> : null}
      <circle cx={vx + 70} cy={vy + 300} r={58} fill="#FFF4C8" opacity={0.9 * (1 - noche)} />
      {noche > 0 ? <g opacity={noche}><circle cx={vx + 80} cy={vy + 110} r={36} fill="#FFF6D8" /><circle cx={vx + 96} cy={vy + 100} r={32} fill="#1A2C58" />{Array.from({length: 9}, (_, i) => <circle key={i} cx={vx - 150 + rnd(i, 51) * 300} cy={vy + 30 + rnd(i, 52) * 240} r={3 + rnd(i, 53) * 3} fill="#FFF8E0" opacity={0.5 + 0.5 * Math.abs(Math.sin(t * 2 + i))} />)}</g> : null}
      <path d={`M${vx - 172} ${vy + 432} L${vx - 172} ${vy + 350} Q${vx - 90} ${vy + 300} ${vx} ${vy + 345} Q${vx + 90} ${vy + 290} ${vx + 172} ${vy + 340} L${vx + 172} ${vy + 432} Z`} fill={noche > 0.5 ? '#0E1A36' : '#C9774A'} opacity={0.8} />
      <rect x={vx - 7} y={vy + 8} width={14} height={424} fill="#6B3E1E" /><rect x={vx - 172} y={vy + 212} width={344} height={14} fill="#6B3E1E" />
      <rect x={vx - 220} y={vy + 440} width={440} height={30} rx={8} fill="#8A5530" />
      <path d={`M${vx - 200} ${vy - 30} Q${vx - 150 + Math.sin(t * 1.3) * 16} ${vy + 200} ${vx - 190 + Math.sin(t * 1.1) * 22} ${vy + 470} L${vx - 240} ${vy + 470} L${vx - 240} ${vy - 30} Z`} fill={calido > 0.5 ? '#F2A24A' : '#E8D9B0'} opacity={0.92} />
    </g>
    <path d={`M${vx - 172} ${vy + 20} L${vx + 172} ${vy + 20} L${vx - 260} 1960 L${vx - 980} 1960 Z`} fill="url(#paRayo)" opacity={0.55 * (1 - noche)} />
    {noche > 0 ? (
      <g opacity={noche}>
        <line x1={lampara} y1={-100} x2={lampara} y2={470} stroke="#1A1A1A" strokeWidth={6} />
        <path d={`M${lampara} 1960 L${lampara - 700} 1960 L${lampara - 90} 520 L${lampara + 90} 520 L${lampara + 700} 1960 Z`} fill="url(#paRayo)" opacity={0.5 + calido * 0.4} />
        <path d={`M${lampara - 100} 540 Q${lampara} 430 ${lampara + 100} 540 Z`} fill="#E8A040" />
        <ellipse cx={lampara} cy={540} rx={100} ry={16} fill="#FFF2C0" />
        <circle cx={lampara} cy={560} r={160 + calido * 60} fill="url(#paHalo)" />
      </g>
    ) : null}
    {Array.from({length: 12}, (_, i) => <circle key={i} cx={lerp(vx - 200, vx - 700, rnd(i, 61)) + Math.sin(t * 0.7 + i) * 24} cy={600 + ((rnd(i, 62) * 1100 + t * (14 + rnd(i, 63) * 16)) % 1100)} r={3 + rnd(i, 64) * 4} fill="#FFF1C4" opacity={0.35} />)}
  </g>
);

// Encimera de madera con veta (de y0 hacia abajo)
const Encimera: React.FC<{y0: number; x0?: number; w?: number}> = ({y0, x0 = -400, w = 1900}) => (
  <g>
    <rect x={x0} y={y0} width={w} height={900} fill="url(#paMadera)" />
    <rect x={x0} y={y0} width={w} height={900} fill="#fff" filter="url(#madera)" opacity={0.55} />
    <rect x={x0} y={y0} width={w} height={14} fill="#FFE2B0" opacity={0.7} />
    <rect x={x0} y={y0 + 14} width={w} height={26} fill="#5A3014" opacity={0.25} />
  </g>
);

// Grifo de cuello curvo (caño hacia la izquierda). abre 0→1 gira la maneta. El agua sale en (x-250, y+40)
const Grifo: React.FC<{x: number; y: number; s?: number; abre?: number; gota?: number}> = ({x, y, s = 1, abre = 0, gota = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <g filter="url(#paVMet)">
      <path d="M0 420 L0 60 C0 -80 -250 -80 -250 20 L-250 40" stroke="url(#paAcero)" strokeWidth={56} fill="none" strokeLinecap="round" />
      <rect x={-56} y={380} width={112} height={60} rx={18} fill="url(#paAceroV)" />
      <g transform={`rotate(${-abre * 70} 0 150)`}><rect x={-12} y={60} width={150} height={34} rx={17} fill="url(#paAceroV)" transform="translate(10 60)" /><circle cx={160} cy={137} r={22} fill="#E04A3A" /></g>
    </g>
    <ellipse cx={-250} cy={46} rx={30} ry={10} fill="#2A3238" />
    {gota > 0 ? <path d="M-250 70 c10 14 14 22 14 30 a14 14 0 0 1 -28 0 c0 -8 4 -16 14 -30Z" fill="#BFF0FF" stroke="#7FC8E0" strokeWidth={3} transform={`translate(${Math.sin(gota * 40) * 3} ${gota * 10})`} /> : null}
  </g>
);

// Chorro de agua del grifo (de y0 a y1), ancho w
const Chorro: React.FC<{t: number; x: number; y0: number; y1: number; w: number; o?: number}> = ({t, x, y0, y1, w, o = 1}) => {
  if (w <= 0.5) return null;
  const n = 12, L: string[] = [], R: string[] = [];
  for (let i = 0; i <= n; i++) { const y = lerp(y0, y1, i / n), ww = w * (0.85 + 0.15 * Math.sin(t * 30 + i * 2)) * (1 + (i / n) * 0.3); L.push(`${(x - ww / 2).toFixed(1)} ${y.toFixed(1)}`); R.unshift(`${(x + ww / 2).toFixed(1)} ${y.toFixed(1)}`); }
  return (
    <g opacity={o}>
      <path d={`M${L.join(' L')} L${R.join(' L')} Z`} fill="#CFF4FF" opacity={0.85} />
      <path d={`M${x - w * 0.2} ${y0} L${x - w * 0.2} ${y1}`} stroke="#fff" strokeWidth={w * 0.15} strokeDasharray="40 30" strokeDashoffset={-t * 900} opacity={0.9} />
      {Array.from({length: 8}, (_, i) => { const a = (i / 8) * Math.PI - Math.PI, q = (t * 3 + i * 0.13) % 1; return <circle key={i} cx={x + Math.cos(a) * w * (0.6 + q * 1.6)} cy={y1 + Math.sin(a) * w * q * 1.2} r={6 + w * 0.06} fill="#E2F8FF" opacity={1 - q} />; })}
    </g>
  );
};

// Colador metálico visto de lado (boca arriba); children = la pasta que asoma
const Colador: React.FC<{x: number; y: number; s?: number; r?: number; children?: React.ReactNode}> = ({x, y, s = 1, r = 0, children}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    {children}
    <g filter="url(#paVMet)">
      <rect x={-470} y={-34} width={210} height={30} rx={15} fill="url(#paAceroV)" />
      <path d="M-270 -40 Q-262 220 0 230 Q262 220 270 -40 Z" fill="url(#paAcero)" />
      <rect x={-290} y={-58} width={580} height={36} rx={18} fill="url(#paAceroV)" />
      <path d="M-70 226 L-60 270 L60 270 L70 226 Z" fill="url(#paAceroV)" />
    </g>
    {Array.from({length: 26}, (_, i) => { const c = i % 9, f = Math.floor(i / 9); const xx = -200 + c * 50 + (f % 2) * 25, yy = 30 + f * 55; return Math.abs(xx) < 240 - f * 40 ? <circle key={i} cx={xx} cy={yy} r={8} fill="#2E3A40" opacity={0.75} /> : null; })}
  </g>
);

// Montón de espaguetis cocidos (lazos) para coladores y platos
const Monton: React.FC<{t: number; x: number; y: number; w?: number; h?: number; n?: number; liso?: number; salsa?: number}> = ({t, x, y, w = 460, h = 120, n = 9, liso = 0, salsa = 0}) => (
  <g>
    {Array.from({length: n}, (_, i) => {
      const yy = y - h * rnd(i, 71), x0 = x - w / 2 + rnd(i, 72) * 60, a = 24 + rnd(i, 73) * 24, f = rnd(i, 74) * 6 + t * 0.8;
      const pts = Array.from({length: 16}, (_, k) => `${(x0 + (k * (w - 60)) / 15).toFixed(0)} ${(yy + Math.sin(k * 0.9 + f) * a).toFixed(0)}`);
      const d = 'M' + pts.join(' L');
      return <g key={i}><path d={d} stroke={salsa > 0.5 ? '#8E1E10' : ESPO} strokeWidth={30} fill="none" strokeLinecap="round" strokeLinejoin="round" /><path d={d} stroke={salsa > 0.5 ? TOM : ESP} strokeWidth={22} fill="none" strokeLinecap="round" strokeLinejoin="round" /><path d={d} stroke={liso > 0.5 ? '#FFFFFF' : ESPL} strokeWidth={6} fill="none" strokeLinecap="round" transform="translate(0 -6)" opacity={0.6 + liso * 0.4} /></g>;
    })}
  </g>
);

// Cuchara de palo (punta de la pala en el origen, mango hacia ang)
const Cuchara: React.FC<{x: number; y: number; ang?: number; s?: number}> = ({x, y, ang = 0, s = 1}) => (
  <g transform={`translate(${x} ${y}) rotate(${ang}) scale(${s})`} filter="url(#paVMad)">
    <rect x={60} y={-22} width={620} height={44} rx={22} fill="url(#paCuchara)" />
    <ellipse cx={0} cy={0} rx={110} ry={70} fill="url(#paCuchara)" />
    <ellipse cx={-10} cy={0} rx={70} ry={40} fill="#B97A3C" opacity={0.35} />
  </g>
);

// Persona de cintura arriba tras la mesa (la mesa está en y = 0 local). Una cabeza, dos brazos. frente: la mano izquierda sube a la frente
const Persona: React.FC<{t: number; x: number; y: number; s?: number; boca?: Bo; mx?: number; my?: number; frente?: number; cae?: number; manoI?: P; manoD?: P; ojeras?: number; ropa?: string}> = ({t, x, y, s = 1, boca = 'feliz', mx = 0, my = 0, frente = 0, cae = 0, manoI, manoD, ojeras = 0, ropa = '#3E8E5A'}) => {
  const hr = -10 * cae, hx = -14 * cae, hy = 22 * cae;
  const giraH = (p: P): P => { const a = (hr * Math.PI) / 180, dx = p.x, dy = p.y + 170; return {x: dx * Math.cos(a) - dy * Math.sin(a) + hx, y: dx * Math.sin(a) + dy * Math.cos(a) - 170 + hy}; };
  const fr = giraH({x: -62, y: -350});
  const hI0: P = manoI ?? {x: -92, y: -18};
  const hI: P = {x: lerp(hI0.x, fr.x, frente), y: lerp(hI0.y, fr.y, frente)};
  const cI: P = {x: lerp(-190, -215, frente), y: lerp(-30, -60, frente)};
  const hD: P = manoD ?? {x: 96, y: -18};
  const cD: P = {x: Math.max(175, hD.x * 0.5 + 120), y: lerp(-30, -70, clamp((-hD.y - 60) / 200))};
  const brazo = (sh: P, el: P, h: P, k: string) => (
    <g key={k}>
      <path d={`M${sh.x} ${sh.y} L${el.x} ${el.y} L${h.x} ${h.y}`} stroke="#1E5A36" strokeWidth={62} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <path d={`M${sh.x} ${sh.y} L${el.x} ${el.y} L${h.x} ${h.y}`} stroke={ropa} strokeWidth={52} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx={h.x} cy={h.y} r={32} fill="url(#paPiel)" stroke="#B9744C" strokeWidth={3} />
      <path d={`M${h.x - 14} ${h.y - 22} q8 -10 18 -4`} stroke="#FFE2C8" strokeWidth={5} fill="none" strokeLinecap="round" />
    </g>
  );
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <g filter="url(#paVTela)">
        <path d="M-170 40 L-150 -110 Q-135 -160 -60 -168 L60 -168 Q135 -160 150 -110 L170 40 Z" fill={ropa} />
      </g>
      <path d="M-60 -166 Q0 -120 60 -166" stroke="#1E5A36" strokeWidth={14} fill="none" />
      <path d="M-24 -140 L-30 -80 M24 -140 L30 -80" stroke="#F4EEDD" strokeWidth={6} strokeLinecap="round" />
      {brazo({x: 128, y: -128}, cD, hD, 'd')}
      {frente < 0.5 ? brazo({x: -128, y: -128}, cI, hI, 'i') : null}
      <g transform={`translate(${hx} ${hy}) rotate(${hr} 0 -170)`}>
        <rect x={-30} y={-205} width={60} height={50} fill="#D8936A" />
        <g filter="url(#paVPiel)">
          <circle cx={-104} cy={-262} r={22} fill="#E9AC80" /><circle cx={104} cy={-262} r={22} fill="#E9AC80" />
          <circle cx={0} cy={-272} r={104} fill="url(#paPiel)" />
        </g>
        <path d="M-108 -268 C-118 -380 -30 -400 10 -392 C90 -386 122 -330 108 -262 C96 -300 60 -330 10 -326 C-40 -322 -80 -310 -108 -268 Z" fill="#3A2418" />
        <path d="M-60 -372 Q-20 -392 30 -384" stroke="#6A4A34" strokeWidth={8} fill="none" strokeLinecap="round" />
        {ojeras > 0 ? <g opacity={ojeras * 0.6}><path d="M-60 -238 Q-36 -226 -12 -238" stroke="#8A5A8A" strokeWidth={6} fill="none" /><path d="M12 -238 Q36 -226 60 -238" stroke="#8A5A8A" strokeWidth={6} fill="none" /></g> : null}
        <Cara t={t} x={0} y={-266} s={0.56} sep={62} mx={mx} my={my} boca={boca} />
      </g>
      {frente >= 0.5 ? brazo({x: -128, y: -128}, cI, hI, 'i') : null}
    </g>
  );
};

// Avión de papel
const Avion: React.FC<{x: number; y: number; s?: number; r?: number; c?: string}> = ({x, y, s = 1, r = 0, c = '#FFFFFF'}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <path d="M-70 0 L80 -50 L-20 60 L-10 14 Z" fill={c} stroke="#2A4A6A" strokeWidth={5} strokeLinejoin="round" />
    <path d="M-10 14 L80 -50 L10 30 Z" fill="#C9DDF0" stroke="#2A4A6A" strokeWidth={4} strokeLinejoin="round" />
  </g>
);

// Chispas de golpe
const Chispas: React.FC<{x: number; y: number; k: number; r?: number; c?: string; n?: number}> = ({x, y, k, r = 120, c = '#FFE27A', n = 10}) => {
  if (k <= 0 || k >= 1) return null;
  return <g>{Array.from({length: n}, (_, i) => { const a = (i / n) * Math.PI * 2 + 0.3, r0 = r * (0.4 + k), r1 = r0 + 40 * (1 - k); return <line key={i} x1={x + Math.cos(a) * r0} y1={y + Math.sin(a) * r0} x2={x + Math.cos(a) * r1} y2={y + Math.sin(a) * r1} stroke={c} strokeWidth={10 * (1 - k) + 2} strokeLinecap="round" />; })}</g>;
};

// Letrero con texto (borde redondeado, rebote)
const Cartel: React.FC<{x: number; y: number; k: number; texto: string; s?: number; c?: string; tinta?: string; r?: number}> = ({x, y, k, texto, s = 60, c = '#FFF4DE', tinta = '#2A1710', r = 0}) => {
  if (k <= 0) return null;
  const w = texto.length * s * 0.62 + 60;
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${back(k)})`}>
      <rect x={-w / 2} y={-s * 0.95} width={w} height={s * 1.6} rx={s * 0.5} fill="#2A1710" opacity={0.25} transform="translate(6 8)" />
      <rect x={-w / 2} y={-s * 0.95} width={w} height={s * 1.6} rx={s * 0.5} fill={c} stroke="#2A1710" strokeWidth={6} />
      <Txt x={0} y={s * 0.32} s={s} c={tinta}>{texto}</Txt>
    </g>
  );
};

// Nudo de espaguetis pegados: cabezas alrededor y cuerpos cruzando por el centro. El 0 (abajo) es Espagui, con gorro
const Nudo: React.FC<{t: number; x: number; y: number; n?: number; R?: number; aprieta?: number; boca?: Bo; bocaE?: Bo; mx?: number; my?: number; w?: number}> = ({t, x, y, n = 6, R = 230, aprieta = 0, boca = 'triste', bocaE, mx = 0, my = 0, w = 46}) => {
  const rr = R * (1 - 0.2 * aprieta);
  const it = Array.from({length: n}, (_, i) => {
    const a = Math.PI / 2 + (i / n) * Math.PI * 2;
    return {i, hx: x + Math.cos(a) * rr, hy: y + Math.sin(a) * rr * 0.6, ang: (a * 180) / Math.PI + 180 + 26, s: i === 0 ? 1.3 : 1};
  });
  const orden = [...it].sort((a, b) => a.hy - b.hy);
  return (
    <g>
      <g filter="url(#paVEsp)">{orden.map((q) => <Espag key={q.i} t={t} x={q.hx} y={q.hy} ang={q.ang} len={(rr * 2.1) / q.s} w={w} amp={16 + aprieta * 14} fase={q.i * 1.7} vel={1.6 + aprieta * 3} solo="cuerpo" s={q.s} fil={false} />)}</g>
      {orden.map((q) => <Espag key={q.i} t={t} x={q.hx} y={q.hy} w={w} fase={q.i * 1.7} solo="cara" cap={q.i === 0} s={q.s} boca={q.i === 0 && bocaE ? bocaE : boca} mx={mx} my={my} rc={Math.sin(t * 3 + q.i) * 6} />)}
    </g>
  );
};

// Botella de aceite: la boca en el origen, el cuerpo hacia +y local (rótala para que vierta)
const Botella: React.FC<{x: number; y: number; r?: number; s?: number}> = ({x, y, r = 0, s = 1}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <g filter="url(#paVGota)"><path d="M-22 0 L22 0 L22 60 C22 84 70 100 70 140 L70 330 Q70 360 40 360 L-40 360 Q-70 360 -70 330 L-70 140 C-70 100 -22 84 -22 60 Z" fill="#E9C34C" opacity={0.95} /></g>
    <rect x={-62} y={190} width={124} height={110} rx={10} fill="#3E7A3A" />
    <path d="M0 270 C-30 250 -26 214 0 206 C26 214 30 250 0 270 Z" fill="#9CD06A" />
    <rect x={-26} y={-10} width={52} height={22} rx={6} fill="#C99A2A" />
    <rect x={-52} y={130} width={14} height={190} rx={7} fill="#fff" opacity={0.45} />
  </g>
);

// Olla vacía inclinada (boca hacia arriba en local)
const OllaVacia: React.FC<{x: number; y: number; r?: number; s?: number}> = ({x, y, r = 0, s = 1}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} filter="url(#paVMet)">
    <rect x={-170} y={-150} width={340} height={300} rx={26} fill="url(#paAcero)" />
    <rect x={-190} y={-172} width={380} height={38} rx={19} fill="url(#paAceroV)" />
    <rect x={-250} y={-120} width={84} height={30} rx={15} fill="url(#paAceroV)" />
    <rect x={166} y={-120} width={84} height={30} rx={15} fill="url(#paAceroV)" />
  </g>
);

// Báscula de cocina con pantalla
const Bascula: React.FC<{x: number; y: number; txt: string; s?: number; hunde?: number}> = ({x, y, txt, s = 1, hunde = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <Sombra x={0} y={118} rx={230} />
    <g filter="url(#paVMet)">
      <rect x={-190} y={-6} width={380} height={124} rx={30} fill="#F3EFE6" />
      <rect x={-205} y={-34 + hunde * 12} width={410} height={32} rx={16} fill="url(#paAceroV)" />
    </g>
    <rect x={-130} y={30} width={260} height={66} rx={12} fill="#16221E" />
    <Txt x={0} y={82} s={50} c="#8CF5C4">{txt}</Txt>
  </g>
);

// ═══ ESCENAS ═══

// Fogón visto desde arriba: placa oscura con rejillas
const Fogon: React.FC<{t: number}> = ({t}) => (
  <g>
    <rect x={-600} y={-600} width={2280} height={3200} fill="url(#paBaldosa)" />
    <rect x={-600} y={-600} width={2280} height={3200} fill="#0A1418" opacity={0.25} />
    <rect x={30} y={470} width={1020} height={1120} rx={40} fill="#20282E" />
    <rect x={30} y={470} width={1020} height={1120} rx={40} fill="none" stroke="#56646C" strokeWidth={10} />
    {[[150, 590], [930, 590], [150, 1470], [930, 1470]].map(([x, y], i) => <g key={i} opacity={0.8}><circle cx={x} cy={y} r={80} fill="none" stroke="#3A464E" strokeWidth={14} /><circle cx={x} cy={y} r={40} fill="#14191C" /></g>)}
    {Array.from({length: 6}, (_, i) => <ellipse key={i} cx={200 + rnd(i, 95) * 700} cy={600 + rnd(i, 96) * 900} rx={40 + rnd(i, 97) * 40} ry={14} fill="#FFFFFF" opacity={0.04 + 0.03 * Math.sin(t + i)} />)}
  </g>
);

// e0 · «Echas aceite al agua de la pasta, pero eso es lo de menos.»
const EscGancho: React.FC<E> = ({t, d, c}) => {
  const tAc = c('aceite'), tPe = c('pero'), tMe = c('menos');
  const NY = 800, toca = tAc + 0.3;
  const k = easeIn(prog(t, 0, toca));
  const gx = t < toca ? lerp(700, 560, k) : 560, gy = t < toca ? lerp(600, NY - 40, k) : NY - 40 + Math.sin((t - toca) * 3) * 5;
  const capa = easeOut(prog(t, toca, toca + 0.45));
  const B = t >= tPe;
  const z = B ? lerp(1.3, 1.37, prog(t, tPe, d)) : lerp(1.0, 1.07, prog(t, 0, tPe));
  const fy = B ? 1010 : 980;
  const cruz = easeOut(prog(t, tMe - 0.05, tMe + 0.2));
  const encoge = B ? Math.sin((t - tPe) * 10) * 10 * (1 - prog(t, tPe + 0.5, tPe + 0.9)) : 0;
  const hw = 520 * capa;
  const capaD = Array.from({length: 21}, (_, i) => { const x = 560 - hw + (2 * hw * i) / 20; return `${i ? 'L' : 'M'}${x.toFixed(0)} ${(NY - 16 + Math.sin(x * 0.02 + t * 3) * 6).toFixed(1)}`; }).join(' ') + ` L${560 + hw} ${NY + 22} L${560 - hw} ${NY + 22} Z`;
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={z} fx={540} fy={fy}>
        <Cocina t={t} vx={780} vy={420} />
        <OllaCorte t={t} x0={40} x1={1040} ny={NY} fondo={1620} nb={18} />
        <Vaho t={t} x={540} y={NY - 30} w={820} n={8} alto={330} o={0.42} />
        {t < toca + 0.1 ? <path d={`M806 646 Q760 700 ${gx} ${gy - 60}`} stroke="#FFD457" strokeWidth={12} fill="none" strokeLinecap="round" opacity={1 - prog(t, toca - 0.1, toca + 0.1)} /> : null}
        {capa > 0 ? <path d={capaD} fill="url(#paCapa)" opacity={0.96} /> : null}
        {t > toca && t < toca + 0.6 ? Array.from({length: 9}, (_, i) => { const q = (t - toca) / 0.6, a = -Math.PI * (0.1 + (0.8 * i) / 8); return <circle key={i} cx={560 + Math.cos(a) * 190 * q} cy={NY - 20 + Math.sin(a) * 170 * q + 320 * q * q} r={12 * (1 - q) + 3} fill="#FFD457" />; }) : null}
        {t > toca ? <ellipse cx={560} cy={NY} rx={60 + (t - toca) * 300} ry={12 + (t - toca) * 40} fill="none" stroke="#FFF6C8" strokeWidth={6} opacity={Math.max(0, 1 - (t - toca) * 2)} /> : null}
        <Nudo t={t} x={540} y={1290} R={240} aprieta={B ? ease(prog(t, tPe, tPe + 0.4)) : 0} boca={B ? 'triste' : 'o'} bocaE={B ? 'o' : 'o'} my={-1} mx={B ? 0.2 : (gx - 540) / 300} />
        <Cuchara x={150} y={930} ang={-132} s={0.9} />
        <Botella x={806} y={646} r={-135} s={0.9} />
        <Gota t={t} x={gx} y={gy - 20} s={0.95} r={encoge} boca={t < toca ? 'o' : B ? 'feliz' : 'risa'} sq={golpe(t, toca, 0.3)} my={t < toca ? 1 : 0.2} mx={B ? -0.4 : 0} />
        {capa > 0 ? (
          <g transform={`translate(540 700) scale(${back(prog(t, toca, toca + 0.3))}) rotate(-3)`}>
            <Txt x={6} y={10} s={124} c="#5A3A06" o={0.55}>ACEITE</Txt>
            <Txt x={0} y={0} s={124} c="#FFE27A">ACEITE</Txt>
            {cruz > 0 ? <g stroke="#E5392B" strokeWidth={22} strokeLinecap="round"><line x1={-230} y1={-90} x2={lerp(-230, 230, cruz)} y2={lerp(-90, 30, cruz)} /><line x1={230} y1={-90} x2={lerp(230, -230, cruz)} y2={lerp(-90, 30, cruz)} /></g> : null}
          </g>
        ) : null}
        <Chispas x={540} y={660} k={prog(t, tMe, tMe + 0.4)} r={200} c="#FF6A4A" />
      </Cam>
      <Vin />
    </g>
  );
};

// e1 · «Lo grave lo haces al final, y lo verás.»
const EscFinal: React.FC<E> = ({t, d, c}) => {
  const tFi = c('final'), tVe = c('verás');
  const abre = ease(prog(t, tFi, tFi + 0.35)) * 0.6;
  const B = t >= tVe;
  const z = B ? lerp(1.3, 1.36, prog(t, tVe, d)) : lerp(1.0, 1.06, prog(t, 0, tVe));
  const fx = B ? 600 : 540, fy = B ? 1000 : 960;
  const chorro = lerp(0, 26, prog(t, tFi + 0.25, tFi + 0.5)) + easeIn(prog(t, d - 0.28, d)) * 1700;
  const miedo = t > tFi;
  const traga = golpe(t, tVe + 0.1, 0.35);
  const caras: [number, number, number][] = [[-190, -100, 1], [-70, -140, 1], [80, -120, 1], [200, -96, 1]];
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={z} fx={fx} fy={fy}>
        <Cocina t={t} vx={470} vy={430} />
        <g transform="translate(150 610)">
          <circle r={74} fill="#6B3E1E" /><circle r={62} fill="#FFF6E2" />
          {Array.from({length: 12}, (_, i) => <line key={i} x1={Math.cos((i / 12) * Math.PI * 2) * 50} y1={Math.sin((i / 12) * Math.PI * 2) * 50} x2={Math.cos((i / 12) * Math.PI * 2) * 56} y2={Math.sin((i / 12) * Math.PI * 2) * 56} stroke="#6B3E1E" strokeWidth={4} />)}
          <line x1={0} y1={0} x2={Math.cos(t * 9) * 44} y2={Math.sin(t * 9) * 44} stroke="#2A1710" strokeWidth={7} strokeLinecap="round" />
          <line x1={0} y1={0} x2={Math.cos(t * 1.5) * 30} y2={Math.sin(t * 1.5) * 30} stroke="#E5392B" strokeWidth={9} strokeLinecap="round" />
        </g>
        <Encimera y0={1240} />
        <g filter="url(#paVMet)"><path d="M110 1240 L970 1240 L940 1500 Q540 1540 140 1500 Z" fill="url(#paAcero)" /></g>
        <path d="M150 1262 L930 1262 L905 1480 Q540 1514 175 1480 Z" fill="#2E3A42" opacity={0.85} />
        <ellipse cx={540} cy={1478} rx={60} ry={16} fill="#0E1418" />
        <OllaVacia x={150} y={880} r={110} s={0.6} />
        <path d={`M246 915 Q330 960 ${330 + Math.sin(t * 12) * 6} 1300`} stroke="#E2F2EC" strokeWidth={26} fill="none" strokeLinecap="round" opacity={0.85} />
        <Grifo x={900} y={640} abre={abre} gota={t} />
        <Chorro t={t} x={650} y0={690} y1={1060} w={chorro} />
        <Colador x={540} y={1090} s={0.95} r={Math.sin(t * 14) * golpe(t, tVe, 0.4) * 3}>
          <Monton t={t} x={0} y={-30} w={480} h={80} n={8} />
          {caras.map(([a, b], i) => <Espag key={i} t={t} x={a} y={b - traga * 16} solo="cara" w={44} fase={i * 1.3} boca={miedo ? 'o' : 'feliz'} mx={B ? (i < 2 ? 0.8 : -0.8) : 0.8} my={B ? 0 : -0.7} />)}
          <Espag t={t} x={0} y={-176 - traga * 22} solo="cara" w={44} s={1.4} cap boca={miedo ? 'o' : 'feliz'} mx={B ? -0.4 : 0.8} my={-0.6} fase={2} />
        </Colador>
        <Cartel x={350} y={780} k={prog(t, tFi - 0.1, tFi + 0.15)} texto="¡AL FINAL!" s={64} c="#E5392B" tinta="#FFFFFF" r={-4} />
        {t > tFi ? <path d="M560 760 Q620 720 630 702" stroke="#E5392B" strokeWidth={16} fill="none" strokeLinecap="round" strokeDasharray="200" strokeDashoffset={200 * (1 - prog(t, tFi + 0.1, tFi + 0.35))} /> : null}
        {B ? <Txt x={850} y={960} s={96} c="#FFE27A" o={prog(t, tVe, tVe + 0.15)}>!!</Txt> : null}
      </Cam>
      <Vin />
    </g>
  );
};

// e2 · «El aceite flota; abajo, los espaguetis se pegan igual.»
const EscFlota: React.FC<E> = ({t, d, c}) => {
  const tFl = c('flota'), tAb = c('abajo'), tPg = c('pegan');
  const NY = 700;
  const baja = ease(prog(t, tAb - 0.06, tAb + 0.2));
  const fy = lerp(880, 1500, baja), z = lerp(1.16, 1.08, baja) + 0.04 * prog(t, 0, d);
  const sube = -12 * easeOut(prog(t, tFl, tFl + 0.3));
  const capaD = Array.from({length: 23}, (_, i) => { const x = 40 + (1000 * i) / 22; return `${i ? 'L' : 'M'}${x.toFixed(0)} ${(NY - 18 + sube + Math.sin(x * 0.02 + t * 3) * 6).toFixed(1)}`; }).join(' ') + ` L1040 ${NY + 30 + sube} L40 ${NY + 30 + sube} Z`;
  const flecha = prog(t, tAb + 0.15, tAb + 0.5), aprieta = ease(prog(t, tPg - 0.1, tPg + 0.25));
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={z} fx={540} fy={fy}>
        <Cocina t={t} vx={300} vy={280} />
        <OllaCorte t={t} x0={40} x1={1040} ny={NY} fondo={1900} nb={20} />
        <Vaho t={t} x={540} y={NY - 40} w={800} n={7} alto={300} o={0.4} />
        {Array.from({length: 8}, (_, i) => { const x = 120 + i * 120, w = Math.sin(t * 5 + i) * 4; return <ellipse key={i} cx={x} cy={NY + 52 + sube} rx={30 + w} ry={20 - w} fill="#E9FFFC" fillOpacity={0.2} stroke="#E9FFFC" strokeWidth={4} />; })}
        <path d={capaD} fill="url(#paCapa)" />
        <path d={capaD} fill="none" stroke="#FFF7C8" strokeWidth={4} opacity={0.7} />
        <g transform={`translate(760 ${NY - 40 + sube}) rotate(12)`}>
          <line x1={0} y1={0} x2={0} y2={-150} stroke="#8A5530" strokeWidth={8} />
          <path d="M-90 -140 Q0 -210 90 -140 Z" fill="#FF6A8A" /><path d="M-90 -140 Q-45 -160 0 -140 Q45 -160 90 -140" stroke="#C83A5A" strokeWidth={5} fill="none" />
        </g>
        <Gota t={t} x={500} y={NY - 74 + sube} s={0.74} r={-76 + Math.sin(t * 1.6) * 4} gafas={1} boca="feliz" sq={golpe(t, tFl, 0.3)} mx={0.4} />
        <Rot x={250} y={560} ax={300} ay={NY + sube} k={prog(t, tFl, tFl + 0.25) * (1 - baja)}>aceite</Rot>
        {flecha > 0 ? (
          <g opacity={flecha}>
            <line x1={540} y1={NY + 80} x2={540} y2={lerp(NY + 80, 1340, flecha)} stroke="#FFFFFF" strokeWidth={12} strokeDasharray="30 26" strokeLinecap="round" />
            <g transform={`translate(540 1130) scale(${back(prog(t, tAb + 0.3, tAb + 0.55))})`} stroke="#E5392B" strokeWidth={30} strokeLinecap="round"><line x1={-80} y1={-80} x2={80} y2={80} /><line x1={80} y1={-80} x2={-80} y2={80} /></g>
          </g>
        ) : null}
        <Nudo t={t} x={540} y={1560} R={240} aprieta={aprieta} boca={t > tPg ? 'o' : 'triste'} bocaE="o" my={-0.8} />
        {aprieta > 0 ? [[330, 1320], [540, 1270], [760, 1320]].map(([x, y], i) => <Txt key={i} x={x} y={y - 30 * aprieta} s={120} c="#FF5A3A" o={aprieta}>!</Txt>) : null}
      </Cam>
      <Vin />
    </g>
  );
};

// e3 · «¿Entonces quién es el pegamento? Ellos mismos.»
const EscPegamento: React.FC<E> = ({t, d, c}) => {
  const tPg = c('pegamento'), tEl = c('Ellos');
  const lente = easeOut(prog(t, 0, 0.3));
  const une = ease(prog(t, tEl + 0.05, tEl + 0.45));
  const B = t >= tEl;
  const z = B ? lerp(1.18, 1.25, prog(t, tEl, d)) : lerp(1.0, 1.05, prog(t, 0, tEl));
  const fy = B ? 1020 : 1000;
  const libres: P[] = Array.from({length: 8}, (_, i) => ({x: 200 + (i % 4) * 230 + Math.sin(t * 6 + i) * 16, y: 920 + Math.floor(i / 4) * 210 + Math.cos(t * 7 + i * 2) * 14}));
  const puente: P[] = Array.from({length: 8}, (_, i) => ({x: i < 4 ? 430 : 650, y: 850 + (i % 4) * 122}));
  const pts = libres.map((p, i) => ({x: lerp(p.x, puente[i].x, une), y: lerp(p.y, puente[i].y, une)}));
  const R = lerp(150, 660, lente);
  const preg = back(prog(t, tPg - 0.1, tPg + 0.2)) * (1 - prog(t, tEl - 0.05, tEl + 0.1));
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={z} fx={540} fy={fy}>
        <rect x={-600} y={-600} width={2280} height={3200} fill="url(#paMicro)" />
        {Array.from({length: 18}, (_, i) => <circle key={i} cx={rnd(i, 81) * 1080 + Math.sin(t + i) * 20} cy={700 + ((rnd(i, 82) * 700 - t * 30) % 700 + 700) % 700} r={4 + rnd(i, 83) * 8} fill="#fff" opacity={0.25} />)}
        <g filter="url(#vMasa)">
          <path d="M-200 200 L1280 200 L1280 700 Q540 830 -200 700 Z" fill={ESP} />
          <path d="M-200 1700 L1280 1700 L1280 1350 Q540 1220 -200 1350 Z" fill={ESP} />
        </g>
        {Array.from({length: 12}, (_, i) => { const x = -60 + i * 110, yT = 710 + 60 * Math.sin((i / 11) * Math.PI) - 18, yB = 1340 - 70 * Math.sin((i / 11) * Math.PI) + 18; return <g key={i}><circle cx={x} cy={yT} r={22} fill="#FFFDF2" opacity={0.85} /><circle cx={x + 50} cy={yB} r={22} fill="#FFFDF2" opacity={0.85} /></g>; })}
        <Cara t={t} x={800} y={630} s={0.72} mx={-0.5} my={1} boca={B ? 'risa' : 'o'} />
        <Cara t={t + 0.7} x={300} y={1470} s={0.85} mx={0.4} my={-1} boca={B ? 'risa' : 'o'} />
        {B ? [[430, 760, 430, 800], [650, 760, 650, 800], [430, 1290, 430, 1230], [650, 1290, 650, 1230]].map(([a, b, x2, y2], i) => <line key={i} x1={a} y1={b} x2={lerp(a, x2, prog(t, tEl, tEl + 0.2))} y2={lerp(b, y2, prog(t, tEl, tEl + 0.2))} stroke="#FFFFFF" strokeWidth={10} strokeLinecap="round" opacity={0.8} />) : null}
        <g filter="url(#paVGrano)">{pts.map((p, i) => <Granito key={i} t={t} x={p.x} y={p.y} s={0.82} fase={i * 1.3} boca={B ? 'feliz' : 'o'} brazos={B ? 1 : 0.5} mx={B ? (i < 4 ? 1 : -1) : Math.sin(t * 4 + i)} my={0} />)}</g>
        {preg > 0 ? <g transform={`translate(540 1110) scale(${preg})`}><Txt x={8} y={10} s={300} c="#1A4A50" o={0.4}>?</Txt><Txt x={0} y={0} s={300} c="#FFFFFF">?</Txt></g> : null}
        {!B ? <Espag t={t} x={1010} y={1000} ang={0} len={200} w={44} cap s={1.2} boca="o" mx={-1} rc={-14} /> : null}
        <Rot x={850} y={1000} ax={690} ay={940} k={prog(t, tEl + 0.3, tEl + 0.6)}>almidón</Rot>
        <path fillRule="evenodd" d={`M-700 -700 H1780 V2700 H-700 Z M${540 - R} 1000 a${R} ${R} 0 1 0 ${2 * R} 0 a${R} ${R} 0 1 0 ${-2 * R} 0 Z`} fill="#062227" opacity={0.92} />
        <circle cx={540} cy={1000} r={R} fill="none" stroke="#E5392B" strokeWidth={28} />
        <circle cx={540} cy={1000} r={R - 18} fill="none" stroke="#FFFFFF" strokeWidth={5} opacity={0.5} />
      </Cam>
      <Vin />
    </g>
  );
};

// e4 · «Se hinchan y sueltan almidón: cien gramos secos pesan más del doble.»
const EscDoble: React.FC<E> = ({t, d, c}) => {
  const tHi = c('hinchan'), tSu = c('sueltan'), tAl = c('almidón'), tCi = c('cien'), tSe = c('secos'), tMa = c('más'), tDo = c('doble');
  if (t < tCi) {
    const w = lerp(40, 80, easeOut(prog(t, tHi - 0.05, tHi + 0.6)));
    const bo = golpe(t, tHi + 0.3, 0.35);
    const ys = [840, 1130, 1420];
    return (
      <g>
        <LuzDefs /><MisDefs />
        <Cam z={lerp(1.0, 1.08, prog(t, 0, tCi))} fx={540} fy={1000}>
          <OllaCorte t={t} x0={-80} x1={1160} ny={-300} fondo={2300} nb={24} />
          {ys.map((y, i) => Array.from({length: 4}, (_, k) => { const q = (t * 1.6 + k * 0.25 + i * 0.1) % 1, x = 320 + k * 190; return <g key={`${i}-${k}`} opacity={Math.sin(q * Math.PI)}><path d={`M${x - 18} ${y - 120 + q * 50} l18 22 l18 -22`} stroke="#5FD8FF" strokeWidth={9} fill="none" strokeLinecap="round" strokeLinejoin="round" /><path d={`M${x + 70} ${y + 120 - q * 50} l18 -22 l18 22`} stroke="#5FD8FF" strokeWidth={9} fill="none" strokeLinecap="round" strokeLinejoin="round" /></g>; }))}
          <g filter="url(#paVEsp)">{ys.map((y, i) => <Espag key={i} t={t} x={170} y={y} ang={0} len={880} w={w * (1 + bo * 0.1)} amp={26} fase={i * 2} vel={2} solo="cuerpo" fil={false} liso={prog(t, tSu, tSu + 0.6) * 0.8} />)}</g>
          {ys.map((y, i) => <Espag key={i} t={t} x={170} y={y} w={w * (1 + bo * 0.1)} fase={i * 2} solo="cara" cap={i === 1} s={i === 1 ? 1.2 : 1} boca={t < tHi + 0.2 ? 'o' : 'risa'} mx={0.6} my={-0.3} />)}
          <g filter="url(#paVGrano)">
            {Array.from({length: 12}, (_, i) => { const q = easeOut(prog(t, tSu + i * 0.04, tSu + 0.9 + i * 0.04)); if (q <= 0) return null; const y0 = ys[i % 3], x0 = 330 + (i % 4) * 190; return <Granito key={i} t={t} x={x0 + Math.sin(t * 2 + i) * 30 * q} y={y0 - 20 - q * (120 + rnd(i, 91) * 120)} s={0.55 * q} fase={i} boca="risa" brazos={1} />; })}
          </g>
          <Rot x={760} y={580} ax={700} ay={680} k={prog(t, tAl, tAl + 0.25)}>almidón</Rot>
        </Cam>
        <Vin />
      </g>
    );
  }
  const cae = easeIn(prog(t, tMa - 0.28, tMa));
  const peso = Math.round(lerp(0, 235, ease(prog(t, tMa, tMa + 0.35))));
  const flecha = prog(t, tSe, tSe + 0.35);
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={lerp(1.28, 1.34, prog(t, tCi, d))} fx={540} fy={1110}>
        <Cocina t={t} vx={540} vy={430} crema />
        <Encimera y0={1180} />
        <Vaho t={t} x={790} y={1060} w={200} n={5} alto={300} o={0.5 * prog(t, tMa, tMa + 0.2)} />
        <Bascula x={290} y={1260} txt="100 g" s={0.95} hunde={golpe(t, tCi, 0.3)} />
        <g transform={`translate(290 ${1222 - golpe(t, tCi, 0.3) * 20})`} filter="url(#paVEsp)">
          {Array.from({length: 9}, (_, i) => <line key={i} x1={-170} y1={-12 - (i % 3) * 12 - Math.floor(i / 3) * 5} x2={170} y2={-12 - (i % 3) * 12 - Math.floor(i / 3) * 5 + (i % 2) * 4} stroke="#F2CF6E" strokeWidth={11} strokeLinecap="round" />)}
          <rect x={-22} y={-62} width={44} height={50} rx={8} fill="#C9472E" />
        </g>
        <Bascula x={790} y={1260} txt={`${peso} g`} s={0.95} hunde={golpe(t, tMa, 0.35)} />
        {t > tMa - 0.28 ? (
          <g transform={`translate(790 ${1210 - (1 - cae) * 700})`}>
            <g filter="url(#paVMet)"><path d="M-190 -60 Q-180 40 0 46 Q180 40 190 -60 Z" fill="url(#paPlato)" /></g>
            <ellipse cx={0} cy={-60} rx={190} ry={34} fill="#E8E2D6" />
            <Monton t={t} x={0} y={-60} w={330} h={110} n={9} />
            <Espag t={t} x={30} y={-170} solo="cara" w={44} s={1.15} cap boca={t > tDo ? 'risa' : 'feliz'} mx={-0.7} my={0} />
          </g>
        ) : null}
        {flecha > 0 ? (
          <g>
            <path d="M420 1030 Q540 890 660 1030" stroke="#FFFFFF" strokeWidth={14} fill="none" strokeLinecap="round" strokeDasharray="320" strokeDashoffset={320 * (1 - flecha)} />
            <path d="M640 1000 l24 34 l-40 6" stroke="#FFFFFF" strokeWidth={14} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={flecha} />
            <path d="M540 880 c14 20 22 32 22 44 a22 22 0 0 1 -44 0 c0 -12 8 -24 22 -44Z" fill="#7FD6FF" stroke="#2A7AA0" strokeWidth={4} transform={`scale(${back(flecha)})`} style={{transformOrigin: '540px 920px'}} />
          </g>
        ) : null}
        <Cara t={t} x={290} y={1172} s={0.3} sep={60} boca={t > tMa ? 'o' : 'feliz'} mx={t > tMa ? 1 : 0} />
        <Cartel x={540} y={790}k={prog(t, tDo - 0.1, tDo + 0.15)} texto="MÁS DEL DOBLE" s={70} c="#FFD84A" />
        <Chispas x={790} y={1150} k={prog(t, tMa, tMa + 0.4)} r={200} />
        <Fuente x={540} y={1480} texto="USDA" k={prog(t, tCi, tCi + 0.3)} />
      </Cam>
      <Vin />
    </g>
  );
};

// e5 · «Por eso se remueve el primer minuto, como cacao en leche.»
const EscRemueve: React.FC<E> = ({t, d, c}) => {
  const tRe = c('remueve'), tPr = c('primer'), tCo = c('como'), tCa = c('cacao'), tLe = c('leche');
  const gira = Math.max(0, t - tRe + 0.15);
  if (t < tCo) {
    const sep = ease(prog(t, tRe + 0.05, tRe + 0.75));
    const rot = gira * 150;
    const timer = prog(t, tPr, tPr + 1.4);
    const as = -gira * 5.5;
    const bx = t < tRe ? lerp(980, 760, easeOut(prog(t, 0, tRe))) : 540 + Math.cos(as) * 220, by = t < tRe ? lerp(860, 900, easeOut(prog(t, 0, tRe))) : 1000 + Math.sin(as) * 220;
    const angC = (Math.atan2(560 - by, 1400 - bx) * 180) / Math.PI;
    const est = Array.from({length: 7}, (_, i) => { const a = (i / 7) * Math.PI * 2 + (rot * Math.PI) / 180, r = lerp(150, 320, sep); return {i, x: 540 + Math.cos(a) * r, y: 1000 + Math.sin(a) * r, ang: (a * 180) / Math.PI + 180 + lerp(55, 0, sep)}; });
    return (
      <g>
        <LuzDefs /><MisDefs />
        <Cam z={lerp(1.0, 1.07, prog(t, 0, tCo))} fx={540} fy={1000} rot={-gira * 2}>
          <Fogon t={t} />
          <g filter="url(#paVMet)">
            <rect x={-30} y={970} width={140} height={60} rx={30} fill="url(#paAceroV)" /><rect x={970} y={970} width={140} height={60} rx={30} fill="url(#paAceroV)" />
            <circle cx={540} cy={1000} r={470} fill="url(#paAceroV)" />
          </g>
          <circle cx={540} cy={1000} r={432} fill="url(#paAguaC)" />
          <g transform={`rotate(${rot} 540 1000)`}>
            {Array.from({length: 4}, (_, i) => { const r0 = 90 + i * 85; return <g key={i} opacity={0.55 * (0.4 + sep * 0.6)}><path d={`M${540 + r0} 1000 A${r0} ${r0} 0 0 1 ${540 - r0 * 0.5} ${1000 + r0 * 0.87}`} stroke="#E8FFFA" strokeWidth={10} fill="none" strokeLinecap="round" /><path d={`M${540 - r0 * 0.5 - 6} ${1000 + r0 * 0.87 - 30} l-14 34 l36 2`} stroke="#E8FFFA" strokeWidth={10} fill="none" strokeLinecap="round" strokeLinejoin="round" /></g>; })}
          </g>
          {Array.from({length: 14}, (_, i) => { const q = (t * 0.8 + rnd(i, 31)) % 1, a = rnd(i, 32) * 7 + t, r = 60 + rnd(i, 33) * 340; return <circle key={i} cx={540 + Math.cos(a) * r} cy={1000 + Math.sin(a) * r} r={6 + q * 14} fill="none" stroke="#fff" strokeWidth={3} opacity={0.6 * (1 - q)} />; })}
          <g filter="url(#paVEsp)">{est.map((q) => <Espag key={q.i} t={t} x={q.x} y={q.y} ang={q.ang} len={lerp(330, 190, sep)} w={40} amp={lerp(22, 10, sep)} fase={q.i} solo="cuerpo" fil={false} />)}</g>
          {est.map((q) => <Espag key={q.i} t={t} x={q.x} y={q.y} w={40} fase={q.i} solo="cara" cap={q.i === 0} s={q.i === 0 ? 1.35 : 1} boca={sep > 0.6 ? 'risa' : 'triste'} mx={(540 - q.x) / 400} my={(1000 - q.y) / 400} />)}
          <g filter="url(#paVGrano)">{Array.from({length: 9}, (_, i) => { const a = (i / 9) * Math.PI * 2 + gira * 2.4, r = lerp(30 + (i % 3) * 30, 250 + (i % 3) * 60, sep); return <Granito key={i} t={t} x={540 + Math.cos(a) * r} y={1000 + Math.sin(a) * r} s={0.42} fase={i} boca={sep > 0.5 ? 'risa' : 'feliz'} brazos={sep} />; })}</g>
          <Cuchara x={bx} y={by} ang={angC} s={0.85} />
          <g transform="translate(190 1440)">
            <circle r={96} fill="#FFF6E2" stroke="#2A1710" strokeWidth={8} />
            <circle r={74} fill="none" stroke="#E6E1D2" strokeWidth={22} />
            <circle r={74} fill="none" stroke="#3FC26A" strokeWidth={22} pathLength={1} strokeDasharray={`${timer} 1`} transform="rotate(-90)" />
            <Txt x={0} y={16} s={44} c="#2A1710">1 min</Txt>
          </g>
        </Cam>
        <Vin />
      </g>
    );
  }
  const disuelve = ease(prog(t, tCa, tLe + 0.35));
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={lerp(1.02, 1.08, prog(t, tCo, d))} fx={540} fy={1000}>
        <rect x={-600} y={-600} width={2280} height={3200} fill="url(#paMadera)" />
        <rect x={-600} y={-600} width={2280} height={3200} fill="#fff" filter="url(#madera)" opacity={0.5} />
        <rect x={-100} y={1240} width={700} height={500} fill="url(#paCuadros)" transform="rotate(-8 250 1490)" />
        <Sombra x={560} y={1080} rx={420} ry={360} o={0.8} />
        <g filter="url(#paVMet)"><circle cx={540} cy={1040} r={390} fill="url(#paPlato)" /></g>
        <g filter="url(#paVGota)"><rect x={780} y={980} width={210} height={80} rx={40} fill="#F4F0E8" /><circle cx={540} cy={1040} r={300} fill="#FBF8F2" /></g>
        <circle cx={540} cy={1040} r={252} fill="url(#paCacao)" />
        <g transform={`rotate(${gira * 170} 540 1040)`}>
          {Array.from({length: 3}, (_, i) => <path key={i} d={`M${540 + 40 + i * 60} 1040 A${40 + i * 60} ${40 + i * 60} 0 0 1 ${540 - (40 + i * 60)} 1040`} stroke="#F2DCC2" strokeWidth={14 + disuelve * 10} fill="none" strokeLinecap="round" opacity={0.5 + disuelve * 0.3} />)}
          {Array.from({length: 6}, (_, i) => { const a = (i / 6) * Math.PI * 2, r = 150, k = 1 - disuelve; return k > 0.05 ? <g key={i} transform={`translate(${540 + Math.cos(a) * r} ${1040 + Math.sin(a) * r}) rotate(${-gira * 170}) scale(${k})`}><path d={blob(42, 8, i + 3, 0.35)} fill="#4A2810" /><Cara t={t + i} y={-6} s={0.28} sep={56} boca="o" /></g> : null; })}
        </g>
        <Cuchara x={540 + Math.cos(-gira * 6) * 130} y={1040 + Math.sin(-gira * 6) * 130} ang={-40} s={0.5} />
        <Chispas x={540} y={1040} k={prog(t, tLe, tLe + 0.4)} r={300} c="#FFF1C4" />
        <g transform="translate(200 640) rotate(-6)" filter="url(#paVPap)">
          <path d="M-90 -40 L0 -110 L90 -40 L90 190 L-90 190 Z" fill="#FFFFFF" />
          <path d="M-90 -40 L0 -110 L90 -40 Z" fill="#4A90D8" />
          <rect x={-90} y={40} width={180} height={60} fill="#4A90D8" />
          <path d="M0 120 c14 20 22 32 22 44 a22 22 0 0 1 -44 0 c0 -12 8 -24 22 -44Z" fill="#CFE6FF" />
        </g>
        <g transform="translate(860 620)">
          <circle r={168} fill="#FFF6E2" stroke="#2A1710" strokeWidth={8} />
          <circle r={150} fill="url(#paAceroV)" /><circle r={132} fill="url(#paAguaC)" />
          <g transform={`rotate(${gira * 150})`}>{Array.from({length: 6}, (_, i) => { const a = (i / 6) * Math.PI * 2; return <path key={i} d={`M${Math.cos(a) * 40} ${Math.sin(a) * 40} L${Math.cos(a) * 110} ${Math.sin(a) * 110}`} stroke={ESP} strokeWidth={16} strokeLinecap="round" />; })}</g>
          <circle cx={Math.cos(-gira * 5) * 70} cy={Math.sin(-gira * 5) * 70} r={26} fill="url(#paCuchara)" />
        </g>
      </Cam>
      <Vin />
    </g>
  );
};

// e6 · «¿Y si la enjuagas? Ahí viene lo peor.»
const EscEnjuaga: React.FC<E> = ({t, d, c}) => {
  const tEn = c('enjuagas'), tAh = c('Ahí'), tPe = c('peor');
  const abre = ease(prog(t, tEn - 0.2, tEn + 0.15));
  const w = lerp(0, 40, prog(t, tEn, tEn + 0.2)) + lerp(0, 56, prog(t, tPe, tPe + 0.15)) + easeIn(prog(t, d - 0.26, d)) * 1800;
  const panico = t > tPe;
  const B = t >= tAh;
  const z = B ? lerp(1.18, 1.24, prog(t, tAh, d)) : lerp(1.0, 1.05, prog(t, 0, tAh));
  const tiembla = panico ? Math.sin(t * 50) * 4 : 0;
  const caras: [number, number][] = [[-170, -110], [-50, -150], [90, -130], [200, -96]];
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={z} fx={B ? 600 : 540} fy={B ? 1060 : 980}>
        <Cocina t={t} noche={1} vx={800} vy={450} lampara={470} />
        <Encimera y0={1380} />
        <g filter="url(#paVMet)"><path d="M210 1300 L1000 1300 L980 1540 Q600 1580 230 1540 Z" fill="url(#paAcero)" /></g>
        <path d="M250 1318 L960 1318 L942 1520 Q600 1554 268 1520 Z" fill="#1E262C" />
        <ellipse cx={600} cy={1516} rx={64} ry={16} fill="#06090B" />
        <g transform="translate(250 600) scale(-1 1)"><Grifo x={0} y={0} abre={abre} gota={t < tEn ? t : 0} /></g>
        <Chorro t={t} x={500} y0={686} y1={1080} w={w} />
        <g transform={`translate(${tiembla} 0)`}>
          <Colador x={640} y={1180} s={0.95}>
            <Monton t={t} x={0} y={-30} w={480} h={80} n={8} />
            {caras.map(([a, b], i) => <Espag key={i} t={t} x={a} y={b} solo="cara" w={44} fase={i * 1.3} boca={panico ? 'o' : 'triste'} mx={-0.7} my={-0.6} />)}
            <Espag t={t} x={250} y={-170} solo="cara" w={44} s={1.4} cap boca={t > tEn ? 'o' : 'triste'} mx={-0.9} my={-0.5} rc={Math.sin(t * 20) * (panico ? 8 : 2)} />
            <g filter="url(#paVGrano)">{[[-120, -70], [20, -90], [150, -60], [-10, -40]].map(([a, b], i) => <Granito key={i} t={t} x={a} y={b} s={0.42} fase={i} boca="o" brazos={1} mx={-0.8} />)}</g>
          </Colador>
        </g>
        <Cartel x={830} y={780} k={prog(t, tAh - 0.1, tAh + 0.15)} texto="¡PELIGRO!" s={62} c="#E5392B" tinta="#FFFFFF" r={4 + Math.sin(t * 14) * 3} />
        {panico ? <path d="M880 760 L830 880 L880 880 L820 1010 L940 850 L890 850 L930 760 Z" fill="#FFD84A" stroke="#8A5A06" strokeWidth={5} transform={`translate(0 170) scale(${back(prog(t, tPe, tPe + 0.2))})`} style={{transformOrigin: '880px 880px'}} /> : null}
      </Cam>
      <Vin />
    </g>
  );
};

// e7 · «El agua se lleva el almidón y la salsa resbala.»
const EscResbala: React.FC<E> = ({t, d, c}) => {
  const tLl = c('lleva'), tAl = c('almidón'), tY = c('y'), tSa = c('salsa'), tRe = c('resbala');
  if (t < tY) {
    const liso = ease(prog(t, tLl, tAl + 0.35));
    const ys = [860, 1080, 1300];
    return (
      <g>
        <LuzDefs /><MisDefs />
        <Cam z={lerp(1.0, 1.08, prog(t, 0, tY))} fx={540} fy={1000}>
          <rect x={-600} y={-600} width={2280} height={3200} fill="url(#paAceroV)" />
          <rect x={-600} y={-600} width={2280} height={3200} fill="#1E2A32" opacity={0.45} />
          {Array.from({length: 6}, (_, i) => <path key={i} d={`M${-200 + i * 260} 400 L${100 + i * 260} 1700`} stroke="#FFFFFF" strokeWidth={30} opacity={0.06} />)}
          <path d="M-100 1410 L1180 1530 L1180 1800 L-100 1800 Z" fill="#7E8C94" />
          <path d="M-100 1410 L1180 1530" stroke="#E6EEF2" strokeWidth={10} opacity={0.7} />
          <ellipse cx={800} cy={1520} rx={120} ry={34} fill="#06090B" />
          <g transform={`translate(800 1520) scale(1 0.28) rotate(${t * 400})`}>{[0, 1, 2].map((i) => <path key={i} d={`M${40 + i * 25} 0 A${40 + i * 25} ${40 + i * 25} 0 0 1 0 ${40 + i * 25}`} stroke="#5A6A72" strokeWidth={8} fill="none" />)}</g>
          <Chorro t={t} x={440} y0={-200} y1={1040} w={150} />
          <g filter="url(#paVEsp)">{ys.map((y, i) => <Espag key={i} t={t} x={170} y={y} ang={6} len={900} w={60} amp={20} fase={i * 2} vel={1.5} solo="cuerpo" fil={false} liso={liso} />)}</g>
          {ys.map((y, i) => <Espag key={i} t={t} x={170} y={y} w={60} fase={i * 2} solo="cara" cap={i === 1} s={i === 1 ? 1.15 : 1} boca={t > tAl ? 'o' : 'triste'} mx={0.7} my={0.4} />)}
          {liso > 0.5 ? ys.map((y, i) => <path key={`s${i}`} d={`M${320 + i * 90} ${y - 40} q40 -14 80 0`} stroke="#FFFFFF" strokeWidth={8} fill="none" strokeLinecap="round" opacity={liso} />) : null}
          <g filter="url(#paVGrano)">
            {Array.from({length: 9}, (_, i) => {
              const q = easeIn(prog(t, tLl - 0.25 + i * 0.05, tLl + 0.55 + i * 0.05));
              const x0 = 320 + (i % 3) * 230, y0 = ys[i % 3] - 34;
              const p1: P = {x: x0 + 60, y: 1410 + ((x0 + 60) / 1280) * 120 - 50};
              const q1 = clamp(q / 0.5), q2 = clamp((q - 0.5) / 0.5);
              const a = q2 * 9 + i, rr = (1 - q2) * 110;
              const x = q < 0.5 ? lerp(x0, p1.x, q1) : lerp(p1.x, 800, q2 * 0.6) + Math.cos(a) * rr * q2, y = q < 0.5 ? lerp(y0, p1.y, q1 * q1) : lerp(p1.y, 1520, q2) + Math.sin(a) * rr * 0.3 * q2;
              return <Granito key={i} t={t} x={x} y={y} s={0.5 * (1 - q2 * 0.7)} fase={i} boca={q > 0 ? 'o' : 'feliz'} brazos={q > 0 ? 1 : 0.2} />;
            })}
          </g>
        </Cam>
        <Vin />
      </g>
    );
  }
  const k = ease(prog(t, tSa, tRe + 0.3));
  const sx = lerp(540, 720, k), sy = lerp(830, 1260, k);
  const charco = easeOut(prog(t, tRe + 0.1, tRe + 0.5));
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={lerp(1.05, 1.1, prog(t, tY, d))} fx={540} fy={1020}>
        <rect x={-600} y={-600} width={2280} height={3200} fill="url(#paCuadros)" />
        <rect x={-600} y={-600} width={2280} height={3200} fill="#5A2A10" opacity={0.12} />
        <Sombra x={570} y={1060} rx={460} ry={420} o={0.7} />
        <g filter="url(#paVMet)"><circle cx={540} cy={1030} r={440} fill="url(#paPlato)" /></g>
        <circle cx={540} cy={1030} r={320} fill="#EDE7DB" />
        {charco > 0 ? <path d={blob(110, 9, 4, 0.3)} transform={`translate(720 1290) scale(${1.5 * charco} ${0.6 * charco})`} fill={TOM} opacity={0.9} /> : null}
        <Monton t={t} x={520} y={1060} w={460} h={140} n={10} liso={1} />
        {k > 0 ? <path d={`M540 850 Q${(540 + sx) / 2 + 40} ${(850 + sy) / 2} ${sx} ${sy}`} stroke={TOM} strokeWidth={30} fill="none" strokeLinecap="round" opacity={0.55} /> : null}
        <Espag t={t} x={430} y={960} solo="cara" w={44} s={1.25} cap boca={t > tRe ? 'o' : 'feliz'} mx={(sx - 430) / 300} my={0.6} />
        <Espag t={t} x={650} y={1080} solo="cara" w={44} boca={t > tRe ? 'o' : 'feliz'} mx={(sx - 650) / 300} my={0.5} fase={1} />
        <Salsa t={t} x={sx} y={sy} s={0.62} r={k * 30} estira={Math.sin(k * Math.PI) * 0.6} boca={t > tSa ? 'o' : 'feliz'} my={1} mx={0.5} />
        <g transform="translate(860 760) rotate(35)" filter="url(#paVMet)">
          <rect x={-18} y={0} width={36} height={360} rx={18} fill="url(#paAceroV)" />
          {[-30, -10, 10, 30].map((x) => <rect key={x} x={x - 5} y={-140} width={10} height={140} rx={5} fill="url(#paAceroV)" />)}
        </g>
        <Espag t={t} x={820} y={650} ang={95 + Math.sin(t * 4) * 6} len={lerp(120, 260, prog(t, tY, d))} w={26} amp={10} solo="cuerpo" liso={1} />
        {t > tRe ? [[260, 760], [820, 1180]].map(([x, y], i) => <Txt key={i} x={x} y={y} s={110} c="#E5392B" o={prog(t, tRe, tRe + 0.15)}>!</Txt>) : null}
      </Cam>
      <Vin />
    </g>
  );
};

// e8 · «¡Un cucharón de esa agua y la salsa se agarra a cada espagueti!»
const EscCucharon: React.FC<E> = ({t, d, c}) => {
  const tCu = c('cucharón'), tAg = c('agua'), tSa = c('salsa'), tGa = c('agarra'), tCa = c('cada'), tEs = c('espagueti');
  if (t < tGa) {
    const va = easeOut(prog(t, 0, tCu + 0.4));
    const lx = lerp(880, 640, va), ly = lerp(690, 900, va);
    const vierte = prog(t, tAg - 0.1, tAg + 0.15), vacio = prog(t, tAg + 0.1, tSa + 0.2);
    const crema = ease(prog(t, tAg + 0.1, tSa + 0.3));
    return (
      <g>
        <LuzDefs /><MisDefs />
        <Cam z={lerp(1.0, 1.07, prog(t, 0, tGa))} fx={540} fy={1000}>
          <Fogon t={t} />
          <g transform="translate(170 640) rotate(-12)">
            <g filter="url(#paVMad)"><rect x={-150} y={-110} width={300} height={220} rx={22} fill="url(#paMadera)" /></g>
            {[[-60, -30, 20], [20, 10, -30], [70, -40, 60], [-30, 50, 120]].map(([x, y, r], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${r})`} filter={i === 0 ? 'url(#paVHoja)' : undefined}><path d="M0 -44 C30 -24 30 24 0 44 C-30 24 -30 -24 0 -44 Z" fill="#3E9A3E" /><path d="M0 -40 L0 40" stroke="#1E5A22" strokeWidth={3} /></g>)}
          </g>
          <g filter="url(#paVMet)"><circle cx={880} cy={690} r={200} fill="url(#paAceroV)" /></g>
          <circle cx={880} cy={690} r={176} fill="url(#paTurbiaC)" />
          <g filter="url(#paVGrano)">{[[820, 640], [930, 620], [850, 760], [960, 730]].map(([x, y], i) => <Granito key={i} t={t} x={x + Math.sin(t * 2 + i) * 10} y={y} s={0.42} fase={i} boca="risa" brazos={0.8} />)}</g>
          <Vaho t={t} x={880} y={640} w={260} n={5} alto={260} o={0.35} />
          {Array.from({length: 22}, (_, i) => { const a = (i / 22) * Math.PI * 2, h = 34 + Math.sin(t * 10 + i) * 8; return <path key={i} d={`M${480 + Math.cos(a) * 340} ${1100 + Math.sin(a) * 340} L${480 + Math.cos(a + 0.06) * (370 + h)} ${1100 + Math.sin(a + 0.06) * (370 + h)} L${480 + Math.cos(a + 0.12) * 340} ${1100 + Math.sin(a + 0.12) * 340} Z`} fill="url(#paLlama)" />; })}
          <g filter="url(#paVMet)">
            <rect x={60} y={1360} width={320} height={60} rx={30} fill="#2A2A2A" transform="rotate(40 220 1390)" />
            <circle cx={480} cy={1100} r={350} fill="#3A4248" />
          </g>
          <circle cx={480} cy={1100} r={300} fill="#F39478" />
          <circle cx={480} cy={1100} r={300} fill="url(#paTomG)" opacity={0.25 + crema * 0.75} />
          {Array.from({length: 7}, (_, i) => <ellipse key={i} cx={360 + rnd(i, 41) * 260} cy={960 + rnd(i, 42) * 280} rx={50 + rnd(i, 43) * 40} ry={22} fill="#FBD2C0" opacity={0.6 * (1 - crema)} />)}
          {crema > 0 ? <path d="M330 960 Q420 900 520 930" stroke="#FFFFFF" strokeWidth={14} fill="none" strokeLinecap="round" opacity={0.6 * crema} /> : null}
          <g filter="url(#paVEsp)">{[[260, 1210, -30], [600, 1260, 200], [640, 980, 160]].map(([x, y, a], i) => <Espag key={i} t={t} x={x} y={y} ang={a} len={240} w={34} amp={12} fase={i} solo="cuerpo" fil={false} salsa={crema * 0.8} />)}</g>
          {[[260, 1210], [600, 1260], [640, 980]].map(([x, y], i) => <Espag key={i} t={t} x={x} y={y} w={34} fase={i} solo="cara" cap={i === 0} s={i === 0 ? 1.4 : 1} boca={crema > 0.5 ? 'risa' : 'o'} mx={0.3} my={-0.5} />)}
          <Salsa t={t} x={450} y={1090} s={0.72} brillo={crema} boca={crema > 0.5 ? 'risa' : 'triste'} my={-0.8} mx={0.6} />
          {vierte > 0 && vacio < 1 ? <path d={`M${lx - 60} ${ly + 40} Q${lx - 100} ${ly + 120} ${lx - 150 + Math.sin(t * 20) * 6} ${ly + 200}`} stroke="#EAF6F0" strokeWidth={34 * (1 - vacio * 0.7)} fill="none" strokeLinecap="round" opacity={0.92} /> : null}
          <g transform={`translate(${lx} ${ly}) rotate(${-vierte * 35})`}>
            <g filter="url(#paVMet)">
              <rect x={40} y={-30} width={520} height={34} rx={17} fill="url(#paAceroV)" transform="rotate(-38)" />
              <circle r={96} fill="url(#paAcero)" />
            </g>
            <circle r={76} fill="url(#paTurbiaC)" opacity={1 - vacio} />
            {vacio < 0.7 ? <Granito t={t} x={0} y={0} s={0.42} boca="risa" brazos={1} /> : null}
          </g>
          <Cartel x={560} y={1500} k={prog(t, tSa, tSa + 0.25)} texto="¡CREMOSA!" s={66} c="#FFD84A" r={-3} />
          <Chispas x={500} y={1000} k={prog(t, tSa, tSa + 0.4)} r={260} c="#FFFFFF" />
        </Cam>
        <Vin />
      </g>
    );
  }
  const capa = ease(prog(t, tGa, tCa + 0.1));
  const zoom = ease(prog(t, tCa - 0.05, tCa + 0.3));
  const ys = [760, 1040, 1320];
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={lerp(1.0, 1.5, zoom)} fx={lerp(540, 380, zoom)} fy={lerp(1040, 1040, zoom)}>
        <rect x={-600} y={-600} width={2280} height={3200} fill="#A8200F" />
        {Array.from({length: 14}, (_, i) => <path key={i} d={blob(70 + rnd(i, 51) * 70, 8, i, 0.3)} transform={`translate(${rnd(i, 52) * 1200 - 60 + Math.sin(t + i) * 20} ${400 + rnd(i, 53) * 1400})`} fill="url(#paTomG)" opacity={0.75} />)}
        {Array.from({length: 10}, (_, i) => { const q = (t * 0.7 + rnd(i, 54)) % 1; return <circle key={`b${i}`} cx={rnd(i, 55) * 1080} cy={1600 - q * 1200} r={8 + rnd(i, 56) * 14} fill="none" stroke="#FFB49A" strokeWidth={4} opacity={0.6 * (1 - q)} />; })}
        <g filter="url(#paVEsp)">{ys.map((y, i) => <Espag key={i} t={t} x={260} y={y} ang={2} len={900} w={68} amp={18} fase={i * 2} vel={1.2} solo="cuerpo" fil={false} salsa={clamp(capa * 1.3 - i * 0.15)} />)}</g>
        <g filter="url(#paVGrano)">{Array.from({length: 6}, (_, i) => { const x = 460 + (i % 3) * 210, y = (ys[Math.floor(i / 3)] + ys[Math.floor(i / 3) + 1]) / 2; return <Granito key={i} t={t} x={x} y={y + Math.sin(t * 3 + i) * 8} s={0.62} fase={i} boca="risa" manos={[{x: -40 + Math.sin(t * 4 + i) * 6, y: -150}, {x: 40, y: 150}]} />; })}</g>
        {ys.map((y, i) => <Espag key={i} t={t} x={260} y={y} w={68} fase={i * 2} solo="cara" cap={i === 1} s={i === 1 ? 1.15 : 0.95} salsa={clamp(capa * 1.3 - i * 0.15)} boca={i === 1 && t > tEs ? 'risa' : 'feliz'} mx={0.6} my={0} cs={0.38} />)}
        {t > tEs ? <g transform={`translate(330 930) scale(${back(prog(t, tEs, tEs + 0.25))}) rotate(${t * 60})`}><path d="M0 -60 L14 -14 L60 0 L14 14 L0 60 L-14 14 L-60 0 L-14 -14 Z" fill="#FFF2A8" /></g> : null}
      </Cam>
      <Vin />
    </g>
  );
};

// Móvil con el reel en pantalla y el botón de enviar
const MovilIG: React.FC<{t: number; x: number; y: number; s?: number; r?: number; pulsa?: number}> = ({t, x, y, s = 1, r = 0, pulsa = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <rect x={-196} y={-376} width={392} height={752} rx={60} fill="#101418" />
    <clipPath id="paClipIG"><rect x={-176} y={-356} width={352} height={712} rx={46} /></clipPath>
    <g clipPath="url(#paClipIG)">
      <rect x={-176} y={-356} width={352} height={712} fill="#0E3B44" />
      <rect x={-176} y={-60} width={352} height={300} fill="url(#paAgua)" />
      <rect x={-176} y={-80} width={352} height={26} fill="url(#paCapa)" />
      <rect x={-196} y={-80} width={30} height={330} fill="url(#paAcero)" /><rect x={166} y={-80} width={30} height={330} fill="url(#paAcero)" />
      {[0, 1, 2].map((i) => <path key={i} d={`M${-110 + i * 30} ${150 - i * 20} q60 -60 120 0 t60 20`} stroke={ESP} strokeWidth={14} fill="none" strokeLinecap="round" />)}
      <path d={GOTA} transform="translate(0 -130) scale(0.3)" fill="url(#paOro)" />
      <rect x={-176} y={236} width={352} height={120} fill="#0A0E10" />
      <path d="M-120 280 c-14 -20 -40 -6 -26 14 l26 22 l26 -22 c14 -20 -12 -34 -26 -14z" fill="#FF4A6A" />
      <rect x={-50} y={262} width={50} height={40} rx={12} fill="none" stroke="#fff" strokeWidth={6} />
      <circle cx={100} cy={290} r={42 + pulsa * 12} fill="#FFD84A" opacity={0.35 + pulsa * 0.4} />
      <Avion x={100} y={290} s={0.36} r={-10} />
    </g>
    <rect x={-56} y={-346} width={112} height={26} rx={13} fill="#101418" />
  </g>
);

// e9 · «Mándaselo a quien enjuaga la pasta en el grifo.»
const EscEnvia: React.FC<E> = ({t, d, c}) => {
  const tMa = c('Mándaselo'), tEn = c('enjuaga'), tGr = c('grifo');
  const v = ease(prog(t, tMa, tMa + 0.75));
  const ax = lerp(832, 200, v), ay = lerp(1190, 880, v) - Math.sin(v * Math.PI) * 300;
  const corta = t > tGr + 0.05;
  const w = corta ? 0 : 34;
  const llega = golpe(t, tMa + 0.75, 0.4);
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={lerp(1.15, 1.21, prog(t, 0, d))} fx={525} fy={830}>
        <Cocina t={t} vx={330} vy={440} calido={1} />
        <Vaho t={t} x={120} y={1180} w={140} n={5} alto={300} o={0.4} />
        <Persona t={t} x={170} y={1240} s={0.88} boca={corta || t > tMa + 0.75 ? 'o' : 'feliz'} mx={v > 0.4 && v < 1 ? 0.3 : 0.9} my={v > 0.4 && v < 1 ? -0.6 : 0.3} manoD={{x: 57, y: -68}} ropa="#E8802E" />
        <Encimera y0={1300} />
        <g transform="translate(600 740) scale(0.62)"><Grifo x={0} y={0} abre={corta ? 0 : 0.5} /></g>
        <Chorro t={t} x={445} y0={768} y1={1150} w={w} />
        <Colador x={420} y={1196} s={0.56}>
          <Monton t={t} x={0} y={-30} w={460} h={80} n={7} />
          <Espag t={t} x={120} y={-150} solo="cara" w={44} s={1.6} cap boca={corta ? 'risa' : 'triste'} mx={-0.8} my={-0.6} rc={corta ? 0 : Math.sin(t * 16) * (t > tEn ? 16 : 6)} />
        </Colador>
        <MovilIG t={t} x={760} y={980} s={0.72} r={6} pulsa={golpe(t, tMa, 0.5)} />
        {v > 0 && v < 1 ? <Avion x={ax} y={ay} s={0.9} r={lerp(-20, -150, v)} /> : null}
        {v > 0 && v < 1 ? Array.from({length: 6}, (_, i) => { const vv = Math.max(0, v - i * 0.05); return <circle key={i} cx={lerp(832, 200, vv)} cy={lerp(1190, 880, vv) - Math.sin(vv * Math.PI) * 300} r={12 - i * 1.5} fill="#FFD84A" opacity={0.7 - i * 0.1} />; }) : null}
        <Chispas x={200} y={880} k={1 - llega} r={140} />
        {corta ? <Txt x={330} y={830} s={100} c="#FFE27A" o={prog(t, tGr, tGr + 0.1)}>!</Txt> : null}
      </Cam>
      <Vin />
    </g>
  );
};

// Tarjeta de papel que cae sobre la mesa (k 0→1)
const Tarjeta: React.FC<{x: number; y: number; r?: number; k: number; w?: number; h?: number; children?: React.ReactNode}> = ({x, y, r = 0, k, w = 460, h = 330, children}) => {
  if (k <= 0) return null;
  const q = easeIn(k), sc = lerp(1.6, 1, q);
  return (
    <g transform={`translate(${x} ${y}) rotate(${r + (1 - q) * 14}) scale(${sc})`} opacity={clamp(k * 3)}>
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={28} fill="#3A1A08" opacity={0.3} transform={`translate(${10 + (1 - q) * 40} ${14 + (1 - q) * 50})`} />
      <g filter="url(#paVPap)"><rect x={-w / 2} y={-h / 2} width={w} height={h} rx={28} fill="#FFF8EA" /></g>
      {children}
    </g>
  );
};

// Taza de cerámica azul (vista de lado) con agua turbia hasta nivel 0→1
const Taza: React.FC<{t: number; x: number; y: number; s?: number; nivel?: number}> = ({t, x, y, s = 1, nivel = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <g filter="url(#paVGota)">
      <path d="M100 -40 C170 -40 170 70 100 70" stroke="url(#paTaza)" strokeWidth={26} fill="none" />
      <path d="M-110 -90 L110 -90 L96 90 Q0 110 -96 90 Z" fill="url(#paTaza)" />
    </g>
    <ellipse cx={0} cy={-90} rx={110} ry={24} fill="#22488A" />
    <ellipse cx={0} cy={-90} rx={96} ry={18} fill="#E8F6F0" opacity={nivel} />
    {nivel > 0.5 ? <Granito t={t} x={0} y={-112} s={0.42} boca="risa" brazos={1} /> : null}
    <rect x={-80} y={-60} width={16} height={120} rx={8} fill="#fff" opacity={0.3} />
  </g>
);

// e10 · «Remueve al principio, no enjuagues y guarda una taza.»
const EscRegla: React.FC<E> = ({t, d, c}) => {
  const tRe = c('Remueve'), tNo = c('no'), tGu = c('guarda'), tTa = c('taza');
  const k1 = prog(t, tRe - 0.12, tRe + 0.12), k2 = prog(t, tNo - 0.12, tNo + 0.12), k3 = prog(t, tGu - 0.12, tGu + 0.12);
  const B = t >= tGu;
  const z = B ? lerp(1.06, 1.1, prog(t, tGu, d)) : lerp(1.0, 1.04, prog(t, 0, tGu));
  const sac = Math.sin(t * 12) * 1.5 * prog(t, tTa + 0.3, d);
  const nivel = easeOut(prog(t, tTa, tTa + 0.3));
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={z} fx={540} fy={B ? 1080 : 1000}>
        <rect x={-600} y={-600} width={2280} height={3200} fill="url(#paMadera)" />
        <rect x={-600} y={-600} width={2280} height={3200} fill="#fff" filter="url(#madera)" opacity={0.55} />
        <path d="M-600 300 L700 300 L-200 2400 L-600 2400 Z" fill="url(#paRayo)" opacity={0.35} />
        {Array.from({length: 30}, (_, i) => <circle key={i} cx={620 + rnd(i, 11) * 360} cy={560 + rnd(i, 12) * 240} r={3 + rnd(i, 13) * 5} fill="#FFF8EA" opacity={0.7} />)}
        <g transform="translate(1000 520)" filter="url(#paVMet)"><circle r={200} fill="url(#paAceroV)" /><circle r={40} fill="#2A3238" /></g>
        <g transform={`translate(120 1460) rotate(${-20 + Math.sin(t * 1.4) * 3})`}>{[0, 1, 2, 3, 4].map((i) => <g key={i} transform={`rotate(${i * 30 - 60}) translate(0 -70)`} filter={i === 0 ? 'url(#paVHoja)' : undefined}><path d="M0 -50 C34 -26 34 26 0 50 C-34 26 -34 -26 0 -50 Z" fill="#3E9A3E" /><path d="M0 -44 L0 44" stroke="#1E5A22" strokeWidth={3} /></g>)}</g>
        <Tarjeta x={300} y={640} r={-4 + sac} k={k1}>
          <circle cx={-40} cy={-50} r={86} fill="url(#paAguaC)" stroke="#9AA7AF" strokeWidth={14} />
          <g transform={`rotate(${t * 200} -40 -50)`}><path d="M10 -50 A50 50 0 1 1 -40 -100" stroke="#fff" strokeWidth={9} fill="none" strokeLinecap="round" /></g>
          <Cuchara x={0} y={-60} ang={-30} s={0.32} />
          <Txt x={0} y={130} s={56} c="#2A1710">remueve</Txt>
          <g transform={`translate(170 -110) scale(${back(prog(t, tRe + 0.2, tRe + 0.45))})`}><circle r={44} fill="#3FC26A" /><path d="M-20 0 L-5 16 L22 -14" stroke="#fff" strokeWidth={10} fill="none" strokeLinecap="round" strokeLinejoin="round" /></g>
        </Tarjeta>
        <Tarjeta x={790} y={900} r={3 + sac} k={k2}>
          <g transform="translate(40 -150) scale(0.36)"><Grifo x={0} y={0} abre={0.4} /></g>
          <Chorro t={t} x={-50} y0={-130} y1={30} w={24} />
          <g transform={`translate(-20 -40) scale(${back(prog(t, tNo + 0.1, tNo + 0.35))})`} stroke="#E5392B" strokeWidth={24} strokeLinecap="round"><line x1={-80} y1={-80} x2={80} y2={80} /><line x1={80} y1={-80} x2={-80} y2={80} /></g>
          <Txt x={0} y={130} s={48} c="#2A1710">no enjuagues</Txt>
        </Tarjeta>
        <Tarjeta x={320} y={1200} r={-2 + sac} k={k3}>
          <Taza t={t} x={0} y={-20} s={0.75} nivel={nivel} />
          {nivel > 0 && nivel < 1 ? Array.from({length: 6}, (_, i) => <circle key={i} cx={Math.cos(-0.5 - i * 0.4) * 110 * nivel} cy={-100 + Math.sin(-0.5 - i * 0.4) * 90 * nivel} r={9} fill="#E8F6F0" />) : null}
          <Txt x={0} y={135} s={44} c="#2A1710">guarda una taza</Txt>
        </Tarjeta>
        <Sombra x={800} y={1440} rx={170} ry={50} />
        <g filter="url(#paVMet)"><ellipse cx={790} cy={1390} rx={170} ry={90} fill="url(#paPlato)" /></g>
        <Monton t={t} x={790} y={1400} w={230} h={40} n={4} />
        <Espag t={t} x={860} y={1370} ang={-70 + Math.sin(t * 5) * 10} len={170} w={36} amp={30} ond={0.03} solo="cuerpo" />
        <Espag t={t} x={750} y={1310} solo="cara" w={44} s={1.3} cap boca={t > tTa ? 'risa' : 'feliz'} rc={Math.sin(t * 6) * 8} mx={t < tNo ? -0.6 : t < tGu ? 0.3 : -0.9} my={-0.5} />
      </Cam>
      <Vin />
    </g>
  );
};

// Papelito con un truco que vuela
const Papelito: React.FC<{x: number; y: number; r?: number; k: number; texto: string}> = ({x, y, r = 0, k, texto}) => {
  if (k <= 0) return null;
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${back(k)})`}>
      <g filter="url(#paVPap)"><path d="M-120 -50 L120 -54 L116 50 L-116 54 Z" fill="#FFF3C4" /></g>
      <Txt x={0} y={16} s={46} c="#2A1710">{texto}</Txt>
    </g>
  );
};

// Escena de cocina de noche (problema y alivio): mismo sitio
const MesaNoche: React.FC<{t: number; calido?: number}> = ({t, calido = 0}) => (
  <g>
    <Cocina t={t} noche={1 - calido * 0.25} vx={830} vy={460} lampara={470} calido={calido} />
    {calido > 0 ? <rect x={-600} y={-600} width={2280} height={3200} fill="#FFB060" opacity={0.12 * calido} /> : null}
    <g transform="translate(170 620)">
      <circle r={74} fill="#6B3E1E" /><circle r={62} fill="#FFF6E2" />
      <line x1={0} y1={0} x2={-38} y2={0} stroke="#2A1710" strokeWidth={9} strokeLinecap="round" />
      <line x1={0} y1={0} x2={Math.sin(t * 0.3) * 50} y2={-Math.cos(t * 0.3) * 50} stroke="#2A1710" strokeWidth={6} strokeLinecap="round" />
    </g>
  </g>
);

// e11 · «Entre tantos trucos, cocinar parece un examen que siempre suspendes.»
const EscProblema: React.FC<E> = ({t, d, c}) => {
  const tTr = c('trucos'), tEx = c('examen'), tSu = c('suspendes');
  const frente = ease(prog(t, tTr - 0.1, tTr + 0.3)), cae = ease(prog(t, tSu - 0.1, tSu + 0.4));
  const B = t >= tEx;
  const z = B ? lerp(1.32, 1.38, prog(t, tEx, d)) : lerp(1.1, 1.15, prog(t, 0, tEx));
  const caen = easeIn(prog(t, tEx - 0.1, tEx + 0.35));
  const trucos = ['aceite', 'grifo', 'sal', 'tapa'];
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={z} fx={B ? 560 : 540} fy={B ? 1080 : 890}>
        <MesaNoche t={t} />
        <Persona t={t} x={470} y={1250} s={1} boca="triste" ojeras={1} frente={frente} cae={cae} mx={B ? 0.6 : Math.cos(t * 1.6)} my={B ? 0.8 : 0} />
        <Encimera y0={1250} />
        <g transform="translate(880 1200)"><OllaVacia x={0} y={0} s={0.42} /><rect x={-68} y={-70} width={136} height={14} rx={7} fill="#C9D2D8" /></g>
        <Vaho t={t} x={880} y={1110} w={140} n={5} alto={280} o={0.5} />
        <g transform="translate(200 1420) rotate(10)"><rect x={-70} y={-120} width={140} height={240} rx={24} fill="#101418" /><rect x={-58} y={-106} width={116} height={212} rx={14} fill="#1E262C" /></g>
        <g transform="translate(660 1410) rotate(-6)">
          <g filter="url(#paVPap)"><rect x={-200} y={-110} width={400} height={220} rx={14} fill="#FFFDF4" /></g>
          {[0, 1, 2, 3].map((i) => <line key={i} x1={-170} y1={-60 + i * 40} x2={170} y2={-60 + i * 40} stroke="#9EC4E0" strokeWidth={3} />)}
          <line x1={-120} y1={-110} x2={-120} y2={110} stroke="#E58A8A" strokeWidth={3} />
          {B ? <g transform={`scale(${back(prog(t, tEx, tEx + 0.25))})`}><Txt x={20} y={-10} s={100} c="#D9261A">4/10</Txt></g> : null}
          {t > tEx + 0.3 ? <g transform={`translate(0 60) rotate(-10) scale(${lerp(1.8, 1, easeIn(prog(t, tEx + 0.3, tEx + 0.5)))})`} opacity={0.85}><rect x={-190} y={-50} width={380} height={100} rx={12} fill="none" stroke="#D9261A" strokeWidth={10} /><Txt x={0} y={22} s={64} c="#D9261A">SUSPENSO</Txt></g> : null}
        </g>
        {trucos.map((tx, i) => {
          const a = (i / 4) * Math.PI * 2 + t * 1.7, k = prog(t, tTr - 0.35 + i * 0.12, tTr - 0.1 + i * 0.12);
          const ox = 470 + Math.cos(a) * 330, oy = 960 + Math.sin(a) * 190;
          const fx = [120, 300, 920, 1010][i], fy = [1300, 1470, 1300, 1440][i];
          return <Papelito key={i} x={lerp(ox, fx, caen)} y={lerp(oy, fy, caen)} r={Math.sin(a) * 12 + caen * (i * 30 - 40)} k={k} texto={tx} />;
        })}
        {t > tSu ? <ellipse cx={500} cy={1000 + (t - tSu) * 40} rx={30 + (t - tSu) * 120} ry={18 + (t - tSu) * 50} fill="#FFFFFF" opacity={0.6 * (1 - prog(t, tSu, tSu + 0.5))} /> : null}
      </Cam>
      <Vin />
    </g>
  );
};

// e12 · «Con Caluru sigues un paso, luego otro, y cocinar deja de darte miedo.»
const EscCaluru: React.FC<E> = ({t, d, c}) => {
  const tUn = c('un'), tPa = c('paso'), tLu = c('luego'), tOt = c('otro'), tDe = c('deja'), tMi = c('miedo');
  const fase = t < tLu ? 0 : t < tDe ? 1 : 2;
  const z = fase === 0 ? lerp(1.08, 1.13, prog(t, 0, tLu)) : fase === 1 ? lerp(1.3, 1.36, prog(t, tLu, tDe)) : lerp(1.1, 1.15, prog(t, tDe, d));
  const fx = fase === 1 ? 700 : 540, fy = fase === 1 ? 990 : 900;
  const feliz = t > tDe;
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={z} fx={fx} fy={fy}>
        <MesaNoche t={t} calido={1} />
        <circle cx={700} cy={960} r={520} fill="url(#paHaloV)" opacity={0.6} />
        <Persona t={t} x={250} y={1300} s={0.9} boca={feliz ? 'risa' : 'feliz'} mx={0.9} my={0.2} manoD={{x: 244, y: -222}} manoI={feliz ? {x: -170, y: -330} : undefined} />
        <Encimera y0={1300} />
        <Movil id="pa12" x={700} y={960} s={0.58} sub="Modo cocina" brillo={golpe(t, tPa, 0.4) + golpe(t, tOt, 0.4)}>
          {t < tLu ? (
            <PantallaCocina t={t} t0={-1} paso="Paso 1 de 3" lineas={['Echa la pasta', 'al agua que hierve']} tiempo="¡ya!" tIni={tUn} tFin={tPa + 0.2} dibujo={<g><rect x={-130} y={-60} width={260} height={130} rx={20} fill="#9AA7AF" /><rect x={-114} y={-44} width={228} height={100} rx={12} fill="url(#paAgua)" />{[0, 1, 2].map((i) => <line key={i} x1={-60 + i * 50} y1={-120} x2={-40 + i * 50} y2={20} stroke={ESP} strokeWidth={12} strokeLinecap="round" />)}</g>} />
          ) : (
            <PantallaCocina t={t} t0={tLu} paso="Paso 2 de 3" lineas={['Remueve', 'al principio']} tiempo="¡ya!" tIni={tLu} tFin={tOt + 0.2} dibujo={<g><circle r={90} fill="url(#paAguaC)" stroke="#9AA7AF" strokeWidth={14} /><g transform={`rotate(${t * 220})`}><path d="M50 0 A50 50 0 1 1 0 -50" stroke="#fff" strokeWidth={10} fill="none" strokeLinecap="round" /></g></g>} />
          )}
        </Movil>
        <OllaVacia x={720} y={1400} s={0.5} />
        <Vaho t={t} x={720} y={1310} w={180} n={5} alto={260} o={0.5} />
        <g filter="url(#paVEsp)">{[0, 1, 2, 3].map((i) => <path key={i} d={`M${640 + i * 50} 1326 q${10 + i * 4} -40 ${-6 + i * 6} -70`} stroke={ESP} strokeWidth={14} fill="none" strokeLinecap="round" />)}</g>
        <Espag t={t} x={590} y={1330} ang={-80 + Math.sin(t * 5) * 12} len={120} w={34} amp={26} ond={0.035} solo="cuerpo" />
        <Espag t={t} x={570} y={1280} solo="cara" w={44} s={1.25} cap boca={feliz ? 'risa' : 'feliz'} mx={0.6} my={-0.7} rc={Math.sin(t * 4) * 6} />
        <g transform="translate(170 1400) rotate(-8)">
          <g filter="url(#paVPap)"><rect x={-130} y={-80} width={260} height={160} rx={14} fill="#3E74C8" /></g>
          <rect x={-130} y={-80} width={24} height={160} fill="#22488A" />
          {feliz ? <g transform={`rotate(-12) scale(${lerp(1.8, 1, easeIn(prog(t, tDe, tDe + 0.2)))})`}><rect x={-125} y={-36} width={250} height={72} rx={10} fill="#E8FFF0" stroke="#2F9468" strokeWidth={8} /><Txt x={0} y={16} s={44} c="#2F9468">APROBADO</Txt></g> : null}
        </g>
        <Chispas x={700} y={960} k={prog(t, tMi - 0.1, tMi + 0.4)} r={420} c="#7CF0A0" n={14} />
        <Chispas x={250} y={1000} k={prog(t, tDe, tDe + 0.4)} r={200} c="#FFE27A" />
        {feliz ? Array.from({length: 16}, (_, i) => { const q = prog(t, tDe + i * 0.03, tDe + 1 + i * 0.03); return q > 0 ? <rect key={i} x={rnd(i, 61) * 1000 + 40} y={480 + q * 1000 * (0.6 + rnd(i, 62) * 0.4)} width={18} height={10} fill={['#7CF0A0', '#FFD84A', '#FF8A6A'][i % 3]} transform={`rotate(${t * 300 + i * 40} ${rnd(i, 61) * 1000 + 49} ${485 + q * 1000 * (0.6 + rnd(i, 62) * 0.4)})`} /> : null; }) : null}
      </Cam>
      <Vin />
    </g>
  );
};

// e13 · «Si tienes iPhone, comenta APP y te envío Caluru.»
const EscCTA: React.FC<E> = ({t, d, c}) => {
  const tIp = c('iPhone'), tCo = c('comenta'), tAp = c('APP'), tEn = c('envío'), tCa = c('Caluru');
  const vuelve = ease(prog(t, d - 0.5, d - 0.05));
  const z = lerp(lerp(1.1, 1.14, prog(t, 0, d - 0.5)), 1.0, vuelve), fy = lerp(1010, 980, vuelve);
  const sc = 1 + golpe(t, tCo, 0.3) * 0.08 + golpe(t, tAp, 0.3) * 0.12;
  const v = ease(prog(t, tEn - 0.35, tEn));
  const NY = 800;
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={z} fx={540} fy={fy}>
        <Cocina t={t} vx={780} vy={420} />
        <OllaCorte t={t} x0={40} x1={1040} ny={NY} fondo={1620} nb={18} />
        <path d={`M40 ${NY - 16} L1040 ${NY - 16} L1040 ${NY + 22} L40 ${NY + 22} Z`} fill="url(#paCapa)" />
        <Nudo t={t} x={540} y={1300} R={300} aprieta={0} boca="risa" bocaE="risa" my={-0.8} />
        <rect x={-600} y={-600} width={2280} height={3200} fill="#06222A" opacity={0.3 * (1 - vuelve)} />
        <Gota t={t} x={880} y={NY - 60} s={0.6} r={Math.sin(t * 4) * 8} boca="risa" mx={-0.8} my={-0.3} />
        <Salsa t={t} x={830} y={1470} s={0.5} boca="risa" mx={-0.7} my={-0.6} brillo={0.6} />
        <g filter="url(#paVGrano)">{[[150, 900], [930, 1040]].map(([x, y], i) => <Granito key={i} t={t} x={x} y={y + Math.sin(t * 3 + i) * 10} s={0.55} fase={i} boca="risa" brazos={1} />)}</g>
        <g transform={`translate(540 760) scale(${sc})`}>
          <path d="M-360 -150 Q-360 -170 -330 -170 L330 -170 Q360 -170 360 -140 L360 110 Q360 140 330 140 L-120 140 L-210 220 L-200 140 L-330 140 Q-360 140 -360 110 Z" fill="#06130E" opacity={0.3} transform="translate(10 14)" />
          <path d="M-360 -150 Q-360 -170 -330 -170 L330 -170 Q360 -170 360 -140 L360 110 Q360 140 330 140 L-120 140 L-210 220 L-200 140 L-330 140 Q-360 140 -360 110 Z" fill="#FFFDF4" stroke="#2F9468" strokeWidth={10} />
          <Txt x={0} y={60} s={220} c="#2F9468" ls={8}>APP</Txt>
        </g>
        <Chispas x={540} y={760} k={prog(t, tAp, tAp + 0.4)} r={380} c="#FFD84A" n={14} />
        <Movil id="pa13" x={290} y={1190} s={0.4} entra={easeOut(prog(t, tIp - 0.35, tIp))} sub="Modo cocina">
          <PantallaCocina t={t} t0={-1} paso="Paso 2 de 3" lineas={['Remueve', 'al principio']} tiempo="¡ya!" tIni={0} tFin={tAp} />
        </Movil>
        {v > 0 && v < 1 ? <Avion x={lerp(540, 660, v)} y={lerp(860, 1150, v) - Math.sin(v * Math.PI) * 160} s={0.8} r={lerp(20, 60, v)} /> : null}
        <TarjetaCaluru t={t} t0={tEn} x={670} y={1180} s={0.8} />
        <Chispas x={670} y={1180} k={prog(t, tCa, tCa + 0.4)} r={260} c="#7CF0A0" />
      </Cam>
      <Vin />
    </g>
  );
};

export const tramos: Tramo[] = [
  {de: 0, a: 0, C: EscGancho},
  {de: 1, a: 1, C: EscFinal},
  {de: 2, a: 2, C: EscFlota},
  {de: 3, a: 3, C: EscPegamento},
  {de: 4, a: 4, C: EscDoble},
  {de: 5, a: 5, C: EscRemueve},
  {de: 6, a: 6, C: EscEnjuaga},
  {de: 7, a: 7, C: EscResbala},
  {de: 8, a: 8, C: EscCucharon},
  {de: 9, a: 9, C: EscEnvia},
  {de: 10, a: 10, C: EscRegla},
  {de: 11, a: 11, C: EscProblema},
  {de: 12, a: 12, C: EscCaluru},
  {de: 13, a: 13, C: EscCTA},
];
