// «Si comes avena todos los días, dentro de ti pasa esto» — estilo limpio (09-dic), aspecto de ilustración médica suave.
// Un objeto grande y centrado por plano, con volumen (degradados radiales, brillo, sombra suave), sin contornos ni caras.
// Tres fondos nada más: (A) mesa de madera clara vista desde arriba · (B) granate con resplandor (sangre e hígado)
// · (C) túnel rosado de anillos (intestino). Código de color fijo: copos beige, colesterol = bolitas amarillas,
// glóbulos = discos rojos con hueco, bilis = cuentas verdes, grasa = gota naranja, gel = nube translúcida.
import React from 'react';
import {Cam, Fuente, Txt, clamp, ease, easeIn, easeOut, golpe, lerp, prog, rnd} from '../base';
import type {E, Tramo} from '../base';
import {CaluCuerpo} from '../CaluCuerpo';
import {ComentarioAPP, Movil, PantallaPlan, TarjetaCaluru} from '../kit';

// ── Utilidades ──────────────────────────────────────────────────────────────────────────
const campana = (x: number) => Math.sin(Math.PI * clamp(x));
const TINTA = '#6B4526';

// ── Degradados propios (prefijo av) ─────────────────────────────────────────────────────
const AvDefs: React.FC = () => (
  <defs>
    <linearGradient id="avMesa" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#F7EAD4" /><stop offset="0.5" stopColor="#F1DFC2" /><stop offset="1" stopColor="#E8D2AE" /></linearGradient>
    <radialGradient id="avVinMesa" cx="50%" cy="52%" r="72%"><stop offset="0.55" stopColor="#A86A35" stopOpacity="0" /><stop offset="1" stopColor="#A86A35" stopOpacity="0.26" /></radialGradient>
    <radialGradient id="avLuz" cx="50%" cy="50%" r="50%"><stop offset="0" stopColor="#FFFFFF" stopOpacity="0.7" /><stop offset="1" stopColor="#FFFFFF" stopOpacity="0" /></radialGradient>
    <radialGradient id="avSombra" cx="50%" cy="50%" r="50%"><stop offset="0" stopColor="#6B4120" stopOpacity="0.34" /><stop offset="1" stopColor="#6B4120" stopOpacity="0" /></radialGradient>
    <radialGradient id="avCer" cx="44%" cy="38%" r="64%"><stop offset="0" stopColor="#FFFFFF" /><stop offset="0.7" stopColor="#F1ECE3" /><stop offset="1" stopColor="#D4CBBD" /></radialGradient>
    <radialGradient id="avCerIn" cx="56%" cy="60%" r="60%"><stop offset="0" stopColor="#F4EFE6" /><stop offset="0.8" stopColor="#E2D9CB" /><stop offset="1" stopColor="#C9BEAD" /></radialGradient>
    <radialGradient id="avPapilla" cx="42%" cy="38%" r="70%"><stop offset="0" stopColor="#FBF0D8" /><stop offset="0.6" stopColor="#EEDCB6" /><stop offset="1" stopColor="#DCC393" /></radialGradient>
    <radialGradient id="avCopo" cx="38%" cy="32%" r="78%"><stop offset="0" stopColor="#FFF7E6" /><stop offset="0.55" stopColor="#EBD6AE" /><stop offset="1" stopColor="#C9A874" /></radialGradient>
    <radialGradient id="avPlat" cx="45%" cy="40%" r="62%"><stop offset="0" stopColor="#FFFBE6" /><stop offset="0.7" stopColor="#F7E9B4" /><stop offset="1" stopColor="#E7CF86" /></radialGradient>
    <radialGradient id="avAran" cx="34%" cy="30%" r="75%"><stop offset="0" stopColor="#8E9DE0" /><stop offset="0.45" stopColor="#434A97" /><stop offset="1" stopColor="#1E2050" /></radialGradient>
    <radialGradient id="avFondoB" cx="50%" cy="50%" r="75%"><stop offset="0" stopColor="#8A2238" /><stop offset="0.55" stopColor="#4E0E1F" /><stop offset="1" stopColor="#21050D" /></radialGradient>
    <radialGradient id="avHalo" cx="50%" cy="50%" r="50%"><stop offset="0" stopColor="#FF7A8E" stopOpacity="0.5" /><stop offset="1" stopColor="#FF7A8E" stopOpacity="0" /></radialGradient>
    <linearGradient id="avLumen" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8F1528" /><stop offset="0.5" stopColor="#D8344B" /><stop offset="1" stopColor="#8F1528" /></linearGradient>
    <linearGradient id="avParedA" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#F59AAB" /><stop offset="0.6" stopColor="#FFC3CE" /><stop offset="1" stopColor="#E57489" /></linearGradient>
    <linearGradient id="avParedB" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#E57489" /><stop offset="0.4" stopColor="#FFC3CE" /><stop offset="1" stopColor="#F59AAB" /></linearGradient>
    <radialGradient id="avGlob" cx="40%" cy="35%" r="70%"><stop offset="0" stopColor="#FF8C99" /><stop offset="0.6" stopColor="#E0354D" /><stop offset="1" stopColor="#A2172D" /></radialGradient>
    <radialGradient id="avHueco" cx="55%" cy="60%" r="60%"><stop offset="0" stopColor="#B81B33" /><stop offset="1" stopColor="#8A0F22" /></radialGradient>
    <radialGradient id="avCol" cx="38%" cy="32%" r="70%"><stop offset="0" stopColor="#FFFDE0" /><stop offset="0.45" stopColor="#FFE45C" /><stop offset="1" stopColor="#F0AE18" /></radialGradient>
    <radialGradient id="avColHalo" cx="50%" cy="50%" r="50%"><stop offset="0" stopColor="#FFE873" stopOpacity="0.7" /><stop offset="1" stopColor="#FFE873" stopOpacity="0" /></radialGradient>
    <radialGradient id="avBilis" cx="38%" cy="32%" r="70%"><stop offset="0" stopColor="#EAFFDA" /><stop offset="0.45" stopColor="#74E46A" /><stop offset="1" stopColor="#2C9A45" /></radialGradient>
    <radialGradient id="avBilisHalo" cx="50%" cy="50%" r="50%"><stop offset="0" stopColor="#8CFF7C" stopOpacity="0.6" /><stop offset="1" stopColor="#8CFF7C" stopOpacity="0" /></radialGradient>
    <radialGradient id="avGrasa" cx="36%" cy="30%" r="75%"><stop offset="0" stopColor="#FFE6BE" /><stop offset="0.45" stopColor="#FFA040" /><stop offset="1" stopColor="#D85E14" /></radialGradient>
    <radialGradient id="avGel" cx="50%" cy="50%" r="50%"><stop offset="0" stopColor="#FFFFFF" stopOpacity="0.62" /><stop offset="0.6" stopColor="#FBF4FF" stopOpacity="0.36" /><stop offset="1" stopColor="#FBF4FF" stopOpacity="0" /></radialGradient>
    <radialGradient id="avHigado" cx="38%" cy="32%" r="80%"><stop offset="0" stopColor="#C8575E" /><stop offset="0.5" stopColor="#8E2A35" /><stop offset="1" stopColor="#57121E" /></radialGradient>
    <radialGradient id="avTunel" cx="50%" cy="50%" r="62%"><stop offset="0" stopColor="#5E1530" /><stop offset="0.3" stopColor="#A23A5A" /><stop offset="0.7" stopColor="#E7889F" /><stop offset="1" stopColor="#F8BCCA" /></radialGradient>
    <radialGradient id="avFondoTunel" cx="50%" cy="50%" r="50%"><stop offset="0" stopColor="#3E0A1E" stopOpacity="0.9" /><stop offset="1" stopColor="#3E0A1E" stopOpacity="0" /></radialGradient>
    <linearGradient id="avBanda" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFC9D4" /><stop offset="0.5" stopColor="#EE8FA6" /><stop offset="1" stopColor="#FFC9D4" /></linearGradient>
    <linearGradient id="avMetal" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#F4F6F7" /><stop offset="0.45" stopColor="#B4BBC0" /><stop offset="1" stopColor="#E7EAEC" /></linearGradient>
    <radialGradient id="avMetalIn" cx="58%" cy="62%" r="60%"><stop offset="0" stopColor="#CDD3D7" /><stop offset="1" stopColor="#8D969C" /></radialGradient>
    <linearGradient id="avMadera" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#F0CB96" /><stop offset="1" stopColor="#C2864B" /></linearGradient>
    <linearGradient id="avHilo" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#F6E6C4" stopOpacity="0.95" /><stop offset="1" stopColor="#E8D09F" stopOpacity="0.9" /></linearGradient>
  </defs>
);

// ── Fondos ──────────────────────────────────────────────────────────────────────────────
// (A) Mesa de madera clara vista desde arriba: vetas suaves y viñeta cálida muy ligera (en coordenadas de mundo)
const VETAS = Array.from({length: 22}, (_, i) => ({y: -700 + i * 160 + rnd(i, 3) * 60, a: 14 + rnd(i, 4) * 26, w: 2 + rnd(i, 5) * 4, o: 0.1 + rnd(i, 6) * 0.12}));
const FondoMesa: React.FC<{t: number}> = ({t}) => (
  <g>
    <rect x={-900} y={-900} width={2880} height={3720} fill="url(#avMesa)" />
    {VETAS.map((v, i) => (
      <path key={i} d={`M-900 ${v.y} C-300 ${v.y + v.a} 200 ${v.y - v.a} 700 ${v.y + v.a * 0.6} S1600 ${v.y - v.a} 2000 ${v.y}`} stroke="#C49768" strokeWidth={v.w} fill="none" opacity={v.o} />
    ))}
    {[-180, 560, 1300, 2040].map((y, i) => (
      <g key={i}>
        <rect x={-900} y={y} width={2880} height={5} fill="#B98D5E" opacity={0.16} />
        <rect x={-900} y={y + 5} width={2880} height={4} fill="#FFFFFF" opacity={0.35} />
      </g>
    ))}
    {[0, 1, 2].map((i) => (
      <circle key={i} cx={200 + i * 340 + Math.sin(t * 0.3 + i * 2) * 50} cy={620 + (i % 2) * 520 + Math.cos(t * 0.25 + i) * 40} r={340} fill="url(#avLuz)" opacity={0.35} />
    ))}
  </g>
);
const VinetaMesa: React.FC = () => <rect x={-100} y={-100} width={1280} height={2120} fill="url(#avVinMesa)" />;

// (B) Granate oscuro con un resplandor suave que respira detrás del protagonista
const FondoSangre: React.FC<{t: number; cy?: number}> = ({t, cy = 960}) => (
  <g>
    <rect x={-100} y={-100} width={1280} height={2120} fill="url(#avFondoB)" />
    <circle cx={540} cy={cy} r={620 + Math.sin(t * 1.2) * 20} fill="url(#avHalo)" opacity={0.55} />
    {Array.from({length: 14}, (_, i) => {
      const y = ((rnd(i, 2) * 2200 - t * (18 + rnd(i, 5) * 26)) % 2200 + 2200) % 2200 - 140;
      return <circle key={i} cx={rnd(i, 9) * 1080 + Math.sin(t * 0.6 + i) * 18} cy={y} r={6 + rnd(i, 7) * 10} fill="#FFC9D2" opacity={0.06 + rnd(i, 8) * 0.06} />;
    })}
  </g>
);

// (C) Túnel rosado del intestino visto de frente: anillos concéntricos que se acercan despacio
const FondoTunel: React.FC<{t: number; vel?: number; cx?: number; cy?: number}> = ({t, vel = 0.35, cx = 540, cy = 960}) => {
  const fase = (t * vel) % 1;
  return (
    <g>
      <rect x={-100} y={-100} width={1280} height={2120} fill="url(#avTunel)" />
      {Array.from({length: 10}, (_, k) => {
        const n = k + fase, r = 26 * Math.pow(1.42, n), o = clamp(n / 3) * clamp((11 - n) / 3);
        return (
          <g key={k} opacity={o}>
            <ellipse cx={cx + Math.sin(t * 0.7 + n) * n * 2} cy={cy} rx={r * 1.04} ry={r} fill="none" stroke="#B4405F" strokeWidth={r * 0.16} opacity={0.32} />
            <ellipse cx={cx + Math.sin(t * 0.7 + n) * n * 2} cy={cy - r * 0.04} rx={r * 1.02} ry={r * 0.98} fill="none" stroke="#FFD3DD" strokeWidth={r * 0.05} opacity={0.5} />
          </g>
        );
      })}
      <circle cx={cx} cy={cy} r={200} fill="url(#avFondoTunel)" />
    </g>
  );
};

// ── Piezas ──────────────────────────────────────────────────────────────────────────────
// Copo de avena: lámina ovalada beige, con brillo y un pliegue suave (sin contorno)
const COPO = 'M-36 -4 C-34 -24 -12 -31 8 -28 C30 -25 40 -10 37 6 C34 24 12 31 -9 29 C-28 27 -38 13 -36 -4 Z';
const Copo: React.FC<{x: number; y: number; s?: number; r?: number; o?: number}> = ({x, y, s = 1, r = 0, o = 1}) => (
  o <= 0 ? null : (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} opacity={o}>
      <path d={COPO} fill="url(#avCopo)" />
      <path d="M-20 10 C-6 16 12 14 24 4" stroke="#C9A874" strokeWidth={3.5} fill="none" strokeLinecap="round" opacity={0.45} />
      <ellipse cx={-10} cy={-12} rx={14} ry={6} transform="rotate(-14 -10 -12)" fill="#FFFFFF" opacity={0.55} />
    </g>
  )
);

// Rodaja de plátano y arándano vistos desde arriba
const Rodaja: React.FC<{x: number; y: number; s?: number; o?: number}> = ({x, y, s = 1, o = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <circle r={50} fill="url(#avPlat)" />
    <circle r={31} fill="none" stroke="#E4CC82" strokeWidth={4} opacity={0.6} />
    {[0, 1, 2].map((i) => <circle key={i} cx={Math.cos(i * 2.1) * 8} cy={Math.sin(i * 2.1) * 8} r={3} fill="#8C6A3A" opacity={0.45} />)}
    <ellipse cx={-18} cy={-22} rx={14} ry={6} transform="rotate(-30 -18 -22)" fill="#FFFFFF" opacity={0.6} />
  </g>
);
const Arandano: React.FC<{x: number; y: number; s?: number; o?: number}> = ({x, y, s = 1, o = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <circle r={27} fill="url(#avAran)" />
    <path d="M6 -2 L9 -8 L12 -2 L18 0 L12 3 L9 9 L6 3 L0 0 Z" fill="#1A1B40" opacity={0.6} />
    <ellipse cx={-10} cy={-12} rx={8} ry={4} transform="rotate(-30 -10 -12)" fill="#FFFFFF" opacity={0.55} />
  </g>
);

// Cuenco de avena visto desde arriba (radio exterior 330)
const COPOS_CUENCO = Array.from({length: 52}, (_, i) => {
  const a = rnd(i, 11) * Math.PI * 2, d = Math.sqrt(rnd(i, 12)) * 225;
  return {x: Math.cos(a) * d, y: Math.sin(a) * d, r: rnd(i, 13) * 360, s: 0.48 + rnd(i, 14) * 0.18};
});
const RODAJAS = [{x: -95, y: -60}, {x: 20, y: -112}, {x: 112, y: -20}];
const ARANDANOS = [{x: -40, y: 60}, {x: 70, y: 82}, {x: -130, y: 40}, {x: 150, y: 70}, {x: -10, y: 140}];
const Cuenco: React.FC<{t?: number; x: number; y: number; s?: number; fruta?: number[]; aran?: number[]; sombra?: boolean}> = ({t = 0, x, y, s = 1, fruta = [1, 1, 1], aran = [1, 1, 1, 1, 1], sombra = true}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {sombra ? <ellipse cx={26} cy={34} rx={370} ry={362} fill="url(#avSombra)" /> : null}
    <circle r={330} fill="url(#avCer)" />
    <circle r={292} fill="url(#avCerIn)" />
    <circle r={266} fill="url(#avPapilla)" />
    {COPOS_CUENCO.map((p, i) => <Copo key={i} x={p.x + Math.sin(t * 0.8 + i) * 1.5} y={p.y} r={p.r} s={p.s} />)}
    <circle r={266} fill="none" stroke="#C9AE80" strokeWidth={10} opacity={0.35} />
    {RODAJAS.map((p, i) => {
      const k = clamp(fruta[i] ?? 0);
      return k > 0 ? <Rodaja key={i} x={p.x * lerp(1.6, 1, easeIn(k))} y={p.y * lerp(1.6, 1, easeIn(k))} s={lerp(2.1, 1, easeIn(k))} o={prog(k, 0, 0.25)} /> : null;
    })}
    {ARANDANOS.map((p, i) => {
      const k = clamp(aran[i] ?? 0);
      return k > 0 ? <Arandano key={i} x={p.x * lerp(1.6, 1, easeIn(k))} y={p.y * lerp(1.6, 1, easeIn(k))} s={lerp(2.2, 1, easeIn(k))} o={prog(k, 0, 0.25)} /> : null;
    })}
    <path d="M-250 -150 A290 290 0 0 1 -60 -300" stroke="#FFFFFF" strokeWidth={16} fill="none" strokeLinecap="round" opacity={0.8} />
    <path d="M230 190 A300 300 0 0 1 60 300" stroke="#BEB2A0" strokeWidth={10} fill="none" strokeLinecap="round" opacity={0.35} />
  </g>
);

// Copos que caen desde la cámara hacia el cuenco (perspectiva cenital: grandes y abiertos → pequeños y en su sitio)
const CaenCopos: React.FC<{t: number; x: number; y: number; r: number; n?: number; vel?: number}> = ({t, x, y, r, n = 9, vel = 0.9}) => (
  <g>
    {Array.from({length: n}, (_, i) => {
      const q = (t * vel + rnd(i, 61)) % 1;
      const a = rnd(i, 62) * Math.PI * 2, dd = (0.25 + rnd(i, 63) * 0.6) * r;
      const tx = x + Math.cos(a) * dd, ty = y + Math.sin(a) * dd;
      const sc = lerp(2.1, 1, easeIn(q));
      const px = 540 + (tx - 540) * sc, py = 960 + (ty - 960) * sc;
      const o = prog(q, 0, 0.14) * (1 - prog(q, 0.93, 1));
      return (
        <g key={i}>
          <ellipse cx={tx + (1 - q) * 40} cy={ty + (1 - q) * 50} rx={30} ry={22} fill="#6B4120" opacity={0.18 * q * o} />
          <Copo x={px} y={py} s={0.5 * sc * 1.15} r={rnd(i, 64) * 360 + q * 140} o={o} />
        </g>
      );
    })}
  </g>
);

// Glóbulo rojo: disco con hueco, se inclina al rodar
const Glob: React.FC<{x: number; y: number; s?: number; giro?: number; o?: number}> = ({x, y, s = 1, giro = 0, o = 1}) => {
  const sx = 0.45 + 0.55 * Math.abs(Math.cos(giro));
  return (
    <g transform={`translate(${x} ${y}) rotate(${Math.sin(giro * 0.7) * 25}) scale(${s * sx} ${s})`} opacity={o}>
      <ellipse rx={46} ry={42} fill="url(#avGlob)" />
      <ellipse cx={2} cy={3} rx={20} ry={18} fill="url(#avHueco)" opacity={0.9} />
      <path d="M-30 -20 Q-12 -38 16 -34" stroke="#FFD0D6" strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.55} />
    </g>
  );
};

// Bolita de colesterol (amarilla brillante) y cuenta de bilis (verde brillante)
const Bola: React.FC<{x: number; y: number; r?: number; o?: number; verde?: number}> = ({x, y, r = 20, o = 1, verde = 0}) => (
  o <= 0 ? null : (
    <g transform={`translate(${x} ${y})`} opacity={o}>
      <circle r={r * 2.3} fill="url(#avColHalo)" opacity={1 - verde} />
      <circle r={r * 2.3} fill="url(#avBilisHalo)" opacity={verde} />
      <circle r={r} fill="url(#avCol)" opacity={1 - verde} />
      <circle r={r} fill="url(#avBilis)" opacity={verde} />
      <ellipse cx={-r * 0.35} cy={-r * 0.4} rx={r * 0.38} ry={r * 0.2} transform={`rotate(-30 ${-r * 0.35} ${-r * 0.4})`} fill="#FFFFFF" opacity={0.75} />
    </g>
  )
);
const Bilis: React.FC<{x: number; y: number; r?: number; o?: number}> = ({x, y, r = 22, o = 1}) => <Bola x={x} y={y} r={r} o={o} verde={1} />;

// Vaso sanguíneo horizontal: paredes rosadas, luz roja y un flujo continuo de izquierda a derecha
const VW = 1900;
const flujoX = (i: number, t: number, vel: number, s: number) => ((rnd(i, s) * VW + t * vel * (0.8 + rnd(i, s + 1) * 0.4)) % VW) - 410;
const colX = (i: number, t: number, vel: number) => flujoX(i, t, vel, 71);
const colY = (i: number, yc: number, h: number, t: number) => yc + (rnd(i, 73) - 0.5) * h * 0.62 + Math.sin(t * 1.3 + i) * 10;
const Vaso: React.FC<{t: number; y: number; h: number; vel?: number; nCol?: number; apaga?: number; fuera?: number[]; nGlob?: number}> = ({t, y, h, vel = 110, nCol = 10, apaga = 0, fuera = [], nGlob = 11}) => {
  const top = y - h / 2, bot = y + h / 2, pw = h * 0.16;
  const borde = (yy: number, sg: number) => `M-500 ${yy} ` + Array.from({length: 26}, (_, i) => `L${-500 + i * 90} ${yy + Math.sin(i * 0.9 + t * 0.8) * 6 * sg}`).join(' ');
  return (
    <g>
      <rect x={-500} y={top - pw - 30} width={2300} height={h + pw * 2 + 60} fill="#FF9DB0" opacity={0.1} />
      <path d={`${borde(top - pw, 1)} L1840 ${top + 2} L-500 ${top + 2} Z`} fill="url(#avParedA)" />
      <path d={`${borde(bot + pw, -1)} L1840 ${bot - 2} L-500 ${bot - 2} Z`} fill="url(#avParedB)" />
      <rect x={-500} y={top} width={2340} height={h} fill="url(#avLumen)" />
      {Array.from({length: 7}, (_, i) => (
        <rect key={i} x={flujoX(i, t, vel * 1.6, 81)} y={top + 18 + rnd(i, 82) * (h - 40)} width={240} height={7} rx={3.5} fill="#FFFFFF" opacity={0.08} />
      ))}
      {Array.from({length: nGlob}, (_, i) => (
        <Glob key={i} x={flujoX(i, t, vel, 91)} y={y + (rnd(i, 92) - 0.5) * h * 0.66 + Math.sin(t * 1.1 + i * 2) * 8} s={0.8 + rnd(i, 93) * 0.35} giro={t * (0.8 + rnd(i, 94)) + i} />
      ))}
      {Array.from({length: nCol}, (_, i) => {
        const o = t >= (fuera[i] ?? 1e9) ? 0 : 1 - clamp(apaga - i);
        return <Bola key={i} x={colX(i, t, vel)} y={colY(i, y, h, t)} r={25} o={o} />;
      })}
      <rect x={-500} y={top} width={2340} height={10} fill="#5E0A18" opacity={0.35} />
      <rect x={-500} y={bot - 10} width={2340} height={10} fill="#5E0A18" opacity={0.35} />
      <path d={borde(top - pw + 12, 1)} stroke="#FFFFFF" strokeWidth={5} fill="none" opacity={0.4} />
    </g>
  );
};

// Hígado: forma orgánica suave granate-marrón con brillo, sin cara
const HIGADO = 'M-310 -30 C-322 -150 -180 -215 -20 -205 C150 -198 310 -175 338 -100 C360 -45 305 0 225 26 C120 62 40 126 -66 154 C-190 186 -300 120 -310 -30 Z';
const Higado: React.FC<{t: number; x: number; y: number; s?: number; pulso?: number}> = ({t, x, y, s = 1, pulso = 0}) => {
  const k = s * (1 + Math.sin(t * 1.8) * 0.012 + pulso * 0.07);
  return (
    <g transform={`translate(${x} ${y}) scale(${k})`}>
      <ellipse cx={0} cy={-20} rx={420} ry={300} fill="url(#avHalo)" opacity={0.6 + pulso * 0.4} />
      <path d={HIGADO} fill="url(#avHigado)" />
      <path d="M40 -200 C10 -110 20 -20 70 70" stroke="#5A1420" strokeWidth={10} fill="none" strokeLinecap="round" opacity={0.25} />
      <ellipse cx={-150} cy={-110} rx={110} ry={42} transform="rotate(-14 -150 -110)" fill="#FFFFFF" opacity={0.17} />
      <ellipse cx={-185} cy={-122} rx={36} ry={13} transform="rotate(-14 -185 -122)" fill="#FFFFFF" opacity={0.35} />
      <ellipse cx={190} cy={-120} rx={60} ry={20} transform="rotate(-8 190 -120)" fill="#FFFFFF" opacity={0.12} />
      {pulso > 0 ? <path d={HIGADO} fill="#FF9AA6" opacity={pulso * 0.25} /> : null}
    </g>
  );
};

// Nube de gel: varias masas translúcidas blanquecinas que se mueven despacio
const Gel: React.FC<{t: number; x: number; y: number; r: number; o?: number}> = ({t, x, y, r, o = 1}) => (
  r <= 1 || o <= 0 ? null : (
    <g opacity={o}>
      {Array.from({length: 8}, (_, i) => {
        const a = (i / 8) * Math.PI * 2 + t * 0.25 * (i % 2 ? 1 : -1);
        const d = r * (0.35 + rnd(i, 31) * 0.25);
        return <circle key={i} cx={x + Math.cos(a) * d} cy={y + Math.sin(a) * d * 0.85} r={r * (0.6 + rnd(i, 32) * 0.2 + Math.sin(t * 1.4 + i) * 0.04)} fill="url(#avGel)" />;
      })}
      <circle cx={x} cy={y} r={r * 0.85} fill="url(#avGel)" />
      <ellipse cx={x - r * 0.3} cy={y - r * 0.38} rx={r * 0.3} ry={r * 0.1} transform={`rotate(-20 ${x - r * 0.3} ${y - r * 0.38})`} fill="#FFFFFF" opacity={0.35} />
    </g>
  )
);

// Gota de grasa naranja
const Grasa: React.FC<{x: number; y: number; r: number; o?: number}> = ({x, y, r, o = 1}) => (
  r <= 0.5 || o <= 0 ? null : (
    <g transform={`translate(${x} ${y})`} opacity={o}>
      <circle r={r * 1.5} fill="#FFB060" opacity={0.18} />
      <circle r={r} fill="url(#avGrasa)" />
      <ellipse cx={-r * 0.34} cy={-r * 0.4} rx={r * 0.34} ry={r * 0.16} transform={`rotate(-30 ${-r * 0.34} ${-r * 0.4})`} fill="#FFFFFF" opacity={0.7} />
    </g>
  )
);

// Franja rosa horizontal: el intestino visto de lado, con pliegues que se mueven
const Franja: React.FC<{t: number; y: number; h?: number}> = ({t, y, h = 150}) => (
  <g>
    <rect x={-100} y={y - h / 2 - 20} width={1280} height={h + 40} fill="#FFB3C2" opacity={0.12} />
    <rect x={-100} y={y - h / 2} width={1280} height={h} rx={h / 2} fill="url(#avBanda)" />
    {Array.from({length: 12}, (_, i) => {
      const xx = ((i * 110 + t * 30) % 1320) - 120;
      return <path key={i} d={`M${xx} ${y - h / 2 + 14} Q${xx + 26} ${y} ${xx} ${y + h / 2 - 14}`} stroke="#D86A86" strokeWidth={7} fill="none" opacity={0.3} />;
    })}
    <rect x={-100} y={y - h / 2 + 12} width={1280} height={8} rx={4} fill="#FFFFFF" opacity={0.4} />
  </g>
);

// Bucle de la bilis: un tubo verde que baja del hígado a la franja y vuelve (elipse vertical)
type Bucle = {cx: number; cy: number; rx: number; ry: number};
const enBucle = (b: Bucle, u: number) => ({x: b.cx - b.rx * Math.sin(u * Math.PI * 2), y: b.cy - b.ry * Math.cos(u * Math.PI * 2)});
const TuboBucle: React.FC<{t: number; b: Bucle; vacioDer?: number}> = ({t, b, vacioDer = 0}) => (
  <g>
    <ellipse cx={b.cx} cy={b.cy} rx={b.rx} ry={b.ry} fill="none" stroke="#3DAF5C" strokeWidth={58} opacity={0.26} />
    <ellipse cx={b.cx} cy={b.cy} rx={b.rx} ry={b.ry} fill="none" stroke="#9AF29A" strokeWidth={22} opacity={0.32 - vacioDer * 0.1} />
    <ellipse cx={b.cx} cy={b.cy} rx={b.rx} ry={b.ry} fill="none" stroke="#E2FFD8" strokeWidth={5} strokeDasharray="18 40" strokeDashoffset={-t * 60} opacity={0.35} />
  </g>
);

// Inserto redondo (una ventana al vaso sanguíneo)
const Inserto: React.FC<{t: number; x: number; y: number; r: number; k: number; apaga: number}> = ({t, x, y, r, k, apaga}) => (
  k <= 0 ? null : (
    <g transform={`translate(${x} ${y}) scale(${lerp(0.86, 1, easeOut(k))}) translate(${-x} ${-y})`} opacity={clamp(k * 1.6)}>
      <circle cx={x + 10} cy={y + 18} r={r + 10} fill="url(#avSombra)" />
      <clipPath id="avClIns"><circle cx={x} cy={y} r={r} /></clipPath>
      <g clipPath="url(#avClIns)">
        <rect x={x - r} y={y - r} width={r * 2} height={r * 2} fill="#4E0E1F" />
        <g transform={`translate(${x - 540 * 0.55} ${y - 0}) scale(0.55)`}><Vaso t={t} y={0} h={300} vel={120} nCol={10} apaga={apaga} nGlob={10} /></g>
      </g>
      <circle cx={x} cy={y} r={r} fill="none" stroke="#FFFFFF" strokeWidth={10} opacity={0.9} />
    </g>
  )
);

// Planifica las bolitas de colesterol que bajan del vaso al hígado: elige las que están en pantalla en su instante
const planBajada = (t0: number, n: number, cada: number, vel: number, yc: number, h: number, nCol: number) => {
  const usadas: number[] = [];
  const out: {i: number; ts: number; x0: number; y0: number}[] = [];
  for (let k = 0; k < n; k++) {
    const ts = t0 + k * cada;
    let mejor = -1;
    for (let i = 0; i < nCol; i++) {
      if (usadas.includes(i)) continue;
      const x = colX(i, ts, vel);
      if (x > 200 && x < 880 && (mejor < 0 || Math.abs(x - 540) < Math.abs(colX(mejor, ts, vel) - 540))) mejor = i;
    }
    if (mejor < 0) continue;
    usadas.push(mejor);
    out.push({i: mejor, ts, x0: colX(mejor, ts, vel), y0: colY(mejor, yc, h, ts)});
  }
  return out;
};
const fueraDe = (plan: {i: number; ts: number}[], nCol: number) => {
  const f: number[] = Array.from({length: nCol}, () => 1e9);
  plan.forEach((p) => (f[p.i] = p.ts));
  return f;
};
// Las bolitas planificadas viajan hasta el hígado y dentro se vuelven verdes (bilis nueva)
const Bajan: React.FC<{t: number; plan: {i: number; ts: number; x0: number; y0: number}[]; hx: number; hy: number}> = ({t, plan, hx, hy}) => (
  <g>
    {plan.map((p, k) => {
      if (t < p.ts) return null;
      const q = prog(t, p.ts, p.ts + 0.85);
      const tx = hx - 150 + (k % 4) * 100 + (k > 3 ? 50 : 0), ty = hy - 40 + (k % 2) * 60;
      const x = lerp(p.x0, tx, ease(q)) + Math.sin(t * 2 + k) * 4 * q, y = lerp(p.y0, ty, easeIn(q) * 0.4 + ease(q) * 0.6);
      return <Bola key={k} x={x} y={y} r={25} verde={prog(q, 0.75, 1)} />;
    })}
  </g>
);

// ── e0 · Gancho: el cuenco desde arriba, los copos cayendo dentro; plátano y arándanos al decir «todos los días» ───
const EscCuenco: React.FC<E> = ({t, d, c}) => {
  const tTodos = c('todos'), tDias = c('días'), tDentro = c('dentro');
  const fruta = [0, 1, 2].map((i) => prog(t, tTodos - 0.1 + i * 0.14, tTodos + 0.32 + i * 0.14));
  const aran = [0, 1, 2, 3, 4].map((i) => prog(t, tDias - 0.05 + i * 0.09, tDias + 0.35 + i * 0.09));
  const empuja = easeIn(prog(t, tDentro, d));
  const z = lerp(1.0, 1.1, prog(t, 0, tDentro)) * lerp(1, 1.9, empuja);
  return (
    <>
      <AvDefs />
      <Cam z={z} fx={540} fy={lerp(1000, 990, empuja)} rot={Math.sin(t * 0.5) * 0.6}>
        <FondoMesa t={t} />
        <Cuenco t={t} x={540} y={1000} fruta={fruta} aran={aran} />
        <CaenCopos t={t} x={540} y={1000} r={300} n={10} vel={0.95} />
      </Cam>
      <VinetaMesa />
      <rect x={-100} y={-100} width={1280} height={2120} fill="#4E0E1F" opacity={prog(t, d - 0.3, d) * 0.85} />
    </>
  );
};

// ── e1 · Golpe: el vaso sanguíneo; las bolitas de colesterol se apagan; los copos pasan por debajo, por fuera ──────
const EscVaso: React.FC<E> = ({t, d, c}) => {
  const tBaja = c('baja'), tFibra = c('fibra'), tNunca = c('nunca');
  const apaga = lerp(0, 9, ease(prog(t, tBaja - 0.05, tBaja + 1.2)));
  const entra = easeOut(prog(t, 0, 0.5));
  return (
    <>
      <AvDefs />
      <FondoSangre t={t} cy={1000} />
      <Cam z={lerp(1.12, 1.0, entra) * lerp(1, 1.05, prog(t, 0.5, d))} fx={540} fy={lerp(1000, 1040, prog(t, tFibra - 0.4, tFibra + 0.6))}>
        <Vaso t={t} y={1000} h={400} vel={120} nCol={14} apaga={apaga} />
        {Array.from({length: 7}, (_, i) => {
          const q = t - tFibra + 0.15;
          if (q < 0) return null;
          const x = -120 + q * 470 - i * 175;
          const toca = Math.sin(Math.PI * clamp((t - tNunca - i * 0.08) / 0.7)) * (i % 2 ? 1 : 0.6);
          const y = 1352 - toca * 46 + Math.sin(t * 2 + i) * 6;
          return x > -150 && x < 1250 ? <Copo key={i} x={x} y={y} s={1.05} r={q * 60 + i * 50} /> : null;
        })}
      </Cam>
    </>
  );
};

// ── e2 · Dato: la olla de avena cocida desde arriba; la cuchara sube y estira un hilo pegajoso que brilla ──────────
const BURBUJAS = Array.from({length: 9}, (_, i) => ({x: (rnd(i, 41) - 0.5) * 460, y: (rnd(i, 42) - 0.5) * 460, f: rnd(i, 43)}));
const COPOS_OLLA = Array.from({length: 38}, (_, i) => {
  const a = rnd(i, 44) * Math.PI * 2, dd = Math.sqrt(rnd(i, 45)) * 290;
  return {x: Math.cos(a) * dd, y: Math.sin(a) * dd, r: rnd(i, 46) * 360};
});
const EscOlla: React.FC<E> = ({t, d, c}) => {
  const tPeg = c('pegajosa'), tCue = c('cueces'), tBeta = c('betaglucano');
  const OX = 540, OY = 1040, C0 = {x: 500, y: 1060};
  const baja = easeOut(prog(t, 0, 0.55));
  const sube = ease(prog(t, tPeg - 0.1, tCue + 0.5));
  const mece = Math.sin(t * 1.3) * 10 * sube;
  const P = {x: lerp(lerp(900, 520, baja), 720, sube) + mece, y: lerp(lerp(1300, 1070, baja), 740, sube) + Math.cos(t * 1.1) * 8 * sube};
  const alto = sube;
  const brilla = prog(t, tBeta - 0.1, tBeta + 0.3);
  const destello = (t - tBeta) * 0.9 % 1;
  const ancho0 = 80, anchoM = lerp(70, 26, alto), ancho1 = 60;
  const mx = (C0.x + P.x) / 2 + 30, my = (C0.y + P.y) / 2 + 40;
  const nx = -(P.y - C0.y), ny = P.x - C0.x, nl = Math.hypot(nx, ny) || 1;
  const ux = nx / nl, uy = ny / nl;
  const hilo = `M${C0.x + ux * ancho0} ${C0.y + uy * ancho0} Q${mx + ux * anchoM} ${my + uy * anchoM} ${P.x + ux * ancho1 * 0.5} ${P.y + uy * ancho1 * 0.5} L${P.x - ux * ancho1 * 0.5} ${P.y - uy * ancho1 * 0.5} Q${mx - ux * anchoM} ${my - uy * anchoM} ${C0.x - ux * ancho0} ${C0.y - uy * ancho0} Z`;
  const z = lerp(1.0, 1.14, ease(prog(t, 0.3, d)));
  return (
    <>
      <AvDefs />
      <Cam z={z} fx={lerp(540, (C0.x + P.x) / 2, 0.5 * sube)} fy={lerp(1010, (C0.y + P.y) / 2 + 60, 0.5 * sube)}>
        <FondoMesa t={t} />
        <g transform={`translate(${OX} ${OY})`}>
          <ellipse cx={30} cy={40} rx={430} ry={420} fill="url(#avSombra)" />
          <rect x={-720} y={-34} width={340} height={68} rx={34} fill="url(#avMetal)" />
          <rect x={-700} y={-16} width={290} height={12} rx={6} fill="#FFFFFF" opacity={0.6} />
          <circle r={392} fill="url(#avMetal)" />
          <circle r={360} fill="url(#avMetalIn)" />
          <circle r={338} fill="url(#avPapilla)" />
          {COPOS_OLLA.map((p, i) => <Copo key={i} x={p.x} y={p.y} r={p.r} s={0.55} o={0.55} />)}
          {[0, 1, 2, 3, 4, 5].map((i) => <ellipse key={i} cx={(rnd(i, 47) - 0.5) * 420} cy={(rnd(i, 48) - 0.5) * 420} rx={70} ry={40} transform={`rotate(${rnd(i, 49) * 180})`} fill="#FFF8E8" opacity={0.35} />)}
          {BURBUJAS.map((b, i) => {
            const q = (t * 0.5 + b.f) % 1;
            return <circle key={i} cx={b.x} cy={b.y} r={6 + q * 20} fill="none" stroke="#FFFBF0" strokeWidth={5} opacity={0.6 * campana(q)} />;
          })}
          <path d="M-330 -120 A350 350 0 0 1 -120 -330" stroke="#FFFFFF" strokeWidth={14} fill="none" strokeLinecap="round" opacity={0.85} />
          <circle cx={C0.x - OX} cy={C0.y - OY} r={lerp(20, 70, sube)} fill="#DCC08C" opacity={0.6 * sube} />
        </g>
        {sube > 0.02 ? (
          <g>
            <path d={hilo} fill="#8A6A3A" opacity={0.18} transform="translate(26 34)" />
            <path d={hilo} fill="url(#avHilo)" />
            <path d={hilo} fill="none" stroke="#D8BB84" strokeWidth={5} opacity={0.7} />
            {brilla > 0 ? <path d={hilo} fill="none" stroke="#FFF6C8" strokeWidth={22} opacity={0.45 * brilla * (0.8 + Math.sin(t * 6) * 0.2)} /> : null}
            {brilla > 0 ? <path d={hilo} fill="#FFF6D8" opacity={0.35 * brilla} /> : null}
            <path d={`M${C0.x + ux * 20} ${C0.y + uy * 20} Q${mx + ux * anchoM * 0.4} ${my + uy * anchoM * 0.4} ${P.x} ${P.y}`} stroke="#FFFFFF" strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.55} />
            {brilla > 0 ? <circle cx={lerp(C0.x, P.x, destello)} cy={lerp(lerp(C0.y, my, destello), lerp(my, P.y, destello), destello)} r={18} fill="#FFFFFF" opacity={0.9 * brilla} /> : null}
          </g>
        ) : null}
        <g transform={`translate(${P.x + alto * 60} ${P.y + alto * 70})`} opacity={0.25 * (1 - alto * 0.5)}>
          <ellipse rx={80} ry={100} transform="rotate(145)" fill="#5A3A1A" />
        </g>
        <g transform={`translate(${P.x} ${P.y}) rotate(${lerp(150, 140, alto)}) scale(${1 + alto * 0.32})`}>
          <rect x={-22} y={-560} width={44} height={470} rx={22} fill="url(#avMadera)" />
          <rect x={-12} y={-540} width={10} height={420} rx={5} fill="#FFFFFF" opacity={0.3} />
          <ellipse rx={78} ry={102} fill="url(#avMadera)" />
          <ellipse cx={0} cy={10} rx={58} ry={78} fill="url(#avPapilla)" />
          <ellipse cx={-26} cy={-40} rx={18} ry={30} fill="#FFFFFF" opacity={0.4} />
        </g>
      </Cam>
      <VinetaMesa />
    </>
  );
};

// ── e3 · Dato: dentro del intestino; los copos llegan por el centro del túnel y se deshacen en un gel espeso ─────────
const EscTunel: React.FC<E> = ({t, d, c}) => {
  const tInt = c('intestino'), tForma = c('forma'), tGel = c('gel');
  const funde = ease(prog(t, tForma - 0.15, tGel + 0.3));
  const rGel = lerp(0, 330, easeOut(prog(t, tForma - 0.1, tGel + 0.45))) + Math.sin(t * 1.6) * 8;
  return (
    <>
      <AvDefs />
      <FondoTunel t={t} vel={lerp(0.55, 0.22, funde)} />
      <Cam z={lerp(1.0, 1.08, prog(t, 0, d))} fx={540} fy={960}>
        {Array.from({length: 11}, (_, i) => {
          const t0 = -0.3 + i * 0.16 + (tInt - 0.41) * 0.3;
          const q = prog(t, t0, t0 + 1.5);
          if (q <= 0) return null;
          const a = rnd(i, 51) * Math.PI * 2, rr = lerp(10, 120 + rnd(i, 52) * 200, easeOut(q));
          const x = 540 + Math.cos(a) * rr * (1 - funde * 0.5), y = 970 + Math.sin(a) * rr * 0.9 * (1 - funde * 0.5);
          return <Copo key={i} x={x} y={y} s={lerp(0.25, 1.5, easeOut(q)) * (1 + funde * 0.4)} r={rnd(i, 53) * 360 + t * 40} o={prog(q, 0, 0.2) * (1 - funde)} />;
        })}
        <Gel t={t} x={540} y={970} r={rGel} o={clamp(funde * 1.4)} />
      </Cam>
    </>
  );
};

// ── e4 · Dato: en el gel se queda pegada la bilis; la bilis rodea la gota de grasa y la deshace ────────────────────
const EscBilis: React.FC<E> = ({t, d, c}) => {
  const tPeg = c('pegada'), tBil = c('bilis'), tDes = c('deshace');
  const sube = ease(prog(t, 0, 0.7));
  const gx = 540, gy = lerp(970, 760, sube), gr = lerp(330, 240, sube);
  const fx = 540, fy = 1250;
  const entraGrasa = easeOut(prog(t, 0.1, 1.0));
  const rompe = ease(prog(t, tDes - 0.05, tDes + 0.5));
  return (
    <>
      <AvDefs />
      <FondoTunel t={t} vel={0.22} cy={lerp(970, 900, sube)} />
      <Cam z={lerp(1.0, 1.05, prog(t, 0, d))} fx={540} fy={lerp(960, 1010, prog(t, tBil, d))}>
        <Gel t={t} x={gx} y={gy} r={gr} />
        {Array.from({length: 6}, (_, i) => {
          const lado = i % 2 ? 1 : -1;
          const x0 = 540 + lado * (620 - i * 25), y0 = 560 + i * 70;
          const a = (i / 6) * Math.PI * 2 + 0.4, tx = gx + Math.cos(a) * gr * 0.42, ty = gy + Math.sin(a) * gr * 0.36;
          const q = ease(prog(t, tPeg - 0.35 + i * 0.06, tPeg + 0.35 + i * 0.06));
          const vaga = lerp(0, 1, prog(t, 0, tPeg));
          const x = lerp(lerp(x0, x0 - lado * 180, vaga), tx + Math.sin(t * 1.4 + i) * 6, q), y = lerp(y0 + Math.sin(t * 1.5 + i) * 20, ty + Math.cos(t * 1.2 + i) * 5, q);
          return <Bilis key={i} x={x} y={y} r={22} o={lerp(1, 0.8, q)} />;
        })}
        <Gel t={t + 3} x={gx} y={gy} r={gr * 0.7} o={0.45} />
        <Grasa x={fx} y={lerp(1700, fy, entraGrasa) + Math.sin(t * 1.3) * 6} r={lerp(130, 0, rompe) * (1 + Math.sin(t * 2) * 0.02)} />
        {rompe > 0 ? Array.from({length: 13}, (_, i) => {
          const a = (i / 13) * Math.PI * 2 + rnd(i, 57) * 0.4, dd = lerp(20, 90 + rnd(i, 58) * 120, easeOut(rompe)) + Math.sin(t * 1.5 + i) * 6;
          return <Grasa key={i} x={fx + Math.cos(a) * dd} y={fy + Math.sin(a) * dd * 0.9} r={lerp(30, 20 + rnd(i, 59) * 16, rompe)} o={clamp(rompe * 3)} />;
        }) : null}
        {Array.from({length: 9}, (_, i) => {
          const q = easeOut(prog(t, tBil - 0.2 + i * 0.05, tBil + 0.5 + i * 0.05));
          if (q <= 0) return null;
          const a = (i / 9) * Math.PI * 2 + t * 0.35;
          const rr = lerp(520, 178, q) + rompe * 110 + Math.sin(t * 2 + i) * 6;
          const ataca = golpe(t, tDes - 0.1 + i * 0.02, 0.4);
          return <Bilis key={i} x={fx + Math.cos(a) * (rr - ataca * 40)} y={fy + Math.sin(a) * (rr - ataca * 40) * 0.92} r={21} o={prog(q, 0, 0.3)} />;
        })}
      </Cam>
    </>
  );
};

// ── e5 · Dato: el hígado arriba, la franja del intestino abajo y el bucle de la bilis que da la vuelta ─────────────
const BUCLE: Bucle = {cx: 540, cy: 1000, rx: 235, ry: 360};
const EscBucle: React.FC<E> = ({t, d, c}) => {
  const tReg = c('regresa'), tHig = c('hígado'), tRec = c('recicle');
  const entra = easeOut(prog(t, 0, 0.6));
  const vuelta = ease(prog(t, tReg - 0.15, tHig + 0.9));
  const pulso = golpe(t, tHig + 0.05, 0.5) + golpe(t, tRec + 0.1, 0.4) * 0.5;
  return (
    <>
      <AvDefs />
      <FondoSangre t={t} cy={900} />
      <Cam z={lerp(1.1, 1.0, entra) * lerp(1, 1.03, prog(t, 0.6, d))} fx={540} fy={lerp(820, 905, entra)}>
        <Franja t={t} y={1360} />
        <TuboBucle t={t} b={BUCLE} />
        {Array.from({length: 10}, (_, i) => {
          const u = i / 10 + 0.04 + t * 0.05 + vuelta;
          const p = enBucle(BUCLE, u % 1);
          return <Bilis key={i} x={p.x} y={p.y} r={20} />;
        })}
        <Higado t={t} x={540} y={650} pulso={pulso} />
      </Cam>
    </>
  );
};

// ── e6 · Giro: el gel atrapa las cuentas en la franja y se van del plano; el hígado late y fabrica bilis nueva ──────
const EscSale: React.FC<E> = ({t, d, c}) => {
  const tGel = c('gel'), tSale = c('sale'), tFab = c('fabricar'), tNueva = c('nueva');
  const gelK = easeOut(prog(t, tGel - 0.25, tGel + 0.25));
  const va = easeIn(prog(t, tSale, tSale + 1.3));
  const gx = lerp(540, 1500, va), gy = 1360;
  const pulso = Math.max(golpe(t, tFab, 0.5), golpe(t, tFab + 0.55, 0.45) * 0.7, golpe(t, tNueva, 0.4) * 0.6);
  return (
    <>
      <AvDefs />
      <FondoSangre t={t + 4.5} cy={900} />
      <Cam z={1.03 + prog(t, 0, d) * 0.03} fx={540} fy={905}>
        <Franja t={t + 4.5} y={1360} />
        <TuboBucle t={t + 4.5} b={BUCLE} vacioDer={va} />
        <Gel t={t} x={gx} y={gy} r={lerp(0, 165, gelK)} o={gelK} />
        {Array.from({length: 10}, (_, i) => {
          const u0 = (i / 10 + 0.04 + 4.54 * 0.05 + 1) % 1;
          if (u0 < 0.5) {
            const k = ease(prog(t, 0, tGel + 0.35));
            const destino = 0.47 + (i % 4) * 0.02;
            const u = lerp(u0, destino, k);
            const p = enBucle(BUCLE, u);
            const pega = prog(t, tGel - 0.1, tGel + 0.4);
            const x = lerp(p.x, gx - 60 + (i % 4) * 40, pega), y = lerp(p.y, gy - 30 + (i % 3) * 30, pega);
            return <Bilis key={i} x={x} y={y} r={20} />;
          }
          const u = Math.min(1.02, u0 + ease(prog(t, 0, tSale + 0.6)) * (1.02 - u0));
          const p = enBucle(BUCLE, u);
          return <Bilis key={i} x={p.x} y={p.y} r={20} o={1 - prog(u, 0.97, 1.02)} />;
        })}
        {Array.from({length: 7}, (_, i) => {
          const q = prog(t, tFab + 0.05 + i * 0.15, tFab + 1.1 + i * 0.15);
          if (q <= 0) return null;
          const p = enBucle(BUCLE, lerp(0.0, 0.34 - i * 0.045, easeOut(q)));
          return <Bilis key={i} x={p.x} y={p.y} r={lerp(6, 20, easeOut(q))} o={prog(q, 0, 0.25)} />;
        })}
        <Higado t={t + 4.5} x={540} y={650} pulso={pulso} />
      </Cam>
    </>
  );
};

// ── e7 · Dato: la cámara sube; el vaso queda encima del hígado; bajan bolitas amarillas y dentro se vuelven verdes ──
const V7 = {y: 600, h: 250, vel: 95, n: 10};
const EscFabrica: React.FC<E> = ({t, d, c}) => {
  const tCol = c('colesterol'), tSan = c('sangre');
  const plan = planBajada(tCol - 0.1, 6, 0.2, V7.vel, V7.y, V7.h, V7.n);
  const sube = ease(prog(t, 0, 0.95));
  const HY = 1190;
  const pulso = Math.max(...plan.map((p) => golpe(t, p.ts + 0.85, 0.35))) * 0.6;
  return (
    <>
      <AvDefs />
      <FondoSangre t={t} cy={lerp(1500, 960, sube) - 0} />
      <Cam z={lerp(1.0, 1.04, prog(t, 0, d))} fx={540} fy={lerp(1500, 960, sube) + golpe(t, tSan, 0.6) * 6}>
        <Vaso t={t} y={V7.y} h={V7.h} vel={V7.vel} nCol={V7.n} fuera={fueraDe(plan, V7.n)} />
        <Higado t={t} x={540} y={HY} pulso={pulso} />
        <Bajan t={t} plan={plan} hx={540} hy={HY} />
      </Cam>
    </>
  );
};

// ── e8 · Dato: los tazones de la semana van apareciendo sobre la mesa; «3 g de fibra al día»; inserto del vaso ─────
const TAZAS = [{x: 200, y: 820}, {x: 427, y: 820}, {x: 653, y: 820}, {x: 880, y: 820}, {x: 313, y: 1045}, {x: 540, y: 1045}, {x: 767, y: 1045}];
const EscSemana: React.FC<E> = ({t, d, c}) => {
  const tTres = c('tres'), tTaz = c('tazón'), tEns = c('ensayos'), tBaja = c('baja'), tSem = c('semanas');
  const rot = prog(t, tTres - 0.1, tTres + 0.4);
  const ins = prog(t, tBaja - 0.25, tBaja + 0.35);
  const apaga = lerp(1, 7, ease(prog(t, tBaja, tSem + 0.4)));
  return (
    <>
      <AvDefs />
      <Cam z={lerp(1.0, 1.08, ease(prog(t, 0, d)))} fx={lerp(560, 520, ease(prog(t, 0, d)))} fy={lerp(950, 1010, ease(prog(t, 0, d)))} rot={Math.sin(t * 0.4) * 0.8}>
        <FondoMesa t={t} />
        {TAZAS.map((p, i) => {
          const t0 = 0.15 + i * (tTaz + 0.6) / 7;
          const q = easeOut(prog(t, t0, t0 + 0.45));
          if (q <= 0) return null;
          const late = golpe(t, tTaz + i * 0.07, 0.4) * 0.05;
          return (
            <g key={i} opacity={q}>
              <g transform={`rotate(${Math.sin(t * 0.9 + i * 1.3) * 5} ${p.x} ${p.y})`}><Cuenco t={t + i} x={p.x + Math.sin(t * 0.7 + i) * 4} y={p.y - (1 - q) * 30 + Math.cos(t * 0.8 + i) * 4} s={0.31 * lerp(0.9, 1, q) * (1 + late + Math.sin(t * 1.6 + i * 0.9) * 0.015)} /></g>
            </g>
          );
        })}
      </Cam>
      <VinetaMesa />
      {rot > 0 ? (
        <g opacity={rot} transform={`translate(540 ${lerp(540, 520, easeOut(rot))})`}>
          <rect x={-330} y={-72} width={660} height={110} rx={55} fill="#FFF9EF" opacity={0.92} />
          <Txt x={0} y={8} s={64} c={TINTA}>3 g de fibra al día</Txt>
        </g>
      ) : null}
      <g transform="translate(540 618) scale(0.9)"><Fuente x={0} y={0} texto="Whitehead et al., Am J Clin Nutr, 2014" k={prog(t, tEns - 0.1, tEns + 0.3)} /></g>
      <Inserto t={t} x={540} y={1340} r={195} k={ins} apaga={apaga} />
    </>
  );
};

// ── e9 · Giro: plano resumen; vaso arriba, copos por debajo sin entrar, el hígado toma las bolitas amarillas ─────────
const V9 = {y: 570, h: 210, vel: 100, n: 7};
const EscResumen: React.FC<E> = ({t, d, c}) => {
  const tAv = c('avena'), tLim = c('limpia'), tHig = c('hígado');
  const plan = planBajada(tHig - 0.15, 5, 0.17, V9.vel, V9.y, V9.h, V9.n);
  const HY = 1210;
  const pulso = Math.max(...plan.map((p) => golpe(t, p.ts + 0.85, 0.35))) * 0.6;
  return (
    <>
      <AvDefs />
      <FondoSangre t={t} cy={900} />
      <Cam z={lerp(1.1, 1.0, easeOut(prog(t, 0, 1.2)))} fx={540} fy={lerp(900, 920, prog(t, 0, d))}>
        <Vaso t={t} y={V9.y} h={V9.h} vel={V9.vel} nCol={V9.n} apaga={2} fuera={fueraDe(plan, V9.n)} nGlob={9} />
        {Array.from({length: 7}, (_, i) => {
          const q = t - tAv + 0.6;
          const x = -150 + q * 330 - i * 170;
          const toca = Math.sin(Math.PI * clamp((t - tLim - i * 0.1) / 0.6)) * 26;
          return x > -150 && x < 1250 ? <Copo key={i} x={x} y={815 - toca + Math.sin(t * 2 + i) * 5} s={0.95} r={q * 50 + i * 60} /> : null;
        })}
        <Higado t={t} x={540} y={HY} s={0.98} pulso={pulso} />
        <Bajan t={t} plan={plan} hx={540} hy={HY} />
      </Cam>
    </>
  );
};

// ── e10 · Puente a Caluru: el cuenco pequeño arriba y el móvil con el plan de la semana lleno desde el primer instante ─
const IconoCuenco: React.FC = () => <g transform="scale(0.17)"><Cuenco x={0} y={0} sombra={false} /></g>;
const IconoPlato: React.FC<{c1: string; c2: string}> = ({c1, c2}) => (
  <g>
    <circle r={56} fill="#FFFFFF" /><circle r={44} fill="#F2ECE2" />
    <ellipse cx={-10} cy={-4} rx={26} ry={18} fill={c1} /><ellipse cx={16} cy={12} rx={18} ry={13} fill={c2} />
  </g>
);
const EscCaluru: React.FC<E> = ({t, d, c}) => {
  const tPlan = c('plan'), tCal = c('Caluru'), tSem = c('semana');
  const entra = easeOut(prog(t, -0.25, 0.3));
  return (
    <>
      <AvDefs />
      <Cam z={lerp(1.0, 1.04, prog(t, 0, d))} fx={540} fy={980}>
        <FondoMesa t={t} />
        <Cuenco t={t} x={540 + Math.sin(t * 0.8) * 6} y={505} s={0.25} />
        <Movil id="avPlan" x={540} y={1065} s={0.8} r={Math.sin(t * 0.7) * 1.2} entra={entra} seccion="Semana" latido={golpe(t, tCal, 0.5)} brillo={golpe(t, tSem, 0.6)}>
          <PantallaPlan t={t} tDias={0} tFilas={0.05} hoy={2} destaca={0} tDestaca={tPlan}
            filas={[
              {titulo: 'Avena con plátano', sub: 'y arándanos · desayuno', icono: <IconoCuenco />},
              {titulo: 'Lentejas guisadas', sub: 'comida', icono: <IconoPlato c1="#9A6A3A" c2="#E07A3A" />},
              {titulo: 'Pescado al horno', sub: 'cena', icono: <IconoPlato c1="#F3E6D0" c2="#7DBA5A" />},
              {titulo: 'Avena con manzana', sub: 'desayuno · jueves', icono: <IconoCuenco />},
            ]} />
        </Movil>
      </Cam>
      <VinetaMesa />
    </>
  );
};

// ── e11 · CTA: «APP» grande en el comentario desde el primer cuadro; Calu (solo aquí) y la tarjeta de Caluru ────────
const EscCTA: React.FC<E> = ({t, d, c, f}) => {
  const tCom = c('comenta'), tEnv = c('envío');
  const vuelve = ease(prog(t, d - 0.45, d - 0.05));
  const saluda = Math.sin(t * 5) * 30;
  return (
    <>
      <AvDefs />
      <Cam z={lerp(1.0, 1.03, prog(t, 0, d))} fx={540} fy={960}>
        <FondoMesa t={t} />
      </Cam>
      <VinetaMesa />
      <ComentarioAPP t={t + 0.5} tCom={tCom + 0.5} tApp={-1} tEnv={tEnv + 0.5} x={540} y={610} s={1.02} tema="claro" cola tarjeta={false} avatar={<g transform="scale(0.19)"><Cuenco x={0} y={0} sombra={false} /></g>} />
      <TarjetaCaluru t={t} t0={tEnv} x={640} y={1000} desde="abajo" sub="enlace enviado ✓" />
      <g transform="translate(250 1560) scale(0.6)">
        <CaluCuerpo frame={f} manoD={{x: 200 + saluda * 0.4, y: -880 + Math.abs(saluda) * 0.3}} mira={{x: 6, y: -6}} boca="sonrisa" />
      </g>
      {vuelve > 0 ? (
        <g opacity={vuelve}>
          <Cam z={1.0} fx={540} fy={960}>
            <FondoMesa t={t} />
            <Cuenco t={t} x={540} y={1000} fruta={[0, 0, 0]} aran={[0, 0, 0, 0, 0]} />
            <CaenCopos t={t} x={540} y={1000} r={300} n={10} vel={0.95} />
          </Cam>
          <VinetaMesa />
        </g>
      ) : null}
    </>
  );
};

export const tramos: Tramo[] = [
  {de: 0, a: 0, C: EscCuenco}, {de: 1, a: 1, C: EscVaso}, {de: 2, a: 2, C: EscOlla}, {de: 3, a: 3, C: EscTunel},
  {de: 4, a: 4, C: EscBilis}, {de: 5, a: 5, C: EscBucle}, {de: 6, a: 6, C: EscSale}, {de: 7, a: 7, C: EscFabrica},
  {de: 8, a: 8, C: EscSemana}, {de: 9, a: 9, C: EscResumen}, {de: 10, a: 10, C: EscCaluru}, {de: 11, a: 11, C: EscCTA},
];
