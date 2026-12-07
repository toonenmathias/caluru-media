import React from 'react';
import {fontFamily} from '../tema';
import {K, P, clamp, lerpP} from './base';

// Calu de cuerpo entero, articulado. Origen entre los pies; «y» negativa hacia arriba. I = izquierda del espectador.
// Las manos se colocan por objetivo (el codo se calcula solo), así cada escena le hace HACER algo.
export type Pose = {
  manoI?: P; manoD?: P;
  codoD?: P; // codo derecho a mano (si no, se calcula solo)
  cabeza?: number; // inclinación en grados
  mira?: P; // pupilas, -1..1
  boca?: 'sonrisa' | 'o' | 'seria' | 'feliz' | 'beber';
  ojos?: 'abiertos' | 'cerrados' | 'grandes';
  cejas?: number; // -1 preocupado … 1 sorpresa
  rayos?: number; // 0-1: cuerpo translúcido
  salto?: number; // px hacia arriba
  enManoD?: React.ReactNode; // objeto en la mano derecha (coordenadas de la mano)
  enManoI?: React.ReactNode;
  frame: number;
};
const L1 = 150, L2 = 138;
export const HOMBRO_I: P = {x: -118, y: -668}, HOMBRO_D: P = {x: 118, y: -668};
export const REPOSO_I: P = {x: -158, y: -415}, REPOSO_D: P = {x: 158, y: -415};
export const BOCA: P = {x: 0, y: -762};

export const brazo = (S: P, T: P, lado: 1 | -1) => {
  let dx = T.x - S.x, dy = T.y - S.y, d = Math.hypot(dx, dy);
  const max = L1 + L2 - 2;
  if (d > max) { dx *= max / d; dy *= max / d; d = max; }
  if (d < 24) d = 24;
  const a = Math.atan2(dy, dx), A = Math.acos(clamp((L1 * L1 + d * d - L2 * L2) / (2 * L1 * d), -1, 1));
  const e1 = {x: S.x + L1 * Math.cos(a + A), y: S.y + L1 * Math.sin(a + A)}, e2 = {x: S.x + L1 * Math.cos(a - A), y: S.y + L1 * Math.sin(a - A)};
  return {E: e1.x * lado > e2.x * lado ? e1 : e2, H: {x: S.x + dx, y: S.y + dy}};
};
const Seg: React.FC<{a: P; b: P; w: number; c: string}> = ({a, b, w, c}) => <line x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke={c} strokeWidth={w} strokeLinecap="round" />;

const Brazo: React.FC<{S: P; T: P; lado: 1 | -1; objeto?: React.ReactNode; codo?: P}> = ({S, T, lado, objeto, codo}) => {
  const ik = brazo(S, T, lado);
  const E = codo ?? ik.E, H = codo ? T : ik.H;
  const M = lerpP(S, E, 0.55);
  return (
    <g>
      <Seg a={S} b={E} w={72} c={K.linea} /><Seg a={E} b={H} w={68} c={K.linea} />
      <Seg a={S} b={E} w={56} c={K.piel} /><Seg a={E} b={H} w={52} c={K.piel} />
      <Seg a={S} b={M} w={78} c={K.linea} /><Seg a={S} b={M} w={62} c={K.camiseta} />
      {objeto ? <g transform={`translate(${H.x} ${H.y})`}>{objeto}</g> : null}
      <circle cx={H.x} cy={H.y} r={35} fill={K.piel} stroke={K.linea} strokeWidth={8} />
    </g>
  );
};

export const CaluCuerpo: React.FC<Pose> = ({manoI = REPOSO_I, manoD = REPOSO_D, cabeza = 0, mira = {x: 0, y: 0}, boca = 'sonrisa', ojos = 'abiertos', cejas = 0, rayos = 0, salto = 0, enManoD, enManoI, codoD, frame}) => {
  const resp = Math.sin(frame / 14) * 4;
  const fase = (frame + 17) % 96;
  const parp = ojos === 'cerrados' ? 0 : fase < 5 ? [0.6, 0.1, 0.1, 0.5, 0.9][fase] : 1;
  const ry = ojos === 'grandes' ? 38 : 30;
  const pierna = (s: 1 | -1) => {
    const cad: P = {x: 52 * s, y: -402}, rod: P = {x: 60 * s, y: -205}, tob: P = {x: 66 * s, y: -34};
    return (
      <g key={s}>
        <Seg a={cad} b={rod} w={82} c={K.linea} /><Seg a={rod} b={tob} w={76} c={K.linea} />
        <Seg a={cad} b={rod} w={66} c={K.piel} /><Seg a={rod} b={tob} w={60} c={K.piel} />
        <Seg a={cad} b={lerpP(cad, rod, 0.62)} w={96} c={K.linea} /><Seg a={cad} b={lerpP(cad, rod, 0.62)} w={80} c={K.short} />
        <ellipse cx={78 * s} cy={-16} rx={58} ry={26} fill={K.zapato} stroke={K.linea} strokeWidth={8} />
      </g>
    );
  };
  return (
    <g transform={`translate(0 ${-salto})`}>
      <ellipse cx={0} cy={6 + salto} rx={190 - salto * 0.4} ry={26} fill="#000" opacity={0.35} />
      <g opacity={1 - 0.74 * rayos}>
        {pierna(-1)}{pierna(1)}
        <g transform={`translate(0 ${resp * 0.4})`}>
          <rect x={-30} y={-742} width={60} height={70} rx={16} fill={K.pielSombra} stroke={K.linea} strokeWidth={8} />
          <path d="M-118 -704 Q-146 -700 -144 -668 L-124 -420 Q-121 -392 -94 -392 L94 -392 Q121 -392 124 -420 L144 -668 Q146 -700 118 -704 Z" fill={K.camiseta} stroke={K.linea} strokeWidth={9} strokeLinejoin="round" />
          <path d="M-52 -704 Q0 -664 52 -704 Z" fill={K.camisetaOsc} stroke={K.linea} strokeWidth={6} strokeLinejoin="round" />
          <path d="M96 -660 Q118 -540 104 -410" stroke={K.camisetaOsc} strokeWidth={16} fill="none" strokeLinecap="round" opacity={0.6} />
          <text x={0} y={-538} textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize={56} fill={K.crema}>Caluru</text>
          {/* cabeza: mismo diseño que el busto de Calu */}
          <g transform={`translate(0 ${-845 + resp * 0.5}) rotate(${cabeza} 0 110) scale(0.74) translate(-310 -265)`}>
            <ellipse cx={152} cy={282} rx={26} ry={36} fill={K.pielSombra} stroke={K.linea} strokeWidth={11} />
            <ellipse cx={468} cy={282} rx={26} ry={36} fill={K.pielSombra} stroke={K.linea} strokeWidth={11} />
            <ellipse cx={310} cy={265} rx={160} ry={176} fill={K.piel} stroke={K.linea} strokeWidth={12} />
            <path d="M150 262 C132 120 222 70 314 72 C420 70 494 128 470 262 C452 196 410 160 330 168 C250 160 176 190 150 262 Z" fill={K.pelo} stroke={K.linea} strokeWidth={11} strokeLinejoin="round" />
            <path d="M300 84 C290 40 318 16 350 22 C332 40 330 62 334 84 Z" fill={K.pelo} stroke={K.linea} strokeWidth={9} strokeLinejoin="round" />
            <path d="M318 82 C330 48 366 40 388 54 C362 62 350 74 344 90 Z" fill={K.pelo} stroke={K.linea} strokeWidth={9} strokeLinejoin="round" />
            <rect x={204} y={214} width={78} height={16} rx={8} fill={K.pelo} transform={`translate(0 ${-cejas * 18}) rotate(${cejas < 0 ? cejas * 14 : 3} 243 221)`} />
            <rect x={338} y={214} width={78} height={16} rx={8} fill={K.pelo} transform={`translate(0 ${-cejas * 18}) rotate(${cejas < 0 ? -cejas * 14 : -3} 377 221)`} />
            {ojos === 'cerrados' ? (
              <>
                <path d="M214 286 Q244 256 274 286" stroke={K.linea} strokeWidth={12} fill="none" strokeLinecap="round" />
                <path d="M346 286 Q376 256 406 286" stroke={K.linea} strokeWidth={12} fill="none" strokeLinecap="round" />
              </>
            ) : (
              <g transform={`translate(0 ${278 * (1 - parp)}) scale(1 ${parp})`}>
                <ellipse cx={244} cy={278} rx={28} ry={ry} fill="#fff" stroke={K.linea} strokeWidth={7} />
                <ellipse cx={376} cy={278} rx={28} ry={ry} fill="#fff" stroke={K.linea} strokeWidth={7} />
                <circle cx={244 + mira.x * 10} cy={280 + mira.y * 12} r={15} fill={K.linea} />
                <circle cx={376 + mira.x * 10} cy={280 + mira.y * 12} r={15} fill={K.linea} />
                <circle cx={250 + mira.x * 10} cy={274 + mira.y * 12} r={5} fill="#fff" />
                <circle cx={382 + mira.x * 10} cy={274 + mira.y * 12} r={5} fill="#fff" />
              </g>
            )}
            <circle cx={198} cy={338} r={24} fill="#E9735A" opacity={0.4} />
            <circle cx={422} cy={338} r={24} fill="#E9735A" opacity={0.4} />
            <path d="M300 300 Q292 334 312 338" stroke={K.pielSombra} strokeWidth={9} fill="none" strokeLinecap="round" />
            {boca === 'sonrisa' ? <path d="M262 368 Q310 404 358 368" stroke={K.linea} strokeWidth={12} fill="none" strokeLinecap="round" /> : null}
            {boca === 'seria' ? <path d="M270 388 Q310 372 350 388" stroke={K.linea} strokeWidth={12} fill="none" strokeLinecap="round" /> : null}
            {boca === 'o' ? <ellipse cx={310} cy={386} rx={24} ry={28} fill="#5B2A22" stroke={K.linea} strokeWidth={8} /> : null}
            {boca === 'beber' ? <ellipse cx={310} cy={384} rx={17} ry={13} fill="#5B2A22" stroke={K.linea} strokeWidth={8} /> : null}
            {boca === 'feliz' ? (
              <g>
                <path d="M256 362 Q310 440 364 362 Z" fill="#5B2A22" stroke={K.linea} strokeWidth={10} strokeLinejoin="round" />
                <ellipse cx={310} cy={404} rx={24} ry={11} fill="#E0736A" />
              </g>
            ) : null}
          </g>
        </g>
        <Brazo S={{x: HOMBRO_I.x, y: HOMBRO_I.y + resp * 0.4}} T={manoI} lado={-1} objeto={enManoI} />
        <Brazo S={{x: HOMBRO_D.x, y: HOMBRO_D.y + resp * 0.4}} T={manoD} lado={1} objeto={enManoD} codo={codoD} />
      </g>
    </g>
  );
};

// Tubo digestivo a la vista (rayos X), en las mismas coordenadas que Calu
export const Tubo: React.FC<{o: number; baja: number; llena: number}> = ({o, baja, llena}) => {
  if (o <= 0) return null;
  const esofago = 'M0 -762 C0 -720 2 -690 6 -650 S 22 -612 34 -596';
  return (
    <g opacity={o}>
      <g filter="url(#glow)">
        <path d={esofago} stroke={K.rosa} strokeWidth={26} fill="none" strokeLinecap="round" />
        <path d="M30 -604 C84 -612 104 -566 86 -528 C68 -494 18 -492 4 -522 C-6 -548 4 -590 30 -604 Z" fill={K.rosaOsc} stroke={K.rosa} strokeWidth={9} />
        <path d="M22 -500 C-50 -494 -70 -468 -22 -456 C40 -444 76 -452 62 -428 C40 -404 -52 -420 -40 -394 C-28 -376 30 -384 50 -374" stroke={K.rosa} strokeWidth={20} fill="none" strokeLinecap="round" opacity={0.75} />
      </g>
      <clipPath id="clipEst"><path d="M30 -604 C84 -612 104 -566 86 -528 C68 -494 18 -492 4 -522 C-6 -548 4 -590 30 -604 Z" /></clipPath>
      <rect x={-10} y={-500 - 100 * llena} width={120} height={120} fill={K.colaLuz} clipPath="url(#clipEst)" />
      {baja > 0 && baja < 1 ? <path d={esofago} pathLength={1} stroke={K.ambar} strokeWidth={17} fill="none" strokeLinecap="round" strokeDasharray="0.22 2" strokeDashoffset={0.22 - baja * 1.22} filter="url(#glow)" /> : null}
    </g>
  );
};
