import React from 'react';
import {Cam, Txt, Fuente, back, clamp, ease, easeIn, easeOut, golpe, lerp, prog, rnd, E, P, Tramo} from '../base';
import {LuzDefs, Vol, G, Sombra, Vaho, Vin, Cara, Rot, Boca} from '../luz';
import {Movil, PantallaReceta, ComentarioAPP} from '../kit';

// Reel 2026-12-25-h · «¿Tu piel puede volverse naranja?» · paleta: naranja zanahoria, turquesa profundo, crema y verde hoja
const NA = '#F2801E', NAO = '#B9480E', TI = '#2A1710';

const ZhDefs: React.FC = () => (
  <defs>
    <Vol id="zhVZ" b={14} s="#9E3A06" so={0.55} lo={0.55} e={0.5} ex={28} tex={['0.05', 1.6]} />
    <Vol id="zhVP" b={20} s="#A8653E" so={0.45} lo={0.45} e={0.35} ex={30} />
    <Vol id="zhVG" b={7} s="#A8420A" so={0.5} lo={0.7} e={0.9} ex={22} />
    <Vol id="zhVR" b={9} s="#7A0F1E" so={0.5} lo={0.5} e={0.6} ex={26} />
    <Vol id="zhVT" b={10} s="#1E1208" so={0.45} lo={0.35} e={0.35} ex={30} />
    <linearGradient id="zhZ" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#FFA444" /><stop offset="0.45" stopColor="#F27A18" /><stop offset="1" stopColor="#C4500C" /></linearGradient>
    <G id="zhGota" c={[[0, '#FFF0C0'], [0.35, '#FFB448'], [0.8, '#F47A16'], [1, '#C4500C']]} />
    <G id="zhPiel" cx="45%" cy="40%" r="70%" c={[[0, '#FFE2C6'], [0.6, '#F3C49C'], [1, '#D99E76']]} />
    <G id="zhTinte" cx="50%" cy="60%" r="62%" c={[[0, '#FF7406'], [0.6, '#FF8418'], [1, '#F7953A', 0.85]]} />
    <G id="zhRojo" c={[[0, '#FF9A9A'], [0.5, '#E8344A'], [1, '#A3122A']]} />
    <G id="zhHalo" cx="50%" cy="50%" r="50%" c={[[0, '#FFE6B0', 0.8], [0.5, '#FFC870', 0.32], [1, '#FFC870', 0]]} />
    <G id="zhHaloT" cx="50%" cy="50%" r="50%" c={[[0, '#9FFFF0', 0.55], [1, '#9FFFF0', 0]]} />
    <G id="zhHaloF" cx="50%" cy="50%" r="50%" c={[[0, '#D8F4FF', 0.7], [0.5, '#A8DFF0', 0.3], [1, '#A8DFF0', 0]]} />
    <G id="zhAceite" c={[[0, '#FFF8C0'], [0.45, '#F0CC3A'], [1, '#A07C10']]} />
    <G id="zhTom" c={[[0, '#FFA088'], [0.5, '#E43A26'], [1, '#9E1E10']]} />
    <G id="zhBroc" c={[[0, '#A8E07A'], [0.55, '#4FA046'], [1, '#22602A']]} />
    <G id="zhCol" c={[[0, '#D8A8F0'], [0.5, '#8A3CB8'], [1, '#4A1470']]} />
    <G id="zhPlato" cx="45%" cy="40%" r="65%" c={[[0, '#FFFFFF'], [0.8, '#F2EEE6'], [1, '#D2CABC']]} />
    <G id="zhRodaja" cx="50%" cy="50%" r="50%" c={[[0, '#FFD27A'], [0.35, '#FFB040'], [0.62, '#F79A2E'], [0.7, '#E8781A'], [0.95, '#F08A26'], [1, '#B8500E']]} />
    <G id="zhGrasaC" c={[[0, '#FFFBE0'], [0.5, '#FBE08A'], [1, '#D9A83A']]} />
    <linearGradient id="zhPared" x1="0" y1="0" x2="0.4" y2="1"><stop offset="0" stopColor="#08323A" /><stop offset="0.55" stopColor="#11605F" /><stop offset="1" stopColor="#23877A" /></linearGradient>
    <linearGradient id="zhMantel" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFF4E0" /><stop offset="1" stopColor="#E2BE92" /></linearGradient>
    <radialGradient id="zhTurq" cx="50%" cy="55%" r="75%"><stop offset="0" stopColor="#1FA59A" /><stop offset="0.6" stopColor="#0C5B62" /><stop offset="1" stopColor="#042830" /></radialGradient>
    <linearGradient id="zhInt" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3A0E22" /><stop offset="0.45" stopColor="#8E2E4E" /><stop offset="1" stopColor="#D86A84" /></linearGradient>
    <linearGradient id="zhVena" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#052A33" /><stop offset="0.25" stopColor="#167E80" /><stop offset="0.5" stopColor="#3FC2B0" /><stop offset="0.75" stopColor="#167E80" /><stop offset="1" stopColor="#052A33" /></linearGradient>
    <linearGradient id="zhNoche" x1="0" y1="0" x2="0.3" y2="1"><stop offset="0" stopColor="#0A1A2E" /><stop offset="0.6" stopColor="#14314A" /><stop offset="1" stopColor="#0B1C2A" /></linearGradient>
    <linearGradient id="zhCalida" x1="0" y1="0" x2="0.3" y2="1"><stop offset="0" stopColor="#5A2A12" /><stop offset="0.5" stopColor="#B8682A" /><stop offset="1" stopColor="#E8A050" /></linearGradient>
    <linearGradient id="zhMadera" x1="0" y1="0" x2="1" y2="0.3"><stop offset="0" stopColor="#C88A52" /><stop offset="0.5" stopColor="#B07038" /><stop offset="1" stopColor="#8A5228" /></linearGradient>
    <linearGradient id="zhNevera" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#EAF8FF" /><stop offset="1" stopColor="#B8D8E8" /></linearGradient>
    <linearGradient id="zhCrema" x1="0" y1="0" x2="0.2" y2="1"><stop offset="0" stopColor="#FFE9C8" /><stop offset="0.6" stopColor="#FFD7A0" /><stop offset="1" stopColor="#F2B878" /></linearGradient>
    <linearGradient id="zhVidrio" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#fff" stopOpacity="0.45" /><stop offset="0.3" stopColor="#fff" stopOpacity="0.08" /><stop offset="1" stopColor="#fff" stopOpacity="0.25" /></linearGradient>
    <linearGradient id="zhRayo" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#FFF6D8" stopOpacity="0.5" /><stop offset="1" stopColor="#FFF6D8" stopOpacity="0" /></linearGradient>
  </defs>
);
const Defs2: React.FC = () => <><LuzDefs /><ZhDefs /></>;

// ═════════════ PIEZAS ═════════════
// Zana: zanahoria entera con hojas, surcos y carita. gafas: 1 puestas, 0 sin gafas; quita 0→1 las levanta
type Brazo = 'nada' | 'cintura' | 'saluda' | 'pulgar' | 'arriba' | 'lupa';
const ZANA = 'M-95 -170 C-102 -60 -62 100 -10 215 Q0 230 10 215 C62 100 102 -60 95 -170 Q0 -206 -95 -170 Z';
const Zana: React.FC<{t: number; x: number; y: number; s?: number; r?: number; boca?: Boca; mx?: number; my?: number; gafas?: number; quita?: number; brazos?: Brazo; sq?: number; sudor?: number; fase?: number}> = ({t, x, y, s = 1, r = 0, boca = 'feliz', mx = 0, my = 0, gafas = 0, quita = 0, brazos = 'nada', sq = 0, sudor = 0, fase = 0}) => {
  const bal = Math.sin(t * 2.2 + fase) * 3, hj = Math.sin(t * 3 + fase) * 6, sw = Math.sin(t * 10) * 22;
  const brazo = (l: number, h: P, codo: P) => (
    <g key={l}>
      <path d={`M${l * 78} -40 Q${codo.x} ${codo.y} ${h.x} ${h.y}`} stroke={NAO} strokeWidth={17} fill="none" strokeLinecap="round" />
      <circle cx={h.x} cy={h.y} r={17} fill={NA} stroke={NAO} strokeWidth={4} />
    </g>
  );
  const B: React.ReactNode[] = [];
  if (brazos === 'cintura') [-1, 1].forEach((l) => B.push(brazo(l, {x: l * 92, y: 70}, {x: l * 170, y: 30})));
  if (brazos === 'saluda') { B.push(brazo(-1, {x: -150, y: 60}, {x: -140, y: 0})); B.push(brazo(1, {x: 170 + sw * 0.4, y: -210}, {x: 170, y: -80})); }
  if (brazos === 'arriba') [-1, 1].forEach((l) => B.push(brazo(l, {x: l * (180 + sw * 0.3), y: -220}, {x: l * 160, y: -110})));
  if (brazos === 'pulgar') { B.push(brazo(-1, {x: -150, y: 60}, {x: -140, y: 0})); B.push(brazo(1, {x: 175, y: -90}, {x: 160, y: 0})); }
  if (brazos === 'lupa') { B.push(brazo(-1, {x: -150, y: 60}, {x: -140, y: 0})); B.push(brazo(1, {x: 190, y: -60}, {x: 150, y: 20})); }
  return (
    <g transform={`translate(${x} ${y}) rotate(${r + bal}) scale(${s * (1 + sq * 0.1)} ${s * (1 - sq * 0.1)})`}>
      <g filter="url(#vHoja)">
        {[-34, -8, 22].map((a, i) => (
          <path key={i} transform={`translate(${i * 14 - 14} -186) rotate(${a + hj * (i % 2 ? -1 : 1)})`} d="M0 0 C-30 -60 -26 -130 0 -190 C26 -130 30 -60 0 0 Z" fill={i === 1 ? '#5DB24E' : '#3F8E3A'} />
        ))}
      </g>
      {B}
      <g filter="url(#zhVZ)"><path d={ZANA} fill="url(#zhZ)" /></g>
      {[-110, -30, 50, 125].map((yy, i) => <path key={i} d={`M${-70 + i * 12} ${yy} q${30 - i * 4} 10 ${60 - i * 10} 2`} stroke={NAO} strokeWidth={5} fill="none" opacity={0.55} strokeLinecap="round" />)}
      {[-60, 20, 90].map((yy, i) => <path key={`d${i}`} d={`M${30 - i * 10} ${yy} q18 6 34 0`} stroke={NAO} strokeWidth={4} fill="none" opacity={0.45} strokeLinecap="round" />)}
      <Cara t={t + fase} x={0} y={-96} s={0.46} mx={mx} my={my} boca={boca} sep={74} />
      {brazos === 'pulgar' ? <g transform="translate(175 -90)"><rect x={-7} y={-44} width={14} height={36} rx={7} fill={NA} stroke={NAO} strokeWidth={4} /></g> : null}
      {brazos === 'lupa' ? <g transform="translate(190 -60) rotate(-30)"><rect x={-9} y={0} width={18} height={70} rx={8} fill="#6A3A1A" /><circle cy={-56} r={58} fill="#CFF4FF" opacity={0.35} stroke="#2A2A2A" strokeWidth={12} /><path d="M-30 -80 Q-10 -96 14 -92" stroke="#fff" strokeWidth={6} fill="none" opacity={0.8} strokeLinecap="round" /></g> : null}
      {gafas > 0 ? (
        <g transform={`translate(0 ${-96 - quita * 150}) rotate(${quita * -18})`} opacity={gafas * (1 - prog(quita, 0.7, 1))}>
          <path d="M-74 -6 L74 -6" stroke="#111" strokeWidth={8} />
          {[-1, 1].map((l) => <g key={l}><rect x={l * 34 - 30} y={-20} width={60} height={40} rx={16} fill="#1A1A2A" /><path d={`M${l * 34 - 18} -10 l14 0`} stroke="#8ADFFF" strokeWidth={5} strokeLinecap="round" /></g>)}
        </g>
      ) : null}
      {sudor > 0 ? <path d="M88 -170 C96 -152 104 -140 104 -130 A16 16 0 0 1 72 -130 C72 -140 80 -152 88 -170 Z" fill="#9FE0FF" opacity={sudor} /> : null}
    </g>
  );
};

// Gota de betacaroteno con carita
const GOTA = 'M0 -52 C18 -28 42 -4 42 20 C42 44 22 60 0 60 C-22 60 -42 44 -42 20 C-42 -4 -18 -28 0 -52 Z';
const Gota: React.FC<{t: number; x: number; y: number; s?: number; r?: number; boca?: Boca; mx?: number; my?: number; fase?: number; brazos?: number; manta?: string; o?: number}> = ({t, x, y, s = 1, r = 0, boca = 'feliz', mx = 0, my = 0, fase = 0, brazos = 0, manta, o = 1}) => (
  <g transform={`translate(${x} ${y}) rotate(${r + Math.sin(t * 4 + fase) * 6}) scale(${s})`} opacity={o}>
    {brazos > 0 ? [-1, 1].map((l) => <path key={l} d={`M${l * 38} 24 q${l * 18} ${-10 - Math.sin(t * 9 + fase + l) * 12 * brazos} ${l * 30} ${-26 * brazos}`} stroke={NAO} strokeWidth={7} fill="none" strokeLinecap="round" />) : null}
    <path d={GOTA} fill="url(#zhGota)" />
    <ellipse cx={-17} cy={0} rx={7} ry={14} fill="#fff" opacity={0.65} transform="rotate(20 -17 0)" />
    <Cara t={t + fase} x={0} y={14} s={0.2} mx={mx} my={my} boca={boca} sep={78} />
    {manta ? <path d="M-50 32 Q0 22 50 32 L54 66 Q0 76 -54 66 Z" fill={manta} /> : null}
  </g>
);
const GotasNube: React.FC<{t: number; n: number; cx: number; cy: number; rx: number; ry: number; s?: number; semilla?: number; salto?: number; boca?: Boca; mx?: number; my?: number}> = ({t, n, cx, cy, rx, ry, s = 0.6, semilla = 1, salto = 0, boca = 'feliz', mx = 0, my = 0}) => (
  <g>
    {Array.from({length: n}, (_, i) => {
      const a = rnd(i, semilla) * Math.PI * 2, q = Math.sqrt(rnd(i, semilla + 7));
      return <Gota key={i} t={t} fase={i * 1.3} x={cx + Math.cos(a) * rx * q + Math.sin(t * 1.4 + i) * 6} y={cy + Math.sin(a) * ry * q - salto * 40 * Math.abs(Math.sin(i))} s={s * (0.8 + rnd(i, semilla + 3) * 0.4)} boca={boca} mx={mx} my={my} />;
    })}
  </g>
);

// Mano abierta, palma a cámara. tinte 0→1 la vuelve naranja; lado = -1 la refleja
const DEDOS = [{x: -118, w: 74, h: 240, a: -8}, {x: -40, w: 80, h: 275, a: -2}, {x: 42, w: 78, h: 258, a: 3}, {x: 118, w: 66, h: 200, a: 9}];
const PALMA = 'M-172 -160 C-168 -178 170 -178 170 -160 C188 0 178 150 115 225 L-100 225 C-170 150 -190 0 -172 -160 Z';
const Mano: React.FC<{t: number; x: number; y: number; s?: number; r?: number; tinte?: number; lado?: number; dedos?: number; manga?: string; fase?: number}> = ({t, x, y, s = 1, r = 0, tinte = 0, lado = 1, dedos = 3, manga = '#2E7F86', fase = 0}) => {
  const forma = (f: string) => (
    <g fill={f}>
      <rect x={-115} y={180} width={230} height={380} />
      <path d={PALMA} />
      <rect x={-46} y={-215} width={92} height={240} rx={46} transform="translate(-150 80) rotate(-44)" />
      {DEDOS.map((d, i) => <rect key={i} x={-d.w / 2} y={-d.h} width={d.w} height={d.h + 40} rx={d.w / 2} transform={`translate(${d.x} -140) rotate(${d.a + Math.sin(t * 2.6 + i + fase) * dedos})`} />)}
    </g>
  );
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${lado * s} ${s})`}>
      <g filter="url(#zhVP)">
        {forma('url(#zhPiel)')}
        {tinte > 0 ? <g opacity={clamp(tinte)}>{forma('url(#zhTinte)')}</g> : null}
        <rect x={-150} y={420} width={300} height={260} rx={30} fill={manga} />
      </g>
      <g stroke="#9A5A3A" strokeWidth={6} fill="none" opacity={0.4} strokeLinecap="round">
        <path d="M-150 -40 Q-20 -10 160 -70" /><path d="M-160 20 Q-40 30 90 80" /><path d="M-110 -60 Q-60 80 -20 210" />
        {DEDOS.map((d, i) => <path key={i} transform={`translate(${d.x} -140) rotate(${d.a + Math.sin(t * 2.6 + i + fase) * dedos})`} d={`M${-d.w * 0.3} ${-d.h * 0.42} h${d.w * 0.6} M${-d.w * 0.3} ${-d.h * 0.72} h${d.w * 0.6}`} />)}
      </g>
    </g>
  );
};

// Persona estilizada de hombros para arriba: una cabeza, dos brazos que van del hombro a su mano (mI, mD), objetos en cada mano
const Persona: React.FC<{t: number; x: number; y: number; s?: number; camisa?: string; boca?: Boca; mx?: number; my?: number; mI: P; mD: P; objI?: React.ReactNode; objD?: React.ReactNode; ceja?: number; orejas?: number; tinte?: number; ojos?: number; pulgarD?: boolean; mastica?: number}> = ({t, x, y, s = 1, camisa = '#2E7F86', boca = 'feliz', mx = 0, my = 0, mI, mD, objI, objD, ceja = 0, orejas = 0, tinte = 0, ojos = 1, pulgarD = false, mastica = 0}) => {
  const brazo = (h: P, l: number) => {
    const sh = {x: l * 150, y: 40}, codo = {x: (sh.x + h.x) / 2 + l * 70, y: Math.max(sh.y, h.y) + 90};
    return <path key={l} d={`M${sh.x} ${sh.y} Q${codo.x} ${codo.y} ${h.x} ${h.y}`} stroke={camisa} strokeWidth={66} fill="none" strokeLinecap="round" />;
  };
  const mano = (h: P, k: string, pulgar = false) => (
    <g key={k} transform={`translate(${h.x} ${h.y})`}>
      <circle r={40} fill="url(#zhPiel)" />
      {tinte > 0 ? <circle r={40} fill="#FF9A36" opacity={tinte * 0.8} /> : null}
      {pulgar ? <g><rect x={-90} y={-14} width={60} height={28} rx={14} fill="url(#zhPiel)" /><rect x={-20} y={-60} width={50} height={40} rx={18} fill="url(#zhPiel)" /></g> : <path d="M-26 -18 q-14 14 -6 30" stroke="#C98A62" strokeWidth={5} fill="none" opacity={0.6} />}
    </g>
  );
  const mas = Math.abs(Math.sin(t * 14)) * mastica;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <g filter="url(#zhVT)">
        <path d="M-205 460 C-215 140 -175 30 -112 0 L112 0 C175 30 215 140 205 460 Z" fill={camisa} />
        <path d="M-60 0 Q0 60 60 0 Z" fill="url(#zhPiel)" />
        {brazo(mI, -1)}{brazo(mD, 1)}
      </g>
      <g filter="url(#zhVP)">
        <rect x={-45} y={-60} width={90} height={80} fill="#E0A882" />
        <circle cx={-122} cy={-150} r={30} fill="#EDB892" /><circle cx={122} cy={-150} r={30} fill="#EDB892" />
        <ellipse cx={0} cy={-160} rx={128} ry={136 - mas * 4} fill="url(#zhPiel)" />
        {tinte > 0 ? <ellipse cx={0} cy={-130} rx={110} ry={90} fill="#FFA040" opacity={tinte * 0.45} /> : null}
        <path d="M-132 -170 C-140 -300 140 -320 132 -180 C110 -240 40 -250 -10 -230 C-60 -250 -110 -230 -132 -170 Z" fill="#3A2418" />
      </g>
      {orejas > 0 ? (
        <g opacity={orejas}>
          <path d="M-130 -250 Q0 -330 130 -250" stroke="#F4F4F4" strokeWidth={16} fill="none" />
          {[-1, 1].map((l) => <g key={l} transform={`translate(${l * 70} -282) rotate(${l * (14 + Math.sin(t * 12 + l) * 10 * orejas)})`}><ellipse cy={-110} rx={40} ry={115} fill="#F6F6F6" /><ellipse cy={-100} rx={20} ry={82} fill="#FFB0C4" /></g>)}
        </g>
      ) : null}
      <g transform={`translate(0 ${-140}) scale(1 ${ojos})`} ><Cara t={t} x={0} y={-12} s={0.6} mx={mx} my={my} boca={boca} sep={78} /></g>
      {ceja !== 0 ? [-1, 1].map((l) => <path key={l} d={`M${l * 47 - 30} ${-196 - (l > 0 ? ceja * 22 : 0)} q30 ${-14} 60 ${l > 0 ? -ceja * 8 : 6}`} stroke="#3A2418" strokeWidth={10} fill="none" strokeLinecap="round" />) : null}
      {objI ? <g transform={`translate(${mI.x} ${mI.y})`}>{objI}</g> : null}
      {objD ? <g transform={`translate(${mD.x} ${mD.y})`}>{objD}</g> : null}
      {mano(mI, 'i')}{mano(mD, 'd', pulgarD)}
    </g>
  );
};

// Glóbulo rojo propio (sin filtro: el grupo que los contiene lleva zhVR)
const Glob: React.FC<{x: number; y: number; s?: number; r?: number}> = ({x, y, s = 1, r = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <ellipse rx={66} ry={42} fill="url(#zhRojo)" />
    <ellipse rx={32} ry={16} fill="#B01C32" opacity={0.7} />
    <path d="M-44 -16 Q-20 -34 12 -32" stroke="#FFC8D0" strokeWidth={7} fill="none" strokeLinecap="round" opacity={0.7} />
  </g>
);

// Rodaja de zanahoria vista de frente (corte): corteza, anillo y corazón
const Rodaja: React.FC<{x: number; y: number; r: number; brillo?: number}> = ({x, y, r, brillo = 0}) => (
  <g transform={`translate(${x} ${y})`}>
    <g filter="url(#zhVG)"><circle r={r} fill="url(#zhRodaja)" /></g>
    {Array.from({length: 24}, (_, i) => { const a = (i / 24) * Math.PI * 2; return <line key={i} x1={Math.cos(a) * r * 0.36} y1={Math.sin(a) * r * 0.36} x2={Math.cos(a) * r * 0.66} y2={Math.sin(a) * r * 0.66} stroke="#FFD890" strokeWidth={4} opacity={0.5} />; })}
    <circle r={r * 0.68} fill="none" stroke="#D86A14" strokeWidth={6} opacity={0.6} />
    {brillo > 0 ? <circle r={r * 1.25} fill="url(#zhHalo)" opacity={brillo} /> : null}
  </g>
);

// Plato visto desde arriba
const PlatoArriba: React.FC<{x: number; y: number; r: number; children?: React.ReactNode}> = ({x, y, r, children}) => (
  <g transform={`translate(${x} ${y})`}>
    <ellipse cx={14} cy={22} rx={r} ry={r} fill="#000" opacity={0.25} filter="url(#b22)" />
    <g filter="url(#vBola)"><circle r={r} fill="url(#zhPlato)" /></g>
    <circle r={r * 0.74} fill="none" stroke="#D8D0C2" strokeWidth={5} />
    {children}
  </g>
);

// Ensalada (arriba): hojas, zanahoria rallada y tomate
const Ensalada: React.FC<{t: number; r: number; sem?: number; mucha?: number}> = ({t, r, sem = 1, mucha = 0.5}) => (
  <g>
    <g filter="url(#vHoja)">{Array.from({length: 9}, (_, i) => { const a = rnd(i, sem) * 6.28, q = r * 0.5 * Math.sqrt(rnd(i, sem + 2)); return <path key={i} transform={`translate(${Math.cos(a) * q} ${Math.sin(a) * q}) rotate(${rnd(i, sem + 4) * 360})`} d="M0 -46 C30 -30 34 20 0 44 C-34 20 -30 -30 0 -46 Z" fill={i % 2 ? '#5DB24E' : '#3F8E3A'} />; })}</g>
    {Array.from({length: Math.round(18 + mucha * 30)}, (_, i) => { const a = rnd(i, sem + 9) * 6.28, q = r * 0.55 * Math.sqrt(rnd(i, sem + 11)); return <rect key={`z${i}`} x={-4} y={-22} width={8} height={44} rx={4} fill={i % 3 ? '#F58A22' : '#FFA444'} transform={`translate(${Math.cos(a) * q} ${Math.sin(a) * q}) rotate(${rnd(i, sem + 13) * 180 + Math.sin(t * 2 + i) * 4})`} />; })}
    <g filter="url(#vBola)">{[0, 1].map((i) => <circle key={i} cx={(i ? 1 : -1) * r * 0.32} cy={(i ? -1 : 1) * r * 0.25} r={r * 0.16} fill="url(#zhTom)" />)}</g>
  </g>
);

// Signo de interrogación grande
const Duda: React.FC<{x: number; y: number; s?: number; r?: number; c?: string; o?: number}> = ({x, y, s = 1, r = 0, c = '#FFE07A', o = 1}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} opacity={o}>
    <Txt x={0} y={40} s={130} c={c}>?</Txt>
  </g>
);

// Móvil de mensajería (no es Caluru)
const MovilMsg: React.FC<{x: number; y: number; s?: number; r?: number; children?: React.ReactNode}> = ({x, y, s = 1, r = 0, children}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <g filter="url(#zhVT)"><rect x={-170} y={-320} width={340} height={640} rx={48} fill="#1C2230" /></g>
    <rect x={-150} y={-296} width={300} height={592} rx={32} fill="#EAF4F2" />
    <rect x={-150} y={-296} width={300} height={80} rx={32} fill="#127A7A" />
    <circle cx={-100} cy={-256} r={22} fill="#FFD0A8" /><Txt x={-62} y={-244} s={30} c="#fff" a="start">Lucía</Txt>
    {children}
  </g>
);

// Calendario con hoja de semana
const Calendario: React.FC<{x: number; y: number; s?: number; sem: number; flip: number}> = ({x, y, s = 1, sem, flip}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <g filter="url(#zhVT)"><rect x={-130} y={-140} width={260} height={280} rx={24} fill="#FFF6E8" /></g>
    <rect x={-130} y={-140} width={260} height={74} rx={24} fill="#D8452A" />
    {[-70, 70].map((xx) => <rect key={xx} x={xx - 8} y={-160} width={16} height={44} rx={8} fill="#5A3A2A" />)}
    <Txt x={0} y={-88} s={42} c="#fff">SEMANA</Txt>
    <Txt x={0} y={70} s={150} c={TI}>{String(sem)}</Txt>
    {flip > 0 && flip < 1 ? <rect x={-130} y={-66} width={260} height={206 * (1 - flip)} rx={18} fill="#FFFDF6" stroke="#D8C8B0" strokeWidth={3} transform={`skewX(${-flip * 30})`} /> : null}
  </g>
);

// Sello redondo
const Sello: React.FC<{x: number; y: number; k: number; texto: string; c?: string; r?: number}> = ({x, y, k, texto, c = '#2E9A4A', r = -10}) => {
  if (k <= 0) return null;
  const sc = lerp(2.2, 1, easeOut(k));
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${sc})`} opacity={clamp(k * 3)}>
      <rect x={-texto.length * 19 - 30} y={-50} width={texto.length * 38 + 60} height={100} rx={24} fill="#fff" stroke={c} strokeWidth={10} opacity={0.95} />
      <Txt x={0} y={20} s={60} c={c}>{texto}</Txt>
    </g>
  );
};

// Palomita verde
const Check: React.FC<{x: number; y: number; k: number; s?: number}> = ({x, y, k, s = 1}) => k <= 0 ? null : (
  <g transform={`translate(${x} ${y}) scale(${back(k) * s})`}>
    <circle r={70} fill="#2E9A4A" filter="url(#vBola)" />
    <path d="M-34 0 L-8 26 L36 -24" stroke="#fff" strokeWidth={18} fill="none" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="120" strokeDashoffset={120 * (1 - clamp(k * 1.5))} />
  </g>
);

// Motas de luz que flotan (sin filtro)
const Motas: React.FC<{t: number; n?: number; x0?: number; x1?: number; y0?: number; y1?: number; c?: string; o?: number; sem?: number}> = ({t, n = 16, x0 = 0, x1 = 1080, y0 = 450, y1 = 1600, c = '#FFF2C8', o = 0.35, sem = 5}) => (
  <g>{Array.from({length: n}, (_, i) => <circle key={i} cx={x0 + rnd(i, sem) * (x1 - x0) + Math.sin(t * 0.8 + i) * 18} cy={y0 + ((rnd(i, sem + 1) * (y1 - y0) - t * (12 + rnd(i, sem + 2) * 20)) % (y1 - y0) + (y1 - y0)) % (y1 - y0)} r={3 + rnd(i, sem + 3) * 6} fill={c} opacity={o * (0.5 + rnd(i, sem + 4) * 0.5)} />)}</g>
);

// ═════════════ FONDOS ═════════════
// Pared turquesa con ventana de mañana, cortina, planta y mantel crema a cuadros (vista lateral)
const FMesa: React.FC<{t: number; mesa?: number}> = ({t, mesa = 1300}) => (
  <g>
    <defs><linearGradient id="zhCielo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFE7B8" /><stop offset="1" stopColor="#BCE8EE" /></linearGradient></defs>
    <rect x={-400} y={-400} width={1900} height={2800} fill="url(#zhPared)" />
    <g opacity={0.12} stroke="#BFF5EA" strokeWidth={3} fill="none">{Array.from({length: 40}, (_, i) => <rect key={i} x={-150 + (i % 10) * 140} y={900 + Math.floor(i / 10) * 100} width={140} height={100} />)}</g>
    <g transform={`translate(${-t * 6} 0)`}>
      <g filter="url(#b8)">
        <rect x={-60} y={340} width={460} height={600} rx={20} fill="url(#zhCielo)" />
        <circle cx={300} cy={460} r={70} fill="#FFF7D8" />
        <rect x={160} y={340} width={22} height={600} fill="#E8D8C0" /><rect x={-60} y={620} width={460} height={22} fill="#E8D8C0" />
      </g>
      <path d={`M380 320 C${420 + Math.sin(t * 1.3) * 18} 600 ${400 + Math.sin(t * 1.1) * 26} 800 ${440 + Math.sin(t * 1.5) * 20} 980 L520 980 C${500 + Math.sin(t * 1.2) * 16} 700 520 500 500 320 Z`} fill="#F2E2C8" opacity={0.85} />
      <rect x={-80} y={930} width={500} height={26} rx={8} fill="#E8D8C0" />
      <g filter="url(#vHoja)">{Array.from({length: 7}, (_, i) => <path key={i} transform={`translate(${260 + i * 8} 880) rotate(${-60 + i * 20 + Math.sin(t * 1.5 + i) * 4})`} d="M0 0 C-20 -40 -14 -90 0 -120 C14 -90 20 -40 0 0 Z" fill={i % 2 ? '#5DB24E' : '#3F8E3A'} />)}</g>
      <path d="M220 880 L320 880 L306 936 L234 936 Z" fill="#C8643A" />
    </g>
    <path d="M-60 340 L400 340 L1250 1700 L420 1700 Z" fill="url(#zhRayo)" opacity={0.55} />
    <Motas t={t} n={18} x0={0} x1={900} y0={420} y1={1300} />
    <rect x={-400} y={mesa} width={1900} height={1200} fill="url(#zhMantel)" />
    <g stroke="#E8873A" opacity={0.16} strokeWidth={14}>
      {Array.from({length: 15}, (_, i) => <line key={i} x1={540 + (i - 7) * 110} y1={mesa} x2={540 + (i - 7) * 260} y2={mesa + 700} />)}
      {Array.from({length: 6}, (_, i) => { const y = mesa + Math.pow((i + 1) / 6, 1.6) * 600; return <line key={`h${i}`} x1={-400} x2={1500} y1={y} y2={y} />; })}
    </g>
    <rect x={-400} y={mesa - 8} width={1900} height={30} fill="#FFF8E8" opacity={0.6} filter="url(#b8)" />
  </g>
);

// Mesa de madera desde arriba con luz de ventana y sombra del marco
const FMadera: React.FC<{t: number; tono?: number}> = ({t, tono = 0}) => (
  <g>
    <rect x={-400} y={-400} width={1900} height={2800} fill="url(#zhMadera)" />
    <rect x={-400} y={-400} width={1900} height={2800} fill="#fff" filter="url(#madera)" opacity={0.55} />
    {Array.from({length: 7}, (_, i) => <line key={i} x1={-400} x2={1500} y1={300 + i * 240} y2={300 + i * 240} stroke="#5A3416" strokeWidth={5} opacity={0.35} />)}
    <ellipse cx={300 + Math.sin(t * 0.4) * 20} cy={900} rx={700} ry={520} fill="#FFE8B8" opacity={0.28} filter="url(#b22)" />
    <g opacity={0.14} transform={`translate(${Math.sin(t * 0.5) * 12} 0) skewX(-14)`}><rect x={760} y={420} width={36} height={1300} fill="#2A1408" /><rect x={300} y={1080} width={900} height={36} fill="#2A1408" /></g>
    {tono > 0 ? <rect x={-400} y={-400} width={1900} height={2800} fill="#FFB060" opacity={tono * 0.2} /> : null}
    {Array.from({length: 10}, (_, i) => <ellipse key={i} cx={rnd(i, 61) * 1080} cy={500 + rnd(i, 62) * 1200} rx={5} ry={3} fill="#E8C890" opacity={0.6} />)}
  </g>
);

// Fondo turquesa profundo con anillos y motas
const FTurq: React.FC<{t: number}> = ({t}) => (
  <g>
    <rect x={-600} y={-600} width={2300} height={3200} fill="url(#zhTurq)" />
    {[0, 1, 2, 3, 4].map((i) => <circle key={i} cx={540} cy={1050} r={300 + i * 170 + ((t * 40) % 170)} fill="none" stroke="#7FF0E0" strokeWidth={4} opacity={0.08} />)}
    <Motas t={t} n={22} c="#BFFFF2" o={0.3} sem={12} />
    {Array.from({length: 6}, (_, i) => <circle key={`b${i}`} cx={rnd(i, 21) * 1080} cy={500 + rnd(i, 22) * 1100} r={60 + rnd(i, 23) * 60} fill="url(#zhHaloT)" opacity={0.35} />)}
  </g>
);

// Intestino por dentro: pliegues arriba, vellosidades abajo, vena turquesa que cruza arriba
const FIntest: React.FC<{t: number; luz?: number; abre?: number}> = ({t, luz = 1, abre = 0}) => (
  <g>
    <rect x={-600} y={-600} width={2300} height={3200} fill="url(#zhInt)" />
    <path d={`M-200 500 ${Array.from({length: 12}, (_, i) => `Q${-150 + i * 120} ${560 + Math.sin(t * 1.5 + i) * 14} ${-90 + i * 120} 500`).join(' ')} L1300 380 L-200 380 Z`} fill="#5A1A36" />
    <g>
      <rect x={-300} y={560} width={1700} height={150} fill="url(#zhVena)" />
      {Array.from({length: 8}, (_, i) => <path key={i} d={`M${((rnd(i, 3) * 1700 + t * 260) % 1700) - 300} ${600 + rnd(i, 4) * 70} h80`} stroke="#BFFFF2" strokeWidth={6} strokeLinecap="round" opacity={0.4} />)}
      {abre > 0 ? <ellipse cx={540} cy={635} rx={abre * 900} ry={abre * 900} fill="#0B5A60" /> : null}
    </g>
    <g filter="url(#zhVR)">
      {Array.from({length: 13}, (_, i) => { const x = -60 + i * 100, h = 300 + rnd(i, 5) * 200; return <rect key={i} x={x - 38} y={1720 - h} width={76} height={h + 60} rx={38} fill={i % 2 ? '#E07A92' : '#C85A76'} transform={`rotate(${Math.sin(t * 2 + i) * 5} ${x} 1720)`} />; })}
    </g>
    <Motas t={t} n={18} c="#FFD0DC" o={0.3} sem={31} />
    {luz < 1 ? <rect x={-600} y={-600} width={2300} height={3200} fill="#12020A" opacity={(1 - luz) * 0.55} /> : null}
  </g>
);

// Túnel de vaso sanguíneo, de lado
const FVena: React.FC<{t: number; vel: number}> = ({t, vel}) => (
  <g>
    <rect x={-600} y={-600} width={2300} height={3200} fill="#042028" />
    {Array.from({length: 14}, (_, i) => <circle key={i} cx={((rnd(i, 41) * 1500 - t * 30) % 1500 + 1500) % 1500 - 200} cy={450 + rnd(i, 42) * 150} r={40 + rnd(i, 43) * 40} fill="#0C4A52" opacity={0.7} />)}
    <path d={`M-300 620 ${Array.from({length: 9}, (_, i) => `Q${-200 + i * 200} ${590 + Math.sin(t * 2 + i) * 10} ${-100 + i * 200} 620`).join(' ')} L1500 1500 L-300 1500 Z`} fill="url(#zhVena)" />
    {Array.from({length: 14}, (_, i) => <path key={i} d={`M${((rnd(i, 44) * 1700 + vel) % 1700) - 300} ${680 + rnd(i, 45) * 760} h${60 + rnd(i, 46) * 90}`} stroke="#BFFFF2" strokeWidth={6} strokeLinecap="round" opacity={0.35} />)}
    <rect x={-300} y={1480} width={1800} height={900} fill="#06303A" />
    {Array.from({length: 10}, (_, i) => <ellipse key={`c${i}`} cx={-100 + i * 140} cy={1530} rx={60} ry={26} fill="#0E5A62" opacity={0.8} />)}
  </g>
);

// Piel en corte: superficie, dermis con vasos turquesa y grasa amarilla con células
const SUP = 660, DER = 820, GRA = 1180;
const FPiel: React.FC<{t: number; tinte?: number}> = ({t, tinte = 0}) => (
  <g>
    <rect x={-400} y={-400} width={1900} height={SUP + 400} fill="url(#zhCrema)" />
    <Motas t={t} n={10} y0={440} y1={SUP} c="#fff" o={0.5} />
    <path d={`M-400 ${SUP} ${Array.from({length: 20}, (_, i) => `Q${-370 + i * 100} ${SUP - 14} ${-320 + i * 100} ${SUP}`).join(' ')} L1600 ${DER} L-400 ${DER} Z`} fill="#F7D2B4" />
    {tinte > 0 ? <path d={`M-400 ${SUP} ${Array.from({length: 20}, (_, i) => `Q${-370 + i * 100} ${SUP - 14} ${-320 + i * 100} ${SUP}`).join(' ')} L1600 ${DER} L-400 ${DER} Z`} fill="#FF9A2E" opacity={tinte * 0.85} /> : null}
    <rect x={-400} y={DER} width={1900} height={GRA - DER} fill="#E9A4A4" />
    {Array.from({length: 3}, (_, i) => <path key={i} d={`M-300 ${DER + 90 + i * 110} C100 ${DER + 30 + i * 110 + Math.sin(t + i) * 10} 500 ${DER + 160 + i * 110} 1400 ${DER + 70 + i * 110}`} stroke="#1D8C8A" strokeWidth={34 - i * 6} fill="none" opacity={0.85} strokeLinecap="round" />)}
    <rect x={-400} y={GRA} width={1900} height={1200} fill="#F6D774" />
    <g filter="url(#zhVG)">{Array.from({length: 36}, (_, i) => <circle key={i} cx={-60 + (i % 9) * 150 + (Math.floor(i / 9) % 2) * 75} cy={GRA + 80 + Math.floor(i / 9) * 140} r={66} fill="url(#zhGrasaC)" />)}</g>
  </g>
);

// Fondo crema con trama de puntos y luz cálida
const FPuntos: React.FC<{t: number; tinte?: number}> = ({t, tinte = 0}) => (
  <g>
    <rect x={-400} y={-400} width={1900} height={2800} fill="url(#zhCrema)" />
    <g fill="#D87A2A" opacity={0.14}>{Array.from({length: 180}, (_, i) => <circle key={i} cx={-60 + (i % 15) * 84 + (Math.floor(i / 15) % 2) * 42} cy={420 + Math.floor(i / 15) * 110 + ((t * 18) % 110)} r={9} />)}</g>
    <ellipse cx={240} cy={520} rx={600} ry={460} fill="#FFF6E0" opacity={0.5} filter="url(#b22)" />
    {tinte > 0 ? <rect x={-400} y={-400} width={1900} height={2800} fill="#FF9030" opacity={tinte * 0.18} /> : null}
  </g>
);

// Pared de rueda de reconocimiento con líneas de altura
const FRueda: React.FC<{t: number}> = ({t}) => (
  <g>
    <rect x={-400} y={-400} width={1900} height={2800} fill="#1E3A44" />
    {Array.from({length: 9}, (_, i) => <g key={i}><line x1={-400} x2={1500} y1={560 + i * 110} y2={560 + i * 110} stroke="#BFE8E0" strokeWidth={4} opacity={0.35} /></g>)}
    <path d={`M540 300 L${180 + Math.sin(t) * 10} 1500 L${900 + Math.sin(t) * 10} 1500 Z`} fill="#FFF3C8" opacity={0.18} />
    <rect x={-400} y={1440} width={1900} height={900} fill="#13262E" />
  </g>
);

// Baño con azulejos turquesa y aro de luz de espejo
const FBano: React.FC<{t: number}> = ({t}) => (
  <g>
    <rect x={-400} y={-400} width={1900} height={2800} fill="#0E5A60" />
    <g stroke="#063A40" strokeWidth={6}>{Array.from({length: 10}, (_, i) => <line key={i} x1={-400} x2={1500} y1={400 + i * 150} y2={400 + i * 150} />)}{Array.from({length: 9}, (_, i) => <line key={`v${i}`} y1={-400} y2={2400} x1={i * 150} x2={i * 150} />)}</g>
    <g fill="#fff" opacity={0.1}>{Array.from({length: 30}, (_, i) => <rect key={i} x={(i % 6) * 150 + 18} y={420 + Math.floor(i / 6) * 300 + 18} width={40} height={14} rx={7} />)}</g>
    <circle cx={540} cy={1000} r={560} fill="url(#zhHaloF)" />
    <Motas t={t} n={12} c="#E8FFFF" o={0.25} sem={51} />
  </g>
);

// Cocina: modo noche (nevera abierta, luz fría) o cálida (lámpara ámbar, nevera cerrada)
const FCocina: React.FC<{t: number; calida: number; abierta?: number}> = ({t, calida, abierta = 1}) => (
  <g>
    <rect x={-400} y={-400} width={1900} height={2800} fill="url(#zhNoche)" />
    <rect x={-400} y={-400} width={1900} height={2800} fill="url(#zhCalida)" opacity={calida} />
    <g opacity={0.12} stroke={calida > 0.5 ? '#FFE0B0' : '#9FC8E8'} strokeWidth={3} fill="none">{Array.from({length: 30}, (_, i) => <rect key={i} x={380 + (i % 6) * 120} y={820 + Math.floor(i / 6) * 90} width={120} height={90} />)}</g>
    <g filter="url(#b8)">
      <rect x={720} y={420} width={300} height={300} rx={16} fill={calida > 0.5 ? '#2A1A30' : '#0A1424'} />
      <circle cx={900} cy={510} r={50} fill={calida > 0.5 ? '#FFE8B0' : '#F4F8FF'} opacity={0.9} />
      <rect x={860} y={420} width={14} height={300} fill="#3A3040" /><rect x={720} y={566} width={300} height={14} fill="#3A3040" />
    </g>
    <rect x={340} y={1300} width={1000} height={60} fill={calida > 0.5 ? '#C08048' : '#3A5068'} />
    <rect x={340} y={1360} width={1000} height={600} fill={calida > 0.5 ? '#7A4A28' : '#1A2A3A'} />
    <g filter="url(#zhVT)">
      <rect x={-120} y={380} width={440} height={1300} rx={30} fill={calida > 0.5 ? '#E8E0D4' : '#C8D4E0'} />
    </g>
    {abierta > 0 ? (
      <g>
        <rect x={-100} y={420} width={400} height={1220} rx={16} fill="url(#zhNevera)" />
        {[700, 960, 1220].map((y) => <rect key={y} x={-100} y={y} width={400} height={12} fill="#9AB8C8" />)}
        <g filter="url(#vBola)">
          <ellipse cx={40} cy={640} rx={90} ry={70} fill="#C8E080" /><path d="M-20 600 Q40 560 100 600" stroke="#8AA840" strokeWidth={6} fill="none" />
          <rect x={160} y={560} width={90} height={140} rx={16} fill="#FF9A2E" opacity={0.9} /><rect x={170} y={540} width={70} height={30} rx={8} fill="#E8E8E8" />
          {[0, 1, 2].map((i) => <rect key={i} x={-60 + i * 110} y={870} width={90} height={80} rx={12} fill={['#E8F0F4', '#D8E8F0', '#F0E8D8'][i]} />)}
          {[0, 1].map((i) => <rect key={`p${i}`} x={-40 + i * 160} y={1120} width={120} height={90} rx={14} fill="#B8D0E0" />)}
        </g>
        <path d="M300 420 L1100 1800 L-100 1800 Z" fill="#DFF4FF" opacity={0.16 * abierta * (1 - calida)} />
      </g>
    ) : (
      <g><rect x={270} y={700} width={20} height={260} rx={10} fill="#9A9080" /><rect x={-120} y={1000} width={440} height={8} fill="#B0A898" /></g>
    )}
    {calida > 0 ? (
      <g opacity={calida}>
        <line x1={640} y1={300} x2={640} y2={470} stroke="#2A1A10" strokeWidth={6} />
        <path d="M560 540 Q640 440 720 540 Z" fill="#E8A040" />
        <circle cx={640} cy={560} r={360} fill="url(#zhHalo)" />
        <path d="M560 540 L300 1400 L1000 1400 L720 540 Z" fill="#FFD890" opacity={0.12} />
      </g>
    ) : null}
    <Motas t={t} n={12} c={calida > 0.5 ? '#FFE8B8' : '#D8F0FF'} o={0.25} sem={71} />
  </g>
);

// Fondo de cierre: crema con rayos que giran despacio
const FCierre: React.FC<{t: number; luz?: number}> = ({t, luz = 0}) => (
  <g>
    <rect x={-400} y={-400} width={1900} height={2800} fill="url(#zhCrema)" />
    <g transform={`translate(540 1000) rotate(${t * 8})`} opacity={0.22 + luz * 0.15}>{Array.from({length: 16}, (_, i) => <path key={i} d="M0 0 L-90 -1500 L90 -1500 Z" fill={i % 2 ? '#FFB050' : '#FFF4DC'} transform={`rotate(${i * 22.5})`} />)}</g>
    <circle cx={540} cy={1000} r={520} fill="url(#zhHalo)" />
    <Motas t={t} n={16} c="#FFFFFF" o={0.4} sem={81} />
  </g>
);

// Objetos de la mesa del gancho, con ojitos
const Jugo: React.FC<{t: number; x: number; y: number; s?: number; dy?: number; mx?: number}> = ({t, x, y, s = 1, dy = 0, mx = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <Sombra x={0} y={4} rx={110} />
    <g transform={`translate(0 ${dy})`}>
      <rect x={-12} y={-380} width={22} height={200} rx={10} fill="#F4F4F4" transform="rotate(14 0 -280)" />
      <g filter="url(#vBola)"><path d="M-90 -300 L90 -300 L74 0 L-74 0 Z" fill="#FF8A1E" /></g>
      <ellipse cx={0} cy={-270} rx={84} ry={14} fill="#FFB050" />
      <path d="M-90 -300 L90 -300 L74 0 L-74 0 Z" fill="url(#zhVidrio)" />
      <circle cx={70} cy={-300} r={40} fill="#FFA444" stroke="#E8781A" strokeWidth={6} />
      <Cara t={t + 0.5} x={0} y={-160} s={0.3} mx={mx} my={-0.2} sep={80} />
    </g>
  </g>
);
const Frasco: React.FC<{t: number; x: number; y: number; s?: number; dy?: number; mx?: number}> = ({t, x, y, s = 1, dy = 0, mx = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <Sombra x={0} y={4} rx={130} />
    <g transform={`translate(0 ${dy})`}>
      <rect x={-110} y={-330} width={220} height={330} rx={40} fill="#DDF3EE" opacity={0.5} />
      <g filter="url(#zhVG)">{Array.from({length: 10}, (_, i) => <rect key={i} x={-22} y={-60} width={44} height={120} rx={22} fill={i % 2 ? '#F58A22' : '#FFA040'} transform={`translate(${-60 + (i % 4) * 40} ${-70 - Math.floor(i / 4) * 90}) rotate(${(rnd(i, 3) - 0.5) * 50})`} />)}</g>
      <rect x={-110} y={-330} width={220} height={330} rx={40} fill="url(#zhVidrio)" />
      <rect x={-96} y={-380} width={192} height={60} rx={16} fill="#2E7F86" filter="url(#zhVT)" />
      <Cara t={t + 1.2} x={0} y={-190} s={0.32} mx={mx} my={-0.2} sep={80} />
    </g>
  </g>
);

// e0 · «¿Tu piel puede volverse naranja por comer zanahorias?»
const EscGancho: React.FC<E> = ({t, d, c}) => {
  const tPi = c('piel'), tNa = c('naranja'), tZa = c('zanahorias');
  const B = t >= tNa;
  const quita = ease(prog(t, tPi, tPi + 0.35)), flash = golpe(t, tPi, 0.45);
  const salta = (k: number) => -Math.sin(prog(t, tZa + k * 0.07, tZa + 0.32 + k * 0.07) * Math.PI) * 70;
  const z = B ? lerp(1.3, 1.55, ease(prog(t, tNa, d))) : lerp(1.0, 1.07, ease(prog(t, 0, tNa)));
  const fy = B ? 1080 : 1010;
  const lupa = back(prog(t, tNa, tNa + 0.3));
  return (
    <g>
      <Defs2 />
      <Cam z={z} fx={540} fy={fy}>
        <FMesa t={t} />
        <circle cx={540} cy={1000} r={560} fill="url(#zhHalo)" opacity={0.55 + flash * 0.45} />
        <Mano t={t} x={540} y={1060} s={1.12} tinte={0.72 + flash * 0.28} />
        <Zana t={t} x={205} y={1000} s={0.68} r={-14} gafas={1} quita={quita} boca={t < tPi ? 'feliz' : 'o'} mx={0.8} my={0.2} brazos="arriba" sq={golpe(t, tPi, 0.3)} />
        <Frasco t={t} x={150} y={1470} s={0.72} dy={salta(0)} mx={0.6} />
        <Jugo t={t} x={860} y={1470} s={0.75} dy={salta(1)} mx={-0.6} />
        <g filter="url(#zhVG)">{Array.from({length: 9}, (_, i) => { const q = (t * 0.9 + i / 9) % 1; return <path key={i} d={GOTA} transform={`translate(${390 + rnd(i, 5) * 300} ${lerp(560, 1030, q)}) scale(${0.32 + rnd(i, 6) * 0.18})`} fill="url(#zhGota)" opacity={Math.sin(q * Math.PI)} />; })}</g>
        {lupa > 0 ? (
          <g transform={`translate(560 1080) scale(${lupa})`}>
            <clipPath id="zhLupa0"><circle r={180} /></clipPath>
            <g clipPath="url(#zhLupa0)">
              <rect x={-200} y={-200} width={400} height={120} fill="#FFA040" />
              <rect x={-200} y={-80} width={400} height={120} fill="#E9A4A4" />
              <path d="M-200 -20 C-60 -60 60 20 200 -30" stroke="#1D8C8A" strokeWidth={26} fill="none" />
              <rect x={-200} y={40} width={400} height={180} fill="#F6D774" />
              <GotasNube t={t} n={9} cx={0} cy={40} rx={150} ry={130} s={0.75} semilla={3} mx={0} my={-0.6} boca="risa" />
            </g>
            <circle r={180} fill="none" stroke="#2A2A30" strokeWidth={22} />
            <rect x={130} y={130} width={44} height={170} rx={20} fill="#5A3A22" transform="rotate(-45 130 130)" />
            <path d="M-120 -110 Q-60 -160 10 -158" stroke="#fff" strokeWidth={10} fill="none" opacity={0.6} strokeLinecap="round" />
          </g>
        ) : null}
      </Cam>
      {B ? <g transform={`translate(540 600) scale(${back(prog(t, tNa, tNa + 0.25))}) rotate(-4)`}><Txt x={0} y={0} s={130} c="#FFF4E0" w={900}>¿NARANJA?</Txt></g> : null}
      <Vin />
    </g>
  );
};

// curva del viaje (4 tramos cúbicos)
const VIAJE: [P, P, P, P][] = [
  [{x: 330, y: 720}, {x: 520, y: 560}, {x: 740, y: 560}, {x: 800, y: 700}],
  [{x: 800, y: 700}, {x: 860, y: 840}, {x: 420, y: 900}, {x: 300, y: 1080}],
  [{x: 300, y: 1080}, {x: 180, y: 1260}, {x: 640, y: 1300}, {x: 790, y: 1230}],
  [{x: 790, y: 1230}, {x: 940, y: 1160}, {x: 560, y: 1520}, {x: 430, y: 1440}],
];
const enViaje = (u: number): P => {
  const k = Math.min(3, Math.floor(clamp(u) * 4)), v = clamp(u) * 4 - k, [a, b, cc, e] = VIAJE[k], m = 1 - v;
  return {x: m * m * m * a.x + 3 * m * m * v * b.x + 3 * m * v * v * cc.x + v * v * v * e.x, y: m * m * m * a.y + 3 * m * m * v * b.y + 3 * m * v * v * cc.y + v * v * v * e.y};
};
const Estomago: React.FC<{t: number; x: number; y: number; s?: number}> = ({t, x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <g filter="url(#vBola)"><path d="M-30 -110 C-30 -60 -90 -40 -90 30 C-90 100 0 120 60 90 C120 60 110 -10 60 -20 C20 -30 10 -70 10 -110 Z" fill="#F08A9A" /></g>
    <Cara t={t + 2} x={0} y={20} s={0.28} boca="feliz" sep={80} />
  </g>
);

// e1 · «Verás adónde viaja el color de tu zanahoria.»
const EscMapa: React.FC<E> = ({t, d, c}) => {
  const tVi = c('viaja'), tCo = c('color');
  const B = t >= tCo;
  const u = ease(prog(t, tVi, d - 0.15)), p = enViaje(u);
  const z = B ? lerp(1.35, 1.5, ease(prog(t, tCo, d))) : lerp(1.02, 1.1, ease(prog(t, 0, tCo)));
  const fx = B ? 600 : 540, fy = B ? lerp(1220, 1330, ease(prog(t, tCo, d))) : 1010;
  const borde = ease(prog(t, tCo, tCo + 0.3));
  const parada = (i: number) => back(prog(t, 0.05 + i * 0.16, 0.3 + i * 0.16));
  const llega = (i: number) => golpe(t, tVi + (d - 0.15 - tVi) * ((i + 1) / 4) * 0.98, 0.35);
  return (
    <g>
      <Defs2 />
      <Cam z={z} fx={fx} fy={fy} rot={B ? -2 : 1}>
        <FMadera t={t} />
        <g filter="url(#zhVT)"><rect x={60} y={480} width={960} height={1120} rx={60} fill="#D9A066" /></g>
        <rect x={60} y={480} width={960} height={1120} rx={60} fill="#fff" filter="url(#madera)" opacity={0.35} />
        <path d={`M330 720 ${VIAJE.map(([, b, cc, e]) => `C${b.x} ${b.y} ${cc.x} ${cc.y} ${e.x} ${e.y}`).join(' ')}`} stroke="#7A4A22" strokeWidth={10} fill="none" strokeDasharray="4 26" strokeLinecap="round" opacity={0.8} />
        {Array.from({length: 80}, (_, i) => (i / 80 < u ? <circle key={i} cx={enViaje(i / 80).x} cy={enViaje(i / 80).y} r={11} fill={NA} /> : null))}
        <g transform={`translate(800 700) scale(${parada(0) * (1 + llega(0) * 0.15)})`}><PlatoArriba x={0} y={0} r={100}><Ensalada t={t} r={100} /></PlatoArriba></g>
        <g transform={`scale(1)`}>{parada(1) > 0 ? <Estomago t={t} x={300} y={1080} s={parada(1) * (1 + llega(1) * 0.15)} /> : null}</g>
        {parada(2) > 0 ? (
          <g transform={`translate(790 1230) scale(${parada(2) * (1 + llega(2) * 0.15)})`}>
            <path d="M-130 30 C-60 -40 60 40 130 -30" stroke="#0E6A6E" strokeWidth={86} fill="none" strokeLinecap="round" />
            <path d="M-130 30 C-60 -40 60 40 130 -30" stroke="#3FC2B0" strokeWidth={54} fill="none" strokeLinecap="round" />
            <g filter="url(#zhVR)">{[0, 1, 2].map((i) => <Glob key={i} x={-80 + ((t * 120 + i * 80) % 240) - 40} y={Math.sin(i) * 10} s={0.32} />)}</g>
          </g>
        ) : null}
        {parada(3) > 0 ? <Mano t={t} x={430} y={1440} s={0.3 * parada(3)} tinte={prog(u, 0.85, 1)} r={-10} /> : null}
        {[{x: 800, y: 700}, {x: 300, y: 1080}, {x: 790, y: 1230}, {x: 430, y: 1440}].map((q, i) => parada(i) > 0 ? (
          <g key={i} transform={`translate(${q.x + 95} ${q.y - 90}) scale(${parada(i)})`}><circle r={40} fill={u * 4 > i + 0.9 ? NA : '#FFF4E0'} filter="url(#vBola)" /><Txt x={0} y={16} s={46} c={TI}>{String(i + 1)}</Txt></g>
        ) : null)}
        <Zana t={t} x={220} y={800} s={0.62} r={-6} boca={B ? 'risa' : 'feliz'} mx={0.9} my={0.4} brazos="saluda" />
        {u > 0 && u < 1 ? <g><circle cx={p.x} cy={p.y} r={46} fill="url(#zhHalo)" /><Gota t={t} x={p.x} y={p.y - 10} s={0.8} boca="risa" mx={0.5} /></g> : null}
      </Cam>
      {borde > 0 ? <rect x={0} y={0} width={1080} height={1920} fill="none" stroke={NA} strokeWidth={70 * borde} opacity={0.8} /> : null}
      <Vin />
    </g>
  );
};

// e2 · «La zanahoria trae betacaroteno, su pigmento naranja.»
const EscRodaja: React.FC<E> = ({t, d, c}) => {
  const tZa = c('zanahoria'), tBe = c('betacaroteno'), tPi = c('pigmento'), tNa = c('naranja');
  const B = t >= tBe;
  const corte = prog(t, 0, 0.2), sale = back(prog(t, 0.05, 0.3));
  const brillo = golpe(t, tNa, 0.6);
  const salto = Math.sin(prog(t, tBe, tBe + 0.35) * Math.PI);
  const z = B ? lerp(1.55, 1.75, ease(prog(t, tBe, d))) : lerp(1.0, 1.06, prog(t, 0, tBe));
  const cae = easeIn(prog(t, d - 0.4, d));
  return (
    <g>
      <Defs2 />
      <Cam z={z} fx={B ? 600 : 540} fy={B ? 1040 : 1000}>
        <FTurq t={t} />
        <Sombra x={600} y={1400} rx={360} o={sale} />
        <g transform={`translate(600 1030) scale(${sale})`}>
          <Rodaja x={0} y={0} r={330} brillo={brillo} />
          <GotasNube t={t} n={B ? 16 : 12} cx={0} cy={0} rx={250} ry={250} s={B ? 0.8 : 0.9} semilla={7} salto={salto} boca={t >= tNa ? 'risa' : 'feliz'} mx={B ? 0 : -0.6} />
        </g>
        <Zana t={t} x={B ? 180 : 230} y={B ? 1150 : 1050} s={0.85} r={B ? -8 : 0} boca={t > tZa + 0.2 && t < tZa + 0.7 ? 'o' : 'risa'} brazos={t > tZa + 0.6 ? 'cintura' : 'arriba'} mx={0.9} sq={golpe(t, tZa, 0.3) + golpe(t, tNa, 0.3)} />
        {corte > 0 && corte < 1 ? <path d={`M${200} ${880 + corte * 380} L${560} ${780 + corte * 380}`} stroke="#fff" strokeWidth={14} strokeLinecap="round" opacity={1 - corte} /> : null}
        {Array.from({length: 6}, (_, i) => { const q = (t * 0.5 + i / 6) % 1; return <path key={i} d={GOTA} transform={`translate(${930 + Math.sin(i) * 40} ${lerp(1500, 600, q)}) scale(0.25)`} fill="url(#zhGota)" opacity={0.5 * Math.sin(q * Math.PI)} />; })}
        {cae > 0 ? <Gota t={t} x={720} y={lerp(1100, 1900, cae)} s={1.1} boca="o" my={1} /> : null}
      </Cam>
      {B ? <Rot x={540} y={1470} ax={620} ay={1170} k={prog(t, tBe, tBe + 0.25)}>BETACAROTENO</Rot> : null}
      {t > tPi ? <g transform={`translate(540 560) scale(${back(prog(t, tPi, tPi + 0.25))})`}><rect x={-330} y={-64} width={660} height={100} rx={50} fill={NA} /><Txt x={0} y={10} s={58} c="#fff">pigmento naranja</Txt></g> : null}
      <Vin />
    </g>
  );
};

// Puerta del intestino (abre 0→1)
const Puerta: React.FC<{x: number; y: number; abre: number; tiembla?: number; t: number}> = ({x, y, abre, tiembla = 0, t}) => (
  <g transform={`translate(${x + Math.sin(t * 50) * 5 * tiembla} ${y})`}>
    <path d="M-100 130 L-100 -60 A100 100 0 0 1 100 -60 L100 130 Z" fill="#5A1A30" />
    <path d="M-76 130 L-76 -50 A76 76 0 0 1 76 -50 L76 130 Z" fill="#1A0610" />
    <circle cx={0} cy={20} r={90 * abre} fill="url(#zhHalo)" />
    <g transform={`translate(-76 0) scale(${1 - abre * 0.85} 1)`}>
      <g filter="url(#vDuro)"><path d="M0 130 L0 -50 A76 76 0 0 1 152 -50 L152 130 Z" fill="#A8683A" /></g>
      <path d="M40 -60 L40 120 M76 -80 L76 120 M112 -60 L112 120" stroke="#7A4420" strokeWidth={5} opacity={0.5} />
      <circle cx={130} cy={40} r={10} fill="#E8C060" />
    </g>
  </g>
);

// e3 · «Con un poco de grasa en el plato, entra mucho mejor.»
const EscAceite: React.FC<E> = ({t, d, c}) => {
  const tGr = c('grasa'), tEn = c('entra'), tMe = c('mejor');
  const B = t >= tEn;
  const chorro = prog(t, tGr - 0.1, tGr + 0.15) * (1 - prog(t, tGr + 0.7, tGr + 0.9));
  const abre = back(prog(t, tMe - 0.15, tMe + 0.15));
  const pasa = ease(prog(t, tMe, d));
  const z = B ? lerp(1.45, 1.6, prog(t, tEn, d)) : lerp(1.0, 1.05, prog(t, 0, tEn));
  const aceiteY = lerp(640, 820, easeOut(prog(t, tGr + 0.1, tGr + 0.4)));
  return (
    <g>
      <Defs2 />
      <Cam z={z} fx={B ? 760 : 540} fy={B ? 1080 : 990}>
        <FMadera t={t} tono={0.3} />
        <PlatoArriba x={280} y={820} r={200}><Ensalada t={t} r={200} sem={3} mucha={0.6} /></PlatoArriba>
        <PlatoArriba x={800} y={820} r={200}><Ensalada t={t} r={200} sem={5} mucha={0.6} />{chorro > 0 || t > tGr ? <ellipse cx={0} cy={0} rx={120 * prog(t, tGr, tGr + 0.5)} ry={90 * prog(t, tGr, tGr + 0.5)} fill="#F0CC3A" opacity={0.45} /> : null}</PlatoArriba>
        <g opacity={B ? 0 : 1} transform={`translate(960 ${lerp(470, 560, ease(prog(t, tGr - 0.4, tGr - 0.1)))}) rotate(${lerp(10, -50, ease(prog(t, tGr - 0.3, tGr)))})`}>
          <g filter="url(#vBola)"><rect x={-50} y={-60} width={100} height={200} rx={30} fill="#B8A020" opacity={0.9} /><rect x={-18} y={-120} width={36} height={70} rx={10} fill="#7A6A10" /></g>
          <rect x={-50} y={-10} width={100} height={70} fill="#F4EAD0" /><Txt x={0} y={36} s={30} c="#5A4A10">OLIVA</Txt>
        </g>
        {chorro > 0 ? <path d={`M890 600 Q840 ${640 + chorro * 60} 810 ${600 + chorro * 220}`} stroke="#F0CC3A" strokeWidth={22 * chorro} fill="none" strokeLinecap="round" /> : null}
        <rect x={-300} y={1130} width={1700} height={700} fill="#C85A76" />
        <rect x={-300} y={1420} width={1700} height={400} fill="#8E2E4E" />
        <g filter="url(#zhVR)">{Array.from({length: 12}, (_, i) => { const x = -40 + i * 100, h = 150 + rnd(i, 7) * 120; return <rect key={i} x={x - 34} y={1720 - h} width={68} height={h + 60} rx={34} fill={i % 2 ? '#E07A92' : '#C85A76'} transform={`rotate(${Math.sin(t * 2 + i) * 5} ${x} 1720)`} />; })}</g>
        <path d={`M-300 1130 ${Array.from({length: 18}, (_, i) => `Q${-250 + i * 100} ${1110 + Math.sin(t * 2 + i) * 8} ${-200 + i * 100} 1130`).join(' ')}`} stroke="#E07A92" strokeWidth={16} fill="none" />
        <Puerta x={280} y={1280} abre={0} tiembla={golpe(t, 0.4, 0.3) + golpe(t, 1.3, 0.3)} t={t} />
        <Puerta x={800} y={1280} abre={abre} t={t} />
        {[0, 1, 2, 3].map((i) => <Gota key={`l${i}`} t={t} fase={i} x={130 + i * 100} y={1060 + (i % 2) * 20} s={0.85} boca="triste" mx={0.3 * (i < 2 ? 1 : -1)} my={1} brazos={i === 1 ? 1 : 0} />)}
        {[0, 1, 2, 3].map((i) => { const q = clamp(pasa * 1.6 - i * 0.2); return <Gota key={`r${i}`} t={t} fase={i + 2} x={lerp(650 + i * 100, 800, q)} y={lerp(1060 + (i % 2) * 20, 1320, q)} s={0.85 * (1 - q * 0.6)} o={1 - prog(q, 0.8, 1)} boca={t > tMe ? 'risa' : 'feliz'} mx={i < 2 ? 0.7 : -0.7} my={0.4} brazos={1} />; })}
        {t > tGr ? <g transform={`translate(${lerp(800, 720, pasa)} ${lerp(aceiteY, 1180, ease(prog(t, tGr + 0.5, tMe)))})`}><g filter="url(#zhVG)"><path d={GOTA} fill="url(#zhAceite)" transform="scale(1.1)" /></g><Cara t={t} x={0} y={16} s={0.24} boca="risa" sep={78} mx={-0.5} my={0.5} /></g> : null}
      </Cam>
      {!B ? <g>
        {[{x: 280, s: 'SIN aceite', c: '#7A8A90'}, {x: 800, s: 'CON aceite', c: '#C9A010'}].map((q) => <g key={q.x} transform={`translate(${q.x} 520)`}><rect x={-170} y={-50} width={340} height={84} rx={42} fill={q.c} /><Txt x={0} y={10} s={46} c="#fff">{q.s}</Txt></g>)}
      </g> : <g transform={`translate(540 520) scale(${back(prog(t, tMe, tMe + 0.25))})`}><rect x={-220} y={-56} width={440} height={96} rx={48} fill="#2E9A4A" /><Txt x={0} y={12} s={56} c="#fff">¡entra!</Txt></g>}
      <Fuente x={540} y={1490} texto="Brown 2004 · ensaladas" k={prog(t, 0.2, 0.5)} />
      <Vin />
    </g>
  );
};

// e4 · «Pero ¿adónde van después? Ahí viene lo raro.»
const EscRaro: React.FC<E> = ({t, d, c}) => {
  const tAd = c('adónde'), tAh = c('Ahí'), tRa = c('raro');
  const B = t >= tAh;
  const gira = t >= tRa;
  const abre = easeIn(prog(t, d - 0.3, d));
  const z = B ? lerp(1.3, 1.45, ease(prog(t, tAh, d))) : 1.0;
  const fx = B ? 540 : lerp(500, 580, ease(prog(t, 0, tAh)));
  const G6 = [{x: 220, y: 1000}, {x: 400, y: 1130}, {x: 560, y: 960}, {x: 720, y: 1140}, {x: 880, y: 1010}, {x: 340, y: 860}];
  return (
    <g>
      <Defs2 />
      <Cam z={z} fx={fx} fy={B ? 1030 : 980}>
        <FIntest t={t} luz={B ? 0.55 : 1} abre={abre} />
        <g transform={`translate(860 820) rotate(${Math.sin(t * 3) * 4})`}>
          <rect x={-14} y={0} width={28} height={260} fill="#5A3A2A" />
          <g filter="url(#vDuro)"><path d="M-90 40 L-90 -40 L0 -40 L0 -90 L90 0 L0 90 L0 40 Z" fill="#FFD040" transform="rotate(-90)" /></g>
          <Txt x={0} y={30} s={64} c={TI}>?</Txt>
        </g>
        {G6.map((g, i) => {
          const pop = gira ? back(prog(t, tRa, tRa + 0.2)) : 0;
          return (
            <g key={i}>
              <Gota t={t} fase={i * 1.1} x={g.x + Math.sin(t * 1.5 + i) * 14} y={g.y + Math.cos(t * 1.8 + i) * 16} s={1.2 + pop * 0.25} boca={gira ? 'o' : 'feliz'} mx={gira ? 0 : (540 - g.x) / 600} my={gira ? 0 : -1} brazos={gira ? 1 : 0} />
              <Duda x={g.x + 10} y={g.y - 130 + Math.sin(t * 3 + i) * 8} s={back(prog(t, tAd + i * 0.08, tAd + 0.25 + i * 0.08)) * 0.6 * (gira ? 0 : 1)} r={(i % 2 ? 1 : -1) * 12} />
            </g>
          );
        })}
      </Cam>
      {gira ? <rect x={0} y={0} width={1080} height={1920} fill="#fff" opacity={golpe(t, tRa, 0.25) * 0.35} /> : null}
      <Vin />
    </g>
  );
};

// e5 · «Viajan por la sangre y se guardan bajo la piel.»
const EscSangre: React.FC<E> = ({t, d, c}) => {
  const tSa = c('sangre'), tGu = c('guardan'), tPi = c('piel');
  const B = t >= tGu;
  const off = 300 * t + 900 * Math.max(0, t - tSa);
  if (!B) {
    return (
      <g>
        <Defs2 />
        <Cam z={lerp(1.05, 1.15, prog(t, 0, tGu))} fx={540} fy={1060} rot={-3}>
          <FVena t={t} vel={off * 1.4} />
          {Array.from({length: 8}, (_, i) => {
            const x = ((i * 230 + off) % 1840) - 380, y = 760 + (i % 3) * 230 + Math.sin(t * 4 + i) * 12;
            return (
              <g key={i}>
                <g filter="url(#zhVR)"><Glob x={x} y={y} s={1.7} r={Math.sin(t * 3 + i) * 8} /></g>
                {i % 4 !== 3 ? <Gota t={t} fase={i} x={x - 6} y={y - 105} s={1.2} boca={t > tSa ? 'risa' : 'feliz'} mx={1} my={0} brazos={t > tSa ? 1 : 0.4} r={-10} /> : null}
              </g>
            );
          })}
          {t > tSa ? Array.from({length: 6}, (_, i) => <path key={i} d={`M${200 + i * 140} ${700 + rnd(i, 9) * 700} h-160`} stroke="#fff" strokeWidth={8} opacity={0.5 * golpe(t, tSa + i * 0.05, 0.5)} strokeLinecap="round" />) : null}
        </Cam>
        <Vin />
      </g>
    );
  }
  const luz = golpe(t, tPi, 0.5);
  return (
    <g>
      <Defs2 />
      <Cam z={lerp(1.5, 1.6, prog(t, tGu, d))} fx={540} fy={lerp(1330, 1290, prog(t, tGu, d))}>
        <FPiel t={t} />
        {luz > 0 ? <rect x={-400} y={SUP - 30} width={1900} height={DER - SUP + 30} fill="#FFF4C0" opacity={luz * 0.6} /> : null}
        <path d="M-300 1060 C100 1040 260 1120 360 1180" stroke="#1D8C8A" strokeWidth={60} fill="none" strokeLinecap="round" />
        {[{x: 250, y: 1250}, {x: 400, y: 1330}, {x: 550, y: 1260}, {x: 700, y: 1340}, {x: 850, y: 1270}, {x: 320, y: 1440}].map((g, i) => {
          const q = ease(prog(t, tGu - 0.1 + i * 0.06, tGu + 0.2 + i * 0.06));
          return <Gota key={i} t={t} fase={i} x={lerp(200, g.x, q)} y={lerp(1120, g.y, q)} s={0.8} r={q * -70} boca={t < tGu + 0.5 ? 'o' : 'feliz'} mx={0} my={-0.5} manta={q > 0.9 ? ['#2E7F86', '#4FA046', '#D8452A'][i % 3] : undefined} />;
        })}
      </Cam>
      <Rot x={300} y={1500} ax={420} ay={1350} k={prog(t, tGu + 0.15, tGu + 0.4)}>GRASA</Rot>
      <Vin />
    </g>
  );
};

// Montoncito de zanahorias que crece
const Monton: React.FC<{x: number; y: number; n: number; s?: number}> = ({x, y, n, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <g filter="url(#zhVG)">{Array.from({length: n}, (_, i) => { const fila = Math.floor(Math.sqrt(i * 2)); return <path key={i} d="M-60 -14 Q-60 0 -50 10 L60 4 Q70 0 60 -6 L-50 -18 Z" fill={i % 2 ? '#F58A22' : '#FFA040'} transform={`translate(${(rnd(i, 4) - 0.5) * 120} ${-fila * 26}) rotate(${(rnd(i, 5) - 0.5) * 30})`} />; })}</g>
  </g>
);

// e6 · «Con muchísima durante semanas, la piel se tiñe de naranja.»
const EscSemanas: React.FC<E> = ({t, d, c}) => {
  const tMu = c('muchísima'), tSe = c('semanas'), tLa = c('la'), tTi = c('tiñe'), tNa = c('naranja');
  const B = t >= tLa;
  const pag = prog(t, tSe, tSe + 0.6) * 3, sem = 1 + Math.min(3, Math.floor(pag + 0.0001)), flip = pag % 1;
  const sube = prog(t, tSe, tTi + 0.2);
  const tinte = ease(prog(t, tTi, tNa + 0.2));
  const n = Math.round(lerp(3, 18, prog(t, tMu, tSe + 0.6)));
  const z = B ? lerp(1.4, 1.55, ease(prog(t, tLa, d))) : lerp(1.0, 1.05, prog(t, 0, tLa));
  return (
    <g>
      <Defs2 />
      <Cam z={z} fx={B ? 500 : 540} fy={B ? 860 : 1010}>
        <FPiel t={t} tinte={tinte} />
        {Array.from({length: 12}, (_, i) => {
          const q = ease(clamp(sube * 1.35 - i * 0.03));
          const x0 = 60 + i * 85, y0 = GRA + 110 + (i % 3) * 120;
          const yv = q < 0.5 ? lerp(y0, DER + 150, q * 2) : lerp(DER + 150, SUP + 80, (q - 0.5) * 2);
          return <Gota key={i} t={t} fase={i} x={x0 + Math.sin(t * 2 + i) * 10} y={yv} s={0.75} boca={t > tNa ? 'risa' : 'feliz'} my={-1} />;
        })}
        <Monton x={640} y={SUP - 4} n={n} s={1.1} />
        <Calendario x={850} y={560} s={0.8} sem={sem} flip={flip} />
        <Zana t={t} x={80} y={600} s={0.6} r={24} boca={t > tNa ? 'o' : 'feliz'} mx={1} my={0.3} brazos={t > tTi ? 'arriba' : 'nada'} sudor={prog(t, tTi, tNa)} />
        {tinte > 0 ? <rect x={-400} y={SUP - 20} width={1900} height={40} fill="#FFD890" opacity={golpe(t, tNa, 0.5) * 0.8} /> : null}
      </Cam>
      <Vin />
    </g>
  );
};


// e7 · «¿Dónde primero? En las palmas, donde la piel es más gruesa.»
const EscPalmas: React.FC<E> = ({t, d, c}) => {
  const tDo = c('Dónde'), tPa = c('palmas'), tGr = c('gruesa');
  const B = t >= tPa;
  const tinte = B ? ease(prog(t, tPa, tPa + 0.2)) : 0.05;
  const lupa = easeOut(prog(t, tPa + 0.2, tPa + 0.55));
  const regla = back(prog(t, tGr, tGr + 0.25));
  const z = B ? lerp(1.2, 1.32, ease(prog(t, tPa, d))) : lerp(1.0, 1.06, prog(t, 0, tPa));
  const lx = lerp(900, 330, lupa);
  return (
    <g>
      <Defs2 />
      <Cam z={z} fx={B ? 480 : 540} fy={B ? 1080 : 1000}>
        <FPuntos t={t} tinte={tinte} />
        <circle cx={300} cy={1020} r={420} fill="url(#zhHalo)" opacity={0.5 + golpe(t, tPa, 0.5) * 0.5} />
        <Mano t={t} x={300} y={1120} s={0.82} r={-8} lado={-1} tinte={tinte} fase={1} />
        <Mano t={t} x={790} y={1120} s={0.82} r={8} tinte={tinte} />
        {!B ? [0, 1].map((i) => <Duda key={i} x={300 + i * 490} y={560 + Math.sin(t * 4 + i) * 10} s={back(prog(t, tDo + i * 0.15, tDo + 0.3 + i * 0.15)) * 0.8} r={i ? 12 : -12} />) : null}
        <Zana t={t} x={545} y={1250} s={0.42} boca={B ? 'o' : 'feliz'} mx={B ? -1 : 0} my={-0.5} brazos={B ? 'arriba' : 'cintura'} sq={golpe(t, tPa, 0.3)} />
        {lupa > 0 ? (
          <g transform={`translate(${lx} 1130)`}>
            <clipPath id="zhLupa7"><circle r={190} /></clipPath>
            <g clipPath="url(#zhLupa7)">
              <rect x={-200} y={-200} width={400} height={400} fill="#E9A4A4" />
              <rect x={-200} y={-200} width={400} height={250} fill="#FFB060" />
              <path d="M-200 -200 h400" stroke="#FFE0B0" strokeWidth={20} />
              <path d="M-200 110 C-60 80 60 140 200 100" stroke="#1D8C8A" strokeWidth={24} fill="none" />
              <GotasNube t={t} n={10} cx={-20} cy={-80} rx={150} ry={100} s={0.7} semilla={11} boca="risa" />
            </g>
            <circle r={190} fill="none" stroke="#2A2A30" strokeWidth={22} />
            <rect x={135} y={135} width={46} height={180} rx={20} fill="#5A3A22" transform="rotate(-45 135 135)" />
            {regla > 0 ? (
              <g transform={`translate(150 -75) scale(1 ${regla})`}>
                <rect x={-18} y={-125} width={36} height={250} rx={8} fill="#FFE040" />
                {Array.from({length: 6}, (_, i) => <line key={i} x1={-18} x2={4} y1={-110 + i * 44} y2={-110 + i * 44} stroke={TI} strokeWidth={5} />)}
              </g>
            ) : null}
          </g>
        ) : null}
      </Cam>
      {B ? <g transform={`translate(540 560) scale(${back(prog(t, tPa, tPa + 0.25))})`}><rect x={-300} y={-66} width={600} height={104} rx={52} fill={NA} /><Txt x={0} y={12} s={60} c="#fff">¡LAS PALMAS!</Txt></g> : null}
      {regla > 0 ? <Rot x={540} y={1530} ax={480} ay={1100} k={regla}>más gruesa</Rot> : null}
      <Vin />
    </g>
  );
};

// e8 · «¿Seguro que es la zanahoria? Pista: el blanco de los ojos sigue blanco.»
const EscOjos: React.FC<E> = ({t, d, c}) => {
  const tZa = c('zanahoria'), tPi = c('Pista'), tBl = c('blanco'), tSi = c('sigue'), tBl2 = c('blanco', 1);
  const fase = t < tPi ? 0 : t < tSi ? 1 : 2;
  if (fase === 0) {
    return (
      <g>
        <Defs2 />
        <Cam z={lerp(1.0, 1.12, ease(prog(t, 0, tPi)))} fx={540} fy={1000}>
          <FRueda t={t} />
          {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => <Txt key={i} x={60} y={570 + i * 110} s={42} c="#BFE8E0" a="start" o={0.5}>{String(190 - i * 10)}</Txt>)}
          <Sombra x={460} y={1450} rx={200} />
          <Zana t={t} x={460} y={1120} s={0.95} boca={t > tZa ? 'o' : 'feliz'} mx={0.5} my={0} sudor={prog(t, tZa, tZa + 0.3)} brazos="nada" sq={golpe(t, tZa, 0.3)} />
          <g transform="translate(460 1320)"><rect x={-130} y={-50} width={260} height={100} rx={12} fill="#14262E" /><Txt x={0} y={18} s={52} c="#fff">Nº 1</Txt></g>
          <g transform={`translate(800 1130) scale(${back(prog(t, 0.2, 0.45))})`} opacity={0.85}>
            <path d="M-110 300 C-120 100 -90 -60 0 -80 C90 -60 120 100 110 300 Z" fill="#0A161C" />
            <circle cy={-160} r={95} fill="#0A161C" />
            <Txt x={0} y={-120} s={120} c="#5FD0C0">?</Txt>
          </g>
          {[0, 1].map((i) => <Duda key={i} x={300 + i * 330} y={620 + Math.sin(t * 5 + i) * 10} s={back(prog(t, tZa + i * 0.1, tZa + 0.25 + i * 0.1)) * 0.7} r={i ? 14 : -14} />)}
        </Cam>
        <rect x={0} y={0} width={1080} height={1920} fill="#fff" opacity={golpe(t, tZa, 0.2) * 0.25} />
        <Vin />
      </g>
    );
  }
  if (fase === 1) {
    const brilla = golpe(t, tBl, 0.6);
    return (
      <g>
        <Defs2 />
        <Cam z={lerp(1.0, 1.08, ease(prog(t, tPi, tSi)))} fx={540} fy={1000}>
          <FBano t={t} />
          <Persona t={t} x={540} y={1390} s={2.4} tinte={0.65} mI={{x: -170, y: 420}} mD={{x: 170, y: 420}} boca="feliz" mx={Math.sin(t * 2) * 0.6} ojos={1 + golpe(t, tBl, 0.3) * 0.2} />
          {brilla > 0 ? [-1, 1].map((l) => <circle key={l} cx={540 + l * 112} cy={1390 - 152 * 2.4} r={60 + brilla * 40} fill="none" stroke="#FFFFFF" strokeWidth={14} opacity={brilla} />) : null}
        </Cam>
        <g transform={`translate(540 560) scale(${back(prog(t, tPi, tPi + 0.25))})`}><rect x={-170} y={-64} width={340} height={100} rx={50} fill="#2E7F86" /><Txt x={0} y={10} s={60} c="#fff">PISTA</Txt></g>
        {t > tBl ? <Rot x={540} y={1480} ax={652} ay={1035} k={prog(t, tBl, tBl + 0.2)}>blanco</Rot> : null}
        <Vin />
      </g>
    );
  }
  return (
    <g>
      <Defs2 />
      <Cam z={lerp(1.08, 1.0, ease(prog(t, tSi, d)))} fx={540} fy={1000}>
        <FBano t={t} />
        <Persona t={t} x={330} y={1430} s={1.35} tinte={0.65} mI={{x: -160, y: 380}} mD={{x: 160, y: 380}} boca="risa" mx={0.7} />
        <Mano t={t} x={800} y={1180} s={0.5} r={10} tinte={0.85} />
        <Check x={790} y={760} k={prog(t, tBl2 - 0.1, tBl2 + 0.2)} s={1.1} />
        <Zana t={t} x={700} y={1430} s={0.45} brazos="lupa" boca="feliz" mx={-1} my={-0.5} r={-8} />
      </Cam>
      <g transform="translate(400 560)"><rect x={-360} y={-60} width={720} height={96} rx={48} fill="#14262E" opacity={0.85} /><Txt x={0} y={10} s={46} c="#FFE07A">¿ojos amarillos? al médico</Txt></g>
      <Vin />
    </g>
  );
};

// e9 · «Es inofensivo: al comer menos, el color se va.»
const EscSeVa: React.FC<E> = ({t, d, c}) => {
  const tIn = c('inofensivo'), tCm = c('comer'), tMe = c('menos'), tCo = c('color'), tVa = c('va');
  const B = t >= tCm;
  const aclara = ease(prog(t, tCo - 0.1, d - 0.1));
  const n = Math.round(lerp(6, 1, ease(prog(t, tMe - 0.1, tMe + 0.3))));
  const z = B ? lerp(1.35, 1.45, prog(t, tCm, d)) : lerp(1.0, 1.05, prog(t, 0, tCm));
  return (
    <g>
      <Defs2 />
      <Cam z={z} fx={B ? 680 : 540} fy={B ? 1110 : 1010}>
        <FMadera t={t} tono={0.2} />
        <Mano t={t} x={280} y={1080} s={0.62} r={-6} lado={-1} tinte={0.85} manga="#8A5228" />
        <Mano t={t} x={800} y={1080} s={0.62} r={6} tinte={0.85 * (1 - aclara)} manga="#8A5228" />
        <PlatoArriba x={540} y={1420} r={140}>
          <g filter="url(#zhVG)">{Array.from({length: n}, (_, i) => <rect key={i} x={-12} y={-80} width={24} height={160} rx={12} fill={i % 2 ? '#F58A22' : '#FFA040'} transform={`translate(${(i - (n - 1) / 2) * 32} 0) rotate(${(i - 2) * 6})`} />)}</g>
        </PlatoArriba>
        {Array.from({length: 6}, (_, i) => {
          const q = ease(clamp(prog(t, tCo, d) * 1.5 - i * 0.1));
          return <Gota key={i} t={t} fase={i} x={lerp(720 + (i % 3) * 60, 1150, q)} y={lerp(1050 + Math.floor(i / 3) * 90, 720 + i * 30, q)} s={0.7} o={B ? 1 : 0} boca="risa" mx={1} brazos={q > 0 ? 1 : 0} />;
        })}
        <Zana t={t} x={540} y={800} s={0.5} boca={t > tVa ? 'risa' : 'feliz'} sudor={prog(t, tIn, tIn + 0.3)} brazos={t > tVa ? 'saluda' : 'cintura'} mx={0.6} />
      </Cam>
      <Sello x={540} y={560} k={prog(t, tIn, tIn + 0.25)} texto="INOFENSIVO" />
      <Vin />
    </g>
  );
};

// Zanahoria grande en horizontal (para morder), con mordisco
const ZanaH: React.FC<{len?: number}> = ({len = 400}) => (
  <g>
    <g filter="url(#vHoja)">{[-20, 0, 20].map((a, i) => <path key={i} transform={`translate(${len / 2} 0) rotate(${70 + a})`} d="M0 0 C-16 -40 -12 -90 0 -120 C12 -90 16 -40 0 0 Z" fill={i === 1 ? '#5DB24E' : '#3F8E3A'} />)}</g>
    <g filter="url(#zhVZ)"><path d={`M${len / 2} -42 Q${len / 2 + 10} 0 ${len / 2} 42 L${-len / 2 + 30} 14 Q${-len / 2} 0 ${-len / 2 + 30} -14 Z`} fill="url(#zhZ)" /></g>
    <circle cx={-len / 2 + 30} cy={-10} r={26} fill="#FFE0A0" opacity={0.0} />
  </g>
);

// e10 · «Mándaselo a quien come zanahorias como un conejo.»
const EscConejo: React.FC<E> = ({t, d, c}) => {
  const tMa = c('Mándaselo'), tZa = c('zanahorias'), tCj = c('conejo');
  const B = t >= tZa;
  const vuela = easeOut(prog(t, tMa, tMa + 0.5));
  const orejas = B ? 1 : 0.9, mast = t > tCj ? 1 : 0.4;
  const zan = <g transform="translate(110 -10)"><ZanaH len={420} /></g>;
  const amigo = <Persona t={t} x={700} y={1260} s={0.95} camisa="#D8452A" orejas={orejas} tinte={0.55} boca="risa" mx={-0.4} mI={{x: -120, y: -70}} mD={{x: 170, y: -80}} objI={zan} mastica={mast} />;
  return (
    <g>
      <Defs2 />
      <Cam z={B ? lerp(1.45, 1.55, prog(t, tZa, d)) : lerp(1.0, 1.05, prog(t, 0, tZa))} fx={B ? 640 : 540} fy={B ? 1050 : 1000} rot={B ? 2 : 0}>
        <FCocina t={t} calida={1} abierta={0} />
        <g filter="url(#vBola)"><rect x={860} y={1180} width={120} height={150} rx={18} fill="#FF8A1E" /><path d="M380 1300 L520 1300 L500 1180 L400 1180 Z" fill="#F2E2C8" /></g>
        {[0, 1, 2].map((i) => <rect key={i} x={410 + i * 26} y={1140 - i * 6} width={20} height={70} rx={10} fill="#F58A22" transform={`rotate(${(i - 1) * 14} ${420 + i * 26} 1200)`} />)}
        {amigo}
        {Array.from({length: 8}, (_, i) => { const q = ((t * 2.2 + i / 8) % 1); return <rect key={i} x={0} y={0} width={14} height={10} rx={3} fill="#FFA040" transform={`translate(${560 + Math.cos(i * 2.1) * q * 200} ${1100 + Math.sin(i * 1.7) * q * 120 + q * q * 160}) rotate(${q * 400 + i * 40})`} opacity={(1 - q) * mast} />; })}
        {!B ? <MovilMsg x={290} y={1230} s={0.95} r={-8}>
          <g transform={`translate(${lerp(0, 250, vuela)} ${lerp(40, -330, vuela)}) scale(${lerp(1, 1.15, vuela)})`}>
            <rect x={-130} y={-50} width={260} height={100} rx={36} fill="#2E9A4A" />
            <Txt x={0} y={12} s={34} c="#fff">¡mira tus manos!</Txt>
          </g>
          <rect x={-130} y={140} width={200} height={70} rx={30} fill="#fff" />
        </MovilMsg> : null}
      </Cam>
      {B ? <g transform={`translate(260 560) scale(${back(prog(t, tZa, tZa + 0.25))}) rotate(-6)`}><rect x={-190} y={-56} width={380} height={96} rx={48} fill="#2E9A4A" /><Txt x={0} y={12} s={44} c="#fff">¡mira tus manos!</Txt></g> : null}
      <Vin />
    </g>
  );
};

// Personajes verdura del plato
const Broc: React.FC<{t: number; x: number; y: number; s?: number; boca?: Boca}> = ({t, x, y, s = 1, boca = 'feliz'}) => (
  <g transform={`translate(${x} ${y}) rotate(${Math.sin(t * 2.4 + 1) * 4}) scale(${s})`}>
    <rect x={-30} y={0} width={60} height={130} rx={24} fill="#9CCB6A" filter="url(#vHoja)" />
    <g filter="url(#vHoja)">{[[-70, -20, 70], [0, -60, 85], [70, -20, 70], [-30, 30, 60], [35, 30, 60]].map(([a, b, r], i) => <circle key={i} cx={a} cy={b} r={r} fill="url(#zhBroc)" />)}</g>
    <Cara t={t + 3} x={0} y={-10} s={0.4} boca={boca} sep={74} />
  </g>
);
const Tomate: React.FC<{t: number; x: number; y: number; s?: number; boca?: Boca}> = ({t, x, y, s = 1, boca = 'feliz'}) => (
  <g transform={`translate(${x} ${y}) rotate(${Math.sin(t * 2.6 + 2) * 4}) scale(${s})`}>
    <g filter="url(#vBola)"><circle r={110} fill="url(#zhTom)" /></g>
    <path d="M0 -110 l20 -20 M0 -108 l-26 -14 M0 -108 l30 0 M0 -108 l-10 22 M0 -108 l16 20" stroke="#3F8E3A" strokeWidth={14} strokeLinecap="round" />
    <Cara t={t + 4} x={0} y={-6} s={0.42} boca={boca} sep={74} />
  </g>
);
const Col: React.FC<{t: number; x: number; y: number; s?: number; boca?: Boca}> = ({t, x, y, s = 1, boca = 'feliz'}) => (
  <g transform={`translate(${x} ${y}) rotate(${Math.sin(t * 2.2 + 3) * 4}) scale(${s})`}>
    <g filter="url(#vBola)"><circle r={112} fill="url(#zhCol)" /></g>
    <path d="M0 100 C-20 40 -10 -40 0 -100 M0 40 C-40 20 -70 -10 -84 -40 M0 10 C40 -10 70 -40 80 -70" stroke="#E8D0F4" strokeWidth={6} fill="none" opacity={0.6} />
    <Cara t={t + 5} x={0} y={-6} s={0.42} boca={boca} sep={74} />
  </g>
);

// e11 · «Hoy, mezcla colores en el plato y ninguno se pasa.»
const EscColores: React.FC<E> = ({t, d, c}) => {
  const tMz = c('mezcla'), tNi = c('ninguno');
  const B = t >= tMz;
  const iguala = ease(prog(t, tNi - 0.1, tNi + 0.3));
  const giro = 300 * easeOut(prog(t, tMz, tMz + 0.7)) + 20 * t;
  const pesos = B ? [lerp(0.55, 0.25, iguala), lerp(0.15, 0.25, iguala), lerp(0.15, 0.25, iguala), lerp(0.15, 0.25, iguala)] : [0.88, 0.04, 0.04, 0.04];
  const cols = ['#F58A22', '#4FA046', '#E43A26', '#8A3CB8'];
  const R = 380;
  let acc = 0;
  const sect = pesos.map((p) => { const a0 = acc; acc += p; return [a0, acc]; });
  const pt = (a: number, r: number): P => ({x: Math.cos((a * 360 + giro - 90) * Math.PI / 180) * r, y: Math.sin((a * 360 + giro - 90) * Math.PI / 180) * r});
  const z = B ? lerp(1.15, 1.25, prog(t, tMz, d)) : lerp(1.0, 1.04, prog(t, 0, tMz));
  const ding = golpe(t, tNi + 0.3, 0.5);
  return (
    <g>
      <Defs2 />
      <Cam z={z} fx={540} fy={1030} rot={B ? lerp(0, 6, prog(t, tMz, d)) : 0}>
        <FMadera t={t} tono={0.15} />
        <g transform="translate(150 1520) rotate(-14)"><rect x={-180} y={-120} width={360} height={240} rx={10} fill="#F4F0E8" />{Array.from({length: 6}, (_, i) => <rect key={i} x={-180 + i * 60} y={-120} width={30} height={240} fill="#D8452A" opacity={0.5} />)}{Array.from({length: 4}, (_, i) => <rect key={`h${i}`} x={-180} y={-120 + i * 60} width={360} height={30} fill="#D8452A" opacity={0.4} />)}</g>
        <g filter="url(#vDuro)"><rect x={880} y={560} width={26} height={360} rx={12} fill="#C8CCD0" />{[0, 1, 2, 3].map((i) => <rect key={i} x={866 + i * 12} y={480} width={8} height={110} rx={4} fill="#C8CCD0" />)}</g>
        <g transform="translate(170 600)"><circle r={110} fill="#D8F4FF" opacity={0.5} filter="url(#vBola)" /><circle r={80} fill="#BFE8F8" opacity={0.6} /><path d="M-60 -40 Q-20 -80 30 -70" stroke="#fff" strokeWidth={10} fill="none" opacity={0.8} strokeLinecap="round" /></g>
        <PlatoArriba x={540} y={1030} r={R + 50}>
          {sect.map(([a0, a1], i) => {
            const p0 = pt(a0, R), p1 = pt(a1, R), large = a1 - a0 > 0.5 ? 1 : 0;
            return <path key={i} d={`M0 0 L${p0.x} ${p0.y} A${R} ${R} 0 ${large} 1 ${p1.x} ${p1.y} Z`} fill={cols[i]} opacity={0.9} />;
          })}
          {sect.map(([a0, a1], i) => <g key={`t${i}`}>{Array.from({length: Math.max(2, Math.round((a1 - a0) * 26))}, (_, j) => { const q = pt(a0 + (a1 - a0) * rnd(j, i + 3), R * (0.25 + 0.65 * rnd(j, i + 9))); return <circle key={j} cx={q.x} cy={q.y} r={10 + rnd(j, i) * 10} fill="#fff" opacity={0.18} />; })}</g>)}
          {ding > 0 ? <circle r={R + 20} fill="none" stroke="#FFF4C0" strokeWidth={30 * ding} opacity={ding} /> : null}
        </PlatoArriba>
        {(() => {
          const m = sect.map(([a0, a1]) => pt((a0 + a1) / 2, B ? 220 : 200));
          const sc = (i: number) => (i === 0 ? lerp(B ? 0.75 : 0.95, 0.55, iguala) : lerp(B ? 0.36 : 0.22, 0.5, iguala));
          const boca: Boca = t > tNi ? 'risa' : B ? 'o' : 'feliz';
          return (
            <g transform="translate(540 1030)">
              <Broc t={t} x={m[1].x} y={m[1].y} s={sc(1)} boca={B ? boca : 'triste'} />
              <Tomate t={t} x={m[2].x} y={m[2].y} s={sc(2)} boca={B ? boca : 'triste'} />
              <Col t={t} x={m[3].x} y={m[3].y} s={sc(3)} boca={B ? boca : 'triste'} />
              <Zana t={t} x={m[0].x} y={m[0].y + 40} s={sc(0)} boca={B && t < tNi ? 'o' : 'risa'} brazos={B ? 'arriba' : 'cintura'} />
            </g>
          );
        })()}
      </Cam>
      {t > tNi + 0.2 ? <Check x={540} y={560} k={prog(t, tNi + 0.2, tNi + 0.5)} s={0.9} /> : null}
      <Vin />
    </g>
  );
};

// Bolsa de malla con zanahorias y bol de ensalada (para las manos de la persona)
const Bolsa: React.FC = () => (
  <g transform="translate(0 130)">
    <g filter="url(#vHoja)">{[-40, 0, 40].map((x, i) => <path key={i} transform={`translate(${x} -120) rotate(${(i - 1) * 20})`} d="M0 0 C-14 -36 -10 -76 0 -100 C10 -76 14 -36 0 0 Z" fill="#3F8E3A" />)}</g>
    <g filter="url(#zhVG)"><path d="M-90 -120 L90 -120 C110 0 80 120 0 140 C-80 120 -110 0 -90 -120 Z" fill="#F58A22" /></g>
    <g stroke="#B9480E" strokeWidth={4} opacity={0.6}>{Array.from({length: 7}, (_, i) => <line key={i} x1={-100 + i * 34} y1={-120} x2={-60 + i * 34} y2={130} />)}{Array.from({length: 7}, (_, i) => <line key={`b${i}`} x1={100 - i * 34} y1={-120} x2={60 - i * 34} y2={130} />)}</g>
  </g>
);
const Bol: React.FC = () => (
  <g transform="translate(0 30)">
    <g filter="url(#vHoja)">{[-60, -20, 20, 60].map((x, i) => <ellipse key={i} cx={x} cy={-30 - (i % 2) * 14} rx={40} ry={26} fill={i % 2 ? '#5DB24E' : '#3F8E3A'} />)}<circle cx={10} cy={-46} r={20} fill="#E43A26" /></g>
    <g filter="url(#vBola)"><path d="M-120 -20 L120 -20 C110 60 60 90 0 90 C-60 90 -110 60 -120 -20 Z" fill="#E8F0F0" /></g>
  </g>
);

// e12 · «Dices «como sano», pero a ojo nunca sabes cuánto es demasiado.»
const EscDuda: React.FC<E> = ({t, d, c}) => {
  const tCo = c('Dices') + 0.45, tPe = c('pero'), tOj = c('ojo'), tEs = c('es'), tDe = c('demasiado');
  const fase = t < tPe ? 0 : t < tEs ? 1 : 2;
  const mide = fase === 1 ? ease(prog(t, tOj - 0.25, tOj + 0.1)) : 0;
  const z = fase === 0 ? lerp(1.0, 1.06, prog(t, 0, tPe)) : fase === 1 ? lerp(1.6, 1.7, prog(t, tPe, tEs)) : lerp(1.15, 1.05, ease(prog(t, tEs, d)));
  const fx = fase === 1 ? 660 : 600, fy = fase === 1 ? 1020 : 1060;
  const enMano = fase !== 1;
  const mD = enMano ? {x: 200, y: 110 - golpe(t, tCo, 0.4) * 50} : {x: lerp(200, 150, mide), y: lerp(110, -170, mide)};
  return (
    <g>
      <Defs2 />
      <Cam z={z} fx={fx} fy={fy}>
        <FCocina t={t} calida={0} abierta={1} />
        {!enMano ? <g transform="translate(940 1250)"><Bol /></g> : null}
        <Persona t={t} x={640} y={1250} s={1.0} camisa="#2E7F86" boca={fase === 2 ? 'triste' : fase === 1 ? 'o' : 'feliz'} mx={fase === 1 ? 0.4 : -0.5} my={-0.3} ceja={fase === 0 ? 0.6 : 1} ojos={fase === 1 ? lerp(1, 0.45, mide) : 1} mI={{x: -200, y: 120}} mD={mD} objI={<Bolsa />} objD={enMano ? <Bol /> : undefined} pulgarD={!enMano} />
        <g transform="translate(820 640)" opacity={0.9}><circle r={56} fill="#6A7A88" /><rect x={-26} y={50} width={52} height={40} rx={8} fill="#4A5560" /></g>
        <Duda x={520} y={690 + Math.sin(t * 3) * 8} s={fase === 1 ? 0 : back(prog(t, 0.05, 0.3)) * 1.4} r={-10} />
        {fase === 2 ? Array.from({length: 12}, (_, i) => <Duda key={i} x={300 + rnd(i, 3) * 640} y={620 + rnd(i, 4) * 820} s={back(prog(t, tDe + i * 0.04, tDe + 0.25 + i * 0.04)) * (0.5 + rnd(i, 5) * 0.5)} r={(rnd(i, 6) - 0.5) * 40} c={i % 2 ? '#FFE07A' : '#BFE8FF'} />) : null}
      </Cam>
      {fase === 0 && t > tCo ? <g transform={`translate(300 560) scale(${back(prog(t, tCo, tCo + 0.25))}) rotate(-5)`}><rect x={-210} y={-56} width={420} height={96} rx={48} fill="#FFF4E0" /><Txt x={0} y={12} s={50} c={TI}>«como sano»</Txt></g> : null}
      <Vin />
    </g>
  );
};

const RECETA: [string, string][] = [['Zanahoria', '1 ud'], ['Aceite de oliva', '1 cda'], ['Hojas verdes', '2 tazas'], ['Tomate', '1 ud']];
const FotoEnsalada: React.FC<{t: number}> = ({t}) => <g transform="scale(0.8)"><PlatoArriba x={0} y={0} r={150}><Ensalada t={t} r={150} sem={8} mucha={0.4} /></PlatoArriba></g>;

// e13 · «Con Caluru, recetas con cantidades exactas: comer bien deja de ser adivinar.»
const EscCaluru: React.FC<E> = ({t, d, c}) => {
  const tCa = c('cantidades'), tCm = c('comer'), tAd = c('adivinar');
  const fase = t < tCa - 0.1 ? 0 : t < tCm ? 1 : 2;
  const pant = () => <PantallaReceta t={t} titulo="Ensalada de colores" foto={<FotoEnsalada t={t} />} tFoto={-1} ingredientes={RECETA} tIng={-2} tCant={tCa} acento="#F2801E" />;
  if (fase === 1) {
    return (
      <g>
        <Defs2 />
        <Cam z={lerp(1.0, 1.05, prog(t, tCa, tCm))} fx={540} fy={1000}>
          <g filter="url(#b8)"><FCocina t={t} calida={1} abierta={0} /></g>
          <circle cx={540} cy={1010} r={620} fill="url(#zhHalo)" />
          <Movil id="zh13b" x={540} y={1010} s={0.94} seccion="Receta">{pant()}</Movil>
          <Zana t={t} x={95} y={1250} s={0.55} r={14} boca="o" mx={1} my={-0.3} brazos="arriba" />
          <Gota t={t} x={990} y={800} s={1.1} boca="risa" mx={-1} fase={2} />
          <Gota t={t} x={110} y={760} s={0.95} boca="o" mx={1} fase={4} />
        </Cam>
        <Vin />
      </g>
    );
  }
  const C = fase === 2;
  const rompe = easeIn(prog(t, tAd, tAd + 0.5));
  return (
    <g>
      <Defs2 />
      <Cam z={C ? lerp(1.12, 1.02, ease(prog(t, tCm, d))) : lerp(1.0, 1.08, prog(t, 0, tCa))} fx={540} fy={1060}>
        <FCocina t={t} calida={1} abierta={0} />
        <circle cx={420} cy={950} r={500} fill="url(#zhHalo)" opacity={C ? 0.8 : 0.5} />
        <Persona t={t} x={330} y={1300} s={0.95} camisa="#2E7F86" boca={C ? 'risa' : 'feliz'} mx={0.8} my={0.3} mI={{x: -170, y: 90}} mD={{x: 210, y: 0}} objD={<Movil id={C ? 'zh13c' : 'zh13a'} x={170} y={-240} s={0.5} r={6} seccion="Receta">{pant()}</Movil>} />
        <g filter="url(#zhVT)"><rect x={-300} y={1400} width={1700} height={600} fill="#8A5228" /></g>
        <rect x={-300} y={1400} width={1700} height={600} fill="#fff" filter="url(#madera)" opacity={0.4} />
        <PlatoArriba x={300} y={1500} r={120}><Ensalada t={t} r={120} sem={9} mucha={0.3} /></PlatoArriba>
        <Zana t={t} x={480} y={1420} s={0.42} r={-10} brazos="pulgar" boca="risa" mx={0.5} />
        <Vaho t={t} x={300} y={1420} w={160} n={5} alto={300} o={0.4} />
        {Array.from({length: 7}, (_, i) => {
          const x0 = 120 + i * 140, y0 = 600 + (i % 3) * 110;
          return <g key={i}>
            <Duda x={x0 - rompe * 30} y={y0 + rompe * rompe * 900} s={0.55} r={-20 - rompe * 60} c="#BFE8FF" o={1 - prog(rompe, 0.7, 1)} />
            {rompe > 0 ? <Duda x={x0 + rompe * 40} y={y0 + rompe * rompe * 1000} s={0.55} r={20 + rompe * 70} c="#BFE8FF" o={1 - prog(rompe, 0.7, 1)} /> : null}
          </g>;
        })}
      </Cam>
      {C && t > tAd ? <g transform={`translate(540 560) scale(${back(prog(t, tAd, tAd + 0.25))})`}><rect x={-300} y={-60} width={600} height={100} rx={50} fill="#2E9A4A" /><Txt x={0} y={10} s={52} c="#fff">sin adivinar</Txt></g> : null}
      <Vin />
    </g>
  );
};

// e14 · «Si tienes iPhone, comenta APP y te envío Caluru.»
const EscCTA: React.FC<E> = ({t, d, c}) => {
  const tCo = c('comenta'), tAp = c('APP'), tEn = c('envío'), tCa = c('Caluru');
  const empuja = ease(prog(t, tCo - 0.1, tCo + 0.3)) * (1 - ease(prog(t, d - 0.5, d - 0.05)));
  const z = 1 + 0.08 * empuja;
  return (
    <g>
      <Defs2 />
      <Cam z={z} fx={540} fy={lerp(1000, 1080, empuja)}>
        <FCierre t={t} luz={golpe(t, tCa, 0.8)} />
        <g transform={`translate(540 800) scale(${1 + golpe(t, tAp, 0.3) * 0.1})`}>
          <Txt x={0} y={-60} s={84} c={TI}>Comenta</Txt>
          <Txt x={0} y={170} s={250} c={NA} w={900} ls={10}>APP</Txt>
        </g>
        <ComentarioAPP t={t} tCom={tCo} tApp={tAp} tEnv={tEn} avatar={<Zana t={t} x={0} y={50} s={0.24} />} x={540} y={1200} s={0.92} tarjetaPos={{x: 560, y: 1470}} />
        <Zana t={t} x={130} y={1380} s={0.55} r={-8} brazos="saluda" boca="risa" mx={0.7} sq={golpe(t, tCa, 0.3)} />
        <Gota t={t} x={930} y={820} s={1.0} boca="risa" mx={-1} brazos={1} fase={1} />
        <Gota t={t} x={140} y={860} s={0.9} boca="feliz" mx={1} brazos={1} fase={3} />
        <Gota t={t} x={880} y={1560} s={0.8} boca="risa" mx={-1} brazos={1} fase={5} />
      </Cam>
      <Vin />
    </g>
  );
};

export const tramos: Tramo[] = [
  {de: 0, a: 0, C: EscGancho},
  {de: 1, a: 1, C: EscMapa},
  {de: 2, a: 2, C: EscRodaja},
  {de: 3, a: 3, C: EscAceite},
  {de: 4, a: 4, C: EscRaro},
  {de: 5, a: 5, C: EscSangre},
  {de: 6, a: 6, C: EscSemanas},
  {de: 7, a: 7, C: EscPalmas},
  {de: 8, a: 8, C: EscOjos},
  {de: 9, a: 9, C: EscSeVa},
  {de: 10, a: 10, C: EscConejo},
  {de: 11, a: 11, C: EscColores},
  {de: 12, a: 12, C: EscDuda},
  {de: 13, a: 13, C: EscCaluru},
  {de: 14, a: 14, C: EscCTA},
];
