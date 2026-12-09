// «¿Por qué tu pechuga de pollo queda seca?» — estilo limpio (09-dic): un protagonista por plano, fondo de degradado
// suave, sin contorno negro, sin caras, casi sin texto, movimiento lento. La pechuga es la protagonista; por dentro,
// sus fibras son tubos-esponja llenos de agua celeste que el calor (resplandor paprika) encoge y exprime.
// Objetos que vuelven: la sartén (gancho, jugo, reloj, problema, bucle), el aro-reloj y la báscula.
import React from 'react';
import {Cam, Fuente, Txt, clamp, ease, easeIn, easeOut, golpe, lerp, prog, rnd} from '../base';
import type {E, Tramo} from '../base';
import {Brote, Movil} from '../kit';

// ── Utilidades ──────────────────────────────────────────────────────────────────────────
const campana = (x: number) => Math.sin(Math.PI * clamp(x));
const TINTA = '#4A3222';
const PAPRIKA = '#D9622B';

// ── Degradados propios (prefijo pq) ─────────────────────────────────────────────────────
const QDefs: React.FC = () => (
  <defs>
    <linearGradient id="pqFondo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#F6CBAE" /><stop offset="0.45" stopColor="#FBE2CF" /><stop offset="1" stopColor="#FFF4E8" /></linearGradient>
    <radialGradient id="pqLuz" cx="50%" cy="50%" r="50%"><stop offset="0" stopColor="#FFFFFF" stopOpacity="0.75" /><stop offset="1" stopColor="#FFFFFF" stopOpacity="0" /></radialGradient>
    <linearGradient id="pqMesa" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFF2E4" /><stop offset="0.3" stopColor="#F1DBC5" /><stop offset="1" stopColor="#E3C6AA" /></linearGradient>
    <radialGradient id="pqCuerpo" cx="50%" cy="48%" r="78%"><stop offset="0" stopColor="#FFEDE9" /><stop offset="0.5" stopColor="#F8C7C6" /><stop offset="1" stopColor="#D98596" /></radialGradient>
    <radialGradient id="pqHalo" cx="50%" cy="50%" r="50%"><stop offset="0" stopColor="#FFFFFF" stopOpacity="0.6" /><stop offset="1" stopColor="#FFFFFF" stopOpacity="0" /></radialGradient>
    <radialGradient id="pqCrudo" cx="40%" cy="34%" r="78%"><stop offset="0" stopColor="#FFDCD5" /><stop offset="0.55" stopColor="#F4A7A5" /><stop offset="1" stopColor="#D8767E" /></radialGradient>
    <radialGradient id="pqDorado" cx="40%" cy="34%" r="78%"><stop offset="0" stopColor="#FFF1CF" /><stop offset="0.55" stopColor="#EDC07C" /><stop offset="1" stopColor="#BE7B36" /></radialGradient>
    <radialGradient id="pqSeco" cx="40%" cy="34%" r="78%"><stop offset="0" stopColor="#E6BC86" /><stop offset="0.6" stopColor="#C38746" /><stop offset="1" stopColor="#8C5322" /></radialGradient>
    <linearGradient id="pqCrudoLado" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFD9D2" /><stop offset="0.5" stopColor="#F3A2A2" /><stop offset="1" stopColor="#D97980" /></linearGradient>
    <linearGradient id="pqDoradoLado" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFEFC9" /><stop offset="0.5" stopColor="#EDBD76" /><stop offset="1" stopColor="#C38339" /></linearGradient>
    <radialGradient id="pqSarten" cx="44%" cy="38%" r="72%"><stop offset="0" stopColor="#55535A" /><stop offset="0.7" stopColor="#2D2C31" /><stop offset="1" stopColor="#1B1A1E" /></radialGradient>
    <linearGradient id="pqBorde" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#6E6C73" /><stop offset="1" stopColor="#242328" /></linearGradient>
    <radialGradient id="pqAgua" cx="38%" cy="32%" r="75%"><stop offset="0" stopColor="#EFFAFF" /><stop offset="0.5" stopColor="#93D1EE" /><stop offset="1" stopColor="#4EA4D2" /></radialGradient>
    <radialGradient id="pqJugo" cx="50%" cy="50%" r="50%"><stop offset="0" stopColor="#D8F0FA" stopOpacity="0.95" /><stop offset="0.75" stopColor="#A8D8EE" stopOpacity="0.8" /><stop offset="1" stopColor="#8CC8E4" stopOpacity="0" /></radialGradient>
    <radialGradient id="pqSombra" cx="50%" cy="50%" r="50%"><stop offset="0" stopColor="#6B3F22" stopOpacity="0.36" /><stop offset="1" stopColor="#6B3F22" stopOpacity="0" /></radialGradient>
    <linearGradient id="pqCalor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={PAPRIKA} stopOpacity="0" /><stop offset="1" stopColor={PAPRIKA} stopOpacity="0.7" /></linearGradient>
    <linearGradient id="pqFibra" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFD3CE" /><stop offset="0.5" stopColor="#F4A5A6" /><stop offset="1" stopColor="#DF7F89" /></linearGradient>
    <linearGradient id="pqFibraCoc" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFF4E0" /><stop offset="0.5" stopColor="#F1D4A6" /><stop offset="1" stopColor="#D8A665" /></linearGradient>
    <linearGradient id="pqMadera" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#E9C391" /><stop offset="1" stopColor="#C38E58" /></linearGradient>
    <radialGradient id="pqRodillo" cx="40%" cy="35%" r="70%"><stop offset="0" stopColor="#F6D9AE" /><stop offset="1" stopColor="#C68E54" /></radialGradient>
    <linearGradient id="pqVerde" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3AA877" /><stop offset="1" stopColor="#24835A" /></linearGradient>
    <linearGradient id="pqPlato" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFFFFF" /><stop offset="1" stopColor="#E7DED2" /></linearGradient>
    <linearGradient id="pqAcero" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#9AA3A8" /><stop offset="0.4" stopColor="#F1F4F5" /><stop offset="1" stopColor="#808A8F" /></linearGradient>
    <linearGradient id="pqBascula" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFFFFF" /><stop offset="1" stopColor="#E5DFD7" /></linearGradient>
    <linearGradient id="pqOlla" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#F2F4F5" /><stop offset="0.5" stopColor="#B9C1C6" /><stop offset="1" stopColor="#8B959B" /></linearGradient>
  </defs>
);

// ── Fondos ──────────────────────────────────────────────────────────────────────────────
// (A) melocotón-crema con tres luces desenfocadas que flotan despacio
const Fondo: React.FC<{t: number}> = ({t}) => (
  <g>
    <rect x={-200} y={-200} width={1480} height={2320} fill="url(#pqFondo)" />
    {[0, 1, 2].map((i) => (
      <circle key={i} cx={200 + i * 340 + Math.sin(t * 0.3 + i * 2) * 50} cy={640 + (i % 2) * 300 + Math.cos(t * 0.25 + i) * 40} r={300} fill="url(#pqLuz)" opacity={0.5} />
    ))}
  </g>
);
// Mesa lisa (dentro de la cámara)
const Mesa: React.FC<{y?: number}> = ({y = 1200}) => (
  <g>
    <rect x={-2400} y={y} width={6000} height={3000} fill="url(#pqMesa)" />
    <rect x={-2400} y={y} width={6000} height={5} fill="#FFFFFF" opacity={0.7} />
  </g>
);
// (B) dentro de la pechuga: rosa claro con resplandor que respira
const FondoB: React.FC<{t: number; o?: number}> = ({t, o = 1}) => (
  <g opacity={o}>
    <rect x={-200} y={-200} width={1480} height={2320} fill="url(#pqCuerpo)" />
    {[0, 1, 2].map((i) => (
      <circle key={i} cx={220 + i * 320 + Math.sin(t * 0.35 + i) * 40} cy={700 + (i % 2) * 420 + Math.cos(t * 0.3 + i * 2) * 40} r={280} fill="url(#pqHalo)" opacity={0.55} />
    ))}
  </g>
);

// ── Protagonista: la pechuga (vista desde arriba). sy < 1 la inclina en perspectiva ─────
const PECHUGA = 'M-292 6 C-304 -104 -214 -172 -92 -170 C18 -168 118 -142 198 -100 C262 -66 302 -22 288 22 C274 64 206 84 126 102 C46 120 -36 152 -122 152 C-232 152 -286 92 -292 6 Z';
const VETAS = [0, 1, 2].map((i) => `M-250 ${-60 + i * 62} C-150 ${-96 + i * 60} 10 ${-110 + i * 56} 170 ${-80 + i * 46}`);
const DORADO = [{x: -150, y: -40, rx: 90, ry: 46}, {x: 30, y: 10, rx: 120, ry: 52}, {x: 160, y: -30, rx: 70, ry: 34}, {x: -60, y: 90, rx: 100, ry: 30}];
const GRIETAS = Array.from({length: 10}, (_, i) => ({x: -210 + rnd(i, 61) * 420, y: -110 + rnd(i, 62) * 200, r: rnd(i, 63) * 180}));
const Pechuga: React.FC<{id: string; x?: number; y?: number; s?: number; sy?: number; r?: number; cook?: number; seco?: number; encoge?: number; brillo?: number; suela?: number; sombra?: boolean}> = ({id, x = 0, y = 0, s = 1, sy = 1, r = 0, cook = 0, seco = 0, encoge = 0, brillo = -1, suela = 0, sombra = false}) => {
  const k = 1 - 0.14 * encoge;
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s * k} ${s * k * sy})`}>
      {sombra ? <ellipse cx={10} cy={150} rx={300} ry={46} fill="url(#pqSombra)" /> : null}
      <clipPath id={`pqClP${id}`}><path d={PECHUGA} /></clipPath>
      <path d={PECHUGA} fill="url(#pqCrudo)" />
      {cook > 0 ? <path d={PECHUGA} fill="url(#pqDorado)" opacity={clamp(cook)} /> : null}
      {seco > 0 ? <path d={PECHUGA} fill="url(#pqSeco)" opacity={clamp(seco) * 0.85} /> : null}
      <g clipPath={`url(#pqClP${id})`}>
        {VETAS.map((v, i) => <path key={i} d={v} stroke="#FFE6E0" strokeWidth={14} fill="none" strokeLinecap="round" opacity={0.28 * (1 - clamp(cook * 1.4))} />)}
        <path d="M-230 100 C-120 66 60 58 240 28" stroke="#C9646F" strokeWidth={10} fill="none" strokeLinecap="round" opacity={0.22 * (1 - clamp(cook))} />
        <path d="M-230 100 C-120 66 60 58 240 28" stroke="#B37334" strokeWidth={10} fill="none" strokeLinecap="round" opacity={0.3 * clamp(cook)} />
        {cook > 0 ? DORADO.map((p, i) => <ellipse key={i} cx={p.x} cy={p.y} rx={p.rx} ry={p.ry} transform={`rotate(-12 ${p.x} ${p.y})`} fill="#C17E38" opacity={0.3 * clamp(cook * 1.3 - 0.3) + seco * 0.15} />) : null}
        {cook > 0 ? <path d={PECHUGA} stroke="#B8702C" strokeWidth={46} fill="none" opacity={cook * 0.4 + seco * 0.3} /> : null}
        {suela > 0 ? (
          <g opacity={suela}>
            <path d={PECHUGA} fill="#6E3F1E" opacity={0.4} />
            {Array.from({length: 13}, (_, i) => <path key={i} d={`M${-300 + i * 48} -190 l24 95 l-24 95 l24 95 l-24 95`} stroke="#4A2711" strokeWidth={12} fill="none" opacity={0.55} strokeLinejoin="round" />)}
            <path d="M118 -200 C96 -60 96 60 118 200" stroke="#F3D9B0" strokeWidth={18} fill="none" opacity={0.7} />
          </g>
        ) : null}
        {seco > 0 ? GRIETAS.map((g, i) => <path key={i} d="M-24 0 q10 -9 20 0 t22 0" transform={`translate(${g.x} ${g.y}) rotate(${g.r})`} stroke="#7A4418" strokeWidth={6} fill="none" opacity={seco * 0.55} strokeLinecap="round" />) : null}
        {brillo >= 0 ? <rect x={lerp(-480, 380, brillo)} y={-240} width={120} height={480} transform={`rotate(20 ${lerp(-480, 380, brillo)} 0)`} fill="#FFFFFF" opacity={0.55 * campana(brillo)} /> : null}
      </g>
      <ellipse cx={-120} cy={-92} rx={96} ry={30} transform="rotate(-12 -120 -92)" fill="#FFFFFF" opacity={0.32 * (1 - seco)} />
      <ellipse cx={-150} cy={-104} rx={26} ry={9} transform="rotate(-12 -150 -104)" fill="#FFFFFF" opacity={0.6 * (1 - seco)} />
    </g>
  );
};

// Gota de agua (siempre celeste)
const GOTA = 'M0 -28 C9 -12 18 -2 18 10 C18 22 9 30 0 30 C-9 30 -18 22 -18 10 C-18 -2 -9 -12 0 -28 Z';
const Gota: React.FC<{x: number; y: number; s?: number; r?: number; o?: number}> = ({x, y, s = 1, r = 0, o = 1}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} opacity={clamp(o)}>
    <path d={GOTA} fill="url(#pqAgua)" />
    <ellipse cx={-6} cy={6} rx={5} ry={8} fill="#FFFFFF" opacity={0.85} />
  </g>
);

// Sartén negra vista en tres cuartos (el aceite es el interior). children en el centro del fondo.
const Sarten: React.FC<{x: number; y: number; s?: number; children?: React.ReactNode}> = ({x, y, s = 1, children}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={20} cy={78} rx={480} ry={96} fill="url(#pqSombra)" />
    <path d="M360 40 L840 190" stroke="#2A292E" strokeWidth={72} strokeLinecap="round" />
    <path d="M380 28 L830 168" stroke="#55535A" strokeWidth={14} strokeLinecap="round" opacity={0.6} />
    <ellipse cy={30} rx={420} ry={236} fill="#141317" />
    <ellipse rx={420} ry={236} fill="url(#pqBorde)" />
    <ellipse cy={6} rx={384} ry={208} fill="url(#pqSarten)" />
    <ellipse cx={-110} cy={-70} rx={190} ry={56} fill="#FFFFFF" opacity={0.06} />
    <path d="M-380 -40 C-330 -170 -120 -232 60 -232" stroke="#FFFFFF" strokeWidth={8} fill="none" opacity={0.22} strokeLinecap="round" />
    {children}
  </g>
);
// Sartén vista desde arriba (para el reloj)
const SartenArriba: React.FC<{x: number; y: number; s?: number; children?: React.ReactNode}> = ({x, y, s = 1, children}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <circle cx={16} cy={26} r={340} fill="url(#pqSombra)" />
    <path d="M230 230 L560 560" stroke="#2A292E" strokeWidth={76} strokeLinecap="round" />
    <path d="M246 228 L556 538" stroke="#55535A" strokeWidth={14} strokeLinecap="round" opacity={0.55} />
    <circle r={318} fill="url(#pqBorde)" />
    <circle r={290} fill="url(#pqSarten)" />
    <ellipse cx={-90} cy={-110} rx={150} ry={56} transform="rotate(-30 -90 -110)" fill="#FFFFFF" opacity={0.06} />
    {children}
  </g>
);

// Chisporroteo: burbujitas que nacen y se apagan alrededor de la pechuga
const Chisporroteo: React.FC<{t: number; rx: number; ry: number; cy?: number; k: number; n?: number}> = ({t, rx, ry, cy = 0, k, n = 26}) => {
  if (k <= 0) return null;
  return (
    <g opacity={k}>
      {Array.from({length: n}, (_, i) => {
        const a = rnd(i, 91) * Math.PI * 2, rr = 0.95 + rnd(i, 92) * 0.14, q = (t * (1.8 + rnd(i, 93)) + rnd(i, 94)) % 1;
        return <circle key={i} cx={Math.cos(a) * rx * rr} cy={cy + Math.sin(a) * ry * rr} r={3 + q * 8} fill="#FFFFFF" opacity={0.75 * (1 - q)} />;
      })}
    </g>
  );
};

// Aro-reloj de cocina alrededor de la sartén: zona buena (salvia) hasta la marca y zona «de más» (paprika)
const Aro: React.FC<{r: number; p: number; marca?: number; o?: number; estela?: number}> = ({r, p, marca = 0.75, o = 1, estela = 0}) => {
  const pp = clamp(p), ang = ((-90 + 360 * (p % 1)) * Math.PI) / 180;
  const am = ((-90 + 360 * marca) * Math.PI) / 180;
  return (
    <g opacity={o}>
      <circle r={r} fill="none" stroke="#FFFFFF" strokeOpacity={0.85} strokeWidth={40} />
      <circle r={r} fill="none" stroke="#D3EBDA" strokeWidth={30} pathLength={1} strokeDasharray={`${marca} 1`} transform="rotate(-90)" />
      <circle r={r} fill="none" stroke="#F8D3BE" strokeWidth={30} pathLength={1} strokeDasharray={`${1 - marca} 1`} strokeDashoffset={-marca} transform="rotate(-90)" />
      {estela > 0 ? null : (
        <g>
          <circle r={r} fill="none" stroke="#3AA877" strokeWidth={30} strokeLinecap="round" pathLength={1} strokeDasharray={`${Math.min(pp, marca)} 1`} transform="rotate(-90)" />
          {pp > marca ? <circle r={r} fill="none" stroke={PAPRIKA} strokeWidth={30} strokeLinecap="round" pathLength={1} strokeDasharray={`${pp - marca} 1`} strokeDashoffset={-marca} transform="rotate(-90)" /> : null}
        </g>
      )}
      <line x1={Math.cos(am) * (r - 30)} y1={Math.sin(am) * (r - 30)} x2={Math.cos(am) * (r + 30)} y2={Math.sin(am) * (r + 30)} stroke="#FFFFFF" strokeWidth={8} strokeLinecap="round" />
      {estela > 0
        ? Array.from({length: 7}, (_, j) => {
            const a2 = ang - j * estela * 0.09;
            return <circle key={j} cx={Math.cos(a2) * r} cy={Math.sin(a2) * r} r={26 - j * 2} fill={j === 0 ? '#FFFFFF' : PAPRIKA} opacity={j === 0 ? 1 : 0.5 * (1 - j / 7)} />;
          })
        : null}
      <circle cx={Math.cos(ang) * r} cy={Math.sin(ang) * r + 5} r={30} fill="#000000" opacity={0.12} />
      <circle cx={Math.cos(ang) * r} cy={Math.sin(ang) * r} r={28} fill="#FFFFFF" />
      <circle cx={Math.cos(ang) * r} cy={Math.sin(ang) * r} r={12} fill={pp > marca ? PAPRIKA : '#3AA877'} />
    </g>
  );
};

// ── El gancho: la pechuga cae en la sartén (se reutiliza en el bucle final) ─────────────
const PlanoGancho: React.FC<{t: number; tSeca?: number}> = ({t, tSeca = 99}) => {
  const caida = easeIn(prog(t, -0.4, 0.3));
  const py = lerp(-420, -28, caida);
  const imp = golpe(t, 0.3, 0.45);
  const cook = 0.55 * ease(prog(t, tSeca - 0.35, tSeca + 0.55));
  const jugo = ease(prog(t, tSeca - 0.15, tSeca + 0.6));
  const z = 1.22 + Math.max(0, t) * 0.08;
  const tau = t - 0.3;
  return (
    <>
      <Fondo t={t} />
      <Cam z={z} fx={540} fy={1060}>
        <Mesa y={1250} />
        <Sarten x={540} y={1130}>
          <ellipse cx={0} cy={-6} rx={lerp(170, 280, caida)} ry={lerp(60, 110, caida)} fill="#000000" opacity={0.28 * caida} />
          {jugo > 0 ? <ellipse cx={0} cy={-10} rx={lerp(250, 340, jugo)} ry={lerp(110, 158, jugo)} fill="url(#pqJugo)" opacity={0.85 * jugo} /> : null}
          <Pechuga id="g" x={0} y={py} s={0.95 * (1 + imp * 0.03)} sy={0.68 * (1 - imp * 0.08)} r={lerp(-12, -3, caida)} cook={cook} encoge={jugo * 0.4} />
          <Chisporroteo t={t} rx={290} ry={128} cy={-22} k={t >= 0.3 ? 1 : 0} />
          {tau > 0 && tau < 0.7
            ? Array.from({length: 14}, (_, i) => {
                const a = Math.PI * (1.05 + rnd(i, 11) * 0.9), v = 280 + rnd(i, 12) * 320;
                const xx = Math.cos(a) * v * tau + (rnd(i, 13) - 0.5) * 420, yy = -40 + Math.sin(a) * v * 1.2 * tau + 900 * tau * tau;
                return <circle key={i} cx={xx} cy={yy} r={5 + rnd(i, 14) * 6} fill="#F7D58A" opacity={1 - tau / 0.7} />;
              })
            : null}
        </Sarten>
      </Cam>
    </>
  );
};

// e0 · hook: la pechuga cruda cae en la sartén, chisporrotea, se dora desde el borde y suelta su jugo
const EscGancho: React.FC<E> = ({t, c}) => (
  <>
    <QDefs />
    <PlanoGancho t={t} tSeca={c('seca')} />
  </>
);

// e1 · golpe: la pechuga sola, se abre en dos; el corte enseña las fibras llenas de agua y la cámara se hunde
const CELDAS = (() => {
  const out: {x: number; y: number; i: number}[] = [];
  let i = 0;
  for (let j = -6; j <= 6; j++) for (let k = -6; k <= 6; k++) {
    const x = k * 25 + (j % 2 ? 12.5 : 0), y = j * 22;
    if ((x / 118) ** 2 + (y / 132) ** 2 < 1) out.push({x, y, i: i++});
  }
  return out;
})();
const CaraCorte: React.FC<{t: number; x: number; y: number; k: number}> = ({t, x, y, k}) => {
  if (k <= 0) return null;
  return (
    <g transform={`translate(${x} ${y}) scale(${k} 1)`}>
      <ellipse rx={128} ry={142} fill="#FFDCD6" />
      {CELDAS.map((p) => (
        <g key={p.i}>
          <circle cx={p.x} cy={p.y} r={11} fill="#F29CA1" />
          <circle cx={p.x - 1} cy={p.y + 1} r={5.2 + Math.sin(t * 4 + p.i) * 0.8} fill="#7CC6EA" />
          <circle cx={p.x - 3} cy={p.y - 2} r={1.8} fill="#FFFFFF" />
        </g>
      ))}
      <ellipse cx={-40} cy={-60} rx={50} ry={22} fill="#FFFFFF" opacity={0.25} />
    </g>
  );
};
const EscCorte: React.FC<E> = ({t, d, c}) => {
  const tM = c('Mira'), tD = c('dentro');
  const kS = ease(prog(t, tM - 0.02, tM + 0.55));
  const kF = easeOut(prog(t, tM + 0.1, tM + 0.6));
  const zz = easeIn(prog(t, tD - 0.45, d + 0.05));
  const z = lerp(1.0, 3.6, zz);
  const faceX = 540 + 1.25 * (30 - 70 * kS), faceY = 980 + 1.06 * -15;
  return (
    <>
      <QDefs />
      <Fondo t={t + 3} />
      <FondoB t={t} o={prog(t, tD - 0.6, d)} />
      <Cam z={z} fx={lerp(540, faceX, ease(prog(t, tM, tD)))} fy={lerp(990, faceY, ease(prog(t, tM, tD)))}>
        <ellipse cx={540} cy={1170} rx={360} ry={50} fill="url(#pqSombra)" opacity={1 - zz} />
        <g transform={`translate(540 ${980 + Math.sin(t * 1.6) * 6}) scale(1.25 1.06)`}>
          <clipPath id="pqClDer"><rect x={30} y={-320} width={420} height={640} /></clipPath>
          <clipPath id="pqClIzq"><rect x={-420} y={-320} width={450} height={640} /></clipPath>
          <g transform={`translate(${520 * kS} ${-70 * kS}) rotate(${16 * kS})`} opacity={1 - kS}>
            <g clipPath="url(#pqClDer)"><Pechuga id="cd" cook={0.12} /></g>
          </g>
          <g transform={`translate(${-70 * kS} 0)`}>
            <g clipPath="url(#pqClIzq)"><Pechuga id="ci" cook={0.12} /></g>
          </g>
          <CaraCorte t={t} x={30 - 70 * kS} y={-15} k={kF} />
        </g>
      </Cam>
    </>
  );
};

// ── Fibras: tubos-esponja con poros llenos de agua ──────────────────────────────────────
const tuboPath = (L: number, H: number, arr: number, sem: number) => {
  const n = 24, top: string[] = [], bot: string[] = [];
  for (let j = 0; j <= n; j++) {
    const xx = -L / 2 + (L * j) / n;
    top.push(`${xx.toFixed(1)} ${(-H / 2 + arr * 10 * Math.sin(xx * 0.05 + sem)).toFixed(1)}`);
    bot.push(`${xx.toFixed(1)} ${(H / 2 + arr * 10 * Math.sin(xx * 0.062 + sem * 2)).toFixed(1)}`);
  }
  const r = H / 2 + 4;
  return `M${top[0]} L${top.join(' L')} A${r} ${r} 0 0 1 ${bot[n]} L${bot.slice().reverse().join(' L')} A${r} ${r} 0 0 1 ${top[0]} Z`;
};
const POROS = Array.from({length: 22}, (_, j) => ({u: (j + 0.5) / 22 + (rnd(j, 81) - 0.5) * 0.025, v: (j % 2 ? 0.2 : -0.2) + (rnd(j, 82) - 0.5) * 0.18, s: 1.05 + rnd(j, 83) * 0.55}));
const Tubo: React.FC<{t: number; i: number; x: number; y: number; L: number; H: number; arr?: number; coc?: number; agua?: number; resp?: number}> = ({t, i, x, y, L, H, arr = 0, coc = 0, agua = 0, resp = 0}) => {
  const d = tuboPath(L, H, arr, i * 1.7);
  const sy = 1 + resp * 0.08 * Math.sin(t * 3.4 + i * 0.9);
  return (
    <g transform={`translate(${x} ${y}) scale(1 ${sy})`}>
      <path d={d} transform="translate(0 16)" fill="#A84A63" opacity={0.16} />
      <path d={d} fill="url(#pqFibra)" />
      {coc > 0 ? <path d={d} fill="url(#pqFibraCoc)" opacity={clamp(coc)} /> : null}
      {POROS.map((p, j) => {
        const px = -L / 2 + 44 + p.u * (L - 88), py = p.v * H, a = clamp((agua - (j % 5) * 0.09) / 0.55);
        return (
          <g key={j} transform={`translate(${px} ${py}) scale(${p.s})`}>
            <ellipse rx={21} ry={14} fill={coc > 0.5 ? '#D6A56C' : '#DF7C89'} opacity={0.55} />
            {a > 0 ? (
              <g transform={`scale(${a})`}>
                <ellipse rx={17} ry={11.5 + Math.sin(t * 5 + j) * 1} fill="url(#pqAgua)" />
                <circle cx={-6} cy={-4} r={3.6} fill="#FFFFFF" opacity={0.9} />
              </g>
            ) : null}
          </g>
        );
      })}
      <path d={`M${-L / 2 + 56} ${-H * 0.3} L${L / 2 - 56} ${-H * 0.3}`} stroke="#FFFFFF" strokeWidth={9} strokeLinecap="round" opacity={0.35} />
    </g>
  );
};
const FIB = [{y: 630, dx: -30}, {y: 805, dx: 40}, {y: 980, dx: -10}, {y: 1155, dx: 30}, {y: 1330, dx: -40}];

// e2 · paso: las fibras a lo largo, se llenan de agua y respiran como esponjas
const EscFibras: React.FC<E> = ({t, d, c}) => {
  const tF = c('fibras'), tA = c('agua'), tE = c('esponjas');
  const agua = prog(t, tF - 0.1, tA + 0.45);
  const resp = ease(prog(t, tE - 0.3, tE + 0.2));
  const z = lerp(1.22, 1.02, easeOut(prog(t, 0, d)));
  const qg = prog(t, tE, tE + 0.55);
  return (
    <>
      <QDefs />
      <FondoB t={t + 2} />
      <Cam z={z} fx={540} fy={980} rot={lerp(-3, 0, easeOut(prog(t, 0, d)))}>
        {FIB.map((f, i) => <Tubo key={i} t={t} i={i} x={540 + f.dx} y={f.y} L={1000} H={152} agua={agua} resp={resp} />)}
        {qg > 0 && qg < 1 ? <Gota x={600} y={lerp(880, 950, easeIn(qg))} s={1.1} o={1 - prog(qg, 0.7, 1)} /> : null}
      </Cam>
    </>
  );
};

// e3 · paso: el calor sube (paprika), las fibras se encogen, se arrugan, se doran y escupen el agua
const EscCalor: React.FC<E> = ({t, c}) => {
  const tC = c('calor'), tEn = c('encoge'), tX = c('exprime');
  const calor = ease(prog(t, tC - 0.15, tC + 0.5));
  const k = ease(prog(t, tEn - 0.15, tEn + 0.6));
  const sale = prog(t, tX - 0.1, tX + 0.4);
  return (
    <>
      <QDefs />
      <FondoB t={t + 4} />
      <rect x={-100} y={lerp(1900, 700, calor)} width={1280} height={1400} fill="url(#pqCalor)" />
      <Cam z={1.02 + t * 0.02} fx={540} fy={980}>
        {FIB.map((f, i) => (
          <Tubo key={i} t={t} i={i} x={540 + f.dx} y={f.y + Math.sin(t * 8 + i) * 2 * k} L={lerp(1000, 760, k)} H={lerp(152, 124, k)} arr={k} coc={k * 0.9} agua={1 - sale * 0.8} />
        ))}
        {FIB.map((f, i) => {
          const tau = t - (tX - 0.05 + i * 0.05);
          if (tau <= 0) return null;
          const L = lerp(1000, 760, k);
          return [-1, 1].map((sd) => (
            <Gota key={`${i}${sd}`} x={540 + f.dx + sd * (L / 2 + 10 + 300 * tau)} y={f.y + 60 * tau + 1100 * tau * tau} r={sd * -30} s={1.2} o={1 - prog(tau, 0.45, 0.75)} />
          ));
        })}
        {FIB.slice(0, 4).map((f, i) => {
          const tau = t - (tX + 0.08 + i * 0.07);
          if (tau <= 0) return null;
          return <Gota key={`p${i}`} x={540 + f.dx + (i - 1.5) * 150} y={f.y + 50 + 1300 * tau * tau} s={1.05} o={1 - prog(tau, 0.4, 0.6)} />;
        })}
      </Cam>
    </>
  );
};

// e4 · paso: vuelta a la sartén; las gotas caen y el charco de jugo crece alrededor de la pechuga dorada
const EscJugo: React.FC<E> = ({t, d, c}) => {
  const tJ = c('jugo'), tA = c('agua');
  const charco = ease(prog(t, 0.1, tA));
  const brilla = campana(prog(t, tA - 0.1, tA + 0.5));
  const z = lerp(1.32, 1.06, easeOut(prog(t, 0, d)));
  const tb = t - (tA + 0.02);
  const bote = tb > 0 && tb < 0.6 ? -(380 * tb - 1300 * tb * tb) : 0;
  return (
    <>
      <QDefs />
      <Fondo t={t + 6} />
      <Cam z={z} fx={540} fy={1080}>
        <Mesa y={1250} />
        <Sarten x={540} y={1130}>
          <ellipse cx={0} cy={-6} rx={lerp(270, 372, charco)} ry={lerp(120, 196, charco)} fill="url(#pqJugo)" opacity={0.35 + 0.6 * charco} />
          {brilla > 0 ? <ellipse cx={0} cy={-6} rx={360} ry={186} fill="#BDE6F8" opacity={0.45 * brilla} /> : null}
          <Pechuga id="j" x={0} y={-28} s={0.95} sy={0.68} r={-3} cook={0.85} encoge={0.6} brillo={prog(t, tJ, tJ + 0.9)} />
          <Chisporroteo t={t} rx={290} ry={128} cy={-22} k={0.8} />
          {Array.from({length: 7}, (_, i) => {
            const q = prog(t, i * 0.13, i * 0.13 + 0.55);
            if (q <= 0 || q >= 1) return null;
            const xx = (i - 3) * 95 + (rnd(i, 21) - 0.5) * 40, yy = lerp(-470, -10 + (i % 2) * 60, easeIn(q));
            return <Gota key={i} x={xx} y={yy} s={1.25} o={prog(q, 0, 0.2)} />;
          })}
          {Array.from({length: 7}, (_, i) => {
            const q = prog(t, i * 0.13 + 0.55, i * 0.13 + 1.05);
            if (q <= 0 || q >= 1) return null;
            return <ellipse key={`o${i}`} cx={(i - 3) * 95} cy={-10 + (i % 2) * 60} rx={20 + q * 70} ry={8 + q * 26} fill="none" stroke="#FFFFFF" strokeWidth={4} opacity={0.7 * (1 - q)} />;
          })}
          {tb > 0 && tb < 0.6 ? <Gota x={-250} y={60 + bote} s={1.1} /> : null}
        </Sarten>
      </Cam>
    </>
  );
};

// e5 · dato: la báscula; 100 g de pechuga cruda se doran y encogen hasta 73 g
const EscBascula: React.FC<E> = ({t, c}) => {
  const tCi = c('Cien'), tAc = c('acaban'), tS = c('setenta');
  const k = ease(prog(t, tAc - 0.05, tS + 0.15));
  const n = Math.round(lerp(100, 73, k));
  const pop = 1 + 0.12 * golpe(t, tCi, 0.3) + 0.14 * golpe(t, tS + 0.15, 0.35);
  const kFu = easeOut(prog(t, tS, tS + 0.35));
  return (
    <>
      <QDefs />
      <Fondo t={t + 8} />
      <Cam z={1.0 + t * 0.02} fx={540} fy={1020}>
        <Mesa y={1300} />
        <ellipse cx={550} cy={1380} rx={420} ry={44} fill="url(#pqSombra)" />
        <rect x={170} y={1150} width={740} height={220} rx={64} fill="url(#pqBascula)" />
        <rect x={170} y={1330} width={740} height={40} rx={20} fill="#D6CEC3" opacity={0.6} />
        <rect x={220} y={1108} width={640} height={44} rx={20} fill="url(#pqAcero)" />
        <rect x={250} y={1100} width={580} height={10} rx={5} fill="#FFFFFF" opacity={0.6} />
        <rect x={320} y={1182} width={440} height={156} rx={34} fill="#E1EEE5" />
        {t >= tCi - 0.05 ? (
          <g transform={`translate(540 1300) scale(${pop})`}>
            <Txt x={0} y={0} s={124} c="#1E4A38">{`${n} g`}</Txt>
          </g>
        ) : null}
        <ellipse cx={540} cy={1104} rx={lerp(260, 230, k)} ry={22} fill="#6B3F22" opacity={0.2} />
        <Pechuga id="b" x={540} y={1040} s={0.86} sy={0.6} r={-4} cook={k * 0.9} encoge={k} />
        {Array.from({length: 6}, (_, i) => {
          const q = prog(t, tAc + i * 0.14, tAc + i * 0.14 + 0.45);
          if (q <= 0 || q >= 1) return null;
          const sd = i % 2 ? 1 : -1;
          return <Gota key={i} x={540 + sd * (190 + i * 12) + sd * q * 60} y={lerp(1060, 1100, easeIn(q))} s={0.9} o={1 - prog(q, 0.75, 1)} />;
        })}
      </Cam>
      {kFu > 0 ? (
        <g transform="translate(540 1490) scale(1.35)"><Fuente x={0} y={0} texto="USDA" k={kFu} /></g>
      ) : null}
    </>
  );
};

// e6 · giro: vista desde arriba; el aro-reloj rodea la sartén y, en «de más», cruza la marca: la pechuga se exprime y se seca
const EscReloj: React.FC<E> = ({t, d, c}) => {
  const tP = c('pechuga'), tDe = c('de');
  const p = lerp(0.5, 0.745, ease(prog(t, 0, tDe))) + 0.13 * ease(prog(t, tDe, d));
  const pasa = prog(t, tDe, tDe + 0.6);
  const seco = ease(pasa);
  const tau = t - tDe;
  return (
    <>
      <QDefs />
      <Fondo t={t + 10} />
      <Cam z={1.0 + t * 0.025} fx={540} fy={1000} rot={t * 1.2}>
        <g transform="translate(540 1000)">
          <SartenArriba x={0} y={0}>
            <circle r={250} fill="url(#pqJugo)" opacity={0.4 + 0.4 * seco} />
            <Pechuga id="r" x={0} y={0} s={0.82} r={-10} cook={0.9} seco={seco} encoge={0.6 + 0.5 * seco} brillo={prog(t, tP - 0.1, tP + 0.8)} />
            {tau > 0 && tau < 0.7
              ? Array.from({length: 8}, (_, i) => {
                  const a = (i / 8) * Math.PI * 2 + 0.3, rr = 150 + tau * 260;
                  return <Gota key={i} x={Math.cos(a) * rr} y={Math.sin(a) * rr * 0.8} r={(a * 180) / Math.PI + 90} s={1.1} o={1 - prog(tau, 0.45, 0.7)} />;
                })
              : null}
          </SartenArriba>
          <Aro r={405} p={p} />
        </g>
      </Cam>
    </>
  );
};

// e7 · envía: la pechuga pasada en el plato; sale volando la miniatura del reel y la pechuga se vuelve suela
const PlatoLado: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cy={30} rx={400} ry={70} fill="url(#pqSombra)" />
    <ellipse cy={12} rx={300} ry={58} fill="#D9D0C4" />
    <ellipse rx={370} ry={86} fill="url(#pqPlato)" />
    <ellipse cy={-8} rx={286} ry={58} fill="#F2EBE1" />
    <path d="M-340 -20 C-300 -70 -120 -88 20 -88" stroke="#FFFFFF" strokeWidth={10} fill="none" strokeLinecap="round" opacity={0.9} />
  </g>
);
const MiniReel: React.FC<{t: number}> = ({t}) => (
  <g>
    <rect x={-116} y={-196} width={240} height={400} rx={34} fill="#000000" opacity={0.1} transform="translate(8 12)" />
    <rect x={-120} y={-200} width={240} height={400} rx={34} fill="url(#pqFondo)" />
    <ellipse cx={0} cy={86} rx={100} ry={56} fill="#2D2C31" />
    <Pechuga id="mini" x={0} y={lerp(-10, 78, (t * 1.2) % 1)} s={0.27} sy={0.7} />
    <circle cx={0} cy={-90} r={40} fill="#FFFFFF" opacity={0.92} />
    <path d="M-12 -110 L22 -90 L-12 -70 Z" fill={PAPRIKA} />
  </g>
);
const EscSuela: React.FC<E> = ({t, c}) => {
  const tM = c('Mándaselo'), tS = c('suela');
  const q = ease(prog(t, tM, tM + 1.1));
  const bez = (a: number, b: number, cc: number, u: number) => (1 - u) * (1 - u) * a + 2 * (1 - u) * u * b + u * u * cc;
  const mx = bez(300, 620, 1240, q), my = bez(1300, 420, 620, q);
  const ms = q < 0.25 ? lerp(0.4, 1.1, easeOut(q / 0.25)) : lerp(1.1, 0.6, (q - 0.25) / 0.75);
  const su = ease(prog(t, tS - 0.1, tS + 0.35));
  const salto = golpe(t, tS + 0.25, 0.4);
  return (
    <>
      <QDefs />
      <Fondo t={t + 12} />
      <Cam z={1.38 + t * 0.03} fx={540} fy={1130}>
        <Mesa y={1230} />
        <PlatoLado x={540} y={1200} />
        <g transform={`translate(540 ${1150 - salto * 30}) scale(${1 + 0.05 * su} ${1 - 0.25 * su + salto * 0.08})`}>
          <Pechuga id="s" x={0} y={0} s={0.8} sy={0.6} r={-4} cook={1} seco={0.9} encoge={0.9} suela={su} />
        </g>
      </Cam>
      {q > 0 && q < 1 ? (
        <g>
          {Array.from({length: 6}, (_, j) => {
            const u = Math.max(0, q - (j + 1) * 0.05);
            return <circle key={j} cx={bez(300, 620, 1240, u)} cy={bez(1300, 420, 620, u)} r={12 - j * 1.5} fill={PAPRIKA} opacity={0.5 * (1 - j / 6)} />;
          })}
          <g transform={`translate(${mx} ${my}) rotate(${lerp(-6, 18, q)}) scale(${ms})`}><MiniReel t={t} /></g>
        </g>
      ) : null}
    </>
  );
};

// e8 · regla: de lado sobre la tabla; el rodillo pasa y la cuña queda pareja; luego se dora entera a la vez
const XA = 190, BASE = 1130, PAR = 98;
const cuna = (u: number) => 56 + 156 * Math.pow(1 - u, 1.25);
const env = (u: number) => Math.pow(Math.sin(Math.PI * clamp(u)), 0.3);
const perfil = (px: number, xb: number) => {
  const n = 44, pts: string[] = [];
  for (let j = 0; j <= n; j++) {
    const u = j / n, x = lerp(XA, xb, u), kk = ease(clamp((px - x) / 90 + 0.5));
    pts.push(`${x.toFixed(1)} ${(BASE - lerp(cuna(u), PAR, kk) * env(u)).toFixed(1)}`);
  }
  return `M${XA} ${BASE} L${pts.join(' L')} L${xb} ${BASE} Z`;
};
const EscRodillo: React.FC<E> = ({t, c}) => {
  const tA = c('Aplánala'), tPa = c('pareja'), tR = c('rápido');
  const px = lerp(110, 1300, ease(prog(t, tA - 0.12, tPa + 0.45)));
  const xb = lerp(880, 935, ease(prog(t, tA + 0.2, tPa + 0.2)));
  const forma = perfil(px, xb);
  const uPin = clamp((px - 20 - XA) / (xb - XA));
  const kPin = ease(clamp(20 / 90 + 0.5));
  const pinY = BASE - 72 - lerp(cuna(uPin), PAR, kPin) * env(uPin) * (px - 20 > XA && px - 20 < xb ? 1 : 0);
  const luz = prog(t, tPa - 0.1, tPa + 0.6);
  const cook = ease(prog(t, tR - 0.25, tR + 0.45));
  return (
    <>
      <QDefs />
      <Fondo t={t + 14} />
      <Cam z={1.2 + t * 0.025} fx={560} fy={1090}>
        <Mesa y={1200} />
        <ellipse cx={560} cy={1215} rx={500} ry={30} fill="url(#pqSombra)" />
        <rect x={100} y={BASE} width={900} height={74} rx={18} fill="url(#pqMadera)" />
        <rect x={100} y={BASE} width={900} height={10} rx={5} fill="#F6DCB4" />
        {cook > 0 ? <ellipse cx={560} cy={BASE + 20} rx={440} ry={40} fill={PAPRIKA} opacity={0.3 * cook} /> : null}
        <ellipse cx={560} cy={BASE + 2} rx={400} ry={10} fill="#6B3F22" opacity={0.18} />
        <path d={forma} fill="url(#pqCrudoLado)" />
        {cook > 0 ? <path d={forma} fill="url(#pqDoradoLado)" opacity={cook} /> : null}
        <path d={`M${XA + 40} ${BASE - 22} L${xb - 40} ${BASE - 22}`} stroke="#FFFFFF" strokeWidth={5} opacity={0.14} strokeLinecap="round" />
        {luz > 0 && luz < 1 ? (
          <path d={`M${XA + 20} ${BASE - PAR - 6} L${xb - 20} ${BASE - PAR - 6}`} stroke="#FFFFFF" strokeWidth={10} strokeLinecap="round" pathLength={1} strokeDasharray={`${ease(luz)} 1`} opacity={campana(luz)} />
        ) : null}
        {px < 1290 ? (
          <g transform={`translate(${px} ${pinY})`}>
            <ellipse cx={8} cy={70} rx={60} ry={10} fill="#6B3F22" opacity={0.22} />
            <circle r={72} fill="url(#pqRodillo)" />
            <g transform={`rotate(${px * 0.9})`}>
              <circle r={50} fill="none" stroke="#B37A44" strokeWidth={4} opacity={0.35} />
              <circle r={30} fill="none" stroke="#B37A44" strokeWidth={4} opacity={0.35} />
              <path d="M0 -66 L0 -54" stroke="#9C6634" strokeWidth={6} strokeLinecap="round" opacity={0.5} />
            </g>
            <circle r={18} fill="#A8743F" />
            <circle cx={-5} cy={-5} r={6} fill="#E7C08C" />
            <ellipse cx={-26} cy={-34} rx={22} ry={10} transform="rotate(-40 -26 -34)" fill="#FFFFFF" opacity={0.35} />
          </g>
        ) : null}
      </Cam>
    </>
  );
};

// e9 · problema: la sartén con su aro; la aguja se acelera y se emborrona, y a la vez hierve una olla al lado
const EscProblema: React.FC<E> = ({t, d, c}) => {
  const tCo = c('cocinas');
  const giro = 0.6 + 0.25 * t + 0.32 * t * t;
  const vel = clamp((0.25 + 0.64 * t) / 1.6);
  const ollaK = easeOut(prog(t, 0.2, 0.8));
  const tapa = Math.max(0, Math.sin(t * 13)) * 7 * ollaK;
  return (
    <>
      <QDefs />
      <Fondo t={t + 16} />
      <Cam z={1.0 + t * 0.02} fx={540} fy={1000}>
        <g transform={`translate(${lerp(-200, 150, ollaK)} 720)`}>
          <circle cx={12} cy={20} r={210} fill="url(#pqSombra)" />
          <rect x={-250} y={-26} width={500} height={52} rx={26} fill="#8B959B" />
          <circle r={196} fill="url(#pqOlla)" />
          <g transform={`translate(${tapa * 0.4} ${-tapa})`}>
            <circle r={168} fill="#DCE2E5" />
            <circle r={150} fill="none" stroke="#FFFFFF" strokeWidth={8} opacity={0.6} />
            <circle r={34} fill="#3A3A40" />
            <circle cx={-8} cy={-8} r={10} fill="#77777F" />
          </g>
          {Array.from({length: 4}, (_, i) => {
            const q = (t * 0.9 + i / 4) % 1;
            return <circle key={i} cx={150 + Math.sin(t * 2 + i) * 20 + q * 80} cy={-40 - q * 70} r={30 + q * 40} fill="#FFFFFF" opacity={0.55 * Math.sin(q * Math.PI) * ollaK} />;
          })}
        </g>
        <g transform="translate(600 1080)">
          <SartenArriba x={0} y={0} s={0.9}>
            <circle r={250} fill="url(#pqJugo)" opacity={0.5} />
            <Pechuga id="p" x={0} y={0} s={0.82} r={-10} cook={0.9} seco={0.25 + 0.4 * prog(t, tCo - 0.4, d)} encoge={0.7} />
          </SartenArriba>
          <Aro r={372} p={giro} estela={vel} />
        </g>
      </Cam>
    </>
  );
};

// e10 · Caluru: el móvil con el modo cocina; el mismo aro-reloj, ahora ordenado, se llena y da el ✓
const EscCaluru: React.FC<E> = ({t, c}) => {
  const tRe = c('reloj'), tTe = c('temporizador');
  const k = ease(prog(t, tRe - 0.05, tTe + 0.45));
  const seg = Math.round(lerp(240, 0, k));
  const reloj = `${Math.floor(seg / 60)}:${String(seg % 60).padStart(2, '0')}`;
  const ok = easeOut(prog(t, tTe + 0.4, tTe + 0.75));
  const marca = easeOut(prog(t, c('modo') - 0.1, c('modo') + 0.3));
  return (
    <>
      <QDefs />
      <Fondo t={t + 18} />
      <Movil id="pqMv" x={540} y={1000 + Math.sin(t * 1.2) * 6} s={0.97} r={Math.sin(t * 0.8) * 0.8} color="#2F9468" fondo="#FFF6EC" sub="Modo cocina">
        <g transform={`translate(-310 -330) scale(${1 + 0.08 * campana(marca)})`}>
          <rect width={260} height={60} rx={30} fill="url(#pqVerde)" />
          <Txt x={130} y={42} s={34} c="#FFFFFF">Paso 2 de 4</Txt>
        </g>
        <Txt x={-310} y={-190} s={56} c={TINTA} a="start">Pechuga aplanada</Txt>
        <Txt x={-310} y={-128} s={42} c="#8A6A55" a="start" w={600}>Dórala por cada lado</Txt>
        <g transform="translate(0 130)">
          <circle r={176} fill="#2D2C31" />
          <circle r={160} fill="url(#pqSarten)" />
          <Pechuga id="mv" x={0} y={0} s={0.42} r={-8} cook={0.35 + 0.6 * k} encoge={0.3} />
          <circle r={220} fill="none" stroke="#EFE6DA" strokeWidth={26} />
          <circle r={220} fill="none" stroke="#3AA877" strokeWidth={26} strokeLinecap="round" pathLength={1} strokeDasharray={`${k} 1`} transform="rotate(-90)" />
        </g>
        <Txt x={ok > 0 ? -50 : 0} y={470} s={80} c={TINTA}>{reloj}</Txt>
        {ok > 0 ? (
          <g transform={`translate(130 444) scale(${ok})`}>
            <circle r={44} fill="url(#pqVerde)" />
            <path d="M-18 0 L-5 14 L20 -13" stroke="#FFFFFF" strokeWidth={10} fill="none" strokeLinecap="round" strokeLinejoin="round" />
          </g>
        ) : null}
      </Movil>
    </>
  );
};

// e11 · CTA: comentario con «APP» grande desde el primer cuadro; en «envío» sube Caluru; el final vuelve a la sartén
const EscCTA: React.FC<E> = ({t, d, c}) => {
  const tE = c('envío');
  const kT = easeOut(prog(t, tE - 0.15, tE + 0.35));
  const bucle = ease(prog(t, d - 0.36, d - 0.1));
  const late = 1 + Math.sin(t * 2.2) * 0.012;
  return (
    <>
      <QDefs />
      <Fondo t={t + 20} />
      <g transform={`translate(540 ${lerp(900, 850, kT)}) scale(${late})`}>
        <rect x={-430} y={-150} width={860} height={300} rx={60} fill="#000000" opacity={0.07} transform="translate(0 12)" />
        <path d="M-330 140 L-340 230 L-250 140 Z" fill="#FFFFFF" />
        <rect x={-430} y={-150} width={860} height={300} rx={60} fill="#FFFFFF" />
        <circle cx={-320} cy={0} r={86} fill="#FBE0CC" />
        <Pechuga id="av" x={-320} y={4} s={0.26} r={-10} cook={1} />
        <Txt x={-200} y={70} s={190} c="#1E6A4A" a="start" ls={6}>APP</Txt>
        <circle cx={330} cy={0} r={58} fill={PAPRIKA} />
        <path d="M312 -24 L358 0 L312 24 L320 0 Z" fill="#FFFFFF" />
      </g>
      {kT > 0 ? (
        <g transform={`translate(540 ${lerp(1900, 1250, kT)})`}>
          <rect x={-300} y={-88} width={600} height={190} rx={50} fill="#000000" opacity={0.08} />
          <rect x={-300} y={-100} width={600} height={190} rx={50} fill="url(#pqVerde)" />
          <rect x={-266} y={-68} width={126} height={126} rx={32} fill="#F4EEDD" />
          <Brote x={-203} y={0} s={1.15} c="#1E6A4A" />
          <Txt x={-110} y={22} s={78} c="#FFFFFF" a="start">Caluru</Txt>
        </g>
      ) : null}
      {bucle > 0 ? <g opacity={bucle}><PlanoGancho t={lerp(-0.3, -0.02, prog(t, d - 0.36, d))} /></g> : null}
    </>
  );
};

export const tramos: Tramo[] = [
  {de: 0, a: 0, C: EscGancho},
  {de: 1, a: 1, C: EscCorte},
  {de: 2, a: 2, C: EscFibras},
  {de: 3, a: 3, C: EscCalor},
  {de: 4, a: 4, C: EscJugo},
  {de: 5, a: 5, C: EscBascula},
  {de: 6, a: 6, C: EscReloj},
  {de: 7, a: 7, C: EscSuela},
  {de: 8, a: 8, C: EscRodillo},
  {de: 9, a: 9, C: EscProblema},
  {de: 10, a: 10, C: EscCaluru},
  {de: 11, a: 11, C: EscCTA},
];
