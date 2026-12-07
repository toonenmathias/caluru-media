import React from 'react';
import {Cam, Chip, Estudio, K, Lata, P, Txt, Vineta, back, ease, easeIn, easeOut, golpe, lerp, lerpP, prog} from './base';
import {CaluCuerpo, HOMBRO_D, brazo} from './CaluCuerpo';
import type {E} from './EscenasA';

const Movil: React.FC = () => (
  <g transform="rotate(-8)">
    <rect x={-58} y={-150} width={116} height={212} rx={22} fill={K.linea} stroke={K.linea} strokeWidth={8} />
    <rect x={-48} y={-138} width={96} height={188} rx={14} fill={K.crema} />
    <rect x={-36} y={-122} width={72} height={40} rx={10} fill={K.camiseta} /><rect x={-36} y={-70} width={72} height={34} rx={8} fill="#fff" /><rect x={-36} y={-28} width={72} height={34} rx={8} fill="#fff" /><rect x={-36} y={14} width={72} height={22} rx={8} fill={K.ambar} />
  </g>
);

// Iconos de comida real, dibujados
const Plato: React.FC<{tipo: number}> = ({tipo}) => (
  <g>
    <circle r={62} fill="#DDF3E6" stroke={K.linea} strokeWidth={6} />
    {tipo === 0 ? (
      <g><path d="M-44 -4 A44 44 0 0 0 44 -4 Z" fill={K.ambar} stroke={K.linea} strokeWidth={6} strokeLinejoin="round" /><ellipse cx={0} cy={-6} rx={44} ry={13} fill="#FFE9B0" stroke={K.linea} strokeWidth={6} /><circle cx={-16} cy={-8} r={8} fill="#FFF6D8" stroke="#C98A1E" strokeWidth={3} /><circle cx={8} cy={-5} r={8} fill="#FFF6D8" stroke="#C98A1E" strokeWidth={3} /></g>
    ) : tipo === 1 ? (
      <g><ellipse cx={0} cy={8} rx={50} ry={30} fill="#fff" stroke={K.linea} strokeWidth={6} /><ellipse cx={-14} cy={2} rx={22} ry={14} fill="#B5652B" stroke={K.linea} strokeWidth={5} /><path d="M2 12 q10 -22 22 -6 q12 -10 14 10 Z" fill="#FAFAF0" stroke={K.linea} strokeWidth={5} strokeLinejoin="round" /><circle cx={-30} cy={20} r={6} fill="#5DBB63" /><circle cx={-16} cy={24} r={6} fill="#5DBB63" /></g>
    ) : (
      <g><rect x={-40} y={-14} width={80} height={48} rx={14} fill={K.coral} stroke={K.linea} strokeWidth={6} /><rect x={-56} y={-6} width={18} height={12} rx={5} fill={K.linea} /><rect x={38} y={-6} width={18} height={12} rx={5} fill={K.linea} /><ellipse cx={0} cy={-14} rx={40} ry={11} fill="#8A4A22" stroke={K.linea} strokeWidth={6} /><circle cx={-14} cy={-15} r={4} fill="#C98A1E" /><circle cx={6} cy={-12} r={4} fill="#5DBB63" /><circle cx={20} cy={-16} r={4} fill={K.ambar} /></g>
    )}
  </g>
);

// 11-12 · «Calorías que te bebes sin darte cuenta» → la cámara se mete en el móvil: Caluru arma la semana con comida real y las calorías contadas
export const EscCaluru: React.FC<E> = ({t, d, c, f}) => {
  const tBeb = c('bebes'), tCuenta = c('cuenta'), tK = c('Caluru'), tSem = c('semana'), tCom = c('comida'), tCal = c('calorías', 1), tCont = c('contadas');
  const entra = ease(prog(t, tK - 0.25, tK + 0.2));
  const k = easeOut(prog(t, 0.05, 0.45)) * (1 - ease(prog(t, tK - 0.4, tK - 0.1)));
  const trago = Math.max(golpe(t, 0.6, 0.3), golpe(t, 1.2, 0.3), golpe(t, 1.8, 0.3));
  const mano: P = lerpP({x: 168, y: -440}, {x: 64, y: -746 - trago * 8}, k);
  const codo = lerpP(brazo(HOMBRO_D, {x: 168, y: -440}, 1).E, {x: 218, y: -588}, k);
  const sube = ease(prog(t, tBeb, tCuenta + 0.3));
  const DIAS = ['L', 'M', 'X', 'J', 'V', 'S', 'D'];
  const COMIDAS = [['Desayuno', 'Avena con plátano', '420'], ['Comida', 'Pollo con arroz', '610'], ['Cena', 'Lentejas guisadas', '520']];
  const llena = ease(prog(t, tCal - 0.1, tCont + 0.15));
  return (
    <>
      {entra < 1 ? <Cam z={lerp(1.14, 1.0, easeOut(prog(t, 0, 0.3))) * lerp(1, 5.5, easeIn(entra))} fx={lerp(540, 262, entra)} fy={lerp(960, 870, entra)}>
        <Estudio t={t} luces={entra < 0.02} />
        <g transform="translate(430 1590) scale(1.08)">
          <CaluCuerpo frame={f} manoD={mano} codoD={codo} manoI={{x: -150, y: -640 + Math.sin(t * 3) * 6}} cabeza={-4} boca={k > 0.6 ? 'beber' : 'sonrisa'} mira={{x: -0.9, y: 0.5}} cejas={0.1} enManoD={<Lata x={0} y={-6} r={lerp(0, -84, k) - trago * 16 * k} s={0.78} />} enManoI={<Movil />} />
        </g>
        <g transform="translate(900 960)">
          <rect x={-62} y={-380} width={124} height={760} rx={62} fill="#06130E" opacity={0.8} stroke={K.menta} strokeWidth={6} />
          <rect x={-40} y={lerp(40, -40, 0)} width={80} height={318} rx={40} fill={K.menta} />
          <rect x={-40} y={lerp(40, -150, sube)} width={80} height={lerp(0, 190, sube)} rx={30} fill={K.coral} />
          <Txt x={0} y={-410} s={34} c={K.crema}>TU DÍA</Txt>
        </g>
        {t > tBeb - 0.05 ? <g transform={`translate(${lerp(650, 900, ease(prog(t, tBeb + 0.25, tCuenta + 0.2)))} ${lerp(560, 760, ease(prog(t, tBeb + 0.25, tCuenta + 0.2)))}) scale(${back(prog(t, tBeb - 0.05, tBeb + 0.2)) * lerp(1.25, 0.7, prog(t, tBeb + 0.25, tCuenta + 0.2))})`} opacity={1 - prog(t, tCuenta + 0.1, tCuenta + 0.3)}><rect x={-150} y={-44} width={300} height={88} rx={44} fill={K.coral} stroke={K.linea} strokeWidth={8} /><Txt x={0} y={17} s={48}>+140 kcal</Txt></g> : null}
        <Chip x={900} y={1390} texto="USDA" k={prog(t, tCuenta, tCuenta + 0.2) * (1 - entra)} color={K.crema} s={0.8} />
      </Cam> : null}
      <Vineta />
      {entra > 0.55 ? (
        <g opacity={prog(entra, 0.55, 0.85)}>
          <Estudio t={t} luces={entra >= 1} />
          <rect width={1080} height={1920} fill="#04130D" opacity={0.35} />
          <g transform={`translate(540 990) scale(${lerp(1.5, 1, easeOut(prog(entra, 0.55, 1))) * lerp(1, 1.04, prog(t, tK, d))}) translate(-540 -990)`}>
            <rect x={170} y={410} width={740} height={1160} rx={84} fill={K.linea} />
            <rect x={196} y={436} width={688} height={1108} rx={62} fill={K.crema} />
            <rect x={196} y={436} width={688} height={150} rx={62} fill={K.camiseta} /><rect x={196} y={520} width={688} height={66} fill={K.camiseta} />
            <path d="M262 548 L262 510 M262 510 C262 484 238 480 232 484 C234 504 248 512 262 510 M262 502 C264 478 286 474 292 478 C290 498 276 506 262 502" stroke={K.crema} strokeWidth={8} fill="none" strokeLinecap="round" strokeLinejoin="round" />
            <Txt x={316} y={540} s={58} c="#fff" a="start">Tu semana</Txt>
            {DIAS.map((dia, i) => { const q = back(prog(t, tSem - 0.1 + i * 0.05, tSem + 0.12 + i * 0.05)); const act = Math.floor(Math.max(0, t - tSem) * 3.2) % 7 === i; return q > 0 ? <g key={i} transform={`translate(${262 + i * 93} 652) scale(${q * (act ? 1.18 : 1)})`}><circle r={38} fill={act ? K.ambar : '#fff'} stroke={K.linea} strokeWidth={6} /><Txt x={0} y={13} s={36} c={K.linea}>{dia}</Txt></g> : null; })}
            {COMIDAS.map((m, i) => {
              const q = easeOut(prog(t, tCom - 0.12 + i * 0.16, tCom + 0.2 + i * 0.16));
              if (q <= 0) return null;
              return (
                <g key={i} transform={`translate(${(1 - q) * 760} ${728 + i * 186})`}>
                  <rect x={226} y={0} width={628} height={166} rx={36} fill="#fff" stroke={K.linea} strokeWidth={6} />
                  <g transform={`translate(312 83) rotate(${Math.sin(t * 4 + i) * 5})`}><Plato tipo={i} /></g>
                  <Txt x={398} y={62} s={30} c="#6B7C72" a="start" w={700}>{m[0].toUpperCase()}</Txt>
                  <Txt x={398} y={114} s={38} c={K.linea} a="start">{m[1]}</Txt>
                  <g transform="translate(772 54)"><rect x={-64} y={-27} width={128} height={46} rx={23} fill={K.ambar} /><Txt x={0} y={6} s={27} c={K.linea}>{m[2]} kcal</Txt></g>
                </g>
              );
            })}
            <g transform="translate(0 1310)">
              <Txt x={236} y={0} s={36} c={K.linea} a="start">Tus calorías</Txt>
              <rect x={226} y={26} width={628} height={58} rx={29} fill="#fff" stroke={K.linea} strokeWidth={6} />
              <rect x={232} y={32} width={616 * llena} height={46} rx={23} fill={K.camiseta} />
              {t > tCont ? <g transform={`translate(690 150) scale(${back(prog(t, tCont, tCont + 0.22))})`}><rect x={-150} y={-38} width={300} height={76} rx={38} fill={K.menta} stroke={K.linea} strokeWidth={7} /><Txt x={0} y={14} s={40} c={K.linea}>✓ contadas</Txt></g> : null}
            </g>
          </g>
          <Vineta />
        </g>
      ) : null}
    </>
  );
};
