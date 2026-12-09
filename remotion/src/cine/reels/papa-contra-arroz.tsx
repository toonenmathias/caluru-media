// «Papa contra arroz, a cuatro asaltos» — estilo limpio (09-dic): un protagonista por plano, fondo de degradado suave,
// dibujo sin contorno negro, sin caras, casi sin texto y movimiento lento. Dos protagonistas que vuelven todo el vídeo:
// una papa hervida con piel y un cuenco de arroz blanco sobre una mesa clara. Dentro del cuerpo: estómago en corte simple.
import React from 'react';
import {Cam, Fuente, Txt, clamp, ease, easeIn, easeOut, lerp, prog, rnd} from '../base';
import type {E, Tramo} from '../base';
import {Brote, Movil} from '../kit';

// ── Utilidades ──────────────────────────────────────────────────────────────────────────
const campana = (x: number) => Math.sin(Math.PI * clamp(x));
const TINTA = '#4A3222';

// ── Degradados propios (prefijo pp) ─────────────────────────────────────────────────────
const PDefs: React.FC = () => (
  <defs>
    <linearGradient id="ppFondo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#F8C9A2" /><stop offset="0.42" stopColor="#FCE0C6" /><stop offset="1" stopColor="#FFF1E2" /></linearGradient>
    <linearGradient id="ppFrio" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#B7D4EC" /><stop offset="0.45" stopColor="#D8E9F6" /><stop offset="1" stopColor="#EEF6FB" /></linearGradient>
    <linearGradient id="ppMesa" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFF5EA" /><stop offset="0.25" stopColor="#F6E2CE" /><stop offset="1" stopColor="#EDD3BA" /></linearGradient>
    <linearGradient id="ppMesaFria" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#F3F9FD" /><stop offset="0.25" stopColor="#DCEBF5" /><stop offset="1" stopColor="#C9DDEC" /></linearGradient>
    <radialGradient id="ppLuz" cx="50%" cy="50%" r="50%"><stop offset="0" stopColor="#FFFFFF" stopOpacity="0.75" /><stop offset="1" stopColor="#FFFFFF" stopOpacity="0" /></radialGradient>
    <radialGradient id="ppPiel" cx="38%" cy="28%" r="78%"><stop offset="0" stopColor="#F0C690" /><stop offset="0.5" stopColor="#CD9056" /><stop offset="1" stopColor="#8F5628" /></radialGradient>
    <radialGradient id="ppPielFria" cx="38%" cy="28%" r="78%"><stop offset="0" stopColor="#E3DDD2" /><stop offset="0.5" stopColor="#B3A794" /><stop offset="1" stopColor="#77705F" /></radialGradient>
    <radialGradient id="ppPulpa" cx="45%" cy="35%" r="70%"><stop offset="0" stopColor="#FFF7D2" /><stop offset="1" stopColor="#F3CE6E" /></radialGradient>
    <radialGradient id="ppSombra" cx="50%" cy="50%" r="50%"><stop offset="0" stopColor="#6B3F22" stopOpacity="0.38" /><stop offset="1" stopColor="#6B3F22" stopOpacity="0" /></radialGradient>
    <linearGradient id="ppCuenco" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#E4DDD1" /><stop offset="0.35" stopColor="#FFFFFF" /><stop offset="1" stopColor="#D3CABC" /></linearGradient>
    <radialGradient id="ppArroz" cx="42%" cy="25%" r="80%"><stop offset="0" stopColor="#FFFFFF" /><stop offset="1" stopColor="#E6DED0" /></radialGradient>
    <radialGradient id="ppCuerpo" cx="50%" cy="48%" r="75%"><stop offset="0" stopColor="#B4385F" /><stop offset="0.55" stopColor="#7A1A3C" /><stop offset="1" stopColor="#3C0A1E" /></radialGradient>
    <radialGradient id="ppHalo" cx="50%" cy="50%" r="50%"><stop offset="0" stopColor="#FF9EBB" stopOpacity="0.55" /><stop offset="1" stopColor="#FF9EBB" stopOpacity="0" /></radialGradient>
    <radialGradient id="ppEst" cx="40%" cy="32%" r="80%"><stop offset="0" stopColor="#FFC3D2" /><stop offset="1" stopColor="#E1688C" /></radialGradient>
    <radialGradient id="ppEstIn" cx="45%" cy="40%" r="75%"><stop offset="0" stopColor="#FFE6EC" /><stop offset="1" stopColor="#F6AEC1" /></radialGradient>
    <linearGradient id="ppPlat" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFE78A" /><stop offset="1" stopColor="#E4B22A" /></linearGradient>
    <radialGradient id="ppK" cx="50%" cy="50%" r="50%"><stop offset="0" stopColor="#FFF6C8" stopOpacity="1" /><stop offset="0.45" stopColor="#FFD45E" stopOpacity="0.8" /><stop offset="1" stopColor="#FFC23A" stopOpacity="0" /></radialGradient>
    <radialGradient id="ppC" cx="50%" cy="50%" r="50%"><stop offset="0" stopColor="#FFF0D8" stopOpacity="1" /><stop offset="0.45" stopColor="#FF9A4A" stopOpacity="0.8" /><stop offset="1" stopColor="#FF7A2A" stopOpacity="0" /></radialGradient>
    <radialGradient id="ppCarne" cx="50%" cy="45%" r="75%"><stop offset="0" stopColor="#FFF6D4" /><stop offset="0.6" stopColor="#F8E3A0" /><stop offset="1" stopColor="#E9C66C" /></radialGradient>
    <radialGradient id="ppGran" cx="42%" cy="36%" r="70%"><stop offset="0" stopColor="#FFFEF6" /><stop offset="1" stopColor="#F6E3B0" /></radialGradient>
    <radialGradient id="ppGranLuz" cx="50%" cy="50%" r="50%"><stop offset="0" stopColor="#FFF3C9" stopOpacity="0.85" /><stop offset="1" stopColor="#FFF3C9" stopOpacity="0" /></radialGradient>
    <radialGradient id="ppBact" cx="38%" cy="30%" r="80%"><stop offset="0" stopColor="#C4F2D9" /><stop offset="1" stopColor="#3FA878" /></radialGradient>
    <linearGradient id="ppMetal" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#8E989E" /><stop offset="0.38" stopColor="#EEF2F4" /><stop offset="1" stopColor="#737D83" /></linearGradient>
    <linearGradient id="ppPlato" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFFFFF" /><stop offset="1" stopColor="#E9E1D6" /></linearGradient>
    <linearGradient id="ppAgua" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#D9ECF4" /><stop offset="1" stopColor="#9FC4D6" /></linearGradient>
    <linearGradient id="ppVerde" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3AA877" /><stop offset="1" stopColor="#24835A" /></linearGradient>
  </defs>
);

// ── Fondos ──────────────────────────────────────────────────────────────────────────────
// Degradado crema/melocotón con tres luces desenfocadas que flotan despacio (frio: vira a azul de nevera)
const Fondo: React.FC<{t: number; frio?: number}> = ({t, frio = 0}) => (
  <g>
    <rect x={-100} y={-100} width={1280} height={2120} fill="url(#ppFondo)" />
    {frio > 0 ? <rect x={-100} y={-100} width={1280} height={2120} fill="url(#ppFrio)" opacity={frio} /> : null}
    {[0, 1, 2].map((i) => (
      <circle key={i} cx={180 + i * 360 + Math.sin(t * 0.3 + i * 2) * 50} cy={640 + (i % 2) * 260 + Math.cos(t * 0.25 + i) * 40} r={300} fill="url(#ppLuz)" opacity={0.55} />
    ))}
  </g>
);

// Mesa lisa (en coordenadas de mundo, dentro de la cámara). Borde superior en y = 1100.
const Mesa: React.FC<{frio?: number}> = ({frio = 0}) => (
  <g>
    <rect x={-2400} y={1100} width={6000} height={2600} fill="url(#ppMesa)" />
    {frio > 0 ? <rect x={-2400} y={1100} width={6000} height={2600} fill="url(#ppMesaFria)" opacity={frio} /> : null}
    <rect x={-2400} y={1100} width={6000} height={5} fill="#FFFFFF" opacity={0.75} />
  </g>
);

// Interior del cuerpo: granate profundo con un resplandor rosa que respira
const FondoCuerpo: React.FC<{t: number}> = ({t}) => (
  <g>
    <rect x={-100} y={-100} width={1280} height={2120} fill="url(#ppCuerpo)" />
    {[0, 1, 2, 3].map((i) => (
      <circle key={i} cx={150 + i * 260 + Math.sin(t * 0.35 + i) * 40} cy={560 + rnd(i, 4) * 900 + Math.cos(t * 0.3 + i * 2) * 40} r={180 + rnd(i, 7) * 80} fill="url(#ppHalo)" opacity={0.35} />
    ))}
  </g>
);

// Vapor suave y corto (no sube hasta los subtítulos)
const Humo: React.FC<{t: number; x: number; y: number; ancho: number; n?: number; alto?: number; o?: number; c?: string}> = ({t, x, y, ancho, n = 4, alto = 120, o = 0.6, c = '#FFFFFF'}) => (
  <g>
    {Array.from({length: n}, (_, i) => {
      const q = (t * 0.32 + i / n) % 1;
      const xx = x - ancho / 2 + ((i + 0.5) * ancho) / n + Math.sin(t * 1.3 + i * 2) * 12, yy = y - q * alto;
      return <path key={i} d={`M${xx} ${yy} q-20 -22 0 -45 q20 -22 0 -45`} stroke={c} strokeWidth={15} fill="none" strokeLinecap="round" opacity={o * Math.sin(q * Math.PI)} />;
    })}
  </g>
);

// Fuente grande (la del motor, escalada)
const FuenteG: React.FC<{x: number; y: number; texto: string; k: number; s?: number}> = ({x, y, texto, k, s = 1.3}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}><Fuente x={0} y={0} texto={texto} k={k} /></g>
);

// Marcador: dos cifras pequeñas justo debajo de la franja de subtítulos. La que cambia late despacio.
const Marcador: React.FC<{t: number; a: number; b: number; tCambio?: number; o?: number; oscuro?: boolean}> = ({t, a, b, tCambio = -9, o = 1, oscuro = false}) => {
  if (o <= 0) return null;
  const p = campana(prog(t, tCambio, tCambio + 0.8));
  return (
    <g opacity={o}>
      <g transform={`translate(505 474) scale(${1 + p * 0.22})`}><Txt x={0} y={0} s={68} c={oscuro ? '#FFD48E' : '#B5641E'} a="end">{a}</Txt></g>
      <circle cx={540} cy={450} r={7} fill={oscuro ? '#FFFFFF' : '#8A6A55'} opacity={0.55} />
      <g transform="translate(575 474)"><Txt x={0} y={0} s={68} c={oscuro ? '#EEF3F6' : '#7E97A5'} a="start">{b}</Txt></g>
    </g>
  );
};

// ── Protagonista 1: la papa hervida con piel ────────────────────────────────────────────
const PAPA = 'M-200 10 C-205 -80 -130 -150 -20 -148 C90 -150 200 -110 210 -10 C218 80 150 140 30 146 C-90 152 -196 100 -200 10 Z';
const MANCHAS = Array.from({length: 16}, (_, i) => ({x: (rnd(i, 3) - 0.5) * 340, y: (rnd(i, 4) - 0.3) * 190, r: 4 + rnd(i, 5) * 6})).filter((m) => !(m.y < -70 && Math.abs(m.x) < 110));
const CRISTAL = 'M0 -9 L2 -2 L9 0 L2 2 L0 9 L-2 2 L-9 0 L-2 -2 Z';
const Papa: React.FC<{x: number; y: number; s?: number; r?: number; t?: number; frio?: number; abierta?: boolean; brillo?: number; sombra?: boolean; id?: string}> = ({x, y, s = 1, r = 0, t = 0, frio = 0, abierta = true, brillo = -1, sombra = true, id = 'a'}) => {
  const resp = 1 + Math.sin(t * 1.6) * 0.006;
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s} ${s * resp})`}>
      {sombra ? <ellipse cx={14} cy={140} rx={232} ry={38} fill="url(#ppSombra)" /> : null}
      <path d={PAPA} fill="url(#ppPiel)" />
      {frio > 0 ? <path d={PAPA} fill="url(#ppPielFria)" opacity={frio * 0.75} /> : null}
      {MANCHAS.map((m, i) => <ellipse key={i} cx={m.x} cy={m.y} rx={m.r} ry={m.r * 0.65} fill="#6E3E1A" opacity={0.28} />)}
      {MANCHAS.slice(0, 6).map((m, i) => <path key={i} d={`M${m.x - 9} ${m.y - 6} q9 -6 18 0`} stroke="#F6D2A2" strokeWidth={3} fill="none" opacity={0.45} />)}
      {abierta ? (
        <g>
          <path d="M-96 -110 C-52 -152 54 -154 108 -112 C72 -80 -40 -76 -96 -110 Z" fill="#A9692F" opacity={0.75} />
          <path d="M-82 -113 C-42 -144 46 -146 94 -114 C62 -90 -34 -88 -82 -113 Z" fill="url(#ppPulpa)" />
          {frio > 0 ? <path d="M-82 -113 C-42 -144 46 -146 94 -114 C62 -90 -34 -88 -82 -113 Z" fill="#E2EEF6" opacity={frio * 0.55} /> : null}
          <circle cx={-20} cy={-118} r={6} fill="#FFFBEA" opacity={0.9} /><circle cx={24} cy={-124} r={4} fill="#FFFBEA" opacity={0.8} /><circle cx={52} cy={-112} r={5} fill="#FFFBEA" opacity={0.7} />
        </g>
      ) : null}
      <ellipse cx={-96} cy={-62} rx={72} ry={30} transform="rotate(-22 -96 -62)" fill="#FFFFFF" opacity={0.3} />
      <ellipse cx={-120} cy={-74} rx={20} ry={9} transform="rotate(-22 -120 -74)" fill="#FFFFFF" opacity={0.55} />
      <path d="M-170 70 C-120 128 40 140 150 96" stroke="#5E3416" strokeWidth={16} fill="none" strokeLinecap="round" opacity={0.18} />
      {brillo >= 0 ? (
        <g>
          <clipPath id={`ppClP${id}`}><path d={PAPA} /></clipPath>
          <g clipPath={`url(#ppClP${id})`}><rect x={lerp(-420, 300, brillo)} y={-200} width={90} height={400} transform={`rotate(18 ${lerp(-420, 300, brillo)} 0)`} fill="#FFF3DA" opacity={0.45 * campana(brillo)} /></g>
        </g>
      ) : null}
      {frio > 0 ? (
        <g opacity={frio}>
          {Array.from({length: 18}, (_, i) => {
            const a = Math.PI * (1.05 + rnd(i, 21) * 0.9), rr = 0.9 + rnd(i, 22) * 0.08;
            return <path key={i} d={CRISTAL} transform={`translate(${Math.cos(a) * 200 * rr} ${Math.sin(a) * 140 * rr}) scale(${0.7 + rnd(i, 23) * 0.9}) rotate(${rnd(i, 24) * 45})`} fill="#FFFFFF" opacity={0.85} />;
          })}
          <path d={PAPA} fill="#FFFFFF" opacity={0.12} />
        </g>
      ) : null}
    </g>
  );
};

// ── Protagonista 2: el cuenco de arroz blanco ───────────────────────────────────────────
const BOL = 'M-230 0 C-225 122 -130 196 0 198 C130 196 225 122 230 0 Z';
const MONTON = 'M-226 2 C-205 -108 -92 -166 0 -170 C92 -166 205 -108 226 2 Z';
const GRANOS = Array.from({length: 74}, (_, i) => {
  const u = rnd(i, 11) * 1.8 - 0.9, h = 160 * Math.sqrt(Math.max(0, 1 - u * u));
  return {x: u * 222, y: -10 - rnd(i, 12) * h * 0.92, r: rnd(i, 13) * 180};
});
const Cuenco: React.FC<{x: number; y: number; s?: number; frio?: number}> = ({x, y, s = 1, frio = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={10} cy={204} rx={240} ry={32} fill="url(#ppSombra)" />
    <ellipse cy={190} rx={94} ry={16} fill="#D3C9BA" />
    <path d={BOL} fill="url(#ppCuenco)" />
    <path d="M-214 62 C-140 114 140 114 214 62" stroke="#8DB6CB" strokeWidth={16} fill="none" opacity={0.85} />
    <path d="M-204 90 C-140 134 140 134 204 90" stroke="#8DB6CB" strokeWidth={5} fill="none" opacity={0.6} />
    <path d="M-192 40 C-180 100 -134 140 -80 160" stroke="#FFFFFF" strokeWidth={12} fill="none" strokeLinecap="round" opacity={0.85} />
    <ellipse rx={230} ry={30} fill="#EAE3D7" />
    <path d={MONTON} fill="url(#ppArroz)" />
    {GRANOS.map((g, i) => (
      <g key={i} transform={`translate(${g.x} ${g.y}) rotate(${g.r})`}>
        <ellipse cy={2.5} rx={12} ry={5.5} fill="#DDD3C3" />
        <ellipse rx={11} ry={4.8} fill="#FFFFFF" />
      </g>
    ))}
    <path d="M-230 0 C-200 36 200 36 230 0" stroke="#FFFFFF" strokeWidth={12} fill="none" strokeLinecap="round" />
    {frio > 0 ? (
      <g opacity={frio}>
        <path d={BOL} fill="#BBDAF0" opacity={0.4} />
        <path d={MONTON} fill="#D4E8F7" opacity={0.45} />
        {Array.from({length: 14}, (_, i) => <path key={i} d={CRISTAL} transform={`translate(${(rnd(i, 31) - 0.5) * 400} ${-20 - rnd(i, 32) * 120}) scale(${0.7 + rnd(i, 33)})`} fill="#FFFFFF" opacity={0.9} />)}
      </g>
    ) : null}
  </g>
);

// ── Estómago en corte simple (se llena de papa o de arroz) ──────────────────────────────
const EST = 'M-40 -330 C-40 -280 -50 -250 -90 -220 C-200 -140 -250 20 -190 150 C-130 270 60 300 180 220 C240 180 270 120 300 90 C330 60 360 55 390 60 L390 -10 C350 -15 310 -5 280 25 C250 55 220 80 180 70 C120 55 90 0 70 -80 C55 -150 50 -220 40 -330 Z';
const DENTRO = 'translate(10 40) scale(0.8) translate(-10 -40)';
const TROZOS = Array.from({length: 56}, (_, i) => {
  const col = i % 8, fila = Math.floor(i / 8);
  return {x: -250 + col * 74 + (fila % 2) * 36 + (rnd(i, 41) - 0.5) * 16, y: 236 - fila * 56 - rnd(i, 42) * 10, r: rnd(i, 43) * 50 - 25};
});
const GRANOS_EST = Array.from({length: 150}, (_, i) => ({x: -260 + rnd(i, 51) * 640, y: 244 - rnd(i, 52) * 420, r: rnd(i, 53) * 180}));
const Trozo: React.FC<{x: number; y: number; r?: number; s?: number}> = ({x, y, r = 0, s = 1}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <rect x={-27} y={-23} width={54} height={46} rx={15} fill="url(#ppPulpa)" />
    <path d="M-27 -6 Q-27 -23 -10 -23" stroke="#B9783E" strokeWidth={7} fill="none" strokeLinecap="round" />
  </g>
);
const Grano: React.FC<{x: number; y: number; r?: number; s?: number}> = ({x, y, r = 0, s = 1}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}><ellipse cy={2} rx={13} ry={5.6} fill="#D9CFBF" /><ellipse rx={12} ry={5} fill="#FFFFFF" /></g>
);
const Estomago: React.FC<{t: number; x: number; y: number; s?: number; llena: number; tipo: 'papa' | 'arroz'; cae?: boolean; id: string}> = ({t, x, y, s = 1, llena, tipo, cae = false, id}) => {
  const top = lerp(236, -150, llena);
  let ola = `M-330 ${top}`;
  for (let xx = -330; xx < 430; xx += 60) ola += ` Q${xx + 30} ${top + Math.sin(t * 2.2 + xx * 0.03) * 9} ${xx + 60} ${top}`;
  ola += ' L430 420 L-330 420 Z';
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <circle cx={60} cy={0} r={480} fill="url(#ppHalo)" opacity={0.9 + Math.sin(t * 1.5) * 0.1} />
      <path d={EST} fill="url(#ppEst)" />
      <clipPath id={`ppClE${id}`}><path d={EST} transform={DENTRO} /></clipPath>
      <path d={EST} transform={DENTRO} fill="url(#ppEstIn)" />
      <g clipPath={`url(#ppClE${id})`}>
        {llena > 0.01 ? (
          <g>
            <path d={ola} fill={tipo === 'papa' ? '#F0C766' : '#F3ECDF'} />
            {tipo === 'papa'
              ? TROZOS.filter((p) => p.y - 18 > top).map((p, i) => <Trozo key={i} x={p.x + Math.sin(t + i) * 2} y={p.y} r={p.r} />)
              : GRANOS_EST.filter((g) => g.y - 4 > top).map((g, i) => <Grano key={i} x={g.x} y={g.y} r={g.r} />)}
          </g>
        ) : null}
      </g>
      {cae && llena < 0.97
        ? Array.from({length: 5}, (_, j) => {
            const q = (t * 1.25 + j / 5) % 1, yy = lerp(-340, top, easeIn(q)), xx = lerp(0, -70, q) + Math.sin(j * 3) * 14;
            return tipo === 'papa' ? <Trozo key={j} x={xx} y={yy} r={q * 160 + j * 40} s={0.9} /> : <g key={j}><Grano x={xx} y={yy} r={q * 200} /><Grano x={xx + 22} y={yy - 18} r={q * 140 + 60} /></g>;
          })
        : null}
      <path d="M-150 -120 C-214 -20 -210 110 -150 190" stroke="#FFFFFF" strokeWidth={14} fill="none" strokeLinecap="round" opacity={0.35} />
    </g>
  );
};

// ── Grano de almidón: hebras sueltas que se compactan en anillos ────────────────────────
const Granulo: React.FC<{t: number; k: number; x: number; y: number; s?: number; o?: number}> = ({t, k, x, y, s = 1, o = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <circle r={lerp(150, 200, k)} fill="url(#ppGranLuz)" opacity={0.35 + k * 0.6} />
    {k > 0 ? <ellipse rx={lerp(80, 132, k)} ry={lerp(70, 114, k)} fill="url(#ppGran)" opacity={k} /> : null}
    {Array.from({length: 7}, (_, i) => {
      const r0 = lerp(78 + i * 24, 18 + i * 16, k), w = lerp(0.3, 0.035, k), arco = lerp(0.58, 1, k), n = 30;
      const giro = i * 0.9 + t * lerp(0.35, 0.06, k) * (i % 2 ? 1 : -1);
      const pts: string[] = [];
      for (let j = 0; j <= n; j++) {
        const a = (j / n) * arco * Math.PI * 2 + giro, rr = r0 * (1 + w * Math.sin(3 * a + i * 1.7 + t * 1.1));
        pts.push(`${(Math.cos(a) * rr).toFixed(1)} ${(Math.sin(a) * rr * 0.86).toFixed(1)}`);
      }
      const d = 'M' + pts.join(' L');
      return (
        <g key={i}>
          <path d={d} fill="none" stroke="#C99A3E" strokeWidth={lerp(11, 6, k)} strokeLinecap="round" opacity={lerp(0.25, 0.75, k)} transform="translate(2 3)" />
          <path d={d} fill="none" stroke={k > 0.5 ? '#E0B65C' : '#FFFDF4'} strokeWidth={lerp(9, 5, k)} strokeLinecap="round" opacity={0.95} />
        </g>
      );
    })}
  </g>
);

// Bacteria: cápsula verde suave, sin cara
const Bacteria: React.FC<{x: number; y: number; r: number; s?: number; t: number; i: number}> = ({x, y, r, s = 1, t, i}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s * (1 + Math.sin(t * 5 + i) * 0.04)} ${s})`}>
    <rect x={-46} y={-22} width={92} height={44} rx={22} fill="url(#ppBact)" />
    <rect x={-32} y={-15} width={40} height={9} rx={4.5} fill="#FFFFFF" opacity={0.5} />
  </g>
);

// Plátano (solo en el asalto 3, pequeño)
const Platano: React.FC<{x: number; y: number; s?: number; r?: number; o?: number}> = ({x, y, s = 1, r = 0, o = 1}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} opacity={o}>
    <ellipse cx={0} cy={58} rx={170} ry={22} fill="url(#ppSombra)" />
    <path d="M-160 -30 C-110 62 90 72 170 -36 C178 -50 160 -60 150 -50 C80 18 -84 14 -136 -48 C-146 -60 -168 -46 -160 -30 Z" fill="url(#ppPlat)" />
    <path d="M-130 -18 C-70 34 70 38 140 -22" stroke="#FFF6C2" strokeWidth={9} fill="none" strokeLinecap="round" opacity={0.7} />
    <ellipse cx={-156} cy={-40} rx={9} ry={12} fill="#6A4B22" />
    <rect x={150} y={-66} width={16} height={26} rx={5} transform="rotate(30 158 -53)" fill="#8A6A2E" />
  </g>
);

// Partículas que orbitan y suben despacio (potasio: ámbar · vitamina C: naranja)
const Particulas: React.FC<{t: number; x: number; y: number; rx: number; ry: number; n: number; k: number; tipo?: 'k' | 'c'; semilla?: number}> = ({t, x, y, rx, ry, n, k, tipo = 'k', semilla = 1}) => (
  <g opacity={k}>
    {Array.from({length: n}, (_, i) => {
      const a = (i / n) * Math.PI * 2 + t * (0.35 + rnd(i, semilla) * 0.2), sube = ((t * 0.12 + rnd(i, semilla + 1)) % 1) * 60;
      const px = x + Math.cos(a) * rx * (0.8 + rnd(i, semilla + 2) * 0.3), py = y + Math.sin(a) * ry * (0.8 + rnd(i, semilla + 3) * 0.3) - sube;
      return <circle key={i} cx={px} cy={py} r={(24 + rnd(i, semilla + 4) * 20) * (0.85 + Math.sin(t * 2 + i) * 0.15)} fill={tipo === 'k' ? 'url(#ppK)' : 'url(#ppC)'} />;
    })}
  </g>
);

// Plato de perfil
const PlatoLado: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={10} cy={58} rx={300} ry={40} fill="url(#ppSombra)" />
    <path d="M-300 0 C-290 40 -200 62 0 62 C200 62 290 40 300 0 Z" fill="#E3DACD" />
    <ellipse rx={300} ry={70} fill="url(#ppPlato)" />
    <ellipse cy={4} rx={268} ry={58} fill="#F1CDAE" />
    <ellipse cy={4} rx={252} ry={52} fill="#FFFFFF" />
    <ellipse cy={8} rx={210} ry={42} fill="#F4EDE4" />
    <path d="M-250 -30 C-180 -58 -60 -66 40 -64" stroke="#FFFFFF" strokeWidth={8} fill="none" strokeLinecap="round" opacity={0.9} />
  </g>
);

// Olla (metal suave) y táper de vidrio
const Olla: React.FC<{x: number; y: number; s?: number; children?: React.ReactNode}> = ({x, y, s = 1, children}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={10} cy={300} rx={300} ry={36} fill="url(#ppSombra)" />
    <ellipse rx={272} ry={44} fill="#5F696E" />
    <ellipse cy={8} rx={252} ry={34} fill="url(#ppAgua)" />
    {children}
    <path d="M-272 0 L-262 250 C-250 290 250 290 262 250 L272 0 C230 40 -230 40 -272 0 Z" fill="url(#ppMetal)" />
    <rect x={-336} y={40} width={80} height={30} rx={15} fill="#7D878C" /><rect x={256} y={40} width={80} height={30} rx={15} fill="#7D878C" />
    <path d="M-272 0 C-230 40 230 40 272 0" stroke="#F6F8F9" strokeWidth={10} fill="none" strokeLinecap="round" />
    <path d="M-210 70 L-204 230" stroke="#FFFFFF" strokeWidth={14} strokeLinecap="round" opacity={0.55} />
  </g>
);
const Taper: React.FC<{x: number; y: number; s?: number; tapa: number; frio: number; children?: React.ReactNode}> = ({x, y, s = 1, tapa, frio, children}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={10} cy={150} rx={270} ry={30} fill="url(#ppSombra)" />
    <rect x={-240} y={-110} width={480} height={250} rx={40} fill="#EAF4FA" opacity={0.55} />
    {children}
    <rect x={-240} y={-110} width={480} height={250} rx={40} fill="#DDEFF8" opacity={0.35} />
    <rect x={-214} y={-90} width={26} height={200} rx={13} fill="#FFFFFF" opacity={0.6} />
    <g transform={`translate(0 ${lerp(-260, 0, easeOut(tapa))})`} opacity={clamp(tapa * 3)}>
      <rect x={-256} y={-136} width={512} height={44} rx={20} fill="#8CC2DC" />
      <rect x={-236} y={-128} width={300} height={10} rx={5} fill="#FFFFFF" opacity={0.6} />
    </g>
    {frio > 0 ? (
      <g opacity={frio}>
        <rect x={-240} y={-110} width={480} height={250} rx={40} fill="#FFFFFF" opacity={0.28} />
        {Array.from({length: 16}, (_, i) => <path key={i} d={CRISTAL} transform={`translate(${(rnd(i, 61) - 0.5) * 440} ${(rnd(i, 62) - 0.5) * 220}) scale(${0.8 + rnd(i, 63)})`} fill="#FFFFFF" opacity={0.9} />)}
      </g>
    ) : null}
  </g>
);

// Cuchara de servir (punto (0,0) = el cazo)
const Cuchara: React.FC<{x: number; y: number; r?: number; carga?: boolean}> = ({x, y, r = -28, carga = false}) => (
  <g transform={`translate(${x} ${y}) rotate(${r})`}>
    <rect x={40} y={-14} width={420} height={28} rx={14} fill="url(#ppMetal)" />
    <ellipse rx={92} ry={58} fill="url(#ppMetal)" />
    <ellipse cy={-6} rx={74} ry={40} fill="#C9D1D6" />
    {carga ? <g transform="rotate(28) translate(0 -30)"><Papa x={0} y={0} s={0.3} sombra={false} /></g> : null}
    <path d="M-70 -20 C-50 -44 10 -50 50 -38" stroke="#FFFFFF" strokeWidth={7} fill="none" strokeLinecap="round" opacity={0.7} />
  </g>
);

// ════════════════════════════════════════════════════════════════════════════════════════
// ESCENAS
// ════════════════════════════════════════════════════════════════════════════════════════

// Plano del gancho (también lo reusa el último medio segundo del CTA para el bucle)
const PlanoGancho: React.FC<{t: number; z: number; fx: number; fy: number; choca?: number}> = ({t, z, fx, fy, choca = 0}) => (
  <>
    <Fondo t={t} />
    <Cam z={z} fx={fx} fy={fy}>
      <Mesa />
      <Cuenco x={790 - choca * 16} y={1010} s={1} />
      <Humo t={t + 0.7} x={790 - choca * 16} y={826} ancho={180} n={3} o={0.5} />
      <Papa x={318 + choca * 16} y={1046} s={1.12} t={t} r={choca * 3} />
      <Humo t={t} x={318 + choca * 16} y={866} ancho={210} n={4} o={0.7} />
    </Cam>
  </>
);

// e0 · «Papa contra arroz, a cuatro asaltos.» — la papa humeando en primer plano; la cámara se abre y aparece el arroz enfrente
const EscDuelo: React.FC<E> = ({t, c}) => {
  const tA = c('arroz');
  const abre = ease(prog(t, tA - 0.3, tA + 0.9));
  const z = lerp(1.6, 1.0, abre) * (1 + t * 0.012);
  const fx = lerp(330, 540, abre), fy = lerp(990, 975, abre);
  const choca = campana(prog(t, c('cuatro') - 0.2, c('asaltos') + 0.5));
  return (
    <>
      <PDefs />
      <PlanoGancho t={t} z={z} fx={fx} fy={fy} choca={choca} />
    </>
  );
};

// e1 · «Y no gana quien tú crees.» — la luz está sobre el arroz (el favorito) y se desliza hacia la papa; aparece el marcador 0 · 0
const EscCreencia: React.FC<E> = ({t, c}) => {
  const tC = c('crees'), tG = c('gana');
  const pasa = ease(prog(t, tC - 0.35, tC + 0.55));
  const fx = lerp(lerp(760, 720, prog(t, 0, tC)), 360, pasa), z = 1.28 + t * 0.02;
  const luzX = lerp(790, 318, pasa);
  return (
    <>
      <PDefs />
      <Fondo t={t + 2} />
      <Cam z={z} fx={fx} fy={985}>
        <Mesa />
        <ellipse cx={luzX} cy={950} rx={330} ry={300} fill="url(#ppLuz)" opacity={0.9 * (0.6 + 0.4 * prog(t, tG - 0.2, tG + 0.3))} />
        <Cuenco x={790} y={1010} s={1} />
        <Humo t={t + 0.7} x={790} y={826} ancho={180} n={3} o={0.5} />
        <Papa x={318} y={1046} s={1.12} t={t + 2} />
        <Humo t={t + 2} x={318} y={866} ancho={210} n={4} o={0.7} />
      </Cam>
      <Marcador t={t} a={0} b={0} o={prog(t, 0.05, 0.45)} />
    </>
  );
};

// e2-e3 · Llenar: el estómago se llena de papa (38 alimentos, la papa la que más) y después, al lado, el del arroz se queda en menos de la mitad
const EscLlenar: React.FC<E> = ({t, c}) => {
  const t38 = c('treinta'), tP = c('papa'), tL = c('llenó'), tM = c('Más', 1), tD = c('doble');
  const llenaP = 0.9 * ease(prog(t, tP, tL + 0.45));
  const llenaA = 0.5 * ease(prog(t, tD - 0.25, tD + 0.9));
  const abre = ease(prog(t, tM - 0.15, tM + 0.75));
  const z = lerp(1.0 + t * 0.012, 0.7, abre), fx = lerp(540, 895, abre), fy = lerp(1060, 1080, abre);
  const k38 = easeOut(prog(t, t38 - 0.05, t38 + 0.45)) * (1 - prog(t, tP - 0.1, tP + 0.3));
  const kF = prog(t, tL + 0.1, tL + 0.45) * (1 - prog(t, tM - 0.1, tM + 0.2));
  return (
    <>
      <PDefs />
      <FondoCuerpo t={t} />
      <Cam z={z} fx={fx} fy={fy}>
        <Estomago t={t} x={540} y={1070} s={1.02} llena={llenaP} tipo="papa" cae={t > tP - 0.2 && t < tL + 0.4} id="p" />
        {abre > 0 ? <g opacity={abre}><Estomago t={t} x={1250} y={1070} s={1.02} llena={llenaA} tipo="arroz" cae={t > tD - 0.3 && t < tD + 0.8} id="a" /></g> : null}
      </Cam>
      {k38 > 0 ? <g opacity={k38} transform={`translate(800 ${lerp(860, 840, k38)})`}><Txt x={0} y={0} s={190} c="#FFE3EA">38</Txt></g> : null}
      <FuenteG x={540} y={1488} texto="Holt et al., Eur J Clin Nutr, 1995" k={kF} s={1.25} />
      <Marcador t={t} a={t > tD + 0.5 ? 1 : 0} b={0} tCambio={tD + 0.5} oscuro />
    </>
  );
};

// e4 · Calorías: la papa con su «87» encima; la cámara viaja al arroz con su «130». Por 100 g. Marcador 2 · 0
const EscCalorias: React.FC<E> = ({t, c}) => {
  const t87 = c('ochenta'), tA = c('arroz'), t130 = c('ciento'), tG = c('cien');
  const viaja = ease(prog(t, tA - 0.2, tA + 0.6));
  const fx = lerp(540, 1640, viaja), z = 1.0 + t * 0.022;
  const k87 = easeOut(prog(t, t87 - 0.05, t87 + 0.5)), k130 = easeOut(prog(t, t130 - 0.05, t130 + 0.5));
  const kG = easeOut(prog(t, tG - 0.1, tG + 0.4));
  return (
    <>
      <PDefs />
      <Fondo t={t + 4} />
      <Cam z={z} fx={fx} fy={1000}>
        <Mesa />
        <Papa x={540} y={1096} s={1.4} t={t} r={Math.sin(t * 0.9) * 1.5} />
        <Humo t={t} x={540} y={880} ancho={240} n={4} o={0.6} />
        <g opacity={k87} transform={`translate(0 ${(1 - k87) * 30})`}>
          <Txt x={585} y={745} s={170} c="#B5641E" a="end">87</Txt>
          <Txt x={600} y={743} s={54} c={TINTA} a="start" o={0.75}>kcal</Txt>
          <g opacity={kG}><Txt x={540} y={808} s={42} c={TINTA} o={0.6}>por 100 g</Txt></g>
        </g>
        <Cuenco x={1640} y={1080} s={1.24} />
        <Humo t={t + 0.6} x={1640} y={866} ancho={220} n={3} o={0.5} />
        <g opacity={k130} transform={`translate(0 ${(1 - k130) * 30})`}>
          <Txt x={1700} y={745} s={170} c="#6F8C9C" a="end">130</Txt>
          <Txt x={1715} y={743} s={54} c={TINTA} a="start" o={0.75}>kcal</Txt>
          <Txt x={1640} y={808} s={42} c={TINTA} o={0.6}>por 100 g</Txt>
        </g>
      </Cam>
      <FuenteG x={540} y={1490} texto="USDA FoodData Central" k={prog(t, t130 + 0.1, t130 + 0.45)} s={1.3} />
      <Marcador t={t} a={t > t130 + 0.35 ? 2 : 1} b={0} tCambio={t130 + 0.35} />
    </>
  );
};

// e5 · Nutrientes: la papa con piel brilla; el potasio sale en partículas ámbar (más que en el plátano) y luego la vitamina C en naranja
const EscNutrientes: React.FC<E> = ({t, c}) => {
  const tPi = c('piel'), tK = c('potasio'), tPl = c('plátano'), tV = c('vitamina');
  const entraP = ease(prog(t, tPl - 0.3, tPl + 0.5)), saleP = ease(prog(t, tV - 0.1, tV + 0.6));
  const fx = lerp(480, 600, entraP * (1 - saleP)) + saleP * 0, z = lerp(1.0 + t * 0.03, 0.95, entraP * (1 - saleP)) + saleP * 0.08;
  const kK = easeOut(prog(t, tK - 0.1, tK + 0.7)), kC = easeOut(prog(t, tV, tV + 0.6));
  return (
    <>
      <PDefs />
      <Fondo t={t + 6} />
      <Cam z={z} fx={fx} fy={1010}>
        <Mesa />
        <Particulas t={t} x={480} y={1010} rx={370} ry={260} n={20} k={kK} semilla={3} />
        <Papa x={480} y={1060} s={1.5} t={t} abierta={false} brillo={prog(t, tPi - 0.2, tPi + 0.9)} id="n" />
        <Particulas t={t + 3} x={480} y={1000} rx={340} ry={240} n={14} k={kC} tipo="c" semilla={9} />
        {entraP > 0 && saleP < 1 ? (
          <g transform={`translate(${lerp(1300, 900, entraP) + saleP * 500} 0)`} opacity={1 - saleP}>
            <Particulas t={t} x={0} y={1150} rx={150} ry={70} n={4} k={kK * entraP} semilla={5} />
            <Platano x={0} y={1180} s={0.78} r={-6} />
          </g>
        ) : null}
      </Cam>
      <FuenteG x={540} y={1490} texto="USDA FoodData Central" k={prog(t, tV + 0.15, tV + 0.5)} s={1.3} />
      <Marcador t={t} a={t > tV + 0.25 ? 3 : 2} b={0} tCambio={tV + 0.25} />
    </>
  );
};

// e6 · El truco: la papa recién cocida humea; se enfría (escarcha, tono frío); la cámara entra y un grano de almidón suelto se vuelve compacto
const EscNevera: React.FC<E> = ({t, d, c}) => {
  const tCu = c('cuécela'), tEn = c('enfríala'), tAl = c('almidón'), tR = c('resistente');
  const frio = ease(prog(t, tEn - 0.1, tEn + 0.9));
  const calor = prog(t, tCu - 0.3, tCu + 0.3) * (1 - frio);
  const entra = easeIn(prog(t, tAl - 0.55, tAl + 0.15));
  const z = lerp(1.0 + t * 0.035, 4.2, entra);
  const dentro = prog(t, tAl - 0.15, tAl + 0.2);
  const k = ease(prog(t, tR - 0.45, tR + 0.45));
  return (
    <>
      <PDefs />
      <Fondo t={t + 8} frio={frio} />
      <Cam z={z} fx={540} fy={lerp(1010, 1050, entra)}>
        <Mesa frio={frio} />
        <ellipse cx={540} cy={1010} rx={360} ry={260} fill="#FFB27A" opacity={0.35 * calor} />
        <Papa x={540} y={1066} s={1.45} t={t} frio={frio} />
        <Humo t={t} x={540} y={856} ancho={240} n={4} o={0.4 + 0.35 * calor - 0.75 * frio} />
      </Cam>
      {dentro > 0 ? (
        <g opacity={dentro}>
          <rect x={-100} y={-100} width={1280} height={2120} fill="url(#ppCarne)" />
          <Granulo t={t} k={k} x={540} y={990} s={lerp(1.5, 1.75, prog(t, tAl, d))} />
          <FuenteG x={540} y={1490} texto="Raatz et al., Food Chem, 2016" k={prog(t, tAl + 0.3, tAl + 0.65)} s={1.3} />
        </g>
      ) : null}
      <Marcador t={t} a={3} b={0} />
    </>
  );
};

// e7 · «Ese alimenta a tus bacterias» (bacterias verdes alrededor del grano compacto, que mengua) · «al arroz le pasa lo mismo» (cuenco frío con su grano, más pequeño)
const EscBacterias: React.FC<E> = ({t, c}) => {
  const tAli = c('alimenta'), tB = c('bacterias'), tY = c('Y'), tAr = c('arroz'), tMi = c('mismo');
  const cambio = ease(prog(t, tY - 0.1, tY + 0.35));
  const acerca = ease(prog(t, tAli - 0.2, tB + 0.4));
  const kG = 1 - 0.25 * ease(prog(t, tB, tY));
  const kArr = easeOut(prog(t, tAr - 0.1, tAr + 0.5));
  return (
    <>
      <PDefs />
      {cambio < 1 ? (
        <g>
          <FondoCuerpo t={t + 3} />
          <Cam z={1.0 + t * 0.03} fx={540} fy={1000}>
            <Granulo t={t} k={1} x={540} y={1000} s={1.45 * kG} />
            {Array.from({length: 9}, (_, i) => {
              const a = (i / 9) * Math.PI * 2 + 0.4 + Math.sin(t * 0.6 + i) * 0.08;
              const rr = lerp(470, 225 * kG + 20, acerca) + Math.sin(t * 3 + i * 2) * 10;
              return <Bacteria key={i} x={540 + Math.cos(a) * rr} y={1000 + Math.sin(a) * rr * 0.85} r={(a * 180) / Math.PI + 90 + Math.sin(t * 4 + i) * 8} s={1.1} t={t} i={i} />;
            })}
          </Cam>
        </g>
      ) : null}
      {cambio > 0 ? (
        <g opacity={cambio}>
          <Fondo t={t} frio={1} />
          <Cam z={1.04 + (t - tY) * 0.07} fx={540} fy={1000}>
            <Mesa frio={1} />
            <Cuenco x={540} y={1060} s={1.3} frio={1} />
            {kArr > 0 ? (
              <g opacity={kArr}>
                <circle cx={545} cy={930} r={150} fill="url(#ppGranLuz)" opacity={0.9} />
                <Granulo t={t} k={1} x={545} y={930} s={0.6 * kArr + 0.1 * campana(prog(t, tMi - 0.1, tMi + 0.6))} />
              </g>
            ) : null}
          </Cam>
        </g>
      ) : null}
      <Marcador t={t} a={3} b={0} oscuro o={1 - cambio} />
      <Marcador t={t} a={3} b={0} o={cambio} tCambio={tMi} />
    </>
  );
};

// e8 · envia: la papa está apartada al borde del plato; llega volando el reel y la papa vuelve rodando al centro
const EscEnvia: React.FC<E> = ({t, c}) => {
  const tM = c('Mándaselo'), tP = c('papa');
  const vuela = ease(prog(t, tM, tP - 0.05));
  const px = lerp(140, 560, vuela), py = lerp(1560, 980, vuela) - Math.sin(vuela * Math.PI) * 260;
  const llega = prog(t, tP - 0.1, tP + 0.4);
  const vuelve = ease(prog(t, tP, tP + 0.8));
  return (
    <>
      <PDefs />
      <Fondo t={t + 10} />
      <Cam z={1.08 + t * 0.02} fx={540} fy={1060}>
        <Mesa />
        <PlatoLado x={540} y={1190} s={1.05} />
        <Papa x={lerp(860, 545, vuelve)} y={lerp(1170, 1112, vuelve)} s={0.72} r={lerp(24, 0, vuelve) - Math.sin(vuelve * Math.PI) * 30} t={t} />
      </Cam>
      {llega < 1 ? (
        <g transform={`translate(${px} ${py}) rotate(${Math.sin(vuela * Math.PI) * -14}) scale(${lerp(1, 0.55, vuela) * (1 - llega * 0.6)})`} opacity={1 - llega}>
          <rect x={-104} y={-168} width={220} height={350} rx={30} fill="#000000" opacity={0.08} transform="translate(10 14)" />
          <rect x={-110} y={-175} width={220} height={350} rx={30} fill="url(#ppFondo)" />
          <rect x={-110} y={60} width={220} height={115} fill="#F3DCC6" />
          <Papa x={-38} y={70} s={0.22} sombra={false} />
          <Cuenco x={48} y={40} s={0.2} />
          <circle cx={0} cy={-60} r={40} fill="#FFFFFF" opacity={0.9} />
          <path d="M-12 -80 L20 -60 L-12 -40 Z" fill="#C98B4E" />
        </g>
      ) : null}
      {llega > 0 && llega < 1 ? <circle cx={560} cy={1000} r={60 + llega * 220} fill="none" stroke="#FFFFFF" strokeWidth={10} opacity={0.7 * (1 - llega)} /> : null}
    </>
  );
};

// e9 · regla: papas con piel hirviendo en la olla; la cámara viaja al táper, se cierra y se enfría para mañana
const EscRegla: React.FC<E> = ({t, c}) => {
  const tH = c('hervida'), tPi = c('piel'), tS = c('sobre'), tPa = c('para'), tMa = c('mañana');
  const hierve = prog(t, tH - 0.3, tH + 0.3);
  const viaja = ease(prog(t, tS - 0.15, tS + 0.5));
  const tapa = prog(t, tPa - 0.1, tPa + 0.3), frio = ease(prog(t, tMa - 0.1, tMa + 0.5));
  return (
    <>
      <PDefs />
      <Fondo t={t + 12} frio={frio} />
      <Cam z={1.0 + t * 0.015} fx={lerp(540, 1560, viaja)} fy={1040}>
        <Mesa frio={frio} />
        <Olla x={540} y={1060} s={1.0}>
          {[-130, 10, 140].map((xx, i) => (
            <Papa key={i} x={xx} y={-8 + Math.sin(t * (4 + hierve * 3) + i * 2) * (3 + hierve * 6)} s={0.48} r={(i - 1) * 14 + Math.sin(t * 2 + i) * 4} t={t} abierta={false} sombra={false} brillo={i === 1 ? prog(t, tPi - 0.2, tPi + 0.7) : -1} id={`o${i}`} />
          ))}
          {Array.from({length: 8}, (_, i) => {
            const q = (t * (1.2 + hierve) + rnd(i, 71)) % 1;
            return <circle key={i} cx={-200 + rnd(i, 72) * 400} cy={10 - q * 30} r={6 + rnd(i, 73) * 8} fill="#FFFFFF" opacity={0.7 * (1 - q) * (0.4 + hierve * 0.6)} />;
          })}
        </Olla>
        <Humo t={t} x={540} y={950} ancho={380} n={5} alto={150} o={0.45 + hierve * 0.3} />
        <Taper x={1560} y={1090} s={1.22} tapa={tapa} frio={frio}>
          <Papa x={-90} y={30} s={0.5} r={-8} t={t} abierta={false} sombra={false} frio={frio} />
          <Papa x={100} y={40} s={0.46} r={12} t={t} abierta={false} sombra={false} frio={frio} />
        </Taper>
      </Cam>
    </>
  );
};

// e10 · problema: la cuchara sirve papa en el plato, duda, quita, vuelve a poner
const BAJADAS = [0.3, 0.85, 1.2, 1.58, 2.1];
const EscProblema: React.FC<E> = ({t, c}) => {
  const tPl = c('plato');
  const dip = Math.max(...BAJADAS.map((b) => campana(prog(t, b - 0.22, b + 0.22))));
  const sx = 640 + Math.sin(t * 2.2) * 30, sy = lerp(790, 1000, dip);
  const carga = t < 0.3 || (t > 0.5 && t < 0.85) || (t > 1.0 && t < 1.2) || (t > 1.58 && t < 2.1);
  const p2 = (t > 0.85 && t < 1.58) || t > 2.1, p3 = t > 1.2 && t < 1.58;
  const cae = (b: number) => easeOut(prog(t, b, b + 0.2));
  return (
    <>
      <PDefs />
      <Fondo t={t + 14} />
      <Cam z={1.1 + t * 0.02} fx={540} fy={1050 + campana(prog(t, tPl, tPl + 0.5)) * 6}>
        <Mesa />
        <PlatoLado x={540} y={1190} s={1.1} />
        {t > 0.3 ? <Papa x={460} y={lerp(1100, 1150, cae(0.3))} s={0.34} r={-10} t={t} /> : null}
        {p2 ? <Papa x={600} y={lerp(1100, 1160, cae(t > 2.1 ? 2.1 : 0.85))} s={0.32} r={14} t={t} /> : null}
        {p3 ? <Papa x={530} y={lerp(1090, 1135, cae(1.2))} s={0.3} r={4} t={t} /> : null}
        <Cuchara x={sx} y={sy} carga={carga} />
      </Cam>
    </>
  );
};

// Pantalla de la receta dentro del móvil (llena desde el primer cuadro; cantidades y calorías se marcan al decirlas)
const Fila: React.FC<{y: number; nombre: string; valor: string; k: number; color: string}> = ({y, nombre, valor, k, color}) => (
  <g transform={`translate(0 ${y})`}>
    <rect x={-310} y={-46} width={620} height={100} rx={28} fill="#000000" opacity={0.05} transform="translate(0 6)" />
    <rect x={-310} y={-52} width={620} height={100} rx={28} fill="#FFFFFF" />
    <Txt x={-264} y={14} s={44} c={TINTA} a="start" w={700}>{nombre}</Txt>
    <g transform={`translate(186 -2) scale(${0.85 + 0.15 * k})`}>
      <rect x={-100} y={-34} width={200} height={68} rx={34} fill={k > 0 ? color : '#EFE9DF'} />
      <g opacity={k}><Txt x={0} y={14} s={40} c={TINTA}>{valor}</Txt></g>
    </g>
  </g>
);
const EscCaluru: React.FC<E> = ({t, c}) => {
  const kC = easeOut(prog(t, c('cantidades') - 0.1, c('cantidades') + 0.3));
  const kK = easeOut(prog(t, c('calorías') - 0.1, c('calorías') + 0.3));
  const kOk = easeOut(prog(t, c('contadas') - 0.1, c('contadas') + 0.4));
  const s = lerp(0.95, 0.99, prog(t, 0, 3.5));
  return (
    <>
      <PDefs />
      <Fondo t={t + 16} />
      <Movil id="ppMv" x={540} y={1000 + Math.sin(t * 1.2) * 6} s={s} r={Math.sin(t * 0.8) * 0.8} color="#2F9468" fondo="#FFF6EC">
        <ellipse cx={0} cy={-170} rx={250} ry={74} fill="#000000" opacity={0.06} />
        <ellipse cx={0} cy={-186} rx={250} ry={74} fill="url(#ppPlato)" />
        <ellipse cx={0} cy={-182} rx={190} ry={50} fill="#F2ECE3" />
        <Papa x={-80} y={-220} s={0.32} r={-8} t={t} sombra={false} />
        <Papa x={60} y={-214} s={0.34} r={10} t={t} sombra={false} />
        <Humo t={t} x={-10} y={-260} ancho={160} n={3} alto={60} o={0.5} c="#E8D5C0" />
        <Txt x={0} y={-50} s={54} c={TINTA}>Papas con piel</Txt>
        <Fila y={60} nombre="Papa hervida" valor="100 g" k={kC} color="#FFD8A6" />
        <Fila y={186} nombre="Calorías" valor="87 kcal" k={kK} color="#CDEBD9" />
        <g transform={`translate(0 350) scale(${kOk})`} opacity={kOk}>
          <circle r={54} fill="url(#ppVerde)" />
          <path d="M-22 0 L-6 17 L24 -16" stroke="#FFFFFF" strokeWidth={11} fill="none" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      </Movil>
    </>
  );
};

// e12 · CTA: el comentario con «APP» grande desde el primer cuadro; en «envío» sube la tarjeta de Caluru; el final vuelve al plano del gancho
const EscCTA: React.FC<E> = ({t, d, c}) => {
  const tE = c('envío');
  const kT = easeOut(prog(t, tE - 0.15, tE + 0.35));
  const bucle = ease(prog(t, d - 0.32, d - 0.1));
  const late = 1 + Math.sin(t * 2.2) * 0.012;
  return (
    <>
      <PDefs />
      <Fondo t={t + 18} />
      <g transform={`translate(540 ${lerp(880, 840, kT)}) scale(${late})`}>
        <rect x={-430} y={-150} width={860} height={300} rx={60} fill="#000000" opacity={0.07} transform="translate(0 12)" />
        <path d="M-330 140 L-340 230 L-250 140 Z" fill="#FFFFFF" />
        <rect x={-430} y={-150} width={860} height={300} rx={60} fill="#FFFFFF" />
        <circle cx={-320} cy={0} r={86} fill="#FDE7D2" />
        <Papa x={-320} y={6} s={0.3} sombra={false} t={t} />
        <Txt x={-200} y={70} s={190} c="#1E6A4A" a="start" ls={6}>APP</Txt>
        <circle cx={330} cy={0} r={58} fill="url(#ppVerde)" />
        <path d="M312 -24 L358 0 L312 24 L320 0 Z" fill="#FFFFFF" />
      </g>
      {kT > 0 ? (
        <g transform={`translate(540 ${lerp(1900, 1270, kT)})`}>
          <rect x={-300} y={-88} width={600} height={190} rx={50} fill="#000000" opacity={0.08} />
          <rect x={-300} y={-100} width={600} height={190} rx={50} fill="url(#ppVerde)" />
          <rect x={-266} y={-68} width={126} height={126} rx={32} fill="#F4EEDD" />
          <Brote x={-203} y={0} s={1.15} c="#1E6A4A" />
          <Txt x={-110} y={22} s={78} c="#FFFFFF" a="start">Caluru</Txt>
        </g>
      ) : null}
      {bucle > 0 ? <g opacity={bucle}><PlanoGancho t={bucle * 0.4} z={1.6} fx={330} fy={990} /></g> : null}
    </>
  );
};

export const tramos: Tramo[] = [
  {de: 0, a: 0, C: EscDuelo},
  {de: 1, a: 1, C: EscCreencia},
  {de: 2, a: 3, C: EscLlenar},
  {de: 4, a: 4, C: EscCalorias},
  {de: 5, a: 5, C: EscNutrientes},
  {de: 6, a: 6, C: EscNevera},
  {de: 7, a: 7, C: EscBacterias},
  {de: 8, a: 8, C: EscEnvia},
  {de: 9, a: 9, C: EscRegla},
  {de: 10, a: 10, C: EscProblema},
  {de: 11, a: 11, C: EscCaluru},
  {de: 12, a: 12, C: EscCTA},
];
