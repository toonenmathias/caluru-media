import React from 'react';
import {Cam, Fuente, back, clamp, ease, easeIn, easeOut, golpe, lerp, prog, rnd, E, P, Tramo} from '../base';
import {LuzDefs, Vol, G, Sombra, Vaho, Vin, Cara, blob, Rot, Boca} from '../luz';
import {Movil, PantallaPlan, ComentarioAPP} from '../kit';

// Reel: «La avena que se cocina mientras duermes». Paleta: azul noche, blanco leche, crema avena, rosa fresa y amarillo plátano.

const AvDefs: React.FC = () => (
  <defs>
    <Vol id="avCopo" b={10} s="#8E5E22" so={0.5} lo={0.65} e={0.35} ex={24} tex={['0.045', 2.6]} />
    <Vol id="avGota" b={14} s="#6F86A8" so={0.42} lo={0.85} e={0.95} ex={32} />
    <Vol id="avFruta" b={10} s="#6A0E1A" so={0.5} lo={0.55} e={0.75} ex={30} />
    <Vol id="avPiel" b={12} s="#8A4426" so={0.42} lo={0.45} e={0.25} ex={20} />
    <Vol id="avTela" b={10} s="#1A2450" so={0.5} lo={0.35} e={0.2} ex={18} tex={['0.06', 1.6]} />
    <G id="avCopoS" c={[[0, '#F7E9C6'], [0.55, '#E4C892'], [1, '#C29A5C']]} />
    <G id="avCopoH" c={[[0, '#FFFDF4'], [0.55, '#F8EBCD'], [1, '#E3CB98']]} />
    <G id="avCopoSep" c={[[0, '#F2DFB8'], [0.6, '#D6B582'], [1, '#A47E48']]} />
    <G id="avYog" c={[[0, '#FFFFFF'], [0.6, '#F6F3EC'], [1, '#D6CFC2']]} />
    <G id="avLec" c={[[0, '#FFFFFF'], [0.55, '#EAF3FB'], [1, '#B9CFE4']]} />
    <G id="avFresa" c={[[0, '#FF8A84'], [0.55, '#E8323C'], [1, '#9C101C']]} />
    <G id="avPlat" c={[[0, '#FFFBDD'], [0.6, '#F8E796'], [1, '#D9B650']]} />
    <G id="avAran" c={[[0, '#8C9CEA'], [0.55, '#3C4CA4'], [1, '#1A2262']]} />
    <G id="avMan" c={[[0, '#FF9A7A'], [0.55, '#D8302A'], [1, '#8A1212']]} />
    <G id="avMango" c={[[0, '#FFE08A'], [0.55, '#FFA524'], [1, '#C8620E']]} />
    <G id="avLuna" c={[[0, '#FFFDF0'], [0.6, '#FFEDB0'], [1, '#E6BE62']]} />
    <G id="avHaloL" cx="50%" cy="50%" r="50%" c={[[0, '#FFF4C8', 0.75], [0.45, '#FFF0B8', 0.25], [1, '#FFF0B8', 0]]} />
    <G id="avBomb" cx="50%" cy="50%" r="50%" c={[[0, '#FFE7A8', 0.85], [0.5, '#FFD98A', 0.3], [1, '#FFD98A', 0]]} />
    <G id="avFrio" cx="50%" cy="50%" r="50%" c={[[0, '#EAF8FF', 0.85], [0.5, '#BFE6FF', 0.3], [1, '#BFE6FF', 0]]} />
    <G id="avSol" cx="50%" cy="50%" r="50%" c={[[0, '#FFF8D0', 1], [0.35, '#FFD668', 0.7], [1, '#FFB040', 0]]} />
    <G id="avLiq" cx="50%" cy="35%" r="75%" c={[[0, '#5D9CCF'], [0.5, '#24578E'], [1, '#0B1E42']]} />
    <G id="avEstom" c={[[0, '#FFC0C8'], [0.55, '#F2788C'], [1, '#B23A54']]} />
    <G id="avEsponja" c={[[0, '#FFF3A0'], [0.6, '#F6D040'], [1, '#C89A18']]} />
    <G id="avGrano" c={[[0, '#F4D9A0'], [0.6, '#D2A660'], [1, '#9A6E32']]} />
    <linearGradient id="avNev" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#163A66" /><stop offset="0.45" stopColor="#4F8EC2" /><stop offset="1" stopColor="#1C3E6A" /></linearGradient>
    <linearGradient id="avNoche" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#070F28" /><stop offset="0.6" stopColor="#18306A" /><stop offset="1" stopColor="#2E5294" /></linearGradient>
    <linearGradient id="avParedN" x1="0" y1="0" x2="0.3" y2="1"><stop offset="0" stopColor="#0C1A3C" /><stop offset="0.5" stopColor="#1C3A6E" /><stop offset="1" stopColor="#12285A" /></linearGradient>
    <linearGradient id="avParedC" x1="0" y1="0" x2="0.3" y2="1"><stop offset="0" stopColor="#3A2A3C" /><stop offset="0.5" stopColor="#C2774A" /><stop offset="1" stopColor="#F2B16C" /></linearGradient>
    <linearGradient id="avManana" x1="0" y1="0" x2="0.4" y2="1"><stop offset="0" stopColor="#6A4A6A" /><stop offset="0.45" stopColor="#F2B47A" /><stop offset="1" stopColor="#FFE2A8" /></linearGradient>
    <linearGradient id="avVidrio" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#fff" stopOpacity="0.38" /><stop offset="0.25" stopColor="#fff" stopOpacity="0.06" /><stop offset="0.8" stopColor="#fff" stopOpacity="0.04" /><stop offset="1" stopColor="#fff" stopOpacity="0.3" /></linearGradient>
    <linearGradient id="avMezcla" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFFAEE" /><stop offset="1" stopColor="#EAD8B0" /></linearGradient>
    <linearGradient id="avSepia" x1="0" y1="0" x2="0.3" y2="1"><stop offset="0" stopColor="#2E1E10" /><stop offset="0.5" stopColor="#8A6436" /><stop offset="1" stopColor="#4A3018" /></linearGradient>
    <linearGradient id="avMadera" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#D49A5C" /><stop offset="1" stopColor="#7E4A22" /></linearGradient>
    <linearGradient id="avMaderaN" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3E5A86" /><stop offset="1" stopColor="#14223E" /></linearGradient>
    <linearGradient id="avMetal" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#F2F6F8" /><stop offset="0.5" stopColor="#A2B0BA" /><stop offset="1" stopColor="#56646E" /></linearGradient>
    <linearGradient id="avOro" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFE88E" /><stop offset="0.5" stopColor="#E2AA32" /><stop offset="1" stopColor="#9E6E18" /></linearGradient>
    <linearGradient id="avPijama" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#6A8EE0" /><stop offset="1" stopColor="#34509E" /></linearGradient>
    <linearGradient id="avCrema" x1="0" y1="0" x2="0.3" y2="1"><stop offset="0" stopColor="#5A3A48" /><stop offset="0.45" stopColor="#F3C996" /><stop offset="1" stopColor="#FFEFD2" /></linearGradient>
    <linearGradient id="avRayo" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#FFF4CC" stopOpacity="0.45" /><stop offset="1" stopColor="#FFF4CC" stopOpacity="0" /></linearGradient>
  </defs>
);

// ═════════════════════════════ PIEZAS ═════════════════════════════
const PIEL = '#EDB58E', PELO = '#3A2618', TIN = '#1C100B';
const GOTA = 'M0 -125 C30 -70 92 -20 92 38 C92 96 50 128 0 128 C-50 128 -92 96 -92 38 C-92 -20 -30 -70 0 -125 Z';

// Copo de avena: plano, ovalado e irregular, con estrías. h 0 = seco y arrugado · 1 = hinchado y cremoso
const Copo: React.FC<{t: number; x: number; y: number; s?: number; r?: number; boca?: Boca; mx?: number; my?: number; h?: number; gorro?: number; sem?: number; poros?: number; cara?: boolean; sepia?: boolean; brazos?: number; grietas?: number}> = ({t, x, y, s = 1, r = 0, boca = 'feliz', mx = 0, my = 0, h = 0, gorro = 0, sem = 3, poros = 0, cara = true, sepia = false, brazos = -1, grietas = 0}) => {
  const d = blob(150, 10, sem, 0.16);
  const sx = lerp(1.3, 1.2, h), sy = lerp(0.72, 1.0, h);
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
      {brazos >= 0 ? [-1, 1].map((l) => <path key={l} d={`M${l * 150 * sx} ${10} q${l * 50} ${-30 - brazos * 70} ${l * 30} ${-70 - brazos * 90}`} stroke="#B98C4E" strokeWidth={16} fill="none" strokeLinecap="round" />) : null}
      <g filter="url(#avCopo)">
        <path d={d} transform={`scale(${sx} ${sy})`} fill={sepia ? 'url(#avCopoSep)' : 'url(#avCopoS)'} />
        {h > 0 && !sepia ? <path d={d} transform={`scale(${sx} ${sy})`} fill="url(#avCopoH)" opacity={h} /> : null}
      </g>
      {[-2, -1, 0, 1, 2].map((i) => <path key={i} d={`M${-120 * sx} ${i * 34 * sy} Q0 ${(i * 34 - 16) * sy} ${120 * sx} ${i * 34 * sy}`} stroke={sepia ? '#8A6A3A' : '#B8945A'} strokeWidth={4} fill="none" opacity={0.35 * (1 - h * 0.6)} />)}
      {h < 1 ? Array.from({length: 6}, (_, i) => <path key={`w${i}`} d={`M${(-110 + i * 42) * sx} ${(-60 + (i % 2) * 70) * sy} l14 16 l14 -16 l14 16`} stroke="#9C7640" strokeWidth={4} fill="none" strokeLinecap="round" opacity={0.55 * (1 - h)} />) : null}
      {poros > 0 ? Array.from({length: 16}, (_, i) => <ellipse key={`p${i}`} cx={(rnd(i, sem) - 0.5) * 230 * sx} cy={(rnd(i, sem + 7) - 0.5) * 190 * sy} rx={6 + rnd(i, 4) * 7} ry={4 + rnd(i, 5) * 5} fill="#7A5426" opacity={0.6 * poros} />) : null}
      {grietas > 0 ? <path d="M-60 -70 l20 30 l-14 22 l26 26 M80 -60 l-18 28 l20 20" stroke="#6A4418" strokeWidth={6} fill="none" opacity={grietas} strokeLinecap="round" /> : null}
      <ellipse cx={-70 * sx} cy={-60 * sy} rx={50} ry={18} fill="#fff" opacity={0.25 + 0.35 * h} transform={`rotate(-18 ${-70 * sx} ${-60 * sy})`} />
      {cara ? <Cara t={t} y={-6 * sy} s={0.62} mx={mx} my={my} boca={boca} /> : null}
      {gorro > 0 ? (
        <g transform={`translate(${-20} ${-104 * sy}) scale(${gorro})`}>
          <path d="M-96 6 Q-60 -110 40 -116 Q140 -110 190 -10" stroke="none" fill="#3E5DB8" />
          <path d="M-96 6 Q-60 -110 40 -116 Q140 -110 190 -10 Q150 -60 60 -60 Q-20 -56 -96 6 Z" fill="#3E5DB8" />
          <path d="M-60 -40 Q0 -96 70 -94 M-20 -70 Q40 -104 110 -86" stroke="#9FB8FF" strokeWidth={12} fill="none" opacity={0.8} />
          <rect x={-104} y={-14} width={200} height={34} rx={17} fill="#F4F0FF" transform="rotate(-8)" />
          <circle cx={194} cy={-6} r={26} fill="#F4F0FF" />
        </g>
      ) : null}
    </g>
  );
};

// Gotas: Yogui (yogur, con remolino) y Lecha (leche, azulada, con bigote)
const Gotita: React.FC<{t: number; x: number; y: number; s?: number; r?: number; boca?: Boca; mx?: number; my?: number; tipo?: 'yog' | 'lec'; sq?: number}> = ({t, x, y, s = 1, r = 0, boca = 'feliz', mx = 0, my = 0, tipo = 'yog', sq = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s * (1 + sq * 0.18)} ${s * (1 - sq * 0.18)})`}>
    <g filter="url(#avGota)"><path d={GOTA} fill={tipo === 'yog' ? 'url(#avYog)' : 'url(#avLec)'} /></g>
    {tipo === 'yog' ? <path d="M-6 -100 q26 6 10 26 q-22 18 6 30" stroke="#E2DCCF" strokeWidth={9} fill="none" strokeLinecap="round" /> : null}
    <ellipse cx={-44} cy={-6} rx={14} ry={30} fill="#fff" opacity={0.8} transform="rotate(22 -44 -6)" />
    <Cara t={t + (tipo === 'yog' ? 0.4 : 1.1)} y={34} s={0.46} sep={72} mx={mx} my={my} boca={boca} />
    {tipo === 'lec' ? <path d="M-38 60 Q-20 46 0 58 Q20 46 38 60 Q20 68 0 62 Q-20 68 -38 60 Z" fill="#7A5236" /> : null}
  </g>
);

// Frutas con carita (cada una con sus detalles)
type Fr = 'fresa' | 'platano' | 'aran' | 'manzana' | 'mango';
const Fruta: React.FC<{t: number; tipo: Fr; x: number; y: number; s?: number; r?: number; boca?: Boca; mx?: number; my?: number; cara?: boolean}> = ({t, tipo, x, y, s = 1, r = 0, boca = 'feliz', mx = 0, my = 0, cara = true}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <g filter="url(#avFruta)">
      {tipo === 'fresa' ? <path d="M0 110 C-70 90 -110 10 -100 -40 C-92 -80 -40 -90 0 -76 C40 -90 92 -80 100 -40 C110 10 70 90 0 110 Z" fill="url(#avFresa)" /> : null}
      {tipo === 'platano' ? <g><circle r={96} fill="#F2DC8A" /><circle r={84} fill="url(#avPlat)" /></g> : null}
      {tipo === 'aran' ? <circle r={92} fill="url(#avAran)" /> : null}
      {tipo === 'manzana' ? <path d="M0 -70 C40 -100 104 -80 104 0 C104 70 54 108 0 96 C-54 108 -104 70 -104 0 C-104 -80 -40 -100 0 -70 Z" fill="url(#avMan)" /> : null}
      {tipo === 'mango' ? <rect x={-90} y={-90} width={180} height={180} rx={40} fill="url(#avMango)" /> : null}
    </g>
    {tipo === 'fresa' ? <g>{Array.from({length: 14}, (_, i) => <ellipse key={i} cx={-70 + (i % 5) * 35 + (Math.floor(i / 5) % 2) * 17} cy={-30 + Math.floor(i / 5) * 40} rx={5} ry={8} fill="#FFE27A" opacity={Math.abs(-70 + (i % 5) * 35) > 60 && i > 9 ? 0 : 0.9} />)}<path d="M-60 -78 L-20 -96 L0 -126 L20 -96 L60 -78 L26 -70 L0 -84 L-26 -70 Z" fill="#3E9A3A" /><path d="M0 -100 L0 -140" stroke="#2E7A2A" strokeWidth={10} strokeLinecap="round" /></g> : null}
    {tipo === 'platano' ? <g>{Array.from({length: 6}, (_, i) => { const a = (i / 6) * Math.PI * 2; return <ellipse key={i} cx={Math.cos(a) * 26} cy={Math.sin(a) * 26} rx={6} ry={10} fill="#7A5A2A" opacity={0.6} transform={`rotate(${(a * 180) / Math.PI + 90} ${Math.cos(a) * 26} ${Math.sin(a) * 26})`} />; })}<circle r={56} fill="none" stroke="#E8CC70" strokeWidth={4} /></g> : null}
    {tipo === 'aran' ? <g><path d="M0 -92 l14 -18 l10 20 l18 -6 l-8 18 z M0 -92 l-14 -18 l-10 20 l-18 -6 l8 18 z" fill="#232A60" /><circle cx={-34} cy={-34} r={18} fill="#C8D2FF" opacity={0.45} /></g> : null}
    {tipo === 'manzana' ? <g><path d="M0 -72 Q4 -110 14 -126" stroke="#6A3A1A" strokeWidth={10} fill="none" strokeLinecap="round" /><path d="M12 -110 Q50 -140 80 -112 Q50 -92 12 -110 Z" fill="#4CA040" /></g> : null}
    {tipo === 'mango' ? <path d="M-60 -40 h120 M-60 10 h120 M-30 -80 v160 M30 -80 v160" stroke="#E08A1A" strokeWidth={5} opacity={0.6} /> : null}
    {cara ? <Cara t={t + x * 0.003} y={tipo === 'fresa' ? -4 : 0} s={0.36} sep={70} mx={mx} my={my} boca={boca} /> : null}
  </g>
);

// Frasco de cristal en corte: capas de avena, yogur y leche; fruta encima; tapa dorada
const FR = 'M-160 -215 Q-178 -205 -178 -180 L-178 190 Q-178 240 -128 240 L128 240 Q178 240 178 190 L178 -180 Q178 -205 160 -215 Z';
const FRUTA_TOP: [Fr, number, number][] = [['fresa', -110, 0], ['platano', -30, 6], ['fresa', 50, -4], ['platano', 120, 4]];
const Frasco: React.FC<{t: number; x: number; y: number; s?: number; r?: number; id: string; av?: number; yo?: number; le?: number; fr?: number; frTipo?: Fr | 'mix'; tapa?: number; crema?: number; brillo?: number; caras?: boolean; frBoca?: Boca; children?: React.ReactNode}> = ({t, x, y, s = 1, r = 0, id, av = 0, yo = 0, le = 0, fr = 0, frTipo = 'mix', tapa = 0, crema = 0, brillo = 0, caras = true, frBoca = 'feliz', children}) => {
  const base = 234;
  const hA = av * 120 * (1 + crema * 0.55), hY = yo * 100 * (1 - crema * 0.3), hL = le * 54 * (1 - crema * 0.7);
  const yA = base - hA, yY = yA - hY, yL = yY - hL;
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
      {brillo > 0 ? <ellipse rx={330} ry={400} fill="url(#avBomb)" opacity={brillo} /> : null}
      <Sombra x={0} y={246} rx={220} ry={32} />
      <path d={FR} fill="#BFE2F5" opacity={0.2} />
      <clipPath id={`avFc${id}`}><path d={FR} transform="scale(0.955 0.985)" /></clipPath>
      <g clipPath={`url(#avFc${id})`}>
        {av > 0 ? (
          <g>
            <rect x={-180} y={yA} width={360} height={hA + 30} fill="#E6CF9C" />
            {Array.from({length: 30}, (_, i) => <ellipse key={i} cx={-150 + rnd(i, 5) * 300} cy={yA + 8 + rnd(i, 6) * Math.max(0, hA - 10)} rx={22 + crema * 6} ry={8 + crema * 5} fill={i % 3 ? '#D6B36E' : '#F4E2B6'} transform={`rotate(${(rnd(i, 7) - 0.5) * 60} ${-150 + rnd(i, 5) * 300} ${yA + 8 + rnd(i, 6) * Math.max(0, hA - 10)})`} />)}
          </g>
        ) : null}
        {yo > 0 ? <path d={`M-180 ${yY + 8} Q-90 ${yY - 8} 0 ${yY + 4} T180 ${yY} L180 ${yA + 6} L-180 ${yA + 6} Z`} fill="#FBF9F3" /> : null}
        {le > 0 ? <path d={`M-180 ${yL + 4} Q-60 ${yL - 6} 60 ${yL + 4} T180 ${yL} L180 ${yY + 8} L-180 ${yY + 8} Z`} fill="#E4F0FA" opacity={0.92} /> : null}
        {crema > 0 ? <rect x={-180} y={yL} width={360} height={base - yL + 20} fill="url(#avMezcla)" opacity={crema * 0.85} /> : null}
        {crema > 0 ? Array.from({length: 18}, (_, i) => <ellipse key={`c${i}`} cx={-140 + rnd(i, 15) * 280} cy={yL + 20 + rnd(i, 16) * Math.max(0, base - yL - 30)} rx={26} ry={13} fill="#EED7A4" opacity={crema} />) : null}
        {children}
      </g>
      {fr > 0 ? FRUTA_TOP.map(([tp, fx, fy], i) => {
        const tipo: Fr = frTipo === 'mix' ? tp : frTipo;
        const k = clamp(fr * 1.6 - i * 0.2);
        return k > 0 ? <Fruta key={i} t={t} tipo={tipo} x={fx} y={lerp(-360, yL - 30 + fy, easeIn(k))} s={0.48} r={(i % 2 ? 1 : -1) * 12 + (1 - k) * 90} cara={caras} boca={frBoca} mx={i < 2 ? 0.4 : -0.4} /> : null;
      }) : null}
      <path d={FR} fill="url(#avVidrio)" stroke="#DDF2FF" strokeWidth={6} strokeOpacity={0.75} />
      <path d="M-142 -165 L-142 170" stroke="#fff" strokeWidth={18} opacity={0.32} strokeLinecap="round" />
      <path d="M-112 -150 L-112 -40" stroke="#fff" strokeWidth={7} opacity={0.4} strokeLinecap="round" />
      <path d="M150 -120 L150 120" stroke="#fff" strokeWidth={6} opacity={0.25} strokeLinecap="round" />
      <rect x={-152} y={-252} width={304} height={42} rx={14} fill="#D4ECF8" opacity={0.35} stroke="#E8F6FF" strokeWidth={4} />
      {tapa > 0 ? (
        <g transform={`translate(0 ${-(1 - tapa) * 300}) rotate(${(1 - tapa) * 30})`}>
          <g filter="url(#vDuro)"><rect x={-164} y={-296} width={328} height={60} rx={16} fill="url(#avOro)" /></g>
          {Array.from({length: 15}, (_, i) => <line key={i} x1={-140 + i * 20} y1={-288} x2={-140 + i * 20} y2={-244} stroke="#A2741E" strokeWidth={4} opacity={0.6} />)}
          <rect x={-150} y={-292} width={300} height={10} rx={5} fill="#FFF4C0" opacity={0.6} />
        </g>
      ) : null}
    </g>
  );
};

// Reloj de pared (h en horas, puede pasar de 24) con etiqueta digital opcional debajo
const hhmm = (h: number) => { const hh = Math.floor(((h % 24) + 24) % 24), mm = Math.floor((h % 1) * 60); return `${hh}:${mm < 10 ? '0' : ''}${mm}`; };
const Reloj: React.FC<{x: number; y: number; s?: number; h: number; tag?: boolean; sq?: number}> = ({x, y, s = 1, h, tag = false, sq = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s * (1 + sq * 0.12)})`}>
    <g filter="url(#vDuro)"><circle r={96} fill="url(#avMadera)" /></g>
    <circle r={80} fill="#FFF8EA" />
    {Array.from({length: 12}, (_, i) => { const a = (i / 12) * Math.PI * 2; return <line key={i} x1={Math.sin(a) * 66} y1={-Math.cos(a) * 66} x2={Math.sin(a) * (i % 3 ? 72 : 60)} y2={-Math.cos(a) * (i % 3 ? 72 : 60)} stroke={TIN} strokeWidth={i % 3 ? 4 : 8} strokeLinecap="round" />; })}
    <line x1={0} y1={0} x2={Math.sin((h / 12) * Math.PI * 2) * 40} y2={-Math.cos((h / 12) * Math.PI * 2) * 40} stroke={TIN} strokeWidth={11} strokeLinecap="round" />
    <line x1={0} y1={0} x2={Math.sin((h % 1) * Math.PI * 2) * 62} y2={-Math.cos((h % 1) * Math.PI * 2) * 62} stroke="#C8323A" strokeWidth={6} strokeLinecap="round" />
    <circle r={9} fill={TIN} />
    <path d="M-60 -40 Q-40 -64 -10 -70" stroke="#fff" strokeWidth={8} fill="none" opacity={0.6} strokeLinecap="round" />
    {tag ? <g transform="translate(0 150)"><rect x={-92} y={-38} width={184} height={70} rx={20} fill="#10203E" stroke="#7FD8FF" strokeWidth={4} /><text y={18} textAnchor="middle" fontFamily="monospace" fontWeight={800} fontSize={50} fill="#9FE6FF">{hhmm(h)}</text></g> : null}
  </g>
);

const Luna: React.FC<{x: number; y: number; s?: number; brillo?: number}> = ({x, y, s = 1, brillo = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <circle r={210} fill="url(#avHaloL)" opacity={0.55 + brillo * 0.45} />
    <path d="M24 -88 A90 90 0 1 0 24 88 A72 72 0 1 1 24 -88 Z" fill="url(#avLuna)" />
    <circle cx={-46} cy={-10} r={10} fill="#E8C878" opacity={0.6} /><circle cx={-30} cy={40} r={7} fill="#E8C878" opacity={0.6} />
  </g>
);

const Estrellas: React.FC<{t: number; x0: number; y0: number; w: number; h: number; n?: number; sem?: number}> = ({t, x0, y0, w, h, n = 14, sem = 1}) => (
  <g>{Array.from({length: n}, (_, i) => <circle key={i} cx={x0 + rnd(i, sem) * w} cy={y0 + rnd(i, sem + 1) * h} r={2 + rnd(i, sem + 2) * 3.5} fill="#FFF6D8" opacity={0.4 + 0.25 * Math.sin(t * 1.3 + i * 2)} />)}</g>
);

const Llama: React.FC<{x: number; y: number; s?: number; k?: number; t: number}> = ({x, y, s = 1, k = 1, t}) => (k <= 0 ? null : (
  <g transform={`translate(${x} ${y}) scale(${s * k} ${s * k * (1 + Math.sin(t * 14) * 0.05)})`}>
    <ellipse cy={-30} rx={90} ry={110} fill="url(#gFuego)" opacity={0.6} />
    <path d="M0 -110 C30 -60 60 -40 56 0 C52 40 24 56 0 56 C-24 56 -52 40 -56 0 C-60 -40 -20 -50 0 -110 Z" fill="#FF7A1E" />
    <path d="M0 -50 C16 -24 30 -10 28 12 C26 32 12 40 0 40 C-12 40 -26 32 -28 12 C-30 -10 -10 -20 0 -50 Z" fill="#FFE07A" />
  </g>
));

const Tache: React.FC<{x: number; y: number; s?: number; k: number}> = ({x, y, s = 1, k}) => (k <= 0 ? null : (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d={`M-90 -90 L${-90 + 180 * clamp(k * 2)} ${-90 + 180 * clamp(k * 2)}`} stroke="#E8323C" strokeWidth={26} strokeLinecap="round" />
    {k > 0.5 ? <path d={`M90 -90 L${90 - 180 * clamp(k * 2 - 1)} ${-90 + 180 * clamp(k * 2 - 1)}`} stroke="#E8323C" strokeWidth={26} strokeLinecap="round" /> : null}
  </g>
));

const Zetas: React.FC<{t: number; t0: number; x: number; y: number; s?: number}> = ({t, t0, x, y, s = 1}) => (
  <g>{[0, 1, 2].map((i) => { const q = prog(t, t0 + i * 0.18, t0 + i * 0.18 + 1.1); return q > 0 && q < 1 ? <text key={i} x={x + i * 46 * s + Math.sin(q * 6) * 14} y={y - q * 220 * s} fontFamily="sans-serif" fontWeight={900} fontSize={(54 + i * 16) * s} fill="#DDE8FF" stroke="#1A2E66" strokeWidth={5} paintOrder="stroke" opacity={1 - q * 0.7}>Z</text> : null; })}</g>
);

// Persona en pijama (de cintura para arriba): una cabeza, dos brazos y dos manos. Origen: centro del pecho.
const Persona: React.FC<{t: number; x: number; y: number; s?: number; r?: number; boca?: Boca; mx?: number; my?: number; ropa?: string; mI?: P; mD?: P; ojeras?: number; luzFria?: number}> = ({t, x, y, s = 1, r = 0, boca = 'feliz', mx = 0, my = 0, ropa = 'url(#avPijama)', mI = {x: -170, y: 230}, mD = {x: 170, y: 230}, ojeras = 0, luzFria = 0}) => {
  const brazo = (sh: P, m: P, l: number) => {
    const mid = {x: (sh.x + m.x) / 2 + l * 46, y: (sh.y + m.y) / 2 + 20};
    return (
      <g>
        <path d={`M${sh.x} ${sh.y} Q${mid.x} ${mid.y} ${m.x} ${m.y}`} stroke="#3C58A8" strokeWidth={64} fill="none" strokeLinecap="round" />
        <path d={`M${sh.x} ${sh.y} Q${mid.x} ${mid.y} ${m.x} ${m.y}`} stroke="#5E82D4" strokeWidth={46} fill="none" strokeLinecap="round" opacity={0.8} />
        <circle cx={m.x} cy={m.y} r={34} fill={PIEL} stroke="#B97A56" strokeWidth={4} />
      </g>
    );
  };
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
      <g filter="url(#avTela)"><path d="M-176 -100 Q-176 -150 -120 -164 L120 -164 Q176 -150 176 -100 L196 320 L-196 320 Z" fill={ropa} /></g>
      {[-120, -60, 0, 60, 120].map((xx) => <path key={xx} d={`M${xx} -150 L${xx * 1.12} 320`} stroke="#A8C0FF" strokeWidth={10} opacity={0.35} />)}
      <path d="M-50 -164 L0 -90 L50 -164" fill="#2A3F80" />
      <rect x={-38} y={-214} width={76} height={70} rx={20} fill="#D69C76" />
      <g filter="url(#avPiel)">
        <circle cx={-104} cy={-268} r={24} fill={PIEL} /><circle cx={104} cy={-268} r={24} fill={PIEL} />
        <ellipse cx={0} cy={-280} rx={106} ry={120} fill={PIEL} />
      </g>
      <path d="M-112 -282 Q-120 -410 0 -404 Q120 -410 112 -282 Q100 -350 30 -352 Q-10 -330 -40 -350 Q-96 -346 -112 -282 Z" fill={PELO} />
      {ojeras > 0 ? [-1, 1].map((l) => <path key={l} d={`M${l * 32 - 18} -262 Q${l * 32} -250 ${l * 32 + 18} -262`} stroke="#8A5A9A" strokeWidth={6} fill="none" opacity={ojeras} strokeLinecap="round" />) : null}
      <Cara t={t + 0.7} y={-290} s={0.42} mx={mx} my={my} boca={boca} sep={78} />
      {luzFria > 0 ? <ellipse cx={60} cy={-120} rx={260} ry={420} fill="#BFE6FF" opacity={luzFria * 0.18} /> : null}
      {brazo({x: -150, y: -130}, mI, -1)}
      {brazo({x: 150, y: -130}, mD, 1)}
    </g>
  );
};

// Ventana de noche (o de día) con luna o sol
const Ventana: React.FC<{t: number; x: number; y: number; w: number; h: number; dia?: number; luna?: P; sol?: P; children?: React.ReactNode}> = ({t, x, y, w, h, dia = 0, luna, sol, children}) => (
  <g>
    <clipPath id={`avVen${Math.round(x)}${Math.round(y)}`}><rect x={x} y={y} width={w} height={h} rx={14} /></clipPath>
    <g clipPath={`url(#avVen${Math.round(x)}${Math.round(y)})`}>
      <rect x={x} y={y} width={w} height={h} fill="url(#avNoche)" />
      {dia > 0 ? <rect x={x} y={y} width={w} height={h} fill="url(#avManana)" opacity={dia} /> : null}
      <Estrellas t={t} x0={x} y0={y} w={w} h={h * 0.7} n={10} sem={Math.round(x)} />
      {luna ? <Luna x={luna.x} y={luna.y} s={0.7} /> : null}
      {sol ? <circle cx={sol.x} cy={sol.y} r={150} fill="url(#avSol)" /> : null}
      <path d={`M${x} ${y + h} q${w * 0.25} -60 ${w * 0.5} -20 t${w * 0.5} -30 V${y + h} Z`} fill={dia > 0.5 ? '#6A8A5A' : '#0A1630'} opacity={0.9} />
      {children}
    </g>
    <rect x={x - 14} y={y - 14} width={w + 28} height={h + 28} rx={20} fill="none" stroke={dia > 0.5 ? '#F6E6CC' : '#C9D6EE'} strokeWidth={22} />
    <rect x={x + w / 2 - 7} y={y} width={14} height={h} fill={dia > 0.5 ? '#F6E6CC' : '#C9D6EE'} />
    <rect x={x} y={y + h * 0.45} width={w} height={12} fill={dia > 0.5 ? '#F6E6CC' : '#C9D6EE'} />
  </g>
);

// Cucharita con carita
const Cuchara: React.FC<{t: number; x: number; y: number; s?: number; r?: number; mx?: number; my?: number; boca?: Boca}> = ({t, x, y, s = 1, r = 0, mx = 0, my = 0, boca = 'o'}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <g filter="url(#vDuro)"><rect x={-16} y={40} width={32} height={260} rx={16} fill="url(#avMetal)" /><ellipse rx={78} ry={100} fill="url(#avMetal)" /></g>
    <ellipse cx={-26} cy={-36} rx={18} ry={36} fill="#fff" opacity={0.6} />
    <Cara t={t + 1.6} y={-10} s={0.36} sep={70} mx={mx} my={my} boca={boca} />
  </g>
);

// Barriga/estómago con carita
const Estomago: React.FC<{t: number; x: number; y: number; s?: number; boca?: Boca; infla?: number}> = ({t, x, y, s = 1, boca = 'feliz', infla = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s * (1 + infla * 0.08)})`}>
    <path d="M-60 -170 Q-40 -200 -10 -180 Q20 -140 60 -140 Q190 -140 190 10 Q190 160 40 170 Q-120 180 -150 60 Q-170 -20 -90 -60 Q-70 -90 -60 -170 Z" fill="#F2788C" filter="url(#avGota)" />
    <path d="M-60 -170 Q-40 -200 -10 -180 Q20 -140 60 -140 Q190 -140 190 10 Q190 160 40 170 Q-120 180 -150 60 Q-170 -20 -90 -60 Q-70 -90 -60 -170 Z" fill="url(#avEstom)" opacity={0.8} />
    <path d="M-80 40 Q0 90 120 20" stroke="#C84A64" strokeWidth={8} fill="none" opacity={0.5} />
    <Cara t={t + 0.2} x={30} y={-20} s={0.62} boca={boca} />
  </g>
);

// ═════════════════════════════ FONDOS ═════════════════════════════
// Dentro de la nevera de noche: pared del fondo azul hielo con nervios, paredes laterales, bombilla cálida, escarcha;
// a la derecha, por la puerta entreabierta, la cocina oscura con ventana, luna y reloj
const FondoNevera: React.FC<{t: number; luz?: number; reloj?: number; lunaB?: number; puerta?: boolean}> = ({t, luz = 1, reloj = 22, lunaB = 0, puerta = true}) => (
  <g>
    <rect x={-200} y={-200} width={1480} height={2400} fill="url(#avNev)" />
    <path d="M-200 -200 L120 380 L120 1500 L-200 2100 Z" fill="#0E2A50" opacity={0.55} />
    <path d="M1280 -200 L700 380 L700 1500 L1280 2100 Z" fill="#0E2A50" opacity={0.4} />
    {Array.from({length: 7}, (_, i) => <rect key={i} x={150 + i * 80} y={380} width={10} height={1120} rx={5} fill="#BFE0FF" opacity={0.12} />)}
    <ellipse cx={230} cy={420} rx={520} ry={420} fill="url(#avBomb)" opacity={0.75 * luz} />
    <path d={`M170 470 L-60 1500 L760 1500 L330 470 Z`} fill="url(#avRayo)" opacity={0.6 * luz} />
    <g transform="translate(230 450)"><rect x={-40} y={-50} width={80} height={36} rx={8} fill="#C9D6E6" /><ellipse cy={6} rx={44} ry={50} fill={luz > 0.3 ? '#FFF3C4' : '#7A8AA0'} /><ellipse cx={-14} cy={-6} rx={12} ry={20} fill="#fff" opacity={0.7 * luz} /></g>
    {Array.from({length: 9}, (_, i) => <circle key={`m${i}`} cx={120 + rnd(i, 21) * 560 + Math.sin(t * 0.7 + i) * 18} cy={560 + ((rnd(i, 22) * 900 + t * 26) % 900)} r={3 + rnd(i, 23) * 4} fill="#FFF6D8" opacity={0.35 * luz} />)}
    <rect x={-200} y={1490} width={1480} height={34} rx={6} fill="#DDF2FF" opacity={0.55} />
    <rect x={-200} y={1524} width={1480} height={600} fill="#1A3A62" />
    <rect x={-200} y={640} width={980} height={18} fill="#DDF2FF" opacity={0.3} />
    {[[-40, 1500], [740, 1500], [-40, 420], [700, 400]].map(([fx, fy], i) => <path key={`e${i}`} d={blob(110, 9, 30 + i, 0.5)} transform={`translate(${fx} ${fy}) scale(1.4 0.7)`} fill="#F2FAFF" opacity={0.55} />)}
    {Array.from({length: 16}, (_, i) => <path key={`c${i}`} d="M0 -12 L0 12 M-10 -6 L10 6 M-10 6 L10 -6" transform={`translate(${rnd(i, 41) < 0.5 ? 20 + rnd(i, 42) * 120 : 600 + rnd(i, 42) * 140} ${rnd(i, 43) < 0.5 ? 440 + rnd(i, 44) * 160 : 1380 + rnd(i, 44) * 110})`} stroke="#fff" strokeWidth={3} opacity={0.5} />)}
    {puerta ? (
      <g>
        <rect x={790} y={-200} width={500} height={2400} fill="url(#avParedN)" />
        <Ventana t={t} x={830} y={520} w={230} h={300} luna={{x: 980, y: 620 - lunaB * 20}} />
        <Reloj x={950} y={1010} s={0.8} h={reloj} />
        <rect x={756} y={-200} width={54} height={2400} fill="#E8F0F8" />
        <rect x={800} y={-200} width={14} height={2400} fill="#9AB0C8" />
        <rect x={770} y={900} width={20} height={200} rx={10} fill="#B8C8D8" />
      </g>
    ) : null}
  </g>
);

// Interior del frasco: agua lechosa azul con rayos de luz, burbujas y el cristal curvo a los lados
const DentroFrasco: React.FC<{t: number; tono?: number}> = ({t, tono = 0}) => (
  <g>
    <rect x={-300} y={-300} width={1680} height={2520} fill="url(#avLiq)" />
    {tono > 0 ? <rect x={-300} y={-300} width={1680} height={2520} fill="#F3E2BE" opacity={tono * 0.5} /> : null}
    {[0, 1, 2].map((i) => <path key={i} d={`M${120 + i * 300 + Math.sin(t * 0.4 + i) * 30} 300 L${260 + i * 300} 300 L${420 + i * 260} 1700 L${120 + i * 260} 1700 Z`} fill="#DFF2FF" opacity={0.07} />)}
    {Array.from({length: 8}, (_, i) => <ellipse key={`f${i}`} cx={rnd(i, 51) * 1080} cy={700 + rnd(i, 52) * 900} rx={70} ry={30} fill="#E8D4A8" opacity={0.18} transform={`rotate(${rnd(i, 53) * 60 - 30} ${rnd(i, 51) * 1080} ${700 + rnd(i, 52) * 900})`} />)}
    {Array.from({length: 16}, (_, i) => { const q = (t * (0.18 + rnd(i, 55) * 0.2) + rnd(i, 56)) % 1; return <circle key={`b${i}`} cx={rnd(i, 57) * 1080 + Math.sin(t * 2 + i) * 10} cy={1650 - q * 1200} r={5 + rnd(i, 58) * 12} fill="none" stroke="#E8F6FF" strokeWidth={3} opacity={0.5 * (1 - q)} />; })}
    <path d="M-40 300 Q60 960 -40 1700 L-300 1700 L-300 300 Z" fill="#CFEFFF" opacity={0.14} />
    <path d="M1120 300 Q1020 960 1120 1700 L1380 1700 L1380 300 Z" fill="#CFEFFF" opacity={0.14} />
    <path d="M40 420 Q90 960 40 1500" stroke="#fff" strokeWidth={18} fill="none" opacity={0.18} strokeLinecap="round" />
    <path d="M1040 420 Q990 960 1040 1500" stroke="#fff" strokeWidth={10} fill="none" opacity={0.14} strokeLinecap="round" />
    <rect x={-300} y={1560} width={1680} height={600} fill="#E6CF9C" opacity={0.85} />
    {Array.from({length: 18}, (_, i) => <ellipse key={`o${i}`} cx={rnd(i, 61) * 1100} cy={1590 + rnd(i, 62) * 80} rx={34} ry={13} fill={i % 2 ? '#D3AE68' : '#F2DFB0'} />)}
  </g>
);

// Cocina de noche vista de frente (frio 0 → 1 luz de nevera; calido 0 → 1 luz de lámpara)
const CocinaNoche: React.FC<{t: number; calido?: number; enc?: number; ventana?: boolean}> = ({t, calido = 0, enc = 1330, ventana = true}) => (
  <g>
    <rect x={-300} y={-300} width={1680} height={2520} fill="url(#avParedN)" />
    {calido > 0 ? <rect x={-300} y={-300} width={1680} height={2520} fill="url(#avParedC)" opacity={calido} /> : null}
    {Array.from({length: 60}, (_, i) => { const col = i % 10, fila = Math.floor(i / 10); return <rect key={i} x={-60 + col * 124 + (fila % 2) * 62} y={enc - 560 + fila * 92} width={116} height={84} rx={8} fill={calido > 0.5 ? '#FFE8C8' : '#8FB0E0'} opacity={0.1} />; })}
    {ventana ? <Ventana t={t} x={80} y={520} w={300} h={360} dia={0} luna={{x: 280, y: 620}} /> : null}
    {calido > 0 ? <ellipse cx={540} cy={520} rx={700} ry={520} fill="url(#avBomb)" opacity={calido * 0.8} /> : null}
    <g transform="translate(560 430)"><path d="M-70 0 L70 0 L110 90 L-110 90 Z" fill={calido > 0.5 ? '#F2B65A' : '#2A3E66'} /><ellipse cy={96} rx={60} ry={16} fill={calido > 0.5 ? '#FFF2C0' : '#3A5080'} /></g>
    <rect x={-300} y={enc} width={1680} height={60} fill={calido > 0.5 ? '#8A5A36' : '#2A3A5E'} />
    <rect x={-300} y={enc + 60} width={1680} height={900} fill={calido > 0.5 ? '#5A3A22' : '#16223E'} />
    <rect x={-300} y={enc} width={1680} height={12} fill="#fff" opacity={0.2} />
    {Array.from({length: 5}, (_, i) => <rect key={`p${i}`} x={-40 + i * 240} y={enc + 110} width={210} height={400} rx={16} fill="#000" opacity={0.15} />)}
  </g>
);

// Mañana: pared cálida con ventana y sol, rayo de luz en diagonal y motas
const CocinaManana: React.FC<{t: number; enc?: number; sol?: number; ventanaX?: number}> = ({t, enc = 1340, sol = 0.5, ventanaX = 90}) => (
  <g>
    <rect x={-300} y={-300} width={1680} height={2520} fill="url(#avManana)" />
    {Array.from({length: 50}, (_, i) => { const col = i % 10, fila = Math.floor(i / 10); return <rect key={i} x={-60 + col * 124 + (fila % 2) * 62} y={enc - 470 + fila * 92} width={116} height={84} rx={8} fill="#FFF6E4" opacity={0.18} />; })}
    <Ventana t={t} x={ventanaX} y={500} w={300} h={380} dia={1} sol={{x: ventanaX + 150, y: lerp(900, 640, sol)}} />
    <path d={`M${ventanaX + 40} 520 L${ventanaX + 300} 520 L1180 1500 L${ventanaX + 380} 1500 Z`} fill="url(#avRayo)" opacity={0.7} />
    {Array.from({length: 12}, (_, i) => <circle key={`m${i}`} cx={ventanaX + 100 + rnd(i, 71) * 600 + Math.sin(t * 0.8 + i) * 20} cy={600 + ((rnd(i, 72) * 800 - t * 30) % 800 + 800) % 800} r={3 + rnd(i, 73) * 4} fill="#FFF6D0" opacity={0.5} />)}
    <rect x={-300} y={enc} width={1680} height={70} fill="url(#avMadera)" />
    <rect x={-300} y={enc} width={1680} height={70} fill="#fff" filter="url(#madera)" opacity={0.4} />
    <rect x={-300} y={enc + 70} width={1680} height={900} fill="#8A5A36" />
    <rect x={-300} y={enc} width={1680} height={10} fill="#FFF0D0" opacity={0.6} />
  </g>
);

// ═════════════════════════════ ESCENAS ═════════════════════════════
// Estante de arriba de la nevera (fondo): botella de leche, huevos y mantequilla
const EstanteArriba: React.FC = () => (
  <g opacity={0.9}>
    <rect x={60} y={470} width={92} height={172} rx={26} fill="#EEF5FC" /><rect x={80} y={448} width={52} height={30} rx={8} fill="#4C7ACC" /><rect x={60} y={540} width={92} height={50} fill="#6A9AE0" opacity={0.6} />
    {[0, 1, 2].map((i) => <ellipse key={i} cx={300 + i * 70} cy={596} rx={32} ry={42} fill="#F6E6CC" />)}
    <rect x={540} y={584} width={170} height={58} rx={10} fill="#FFE38A" /><rect x={540} y={584} width={170} height={20} rx={8} fill="#FFF3C0" />
  </g>
);

// e0 · «¿Y si tu desayuno se cocina solo mientras duermes?»
const EscGancho: React.FC<E> = ({t, d, c}) => {
  const tSolo = c('solo'), tDue = c('duermes');
  const z = lerp(1.0, 1.16, ease(prog(t, 0, d)));
  const bote = golpe(t, tSolo, 0.35);
  const lunaB = golpe(t, tDue, 0.9);
  const cierra = easeIn(prog(t, d - 0.3, d));
  return (
    <g>
      <LuzDefs /><AvDefs />
      <Cam z={z} fx={lerp(470, 440, ease(prog(t, 0, d)))} fy={lerp(1000, 1030, ease(prog(t, 0, d)))}>
        <FondoNevera t={t} reloj={22 + t * 1.2} lunaB={lunaB} />
        <EstanteArriba />
        <Frasco t={t} id="g0" x={420} y={1060 - bote * 46} s={1.55} r={bote * 3} av={1} yo={1} le={1} fr={1} tapa={1} frBoca={t < tSolo ? 'o' : 'feliz'}>
          <Copo t={t} x={-6} y={118} s={0.74} gorro={1} boca={t < tSolo ? 'o' : 'feliz'} my={-0.7} mx={0.3} r={Math.sin(t * 2.2) * 5} h={0.05} />
          <Gotita t={t} x={-128} y={40} s={0.3} tipo="yog" mx={0.6} />
          <Gotita t={t} x={128} y={-6} s={0.26} tipo="lec" r={10} mx={-0.6} />
        </Frasco>
        <Zetas t={t} t0={tSolo - 0.05} x={600} y={820} s={1.2} />
        <g filter="url(#b8)"><ellipse cx={20} cy={1640} rx={120} ry={150} fill="#F6E6CC" /><ellipse cx={760} cy={1660} rx={150} ry={120} fill="#F6E6CC" /></g>
      </Cam>
      {cierra > 0 ? <g><rect x={lerp(1100, -20, cierra)} y={-100} width={1300} height={2200} fill="#DCE8F4" /><rect x={-100} y={-100} width={1300} height={2200} fill="#050B1C" opacity={cierra * 0.7} /></g> : null}
      <Vin />
    </g>
  );
};

// Hornalla vista desde arriba
const Hornalla: React.FC<{t: number; x: number; y: number; fuego: number; boca: Boca}> = ({t, x, y, fuego, boca}) => (
  <g transform={`translate(${x} ${y})`}>
    <circle r={250} fill="#1A1E26" />
    <g filter="url(#vDuro)"><circle r={235} fill="#2C323C" />{[0, 45, 90, 135].map((a) => <rect key={a} x={-240} y={-14} width={480} height={28} rx={12} fill="#4A525E" transform={`rotate(${a})`} />)}</g>
    {fuego > 0 ? Array.from({length: 14}, (_, i) => { const a = (i / 14) * Math.PI * 2; return <path key={i} d="M0 -34 C12 -14 18 0 0 14 C-18 0 -12 -14 0 -34 Z" fill="#5AB8FF" opacity={0.9} transform={`translate(${Math.cos(a) * 118} ${Math.sin(a) * 118}) rotate(${(a * 180) / Math.PI + 90}) scale(${fuego * (1 + Math.sin(t * 20 + i) * 0.1)})`} />; }) : null}
    <g filter="url(#vDuro)"><circle r={100} fill="#5A616C" /></g>
    <Cara t={t} y={-14} s={0.42} boca={boca} my={-0.4} />
  </g>
);

// e1 · «Sin fuego. Y al final, el truco para no aburrirte.»
const EscSinFuego: React.FC<E> = ({t, d, c}) => {
  const tFu = c('fuego'), tY = c('Y'), tTru = c('truco');
  if (t < tY) {
    const sello = prog(t, tFu - 0.08, tFu + 0.1);
    const apaga = 1 - ease(prog(t, tFu + 0.05, tFu + 0.45));
    return (
      <g>
        <LuzDefs /><AvDefs />
        <Cam z={lerp(1.1, 1.0, easeOut(prog(t, 0, tY)))} fx={540} fy={1000}>
          <rect x={-300} y={-300} width={1680} height={2520} fill="url(#avMaderaN)" />
          {Array.from({length: 40}, (_, i) => <circle key={i} cx={rnd(i, 81) * 1200 - 60} cy={300 + rnd(i, 82) * 1500} r={2 + rnd(i, 83) * 5} fill="#AFC4EA" opacity={0.25} />)}
          <path d="M-100 300 L500 300 L1200 1700 L300 1700 Z" fill="#CFE0FF" opacity={0.06} />
          <ellipse cx={200} cy={1360} rx={120} ry={70} fill="url(#avHaloL)" /><path d="M214 1312 A60 40 0 1 0 214 1408 A48 32 0 1 1 214 1312 Z" fill="#FFF2C0" opacity={0.6} />
          <Hornalla t={t} x={520} y={1050} fuego={apaga} boca={t < tFu ? 'o' : 'triste'} />
          <g transform="translate(850 640)"><g filter="url(#vDuro)"><rect x={90} y={-22} width={260} height={44} rx={20} fill="#2A2A30" /><circle r={140} fill="url(#avMetal)" /></g><circle r={112} fill="#56646E" /><ellipse cx={-30} cy={-40} rx={50} ry={24} fill="#fff" opacity={0.25} /></g>
          <Tache x={850} y={640} s={0.95} k={prog(t, tFu + 0.25, tFu + 0.5)} />
          <g transform="translate(190 650)"><g filter="url(#vDuro)"><circle r={92} fill="#F2EEE6" /><rect x={80} y={-20} width={70} height={40} rx={20} fill="#F2EEE6" /></g><circle r={70} fill="#4A2E1C" opacity={0.25} /><circle r={64} fill="#E8E0D2" /></g>
          <Cuchara t={t} x={870} y={1350} s={0.8} r={-28} mx={-0.8} my={-0.5} boca={t < tFu ? 'feliz' : 'o'} />
          <Copo t={t} x={170} y={1420} s={0.62} r={14} gorro={1} mx={0.8} my={-0.6} boca={t < tFu ? 'feliz' : 'o'} />
          {sello > 0 ? (
            <g transform={`translate(520 1050) rotate(-10) scale(${lerp(2.4, 1, easeIn(sello))})`} opacity={sello}>
              <rect x={-300} y={-82} width={600} height={164} rx={26} fill="#FFF4EC" opacity={0.85} stroke="#D8202C" strokeWidth={14} />
              <text y={38} textAnchor="middle" fontFamily="sans-serif" fontWeight={900} fontSize={112} fill="#D8202C" letterSpacing={4}>SIN FUEGO</text>
            </g>
          ) : null}
          {golpe(t, tFu + 0.1, 0.4) > 0 ? <g opacity={golpe(t, tFu + 0.1, 0.4)}><Vaho t={t} x={520} y={1000} w={300} n={5} alto={300} o={0.8} /></g> : null}
        </Cam>
        <Vin />
      </g>
    );
  }
  const peek = Math.max(0, Math.sin(clamp((t - tTru + 0.1) / 0.7) * Math.PI));
  const zf = easeIn(prog(t, d - 0.55, d));
  return (
    <g>
      <LuzDefs /><AvDefs />
      <Cam z={lerp(1.05, 1.0, easeOut(prog(t, tY, tY + 0.4))) + zf * 0.9} fx={540} fy={lerp(1000, 960, zf)}>
        <CocinaNoche t={t} calido={0.15} />
        <Fruta t={t} tipo="manzana" x={880} y={1250} s={0.62} mx={-0.8} my={-0.6} boca={peek > 0.3 ? 'o' : 'feliz'} />
        <g transform="translate(880 1270)"><Sombra x={0} y={60} rx={150} /></g>
        <g transform={`translate(540 ${1020 - 300 * 1.25 - peek * 150})`}>
          {peek > 0 ? <g transform={`scale(${peek * 1.2}) rotate(${t * 60})`}><circle r={120} fill="url(#avHaloL)" /><path d="M0 -70 L18 -22 L68 -22 L28 8 L42 58 L0 28 L-42 58 L-28 8 L-68 -22 L-18 -22 Z" fill="url(#avOro)" /></g> : null}
        </g>
        <Frasco t={t} id="g1" x={540} y={1020} s={1.25} av={1} yo={1} le={1} tapa={1 - peek * 0.14} caras={false}>
          <rect x={-200} y={-240} width={400} height={480} fill="#2A3A6A" opacity={0.6} />
        </Frasco>
        <g transform="translate(540 1020) scale(1.25)">
          <path d="M-182 -190 Q0 -150 182 -190 L190 40 Q0 80 -190 40 Z" fill="#F2B8C6" filter="url(#avTela)" />
          {Array.from({length: 12}, (_, i) => <rect key={i} x={-170 + (i % 6) * 60 + (Math.floor(i / 6) % 2) * 30} y={-160 + Math.floor(i / 6) * 90} width={30} height={90} fill="#E0607A" opacity={0.45} />)}
          <path d="M-190 -60 Q0 -30 190 -60" stroke="#C8323A" strokeWidth={22} fill="none" />
          <path d="M0 -50 C-60 -120 -130 -70 -90 -30 C-60 -10 -20 -40 0 -50 C20 -40 60 -10 90 -30 C130 -70 60 -120 0 -50 Z" fill="#E03A48" />
          <circle cy={-48} r={18} fill="#B02030" />
          <text x={0} y={30} textAnchor="middle" fontFamily="sans-serif" fontWeight={900} fontSize={140} fill="url(#avOro)" stroke="#6A4810" strokeWidth={5}>?</text>
        </g>
        <Copo t={t} x={250} y={1250} s={0.62} r={-12} gorro={1} mx={0.7} my={-1} boca={peek > 0.3 ? 'o' : 'feliz'} />
        <Cuchara t={t} x={160} y={880} s={0.7} r={18} mx={0.8} my={-0.6} boca="o" />
        <Gotita t={t} x={790} y={890} s={0.5} tipo="yog" mx={-0.8} my={-0.8} boca={peek > 0.3 ? 'o' : 'feliz'} />
      </Cam>
      <Vin />
    </g>
  );
};

// Cuchara de madera con un montón de copos (vista de lado)
const CucharaMadera: React.FC<{x: number; y: number; s?: number; r?: number; lleno?: number}> = ({x, y, s = 1, r = 0, lleno = 1}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <g filter="url(#vDuro)"><rect x={60} y={-18} width={360} height={36} rx={18} fill="url(#avMadera)" /><ellipse rx={130} ry={56} fill="url(#avMadera)" /></g>
    {lleno > 0 ? Array.from({length: 16}, (_, i) => <ellipse key={i} cx={-100 + rnd(i, 91) * 200} cy={-20 - rnd(i, 92) * 60 * lleno} rx={26} ry={10} fill={i % 2 ? '#E4C892' : '#F4E2B6'} transform={`rotate(${rnd(i, 93) * 50 - 25} ${-100 + rnd(i, 92) * 200} ${-20 - rnd(i, 92) * 60 * lleno})`} />) : null}
  </g>
);

// Bote de yogur y jarrita de leche
const BoteYogur: React.FC<{t: number; x: number; y: number; s?: number; boca?: Boca; mx?: number}> = ({t, x, y, s = 1, boca = 'feliz', mx = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <Sombra x={0} y={130} rx={130} />
    <g filter="url(#avGota)"><path d="M-110 -120 L110 -120 L92 130 L-92 130 Z" fill="#F8F6F0" /><rect x={-122} y={-140} width={244} height={36} rx={12} fill="#DDE6F2" /></g>
    <rect x={-100} y={-40} width={200} height={90} fill="#5A8AD8" opacity={0.85} />
    <text y={22} textAnchor="middle" fontFamily="sans-serif" fontWeight={900} fontSize={44} fill="#fff">yogur</text>
    <Cara t={t + 0.5} y={-84} s={0.32} mx={mx} boca={boca} sep={80} />
  </g>
);
const Jarra: React.FC<{x: number; y: number; s?: number; r?: number}> = ({x, y, s = 1, r = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <g filter="url(#avGota)"><path d="M-80 -110 L60 -110 L100 -140 L90 -96 L90 110 Q90 130 70 130 L-70 130 Q-90 130 -90 110 L-90 -96 Z" fill="#F6F8FC" /><path d="M-90 -40 C-170 -40 -170 70 -90 70" stroke="#E6ECF4" strokeWidth={22} fill="none" /></g>
    <rect x={-90} y={0} width={180} height={22} fill="#4C7ACC" opacity={0.8} />
  </g>
);

// e2 · «Un frasco: avena, yogur natural y un chorrito de leche.»
const EscFrasco: React.FC<E> = ({t, d, c}) => {
  const tAv = c('avena'), tYo = c('yogur'), tCh = c('chorrito'), tLe = c('leche');
  if (t < tYo) {
    const av = easeOut(prog(t, tAv + 0.1, tAv + 0.42));
    return (
      <g>
        <LuzDefs /><AvDefs />
        <Cam z={lerp(1.0, 1.08, ease(prog(t, 0, tYo)))} fx={540} fy={1020}>
          <CocinaNoche t={t} calido={0.35} enc={1250} />
          <Jarra x={880} y={1120} s={0.95} />
          <Frasco t={t} id="g2a" x={560} y={990} s={1.05} av={av} brillo={golpe(t, tAv + 0.42, 0.5) * 0.6} />
          <CucharaMadera x={150} y={1330} s={1.1} r={-8} lleno={1 - av * 0.85} />
          {Array.from({length: 14}, (_, i) => {
            const q = prog(t, tAv - 0.1 + i * 0.03, tAv + 0.32 + i * 0.03);
            if (q <= 0 || q >= 1) return null;
            const px = lerp(150 + (rnd(i, 3) - 0.5) * 120, 560 + (rnd(i, 4) - 0.5) * 160, q), py = lerp(1290, 900, q) - Math.sin(q * Math.PI) * 420;
            return <ellipse key={i} cx={px} cy={py} rx={30} ry={12} fill={i % 2 ? '#E4C892' : '#F4E2B6'} transform={`rotate(${q * 400 + i * 30} ${px} ${py})`} />;
          })}
          {[0, 1].map((i) => { const q = prog(t, tAv - 0.15 + i * 0.12, tAv + 0.35 + i * 0.12); const px = lerp(110 + i * 110, 520 + i * 80, q), py = lerp(1240, 1080, q) - Math.sin(q * Math.PI) * 480; return <Copo key={i} t={t} x={px} y={py} s={0.4} r={q * 360} gorro={i === 0 ? 1 : 0} sem={4 + i} boca={q > 0 ? 'risa' : 'feliz'} my={-0.5} />; })}
          <BoteYogur t={t} x={880} y={1430} s={0.85} mx={-0.8} boca={t > tAv ? 'o' : 'feliz'} />
          <Fruta t={t} tipo="platano" x={380} y={1440} s={0.5} mx={0.6} my={-0.8} boca={t > tAv ? 'risa' : 'feliz'} />
        </Cam>
        <Vin />
      </g>
    );
  }
  const yo = easeOut(prog(t, tYo, tYo + 0.3)), le = easeOut(prog(t, tCh + 0.15, tLe + 0.35));
  const caeY = lerp(-420, 14 - 100 * yo - 40, easeIn(prog(t, tYo - 0.05, tYo + 0.2)));
  const chorro = prog(t, tCh - 0.12, tCh + 0.05) * (1 - prog(t, tLe + 0.3, tLe + 0.45));
  const yL = 114 - 100 * yo - 54 * le;
  return (
    <g>
      <LuzDefs /><AvDefs />
      <Cam z={lerp(1.0, 1.06, ease(prog(t, tYo, d)))} fx={540} fy={1040}>
        <CocinaNoche t={t} calido={0.35} enc={1500} ventana={false} />
        <Ventana t={t} x={40} y={560} w={260} h={380} luna={{x: 220, y: 660}} />
        <g transform={`translate(860 560) rotate(${lerp(0, -48, ease(prog(t, tCh - 0.4, tCh)))})`}><Jarra x={0} y={0} s={0.85} /></g>
        {chorro > 0 ? <path d={`M790 520 Q640 520 560 ${lerp(700, 980 + yL * 1.7, chorro)}`} stroke="#EAF3FB" strokeWidth={22 * chorro} fill="none" strokeLinecap="round" opacity={0.95} /> : null}
        <Frasco t={t} id="g2b" x={540} y={1160} s={1.7} av={1} yo={yo} le={le} brillo={prog(t, d - 0.35, d) * 0.8}>
          <Copo t={t} x={-50} y={176} s={0.42} gorro={1} boca={golpe(t, tYo + 0.15, 0.6) > 0 ? 'o' : 'feliz'} my={-1} sem={6} />
          <Copo t={t} x={100} y={190} s={0.3} sem={8} boca="feliz" my={-1} />
          <Gotita t={t} x={-20} y={caeY} s={0.5} tipo="yog" r={Math.sin(t * 9) * 12} sq={golpe(t, tYo + 0.18, 0.3)} boca={t > tYo + 0.2 ? 'risa' : 'o'} />
          {le > 0 ? <Gotita t={t} x={110} y={yL - 36 + (1 - easeOut(prog(t, tLe, tLe + 0.2))) * -300} s={0.38} tipo="lec" sq={golpe(t, tLe + 0.2, 0.3)} mx={-0.7} boca="feliz" r={-8} /> : null}
        </Frasco>
        {golpe(t, tYo + 0.18, 0.4) > 0 ? Array.from({length: 6}, (_, i) => { const k = 1 - golpe(t, tYo + 0.18, 0.4); return <circle key={i} cx={540 - 34 + Math.cos(i) * k * 160} cy={1160 + (14 - 100 * yo) * 1.7 - 60 - Math.sin(i * 1.3 + 1) * k * 120} r={12} fill="#FBF9F3" />; }) : null}
        <BoteYogur t={t} x={150} y={1380} s={0.8} mx={0.8} boca="risa" />
        <CucharaMadera x={880} y={1470} s={0.8} r={10} lleno={0.2} />
      </Cam>
      <Vin />
    </g>
  );
};

// Nevera abierta vista desde la cocina
const NeveraAbierta: React.FC<{t: number; x: number; y: number; s?: number; llena?: boolean; frio?: number}> = ({t, x, y, s = 1, llena = false, frio = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={300} rx={420} ry={600} fill="url(#avFrio)" opacity={0.8 * frio} />
    <g filter="url(#vDuro)"><rect x={-220} y={-500} width={440} height={1100} rx={30} fill="#E4ECF4" /></g>
    <rect x={-190} y={-470} width={380} height={1040} rx={16} fill="#CFE6F6" />
    <rect x={-190} y={-470} width={380} height={1040} rx={16} fill="url(#avFrio)" opacity={0.6 * frio} />
    {[-160, 80, 320].map((yy) => <rect key={yy} x={-190} y={yy} width={380} height={14} fill="#fff" opacity={0.8} />)}
    <ellipse cx={-120} cy={-450} rx={40} ry={20} fill="#FFFDF0" opacity={frio} />
    {llena ? (
      <g>
        <Fruta t={t} tipo="manzana" x={-110} y={-220} s={0.45} cara={false} /><Fruta t={t} tipo="mango" x={0} y={-215} s={0.4} cara={false} />
        <rect x={60} y={-330} width={90} height={170} rx={24} fill="#EEF5FC" />
        <path d="M-160 80 Q-120 -10 -40 40 Q0 0 40 40 L40 80 Z" fill="#4CA040" /><ellipse cx={110} cy={45} rx={70} ry={35} fill="#E8603A" />
        <rect x={-150} y={250} width={110} height={70} rx={10} fill="#F2D23A" /><ellipse cx={60} cy={280} rx={80} ry={40} fill="#D86A5A" />
      </g>
    ) : (
      <g>
        <path d="M-120 80 A50 50 0 0 1 -20 80 Z" fill="#F2DC3A" /><rect x={40} y={210} width={70} height={110} rx={12} fill="#F8F6F0" opacity={0.9} />
      </g>
    )}
  </g>
);

// e3 · «Fruta encima, tapa, y a la nevera toda la noche.»
const EscNevera: React.FC<E> = ({t, d, c}) => {
  const tFr = c('Fruta'), tTa = c('tapa'), tNe = c('nevera'), tNo = c('noche');
  if (t < tNe) {
    const fr = prog(t, tFr - 0.05, tFr + 0.4), tapa = easeOut(prog(t, tTa - 0.22, tTa + 0.05));
    const gira = golpe(t, tTa + 0.05, 0.3);
    return (
      <g>
        <LuzDefs /><AvDefs />
        <Cam z={lerp(1.0, 1.07, ease(prog(t, 0, tNe)))} fx={540} fy={1020}>
          <CocinaNoche t={t} calido={0.7} />
          <Reloj x={600} y={690} s={0.7} h={22} />
          <NeveraAbierta t={t} x={920} y={1000} s={0.8} />
          <Frasco t={t} id="g3a" x={400} y={1060} s={1.25} r={gira * 4} av={1} yo={1} le={1} fr={fr} tapa={tapa} frBoca={fr < 0.8 ? 'risa' : 'feliz'}>
            <Copo t={t} x={0} y={150} s={0.4} gorro={1} my={-1} boca={t > tTa ? 'o' : 'feliz'} />
          </Frasco>
          {gira > 0 ? <g transform="translate(400 690)">{Array.from({length: 6}, (_, i) => { const a = (i / 6) * Math.PI * 2 + 0.3, r0 = 220 + (1 - gira) * 90; return <line key={i} x1={Math.cos(a) * r0} y1={Math.sin(a) * r0 * 0.5} x2={Math.cos(a) * (r0 + 50)} y2={Math.sin(a) * (r0 + 50) * 0.5} stroke="#FFE07A" strokeWidth={10} strokeLinecap="round" opacity={gira} />; })}</g> : null}
          <Fruta t={t} tipo="fresa" x={130} y={1450} s={0.55} r={Math.sin(t * 5) * 8} mx={0.6} my={-0.8} boca="risa" />
          <Fruta t={t} tipo="platano" x={640} y={1460} s={0.5} mx={-0.6} my={-0.8} boca="feliz" />
        </Cam>
        <Vin />
      </g>
    );
  }
  const entra = easeOut(prog(t, tNe - 0.02, tNe + 0.32));
  const luz = 1 - ease(prog(t, tNo - 0.05, tNo + 0.25));
  const puerta = easeIn(prog(t, tNo - 0.2, tNo + 0.15));
  return (
    <g>
      <LuzDefs /><AvDefs />
      <Cam z={lerp(1.04, 1.0, ease(prog(t, tNe, d)))} fx={520} fy={1040}>
        <FondoNevera t={t} luz={luz} reloj={22} />
        <EstanteArriba />
        <Fruta t={t} tipo="manzana" x={150} y={1420} s={0.62} mx={0.8} boca={luz > 0.5 ? 'feliz' : 'o'} />
        <Frasco t={t} id="g3b" x={lerp(1300, 470, entra)} y={1236} s={1.02} r={(1 - entra) * -8} av={1} yo={1} le={1} fr={1} tapa={1} brillo={(1 - luz) * 0.35}>
          <Copo t={t} x={0} y={150} s={0.44} gorro={1} my={-0.6} boca={luz > 0.5 ? 'risa' : 'feliz'} />
        </Frasco>
        <BoteYogur t={t} x={680} y={1360} s={0.62} mx={-0.8} boca={luz > 0.5 ? 'feliz' : 'o'} />
      </Cam>
      {puerta > 0 ? <rect x={lerp(1100, 760, puerta)} y={-100} width={600} height={2200} fill="#C8D6E6" /> : null}
      <rect x={-100} y={-100} width={1300} height={2200} fill="#030818" opacity={(1 - luz) * 0.62} />
      <Vin />
    </g>
  );
};

// e4 · «¿Cómo se ablanda la avena sin fuego?»
const EscPregunta: React.FC<E> = ({t, d, c}) => {
  const tAb = c('ablanda'), tSin = c('sin');
  const crack = golpe(t, tAb, 0.3);
  const llama = back(prog(t, tSin - 0.12, tSin + 0.1)) * (1 - easeIn(prog(t, tSin + 0.45, tSin + 0.65)));
  return (
    <g>
      <LuzDefs /><AvDefs />
      <Cam z={lerp(1.0, 1.12, ease(prog(t, 0, d)))} fx={540} fy={lerp(1000, 1060, ease(prog(t, 0, d)))}>
        <DentroFrasco t={t} />
        {[[150, 1300, -20, 3], [890, 1300, 16, 5], [330, 1500, 8, 7], [760, 1500, -10, 9]].map(([x, y, r, sm], i) => <Copo key={i} t={t} x={x} y={y} s={0.5} r={r} sem={sm} boca="triste" mx={i % 2 ? -0.6 : 0.6} my={-0.6} />)}
        <Gotita t={t} x={180} y={790} s={0.62} tipo="yog" mx={0.8} my={0.5} r={Math.sin(t * 2) * 6} boca="o" />
        <Gotita t={t} x={900} y={820} s={0.55} tipo="lec" mx={-0.8} my={0.5} r={Math.sin(t * 2 + 1) * 6} boca="feliz" />
        <Copo t={t} x={540 + Math.sin(t * 60) * 10 * crack} y={1060} s={1.45} h={0} gorro={1} boca="o" mx={0} my={-0.5} brazos={t > tAb ? 0.15 : -1} grietas={prog(t, tAb, tAb + 0.08)} r={Math.sin(t * 2) * 3} />
        <path d={GOTA} transform={`translate(${790} ${940 + ((t * 120) % 80)}) scale(0.16)`} fill="#9FE0FF" opacity={0.9} />
        <g transform={`translate(540 700) scale(${back(prog(t, 0, 0.25)) * (1 + golpe(t, tAb, 0.3) * 0.1)})`}><text y={80} textAnchor="middle" fontFamily="sans-serif" fontWeight={900} fontSize={230} fill="#FFF6D8" stroke="#16305C" strokeWidth={10} paintOrder="stroke">?</text></g>
        <Reloj x={900} y={560} s={0.5} h={23} />
        <Llama x={540} y={1470} s={1.1} k={llama} t={t} />
        <Tache x={540} y={1430} s={0.9} k={prog(t, tSin + 0.2, tSin + 0.4) * (1 - prog(t, tSin + 0.55, tSin + 0.7))} />
      </Cam>
      <rect x={-100} y={-100} width={1300} height={2200} fill="#FFF6E0" opacity={prog(t, d - 0.18, d) * 0.85} />
      <Vin />
    </g>
  );
};

// Grano de avena entero (alargado, con surco) y rueda dentada de fondo
const Grano: React.FC<{t: number; x: number; y: number; s?: number; r?: number; rubor?: number; boca?: Boca; cara?: boolean}> = ({t, x, y, s = 1, r = 0, rubor = 0, boca = 'feliz', cara = true}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <ellipse rx={92} ry={48} fill="url(#avGrano)" />
    <path d="M-80 4 Q0 18 80 4" stroke="#8A5E26" strokeWidth={5} fill="none" opacity={0.6} />
    <ellipse cx={-30} cy={-24} rx={34} ry={10} fill="#fff" opacity={0.35} />
    {rubor > 0 ? [-1, 1].map((l) => <ellipse key={l} cx={l * 52} cy={12} rx={18} ry={10} fill="#FF7A8A" opacity={rubor * 0.8} />) : null}
    {cara ? <Cara t={t + x * 0.01} y={-10} s={0.3} sep={74} boca={boca} mx={0.5} /> : null}
  </g>
);
const Rueda: React.FC<{x: number; y: number; r: number; a: number; c?: string; o?: number}> = ({x, y, r, a, c = '#3A2614', o = 0.4}) => (
  <g transform={`translate(${x} ${y}) rotate(${a})`} opacity={o}>
    {Array.from({length: 12}, (_, i) => <rect key={i} x={-r * 0.12} y={-r - 24} width={r * 0.24} height={48} rx={6} fill={c} transform={`rotate(${i * 30})`} />)}
    <circle r={r} fill={c} /><circle r={r * 0.35} fill="#C8A270" opacity={0.5} />
  </g>
);
const Esponja: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <g filter="url(#vMiga)"><rect x={-150} y={-100} width={300} height={200} rx={34} fill="url(#avEsponja)" /></g>
    {Array.from({length: 14}, (_, i) => <ellipse key={i} cx={-120 + rnd(i, 101) * 240} cy={-70 + rnd(i, 102) * 140} rx={8 + rnd(i, 103) * 12} ry={6 + rnd(i, 104) * 8} fill="#B08410" opacity={0.7} />)}
  </g>
);

// e5 · «Los copos van al vapor y aplastados: son esponjas secas.»
const EscFabrica: React.FC<E> = ({t, d, c}) => {
  const tVa = c('vapor'), tAp = c('aplastados'), tSon = c('son'), tEs = c('esponjas'), tSe = c('secas');
  if (t < tSon) {
    const vap = ease(prog(t, tVa - 0.1, tVa + 0.3));
    const baja = easeIn(prog(t, tAp - 0.12, tAp)), choque = golpe(t, tAp, 0.35);
    const yTop = lerp(960, 1076, baja) - choque * 10;
    return (
      <g>
        <LuzDefs /><AvDefs />
        <Cam z={lerp(1.08, 1.0, easeOut(prog(t, 0, 0.6))) + choque * 0.03} fx={lerp(520, 580, ease(prog(t, 0, tSon)))} fy={1060}>
          <rect x={-300} y={-300} width={1680} height={2520} fill="url(#avSepia)" />
          <Rueda x={880} y={640} r={150} a={t * 40} /><Rueda x={1040} y={820} r={90} a={-t * 66} /><Rueda x={160} y={600} r={110} a={-t * 50} />
          <rect x={-300} y={500} width={1680} height={40} fill="#4A3018" opacity={0.6} /><rect x={-300} y={760} width={1680} height={26} fill="#4A3018" opacity={0.4} />
          <path d="M-100 440 L360 440 L900 1500 L160 1500 Z" fill="#FFE6B0" opacity={0.08} />
          <g transform="translate(130 1000)"><g filter="url(#vDuro)"><rect x={-120} y={-200} width={240} height={360} rx={90} fill="#B89060" /></g><circle cx={0} cy={-60} r={46} fill="#F4E6C8" /><line x1={0} y1={-60} x2={24} y2={-84} stroke={TIN} strokeWidth={6} /><rect x={90} y={40} width={150} height={40} rx={14} fill="#8A6436" /></g>
          <rect x={-300} y={1270} width={1680} height={60} rx={20} fill="#3A2614" />
          <path d="M-300 1276 L1380 1276" stroke="#C8A270" strokeWidth={8} strokeDasharray="40 30" strokeDashoffset={-t * 220} />
          {Array.from({length: 9}, (_, i) => <circle key={i} cx={-60 + i * 150} cy={1300} r={20} fill="#6A4A2A" />)}
          {Array.from({length: 7}, (_, i) => {
            const px = ((rnd(i, 111) * 160 + i * 190 + t * 220) % 1330) - 120;
            if (Math.abs(px - 560) < 110) return null;
            return px < 560 ? <Grano key={i} t={t} x={px} y={1218} s={0.75} r={-6} rubor={px < 470 ? vap : 0} boca={px > 380 ? 'o' : 'feliz'} />
              : <g key={i} transform={`translate(${px} 1250)`}><ellipse rx={88} ry={16} fill="url(#avCopoSep)" /><path d="M-60 -2 L60 -2" stroke="#8A6A3A" strokeWidth={3} /></g>;
          })}
          {vap > 0 ? <g opacity={vap}><Vaho t={t} x={300} y={1150} w={340} n={7} alto={380} o={0.9} />{[0, 1, 2, 3].map((i) => <circle key={i} cx={180 + i * 90} cy={1120 - (i % 2) * 40} r={70 + i * 6} fill="#FFF6E8" opacity={0.35} />)}</g> : null}
          <g filter="url(#vDuro)"><circle cx={560} cy={1420} r={118} fill="url(#avMetal)" /><circle cx={560} cy={yTop} r={118} fill="url(#avMetal)" /></g>
          {[0, 1].map((k) => <line key={k} x1={560} y1={k ? 1420 : yTop} x2={560 + Math.cos(t * 8 + k * 3) * 100} y2={(k ? 1420 : yTop) + Math.sin(t * 8 + k * 3) * 100} stroke="#56646E" strokeWidth={8} />)}
          <rect x={540} y={500} width={40} height={yTop - 600} fill="#5A646E" />
          {choque > 0 ? <g transform={`translate(560 1190)`}>{Array.from({length: 8}, (_, i) => { const a = (i / 8) * Math.PI * 2, r0 = 140 + (1 - choque) * 100; return <line key={i} x1={Math.cos(a) * r0} y1={Math.sin(a) * r0 * 0.6} x2={Math.cos(a) * (r0 + 60)} y2={Math.sin(a) * (r0 + 60) * 0.6} stroke="#FFE6B0" strokeWidth={12} strokeLinecap="round" opacity={choque} />; })}</g> : null}
          <Copo t={t} x={860} y={1140} s={0.6} sepia sem={5} r={Math.sin(t * 9) * 6 * prog(t, tAp, tAp + 0.2)} boca="o" my={-0.3} mx={-0.5} />
          <Grano t={t} x={110} y={1470} s={1.2} r={-10} boca={t > tAp ? 'o' : 'feliz'} />
          <Rot x={300} y={830} ax={300} ay={1090} k={prog(t, tVa - 0.05, tVa + 0.25)}>vapor</Rot>
          <Rot x={800} y={880} ax={720} ay={1220} k={prog(t, tAp, tAp + 0.25)}>aplastado</Rot>
        </Cam>
        <rect x={-100} y={-100} width={1300} height={2200} fill="#C89A5A" opacity={0.12} />
        <Vin />
      </g>
    );
  }
  const esp = back(prog(t, tEs - 0.05, tEs + 0.2)), seca = golpe(t, tSe, 0.4);
  return (
    <g>
      <LuzDefs /><AvDefs />
      <Cam z={lerp(1.0, 1.08, ease(prog(t, tSon, d)))} fx={560} fy={1060}>
        <rect x={-300} y={-300} width={1680} height={2520} fill="url(#avSepia)" />
        <Rueda x={900} y={620} r={170} a={t * 30} o={0.3} /><Rueda x={140} y={1500} r={130} a={-t * 40} o={0.3} />
        <ellipse cx={460} cy={1000} rx={560} ry={480} fill="url(#avBomb)" opacity={0.5} />
        <Copo t={t} x={430 + Math.sin(t * 50) * 8 * seca} y={990} s={1.55} sepia sem={5} poros={1} grietas={prog(t, tSe, tSe + 0.1) * 0.8} boca={t > tSe ? 'triste' : 'o'} mx={0.7} my={0.3} r={-4} />
        {seca > 0 ? <g opacity={seca}>{Array.from({length: 10}, (_, i) => <circle key={i} cx={430 + Math.cos(i * 0.8) * (220 + (1 - seca) * 180)} cy={990 + Math.sin(i * 0.8) * (130 + (1 - seca) * 120)} r={10 + (i % 3) * 6} fill="#E8D2A6" />)}</g> : null}
        {esp > 0 ? <g transform={`translate(810 1330) scale(${esp})`}><Esponja x={0} y={0} s={0.9} /></g> : null}
        <text x={720} y={1180} textAnchor="middle" fontFamily="sans-serif" fontWeight={900} fontSize={130} fill="#FFF2D6" opacity={esp > 0 ? 1 : 0} stroke="#3A2614" strokeWidth={8} paintOrder="stroke">=</text>
        <Rot x={760} y={1530} ax={800} ay={1430} k={prog(t, tEs, tEs + 0.25)}>esponja seca</Rot>
        <Grano t={t} x={150} y={1420} s={0.9} r={14} boca="o" />
      </Cam>
      <rect x={-100} y={-100} width={1300} height={2200} fill="#C89A5A" opacity={0.12} />
      <rect x={-100} y={-100} width={1300} height={2200} fill="#FFFFFF" opacity={prog(t, d - 0.2, d) * 0.9} />
      <Vin />
    </g>
  );
};

// e6 · «Yogur y leche se meten dentro, hora tras hora.»
const EscEntran: React.FC<E> = ({t, d, c}) => {
  const tYo = c('Yogur'), tLe = c('leche'), tDe = c('dentro'), tHo = c('hora'), tTr = c('tras'), tHo2 = c('hora', 1);
  if (t < tDe) {
    const qY = ease(prog(t, tYo, tYo + 0.32)), mY = easeIn(prog(t, tYo + 0.2, tYo + 0.42));
    const qL = ease(prog(t, tLe, tLe + 0.3)), mL = easeIn(prog(t, tLe + 0.2, tLe + 0.4));
    return (
      <g>
        <LuzDefs /><AvDefs />
        <Cam z={lerp(1.0, 1.08, ease(prog(t, 0, tDe)))} fx={560} fy={1000}>
          <DentroFrasco t={t} />
          <Copo t={t} x={880} y={1010} s={2.3} poros={1} sem={5} h={prog(t, tYo + 0.4, tDe) * 0.2} gorro={1} boca={t > tLe + 0.4 ? 'feliz' : 'o'} mx={-0.8} my={0.2} />
          {[[600, 1080], [640, 1210], [720, 1320], [580, 940]].map(([x, y], i) => <ellipse key={i} cx={x} cy={y} rx={36} ry={22} fill="#4A2E10" opacity={0.7} />)}
          {mY < 1 ? <Gotita t={t} x={lerp(240, 600, qY)} y={lerp(980, 1080, qY) - Math.sin(qY * Math.PI) * 120} s={lerp(0.72, 0.06, mY)} tipo="yog" mx={0.8} boca={qY > 0 ? 'risa' : 'feliz'} r={qY * 30} /> : null}
          {mL < 1 ? <Gotita t={t} x={lerp(200, 640, qL)} y={lerp(1290, 1210, qL) - Math.sin(qL * Math.PI) * 100} s={lerp(0.6, 0.05, mL)} tipo="lec" mx={0.8} boca="feliz" r={qL * 30} /> : null}
          {[0, 1, 2].map((i) => <Gotita key={i} t={t + i} x={90 + i * 120} y={1470 - (i % 2) * 40} s={0.38} tipo={i % 2 ? 'yog' : 'lec'} mx={0.8} r={Math.sin(t * 4 + i) * 8} boca="feliz" />)}
          {[tYo + 0.42, tLe + 0.4].map((tt, i) => (golpe(t, tt, 0.35) > 0 ? <circle key={i} cx={i ? 640 : 600} cy={i ? 1210 : 1080} r={40 + (1 - golpe(t, tt, 0.35)) * 70} fill="none" stroke="#fff" strokeWidth={8} opacity={golpe(t, tt, 0.35)} /> : null))}
        </Cam>
        <Vin />
      </g>
    );
  }
  const paso = (tt: number) => back(prog(t, tt, tt + 0.22));
  const h = 0.15 + 0.28 * paso(tHo) + 0.28 * paso(tTr) + 0.29 * paso(tHo2);
  const hora = 23 + 4 * ease(prog(t, tHo - 0.1, d));
  const llen = clamp(h);
  const sube = easeOut(prog(t, d - 0.28, d));
  return (
    <g>
      <LuzDefs /><AvDefs />
      <Cam z={lerp(1.05, 1.0, easeOut(prog(t, tDe, tDe + 0.4)))} fx={540} fy={1020}>
        <DentroFrasco t={t} tono={h * 0.4} />
        <Reloj x={830} y={650} s={0.85} h={hora} tag sq={golpe(t, tHo, 0.25) + golpe(t, tTr, 0.25) + golpe(t, tHo2, 0.25)} />
        <Copo t={t} x={400} y={980 - sube * 60} s={1.3 * (1 + 0.16 * h)} h={h} gorro={lerp(1, 0.6, h)} sem={5} poros={1 - h} boca={h > 0.7 ? 'risa' : 'feliz'} mx={0.6} my={0.4} />
        <path d="M560 1080 L640 1180" stroke="#fff" strokeWidth={6} strokeDasharray="14 12" opacity={0.7} />
        <g transform="translate(760 1310)">
          <clipPath id="avLupa"><circle r={180} /></clipPath>
          <g clipPath="url(#avLupa)">
            <rect x={-200} y={-200} width={400} height={400} fill="#E8CF98" />
            {Array.from({length: 16}, (_, i) => { const cx = -150 + (i % 4) * 100 + (Math.floor(i / 4) % 2) * 50, cy = -150 + Math.floor(i / 4) * 100; return <g key={i}><ellipse cx={cx} cy={cy} rx={40} ry={34} fill="#9A7036" />{i < llen * 16 ? <g transform={`translate(${cx} ${cy}) scale(${back(clamp(llen * 16 - i))})`}><path d={GOTA} transform="scale(0.26)" fill={i % 2 ? '#FBF9F3' : '#EAF3FB'} /><circle cx={-8} cy={2} r={4} fill={TIN} /><circle cx={8} cy={2} r={4} fill={TIN} /></g> : null}</g>; })}
          </g>
          <circle r={180} fill="none" stroke="url(#avMetal)" strokeWidth={26} />
          <path d="M-120 -110 Q-150 -40 -130 30" stroke="#fff" strokeWidth={12} fill="none" opacity={0.5} strokeLinecap="round" />
        </g>
        <Rot x={360} y={1500} ax={600} ay={1380} k={prog(t, tDe + 0.1, tDe + 0.35)}>por dentro</Rot>
      </Cam>
      <Vin />
    </g>
  );
};

// e7 · «¿Y aguanta toda la mañana?»
const Taza: React.FC<{t: number; x: number; y: number; s?: number}> = ({t, x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <Vaho t={t} x={0} y={-110} w={80} n={4} alto={240} o={0.5} />
    <Sombra x={0} y={90} rx={110} />
    <g filter="url(#vDuro)"><path d="M-80 -90 L80 -90 L70 80 Q70 92 56 92 L-56 92 Q-70 92 -70 80 Z" fill="#D8503A" /><path d="M78 -50 C140 -50 140 40 74 40" stroke="#D8503A" strokeWidth={20} fill="none" /></g>
    <ellipse cy={-90} rx={80} ry={16} fill="#5A2E1A" />
  </g>
);
const EscManana: React.FC<E> = ({t, d, c}) => {
  const tAg = c('aguanta'), tMa = c('mañana');
  const ruge = golpe(t, tAg, 0.6);
  const hora = lerp(7, 13, ease(prog(t, tMa, tMa + 0.4)));
  return (
    <g>
      <LuzDefs /><AvDefs />
      <Cam z={lerp(1.0, 1.08, ease(prog(t, 0, d)))} fx={540} fy={1060}>
        <CocinaManana t={t} sol={0.3 + 0.7 * ease(prog(t, tMa - 0.1, d))} ventanaX={360} />
        <Reloj x={880} y={640} s={1.05} h={hora} tag sq={golpe(t, tMa + 0.4, 0.3)} />
        <Frasco t={t} id="g7" x={730} y={1110} s={0.98} av={1} yo={1} le={1} crema={1} fr={1} frBoca="feliz">
          <Copo t={t} x={0} y={110} s={0.5} h={1} gorro={0.7} boca="risa" mx={-0.8} />
        </Frasco>
        <Taza t={t} x={520} y={1430} s={0.9} />
        <Persona t={t} x={250} y={1270} s={0.95} r={Math.sin(t * 2) * 1.5} boca={t > tAg ? 'o' : 'triste'} mx={t > tMa ? 1 : 0.4} my={t > tMa ? -0.6 : 0.4} mD={{x: 40, y: 130}} mI={{x: -190, y: 160}} ojeras={0.6} />
        {ruge > 0 ? <g transform="translate(300 1400)" opacity={ruge}>{[0, 1, 2].map((i) => <path key={i} d={`M${-90 - i * 30} ${-40 - i * 20} q-20 40 0 80`} stroke="#5A2E1A" strokeWidth={8} fill="none" strokeLinecap="round" transform={`translate(${-(1 - ruge) * 40} 0)`} />)}{[0, 1, 2].map((i) => <path key={`d${i}`} d={`M${90 + i * 30} ${-40 - i * 20} q20 40 0 80`} stroke="#5A2E1A" strokeWidth={8} fill="none" strokeLinecap="round" transform={`translate(${(1 - ruge) * 40} 0)`} />)}</g> : null}
        <g transform={`translate(260 800) scale(${back(prog(t, tAg + 0.05, tAg + 0.3))})`}><text y={60} textAnchor="middle" fontFamily="sans-serif" fontWeight={900} fontSize={170} fill="#FFF6D8" stroke="#6A3A1A" strokeWidth={9} paintOrder="stroke">?</text></g>
      </Cam>
      <Vin />
    </g>
  );
};

// Taza medidora con copos y báscula
const TazaMedidora: React.FC<{t: number; x: number; y: number; s?: number; display?: string}> = ({t, x, y, s = 1, display}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {display ? <g><g filter="url(#vDuro)"><rect x={-230} y={150} width={460} height={90} rx={30} fill="#E8EEF2" /></g><rect x={-90} y={176} width={180} height={50} rx={10} fill="#1A2E3A" /><text y={216} textAnchor="middle" fontFamily="monospace" fontWeight={800} fontSize={46} fill="#7FF0C0">{display}</text></g> : null}
    <Sombra x={0} y={150} rx={190} />
    <g filter="url(#vDuro)"><path d="M-150 -90 L150 -90 L130 140 Q128 150 116 150 L-116 150 Q-128 150 -130 140 Z" fill="url(#avMetal)" /><rect x={150} y={-70} width={190} height={40} rx={20} fill="url(#avMetal)" /></g>
    <ellipse cy={-90} rx={150} ry={30} fill="#C8A86E" />
    {Array.from({length: 18}, (_, i) => <ellipse key={i} cx={-120 + rnd(i, 121) * 240} cy={-96 - rnd(i, 122) * 40} rx={26} ry={10} fill={i % 2 ? '#E4C892' : '#F4E2B6'} transform={`rotate(${rnd(i, 123) * 60 - 30} ${-120 + rnd(i, 121) * 240} ${-96 - rnd(i, 122) * 40})`} />)}
    <Copo t={t} x={-60} y={-150} s={0.34} sem={7} boca="risa" r={-14} />
    <Copo t={t} x={70} y={-140} s={0.3} sem={9} boca="feliz" r={12} />
    <text x={0} y={60} textAnchor="middle" fontFamily="sans-serif" fontWeight={900} fontSize={72} fill="#3A4A54" opacity={0.75}>½</text>
  </g>
);

// e8 · «Media taza: unas ciento cincuenta calorías y cuatro gramos de fibra, que sacia.»
const EscDato: React.FC<E> = ({t, d, c}) => {
  const tTa = c('taza'), tCi = c('ciento'), tCal = c('calorías'), tCu = c('cuatro'), tFi = c('fibra'), tSa = c('sacia');
  const fuente = <Fuente x={540} y={1480} texto="USDA FoodData Central" k={prog(t, tCi, tCi + 0.3)} />;
  if (t < tCi) {
    return (
      <g>
        <LuzDefs /><AvDefs />
        <Cam z={lerp(1.0, 1.1, ease(prog(t, 0, tCi)))} fx={540} fy={1060}>
          <CocinaManana t={t} sol={0.8} enc={1240} ventanaX={620} />
          <TazaMedidora t={t} x={460} y={1040} s={1.3} display="40 g" />
          <Cuchara t={t} x={880} y={1300} s={0.8} r={22} mx={-0.8} my={-0.3} boca="risa" />
          <Fruta t={t} tipo="fresa" x={160} y={1450} s={0.5} mx={0.7} my={-0.6} boca="o" />
          <Rot x={240} y={700} ax={360} ay={900} k={prog(t, tTa - 0.05, tTa + 0.2)}>media taza</Rot>
        </Cam>
        <Vin />
      </g>
    );
  }
  if (t < tCu) {
    const n = Math.round(150 * easeOut(prog(t, tCi, tCal + 0.1)));
    const pop = golpe(t, tCal + 0.1, 0.35);
    return (
      <g>
        <LuzDefs /><AvDefs />
        <Cam z={lerp(1.06, 1.0, easeOut(prog(t, tCi, tCi + 0.4)))} fx={540} fy={1000}>
          <rect x={-300} y={-300} width={1680} height={2520} fill="url(#avCrema)" />
          <ellipse cx={540} cy={980} rx={620} ry={520} fill="url(#avSol)" opacity={0.6} />
          {Array.from({length: 12}, (_, i) => <path key={i} d="M0 0 L-40 -700 L40 -700 Z" transform={`translate(540 980) rotate(${i * 30 + t * 12})`} fill="#FFF2C0" opacity={0.12} />)}
          <g transform={`translate(560 1010) scale(${1 + pop * 0.12})`}>
            <text y={0} textAnchor="middle" fontFamily="sans-serif" fontWeight={900} fontSize={300} fill="url(#avOro)" stroke="#6A3A10" strokeWidth={10} paintOrder="stroke">{n}</text>
            <text y={120} textAnchor="middle" fontFamily="sans-serif" fontWeight={900} fontSize={100} fill="#6A3A10">calorías</text>
          </g>
          <TazaMedidora t={t} x={200} y={1300} s={0.62} />
          <g transform="translate(860 1290)"><Llama x={0} y={0} s={1.1} k={back(prog(t, tCi, tCi + 0.25))} t={t} /><Cara t={t} y={0} s={0.3} sep={70} boca="risa" /></g>
          {fuente}
        </Cam>
        <Vin />
      </g>
    );
  }
  if (t < tSa) {
    const fib = easeOut(prog(t, tFi - 0.1, tFi + 0.4));
    return (
      <g>
        <LuzDefs /><AvDefs />
        <Cam z={lerp(1.06, 1.0, easeOut(prog(t, tCu, tCu + 0.4)))} fx={540} fy={1000}>
          <rect x={-300} y={-300} width={1680} height={2520} fill="#12342A" />
          <ellipse cx={540} cy={900} rx={640} ry={560} fill="#3A8A5A" opacity={0.6} />
          <g transform={`translate(540 860) scale(${back(prog(t, tCu - 0.05, tCu + 0.2))})`}>
            <text textAnchor="middle" fontFamily="sans-serif" fontWeight={900} fontSize={280} fill="#9CF0A8" stroke="#0A2A1A" strokeWidth={10} paintOrder="stroke">4 g</text>
            <text y={170} textAnchor="middle" fontFamily="sans-serif" fontWeight={900} fontSize={96} fill="#E8FFE8">de fibra</text>
          </g>
          {Array.from({length: 5}, (_, i) => {
            const yy = 1110 + i * 60;
            const dd = `M-100 ${yy} q130 ${-60 + 30 * Math.sin(t * 2 + i)} 260 0 t260 0 t260 0 t260 0 t260 0`;
            return <path key={i} d={dd} stroke={i % 2 ? '#6ACB6A' : '#A8E07A'} strokeWidth={16} fill="none" strokeLinecap="round" strokeDasharray="1400" strokeDashoffset={(1 - fib) * 1400} />;
          })}
          {Array.from({length: 9}, (_, i) => { const k = back(prog(t, tFi + i * 0.05, tFi + 0.25 + i * 0.05)); return k > 0 ? <g key={i} transform={`translate(${100 + i * 110} ${1150 + (i % 3) * 70}) scale(${k * 0.3})`}><path d={GOTA} fill="url(#avLec)" /><circle cx={-24} cy={20} r={12} fill={TIN} /><circle cx={24} cy={20} r={12} fill={TIN} /></g> : null; })}
          {fuente}
        </Cam>
        <Vin />
      </g>
    );
  }
  const inf = ease(prog(t, tSa, tSa + 0.4));
  return (
    <g>
      <LuzDefs /><AvDefs />
      <Cam z={lerp(1.0, 1.06, ease(prog(t, tSa, d)))} fx={540} fy={1040}>
        <rect x={-300} y={-300} width={1680} height={2520} fill="url(#avCrema)" />
        <ellipse cx={540} cy={1050} rx={560} ry={500} fill="url(#avBomb)" opacity={0.8} />
        <Estomago t={t} x={520} y={1080} s={1.35} infla={inf} boca={inf > 0.5 ? 'risa' : 'feliz'} />
        <Rot x={760} y={1360} ax={700} ay={1240} k={prog(t, tSa, tSa + 0.2)}>estómago</Rot>
        <Frasco t={t} id="g8d" x={860} y={1000} s={0.42} av={1} yo={1} le={1} crema={1} fr={1} tapa={1} />
        <g transform="translate(290 640)"><rect x={-180} y={-50} width={360} height={100} rx={50} fill="url(#avOro)" stroke="#6A3A10" strokeWidth={6} /><text y={18} textAnchor="middle" fontFamily="sans-serif" fontWeight={900} fontSize={50} fill="#4A2A08">150 kcal</text></g>
        <g transform="translate(790 640)"><rect x={-180} y={-50} width={360} height={100} rx={50} fill="#9CF0A8" stroke="#0A2A1A" strokeWidth={6} /><text y={18} textAnchor="middle" fontFamily="sans-serif" fontWeight={900} fontSize={50} fill="#0A2A1A">4 g fibra</text></g>
        <Copo t={t} x={180} y={1400} s={0.55} h={1} gorro={0.7} boca="risa" mx={0.6} my={-0.5} />
        {fuente}
      </Cam>
      <Vin />
    </g>
  );
};

// Persona dormida en la cama (tumbada, de perfil; ojos cerrados)
const Dormida: React.FC<{t: number; x: number; y: number; s?: number}> = ({t, x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <g filter="url(#vDuro)"><rect x={-260} y={40} width={620} height={110} rx={20} fill="url(#avMadera)" /><rect x={-280} y={-120} width={40} height={270} rx={14} fill="url(#avMadera)" /></g>
    <ellipse cx={-150} cy={20} rx={110} ry={50} fill="#F4F4FF" />
    <g filter="url(#avPiel)"><circle cx={-150} cy={-30} r={78} fill={PIEL} /></g>
    <path d="M-228 -40 Q-230 -120 -150 -112 Q-80 -110 -76 -50 Q-120 -90 -228 -40 Z" fill={PELO} />
    {[-1, 1].map((l) => <path key={l} d={`M${-150 + l * 30 - 14} -30 Q${-150 + l * 30} -20 ${-150 + l * 30 + 14} -30`} stroke={TIN} strokeWidth={6} fill="none" strokeLinecap="round" />)}
    <path d="M-162 6 Q-150 14 -138 6" stroke={TIN} strokeWidth={5} fill="none" strokeLinecap="round" />
    <circle cx={-196} cy={-6} r={14} fill="#FF8F6B" opacity={0.4} /><circle cx={-104} cy={-6} r={14} fill="#FF8F6B" opacity={0.4} />
    <g filter="url(#avTela)"><path d={`M-90 ${-30 + Math.sin(t * 1.6) * 4} Q100 ${-90 + Math.sin(t * 1.6) * 6} 340 -20 L340 60 L-90 60 Z`} fill="#6A8EE0" /></g>
    {Array.from({length: 6}, (_, i) => <circle key={i} cx={-30 + i * 60} cy={10} r={12} fill="#FFF2C0" opacity={0.6} />)}
  </g>
);

// e9 · «No necesitaba fuego, solo tiempo, y el tiempo lo pone tu sueño.»
const RelojArena: React.FC<{t: number; x: number; y: number; s?: number; giro: number; arena: number}> = ({t, x, y, s = 1, giro, arena}) => (
  <g transform={`translate(${x} ${y}) rotate(${giro * 180}) scale(${s})`}>
    <g filter="url(#vDuro)"><rect x={-110} y={-170} width={220} height={30} rx={12} fill="url(#avMadera)" /><rect x={-110} y={140} width={220} height={30} rx={12} fill="url(#avMadera)" /></g>
    <path d="M-80 -140 L80 -140 Q80 -40 10 0 Q80 40 80 140 L-80 140 Q-80 40 -10 0 Q-80 -40 -80 -140 Z" fill="#DDF2FF" opacity={0.35} stroke="#F0FAFF" strokeWidth={5} />
    {giro < 0.5 ? <path d={`M-70 ${-130 + 0} L70 -130 Q60 -60 6 -8 L-6 -8 Q-60 -60 -70 -130 Z`} fill="#F2C86A" /> : null}
    {giro >= 0.5 ? <g><path d={`M${-60 * (1 - arena) - 10} ${-8 - 100 * (1 - arena)} L${60 * (1 - arena) + 10} ${-8 - 100 * (1 - arena)} L6 -8 L-6 -8 Z`} fill="#F2C86A" transform="rotate(180)" /><path d={`M-74 136 L74 136 L${40 - 30 * arena} ${130 - 90 * arena} L${-40 + 30 * arena} ${130 - 90 * arena} Z`} fill="#F2C86A" transform="rotate(180)" />{arena < 1 ? <line x1={0} y1={0} x2={0} y2={-130} stroke="#F2C86A" strokeWidth={5} strokeDasharray="8 6" strokeDashoffset={t * 60} /> : null}</g> : null}
  </g>
);
const Casita: React.FC<{t: number}> = ({t}) => (
  <g>
    <rect x={-300} y={-300} width={1680} height={2520} fill="url(#avNoche)" />
    <Estrellas t={t} x0={0} y0={420} w={1080} h={300} n={24} sem={9} />
    <Luna x={880} y={540} s={0.9} />
    <path d="M40 700 L540 440 L1040 700 Z" fill="#3A2A4A" />
    <rect x={70} y={700} width={940} height={860} fill="#2A2A44" />
    <rect x={100} y={720} width={880} height={390} fill="#5A6EA8" />
    <rect x={100} y={1140} width={880} height={400} fill="#486090" />
    <rect x={70} y={1110} width={940} height={30} fill="#2A2A44" />
    {Array.from({length: 8}, (_, i) => <rect key={i} x={100 + i * 110} y={720} width={4} height={390} fill="#fff" opacity={0.07} />)}
    <rect x={100} y={1450} width={880} height={90} fill="#3A4A70" />
  </g>
);
const EscSueno: React.FC<E> = ({t, d, c}) => {
  const tFu = c('fuego'), tTi = c('tiempo'), tEl = c('el'), tSu = c('sueño');
  const llama = back(prog(t, tFu - 0.12, tFu + 0.08)) * (1 - easeIn(prog(t, tFu + 0.3, tFu + 0.5)));
  const giro = ease(prog(t, tTi - 0.1, tTi + 0.25)), arena = prog(t, tTi + 0.25, d + 1.5);
  if (t < tEl) {
    return (
      <g>
        <LuzDefs /><AvDefs />
        <Cam z={lerp(1.04, 0.98, ease(prog(t, 0, tEl)))} fx={540} fy={1060}>
          <Casita t={t} />
          <Dormida t={t} x={380} y={960} s={0.95} />
          <Zetas t={t} t0={0} x={300} y={830} s={0.9} />
          <Zetas t={t} t0={1.2} x={300} y={830} s={0.9} />
          <g transform="translate(830 900)"><rect x={-80} y={-120} width={160} height={180} rx={10} fill="#1A2450" /><Luna x={20} y={-40} s={0.35} /></g>
          <NeveraAbierta t={t} x={300} y={1330} s={0.36} />
          <Frasco t={t} id="g9a" x={300} y={1340} s={0.3} av={1} yo={1} le={1} fr={1} tapa={1} caras={false} crema={prog(t, 0, d)} brillo={0.6} />
          <g transform="translate(560 1450)"><rect x={-90} y={-20} width={180} height={110} rx={10} fill="#2A3040" /><circle cx={-40} cy={-24} r={30} fill="#3A4050" /><circle cx={40} cy={-24} r={30} fill="#3A4050" /></g>
          <Llama x={520} y={1420} s={0.8} k={llama} t={t} />
          <Tache x={520} y={1400} s={0.6} k={prog(t, tFu + 0.15, tFu + 0.35) * (1 - prog(t, tFu + 0.5, tFu + 0.6))} />
          <RelojArena t={t} x={820} y={1330} s={0.9} giro={giro} arena={arena} />
        </Cam>
        <Vin />
      </g>
    );
  }
  const brilla = golpe(t, tSu, 0.9);
  const hilo = easeOut(prog(t, tEl, tEl + 0.5));
  const hd = 'M330 820 C620 700 940 980 720 1180';
  return (
    <g>
      <LuzDefs /><AvDefs />
      <Cam z={lerp(1.0, 1.06, ease(prog(t, tEl, d)))} fx={540} fy={1060}>
        <rect x={-300} y={-300} width={1680} height={2520} fill="url(#avNoche)" />
        <Estrellas t={t} x0={0} y0={450} w={1080} h={1100} n={30} sem={12} />
        <Luna x={900} y={580} s={1.0} brillo={brilla} />
        <Dormida t={t} x={380} y={900} s={1.15} />
        <Zetas t={t} t0={tEl - 0.4} x={220} y={760} s={1} />
        <path d={hd} stroke="#FFD86A" strokeWidth={10 + brilla * 8} fill="none" strokeLinecap="round" strokeDasharray="1200" strokeDashoffset={(1 - hilo) * 1200} opacity={0.9} />
        {Array.from({length: 5}, (_, i) => { const q = (t * 0.5 + i / 5) % 1; const a = {x: 330, y: 820}, b = {x: 720, y: 1180}; const px = Math.pow(1 - q, 3) * a.x + 3 * Math.pow(1 - q, 2) * q * 620 + 3 * (1 - q) * q * q * 940 + q * q * q * b.x, py = Math.pow(1 - q, 3) * a.y + 3 * Math.pow(1 - q, 2) * q * 700 + 3 * (1 - q) * q * q * 980 + q * q * q * b.y; return hilo > 0.9 ? <path key={i} d="M0 -22 L6 -6 L22 0 L6 6 L0 22 L-6 6 L-22 0 L-6 -6 Z" transform={`translate(${px} ${py})`} fill="#FFF2B0" /> : null; })}
        <RelojArena t={t} x={180} y={1300} s={0.75} giro={giro} arena={arena} />
        <Frasco t={t} id="g9b" x={720} y={1290} s={0.95} av={1} yo={1} le={1} fr={1} tapa={1} crema={1} brillo={0.4 + brilla * 0.6}>
          <Copo t={t} x={0} y={130} s={0.55} h={1} gorro={0.75} boca={t > tSu ? 'risa' : 'feliz'} mx={-0.6} my={-0.6} />
        </Frasco>
      </Cam>
      <rect x={-100} y={-100} width={1300} height={2200} fill="#FFE2A0" opacity={prog(t, d - 0.25, d) * 0.5} />
      <Vin />
    </g>
  );
};

// e10 · «Mándaselo a quien sale corriendo sin desayunar.»
const Perro: React.FC<{t: number; x: number; y: number; s?: number; mx?: number; boca?: Boca}> = ({t, x, y, s = 1, mx = 0, boca = 'o'}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <g filter="url(#avPiel)"><ellipse cy={120} rx={130} ry={90} fill="#C8884A" /><circle r={110} fill="#D89A5A" /></g>
    <path d="M-90 -60 Q-160 -40 -130 70 Q-100 40 -80 -10 Z" fill="#8A5428" transform={`rotate(${Math.sin(t * 3) * 6} -90 -60)`} />
    <path d="M90 -60 Q160 -40 130 70 Q100 40 80 -10 Z" fill="#8A5428" />
    <ellipse cy={50} rx={56} ry={40} fill="#F2D2A8" /><ellipse cy={30} rx={22} ry={15} fill={TIN} />
    <Cara t={t + 2} y={-30} s={0.36} sep={80} mx={mx} boca={boca} />
  </g>
);
const EscEnvia: React.FC<E> = ({t, d, c}) => {
  const tMa = c('Mándaselo'), tCo = c('corriendo');
  const vuela = ease(prog(t, tMa, tMa + 0.6));
  const sale = easeIn(prog(t, tCo - 0.05, tCo + 0.45));
  const px = lerp(380, 1350, sale);
  const bx = lerp(520, 760, vuela), by = lerp(1170, 760, vuela) - Math.sin(vuela * Math.PI) * 160;
  return (
    <g>
      <LuzDefs /><AvDefs />
      <Cam z={lerp(1.0, 1.07, ease(prog(t, 0, d)))} fx={lerp(540, 580, ease(prog(t, 0, d)))} fy={1060}>
        <rect x={-300} y={-300} width={1680} height={2520} fill="url(#avManana)" />
        {Array.from({length: 14}, (_, i) => <rect key={i} x={-60 + i * 90} y={400} width={40} height={1100} fill="#fff" opacity={0.06} />)}
        <g><rect x={740} y={560} width={330} height={1000} fill="#FFFBEA" /><ellipse cx={900} cy={1000} rx={300} ry={600} fill="url(#avSol)" opacity={0.8} /><path d="M740 560 L740 1560 L690 1600 L690 520 Z" fill="#B8784A" /><rect x={720} y={540} width={30} height={1040} fill="#8A5428" /></g>
        <path d="M740 1560 L1100 1560 L1300 1800 L640 1800 Z" fill="#FFF6D0" opacity={0.4} />
        <rect x={-300} y={1500} width={1680} height={600} fill="#9A6A40" />
        <ellipse cx={420} cy={1560} rx={360} ry={60} fill="#C84A5A" /><ellipse cx={420} cy={1560} rx={300} ry={44} fill="#E8707A" />
        <Reloj x={540} y={600} s={0.95} h={8 + 5 / 60} tag sq={golpe(t, 0, 0.3)} />
        <g transform="translate(130 760)"><rect x={-10} y={-30} width={220} height={20} rx={8} fill="#8A5428" />{[0, 1].map((i) => <circle key={i} cx={30 + i * 140} cy={-6} r={10} fill="#5A3A1A" />)}<path d="M20 0 Q-20 120 10 260 L120 260 Q140 120 40 0 Z" fill="#4C7A5A" /></g>
        {sale <= 0 ? <g transform="translate(610 820)"><path d="M0 0 L0 40" stroke="#B89030" strokeWidth={4} /><circle cx={0} cy={56} r={18} fill="none" stroke="#E2AA32" strokeWidth={7} /><rect x={-6} y={70} width={12} height={40} fill="#E2AA32" /></g> : <g transform={`translate(610 ${876 + sale * 600}) rotate(${sale * 200})`}><circle r={18} fill="none" stroke="#E2AA32" strokeWidth={7} /><rect x={-6} y={14} width={12} height={40} fill="#E2AA32" /></g>}
        {sale > 0 ? <g opacity={1 - prog(t, tCo + 0.4, d)}>{Array.from({length: 7}, (_, i) => <circle key={i} cx={380 + i * 70 * sale} cy={1450 - (i % 2) * 50} r={(50 + i * 8) * (0.5 + sale)} fill="#F2E2C4" opacity={0.7} />)}</g> : null}
        <g transform={`translate(${px} 0)`}>
          <g transform="translate(-380 0)">
            <path d="M260 1080 Q200 1100 210 1300 L300 1310 Z" fill="#C84A3A" />
            <Persona t={t} x={380} y={1270} s={0.95} r={sale * 14} boca="o" mx={t < tMa + 0.5 ? 0.9 : 1} my={t < tMa + 0.5 ? 0.3 : 0} ropa="#4C7ACC" mD={{x: 160, y: 60}} mI={{x: -110, y: -80}} />
            <g transform="translate(380 1270) scale(0.95)"><rect x={-56} y={-296} width={112} height={78} rx={18} fill="#E8B060" stroke="#A86A28" strokeWidth={8} /><rect x={-40} y={-284} width={80} height={54} rx={10} fill="#F6D8A0" /></g>
            <g transform={`translate(${380 + 160 * 0.95} ${1270 + 30 * 0.95}) rotate(-10)`}><rect x={-46} y={-80} width={92} height={160} rx={16} fill={TIN} /><rect x={-38} y={-68} width={76} height={136} rx={10} fill="#DDF3E6" /><rect x={-28} y={-40} width={56} height={34} rx={10} fill="#fff" /></g>
          </g>
        </g>
        {vuela > 0 ? <g transform={`translate(${bx} ${by}) scale(${0.4 + vuela * 0.6}) rotate(${(1 - vuela) * 20})`}>
          <path d="M-150 -110 L150 -110 Q190 -110 190 -70 L190 70 Q190 110 150 110 L-60 110 L-120 160 L-110 110 L-150 110 Q-190 110 -190 70 L-190 -70 Q-190 -110 -150 -110 Z" fill="#fff" stroke="#4C7ACC" strokeWidth={8} />
          <Frasco t={t} id="g10" x={0} y={8} s={0.34} av={1} yo={1} le={1} fr={1} tapa={1} crema={1} caras={false} />
        </g> : null}
        <Perro t={t} x={140} y={1420} s={0.72} mx={sale > 0 ? 1 : 0.6} boca={sale > 0 ? 'o' : 'feliz'} />
      </Cam>
      <Vin />
    </g>
  );
};

// Calendario de pared con los días
const Calendario: React.FC<{x: number; y: number; s?: number; hoy?: number}> = ({x, y, s = 1, hoy = -1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <g filter="url(#vDuro)"><rect x={-160} y={-120} width={320} height={240} rx={16} fill="#FFF8EA" /></g>
    <rect x={-160} y={-120} width={320} height={60} rx={16} fill="#D8503A" />
    {['L', 'M', 'X', 'J', 'V'].map((dd, i) => <g key={dd}><circle cx={-120 + i * 60} cy={10} r={24} fill={i === hoy ? '#F2C86A' : '#F0E6D2'} /><text x={-120 + i * 60} y={26} textAnchor="middle" fontFamily="sans-serif" fontWeight={900} fontSize={42} fill={TIN}>{dd}</text></g>)}
    <path d="M-120 70 h240" stroke="#D0C2A8" strokeWidth={6} />
  </g>
);
const Mantel: React.FC<{y: number}> = ({y}) => (
  <g>
    <rect x={-300} y={y} width={1680} height={900} fill="#FFF3DC" />
    {Array.from({length: 18}, (_, i) => <rect key={i} x={-300 + i * 100} y={y} width={50} height={900} fill="#E8B08A" opacity={0.35} />)}
    {Array.from({length: 9}, (_, i) => <rect key={`h${i}`} x={-300} y={y + i * 100} width={1680} height={50} fill="#E8B08A" opacity={0.35} />)}
    <rect x={-300} y={y} width={1680} height={14} fill="#fff" opacity={0.5} />
  </g>
);

// e11 · «Cambia la fruta cada noche y cada desayuno será distinto.»
const SEMANA: Fr[] = ['fresa', 'platano', 'manzana', 'aran', 'mango'];
const EscSemana: React.FC<E> = ({t, d, c}) => {
  const tCa = c('Cambia'), tNo = c('noche'), tDi = c('distinto');
  if (t < tNo) {
    const cambio = t >= tCa + 0.1;
    const fr = cambio ? prog(t, tCa + 0.12, tCa + 0.45) : 1;
    return (
      <g>
        <LuzDefs /><AvDefs />
        <Cam z={lerp(1.06, 1.0, easeOut(prog(t, 0, tNo)))} fx={540} fy={1040}>
          <CocinaManana t={t} enc={1280} sol={0.9} ventanaX={640} />
          <Mantel y={1350} />
          <Calendario x={260} y={700} s={1.0} hoy={0} />
          <Frasco t={t} id="g11a" x={540} y={1080} s={1.3} av={1} yo={1} le={1} crema={1} fr={fr} frTipo={cambio ? 'aran' : 'fresa'} tapa={0} frBoca={cambio ? 'risa' : 'feliz'}>
            <Copo t={t} x={0} y={120} s={0.46} h={1} boca={cambio ? 'risa' : 'feliz'} my={-1} />
          </Frasco>
          {cambio ? FRUTA_TOP.map(([, fx], i) => { const q = prog(t, tCa + 0.1, tCa + 0.6); return q < 1 ? <Fruta key={i} t={t} tipo="fresa" x={540 + fx * 1.3 + (fx < 0 ? -1 : 1) * q * 380} y={1080 - 160 - Math.sin(q * Math.PI) * 300 + q * 300} s={0.6} r={q * 300 * (fx < 0 ? -1 : 1)} boca="risa" /> : null; }) : null}
          <Fruta t={t} tipo="mango" x={140} y={1460} s={0.55} mx={0.8} my={-0.6} boca="o" />
          <Fruta t={t} tipo="manzana" x={870} y={1440} s={0.6} mx={-0.8} my={-0.6} boca={cambio ? 'risa' : 'feliz'} />
          <Fruta t={t} tipo="platano" x={300} y={1520} s={0.45} mx={0.6} my={-0.8} boca="feliz" />
        </Cam>
        <Vin />
      </g>
    );
  }
  const glow = golpe(t, tDi, 0.8);
  return (
    <g>
      <LuzDefs /><AvDefs />
      <Cam z={lerp(1.0, 0.95, ease(prog(t, tNo, d)))} fx={lerp(560, 520, ease(prog(t, tNo, d)))} fy={1060}>
        <CocinaManana t={t} enc={1200} sol={1} ventanaX={390} />
        <Mantel y={1300} />
        {SEMANA.map((tp, i) => {
          const x = 130 + i * 190, luna = back(prog(t, tNo + i * 0.12, tNo + 0.2 + i * 0.12));
          return (
            <g key={tp}>
              <Frasco t={t} id={`g11b${i}`} x={x} y={1240 - golpe(t, tDi + i * 0.04, 0.3) * 30} s={0.53} av={1} yo={1} le={1} crema={1} fr={1} frTipo={tp} tapa={1} frBoca={t > tDi ? 'risa' : 'feliz'} brillo={glow * 0.9} caras />
              {luna > 0 ? <g transform={`translate(${x} 950) scale(${luna})`}><Luna x={0} y={0} s={0.62} /></g> : null}
              <text x={x} y={1500} textAnchor="middle" fontFamily="sans-serif" fontWeight={900} fontSize={62} fill="#6A3A1A">{['L', 'M', 'X', 'J', 'V'][i]}</text>
            </g>
          );
        })}
      </Cam>
      <rect x={-100} y={-100} width={1300} height={2200} fill="#0A1838" opacity={prog(t, d - 0.45, d) * 0.45} />
      <Vin />
    </g>
  );
};

// e12 · «Son las nueve, abres la nevera y no sabes qué cenar.»
const BolsaVacia: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-90 -100 L90 -100 L110 90 Q0 120 -110 90 Z" fill="#D8C8A8" transform="rotate(-8)" />
    <path d="M-50 -100 Q-50 -160 0 -160 Q50 -160 50 -100" stroke="#B8A888" strokeWidth={12} fill="none" transform="rotate(-8)" />
  </g>
);
const EscProblema: React.FC<E> = ({t, d, c}) => {
  const tNu = c('nueve'), tNe = c('nevera'), tNo = c('no'), tSa = c('sabes'), tCe = c('cenar');
  if (t < tNo) {
    const fogo = golpe(t, tNe, 0.4);
    return (
      <g>
        <LuzDefs /><AvDefs />
        <Cam z={lerp(1.0, 1.08, ease(prog(t, 0, tNo)))} fx={560} fy={1050}>
          <CocinaNoche t={t} calido={0} />
          <Reloj x={570} y={650} s={0.85} h={21} tag sq={golpe(t, tNu, 0.35)} />
          <NeveraAbierta t={t} x={850} y={1040} s={0.88} frio={0.7 + fogo * 0.3} />
          {fogo > 0 ? <rect x={-100} y={-100} width={1300} height={2200} fill="#DFF4FF" opacity={fogo * 0.25} /> : null}
          <BolsaVacia x={590} y={1470} s={0.8} />
          <Persona t={t} x={320} y={1270} s={1.0} boca="triste" mx={1} my={0.2} ojeras={1} luzFria={1} mI={{x: -170, y: 230}} mD={{x: 140, y: 150}} />
          <g transform={`translate(${320 + 140} ${1270 + 150}) rotate(-12)`}><rect x={-40} y={-70} width={80} height={140} rx={14} fill={TIN} /><rect x={-32} y={-60} width={64} height={120} rx={8} fill="#1A2230" /></g>
        </Cam>
        <Vin />
      </g>
    );
  }
  const preg = back(prog(t, tNo - 0.05, tNo + 0.25));
  const sudor = prog(t, tSa, tSa + 0.7);
  const ruge = golpe(t, tCe, 0.5);
  return (
    <g>
      <LuzDefs /><AvDefs />
      <Cam z={lerp(1.0, 1.06, ease(prog(t, tNo, d)))} fx={540} fy={1060}>
        <CocinaNoche t={t} calido={0} ventana={false} />
        <ellipse cx={1120} cy={1000} rx={520} ry={800} fill="url(#avFrio)" opacity={0.85} />
        <Reloj x={180} y={620} s={0.7} h={21 + prog(t, tNo, d) * 0.4} />
        <Persona t={t} x={440} y={1640} s={1.85} boca={t > tCe ? 'o' : 'triste'} mx={0.7} my={-0.3} ojeras={1} luzFria={1} mI={{x: -175, y: 260}} mD={{x: 175, y: 260}} />
        {sudor > 0 && sudor < 1 ? <path d={GOTA} transform={`translate(${440 + 200} ${1640 - 560 + sudor * 220}) scale(0.22)`} fill="#9FE0FF" /> : null}
        <g transform={`translate(830 760) scale(${preg * (1 + prog(t, tNo, d) * 0.2)})`}><text y={90} textAnchor="middle" fontFamily="sans-serif" fontWeight={900} fontSize={300} fill="#EAF6FF" stroke="#16305C" strokeWidth={12} paintOrder="stroke">?</text></g>
        {ruge > 0 ? <g opacity={ruge} transform="translate(440 1480)">{[0, 1, 2].map((i) => <path key={i} d={`M${-260 - i * 34} ${-30 - i * 16} q-24 40 0 80 M${260 + i * 34} ${-30 - i * 16} q24 40 0 80`} stroke="#DDEBFF" strokeWidth={10} fill="none" strokeLinecap="round" />)}</g> : null}
      </Cam>
      <rect x={-100} y={-100} width={1300} height={2200} fill="#0A1A3A" opacity={prog(t, d - 0.3, d) * 0.3} />
      <Vin />
    </g>
  );
};

// e13 · «Con Caluru la semana ya está decidida: abres, cocinas y listo.»
const IcoLentejas = <g><ellipse rx={58} ry={46} fill="#F2E6D0" stroke="#8A6A4A" strokeWidth={5} /><ellipse rx={46} ry={34} fill="#9A5A2A" />{Array.from({length: 9}, (_, i) => <circle key={i} cx={-30 + (i % 3) * 30} cy={-16 + Math.floor(i / 3) * 16} r={6} fill="#C88040" />)}<circle cx={14} cy={-6} r={9} fill="#E8703A" /></g>;
const IcoSalmon = <g><ellipse rx={58} ry={44} fill="#F6F2EA" stroke="#8A8A8A" strokeWidth={5} /><rect x={-36} y={-22} width={72} height={40} rx={12} fill="#F28A6A" /><path d="M-24 -18 l10 34 M-4 -18 l10 34 M16 -18 l10 34" stroke="#FFD0B8" strokeWidth={4} /><circle cx={-40} cy={24} r={10} fill="#E8C060" /><circle cx={40} cy={24} r={10} fill="#E8C060" /></g>;
const IcoTortilla = <g><ellipse rx={58} ry={44} fill="#F6F2EA" stroke="#8A8A8A" strokeWidth={5} /><circle r={36} fill="#F2C24A" /><path d="M-20 -10 h12 M6 8 h14" stroke="#C8901A" strokeWidth={5} /><path d="M20 -30 q16 6 26 22" stroke="#4CA040" strokeWidth={8} fill="none" /></g>;
const Olla: React.FC<{t: number; x: number; y: number; s?: number; vapor?: number}> = ({t, x, y, s = 1, vapor = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {vapor > 0 ? <Vaho t={t} x={0} y={-110} w={180} n={6} alto={360} o={0.6 * vapor} /> : null}
    <Sombra x={0} y={120} rx={200} />
    <g filter="url(#vDuro)"><rect x={-170} y={-90} width={340} height={210} rx={30} fill="#C8503A" /><rect x={-210} y={-60} width={50} height={24} rx={12} fill="#2A2A30" /><rect x={160} y={-60} width={50} height={24} rx={12} fill="#2A2A30" /></g>
    <ellipse cy={-90} rx={170} ry={30} fill="#7A2A1A" /><ellipse cy={-86} rx={150} ry={20} fill="#E8A040" />
    <rect x={-150} y={-60} width={20} height={150} rx={10} fill="#fff" opacity={0.3} />
  </g>
);
const EscCaluru: React.FC<E> = ({t, d, c}) => {
  const tCal = c('Caluru'), tDe = c('decidida'), tAb = c('abres'), tCo = c('cocinas'), tLi = c('listo');
  if (t < tAb) {
    const filas = [
      {titulo: 'Avena de la noche', sub: 'Desayuno', icono: <g transform="scale(0.24)"><Frasco t={t} id="ic" x={0} y={0} av={1} yo={1} le={1} crema={1} fr={1} tapa={1} caras={false} /></g>},
      {titulo: 'Lentejas con verduras', sub: 'Comida', icono: IcoLentejas},
      {titulo: 'Salmón con patatas', sub: 'Cena', icono: IcoSalmon},
      {titulo: 'Tortilla y ensalada', sub: 'Cena del jueves', icono: IcoTortilla},
    ];
    return (
      <g>
        <LuzDefs /><AvDefs />
        <Cam z={lerp(1.04, 1.0, easeOut(prog(t, 0, 0.5))) + 0.04 * ease(prog(t, tDe, tAb))} fx={560} fy={1040}>
          <CocinaNoche t={t} calido={1} />
          <Frasco t={t} id="g13" x={190} y={830} s={0.5} av={1} yo={1} le={1} crema={1} fr={1} tapa={0}>
            <Copo t={t} x={0} y={110} s={0.55} h={1} gorro={0.7} boca="risa" mx={1} my={0.3} />
          </Frasco>
          {Array.from({length: 8}, (_, i) => { const a = (i / 8) * Math.PI * 2 + t * 0.6; return <path key={i} d="M0 -16 L5 -5 L16 0 L5 5 L0 16 L-5 5 L-16 0 L-5 -5 Z" transform={`translate(${650 + Math.cos(a) * 440} ${1010 + Math.sin(a) * 560})`} fill="#FFE8A0" opacity={0.7} />; })}
          <Movil id="m13" x={650} y={1010} s={0.74} brillo={golpe(t, tCal, 0.6)} latido={golpe(t, tCal, 0.4)} sub="Plan de la semana">
            <PantallaPlan t={t} tDias={tDe - 0.1} tFilas={-3} filas={filas} destaca={0} tDestaca={tDe + 0.3} />
          </Movil>
          <Persona t={t} x={180} y={1350} s={0.85} boca={t > tCal ? 'risa' : 'feliz'} mx={1} my={-0.2} mD={{x: 250, y: -170}} mI={{x: -170, y: 230}} />
          <Gotita t={t} x={470} y={1510} s={0.42} tipo="yog" mx={0.6} my={-1} boca="risa" />
          <Olla t={t} x={860} y={1530} s={0.5} />
        </Cam>
        <Vin />
      </g>
    );
  }
  const abre = easeOut(prog(t, tAb - 0.05, tAb + 0.3));
  const cae = prog(t, tCo - 0.1, tCo + 0.35);
  const ok = back(prog(t, tLi - 0.05, tLi + 0.2));
  return (
    <g>
      <LuzDefs /><AvDefs />
      <Cam z={lerp(1.0, 1.06, ease(prog(t, tAb, d)))} fx={540} fy={1060}>
        <CocinaNoche t={t} calido={1} enc={1380} />
        <NeveraAbierta t={t} x={170} y={1000} s={0.8} llena frio={0.4} />
        <g transform={`translate(${170 + 176} 1000) scale(${lerp(1, -0.25, abre)} 1)`}><rect x={0} y={-400} width={300} height={880} rx={24} fill="#E4ECF4" /><rect x={250} y={-60} width={20} height={160} rx={10} fill="#B8C8D8" /></g>
        <Olla t={t} x={830} y={1290} s={0.85} vapor={0.4 + cae * 0.6} />
        {cae > 0 && cae < 1 ? [0, 1, 2].map((i) => { const q = clamp(cae * 1.4 - i * 0.2); return q > 0 && q < 1 ? <g key={i} transform={`translate(${lerp(600, 800 + i * 30, q)} ${lerp(900, 1190, q) - Math.sin(q * Math.PI) * 160}) rotate(${q * 300})`}>{i === 0 ? <path d="M-14 -40 L14 -40 L0 40 Z" fill="#F08A2A" /> : i === 1 ? <circle r={18} fill="#6ACB4A" /> : <rect x={-20} y={-20} width={40} height={40} rx={8} fill="#E8D070" />}</g> : null; }) : null}
        <Persona t={t} x={520} y={1330} s={1.0} boca="risa" mx={abre > 0.5 && t < tCo ? -1 : 0.8} my={0} mI={{x: -260, y: -10}} mD={t > tLi - 0.1 ? {x: 200, y: -220} : {x: 190, y: 160}} />
        {ok > 0 ? <g transform={`translate(800 820) scale(${ok})`}><circle r={90} fill="#3FB27A" stroke="#fff" strokeWidth={10} /><path d="M-40 0 L-10 32 L44 -32" stroke="#fff" strokeWidth={20} fill="none" strokeLinecap="round" strokeLinejoin="round" /></g> : null}
        {ok > 0 ? Array.from({length: 8}, (_, i) => { const a = (i / 8) * Math.PI * 2, r0 = 130 + (1 - golpe(t, tLi + 0.1, 0.5)) * 120; return <path key={i} d="M0 -18 L6 -6 L18 0 L6 6 L0 18 L-6 6 L-18 0 L-6 -6 Z" transform={`translate(${800 + Math.cos(a) * r0} ${820 + Math.sin(a) * r0})`} fill="#FFE07A" opacity={golpe(t, tLi + 0.1, 0.9)} />; }) : null}
        <Frasco t={t} id="g13b" x={860} y={1500} s={0.34} av={1} yo={1} le={1} crema={1} fr={1} tapa={0} />
      </Cam>
      <Vin />
    </g>
  );
};

// e14 · «Si tienes iPhone, comenta APP y te envío Caluru.»
const EscCTA: React.FC<E> = ({t, d, c}) => {
  const tCom = c('comenta'), tApp = c('APP'), tEnv = c('envío');
  const z = t < d - 0.5 ? lerp(1.0, 1.05, ease(prog(t, 0, d - 0.5))) : lerp(1.05, 1.0, ease(prog(t, d - 0.5, d)));
  const pop = golpe(t, tApp, 0.35);
  return (
    <g>
      <LuzDefs /><AvDefs />
      <Cam z={z} fx={540} fy={1000}>
        <rect x={-300} y={-300} width={1680} height={2520} fill="url(#avCrema)" />
        <ellipse cx={300} cy={600} rx={700} ry={600} fill="url(#avSol)" opacity={0.45} />
        {Array.from({length: 10}, (_, i) => <circle key={i} cx={rnd(i, 131) * 1080 + Math.sin(t * 0.6 + i) * 16} cy={500 + rnd(i, 132) * 1100} r={40 + rnd(i, 133) * 60} fill="url(#gBok)" opacity={0.35} />)}
        <ComentarioAPP t={t} tCom={tCom} tApp={tApp} tEnv={tEnv} x={540} y={760} marco marcoY={1000} escribe={false} tarjetaPos={{x: 540, y: 1130}} tarjetaDesde="abajo" titulo="Comenta"
          avatar={<Copo t={t} x={0} y={0} s={0.36} h={1} gorro={0.8} boca="risa" />} />
        <g transform={`translate(560 815) scale(${1 + pop * 0.18})`}><text textAnchor="middle" fontFamily="sans-serif" fontWeight={900} fontSize={150} fill="#1E6A4A" stroke="#FFF8EA" strokeWidth={6} paintOrder="stroke" letterSpacing={8}>APP</text></g>
        {t > tApp ? Array.from({length: 22}, (_, i) => { const q = (t - tApp) * (0.6 + rnd(i, 141) * 0.5); return <rect key={i} x={rnd(i, 142) * 1000 + 40 + Math.sin(t * 3 + i) * 30} y={480 + q * 900 - rnd(i, 143) * 200} width={18} height={30} rx={4} fill={['#F2C86A', '#E8323C', '#6A8EE0', '#3FB27A'][i % 4]} transform={`rotate(${t * 200 + i * 40} ${rnd(i, 142) * 1000 + 40} ${480 + q * 900})`} opacity={1 - clamp(q - 0.8)} />; }) : null}
        <Copo t={t} x={200} y={1420} s={0.55} h={1} gorro={0.8} boca={t > tApp ? 'risa' : 'feliz'} mx={0.6} my={-1} />
        <Gotita t={t} x={420} y={1450} s={0.5} tipo="yog" boca="risa" mx={0.3} my={-1} sq={golpe(t, tEnv + 0.2, 0.3)} />
        <Gotita t={t} x={640} y={1470} s={0.45} tipo="lec" boca="feliz" mx={-0.2} my={-1} sq={golpe(t, tEnv + 0.25, 0.3)} />
        <Fruta t={t} tipo="fresa" x={830} y={1430} s={0.55} boca={t > tEnv ? 'risa' : 'feliz'} mx={-0.6} my={-1} r={Math.sin(t * 3) * 6} />
      </Cam>
      <Vin />
    </g>
  );
};

export const tramos: Tramo[] = [
  {de: 0, a: 0, C: EscGancho},
  {de: 1, a: 1, C: EscSinFuego},
  {de: 2, a: 2, C: EscFrasco},
  {de: 3, a: 3, C: EscNevera},
  {de: 4, a: 4, C: EscPregunta},
  {de: 5, a: 5, C: EscFabrica},
  {de: 6, a: 6, C: EscEntran},
  {de: 7, a: 7, C: EscManana},
  {de: 8, a: 8, C: EscDato},
  {de: 9, a: 9, C: EscSueno},
  {de: 10, a: 10, C: EscEnvia},
  {de: 11, a: 11, C: EscSemana},
  {de: 12, a: 12, C: EscProblema},
  {de: 13, a: 13, C: EscCaluru},
  {de: 14, a: 14, C: EscCTA},
];
