// «¿Qué pasa en tu cuerpo cuando te tomas una lata de refresco?» — reel de referencia del estilo cine.
// Cada frase del guion tiene su escena. Todo se dibuja aquí con SVG; del kit solo salen la cámara, los fondos, Calu y piezas pequeñas.
import React from 'react';
import {Burbujas, Cam, Chip, Estudio, Fuente, Globulo, Interior, K, Lata, Llave, Terron, Txt, Vineta, back, clamp, ease, easeIn, easeOut, golpe, lerp, lerpP, prog, rnd} from '../base';
import type {E, P, Tramo} from '../base';
import {CaluCuerpo, HOMBRO_D, Tubo, brazo} from '../CaluCuerpo';

// 1-2 · Calu se toma la lata; rayos X; el trago baja al estómago y la cámara se mete dentro
const EscBeber: React.FC<E> = ({t, d, c, f}) => {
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
        <Estudio t={t} luces={zf < 0.02} />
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
const EscEstomago: React.FC<E> = ({t, d, c}) => {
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
const EscIntestino: React.FC<E> = ({t, d, c}) => {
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
const EscSangre: React.FC<E> = ({t, d, c}) => {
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

const Celula: React.FC<{x: number; y: number; rx: number; ry: number; t: number; llena: number}> = ({x, y, rx, ry, t, llena}) => (
  <g transform={`translate(${x} ${y}) scale(${1 + Math.sin(t * 3 + x) * 0.012 + llena * 0.03})`}>
    <ellipse rx={rx + 10} ry={ry + 10} fill={K.menta} opacity={0.18 * llena} filter="url(#suave)" />
    <ellipse rx={rx} ry={ry} fill="url(#gCelula)" stroke={K.linea} strokeWidth={10} />
    <ellipse rx={rx - 16} ry={ry - 16} fill="none" stroke="#B9F0FF" strokeWidth={7} opacity={0.6} strokeDasharray="34 22" strokeDashoffset={t * 30} />
    <circle cx={-rx * 0.35} cy={ry * 0.2} r={ry * 0.3} fill="#164A6C" stroke={K.linea} strokeWidth={7} />
    <path d={`M${-rx * 0.6} ${-ry * 0.5} Q${-rx * 0.2} ${-ry * 0.8} ${rx * 0.3} ${-ry * 0.62}`} stroke="#fff" strokeWidth={10} fill="none" strokeLinecap="round" opacity={0.4} />
  </g>
);

// 7 · El páncreas suelta llaves de insulina; abren las puertas de las células y el azúcar entra
const EscPancreas: React.FC<E> = ({t, d, c}) => {
  const tPan = c('páncreas'), tManda = c('manda'), tIns = c('insulina'), tMete = c('meterla'), tCel = c('células');
  const pulso = Math.max(golpe(t, tPan, 0.4), golpe(t, tManda, 0.35));
  const puerta: P[] = [{x: 300, y: 1128}, {x: 780, y: 1128}];
  const abre = (j: number) => ease(prog(t, tMete - 0.25 + j * 0.1, tMete + 0.05 + j * 0.1));
  const dentro = prog(t, tMete, d);
  return (
    <>
      <Cam z={lerp(1.14, 1.0, easeOut(prog(t, 0, 0.3))) * lerp(1, 1.05, prog(t, 0.3, d))} fx={540} fy={lerp(900, 990, ease(prog(t, tIns, tMete + 0.3)))}>
        <Interior t={t} tono="morado" />
        {[0, 1].map((j) => <Celula key={j} x={puerta[j].x} y={1345} rx={228} ry={200} t={t} llena={dentro} />)}
        {Array.from({length: 14}, (_, i) => {
          const j = i % 2, ts = tMete + 0.02 + i * 0.05;
          const libre: P = {x: 110 + rnd(i) * 860 + Math.sin(t * 2 + i) * 26, y: 800 + rnd(i, 2) * 200 + Math.cos(t * 2.6 + i) * 18};
          const a = ease(prog(t, ts, ts + 0.3)), b = ease(prog(t, ts + 0.3, ts + 0.55));
          const fin: P = {x: puerta[j].x - 110 + rnd(i, 4) * 220, y: 1300 + rnd(i, 6) * 150};
          const p = b > 0 ? lerpP({x: puerta[j].x, y: 1150}, fin, b) : lerpP(libre, {x: puerta[j].x, y: 1150}, a);
          return <Terron key={i} x={p.x} y={p.y} s={lerp(0.8, 0.55, b)} r={t * 50 + i * 37} brillo={b < 1} />;
        })}
        {[0, 1].map((j) => (
          <g key={j} transform={`translate(${puerta[j].x - 62} ${puerta[j].y}) rotate(${-112 * abre(j)})`}>
            <rect x={0} y={-36} width={124} height={72} rx={16} fill={K.ambar} stroke={K.linea} strokeWidth={8} />
            <circle cx={62} cy={-6} r={11} fill={K.linea} /><rect x={57} y={-6} width={10} height={24} rx={3} fill={K.linea} />
          </g>
        ))}
        <g transform={`translate(540 ${lerp(180, 610, back(prog(t, 0, 0.35)))}) scale(${1 + pulso * 0.09} ${1 - pulso * 0.05})`}>
          <path d="M-430 10 C-440 -90 -310 -125 -200 -92 C-80 -135 60 -125 160 -82 C260 -115 410 -75 428 -8 C446 66 340 104 240 82 C140 124 20 114 -80 92 C-200 124 -410 104 -430 10 Z" fill="#F7C873" stroke={K.linea} strokeWidth={10} strokeLinejoin="round" />
          {Array.from({length: 13}, (_, i) => <ellipse key={i} cx={-350 + i * 58} cy={(i % 2 ? 26 : -28) + Math.sin(i) * 8} rx={34} ry={27} fill="#FFE2A6" opacity={0.75} />)}
          <path d="M-380 -30 Q-200 -90 -40 -70" stroke="#fff" strokeWidth={10} fill="none" strokeLinecap="round" opacity={0.5} />
        </g>
        {[0, 1, 2, 3, 4].map((i) => {
          const ts = tManda + i * 0.11, q = prog(t, ts, ts + 0.5);
          if (q <= 0) return null;
          const j = i % 2, ini: P = {x: 250 + i * 145, y: 690};
          const fin: P = i < 2 ? {x: puerta[j].x, y: puerta[j].y - 96} : {x: 400 + (i - 2) * 140, y: 900 + Math.sin(t * 3 + i) * 30};
          const p = lerpP(ini, fin, ease(q));
          const gira = i < 2 ? prog(t, tMete - 0.25, tMete) * 90 : 0;
          return <Llave key={i} x={p.x + Math.sin(q * Math.PI) * (i % 2 ? 60 : -60)} y={p.y} r={(1 - q) * (i % 2 ? 140 : -140) + gira} s={0.85} />;
        })}
        <Chip x={270} y={790} texto="PÁNCREAS" k={prog(t, tPan, tPan + 0.22) * (1 - prog(t, tMete - 0.2, tMete))} color={K.crema} />
        <Chip x={800} y={800} texto="INSULINA" k={prog(t, tIns, tIns + 0.22) * (1 - prog(t, tMete + 0.2, tMete + 0.4))} />
        <Chip x={540} y={1500} texto="TUS CÉLULAS" k={prog(t, tCel - 0.1, tCel + 0.12)} color={K.ambar} />
      </Cam>
      <Vineta />
    </>
  );
};

// 8 · La célula ya está llena: lo que sobra rebota y cae a la reserva, que se infla
const EscReserva: React.FC<E> = ({t, d, c}) => {
  const tGas = c('gastas'), tGua = c('guarda');
  const llegada = (i: number) => 0.12 + i * 0.17;
  const n = Array.from({length: 8}, (_, i) => i).filter((i) => t >= llegada(i) + 0.62).length;
  const bote = Array.from({length: 8}, (_, i) => golpe(t, llegada(i) + 0.62, 0.22)).reduce((a, b) => Math.max(a, b), 0);
  const R = 150 + n * 13;
  return (
    <>
      <Cam z={lerp(1.1, 1.0, easeOut(prog(t, 0, 0.3)))} fx={540} fy={lerp(900, 1000, ease(prog(t, 0.2, 1.2)))}>
        <Interior t={t} tono="morado" />
        <Celula x={540} y={770} rx={270} ry={190} t={t} llena={1} />
        {Array.from({length: 9}, (_, i) => <Terron key={i} x={420 + (i % 5) * 62 + (i > 4 ? 30 : 0)} y={730 + (i > 4 ? 66 : 0) + Math.sin(t * 3 + i) * 5} s={0.55} r={i * 30} />)}
        <path d="M540 975 L540 1150" stroke={K.crema} strokeWidth={9} strokeDasharray="22 20" strokeDashoffset={-t * 140} opacity={0.55} strokeLinecap="round" />
        <g transform={`translate(540 ${1330}) scale(${1 + bote * 0.07} ${1 - bote * 0.05})`}>
          <circle r={R + 26} fill={K.ambar} opacity={0.16} filter="url(#suave)" />
          <circle r={R} fill="url(#gGrasa)" stroke={K.linea} strokeWidth={10} />
          <path d={`M${-R * 0.6} ${-R * 0.45} Q${-R * 0.25} ${-R * 0.82} ${R * 0.25} ${-R * 0.72}`} stroke="#fff" strokeWidth={13} fill="none" strokeLinecap="round" opacity={0.7} />
          {t > tGua - 0.12 ? <g transform={`scale(${back(prog(t, tGua - 0.12, tGua + 0.12))})`}><Txt x={0} y={22} s={64} c="#6B3F00">RESERVA</Txt></g> : null}
        </g>
        {Array.from({length: 8}, (_, i) => {
          const ts = llegada(i), lado = i % 2 ? 1 : -1;
          if (t < ts || t > ts + 0.62) return null;
          const ini: P = {x: 540 + lado * 640, y: 600 + rnd(i) * 160}, choca: P = {x: 540 + lado * 285, y: 740 + rnd(i, 2) * 60}, fin: P = {x: 540 + lado * 30, y: 1330 - R + 20};
          const a = prog(t, ts, ts + 0.26), b = prog(t, ts + 0.26, ts + 0.62);
          const p = b > 0 ? {x: lerp(choca.x + lado * Math.sin(b * Math.PI) * 120, fin.x, b), y: lerp(choca.y, fin.y, b * b)} : lerpP(ini, choca, a);
          return <Terron key={i} x={p.x} y={p.y} s={0.95} r={t * 300 + i * 40} brillo />;
        })}
        {Array.from({length: 8}, (_, i) => { const g = golpe(t, llegada(i) + 0.26, 0.2), lado = i % 2 ? 1 : -1; return g > 0 ? <circle key={i} cx={540 + lado * 285} cy={770} r={30 + (1 - g) * 60} fill="none" stroke="#fff" strokeWidth={8} opacity={g} /> : null; })}
        <Chip x={540} y={520} texto="YA ESTÁ LLENA" k={prog(t, tGas - 0.3, tGas - 0.08)} />
      </Cam>
      <Vineta />
    </>
  );
};

// 9 · De vuelta con Calu: la lata vacía, la tripa igual y el medidor de «lleno» casi ni se mueve
const EscNoLlena: React.FC<E> = ({t, d, c, f}) => {
  const tNada = c('nada'), tCasi = c('casi'), tLlena = c('llena');
  const voltea = ease(prog(t, tNada - 0.3, tNada));
  const aguja = lerp(-86, -62, ease(prog(t, tCasi - 0.15, tCasi + 0.15))) + Math.sin(t * 22) * 5 * golpe(t, tCasi + 0.15, 0.6) - 14 * ease(prog(t, tLlena, tLlena + 0.3));
  const arco = (a0: number, a1: number, col: string) => { const r = 170, p = (a: number) => `${Math.sin((a * Math.PI) / 180) * r} ${-Math.cos((a * Math.PI) / 180) * r}`; return <path d={`M${p(a0)} A${r} ${r} 0 0 1 ${p(a1)}`} stroke={col} strokeWidth={46} fill="none" />; };
  return (
    <>
      <Cam z={lerp(1.16, 1.0, easeOut(prog(t, 0, 0.3))) * lerp(1, 1.05, prog(t, 0.3, d))} fx={540} fy={960}>
        <Estudio t={t} />
        <g transform="translate(290 1590) scale(1.04)">
          <CaluCuerpo frame={f} manoI={{x: -30 + Math.cos(t * 7) * 30, y: -520 + Math.sin(t * 7) * 22}} manoD={{x: 190, y: lerp(-430, -520, voltea)}} boca="seria" cejas={-0.7} mira={{x: 0.9, y: -0.3}} cabeza={5} enManoD={<Lata x={0} y={-6} r={lerp(0, 168, voltea)} s={0.78} />} />
          {voltea >= 1 ? [0, 1].map((i) => { const q = ((t - tNada) * 1.6 + i * 0.5) % 1; return <path key={i} d="M0 -14 C10 0 12 8 0 14 C-12 8 -10 0 0 -14 Z" transform={`translate(${196} ${-440 + q * 300}) scale(${1.6 * (1 - q * 0.4)})`} fill={K.colaLuz} stroke={K.linea} strokeWidth={4} opacity={1 - q} />; }) : null}
          {t > tLlena - 0.3 ? [0, 1, 2].map((i) => <path key={i} d="M0 0 l14 -12 l14 12 l14 -12" transform={`translate(${-150 - i * 16} ${-560 + i * 44}) rotate(${-20 + i * 20})`} stroke={K.ambar} strokeWidth={9} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={0.5 + 0.5 * Math.sin(t * 20 + i)} />) : null}
        </g>
        <g transform={`translate(800 1010) scale(${back(prog(t, 0.08, 0.4)) * 0.94})`}>
          <rect x={-250} y={-290} width={500} height={400} rx={48} fill="#06130E" opacity={0.8} stroke={K.menta} strokeWidth={6} />
          <Txt x={0} y={-224} s={42} c={K.crema}>¿TE LLENÓ?</Txt>
          <g transform="translate(0 30)">
            {arco(-90, -30, K.coral)}{arco(-30, 30, K.ambar)}{arco(30, 90, K.menta)}
            <g transform={`rotate(${aguja})`}><path d="M-13 0 L0 -160 L13 0 Z" fill={K.crema} stroke={K.linea} strokeWidth={7} strokeLinejoin="round" /></g>
            <circle r={24} fill={K.crema} stroke={K.linea} strokeWidth={8} />
            <Txt x={-170} y={58} s={30} c={K.coral}>NADA</Txt><Txt x={170} y={58} s={30} c={K.menta}>LLENO</Txt>
          </g>
        </g>
        {t > tLlena - 0.1 ? (
          <g transform={`translate(810 590) scale(${back(prog(t, tLlena - 0.1, tLlena + 0.15))})`}>
            <circle cx={-150} cy={110} r={16} fill={K.crema} stroke={K.linea} strokeWidth={6} /><circle cx={-112} cy={76} r={24} fill={K.crema} stroke={K.linea} strokeWidth={6} />
            <ellipse rx={130} ry={104} fill={K.crema} stroke={K.linea} strokeWidth={8} />
            <g transform={`rotate(${Math.sin(t * 6) * 6}) translate(0 16)`}>
              <path d="M-78 30 A78 78 0 0 1 78 30 Z" fill="#7CC36A" stroke={K.linea} strokeWidth={7} strokeLinejoin="round" transform="translate(0 -14)" />
              <circle cx={-34} cy={-34} r={15} fill={K.coral} stroke={K.linea} strokeWidth={5} /><circle cx={6} cy={-48} r={15} fill="#8A4A22" stroke={K.linea} strokeWidth={5} /><circle cx={42} cy={-30} r={14} fill={K.coral} stroke={K.linea} strokeWidth={5} />
              <path d="M-84 34 A84 84 0 0 1 84 34 Z" fill={K.ambar} stroke={K.linea} strokeWidth={8} strokeLinejoin="round" />
              <circle cx={-36} cy={6} r={5} fill="#C98A1E" /><circle cx={10} cy={-12} r={5} fill="#C98A1E" /><circle cx={40} cy={12} r={5} fill="#C98A1E" />
            </g>
          </g>
        ) : null}
      </Cam>
      <Vineta />
    </>
  );
};

// 10 · El tarro del día: la raya de la OMS a 25 g y la lata que lo desborda hasta 39 g
const EscOMS: React.FC<E> = ({t, d, c, f}) => {
  const tPas = c('pasaste'), tOMS = c('OMS');
  const g = t < tPas ? lerp(0, 25, prog(t, 0.35, tPas)) : lerp(25, 39, easeOut(prog(t, tPas, tPas + 1.3)));
  const Y = (x: number) => 1464 - (x / 45) * 780, y25 = Y(25), y = Y(g);
  const paso = golpe(t, tPas, 0.45), vierte = t > 0.3 && g < 38.9;
  const pasado = t >= tPas;
  const JARRO = 'M300 700 L300 1400 Q300 1480 380 1480 L700 1480 Q780 1480 780 1400 L780 700';
  return (
    <>
      <Cam z={lerp(1.14, 1.0, easeOut(prog(t, 0, 0.3))) * lerp(1, 1.04, prog(t, 0.3, d))} fx={540 + Math.sin(t * 90) * 14 * paso} fy={960 + Math.cos(t * 70) * 10 * paso}>
        <Estudio t={t} />
        <g transform="translate(935 1930) scale(0.8)">
          <CaluCuerpo frame={f} manoI={pasado ? {x: -100, y: -775} : undefined} manoD={pasado ? {x: 100, y: -775} : undefined} boca={pasado ? 'o' : 'sonrisa'} ojos={pasado ? 'grandes' : 'abiertos'} cejas={pasado ? 1 : 0.2} mira={{x: -0.9, y: -0.5}} salto={paso * 30} />
        </g>
        <clipPath id="clipJarro"><path d={JARRO + ' Z'} /></clipPath>
        <path d={JARRO + ' Z'} fill="#0A2018" opacity={0.55} />
        <g clipPath="url(#clipJarro)">
          <path d={`M280 ${y + 26} Q540 ${y - 46} 800 ${y + 26} L800 1500 L280 1500 Z`} fill="#FDFBF5" />
          {g > 25 ? <path d={`M280 ${y + 26} Q540 ${y - 46} 800 ${y + 26} L800 ${y25} L280 ${y25} Z`} fill={K.coral} opacity={0.9} /> : null}
          {Array.from({length: 60}, (_, i) => { const yy = 1470 - rnd(i, 2) * 760; return yy > y + 10 ? <circle key={i} cx={320 + rnd(i) * 440} cy={yy} r={4} fill={yy < y25 ? '#C4381C' : '#C9D3D9'} /> : null; })}
          {vierte ? <g><path d={`M${516 + Math.sin(t * 40) * 4} 560 L${564 + Math.sin(t * 40) * 4} 560 L${572 + Math.sin(t * 31) * 6} ${y + 10} L${508 + Math.sin(t * 27) * 6} ${y + 10} Z`} fill="#fff" opacity={0.92} />{Array.from({length: 10}, (_, i) => <circle key={i} cx={540 + (rnd(i) - 0.5) * 60} cy={600 + ((rnd(i, 3) * 900 + t * 1500) % Math.max(60, y - 600))} r={7} fill="#fff" />)}</g> : null}
        </g>
        <path d={JARRO} fill="url(#gVidrio)" stroke={K.crema} strokeWidth={13} strokeLinecap="round" strokeLinejoin="round" />
        <rect x={278} y={676} width={524} height={34} rx={17} fill={K.crema} stroke={K.linea} strokeWidth={7} />
        <rect x={336} y={760} width={22} height={560} rx={11} fill="#fff" opacity={0.22} />
        <line x1={270} x2={810} y1={y25} y2={y25} stroke={paso > 0 ? K.coral : K.menta} strokeWidth={10 + paso * 10} strokeDasharray="30 18" strokeLinecap="round" filter="url(#glow)" />
        <g transform={`translate(150 ${y25}) scale(${back(prog(t, 0.1, 0.4)) * (1 + paso * 0.15)})`}>
          <rect x={-120} y={-76} width={240} height={152} rx={30} fill={K.menta} stroke={K.linea} strokeWidth={8} />
          <Txt x={0} y={-26} s={30} c={K.linea}>IDEAL AL DÍA</Txt><Txt x={0} y={46} s={70} c={K.linea}>25 g</Txt>
        </g>
        <g transform={`translate(540 ${lerp(160, 530, back(prog(t, 0.05, 0.35)))})`}><Lata x={0} y={0} r={lerp(60, 152, ease(prog(t, 0.15, 0.4))) + Math.sin(t * 12) * 3} s={1.15} /></g>
        <g transform={`translate(930 860) scale(${1 + paso * 0.25})`}>
          <Txt x={0} y={0} s={118} c={g > 25 ? K.coral : K.crema}>{Math.round(g)}</Txt><Txt x={0} y={56} s={46} c={g > 25 ? K.coral : K.crema}>gramos</Txt>
        </g>
        <Chip x={930} y={1010} texto="+14 g" k={prog(t, tPas + 1.2, tPas + 1.45)} color={K.coral} tinta="#fff" s={1.2} />
        <Fuente x={540} y={1540} texto="OMS, 2015" k={prog(t, tOMS - 0.25, tOMS)} />
        {paso > 0 ? <circle cx={540} cy={y25} r={120 + (1 - paso) * 520} fill="none" stroke={K.coral} strokeWidth={14} opacity={paso} /> : null}
      </Cam>
      <Vineta />
    </>
  );
};

// 11 · CTA: Calu con el móvil, el comentario «APP» se escribe y sale el mensaje con Caluru
const EscCTA: React.FC<E> = ({t, d, c, f}) => {
  const tIph = c('iPhone'), tCom = c('comenta'), tApp = c('APP'), tEnv = c('envío');
  const letras = t < tApp ? 0 : Math.min(3, 1 + Math.floor((t - tApp) / 0.09));
  const env = prog(t, tEnv - 0.1, tEnv + 0.25);
  const mano: P = {x: 196, y: -640 - golpe(t, tIph, 0.3) * 40};
  const ini: P = {x: 540 + 196, y: 1700 - 640}, fin: P = {x: 800, y: 1330};
  const pm = lerpP(ini, fin, ease(env));
  return (
    <>
      <Cam z={lerp(1.16, 1.0, easeOut(prog(t, 0, 0.3))) * lerp(1, 1.05, prog(t, 0.3, d))} fx={540} fy={960}>
        <Estudio t={t} />
        {Array.from({length: 26}, (_, i) => { const q = ((t - tApp) * 0.7 + rnd(i)) % 1; return t > tApp ? <rect key={i} x={rnd(i, 2) * 1080} y={380 + q * 1300} width={22} height={12} rx={4} fill={[K.ambar, K.menta, K.coral, '#fff'][i % 4]} transform={`rotate(${t * 300 + i * 40} ${rnd(i, 2) * 1080 + 11} ${386 + q * 1300})`} opacity={1 - q} /> : null; })}
        <g transform="translate(540 1700)">
          <CaluCuerpo frame={f} manoD={mano} manoI={{x: -200 + Math.sin(t * 9) * 26, y: -700 + Math.cos(t * 9) * 16}} boca="feliz" cejas={0.5} mira={{x: 0, y: 0}} salto={golpe(t, tApp, 0.3) * 40}
            enManoD={<g transform="rotate(10)"><rect x={-58} y={-150} width={116} height={212} rx={22} fill={K.linea} stroke={K.linea} strokeWidth={8} /><rect x={-48} y={-138} width={96} height={188} rx={14} fill={K.crema} /><rect x={-36} y={-122} width={72} height={46} rx={10} fill={K.camiseta} /><rect x={-36} y={-66} width={72} height={12} rx={6} fill="#C9C2AE" /><rect x={-36} y={-44} width={52} height={12} rx={6} fill="#C9C2AE" /><rect x={-36} y={-18} width={72} height={46} rx={10} fill={K.ambar} /></g>} />
        </g>
        <g transform={`translate(540 560) scale(${back(prog(t, tCom - 0.12, tCom + 0.15))})`}>
          <path d="M-290 -110 H290 Q350 -110 350 -50 V50 Q350 110 290 110 H40 L-10 176 L-30 110 H-290 Q-350 110 -350 50 V-50 Q-350 -110 -290 -110 Z" fill={K.crema} stroke={K.linea} strokeWidth={10} strokeLinejoin="round" />
          <circle cx={-250} cy={0} r={56} fill="#A9BFA4" stroke={K.linea} strokeWidth={7} /><circle cx={-250} cy={-14} r={20} fill={K.crema} /><path d="M-286 36 Q-250 -4 -214 36" fill={K.crema} />
          {letras === 0 ? [0, 1, 2].map((i) => <circle key={i} cx={-60 + i * 60} cy={Math.sin(t * 12 - i) * 12} r={17} fill="#8E9A90" />) : <Txt x={-150} y={48} s={140} c={K.camisetaOsc} a="start" ls={8}>{'APP'.slice(0, letras)}</Txt>}
          {letras > 0 && Math.floor(t * 4) % 2 === 0 ? <rect x={-150 + letras * 108 + 6} y={-62} width={10} height={120} rx={5} fill={K.linea} /> : null}
        </g>
        {env > 0 ? (
          <g transform={`translate(${pm.x} ${pm.y}) rotate(${(1 - env) * -20}) scale(${back(env) * 0.92 * (1 + golpe(t, tEnv + 0.25, 0.25) * 0.08)})`}>
            <rect x={-230} y={-96} width={460} height={192} rx={46} fill={K.camiseta} stroke={K.linea} strokeWidth={10} />
            <rect x={-200} y={-66} width={132} height={132} rx={32} fill={K.crema} stroke={K.linea} strokeWidth={7} />
            <path d="M-134 34 L-134 -8 M-134 -8 C-134 -40 -166 -44 -172 -40 C-170 -14 -150 -4 -134 -8 M-134 -18 C-132 -46 -104 -52 -96 -48 C-98 -24 -116 -12 -134 -18" stroke={K.camisetaOsc} strokeWidth={10} fill="none" strokeLinecap="round" strokeLinejoin="round" />
            <Txt x={-44} y={-4} s={62} c="#fff" a="start">Caluru</Txt>
            <Txt x={-44} y={46} s={32} c={K.crema} a="start" w={600}>tu plan · enviado ✓</Txt>
          </g>
        ) : null}
      </Cam>
      <Vineta />
    </>
  );
};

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
const EscCaluru: React.FC<E> = ({t, d, c, f}) => {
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

// Qué frases cubre cada escena (índices desde 0, ambos incluidos)
export const tramos: Tramo[] = [
  {de: 0, a: 1, C: EscBeber}, {de: 2, a: 3, C: EscEstomago}, {de: 4, a: 4, C: EscIntestino}, {de: 5, a: 5, C: EscSangre},
  {de: 6, a: 6, C: EscPancreas}, {de: 7, a: 7, C: EscReserva}, {de: 8, a: 8, C: EscNoLlena}, {de: 9, a: 9, C: EscOMS},
  {de: 10, a: 11, C: EscCaluru}, {de: 12, a: 12, C: EscCTA},
];
