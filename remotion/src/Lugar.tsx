import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {C, H, TEMAS, W} from './tema';

export const LUGARES = ['cocina', 'super', 'mesa', 'parque', 'cuerpo', 'noche'] as const;
// pseudoaleatorio estable (mismo resultado en cada render)
export const R = (i: number, s = 1) => {
  const x = Math.sin(i * 127.1 + s * 311.7) * 43758.5453;
  return x - Math.floor(x);
};

const Nube: React.FC<{x: number; y: number; s: number; o: number}> = ({x, y, s, o}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} fill="#fff" opacity={o}>
    <ellipse cx="0" cy="0" rx="90" ry="38" /><ellipse cx="-50" cy="12" rx="60" ry="30" /><ellipse cx="55" cy="14" rx="66" ry="30" /><ellipse cx="10" cy="-26" rx="54" ry="34" />
  </g>
);

// Escenario de fondo: cada lugar tiene su decorado y algo que se mueve siempre.
export const Lugar: React.FC<{lugar: string; pan: number}> = ({lugar, pan}) => {
  const f = useCurrentFrame();
  const t = TEMAS[lugar] ?? TEMAS.cocina;
  let deco: React.ReactNode = null;
  let fondo: string = t.fondo;

  if (lugar === 'super') {
    const tonos = ['#D9E5DD', '#CFDED5', '#E6DCC8', '#CDDFE5', '#E8D2C4', '#D2DCC6'];
    deco = [250, 640, 1030, 1420].map((y, r) => {
      const paso = 150, per = paso * 12, off = ((f * (0.5 + r * 0.35) * (r % 2 ? -1 : 1)) % per + per) % per;
      return (
        <g key={r}>
          {Array.from({length: 26}, (_, i) => {
            const h = 130 + R(i % 12, r + 1) * 110, w = 90 + R(i % 12, r + 7) * 40;
            return <rect key={i} x={i * paso - off - 300} y={y - h} width={w} height={h} rx={14} fill={tonos[(i + r) % tonos.length]} />;
          })}
          <rect x={-60} y={y} width={W + 120} height={20} fill={t.linea} />
          {Array.from({length: 7}, (_, i) => <rect key={'p' + i} x={i * 190 - 20} y={y + 26} width={70} height={30} rx={6} fill="#fff" opacity={0.7} />)}
        </g>
      );
    });
  } else if (lugar === 'mesa') {
    const g = Math.sin(f / 28) * 6;
    deco = (
      <>
        {Array.from({length: 10}, (_, i) => <rect key={i} x={i * 120 - 30} y={0} width={56} height={1540} fill={t.linea} opacity={0.55} />)}
        <g transform={`rotate(${g} 540 0)`}>
          <rect x={536} y={0} width={8} height={170} fill="#B99A68" />
          <path d="M440 250 L640 250 L600 160 L480 160 Z" fill="#E8C27C" />
          <circle cx={540} cy={262} r={22} fill="#FFF3C9" />
          <circle cx={540} cy={300} r={210} fill="#FFF3C9" opacity={0.16 + Math.sin(f / 9) * 0.02} />
        </g>
        <rect x={70} y={1180} width={170} height={210} rx={14} fill="none" stroke="#DCC9A6" strokeWidth={14} />
        <rect x={850} y={1140} width={150} height={190} rx={14} fill="none" stroke="#DCC9A6" strokeWidth={14} />
      </>
    );
  } else if (lugar === 'parque') {
    fondo = 'linear-gradient(#BFE3F2 0%, #DDF0EE 55%, #EAF5E4 100%)';
    deco = (
      <>
        <g transform={`translate(905 215) rotate(${f * 0.6})`}>
          {Array.from({length: 12}, (_, i) => <rect key={i} x={-9} y={-150} width={18} height={50} rx={9} fill="#FBD46B" transform={`rotate(${i * 30})`} />)}
          <circle r={84} fill="#FBD46B" />
        </g>
        {[[150, 0.5, 1.2, 0.85, 0], [470, 0.3, 0.9, 0.55, 500], [1130, 0.7, 1.5, 0.8, 900]].map(([y, v, s, o, d], i) => <Nube key={i} x={((f * v * 2 + d) % (W + 500)) - 250} y={y} s={s} o={o} />)}
        <path d="M-40 1560 C200 1300 420 1330 620 1470 C760 1380 940 1330 1140 1500 L1140 1560 Z" fill="#B5D6A8" />
        <path d="M-40 1560 C120 1430 300 1440 480 1520 C680 1420 900 1450 1140 1420 L1140 1560 Z" fill="#9CC68D" />
        {[90, 990].map((x, i) => <g key={i} transform={`translate(${x} 1450) rotate(${Math.sin(f / 24 + i) * 2})`}><rect x={-10} y={0} width={20} height={100} fill="#8A6B48" /><circle cy={-30} r={70} fill="#7FB36E" /></g>)}
      </>
    );
  } else if (lugar === 'noche') {
    fondo = 'linear-gradient(#162238 0%, #263A5C 100%)';
    deco = (
      <>
        {Array.from({length: 46}, (_, i) => <circle key={i} cx={R(i) * W} cy={R(i, 2) * 1480} r={2 + R(i, 3) * 4} fill="#FFF6D6" opacity={0.25 + 0.55 * Math.abs(Math.sin(f / (14 + R(i, 4) * 20) + i))} />)}
        <g transform={`translate(880 210) rotate(${Math.sin(f / 50) * 4})`}><circle r={86} fill="#F4EBCB" /><circle cx={30} cy={-18} r={78} fill="#1B2A45" /></g>
        <Nube x={((f * 0.5) % (W + 500)) - 250} y={380} s={1.3} o={0.08} />
        <Nube x={W - ((f * 0.35 + 300) % (W + 500)) + 250} y={1150} s={1.6} o={0.06} />
      </>
    );
  } else if (lugar === 'cuerpo') {
    fondo = 'linear-gradient(#FADFD6 0%, #F3C7BB 100%)';
    deco = (
      <>
        {Array.from({length: 16}, (_, i) => {
          const r = 34 + R(i) * 60, y = 1700 - ((f * (0.8 + R(i, 2) * 1.4) + R(i, 3) * 1900) % 1900), x = R(i, 4) * W + Math.sin(f / 22 + i) * 26;
          return <g key={i} opacity={0.75}><circle cx={x} cy={y} r={r} fill={i % 2 ? '#F0B3A5' : '#F7D2C8'} /><circle cx={x - r * 0.2} cy={y - r * 0.15} r={r * 0.36} fill="#E99C8C" opacity={0.7} /></g>;
        })}
        <path d={`M0 0 C${70 + Math.sin(f / 20) * 20} 400 ${30 + Math.cos(f / 26) * 20} 900 0 1540 Z`} fill="#EDA797" opacity={0.6} />
        <path d={`M1080 0 C${1010 - Math.sin(f / 23) * 20} 500 ${1050 - Math.cos(f / 19) * 20} 1000 1080 1540 Z`} fill="#EDA797" opacity={0.6} />
      </>
    );
  } else {
    // cocina
    deco = (
      <>
        <defs>
          <pattern id="azulejo" width="120" height="120" patternUnits="userSpaceOnUse"><rect width="120" height="120" fill={t.pared} /><path d="M0 0H120M0 0V120" stroke={t.linea} strokeWidth="5" /></pattern>
        </defs>
        <rect x={-60} width={W + 120} height={1560} fill="url(#azulejo)" />
        <rect x={50} y={196} width={600} height={16} rx={8} fill="#CDBF9F" />
        {[90, 200, 300, 420, 540].map((x, i) => <g key={i}><rect x={x} y={196 - 70 - (i % 3) * 22} width={74} height={70 + (i % 3) * 22} rx={14} fill={['#E4D9BF', '#CFDCCB', '#EBCFA0', '#D9CFB8', '#C7D6C2'][i]} /><rect x={x + 8} y={196 - 82 - (i % 3) * 22} width={58} height={14} rx={6} fill="#BFAF8C" /></g>)}
        <g transform="translate(880 190)"><circle r={78} fill="#fff" stroke="#CDBF9F" strokeWidth={12} /><rect x={-5} y={-52} width={10} height={56} rx={5} fill={C.bosque} transform={`rotate(${f * 4})`} /><rect x={-5} y={-36} width={10} height={40} rx={5} fill={C.coral} transform={`rotate(${f * 0.4 + 60})`} /></g>
        {Array.from({length: 7}, (_, i) => {
          const p = ((f * 1.6 + i * 80) % 560) / 560;
          return <circle key={i} cx={930 + Math.sin(p * 9 + i) * 30} cy={1520 - p * 520} r={18 + p * 26} fill="#fff" opacity={0.5 * (1 - p)} />;
        })}
      </>
    );
  }
  return (
    <AbsoluteFill style={{background: fondo}}>
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{position: 'absolute', transform: `translateX(${pan}px) scale(1.07)`}}>
        {deco}
        <rect x={-60} y={1540} width={W + 120} height={420} fill={t.encimera} />
        <rect x={-60} y={1540} width={W + 120} height={16} fill="rgba(0,0,0,0.10)" />
      </svg>
    </AbsoluteFill>
  );
};
