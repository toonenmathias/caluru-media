// «El truco de la etiqueta»: el súper-calculadora. Un pasillo de súper que funciona como una máquina de cuentas:
// la pistola etiquetadora estampa la nota de cada producto, la etiqueta nutricional se despega, la cinta de caja
// multiplica y divide, y el proteinómetro del carrito marca la zona. Nada de cifras inventadas: las etiquetas llevan «··».
import React from 'react';
import {Cam, Chip, Fuente, K, Txt, back, clamp, ease, easeIn, easeOut, golpe, lerp, lerpP, prog, rnd} from '../base';
import type {E, P, Tramo} from '../base';
import {CaluCuerpo, brazo} from '../CaluCuerpo';
import {ComentarioAPP, Confeti, EnvioVuela, MiniReel, Movil, MovilMini, PantallaMacros} from '../kit';

const L = K.linea;
const AC = '#06D6A0';
const LILA = '#A98BFF';
const PAPEL = '#FFFDF6';
const AZUL = '#3E7CB1';

const EtDefs: React.FC = () => (
  <defs>
    <linearGradient id="etTecho" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#081719" /><stop offset="1" stopColor="#1F4A4C" /></linearGradient>
    <linearGradient id="etSuelo" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stopColor="#D9CFB4" /><stop offset="1" stopColor="#7E8F86" /></linearGradient>
    <linearGradient id="etPist" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFC15A" /><stop offset="1" stopColor="#E86A24" /></linearGradient>
    <linearGradient id="etTarro" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#D4DFE6" /><stop offset="0.35" stopColor="#FFFFFF" /><stop offset="1" stopColor="#AFC1CC" /></linearGradient>
    <linearGradient id="etTarroOsc" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#3E7CE0" /><stop offset="0.35" stopColor="#6FA8FF" /><stop offset="1" stopColor="#2F64C8" /></linearGradient>
    <linearGradient id="etCajaRosa" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#C2405A" /><stop offset="0.4" stopColor="#F2738B" /><stop offset="1" stopColor="#A93450" /></linearGradient>
    <radialGradient id="etHuevo" cx="38%" cy="30%" r="80%"><stop offset="0" stopColor="#FFF1DC" /><stop offset="0.6" stopColor="#F0C894" /><stop offset="1" stopColor="#C98F55" /></radialGradient>
    <linearGradient id="etMetal" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#F2F6F7" /><stop offset="0.5" stopColor="#9DB0B6" /><stop offset="1" stopColor="#56676D" /></linearGradient>
    <linearGradient id="etCinta" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#6B7A82" /><stop offset="1" stopColor="#4E5B62" /></linearGradient>
    <linearGradient id="etCaja" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#7FC4FF" /><stop offset="1" stopColor="#3E7CE0" /></linearGradient>
    <radialGradient id="etFondo" cx="50%" cy="40%" r="80%"><stop offset="0" stopColor="#285A5C" /><stop offset="1" stopColor="#081719" /></radialGradient>
    <radialGradient id="etHalo" cx="50%" cy="50%" r="50%"><stop offset="0" stopColor="#FFFBE6" stopOpacity="0.85" /><stop offset="1" stopColor="#FFFBE6" stopOpacity="0" /></radialGradient>
    <linearGradient id="etMadera" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#D9A066" /><stop offset="1" stopColor="#A86E3A" /></linearGradient>
  </defs>
);

// ── El pasillo del súper, en versión CLARA y limpia: pared luminosa al fondo, dos grandes paneles de estantería
// (sin productos repetidos: solo baldas blancas y dos manchas de color), suelo pastel que avanza y lámparas que pasan.
// tono: 0 crema · 1 menta · 2 celeste · 3 melocotón · 4 mantequilla
const TONOS = [
  {techo: '#F3C27E', pared: '#FFF9EC', fondo: '#FFF3DC', li: '#FFE3BC', ld: '#FFD9A8', suelo: '#FBE6C4', raya: '#F0CF9E', mancha: [K.ambar, K.coral]},
  {techo: '#7FD3B4', pared: '#F2FFF9', fondo: '#E2F8EE', li: '#C4EEDD', ld: '#B2E6D1', suelo: '#D9F4E8', raya: '#A9DEC8', mancha: [AC, K.ambar]},
  {techo: '#8EC5F0', pared: '#F3FAFF', fondo: '#E1F1FD', li: '#CBE6FB', ld: '#B9DCF8', suelo: '#DDEEFB', raya: '#AFD0EE', mancha: ['#4F8DF5', AC]},
  {techo: '#F5A784', pared: '#FFF6F0', fondo: '#FFE9DD', li: '#FFD3BC', ld: '#FFC6A8', suelo: '#FCE0CF', raya: '#F3C1A4', mancha: [K.coral, K.ambar]},
  {techo: '#EDC95E', pared: '#FFFDF0', fondo: '#FFF6CF', li: '#FFEBA6', ld: '#FFE38C', suelo: '#FBF0C4', raya: '#EED894', mancha: [K.ambar, AC]},
];
const VP: P = {x: 540, y: 860};
const Pasillo: React.FC<{t: number; av?: number; luces?: number; tono?: number}> = ({t, av = 0, luces = 99, tono = 0}) => {
  const T = TONOS[tono], N = 8, fr = ((av % 1) + 1) % 1;
  const sc = (j: number) => 1 / (1 + Math.max(-0.8, j - fr) * 0.45);
  const q = (xn: number, yn: number, s: number) => `${(VP.x + (xn - VP.x) * s).toFixed(1)},${(VP.y + (yn - VP.y) * s).toFixed(1)}`;
  const XL = -60, XR = 1140, YT = 120, YF = 1800, sF = 1 / (1 + N * 0.45), sN = 5;
  const niv = [620, 1000, 1380];
  return (
    <g>
      <rect x={-900} y={-900} width={2880} height={3720} fill={T.pared} />
      <defs><linearGradient id={`etTecho${tono}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={T.techo} /><stop offset="0.55" stopColor={T.techo} /><stop offset="1" stopColor={T.pared} /></linearGradient></defs>
      <polygon points={`${q(XL, YT, sN)} ${q(XR, YT, sN)} ${q(XR, YT, sF)} ${q(XL, YT, sF)}`} fill={`url(#etTecho${tono})`} />
      <polygon points={`${q(XL, YF, sN)} ${q(XR, YF, sN)} ${q(XR, YF, sF)} ${q(XL, YF, sF)}`} fill={T.suelo} />
      <polygon points={`${q(XL, YT, sN)} ${q(XL, YT, sF)} ${q(XL, YF, sF)} ${q(XL, YF, sN)}`} fill={T.li} />
      <polygon points={`${q(XR, YT, sN)} ${q(XR, YT, sF)} ${q(XR, YF, sF)} ${q(XR, YF, sN)}`} fill={T.ld} />
      <polygon points={`${q(XL, YT, sF)} ${q(XR, YT, sF)} ${q(XR, YF, sF)} ${q(XL, YF, sF)}`} fill={T.fondo} />
      <ellipse cx={VP.x} cy={VP.y} rx={300} ry={240} fill="#fff" opacity={0.75 + Math.sin(t * 2) * 0.05} />
      {/* dos manchas de color grandes en los paneles (carteles de oferta lisos) */}
      {[0, 1].map((sd) => {
        const xw = sd ? XR : XL, s1 = sc(1.2 + sd * 0.9), s2 = sc(2.6 + sd * 0.9);
        return <polygon key={'m' + sd} points={`${q(xw, 380, s1)} ${q(xw, 380, s2)} ${q(xw, 560, s2)} ${q(xw, 560, s1)}`} fill={T.mancha[sd]} stroke={L} strokeWidth={4} strokeLinejoin="round" opacity={0.95} />;
      })}
      {/* baldas blancas en perspectiva */}
      {[XL, XR].map((xw, sd) => niv.map((yl, lv) => (
        <g key={'e' + sd + lv}>
          <polygon points={`${q(xw, yl + 26, sN)} ${q(xw, yl + 26, sF)} ${q(xw, yl + 40, sF)} ${q(xw, yl + 40, sN)}`} fill={sd ? T.raya : T.raya} opacity={0.6} />
          <polygon points={`${q(xw, yl, sN)} ${q(xw, yl, sF)} ${q(xw, yl + 26, sF)} ${q(xw, yl + 26, sN)}`} fill="#fff" />
        </g>
      )))}
      {/* juntas del suelo que avanzan */}
      {Array.from({length: N + 1}, (_, j) => {
        const s = sc(j), y = VP.y + (YF - VP.y) * s;
        return <line key={'h' + j} x1={VP.x + (XL - VP.x) * s} x2={VP.x + (XR - VP.x) * s} y1={y} y2={y} stroke={T.raya} strokeWidth={3 + s * 3} opacity={0.6} />;
      })}
      {/* lámparas del techo */}
      {Array.from({length: N}, (_, jj) => {
        const j = N - 1 - jj, on = j < luces;
        return <polygon key={'l' + j} points={`${q(450, YT, sc(j + 0.2))} ${q(630, YT, sc(j + 0.2))} ${q(630, YT, sc(j + 0.5))} ${q(450, YT, sc(j + 0.5))}`} fill={on ? '#fff' : T.raya} stroke={T.raya} strokeWidth={3} />;
      })}
    </g>
  );
};

// ── Pistola etiquetadora. Origen: la base que estampa. gat: gatillo apretado (0-1)
const Pistola: React.FC<{x: number; y: number; r?: number; s?: number; gat?: number}> = ({x, y, r = 0, s = 1, gat = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <g transform="translate(15 -30)">
      <circle cx={170} cy={-300} r={110} fill="#FFF6E0" stroke={L} strokeWidth={9} />
      <circle cx={170} cy={-300} r={76} fill="none" stroke="#F2D9A0" strokeWidth={16} />
      <circle cx={170} cy={-300} r={34} fill={K.ambar} stroke={L} strokeWidth={8} />
      <path d="M90 -230 L40 -200" stroke="#FFF6E0" strokeWidth={26} strokeLinecap="round" />
      <path d="M200 -90 L270 170 Q280 214 232 222 L180 228 Q144 230 138 194 L120 -80 Z" fill="#2F9468" stroke={L} strokeWidth={10} strokeLinejoin="round" />
      <path d="M180 -40 L232 170" stroke="#5BC495" strokeWidth={10} strokeLinecap="round" />
      <g transform={`rotate(${-gat * 18} 110 -70)`}>
        <path d="M110 -70 L60 150 Q54 178 80 180 L96 180 Q118 178 122 150 L140 -60 Z" fill="#3FAF7E" stroke={L} strokeWidth={9} strokeLinejoin="round" />
      </g>
      <path d="M-110 -40 L-120 -170 Q-122 -230 -60 -236 L280 -250 Q340 -250 346 -190 L350 -130 Q352 -86 306 -84 L110 -74 L60 -16 Q44 6 10 6 L-70 6 Q-108 4 -110 -40 Z" fill="url(#etPist)" stroke={L} strokeWidth={10} strokeLinejoin="round" />
      <rect x={-40} y={-206} width={236} height={84} rx={16} fill="#2F5D50" stroke={L} strokeWidth={6} />
      {[0, 1, 2].map((i) => <rect key={i} x={-26 + i * 74} y={-194} width={62} height={60} rx={8} fill="#F4EEDD" />)}
      {[0, 1, 2].map((i) => <rect key={i} x={-12 + i * 74} y={-168} width={34} height={8} rx={4} fill="#9DB0B6" />)}
      <path d="M-86 -206 Q60 -232 300 -232" stroke="#fff" strokeWidth={10} opacity={0.45} fill="none" strokeLinecap="round" />
      <rect x={-92} y={-6} width={156} height={36} rx={10} fill={K.coral} stroke={L} strokeWidth={8} />
    </g>
  </g>
);

// ── Pegatina de precio (la que estampa la pistola)
const Pegatina: React.FC<{x: number; y: number; texto: string; k: number; s?: number; r?: number; color?: string; tinta?: string; ts?: number}> = ({x, y, texto, k, s = 1, r = -6, color = K.ambar, tinta = L, ts = 150}) => {
  if (k <= 0) return null;
  const w = texto.length * ts * 0.62 + 90, h = ts * 1.15;
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s * back(k)})`}>
      <rect x={-w / 2 + 8} y={-h / 2 + 12} width={w} height={h} rx={h * 0.24} fill="#000" opacity={0.14} />
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={h * 0.24} fill={color} stroke={L} strokeWidth={9} />
      <rect x={-w / 2 + 16} y={-h / 2 + 12} width={w - 32} height={h * 0.16} rx={8} fill="#fff" opacity={0.4} />
      {[-1, 1].map((sd) => <circle key={sd} cx={sd * (w / 2 - 22)} cy={0} r={9} fill={L} opacity={0.25} />)}
      <Txt x={0} y={ts * 0.36} s={ts} c={tinta}>{texto}</Txt>
    </g>
  );
};

// ── Bote de yogur griego natural (genérico, sin marca). Origen en el centro; ~324×280
const Yogur: React.FC<{x: number; y: number; s?: number; r?: number}> = ({x, y, s = 1, r = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <ellipse cx={0} cy={146} rx={150} ry={20} fill="#000" opacity={0.15} />
    <path d="M-150 -110 L-120 130 Q-118 146 -100 148 L100 148 Q118 146 120 130 L150 -110 Z" fill="url(#etTarro)" stroke={L} strokeWidth={9} strokeLinejoin="round" />
    <path d="M-129 60 L129 60 L121 122 L-121 122 Z" fill={AZUL} stroke={L} strokeWidth={6} strokeLinejoin="round" />
    <path d="M-124 80 L124 80" stroke="#fff" strokeWidth={5} opacity={0.5} />
    <g transform="translate(-62 0)">
      <path d="M-46 30 Q-46 -6 0 -10 Q46 -6 46 30 Z" fill="#fff" stroke={L} strokeWidth={5} />
      <path d="M-18 -8 Q-4 -40 10 -24 Q22 -10 4 -6" fill="#fff" stroke={L} strokeWidth={5} />
    </g>
    <ellipse cx={0} cy={-112} rx={162} ry={30} fill="#E8EEF2" stroke={L} strokeWidth={9} />
    <ellipse cx={0} cy={-118} rx={138} ry={18} fill="#fff" />
    <path d="M-112 -78 L-92 112" stroke="#fff" strokeWidth={14} strokeLinecap="round" opacity={0.7} />
  </g>
);

// ── Huevo
const Huevo: React.FC<{x: number; y: number; s?: number; r?: number}> = ({x, y, s = 1, r = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <ellipse cx={0} cy={132} rx={100} ry={16} fill="#000" opacity={0.15} />
    <path d="M0 -140 C80 -140 120 -20 120 40 C120 110 66 140 0 140 C-66 140 -120 110 -120 40 C-120 -20 -80 -140 0 -140 Z" fill="url(#etHuevo)" stroke={L} strokeWidth={9} />
    <path d="M-62 -66 Q-42 -110 -10 -118" stroke="#fff" strokeWidth={14} opacity={0.75} fill="none" strokeLinecap="round" />
    {[[40, -40], [64, 30], [-30, 70], [20, 96], [-70, 20]].map(([a, b], i) => <circle key={i} cx={a} cy={b} r={4 + (i % 2) * 2} fill="#B07A48" opacity={0.5} />)}
  </g>
);

// ── Etiqueta nutricional sin cifras («··»). luz: fila iluminada · k100: brillo del «por 100 g»
const FILAS = ['Energía (kcal)', 'Grasas', 'Hidratos', 'Azúcares', 'Proteínas'];
const Etiqueta: React.FC<{x: number; y: number; s?: number; r?: number; luz?: 'kcal' | 'prot' | null; kLuz?: number; k100?: number; o?: number; sx?: number}> = ({x, y, s = 1, r = 0, luz = null, kLuz = 1, k100 = 0, o = 1, sx = 1}) => {
  const W = 520, H = 600;
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s * sx} ${s})`} opacity={o}>
      <rect x={-W / 2 + 14} y={-H / 2 + 18} width={W} height={H} rx={18} fill="#000" opacity={0.15} />
      <rect x={-W / 2} y={-H / 2} width={W} height={H} rx={18} fill={PAPEL} stroke={L} strokeWidth={9} />
      <Txt x={-W / 2 + 30} y={-H / 2 + 72} s={46} c={L} a="start">Info nutricional</Txt>
      <rect x={-W / 2 + 24} y={-H / 2 + 98} width={W - 48} height={12} fill={L} />
      {k100 > 0 ? <rect x={W / 2 - 230} y={-H / 2 + 118} width={212} height={58} rx={29} fill={AC} opacity={k100} /> : null}
      <Txt x={W / 2 - 34} y={-H / 2 + 160} s={36} c={L} a="end" w={800}>por 100 g</Txt>
      <rect x={-W / 2 + 24} y={-H / 2 + 186} width={W - 48} height={6} fill={L} />
      {FILAS.map((fila, i) => {
        const yy = -H / 2 + 252 + i * 76, fuerte = i === 0 || i === 4;
        const on = (luz === 'kcal' && i === 0) || (luz === 'prot' && i === 4);
        return (
          <g key={i}>
            {on && kLuz > 0 ? <rect x={-W / 2 + 12} y={yy - 50} width={W - 24} height={70} rx={14} fill={i === 0 ? K.ambar : AC} opacity={0.9 * kLuz} /> : null}
            <Txt x={-W / 2 + 34} y={yy} s={fuerte ? 38 : 33} c={L} a="start" w={fuerte ? 800 : 600}>{fila}</Txt>
            <Txt x={W / 2 - 34} y={yy} s={44} c={L} a="end">··</Txt>
            {i < 4 ? <rect x={-W / 2 + 24} y={yy + 22} width={W - 48} height={3} fill={L} opacity={0.45} /> : null}
          </g>
        );
      })}
    </g>
  );
};

// ── Proteinómetro de aguja. ang: grados (-90 izquierda … 90 derecha) · luz: lámpara encendida (0-1)
const ZONAS = [{a0: -90, a1: -30, c: K.coral, txt: 'MENOS DE 7'}, {a0: -30, a1: 30, c: K.ambar, txt: '7–10'}, {a0: 30, a1: 90, c: AC, txt: 'MÁS DE 10'}];
const PILL = [{x: -268, w: 330}, {x: 0, w: 160}, {x: 266, w: 300}];
const pol = (a: number, r: number): P => ({x: Math.sin((a * Math.PI) / 180) * r, y: -Math.cos((a * Math.PI) / 180) * r});
const arco = (a0: number, a1: number, r: number) => { const p0 = pol(a0, r), p1 = pol(a1, r); return `M${p0.x.toFixed(1)} ${p0.y.toFixed(1)} A${r} ${r} 0 0 1 ${p1.x.toFixed(1)} ${p1.y.toFixed(1)}`; };
const zonaDe = (ang: number) => (ang > 30 ? 2 : ang > -30 ? 1 : 0);
const Medidor: React.FC<{x: number; y: number; s?: number; ang: number; luz?: number; t: number; rotulos?: boolean; ls?: number}> = ({x, y, s = 1, ang, luz = 0, t, rotulos = true, ls = 50}) => {
  const R = 300, zi = zonaDe(ang), z = ZONAS[zi];
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M-420 0 A420 420 0 0 1 420 0 L420 150 Q420 190 380 190 L-380 190 Q-420 190 -420 150 Z" fill="#000" opacity={0.15} transform="translate(14 18)" />
      <path d="M-420 0 A420 420 0 0 1 420 0 L420 150 Q420 190 380 190 L-380 190 Q-420 190 -420 150 Z" fill="#FFFDF6" stroke={L} strokeWidth={14} />
      <path d="M-396 0 A396 396 0 0 1 396 0" stroke="#E6E0CF" strokeWidth={10} fill="none" opacity={0.9} />
      <path d="M-340 -200 A400 400 0 0 1 -120 -360" stroke="#fff" strokeWidth={12} fill="none" opacity={0.7} strokeLinecap="round" />
      {luz > 0 ? <path d={arco(z.a0, z.a1, R)} stroke={z.c} strokeWidth={150} fill="none" opacity={0.3 * luz} /> : null}
      {ZONAS.map((zz, i) => <path key={i} d={arco(zz.a0 + 1.2, zz.a1 - 1.2, R)} stroke={zz.c} strokeWidth={84} fill="none" opacity={luz > 0 && i !== zi ? 0.45 : 1} />)}
      {Array.from({length: 19}, (_, i) => { const a = -90 + i * 10, p0 = pol(a, R - 58), p1 = pol(a, R - (i % 3 === 0 ? 98 : 76)); return <line key={i} x1={p0.x} y1={p0.y} x2={p1.x} y2={p1.y} stroke={L} strokeWidth={i % 3 === 0 ? 8 : 5} strokeLinecap="round" opacity={0.75} />; })}
      <g transform={`rotate(${ang})`}>
        <path d={`M-22 0 L0 ${-R + 6} L22 0 Z`} fill={K.coral} stroke={L} strokeWidth={9} strokeLinejoin="round" />
        <path d={`M0 -50 L0 ${-R + 60}`} stroke={z.c} strokeWidth={7} strokeLinecap="round" />
      </g>
      <circle r={46} fill={K.crema} stroke={L} strokeWidth={11} />
      <circle r={16} fill={L} />
      <g transform="translate(0 112)">
        {luz > 0 ? <circle r={70 + luz * 36 + Math.sin(t * 14) * 6} fill={z.c} opacity={0.35 * luz} /> : null}
        <path d="M-62 22 L-62 0 A62 62 0 0 1 62 0 L62 22 Z" fill={luz > 0 ? z.c : '#E3E0D6'} stroke={L} strokeWidth={9} />
        <path d="M-38 -10 A38 38 0 0 1 -12 -40" stroke="#fff" strokeWidth={9} fill="none" strokeLinecap="round" opacity={0.6} />
        {luz > 0 ? Array.from({length: 7}, (_, i) => { const a = -Math.PI + (i / 6) * Math.PI, r0 = 84 + (Math.sin(t * 10) + 1) * 6; return <line key={i} x1={Math.cos(a) * r0} y1={Math.sin(a) * r0} x2={Math.cos(a) * (r0 + 34 * luz)} y2={Math.sin(a) * (r0 + 34 * luz)} stroke={z.c} strokeWidth={9} strokeLinecap="round" />; }) : null}
      </g>
      {rotulos ? ZONAS.map((zz, i) => {
        const act = luz > 0 && i === zi;
        return (
          <g key={i} transform={`translate(${PILL[i].x} 262) scale(${act ? 1.08 : 1})`}>
            <rect x={-PILL[i].w / 2} y={-42} width={PILL[i].w} height={84} rx={42} fill={act ? zz.c : '#FFFDF6'} stroke={L} strokeWidth={7} />
            <Txt x={0} y={ls * 0.36} s={ls} c={L}>{zz.txt}</Txt>
          </g>
        );
      }) : null}
    </g>
  );
};

// ── Carrito visto de lado (asa a la izquierda; voltea=true la pone a la derecha). Origen: suelo, entre las ruedas
const Carro: React.FC<{x: number; y: number; s?: number; r?: number; ang?: number; luz?: number; t: number; voltea?: boolean; children?: React.ReactNode}> = ({x, y, s = 1, r = 0, ang = -80, luz = 0, t, voltea = false, children}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${voltea ? -s : s} ${s})`}>
    <ellipse cx={0} cy={4} rx={290} ry={22} fill="#000" opacity={0.15} />
    <path d="M-200 -30 L-215 -190 L215 -190 L200 -30" stroke={L} strokeWidth={24} fill="none" strokeLinejoin="round" />
    <path d="M-200 -30 L-215 -190 L215 -190 L200 -30" stroke="#A9BCC2" strokeWidth={12} fill="none" strokeLinejoin="round" />
    {[-185, 185].map((wx) => (
      <g key={wx} transform={`translate(${wx} -26) rotate(${t * 200})`}>
        <circle r={28} fill="#2A3335" stroke={L} strokeWidth={8} />
        <line x1={-14} y1={0} x2={14} y2={0} stroke="#7E8F86" strokeWidth={6} />
      </g>
    ))}
    <path d="M-270 -470 L280 -470 L230 -200 L-220 -200 Z" fill="#CFE3E6" fillOpacity={0.16} />
    {children}
    {Array.from({length: 8}, (_, i) => { const u = (i + 1) / 9; return <line key={i} x1={lerp(-270, 280, u)} y1={-470} x2={lerp(-220, 230, u)} y2={-200} stroke="#B8CCD1" strokeWidth={5} opacity={0.85} />; })}
    {[0.33, 0.66].map((u, i) => <line key={i} x1={lerp(-270, -220, u)} y1={lerp(-470, -200, u)} x2={lerp(280, 230, u)} y2={lerp(-470, -200, u)} stroke="#B8CCD1" strokeWidth={5} opacity={0.85} />)}
    <path d="M-270 -470 L280 -470 L230 -200 L-220 -200 Z" fill="none" stroke={L} strokeWidth={16} strokeLinejoin="round" />
    <path d="M-270 -470 L280 -470 L230 -200 L-220 -200 Z" fill="none" stroke="#C9D8DC" strokeWidth={7} strokeLinejoin="round" />
    <path d="M-270 -470 L-350 -560" stroke={L} strokeWidth={22} strokeLinecap="round" />
    <path d="M-270 -470 L-350 -560" stroke="#C9D8DC" strokeWidth={10} strokeLinecap="round" />
    <rect x={-420} y={-590} width={130} height={52} rx={26} fill={AC} stroke={L} strokeWidth={8} transform="rotate(-42 -355 -564)" />
    <Medidor x={-360} y={-690} s={0.26} ang={ang} luz={luz} t={t} rotulos={false} />
  </g>
);

// ── Ficha de calorías: 0 = de proteína (verde), 1 = de grasa (ámbar), 2 = de hidratos (lila)
const FCOL = [AC, K.ambar, LILA];
const Ficha: React.FC<{x: number; y: number; tipo: number; s?: number; r?: number}> = ({x, y, tipo, s = 1, r = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <ellipse cx={0} cy={10} rx={44} ry={40} fill={L} />
    <circle r={42} fill={FCOL[tipo]} stroke={L} strokeWidth={8} />
    <circle r={27} fill="none" stroke="#fff" strokeWidth={6} strokeDasharray="12 9" opacity={0.75} />
    <circle r={12} fill="#fff" opacity={0.55} />
  </g>
);

// ── Tique de caja. Origen: arriba en el centro (crece hacia abajo, alto h)
const Tique: React.FC<{x: number; y: number; w?: number; h: number; r?: number; s?: number; children?: React.ReactNode}> = ({x, y, w = 300, h, r = 0, s = 1, children}) => {
  const n = Math.max(2, Math.round(w / 30));
  const dientes = Array.from({length: n + 1}, (_, k) => { const i = n - k; return `L${-w / 2 + (i * w) / n} ${h + (i % 2 ? 14 : 0)}`; }).join(' ');
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
      <path d={`M${-w / 2 + 10} 10 L${w / 2 + 10} 10 L${w / 2 + 10} ${h + 10} L${-w / 2 + 10} ${h + 10} Z`} fill="#000" opacity={0.2} />
      <path d={`M${-w / 2} 0 L${w / 2} 0 L${w / 2} ${h} ${dientes} Z`} fill={PAPEL} stroke={L} strokeWidth={6} strokeLinejoin="round" />
      {children}
    </g>
  );
};

// ── Bloque de cartón que viaja por la cinta (con texto)
const Bloque: React.FC<{x: number; y: number; w: number; texto: string; tx?: number; borde?: string; s?: number; r?: number; o?: number; children?: React.ReactNode}> = ({x, y, w, texto, tx = 0, borde = AC, s = 1, r = 0, o = 1, children}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} opacity={o}>
    <rect x={-w / 2 + 8} y={-40} width={w} height={96} rx={20} fill="#000" opacity={0.15} />
    <rect x={-w / 2} y={-48} width={w} height={96} rx={20} fill={PAPEL} stroke={L} strokeWidth={8} />
    <rect x={-w / 2 + 10} y={-38} width={14} height={76} rx={7} fill={borde} />
    <Txt x={tx} y={17} s={48} c={L}>{texto}</Txt>
    {children}
  </g>
);

// ── Calculadora de mano
const Calc: React.FC<{t: number; i: number; s?: number; r?: number}> = ({t, i, s = 1, r = 0}) => (
  <g transform={`rotate(${r}) scale(${s})`}>
    <rect x={-74} y={-120} width={148} height={210} rx={22} fill="#4F8DF5" stroke={L} strokeWidth={8} />
    <rect x={-56} y={-102} width={112} height={56} rx={8} fill="#B9E3C6" stroke={L} strokeWidth={5} />
    <Txt x={44} y={-58} s={40} c={L} a="end">{['··', '÷', '×', '?'][Math.floor(t * 7 + i * 2) % 4]}</Txt>
    {Array.from({length: 9}, (_, k) => <rect key={k} x={-52 + (k % 3) * 38} y={-30 + Math.floor(k / 3) * 36} width={28} height={26} rx={6} fill={k === Math.floor(t * 9 + i * 4) % 9 ? K.ambar : '#DCE3E0'} />)}
  </g>
);

// ── Lupa
const Lupa: React.FC<{x: number; y: number; r?: number; s?: number; children?: React.ReactNode}> = ({x, y, r = 0, s = 1, children}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <g transform="rotate(40)"><rect x={-22} y={110} width={44} height={170} rx={20} fill="#6B3F1F" stroke={L} strokeWidth={9} /></g>
    <circle r={118} fill="#DDF6FF" opacity={0.3} />
    {children}
    <circle r={118} fill="none" stroke={L} strokeWidth={30} />
    <circle r={118} fill="none" stroke="#D7B36A" strokeWidth={16} />
    <path d="M-70 -60 A90 90 0 0 1 -20 -92" stroke="#fff" strokeWidth={12} fill="none" strokeLinecap="round" opacity={0.8} />
  </g>
);

// ── Caja registradora. Origen: centro del cuerpo. cajon: 0-1 · pulso: golpe
const Registradora: React.FC<{x: number; y: number; t: number; cajon?: number; pulso?: number}> = ({x, y, t, cajon = 0, pulso = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${1 + pulso * 0.03} ${1 - pulso * 0.03})`}>
    <rect x={-160} y={150 + cajon * 70} width={320} height={90} rx={14} fill="#3E7CE0" stroke={L} strokeWidth={9} />
    <rect x={-60} y={176 + cajon * 70} width={120} height={20} rx={10} fill={K.ambar} stroke={L} strokeWidth={5} />
    <path d="M-170 -210 L170 -210 L190 170 L-190 170 Z" fill="url(#etCaja)" stroke={L} strokeWidth={11} strokeLinejoin="round" />
    <rect x={-120} y={-232} width={240} height={30} rx={12} fill="#2F5D50" stroke={L} strokeWidth={7} />
    <rect x={-136} y={-180} width={272} height={100} rx={18} fill="#173F35" stroke={L} strokeWidth={7} />
    <Txt x={0} y={-112} s={58} c={AC}>{Math.floor(t * 3) % 2 ? '··' : '· ·'}</Txt>
    {Array.from({length: 12}, (_, k) => <rect key={k} x={-124 + (k % 4) * 64} y={-50 + Math.floor(k / 4) * 62} width={50} height={46} rx={10} fill={k === Math.floor(t * 8) % 12 ? K.ambar : '#DCE3E0'} stroke={L} strokeWidth={5} />)}
    <path d="M-150 -190 L-140 140" stroke="#fff" strokeWidth={10} opacity={0.18} strokeLinecap="round" />
  </g>
);

// ── Sello de goma. Origen: la cara que estampa
const SelloGoma: React.FC<{x: number; y: number; r?: number}> = ({x, y, r = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${r})`}>
    <rect x={-110} y={-36} width={220} height={36} rx={8} fill={K.coral} stroke={L} strokeWidth={8} />
    <rect x={-96} y={-92} width={192} height={60} rx={12} fill="url(#etMadera)" stroke={L} strokeWidth={8} />
    <rect x={-22} y={-200} width={44} height={112} rx={16} fill="#8A5A2E" stroke={L} strokeWidth={8} />
    <circle cx={0} cy={-226} r={52} fill="url(#etMadera)" stroke={L} strokeWidth={9} />
    <path d="M-30 -250 A36 36 0 0 1 4 -266" stroke="#fff" strokeWidth={8} fill="none" opacity={0.5} strokeLinecap="round" />
  </g>
);

// ── Envases que presumen de «PROTEÍNA» (tarro y caja genéricos, sin marca), con ojos
const Envase: React.FC<{x: number; y: number; tipo: 'tarro' | 'caja'; t: number; pulso?: number; susto?: number; s?: number}> = ({x, y, tipo, t, pulso = 0, susto = 0, s = 1}) => {
  const tarro = tipo === 'tarro';
  return (
    <g transform={`translate(${x} ${y}) scale(${s * (1 + pulso * 0.05)} ${s * (1 + pulso * 0.05)})`}>
      <ellipse cx={0} cy={262} rx={180} ry={22} fill="#000" opacity={0.16} />
      {tarro ? (
        <g>
          <path d="M-150 -200 Q-168 -200 -168 -172 L-168 222 Q-168 252 -138 252 L138 252 Q168 252 168 222 L168 -172 Q168 -200 150 -200 Z" fill="url(#etTarroOsc)" stroke={L} strokeWidth={10} />
          <rect x={-146} y={-268} width={292} height={78} rx={16} fill="#E8EEF2" stroke={L} strokeWidth={10} />
          {Array.from({length: 9}, (_, i) => <line key={i} x1={-120 + i * 30} y1={-256} x2={-120 + i * 30} y2={-202} stroke="#9DB0B6" strokeWidth={5} />)}
          <path d="M-136 -160 L-136 200" stroke="#fff" strokeWidth={14} opacity={0.25} strokeLinecap="round" />
        </g>
      ) : (
        <g>
          <path d="M-170 -250 L170 -250 L170 252 L-170 252 Z" fill="url(#etCajaRosa)" stroke={L} strokeWidth={10} strokeLinejoin="round" />
          <path d="M-170 -250 L-120 -290 L220 -290 L170 -250 Z" fill="#F7A3B4" stroke={L} strokeWidth={9} strokeLinejoin="round" />
          <path d="M170 -250 L220 -290 L220 212 L170 252 Z" fill="#8E2A42" stroke={L} strokeWidth={9} strokeLinejoin="round" />
          <path d="M-150 -220 L-150 220" stroke="#fff" strokeWidth={14} opacity={0.25} strokeLinecap="round" />
        </g>
      )}
      {[-56, 56].map((ex) => (
        <g key={ex} transform={`translate(${ex} -140)`}>
          <ellipse rx={30 + susto * 10} ry={34 + susto * 14} fill="#fff" stroke={L} strokeWidth={7} />
          <circle cx={Math.sin(t * 2) * 6} cy={susto * 6} r={15 - susto * 4} fill={L} />
          <rect x={-30} y={-62 - susto * 22} width={60} height={12} rx={6} fill={L} transform={`rotate(${ex > 0 ? -8 + susto * 18 : 8 - susto * 18})`} />
        </g>
      ))}
      <g transform="rotate(-4)">
        <rect x={-186} y={-84} width={372} height={104} rx={18} fill={K.ambar} stroke={L} strokeWidth={9} />
        <Txt x={0} y={-10} s={66} c={L}>PROTEÍNA</Txt>
      </g>
      <rect x={-120} y={92} width={240} height={128} rx={12} fill={PAPEL} stroke={L} strokeWidth={6} />
      {[0, 1, 2].map((i) => <g key={i}><rect x={-100} y={114 + i * 34} width={120} height={12} rx={6} fill="#9AA6A0" /><Txt x={96} y={130 + i * 34} s={30} c={L} a="end">··</Txt></g>)}
      {susto > 0.3 ? <path d={`M150 -230 Q164 -200 150 -186 Q136 -200 150 -230 Z`} fill="#9ADCF5" stroke={L} strokeWidth={5} transform={`translate(0 ${((t * 120) % 60)})`} /> : null}
    </g>
  );
};

// ── La vecina del súper que recibe el reel (origen: suelo). feliz 0-1. pI/pD: manos (coordenadas locales)
const Vecina: React.FC<{x: number; y: number; s?: number; feliz: number; t: number; pI: P; pD: P; enI?: React.ReactNode; enD?: React.ReactNode}> = ({x, y, s = 1, feliz, t, pI, pD, enI, enD}) => {
  const SI: P = {x: -130, y: -610}, SD: P = {x: 130, y: -610};
  const bI = brazo(SI, pI, -1), bD = brazo(SD, pD, 1);
  const piel = '#B97A52', ropa = '#5B7BD5';
  const brazoG = (S: P, b: {E: P; H: P}, en?: React.ReactNode) => (
    <g>
      <line x1={S.x} y1={S.y} x2={b.E.x} y2={b.E.y} stroke={L} strokeWidth={74} strokeLinecap="round" />
      <line x1={b.E.x} y1={b.E.y} x2={b.H.x} y2={b.H.y} stroke={L} strokeWidth={68} strokeLinecap="round" />
      <line x1={S.x} y1={S.y} x2={b.E.x} y2={b.E.y} stroke={ropa} strokeWidth={58} strokeLinecap="round" />
      <line x1={b.E.x} y1={b.E.y} x2={b.H.x} y2={b.H.y} stroke={piel} strokeWidth={52} strokeLinecap="round" />
      {en ? <g transform={`translate(${b.H.x} ${b.H.y})`}>{en}</g> : null}
      <circle cx={b.H.x} cy={b.H.y} r={34} fill={piel} stroke={L} strokeWidth={8} />
    </g>
  );
  const resp = Math.sin(t * 3) * 4;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx={0} cy={6} rx={180} ry={24} fill="#000" opacity={0.16} />
      {[-1, 1].map((sd) => <g key={sd}><line x1={sd * 50} y1={-380} x2={sd * 62} y2={-40} stroke={L} strokeWidth={86} strokeLinecap="round" /><line x1={sd * 50} y1={-380} x2={sd * 62} y2={-40} stroke="#4B5BA8" strokeWidth={70} strokeLinecap="round" /><ellipse cx={sd * 80} cy={-16} rx={58} ry={26} fill="#E9E2D0" stroke={L} strokeWidth={8} /></g>)}
      <g transform={`translate(0 ${resp})`}>
        <path d="M-130 -650 Q-160 -640 -158 -600 L-140 -360 Q-136 -330 -106 -330 L106 -330 Q136 -330 140 -360 L158 -600 Q160 -640 130 -650 Z" fill={ropa} stroke={L} strokeWidth={9} strokeLinejoin="round" />
        <path d="M-60 -650 Q0 -600 60 -650" fill="none" stroke="#3F5BAE" strokeWidth={14} strokeLinecap="round" />
        <rect x={-28} y={-712} width={56} height={70} rx={16} fill="#9C6440" stroke={L} strokeWidth={8} />
        <g transform="translate(0 -800)">
          <circle cx={0} cy={-150} r={58} fill="#3A2418" stroke={L} strokeWidth={9} />
          <ellipse cx={-118} cy={0} rx={24} ry={32} fill="#9C6440" stroke={L} strokeWidth={8} />
          <ellipse cx={118} cy={0} rx={24} ry={32} fill="#9C6440" stroke={L} strokeWidth={8} />
          <ellipse rx={120} ry={130} fill={piel} stroke={L} strokeWidth={10} />
          <path d="M-122 -10 C-130 -110 -60 -132 0 -132 C60 -132 130 -110 122 -10 C100 -70 60 -86 0 -84 C-60 -86 -100 -70 -122 -10 Z" fill="#3A2418" stroke={L} strokeWidth={9} strokeLinejoin="round" />
          {[-1, 1].map((sd) => (
            <g key={sd}>
              <rect x={sd * 44 - 26} y={-50} width={52} height={12} rx={6} fill="#3A2418" transform={`rotate(${sd * lerp(16, -6, feliz)} ${sd * 44} -44)`} />
              {feliz > 0.5 ? <path d={`M${sd * 44 - 20} -2 Q${sd * 44} -24 ${sd * 44 + 20} -2`} stroke={L} strokeWidth={9} fill="none" strokeLinecap="round" />
                : <g><ellipse cx={sd * 44} cy={-8} rx={18} ry={22} fill="#fff" stroke={L} strokeWidth={6} /><circle cx={sd * 44 - 8} cy={-8} r={10} fill={L} /></g>}
            </g>
          ))}
          <circle cx={-74} cy={36} r={18} fill="#E9735A" opacity={0.4} /><circle cx={74} cy={36} r={18} fill="#E9735A" opacity={0.4} />
          <path d={`M-36 56 Q0 ${56 + lerp(-20, 34, feliz)} 36 56`} stroke={L} strokeWidth={10} fill={feliz > 0.5 ? '#5B2A22' : 'none'} strokeLinecap="round" />
        </g>
        {brazoG(SI, bI, enI)}
        {brazoG(SD, bD, enD)}
      </g>
    </g>
  );
};

// ── Lista de la compra en su tablilla, colgada del asa
const Lista: React.FC<{x: number; y: number; t: number; r?: number}> = ({x, y, t, r = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${r})`}>
    <rect x={-250} y={-300} width={500} height={640} rx={26} fill="#000" opacity={0.15} transform="translate(14 16)" />
    <rect x={-250} y={-300} width={500} height={640} rx={26} fill="url(#etMadera)" stroke={L} strokeWidth={10} />
    <rect x={-210} y={-250} width={420} height={560} rx={10} fill={PAPEL} stroke={L} strokeWidth={6} />
    {Array.from({length: 6}, (_, i) => (
      <g key={i} transform={`translate(-170 ${-150 + i * 82})`}>
        <rect x={-22} y={-22} width={44} height={44} rx={8} fill="#fff" stroke={L} strokeWidth={5} />
        {i < 3 ? <path d="M-12 0 L-2 12 L16 -12" stroke={AC} strokeWidth={8} fill="none" strokeLinecap="round" strokeLinejoin="round" /> : null}
        <path d={`M44 4 q24 -14 48 0 t48 0 t48 0 ${i % 2 ? 't48 0 t48 0' : 't48 0'}`} stroke={i < 3 ? '#9AA6A0' : '#4F6A86'} strokeWidth={7} fill="none" strokeLinecap="round" />
      </g>
    ))}
    <rect x={-90} y={-330} width={180} height={66} rx={16} fill="url(#etMetal)" stroke={L} strokeWidth={8} />
    <circle cx={0} cy={-300} r={12} fill={L} />
  </g>
);

// ════════════════════════════════════════════════════════════════════════════════════════
// e0 · GANCHO: la pistola estampa «17» en el yogur, la etiqueta se despega y vuela a cámara, el carrito frena detrás
const TUB: P = {x: 540, y: 1200};
const TS = 1.75;
const IMP = 0.16;
const camGancho = (t: number) => {
  const atras = ease(prog(t, 1.75, 3.1)), g = golpe(t, IMP, 0.32);
  return {
    z: lerp(1.16, 1.1, prog(t, 0, 1.7)) * lerp(1, 0.8, atras),
    fx: lerp(560, 600, atras) + Math.sin(t * 60) * g * 8,
    fy: lerp(1085, 985, atras) + g * 10,
  };
};
const PlanoGancho: React.FC<{t: number; tS?: number; tF?: number}> = ({t, tS = 99, tF = 99}) => {
  const baja = easeIn(prog(t, -0.35, IMP)), sube = ease(prog(t, IMP + 0.16, IMP + 0.75));
  const g = golpe(t, IMP, 0.32);
  const S: P = {x: TUB.x - 96, y: TUB.y - 126};
  const gun = {x: S.x + 30 + sube * 760, y: S.y - 6 - lerp(320, 0, baja) - sube * 90, r: -12 + sube * 20};
  const gat = Math.max(golpe(t, IMP - 0.05, 0.3), 0);
  const cx = lerp(1500, 860, easeOut(prog(t, 0.0, 0.5)));
  const fr = golpe(t, 0.5, 0.6);
  const cam = camGancho(t);
  const luces = t < tS ? 1 : 1 + Math.floor((t - tS) / 0.06);
  const peel = ease(prog(t, 0.42, 0.8));
  const vuela = t >= 0.78;
  const salta = golpe(t, tF, 0.45);
  const brilla = prog(t, tF - 0.05, tF + 0.3);
  return (
    <Cam z={cam.z} fx={cam.fx} fy={cam.fy}>
      <Pasillo t={t} av={0.3 + t * 0.22} luces={luces} tono={2} />
      {/* el carrito llega desde la derecha y frena en seco */}
      {t > 0.05 && t < 1.1 ? Array.from({length: 4}, (_, i) => <line key={i} x1={cx + 120 + i * 22} x2={cx + 120 + i * 22 + (1 - prog(t, 0.5, 1.1)) * 300} y1={1598 + i * 9} y2={1598 + i * 9} stroke="#5A4A3A" strokeWidth={8} opacity={0.6 * (1 - prog(t, 0.5, 1.1))} strokeLinecap="round" />) : null}
      <Carro x={cx} y={1610} s={0.95} r={-8 * fr * Math.cos((t - 0.5) * 18)} voltea t={t * (t < 0.5 ? 1 : 0.2)} ang={-70}>
        <rect x={-150} y={-330} width={130} height={130} rx={14} fill={K.coral} stroke={L} strokeWidth={8} />
        <circle cx={60} cy={-270} r={70} fill="#7CC36A" stroke={L} strokeWidth={8} />
      </Carro>
      {fr > 0 ? Array.from({length: 7}, (_, i) => { const a = -Math.PI * (0.2 + i * 0.1), r0 = 40 + (1 - fr) * 120; return <line key={i} x1={cx - 190 + Math.cos(a) * r0} y1={1590 + Math.sin(a) * r0} x2={cx - 190 + Math.cos(a) * (r0 + 40)} y2={1590 + Math.sin(a) * (r0 + 40)} stroke={K.ambar} strokeWidth={8} strokeLinecap="round" opacity={fr} />; }) : null}
      {/* estante del primer plano */}
      <rect x={-400} y={1452} width={1880} height={64} fill="#D8DEE0" stroke={L} strokeWidth={10} />
      <rect x={-400} y={1516} width={1880} height={700} fill="#6FD6B8" stroke={L} strokeWidth={10} />
      {Array.from({length: 8}, (_, i) => <rect key={i} x={-300 + i * 230} y={1468} width={150} height={34} rx={6} fill={PAPEL} opacity={0.75} />)}
      {/* el bote, que se aplasta con el golpe */}
      <g transform={`translate(${TUB.x} ${TUB.y + 148 * TS}) scale(${1 + g * 0.05} ${1 - g * 0.07}) translate(0 ${-148 * TS - salta * 70})`}>
        <Yogur x={0} y={0} s={TS} />
        <rect x={20} y={-58} width={170} height={196} rx={10} fill="#E5ECEF" opacity={peel} />
        {!vuela ? (
          <g transform={`translate(22 40) rotate(${-peel * 26}) scale(${1 - peel * 0.25} 1) translate(-22 -40)`}>
            <Etiqueta x={105} y={40} s={0.32} />
          </g>
        ) : null}
        <Pegatina x={-96} y={-126} texto="17" k={prog(t, IMP, IMP + 0.2)} ts={104} r={-9} />
        {brilla > 0 && brilla < 1 ? Array.from({length: 8}, (_, i) => { const a = (i / 8) * Math.PI * 2; return <path key={i} d="M0 -18 L5 -5 L18 0 L5 5 L0 18 L-5 5 L-18 0 L-5 -5 Z" transform={`translate(${-96 + Math.cos(a) * (120 + brilla * 90)} ${-126 + Math.sin(a) * (90 + brilla * 70)}) scale(${1.4 * (1 - brilla)})`} fill="#fff" />; }) : null}
      </g>
      {g > 0 ? <circle cx={S.x} cy={S.y} r={60 + (1 - g) * 220} fill="none" stroke="#fff" strokeWidth={14} opacity={g} /> : null}
      {g > 0 ? Array.from({length: 10}, (_, i) => { const a = (i / 10) * Math.PI * 2, r0 = 110 + (1 - g) * 160; return <line key={i} x1={S.x + Math.cos(a) * r0} y1={S.y + Math.sin(a) * r0} x2={S.x + Math.cos(a) * (r0 + 60)} y2={S.y + Math.sin(a) * (r0 + 60)} stroke={K.ambar} strokeWidth={12} strokeLinecap="round" opacity={g} />; }) : null}
      {sube < 1 ? <Pistola x={gun.x} y={gun.y} r={gun.r} s={1.0} gat={gat} /> : null}
    </Cam>
  );
};
const EscGancho: React.FC<E> = ({t, c}) => {
  const tP = c('proteína'), tS = c('súper'), tF = c('fácil');
  const cam = camGancho(Math.min(t, 1.7));
  const ini: P = {x: 540 + (TUB.x + 105 - cam.fx) * cam.z, y: 960 + (TUB.y + 40 - cam.fy) * cam.z};
  const f = prog(t, 0.78, 1.65);
  const p = lerpP(ini, {x: 540, y: 1130}, easeOut(f));
  const sl = lerp(0.32 * cam.z, 2.15, easeIn(f));
  const o = 1 - prog(t, 1.38, 1.7);
  return (
    <>
      <EtDefs />
      <PlanoGancho t={t} tS={tS} tF={tF} />
      {t >= 0.78 && o > 0 ? (
        <g opacity={o}>
          <Etiqueta x={p.x + Math.sin(t * 9) * 10} y={p.y} s={sl} r={lerp(-12, 6, f) + Math.sin(t * 7) * 4} luz="prot" kLuz={prog(t, tP - 0.1, tP + 0.15)} />
        </g>
      ) : null}
      <rect width={1080} height={1920} fill="#fff" opacity={golpe(t, IMP, 0.16) * 0.45} />
    </>
  );
};

// e1 · GOLPE: los dos envases presumen igual de «PROTEÍNA»; la lupa baja a la etiqueta y uno despliega un acordeón de calorías
const EscPresumen: React.FC<E> = ({t, d, c}) => {
  const tG = c('gramos'), tPr = c('proteína'), tE = c('etiqueta'), tEn = c('engaña');
  const pulso = Math.max(golpe(t, tG, 0.35), golpe(t, tPr, 0.35));
  const igual = back(prog(t, tG + 0.1, tG + 0.35)) * (1 - prog(t, tE - 0.2, tE));
  const lupaIn = easeOut(prog(t, tE - 0.4, tE));
  const lupaX = lerp(300, 790, ease(prog(t, tE + 0.05, tEn - 0.05)));
  const lupa: P = {x: lerp(1250, lupaX, lupaIn), y: lerp(700, 1190, lupaIn) - lerp(0, 180, prog(t, tEn, tEn + 0.3))};
  const u = back(prog(t, tEn - 0.05, tEn + 0.4));
  const sacudida = golpe(t, tEn, 0.5);
  const fx = lerp(540, 640, ease(prog(t, tEn - 0.1, tEn + 0.4)));
  const fy = lerp(1000, 930, ease(prog(t, tEn - 0.1, tEn + 0.4)));
  const z = lerp(1.32, 1.0, easeOut(prog(t, 0, 0.7))) * lerp(1, 1.04, prog(t, 0.7, d));
  const NS = 6;
  return (
    <>
      <EtDefs />
      <Cam z={z} fx={fx + Math.sin(t * 70) * sacudida * 10} fy={fy}>
        <Pasillo t={t} av={1.4 + t * 0.06} tono={3} />
        <ellipse cx={540} cy={1060} rx={620} ry={420} fill="url(#etHalo)" opacity={0.35} />
        <rect x={-400} y={1340} width={1880} height={64} fill="#D8DEE0" stroke={L} strokeWidth={10} />
        <rect x={-400} y={1404} width={1880} height={700} fill="#FF9F7A" stroke={L} strokeWidth={10} />
        <Envase x={285} y={1110} tipo="tarro" t={t} pulso={pulso} s={1.12} />
        <Envase x={790} y={1110} tipo="caja" t={t} pulso={pulso} susto={ease(prog(t, tEn, tEn + 0.3))} s={1.12} />
        {igual > 0 ? (
          <g transform={`translate(540 1000) scale(${igual})`}>
            <circle r={62} fill={PAPEL} stroke={L} strokeWidth={8} />
            <rect x={-32} y={-20} width={64} height={13} rx={6} fill={L} /><rect x={-32} y={8} width={64} height={13} rx={6} fill={L} />
          </g>
        ) : null}
        {u > 0 ? (
          <g transform="translate(790 828)">
            {Array.from({length: NS}, (_, i) => {
              const h = 52 * u, y0 = -i * h, zz = (i % 2 ? 1 : -1) * 16 * u;
              return (
                <g key={i}>
                  <path d={`M${-150 + zz} ${y0} L${150 + zz} ${y0} L${150 - zz} ${y0 - h} L${-150 - zz} ${y0 - h} Z`} fill={i % 2 ? '#FFB4A2' : '#FF8A73'} stroke={L} strokeWidth={6} strokeLinejoin="round" />
                  {u > 0.6 ? <Txt x={100} y={y0 - h * 0.25} s={34} c={L} a="end">··</Txt> : null}
                </g>
              );
            })}
            <g transform={`translate(0 ${-NS * 52 * u - 40}) scale(${back(prog(t, tEn + 0.2, tEn + 0.45))})`}>
              <rect x={-90} y={-38} width={180} height={72} rx={36} fill={K.coral} stroke={L} strokeWidth={7} />
              <Txt x={0} y={14} s={44} c="#fff">kcal</Txt>
            </g>
          </g>
        ) : null}
        {lupaIn > 0 ? (
          <Lupa x={lupa.x} y={lupa.y} r={-10 + Math.sin(t * 3) * 5} s={1.05}>
            {[0, 1, 2].map((i) => <g key={i}><rect x={-80} y={-50 + i * 40} width={90} height={14} rx={7} fill="#7E8A84" /><Txt x={80} y={-34 + i * 40} s={40} c={L} a="end">··</Txt></g>)}
          </Lupa>
        ) : null}
      </Cam>
    </>
  );
};

// e2-e3 · PASO: la fila «Proteínas» salta a la cinta y le cae «×100»; luego «Energía (kcal)» se pone debajo de la raya y la caja imprime el tique
const EscCinta: React.FC<E> = ({t, d, c}) => {
  const tPr = c('proteína'), tCien = c('cien'), tMul = c('multiplícala'), tC2 = c('cien', 1);
  const tDiv = c('Divídela'), tCal = c('calorías'), tGr = c('gramos', 1);
  const e3 = t >= tDiv - 0.12;
  const kLuz = e3 ? prog(t, tDiv - 0.05, tDiv + 0.2) : prog(t, tPr - 0.05, tPr + 0.2);
  const k100 = Math.max(golpe(t, tCien, 0.6), golpe(t, tCal + 0.6, 0.6)) * 0.9;
  const j1 = prog(t, tCien + 0.25, tCien + 0.8);
  const ROWP: P = {x: 380, y: 1014}, ROWK: P = {x: 380, y: 710};
  const arriba = ease(prog(t, tDiv, tDiv + 0.35));
  const pPos: P = j1 < 1 ? {x: lerp(ROWP.x, 300, j1), y: lerp(ROWP.y, 1210, j1) - Math.sin(j1 * Math.PI) * 220} : {x: 300, y: lerp(1210, 1078, arriba)};
  const aterriza = golpe(t, tCien + 0.8, 0.3);
  const selloY = t < tC2 - 0.12 ? lerp(700, 1040, easeOut(prog(t, tMul - 0.3, tMul + 0.2))) + Math.sin(t * 6) * 8 : t < tC2 ? lerp(1040, 1162, easeIn(prog(t, tC2 - 0.12, tC2))) : lerp(1162, 700, ease(prog(t, tC2 + 0.25, tC2 + 0.7)));
  const tinta = prog(t, tC2, tC2 + 0.06);
  const bate = golpe(t, tC2, 0.3);
  const raya = ease(prog(t, tDiv + 0.15, tDiv + 0.45));
  const j2 = prog(t, tCal - 0.05, tCal + 0.45);
  const kPos: P = {x: lerp(ROWK.x, 300, j2), y: lerp(ROWK.y, 1210, j2) - Math.sin(j2 * Math.PI) * 260};
  const sl = ease(prog(t, tGr - 0.05, tGr + 0.4));
  const dx = sl * 560, oStack = 1 - prog(sl, 0.55, 0.95);
  const tk = easeOut(prog(t, tGr + 0.32, d - 0.05));
  const p1 = ease(prog(t, tCien + 0.2, tCien + 0.9)), p2 = ease(prog(t, tDiv - 0.15, tDiv + 0.4)), p3 = ease(prog(t, tGr - 0.1, tGr + 0.5));
  const z = lerp(lerp(lerp(1.14, 1.02, p1), 0.96, p2), 1.04, p3);
  const fx = lerp(lerp(lerp(400, 430, p1), 500, p2), 640, p3);
  const fy = lerp(lerp(lerp(790, 1030, p1), 930, p2), 905, p3) + bate * 8;
  return (
    <>
      <EtDefs />
      <Cam z={z} fx={fx} fy={fy}>
        <Pasillo t={t} av={2.6} tono={1} />
        <ellipse cx={420} cy={800} rx={440} ry={460} fill="url(#etHalo)" opacity={0.3} />
        {/* la cinta de caja */}
        <rect x={-400} y={1258} width={1180} height={48} fill="url(#etCinta)" stroke={L} strokeWidth={8} />
        {Array.from({length: 16}, (_, i) => <rect key={i} x={-400 + ((i * 80 + t * 160) % 1180)} y={1266} width={10} height={32} rx={4} fill="#8A989F" />)}
        <rect x={-400} y={1306} width={1180} height={120} fill="url(#etMetal)" stroke={L} strokeWidth={8} />
        <rect x={-400} y={1426} width={1180} height={700} fill="#FFB27A" stroke={L} strokeWidth={10} />
        {Array.from({length: 6}, (_, i) => <circle key={i} cx={-300 + i * 190} cy={1366} r={22} fill="#56676D" stroke={L} strokeWidth={6} />)}
        <Etiqueta x={380} y={760} s={1.0} r={-2 + Math.sin(t * 1.5) * 1} luz={e3 ? 'kcal' : 'prot'} kLuz={kLuz} k100={k100} />
        {/* la fracción que se arma sobre la cinta */}
        <g opacity={oStack} transform={`translate(${dx} 0)`}>
          {raya > 0 ? <rect x={300 - 270 * raya} y={1136} width={540 * raya} height={24} rx={12} fill={L} /> : null}
          {j2 > 0 ? <Bloque x={kPos.x} y={kPos.y} w={500} texto="CALORÍAS" borde={K.ambar} r={(1 - j2) * -14} s={lerp(0.7, 1, j2)} /> : null}
          {j1 > 0 ? (
            <Bloque x={pPos.x} y={pPos.y + aterriza * 6} w={500} texto="PROTEÍNA" tx={-92} r={(1 - j1) * 12} s={lerp(0.7, 1, j1)}>
              {tinta > 0 ? <g transform={`translate(150 4) rotate(-8) scale(${1 + bate * 0.3})`}><Txt x={0} y={22} s={74} c={K.coral}>×100</Txt></g> : null}
            </Bloque>
          ) : null}
        </g>
        {t > tMul - 0.35 && t < tC2 + 0.75 ? <SelloGoma x={450} y={selloY} r={Math.sin(t * 5) * 3 * (t < tC2 ? 1 : 0)} /> : null}
        {bate > 0 ? Array.from({length: 8}, (_, i) => { const a = Math.PI + (i / 7) * Math.PI, r0 = 140 + (1 - bate) * 120; return <line key={i} x1={450 + Math.cos(a) * r0} y1={1170 + Math.sin(a) * r0 * 0.5} x2={450 + Math.cos(a) * (r0 + 46)} y2={1170 + Math.sin(a) * (r0 + 46) * 0.5} stroke="#fff" strokeWidth={10} strokeLinecap="round" opacity={bate} />; }) : null}
        {/* la caja registradora imprime el tique */}
        {tk > 0 ? (
          <g transform={`translate(830 826) rotate(${Math.sin(t * 7) * 4 * tk})`}>
            <g transform={`translate(0 ${-330 * tk})`}>
              <Tique x={0} y={0} w={300} h={330} r={0}>
                <Txt x={0} y={78} s={46} c={L}>PROT ×100</Txt>
                <rect x={-110} y={104} width={220} height={12} rx={6} fill={L} />
                <Txt x={0} y={178} s={46} c={L}>KCAL</Txt>
                {[0, 1].map((i) => <rect key={i} x={-110} y={222 + i * 30} width={220 - i * 80} height={9} rx={4} fill="#B9C2BD" />)}
              </Tique>
            </g>
          </g>
        ) : null}
        <Registradora x={830} y={1050} t={t} cajon={ease(prog(t, tGr + 0.25, tGr + 0.45)) * (1 - ease(prog(t, tGr + 0.8, tGr + 1.1)))} pulso={golpe(t, tGr + 0.3, 0.3)} />
        <rect x={640} y={1258} width={60} height={168} fill="#FFB27A" stroke={L} strokeWidth={8} />
      </Cam>
    </>
  );
};

// Asa del carrito con cesta debajo (plano detalle de e4)
const Asa: React.FC<{t: number; y: number}> = ({t, y}) => (
  <g>
    <rect x={510} y={y - 70} width={60} height={80} fill="#56676D" stroke={L} strokeWidth={8} />
    <rect x={-200} y={y} width={1480} height={54} rx={27} fill="url(#etMetal)" stroke={L} strokeWidth={9} />
    {[90, 990].map((gx) => <rect key={gx} x={gx - 110} y={y - 10} width={220} height={74} rx={37} fill={AC} stroke={L} strokeWidth={9} />)}
    {[90, 990].map((gx) => Array.from({length: 5}, (_, i) => <line key={gx + '-' + i} x1={gx - 70 + i * 35} y1={y + 2} x2={gx - 70 + i * 35} y2={y + 52} stroke="#04A57B" strokeWidth={7} />))}
    <path d={`M-200 ${y + 120} L1280 ${y + 120} L1180 ${y + 760} L-100 ${y + 760} Z`} fill="#CFE3E6" fillOpacity={0.12} />
  </g>
);
const RejaCesta: React.FC<{y: number}> = ({y}) => (
  <g>
    {Array.from({length: 14}, (_, i) => <line key={i} x1={-200 + i * 114} y1={y + 120} x2={-100 + i * 98} y2={y + 760} stroke="#7FA0AA" strokeWidth={8} opacity={0.9} />)}
    {[0, 1, 2, 3].map((i) => <line key={i} x1={-200 + i * 25} y1={y + 120 + i * 160} x2={1280 - i * 25} y2={y + 120 + i * 160} stroke="#7FA0AA" strokeWidth={8} opacity={0.9} />)}
    <rect x={-220} y={y + 104} width={1520} height={34} rx={17} fill="#C9D8DC" stroke={L} strokeWidth={9} />
  </g>
);

// e4 · DATO: el proteinómetro del manillar; la aguja sube a «MÁS DE 10», se enciende la luz y el yogur salta solo al carrito
const EscVerde: React.FC<E> = ({t, d, c}) => {
  const tM = c('Más'), tD = c('diez'), tMu = c('mucha'), tPo = c('pocas'), tCa = c('calorías');
  const ang = t < tM ? -76 + Math.sin(t * 8) * 3 : lerp(-76, 62, back(prog(t, tM, tD + 0.12))) + Math.sin(t * 11) * 3 * prog(t, tD, tD + 0.4);
  const luz = ease(prog(t, tMu - 0.12, tMu + 0.12));
  const q = prog(t, tPo - 0.4, tCa + 0.05);
  const prod: P = {x: lerp(1260, 560, q), y: lerp(1020, 1600, q) - Math.sin(q * Math.PI) * 520};
  const cae = golpe(t, tCa + 0.05, 0.4);
  const baja = ease(prog(t, tPo - 0.3, tCa + 0.3));
  const z = lerp(1.14, 1.0, easeOut(prog(t, 0, 0.6))) + golpe(t, tD + 0.12, 0.3) * 0.03;
  const fy = lerp(1000, 1190, baja) + cae * 12;
  const Y = 1370;
  return (
    <>
      <EtDefs />
      <Cam z={z} fx={540} fy={fy}>
        <Pasillo t={t} av={3.2 + t * 0.12} tono={2} />
        {luz > 0 ? <ellipse cx={540} cy={900} rx={700} ry={600} fill={AC} opacity={0.12 * luz} /> : null}
        <Asa t={t} y={Y} />
        {/* lo que ya hay en la cesta */}
        <g>
          <path d={`M60 ${Y + 260} q60 -120 140 -40 q40 60 -20 120 z`} fill="#7CC36A" stroke={L} strokeWidth={8} />
          <rect x={780} y={Y + 150} width={170} height={210} rx={16} fill={K.coral} stroke={L} strokeWidth={8} transform={`rotate(12 865 ${Y + 255})`} />
          <rect x={300} y={Y + 210} width={200} height={140} rx={60} fill={K.crema} stroke={L} strokeWidth={8} />
        </g>
        {q > 0 && q < 1 ? <Yogur x={prod.x} y={prod.y} s={0.62} r={(1 - q) * 300} /> : null}
        {q >= 1 ? <Yogur x={560} y={1600 - cae * 30} s={0.62} r={-6} /> : null}
        {q > 0.05 && q < 1 ? Array.from({length: 5}, (_, i) => { const qq = Math.max(0, q - i * 0.04); return <circle key={i} cx={lerp(1260, 560, qq)} cy={lerp(1020, 1600, qq) - Math.sin(qq * Math.PI) * 520} r={16 - i * 2.5} fill={AC} opacity={0.6 - i * 0.1} />; }) : null}
        <RejaCesta y={Y} />
        {cae > 0 ? Array.from({length: 6}, (_, i) => { const a = -Math.PI * (0.15 + i * 0.14), r0 = 110 + (1 - cae) * 120; return <line key={i} x1={560 + Math.cos(a) * r0} y1={1560 + Math.sin(a) * r0} x2={560 + Math.cos(a) * (r0 + 44)} y2={1560 + Math.sin(a) * (r0 + 44)} stroke={AC} strokeWidth={10} strokeLinecap="round" opacity={cae} />; }) : null}
        <Medidor x={540} y={1010} s={1.12} ang={ang} luz={luz} t={t} ls={50} />
      </Cam>
    </>
  );
};

// e5 · DATO: la aguja baja a «7–10» (el producto entra tranquilo) y luego a «MENOS DE 7»: la caja suelta casi todo fichas de otros colores
const FICHAS = [1, 2, 1, 1, 2, 0, 1, 2, 2, 1, 0, 1, 2, 1, 2, 1, 0, 2];
const EscZonas: React.FC<E> = ({t, d, c}) => {
  const tS = c('siete'), tDz = c('diez'), tEs = c('está'), tB = c('bien'), tMe = c('Menos'), tS2 = c('siete', 1), tCa = c('casi'), tTo = c('todo'), tOt = c('otras');
  const ang = t < tMe - 0.1 ? lerp(62, 2, back(prog(t, tS - 0.1, tDz + 0.1))) + Math.sin(t * 7) * 2 : lerp(2, -60, back(prog(t, tMe - 0.1, tS2 + 0.15))) + Math.sin(t * 7) * 2;
  const luz = t < tMe - 0.1 ? ease(prog(t, tEs - 0.15, tEs + 0.1)) : ease(prog(t, tS2, tS2 + 0.2));
  const bolsa = ease(prog(t, tB - 0.55, tB + 0.25));
  const p = ease(prog(t, tMe - 0.25, tMe + 0.55));
  const z = lerp(1.04, 0.98, p) * lerp(1, 1.03, prog(t, tCa, d));
  const fx = lerp(470, 640, p), fy = lerp(905, 1040, p), rot = lerp(-4, 3, p);
  const abre = back(prog(t, tCa - 0.1, tCa + 0.15));
  const BOX: P = {x: 820, y: 1210};
  const bum = golpe(t, tCa, 0.4);
  return (
    <>
      <EtDefs />
      <Cam z={z} fx={fx + Math.sin(t * 60) * bum * 8} fy={fy} rot={rot}>
        <Pasillo t={t} av={4.1 + t * 0.08} tono={4} />
        {/* cesta vista de lado, abajo */}
        <path d="M-120 1150 L760 1150 L700 1500 L-60 1500 Z" fill="#CFE3E6" fillOpacity={0.14} />
        {bolsa > 0 ? (
          <g transform={`translate(${lerp(-260, 300, bolsa)} ${1250 + Math.sin(bolsa * Math.PI) * -30}) rotate(${lerp(-20, 4, bolsa) + Math.sin(t * 3) * 2})`}>
            <path d="M-110 -120 Q-120 -150 -90 -150 L90 -150 Q120 -150 110 -120 L120 120 Q120 140 100 140 L-100 140 Q-120 140 -120 120 Z" fill="#C98A45" stroke={L} strokeWidth={9} strokeLinejoin="round" />
            <path d="M-100 -150 L-80 -176 L80 -176 L100 -150" fill="#A86E3A" stroke={L} strokeWidth={8} strokeLinejoin="round" />
            <rect x={-70} y={-40} width={140} height={100} rx={14} fill={PAPEL} stroke={L} strokeWidth={6} />
            {[0, 1].map((i) => <Txt key={i} x={44} y={2 + i * 38} s={32} c={L} a="end">··</Txt>)}
            {[0, 1].map((i) => <rect key={i} x={-56} y={-12 + i * 38} width={60} height={11} rx={5} fill="#9AA6A0" />)}
          </g>
        ) : null}
        {Array.from({length: 9}, (_, i) => <line key={i} x1={-120 + i * 110} y1={1150} x2={-60 + i * 95} y2={1500} stroke="#B8CCD1" strokeWidth={7} opacity={0.85} />)}
        <path d="M-120 1150 L760 1150 L700 1500 L-60 1500 Z" fill="none" stroke={L} strokeWidth={14} strokeLinejoin="round" />
        <path d="M-120 1150 L760 1150 L700 1500 L-60 1500 Z" fill="none" stroke="#C9D8DC" strokeWidth={6} strokeLinejoin="round" />
        {/* la caja que se abre */}
        <g transform={`translate(${BOX.x} ${BOX.y}) scale(${1 + bum * 0.06} ${1 - bum * 0.05})`}>
          <rect x={-130} y={-150} width={260} height={290} rx={10} fill="#5E9BFF" stroke={L} strokeWidth={10} />
          <rect x={-90} y={-60} width={180} height={130} rx={12} fill={PAPEL} stroke={L} strokeWidth={6} />
          {[0, 1, 2].map((i) => <g key={i}><rect x={-74} y={-42 + i * 38} width={80} height={11} rx={5} fill="#9AA6A0" /><Txt x={74} y={-28 + i * 38} s={30} c={L} a="end">··</Txt></g>)}
          <g transform={`translate(-130 -150) rotate(${-abre * 125})`}><rect x={0} y={-24} width={130} height={26} rx={6} fill="#A9CBFF" stroke={L} strokeWidth={8} /></g>
          <g transform={`translate(130 -150) rotate(${abre * 125})`}><rect x={-130} y={-24} width={130} height={26} rx={6} fill="#A9CBFF" stroke={L} strokeWidth={8} /></g>
          <path d="M-110 -130 L-110 120" stroke="#fff" strokeWidth={12} opacity={0.2} strokeLinecap="round" />
        </g>
        {FICHAS.map((tipo, i) => {
          const ts = tCa + i * 0.06, qq = prog(t, ts, ts + 0.55);
          if (qq <= 0) return null;
          const fin: P = tipo === 0 ? {x: 610 + (i % 3) * 30, y: 1190 + (i % 2) * 20} : {x: 520 + (i * 67) % 500, y: 1380 + ((i * 37) % 3) * 50};
          const pp: P = {x: lerp(BOX.x, fin.x, qq), y: lerp(BOX.y - 160, fin.y, qq) - Math.sin(qq * Math.PI) * (260 + rnd(i) * 160)};
          const bota = golpe(t, ts + 0.55, 0.25);
          const hop = tipo !== 0 ? golpe(t, tOt + (i % 5) * 0.05, 0.35) * 40 : 0;
          return <Ficha key={i} x={pp.x} y={pp.y - bota * 16 - hop} tipo={tipo} s={0.95} r={(1 - qq) * 400 + i * 20} />;
        })}
        <Chip x={640} y={1090} texto="PROTEÍNA" k={prog(t, tTo - 0.1, tTo + 0.15)} color={AC} s={1.1} />
        <Medidor x={430} y={780} s={0.9} ang={ang} luz={luz} t={t} ls={52} />
      </Cam>
    </>
  );
};

// e6 · DATO: la pistola estampa «17» en el yogur griego y «8,7» en el huevo; el proteinómetro marca verde y ámbar
const EscEjemplos: React.FC<E> = ({t, d, c}) => {
  const tY = c('yogur'), tDi = c('diecisiete'), tH = c('huevo'), tCa = c('casi');
  const entraY = back(prog(t, 0, 0.4)), entraH = back(prog(t, tH - 0.6, tH - 0.2));
  const YG: P = {x: 300, y: 1180}, HV: P = {x: 790, y: 1170};
  const SY: P = {x: YG.x - 10, y: YG.y - 40}, SH: P = {x: HV.x, y: HV.y - 10};
  const golY = golpe(t, tDi, 0.35), golH = golpe(t, tCa, 0.35);
  let gun: P, gat = 0;
  if (t < tDi) { const a = easeOut(prog(t, 0, tDi - 0.3)), b = easeIn(prog(t, tDi - 0.15, tDi)); gun = {x: lerp(1150, SY.x + 20, a), y: lerp(780, SY.y - 170, a) + b * 170}; gat = b; }
  else if (t < tCa) { const a = ease(prog(t, tDi + 0.2, tCa - 0.35)), up = ease(prog(t, tDi + 0.05, tDi + 0.3)), b = easeIn(prog(t, tCa - 0.15, tCa)); gun = {x: lerp(SY.x + 20, SH.x + 20, a), y: lerp(SY.y, SY.y - 170, up) + (SH.y - SY.y) * a + b * 170}; gat = b; }
  else { const a = ease(prog(t, tCa + 0.2, tCa + 0.7)); gun = {x: lerp(SH.x + 20, 1250, a), y: lerp(SH.y, SH.y - 160, a)}; }
  const ang = t < tDi + 0.25 ? -80 + Math.sin(t * 6) * 4 : t < tCa + 0.25 ? lerp(-80, 60, back(prog(t, tDi + 0.25, tDi + 0.6))) : lerp(60, 12, back(prog(t, tCa + 0.25, tCa + 0.6)));
  const luz = t < tDi + 0.5 ? 0 : t < tCa + 0.3 ? ease(prog(t, tDi + 0.5, tDi + 0.65)) * (1 - prog(t, tCa + 0.1, tCa + 0.25)) : ease(prog(t, tCa + 0.5, tCa + 0.65));
  const pan = ease(prog(t, tH - 0.35, tH + 0.2)), fin = ease(prog(t, tCa + 0.5, d));
  const z = lerp(lerp(1.12, 1.1, pan), 1.0, fin);
  const fx = lerp(lerp(380, 690, pan), 540, fin), fy = lerp(1060, 1010, fin) + (golY + golH) * 8;
  return (
    <>
      <EtDefs />
      <Cam z={z} fx={fx} fy={fy}>
        <Pasillo t={t} av={5 + t * 0.1} tono={3} />
        <rect x={-400} y={1338} width={1880} height={64} fill="#D8DEE0" stroke={L} strokeWidth={10} />
        <rect x={-400} y={1402} width={1880} height={700} fill="#FFC857" stroke={L} strokeWidth={10} />
        <g transform={`translate(${YG.x} ${YG.y + 150}) scale(${entraY * (1 + golY * 0.05)} ${entraY * (1 - golY * 0.07)}) translate(0 -150)`}>
          <Yogur x={0} y={0} s={1.3} />
          <Pegatina x={-10} y={-40} texto="17" k={prog(t, tDi, tDi + 0.2)} ts={104} r={-8} color={AC} />
        </g>
        {entraH > 0 ? (
          <g transform={`translate(${HV.x} ${HV.y + 160}) scale(${entraH * (1 + golH * 0.05)} ${entraH * (1 - golH * 0.07)}) translate(0 -160)`}>
            <path d="M-110 120 Q-110 190 0 190 Q110 190 110 120 Z" fill={K.crema} stroke={L} strokeWidth={9} />
            <rect x={-60} y={186} width={120} height={30} rx={8} fill={K.crema} stroke={L} strokeWidth={8} />
            <Huevo x={0} y={0} s={1.2} r={Math.sin(t * 3) * 3} />
            <Pegatina x={0} y={-10} texto="8,7" k={prog(t, tCa, tCa + 0.2)} ts={96} r={7} color={K.ambar} />
          </g>
        ) : null}
        {[golY, golH].map((g, i) => g > 0 ? <circle key={i} cx={i ? SH.x : SY.x} cy={i ? SH.y : SY.y} r={60 + (1 - g) * 200} fill="none" stroke="#fff" strokeWidth={12} opacity={g} /> : null)}
        <Medidor x={540} y={880} s={0.5} ang={ang} luz={luz} t={t} rotulos={false} />
        <Pistola x={gun.x} y={gun.y} r={-10 + Math.sin(t * 4) * 3} s={0.82} gat={gat} />
      </Cam>
      <g transform="translate(540 1500) scale(2.1)"><Fuente x={0} y={0} texto="USDA FoodData Central" k={prog(t, tY, tY + 0.3)} /></g>
    </>
  );
};

// Miniatura del gancho (para el reel que se envía y el avatar)
const MiniGancho: React.FC = () => (
  <g>
    <rect x={-90} y={-150} width={180} height={300} fill="#DDEEFB" />
    <Yogur x={0} y={60} s={0.4} />
    <Pegatina x={-18} y={20} texto="17" k={1} ts={40} r={-8} />
    <Pistola x={30} y={-20} s={0.22} r={-14} />
  </g>
);

// e7 · ENVÍA: Calu manda el reel por el pasillo a la vecina que lee la letra pequeña; sonríe y saca su etiquetadora
const EscEnvia: React.FC<E> = ({t, d, c, f}) => {
  const tMa = c('Mándaselo'), tLee = c('lee'), tCo = c('contigo');
  const t0 = tMa + 0.05, t1 = tMa + 0.95;
  const llega = t >= t1;
  const feliz = ease(prog(t, t1, t1 + 0.25));
  const saca = back(prog(t, tCo - 0.1, tCo + 0.25));
  const envia = ease(prog(t, 0, t0));
  const pan = ease(prog(t, t0, t1 + 0.2));
  const giraBote = Math.sin(t * 4) * 26 * (1 - feliz);
  return (
    <>
      <EtDefs />
      <Cam z={lerp(1.08, 1.02, pan)} fx={lerp(470, 600, pan)} fy={1080}>
        <Pasillo t={t} av={6 + t * 0.15} tono={1} />
        <g transform="translate(290 1620) scale(0.95)">
          <CaluCuerpo frame={f} manoD={{x: lerp(160, 120, envia), y: lerp(-470, -720, envia) + (llega ? 100 * ease(prog(t, t1, t1 + 0.4)) : 0)}} manoI={{x: -170 + Math.sin(t * 9) * 26 * feliz, y: lerp(-420, -760, feliz)}} boca={llega ? 'feliz' : 'sonrisa'} cejas={0.3 + feliz * 0.4} mira={{x: lerp(0.2, 1, pan), y: -0.1}} cabeza={lerp(0, 8, pan)} enManoD={<g transform="translate(0 -40)"><MovilMini id="etEnv" luz={golpe(t, t0, 0.4)} enviado={t > t0 + 0.1} s={1.35} r={-8}><MiniGancho /></MovilMini></g>} />
        </g>
        <Vecina x={800} y={1620} s={0.95} t={t} feliz={feliz} pI={{x: -150, y: -760}} pD={saca > 0 ? {x: 160, y: lerp(-470, -860, saca)} : {x: 170, y: -470}}
          enI={<g transform={`rotate(${giraBote})`}><rect x={-60} y={-110} width={120} height={150} rx={18} fill="#E8B04A" stroke={L} strokeWidth={8} /><rect x={-48} y={-140} width={96} height={36} rx={8} fill="#E8EEF2" stroke={L} strokeWidth={7} /><rect x={-40} y={-74} width={80} height={70} rx={8} fill={PAPEL} stroke={L} strokeWidth={5} /><Txt x={0} y={-30} s={26} c={L}>··</Txt></g>}
          enD={saca > 0 ? <g transform={`scale(${saca})`}><Pistola x={-20} y={-20} s={0.36} r={-24} gat={golpe(t, tCo + 0.4, 0.3)} /></g> : <g transform="rotate(10)"><MovilMini id="etVec" luz={golpe(t, t1, 0.5)} s={0.9} encendido={llega}>{llega ? <MiniGancho /> : null}</MovilMini></g>} />
        {!llega && t > 0.1 ? [0, 1, 2].map((i) => <Txt key={i} x={650 + i * 34} y={690 - i * 30 + Math.sin(t * 6 + i) * 8} s={52 + i * 8} c={K.ambar}>?</Txt>) : null}
        {saca > 0.5 ? <Pegatina x={1000} y={770} texto="✓" k={prog(t, tCo + 0.35, tCo + 0.55)} ts={70} color={AC} r={10} /> : null}
      </Cam>
      <EnvioVuela t={t} t0={t0} t1={t1} de={{x: 430, y: 880}} a={{x: 950, y: 1150}} alto={320} s0={0.9} s1={0.55} color={AC} rotulo="LEE ETIQUETAS" tRotulo={tLee} rotuloPos={{x: 540, y: 500}} rotuloColor={K.ambar} rotuloTinta={L}>
        <MiniReel id="etVuela" fondo="#DDEEFB"><MiniGancho /></MiniReel>
      </EnvioVuela>
    </>
  );
};

// e8 · REGLA: el tique con la fórmula se dobla y se sujeta con una pinza a la lista de la compra; el icono de guardar se llena
const EscGuarda: React.FC<E> = ({t, d, c}) => {
  const tGu = c('Guárdalo'), tCo = c('compra');
  const vuela = easeOut(prog(t, 0, 0.42));
  const dobla = ease(prog(t, 0.42, 0.68));
  const pinza = back(prog(t, 0.62, 0.82)), clac = golpe(t, 0.8, 0.3);
  const llena = ease(prog(t, tCo - 0.35, tCo + 0.15));
  const marca = back(prog(t, tGu - 0.05, tGu + 0.3));
  const TQ: P = {x: lerp(1250, 470, vuela), y: lerp(420, 760, vuela)};
  return (
    <>
      <EtDefs />
      <Cam z={lerp(1.16, 1.0, easeOut(prog(t, 0, 0.7)))} fx={540} fy={lerp(1000, 960, prog(t, 0, d))} rot={lerp(4, 0, easeOut(prog(t, 0, 0.7)))}>
        <Pasillo t={t} av={7 + t * 0.1} tono={4} />
        <rect x={-200} y={1380} width={1480} height={54} rx={27} fill="url(#etMetal)" stroke={L} strokeWidth={9} />
        <rect x={-200} y={1370} width={300} height={74} rx={37} fill={AC} stroke={L} strokeWidth={9} />
        <Lista x={470} y={1000} t={t} r={-3 + Math.sin(t * 2) * 1.5} />
        <g transform={`translate(${TQ.x} ${TQ.y}) rotate(${lerp(40, -6, vuela) + Math.sin(t * 5) * 2 * (1 - dobla)}) scale(1 ${lerp(1, 0.56, dobla)})`}>
          <Tique x={0} y={-150} w={320} h={300}>
            <Txt x={0} y={88} s={50} c={L}>PROT ×100</Txt>
            <rect x={-120} y={118} width={240} height={13} rx={6} fill={L} />
            <Txt x={0} y={200} s={50} c={L}>KCAL</Txt>
          </Tique>
          {dobla > 0 ? <rect x={-160} y={-6} width={320} height={8} fill="#B9C2BD" opacity={dobla} /> : null}
        </g>
        {pinza > 0 ? (
          <g transform={`translate(470 ${lerp(420, 640, pinza)}) rotate(${-6 + clac * 6}) scale(${1 + clac * 0.1})`}>
            <rect x={-34} y={-150} width={30} height={190} rx={10} fill="url(#etMadera)" stroke={L} strokeWidth={8} />
            <rect x={4} y={-150} width={30} height={190} rx={10} fill="url(#etMadera)" stroke={L} strokeWidth={8} />
            <circle cx={0} cy={-60} r={22} fill="#9DB0B6" stroke={L} strokeWidth={7} />
          </g>
        ) : null}
        {marca > 0 ? (
          <g transform={`translate(860 760) scale(${marca * (1 + golpe(t, tCo + 0.15, 0.35) * 0.15)}) rotate(6)`}>
            <clipPath id="etMarcaClip"><path d="M-90 -130 L90 -130 L90 140 L0 70 L-90 140 Z" /></clipPath>
            <path d="M-90 -130 L90 -130 L90 140 L0 70 L-90 140 Z" fill="#FFFDF6" />
            <g clipPath="url(#etMarcaClip)"><rect x={-100} y={140 - 280 * llena} width={200} height={300} fill={AC} /></g>
            <path d="M-90 -130 L90 -130 L90 140 L0 70 L-90 140 Z" fill="none" stroke={L} strokeWidth={12} strokeLinejoin="round" />
            <path d="M-90 -130 L90 -130 L90 140 L0 70 L-90 140 Z" fill="none" stroke={AC} strokeWidth={5} strokeLinejoin="round" opacity={0.7} />
          </g>
        ) : null}
      </Cam>
    </>
  );
};

// e9 · PROBLEMA: Calu en medio del pasillo, enredado en tiques, con una calculadora en cada mano; la cola de carritos espera
const TIRAS = [
  'M-60 -360 C-200 -300 -270 -160 -190 -70 S-330 40 -430 -10',
  'M60 -360 C200 -320 290 -180 210 -80 S370 20 440 -60',
  'M-40 -390 C-130 -510 -330 -470 -380 -660',
  'M40 -390 C170 -520 350 -500 360 -700',
  'M0 -380 C-30 -250 70 -130 -20 -20',
  'M-80 -400 C-260 -420 -300 -560 -200 -620 S-80 -560 -150 -480',
];
const EscLio: React.FC<E> = ({t, d, c, f}) => {
  const tCu = c('cuentas'), tPa = c('pasillo');
  const sh = Math.sin(t * 26) * 8;
  return (
    <>
      <EtDefs />
      <Cam z={lerp(1.0, 1.08, ease(prog(t, 0, d)))} fx={540} fy={lerp(1040, 1000, prog(t, 0, d))}>
        <Pasillo t={t} av={8.3} tono={2} />
        {[0.3, 0.37, 0.45, 0.55].map((s, i) => {
          const hop = golpe(t, tPa + (3 - i) * 0.07, 0.35);
          return (
            <g key={i}>
              <Carro x={540 + 560 * s} y={860 + 940 * s - hop * 50} s={s * 0.95} t={0} voltea r={Math.sin(t * 4 + i) * 2} ang={-60} />
              {hop > 0 ? [0, 1, 2].map((k) => <path key={k} d={`M${540 + 560 * s + 120 * s} ${860 + 940 * s - 560 * s} q${20 + k * 10} -${30 + k * 8} ${40 + k * 16} 0`} stroke={K.ambar} strokeWidth={6} fill="none" opacity={hop} strokeLinecap="round" />) : null}
            </g>
          );
        })}
        <g transform="translate(540 1640)">
          <CaluCuerpo frame={f} manoI={{x: -250 + sh, y: -580 + Math.cos(t * 13) * 14}} manoD={{x: 250 - sh, y: -600 + Math.sin(t * 11) * 14}} cejas={-0.9} boca="o" mira={{x: Math.sin(t * 5), y: -0.2}} cabeza={Math.sin(t * 5) * 6}
            enManoI={<g transform="translate(-10 -70)"><Calc t={t} i={0} s={1.05} r={-12} /></g>} enManoD={<g transform="translate(10 -70)"><Calc t={t} i={1} s={1.05} r={12} /></g>} />
          {TIRAS.map((dd, i) => {
            const k = clamp(ease(prog(t, 0.05 + i * 0.1, 0.8 + i * 0.1)) * 0.55 + ease(prog(t, tCu - 0.1 + i * 0.05, tCu + 0.6 + i * 0.05)) * 0.45);
            return (
              <g key={i}>
                <path d={dd} pathLength={1} stroke={L} strokeWidth={58} fill="none" strokeLinecap="round" strokeDasharray={`${k} 2`} />
                <path d={dd} pathLength={1} stroke={PAPEL} strokeWidth={44} fill="none" strokeLinecap="round" strokeDasharray={`${k} 2`} />
                <path d={dd} pathLength={1} stroke="#B9C2BD" strokeWidth={8} fill="none" strokeDasharray={`${k * 0.9} 2`} strokeDashoffset={-0.02} opacity={0.8} />
              </g>
            );
          })}
          {[0, 1].map((i) => { const q = ((t * 1.3 + i * 0.5) % 1); return <path key={i} d="M0 -16 C10 0 12 8 0 16 C-12 8 -10 0 0 -16 Z" transform={`translate(${i ? 120 : -130} ${-880 + q * 120}) scale(1.6)`} fill="#9ADCF5" stroke={L} strokeWidth={4} opacity={1 - q} />; })}
        </g>
      </Cam>
    </>
  );
};

// Iconos para la pantalla de la app
const IcoYogur: React.FC = () => <g><circle r={56} fill="#DDF3E6" stroke={L} strokeWidth={6} /><Yogur x={0} y={4} s={0.3} /></g>;
const IcoLentejas: React.FC = () => (
  <g>
    <circle r={56} fill="#FCEBD3" stroke={L} strokeWidth={6} />
    <path d="M-40 -4 L40 -4 Q36 34 0 36 Q-36 34 -40 -4 Z" fill="#fff" stroke={L} strokeWidth={5} />
    <ellipse cx={0} cy={-6} rx={38} ry={12} fill="#9A5A2A" stroke={L} strokeWidth={4} />
    {[-20, -6, 10, 22].map((x, i) => <circle key={i} cx={x} cy={-8 + (i % 2) * 4} r={4} fill="#C98A45" />)}
  </g>
);
const IcoHuevo: React.FC = () => <g><circle r={56} fill="#FFF4D6" stroke={L} strokeWidth={6} /><Huevo x={0} y={2} s={0.3} /></g>;

// e10 · CALURU: dentro del móvil, las comidas del día con su proteína y sus calorías; los tiques de Calu se enrollan y desaparecen
const ROLLOS = [{x: 120, y: 820, r: -18, l: 480}, {x: 970, y: 800, r: 14, l: 500}, {x: 90, y: 1120, r: -6, l: 460}, {x: 990, y: 1080, r: 8, l: 480}, {x: 230, y: 1500, r: -60, l: 420}, {x: 850, y: 1520, r: 62, l: 420}];
const EscApp: React.FC<E> = ({t, d, c}) => {
  const tCal = c('Caluru'), tPr = c('proteína'), tCa = c('calorías'), tCo = c('contadas');
  return (
    <>
      <EtDefs />
      <Cam z={lerp(1.05, 1.0, easeOut(prog(t, 0, 0.6)))} fx={540} fy={980}>
        <Pasillo t={t} av={9 + t * 0.1} tono={1} />
        <ellipse cx={540} cy={1000} rx={560} ry={700} fill={AC} opacity={0.08 + golpe(t, tCo, 0.6) * 0.15} />
        {ROLLOS.map((ro, i) => {
          const k = ease(prog(t, 0.1 + i * 0.22, 0.75 + i * 0.22)), o = 1 - prog(t, 0.75 + i * 0.22, 0.95 + i * 0.22);
          if (o <= 0) { const pf = golpe(t, 0.95 + i * 0.22, 0.3); return pf > 0 ? <circle key={i} cx={ro.x} cy={ro.y} r={30 + (1 - pf) * 60} fill="none" stroke={AC} strokeWidth={8} opacity={pf} /> : null; }
          const len = ro.l * (1 - k), rr = 22 + k * 22;
          return (
            <g key={i} transform={`translate(${ro.x} ${ro.y}) rotate(${ro.r}) scale(${o})`} opacity={o}>
              <rect x={-36} y={-len / 2} width={72} height={len} fill={PAPEL} stroke={L} strokeWidth={6} />
              {Array.from({length: Math.floor(len / 40)}, (_, j) => <rect key={j} x={-22} y={-len / 2 + 14 + j * 40} width={44 - (j % 2) * 14} height={8} rx={4} fill="#B9C2BD" />)}
              <g transform={`translate(0 ${len / 2}) rotate(${k * 720})`}>
                <circle r={rr} fill={PAPEL} stroke={L} strokeWidth={6} />
                <path d={`M0 0 m${-rr * 0.6} 0 a${rr * 0.6} ${rr * 0.6} 0 1 1 ${rr * 1.2} 0`} stroke="#B9C2BD" strokeWidth={5} fill="none" />
              </g>
            </g>
          );
        })}
        <Movil id="etApp" x={540} y={1000} s={0.95} r={lerp(-4, 0, easeOut(prog(t, 0, 0.5)))} entra={1} seccion="Hoy" latido={golpe(t, tCal, 0.4)} brillo={golpe(t, tCo, 0.6)}>
          <PantallaMacros t={t} tItems={-0.25} tBarras={tCa} sello="Ya contadas" tSello={tCo}
            comidas={[
              {momento: 'Desayuno', nombre: 'Yogur griego', icono: <IcoYogur />, kcal: 'kcal ✓', prot: 'prot ✓'},
              {momento: 'Comida', nombre: 'Lentejas', icono: <IcoLentejas />, kcal: 'kcal ✓', prot: 'prot ✓'},
              {momento: 'Cena', nombre: 'Tortilla', icono: <IcoHuevo />, kcal: 'kcal ✓', prot: 'prot ✓'},
            ]}
            barras={[{etiqueta: 'Proteína', valor: '✓', k: 0.85, color: AC}, {etiqueta: 'Calorías', valor: '✓', k: 0.62, color: K.ambar}]} />
          {[0, 1, 2].map((i) => { const g = golpe(t, tPr + i * 0.16, 0.35); return g > 0 ? <circle key={i} cx={240} cy={-274 + i * 180} r={40 + (1 - g) * 50} fill="none" stroke={AC} strokeWidth={7} opacity={g} /> : null; })}
        </Movil>
      </Cam>
    </>
  );
};

// e11 · CTA: «APP» estampado por la etiquetadora dentro del comentario; llega Caluru; al final vuelve el primer plano
const EscCTA: React.FC<E> = ({t, d, c}) => {
  const tCo = c('comenta'), tA = c('APP'), tEn = c('envío');
  const sh = 0.35;
  const sale = ease(prog(t, 0.08, 0.6));
  const pulso = golpe(t, 0, 0.3) * 0.15 + golpe(t, tA, 0.35) * 0.14;
  const lazo = prog(t, d - 0.5, d - 0.36);
  return (
    <>
      <EtDefs />
      <Cam z={lerp(1.06, 1.0, easeOut(prog(t, 0, 0.6)))} fx={540} fy={960}>
        <Pasillo t={t} av={10 + t * 0.12} tono={0} />
        <rect x={-400} y={1452} width={1880} height={64} fill="#D8DEE0" stroke={L} strokeWidth={10} />
        <rect x={-400} y={1516} width={1880} height={700} fill="#6FD6B8" stroke={L} strokeWidth={10} />
        <Yogur x={190} y={1300} s={0.95} r={-5} />
        <Pegatina x={180} y={1268} texto="17" k={1} ts={70} r={-8} color={AC} />
        <Carro x={900} y={1470} s={0.62} voltea t={0} ang={62} luz={1} />
      </Cam>
      <ComentarioAPP t={t + sh} tCom={tCo + sh} tApp={-1} tEnv={tEn + sh} avatar={<g transform="scale(0.9)"><Yogur x={0} y={6} s={0.34} /></g>} y={760} escribe={false} tema="claro" acento={AC} cola tarjetaPos={{x: 560, y: 1190}} tarjetaSub="enlace enviado ✓" />
      <g transform={`translate(560 768) scale(${1 + pulso})`}>
        <Pegatina x={0} y={0} texto="APP" k={1} ts={132} r={-4} color={K.ambar} />
      </g>
      {golpe(t, tA, 0.4) > 0 ? <circle cx={560} cy={768} r={150 + (1 - golpe(t, tA, 0.4)) * 160} fill="none" stroke={AC} strokeWidth={12} opacity={golpe(t, tA, 0.4)} /> : null}
      {sale < 1 ? <Pistola x={640 + sale * 700} y={690 - sale * 60} r={-10 + sale * 25} s={0.58} gat={golpe(t, 0, 0.25)} /> : null}
      {golpe(t, 0, 0.3) > 0 ? <circle cx={600} cy={700} r={80 + (1 - golpe(t, 0, 0.3)) * 200} fill="none" stroke="#fff" strokeWidth={12} opacity={golpe(t, 0, 0.3)} /> : null}
      <Confeti t={t} t0={tEn + 0.2} y0={460} alto={1000} colores={[AC, K.ambar, K.coral, '#fff']} semilla={4} />
      {lazo > 0 ? (
        <g opacity={lazo}>
          <PlanoGancho t={lerp(-0.45, -0.03, prog(t, d - 0.5, d))} />
        </g>
      ) : null}
    </>
  );
};

export const tramos: Tramo[] = [
  {de: 0, a: 0, C: EscGancho},
  {de: 1, a: 1, C: EscPresumen},
  {de: 2, a: 3, C: EscCinta},
  {de: 4, a: 4, C: EscVerde},
  {de: 5, a: 5, C: EscZonas},
  {de: 6, a: 6, C: EscEjemplos},
  {de: 7, a: 7, C: EscEnvia},
  {de: 8, a: 8, C: EscGuarda},
  {de: 9, a: 9, C: EscLio},
  {de: 10, a: 10, C: EscApp},
  {de: 11, a: 11, C: EscCTA},
];
