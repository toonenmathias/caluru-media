import React from 'react';
import {Cam, Fuente, Txt, back, clamp, ease, easeIn, easeOut, golpe, lerp, prog, rnd} from '../base';
import type {E, P, Tramo} from '../base';
import {LuzDefs, Cara, Sombra, Vaho, Vin, Rot, G, Vol} from '../luz';
import type {Boca} from '../luz';
import {Movil, PantallaLista, TarjetaCaluru} from '../kit';

// ═════════════ «Mientras comes piña, la piña te come a ti» · prefijo pn ═════════════
// Paleta: amarillo piña, rosa lengua, verde azulado profundo (fondos), mostaza (detalles).

const PnDefs: React.FC = () => (
  <defs>
    <G id="pnPulpa" cx="50%" cy="50%" r="50%" c={[[0, '#FFF6C2'], [0.25, '#FFE477'], [0.8, '#F8C930'], [1, '#E9A81C']]} />
    <G id="pnDorada" cx="50%" cy="50%" r="50%" c={[[0, '#FFE08A'], [0.55, '#F2A93A'], [1, '#C0661A']]} />
    <G id="pnLengua" c={[[0, '#FFC9D0'], [0.5, '#F591A2'], [1, '#C94A64']]} />
    <G id="pnCarne" c={[[0, '#F2606E'], [0.6, '#C1303F'], [1, '#801628']]} />
    <G id="pnKiwi" cx="50%" cy="50%" r="50%" c={[[0, '#F2F7C8'], [0.3, '#B8E05A'], [0.85, '#6FAE2E'], [1, '#4D8A20']]} />
    <G id="pnPapaya" cx="50%" cy="58%" r="55%" c={[[0, '#FFD0A0'], [0.55, '#F7883A'], [1, '#D85F16']]} />
    <G id="pnHigo" cx="50%" cy="58%" r="55%" c={[[0, '#FBD8CA'], [0.4, '#EE7B8A'], [0.85, '#B8285A'], [1, '#7A1E4A']]} />
    <G id="pnMetal" c={[[0, '#FFF7C0'], [0.45, '#FFD43A'], [1, '#C48A0C']]} />
    <G id="pnHalo" cx="50%" cy="50%" r="50%" c={[[0, '#FFF1B8', 0.75], [0.5, '#FFE08A', 0.28], [1, '#FFE08A', 0]]} />
    <G id="pnHaloFrio" cx="50%" cy="50%" r="50%" c={[[0, '#DDF8FF', 0.85], [0.5, '#9ADFF2', 0.3], [1, '#9ADFF2', 0]]} />
    <G id="pnHaloVerde" cx="50%" cy="50%" r="50%" c={[[0, '#C8FFD8', 0.7], [0.5, '#7CF0A0', 0.25], [1, '#7CF0A0', 0]]} />
    <G id="pnFuegoA" cx="50%" cy="50%" r="50%" c={[[0, '#E8FAFF', 1], [0.35, '#6FC8FF', 0.85], [1, '#2A5CFF', 0]]} />
    <G id="pnPiel" c={[[0, '#FBD3B0'], [0.6, '#E8AC82'], [1, '#C98A62']]} />
    <G id="pnTomate" c={[[0, '#FF9A7A'], [0.5, '#E2412A'], [1, '#A82312']]} />
    <G id="pnSalch" c={[[0, '#E58A6A'], [0.6, '#B04A32'], [1, '#6E2414']]} />
    <G id="pnGota" c={[[0, '#FFFBD0'], [0.5, '#FFE15A'], [1, '#E0A010']]} />
    <G id="pnCelula" c={[[0, '#FFD6DE'], [0.6, '#F49AAE'], [1, '#D0607A']]} />
    <G id="pnLadrillo" c={[[0, '#FFE6EC'], [0.5, '#FFADC0'], [1, '#E0708C']]} />
    <G id="pnPinaEnt" c={[[0, '#FFD66A'], [0.6, '#E39A2A'], [1, '#A8601A']]} />
    <G id="pnMustia" c={[[0, '#C8A060'], [0.6, '#8A6230'], [1, '#5A3A18']]} />
    <G id="pnPlato" cx="50%" cy="50%" r="50%" c={[[0, '#FFFFFF'], [0.75, '#F2EEE6'], [0.86, '#D9D2C4'], [1, '#FFFFFF']]} />
    <G id="pnSarten" cx="50%" cy="50%" r="50%" c={[[0, '#3A3C40'], [0.8, '#202226'], [0.9, '#55585E'], [1, '#18191C']]} />
    <linearGradient id="pnPared" x1="0" y1="0" x2="0.4" y2="1"><stop offset="0" stopColor="#0E3036" /><stop offset="0.5" stopColor="#1C5A5E" /><stop offset="1" stopColor="#2A7470" /></linearGradient>
    <linearGradient id="pnParedC" x1="0" y1="0" x2="0.4" y2="1"><stop offset="0" stopColor="#F6E3B4" /><stop offset="0.6" stopColor="#FFF3D6" /><stop offset="1" stopColor="#F2CF84" /></linearGradient>
    <linearGradient id="pnMost" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#F7F2E8" /><stop offset="0.12" stopColor="#E4DCCC" /><stop offset="1" stopColor="#9C927E" /></linearGradient>
    <linearGradient id="pnPapel" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#FFFCF2" /><stop offset="1" stopColor="#E9DDC2" /></linearGradient>
    <linearGradient id="pnBoca" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2A0612" /><stop offset="0.7" stopColor="#6A1428" /><stop offset="1" stopColor="#A02E48" /></linearGradient>
    <linearGradient id="pnTejido" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#F7A0B0" /><stop offset="0.45" stopColor="#D8607A" /><stop offset="1" stopColor="#7A1A36" /></linearGradient>
    <linearGradient id="pnRayo" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#FFF4C8" stopOpacity="0.5" /><stop offset="1" stopColor="#FFF4C8" stopOpacity="0" /></linearGradient>
    <linearGradient id="pnNoche" x1="0" y1="0" x2="0.3" y2="1"><stop offset="0" stopColor="#0A1230" /><stop offset="0.6" stopColor="#18285A" /><stop offset="1" stopColor="#23345E" /></linearGradient>
    <linearGradient id="pnDia" x1="0" y1="0" x2="0.3" y2="1"><stop offset="0" stopColor="#FFDDA0" /><stop offset="0.6" stopColor="#FBE9C6" /><stop offset="1" stopColor="#E9B074" /></linearGradient>
    <linearGradient id="pnFrio" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#F4FDFF" /><stop offset="1" stopColor="#8CC8DC" /></linearGradient>
    <linearGradient id="pnMadera" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#C98A4E" /><stop offset="1" stopColor="#7E4A22" /></linearGradient>
    <linearGradient id="pnTabla" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#E8B880" /><stop offset="1" stopColor="#B87A44" /></linearGradient>
    <linearGradient id="pnPizarra" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#34463F" /><stop offset="1" stopColor="#18231F" /></linearGradient>
    <linearGradient id="pnFogon" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#10262C" /><stop offset="0.6" stopColor="#1C3C42" /><stop offset="1" stopColor="#0C1C20" /></linearGradient>
    <linearGradient id="pnCapa" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFFFFF" stopOpacity="0.85" /><stop offset="1" stopColor="#BFEFFF" stopOpacity="0.45" /></linearGradient>
    <Vol id="pnVPina" b={12} s="#A2650E" so={0.5} lo={0.55} e={0.5} ex={26} tex={['0.045', 2]} />
    <Vol id="pnVCarne" b={12} s="#5E0C1C" so={0.5} lo={0.45} e={0.6} ex={30} tex={['0.035', 2.4]} />
    <Vol id="pnVLengua" b={16} s="#9A2C46" so={0.45} lo={0.5} e={0.55} ex={30} tex={['0.07', 1.4]} />
    <Vol id="pnVMetal" b={5} s="#8A5A06" so={0.5} lo={0.7} e={0.9} ex={18} />
    <Vol id="pnVFruta" b={10} s="#3A2010" so={0.45} lo={0.5} e={0.5} ex={28} />
    <Vol id="pnVPiel" b={10} s="#8A4A2A" so={0.4} lo={0.45} e={0.3} ex={30} />
  </defs>
);

// ───────────────────────── piezas ─────────────────────────
const Chispas: React.FC<{x: number; y: number; k: number; n?: number; r0?: number; r1?: number; c?: string; w?: number}> = ({x, y, k, n = 8, r0 = 40, r1 = 130, c = '#FFE14A', w = 10}) => {
  if (k <= 0 || k >= 1) return null;
  const ra = lerp(r0, r1, easeOut(k));
  return <g transform={`translate(${x} ${y})`} opacity={1 - k}>{Array.from({length: n}, (_, i) => { const a = (i / n) * Math.PI * 2 + 0.3; return <line key={i} x1={Math.cos(a) * ra * 0.6} y1={Math.sin(a) * ra * 0.6} x2={Math.cos(a) * ra} y2={Math.sin(a) * ra} stroke={c} strokeWidth={w} strokeLinecap="round" />; })}</g>;
};
// Rayito de picor (zigzag amarillo)
const Picor: React.FC<{x: number; y: number; s?: number; r?: number; o?: number}> = ({x, y, s = 1, r = 0, o = 1}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} opacity={o}>
    <path d="M0 -40 L14 -12 L-6 -4 L12 26 L-14 -2 L4 -10 Z" fill="#FFE14A" stroke="#E08A10" strokeWidth={4} strokeLinejoin="round" />
  </g>
);

// Bromelina: tijerita amarilla con carita
const Tijera: React.FC<{t: number; x: number; y: number; s?: number; r?: number; abre?: number; boca?: Boca; mx?: number; my?: number; duerme?: number; fase?: number; vol?: boolean; recta?: boolean}> = ({t, x, y, s = 1, r = 0, abre, boca = 'feliz', mx = 0, my = 0, duerme = 0, fase = 0, vol = true, recta = false}) => {
  const a = abre ?? 0.5 + 0.5 * Math.sin(t * 11 + fase);
  const ang = lerp(4 + a * 22, 1, duerme);
  return (
    <g transform={`translate(${x} ${y}) rotate(${r + duerme * 60}) scale(${s})`}>
      <g filter={vol ? 'url(#pnVMetal)' : undefined}>
        {[-1, 1].map((l) => (
          <g key={l} transform={`rotate(${l * ang})`}>
            <path d="M-9 4 L-6 -112 Q0 -126 8 -110 L11 4 Z" fill="url(#pnMetal)" />
            <path d={`M${l * 4} 18 L${l * 24} 50`} stroke="#E9A81C" strokeWidth={12} strokeLinecap="round" />
            <circle cx={l * 30} cy={68} r={20} fill="none" stroke="#F2B81E" strokeWidth={12} />
          </g>
        ))}
        <circle r={36} fill="url(#pnMetal)" />
      </g>
      <path d="M-1 -104 L1 -42" stroke="#fff" strokeWidth={3} opacity={0.6} strokeLinecap="round" />
      <Cara t={t + fase} y={-6} s={0.26} boca={boca} mx={mx} my={my} sep={70} r={recta ? -(r + duerme * 60) : 0} />
      {duerme > 0.3 ? <g opacity={clamp((duerme - 0.3) / 0.4)}>{[-1, 1].map((l) => <path key={l} d={`M${l * 18.2 - 12} -5 a12 12 0 0 1 24 0 Z`} fill="#F2B81E" stroke="#B98210" strokeWidth={2} />)}</g> : null}
    </g>
  );
};

// Piñi: rodaja de piña con carita (corona opcional)
const Rodaja: React.FC<{t: number; id: string; x: number; y: number; s?: number; r?: number; boca?: Boca; mx?: number; my?: number; mordida?: number; corona?: boolean; dorada?: number; cara?: boolean; sq?: number}> = ({t, id, x, y, s = 1, r = 0, boca = 'feliz', mx = 0, my = 0, mordida = 0, corona = true, dorada = 0, cara = true, sq = 0}) => {
  const R = 150;
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s * (1 + sq * 0.07)} ${s * (1 - sq * 0.07)})`}>
      {corona ? <g filter="url(#vHoja)">{[-2, -1, 0, 1, 2].map((i) => <path key={i} d="M-17 0 C-15 -60 -4 -118 0 -150 C4 -118 15 -60 17 0 Z" transform={`translate(${i * 16} ${-R + 22}) rotate(${i * 17 + Math.sin(t * 2.2 + i) * 3}) scale(${1 - Math.abs(i) * 0.16})`} fill={i % 2 ? '#3F8A3A' : '#5CAE4A'} />)}</g> : null}
      <mask id={`pnM${id}`}><rect x={-220} y={-220} width={440} height={440} fill="#fff" />{mordida > 0 ? [-62, -40, -18].map((a, i) => <circle key={i} cx={Math.cos((a * Math.PI) / 180) * R} cy={Math.sin((a * Math.PI) / 180) * R} r={(i === 1 ? 46 : 36) * mordida} fill="#000" />) : null}</mask>
      <g mask={`url(#pnM${id})`}>
        <g filter="url(#pnVPina)">
          <circle r={R} fill="#A06A22" />
          <circle r={R - 18} fill="url(#pnPulpa)" />
        </g>
        {dorada > 0 ? <circle r={R - 18} fill="url(#pnDorada)" opacity={dorada} /> : null}
        {Array.from({length: 24}, (_, i) => { const a = (i / 24) * Math.PI * 2; return <ellipse key={`o${i}`} cx={Math.cos(a) * (R - 9)} cy={Math.sin(a) * (R - 9)} rx={6} ry={4} transform={`rotate(${(a * 180) / Math.PI} ${Math.cos(a) * (R - 9)} ${Math.sin(a) * (R - 9)})`} fill="#5A3A10" opacity={0.8} />; })}
        {Array.from({length: 30}, (_, i) => { const a = (i / 30) * Math.PI * 2; return <line key={i} x1={Math.cos(a) * 36} y1={Math.sin(a) * 36} x2={Math.cos(a) * (R - 26)} y2={Math.sin(a) * (R - 26)} stroke="#E0A01C" strokeWidth={3} opacity={0.45} />; })}
        <circle r={32} fill="#FFF3C4" opacity={0.9} />
        {dorada > 0 ? [-70, 0, 70].map((yy) => { const w = Math.sqrt(Math.max(0, (R - 18) * (R - 18) - yy * yy)); return <line key={yy} x1={-w} y1={yy} x2={w} y2={yy} transform="rotate(-28)" stroke="#4A200A" strokeWidth={15} strokeLinecap="round" opacity={dorada * 0.75} />; }) : null}
      </g>
      {cara ? <Cara t={t} y={-14} s={0.55} boca={boca} mx={mx} my={my} sep={74} /> : null}
    </g>
  );
};

// Trozo de piña (cuña con algo de corteza abajo)
const Trozo: React.FC<{t: number; x: number; y: number; s?: number; r?: number; cara?: boolean; boca?: Boca; mx?: number; my?: number; lengua?: number; palillo?: boolean}> = ({t, x, y, s = 1, r = 0, cara = false, boca = 'feliz', mx = 0, my = 0, lengua = 0, palillo = false}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    {palillo ? <line x1={0} y1={-40} x2={0} y2={-170} stroke="#E8C890" strokeWidth={9} strokeLinecap="round" /> : null}
    <g filter="url(#pnVPina)">
      <path d="M-90 70 L-70 -60 Q0 -84 70 -60 L90 70 Z" fill="url(#pnPulpa)" />
      <path d="M-92 66 L92 66 L96 92 Q0 104 -96 92 Z" fill="#A06A22" />
    </g>
    {[-50, -25, 0, 25, 50].map((xx) => <line key={xx} x1={xx * 0.7} y1={-62} x2={xx * 1.15} y2={62} stroke="#E0A01C" strokeWidth={3} opacity={0.5} />)}
    {[-60, -20, 20, 60].map((xx) => <ellipse key={xx} cx={xx} cy={82} rx={7} ry={4} fill="#5A3A10" />)}
    {lengua > 0 ? <g transform={`translate(0 ${40}) scale(${lengua})`}><path d="M-20 0 Q-22 46 0 50 Q22 46 20 0 Z" fill="#F57A90" stroke="#B83A56" strokeWidth={4} /><path d="M0 6 L0 36" stroke="#B83A56" strokeWidth={3} /></g> : null}
    {cara ? <Cara t={t} y={-10} s={0.42} boca={boca} mx={mx} my={my} sep={68} /> : null}
  </g>
);

// Lola, la lengua (tumbada: el cuerpo gira y la carita queda derecha)
const LENGUA = 'M-170 -190 C-190 -40 -175 130 -110 205 C-60 262 60 262 110 205 C175 130 190 -40 170 -190 C100 -232 -100 -232 -170 -190 Z';
const Lengua: React.FC<{t: number; x: number; y: number; s?: number; r?: number; boca?: Boca; mx?: number; my?: number; sq?: number; sudor?: number; brazos?: [P, P]; fibras?: number; cara?: boolean}> = ({t, x, y, s = 1, r = 0, boca = 'feliz', mx = 0, my = 0, sq = 0, sudor = 0, brazos, fibras = 0, cara = true}) => {
  const ra = (r * Math.PI) / 180, cx = 50 * Math.sin(ra), cy = -50 * Math.cos(ra);
  return (
    <g transform={`translate(${x} ${y}) scale(${s * (1 + sq * 0.12)} ${s * (1 - sq * 0.14)})`}>
      <g transform={`rotate(${r})`}>
        <g filter="url(#pnVLengua)"><path d={LENGUA} fill="url(#pnLengua)" /></g>
        <path d="M0 -196 Q8 0 0 190" stroke="#C04A64" strokeWidth={9} fill="none" opacity={0.35} strokeLinecap="round" />
        {Array.from({length: 46}, (_, i) => { const yy = -175 + rnd(i, 4) * 360, w = yy > 120 ? 140 * (1 - (yy - 120) / 150) : 145; return <circle key={i} cx={(rnd(i, 3) - 0.5) * 2 * w} cy={yy} r={4 + rnd(i, 5) * 5} fill="#FFD6DC" opacity={0.55} />; })}
        {fibras > 0 ? Array.from({length: 8}, (_, i) => { const yy = -150 + i * 42; return <path key={`f${i}`} d={`M-140 ${yy} q70 -12 140 0 t140 0`} stroke="#A8304C" strokeWidth={6} fill="none" opacity={fibras * 0.6} strokeLinecap="round" />; }) : null}
      </g>
      {brazos ? brazos.map((h, i) => { const sx = i ? 160 : -160; return <g key={i}><path d={`M${sx} 30 Q${(sx + h.x) / 2 + (i ? 30 : -30)} ${(30 + h.y) / 2 + 30} ${h.x} ${h.y}`} stroke="#E8778C" strokeWidth={26} fill="none" strokeLinecap="round" /><circle cx={h.x} cy={h.y} r={22} fill="#F79AAA" stroke="#C94A64" strokeWidth={4} /></g>; }) : null}
      {cara ? <Cara t={t} x={cx} y={cy} s={0.72} boca={boca} mx={mx} my={my} sep={74} /> : null}
      {sudor > 0 ? <path d="M0 -24 C10 -6 14 6 0 14 C-14 6 -10 -6 0 -24 Z" transform={`translate(${cx + 150} ${cy - 70 + sudor * 60}) scale(1.6)`} fill="#BDEBFF" stroke="#3A9AC8" strokeWidth={3} opacity={clamp(sudor * 3)} /> : null}
    </g>
  );
};

// Filete de res con su grasa y fibras
const FILETE = 'M-210 -80 C-170 -165 40 -180 170 -120 C240 -84 236 50 170 110 C90 176 -110 170 -190 100 C-246 50 -250 -30 -210 -80 Z';
const Filete: React.FC<{t: number; x: number; y: number; s?: number; r?: number; cara?: boolean; boca?: Boca; mx?: number; my?: number; fibras?: number; afloja?: number; saluda?: number}> = ({t, x, y, s = 1, r = 0, cara = true, boca = 'feliz', mx = 0, my = 0, fibras = 0, afloja = 0, saluda = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    {saluda > 0 ? <g><path d={`M180 -70 Q230 -110 ${250 + Math.sin(t * 14) * 22 * saluda} ${-160 * saluda - 60}`} stroke="#C1303F" strokeWidth={24} fill="none" strokeLinecap="round" /><circle cx={250 + Math.sin(t * 14) * 22 * saluda} cy={-160 * saluda - 60} r={20} fill="#E2505E" /></g> : null}
    <g filter="url(#pnVCarne)">
      <path d={FILETE} fill="#F3E2D0" />
      <path d={FILETE} transform="scale(0.88) translate(4 4)" fill="url(#pnCarne)" />
    </g>
    {[[-120, -40], [-30, 50], [60, -70], [110, 30], [-80, 90]].map(([a, b], i) => <path key={i} d={`M${a} ${b} q30 -14 60 4 t50 -6`} stroke="#FFE4E0" strokeWidth={5} fill="none" opacity={0.55} strokeLinecap="round" />)}
    {fibras > 0 ? Array.from({length: 8}, (_, i) => { const yy = -110 + i * 30, w = 175 * Math.sqrt(Math.max(0, 1 - Math.pow(yy / 150, 2))), a = 4 + afloja * 18; return <path key={`f${i}`} d={`M${-w} ${yy} q${w / 2} ${-a} ${w} 0 t${w} 0`} stroke="#7A0F22" strokeWidth={5} fill="none" opacity={fibras * 0.7} strokeLinecap="round" />; }) : null}
    {cara ? <Cara t={t + 0.5} y={-20} s={0.5} boca={boca} mx={mx} my={my} sep={74} /> : null}
  </g>
);

// Kiwi partido
const Kiwi: React.FC<{t: number; x: number; y: number; s?: number; r?: number; boca?: Boca; mx?: number; my?: number; cara?: boolean}> = ({t, x, y, s = 1, r = 0, boca = 'feliz', mx = 0, my = 0, cara = true}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <g filter="url(#pnVFruta)"><circle r={112} fill="#7A5430" /><circle r={99} fill="url(#pnKiwi)" /></g>
    {Array.from({length: 18}, (_, i) => { const a = (i / 18) * Math.PI * 2; return <line key={i} x1={Math.cos(a) * 32} y1={Math.sin(a) * 32} x2={Math.cos(a) * 88} y2={Math.sin(a) * 88} stroke="#E8F6B8" strokeWidth={4} opacity={0.55} />; })}
    {Array.from({length: 20}, (_, i) => { const a = (i / 20) * Math.PI * 2, q = 46 + (i % 2) * 8; return <ellipse key={`s${i}`} cx={Math.cos(a) * q} cy={Math.sin(a) * q} rx={4} ry={9} transform={`rotate(${(a * 180) / Math.PI + 90} ${Math.cos(a) * q} ${Math.sin(a) * q})`} fill="#1F160C" />; })}
    <ellipse rx={26} ry={30} fill="#F6F8DC" />
    {Array.from({length: 26}, (_, i) => { const a = (i / 26) * Math.PI * 2; return <line key={`p${i}`} x1={Math.cos(a) * 110} y1={Math.sin(a) * 110} x2={Math.cos(a) * 120} y2={Math.sin(a) * 120} stroke="#8A6234" strokeWidth={3} />; })}
    {cara ? <Cara t={t + 1.1} y={6} s={0.42} boca={boca} mx={mx} my={my} sep={72} /> : null}
  </g>
);

// Papaya partida a lo largo, con su hueco de semillas negras
const PAPAYA = 'M0 -170 C70 -170 110 -60 120 40 C130 140 70 190 0 190 C-70 190 -130 140 -120 40 C-110 -60 -70 -170 0 -170 Z';
const Papaya: React.FC<{t: number; x: number; y: number; s?: number; r?: number; boca?: Boca; mx?: number; my?: number}> = ({t, x, y, s = 1, r = 0, boca = 'feliz', mx = 0, my = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <g filter="url(#pnVFruta)"><path d={PAPAYA} fill="#8EAE34" /><path d={PAPAYA} transform="scale(0.9)" fill="url(#pnPapaya)" /></g>
    <ellipse cx={0} cy={66} rx={52} ry={82} fill="#D8661E" />
    {Array.from({length: 17}, (_, i) => { const xx = (rnd(i, 61) - 0.5) * 70, yy = 66 + (rnd(i, 62) - 0.5) * 130; return <g key={i}><circle cx={xx} cy={yy} r={10} fill="#1A1210" /><circle cx={xx - 3} cy={yy - 3} r={3} fill="#fff" opacity={0.6} /></g>; })}
    <Cara t={t + 0.3} y={-78} s={0.4} boca={boca} mx={mx} my={my} sep={72} />
  </g>
);

// Higo partido
const HIGO = 'M0 -180 C30 -180 30 -140 50 -110 C120 -40 140 60 110 120 C80 180 -80 180 -110 120 C-140 60 -120 -40 -50 -110 C-30 -140 -30 -180 0 -180 Z';
const Higo: React.FC<{t: number; x: number; y: number; s?: number; r?: number; boca?: Boca; mx?: number; my?: number}> = ({t, x, y, s = 1, r = 0, boca = 'feliz', mx = 0, my = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <path d="M0 -176 Q6 -206 22 -214" stroke="#6A4A2A" strokeWidth={12} fill="none" strokeLinecap="round" />
    <g filter="url(#pnVFruta)"><path d={HIGO} fill="#4E1F50" /><path d={HIGO} transform="translate(0 12) scale(0.86)" fill="#F4E4D0" /><path d={HIGO} transform="translate(0 22) scale(0.74)" fill="url(#pnHigo)" /></g>
    {Array.from({length: 26}, (_, i) => { const a = (i / 26) * Math.PI * 2, q = 30 + rnd(i, 71) * 50; return <g key={i}><line x1={0} y1={50} x2={Math.cos(a) * q} y2={50 + Math.sin(a) * q * 1.1} stroke="#FFE2D0" strokeWidth={3} opacity={0.5} /><circle cx={Math.cos(a) * q} cy={50 + Math.sin(a) * q * 1.1} r={4} fill="#F7D26A" /></g>; })}
    <Cara t={t + 1.7} y={-30} s={0.4} boca={boca} mx={mx} my={my} sep={70} />
  </g>
);

// Piña entera (mustia o fresca)
const PinaEntera: React.FC<{t: number; id: string; x: number; y: number; s?: number; r?: number; mustia?: number; boca?: Boca; mx?: number; my?: number}> = ({t, id, x, y, s = 1, r = 0, mustia = 0, boca = 'feliz', mx = 0, my = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <g filter="url(#vHoja)">{[-2, -1, 0, 1, 2].map((i) => <path key={i} d="M-18 0 C-16 -60 -4 -120 0 -150 C4 -120 16 -60 18 0 Z" transform={`translate(${i * 14} -130) rotate(${i * (18 + mustia * 30) + Math.sin(t * 2 + i) * 2}) scale(${1 - Math.abs(i) * 0.15})`} fill={mustia > 0.5 ? (i % 2 ? '#7A7A3A' : '#8E8A44') : i % 2 ? '#3F8A3A' : '#5CAE4A'} />)}</g>
    <clipPath id={`pnPe${id}`}><ellipse rx={108} ry={150} /></clipPath>
    <g filter="url(#pnVFruta)"><ellipse rx={108} ry={150} fill={mustia > 0.5 ? 'url(#pnMustia)' : 'url(#pnPinaEnt)'} /></g>
    <g clipPath={`url(#pnPe${id})`} opacity={0.55}>
      {Array.from({length: 12}, (_, i) => <line key={`a${i}`} x1={-220 + i * 40} y1={-160} x2={-60 + i * 40} y2={160} stroke="#7A4A14" strokeWidth={4} />)}
      {Array.from({length: 12}, (_, i) => <line key={`b${i}`} x1={220 - i * 40} y1={-160} x2={60 - i * 40} y2={160} stroke="#7A4A14" strokeWidth={4} />)}
      {mustia > 0.5 ? Array.from({length: 7}, (_, i) => <circle key={`m${i}`} cx={(rnd(i, 91) - 0.5) * 180} cy={(rnd(i, 92) - 0.5) * 260} r={14 + rnd(i, 93) * 16} fill="#3A2410" opacity={0.6} />) : null}
    </g>
    <Cara t={t + 0.6} y={-10} s={0.5} boca={boca} mx={mx} my={my} sep={70} />
  </g>
);

// Persona estilizada en pijama (cabeza, cuello, torso; brazos solo si lleva la bolsa)
const Persona: React.FC<{t: number; x: number; y: number; s?: number; boca?: Boca; mx?: number; my?: number; triste?: number; hombros?: number; bolsa?: boolean; bolsaGolpe?: number}> = ({t, x, y, s = 1, boca = 'feliz', mx = 0, my = 0, triste = 0, hombros = 0, bolsa = false, bolsaGolpe = 0}) => {
  const hb = hombros * 22;
  const ma: P = {x: -78, y: 330}, mb: P = {x: 78, y: 330};
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <g transform={`translate(0 ${hb})`}>
        <path d="M-180 60 C-180 10 -130 -18 -64 -26 L64 -26 C130 -18 180 10 180 60 L200 560 L-200 560 Z" fill="#5B7BC8" />
        {[-120, -60, 0, 60, 120].map((xx) => <path key={xx} d={`M${xx} -20 L${xx * 1.15} 560`} stroke="#A8C0F0" strokeWidth={10} opacity={0.5} />)}
        <path d="M-60 -26 L0 50 L60 -26" stroke="#3A5AA8" strokeWidth={12} fill="none" strokeLinejoin="round" />
        <path d="M-180 60 C-170 20 -140 0 -100 -10" stroke="#fff" strokeWidth={8} fill="none" opacity={0.25} strokeLinecap="round" />
      </g>
      <rect x={-34} y={-90 + hb * 0.5} width={68} height={80} rx={20} fill="#D99A70" />
      <g transform={`translate(0 ${hb * 0.4}) rotate(${triste * 4})`}>
        <circle cx={-112} cy={-170} r={24} fill="#E2A47A" /><circle cx={112} cy={-170} r={24} fill="#E2A47A" />
        <g filter="url(#pnVPiel)"><ellipse cx={0} cy={-175} rx={112} ry={122} fill="url(#pnPiel)" /></g>
        <path d="M-118 -170 C-130 -290 120 -320 120 -180 C96 -236 30 -250 -20 -236 C-60 -226 -96 -210 -118 -170 Z" fill="#3A2418" />
        <circle cx={70} cy={-286} r={36} fill="#3A2418" />
        {[-1, 1].map((l) => <path key={l} d={`M${l * 28} ${-224 - triste * 6} L${l * 70} ${-224 + triste * 10}`} stroke="#3A2418" strokeWidth={9} strokeLinecap="round" />)}
        {triste > 0.3 ? [-1, 1].map((l) => <path key={`o${l}`} d={`M${l * 38 - 18} -156 q18 10 36 0`} stroke="#9A6A88" strokeWidth={5} fill="none" opacity={0.6} />) : null}
        <Cara t={t + 0.2} y={-196} s={0.44} boca={boca} mx={mx} my={my} sep={78} />
      </g>
      {bolsa ? (
        <g transform={`translate(0 ${hb})`}>
          <path d={`M-150 300 C-170 420 -130 560 0 570 C130 560 170 420 150 300 Q0 ${320 - bolsaGolpe * 30} -150 300 Z`} fill="#26282C" />
          <path d="M-120 330 C-130 420 -100 500 -40 540" stroke="#5A5E66" strokeWidth={10} fill="none" opacity={0.6} strokeLinecap="round" />
          <ellipse cx={0} cy={302} rx={150} ry={26} fill="#101114" />
          {[ma, mb].map((m, i) => <g key={i}><path d={`M${i ? 165 : -165} 40 Q${i ? 200 : -200} 200 ${m.x} ${m.y}`} stroke="#4E6CB8" strokeWidth={54} fill="none" strokeLinecap="round" /><circle cx={m.x} cy={m.y} r={30} fill="#E2A47A" /></g>)}
        </g>
      ) : null}
    </g>
  );
};

// Gota de jugo de piña con carita ácida
const GotaAcida: React.FC<{t: number; x: number; y: number; s?: number; boca?: Boca}> = ({t, x, y, s = 1, boca = 'risa'}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <g filter="url(#vHilo)"><path d="M0 -130 C40 -60 80 -10 80 40 C80 90 44 120 0 120 C-44 120 -80 90 -80 40 C-80 -10 -40 -60 0 -130 Z" fill="url(#pnGota)" /></g>
    <path d="M-40 10 Q-44 50 -20 80" stroke="#fff" strokeWidth={8} fill="none" opacity={0.6} strokeLinecap="round" />
    <Cara t={t} y={20} s={0.36} boca={boca} sep={74} />
  </g>
);

// Lupa
const Lupa: React.FC<{x: number; y: number; s?: number; r?: number; children?: React.ReactNode; id?: string}> = ({x, y, s = 1, r = 0, children, id = 'a'}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <rect x={-20} y={110} width={40} height={180} rx={18} fill="#6A3A1A" />
    <rect x={-12} y={120} width={10} height={160} rx={5} fill="#A8683A" opacity={0.7} />
    <clipPath id={`pnLu${id}`}><circle r={112} /></clipPath>
    <circle r={112} fill="#DFF6FF" opacity={0.3} />
    {children ? <g clipPath={`url(#pnLu${id})`}>{children}</g> : null}
    <circle r={118} fill="none" stroke="#3A3A3E" strokeWidth={18} />
    <circle r={118} fill="none" stroke="#9A9AA0" strokeWidth={5} />
    <path d="M-70 -60 A92 92 0 0 1 -10 -96" stroke="#fff" strokeWidth={10} fill="none" opacity={0.7} strokeLinecap="round" />
  </g>
);

// Cuchillo de carnicero
const Cuchillo: React.FC<{x: number; y: number; s?: number; r?: number}> = ({x, y, s = 1, r = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <g filter="url(#vDuro)">
      <path d="M0 -40 L320 -46 Q350 -10 330 40 L0 40 Z" fill="#C8D0D4" />
      <rect x={-180} y={-24} width={190} height={48} rx={18} fill="#4A2A18" />
    </g>
    <path d="M10 -28 L320 -34" stroke="#fff" strokeWidth={6} opacity={0.7} />
    <circle cx={240} cy={-10} r={14} fill="#8A9296" />
    {[-140, -90, -40].map((xx) => <circle key={xx} cx={xx} cy={0} r={6} fill="#D8C0A0" />)}
  </g>
);

// Ramita de perejil
const Perejil: React.FC<{x: number; y: number; s?: number; r?: number; t: number}> = ({x, y, s = 1, r = 0, t}) => (
  <g transform={`translate(${x} ${y}) rotate(${r + Math.sin(t * 1.6 + x) * 3}) scale(${s})`}>
    <path d="M0 80 Q6 20 0 -40" stroke="#3E7A2A" strokeWidth={6} fill="none" />
    <g filter="url(#vHoja)">{[[-30, -40], [30, -30], [0, -70], [-26, 0], [26, 6]].map(([a, b], i) => <circle key={i} cx={a} cy={b} r={26} fill={i % 2 ? '#4E9A3A' : '#62B44A'} />)}</g>
  </g>
);

// Avioncito de papel
const Avion: React.FC<{x: number; y: number; s?: number; r?: number}> = ({x, y, s = 1, r = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <path d="M-60 0 L70 -30 L-20 34 Z" fill="#FFFFFF" stroke="#5A8A9A" strokeWidth={4} strokeLinejoin="round" />
    <path d="M70 -30 L-24 8 L-20 34" fill="#D8EEF4" stroke="#5A8A9A" strokeWidth={4} strokeLinejoin="round" />
  </g>
);

// ───────────────────────── fondos ─────────────────────────
// Carnicería: pared de azulejo verde azulado, rayo de ventana, ganchos con salchichas y mostrador de mármol
const Carniceria: React.FC<{t: number; mesa?: number; cartel?: boolean; ganchos?: boolean}> = ({t, mesa = 1330, cartel = true, ganchos = true}) => (
  <g>
    <rect x={-500} y={-500} width={2080} height={2900} fill="url(#pnPared)" />
    {Array.from({length: 11 * 9}, (_, i) => { const col = i % 11, fila = Math.floor(i / 11); return <g key={i}><rect x={-180 + col * 140} y={380 + fila * 110} width={136} height={106} rx={6} fill="#2E8480" opacity={0.18} /><path d={`M${-172 + col * 140} ${392 + fila * 110} h40`} stroke="#fff" strokeWidth={4} opacity={0.09} strokeLinecap="round" /></g>; })}
    <rect x={-500} y={mesa - 170} width={2080} height={30} fill="#E0A825" opacity={0.85} />
    <path d={`M${-200 + Math.sin(t * 0.4) * 20} 0 L280 0 L1200 ${mesa} L520 ${mesa} Z`} fill="url(#pnRayo)" />
    {Array.from({length: 16}, (_, i) => <circle key={`m${i}`} cx={rnd(i, 21) * 900 + 60 + Math.sin(t * 0.7 + i) * 24} cy={(((rnd(i, 22) * 900 - t * (14 + rnd(i) * 16)) % 900) + 900) % 900 + 300} r={3 + rnd(i, 23) * 5} fill="#FFF1C0" opacity={0.35} />)}
    {ganchos ? (
      <g>
        <rect x={-100} y={500} width={1280} height={14} rx={7} fill="#9AACAE" />
        {[90, 250, 830, 990].map((xx, i) => (
          <g key={i} transform={`rotate(${Math.sin(t * 1.7 + i) * 4} ${xx} 506)`}>
            <path d={`M${xx} 506 q0 30 -14 40 q-14 14 4 26`} stroke="#C8D2D4" strokeWidth={6} fill="none" />
            {[0, 1, 2].map((k) => <ellipse key={k} cx={xx} cy={600 + k * 92} rx={30} ry={46} fill="url(#pnSalch)" />)}
          </g>
        ))}
      </g>
    ) : null}
    {cartel ? <g transform={`translate(260 820) rotate(${-8 + Math.sin(t * 1.3) * 2})`}><path d="M-60 -140 L0 -190 L60 -140" stroke="#C8A060" strokeWidth={5} fill="none" /><rect x={-130} y={-140} width={260} height={110} rx={14} fill="#F7E9C8" stroke="#B8862A" strokeWidth={7} /><Txt x={0} y={-62} s={62} c="#B83A2A">PIÑA</Txt></g> : null}
    <rect x={-500} y={mesa} width={2080} height={1200} fill="url(#pnMost)" />
    <rect x={-500} y={mesa} width={2080} height={10} fill="#fff" opacity={0.8} />
    {Array.from({length: 5}, (_, i) => <path key={`v${i}`} d={`M${-100 + i * 300} ${mesa + 30} q80 20 160 6 t180 16`} stroke="#B8AE9C" strokeWidth={4} fill="none" opacity={0.5} />)}
    {/* frente del mostrador: azulejo mostaza y blanco con zócalo de madera */}
    <rect x={-500} y={mesa + 70} width={2080} height={1200} fill="#C88A1E" />
    {Array.from({length: 14 * 8}, (_, i) => { const col = i % 14, fila = Math.floor(i / 14); return <rect key={`f${i}`} x={-300 + col * 120} y={mesa + 84 + fila * 120} width={114} height={114} rx={8} fill={(col + fila) % 2 ? '#F2C24A' : '#FFF4DC'} opacity={0.9} />; })}
    <rect x={-500} y={mesa + 70} width={2080} height={14} fill="#6A4220" />
    <rect x={-500} y={mesa + 70} width={2080} height={260} fill="#3A1A08" opacity={0.18} />
    <path d={`M-200 ${mesa + 70} L700 ${mesa + 70} L300 ${mesa + 900} L-300 ${mesa + 900} Z`} fill="#FFF6D8" opacity={0.12} />
  </g>
);

// Interior de la lengua en corte: aire de la boca arriba, superficie con papilas, capa protectora y tejido con células
const SUP = 1000;
const supY = (x: number) => SUP + Math.sin(x * 0.022) * 14 - Math.abs(Math.sin(x * 0.011)) * 26;
const Tejido: React.FC<{t: number; capa?: number; huecos?: number[]; hueco?: number; rellena?: number; caras?: boolean; bocaCel?: Boca; luz?: number}> = ({t, capa = 1, huecos = [], hueco = 0, rellena = 0, caras = true, bocaCel = 'feliz', luz = 0}) => {
  const xs = Array.from({length: 41}, (_, i) => -300 + i * 42);
  const borde = xs.map((x, i) => `${i ? 'L' : 'M'}${x} ${supY(x).toFixed(1)}`).join(' ');
  const enHueco = (x: number) => huecos.some((h) => Math.abs(x - h) < 70 * hueco);
  return (
    <g>
      <rect x={-500} y={-500} width={2080} height={SUP + 520} fill="url(#pnBoca)" />
      {Array.from({length: 12}, (_, i) => <circle key={`b${i}`} cx={rnd(i, 51) * 1080 + Math.sin(t + i) * 20} cy={(((rnd(i, 52) * 600 + t * 30) % 600) + 600) % 600 + 360} r={6 + rnd(i, 53) * 10} fill="#FFC0CC" opacity={0.12} />)}
      <path d={`${borde} L1380 2600 L-300 2600 Z`} fill="url(#pnTejido)" />
      {Array.from({length: 5}, (_, f) => Array.from({length: 9}, (_, i) => { const x = -60 + i * 150 + (f % 2) * 75, y = SUP + 110 + f * 150; return <g key={`c${f}-${i}`}><ellipse cx={x} cy={y} rx={66} ry={58} fill="url(#pnCelula)" opacity={0.9 - f * 0.12} /><circle cx={x + 10} cy={y + 6} r={18} fill="#B8406A" opacity={0.6 - f * 0.08} /></g>; }))}
      <path d={`M-300 ${SUP + 820} C200 ${SUP + 760} 700 ${SUP + 900} 1400 ${SUP + 800}`} stroke="#B01E3C" strokeWidth={60} fill="none" opacity={0.8} />
      {Array.from({length: 8}, (_, i) => { const x = ((rnd(i, 55) * 1700 + t * 160) % 1700) - 300; return <ellipse key={`g${i}`} cx={x} cy={SUP + 815 + Math.sin(x * 0.004) * 30} rx={22} ry={14} fill="#FF5A72" />; })}
      {/* papilas */}
      {Array.from({length: 13}, (_, i) => { const x = -200 + i * 120; return <path key={`p${i}`} d={`M${x - 46} ${supY(x) + 8} Q${x - 40} ${supY(x) - 70} ${x} ${supY(x) - 74} Q${x + 40} ${supY(x) - 70} ${x + 46} ${supY(x) + 8} Z`} fill="#F7A3B4" />; })}
      {/* capa protectora (con huecos donde cortan) */}
      {capa > 0 ? xs.slice(0, -1).map((x, i) => (enHueco(x + 21) && rellena < 1 ? null : <path key={`k${i}`} d={`M${x} ${supY(x) - 78} L${x + 42} ${supY(x + 42) - 78} L${x + 42} ${supY(x + 42) - 30} L${x} ${supY(x) - 30} Z`} fill="url(#pnCapa)" opacity={capa * (enHueco(x + 21) ? rellena : 1)} />)) : null}
      {capa > 0 ? <path d={xs.map((x, i) => `${i ? 'L' : 'M'}${x} ${(supY(x) - 80).toFixed(1)}`).join(' ')} stroke="#fff" strokeWidth={5} fill="none" opacity={0.7 * capa} /> : null}
      {caras ? [[180, SUP + 260], [560, SUP + 410], [900, SUP + 260]].map(([x, y], i) => <Cara key={`cc${i}`} t={t + i} x={x} y={y} s={0.32} boca={bocaCel} mx={0} my={-0.8} sep={72} />) : null}
      {luz > 0 ? <rect x={-500} y={-500} width={2080} height={3100} fill="#FFE14A" opacity={luz * 0.25} /> : null}
    </g>
  );
};

// Cocina: nevera grande (abierta o cerrada) con luz de noche o de día
const Cocina: React.FC<{t: number; dia?: boolean}> = ({t, dia = false}) => (
  <g>
    <rect x={-500} y={-500} width={2080} height={2900} fill={dia ? 'url(#pnDia)' : 'url(#pnNoche)'} />
    {/* ventana */}
    <g transform="translate(150 640)">
      <rect x={-130} y={-200} width={260} height={360} rx={14} fill={dia ? '#FFF6D8' : '#0A1638'} stroke={dia ? '#E0B070' : '#2A3A6A'} strokeWidth={14} />
      {dia ? <circle cx={40} cy={-90} r={60} fill="#FFE27A" opacity={0.9} /> : <g><circle cx={50} cy={-110} r={34} fill="#F4F0D8" /><circle cx={64} cy={-120} r={30} fill="#0A1638" />{Array.from({length: 6}, (_, i) => <circle key={i} cx={-100 + rnd(i, 7) * 200} cy={-180 + rnd(i, 8) * 300} r={3} fill="#fff" opacity={0.4 + 0.4 * Math.abs(Math.sin(t * 2 + i))} />)}</g>}
      <rect x={-6} y={-200} width={12} height={360} fill={dia ? '#E0B070' : '#2A3A6A'} />
      <rect x={-130} y={-30} width={260} height={12} fill={dia ? '#E0B070' : '#2A3A6A'} />
      <path d={`M-150 -210 Q${-120 + Math.sin(t * 1.5) * 10} -20 -150 180 L-120 180 Q${-90 + Math.sin(t * 1.5) * 12} 0 -110 -210 Z`} fill={dia ? '#F28A5A' : '#3A3A70'} opacity={0.9} />
    </g>
    {dia ? <path d="M60 440 L260 440 L900 1600 L380 1600 Z" fill="#FFF4C8" opacity={0.22} /> : null}
    {/* azulejos y encimera */}
    {Array.from({length: 40}, (_, i) => { const col = i % 10, fila = Math.floor(i / 10); return <rect key={i} x={-100 + col * 120} y={1080 + fila * 70} width={116} height={66} rx={6} fill={dia ? '#FFFFFF' : '#5A6A9A'} opacity={dia ? 0.22 : 0.15} />; })}
    <rect x={-500} y={1360} width={2080} height={40} fill={dia ? '#C98A4E' : '#3A3A5A'} />
    <rect x={-500} y={1400} width={2080} height={800} fill={dia ? '#A8683A' : '#22284A'} />
    {Array.from({length: 4}, (_, i) => <rect key={`p${i}`} x={-60 + i * 300} y={1440} width={260} height={400} rx={16} fill="none" stroke={dia ? '#C98A4E' : '#3A3A62'} strokeWidth={8} />)}
    {/* vapor de taza / luz */}
    {dia ? <Vaho t={t} x={120} y={1300} w={60} n={5} alto={260} o={0.4} /> : null}
  </g>
);

// Nevera: carcasa grande; abierta = puerta girada a la derecha
const Nevera: React.FC<{t: number; x: number; abre?: number; dia?: boolean; children?: React.ReactNode}> = ({t, x, abre = 1, dia = false, children}) => (
  <g>
    <rect x={x - 250} y={460} width={500} height={1180} rx={40} fill={dia ? '#F4F2EE' : '#B8C2D8'} />
    <rect x={x - 226} y={490} width={452} height={1120} rx={24} fill="url(#pnFrio)" opacity={abre > 0.05 ? 1 : 0} />
    {abre > 0.05 ? (
      <g>
        <ellipse cx={x} cy={560} rx={160} ry={50} fill="#FFFFFF" opacity={0.85} />
        {[800, 1070, 1340].map((yy) => <rect key={yy} x={x - 226} y={yy} width={452} height={14} rx={7} fill="#E8F8FF" stroke="#9ACCDC" strokeWidth={3} />)}
        {children}
        <ellipse cx={x} cy={900} rx={420} ry={600} fill="url(#pnHaloFrio)" opacity={dia ? 0.15 : 0.45} />
      </g>
    ) : null}
    {/* puerta */}
    <g transform={`translate(${x + 250} 460)`}>
      <path d={`M0 0 L${lerp(-500, 170, abre)} ${abre * -40} L${lerp(-500, 170, abre)} ${1180 + abre * 40} L0 1180 Z`} fill={dia ? '#E8E4DE' : '#9AA6C0'} />
      <rect x={lerp(-80, 120, abre)} y={500} width={18} height={180} rx={9} fill="#7A8498" />
    </g>
  </g>
);

// ───────────────────────── escenas ─────────────────────────
const SALTOS: P[] = [{x: 300, y: 1060}, {x: 400, y: 990}, {x: 690, y: 985}, {x: 790, y: 1065}, {x: 340, y: 1260}, {x: 750, y: 1265}];

// e0 · «Mientras comes piña, ¡la piña te come a ti!»
const EscGancho: React.FC<E> = ({t, d, c}) => {
  const tCom = c('comes'), tLa = c('la'), tTe = c('te'), tCome = c('come');
  const p2 = t >= tLa;
  const mord = back(prog(t, tCom + 0.05, tCom + 0.2));
  const salto = golpe(t, tCome + 0.05, 0.5);
  const z = p2 ? lerp(1.3, 1.4, ease(prog(t, tLa, d))) : lerp(1.0, 1.05, ease(prog(t, 0, tLa)));
  const fy = p2 ? 1080 : 1000;
  const asust = t > tCome;
  return (
    <g>
      <LuzDefs /><PnDefs />
      <Cam z={z} fx={540} fy={fy}>
        <Carniceria t={t} mesa={1360} />
        <ellipse cx={540} cy={1000} rx={540} ry={520} fill="url(#pnHalo)" />
        {/* lata de piña y báscula sobre el mostrador */}
        <g transform="translate(150 1250)">
          <Sombra x={0} y={110} rx={110} />
          <g filter="url(#vDuro)"><rect x={-80} y={-110} width={160} height={220} rx={16} fill="#C8CED2" /><rect x={-80} y={-70} width={160} height={130} fill="#F4C430" /></g>
          <Rodaja t={t} id="lata" x={0} y={-6} s={0.32} cara={false} corona={false} />
          <ellipse cx={0} cy={-110} rx={80} ry={16} fill="#E4E8EA" />
        </g>
        <g transform="translate(880 1240)">
          <Sombra x={0} y={120} rx={120} />
          <g filter="url(#vDuro)"><rect x={-100} y={-20} width={200} height={140} rx={20} fill="#D84A3A" /><rect x={-130} y={-50} width={260} height={30} rx={10} fill="#C8CED2" /></g>
          <circle cx={0} cy={50} r={46} fill="#FFF8EA" stroke="#8A2A20" strokeWidth={6} />
          <line x1={0} y1={50} x2={Math.sin(t * 3 + salto * 4) * 30} y2={20} stroke="#222" strokeWidth={5} strokeLinecap="round" />
        </g>
        {/* papel de carnicería */}
        <path d="M150 1330 L930 1300 L965 1520 L120 1540 Z" fill="url(#pnPapel)" />
        <path d="M150 1330 L930 1300" stroke="#fff" strokeWidth={6} opacity={0.8} />
        <Sombra x={540} y={1370} rx={330} ry={40} />
        <Lengua t={t} x={540} y={1150 - salto * 70} s={1.2} r={-90} sq={golpe(t, tCome + 0.05, 0.3) - salto * 0.3} boca={asust ? 'o' : 'feliz'} mx={asust ? 0 : 0.2} my={asust ? 0 : -1} sudor={asust ? prog(t, tCome + 0.2, d) : 0} />
        <Rodaja t={t} id="g0" x={560 + Math.sin(t * 3) * 6} y={830 - salto * 70} s={0.85} r={Math.sin(t * 2.6) * 6 + golpe(t, tCom + 0.05, 0.3) * 10} mordida={mord} sq={golpe(t, tCom + 0.05, 0.3)} boca={t < tCom ? 'feliz' : 'risa'} mx={t < tCom ? 0 : 0.2} my={0} />
        {t > tCom + 0.05 && t < tCom + 0.6 ? [0, 1, 2].map((i) => <circle key={i} cx={650 + i * 20 + (t - tCom) * 200} cy={760 + (t - tCom) * 300 * (i + 1) * 0.6} r={9} fill="#FFE070" />) : null}
        <Chispas x={665} y={745} k={prog(t, tCom + 0.05, tCom + 0.4)} n={6} r0={20} r1={80} />
        {SALTOS.map((p, i) => {
          const k = easeOut(prog(t, tTe - 0.1 + i * 0.05, tTe + 0.18 + i * 0.05));
          if (k <= 0) return null;
          const x = lerp(560, p.x, k), y = lerp(830, p.y, k) - Math.sin(k * Math.PI) * 220;
          return <Tijera key={i} t={t} x={x} y={y} s={0.55} r={(1 - k) * 300 + (p.x < 540 ? 20 : -20)} fase={i} boca={k < 1 ? 'risa' : 'feliz'} mx={p.x < 540 ? 0.6 : -0.6} recta />;
        })}
        {asust ? [0, 1, 2, 3].map((i) => <Picor key={i} x={[260, 820, 300, 800][i]} y={[1000, 990, 1300, 1310][i]} s={back(prog(t, tCome + 0.1 + i * 0.05, tCome + 0.3 + i * 0.05)) * 1.2} r={i * 40 - 60} />) : null}
        <Perejil x={940} y={1500} s={1.1} r={20} t={t} />
        <Cuchillo x={120} y={1580} s={0.9} r={-8} />
      </Cam>
      <Vin />
    </g>
  );
};

// e1 · «Ese picor en tu lengua es la prueba.»
const EscPrueba: React.FC<E> = ({t, d, c}) => {
  const tPic = c('picor'), tLen = c('lengua'), tPru = c('prueba');
  const tiembla = golpe(t, tPic, 0.6) + golpe(t, tPru + 0.08, 0.4);
  const z = lerp(1.0, 1.0, 0) + (t > tLen ? lerp(0.1, 0.18, ease(prog(t, tLen, d))) : 0.06 * ease(prog(t, 0, tLen)));
  const sello = easeIn(prog(t, tPru - 0.1, tPru + 0.08));
  const lomo = 'M-300 840 C0 700 300 640 540 640 C780 640 1080 700 1380 840 L1380 2400 L-300 2400 Z';
  return (
    <g>
      <LuzDefs /><PnDefs />
      <Cam z={z} fx={540 + Math.sin(t * 70) * 10 * tiembla} fy={1080}>
        <rect x={-500} y={-500} width={2080} height={2900} fill="url(#pnPared)" />
        {Array.from({length: 9}, (_, i) => <circle key={i} cx={rnd(i, 31) * 1100} cy={300 + rnd(i, 32) * 380} r={50 + rnd(i, 33) * 70} fill="url(#gBok)" opacity={0.4} />)}
        <rect x={-500} y={560} width={2080} height={80} fill="#E0A825" opacity={0.35} filter="url(#b22)" />
        <g filter="url(#pnVLengua)"><path d={lomo} fill="url(#pnLengua)" /></g>
        <path d="M540 650 Q560 1100 540 1800" stroke="#C04A64" strokeWidth={22} fill="none" opacity={0.25} strokeLinecap="round" />
        {Array.from({length: 6}, (_, f) => Array.from({length: 9 + f}, (_, i) => {
          const y = 700 + Math.pow(f, 1.45) * 130, w = 1300 + f * 120, x = 540 - w / 2 + (i + (f % 2) * 0.5) * (w / (8 + f)), r = 14 + f * 9;
          const yy = y + Math.pow((x - 540) / 900, 2) * 160;
          return <g key={`${f}-${i}`}><ellipse cx={x} cy={yy} rx={r} ry={r * 0.75} fill="#F27A92" /><ellipse cx={x - r * 0.2} cy={yy - r * 0.25} rx={r * 0.7} ry={r * 0.45} fill="#FFD0D8" /></g>;
        }))}
        {[[140, 830, 30], [290, 740, 18], [800, 740, -18], [950, 840, -30]].map(([x, y, r], i) => <Tijera key={i} t={t} x={x} y={y - 60} s={0.62} r={r} fase={i * 1.3} boca={t > tPic ? 'risa' : 'feliz'} mx={i < 2 ? 0.5 : -0.5} my={0.5} />)}
        {Array.from({length: 10}, (_, i) => { const q = (t * 1.4 + rnd(i, 41)) % 1; const bx = i % 2 ? 230 : 860; return <rect key={`m${i}`} x={bx + (rnd(i, 42) - 0.5) * 140 + q * (i % 2 ? -60 : 60)} y={760 - q * 160} width={14} height={10} rx={3} fill="#FFC0CC" opacity={1 - q} />; })}
        {Array.from({length: 9}, (_, i) => <Picor key={`p${i}`} x={160 + rnd(i, 44) * 760} y={760 + rnd(i, 45) * 300} s={back(prog(t, tPic + i * 0.04, tPic + 0.2 + i * 0.04)) * (1.1 + rnd(i, 46) * 0.6)} r={(rnd(i, 47) - 0.5) * 80} />)}
        <Chispas x={540} y={900} k={prog(t, tPic, tPic + 0.45)} n={12} r0={120} r1={420} w={14} />
        <Cara t={t} x={540} y={1130} s={1.05} boca={t < tPic ? 'feliz' : 'o'} mx={t < tPic ? 0 : Math.sin(t * 9) * 0.6} my={-0.3} sep={90} />
        <Lupa x={880} y={1380} s={0.75} r={-20} id="e1"><g transform="scale(2.2)">{Array.from({length: 7}, (_, i) => <g key={i}><ellipse cx={-40 + (i % 3) * 40} cy={-30 + Math.floor(i / 3) * 34} rx={16} ry={12} fill="#F27A92" /><ellipse cx={-44 + (i % 3) * 40} cy={-34 + Math.floor(i / 3) * 34} rx={10} ry={6} fill="#FFD0D8" /></g>)}</g></Lupa>
      </Cam>
      <Rot x={300} y={600} ax={420} ay={800} k={prog(t, tPic, tPic + 0.25)}>picor</Rot>
      {sello > 0 ? (
        <g transform={`translate(540 1440) rotate(-12) scale(${lerp(2.4, 1, sello) * (1 + golpe(t, tPru + 0.08, 0.25) * 0.08)})`} opacity={sello}>
          <rect x={-280} y={-90} width={560} height={180} rx={26} fill="#FFF4E8" opacity={0.85} />
          <rect x={-264} y={-74} width={528} height={148} rx={18} fill="none" stroke="#D0262A" strokeWidth={14} />
          <Txt x={0} y={38} s={112} c="#D0262A" ls={6}>PRUEBA</Txt>
        </g>
      ) : null}
      <Chispas x={540} y={1440} k={prog(t, tPru + 0.08, tPru + 0.45)} n={10} r0={200} r1={340} c="#D0262A" />
      <Vin />
    </g>
  );
};

// e2 · «Tu lengua es carne: proteína, como un filete.»
const EscCarne: React.FC<E> = ({t, d, c}) => {
  const tEs = c('es'), tCar = c('carne'), tPro = c('proteína'), tFil = c('filete');
  const p2 = t >= tPro;
  const z = p2 ? lerp(1.5, 1.6, ease(prog(t, tPro, d))) : lerp(0.96, 1.04, ease(prog(t, 0, tPro)));
  const fib = ease(prog(t, tCar - 0.05, tCar + 0.3));
  const sal = ease(prog(t, tFil - 0.1, tFil + 0.15));
  const ig = back(prog(t, tEs - 0.05, tEs + 0.2));
  return (
    <g>
      <LuzDefs /><PnDefs />
      <Cam z={z} fx={540} fy={p2 ? 990 : 1010}>
        <rect x={-500} y={-500} width={2080} height={2900} fill="url(#pnMadera)" />
        <rect x={-500} y={-500} width={2080} height={2900} fill="#fff" filter="url(#madera)" opacity={0.5} />
        {Array.from({length: 14}, (_, i) => <path key={i} d={`M-300 ${380 + i * 110} q300 ${20 * Math.sin(i)} 700 0 t800 10`} stroke="#5A2E10" strokeWidth={4} fill="none" opacity={0.18} />)}
        <ellipse cx={300} cy={700} rx={700} ry={600} fill="url(#pnHalo)" opacity={0.6} />
        {/* utensilios alrededor */}
        <Cuchillo x={470} y={540} s={0.9} r={4} />
        <g transform="translate(140 560)"><circle r={74} fill="#2E6A6E" /><circle r={58} fill="#F4F0E8" />{Array.from({length: 14}, (_, i) => <circle key={i} cx={(rnd(i, 3) - 0.5) * 70} cy={(rnd(i, 4) - 0.5) * 70} r={6} fill="#fff" stroke="#DDD" strokeWidth={2} />)}</g>
        <Perejil x={160} y={1500} s={1.2} r={-30} t={t} />
        <g transform="translate(880 1500)"><Sombra x={10} y={20} rx={120} ry={110} /><circle r={110} fill="#D84A3A" /><circle r={80} fill="#FFF8EA" /><line x1={0} y1={0} x2={Math.cos(t * 2) * 60} y2={Math.sin(t * 2) * 60} stroke="#222" strokeWidth={6} strokeLinecap="round" /></g>
        {/* tablas */}
        {[[290, -4], [790, 3]].map(([x, r], i) => <g key={i} transform={`rotate(${r} ${x} 1010)`}><rect x={x - 205} y={680} width={430} height={680} rx={44} fill="#3A1A08" opacity={0.35} transform="translate(14 18)" /><g filter="url(#vDuro)"><rect x={x - 210} y={670} width={420} height={680} rx={44} fill="url(#pnTabla)" /></g><circle cx={x} cy={720} r={18} fill="#7A4A22" /></g>)}
        <Filete t={t} x={290} y={1030} s={0.82} r={-90} cara={false} fibras={fib} />
        <Cara t={t + 0.4} x={290} y={1010} s={0.5} boca={t > tFil ? 'risa' : 'feliz'} mx={0.7} my={0} sep={74} />
        {sal > 0 ? <g><path d={`M400 920 Q470 840 ${480 + Math.sin(t * 14) * 24} 760`} stroke="#C1303F" strokeWidth={22} fill="none" strokeLinecap="round" opacity={sal} /><circle cx={480 + Math.sin(t * 14) * 24} cy={760} r={20} fill="#E2505E" opacity={sal} /></g> : null}
        <Lengua t={t} x={790} y={1010} s={0.8} fibras={fib} boca="feliz" mx={-0.7} my={0} brazos={sal > 0 ? [{x: lerp(-170, -230, sal) + Math.sin(t * 10) * 14 * sal, y: lerp(60, -190, sal)}, {x: 170, y: 70}] : [{x: -170, y: 70}, {x: 170, y: 70}]} sq={golpe(t, tCar, 0.3) * 0.6} />
        {ig > 0 ? <g transform={`translate(540 1010) scale(${ig})`}>{[-28, 28].map((yy) => <rect key={yy} x={-58} y={yy - 14} width={116} height={28} rx={6} fill="#FFFCF2" stroke="#C8B898" strokeWidth={3} />)}</g> : null}
        <Chispas x={290} y={1010} k={prog(t, tCar, tCar + 0.4)} c="#FFF2D0" />
        <Chispas x={790} y={1010} k={prog(t, tCar, tCar + 0.4)} c="#FFF2D0" />
      </Cam>
      <Rot x={540} y={620} ax={540} ay={880} k={prog(t, tPro, tPro + 0.25)}>proteína</Rot>
      <Vin />
    </g>
  );
};

// e3 · «La piña lleva bromelina, una enzima que corta proteína.»
const DENTRO: P[] = [{x: 330, y: 900}, {x: 760, y: 1240}, {x: 340, y: 1250}, {x: 540, y: 1360}, {x: 220, y: 1080}, {x: 860, y: 1050}, {x: 540, y: 740}, {x: 420, y: 1080}];
const EscBromelina: React.FC<E> = ({t, d, c}) => {
  const tBro = c('bromelina'), tEnz = c('enzima'), tCor = c('corta'), tPro = c('proteína');
  const p2 = t >= tEnz;
  if (!p2) {
    const pres = back(prog(t, tBro - 0.05, tBro + 0.25));
    return (
      <g>
        <LuzDefs /><PnDefs />
        <Cam z={lerp(1.0, 1.08, ease(prog(t, 0, tEnz)))} fx={540} fy={1060}>
          <rect x={-500} y={-500} width={2080} height={2900} fill="url(#pnPared)" />
          <ellipse cx={540} cy={1060} rx={760} ry={760} fill="url(#pnHalo)" />
          {Array.from({length: 10}, (_, i) => <circle key={i} cx={rnd(i, 81) * 1080} cy={500 + rnd(i, 82) * 1300} r={4 + rnd(i, 83) * 6} fill="#FFF1C0" opacity={0.3} />)}
          <Rodaja t={t} id="e3g" x={540} y={1060} s={3.0} r={t * 4} cara={false} corona={false} />
          {DENTRO.map((p, i) => <Tijera key={i} t={t} x={p.x + Math.sin(t * 2 + i) * 8} y={p.y + Math.cos(t * 2.4 + i) * 8} s={0.85} r={Math.sin(t * 3 + i) * 14 + (i % 2 ? 18 : -18)} fase={i * 0.9} boca={i % 3 ? 'feliz' : 'risa'} mx={(540 - p.x) / 400} my={0.2} />)}
          <Tijera t={t} x={700} y={860} s={0.6 + 0.55 * pres} abre={t > tBro ? 0.5 + 0.5 * Math.sin(t * 16) : 0.3} boca="risa" mx={-0.3} my={0.3} r={-10} />
          <Rodaja t={t} id="e3p" x={150} y={1520} s={0.8} r={-12} boca="risa" mx={0.6} my={-0.6} />
        </Cam>
        <Rot x={400} y={600} ax={680} ay={800} k={prog(t, tBro, tBro + 0.25)}>bromelina</Rot>
        <Vin />
      </g>
    );
  }
  const corte = t >= tCor + 0.1;
  const cae = easeIn(prog(t, tCor + 0.1, tCor + 0.75));
  const sube = easeOut(prog(t, tCor + 0.1, tCor + 0.4));
  const abre = t < tCor ? lerp(0.3, 1, ease(prog(t, tEnz, tCor - 0.05))) : clamp(1 - (t - tCor) / 0.1);
  const soga = (y0: number, y1: number) => {
    const pts = (k: number) => Array.from({length: Math.ceil((y1 - y0) / 16) + 1}, (_, i) => { const y = y0 + i * 16; return `${i ? 'L' : 'M'}${(660 + Math.sin(y * 0.05 + k * Math.PI + t * 3) * 18).toFixed(1)} ${y}`; }).join(' ');
    return <g><path d={pts(0)} stroke="#9A1024" strokeWidth={16} fill="none" strokeLinecap="round" /><path d={pts(1)} stroke="#E8384E" strokeWidth={16} fill="none" strokeLinecap="round" />{Array.from({length: Math.floor((y1 - y0) / 60)}, (_, i) => <circle key={i} cx={660 + Math.sin((y0 + 30 + i * 60) * 0.05 + t * 3) * 18} cy={y0 + 30 + i * 60} r={12} fill={['#FF8A6A', '#FFC04A', '#E8384E'][i % 3]} />)}</g>;
  };
  return (
    <g>
      <LuzDefs /><PnDefs />
      <Cam z={lerp(1.0, 1.06, ease(prog(t, tEnz, d)))} fx={540} fy={1000}>
        <rect x={-500} y={-500} width={2080} height={2900} fill="#F2B42A" />
        <ellipse cx={540} cy={1000} rx={900} ry={1000} fill="url(#pnPulpa)" />
        {Array.from({length: 22}, (_, i) => <path key={i} d={`M${-200 + i * 70} 300 Q${-100 + i * 70 + Math.sin(i) * 60} 1000 ${-300 + i * 80} 1900`} stroke="#E09A18" strokeWidth={10} fill="none" opacity={0.35} />)}
        {Array.from({length: 14}, (_, i) => { const q = (t * 0.5 + rnd(i, 3)) % 1; return <circle key={`b${i}`} cx={rnd(i, 4) * 1080} cy={1700 - q * 1200} r={8 + rnd(i, 5) * 14} fill="none" stroke="#FFF6C0" strokeWidth={4} opacity={0.6 * (1 - q)} />; })}
        <g transform={`translate(0 ${-sube * 80})`}>{soga(440, corte ? 1000 : 1580)}</g>
        {corte ? <g transform={`translate(${cae * 120} ${cae * 900}) rotate(${cae * 30} 660 1000)`}>{soga(1010, 1580)}</g> : null}
        <Chispas x={660} y={1000} k={prog(t, tCor + 0.08, tCor + 0.45)} n={10} r0={40} r1={180} c="#FFFFFF" />
        <Tijera t={t} x={430} y={1080} s={2.3} r={68} abre={abre} boca={corte ? 'risa' : 'feliz'} mx={0.5} my={-0.2} recta />
        {[[160, 600], [920, 1500], [170, 1520]].map(([x, y], i) => <Tijera key={i} t={t} x={x} y={y} s={0.55} r={i * 30 - 20} fase={i} boca={corte ? 'risa' : 'feliz'} mx={0.6} />)}
      </Cam>
      <Rot x={830} y={760} ax={690} ay={600} k={prog(t, tPro, tPro + 0.25)}>proteína</Rot>
      <Fuente x={540} y={1480} texto="Pavan et al. 2012" k={prog(t, tEnz + 0.1, tEnz + 0.4)} />
      <Vin />
    </g>
  );
};

// e4 · «Se come un poco de tu capa protectora, ¡y el ácido pica!»
const CORTES = [200, 420, 680, 900];
const EscCapa: React.FC<E> = ({t, d, c}) => {
  const tCome = c('come'), tCapa = c('capa'), tY = c('y'), tAci = c('ácido'), tPic = c('pica');
  const hueco = ease(prog(t, tCome, tCome + 0.45));
  const p2 = t >= tY;
  const caida = easeIn(prog(t, tAci - 0.05, tAci + 0.3));
  const pica = t > tPic;
  const z = p2 ? lerp(1.6, 1.75, ease(prog(t, tY, d))) : lerp(1.0, 1.06, ease(prog(t, 0, tY)));
  return (
    <g>
      <LuzDefs /><PnDefs />
      <Cam z={z} fx={p2 ? 680 : 540} fy={p2 ? 990 : 980}>
        <Tejido t={t} huecos={CORTES} hueco={hueco} bocaCel={pica ? 'o' : 'feliz'} luz={golpe(t, tPic, 0.4)} />
        {CORTES.map((x, i) => {
          const y = supY(x) - 170 + Math.abs(Math.sin(t * 8 + i)) * 14;
          return <Tijera key={i} t={t} x={x + (i % 2 ? 40 : -40)} y={y} s={0.75} r={i % 2 ? -160 : 160} fase={i} boca={t > tCome ? 'risa' : 'feliz'} mx={0} my={0.6} recta />;
        })}
        {hueco > 0 ? CORTES.map((x, i) => Array.from({length: 4}, (_, k) => { const q = clamp((t - tCome - k * 0.12) / 0.9); return q > 0 && q < 1 ? <rect key={`${i}-${k}`} x={x - 20 + (k - 1.5) * 30 + q * (k - 1.5) * 50} y={supY(x) - 70 - q * 220} width={22} height={18} rx={4} fill="#E8FAFF" opacity={0.85 * (1 - q)} transform={`rotate(${q * 200 * (k % 2 ? 1 : -1)} ${x + (k - 1.5) * 30} ${supY(x) - 70 - q * 220})`} /> : null; })) : null}
        {/* la gota ácida: espera arriba y cae por el hueco */}
        <GotaAcida t={t} x={lerp(p2 ? 680 : 170, 680, p2 ? 1 : 0) + (p2 ? 0 : Math.sin(t * 3) * 10)} y={p2 ? lerp(760, supY(680) - 20, caida) : 600 + Math.sin(t * 4) * 8} s={p2 ? 0.75 * (1 - golpe(t, tAci + 0.3, 0.3) * 0.3) : 0.6} boca={pica ? 'risa' : 'feliz'} />
        {pica ? Array.from({length: 7}, (_, i) => <Picor key={i} x={680 + (rnd(i, 7) - 0.5) * 360} y={supY(680) + 40 + rnd(i, 8) * 220} s={back(prog(t, tPic + i * 0.03, tPic + 0.18 + i * 0.03)) * 1.2} r={(rnd(i, 9) - 0.5) * 90} />) : null}
        <Chispas x={680} y={supY(680) - 20} k={prog(t, tAci + 0.3, tAci + 0.7)} c="#FFE14A" n={10} r0={30} r1={160} />
      </Cam>
      <Rot x={540} y={640} ax={560} ay={supY(560) - 56} k={!p2 ? prog(t, tCapa, tCapa + 0.25) : 0}>capa protectora</Rot>
      <Vin />
    </g>
  );
};

// e5 · «Pero entonces, ¿por qué no te deja la lengua pelada?»
const EscPelada: React.FC<E> = ({t, d, c}) => {
  const tEnt = c('entonces'), tQue = c('qué'), tPel = c('pelada');
  const p2 = t >= tQue;
  const tiza = ease(prog(t, 0, 0.45));
  const susto = t > tPel;
  const salto = golpe(t, tPel, 0.45);
  const z = p2 ? lerp(1.6, 1.72, ease(prog(t, tQue, d))) : lerp(1.0, 1.05, ease(prog(t, 0, tQue)));
  const palpa = (k: number): [P, P] => [{x: -120 + Math.sin(t * 7) * 30, y: -40 + Math.cos(t * 6) * 40 + k}, {x: 120 + Math.sin(t * 6 + 1) * 30, y: 20 + Math.cos(t * 7) * 40}];
  const espejo: [P, P] = [{x: -120 + Math.sin(t * 7) * 20, y: 40}, {x: 175, y: -40}];
  return (
    <g>
      <LuzDefs /><PnDefs />
      <Cam z={z} fx={p2 ? 380 : 540} fy={p2 ? 1160 : 1000}>
        <Carniceria t={t} mesa={1440} cartel={false} ganchos={false} />
        <g filter="url(#vDuro)"><rect x={140} y={510} width={800} height={600} rx={20} fill="#8A5A2A" /></g>
        <rect x={164} y={534} width={752} height={552} rx={8} fill="url(#pnPizarra)" />
        {Array.from({length: 6}, (_, i) => <ellipse key={i} cx={220 + rnd(i, 5) * 640} cy={580 + rnd(i, 6) * 460} rx={60} ry={20} fill="#fff" opacity={0.05} />)}
        <path d="M430 720 Q430 610 540 610 Q660 610 660 720 Q660 800 560 830 L560 920" stroke="#F4F2EA" strokeWidth={30} fill="none" strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - tiza} opacity={0.92} />
        {tiza > 0.95 ? <circle cx={560} cy={1000} r={22 * back(prog(t, 0.45, 0.6))} fill="#F4F2EA" /> : null}
        <path d="M230 1010 q40 -60 90 -20 t80 -10" stroke="#F4F2EA" strokeWidth={8} fill="none" opacity={0.5} />
        <path d="M770 640 l50 50 m0 -50 l-50 50" stroke="#F4F2EA" strokeWidth={8} opacity={0.45} strokeLinecap="round" />
        <rect x={160} y={1100} width={760} height={22} rx={8} fill="#6A4220" />
        <Sombra x={310} y={1440} rx={170} />
        <Sombra x={790} y={1440} rx={150} />
        <Lengua t={t} x={310} y={1250 - salto * 90} s={0.72} boca={susto ? 'o' : 'triste'} mx={p2 ? 1 : 0.2} my={p2 ? -0.4 : 0.3} brazos={p2 ? espejo : palpa(0)} sq={golpe(t, tPel, 0.3)} sudor={susto ? prog(t, tPel, d) : 0} />
        {p2 ? (
          <g transform={`translate(${310 + 175 * 0.72} ${1250 - salto * 90 - 40 * 0.72}) rotate(-14)`}>
            <rect x={-10} y={-70} width={20} height={80} rx={8} fill="#B8862A" />
            <ellipse cx={0} cy={-140} rx={62} ry={78} fill="#B8862A" />
            <ellipse cx={0} cy={-140} rx={50} ry={66} fill="#CFEFFF" />
            <path d="M-30 -110 C-34 -170 34 -170 30 -110 C20 -80 -20 -80 -30 -110 Z" fill="#F591A2" opacity={0.85} />
            {susto ? <path d="M-14 -130 l28 0 l-10 18 l14 10" stroke="#C0263A" strokeWidth={5} fill="none" /> : null}
            <path d="M-34 -190 Q-10 -200 10 -196" stroke="#fff" strokeWidth={6} opacity={0.7} strokeLinecap="round" fill="none" />
          </g>
        ) : null}
        <Rodaja t={t} id="e5" x={790} y={1270} s={0.8} r={Math.sin(t * 2) * 6} boca={susto ? 'risa' : 'feliz'} mx={-0.6} my={0} />
        {[300, 420, 540, 660, 780].map((x, i) => <Tijera key={i} t={t} x={x} y={1480 + Math.abs(Math.sin(t * 6 + i)) * 6} s={0.42} abre={0.15} fase={i} boca={susto ? 'o' : 'feliz'} mx={t < tEnt ? -0.7 : 0} my={t < tEnt ? -0.3 : 0} />)}
        {susto ? <Chispas x={330} y={1150} k={prog(t, tPel, tPel + 0.4)} c="#FFFFFF" n={8} r0={150} r1={260} /> : null}
      </Cam>
      <Vin />
    </g>
  );
};

// e6 · «Porque en un trozo hay poca, y tu boca se renueva.»
const EscPoca: React.FC<E> = ({t, d, c}) => {
  const tPoc = c('poca'), tBoca = c('boca'), tRen = c('renueva');
  if (t < tBoca) {
    const mira = t > tPoc;
    return (
      <g>
        <LuzDefs /><PnDefs />
        <Cam z={lerp(1.2, 1.3, ease(prog(t, 0, tBoca)))} fx={520} fy={1150}>
          <rect x={-500} y={-500} width={2080} height={2900} fill="url(#pnPared)" />
          <path d="M-200 300 L300 300 L900 1250 L300 1250 Z" fill="url(#pnRayo)" />
          {Array.from({length: 8}, (_, i) => <circle key={i} cx={rnd(i, 61) * 1080} cy={450 + rnd(i, 62) * 500} r={40 + rnd(i, 63) * 60} fill="url(#gBok)" opacity={0.35} />)}
          <path d="M-300 1180 L1380 1180 L1600 2400 L-500 2400 Z" fill="url(#pnMadera)" />
          <path d="M-300 1180 L1380 1180 L1600 2400 L-500 2400 Z" fill="#fff" filter="url(#madera)" opacity={0.4} />
          <g transform="translate(160 1250)"><Sombra x={0} y={90} rx={80} /><path d="M-60 -110 L60 -110 L50 90 L-50 90 Z" fill="#CFEFFF" opacity={0.55} /><path d="M-56 -40 L56 -40 L50 90 L-50 90 Z" fill="#9AD8F0" opacity={0.6} /><path d="M-40 -100 L-34 80" stroke="#fff" strokeWidth={8} opacity={0.6} /></g>
          <g transform="translate(860 1420) rotate(-20)"><rect x={-130} y={-30} width={260} height={60} rx={8} fill="#E8D8F0" /><path d="M-130 0 L130 0" stroke="#C8A8D8" strokeWidth={4} /></g>
          <Sombra x={430} y={1330} rx={300} ry={50} />
          <ellipse cx={430} cy={1300} rx={290} ry={95} fill="url(#pnPlato)" />
          <ellipse cx={430} cy={1295} rx={200} ry={60} fill="#F4F0E8" />
          <Trozo t={t} x={420} y={1240} s={0.9} cara boca={mira ? 'risa' : 'feliz'} mx={0.4} my={-0.3} />
          <Lupa x={640} y={960} s={1.35} r={24} id="e6">
            <rect x={-130} y={-130} width={260} height={260} fill="#FFE070" />
            {Array.from({length: 9}, (_, i) => <line key={i} x1={-130 + i * 34} y1={-130} x2={-160 + i * 40} y2={130} stroke="#E0A01C" strokeWidth={5} opacity={0.5} />)}
            {[[-56, 20], [6, -36], [60, 28]].map(([x, y], i) => <Tijera key={i} t={t} x={x} y={y} s={0.5} fase={i} vol={false} boca={mira ? 'o' : 'feliz'} mx={mira ? [1, 0, -1][i] : 0} my={mira ? 0.3 : 0} r={[-15, 0, 15][i]} />)}
          </Lupa>
          <Rodaja t={t} id="e6p" x={890} y={1180} s={0.55} r={-14 + Math.sin(t * 3) * 4} boca={mira ? 'o' : 'feliz'} mx={-0.8} my={0} />
          <g transform="translate(120 1560) rotate(30)"><rect x={-12} y={-150} width={24} height={300} rx={10} fill="#C8CED2" />{[-14, 0, 14].map((xx) => <rect key={xx} x={xx - 4} y={-230} width={8} height={90} rx={4} fill="#C8CED2" />)}</g>
        </Cam>
        <Vin />
      </g>
    );
  }
  const rell = ease(prog(t, tBoca + 0.1, tRen + 0.25));
  const tir = back(prog(t, tRen, tRen + 0.25));
  const giro = ease(prog(t, tRen, tRen + 0.3)) * 180;
  const hy = supY(540);
  return (
    <g>
      <LuzDefs /><PnDefs />
      <Cam z={lerp(1.25, 1.33, ease(prog(t, tBoca, d)))} fx={540} fy={1040}>
        <Tejido t={t} huecos={[470, 610]} hueco={1} rellena={rell} bocaCel="feliz" />
        {Array.from({length: 6}, (_, i) => {
          const k = easeOut(prog(t, tBoca + i * 0.07, tBoca + 0.3 + i * 0.07));
          const x = 430 + i * 44, y = lerp(hy + 260, hy - 54, k);
          return <g key={i} transform={`translate(${x} ${y})`} opacity={k > 0 ? 1 : 0}><rect x={-22} y={-22} width={44} height={44} rx={10} fill="url(#pnLadrillo)" stroke="#E0708C" strokeWidth={3} /><circle cx={-8} cy={-8} r={4} fill="#fff" opacity={0.8} /></g>;
        })}
        <Cara t={t} x={540} y={hy + 160} s={0.4} boca="risa" my={-1} sep={72} />
        <g transform={`translate(880 720) rotate(${giro})`}>
          <rect x={-70} y={-110} width={140} height={20} rx={8} fill="#8A5A2A" /><rect x={-70} y={90} width={140} height={20} rx={8} fill="#8A5A2A" />
          <path d="M-56 -90 L56 -90 L8 0 L56 90 L-56 90 L-8 0 Z" fill="#DFF6FF" opacity={0.75} />
          <path d={`M${-40 + (t - tBoca) * 30} -70 L${40 - (t - tBoca) * 30} -70 L4 -6 L-4 -6 Z`} fill="#F7C948" />
          <path d={`M-48 86 L48 86 L${20 + (t - tBoca) * 20} ${70 - (t - tBoca) * 40} L${-20 - (t - tBoca) * 20} ${70 - (t - tBoca) * 40} Z`} fill="#F7C948" />
          <line x1={0} y1={-6} x2={0} y2={80} stroke="#F7C948" strokeWidth={4} />
        </g>
        {tir > 0 ? (
          <g transform={`translate(${lerp(1200, 540, ease(prog(t, tRen, tRen + 0.25)))} ${hy - 70}) rotate(${-8 + (1 - tir) * 30}) scale(${tir})`}>
            <rect x={-150} y={-44} width={300} height={88} rx={44} fill="#F2C8A0" stroke="#C8946A" strokeWidth={4} />
            <rect x={-60} y={-34} width={120} height={68} rx={12} fill="#FFF4E8" />
            {Array.from({length: 8}, (_, i) => <circle key={i} cx={-120 + (i % 4) * 14 + (i > 3 ? 196 : 0)} cy={-14 + Math.floor((i % 4) / 2) * 28} r={3} fill="#C8946A" />)}
            <Chispas x={0} y={0} k={prog(t, tRen + 0.25, tRen + 0.6)} c="#FFFFFF" n={8} r0={120} r1={220} />
          </g>
        ) : null}
      </Cam>
      <Vin />
    </g>
  );
};

// Fruta con su tijerita al lado
const ConTijera: React.FC<{t: number; x: number; y: number; s?: number; r?: number; abre?: number; fase?: number}> = ({t, x, y, s = 0.4, r = 0, abre, fase = 0}) => <Tijera t={t} x={x} y={y} s={s} r={r} abre={abre} fase={fase} vol={false} />;
const Etiqueta: React.FC<{x: number; y: number; k: number; texto: string; color: string}> = ({x, y, k, texto, color}) => (k <= 0 ? null : (
  <g transform={`translate(${x} ${y}) rotate(-6) scale(${back(k)})`}>
    <path d="M-20 -60 L0 -90 L20 -60" stroke="#8A6A3A" strokeWidth={4} fill="none" />
    <rect x={-texto.length * 15 - 30} y={-60} width={texto.length * 30 + 60} height={84} rx={16} fill="#FFF8E8" stroke={color} strokeWidth={7} />
    <Txt x={0} y={0} s={50} c={color}>{texto}</Txt>
  </g>
));

// e7 · «¿Y es la única? No: kiwi, papaya e higo tienen enzimas parecidas.»
const EscPrimas: React.FC<E> = ({t, d, c}) => {
  const tUni = c('única'), tNo = c('No'), tKiw = c('kiwi'), tPap = c('papaya'), tHig = c('higo'), tTie = c('tienen'), tPar = c('parecidas');
  if (t < tNo) {
    return (
      <g>
        <LuzDefs /><PnDefs />
        <Cam z={lerp(1.0, 1.1, ease(prog(t, 0, tNo)))} fx={540} fy={1060}>
          <rect x={-500} y={-500} width={2080} height={2900} fill="#0C262C" />
          <path d="M440 0 L640 0 L980 1500 L100 1500 Z" fill="#FFF1C0" opacity={0.16} />
          <ellipse cx={540} cy={1000} rx={500} ry={560} fill="url(#pnHalo)" />
          {Array.from({length: 18}, (_, i) => { const q = (t * 0.6 + rnd(i, 71)) % 1; return <rect key={i} x={rnd(i, 72) * 1080} y={480 + q * 1100} width={18} height={10} rx={2} fill={['#FFD43A', '#7CF0C0', '#FF8FA8'][i % 3]} transform={`rotate(${t * 200 + i * 40} ${rnd(i, 72) * 1080} ${480 + q * 1100})`} opacity={0.8} />; })}
          <g filter="url(#vDuro)"><rect x={300} y={1300} width={480} height={300} rx={20} fill="#E0A825" /><ellipse cx={540} cy={1300} rx={240} ry={40} fill="#F7C948" /></g>
          <Sombra x={540} y={1300} rx={200} ry={30} />
          <Rodaja t={t} id="e7a" x={540} y={1060} s={1.35} r={Math.sin(t * 2.4) * 5} boca="risa" mx={0} my={0} sq={golpe(t, tUni, 0.35)} />
          <Chispas x={540} y={760} k={prog(t, tUni, tUni + 0.4)} n={8} r0={60} r1={180} />
          {[[170, 1200, 20], [910, 1180, -20], [210, 1500, 10], [870, 1480, -10]].map(([x, y, r], i) => <Tijera key={i} t={t} x={x} y={y} s={0.6} r={r} fase={i * 1.7} boca="risa" mx={i % 2 ? -0.6 : 0.6} my={-0.3} />)}
        </Cam>
        <Vin />
      </g>
    );
  }
  if (t < tTie) {
    const kK = back(prog(t, tKiw - 0.08, tKiw + 0.2)), kP = back(prog(t, tPap - 0.08, tPap + 0.2)), kH = back(prog(t, tHig - 0.08, tHig + 0.2));
    return (
      <g>
        <LuzDefs /><PnDefs />
        <Cam z={lerp(1.0, 1.06, ease(prog(t, tNo, tTie)))} fx={540} fy={lerp(960, 1060, ease(prog(t, tNo, tTie)))}>
          <rect x={-500} y={-500} width={2080} height={2900} fill="url(#pnPared)" />
          {Array.from({length: 11 * 12}, (_, i) => { const col = i % 11, fila = Math.floor(i / 11); return <rect key={i} x={-180 + col * 140} y={300 + fila * 120} width={136} height={116} rx={6} fill="#F7E9C8" opacity={0.06} />; })}
          <path d="M-100 200 L400 200 L1100 1700 L500 1700 Z" fill="url(#pnRayo)" />
          {[790, 1150, 1510].map((yy, i) => <g key={i}><rect x={60} y={yy} width={960} height={36} rx={6} fill="#B8783E" /><rect x={60} y={yy + 36} width={960} height={14} fill="#5A3A1A" opacity={0.6} /><rect x={60} y={yy} width={960} height={6} fill="#F2C48E" opacity={0.7} /></g>)}
          {/* cajitas al fondo con más fruta */}
          {[0, 1, 2].map((i) => <g key={`c${i}`} opacity={0.75}>{Array.from({length: 4}, (_, k) => <circle key={k} cx={150 + k * 34 + (i % 2) * 640} cy={[760, 1120, 1480][i] - 26} r={22} fill={['#7A5430', '#F28A2A', '#5A2458'][i]} />)}<rect x={110 + (i % 2) * 640} y={[760, 1120, 1480][i] - 20} width={170} height={50} rx={6} fill="#C8925A" /></g>)}
          <Sombra x={430} y={790} rx={120} ry={20} />
          <Kiwi t={t} x={430} y={670} s={0.95 * (0.85 + 0.15 * kK)} r={Math.sin(t * 2) * 4} boca={kK > 0.5 ? 'risa' : 'feliz'} mx={0.3} my={0} />
          <ConTijera t={t} x={580} y={700} r={20} fase={1} />
          <Etiqueta x={760} y={700} k={prog(t, tKiw, tKiw + 0.2)} texto="kiwi" color="#4D8A20" />
          <Sombra x={470} y={1150} rx={120} ry={20} />
          <Papaya t={t} x={470} y={1000} s={0.75 * (0.85 + 0.15 * kP)} r={-8 + Math.sin(t * 2.3) * 4} boca={kP > 0.5 ? 'risa' : 'feliz'} mx={0.3} />
          <ConTijera t={t} x={610} y={1060} r={20} fase={2} />
          <Etiqueta x={790} y={1060} k={prog(t, tPap, tPap + 0.2)} texto="papaya" color="#D85F16" />
          <Sombra x={440} y={1510} rx={120} ry={20} />
          <Higo t={t} x={440} y={1360} s={0.72 * (0.85 + 0.15 * kH)} r={Math.sin(t * 2.6) * 4} boca={kH > 0.5 ? 'risa' : 'feliz'} mx={0.3} />
          <ConTijera t={t} x={580} y={1420} r={20} fase={3} />
          <Etiqueta x={740} y={1420} k={prog(t, tHig, tHig + 0.2)} texto="higo" color="#8E1E44" />
          <Rodaja t={t} id="e7b" x={150} y={1060} s={0.5} r={-10} boca="triste" mx={1} my={0} />
        </Cam>
        <Vin />
      </g>
    );
  }
  const clic = t >= tPar;
  const fila: [number, number][] = [[175, 1200], [410, 1170], [650, 1190], [880, 1170]];
  return (
    <g>
      <LuzDefs /><PnDefs />
      <Cam z={lerp(1.0, 1.08, ease(prog(t, tTie, d)))} fx={540} fy={1040}>
        <Carniceria t={t} mesa={1420} cartel={false} />
        <ellipse cx={540} cy={1100} rx={620} ry={500} fill="url(#pnHalo)" opacity={0.7 + golpe(t, tPar, 0.5) * 0.3} />
        {fila.map(([x], i) => <Sombra key={i} x={x} y={1420} rx={130} />)}
        <Kiwi t={t} x={175} y={1290} s={0.95} boca={clic ? 'risa' : 'feliz'} mx={0.3} my={-0.5} />
        <Papaya t={t} x={410} y={1250} s={0.85} boca={clic ? 'risa' : 'feliz'} mx={0.3} my={-0.5} />
        <Higo t={t} x={650} y={1270} s={0.8} boca={clic ? 'risa' : 'feliz'} mx={-0.3} my={-0.5} />
        <Rodaja t={t} id="e7c" x={880} y={1280} s={0.8} boca={clic ? 'risa' : 'feliz'} mx={-0.3} my={-0.5} />
        {fila.map(([x, y], i) => {
          const sube = back(prog(t, tTie + i * 0.08, tTie + 0.3 + i * 0.08));
          return <Tijera key={`t${i}`} t={t} x={x} y={lerp(y, y - 330, sube)} s={0.7} r={(i - 1.5) * -10} abre={clic ? clamp(1 - (t - tPar) / 0.08) : 0.5 + 0.5 * Math.sin(t * 9 + i * 1.3)} fase={i} boca={clic ? 'risa' : 'feliz'} />;
        })}
        {fila.map(([x, y], i) => <Chispas key={`c${i}`} x={x} y={y - 400} k={prog(t, tPar + 0.05, tPar + 0.45)} n={8} r0={30} r1={120} />)}
      </Cam>
      <Vin />
    </g>
  );
};

// e8 · «Por eso ablandan carne: para ellos, tu lengua es otro filete.»
const Delantal: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-60 0 L60 0 L80 130 Q0 150 -80 130 Z" fill="#FFFFFF" opacity={0.95} />
    <path d="M-60 0 L-50 -40 M60 0 L50 -40" stroke="#FFFFFF" strokeWidth={8} />
    <rect x={-26} y={30} width={52} height={36} rx={6} fill="none" stroke="#E0A825" strokeWidth={5} />
  </g>
);
const EscAblandan: React.FC<E> = ({t, d, c}) => {
  const tAbl = c('ablandan'), tCar = c('carne'), tLen = c('lengua'), tOtr = c('otro');
  const afl = ease(prog(t, tAbl, tAbl + 1.1));
  const miran = t > c('tu');
  if (t < tLen) {
    const exp = golpe(t, tAbl, 0.6);
    return (
      <g>
        <LuzDefs /><PnDefs />
        <Cam z={lerp(1.05, 1.12, ease(prog(t, 0, tLen)))} fx={540} fy={1080}>
          <Carniceria t={t} mesa={1300} cartel={false} />
          <ellipse cx={540} cy={1100} rx={500} ry={300} fill="url(#pnHalo)" />
          <Sombra x={540} y={1400} rx={360} ry={50} />
          <g filter="url(#vDuro)"><ellipse cx={540} cy={1320} rx={380} ry={110} fill="url(#pnTabla)" /></g>
          <Filete t={t} x={560} y={1230} s={0.95} fibras={1} afloja={afl} boca={afl > 0.3 ? 'feliz' : 'o'} mx={-0.3} my={-0.6} />
          {/* el kiwi exprime su jugo */}
          <Kiwi t={t} x={450} y={790} s={0.8 * (1 + exp * 0.05)} r={28} boca="risa" mx={0.4} my={0.6} />
          {Array.from({length: 7}, (_, i) => { const q = ((t - tAbl) * 1.8 + i / 7) % 1; return t > tAbl ? <path key={i} d="M0 -14 C8 -2 10 6 0 12 C-10 6 -8 -2 0 -14 Z" transform={`translate(${520 + Math.sin(i) * 20} ${900 + q * 230}) scale(1.6)`} fill="#B8E05A" stroke="#4D8A20" strokeWidth={2} opacity={1 - q * 0.5} /> : null; })}
          <Papaya t={t} x={150} y={1060} s={0.62} r={-6} boca="risa" mx={miran ? 1 : 0.6} />
          <Delantal x={150} y={1090} s={0.95} />
          <Higo t={t} x={250} y={1350} s={0.55} boca="feliz" mx={miran ? 1 : 0.6} my={-0.4} />
          <Delantal x={250} y={1380} s={0.8} />
          <ConTijera t={t} x={100} y={1500} s={0.6} r={miran ? 70 : 10} fase={1} />
          <g transform="translate(860 1320)"><Sombra x={0} y={80} rx={160} /><path d="M-160 -20 Q-150 90 0 100 Q150 90 160 -20 Z" fill="#2E6A6E" /><ellipse cx={0} cy={-20} rx={160} ry={34} fill="#8A3A1A" /><ellipse cx={-30} cy={-26} rx={46} ry={9} fill="#C85A2A" opacity={0.7} /></g>
          <Lengua t={t} x={850} y={1080} s={0.7} boca="o" mx={-0.8} my={0.4} sudor={miran ? prog(t, c('tu'), tLen) : 0} />
          <Chispas x={560} y={1150} k={prog(t, tCar, tCar + 0.4)} c="#FFF2D0" n={10} r0={120} r1={260} />
        </Cam>
        <Vin />
      </g>
    );
  }
  const trago = golpe(t, tOtr, 0.4);
  const corte = prog(t, d - 0.32, d);
  return (
    <g>
      <LuzDefs /><PnDefs />
      <Cam z={lerp(1.0, 1.1, ease(prog(t, tLen, d)))} fx={540} fy={1060}>
        <Carniceria t={t} mesa={1480} cartel={false} ganchos={false} />
        <ellipse cx={540} cy={1100} rx={560} ry={560} fill="url(#pnHalo)" />
        <Sombra x={540} y={1480} rx={300} ry={40} />
        <Lengua t={t} x={540} y={1180} s={1.05} boca="o" mx={0} my={-0.2} sq={trago * 0.6} sudor={prog(t, tLen + 0.1, d)} />
        <Kiwi t={t} x={70} y={880} s={0.75} r={20} boca="risa" mx={1} my={0.3} />
        <Papaya t={t} x={1010} y={830} s={0.55} r={-20} boca="risa" mx={-1} my={0.4} />
        <Higo t={t} x={130} y={1500} s={0.55} r={10} boca="risa" mx={1} my={-0.5} />
        {[[230, 1080, 90], [880, 1120, -90], [300, 1380, 60]].map(([x, y, r], i) => <Tijera key={i} t={t} x={x} y={y} s={0.8} r={r} fase={i} boca="risa" recta mx={i === 1 ? -1 : 1} />)}
        <path d={`M540 ${1240 + trago * 80} q-10 30 0 60`} stroke="#B83A56" strokeWidth={8} opacity={trago} fill="none" />
      </Cam>
      {corte > 0 ? <g><path d={`M${lerp(-900, 1500, corte) - 700} 900 L${lerp(-900, 1500, corte)} 900 L${lerp(-900, 1500, corte)} 1060 L${lerp(-900, 1500, corte) - 700} 1060 Z`} fill="#FFFFFF" opacity={0.5} /><Cuchillo x={lerp(-900, 1500, corte)} y={980} s={2.6} r={0} /></g> : null}
      <Vin />
    </g>
  );
};

// e9 · «Asada o cocida, la piña ya no te come: el calor la apaga.»
const Llamas: React.FC<{t: number; cx: number; cy: number; r: number; n?: number; k?: number}> = ({t, cx, cy, r, n = 26, k = 1}) => (
  <g>{Array.from({length: n}, (_, i) => { const a = (i / n) * Math.PI * 2, h = (34 + Math.sin(t * 18 + i * 2.1) * 10) * k; return <ellipse key={i} cx={cx + Math.cos(a) * (r + h * 0.4)} cy={cy + Math.sin(a) * (r + h * 0.4)} rx={16} ry={h} transform={`rotate(${(a * 180) / Math.PI + 90} ${cx + Math.cos(a) * (r + h * 0.4)} ${cy + Math.sin(a) * (r + h * 0.4)})`} fill="url(#pnFuegoA)" />; })}</g>
);
const EscCalor: React.FC<E> = ({t, d, c}) => {
  const tAsa = c('asada'), tCoc = c('cocida'), tYa = c('ya'), tCal = c('calor'), tApa = c('apaga');
  if (t < tYa) {
    const dor = (i: number) => ease(prog(t, tAsa + i * 0.18, tAsa + 0.7 + i * 0.18));
    return (
      <g>
        <LuzDefs /><PnDefs />
        <Cam z={lerp(1.0, 1.07, ease(prog(t, 0, tYa)))} fx={540} fy={1060} rot={lerp(-2, 2, prog(t, 0, tYa))}>
          <rect x={-500} y={-500} width={2080} height={2900} fill="url(#pnFogon)" />
          {Array.from({length: 30}, (_, i) => <line key={i} x1={-300} y1={300 + i * 60} x2={1400} y2={330 + i * 60} stroke="#fff" strokeWidth={2} opacity={0.04} />)}
          {[[120, 560], [960, 560], [120, 1600]].map(([x, y], i) => <g key={i}><circle cx={x} cy={y} r={150} fill="#0A1418" /><circle cx={x} cy={y} r={110} fill="none" stroke="#2A3A40" strokeWidth={14} /><circle cx={x} cy={y} r={60} fill="none" stroke="#2A3A40" strokeWidth={10} /></g>)}
          <Llamas t={t} cx={540} cy={1060} r={392} />
          <ellipse cx={540} cy={1060} rx={520} ry={520} fill="url(#pnHaloFrio)" opacity={0.25} />
          <g transform="rotate(40 540 1060)"><rect x={920} y={1030} width={420} height={64} rx={30} fill="#1A1A1C" /><rect x={930} y={1040} width={400} height={14} rx={7} fill="#4A4C52" /></g>
          <g filter="url(#vDuro)"><circle cx={540} cy={1060} r={400} fill="url(#pnSarten)" /></g>
          <circle cx={540} cy={1060} r={350} fill="#2A2C30" />
          <ellipse cx={440} cy={940} rx={200} ry={80} fill="#fff" opacity={0.05} transform="rotate(-30 440 940)" />
          {Array.from({length: 18}, (_, i) => { const q = (t * 2 + rnd(i, 3)) % 1; return <circle key={i} cx={540 + (rnd(i, 4) - 0.5) * 600} cy={1060 + (rnd(i, 5) - 0.5) * 600} r={4 + q * 8} fill="none" stroke="#FFE8B0" strokeWidth={3} opacity={(1 - q) * 0.6} />; })}
          <Rodaja t={t} id="e9a" x={410} y={950} s={0.66} r={-10} corona={false} dorada={dor(0)} boca={dor(0) > 0.5 ? 'o' : 'feliz'} mx={0.3} my={0.3} />
          <Rodaja t={t} id="e9b" x={680} y={980} s={0.66} r={15} corona={false} dorada={dor(1)} boca="feliz" mx={-0.3} my={0.3} />
          <Rodaja t={t} id="e9c" x={540} y={1230} s={0.66} r={5} corona={false} dorada={dor(2)} boca={t > tCoc ? 'risa' : 'feliz'} mx={0} my={-0.5} />
          <Vaho t={t} x={540} y={1000} w={500} n={8} alto={500} o={0.45} />
          <g transform="translate(170 640)"><g filter="url(#vDuro)"><rect x={-80} y={-110} width={160} height={220} rx={16} fill="#C8CED2" /><rect x={-80} y={-70} width={160} height={130} fill="#F4C430" /></g><Cara t={t + 2} y={-12} s={0.4} boca="feliz" mx={0.5} my={0.5} sep={72} /></g>
          <g transform="translate(910 760)"><rect x={-22} y={-150} width={44} height={300} rx={22} fill="#F4F4F0" /><rect x={-9} y={lerp(110, -120, ease(prog(t, tAsa, tYa)))} width={18} height={lerp(30, 260, ease(prog(t, tAsa, tYa)))} rx={9} fill="#E2412A" /><circle cx={0} cy={150} r={34} fill="#E2412A" /></g>
          <Lengua t={t} x={200} y={1470} s={0.45} boca="o" mx={1} my={-0.6} />
        </Cam>
        <Vin />
      </g>
    );
  }
  const duerme = ease(prog(t, tCal - 0.05, tCal + 0.4));
  const alivio = t > tApa;
  return (
    <g>
      <LuzDefs /><PnDefs />
      <Cam z={lerp(1.0, 1.08, ease(prog(t, tYa, d)))} fx={540} fy={1040}>
        <rect x={-500} y={-500} width={2080} height={2900} fill="#1E2024" />
        <ellipse cx={540} cy={1040} rx={700} ry={700} fill="#2E3034" />
        <Llamas t={t} cx={540} cy={1040} r={760} n={34} k={1.6} />
        {Array.from({length: 22}, (_, i) => { const q = (t * 2.4 + rnd(i, 13)) % 1; return <circle key={i} cx={540 + Math.cos(i * 1.3) * (380 + rnd(i, 14) * 200)} cy={1040 + Math.sin(i * 1.3) * (380 + rnd(i, 14) * 200)} r={5 + q * 10} fill="none" stroke="#FFE8B0" strokeWidth={4} opacity={(1 - q) * 0.6} />; })}
        <Rodaja t={t} id="e9z" x={540} y={1040} s={2.3} corona={false} dorada={1} boca={alivio ? 'feliz' : 'o'} mx={0} my={duerme > 0.5 ? 0.6 : -0.4} />
        {[[300, 820, -20], [780, 820, 20], [300, 1290, -30], [780, 1290, 30]].map(([x, y, r], i) => (
          <g key={i}>
            <Tijera t={t} x={x} y={y + duerme * 30} s={0.72} r={r} abre={lerp(0.5 + 0.5 * Math.sin(t * 4 + i), 0.1, duerme)} duerme={duerme} fase={i} boca={duerme > 0.5 ? 'feliz' : 'o'} />
            {duerme > 0.3 ? [0, 1, 2].map((k) => { const q = (t * 0.9 + k / 3 + i * 0.2) % 1; return <Txt key={k} x={x + 60 + q * 50 + k * 4} y={y - 70 - q * 140} s={42 + k * 8} c="#FFFFFF" o={(1 - q) * duerme}>z</Txt>; }) : null}
          </g>
        ))}
        <Vaho t={t} x={540} y={900} w={700} n={9} alto={500} o={0.4} />
        <g transform={`translate(${lerp(-200, 170, easeOut(prog(t, tApa - 0.2, tApa + 0.1)))} 1470)`}>
          <Lengua t={t} x={0} y={0} s={0.55} boca={alivio ? 'risa' : 'feliz'} mx={1} my={-0.5} />
        </g>
      </Cam>
      <Vin />
    </g>
  );
};

// e10 · «Mándaselo a quien siempre dice «uf, me pica».»
const Mantel: React.FC<{t: number; paso?: number}> = ({paso = 120}) => (
  <g>
    <rect x={-500} y={-500} width={2080} height={2900} fill="#FFF3D6" />
    {Array.from({length: Math.ceil(2080 / paso)}, (_, i) => <rect key={`v${i}`} x={-500 + i * paso * 2} y={-500} width={paso} height={2900} fill="#E0A825" opacity={0.32} />)}
    {Array.from({length: Math.ceil(2900 / paso)}, (_, i) => <rect key={`h${i}`} x={-500} y={-500 + i * paso * 2} width={2080} height={paso} fill="#E0A825" opacity={0.32} />)}
    <rect x={-500} y={-500} width={2080} height={2900} fill="#fff" filter="url(#madera)" opacity={0.12} />
  </g>
);
const EscEnvia: React.FC<E> = ({t, d, c}) => {
  const tMan = c('Mándaselo'), tDic = c('dice'), tUf = c('uf');
  if (t < tDic) {
    const v = ease(prog(t, tMan + 0.1, tMan + 1.0));
    const sube = ease(prog(t, 0.2, tDic));
    return (
      <g>
        <LuzDefs /><PnDefs />
        <Cam z={lerp(1.0, 1.07, ease(prog(t, 0, tDic)))} fx={540} fy={1040} rot={lerp(-3, 0, prog(t, 0, tDic))}>
          <Mantel t={t} />
          <ellipse cx={360} cy={800} rx={600} ry={500} fill="url(#pnHalo)" opacity={0.6} />
          <g transform="translate(180 700)"><Sombra x={14} y={20} rx={110} ry={100} /><circle r={100} fill="#DFF6FF" opacity={0.7} /><circle r={80} fill="#BFE8F8" opacity={0.7} /><circle r={30 + ((t * 40) % 50)} fill="none" stroke="#fff" strokeWidth={3} opacity={0.6} /></g>
          <path d="M80 1380 L320 1360 L220 1560 Z" fill="#FFFFFF" /><path d="M80 1380 L220 1560" stroke="#E0D0C0" strokeWidth={4} />
          <Sombra x={490} y={1120} rx={300} ry={290} />
          <circle cx={480} cy={1100} r={290} fill="url(#pnPlato)" />
          {Array.from({length: 6}, (_, i) => { const a = (i / 6) * Math.PI * 2 + 0.4; return <Trozo key={i} t={t} x={480 + Math.cos(a) * 160} y={1100 + Math.sin(a) * 160} s={0.6} r={(a * 180) / Math.PI + 90} palillo />; })}
          <Trozo t={t} x={480} y={lerp(1100, 1000, sube)} s={lerp(0.7, 0.9, sube)} cara boca="feliz" mx={0.4} my={0.6} palillo />
          <g transform={`translate(0 ${lerp(0, -100, sube)})`}>
            <path d="M560 2100 L520 1240" stroke="#5B7BC8" strokeWidth={120} strokeLinecap="round" />
            <ellipse cx={500} cy={1170} rx={70} ry={86} fill="#E8B48A" />
            <ellipse cx={470} cy={1100} rx={20} ry={36} fill="#E8B48A" transform="rotate(-20 470 1100)" />
          </g>
          <g transform="translate(840 1240) rotate(8)">
            <Sombra x={16} y={30} rx={160} ry={250} />
            <rect x={-140} y={-250} width={280} height={500} rx={46} fill="#1A2A24" />
            <rect x={-124} y={-228} width={248} height={456} rx={34} fill="#F7F3E8" />
            <rect x={-124} y={-228} width={248} height={90} rx={34} fill="#2F9468" />
            <Rodaja t={t} id="e10m" x={0} y={-20} s={0.5} r={0} boca="risa" corona={false} />
            <g transform={`translate(0 150) scale(${1 + golpe(t, tMan, 0.3) * 0.25})`}><rect x={-90} y={-36} width={180} height={72} rx={36} fill="#2F9468" /><path d="M-30 0 L26 -20 L-6 22 Z" fill="#fff" /></g>
          </g>
          <Rodaja t={t} id="e10p" x={860} y={640} s={0.6} r={10} boca="risa" mx={-0.5} my={0.5} />
          <Perejil x={150} y={1700} s={1.0} r={0} t={t} />
        </Cam>
        {v > 0 && v < 1 ? <Avion x={lerp(840, -120, v)} y={lerp(1300, 560, v) - Math.sin(v * Math.PI) * 300} s={1.6} r={-30 + v * 10} /> : null}
        {v > 0 && v < 1 ? Array.from({length: 6}, (_, i) => { const q = Math.max(0, v - i * 0.04); return <circle key={i} cx={lerp(840, -120, q)} cy={lerp(1300, 560, q) - Math.sin(q * Math.PI) * 300} r={12 - i * 1.5} fill="#E0A825" opacity={0.7 - i * 0.1} />; }) : null}
        <Vin />
      </g>
    );
  }
  const len = back(prog(t, tUf - 0.05, tUf + 0.2));
  return (
    <g>
      <LuzDefs /><PnDefs />
      <Cam z={lerp(1.0, 1.08, ease(prog(t, tDic, d)))} fx={540} fy={1060}>
        <g transform="translate(540 1060) scale(1.8) translate(-540 -1060)"><Mantel t={t} paso={140} /></g>
        <rect x={-500} y={-500} width={2080} height={2900} fill="#3A2008" opacity={0.25} />
        {Array.from({length: 8}, (_, i) => <circle key={i} cx={rnd(i, 91) * 1080} cy={500 + rnd(i, 92) * 1200} r={50 + rnd(i, 93) * 60} fill="url(#gBok)" opacity={0.4} />)}
        <ellipse cx={540} cy={1060} rx={520} ry={520} fill="url(#pnHalo)" />
        <line x1={540} y1={600} x2={540} y2={900} stroke="#E8C890" strokeWidth={14} strokeLinecap="round" />
        <g><path d="M380 360 L470 600" stroke="#5B7BC8" strokeWidth={110} strokeLinecap="round" /><ellipse cx={500} cy={630} rx={50} ry={34} fill="#E8B48A" transform="rotate(30 500 630)" /><ellipse cx={575} cy={612} rx={40} ry={26} fill="#E8B48A" transform="rotate(-20 575 612)" /><circle cx={480} cy={570} r={66} fill="#E8B48A" /></g>
        <Trozo t={t} x={540} y={1060 + Math.sin(t * 8) * 6} s={2.4} r={Math.sin(t * 5) * 4} cara boca={t > tUf ? 'risa' : 'feliz'} mx={0} my={0} lengua={len} />
        {t > tUf ? Array.from({length: 6}, (_, i) => <Picor key={i} x={540 + Math.cos(i * 1.05) * 330} y={1080 + Math.sin(i * 1.05) * 280} s={back(prog(t, tUf + i * 0.04, tUf + 0.2 + i * 0.04)) * 1.4} r={i * 30} />) : null}
        <Rodaja t={t} id="e10q" x={860} y={1420} s={0.6} r={-10} boca="risa" mx={-0.6} my={-0.6} />
        <Lengua t={t} x={200} y={1440} s={0.4} boca={t > tUf ? 'o' : 'feliz'} mx={1} my={-0.6} />
      </Cam>
      <Vin />
    </g>
  );
};

// Platano negro, lechuga, tomates, huevos (la nevera)
const Platano: React.FC<{x: number; y: number; s?: number; r?: number; negro?: boolean}> = ({x, y, s = 1, r = 0, negro = false}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <g filter="url(#pnVFruta)"><path d="M-110 -30 C-60 50 60 50 110 -30 C90 30 40 70 -10 70 C-60 70 -100 30 -110 -30 Z" fill={negro ? '#3A2A18' : '#F7D23A'} /></g>
    {negro ? Array.from({length: 6}, (_, i) => <circle key={i} cx={-70 + i * 28} cy={30 + Math.sin(i) * 8} r={8} fill="#1A120A" />) : null}
    <rect x={-122} y={-42} width={18} height={24} rx={4} fill="#4A3A1A" />
  </g>
);
const Lechuga: React.FC<{x: number; y: number; s?: number; mustia?: boolean}> = ({x, y, s = 1, mustia = false}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} filter="url(#vHoja)">
    {[[-50, 10, 60], [50, 10, 60], [0, -20, 70], [0, 30, 55]].map(([a, b, r], i) => <circle key={i} cx={a} cy={b + (mustia ? 20 : 0)} r={r} fill={mustia ? ['#8A9A4A', '#7A7A3A', '#9AA05A', '#6A6A30'][i] : ['#5CAE4A', '#4E9A3A', '#7CC85A', '#62B44A'][i]} />)}
    <path d="M0 -60 L0 60 M-40 -20 L0 20 M40 -20 L0 20" stroke={mustia ? '#C8C080' : '#D8F0A0'} strokeWidth={6} fill="none" />
  </g>
);
const Tomates: React.FC<{x: number; y: number; s?: number; arrugado?: boolean}> = ({x, y, s = 1, arrugado = false}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {[-50, 50].map((xx, i) => <g key={i}><g filter="url(#pnVFruta)"><circle cx={xx} cy={0} r={52} fill={arrugado ? '#9A3A2A' : 'url(#pnTomate)'} /></g>{arrugado ? <path d={`M${xx - 30} -10 q15 10 30 0 t30 4 M${xx - 26} 18 q14 -8 30 0`} stroke="#5A1A10" strokeWidth={4} fill="none" /> : null}<path d={`M${xx - 18} -50 L${xx} -40 L${xx + 18} -50 L${xx} -58 Z`} fill={arrugado ? '#6A6A2A' : '#3E8A2A'} /></g>)}
  </g>
);
const Huevos: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {[-90, -30, 30, 90].map((xx) => <ellipse key={xx} cx={xx} cy={-30} rx={28} ry={36} fill="#FFF6E8" stroke="#E0D0B8" strokeWidth={3} />)}
    <g filter="url(#vDuro)"><path d="M-130 -20 L130 -20 L118 40 L-118 40 Z" fill="#C8B496" /></g>
    {[-90, -30, 30, 90].map((xx) => <path key={`c${xx}`} d={`M${xx - 26} -20 q26 30 52 0`} stroke="#A8946E" strokeWidth={4} fill="none" />)}
  </g>
);

// e11 · «Es jueves, abres la nevera y media fruta ya no sirve.»
const EscNevera: React.FC<E> = ({t, d, c}) => {
  const tJue = c('jueves'), tLa = c('la'), tYa = c('ya'), tSir = c('sirve');
  if (t < tLa) {
    const marca = ease(prog(t, tJue, tJue + 0.35));
    return (
      <g>
        <LuzDefs /><PnDefs />
        <Cam z={lerp(1.0, 1.1, ease(prog(t, 0, tLa)))} fx={540} fy={1040}>
          <rect x={-500} y={-500} width={2080} height={2900} fill="#7A86A8" />
          <rect x={-500} y={-500} width={2080} height={2900} fill="url(#pnNoche)" opacity={0.55} />
          <path d="M-200 200 L200 200 L900 1700 L400 1700 Z" fill="#CFE0FF" opacity={0.1} />
          <rect x={980} y={600} width={40} height={600} rx={20} fill="#5A6480" />
          <g transform="rotate(-3 540 1040)">
            <Sombra x={560} y={1440} rx={320} ry={30} />
            <rect x={250} y={640} width={580} height={780} rx={10} fill="#FFFDF6" />
            <rect x={250} y={640} width={580} height={150} fill="#C8382A" />
            <circle cx={340} cy={640} r={16} fill="#555" /><circle cx={740} cy={640} r={16} fill="#555" />
            <Txt x={540} y={745} s={84} c="#FFFFFF" ls={4}>JUEVES</Txt>
            {Array.from({length: 28}, (_, i) => { const col = i % 7, fila = Math.floor(i / 7); return <rect key={i} x={280 + col * 76} y={830 + fila * 140} width={66} height={124} rx={8} fill={i === 10 ? '#FFE8A0' : '#F0EBE0'} />; })}
            {Array.from({length: 9}, (_, i) => <path key={`x${i}`} d={`M${290 + (i % 7) * 76} ${850 + Math.floor(i / 7) * 140} l46 84 m0 -84 l-46 84`} stroke="#B8B0A0" strokeWidth={5} opacity={0.7} />)}
            <ellipse cx={539} cy={1112} rx={64} ry={84} fill="none" stroke="#C8382A" strokeWidth={12} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - marca} />
          </g>
          <Rodaja t={t} id="e11i" x={190} y={720} s={0.42} r={-15} cara={false} />
          <g transform="translate(880 520)"><circle r={50} fill="url(#pnTomate)" /><path d="M-18 -50 L0 -40 L18 -50 L0 -58 Z" fill="#3E8A2A" /></g>
          <PinaEntera t={t} id="e11m" x={900} y={1420} s={0.5} r={10} boca="triste" mx={-0.7} my={-0.5} />
          <Platano x={180} y={1450} s={0.8} r={-20} />
        </Cam>
        <Vin />
      </g>
    );
  }
  const items = [{x: 570, y: 700}, {x: 770, y: 760}, {x: 560, y: 1000}, {x: 770, y: 1010}];
  const cae = (i: number) => easeIn(prog(t, tYa + i * 0.13, tYa + 0.35 + i * 0.13));
  const dest: P = {x: 260, y: 1200};
  const bg = Math.max(...[0, 1, 2, 3].map((i) => golpe(t, tYa + 0.35 + i * 0.13, 0.2)));
  const cierra = easeIn(prog(t, d - 0.28, d - 0.05));
  const dib = (i: number, x: number, y: number, s: number) => i === 0 ? <PinaEntera key={i} t={t} id="e11p" x={x} y={y} s={0.55 * s} boca="triste" mx={-0.6} my={0.4} mustia={1} /> : i === 1 ? <Platano key={i} x={x} y={y} s={0.8 * s} negro r={-10} /> : i === 2 ? <Lechuga key={i} x={x} y={y} s={0.85 * s} mustia /> : <Tomates key={i} x={x} y={y} s={0.75 * s} arrugado />;
  return (
    <g>
      <LuzDefs /><PnDefs />
      <Cam z={lerp(1.0, 1.06, ease(prog(t, tLa, d)))} fx={540} fy={1030}>
        <Cocina t={t} />
        <Nevera t={t} x={660} abre={1 - cierra}>
          <Huevos x={640} y={1290} s={0.9} />
          <g transform="translate(560 1520)"><rect x={-40} y={-60} width={80} height={110} rx={10} fill="#F4F0E8" /><rect x={-40} y={-30} width={80} height={40} fill="#7CC0E0" /></g>
          <g transform="translate(760 1520)"><rect x={-60} y={-40} width={120} height={80} rx={10} fill="#E8D0A0" opacity={0.8} /></g>
        </Nevera>
        <ellipse cx={620} cy={1000} rx={600} ry={700} fill="url(#pnHaloFrio)" opacity={0.35 * (1 - cierra)} />
        <Persona t={t} x={250} y={980} s={0.78} boca={t > tSir ? 'o' : 'triste'} mx={0.9} my={0.2} triste={1} bolsa bolsaGolpe={bg} hombros={golpe(t, tSir + 0.1, 0.6) * 0.5} />
        {[0, 1, 2, 3].map((i) => { const k = cae(i); if (k >= 1 || cierra > 0) return null; const x = lerp(items[i].x, dest.x, k), y = lerp(items[i].y, dest.y, k) - Math.sin(k * Math.PI) * 180; return dib(i, x, y, 1 - k * 0.5); })}
        {[0, 1, 2, 3].map((i) => <Chispas key={`p${i}`} x={dest.x} y={dest.y} k={prog(t, tYa + 0.35 + i * 0.13, tYa + 0.6 + i * 0.13)} c="#BFD8FF" n={6} r0={40} r1={120} />)}
        {t > tSir ? <ellipse cx={250 + 30 + (t - tSir) * 100} cy={830 - (t - tSir) * 60} rx={30 + (t - tSir) * 60} ry={20 + (t - tSir) * 30} fill="#FFFFFF" opacity={0.4 * (1 - prog(t, tSir, tSir + 0.5))} /> : null}
      </Cam>
      <Vin />
    </g>
  );
};

// e12 · «Con Caluru la lista del súper sale hecha: compras lo justo y respiras.»
const ITEMS = (t: number) => [
  {nombre: 'Piña', icono: <Rodaja t={t} id="li0" x={0} y={0} s={0.18} cara={false} corona={false} />},
  {nombre: 'Tomates', icono: <g><circle r={24} fill="url(#pnTomate)" /><path d="M-8 -24 L0 -18 L8 -24 L0 -28 Z" fill="#3E8A2A" /></g>},
  {nombre: 'Espinacas', icono: <path d="M0 -26 C22 -16 22 16 0 26 C-22 16 -22 -16 0 -26 Z" fill="#3E8A2A" />},
  {nombre: 'Huevos', icono: <ellipse rx={18} ry={24} fill="#FFF6E8" stroke="#C8B496" strokeWidth={4} />},
  {nombre: 'Yogur', icono: <g><path d="M-18 -18 L18 -18 L14 22 L-14 22 Z" fill="#F4F0E8" stroke="#7CC0E0" strokeWidth={4} /><rect x={-20} y={-24} width={40} height={8} rx={3} fill="#7CC0E0" /></g>},
];
const EscCaluru: React.FC<E> = ({t, d, c}) => {
  const tLis = c('lista'), tCom = c('compras'), tRes = c('respiras');
  const p2 = t >= tCom && t < tRes, p3 = t >= tRes;
  const z = p3 ? lerp(1.15, 1.22, ease(prog(t, tRes, d))) : p2 ? lerp(1.4, 1.46, ease(prog(t, tCom, tRes))) : lerp(1.0, 1.06, ease(prog(t, 0, tCom)));
  const fx = p3 ? 430 : p2 ? 650 : 540, fy = p3 ? 1060 : p2 ? 1250 : 1060;
  const exhala = ease(prog(t, tRes, tRes + 0.4));
  return (
    <g>
      <LuzDefs /><PnDefs />
      <Cam z={z} fx={fx} fy={fy}>
        <Cocina t={t} dia />
        <rect x={-500} y={-500} width={2080} height={2900} fill="#FFE08A" opacity={exhala * 0.18} />
        <Nevera t={t} x={660} dia>
          {!p2 ? <PinaEntera t={t} id="e12p" x={570} y={690} s={0.55} boca="risa" mx={0.3} my={0.6} /> : null}
          <Tomates x={770} y={1010} s={0.75} />
          <Lechuga x={560} y={1000} s={0.85} />
          <Huevos x={640} y={1290} s={0.9} />
          <Platano x={780} y={760} s={0.75} r={-10} />
        </Nevera>
        <ellipse cx={300} cy={850} rx={420} ry={420} fill={p3 ? 'url(#pnHaloVerde)' : 'url(#pnHalo)'} opacity={0.8} />
        <Persona t={t} x={240} y={1060} s={0.92} boca={p3 ? 'o' : 'feliz'} mx={p3 ? 0 : 0.9} my={p3 ? 0 : 0.6} hombros={exhala} />
        {p3 ? [0, 1, 2].map((i) => { const q = clamp((t - tRes - i * 0.12) / 0.6); return q > 0 && q < 1 ? <ellipse key={i} cx={260 + 40 + q * 160} cy={900 - q * 40} rx={20 + q * 50} ry={14 + q * 26} fill="#FFFFFF" opacity={0.6 * (1 - q)} /> : null; }) : null}
        <Movil id="e12" x={660} y={1250} s={0.6} r={-4} brillo={golpe(t, tLis, 0.5)}>
          <PantallaLista t={t} items={ITEMS(t)} tItems={-2} tMarca={tCom + 0.05} paso={0.12} />
        </Movil>
        {p3 ? Array.from({length: 10}, (_, i) => <Chispas key={i} x={250 + Math.cos(i * 0.63) * 300} y={900 + Math.sin(i * 0.63) * 260} k={prog(t, tRes + i * 0.03, tRes + 0.4 + i * 0.03)} c="#7CF0A0" n={6} r0={14} r1={50} w={8} />) : null}
      </Cam>
      <Vin />
    </g>
  );
};

// e13 · «Si tienes iPhone, comenta APP y te envío Caluru.»
const EscCta: React.FC<E> = ({t, d, c}) => {
  const tCom = c('comenta'), tApp = c('APP'), tEnv = c('envío');
  const z = t < d - 0.5 ? lerp(1.0, 1.06, ease(prog(t, 0, d - 0.5))) : lerp(1.06, 1.0, ease(prog(t, d - 0.5, d - 0.1)));
  const bote = golpe(t, tApp, 0.35) + golpe(t, tCom, 0.3) * 0.5;
  const luz = ease(prog(t, tEnv, tEnv + 0.4));
  const av = ease(prog(t, tEnv, tEnv + 0.8));
  return (
    <g>
      <LuzDefs /><PnDefs />
      <Cam z={z} fx={540} fy={1020}>
        <rect x={-500} y={-500} width={2080} height={2900} fill="url(#pnParedC)" />
        {Array.from({length: 11 * 15}, (_, i) => { const col = i % 11, fila = Math.floor(i / 11); return <rect key={i} x={-180 + col * 140} y={180 + fila * 120} width={136} height={116} rx={8} fill={(col + fila) % 2 ? '#E0A825' : '#FFFFFF'} opacity={0.16} />; })}
        <path d="M-100 0 L300 0 L1100 1700 L500 1700 Z" fill="#FFF8E0" opacity={0.35} />
        <ellipse cx={540} cy={1150} rx={620} ry={620} fill={luz > 0 ? 'url(#pnHaloVerde)' : 'url(#pnHalo)'} opacity={0.6 + luz * 0.4} />
        {/* bocadillo de comentario con APP */}
        <g transform={`translate(540 ${640 - bote * 30}) scale(${back(prog(t, 0, 0.2)) * (1 + bote * 0.12)})`}>
          <rect x={-300} y={-120} width={600} height={230} rx={70} fill="#FFFFFF" stroke="#2F9468" strokeWidth={12} />
          <path d="M-80 104 L-120 170 L-10 108 Z" fill="#FFFFFF" stroke="#2F9468" strokeWidth={12} strokeLinejoin="round" />
          <rect x={-90} y={96} width={90} height={18} fill="#FFFFFF" />
          <Txt x={0} y={52} s={160} c="#2F9468" ls={10}>APP</Txt>
        </g>
        <g transform="translate(540 845)">
          <rect x={-440} y={-50} width={880} height={130} rx={40} fill="#2A1710" opacity={0.85} />
          <Txt x={0} y={0} s={46} c="#FFF3D6">Si tienes iPhone, comenta APP</Txt>
          <Txt x={0} y={56} s={46} c="#FFF3D6">y te envío Caluru.</Txt>
        </g>
        <Movil id="e13" x={540} y={1270} s={0.52} brillo={luz}>
          <PantallaLista t={t} items={ITEMS(t)} tItems={-2} tMarca={-2} paso={0.01} />
        </Movil>
        <Sombra x={165} y={1270} rx={120} />
        <Rodaja t={t} id="e13p" x={165} y={1110} s={0.8} r={Math.sin(t * 3) * 6} boca="risa" mx={0.6} my={-0.6} sq={golpe(t, tApp, 0.3)} />
        <Lengua t={t} x={890} y={1060} s={0.52} boca="risa" mx={-0.7} my={-0.6} brazos={[{x: -170, y: 60}, {x: 220 + Math.sin(t * 10) * 20, y: -170}]} sq={golpe(t, tApp, 0.3)} />
        <Kiwi t={t} x={175} y={1430} s={0.7} r={Math.sin(t * 2.5) * 6} boca="risa" mx={0.6} my={-0.5} />
        <Higo t={t} x={870} y={1380} s={0.55} r={-Math.sin(t * 2.5) * 6} boca="risa" mx={-0.6} my={-0.5} />
        {av > 0 && av < 1 ? <Avion x={lerp(600, 1150, av)} y={lerp(1100, 500, av) - Math.sin(av * Math.PI) * 120} s={1.5} r={-30} /> : null}
        <TarjetaCaluru t={t} t0={tEnv} x={540} y={1440} desde="abajo" s={0.9} />
        {Array.from({length: 8}, (_, i) => <Chispas key={i} x={540 + Math.cos(i * 0.8) * 420} y={1250 + Math.sin(i * 0.8) * 320} k={prog(t, tEnv + 0.2 + i * 0.03, tEnv + 0.6 + i * 0.03)} c="#2F9468" n={6} r0={14} r1={50} w={8} />)}
      </Cam>
      <Vin />
    </g>
  );
};

export const tramos: Tramo[] = [
  {de: 0, a: 0, C: EscGancho},
  {de: 1, a: 1, C: EscPrueba},
  {de: 2, a: 2, C: EscCarne},
  {de: 3, a: 3, C: EscBromelina},
  {de: 4, a: 4, C: EscCapa},
  {de: 5, a: 5, C: EscPelada},
  {de: 6, a: 6, C: EscPoca},
  {de: 7, a: 7, C: EscPrimas},
  {de: 8, a: 8, C: EscAblandan},
  {de: 9, a: 9, C: EscCalor},
  {de: 10, a: 10, C: EscEnvia},
  {de: 11, a: 11, C: EscNevera},
  {de: 12, a: 12, C: EscCaluru},
  {de: 13, a: 13, C: EscCta},
];
