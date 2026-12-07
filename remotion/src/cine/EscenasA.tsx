import React from 'react';
import {Burbujas, Cam, Chip, Estudio, Fuente, Globulo, Interior, K, Lata, P, Terron, Txt, Vineta, back, clamp, ease, easeIn, easeOut, golpe, lerp, lerpP, prog, rnd} from './base';
import {CaluCuerpo, HOMBRO_D, Tubo, brazo} from './CaluCuerpo';

// t: segundos desde que empieza la escena · d: duración · c(palabra): segundo (local) en que se dice esa palabra · f: fotograma global
export type E = {t: number; d: number; c: (palabra: string) => number; f: number};

// 1-2 · Calu se toma la lata; rayos X; el trago baja al estómago y la cámara se mete dentro
export const EscBeber: React.FC<E> = ({t, d, c, f}) => {
  const tx = c('Síguela');
  const k = easeOut(prog(t, 0, 0.5)) * (1 - ease(prog(t, tx - 0.1, tx + 0.4)));
  const trago = t < tx ? Math.max(golpe(t, 0.75, 0.3), golpe(t, 1.35, 0.3), golpe(t, 1.95, 0.3), golpe(t, 2.5, 0.3)) : 0;
  const mano: P = lerpP({x: 168, y: -440}, {x: 64, y: -746 - trago * 8}, k);
  const rotLata = lerp(0, -84, k) - trago * 16 * k;
  const codo = lerpP(brazo(HOMBRO_D, {x: 168, y: -440}, 1).E, {x: 218, y: -588 - trago * 10}, k);
  const r = ease(prog(t, tx, tx + 0.45));
  const baja = prog(t, tx + 0.15, tx + 1.0), llena = ease(prog(t, tx + 0.85, tx + 1.9));
  const abre = easeOut(prog(t, 0.1, 1.25)), entra = ease(prog(t, tx + 0.55, tx + 1.3)), zf = easeIn(prog(t, tx + 1.0, d));
  const z = lerp(2.15, 1, abre) * lerp(1, 7, zf);
  const fx = lerp(lerp(578, 540, abre), 590, entra), fy = lerp(lerp(770, 960, abre), 972, entra);
  const tLata = c('lata'), tQ = c('refresco');
  return (
    <>
      <Cam z={z} fx={fx} fy={fy}>
        <Estudio t={t} />
        <rect x={-600} y={-600} width={2280} height={3120} fill="#000" opacity={0.45 * r} />
        <g transform="translate(540 1590) scale(1.12)">
          <CaluCuerpo frame={f} manoD={mano} codoD={codo} manoI={{x: -158 + k * 20, y: -415 - k * 30}} cabeza={-7 * k - trago * 3} boca={k > 0.6 ? 'beber' : r > 0.5 ? 'o' : 'sonrisa'} ojos={k > 0.6 ? 'cerrados' : 'abiertos'} cejas={r > 0.5 ? 0.8 : 0.2} mira={{x: 0.2, y: r > 0.5 ? 0.9 : 0}} rayos={r} salto={trago * 6} enManoD={<Lata x={0} y={-6} r={rotLata} s={0.78} />} />
          <Tubo o={r} baja={baja} llena={llena} />
          {k > 0.5 ? <Burbujas t={t} x={-10} y={-900} ancho={130} alto={130} n={9} color={K.crema} /> : null}
          {t < 0.4 ? Array.from({length: 7}, (_, i) => { const a = -Math.PI / 2 + (i - 3) * 0.32, q = t / 0.4; return <line key={i} x1={mano.x + Math.cos(a) * (70 + q * 60)} y1={mano.y - 70 + Math.sin(a) * (70 + q * 60)} x2={mano.x + Math.cos(a) * (100 + q * 110)} y2={mano.y - 70 + Math.sin(a) * (100 + q * 110)} stroke="#fff" strokeWidth={8} strokeLinecap="round" opacity={1 - q} />; }) : null}
        </g>
        <Chip x={842} y={792} texto="355 ml" k={prog(t, tLata, tLata + 0.25) * (1 - prog(t, tx, tx + 0.2))} color={K.crema} />
        {[0, 1, 2].map((i) => { const q = prog(t, tQ + i * 0.09, tQ + 0.3 + i * 0.09) * (1 - prog(t, tx + 0.1, tx + 0.3)); return q > 0 ? <g key={i} transform={`translate(${250 + i * 290} ${560 - (i === 1 ? 70 : 0)}) rotate(${(i - 1) * 16}) scale(${back(q)})`}><Txt x={0} y={0} s={150} c={K.ambar}>?</Txt></g> : null; })}
      </Cam>
      <Vineta />
      <rect width={1080} height={1920} fill="#5A1030" opacity={prog(t, d - 0.2, d)} />
    </>
  );
};

// 3-4 · Dentro del estómago: cae el refresco, caen los terrones y se disuelven; se abre la salida y todo baja de golpe
const PARED = 'M400 -400 L400 320 C400 430 150 500 110 800 C70 1150 200 1480 440 1600 L470 1640 L470 3200 L610 3200 L610 1640 L640 1600 C880 1480 1010 1150 970 800 C930 500 680 430 680 320 L680 -400 Z';
export const EscEstomago: React.FC<E> = ({t, d, c}) => {
  const tCasi = c('casi'), tAz = c('azúcar'), tDis = c('disueltas'), tLiq = c('líquido'), tCruza = c('cruza'), tFrenar = c('frenar');
  const sube = ease(prog(t, 0.05, 0.9)), vacia = ease(prog(t, tCruza - 0.05, tFrenar + 0.2));
  const nivel = lerp(lerp(1600, 1040, sube), 1690, vacia);
  const abre = ease(prog(t, tCruza - 0.3, tCruza + 0.05));
  const bajaCam = ease(prog(t, tCruza - 0.35, tFrenar + 0.15));
  const cae = (i: number) => lerp(tCasi - 0.2, tAz + 0.12, i / 9);
  const n = Array.from({length: 10}, (_, i) => i).filter((i) => t >= cae(i) + 0.34).length;
  const temblor = Array.from({length: 10}, (_, i) => golpe(t, cae(i) + 0.34, 0.14)).reduce((a, b) => Math.max(a, b), 0);
  const fy = lerp(940, 1500, bajaCam) + easeIn(prog(t, d - 0.3, d)) * 900 + temblor * 10 - (1 - easeOut(prog(t, 0, 0.3))) * 160;
  const dis = prog(t, tDis - 0.05, tDis + 0.45);
  const tubo = prog(t, tCruza - 0.05, tCruza + 0.4);
  const onda = (y: number) => `M-100 ${y} ` + Array.from({length: 22}, (_, i) => `L${-100 + i * 62} ${y + Math.sin(t * 5 + i * 0.9) * 9}`).join(' ') + ' L1200 3300 L-100 3300 Z';
  return (
    <>
      <Cam z={lerp(1.02, 1.07, prog(t, 0, tCruza))} fx={540} fy={fy}>
        <Interior t={t} />
        <path d={PARED} fill="#200512" />
        {[[188, 760, 232, 905, 196, 1060], [262, 1180, 330, 1300, 420, 1400], [892, 760, 848, 905, 884, 1060], [818, 1180, 750, 1300, 660, 1400], [300, 560, 330, 640, 300, 720], [780, 560, 750, 640, 780, 720]].map((q, i) => (
          <path key={i} d={`M${q[0]} ${q[1]} Q${q[2] + Math.sin(t * 2 + i) * 8} ${q[3]} ${q[4]} ${q[5]}`} stroke={K.rosaOsc} strokeWidth={16} fill="none" strokeLinecap="round" opacity={0.75} />
        ))}
        <clipPath id="clipBolsa"><path d={PARED} /></clipPath>
        <clipPath id="clipArriba"><rect x={-200} y={-500} width={1500} height={2145} /></clipPath>
        <g clipPath="url(#clipBolsa)">
          <g clipPath="url(#clipArriba)">
            {t < 1.25 ? <rect x={505 + Math.sin(t * 30) * 5} y={-400} width={70 * (1 - prog(t, 0.95, 1.25))} height={nivel + 420} fill={K.colaLuz} /> : null}
            <path d={onda(nivel)} fill="url(#gCola)" />
            <path d={onda(nivel).split(' L1200')[0]} stroke="#E0A060" strokeWidth={9} fill="none" opacity={0.8} />
            {vacia < 1 ? <Burbujas t={t} x={130} y={nivel} ancho={820} alto={Math.max(60, 1640 - nivel)} n={18} /> : null}
            {dis > 0 ? Array.from({length: 46}, (_, i) => { const yy = nivel + 40 + rnd(i, 3) * 520; return yy < 1640 ? <circle key={i} cx={160 + rnd(i) * 760 + Math.sin(t * 2 + i) * 16} cy={yy + Math.cos(t * 2.4 + i) * 12} r={4 + rnd(i, 5) * 5} fill="#fff" opacity={dis * (0.5 + 0.5 * Math.sin(t * 6 + i))} /> : null; }) : null}
          </g>
          {tubo > 0 ? (
            <g>
              <rect x={470} y={1645} width={140} height={1700 * tubo} fill="url(#gCola)" />
              {Array.from({length: 9}, (_, i) => { const yy = 1660 + ((rnd(i) * 1500 + t * 1900) % 1500); return yy < 1645 + 1700 * tubo ? <rect key={i} x={488 + rnd(i, 2) * 96} y={yy} width={7} height={90} rx={3.5} fill="#F3C690" opacity={0.7} /> : null; })}
            </g>
          ) : null}
        </g>
        <path d={PARED} fill="none" stroke={K.rosa} strokeWidth={70} opacity={0.14} />
        <path d={PARED} fill="none" stroke={K.rosa} strokeWidth={28} strokeLinejoin="round" />
        <path d={PARED} fill="none" stroke="#FFD0DA" strokeWidth={6} opacity={0.6} transform="translate(0 -4)" />
        <rect x={470 - 78 * abre} y={1606} width={74} height={66} rx={28} fill={K.rosa} stroke={K.linea} strokeWidth={8} />
        <rect x={536 + 78 * abre} y={1606} width={74} height={66} rx={28} fill={K.rosa} stroke={K.linea} strokeWidth={8} />
        {Array.from({length: 10}, (_, i) => {
          const q = prog(t, cae(i), cae(i) + 0.34);
          if (q <= 0 || dis >= 1) return null;
          const xf = 205 + i * 74, yf = nivel + 14 + (i % 2) * 44 + Math.sin(t * 4 + i) * 8;
          const x = lerp(470 + rnd(i) * 140, xf, q), y = lerp(250, yf, q * q);
          const salp = golpe(t, cae(i) + 0.34, 0.3);
          return (
            <g key={i}>
              {salp > 0 ? <ellipse cx={xf} cy={nivel} rx={40 + (1 - salp) * 70} ry={10 + (1 - salp) * 12} fill="none" stroke="#F3C690" strokeWidth={7} opacity={salp} /> : null}
              <Terron x={x} y={y} s={1.15 * (1 - dis * 0.6)} r={(1 - q) * (200 + i * 40) + Math.sin(t * 3 + i) * 6} o={1 - dis} brillo={q < 1} />
              {dis > 0 && dis < 1 ? [0, 1, 2, 3, 4].map((j) => <circle key={j} cx={xf + Math.cos(j * 1.26 + i) * dis * 90} cy={yf + Math.sin(j * 1.26 + i) * dis * 70} r={7 * (1 - dis) + 3} fill="#fff" opacity={1 - dis} />) : null}
            </g>
          );
        })}
        {n > 0 && bajaCam < 0.35 ? (
          <g transform={`translate(770 800) scale(${1 + temblor * 0.18})`} opacity={1 - prog(bajaCam, 0.08, 0.35)}>
            <Txt x={0} y={40} s={190} c={K.ambar}>{n}</Txt>
            <Txt x={0} y={104} s={40} c={K.crema} w={700}>cucharaditas</Txt>
          </g>
        ) : null}
        <Chip x={300} y={800} texto="= 39 g" k={prog(t, tAz + 0.25, tAz + 0.5) * (1 - prog(bajaCam, 0.08, 0.3))} color={K.ambar} s={1.25} />
        <Fuente x={770} y={980} texto="USDA" k={prog(t, tAz + 0.35, tAz + 0.6) * (1 - prog(bajaCam, 0.08, 0.3))} />
        <Chip x={540} y={nivel - 90} texto="LÍQUIDO" k={prog(t, tLiq, tLiq + 0.22) * (1 - prog(t, tCruza, tCruza + 0.2))} color={K.crema} />
        <Chip x={830} y={1700} texto="SIN FRENO" k={prog(t, tFrenar - 0.25, tFrenar)} color={K.coral} tinta="#fff" />
      </Cam>
      {bajaCam > 0.05 && bajaCam < 1 || t > d - 0.3 ? Array.from({length: 10}, (_, i) => <rect key={i} x={40 + rnd(i) * 1000} y={((rnd(i, 2) * 1920 - t * 2600) % 2300 + 2300) % 2300 - 300} width={6} height={260} rx={3} fill="#fff" opacity={0.22} />) : null}
      <Vineta />
    </>
  );
};

// 5 · Intestino: el azúcar cruza las vellosidades y cae a la sangre
export const EscIntestino: React.FC<E> = ({t, d, c}) => {
  const tInt = c('intestino'), tSan = c('sangre'), tMin = c('minutos');
  const entra = easeOut(prog(t, 0, 0.32));
  const tip = (i: number) => 830 + (i % 2) * 44;
  const xv = (i: number) => 110 + i * 215;
  return (
    <>
      <Cam z={lerp(1.0, 1.06, prog(t, 0, d))} fx={540} fy={lerp(380, 950, entra) + prog(t, 0.3, d) * 40}>
        <Interior t={t} />
        <path d={`M-200 440 ` + Array.from({length: 24}, (_, i) => `L${-200 + i * 64} ${440 + Math.sin(t * 4 + i * 0.8) * 12}`).join(' ') + ' L1300 800 L-200 800 Z'} fill="url(#gCola)" opacity={0.95} />
        {Array.from({length: 12}, (_, i) => <rect key={i} x={((rnd(i) * 1500 + t * 520) % 1500) - 200} y={480 + rnd(i, 2) * 270} width={120} height={8} rx={4} fill="#F3C690" opacity={0.45} />)}
        {Array.from({length: 30}, (_, i) => <circle key={i} cx={((rnd(i, 4) * 1400 + t * 300) % 1400) - 150} cy={470 + rnd(i, 6) * 300} r={4 + rnd(i, 8) * 4} fill="#fff" opacity={0.75} />)}
        <rect x={-200} y={1150} width={1500} height={120} fill="#C2456A" />
        <rect x={-200} y={1262} width={1500} height={330} fill="url(#gSangre)" />
        <rect x={-200} y={1262} width={1500} height={12} fill={K.sangreOsc} /><rect x={-200} y={1586} width={1500} height={14} fill={K.sangreOsc} />
        <rect x={-200} y={1600} width={1500} height={900} fill="#7A1B3E" />
        {Array.from({length: 8}, (_, i) => <Globulo key={i} x={((rnd(i) * 1500 + t * (190 + rnd(i, 3) * 160)) % 1500) - 200} y={1340 + rnd(i, 5) * 190} s={0.75 + rnd(i, 7) * 0.4} r={Math.sin(t * 2 + i) * 20} />)}
        {[0, 1, 2, 3, 4].map((i) => (
          <g key={i} transform={`rotate(${Math.sin(t * 2.2 + i * 1.3) * 2.2} ${xv(i)} 1200)`}>
            <path d={`M${xv(i) - 82} 1200 L${xv(i) - 82} ${tip(i) + 82} A82 82 0 0 1 ${xv(i) + 82} ${tip(i) + 82} L${xv(i) + 82} 1200 Z`} fill="url(#gVello)" stroke={K.linea} strokeWidth={9} strokeLinejoin="round" />
            <path d={`M${xv(i) - 24} 1262 L${xv(i) - 24} ${tip(i) + 96} A24 24 0 0 1 ${xv(i) + 24} ${tip(i) + 96} L${xv(i) + 24} 1262`} fill="none" stroke={K.sangre} strokeWidth={15} />
            <path d={`M${xv(i) - 56} ${tip(i) + 120} L${xv(i) - 56} ${tip(i) + 80}`} stroke="#fff" strokeWidth={10} strokeLinecap="round" opacity={0.45} />
          </g>
        ))}
        {Array.from({length: 18}, (_, i) => {
          const ts = 0.18 + i * 0.1, v = i % 5, x0 = xv(v) - 130 + rnd(i) * 120, y0 = 600 + rnd(i, 2) * 130;
          let x = x0 + (t - ts) * 150, y = y0 + Math.sin(t * 5 + i) * 10, s = 0.6;
          if (t > ts) { const a = ease(prog(t, ts, ts + 0.4)), b = prog(t, ts + 0.4, ts + 0.8), cc = Math.max(0, t - ts - 0.8); x = lerp(x0, xv(v) - 24, a); y = lerp(y0, tip(v) + 96, a); s = lerp(0.6, 0.42, a); if (b > 0) y = lerp(tip(v) + 96, 1300 + rnd(i, 9) * 220, b); if (cc > 0) { x += cc * 380; s = 0.5; } }
          return <Terron key={i} x={x} y={y} s={s} r={t * 60 + i * 40} brillo />;
        })}
        <Chip x={250} y={470} texto="INTESTINO" k={prog(t, tInt, tInt + 0.22)} color={K.crema} />
        <Chip x={220} y={1262} texto="SANGRE" k={prog(t, tSan, tSan + 0.22)} color={K.coral} tinta="#fff" />
        {t > tMin - 0.2 ? (
          <g transform={`translate(880 640) scale(${back(prog(t, tMin - 0.2, tMin + 0.05))})`}>
            <rect x={-18} y={-128} width={36} height={30} rx={8} fill={K.crema} stroke={K.linea} strokeWidth={7} />
            <circle r={100} fill={K.crema} stroke={K.linea} strokeWidth={10} />
            <path d={`M0 0 L0 -100 A100 100 0 ${prog(t, tMin - 0.1, d) > 0.5 ? 1 : 0} 1 ${Math.sin(prog(t, tMin - 0.1, d) * Math.PI * 1.5) * 100} ${-Math.cos(prog(t, tMin - 0.1, d) * Math.PI * 1.5) * 100} Z`} fill={K.ambar} />
            <line x1={0} y1={0} x2={Math.sin(prog(t, tMin - 0.1, d) * Math.PI * 1.5) * 78} y2={-Math.cos(prog(t, tMin - 0.1, d) * Math.PI * 1.5) * 78} stroke={K.linea} strokeWidth={10} strokeLinecap="round" />
            <circle r={11} fill={K.linea} />
          </g>
        ) : null}
      </Cam>
      {t < 0.25 ? Array.from({length: 10}, (_, i) => <rect key={i} x={40 + rnd(i) * 1000} y={((rnd(i, 2) * 1920 - t * 2600) % 2300 + 2300) % 2300 - 300} width={6} height={260} rx={3} fill="#fff" opacity={0.22 * (1 - t / 0.25)} />) : null}
      <Vineta />
    </>
  );
};

// 6 · Dentro de la sangre: se llena de azúcar y la gráfica se dispara
export const EscSangre: React.FC<E> = ({t, d, c}) => {
  const tSube = c('sube'), tGolpe = c('golpe');
  const sac = golpe(t, tGolpe, 0.35);
  const U = t < tSube - 0.1 ? lerp(0, 0.35, prog(t, 0.05, tSube - 0.1)) : lerp(0.35, 1, ease(prog(t, tSube - 0.1, tGolpe + 0.12)));
  const gy = (u: number) => 1420 - 250 * ease(prog(u, 0.35, 0.97));
  const pts = Array.from({length: 41}, (_, i) => (i / 40) * U).map((u) => `${150 + 780 * u},${gy(u)}`).join(' ');
  return (
    <>
      <Cam z={lerp(1.12, 1.0, easeOut(prog(t, 0, 0.3))) + sac * 0.05} fx={540 + Math.sin(t * 95) * 16 * sac} fy={960 + Math.cos(t * 80) * 12 * sac}>
        <Interior t={t} />
        <rect x={-300} y={420} width={1700} height={1180} fill="url(#gSangre)" />
        <rect x={-300} y={380} width={1700} height={70} fill="#5A0A1C" /><rect x={-300} y={444} width={1700} height={10} fill="#FF8CA0" opacity={0.5} />
        <rect x={-300} y={1580} width={1700} height={90} fill="#5A0A1C" /><rect x={-300} y={1574} width={1700} height={10} fill="#FF8CA0" opacity={0.5} />
        {Array.from({length: 14}, (_, i) => <rect key={i} x={((rnd(i) * 1600 + t * 900) % 1600) - 250} y={480 + rnd(i, 2) * 1060} width={160} height={7} rx={3.5} fill="#fff" opacity={0.14} />)}
        {Array.from({length: 13}, (_, i) => { const s = 0.8 + rnd(i, 7) * 1.1; return <Globulo key={i} x={((rnd(i) * 1600 + t * 210 * s) % 1600) - 250} y={520 + rnd(i, 5) * 520} s={s} r={Math.sin(t * 2 + i) * 25} o={0.95} />; })}
        {Array.from({length: 34}, (_, i) => {
          const a = i * 0.045;
          if (t < a) return null;
          return <Terron key={i} x={-90 + (t - a) * (430 + rnd(i) * 330)} y={520 + rnd(i, 2) * 480 + Math.sin(t * 4 + i) * 16} s={0.75 + rnd(i, 3) * 0.55} r={t * 90 + i * 50} brillo />;
        })}
        <rect x={80} y={1090} width={920} height={420} rx={44} fill="#06130E" opacity={0.82} />
        <rect x={80} y={1090} width={920} height={420} rx={44} fill="none" stroke={sac > 0 ? K.coral : K.menta} strokeWidth={6} opacity={0.7} />
        <Txt x={130} y={1160} s={40} c={K.menta} a="start" ls={2}>AZÚCAR EN SANGRE</Txt>
        {[0, 1, 2].map((i) => <line key={i} x1={130} x2={950} y1={1230 + i * 95} y2={1230 + i * 95} stroke="#fff" strokeOpacity={0.1} strokeWidth={3} />)}
        <polyline points={pts} fill="none" stroke={K.ambar} strokeWidth={16} strokeLinecap="round" strokeLinejoin="round" filter="url(#glow)" />
        <circle cx={150 + 780 * U} cy={gy(U)} r={22 + sac * 16} fill="#fff" stroke={K.ambar} strokeWidth={9} filter="url(#glow)" />
        {sac > 0 ? <circle cx={150 + 780 * U} cy={gy(U)} r={30 + (1 - sac) * 150} fill="none" stroke={K.coral} strokeWidth={10} opacity={sac} /> : null}
      </Cam>
      <Vineta />
      {sac > 0.5 ? <rect width={1080} height={1920} fill={K.coral} opacity={(sac - 0.5) * 0.5} /> : null}
    </>
  );
};
