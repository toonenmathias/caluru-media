import React from 'react';
import {Cam, Txt, Fuente, back, clamp, ease, easeIn, easeOut, golpe, lerp, prog, rnd, E, P, Tramo} from '../base';
import {LuzDefs, Vol, G, Sombra, Vaho, Vin, Cara, blob, Rot, Boca} from '../luz';
import {Movil, PantallaLista, TarjetaCaluru} from '../kit';

// «¿De qué parte de la vaca sale tu filete?» — paleta: rojo carne, crema, verde azulado, azul pizarra, mostaza.

const MisDefs: React.FC = () => (
  <defs>
    <Vol id="vcVaca" b={16} s="#5A4030" so={0.45} lo={0.5} e={0.35} ex={30} />
    <Vol id="vcCarne" b={10} s="#5A0E0E" so={0.5} lo={0.45} e={0.6} ex={26} tex={['0.04', 2.2]} />
    <Vol id="vcMet" b={7} s="#14232E" so={0.55} lo={0.6} e={0.9} ex={40} />
    <Vol id="vcRopa" b={12} s="#1A2A30" so={0.45} lo={0.35} e={0.2} ex={20} />
    <Vol id="vcMad" b={8} s="#3A1A08" so={0.5} lo={0.4} e={0.3} ex={30} tex={['0.006 0.08', 3]} />
    <G id="vcCarneG" c={[[0, '#F4978A'], [0.45, '#D9473C'], [1, '#94221E']]} />
    <G id="vcPalido" c={[[0, '#FFE6E0'], [0.5, '#F4AEA4'], [1, '#CF6E64']]} />
    <G id="vcAsado" c={[[0, '#C9764A'], [0.5, '#8E4424'], [1, '#4E2010']]} />
    <G id="vcGrasa" c={[[0, '#FFFDF5'], [0.6, '#F7EAD2'], [1, '#E2C9A0']]} />
    <G id="vcHueso" c={[[0, '#FFFBEF'], [0.7, '#EFE0C2'], [1, '#C9B48C']]} />
    <G id="vcPiel" c={[[0, '#FFFCF4'], [0.6, '#F4EBDD'], [1, '#D9C8AE']]} />
    <G id="vcHalo" cx="50%" cy="50%" r="50%" c={[[0, '#FFE9B0', 0.7], [0.6, '#FFD27A', 0.25], [1, '#FFD27A', 0]]} />
    <G id="vcFoco" cx="50%" cy="50%" r="50%" c={[[0, '#FFF6D8', 0.6], [0.7, '#FFF6D8', 0.15], [1, '#FFF6D8', 0]]} />
    <G id="vcFrio" cx="50%" cy="50%" r="50%" c={[[0, '#E8FBFF', 0.9], [0.5, '#A9E4F2', 0.45], [1, '#6CC4DC', 0]]} />
    <G id="vcBrasa" cx="50%" cy="50%" r="50%" c={[[0, '#FFE08A', 1], [0.4, '#FF8A2A', 0.8], [1, '#C0300A', 0]]} />
    <G id="vcTunel" cx="50%" cy="50%" r="62%" c={[[0, '#FFD2C8'], [0.35, '#E0786C'], [0.75, '#A3302C'], [1, '#4A0E12']]} />
    <G id="vcBotella" cx="50%" cy="40%" r="75%" c={[[0, '#2F8A5A'], [0.6, '#175A3A'], [1, '#0A2A1C']]} />
    <G id="vcLupa" cx="40%" cy="35%" r="70%" c={[[0, '#FFFFFF', 0.35], [1, '#BFE8FF', 0.08]]} />
    <G id="vcTom" c={[[0, '#FF8A6A'], [0.5, '#E2452B'], [1, '#9A2410']]} />
    <G id="vcTomViejo" c={[[0, '#D98A6A'], [0.5, '#A85A3A'], [1, '#6A3420']]} />
    <G id="vcLimon" c={[[0, '#FFF6B0'], [0.5, '#F7D23A'], [1, '#C99A10']]} />
    <G id="vcPim" c={[[0, '#9BE07A'], [0.5, '#3E9E3A'], [1, '#1E5E1E']]} />
    <linearGradient id="vcAzul" x1="0" y1="0" x2="0.25" y2="1"><stop offset="0" stopColor="#0B2B2E" /><stop offset="0.35" stopColor="#14514E" /><stop offset="1" stopColor="#1F7A6E" /></linearGradient>
    <linearGradient id="vcPiz" x1="0" y1="0" x2="0.3" y2="1"><stop offset="0" stopColor="#0F1C27" /><stop offset="0.45" stopColor="#24384A" /><stop offset="1" stopColor="#1A2C3A" /></linearGradient>
    <linearGradient id="vcMadG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#C9884E" /><stop offset="0.4" stopColor="#9A5E2E" /><stop offset="1" stopColor="#5E3418" /></linearGradient>
    <linearGradient id="vcMetG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#F2F6F8" /><stop offset="0.5" stopColor="#B4C0C8" /><stop offset="1" stopColor="#77868F" /></linearGradient>
    <linearGradient id="vcOcaso" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0E1E36" /><stop offset="0.45" stopColor="#3A2E5A" /><stop offset="0.75" stopColor="#B4523A" /><stop offset="1" stopColor="#F29A48" /></linearGradient>
    <linearGradient id="vcNoche" x1="0" y1="0" x2="0.2" y2="1"><stop offset="0" stopColor="#060E18" /><stop offset="0.5" stopColor="#102436" /><stop offset="1" stopColor="#183A4C" /></linearGradient>
    <linearGradient id="vcManana" x1="0" y1="0" x2="0.2" y2="1"><stop offset="0" stopColor="#2A5A58" /><stop offset="0.45" stopColor="#5E9A86" /><stop offset="1" stopColor="#E9C891" /></linearGradient>
    <linearGradient id="vcCiudad" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0A1430" /><stop offset="0.6" stopColor="#1E2E62" /><stop offset="1" stopColor="#4A3A7A" /></linearGradient>
    <linearGradient id="vcTecho" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#000" stopOpacity="0.5" /><stop offset="1" stopColor="#000" stopOpacity="0" /></linearGradient>
    <linearGradient id="vcRayo" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#FFE9B8" stopOpacity="0.32" /><stop offset="1" stopColor="#FFE9B8" stopOpacity="0" /></linearGradient>
    <linearGradient id="vcHierro" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#4A4E54" /><stop offset="1" stopColor="#15181C" /></linearGradient>
  </defs>
);

// ═══════════════ PIEZAS ═══════════════
const ZC = ['#3FA35B', '#EA6F95', '#D9443A', '#2EB8B0', '#F08A2E', '#8A5BC8', '#E8B52E', '#3D7BD9'];
const ZN = ['AGUJA', 'COSTILLAR', 'LOMO', 'PIERNA', 'PECHO', 'CHAMBARETE', 'ARRACHERA', 'FALDA'];
const ZP = [
  'M-560 -300 L-170 -300 L-170 40 L-560 40 Z',
  'M-170 -300 L30 -300 L30 10 L-170 10 Z',
  'M30 -300 L290 -300 L290 10 L30 10 Z',
  'M290 -300 L560 -300 L560 360 L240 360 L250 260 L290 10 Z',
  'M-560 40 L-170 40 L-170 240 L-560 240 Z',
  'M-400 170 L-170 170 L-170 360 L-400 360 Z',
  'M-170 10 L30 10 L30 260 L-170 260 Z',
  'M30 10 L290 10 L250 260 L30 260 Z',
];
const ZK: P[] = [{x: -330, y: -100}, {x: -70, y: -110}, {x: 160, y: -110}, {x: 380, y: 0}, {x: -330, y: 110}, {x: -330, y: 260}, {x: -70, y: 120}, {x: 150, y: 110}];
const CUERPO = 'M-420 -140 C-330 -215 -120 -205 80 -198 C260 -196 380 -220 440 -160 C485 -110 470 40 430 150 C400 200 330 205 260 175 C120 205 -60 215 -200 200 C-330 215 -430 170 -455 80 C-470 0 -470 -80 -420 -140 Z';
const CORTES = 'M-170 -300 L-170 260 M30 -300 L30 260 M290 -300 L290 10 L250 260 M-560 40 L-170 40 M-170 10 L290 10 M-400 170 L-170 170';

const Pata: React.FC<{x: number; osc?: boolean; giro?: number}> = ({x, osc = false, giro = 0}) => (
  <g transform={`rotate(${giro} ${x} 120)`}>
    <rect x={x - 46} y={100} width={92} height={340} rx={40} fill={osc ? '#CDBBA0' : 'url(#vcPiel)'} />
    <rect x={x - 48} y={418} width={96} height={62} rx={18} fill={osc ? '#2A1C16' : '#3A2A22'} />
  </g>
);

const CabezaVaca: React.FC<{t: number; boca?: Boca; mx?: number; my?: number; r?: number}> = ({t, boca = 'feliz', mx = 0, my = 0, r = 0}) => (
  <g transform={`rotate(${r})`}>
    <g filter="url(#vcVaca)">
      <path d="M-70 -105 Q-110 -175 -60 -200" stroke="#F3E6C8" strokeWidth={24} fill="none" strokeLinecap="round" />
      <path d="M70 -105 Q110 -175 60 -200" stroke="#F3E6C8" strokeWidth={24} fill="none" strokeLinecap="round" />
      <ellipse cx={-140} cy={-60} rx={74} ry={32} transform="rotate(-22 -140 -60)" fill="url(#vcPiel)" />
      <ellipse cx={140} cy={-60} rx={74} ry={32} transform="rotate(22 140 -60)" fill="url(#vcPiel)" />
      <ellipse cx={-146} cy={-58} rx={44} ry={15} transform="rotate(-22 -146 -58)" fill="#F2A9A0" />
      <ellipse cx={146} cy={-58} rx={44} ry={15} transform="rotate(22 146 -58)" fill="#F2A9A0" />
      <ellipse rx={122} ry={134} fill="url(#vcPiel)" />
      <path d="M18 -132 C92 -124 124 -60 114 -6 C72 -18 30 -62 18 -132Z" fill="#7A4A2E" />
      <ellipse cy={92} rx={104} ry={60} fill="#F2B0A4" />
      <ellipse cx={-38} cy={100} rx={15} ry={10} fill="#9A5048" />
      <ellipse cx={38} cy={100} rx={15} ry={10} fill="#9A5048" />
      <path d="M-30 -128 Q-10 -160 6 -130 Q20 -158 34 -126" fill="#7A4A2E" />
    </g>
    <Cara t={t} x={0} y={-20} s={0.5} mx={mx} my={my} boca={boca} />
  </g>
);

type VacaP = {x: number; y: number; s?: number; t: number; id: string; r?: number; mapa?: number; op?: number[]; linea?: number; cortes?: number; boca?: Boca; mx?: number; my?: number; fuera?: number[]; ventana?: number; pata?: number; sombra?: boolean; cab?: number};
const Vaca: React.FC<VacaP> = ({x, y, s = 1, t, id, r = 0, mapa = 0, op, linea = 0, cortes = 0, boca = 'feliz', mx = 0, my = 0, fuera = [], ventana = 0, pata = 0, sombra = true, cab = 0}) => {
  const sw = Math.sin(t * 2.6) * 34;
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
      {sombra ? <Sombra x={0} y={482} rx={600} ry={56} /> : null}
      <clipPath id={`vcC${id}`}><path d={CUERPO} /><rect x={-380} y={100} width={100} height={250} rx={40} /><rect x={280} y={100} width={100} height={250} rx={40} /></clipPath>
      <g filter="url(#vcVaca)">
        <Pata x={-230} osc /><Pata x={420} osc />
        <path d={`M445 -150 Q${520 + sw * 0.4} -20 ${500 + sw} 150`} stroke="#E8DCC6" strokeWidth={18} fill="none" strokeLinecap="round" />
        <ellipse cx={500 + sw} cy={178} rx={24} ry={42} fill="#7A4A2E" />
        <path d="M-640 -220 C-560 -270 -470 -220 -400 -150 L-440 70 C-520 50 -600 -40 -640 -100 Z" fill="url(#vcPiel)" />
        <path d={CUERPO} fill="url(#vcPiel)" />
        <Pata x={-330} giro={pata} /><Pata x={330} />
        <g clipPath={`url(#vcC${id})`}>
          <path d={blob(78, 9, 3, 0.3)} transform="translate(-120 -110)" fill="#7A4A2E" />
          <path d={blob(90, 9, 5, 0.3)} transform="translate(210 40)" fill="#7A4A2E" />
          <path d={blob(60, 8, 8, 0.3)} transform="translate(390 -130)" fill="#7A4A2E" />
          {mapa > 0 ? ZP.map((d, i) => <path key={i} d={d} fill={ZC[i]} opacity={mapa * (op ? op[i] : 1)} />) : null}
          {fuera.map((i) => <path key={`f${i}`} d={ZP[i]} fill="#EBD6C4" stroke={ZC[i]} strokeWidth={10} strokeDasharray="18 12" opacity={0.95} />)}
        </g>
      </g>
      {cortes > 0 ? <g clipPath={`url(#vcC${id})`}><path d={CORTES} stroke="#FFF7E6" strokeWidth={8} strokeDasharray="22 16" strokeDashoffset={-t * 40} fill="none" opacity={cortes} /></g> : null}
      {linea > 0 ? <path d={CUERPO} stroke="#FFF7E6" strokeWidth={12} fill="none" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - clamp(linea)} strokeLinecap="round" /> : null}
      {ventana > 0 ? (
        <g>
          <clipPath id={`vcV${id}`}><circle cx={160} cy={-80} r={118 * ventana} /></clipPath>
          <g clipPath={`url(#vcV${id})`}>
            <rect x={20} y={-220} width={290} height={280} fill="url(#vcCarneG)" />
            {[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M30 ${-180 + i * 34} Q160 ${-196 + i * 34} 300 ${-180 + i * 34}`} stroke="#F7C9BE" strokeWidth={4} fill="none" opacity={0.6} />)}
            <path d="M40 -60 Q30 -20 50 10 L290 0 Q300 -30 280 -60 Z" fill="url(#vcPalido)" />
          </g>
          <circle cx={160} cy={-80} r={118 * ventana} fill="none" stroke="#FFF7E6" strokeWidth={10} />
        </g>
      ) : null}
      <g transform={`translate(-560 -190)`}><CabezaVaca t={t} boca={boca} mx={mx} my={my} r={cab + Math.sin(t * 1.7) * 3} /></g>
    </g>
  );
};
const solo = (...is: number[]) => ZC.map((_, i) => (is.includes(i) ? 1 : 0.18));

type Pz = {x: number; y: number; s?: number; r?: number; t: number; boca?: Boca; mx?: number; my?: number; cara?: boolean};
const tr = (x: number, y: number, s: number, r: number) => `translate(${x} ${y}) rotate(${r}) scale(${s})`;

const Chambarete: React.FC<Pz> = ({x, y, s = 1, r = 0, t, boca = 'feliz', mx = 0, my = 0, cara = true}) => (
  <g transform={tr(x, y, s, r)}>
    <g filter="url(#vcCarne)">
      <path d={blob(130, 10, 3, 0.18)} fill="url(#vcCarneG)" stroke="#F3E2CE" strokeWidth={10} />
      <path d="M-100 -30 Q-40 -10 -10 50 M70 -100 Q40 -30 80 40 M-60 -100 Q-20 -60 20 -80" stroke="#F6D9CC" strokeWidth={6} fill="none" opacity={0.75} />
      <circle cx={46} cy={56} r={46} fill="url(#vcHueso)" /><circle cx={46} cy={56} r={25} fill="#B8664C" />
    </g>
    {cara ? <Cara t={t} x={-34} y={-46} s={0.42} mx={mx} my={my} boca={boca} /> : null}
  </g>
);

const Pecho: React.FC<Pz & {bark?: number; sombrero?: number}> = ({x, y, s = 1, r = 0, t, boca = 'feliz', mx = 0, my = 0, bark = 0, sombrero = 0}) => {
  const B = 'M-180 -50 Q-180 -88 -136 -88 L156 -78 Q188 -72 184 -40 L172 72 Q166 94 134 94 L-156 88 Q-182 82 -180 50 Z';
  return (
    <g transform={tr(x, y, s, r)}>
      <g filter="url(#vcCarne)">
        <path d={B} fill="url(#vcCarneG)" />
        <path d="M-180 -50 Q-180 -88 -136 -88 L156 -78 Q188 -72 184 -40 L183 -26 Q0 -44 -180 -18 Z" fill="url(#vcGrasa)" />
        {[0, 1, 2, 3, 4, 5].map((i) => <path key={i} d={`M${-140 + i * 56} -6 l40 80`} stroke="#F1A196" strokeWidth={5} opacity={0.55} />)}
        {bark > 0 ? <path d={B} fill="#3A1810" opacity={bark * 0.85} /> : null}
        {bark > 0 ? <path d="M-170 70 L170 76" stroke="#E8506A" strokeWidth={8} opacity={bark * 0.6} /> : null}
      </g>
      <Cara t={t} x={0} y={14} s={0.44} mx={mx} my={my} boca={boca} />
      {sombrero > 0 ? (
        <g transform={`translate(10 ${-90 - (1 - sombrero) * 260}) rotate(${-8 + (1 - sombrero) * 30})`} filter="url(#vcRopa)">
          <ellipse cx={0} cy={0} rx={150} ry={26} fill="#C98A3A" />
          <path d="M-80 -2 Q-86 -96 -30 -100 Q0 -80 30 -100 Q86 -96 80 -2 Z" fill="#B87A2E" />
          <rect x={-80} y={-26} width={160} height={16} fill="#5A2A10" />
        </g>
      ) : null}
    </g>
  );
};

const Aguja: React.FC<Pz> = ({x, y, s = 1, r = 0, t, boca = 'feliz', mx = 0, my = 0}) => (
  <g transform={tr(x, y, s, r)}>
    <g filter="url(#vcCarne)">
      <path d={blob(150, 9, 7, 0.22)} fill="url(#vcCarneG)" />
      <path d="M-140 -40 Q-60 -70 10 -20 Q60 20 130 0 M-80 60 Q-20 30 30 80 M20 -130 Q0 -80 40 -40" stroke="#FBE3D6" strokeWidth={9} fill="none" opacity={0.85} strokeLinecap="round" />
      <path d={blob(150, 9, 7, 0.22)} fill="none" stroke="#F6E4CC" strokeWidth={12} opacity={0.8} />
    </g>
    <Cara t={t} x={0} y={-10} s={0.44} mx={mx} my={my} boca={boca} />
  </g>
);

const Asado: React.FC<Pz & {dorado?: number}> = ({x, y, s = 1, r = 0, t, boca = 'feliz', mx = 0, my = 0, dorado = 0}) => (
  <g transform={tr(x, y, s, r)}>
    <g filter="url(#vcCarne)">
      <ellipse rx={170} ry={120} fill="url(#vcCarneG)" />
      {dorado > 0 ? <ellipse rx={170} ry={120} fill="url(#vcAsado)" opacity={dorado} /> : null}
      <path d="M-150 -60 Q0 -130 150 -60 Q100 -90 0 -96 Q-100 -90 -150 -60Z" fill="url(#vcGrasa)" opacity={0.8} />
    </g>
    {[-110, -40, 30, 100].map((xx) => <path key={xx} d={`M${xx} ${-Math.sqrt(1 - (xx / 172) ** 2) * 120} Q${xx + 18} 0 ${xx} ${Math.sqrt(1 - (xx / 172) ** 2) * 120}`} stroke="#F4EBDD" strokeWidth={8} fill="none" />)}
    <Cara t={t} x={0} y={-6} s={0.44} mx={mx} my={my} boca={boca} />
  </g>
);

const Ribeye: React.FC<Pz & {dorado?: number}> = ({x, y, s = 1, r = 0, t, boca = 'feliz', mx = 0, my = 0, cara = true, dorado = 0}) => (
  <g transform={tr(x, y, s, r)}>
    <g filter="url(#vcCarne)">
      <path d={blob(150, 12, 11, 0.12)} transform="scale(1.25 0.95)" fill="url(#vcGrasa)" />
      <path d={blob(132, 12, 11, 0.12)} transform="scale(1.22 0.92)" fill="url(#vcCarneG)" />
      <path d="M-40 -110 Q-10 -40 -50 30 Q-30 90 40 110" stroke="#FBEFE3" strokeWidth={10} fill="none" />
      {Array.from({length: 18}, (_, i) => <path key={i} d={`M${-130 + rnd(i, 5) * 240} ${-80 + rnd(i, 6) * 150} q${10 + rnd(i, 7) * 12} ${-8 + rnd(i, 8) * 16} ${20 + rnd(i, 9) * 18} 0`} stroke="#FBEFE3" strokeWidth={4} fill="none" opacity={0.85} />)}
      {dorado > 0 ? <path d={blob(150, 12, 11, 0.12)} transform="scale(1.25 0.95)" fill="url(#vcAsado)" opacity={dorado * 0.9} /> : null}
      {dorado > 0 ? [-60, 0, 60].map((d) => <path key={d} d={`M${d - 70} -80 l120 150`} stroke="#2A0E06" strokeWidth={12} opacity={dorado * 0.6} strokeLinecap="round" />) : null}
    </g>
    {cara ? <Cara t={t} x={30} y={-20} s={0.44} mx={mx} my={my} boca={boca} /> : null}
  </g>
);

const Arrachera: React.FC<Pz & {ola?: number; w?: number}> = ({x, y, s = 1, r = 0, t, boca = 'feliz', mx = 0, my = 0, ola = 0, w = 560}) => {
  const n = 16, top: string[] = [], bot: string[] = [];
  for (let i = 0; i <= n; i++) {
    const xx = -w / 2 + (w * i) / n, yy = Math.sin(i * 0.7 - t * 6) * 26 * ola, th = 46 - Math.abs(i - n / 2) * 1.6;
    top.push(`${xx.toFixed(1)} ${(yy - th).toFixed(1)}`); bot.unshift(`${xx.toFixed(1)} ${(yy + th).toFixed(1)}`);
  }
  return (
    <g transform={tr(x, y, s, r)}>
      <g filter="url(#vcCarne)">
        <path d={`M${top.join(' L')} L${bot.join(' L')} Z`} fill="url(#vcCarneG)" stroke="#F3D8C8" strokeWidth={6} strokeLinejoin="round" />
        {Array.from({length: 13}, (_, i) => { const xx = -w / 2 + 30 + i * ((w - 60) / 12), yy = Math.sin(((xx + w / 2) / w) * n * 0.7 - t * 6) * 26 * ola; return <path key={i} d={`M${xx - 14} ${yy - 30} L${xx + 14} ${yy + 30}`} stroke="#F7B5A8" strokeWidth={5} opacity={0.7} />; })}
      </g>
      <Cara t={t} x={0} y={Math.sin(n * 0.35 - t * 6) * 26 * ola - 10} s={0.34} mx={mx} my={my} boca={boca} />
    </g>
  );
};

const Falda: React.FC<Pz> = ({x, y, s = 1, r = 0, t, boca = 'feliz', mx = 0, my = 0}) => (
  <g transform={tr(x, y, s, r)}>
    <g filter="url(#vcCarne)">
      <path d="M-200 0 Q-180 -70 -40 -72 Q150 -76 200 -20 Q210 40 120 60 Q-60 80 -170 50 Q-206 30 -200 0Z" fill="url(#vcCarneG)" />
      {[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M-170 ${-44 + i * 22} Q0 ${-56 + i * 24} 180 ${-36 + i * 20}`} stroke="#F7B5A8" strokeWidth={5} fill="none" opacity={0.65} />)}
    </g>
    <Cara t={t} x={0} y={-10} s={0.36} mx={mx} my={my} boca={boca} />
  </g>
);

const Picana: React.FC<Pz> = ({x, y, s = 1, r = 0, t, boca = 'feliz', mx = 0, my = 0}) => (
  <g transform={tr(x, y, s, r)}>
    <g filter="url(#vcCarne)">
      <path d="M-150 70 Q-160 90 -130 92 L130 92 Q160 90 150 70 L30 -96 Q0 -120 -30 -96 Z" fill="url(#vcCarneG)" />
      <path d="M-150 70 L-30 -96 Q0 -120 30 -96 L150 70 L126 74 L18 -70 Q0 -84 -18 -70 L-126 74 Z" fill="url(#vcGrasa)" />
    </g>
    <Cara t={t} x={0} y={30} s={0.34} mx={mx} my={my} boca={boca} />
  </g>
);

const NYStrip: React.FC<Pz> = ({x, y, s = 1, r = 0, t, boca = 'feliz', mx = 0, my = 0}) => (
  <g transform={tr(x, y, s, r)}>
    <g filter="url(#vcCarne)">
      <path d="M-170 -60 Q0 -100 170 -74 Q196 0 160 76 Q0 96 -170 70 Q-196 0 -170 -60Z" fill="url(#vcCarneG)" />
      <path d="M-170 -60 Q0 -100 170 -74 L172 -46 Q0 -72 -172 -32Z" fill="url(#vcGrasa)" />
      {Array.from({length: 10}, (_, i) => <path key={i} d={`M${-130 + rnd(i, 15) * 250} ${-20 + rnd(i, 16) * 80} q12 -8 24 0`} stroke="#FBEFE3" strokeWidth={4} fill="none" opacity={0.7} />)}
    </g>
    <Cara t={t} x={0} y={4} s={0.42} mx={mx} my={my} boca={boca} />
  </g>
);

// Medallón de filete (crudo o sellado)
const Medallon: React.FC<Pz & {cocido?: boolean}> = ({x, y, s = 1, r = 0, t, boca = 'feliz', mx = 0, my = 0, cocido = false, cara = true}) => (
  <g transform={tr(x, y, s, r)}>
    <g filter="url(#vcCarne)">
      <path d="M-120 0 L-120 64 A120 58 0 0 0 120 64 L120 0 Z" fill={cocido ? '#7A3A20' : '#C25248'} />
      <ellipse rx={120} ry={58} fill={cocido ? 'url(#vcAsado)' : 'url(#vcPalido)'} />
      {cocido ? [-50, 0, 50].map((d) => <path key={d} d={`M${d - 40} -40 l70 76`} stroke="#2A0E06" strokeWidth={10} opacity={0.6} strokeLinecap="round" />) : <path d="M-80 -10 Q0 -40 80 -10 M-60 20 Q0 0 60 20" stroke="#FFD8D0" strokeWidth={4} fill="none" />}
    </g>
    {cara ? <Cara t={t} x={0} y={8} s={0.34} mx={mx} my={my} boca={boca} /> : null}
  </g>
);

// El filete entero (tubo largo y liso)
const Tubo: React.FC<Pz & {w?: number}> = ({x, y, s = 1, r = 0, t, boca = 'feliz', mx = 0, my = 0, w = 560, cara = true}) => (
  <g transform={tr(x, y, s, r)}>
    <g filter="url(#vcCarne)">
      <path d={`M${-w / 2} -62 Q${-w / 2 - 70} 0 ${-w / 2} 62 L${w / 2} 44 Q${w / 2 + 44} 0 ${w / 2} -44 Z`} fill="url(#vcPalido)" />
      <path d={`M${-w / 2 + 10} -20 L${w / 2 - 10} -14 M${-w / 2 + 20} 20 L${w / 2 - 20} 16`} stroke="#FFE4DE" strokeWidth={5} opacity={0.8} />
    </g>
    {cara ? <Cara t={t} x={-w / 2 + 110} y={-8} s={0.4} mx={mx} my={my} boca={boca} /> : null}
  </g>
);

// Trozo genérico con la banda del color de su zona
const Trozo: React.FC<{x: number; y: number; s?: number; r?: number; i: number}> = ({x, y, s = 1, r = 0, i}) => (
  <g transform={tr(x, y, s, r)}>
    <path d={blob(70, 9, i + 2, 0.25)} fill="url(#vcCarneG)" stroke={ZC[i]} strokeWidth={14} />
    <path d={`M-40 -10 Q0 -30 40 0`} stroke="#FBE3D6" strokeWidth={6} fill="none" opacity={0.8} />
  </g>
);

const Plato: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={tr(x, y, s, 0)}>
    <Sombra x={0} y={30} rx={230} ry={40} />
    <ellipse rx={210} ry={70} fill="#E8E4DC" />
    <ellipse rx={200} ry={64} fill="#FFFFFF" />
    <ellipse rx={140} ry={42} fill="#F2EEE6" />
    <path d="M-170 -30 Q-100 -58 -20 -60" stroke="#fff" strokeWidth={6} fill="none" opacity={0.9} />
  </g>
);

const Olla: React.FC<{x: number; y: number; s?: number; t: number; hierve?: number; c?: string}> = ({x, y, s = 1, t, hierve = 1, c = '#C2412E'}) => (
  <g transform={tr(x, y, s, 0)}>
    <Sombra x={0} y={150} rx={260} ry={40} />
    <g filter="url(#vcMet)">
      <path d="M-210 -40 L-190 130 Q-180 160 -140 160 L140 160 Q180 160 190 130 L210 -40 Z" fill={c} />
      <rect x={-270} y={-20} width={70} height={26} rx={13} fill={c} /><rect x={200} y={-20} width={70} height={26} rx={13} fill={c} />
      <ellipse cy={-40} rx={212} ry={44} fill="#5A1A0E" />
      <ellipse cy={-36} rx={196} ry={36} fill="#9A4A20" />
    </g>
    {[0, 1, 2, 3, 4, 5].map((i) => { const q = (t * (1.2 + rnd(i) * 0.8) + rnd(i, 2)) % 1; return <circle key={i} cx={-150 + rnd(i, 3) * 300} cy={-36 - q * 10} r={(6 + rnd(i, 4) * 10) * hierve} fill="none" stroke="#E8A060" strokeWidth={4} opacity={(1 - q) * hierve} />; })}
    <ellipse cx={-80} cy={-40} rx={30} ry={10} fill="#F28A3A" /><ellipse cx={60} cy={-34} rx={26} ry={9} fill="#F28A3A" /><ellipse cx={10} cy={-46} rx={22} ry={8} fill="#F4EBDD" />
    <path d="M-170 0 Q-160 60 -150 120" stroke="#fff" strokeWidth={10} opacity={0.25} fill="none" strokeLinecap="round" />
  </g>
);

const Reloj: React.FC<{x: number; y: number; s?: number; a: number}> = ({x, y, s = 1, a}) => (
  <g transform={tr(x, y, s, 0)}>
    <g filter="url(#vcMet)"><circle r={92} fill="#E3A72F" /><circle r={74} fill="#FFF8EA" /></g>
    {Array.from({length: 12}, (_, i) => <rect key={i} x={-3} y={-68} width={6} height={14} fill="#24384A" transform={`rotate(${i * 30})`} />)}
    <rect x={-5} y={-40} width={10} height={44} rx={5} fill="#24384A" transform={`rotate(${a / 12})`} />
    <rect x={-3.5} y={-60} width={7} height={64} rx={3.5} fill="#D9443A" transform={`rotate(${a})`} />
    <circle r={8} fill="#24384A" />
  </g>
);

const Cuchillo: React.FC<{x: number; y: number; s?: number; r?: number}> = ({x, y, s = 1, r = 0}) => (
  <g transform={tr(x, y, s, r)} filter="url(#vcMet)">
    <path d="M-40 -40 L170 -40 Q180 -40 180 -30 L180 80 Q180 90 170 90 L-40 90 Z" fill="url(#vcMetG)" />
    <circle cx={140} cy={-10} r={14} fill="#55646E" />
    <rect x={-170} y={4} width={140} height={44} rx={18} fill="#6A3A1A" />
    <circle cx={-140} cy={26} r={6} fill="#E3C79A" /><circle cx={-80} cy={26} r={6} fill="#E3C79A" />
  </g>
);

const Bandeja: React.FC<{x: number; y: number; n: number; s?: number; luz?: number}> = ({x, y, n, s = 1, luz = 0}) => (
  <g transform={tr(x, y, s, 0)}>
    <g filter="url(#vcMet)"><rect x={-90} y={-40} width={180} height={80} rx={18} fill="url(#vcMetG)" /><rect x={-74} y={-28} width={148} height={50} rx={12} fill="#8E9CA6" /></g>
    {luz > 0 ? <rect x={-96} y={-46} width={192} height={92} rx={22} fill="none" stroke="#FFE08A" strokeWidth={8} opacity={luz} /> : null}
    <Txt x={0} y={78} s={42} c="#FFF7E6">{String(n)}</Txt>
  </g>
);

const Tomate: React.FC<{x: number; y: number; s?: number; t: number; viejo?: boolean; boca?: Boca; mx?: number; my?: number; r?: number}> = ({x, y, s = 1, t, viejo = false, boca = 'feliz', mx = 0, my = 0, r = 0}) => (
  <g transform={tr(x, y, s, r)}>
    <g filter="url(#vcCarne)">
      <path d={viejo ? blob(90, 10, 4, 0.32) : blob(92, 10, 4, 0.06)} fill={viejo ? 'url(#vcTomViejo)' : 'url(#vcTom)'} />
      {viejo ? <path d="M-50 10 q20 10 40 0 M10 40 q20 -10 40 4 M-30 -30 q14 8 30 -2" stroke="#5A2A16" strokeWidth={4} fill="none" opacity={0.6} /> : null}
      <path d="M0 -92 l-34 -16 l26 -2 l-10 -24 l20 18 l16 -22 l-4 26 l30 -8 l-24 22 Z" fill={viejo ? '#6A6A2A' : '#3E8E2E'} />
    </g>
    <Cara t={t} x={0} y={4} s={0.36} mx={mx} my={my} boca={boca} />
  </g>
);

const Limon: React.FC<{x: number; y: number; s?: number; t: number; mx?: number; my?: number; r?: number}> = ({x, y, s = 1, t, mx = 0, my = 0, r = 0}) => (
  <g transform={tr(x, y, s, r)}>
    <g filter="url(#vcCarne)"><path d="M-110 0 Q-120 -14 -100 -20 Q-60 -80 20 -76 Q90 -70 106 -16 Q124 -6 108 6 Q90 70 0 74 Q-80 70 -100 20 Q-120 14 -110 0Z" fill="url(#vcLimon)" /></g>
    <Cara t={t} x={0} y={-6} s={0.32} mx={mx} my={my} />
  </g>
);

const Pimiento: React.FC<{x: number; y: number; s?: number; t: number; mx?: number; my?: number; r?: number}> = ({x, y, s = 1, t, mx = 0, my = 0, r = 0}) => (
  <g transform={tr(x, y, s, r)}>
    <g filter="url(#vcCarne)">
      <path d="M-80 -60 Q-110 30 -70 100 Q-30 130 0 100 Q30 130 70 100 Q110 30 80 -60 Q40 -90 0 -70 Q-40 -90 -80 -60Z" fill="url(#vcPim)" />
      <path d="M0 -70 Q-6 -100 14 -120" stroke="#2E5A1A" strokeWidth={16} fill="none" strokeLinecap="round" />
    </g>
    <Cara t={t} x={0} y={4} s={0.32} mx={mx} my={my} />
  </g>
);

const Rotulo: React.FC<{x: number; y: number; texto: string; k: number; c?: string; tinta?: string; s?: number}> = ({x, y, texto, k, c = '#FFF4DE', tinta = '#24384A', s = 1}) => {
  if (k <= 0) return null;
  const w = texto.length * 30 + 70;
  return (
    <g transform={`translate(${x} ${y}) scale(${back(k) * s})`}>
      <rect x={-w / 2} y={-44} width={w} height={88} rx={20} fill={c} stroke={tinta} strokeWidth={6} />
      <Txt x={0} y={17} s={50} c={tinta}>{texto}</Txt>
    </g>
  );
};

const Estrella: React.FC<{x: number; y: number; s?: number; c?: string; r?: number}> = ({x, y, s = 1, c = '#FFD34A', r = 0}) => (
  <path transform={tr(x, y, s, r)} d="M0 -60 L16 -18 L60 -18 L24 8 L38 52 L0 26 L-38 52 L-24 8 L-60 -18 L-16 -18 Z" fill={c} stroke="#7A4A0A" strokeWidth={5} strokeLinejoin="round" />
);

const Pregunta: React.FC<{x: number; y: number; s?: number; k?: number; c?: string; r?: number}> = ({x, y, s = 1, k = 1, c = '#E8353A', r = 0}) => (k <= 0 ? null : (
  <g transform={tr(x, y, s * back(k), r)}>
    <text y={50} textAnchor="middle" fontSize={170} fontWeight={900} fontFamily="sans-serif" fill={c} stroke="#FFF7E6" strokeWidth={10} paintOrder="stroke">?</text>
  </g>
));

const Chispas: React.FC<{x: number; y: number; k: number; n?: number; R?: number; c?: string}> = ({x, y, k, n = 8, R = 160, c = '#FFE08A'}) => (k <= 0 || k >= 1 ? null : (
  <g>{Array.from({length: n}, (_, i) => { const a = (i / n) * Math.PI * 2 + 0.3, rr = R * easeOut(k); return <path key={i} d={`M${x + Math.cos(a) * rr * 0.55} ${y + Math.sin(a) * rr * 0.55} L${x + Math.cos(a) * rr} ${y + Math.sin(a) * rr}`} stroke={c} strokeWidth={10 * (1 - k)} strokeLinecap="round" />; })}</g>
));

type PerP = {x: number; y: number; s?: number; t: number; piel?: string; ropa?: string; pelo?: string; boca?: Boca; mx?: number; my?: number; mA: P; mB: P; delantal?: boolean; gorro?: boolean; cansado?: number; pijama?: boolean};
const Persona: React.FC<PerP> = ({x, y, s = 1, t, piel = '#E8B08A', ropa = '#3D7BD9', pelo = '#3A2418', boca = 'feliz', mx = 0, my = 0, mA, mB, delantal = false, gorro = false, cansado = 0, pijama = false}) => {
  const hA = {x: -122, y: 30}, hB = {x: 122, y: 30};
  const brazo = (h: P, m: P, l: number) => `M${h.x} ${h.y} Q${(h.x + m.x) / 2 + l * 60} ${(h.y + m.y) / 2 + 50} ${m.x} ${m.y}`;
  const bob = Math.sin(t * 2.2) * 4;
  return (
    <g transform={`translate(${x} ${y + bob}) scale(${s})`}>
      <g filter="url(#vcRopa)">
        <path d="M-150 70 Q-160 0 -96 -12 L96 -12 Q160 0 150 70 L180 460 L-180 460 Z" fill={ropa} />
        {pijama ? [0, 1, 2, 3].map((i) => <path key={i} d={`M${-150 + i * 8} ${80 + i * 100} L${150 - i * 8} ${80 + i * 100}`} stroke="#fff" strokeWidth={14} opacity={0.35} />) : null}
        {delantal ? <path d="M-96 50 L96 50 L120 460 L-120 460 Z" fill="#2E7D4F" /> : null}
        {delantal ? <path d="M-96 50 L-60 -12 M96 50 L60 -12" stroke="#2E7D4F" strokeWidth={14} /> : null}
        <rect x={-36} y={-60} width={72} height={64} fill={piel} />
        <circle cx={-106} cy={-146} r={24} fill={piel} /><circle cx={106} cy={-146} r={24} fill={piel} />
        <circle cx={0} cy={-150} r={108} fill={piel} />
        {gorro ? <path d="M-104 -190 Q-110 -300 0 -300 Q110 -300 104 -190 Z" fill="#FFFFFF" /> : <path d="M-108 -160 Q-120 -270 0 -268 Q110 -270 108 -170 Q60 -230 -20 -214 Q-70 -206 -108 -160Z" fill={pelo} />}
      </g>
      {cansado > 0 ? <path d="M-62 -124 q22 12 44 0 M18 -124 q22 12 44 0" stroke="#7A4A6A" strokeWidth={6} fill="none" opacity={cansado * 0.7} strokeLinecap="round" /> : null}
      <Cara t={t} x={0} y={-160} s={0.5} mx={mx} my={my} boca={boca} />
      <g filter="url(#vcRopa)">
        <path d={brazo(hA, mA, -1)} stroke={ropa} strokeWidth={54} fill="none" strokeLinecap="round" />
        <path d={brazo(hB, mB, 1)} stroke={ropa} strokeWidth={54} fill="none" strokeLinecap="round" />
        <circle cx={mA.x} cy={mA.y} r={30} fill={piel} />
        <circle cx={mB.x} cy={mB.y} r={30} fill={piel} />
      </g>
    </g>
  );
};

// ═══════════════ FONDOS ═══════════════
const Techo: React.FC = () => <rect x={-400} y={-400} width={1880} height={930} fill="url(#vcTecho)" />;

const Motas: React.FC<{t: number; x0?: number; y0?: number; w?: number; h?: number; n?: number; c?: string}> = ({t, x0 = 0, y0 = 500, w = 1080, h = 1000, n = 16, c = '#FFE9B8'}) => (
  <g>{Array.from({length: n}, (_, i) => <circle key={i} cx={x0 + rnd(i, 61) * w + Math.sin(t * 0.8 + i) * 24} cy={y0 + ((rnd(i, 62) * h - t * (16 + rnd(i, 63) * 20)) % h + h) % h} r={3 + rnd(i, 64) * 5} fill={c} opacity={0.3} />)}</g>
);

// Carnicería: azulejo verde azulado, rayo de luz de ventana, riel con ganchos y chorizos
const Carniceria: React.FC<{t: number; suelo?: number}> = ({t, suelo = 1320}) => (
  <g>
    <rect x={-400} y={-400} width={1880} height={2800} fill="url(#vcAzul)" />
    <g opacity={0.9}>
      {Array.from({length: 13 * 10}, (_, i) => {
        const col = i % 13, fila = Math.floor(i / 13);
        return <rect key={i} x={-240 + col * 124} y={430 + fila * 124 - 124 * 3} width={116} height={116} rx={10} fill="#3AA493" opacity={0.16 + 0.06 * rnd(i, 3)} />;
      })}
    </g>
    {Array.from({length: 12}, (_, i) => <path key={`b${i}`} d={`M${-230 + i * 124} ${200 + (i % 3) * 20} l40 0`} stroke="#fff" strokeWidth={5} opacity={0.12} strokeLinecap="round" />)}
    <path d={`M-200 360 L300 360 L${1200 + Math.sin(t * 0.4) * 20} ${suelo} L${520 + Math.sin(t * 0.4) * 20} ${suelo} Z`} fill="url(#vcRayo)" />
    <rect x={-400} y={suelo} width={1880} height={900} fill="#123A36" />
    {Array.from({length: 9}, (_, i) => <path key={`s${i}`} d={`M${540 + (i - 4) * 60} ${suelo} L${540 + (i - 4) * 420} ${suelo + 700}`} stroke="#2E7A6E" strokeWidth={4} opacity={0.35} />)}
    <rect x={-400} y={suelo - 30} width={1880} height={34} fill="#0C2C2A" />
    <rect x={-400} y={470} width={1880} height={18} rx={6} fill="url(#vcMetG)" />
    {[60, 250, 830, 1010].map((hx, i) => {
      const a = Math.sin(t * 1.6 + i * 1.3) * 6;
      return (
        <g key={hx} transform={`rotate(${a} ${hx} 478)`}>
          <path d={`M${hx} 478 L${hx} 540 q0 30 -26 30 q-20 0 -20 -20`} stroke="#9AA8B2" strokeWidth={8} fill="none" strokeLinecap="round" />
          {i % 2 === 0 ? [0, 1, 2].map((k) => <ellipse key={k} cx={hx - 10} cy={600 + k * 74} rx={26} ry={38} fill={k % 2 ? '#A3302C' : '#B8403A'} stroke="#6A1A16" strokeWidth={3} />) : null}
        </g>
      );
    })}
    <Motas t={t} y0={520} h={800} n={14} />
    <Techo />
  </g>
);

// Mostrador de madera con vitrina de cristal y piezas de colores dentro
const Mostrador: React.FC<{y: number; vitrina?: boolean}> = ({y, vitrina = true}) => (
  <g>
    {vitrina ? (
      <g>
        <rect x={-100} y={y - 150} width={1280} height={150} fill="#BFE8F0" opacity={0.18} />
        {ZC.map((c, i) => <g key={i} transform={`translate(${70 + i * 130} ${y - 40})`}><ellipse rx={52} ry={24} fill="url(#vcCarneG)" stroke={c} strokeWidth={7} /><rect x={-24} y={-62} width={48} height={22} rx={4} fill="#FFF4DE" /></g>)}
        <path d={`M-100 ${y - 150} L1180 ${y - 150}`} stroke="#E8FBFF" strokeWidth={6} opacity={0.7} />
        <path d={`M120 ${y - 140} l-60 120 M620 ${y - 140} l-60 120`} stroke="#fff" strokeWidth={10} opacity={0.18} />
      </g>
    ) : null}
    <rect x={-100} y={y} width={1280} height={500} fill="url(#vcMadG)" filter="url(#vcMad)" />
    <rect x={-100} y={y} width={1280} height={24} fill="#E2A868" />
  </g>
);

// Pizarra azul con cuadrícula de tiza
const Pizarra: React.FC<{t: number}> = ({t}) => (
  <g>
    <rect x={-400} y={-400} width={1880} height={2800} fill="url(#vcPiz)" />
    {Array.from({length: 14}, (_, i) => <path key={i} d={`M${-100 + i * 100} 300 L${-100 + i * 100} 1800`} stroke="#9EC0D8" strokeWidth={2} opacity={0.08} />)}
    {Array.from({length: 16}, (_, i) => <path key={`h${i}`} d={`M-200 ${300 + i * 100} L1300 ${300 + i * 100}`} stroke="#9EC0D8" strokeWidth={2} opacity={0.08} />)}
    {Array.from({length: 7}, (_, i) => <path key={`m${i}`} d={`M${80 + rnd(i, 21) * 900} ${520 + rnd(i, 22) * 1000} q30 -20 60 0 t60 0`} stroke="#E8F2F8" strokeWidth={4} fill="none" opacity={0.07} />)}
    <ellipse cx={300} cy={700} rx={500} ry={420} fill="url(#vcFoco)" opacity={0.35} />
    <Motas t={t} n={12} c="#F4F8FF" />
    <rect x={-400} y={1600} width={1880} height={40} fill="#8A5A30" />
    <Techo />
  </g>
);
// ═══ ESCENAS ═══
const Cartel: React.FC<{x: number; y: number; texto: string; w?: number}> = ({x, y, texto, w = 300}) => (
  <g transform={`translate(${x} ${y})`}>
    <g filter="url(#vcMad)"><rect x={-w / 2} y={-80} width={w} height={160} rx={14} fill="#6A3A1A" /></g>
    <rect x={-w / 2 + 16} y={-64} width={w - 32} height={128} rx={8} fill="#1C2C38" />
    <Txt x={0} y={18} s={54} c="#F4F8FF">{texto}</Txt>
  </g>
);
const Badge: React.FC<{x: number; y: number; n: string; k: number; c?: string; s?: number}> = ({x, y, n, k, c = '#FFF7E6', s = 1}) => (k <= 0 ? null : (
  <g transform={`translate(${x} ${y}) scale(${back(k) * s})`}>
    <circle r={36} fill={c} stroke="#24384A" strokeWidth={6} />
    <Txt x={0} y={15} s={42} c="#24384A">{n}</Txt>
  </g>
));
const MiniVaca: React.FC<{x: number; y: number; s?: number; t: number; z: number[]; id: string; luz?: number}> = ({x, y, s = 0.22, t, z, id, luz = 0}) => (
  <g>
    <ellipse cx={x} cy={y} rx={1500 * s * 0.5} ry={900 * s * 0.5} fill="#0B1A22" opacity={0.55} />
    <ellipse cx={x} cy={y} rx={1500 * s * 0.5} ry={900 * s * 0.5} fill="none" stroke="#FFE08A" strokeWidth={6} opacity={0.4 + 0.6 * luz} />
    <Vaca x={x + 20 * s} y={y - 60 * s} s={s} t={t} id={id} mapa={1} op={solo(...z)} sombra={false} />
  </g>
);

// e0 · «¿De qué parte de la vaca sale tu filete?»
const EscGancho: React.FC<E> = ({t, d, c}) => {
  const tPar = c('parte'), tSa = c('sale'), tFi = c('filete');
  const z = lerp(1, 1.08, easeOut(prog(t, 0, d)));
  const preg = prog(t, tPar - 0.05, tPar + 0.25);
  const ven = easeOut(prog(t, tSa - 0.1, tSa + 0.25));
  const salta = Math.sin(prog(t, tFi, tFi + 0.4) * Math.PI);
  const fl = easeOut(prog(t, tFi - 0.1, tFi + 0.3));
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={z} fx={540} fy={1000}>
        <Carniceria t={t} />
        <Cartel x={830} y={590} texto="¿DÓNDE?" />
        <ellipse cx={570} cy={900} rx={520} ry={380} fill="url(#vcHalo)" opacity={0.5} />
        <Vaca x={575} y={950} s={0.68} t={t} id="g0" ventana={ven} boca={t > tFi ? 'o' : 'feliz'} mx={t > tSa ? 0.8 : -0.3} my={t > tSa ? -0.2 : 0.3} cab={t > tSa ? 6 : 0} />
        <Pregunta x={690} y={740 - preg * 20} s={0.9} k={preg} r={Math.sin(t * 4) * 6} />
        <Chispas x={684} y={896} k={prog(t, tSa, tSa + 0.4)} R={170} />
        <Mostrador y={1420} vitrina={false} />
        <g filter="url(#vcMad)"><rect x={90} y={1350} width={230} height={80} rx={12} fill="#9A5E2E" /></g>
        <Cuchillo x={210} y={1290} s={0.6} r={-10} />
        <Plato x={790} y={1450} s={0.85} />
        <Vaho t={t} x={790} y={1380} w={180} n={5} alto={260} o={0.35} />
        <Medallon x={790} y={1416 - salta * 90} s={0.9} r={salta * -10} t={t} cocido boca={t > tFi ? 'risa' : 'feliz'} mx={-1} my={-0.7} />
        {fl > 0 ? <path d="M720 1340 Q560 1150 670 990" stroke="#FFE08A" strokeWidth={10} fill="none" strokeDasharray="20 16" pathLength={1000} strokeDashoffset={(1 - fl) * 1000} strokeLinecap="round" /> : null}
      </Cam>
      <Vin />
    </g>
  );
};

// e1 · «Te la enseño entera, pieza a pieza.»
const EscEntera: React.FC<E> = ({t, c}) => {
  const tEn = c('entera'), tP = c('pieza');
  const lin = easeOut(prog(t, tEn - 0.4, tEn + 0.4));
  if (t < tP - 0.05) {
    const ang = Math.PI * 1.15 + lin * Math.PI * 2;
    const tz = {x: 650 + Math.cos(ang) * 420, y: 980 + Math.sin(ang) * 200};
    return (
      <g>
        <LuzDefs /><MisDefs />
        <Cam z={lerp(1, 1.05, ease(prog(t, 0, tP)))} fx={560} fy={1000}>
          <Pizarra t={t} />
          <Txt x={170} y={1500} s={60} c="#E8F2F8" o={0.25}>VACA</Txt>
          <Vaca x={660} y={1000} s={0.9} t={t} id="e1a" linea={lin} boca={lin > 0.15 && lin < 0.98 ? 'risa' : 'feliz'} mx={lerp(-0.6, 0.6, lin)} my={0.4} pata={Math.sin(t * 16) * 8 * Math.sin(lin * Math.PI)} />
          {lin > 0 && lin < 1 ? (
            <g transform={`translate(${tz.x} ${tz.y}) rotate(-30)`}>
              <rect x={-14} y={-60} width={28} height={90} rx={8} fill="#F4F8FF" />
              {[0, 1, 2].map((i) => <circle key={i} cx={(rnd(i + Math.floor(t * 12), 3) - 0.5) * 60} cy={40 + rnd(i, 4) * 30} r={5} fill="#F4F8FF" opacity={0.6} />)}
            </g>
          ) : null}
          {lin > 0.15 ? [0, 1, 2].map((i) => <path key={i} d={`M${170 + i * 40} ${730 - i * 30} q14 -14 28 0`} stroke="#FFE08A" strokeWidth={6} fill="none" opacity={Math.sin(lin * Math.PI)} />) : null}
        </Cam>
        <Vin />
      </g>
    );
  }
  const tb = t - tP;
  const ops = ZC.map((_, i) => back(prog(tb, i * 0.09, i * 0.09 + 0.18)));
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={lerp(0.98, 1.04, easeOut(prog(tb, 0, 1)))} fx={540} fy={990}>
        <Pizarra t={t} />
        <Vaca x={575} y={970} s={0.72} t={t} id="e1b" mapa={1} op={ops.map((o) => clamp(o))} linea={1} cortes={prog(tb, 0.7, 0.9)} boca="risa" mx={0.5} my={0.4} />
        {ZK.map((k, i) => <Badge key={i} x={575 + k.x * 0.72} y={970 + k.y * 0.72} n={String(i + 1)} k={prog(tb, i * 0.09, i * 0.09 + 0.2)} s={0.8} />)}
        <g transform={`translate(820 1430) scale(${back(prog(tb, 0.75, 0.95))})`}>
          <circle r={86} fill="#E3A72F" stroke="#FFF7E6" strokeWidth={8} />
          <Txt x={0} y={40} s={120} c="#24384A">8</Txt>
        </g>
      </Cam>
      <Vin />
    </g>
  );
};

// e2 · «Ocho piezas grandes: los cortes primarios.»
const EscOcho: React.FC<E> = ({t, d, c}) => {
  const tO = c('Ocho'), tCo = c('cortes');
  const VX = 560, VY = 800, VS = 0.55;
  const bx = (i: number) => 230 + (i % 4) * 205, by = (i: number) => (i < 4 ? 1200 : 1370);
  const cae = easeIn(prog(t, tCo - 0.22, tCo));
  const sh = golpe(t, tCo, 0.35);
  const ks = ZC.map((_, i) => ease(prog(t, tCo + 0.06 + i * 0.05, tCo + 0.42 + i * 0.05)));
  const fuera = ks.map((k, i) => (k > 0 ? i : -1)).filter((i) => i >= 0);
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={1 + 0.06 * easeOut(prog(t, tCo, tCo + 0.15))} fx={540 + Math.sin(t * 70) * 14 * sh} fy={980}>
        <Carniceria t={t} suelo={1090} />
        <Mostrador y={1100} vitrina={false} />
        <Vaca x={VX} y={VY} s={VS} t={t} id="e2" mapa={1} op={ZC.map((_, i) => 0.3 + 0.7 * prog(t, tO + i * 0.06, tO + i * 0.06 + 0.1))} cortes={1} fuera={fuera} boca={t > tCo && t < tCo + 0.5 ? 'o' : 'risa'} mx={0.6} my={0.5} />
        <g transform={`translate(940 600) scale(${back(prog(t, tO - 0.05, tO + 0.2))})`}><Txt x={0} y={60} s={190} c="#E3A72F">8</Txt></g>
        {ZC.map((_, i) => <Bandeja key={i} x={bx(i)} y={by(i)} n={i + 1} s={0.95} luz={golpe(t, tCo + 0.42 + i * 0.05, 0.4)} />)}
        {ks.map((k, i) => (k > 0 ? <Trozo key={i} i={i} x={lerp(VX + ZK[i].x * VS, bx(i), k)} y={lerp(VY + ZK[i].y * VS, by(i) - 26, k) - Math.sin(k * Math.PI) * 160} s={lerp(0.7, 0.95, k)} r={(1 - k) * 90} /> : null))}
        {t < tCo + 0.4 ? <Cuchillo x={960} y={lerp(-300, 1000, cae)} s={1.1} r={-90} /> : <Cuchillo x={960} y={1000} s={1.1} r={-90} />}
        <Chispas x={960} y={1090} k={prog(t, tCo, tCo + 0.35)} R={190} c="#FFF7E6" />
        <Fuente x={540} y={1500} texto="IMPS · PMC" k={prog(t, tO, tO + 0.3)} />
      </Cam>
      <Vin />
    </g>
  );
};

// e3 · «Delante, chambarete: guiso lento. Abajo, pecho: barbacoa texana.»
const EscChambarete: React.FC<E> = ({t, d, c}) => {
  const tDe = c('Delante'), tCh = c('chambarete'), tGu = c('guiso'), tLe = c('lento'), tAb = c('Abajo'), tPe = c('pecho'), tBa = c('barbacoa'), tTe = c('texana');
  if (t < tAb - 0.05) {
    const k = prog(t, tCh - 0.1, tCh + 0.4);
    const px = lerp(250, 560, ease(k)), py = lerp(1080, 1150, ease(k)) - Math.sin(k * Math.PI) * 320;
    const giro = t * 30 + 2200 * ease(prog(t, tGu - 0.1, tLe + 0.5));
    return (
      <g>
        <LuzDefs /><MisDefs />
        <Cam z={lerp(1, 1.07, easeOut(prog(t, 0, tAb)))} fx={540} fy={1030}>
          <rect x={-400} y={-400} width={1880} height={2800} fill="url(#vcNoche)" />
          {Array.from({length: 11 * 9}, (_, i) => <rect key={i} x={-200 + (i % 11) * 140} y={420 + Math.floor(i / 11) * 110} width={132} height={102} rx={8} fill="#2C5E7A" opacity={0.18 + rnd(i, 9) * 0.06} />)}
          <ellipse cx={560} cy={1150} rx={620} ry={520} fill="url(#vcBrasa)" opacity={0.35} />
          <rect x={-400} y={1300} width={1880} height={800} fill="url(#vcHierro)" />
          <rect x={-400} y={1300} width={1880} height={16} fill="#7A8A96" />
          {[340, 780].map((xx) => <ellipse key={xx} cx={xx} cy={1420} rx={130} ry={26} fill="#2A86E0" opacity={0.35} />)}
          <MiniVaca x={230} y={640} t={t} z={[5]} id="e3m" luz={golpe(t, tDe, 0.6)} />
          <Reloj x={850} y={650} s={1} a={giro} />
          <Vaho t={t} x={560} y={1120} w={300} n={8} alto={500} o={0.45} />
          <Olla x={560} y={1200} s={1.05} t={t} hierve={0.6 + 0.4 * prog(t, tGu, tGu + 0.3)} />
          <Chambarete x={px} y={py} s={0.85} r={k > 0 && k < 1 ? k * 360 : 0} t={t} boca={k >= 1 ? 'risa' : t > tCh - 0.2 ? 'o' : 'feliz'} mx={0.4} my={-0.5} />
          <Chispas x={560} y={1150} k={prog(t, tCh + 0.4, tCh + 0.8)} c="#9FE0FF" />
          {/* zanahoria y cebolla sobre la encimera */}
          <g transform="translate(150 1290) rotate(-20)"><path d="M0 -18 L170 0 L0 18 Q-14 0 0 -18Z" fill="#F28A2E" /><path d="M-6 -10 l-40 -24 M-6 0 l-46 0 M-6 10 l-40 24" stroke="#3E9E3A" strokeWidth={8} strokeLinecap="round" /></g>
          <g transform="translate(900 1260)" filter="url(#vcCarne)"><path d="M0 -70 Q60 -30 56 20 Q50 60 0 62 Q-50 60 -56 20 Q-60 -30 0 -70Z" fill="#E9B87A" /><path d="M0 -70 L0 -100" stroke="#8A6A3A" strokeWidth={6} /></g>
          <Rot x={810} y={930} ax={px + 60} ay={py} k={prog(t, tCh, tCh + 0.25)}>CHAMBARETE</Rot>
        </Cam>
        <Vin />
      </g>
    );
  }
  const kb = ease(prog(t, tPe - 0.25, tPe + 0.05));
  const by = lerp(560, 1070, kb) - golpe(t, tPe + 0.05, 0.3) * 30;
  const bark = ease(prog(t, tBa - 0.1, tTe + 0.2));
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={lerp(1.05, 1, easeOut(prog(t, tAb, d)))} fx={540} fy={1000}>
        <rect x={-400} y={-400} width={1880} height={2800} fill="url(#vcOcaso)" />
        <circle cx={300} cy={1040} r={140} fill="#FFD27A" opacity={0.75} />
        <path d="M-300 1180 Q100 1060 400 1150 Q700 1060 1400 1160 L1400 2000 L-300 2000Z" fill="#5A2E3A" />
        <path d="M-300 1300 Q200 1220 600 1290 Q900 1240 1400 1300 L1400 2000 L-300 2000Z" fill="#3A1E24" />
        {[[110, 1180, 1], [990, 1160, 0.8]].map(([x, y, s], i) => (
          <g key={i} transform={`translate(${x} ${y}) scale(${s})`} fill="#1E4A3A"><rect x={-26} y={-260} width={52} height={270} rx={26} /><path d="M-26 -120 L-80 -120 L-80 -200" stroke="#1E4A3A" strokeWidth={40} fill="none" strokeLinecap="round" strokeLinejoin="round" /><path d="M26 -80 L76 -80 L76 -170" stroke="#1E4A3A" strokeWidth={40} fill="none" strokeLinecap="round" strokeLinejoin="round" /></g>
        ))}
        <MiniVaca x={230} y={640} t={t} z={[4]} id="e3n" luz={golpe(t, tAb, 0.6)} />
        {prog(t, tTe - 0.05, tTe + 0.2) > 0 ? <Estrella x={860} y={640} s={1.6 * back(prog(t, tTe - 0.05, tTe + 0.2))} c="#FFE08A" r={t * 30} /> : null}
        <Vaho t={t} x={830} y={880} w={90} n={7} alto={420} o={0.5} />
        <g filter="url(#vcMet)">
          <rect x={790} y={880} width={70} height={240} fill="#1E2226" />
          <rect x={250} y={1120} width={600} height={240} rx={110} fill="url(#vcHierro)" />
          <rect x={150} y={1200} width={140} height={150} rx={16} fill="#2A2E34" />
          <rect x={300} y={1350} width={24} height={150} fill="#1E2226" /><rect x={780} y={1350} width={24} height={150} fill="#1E2226" />
        </g>
        <ellipse cx={220} cy={1290} rx={60} ry={30} fill="url(#vcBrasa)" opacity={0.6 + 0.3 * Math.sin(t * 9)} />
        {Array.from({length: 9}, (_, i) => <rect key={i} x={270 + i * 64} y={1112} width={8} height={22} fill="#9AA8B2" />)}
        <rect x={260} y={1112} width={580} height={10} rx={5} fill="#9AA8B2" />
        <Vaho t={t + 1} x={550} y={1060} w={360} n={6} alto={300} o={0.3 * bark} />
        <Pecho x={550} y={by} s={1.05} t={t} bark={bark} sombrero={back(prog(t, tTe - 0.05, tTe + 0.25))} boca={t < tPe + 0.3 ? 'o' : 'risa'} mx={-0.2} my={-0.4} />
        <Rot x={830} y={1480} ax={640} ay={by + 60} k={prog(t, tPe, tPe + 0.25)}>PECHO</Rot>
      </Cam>
      <Vin />
    </g>
  );
};

// e4 · «Aguja o diezmillo: guisos. Pierna: asados magros.»
const EscAguja: React.FC<E> = ({t, d, c}) => {
  const tAg = c('Aguja'), tO = c('o'), tDi = c('diezmillo'), tGs = c('guisos'), tPi = c('Pierna'), tAs = c('asados'), tMa = c('magros');
  if (t < tPi - 0.05) {
    const bal = Math.sin(t * 2.4) * 7 + golpe(t, tAg, 0.5) * 10;
    return (
      <g>
        <LuzDefs /><MisDefs />
        <Cam z={lerp(1.08, 1, easeOut(prog(t, 0, tPi)))} fx={540} fy={1000}>
          <Carniceria t={t} suelo={1460} />
          <MiniVaca x={860} y={640} s={0.2} t={t} z={[0]} id="e4m" luz={golpe(t, tAg, 0.6)} />
          <g transform={`rotate(${bal} 540 478)`}>
            <path d="M540 478 L540 700 q0 40 -30 40" stroke="#B4C0C8" strokeWidth={12} fill="none" strokeLinecap="round" />
            <Aguja x={540} y={880} s={1.15} t={t} boca={t > tGs ? 'risa' : 'feliz'} mx={Math.sin(t * 3) * 0.5} my={0.3} />
          </g>
          <Rot x={230} y={1130} ax={440} ay={930} k={prog(t, tAg, tAg + 0.25)}>AGUJA</Rot>
          <Rot x={820} y={1130} ax={650} ay={930} k={prog(t, tDi, tDi + 0.25)}>DIEZMILLO</Rot>
          <g transform={`translate(520 1150) scale(${back(prog(t, tO - 0.05, tO + 0.15))})`}><circle r={46} fill="#E3A72F" /><Txt x={0} y={18} s={56} c="#24384A">o</Txt></g>
          <Mostrador y={1470} vitrina={false} />
          <Vaho t={t} x={540} y={1300} w={260} n={6} alto={300} o={0.4} />
          <Olla x={540} y={1350} s={0.75} t={t} hierve={prog(t, tGs - 0.1, tGs + 0.3)} c="#2E6E8E" />
          {[0, 1, 2].map((i) => { const k = prog(t, tGs - 0.2 + i * 0.1, tGs + 0.15 + i * 0.1); return k > 0 && k < 1 ? <rect key={i} x={500 + i * 30} y={lerp(1010, 1320, easeIn(k))} width={44} height={40} rx={10} fill="#C8433A" stroke="#F6E4CC" strokeWidth={5} transform={`rotate(${k * 200} ${520 + i * 30} ${lerp(1030, 1340, easeIn(k))})`} /> : null; })}
        </Cam>
        <Vin />
      </g>
    );
  }
  const gira = ease(prog(t, tAs - 0.1, d)) * 50;
  const ks = back(prog(t, tMa - 0.05, tMa + 0.25));
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={lerp(1, 1.06, easeOut(prog(t, tPi, d)))} fx={540} fy={1020}>
        <rect x={-400} y={-400} width={1880} height={2800} fill="url(#vcAzul)" />
        {Array.from({length: 9}, (_, i) => <rect key={i} x={-120 + i * 150} y={430} width={8} height={1200} fill="#0C3B38" opacity={0.4} />)}
        <MiniVaca x={860} y={600} s={0.2} t={t} z={[3]} id="e4n" luz={golpe(t, tPi, 0.6)} />
        <Rot x={300} y={600} ax={420} ay={820} k={prog(t, tPi, tPi + 0.25)}>PIERNA</Rot>
        <g filter="url(#vcMet)">
          <rect x={110} y={720} width={860} height={780} rx={40} fill="#2A2E34" />
          <rect x={110} y={720} width={860} height={110} rx={40} fill="#3A4048" />
        </g>
        {[260, 400, 540].map((xx, i) => <g key={xx}><circle cx={xx} cy={775} r={28} fill="#B4C0C8" /><rect x={xx - 4} y={752} width={8} height={24} fill="#2A2E34" transform={`rotate(${i * 50 + gira} ${xx} 775)`} /></g>)}
        <rect x={680} y={750} width={220} height={52} rx={10} fill="#0B1A12" /><Txt x={790} y={790} s={42} c="#7CF0C0">180°</Txt>
        <rect x={170} y={870} width={740} height={570} rx={30} fill="#1A0E08" />
        <ellipse cx={540} cy={1160} rx={360} ry={270} fill="url(#vcBrasa)" opacity={0.75} />
        {[0, 1, 2, 3, 4, 5].map((i) => <rect key={i} x={200 + i * 130} y={1420} width={90} height={12} rx={6} fill="#FF7A2A" opacity={0.6 + 0.4 * Math.sin(t * 8 + i)} />)}
        <rect x={190} y={1250} width={700} height={10} fill="#9AA8B2" />
        <line x1={190} y1={1080} x2={890} y2={1080} stroke="#9AA8B2" strokeWidth={10} />
        <Asado x={540} y={1080} s={1.05} r={gira} t={t} dorado={ease(prog(t, tAs - 0.1, d)) * 0.8} boca={t > tMa ? 'risa' : 'feliz'} mx={0.6} my={0.2} />
        <rect x={170} y={870} width={740} height={570} rx={30} fill="url(#vcLupa)" />
        <path d="M230 920 L330 1380 M300 920 L360 1180" stroke="#fff" strokeWidth={14} opacity={0.12} strokeLinecap="round" />
        {ks > 0 ? (
          <g transform={`translate(${lerp(700, 790, ks)} ${lerp(1200, 1370, ks)}) rotate(-12) scale(${ks})`}>
            <g filter="url(#vcCarne)"><ellipse rx={130} ry={90} fill="#E07068" /><ellipse rx={130} ry={90} fill="none" stroke="#8E4424" strokeWidth={14} /></g>
            <path d="M-90 -20 Q0 -40 90 -10 M-80 30 Q0 10 80 40" stroke="#F4A498" strokeWidth={5} fill="none" />
          </g>
        ) : null}
        <Rot x={760} y={1580 - 60} ax={790} ay={1340} k={prog(t, tMa, tMa + 0.25)}>MAGRO</Rot>
      </Cam>
      <Vin />
    </g>
  );
};

// e5 · «Pero en medio hay una pieza escondida.»
const EscEscondida: React.FC<E> = ({t, d, c}) => {
  const tMe = c('medio'), tEs = c('escondida');
  const sx = lerp(260, 690, ease(prog(t, 0, tMe + 0.2)));
  const lu = easeOut(prog(t, tEs - 0.25, tEs + 0.1));
  const LX = lerp(1300, 690, lu), LY = lerp(1300, 940, lu);
  return (
    <g>
      <LuzDefs /><MisDefs />
      <defs><radialGradient id="vcSpot" gradientUnits="userSpaceOnUse" cx={sx} cy={930} r={460}><stop offset="0" stopColor="#05080C" stopOpacity="0" /><stop offset="0.6" stopColor="#05080C" stopOpacity="0.15" /><stop offset="1" stopColor="#05080C" stopOpacity="0.6" /></radialGradient></defs>
      <Cam z={lerp(1, 1.08, easeOut(prog(t, 0, d)))} fx={lerp(540, 590, ease(prog(t, 0, d)))} fy={lerp(1000, 960, ease(prog(t, 0, d)))}>
        <rect x={-400} y={-400} width={1880} height={2800} fill="#0E1A26" />
        {Array.from({length: 13 * 10}, (_, i) => <rect key={i} x={-240 + (i % 13) * 124} y={430 + Math.floor(i / 13) * 124 - 372} width={116} height={116} rx={10} fill="#2A5A66" opacity={0.18} />)}
        <path d={`M${sx - 60} 300 L${sx + 60} 300 L${sx + 420} 1500 L${sx - 420} 1500 Z`} fill="url(#vcRayo)" opacity={0.9} />
        <Vaca x={580} y={1000} s={0.8} t={t} id="e5" mapa={1} op={solo(1, 2)} boca={t > tMe ? 'o' : 'feliz'} mx={t > tMe ? 0.9 : 0} my={-0.4} cab={t > tMe ? 8 : 0} />
        <ellipse cx={660} cy={950} rx={210} ry={36} fill="#3A0E10" opacity={0.45} />
        <rect x={-400} y={-400} width={1880} height={2800} fill="url(#vcSpot)" />
        {[0, 1, 2, 3, 4].map((i) => <Pregunta key={i} x={200 + i * 180} y={620 + Math.sin(t * 2 + i) * 30 + (i % 2) * 80} s={0.35} k={prog(t, 0.1 + i * 0.1, 0.4 + i * 0.1)} c="#FFE08A" r={Math.sin(t * 3 + i) * 12} />)}
        {lu > 0 ? (
          <g>
            <line x1={LX + 110} y1={LY + 110} x2={LX + 260} y2={LY + 260} stroke="#6A3A1A" strokeWidth={44} strokeLinecap="round" />
            <clipPath id="vcLupaC"><circle cx={LX} cy={LY} r={150} /></clipPath>
            <g clipPath="url(#vcLupaC)">
              <rect x={LX - 160} y={LY - 160} width={320} height={320} fill="#B8403A" />
              {[0, 1, 2, 3].map((i) => <path key={i} d={`M${LX - 160} ${LY - 110 + i * 40} q160 -16 320 0`} stroke="#F7B5A8" strokeWidth={5} fill="none" opacity={0.5} />)}
              <Tubo x={LX + 30} y={LY + 20} s={0.62} t={t} boca={t > tEs + 0.15 ? 'risa' : 'feliz'} mx={-0.8} my={-0.3} />
            </g>
            <circle cx={LX} cy={LY} r={150} fill="url(#vcLupa)" stroke="#E3A72F" strokeWidth={20} />
          </g>
        ) : null}
        <Chispas x={690} y={940} k={prog(t, tEs + 0.1, tEs + 0.5)} R={220} />
      </Cam>
      <Vin />
    </g>
  );
};
const Costilla: React.FC<{d: string; luz?: number}> = ({d, luz = 0}) => (
  <g><path d={d} stroke="#C9B48C" strokeWidth={50} fill="none" strokeLinecap="round" /><path d={d} stroke="url(#vcHueso)" strokeWidth={38} fill="none" strokeLinecap="round" />{luz > 0 ? <path d={d} stroke="#FFF3C0" strokeWidth={40} fill="none" strokeLinecap="round" opacity={luz} /> : null}</g>
);

// e6 · «Costillar: el ribeye, el de más sabor. ¿Y el más tierno?»
const EscCostillar: React.FC<E> = ({t, d, c}) => {
  const tCo = c('Costillar'), tRi = c('ribeye'), tEl = c('el', 1), tSa = c('sabor'), tY = c('Y'), tTi = c('tierno');
  if (t < tEl - 0.05) {
    const sq = golpe(t, tRi, 0.35);
    return (
      <g>
        <LuzDefs /><MisDefs />
        <Cam z={lerp(1.12, 1, easeOut(prog(t, 0, tEl)))} fx={540} fy={1000}>
          <rect x={-400} y={-400} width={1880} height={2800} fill="url(#vcPiz)" />
          <ellipse cx={540} cy={1000} rx={560} ry={560} fill="#5E1418" />
          <ellipse cx={540} cy={1000} rx={520} ry={520} fill="#8E2421" />
          {Array.from({length: 14}, (_, i) => <path key={i} d={`M540 1000 L${540 + Math.cos(i * 0.45) * 520} ${1000 + Math.sin(i * 0.45) * 520}`} stroke="#B8403A" strokeWidth={6} opacity={0.4} />)}
          <ellipse cx={540} cy={1000} rx={380} ry={300} fill="url(#vcHalo)" opacity={0.6 + 0.4 * sq} />
          {[-1, 1].map((l) => [0, 1, 2].map((k) => <Costilla key={`${l}${k}`} d={`M${540 + l * 60} ${640 + k * 30} Q${540 + l * (430 - k * 40)} ${700 + k * 120} ${540 + l * (360 - k * 60)} ${1300 + k * 40}`} luz={golpe(t, tCo + k * 0.08, 0.4)} />))}
          <g filter="url(#vcMet)"><path d="M470 560 Q540 500 610 560 L590 660 Q540 690 490 660 Z" fill="url(#vcHueso)" /></g>
          <Ribeye x={540} y={1010} s={1.5 * (1 + sq * 0.06)} t={t} boca={t > tRi ? 'risa' : 'feliz'} mx={-0.3} my={-0.2} />
          <Rot x={540} y={1470} ax={540} ay={1300} k={prog(t, tCo, tCo + 0.25)}>COSTILLAR</Rot>
          <Rot x={250} y={700} ax={420} ay={900} k={prog(t, tRi, tRi + 0.25)}>RIBEYE</Rot>
          <Chispas x={540} y={1000} k={prog(t, tRi, tRi + 0.45)} R={330} />
          <MiniVaca x={850} y={700} s={0.2} t={t} z={[1]} id="e6m" luz={golpe(t, tCo, 0.6)} />
        </Cam>
        <Vin />
      </g>
    );
  }
  const kt = prog(t, tTi - 0.05, tTi + 0.25);
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={lerp(1, 1.08, easeOut(prog(t, tEl, d)))} fx={lerp(520, 600, ease(prog(t, tY, d)))} fy={1020}>
        <rect x={-400} y={-400} width={1880} height={2800} fill="url(#vcAzul)" />
        {Array.from({length: 13 * 9}, (_, i) => <rect key={i} x={-240 + (i % 13) * 124} y={430 + Math.floor(i / 13) * 124 - 124} width={116} height={116} rx={10} fill="#3AA493" opacity={0.14} />)}
        <path d="M-200 360 L300 360 L1100 1400 L500 1400 Z" fill="url(#vcRayo)" />
        <rect x={-400} y={1330} width={1880} height={800} fill="url(#vcHierro)" />
        <rect x={-400} y={1330} width={1880} height={14} fill="#7A8A96" />
        {[0, 1, 2, 3, 4, 5, 6].map((i) => <path key={i} d={`M${330 + i * 50} 1330 q${Math.sin(t * 12 + i) * 10} -40 0 -70`} stroke={i % 2 ? '#3A9AF0' : '#FF9A3A'} strokeWidth={14} fill="none" strokeLinecap="round" opacity={0.85} />)}
        {[0, 1, 2, 3].map((i) => { const q = (t * 0.6 + i / 4) % 1; return <path key={`a${i}`} d={`M${440 + i * 50} ${1000 - q * 420} q30 -40 0 -80 q-30 -40 0 -80`} stroke="#FFE9C4" strokeWidth={8} fill="none" opacity={Math.sin(q * Math.PI) * 0.7} strokeLinecap="round" />; })}
        <g filter="url(#vcMet)">
          <rect x={790} y={1150} width={330} height={56} rx={28} fill="#1E2226" />
          <ellipse cx={520} cy={1190} rx={340} ry={150} fill="#15181C" />
          <ellipse cx={520} cy={1176} rx={300} ry={124} fill="#2A2E34" />
        </g>
        <Ribeye x={510} y={1160} s={0.95} t={t} dorado={0.5} boca={t > tTi ? 'o' : 'risa'} mx={t > tTi ? 1 : 0} my={t > tTi ? -1 : -0.3} />
        {Array.from({length: 10}, (_, i) => { const q = (t * 2.4 + rnd(i, 51)) % 1; return <circle key={i} cx={320 + rnd(i, 52) * 400 + (rnd(i, 53) - 0.5) * 200 * q} cy={1120 - Math.sin(q * Math.PI) * 120} r={6} fill="#FFE9B0" opacity={1 - q} />; })}
        <g transform="translate(160 1250) rotate(-25)"><path d="M0 0 L240 0" stroke="#2E6E2A" strokeWidth={8} />{Array.from({length: 9}, (_, i) => <path key={i} d={`M${20 + i * 24} 0 l${i % 2 ? 14 : -14} ${i % 2 ? 30 : -30}`} stroke="#4E9A3A" strokeWidth={10} strokeLinecap="round" />)}</g>
        <g transform="translate(860 1320)" filter="url(#vcCarne)"><path d="M0 -60 Q50 -40 46 10 Q40 46 0 48 Q-40 46 -46 10 Q-50 -40 0 -60Z" fill="#F4EBDD" /><path d="M0 -60 L0 40 M-26 -40 Q-36 10 -20 40 M26 -40 Q36 10 20 40" stroke="#D9C8AE" strokeWidth={4} fill="none" /></g>
        {prog(t, tSa - 0.05, tSa + 0.2) > 0 ? <Estrella x={300} y={760} s={1.2 * back(prog(t, tSa - 0.05, tSa + 0.2))} r={t * 20} /> : null}
        <Rot x={420} y={880} ax={480} ay={1060} k={prog(t, tSa, tSa + 0.25)}>SABOR</Rot>
        {kt > 0 ? (
          <g transform={`translate(860 760) scale(${back(kt)})`}>
            <ellipse rx={130} ry={64} fill="#FFF7E6" fillOpacity={0.08} stroke="#FFF7E6" strokeWidth={8} strokeDasharray="20 14" />
            <path d="M-130 0 L-130 60 A130 64 0 0 0 130 60 L130 0" stroke="#FFF7E6" strokeWidth={8} strokeDasharray="20 14" fill="none" />
            <Pregunta x={0} y={-130} s={0.7} k={1} r={Math.sin(t * 6) * 8} />
          </g>
        ) : null}
      </Cam>
      <Vin />
    </g>
  );
};

const Taco: React.FC<{x: number; y: number; s?: number; t: number; mx?: number; r?: number}> = ({x, y, s = 1, t, mx = 0, r = 0}) => (
  <g transform={tr(x, y, s, r)}>
    <path d="M-120 20 Q-70 -60 0 -50 Q70 -60 120 20" stroke="none" fill="#7A2A1E" />
    {[-70, -30, 10, 50, 80].map((xx, i) => <circle key={i} cx={xx} cy={-30 + (i % 2) * 10} r={12} fill={i % 2 ? '#3E9E3A' : '#F4EBDD'} />)}
    <g filter="url(#vMiga)"><path d="M-130 20 Q-130 -70 0 -80 Q130 -70 130 20 Q100 70 0 72 Q-100 70 -130 20Z" fill="#EFC35A" transform="translate(0 30) scale(1 0.7)" /></g>
    <Cara t={t} x={0} y={36} s={0.3} mx={mx} />
  </g>
);

// e7 · «Bajo las costillas, arrachera o entraña; luego, la falda.»
const EscArrachera: React.FC<E> = ({t, d, c}) => {
  const tCs = c('costillas'), tAr = c('arrachera'), tEn = c('entraña'), tLu = c('luego'), tFa = c('falda');
  if (t < tLu - 0.05) {
    const ola = 0.3 + 0.7 * prog(t, tAr - 0.1, tAr + 0.2);
    return (
      <g>
        <LuzDefs /><MisDefs />
        <Cam z={lerp(1, 1.06, easeOut(prog(t, 0, tLu)))} fx={540} fy={lerp(940, 1020, ease(prog(t, 0, tAr)))}>
          <rect x={-400} y={-400} width={1880} height={2800} fill="url(#vcPiz)" />
          <path d="M-100 480 Q540 440 1180 480 L1180 1420 Q540 1500 -100 1420 Z" fill="#F4EBDD" />
          <path d="M-100 510 Q540 470 1180 510 L1180 1390 Q540 1470 -100 1390 Z" fill="#8E2421" />
          {Array.from({length: 7}, (_, i) => <Costilla key={i} d={`M${60 + i * 160} 530 Q${110 + i * 160} 700 ${80 + i * 160} 900`} luz={golpe(t, tCs + i * 0.04, 0.4)} />)}
          {Array.from({length: 7}, (_, i) => <path key={`m${i}`} d={`M${140 + i * 160} 540 L${140 + i * 160} 900`} stroke="#C2483E" strokeWidth={50} opacity={0.5} />)}
          <rect x={-100} y={940} width={1280} height={220} fill="#5E1418" />
          <Arrachera x={560} y={1050} s={1.55} t={t} ola={ola} boca={t > tAr ? 'risa' : 'feliz'} mx={0.3} w={600} />
          <path d="M-100 1200 Q540 1240 1180 1200" stroke="#F6E4CC" strokeWidth={30} fill="none" opacity={0.85} />
          <Rot x={330} y={1310} ax={420} ay={1100} k={prog(t, tAr, tAr + 0.25)}>ARRACHERA</Rot>
          <Rot x={760} y={1310} ax={680} ay={1100} k={prog(t, tEn, tEn + 0.25)}>ENTRAÑA</Rot>
          <g transform={`translate(160 ${1460 - Math.abs(Math.sin(t * 10)) * 14 * prog(t, tAr, tAr + 0.2)}) scale(0.62)`}><CabezaVaca t={t} boca={t > tAr ? 'risa' : 'feliz'} mx={0.8} my={-0.6} r={Math.sin(t * 9) * 6 * prog(t, tAr, tAr + 0.2)} /></g>
          <MiniVaca x={850} y={1470} s={0.17} t={t} z={[6]} id="e7m" luz={golpe(t, tAr, 0.6)} />
        </Cam>
        <Vin />
      </g>
    );
  }
  const kf = prog(t, tFa - 0.25, tFa + 0.15);
  const fx = lerp(220, 540, ease(kf)), fy = lerp(640, 1220, ease(kf)) - Math.sin(kf * Math.PI) * 200;
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={lerp(1.06, 1, easeOut(prog(t, tLu, d)))} fx={540} fy={1000}>
        <rect x={-400} y={-400} width={1880} height={2800} fill="#123A5A" />
        {Array.from({length: 9 * 10}, (_, i) => {
          const x = -40 + (i % 9) * 140, y = 430 + Math.floor(i / 9) * 140 - 280;
          return <g key={i} transform={`translate(${x} ${y})`}><rect x={2} y={2} width={136} height={136} fill="#EAF2F4" opacity={0.9} /><circle cx={70} cy={70} r={34} fill="none" stroke="#2A6AB0" strokeWidth={10} /><path d="M70 10 L70 36 M70 104 L70 130 M10 70 L36 70 M104 70 L130 70" stroke="#2A6AB0" strokeWidth={8} /><circle cx={70} cy={70} r={10} fill="#E3A72F" /></g>;
        })}
        <rect x={-400} y={-400} width={1880} height={2800} fill="#0A2238" opacity={0.35} />
        <path d="M-200 360 L300 360 L1100 1400 L500 1400 Z" fill="url(#vcRayo)" />
        <MiniVaca x={230} y={640} t={t} z={[7]} id="e7n" luz={golpe(t, tFa, 0.6)} />
        <Mostrador y={1320} vitrina={false} />
        <g filter="url(#vcMet)"><ellipse cx={540} cy={1300} rx={330} ry={86} fill="#15181C" /><ellipse cx={540} cy={1290} rx={300} ry={70} fill="#2A2E34" /></g>
        <Vaho t={t} x={540} y={1230} w={300} n={5} alto={300} o={0.3} />
        <Falda x={fx} y={fy} s={1.05} r={kf < 1 ? kf * 540 : 0} t={t} boca={kf >= 1 ? 'risa' : 'o'} mx={0.3} my={-0.3} />
        <Chispas x={220} y={640} k={prog(t, tFa - 0.25, tFa + 0.1)} R={140} />
        <Taco x={190} y={1440} s={0.95} t={t} mx={0.9} r={-6} />
        <Taco x={890} y={1440} s={0.95} t={t} mx={-0.9} r={6} />
        <Rot x={820} y={980} ax={640} ay={1200} k={prog(t, tFa, tFa + 0.25)}>FALDA</Rot>
      </Cam>
      <Vin />
    </g>
  );
};

// e8 · «Arriba, el lomo: sirloin, picaña, New York strip. ¿Y la escondida?»
const EscLomo: React.FC<E> = ({t, d, c}) => {
  const tAr = c('Arriba'), tLo = c('lomo'), tSi = c('sirloin'), tPi = c('picaña'), tNe = c('New'), tEs = c('escondida');
  const Barra: React.FC<{y: number; s: number; tiembla: number}> = ({y, s, tiembla}) => (
    <g transform={`translate(540 ${y}) scale(${s})`}>
      <g filter="url(#vcCarne)">
        <rect x={-450} y={-200} width={900} height={400} rx={120} fill="url(#vcCarneG)" />
        <path d="M-450 -80 Q-450 -200 -330 -200 L330 -200 Q450 -200 450 -80 L450 -120 Q0 -150 -450 -120 Z" fill="url(#vcGrasa)" />
        {[0, 1, 2, 3].map((i) => <path key={i} d={`M-400 ${-60 + i * 50} Q0 ${-80 + i * 50} 400 ${-60 + i * 50}`} stroke="#F7B5A8" strokeWidth={5} fill="none" opacity={0.5} />)}
      </g>
      <rect x={-380} y={90} width={760} height={90} rx={45} fill="#3A0E10" />
      <g transform={`translate(${Math.sin(t * 60) * 8 * tiembla} ${-Math.abs(Math.sin(t * 30)) * 10 * tiembla})`}>
        <rect x={-390} y={84} width={780} height={30} rx={15} fill="#E3A72F" />
        <circle cx={0} cy={99} r={16} fill="#8A5A10" />
      </g>
    </g>
  );
  if (t < tNe - 0.05) {
    const sl = prog(t, tSi - 0.05, tSi + 0.2);
    const pk = back(prog(t, tPi - 0.05, tPi + 0.3));
    return (
      <g>
        <LuzDefs /><MisDefs />
        <Cam z={lerp(1, 1.06, easeOut(prog(t, 0, tNe)))} fx={540} fy={1000}>
          <Pizarra t={t} />
          <MiniVaca x={540} y={630} s={0.24} t={t} z={[2]} id="e8m" luz={golpe(t, tAr, 0.6) + golpe(t, tLo, 0.6)} />
          <g filter="url(#vcMad)"><rect x={40} y={1180} width={1000} height={360} rx={40} fill="#B87A45" /></g>
          <Sombra x={540} y={1290} rx={480} ry={40} />
          <Cuchillo x={700} y={1470} s={0.75} r={-4} />
          <g transform="translate(160 1480)"><circle r={36} fill="#F4F8FF" /><circle cx={50} cy={10} r={28} fill="#F4F8FF" opacity={0.9} /></g>
          <Barra y={1080} s={1} tiembla={0} />
          {sl > 0 ? <rect x={90} y={880} width={450} height={400} rx={110} fill="#FFE08A" opacity={0.28 * sl} /> : null}
          <path d={`M560 860 L560 ${lerp(860, 1300, easeOut(prog(t, tLo - 0.1, tLo + 0.3)))}`} stroke="#F4F8FF" strokeWidth={10} strokeDasharray="24 14" />
          <g transform={`translate(270 ${900 - pk * 170}) rotate(${pk * 360 * prog(t, tPi, tPi + 0.4)})`}>
            <Picana x={0} y={0} s={0.85} t={t} boca={t > tPi ? 'risa' : 'feliz'} mx={0.5} my={-0.4} />
            {pk > 0 ? <g><line x1={0} y1={-90} x2={0} y2={-210} stroke="#8A5A30" strokeWidth={8} /><path d="M0 -210 L90 -185 L0 -160 Z" fill="#E8B52E" /></g> : null}
          </g>
          <Rot x={290} y={1420} ax={300} ay={1200} k={prog(t, tSi, tSi + 0.25)}>SIRLOIN</Rot>
          <Rot x={780} y={800} ax={380} ay={900 - pk * 170} k={prog(t, tPi, tPi + 0.25)}>PICAÑA</Rot>
          <Rot x={790} y={1420} ax={800} ay={1150} k={prog(t, tLo, tLo + 0.25)}>LOMO</Rot>
        </Cam>
        <Vin />
      </g>
    );
  }
  const kn = back(prog(t, tNe - 0.05, tNe + 0.25));
  const ke = prog(t, tEs - 0.2, tEs + 0.1);
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={lerp(1.08, 1, easeOut(prog(t, tNe, d)))} fx={540} fy={1000}>
        <rect x={-400} y={-400} width={1880} height={2800} fill="url(#vcCiudad)" />
        {Array.from({length: 11}, (_, i) => { const w = 90 + rnd(i, 71) * 60, h = 360 + rnd(i, 72) * 520, x = -60 + i * 110; return (
          <g key={i}><rect x={x} y={1300 - h} width={w} height={h + 400} fill={i % 2 ? '#141E40' : '#1C2A54'} />
            {Array.from({length: Math.floor(h / 70)}, (_, k) => <rect key={k} x={x + 16 + (k % 2) * 34} y={1330 - h + k * 66} width={18} height={26} fill="#FFD86A" opacity={rnd(i * 20 + k, 73) > 0.45 ? 0.75 : 0.15} />)}</g>); })}
        <path d="M700 520 L708 440 L716 520 Z M690 520 L726 520 L736 980 L680 980 Z" fill="#2A3A6A" />
        <ellipse cx={540} cy={960} rx={430} ry={300} fill="url(#vcHalo)" opacity={0.5} />
        <g transform={`translate(${lerp(-300, 1400, ((t - tNe) * 0.6) % 1)} 1530)`}><rect x={-90} y={-40} width={180} height={60} rx={18} fill="#F2C12E" /><rect x={-50} y={-70} width={100} height={36} rx={10} fill="#F2C12E" /><circle cx={-50} cy={22} r={20} fill="#1A1A1A" /><circle cx={50} cy={22} r={20} fill="#1A1A1A" /></g>
        <g transform={`translate(540 960) scale(${kn}) translate(-540 -960)`}>
          <NYStrip x={540} y={960} s={1.45} t={t} boca="risa" mx={ke > 0 ? 0 : -0.3} my={ke > 0 ? 1 : -0.3} />
        </g>
        <Rot x={540} y={1215} ax={540} ay={1080} k={prog(t, tNe + 0.1, tNe + 0.35)}>NEW YORK STRIP</Rot>
        {ke > 0 ? <g transform={`translate(0 ${(1 - easeOut(ke)) * 400})`}><Barra y={1440} s={0.5} tiembla={prog(t, tEs, tEs + 0.1)} /><Pregunta x={860} y={1350} s={0.5} k={prog(t, tEs, tEs + 0.2)} r={Math.sin(t * 8) * 10} /></g> : null}
      </Cam>
      <Vin />
    </g>
  );
};

const Pesa: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={tr(x, y, s, 0)} filter="url(#vcMet)"><rect x={-90} y={-8} width={180} height={16} rx={8} fill="#9AA8B2" /><rect x={-110} y={-36} width={32} height={72} rx={8} fill="#24384A" /><rect x={78} y={-36} width={32} height={72} rx={8} fill="#24384A" /></g>
);
const Vecino: React.FC<{x: number; y: number; s?: number; t: number; fase?: number; l?: number}> = ({x, y, s = 1, t, fase = 0, l = 1}) => {
  const up = (Math.sin(t * 7 + fase) + 1) / 2;
  const hy = lerp(-150, -250, up);
  return (
    <g transform={tr(x, y, s, 0)}>
      <path d={`M-90 -40 L-110 ${hy} M90 -40 L110 ${hy}`} stroke="#B8403A" strokeWidth={30} strokeLinecap="round" />
      <Pesa x={0} y={hy} s={1.1} />
      <g filter="url(#vcCarne)"><path d={blob(120, 9, 13 + l, 0.18)} fill="url(#vcCarneG)" /><path d="M-80 -20 Q0 -50 80 -10" stroke="#FBE3D6" strokeWidth={7} fill="none" /></g>
      <Cara t={t} x={0} y={-6} s={0.4} mx={l * -0.6} my={-0.4} boca="o" />
      {[0, 1].map((i) => { const q = (t * 1.8 + i * 0.5) % 1; return <path key={i} d="M0 -14 Q10 2 0 10 Q-10 2 0 -14Z" transform={`translate(${l * (70 + i * 20)} ${-80 + q * 70}) scale(1.6)`} fill="#9FE0FF" opacity={1 - q} />; })}
    </g>
  );
};

// e9 · «El filete, dentro del lomo. Casi no trabaja: el más tierno.»
const EscFilete: React.FC<E> = ({t, d, c}) => {
  const tFi = c('filete'), tDe = c('dentro'), tCa = c('Casi'), tTr = c('trabaja'), tTi = c('tierno');
  const Tunel: React.FC = () => (
    <g>
      <rect x={-400} y={-400} width={1880} height={2800} fill="url(#vcTunel)" />
      {Array.from({length: 6}, (_, i) => { const q = ((t * 0.35 + i / 6) % 1); return <ellipse key={i} cx={540} cy={1000} rx={60 + q * q * 900} ry={50 + q * q * 760} fill="none" stroke="#F7B5A8" strokeWidth={4 + q * 16} opacity={0.35 * Math.sin(q * Math.PI)} />; })}
      {Array.from({length: 16}, (_, i) => { const a = (i / 16) * Math.PI * 2; return <path key={`r${i}`} d={`M${540 + Math.cos(a) * 120} ${1000 + Math.sin(a) * 100} L${540 + Math.cos(a) * 1100} ${1000 + Math.sin(a) * 950}`} stroke="#F7B5A8" strokeWidth={5} opacity={0.22} />; })}
    </g>
  );
  if (t < tCa - 0.05) {
    const beam = easeOut(prog(t, tFi - 0.2, tFi + 0.2));
    return (
      <g>
        <LuzDefs /><MisDefs />
        <Cam z={lerp(1, 1.12, ease(prog(t, tDe - 0.2, tCa)))} fx={540} fy={1060}>
          <Tunel />
          <rect x={-400} y={-400} width={1880} height={2800} fill="#12040A" opacity={0.55 - 0.25 * beam} />
          {beam > 0 ? <path d={`M80 520 L180 480 L${lerp(400, 940, beam)} 1300 L${lerp(200, 160, beam)} 1300 Z`} fill="#FFF6D8" opacity={0.22} /> : null}
          <path d="M120 820 L240 1000 M960 820 L840 1000" stroke="#F4EBDD" strokeWidth={8} />
          <path d="M240 1000 Q540 1300 840 1000" stroke="#E3A72F" strokeWidth={14} fill="none" />
          <Tubo x={560} y={1090} s={0.85} r={4} t={t} boca="feliz" mx={0} my={0} />
          <g transform={`translate(560 1090) rotate(4) scale(0.85)`}><rect x={-170 - 70} y={-36} width={140} height={44} rx={20} fill="#3A2A6A" /></g>
          <path d="M240 1000 Q540 1240 840 1000" stroke="#E3A72F" strokeWidth={10} fill="none" strokeDasharray="10 30" />
          {[0, 1, 2].map((i) => { const q = (t * 0.8 + i / 3) % 1; return <Txt key={i} x={420 - q * 120 + i * 10} y={980 - q * 260} s={50 + i * 8} c="#FFF7E6" o={Math.sin(q * Math.PI)}>Z</Txt>; })}
          <g transform="translate(90 520) rotate(30)"><rect x={-40} y={-30} width={150} height={60} rx={14} fill="#24384A" /><circle cx={110} cy={0} r={36} fill="#E3A72F" /></g>
          <Rot x={540} y={1430} ax={600} ay={1160} k={prog(t, tFi, tFi + 0.25)}>FILETE</Rot>
          <Rot x={820} y={760} ax={720} ay={1000} k={prog(t, tDe + 0.2, tDe + 0.45)}>DENTRO DEL LOMO</Rot>
        </Cam>
        <Vin />
      </g>
    );
  }
  const st = Math.sin(prog(t, tTr - 0.2, tTr + 0.8) * Math.PI);
  const kt = prog(t, tTi - 0.05, tTi + 0.25);
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={lerp(1.06, 1, easeOut(prog(t, tCa, d)))} fx={540} fy={1000}>
        <Tunel />
        <ellipse cx={540} cy={1000} rx={460} ry={300} fill="url(#vcHalo)" opacity={0.55 + 0.3 * kt} />
        <Vecino x={180} y={1300} s={0.95} t={t} l={1} />
        <Vecino x={900} y={1300} s={0.95} t={t} fase={1.5} l={-1} />
        <g filter="url(#vcRopa)"><path d="M240 1120 Q540 1060 840 1120 L840 1180 Q540 1130 240 1180 Z" fill="#7A9AD8" /></g>
        <path d={`M${300 - st * 40} 1000 L${200 - st * 80} ${900 - st * 100} M${800 + st * 40} 1000 L${900 + st * 60} ${900 - st * 110}`} stroke="#F4AEA4" strokeWidth={26} strokeLinecap="round" />
        <Tubo x={560} y={1030} s={1.0} t={t} boca={st > 0.3 ? 'o' : 'feliz'} mx={0} my={-0.3} />
        <g transform="translate(560 1030) scale(1)"><rect x={-170 - 70} y={-110} width={140} height={40} rx={18} fill="#3A2A6A" /></g>
        {kt > 0 ? <Estrella x={540} y={720} s={1.5 * back(kt)} r={t * 25} /> : null}
        <Rot x={540} y={1460} ax={560} ay={1100} k={kt}>TIERNO</Rot>
        <Chispas x={540} y={720} k={prog(t, tTi, tTi + 0.4)} R={200} />
      </Cam>
      <Vin />
    </g>
  );
};

// e10 · «Ribeye para sabor, filete para ternura.»
const EscPlatos: React.FC<E> = ({t, d, c}) => {
  const tRi = c('Ribeye'), tSa = c('sabor'), tFi = c('filete'), tTe = c('ternura');
  const a1 = easeOut(prog(t, tRi - 0.1, tRi + 0.3)), a2 = easeOut(prog(t, tFi - 0.1, tFi + 0.3));
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={lerp(1.04, 1, easeOut(prog(t, 0, d)))} fx={lerp(470, 610, ease(prog(t, 0, d)))} fy={1010}>
        <rect x={-400} y={-400} width={1880} height={2800} fill="url(#vcAzul)" />
        {Array.from({length: 16}, (_, i) => <rect key={i} x={-300 + i * 110} y={420} width={54} height={800} fill="#0E4440" opacity={0.35} />)}
        <rect x={-400} y={940} width={1880} height={30} fill="#0C2C2A" />
        <ellipse cx={540} cy={760} rx={560} ry={400} fill="url(#vcHalo)" opacity={0.45} />
        <g filter="url(#vcMad)"><rect x={330} y={520} width={420} height={300} rx={14} fill="#B8843A" /></g>
        <rect x={354} y={544} width={372} height={252} fill="#F4EBDD" />
        <Vaca x={560} y={660} s={0.24} t={t} id="e10" mapa={1} op={ZC.map((_, i) => (i === 1 || i === 2 ? 1 : 0.25))} sombra={false} />
        {a1 > 0 ? <path d="M520 640 Q380 860 290 1150" stroke="#FFE08A" strokeWidth={10} fill="none" strokeDasharray="22 14" pathLength={1000} strokeDashoffset={(1 - a1) * 1000} strokeLinecap="round" /> : null}
        {a2 > 0 ? <path d="M600 640 Q720 860 790 1150" stroke="#FFE08A" strokeWidth={10} fill="none" strokeDasharray="22 14" pathLength={1000} strokeDashoffset={(1 - a2) * 1000} strokeLinecap="round" /> : null}
        <rect x={-400} y={1140} width={1880} height={900} fill="#F4EBDD" />
        {Array.from({length: 22}, (_, i) => <rect key={i} x={-400 + i * 90} y={1140} width={45} height={900} fill="#2E7D4F" opacity={0.35} />)}
        {Array.from({length: 10}, (_, i) => <rect key={`h${i}`} x={-400} y={1140 + i * 90} width={1880} height={45} fill="#2E7D4F" opacity={0.3} />)}
        <Plato x={290} y={1300} s={0.95} />
        <Plato x={790} y={1300} s={0.95} />
        <Vaho t={t} x={290} y={1230} w={200} n={6} alto={360} o={0.5 * prog(t, tRi, tRi + 0.3)} />
        <Vaho t={t + 0.5} x={790} y={1230} w={200} n={6} alto={360} o={0.5 * prog(t, tFi, tFi + 0.3)} />
        <Ribeye x={290} y={1270} s={0.78} t={t} dorado={0.5} boca={t > tSa ? 'risa' : 'feliz'} mx={0.6} my={-0.3} />
        <Medallon x={790} y={1258} s={0.95} t={t} cocido boca="feliz" mx={-0.6} my={-0.3} />
        <path d="M60 1250 L60 1420 M40 1250 L40 1300 M80 1250 L80 1300" stroke="#C9D2D8" strokeWidth={10} strokeLinecap="round" />
        <path d="M1010 1240 L1010 1420" stroke="#C9D2D8" strokeWidth={14} strokeLinecap="round" />
        <Rot x={260} y={1010} ax={290} ay={1200} k={prog(t, tSa, tSa + 0.25)}>SABOR</Rot>
        <Rot x={820} y={1010} ax={790} ay={1200} k={prog(t, tTe, tTe + 0.25)}>TERNURA</Rot>
        {prog(t, tSa, tSa + 0.25) > 0 ? <path transform={`translate(110 1010) scale(${back(prog(t, tSa, tSa + 0.25))})`} d="M0 40 Q-34 10 -10 -30 Q0 -6 10 -40 Q40 0 20 30 Q14 44 0 40Z" fill="#FF7A2A" stroke="#7A2A0A" strokeWidth={4} /> : null}
        {prog(t, tTe, tTe + 0.25) > 0 ? <g transform={`translate(1000 1000) scale(${back(prog(t, tTe, tTe + 0.25))})`}><circle cx={-20} cy={0} r={26} fill="#FFFFFF" /><circle cx={10} cy={-14} r={30} fill="#FFFFFF" /><circle cx={34} cy={4} r={22} fill="#FFFFFF" /></g> : null}
      </Cam>
      <Vin />
    </g>
  );
};
// e11 · «Mándaselo a quien pide filete sin saber cuál.»
const EscEnvia: React.FC<E> = ({t, d, c}) => {
  const tMa = c('Mándaselo'), tFi = c('filete'), tSa = c('saber'), tCu = c('cuál');
  const vu = easeIn(prog(t, tMa + 0.1, tMa + 0.8));
  const ras = prog(t, tSa - 0.15, tSa + 0.1);
  const mBc: P = {x: lerp(160, 112, ras), y: lerp(200, -250, ras) + Math.sin(t * 18) * 10 * ras};
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={lerp(1, 1.05, easeOut(prog(t, 0, d)))} fx={540} fy={1000}>
        <Carniceria t={t} suelo={1500} />
        <Cartel x={540} y={620} texto="CARNES" w={340} />
        <Persona x={270} y={1010} s={0.85} t={t} ropa="#F4F4F0" delantal gorro piel="#E8B08A" boca={t > tMa ? 'risa' : 'feliz'} mx={0.7} my={0.2} mA={{x: -150, y: 200}} mB={{x: 160, y: 200}} />
        <Persona x={810} y={1030} s={0.85} t={t} ropa="#E3A72F" pelo="#1E1410" piel="#C98A64" boca={t > tSa ? 'o' : 'feliz'} mx={-0.8} my={0.6} mA={{x: -270, y: 130}} mB={mBc} />
        <Mostrador y={1190} />
        <Pregunta x={880} y={640} s={0.55} k={prog(t, tSa - 0.1, tSa + 0.15)} r={Math.sin(t * 6) * 10} />
        <Pregunta x={980} y={720} s={0.4} k={prog(t, tCu - 0.1, tCu + 0.15)} c="#E3A72F" r={Math.sin(t * 6 + 1) * 10} />
        {prog(t, tFi - 0.1, tFi + 0.15) > 0 ? (
          <g transform={`translate(640 700) scale(${back(prog(t, tFi - 0.1, tFi + 0.15))})`}>
            <path d="M-110 -80 L110 -80 Q140 -80 140 -50 L140 50 Q140 80 110 80 L40 80 L60 130 L0 80 L-110 80 Q-140 80 -140 50 L-140 -50 Q-140 -80 -110 -80Z" fill="#FFF7E6" stroke="#24384A" strokeWidth={6} />
            <Medallon x={0} y={-10} s={0.62} t={t} cara={false} />
          </g>
        ) : null}
        {vu > 0 && vu < 1 ? (
          <g transform={`translate(${lerp(420, 1300, vu)} ${lerp(760, 520, vu) - Math.sin(vu * Math.PI) * 80}) rotate(${-10 + vu * 20}) scale(${lerp(0.6, 1.1, back(prog(t, tMa, tMa + 0.3)))})`}>
            <rect x={-110} y={-70} width={220} height={140} rx={40} fill="#2E9468" stroke="#FFF7E6" strokeWidth={8} />
            <path d="M-50 10 L60 -40 L20 50 L6 14 Z" fill="#FFF7E6" />
            {[0, 1, 2].map((i) => <path key={i} d={`M${-150 - i * 50} ${20 + i * 14} l-40 0`} stroke="#FFF7E6" strokeWidth={8} strokeLinecap="round" opacity={0.6 - i * 0.18} />)}
          </g>
        ) : null}
        <g transform={`translate(420 760) scale(${back(prog(t, tMa - 0.05, tMa + 0.2)) * (1 - prog(t, tMa + 0.1, tMa + 0.2))})`}><rect x={-80} y={-50} width={160} height={100} rx={30} fill="#2E9468" /></g>
      </Cam>
      <Vin />
    </g>
  );
};

// e12 · «Pregunta al carnicero de qué parte es.»
const EscPregunta: React.FC<E> = ({t, d, c}) => {
  const tPr = c('Pregunta'), tPa = c('parte'), tEs = c('es');
  const kb = back(prog(t, tPr - 0.1, tPr + 0.15));
  const kv = prog(t, tPa - 0.15, tPa + 0.1);
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={lerp(1.1, 1.02, easeOut(prog(t, 0, d)))} fx={560} fy={1020}>
        <Carniceria t={t} suelo={1160} />
        <rect x={-400} y={1170} width={1880} height={900} fill="url(#vcMadG)" filter="url(#vcMad)" />
        <rect x={-400} y={1170} width={1880} height={20} fill="#E2A868" />
        <Persona x={810} y={1060} s={1.05} t={t} ropa="#F4F4F0" delantal gorro boca={t > tPa ? 'risa' : 'feliz'} mx={-0.9} my={0.1} mA={{x: -200, y: 170}} mB={{x: 140, y: 190}} />
        {kb > 0 ? (
          <g transform={`translate(380 760) scale(${kb * 0.88})`}>
            <path d="M-260 -170 L260 -170 Q300 -170 300 -130 L300 130 Q300 170 260 170 L240 170 L330 230 L170 170 L-260 170 Q-300 170 -300 130 L-300 -130 Q-300 -170 -260 -170Z" fill="#FFF7E6" stroke="#24384A" strokeWidth={8} />
            {kv <= 0 ? <Pregunta x={0} y={-20} s={0.9} k={1} c="#24384A" /> : (
              <g opacity={kv}>
                <Vaca x={20} y={-30} s={0.32} t={t} id="e12" mapa={1} op={ZC.map((_, i) => (i === 0 ? 1 : 0.15))} sombra={false} boca="risa" />
                <circle cx={20 - 330 * 0.32} cy={-30 - 100 * 0.32} r={70 + 20 * golpe(t, tPa, 0.4)} fill="none" stroke="#E3A72F" strokeWidth={8} />
              </g>
            )}
          </g>
        ) : null}
        <g filter="url(#vcMet)"><rect x={60} y={1170} width={200} height={40} rx={10} fill="url(#vcMetG)" /><rect x={130} y={1210} width={60} height={70} fill="#9AA8B2" /><rect x={70} y={1270} width={180} height={50} rx={10} fill="#D9443A" /></g>
        <path d="M200 1380 L640 1340 L700 1520 L230 1560 Z" fill="#F4EBDD" />
        <Aguja x={450} y={1420 - Math.sin(prog(t, tEs - 0.05, tEs + 0.3) * Math.PI) * 70} s={0.55} t={t} boca={t > tEs ? 'risa' : 'feliz'} mx={0.7} my={-0.6} />
        <g filter="url(#vcMad)"><path d="M770 1290 L930 1290 L950 1520 L750 1520 Z" fill="#C9A06A" /></g>
        <Chispas x={330} y={680} k={prog(t, tPa, tPa + 0.4)} R={150} />
      </Cam>
      <Vin />
    </g>
  );
};

const Nevera: React.FC<{t: number; abierta: number; calida?: boolean; children?: React.ReactNode}> = ({t, abierta, calida = false, children}) => (
  <g>
    <g filter="url(#vcMet)">
      <rect x={590} y={560} width={420} height={980} rx={30} fill={calida ? '#F4EBDD' : '#D8E4EA'} />
    </g>
    {abierta > 0 ? (
      <g>
        <rect x={620} y={590} width={360} height={920} rx={16} fill={calida ? '#FFF4DA' : '#DFF6FF'} />
        <ellipse cx={800} cy={900} rx={300} ry={460} fill={calida ? 'url(#vcHalo)' : 'url(#vcFrio)'} opacity={0.8} />
        {[860, 1110, 1360].map((y) => <rect key={y} x={620} y={y} width={360} height={12} fill="#9ACCDC" opacity={0.8} />)}
        {children}
        <path d={`M590 560 L${lerp(590, 430, abierta)} 600 L${lerp(590, 430, abierta)} 1500 L590 1540 Z`} fill={calida ? '#E9DCC4' : '#C4D4DC'} />
        <rect x={lerp(590, 450, abierta)} y={900} width={18} height={160} rx={9} fill="#7A8A96" />
      </g>
    ) : <g><rect x={612} y={900} width={18} height={160} rx={9} fill="#7A8A96" /><path d="M590 820 L1010 820" stroke="#9AA8B2" strokeWidth={6} />{children}</g>}
  </g>
);

const Bolsa: React.FC<{x: number; y: number; s?: number; r?: number; llena?: number}> = ({x, y, s = 1, r = 0, llena = 1}) => (
  <g transform={tr(x, y, s, r)}>
    {llena > 0.2 ? <path d="M-40 -110 Q-60 -190 -20 -220 M10 -110 Q20 -200 60 -210" stroke="#3E9E3A" strokeWidth={16} fill="none" strokeLinecap="round" /> : null}
    {llena > 0.5 ? <path d="M-70 -120 L-20 -170 L60 -170 L80 -120 Z" fill="#F08A2E" /> : null}
    <g filter="url(#vcMad)"><path d="M-110 -120 L110 -120 L130 130 L-130 130 Z" fill="#C9A06A" /></g>
    <path d="M-110 -120 L110 -120 L106 -90 L-106 -90 Z" fill="#A77E48" />
  </g>
);

// e13 · «Compras carne por si acaso, y el viernes sigue en la nevera.»
const EscNevera: React.FC<E> = ({t, d, c}) => {
  const tCo = c('Compras'), tAc = c('acaso'), tVi = c('viernes'), tSi = c('sigue'), tNe = c('nevera');
  if (t < tVi - 0.05) {
    return (
      <g>
        <LuzDefs /><MisDefs />
        <Cam z={lerp(1, 1.06, easeOut(prog(t, 0, tVi)))} fx={560} fy={1020}>
          <rect x={-400} y={-400} width={1880} height={2800} fill="url(#vcNoche)" />
          {Array.from({length: 10 * 8}, (_, i) => <rect key={i} x={-200 + (i % 10) * 150} y={430 + Math.floor(i / 10) * 150} width={142} height={142} rx={8} fill="#2C5E7A" opacity={0.1} />)}
          <rect x={60} y={500} width={260} height={300} rx={12} fill="#0A1A2E" stroke="#3A5A7A" strokeWidth={10} />
          <circle cx={240} cy={580} r={44} fill="#F4F0D8" /><circle cx={222} cy={566} r={44} fill="#0A1A2E" />
          {[0, 1, 2, 3].map((i) => <circle key={i} cx={100 + rnd(i, 81) * 180} cy={620 + rnd(i, 82) * 150} r={4} fill="#fff" opacity={0.6} />)}
          <Reloj x={430} y={620} s={0.8} a={3240 + t * 20} />
          <rect x={-400} y={1500} width={1880} height={600} fill="#0E1C28" />
          <Nevera t={t} abierta={1}>
            <g transform="translate(720 1080)"><rect x={-70} y={-40} width={140} height={60} rx={10} fill="#fff" /><ellipse cx={0} cy={-16} rx={52} ry={22} fill="url(#vcCarneG)" /></g>
            <g transform="translate(880 1060)"><rect x={-40} y={-90} width={80} height={110} rx={14} fill="#E3A72F" opacity={0.7} /></g>
            <g transform="translate(760 1330)"><rect x={-70} y={-40} width={140} height={60} rx={10} fill="#fff" /><ellipse cx={0} cy={-16} rx={52} ry={22} fill="url(#vcCarneG)" /></g>
            {[0, 1, 2].map((i) => { const k = ease(prog(t, tAc - 0.4 + i * 0.12, tAc + 0.1 + i * 0.12)); return k > 0 ? <g key={i} transform={`translate(${lerp(-200, 720 + i * 90, k)} ${lerp(1300, 800 + i * 0 - 10, k) - Math.sin(k * Math.PI) * 300}) rotate(${(1 - k) * -60})`}><rect x={-60} y={-30} width={120} height={56} rx={10} fill="#fff" /><ellipse cx={0} cy={-8} rx={46} ry={20} fill="url(#vcCarneG)" /></g> : null; })}
          </Nevera>
          {[0, 1].map((i) => { const k = ease(prog(t, tCo + i * 0.2, tCo + 0.5 + i * 0.2)); return k > 0 && k < 1 ? <Bolsa key={i} x={lerp(-150, 500, k)} y={lerp(1400, 900, k) - Math.sin(k * Math.PI) * 200} s={0.6} r={k * 30} /> : null; })}
          <Persona x={290} y={1110} s={0.9} t={t} ropa="#3D6AB0" pijama pelo="#5A3420" boca="triste" cansado={1} mx={0.9} my={0.2} mA={{x: -120, y: 330}} mB={{x: 190, y: 40}} />
          <ellipse cx={600} cy={1000} rx={300} ry={600} fill="url(#vcFrio)" opacity={0.18} />
        </Cam>
        <Vin />
      </g>
    );
  }
  const kv = back(prog(t, tVi - 0.05, tVi + 0.25));
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={lerp(1, 1.08, easeOut(prog(t, tVi, d)))} fx={540} fy={1060}>
        <rect x={-400} y={-400} width={1880} height={2800} fill="#CFE8F2" />
        <ellipse cx={540} cy={800} rx={700} ry={600} fill="url(#vcFrio)" />
        {[820, 1240, 1560].map((y) => <g key={y}><rect x={-400} y={y} width={1880} height={22} fill="#8AC0D4" opacity={0.85} /><rect x={-400} y={y + 22} width={1880} height={10} fill="#5A90A4" opacity={0.4} /></g>)}
        <rect x={-400} y={430} width={110} height={1300} fill="#B4D2DE" /><rect x={1370} y={430} width={110} height={1300} fill="#B4D2DE" />
        <g transform="translate(820 640)"><rect x={-110} y={-90} width={220} height={180} rx={14} fill="#fff" stroke="#24384A" strokeWidth={5} /><rect x={-110} y={-90} width={220} height={50} rx={14} fill="#D9443A" /><Txt x={0} y={52} s={66} c="#24384A">{kv > 0 ? 'VIE' : 'LUN'}</Txt></g>
        <g transform={`translate(540 1110)`}>
          <Sombra x={0} y={110} rx={300} ry={30} />
          <g filter="url(#vcMet)"><rect x={-270} y={-80} width={540} height={190} rx={30} fill="#F8F8F6" /></g>
          <Aguja x={0} y={0} s={0.85} t={t} boca="triste" mx={0.6} my={-0.7} r={-4} />
          <rect x={-270} y={-80} width={540} height={190} rx={30} fill="#E8FBFF" opacity={0.25} />
          <path d="M-240 -60 L-120 80 M60 -70 L200 90" stroke="#fff" strokeWidth={10} opacity={0.4} />
          {kv > 0 ? <g transform={`translate(170 50) rotate(-10) scale(${kv})`}><rect x={-90} y={-40} width={180} height={80} rx={12} fill="#F2C12E" stroke="#7A4A0A" strokeWidth={5} /><Txt x={0} y={18} s={52} c="#24384A">VIE</Txt></g> : null}
        </g>
        <Tomate x={230} y={1440} s={0.85} t={t} viejo boca="triste" mx={0.6} my={-0.6} r={-8} />
        <g transform="translate(840 1430)" filter="url(#vcMet)"><rect x={-70} y={-110} width={140} height={190} rx={20} fill="#BFE8F0" opacity={0.6} /><rect x={-70} y={10} width={140} height={70} rx={10} fill="#E3A72F" /><rect x={-76} y={-130} width={152} height={30} rx={8} fill="#D9443A" /></g>
        {Array.from({length: 10}, (_, i) => <circle key={i} cx={rnd(i, 91) * 1080} cy={500 + ((rnd(i, 92) * 1000 + t * 40) % 1000)} r={4} fill="#fff" opacity={0.6} />)}
        <Chispas x={710} y={1160} k={prog(t, tVi, tVi + 0.4)} R={150} c="#F2C12E" />
        <path d="M120 900 q10 -40 0 -80 M960 900 q10 -40 0 -80" stroke="#fff" strokeWidth={6} opacity={0.4 * prog(t, tSi, tNe)} fill="none" />
      </Cam>
      <Vin />
    </g>
  );
};

const LISTA = [{nombre: 'Filete de res'}, {nombre: 'Pimiento'}, {nombre: 'Cebolla'}, {nombre: 'Limón'}, {nombre: 'Tomate'}, {nombre: 'Arroz'}];
const CocinaManana: React.FC<{t: number}> = ({t}) => (
  <g>
    <rect x={-400} y={-400} width={1880} height={2800} fill="url(#vcManana)" />
    {Array.from({length: 10 * 8}, (_, i) => <rect key={i} x={-200 + (i % 10) * 150} y={430 + Math.floor(i / 10) * 150} width={142} height={142} rx={8} fill="#FFF4DA" opacity={0.12} />)}
    <rect x={40} y={480} width={300} height={340} rx={14} fill="#FFF4C8" stroke="#F4EBDD" strokeWidth={14} />
    <circle cx={190} cy={600} r={70} fill="#FFE08A" opacity={0.9} />
    <path d={`M40 480 L340 480 L1100 1500 L400 1500 Z`} fill="url(#vcRayo)" />
    <path d={`M30 470 Q${60 + Math.sin(t * 1.3) * 10} 640 40 840`} stroke="#F2A06A" strokeWidth={30} fill="none" opacity={0.8} />
    <Motas t={t} n={12} />
  </g>
);

// e14 · «Con Caluru la lista de la compra sale sola: compras lo justo y respiras.»
const EscCaluru: React.FC<E> = ({t, d, c}) => {
  const tCa = c('Caluru'), tLi = c('lista'), tSo = c('sola'), tCm = c('compras'), tJu = c('justo'), tRe = c('respiras');
  if (t < tCm - 0.05) {
    return (
      <g>
        <LuzDefs /><MisDefs />
        <Cam z={lerp(1, 1.05, easeOut(prog(t, 0, tCm)))} fx={560} fy={1010}>
          <CocinaManana t={t} />
          <Nevera t={t} abierta={0} calida />
          <ellipse cx={640} cy={1000} rx={420} ry={520} fill="url(#vcHalo)" opacity={0.6} />
          <rect x={-400} y={1400} width={1880} height={700} fill="url(#vcMadG)" filter="url(#vcMad)" />
          <rect x={-400} y={1400} width={1880} height={18} fill="#E2A868" />
          <Persona x={200} y={1180} s={0.85} t={t} ropa="#3D6AB0" pelo="#5A3420" boca="risa" mx={1} my={0.3} mA={{x: -120, y: 330}} mB={{x: 250, y: -40}} />
          <Movil x={650} y={1000} s={0.6} id="e14" seccion="Lista" brillo={golpe(t, tCa, 0.5)} latido={golpe(t, tCa, 0.4)}>
            <PantallaLista t={t} items={LISTA} tItems={-2} tMarca={tLi} paso={0.17} />
          </Movil>
          <Medallon x={400} y={1470} s={0.5} t={t} mx={0.6} my={-1} />
          <Limon x={560} y={1490} s={0.5} t={t} mx={0.3} my={-1} />
          <Pimiento x={730} y={1470} s={0.45} t={t} mx={-0.3} my={-1} />
          <Tomate x={890} y={1470} s={0.45} t={t} mx={-0.7} my={-1} />
          <Chispas x={650} y={1000} k={prog(t, tSo, tSo + 0.4)} R={420} />
        </Cam>
        <Vin />
      </g>
    );
  }
  const re = prog(t, tRe, tRe + 0.5);
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={lerp(1.06, 1, easeOut(prog(t, tCm, d)))} fx={540} fy={1010}>
        <CocinaManana t={t} />
        <g transform="translate(-40 0)"><Nevera t={t} abierta={0.7} calida>
          {[0, 1, 2].map((i) => <ellipse key={i} cx={680 + i * 100} cy={1080} rx={40} ry={30} fill={['#F08A2E', '#3E9E3A', '#E2452B'][i]} />)}
          <rect x={660} y={1310} width={140} height={50} rx={10} fill="#fff" /><ellipse cx={730} cy={1320} rx={50} ry={20} fill="url(#vcCarneG)" />
        </Nevera></g>
        <g transform="translate(800 620)"><rect x={-130} y={-90} width={260} height={180} rx={14} fill="#FFF7E6" stroke="#24384A" strokeWidth={5} />{Array.from({length: 7}, (_, i) => <g key={i}><rect x={-112 + i * 32} y={-30} width={26} height={26} rx={5} fill="#2E9468" opacity={0.85} /><path d={`M${-106 + i * 32} -18 l6 7 l10 -12`} stroke="#fff" strokeWidth={4} fill="none" /></g>)}<Txt x={0} y={60} s={42} c="#24384A">SEMANA</Txt></g>
        <rect x={-400} y={1420} width={1880} height={700} fill="url(#vcMadG)" filter="url(#vcMad)" />
        <Persona x={430} y={1160} s={1.05} t={t} ropa="#3D6AB0" pelo="#5A3420" boca={t > tRe ? 'risa' : 'feliz'} mx={0.3} my={-0.2} mA={{x: -200, y: 60}} mB={{x: 300, y: 10}} />
        <g transform="translate(220 1200) rotate(-12)"><Movil x={0} y={0} s={0.2} id="e14b" seccion="Lista"><PantallaLista t={t} items={LISTA} tItems={-2} tMarca={-1} /></Movil></g>
        <Bolsa x={800} y={1330} s={1} llena={ease(prog(t, tCm, tJu + 0.2))} />
        {[0, 1, 2].map((i) => { const k = back(prog(t, tCm + i * 0.15, tCm + 0.25 + i * 0.15)); return k > 0 ? <g key={i} transform={`translate(${740 + i * 60} ${1200 - k * 30}) scale(${k})`}>{i === 0 ? <Limon x={0} y={0} s={0.35} t={t} my={-1} /> : i === 1 ? <Medallon x={0} y={0} s={0.4} t={t} my={-1} /> : <Tomate x={0} y={0} s={0.35} t={t} my={-1} />}</g> : null; })}
        {re > 0 ? [0, 1, 2].map((i) => <path key={i} d={`M${470 + i * 20} ${1030 + i * 14} q40 ${-10 + i * 10} 80 0`} stroke="#FFF7E6" strokeWidth={8} fill="none" strokeLinecap="round" opacity={Math.sin(re * Math.PI)} transform={`translate(${re * 60} 0)`} />) : null}
        {[0, 1, 2, 3, 4].map((i) => { const k = prog(t, tRe + i * 0.08, tRe + 0.5 + i * 0.08); return k > 0 ? <Estrella key={i} x={430 + Math.cos(i * 1.3) * 300} y={760 + Math.sin(i * 1.3) * 120 - k * 40} s={0.5 * back(k)} r={t * 40} /> : null; })}
      </Cam>
      <Vin />
    </g>
  );
};

// e15 · «Si tienes iPhone, comenta APP y te envío Caluru.»
const EscCTA: React.FC<E> = ({t, d, c}) => {
  const tIp = c('iPhone'), tCo = c('comenta'), tAp = c('APP'), tEn = c('envío'), tCa = c('Caluru');
  const vuelta = ease(prog(t, d - 0.5, d - 0.3));
  const g = golpe(t, tAp, 0.35);
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={lerp(1.04, 1, easeOut(prog(t, 0, 0.6)))} fx={540} fy={1000}>
        <rect x={-400} y={-400} width={1880} height={2800} fill="url(#vcBotella)" />
        {Array.from({length: 14}, (_, i) => <circle key={i} cx={rnd(i, 101) * 1080} cy={520 + ((rnd(i, 102) * 1100 - t * 40) % 1100 + 1100) % 1100} r={6 + rnd(i, 103) * 10} fill="#FFE08A" opacity={0.25} />)}
        <ellipse cx={540} cy={800} rx={560} ry={360} fill="url(#vcHalo)" opacity={0.4} />
        <Techo />
        <Txt x={540} y={580} s={72} c="#F4EBDD">Comenta</Txt>
        <g transform={`translate(540 790) rotate(${Math.sin(prog(t, tIp, tIp + 0.5) * Math.PI * 3) * 3}) scale(${1 + g * 0.08 + golpe(t, tCo, 0.3) * 0.04})`}>
          <rect x={-440} y={-150} width={880} height={300} rx={60} fill="#FFF7E6" stroke="#0A2A1C" strokeWidth={10} />
          <path d="M-300 150 L-340 230 L-220 150 Z" fill="#FFF7E6" stroke="#0A2A1C" strokeWidth={10} strokeLinejoin="round" />
          <rect x={-300} y={140} width={100} height={16} fill="#FFF7E6" />
          <circle cx={-320} cy={0} r={90} fill="#2E9468" />
          <g transform="translate(-320 10) scale(0.5)"><CabezaVaca t={t} boca="risa" mx={0.6} /></g>
          <Txt x={80} y={78} s={220} c="#1E6A4A">APP</Txt>
          <rect x={300} y={-60} width={10} height={120} fill="#1E6A4A" opacity={Math.floor(t * 3) % 2 ? 0 : 0.8} />
          <circle cx={380} cy={0} r={44} fill={t > tEn ? '#2E9468' : '#B4C0C8'} />
          <path d="M360 -18 L404 0 L360 18 L368 0 Z" fill="#fff" />
        </g>
        <Chispas x={620} y={790} k={prog(t, tAp, tAp + 0.4)} R={480} />
        <Vaca x={290} y={1330} s={0.4} t={t} id="e15" pata={-30 + Math.sin(t * 9) * 25} boca="risa" mx={0.8} my={-0.6} />
        <Ribeye x={600} y={1460} s={0.55} t={t} dorado={0.4} boca="risa" mx={-0.3} my={-1} />
        <Medallon x={830} y={1440} s={0.62} t={t} boca="risa" mx={-0.4} my={-1} r={Math.sin(t * 4) * 6} />
        <Arrachera x={560} y={1610} s={0.6} t={t} ola={0.6} boca="risa" my={-1} />
        <TarjetaCaluru t={t} t0={tEn} x={560} y={1085} desde="abajo" s={0.95 + golpe(t, tCa, 0.3) * 0.06} />
      </Cam>
      {vuelta > 0 ? (
        <g opacity={vuelta}>
          <Carniceria t={t} />
          <Cartel x={830} y={590} texto="¿DÓNDE?" />
          <Vaca x={575} y={950} s={0.68} t={t} id="e15v" boca="risa" mx={-0.3} my={0.3} />
          <Mostrador y={1420} vitrina={false} />
          <Plato x={790} y={1450} s={0.85} />
          <Medallon x={790} y={1416} s={0.9} t={t} cocido boca="risa" mx={-1} my={-0.7} />
        </g>
      ) : null}
      <Vin />
    </g>
  );
};

export const tramos: Tramo[] = [
  {de: 0, a: 0, C: EscGancho},
  {de: 1, a: 1, C: EscEntera},
  {de: 2, a: 2, C: EscOcho},
  {de: 3, a: 3, C: EscChambarete},
  {de: 4, a: 4, C: EscAguja},
  {de: 5, a: 5, C: EscEscondida},
  {de: 6, a: 6, C: EscCostillar},
  {de: 7, a: 7, C: EscArrachera},
  {de: 8, a: 8, C: EscLomo},
  {de: 9, a: 9, C: EscFilete},
  {de: 10, a: 10, C: EscPlatos},
  {de: 11, a: 11, C: EscEnvia},
  {de: 12, a: 12, C: EscPregunta},
  {de: 13, a: 13, C: EscNevera},
  {de: 14, a: 14, C: EscCaluru},
  {de: 15, a: 15, C: EscCTA},
];
