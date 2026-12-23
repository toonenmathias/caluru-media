import React from 'react';
import {Cam, Txt, Fuente, E, P, Tramo, back, clamp, ease, easeIn, easeOut, golpe, lerp, prog, rnd} from '../base';
import {LuzDefs, Vol, G, Sombra, Vaho, Vin, Cara, Boca, blob, hilo, Rot} from '../luz';
import {Movil, PantallaCocina, MiniReel, EnvioVuela, ComentarioAPP} from '../kit';

// ════════════════════ PAPAS CRUJIENTES: la capita de puré ════════════════════
const sn = Math.sin, cs = Math.cos;

const MisDefs: React.FC = () => (
  <defs>
    <Vol id="pcPiel" b={14} s="#4A2410" so={0.55} lo={0.45} e={0.35} ex={26} tex={['0.045', 3.2]} />
    <Vol id="pcBlanda" b={20} s="#8A7A40" so={0.35} lo={0.4} e={0.12} ex={18} />
    <Vol id="pcDorada" b={11} s="#5A1E04" so={0.6} lo={0.55} e={0.9} ex={30} tex={['0.07', 4.5]} />
    <Vol id="pcHerv" b={16} s="#A08440" so={0.4} lo={0.6} e={0.45} ex={22} tex={['0.03', 1.6]} />
    <Vol id="pcMetal" b={8} s="#1A2028" so={0.6} lo={0.7} e={1} ex={44} />
    <Vol id="pcCel" b={10} s="#8A6A30" so={0.45} lo={0.6} e={0.5} ex={24} />
    <Vol id="pcAgua" b={12} s="#0E4A7A" so={0.5} lo={0.8} e={1.1} ex={40} />
    <Vol id="pcTela" b={9} s="#5A1010" so={0.45} lo={0.35} e={0.2} ex={20} />
    <Vol id="pcPiel2" b={14} s="#8A4A2A" so={0.4} lo={0.5} e={0.35} ex={28} />
    <G id="pcGPiel" c={[[0, '#E2B074'], [0.55, '#B47A42'], [1, '#6E4220']]} />
    <G id="pcGBlanda" c={[[0, '#FFF6D2'], [0.6, '#E9DCA4'], [1, '#BFAE72']]} />
    <G id="pcGDorada" c={[[0, '#FFEA9A'], [0.45, '#F0AE40'], [0.85, '#C8701E'], [1, '#8A400E']]} />
    <G id="pcGHerv" c={[[0, '#FFFBE6'], [0.6, '#F7E7B0'], [1, '#DCC27A']]} />
    <G id="pcGPure" c={[[0, '#FFFFFA'], [0.6, '#FBF3DC'], [1, '#EAD9AA']]} />
    <G id="pcGCarne" c={[[0, '#FFFDF0'], [0.7, '#FBF0C8'], [1, '#EBD69A']]} />
    <G id="pcGCel" c={[[0, '#FFF8E0'], [0.65, '#F3E0AE'], [1, '#D9B878']]} />
    <G id="pcGAlm" c={[[0, '#FFFFFF'], [0.6, '#F4F0E6'], [1, '#CFC6B4']]} />
    <G id="pcGAlmDor" c={[[0, '#FFF0B0'], [0.55, '#EDA640'], [1, '#A8581A']]} />
    <G id="pcGBici" c={[[0, '#F0FAFF'], [0.5, '#8FC8F6'], [1, '#2F66C0']]} />
    <G id="pcGGota" c={[[0, '#F2FCFF'], [0.5, '#86D0F2'], [1, '#2A84C4']]} />
    <G id="pcGRojo" c={[[0, '#FF7A66'], [0.6, '#E0302A'], [1, '#981018']]} />
    <G id="pcGPielH" c={[[0, '#FBD8B8'], [0.6, '#EBB48C'], [1, '#C8865C']]} />
    <G id="pcGAjo" c={[[0, '#FFFFF6'], [0.6, '#F4EEDA'], [1, '#D2C49E']]} />
    <G id="pcGOliva" c={[[0, '#C8D870'], [0.6, '#7E9A2E'], [1, '#3E5410']]} />
    <G id="pcGAceite" cx="45%" cy="40%" c={[[0, '#FFF1A0'], [0.5, '#F2C640'], [1, '#B8800E']]} />
    <G id="pcGHorno" cx="50%" cy="45%" r="70%" c={[[0, '#FFD27A'], [0.35, '#F58A2A'], [0.75, '#A8360C'], [1, '#3A0E02']]} />
    <G id="pcGAgua" cx="50%" cy="50%" r="55%" c={[[0, '#D8F4F4'], [0.55, '#8CCFDA'], [1, '#3C8EA6']]} />
    <G id="pcGAguaT" cx="50%" cy="50%" r="55%" c={[[0, '#D6FFF4'], [0.55, '#7EE0CC'], [1, '#2C9E9A']]} />
    <G id="pcGMicro" cx="50%" cy="35%" r="85%" c={[[0, '#7A3E18'], [0.55, '#3E1A08'], [1, '#140602']]} />
    <G id="pcGMicroA" cx="50%" cy="20%" r="90%" c={[[0, '#3E8C96'], [0.5, '#1C4658'], [1, '#08141E']]} />
    <G id="pcGPino" cx="50%" cy="40%" r="85%" c={[[0, '#2E7A4E'], [0.55, '#14462C'], [1, '#051A0F']]} />
    <G id="pcGHalo" cx="50%" cy="50%" r="50%" c={[[0, '#FFE6A0', 0.85], [0.5, '#FFB44A', 0.35], [1, '#FF8A2A', 0]]} />
    <G id="pcGMonstruo" cx="40%" cy="30%" c={[[0, '#5A4A7A'], [1, '#1A1030']]} />
    <G id="pcGArandano" c={[[0, '#FF6A7A'], [0.6, '#C8102E'], [1, '#6A0418']]} />
    <linearGradient id="pcGAcero" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#F4F8FA" /><stop offset="0.45" stopColor="#A9B4BC" /><stop offset="1" stopColor="#5A6670" /></linearGradient>
    <linearGradient id="pcGAceroH" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#5A6670" /><stop offset="0.3" stopColor="#E8EEF2" /><stop offset="0.6" stopColor="#9AA6B0" /><stop offset="1" stopColor="#46525C" /></linearGradient>
    <linearGradient id="pcGNoche" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1A1838" /><stop offset="0.5" stopColor="#3A2238" /><stop offset="1" stopColor="#5A3020" /></linearGradient>
    <linearGradient id="pcGTibia" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#7A3A2A" /><stop offset="0.5" stopColor="#C8703A" /><stop offset="1" stopColor="#F0B060" /></linearGradient>
    <linearGradient id="pcGVentana" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0A1438" /><stop offset="1" stopColor="#2A4A8A" /></linearGradient>
    <linearGradient id="pcGMadera" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#C88A50" /><stop offset="0.4" stopColor="#9A5E2E" /><stop offset="1" stopColor="#5A3014" /></linearGradient>
    <linearGradient id="pcGMantel" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#C8282A" /><stop offset="1" stopColor="#6A0A12" /></linearGradient>
    <linearGradient id="pcGChorro" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#D8960E" /><stop offset="0.4" stopColor="#FFE27A" /><stop offset="1" stopColor="#C88A0A" /></linearGradient>
    <linearGradient id="pcGCapa" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFFFFF" stopOpacity="0.95" /><stop offset="1" stopColor="#FFF4D0" stopOpacity="0.6" /></linearGradient>
  </defs>
);

// ─────────── LA PAPA (cruda Russet, blanda, hervida, con capa de puré, dorada) ───────────
type Est = 'cruda' | 'blanda' | 'dorada' | 'hervida';
const GR: Record<Est, string> = {cruda: 'url(#pcGPiel)', blanda: 'url(#pcGBlanda)', dorada: 'url(#pcGDorada)', hervida: 'url(#pcGHerv)'};
const FIL: Record<Est, string> = {cruda: 'pcPiel', blanda: 'pcBlanda', dorada: 'pcDorada', hervida: 'pcHerv'};
type PP = {t: number; x: number; y: number; s?: number; r?: number; est?: Est; boca?: Boca; mx?: number; my?: number; sq?: number; gorro?: boolean; bigote?: boolean; sem?: number; sudor?: number; brillo?: number; pure?: number; dora?: number; capa?: 'todo' | 'cuerpo' | 'cara'; fase?: number; rubor?: number; brazos?: number; gorroDormir?: boolean; cara?: boolean};
const formaPapa = (est: Est, sem: number, f: number) => est === 'dorada' ? blob(150, 24, sem, 0.2, f) : est === 'hervida' ? blob(150, 7, sem, 0.34, f) : blob(150, 11, sem, est === 'blanda' ? 0.22 : 0.14, f);
const Papa: React.FC<PP> = ({t, x, y, s = 1, r = 0, est = 'cruda', boca = 'feliz', mx = 0, my = 0, sq = 0, gorro = false, bigote = false, sem = 3, sudor = 0, brillo = 0, pure = 0, dora = 0, capa = 'todo', fase = 0, rubor = 0, brazos = 0, gorroDormir = false, cara = true}) => {
  const resp = sn(t * 3 + fase) * 0.025;
  const [ex, ey] = est === 'blanda' ? [1.32, 0.74] : est === 'hervida' ? [1.05, 0.92] : [1.24, 0.88];
  const q = sq + resp;
  const T = `translate(${x} ${y}) rotate(${r}) scale(${s})`;
  const forma = formaPapa(est, sem, t * 0.6 + fase);
  const cuerpo = (
    <g transform={T}>
      <g transform={`scale(${ex * (1 + q * 0.14)} ${ey * (1 - q * 0.14)})`}>
        <path d={forma} fill={GR[est]} />
        {est === 'cruda' ? [[-70, -40], [50, 30], [95, -55], [-95, 45], [10, 75], [-20, -85], [110, 40]].map(([a, b], i) => <g key={i}><ellipse cx={a} cy={b} rx={10} ry={6} fill="#4E2C12" opacity={0.55} /><ellipse cx={a - 2} cy={b - 3} rx={5} ry={2.5} fill="#F0C890" opacity={0.6} /></g>) : null}
        {est === 'blanda' ? [0, 1, 2, 3].map((i) => <path key={i} d={`M${-100 + i * 60} ${-60 + (i % 2) * 30} q20 ${18 + i * 4} 8 ${44 + i * 6}`} stroke="#B09A5E" strokeWidth={7} fill="none" opacity={0.55} strokeLinecap="round" />) : null}
        {est === 'hervida' ? [[-60, -60], [70, -30], [-20, 60], [80, 70]].map(([a, b], i) => <circle key={i} cx={a} cy={b} r={6 + i * 2} fill="#E9D190" opacity={0.6} />) : null}
        {pure > 0 ? <g opacity={pure}><path d={blob(162, 30, sem + 5, 0.12, t * 2)} fill="url(#pcGPure)" opacity={0.92} />{Array.from({length: 9}, (_, i) => <circle key={i} cx={sn(i * 2.3) * 110} cy={cs(i * 1.7) * 90} r={8 + rnd(i, sem) * 9} fill="#FFFFFF" opacity={0.7} />)}</g> : null}
        {dora > 0 ? <g opacity={dora}><path d={blob(156, 24, sem + 9, 0.2)} fill="url(#pcGDorada)" /></g> : null}
        {est === 'dorada' || dora > 0.5 ? <g opacity={est === 'dorada' ? 1 : dora}>{Array.from({length: 16}, (_, i) => <circle key={i} cx={sn(i * 2.1 + sem) * 120} cy={cs(i * 1.3 + sem) * 100} r={4 + rnd(i, 7) * 7} fill={i % 3 ? '#B8601A' : '#FFF2B8'} opacity={0.75} />)}<path d="M-90 -30 l25 18 l-10 22 M60 -70 l18 22 l22 -6 M20 60 l-18 18" stroke="#8A3A0A" strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.6} /></g> : null}
      </g>
    </g>
  );
  const caraG = (
    <g transform={T}>
      {brillo > 0 ? <g opacity={brillo}>{[[-120, -110], [130, -90], [150, 60]].map(([a, b], i) => { const k = 0.6 + 0.4 * sn(t * 9 + i * 2); return <path key={i} transform={`translate(${a} ${b}) scale(${k})`} d="M0 -34 Q4 -4 34 0 Q4 4 0 34 Q-4 4 -34 0 Q-4 -4 0 -34Z" fill="#FFF8D0" />; })}</g> : null}
      {brazos > 0 ? [-1, 1].map((l) => { const a = sn(t * 14 + l) * 0.5 + 0.5; const hx = l * lerp(210, 60, a * brazos), hy = lerp(-10, -80, a * brazos); return <g key={l}><path d={`M${l * 160} 20 Q${l * 220} -10 ${hx} ${hy}`} stroke="#7A4A1E" strokeWidth={14} fill="none" strokeLinecap="round" /><circle cx={hx} cy={hy} r={16} fill={est === 'dorada' ? '#E9A23B' : '#E2C890'} /></g>; }) : null}
      {cara ? <Cara t={t + fase} x={0} y={-22} s={0.52} mx={mx} my={my} boca={boca} /> : null}
      {rubor > 0 ? [-1, 1].map((l) => <ellipse key={l} cx={l * 62} cy={14} rx={34} ry={16} fill="#FF5A6A" opacity={0.55 * rubor} />) : null}
      {bigote ? [-1, 1].map((l) => <path key={l} d={`M${l * 6} 22 q${l * 30} ${-14 + sn(t * 5) * 6} ${l * 58} 2 q${l * 22} 12 ${l * 40} -10`} stroke="#FFFFFF" strokeWidth={11} fill="none" strokeLinecap="round" opacity={0.88} />) : null}
      {sudor > 0 ? [0, 1].map((i) => { const k = (t * 1.3 + i * 0.5) % 1; return <path key={i} d="M0 -22 C10 -8 14 2 14 8 A14 14 0 0 1 -14 8 C-14 2 -10 -8 0 -22Z" transform={`translate(${140 - i * 20} ${-90 + k * 70})`} fill="#9FDCFF" opacity={sudor * (1 - k)} />; }) : null}
      {gorro ? <g transform={`translate(30 -118) rotate(${16 + sn(t * 2.4 + fase) * 4})`}><path d="M-92 8 Q-30 -150 92 -128 Q60 -64 82 8 Z" fill="url(#pcGRojo)" /><path d="M-60 -10 Q-20 -110 70 -118" stroke="#FFB0A0" strokeWidth={8} fill="none" opacity={0.5} strokeLinecap="round" /><circle cx={92 + sn(t * 3) * 6} cy={-128} r={28} fill="#FFFDF6" /><rect x={-104} y={-8} width={200} height={42} rx={21} fill="#FFFDF6" /><rect x={-96} y={-4} width={190} height={12} rx={6} fill="#E8E2D4" opacity={0.7} /></g> : null}
      {gorroDormir ? <g transform="translate(-20 -112) rotate(-20)"><path d="M-90 8 Q-20 -120 120 -60 Q150 -10 170 30 Q60 -40 80 8 Z" fill="#4A6AD8" /><circle cx={172} cy={34} r={24} fill="#FFFDF6" /><rect x={-100} y={-8} width={196} height={38} rx={19} fill="#FFFDF6" />{[0, 1, 2].map((i) => <circle key={i} cx={-30 + i * 50} cy={-40 - i * 14} r={9} fill="#FFE27A" />)}</g> : null}
    </g>
  );
  if (capa === 'cuerpo') return cuerpo;
  if (capa === 'cara') return caraG;
  return <g><g filter={`url(#${pure > 0.5 ? 'pcHerv' : FIL[est]})`}>{cuerpo}</g>{caraG}</g>;
};
// Varias papas con un solo filtro
const Papas: React.FC<{ps: PP[]; fil?: string}> = ({ps, fil}) => (
  <g>
    <g filter={`url(#${fil ?? FIL[ps[0]?.est ?? 'cruda']})`}>{ps.map((p, i) => <Papa key={i} {...p} capa="cuerpo" />)}</g>
    {ps.map((p, i) => <Papa key={`c${i}`} {...p} capa="cara" />)}
  </g>
);

// Media papa partida: se ve la carne por dentro (blanda: pálida y aguada · crujiente: costra dorada gruesa)
const MediaPapa: React.FC<{x: number; y: number; s?: number; r?: number; cruje?: boolean; t: number}> = ({x, y, s = 1, r = 0, cruje = false, t}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <g filter={`url(#${cruje ? 'pcDorada' : 'pcBlanda'})`}>
      <path d={cruje ? blob(150, 26, 11, 0.16) : blob(150, 12, 12, 0.14)} transform="scale(1.25 0.82)" fill={cruje ? 'url(#pcGDorada)' : '#C9B67A'} />
    </g>
    <path d={blob(cruje ? 118 : 140, 14, 13, 0.08)} transform="scale(1.25 0.8)" fill={cruje ? 'url(#pcGCarne)' : '#E6DDB0'} />
    {cruje ? Array.from({length: 7}, (_, i) => <ellipse key={i} cx={sn(i * 2) * 80} cy={cs(i * 3) * 40} rx={14} ry={9} fill="#FFFFFF" opacity={0.75} />) : [0, 1, 2].map((i) => <path key={i} d={`M${-90 + i * 70} -20 q10 30 0 60`} stroke="#BFAF78" strokeWidth={6} fill="none" opacity={0.7} />)}
    {cruje ? <path d="M-140 -10 Q-120 -90 0 -100 Q120 -96 146 -20" stroke="#FFF2A0" strokeWidth={8} fill="none" opacity={0.6} strokeLinecap="round" /> : <g>{[0, 1].map((i) => { const k = (t * 0.8 + i * 0.5) % 1; return <ellipse key={i} cx={-40 + i * 80} cy={30 + k * 60} rx={8} ry={12} fill="#9FDCFF" opacity={0.7 * (1 - k)} />; })}</g>}
  </g>
);

// ─────────── cocina y objetos ───────────
const COLS = ['#FFB43A', '#FF4A3A', '#5AE07A', '#FFE07A', '#4AB0FF'];
const Guirnalda: React.FC<{t: number; x0: number; x1: number; y: number; sag?: number; n?: number; apaga?: number; s?: number}> = ({t, x0, x1, y, sag = 70, n = 12, apaga = 0, s = 1}) => {
  const cx = (x0 + x1) / 2, cy = y + sag * 2;
  return (
    <g>
      <path d={`M${x0} ${y} Q${cx} ${cy} ${x1} ${y}`} stroke="#1E3A22" strokeWidth={6 * s} fill="none" />
      {Array.from({length: n}, (_, i) => {
        const u = (i + 0.5) / n, px = (1 - u) * (1 - u) * x0 + 2 * u * (1 - u) * cx + u * u * x1, py = (1 - u) * (1 - u) * y + 2 * u * (1 - u) * cy + u * u * y;
        const on = clamp((0.65 + 0.35 * sn(t * 4 + i * 1.7)) * (1 - apaga * (i % 3 === 0 ? 1 : 0.6 + 0.4 * sn(t * 20 + i))));
        const col = COLS[i % COLS.length];
        return (
          <g key={i} transform={`translate(${px} ${py}) scale(${s})`}>
            <circle cy={20} r={40} fill={col} opacity={0.3 * on} />
            <ellipse cy={20} rx={12} ry={18} fill={col} opacity={0.35 + 0.65 * on} />
            <ellipse cx={-4} cy={14} rx={4} ry={6} fill="#fff" opacity={0.7 * on} />
            <rect x={-7} y={-2} width={14} height={10} rx={3} fill="#2E4A30" />
          </g>
        );
      })}
    </g>
  );
};

const Arbolito: React.FC<{t: number; x: number; y: number; s?: number}> = ({t, x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <g filter="url(#b8)">
      {[0, 1, 2].map((i) => <path key={i} d={`M0 ${-300 + i * 110} L${120 + i * 50} ${-130 + i * 120} L${-120 - i * 50} ${-130 + i * 120} Z`} fill={['#2E7A44', '#24683A', '#1A5230'][i]} />)}
      <rect x={-22} y={110} width={44} height={60} fill="#5A3014" />
    </g>
    {Array.from({length: 12}, (_, i) => <circle key={i} cx={sn(i * 2.4) * (40 + (i % 4) * 35)} cy={-230 + i * 28} r={10} fill={COLS[i % 5]} opacity={0.5 + 0.5 * sn(t * 3 + i)} />)}
    <path d="M0 -330 l10 22 l24 2 l-18 15 l6 24 l-22 -13 l-22 13 l6 -24 l-18 -15 l24 -2 Z" fill="#FFE07A" />
  </g>
);

// Cocina de noche (calido 0→1: misma cocina con luz cálida)
const Cocina: React.FC<{t: number; calido?: number; mesa?: number; arbol?: boolean; apaga?: number}> = ({t, calido = 0, mesa = 1300, arbol = true, apaga = 0}) => (
  <g>
    <rect x={-400} y={-400} width={1880} height={2800} fill="url(#pcGNoche)" />
    <rect x={-400} y={-400} width={1880} height={2800} fill="url(#pcGTibia)" opacity={calido} />
    {Array.from({length: 40}, (_, i) => <rect key={i} x={-200 + (i % 10) * 160} y={760 + Math.floor(i / 10) * 140} width={150} height={130} rx={8} fill="#fff" opacity={0.035} />)}
    <g>
      <rect x={600} y={150} width={400} height={500} rx={20} fill="url(#pcGVentana)" />
      {Array.from({length: 18}, (_, i) => <circle key={i} cx={620 + rnd(i, 3) * 360 + sn(t + i) * 10} cy={160 + ((rnd(i, 4) * 480 + t * (40 + rnd(i) * 40)) % 480)} r={4 + rnd(i, 5) * 5} fill="#fff" opacity={0.8} />)}
      <path d="M600 560 Q700 520 800 556 Q900 530 1000 560 L1000 650 L600 650 Z" fill="#E8F2FF" opacity={0.85} />
      <rect x={790} y={150} width={20} height={500} fill="#3A2A2A" /><rect x={600} y={390} width={400} height={20} fill="#3A2A2A" />
      <rect x={590} y={140} width={420} height={520} rx={24} fill="none" stroke="#4A3430" strokeWidth={22} />
      <rect x={570} y={650} width={460} height={30} rx={8} fill="#6A4A3A" />
    </g>
    <rect x={-200} y={80} width={700} height={300} rx={16} fill="#2A1A24" opacity={0.7} />
    {[0, 1, 2].map((i) => <rect key={i} x={-180 + i * 230} y={100} width={210} height={260} rx={12} fill="#3A2430" opacity={0.8} />)}
    {[0, 1, 2].map((i) => <circle key={`p${i}`} cx={-90 + i * 230 + 90} cy={330} r={9} fill="#C8A070" />)}
    {arbol ? <Arbolito t={t} x={120} y={1060} s={1.1} /> : null}
    <Guirnalda t={t} x0={-80} x1={1160} y={430} sag={60} n={13} apaga={apaga} />
    {calido > 0 ? <circle cx={540} cy={600} r={900} fill="url(#pcGHalo)" opacity={calido * 0.35} /> : null}
    {mesa < 2000 ? <g>
      <rect x={-400} y={mesa} width={1880} height={1200} fill="url(#pcGMadera)" />
      <rect x={-400} y={mesa} width={1880} height={1200} fill="#fff" filter="url(#madera)" opacity={0.35} />
      <rect x={-400} y={mesa - 8} width={1880} height={26} fill="#E8B880" opacity={0.6} />
    </g> : null}
  </g>
);

// Charola en perspectiva: children dentro (y negativa = hacia el fondo)
const Charola: React.FC<{x: number; y: number; w: number; h?: number; r?: number; children?: React.ReactNode}> = ({x, y, w, h = 150, r = 0, children}) => (
  <g transform={`translate(${x} ${y}) rotate(${r})`}>
    <path d={`M${-w / 2 + 50} ${-h} L${w / 2 - 50} ${-h} L${w / 2} 0 L${-w / 2} 0 Z`} fill="#3E444C" />
    <path d={`M${-w / 2 + 50} ${-h} L${w / 2 - 50} ${-h} L${w / 2 - 40} ${-h + 18} L${-w / 2 + 40} ${-h + 18} Z`} fill="#9AA6B0" />
    <path d={`M${-w / 2 + 90} ${-h + 40} L${-w / 2 + 160} ${-h + 40} L${-w / 2 + 100} -20 L${-w / 2 + 40} -20 Z`} fill="#fff" opacity={0.08} />
    {children}
    <g filter="url(#pcMetal)"><path d={`M${-w / 2 - 10} -6 L${w / 2 + 10} -6 L${w / 2 - 6} 44 L${-w / 2 + 6} 44 Z`} fill="url(#pcGAcero)" /></g>
  </g>
);

// Horno abierto visto de frente
const Horno: React.FC<{t: number; x?: number; y: number; w: number; h: number; calor?: number}> = ({t, x = 540, y, w, h, calor = 0}) => {
  const L = x - w / 2, R = x + w / 2, T = y - h / 2, B = y + h / 2, d = 110;
  const zig = (yy: number) => `M${L + d + 20} ${yy} ` + Array.from({length: 12}, (_, i) => `L${L + d + 20 + (i + 1) * ((w - 2 * d - 40) / 12)} ${yy + (i % 2 ? -14 : 14)}`).join(' ');
  const g = 0.6 + 0.4 * sn(t * 6) * 0.3 + calor * 0.5;
  return (
    <g>
      <rect x={L - 50} y={T - 50} width={w + 100} height={h + 100} rx={40} fill="#20242A" />
      <rect x={L - 50} y={T - 50} width={w + 100} height={h + 100} rx={40} fill="none" stroke="#5A646E" strokeWidth={8} />
      <rect x={L} y={T} width={w} height={h} fill="url(#pcGHorno)" />
      <path d={`M${L} ${T} L${L + d} ${T + d} L${L + d} ${B - d} L${L} ${B} Z`} fill="#5A1A04" opacity={0.55} />
      <path d={`M${R} ${T} L${R - d} ${T + d} L${R - d} ${B - d} L${R} ${B} Z`} fill="#5A1A04" opacity={0.55} />
      <path d={`M${L} ${T} L${R} ${T} L${R - d} ${T + d} L${L + d} ${T + d} Z`} fill="#3A0E02" opacity={0.5} />
      <path d={`M${L} ${B} L${R} ${B} L${R - d} ${B - d} L${L + d} ${B - d} Z`} fill="#7A2A08" opacity={0.6} />
      {[T + d + 60, B - d - 10].map((yy, i) => <g key={i}><path d={zig(yy)} stroke="#FF5A1A" strokeWidth={30} fill="none" opacity={0.5 * g} filter="url(#b8)" /><path d={zig(yy)} stroke={calor > 0.5 ? '#FFD04A' : '#FF3A10'} strokeWidth={12} fill="none" strokeLinejoin="round" /></g>)}
      {Array.from({length: 9}, (_, i) => <line key={i} x1={L + d + i * ((w - 2 * d) / 8)} y1={B - d - 120} x2={L + d + i * ((w - 2 * d) / 8)} y2={B - d + 40} stroke="#3A2A20" strokeWidth={6} opacity={0.5} />)}
      <line x1={L + d - 20} y1={B - d - 120} x2={R - d + 20} y2={B - d - 120} stroke="#8A7A6A" strokeWidth={10} />
      {calor > 0 ? Array.from({length: 6}, (_, i) => { const k = (t * 1.2 + i / 6) % 1; return <path key={i} d={`M${L + 150 + i * (w - 300) / 5} ${B - d - k * 400} q20 -30 0 -60 q-20 -30 0 -60`} stroke="#FFE0A0" strokeWidth={8} fill="none" opacity={calor * 0.5 * sn(k * Math.PI)} />; }) : null}
    </g>
  );
};

// Celdas microscópicas (bolsitas de la papa)
const Celula: React.FC<{x: number; y: number; r: number; sem: number; t: number}> = ({x, y, r, sem, t}) => (
  <g transform={`translate(${x} ${y})`}>
    <path d={blob(r, 9, sem, 0.14, t * 0.8 + sem)} fill="url(#pcGCel)" />
    {[0, 1, 2, 3].map((i) => <ellipse key={i} cx={sn(i * 2.2 + sem) * r * 0.45} cy={cs(i * 1.9 + sem) * r * 0.4} rx={r * 0.17} ry={r * 0.13} fill="#FFFFFF" opacity={0.75} />)}
  </g>
);
// Cuerda de pectina entre dos puntos (corte 0→1: se parte y se retrae)
const Pectina: React.FC<{a: P; b: P; t: number; corte?: number}> = ({a, b, t, corte = 0}) => {
  const m = {x: (a.x + b.x) / 2, y: (a.y + b.y) / 2};
  if (corte <= 0) {
    const d = `M${a.x} ${a.y} Q${m.x + sn(t * 4 + a.x) * 8} ${m.y + 10} ${b.x} ${b.y}`;
    return <g><path d={d} stroke="#C89A1A" strokeWidth={16} fill="none" strokeLinecap="round" /><path d={d} stroke="#FFD84A" strokeWidth={9} fill="none" strokeLinecap="round" strokeDasharray="10 8" strokeDashoffset={-t * 20} /></g>;
  }
  const k = easeOut(corte);
  return (
    <g opacity={1 - k * 0.6}>
      {[a, b].map((p, i) => { const e = {x: lerp(m.x, p.x, k * 0.7), y: lerp(m.y, p.y, k * 0.7) + 20 * k}; const dd = `M${p.x} ${p.y} Q${(p.x + e.x) / 2} ${(p.y + e.y) / 2 + 18 * k} ${e.x} ${e.y}`; return <g key={i}><path d={dd} stroke="#C89A1A" strokeWidth={16} fill="none" strokeLinecap="round" /><path d={dd} stroke="#FFD84A" strokeWidth={9} fill="none" strokeLinecap="round" /></g>; })}
    </g>
  );
};

// Bicarbonato: montoncito de polvo azul con gafas
const Bici: React.FC<{t: number; x: number; y: number; s?: number; r?: number; boca?: Boca; tijera?: number; saluda?: number; fase?: number}> = ({t, x, y, s = 1, r = 0, boca = 'feliz', tijera = -1, saluda = 0, fase = 0}) => (
  <g transform={`translate(${x} ${y + sn(t * 5 + fase) * 6}) rotate(${r}) scale(${s})`}>
    <path d={blob(90, 16, 21 + fase, 0.22, t * 3)} fill="url(#pcGBici)" />
    {Array.from({length: 10}, (_, i) => <circle key={i} cx={sn(i * 2.7) * 80} cy={cs(i * 1.9) * 70} r={4 + (i % 3) * 2} fill="#E8F6FF" opacity={0.8} />)}
    {Array.from({length: 5}, (_, i) => <circle key={`p${i}`} cx={sn(t * 3 + i * 2) * 110} cy={60 + ((t * 40 + i * 30) % 60)} r={4} fill="#9CCBF8" opacity={0.7} />)}
    <Cara t={t + fase} y={-16} s={0.4} boca={boca} />
    {[-1, 1].map((l) => <circle key={l} cx={l * 25} cy={-16} r={26} fill="none" stroke="#1C2A4A" strokeWidth={6} />)}
    <path d="M-3 -18 Q0 -24 3 -18" stroke="#1C2A4A" strokeWidth={5} fill="none" />
    {tijera >= 0 ? <g transform={`translate(96 10) rotate(${-20})`}>
      <path d="M0 0 L-6 -10" stroke="#5A3A20" strokeWidth={10} strokeLinecap="round" />
      {[-1, 1].map((l) => <g key={l} transform={`rotate(${l * (6 + 22 * Math.abs(sn(tijera * 12)))})`}><path d="M0 0 L60 0" stroke="#D8E0E8" strokeWidth={9} strokeLinecap="round" /><circle cx={-14} cy={l * 10} r={10} fill="none" stroke="#E0302A" strokeWidth={6} /></g>)}
    </g> : null}
    {saluda > 0 ? <g><path d={`M-80 10 Q-120 -20 ${-130 + sn(t * 16) * 14} -70`} stroke="#5A8AD8" strokeWidth={12} fill="none" strokeLinecap="round" /><circle cx={-130 + sn(t * 16) * 14} cy={-74} r={13} fill="#8FC8F6" /></g> : null}
  </g>
);

// Granito de almidón (bolita blanca con carita)
const Almidon: React.FC<{t: number; x: number; y: number; s?: number; boca?: Boca; dora?: number; fase?: number; hombros?: number; mx?: number; my?: number}> = ({t, x, y, s = 1, boca = 'feliz', dora = 0, fase = 0, hombros = 0, mx = 0, my = 0}) => {
  const enc = hombros * Math.abs(sn(t * 6));
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {hombros > 0 ? [-1, 1].map((l) => <g key={l}><path d={`M${l * 44} 10 L${l * 70} ${-10 - enc * 30} L${l * 86} ${-30 - enc * 34}`} stroke="#E8E0D0" strokeWidth={10} fill="none" strokeLinecap="round" strokeLinejoin="round" /></g>) : null}
      <ellipse rx={50} ry={46} fill="url(#pcGAlm)" />
      {dora > 0 ? <ellipse rx={50} ry={46} fill="url(#pcGAlmDor)" opacity={dora} /> : null}
      <path d="M-30 -24 Q-10 -40 14 -36" stroke="#fff" strokeWidth={6} fill="none" opacity={0.8} strokeLinecap="round" />
      <Cara t={t + fase} y={-8} s={0.26} boca={boca} mx={mx} my={my} />
    </g>
  );
};

// Gotita de agua con carita
const Gota: React.FC<{t: number; x: number; y: number; s?: number; boca?: Boca; adios?: number; o?: number; fase?: number}> = ({t, x, y, s = 1, boca = 'feliz', adios = 0, o = 1, fase = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <path d="M0 -70 C26 -36 50 -6 50 20 A50 50 0 0 1 -50 20 C-50 -6 -26 -36 0 -70Z" fill="url(#pcGGota)" />
    <path d="M-26 0 Q-24 -20 -10 -38" stroke="#fff" strokeWidth={7} fill="none" opacity={0.8} strokeLinecap="round" />
    <Cara t={t + fase} y={14} s={0.26} boca={boca} />
    {adios > 0 ? <g><path d={`M40 20 Q70 0 ${78 + sn(t * 18 + fase) * 12} -30`} stroke="#5AB0E8" strokeWidth={9} fill="none" strokeLinecap="round" /><circle cx={78 + sn(t * 18 + fase) * 12} cy={-34} r={10} fill="#86D0F2" /></g> : null}
  </g>
);

const Ajo: React.FC<{t: number; x: number; y: number; s?: number; r?: number; boca?: Boca}> = ({t, x, y, s = 1, r = 0, boca = 'feliz'}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <g filter="url(#vQueso)"><path d="M0 -120 C20 -90 80 -40 80 30 C80 80 40 100 0 100 C-40 100 -80 80 -80 30 C-80 -40 -20 -90 0 -120Z" fill="url(#pcGAjo)" /></g>
    <path d="M0 -120 C-10 -60 -30 20 -10 96" stroke="#D8C89A" strokeWidth={5} fill="none" opacity={0.7} />
    <path d="M30 -60 C40 -10 40 50 24 94" stroke="#E8B8C8" strokeWidth={5} fill="none" opacity={0.6} />
    <Cara t={t + 1.3} y={10} s={0.36} boca={boca} />
  </g>
);

const Romero: React.FC<{t: number; x: number; y: number; s?: number; r?: number; boca?: Boca}> = ({t, x, y, s = 1, r = 0, boca = 'feliz'}) => (
  <g transform={`translate(${x} ${y}) rotate(${r + sn(t * 3) * 4}) scale(${s})`}>
    <g filter="url(#vHoja)">
      <path d="M0 160 C-6 60 6 -60 0 -180" stroke="#6A4A2A" strokeWidth={12} fill="none" strokeLinecap="round" />
      {Array.from({length: 18}, (_, i) => { const yy = 140 - i * 18, l = i % 2 ? 1 : -1; return <path key={i} d={`M0 ${yy} q${l * 30} -10 ${l * 64} -34`} stroke={i % 3 ? '#3E7A3A' : '#5A9A4A'} strokeWidth={12} fill="none" strokeLinecap="round" />; })}
    </g>
    <circle cy={-10} r={46} fill="#4E8A42" />
    <Cara t={t + 0.4} y={-14} s={0.28} boca={boca} />
  </g>
);

const Aceituna: React.FC<{t: number; x: number; y: number; s?: number; boca?: Boca}> = ({t, x, y, s = 1, boca = 'o'}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <g filter="url(#vBola)"><ellipse rx={70} ry={92} fill="url(#pcGOliva)" /></g>
    <Cara t={t + 2} y={0} s={0.3} boca={boca} />
  </g>
);

const Reloj: React.FC<{t: number; x: number; y: number; s?: number; vel?: number}> = ({t, x, y, s = 1, vel = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <g filter="url(#vDuro)"><circle r={110} fill="#C8483A" /></g>
    <circle r={88} fill="#FFFAF0" />
    {Array.from({length: 12}, (_, i) => <line key={i} x1={cs(i * 0.5236) * 72} y1={sn(i * 0.5236) * 72} x2={cs(i * 0.5236) * 82} y2={sn(i * 0.5236) * 82} stroke="#3A2A20" strokeWidth={6} />)}
    <line x1={0} y1={0} x2={sn(t * vel * 0.5) * 40} y2={-cs(t * vel * 0.5) * 40} stroke="#2A1A10" strokeWidth={10} strokeLinecap="round" />
    <line x1={0} y1={0} x2={sn(t * vel * 6) * 64} y2={-cs(t * vel * 6) * 64} stroke="#2A1A10" strokeWidth={6} strokeLinecap="round" />
    <circle r={10} fill="#2A1A10" />
  </g>
);

// Manopla de cocina navideña (agarra cosas: es la mano, sin brazo suelto)
const Manopla: React.FC<{x: number; y: number; s?: number; r?: number; l?: number}> = ({x, y, s = 1, r = 0, l = 1}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s * l} ${s})`}>
    <g filter="url(#pcTela)">
      <path d="M-60 140 L-70 -20 C-74 -90 -20 -120 20 -100 C50 -86 60 -50 56 0 L70 -30 C84 -50 110 -40 104 -14 L64 80 L60 140 Z" fill="url(#pcGRojo)" />
      <rect x={-80} y={120} width={160} height={70} rx={20} fill="#FFFDF6" />
    </g>
    {[0, 1, 2].map((i) => <path key={i} d={`M${-40 + i * 30} ${-40 + i * 40} l10 -10 l10 10 l-10 10z`} fill="#FFFDF6" opacity={0.8} />)}
  </g>
);

// Bocadillo de grito (siempre por debajo de y 430)
const Bocadillo: React.FC<{x: number; y: number; k: number; texto: string; s?: number; c?: string}> = ({x, y, k, texto, s = 1, c = '#FFFDF4'}) => {
  if (k <= 0) return null;
  const w = texto.length * 30 + 70;
  return (
    <g transform={`translate(${x} ${y}) scale(${back(k) * s})`}>
      <path d={`M${-w / 2} -46 Q${-w / 2} -60 ${-w / 2 + 20} -60 L${w / 2 - 20} -60 Q${w / 2} -60 ${w / 2} -46 L${w / 2} 30 Q${w / 2} 46 ${w / 2 - 20} 46 L-10 46 L-40 80 L-36 46 L${-w / 2 + 20} 46 Q${-w / 2} 46 ${-w / 2} 30 Z`} fill={c} stroke="#2A1710" strokeWidth={6} />
      <Txt x={0} y={4} s={52} c="#2A1710">{texto}</Txt>
    </g>
  );
};

// Estrella de golpe / chispa
const Chispa: React.FC<{x: number; y: number; k: number; s?: number; c?: string}> = ({x, y, k, s = 1, c = '#FFE27A'}) => {
  if (k <= 0 || k >= 1) return null;
  return <g transform={`translate(${x} ${y}) scale(${s})`} opacity={1 - k}>{Array.from({length: 8}, (_, i) => { const a = i * 0.785, r0 = 20 + k * 80; return <line key={i} x1={cs(a) * r0} y1={sn(a) * r0} x2={cs(a) * (r0 + 46)} y2={sn(a) * (r0 + 46)} stroke={c} strokeWidth={12} strokeLinecap="round" />; })}</g>;
};
// Destello blanco de transición
const Flash: React.FC<{k: number}> = ({k}) => (k > 0 ? <rect x={-100} y={-100} width={1280} height={2120} fill="#FFF8E8" opacity={clamp(k)} /> : null);

// Mujer (solo de hombros para arriba: una cabeza, sin manos)
const Mujer: React.FC<{t: number; x: number; y: number; s?: number; r?: number; cansada?: number; boca?: Boca; mx?: number; my?: number; suspiro?: number; feliz?: number}> = ({t, x, y, s = 1, r = 0, cansada = 0, boca = 'feliz', mx = 0, my = 0, suspiro = 0, feliz = 0}) => {
  const resp = sn(t * 2.2) * 4 - suspiro * 14;
  return (
    <g transform={`translate(${x} ${y + resp}) rotate(${r}) scale(${s})`}>
      <g filter="url(#pcTela)">
        <path d="M-260 420 C-250 260 -170 210 -80 196 L80 196 C170 210 250 260 260 420 Z" fill={feliz > 0.5 ? '#3E8A5A' : '#4A5A7A'} />
        <path d="M-120 420 L-110 250 Q0 280 110 250 L120 420 Z" fill="#F4EEDD" />
        <path d="M-110 250 L-150 210 M110 250 L150 210" stroke="#F4EEDD" strokeWidth={14} strokeLinecap="round" />
        <ellipse cx={-40} cy={350} rx={22} ry={14} fill="#C8783A" opacity={feliz > 0.5 ? 0 : 0.6} />
      </g>
      <rect x={-46} y={120} width={92} height={100} rx={30} fill="#E0A27A" />
      <g filter="url(#pcPiel2)">
        <path d="M-150 -40 C-170 -170 -60 -230 10 -226 C110 -222 170 -150 156 -30 C150 40 120 110 70 130 L-70 130 C-120 110 -146 40 -150 -40 Z" fill="#5A3020" />
        <ellipse cx={0} cy={0} rx={128} ry={150} fill="url(#pcGPielH)" />
      </g>
      <path d="M-130 -60 C-120 -150 -40 -170 30 -160 C90 -150 130 -110 134 -50 C100 -100 40 -120 -30 -104 C-80 -94 -110 -70 -130 -60Z" fill="#6A3A24" />
      <ellipse cx={-130} cy={10} rx={18} ry={30} fill="#E0A27A" /><ellipse cx={130} cy={10} rx={18} ry={30} fill="#E0A27A" />
      <Cara t={t} y={-10} s={0.62} boca={boca} mx={mx} my={my} sep={60} />
      {cansada > 0 ? [-1, 1].map((l) => <g key={l}><path d={`M${l * 37 - 30} -38 Q${l * 37} -46 ${l * 37 + 30} -38 L${l * 37 + 30} ${-38 + 30 * cansada} Q${l * 37} ${-30 + 30 * cansada} ${l * 37 - 30} ${-38 + 30 * cansada} Z`} fill="#E9AD84" /><path d={`M${l * 37 - 30} ${-38 + 30 * cansada} Q${l * 37} ${-30 + 30 * cansada} ${l * 37 + 30} ${-38 + 30 * cansada}`} stroke="#5A2A1A" strokeWidth={5} fill="none" /></g>) : null}
      {[-1, 1].map((l) => <path key={`c${l}`} d={cansada > 0 ? `M${l * 70} -76 L${l * 14} -64` : `M${l * 70} -70 Q${l * 40} ${-86 - feliz * 6} ${l * 12} -74`} stroke="#4A2414" strokeWidth={9} fill="none" strokeLinecap="round" />)}
      {suspiro > 0 ? <g opacity={suspiro}>{[0, 1, 2].map((i) => <circle key={i} cx={40 + i * 34} cy={80 + i * 10} r={14 + i * 8} fill="#E8F0FF" opacity={0.6 - i * 0.15} />)}</g> : null}
      <g transform={`translate(${-20} -190) rotate(${cansada > 0 ? -16 : -6})`}>
        <rect x={-110} y={-10} width={220} height={60} rx={14} fill="#FFFDF6" />
        <path d={blob(110, 7, 31, 0.2)} transform="translate(0 -70) scale(1.1 0.8)" fill="#FFFDF6" />
        <path d="M-90 30 L90 30" stroke="#E0D8C8" strokeWidth={6} />
      </g>
    </g>
  );
};

// Fondo microscópico
const Micro: React.FC<{t: number; azul?: boolean}> = ({t, azul = false}) => (
  <g>
    <rect x={-600} y={-600} width={2280} height={3200} fill={azul ? 'url(#pcGMicroA)' : 'url(#pcGMicro)'} />
    {Array.from({length: 22}, (_, i) => <circle key={i} cx={rnd(i, 51) * 1200 - 60 + sn(t + i) * 20} cy={((rnd(i, 52) * 2000 - t * (20 + rnd(i, 53) * 30)) % 2000 + 2000) % 2000} r={4 + rnd(i, 54) * 9} fill="#fff" opacity={0.08 + rnd(i, 55) * 0.1} />)}
  </g>
);

// Tazón de acero visto de lado (children = lo que asoma dentro)
const Tazon: React.FC<{x: number; y: number; s?: number; r?: number; children?: React.ReactNode; tapa?: number}> = ({x, y, s = 1, r = 0, children, tapa = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <ellipse cx={0} cy={-150} rx={360} ry={70} fill="#4A545E" />
    {children}
    <g filter="url(#pcMetal)"><path d="M-370 -150 C-360 80 -200 190 0 190 C200 190 360 80 370 -150 C300 -110 -300 -110 -370 -150 Z" fill="url(#pcGAceroH)" /></g>
    <path d="M-300 -90 C-280 40 -200 120 -120 150" stroke="#fff" strokeWidth={14} fill="none" opacity={0.45} strokeLinecap="round" />
    <ellipse cx={0} cy={-150} rx={372} ry={74} fill="none" stroke="#DDE4EA" strokeWidth={12} />
    {tapa > 0 ? <g transform={`translate(0 ${-176 - tapa * 30}) rotate(${sn(tapa * 40) * 6})`}><g filter="url(#pcMetal)"><path d="M-380 0 C-300 -120 300 -120 380 0 Z" fill="url(#pcGAcero)" /></g><rect x={-40} y={-110} width={80} height={30} rx={15} fill="#3A4048" /></g> : null}
  </g>
);

// ════════════════════════════ ESCENAS ════════════════════════════
const Base: React.FC = () => <g><LuzDefs /><MisDefs /></g>;

// e0 · «¡Mismas papas, mismo horno… unas blandas, otras crujientes!»
const EscGancho: React.FC<E> = ({t, d, c}) => {
  const tMis = c('mismo'), tBla = c('blandas'), tCru = c('crujientes');
  const k1 = easeOut(prog(t, tBla - 0.12, tBla + 0.16)), k2 = easeOut(prog(t, tCru - 0.12, tCru + 0.14)), kz = easeIn(prog(t, d - 0.4, d));
  const z = lerp(lerp(1.45 + 0.04 * t, 1.82, k1), 1.82, k2) + kz * 0.15;
  const fx = lerp(lerp(540, 350, k1), 745, k2), fy = lerp(lerp(1170, 1190, k1), 1180, k2);
  const bota = golpe(t, tMis, 0.3) * 22;
  const desinfla = ease(prog(t, tBla, tBla + 0.35));
  const salta = golpe(t, tCru, 0.4);
  const izq: PP[] = [[-120, -100, 0.33, 4], [0, -104, 0.33, 5], [120, -100, 0.33, 6], [-80, -36, 0.4, 7]].map(([x, y, s, sem], i) => ({t, x: 330 + x, y: 1250 + y - bota * (i % 2 ? 1 : 0.6), s, sem, est: 'blanda', boca: 'triste', sudor: 1, mx: -0.3, my: 0.5, sq: 0.5 * desinfla, fase: i, r: (i - 1.5) * 6}));
  const der: PP[] = [[-120, -100, 0.33, 14], [0, -104, 0.33, 15], [120, -100, 0.33, 16], [-80, -36, 0.4, 17]].map(([x, y, s, sem], i) => ({t, x: 750 + x, y: 1250 + y - bota * (i % 2 ? 0.6 : 1) - salta * 50 * (0.6 + rnd(i, 3) * 0.6), s, sem, est: 'dorada', boca: t > tCru ? 'risa' : 'feliz', brillo: 0.55 + salta * 0.45, mx: 0.2, my: -0.2, fase: i + 2, gorro: i === 1, r: (1.5 - i) * 5}));
  return (
    <g>
      <Base />
      <Cam z={z} fx={fx} fy={fy} rot={sn(t * 1.3) * 0.8}>
        <Cocina t={t} mesa={1560} />
        <Horno t={t} y={1110} w={900} h={760} calor={golpe(t, c('horno'), 0.6)} />
        <Vaho t={t} x={330} y={1150} w={300} alto={380} o={0.55} />
        <Vaho t={t + 0.4} x={750} y={1150} w={300} alto={380} o={0.55} />
        <Charola x={330} y={1262} w={390} h={150}><g transform="translate(-330 -1262)"><Papas ps={izq} /><MediaPapa t={t} x={392} y={1214} s={0.36 * (1 + golpe(t, tBla, 0.3) * 0.15)} r={-6} /></g></Charola>
        <Charola x={750} y={1262} w={390} h={150}><g transform="translate(-750 -1262)"><Papas ps={der} /><MediaPapa t={t} x={812} y={1214 - salta * 30} s={0.36 * (1 + salta * 0.2)} r={6} cruje /></g></Charola>
        {/* raya en zigzag: pelea de charolas */}
        <path d="M540 820 L510 920 L570 1000 L505 1100 L565 1180 L540 1290" stroke="#FFE27A" strokeWidth={16 + sn(t * 12) * 5} fill="none" strokeLinejoin="round" strokeLinecap="round" opacity={0.9} />
        {desinfla > 0 && desinfla < 1 ? <g opacity={1 - desinfla}>{[0, 1, 2].map((i) => <circle key={i} cx={300 + i * 30} cy={1110 - desinfla * 120 - i * 20} r={18 + i * 10} fill="#E8F0FF" opacity={0.6} />)}</g> : null}
        {salta > 0 ? Array.from({length: 12}, (_, i) => { const k = 1 - salta; return <path key={i} d={blob(10 + rnd(i, 4) * 8, 6, i, 0.4)} transform={`translate(${750 + cs(i * 0.9) * k * 260} ${1180 - sn(i * 0.9) * k * 200 + k * k * 160})`} fill="#F0AE40" />; }) : null}
        <Chispa x={750} y={1120} k={prog(t, tCru, tCru + 0.4)} s={1.4} />
        {/* puerta abierta del horno y manopla en primer plano */}
        <path d="M100 1530 L980 1530 L1120 1960 L-40 1960 Z" fill="#14181C" />
        <path d="M100 1530 L980 1530 L1120 1960 L-40 1960 Z" fill="#FF9A4A" opacity={0.12} />
        <path d="M220 1560 L420 1560 L300 1900 L80 1900 Z" fill="#fff" opacity={0.06} />
        <Manopla x={110 + sn(t * 2) * 6} y={1640} s={0.9} r={-28} />
      </Cam>
      <g filter="url(#b22)">{[[60, 560, '#FF4A3A'], [1030, 620, '#FFB43A'], [980, 1500, '#5AE07A']].map(([x, y, col], i) => <circle key={i} cx={(x as number) + sn(t + i) * 10} cy={y as number} r={70} fill={col as string} opacity={0.35} />)}</g>
      <Vin />
      <Flash k={prog(t, d - 0.12, d) * 0.9} />
    </g>
  );
};

// e1 · «Te enseño la capa invisible que lo decide.»
const EscCapa: React.FC<E> = ({t, d, c}) => {
  const tInv = c('invisible'), tDec = c('decide');
  const lupa = back(prog(t, 0, 0.3));
  if (t < tInv) {
    const lx = lerp(1300, 800, lupa), ly = 1110;
    return (
      <g>
        <Base />
        <Cam z={1 + 0.1 * t} fx={560} fy={1150} rot={-0.6}>
          <Cocina t={t} mesa={1330} calido={0.15} arbol={false} />
          <Arbolito t={t} x={900} y={1020} s={0.9} />
          <g filter="url(#vDuro)"><path d="M820 960 L1010 1290 L990 1302 L790 975 Z" fill="#D8E0E6" /><rect x={760} y={900} width={70} height={110} rx={20} transform="rotate(-30 795 955)" fill="#3A2214" /></g>
          <g filter="url(#vDuro)"><ellipse cx={210} cy={1250} rx={120} ry={60} fill="#E8E0D4" /></g>
          <ellipse cx={210} cy={1232} rx={96} ry={32} fill="#FFFFFF" />
          {Array.from({length: 8}, (_, i) => <rect key={i} x={150 + i * 16} y={1222 + (i % 3) * 6} width={8} height={8} fill="#E8EEF4" transform={`rotate(${i * 20} ${154 + i * 16} ${1226})`} />)}
          <g filter="url(#vDuro)"><rect x={110} y={1360} width={860} height={300} rx={60} fill="url(#pcGMadera)" /></g>
          <Sombra x={540} y={1400} rx={260} o={0.9} />
          <Papa t={t} x={540} y={1260} s={1.2} gorro bigote boca={t > 0.6 ? 'o' : 'feliz'} mx={lerp(0, 0.8, lupa)} my={-0.2} sq={golpe(t, 0.32, 0.3) * 0.4} />
          <Papas ps={[{t, x: 90, y: 1470, s: 0.42, r: 25, sem: 8, mx: 0.8, boca: 'o'}, {t, x: 1000, y: 1460, s: 0.42, r: -25, sem: 9, mx: -0.8, boca: 'feliz', fase: 2}, {t, x: 250, y: 1680, s: 0.5, sem: 10, my: -0.8, boca: 'o', fase: 1}, {t, x: 850, y: 1690, s: 0.48, sem: 11, my: -0.8, mx: -0.3, boca: 'feliz', fase: 3}]} />
          {/* lupa */}
          <g transform={`translate(${lx} ${ly}) rotate(${-20 + (1 - lupa) * 30})`}>
            <clipPath id="pcLupa1"><circle r={130} /></clipPath>
            <g clipPath="url(#pcLupa1)"><rect x={-140} y={-140} width={280} height={280} fill="#9A6234" /><path d={blob(60, 8, 4, 0.3)} transform="translate(-30 -20)" fill="#5A3418" opacity={0.6} /><rect x={-140} y={-30} width={280} height={14} fill="#FFF6C8" opacity={0.6 + 0.4 * sn(t * 10)} /><rect x={-140} y={-140} width={280} height={280} fill="#BFE8FF" opacity={0.15} /></g>
            <g filter="url(#vDuro)"><circle r={142} fill="none" stroke="#E8B040" strokeWidth={26} /><rect x={-26} y={150} width={52} height={230} rx={22} fill="#6A3A1E" /></g>
            <path d="M-80 -70 Q-40 -110 20 -110" stroke="#fff" strokeWidth={12} fill="none" opacity={0.6} strokeLinecap="round" />
          </g>
        </Cam>
        <Vin />
      </g>
    );
  }
  const u = t - tInv;
  const z = lerp(0.82, 1, easeOut(prog(u, 0, 0.2))) + 0.12 * prog(t, tDec, d);
  const brilla = 0.5 + 0.5 * sn(t * 12);
  return (
    <g>
      <Base />
      <Cam z={z} fx={540} fy={1080}>
        <Micro t={t} />
        <clipPath id="pcLente"><circle cx={540} cy={1080} r={470} /></clipPath>
        <g clipPath="url(#pcLente)">
          <rect x={60} y={600} width={960} height={960} fill="#3A1A0E" />
          <Vaho t={t} x={540} y={900} w={700} alto={300} o={0.4} />
          <g filter="url(#pcCel)">{Array.from({length: 18}, (_, i) => { const row = Math.floor(i / 6), col = i % 6; return <Celula key={i} t={t} x={100 + col * 170 + (row % 2) * 85} y={1080 + row * 160} r={84} sem={i + 40} />; })}</g>
          <path d={`M60 950 ${Array.from({length: 16}, (_, i) => `Q${90 + i * 60} ${930 + (i % 2 ? 26 : -12)} ${120 + i * 60} 950`).join(' ')} L1020 990 L60 990 Z`} fill="url(#pcGPiel)" />
          <path d={`M60 990 ${Array.from({length: 16}, (_, i) => `Q${90 + i * 60} ${980 + (i % 2 ? 14 : -6)} ${120 + i * 60} 990`).join(' ')} L1020 1010 L60 1010 Z`} fill="#FFF8D0" opacity={0.6 + 0.4 * brilla} />
          <rect x={60} y={960} width={960} height={60} fill="#FFF2A0" opacity={0.25 * brilla} filter="url(#b8)" />
        </g>
        <g filter="url(#vDuro)"><circle cx={540} cy={1080} r={482} fill="none" stroke="#E8B040" strokeWidth={30} /></g>
        <path d="M200 860 Q300 680 520 640" stroke="#fff" strokeWidth={16} fill="none" opacity={0.35} strokeLinecap="round" />
        <Rot x={330} y={790} ax={470} ay={990} k={prog(u, 0.12, 0.4)}>capa</Rot>
        <Papa t={t} x={890} y={1530} s={0.6} gorro boca="o" mx={-0.8} my={-0.6} sq={golpe(u, 0, 0.3) * 0.5} />
      </Cam>
      <Vin />
      <Flash k={golpe(u, 0, 0.18) * 0.8 + prog(t, d - 0.1, d) * 0.7} />
    </g>
  );
};

// e2 · «Hierve las papas con sal y una pizca de bicarbonato.»
const EscOlla: React.FC<E> = ({t, d, c}) => {
  const tSal = c('sal'), tPiz = c('pizca'), tBic = c('bicarbonato');
  const k2 = easeOut(prog(t, tPiz - 0.05, tPiz + 0.18)), hunde = easeIn(prog(t, d - 0.4, d));
  const z = lerp(1.0 + 0.04 * t, 1.7, k2) + hunde * 0.25;
  const fx = lerp(540, 640, k2), fy = lerp(1080, 1010, k2);
  const turq = ease(prog(t, tBic, tBic + 0.5));
  const cuch = easeOut(prog(t, 0.5, 0.85)), vuelca = ease(prog(t, tSal - 0.15, tSal + 0.1));
  const cuch2 = easeOut(prog(t, 1.2, 1.5)), vuelca2 = ease(prog(t, tPiz - 0.15, tPiz + 0.05));
  const bici = back(prog(t, tBic, tBic + 0.3)) * (1 - hunde);
  const sal = golpe(t, tSal + 0.25, 0.4);
  const ps: PP[] = [[330, 900, 0.5, 1], [760, 860, 0.5, 2], [380, 1300, 0.52, 3], [770, 1290, 0.5, 4]].map(([x, y, s, i]) => ({t, x: x + sn(t * 2 + i) * 14, y: y + cs(t * 2.3 + i) * 12, s, r: sn(t * 1.5 + i) * 12, est: 'hervida', sem: 20 + i, fase: i, boca: t > tBic ? 'o' : t > tSal + 0.2 ? 'risa' : 'feliz', mx: t > tBic ? 0.8 : 0, my: t > tBic ? -0.3 : -0.6, sq: sal * 0.4}));
  ps.push({t, x: 540 + sn(t * 1.6) * 10, y: 1090, s: 0.68, r: sn(t) * 8, est: 'hervida', sem: 29, boca: t > tBic ? 'o' : t > tSal + 0.2 ? 'risa' : 'feliz', mx: t > tBic ? 0.7 : 0, my: -0.6, sq: sal * 0.5});
  return (
    <g>
      <Base />
      <Cam z={z} fx={fx} fy={fy} rot={t * 2}>
        <rect x={-600} y={-600} width={2280} height={3200} fill="#16161C" />
        {Array.from({length: 7}, (_, i) => <rect key={i} x={-300 + i * 260} y={-200} width={26} height={2600} fill="#2A2A32" />)}
        {Array.from({length: 7}, (_, i) => <rect key={`h${i}`} x={-400} y={-100 + i * 380} width={2000} height={26} fill="#2A2A32" />)}
        {Array.from({length: 28}, (_, i) => { const a = i * 0.2244 + t * 0.3; const fl = 1 + 0.3 * sn(t * 20 + i * 3); return <path key={`f${i}`} transform={`translate(${540 + cs(a) * 610} ${1080 + sn(a) * 610}) rotate(${(a * 180) / Math.PI + 90}) scale(${fl})`} d="M-16 0 Q0 -60 16 0 Z" fill="#4AA8FF" opacity={0.85} />; })}
        <g filter="url(#pcMetal)"><circle cx={540} cy={1080} r={580} fill="url(#pcGAceroH)" /></g>
        <circle cx={540} cy={1080} r={520} fill="#6A7680" />
        <circle cx={540} cy={1080} r={505} fill="url(#pcGAgua)" />
        <circle cx={540} cy={1080} r={505} fill="url(#pcGAguaT)" opacity={turq * 0.85} />
        {turq > 0 && turq < 1 ? <circle cx={640} cy={1000} r={60 + turq * 420} fill="none" stroke="#C8FFF0" strokeWidth={14} opacity={1 - turq} /> : null}
        {Array.from({length: 34}, (_, i) => { const k = (t * (1.1 + rnd(i, 2)) + rnd(i, 3)) % 1, a = rnd(i, 4) * 6.28, rr = rnd(i, 5) * 470; return <circle key={i} cx={540 + cs(a) * rr} cy={1080 + sn(a) * rr} r={6 + k * 26} fill="#fff" fillOpacity={0.15} stroke="#fff" strokeWidth={4} opacity={1 - k} />; })}
        <Papas ps={ps} />
        <Vaho t={t} x={540} y={1000} w={800} alto={500} o={0.45} />
        {/* sal: cuchara dosificadora */}
        <g transform={`translate(${lerp(1200, 860, cuch)} ${lerp(500, 700, cuch)}) rotate(${-30 - vuelca * 70})`}>
          <g filter="url(#pcMetal)"><rect x={0} y={-16} width={300} height={32} rx={16} fill="url(#pcGAcero)" /><circle cx={-20} cy={0} r={62} fill="url(#pcGAcero)" /></g>
          <circle cx={-20} cy={0} r={46} fill={vuelca < 0.8 ? '#FFFFFF' : '#7A8690'} />
        </g>
        {t > tSal - 0.05 ? Array.from({length: 14}, (_, i) => { const k = prog(t, tSal - 0.05 + i * 0.025, tSal + 0.3 + i * 0.025); if (k <= 0 || k >= 1) return null; return <rect key={i} x={-8} y={-8} width={16} height={16} fill="#FFFFFF" stroke="#C8D4DC" strokeWidth={2} transform={`translate(${lerp(840, 600 + rnd(i, 7) * 300, k)} ${lerp(700, 860 + rnd(i, 8) * 300, k)}) rotate(${i * 30 + k * 200}) scale(${lerp(1.6, 0.7, k)})`} />; }) : null}
        {t > tSal + 0.25 ? [0, 1, 2].map((i) => { const k = prog(t, tSal + 0.25 + i * 0.08, tSal + 0.8 + i * 0.08); return k > 0 && k < 1 ? <circle key={i} cx={680 + i * 60} cy={960 + i * 50} r={10 + k * 80} fill="none" stroke="#fff" strokeWidth={6} opacity={1 - k} /> : null; }) : null}
        {/* pizca de bicarbonato: cucharita con polvo azul */}
        <g transform={`translate(${lerp(-200, 470, cuch2)} ${lerp(600, 820, cuch2)}) rotate(${200 + vuelca2 * 60})`}>
          <g filter="url(#pcMetal)"><rect x={0} y={-12} width={240} height={24} rx={12} fill="url(#pcGAcero)" /><circle cx={-14} cy={0} r={40} fill="url(#pcGAcero)" /></g>
          <circle cx={-14} cy={0} r={28} fill={vuelca2 < 0.8 ? '#7FB8F0' : '#7A8690'} />
        </g>
        {t > tPiz - 0.05 ? Array.from({length: 22}, (_, i) => { const k = prog(t, tPiz - 0.05 + i * 0.012, tPiz + 0.35 + i * 0.012); if (k <= 0 || k >= 1) return null; return <circle key={i} cx={lerp(500, 600 + rnd(i, 9) * 80, k)} cy={lerp(830, 960 + rnd(i, 10) * 80, k)} r={lerp(9, 4, k)} fill="#8FC8F6" />; }) : null}
        {bici > 0 ? <Bici t={t} x={640} y={1000 + hunde * 60} s={0.72 * bici} saluda={1} boca="risa" /> : null}
      </Cam>
      <Vin />
      <Flash k={prog(t, d - 0.1, d) * 0.8} />
    </g>
  );
};

// e3 · «Ese bicarbonato deshace la superficie. ¿Para qué querrías eso?»
const CELS = Array.from({length: 24}, (_, i) => { const row = Math.floor(i / 6), col = i % 6; return {x: -40 + col * 230 + (row % 2) * 115, y: 880 + row * 215, row, col, i}; });
const EscDeshace: React.FC<E> = ({t, d, c}) => {
  const tDes = c('deshace'), tSup = c('superficie'), tPara = c('Para');
  if (t < tPara) {
    const llega = (i: number) => back(prog(t, 0.05 + i * 0.06, 0.4 + i * 0.06));
    const corte = (i: number) => prog(t, tDes - 0.05 + i * 0.07, tDes + 0.3 + i * 0.07);
    const suelta = (i: number) => ease(prog(t, tDes + 0.15 + i * 0.05, tDes + 0.9 + i * 0.05));
    const pos = (cl: {x: number; y: number; row: number; i: number}) => cl.row === 0 ? {x: cl.x + (rnd(cl.i, 5) - 0.5) * 80 * suelta(cl.i), y: cl.y - (40 + rnd(cl.i, 6) * 80) * suelta(cl.i)} : {x: cl.x, y: cl.y};
    const shake = golpe(t, tDes, 0.3) * 10;
    return (
      <g>
        <Base />
        <Cam z={1.02 + 0.03 * t} fx={540 + sn(t * 40) * shake} fy={1050}>
          <Micro t={t} azul />
          <rect x={-600} y={850} width={2280} height={2000} fill="#4A2410" />
          {Array.from({length: 12}, (_, i) => { const k = (t * 0.6 + rnd(i, 61)) % 1; return <circle key={`b${i}`} cx={rnd(i, 62) * 1080} cy={760 - k * 300} r={8 + rnd(i, 63) * 14} fill="none" stroke="#BFF0FF" strokeWidth={4} opacity={0.5 * (1 - k)} />; })}
          {CELS.filter((a) => a.col < 5).map((a) => { const b = CELS[a.i + 1]; return <Pectina key={`h${a.i}`} t={t} a={{x: pos(a).x + 92, y: pos(a).y}} b={{x: pos(b).x - 92, y: pos(b).y}} corte={a.row === 0 ? corte(a.col) : 0} />; })}
          {CELS.filter((a) => a.row < 3).map((a) => { const b = CELS[a.i + 6]; return <Pectina key={`v${a.i}`} t={t} a={{x: pos(a).x + 40, y: pos(a).y + 90}} b={{x: pos(b).x - (a.row % 2 ? -40 : 40), y: pos(b).y - 90}} corte={a.row === 0 ? corte(a.col + 1) : 0} />; })}
          <g filter="url(#pcCel)">{CELS.map((a) => { const p = pos(a); return <g key={a.i} transform={`rotate(${a.row === 0 ? (rnd(a.i, 8) - 0.5) * 30 * suelta(a.i) : 0} ${p.x} ${p.y})`}><Celula t={t} x={p.x} y={p.y} r={104} sem={a.i + 70} /></g>; })}</g>
          {CELS.filter((a) => a.row === 1 && a.col % 2 === 0).map((a) => <Cara key={`cc${a.i}`} t={t + a.i} x={a.x} y={a.y - 10} s={0.3} boca={t > tDes ? 'o' : 'feliz'} mx={0} my={-0.8} />)}
          {/* granitos de almidón que se escapan */}
          {Array.from({length: 8}, (_, i) => { const k = ease(prog(t, tDes + 0.3 + i * 0.06, tDes + 1.1 + i * 0.06)); if (k <= 0) return null; return <Almidon key={i} t={t} x={lerp(60 + i * 140, 80 + i * 135 + sn(t * 2 + i) * 20, k)} y={lerp(880, 600 + rnd(i, 66) * 140, k)} s={0.62} boca={t > tSup + 0.2 ? 'feliz' : 'o'} fase={i} mx={0} my={0.6} />; })}
          {/* motas de bicarbonato con tijeras */}
          {[0, 1, 2, 3, 4].map((i) => { const a = CELS[i]; const k = llega(i); return k > 0 ? <Bici key={i} t={t} x={a.x + 115} y={lerp(560, 770, k)} s={0.46} r={(i - 2) * 6} fase={i} tijera={t > tDes - 0.1 ? t : -1} boca={t > tDes ? 'risa' : 'feliz'} /> : null; })}
          {[0, 1, 2, 3, 4].map((i) => <Chispa key={`ch${i}`} x={CELS[i].x + 115} y={880} k={prog(t, tDes - 0.05 + i * 0.07, tDes + 0.3 + i * 0.07)} s={0.7} />)}
          <Rot x={790} y={1500} ax={620} ay={1310} k={prog(t, 0.25, 0.55)}>pectina</Rot>
          <Rot x={300} y={1500} ax={310} ay={1310} k={prog(t, tSup - 0.1, tSup + 0.2)}>célula</Rot>
        </Cam>
        <Vin />
      </g>
    );
  }
  const u = t - tPara;
  const z = lerp(1.5, 1.05, easeOut(prog(u, 0, 0.22)));
  return (
    <g>
      <Base />
      <Cam z={z} fx={540} fy={1060} rot={sn(t * 2) * 1.5}>
        <Micro t={t} azul />
        <g opacity={0.6} filter="url(#b8)">{CELS.slice(6, 18).map((a) => <Celula key={a.i} t={t} x={a.x} y={a.y + 200} r={104} sem={a.i + 70} />)}</g>
        {Array.from({length: 7}, (_, i) => { const a = i * 0.9 + 0.4; return <Almidon key={i} t={t} x={540 + cs(a) * 390} y={1060 + sn(a) * 380} s={0.85} mx={-cs(a)} my={-sn(a)} boca={i % 2 ? 'o' : 'feliz'} fase={i} />; })}
        <Almidon t={t} x={540} y={1070} s={2.6} hombros={1} boca="o" mx={0.3} my={-0.3} />
        {Array.from({length: 6}, (_, i) => { const k = back(prog(u, 0.08 + i * 0.1, 0.3 + i * 0.1)); return k > 0 ? <g key={`q${i}`} transform={`translate(${[180, 900, 250, 860, 140, 950][i]} ${[780, 820, 1460, 1420, 1100, 1120][i] + sn(t * 3 + i) * 14}) rotate(${(i % 2 ? 1 : -1) * 14}) scale(${k})`}><Txt x={0} y={40} s={130} c="#FFE27A">?</Txt></g> : null; })}
      </Cam>
      <Vin />
      <Flash k={golpe(u, 0, 0.15) * 0.7} />
    </g>
  );
};

// e4 · «Escúrrelas y déjalas humear. Pero falta lo raro: ¡sacúdelas fuerte!»
const EscSacude: React.FC<E> = ({t, d, c}) => {
  const tHum = c('humear'), tPero = c('Pero'), tRaro = c('raro'), tSac = c('sacúdelas'), tFue = c('fuerte');
  if (t < tSac) {
    const quieto = t > tPero;
    const z = 1.3 + 0.03 * t + 0.16 * easeOut(prog(t, tRaro - 0.05, tRaro + 0.15));
    const ps: PP[] = [[-180, -170, 0.42, 1], [0, -200, 0.46, 2], [170, -170, 0.42, 3], [-80, -120, 0.44, 4], [100, -110, 0.44, 5]].map(([x, y, s, i]) => ({t, x: 540 + x + (quieto ? 0 : sn(t * 3 + i) * 6), y: 1290 + y, s, est: 'hervida', sem: 30 + i, fase: i, r: (i - 3) * 8, boca: quieto ? 'o' : i === 2 && t > tHum ? 'risa' : 'feliz', mx: quieto ? 0 : (i - 3) * 0.2, my: quieto ? 0.2 : -0.4, sq: golpe(t, tRaro, 0.3) * 0.5}));
    return (
      <g>
        <Base />
        <Cam z={z} fx={560} fy={1200} rot={golpe(t, tRaro, 0.4) * 3}>
          <Cocina t={t} mesa={1380} />
          <g filter="url(#pcMetal)"><rect x={120} y={1380} width={840} height={60} rx={16} fill="url(#pcGAcero)" /></g>
          <rect x={160} y={1440} width={760} height={260} rx={30} fill="#2A3038" />
          <g filter="url(#pcMetal)"><path d="M150 1380 L150 1020 Q150 930 240 930 Q320 930 320 1010 L320 1040" stroke="url(#pcGAceroH)" strokeWidth={46} fill="none" strokeLinecap="round" /></g>
          {t < tHum ? Array.from({length: 10}, (_, i) => { const k = (t * 2.2 + rnd(i, 3)) % 1; return <ellipse key={i} cx={340 + i * 40} cy={1430 + k * 220} rx={6} ry={14} fill="#9FDCFF" opacity={0.8 * (1 - k)} />; }) : null}
          <Papas ps={ps} />
          {/* escurridor */}
          <g filter="url(#pcMetal)"><path d="M210 1150 C220 1340 360 1420 540 1420 C720 1420 860 1340 870 1150 Z" fill="url(#pcGAceroH)" /></g>
          {Array.from({length: 24}, (_, i) => { const row = Math.floor(i / 8), col = i % 8; return <circle key={i} cx={300 + col * 68 + (row % 2) * 34} cy={1210 + row * 60} r={10} fill="#2A3038" />; })}
          <ellipse cx={540} cy={1150} rx={336} ry={26} fill="none" stroke="#E8EEF2" strokeWidth={12} />
          {[-1, 1].map((l) => <rect key={l} x={540 + l * 360 - 30} y={1130} width={60} height={24} rx={12} fill="#9AA6B0" />)}
          <Vaho t={t} x={540} y={1100} w={600} n={11} alto={t > tHum ? 680 : 420} o={t > tHum ? 0.9 : 0.6} />
          {t > tHum ? <g transform={`translate(${770} ${1040}) rotate(${sn(t * 18) * 25})`}>{Array.from({length: 7}, (_, i) => <path key={i} d={`M0 0 L${cs(-2.6 + i * 0.35) * 110} ${sn(-2.6 + i * 0.35) * 110}`} stroke="#8A4A1E" strokeWidth={6} />)}<path d={`M${cs(-2.6) * 110} ${sn(-2.6) * 110} A110 110 0 0 1 ${cs(-0.5) * 110} ${sn(-0.5) * 110} L0 0 Z`} fill="#E0302A" opacity={0.85} /></g> : null}
          {/* temporizador de cocina */}
          <g transform={`translate(890 1320) rotate(${golpe(t, tHum, 0.5) * sn(t * 60) * 10})`}><g filter="url(#vBola)"><circle r={70} fill="#F4EEDD" /></g><circle r={52} fill="none" stroke="#E0302A" strokeWidth={10} /><rect x={-10} y={-92} width={20} height={26} rx={6} fill="#3A3A3A" /><line x1={0} y1={0} x2={sn(t * 4) * 40} y2={-cs(t * 4) * 40} stroke="#2A1A10" strokeWidth={8} strokeLinecap="round" /></g>
          {t > tRaro ? <g transform={`translate(330 ${1010}) scale(${back(prog(t, tRaro, tRaro + 0.2))}) rotate(${sn(t * 20) * 6})`}><circle r={90} fill="#FF5A3A" /><Txt x={0} y={44} s={130} c="#fff">!</Txt></g> : null}
          <rect x={960} y={1200} width={160} height={400} rx={20} fill="#D8382A" />
          {[0, 1, 2].map((i) => <rect key={i} x={960} y={1260 + i * 90} width={160} height={20} fill="#FFFDF6" opacity={0.8} />)}
        </Cam>
        <Vin />
      </g>
    );
  }
  const u = t - tSac, fuerte = t > tFue ? 1.8 : 1;
  const sh = sn(t * 42) * 7 * fuerte, dx = sn(t * 33) * 22 * fuerte;
  const tapa = 1 + 4 * Math.abs(sn(t * 16));
  return (
    <g>
      <Base />
      <Cam z={lerp(1.35, 1.0, easeOut(prog(u, 0, 0.2))) + golpe(t, tFue, 0.3) * 0.1} fx={540 + sn(t * 50) * 6 * fuerte} fy={1080}>
        <Cocina t={t} mesa={1440} calido={0.1} />
        <Guirnalda t={t} x0={-100} x1={1180} y={560} sag={40} n={11} s={1.3} />
        <Sombra x={540} y={1450} rx={420} o={0.9} />
        {[0, 1, 2, 3].map((i) => <path key={`m${i}`} d={`M${i < 2 ? 80 : 1000} ${1000 + (i % 2) * 180} q${i < 2 ? -30 : 30} 60 0 120`} stroke="#FFE27A" strokeWidth={12} fill="none" opacity={0.5 + 0.5 * sn(t * 30 + i)} strokeLinecap="round" />)}
        <g transform={`translate(${dx} 0) rotate(${sh} 540 1240)`}>
          <Tazon x={540} y={1260} tapa={tapa}>
            <Papas ps={[0, 1, 2, 3].map((i) => ({t, x: -210 + i * 140, y: -170 - Math.abs(sn(t * 15 + i * 1.3)) * 120, s: 0.38, r: sn(t * 12 + i) * 30, est: 'hervida' as Est, sem: 40 + i, fase: i, boca: (i % 2 ? 'o' : 'risa') as Boca, pure: prog(u, 0.3, 1.2), sq: Math.abs(sn(t * 15 + i)) * 0.5}))} />
          </Tazon>
          <Manopla x={150} y={1150} s={0.95} r={-70} />
          <Manopla x={930} y={1150} s={0.95} r={70} l={-1} />
        </g>
        {[0, 1, 2, 3, 4, 5].map((i) => { const t0 = tSac + 0.1 + i * 0.18; return <Chispa key={i} x={300 + rnd(i, 3) * 480} y={1000 + rnd(i, 4) * 100} k={prog(t, t0, t0 + 0.25)} s={0.8} />; })}
        <Bocadillo x={250} y={800} k={prog(u, 0.12, 0.3)} texto="¡ay!" />
        <Bocadillo x={800} y={760} k={prog(u, 0.35, 0.55)} texto="¡uy!" />
        <Bocadillo x={540} y={740} k={prog(t, tFue, tFue + 0.2)} texto="¡AAAY!" s={1.2} c="#FFE27A" />
      </Cam>
      <Vin />
      <Flash k={golpe(u, 0, 0.15) * 0.7} />
    </g>
  );
};

// Interior del tazón (fondo de acero curvo con reflejos)
const DentroTazon: React.FC<{t: number}> = ({t}) => (
  <g>
    <rect x={-600} y={-600} width={2280} height={3200} fill="#3A444E" />
    <circle cx={540} cy={1100} r={1100} fill="url(#pcGAceroH)" opacity={0.55} />
    {[0, 1, 2, 3].map((i) => <path key={i} d={`M${-200 + i * 120} ${2000} Q${540} ${200 + i * 160} ${1280 - i * 120} 2000`} stroke="#F4F8FA" strokeWidth={30 - i * 5} fill="none" opacity={0.12 + 0.05 * sn(t * 2 + i)} />)}
    <path d="M60 500 Q540 300 1020 500" stroke="#fff" strokeWidth={50} fill="none" opacity={0.18} filter="url(#b22)" />
  </g>
);
const sup = (x: number) => 1110 + sn(x * 0.012) * 50 + sn(x * 0.031 + 1) * 22;

// e5 · «Al chocar, se forma una capita de puré pegajoso.»
const EscPure: React.FC<E> = ({t, d, c}) => {
  const tCho = c('chocar'), tCap = c('capita'), tPure = c('puré'), tPeg = c('pegajoso');
  if (t < tCap) {
    const junta = easeIn(prog(t, 0, tCho)), roce = t > tCho ? sn((t - tCho) * 12) * 18 : 0, pure = ease(prog(t, tCho, tCap));
    const lx = lerp(180, 330, junta) + roce, rx = lerp(900, 750, junta) - roce;
    return (
      <g>
        <Base />
        <Cam z={1.05 + 0.08 * t} fx={540} fy={1080} rot={-1 + t}>
          <DentroTazon t={t} />
          <g filter="url(#b8)" opacity={0.85}>{[[150, 650, 0.5], [920, 680, 0.45], [200, 1520, 0.55], [880, 1500, 0.5]].map(([x, y, s], i) => <Papa key={i} t={t} x={x + sn(t * 3 + i) * 10} y={y} s={s} est="hervida" sem={50 + i} pure={0.6} cara={false} capa="cuerpo" />)}</g>
          <Papas fil="pcHerv" ps={[{t, x: lx, y: 1090, s: 1.45, r: 10 + roce * 0.3, est: 'hervida', sem: 61, pure, boca: t > tCho ? 'risa' : 'o', mx: 0.6, sq: golpe(t, tCho, 0.3) * 0.7}, {t, x: rx, y: 1050, s: 1.35, r: -12 - roce * 0.3, est: 'hervida', sem: 62, pure, boca: t > tCho ? 'o' : 'feliz', mx: -0.6, sq: golpe(t, tCho, 0.3) * 0.7, fase: 1}]} />
          {pure > 0 ? [0, 1, 2, 3].map((i) => <path key={i} d={hilo({x: (lx + rx) / 2 - 10 + i * 6, y: 940 + i * 70}, {x: (lx + rx) / 2 + 10 - i * 4, y: 1000 + i * 70}, 50, 8 + 4 * sn(t * 6 + i), 50, 16 * sn(t * 4 + i))} fill="#FFF8E6" opacity={pure * 0.95} />) : null}
          <Chispa x={540} y={1060} k={prog(t, tCho, tCho + 0.35)} s={1.4} />
        </Cam>
        <Vin />
      </g>
    );
  }
  const u = t - tCap, cubre = ease(prog(u, 0, 0.5)), estira = ease(prog(t, tPeg, tPeg + 0.4));
  const N = 9;
  return (
    <g>
      <Base />
      <Cam z={lerp(1.4, 1.04, easeOut(prog(u, 0, 0.2))) + 0.04 * u} fx={540} fy={1080}>
        <Micro t={t} />
        <path d={`M-200 ${sup(-200)} ${Array.from({length: 30}, (_, i) => `L${-200 + i * 50} ${sup(-200 + i * 50).toFixed(1)}`).join(' ')} L1300 2200 L-200 2200 Z`} fill="#E9D49A" />
        <g filter="url(#pcCel)">{Array.from({length: 12}, (_, i) => { const row = Math.floor(i / 6), col = i % 6; return <Celula key={i} t={t} x={20 + col * 210 + (row % 2) * 105} y={1290 + row * 200} r={96} sem={i + 80} />; })}</g>
        <g opacity={cubre}><path d={`M-200 ${sup(-200) - 70} ${Array.from({length: 30}, (_, i) => `L${-200 + i * 50} ${(sup(-200 + i * 50) - 70).toFixed(1)}`).join(' ')} ${Array.from({length: 30}, (_, i) => `L${1250 - i * 50} ${(sup(1250 - i * 50) + 10).toFixed(1)}`).join(' ')} Z`} fill="url(#pcGCapa)" /></g>
        {estira > 0 ? [0, 1, 2].map((i) => { const x = 165 + i * 375, y0 = sup(x) - 40; return <path key={`h${i}`} d={hilo({x, y: y0 - 60 - estira * 200}, {x, y: y0}, 30, 8 + 6 * (1 - estira), 40)} fill="#FFF8E6" opacity={0.95} />; }) : null}
        {Array.from({length: N}, (_, i) => { const x = 40 + i * 125, k = back(prog(u, i * 0.04, 0.2 + i * 0.04)); const lev = i % 3 === 1 ? estira * 200 : 0; return k > 0 ? <Almidon key={i} t={t} x={x} y={sup(x) - 55 - lev - Math.abs(sn(t * 6 + i)) * 6} s={0.78 * k} boca={t > tPure ? 'risa' : 'feliz'} fase={i} my={-0.3} /> : null; })}
        {Array.from({length: N - 1}, (_, i) => { const x = 40 + i * 125 + 62; return <ellipse key={`m${i}`} cx={x} cy={sup(x) - 45} rx={24} ry={11} fill="#E8E0D0" opacity={cubre} />; })}
        <Rot x={300} y={800} ax={300} ay={sup(300) - 70} k={prog(u, 0.15, 0.4)}>puré</Rot>
        <Bocadillo x={760} y={820} k={prog(t, tPure, tPure + 0.2)} texto="¡de crema!" />
      </Cam>
      <Vin />
      <Flash k={golpe(u, 0, 0.15) * 0.7 + prog(t, d - 0.1, d) * 0.6} />
    </g>
  );
};

// e6 · «Báñalas en aceite de oliva con ajo y romero.»
const EscAceite: React.FC<E> = ({t, c}) => {
  const tAce = c('aceite'), tOli = c('oliva'), tCon = c('con'), tAjo = c('ajo'), tRom = c('romero');
  if (t < tCon) {
    const oli = back(prog(t, tOli - 0.05, tOli + 0.2));
    return (
      <g>
        <Base />
        <Cam z={1.02 + 0.06 * t} fx={540} fy={1080} rot={t * 4}>
          <rect x={-600} y={-600} width={2280} height={3200} fill="url(#pcGMadera)" />
          <rect x={-600} y={-600} width={2280} height={3200} fill="#fff" filter="url(#madera)" opacity={0.3} />
          <g filter="url(#vDuro)"><rect x={760} y={1300} width={500} height={90} rx={40} fill="#2A2A2E" transform="rotate(35 760 1300)" /></g>
          <g filter="url(#pcMetal)"><circle cx={540} cy={1060} r={450} fill="#34343A" /></g>
          <circle cx={540} cy={1060} r={410} fill="url(#pcGAceite)" />
          {[0, 1, 2, 3].map((i) => { const k = (t * 0.7 + i / 4) % 1; return <circle key={i} cx={540} cy={1060} r={60 + k * 340} fill="none" stroke="#FFF6C0" strokeWidth={6} opacity={0.45 * (1 - k) + golpe(t, tAce, 0.4) * 0.4} />; })}
          {Array.from({length: 26}, (_, i) => { const k = (t * 2 + rnd(i, 3)) % 1, a = rnd(i, 4) * 6.28, rr = 60 + rnd(i, 5) * 320; return <circle key={i} cx={540 + cs(a) * rr} cy={1060 + sn(a) * rr} r={3 + k * 12} fill="none" stroke="#FFFBE0" strokeWidth={3} opacity={1 - k} />; })}
          {Array.from({length: 7}, (_, i) => <circle key={`p${i}`} cx={540 + cs(i * 0.9) * (150 + i * 30)} cy={1060 + sn(i * 0.9) * (150 + i * 30)} r={13} fill="#2A1A10" />)}
          <Ajo t={t} x={400 + sn(t * 2) * 12} y={960} s={0.7} r={-20 + sn(t * 3) * 8} boca="risa" />
          <Romero t={t} x={700} y={1130} s={0.75} r={60} />
          {oli > 0 ? <g><Aceituna t={t} x={360} y={1240} s={0.65 * oli} boca={t > tOli + 0.3 ? 'feliz' : 'o'} />{[0, 1].map((i) => { const k = prog(t, tOli + i * 0.1, tOli + 0.5 + i * 0.1); return k > 0 && k < 1 ? <circle key={i} cx={360} cy={1240} r={70 + k * 120} fill="none" stroke="#FFF6C0" strokeWidth={8} opacity={1 - k} /> : null; })}</g> : null}
          <g transform="translate(150 640) rotate(-25)"><g filter="url(#vDuro)"><rect x={-80} y={-200} width={160} height={380} rx={50} fill="#4E7A2A" opacity={0.9} /><rect x={-30} y={-280} width={60} height={100} rx={14} fill="#3A5A1E" /></g><rect x={-60} y={-60} width={120} height={140} rx={20} fill="#F4EEDD" /><ellipse cx={0} cy={10} rx={30} ry={40} fill="url(#pcGOliva)" /></g>
          <g transform="translate(930 720)"><g filter="url(#vQueso)">{[-1, 0, 1].map((l) => <path key={l} d={`M${l * 60} -100 C${l * 60 + 60} -60 ${l * 60 + 70} 60 ${l * 60} 90 C${l * 60 - 70} 60 ${l * 60 - 60} -60 ${l * 60} -100Z`} fill="url(#pcGAjo)" />)}</g></g>
        </Cam>
        <Vin />
      </g>
    );
  }
  const u = t - tCon;
  const salto = (t0: number) => prog(t, t0 - 0.05, t0 + 0.45);
  const arco = (k: number, x0: number) => ({x: lerp(x0, 540, k), y: lerp(760, 1150, k) - sn(k * Math.PI) * 260});
  const ka = salto(tAjo), kr = salto(tRom);
  const pa = arco(ka, 300), pr = arco(kr, 360);
  const brillo = prog(u, 0.1, 0.8);
  return (
    <g>
      <Base />
      <Cam z={lerp(1.6, 1.3, easeOut(prog(u, 0, 0.2)))} fx={520} fy={1080}>
        <Cocina t={t} mesa={1460} calido={0.35} />
        <Sombra x={540} y={1470} rx={420} o={0.9} />
        <Tazon x={540} y={1380} s={0.95}>
          <Papas fil="pcHerv" ps={[0, 1, 2, 3].map((i) => ({t, x: -230 + i * 150, y: -170 - (i % 2) * 30, s: 0.4, r: (i - 1.5) * 10, est: 'hervida' as Est, sem: 70 + i, fase: i, pure: 1, brillo, boca: (t > tAjo ? 'risa' : 'o') as Boca, my: -0.8, mx: (1.5 - i) * 0.3}))} />
        </Tazon>
        <path d={`M330 790 C${360 + sn(t * 8) * 10} 950 ${520 + sn(t * 6) * 14} 1000 ${540} 1230 L${562} 1230 C${548 + sn(t * 6) * 14} 1000 ${400 + sn(t * 8) * 10} 950 362 780 Z`} fill="url(#pcGChorro)" opacity={0.95} />
        {Array.from({length: 8}, (_, i) => { const k = (t * 2 + i / 8) % 1; return <circle key={i} cx={550 + cs(i) * k * 120} cy={1230 - sn(k * Math.PI) * 60} r={7} fill="#FFE27A" opacity={1 - k} />; })}
        <g transform={`translate(270 700) rotate(${38 + sn(t * 3) * 3})`}><g filter="url(#pcMetal)"><ellipse cx={0} cy={0} rx={190} ry={70} fill="#34343A" /><rect x={-460} y={-22} width={280} height={44} rx={22} fill="#2A2A2E" /></g><ellipse cx={20} cy={-10} rx={150} ry={46} fill="url(#pcGAceite)" /></g>
        {ka > 0 && ka < 1 ? <Ajo t={t} x={pa.x} y={pa.y} s={0.5} r={ka * 360} boca="risa" /> : ka <= 0 ? <Ajo t={t} x={300} y={760} s={0.5} r={-30} boca="o" /> : null}
        {kr > 0 && kr < 1 ? <Romero t={t} x={pr.x} y={pr.y} s={0.5} r={kr * 300} boca="risa" /> : kr <= 0 ? <Romero t={t} x={380} y={760} s={0.5} r={70} boca="feliz" /> : null}
        <Chispa x={520} y={1180} k={prog(t, tAjo + 0.4, tAjo + 0.75)} s={0.9} />
        <Chispa x={580} y={1180} k={prog(t, tRom + 0.4, tRom + 0.75)} s={0.9} c="#8FE08A" />
        <Rot x={830} y={980} ax={640} ay={1180} k={prog(u, 0.15, 0.4)}>aceite</Rot>
      </Cam>
      <Vin />
      <Flash k={golpe(u, 0, 0.15) * 0.7} />
    </g>
  );
};

// e7 · «Charola con espacio, horno fuerte y espera.»
const zigzag = (y: number) => `M-200 ${y} ` + Array.from({length: 16}, (_, k) => `L${-200 + (k + 1) * 100} ${y + (k % 2 ? -20 : 20)}`).join(' ');
const EscHorno: React.FC<E> = ({t, d, c}) => {
  const tEsp = c('espacio'), tHor = c('horno'), tFue = c('fuerte'), tEspera = c('espera');
  if (t < tEspera) {
    const calor = ease(prog(t, tHor - 0.05, tHor + 0.2)) * 0.6 + ease(prog(t, tFue - 0.05, tFue + 0.15)) * 0.4;
    const flechas = back(prog(t, tEsp - 0.05, tEsp + 0.2));
    const ps: PP[] = [];
    [0, 1, 2, 3].forEach((i) => ps.push({t, x: 290 + i * 167, y: 1175, s: 0.36, sem: 90 + i, fase: i, est: 'hervida', pure: 1, boca: t > tHor ? 'o' : 'feliz', my: -0.3, sq: golpe(t, tEsp + i * 0.05, 0.25) * 0.6}));
    [0, 1, 2, 3].forEach((i) => ps.push({t, x: 250 + i * 193, y: 1290, s: 0.43, sem: 94 + i, fase: i + 4, est: 'hervida', pure: 1, boca: t > tFue ? 'risa' : t > tHor ? 'o' : 'feliz', my: -0.3, sq: golpe(t, tEsp + i * 0.05, 0.25) * 0.6}));
    const aguja = lerp(-120, lerp(-20, 70, ease(prog(t, tFue - 0.05, tFue + 0.25))), ease(prog(t, tHor, tHor + 0.3)));
    return (
      <g>
        <Base />
        <Cam z={1.22 + 0.05 * t + golpe(t, tFue, 0.3) * 0.06} fx={540} fy={1150}>
          <rect x={-600} y={-600} width={2280} height={3200} fill="#1A1416" />
          <Guirnalda t={t} x0={-100} x1={1180} y={440} sag={30} n={10} />
          <Horno t={t} y={1060} w={1000} h={980} calor={calor} />
          <Charola x={540} y={1360} w={800} h={260}><g transform="translate(-540 -1360)"><Papas fil="pcHerv" ps={ps} /></g></Charola>
          {flechas > 0 ? [0, 1, 2].map((i) => <g key={i} transform={`translate(${347 + i * 193} 1300) scale(${flechas})`}><path d="M-30 0 L30 0 M-30 0 l14 -12 M-30 0 l14 12 M30 0 l-14 -12 M30 0 l-14 12" stroke="#FFE27A" strokeWidth={9} fill="none" strokeLinecap="round" /></g>) : null}
          <Rot x={540} y={1490} ax={540} ay={1330} k={prog(t, tEsp, tEsp + 0.25)}>espacio</Rot>
          <g transform="translate(830 830)"><line x1={0} y1={-130} x2={0} y2={-60} stroke="#8A8A8A" strokeWidth={6} /><g filter="url(#pcMetal)"><circle r={70} fill="url(#pcGAcero)" /></g><circle r={54} fill="#FFFDF6" /><path d="M-40 20 A46 46 0 1 1 40 20" stroke="#E0302A" strokeWidth={8} fill="none" opacity={0.6} /><line x1={0} y1={0} x2={sn((aguja * Math.PI) / 180) * 42} y2={-cs((aguja * Math.PI) / 180) * 42} stroke="#2A1A10" strokeWidth={7} strokeLinecap="round" /><circle r={8} fill="#2A1A10" /></g>
        </Cam>
        <Vin />
        <rect x={0} y={0} width={1080} height={1920} fill="#FF7A1E" opacity={golpe(t, tFue, 0.35) * 0.3} />
      </g>
    );
  }
  const u = t - tEspera;
  return (
    <g>
      <Base />
      <Cam z={lerp(1.35, 1.05, easeOut(prog(u, 0, 0.2)))} fx={540} fy={1080} rot={-2}>
        <rect x={-600} y={-600} width={2280} height={3200} fill="url(#pcGHorno)" />
        <g filter="url(#b8)">{[620, 1600].map((y) => <path key={y} d={zigzag(y)} stroke="#FF3A10" strokeWidth={22} fill="none" />)}</g>
        <Charola x={540} y={1440} w={1100} h={260}><g transform="translate(-540 -1440)">
          <Papas fil="pcHerv" ps={[{t, x: 160, y: 1330, s: 0.42, est: 'hervida', pure: 1, sem: 98, boca: 'feliz', my: 0.5, fase: 1}, {t, x: 920, y: 1330, s: 0.42, est: 'hervida', pure: 1, sem: 99, boca: 'o', my: 0.5, fase: 2}, {t, x: 540, y: 1260, s: 1.0, est: 'hervida', pure: 1, sem: 97, boca: 'o', my: 0.6, gorroDormir: true, sq: sn(t * 3) * 0.15}]} />
        </g></Charola>
        {[0, 1, 2].map((i) => { const k = (u * 0.9 + i / 3) % 1; return <g key={i} opacity={sn(k * Math.PI)}><Txt x={660 + i * 40 + k * 80} y={1000 - k * 300} s={60 + i * 20} c="#FFFDF6">z</Txt></g>; })}
        <Reloj t={t} x={820} y={780} s={1.1} vel={30} />
        <Vaho t={t} x={540} y={1150} w={500} alto={400} o={0.4} />
        <Reloj t={t} x={220} y={820} s={0.7} vel={-24} />
      </Cam>
      <Vin />
      <Flash k={golpe(u, 0, 0.15) * 0.7 + prog(t, d - 0.1, d) * 0.6} />
    </g>
  );
};

// e8 · «Casi tres cuartas partes de la papa son agua: la capita la suelta.»
const EscAgua: React.FC<E> = ({t, c}) => {
  const tTres = c('tres'), tCua = c('cuartas'), tAgua = c('agua'), tCap = c('capita'), tSue = c('suelta');
  if (t < tCap) {
    const nivel = ease(prog(t, tTres - 0.1, tCua + 0.5)) * 0.75;
    const top = 640, bot = 1420, yN = lerp(bot, top, nivel) - 1030;
    const ola = golpe(t, tAgua, 0.6);
    const forma = blob(390, 12, 5, 0.1);
    return (
      <g>
        <Base />
        <Cam z={1.03 + 0.05 * t} fx={540} fy={1040} rot={sn(t) * 0.8}>
          <Micro t={t} />
          <circle cx={540} cy={1030} r={700} fill="url(#pcGHalo)" opacity={0.35} />
          <g transform="translate(540 1030)">
            <g filter="url(#pcPiel)"><path d={forma} transform="scale(1.05 1.07)" fill="url(#pcGPiel)" /></g>
            <path d={forma} transform="scale(0.97 0.99)" fill="url(#pcGCarne)" />
            <clipPath id="pcClipAgua"><path d={forma} transform="scale(0.97 0.99)" /></clipPath>
            <g clipPath="url(#pcClipAgua)">
              <path d={`M-500 ${yN} ${Array.from({length: 12}, (_, i) => `Q${-460 + i * 90} ${yN + (i % 2 ? -1 : 1) * (14 + ola * 30) * sn(t * 4 + i)} ${-420 + i * 90} ${yN}`).join(' ')} L600 500 L-500 500 Z`} fill="url(#pcGGota)" opacity={0.85} />
              {Array.from({length: 5}, (_, i) => { const yy = lerp(330, -150, rnd(i, 7)); return yy > yN + 60 ? <Gota key={i} t={t} x={-260 + i * 130 + sn(t * 2 + i) * 20} y={yy} s={0.62} fase={i} boca={t > tAgua ? 'risa' : 'feliz'} /> : null; })}
              {Array.from({length: 10}, (_, i) => { const k = (t * 0.8 + rnd(i, 9)) % 1; return <circle key={`b${i}`} cx={-300 + rnd(i, 8) * 600} cy={380 - k * 500} r={6 + rnd(i) * 8} fill="none" stroke="#E6F8FF" strokeWidth={3} opacity={yN < 380 - k * 500 ? 0.7 : 0} />; })}
            </g>
            <Cara t={t} x={0} y={-250} s={0.6} boca={t > tAgua ? 'o' : 'feliz'} my={0.7} />
          </g>
          {[0, 1, 2, 3].map((i) => { const on = i < 3 && t > tTres + i * 0.18; return <g key={i} transform={`translate(110 ${1300 - i * 150})`}><rect x={-50} y={-62} width={100} height={124} rx={20} fill={on ? '#4AB0E8' : '#5A3A2A'} stroke="#FFF6E0" strokeWidth={6} />{on ? <circle r={20 + golpe(t, tTres + i * 0.18, 0.3) * 20} fill="#E6F8FF" opacity={0.6} /> : null}</g>; })}
          <Fuente x={540} y={1490} texto="USDA" k={prog(t, tTres, tTres + 0.3)} />
        </Cam>
        <Vin />
      </g>
    );
  }
  const u = t - tCap, adios = t > tSue - 0.1 ? 1 : 0;
  return (
    <g>
      <Base />
      <Cam z={lerp(1.85, 1.45, easeOut(prog(u, 0, 0.2)))} fx={540} fy={1040}>
        <Micro t={t} />
        <rect x={-600} y={-600} width={2280} height={1100} fill="url(#pcGHalo)" opacity={0.6} />
        <g filter="url(#b8)">{[0, 1].map((i) => <path key={i} d={zigzag(520 + i * 30)} stroke="#FF5A1A" strokeWidth={24} fill="none" opacity={0.8} />)}</g>
        <rect x={-600} y={1160} width={2280} height={1500} fill="#E9D49A" />
        <g filter="url(#pcCel)">{Array.from({length: 12}, (_, i) => { const row = Math.floor(i / 6), col = i % 6; return <Celula key={i} t={t} x={20 + col * 210 + (row % 2) * 105} y={1330 + row * 200} r={96} sem={i + 90} />; })}</g>
        {Array.from({length: 26}, (_, i) => { const row = Math.floor(i / 13), col = i % 13; return <Almidon key={i} t={t} x={-10 + col * 92 + row * 46} y={1120 - row * 70} s={0.52} dora={ease(prog(u, 0.2, 0.86)) * 0.35} boca="feliz" fase={i} my={-0.6} />; })}
        {Array.from({length: 6}, (_, i) => { const k = prog(u, i * 0.07, 0.6 + i * 0.07); const y = lerp(1300, 760, easeOut(k)); const vap = prog(t, tSue + i * 0.05, tSue + 0.4 + i * 0.05); return <g key={i}>{vap < 1 ? <Gota t={t} x={130 + i * 165 + sn(t * 4 + i) * 16} y={y} s={0.6 * (1 - vap * 0.5)} o={1 - vap} boca={k < 0.4 ? 'o' : 'risa'} adios={adios} fase={i} /> : null}{vap > 0 ? <circle cx={130 + i * 165} cy={760 - vap * 60} r={40 + vap * 60} fill="url(#gVaho)" opacity={1 - vap * 0.6} /> : null}</g>; })}
        <Rot x={680} y={1270} ax={560} ay={1110} k={prog(u, 0.12, 0.4)}>capita</Rot>
      </Cam>
      <Vin />
      <Flash k={golpe(u, 0, 0.15) * 0.7} />
    </g>
  );
};

// e9 · «Y el almidón que queda se dora y cruje como costra.»
const EscCostra: React.FC<E> = ({t, c}) => {
  const tAlm = c('almidón'), tDora = c('dora'), tCru = c('cruje'), tCos = c('costra');
  if (t < tDora) {
    const dor = 0.35 + 0.6 * ease(prog(t, 0.2, tDora));
    return (
      <g>
        <Base />
        <Cam z={1.1 + 0.15 * t} fx={540} fy={1060} rot={t * 3}>
          <Micro t={t} />
          <circle cx={540} cy={700} r={800} fill="url(#pcGHalo)" opacity={0.5 + dor * 0.3} />
          {Array.from({length: 30}, (_, i) => { const row = Math.floor(i / 6), col = i % 6; return <Almidon key={i} t={t} x={130 + col * 165 + (row % 2) * 82} y={760 + row * 150 + sn(t * 5 + i) * 4} s={0.9} dora={dor} boca={t > tAlm + 0.3 ? 'risa' : 'feliz'} fase={i} mx={(col - 2.5) * -0.2} />; })}
          <Rot x={540} y={1500} ax={540} ay={1360} k={prog(t, tAlm, tAlm + 0.25)}>almidón</Rot>
        </Cam>
        <Vin />
      </g>
    );
  }
  const u = t - tDora, cru = golpe(t, tCru, 0.5), aplaude = t > tCru ? 1 : 0;
  const cuch = ease(prog(t, tCru - 0.3, tCru)) * (1 - ease(prog(t, tCru + 0.1, tCru + 0.4)));
  const ps: PP[] = [[180, 1240, 0.42], [380, 1180, 0.4], [700, 1180, 0.4], [900, 1240, 0.42]].map(([x, y, s], i) => ({t, x, y: y - cru * 30 * (i % 2 ? 1 : 0.6), s, est: 'dorada', sem: 100 + i, fase: i, brillo: 0.6, boca: aplaude ? 'risa' : 'feliz', brazos: aplaude, my: -0.3, mx: (i < 2 ? 1 : -1) * 0.6}));
  return (
    <g>
      <Base />
      <Cam z={lerp(1.8, 1.5, easeOut(prog(u, 0, 0.2))) + golpe(t, tCru, 0.3) * 0.08} fx={560 + sn(t * 50) * cru * 10} fy={1200}>
        <rect x={-600} y={-600} width={2280} height={3200} fill="url(#pcGHorno)" />
        <g filter="url(#b8)">{[600, 1680].map((y) => <path key={y} d={zigzag(y)} stroke="#FFC04A" strokeWidth={24} fill="none" />)}</g>
        <Charola x={540} y={1420} w={1150} h={300}><g transform="translate(-540 -1420)">
          <Papas ps={ps} />
          <Papa t={t} x={540} y={1250 - cru * 20} s={0.82} est="dorada" gorro bigote brillo={0.8 + cru * 0.2} boca={t > tCos + 0.2 ? 'risa' : 'feliz'} sem={110} sq={cru * 0.5} mx={t > tCos + 0.2 ? 0 : -0.5} my={-0.2} brazos={aplaude} />
        </g></Charola>
        {cru > 0 ? Array.from({length: 16}, (_, i) => { const k = 1 - cru; return <path key={i} d={blob(9 + rnd(i, 4) * 9, 6, i, 0.4)} transform={`translate(${720 + cs(i * 0.4 - 2.6) * k * 380} ${1160 + sn(i * 0.4 - 2.6) * k * 320 + k * k * 260})`} fill={i % 2 ? '#F0AE40' : '#C8701E'} />; }) : null}
        {cru > 0 ? [0, 1, 2].map((i) => <circle key={`o${i}`} cx={720} cy={1170} r={80 + (1 - cru) * 260 + i * 50} fill="none" stroke="#FFF2B0" strokeWidth={10} opacity={cru * (1 - i * 0.25)} />) : null}
        <g transform={`translate(${lerp(1150, 760, cuch)} ${lerp(700, 1080, cuch)}) rotate(-50)`}><g filter="url(#pcMetal)"><ellipse rx={70} ry={50} fill="url(#pcGAcero)" /><rect x={50} y={-16} width={340} height={32} rx={16} fill="url(#pcGAcero)" /></g></g>
        <Rot x={270} y={930} ax={430} ay={1160} k={prog(t, tCos - 0.05, tCos + 0.2)}>costra</Rot>
        <Vaho t={t} x={540} y={1150} w={700} alto={350} o={0.35} />
      </Cam>
      <Vin />
      <Flash k={golpe(u, 0, 0.15) * 0.8} />
    </g>
  );
};

// Mesa de madera (encimera) de frente
const Mesa: React.FC<{y: number; mantel?: boolean}> = ({y, mantel = false}) => (
  <g>
    <rect x={-400} y={y} width={1880} height={1200} fill={mantel ? 'url(#pcGMantel)' : 'url(#pcGMadera)'} />
    {mantel ? Array.from({length: 14}, (_, i) => <rect key={i} x={-200 + i * 110} y={y} width={40} height={1200} fill="#fff" opacity={0.06} />) : <rect x={-400} y={y} width={1880} height={1200} fill="#fff" filter="url(#madera)" opacity={0.35} />}
    <rect x={-400} y={y - 8} width={1880} height={26} fill={mantel ? '#E85A50' : '#E8B880'} opacity={0.6} />
  </g>
);
const Vela: React.FC<{t: number; x: number; y: number; s?: number}> = ({t, x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <circle cy={-200} r={110} fill="url(#pcGHalo)" opacity={0.7 + 0.1 * sn(t * 9)} />
    <g filter="url(#vQueso)"><rect x={-34} y={-170} width={68} height={190} rx={14} fill="#FFF4DC" /></g>
    <path d={`M0 -250 Q${22 + sn(t * 11) * 5} -200 0 -178 Q${-22 + sn(t * 9) * 5} -200 0 -250Z`} fill="#FFC84A" />
    <path d="M0 -228 Q8 -200 0 -186 Q-8 -200 0 -228Z" fill="#FFF8D0" />
  </g>
);
const MiniPapas: React.FC<{t: number}> = ({t}) => (
  <g><rect x={-90} y={-150} width={180} height={300} fill="#3A1A10" /><circle cy={-20} r={120} fill="url(#pcGHalo)" opacity={0.6} /><Papa t={t} x={0} y={10} s={0.32} est="dorada" gorro boca="risa" /></g>
);

// e10 · «Mándaselo a quien siempre saca las papas blandas.»
const EscEnvia: React.FC<E> = ({t, d, c}) => {
  const tMan = c('Mándaselo'), tSie = c('siempre'), tSaca = c('saca'), tBla = c('blandas');
  if (t < tSaca) {
    const llega = golpe(t, tSie + 0.1, 0.5);
    return (
      <g>
        <Base />
        <Cam z={1.02 + 0.05 * t} fx={540} fy={1080}>
          <Cocina t={t} calido={0.5} mesa={2400} arbol={false} />
          <Arbolito t={t} x={900} y={980} s={1.2} />
          <Mesa y={1230} mantel />
          <Vela t={t} x={140} y={1240} s={0.9} />
          <Vela t={t + 1} x={980} y={1260} s={0.8} />
          <g filter="url(#vBola)"><ellipse cx={790} cy={1450} rx={110} ry={50} fill="#F4EEDD" /></g>
          <g filter="url(#vBola)">{Array.from({length: 9}, (_, i) => <circle key={i} cx={740 + (i % 5) * 25} cy={1420 + Math.floor(i / 5) * 18} r={16} fill="url(#pcGArandano)" />)}</g>
          <g filter="url(#vBola)"><ellipse cx={680} cy={1340} rx={300} ry={90} fill="#FFFDF6" /></g>
          <ellipse cx={680} cy={1325} rx={250} ry={62} fill="#E8E2D4" />
          <Papas ps={[{t, x: 560, y: 1290, s: 0.36, est: 'blanda', sem: 120, boca: 'triste', fase: 1, my: 0.5}, {t, x: 800, y: 1290, s: 0.36, est: 'blanda', sem: 121, boca: 'triste', fase: 2, my: 0.5}, {t, x: 680, y: 1270, s: 0.5, est: 'blanda', sem: 122, boca: t > tSie + 0.1 ? 'o' : 'triste', rubor: 0.5 + llega, sudor: 1, mx: -0.7, my: -0.4, sq: llega * 0.5}]} />
          <Papa t={t} x={250} y={1250} s={0.55} est="dorada" gorro brillo={0.6} boca="risa" mx={0.8} />
          <Movil id="pcEnv" x={330} y={860} s={0.34} r={-8} titulo="Mensajes" color="#2F9468">
            <g transform="translate(0 40)"><rect x={-300} y={-300} width={600} height={560} rx={40} fill="#EAF4EE" /><g transform="translate(100 -20) scale(1.5)"><MiniReel id="pcEnvM"><MiniPapas t={t} /></MiniReel></g></g>
          </Movil>
          <EnvioVuela t={t} t0={tMan + 0.05} t1={tSie + 0.1} de={{x: 360, y: 860}} a={{x: 680, y: 1130}} alto={260} s0={0.6} s1={0.45}><MiniReel id="pcEnvV"><MiniPapas t={t} /></MiniReel></EnvioVuela>
          {llega > 0 ? <path d="M0 -20 C-30 -60 -80 -20 0 40 C80 -20 30 -60 0 -20Z" transform={`translate(${680} ${1060 - (1 - llega) * 120}) scale(${1 + (1 - llega)})`} fill="#FF5A6A" opacity={llega + 0.2} /> : null}
        </Cam>
        <Vin />
      </g>
    );
  }
  const u = t - tSaca, cae = ease(prog(t, tBla, tBla + 0.25));
  return (
    <g>
      <Base />
      <Cam z={lerp(1.35, 1.02, easeOut(prog(u, 0, 0.2)))} fx={540 + easeIn(prog(t, d - 0.3, d)) * 500} fy={1080}>
        <Cocina t={t} calido={0.5} mesa={2400} arbol={false} />
        <Mesa y={1300} mantel />
        <g filter="url(#b8)"><Vela t={t} x={130} y={1300} s={1.2} /><Vela t={t + 1} x={960} y={1300} s={1.1} /></g>
        <g filter="url(#vBola)"><ellipse cx={540} cy={1420} rx={460} ry={130} fill="#FFFDF6" /></g>
        <ellipse cx={540} cy={1400} rx={390} ry={92} fill="#E8E2D4" />
        <Papa t={t} x={540} y={1290} s={1.1} est="blanda" sem={122} rubor={1} sudor={1 - cae} boca={t > tBla + 0.3 ? 'feliz' : 'o'} my={-0.7} sq={cae * 0.4 - golpe(t, tBla + 0.3, 0.3) * 0.3} />
        <g transform={`translate(540 ${780 + sn(t * 3) * 10}) rotate(${sn(t * 2) * 4})`}><MiniReel id="pcEnvG" s={1.3}><MiniPapas t={t} /></MiniReel></g>
        {t > tBla + 0.3 ? <path d="M0 -20 C-30 -60 -80 -20 0 40 C80 -20 30 -60 0 -20Z" transform={`translate(820 900) scale(${1.4 * back(prog(t, tBla + 0.3, tBla + 0.5))})`} fill="#FF5A6A" /> : null}
      </Cam>
      <Vin />
      <Flash k={golpe(u, 0, 0.15) * 0.7} />
    </g>
  );
};

// e11 · «Hoy: sacúdelas fuerte y no las amontones.»
const EscRegla: React.FC<E> = ({t, c}) => {
  const tSac = c('sacúdelas'), tFue = c('fuerte'), tY = c('y'), tNo = c('no'), tAmo = c('amontones');
  if (t < tY) {
    const f = t > tFue ? 2 : t > tSac ? 1 : 0.3;
    const dx = sn(t * 36) * 24 * f, rt = sn(t * 30) * 8 * f;
    return (
      <g>
        <Base />
        <Cam z={1.04 + 0.04 * t + golpe(t, tFue, 0.3) * 0.08} fx={540 + sn(t * 50) * 4 * f} fy={1060}>
          <rect x={-600} y={-600} width={2280} height={3200} fill="url(#pcGMadera)" />
          <rect x={-600} y={-600} width={2280} height={3200} fill="#fff" filter="url(#madera)" opacity={0.3} />
          <Ajo t={t} x={150} y={700} s={0.6} r={-20} boca={t > tSac ? 'o' : 'feliz'} />
          <Romero t={t} x={950} y={760} s={0.6} r={-30} boca={t > tFue ? 'o' : 'feliz'} />
          <g transform="translate(160 1400)"><g filter="url(#vDuro)"><rect x={-80} y={-110} width={160} height={210} rx={30} fill="#3A70C0" /><rect x={-70} y={-150} width={140} height={50} rx={14} fill="#E8EEF2" /></g><rect x={-56} y={-50} width={112} height={90} rx={14} fill="#F4F8FA" /><circle r={22} cy={-5} fill="#8FC8F6" /></g>
          <Reloj t={t} x={920} y={1400} s={0.7} vel={4} />
          <g transform={`translate(${540 + dx} 1080) rotate(${rt})`}>
            <Sombra x={0} y={40} rx={380} ry={360} o={0.7} />
            <g filter="url(#pcMetal)"><circle r={330} fill="url(#pcGAceroH)" /></g>
            <g filter="url(#pcMetal)"><circle r={270} fill="url(#pcGAcero)" /></g>
            <rect x={-70} y={-24} width={140} height={48} rx={24} fill="#3A4048" />
            <path d="M-200 -120 Q-120 -220 0 -230" stroke="#fff" strokeWidth={18} fill="none" opacity={0.5} strokeLinecap="round" />
            <Manopla x={-360} y={0} s={0.9} r={-90} />
            <Manopla x={360} y={0} s={0.9} r={90} l={-1} />
          </g>
          {[-1, 1].map((l) => <path key={l} d={`M${540 + l * 470} 820 Q${540 + l * 560} 1080 ${540 + l * 470} 1340`} stroke="#FFE27A" strokeWidth={14} fill="none" strokeLinecap="round" strokeDasharray="30 24" strokeDashoffset={t * 200} opacity={t > tSac ? 0.9 : 0.3} />)}
          {[0, 1, 2, 3].map((i) => <Chispa key={i} x={540 + cs(i * 1.6) * 360} y={1080 + sn(i * 1.6) * 360} k={prog(t, tFue + i * 0.05, tFue + 0.3 + i * 0.05)} s={1.1} />)}
        </Cam>
        <Vin />
      </g>
    );
  }
  const u = t - tY, cruz = back(prog(t, tNo - 0.05, tNo + 0.15)), visto = back(prog(t, tAmo - 0.05, tAmo + 0.15));
  const pila: [number, number][] = [[-110, 0], [0, 0], [110, 0], [-55, -80], [55, -80], [0, -160]];
  return (
    <g>
      <Base />
      <Cam z={lerp(1.6, 1.35, easeOut(prog(u, 0, 0.2)))} fx={545} fy={1290}>
        <Cocina t={t} mesa={1330} calido={0.3} />
        <rect x={536} y={640} width={8} height={900} fill="#FFF6E0" opacity={0.3} />
        <Sombra x={280} y={1420} rx={240} o={0.9} />
        <Papas fil="pcHerv" ps={pila.map(([x, y], i) => ({t, x: 280 + x, y: 1380 + y - golpe(t, tNo + 0.1, 0.3) * 20, s: 0.32, est: 'hervida' as Est, pure: 1, sem: 130 + i, fase: i, boca: 'triste' as Boca, sudor: 1, mx: 0.3 * (i % 2 ? 1 : -1), r: (i - 2.5) * 8}))} />
        <Charola x={790} y={1460} w={460} h={170}><g transform="translate(-790 -1460)"><Papas ps={[[690, 1340], [890, 1340], [690, 1430], [890, 1430]].map(([x, y], i) => ({t, x, y: y - golpe(t, tAmo + 0.1, 0.3) * 30, s: 0.27, est: 'dorada' as Est, sem: 140 + i, fase: i, boca: (t > tAmo ? 'risa' : 'feliz') as Boca, brillo: 0.5}))} /></g></Charola>
        {cruz > 0 ? <g opacity={0.85} transform={`translate(280 1300) scale(${0.75 * cruz * (1 + (1 - clamp(cruz)) * 0.5)}) rotate(${(1 - clamp(cruz)) * 30})`}><path d="M-170 -170 L170 170 M170 -170 L-170 170" stroke="#2A0A0A" strokeWidth={70} strokeLinecap="round" opacity={0.3} transform="translate(8 10)" /><path d="M-170 -170 L170 170 M170 -170 L-170 170" stroke="#E8302A" strokeWidth={56} strokeLinecap="round" /></g> : null}
        {visto > 0 ? <g transform={`translate(790 1220) scale(${visto})`}><path d="M-150 0 L-40 110 L170 -130" stroke="#1A4A2A" strokeWidth={70} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={0.3} transform="translate(8 10)" /><path d="M-150 0 L-40 110 L170 -130" stroke="#3EC46A" strokeWidth={56} fill="none" strokeLinecap="round" strokeLinejoin="round" /></g> : null}
      </Cam>
      <Vin />
      <Flash k={golpe(u, 0, 0.15) * 0.7} />
    </g>
  );
};

// Receta en papel, pegada a la pared (paso 0..4; vuela: el paso 3 se despega)
const Receta: React.FC<{t: number; x: number; y: number; marca: number; vuela: number}> = ({t, x, y, marca, vuela}) => (
  <g transform={`translate(${x} ${y}) rotate(-5)`}>
    <g filter="url(#vMiga)"><rect x={-150} y={-210} width={300} height={420} rx={10} fill="#FFF8E8" /></g>
    <circle cx={0} cy={-200} r={16} fill="#E0302A" />
    <rect x={-110} y={-160} width={220} height={26} rx={8} fill="#C8783A" opacity={0.7} />
    {[0, 1, 2, 3, 4].map((i) => {
      const yy = -100 + i * 60;
      const esta = i === 3;
      const k = esta ? vuela : 0;
      return (
        <g key={i} transform={`translate(${-k * 520} ${-k * 200 + sn(k * 12) * 30}) rotate(${-k * 140})`} opacity={esta ? 1 - prog(k, 0.8, 1) : 1}>
          {esta && marca > 0 ? <rect x={-130} y={yy - 22} width={260} height={44} rx={10} fill="#FFE27A" opacity={marca} /> : null}
          <rect x={-120} y={yy - 14} width={28} height={28} rx={5} fill="none" stroke="#5A3A2A" strokeWidth={4} />
          {i < 3 ? <path d={`M-116 ${yy} l8 10 l16 -20`} stroke="#3EA45A" strokeWidth={6} fill="none" strokeLinecap="round" /> : null}
          <rect x={-80} y={yy - 6} width={180 - (i % 2) * 40} height={12} rx={6} fill="#8A6A5A" />
        </g>
      );
    })}
    <ellipse cx={70} cy={150} rx={44} ry={30} fill="#E8B060" opacity={0.35} />
  </g>
);

// e12 · «Sigues la receta y un paso se te escapa: sale blanda.»
const EscProblema: React.FC<E> = ({t, c}) => {
  const tRec = c('receta'), tPaso = c('paso'), tEsc = c('escapa'), tSale = c('sale'), tBla = c('blanda');
  const k2 = easeOut(prog(t, tSale - 0.05, tSale + 0.18));
  const vuela = ease(prog(t, tEsc - 0.05, tEsc + 0.7));
  const mira = t > tEsc - 0.1 && t < tSale ? -0.9 : t < tRec ? -0.6 : 0.1;
  return (
    <g>
      <Base />
      <Cam z={lerp(1.03 + 0.03 * t, 1.4, k2)} fx={lerp(540, 600, k2)} fy={lerp(1080, 1140, k2)} rot={lerp(0, -1.5, k2)}>
        <Cocina t={t} mesa={2400} apaga={0.5 + 0.5 * k2} />
        <Reloj t={t} x={440} y={580} s={0.6} vel={0.4} />
        <Receta t={t} x={230} y={900} marca={prog(t, tPaso - 0.1, tPaso + 0.1)} vuela={vuela} />
        <Mujer t={t} x={660} y={1010} s={0.92} cansada={1} boca={t > tEsc && t < tSale ? 'o' : 'triste'} mx={mira} my={t < tRec ? 0 : 0.6} suspiro={prog(t, tBla, tBla + 0.3) * (1 - prog(t, tBla + 0.5, tBla + 0.8))} r={-4} />
        <Mesa y={1360} />
        <g transform="translate(940 1330)"><g filter="url(#pcMetal)"><rect x={-110} y={-150} width={220} height={170} rx={20} fill="url(#pcGAceroH)" /><rect x={-130} y={-170} width={260} height={30} rx={14} fill="url(#pcGAcero)" /></g></g>
        <Vaho t={t} x={940} y={1150} w={160} alto={380} o={0.5} />
        <Charola x={560} y={1520} w={620} h={190}><g transform="translate(-560 -1520)"><Papas ps={[[400, 1395], [560, 1385], [720, 1395], [480, 1470], [650, 1470]].map(([x, y], i) => ({t, x, y, s: 0.3, est: 'blanda' as Est, sem: 150 + i, fase: i, boca: 'triste' as Boca, sudor: 0.8, my: 0.4, sq: ease(prog(t, tBla, tBla + 0.3)) * 0.6}))} /></g></Charola>
        <Vaho t={t} x={560} y={1400} w={400} alto={200} o={0.25} />
        <Bocadillo x={330} y={1250} k={prog(t, tEsc + 0.15, tEsc + 0.35) * (1 - prog(t, tSale - 0.1, tSale))} texto="¿y ese paso?" s={0.9} />
      </Cam>
      <Vin />
      <rect x={0} y={0} width={1080} height={1920} fill="#0A0A30" opacity={0.15 * k2} />
    </g>
  );
};

// e13 · «Con Caluru sigues un paso, luego otro, y cocinar deja de darte miedo.»
const EscCaluru: React.FC<E> = ({t, d, c}) => {
  const tPaso = c('paso'), tOtro = c('otro'), tCoc = c('cocinar'), tMie = c('miedo');
  const k2 = easeOut(prog(t, tCoc - 0.05, tCoc + 0.2));
  const huye = ease(prog(t, tMie - 0.05, tMie + 0.35));
  const visto = (t0: number) => back(prog(t, t0 - 0.05, t0 + 0.2));
  return (
    <g>
      <Base />
      <Cam z={lerp(1.0 + 0.03 * t, 1.22, k2)} fx={lerp(540, 600, k2)} fy={lerp(1080, 1060, k2)}>
        <Cocina t={t} calido={1} mesa={2400} />
        <Mujer t={t} x={270} y={1000} s={0.86} boca={t > tPaso ? 'risa' : 'feliz'} feliz={1} mx={0.8} my={0.2} r={4} />
        <Mesa y={1360} />
        <g filter="url(#vDuro)"><path d="M600 1370 L700 880 L740 880 L840 1370 Z" fill="#8A5A30" /></g>
        <Movil id="pcCoc" x={720} y={960} s={0.62} r={-2} titulo="Caluru" sub="modo cocina" latido={golpe(t, tPaso, 0.4) + golpe(t, tOtro, 0.4) + golpe(t, d - 0.4, 0.4)} brillo={0.5 + 0.5 * sn(t * 4)}>
          {t < tOtro ? <PantallaCocina t={t} t0={-1} paso="Paso 4" lineas={['Sacúdelas', 'fuerte']} tiempo="¡ya!" tIni={0} tFin={tPaso} dibujo={<g><Papa t={t} x={-130} y={0} s={0.55} est="hervida" pure={1} boca="risa" sq={Math.abs(sn(t * 14)) * 0.4} /><Papa t={t} x={140} y={-10} s={0.5} est="hervida" pure={1} boca="o" sem={7} sq={Math.abs(sn(t * 14 + 1)) * 0.4} /></g>} />
            : <PantallaCocina t={t} t0={tOtro} paso="Paso 5" lineas={['Charola', 'con espacio']} tiempo="¡ya!" tIni={tOtro} tFin={tOtro + 1.4} dibujo={<g>{[-190, 0, 190].map((x, i) => <Papa key={i} t={t} x={x} y={-10} s={0.36} est="hervida" pure={1} boca="feliz" sem={i + 3} />)}</g>} />}
          {visto(tPaso) > 0 && t < tOtro + 0.2 ? <g transform={`translate(230 -320) scale(${visto(tPaso)})`}><circle r={62} fill="#3EC46A" /><path d="M-30 0 L-8 24 L32 -22" stroke="#fff" strokeWidth={16} fill="none" strokeLinecap="round" strokeLinejoin="round" /></g> : null}
          {visto(tOtro + 0.9) > 0 ? <g transform={`translate(230 -320) scale(${visto(tOtro + 0.9)})`}><circle r={62} fill="#3EC46A" /><path d="M-30 0 L-8 24 L32 -22" stroke="#fff" strokeWidth={16} fill="none" strokeLinecap="round" strokeLinejoin="round" /></g> : null}
        </Movil>
        <Charola x={420} y={1540} w={620} h={190}><g transform="translate(-420 -1540)"><Papas ps={[[260, 1410], [420, 1400], [580, 1410], [340, 1490], [510, 1490]].map(([x, y], i) => ({t, x, y: y - golpe(t, tPaso + i * 0.05, 0.3) * 30, s: 0.3, est: 'dorada' as Est, sem: 160 + i, fase: i, boca: 'risa' as Boca, brillo: 0.6, mx: 0.7, my: -0.6}))} /></g></Charola>
        <Vaho t={t} x={420} y={1400} w={400} alto={240} o={0.3} />
        {huye < 1 ? <g transform={`translate(${880 + huye * 300} ${1470 + huye * 80}) scale(${1 - huye * 0.7})`} opacity={1 - huye}><path d={blob(110, 9, 77, 0.3, t * 3)} fill="url(#pcGMonstruo)" /><Cara t={t} y={-20} s={0.36} boca={t > tMie - 0.1 ? 'o' : 'triste'} mx={-0.6} /></g> : null}
        {huye > 0 && huye < 1 ? [0, 1, 2, 3].map((i) => <circle key={i} cx={880 + cs(i * 1.6) * huye * 160} cy={1470 + sn(i * 1.6) * huye * 120} r={30 * (1 - huye)} fill="#5A4A7A" />) : null}
      </Cam>
      <Vin />
      <Flash k={golpe(t, 0, 0.18) * 0.7} />
    </g>
  );
};

// e14 · «Si tienes iPhone, comenta APP y te envío Caluru.»
const EscCTA: React.FC<E> = ({t, d, c}) => {
  const tApp = c('APP'), tEnv = c('envío');
  const z = 1 + 0.07 * ease(prog(t, 0, d - 0.6)) * (1 - ease(prog(t, d - 0.5, d)));
  const avion = prog(t, tEnv - 0.1, tEnv + 0.5);
  return (
    <g>
      <Base />
      <Cam z={z} fx={540} fy={1000}>
        <rect x={-600} y={-600} width={2280} height={3200} fill="url(#pcGPino)" />
        <g filter="url(#b22)">{Array.from({length: 10}, (_, i) => <circle key={i} cx={rnd(i, 81) * 1080 + sn(t * 0.6 + i) * 20} cy={500 + rnd(i, 82) * 1200} r={50 + rnd(i, 83) * 50} fill={COLS[i % 5]} opacity={0.35} />)}</g>
        {Array.from({length: 30}, (_, i) => <circle key={`n${i}`} cx={rnd(i, 84) * 1080 + sn(t + i) * 14} cy={((rnd(i, 85) * 1900 + t * (60 + rnd(i) * 50)) % 1900)} r={4 + rnd(i, 86) * 6} fill="#fff" opacity={0.7} />)}
        <Guirnalda t={t} x0={-80} x1={1160} y={470} sag={40} n={12} />
        <ComentarioAPP t={t} tCom={0.2} tApp={0} tEnv={tEnv} avatar={<Papa t={t} x={0} y={6} s={0.26} est="dorada" boca="risa" />} y={880} marco marcoY={1000} tema="oscuro" tarjetaPos={{x: 560, y: 1230}} />
        {golpe(t, tApp, 0.5) > 0 ? <rect x={110} y={730} width={860} height={300} rx={60} fill="none" stroke="#FFE27A" strokeWidth={12 + golpe(t, tApp, 0.5) * 20} opacity={golpe(t, tApp, 0.5)} /> : null}
        {avion > 0 && avion < 1 ? <g transform={`translate(${lerp(870, 1200, avion)} ${lerp(900, 520, avion) + sn(avion * 6) * 30}) rotate(-25)`}><path d="M-50 0 L60 -30 L-10 40 L-14 10 Z" fill="#fff" /><path d="M-14 10 L60 -30 L-10 20 Z" fill="#D8E0E6" /></g> : null}
        <Papa t={t} x={230} y={1420} s={0.8} est="dorada" gorro brillo={0.7} boca="risa" mx={0.8} my={-0.8} brazos={1} sq={golpe(t, tApp, 0.3) * 0.5} />
        <Papa t={t} x={850} y={1430} s={0.72} est="dorada" gorro bigote brillo={0.7} boca="feliz" mx={-0.8} my={-0.8} brazos={1} fase={1} sq={golpe(t, tEnv, 0.3) * 0.5} sem={8} />
      </Cam>
      <Vin />
      <Flash k={golpe(t, 0, 0.15) * 0.6} />
    </g>
  );
};

export const tramos: Tramo[] = [
  {de: 0, a: 0, C: EscGancho},
  {de: 1, a: 1, C: EscCapa},
  {de: 2, a: 2, C: EscOlla},
  {de: 3, a: 3, C: EscDeshace},
  {de: 4, a: 4, C: EscSacude},
  {de: 5, a: 5, C: EscPure},
  {de: 6, a: 6, C: EscAceite},
  {de: 7, a: 7, C: EscHorno},
  {de: 8, a: 8, C: EscAgua},
  {de: 9, a: 9, C: EscCostra},
  {de: 10, a: 10, C: EscEnvia},
  {de: 11, a: 11, C: EscRegla},
  {de: 12, a: 12, C: EscProblema},
  {de: 13, a: 13, C: EscCaluru},
  {de: 14, a: 14, C: EscCTA},
];

