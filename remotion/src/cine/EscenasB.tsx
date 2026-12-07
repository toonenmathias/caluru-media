import React from 'react';
import {Cam, Chip, Estudio, Fuente, Interior, K, Lata, Llave, P, Terron, Txt, Vineta, back, ease, easeOut, golpe, lerp, lerpP, prog, rnd} from './base';
import {CaluCuerpo} from './CaluCuerpo';
import type {E} from './EscenasA';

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
export const EscPancreas: React.FC<E> = ({t, d, c}) => {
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
export const EscReserva: React.FC<E> = ({t, d, c}) => {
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
export const EscNoLlena: React.FC<E> = ({t, d, c, f}) => {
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
export const EscOMS: React.FC<E> = ({t, d, c, f}) => {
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
export const EscCTA: React.FC<E> = ({t, d, c, f}) => {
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
