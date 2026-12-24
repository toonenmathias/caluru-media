import React from 'react';
import {Cam, Fuente, Txt, K, back, clamp, ease, easeIn, easeOut, golpe, lerp, prog, rnd, E, Tramo} from '../base';
import {LuzDefs, Vol, G, Cara, Sombra, Vaho, Vin, Rot, blob, Boca} from '../luz';
import {Movil, PantallaMacros, ComentarioAPP} from '../kit';

// «Pesaje de verduras»: Bruno (brócoli, esquina azul DEFINICIÓN) contra Cami (camote, esquina naranja VOLUMEN)
const AZ = '#3FA9E0', AZO = '#155A8A', NA = '#F28A2E', NAO = '#A8480F', AM = '#FFD84A', CR = '#FFF4DC';

const VrDefs: React.FC = () => (
  <defs>
    <Vol id="vrVeg" b={14} s="#0F3D1A" so={0.5} lo={0.45} e={0.5} ex={26} tex={['0.04', 3]} />
    <Vol id="vrPiel" b={16} s="#3A0E1A" so={0.5} lo={0.4} e={0.45} ex={30} tex={['0.03', 3.5]} />
    <Vol id="vrPapa" b={16} s="#6A4320" so={0.45} lo={0.5} e={0.35} ex={24} tex={['0.035', 3]} />
    <Vol id="vrLiso" b={12} s="#173A10" so={0.45} lo={0.55} e={0.7} ex={36} />
    <Vol id="vrMetal" b={8} s="#1E2A36" so={0.5} lo={0.6} e={0.9} ex={40} />
    <Vol id="vrTela" b={10} s="#2A1030" so={0.45} lo={0.4} e={0.3} ex={20} tex={['0.05', 2]} />
    <G id="vrFlor" c={[[0, '#A8DA6A'], [0.6, '#4E9A3A'], [1, '#25602A']]} />
    <linearGradient id="vrTallo" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#7FAE4E" /><stop offset="0.5" stopColor="#CDE79A" /><stop offset="1" stopColor="#5F8E3A" /></linearGradient>
    <G id="vrCamote" c={[[0, '#D8808A'], [0.55, '#A3404F'], [1, '#5E1E2C']]} />
    <G id="vrCamoteIn" cx="45%" cy="40%" r="65%" c={[[0, '#FFD08A'], [0.6, '#F7A040'], [1, '#E0761A']]} />
    <G id="vrPepino" c={[[0, '#86BE5E'], [0.5, '#3F7A2E'], [1, '#1E4A1C']]} />
    <G id="vrRodaja" cx="50%" cy="50%" r="50%" c={[[0, '#F6FCE0'], [0.6, '#DCEFAE'], [0.84, '#BCDC80'], [0.9, '#6EA844'], [1, '#2D5E22']]} />
    <G id="vrArveja" c={[[0, '#DFF8A8'], [0.5, '#7CC244'], [1, '#3D7E22']]} />
    <G id="vrPapaH" c={[[0, '#FFF6D8'], [0.6, '#EED39A'], [1, '#BC9050']]} />
    <G id="vrPapaIn" cx="50%" cy="50%" r="55%" c={[[0, '#FFFBE6'], [0.7, '#FBEAB0'], [1, '#E8C878']]} />
    <G id="vrAceite" cx="40%" cy="35%" r="70%" c={[[0, '#FFF6B0'], [0.5, '#F2C230'], [1, '#B8860B']]} />
    <G id="vrAcero" c={[[0, '#FFFFFF'], [0.5, '#C9D3DC'], [1, '#6F7E8E']]} />
    <G id="vrOro" c={[[0, '#FFF6C0'], [0.5, '#F5C542'], [1, '#A8740E']]} />
    <G id="vrHaloA" cx="50%" cy="50%" r="50%" c={[[0, '#BFEFFF', 0.7], [1, '#BFEFFF', 0]]} />
    <G id="vrHaloN" cx="50%" cy="50%" r="50%" c={[[0, '#FFD08A', 0.8], [1, '#FFB050', 0]]} />
    <G id="vrGota" c={[[0, '#FFFFFF'], [0.4, '#A8E6FF'], [1, '#2E8FD0']]} />
    <G id="vrCara" c={[[0, '#FFE0C4'], [0.6, '#F0B88E'], [1, '#C07E56']]} />
    <G id="vrEstomago" c={[[0, '#FFC2C8'], [0.6, '#F27F8E'], [1, '#B8404F']]} />
    <G id="vrPollo" c={[[0, '#FFE3A8'], [0.6, '#E8A85A'], [1, '#A8642A']]} />
    <G id="vrPlato" cx="45%" cy="40%" r="60%" c={[[0, '#FFFFFF'], [0.8, '#EEF2F4'], [1, '#B8C4CC']]} />
    <linearGradient id="vrCielo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#14254F" /><stop offset="0.3" stopColor="#35528E" /><stop offset="0.5" stopColor="#C98A86" /><stop offset="0.62" stopColor="#FFB878" /><stop offset="1" stopColor="#FFD9A0" /></linearGradient>
    <linearGradient id="vrLonaA" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#7FD3F5" /><stop offset="1" stopColor="#1F6FA8" /></linearGradient>
    <linearGradient id="vrLonaN" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFB45E" /><stop offset="1" stopColor="#C2560F" /></linearGradient>
    <linearGradient id="vrNoche" x1="0" y1="0" x2="0.2" y2="1"><stop offset="0" stopColor="#080F24" /><stop offset="0.55" stopColor="#1A2A52" /><stop offset="1" stopColor="#2B2346" /></linearGradient>
    <linearGradient id="vrCalida" x1="0" y1="0" x2="0.2" y2="1"><stop offset="0" stopColor="#3A2014" /><stop offset="0.5" stopColor="#9A5428" /><stop offset="1" stopColor="#F2A65A" /></linearGradient>
    <linearGradient id="vrArena" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0E0820" /><stop offset="0.55" stopColor="#2B1A4A" /><stop offset="1" stopColor="#4A2860" /></linearGradient>
    <linearGradient id="vrAzulejo" x1="0" y1="0" x2="0.3" y2="1"><stop offset="0" stopColor="#0E3A5C" /><stop offset="0.5" stopColor="#2E7DAA" /><stop offset="1" stopColor="#8ACBE6" /></linearGradient>
    <linearGradient id="vrNaranja" x1="0" y1="0" x2="0.2" y2="1"><stop offset="0" stopColor="#3A1606" /><stop offset="0.5" stopColor="#A8481A" /><stop offset="1" stopColor="#F49A44" /></linearGradient>
    <linearGradient id="vrVerde" x1="0" y1="0" x2="0.2" y2="1"><stop offset="0" stopColor="#0B2A22" /><stop offset="0.5" stopColor="#1F5A48" /><stop offset="1" stopColor="#5FA88A" /></linearGradient>
    <linearGradient id="vrMadera" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#D69A5E" /><stop offset="1" stopColor="#7E4A22" /></linearGradient>
    <linearGradient id="vrCono" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFF4C8" stopOpacity="0.5" /><stop offset="1" stopColor="#FFF4C8" stopOpacity="0" /></linearGradient>
    <linearGradient id="vrCortina" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#8A0E22" /><stop offset="0.25" stopColor="#D8283E" /><stop offset="0.5" stopColor="#8A0E22" /><stop offset="0.75" stopColor="#D8283E" /><stop offset="1" stopColor="#8A0E22" /></linearGradient>
    <linearGradient id="vrNevera" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#E8FAFF" stopOpacity="0.85" /><stop offset="1" stopColor="#9FDFFF" stopOpacity="0" /></linearGradient>
  </defs>
);

// ═════════════════════════ piezas ═════════════════════════
type Pz = {t: number; x: number; y: number; s?: number; r?: number; boca?: Boca; mx?: number; my?: number};
const GOTA = 'M0 -26 C10 -10 18 0 18 10 A18 18 0 0 1 -18 10 C-18 0 -10 -10 0 -26 Z';

// Guantes de boxeo con brazos que salen de los hombros (alza 0 guardia → 1 arriba)
const Guantes: React.FC<{t: number; c: string; brazo: string; hx: number; hy: number; alza?: number; abre?: number}> = ({t, c, brazo, hx, hy, alza = 0, abre = 0}) => (
  <g>
    {[-1, 1].map((l) => {
      const gx = l * (hx + 70 + 60 * abre + 10 * alza), gy = lerp(hy + 40, hy - 260, alza) + Math.sin(t * 5 + l) * 6;
      return (
        <g key={l}>
          <path d={`M${l * hx} ${hy} Q${l * (hx + 60)} ${hy + 10} ${gx} ${gy}`} stroke={brazo} strokeWidth={20} fill="none" strokeLinecap="round" />
          <g transform={`translate(${gx} ${gy}) rotate(${l * 10})`}>
            <ellipse rx={56} ry={50} fill={c} />
            <ellipse cx={-l * 44} cy={8} rx={20} ry={28} fill={c} />
            <rect x={-42} y={32} width={84} height={26} rx={10} fill={CR} />
            <ellipse cx={-14} cy={-22} rx={24} ry={12} fill="#fff" opacity={0.5} />
            <path d={`M${-l * 30} ${-10} Q0 ${-4} ${l * 30} ${-10}`} stroke="#000" strokeOpacity={0.18} strokeWidth={5} fill="none" />
          </g>
        </g>
      );
    })}
  </g>
);

const FLOR: [number, number, number][] = [[-150, -300, 66], [150, -300, 66], [-105, -390, 78], [105, -390, 78], [0, -440, 84], [-120, -235, 70], [120, -235, 70], [0, -330, 112], [-45, -250, 80], [45, -250, 80]];
// Bruno, el brócoli (origen: base del tallo; alto ≈ 520)
const Brocoli: React.FC<Pz & {guantes?: boolean; alza?: number; abre?: number}> = ({t, x, y, s = 1, r = 0, boca = 'feliz', mx = 0, my = 0, guantes = false, alza = 0, abre = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <Sombra x={0} y={0} rx={160} />
    <g filter="url(#vrVeg)">
      <path d="M-58 0 C-52 -70 -64 -140 -120 -200 L120 -200 C64 -140 52 -70 58 0 Z" fill="url(#vrTallo)" />
      <path d="M-30 -150 C-60 -190 -90 -210 -130 -232 M30 -150 C60 -190 90 -210 130 -232" stroke="#9CC566" strokeWidth={26} strokeLinecap="round" fill="none" />
      {FLOR.map(([cx, cy, rr], i) => <circle key={i} cx={cx} cy={cy} r={rr} fill="url(#vrFlor)" />)}
    </g>
    {Array.from({length: 80}, (_, i) => { const a = rnd(i, 5) * Math.PI * 2, q = Math.sqrt(rnd(i, 6)); return <circle key={i} cx={Math.cos(a) * 196 * q} cy={-335 + Math.sin(a) * 150 * q} r={5 + rnd(i, 7) * 7} fill={i % 3 ? '#2C6A26' : '#C2E88A'} opacity={0.5} />; })}
    <path d="M-22 -150 L-16 -24 M20 -160 L16 -34" stroke="#EEF8CC" strokeWidth={6} opacity={0.5} strokeLinecap="round" />
    <Cara t={t} x={0} y={-330} s={0.62} mx={mx} my={my} boca={boca} sep={80} />
    {guantes ? <Guantes t={t} c={AZ} brazo="#7FAE4E" hx={100} hy={-190} alza={alza} abre={abre} /> : null}
  </g>
);

const CAM = 'M-10 -380 C70 -372 135 -270 132 -150 C130 -50 80 0 0 0 C-80 0 -128 -48 -130 -150 C-132 -270 -86 -386 -10 -380 Z';
// Cami, el camote (alto ≈ 380). corte: partido a lo largo, con la pulpa naranja y sus granos de almidón
const Camote: React.FC<Pz & {guantes?: boolean; alza?: number; abre?: number; corte?: boolean; granos?: number}> = ({t, x, y, s = 1, r = 0, boca = 'feliz', mx = 0, my = 0, guantes = false, alza = 0, abre = 0, corte = false, granos = 1}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <Sombra x={0} y={0} rx={140} />
    <path d="M2 -2 q16 34 -8 70" stroke="#7A2A36" strokeWidth={9} fill="none" strokeLinecap="round" />
    <path d="M-12 -376 q-8 -32 10 -56" stroke="#7A2A36" strokeWidth={11} fill="none" strokeLinecap="round" />
    <g filter="url(#vrPiel)"><path d={CAM} fill="url(#vrCamote)" /></g>
    {corte ? (
      <g>
        <path d={CAM} transform="translate(0 -27) scale(0.86)" fill="url(#vrCamoteIn)" />
        {Array.from({length: 26}, (_, i) => <circle key={i} cx={(rnd(i, 21) - 0.5) * 170} cy={-60 - rnd(i, 22) * 270} r={7 + rnd(i, 23) * 6} fill={AM} opacity={0.85 * granos} />)}
        <path d="M-60 -300 Q-90 -190 -70 -80" stroke="#FFE6B8" strokeWidth={8} opacity={0.5} fill="none" strokeLinecap="round" />
      </g>
    ) : (
      <g stroke="#5A1424" strokeWidth={5} fill="none" strokeLinecap="round" opacity={0.6}>
        <path d="M-80 -270 q20 -8 40 0" /><path d="M40 -310 q20 -6 34 4" /><path d="M60 -90 q20 -6 34 4" /><path d="M-96 -110 q16 -8 32 0" />
        <path d="M-70 -330 Q-100 -230 -96 -150" stroke="#F4B0B8" strokeWidth={8} opacity={0.6} />
      </g>
    )}
    <Cara t={t} x={0} y={-205} s={0.56} mx={mx} my={my} boca={boca} sep={76} />
    {guantes ? <Guantes t={t} c={NA} brazo="#8A2E3E" hx={110} hy={-180} alza={alza} abre={abre} /> : null}
  </g>
);

// Pepino de pie (alto ≈ 470). flaco: se queda delgado al soltar el agua
const Pepino: React.FC<Pz & {flaco?: number; sudor?: number}> = ({t, x, y, s = 1, r = 0, boca = 'feliz', mx = 0, my = 0, flaco = 0, sudor = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s * (1 - flaco * 0.32)} ${s})`}>
    <Sombra x={0} y={0} rx={100} />
    <g filter="url(#vrLiso)"><rect x={-80} y={-470} width={160} height={470} rx={80} fill="url(#vrPepino)" /></g>
    {[-44, -10, 26, 56].map((xx, i) => <path key={i} d={`M${xx} -440 Q${xx + 6} -235 ${xx} -30`} stroke="#B8DE88" strokeWidth={10} opacity={0.35} fill="none" strokeLinecap="round" />)}
    {Array.from({length: 22}, (_, i) => <circle key={i} cx={(rnd(i, 31) - 0.5) * 130} cy={-40 - rnd(i, 32) * 400} r={4} fill="#DDF3B8" opacity={0.7} />)}
    <ellipse cx={0} cy={-462} rx={24} ry={10} fill="#C9B26A" />
    <Cara t={t} x={0} y={-300} s={0.5} mx={mx} my={my} boca={boca} sep={66} />
    {sudor > 0 ? [0, 1, 2].map((i) => { const q = (t * 1.4 + i / 3) % 1; return <path key={i} d={GOTA} transform={`translate(${(i - 1) * 90} ${-420 + q * 200}) scale(0.9)`} fill="url(#vrGota)" opacity={sudor * (1 - q)} />; }) : null}
  </g>
);

// Rodaja de pepino vista de frente (r = radio). Semillas en estrella
const Rodaja: React.FC<{x: number; y: number; r: number; rot?: number; o?: number}> = ({x, y, r, rot = 0, o = 1}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot})`} opacity={o}>
    <circle r={r} fill="url(#vrRodaja)" />
    <circle r={r * 0.42} fill="#EEF8C8" opacity={0.8} />
    {Array.from({length: 9}, (_, i) => { const a = (i / 9) * Math.PI * 2; return <ellipse key={i} cx={Math.cos(a) * r * 0.3} cy={Math.sin(a) * r * 0.3} rx={r * 0.09} ry={r * 0.045} transform={`rotate(${(a * 180) / Math.PI} ${Math.cos(a) * r * 0.3} ${Math.sin(a) * r * 0.3})`} fill="#FFFDF0" stroke="#A8C878" strokeWidth={2} />; })}
    <path d={`M${-r * 0.6} ${-r * 0.5} Q${-r * 0.2} ${-r * 0.8} ${r * 0.3} ${-r * 0.72}`} stroke="#fff" strokeWidth={r * 0.06} opacity={0.6} fill="none" strokeLinecap="round" />
  </g>
);

const HOJAS: [number, number, number, string, number][] = [[-110, -150, 120, '#4E9A34', 3], [110, -150, 120, '#4E9A34', 4], [0, -120, 140, '#6DB544', 5], [-70, -230, 110, '#86C653', 6], [70, -230, 110, '#86C653', 7], [0, -260, 100, '#B6E07A', 8]];
// Lechuga (alto ≈ 380)
const Lechuga: React.FC<Pz & {sudor?: number; marchita?: number}> = ({t, x, y, s = 1, r = 0, boca = 'feliz', mx = 0, my = 0, sudor = 0, marchita = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <Sombra x={0} y={0} rx={170} />
    <g filter="url(#vrVeg)">
      {HOJAS.map(([hx, hy, hr, c, sd], i) => <path key={i} d={blob(hr, 18, sd, 0.28, t * 0.6)} transform={`translate(${hx} ${hy + (i < 2 ? marchita * 40 : 0)}) rotate(${i < 2 ? (hx < 0 ? -1 : 1) * marchita * 25 : 0})`} fill={c} />)}
    </g>
    {[-1, 0, 1].map((l) => <path key={l} d={`M${l * 20} -10 Q${l * 60} -150 ${l * 110} -250`} stroke="#F2FBD8" strokeWidth={7} opacity={0.55} fill="none" strokeLinecap="round" />)}
    <Cara t={t} x={0} y={-200} s={0.55} mx={mx} my={my} boca={boca} sep={74} />
    {sudor > 0 ? [0, 1].map((i) => { const q = (t * 1.2 + i / 2) % 1; return <path key={i} d={GOTA} transform={`translate(${i ? 120 : -130} ${-300 + q * 180})`} fill="url(#vrGota)" opacity={sudor * (1 - q)} />; }) : null}
  </g>
);

// Arveja con gorrita (r ≈ 52)
const Arveja: React.FC<Pz & {gorra?: string}> = ({t, x, y, s = 1, r = 0, boca = 'feliz', mx = 0, my = 0, gorra}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <Sombra x={0} y={50} rx={50} />
    <circle r={52} fill="url(#vrArveja)" />
    <ellipse cx={-18} cy={-24} rx={16} ry={9} fill="#fff" opacity={0.6} />
    {gorra ? <g><path d="M-40 -30 C-38 -66 38 -66 40 -30 Z" fill={gorra} /><rect x={0} y={-36} width={56} height={10} rx={5} fill={gorra} /></g> : null}
    <Cara t={t + x * 0.01} x={0} y={-4} s={0.3} mx={mx} my={my} boca={boca} sep={62} />
  </g>
);

// Vaina abierta (0 cerrada → 1 abierta), con las 4 arvejas dentro
const Vaina: React.FC<{t: number; x: number; y: number; s?: number; abre: number; saltan?: number; boca?: Boca}> = ({t, x, y, s = 1, abre, saltan = 0, boca = 'feliz'}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <Sombra x={0} y={50} rx={300} />
    <g filter="url(#vrLiso)">
      <path d="M-290 0 C-200 70 200 70 290 0 C200 30 -200 30 -290 0 Z" fill="#4E8E2E" />
    </g>
    {[0, 1, 2, 3].map((i) => <Arveja key={i} t={t + i} x={-165 + i * 110} y={-10 - saltan * (120 + (i % 2) * 50) * Math.abs(Math.sin(Math.min(1, saltan) * Math.PI * 0.5))} s={0.95} boca={boca} gorra={[AZ, NA, AM, '#E8486A'][i]} my={-0.3} />)}
    <g filter="url(#vrLiso)" transform={`translate(0 ${-abre * 30}) rotate(${-abre * 14} -290 0)`}>
      <path d="M-290 0 C-200 -90 200 -90 290 0 C200 -40 -200 -40 -290 0 Z" fill="#6DB544" />
    </g>
    <path d="M290 0 q30 -20 40 -60" stroke="#3E7A22" strokeWidth={10} fill="none" strokeLinecap="round" />
  </g>
);

const PAPA = 'M-150 -110 C-120 -190 90 -200 140 -130 C185 -70 170 20 100 48 C30 70 -90 66 -140 30 C-180 0 -175 -60 -150 -110 Z';
// Papa hervida (ancho ≈ 330). medalla: dorada al cuello
const Papa: React.FC<Pz & {medalla?: number; vapor?: boolean}> = ({t, x, y, s = 1, r = 0, boca = 'feliz', mx = 0, my = 0, medalla = 0, vapor = false}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <Sombra x={0} y={60} rx={160} />
    {vapor ? <Vaho t={t} x={0} y={-150} w={200} n={5} alto={260} o={0.5} /> : null}
    <g filter="url(#vrPapa)"><path d={PAPA} fill="url(#vrPapaH)" /></g>
    {[[-100, -120], [90, -140], [120, 0], [-120, 10], [20, 40]].map(([a, b], i) => <ellipse key={i} cx={a} cy={b} rx={9} ry={5} fill="#8A6030" opacity={0.6} />)}
    <path d="M-110 -130 Q-60 -175 10 -172" stroke="#fff" strokeWidth={9} opacity={0.5} fill="none" strokeLinecap="round" />
    <Cara t={t} x={0} y={-80} s={0.52} mx={mx} my={my} boca={boca} sep={70} />
    {medalla > 0 ? (
      <g transform={`translate(0 ${30}) scale(${back(medalla)})`}>
        <path d="M-50 -40 L0 30 L50 -40" stroke={AZ} strokeWidth={16} fill="none" />
        <circle cx={0} cy={40} r={36} fill="url(#vrOro)" stroke="#A8740E" strokeWidth={4} />
        <Txt x={0} y={54} s={40} c="#7A5208">1</Txt>
      </g>
    ) : null}
  </g>
);

// Mitad de papa hervida partida: se ve la pulpa
const MediaPapa: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <Sombra x={0} y={40} rx={110} />
    <ellipse cx={0} cy={10} rx={110} ry={56} fill="#C9A05E" />
    <ellipse cx={0} cy={0} rx={104} ry={50} fill="url(#vrPapaIn)" />
    {Array.from({length: 10}, (_, i) => <circle key={i} cx={(rnd(i, 51) - 0.5) * 150} cy={(rnd(i, 52) - 0.5) * 60} r={4} fill="#fff" opacity={0.7} />)}
  </g>
);

// Cuchara con aceite (cuenco centrado en el origen)
const Cuchara: React.FC<Pz> = ({t, x, y, s = 1, r = 0, boca = 'feliz', mx = 0, my = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <Sombra x={0} y={60} rx={150} />
    <g filter="url(#vrMetal)">
      <path d="M100 10 L330 -60 L338 -40 L110 34 Z" fill="url(#vrAcero)" />
      <ellipse cx={0} cy={12} rx={130} ry={74} fill="url(#vrAcero)" />
    </g>
    <ellipse cx={0} cy={6} rx={108} ry={56} fill="url(#vrAceite)" />
    <ellipse cx={-40} cy={-12} rx={36} ry={12} fill="#fff" opacity={0.7} />
    <Cara t={t} x={0} y={-6} s={0.36} mx={mx} my={my} boca={boca} sep={80} />
  </g>
);

// Báscula de platillos. a > 0: baja el platillo derecho. izq/der: lo que hay en cada platillo (origen = superficie del platillo)
const Balanza: React.FC<{t: number; x: number; y: number; s?: number; a: number; izq?: React.ReactNode; der?: React.ReactNode}> = ({t, x, y, s = 1, a, izq, der}) => {
  const L = 340, rad = (a * Math.PI) / 180;
  const ps = [{x: -L * Math.cos(rad), y: -L * Math.sin(rad)}, {x: L * Math.cos(rad), y: L * Math.sin(rad)}];
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <Sombra x={0} y={560} rx={280} />
      <g filter="url(#vrMetal)">
        <path d="M-180 560 L180 560 L130 496 L-130 496 Z" fill="url(#vrOro)" />
        <rect x={-26} y={-10} width={52} height={510} fill="url(#vrOro)" />
        <g transform={`rotate(${a})`}><rect x={-L - 24} y={-18} width={2 * L + 48} height={36} rx={18} fill="url(#vrOro)" /></g>
        <circle r={46} fill="url(#vrOro)" />
      </g>
      {/* esfera con aguja: azul a la izquierda, naranja a la derecha */}
      <g transform="translate(0 210)">
        <circle r={96} fill={CR} stroke="#A8740E" strokeWidth={10} />
        <path d="M-80 0 A80 80 0 0 1 0 -80 L0 0 Z" fill={AZ} opacity={0.55} />
        <path d="M0 -80 A80 80 0 0 1 80 0 L0 0 Z" fill={NA} opacity={0.55} />
        {Array.from({length: 9}, (_, i) => { const an = -Math.PI + (i / 8) * Math.PI; return <line key={i} x1={Math.cos(an) * 66} y1={Math.sin(an) * 66} x2={Math.cos(an) * 84} y2={Math.sin(an) * 84} stroke="#3A2A10" strokeWidth={4} />; })}
        <g transform={`rotate(${clamp(a * 4, -80, 80) + Math.sin(t * 23) * 1.5})`}><path d="M-6 0 L0 -78 L6 0 Z" fill="#C8203C" /><circle r={12} fill="#3A2A10" /></g>
      </g>
      {ps.map((p, i) => (
        <g key={i} transform={`translate(${p.x} ${p.y})`}>
          <path d="M0 0 L-160 230 M0 0 L160 230 M0 0 L0 220" stroke="#8A6A2A" strokeWidth={6} />
          <ellipse cy={236} rx={200} ry={38} fill="url(#vrAcero)" />
          <g transform="translate(0 230)">{i ? der : izq}</g>
          <path d="M-200 236 A200 38 0 0 0 200 236 L196 250 A196 34 0 0 1 -196 250 Z" fill="#8A98A6" />
        </g>
      ))}
    </g>
  );
};

// Persona de hombros para arriba (origen: base del pecho). cansada 0→1 (párpados caídos y ojeras)
const Persona: React.FC<{t: number; x: number; y: number; s?: number; r?: number; cansada?: number; boca?: Boca; mx?: number; my?: number; ropa?: string; cabeza?: number}> = ({t, x, y, s = 1, r = 0, cansada = 0, boca = 'feliz', mx = 0, my = 0, ropa = '#5A7FC0', cabeza = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <g filter="url(#vrTela)">
      <path d="M-230 0 C-230 -150 -160 -240 -60 -250 L60 -250 C160 -240 230 -150 230 0 Z" fill={ropa} />
    </g>
    {[0, 1, 2, 3].map((i) => <circle key={i} cx={(rnd(i, 61) - 0.5) * 300} cy={-40 - rnd(i, 62) * 160} r={14} fill="#fff" opacity={0.25} />)}
    <path d="M-50 -250 L0 -200 L50 -250" stroke="#fff" strokeWidth={10} fill="none" opacity={0.6} />
    <rect x={-40} y={-300} width={80} height={70} fill="#E0A27A" />
    <g transform={`rotate(${cabeza} 0 -290)`}>
      <ellipse cx={-122} cy={-420} rx={22} ry={32} fill="#E8A97C" />
      <ellipse cx={122} cy={-420} rx={22} ry={32} fill="#E8A97C" />
      <g filter="url(#vrPapa)"><ellipse cx={0} cy={-420} rx={126} ry={140} fill="url(#vrCara)" /></g>
      <path d="M-130 -440 C-140 -560 -40 -590 20 -580 C110 -570 150 -500 130 -440 C110 -500 60 -520 0 -510 C-50 -500 -90 -480 -130 -440 Z" fill="#3A2418" />
      <Cara t={t} x={0} y={-420} s={0.5} mx={mx} my={my} boca={boca} sep={76} />
      {cansada > 0 ? (
        <g>
          {[-1, 1].map((l) => <g key={l}>
            <path d={`M${l * 38 - 22} -432 A22 22 0 0 1 ${l * 38 + 22} -432 L${l * 38 + 22} ${-432 + 4} L${l * 38 - 22} ${-432 + 4} Z`} transform={`translate(0 ${(1 - cansada) * -26}) `} fill="#E9AE86" opacity={cansada} />
            <path d={`M${l * 38 - 16} -394 Q${l * 38} -386 ${l * 38 + 16} -394`} stroke="#9A6A8A" strokeWidth={4} fill="none" opacity={cansada * 0.8} />
            <path d={`M${l * 38 - 22} ${-470 + l * 0} L${l * 38 + 22} ${-462 - l * 8 * cansada}`} stroke="#3A2418" strokeWidth={7} strokeLinecap="round" />
          </g>)}
        </g>
      ) : [-1, 1].map((l) => <path key={l} d={`M${l * 38 - 20} -474 Q${l * 38} -484 ${l * 38 + 20} -474`} stroke="#3A2418" strokeWidth={7} fill="none" strokeLinecap="round" />)}
    </g>
  </g>
);

// Plato visto de lado (cuenco de ensalada)
const Cuenco: React.FC<{x: number; y: number; s?: number; lleno?: boolean; c?: string}> = ({x, y, s = 1, lleno = false, c = '#E8F2F6'}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <Sombra x={0} y={6} rx={150} />
    {lleno ? [0, 1, 2, 3, 4].map((i) => <path key={i} d={blob(60, 12, i + 20, 0.3)} transform={`translate(${-90 + i * 45} ${-50 - (i % 2) * 20})`} fill={i % 2 ? '#7CC244' : '#4E9A34'} />) : null}
    <path d="M-150 -40 C-140 30 -60 10 0 10 C60 10 140 30 150 -40 Z" fill={c} />
    <ellipse cx={0} cy={-40} rx={150} ry={22} fill="#fff" opacity={0.9} />
    <ellipse cx={0} cy={-38} rx={130} ry={14} fill="#C9D4DA" opacity={lleno ? 0 : 1} />
    <path d="M-120 -20 Q-100 0 -60 4" stroke="#fff" strokeWidth={6} opacity={0.6} fill="none" />
  </g>
);

// Estallido de rayitas (k 0→1)
const Estallido: React.FC<{x: number; y: number; k: number; c?: string; s?: number}> = ({x, y, k, c = AM, s = 1}) => {
  if (k <= 0 || k >= 1) return null;
  return <g transform={`translate(${x} ${y}) scale(${s})`}>{Array.from({length: 9}, (_, i) => { const a = (i / 9) * Math.PI * 2, r0 = 40 + k * 90; return <line key={i} x1={Math.cos(a) * r0} y1={Math.sin(a) * r0} x2={Math.cos(a) * (r0 + 50 * (1 - k))} y2={Math.sin(a) * (r0 + 50 * (1 - k))} stroke={c} strokeWidth={10} strokeLinecap="round" />; })}</g>;
};

// Confeti de hojitas que cae (desde t0)
const Confeti: React.FC<{t: number; t0: number; n?: number}> = ({t, t0, n = 30}) => {
  if (t < t0) return null;
  const q = t - t0;
  return <g>{Array.from({length: n}, (_, i) => <path key={i} d="M0 -14 C10 -6 10 6 0 14 C-10 6 -10 -6 0 -14 Z" transform={`translate(${rnd(i, 71) * 1080 + Math.sin(q * 3 + i) * 30} ${460 + (rnd(i, 72) * 300 + q * (300 + rnd(i, 73) * 300)) % 1200}) rotate(${q * 200 + i * 40}) scale(${1.4 + rnd(i, 74)})`} fill={[AZ, NA, '#7CC244', AM][i % 4]} />)}</g>;
};

// ═════════════════════════ fondos ═════════════════════════
// Mercado al amanecer convertido en ring: toldos azul y naranja, guirnalda, sol bajo y cajas de verdura
const Mercado: React.FC<{t: number; brillo?: number}> = ({t, brillo = 0}) => (
  <g>
    <rect x={-700} y={-400} width={2480} height={2900} fill="url(#vrCielo)" />
    <circle cx={820} cy={860} r={130} fill="#FFE9B0" />
    <circle cx={820} cy={860} r={420} fill="url(#vrHaloN)" opacity={0.6 + brillo * 0.4} />
    <path d="M820 860 L-300 1500 L-300 1800 Z M820 860 L1500 1700 L1200 1800 Z" fill="#FFE9B8" opacity={0.08} />
    <g filter="url(#b22)">
      {Array.from({length: 7}, (_, i) => <rect key={i} x={-200 + i * 220} y={860 + (i % 2) * 30} width={180} height={220} fill={i % 2 ? '#6A4A6A' : '#4A4A78'} opacity={0.7} />)}
      {Array.from({length: 7}, (_, i) => <rect key={`t${i}`} x={-210 + i * 220} y={840 + (i % 2) * 30} width={200} height={40} fill={i % 2 ? '#E8904A' : '#5AA8D8'} opacity={0.7} />)}
    </g>
    {/* toldos cercanos */}
    {[0, 1].map((l) => (
      <g key={l} transform={`translate(${l ? 640 : -120} 470)`}>
        {Array.from({length: 7}, (_, i) => <path key={i} d={`M${i * 80} 0 L${i * 80 + 80} 0 L${i * 80 + 80} 110 Q${i * 80 + 40} 150 ${i * 80} 110 Z`} fill={i % 2 ? CR : l ? NA : AZ} />)}
        <rect x={0} y={-30} width={560} height={34} fill={l ? NAO : AZO} />
      </g>
    ))}
    {/* guirnalda */}
    <path d="M-100 640 Q540 760 1180 640" stroke="#3A2A20" strokeWidth={4} fill="none" />
    {Array.from({length: 13}, (_, i) => { const u = i / 12, bx = lerp(-100, 1180, u), by = 640 + Math.sin(u * Math.PI) * 60; return <g key={i}><circle cx={bx} cy={by + 14} r={13} fill={i % 3 === 0 ? '#FFE6A0' : i % 3 === 1 ? '#FFC0A0' : '#C0E8FF'} /><circle cx={bx} cy={by + 14} r={30} fill="#FFE6A0" opacity={0.18} /></g>; })}
    {/* cajas de verdura al fondo */}
    {[[60, 1060, '#4E9A34'], [250, 1080, '#E8486A'], [830, 1060, '#F28A2E'], [1010, 1080, '#7CC244']].map(([cx, cy, col], i) => (
      <g key={i} transform={`translate(${cx} ${cy})`}>
        {Array.from({length: 6}, (_, j) => <circle key={j} cx={-60 + j * 24} cy={-14 - (j % 2) * 12} r={22} fill={col as string} opacity={0.85} />)}
        <rect x={-90} y={-10} width={180} height={80} rx={6} fill="url(#vrMadera)" />
        <path d="M-90 20 L90 20 M-90 46 L90 46" stroke="#5A3214" strokeWidth={4} />
      </g>
    ))}
    {/* motas en el rayo */}
    {Array.from({length: 14}, (_, i) => <circle key={i} cx={(rnd(i, 81) * 1080 + t * 12) % 1080} cy={700 + rnd(i, 82) * 700 + Math.sin(t + i) * 20} r={3 + rnd(i, 83) * 4} fill="#FFF1C8" opacity={0.35} />)}
  </g>
);

// Lona del ring partida (azul / naranja), postes y cuerdas
const Ring: React.FC<{t: number; y0?: number}> = ({t, y0 = 1160}) => (
  <g>
    {[0, 1, 2].map((i) => <path key={i} d={`M-100 ${y0 - 220 + i * 70} Q540 ${y0 - 200 + i * 70 + Math.sin(t * 2 + i) * 6} 1180 ${y0 - 220 + i * 70}`} stroke={i === 1 ? CR : '#E8486A'} strokeWidth={14} fill="none" opacity={0.9} />)}
    <path d={`M-200 ${y0} L540 ${y0} L540 2300 L-200 2300 Z`} fill="url(#vrLonaA)" />
    <path d={`M540 ${y0} L1280 ${y0} L1280 2300 L540 2300 Z`} fill="url(#vrLonaN)" />
    {Array.from({length: 8}, (_, i) => <path key={i} d={`M${-200 + i * 200} ${y0} L${-500 + i * 300} 2300`} stroke="#fff" strokeOpacity={0.08} strokeWidth={4} />)}
    <rect x={-200} y={y0} width={1480} height={18} fill="#fff" opacity={0.3} />
    <rect x={20} y={y0 - 300} width={34} height={310} rx={10} fill={AZO} />
    <rect x={1026} y={y0 - 300} width={34} height={310} rx={10} fill={NAO} />
  </g>
);

// Arena oscura con focos (podio)
const Arena: React.FC<{t: number; luz?: number}> = ({t, luz = 0}) => (
  <g>
    <rect x={-700} y={-400} width={2480} height={2900} fill="url(#vrArena)" />
    {Array.from({length: 5}, (_, i) => <g key={i}>{Array.from({length: 12}, (_, j) => <circle key={j} cx={-60 + j * 100 + (i % 2) * 50} cy={520 + i * 70} r={26} fill="#5A3A7A" opacity={0.5 - i * 0.05} />)}</g>)}
    {[-1, 1].map((l) => <path key={l} d={`M${540 + l * 520} 440 L${540 + l * 40 - 160} 1500 L${540 + l * 40 + 160} 1500 Z`} fill="url(#vrCono)" opacity={0.45 + luz * 0.5} transform={`rotate(${Math.sin(t * 1.2 + l) * 4} ${540 + l * 520} 440)`} />)}
    <ellipse cx={540} cy={1500} rx={700} ry={140} fill="#FFE6A0" opacity={0.08 + luz * 0.15} />
    <rect x={-700} y={1420} width={2480} height={900} fill="#1A0E2E" />
    <rect x={-700} y={1420} width={2480} height={10} fill="#FFD84A" opacity={0.35} />
  </g>
);

// Podio de tres escalones (centro x 540, suelo y 1430)
const Podio: React.FC<{x?: number}> = ({x = 540}) => (
  <g transform={`translate(${x} 0)`}>
    <g filter="url(#vrMetal)">
      <rect x={-130} y={1010} width={260} height={420} fill="#F4EEDD" />
      <rect x={-390} y={1130} width={260} height={300} fill="#D9D2C0" />
      <rect x={130} y={1200} width={260} height={230} fill="#C8C0AE" />
    </g>
    <Txt x={0} y={1180} s={120} c={AM}>1</Txt>
    <Txt x={-260} y={1290} s={90} c="#9AA4B0">2</Txt>
    <Txt x={260} y={1340} s={90} c="#C88A50">3</Txt>
  </g>
);
// Etiqueta con rebote (texto ≥ 44 px)
const Etiqueta: React.FC<{x: number; y: number; texto: string; k: number; c?: string; tinta?: string; s?: number; r?: number}> = ({x, y, texto, k, c = CR, tinta = '#2A1710', s = 1, r = 0}) => {
  if (k <= 0) return null;
  const w = texto.length * 27 + 60;
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${back(k) * s})`}>
      <rect x={-w / 2 + 6} y={-34} width={w} height={80} rx={40} fill="#000" opacity={0.25} />
      <rect x={-w / 2} y={-40} width={w} height={80} rx={40} fill={c} />
      <Txt x={0} y={16} s={46} c={tinta}>{texto}</Txt>
    </g>
  );
};

// Trozo de camote partido (sin cara) para los platos
const TrozoCamote: React.FC<{x: number; y: number; s?: number; r?: number}> = ({x, y, s = 1, r = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <ellipse rx={70} ry={44} fill="#8A2E3E" />
    <ellipse rx={60} ry={36} fill="url(#vrCamoteIn)" />
    <ellipse cx={-18} cy={-12} rx={18} ry={8} fill="#fff" opacity={0.45} />
  </g>
);

// Composición del ring (gancho y cierre)
const Pesaje: React.FC<{t: number; a: number; bB: Boca; bC: Boca; alzaB?: number; alzaC?: number; mB?: number; mC?: number; pizarra?: boolean; brillo?: number}> = ({t, a, bB, bC, alzaB = 0, alzaC = 0, mB = 1, mC = -1, pizarra = true, brillo = 0}) => (
  <g>
    <Mercado t={t} brillo={brillo} />
    <Ring t={t} />
    {pizarra ? (
      <g transform="translate(540 540)">
        <rect x={-350} y={-62} width={700} height={116} rx={20} fill="#1C2622" stroke="#8A6A3A" strokeWidth={10} />
        <Txt x={-170} y={20} s={52} c="#8EDCFF">DEFINICIÓN</Txt>
        <Txt x={20} y={20} s={40} c={CR}>vs</Txt>
        <Txt x={190} y={20} s={52} c="#FFB866">VOLUMEN</Txt>
      </g>
    ) : null}
    <ellipse cx={210} cy={1250} rx={300} ry={330} fill="url(#vrHaloA)" opacity={0.7} />
    <ellipse cx={870} cy={1300} rx={280} ry={300} fill="url(#vrHaloN)" opacity={0.6} />
    <Balanza t={t} x={540} y={680} s={0.9} a={a}
      izq={<Cuenco x={0} y={0} s={0.85} lleno />}
      der={<g><TrozoCamote x={-60} y={-24} r={-10} /><TrozoCamote x={60} y={-30} r={14} />{[-20, 20, 0].map((xx, i) => <circle key={i} cx={xx} cy={-60 - i * 24} r={24} fill="url(#vrArveja)" />)}</g>} />
    <Lechuga t={t} x={80} y={1680} s={0.66} r={-6} boca="feliz" mx={1} my={-0.5} />
    <Pepino t={t} x={430} y={1640} s={0.62} r={Math.sin(t * 2) * 3} boca={bB} mx={0.6} my={-0.6} />
    <Brocoli t={t} x={235} y={1580} s={1.15} r={Math.sin(t * 2.4) * 3} boca={bB} mx={mB} my={-0.3} guantes alza={alzaB} />
    {[0, 1, 2, 3].map((i) => <Arveja key={i} t={t} x={600 + i * 66} y={1610 - Math.abs(Math.sin(t * 6 + i)) * 18} s={0.68} gorra={[AZ, NA, AM, '#E8486A'][i]} mx={0.5} my={-0.5} boca={bC === 'triste' ? 'o' : 'feliz'} />)}
    <Camote t={t} x={860} y={1580} s={1.2} r={Math.sin(t * 2.2 + 1) * 3} boca={bC} mx={mC} my={-0.3} guantes alza={alzaC} />
    {/* primer plano: cuerda del ring y hojas desenfocadas */}
    <path d="M-100 1700 Q540 1730 1180 1700" stroke="#E8486A" strokeWidth={22} fill="none" />
    <g filter="url(#b8)" opacity={0.85}>
      <path d={blob(120, 14, 40, 0.3)} transform="translate(-20 1560)" fill="#2E6B2A" />
      <path d={blob(110, 14, 41, 0.3)} transform="translate(1100 1500)" fill="#C2560F" />
    </g>
  </g>
);

// e0 · «Tu ensalada de definición puede arruinarte el volumen.»
const EscGancho: React.FC<E> = ({t, d, c}) => {
  const tDe = c('definición'), tAr = c('arruinarte'), tCut = c('volumen') - 0.06;
  const vuelca = back(prog(t, tAr - 0.05, tAr + 0.28));
  const a = lerp(-7 + Math.sin(t * 9) * 1.8, 13, vuelca);
  const B = t >= tCut;
  const z = B ? lerp(1.55, 1.68, prog(t, tCut, d)) : lerp(1.0, 1.07, ease(prog(t, 0, tCut)));
  return (
    <g>
      <LuzDefs />
      <VrDefs />
      <Cam z={z} fx={B ? 790 : 540} fy={B ? 1130 : 1000}>
        <Pesaje t={t} a={a} bB={t < tAr ? 'risa' : 'feliz'} bC={B ? 'o' : t < tAr ? 'feliz' : 'triste'} alzaB={0.5 * golpe(t, tDe, 0.5)} alzaC={B ? 0.9 : 0.2} mB={t < tAr ? 1 : 0.6} mC={t < tAr ? -1 : -0.4} pizarra={!B} />
        <Estallido x={840} y={1040} k={prog(t, tAr + 0.1, tAr + 0.45)} c={NA} />
        <Estallido x={760} y={1070} k={prog(t, tCut, tCut + 0.35)} c={AM} s={0.8} />
      </Cam>
      <Vin />
    </g>
  );
};

// e1 · «Dos platos, dos listas y una papa sorpresa.»
const PlatoArriba: React.FC<{t: number; x: number; y: number; k: number; azul: boolean}> = ({t, x, y, k, azul}) => (
  <g transform={`translate(${x} ${y}) scale(${0.6 + 0.4 * back(k)})`}>
    <circle cx={14} cy={20} r={236} fill="#000" opacity={0.25} />
    <circle r={236} fill={azul ? '#BFE6F7' : '#FFD9AE'} />
    <circle r={190} fill="url(#vrPlato)" />
    {azul ? (
      <g>
        <g filter="url(#vrVeg)">{[[-70, -60], [60, -80], [-10, 10]].map(([a, b], i) => <g key={i}>{[[0, 0, 46], [-34, -20, 32], [34, -20, 32], [-30, 26, 30], [30, 26, 30]].map(([p, q, rr], j) => <circle key={j} cx={a + p} cy={b + q} r={rr} fill="url(#vrFlor)" />)}</g>)}</g>
        <Rodaja x={-80} y={90} r={50} rot={10} /><Rodaja x={20} y={110} r={46} rot={40} /><Rodaja x={100} y={60} r={44} />
        <path d={blob(60, 16, 12, 0.3)} transform="translate(110 -10)" fill="#9BD25E" />
        <Cara t={t} x={-10} y={0} s={0.34} boca="feliz" mx={0.5} />
      </g>
    ) : (
      <g>
        <TrozoCamote x={-70} y={-60} s={1.1} r={-20} /><TrozoCamote x={70} y={-40} s={1.05} r={30} /><TrozoCamote x={-20} y={60} s={1.1} r={5} />
        {Array.from({length: 9}, (_, i) => <circle key={i} cx={60 + (i % 3) * 36} cy={50 + Math.floor(i / 3) * 34} r={19} fill="url(#vrArveja)" />)}
        <Cara t={t + 0.5} x={-20} y={50} s={0.3} boca="feliz" mx={-0.5} />
      </g>
    )}
  </g>
);
const Lista: React.FC<{x: number; y: number; r: number; k: number; c: string; titulo: string}> = ({x, y, r, k, c, titulo}) => {
  if (k <= 0) return null;
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${lerp(2.2, 1, easeOut(k))})`} opacity={clamp(k * 3)}>
      <rect x={-150} y={-170} width={300} height={360} rx={18} fill="#000" opacity={0.25} transform="translate(10 12)" />
      <rect x={-150} y={-170} width={300} height={360} rx={18} fill="#FFFDF4" />
      <rect x={-150} y={-170} width={300} height={80} rx={18} fill={c} />
      <Txt x={0} y={-114} s={44} c="#fff">{titulo}</Txt>
      {[0, 1, 2, 3].map((i) => <g key={i}><circle cx={-110} cy={-40 + i * 60} r={16} fill={c} opacity={0.3} /><path d={`M-120 ${-40 + i * 60} l8 8 l14 -16`} stroke={c} strokeWidth={6} fill="none" /><rect x={-80} y={-48 + i * 60} width={170 - i * 20} height={16} rx={8} fill="#C9C2AE" /></g>)}
      <rect x={-30} y={-186} width={60} height={30} rx={6} fill="#C9A060" opacity={0.8} />
    </g>
  );
};
const EscDos: React.FC<E> = ({t, d, c}) => {
  const tPl = c('platos'), tLi = c('listas'), tPa = c('papa'), tSo = c('sorpresa');
  const cut = tPa - 0.14;
  if (t < cut) {
    const k1 = prog(t, tPl - 0.2, tPl + 0.1), k2 = prog(t, tPl - 0.05, tPl + 0.25);
    return (
      <g>
        <LuzDefs />
        <VrDefs />
        <Cam z={lerp(1.0, 1.08, prog(t, 0, cut))} fx={540} fy={1000} rot={lerp(-2, 1, prog(t, 0, cut))}>
          <rect x={-400} y={-200} width={1900} height={2400} fill="url(#vrLonaN)" />
          <path d="M-400 -200 L1500 -200 L1500 300 L-400 1900 Z" fill="url(#vrLonaA)" />
          <path d="M1500 300 L-400 1900" stroke={CR} strokeWidth={14} opacity={0.8} />
          {Array.from({length: 12}, (_, i) => <path key={i} d={`M${-400 + i * 180} -200 L${-400 + i * 180} 2200`} stroke="#fff" strokeOpacity={0.06} strokeWidth={4} />)}
          {[470, 500, 530].map((yy, i) => <path key={i} d={`M-200 ${yy} L1300 ${yy}`} stroke={i === 1 ? CR : '#E8486A'} strokeWidth={14} />)}
          {[60, 100, 140].map((xx, i) => <path key={`l${i}`} d={`M${xx} 460 L${xx} 1700`} stroke={i === 1 ? CR : '#E8486A'} strokeWidth={14} />)}
          <circle cx={100} cy={500} r={46} fill={AZO} /><circle cx={100} cy={500} r={22} fill="#fff" opacity={0.3} />
          <PlatoArriba t={t} x={360} y={780} k={k1} azul />
          <PlatoArriba t={t} x={720} y={1230} k={k2} azul={false} />
          <Lista x={820} y={760} r={8} k={prog(t, tLi - 0.1, tLi + 0.12)} c={AZO} titulo="DEFINIR" />
          <Lista x={260} y={1290} r={-6} k={prog(t, tLi + 0.05, tLi + 0.27)} c={NAO} titulo="VOLUMEN" />
          <Estallido x={360} y={780} k={prog(t, tPl, tPl + 0.35)} c="#fff" s={2} />
          <Estallido x={720} y={1230} k={prog(t, tPl + 0.15, tPl + 0.5)} c="#fff" s={2} />
          {/* la manta con la papa asoma en la esquina */}
          <g transform="translate(930 1560)"><path d={blob(150, 12, 44, 0.2)} fill="#B8283E" /><path d="M-120 -40 L120 -40 M-120 20 L120 20 M-40 -130 L-40 130 M40 -130 L40 130" stroke={CR} strokeWidth={14} opacity={0.6} /></g>
        </Cam>
        <Vin />
      </g>
    );
  }
  const lift = ease(prog(t, tSo - 0.1, tSo + 0.12)) * (1 - ease(prog(t, tSo + 0.42, tSo + 0.55)));
  const borde = lerp(1330, 1150, lift);
  const zz = lerp(1.0, 1.08, prog(t, cut, d));
  return (
    <g>
      <LuzDefs />
      <VrDefs />
      <Cam z={zz} fx={540} fy={1080}>
        <Mercado t={t} />
        <Ring t={t} y0={1200} />
        <ellipse cx={540} cy={1200} rx={420} ry={360} fill="url(#vrHaloN)" opacity={0.6} />
        <Papa t={t} x={560} y={1290} s={1.1} boca="o" mx={-0.8} my={0} />
        {/* manta de cuadros que cae hasta el suelo: el borde de delante se levanta en «sorpresa» y asoman los ojos */}
        <Sombra x={560} y={1400} rx={330} />
        <g filter="url(#vrTela)">
          <path d={`M250 1400 C240 1100 360 900 560 900 C760 900 880 1100 870 1400 Q790 1380 740 ${lerp(1395, borde + 50, 0.9)} Q650 ${borde} 560 ${borde} Q470 ${borde} 380 ${lerp(1395, borde + 50, 0.9)} Q330 1380 250 1400 Z`} fill="#C02A40" />
        </g>
        <g opacity={0.5} stroke={CR} strokeWidth={16} fill="none">
          {[400, 480, 640, 720].map((xx) => <path key={xx} d={`M${xx} ${930 + Math.abs(xx - 560) * 0.5} Q${xx + (xx - 560) * 0.15} 1150 ${xx + (xx - 560) * 0.25} ${Math.min(1395, borde + Math.abs(xx - 560) * 0.9)}`} />)}
          {[1000, 1120, 1240].map((yy) => <path key={yy} d={`M${300 - (yy - 1000) * 0.15} ${yy} Q560 ${yy - 40} ${820 + (yy - 1000) * 0.15} ${yy}`} />)}
        </g>
        {Array.from({length: 12}, (_, i) => <path key={i} d={`M${270 + i * 50} 1398 l-4 26`} stroke={CR} strokeWidth={6} opacity={i > 2 && i < 9 ? 0 : 0.8} />)}
        <Brocoli t={t} x={170} y={1580} s={0.78} boca={t > tSo ? 'o' : 'feliz'} mx={1} my={-0.4} guantes alza={0.2} />
        <Camote t={t} x={920} y={1590} s={0.8} boca={t > tSo ? 'o' : 'feliz'} mx={-1} my={-0.4} guantes alza={0.2} />
        <Txt x={840} y={940} s={120} c={AM} o={prog(t, tSo, tSo + 0.1)}>?</Txt>
        <Txt x={280} y={980} s={90} c={AM} o={prog(t, tSo + 0.1, tSo + 0.2)}>?</Txt>
      </Cam>
      <Vin />
    </g>
  );
};

// e2 · «Un plato enorme de brócoli: menos calorías que una cucharada de aceite.»
const FondoAzul: React.FC<{t: number}> = ({t}) => (
  <g>
    <rect x={-700} y={-400} width={2480} height={2900} fill="url(#vrAzulejo)" />
    <path d="M-200 300 L500 300 L1200 1800 L300 1800 Z" fill="#E8F8FF" opacity={0.08} />
    {Array.from({length: 12}, (_, i) => <circle key={i} cx={rnd(i, 91) * 1200 - 60 + Math.sin(t * 0.5 + i) * 10} cy={520 + rnd(i, 92) * 900} r={40 + rnd(i, 93) * 70} fill="url(#vrHaloA)" opacity={0.35} />)}
    <g filter="url(#b22)">{[0, 1, 2].map((i) => <path key={i} d={`M-200 ${720 + i * 60} Q540 ${760 + i * 60} 1300 ${720 + i * 60}`} stroke={i === 1 ? CR : '#E8486A'} strokeWidth={22} fill="none" opacity={0.6} />)}</g>
    <rect x={-700} y={1330} width={2480} height={1000} fill="#0E3A5C" />
    <rect x={-700} y={1330} width={2480} height={12} fill="#8ACBE6" opacity={0.5} />
  </g>
);
const EscBrocoli: React.FC<E> = ({t, d, c}) => {
  const tEn = c('enorme'), tMe = c('menos'), tCal = c('calorías'), tCu = c('cucharada'), tAc = c('aceite');
  const crece = back(prog(t, tEn - 0.1, tEn + 0.25));
  const flip = back(prog(t, tCal - 0.08, tCal + 0.3));
  const a = lerp(-12, 12, flip) + Math.sin(t * 8) * (1 - flip) * 1.2;
  const B = t >= tMe - 0.05;
  const push = ease(prog(t, tCu - 0.1, tCu + 0.4));
  const z = B ? lerp(1.0, 1.18, push) : lerp(1.36, 1.46, prog(t, 0, tMe));
  const fx = B ? lerp(540, 700, push) : 290, fy = B ? lerp(1000, 1030, push) : 1060;
  const monte = 0.75 + 0.35 * crece;
  return (
    <g>
      <LuzDefs />
      <VrDefs />
      <Cam z={z} fx={fx} fy={fy}>
        <FondoAzul t={t} />
        {/* suelo: caja de brócoli a la izquierda y botella de aceite a la derecha */}
        <rect x={-700} y={1420} width={2480} height={900} fill="#0B2E4A" />
        <g transform="translate(150 1560)">
          <g filter="url(#vrVeg)">{Array.from({length: 7}, (_, i) => <circle key={i} cx={-130 + i * 44} cy={-100 - (i % 2) * 26} r={42} fill="url(#vrFlor)" />)}</g>
          <rect x={-170} y={-90} width={340} height={150} rx={10} fill="url(#vrMadera)" />
          <path d="M-170 -30 L170 -30 M-170 20 L170 20" stroke="#5A3214" strokeWidth={6} />
        </g>
        <g transform="translate(930 1570)">
          <Sombra x={0} y={10} rx={110} />
          <g filter="url(#vrLiso)"><path d="M-70 0 L-70 -220 C-70 -270 -30 -290 -26 -330 L-26 -400 L26 -400 L26 -330 C30 -290 70 -270 70 -220 L70 0 Z" fill="#E8B830" opacity={0.92} /></g>
          <rect x={-34} y={-430} width={68} height={40} rx={8} fill="#2E6B2A" />
          <rect x={-60} y={-190} width={120} height={110} rx={10} fill={CR} />
          <circle cx={0} cy={-135} r={30} fill="#7CA03A" />
          <path d="M-50 -250 L-50 -30" stroke="#fff" strokeWidth={12} opacity={0.4} strokeLinecap="round" />
        </g>
        <Balanza t={t} x={540} y={700} s={1.15} a={a}
          izq={<g transform={`scale(${monte})`}>
            <g filter="url(#vrVeg)">{Array.from({length: 11}, (_, i) => <circle key={i} cx={-150 + (i % 6) * 60} cy={-30 - Math.floor(i / 6) * 60 - (i % 2) * 14} r={44} fill="url(#vrFlor)" />)}</g>
            <Brocoli t={t} x={0} y={-30} s={0.5} boca={B && t > tCal ? 'o' : 'risa'} mx={B ? 1 : 0} my={-0.5} />
          </g>}
          der={<Cuchara t={t} x={-40} y={-50} s={0.78} r={-6} boca={t > tCal + 0.2 ? 'risa' : 'feliz'} mx={-0.8} my={-0.3} />} />
        <Estallido x={200} y={900} k={prog(t, tEn, tEn + 0.35)} c="#B6E07A" s={1.4} />
        <Estallido x={880} y={980} k={prog(t, tCal + 0.2, tCal + 0.55)} c={AM} s={1.2} />
        {/* gotitas de aceite que brillan al caer el platillo */}
        {B ? [0, 1, 2].map((i) => { const q = prog(t, tAc - 0.1 + i * 0.06, tAc + 0.4 + i * 0.06); return q > 0 && q < 1 ? <circle key={i} cx={860 + (i - 1) * 50} cy={1060 + q * 60} r={10} fill="#F2C230" opacity={1 - q} /> : null; }) : null}
        <g filter="url(#b8)"><path d={blob(110, 14, 50, 0.3)} transform="translate(-30 1500)" fill="#2E6B2A" /><path d={blob(90, 14, 51, 0.3)} transform="translate(1100 1520)" fill="#F2C230" opacity={0.8} /></g>
      </Cam>
      {B ? (
        <g>
          <Etiqueta x={250} y={1200} texto="200 g · 68 kcal" k={prog(t, tMe, tMe + 0.25)} c="#CFF3B0" s={1.05 * (1 - push * 0.2)} />
          <Etiqueta x={800} y={1260} texto="1 cda · 119 kcal" k={prog(t, tCu - 0.15, tCu + 0.1)} c={AM} s={1.05} />
          <Fuente x={540} y={1480} texto="USDA FoodData Central" k={prog(t, tCal, tCal + 0.3)} />
        </g>
      ) : null}
      <Vin />
    </g>
  );
};

// e3 · «El pepino y la lechuga son casi pura agua.»
const FondoTabla: React.FC<{t: number}> = ({t}) => (
  <g>
    <rect x={-700} y={-400} width={2480} height={2900} fill="url(#vrAzulejo)" />
    {Array.from({length: 8}, (_, i) => <path key={i} d={`M-100 ${480 + i * 110} L1180 ${480 + i * 110}`} stroke="#fff" strokeOpacity={0.12} strokeWidth={4} />)}
    {Array.from({length: 10}, (_, i) => <path key={`v${i}`} d={`M${i * 120} 460 L${i * 120} 1300`} stroke="#fff" strokeOpacity={0.12} strokeWidth={4} />)}
    <path d="M700 420 L1180 420 L600 1500 L120 1500 Z" fill="#F4FCFF" opacity={0.12} />
    {Array.from({length: 10}, (_, i) => <circle key={i} cx={300 + rnd(i, 95) * 700 + Math.sin(t + i) * 20} cy={560 + ((rnd(i, 96) * 700 + t * 40) % 700)} r={3 + rnd(i, 97) * 3} fill="#fff" opacity={0.4} />)}
    <rect x={-700} y={1300} width={2480} height={1000} fill="#1C4A6A" />
    <g filter="url(#vrMetal)"><rect x={-60} y={1270} width={1200} height={900} rx={30} fill="url(#vrMadera)" /></g>
    <rect x={-60} y={1270} width={1200} height={900} fill="#fff" filter="url(#madera)" opacity={0.35} />
    {[0, 1, 2, 3].map((i) => <ellipse key={i} cx={150 + i * 260} cy={1620 + (i % 2) * 50} rx={14} ry={20} fill="url(#vrGota)" opacity={0.8} />)}
    <g filter="url(#b8)"><path d={blob(110, 14, 220, 0.3)} transform="translate(980 1720)" fill="#4E9A34" /><Rodaja x={80} y={1740} r={90} /></g>
  </g>
);
const Probeta: React.FC<{x: number; y: number; nivel: number}> = ({x, y, nivel}) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-90} y={-720} width={180} height={720} rx={30} fill="#E8F8FF" opacity={0.25} />
    <clipPath id="vrProbC"><rect x={-84} y={-714} width={168} height={708} rx={26} /></clipPath>
    <g clipPath="url(#vrProbC)">
      <rect x={-90} y={-nivel * 700} width={180} height={720} fill="url(#vrGota)" opacity={0.85} />
      <path d={`M-90 ${-nivel * 700} Q0 ${-nivel * 700 - 14} 90 ${-nivel * 700}`} stroke="#fff" strokeWidth={6} fill="none" opacity={0.8} />
    </g>
    {Array.from({length: 9}, (_, i) => <path key={i} d={`M-90 ${-80 - i * 70} h${i % 2 ? 30 : 50}`} stroke="#fff" strokeWidth={5} opacity={0.8} />)}
    <rect x={-60} y={-700} width={20} height={660} rx={10} fill="#fff" opacity={0.35} />
    <rect x={-110} y={-740} width={220} height={30} rx={12} fill="#E8F8FF" opacity={0.6} />
  </g>
);
const EscAgua: React.FC<E> = ({t, d, c}) => {
  const tPe = c('pepino'), tLe = c('lechuga'), tCa = c('casi'), tAg = c('agua');
  const cut = tLe + 0.32;
  if (t < cut) {
    const corte = golpe(t, tPe + 0.05, 0.25);
    const entra = back(prog(t, tLe - 0.15, tLe + 0.15));
    const cuchillo = t < tPe + 0.05 ? lerp(-260, 0, easeIn(prog(t, 0, tPe + 0.05))) : -golpe(t, tPe + 0.05, 0.4) * 60 - 0;
    return (
      <g>
        <LuzDefs />
        <VrDefs />
        <Cam z={lerp(1.08, 1.16, prog(t, 0, cut))} fx={540} fy={1000}>
          <FondoTabla t={t} />
          <Pepino t={t} x={250} y={1420} s={1.05} r={-4} boca={t > tPe ? 'o' : 'feliz'} mx={1} my={0.3} sudor={1} />
          <Rodaja x={600} y={1250} r={150} rot={t * 6} />
          <Rodaja x={880} y={1200} r={120} rot={-20} />
          <Rodaja x={760} y={1430} r={110} rot={30} />
          {[[560, 1180], [650, 1300], [870, 1160], [780, 1420], [520, 1290]].map(([a, b], i) => <path key={i} d={GOTA} transform={`translate(${a} ${b + Math.sin(t * 3 + i) * 4}) scale(${1 + 0.3 * corte})`} fill="url(#vrGota)" />)}
          <g filter="url(#vrMetal)" transform={`translate(700 ${980 + cuchillo}) rotate(-12)`}>
            <path d="M-260 0 L160 0 L160 -40 C40 -110 -160 -90 -260 0 Z" fill="url(#vrAcero)" />
            <rect x={160} y={-42} width={200} height={50} rx={18} fill="#3A2418" />
          </g>
          <Estallido x={640} y={1080} k={prog(t, tPe + 0.05, tPe + 0.4)} c="#9FE3FF" s={1.2} />
          <Lechuga t={t} x={lerp(1350, 900, entra)} y={1560} s={0.8} r={-8} boca="o" mx={-1} sudor={1} />
        </Cam>
        <Vin />
      </g>
    );
  }
  const nivel = lerp(0.18, 0.94, ease(prog(t, cut, tAg + 0.1)));
  const flaco = back(prog(t, tAg, tAg + 0.25));
  return (
    <g>
      <LuzDefs />
      <VrDefs />
      <Cam z={lerp(1.0, 1.06, prog(t, cut, d))} fx={540} fy={960}>
        <FondoTabla t={t} />
        <ellipse cx={820} cy={1000} rx={260} ry={500} fill="url(#vrHaloA)" opacity={0.6} />
        <Probeta x={820} y={1430} nivel={nivel} />
        <Lechuga t={t} x={250} y={1500} s={0.95} r={Math.sin(t * 3) * 3} boca={t > tAg ? 'risa' : 'o'} mx={1} my={-0.6} sudor={1} />
        <Pepino t={t} x={530} y={1520} s={0.82} r={t > tAg ? Math.sin((t - tAg) * 14) * 6 * (1 - prog(t, tAg, d)) : 0} boca={t > tAg ? 'o' : 'feliz'} mx={1} my={-0.6} flaco={flaco} sudor={1 - flaco} />
        {/* gotas que vuelan de las verduras a la probeta */}
        {Array.from({length: 12}, (_, i) => {
          const t0 = cut + i * 0.08, q = prog(t, t0, t0 + 0.45);
          if (q <= 0 || q >= 1) return null;
          const de = i % 2 ? {x: 250, y: 1300} : {x: 530, y: 1250};
          return <path key={i} d={GOTA} transform={`translate(${lerp(de.x, 820, q)} ${lerp(de.y, 720, q) - Math.sin(q * Math.PI) * 200}) scale(1.2)`} fill="url(#vrGota)" />;
        })}
        <Estallido x={820} y={1430 - nivel * 700} k={prog(t, tAg, tAg + 0.35)} c="#fff" />
      </Cam>
      <Rot x={360} y={760} ax={740} ay={940} k={prog(t, tCa - 0.1, tCa + 0.2)}>casi todo agua</Rot>
      <Fuente x={540} y={1480} texto="USDA" k={prog(t, tCa, tCa + 0.25)} />
      <Vin />
    </g>
  );
};

// e4 · «Pero el que más llena no es ninguno de esos.»
const Cortina: React.FC<{x: number; top: number; h: number; w?: number}> = ({x, top, h, w = 300}) => (h <= 0 ? null : (
  <g>
    <rect x={x - w / 2} y={top} width={w} height={h} fill="url(#vrCortina)" />
    <path d={`M${x - w / 2} ${top + h} ${Array.from({length: 7}, (_, i) => `Q${x - w / 2 + (i + 0.5) * (w / 7)} ${top + h + 24} ${x - w / 2 + (i + 1) * (w / 7)} ${top + h}`).join(' ')}`} fill="#8A0E22" />
    <rect x={x - w / 2 - 20} y={top - 30} width={w + 40} height={40} rx={10} fill="url(#vrOro)" />
  </g>
));
const EscNinguno: React.FC<E> = ({t, d, c}) => {
  const tMa = c('más'), tNo = c('no'), tNi = c('ninguno'), tEs = c('esos');
  const orgullo = ease(prog(t, tMa - 0.1, tMa + 0.2)) * (1 - ease(prog(t, tNi - 0.1, tNi + 0.1)));
  const B = t >= tNo - 0.05;
  const cae = easeOut(prog(t, tEs - 0.1, tEs + 0.2));
  const bo: Boca = t < tMa ? 'feliz' : t < tNi ? 'risa' : t < tEs ? 'o' : 'triste';
  const mira = t < tNi ? -1 : 1;
  return (
    <g>
      <LuzDefs />
      <VrDefs />
      <Cam z={B ? lerp(1.28, 1.36, prog(t, tNo, d)) : lerp(1.0, 1.06, prog(t, 0, tNo))} fx={540} fy={B ? 1120 : 1020}>
        <Arena t={t} />
        <Podio />
        <ellipse cx={540} cy={1000} rx={240} ry={200} fill="url(#vrHaloN)" opacity={0.7} />
        {!B ? <Txt x={540} y={930 + Math.sin(t * 5) * 10} s={220} c={AM}>?</Txt> : null}
        <Cortina x={540} top={760} h={cae * 670} />
        <Brocoli t={t} x={230} y={1580} s={0.78} r={-orgullo * 10} boca={bo} mx={0.3} my={mira} />
        <Pepino t={t} x={540} y={1600} s={0.68} r={orgullo * 6} boca={bo} mx={0} my={mira} />
        <Lechuga t={t} x={850} y={1600} s={0.72} r={orgullo * 10} boca={bo} mx={-0.3} my={mira} />
        <Estallido x={540} y={1300} k={prog(t, tEs + 0.1, tEs + 0.4)} c="#FF6A7A" s={1.4} />
      </Cam>
      <Vin />
    </g>
  );
};

// e5 · «Entre treinta y ocho comidas, la papa hervida llenó más.»
const Figurita: React.FC<{i: number; x: number; y: number; k: number}> = ({i, x, y, k}) => {
  if (k <= 0) return null;
  const tp = i % 8;
  return (
    <g transform={`translate(${x} ${y}) scale(${back(k) * 0.9})`}>
      <ellipse cx={0} cy={30} rx={30} ry={7} fill="#000" opacity={0.3} />
      {tp === 0 ? <path d="M-36 10 C-40 -30 40 -30 36 10 C20 -6 -20 -6 -36 10 Z" fill="#E8A040" stroke="#A8641E" strokeWidth={3} /> : null}
      {tp === 1 ? <g><rect x={-32} y={-24} width={64} height={46} rx={20} fill="#C8843A" /><path d="M-14 -18 l8 12 M2 -20 l8 12" stroke="#F2C88A" strokeWidth={4} /></g> : null}
      {tp === 2 ? <g><circle r={28} fill="#D8283E" /><path d="M0 -26 q10 -16 22 -12" stroke="#4E9A34" strokeWidth={6} fill="none" /><circle cx={-9} cy={-9} r={7} fill="#fff" opacity={0.5} /></g> : null}
      {tp === 3 ? <g><circle r={28} fill="#F28A2E" />{[0, 1, 2, 3].map((j) => <circle key={j} cx={-12 + j * 8} cy={-6 + (j % 2) * 10} r={2} fill="#C2560F" />)}</g> : null}
      {tp === 4 ? <ellipse rx={22} ry={29} fill="#FFFDF0" stroke="#D8CFB0" strokeWidth={3} /> : null}
      {tp === 5 ? <g><circle r={27} fill="#D9A65E" />{[0, 1, 2, 3].map((j) => <circle key={j} cx={-10 + (j % 2) * 18} cy={-10 + Math.floor(j / 2) * 18} r={4} fill="#5A3214" />)}</g> : null}
      {tp === 6 ? <path d="M-34 -10 Q0 40 34 -14 Q0 20 -34 -10 Z" fill="#FFD84A" stroke="#B89A20" strokeWidth={3} /> : null}
      {tp === 7 ? <g><path d="M-30 20 L30 20 L30 -20 Z" fill="#FFD84A" /><circle cx={14} cy={6} r={5} fill="#E8B830" /></g> : null}
    </g>
  );
};
const EscTreinta: React.FC<E> = ({t, d, c}) => {
  const tTr = c('treinta'), tPa = c('papa'), tHe = c('hervida'), tLl = c('llenó');
  const cut = tPa - 0.1;
  const B = t >= cut;
  const sube = ease(prog(t, tPa - 0.05, tPa + 0.22));
  const salto = prog(t, tPa + 0.08, tPa + 0.38);
  const py = lerp(1560, 950, easeOut(salto)) - Math.sin(salto * Math.PI) * 180;
  const px = lerp(760, 540, salto);
  return (
    <g>
      <LuzDefs />
      <VrDefs />
      <Cam z={B ? lerp(1.0, 1.2, ease(prog(t, cut, d))) : lerp(1.06, 1.0, prog(t, 0, cut))} fx={540} fy={B ? lerp(960, 1060, prog(t, cut, d)) : 960}>
        <Arena t={t} luz={B ? sube : 0.4} />
        {/* 38 comidas: dos gradas al fondo (26) y una fila grande delante (12) */}
        <g opacity={B ? 1 - ease(prog(t, cut, cut + 0.4)) : 1}>
          {Array.from({length: 26}, (_, i) => {
            const fila = i < 13 ? 0 : 1, col = i - fila * 13;
            return <Figurita key={i} i={i * 3 + fila} x={60 + col * 80 + fila * 40} y={620 + fila * 92} k={prog(t, tTr - 0.1 + fila * 0.12 + col * 0.02, tTr + 0.12 + fila * 0.12 + col * 0.02)} />;
          })}
        </g>
        {Array.from({length: 12}, (_, i) => (
          <g key={`d${i}`} transform={`translate(${-60 + i * 100} ${1540 + (i % 2) * 40}) scale(1.7)`}><Figurita i={i * 5 + 2} x={0} y={0} k={prog(t, tTr + 0.2 + i * 0.03, tTr + 0.42 + i * 0.03)} /></g>
        ))}
        <Podio />
        {B ? <ellipse cx={540} cy={900} rx={260} ry={260} fill="url(#vrHaloN)" opacity={sube} /> : null}
        {/* naranja (2.º) y avena (3.º) */}
        <g transform="translate(280 1080)"><circle r={62} fill="#F28A2E" /><circle cx={-20} cy={-20} r={16} fill="#fff" opacity={0.4} /><Cara t={t} x={0} y={-4} s={0.3} boca="feliz" mx={0.6} sep={60} /></g>
        <g transform="translate(800 1196)"><Cuenco x={0} y={0} s={0.55} c="#F4E6C8" /><path d={blob(70, 14, 61, 0.25)} transform="translate(0 -28) scale(1 0.45)" fill="#E8D2A0" /><Cara t={t + 1} x={0} y={-10} s={0.26} boca="feliz" mx={-0.6} sep={70} /></g>
        {salto > 0 ? <Papa t={t} x={px} y={py} s={1.05} boca="feliz" mx={0} my={-0.2} medalla={prog(t, tLl - 0.1, tLl + 0.15)} vapor={salto >= 1} /> : null}
        <Cortina x={540} top={760} h={(1 - sube) * 250} />
        <Estallido x={540} y={880} k={prog(t, tHe, tHe + 0.4)} c={AM} s={1.8} />
        <g transform="translate(990 1470)"><path d="M-70 20 C-80 -60 80 -60 70 20 C40 -10 -40 -10 -70 20 Z" fill="#E8A040" /><Cara t={t} x={0} y={-20} s={0.32} boca={B ? 'triste' : 'o'} mx={-1} my={-0.6} sep={60} /></g>
      </Cam>
      <Rot x={300} y={B ? -200 : 900} ax={320} ay={780} k={B ? 0 : prog(t, tTr + 0.3, tTr + 0.6)}>38 comidas</Rot>
      {B ? <Etiqueta x={540} y={1320} texto="papa hervida" k={prog(t, tHe, tHe + 0.25)} c={AM} /> : null}
      <Fuente x={540} y={1480} texto="Holt et al. 1995" k={prog(t, tTr + 0.2, tTr + 0.5)} />
      <Vin />
    </g>
  );
};

// e6 · «En volumen es al revés: si te llenas rápido, no comes.»
const EST = 'M-60 -380 L40 -380 L40 -250 C40 -170 90 -140 170 -150 C300 -160 360 -40 330 90 C290 260 100 330 -60 280 C-240 220 -300 40 -240 -100 C-200 -190 -80 -200 -60 -260 Z';
const EST_IN = 'M-30 -380 L10 -380 L10 -240 C10 -140 80 -105 170 -115 C270 -120 310 -30 290 80 C255 225 95 285 -55 245 C-205 195 -255 45 -205 -80 C-170 -160 -60 -170 -30 -235 Z';
const PlatoPollo: React.FC<{t: number; x: number; y: number; s?: number; boca?: Boca}> = ({t, x, y, s = 1, boca = 'triste'}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <Sombra x={0} y={20} rx={190} />
    <ellipse cx={0} cy={0} rx={190} ry={60} fill="url(#vrPlato)" />
    <path d={blob(80, 14, 70, 0.2)} transform="translate(-60 -30) scale(1 0.6)" fill="#FFFDF4" />
    {Array.from({length: 12}, (_, i) => <ellipse key={i} cx={-110 + rnd(i, 75) * 110} cy={-50 + rnd(i, 76) * 40} rx={7} ry={3} fill="#E8E0C8" />)}
    <g filter="url(#vrPapa)"><path d="M10 -40 C30 -110 150 -110 150 -50 C150 -10 90 0 60 -10 L20 10 C0 14 -6 -10 10 -40 Z" fill="url(#vrPollo)" /></g>
    <Cara t={t} x={90} y={-60} s={0.3} boca={boca} mx={1} my={-0.4} sep={60} />
  </g>
);
const EscReves: React.FC<E> = ({t, d, c}) => {
  const tVo = c('volumen'), tRe = c('revés'), tSi = c('si'), tRa = c('rápido'), tNo = c('no'), tCo = c('comes');
  const cut = tSi - 0.06;
  if (t < cut) {
    const gira = ease(prog(t, tRe - 0.3, tRe + 0.06));
    const cs = Math.cos(gira * Math.PI);
    const alza = back(prog(t, tRe, tRe + 0.3));
    return (
      <g>
        <LuzDefs />
        <VrDefs />
        <Cam z={lerp(1.0, 1.1, ease(prog(t, 0, cut)))} fx={540} fy={1000} rot={lerp(2, -1, prog(t, 0, cut))}>
          <rect x={-700} y={-400} width={2480} height={2900} fill="url(#vrNaranja)" />
          {[-1, 1].map((l) => <path key={l} d={`M${540 + l * 480} 440 L${540 + l * 60 - 200} 1600 L${540 + l * 60 + 200} 1600 Z`} fill="url(#vrCono)" opacity={0.6} />)}
          {Array.from({length: 12}, (_, i) => <circle key={i} cx={rnd(i, 101) * 1080} cy={500 + rnd(i, 102) * 500 + Math.sin(t + i) * 10} r={30 + rnd(i, 103) * 40} fill="url(#vrHaloN)" opacity={0.4} />)}
          <Ring t={t} y0={1220} />
          <rect x={-200} y={1220} width={1480} height={1100} fill="url(#vrLonaN)" />
          <ellipse cx={540} cy={1200} rx={420} ry={460} fill="url(#vrHaloN)" opacity={0.7} />
          {/* cartel que gira: DEFINICIÓN → VOLUMEN */}
          <path d="M340 440 L340 580 M740 440 L740 580" stroke="#3A2418" strokeWidth={6} />
          <g transform={`translate(540 640) scale(${0.04 + Math.abs(cs) * 0.96} 1)`}>
            <rect x={-310} y={-70} width={620} height={140} rx={24} fill={cs > 0 ? AZO : NAO} />
            <rect x={-296} y={-56} width={592} height={112} rx={16} fill="none" stroke={CR} strokeWidth={5} opacity={0.6} />
            <Txt x={0} y={24} s={70} c="#fff">{cs > 0 ? 'DEFINICIÓN' : 'VOLUMEN'}</Txt>
          </g>
          <Brocoli t={t} x={110} y={1640} s={0.62} r={8} boca="o" mx={1} my={-0.5} />
          {[0, 1, 2, 3].map((i) => <Arveja key={i} t={t} x={850 + (i % 2) * 90} y={1440 + Math.floor(i / 2) * 110 - Math.abs(Math.sin(t * 7 + i)) * 30 * alza} s={0.7} gorra={[AZ, NA, AM, '#E8486A'][i]} boca={alza > 0.5 ? 'risa' : 'feliz'} mx={-0.6} my={-0.4} />)}
          <Camote t={t} x={500} y={1560} s={1.38} r={Math.sin(t * 3) * 3} boca={t > tRe ? 'risa' : 'feliz'} mx={0} my={-0.6} guantes alza={0.3 + 0.7 * alza} abre={alza * 0.4} />
          <Estallido x={540} y={640} k={prog(t, tRe, tRe + 0.35)} c={AM} s={2.4} />
          <Estallido x={500} y={1100} k={prog(t, tVo, tVo + 0.35)} c="#fff" s={1.4} />
          <path d="M-100 1720 Q540 1750 1180 1720" stroke="#E8486A" strokeWidth={24} fill="none" />
        </Cam>
        <Vin />
      </g>
    );
  }
  const llena = ease(prog(t, cut, tRa + 0.1));
  const lvl = lerp(250, -200, llena);
  const niega = t > tNo ? Math.sin((t - tNo) * 24) * 9 * (1 - prog(t, tNo, tNo + 0.55)) : 0;
  const aparta = easeOut(prog(t, tCo - 0.05, tCo + 0.3));
  return (
    <g>
      <LuzDefs />
      <VrDefs />
      <Cam z={lerp(1.0, 1.06, prog(t, cut, d))} fx={540} fy={960}>
        <rect x={-700} y={-400} width={2480} height={2900} fill="url(#vrNaranja)" />
        {Array.from({length: 9}, (_, i) => <circle key={i} cx={rnd(i, 111) * 1080} cy={520 + rnd(i, 112) * 800} r={50 + rnd(i, 113) * 60} fill="#FFD0A0" opacity={0.12} />)}
        <rect x={-700} y={1420} width={2480} height={900} fill="url(#vrMadera)" />
        <rect x={-700} y={1420} width={2480} height={900} fill="#fff" filter="url(#madera)" opacity={0.3} />
        <ellipse cx={500} cy={1000} rx={440} ry={460} fill="url(#vrHaloN)" opacity={0.6} />
        <rect x={480} y={460} width={70} height={200} rx={30} fill="#E87F8E" opacity={0.85} />
        <g transform={`translate(500 1030) rotate(${niega})`}>
          <g filter="url(#vrPiel)"><path d={EST} fill="url(#vrEstomago)" /></g>
          <clipPath id="vrEstC"><path d={EST_IN} /></clipPath>
          <path d={EST_IN} fill="#5A1A2A" />
          <g clipPath="url(#vrEstC)">
            <rect x={-320} y={lvl} width={680} height={700} fill="#5FA83A" />
            {Array.from({length: 22}, (_, i) => { const yy = -200 + rnd(i, 121) * 470; return yy > lvl - 10 ? <path key={i} d={blob(48, 12, i + 80, 0.35)} transform={`translate(${-240 + rnd(i, 122) * 520} ${yy}) rotate(${i * 37})`} fill={i % 3 ? '#86C653' : '#B6E07A'} /> : null; })}
            {Array.from({length: 8}, (_, i) => { const q = ((t - cut) * 2.2 + i / 8) % 1; return t < tRa + 0.1 ? <path key={`c${i}`} d={blob(40, 12, i + 90, 0.35)} transform={`translate(${-10 + Math.sin(i * 2) * 40} ${lerp(-380, lvl, q)}) rotate(${q * 300 + i * 40})`} fill="#9BD25E" /> : null; })}
          </g>
          <path d="M-200 -60 C-180 -140 -100 -170 -60 -180" stroke="#FFE0E4" strokeWidth={12} opacity={0.5} fill="none" strokeLinecap="round" />
          <Cara t={t} x={40} y={40} s={0.62} boca={llena < 0.6 ? 'feliz' : 'o'} mx={t > tNo ? -1 : 0} my={-0.3} sep={80} />
        </g>
        {/* medidor de llenado */}
        <g transform="translate(920 0)">
          <rect x={-56} y={640} width={112} height={700} rx={56} fill="#2A1710" opacity={0.85} />
          <rect x={-40} y={656 + (1 - llena) * 668} width={80} height={llena * 668} rx={40} fill={llena > 0.8 ? '#E8486A' : AM} />
          {[0, 1, 2, 3].map((i) => <path key={i} d={`M-56 ${800 + i * 140} h30`} stroke={CR} strokeWidth={5} opacity={0.7} />)}
          <Txt x={0} y={600} s={46} c={CR} o={prog(t, tRa - 0.1, tRa + 0.1)}>LLENO</Txt>
        </g>
        <Estallido x={920} y={660} k={prog(t, tRa, tRa + 0.35)} c="#E8486A" s={1.2} />
        <PlatoPollo t={t} x={230 - aparta * 160} y={1520} s={1.2} boca={t > tNo ? 'triste' : 'feliz'} />
      </Cam>
      <Rot x={220} y={700} ax={400} ay={940} k={prog(t, cut, cut + 0.25)}>estómago</Rot>
      <Vin />
    </g>
  );
};

// e7 · «El camote da carbohidratos para entrenar fuerte.»
const Gimnasio: React.FC<{t: number}> = ({t}) => (
  <g>
    <rect x={-700} y={-400} width={2480} height={2900} fill="url(#vrNaranja)" />
    {Array.from({length: 9}, (_, f) => Array.from({length: 9}, (_, i) => <rect key={`${f}-${i}`} x={-60 + i * 140 + (f % 2) * 70} y={460 + f * 80} width={128} height={68} rx={6} fill="#7A2E10" opacity={0.25} />))}
    <path d="M760 420 L1180 420 L700 1500 L260 1500 Z" fill="#FFE6B8" opacity={0.12} />
    {Array.from({length: 8}, (_, i) => <circle key={i} cx={500 + rnd(i, 131) * 500 + Math.sin(t + i) * 20} cy={600 + ((rnd(i, 132) * 800 + t * 30) % 800)} r={3 + rnd(i, 133) * 3} fill="#FFF1C8" opacity={0.4} />)}
    <g filter="url(#b8)">{[0, 1, 2].map((i) => <g key={i} transform={`translate(${880 + i * 70} 1180)`}><rect x={-14} y={-60} width={28} height={120} rx={8} fill="#3A3030" /><rect x={-30} y={-70} width={60} height={20} rx={8} fill="#5A5050" /></g>)}</g>
    <rect x={-700} y={1430} width={2480} height={900} fill="#2E5E8A" />
    <rect x={-700} y={1430} width={2480} height={14} fill="#8ACBE6" opacity={0.5} />
  </g>
);
const Lata: React.FC<{x: number; y: number; c: string}> = ({x, y, c}) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-46} y={-70} width={92} height={140} rx={14} fill="url(#vrAcero)" />
    <rect x={-46} y={-40} width={92} height={80} fill={c} />
    <circle cx={0} cy={0} r={22} fill={CR} opacity={0.9} />
    <rect x={-34} y={-62} width={12} height={124} rx={6} fill="#fff" opacity={0.4} />
  </g>
);
const EscCamote: React.FC<E> = ({t, d, c}) => {
  const tCa = c('camote'), tCh = c('carbohidratos'), tEn = c('entrenar'), tFu = c('fuerte');
  const cut = tEn - 0.08;
  if (t < cut) {
    const carga = ease(prog(t, tCh - 0.05, tCh + 0.5));
    return (
      <g>
        <LuzDefs />
        <VrDefs />
        <Cam z={lerp(1.12, 1.02, ease(prog(t, 0, cut)))} fx={540} fy={980}>
          <rect x={-700} y={-400} width={2480} height={2900} fill="url(#vrVerde)" />
          {Array.from({length: 10}, (_, i) => <circle key={i} cx={rnd(i, 141) * 1080} cy={520 + rnd(i, 142) * 700} r={40 + rnd(i, 143) * 60} fill="#BFF0D8" opacity={0.1} />)}
          <rect x={-700} y={1430} width={2480} height={900} fill="url(#vrMadera)" />
          <rect x={-700} y={1430} width={2480} height={900} fill="#fff" filter="url(#madera)" opacity={0.3} />
          <ellipse cx={380} cy={1180} rx={360} ry={420} fill="url(#vrHaloN)" opacity={0.75} />
          <Camote t={t} x={370} y={1520} s={1.42} r={-6} boca={t > tCh ? 'risa' : 'feliz'} mx={1} my={-0.2} corte granos={1 - carga * 0.7} />
          {Array.from({length: 12}, (_, i) => {
            const q = ease(prog(t, tCh - 0.1 + i * 0.035, tCh + 0.3 + i * 0.035));
            if (q <= 0 || q >= 1) return null;
            const sx = 370 + (rnd(i, 21) - 0.5) * 170 * 1.42, sy = 1520 + (-60 - rnd(i, 22) * 270) * 1.42;
            return <circle key={i} cx={lerp(sx, 860, q)} cy={lerp(sy, 1100, q) - Math.sin(q * Math.PI) * 220} r={14} fill={AM} />;
          })}
          {/* batería */}
          <g transform="translate(860 0)">
            <rect x={-30} y={740} width={60} height={34} rx={8} fill="#3A3A3A" />
            <rect x={-100} y={770} width={200} height={540} rx={34} fill="#2A2A2A" />
            <rect x={-82} y={790 + (1 - (0.12 + 0.88 * carga)) * 500} width={164} height={(0.12 + 0.88 * carga) * 500} rx={22} fill={carga > 0.55 ? '#7CC244' : '#E8486A'} />
            <path d="M14 900 L-30 1060 L6 1060 L-14 1180 L40 1010 L4 1010 Z" fill="#fff" opacity={0.85} />
          </g>
          <Estallido x={860} y={760} k={prog(t, tCh + 0.4, tCh + 0.7)} c="#7CC244" s={1.3} />
          <g filter="url(#b8)"><path d={blob(120, 14, 140, 0.3)} transform="translate(1060 1580)" fill="#7A2A36" /></g>
        </Cam>
        <Rot x={560} y={680} ax={420} ay={1020} k={prog(t, tCh - 0.05, tCh + 0.25)}>carbohidratos</Rot>
        <Estallido x={370} y={1080} k={prog(t, tCa, tCa + 0.3)} c="#fff" />
        <Vin />
      </g>
    );
  }
  const lift = back(prog(t, tFu - 0.22, tFu + 0.06));
  const barY = lerp(1330, 960, lift) + (lift < 0.05 ? Math.sin(t * 40) * 4 : 0);
  return (
    <g>
      <LuzDefs />
      <VrDefs />
      <Cam z={lerp(1.0, 1.08, prog(t, cut, d))} fx={540} fy={lerp(1000, 960, lift)}>
        <Gimnasio t={t} />
        <ellipse cx={540} cy={1150} rx={420} ry={440} fill="url(#vrHaloN)" opacity={0.7} />
        <Camote t={t} x={540} y={1560} s={1.25} boca={t > tFu ? 'risa' : 'o'} mx={0} my={lerp(0, -0.9, lift)} />
        {[-1, 1].map((l) => <path key={l} d={`M${540 + l * 130} 1330 Q${540 + l * 230} ${(1330 + barY) / 2 + 40} ${540 + l * 190} ${barY}`} stroke="#8A2E3E" strokeWidth={24} fill="none" strokeLinecap="round" />)}
        <g filter="url(#vrMetal)"><rect x={300} y={barY - 12} width={480} height={24} rx={12} fill="url(#vrAcero)" /></g>
        <Lata x={300} y={barY} c="#E8486A" />
        <Lata x={780} y={barY} c="#3FA9E0" />
        {[-1, 1].map((l) => <circle key={l} cx={540 + l * 190} cy={barY} r={26} fill="#8A2E3E" />)}
        <Estallido x={540} y={barY} k={prog(t, tFu, tFu + 0.35)} c={AM} s={2} />
        <g transform="translate(900 800)"><rect x={-50} y={-90} width={100} height={180} rx={20} fill="#2A2A2A" /><rect x={-38} y={-78} width={76} height={156} rx={12} fill="#7CC244" /><rect x={-16} y={-104} width={32} height={16} rx={4} fill="#2A2A2A" /></g>
        <Brocoli t={t} x={140} y={1620} s={0.6} r={6} boca="o" mx={1} my={-0.6} />
      </Cam>
      <Vin />
    </g>
  );
};

// e8 · «Las arvejas casi duplican la proteína del brócoli.»
const Mesa: React.FC<{t: number}> = ({t}) => (
  <g>
    <rect x={-700} y={-400} width={2480} height={2900} fill="url(#vrMadera)" />
    <rect x={-700} y={-400} width={2480} height={2900} fill="#fff" filter="url(#madera)" opacity={0.45} />
    {Array.from({length: 6}, (_, i) => <path key={i} d={`M-200 ${500 + i * 230} L1300 ${500 + i * 230}`} stroke="#4A2A10" strokeWidth={6} opacity={0.4} />)}
    <path d="M900 420 L1180 420 L400 1700 L-100 1700 Z" fill="#FFE9C0" opacity={0.12} />
    <rect x={-700} y={-400} width={2480} height={900} fill="#2A1408" opacity={0.35} />
    {Array.from({length: 6}, (_, i) => <circle key={i} cx={rnd(i, 151) * 1080} cy={600 + ((rnd(i, 152) * 800 + t * 25) % 800)} r={4} fill="#FFF1C8" opacity={0.35} />)}
  </g>
);
const EscArvejas: React.FC<E> = ({t, d, c}) => {
  const tAr = c('arvejas'), tCa = c('casi'), tDu = c('duplican'), tPr = c('proteína'), tBr = c('brócoli');
  const cut = tCa - 0.05;
  if (t < cut) {
    return (
      <g>
        <LuzDefs />
        <VrDefs />
        <Cam z={lerp(1.0, 1.1, prog(t, 0, cut))} fx={540} fy={990} rot={lerp(-3, 0, prog(t, 0, cut))}>
          <Mesa t={t} />
          <ellipse cx={540} cy={1060} rx={520} ry={360} fill="url(#vrHaloN)" opacity={0.6} />
          <g transform="translate(160 640) rotate(-20)"><Vaina t={t} x={0} y={0} s={0.5} abre={0} /></g>
          <path d={blob(70, 14, 160, 0.3)} transform="translate(930 680)" fill="#4E9A34" />
          <Vaina t={t} x={540} y={1150} s={1.55} abre={easeOut(prog(t, 0, 0.28))} saltan={prog(t, tAr - 0.05, tAr + 0.32)} boca={t > tAr ? 'risa' : 'o'} />
          <Estallido x={540} y={1000} k={prog(t, tAr, tAr + 0.35)} c="#DFF8A8" s={2} />
          <Brocoli t={t} x={960} y={1600} s={0.6} r={-10} boca="o" mx={-1} my={-0.5} />
          {Array.from({length: 5}, (_, i) => <circle key={i} cx={120 + i * 60} cy={1480 + (i % 2) * 30} r={24} fill="url(#vrArveja)" />)}
        </Cam>
        <Vin />
      </g>
    );
  }
  const crece = back(prog(t, tDu - 0.05, tDu + 0.3));
  const U = 92, hB = 2.82 * U * ease(prog(t, cut, cut + 0.2)), hA = lerp(2.82, 5.42, crece) * U * ease(prog(t, cut, cut + 0.2));
  const choca = golpe(t, tPr, 0.4);
  return (
    <g>
      <LuzDefs />
      <VrDefs />
      <Cam z={lerp(1.0, 1.05, prog(t, cut, d))} fx={540} fy={960}>
        <Mesa t={t} />
        <ellipse cx={540} cy={1000} rx={360} ry={400} fill="url(#vrHaloN)" opacity={0.5} />
        {/* barras de proteína */}
        <g filter="url(#vrLiso)">
          <rect x={360} y={1240 - hA} width={170} height={hA} rx={22} fill={NA} />
          <rect x={555} y={1240 - hB} width={170} height={hB} rx={22} fill="#3E9A3A" />
        </g>
        <rect x={330} y={1240} width={420} height={14} rx={7} fill="#2A1710" />
        <Txt x={445} y={1240 - hA - 22} s={56} c="#fff" o={hA > 50 ? 1 : 0}>5,4 g</Txt>
        <Txt x={640} y={1240 - hB - 22} s={56} c="#fff" o={hB > 50 ? 1 : 0}>2,8 g</Txt>
        <Estallido x={450} y={1240 - hA} k={prog(t, tDu + 0.2, tDu + 0.5)} c={AM} s={1.2} />
        {/* plato de arvejas */}
        <ellipse cx={210} cy={1360} rx={180} ry={60} fill="url(#vrPlato)" />
        {Array.from({length: 7}, (_, i) => <circle key={i} cx={110 + i * 34} cy={1350 - (i % 2) * 16} r={22} fill="url(#vrArveja)" />)}
        {[0, 1, 2, 3].map((i) => <Arveja key={i} t={t + i} x={120 + i * 60 + (i < 2 ? 1 : -1) * choca * 14} y={1290 - Math.abs(Math.sin(t * 6 + i)) * 10 - choca * 60} s={0.68} gorra={[AZ, NA, AM, '#E8486A'][i]} boca={t > tDu ? 'risa' : 'feliz'} mx={1} my={-0.6} />)}
        <Estallido x={210} y={1180} k={prog(t, tPr, tPr + 0.35)} c="#fff" />
        <Brocoli t={t} x={850} y={1440} s={0.64} r={t > tBr ? 9 : 0} boca={t > tDu ? 'o' : 'feliz'} mx={-1} my={-0.7} />
      </Cam>
      <Rot x={210} y={780} ax={360} ay={900} k={prog(t, tPr - 0.15, tPr + 0.15)}>proteína</Rot>
      <Etiqueta x={210} y={1480} texto="100 g" k={prog(t, cut, cut + 0.25)} c="#DFF8A8" s={0.9} />
      <Etiqueta x={850} y={1480} texto="100 g" k={prog(t, cut + 0.1, cut + 0.35)} c="#DFF8A8" s={0.9} />
      <Fuente x={540} y={1490} texto="USDA" k={prog(t, tDu, tDu + 0.25)} />
      <Vin />
    </g>
  );
};

// e9 · «¿Y cuál es la buena? Ninguna: hay una para cada etapa.»
const EscNinguna: React.FC<E> = ({t, d, c}) => {
  const tBu = c('buena'), tNi = c('Ninguna'), tHa = c('hay'), tCa = c('cada'), tEt = c('etapa');
  const cut = tHa - 0.12;
  if (t < cut) {
    const baja = back(prog(t, tBu - 0.3, tBu));
    const cae = easeIn(prog(t, tNi, tNi + 0.32));
    const roto = t > tNi + 0.32;
    return (
      <g>
        <LuzDefs />
        <VrDefs />
        <Cam z={lerp(1.0, 1.08, prog(t, 0, cut))} fx={540} fy={990}>
          <Mercado t={t} />
          <Ring t={t} />
          <ellipse cx={300} cy={1250} rx={300} ry={340} fill="url(#vrHaloA)" opacity={0.7} />
          <ellipse cx={790} cy={1280} rx={300} ry={320} fill="url(#vrHaloN)" opacity={0.6} />
          {[-1, 1].map((l) => {
            const sx = 540 + l * 250, sy = 680 - (1 - baja) * 140 + cae * 820;
            if (baja <= 0) return null;
            return (
              <g key={l}>
                {cae === 0 ? <path d={`M${sx - 150} ${sy - 60} L${sx - 100} 440 M${sx + 150} ${sy - 60} L${sx + 100} 440`} stroke="#3A2418" strokeWidth={5} /> : null}
                {[0, 1].map((h) => (
                  <g key={h} transform={`translate(${sx + (roto ? (h ? 60 : -60) : 0)} ${sy}) rotate(${Math.sin(t * 4 + l) * 6 * (1 - cae) + cae * l * 25 + (roto ? (h ? 18 : -18) : 0)})`} opacity={roto ? 1 - prog(t, tNi + 0.32, tNi + 0.6) : 1}>
                    <clipPath id={`vrMed${l}${h}`}><rect x={h ? 0 : -220} y={-80} width={220} height={160} /></clipPath>
                    <g clipPath={`url(#vrMed${l}${h})`}>
                      <rect x={-200} y={-62} width={400} height={124} rx={20} fill={CR} />
                      <rect x={-200} y={-62} width={400} height={20} rx={10} fill={l < 0 ? AZ : NA} />
                      <Txt x={0} y={28} s={58} c={l < 0 ? '#1E6A3A' : '#B8283E'}>{l < 0 ? '¿BUENA?' : '¿MALA?'}</Txt>
                    </g>
                  </g>
                ))}
              </g>
            );
          })}
          <Estallido x={290} y={1480} k={prog(t, tNi + 0.3, tNi + 0.6)} c={CR} s={1.4} />
          <Estallido x={790} y={1480} k={prog(t, tNi + 0.32, tNi + 0.62)} c={CR} s={1.4} />
          <Brocoli t={t} x={290} y={1520} s={1.0} r={Math.sin(t * 3) * 3} boca={t < tNi ? 'o' : 'risa'} mx={t < tNi ? 0 : 1} my={t < tNi ? -1 : 0} guantes alza={0.3} />
          <Camote t={t} x={800} y={1520} s={1.05} r={Math.sin(t * 3 + 1) * 3} boca={t < tNi ? 'o' : 'risa'} mx={t < tNi ? 0 : -1} my={t < tNi ? -1 : 0} guantes alza={0.3} />
          <path d="M-100 1700 Q540 1730 1180 1700" stroke="#E8486A" strokeWidth={22} fill="none" />
        </Cam>
        <Vin />
      </g>
    );
  }
  const choca = ease(prog(t, tHa - 0.15, tHa + 0.08));
  const luz = ease(prog(t, tEt - 0.1, tEt + 0.2));
  const kb = prog(t, tCa - 0.12, tCa + 0.12);
  return (
    <g>
      <LuzDefs />
      <VrDefs />
      <Cam z={lerp(1.08, 1.0, ease(prog(t, cut, cut + 0.5)))} fx={540} fy={990}>
        <Mercado t={t} brillo={luz} />
        <Ring t={t} />
        {luz > 0 ? <rect x={-200} y={400} width={1480} height={1400} fill="#FFE6A0" opacity={0.15 * luz} /> : null}
        <Balanza t={t} x={540} y={700} s={0.82} a={Math.sin(t * 7) * 3 * (1 - prog(t, cut, cut + 0.9))}
          izq={<g><g filter="url(#vrVeg)">{[-80, -20, 40].map((xx, i) => <circle key={i} cx={xx} cy={-40 - (i % 2) * 20} r={44} fill="url(#vrFlor)" />)}</g><Rodaja x={90} y={-30} r={40} /></g>}
          der={<g><TrozoCamote x={-60} y={-30} r={-12} /><TrozoCamote x={50} y={-34} r={10} />{[0, 1, 2].map((i) => <circle key={i} cx={-10 + i * 30} cy={-80} r={22} fill="url(#vrArveja)" />)}</g>} />
        <Pepino t={t} x={80} y={1420} s={0.5} r={Math.sin(t * 9) * 6} boca="risa" mx={1} my={-0.3} />
        <Lechuga t={t} x={180} y={1250} s={0.42} r={Math.sin(t * 8 + 1) * 6} boca="risa" mx={1} />
        <Papa t={t} x={990} y={1330} s={0.42} r={Math.sin(t * 8) * 5} boca="risa" mx={-1} />
        {[0, 1].map((i) => <Arveja key={i} t={t} x={890 + i * 70} y={1440 - Math.abs(Math.sin(t * 7 + i)) * 30} s={0.6} gorra={[AZ, NA][i]} boca="risa" mx={-1} />)}
        <Brocoli t={t} x={lerp(240, 400, choca)} y={1580} s={0.82} boca={t > tHa ? 'risa' : 'feliz'} mx={1} my={-0.2} guantes alza={0.3 + 0.5 * luz} />
        <Camote t={t} x={lerp(840, 680, choca)} y={1580} s={0.86} boca={t > tHa ? 'risa' : 'feliz'} mx={-1} my={-0.2} guantes alza={0.3 + 0.5 * luz} />
        <Estallido x={540} y={1360} k={prog(t, tHa, tHa + 0.35)} c={AM} s={1.6} />
        <Confeti t={t} t0={tEt} n={34} />
      </Cam>
      {kb > 0 ? (
        <g transform={`translate(540 560) scale(${back(kb)})`}>
          <rect x={-410} y={-62} width={820} height={124} rx={30} fill={luz > 0.5 ? AM : '#5A4A30'} />
          <rect x={-396} y={-48} width={792} height={96} rx={22} fill="none" stroke="#fff" strokeWidth={4} opacity={0.6} />
          <Txt x={0} y={20} s={56} c={luz > 0.5 ? '#2A1710' : CR}>CADA UNA, SU ETAPA</Txt>
        </g>
      ) : null}
      <Vin />
    </g>
  );
};

// e10 · «Mándaselo a quien come lechuga y no sube.»
const FondoEspejo: React.FC<{t: number; barra: number}> = ({t, barra}) => (
  <g>
    <Gimnasio t={t} />
    <rect x={140} y={480} width={800} height={720} rx={20} fill="#3A2A30" />
    <rect x={156} y={496} width={768} height={688} rx={14} fill="#9FC8DA" opacity={0.35} />
    <path d="M260 496 L420 496 L240 1184 L156 1184 L156 900 Z M520 496 L580 496 L400 1184 L340 1184 Z" fill="#fff" opacity={0.12} />
    {/* barra en su soporte */}
    <rect x={260} y={860} width={26} height={460} fill="#3A3030" /><rect x={800} y={860} width={26} height={460} fill="#3A3030" />
    <g transform={`translate(0 ${barra})`} filter="url(#vrMetal)">
      <rect x={160} y={872} width={760} height={20} rx={10} fill="url(#vrAcero)" />
      <rect x={180} y={800} width={50} height={164} rx={12} fill="#2A2A2A" /><rect x={850} y={800} width={50} height={164} rx={12} fill="#2A2A2A" />
    </g>
    {/* banco */}
    <rect x={380} y={1310} width={640} height={60} rx={26} fill="#1E1E28" />
    <rect x={460} y={1370} width={30} height={160} fill="#3A3A44" /><rect x={900} y={1370} width={30} height={160} fill="#3A3A44" />
  </g>
);
const EscEnvia: React.FC<E> = ({t, d, c}) => {
  const tMa = c('Mándaselo'), tLe = c('lechuga'), tSu = c('sube');
  const cut = tLe - 0.1;
  const intento = t > tSu ? -Math.sin(prog(t, tSu, tSu + 0.35) * Math.PI) * 26 : 0;
  if (t < cut) {
    const v = ease(prog(t, tMa - 0.12, tMa + 0.5));
    const px = lerp(60, 720, v), py = lerp(1560, 1130, v) - Math.sin(v * Math.PI) * 320;
    return (
      <g>
        <LuzDefs />
        <VrDefs />
        <Cam z={lerp(1.0, 1.08, prog(t, 0, cut))} fx={560} fy={1000}>
          <FondoEspejo t={t} barra={0} />
          <ellipse cx={720} cy={1200} rx={300} ry={260} fill="url(#vrHaloA)" opacity={0.5} />
          <Cuenco x={720} y={1310} s={1.05} />
          <Lechuga t={t} x={720} y={1290} s={0.62} boca={v >= 1 ? 'o' : 'triste'} mx={v < 1 ? -1 : 0} my={0} />
          {v > 0 && v < 1 ? (
            <g>
              {Array.from({length: 6}, (_, i) => { const q = Math.max(0, v - i * 0.05); return <circle key={i} cx={lerp(60, 720, q)} cy={lerp(1560, 1130, q) - Math.sin(q * Math.PI) * 320} r={12 - i * 1.5} fill={AM} opacity={0.8 - i * 0.12} />; })}
              <g transform={`translate(${px} ${py}) rotate(${-30 + v * 50}) scale(1.6)`}>
                <path d="M-60 10 L70 -40 L-10 40 Z" fill="#fff" />
                <path d="M-10 40 L-4 14 L70 -40 Z" fill="#C9D4DA" />
              </g>
            </g>
          ) : null}
          <Estallido x={720} y={1130} k={prog(t, tMa + 0.5, tMa + 0.85)} c={AM} s={1.4} />
          <Etiqueta x={720} y={860} texto="¡para ti!" k={prog(t, tMa + 0.5, tMa + 0.7)} c={AM} />
          <Pepino t={t} x={180} y={1640} s={0.5} r={10} boca="feliz" mx={1} my={-0.5} />
        </Cam>
        <Vin />
      </g>
    );
  }
  const marchita = ease(prog(t, tLe, tLe + 0.4));
  const hq = prog(t, tLe + 0.05, d);
  return (
    <g>
      <LuzDefs />
      <VrDefs />
      <Cam z={lerp(1.0, 1.06, prog(t, cut, d))} fx={540} fy={990}>
        <FondoEspejo t={t} barra={intento} />
        <ellipse cx={540} cy={1250} rx={420} ry={360} fill="url(#vrHaloA)" opacity={0.5} />
        <Cuenco x={540} y={1560} s={2.0} />
        <Lechuga t={t} x={540} y={1510} s={1.18} boca="triste" mx={0.4} my={0.6} marchita={marchita} />
        <path d={blob(60, 14, 170, 0.35)} transform={`translate(${lerp(700, 860, hq)} ${lerp(1180, 1560, easeIn(hq))}) rotate(${hq * 260}) scale(1 0.6)`} fill="#A8B860" />
        <Txt x={880} y={800} s={130} c={AM} o={prog(t, tSu, tSu + 0.1)}>?</Txt>
        <Estallido x={540} y={880} k={prog(t, tSu + 0.3, tSu + 0.6)} c="#fff" />
      </Cam>
      <Vin />
    </g>
  );
};

// e11 · «Hoy: papa hervida para definir, camote para volumen.»
const EscHoy: React.FC<E> = ({t, d, c}) => {
  const tHo = c('Hoy'), tPa = c('papa'), tDe = c('definir'), tCa = c('camote'), tVo = c('volumen');
  const cut = tCa - 0.2;
  const pan = ease(prog(t, cut, cut + 0.18));
  const luzA = prog(t, tDe - 0.1, tDe + 0.15) * (1 - 0.6 * pan), luzN = prog(t, tVo - 0.1, tVo + 0.15);
  const saltaP = Math.sin(prog(t, tPa, tPa + 0.35) * Math.PI) * 90, saltaC = Math.sin(prog(t, tCa, tCa + 0.35) * Math.PI) * 100;
  return (
    <g>
      <LuzDefs />
      <VrDefs />
      <Cam z={lerp(1.18, 1.22, prog(t, 0, d))} fx={lerp(360, 720, pan)} fy={1030}>
        <rect x={-700} y={-400} width={2480} height={2900} fill="url(#vrVerde)" />
        <path d="M-100 400 L300 400 L900 1500 L300 1500 Z" fill="#FFF3C8" opacity={0.1} />
        <rect x={40} y={580} width={1000} height={690} rx={20} fill="url(#vrMadera)" />
        <rect x={64} y={604} width={952} height={642} rx={10} fill="#1F3A30" />
        <rect x={70} y={610} width={464} height={630} fill={AZ} opacity={0.3 * luzA} />
        <rect x={546} y={610} width={464} height={630} fill={NA} opacity={0.3 * luzN} />
        <path d="M540 620 L540 1230" stroke={CR} strokeWidth={6} opacity={0.5} strokeDasharray="20 14" />
        <Txt x={300} y={730} s={74} c="#8EDCFF" o={0.55 + 0.45 * luzA}>DEFINIR</Txt>
        <Txt x={780} y={730} s={74} c="#FFB866" o={0.55 + 0.45 * luzN}>VOLUMEN</Txt>
        <path d="M150 760 L450 760" stroke="#8EDCFF" strokeWidth={8} strokeLinecap="round" pathLength={1} strokeDasharray={`${luzA} 1`} />
        <path d="M630 760 L930 760" stroke="#FFB866" strokeWidth={8} strokeLinecap="round" pathLength={1} strokeDasharray={`${luzN} 1`} />
        {/* dibujos de tiza */}
        <g stroke={CR} strokeWidth={5} fill="none" opacity={0.45}>
          <ellipse cx={300} cy={930} rx={110} ry={80} /><path d="M240 900 l20 10 M320 880 l14 16" />
          <path d="M740 980 C700 880 860 860 830 980 C810 1050 760 1050 740 980 Z" />
        </g>
        <g transform={`translate(540 880) rotate(-6) scale(${back(prog(t, tHo - 0.1, tHo + 0.15))})`}>
          <rect x={-80} y={-70} width={160} height={140} fill={AM} />
          <rect x={-80} y={-70} width={160} height={24} fill="#E8B830" />
          <Txt x={0} y={30} s={56} c="#2A1710">HOY</Txt>
        </g>
        <rect x={-700} y={1270} width={2480} height={900} fill="url(#vrMadera)" />
        <rect x={-700} y={1270} width={2480} height={900} fill="#fff" filter="url(#madera)" opacity={0.35} />
        <ellipse cx={300} cy={1300} rx={260} ry={200} fill="url(#vrHaloA)" opacity={0.4 + 0.5 * luzA} />
        <ellipse cx={780} cy={1300} rx={260} ry={200} fill="url(#vrHaloN)" opacity={0.3 + 0.6 * luzN} />
        <MediaPapa x={130} y={1500} s={0.7} />
        <Papa t={t} x={310} y={1430 - saltaP} s={0.82} boca={t > tPa ? 'risa' : 'feliz'} mx={0} my={-0.4} vapor />
        <Brocoli t={t} x={470} y={1540} s={0.34} boca="feliz" mx={-1} my={-0.5} />
        <Camote t={t} x={780} y={1500 - saltaC} s={0.88} boca={t > tCa ? 'risa' : 'feliz'} mx={0} my={-0.4} guantes alza={luzN} />
        {[0, 1, 2].map((i) => <Arveja key={i} t={t} x={960 + (i % 2) * 70} y={1460 + Math.floor(i / 2) * 90} s={0.6} gorra={[AZ, NA, AM][i]} boca="feliz" mx={-1} />)}
        <Estallido x={300} y={1080} k={prog(t, tDe, tDe + 0.35)} c="#8EDCFF" s={1.4} />
        <Estallido x={780} y={1080} k={prog(t, tVo, tVo + 0.35)} c="#FFB866" s={1.4} />
      </Cam>
      <Vin />
    </g>
  );
};

// e12 · «Semanas de hambre, ensalada tras ensalada, y la báscula ni se mueve.»
const CocinaFondo: React.FC<{t: number; calida: number}> = ({t, calida}) => (
  <g>
    <rect x={-700} y={-400} width={2480} height={2900} fill="url(#vrNoche)" />
    {calida > 0 ? <rect x={-700} y={-400} width={2480} height={2900} fill="url(#vrCalida)" opacity={calida} /> : null}
    {Array.from({length: 6}, (_, i) => <path key={i} d={`M-100 ${700 + i * 100} L1180 ${700 + i * 100}`} stroke="#fff" strokeOpacity={0.07} strokeWidth={4} />)}
    {Array.from({length: 11}, (_, i) => <path key={`v${i}`} d={`M${i * 110} 700 L${i * 110} 1270`} stroke="#fff" strokeOpacity={0.07} strokeWidth={4} />)}
    {/* ventana */}
    <rect x={620} y={480} width={360} height={380} rx={14} fill="#5A3A24" />
    <rect x={640} y={500} width={320} height={340} fill={calida > 0.5 ? '#FFB878' : '#0A1838'} />
    {calida > 0.5 ? <circle cx={800} cy={760} r={70} fill="#FFE6A0" /> : <g><circle cx={880} cy={580} r={40} fill="#F4F0D8" /><circle cx={866} cy={572} r={40} fill="#0A1838" />{[0, 1, 2, 3].map((i) => <circle key={i} cx={680 + i * 70} cy={540 + (i % 2) * 80} r={4} fill="#fff" opacity={0.7} />)}</g>}
    <path d="M800 500 L800 840 M640 670 L960 670" stroke="#5A3A24" strokeWidth={14} />
    {/* reloj 22:00 */}
    <g transform="translate(260 640)">
      <circle r={78} fill={CR} stroke="#3A2418" strokeWidth={10} />
      {Array.from({length: 12}, (_, i) => { const a = (i / 12) * Math.PI * 2; return <circle key={i} cx={Math.sin(a) * 60} cy={-Math.cos(a) * 60} r={4} fill="#3A2418" />; })}
      <path d="M0 0 L-34 -20" stroke="#3A2418" strokeWidth={9} strokeLinecap="round" />
      <path d="M0 0 L0 -56" stroke="#3A2418" strokeWidth={6} strokeLinecap="round" />
    </g>
    {/* lámpara (luz cálida) */}
    {calida > 0 ? <g><path d="M560 400 L560 470" stroke="#2A1710" strokeWidth={5} /><path d="M490 520 L630 520 L600 470 L520 470 Z" fill="#E8904A" /><circle cx={560} cy={560} r={360} fill="url(#vrHaloN)" opacity={0.6 * calida} /></g> : null}
    {/* nevera */}
    <rect x={-120} y={520} width={300} height={980} rx={20} fill="#B8C6D0" />
    {calida < 1 ? (
      <g opacity={1 - calida}>
        <rect x={-100} y={540} width={260} height={940} rx={10} fill="#EAF8FF" />
        {[700, 900, 1100].map((yy) => <rect key={yy} x={-100} y={yy} width={260} height={8} fill="#B8C6D0" />)}
        <circle cx={60} cy={840} r={30} fill="#E8486A" /><rect x={-40} y={1010} width={60} height={80} rx={10} fill="#FFF4DC" />
        <path d="M180 520 L300 560 L300 1460 L180 1500 Z" fill="#9AAAB6" />
        <path d="M180 540 L1100 1500 L1100 1700 L180 1500 Z" fill="url(#vrNevera)" opacity={0.35} />
      </g>
    ) : <rect x={150} y={760} width={14} height={180} rx={7} fill="#7A8A96" />}
  </g>
);
const MesaFrente: React.FC<{y?: number}> = ({y = 1280}) => (
  <g>
    <rect x={-700} y={y} width={2480} height={1000} fill="url(#vrMadera)" />
    <rect x={-700} y={y} width={2480} height={1000} fill="#fff" filter="url(#madera)" opacity={0.35} />
    <rect x={-700} y={y} width={2480} height={14} fill="#FFE0B0" opacity={0.5} />
  </g>
);
const EscProblema: React.FC<E> = ({t, d, c}) => {
  const tHa = c('hambre'), tEn = c('ensalada'), tEn2 = c('ensalada', 1), tBa = c('báscula'), tMu = c('mueve');
  const cut = tBa - 0.1;
  if (t < cut) {
    const ruge = golpe(t, tHa, 0.7);
    const pila = 2 + (t > tEn ? 2 : 0) + (t > tEn2 ? 2 : 0);
    const nueva = t > tEn2 ? tEn2 : t > tEn ? tEn : -9;
    return (
      <g>
        <LuzDefs />
        <VrDefs />
        <Cam z={lerp(1.0, 1.1, ease(prog(t, 0, cut)))} fx={540} fy={1060}>
          <CocinaFondo t={t} calida={0} />
          <Persona t={t} x={520} y={1580} s={1.32} cansada={1} boca="triste" mx={t > tEn ? 1 : 0} my={0.6} ropa="#6A7FB8" cabeza={lerp(0, 9, prog(t, tHa, tHa + 0.3)) + Math.sin(t * 30) * 3 * ruge} />
          {ruge > 0 ? [0, 1, 2].map((i) => <path key={i} d={`M${400 - i * 50} ${1300 - i * 24} Q${520} ${1390 + i * 24} ${640 + i * 50} ${1300 - i * 24}`} stroke={AM} strokeWidth={9} fill="none" opacity={ruge * (1 - i * 0.25)} />) : null}
          <MesaFrente y={1420} />
          <Cuenco x={520} y={1540} s={1.2} />
          {[0, 1, 2].map((i) => <path key={i} d={blob(22, 10, 180 + i, 0.4)} transform={`translate(${390 + i * 120} ${1580 + (i % 2) * 20})`} fill="#7CC244" />)}
          {Array.from({length: pila}, (_, i) => <g key={i} transform={`translate(890 ${1440 - i * 48})`}><g transform={`scale(${i >= pila - 2 && nueva > 0 ? back(prog(t, nueva, nueva + 0.2)) : 1})`}><Cuenco x={0} y={0} s={0.72} /></g></g>)}
        </Cam>
        <Etiqueta x={200} y={1240} texto="GRRR" k={ruge > 0 ? prog(t, tHa, tHa + 0.15) : 0} c={AM} r={-8} s={1.2} />
        <Vin />
      </g>
    );
  }
  const tic = golpe(t, tMu, 0.3);
  return (
    <g>
      <LuzDefs />
      <VrDefs />
      <Cam z={lerp(1.12, 1.02, ease(prog(t, cut, d)))} fx={540} fy={990}>
        <rect x={-700} y={-400} width={2480} height={2900} fill="#16213F" />
        {Array.from({length: 12}, (_, i) => <path key={i} d={`M-200 ${440 + i * 130} L1300 ${440 + i * 130}`} stroke="#fff" strokeOpacity={0.06} strokeWidth={5} />)}
        {Array.from({length: 10}, (_, i) => <path key={`v${i}`} d={`M${-40 + i * 130} 400 L${-40 + i * 130} 2000`} stroke="#fff" strokeOpacity={0.06} strokeWidth={5} />)}
        <path d="M-200 400 L300 400 L1200 1700 L400 1700 Z" fill="url(#vrNevera)" opacity={0.25} />
        <Cuenco x={160} y={1520} s={0.9} />
        {[0, 1, 2].map((i) => <path key={i} d={blob(40, 12, 190 + i, 0.35)} transform={`translate(${780 + i * 90} ${1480 + (i % 2) * 40}) rotate(${i * 50})`} fill="#7CC244" />)}
        <g transform="translate(540 1160)">
          <Sombra x={0} y={300} rx={320} />
          <g filter="url(#vrMetal)"><rect x={-300} y={-300} width={600} height={600} rx={90} fill="#DCE6EC" /></g>
          <rect x={-260} y={-260} width={520} height={520} rx={70} fill="#fff" opacity={0.35} />
          <rect x={-170} y={-240} width={340} height={140} rx={24} fill="#1A2A3A" />
          {Array.from({length: 9}, (_, i) => <path key={i} d={`M${-140 + i * 35} -230 v${i % 2 ? 22 : 40}`} stroke="#8ACBE6" strokeWidth={5} />)}
          <g transform={`rotate(${Math.sin(t * 40) * 3 * tic})`}><path d="M-5 -110 L0 -228 L5 -110 Z" fill="#E8486A" /></g>
          <path d={blob(100, 12, 200, 0.2)} transform="translate(-130 120) scale(0.8 1.2)" fill="#B8C4CC" />
          <path d={blob(100, 12, 201, 0.2)} transform="translate(130 120) scale(0.8 1.2)" fill="#B8C4CC" />
        </g>
        <Txt x={540} y={830 - golpe(t, cut + 0.1, 0.3) * 40} s={190} c={AM}>?</Txt>
        <Estallido x={540} y={940} k={prog(t, tMu, tMu + 0.35)} c="#E8486A" />
        <g transform="translate(900 1500)"><path d={blob(80, 16, 210, 0.3)} fill="#86C653" /><Cara t={t} x={0} y={-6} s={0.32} boca="triste" mx={-1} my={-0.6} sep={70} /></g>
      </Cam>
      <Vin />
    </g>
  );
};

// e13 · «Con Caluru calorías y proteína ya vienen contadas, y dejas de adivinar.»
const EscCaluru: React.FC<E> = ({t, d, c}) => {
  const tCa = c('Caluru'), tCal = c('calorías'), tPr = c('proteína'), tYa = c('ya'), tCo = c('contadas'), tDe = c('dejas'), tAd = c('adivinar');
  const B = t >= tYa - 0.05;
  const rompe = prog(t, tAd, tAd + 0.4);
  const ico = (k: number) => <g transform="scale(0.8)">{k === 0 ? <g><ellipse rx={56} ry={40} fill="#F2DDA0" /><ellipse cx={-14} cy={-10} rx={14} ry={7} fill="#fff" opacity={0.6} /></g> : k === 1 ? <g>{[[-18, -6], [18, -6], [0, -24], [0, 8]].map(([a, b], i) => <circle key={i} cx={a} cy={b} r={22} fill="#4E9A3A" />)}<rect x={-8} y={10} width={16} height={34} rx={6} fill="#9CC566" /></g> : <g>{[[-20, 0], [20, 0], [0, -26], [0, 22]].map(([a, b], i) => <circle key={i} cx={a} cy={b} r={20} fill="#7CC244" />)}</g>}</g>;
  return (
    <g>
      <LuzDefs />
      <VrDefs />
      <Cam z={B ? lerp(1.26, 1.32, prog(t, tYa, d)) : lerp(1.0, 1.04, prog(t, 0, tYa))} fx={B ? 690 : 540} fy={B ? 1020 : 1000}>
        <CocinaFondo t={t} calida={1} />
        <Persona t={t} x={240} y={1560} s={1.12} boca={t > tDe ? 'risa' : 'feliz'} mx={1} my={0.3} ropa="#6A7FB8" cabeza={t > tDe ? -6 : 0} />
        <Brocoli t={t} x={960} y={1400} s={0.55} r={-12} boca="risa" mx={-1} my={-0.2} />
        <Camote t={t} x={420} y={1420} s={0.55} r={10} boca="risa" mx={1} my={-0.2} />
        <Movil x={700} y={1030} s={0.64} id="vr13" sub="Plan de hoy" brillo={golpe(t, tCa, 0.5) + 0.6 * golpe(t, tCo, 0.5)}>
          <PantallaMacros t={t} tItems={-5} tBarras={-5}
            comidas={[{momento: 'Comida · 276 g', nombre: 'Papa hervida', icono: ico(0), kcal: '240 kcal'}, {momento: 'Guarnición · 200 g', nombre: 'Brócoli', icono: ico(1), kcal: '68 kcal', prot: '5,6 g'}, {momento: 'Cena · 100 g', nombre: 'Arvejas', icono: ico(2), kcal: '81 kcal', prot: '5,4 g'}]}
            barras={[{etiqueta: 'Calorías del día', valor: '389 kcal', k: 0.55, color: K.ambar}]}
            sello="contadas" tSello={tCo} />
        </Movil>
        <MesaFrente y={1400} />
        <g transform="translate(330 1560) scale(1.3)">
          <Vaho t={t} x={0} y={-30} w={180} n={5} alto={240} o={0.45} />
          <ellipse cx={0} cy={0} rx={200} ry={62} fill="url(#vrPlato)" />
          <TrozoCamote x={-70} y={-20} r={-10} /><TrozoCamote x={30} y={-26} r={14} />
          {[0, 1, 2, 3].map((i) => <circle key={i} cx={100 + (i % 2) * 34} cy={-20 - Math.floor(i / 2) * 26} r={19} fill="url(#vrArveja)" />)}
        </g>
        {/* la duda de la báscula se rompe */}
        {rompe < 1 ? (
          <g transform="translate(370 800)">
            {rompe === 0 ? <g><circle r={62} fill={CR} /><path d="M-20 50 L-40 90 L10 58 Z" fill={CR} /><Txt x={0} y={30} s={84} c="#2A1710">?</Txt></g>
              : [0, 1, 2, 3, 4].map((i) => { const a = (i / 5) * Math.PI * 2; return <path key={i} d="M0 -30 L26 10 L-20 18 Z" transform={`translate(${Math.cos(a) * rompe * 160} ${Math.sin(a) * rompe * 160}) rotate(${rompe * 300 + i * 60})`} fill={CR} opacity={1 - rompe} />; })}
          </g>
        ) : null}
        <Estallido x={370} y={800} k={rompe} c={AM} s={1.3} />
      </Cam>
      {!B ? (
        <g>
          <Etiqueta x={250} y={620} texto="calorías ✓" k={prog(t, tCal - 0.1, tCal + 0.15)} c={AM} s={0.9} />
          <Etiqueta x={250} y={720} texto="proteína ✓" k={prog(t, tPr - 0.1, tPr + 0.15)} c={K.menta} s={0.9} />
        </g>
      ) : null}
      <Vin />
    </g>
  );
};

// e14 · «Si tienes iPhone, comenta APP y te envío Caluru.»
const EscCTA: React.FC<E> = ({t, d, c}) => {
  const tCo = c('comenta'), tEnv = c('envío');
  if (t >= d - 0.5) {
    return (
      <g>
        <LuzDefs />
        <VrDefs />
        <Cam z={1.0} fx={540} fy={1040}><Pesaje t={t} a={0} bB="risa" bC="risa" alzaB={0.8} alzaC={0.8} mB={0.4} mC={-0.4} brillo={1} /></Cam>
        <Vin />
      </g>
    );
  }
  const fiesta = ease(prog(t, tEnv, tEnv + 0.3));
  return (
    <g>
      <LuzDefs />
      <VrDefs />
      <Cam z={lerp(1.04, 1.0, prog(t, 0, d))} fx={540} fy={1040}>
        <Mercado t={t} brillo={fiesta} />
        <Ring t={t} />
        <rect x={-200} y={-200} width={1480} height={2400} fill={CR} opacity={0.45} />
        <ellipse cx={540} cy={1100} rx={520} ry={500} fill="url(#vrHaloN)" opacity={0.6} />
        <Brocoli t={t} x={180} y={1560} s={0.82} r={Math.sin(t * 3) * 4} boca={t > tCo ? 'risa' : 'feliz'} mx={1} my={-0.8} guantes alza={0.3 + 0.6 * fiesta} />
        <Camote t={t} x={900} y={1560} s={0.84} r={Math.sin(t * 3 + 1) * 4} boca={t > tCo ? 'risa' : 'feliz'} mx={-1} my={-0.8} guantes alza={0.3 + 0.6 * fiesta} />
        <Papa t={t} x={540} y={1440} s={0.55} boca="feliz" mx={0} my={-0.8} />
        {[0, 1, 2, 3].map((i) => <Arveja key={i} t={t} x={[360, 430, 650, 720][i]} y={1530 - Math.abs(Math.sin(t * 7 + i)) * 30 * (0.3 + fiesta)} s={0.62} gorra={[AZ, NA, AM, '#E8486A'][i]} boca="risa" mx={i < 2 ? 1 : -1} my={-0.6} />)}
        <Confeti t={t} t0={tEnv} n={30} />
      </Cam>
      <ComentarioAPP t={t} tCom={tCo} tApp={-1} tEnv={tEnv} y={700} avatar={<Brocoli t={t} x={0} y={58} s={0.22} boca="feliz" />} tarjetaPos={{x: 540, y: 1090}} tarjetaDesde="derecha" />
      <Vin />
    </g>
  );
};

export const tramos: Tramo[] = [
  {de: 0, a: 0, C: EscGancho},
  {de: 1, a: 1, C: EscDos},
  {de: 2, a: 2, C: EscBrocoli},
  {de: 3, a: 3, C: EscAgua},
  {de: 4, a: 4, C: EscNinguno},
  {de: 5, a: 5, C: EscTreinta},
  {de: 6, a: 6, C: EscReves},
  {de: 7, a: 7, C: EscCamote},
  {de: 8, a: 8, C: EscArvejas},
  {de: 9, a: 9, C: EscNinguna},
  {de: 10, a: 10, C: EscEnvia},
  {de: 11, a: 11, C: EscHoy},
  {de: 12, a: 12, C: EscProblema},
  {de: 13, a: 13, C: EscCaluru},
  {de: 14, a: 14, C: EscCTA},
];
