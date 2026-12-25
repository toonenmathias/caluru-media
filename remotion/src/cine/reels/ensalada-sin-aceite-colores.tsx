import React from 'react';
import {Cam, Fuente, Txt, back, clamp, ease, easeIn, easeOut, golpe, lerp, prog, rnd, E, Tramo} from '../base';
import {LuzDefs, Vol, G, Sombra, Vaho, Vin, Fondo, Cara, Boca, Rot} from '../luz';
import {Movil, ComentarioAPP} from '../kit';

// ════════════ «El autobús de burbujas»: ensalada, aceite y los pigmentos que viajan ════════════
// Paleta: naranja zanahoria, rojo tomate, verde espinaca, oro aceite; fondos en verde azulado, rosa intestino y madera.

const EnDefs: React.FC = () => (
  <defs>
    <Vol id="enVZan" b={12} s="#8A3A06" so={0.5} lo={0.55} e={0.5} ex={30} tex={['0.04', 2]} />
    <Vol id="enVTom" b={14} s="#6E1208" so={0.5} lo={0.5} e={0.9} ex={40} />
    <Vol id="enVGota" b={11} s="#6A3A06" so={0.38} lo={0.7} e={0.9} ex={44} />
    <Vol id="enVPiel" b={10} s="#8A4A2A" so={0.4} lo={0.45} e={0.25} ex={20} />
    <Vol id="enVPlato" b={10} s="#6A7A80" so={0.35} lo={0.7} e={0.6} ex={40} />
    <Vol id="enVTela" b={8} s="#1A2A40" so={0.45} lo={0.35} e={0.2} ex={20} tex={['0.05', 2]} />
    <G id="enGZan" c={[[0, '#FFC070'], [0.55, '#F58A1F'], [1, '#C25A0A']]} />
    <G id="enGZanIn" cx="50%" cy="50%" r="50%" c={[[0, '#FFE0A0'], [0.32, '#FFB850'], [0.4, '#F7932A'], [1, '#E0700E']]} />
    <G id="enGTom" c={[[0, '#FF9A7A'], [0.5, '#E2402A'], [1, '#A61E10']]} />
    <G id="enGTomIn" cx="50%" cy="50%" r="50%" c={[[0, '#FFC0A8'], [0.55, '#F25A40'], [1, '#C4301C']]} />
    <G id="enGEsp" c={[[0, '#86C866'], [0.6, '#3E8E3A'], [1, '#1F5A24']]} />
    <G id="enGEspSeca" c={[[0, '#C9C8A0'], [0.6, '#A2A27A'], [1, '#76765A']]} />
    <G id="enGAce" c={[[0, '#FFF8C8'], [0.45, '#FFD34A'], [1, '#D99412']]} />
    <G id="enGBil" c={[[0, '#F6FFC0'], [0.5, '#CFDC50'], [1, '#7E9A1E']]} />
    <G id="enGPz" c={[[0, '#FFD090'], [0.5, '#F7901F'], [1, '#B5520A']]} />
    <G id="enGPt" c={[[0, '#FFA88E'], [0.5, '#E2402A'], [1, '#961A0E']]} />
    <G id="enGPe" c={[[0, '#A8DA88'], [0.5, '#3E9A3E'], [1, '#1A4F1E']]} />
    <G id="enGBurb" cx="38%" cy="30%" r="75%" c={[[0, '#FFFFFF', 0.75], [0.5, '#FFF4D0', 0.16], [0.88, '#FFE08A', 0.38], [1, '#F5C040', 0.8]]} />
    <G id="enGPlato" cx="50%" cy="50%" r="50%" c={[[0, '#FFFFFF'], [0.76, '#F6F1E8'], [0.85, '#E2DACB'], [0.93, '#FFFFFF'], [1, '#C9C1B4']]} />
    <G id="enGPiel" c={[[0, '#F9CDA6'], [0.7, '#E8A97C'], [1, '#B87650']]} />
    <G id="enGLimon" cx="50%" cy="50%" r="50%" c={[[0, '#FFFBD8'], [0.7, '#FFF0A0'], [0.84, '#F7DC3A'], [0.92, '#FFFDE8'], [1, '#E0B80E']]} />
    <G id="enGAgu" cx="50%" cy="50%" r="50%" c={[[0, '#F4F6B8'], [0.6, '#CCE070'], [0.86, '#86B23E'], [1, '#2E5A1E']]} />
    <G id="enGHalo" cx="50%" cy="50%" r="50%" c={[[0, '#FFF3C8', 0.85], [0.5, '#FFE29A', 0.35], [1, '#FFE29A', 0]]} />
    <G id="enGLuzR" cx="50%" cy="50%" r="50%" c={[[0, '#FFF2C0', 0.55], [1, '#FFF2C0', 0]]} />
    <G id="enGRosa" cx="50%" cy="50%" r="50%" c={[[0, '#FFD6DC', 0.55], [1, '#FFD6DC', 0]]} />
    <G id="enGAzulM" cx="50%" cy="50%" r="50%" c={[[0, '#9FE8FF', 0.7], [1, '#3A8AFF', 0]]} />
    <linearGradient id="enLTeal" x1="0" y1="0" x2="0.3" y2="1"><stop offset="0" stopColor="#0B262C" /><stop offset="0.5" stopColor="#1B565C" /><stop offset="1" stopColor="#2E7C74" /></linearGradient>
    <linearGradient id="enLIntest" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#4A0C22" /><stop offset="0.45" stopColor="#A8385A" /><stop offset="1" stopColor="#E87A8C" /></linearGradient>
    <linearGradient id="enLVello" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFC8CE" /><stop offset="1" stopColor="#C8445E" /></linearGradient>
    <linearGradient id="enLNoche" x1="0" y1="0" x2="0.2" y2="1"><stop offset="0" stopColor="#0A1128" /><stop offset="0.55" stopColor="#1E2A52" /><stop offset="1" stopColor="#3A2A44" /></linearGradient>
    <linearGradient id="enLDia" x1="0" y1="0" x2="0.3" y2="1"><stop offset="0" stopColor="#2C5C5E" /><stop offset="0.5" stopColor="#5E9A90" /><stop offset="1" stopColor="#A8C8B0" /></linearGradient>
    <linearGradient id="enLCalido" x1="0" y1="0" x2="0.3" y2="1"><stop offset="0" stopColor="#5A2A1A" /><stop offset="0.5" stopColor="#C2703E" /><stop offset="1" stopColor="#F2B27A" /></linearGradient>
    <linearGradient id="enLChorro" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#D99412" /><stop offset="0.45" stopColor="#FFE680" /><stop offset="1" stopColor="#D99412" /></linearGradient>
    <linearGradient id="enLVidrio" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#E8F4F0" stopOpacity="0.55" /><stop offset="0.25" stopColor="#FFFFFF" stopOpacity="0.15" /><stop offset="0.8" stopColor="#FFFFFF" stopOpacity="0.08" /><stop offset="1" stopColor="#E8F4F0" stopOpacity="0.5" /></linearGradient>
    <linearGradient id="enLAgua" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#BEE8F4" stopOpacity="0.7" /><stop offset="1" stopColor="#5AA8C8" stopOpacity="0.8" /></linearGradient>
    <linearGradient id="enLAceV" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFE680" /><stop offset="1" stopColor="#D08A0A" /></linearGradient>
    <linearGradient id="enLTopV" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#000" stopOpacity="0.5" /><stop offset="0.3" stopColor="#000" stopOpacity="0" /></linearGradient>
    <linearGradient id="enLJersey" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3E8E7E" /><stop offset="1" stopColor="#1E5A50" /></linearGradient>
    <linearGradient id="enLBarra" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#FFE6B0" stopOpacity="0.35" /><stop offset="1" stopColor="#FFE6B0" stopOpacity="0.1" /></linearGradient>
    <clipPath id="enCL"><rect x={-1200} y={-1200} width={1740} height={4400} /></clipPath>
    <clipPath id="enCR"><rect x={540} y={-1200} width={1740} height={4400} /></clipPath>
  </defs>
);

type C3 = 'zan' | 'tom' | 'esp';
const GID: Record<C3, string> = {zan: 'enGPz', tom: 'enGPt', esp: 'enGPe'};

// ─────────── alimentos ───────────
const ZAN = 'M-92 -262 C-40 -288 40 -288 92 -262 C112 -120 62 120 10 300 C3 318 -3 318 -10 300 C-62 120 -112 -120 -92 -262 Z';
const Zanahoria: React.FC<{t: number; x: number; y: number; s?: number; r?: number; boca?: Boca; mx?: number; my?: number; corte?: boolean}> = ({t, x, y, s = 1, r = 0, boca = 'feliz', mx = 0, my = 0, corte = false}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    {[-1, 0, 1].map((i) => <path key={i} d={`M${i * 22} -262 C${i * 40} -330 ${i * 80} -380 ${i * 110 + Math.sin(t * 2.2 + i) * 10} -450`} stroke="#3A8A36" strokeWidth={20} fill="none" strokeLinecap="round" />)}
    {[-1, 0, 1].map((i) => [0, 1, 2].map((j) => <ellipse key={`${i}${j}`} cx={i * (40 + j * 25) + Math.sin(t * 2.2 + i) * 6} cy={-320 - j * 45} rx={26} ry={12} fill={j % 2 ? '#5CB04A' : '#3E9A3A'} transform={`rotate(${i * 40 - 20 + j * 30} ${i * (40 + j * 25)} ${-320 - j * 45})`} />))}
    <g filter="url(#enVZan)"><path d={ZAN} fill="url(#enGZan)" /></g>
    {corte ? (
      <g>
        <path d="M-62 -250 C-30 -268 30 -268 62 -250 C78 -120 44 100 6 270 C2 280 -2 280 -6 270 C-44 100 -78 -120 -62 -250 Z" fill="#FFA640" />
        <path d="M-26 -240 C-8 -250 8 -250 26 -240 C32 -120 18 80 2 230 C0 236 0 236 -2 230 C-18 80 -32 -120 -26 -240 Z" fill="#FFD58A" />
        {Array.from({length: 9}, (_, i) => <path key={i} d={`M${-50 + i * 12} ${-230 + Math.abs(i - 4) * 6} Q${-40 + i * 10} 40 ${-6 + i * 1.5} 250`} stroke="#E8780E" strokeWidth={3} fill="none" opacity={0.45} />)}
      </g>
    ) : [-190, -110, -30, 50, 130, 200].map((yy, i) => <path key={i} d={`M${i % 2 ? 20 : -70} ${yy} q28 9 56 2`} stroke="#B5520A" strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.55} />)}
    <path d="M-60 -230 C-74 -120 -50 20 -22 140" stroke="#FFE2B0" strokeWidth={10} fill="none" opacity={0.4} strokeLinecap="round" />
    <Cara t={t} y={-150} s={0.72} mx={mx} my={my} boca={boca} sep={60} />
  </g>
);

const Rodaja: React.FC<{t: number; x: number; y: number; s?: number; r?: number; cara?: boolean; boca?: Boca; mx?: number; my?: number; vol?: boolean}> = ({t, x, y, s = 1, r = 0, cara = false, boca = 'feliz', mx = 0, my = 0, vol = true}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <g filter={vol ? 'url(#enVZan)' : undefined}><circle r={70} fill="#D9660C" /><circle r={61} fill="url(#enGZanIn)" /></g>
    {Array.from({length: 12}, (_, i) => { const a = (i / 12) * Math.PI * 2; return <line key={i} x1={Math.cos(a) * 26} y1={Math.sin(a) * 26} x2={Math.cos(a) * 55} y2={Math.sin(a) * 55} stroke="#E8801A" strokeWidth={3} opacity={0.55} />; })}
    <circle r={25} fill="none" stroke="#F0A040" strokeWidth={4} opacity={0.7} />
    {cara ? <Cara t={t} y={-8} s={0.4} sep={56} mx={mx} my={my} boca={boca} /> : null}
  </g>
);

const Cherry: React.FC<{t: number; x: number; y: number; s?: number; r?: number; cara?: boolean; boca?: Boca; mx?: number; my?: number; vol?: boolean}> = ({t, x, y, s = 1, r = 0, cara = true, boca = 'feliz', mx = 0, my = 0, vol = true}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <g filter={vol ? 'url(#enVTom)' : undefined}><circle r={72} fill="url(#enGTom)" /></g>
    <ellipse cx={-26} cy={-34} rx={18} ry={10} fill="#fff" opacity={0.55} transform="rotate(-30 -26 -34)" />
    <path d="M0 -70 L-30 -88 L-8 -76 L-20 -104 L0 -80 L20 -104 L8 -76 L30 -88 Z" fill="#3E8E3A" stroke="#1F5A24" strokeWidth={3} strokeLinejoin="round" />
    <path d="M0 -80 q4 -18 12 -26" stroke="#3E8E3A" strokeWidth={7} fill="none" strokeLinecap="round" />
    {cara ? <Cara t={t} y={-2} s={0.4} sep={56} mx={mx} my={my} boca={boca} /> : null}
  </g>
);

// Tomate partido por la mitad (se ven las semillas)
const TomateCorte: React.FC<{t: number; x: number; y: number; s?: number; r?: number; boca?: Boca; mx?: number; my?: number}> = ({t, x, y, s = 1, r = 0, boca = 'feliz', mx = 0, my = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <g filter="url(#enVTom)"><circle r={150} fill="#B8240F" /><circle r={136} fill="url(#enGTomIn)" /></g>
    {[0, 1, 2].map((i) => {
      const a = (i / 3) * Math.PI * 2 - Math.PI / 2;
      return (
        <g key={i} transform={`translate(${Math.cos(a) * 70} ${Math.sin(a) * 70}) rotate(${(a * 180) / Math.PI + 90})`}>
          <ellipse rx={46} ry={34} fill="#F7A07E" opacity={0.85} />
          {Array.from({length: 6}, (_, j) => <ellipse key={j} cx={-30 + j * 12} cy={(j % 2 ? 8 : -6)} rx={6} ry={9} fill="#FFF0B8" stroke="#E0A050" strokeWidth={2} />)}
        </g>
      );
    })}
    <circle r={26} fill="#FFB49A" />
    <Cara t={t} y={60} s={0.42} sep={60} mx={mx} my={my} boca={boca} />
  </g>
);

const HOJA = 'M0 -170 C90 -150 122 -40 102 60 C82 140 32 182 0 202 C-32 182 -82 140 -102 60 C-122 -40 -90 -150 0 -170 Z';
const Hoja: React.FC<{t: number; x: number; y: number; s?: number; r?: number; seca?: boolean; cara?: boolean; boca?: Boca; mx?: number; my?: number; vol?: boolean}> = ({t, x, y, s = 1, r = 0, seca = false, cara = false, boca = 'feliz', mx = 0, my = 0, vol = true}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <path d="M0 200 L0 270" stroke={seca ? '#8A8A62' : '#2E7A2E'} strokeWidth={14} strokeLinecap="round" />
    <g filter={vol ? 'url(#vHoja)' : undefined}><path d={HOJA} fill={seca ? 'url(#enGEspSeca)' : 'url(#enGEsp)'} /></g>
    <path d="M0 -150 L0 200" stroke={seca ? '#D8D6B8' : '#B6E09A'} strokeWidth={6} opacity={0.75} />
    {[-110, -50, 10, 70, 130].map((yy, i) => <path key={i} d={`M0 ${yy} Q40 ${yy - 30} ${78 - Math.abs(i - 2) * 10} ${yy - 50} M0 ${yy} Q-40 ${yy - 30} ${-78 + Math.abs(i - 2) * 10} ${yy - 50}`} stroke={seca ? '#D8D6B8' : '#A6D88A'} strokeWidth={3.5} fill="none" opacity={0.6} />)}
    {cara ? <Cara t={t} y={-10} s={0.46} sep={58} mx={mx} my={my} boca={boca} /> : null}
  </g>
);

// Pigmento con carita (Zani = naranja con maleta, Tomi = rojo, Espi = verde)
const GOTA = 'M0 -62 C22 -32 48 -4 48 22 C48 50 26 66 0 66 C-26 66 -48 50 -48 22 C-48 -4 -22 -32 0 -62 Z';
const Gotita: React.FC<{t: number; x: number; y: number; s?: number; r?: number; c?: C3; boca?: Boca; mx?: number; my?: number; maleta?: boolean; brazo?: number; vol?: boolean; o?: number; billete?: number; sq?: number}> = ({t, x, y, s = 1, r = 0, c = 'zan', boca = 'feliz', mx = 0, my = 0, maleta = false, brazo = 0, vol = true, o = 1, billete = -1, sq = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s * (1 + sq * 0.18)} ${s * (1 - sq * 0.18)})`} opacity={o}>
    <ellipse cx={0} cy={68} rx={40} ry={8} fill="#000" opacity={0.18} />
    <path d={`M-40 28 Q-62 ${20 - brazo * 30} ${-66 + brazo * 6} ${10 - brazo * 70}`} stroke="#5A2A0A" strokeWidth={7} fill="none" strokeLinecap="round" />
    <circle cx={-66 + brazo * 6} cy={10 - brazo * 70} r={8} fill={c === 'zan' ? '#F7901F' : c === 'tom' ? '#E2402A' : '#3E9A3E'} stroke="#5A2A0A" strokeWidth={3} />
    {maleta ? (
      <g transform={`translate(62 50) rotate(${Math.sin(t * 5) * 4})`}>
        <path d="M44 28 L56 12" stroke="#5A2A0A" strokeWidth={7} strokeLinecap="round" transform="translate(-70 -28)" />
        <rect x={-28} y={-22} width={56} height={42} rx={8} fill="#8A5230" stroke="#3A2010" strokeWidth={4} />
        <path d="M-10 -22 v-10 h20 v10" stroke="#3A2010" strokeWidth={5} fill="none" />
        <rect x={-28} y={-5} width={56} height={7} fill="#E0B070" />
        <circle cx={-14} cy={10} r={5} fill="#7CF0C0" />
      </g>
    ) : null}
    <g filter={vol ? 'url(#enVGota)' : undefined}><path d={GOTA} fill={`url(#${GID[c]})`} /></g>
    <path d="M-28 -4 C-30 -18 -20 -32 -12 -40" stroke="#fff" strokeWidth={7} fill="none" opacity={0.6} strokeLinecap="round" />
    <Cara t={t + x * 0.003} y={14} s={0.3} sep={58} mx={mx} my={my} boca={boca} />
    {billete >= 0 ? (
      <g transform="translate(46 30) rotate(-14)">
        <path d="M-26 -18 L26 -18 Q22 0 26 18 L-26 18 Q-22 0 -26 -18 Z" fill="#FFD34A" stroke="#8A5A0A" strokeWidth={3} />
        <path d="M0 -10 C6 -2 9 2 9 6 C9 11 5 13 0 13 C-5 13 -9 11 -9 6 C-9 2 -6 -2 0 -10 Z" fill="#E09010" />
        {billete > 0 ? <circle r={16 + (1 - clamp(billete)) * 20} fill="none" stroke="#2F9468" strokeWidth={5} opacity={clamp(billete * 2)} /> : null}
      </g>
    ) : null}
  </g>
);

// Bilis: gota amarillo-verdosa con gorro de chef
const Bilis: React.FC<{t: number; x: number; y: number; s?: number; r?: number; boca?: Boca; mx?: number; my?: number; tijera?: number}> = ({t, x, y, s = 1, r = 0, boca = 'feliz', mx = 0, my = 0, tijera = -1}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <path d="M-44 40 Q-70 30 -80 0" stroke="#4A5A0A" strokeWidth={8} fill="none" strokeLinecap="round" />
    <path d={`M44 40 Q74 ${30 - Math.max(0, tijera) * 30} 86 ${0 - Math.max(0, tijera) * 30}`} stroke="#4A5A0A" strokeWidth={8} fill="none" strokeLinecap="round" />
    {tijera >= 0 ? (
      <g transform={`translate(92 ${-34 * clamp(tijera) - 6}) rotate(${-30 + Math.sin(t * 30) * 14 * clamp(tijera)})`}>
        <path d="M0 0 L60 -12" stroke="#C8D0D8" strokeWidth={8} strokeLinecap="round" /><path d="M0 0 L60 12" stroke="#E0E6EA" strokeWidth={8} strokeLinecap="round" />
        <circle cx={-10} cy={-10} r={10} fill="none" stroke="#2F6ADA" strokeWidth={6} /><circle cx={-10} cy={10} r={10} fill="none" stroke="#2F6ADA" strokeWidth={6} />
      </g>
    ) : null}
    <g filter="url(#enVGota)"><path d={GOTA} fill="url(#enGBil)" /></g>
    <g transform="translate(0 -62)">
      <rect x={-34} y={-14} width={68} height={22} rx={6} fill="#FFFFFF" stroke="#C8C0B0" strokeWidth={3} />
      <path d="M-36 -12 C-58 -30 -40 -66 -16 -54 C-12 -78 18 -78 20 -54 C46 -66 58 -30 36 -12 Z" fill="#FFFFFF" stroke="#C8C0B0" strokeWidth={3} />
    </g>
    <Cara t={t + 0.5} y={14} s={0.3} sep={58} mx={mx} my={my} boca={boca} />
    <path d="M-30 -10 L-8 -4 M30 -10 L8 -4" stroke="#1C100B" strokeWidth={5} strokeLinecap="round" />
  </g>
);

// Burbuja-autobús: transparente, con ventanas de reflejo, puerta y faro; dentro va el pasajero
const Burbuja: React.FC<{t: number; x: number; y: number; s?: number; r?: number; faro?: number; puerta?: number; lleno?: string; llena?: number; children?: React.ReactNode}> = ({t, x, y, s = 1, r = 0, faro = 0, puerta = 0, lleno = '#F7901F', llena = 0, children}) => (
  <g transform={`translate(${x} ${y + Math.sin(t * 3 + x * 0.01) * 6}) rotate(${r}) scale(${s})`}>
    {faro > 0 ? <path d={`M100 10 L${260} -40 L${260} 70 Z`} fill="#FFF3A0" opacity={0.45 * faro} /> : null}
    {llena > 0 ? <circle r={104} fill={lleno} opacity={0.32 * llena} /> : null}
    {children}
    <circle r={110} fill="url(#enGBurb)" stroke="#FFE7A0" strokeWidth={5} />
    <path d="M-80 -50 Q-60 -82 -20 -92 L-14 -60 Q-46 -54 -62 -34 Z" fill="#fff" opacity={0.55} />
    <path d="M10 -94 Q50 -88 76 -60 L54 -42 Q36 -60 14 -64 Z" fill="#fff" opacity={0.4} />
    {puerta > 0 ? <path d={`M-30 ${100 - puerta * 4} A110 110 0 0 0 30 ${100 - puerta * 4}`} stroke="#2F9468" strokeWidth={8} fill="none" opacity={puerta} /> : null}
    <circle cx={-50} cy={108} r={16} fill="#3A3A3A" /><circle cx={50} cy={108} r={16} fill="#3A3A3A" />
    <circle cx={-50} cy={108} r={6} fill="#C8C8C8" /><circle cx={50} cy={108} r={6} fill="#C8C8C8" />
    <circle cx={100} cy={14} r={13} fill={faro > 0 ? '#FFF6A8' : '#D8D0B0'} stroke="#8A6A20" strokeWidth={3} />
  </g>
);

// Gota de aceite grande
const GotaAceite: React.FC<{t: number; x: number; y: number; s?: number; r?: number; cara?: boolean; boca?: Boca; mx?: number; my?: number}> = ({t, x, y, s = 1, r = 0, cara = true, boca = 'feliz', mx = 0, my = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <g filter="url(#enVGota)"><path d={GOTA} fill="url(#enGAce)" /></g>
    <path d="M-28 -4 C-30 -18 -20 -32 -12 -40" stroke="#fff" strokeWidth={8} fill="none" opacity={0.8} strokeLinecap="round" />
    {cara ? <Cara t={t + 1.1} y={16} s={0.3} sep={58} mx={mx} my={my} boca={boca} /> : null}
  </g>
);

// Botella de aceite (de vidrio, con tapón). nivel 0..1
const Botella: React.FC<{x: number; y: number; s?: number; r?: number; nivel?: number; brillo?: number}> = ({x, y, s = 1, r = 0, nivel = 0.8, brillo = 0}) => {
  const top = lerp(150, -110, nivel);
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
      {brillo > 0 ? <ellipse rx={170} ry={260} fill="url(#enGHalo)" opacity={brillo} /> : null}
      <clipPath id={`enBot${Math.round(x)}_${Math.round(y)}`}><path d="M-70 -120 C-70 -150 -26 -160 -26 -200 L-26 -250 L26 -250 L26 -200 C26 -160 70 -150 70 -120 L70 150 Q70 170 50 170 L-50 170 Q-70 170 -70 150 Z" /></clipPath>
      <path d="M-70 -120 C-70 -150 -26 -160 -26 -200 L-26 -250 L26 -250 L26 -200 C26 -160 70 -150 70 -120 L70 150 Q70 170 50 170 L-50 170 Q-70 170 -70 150 Z" fill="#DDEFE4" opacity={0.35} />
      <g clipPath={`url(#enBot${Math.round(x)}_${Math.round(y)})`}>
        {nivel > 0 ? <rect x={-80} y={top} width={160} height={400} fill="url(#enLAceV)" opacity={0.92} /> : null}
      </g>
      <path d="M-70 -120 C-70 -150 -26 -160 -26 -200 L-26 -250 L26 -250 L26 -200 C26 -160 70 -150 70 -120 L70 150 Q70 170 50 170 L-50 170 Q-70 170 -70 150 Z" fill="url(#enLVidrio)" stroke="#6A8A7A" strokeWidth={5} />
      <rect x={-60} y={-20} width={120} height={90} rx={10} fill="#FFF6E0" stroke="#8A6A3A" strokeWidth={3} />
      <path d="M-30 40 C-20 0 20 0 30 40" stroke="#5C9A3A" strokeWidth={6} fill="none" /><circle cx={0} cy={22} r={12} fill="#7FAE3A" />
      <rect x={-30} y={-280} width={60} height={34} rx={8} fill="#2E5A30" />
      <path d="M-50 -100 L-50 140" stroke="#fff" strokeWidth={10} opacity={0.4} strokeLinecap="round" />
    </g>
  );
};

// Chorro dorado (de a hasta b), grosor w
const Chorro: React.FC<{t: number; x0: number; y0: number; x1: number; y1: number; w?: number; o?: number}> = ({t, x0, y0, x1, y1, w = 18, o = 1}) => {
  if (o <= 0 || y1 <= y0) return null;
  const mx = x0 + (x1 - x0) * 0.2;
  return (
    <g opacity={o}>
      <path d={`M${x0} ${y0} Q${mx} ${(y0 + y1) / 2} ${x1} ${y1}`} stroke="#D99412" strokeWidth={w + 6} fill="none" strokeLinecap="round" />
      <path d={`M${x0} ${y0} Q${mx} ${(y0 + y1) / 2} ${x1} ${y1}`} stroke="#FFE070" strokeWidth={w} fill="none" strokeLinecap="round" />
      <path d={`M${x0 - w * 0.15} ${y0} Q${mx - w * 0.15} ${(y0 + y1) / 2} ${x1 - w * 0.15} ${y1}`} stroke="#FFFBE0" strokeWidth={w * 0.25} fill="none" strokeDasharray="30 40" strokeDashoffset={-t * 400} strokeLinecap="round" />
    </g>
  );
};

// Chispa de golpe (estrella que se abre una vez)
const Chispa: React.FC<{x: number; y: number; k: number; s?: number; c?: string}> = ({x, y, k, s = 1, c = '#FFF3A0'}) => {
  if (k <= 0 || k >= 1) return null;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} opacity={1 - k}>
      {Array.from({length: 8}, (_, i) => { const a = (i / 8) * Math.PI * 2; return <line key={i} x1={Math.cos(a) * 30 * k} y1={Math.sin(a) * 30 * k} x2={Math.cos(a) * (40 + 80 * k)} y2={Math.sin(a) * (40 + 80 * k)} stroke={c} strokeWidth={10} strokeLinecap="round" />; })}
    </g>
  );
};

// Plato de ensalada visto desde arriba. seco 0..1 (apagado), brillo 0..1 (aceite que reluce)
const ENS_H = Array.from({length: 10}, (_, i) => ({a: i * 0.63 + rnd(i, 3), d: 60 + rnd(i, 4) * 220, r: rnd(i, 5) * 360, s: 0.6 + rnd(i, 6) * 0.3}));
const ENS_Z = Array.from({length: 7}, (_, i) => ({a: i * 0.9 + 0.4 + rnd(i, 7), d: 80 + rnd(i, 8) * 210}));
const ENS_T = Array.from({length: 5}, (_, i) => ({a: i * 1.26 + 0.9 + rnd(i, 9), d: 120 + rnd(i, 10) * 160}));
const Ensalada: React.FC<{t: number; x: number; y: number; s?: number; seco?: number; brillo?: number}> = ({t, x, y, s = 1, seco = 0, brillo = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={20} cy={30} rx={420} ry={410} fill="#000" opacity={0.22} />
    <g filter="url(#enVPlato)"><circle r={400} fill="url(#enGPlato)" /></g>
    <g filter="url(#vHoja)">{ENS_H.map((h, i) => <path key={i} d={HOJA} fill="url(#enGEsp)" transform={`translate(${Math.cos(h.a) * h.d} ${Math.sin(h.a) * h.d}) rotate(${h.r}) scale(${h.s})`} />)}</g>
    {ENS_H.map((h, i) => <path key={i} d="M0 -150 L0 190" stroke="#B6E09A" strokeWidth={6} opacity={0.6} transform={`translate(${Math.cos(h.a) * h.d} ${Math.sin(h.a) * h.d}) rotate(${h.r}) scale(${h.s})`} />)}
    <g filter="url(#enVZan)">{ENS_Z.map((z, i) => <g key={i} transform={`translate(${Math.cos(z.a) * z.d} ${Math.sin(z.a) * z.d})`}><circle r={52} fill="#D9660C" /><circle r={45} fill="url(#enGZanIn)" /></g>)}</g>
    {ENS_Z.map((z, i) => <circle key={i} cx={Math.cos(z.a) * z.d} cy={Math.sin(z.a) * z.d} r={18} fill="none" stroke="#F0A040" strokeWidth={4} opacity={0.7} />)}
    <g filter="url(#enVTom)">{ENS_T.map((q, i) => <g key={i} transform={`translate(${Math.cos(q.a) * q.d} ${Math.sin(q.a) * q.d})`}><circle r={54} fill="#B8240F" /><circle r={46} fill="url(#enGTomIn)" /></g>)}</g>
    {ENS_T.map((q, i) => <g key={i} transform={`translate(${Math.cos(q.a) * q.d} ${Math.sin(q.a) * q.d})`}>{[0, 1, 2].map((j) => <ellipse key={j} cx={Math.cos(j * 2.1) * 22} cy={Math.sin(j * 2.1) * 22} rx={12} ry={8} fill="#FFE8A8" opacity={0.85} />)}</g>)}
    {seco > 0 ? <g><circle r={350} fill="#8A8A8A" style={{mixBlendMode: 'saturation'}} opacity={seco * 0.8} /><circle r={350} fill="#EDE6D6" opacity={seco * 0.32} /></g> : null}
    {brillo > 0 ? (
      <g>
        {Array.from({length: 9}, (_, i) => <ellipse key={i} cx={Math.cos(i * 1.7) * (90 + rnd(i, 21) * 200)} cy={Math.sin(i * 1.7) * (90 + rnd(i, 21) * 200)} rx={40} ry={22} fill="url(#enGAce)" opacity={0.42 * brillo} />)}
        {Array.from({length: 16}, (_, i) => <ellipse key={`b${i}`} cx={Math.cos(i * 2.3) * (60 + rnd(i, 22) * 260)} cy={Math.sin(i * 2.3) * (60 + rnd(i, 22) * 260)} rx={10} ry={5} fill="#fff" opacity={0.75 * brillo} transform={`rotate(-35 ${Math.cos(i * 2.3) * (60 + rnd(i, 22) * 260)} ${Math.sin(i * 2.3) * (60 + rnd(i, 22) * 260)})`} />)}
      </g>
    ) : null}
  </g>
);

// Plato de lado (3/4) con montón de ensalada
const PlatoLado: React.FC<{t: number; x: number; y: number; s?: number; brillo?: number; seco?: number}> = ({t, x, y, s = 1, brillo = 0, seco = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <Sombra x={0} y={60} rx={440} ry={70} />
    <g filter="url(#enVPlato)"><ellipse cx={0} cy={20} rx={420} ry={110} fill="#E2DACB" /><ellipse cx={0} cy={0} rx={420} ry={100} fill="url(#enGPlato)" /></g>
    <g filter="url(#vHoja)">{[-260, -150, -40, 70, 180, 260].map((xx, i) => <path key={i} d={HOJA} fill="url(#enGEsp)" transform={`translate(${xx} ${-50 - (i % 2) * 40}) rotate(${-60 + i * 24}) scale(0.62 0.42)`} />)}</g>
    {Array.from({length: 22}, (_, i) => <path key={i} d={`M${-200 + rnd(i, 31) * 400} ${-40 - rnd(i, 32) * 120} q${20 + rnd(i, 33) * 30} ${-10} ${50 + rnd(i, 34) * 30} ${10 + rnd(i, 35) * 20}`} stroke={i % 3 ? '#F58A1F' : '#FFB04A'} strokeWidth={9} fill="none" strokeLinecap="round" />)}
    <g filter="url(#enVTom)">{[-170, 30, 200].map((xx, i) => <g key={i} transform={`translate(${xx} ${-70 - (i % 2) * 50}) rotate(${i * 30})`}><ellipse rx={56} ry={40} fill="#B8240F" /><ellipse rx={48} ry={33} fill="url(#enGTomIn)" /></g>)}</g>
    {seco > 0 ? <g><ellipse cy={-60} rx={380} ry={170} fill="#8A8A8A" style={{mixBlendMode: 'saturation'}} opacity={seco * 0.8} /><ellipse cy={-60} rx={380} ry={170} fill="#EDE6D6" opacity={seco * 0.3} /></g> : null}
    {brillo > 0 ? Array.from({length: 12}, (_, i) => <ellipse key={i} cx={-250 + rnd(i, 41) * 500} cy={-30 - rnd(i, 42) * 150} rx={12} ry={6} fill="#fff" opacity={0.8 * brillo} />) : null}
  </g>
);

// Parada de autobús con cartel redondo (zanahoria dibujada) y reloj
const Parada: React.FC<{t: number; x: number; y: number; s?: number; vacia?: number; reloj?: number; parpadeo?: number}> = ({t, x, y, s = 1, vacia = 0, reloj = 0, parpadeo = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <Sombra x={0} y={4} rx={90} ry={16} />
    <rect x={-9} y={-420} width={18} height={424} rx={8} fill="#5A6A70" />
    <rect x={-4} y={-420} width={5} height={420} fill="#A8B8C0" />
    <g transform="translate(0 -440)" opacity={1 - parpadeo * 0.7}>
      <circle r={72} fill="#2F9468" stroke="#E8F4EC" strokeWidth={10} />
      <circle r={48} fill="#FFF8EC" />
      <path d="M-14 -24 C-6 -28 6 -28 14 -24 C16 -6 6 16 0 30 C-6 16 -16 -6 -14 -24 Z" fill="#F58A1F" />
      <path d="M0 -26 L-8 -40 M0 -26 L8 -40 M0 -26 L0 -42" stroke="#3E9A3A" strokeWidth={5} strokeLinecap="round" />
      {vacia > 0 ? <path d="M-50 -50 L50 50" stroke="#D9402A" strokeWidth={12} strokeLinecap="round" opacity={vacia} /> : null}
    </g>
    <g transform="translate(0 -260)">
      <circle r={34} fill="#FFF8EC" stroke="#3A4A50" strokeWidth={6} />
      <line x1={0} y1={0} x2={Math.sin(t * reloj * 6) * 22} y2={-Math.cos(t * reloj * 6) * 22} stroke="#2A1710" strokeWidth={5} strokeLinecap="round" />
      <line x1={0} y1={0} x2={Math.sin(t * reloj * 0.5 + 1) * 15} y2={-Math.cos(t * reloj * 0.5 + 1) * 15} stroke="#2A1710" strokeWidth={6} strokeLinecap="round" />
    </g>
  </g>
);

// Persona de medio cuerpo (una cabeza, dos brazos). mI/mD = posición de la mano izquierda/derecha (de la imagen), relativas al centro del pecho.
const Persona: React.FC<{t: number; x: number; y: number; s?: number; boca?: Boca; mx?: number; my?: number; mI: {x: number; y: number}; mD: {x: number; y: number}; ceja?: number; sudor?: number; botellaD?: number; nivelBot?: number; ojosTapa?: number}> = ({t, x, y, s = 1, boca = 'feliz', mx = 0, my = 0, mI, mD, ceja = 0, sudor = 0, botellaD, nivelBot = 0.7}) => {
  const hI = {x: -150, y: -150}, hD = {x: 150, y: -150};
  const codo = (h: {x: number; y: number}, m: {x: number; y: number}, l: number) => ({x: (h.x + m.x) / 2 + l * 70, y: Math.max(h.y, m.y) + 60});
  const cI = codo(hI, mI, -1), cD = codo(hD, mD, 1);
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M-170 -150 C-200 -60 -200 120 -190 260 L190 260 C200 120 200 -60 170 -150 C110 -190 -110 -190 -170 -150 Z" fill="url(#enLJersey)" />
      <path d="M-60 -178 Q0 -130 60 -178" stroke="#16463E" strokeWidth={10} fill="none" />
      <rect x={-40} y={-240} width={80} height={80} rx={30} fill="#D9966A" />
      <g filter="url(#enVPiel)"><ellipse cx={0} cy={-340} rx={118} ry={128} fill="url(#enGPiel)" /><ellipse cx={-118} cy={-330} rx={18} ry={28} fill="#E09A70" /><ellipse cx={118} cy={-330} rx={18} ry={28} fill="#E09A70" /></g>
      <path d="M-124 -360 C-130 -470 -40 -490 10 -480 C90 -478 136 -430 124 -350 C110 -400 60 -420 0 -418 C-60 -416 -100 -400 -124 -360 Z" fill="#3A2418" />
      <Cara t={t} x={0} y={-345} s={0.55} sep={72} mx={mx} my={my} boca={boca} />
      <path d={`M-62 ${-392 - ceja * 18} Q-40 ${-404 - ceja * 26} -18 ${-394 - ceja * 8}`} stroke="#3A2418" strokeWidth={8} fill="none" strokeLinecap="round" />
      <path d="M18 -394 Q40 -402 62 -392" stroke="#3A2418" strokeWidth={8} fill="none" strokeLinecap="round" />
      {sudor > 0 ? <path d="M104 -420 C112 -404 118 -396 118 -388 C118 -378 110 -374 104 -374 C98 -374 90 -378 90 -388 C90 -396 96 -404 104 -420 Z" fill="#9FE0FF" stroke="#3A7A9A" strokeWidth={3} opacity={sudor} transform={`translate(0 ${((t * 40) % 30) * sudor})`} /> : null}
      {botellaD !== undefined ? <Botella x={mD.x + 10} y={mD.y - 40} s={0.5} r={botellaD} nivel={nivelBot} /> : null}
      <path d={`M${hI.x} ${hI.y} Q${cI.x} ${cI.y} ${mI.x} ${mI.y}`} stroke="#2E7A6C" strokeWidth={62} fill="none" strokeLinecap="round" />
      <path d={`M${hD.x} ${hD.y} Q${cD.x} ${cD.y} ${mD.x} ${mD.y}`} stroke="#2E7A6C" strokeWidth={62} fill="none" strokeLinecap="round" />
      <circle cx={mI.x} cy={mI.y} r={34} fill="url(#enGPiel)" />
      <circle cx={mD.x} cy={mD.y} r={34} fill="url(#enGPiel)" />
    </g>
  );
};

// ─────────── fondos ───────────
// Mesa de madera vista desde arriba, con mantel, rayo de ventana y motas
const MesaArriba: React.FC<{t: number; tono?: 'clara' | 'azul'}> = ({t, tono = 'clara'}) => (
  <g>
    <rect x={-400} y={-400} width={1900} height={2800} fill="url(#gMesa)" />
    <rect x={-400} y={-400} width={1900} height={2800} fill="#fff" filter="url(#madera)" opacity={0.55} />
    {Array.from({length: 9}, (_, i) => <rect key={i} x={-400} y={-200 + i * 280} width={1900} height={5} fill="#7A4A22" opacity={0.35} />)}
    <g transform="rotate(-8 540 960)">
      <rect x={-300} y={1480} width={1700} height={420} fill={tono === 'azul' ? '#3A6AA8' : '#C8503A'} opacity={0.9} />
      {Array.from({length: 18}, (_, i) => <rect key={i} x={-300 + i * 100} y={1480} width={50} height={420} fill="#FFF4E0" opacity={0.35} />)}
      {Array.from({length: 4}, (_, i) => <rect key={`h${i}`} x={-300} y={1480 + i * 105} width={1700} height={52} fill="#FFF4E0" opacity={0.25} />)}
    </g>
    <path d={`M${-200 + Math.sin(t * 0.4) * 20} -200 L700 -200 L1500 1500 L500 1700 Z`} fill="url(#enGLuzR)" opacity={0.5} />
    {Array.from({length: 14}, (_, i) => <circle key={i} cx={rnd(i, 51) * 1080 + Math.sin(t * 0.7 + i) * 26} cy={((rnd(i, 52) * 1500 + t * (10 + rnd(i, 53) * 14)) % 1500) + 400} r={3 + rnd(i, 54) * 4} fill="#FFF6D8" opacity={0.35} />)}
    <rect x={-400} y={-400} width={1900} height={1100} fill="url(#enLTopV)" />
  </g>
);

// Cocina de frente: azulejos con junta, ventana con luz, encimera de madera. noche: lámpara única
const Cocina: React.FC<{t: number; noche?: number; encimera?: number; azul?: boolean}> = ({t, noche = 0, encimera = 1380, azul = false}) => (
  <g>
    <rect x={-400} y={-400} width={1900} height={2800} fill={azul ? 'url(#enLDia)' : 'url(#enLCalido)'} />
    <g opacity={0.5}>
      {Array.from({length: 13}, (_, i) => <line key={i} x1={-300 + i * 120} y1={-300} x2={-300 + i * 120} y2={encimera} stroke="#FFF4E6" strokeWidth={4} opacity={0.5} />)}
      {Array.from({length: 16}, (_, i) => <line key={`h${i}`} x1={-400} y1={-200 + i * 110} x2={1500} y2={-200 + i * 110} stroke="#FFF4E6" strokeWidth={4} opacity={0.5} />)}
      {Array.from({length: 12}, (_, i) => <rect key={`b${i}`} x={-290 + (i % 6) * 240} y={500 + Math.floor(i / 6) * 330} width={46} height={10} rx={5} fill="#fff" opacity={0.6} />)}
    </g>
    <g filter="url(#b8)">
      <rect x={640} y={430} width={340} height={480} rx={22} fill={noche > 0.5 ? '#14204A' : '#FFF8DC'} opacity={0.9} />
      <rect x={802} y={430} width={16} height={480} fill="#7A4A2A" opacity={0.6} /><rect x={640} y={662} width={340} height={16} fill="#7A4A2A" opacity={0.6} />
      {noche > 0.5 ? <circle cx={720} cy={520} r={30} fill="#FFF6D8" opacity={0.8} /> : null}
    </g>
    {noche < 0.5 ? <path d={`M640 430 L980 430 L${700 + Math.sin(t * 0.5) * 10} ${encimera + 300} L${200 + Math.sin(t * 0.5) * 10} ${encimera + 300} Z`} fill="url(#enGLuzR)" opacity={0.55} /> : null}
    <g transform="translate(150 1240)">
      <path d="M-70 -10 L70 -10 L54 140 L-54 140 Z" fill="#C8643A" />
      {Array.from({length: 7}, (_, i) => <ellipse key={i} cx={-40 + i * 13 + Math.sin(t * 1.4 + i) * 4} cy={-40 - (i % 3) * 40} rx={26} ry={16} fill={i % 2 ? '#4C9A40' : '#6CB850'} transform={`rotate(${i * 30 - 90} ${-40 + i * 13} ${-40 - (i % 3) * 40})`} />)}
    </g>
    <rect x={-400} y={encimera} width={1900} height={1200} fill="url(#gTabla)" />
    <rect x={-400} y={encimera} width={1900} height={1200} fill="#fff" filter="url(#madera)" opacity={0.5} />
    <rect x={-400} y={encimera - 8} width={1900} height={22} fill="#FFE6C0" opacity={0.6} />
    {noche > 0 ? <rect x={-400} y={-400} width={1900} height={2800} fill="#08102A" opacity={noche * 0.62} /> : null}
    {noche > 0 ? (
      <g>
        <path d="M540 380 L540 470" stroke="#2A2A2A" strokeWidth={6} />
        <path d="M460 520 Q540 450 620 520 Z" fill="#E8B04A" />
        <path d="M470 520 L180 1700 L900 1700 L610 520 Z" fill="url(#enGLuzR)" opacity={0.6 * noche} />
        <ellipse cx={540} cy={1360} rx={420} ry={140} fill="url(#enGLuzR)" opacity={0.5 * noche} />
      </g>
    ) : null}
    {Array.from({length: 10}, (_, i) => <circle key={i} cx={rnd(i, 61) * 1080 + Math.sin(t * 0.6 + i) * 30} cy={500 + ((rnd(i, 62) * 900 - t * (12 + rnd(i, 63) * 14)) % 900 + 900) % 900} r={3 + rnd(i, 64) * 4} fill="#FFF0C8" opacity={0.35} />)}
    <rect x={-400} y={-400} width={1900} height={1100} fill="url(#enLTopV)" />
  </g>
);

// Intestino por dentro: pliegues lejanos, túnel iluminado, vellosidades abajo que se mecen
const Intestino: React.FC<{t: number; suelo?: number; hueco?: number}> = ({t, suelo = 1380, hueco = 0}) => (
  <g>
    <rect x={-400} y={-400} width={1900} height={2800} fill="url(#enLIntest)" />
    {Array.from({length: 7}, (_, i) => <path key={i} d={`M-400 ${560 + i * 110} Q0 ${520 + i * 110 + Math.sin(t * 0.8 + i) * 16} 540 ${560 + i * 110} T1500 ${560 + i * 110}`} stroke="#FFB8C4" strokeWidth={18} fill="none" opacity={0.08 + i * 0.012} />)}
    <ellipse cx={540} cy={960} rx={800} ry={260} fill="url(#enGRosa)" opacity={0.7} />
    {Array.from({length: 16}, (_, i) => <circle key={i} cx={((rnd(i, 71) * 1400 + t * (30 + rnd(i, 72) * 40)) % 1400) - 160} cy={560 + rnd(i, 73) * 800} r={5 + rnd(i, 74) * 10} fill="#FFE0E6" opacity={0.25} />)}
    <rect x={-400} y={suelo} width={1900} height={1200} fill="#B83A58" />
    <g>
      {Array.from({length: 15}, (_, i) => {
        const xx = -60 + i * 85, h = 170 + rnd(i, 75) * 70, sw = Math.sin(t * 1.6 + i * 0.7) * 5;
        const fuera = hueco > 0 && Math.abs(xx - 640) < 150 * hueco ? (xx < 640 ? -1 : 1) * 90 * hueco : 0;
        return <g key={i} transform={`translate(${xx + fuera} ${suelo + 20}) rotate(${sw + fuera * 0.2})`}><rect x={-36} y={-h} width={72} height={h + 40} rx={36} fill="url(#enLVello)" /><rect x={-22} y={-h + 16} width={12} height={h - 30} rx={6} fill="#fff" opacity={0.25} /></g>;
      })}
    </g>
    {hueco > 0 ? <ellipse cx={640} cy={suelo + 60} rx={130 * hueco} ry={50 * hueco} fill="#5A0C24" /> : null}
    {/* bajo la pared: vaso linfático y vaso sanguíneo con glóbulos */}
    <path d={`M-400 ${suelo + 150} Q540 ${suelo + 120} 1500 ${suelo + 160}`} stroke="#F6E2A0" strokeWidth={34} fill="none" opacity={0.7} />
    <path d={`M-400 ${suelo + 150} Q540 ${suelo + 120} 1500 ${suelo + 160}`} stroke="#FFF6D0" strokeWidth={8} fill="none" opacity={0.6} strokeDasharray="20 30" strokeDashoffset={-t * 60} />
    <rect x={-400} y={suelo + 220} width={1900} height={170} rx={60} fill="#7A0E22" />
    <rect x={-400} y={suelo + 236} width={1900} height={138} rx={50} fill="#C8203C" />
    {Array.from({length: 12}, (_, i) => {
      const xx = ((rnd(i, 77) * 1500 + t * 160) % 1500) - 200, yy = suelo + 270 + rnd(i, 78) * 70;
      return <g key={`g${i}`} transform={`translate(${xx} ${yy}) rotate(${Math.sin(t + i) * 25})`}><ellipse rx={38} ry={24} fill="#FF5A72" /><ellipse rx={18} ry={9} fill="#B01830" /></g>;
    })}
    <rect x={-400} y={suelo + 236} width={1900} height={20} fill="#fff" opacity={0.18} />
    <rect x={-400} y={-400} width={1900} height={1100} fill="url(#enLTopV)" />
  </g>
);

// Fondo verde azulado con halo cálido detrás del protagonista
const Teal: React.FC<{t: number; hx?: number; hy?: number}> = ({t, hx = 540, hy = 1000}) => (
  <g>
    <rect x={-400} y={-400} width={1900} height={2800} fill="url(#enLTeal)" />
    <ellipse cx={hx} cy={hy} rx={620} ry={620} fill="url(#enGHalo)" opacity={0.55} />
    {Array.from({length: 12}, (_, i) => <circle key={i} cx={rnd(i, 81) * 1200 - 60 + Math.sin(t * 0.5 + i) * 20} cy={480 + rnd(i, 82) * 1200 + Math.cos(t * 0.6 + i) * 16} r={40 + rnd(i, 83) * 70} fill="url(#gBok)" opacity={0.18} />)}
    {Array.from({length: 14}, (_, i) => <circle key={`m${i}`} cx={rnd(i, 84) * 1080} cy={500 + ((rnd(i, 85) * 1200 - t * 20) % 1200 + 1200) % 1200} r={3 + rnd(i, 86) * 4} fill="#E8FFF4" opacity={0.3} />)}
    <rect x={-400} y={-400} width={1900} height={1100} fill="url(#enLTopV)" />
  </g>
);

// ═══════════════ ESCENAS ═══════════════
// Confeti de verduras que flota por los bordes
const Confeti: React.FC<{t: number; n?: number; seed?: number}> = ({t, n = 9, seed = 1}) => (
  <g>
    {Array.from({length: n}, (_, i) => {
      const lado = i % 2 ? 1 : -1, x = lado > 0 ? 960 + rnd(i, seed) * 120 : 120 - rnd(i, seed) * 120, y = 520 + ((rnd(i, seed + 1) * 1100 + t * (40 + rnd(i, seed + 2) * 50)) % 1100), r = t * 60 * lado + i * 40;
      const tipo = i % 3;
      return tipo === 0 ? <Rodaja key={i} t={t} x={x} y={y} s={0.45} r={r} vol={false} /> : tipo === 1 ? <Cherry key={i} t={t} x={x} y={y} s={0.4} r={r} cara={false} vol={false} /> : <Hoja key={i} t={t} x={x} y={y} s={0.3} r={r} vol={false} />;
    })}
  </g>
);

// Escena del gancho, reutilizable en el cierre (fin = ya todo brillante)
const GanchoPlano: React.FC<{t: number; d: number; tCol: number; fin?: boolean}> = ({t, d, tCol, fin = false}) => {
  const apaga = fin ? 0 : lerp(0.65, 1, ease(prog(t, tCol - 0.1, tCol + 0.3)));
  const brilla = fin ? 1 : lerp(0.6, 1, ease(prog(t, tCol - 0.1, tCol + 0.3)));
  const tenedor = easeOut(prog(t, 0.25, 0.55));
  const chorro = ease(prog(t, 0, 0.35));
  const z = 1.2 * (fin ? 1 : lerp(1, 1.16, easeIn(prog(t, d - 0.6, d))));
  return (
    <Cam z={z} fx={540} fy={1010} rot={fin ? 0 : -0.6 * t}>
      <MesaArriba t={t} />
      <Confeti t={t} seed={3} />
      {/* tenedor y servilleta */}
      <g transform={`translate(${lerp(-160, 70, tenedor)} 1180) rotate(${8 - tenedor * 8})`} filter="url(#vDuro)">
        <rect x={-18} y={-40} width={36} height={420} rx={16} fill="#C8D0D6" />
        <path d="M-34 -40 L-34 -200 M-12 -40 L-12 -210 M12 -40 L12 -210 M34 -40 L34 -200" stroke="#C8D0D6" strokeWidth={14} strokeLinecap="round" />
        <rect x={-40} y={-60} width={80} height={40} rx={18} fill="#C8D0D6" />
      </g>
      <g clipPath="url(#enCL)"><Ensalada t={t} x={540} y={1040} seco={apaga} /></g>
      <g clipPath="url(#enCR)"><Ensalada t={t} x={540} y={1040} brillo={brilla} /></g>
      {!fin ? <line x1={540} y1={600} x2={540} y2={1480} stroke="#FFF6E0" strokeWidth={8} strokeDasharray="26 18" opacity={0.9} /> : null}
      {/* hilo de aceite que cae sobre la mitad derecha */}
      <Botella x={960} y={700} s={0.75} r={-128} nivel={0.7} />
      <Chorro t={t} x0={803} y0={822} x1={lerp(803, 740, chorro)} y1={lerp(827, 925, chorro)} w={16} />
      {[0, 1, 2].map((i) => { const q = (t * 1.4 + i / 3) % 1; return <ellipse key={i} cx={740} cy={925} rx={20 + q * 80} ry={10 + q * 36} fill="none" stroke="#FFE070" strokeWidth={5} opacity={(1 - q) * chorro} />; })}
      {/* caritas: izquierda apagada mira de reojo, derecha orgullosa */}
      <Rodaja t={t} x={350} y={900} s={1.35} cara boca={fin ? 'risa' : 'triste'} mx={fin ? 0 : 1} my={-0.2} vol={false} />
      {!fin ? <path d="M318 852 Q338 836 358 850" stroke="#1C100B" strokeWidth={7} fill="none" strokeLinecap="round" /> : null}
      <Hoja t={t} x={300} y={1220} s={0.7} r={-20} cara boca={fin ? 'feliz' : 'o'} mx={0.8} vol={false} />
      <Rodaja t={t} x={720} y={1110} s={1.35} cara boca={t > tCol || fin ? 'risa' : 'feliz'} mx={-0.3} my={-0.3} r={Math.sin(t * 5) * 6} />
      <Cherry t={t} x={760} y={1300} s={1.1} boca="feliz" mx={-0.6} r={Math.sin(t * 4) * 5} />
      {!fin ? <g opacity={apaga * 0.6}><circle cx={350} cy={900} r={95} fill="#8A8A8A" style={{mixBlendMode: 'saturation'}} /><circle cx={300} cy={1220} r={120} fill="#8A8A8A" style={{mixBlendMode: 'saturation'}} /></g> : null}
      {[0, 1, 2, 3, 4].map((i) => <Chispa key={i} x={640 + Math.cos(i * 1.3) * 200} y={1040 + Math.sin(i * 1.3) * 260} k={prog(t, tCol + i * 0.05, tCol + 0.45 + i * 0.05)} s={0.7} />)}
      {!fin ? <Rot x={290} y={1450} ax={330} ay={1340} k={prog(t, 0.1, 0.4)}>sin aceite</Rot> : null}
      {!fin ? <Rot x={750} y={1450} ax={740} ay={1360} k={prog(t, 0.3, 0.6)}>con aceite</Rot> : null}
    </Cam>
  );
};

// e0 · «¡Tu ensalada sin aceite casi no te da sus colores!»
const EscGancho: React.FC<E> = ({t, d, c}) => (
  <g>
    <LuzDefs /><EnDefs />
    <GanchoPlano t={t} d={d} tCol={c('colores')} />
    <Vin />
  </g>
);

// Calle a ras de plato: el borde del plato es la acera, hojas gigantes detrás
const CallePlato: React.FC<{t: number; seco?: number}> = ({t, seco = 1}) => (
  <g>
    <Teal t={t} hx={700} hy={800} />
    <g filter="url(#b8)" opacity={0.85}>
      {[-80, 180, 470, 760, 1040].map((xx, i) => <path key={i} d={HOJA} fill={seco > 0.5 ? 'url(#enGEspSeca)' : 'url(#enGEsp)'} transform={`translate(${xx} ${1010 - (i % 2) * 80}) rotate(${-14 + i * 8 + Math.sin(t + i) * 2}) scale(${1.5 + (i % 2) * 0.3} 2.1)`} />)}
      {[90, 640, 930].map((xx, i) => <g key={i} transform={`translate(${xx} ${1220 - i * 20})`}><ellipse rx={110} ry={120} fill="#D9660C" /><ellipse rx={95} ry={104} fill="#F7A040" /></g>)}
    </g>
    <path d="M-400 1330 Q540 1290 1500 1330 L1500 1420 Q540 1380 -400 1420 Z" fill="#FFFFFF" />
    <path d="M-400 1420 Q540 1380 1500 1420 L1500 2400 L-400 2400 Z" fill="#E8E2D6" />
    <path d="M-400 1336 Q540 1296 1500 1336" stroke="#fff" strokeWidth={8} fill="none" opacity={0.9} />
    <rect x={-400} y={1420} width={1900} height={30} fill="#000" opacity={0.08} />
    {/* primer plano: verduras desenfocadas sobre el plato */}
    <g filter="url(#b8)">
      <g transform={`translate(${250 - t * 12} 1640) scale(2.2 1.1)`}><circle r={70} fill="#D9660C" /><circle r={61} fill={seco > 0.5 ? '#D8B898' : '#FFB04A'} /></g>
      <path d={HOJA} fill={seco > 0.5 ? 'url(#enGEspSeca)' : 'url(#enGEsp)'} transform={`translate(${860 - t * 18} 1700) rotate(70) scale(1.0 1.6)`} />
      <g transform={`translate(${560 - t * 15} 1790) scale(1.4 0.9)`}><circle r={72} fill={seco > 0.5 ? '#B89088' : '#E2402A'} /></g>
    </g>
  </g>
);

// e1 · «Verás dónde se quedan, y el arreglo es un chorrito.»
const EscParada: React.FC<E> = ({t, c}) => {
  const tDon = c('dónde'), tArr = c('arreglo'), tCho = c('chorrito');
  const B = t >= tArr;
  const nube = back(prog(t, tDon, tDon + 0.3));
  const cae = prog(t, tCho - 0.35, tCho);
  const salta = t > tCho ? Math.sin(clamp((t - tCho) / 0.4) * Math.PI) * 120 : 0;
  return (
    <g>
      <LuzDefs /><EnDefs />
      <Cam z={B ? lerp(1.7, 1.8, prog(t, tArr, tArr + 1.3)) : lerp(1.45, 1.52, prog(t, 0, tArr))} fx={B ? 680 : lerp(560, 600, prog(t, 0, tArr))} fy={B ? 1190 : 1160}>
        <CallePlato t={t} seco={t > tCho ? 0 : 1} />
        <Parada t={t} x={330} y={1360} s={1.05} reloj={B ? 0.4 : 3} />
        <Gotita t={t} x={530} y={1290 - salta} s={1.5} maleta brazo={t > tCho ? 1 : 0} boca={t > tCho ? 'risa' : t > tDon ? 'triste' : 'o'} mx={t > tCho - 0.4 ? 0 : -0.8} my={t > tCho - 0.4 ? -1 : -0.7} sq={golpe(t, tCho + 0.4, 0.25)} />
        <Cherry t={t} x={760} y={1300} s={0.7} boca={t > tCho ? 'risa' : 'triste'} mx={-0.8} my={-0.3} />
        <Hoja t={t} x={900} y={1220} s={0.42} r={8} cara boca={t > tCho ? 'feliz' : 'o'} mx={-0.8} />
        {nube > 0 && !B ? (
          <g transform={`translate(600 990) scale(${nube})`}>
            <circle cx={-20} cy={40} r={14} fill="#fff" opacity={0.9} /><circle cx={-40} cy={74} r={9} fill="#fff" opacity={0.9} />
            <ellipse rx={110} ry={70} fill="#FFFFFF" />
            <Txt x={0} y={26} s={78} c="#2A1710">¿?</Txt>
          </g>
        ) : null}
        {/* plano 2: la gota de aceite que llega */}
        {B && cae > 0 ? <GotaAceite t={t} x={600} y={lerp(940, 1180, easeIn(cae))} s={lerp(0.6, 0.9, cae)} boca="risa" /> : null}
        {B && t > tCho ? <Chispa x={600} y={1200} k={prog(t, tCho, tCho + 0.4)} s={1.2} c="#FFE070" /> : null}
        {B ? <ellipse cx={600} cy={1300} rx={140 * ease(prog(t, tCho, tCho + 0.3))} ry={24 * ease(prog(t, tCho, tCho + 0.3))} fill="url(#enGAce)" opacity={0.8} /> : null}
      </Cam>
      <Vin />
    </g>
  );
};

// Vaso de agua o de aceite con los pigmentos
const Vaso: React.FC<{t: number; x: number; y: number; aceite?: boolean; brillo?: number; children?: React.ReactNode}> = ({t, x, y, aceite = false, brillo = 0, children}) => (
  <g transform={`translate(${x} ${y})`}>
    <Sombra x={0} y={250} rx={180} ry={26} />
    {brillo > 0 ? <ellipse cx={0} cy={60} rx={260} ry={320} fill="url(#enGHalo)" opacity={brillo} /> : null}
    <path d="M-150 -220 L150 -220 L124 240 Q120 252 106 252 L-106 252 Q-120 252 -124 240 Z" fill="#E8F4F0" opacity={0.25} />
    <path d={`M-142 -100 Q0 ${-90 + Math.sin(t * 3) * 6} 142 -100 L124 240 Q120 252 106 252 L-106 252 Q-120 252 -124 240 Z`} fill={aceite ? 'url(#enLAceV)' : 'url(#enLAgua)'} opacity={0.9} />
    {children}
    <path d="M-150 -220 L150 -220 L124 240 Q120 252 106 252 L-106 252 Q-120 252 -124 240 Z" fill="url(#enLVidrio)" stroke="#E8FFF8" strokeWidth={6} />
    <ellipse cx={0} cy={-220} rx={150} ry={18} fill="none" stroke="#E8FFF8" strokeWidth={5} />
    <path d="M-118 -180 L-100 200" stroke="#fff" strokeWidth={12} opacity={0.4} strokeLinecap="round" />
  </g>
);

// e2 · «Zanahoria y tomate guardan pigmentos que se disuelven en grasa, no en agua.»
const EscPigmentos: React.FC<E> = ({t, c}) => {
  const tTom = c('tomate'), tPig = c('pigmentos'), tDis = c('disuelven'), tGra = c('grasa'), tAgu = c('agua');
  const B = t >= tDis;
  const sale = easeOut(prog(t, tPig - 0.1, tPig + 0.5));
  if (!B) {
    return (
      <g>
        <LuzDefs /><EnDefs />
        <Cam z={lerp(1.08, 0.98, ease(prog(t, 0, tDis)))} fx={540} fy={1040}>
          <Teal t={t} hx={540} hy={980} />
          <Zanahoria t={t} x={540} y={1060} s={1.45} r={-6 + Math.sin(t * 2) * 2} corte boca={t > tPig ? 'risa' : 'feliz'} mx={0} my={-0.4} />
          <g transform={`translate(${lerp(-200, 180, back(prog(t, tTom - 0.2, tTom + 0.15)))} 1360)`}><TomateCorte t={t} x={0} y={0} s={0.95} r={-10} boca="feliz" mx={0.6} /></g>
          <Hoja t={t} x={900} y={1250} s={0.9} r={14 + Math.sin(t * 2.2) * 3} cara boca="feliz" mx={-0.6} />
          <g filter="url(#enVGota)">
            {Array.from({length: 12}, (_, i) => {
              const fuente = i % 3 === 0 ? {x: 540, y: 980} : i % 3 === 1 ? {x: 180, y: 1360} : {x: 900, y: 1250};
              const a = -Math.PI / 2 + (rnd(i, 91) - 0.5) * 2.4, dist = 220 + rnd(i, 92) * 180;
              const col: C3 = i % 3 === 0 ? 'zan' : i % 3 === 1 ? 'tom' : 'esp';
              return sale > 0 ? <Gotita key={i} t={t} x={fuente.x + Math.cos(a) * dist * sale} y={fuente.y + Math.sin(a) * dist * sale + Math.sin(t * 4 + i) * 8} s={0.62 * sale} c={col} boca="risa" vol={false} r={Math.sin(t * 3 + i) * 10} /> : null;
            })}
          </g>
          {sale > 0 ? <Rot x={540} y={640} ax={540} ay={760} k={prog(t, tPig, tPig + 0.3)}>pigmentos</Rot> : null}
        </Cam>
        <Vin />
      </g>
    );
  }
  const cae = easeIn(prog(t, tDis, tGra));
  const funde = ease(prog(t, tGra, tGra + 0.5));
  const flota = t > tAgu - 0.3;
  return (
    <g>
      <LuzDefs /><EnDefs />
      <Cam z={lerp(1.14, 1.22, prog(t, tDis, tDis + 1.7))} fx={540} fy={1110}>
        <Cocina t={t} encimera={1400} azul />
        <Vaso t={t} x={310} y={1150}>
          <g filter="url(#enVGota)">
            {[0, 1, 2].map((i) => {
              const yy = lerp(560, -150 + Math.sin(t * 6 + i) * 6 - golpe(t, tAgu, 0.3) * 30, cae);
              return <Gotita key={i} t={t} x={-70 + i * 70} y={yy} s={0.55} c={(['zan', 'tom', 'esp'] as C3[])[i]} boca={flota ? 'triste' : 'o'} vol={false} mx={0} my={1} />;
            })}
          </g>
        </Vaso>
        <Vaso t={t} x={770} y={1150} aceite brillo={golpe(t, tGra, 0.8) * 0.9 + funde * 0.3}>
          <ellipse cx={0} cy={80} rx={120 * funde} ry={150 * funde} fill="#F58A1F" opacity={0.45 * funde} />
          <g filter="url(#enVGota)">
            {[0, 1, 2].map((i) => {
              const yy = lerp(-560, 20 + i * 60 + Math.sin(t * 2 + i) * 20, cae);
              return <Gotita key={i} t={t} x={-60 + i * 60} y={yy} s={0.55} c={(['zan', 'tom', 'esp'] as C3[])[i]} boca="risa" vol={false} o={1 - funde * 0.55} r={t * 40 * (i - 1)} />;
            })}
          </g>
        </Vaso>
        <Rot x={310} y={770} ax={310} ay={900} k={prog(t, tAgu - 0.6, tAgu - 0.3)}>agua</Rot>
        <Rot x={770} y={770} ax={770} ay={900} k={prog(t, tGra - 0.1, tGra + 0.2)}>aceite</Rot>
        <Zanahoria t={t} x={1010} y={1480} s={0.75} r={-18} boca={t > tAgu ? 'o' : 'risa'} mx={-1} my={0} />
        <Cherry t={t} x={70} y={1480} s={0.9} boca={t > tAgu ? 'triste' : 'feliz'} mx={1} my={-0.4} />
      </Cam>
      <Vin />
    </g>
  );
};

// e3 · «Entonces, ¿cómo cruzan tu intestino sin ella?»
const EscMuro: React.FC<E> = ({t, d, c}) => {
  const tCru = c('cruzan'), tInt = c('intestino'), tSin = c('sin');
  const llega = easeOut(prog(t, 0, 0.55));
  const zx = lerp(-120, 470, llega);
  const preg = back(prog(t, tCru - 0.05, tCru + 0.25));
  const viento = prog(t, tSin, tSin + 0.4);
  const sacude = golpe(t, tCru, 0.3);
  return (
    <g>
      <LuzDefs /><EnDefs />
      <Cam z={lerp(1.28, 1.4, ease(prog(t, 0, d)))} fx={lerp(520, 560, prog(t, 0, d))} fy={1200} rot={sacude * 1.2}>
        <Intestino t={t} suelo={1400} />
        {/* túnel iluminado por donde llega */}
        <path d="M-400 880 Q540 820 1500 880 L1500 1080 Q540 1020 -400 1080 Z" fill="#FFE0E6" opacity={0.18} />
        <Parada t={t} x={760} y={1420} s={1.0} vacia={1} />
        {[0, 1, 2, 3].map((i) => <path key={i} d={`M${zx - 140 - i * 60} ${1180 + i * 30} h${-80 - i * 20}`} stroke="#FFE8EC" strokeWidth={8} strokeLinecap="round" opacity={(1 - llega) * 0.8} />)}
        <Gotita t={t} x={zx} y={1250} s={1.45} maleta r={(1 - llega) * -18 + viento * Math.sin(t * 20) * 4} sq={golpe(t, 0.55, 0.3)} boca={t > tCru ? 'o' : 'feliz'} mx={t > 0.6 ? 0.8 : 1} my={t > 0.6 ? -0.4 : 0} />
        <Cherry t={t} x={300} y={1340} s={0.55} boca="o" mx={0.8} my={-0.5} vol={false} />
        <Gotita t={t} x={250} y={1170} s={0.9} c="tom" boca="o" mx={1} my={-0.3} />
        <Gotita t={t} x={880} y={1310} s={0.9} c="esp" boca="o" mx={-1} my={-0.3} />
        {preg > 0 ? (
          <g transform={`translate(${zx + 40} 980) scale(${preg}) rotate(${Math.sin(t * 6) * 5})`}>
            <circle r={110} fill="#FFF6E8" />
            <Txt x={0} y={58} s={170} c="#D9402A">?</Txt>
          </g>
        ) : null}
        {viento > 0 ? [0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${1100 - viento * 900 - i * 40} ${1100 + i * 50} q-60 -20 -120 0 t-120 0`} stroke="#fff" strokeWidth={7} fill="none" strokeLinecap="round" opacity={0.6 * (1 - viento)} />) : null}
        <g transform={`translate(${lerp(1220, 1020, ease(prog(t, d - 0.45, d)))} 1150)`}><Bilis t={t} x={0} y={0} s={1.1} boca="feliz" mx={-1} /></g>
        <Rot x={280} y={1560} ax={330} ay={1440} k={prog(t, tInt - 0.1, tInt + 0.2)}>intestino</Rot>
      </Cam>
      <Vin />
    </g>
  );
};

// e4 · «La bilis parte la grasa en burbujas diminutas.»
const EscBilis: React.FC<E> = ({t, d, c}) => {
  const tBil = c('bilis'), tPar = c('parte'), tBur = c('burbujas'), tDim = c('diminutas');
  const rompe = t > tPar + 0.12;
  const abre = easeOut(prog(t, tPar + 0.12, tPar + 0.45));
  const fila = ease(prog(t, tBur - 0.1, tBur + 0.35));
  const mengua = lerp(1, 0.72, ease(prog(t, tDim - 0.05, tDim + 0.3)));
  const z = lerp(1.18, 1.22, prog(t, 0, tPar)) + 0.1 * easeOut(prog(t, tPar, tPar + 0.2));
  const chefs = [{x: 250, y: 860, s: 1.0}, {x: 840, y: 870, s: 1.25}, {x: 200, y: 1290, s: 0.85}, {x: 880, y: 1300, s: 1.05}];
  return (
    <g>
      <LuzDefs /><EnDefs />
      <Cam z={z} fx={540} fy={1110}>
        <Intestino t={t} suelo={1470} />
        {!rompe ? (
          <g transform={`translate(540 1040) scale(${1 + golpe(t, tPar, 0.15) * 0.06})`}>
            <ellipse rx={260} ry={60} cy={250} fill="#000" opacity={0.15} />
            <g filter="url(#enVGota)"><path d={GOTA} fill="url(#enGAce)" transform="scale(4.2 3.6)" /></g>
            <path d="M-110 -20 C-120 -70 -80 -120 -50 -140" stroke="#fff" strokeWidth={22} fill="none" opacity={0.7} strokeLinecap="round" />
            <Cara t={t} y={70} s={1.0} sep={70} boca={t > tPar - 0.2 ? 'o' : 'feliz'} mx={t > tPar - 0.2 ? 0.8 : 0} my={-0.6} />
          </g>
        ) : null}
        <Chispa x={540} y={1040} k={prog(t, tPar + 0.05, tPar + 0.5)} s={2.6} c="#FFF3A0" />
        {rompe ? (
          <g filter="url(#enVGota)">
            {Array.from({length: 10}, (_, i) => {
              const a = (i / 10) * Math.PI * 2;
              const p0 = {x: 540 + Math.cos(a) * 240 * abre, y: 1040 + Math.sin(a) * 240 * abre};
              const p1 = {x: 220 + (i % 5) * 160, y: 880 + Math.floor(i / 5) * 180};
              return <circle key={i} cx={lerp(p0.x, p1.x, fila)} cy={lerp(p0.y, p1.y, fila) + Math.sin(t * 4 + i) * 6} r={70 * back(abre) * mengua} fill="url(#enGBurb)" stroke="#FFE7A0" strokeWidth={4} />;
            })}
          </g>
        ) : null}
        {rompe ? Array.from({length: 10}, (_, i) => {
          const a = (i / 10) * Math.PI * 2;
          const xx = lerp(540 + Math.cos(a) * 240 * abre, 220 + (i % 5) * 160, fila), yy = lerp(1040 + Math.sin(a) * 240 * abre, 880 + Math.floor(i / 5) * 180, fila) + Math.sin(t * 4 + i) * 6;
          return <path key={i} d={`M${xx - 34 * mengua} ${yy - 18 * mengua} Q${xx - 20 * mengua} ${yy - 46 * mengua} ${xx + 8 * mengua} ${yy - 48 * mengua}`} stroke="#fff" strokeWidth={8} fill="none" opacity={0.75 * abre} strokeLinecap="round" />;
        }) : null}
        {chefs.map((ch, i) => (
          <Bilis key={i} t={t + i * 0.4} x={ch.x + Math.sin(t * 3 + i) * 8 + (rompe ? (ch.x < 540 ? -40 : 40) * abre : 0)} y={ch.y + (rompe ? -fila * 40 : 0)} s={ch.s} r={Math.sin(t * 2.5 + i) * 6} boca={rompe ? 'risa' : 'feliz'} mx={ch.x < 540 ? 1 : -1} my={ch.y < 1000 ? 0.6 : -0.6} tijera={i === 1 ? prog(t, tPar - 0.25, tPar) : -1} />
        ))}
        <Gotita t={t} x={540} y={1420} s={1.1} maleta boca={rompe ? 'o' : 'feliz'} mx={0} my={-1} sq={golpe(t, tPar + 0.15, 0.3)} />
        <Rot x={420} y={760} ax={270} ay={840} k={prog(t, tBil - 0.05, tBil + 0.25)}>bilis</Rot>
      </Cam>
      <Vin />
    </g>
  );
};

// e5 · «Los pigmentos se suben a ellas como a un autobús.»
const EscSuben: React.FC<E> = ({t, d, c}) => {
  const tSub = c('suben'), tEll = c('ellas'), tAut = c('autobús');
  const buses = [{x: 400, c: 'zan' as C3, t0: tSub - 0.1, col: '#F7901F'}, {x: 640, c: 'tom' as C3, t0: tSub + 0.1, col: '#E2402A'}, {x: 880, c: 'esp' as C3, t0: tEll + 0.08, col: '#3E9A3E'}];
  const arranca = easeIn(prog(t, tAut + 0.05, d + 0.2));
  return (
    <g>
      <LuzDefs /><EnDefs />
      <Cam z={lerp(1.32, 1.2, ease(prog(t, 0, d)))} fx={570} fy={1170}>
        <Intestino t={t} suelo={1430} hueco={ease(prog(t, tAut - 0.1, tAut + 0.3))} />
        <Parada t={t} x={170} y={1440} s={1.15} />
        {buses.map((b, i) => {
          const sube = prog(t, b.t0, b.t0 + 0.3);
          const dentro = sube >= 1;
          const bx = b.x + arranca * (640 - b.x) * 0.6 + arranca * 60, by = 1150 + arranca * 380;
          const p0 = {x: 200 + i * 40, y: 1360}, p1 = {x: bx, y: by + 10};
          const px = lerp(p0.x, p1.x, sube), py = lerp(p0.y, p1.y, sube) - Math.sin(sube * Math.PI) * 220;
          return (
            <g key={i}>
              <Burbuja t={t} x={bx} y={by} s={1 - arranca * 0.5} faro={prog(t, tAut, tAut + 0.15)} puerta={dentro ? 0 : 1} lleno={b.col} llena={ease(prog(t, b.t0 + 0.3, b.t0 + 0.6))}>
                {dentro ? <Gotita t={t} x={0} y={10} s={0.85} c={b.c} maleta={i === 0} boca="risa" vol={false} brazo={golpe(t, tAut, 0.6)} /> : null}
              </Burbuja>
              {!dentro ? <Gotita t={t} x={px} y={py} s={i === 0 ? 1.1 : 0.9} c={b.c} maleta={i === 0} boca={sube > 0 ? 'risa' : 'feliz'} mx={1} my={-0.5} brazo={sube > 0 ? 1 : 0} /> : null}
            </g>
          );
        })}
        {/* el que llega tarde */}
        <Gotita t={t} x={lerp(-120, 360, prog(t, tAut - 0.2, d))} y={1350 - Math.abs(Math.sin(t * 14)) * 30} s={0.75} boca="o" brazo={1} mx={1} r={12} />
        <Rot x={600} y={840} ax={420} ay={1040} k={prog(t, 0.05, 0.3)}>burbuja</Rot>
      </Cam>
      <Vin />
    </g>
  );
};

// Bote de aderezo blanco
const Aderezo: React.FC<{x: number; y: number; s?: number; r?: number}> = ({x, y, s = 1, r = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <Sombra x={0} y={150} rx={110} ry={18} />
    <g filter="url(#vDuro)">
      <path d="M-90 -100 Q-90 -140 -40 -150 L-30 -210 L30 -210 L40 -150 Q90 -140 90 -100 L90 130 Q90 150 70 150 L-70 150 Q-90 150 -90 130 Z" fill="#F4F0E6" />
      <rect x={-34} y={-250} width={68} height={44} rx={10} fill="#D9402A" />
    </g>
    <rect x={-78} y={-60} width={156} height={130} rx={12} fill="#E8E2D2" />
    <circle cx={0} cy={6} r={40} fill="none" stroke="#D9402A" strokeWidth={9} />
    <path d="M-10 -10 C-2 2 4 8 4 14 C4 22 -2 26 -10 26 C-18 26 -24 22 -24 14 C-24 8 -18 2 -10 -10 Z" fill="#F2C040" transform="translate(10 -6)" />
    <path d="M-28 -22 L28 34" stroke="#D9402A" strokeWidth={9} strokeLinecap="round" />
  </g>
);

// Monigote del estudio (persona sencilla, sin rasgos)
const Monigote: React.FC<{x: number; y: number; s?: number; salto?: number}> = ({x, y, s = 1, salto = 0}) => (
  <g transform={`translate(${x} ${y - salto * 30}) scale(${s})`}>
    <circle cx={0} cy={-70} r={24} fill="#2A4A5A" />
    <path d="M0 -44 L0 10 M0 -30 L-28 -6 M0 -30 L28 -6 M0 10 L-20 50 M0 10 L20 50" stroke="#2A4A5A" strokeWidth={10} strokeLinecap="round" fill="none" />
  </g>
);

// e6 · «¿Y si no hay autobús? En un estudio pequeño, casi no entraron.»
const EscSinBus: React.FC<E> = ({t, d, c}) => {
  const tNo = c('no'), tAut = c('autobús'), tEn = c('En'), tPeq = c('pequeño'), tCasi = c('casi'), tEnt = c('entraron');
  if (t < tEn) {
    const rueda = prog(t, tNo - 0.1, tEn);
    return (
      <g>
        <LuzDefs /><EnDefs />
        <Cam z={lerp(1.28, 1.34, prog(t, 0, tEn))} fx={530} fy={1150}>
          <Cocina t={t} encimera={1440} />
          <Aderezo x={200} y={1290} s={0.95} r={-6} />
          <PlatoLado t={t} x={330} y={1500} s={0.55} seco={1} />
          <Parada t={t} x={860} y={1460} s={1.05} vacia={1} parpadeo={golpe(t, tNo, 0.15) + golpe(t, tAut, 0.15)} />
          {[0, 1, 2].map((i) => <Gotita key={i} t={t + i} x={560 + i * 100} y={1400 + Math.sin(t * 2 + i) * 4} s={0.95 - i * 0.05} c={(['zan', 'tom', 'esp'] as C3[])[i]} boca="triste" mx={1} my={-0.3} r={-4} />)}
          {/* hoja seca rodando como un matojo */}
          <g transform={`translate(${lerp(1200, -200, rueda)} ${1420 - Math.abs(Math.sin(rueda * 12)) * 50}) rotate(${-rueda * 900})`}><Hoja t={t} x={0} y={0} s={0.34} seca vol={false} /></g>
          {[0, 1, 2].map((i) => { const q = prog(t, tAut + i * 0.1, tAut + 0.6 + i * 0.1); return q > 0 && q < 1 ? <circle key={i} cx={860 + (i - 1) * 50} cy={1440 - q * 80} r={20 + q * 40} fill="#E8D8C0" opacity={(1 - q) * 0.6} /> : null; })}
          <Rot x={340} y={920} ax={200} ay={1090} k={prog(t, 0.05, 0.35)}>sin grasa</Rot>
        </Cam>
        <Vin />
      </g>
    );
  }
  if (t < tCasi) {
    const k = prog(t, tEn, tCasi);
    return (
      <g>
        <LuzDefs /><EnDefs />
        <Cam z={lerp(1.0, 1.08, k)} fx={540} fy={1060}>
          <Teal t={t} hx={540} hy={1040} />
          <PlatoLado t={t} x={170} y={1440} s={0.35} seco={1} />
          <g transform={`translate(540 1060) rotate(${-3 + k * 2})`} filter="url(#vDuro)">
            <rect x={-310} y={-420} width={620} height={800} rx={26} fill="#C8925A" />
            <rect x={-280} y={-370} width={560} height={720} rx={10} fill="#FFF8EC" />
            <rect x={-90} y={-450} width={180} height={70} rx={18} fill="#8A9AA0" />
          </g>
          {Array.from({length: 7}, (_, i) => <Monigote key={i} x={540 - 180 + (i % 4) * 120 + (i >= 4 ? 60 : 0)} y={(i < 4 ? 960 : 1200)} s={1.0} salto={Math.max(0, Math.sin(clamp((t - tPeq - i * 0.05) / 0.3) * Math.PI))} />)}
          {[0, 1, 2].map((i) => <line key={i} x1={300} y1={1310 + i * 30} x2={780 - i * 80} y2={1310 + i * 30} stroke="#C8BCA8" strokeWidth={8} strokeLinecap="round" />)}
          <g transform={`translate(${lerp(360, 760, ease(k))} ${lerp(960, 1180, ease(k))}) rotate(-30)`}>
            <circle r={90} fill="#BFE8FF" opacity={0.3} stroke="#3A4A50" strokeWidth={16} />
            <rect x={-14} y={96} width={28} height={130} rx={12} fill="#7A4A2A" />
          </g>
          <Gotita t={t} x={900} y={1380} s={1.2} maleta boca="o" mx={-1} my={-0.6} />
          <Rot x={540} y={700} ax={540} ay={880} k={prog(t, tPeq - 0.1, tPeq + 0.2)}>7 personas</Rot>
        </Cam>
        <Fuente x={540} y={1500} texto="Brown et al. 2004" k={prog(t, tEn + 0.1, tEn + 0.35)} />
        <Vin />
      </g>
    );
  }
  const k = prog(t, tCasi, d);
  return (
    <g>
      <LuzDefs /><EnDefs />
      <Cam z={lerp(1.3, 1.38, k)} fx={540} fy={1230}>
        <Intestino t={t} suelo={1380} hueco={0} />
        <Parada t={t} x={900} y={1400} s={0.8} vacia={1} />
        {Array.from({length: 6}, (_, i) => {
          const pasa = i === 2 ? easeIn(prog(t, tEnt - 0.1, tEnt + 0.35)) : 0;
          const bote = i === 2 ? 0 : Math.abs(Math.sin((t - tCasi) * 7 + i)) * 70;
          return <Gotita key={i} t={t} x={200 + i * 120} y={1270 - bote + pasa * 320} s={0.95} c={(['zan', 'tom', 'zan', 'esp', 'zan', 'tom'] as C3[])[i]} boca={i === 2 ? 'risa' : 'triste'} o={1 - pasa * 0.6} mx={0} my={i === 2 ? 1 : -0.4} vol={i === 2} sq={i === 2 ? 0 : golpe((t * 7 + i) % 1, 0, 0.2)} />;
        })}
        <Chispa x={440} y={1420} k={prog(t, tEnt + 0.1, tEnt + 0.5)} s={1.0} />
      </Cam>
      <Vin />
    </g>
  );
};

// Columna de pasajeros naranja (gráfica sin números)
const Columna: React.FC<{t: number; x: number; base: number; n: number; nuevos?: number}> = ({t, x, base, n, nuevos = 0}) => (
  <g>
    <rect x={x - 80} y={base - Math.max(1, n) * 92 - 30} width={160} height={Math.max(1, n) * 92 + 30} rx={24} fill="url(#enLBarra)" stroke="#FFE6B0" strokeWidth={4} opacity={0.9} />
    <g filter="url(#enVGota)">
      {Array.from({length: n}, (_, i) => <Gotita key={i} t={t + i * 0.3} x={x + (i % 2 ? 14 : -14)} y={base - 50 - i * 92 - (i >= n - nuevos ? (1 - easeOut(prog(t, (i - (n - nuevos)) * 0.06, 0.25 + (i - (n - nuevos)) * 0.06))) * 500 : 0)} s={0.78} boca="risa" vol={false} r={Math.sin(t * 4 + i) * 6} />)}
    </g>
  </g>
);

// e7 · «¿Y cuánta grasa hace falta? Con más aceite, el betacaroteno subió unas dos veces.»
const EscCuanta: React.FC<E> = ({t, d, c}) => {
  const tCua = c('cuánta'), tGra = c('grasa'), tCon = c('Con'), tAce = c('aceite'), tBeta = c('betacaroteno'), tSub = c('subió'), tDos = c('dos');
  if (t < tCon) {
    return (
      <g>
        <LuzDefs /><EnDefs />
        <Cam z={lerp(1.24, 1.18, ease(prog(t, 0, tCon)))} fx={540} fy={1070}>
          <Cocina t={t} encimera={1360} azul />
          {[0, 1, 2].map((i) => {
            const hop = Math.sin(clamp((t - tGra - i * 0.15) / 0.3) * Math.PI) * 60;
            return (
              <g key={i}>
                <Sombra x={260 + i * 280} y={1380} rx={90} ry={16} />
                <Botella x={260 + i * 280} y={1200 - hop} s={0.72 + i * 0.12} nivel={[0, 0.25, 0.92][i]} />
                {Array.from({length: i === 0 ? 0 : i === 1 ? 1 : 3}, (_, j) => <GotaAceite key={j} t={t} x={260 + i * 280 + (j - (i === 2 ? 1 : 0)) * 60} y={900 - i * 30 + Math.sin(t * 3 + j) * 6} s={0.55} cara={false} />)}
                {i === 0 ? <path d="M220 870 L300 950 M300 870 L220 950" stroke="#D9402A" strokeWidth={14} strokeLinecap="round" opacity={prog(t, tCua, tCua + 0.2)} /> : null}
              </g>
            );
          })}
          <Gotita t={t} x={150} y={1500} s={1.25} maleta boca="o" mx={1} my={-1} brazo={0.6} r={Math.sin(t * 3) * 6} />
          <path d="M210 1380 C216 1394 220 1400 220 1408 C220 1416 214 1420 210 1420 C204 1420 198 1416 198 1408 C198 1400 204 1394 210 1380 Z" fill="#9FE0FF" stroke="#3A7A9A" strokeWidth={3} transform={`translate(0 ${(t * 40) % 30})`} />
        </Cam>
        <Vin />
      </g>
    );
  }
  if (t < tBeta) {
    const k = prog(t, tCon, tBeta);
    const vierte = ease(prog(t, tCon, tCon + 0.25));
    return (
      <g>
        <LuzDefs /><EnDefs />
        <Cam z={lerp(1.0, 1.1, k)} fx={540} fy={1080}>
          <Cocina t={t} encimera={1440} />
          <PlatoLado t={t} x={500} y={1460} s={1.0} brillo={ease(prog(t, tAce, tAce + 0.3))} />
          <Botella x={820} y={720} s={1.05} r={-120 * vierte} nivel={0.9} brillo={golpe(t, tAce, 0.5)} />
          <Chorro t={t} x0={580} y0={860} x1={lerp(580, 520, vierte)} y1={lerp(866, 1360, vierte)} w={38} o={vierte > 0.8 ? 1 : 0} />
          <Gotita t={t} x={lerp(600, 520, k)} y={lerp(880, 1300, easeIn(k))} s={1.0} maleta boca="risa" brazo={1} r={-20} />
          <Rodaja t={t} x={300} y={1350} s={0.9} cara boca="risa" mx={1} my={-0.6} vol={false} />
          <Cherry t={t} x={720} y={1340} s={0.75} boca="risa" mx={-1} my={-0.6} vol={false} />
          {[0, 1, 2].map((i) => <Chispa key={i} x={420 + i * 120} y={1300} k={prog(t, tAce + i * 0.08, tAce + 0.4 + i * 0.08)} s={0.8} />)}
        </Cam>
        <Vin />
      </g>
    );
  }
  const dobla = t > tDos;
  const n3 = dobla ? 8 : 4;
  const pasa = prog(t, tSub - 0.1, tSub + 0.6);
  return (
    <g>
      <LuzDefs /><EnDefs />
      <Cam z={lerp(1.0, 0.94, ease(prog(t, tBeta, d)))} fx={540} fy={1040}>
        <Teal t={t} hx={840} hy={900} />
        <rect x={-400} y={1440} width={1900} height={800} fill="#173E40" />
        <rect x={-400} y={1436} width={1900} height={8} fill="#7CF0C0" opacity={0.5} />
        <Columna t={t} x={220} base={1430} n={1} />
        <Columna t={t} x={540} base={1430} n={4} />
        <Columna t={t - (dobla ? tDos : 0)} x={860} base={1430} n={n3} nuevos={dobla ? 4 : 0} />
        {[0, 1, 2].map((i) => <g key={i}>{Array.from({length: i === 0 ? 0 : i === 1 ? 1 : 3}, (_, j) => <GotaAceite key={j} t={t} x={220 + i * 320 + (j - (i === 2 ? 1 : 0)) * 50} y={1530} s={0.42} cara={false} />)}{i === 0 ? <path d="M190 1500 L250 1560 M250 1500 L190 1560" stroke="#FF8A6A" strokeWidth={10} strokeLinecap="round" /> : null}</g>)}
        {dobla ? (
          <g transform={`translate(560 640) scale(${back(prog(t, tDos, tDos + 0.25))})`}>
            <circle r={110} fill="#FFD34A" />
            <Txt x={0} y={42} s={120} c="#2A1710">×2</Txt>
          </g>
        ) : null}
        <Rot x={300} y={760} ax={760} ay={1100} k={prog(t, tBeta, tBeta + 0.3)}>betacaroteno</Rot>
        {pasa > 0 && pasa < 1 ? (
          <Burbuja t={t} x={lerp(-260, 1340, pasa)} y={1250} s={1.15} faro={1} llena={1}>
            {[-1, 0, 1].map((i) => <Gotita key={i} t={t} x={i * 50} y={10 + Math.abs(i) * 14} s={0.55} boca="risa" vol={false} />)}
          </Burbuja>
        ) : null}
      </Cam>
      <Fuente x={540} y={1500} texto="Brown et al. 2004" k={prog(t, tBeta + 0.2, tBeta + 0.45)} />
      <Vin />
    </g>
  );
};

// e8 · «O sea: tu chorrito de aceite no sobra. Es el billete.»
const EscBillete: React.FC<E> = ({t, d, c}) => {
  const tCho = c('chorrito'), tNo = c('no'), tBil = c('billete');
  if (t < tNo) {
    const v = ease(prog(t, tCho - 0.2, tCho + 0.15));
    return (
      <g>
        <LuzDefs /><EnDefs />
        <Cam z={lerp(1.2, 1.28, prog(t, 0, tNo))} fx={540} fy={1250}>
          <Cocina t={t} encimera={1380} />
          <g filter="url(#b8)" opacity={0.8}><PlatoLado t={t} x={170} y={1300} s={0.45} seco={1} /></g>
          <PlatoLado t={t} x={540} y={1480} s={1.05} brillo={v} />
          <Botella x={840} y={960} s={1.0} r={-118} nivel={0.85} />
          <Chorro t={t} x0={606} y0={1084} x1={lerp(606, 560, v)} y1={lerp(1089, 1390, v)} w={22} />
          <Rodaja t={t} x={360} y={1360} s={0.85} cara boca={t > tCho ? 'risa' : 'feliz'} mx={1} my={-1} />
          <Cherry t={t} x={720} y={1370} s={0.75} boca={t > tCho ? 'risa' : 'feliz'} mx={-1} my={-1} />
          <Hoja t={t} x={540} y={1330} s={0.45} r={-6} cara boca="o" my={-1} vol={false} />
        </Cam>
        <Vin />
      </g>
    );
  }
  const sello = prog(t, tBil - 0.25, tBil);
  const abraza = ease(prog(t, tBil + 0.2, tBil + 0.5));
  return (
    <g>
      <LuzDefs /><EnDefs />
      <Cam z={lerp(1.38, 1.46, prog(t, tNo, d))} fx={540} fy={1300}>
        <Cocina t={t} encimera={1380} />
        <PlatoLado t={t} x={540} y={1480} s={1.05} brillo={1} />
        <Chorro t={t} x0={500} y0={1010} x1={500} y1={1350} w={22} o={1} />
        <ellipse cx={500} cy={1180} rx={70} ry={180} fill="url(#enGHalo)" opacity={golpe(t, tNo, 0.6)} />
        <Gotita t={t} x={lerp(380, 420, abraza)} y={1290} s={0.8} c="tom" boca={abraza > 0 ? 'risa' : 'feliz'} billete={t > tBil ? prog(t, tBil, tBil + 0.2) : 0} mx={1} />
        <Gotita t={t} x={600} y={1280} s={0.95} c="zan" maleta boca={t > tBil ? 'risa' : 'feliz'} billete={t > tBil ? prog(t, tBil, tBil + 0.2) : 0} brazo={abraza} sq={golpe(t, tBil, 0.25)} />
        <Gotita t={t} x={lerp(780, 740, abraza)} y={1295} s={0.8} c="esp" boca={abraza > 0 ? 'risa' : 'feliz'} billete={t > tBil ? prog(t, tBil, tBil + 0.2) : 0} mx={-1} />
        {/* sello que estampa el billete */}
        <g transform={`translate(650 ${lerp(1000, 1290, easeIn(sello)) - (t > tBil ? easeOut(prog(t, tBil + 0.1, tBil + 0.4)) * 100 : 0)})`} opacity={sello > 0 ? 1 - prog(t, tBil + 0.3, tBil + 0.5) : 0}>
          <rect x={-30} y={-40} width={60} height={34} rx={8} fill="#2F9468" />
          <rect x={-12} y={-110} width={24} height={74} rx={8} fill="#8A5A30" />
          <circle cy={-120} r={24} fill="#8A5A30" />
        </g>
        <Chispa x={650} y={1300} k={prog(t, tBil, tBil + 0.4)} s={0.7} />
        <Rot x={540} y={1130} ax={640} ay={1300} k={prog(t, tBil, tBil + 0.25)}>billete</Rot>
      </Cam>
      <Vin />
    </g>
  );
};

// Medio limón visto desde arriba, con gajos y carita
const Limon: React.FC<{t: number; x: number; y: number; s?: number; r?: number; boca?: Boca; mx?: number; my?: number}> = ({t, x, y, s = 1, r = 0, boca = 'feliz', mx = 0, my = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <ellipse cx={14} cy={20} rx={180} ry={176} fill="#000" opacity={0.2} />
    <g filter="url(#vQueso)"><circle r={170} fill="url(#enGLimon)" /></g>
    {Array.from({length: 10}, (_, i) => { const a = (i / 10) * Math.PI * 2; return <line key={i} x1={Math.cos(a) * 18} y1={Math.sin(a) * 18} x2={Math.cos(a) * 138} y2={Math.sin(a) * 138} stroke="#FFFDF0" strokeWidth={7} />; })}
    {[0.5, 2.6, 4.4].map((a, i) => <ellipse key={i} cx={Math.cos(a) * 70} cy={Math.sin(a) * 70} rx={12} ry={7} fill="#FFFBE8" stroke="#D8C070" strokeWidth={2} transform={`rotate(${(a * 180) / Math.PI} ${Math.cos(a) * 70} ${Math.sin(a) * 70})`} />)}
    <Cara t={t + 0.3} y={-10} s={0.6} sep={70} mx={mx} my={my} boca={boca} />
  </g>
);

// Móvil visto desde arriba sobre la mesa
const MovilMesa: React.FC<{t: number; x: number; y: number; r?: number; luz?: number}> = ({t, x, y, r = 0, luz = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${r})`}>
    <rect x={-128} y={-228} width={256} height={470} rx={40} fill="#000" opacity={0.25} transform="translate(12 14)" />
    <rect x={-128} y={-235} width={256} height={470} rx={40} fill="#1A2420" />
    <rect x={-114} y={-220} width={228} height={440} rx={30} fill="#F7F3E8" />
    <rect x={-114} y={-220} width={228} height={70} fill="#2F9468" />
    <rect x={-96} y={-120} width={150} height={52} rx={22} fill="#E2DACB" />
    <rect x={-50} y={-40} width={146} height={52} rx={22} fill="#7CF0C0" opacity={0.9} />
    <rect x={-96} y={40} width={120} height={52} rx={22} fill="#E2DACB" />
    {luz > 0 ? <rect x={-114} y={-220} width={228} height={440} rx={30} fill="#FFFFFF" opacity={luz * 0.4} /> : null}
  </g>
);

// e9 · «Mándaselo a quien aliña su ensalada solo con limón.»
const EscLimon: React.FC<E> = ({t, d, c}) => {
  const tMan = c('Mándaselo'), tAli = c('aliña'), tLim = c('limón');
  const vuela = prog(t, tMan, tMan + 0.7);
  const llega = t > tMan + 0.7;
  const exprime = Math.max(0, Math.sin(t * 7));
  return (
    <g>
      <LuzDefs /><EnDefs />
      <Cam z={lerp(1.22, 1.32, ease(prog(t, 0, d)))} fx={lerp(540, 600, prog(t, 0, d))} fy={1110} rot={0.8 * t}>
        <MesaArriba t={t} tono="azul" />
        <Ensalada t={t} x={330} y={1060} s={0.6} seco={1} />
        {/* gotas de limón que caen sobre la ensalada */}
        {[0, 1, 2, 3].map((i) => { const q = ((t * 1.6 + i / 4) % 1); return <path key={i} d="M0 -14 C6 -6 10 0 10 6 C10 12 5 15 0 15 C-5 15 -10 12 -10 6 C-10 0 -6 -6 0 -14 Z" transform={`translate(${lerp(620, 380, q)} ${lerp(900, 1020, q) - Math.sin(q * Math.PI) * 90})`} fill="#FFF6B0" stroke="#D8C040" strokeWidth={3} opacity={1 - q * 0.6} />; })}
        <Limon t={t} x={760} y={880} s={1.0 + exprime * 0.03} r={Math.sin(t * 3) * 4} boca={t > tLim ? 'o' : 'risa'} mx={llega ? -0.3 : -0.8} my={llega ? 0.6 : 0.3} />
        {t > tLim ? <Chispa x={760} y={700} k={prog(t, tLim, tLim + 0.4)} s={1.0} /> : null}
        <MovilMesa t={t} x={700} y={1380} r={14} luz={golpe(t, tMan, 0.4)} />
        {/* salero y aceitera escondida (que asoma) */}
        <g transform="translate(250 1420)"><circle r={70} fill="#000" opacity={0.2} transform="translate(10 12)" /><g filter="url(#vDuro)"><circle r={70} fill="#E8EEF0" /></g>{[0, 1, 2, 3, 4].map((i) => <circle key={i} cx={Math.cos(i * 1.26) * 26} cy={Math.sin(i * 1.26) * 26} r={6} fill="#5A6A70" />)}</g>
        <g transform={`translate(${lerp(110, 140, ease(prog(t, tAli, tAli + 0.3)))} 1290) rotate(-20)`}><Botella x={0} y={0} s={0.5} nivel={0.8} /></g>
        <g transform="translate(470 1470) rotate(-70)" filter="url(#vDuro)"><ellipse cx={0} cy={-90} rx={46} ry={62} fill="#C8D0D6" /><rect x={-12} y={-30} width={24} height={240} rx={12} fill="#C8D0D6" /></g>
        {vuela > 0 && !llega ? (
          <g transform={`translate(${lerp(700, 760, vuela)} ${lerp(1250, 900, easeOut(vuela)) - Math.sin(vuela * Math.PI) * 120}) scale(${lerp(0.6, 1.1, vuela)}) rotate(${(1 - vuela) * 20})`}>
            <rect x={-110} y={-56} width={220} height={112} rx={40} fill="#7CF0C0" stroke="#1E6A4A" strokeWidth={6} />
            <path d="M-60 50 L-80 84 L-30 52 Z" fill="#7CF0C0" stroke="#1E6A4A" strokeWidth={6} strokeLinejoin="round" />
            <g transform="translate(0 4) scale(0.32)"><path d={ZAN} fill="url(#enGZan)" transform="rotate(90)" /></g>
          </g>
        ) : null}
        {llega ? <g transform={`translate(860 800) scale(${back(prog(t, tMan + 0.7, tMan + 0.95))})`}><rect x={-80} y={-44} width={160} height={88} rx={32} fill="#7CF0C0" stroke="#1E6A4A" strokeWidth={5} /><g transform="scale(0.24)"><path d={ZAN} fill="url(#enGZan)" transform="rotate(90)" /></g></g> : null}
        <Rot x={360} y={740} ax={330} ay={860} k={prog(t, tAli + 0.1, tAli + 0.4)}>solo limón</Rot>
      </Cam>
      <Vin />
    </g>
  );
};

// Aguacate partido con su hueso
const Aguacate: React.FC<{t: number; x: number; y: number; s?: number; r?: number; boca?: Boca; mx?: number; my?: number}> = ({t, x, y, s = 1, r = 0, boca = 'feliz', mx = 0, my = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <Sombra x={0} y={180} rx={140} ry={20} />
    <g filter="url(#vDuro)"><path d="M0 -190 C70 -190 90 -100 110 -20 C140 80 110 190 0 190 C-110 190 -140 80 -110 -20 C-90 -100 -70 -190 0 -190 Z" fill="#2E4A1A" /></g>
    <path d="M0 -172 C58 -172 76 -94 94 -18 C120 74 96 172 0 172 C-96 172 -120 74 -94 -18 C-76 -94 -58 -172 0 -172 Z" fill="url(#enGAgu)" />
    <g filter="url(#vBola)"><circle cx={0} cy={60} r={62} fill="#8A4A22" /></g>
    <ellipse cx={-20} cy={40} rx={16} ry={10} fill="#fff" opacity={0.4} />
    <Cara t={t + 0.7} y={-90} s={0.45} sep={60} mx={mx} my={my} boca={boca} />
  </g>
);

// e10 · «Hoy, ponle a tu ensalada un chorrito de aceite.»
const EscChorrito: React.FC<E> = ({t, d, c}) => {
  const tPon = c('ponle'), tEns = c('ensalada'), tCho = c('chorrito');
  const v = ease(prog(t, tPon - 0.2, tPon + 0.1));
  const corta = easeIn(prog(t, tCho, tCho + 0.25));
  const enciende = ease(prog(t, tEns, tEns + 0.3));
  const boca: [number, number] = [516, 1131];
  return (
    <g>
      <LuzDefs /><EnDefs />
      <Cam z={lerp(1.26, 1.36, ease(prog(t, 0, d)))} fx={560} fy={lerp(1230, 1270, prog(t, 0, d))}>
        <Cocina t={t} encimera={1420} azul />
        <PlatoLado t={t} x={540} y={1500} s={1.0} brillo={enciende} seco={0.5 * (1 - enciende)} />
        <Botella x={300} y={1030} s={0.9} r={115} nivel={0.7} />
        <Chorro t={t} x0={boca[0]} y0={boca[1]} x1={lerp(boca[0], 540, v)} y1={lerp(boca[1] + 5, 1390, v) - corta * 240} w={14} o={v} />
        {t > tCho ? <path d="M0 0 C8 12 14 20 14 30 C14 40 7 46 0 46 C-7 46 -14 40 -14 30 C-14 20 -8 12 0 0 Z" transform={`translate(${boca[0] + 6} ${boca[1] + 4}) scale(${0.9 + 0.1 * Math.sin(t * 8)})`} fill="#FFD34A" stroke="#C88A10" strokeWidth={3} /> : null}
        <Rodaja t={t} x={390} y={1380} s={0.85} cara boca={t > tEns ? 'risa' : 'feliz'} mx={0.4} my={-1} />
        <Cherry t={t} x={690} y={1385} s={0.75} boca={t > tEns ? 'risa' : 'feliz'} mx={-0.6} my={-1} />
        <Hoja t={t} x={560} y={1330} s={0.42} r={8} cara boca={t > tCho ? 'o' : 'feliz'} my={-1} vol={false} />
        {[0, 1, 2, 3].map((i) => <Chispa key={i} x={380 + i * 110} y={1330 - (i % 2) * 60} k={prog(t, tEns + i * 0.05, tEns + 0.45 + i * 0.05)} s={0.7} />)}
        <Aguacate t={t} x={880} y={1350} s={0.62} r={10} boca="risa" mx={-1} my={-0.5} />
        <Rot x={720} y={960} ax={535} ay={1150} k={prog(t, tCho - 0.05, tCho + 0.25)}>chorrito</Rot>
      </Cam>
      <Vin />
    </g>
  );
};

// Bocadillo de pensamiento con texto
const Piensa: React.FC<{x: number; y: number; k: number; texto: string; rx: number; cola: {x: number; y: number}}> = ({x, y, k, texto, rx, cola}) => {
  if (k <= 0) return null;
  return (
    <g>
      {[0.35, 0.65].map((q, i) => <circle key={i} cx={lerp(cola.x, x, q)} cy={lerp(cola.y, y + 60, q)} r={(10 + i * 8) * clamp(k * 2)} fill="#FFF8EC" opacity={0.95} />)}
      <g transform={`translate(${x} ${y}) scale(${back(k)})`}>
        <ellipse rx={rx} ry={72} fill="#FFF8EC" />
        {[-0.7, -0.25, 0.25, 0.7].map((q, i) => <circle key={i} cx={q * rx} cy={-54} r={36} fill="#FFF8EC" />)}
        <Txt x={0} y={16} s={46} c="#2A1710">{texto}</Txt>
      </g>
    </g>
  );
};

// e11 · «Echas aceite a ojo, dudas, y comer bien parece un examen.»
const EscProblema: React.FC<E> = ({t, d, c}) => {
  const tOjo = c('ojo'), tDud = c('dudas'), tPar = c('parece'), tExa = c('examen');
  const B = t >= tDud;
  const tapa = ease(prog(t, tOjo + 0.05, tOjo + 0.3));
  const chorroGordo = ease(prog(t, tOjo - 0.1, tOjo + 0.1)) * (1 - ease(prog(t, tDud - 0.2, tDud)));
  const mI = B ? {x: lerp(-60, -110, ease(prog(t, tDud, tDud + 0.3))), y: lerp(-330, -470, ease(prog(t, tDud, tDud + 0.3))) + Math.sin(t * 14) * 8 * prog(t, tDud + 0.3, tDud + 0.4)} : {x: lerp(-210, -60, tapa), y: lerp(90, -330, tapa)};
  const mD = {x: 210, y: 40 + Math.sin(t * 9) * 6};
  const hoja = easeOut(prog(t, tPar - 0.1, tPar + 0.3));
  const azul = prog(t, d - 0.35, d);
  return (
    <g>
      <LuzDefs /><EnDefs />
      <Cam z={B ? lerp(1.28, 1.36, prog(t, tDud, d)) : lerp(1.0, 1.06, prog(t, 0, tDud))} fx={540} fy={B ? 1060 : 1120}>
        <Cocina t={t} noche={1} encimera={1420} />
        <Persona t={t} x={540} y={1200} s={1.0} mI={mI} mD={mD} botellaD={-110} nivelBot={0.6} boca={t > tOjo ? (B ? 'triste' : 'o') : 'triste'} mx={B ? 0.6 : -0.3} my={B ? -0.6 : 0.6} ceja={1} sudor={1} />
        <Chorro t={t} x0={636} y0={1245 + Math.sin(t * 9) * 6} x1={605} y1={1440} w={lerp(12, 46, chorroGordo)} o={1} />
        {chorroGordo > 0.2 ? [0, 1, 2, 3, 4].map((i) => <circle key={i} cx={605 + Math.cos(i * 1.3 + t * 3) * (60 + i * 14)} cy={1440 - Math.abs(Math.sin(t * 6 + i)) * 60} r={10} fill="#FFD34A" />) : null}
        <PlatoLado t={t} x={600} y={1560} s={0.62} brillo={0.6} />
        <Cherry t={t} x={210} y={1500} s={0.85} boca="triste" mx={0.8} my={-0.8} />
        <g transform="translate(860 1500) rotate(8)" filter="url(#vMiga)"><rect x={-90} y={-60} width={180} height={120} rx={8} fill="#F4EEDD" /></g>
        {[0, 1, 2].map((i) => <line key={i} x1={790} y1={1470 + i * 24} x2={930 - i * 20} y2={1470 + i * 24} stroke="#9AA8B0" strokeWidth={5} />)}
      </Cam>
      {B ? (
        <g>
          <Piensa x={280} y={590} k={prog(t, tDud, tDud + 0.25)} texto="¿una cucharada?" rx={225} cola={{x: 430, y: 760}} />
          <Piensa x={790} y={690} k={prog(t, tDud + 0.35, tDud + 0.6)} texto="¿un chorro?" rx={175} cola={{x: 650, y: 800}} />
          {hoja > 0 ? (
            <g transform={`translate(${lerp(1300, 800, hoja)} ${lerp(1500, 1240, hoja)}) rotate(${lerp(40, -8, hoja)})`} filter="url(#vMiga)">
              <rect x={-150} y={-190} width={300} height={380} rx={14} fill="#FFFDF4" />
              {Array.from({length: 6}, (_, i) => <g key={i}><rect x={-120} y={-100 + i * 50} width={26} height={26} rx={4} fill="none" stroke="#8A9AA8" strokeWidth={4} /><line x1={-80} y1={-87 + i * 50} x2={110 - (i % 3) * 30} y2={-87 + i * 50} stroke="#B8C4CC" strokeWidth={6} /></g>)}
              <circle cx={90} cy={-140} r={38 * back(prog(t, tExa, tExa + 0.25))} fill="none" stroke="#E0503A" strokeWidth={8} />
              {t > tExa ? <Txt x={90} y={-122} s={52} c="#E0503A">?</Txt> : null}
            </g>
          ) : null}
        </g>
      ) : null}
      {azul > 0 ? <ellipse cx={540} cy={1980} rx={900} ry={700} fill="url(#enGAzulM)" opacity={azul} /> : null}
      <Vin />
    </g>
  );
};

// Pantalla de receta de este vídeo: ingredientes y su medida (sin cifras inventadas)
const ING: {n: string; ic: (k: number) => React.ReactNode}[] = [
  {n: 'Espinaca', ic: () => <ellipse rx={20} ry={13} fill="#3E8E3A" transform="rotate(-30)" />},
  {n: 'Zanahoria', ic: () => <path d="M-8 -18 L8 -18 L1 20 L-1 20 Z" fill="#F58A1F" />},
  {n: 'Tomate', ic: () => <circle r={16} fill="#E2402A" />},
  {n: 'Aceite', ic: () => <path d="M0 -20 C10 -6 16 2 16 9 C16 18 9 22 0 22 C-9 22 -16 18 -16 9 C-16 2 -10 -6 0 -20 Z" fill="#F2C040" stroke="#B88A10" strokeWidth={3} />},
];
const Receta: React.FC<{t: number; tIng: number; tCant: number}> = ({t, tIng, tCant}) => (
  <g>
    <Txt x={0} y={-310} s={46} c="#06130E">Ensalada de colores</Txt>
    {ING.map((it, i) => {
      const q = easeOut(prog(t, tIng + i * 0.1, tIng + 0.25 + i * 0.1));
      const on = t > tCant + i * 0.13;
      const pop = 1 + golpe(t, tCant + i * 0.13, 0.25) * 0.25;
      return (
        <g key={i} transform={`translate(${(1 - q) * 700} ${-200 + i * 112})`}>
          <rect x={-300} y={-44} width={600} height={88} rx={24} fill={i === 3 && on ? '#FFF4C8' : '#FFFFFF'} stroke="#06130E" strokeWidth={4} />
          <g transform="translate(-250 0)">{it.ic(0)}</g>
          <Txt x={-210} y={13} s={38} c="#06130E" a="start" w={700}>{it.n}</Txt>
          <g transform={`translate(200 0) scale(${pop})`}>
            <rect x={-80} y={-28} width={160} height={56} rx={28} fill={on ? '#F7B733' : '#E6E1D2'} stroke="#06130E" strokeWidth={4} />
            <circle cx={-22} cy={0} r={15} fill="none" stroke="#06130E" strokeWidth={5} /><line x1={-7} y1={0} x2={40} y2={0} stroke="#06130E" strokeWidth={7} strokeLinecap="round" />
            {on ? <path d="M48 -8 L56 2 L70 -14" stroke="#06130E" strokeWidth={5} fill="none" strokeLinecap="round" transform="translate(-6 4)" /> : null}
          </g>
        </g>
      );
    })}
    <Ensalada t={t} x={0} y={390} s={0.3} brillo={1} />
  </g>
);

// e12 · «Con Caluru, cada receta trae sus cantidades exactas, y cocinas con calma.»
const EscCaluru: React.FC<E> = ({t, d, c}) => {
  const tCal = c('Caluru'), tRec = c('receta'), tCan = c('cantidades'), tCoc = c('cocinas'), tCalma = c('calma');
  if (t < tCoc) {
    return (
      <g>
        <LuzDefs /><EnDefs />
        <Cam z={lerp(1.0, 1.06, ease(prog(t, 0, tCoc)))} fx={560} fy={1040}>
          <Cocina t={t} encimera={1440} noche={0} />
          <ellipse cx={650} cy={980} rx={520} ry={640} fill="url(#enGHalo)" opacity={0.5 + golpe(t, tCal, 0.6) * 0.4} />
          <Persona t={t} x={190} y={1380} s={0.72} mI={{x: -150, y: 150}} mD={{x: 160, y: 110}} botellaD={0} nivelBot={0.7} boca="feliz" mx={1} my={-0.4} />
          <Movil id="enRec" x={680} y={1000} s={0.72} seccion="Receta" brillo={golpe(t, tCal, 0.6)} latido={golpe(t, tCal, 0.4)}>
            <Receta t={t} tIng={-1 + 0 * tRec} tCant={tCan} />
          </Movil>
          <PlatoLado t={t} x={660} y={1600} s={0.5} brillo={1} />
          <Gotita t={t} x={520} y={1470} s={0.85} maleta boca="risa" mx={0.4} my={-1} brazo={Math.max(0, Math.sin(t * 6))} />
          <Gotita t={t} x={680} y={1480} s={0.75} c="tom" boca="risa" my={-1} brazo={Math.max(0, Math.sin(t * 6 + 1))} />
          <Gotita t={t} x={830} y={1475} s={0.75} c="esp" boca="risa" mx={-0.4} my={-1} brazo={Math.max(0, Math.sin(t * 6 + 2))} />
        </Cam>
        <Vin />
      </g>
    );
  }
  const k = prog(t, tCoc, d);
  return (
    <g>
      <LuzDefs /><EnDefs />
      <Cam z={lerp(1.18, 1.1, ease(k))} fx={540} fy={1120}>
        <Cocina t={t} encimera={1440} noche={0} />
        <ellipse cx={500} cy={1000} rx={600} ry={600} fill="url(#enGHalo)" opacity={0.6} />
        <Persona t={t} x={470} y={1250} s={1.0} mI={{x: -200, y: 120}} mD={{x: 220, y: 30}} botellaD={-100} nivelBot={0.6} boca="feliz" mx={0.3} my={0.6} />
        <Chorro t={t} x0={570} y0={1263} x1={585} y1={1420} w={10} />
        <PlatoLado t={t} x={600} y={1540} s={0.7} brillo={1} />
        <Vaho t={t} x={600} y={1420} w={260} n={6} alto={360} o={0.4 + golpe(t, tCalma, 0.8) * 0.5} />
        <Movil id="enRec2" x={880} y={880} s={0.3} seccion="Receta"><Receta t={t + 10} tIng={0} tCant={0} /></Movil>
        <Rodaja t={t} x={500} y={1450} s={0.6} cara boca="risa" my={-1} vol={false} />
        <Cherry t={t} x={720} y={1450} s={0.55} boca="risa" my={-1} vol={false} />
      </Cam>
      <Vin />
    </g>
  );
};

// e13 · «Si tienes iPhone, comenta APP y te envío Caluru.»
const EscCTA: React.FC<E> = ({t, d, c}) => {
  const tCom = c('comenta'), tEnv = c('envío');
  const vuelve = prog(t, d - 0.5, d - 0.3);
  return (
    <g>
      <LuzDefs /><EnDefs />
      <Cam z={lerp(1.04, 1.0, ease(prog(t, 0, d)))} fx={540} fy={1000}>
        <Fondo t={t} tono="salvia" mesa={1420} />
        <ellipse cx={540} cy={900} rx={600} ry={500} fill="url(#enGHalo)" opacity={0.45} />
        {[0, 1].map((i) => <Burbuja key={i} t={t} x={i ? 930 : 150} y={1160 + i * 60} s={0.85} faro={1} llena={1} lleno={i ? '#E2402A' : '#F7901F'}><Gotita t={t} x={0} y={10} s={0.7} c={i ? 'tom' : 'zan'} boca="risa" vol={false} /></Burbuja>)}
        <PlatoLado t={t} x={540} y={1560} s={0.62} brillo={1} />
        <Gotita t={t} x={300} y={1450} s={1.15} maleta boca="risa" mx={0.6} my={-1} brazo={Math.max(0, Math.sin(t * 7))} />
        <Gotita t={t} x={540} y={1440} s={0.85} c="tom" boca="risa" my={-1} brazo={Math.max(0, Math.sin(t * 7 + 1))} />
        <Gotita t={t} x={760} y={1450} s={0.85} c="esp" boca="risa" mx={-0.6} my={-1} brazo={Math.max(0, Math.sin(t * 7 + 2))} />
        <Zanahoria t={t} x={110} y={1590} s={0.45} r={-14} boca="risa" mx={1} my={-1} />
        <Cherry t={t} x={900} y={1500} s={0.7} boca="risa" mx={-1} my={-1} />
      </Cam>
      <ComentarioAPP t={t} tCom={tCom} tApp={-1} tEnv={tEnv} avatar={<Gotita t={t} x={0} y={-4} s={0.8} maleta={false} boca="risa" vol={false} />} x={540} y={780} s={1.0} tarjetaPos={{x: 560, y: 1130}} tarjetaSub="enlace enviado ✓" />
      {vuelve > 0 ? <g opacity={vuelve}><GanchoPlano t={t} d={d} tCol={0} fin /></g> : null}
      <Vin />
    </g>
  );
};

export const tramos: Tramo[] = [
  {de: 0, a: 0, C: EscGancho},
  {de: 1, a: 1, C: EscParada},
  {de: 2, a: 2, C: EscPigmentos},
  {de: 3, a: 3, C: EscMuro},
  {de: 4, a: 4, C: EscBilis},
  {de: 5, a: 5, C: EscSuben},
  {de: 6, a: 6, C: EscSinBus},
  {de: 7, a: 7, C: EscCuanta},
  {de: 8, a: 8, C: EscBillete},
  {de: 9, a: 9, C: EscLimon},
  {de: 10, a: 10, C: EscChorrito},
  {de: 11, a: 11, C: EscProblema},
  {de: 12, a: 12, C: EscCaluru},
  {de: 13, a: 13, C: EscCTA},
];
