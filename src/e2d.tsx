// Estilos 2D: cada uno dibujado con su propia técnica (vector, anime, cómic, goma 1930, acuarela, tiza).
import React from 'react';
import {TAU, azar, radioHuevo} from './Huevo3D';
type P = [number, number];
const huevo = (cx: number, cy: number, L: number, rot = 0, k = 1): P[] => { const o: P[] = []; for (let i = 0; i < 90; i++) { const a = (i / 90) * TAU, y = Math.sin(a), s = Math.cos(a) >= 0 ? 1 : -1, x = s * radioHuevo(y) * (L / 0.82) * k, Y = -y * L * k; o.push([cx + x * Math.cos(rot) - Y * Math.sin(rot), cy + x * Math.sin(rot) + Y * Math.cos(rot)]); } return o; };
const d = (p: P[], c = true) => 'M' + p.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join('L') + (c ? 'Z' : '');
const N = (n: number) => Array.from({length: n}, (_, i) => i);
const S: React.FC<{children: React.ReactNode; bg: string}> = ({children, bg}) => <svg viewBox="0 0 1080 1920" width="100%" height="100%" style={{position: 'absolute', inset: 0, background: bg}}>{children}</svg>;
const llama = (x: number, y: number, h: number, w: number) => `M${x} ${y - h}C${x + w * 0.3} ${y - h * 0.6} ${x + w * 1.4} ${y - h * 0.35} ${x + w} ${y}C${x + w * 0.6} ${y + w * 0.8} ${x - w * 0.6} ${y + w * 0.8} ${x - w} ${y}C${x - w * 1.3} ${y - h * 0.4} ${x - w * 0.2} ${y - h * 0.5} ${x} ${y - h}Z`;

// 10 · Vector plano de divulgación
export const Vector: React.FC = () => <S bg="#1b1464">
  <defs>
    <linearGradient id="v1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#120c4a" /><stop offset=".6" stopColor="#5b1e8c" /><stop offset="1" stopColor="#d6336c" /></linearGradient>
    <linearGradient id="v2" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#12c2c9" /><stop offset=".5" stopColor="#0f9bb5" /><stop offset=".5" stopColor="#0b7fa0" /><stop offset="1" stopColor="#075f86" /></linearGradient>
    <linearGradient id="v3" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffe08a" /><stop offset="1" stopColor="#ff5d3a" /></linearGradient>
    <radialGradient id="v4"><stop offset="0" stopColor="#ff9d5c" stopOpacity=".55" /><stop offset="1" stopColor="#ff9d5c" stopOpacity="0" /></radialGradient>
    <clipPath id="vh"><path d={d(huevo(540, 860, 300, 0.1))} /></clipPath>
    <clipPath id="vo"><path d="M190 1010H890V1370Q890 1480 780 1480H300Q190 1480 190 1370Z" /></clipPath>
  </defs>
  <rect width="1080" height="1920" fill="url(#v1)" />
  {N(70).map((i) => <circle key={i} cx={azar(i) * 1080} cy={azar(i + 3) * 1100} r={1.5 + azar(i + 6) * 4} fill="#fff" opacity={0.2 + azar(i + 9) * 0.6} />)}
  {[560, 440, 330].map((r, i) => <circle key={r} cx="540" cy="860" r={r} fill="#ff8fc7" opacity={0.07 + i * 0.05} />)}
  <circle cx="540" cy="1500" r="640" fill="url(#v4)" />
  {[[230, 560, 1], [850, 470, -1], [560, 330, 1]].map(([x, y, s], i) => <path key={i} d={`M${x} ${y + 260}q${70 * s} -65 0 -130t0 -130t0 -130`} stroke="#ffd6ef" strokeWidth="26" strokeLinecap="round" fill="none" opacity=".6" />)}
  <path d="M190 1010H890V1130H190Z" fill="#054a6e" />
  <path d={d(huevo(540, 860, 300, 0.1))} fill="#ffd9a0" />
  <g clipPath="url(#vh)"><path d={d(huevo(480, 820, 300, 0.1))} fill="#fff0cf" /><ellipse cx="420" cy="690" rx="40" ry="78" fill="#fff" transform="rotate(24 420 690)" /><path d="M770 500Q620 1000 330 1150H900V500Z" fill="#ff9e6b" opacity=".45" /></g>
  <g><ellipse cx="465" cy="800" rx="34" ry="44" fill="#2a0f4a" /><ellipse cx="620" cy="815" rx="34" ry="44" fill="#2a0f4a" /><circle cx="453" cy="783" r="13" fill="#fff" /><circle cx="608" cy="798" r="13" fill="#fff" /><path d="M500 872Q540 930 582 880Z" fill="#c22b56" stroke="#2a0f4a" strokeWidth="9" strokeLinejoin="round" /><ellipse cx="400" cy="872" rx="36" ry="22" fill="#ff7a6b" opacity=".75" /><ellipse cx="678" cy="894" rx="36" ry="22" fill="#ff7a6b" opacity=".75" /></g>
  <path d="M190 1010Q265 965 340 1010T490 1010T640 1010T790 1010T890 1010V1480H190Z" fill="#4be1ec" opacity=".78" clipPath="url(#vo2)" />
  <path d="M170 1060H910V1380Q910 1500 780 1500H300Q170 1500 170 1380Z" fill="url(#v2)" />
  <path d="M225 1110V1370Q225 1440 300 1445" stroke="#9ff6ef" strokeWidth="22" strokeLinecap="round" fill="none" />
  <rect x="140" y="1030" width="800" height="56" rx="28" fill="#ffe08a" /><rect x="540" y="1030" width="400" height="56" rx="28" fill="#ffb84d" /><rect x="520" y="1030" width="50" height="56" fill="#ffb84d" />
  {[-1, 1].map((s) => <path key={s} d={`M${540 + s * 372} 1150h${s * 70}q${s * 30} 0 ${s * 30} 30v50q0 30 ${-s * 30} 30h${-s * 70}`} stroke={s < 0 ? '#ffe08a' : '#ffb84d'} strokeWidth="34" fill="none" />)}
  {N(26).filter((i) => azar(i + 2) < 0.6 || Math.abs(azar(i) - 0.5) > 0.42).map((i) => <circle key={i} cx={230 + azar(i) * 620} cy={985 - azar(i + 2) * (i % 4 ? 50 : 270)} r={9 + azar(i + 5) * 24} fill={i % 2 ? '#d9fbff' : '#4be1ec'} opacity=".92" />)}
  {N(9).map((i) => <g key={i}><path d={llama(220 + i * 80, 1640, 110 + azar(i) * 60, 40)} fill="url(#v3)" /><path d={llama(220 + i * 80, 1640, 55 + azar(i) * 25, 19)} fill="#fff3c4" /></g>)}
  <rect x="120" y="1665" width="840" height="46" rx="23" fill="#2a0f4a" /><path d="M0 1711H1080V1920H0Z" fill="#3a0f5c" /><path d="M0 1711H1080V1745H0Z" fill="#59207f" />
</S>;

// 11 · Anime
export const Anime: React.FC = () => {
  const cx = 540, cy = 900, H = huevo(cx, cy, 390, -0.16);
  return <S bg="#0f3f9e">
    <defs><clipPath id="ah"><path d={d(H)} /></clipPath><radialGradient id="a1"><stop offset="0" stopColor="#fff" /><stop offset=".45" stopColor="#bfe8ff" /><stop offset="1" stopColor="#1f63d6" /></radialGradient>
      <linearGradient id="ai" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3b1206" /><stop offset=".5" stopColor="#b4441a" /><stop offset="1" stopColor="#ffc35c" /></linearGradient><filter id="ab"><feGaussianBlur stdDeviation="22" /></filter></defs>
    <rect width="1080" height="1920" fill="url(#a1)" />
    {N(120).map((i) => { const a = azar(i) * TAU, r = 560 + azar(i + 2) * 260, w = 0.004 + azar(i + 4) * 0.014; return <path key={i} d={`M${cx + Math.cos(a) * r} ${cy + Math.sin(a) * r}L${cx + Math.cos(a - w) * 1700} ${cy + Math.sin(a - w) * 1700}L${cx + Math.cos(a + w) * 1700} ${cy + Math.sin(a + w) * 1700}Z`} fill={i % 3 ? '#0f3f9e' : '#fff'} opacity=".85" />; })}
    {/* corona de agua detrás */}
    {[[1, '#2f8fe8', 0], [0.86, '#8fd6ff', 30]].map(([k, c, o], j) => <path key={j} d={'M60 1500' + N(11).map((i) => { const x = 60 + i * 96, h = (360 + azar(i + 5) * 330) * (k as number); return `Q${x + 10} ${1420 - h * 0.4} ${x + 26 + (i - 5) * 13} ${1330 - h}Q${x + 60} ${1330 - h * 0.3} ${x + 96} 1450`; }).join('') + 'V1920H60Z'} fill={c as string} stroke="#0a2a66" strokeWidth={j ? 0 : 9} strokeLinejoin="round" transform={`translate(0 ${o})`} />)}
    <path d={d(H)} fill="#ffe7c7" />
    <g clipPath="url(#ah)"><path d={d(huevo(cx + 120, cy + 90, 390, -0.16))} fill="none" /><path d={`M${cx + 330} 480Q${cx + 260} 1000 ${cx - 210} 1210L${cx - 100} 1400H1000V480Z`} fill="#f0b48c" /><path d={`M${cx + 330} 640Q${cx + 290} 1060 ${cx - 60} 1260L900 1300Z`} fill="#c97f74" /><path d="M330 640Q370 560 450 545L440 600Q390 620 365 690Z" fill="#fff" /></g>
    <path d={d(H)} fill="none" stroke="#2a1330" strokeWidth="13" />
    {/* ojos grandes con brillo */}
    {[[405, 860, 1], [650, 835, 1.02]].map(([x, y, k], i) => <g key={i} transform={`translate(${x} ${y}) rotate(-8) scale(${k})`}>
      <ellipse rx="74" ry="104" fill="#fff" /><ellipse cx="6" cy="8" rx="60" ry="90" fill="url(#ai)" stroke="#2a1330" strokeWidth="7" /><ellipse cx="8" cy="6" rx="27" ry="42" fill="#1c0a14" /><ellipse cx="-20" cy="-36" rx="25" ry="32" fill="#fff" /><circle cx="32" cy="48" r="13" fill="#fff" /><path d="M-18 74Q8 90 38 70" stroke="#ffe9a8" strokeWidth="9" fill="none" strokeLinecap="round" />
      <path d="M-92 -52Q-50 -128 24 -118Q74 -108 88 -54Q50 -94 10 -96Q-48 -96 -92 -52Z" fill="#2a1330" /><path d={i ? 'M80 -66l34 -22l-22 38z' : 'M-84 -58l-34 -16l24 36z'} fill="#2a1330" /><path d="M-60 -168Q0 -206 66 -176" stroke="#2a1330" strokeWidth="13" fill="none" strokeLinecap="round" /></g>)}
    <path d="M490 1000Q545 975 600 990Q606 1088 556 1092Q500 1092 490 1000Z" fill="#9c1f38" stroke="#2a1330" strokeWidth="9" strokeLinejoin="round" /><path d="M512 1062Q552 1034 588 1056Q576 1090 550 1088Q524 1086 512 1062Z" fill="#ff8294" />
    {[[318, 985], [742, 950]].map(([x, y], i) => <g key={i}><ellipse cx={x} cy={y} rx="58" ry="26" fill="#ff7f7f" opacity=".55" />{[-22, 0, 22].map((k) => <path key={k} d={`M${x + k + 7} ${y - 15}l-14 30`} stroke="#d9485a" strokeWidth="5" strokeLinecap="round" />)}</g>)}
    <path d="M745 640q46 70 6 104q-46 26 -56 -22q-2 -30 50 -82z" fill="#bfeaff" stroke="#0a2a66" strokeWidth="8" />
    {/* agua delante */}
    <path d={'M0 1420' + N(9).map((i) => `Q${i * 120 + 34} ${1240 + azar(i + 21) * 70} ${i * 120 + 66} ${1300 + azar(i + 3) * 40}T${(i + 1) * 120} 1390`).join('') + 'V1920H0Z'} fill="#3aa0f2" stroke="#0a2a66" strokeWidth="10" strokeLinejoin="round" />
    <path d="M0 1500Q160 1420 330 1490T640 1480T1080 1470V1920H0Z" fill="#1f78dd" /><path d="M0 1640Q240 1570 460 1640T1080 1620V1920H0Z" fill="#1558b8" />
    {N(7).map((i) => <path key={i} d={`M${40 + i * 160} ${1440 + azar(i) * 130}q60 -34 ${100 + azar(i + 1) * 50} 0`} stroke="#fff" strokeWidth="13" strokeLinecap="round" fill="none" />)}
    {N(70).map((i) => { const a = -Math.PI * azar(i + 7), r = 520 + azar(i + 1) * 430, s = 12 + azar(i + 4) * 32, x = cx + Math.cos(a) * r * 0.86, y = 1230 + Math.sin(a) * r; if (((x - cx) / 350) ** 2 + ((y - cy) / 450) ** 2 < 1) return null; return <g key={i} transform={`translate(${x} ${y}) rotate(${(a * 180) / Math.PI + 90})`}><path d={`M0 ${-s * 1.6}Q${s} ${-s * 0.2} ${s * 0.8} ${s * 0.4}A${s * 0.8} ${s * 0.8} 0 0 1 ${-s * 0.8} ${s * 0.4}Q${-s} ${-s * 0.2} 0 ${-s * 1.6}Z`} fill="#8fd6ff" stroke="#0a2a66" strokeWidth="6" /><circle cx={-s * 0.25} cy={s * 0.2} r={s * 0.22} fill="#fff" /></g>; })}
  </S>;
};

// 12 · Cómic pop
export const Comic: React.FC = () => {
  const H = huevo(540, 900, 300, 0.2), tr = '#17120f';
  const estrella = (cx: number, cy: number, R: number, r: number, n: number) => d(N(n * 2).map((i) => { const a = (i / (n * 2)) * TAU - 1.5, q = (i % 2 ? r : R) * (0.86 + azar(i + n) * 0.28); return [cx + Math.cos(a) * q * 1.25, cy + Math.sin(a) * q] as P; }));
  return <S bg="#ffd400">
    <defs>
      <pattern id="c1" width="26" height="26" patternUnits="userSpaceOnUse" patternTransform="rotate(30)"><circle cx="13" cy="13" r="8" fill="#ff8a00" /></pattern>
      <pattern id="c2" width="18" height="18" patternUnits="userSpaceOnUse" patternTransform="rotate(30)"><circle cx="9" cy="9" r="5.4" fill="#e8674a" /></pattern>
      <pattern id="c3" width="20" height="20" patternUnits="userSpaceOnUse" patternTransform="rotate(30)"><circle cx="10" cy="10" r="6.2" fill="#0b4fa8" /></pattern>
      <clipPath id="ch"><path d={d(H)} /></clipPath>
      <filter id="ct" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence baseFrequency=".012" numOctaves="2" seed="4" /><feDisplacementMap in="SourceGraphic" scale="12" /></filter>
    </defs>
    {N(18).map((i) => { const a = (i / 18) * TAU; return <path key={i} d={`M540 900L${540 + Math.cos(a) * 1900} ${900 + Math.sin(a) * 1900}L${540 + Math.cos(a + 0.17) * 1900} ${900 + Math.sin(a + 0.17) * 1900}Z`} fill="#ff3b30" />; })}
    <path d={estrella(540, 880, 700, 500, 17)} fill="#fff" stroke={tr} strokeWidth="16" strokeLinejoin="round" /><path d={estrella(540, 880, 620, 450, 17)} fill="#ffd400" /><path d={estrella(540, 880, 620, 450, 17)} fill="url(#c1)" />
    <g filter="url(#ct)">
      <path d="M180 1080Q250 700 170 560Q330 690 372 860Q400 640 350 470Q520 640 540 700Q600 520 720 440Q690 640 730 830Q800 660 930 580Q850 760 900 1080Z" fill="#fff" stroke={tr} strokeWidth="15" strokeLinejoin="round" /><path d="M215 1080Q290 820 235 690Q350 800 392 990Q440 760 410 620Q540 760 552 860Q620 680 676 600Q660 760 712 960Q790 790 860 720Q820 880 866 1080Z" fill="#2aa7ff" />
      <path d={d(H)} fill="#ffdcb0" /><g clipPath="url(#ch)"><path d="M800 560Q760 1000 400 1200H900V560Z" fill="url(#c2)" /><path d="M400 700Q420 640 480 622L486 660Q440 680 428 730Z" fill="#fff" /></g>
      <path d={d(H)} fill="none" stroke={tr} strokeWidth="19" /><path d="M748 760Q790 940 660 1120" stroke={tr} strokeWidth="13" fill="none" strokeLinecap="round" />
      <ellipse cx="472" cy="815" rx="62" ry="78" fill="#fff" stroke={tr} strokeWidth="14" /><ellipse cx="634" cy="848" rx="62" ry="78" fill="#fff" stroke={tr} strokeWidth="14" /><circle cx="484" cy="838" r="21" fill={tr} /><circle cx="640" cy="872" r="21" fill={tr} />
      <path d="M392 690Q450 650 510 700M610 712Q680 700 722 760" stroke={tr} strokeWidth="21" strokeLinecap="round" fill="none" /><path d="M446 948Q530 905 624 984Q600 1075 516 1052Q452 1030 446 948Z" fill={tr} /><path d="M484 1018Q540 1000 584 1040Q556 1062 516 1052Q494 1040 484 1018Z" fill="#ff3b30" /><path d="M462 944Q530 922 606 978L596 994Q530 946 466 966Z" fill="#fff" />
      <path d="M150 1080H930L880 1480Q872 1540 800 1540H280Q208 1540 200 1480Z" fill="#2aa7ff" /><path d="M640 1080H930L880 1480Q872 1540 800 1540H560Q660 1300 640 1080Z" fill="url(#c3)" /><path d="M150 1080H930L880 1480Q872 1540 800 1540H280Q208 1540 200 1480Z" fill="none" stroke={tr} strokeWidth="21" strokeLinejoin="round" />
      <path d="M232 1160L262 1430" stroke="#fff" strokeWidth="30" strokeLinecap="round" /><path d="M108 1040H972V1112H108Z" fill="#e9f6ff" stroke={tr} strokeWidth="19" strokeLinejoin="round" />
      {[-1, 1].map((s) => <path key={s} d={`M${540 + s * 372} 1190q${s * 130} -20 ${s * 116} 62q${-s * 14} 70 ${-s * 140} 44`} stroke={tr} strokeWidth="46" fill="none" strokeLinecap="round" />)}
      {N(40).filter((i) => Math.abs(azar(i) - 0.5) > 0.37 && azar(i + 3) > 0.12).map((i) => <ellipse key={i} cx={110 + azar(i) * 860} cy={420 + azar(i + 3) * 430} rx={12 + azar(i + 5) * 20} ry={18 + azar(i + 5) * 28} fill="#2aa7ff" stroke={tr} strokeWidth="10" transform={`rotate(${(azar(i) - 0.5) * 80} ${110 + azar(i) * 860} ${420 + azar(i + 3) * 430})`} />)}
    </g>
    <g transform="translate(540 330) rotate(-7)" fontFamily="Impact, 'Arial Black', sans-serif" fontSize="290" textAnchor="middle" fontStyle="italic"><text x="16" y="20" fill={tr} stroke={tr} strokeWidth="46" strokeLinejoin="round">¡PLOP!</text><text fill="#fff" stroke={tr} strokeWidth="30" strokeLinejoin="round" paintOrder="stroke">¡PLOP!</text><text fill="#ff3b30">¡PLOP!</text></g>
    <path d="M60 1690H1020V1850H60Z" fill="#fff" stroke={tr} strokeWidth="13" /><text x="540" y="1794" textAnchor="middle" fontFamily="'Comic Sans MS','Chalkboard SE',cursive" fontWeight="700" fontSize="62" fill={tr}>¡ESTÁ HIRVIENDO!</text>
  </S>;
};

// 13 · Dibujo animado de los años 30
export const Goma: React.FC = () => {
  const n = '#15120f', b = '#f1ead8', H = huevo(540, 800, 280, 0.09);
  const guante = (x: number, y: number, r: number, s: number) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s} 1)`} stroke={n} strokeWidth="10" fill={b} strokeLinejoin="round"><path d="M-34 40Q-58 -10 -52 -58Q-46 -92 -22 -66L-14 -26L-10 -92Q2 -122 20 -92L20 -28L40 -78Q64 -98 66 -66L52 -8Q88 -22 84 6Q70 40 38 48Z" /><rect x="-42" y="34" width="88" height="30" rx="15" /><path d="M-6 20v-20M18 20v-22" /></g>;
  return <S bg="#b9b09c">
    <defs><radialGradient id="g1" cy=".42"><stop offset="0" stopColor="#ece4d0" /><stop offset=".62" stopColor="#b0a792" /><stop offset="1" stopColor="#38332b" /></radialGradient><filter id="gn"><feTurbulence type="fractalNoise" baseFrequency=".85" numOctaves="2" seed="7" /><feColorMatrix values="0 0 0 0 .1  0 0 0 0 .08  0 0 0 0 .06  0 0 0 1.5 -.62" /></filter><filter id="gb"><feGaussianBlur stdDeviation="1.5" /></filter><clipPath id="gh"><path d={d(H)} /></clipPath></defs>
    <rect width="1080" height="1920" fill="url(#g1)" />
    <g filter="url(#gb)">
      {/* cocina de fondo a la aguada */}
      <g opacity=".45" stroke={n} strokeWidth="7" fill="#8b826e"><path d="M80 300H400V640H80Z" fill="#d8cfba" /><path d="M240 300V640M80 470H400" /><path d="M700 380H1040" strokeWidth="18" />{[740, 830, 930].map((x, i) => <g key={x}><path d={`M${x} 380v60`} /><ellipse cx={x} cy={490 + i * 12} rx={44 + i * 6} ry={52 + i * 6} /></g>)}</g>
      <path d="M0 1560H1080V1920H0Z" fill="#6f6756" /><path d="M0 1560H1080" stroke={n} strokeWidth="9" />{N(7).map((i) => <path key={i} d={`M${i * 180} 1560L${i * 260 - 240} 1920`} stroke={n} strokeWidth="4" opacity=".5" />)}
      {[[260, 560], [830, 640]].map(([x, y], i) => <path key={i} d={`M${x} ${y}q-60 -50 0 -100t0 -100t10 -90`} stroke={b} strokeWidth="22" fill="none" strokeLinecap="round" opacity=".85" />)}
      {/* brazos de goma */}
      <path d="M318 860Q150 850 158 690Q164 590 210 560" stroke={n} strokeWidth="25" fill="none" strokeLinecap="round" /><path d="M752 870Q900 900 912 1000Q916 1040 880 1060" stroke={n} strokeWidth="25" fill="none" strokeLinecap="round" />
      <path d={d(H)} fill={b} /><g clipPath="url(#gh)"><path d="M760 520Q770 940 420 1090H860Z" fill="#a79d88" opacity=".6" /></g><path d={d(H)} fill="none" stroke={n} strokeWidth="14" />
      {/* ojos de tarta */}
      {[[472, 700, 60, 92], [592, 706, 60, 92]].map(([x, y, rx, ry], i) => <g key={i}><ellipse cx={x} cy={y} rx={rx} ry={ry} fill="#fffaf0" stroke={n} strokeWidth="11" /><path d={`M${x} ${y + 14}L${x + 44} ${y - 20}A34 52 0 1 0 ${x + 40} ${y + 50}Z`} fill={n} transform={`translate(4 6)`} /></g>)}
      <path d="M404 590Q450 548 498 582M572 584Q624 556 660 604" stroke={n} strokeWidth="13" fill="none" strokeLinecap="round" />
      <ellipse cx="534" cy="804" rx="33" ry="23" fill={n} /><ellipse cx="524" cy="796" rx="9" ry="6" fill={b} />
      <path d="M396 838Q536 912 676 846Q664 984 540 990Q418 984 396 838Z" fill={n} /><path d="M428 862Q540 910 648 866L638 892Q540 928 440 890Z" fill={b} /><path d="M462 954Q540 900 616 950Q580 988 538 988Q492 986 462 954Z" fill="#8a8170" /><path d="M376 852Q392 820 418 826M654 828Q684 822 696 856" stroke={n} strokeWidth="11" fill="none" strokeLinecap="round" />
      {guante(214, 500, -8, 1)}
      {/* sombrero */}
      <g transform="rotate(12 580 520)"><path d="M470 534Q452 400 480 330H660Q688 400 670 534Z" fill={n} /><path d="M466 470H674L672 512H468Z" fill={b} /><ellipse cx="570" cy="536" rx="172" ry="26" fill={n} /><path d="M506 350Q496 400 502 452" stroke="#8a8170" strokeWidth="13" fill="none" strokeLinecap="round" /></g>
      {/* olla */}
      <path d="M170 1080Q150 1520 330 1560H750Q930 1520 910 1080Z" fill={n} /><path d="M226 1170Q222 1400 330 1490" stroke={b} strokeWidth="26" fill="none" strokeLinecap="round" /><path d="M262 1160Q258 1240 268 1290" stroke="#8a8170" strokeWidth="13" fill="none" strokeLinecap="round" />
      {[-1, 1].map((s) => <path key={s} d={`M${540 + s * 365} 1190q${s * 110} -10 ${s * 100} 60q${-s * 8} 60 ${-s * 108} 52`} stroke={n} strokeWidth="36" fill="none" />)}
      <path d={'M176 1090' + N(7).map((i) => `q26 -76 52 -${10 + (i % 2) * 12}q26 -60 52 ${10 + (i % 2) * 12}`).join('') + 'V1110H176Z'} fill={b} stroke={n} strokeWidth="11" strokeLinejoin="round" /><rect x="130" y="1070" width="820" height="62" rx="31" fill="#cfc6b0" stroke={n} strokeWidth="13" />
      {guante(860, 1050, 158, 1)}
      {N(13).map((i) => { const x = 200 + azar(i) * 680, y = 1030 - azar(i + 3) * (i % 3 ? 60 : 260), r = 15 + azar(i + 5) * 26; if (Math.abs(x - 540) < 250 && y < 1000) return null; return <g key={i}><circle cx={x} cy={y} r={r} fill={b} stroke={n} strokeWidth="8" /><path d={`M${x - r * 0.45} ${y - r * 0.1}a${r * 0.5} ${r * 0.5} 0 0 1 ${r * 0.4} ${-r * 0.4}`} stroke={n} strokeWidth="5" fill="none" /></g>; })}
      {/* zapatos bailando y fuego con cara */}
      {N(6).map((i) => <g key={i} transform={`translate(${250 + i * 116} 1690) scale(${0.9 + (i % 2) * 0.25})`}><path d={llama(0, 0, 130, 42)} fill={b} stroke={n} strokeWidth="10" /><ellipse cx="-12" cy="-12" rx="7" ry="13" fill={n} /><ellipse cx="13" cy="-12" rx="7" ry="13" fill={n} /><path d="M-15 12Q0 28 16 12" stroke={n} strokeWidth="6" fill="none" strokeLinecap="round" /></g>)}
    </g>
    {N(11).map((i) => <path key={i} d={`M${azar(i) * 1080} ${azar(i + 1) * 1900}q${(azar(i + 2) - 0.5) * 60} ${40 + azar(i + 3) * 60} ${(azar(i + 4) - 0.5) * 30} ${90 + azar(i) * 90}`} stroke={i % 2 ? '#fff' : n} strokeWidth="2.5" fill="none" opacity=".5" />)}<path d="M822 0V1920M824 0V1920" stroke="#fff" strokeWidth="2" opacity=".28" />
    <rect width="1080" height="1920" filter="url(#gn)" opacity=".5" />
  </S>;
};

// 14 · Acuarela: cada mancha son ~40 capas transparentes con bordes que se deforman
export const acuarela = (g: CanvasRenderingContext2D) => {
  let sem = 1; const rnd = () => azar(sem++ * 0.731), ga = () => (rnd() + rnd() + rnd() - 1.5) / 0.75;
  g.fillStyle = '#fbf7ec'; g.fillRect(0, 0, 1080, 1920);
  const def = (p: P[], n: number, k: number): P[] => { for (let v = 0; v < n; v++) { const o: P[] = []; p.forEach((a, i) => { const b = p[(i + 1) % p.length], L = Math.hypot(b[0] - a[0], b[1] - a[1]); o.push(a, [(a[0] + b[0]) / 2 + ga() * L * k, (a[1] + b[1]) / 2 + ga() * L * k]); }); p = o; } return p; };
  const mancha = (p: P[], col: string, capas = 38, al = 0.035, k = 0.28, borde = 0.25) => { const base = def(p.filter((_, i) => i % Math.max(1, Math.floor(p.length / 26)) === 0), 2, k * 0.5); g.globalCompositeOperation = 'multiply'; for (let c = 0; c < capas; c++) { const q = def(base, 2, k); g.globalAlpha = al; g.fillStyle = col; g.beginPath(); q.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.closePath(); g.fill(); } const q = def(base, 2, 0.12); g.globalAlpha = borde; g.strokeStyle = col; g.lineWidth = 3; g.beginPath(); q.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.closePath(); g.stroke(); g.globalAlpha = 1; };
  const el = (x: number, y: number, a: number, b: number): P[] => N(40).map((i) => [x + Math.cos((i / 40) * TAU) * a, y + Math.sin((i / 40) * TAU) * b]);
  mancha(el(520, 640, 470, 480), '#f7c873', 34, 0.022, 0.45, 0.06); mancha(el(300, 420, 260, 220), '#f29a8a', 26, 0.02, 0.5, 0.05); mancha(el(820, 500, 250, 300), '#9fc7d9', 26, 0.022, 0.5, 0.05); mancha(el(540, 1640, 520, 130), '#b98f63', 30, 0.03, 0.4, 0.1);
  // papel limpio bajo el huevo (reserva de blanco)
  const H = huevo(540, 850, 285, 0.12); g.globalCompositeOperation = 'source-over'; g.fillStyle = '#fbf3e2'; g.beginPath(); H.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.fill();
  mancha(H, '#f2c08a', 36, 0.03, 0.07, 0.4); mancha(huevo(600, 930, 215, 0.3), '#d98452', 30, 0.022, 0.3, 0.05); mancha(el(690, 960, 70, 120), '#b45f3f', 20, 0.02, 0.4, 0.03);
  g.globalCompositeOperation = 'source-over'; const gl = g.createRadialGradient(440, 700, 5, 440, 700, 100); gl.addColorStop(0, 'rgba(255,252,244,.9)'); gl.addColorStop(1, 'rgba(255,252,244,0)'); g.fillStyle = gl; g.fillRect(330, 580, 240, 240);
  // agua y olla
  g.fillStyle = '#fbf7ec'; g.beginPath(); g.moveTo(185, 1060); g.quadraticCurveTo(540, 1175, 895, 1060); g.lineTo(860, 1500); g.quadraticCurveTo(540, 1600, 220, 1500); g.fill();
  mancha([[190, 1050], [320, 1010], [360, 1090], [540, 1130], [720, 1090], [770, 1000], [890, 1050], [800, 1120], [540, 1165], [280, 1120]], '#4fa3bd', 36, 0.045, 0.2, 0.4);
  const ol: P[] = [[185, 1080], [360, 1135], [540, 1150], [720, 1135], [895, 1080], [885, 1250], [862, 1480], [760, 1540], [540, 1560], [320, 1540], [218, 1480], [195, 1250]]; mancha(ol, '#5f7fb5', 38, 0.036, 0.08, 0.45); mancha([[600, 1160], [890, 1090], [860, 1480], [760, 1540], [560, 1555], [680, 1350]], '#2f4a86', 32, 0.03, 0.25, 0.1); mancha([[230, 1180], [300, 1190], [310, 1420], [240, 1400]], '#8fb1da', 14, 0.03, 0.3, 0.05);
  for (const s of [-1, 1]) { g.globalCompositeOperation = 'multiply'; for (let i = 0; i < 9; i++) { g.globalAlpha = 0.16; g.strokeStyle = '#3f5f9e'; g.lineWidth = 26 + ga() * 7; g.lineCap = 'round'; g.beginPath(); g.moveTo(540 + s * 352, 1190 + ga() * 4); g.bezierCurveTo(540 + s * 470, 1170 + ga() * 6, 540 + s * 470, 1290 + ga() * 6, 540 + s * 340, 1290 + ga() * 4); g.stroke(); } }
  for (let i = 0; i < 24; i++) mancha(el(i % 2 ? 215 + rnd() * 100 : 765 + rnd() * 100, 1050 - rnd() * (i % 4 ? 50 : 330), 9 + rnd() * 24, 9 + rnd() * 24), i % 2 ? '#7cc3d6' : '#3f94b0', 12, 0.05, 0.25, 0.5);
  for (let i = 0; i < 70; i++) mancha(el(i % 2 ? rnd() * 230 : 850 + rnd() * 230, rnd() * 1850, 2 + rnd() * 7, 2 + rnd() * 7), ['#f29a8a', '#4fa3bd', '#f2b04c', '#5f7fb5'][i % 4], 5, 0.09, 0.3, 0.2);
  for (let i = 0; i < 8; i++) mancha(N(20).map((k) => { const a = (k / 20) * TAU; return [230 + i * 90 + Math.cos(a) * 34, 1640 - Math.sin(a) * (Math.sin(a) > 0 ? 82 : 24)] as P; }), i % 2 ? '#f0803a' : '#e5533a', 24, 0.045, 0.35, 0.3);
  // vapor levantado con agua limpia
  g.globalCompositeOperation = 'source-over'; for (const [x, y] of [[260, 700], [840, 740], [600, 420]]) for (let i = 0; i < 60; i++) { const t = i / 60, r = 24 + t * 30, X = x + Math.sin(t * 7) * 45, Y = y - t * 330, q = g.createRadialGradient(X, Y, 0, X, Y, r); q.addColorStop(0, `rgba(255,252,244,${0.16 * Math.sin(t * Math.PI)})`); q.addColorStop(1, 'rgba(255,252,244,0)'); g.fillStyle = q; g.fillRect(X - r, Y - r, 2 * r, 2 * r); }
  // lápiz suelto y cara
  const lap = (p: P[], a = 0.55, l = 3) => { for (let v = 0; v < 2; v++) { g.globalAlpha = a; g.strokeStyle = '#3d3431'; g.lineWidth = l; g.lineCap = 'round'; g.beginPath(); p.forEach(([x, y], i) => { const X = x + ga() * 1.6, Y = y + ga() * 1.6; i ? g.lineTo(X, Y) : g.moveTo(X, Y); }); g.stroke(); } g.globalAlpha = 1; };
  lap([...H, H[0]]); lap([...ol, ol[0]].flatMap((a, i, r) => { const b = r[i + 1]; return b ? N(6).map((k) => [a[0] + ((b[0] - a[0]) * k) / 6, a[1] + ((b[1] - a[1]) * k) / 6] as P) : [a]; })); lap(N(40).map((i) => [185 + (i / 39) * 710, 1080 + Math.sin((i / 39) * Math.PI) * 70] as P), 0.6, 4);
  for (const x of [462, 622]) { const y = x === 462 ? 815 : 833; mancha(el(x, y, 27, 38), '#2c1c1a', 26, 0.14, 0.08, 0.6); g.fillStyle = '#fffaf0'; g.beginPath(); g.arc(x - 9, y - 14, 9, 0, TAU); g.fill(); } mancha(el(392, 890, 44, 28), '#e8604a', 22, 0.022, 0.3, 0.05); mancha(el(680, 920, 44, 28), '#e8604a', 22, 0.022, 0.3, 0.05); lap(N(16).map((i) => [498 + i * 5.6, 896 + Math.sin((i / 15) * Math.PI) * 28 + i * 0.6] as P), 0.9, 7);
  // grano del papel
  for (let i = 0; i < 60000; i++) { g.fillStyle = azar(i) > 0.5 ? 'rgba(90,70,50,.05)' : 'rgba(255,255,255,.12)'; g.fillRect(azar(i + 0.21) * 1080, azar(i + 0.57) * 1920, 2, 2); }
};

// 15 · Pizarra con tiza
export const tiza = (g: CanvasRenderingContext2D) => {
  let sem = 5; const rnd = () => azar(sem++ * 0.917);
  const f = g.createRadialGradient(500, 800, 100, 540, 960, 1200); f.addColorStop(0, '#2f5a4a'); f.addColorStop(1, '#17332a'); g.fillStyle = f; g.fillRect(0, 0, 1080, 1920);
  for (let i = 0; i < 130; i++) { g.strokeStyle = `rgba(235,245,235,${0.01 + rnd() * 0.025})`; g.lineWidth = 20 + rnd() * 60; g.lineCap = 'round'; const x = rnd() * 1080, y = rnd() * 1920; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + 100, y - 40, x + 260 * (rnd() - 0.3), y + 90 * (rnd() - 0.5)); g.stroke(); }
  const linea = (p: P[], col = '#f4f1e6', gr = 11, den = 1) => { for (let i = 0; i + 1 < p.length; i++) { const [a, b] = [p[i], p[i + 1]], L = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.ceil(L * gr * 0.55 * den); for (let k = 0; k < n; k++) { const t = rnd(), r = (rnd() - 0.5) * gr; g.globalAlpha = (0.35 + rnd() * 0.65) * (1 - Math.abs(r) / gr); g.fillStyle = col; const s = 0.8 + rnd() * 2.1; g.fillRect(a[0] + (b[0] - a[0]) * t + (r * -(b[1] - a[1])) / (L || 1), a[1] + (b[1] - a[1]) * t + (r * (b[0] - a[0])) / (L || 1), s, s); } } g.globalAlpha = 1; };
  const cur = (fn: (t: number) => P, n = 40) => N(n + 1).map((i) => { const [x, y] = fn(i / n); return [x + Math.sin(i * 1.7) * 1.3, y + Math.cos(i * 2.1) * 1.3] as P; });
  const relleno = (p: P[], col: string, a = 0.5, paso = 15) => { g.save(); g.beginPath(); p.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.clip(); const xs = p.map((q) => q[0]), ys = p.map((q) => q[1]), x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys); for (let c = x0 - (y1 - y0) * 0.6; c < x1; c += paso) linea([[c, y1], [c + (y1 - y0) * 0.6 + rnd() * 12, y0]], col, 12, a); g.restore(); };
  const flecha = (p: P[], col: string, gr = 12) => { linea(p, col, gr, 1.3); const [a, b] = [p[p.length - 4], p[p.length - 1]], q = Math.atan2(b[1] - a[1], b[0] - a[0]); for (const s of [-0.55, 0.55]) linea([b, [b[0] - Math.cos(q + s) * 44, b[1] - Math.sin(q + s) * 44]], col, gr, 1.5); };
  const txt = (t: string, x: number, y: number, z: number, col: string, r = 0) => { const c = document.createElement('canvas'); c.width = 1080; c.height = 260; const q = c.getContext('2d')!; q.font = `700 ${z}px 'Chalkboard SE','Chalkboard','Marker Felt',cursive`; q.textAlign = 'center'; q.fillStyle = col; q.fillText(t, 540, 170); q.globalCompositeOperation = 'destination-out'; for (let i = 0; i < 16000; i++) { q.globalAlpha = rnd() * 0.75; q.fillRect(rnd() * 1080, rnd() * 260, 2.4, 2.4); } g.save(); g.translate(x, y); g.rotate(r); g.drawImage(c, -540, -170); g.restore(); };
  const am = '#ffe27a', ro = '#ff9a8a', az = '#8fd3f0', bl = '#f4f1e6', na = '#ffb765';
  txt('¿Qué le pasa al huevo?', 540, 250, 84, bl, -0.02); linea(cur((t) => [180 + t * 720, 290 + Math.sin(t * 9) * 6]), am, 13);
  // olla en corte
  const pared = [...cur((t) => [190, 840 + t * 480], 20), ...cur((t) => [190 + t * 90, 1320 + Math.sin((t * Math.PI) / 2) * 90], 12), ...cur((t) => [280 + t * 520, 1410], 24), ...cur((t) => [800 + Math.sin((t * Math.PI) / 2) * 90, 1410 - t * 90], 12), ...cur((t) => [890, 1320 - t * 480], 20)]; linea(pared, bl, 17, 1.3); linea(cur((t) => [130 + t * 60, 840], 6), bl, 15); linea(cur((t) => [890 + t * 60, 840], 6), bl, 15);
  for (const s of [-1, 1]) linea(cur((t) => [540 + s * (350 + Math.sin(t * Math.PI) * 90), 940 + t * 130]), bl, 14);
  const ola = cur((t) => [200 + t * 680, 905 + Math.sin(t * 26) * 13], 80); relleno([...ola, [880, 1330], [800, 1400], [280, 1400], [200, 1330]], az, 0.13, 34); linea(ola, az, 13, 1.3);
  // huevo cortado
  const H = huevo(540, 1110, 245, 0.05); g.save(); g.fillStyle = '#274d3f'; g.beginPath(); H.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.fill(); g.restore(); relleno(H, bl, 0.55, 16); linea([...H, H[0]], na, 17, 1.4);
  const Y = cur((t) => [540 + Math.cos(t * TAU) * 100, 1140 + Math.sin(t * TAU) * 98], 50); g.fillStyle = '#5d5a2c'; g.beginPath(); Y.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.fill(); relleno(Y, am, 1.3, 11); linea(Y, na, 11, 1.2);
  for (const x of [508, 574]) { g.fillStyle = '#1a2b22'; g.beginPath(); g.ellipse(x, 1126, 12, 17, 0, 0, TAU); g.fill(); g.fillStyle = bl; g.beginPath(); g.arc(x - 3, 1119, 4.5, 0, TAU); g.fill(); } g.strokeStyle = '#1a2b22'; g.lineWidth = 7; g.lineCap = 'round'; g.beginPath(); g.arc(541, 1152, 22, 0.35, Math.PI - 0.35); g.stroke();
  // calor
  for (const s of [-1, 1]) { flecha(cur((t) => [540 + s * (270 - t * 95), 1340 - t * 110], 14), ro); flecha(cur((t) => [540 + s * (310 - t * 100 - Math.sin(t * 3) * 10), 1130 - t * 10], 14), ro); flecha(cur((t) => [540 + s * (270 - t * 120), 960 + t * 45], 14), ro); }
  for (let i = 0; i < 7; i++) { const x = 270 + i * 90; linea(cur((t) => { const a = t * TAU; return [x + Math.sin(a) * (30 - Math.cos(a) * 6), 1540 - Math.cos(a) * 58 * (Math.cos(a) > 0 ? 1.25 : 0.75)]; }, 26), i % 2 ? am : na, 12, 1.2); }
  for (let i = 0; i < 15; i++) { const x = 230 + rnd() * 620, y = 950 + rnd() * 400, r = 8 + rnd() * 15; if (Math.hypot((x - 540) / 215, (y - 1110) / 275) < 1.05) continue; linea(cur((t) => [x + Math.cos(t * TAU) * r, y + Math.sin(t * TAU) * r], 14), bl, 6, 1.1); }
  for (const x of [340, 540, 740]) linea(cur((t) => [x + Math.sin(t * 9) * 26, 840 - t * 230], 40), bl, 14, 0.7);
  txt('clara: cuaja primero', 330, 520, 50, bl, -0.03); flecha(cur((t) => [330 + t * 95, 545 + t * 390 + Math.sin(t * 3) * 10], 20), bl, 8); txt('yema: después', 800, 580, 50, am, 0.03); flecha(cur((t) => [800 - t * 175, 605 + t * 465], 20), am, 8); txt('calor', 540, 1720, 74, ro);
};
