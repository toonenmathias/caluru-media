import React from 'react';
import {Cam, Txt, Fuente, back, clamp, ease, easeIn, easeOut, golpe, lerp, prog, rnd, E, Tramo} from '../base';
import {LuzDefs, Vol, G, Sombra, Vaho, Vin, Fondo, Cara, Rot, Boca} from '../luz';
import {Movil, PantallaMacros, ComentarioAPP} from '../kit';

// Reel «dieta de hambre se come tu músculo» · paleta: ciruela, frambuesa, ámbar, menta y crema
const FR = '#E0405E', FR2 = '#A8203E', AM = '#F5A623', ME = '#6FE3BE', TN = '#2A1710';

const MisDefs: React.FC = () => (
  <defs>
    <Vol id="muVF" b={18} s="#5A0620" so={0.55} lo={0.45} e={0.5} ex={30} />
    <Vol id="muVB" b={8} s="#8A4A06" so={0.45} lo={0.55} e={0.55} ex={26} />
    <Vol id="muVL" b={6} s="#8A2A2A" so={0.45} lo={0.5} e={0.4} ex={24} />
    <Vol id="muVD" b={9} s="#2A1408" so={0.5} lo={0.45} e={0.45} ex={34} />
    <Vol id="muVP" b={10} s="#5A2A18" so={0.4} lo={0.45} e={0.3} ex={30} />
    <Vol id="muVM" b={12} s="#3A3A4A" so={0.5} lo={0.6} e={0.8} ex={40} />
    <G id="muFib" cx="36%" cy="26%" r="85%" c={[[0, '#FF9AAA'], [0.35, '#F05A72'], [0.8, FR], [1, '#8E1834']]} />
    <G id="muBolsa" cx="36%" cy="30%" r="80%" c={[[0, '#FFF0C0'], [0.4, '#FFC24A'], [0.85, AM], [1, '#B86A0E']]} />
    <G id="muLad" cx="34%" cy="28%" r="85%" c={[[0, '#FFE0D4'], [0.45, '#FFAE96'], [1, '#D8664E']]} />
    <G id="muHalo" cx="50%" cy="50%" r="50%" c={[[0, '#FFD88A', 0.55], [0.6, '#FFB84A', 0.18], [1, '#FFB84A', 0]]} />
    <G id="muHaloM" cx="50%" cy="50%" r="50%" c={[[0, '#B8FFE6', 0.6], [0.6, ME, 0.2], [1, ME, 0]]} />
    <G id="muHaloF" cx="50%" cy="50%" r="50%" c={[[0, '#FFFFFF', 0.5], [0.5, '#BFE9FF', 0.15], [1, '#BFE9FF', 0]]} />
    <G id="muPiel" cx="38%" cy="30%" r="80%" c={[[0, '#FCD9B8'], [0.6, '#EDB48A'], [1, '#C8875C']]} />
    <G id="muHuevo" cx="36%" cy="26%" r="85%" c={[[0, '#FFFFFF'], [0.5, '#FFF6E6'], [0.85, '#F1DDBC'], [1, '#D2B48A']]} />
    <G id="muEst" cx="36%" cy="30%" r="80%" c={[[0, '#FFD2DA'], [0.5, '#F7A0B4'], [1, '#C25C7A']]} />
    <G id="muTerm" cx="40%" cy="34%" r="70%" c={[[0, '#FFFBEF'], [0.75, '#F4E6C8'], [1, '#C9AE7E']]} />
    <G id="muMetal" cx="36%" cy="26%" r="85%" c={[[0, '#FFFFFF'], [0.45, '#DCE4EA'], [1, '#8A98A4']]} />
    <G id="muLente" cx="36%" cy="30%" r="80%" c={[[0, '#E8A060'], [1, '#9A5A26']]} />
    <G id="muBol" cx="36%" cy="22%" r="90%" c={[[0, '#F6A27A'], [0.6, '#D9693E'], [1, '#8E3A1C']]} />
    <G id="muHorm" cx="36%" cy="30%" r="80%" c={[[0, '#FFD9A0'], [0.5, '#FF9A3C'], [1, '#C8561A']]} />
    <G id="muLuna" cx="40%" cy="40%" r="60%" c={[[0, '#FFFBEA'], [1, '#E9E0C0']]} />
    <linearGradient id="muNoche" x1="0" y1="0" x2="0.25" y2="1"><stop offset="0" stopColor="#0A2734" /><stop offset="0.55" stopColor="#123F4C" /><stop offset="1" stopColor="#1B1730" /></linearGradient>
    <linearGradient id="muSofa" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8A3C78" /><stop offset="0.5" stopColor="#5E2452" /><stop offset="1" stopColor="#331030" /></linearGradient>
    <linearGradient id="muSuelo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#5A3A2A" /><stop offset="1" stopColor="#24140E" /></linearGradient>
    <linearGradient id="muPiz" x1="0" y1="0" x2="0.3" y2="1"><stop offset="0" stopColor="#245A48" /><stop offset="1" stopColor="#0F2E25" /></linearGradient>
    <linearGradient id="muHig" x1="0" y1="0" x2="0.2" y2="1"><stop offset="0" stopColor="#4A1A26" /><stop offset="0.5" stopColor="#7A2E2A" /><stop offset="1" stopColor="#3A1410" /></linearGradient>
    <linearGradient id="muFibBg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3A0A1E" /><stop offset="0.5" stopColor="#6E1430" /><stop offset="1" stopColor="#2A0614" /></linearGradient>
    <linearGradient id="muPanel" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#1E4A50" /><stop offset="1" stopColor="#0C2228" /></linearGradient>
    <linearGradient id="muMad" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#B07A4A" /><stop offset="1" stopColor="#6A3E1E" /></linearGradient>
    <linearGradient id="muLila" x1="0" y1="0" x2="0.4" y2="1"><stop offset="0" stopColor="#C4AEF5" /><stop offset="0.6" stopColor="#9576DC" /><stop offset="1" stopColor="#5E43A8" /></linearGradient>
    <linearGradient id="muAzulejo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1E5A60" /><stop offset="1" stopColor="#0E3038" /></linearGradient>
    <linearGradient id="muAzulejoD" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#7CC8BC" /><stop offset="1" stopColor="#3E8E86" /></linearGradient>
    <linearGradient id="muCono" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFD27A" stopOpacity="0.5" /><stop offset="1" stopColor="#FFD27A" stopOpacity="0" /></linearGradient>
    <linearGradient id="muConoF" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#CDEBFF" stopOpacity="0.45" /><stop offset="1" stopColor="#CDEBFF" stopOpacity="0" /></linearGradient>
    <linearGradient id="muNev" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#E8F0F2" /><stop offset="1" stopColor="#A8BAC2" /></linearGradient>
    <linearGradient id="muLata" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#8A98A4" /><stop offset="0.3" stopColor="#F2F6F8" /><stop offset="1" stopColor="#7A8894" /></linearGradient>
  </defs>
);

// ═════════════ piezas ═════════════
// Fibri: fibra de músculo frambuesa con estrías (origen en la base)
const Fibri: React.FC<{t: number; x: number; y: number; s?: number; r?: number; boca?: Boca; mx?: number; my?: number; id: string; mordida?: number; brazo?: number; sudor?: number; brillo?: number; sq?: number; huecos?: number; enMano?: React.ReactNode}> = ({t, x, y, s = 1, r = 0, boca = 'feliz', mx = 0, my = 0, id, mordida = 0, brazo = 0, sudor = 0, brillo = 0, sq = 0, huecos = 0, enMano}) => {
  const bal = Math.sin(t * 2.1 + x * 0.013) * 2.2;
  const mano = {x: lerp(178, 196, brazo), y: lerp(-120, -470, brazo)};
  return (
    <g transform={`translate(${x} ${y}) rotate(${r + bal}) scale(${s * (1 + sq * 0.1)} ${s * (1 - sq * 0.1)})`}>
      {brillo > 0 ? <ellipse cx={0} cy={-230} rx={300} ry={360} fill="url(#muHaloM)" opacity={brillo} /> : null}
      <Sombra x={0} y={4} rx={180} ry={30} />
      <path d={`M-126 -170 Q-190 -120 -186 -60`} stroke={FR2} strokeWidth={24} fill="none" strokeLinecap="round" />
      <circle cx={-186} cy={-56} r={22} fill="#F27088" />
      <mask id={`muMk${id}`}>
        <rect x={-220} y={-500} width={440} height={540} fill="#fff" />
        {mordida > 0 ? [0, 1, 2].map((i) => <circle key={i} cx={126} cy={-340 + i * 50} r={48 * mordida} fill="#000" />) : null}
        {huecos > 0 ? [0, 1, 2, 3].map((i) => <rect key={`h${i}`} x={-70 + (i % 2) * 70} y={-200 + Math.floor(i / 2) * 80} width={48 * clamp(huecos * 4 - i)} height={30} rx={6} fill="#000" />) : null}
      </mask>
      <g mask={`url(#muMk${id})`}>
        <g filter="url(#muVF)"><rect x={-130} y={-440} width={260} height={440} rx={126} fill="url(#muFib)" /></g>
        <clipPath id={`muFc${id}`}><rect x={-130} y={-440} width={260} height={440} rx={126} /></clipPath>
        <g clipPath={`url(#muFc${id})`}>
          {Array.from({length: 12}, (_, i) => <rect key={i} x={-140} y={-430 + i * 37} width={280} height={13} fill="#7A0E2E" opacity={0.2} />)}
          {[-74, -24, 26, 76].map((xx) => <path key={xx} d={`M${xx} -430 L${xx + 5} 0`} stroke="#FFC6CE" strokeWidth={5} opacity={0.28} />)}
          <path d="M-92 -380 Q-110 -250 -96 -90" stroke="#fff" strokeWidth={16} opacity={0.3} fill="none" strokeLinecap="round" />
        </g>
      </g>
      <path d={`M126 -170 Q${lerp(176, 150, brazo)} ${lerp(-150, -330, brazo)} ${mano.x} ${mano.y}`} stroke={FR2} strokeWidth={24} fill="none" strokeLinecap="round" />
      {enMano ? <g transform={`translate(${mano.x} ${mano.y})`}>{enMano}</g> : null}
      <circle cx={mano.x} cy={mano.y} r={22} fill="#F27088" />
      <Cara t={t + x * 0.002} x={0} y={-290} s={0.62} mx={mx} my={my} boca={boca} />
      {sudor > 0 ? <path d="M118 -400 C130 -380 136 -366 126 -356 C116 -350 106 -360 110 -374 Z" fill="#9FE0FF" opacity={sudor} transform={`translate(0 ${((t * 40) % 30)})`} /> : null}
    </g>
  );
};

// Bolsita de azúcar guardado (glucógeno), ámbar con nudo
const Bolsa: React.FC<{t: number; x: number; y: number; s?: number; r?: number; boca?: Boca; o?: number; mx?: number; my?: number; tiembla?: number}> = ({t, x, y, s = 1, r = 0, boca = 'feliz', o = 1, mx = 0, my = 0, tiembla = 0}) => {
  const tr = tiembla * Math.sin(t * 40 + x) * 4;
  return (
    <g transform={`translate(${x + tr} ${y}) rotate(${r + Math.sin(t * 2.6 + y * 0.02) * 4}) scale(${s})`} opacity={o}>
      <ellipse cx={0} cy={44} rx={50} ry={9} fill="#000" opacity={0.25} />
      <path d="M-26 -50 C-70 -26 -72 42 0 46 C72 42 70 -26 26 -50 Z" fill="url(#muBolsa)" />
      <path d="M-26 -50 L-40 -76 L-14 -62 L0 -80 L14 -62 L40 -76 L26 -50 Z" fill="#FFC24A" />
      <rect x={-30} y={-56} width={60} height={12} rx={6} fill="#B86A0E" />
      {[[-30, 20], [34, 10], [-12, 34], [22, 32]].map(([a, b], i) => <circle key={i} cx={a} cy={b} r={4} fill="#FFF3CC" opacity={0.7} />)}
      <path d="M-42 -14 Q-46 10 -34 28" stroke="#fff" strokeWidth={7} opacity={0.45} fill="none" strokeLinecap="round" />
      <Cara t={t + x * 0.01} x={0} y={-6} s={0.25} mx={mx} my={my} boca={boca} />
    </g>
  );
};

// Ladrillito de proteína con carita
const Lad: React.FC<{t: number; x: number; y: number; s?: number; r?: number; boca?: Boca; o?: number; mx?: number}> = ({t, x, y, s = 1, r = 0, boca = 'feliz', o = 1, mx = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} opacity={o}>
    <rect x={-52} y={-34} width={104} height={68} rx={14} fill="url(#muLad)" />
    <rect x={-40} y={-26} width={56} height={9} rx={4.5} fill="#fff" opacity={0.5} />
    <rect x={-52} y={22} width={104} height={12} rx={6} fill="#B8503C" opacity={0.35} />
    <Cara t={t + x * 0.003 + y * 0.002} x={0} y={-4} s={0.2} mx={mx} boca={boca} />
  </g>
);

// Estómago con carita: ruge (ondas) y muerde
const Estomago: React.FC<{t: number; x: number; y: number; s?: number; r?: number; ruge?: number; boca?: Boca; mx?: number; my?: number}> = ({t, x, y, s = 1, r = 0, ruge = 0, boca = 'o', mx = 0, my = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${r + Math.sin(t * 30) * 3 * ruge}) scale(${s})`}>
    {ruge > 0 ? [0, 1, 2].map((i) => { const q = (t * 2.4 + i / 3) % 1; return <path key={i} d={`M${130 + q * 90} ${-60 - q * 30} Q${170 + q * 120} 0 ${130 + q * 90} ${60 + q * 30} M${-130 - q * 90} ${-60 - q * 30} Q${-170 - q * 120} 0 ${-130 - q * 90} ${60 + q * 30}`} stroke="#FFB0C0" strokeWidth={10} fill="none" strokeLinecap="round" opacity={ruge * (1 - q)} />; }) : null}
    <path d="M-60 -120 C-40 -150 10 -146 20 -110 C30 -80 90 -100 130 -60 C176 -10 150 90 60 110 C-20 128 -120 100 -140 20 C-156 -40 -110 -60 -60 -120 Z" fill="url(#muEst)" filter="url(#muVL)" />
    <path d="M-60 -120 C-70 -150 -80 -170 -76 -200" stroke="#E88AA0" strokeWidth={26} fill="none" strokeLinecap="round" />
    <path d="M140 60 C170 80 190 110 190 150" stroke="#E88AA0" strokeWidth={22} fill="none" strokeLinecap="round" />
    <path d="M-100 -10 Q-104 30 -80 60" stroke="#fff" strokeWidth={10} opacity={0.4} fill="none" strokeLinecap="round" />
    <Cara t={t} x={10} y={-20} s={0.5} mx={mx} my={my} boca={boca} />
  </g>
);

// Huevo con carita (gafas opcionales: sobre los ojos)
const Huevo: React.FC<{t: number; x: number; y: number; s?: number; r?: number; boca?: Boca; gafas?: boolean; mx?: number; my?: number; escudo?: boolean}> = ({t, x, y, s = 1, r = 0, boca = 'feliz', gafas = false, mx = 0, my = 0, escudo = false}) => (
  <g transform={`translate(${x} ${y}) rotate(${r + Math.sin(t * 2 + x) * 2}) scale(${s})`}>
    <Sombra x={0} y={4} rx={110} ry={20} />
    {escudo ? <path d="M0 -330 L170 -270 C170 -100 110 -10 0 30 C-110 -10 -170 -100 -170 -270 Z" fill={ME} opacity={0.9} filter="url(#muVD)" /> : null}
    <path d="M0 -260 C66 -260 106 -156 106 -90 C106 -28 60 0 0 0 C-60 0 -106 -28 -106 -90 C-106 -156 -66 -260 0 -260 Z" fill="url(#muHuevo)" filter="url(#muVP)" />
    <path d="M-60 -170 Q-80 -120 -72 -70" stroke="#fff" strokeWidth={14} opacity={0.6} fill="none" strokeLinecap="round" />
    <Cara t={t + 0.4} x={0} y={-120} s={0.42} mx={mx} my={my} boca={boca} />
    {gafas ? <g stroke={TN} strokeWidth={6} fill="none"><circle cx={-32} cy={-120} r={24} /><circle cx={32} cy={-120} r={24} /><path d="M-8 -122 Q0 -128 8 -122 M-56 -124 L-90 -132 M56 -124 L90 -132" /></g> : null}
  </g>
);

// Yogur griego en vaso con cucharilla
const Yogur: React.FC<{t: number; x: number; y: number; s?: number; r?: number; boca?: Boca; mx?: number; my?: number}> = ({t, x, y, s = 1, r = 0, boca = 'feliz', mx = 0, my = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <Sombra x={0} y={4} rx={120} ry={20} />
    <path d="M96 -170 L150 -290" stroke="#C8D2DA" strokeWidth={16} strokeLinecap="round" />
    <ellipse cx={154} cy={-300} rx={22} ry={30} fill="#DDE5EA" transform="rotate(25 154 -300)" />
    <g filter="url(#muVP)">
      <path d="M-110 -200 L110 -200 L90 0 L-90 0 Z" fill="#FBFBF6" />
      <path d="M-104 -140 L104 -140 L98 -80 L-98 -80 Z" fill="#3E7CC8" />
      <ellipse cx={0} cy={-200} rx={110} ry={26} fill="#FFFFFF" />
    </g>
    <ellipse cx={0} cy={-200} rx={96} ry={20} fill="#F4F1E6" />
    <path d="M-40 -206 Q0 -226 40 -206" stroke="#fff" strokeWidth={8} fill="none" strokeLinecap="round" />
    <text x={0} y={-98} textAnchor="middle" fontWeight={800} fontSize={34} fill="#fff" fontFamily="sans-serif">GRIEGO</text>
    <Cara t={t + 1.1} x={0} y={-46} s={0.32} mx={mx} my={my} boca={boca} />
  </g>
);

// Cuenco de lentejas
const Lentejas: React.FC<{t: number; x: number; y: number; s?: number; r?: number; boca?: Boca; mx?: number; my?: number}> = ({t, x, y, s = 1, r = 0, boca = 'feliz', mx = 0, my = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <Sombra x={0} y={4} rx={170} ry={26} />
    <ellipse cx={0} cy={-150} rx={160} ry={40} fill="#6A3A18" />
    <g>{Array.from({length: 46}, (_, i) => { const a = rnd(i, 5) * Math.PI * 2, rr = Math.sqrt(rnd(i, 6)); return <ellipse key={i} cx={Math.cos(a) * rr * 146} cy={-154 + Math.sin(a) * rr * 32} rx={13} ry={8} fill={i % 3 ? '#C27A3A' : '#8E5222'} transform={`rotate(${rnd(i, 7) * 180} ${Math.cos(a) * rr * 146} ${-154 + Math.sin(a) * rr * 32})`} />; })}</g>
    <path d="M-170 -150 C-170 -40 -100 0 0 0 C100 0 170 -40 170 -150 C120 -126 -120 -126 -170 -150 Z" fill="url(#muBol)" filter="url(#muVD)" />
    <path d="M-140 -110 Q-120 -50 -70 -26" stroke="#FFD0B0" strokeWidth={10} opacity={0.5} fill="none" strokeLinecap="round" />
    <Cara t={t + 1.7} x={0} y={-74} s={0.34} mx={mx} my={my} boca={boca} />
  </g>
);

// Lata de atún abierta
const Atun: React.FC<{t: number; x: number; y: number; s?: number; r?: number; boca?: Boca; mx?: number}> = ({t, x, y, s = 1, r = 0, boca = 'feliz', mx = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <Sombra x={0} y={4} rx={150} ry={22} />
    <path d="M90 -120 C130 -200 170 -230 210 -220 L200 -196 C170 -200 140 -170 112 -112 Z" fill="url(#muMetal)" />
    <g filter="url(#muVM)">
      <rect x={-130} y={-120} width={260} height={120} rx={20} fill="url(#muLata)" />
      <rect x={-130} y={-84} width={260} height={52} fill="#2E6EB0" />
    </g>
    <ellipse cx={0} cy={-120} rx={130} ry={30} fill="#C8D0D6" />
    <ellipse cx={0} cy={-120} rx={112} ry={22} fill="#E8C2A0" />
    {Array.from({length: 9}, (_, i) => <path key={i} d={`M${-90 + i * 22} ${-124 + (i % 2) * 8} q10 -8 20 0`} stroke="#C8906A" strokeWidth={5} fill="none" />)}
    <text x={0} y={-46} textAnchor="middle" fontWeight={800} fontSize={34} fill="#fff" fontFamily="sans-serif">ATÚN</text>
    <Cara t={t + 2.3} x={0} y={-16} s={0.26} mx={mx} boca={boca} />
  </g>
);

const Mancuerna: React.FC<{x: number; y: number; s?: number; r?: number}> = ({x, y, s = 1, r = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} filter="url(#muVM)">
    <rect x={-110} y={-12} width={220} height={24} rx={10} fill="#9AA6B0" />
    <rect x={-120} y={-56} width={44} height={112} rx={14} fill="#3A4250" />
    <rect x={76} y={-56} width={44} height={112} rx={14} fill="#3A4250" />
    <rect x={-150} y={-40} width={30} height={80} rx={10} fill="#4A5262" />
    <rect x={120} y={-40} width={30} height={80} rx={10} fill="#4A5262" />
  </g>
);

const Nevera: React.FC<{x: number; y: number; s?: number; abre?: number; luz?: number}> = ({x, y, s = 1, abre = 0, luz = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {abre > 0 ? <path d={`M140 -620 L${140 + abre * 320} -720 L${140 + abre * 320} 80 L140 0 Z`} fill="url(#muConoF)" opacity={luz} /> : null}
    <g filter="url(#muVD)">
      <rect x={-140} y={-640} width={280} height={640} rx={26} fill="url(#muNev)" />
    </g>
    <rect x={-140} y={-420} width={280} height={8} fill="#7A8C96" />
    <rect x={96} y={-560} width={14} height={110} rx={7} fill="#5A6A74" />
    <rect x={96} y={-380} width={14} height={140} rx={7} fill="#5A6A74" />
    {abre > 0 ? <g><rect x={-130} y={-630} width={260} height={620} rx={20} fill="#DFF2FF" opacity={0.9 * luz} />
      <rect x={-130} y={-630} width={260} height={620} rx={20} fill="#0A1A22" opacity={1 - luz} />
      <path d={`M140 -640 L${140 + abre * 110} -610 L${140 + abre * 110} -30 L140 0 Z`} fill="#C8D6DE" /></g> : null}
  </g>
);

const Reloj: React.FC<{t: number; x: number; y: number; s?: number; h?: number; m?: number}> = ({t, x, y, s = 1, h = 9, m = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <circle r={78} fill="#F6EEDC" stroke="#7A4A2A" strokeWidth={12} filter="url(#muVD)" />
    {Array.from({length: 12}, (_, i) => <line key={i} x1={0} y1={-60} x2={0} y2={-50} stroke={TN} strokeWidth={5} transform={`rotate(${i * 30})`} />)}
    <line x1={0} y1={0} x2={0} y2={-36} stroke={TN} strokeWidth={9} strokeLinecap="round" transform={`rotate(${h * 30 + m * 0.5})`} />
    <line x1={0} y1={0} x2={0} y2={-54} stroke={TN} strokeWidth={6} strokeLinecap="round" transform={`rotate(${m * 6})`} />
    <line x1={0} y1={8} x2={0} y2={-56} stroke="#D03030" strokeWidth={3} transform={`rotate(${t * 36})`} />
    <circle r={7} fill={TN} />
  </g>
);

// Persona de sudadera lila: sentada detrás de la mesa (origen = borde de la mesa). mano: 'mejilla' apoya la cabeza; 'nada' solo hombros
const Persona: React.FC<{t: number; x: number; y: number; s?: number; boca?: Boca; mx?: number; my?: number; mano?: 'mejilla' | 'nada'; luz?: number}> = ({t, x, y, s = 1, boca = 'triste', mx = 0, my = 0, mano = 'nada', luz = 0}) => {
  const ap = mano === 'mejilla';
  const ladeo = ap ? 9 : Math.sin(t * 1.4) * 2;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {luz > 0 ? <ellipse cx={0} cy={-420} rx={330} ry={360} fill="url(#muHalo)" opacity={luz} /> : null}
      <g filter="url(#muVP)">
        <path d="M-200 0 C-210 -170 -180 -300 -90 -330 L90 -330 C180 -300 210 -170 200 0 Z" fill="url(#muLila)" />
        <path d="M-110 -330 C-110 -380 110 -380 110 -330 C80 -300 -80 -300 -110 -330 Z" fill="#7A5BC4" />
      </g>
      <path d="M-40 -310 L-46 -220 M40 -310 L46 -220" stroke="#F4EEDD" strokeWidth={7} strokeLinecap="round" />
      <path d="M-120 -120 L120 -120" stroke="#5E43A8" strokeWidth={6} opacity={0.5} />
      <rect x={-34} y={-380} width={68} height={60} fill="#D99A70" />
      <g transform={`rotate(${ladeo} 0 -360)`}>
        <ellipse cx={0} cy={-500} rx={118} ry={130} fill="url(#muPiel)" filter="url(#muVP)" />
        <path d="M-122 -510 C-130 -620 -60 -660 10 -650 C90 -644 136 -590 120 -500 C100 -560 60 -580 0 -578 C-60 -576 -100 -560 -122 -510 Z" fill="#3A2418" />
        <path d="M-118 -520 C-140 -470 -134 -420 -116 -400" stroke="#3A2418" strokeWidth={18} fill="none" strokeLinecap="round" />
        <ellipse cx={-118} cy={-490} rx={16} ry={26} fill="#E0A27A" />
        <Cara t={t + 0.6} x={0} y={-510} s={0.44} sep={88} mx={mx} my={my} boca={boca} />
      </g>
      {ap ? (
        <g>
          <path d="M150 -270 C220 -200 230 -60 200 -10 C180 -120 150 -260 104 -400" stroke="url(#muLila)" strokeWidth={60} fill="none" strokeLinecap="round" />
          <ellipse cx={104} cy={-432} rx={40} ry={52} fill="url(#muPiel)" transform="rotate(-20 104 -432)" />
          <path d="M-160 -250 C-200 -160 -180 -40 -110 -20 L40 -20" stroke="url(#muLila)" strokeWidth={60} fill="none" strokeLinecap="round" />
          <ellipse cx={60} cy={-22} rx={40} ry={30} fill="url(#muPiel)" />
          <path d="M66 -30 L150 -90" stroke="#F2C23A" strokeWidth={14} strokeLinecap="round" />
        </g>
      ) : null}
    </g>
  );
};

// Báscula de baño con ojitos y pantalla
const Bascula: React.FC<{t: number; x: number; y: number; s?: number; num: string; boca?: Boca; tiembla?: number; mx?: number}> = ({t, x, y, s = 1, num, boca = 'o', tiembla = 0, mx = 0}) => (
  <g transform={`translate(${x + Math.sin(t * 50) * 4 * tiembla} ${y}) scale(${s})`}>
    <Sombra x={0} y={10} rx={300} ry={34} />
    <path d="M-280 -40 L280 -40 L300 0 L-300 0 Z" fill="#7A8894" />
    <rect x={-280} y={-150} width={560} height={120} rx={40} fill="url(#muMetal)" filter="url(#muVM)" />
    <rect x={-110} y={-136} width={220} height={66} rx={14} fill="#16302A" />
    <text x={0} y={-86} textAnchor="middle" fontFamily="monospace" fontWeight={800} fontSize={52} fill={ME}>{num}</text>
    <Cara t={t + 2} x={-200} y={-96} s={0.2} sep={60} mx={mx} boca={boca} />
  </g>
);

// Termostato redondo con carita
const Termostato: React.FC<{t: number; x: number; y: number; s?: number; nivel: number; guino?: number; boca?: Boca; mx?: number; my?: number; hoja?: number}> = ({t, x, y, s = 1, nivel, guino = 0, boca = 'feliz', mx = 0, my = 0, hoja = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <circle r={250} fill="#C89A4A" filter="url(#muVD)" />
    <circle r={214} fill="url(#muTerm)" />
    {Array.from({length: 21}, (_, i) => <line key={i} x1={0} y1={-196} x2={0} y2={i % 5 ? -178 : -164} stroke={i < 7 ? '#3E8E86' : i < 14 ? AM : '#D04040'} strokeWidth={8} strokeLinecap="round" transform={`rotate(${-135 + i * 13.5})`} />)}
    <g transform={`rotate(${lerp(-135, 135, nivel)})`}>
      <path d="M-12 0 L0 -170 L12 0 Z" fill="#D04040" />
    </g>
    <circle r={22} fill="#8A5A2A" />
    <Cara t={t + 0.3} x={0} y={30} s={0.5} mx={mx} my={my} boca={boca} />
    {guino > 0 ? <g><circle cx={38} cy={30} r={24} fill="#F8EED8" /><path d="M20 34 Q38 18 56 34" stroke="#1C100B" strokeWidth={6} fill="none" strokeLinecap="round" /></g> : null}
    {hoja > 0 ? <g transform={`translate(0 160) scale(${back(hoja)})`}><path d="M-34 10 C-34 -30 0 -50 34 -40 C40 0 10 30 -34 10 Z" fill="#4CAF50" /><path d="M-30 8 L24 -32" stroke="#2A6E30" strokeWidth={4} /></g> : null}
  </g>
);

// Calendario de pared: número grande, hojas que vuelan
const Calendario: React.FC<{t: number; x: number; y: number; s?: number; texto: string; sub: string; vuela?: number; estrella?: boolean}> = ({t, x, y, s = 1, texto, sub, vuela = 0, estrella = false}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <g filter="url(#muVD)"><rect x={-150} y={-170} width={300} height={330} rx={22} fill="#FFFDF4" /></g>
    <rect x={-150} y={-170} width={300} height={80} rx={22} fill="#D04050" />
    <rect x={-150} y={-110} width={300} height={20} fill="#D04050" />
    {[-80, 80].map((xx) => <rect key={xx} x={xx - 8} y={-192} width={16} height={46} rx={8} fill="#5A3A2A" />)}
    <text x={0} y={-114} textAnchor="middle" fontFamily="sans-serif" fontWeight={800} fontSize={40} fill="#fff">{sub}</text>
    <text x={0} y={90} textAnchor="middle" fontFamily="sans-serif" fontWeight={900} fontSize={150} fill={TN}>{texto}</text>
    {estrella ? <path d="M110 30 L122 56 L150 58 L128 76 L136 104 L110 88 L84 104 L92 76 L70 58 L98 56 Z" fill={AM} /> : null}
    {vuela > 0 && vuela < 1 ? Array.from({length: 6}, (_, i) => { const q = clamp(vuela * 6 - i); return q > 0 && q < 1 ? <rect key={i} x={-150} y={-90} width={300} height={250} rx={10} fill="#FFFDF4" stroke="#E0D6C0" strokeWidth={3} transform={`translate(${q * 420} ${-q * 260}) rotate(${q * 70})`} opacity={1 - q} /> : null; }) : null}
  </g>
);

// Rayo de energía
const Rayo: React.FC<{x: number; y: number; s?: number; k?: number}> = ({x, y, s = 1, k = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s * k})`}>
    <circle r={110} fill="url(#muHalo)" />
    <path d="M20 -100 L-50 10 L0 10 L-20 100 L60 -20 L10 -20 Z" fill="#FFD84A" stroke="#C88A10" strokeWidth={6} strokeLinejoin="round" />
  </g>
);

// Motas de luz que flotan (sin filtro)
const Motas: React.FC<{t: number; n?: number; c?: string; x0?: number; w?: number; y0?: number; h?: number; o?: number; seed?: number}> = ({t, n = 16, c = '#FFE7A8', x0 = 0, w = 1080, y0 = 450, h = 1100, o = 0.3, seed = 1}) => (
  <g>{Array.from({length: n}, (_, i) => <circle key={i} cx={x0 + rnd(i, seed) * w + Math.sin(t * 0.8 + i) * 24} cy={y0 + ((rnd(i, seed + 1) * h - t * (14 + rnd(i, seed + 2) * 20)) % h + h) % h} r={3 + rnd(i, seed + 3) * 5} fill={c} opacity={o} />)}</g>
);

// Interrogación grande
const Interr: React.FC<{x: number; y: number; s?: number; c?: string; o?: number}> = ({x, y, s = 1, c = ME, o = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <text x={0} y={0} textAnchor="middle" fontFamily="sans-serif" fontWeight={900} fontSize={300} fill={c} stroke={TN} strokeWidth={8} paintOrder="stroke">?</text>
  </g>
);

// ═════════════ fondos ═════════════
// Salón de noche: ventana con luna, lámpara ámbar que cae en diagonal, sofá ciruela
const FondoSalon: React.FC<{t: number; luz?: number; sofa?: boolean}> = ({t, luz = 1, sofa = true}) => (
  <g>
    <rect x={-600} y={-400} width={2300} height={2900} fill="url(#muNoche)" />
    {Array.from({length: 16}, (_, i) => <rect key={i} x={-300 + i * 110} y={-400} width={4} height={1900} fill="#8FD0D8" opacity={0.06} />)}
    <g transform="translate(820 640)">
      <rect x={-170} y={-260} width={340} height={480} rx={10} fill="#0B1A2A" stroke="#3A2A3A" strokeWidth={18} />
      <circle cx={60} cy={-120} r={56} fill="url(#muLuna)" />
      <circle cx={60} cy={-120} r={110} fill="#FFF6D0" opacity={0.08} />
      {Array.from({length: 18}, (_, i) => <circle key={i} cx={-150 + rnd(i, 3) * 300} cy={-240 + rnd(i, 4) * 300} r={2 + rnd(i, 5) * 2} fill="#fff" opacity={0.4 + 0.4 * Math.sin(t * 2 + i) ** 2} />)}
      <path d="M-160 200 L-90 120 L-40 160 L20 90 L90 150 L160 110 L160 210 L-160 210 Z" fill="#081218" />
      <rect x={-6} y={-260} width={12} height={480} fill="#3A2A3A" />
      <path d={`M-190 -280 Q${-150 + Math.sin(t * 0.9) * 10} 0 ${-176 + Math.sin(t * 0.9) * 8} 260 L-230 260 L-230 -280 Z`} fill="#7A3A6E" />
      <path d={`M190 -280 Q${150 + Math.sin(t * 0.9 + 1) * 10} 0 ${176 + Math.sin(t * 0.9 + 1) * 8} 260 L230 260 L230 -280 Z`} fill="#7A3A6E" />
    </g>
    <path d="M650 900 L990 900 L1300 1500 L560 1500 Z" fill="#9FD8FF" opacity={0.05} />
    <g transform="translate(470 640) rotate(-2)"><rect x={-90} y={-70} width={180} height={140} rx={6} fill="#C89A4A" /><rect x={-74} y={-54} width={148} height={108} fill="#2E5A60" /><circle cx={-20} cy={-6} r={26} fill={AM} opacity={0.8} /><path d="M-74 54 L-20 0 L20 30 L74 -20 L74 54 Z" fill="#1E3A3E" /></g>
    {luz > 0 ? <g opacity={luz}>
      <path d="M90 600 L250 600 L560 1600 L-260 1600 Z" fill="url(#muCono)" />
      <ellipse cx={170} cy={600} rx={360} ry={300} fill="url(#muHalo)" />
    </g> : null}
    <g>
      <rect x={164} y={620} width={12} height={900} fill="#2A1A1A" />
      <path d="M90 600 L250 600 L210 480 L130 480 Z" fill={luz > 0.5 ? '#FFD27A' : '#8A6A3A'} />
      <path d="M90 600 L250 600" stroke="#C88A3A" strokeWidth={6} />
    </g>
    <Motas t={t} n={14} x0={-100} w={600} y0={620} h={800} o={0.35 * luz} />
    <rect x={-600} y={1440} width={2300} height={900} fill="url(#muSuelo)" />
    {Array.from({length: 7}, (_, i) => <line key={i} x1={-600} x2={1700} y1={1480 + i * 70} y2={1480 + i * 70} stroke="#2A160E" strokeWidth={4} opacity={0.5} />)}
    {sofa ? <g filter="url(#muVD)">
      <rect x={-120} y={1040} width={1320} height={300} rx={70} fill="url(#muSofa)" />
      <rect x={-120} y={1270} width={1320} height={200} rx={50} fill="#5E2452" />
      <rect x={-180} y={1130} width={170} height={350} rx={60} fill="#6E2C62" />
      <rect x={1090} y={1130} width={170} height={350} rx={60} fill="#6E2C62" />
    </g> : null}
    {sofa ? <g opacity={0.25}>{[260, 540, 820].map((xx) => <path key={xx} d={`M${xx} 1080 L${xx} 1300`} stroke="#2A0A28" strokeWidth={6} />)}</g> : null}
  </g>
);

// Pizarra de colegio con marco de madera y tiza
const FondoPizarra: React.FC<{t: number}> = ({t}) => (
  <g>
    <rect x={-600} y={-400} width={2300} height={2900} fill="#2A1E2E" />
    <rect x={-600} y={1560} width={2300} height={800} fill="#3A2418" />
    <rect x={30} y={450} width={1020} height={1080} rx={18} fill="#8A5A34" filter="url(#muVD)" />
    <rect x={60} y={480} width={960} height={1020} fill="url(#muPiz)" />
    {Array.from({length: 7}, (_, i) => <ellipse key={i} cx={150 + rnd(i, 21) * 800} cy={560 + rnd(i, 22) * 860} rx={140 + rnd(i, 23) * 120} ry={40 + rnd(i, 24) * 40} fill="#fff" opacity={0.035} />)}
    <g stroke="#E8F4EE" strokeWidth={4} opacity={0.18} fill="none">
      <path d="M100 1420 q30 -30 60 0 t60 0 t60 0" /><path d="M820 560 l40 40 m0 -40 l-40 40" /><path d="M860 1400 h120 M880 1440 h80" />
    </g>
    <rect x={40} y={1500} width={1000} height={30} rx={6} fill="#6A4024" />
    {[[200, '#fff'], [260, '#F7B733'], [320, '#7CF0C0']].map(([x, c], i) => <rect key={i} x={x as number} y={1486} width={46} height={16} rx={8} fill={c as string} />)}
    <Motas t={t} n={12} c="#fff" x0={60} w={960} y0={500} h={1000} o={0.12} seed={9} />
  </g>
);

// Despensa-hígado: tablones rojizos, lámpara colgante y cinco estantes
const EST_Y = [640, 820, 1000, 1180, 1360];
const FondoDespensa: React.FC<{t: number; luz?: number; vacio?: number}> = ({t, luz = 1, vacio = 0}) => (
  <g>
    <rect x={-600} y={-400} width={2300} height={2900} fill="url(#muHig)" />
    {Array.from({length: 12}, (_, i) => <rect key={i} x={-200 + i * 130} y={-400} width={6} height={2900} fill="#2A0A0A" opacity={0.3} />)}
    {Array.from({length: 20}, (_, i) => <ellipse key={`k${i}`} cx={rnd(i, 31) * 1080} cy={500 + rnd(i, 32) * 1100} rx={4} ry={10} fill="#2A0A0A" opacity={0.25} />)}
    <path d="M470 470 L610 470 L980 1600 L100 1600 Z" fill="url(#muCono)" opacity={luz * 0.9} />
    <ellipse cx={540} cy={480} rx={300} ry={160} fill="url(#muHalo)" opacity={luz} />
    <line x1={540} y1={-100} x2={540} y2={440} stroke="#1A0A0A" strokeWidth={6} />
    <path d="M470 470 L610 470 L580 430 L500 430 Z" fill="#3A2A2A" />
    <ellipse cx={540} cy={474} rx={36} ry={14} fill={luz > 0.5 ? '#FFF2C0' : '#5A4A3A'} />
    {EST_Y.map((y, i) => (
      <g key={i}>
        <rect x={80} y={y} width={720} height={26} rx={6} fill="url(#muMad)" filter="url(#muVD)" />
        <path d={`M120 ${y + 26} L120 ${y + 70} L170 ${y + 26} M760 ${y + 26} L760 ${y + 70} L710 ${y + 26}`} stroke="#3A2010" strokeWidth={8} fill="none" />
        <rect x={80} y={y + 26} width={720} height={40} fill="#000" opacity={0.18} />
      </g>
    ))}
    {vacio > 0 ? <g opacity={vacio} stroke="#F4EEDD" strokeWidth={2.5} fill="none">
      {[[80, 640], [800, 1000], [80, 1180]].map(([x, y], i) => <g key={i} transform={`translate(${x} ${y}) scale(${x > 400 ? -1 : 1} -1)`}>{[0, 25, 50, 75].map((a) => <line key={a} x1={0} y1={0} x2={Math.cos((a * Math.PI) / 180) * 110} y2={Math.sin((a * Math.PI) / 180) * 110} />)}{[40, 70, 100].map((r) => <path key={r} d={`M${r} 0 Q${r * 0.8} ${r * 0.3} ${r * 0.71} ${r * 0.71} Q${r * 0.3} ${r * 0.8} 0 ${r}`} />)}</g>)}
    </g> : null}
    <Motas t={t} n={12} x0={200} w={680} y0={500} h={1000} o={0.3 * luz} seed={4} />
  </g>
);

// Dentro de la fibra: miofibrillas con estrías que corren y motas
const FondoFibra: React.FC<{t: number; vel?: number}> = ({t, vel = 1}) => (
  <g>
    <rect x={-800} y={-400} width={2700} height={2900} fill="url(#muFibBg)" />
    {Array.from({length: 9}, (_, i) => {
      const y = 380 + i * 160, o = 0.5 - Math.abs(i - 4) * 0.06;
      return (
        <g key={i} opacity={o}>
          <rect x={-800} y={y} width={2700} height={110} rx={55} fill="#8E2040" />
          {Array.from({length: 26}, (_, j) => <rect key={j} x={-800 + ((j * 110 + t * 40 * vel * (i % 2 ? 1 : -1)) % 2860 + 2860) % 2860} y={y + 6} width={18} height={98} rx={6} fill="#4A0820" opacity={0.6} />)}
          <rect x={-800} y={y + 14} width={2700} height={14} rx={7} fill="#FFB0C0" opacity={0.25} />
        </g>
      );
    })}
    <Motas t={t} n={20} c="#FFD0DA" x0={-100} w={1300} y0={420} h={1200} o={0.2} seed={6} />
  </g>
);

// Sala de control: panel de madera con remaches, tuberías y bombillas
const FondoPanel: React.FC<{t: number; luz?: number; bombillas?: number}> = ({t, luz = 1, bombillas = 6}) => (
  <g>
    <rect x={-600} y={-400} width={2300} height={2900} fill="url(#muPanel)" />
    <rect x={20} y={470} width={1040} height={1180} rx={30} fill="url(#muMad)" filter="url(#muVD)" />
    {Array.from({length: 14}, (_, i) => <path key={i} d={`M30 ${520 + i * 80} q260 ${10 + rnd(i, 3) * 20} 520 0 t520 0`} stroke="#5A3418" strokeWidth={3} opacity={0.35} fill="none" />)}
    {[[60, 510], [1020, 510], [60, 1610], [1020, 1610]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={14} fill="#D8B070" stroke="#6A4020" strokeWidth={4} />)}
    <rect x={-100} y={520} width={1300} height={30} rx={15} fill="#8A9AA4" opacity={0.7} />
    <Vaho t={t} x={980} y={560} w={60} n={4} alto={160} o={0.25} />
    {Array.from({length: 6}, (_, i) => {
      const on = i < bombillas;
      return (
        <g key={i} transform={`translate(${150 + i * 156} 1540)`}>
          {on ? <circle r={60} fill="url(#muHalo)" /> : null}
          <rect x={-14} y={14} width={28} height={22} fill="#7A7A7A" />
          <circle r={24} fill={on ? '#FFE38A' : '#4A4038'} stroke="#2A1A0A" strokeWidth={4} />
        </g>
      );
    })}
    <rect x={-600} y={-400} width={2300} height={2900} fill="#05101A" opacity={(1 - luz) * 0.5} />
  </g>
);

// Cocina: azulejos con junta, ventana (noche o día), estante con tarros y mesa de madera
const FondoCocina: React.FC<{t: number; dia?: number; mesa?: number; calida?: number}> = ({t, dia = 0, mesa = 1300, calida = 0}) => (
  <g>
    <rect x={-600} y={-400} width={2300} height={2900} fill="url(#muAzulejo)" />
    <rect x={-600} y={-400} width={2300} height={2900} fill="url(#muAzulejoD)" opacity={dia} />
    {Array.from({length: 14}, (_, i) => <line key={`h${i}`} x1={-600} x2={1700} y1={500 + i * 90} y2={500 + i * 90} stroke="#0A2024" strokeWidth={4} opacity={0.35} />)}
    {Array.from({length: 16}, (_, i) => <line key={`v${i}`} y1={500} y2={1800} x1={-200 + i * 90} x2={-200 + i * 90} stroke="#0A2024" strokeWidth={4} opacity={0.35} />)}
    {Array.from({length: 8}, (_, i) => <rect key={`b${i}`} x={-160 + i * 180 + 14} y={520 + (i % 3) * 180} width={30} height={10} rx={5} fill="#fff" opacity={0.12} />)}
    <g transform="translate(250 640)">
      <rect x={-180} y={-200} width={360} height={340} rx={10} fill={dia > 0.5 ? '#BFE8FF' : '#0B1626'} stroke="#E8DCC8" strokeWidth={16} />
      {dia > 0.5 ? <circle cx={60} cy={-80} r={60} fill="#FFF2B0" /> : <circle cx={70} cy={-90} r={40} fill="url(#muLuna)" />}
      {dia > 0.5 ? <path d="M-170 130 Q-80 40 0 100 Q80 30 170 110 L170 130 Z" fill="#7CC07A" /> : null}
      <rect x={-6} y={-200} width={12} height={340} fill="#E8DCC8" />
      <rect x={-180} y={-36} width={360} height={12} fill="#E8DCC8" />
    </g>
    {dia > 0.5 ? <path d="M80 480 L430 480 L1200 1500 L600 1600 Z" fill="#FFE9B0" opacity={0.22} /> : <path d="M80 480 L430 480 L900 1500 L400 1500 Z" fill="#9FC8FF" opacity={0.06} />}
    <g transform="translate(760 620)">
      <rect x={-200} y={60} width={420} height={20} rx={6} fill="url(#muMad)" />
      {[[-150, '#D9694A', 90], [-60, '#EFD9B4', 120], [40, '#8FA873', 100], [130, '#F7B733', 80]].map(([x, c, h], i) => <g key={i}><rect x={(x as number) - 30} y={60 - (h as number)} width={60} height={h as number} rx={12} fill={c as string} opacity={0.85} /><rect x={(x as number) - 32} y={52 - (h as number)} width={64} height={16} rx={6} fill="#7A4A2A" /></g>)}
    </g>
    <line x1={620} y1={-100} x2={620} y2={500} stroke="#1A1A1A" strokeWidth={5} />
    <path d="M540 500 L700 500 L660 450 L580 450 Z" fill="#2E4A4E" />
    <ellipse cx={620} cy={504} rx={40} ry={12} fill={calida > 0.3 || dia > 0.5 ? '#FFF2C0' : '#6A7A80'} />
    {calida > 0 ? <g opacity={calida}><path d="M540 500 L700 500 L1000 1500 L240 1500 Z" fill="url(#muCono)" /><ellipse cx={620} cy={520} rx={340} ry={220} fill="url(#muHalo)" /></g> : null}
    <Motas t={t} n={12} c={dia > 0.5 ? '#FFF6D0' : '#BFE0FF'} x0={100} w={900} y0={480} h={900} o={0.25} seed={7} />
    <rect x={-600} y={mesa} width={2300} height={900} fill="url(#gMesa)" />
    <rect x={-600} y={mesa} width={2300} height={900} fill="#fff" filter="url(#madera)" opacity={0.5} />
    <rect x={-600} y={mesa} width={2300} height={900} fill="#0A1830" opacity={(1 - dia) * (1 - calida * 0.6) * 0.45} />
    <rect x={-600} y={mesa - 4} width={2300} height={14} fill="#FFE9C4" opacity={0.35} />
  </g>
);

// ═════════════ más piezas ═════════════
// Muslo en corte de maqueta: piel, grasa, haces de músculo y hueso
const HACES: [number, number, number][] = [[-210, -120, 110], [-30, -190, 105], [170, -150, 110], [250, 50, 100], [110, 190, 105], [-120, 200, 100], [-250, 80, 90]];
const Muslo: React.FC<{t: number; x: number; y: number; s?: number}> = ({t, x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M60 -378 C300 -380 560 -320 640 -260 L640 300 C520 360 300 384 60 378 Z" fill="url(#muPiel)" filter="url(#muVP)" />
    <path d="M200 -360 C420 -340 560 -290 640 -240" stroke="#fff" strokeWidth={14} opacity={0.3} fill="none" strokeLinecap="round" />
    <g filter="url(#muVP)"><ellipse rx={440} ry={380} fill="url(#muPiel)" /></g>
    <ellipse rx={412} ry={352} fill="#FFDE8E" />
    {Array.from({length: 26}, (_, i) => { const a = (i / 26) * Math.PI * 2; return <circle key={i} cx={Math.cos(a) * 386} cy={Math.sin(a) * 328} r={12} fill="#FFF0BE" opacity={0.8} />; })}
    <ellipse rx={362} ry={304} fill="#7E1832" />
    <g>{HACES.map(([a, b, r], i) => <path key={i} d={blobS(r, 9, i + 3, 0.22)} transform={`translate(${a} ${b}) rotate(${i * 40 + Math.sin(t * 1.5 + i) * 2})`} fill="url(#muFib)" stroke="#5A0A20" strokeWidth={5} />)}</g>
    {HACES.map(([a, b], i) => <g key={`e${i}`} opacity={0.35}>{[-30, 0, 30].map((dd) => <line key={dd} x1={a - 50} y1={b + dd} x2={a + 50} y2={b + dd} stroke="#FFC0CC" strokeWidth={4} />)}</g>)}
    <ellipse cx={-10} cy={20} rx={78} ry={70} fill="#FFF6E0" stroke="#E2C894" strokeWidth={16} />
    <ellipse cx={-10} cy={20} rx={32} ry={28} fill="#E8B070" />
  </g>
);
const blobS = (r: number, n: number, seed: number, amp: number) => {
  const pts = Array.from({length: n}, (_, i) => { const a = (i / n) * Math.PI * 2, q = r * (1 + (rnd(i, seed) - 0.5) * amp); return [Math.cos(a) * q, Math.sin(a) * q]; });
  const m = (a: number[], b: number[]) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
  const s0 = m(pts[n - 1], pts[0]);
  return `M${s0[0].toFixed(1)} ${s0[1].toFixed(1)} ` + pts.map((p, i) => { const e = m(p, pts[(i + 1) % n]); return `Q${p[0].toFixed(1)} ${p[1].toFixed(1)} ${e[0].toFixed(1)} ${e[1].toFixed(1)}`; }).join(' ') + ' Z';
};

// Grito: texto grande con sombra (siempre por debajo de y 430)
const Grito: React.FC<{x: number; y: number; s?: number; k: number; c?: string; r?: number; children: string}> = ({x, y, s = 80, k, c = '#fff', r = 0, children}) => (
  k <= 0 ? null : <g transform={`translate(${x} ${y}) rotate(${r}) scale(${back(clamp(k))})`}><Txt x={4} y={6} s={s} c={TN} w={900}>{children}</Txt><Txt x={0} y={0} s={s} c={c} w={900}>{children}</Txt></g>
);

const Avion: React.FC<{x: number; y: number; s?: number; r?: number}> = ({x, y, s = 1, r = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <path d="M-80 0 L90 -50 L-30 20 Z" fill="#FFFFFF" />
    <path d="M-30 20 L90 -50 L-10 50 Z" fill="#D8E4EA" />
    <path d="M-80 0 L-30 20 L-40 40 Z" fill="#B8C8D2" />
  </g>
);

const Corazon: React.FC<{x: number; y: number; s?: number; c?: string}> = ({x, y, s = 1, c = '#FF5A7A'}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M0 30 C-60 -10 -50 -60 -18 -60 C-6 -60 0 -50 0 -42 C0 -50 6 -60 18 -60 C50 -60 60 -10 0 30 Z" fill={c} filter="url(#muVL)" /></g>
);

// Plato visto de frente-arriba
const Plato: React.FC<{x: number; y: number; s?: number; children?: React.ReactNode}> = ({x, y, s = 1, children}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <Sombra x={0} y={20} rx={230} ry={40} />
    <ellipse cx={0} cy={0} rx={220} ry={70} fill="#F4F0E6" filter="url(#muVP)" />
    <ellipse cx={0} cy={-4} rx={150} ry={44} fill="#E6DED0" />
    {children}
  </g>
);

const Hoja: React.FC<{x: number; y: number; s?: number; r?: number}> = ({x, y, s = 1, r = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <path d="M0 0 C-50 -20 -60 -90 0 -120 C60 -90 50 -20 0 0 Z" fill="url(#gHoja)" />
    <path d="M0 -4 L0 -110 M0 -40 L-24 -64 M0 -60 L24 -84 M0 -80 L-18 -98" stroke="#D8F0B0" strokeWidth={4} fill="none" />
  </g>
);

const Tomate: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <circle r={44} fill="url(#gTom)" />
    <path d="M-16 -40 L0 -30 L16 -40 L8 -28 L20 -22 L0 -24 L-20 -22 L-8 -28 Z" fill="#3E8A30" />
    <ellipse cx={-16} cy={-14} rx={10} ry={6} fill="#fff" opacity={0.5} />
  </g>
);

// Hormona del hambre: bichito naranja con antenas y megáfono
const Hormona: React.FC<{t: number; x: number; y: number; s?: number; vol?: number}> = ({t, x, y, s = 1, vol = 0}) => (
  <g transform={`translate(${x} ${y + Math.abs(Math.sin(t * 6)) * -8}) scale(${s})`}>
    <Sombra x={0} y={4} rx={90} ry={16} />
    <path d="M-30 -150 Q-50 -200 -70 -210 M30 -150 Q50 -200 70 -210" stroke="#C8561A" strokeWidth={8} fill="none" strokeLinecap="round" />
    <circle cx={-70} cy={-212} r={12} fill="#FFB84A" /><circle cx={70} cy={-212} r={12} fill="#FFB84A" />
    <path d={blobS(90, 8, 5, 0.15)} transform="translate(0 -84)" fill="url(#muHorm)" filter="url(#muVL)" />
    <Cara t={t + 0.2} x={-10} y={-100} s={0.32} mx={1} boca="risa" />
    <g transform={`translate(70 -70) rotate(${-15 - vol * 10})`}>
      <path d="M0 -16 L90 -50 L90 50 L0 16 Z" fill="#F2F2F2" stroke="#8A8A8A" strokeWidth={5} />
      <rect x={-20} y={-14} width={26} height={28} rx={6} fill="#D04040" />
      {vol > 0 ? [0, 1, 2].map((i) => { const q = (t * 3 + i / 3) % 1; return <path key={i} d={`M${110 + q * 120} ${-40 - q * 40} Q${140 + q * 150} 0 ${110 + q * 120} ${40 + q * 40}`} stroke="#FFB84A" strokeWidth={9} fill="none" strokeLinecap="round" opacity={vol * (1 - q)} />; }) : null}
    </g>
  </g>
);

// ═════════════ escenas ═════════════
const BOLS_MUSLO: [number, number][] = [[330, 820], [740, 800], [230, 1110], [850, 1080], [560, 760]];

// e0 · «¿Y si, al dejar de comer, tu cuerpo se come tu músculo?»
const EscGancho: React.FC<E> = ({t, d, c}) => {
  const tCom = c('comer'), tCue = c('cuerpo'), tCome = c('cuerpo') + 0.52, tMus = c('músculo');
  const B = t >= tCue;
  const abre = 1 - easeIn(prog(t, tCom - 0.2, tCom));
  const luz = lerp(1, 0.4, ease(prog(t, tCom, tCom + 0.25)));
  const ataque = easeIn(prog(t, tCome - 0.28, tCome));
  const muerde = t >= tCome;
  const est = muerde ? {x: lerp(760, 900, easeOut(prog(t, tCome + 0.1, tCome + 0.4))), y: lerp(1060, 900, easeOut(prog(t, tCome + 0.1, tCome + 0.4)))} : {x: lerp(850, 760, ataque), y: lerp(610, 1060, ataque)};
  const z = B ? lerp(1.38, 1.5, ease(prog(t, tCue, d))) : lerp(1.0, 1.07, ease(prog(t, 0, tCue)));
  const fx = B ? 600 : 540, fy = B ? 1120 : 1040;
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={z} fx={fx} fy={fy}>
        <FondoSalon t={t} luz={luz} />
        <Nevera x={1000} y={1045} s={0.76} abre={abre} luz={1} />
        <Reloj t={t} x={360} y={580} s={0.62} h={9} m={t * 3} />
        <Muslo t={t} x={520} y={1080} s={0.95} />
        <g>{BOLS_MUSLO.map(([x, y], i) => <Bolsa key={i} t={t} x={x} y={y} s={0.8} tiembla={1} boca={muerde ? 'o' : 'feliz'} mx={i % 2 ? -0.6 : 0.6} my={0.4} />)}</g>
        <Fibri t={t} id="g0" x={540} y={1520} s={1.18} boca={muerde ? 'o' : 'triste'} mordida={muerde ? back(prog(t, tCome, tCome + 0.18)) : 0} sq={golpe(t, tCome, 0.3)} mx={muerde ? 0.9 : ataque > 0 ? 0.8 : 0.3} my={muerde ? 0 : -0.6} sudor={1} r={muerde ? -6 * easeOut(prog(t, tCome, tCome + 0.2)) : 0} />
        <Estomago t={t} x={est.x} y={est.y} s={lerp(0.68, 0.85, ataque)} ruge={B ? 0.2 : 0.9} boca={ataque > 0.3 && !muerde ? 'risa' : muerde ? 'risa' : 'o'} mx={-0.8} my={0.6} r={ataque * -20} />
        <Grito x={830} y={800} s={70} k={prog(t, 0.05, 0.3) * (B ? 0 : 1)} c="#FFB0C0" r={-8}>¡grrr!</Grito>
        <Grito x={330} y={980} s={84} k={prog(t, tCome + 0.05, tCome + 0.3)} c="#FFE38A" r={-10}>¡ey!</Grito>
        {B ? <Rot x={330} y={1430} ax={460} ay={1330} k={prog(t, tMus - 0.05, tMus + 0.25)}>músculo</Rot> : null}
      </Cam>
      <Vin />
    </g>
  );
};

// e1 · «Mira de dónde saca energía y qué lo evita.»
const EscPizarra: React.FC<E> = ({t, d, c}) => {
  const tDon = c('dónde'), tEne = c('energía'), tY = c('qué') - 0.12, tEvi = c('evita');
  const flecha = easeOut(prog(t, tDon - 0.2, tEne));
  const desliza = ease(prog(t, tY, tY + 0.35));
  const cortina = easeIn(prog(t, tEvi - 0.15, tEvi + 0.15));
  const interr = back(prog(t, tEne - 0.1, tEne + 0.15));
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={lerp(1.0, 1.12, desliza)} fx={lerp(540, 640, desliza)} fy={lerp(1010, 1040, desliza)}>
        <FondoPizarra t={t} />
        {/* hígado dibujado con tiza, con sus bolsitas */}
        <g transform={`translate(250 690) rotate(${Math.sin(t * 2) * 2})`}>
          <path d="M-160 -40 C-150 -110 40 -120 150 -80 C200 -60 180 0 120 30 C40 80 -60 100 -130 60 C-170 30 -170 0 -160 -40 Z" fill="#8E3A2E" stroke="#F4EEDD" strokeWidth={7} strokeDasharray="14 6" />
          <path d="M-100 -40 Q0 -70 110 -50" stroke="#F4EEDD" strokeWidth={4} opacity={0.5} fill="none" />
          <Bolsa t={t} x={-70} y={10} s={0.55} /><Bolsa t={t} x={10} y={0} s={0.55} /><Bolsa t={t} x={90} y={-10} s={0.55} />
        </g>
        <Rot x={560} y={600} ax={400} ay={660} k={prog(t, 0.1, 0.4)}>hígado</Rot>
        {/* corte del músculo en tiza */}
        <circle cx={540} cy={1180} r={300} fill="#7E1832" stroke="#F4EEDD" strokeWidth={8} strokeDasharray="20 8" />
        {HACES.map(([a, b, r], i) => <path key={i} d={blobS(r * 0.62, 8, i + 3, 0.22)} transform={`translate(${540 + a * 0.68} ${1180 + b * 0.68})`} fill="url(#muFib)" opacity={0.7} />)}
        <Fibri t={t} id="p1" x={540} y={1420} s={0.78} boca={t < tEvi ? 'o' : 'feliz'} mx={t < tY ? -0.8 : 0.9} my={t < tY ? -0.6 : -0.2} />
        {/* flechas ámbar del hígado al músculo */}
        {[0, 1].map((i) => <path key={i} d={i ? 'M330 790 C380 900 380 980 430 1060' : 'M200 800 C200 960 300 1060 360 1120'} stroke={AM} strokeWidth={16} fill="none" strokeLinecap="round" pathLength={1} strokeDasharray={`${flecha} 1`} transform={`rotate(${Math.sin(t * 8 + i) * 2 * (1 - desliza)} 300 900)`} />)}
        {flecha > 0.95 ? [0, 1].map((i) => <path key={`p${i}`} d="M-22 -16 L0 14 L22 -16" transform={`translate(${i ? 430 : 360} ${i ? 1062 : 1122}) rotate(${i ? -20 : -40})`} stroke={AM} strokeWidth={16} fill="none" strokeLinecap="round" strokeLinejoin="round" />) : null}
        <Interr x={850} y={800} s={interr * 0.9} c={ME} o={1 - cortina * 0.7} />
        {/* lo que lo evita: huevo-escudo tras una cortinilla */}
        <Huevo t={t} x={860} y={1420} s={0.85} gafas escudo boca="feliz" mx={-0.8} />
        {cortina < 1 ? <g transform={`translate(0 ${-cortina * 700})`}>
          <rect x={690} y={1040} width={330} height={420} rx={14} fill="#3E2A4A" />
          {[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${710 + i * 66} 1040 L${710 + i * 66} 1460`} stroke="#2A1A34" strokeWidth={8} />)}
          <rect x={680} y={1026} width={350} height={24} rx={10} fill={AM} />
        </g> : null}
        <Grito x={860} y={1530} s={50} k={prog(t, tEvi + 0.1, tEvi + 0.3)} c={ME}>proteína</Grito>
      </Cam>
      <Vin />
    </g>
  );
};

// e2-e3 · «Primero gasta el azúcar guardado en hígado y músculos.» · «Pero esa reserva se acaba. ¿Y entonces?»
const SLOTS: [number, number][] = [[200, 0], [360, 0], [520, 0], [680, 0], [240, 1], [440, 1], [640, 1], [200, 2], [400, 2], [600, 2], [300, 3], [560, 3], [400, 4]];
const EscDespensa: React.FC<E> = ({t, d, c}) => {
  const tGas = c('gasta'), tAz = c('azúcar'), tHig = c('hígado'), tMus = c('músculos'), tPer = c('Pero'), tAca = c('acaba'), tEnt = c('entonces');
  const fase = t < tMus ? 0 : t < tPer ? 1 : 2;
  const encHig = golpe(t, tHig, 0.5);
  if (fase === 0) {
    const ray = back(prog(t, tGas - 0.1, tGas + 0.2));
    return (
      <g>
        <LuzDefs /><MisDefs />
        <Cam z={lerp(1.04, 1.12, prog(t, 0, tMus))} fx={560} fy={1010}>
          <FondoDespensa t={t} luz={1} />
          <g>{SLOTS.map(([x, f], i) => {
            const tv = tGas + i * 0.11;
            const q = easeIn(prog(t, tv, tv + 0.32));
            const y0 = EST_Y[f] - 40;
            const px = lerp(x, 930, q), py = lerp(y0, 920, q) - Math.sin(q * Math.PI) * 160;
            return q < 1 ? <Bolsa key={i} t={t} x={px} y={py} s={lerp(0.9, 0.4, q)} r={q * 200} boca={q > 0 ? 'o' : 'feliz'} mx={0.8} /> : null;
          })}</g>
          {encHig > 0 ? <rect x={70} y={600} width={740} height={820} rx={20} fill="#FFD27A" opacity={encHig * 0.18} /> : null}
          <Rayo x={930} y={920} s={1.1} k={ray * (1 + golpe(t, tHig, 0.3) * 0.15)} />
          <Rot x={820} y={1320} ax={600} ay={1180} k={prog(t, tAz, tAz + 0.25) * (t < tHig ? 1 : 0)}>azúcar</Rot>
          <Rot x={440} y={1500} ax={440} ay={1380} k={prog(t, tHig - 0.05, tHig + 0.2)}>hígado</Rot>
        </Cam>
        <Vin />
      </g>
    );
  }
  if (fase === 1) {
    const u = t - tMus;
    return (
      <g>
        <LuzDefs /><MisDefs />
        <Cam z={lerp(1.0, 1.08, prog(u, 0, 0.6))} fx={540} fy={1000}>
          <FondoFibra t={t} />
          <ellipse cx={760} cy={960} rx={300} ry={240} fill="url(#muHalo)" opacity={golpe(u, 0, 0.5) + 0.4} />
          <rect x={560} y={1000} width={400} height={24} rx={6} fill="url(#muMad)" filter="url(#muVD)" />
          {[0, 1, 2].map((i) => { const q = easeIn(prog(u, 0.15 + i * 0.1, 0.45 + i * 0.1)); return <Bolsa key={i} t={t} x={lerp(640 + i * 120, 980, q)} y={lerp(962, 620, q)} s={lerp(0.85, 0.4, q)} boca={q > 0 ? 'o' : 'feliz'} r={q * 180} o={1 - q} />; })}
          <Fibri t={t} id="d1" x={320} y={1500} s={1.05} boca="o" mx={1} my={-0.4} sq={golpe(u, 0, 0.3)} r={6} />
          <Rot x={760} y={1250} ax={760} ay={1030} k={prog(u, 0, 0.2)}>músculo</Rot>
        </Cam>
        <Vin />
      </g>
    );
  }
  const u = t - tPer;
  const cae = easeIn(prog(t, tAca - 0.05, tAca + 0.4));
  const off = ease(prog(t, tEnt - 0.1, tEnt + 0.15));
  const luz = lerp(lerp(0.9, 0.55, prog(t, tAca, tAca + 0.2)), 0.12, off);
  const ig = easeIn(prog(t, tEnt, d));
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={lerp(1.18, 1.1, prog(u, 0, d - tPer))} fx={500} fy={lerp(1150, 1080, prog(u, 0, d - tPer))} rot={-3}>
        <FondoDespensa t={t} luz={luz} vacio={1} />
        {[[260, EST_Y[1]], [560, EST_Y[2]], [330, EST_Y[3]], [620, EST_Y[4]]].map(([x, y], i) => <path key={i} d="M-50 0 Q-30 -22 0 -14 Q30 -24 52 0 Z" transform={`translate(${x} ${y})`} fill="#C88A2A" opacity={0.85} />)}
        <Rayo x={930} y={880} s={0.8} k={lerp(0.8, 0.35, prog(t, tAca, tEnt))} />
        <Reloj t={t} x={190} y={1470} s={0.5} h={2} m={t * 60} />
        <Bolsa t={t} x={lerp(700, 760, cae) + Math.sin(cae * 9) * 20} y={lerp(EST_Y[0] - 40, 1500, cae)} r={cae * 540 + (cae ? 0 : Math.sin(t * 14) * 10)} s={0.85} boca="o" mx={0.4} my={0.8} />
        <Grito x={420} y={EST_Y[2] - 40} s={64} k={prog(t, tAca + 0.25, tAca + 0.45)} c="#F4EEDD">…</Grito>
        <Fibri t={t} id="d2" x={820} y={1560} s={0.78} boca="o" mx={off > 0.5 ? 0.2 : -0.9} my={off > 0.5 ? 1 : -0.5} sudor={1} r={-8} />
        <rect x={-600} y={-400} width={2300} height={2900} fill="#05000A" opacity={off * 0.35} />
        <Interr x={480} y={lerp(1200, 1260, ig)} s={lerp(0.2, 1.9, ig) * (off > 0 ? 1 : 0)} c={ME} o={1 - prog(ig, 0.75, 1)} />
      </Cam>
      <Vin />
    </g>
  );
};

// e4 · «Entonces el cuerpo desmonta proteína de tu músculo, pieza a pieza.»
const PARED: [number, number][] = Array.from({length: 25}, (_, i) => [200 + (i % 5) * 112 + (Math.floor(i / 5) % 2) * 20, 700 + Math.floor(i / 5) * 78]);
const SACA = [8, 2, 11, 18, 5];
const EscDesmonta: React.FC<E> = ({t, d, c}) => {
  const tDes = c('desmonta'), tPro = c('proteína'), tMus = c('músculo'), tPie = c('pieza');
  const TK = [0.2, 0.6, tDes, tPro, tMus];
  const V = 600, X0 = 250, XF = 820;
  const B = t >= tPie;
  const llegada = TK.map((k) => k + 0.3 + (XF - X0) / V);
  const pinza = TK.findIndex((k) => t >= k - 0.25 && t < k + 0.3);
  const ultima = TK.reduce((a, k) => (t >= k ? k : a), -10);
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={B ? lerp(1.45, 1.52, prog(t, tPie, d)) : lerp(1.0, 1.06, prog(t, 0, tPie))} fx={B ? 740 : 540} fy={B ? 1150 : 1030}>
        <FondoFibra t={t} vel={0.4} />
        {/* pared de ladrillitos de proteína */}
        <rect x={130} y={650} width={680} height={430} rx={30} fill="#4A0A20" opacity={0.6} />
        <g>{PARED.map(([x, y], i) => {
          const j = SACA.indexOf(i);
          if (j >= 0 && t >= TK[j]) return null;
          if (B && i < 10) return null;
          const tiembla = j >= 0 && t > TK[j] - 0.3 ? Math.sin(t * 50) * 3 : 0;
          return <Lad key={i} t={t} x={x + tiembla} y={y} s={0.95} boca={j >= 0 && t > TK[j] - 0.3 ? 'o' : 'feliz'} mx={0.6} />;
        })}</g>
        {/* cinta transportadora */}
        <g>
          <rect x={140} y={1330} width={900} height={60} rx={30} fill="#2A2A34" filter="url(#muVM)" />
          {Array.from({length: 18}, (_, i) => <rect key={i} x={140 + ((i * 50 + t * V * 0.5) % 900)} y={1336} width={10} height={48} fill="#4A4A58" />)}
          {[190, 400, 610, 820, 990].map((x) => <circle key={x} cx={x} cy={1360} r={22} fill="#8A96A0" stroke="#3A3A44" strokeWidth={5} />)}
        </g>
        {TK.map((k, j) => {
          if (t < k) return null;
          const [wx, wy] = PARED[SACA[j]];
          const vuelo = easeOut(prog(t, k, k + 0.3));
          const x = vuelo < 1 ? lerp(wx, X0, vuelo) : X0 + (t - k - 0.3) * V;
          const y = vuelo < 1 ? lerp(wy, 1290, vuelo) - Math.sin(vuelo * Math.PI) * 120 : 1290;
          if (t < llegada[j]) return <Lad key={j} t={t} x={x} y={y} s={0.95} boca="o" r={vuelo < 1 ? vuelo * 30 : 0} mx={1} />;
          const p = back(prog(t, llegada[j], llegada[j] + 0.25));
          const sube = prog(t, llegada[j] + 0.4, llegada[j] + 1.6);
          return <g key={j}><Bolsa t={t} x={XF + 20 + sube * 200} y={1270 - sube * 260} s={0.85 * p} boca="feliz" mx={-0.5} />{golpe(t, llegada[j], 0.3) > 0 ? <circle cx={XF} cy={1270} r={50 + (1 - golpe(t, llegada[j], 0.3)) * 80} fill="none" stroke="#FFE38A" strokeWidth={10} opacity={golpe(t, llegada[j], 0.3)} /> : null}</g>;
        })}
        {/* pinzas menta que sacan los ladrillos */}
        {pinza >= 0 ? (() => { const [wx, wy] = PARED[SACA[pinza]]; const k = TK[pinza]; const ll = easeOut(prog(t, k - 0.25, k)); const vu = easeOut(prog(t, k, k + 0.3)); const px = lerp(lerp(1100, wx, ll), X0, vu), py = lerp(lerp(500, wy - 40, ll), 1250, vu); return (
          <g>
            <path d={`M1150 460 Q${(1150 + px) / 2} ${py - 200} ${px} ${py - 30}`} stroke={ME} strokeWidth={22} fill="none" strokeLinecap="round" />
            <path d={`M${px - 30} ${py - 40} L${px - 40} ${py + 10} M${px + 30} ${py - 40} L${px + 40} ${py + 10}`} stroke="#3EB894" strokeWidth={16} strokeLinecap="round" />
          </g>); })() : null}
        <Fibri t={t} id="m4" x={890} y={1180} s={0.72} boca="o" huecos={prog(t, 0.2, tMus + 0.3)} sq={ultima > 0 ? golpe(t, ultima, 0.3) : 0} mx={-0.9} my={-0.2} sudor={1} r={-6} />
        <Rot x={470} y={560} ax={430} ay={690} k={prog(t, tPro - 0.05, tPro + 0.2) * (B ? 0 : 1)}>proteína</Rot>
        <Grito x={870} y={760} s={64} k={prog(t, tDes, tDes + 0.2) * (B ? 0 : 1)} c="#FFB0C0" r={8}>¡ay!</Grito>
        {B ? <Grito x={620} y={1200} s={56} k={prog(t, llegada[3], llegada[3] + 0.2)} c="#FFE38A">¡plop!</Grito> : null}
      </Cam>
      <Vin />
    </g>
  );
};

// Cubo 3D (grasa amarilla o músculo frambuesa) con carita
const Cubo: React.FC<{t: number; x: number; y: number; s?: number; tipo: 'grasa' | 'magro'; boca?: Boca; mx?: number}> = ({t, x, y, s = 1, tipo, boca = 'feliz', mx = 0}) => {
  const [a, b, cc] = tipo === 'grasa' ? ['#FFE89A', '#FFD04A', '#D49A20'] : ['#FF9AAA', FR, FR2];
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <Sombra x={10} y={2} rx={90} ry={14} />
      <path d="M-70 -140 L-40 -170 L100 -170 L70 -140 Z" fill={a} />
      <path d="M70 -140 L100 -170 L100 -30 L70 0 Z" fill={cc} />
      <rect x={-70} y={-140} width={140} height={140} rx={8} fill={b} filter="url(#muVL)" />
      {tipo === 'magro' ? [0, 1, 2, 3].map((i) => <rect key={i} x={-66} y={-128 + i * 34} width={132} height={10} fill={FR2} opacity={0.35} />) : [0, 1, 2].map((i) => <circle key={i} cx={-40 + i * 36} cy={-30 - (i % 2) * 20} r={9} fill="#FFF3C0" opacity={0.7} />)}
      <Cara t={t + x * 0.01} x={0} y={-84} s={0.26} mx={mx} boca={boca} />
    </g>
  );
};

// e5 · «Una cuarta parte de lo que baja puede ser músculo.»
const EscBascula: React.FC<E> = ({t, d, c}) => {
  const tCua = c('cuarta'), tPar = c('parte'), tBaj = c('baja'), tPue = c('puede'), tMus = c('músculo');
  const B = t >= tPue;
  const sep = back(prog(t, tCua - 0.05, tCua + 0.2));
  const aro = prog(t, tCua, tCua + 0.25);
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={B ? lerp(1.4, 1.5, prog(t, tPue, d)) : lerp(1.0, 1.05, prog(t, 0, tPue))} fx={B ? 720 : 540} fy={B ? 1080 : 1040}>
        <FondoSalon t={t} luz={0.75} sofa={false} />
        <path d="M-40 1520 Q300 1470 560 1530 T1120 1500" stroke="#F7D046" strokeWidth={40} fill="none" />
        {Array.from({length: 22}, (_, i) => <line key={i} x1={i * 52} y1={1500 + Math.sin(i * 0.6) * 12} x2={i * 52} y2={1520 + Math.sin(i * 0.6) * 12} stroke={TN} strokeWidth={4} />)}
        <Bascula t={t} x={540} y={1410} s={1.35} num={t < tBaj ? '↓ ↓' : Math.floor(t * 6) % 2 ? '↓' : '↓ ↓'} boca="o" mx={1} />
        {(['grasa', 'grasa', 'grasa'] as const).map((tp, i) => <Cubo key={i} t={t} x={280 + i * 165} y={1205 - golpe(t, tPar + i * 0.08, 0.3) * 30} s={0.95} tipo={tp} mx={0.8} />)}
        <g transform={`translate(0 ${-sep * 70})`}>
          {aro > 0 ? <circle cx={800} cy={1130} r={140 * ease(aro)} fill="none" stroke={ME} strokeWidth={12} strokeDasharray={B ? '26 18' : 'none'} strokeDashoffset={-t * 40} /> : null}
          <Cubo t={t} x={790} y={1205} s={0.95} tipo="magro" boca="o" mx={-0.8} />
        </g>
        <Grito x={540} y={880} s={220} k={prog(t, tCua - 0.05, tCua + 0.2)} c="#FFE38A">¼</Grito>
        <Rot x={300} y={950} ax={420} ay={1100} k={prog(t, tPar, tPar + 0.25) * (B ? 0 : 1)}>grasa</Rot>
        <Rot x={760} y={850} ax={790} ay={1000} k={prog(t, tMus - 0.05, tMus + 0.2)}>músculo</Rot>
        <g transform="translate(150 1200)"><rect x={-70} y={-10} width={140} height={20} rx={8} fill="#7A4A2A" /><rect x={-60} y={10} width={14} height={190} fill="#5A3418" /><rect x={46} y={10} width={14} height={190} fill="#5A3418" /></g>
        <Fibri t={t} id="b5" x={150} y={1195} s={0.55} boca={t > tMus ? 'feliz' : 'o'} brazo={ease(prog(t, tMus - 0.1, tMus + 0.15))} mx={1} my={0.3} />
        <Fuente x={540} y={1505} texto="Garrow y Summerbell 1995" k={prog(t, 0.1, 0.35)} />
      </Cam>
      <Vin />
    </g>
  );
};

// Radiador con calor débil
const Radiador: React.FC<{t: number; x: number; y: number; s?: number; calor?: number}> = ({t, x, y, s = 1, calor = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {[0, 1, 2].map((i) => { const q = (t * 0.8 + i / 3) % 1; return <path key={i} d={`M${-60 + i * 60} ${-220 - q * 160} q16 -20 0 -40 q-16 -20 0 -40`} stroke="#FFB07A" strokeWidth={8} fill="none" strokeLinecap="round" opacity={calor * 0.6 * Math.sin(q * Math.PI)} />; })}
    <g filter="url(#muVM)">{Array.from({length: 6}, (_, i) => <rect key={i} x={-150 + i * 52} y={-200} width={42} height={200} rx={20} fill={lerp(0, 1, calor) > 0.5 ? '#D86A4A' : '#B07060'} />)}</g>
    <rect x={-160} y={-170} width={320} height={16} rx={8} fill="#8A4A3A" />
    <rect x={-160} y={-40} width={320} height={16} rx={8} fill="#8A4A3A" />
  </g>
);

const Pasta: React.FC<{t: number; o?: number}> = ({t, o = 1}) => (
  <g opacity={o}>
    {Array.from({length: 9}, (_, i) => <path key={i} d={`M${-120 + i * 26} ${-6 + (i % 3) * 6} C${-80 + i * 20} ${-60 - (i % 2) * 20} ${40 + i * 6} ${-50} ${110 - i * 22} ${-10 + (i % 2) * 8}`} stroke={i % 2 ? '#F7D27A' : '#EDBE5A'} strokeWidth={12} fill="none" strokeLinecap="round" />)}
    <ellipse cx={0} cy={-40} rx={60} ry={26} fill="#C8321C" />
    <circle cx={-14} cy={-48} r={8} fill="#E85A3A" /><circle cx={20} cy={-36} r={7} fill="#E85A3A" />
    <path d="M10 -62 C30 -80 50 -70 40 -56 C30 -50 16 -54 10 -62 Z" fill="#3E8A30" />
    <Vaho t={t} x={0} y={-70} w={160} n={5} alto={260} o={0.4 * o} />
  </g>
);

// e6-e7 · «Pero el cuerpo guarda otro truco.» · «En un estudio, seis años después gastaban unas quinientas calorías menos al día.»
const EscTermostato: React.FC<E> = ({t, d, c}) => {
  const tTru = c('truco'), tEn = c('En') - 0.1, tEst = c('estudio'), tSeis = c('seis'), tGas = c('gastaban'), tQui = c('quinientas'), tMen = c('menos');
  if (t < tEn) {
    const baja = ease(prog(t, tTru - 0.05, tTru + 0.3));
    return (
      <g>
        <LuzDefs /><MisDefs />
        <Cam z={lerp(1.0, 1.1, prog(t, 0, tEn))} fx={540} fy={1030}>
          <FondoPanel t={t} luz={lerp(1, 0.6, baja)} bombillas={6 - Math.floor(clamp((t - tTru) * 10, 0, 4))} />
          <Termostato t={t} x={540} y={960} s={1.2} nivel={lerp(0.72, 0.4, baja)} guino={t > tTru && t < tTru + 0.45 ? 1 : 0} boca={t > tTru ? 'risa' : 'feliz'} mx={-0.6} my={0.4} hoja={prog(t, tTru, tTru + 0.25)} />
          <g transform="translate(860 1340)">
            <rect x={-110} y={-70} width={220} height={140} rx={20} fill="#F4EEDD" filter="url(#muVD)" />
            <rect x={-70} y={-24} width={140} height={48} rx={24} fill="#5A4A3A" />
            <circle cx={lerp(-46, 46, baja)} cy={0} r={30} fill={baja > 0.5 ? '#4CAF50' : '#D04040'} />
            <Txt x={0} y={118} s={44} c="#F4EEDD">ahorro</Txt>
          </g>
          <Fibri t={t} id="t6" x={230} y={1520} s={0.72} boca="o" mx={0.9} my={-0.6} sq={golpe(t, tTru, 0.3)} />
          <Grito x={230} y={860} s={60} k={prog(t, tTru + 0.1, tTru + 0.3)} c={ME} r={-8}>¡chhh!</Grito>
        </Cam>
        <Vin />
      </g>
    );
  }
  if (t < tGas) {
    const vu = prog(t, tSeis - 0.25, c('años') + 0.2);
    const n = Math.min(6, 1 + Math.floor(vu * 5.99));
    return (
      <g>
        <LuzDefs /><MisDefs />
        <Cam z={lerp(1.0, 1.08, prog(t, tEn, tGas))} fx={540} fy={1000} rot={-2}>
          <FondoPanel t={t} luz={0.6} bombillas={2} />
          <Termostato t={t} x={960} y={1380} s={0.55} nivel={0.4} mx={-1} boca="feliz" />
          <Calendario t={t} x={500} y={1010} s={1.7} texto={`${n}`} sub={n > 1 ? 'AÑOS' : 'AÑO'} vuela={vu} />
          <Fibri t={t} id="t7" x={170} y={1530} s={0.55} boca="o" mx={1} my={-0.8} />
          <Fuente x={540} y={1505} texto="Fothergill 2016 · 14 personas" k={prog(t, tEst - 0.1, tEst + 0.2)} />
        </Cam>
        <Vin />
      </g>
    );
  }
  const fant = ease(prog(t, tQui, tQui + 0.5));
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={lerp(1.08, 1.0, prog(t, tGas, d))} fx={540} fy={1040}>
        <FondoPanel t={t} luz={lerp(0.6, 0.45, fant)} bombillas={1} />
        <Termostato t={t} x={220} y={1010} s={0.55} nivel={lerp(0.4, 0.22, fant)} mx={0.8} boca="feliz" />
        <Radiador t={t} x={860} y={1150} s={0.8} calor={1 - fant * 0.8} />
        <Plato x={560} y={1340} s={1.15}><Pasta t={t} o={1 - fant * 0.75} /></Plato>
        {fant > 0 ? <path d={`M410 ${1180} L${lerp(410, 710, fant)} ${lerp(1180, 1420, fant)} M710 1180 L${lerp(710, 410, fant)} ${lerp(1180, 1420, fant)}`} stroke="#FF6B4A" strokeWidth={10} strokeLinecap="round" /> : null}
        <Grito x={560} y={760} s={170} k={prog(t, tQui - 0.05, tQui + 0.2)} c="#FFE38A">−500</Grito>
        <Grito x={560} y={850} s={56} k={prog(t, c('calorías') - 0.05, c('calorías') + 0.2)} c="#F4EEDD">calorías al día</Grito>
        <Fibri t={t} id="t8" x={170} y={1530} s={0.5} boca="triste" mx={0.9} my={-0.5} />
        <Fuente x={540} y={1505} texto="Fothergill 2016 · 14 personas" k={1} />
        {golpe(t, tMen, 0.4) > 0 ? <rect x={-600} y={-400} width={2300} height={2900} fill="#05101A" opacity={golpe(t, tMen, 0.4) * 0.2} /> : null}
      </Cam>
      <Vin />
    </g>
  );
};

// e8 · «¿Y el hambre? Un año después seguía alterada.»
const EscHambre: React.FC<E> = ({t, d, c}) => {
  const tHam = c('hambre'), tAno = c('año') - 0.15, tSeg = c('seguía'), tAlt = c('alterada');
  const sacude = golpe(t, tAlt, 0.5);
  if (t < tAno) {
    return (
      <g>
        <LuzDefs /><MisDefs />
        <Cam z={lerp(1.0, 1.1, prog(t, 0, tAno))} fx={540} fy={1040}>
          <FondoCocina t={t} dia={0} mesa={1330} />
          <Reloj t={t} x={870} y={600} s={0.6} h={23} m={t * 5} />
          <Nevera x={1010} y={1330} s={0.85} />
          <Plato x={540} y={1430} s={1.0} />
          <Estomago t={t} x={520} y={1020} s={1.45} ruge={0.4 + golpe(t, tHam, 0.6) * 0.6} boca="o" mx={0.2} my={0.8} r={golpe(t, tHam, 0.4) * 8} />
          <Grito x={820} y={820} s={64} k={prog(t, tHam, tHam + 0.2)} c="#FFB0C0" r={10}>grrr</Grito>
        </Cam>
        <Vin />
      </g>
    );
  }
  const vol = prog(t, tSeg - 0.1, tSeg + 0.2);
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={lerp(1.0, 1.06, prog(t, tAno, d))} fx={540} fy={1040} rot={Math.sin(t * 50) * sacude * 1.5}>
        <FondoCocina t={t} dia={0} mesa={1330} />
        <Reloj t={t} x={870} y={600} s={0.6} h={23} m={t * 5} />
        <Calendario t={t} x={230} y={760} s={0.68} texto="1" sub="AÑO" estrella vuela={prog(t, tAno, tAno + 0.5)} />
        <Estomago t={t} x={650} y={920} s={0.95 + sacude * 0.15} ruge={0.5 + vol * 0.5} boca={t > tAlt ? 'risa' : 'o'} mx={-0.6} my={0.6} />
        <Plato x={640} y={1430} s={0.8} />
        <Hormona t={t} x={280} y={1340} s={0.95} vol={vol} />
        <Fibri t={t} id="h8" x={900} y={1420} s={0.5} boca="o" mx={-0.2} my={-1} sudor={1} />
        <Grito x={650} y={1190} s={100} k={prog(t, tAlt - 0.05, tAlt + 0.15)} c="#FFB0C0" r={-6}>¡GRRR!</Grito>
        <Rot x={330} y={1500} ax={290} ay={1290} k={prog(t, tSeg - 0.1, tSeg + 0.2)}>hormona del hambre</Rot>
        <Fuente x={700} y={620} texto="Sumithran 2011" k={prog(t, tAno + 0.1, tAno + 0.35)} />
      </Cam>
      <Vin />
    </g>
  );
};

// e9 · «No hay que apagar el cuerpo: hay que alimentar tu músculo.»
const COMIDA: [number, number][] = [[230, 1290], [850, 1280], [210, 1520], [870, 1520]];
const EscAlimenta: React.FC<E> = ({t, d, c}) => {
  const tApa = c('apagar'), tHay = c('hay', 1), tAli = c('alimentar'), tMus = c('músculo');
  if (t < tHay) {
    const x = back(prog(t, tApa, tApa + 0.22));
    const vuelve = prog(t, tApa + 0.35, tHay);
    return (
      <g>
        <LuzDefs /><MisDefs />
        <Cam z={lerp(1.0, 1.1, prog(t, 0, tHay))} fx={540} fy={1030}>
          <FondoPanel t={t} luz={lerp(0.45, 1, vuelve)} bombillas={1 + Math.floor(vuelve * 5)} />
          <Termostato t={t} x={190} y={720} s={0.42} nivel={lerp(0.25, 0.7, vuelve)} mx={0.8} my={0.5} boca={vuelve > 0.3 ? 'risa' : 'triste'} />
          <g transform="translate(540 1000)">
            <rect x={-190} y={-270} width={380} height={540} rx={40} fill="#F4EEDD" filter="url(#muVD)" />
            <rect x={-70} y={-170} width={140} height={300} rx={30} fill="#3A2A2A" />
            <g transform={`rotate(${lerp(-30, 0, golpe(t, tApa, 0.3))})`}><rect x={-46} y={-170} width={92} height={160} rx={24} fill="#D83A3A" filter="url(#muVL)" /></g>
            <Txt x={0} y={220} s={56} c="#D83A3A">APAGAR</Txt>
            {x > 0 ? <g transform={`scale(${lerp(1.8, 1, clamp(x))})`} opacity={clamp(x * 2)}><path d="M-230 -230 L230 230 M230 -230 L-230 230" stroke={ME} strokeWidth={56} strokeLinecap="round" /><path d="M-230 -230 L230 230 M230 -230 L-230 230" stroke="#2A9E7A" strokeWidth={14} strokeLinecap="round" opacity={0.5} /></g> : null}
          </g>
          <Fibri t={t} id="a9" x={860} y={1530} s={0.68} boca={t > tApa ? 'feliz' : 'o'} r={t > tApa && t < tApa + 0.6 ? Math.sin(t * 30) * 8 : 0} mx={-0.9} my={-0.4} />
        </Cam>
        <Vin />
      </g>
    );
  }
  const crece = back(prog(t, tMus - 0.1, tMus + 0.2));
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={lerp(1.08, 1.0, prog(t, tHay, d))} fx={540} fy={1080}>
        <FondoCocina t={t} dia={1} mesa={1250} />
        <Yogur t={t} x={COMIDA[0][0]} y={COMIDA[0][1]} s={0.62} mx={1} boca="risa" />
        <Atun t={t} x={COMIDA[1][0]} y={COMIDA[1][1]} s={0.58} mx={-1} boca="risa" />
        <Fibri t={t} id="a10" x={540} y={1400} s={0.88 + crece * 0.12} boca={t > tMus ? 'risa' : 'feliz'} brillo={golpe(t, tMus, 0.8)} brazo={ease(prog(t, tMus, tMus + 0.2))} mx={0} my={-0.3} />
        <Lentejas t={t} x={COMIDA[2][0]} y={COMIDA[2][1]} s={0.62} mx={1} boca="risa" />
        <Huevo t={t} x={COMIDA[3][0]} y={COMIDA[3][1]} s={0.62} mx={-1} boca="risa" />
        <Mancuerna x={540} y={1530} s={0.55} />
        {COMIDA.map(([fx, fy], i) => [0, 1].map((k) => {
          const t0 = tAli + i * 0.08 + k * 0.18, q = easeOut(prog(t, t0, t0 + 0.42));
          if (q <= 0 || q >= 1) return null;
          const tx = 540 + (k ? 50 : -50), ty = 1180 + i * 20;
          return <Lad key={`${i}${k}`} t={t} x={lerp(fx, tx, q)} y={lerp(fy - 120, ty, q) - Math.sin(q * Math.PI) * 220} s={0.6} r={q * 360} boca="risa" />;
        }))}
      </Cam>
      <Vin />
    </g>
  );
};

const MovilMesa: React.FC<{x: number; y: number; s?: number; luz?: number}> = ({x, y, s = 1, luz = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {luz > 0 ? <ellipse cx={0} cy={-40} rx={160} ry={110} fill="url(#muHaloF)" opacity={luz} /> : null}
    <path d="M-80 0 L80 0 L60 -40 L-60 -40 Z" fill="#1A1A22" />
    <path d="M-70 -6 L70 -6 L54 -36 L-54 -36 Z" fill="#9FD8FF" opacity={0.85 * luz + 0.15} />
  </g>
);

const Libreta: React.FC<{x: number; y: number; s?: number; r?: number; lineas?: number; tacha?: number; cerrada?: boolean}> = ({x, y, s = 1, r = 0, lineas = 0, tacha = 0, cerrada = false}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <Sombra x={0} y={10} rx={190} ry={26} />
    {cerrada ? <g><path d="M-150 0 L150 0 L130 -70 L-130 -70 Z" fill="#3E8E86" filter="url(#muVD)" /><path d="M-100 -36 L100 -36" stroke="#F4EEDD" strokeWidth={8} /></g> : (
      <g>
        <path d="M-180 0 L0 10 L180 0 L150 -110 L0 -100 L-150 -110 Z" fill="#FFFDF4" filter="url(#muVP)" />
        <path d="M0 10 L0 -100" stroke="#C8BCA4" strokeWidth={4} />
        {Array.from({length: Math.floor(lineas)}, (_, i) => <path key={i} d={`M${i % 2 ? 20 : -150} ${-90 + Math.floor(i / 2) * 18} q12 -8 24 0 t24 0 t24 0 t24 0 t24 0`} stroke="#3A4A8A" strokeWidth={3.5} fill="none" />)}
        {tacha > 0 ? <path d={`M-150 -100 L${lerp(-150, 160, tacha)} ${lerp(-100, -6, tacha)}`} stroke="#D83A3A" strokeWidth={10} strokeLinecap="round" /> : null}
      </g>
    )}
  </g>
);

const Calculadora: React.FC<{t: number; x: number; y: number; s?: number}> = ({t, x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <Sombra x={0} y={6} rx={110} ry={18} />
    <path d="M-90 0 L90 0 L70 -150 L-70 -150 Z" fill="#3A3E4A" filter="url(#muVD)" />
    <rect x={-56} y={-140} width={112} height={30} rx={4} fill="#9FD8A0" />
    <text x={46} y={-118} textAnchor="end" fontFamily="monospace" fontWeight={800} fontSize={24} fill="#1A3A1A">{(Math.floor(t * 7) * 137) % 9999}</text>
    {Array.from({length: 12}, (_, i) => <rect key={i} x={-58 + (i % 4) * 30} y={-98 + Math.floor(i / 4) * 30} width={22} height={20} rx={4} fill={i === 11 ? AM : '#6A6E7A'} />)}
  </g>
);

// Tenedor cansado con carita
const Tenedor: React.FC<{t: number; x: number; y: number; s?: number; r?: number}> = ({t, x, y, s = 1, r = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <rect x={-14} y={-20} width={28} height={200} rx={12} fill="url(#muMetal)" />
    <path d="M-30 -20 L-30 -120 M-10 -20 L-10 -120 M10 -20 L10 -120 M30 -20 L30 -120" stroke="#C8D2DA" strokeWidth={10} strokeLinecap="round" />
    <rect x={-36} y={-34} width={72} height={30} rx={10} fill="#DCE4EA" />
    <Cara t={t + 1.3} x={0} y={60} s={0.16} boca="triste" my={0.6} />
  </g>
);

// e10 · «Mándaselo a quien cena solo ensalada.»
const EscEnvia: React.FC<E> = ({t, d, c}) => {
  const tMan = c('Mándaselo'), tCen = c('cena'), tEns = c('ensalada');
  const v = ease(prog(t, tMan, tMan + 0.9));
  const encoge = 1 - 0.3 * ease(prog(t, tEns, tEns + 0.3));
  const suspiro = prog(t, tEns + 0.05, tEns + 0.55);
  const av = {x: lerp(190, 1160, v), y: lerp(1380, 520, v) - Math.sin(v * Math.PI) * 200};
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={lerp(1.0, 1.14, ease(prog(t, 0, d)))} fx={lerp(540, 600, prog(t, 0, d))} fy={1120}>
        <FondoCocina t={t} dia={0} mesa={1330} calida={0.7} />
        <Persona t={t} x={380} y={1330} s={0.86} boca="triste" mx={0.8} my={0.8} luz={0.4} />
        {suspiro > 0 && suspiro < 1 ? <ellipse cx={lerp(520, 640, suspiro)} cy={lerp(930, 860, suspiro)} rx={30 + suspiro * 50} ry={20 + suspiro * 30} fill="#E8F4FF" opacity={0.6 * (1 - suspiro)} /> : null}
        <Plato x={660} y={1430} s={0.85}>
          <g transform={`scale(${encoge})`}><Hoja x={-60} y={0} s={0.8} r={-30} /><Hoja x={20} y={-4} s={0.9} r={10} /><Hoja x={80} y={6} s={0.7} r={40} /><Tomate x={-10} y={-10} s={0.6} /></g>
        </Plato>
        <Tenedor t={t} x={880} y={1460} s={0.7} r={-70} />
        <MovilMesa x={190} y={1440} s={0.9} luz={0.6 + golpe(t, tMan, 0.4)} />
        {v > 0 && v < 1 ? <g>{Array.from({length: 6}, (_, i) => { const q = Math.max(0, v - i * 0.04); return <circle key={i} cx={lerp(190, 1160, q)} cy={lerp(1380, 520, q) - Math.sin(q * Math.PI) * 200} r={12 - i * 1.6} fill={AM} opacity={0.7 - i * 0.1} />; })}<Avion x={av.x} y={av.y} s={1.1} r={-30} /></g> : null}
        <Corazon x={200} y={1250} s={back(prog(t, tMan + 0.1, tMan + 0.35)) * (1 - prog(t, tMan + 0.9, tMan + 1.2))} />
        <Rot x={700} y={1600} ax={660} ay={1420} k={prog(t, tCen - 0.05, tCen + 0.2)}>solo ensalada</Rot>
      </Cam>
      <Vin />
    </g>
  );
};

// Tarjeta de alimento que cae
const Carta: React.FC<{t: number; x: number; y: number; k: number; texto: string; children: React.ReactNode; r?: number}> = ({x, y, k, texto, children, r = 0}) => (
  k <= 0 ? null : <g transform={`translate(${x} ${y}) rotate(${r * (1 - clamp(k))}) scale(${back(k)})`}>
    <rect x={-200} y={-185} width={400} height={370} rx={36} fill="#FFF8EA" filter="url(#muVD)" />
    <rect x={-180} y={-165} width={360} height={260} rx={26} fill="#E6F4EC" />
    <g transform="translate(0 70)">{children}</g>
    <Txt x={0} y={160} s={46} c={TN}>{texto}</Txt>
  </g>
);

// e11 · «Hoy: huevo, yogur griego, lentejas o atún, y algo de peso.»
const EscRegla: React.FC<E> = ({t, d, c}) => {
  const tHoy = c('Hoy'), tHue = c('huevo'), tYog = c('yogur'), tLen = c('lentejas'), tAtu = c('atún'), tAlg = c('algo') - 0.08, tPes = c('peso');
  const k = (ti: number) => prog(t, ti - 0.12, ti + 0.18);
  if (t < tAlg) {
    return (
      <g>
        <LuzDefs /><MisDefs />
        <Cam z={lerp(1.0, 1.06, prog(t, 0, tAlg))} fx={540} fy={1060}>
          <FondoCocina t={t} dia={1} mesa={1500} />
          <g transform={`translate(540 590) scale(${back(prog(t, tHoy - 0.1, tHoy + 0.15))})`}>
            <rect x={-150} y={-60} width={300} height={120} rx={14} fill="#8A5A34" />
            <rect x={-136} y={-48} width={272} height={96} rx={8} fill="#1F4A3C" />
            <Txt x={0} y={26} s={70} c="#F4EEDD">HOY</Txt>
          </g>
          <Carta t={t} x={300} y={900} k={k(tHue)} texto="Huevo" r={-12}><Huevo t={t} x={0} y={40} s={0.5} mx={0.5} boca="risa" /></Carta>
          <Carta t={t} x={780} y={900} k={k(tYog)} texto="Yogur griego" r={12}><Yogur t={t} x={-10} y={40} s={0.55} mx={-0.5} boca="risa" /></Carta>
          <Carta t={t} x={300} y={1300} k={k(tLen)} texto="Lentejas" r={-10}><Lentejas t={t} x={0} y={40} s={0.55} mx={0.5} boca="risa" /></Carta>
          <Carta t={t} x={780} y={1300} k={k(tAtu)} texto="Atún" r={10}><Atun t={t} x={0} y={36} s={0.6} mx={-0.5} boca="risa" /></Carta>
          <Grito x={540} y={1100} s={64} k={prog(t, tAtu - 0.3, tAtu - 0.1) * (1 - prog(t, tAtu, tAtu + 0.15))} c={ME}>o</Grito>
        </Cam>
        <Vin />
      </g>
    );
  }
  const alza = ease(prog(t, tAlg, tPes + 0.1));
  const chis = golpe(t, tPes + 0.05, 0.5);
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={lerp(1.0, 1.08, prog(t, tAlg, d))} fx={540} fy={1060}>
        <FondoCocina t={t} dia={1} mesa={1420} />
        <g transform="translate(220 740)">
          <rect x={-170} y={-70} width={340} height={140} rx={14} fill="#8A5A34" />
          <rect x={-156} y={-56} width={312} height={112} rx={8} fill="#1F4A3C" />
          <Txt x={-30} y={18} s={48} c="#F4EEDD">proteína</Txt>
          <path d="M100 0 L120 22 L150 -20" stroke={ME} strokeWidth={10} fill="none" strokeLinecap="round" strokeLinejoin="round" />
        </g>
        <g transform="translate(870 760) rotate(8) scale(0.42)"><rect x={-200} y={-185} width={400} height={370} rx={36} fill="#FFF8EA" /><Huevo t={t} x={-60} y={100} s={0.5} /><Lentejas t={t} x={90} y={110} s={0.4} /></g>
        <Yogur t={t} x={190} y={1440} s={0.5} mx={1} boca="risa" />
        <Atun t={t} x={880} y={1450} s={0.5} mx={-1} boca="risa" />
        <Fibri t={t} id="r11" x={540} y={1500} s={1.02} brazo={lerp(0.25, 1, alza)} boca={t > tPes ? 'risa' : 'feliz'} mx={0.6} my={-0.7} sq={golpe(t, tPes, 0.25)}
          enMano={<g transform="rotate(-10)"><Mancuerna x={0} y={0} s={0.55} /></g>} />
        {chis > 0 ? <g transform={`translate(${540 + 196} ${1500 - 470 * 1.02})`}>{Array.from({length: 8}, (_, i) => { const a = (i / 8) * Math.PI * 2, r0 = 90 + (1 - chis) * 80; return <line key={i} x1={Math.cos(a) * r0} y1={Math.sin(a) * r0} x2={Math.cos(a) * (r0 + 50)} y2={Math.sin(a) * (r0 + 50)} stroke="#FFE38A" strokeWidth={12} strokeLinecap="round" opacity={chis} />; })}</g> : null}
      </Cam>
      <Vin />
    </g>
  );
};

// e12 · «Pasas hambre, cuentas todo y la báscula ni se mueve.»
const EscProblema: React.FC<E> = ({t, d, c}) => {
  const tHam = c('hambre'), tCue = c('cuentas'), tTod = c('todo'), tBas = c('báscula') - 0.1, tMue = c('mueve');
  if (t < tBas) {
    const lin = prog(t, tCue - 0.1, tTod + 0.2) * 10;
    return (
      <g>
        <LuzDefs /><MisDefs />
        <Cam z={lerp(1.0, 1.1, prog(t, 0, tBas))} fx={540} fy={1060}>
          <FondoCocina t={t} dia={0} mesa={1250} />
          <Reloj t={t} x={880} y={570} s={0.6} h={23} m={t * 4} />
          <ellipse cx={560} cy={820} rx={300} ry={260} fill="url(#muHaloF)" opacity={0.7} />
          <Persona t={t} x={540} y={1250} s={1.0} mano="mejilla" boca="triste" mx={-0.6} my={0.7} />
          {golpe(t, tHam, 0.9) > 0 ? [0, 1, 2].map((i) => { const q = clamp((t - tHam) / 0.9 + i * 0.25) % 1; return <path key={i} d={`M${320 - q * 80} ${1060 - q * 40} q-40 60 0 120 M${760 + q * 80} ${1060 - q * 40} q40 60 0 120`} stroke="#FFB0C0" strokeWidth={10} fill="none" strokeLinecap="round" opacity={golpe(t, tHam, 0.9)} />; }) : null}
          <Grito x={820} y={1010} s={58} k={prog(t, tHam, tHam + 0.2) * (1 - prog(t, tHam + 0.7, tHam + 0.9))} c="#FFB0C0" r={8}>grrr</Grito>
          <Libreta x={250} y={1400} s={1.0} r={-6} lineas={lin} tacha={prog(t, tTod, tTod + 0.25)} />
          <Calculadora t={t} x={840} y={1400} s={1.0} />
          <Plato x={560} y={1470} s={0.5}><Hoja x={0} y={0} s={0.6} r={-20} /></Plato>
          <MovilMesa x={700} y={1330} s={0.7} luz={1} />
        </Cam>
        <Vin />
      </g>
    );
  }
  const quieto = t >= tMue;
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={lerp(1.04, 1.1, prog(t, tBas, d))} fx={540} fy={1120}>
        <FondoCocina t={t} dia={0} mesa={1180} />
        <rect x={-600} y={1180} width={2300} height={900} fill="#0A1830" opacity={0.25} />
        <Libreta x={200} y={1560} s={0.8} r={-20} lineas={10} tacha={1} />
        <Bascula t={t} x={540} y={1480} s={1.75} num={quieto ? '72.4' : Math.floor(t * 14) % 2 ? '72.5' : '72.4'} boca={quieto ? 'triste' : 'o'} tiembla={quieto ? golpe(t, tMue, 0.3) : 1} mx={0.6} />
        <Fibri t={t} id="p12" x={880} y={1520} s={0.5} boca="triste" mx={-0.8} my={0.5} />
        <Grito x={540} y={1010} s={84} k={prog(t, tMue - 0.05, tMue + 0.15)} c="#F4EEDD">igual</Grito>
      </Cam>
      <Vin />
    </g>
  );
};

// e13 · «Con Caluru la proteína viene contada y dejas de adivinar.»
const EscCaluru: React.FC<E> = ({t, d, c}) => {
  const tCal = c('Caluru'), tCon = c('contada'), tDej = c('dejas'), tAdi = c('adivinar');
  const des = easeIn(prog(t, tAdi - 0.1, tAdi + 0.35));
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={lerp(1.0, 1.06, ease(prog(t, 0, d)))} fx={560} fy={1030}>
        <FondoCocina t={t} dia={0} mesa={1330} calida={1} />
        <Reloj t={t} x={960} y={580} s={0.5} h={20} m={t * 4} />
        <Persona t={t} x={175} y={1530} s={0.62} boca="feliz" mx={1} my={-0.2} luz={0.8} />
        {[[90, 1040], [190, 980], [290, 1050], [130, 1130], [270, 1150]].map(([x, y], i) => <g key={i} transform={`translate(${x} ${y + Math.sin(t * 3 + i) * 8}) scale(${(1 - des) * (1 + golpe(t, tDej, 0.3) * 0.2)})`}><Txt x={0} y={20} s={64} c={ME}>?</Txt></g>)}
        <Movil id="mu13" x={610} y={1000} s={0.72} sub="Hoy" brillo={golpe(t, tCon, 0.6)} latido={golpe(t, tCal, 0.4)}>
          <PantallaMacros t={t} tItems={-1} tBarras={tCon - 0.2} comidas={[
            {momento: 'Desayuno', nombre: 'Huevo', icono: <g transform="translate(0 52)"><Huevo t={t} x={0} y={0} s={0.4} /></g>, prot: '6 g prot.'},
            {momento: 'Comida', nombre: 'Lentejas', icono: <g transform="translate(0 40)"><Lentejas t={t} x={0} y={0} s={0.34} /></g>, prot: '18 g prot.'},
            {momento: 'Merienda', nombre: 'Yogur griego', icono: <g transform="translate(0 44)"><Yogur t={t} x={-10} y={0} s={0.38} /></g>, prot: '17 g prot.'},
          ]} barras={[{etiqueta: 'Proteína', valor: '41 g', k: 1, color: ME}]} sello="contada" tSello={tCon} />
        </Movil>
        <Fibri t={t} id="c13" x={420} y={1545} s={0.42} boca="risa" mx={1} my={-0.8} brazo={ease(prog(t, tCon, tCon + 0.2))} />
        <Libreta x={880} y={1520} s={0.55} r={8} lineas={10} cerrada={t >= tDej} />
        {golpe(t, tDej, 0.3) > 0 ? <circle cx={880} cy={1490} r={60 + (1 - golpe(t, tDej, 0.3)) * 60} fill="none" stroke={AM} strokeWidth={8} opacity={golpe(t, tDej, 0.3)} /> : null}
      </Cam>
      <Vin />
    </g>
  );
};

// e14 · «Si tienes iPhone, comenta APP y te envío Caluru.»
const EscCta: React.FC<E> = ({t, d, c}) => {
  const tCom = c('comenta'), tApp = c('APP'), tEnv = c('envío');
  const entra = back(prog(t, 0.05, 0.35)) * (1 + golpe(t, tCom, 0.3) * 0.06);
  const z = t < d - 0.55 ? lerp(1.0, 1.05, ease(prog(t, 0, d - 0.55))) : lerp(1.05, 1.0, ease(prog(t, d - 0.55, d)));
  const v = ease(prog(t, tEnv - 0.1, tEnv + 0.7));
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={z} fx={540} fy={1000}>
        <Fondo t={t} tono="crema" mesa={1390} />
        <ellipse cx={540} cy={900} rx={520} ry={420} fill="url(#muHaloM)" opacity={0.35} />
        <ComentarioAPP t={t} tCom={tCom} tApp={tApp} tEnv={tEnv} x={540} y={760} escribe={false} tarjetaPos={{x: 560, y: 1140}}
          avatar={<Fibri t={t} id="av" x={0} y={58} s={0.27} boca="feliz" />} />
        <g transform={`translate(540 760) scale(${entra * (1 + golpe(t, tApp, 0.3) * 0.12)})`}><Txt x={-212} y={80} s={140} c="#1E6A4A" a="start" ls={8}>APP</Txt></g>
        <Corazon x={920} y={560} s={back(prog(t, tApp, tApp + 0.25)) * 1.1} />
        {v > 0 && v < 1 ? <Avion x={lerp(870, 1200, v)} y={lerp(780, 520, v) - Math.sin(v * Math.PI) * 120} s={1.1} r={-25} /> : null}
        <Huevo t={t} x={150} y={1540} s={0.72} mx={0.6} my={-0.8} boca="risa" />
        <Lentejas t={t} x={385} y={1550} s={0.6} mx={0.4} my={-0.8} boca="risa" />
        <Yogur t={t} x={630} y={1545} s={0.6} mx={-0.2} my={-0.8} boca="risa" />
        <Fibri t={t} id="cta" x={845} y={1545} s={0.72} brazo={0.75 + 0.25 * Math.sin(t * 9)} boca="risa" mx={-0.6} my={-0.8} />
      </Cam>
      <Vin />
    </g>
  );
};

export const tramos: Tramo[] = [
  {de: 0, a: 0, C: EscGancho},
  {de: 1, a: 1, C: EscPizarra},
  {de: 2, a: 3, C: EscDespensa},
  {de: 4, a: 4, C: EscDesmonta},
  {de: 5, a: 5, C: EscBascula},
  {de: 6, a: 7, C: EscTermostato},
  {de: 8, a: 8, C: EscHambre},
  {de: 9, a: 9, C: EscAlimenta},
  {de: 10, a: 10, C: EscEnvia},
  {de: 11, a: 11, C: EscRegla},
  {de: 12, a: 12, C: EscProblema},
  {de: 13, a: 13, C: EscCaluru},
  {de: 14, a: 14, C: EscCta},
];
