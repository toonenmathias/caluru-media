import React from 'react';
import {Cam, Txt, Fuente, back, clamp, ease, easeIn, easeOut, golpe, lerp, prog, rnd, E, P, Tramo} from '../base';
import {LuzDefs, Vol, Sombra, Vaho, Vin, Cara, Rot, Boca} from '../luz';
import {Movil, PantallaLista, TarjetaCaluru} from '../kit';

// ═══════════ utilidades ═══════════
const hx = (c: string) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
const mix = (a: string, b: string, k: number) => {
  const A = hx(a), B = hx(b), q = clamp(k);
  return '#' + A.map((v, i) => Math.round(lerp(v, B[i], q)).toString(16).padStart(2, '0')).join('');
};
// Cámara del reel: baja todo el encuadre para llenar el tercio inferior
const CamB: React.FC<{z: number; fx: number; fy: number; rot?: number; children: React.ReactNode}> = ({z, fx, fy, rot = 0, children}) => <Cam z={z} fx={fx} fy={fy - 130} rot={rot}>{children}</Cam>;
const tiembla =(t: number, k: number, f = 41) => ({x: Math.sin(t * f) * 14 * k, y: Math.cos(t * f * 1.3) * 10 * k});

// ═══════════ defs del reel ═══════════
const MisDefs: React.FC = () => (
  <defs>
    <Vol id="fpCarne" b={14} s="#4A0810" so={0.5} lo={0.45} e={0.6} ex={28} tex={['0.035', 2.4]} />
    <Vol id="fpMetal" b={8} s="#000000" so={0.6} lo={0.28} e={0.8} ex={40} />
    <Vol id="fpPapel" b={6} s="#9A8A70" so={0.35} lo={0.7} e={0.2} ex={12} tex={['0.06', 1.6]} />
    <Vol id="fpPiel" b={14} s="#8A4A2A" so={0.4} lo={0.4} e={0.3} ex={20} />
    <Vol id="fpVidrio" b={10} s="#3A5A70" so={0.3} lo={0.7} e={0.9} ex={50} />
    <Vol id="fpTela" b={12} s="#0A1420" so={0.5} lo={0.25} e={0.15} ex={10} />
    <Vol id="fpLoza" b={10} s="#7A8088" so={0.35} lo={0.8} e={0.7} ex={40} />
    <filter id="fpNeon" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="9" result="b" /><feMerge><feMergeNode in="b" /><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge></filter>
    <radialGradient id="fpGota" cx="36%" cy="40%" r="75%"><stop offset="0" stopColor="#F2FCFF" /><stop offset="0.45" stopColor="#9ED9F6" /><stop offset="1" stopColor="#2F86C6" /></radialGradient>
    <radialGradient id="fpAceite" cx="40%" cy="40%" r="70%"><stop offset="0" stopColor="#D9A846" /><stop offset="0.45" stopColor="#6A4818" /><stop offset="1" stopColor="#1A1210" /></radialGradient>
    <linearGradient id="fpLlama" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stopColor="#FFE680" /><stop offset="0.35" stopColor="#FFA02A" /><stop offset="0.8" stopColor="#FF4A12" /><stop offset="1" stopColor="#E0200A" stopOpacity="0.2" /></linearGradient>
    <linearGradient id="fpNoche" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0C0406" /><stop offset="0.5" stopColor="#2A0C0E" /><stop offset="1" stopColor="#140606" /></linearGradient>
    <linearGradient id="fpPlancha" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3A3330" /><stop offset="0.2" stopColor="#1C1816" /><stop offset="1" stopColor="#080606" /></linearGradient>
    <linearGradient id="fpMerc" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#8E0E16" /><stop offset="0.4" stopColor="#FF4A4A" /><stop offset="1" stopColor="#A0121C" /></linearGradient>
    <linearGradient id="fpAzul" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#7FD4FF" /><stop offset="1" stopColor="#1E6AB8" /></linearGradient>
    <radialGradient id="fpVapor" cx="50%" cy="50%" r="50%"><stop offset="0" stopColor="#FFFFFF" stopOpacity="0.95" /><stop offset="0.6" stopColor="#F2EEF0" stopOpacity="0.7" /><stop offset="1" stopColor="#E8E0E4" stopOpacity="0" /></radialGradient>
    <radialGradient id="fpNube" cx="50%" cy="50%" r="50%"><stop offset="0" stopColor="#8E1A20" stopOpacity="0.95" /><stop offset="0.7" stopColor="#5A0C12" stopOpacity="0.8" /><stop offset="1" stopColor="#3A060A" stopOpacity="0" /></radialGradient>
    <radialGradient id="fpRojoLuz" cx="50%" cy="50%" r="50%"><stop offset="0" stopColor="#FF2A3A" stopOpacity="0.55" /><stop offset="1" stopColor="#FF2A3A" stopOpacity="0" /></radialGradient>
    <radialGradient id="fpAmbarLuz" cx="50%" cy="50%" r="50%"><stop offset="0" stopColor="#FFB040" stopOpacity="0.6" /><stop offset="1" stopColor="#FFB040" stopOpacity="0" /></radialGradient>
    <radialGradient id="fpCalido" cx="50%" cy="50%" r="50%"><stop offset="0" stopColor="#FFD89A" stopOpacity="0.7" /><stop offset="1" stopColor="#FFD89A" stopOpacity="0" /></radialGradient>
    <radialGradient id="fpBrasa" cx="50%" cy="50%" r="50%"><stop offset="0" stopColor="#FFE080" /><stop offset="0.4" stopColor="#FF7A1A" /><stop offset="1" stopColor="#FF3A0A" stopOpacity="0" /></radialGradient>
    <radialGradient id="fpJugo" cx="50%" cy="50%" r="50%"><stop offset="0" stopColor="#C9888A" stopOpacity="0.85" /><stop offset="0.8" stopColor="#A86068" stopOpacity="0.7" /><stop offset="1" stopColor="#8A4A50" stopOpacity="0" /></radialGradient>
    <linearGradient id="fpMadera" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#D9A060" /><stop offset="1" stopColor="#8E5428" /></linearGradient>
    <linearGradient id="fpRollo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFFFFF" /><stop offset="0.5" stopColor="#F2EEE6" /><stop offset="1" stopColor="#BDB4A6" /></linearGradient>
    <linearGradient id="fpCuchillo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#F4F8FA" /><stop offset="1" stopColor="#8A969C" /></linearGradient>
    <linearGradient id="fpHueso" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#F4E8D4" /><stop offset="1" stopColor="#D8C2A2" /></linearGradient>
    <radialGradient id="fpLimon" cx="36%" cy="30%" r="75%"><stop offset="0" stopColor="#FFF6A0" /><stop offset="0.6" stopColor="#F6D12A" /><stop offset="1" stopColor="#C49A10" /></radialGradient>
    <radialGradient id="fpAjo" cx="36%" cy="30%" r="75%"><stop offset="0" stopColor="#FFFFFF" /><stop offset="0.6" stopColor="#F1E6DA" /><stop offset="1" stopColor="#C8B09A" /></radialGradient>
  </defs>
);

// ═══════════ piezas ═══════════
// Filete visto desde arriba (persp 0) o en perspectiva baja (persp 1). gris: se cuece pálido · oro: costra dorada · moja: superficie mojada · brillo: destello que cruza (0→1)
const FIL = 'M-232 -40 C-236 -128 -120 -168 -10 -158 C110 -150 236 -118 244 -6 C252 100 160 152 30 150 C-110 150 -228 110 -232 -40 Z';
const GRASA = 'M-218 -92 C-192 -146 -100 -164 -10 -156 C100 -148 200 -124 232 -62';
const MANCHAS = ['M-160 -30 q40 -22 82 8 t92 -12', 'M-70 70 q50 22 112 -8', 'M60 -96 q30 30 92 18', 'M-190 40 q30 -10 50 20', 'M120 40 q40 -10 70 30'];
const POSG: P[] = [{x: -186, y: -14}, {x: -128, y: -104}, {x: -10, y: -126}, {x: 110, y: -112}, {x: 196, y: -44}, {x: 196, y: 54}, {x: 110, y: 112}, {x: -140, y: 92}];
type FP = {id: string; t: number; x: number; y: number; s?: number; r?: number; gris?: number; oro?: number; moja?: number; brillo?: number; persp?: number; boca?: Boca; mx?: number; my?: number; cara?: boolean; cs?: number; sq?: number};
const Filete: React.FC<FP> = ({id, t, x, y, s = 1, r = 0, gris = 0, oro = 0, moja = 0, brillo = -1, persp = 0, boca = 'feliz', mx = 0, my = 0, cara = true, cs = 0.72, sq = 0}) => {
  const c0 = mix(mix('#F2646C', '#DDB8AE', gris), '#F0B060', oro), c1 = mix(mix('#C42A36', '#B0928A', gris), '#B0602A', oro), c2 = mix(mix('#7E1420', '#6E5A55', gris), '#5A280C', oro);
  const gr = mix(mix('#FFF1E4', '#ECE2DA', gris), '#F6CF8A', oro), ve = mix('#FFD2CC', '#EAD8D0', gris);
  const sy = lerp(1, 0.5, persp), th = persp * 40;
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s * (1 + sq * 0.1)} ${s * (1 - sq * 0.1)})`}>
      <defs>
        <radialGradient id={`fpF${id}`} cx="40%" cy="35%" r="75%"><stop offset="0" stopColor={c0} /><stop offset="0.6" stopColor={c1} /><stop offset="1" stopColor={c2} /></radialGradient>
        <clipPath id={`fpC${id}`}><path d={FIL} /></clipPath>
      </defs>
      <g transform={`scale(1 ${sy})`}>
        {th > 0 ? <path d={FIL} transform={`translate(0 ${th / sy})`} fill={c2} /> : null}
        {th > 0 ? <path d={FIL} transform={`translate(0 ${th / sy})`} fill={oro > 0 ? '#3A1606' : '#5A0C14'} opacity={0.5} /> : null}
        <g filter="url(#fpCarne)">
          <path d={FIL} fill={`url(#fpF${id})`} />
          <path d={GRASA} stroke={gr} strokeWidth={30} fill="none" strokeLinecap="round" />
        </g>
        <g clipPath={`url(#fpC${id})`}>
          {MANCHAS.map((m, i) => <path key={i} d={m} stroke={ve} strokeWidth={7} fill="none" strokeLinecap="round" opacity={0.5 * (1 - oro)} />)}
          {oro > 0 ? Array.from({length: 34}, (_, i) => <ellipse key={i} cx={(rnd(i, 3) - 0.5) * 440} cy={(rnd(i, 4) - 0.5) * 270} rx={8 + rnd(i, 5) * 22} ry={5 + rnd(i, 6) * 10} fill={i % 3 ? '#6A2A08' : '#FFD27A'} opacity={oro * (i % 3 ? 0.45 : 0.35)} />) : null}
          {oro > 0 ? <path d={FIL} fill="none" stroke="#4A1C06" strokeWidth={36} opacity={oro * 0.55} /> : null}
          {moja > 0 ? <path d="M-170 -70 C-80 -120 60 -120 150 -80" stroke="#fff" strokeWidth={14} fill="none" strokeLinecap="round" opacity={0.55 * moja} /> : null}
          {moja > 0 ? <path d="M-120 40 C-40 10 60 20 130 50" stroke="#fff" strokeWidth={8} fill="none" strokeLinecap="round" opacity={0.4 * moja} /> : null}
          {moja > 0 ? Array.from({length: 18}, (_, i) => (
            <g key={i} opacity={moja}>
              <ellipse cx={(rnd(i, 7) - 0.5) * 420} cy={(rnd(i, 8) - 0.5) * 250} rx={7 + rnd(i, 9) * 8} ry={5 + rnd(i, 9) * 6} fill="#BFE8FF" opacity={0.6} />
              <circle cx={(rnd(i, 7) - 0.5) * 420 - 3} cy={(rnd(i, 8) - 0.5) * 250 - 3} r={3} fill="#fff" />
            </g>
          )) : null}
          {brillo >= 0 && brillo <= 1 ? <rect x={lerp(-420, 300, brillo)} y={-200} width={120} height={400} fill="#fff" opacity={0.55} transform={`skewX(-25)`} /> : null}
        </g>
      </g>
      {cara ? <Cara t={t} x={0} y={-14 * sy} s={cs} mx={mx} my={my} boca={boca} /> : null}
    </g>
  );
};

// Filete visto de lado y partido (sección): fibras, capa de grasa, banda cocida abajo, agua dentro (agua = nivel 0..1)
type LP = {id: string; t: number; x: number; y: number; w: number; h: number; gris?: number; oro?: number; oroArriba?: number; agua?: number; cara?: boolean; boca?: Boca; mx?: number; my?: number; cs?: number; sq?: number};
const Lado: React.FC<LP> = ({id, t, x, y, w, h, gris = 0, oro = 0, oroArriba = 0, agua = 0, cara = true, boca = 'feliz', mx = 0, my = 0, cs = 0.8, sq = 0}) => {
  const c0 = mix('#E8505A', '#D4B2A8', gris), c1 = mix('#B0202E', '#A88A82', gris);
  const rx = Math.min(h * 0.3, 80);
  return (
    <g transform={`translate(${x} ${y}) scale(${1 + sq * 0.06} ${1 - sq * 0.06})`}>
      <defs>
        <linearGradient id={`fpLg${id}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={c0} /><stop offset="0.5" stopColor={c1} /><stop offset="1" stopColor={c0} /></linearGradient>
        <clipPath id={`fpLc${id}`}><rect x={-w / 2} y={-h / 2} width={w} height={h} rx={rx} /></clipPath>
      </defs>
      <g filter="url(#fpCarne)"><rect x={-w / 2} y={-h / 2} width={w} height={h} rx={rx} fill={`url(#fpLg${id})`} /></g>
      <g clipPath={`url(#fpLc${id})`}>
        <rect x={-w / 2} y={-h / 2} width={46} height={h} fill={mix('#FFF0E2', '#EADFD6', gris)} opacity={0.95} />
        {Array.from({length: Math.round(h / 34)}, (_, i) => {
          const yy = -h / 2 + 20 + i * 34;
          return <path key={i} d={`M${-w / 2 + 50} ${yy} q${w * 0.12} ${-10 + 6 * Math.sin(t * 2 + i)} ${w * 0.25} 0 t${w * 0.25} 0 t${w * 0.25} 0 t${w * 0.25} 0`} stroke={mix('#FF9AA0', '#E2CCC6', gris)} strokeWidth={5} fill="none" opacity={0.45} />;
        })}
        {gris > 0 ? <rect x={-w / 2} y={h / 2 - gris * h * 0.32} width={w} height={h} fill="#B8A098" opacity={0.85} /> : null}
        {oro > 0 ? <rect x={-w / 2} y={h / 2 - oro * 46} width={w} height={60} fill="#6A2E0C" /> : null}
        {oro > 0 ? <rect x={-w / 2} y={h / 2 - oro * 46} width={w} height={10} fill="#E8A050" opacity={0.85} /> : null}
        {oroArriba > 0 ? <rect x={-w / 2} y={-h / 2 - 10} width={w} height={10 + oroArriba * 46} fill="#6A2E0C" /> : null}
        {oroArriba > 0 ? <rect x={-w / 2} y={-h / 2 + oroArriba * 46 - 10} width={w} height={10} fill="#E8A050" opacity={0.85} /> : null}
        {agua > 0 ? (
          <g>
            <path d={`M${-w / 2} ${h / 2 - agua * h} ${Array.from({length: 13}, (_, i) => `L${-w / 2 + (w * i) / 12} ${h / 2 - agua * h + Math.sin(t * 4 + i) * 8}`).join(' ')} L${w / 2} ${h / 2} L${-w / 2} ${h / 2} Z`} fill="url(#fpAzul)" opacity={0.62} />
            <path d={`M${-w / 2} ${h / 2 - agua * h} ${Array.from({length: 13}, (_, i) => `L${-w / 2 + (w * i) / 12} ${h / 2 - agua * h + Math.sin(t * 4 + i) * 8}`).join(' ')}`} stroke="#DFF6FF" strokeWidth={8} fill="none" />
          </g>
        ) : null}
      </g>
      {cara ? <Cara t={t} x={0} y={-h * 0.12} s={cs} mx={mx} my={my} boca={boca} /> : null}
    </g>
  );
};

// Gotita de agua con carita y bracitos (brazos 0 abajo → 1 arriba)
const GOTA = 'M0 -62 C20 -32 44 -6 44 20 C44 46 24 62 0 62 C-24 62 -44 46 -44 20 C-44 -6 -20 -32 0 -62 Z';
const Gotita: React.FC<{t: number; x: number; y: number; s?: number; r?: number; boca?: Boca; mx?: number; my?: number; brazos?: number; o?: number; i?: number}> = ({t, x, y, s = 1, r = 0, boca = 'feliz', mx = 0, my = 0, brazos = 0, o = 1, i = 0}) => {
  if (s <= 0.01 || o <= 0) return null;
  const b = brazos + Math.sin(t * 9 + i) * 0.12 * brazos;
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} opacity={o}>
      {[-1, 1].map((l) => <path key={l} d={`M${l * 38} 24 Q${l * 62} ${24 - b * 10} ${l * 66} ${30 - b * 56}`} stroke="#3E9AD8" strokeWidth={9} fill="none" strokeLinecap="round" />)}
      <path d={GOTA} fill="url(#fpGota)" />
      <path d={GOTA} fill="none" stroke="#2878B4" strokeWidth={3} opacity={0.5} />
      <path d="M-22 -8 C-26 6 -24 20 -18 28" stroke="#fff" strokeWidth={8} fill="none" strokeLinecap="round" opacity={0.85} />
      <Cara t={t + i * 0.37} x={0} y={14} s={0.24} mx={mx} my={my} boca={boca} />
    </g>
  );
};

// Sartén en perspectiva (x,y = centro de la superficie de cocinar)
const Sarten: React.FC<{x: number; y: number; s?: number; m?: number; children?: React.ReactNode}> = ({x, y, s = 1, m = 1, children}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <g filter="url(#fpMetal)">
      <path d={`M${m * 236} -6 L${m * 480} -40 Q${m * 500} -28 ${m * 486} -8 L${m * 240} 26 Z`} fill="#2E2A2A" />
      <path d="M-252 0 L-228 64 Q0 118 228 64 L252 0 Z" fill="#2A2626" />
      <ellipse rx={252} ry={74} fill="#1A1717" />
    </g>
    <ellipse rx={230} ry={60} fill="url(#fpAceite)" />
    <ellipse cx={-60} cy={-18} rx={90} ry={14} fill="#FFE3A0" opacity={0.25} />
    <ellipse rx={252} ry={74} fill="none" stroke="#6A6262" strokeWidth={5} />
    {children}
  </g>
);

// Sartén vista desde arriba (círculo)
const SartenArriba: React.FC<{x: number; y: number; s?: number; rm?: number; children?: React.ReactNode}> = ({x, y, s = 1, rm = 135, children}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <g filter="url(#fpMetal)">
      <rect x={380} y={-34} width={420} height={68} rx={30} fill="#2E2A2A" transform={`rotate(${rm})`} />
      <circle r={420} fill="#2A2626" />
    </g>
    <circle r={380} fill="url(#fpAceite)" />
    <circle r={420} fill="none" stroke="#6A6262" strokeWidth={8} />
    <ellipse cx={-150} cy={-170} rx={120} ry={40} fill="#FFE8B0" opacity={0.18} transform="rotate(-35 -150 -170)" />
    {children}
  </g>
);

// Llamas del fogón
const Llamas: React.FC<{t: number; x: number; y: number; w: number; n?: number; h?: number}> = ({t, x, y, w, n = 7, h = 1}) => (
  <g>
    <ellipse cx={x} cy={y - 20} rx={w * 0.62} ry={70 * h} fill="url(#fpAmbarLuz)" />
    {Array.from({length: n}, (_, i) => {
      const px = x - w / 2 + (w * (i + 0.5)) / n, hh = (100 + 45 * Math.sin(t * 9 + i * 1.7)) * h, sw = Math.sin(t * 7 + i) * 12;
      return (
        <g key={i}>
          <path d={`M${px - 30} ${y} C${px - 40} ${y - hh * 0.45} ${px - 8} ${y - hh * 0.6} ${px + sw} ${y - hh} C${px + 10} ${y - hh * 0.6} ${px + 40} ${y - hh * 0.45} ${px + 30} ${y} Z`} fill="url(#fpLlama)" />
          <path d={`M${px - 14} ${y} C${px - 18} ${y - hh * 0.25} ${px - 4} ${y - hh * 0.32} ${px + sw * 0.5} ${y - hh * 0.5} C${px + 5} ${y - hh * 0.32} ${px + 18} ${y - hh * 0.25} ${px + 14} ${y} Z`} fill="#FFF2B0" opacity={0.85} />
        </g>
      );
    })}
  </g>
);

// Termómetro con cara. v = grados (0-200). techo: tapa de vapor en 100. zona: brillo de la zona dorada (encima de 100, sin cifra)
const TY = (v: number) => 300 - v * 4.3;
const Termo: React.FC<{t: number; x: number; y: number; s?: number; v: number; techo?: number; zona?: number; boca?: Boca; mx?: number; my?: number; sq?: number; r?: number}> = ({t, x, y, s = 1, v, techo = 0, zona = 0, boca = 'feliz', mx = 0, my = 0, sq = 0, r = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s * (1 + sq * 0.08)} ${s * (1 - sq * 0.08)})`}>
    <rect x={-60} y={TY(200) - 40} width={120} height={TY(100) - TY(200) + 40} rx={40} fill="#FFB040" opacity={0.08 + zona * 0.45} />
    <g filter="url(#fpVidrio)">
      <rect x={-50} y={TY(200) - 50} width={100} height={TY(0) - TY(200) + 120} rx={50} fill="#E4F0F4" />
      <circle cx={0} cy={400} r={108} fill="#E4F0F4" />
    </g>
    <rect x={-26} y={TY(v)} width={52} height={400 - TY(v)} rx={26} fill="url(#fpMerc)" />
    <circle cx={0} cy={400} r={86} fill="#E8343E" />
    <circle cx={-30} cy={370} r={22} fill="#FF9A9A" opacity={0.7} />
    <rect x={-34} y={TY(200) - 30} width={14} height={TY(0) - TY(200)} rx={7} fill="#fff" opacity={0.6} />
    {Array.from({length: 9}, (_, i) => <line key={i} x1={-50} x2={i % 2 ? -30 : -14} y1={TY(i * 25)} y2={TY(i * 25)} stroke="#5A6A72" strokeWidth={i === 4 ? 9 : 5} />)}
    {techo > 0 ? (
      <g opacity={techo}>
        {Array.from({length: 13}, (_, i) => <ellipse key={i} cx={-760 + i * 70} cy={TY(100) - 20 + Math.sin(t * 3 + i) * 8} rx={74} ry={46} fill="url(#fpVapor)" />)}
        <rect x={-800} y={TY(100) - 6} width={940} height={14} rx={7} fill="#fff" opacity={0.85} />
      </g>
    ) : null}
    <g transform={`translate(62 ${TY(100) + 18})`}><rect x={0} y={-46} width={156} height={64} rx={20} fill="#FFF6E8" /><Txt x={78} y={2} s={46} c="#3A1A10">100°</Txt></g>
    <Cara t={t} x={0} y={385} s={0.62} mx={mx} my={my} boca={boca} />
  </g>
);

// Rollo de papel de cocina, tumbado; hoja = largo de la hoja que cuelga (0..1)
const Rollo: React.FC<{x: number; y: number; s?: number; r?: number; hoja?: number; brillo?: number}> = ({x, y, s = 1, r = 0, hoja = 0, brillo = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    {brillo > 0 ? <ellipse rx={320} ry={240} fill="url(#fpAmbarLuz)" opacity={brillo} /> : null}
    <g filter="url(#fpPapel)">
      {hoja > 0 ? <path d={`M-150 60 L150 60 L${150 + hoja * 10} ${60 + hoja * 300} L${-150 + hoja * 10} ${60 + hoja * 300} Z`} fill="#FBF8F2" /> : null}
      <rect x={-160} y={-90} width={320} height={180} rx={20} fill="url(#fpRollo)" />
      <ellipse cx={160} cy={0} rx={40} ry={90} fill="#F4F0E8" />
    </g>
    <ellipse cx={160} cy={0} rx={14} ry={32} fill="#B98A55" /><ellipse cx={162} cy={0} rx={7} ry={20} fill="#5A3A1A" />
    {Array.from({length: 24}, (_, i) => <circle key={i} cx={-140 + (i % 8) * 38} cy={-60 + Math.floor(i / 8) * 55} r={5} fill="#C9BFB0" opacity={0.45} />)}
    {hoja > 0.2 ? Array.from({length: Math.floor(hoja * 6)}, (_, i) => <line key={`h${i}`} x1={-150} x2={150} y1={100 + i * 50} y2={100 + i * 50} stroke="#D8D0C2" strokeWidth={3} strokeDasharray="8 8" />) : null}
  </g>
);

// Cronómetro de neón
const Crono: React.FC<{t: number; x: number; y: number; s?: number; num: string; brillo?: number; aguja?: number}> = ({t, x, y, s = 1, num, brillo = 0, aguja = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse rx={420} ry={420} fill="url(#fpRojoLuz)" opacity={0.6 + brillo * 0.4} />
    <g filter="url(#fpMetal)">
      <rect x={-50} y={-360} width={100} height={70} rx={16} fill="#5A5050" />
      <rect x={-80} y={-390} width={160} height={46} rx={20} fill="#7A6E6E" />
      <circle r={300} fill="#1A1012" />
    </g>
    <circle r={286} fill="none" stroke="#FF3A4A" strokeWidth={20} filter="url(#fpNeon)" />
    {Array.from({length: 12}, (_, i) => { const a = (i / 12) * Math.PI * 2; return <line key={i} x1={Math.sin(a) * 236} y1={-Math.cos(a) * 236} x2={Math.sin(a) * 262} y2={-Math.cos(a) * 262} stroke="#FFB0B8" strokeWidth={i % 3 ? 6 : 12} strokeLinecap="round" />; })}
    <line x1={0} y1={0} x2={Math.sin(aguja) * 210} y2={-Math.cos(aguja) * 210} stroke="#FFD040" strokeWidth={12} strokeLinecap="round" />
    <circle r={20} fill="#FFD040" />
    <g filter="url(#fpNeon)"><Txt x={0} y={80} s={230} c="#FF5A66">{num}</Txt></g>
  </g>
);

// Letrero de neón «ASADOR» (parpadea)
const Letrero: React.FC<{t: number; x: number; y: number; s?: number; encendido?: number}> = ({t, x, y, s = 1, encendido = 1}) => {
  const fl = rnd(Math.floor(t * 9), 5) > 0.88 ? 0.35 : 1;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x={-330} y={-90} width={660} height={150} rx={24} fill="#1A0808" stroke="#3A1A14" strokeWidth={8} />
      <g filter="url(#fpNeon)" opacity={lerp(0.25, 1, encendido) * fl}>
        <Txt x={0} y={36} s={104} c="#FF3A4A" ls={14}>ASADOR</Txt>
      </g>
      <rect x={-300} y={70} width={600} height={10} rx={5} fill="#FFB040" filter="url(#fpNeon)" opacity={0.8 * encendido} />
    </g>
  );
};

// Brasas y chispas que suben
const Chispas: React.FC<{t: number; x0?: number; x1?: number; y0?: number; y1?: number; n?: number; c?: string; vel?: number}> = ({t, x0 = -100, x1 = 1180, y0 = 1700, y1 = 450, n = 26, c = '#FFB040', vel = 1}) => (
  <g>
    {Array.from({length: n}, (_, i) => {
      const q = (t * (0.25 + rnd(i, 3) * 0.35) * vel + rnd(i, 4)) % 1;
      return <circle key={i} cx={lerp(x0, x1, rnd(i, 5)) + Math.sin(t * 3 + i) * 30} cy={lerp(y0, y1, q)} r={3 + rnd(i, 6) * 6} fill={c} opacity={0.9 * Math.sin(q * Math.PI)} />;
    })}
  </g>
);

// Nube de vapor (k: tamaño 0..1)
const NubeVapor: React.FC<{t: number; x: number; y: number; k: number; w?: number}> = ({t, x, y, k, w = 1}) => (k <= 0 ? null : (
  <g transform={`translate(${x} ${y}) scale(${k * w} ${k})`}>
    {Array.from({length: 12}, (_, i) => <ellipse key={i} cx={(rnd(i, 21) - 0.5) * 640 + Math.sin(t * 2 + i) * 20} cy={(rnd(i, 22) - 0.5) * 300 - Math.cos(t * 1.5 + i) * 14} rx={130 + rnd(i, 23) * 90} ry={110 + rnd(i, 24) * 60} fill="url(#fpVapor)" />)}
  </g>
));

// Estrella de brillo
const Estrella: React.FC<{x: number; y: number; k: number; s?: number; c?: string}> = ({x, y, k, s = 1, c = '#FFF2B0'}) => (k <= 0 || k >= 1 ? null : (
  <g transform={`translate(${x} ${y}) scale(${s * Math.sin(k * Math.PI)}) rotate(${k * 90})`}>
    <path d="M0 -70 L14 -14 L70 0 L14 14 L0 70 L-14 14 L-70 0 L-14 -14 Z" fill={c} />
    <circle r={16} fill="#fff" />
  </g>
));

// Letra de neón grande (A / B)
const LetraNeon: React.FC<{x: number; y: number; l: string; c: string; s?: number; o?: number; tacha?: number}> = ({x, y, l, c, s = 1, o = 1, tacha = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <circle r={62} fill="#1A0A0A" stroke={c} strokeWidth={8} filter="url(#fpNeon)" />
    <Txt x={0} y={30} s={86} c={c}>{l}</Txt>
    {tacha > 0 ? <path d={`M-60 -60 L${-60 + 120 * tacha} ${-60 + 120 * tacha}`} stroke="#FF2A2A" strokeWidth={16} strokeLinecap="round" /> : null}
  </g>
);

// Plato blanco (visto un poco desde arriba)
const Plato: React.FC<{x: number; y: number; s?: number; children?: React.ReactNode}> = ({x, y, s = 1, children}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cy={20} rx={300} ry={110} fill="#000" opacity={0.35} />
    <g filter="url(#fpLoza)"><ellipse rx={300} ry={104} fill="#F6F4F0" /></g>
    <ellipse rx={220} ry={72} fill="#E8E4DE" />
    {children}
  </g>
);

// Bandeja de carne con plástico
const Bandeja: React.FC<{x: number; y: number; s?: number; r?: number; children?: React.ReactNode; etiqueta?: boolean}> = ({x, y, s = 1, r = 0, children, etiqueta = true}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <g filter="url(#fpMetal)"><path d="M-300 -110 L300 -110 L270 110 L-270 110 Z" fill="#2E3034" /></g>
    <path d="M-270 -88 L270 -88 L246 90 L-246 90 Z" fill="#4A0C14" opacity={0.6} />
    {children}
    <path d="M-300 -110 L300 -110 L270 110 L-270 110 Z" fill="#DDEFFF" opacity={0.12} />
    <path d="M-250 -80 L-120 80 M-60 -90 L60 70 M150 -90 L250 40" stroke="#fff" strokeWidth={10} opacity={0.35} strokeLinecap="round" />
    {etiqueta ? <g transform="translate(180 60) rotate(-8)"><rect x={-70} y={-34} width={140} height={68} rx={8} fill="#FFF6E0" /><rect x={-56} y={-20} width={70} height={10} fill="#C04030" /><rect x={-56} y={2} width={110} height={8} fill="#8A8070" /></g> : null}
  </g>
);

// Cubo de basura (tapa 0 cerrada → 1 abierta)
const Cubo: React.FC<{x: number; y: number; s?: number; tapa?: number; brillo?: number}> = ({x, y, s = 1, tapa = 0, brillo = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <Sombra x={0} y={260} rx={200} />
    <g filter="url(#fpMetal)">
      <path d="M-160 -150 L160 -150 L130 260 L-130 260 Z" fill="#6E7A80" />
      <g transform={`rotate(${-tapa * 70} 170 -160)`}><rect x={-178} y={-190} width={356} height={46} rx={16} fill="#8E9AA0" /><rect x={-40} y={-214} width={80} height={30} rx={12} fill="#5A666C" /></g>
    </g>
    {[-80, 0, 80].map((xx) => <line key={xx} x1={xx} x2={xx * 0.82} y1={-120} y2={230} stroke="#4A5458" strokeWidth={10} strokeLinecap="round" />)}
    {tapa > 0.3 ? <ellipse cx={0} cy={-150} rx={150} ry={26} fill="#1A1E20" /> : null}
    {brillo > 0 ? <Estrella x={-110} y={-60} k={brillo} s={0.8} /> : null}
  </g>
);

// Billete con alitas
const Billete: React.FC<{t: number; x: number; y: number; s?: number; r?: number}> = ({t, x, y, s = 1, r = 0}) => {
  const a = Math.sin(t * 22) * 30;
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
      {[-1, 1].map((l) => <path key={l} d={`M${l * 70} -10 C${l * 120} -70 ${l * 190} -60 ${l * 200} -20 C${l * 160} -30 ${l * 130} 0 ${l * 70} 10 Z`} fill="#fff" transform={`rotate(${l * a} ${l * 70} 0)`} opacity={0.95} />)}
      <rect x={-90} y={-46} width={180} height={92} rx={10} fill="#6FBF73" stroke="#2E7A3A" strokeWidth={6} />
      <circle r={28} fill="#A8E0A0" stroke="#2E7A3A" strokeWidth={5} />
    </g>
  );
};

// Limón y ajo con carita (para Caluru y el CTA)
const Limon: React.FC<{t: number; x: number; y: number; s?: number; r?: number; boca?: Boca; mx?: number; my?: number}> = ({t, x, y, s = 1, r = 0, boca = 'feliz', mx = 0, my = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <Sombra x={0} y={110} rx={130} />
    <g filter="url(#vBola)"><path d="M-150 0 C-150 -80 -80 -110 0 -110 C80 -110 150 -80 150 0 C150 80 80 110 0 110 C-80 110 -150 80 -150 0 Z M150 -10 L178 0 L150 10 Z" fill="url(#fpLimon)" /></g>
    {Array.from({length: 14}, (_, i) => <circle key={i} cx={(rnd(i, 31) - 0.5) * 230} cy={(rnd(i, 32) - 0.5) * 160} r={3} fill="#C49A10" opacity={0.5} />)}
    <path d="M-150 -6 L-176 0 L-150 6 Z" fill="#C49A10" />
    <Cara t={t + 0.5} x={0} y={-20} s={0.5} mx={mx} my={my} boca={boca} />
  </g>
);
const Ajo: React.FC<{t: number; x: number; y: number; s?: number; r?: number; boca?: Boca; mx?: number; my?: number}> = ({t, x, y, s = 1, r = 0, boca = 'feliz', mx = 0, my = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <Sombra x={0} y={118} rx={130} />
    <g filter="url(#vBola)"><path d="M0 -150 C20 -110 60 -90 110 -40 C160 10 150 110 60 120 C30 124 -30 124 -60 120 C-150 110 -160 10 -110 -40 C-60 -90 -20 -110 0 -150 Z" fill="url(#fpAjo)" /></g>
    {[-70, -25, 25, 70].map((xx) => <path key={xx} d={`M${xx * 0.3} -110 Q${xx} 0 ${xx * 0.9} 115`} stroke="#D8C4B0" strokeWidth={5} fill="none" />)}
    <path d="M-8 -150 L0 -190 L8 -150 Z" fill="#C8B09A" />
    <Cara t={t + 1.1} x={0} y={0} s={0.46} mx={mx} my={my} boca={boca} />
  </g>
);

// Persona de cintura para arriba. Origen = base del cuello. mI / mD: manos (relativas). children: lo que sostiene (se dibuja entre mangas y manos)
type Ceja = 'triste' | 'feliz' | 'neutra';
const Persona: React.FC<{t: number; x: number; y: number; s?: number; boca?: Boca; mx?: number; my?: number; ceja?: Ceja; caida?: number; mI: P; mD: P; camisa?: string; children?: React.ReactNode; rc?: number}> = ({t, x, y, s = 1, boca = 'feliz', mx = 0, my = 0, ceja = 'neutra', caida = 0, mI, mD, camisa = '#3F6F8F', children, rc = 0}) => {
  const hy = caida * 26, resp = Math.sin(t * 2.4) * 4;
  const SI: P = {x: -170, y: 74 + hy}, SD: P = {x: 170, y: 74 + hy};
  const codo = (S: P, M: P, l: number): P => ({x: (S.x + M.x) / 2 + l * 46, y: Math.max(S.y, M.y) + 50});
  const brazo = (S: P, M: P, l: number) => { const C = codo(S, M, l); return `M${S.x} ${S.y} Q${C.x} ${C.y} ${M.x} ${M.y}`; };
  const piel = '#E9B08A';
  const cj = ceja === 'triste' ? ['M-92 -44 L-34 -62', 'M34 -62 L92 -44'] : ceja === 'feliz' ? ['M-90 -54 Q-62 -76 -34 -58', 'M34 -58 Q62 -76 90 -54'] : ['M-90 -56 L-34 -58', 'M34 -58 L90 -56'];
  return (
    <g transform={`translate(${x} ${y + resp}) scale(${s})`}>
      <g filter="url(#fpTela)"><path d={`M-210 ${90 + hy} C-200 ${30 + hy} -130 ${10 + hy} -60 0 L60 0 C130 ${10 + hy} 200 ${30 + hy} 210 ${90 + hy} L240 640 L-240 640 Z`} fill={camisa} /></g>
      <path d="M-60 0 Q0 60 60 0" stroke={mix(camisa, '#000000', 0.35)} strokeWidth={14} fill="none" />
      <rect x={-44} y={-70} width={88} height={84} rx={30} fill={mix(piel, '#8A4A2A', 0.25)} />
      <g transform={`translate(0 ${-176 + caida * 22}) rotate(${-caida * 7 + rc})`}>
        {[-1, 1].map((l) => <circle key={l} cx={l * 114} cy={14} r={28} fill={piel} />)}
        <g filter="url(#fpPiel)"><ellipse rx={116} ry={134} fill={piel} /></g>
        <path d="M-120 -18 C-134 -122 -60 -176 10 -170 C92 -166 140 -112 122 -18 C104 -72 62 -100 0 -98 C-52 -96 -98 -74 -120 -18 Z" fill="#3A2418" />
        {cj.map((d, i) => <path key={i} d={d} stroke="#3A2418" strokeWidth={10} fill="none" strokeLinecap="round" />)}
        <Cara t={t} x={0} y={-8} s={0.52} mx={mx} my={my} boca={boca} sep={60} />
        <path d="M-6 18 Q8 30 -4 38" stroke={mix(piel, '#8A4A2A', 0.5)} strokeWidth={6} fill="none" strokeLinecap="round" />
      </g>
      <path d={brazo(SI, mI, -1)} stroke={camisa} strokeWidth={74} fill="none" strokeLinecap="round" />
      <path d={brazo(SD, mD, 1)} stroke={camisa} strokeWidth={74} fill="none" strokeLinecap="round" />
      {children}
      {[mI, mD].map((m, i) => (
        <g key={i} filter="url(#fpPiel)"><circle cx={m.x} cy={m.y} r={40} fill={piel} /><ellipse cx={m.x + (i ? -30 : 30)} cy={m.y - 18} rx={14} ry={22} fill={piel} /></g>
      ))}
    </g>
  );
};

// Móvil pequeño en la mano
const MovilMano: React.FC<{x: number; y: number; s?: number; r?: number; luz?: number}> = ({x, y, s = 1, r = 0, luz = 1}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <ellipse rx={150} ry={200} fill="#9FE0FF" opacity={0.18 * luz} />
    <rect x={-62} y={-120} width={124} height={240} rx={22} fill="#141414" />
    <rect x={-54} y={-108} width={108} height={216} rx={16} fill={mix('#1E2A30', '#DFF4FF', luz)} />
    <rect x={-40} y={-80} width={80} height={14} rx={7} fill="#2F9468" opacity={luz} />
    <rect x={-40} y={-50} width={60} height={10} rx={5} fill="#8A9AA0" opacity={luz} />
  </g>
);

// ═══════════ fondos ═══════════
// Asador de calle de noche: azulejo hueso en penumbra, neón, humo y plancha de carbón
const Asador: React.FC<{t: number; neon?: number; plancha?: number; claro?: number; letrero?: boolean; lx?: number; ly?: number}> = ({t, neon = 1, plancha = 1340, claro = 0, letrero = true, lx = 540, ly = 560}) => (
  <g>
    <rect x={-800} y={-600} width={2680} height={3200} fill="url(#fpNoche)" />
    {Array.from({length: 22 * 14}, (_, i) => {
      const col = i % 22, fila = Math.floor(i / 22);
      return <rect key={i} x={-560 + col * 110 + (fila % 2) * 55} y={380 + fila * 64} width={104} height={58} rx={6} fill={mix('#3A2A24', '#E8D8C0', claro)} opacity={0.55 + rnd(i, 9) * 0.2} />;
    })}
    <ellipse cx={540} cy={560} rx={760} ry={360} fill="url(#fpRojoLuz)" opacity={0.75 * neon} />
    <ellipse cx={980} cy={900} rx={420} ry={420} fill="url(#fpAmbarLuz)" opacity={0.5} />
    {letrero ? <Letrero t={t} x={lx} y={ly} s={0.95} encendido={neon} /> : null}
    <Vaho t={t} x={540} y={1250} w={1100} n={8} alto={700} o={0.22} />
    <Chispas t={t} />
    {plancha < 1900 ? (
      <g>
        <rect x={-800} y={plancha} width={2680} height={1200} fill="url(#fpPlancha)" />
        {Array.from({length: 30}, (_, i) => <line key={i} x1={-700 + i * 90} y1={plancha + 30} x2={-1400 + i * 180} y2={plancha + 700} stroke="#4A4040" strokeWidth={6} opacity={0.6} />)}
        <rect x={-800} y={plancha} width={2680} height={10} fill="#FF9A4A" opacity={0.55} />
        {Array.from({length: 12}, (_, i) => <ellipse key={`b${i}`} cx={-100 + i * 110 + Math.sin(t + i) * 6} cy={plancha + 300 + rnd(i, 3) * 200} rx={60} ry={24} fill="url(#fpBrasa)" opacity={0.35 + 0.25 * Math.sin(t * 3 + i)} />)}
      </g>
    ) : null}
  </g>
);

// Cocina de casa de noche (calida 0 → 1: luz cálida). nevera: puerta abierta con luz
const Cocina: React.FC<{t: number; calida?: number; nevera?: number}> = ({t, calida = 0, nevera = 0}) => (
  <g>
    <rect x={-800} y={-600} width={2680} height={3200} fill={mix('#1A2034', '#6A4632', calida)} />
    {Array.from({length: 18 * 6}, (_, i) => { const col = i % 18, fila = Math.floor(i / 18); return <rect key={i} x={-400 + col * 100} y={1000 + fila * 60} width={96} height={56} rx={4} fill={mix('#2A3248', '#E8CFA8', calida)} opacity={0.7} />; })}
    <g>
      <rect x={60} y={460} width={360} height={440} rx={18} fill="#2A2020" />
      <rect x={80} y={480} width={320} height={400} rx={10} fill={mix('#0A1230', '#2A3A6A', calida * 0.6)} />
      <circle cx={320} cy={560} r={40} fill="#F4F0D8" opacity={0.9} />
      {Array.from({length: 10}, (_, i) => <circle key={i} cx={100 + rnd(i, 41) * 280} cy={500 + rnd(i, 42) * 260} r={3} fill="#fff" opacity={0.4 + 0.4 * Math.sin(t * 3 + i)} />)}
      <rect x={236} y={480} width={10} height={400} fill="#2A2020" /><rect x={80} y={676} width={320} height={10} fill="#2A2020" />
    </g>
    <g transform="translate(560 560)">
      <circle r={80} fill="#F4EEE0" stroke="#3A2A22" strokeWidth={10} />
      <line x1={0} y1={0} x2={-42} y2={-24} stroke="#2A1A12" strokeWidth={10} strokeLinecap="round" />
      <line x1={0} y1={0} x2={0} y2={-62} stroke="#2A1A12" strokeWidth={7} strokeLinecap="round" />
    </g>
    <g filter="url(#fpMetal)">
      <rect x={780} y={520} width={380} height={1000} rx={30} fill={mix('#8A96A0', '#D8D0C4', calida)} />
    </g>
    {nevera > 0 ? <path d={`M790 760 L${790 + 260 * nevera} 740 L${790 + 260 * nevera} 1500 L790 1480 Z`} fill="#FFF8D8" opacity={0.75} /> : null}
    <rect x={800} y={740} width={360} height={8} fill="#5A6068" />
    <rect x={820} y={600} width={18} height={110} rx={9} fill="#3A4048" /><rect x={820} y={790} width={18} height={160} rx={9} fill="#3A4048" />
    <ellipse cx={540} cy={520} rx={600} ry={420} fill="url(#fpCalido)" opacity={calida} />
    <rect x={-800} y={1300} width={2680} height={60} fill={mix('#5A4030', '#C89060', calida)} />
    <rect x={-800} y={1360} width={2680} height={800} fill={mix('#2A2028', '#7A4E30', calida)} />
    <rect x={-800} y={1300} width={2680} height={8} fill="#fff" opacity={0.25} />
  </g>
);
// Sartén partida de lado: y = superficie del aceite (+14)
const SartenCorte: React.FC<{t: number; y: number; x0?: number; x1?: number; burb?: number}> = ({t, y, x0 = 60, x1 = 1020, burb = 0}) => (
  <g>
    <path d={`M${x0} ${y - 170} L${x0 + 30} ${y + 40} Q${x0 + 40} ${y + 76} ${x0 + 84} ${y + 76} L${x1 - 84} ${y + 76} Q${x1 - 40} ${y + 76} ${x1 - 30} ${y + 40} L${x1} ${y - 170} L${x1 - 30} ${y - 170} L${x1 - 58} ${y + 20} Q${x1 - 64} ${y + 40} ${x1 - 92} ${y + 40} L${x0 + 92} ${y + 40} Q${x0 + 64} ${y + 40} ${x0 + 58} ${y + 20} L${x0 + 30} ${y - 170} Z`} fill="#2E2A2A" filter="url(#fpMetal)" />
    <rect x={x0 + 52} y={y - 14} width={x1 - x0 - 104} height={54} fill="url(#fpAceite)" />
    <rect x={x0 + 52} y={y - 14} width={x1 - x0 - 104} height={6} fill="#FFE3A0" opacity={0.7} />
    {burb > 0 ? Array.from({length: 18}, (_, i) => {
      const q = (t * (0.9 + rnd(i, 2) * 0.8) + rnd(i, 3)) % 1;
      return <circle key={i} cx={lerp(x0 + 90, x1 - 90, rnd(i, 4)) + Math.sin(t * 6 + i) * 12} cy={y - 10 - q * 320} r={8 + rnd(i, 5) * 14} fill="none" stroke="#FFFFFF" strokeWidth={5} opacity={burb * 0.8 * (1 - q)} />;
    }) : null}
  </g>
);

// Pinzas de asador (primer plano)
const Pinzas: React.FC<{x: number; y: number; r?: number; s?: number; abre?: number}> = ({x, y, r = 0, s = 1, abre = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} filter="url(#fpMetal)">
    <path d={`M0 0 L520 ${-20 - abre * 30} L524 ${-4 - abre * 30} L0 14 Z`} fill="#B8C0C4" />
    <path d={`M0 18 L520 ${40 + abre * 30} L516 ${56 + abre * 30} L0 32 Z`} fill="#9AA4A8" />
    <rect x={-120} y={-6} width={160} height={46} rx={18} fill="#3A2A22" />
  </g>
);

// ═══════════ ESCENAS ═══════════
const ROJO = '#FF4A5A', AMBAR = '#FFB040';

// Las dos sartenes del duelo (a ras de plancha)
const Duelo: React.FC<{t: number; aY: number; bY: number; aSq?: number; bSq?: number; aBoca?: Boca; bBoca?: Boca; aM?: P; bM?: P; llama?: number; aGris?: number; aR?: number; bR?: number}> = ({t, aY, bY, aSq = 0, bSq = 0, aBoca = 'o', bBoca = 'feliz', aM = {x: 0.3, y: 0}, bM = {x: -0.3, y: 0}, llama = 0.5, aGris = 0, aR = 0, bR = 0}) => (
  <g>
    <Llamas t={t} x={290} y={1470} w={340} h={llama} />
    <Llamas t={t + 0.4} x={790} y={1470} w={340} h={llama} />
    <Sombra x={290} y={1380} rx={260} o={0.8} /><Sombra x={790} y={1380} rx={260} o={0.8} />
    <Sarten x={290} y={1300} s={0.95} m={-1} />
    <Sarten x={790} y={1300} s={0.95} m={1} />
    <Vaho t={t} x={290} y={1220} w={300} n={6} alto={520} o={0.4} />
    <Vaho t={t + 1.3} x={790} y={1220} w={300} n={6} alto={520} o={0.3} />
    <Filete id="dA" t={t} x={290} y={aY} s={0.78} persp={0.75} moja={1} gris={aGris} boca={aBoca} mx={aM.x} my={aM.y} sq={aSq} r={aR} />
    <Filete id="dB" t={t + 0.6} x={790} y={bY} s={0.78} persp={0.75} boca={bBoca} mx={bM.x} my={bM.y} sq={bSq} r={bR} />
  </g>
);

// e0 · «Dos filetes iguales, el mismo fuego. ¿Por qué uno sale pálido?»
const EscGancho: React.FC<E> = ({t, c}) => {
  const tIg = c('iguales'), tEl = c('el'), tFu = c('fuego'), tPor = c('Por'), tPal = c('pálido');
  const caeA = easeIn(prog(t, 0, 0.26)), caeB = easeIn(prog(t, 0.1, 0.36));
  const igual = back(prog(t, tIg - 0.1, tIg + 0.15)), parp = Math.floor(t * 7) % 2 ? 1 : 0.55;
  if (t < tEl) {
    const z = lerp(1.3, 1.18, easeOut(prog(t, 0, 0.5))) + golpe(t, tIg, 0.3) * 0.04;
    return (
      <g>
        <LuzDefs /><MisDefs />
        <CamB z={z} fx={540} fy={1120}>
          <Asador t={t} ly={720} />
          <Duelo t={t} aY={lerp(720, 1262, caeA)} bY={lerp(660, 1262, caeB)} aSq={golpe(t, 0.26, 0.3)} bSq={golpe(t, 0.36, 0.3)} aR={(1 - caeA) * -16} bR={(1 - caeB) * 12} aM={{x: 0.4, y: -0.3}} bM={{x: -0.4, y: -0.2}} />
          {[0, 1, 2, 3, 4].map((i) => { const q = prog(t, 0.26, 0.9); return q > 0 && q < 1 ? <Gotita key={i} t={t} i={i} x={290 + (i - 2) * 120 * q * 1.6} y={1250 - Math.sin(q * Math.PI) * 220 + q * 60} s={0.5} r={(i - 2) * 30 * q} boca="o" brazos={1} /> : null; })}
          <g transform={`translate(540 1150) scale(${igual})`} opacity={parp}>
            <rect x={-60} y={-40} width={120} height={26} rx={13} fill={AMBAR} filter="url(#fpNeon)" />
            <rect x={-60} y={14} width={120} height={26} rx={13} fill={AMBAR} filter="url(#fpNeon)" />
          </g>
          <LetraNeon x={290} y={880} l="A" c={ROJO} s={back(prog(t, 0.15, 0.4))} />
          <LetraNeon x={790} y={880} l="B" c={AMBAR} s={back(prog(t, 0.25, 0.5))} />
          <Pinzas x={1180} y={1560} r={-160} s={1.1} abre={Math.sin(t * 5) * 0.5 + 0.5} />
        </CamB>
        <Vin />
      </g>
    );
  }
  if (t < tPor) {
    const k = t - tEl, fu = golpe(t, tFu, 0.5);
    return (
      <g>
        <LuzDefs /><MisDefs />
        <CamB z={1.28 + k * 0.06} fx={540} fy={1330}>
          <Asador t={t} letrero={false} />
          <Duelo t={t} aY={1262} bY={1262} llama={0.9 + fu * 0.9} aM={{x: 0, y: 0.9}} bM={{x: 0, y: 0.9}} aBoca="o" bBoca="o" aSq={fu * 0.4} bSq={fu * 0.4} />
          <g transform={`translate(540 1480) scale(${back(prog(t, tFu - 0.05, tFu + 0.2))})`}>
            <rect x={-50} y={-34} width={100} height={22} rx={11} fill={AMBAR} filter="url(#fpNeon)" />
            <rect x={-50} y={12} width={100} height={22} rx={11} fill={AMBAR} filter="url(#fpNeon)" />
          </g>
          <Chispas t={t} x0={100} x1={980} y0={1500} y1={1000} n={20} vel={2} />
        </CamB>
        <Vin />
      </g>
    );
  }
  const k = t - tPor, pal = ease(prog(t, tPal - 0.08, tPal + 0.25));
  return (
    <g>
      <LuzDefs /><MisDefs />
      <CamB z={lerp(1.25, 1, easeOut(prog(k, 0, 0.3)))} fx={540} fy={1060}>
        <Asador t={t} plancha={1900} />
        <Filete id="g0b" t={t} x={930} y={800} s={0.4} persp={0.6} boca="feliz" mx={-0.6} cs={0.8} />
        <LetraNeon x={960} y={660} l="B" c={AMBAR} s={0.6} />
        <Llamas t={t} x={540} y={1580} w={820} h={1.2} />
        <SartenCorte t={t} y={1330} burb={1} />
        {Array.from({length: 9}, (_, i) => <Gotita key={i} t={t} i={i} x={190 + i * 88 + Math.sin(t * 20 + i) * 5} y={1272 + Math.cos(t * 18 + i) * 4} s={0.52} boca="o" brazos={0.8} />)}
        <Lado id="g0" t={t} x={540 + tiembla(t, 0.3).x} y={1086} w={760} h={300} gris={pal * 0.9} boca={pal > 0.4 ? 'triste' : 'o'} my={0.6} sq={golpe(t, tPal, 0.3)} />
        <LetraNeon x={180} y={880} l="A" c={ROJO} s={0.8} />
        {pal > 0 ? <g transform={`translate(540 800) scale(${back(pal)}) rotate(${Math.sin(t * 8) * 8})`} filter="url(#fpNeon)"><Txt x={0} y={60} s={190} c={AMBAR}>¿?</Txt></g> : null}
      </CamB>
      <Vin />
    </g>
  );
};

// e1 · «Y lo que lo arregla cuesta diez segundos.»
const EscDiez: React.FC<E> = ({t, c}) => {
  const tDi = c('diez'), tSe = c('segundos');
  const n = t < tDi ? -1 : Math.floor((t - tDi) / 0.25);
  const num = n < 0 ? '?' : String(Math.max(7, 10 - n));
  const sale = back(prog(t, tSe - 0.05, tSe + 0.2));
  return (
    <g>
      <LuzDefs /><MisDefs />
      <CamB z={lerp(1.15, 1, easeOut(prog(t, 0, 0.35))) + golpe(t, tDi, 0.3) * 0.08} fx={540} fy={1000} rot={Math.sin(t * 2) * 0.8}>
        <Asador t={t} plancha={1450} letrero={false} />
        <Crono t={t} x={540} y={960} s={0.95 * (1 + golpe(t, tDi, 0.25) * 0.1)} num={num} brillo={golpe(t, tDi, 0.5)} aguja={t < tDi ? t * 2 : (t - tDi) * 25} />
        <Filete id="e1a" t={t} x={230} y={1420} s={0.68} persp={0.7} moja={1} boca="o" my={-1} mx={0.4} />
        <Filete id="e1b" t={t + 0.5} x={600} y={1440} s={0.68} persp={0.7} boca="feliz" my={-1} />
        <Rollo x={lerp(1130, 880, sale)} y={1330} s={0.8} r={-10 + Math.sin(t * 6) * 4 * sale} brillo={golpe(t, tSe, 0.6) + 0.3 * sale} />
        {[0, 1, 2].map((i) => <g key={i} opacity={1 - sale * 0.8} transform={`translate(${lerp(980, 820, sale) + i * 70} ${1130 - i * 40 + Math.sin(t * 4 + i) * 14})`}><Txt x={0} y={0} s={62} c="#FFE0A0">?</Txt></g>)}
        <Estrella x={760} y={1220} k={prog(t, tSe, tSe + 0.4)} s={1.2} />
        <Estrella x={960} y={1180} k={prog(t, tSe + 0.08, tSe + 0.5)} s={0.8} />
      </CamB>
      <Vin />
    </g>
  );
};

// e2 · «El filete A llega mojado: su superficie brilla de agua.»
const EscMojado: React.FC<E> = ({t, c}) => {
  const tMo = c('mojado'), tSu = c('superficie'), tBr = c('brilla'), tAg = c('agua');
  if (t < tSu) {
    const rr = -6 * Math.PI / 180;
    return (
      <g>
        <LuzDefs /><MisDefs />
        <CamB z={lerp(1.0, 1.08, prog(t, 0, tSu))} fx={540} fy={1100}>
          <Asador t={t} plancha={820} />
          <SartenAlto t={t} />
          <LetraNeon x={170} y={720} l="A" c={ROJO} s={back(prog(t, 0.1, 0.4))} />
          <Sombra x={560} y={1520} rx={520} o={0.9} />
          <g transform="rotate(-6 540 1150)" filter="url(#vDuro)"><rect x={90} y={830} width={900} height={660} rx={46} fill="url(#fpMadera)" /></g>
          <g transform="rotate(-6 540 1150)">{Array.from({length: 7}, (_, i) => <path key={i} d={`M110 ${880 + i * 90} q200 ${10 * Math.sin(i)} 420 0 t420 0`} stroke="#8E5428" strokeWidth={4} fill="none" opacity={0.35} />)}</g>
          <Filete id="e2" t={t} x={540} y={1140} s={1.3} r={-6} moja={1} boca={t < tMo ? 'feliz' : 'o'} mx={t < tMo ? 0 : -0.5} my={-0.4} sq={golpe(t, tMo, 0.25)} />
          {POSG.map((p, i) => {
            const k = back(prog(t, tMo - 0.25 + i * 0.07, tMo - 0.05 + i * 0.07));
            const px = 540 + 1.3 * (p.x * Math.cos(rr) - p.y * Math.sin(rr)), py = 1140 + 1.3 * (p.x * Math.sin(rr) + p.y * Math.cos(rr));
            return <Gotita key={i} t={t} i={i} x={px} y={py + Math.sin(t * 5 + i) * 4} s={0.75 * k} boca="risa" brazos={0.6} />;
          })}
          <g transform="translate(150 1560) rotate(-30)" filter="url(#fpMetal)"><path d="M0 0 L300 -30 Q340 -10 300 20 L0 30 Z" fill="url(#fpCuchillo)" /><rect x={-170} y={-6} width={180} height={42} rx={14} fill="#3A2A22" /></g>
          <Salero x={950} y={1420} />
        </CamB>
        <Vin />
      </g>
    );
  }
  const k = t - tSu, br = prog(t, tBr - 0.05, tBr + 0.45), cae = prog(t, tAg - 0.3, tAg + 0.3);
  const gotas: [number, number, number][] = [[250, 900, 1.5], [460, 840, 1.25], [880, 870, 1.4], [230, 1260, 1.3], [1010, 1180, 1.2]];
  return (
    <g>
      <LuzDefs /><MisDefs />
      <CamB z={lerp(1.3, 1, easeOut(prog(k, 0, 0.3)))} fx={600} fy={1120}>
        <Asador t={t} plancha={820} letrero={false} />
        <g transform="rotate(-6 540 1150)"><rect x={-200} y={700} width={1500} height={1100} rx={46} fill="url(#fpMadera)" /></g>
        <Filete id="e2m" t={t} x={640} y={1190} s={2.6} r={-6} moja={1} brillo={br > 0 && br < 1 ? br : -1} boca="o" mx={-0.6} my={-0.5} cs={0.66} />
        {gotas.map(([x, y, s], i) => <Gotita key={i} t={t} i={i} x={x + Math.sin(t * 3 + i) * 8} y={y} s={s} boca={i % 2 ? 'risa' : 'feliz'} brazos={0.5 + 0.5 * Math.sin(t * 4 + i)} mx={0.3} />)}
        <Gotita t={t} i={7} x={lerp(760, 1060, cae)} y={lerp(1520, 1700, easeIn(cae))} r={cae * 60} s={1.3} boca="o" brazos={1} />
        {br > 0 && br < 1 ? <Estrella x={lerp(200, 1000, br)} y={lerp(1000, 900, br)} k={br} s={1.4} /> : null}
        <Rot x={280} y={1390} ax={430} ay={1290} k={prog(t, tAg - 0.2, tAg + 0.1)}>agua</Rot>
      </CamB>
      <Vin />
    </g>
  );
};

// Sartén al fondo arriba a la derecha (humeando)
const SartenAlto: React.FC<{t: number}> = ({t}) => (
  <g>
    <Sarten x={880} y={760} s={0.62} m={1} />
    <Vaho t={t} x={880} y={720} w={260} n={6} alto={300} o={0.45} />
  </g>
);
const Salero: React.FC<{x: number; y: number}> = ({x, y}) => (
  <g transform={`translate(${x} ${y})`}>
    <Sombra x={0} y={90} rx={80} />
    <g filter="url(#fpVidrio)"><rect x={-56} y={-90} width={112} height={180} rx={30} fill="#E8F2F6" /></g>
    <rect x={-50} y={-10} width={100} height={92} rx={24} fill="#FFFFFF" opacity={0.9} />
    <g filter="url(#fpMetal)"><rect x={-58} y={-120} width={116} height={44} rx={16} fill="#B8C0C4" /></g>
  </g>
);

// e3 · «Casi tres cuartas partes de un filete crudo es agua.»
const EscTresCuartos: React.FC<E> = ({t, c}) => {
  const tTr = c('tres'), tFi = c('filete'), tCr = c('crudo'), tAg = c('agua');
  if (t < tFi) {
    const sube = easeOut(prog(t, 0, 0.95)) * 0.71, llave = ease(prog(t, tTr - 0.1, tTr + 0.25));
    const top = 1360 - 640 * sube;
    return (
      <g>
        <LuzDefs /><MisDefs />
        <CamB z={lerp(1.08, 1, prog(t, 0, tFi))} fx={540} fy={1040}>
          <Asador t={t} plancha={1500} />
          <Sarten x={540} y={1440} s={1.6} />
          <Lado id="e3" t={t} x={540} y={1040} w={800} h={640} agua={sube} boca={t < tTr ? 'o' : 'feliz'} my={0.5} cs={0.9} />
          {Array.from({length: 6}, (_, i) => <Gotita key={i} t={t} i={i} x={230 + ((i * 117 + t * 90) % 620)} y={1300 - rnd(i, 3) * 340 * (sube / 0.71) + Math.sin(t * 4 + i) * 12} s={0.62} boca="risa" brazos={0.5} />)}
          {llave > 0 ? (
            <g opacity={llave}>
              <path d={`M965 1360 Q1000 1360 1000 ${lerp(1360, 1320, llave)} L1000 ${lerp(1360, (1360 + top) / 2 + 20, llave)} Q1000 ${(1360 + top) / 2} 1030 ${(1360 + top) / 2} Q1000 ${(1360 + top) / 2} 1000 ${lerp(1360, (1360 + top) / 2 - 20, llave)} L1000 ${lerp(1360, top + 40, llave)} Q1000 ${top} 965 ${top}`} stroke="#DFF6FF" strokeWidth={10} fill="none" strokeLinecap="round" />
            </g>
          ) : null}
          <g transform={`translate(540 1250) scale(${back(prog(t, tTr - 0.05, tTr + 0.25))})`}>
            <rect x={-200} y={-100} width={400} height={150} rx={40} fill="#0C2A48" opacity={0.75} />
            <Txt x={0} y={30} s={130} c="#FFFFFF">71 %</Txt>
          </g>
        </CamB>
        <Vin />
      </g>
    );
  }
  const k = t - tFi, ag = golpe(t, tAg, 0.5);
  return (
    <g>
      <LuzDefs /><MisDefs />
      <CamB z={lerp(1.35, 1, easeOut(prog(k, 0, 0.3)))} fx={540} fy={1000}>
        <rect x={-600} y={-600} width={2280} height={3200} fill="#1E5C9A" />
        <rect x={-600} y={-600} width={2280} height={3200} fill="url(#fpAzul)" opacity={0.6} />
        <g filter="url(#fpCarne)">
          {Array.from({length: 7}, (_, i) => <rect key={i} x={-300} y={470 + i * 175 + Math.sin(t * 2 + i) * 6} width={1700} height={118} rx={59} fill={i % 2 ? '#C42A36' : '#B0202E'} />)}
        </g>
        {Array.from({length: 7}, (_, i) => <path key={i} d={`M-200 ${500 + i * 175} q200 -14 400 0 t400 0 t400 0 t400 0`} stroke="#FF9AA0" strokeWidth={6} fill="none" opacity={0.5} />)}
        {Array.from({length: 9}, (_, i) => {
          const fila = i % 3, x = ((i * 240 + t * (110 + fila * 30)) % 1300) - 100;
          return <Gotita key={i} t={t} i={i} x={x} y={675 + fila * 350 + Math.sin(t * 5 + i) * 6} s={0.78 * (1 + ag * 0.2)} r={Math.sin(t * 4 + i) * 10} boca={t > tAg ? 'risa' : 'feliz'} brazos={t > tAg - 0.1 ? 1 : 0.4} />;
        })}
        <Rot x={780} y={590} ax={640} ay={700} k={prog(t, tFi + 0.1, tFi + 0.4)}>fibra</Rot>
        <Rot x={280} y={1250} ax={420} ay={1370} k={prog(t, tAg - 0.15, tAg + 0.15)}>agua</Rot>
        <g transform={`translate(800 1300) scale(${0.8 + golpe(t, tAg, 0.3) * 0.2})`}><rect x={-150} y={-70} width={300} height={110} rx={30} fill="#0C2A48" opacity={0.85} /><Txt x={0} y={16} s={90} c="#FFFFFF">71 %</Txt></g>
        <Fuente x={540} y={1400} texto="USDA" k={prog(t, tCr - 0.1, tCr + 0.2)} />
      </CamB>
      <Vin />
    </g>
  );
};

// Nubarrón rojo
const Nubarron: React.FC<{t: number; x: number; y: number; s?: number}> = ({t, x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {Array.from({length: 8}, (_, i) => <ellipse key={i} cx={(i - 3.5) * 90} cy={Math.sin(i * 1.7) * 30 + Math.sin(t * 3 + i) * 6} rx={120} ry={90} fill="url(#fpNube)" />)}
    <path d="M-20 60 L-60 180 L0 160 L-30 280" stroke="#FFE680" strokeWidth={14} fill="none" strokeLinejoin="round" opacity={Math.floor(t * 10) % 3 ? 1 : 0.2} />
  </g>
);

// e4 · «Esa agua hierve en la sartén. ¡Ssss! Y empieza el problema.»
const EscHierve: React.FC<E> = ({t, c}) => {
  const tHi = c('hierve'), tSs = c('Ssss'), tY = c('Y'), tPr = c('problema');
  if (t < tY) {
    const hi = prog(t, tHi - 0.1, tHi + 0.2), ss = easeOut(prog(t, tSs - 0.1, tSs + 0.35)), sh = tiembla(t, golpe(t, tSs, 0.7) * 1.5 + hi * 0.15);
    return (
      <g>
        <LuzDefs /><MisDefs />
        <CamB z={1.04 - 0.04 * prog(t, 0, tY) + golpe(t, tSs, 0.3) * 0.05} fx={540 + sh.x} fy={1040 + sh.y}>
          <Asador t={t} plancha={1900} />
          <Llamas t={t} x={540} y={1600} w={900} h={1.2 + hi * 0.4} />
          <SartenCorte t={t} y={1310} burb={hi} />
          {Array.from({length: 9}, (_, i) => {
            const vuela = t > tSs ? prog(t, tSs + i * 0.05, tSs + 0.6 + i * 0.05) : 0;
            return <Gotita key={i} t={t} i={i} x={190 + i * 88 + Math.sin(t * 26 + i) * 6 * hi} y={1258 + Math.cos(t * 22 + i) * 5 * hi - vuela * 500} s={0.58 * (1 - vuela * 0.6)} o={1 - vuela} boca={hi > 0 ? 'o' : 'feliz'} brazos={hi} />;
          })}
          <Lado id="e4" t={t} x={540} y={1046} w={720} h={330} gris={hi * 0.25} boca={t < tHi ? 'feliz' : 'o'} my={0.7} sq={golpe(t, tSs, 0.4)} />
          <LetraNeon x={150} y={760} l="A" c={ROJO} s={0.8} />
          <NubeVapor t={t} x={540} y={760} k={ss} w={1.5} />
          {ss > 0 ? <g transform={`translate(540 800) scale(${back(prog(t, tSs - 0.05, tSs + 0.2))}) rotate(${Math.sin(t * 30) * 2})`}><Txt x={0} y={50} s={170} c="#B8323C" ls={10}>¡SSSS!</Txt></g> : null}
        </CamB>
        <Vin />
      </g>
    );
  }
  const k = t - tY, nub = ease(prog(t, tPr - 0.5, tPr + 0.2)), rayo = golpe(t, tPr + 0.05, 0.25);
  return (
    <g>
      <LuzDefs /><MisDefs />
      <CamB z={lerp(0.92, 1.02, prog(k, 0, 1.2))} fx={540} fy={1080}>
        <Asador t={t} neon={0.6} />
        <Llamas t={t} x={540} y={1500} w={640} h={1.3} />
        <Sombra x={540} y={1420} rx={460} />
        <Sarten x={540} y={1300} s={1.6} m={1} />
        <Vaho t={t} x={540} y={1180} w={700} n={10} alto={700} o={0.75} />
        <Filete id="e4b" t={t} x={540} y={1255} s={1.3} persp={0.75} moja={0.6} gris={0.3} boca="triste" my={-0.8} />
        {[0, 1, 2].map((i) => <Gotita key={i} t={t} i={i} x={260 + i * 280} y={1190 - Math.abs(Math.sin(t * 6 + i)) * 80} s={0.75} boca="risa" brazos={1} />)}
        <Nubarron t={t} x={lerp(-400, 540, nub)} y={720} s={1.2} />
        <LetraNeon x={170} y={880} l="A" c={ROJO} s={0.85} />
      </CamB>
      <rect x={0} y={0} width={1080} height={1920} fill="#FFF4E0" opacity={rayo * 0.5} />
      <Vin />
    </g>
  );
};

// Letrero «DORADO» de neón con flecha
const CartelDorado: React.FC<{t: number; x: number; y: number; s?: number; k?: number}> = ({t, x, y, s = 1, k = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse rx={360} ry={180} fill="url(#fpAmbarLuz)" opacity={0.3 + 0.7 * k} />
    <rect x={-250} y={-80} width={500} height={150} rx={30} fill="#1A0E06" stroke={AMBAR} strokeWidth={10} filter="url(#fpNeon)" opacity={lerp(0.3, 1, k)} />
    <g filter="url(#fpNeon)" opacity={lerp(0.3, 1, k)}><Txt x={0} y={28} s={88} c="#FFD27A" ls={6}>DORADO</Txt></g>
  </g>
);

// e5 · «Mientras hierve, no pasa de cien grados. El dorado pide más.»
const EscCien: React.FC<E> = ({t, c}) => {
  const tHi = c('hierve'), tCi = c('cien'), tEl = c('El'), tDo = c('dorado'), tPi = c('pide');
  const v = t < tCi ? lerp(25, 100, easeIn(prog(t, 0.1, tCi))) : 100 + 7 * Math.sin((t - tCi) * 32) * golpe(t, tCi, 0.7);
  if (t < tEl) {
    return (
      <g>
        <LuzDefs /><MisDefs />
        <CamB z={1 + 0.05 * prog(t, 0, tEl) + golpe(t, tCi, 0.3) * 0.04} fx={540} fy={1000}>
          <Asador t={t} plancha={1500} lx={360} />
          <Llamas t={t} x={320} y={1560} w={360} h={1} />
          <Sombra x={320} y={1480} rx={280} />
          <Sarten x={320} y={1400} s={0.95} m={-1} />
          <SartenCorteBurb t={t} x={320} y={1360} />
          <Filete id="e5" t={t} x={320} y={1365} s={0.78} persp={0.75} gris={0.35} moja={0.6} boca="triste" mx={0.6} my={-0.6} />
          <Vaho t={t} x={320} y={1280} w={300} n={8} alto={420} o={0.6} />
          <Termo t={t} x={790} y={1040} s={0.95} v={v} techo={ease(prog(t, tHi - 0.1, tHi + 0.4))} boca={t < tCi ? 'feliz' : 'o'} mx={-0.5} my={-0.6} sq={golpe(t, tCi, 0.4)} r={Math.sin((t - tCi) * 30) * 3 * golpe(t, tCi, 0.6)} />
          <Estrella x={790} y={1040 + TY(100) * 0.95 - 20} k={prog(t, tCi, tCi + 0.35)} s={1.1} c="#FFFFFF" />
          <LetraNeon x={140} y={1000} l="A" c={ROJO} s={0.75} />
        </CamB>
        <Vin />
      </g>
    );
  }
  const k = t - tEl, kd = Math.max(ease(prog(t, tDo - 0.1, tDo + 0.15)), 0.15) + golpe(t, tPi, 0.4) * 0.3 + golpe(t, c('más'), 0.4) * 0.3;
  return (
    <g>
      <LuzDefs /><MisDefs />
      <CamB z={lerp(1.18, 1, easeOut(prog(k, 0, 0.35)))} fx={540} fy={1000}>
        <Asador t={t} plancha={1520} neon={0.5} letrero={false} />
        <Termo t={t} x={300} y={1040} s={0.95} v={v + Math.sin(t * 40) * 1.5} techo={1} zona={kd} boca="triste" mx={1} my={-1} />
        <CartelDorado t={t} x={720} y={680} s={0.9 * (1 + golpe(t, tPi, 0.3) * 0.08 + golpe(t, c('más'), 0.3) * 0.08)} k={kd} />
        {[0, 1].map((i) => <path key={i} d="M0 40 L0 -40 M-30 -10 L0 -40 L30 -10" transform={`translate(${620 + i * 200} ${830 - ((t * 120 + i * 40) % 60)})`} stroke={AMBAR} strokeWidth={14} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={prog(t, tPi - 0.1, tPi + 0.1)} filter="url(#fpNeon)" />)}
        <Filete id="e5o" t={t} x={720} y={1040} s={0.55} oro={1} persp={0.4} boca="risa" mx={-0.8} cs={0.8} sq={golpe(t, tDo, 0.3)} />
        <path d={`M370 ${1040 + TY(150) * 0.95} Q480 ${1040 + TY(150) * 0.95 - 40} 470 700`} stroke={AMBAR} strokeWidth={6} strokeDasharray="14 12" strokeDashoffset={-t * 60} fill="none" opacity={kd} />
        <Sombra x={760} y={1500} rx={260} />
        <Sarten x={760} y={1420} s={0.75} m={1} />
        <Filete id="e5p" t={t} x={760} y={1392} s={0.6} persp={0.75} gris={0.45} moja={0.5} boca="triste" my={-0.8} cs={0.8} />
        <Vaho t={t} x={760} y={1300} w={260} n={6} alto={300} o={0.5} />
      </CamB>
      <Vin />
    </g>
  );
};
// burbujas de agua hirviendo alrededor del filete en la sartén
const SartenCorteBurb: React.FC<{t: number; x: number; y: number}> = ({t, x, y}) => (
  <g>{Array.from({length: 12}, (_, i) => { const q = (t * 1.4 + rnd(i, 7)) % 1; return <circle key={i} cx={x + (rnd(i, 8) - 0.5) * 420} cy={y - q * 90} r={6 + rnd(i, 9) * 9} fill="none" stroke="#fff" strokeWidth={4} opacity={0.8 * (1 - q)} />; })}</g>
);

// Parrilla vista desde arriba (fondo cenital)
const ParrillaArriba: React.FC<{t: number}> = ({t}) => (
  <g>
    <rect x={-800} y={-600} width={2680} height={3200} fill="#120C0A" />
    {Array.from({length: 30}, (_, i) => <rect key={i} x={-600 + i * 80} y={-600} width={22} height={3200} fill="#2E2826" />)}
    {Array.from({length: 18}, (_, i) => <ellipse key={`b${i}`} cx={rnd(i, 51) * 1200 - 60} cy={420 + rnd(i, 52) * 1300} rx={70} ry={50} fill="url(#fpBrasa)" opacity={0.22 + 0.15 * Math.sin(t * 3 + i)} />)}
    <Chispas t={t} y0={1700} y1={420} n={18} />
  </g>
);

// Bandera blanca
const Bandera: React.FC<{t: number; x: number; y: number; k: number}> = ({t, x, y, k}) => (k <= 0 ? null : (
  <g transform={`translate(${x} ${y}) scale(${back(k)})`}>
    <rect x={-6} y={-220} width={12} height={240} rx={6} fill="#C8A070" />
    <path d={`M6 -216 Q60 ${-236 + Math.sin(t * 9) * 14} 120 -212 Q${126 + Math.sin(t * 9 + 1) * 8} -170 120 -130 Q60 ${-150 + Math.sin(t * 9 + 2) * 14} 6 -136 Z`} fill="#FFFFFF" />
  </g>
));

// e6 · «Gana el agua: A se cuece y sale pálido. ¿Y el B?»
const EscGana: React.FC<E> = ({t, c}) => {
  const tGa = c('Gana'), tA = c('A'), tCu = c('cuece'), tPa = c('pálido'), tB = c('B'), tY = tB - 0.27;
  if (t < tY) {
    const gris = ease(prog(t, tCu - 0.2, tCu + 0.5)) * 0.95, jugo = ease(prog(t, tCu - 0.1, tPa + 0.3));
    return (
      <g>
        <LuzDefs /><MisDefs />
        <CamB z={lerp(1.0, 1.08, prog(t, 0, tY)) + golpe(t, tPa, 0.3) * 0.04} fx={540} fy={1010} rot={lerp(-2, 2, prog(t, 0, tY))}>
          <ParrillaArriba t={t} />
          <SartenArriba x={540} y={1020} rm={140}>
            <ellipse rx={lerp(230, 360, jugo)} ry={lerp(160, 300, jugo)} fill="url(#fpJugo)" />
            {Array.from({length: 14}, (_, i) => { const a = (i / 14) * Math.PI * 2, rr = lerp(240, 320, rnd(i, 3)) * lerp(0.9, 1, jugo); return <circle key={i} cx={Math.cos(a) * rr} cy={Math.sin(a) * rr * 0.85} r={(6 + 8 * rnd(i, 4)) * (0.6 + 0.4 * Math.sin(t * 8 + i))} fill="none" stroke="#FFE8E0" strokeWidth={4} opacity={0.7} />; })}
          </SartenArriba>
          <Filete id="e6" t={t} x={540} y={1000} s={1.1} gris={gris} moja={0.5 * (1 - gris)} boca={t < tA ? 'o' : 'triste'} my={0.3} sq={golpe(t, tPa, 0.35)} />
          <Vaho t={t} x={540} y={1000} w={600} n={8} alto={500} o={0.45} />
          {[[220, 760], [860, 770], [880, 1300]].map(([x, y], i) => <Gotita key={i} t={t} i={i} x={x} y={y - Math.abs(Math.sin(t * 7 + i)) * 50 * prog(t, tGa - 0.1, tGa + 0.1)} s={0.85} boca="risa" brazos={prog(t, tGa - 0.1, tGa + 0.1)} />)}
          <Bandera t={t} x={230} y={1350} k={prog(t, tPa - 0.1, tPa + 0.2)} />
          <LetraNeon x={170} y={560} l="A" c={ROJO} s={0.9} tacha={prog(t, tA, tA + 0.25)} />
        </CamB>
        <Vin />
      </g>
    );
  }
  const off = lerp(1100, 0, easeOut(prog(t, tY - 0.02, tY + 0.22)));
  return (
    <g>
      <LuzDefs /><MisDefs />
      <CamB z={1 + golpe(t, tB, 0.3) * 0.05} fx={540} fy={1010}>
        <ParrillaArriba t={t} />
        <g transform={`translate(${off} 0)`}>
          <SartenArriba x={540} y={1020} rm={40} />
          <Filete id="e6b" t={t} x={540} y={1000} s={1.1} r={-4} boca="feliz" mx={-0.2} my={-0.2} sq={golpe(t, tB, 0.3)} />
          <Rollo x={1000} y={1440} s={0.6} r={-30} />
          <LetraNeon x={900} y={580} l="B" c={AMBAR} s={back(prog(t, tB - 0.1, tB + 0.15))} />
        </g>
        {off > 50 ? Array.from({length: 10}, (_, i) => <rect key={i} x={-100 + rnd(i, 3) * 1200} y={450 + i * 120} width={500} height={10} rx={5} fill="#fff" opacity={0.35 * (off / 1100)} />) : null}
      </CamB>
      <Vin />
    </g>
  );
};

// Tabla de cortar (vista desde arriba, girada)
const Tabla: React.FC = () => (
  <g>
    <Sombra x={560} y={1520} rx={520} o={0.9} />
    <g transform="rotate(-6 540 1150)" filter="url(#vDuro)"><rect x={90} y={830} width={900} height={660} rx={46} fill="url(#fpMadera)" /></g>
    <g transform="rotate(-6 540 1150)">{Array.from({length: 7}, (_, i) => <path key={i} d={`M110 ${880 + i * 90} q200 ${10 * Math.sin(i)} 420 0 t420 0`} stroke="#8E5428" strokeWidth={4} fill="none" opacity={0.35} />)}</g>
  </g>
);

// e7 · «Pasó por un papel: sin agua, sube de cien grados. ¡Dorado!»
const EscPapel: React.FC<E> = ({t, c}) => {
  const tPa = c('papel'), tSi = c('sin'), tSu = c('sube'), tCi = c('cien'), tGr = c('grados'), tDo = c('Dorado');
  if (t < tSi) {
    const baja = easeIn(prog(t, 0, tPa)), sube = easeIn(prog(t, tPa + 0.25, tSi + 0.05));
    const hy = lerp(720, 1140, baja) - sube * 900, hr = lerp(-14, -6, baja) + sube * 20;
    const rr = -6 * Math.PI / 180;
    return (
      <g>
        <LuzDefs /><MisDefs />
        <CamB z={1.02 + golpe(t, tPa, 0.3) * 0.05} fx={540} fy={1080}>
          <Asador t={t} plancha={820} letrero={false} />
          <Tabla />
          <Filete id="e7" t={t} x={540} y={1140} s={1.25} r={-6} boca={t < tPa ? 'o' : 'feliz'} my={t < tPa ? -1 : 0} sq={golpe(t, tPa, 0.3)} moja={t < tPa ? 0.5 : 0} />
          {POSG.slice(0, 6).map((p, i) => {
            const px = 540 + 1.25 * (p.x * Math.cos(rr) - p.y * Math.sin(rr)), py = 1140 + 1.25 * (p.x * Math.sin(rr) + p.y * Math.cos(rr));
            return <Gotita key={i} t={t} i={i} x={px} y={(t < tPa ? py : py - sube * 900)} r={t < tPa ? 0 : sube * 20} s={0.7} boca="o" my={-1} brazos={t < tPa ? 0.8 : 1} />;
          })}
          <g transform={`translate(540 ${hy}) rotate(${hr})`} filter="url(#fpPapel)" opacity={t > tPa && t < tPa + 0.25 ? 0.92 : 1}>
            <rect x={-340} y={-230} width={680} height={460} rx={14} fill="#FBF8F2" />
          </g>
          <g transform={`translate(540 ${hy}) rotate(${hr})`}>
            {Array.from({length: 40}, (_, i) => <circle key={i} cx={-300 + (i % 8) * 86} cy={-190 + Math.floor(i / 8) * 95} r={6} fill="#D8D0C2" />)}
            {t > tPa ? Array.from({length: 7}, (_, i) => <ellipse key={i} cx={(rnd(i, 61) - 0.5) * 480} cy={(rnd(i, 62) - 0.5) * 280} rx={50} ry={36} fill="#BFD8E8" opacity={0.6} />) : null}
          </g>
          <Rollo x={880} y={560} s={0.6} r={8} />
          <Salero x={960} y={1460} />
          <LetraNeon x={150} y={760} l="B" c={AMBAR} s={0.8} />
        </CamB>
        <Vin />
      </g>
    );
  }
  if (t < tDo) {
    const v = t < tSu ? 55 + (t - tSi) * 20 : t < tCi ? lerp(65, 100, ease(prog(t, tSu, tCi))) : lerp(100, 165, easeOut(prog(t, tCi, tGr + 0.35)));
    const oro = ease(prog(t, tSu, tDo + 0.1));
    return (
      <g>
        <LuzDefs /><MisDefs />
        <CamB z={lerp(1.12, 1, easeOut(prog(t, tSi, tSi + 0.3))) + golpe(t, tCi, 0.3) * 0.04} fx={540} fy={1000}>
          <Asador t={t} plancha={1520} lx={400} />
          <Llamas t={t} x={330} y={1580} w={360} h={1.1} />
          <Sombra x={330} y={1490} rx={280} />
          <Sarten x={330} y={1410} s={0.95} m={-1} />
          <Filete id="e7s" t={t} x={330} y={1372} s={0.8} persp={0.75} oro={oro} boca={oro > 0.5 ? 'risa' : 'feliz'} mx={0.6} my={-0.5} />
          {oro > 0.2 ? <Chispas t={t} x0={150} x1={520} y0={1380} y1={1000} n={16} c="#FFD060" vel={2.5} /> : null}
          <Termo t={t} x={800} y={1040} s={0.92} v={v} zona={prog(v, 100, 130)} boca={v > 100 ? 'risa' : 'feliz'} mx={-0.6} my={-0.4} sq={golpe(t, tSi + 0.1, 0.5) + golpe(t, tCi, 0.3)} />
          <Estrella x={800} y={1040 + TY(100) * 0.92} k={prog(t, tCi, tCi + 0.4)} s={1.2} />
          <Estrella x={760} y={1040 + TY(160) * 0.92} k={prog(t, tGr + 0.2, tGr + 0.6)} s={1} />
          <LetraNeon x={140} y={980} l="B" c={AMBAR} s={0.75} />
        </CamB>
        <Vin />
      </g>
    );
  }
  const k = t - tDo;
  return (
    <g>
      <LuzDefs /><MisDefs />
      <CamB z={lerp(1.35, 1.05, easeOut(prog(k, 0, 0.35)))} fx={540} fy={1040} rot={Math.sin(t * 3) * 1.5}>
        <ParrillaArriba t={t} />
        {Array.from({length: 16}, (_, i) => <path key={i} d={`M540 1040 L${540 + Math.cos(i * 0.39 + t) * 1400} ${1040 + Math.sin(i * 0.39 + t) * 1400} L${540 + Math.cos(i * 0.39 + t + 0.12) * 1400} ${1040 + Math.sin(i * 0.39 + t + 0.12) * 1400} Z`} fill="#FFB040" opacity={0.12} />)}
        <SartenArriba x={540} y={1060} rm={130} />
        <Filete id="e7d" t={t} x={540} y={1040} s={1.25} oro={1} boca="risa" sq={golpe(t, tDo, 0.3)} />
        {[0, 1, 2, 3, 4].map((i) => <Estrella key={i} x={540 + Math.cos(i * 1.3) * 380} y={1040 + Math.sin(i * 1.3) * 300} k={prog(t, tDo + i * 0.06, tDo + 0.45 + i * 0.06)} s={1.1} />)}
        <Chispas t={t} x0={140} x1={940} y0={1500} y1={600} n={26} c="#FFD060" vel={3} />
        <LetraNeon x={170} y={600} l="B" c={AMBAR} s={1} />
      </CamB>
      <Vin />
    </g>
  );
};

// Cubiertos
const Tenedor: React.FC<{x: number; y: number; r?: number}> = ({x, y, r = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${r})`} filter="url(#fpMetal)">
    <rect x={-10} y={-20} width={20} height={240} rx={10} fill="url(#fpCuchillo)" />
    <path d="M-30 -20 L-30 -110 M-10 -20 L-10 -110 M10 -20 L10 -110 M30 -20 L30 -110" stroke="#D8E0E4" strokeWidth={10} strokeLinecap="round" />
    <rect x={-34} y={-36} width={68} height={24} rx={10} fill="#D8E0E4" />
  </g>
);
const Mesa: React.FC<{y: number}> = ({y}) => (
  <g>
    <rect x={-800} y={y} width={2680} height={1400} fill="url(#fpMadera)" />
    <rect x={-800} y={y} width={2680} height={1400} fill="#fff" filter="url(#madera)" opacity={0.5} />
    <rect x={-800} y={y} width={2680} height={14} fill="#FFD8A0" opacity={0.5} />
  </g>
);

// e8 · «Un papel, diez segundos, y el filete dora de verdad.»
const EscDuelo: React.FC<E> = ({t, c}) => {
  const tPa = c('papel'), tDi = c('diez'), tY = c('y'), tDo = c('dora');
  if (t < tY) {
    const sube = back(prog(t, tPa - 0.1, tPa + 0.2));
    return (
      <g>
        <LuzDefs /><MisDefs />
        <CamB z={lerp(1.0, 1.06, prog(t, 0, tY))} fx={540} fy={1060}>
          <Asador t={t} plancha={1900} />
          <Mesa y={1180} />
          <path d={`M440 430 L640 430 L${540 + 260} 1260 L${540 - 260} 1260 Z`} fill="#FFF4D0" opacity={0.14 * sube} />
          <Plato x={260} y={1360} s={0.72}><Filete id="e8a" t={t} x={0} y={-20} s={0.68} persp={0.7} gris={1} boca="triste" my={0.5} mx={0.5} r={8} /></Plato>
          <Plato x={820} y={1360} s={0.72}><Filete id="e8b" t={t} x={0} y={-20} s={0.68} persp={0.7} oro={1} boca="risa" mx={-0.5} /></Plato>
          <Vaho t={t} x={820} y={1260} w={240} n={6} alto={320} o={0.5} />
          <Rollo x={540} y={lerp(1300, 1110, sube)} s={0.62} brillo={0.5 * sube + golpe(t, tPa, 0.5)} />
          <Crono t={t} x={540} y={830} s={0.42 * back(prog(t, tDi - 0.1, tDi + 0.15))} num="10 s" aguja={t * 6} brillo={golpe(t, tDi, 0.4)} />
          <Tenedor x={60} y={1500} r={-20} />
          <Tenedor x={1020} y={1500} r={20} />
          <LetraNeon x={170} y={1080} l="A" c={ROJO} s={0.7} />
          <LetraNeon x={910} y={1080} l="B" c={AMBAR} s={0.7} />
        </CamB>
        <Vin />
      </g>
    );
  }
  const k = t - tY, de = golpe(t, tDo, 0.5);
  return (
    <g>
      <LuzDefs /><MisDefs />
      <CamB z={lerp(1.3, 1.02, easeOut(prog(k, 0, 0.3))) + 0.04 * prog(t, tDo, tDo + 0.9)} fx={560} fy={1060}>
        <Asador t={t} plancha={1900} letrero={false} />
        <Mesa y={1240} />
        <Plato x={560} y={1330} s={1.45} />
        <Filete id="e8s" t={t} x={130} y={1520} s={0.42} persp={0.7} gris={1} boca="triste" my={0.8} r={20} cs={0.8} />
        <Lado id="e8" t={t} x={560} y={1120} w={820} h={360} oro={1} oroArriba={1} boca="risa" mx={-0.3} cs={0.85} sq={de * 0.6} />
        <Vaho t={t} x={560} y={950} w={500} n={7} alto={420} o={0.5} />
        <rect x={150} y={940} width={820} height={360} rx={80} fill="#FFF0C0" opacity={de * 0.5} />
        <Estrella x={880} y={960} k={prog(t, tDo, tDo + 0.4)} s={1.4} />
        <Estrella x={260} y={1000} k={prog(t, tDo + 0.1, tDo + 0.5)} s={1} />
        <Rot x={300} y={1400} ax={420} ay={1285} k={prog(t, tDo - 0.1, tDo + 0.2)}>costra</Rot>
        <Chispas t={t} x0={200} x1={900} y0={1250} y1={800} n={14} c="#FFD060" vel={2} />
      </CamB>
      <Vin />
    </g>
  );
};

// Avión de papel de «enviar»
const Enviar: React.FC<{x: number; y: number; s?: number; r?: number}> = ({x, y, s = 1, r = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <circle r={70} fill="#2F9468" />
    <path d="M-36 -4 L36 -30 L14 36 L2 10 Z" fill="#fff" />
    <path d="M2 10 L36 -30" stroke="#2F9468" strokeWidth={4} />
  </g>
);

// e9 · «Mándaselo a quien cocina el filete recién sacado del paquete.»
const EscPaquete: React.FC<E> = ({t, c}) => {
  const tMa = c('Mándaselo'), tRe = c('recién'), tPq = c('paquete');
  if (t < tRe) {
    const vu = easeOut(prog(t, tMa, tMa + 0.7));
    return (
      <g>
        <LuzDefs /><MisDefs />
        <CamB z={lerp(1.0, 1.06, prog(t, 0, tRe))} fx={540} fy={1060}>
          <Cocina t={t} />
          <Rollo x={990} y={1240} s={0.45} />
          <path d="M930 1180 L1060 1190 M950 1170 L1000 1230 M1040 1170 L990 1230" stroke="#C8C8D0" strokeWidth={2} opacity={0.6} />
          <Llamas t={t} x={740} y={1420} w={280} h={0.6} />
          <Sarten x={740} y={1340} s={0.66} m={1} />
          <Vaho t={t} x={740} y={1280} w={220} n={6} alto={340} o={0.5} />
          <Persona t={t} x={330} y={1060} boca="feliz" mx={-0.8} my={0.4} mI={{x: -150, y: 110 - vu * 40}} mD={{x: 300, y: 170}} camisa="#3F6F8F">
            <MovilMano x={-150} y={20 - vu * 40} s={0.9} r={-8} />
            <Bandeja x={380} y={190} s={0.46} r={14}><Filete id="e9a" t={t} x={0} y={0} s={0.5} persp={0.3} moja={1} boca="o" my={0.6} cs={0.9} /></Bandeja>
          </Persona>
          {vu > 0 && vu < 1 ? <Enviar x={lerp(150, 120, vu)} y={lerp(1080, 620, vu)} s={0.8 + vu * 0.4} r={vu * 20} /> : null}
        </CamB>
        <Vin />
      </g>
    );
  }
  const k = t - tRe, inc = ease(prog(t, tRe, tPq - 0.25)), cae = easeIn(prog(t, tPq - 0.25, tPq)), spl = prog(t, tPq, tPq + 0.5);
  const fx = lerp(lerp(520, 600, inc), 600, cae), fy = lerp(lerp(1000, 1030, inc), 1400, cae);
  return (
    <g>
      <LuzDefs /><MisDefs />
      <CamB z={lerp(1.25, 1, easeOut(prog(k, 0, 0.3))) + golpe(t, tPq, 0.3) * 0.05} fx={540} fy={1100}>
        <Cocina t={t} />
        <Llamas t={t} x={600} y={1560} w={560} h={1} />
        <Sarten x={600} y={1440} s={1.25} m={1} />
        <Vaho t={t} x={600} y={1360} w={420} n={7} alto={500} o={0.55} />
        <g transform={`rotate(${inc * 28} 360 1000)`}>
          <Bandeja x={500} y={1000} s={1.0} />
          {cae <= 0 ? <Filete id="e9b" t={t} x={fx} y={fy} s={0.95} persp={0.35} moja={1} boca="o" my={0.8} r={inc * 10} /> : null}
          <path d="M-100 1000 Q120 1060 250 990" stroke="#3F6F8F" strokeWidth={90} fill="none" strokeLinecap="round" />
          <g filter="url(#fpPiel)"><circle cx={250} cy={990} r={48} fill="#E9B08A" /><ellipse cx={240} cy={950} rx={18} ry={30} fill="#E9B08A" /></g>
        </g>
        {cae > 0 ? <Filete id="e9c" t={t} x={600} y={lerp(1150, 1400, cae)} s={0.95} persp={0.75} moja={1} boca="o" my={0.8} r={lerp(30, 0, cae)} sq={golpe(t, tPq, 0.3)} /> : null}
        {Array.from({length: 4}, (_, i) => { const q = ((t * 1.6 + i * 0.25) % 1); return <Gotita key={i} t={t} i={i} x={720 + i * 30} y={1120 + q * 260} s={0.5} boca="o" brazos={1} o={1 - q} />; })}
        {spl > 0 && spl < 1 ? Array.from({length: 7}, (_, i) => <Gotita key={`s${i}`} t={t} i={i} x={600 + (i - 3) * 140 * spl} y={1380 - Math.sin(spl * Math.PI) * 260} s={0.55} boca="o" brazos={1} />) : null}
        <NubeVapor t={t} x={600} y={1200} k={easeOut(spl) * 0.8} />
      </CamB>
      <Vin />
    </g>
  );
};

// Encimera de piedra vista desde arriba
const Encimera: React.FC<{t: number}> = ({t}) => (
  <g>
    <rect x={-800} y={-600} width={2680} height={3200} fill="#3A3A46" />
    {Array.from({length: 60}, (_, i) => <circle key={i} cx={rnd(i, 71) * 1200 - 60} cy={380 + rnd(i, 72) * 1400} r={2 + rnd(i, 73) * 5} fill={i % 2 ? '#5A5A66' : '#24242E'} />)}
    <ellipse cx={540} cy={900} rx={700} ry={600} fill="url(#fpCalido)" opacity={0.35 + 0.05 * Math.sin(t * 2)} />
  </g>
);
// Mano que entra desde el borde de abajo (brazo + mano)
const ManoAbajo: React.FC<{x0: number; x: number; y: number; manga?: string}> = ({x0, x, y, manga = '#3F6F8F'}) => (
  <g>
    <path d={`M${x0} 2100 Q${(x0 + x) / 2} ${(2100 + y) / 2 + 80} ${x} ${y + 60}`} stroke={manga} strokeWidth={110} fill="none" strokeLinecap="round" />
    <g filter="url(#fpPiel)">
      <ellipse cx={x} cy={y} rx={78} ry={92} fill="#E9B08A" />
      {[-48, -16, 16, 48].map((d) => <ellipse key={d} cx={x + d} cy={y - 86} rx={20} ry={40} fill="#E9B08A" />)}
    </g>
  </g>
);

// e10 · «Hoy: sécalo con papel y sartén bien caliente.»
const EscSecalo: React.FC<E> = ({t, c}) => {
  const tSe = c('sécalo'), tPa = c('papel'), tSa = c('sartén'), tBi = c('bien'), tCa = c('caliente');
  if (t < tSa) {
    const pr = golpe(t, tSe, 0.35) + golpe(t, tPa, 0.35), moja = 1 - ease(prog(t, tSe, tSe + 0.6));
    return (
      <g>
        <LuzDefs /><MisDefs />
        <CamB z={lerp(1.08, 1.0, easeOut(prog(t, 0, 0.4))) + pr * 0.02} fx={540} fy={1060}>
          <Encimera t={t} />
          <Rollo x={850} y={620} s={0.6} r={6} hoja={0.5} />
          <Limon t={t} x={200} y={640} s={0.45} r={-10} boca="o" mx={0.6} my={0.6} />
          <Tabla />
          <Filete id="e10" t={t} x={500} y={1140} s={1.2} r={-6} moja={moja} cara={false} />
          <g transform={`translate(760 1130) rotate(8) scale(${1 - pr * 0.04})`} filter="url(#fpPapel)"><rect x={-200} y={-240} width={400} height={480} rx={12} fill="#FBF8F2" /></g>
          <g transform="translate(760 1130) rotate(8)">
            {Array.from({length: 20}, (_, i) => <circle key={i} cx={-160 + (i % 4) * 106} cy={-200 + Math.floor(i / 4) * 100} r={6} fill="#D8D0C2" />)}
            {Array.from({length: 6}, (_, i) => <ellipse key={`m${i}`} cx={(rnd(i, 81) - 0.5) * 300} cy={(rnd(i, 82) - 0.5) * 380} rx={60 * ease(prog(t, tSe - 0.1 + i * 0.05, tSe + 0.3 + i * 0.05))} ry={44 * ease(prog(t, tSe - 0.1 + i * 0.05, tSe + 0.3 + i * 0.05))} fill="#BFD8E8" opacity={0.65} />)}
          </g>
          {[[700, 980], [820, 1120], [720, 1270]].map(([x, y], i) => <Gotita key={i} t={t} i={i} x={x} y={y} s={0.72 * back(prog(t, tSe + i * 0.08, tSe + 0.25 + i * 0.08))} boca="o" brazos={1} my={-0.5} />)}
          <Cara t={t} x={430} y={1120} s={0.86} boca={t < tSe ? 'o' : 'feliz'} mx={0.7} my={0.2} />
          <ManoAbajo x0={900} x={800} y={1180 + pr * 20} />
          <ManoAbajo x0={160} x={250} y={1310} />
        </CamB>
        <Vin />
      </g>
    );
  }
  const k = t - tSa, entra = easeOut(prog(t, tBi - 0.2, tBi + 0.1)), ok = back(prog(t, tCa - 0.05, tCa + 0.2));
  return (
    <g>
      <LuzDefs /><MisDefs />
      <CamB z={lerp(1.25, 1, easeOut(prog(k, 0, 0.3))) + golpe(t, tBi + 0.1, 0.3) * 0.04} fx={540} fy={1060}>
        <Cocina t={t} calida={0.3} />
        <Llamas t={t} x={540} y={1530} w={620} h={1.4} />
        <Sombra x={540} y={1440} rx={400} />
        <Sarten x={540} y={1320} s={1.35} m={1} />
        {Array.from({length: 6}, (_, i) => <path key={i} d={`M${330 + i * 80} 1260 q20 -60 0 -120 t0 -120 t0 -120`} stroke="#FFFFFF" strokeWidth={5} fill="none" opacity={0.2 + 0.15 * Math.sin(t * 8 + i)} transform={`translate(${Math.sin(t * 5 + i) * 10} 0)`} />)}
        <Vaho t={t} x={540} y={1240} w={300} n={5} alto={500} o={0.35} />
        <Filete id="e10s" t={t} x={lerp(1100, 540, entra)} y={lerp(1600, 1285, entra)} s={0.95} persp={0.75} r={lerp(30, 0, entra)} boca={entra > 0.9 ? 'risa' : 'o'} my={0.5} sq={golpe(t, tBi + 0.1, 0.3)} />
        {entra > 0.9 ? <Chispas t={t} x0={300} x1={780} y0={1300} y1={900} n={18} c="#FFD060" vel={3} /> : null}
        <Termo t={t} x={900} y={980} s={0.38} v={185} zona={1} boca="risa" mx={-0.8} />
        <Rot x={300} y={800} ax={430} ay={1080} k={prog(t, tCa - 0.15, tCa + 0.15)}>caliente</Rot>
        {ok > 0 ? <g transform={`translate(700 760) scale(${ok})`}><circle r={70} fill="#2F9468" /><path d="M-32 0 L-8 26 L36 -24" stroke="#fff" strokeWidth={16} fill="none" strokeLinecap="round" strokeLinejoin="round" /></g> : null}
      </CamB>
      <Vin />
    </g>
  );
};

// e11 · «Compraste un buen corte, salió gris y acabó en la basura.»
const EscBasura: React.FC<E> = ({t, c}) => {
  const tCo = c('corte'), tSa = c('salió'), tGr = c('gris'), tAc = c('acabó'), tBa = c('basura');
  if (t < tSa) {
    return (
      <g>
        <LuzDefs /><MisDefs />
        <CamB z={lerp(1.0, 1.06, prog(t, 0, tSa))} fx={540} fy={1060}>
          <Cocina t={t} nevera={0.7} />
          <Cubo x={900} y={1380} s={0.7} />
          <Persona t={t} x={430} y={1080} boca="risa" ceja="feliz" mx={0.3} my={0.6} mI={{x: -170, y: 250}} mD={{x: 170, y: 250}} camisa="#3F6F8F">
            <Bandeja x={0} y={230} s={0.6 * (1 + golpe(t, tCo, 0.3) * 0.08)}><Filete id="e11a" t={t} x={0} y={-4} s={0.5} persp={0.3} boca="risa" cs={0.9} /></Bandeja>
          </Persona>
          <Estrella x={360} y={1260} k={prog(t, tCo - 0.1, tCo + 0.3)} s={0.8} />
          <Estrella x={560} y={1220} k={prog(t, tCo, tCo + 0.4)} s={0.6} />
        </CamB>
        <Vin />
      </g>
    );
  }
  const gris = ease(prog(t, tGr - 0.1, tGr + 0.3)), tilt = ease(prog(t, tBa - 0.5, tBa - 0.15)), cae = easeIn(prog(t, tBa - 0.15, tBa + 0.1));
  const caida = ease(prog(t, tSa, tBa));
  const bil = prog(t, tAc - 0.1, tAc + 0.9);
  return (
    <g>
      <LuzDefs /><MisDefs />
      <CamB z={lerp(1.15, 1.0, easeOut(prog(t, tSa, tSa + 0.3))) + golpe(t, tBa + 0.1, 0.3) * 0.04} fx={540} fy={1060}>
        <Cocina t={t} nevera={0.3} />
        <Cubo x={860 + tiembla(t, golpe(t, tBa + 0.1, 0.4)).x} y={1420} s={0.78} tapa={ease(prog(t, tSa, tSa + 0.4))} />
        <Persona t={t} x={380} y={1060} boca="triste" ceja="triste" caida={caida} mx={0.6} my={0.7} mI={{x: -190, y: 420}} mD={{x: 320, y: 230 + caida * 20}} camisa="#3F6F8F">
          <g transform={`translate(380 ${200 + caida * 20}) rotate(${tilt * 30})`}>
            <Plato x={0} y={0} s={0.55}>{cae <= 0 ? <Filete id="e11b" t={t} x={0} y={-20} s={0.6} persp={0.7} gris={gris} boca="triste" my={0.3} cs={0.85} /> : null}</Plato>
          </g>
        </Persona>
        {cae > 0 && cae < 1 ? <Filete id="e11c" t={t} x={lerp(760, 860, cae)} y={lerp(1260, 1320, cae)} s={0.32} persp={0.7} gris={1} boca="o" r={cae * 70} /> : null}
        {bil > 0 && bil < 1 ? <Billete t={t} x={lerp(760, 300, bil)} y={lerp(1240, 620, bil) + Math.sin(bil * 12) * 30} s={0.8} r={Math.sin(t * 6) * 15} /> : null}
      </CamB>
      <Vin />
    </g>
  );
};

// Bolsa de tela con la compra justa
const Bolsa: React.FC<{t: number; x: number; y: number; s?: number}> = ({t, x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <Sombra x={0} y={210} rx={230} />
    <Limon t={t} x={-80} y={-110} s={0.4} r={-20} />
    <Ajo t={t} x={90} y={-130} s={0.36} r={12} />
    <g filter="url(#fpTela)">
      <path d="M-120 -60 C-120 -200 120 -200 120 -60" stroke="#C8B490" strokeWidth={22} fill="none" />
      <path d="M-200 -60 L200 -60 L170 210 L-170 210 Z" fill="#E8D8B8" />
    </g>
    <path d="M-60 40 C-30 0 30 0 60 40 C30 80 -30 80 -60 40 Z" fill="#2F9468" opacity={0.8} />
  </g>
);

// e12 · «Con Caluru la lista del súper sale sola: compras lo justo y respiras.»
const EscCaluru: React.FC<E> = ({t, c}) => {
  const tCa = c('Caluru'), tLi = c('lista'), tSo = c('sola'), tCo = c('compras'), tJu = c('justo'), tRe = c('respiras');
  const items = [{nombre: 'Filete de res'}, {nombre: 'Limón'}, {nombre: 'Ajo'}, {nombre: 'Papel de cocina'}];
  if (t < tCo) {
    return (
      <g>
        <LuzDefs /><MisDefs />
        <CamB z={lerp(1.06, 1.0, easeOut(prog(t, 0, 0.4))) + golpe(t, tSo, 0.3) * 0.03} fx={540} fy={1040}>
          <Cocina t={t} calida={1} />
          <Persona t={t} x={190} y={1100} s={0.85} boca="feliz" ceja="feliz" mx={1} my={0.2} mI={{x: -150, y: 360}} mD={{x: 245, y: 70}} camisa="#3F6F8F">
            <Movil id="e12" x={530} y={-100} s={0.78} brillo={golpe(t, tSo, 0.6)} latido={golpe(t, tCa, 0.4)}>
              <PantallaLista t={t} items={items} tItems={-2} tMarca={tLi} paso={0.22} />
              <g transform="translate(0 260)">
                <rect x={-310} y={0} width={620} height={110} rx={26} fill="#2F9468" opacity={0.15 + 0.6 * golpe(t, tSo, 0.6)} />
                <Txt x={0} y={72} s={44} c="#1E6A4A">Lista hecha</Txt>
              </g>
            </Movil>
          </Persona>
          <Estrella x={900} y={700} k={prog(t, tSo, tSo + 0.4)} s={1.2} />
          <Estrella x={420} y={760} k={prog(t, tSo + 0.1, tSo + 0.5)} s={0.8} />
          <Filete id="e12b" t={t} x={430} y={1420} s={0.4} persp={0.6} oro={1} boca="risa" mx={0.5} my={-1} cs={0.85} />
          <Limon t={t} x={640} y={1430} s={0.45} boca="feliz" my={-1} />
          <Ajo t={t} x={840} y={1400} s={0.42} boca="risa" my={-1} mx={-0.3} />
        </CamB>
        <Vin />
      </g>
    );
  }
  const k = t - tCo, re = ease(prog(t, tRe - 0.05, tRe + 0.4));
  return (
    <g>
      <LuzDefs /><MisDefs />
      <CamB z={lerp(1.15, 1, easeOut(prog(k, 0, 0.3)))} fx={540} fy={1060}>
        <Cocina t={t} calida={1} />
        <Bolsa t={t} x={760} y={1200} s={0.85 * (1 + golpe(t, tCo, 0.3) * 0.06)} />
        <Cubo x={1000} y={1440} s={0.6} brillo={prog(t, tJu - 0.05, tJu + 0.4)} />
        <Persona t={t} x={360} y={1060 + re * 10} boca={re > 0.3 ? 'feliz' : 'risa'} ceja="feliz" caida={-0.1 + re * 0.25} mx={0.2} my={-0.2} mI={{x: -180, y: 380}} mD={{x: 190, y: 250}} camisa="#3F6F8F">
          <MovilMano x={200} y={170} s={0.9} r={10} />
        </Persona>
        {re > 0 && re < 1 ? [0, 1, 2].map((i) => <ellipse key={i} cx={420 + re * 160 + i * 30} cy={930 - i * 20} rx={30 + re * 40} ry={20 + re * 20} fill="#FFFFFF" opacity={0.6 * (1 - re)} />) : null}
        <Estrella x={1000} y={1260} k={prog(t, tJu, tJu + 0.4)} s={0.8} />
      </CamB>
      <Vin />
    </g>
  );
};

// e13 · «Si tienes iPhone, comenta APP y te envío Caluru.»
const EscCTA: React.FC<E> = ({t, d, c}) => {
  const tIp = c('iPhone'), tCo = c('comenta'), tAp = c('APP'), tEn = c('envío'), tCa = c('Caluru');
  const z = 1 + 0.06 * ease(prog(t, 0.2, 2.2)) * (1 - ease(prog(t, d - 0.5, d)));
  const ap = 1 + golpe(t, tAp, 0.35) * 0.15, luz = prog(t, tIp - 0.1, tIp + 0.15);
  return (
    <g>
      <LuzDefs /><MisDefs />
      <CamB z={z} fx={540} fy={1000}>
        <Asador t={t} claro={0.8} neon={0.45} plancha={1560} />
        <g transform={`translate(540 800) scale(${back(prog(t, 0, 0.25)) * (1 + golpe(t, tCo, 0.3) * 0.05)})`}>
          <path d="M-300 150 L-330 250 L-210 150 Z" fill="#FFF8EC" />
          <rect x={-440} y={-160} width={880} height={320} rx={70} fill="#FFF8EC" stroke="#1E6A4A" strokeWidth={10} />
          <g transform="translate(-300 0)">
            <ellipse rx={110} ry={130} fill="#9FE0FF" opacity={0.35 * luz} />
            <rect x={-62} y={-110} width={124} height={220} rx={24} fill="#141414" />
            <rect x={-52} y={-96} width={104} height={192} rx={16} fill={mix('#2A3438', '#2F9468', luz)} />
            <path d="M0 -30 C30 -30 40 10 0 40 C-40 10 -30 -30 0 -30 Z" fill="#F4EEDD" opacity={luz} />
          </g>
          <g transform={`translate(110 10) scale(${ap})`}><Txt x={0} y={76} s={210} c="#1E6A4A" ls={10}>APP</Txt></g>
        </g>
        <path d="M760 980 Q900 1060 800 1140" stroke="#2F9468" strokeWidth={10} fill="none" strokeDasharray="20 14" strokeDashoffset={-t * 80} opacity={prog(t, tEn - 0.2, tEn)} />
        <TarjetaCaluru t={t} t0={tEn} x={540} y={1200} desde="abajo" s={0.95 * (1 + golpe(t, tCa, 0.35) * 0.08)} />
        <Filete id="e13b" t={t} x={230} y={1370} s={0.55} persp={0.6} oro={1} boca="risa" mx={0.6} my={-0.8} sq={golpe(t, tCa, 0.3)} />
        <Filete id="e13a" t={t} x={850} y={1370} s={0.55} persp={0.6} gris={0.5} boca="feliz" mx={-0.6} my={-0.8} sq={golpe(t, tAp, 0.3)} />
        <Gotita t={t} i={1} x={110} y={1130} s={0.8} boca="risa" brazos={0.6 + 0.4 * Math.sin(t * 8)} mx={0.8} />
        <Gotita t={t} i={2} x={980} y={1050} s={0.7} boca="feliz" brazos={0.6 + 0.4 * Math.sin(t * 8 + 1)} mx={-0.8} />
        <Rollo x={540} y={1400} s={0.45} />
        <Estrella x={880} y={1130} k={prog(t, tCa, tCa + 0.4)} s={1} />
      </CamB>
      <Vin />
    </g>
  );
};

export const tramos: Tramo[] = [
  {de: 0, a: 0, C: EscGancho},
  {de: 1, a: 1, C: EscDiez},
  {de: 2, a: 2, C: EscMojado},
  {de: 3, a: 3, C: EscTresCuartos},
  {de: 4, a: 4, C: EscHierve},
  {de: 5, a: 5, C: EscCien},
  {de: 6, a: 6, C: EscGana},
  {de: 7, a: 7, C: EscPapel},
  {de: 8, a: 8, C: EscDuelo},
  {de: 9, a: 9, C: EscPaquete},
  {de: 10, a: 10, C: EscSecalo},
  {de: 11, a: 11, C: EscBasura},
  {de: 12, a: 12, C: EscCaluru},
  {de: 13, a: 13, C: EscCTA},
];
