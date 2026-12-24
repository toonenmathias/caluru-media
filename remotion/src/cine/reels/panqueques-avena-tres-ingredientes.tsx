import React from 'react';
import {Cam, Txt, Fuente, E, P, Tramo, back, clamp, ease, easeIn, easeOut, golpe, lerp, prog, rnd} from '../base';
import {LuzDefs, Vol, G, Sombra, Vaho, Vin, Cara, Boca, blob, Rot} from '../luz';
import {Movil, PantallaCocina, ComentarioAPP} from '../kit';

// Panqueques de tres ingredientes: un casting de cocina. Paleta: verde agua, crema, mantequilla, canela y rojo tomate.
const TIN = '#2A1710';
const ROJO = '#E0442E';
const VERDE = '#2FA35E';

const MisDefs: React.FC = () => (
  <defs>
    <linearGradient id="pqPlat" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFF09A" /><stop offset="0.45" stopColor="#FFD43B" /><stop offset="1" stopColor="#E3A126" /></linearGradient>
    <linearGradient id="pqVerdeP" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#D6E57A" /><stop offset="1" stopColor="#86AE36" /></linearGradient>
    <G id="pqHuevo" cx="38%" cy="30%" c={[[0, '#FFFFFF'], [0.5, '#FBEEDC'], [1, '#D9B48A']]} />
    <G id="pqYema" cx="38%" cy="32%" c={[[0, '#FFF0A0'], [0.45, '#FFC21F'], [1, '#E5860A']]} />
    <G id="pqClara" cx="45%" cy="40%" c={[[0, '#FFFFFF'], [0.8, '#FAF6EE'], [1, '#E9E0CF']]} />
    <G id="pqCopo" cx="38%" cy="30%" c={[[0, '#FBEBC4'], [0.55, '#E6C487'], [1, '#B88A4C']]} />
    <G id="pqMasa" cx="45%" cy="40%" c={[[0, '#FFF3C2'], [0.6, '#F8D67E'], [1, '#E8B451']]} />
    <G id="pqDorado" cx="45%" cy="40%" c={[[0, '#F9D47E'], [0.55, '#E9A94A'], [0.9, '#C67A2C'], [1, '#9A5518']]} />
    <G id="pqSarten" cx="42%" cy="38%" c={[[0, '#55595F'], [0.6, '#26292D'], [0.92, '#121315'], [1, '#3A3D42']]} />
    <G id="pqPulpa" cx="50%" cy="45%" r="70%" c={[[0, '#FFF8DC'], [0.55, '#F7E7B0'], [1, '#C9A65A']]} />
    <G id="pqPulpaV" cx="50%" cy="45%" r="70%" c={[[0, '#F4F6D8'], [0.6, '#DDE6A8'], [1, '#97A95A']]} />
    <G id="pqAlmidon" cx="36%" cy="30%" c={[[0, '#F4F4F0'], [0.5, '#BFC2C4'], [1, '#7C8288']]} />
    <G id="pqHalo" cx="50%" cy="50%" r="50%" c={[[0, '#FFF7D6', 0.75], [0.5, '#FFE9A8', 0.3], [1, '#FFE9A8', 0]]} />
    <G id="pqLlama" cx="50%" cy="50%" r="50%" c={[[0, '#E8F6FF', 1], [0.4, '#58B4FF', 0.9], [0.8, '#1E5BD8', 0.4], [1, '#1E5BD8', 0]]} />
    <linearGradient id="pqPared" x1="0" y1="0" x2="0.35" y2="1"><stop offset="0" stopColor="#1C514E" /><stop offset="0.45" stopColor="#3E9C90" /><stop offset="1" stopColor="#2A766E" /></linearGradient>
    <linearGradient id="pqParedC" x1="0" y1="0" x2="0.35" y2="1"><stop offset="0" stopColor="#3B5E4E" /><stop offset="0.45" stopColor="#7FBFA6" /><stop offset="1" stopColor="#E9C78E" /></linearGradient>
    <linearGradient id="pqEnci" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1F5753" /><stop offset="0.4" stopColor="#4FAE9F" /><stop offset="1" stopColor="#2E7E74" /></linearGradient>
    <linearGradient id="pqMad" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#E2A86A" /><stop offset="0.4" stopColor="#C07C40" /><stop offset="1" stopColor="#7E4A22" /></linearGradient>
    <linearGradient id="pqMantel" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#FFF8E8" /><stop offset="1" stopColor="#EED9B4" /></linearGradient>
    <linearGradient id="pqRayo" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#FFF4D0" stopOpacity="0.55" /><stop offset="1" stopColor="#FFF4D0" stopOpacity="0" /></linearGradient>
    <linearGradient id="pqVidrio" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#E8FFFA" stopOpacity="0.45" /><stop offset="0.25" stopColor="#E8FFFA" stopOpacity="0.08" /><stop offset="0.8" stopColor="#E8FFFA" stopOpacity="0.12" /><stop offset="1" stopColor="#E8FFFA" stopOpacity="0.4" /></linearGradient>
    <linearGradient id="pqBase" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#E9EEF0" /><stop offset="0.5" stopColor="#B9C3C8" /><stop offset="1" stopColor="#6E7A80" /></linearGradient>
    <linearGradient id="pqEstufa" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#14282A" /><stop offset="0.5" stopColor="#1E3638" /><stop offset="1" stopColor="#0C1718" /></linearGradient>
    <linearGradient id="pqCrema" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#F3E2BF" /><stop offset="0.5" stopColor="#FFF4DC" /><stop offset="1" stopColor="#F6D9A6" /></linearGradient>
    <linearGradient id="pqVelo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#06110F" stopOpacity="1" /><stop offset="1" stopColor="#06110F" stopOpacity="0" /></linearGradient>
    <Vol id="pqVPiel" b={14} s="#94600C" so={0.5} lo={0.6} e={0.55} ex={30} />
    <Vol id="pqVHuevo" b={18} s="#9E7650" so={0.45} lo={0.6} e={0.6} ex={34} />
    <Vol id="pqVCopo" b={5} s="#7A5020" so={0.5} lo={0.5} e={0.3} tex={['0.09', 2.5]} />
    <Vol id="pqVPanq" b={12} s="#7A3A10" so={0.5} lo={0.45} e={0.35} ex={26} tex={['0.05', 3]} />
    <Vol id="pqVMetal" b={10} s="#000000" so={0.55} lo={0.35} e={0.9} ex={40} />
    <Vol id="pqVPer" b={10} s="#7A4426" so={0.45} lo={0.5} e={0.35} ex={28} />
  </defs>
);

// ═════════════ piezas ═════════════
const bz = (a: number, b: number, c: number, d: number, u: number) => (1 - u) ** 3 * a + 3 * (1 - u) ** 2 * u * b + 3 * (1 - u) * u * u * c + u ** 3 * d;
const BAN = 'M-200 -50 C-160 110 160 110 200 -50 C150 10 -150 10 -200 -50 Z';
const banPt = (u: number, v: number): P => {
  const xt = bz(-200, -150, 150, 200, u), yt = bz(-50, 10, 10, -50, u), xb = bz(-200, -160, 160, 200, u), yb = bz(-50, 110, 110, -50, u);
  return {x: lerp(xt, xb, v), y: lerp(yt, yb, v)};
};

// Plátano con pecas: pecas 0→1 (cuántas), verde 0→1, corona de oro
type PlatP = {t: number; x: number; y: number; s?: number; r?: number; boca?: Boca; mx?: number; my?: number; pecas?: number; verde?: number; sq?: number; corona?: number; brillo?: number; cara?: boolean; lengua?: number; brazos?: number; saluda?: number};
const Platano: React.FC<PlatP> = ({t, x, y, s = 1, r = 0, boca = 'feliz', mx = 0, my = 0, pecas = 1, verde = 0, sq = 0, corona = 0, brillo = 0, cara = true, lengua = 0, brazos, saluda = 0}) => {
  const n = Math.floor(clamp(pecas) * 24);
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s * (1 + sq * 0.12)} ${s * (1 - sq * 0.12)})`}>
      {brillo > 0 ? <ellipse cx={0} cy={20} rx={300} ry={200} fill="url(#pqHalo)" opacity={brillo} /> : null}
      {brazos !== undefined ? [-1, 1].map((l) => {
        const up = l > 0 && saluda > 0 ? 1 : brazos, ola = l > 0 ? Math.sin(t * 14) * 16 * saluda : 0;
        const hx = l * lerp(150, 112, clamp(up)) + ola, hy = lerp(80, -60, up);
        return <g key={l}><path d={`M${l * 90} 46 Q${l * 140} 60 ${hx} ${hy}`} stroke="#E3A126" strokeWidth={16} fill="none" strokeLinecap="round" /><circle cx={hx} cy={hy} r={17} fill="#FFE07A" stroke="#C88A1A" strokeWidth={4} /></g>;
      }) : null}
      <g filter="url(#pqVPiel)">
        <path d={BAN} fill="url(#pqPlat)" />
        {verde > 0 ? <path d={BAN} fill="url(#pqVerdeP)" opacity={verde} /> : null}
        {Array.from({length: n}, (_, i) => {
          const p = banPt(0.08 + rnd(i, 7) * 0.84, 0.18 + rnd(i, 8) * 0.68);
          if (Math.abs(p.x) < 70 && p.y > 0 && p.y < 60) return null;
          return <ellipse key={i} cx={p.x} cy={p.y} rx={5 + rnd(i, 9) * 9} ry={4 + rnd(i, 10) * 6} fill={i % 3 ? '#6B3D14' : '#8A5220'} opacity={0.85} />;
        })}
        <path d="M188 -44 L214 -92 L232 -84 L208 -36 Z" fill="#7C8A3A" />
        <circle cx={-198} cy={-48} r={11} fill="#3A2410" />
      </g>
      <path d="M-168 -26 C-120 36 120 36 168 -26" stroke="#FFF8CC" strokeWidth={7} fill="none" opacity={0.55} strokeLinecap="round" />
      {cara ? <Cara t={t} x={0} y={16} s={0.36} mx={mx} my={my} boca={boca} /> : null}
      {lengua > 0 ? <path d={`M-8 ${48} Q0 ${48 + 26 * lengua} 10 ${48}`} fill="#E8606A" stroke={TIN} strokeWidth={3} /> : null}
      {corona > 0 ? (
        <g transform={`translate(0 ${4 - 8 * corona}) scale(${back(corona)})`}>
          <path d="M-46 -6 L-52 -52 L-24 -28 L0 -62 L24 -28 L52 -52 L46 -6 Z" fill="#FFC928" stroke={TIN} strokeWidth={4} strokeLinejoin="round" />
          {[-30, 0, 30].map((xx) => <circle key={xx} cx={xx} cy={-14} r={6} fill="#7A3E12" />)}
        </g>
      ) : null}
    </g>
  );
};

// Huevo entero de pie (base en y), con bracitos opcionales y grieta
const HUEVO = 'M0 -230 C58 -230 92 -140 92 -80 C92 -24 52 0 0 0 C-52 0 -92 -24 -92 -80 C-92 -140 -58 -230 0 -230 Z';
const Huevo: React.FC<{t: number; x: number; y: number; s?: number; r?: number; boca?: Boca; mx?: number; my?: number; grieta?: number; brazos?: number; sq?: number}> = ({t, x, y, s = 1, r = 0, boca = 'feliz', mx = 0, my = 0, grieta = 0, brazos = -1, sq = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s * (1 + sq * 0.1)} ${s * (1 - sq * 0.1)})`}>
    {brazos >= 0 ? [-1, 1].map((l) => {
      const hx = l * lerp(118, 112, brazos), hy = lerp(-50, -170, brazos);
      return <g key={l}><path d={`M${l * 84} -90 Q${l * 120} -80 ${hx} ${hy}`} stroke="#F1DCC0" strokeWidth={14} fill="none" strokeLinecap="round" /><circle cx={hx} cy={hy} r={14} fill="#FBEEDC" stroke="#C9A57C" strokeWidth={3} /></g>;
    }) : null}
    <g filter="url(#pqVHuevo)"><path d={HUEVO} fill="url(#pqHuevo)" /></g>
    {grieta > 0 ? <path d="M-90 -96 L-56 -112 L-30 -84 L0 -116 L28 -86 L58 -114 L90 -96" stroke={TIN} strokeWidth={6} fill="none" strokeLinejoin="round" strokeDasharray="300" strokeDashoffset={300 * (1 - grieta)} /> : null}
    <Cara t={t + x * 0.003} x={0} y={-84} s={0.42} mx={mx} my={my} boca={boca} />
  </g>
);

// Yema con su clara (vista de arriba)
const Yema: React.FC<{t: number; x: number; y: number; s?: number; boca?: Boca; mx?: number; semilla?: number; pulgar?: number}> = ({t, x, y, s = 1, boca = 'feliz', mx = 0, semilla = 3, pulgar = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <g filter="url(#pqVHuevo)"><path d={blob(120, 9, semilla, 0.3)} fill="url(#pqClara)" opacity={0.95} /><circle cx={6} cy={-4} r={62} fill="url(#pqYema)" /></g>
    {pulgar > 0 ? <g transform={`translate(76 ${-10 - 20 * pulgar}) rotate(${-20 + 20 * pulgar})`}><rect x={-12} y={-8} width={34} height={30} rx={12} fill="#FFC21F" stroke="#C57A0A" strokeWidth={3} /><rect x={-6} y={-36} width={14} height={34} rx={7} fill="#FFC21F" stroke="#C57A0A" strokeWidth={3} /></g> : null}
    <Cara t={t + semilla} x={6} y={-14} s={0.3} mx={mx} boca={boca} />
  </g>
);

// Copo de avena
const Copo: React.FC<{t: number; x: number; y: number; s?: number; r?: number; i: number; cara?: boolean; boca?: Boca; mx?: number; my?: number; o?: number}> = ({t, x, y, s = 1, r = 0, i, cara = false, boca = 'feliz', mx = 0, my = 0, o = 1}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} opacity={o}>
    <path d={blob(40, 7, i + 2, 0.35)} transform="scale(1.25 0.95)" fill="url(#pqCopo)" />
    <path d="M-30 -6 Q0 -14 30 -4 M-26 12 Q0 6 26 14" stroke="#B98A4E" strokeWidth={3} fill="none" opacity={0.6} />
    {cara ? <Cara t={t + i * 0.37} x={0} y={-8} s={0.2} mx={mx} my={my} boca={boca} sep={70} /> : null}
  </g>
);

// Montón de avena con algunos copos con carita
const Monton: React.FC<{t: number; x: number; y: number; s?: number; boca?: Boca; mx?: number; my?: number; nervio?: number; sq?: number}> = ({t, x, y, s = 1, boca = 'feliz', mx = 0, my = 0, nervio = 1, sq = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s * (1 + sq * 0.1)} ${s * (1 - sq * 0.1)})`}>
    <g filter="url(#pqVCopo)">
      {Array.from({length: 22}, (_, i) => {
        const fila = i < 8 ? 0 : i < 14 ? 1 : i < 19 ? 2 : 3, k = [8, 6, 5, 3][fila], j = i - [0, 8, 14, 19][fila];
        const xx = (j - (k - 1) / 2) * 52 + (fila % 2) * 8, yy = -fila * 38;
        return <Copo key={i} t={t} i={i} x={xx + Math.sin(t * 9 * nervio + i) * 2.5 * nervio} y={yy} s={0.75} r={rnd(i, 5) * 60 - 30} />;
      })}
    </g>
    <Copo t={t} i={30} x={-80} y={-60 + Math.sin(t * 7) * 3 * nervio} s={1.25} r={-8} cara boca={boca} mx={mx} my={my} />
    <Copo t={t} i={31} x={20} y={-120 + Math.sin(t * 8 + 1) * 3 * nervio} s={1.4} r={6} cara boca={boca} mx={mx} my={my} />
    <Copo t={t} i={32} x={110} y={-50 + Math.sin(t * 7.5 + 2) * 3 * nervio} s={1.2} r={10} cara boca={boca} mx={mx} my={my} />
  </g>
);

// Silla de casting con cartel colgado. tacha: X roja que se dibuja · ok: tic verde · children: quién se sienta
const Silla: React.FC<{x: number; y: number; s?: number; r?: number; cartel: string; tacha?: number; ok?: number; luz?: number; children?: React.ReactNode}> = ({x, y, s = 1, r = 0, cartel, tacha = 0, ok = 0, luz = 0, children}) => {
  const w = cartel.length * 31 + 50;
  const col = ok > 0.5 ? '#3FBF77' : '#F4E6C8';
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
      <g filter="url(#pqVPer)">
        <path d="M-110 170 L100 10 M110 170 L-100 10" stroke="#8A5228" strokeWidth={18} strokeLinecap="round" />
        <rect x={-120} y={-10} width={240} height={30} rx={8} fill="#A8683A" />
        <rect x={-130} y={-170} width={18} height={180} rx={6} fill="#A8683A" /><rect x={112} y={-170} width={18} height={180} rx={6} fill="#A8683A" />
        <rect x={-114} y={-150} width={228} height={86} rx={10} fill={ROJO} />
        <rect x={-110} y={-6} width={220} height={22} rx={6} fill="#C8392A" />
      </g>
      {luz > 0 ? <rect x={-w / 2 - 20} y={-322} width={w + 40} height={124} rx={34} fill="#B6FFCF" opacity={luz * 0.6} /> : null}
      <path d={`M-60 -168 L${-w / 2 + 30} -236 M60 -168 L${w / 2 - 30} -236`} stroke="#6B4A2A" strokeWidth={4} />
      <g transform={`rotate(${Math.sin(x * 0.01) * 2})`}>
        <rect x={-w / 2} y={-304} width={w} height={86} rx={18} fill={col} stroke={TIN} strokeWidth={6} />
        <Txt x={0} y={-244} s={48} c={ok > 0.5 ? '#fff' : TIN}>{cartel}</Txt>
        {tacha > 0 ? <g stroke={ROJO} strokeWidth={16} strokeLinecap="round" opacity={1 - clamp(ok * 2)}>
          <path d={`M${-w / 2 + 6} -300 L${w / 2 - 6} -222`} strokeDasharray="600" strokeDashoffset={600 * (1 - clamp(tacha * 2))} />
          <path d={`M${w / 2 - 6} -300 L${-w / 2 + 6} -222`} strokeDasharray="600" strokeDashoffset={600 * (1 - clamp(tacha * 2 - 1))} />
        </g> : null}
        {ok > 0 ? <g transform={`translate(${w / 2 + 6} -300) scale(${back(ok)})`}><circle r={36} fill={VERDE} stroke={TIN} strokeWidth={5} /><path d="M-16 0 L-4 13 L18 -12" stroke="#fff" strokeWidth={9} fill="none" strokeLinecap="round" strokeLinejoin="round" /></g> : null}
      </g>
      {children}
    </g>
  );
};

// Licuadora de perfil: base en y=0, jarra de y=-620 a 0. dentro: lo que hay dentro (recortado)
const JARRA = 'M-180 -600 L180 -600 L132 -20 L-132 -20 Z';
const Licuadora: React.FC<{id: string; t: number; x: number; y: number; s?: number; r?: number; gira?: number; on?: number; tapa?: boolean; children?: React.ReactNode}> = ({id, t, x, y, s = 1, r = 0, gira = 0, on = 0, tapa = true, children}) => {
  const a = t * 46 * gira, cx = Math.cos(a), sx = Math.cos(a + 1.6);
  return (
    <g transform={`translate(${x} ${y + (gira > 0 ? Math.sin(t * 70) * 3 * gira : 0)}) rotate(${r}) scale(${s})`}>
      <Sombra x={0} y={230} rx={260} ry={34} />
      <clipPath id={`pqJar${id}`}><path d={JARRA} /></clipPath>
      <path d={JARRA} fill="#DDF3EE" opacity={0.28} />
      <g clipPath={`url(#pqJar${id})`}>{children}</g>
      <g stroke="#9CC9C1" strokeWidth={3} opacity={0.8}>{[-460, -340, -220].map((yy) => <path key={yy} d={`M${-150 - (yy + 600) * -0.04} ${yy} h40`} />)}</g>
      <path d={JARRA} fill="url(#pqVidrio)" stroke="#CFEDE7" strokeWidth={8} strokeLinejoin="round" />
      <path d="M-150 -560 L-110 -60" stroke="#fff" strokeWidth={14} opacity={0.35} strokeLinecap="round" />
      <path d="M176 -520 C270 -520 270 -170 148 -150" stroke="#BFE3DC" strokeWidth={26} fill="none" opacity={0.75} strokeLinecap="round" />
      <g transform="translate(0 -46)">
        <rect x={-10} y={-10} width={20} height={36} fill="#8C979C" />
        <path d={`M0 0 L${120 * cx} -14 L${110 * cx} 6 Z`} fill="#E8EEF0" stroke="#7C878C" strokeWidth={3} />
        <path d={`M0 0 L${-120 * sx} -18 L${-104 * sx} 4 Z`} fill="#F4F8FA" stroke="#7C878C" strokeWidth={3} />
        <circle r={14} fill="#AAB4B8" />
      </g>
      {tapa ? <g filter="url(#pqVMetal)"><rect x={-196} y={-640} width={392} height={50} rx={18} fill="#3C4448" /><rect x={-46} y={-672} width={92} height={40} rx={12} fill="#2A3034" /></g> : null}
      <g filter="url(#pqVMetal)">
        <path d="M-150 -20 L150 -20 L176 220 L-176 220 Z" fill="url(#pqBase)" />
      </g>
      <circle cx={0} cy={110} r={40} fill={on > 0 ? '#5BE08A' : '#7C878C'} stroke="#2A3034" strokeWidth={6} />
      {on > 0 ? <circle cx={0} cy={110} r={40 + golpe(t, 0, 1) * 0} fill="#B9FFD2" opacity={0.35 * on} /> : null}
    </g>
  );
};

// Mano de dibujo (manga desde fuera): x,y = palma; r = giro; agarra = dedos cerrados
const Mano: React.FC<{x: number; y: number; s?: number; r?: number; agarra?: number; manga?: string}> = ({x, y, s = 1, r = 0, agarra = 1, manga = '#4F7FB8'}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <g filter="url(#pqVPer)">
      <rect x={30} y={-56} width={520} height={112} rx={44} fill={manga} />
      <rect x={10} y={-62} width={60} height={124} rx={24} fill="#EAF0F8" />
      <ellipse cx={-30} cy={0} rx={74} ry={60} fill="#F2B894" />
      {[0, 1, 2, 3].map((i) => <rect key={i} x={-100 + agarra * 30} y={-50 + i * 28} width={lerp(90, 46, agarra)} height={26} rx={13} fill="#EBA984" />)}
      <rect x={-60} y={-88} width={70} height={32} rx={16} fill="#EBA984" transform={`rotate(${lerp(-20, 20, agarra)} -10 -70)`} />
    </g>
  </g>
);

// Persona de dibujo de cintura para arriba. manoI/manoD = posición de cada mano (siempre las mismas dos)
const Persona: React.FC<{t: number; x: number; y: number; s?: number; boca?: Boca; mx?: number; my?: number; manoI: P; manoD: P; peinada?: number; enManoD?: React.ReactNode; enManoI?: React.ReactNode; ceja?: number}> = ({t, x, y, s = 1, boca = 'feliz', mx = 0, my = 0, manoI, manoD, peinada = 0, enManoD, enManoI, ceja = 0}) => {
  const hI = {x: -150, y: -40}, hD = {x: 150, y: -40};
  const codo = (h: P, m: P, l: number) => ({x: (h.x + m.x) / 2 + l * 60, y: Math.max(h.y, m.y) + 50});
  const cI = codo(hI, manoI, -1), cD = codo(hD, manoD, 1);
  const bob = Math.sin(t * 2.2) * 3;
  return (
    <g transform={`translate(${x} ${y + bob}) scale(${s})`}>
      <g filter="url(#pqVPer)">
        <path d="M-190 400 C-200 120 -170 -40 -110 -60 L110 -60 C170 -40 200 120 190 400 Z" fill="#6E9BD1" />
        {[-120, -60, 0, 60, 120].map((xx) => <path key={xx} d={`M${xx} -50 L${xx * 1.15} 400`} stroke="#9CC0EA" strokeWidth={14} opacity={0.7} />)}
        <path d="M-60 -62 L0 20 L60 -62 Z" fill="#F2B894" />
        <rect x={-34} y={-130} width={68} height={80} rx={20} fill="#E9A984" />
        <ellipse cx={0} cy={-240} rx={128} ry={140} fill="#F2B894" />
        <ellipse cx={-128} cy={-230} rx={20} ry={30} fill="#E9A984" /><ellipse cx={128} cy={-230} rx={20} ry={30} fill="#E9A984" />
        <path d={peinada > 0.5
          ? 'M-132 -250 C-140 -380 140 -390 132 -250 C120 -320 60 -340 0 -330 C-60 -340 -120 -320 -132 -250 Z'
          : 'M-136 -240 C-170 -300 -140 -350 -110 -340 C-120 -400 -40 -410 -20 -370 C0 -420 80 -410 80 -360 C130 -380 170 -320 136 -240 C120 -300 80 -320 40 -310 C10 -330 -40 -330 -60 -310 C-100 -320 -126 -290 -136 -240 Z'} fill="#4A2E1E" />
      </g>
      <Cara t={t} x={0} y={-238} s={0.62} mx={mx} my={my} boca={boca} sep={62} />
      {ceja > 0 ? <g stroke="#3A2416" strokeWidth={9} strokeLinecap="round"><path d={`M-62 ${-300} L-22 ${-292 - ceja * 12}`} /><path d="M62 -300 L22 -292" transform={`translate(0 ${-ceja * 12})`} /></g> : null}
      {[[hI, cI, manoI, enManoI], [hD, cD, manoD, enManoD]].map(([h, c, m, obj], i) => {
        const H = h as P, C = c as P, M = m as P;
        return (
          <g key={i}>
            <path d={`M${H.x} ${H.y} Q${C.x} ${C.y} ${M.x} ${M.y}`} stroke="#6E9BD1" strokeWidth={62} fill="none" strokeLinecap="round" />
            <path d={`M${H.x} ${H.y} Q${C.x} ${C.y} ${M.x} ${M.y}`} stroke="#8DB5E2" strokeWidth={20} fill="none" strokeLinecap="round" opacity={0.5} />
            {obj ? <g transform={`translate(${M.x} ${M.y})`}>{obj as React.ReactNode}</g> : null}
            <circle cx={M.x} cy={M.y} r={36} fill="#F2B894" stroke="#D08C66" strokeWidth={4} />
          </g>
        );
      })}
    </g>
  );
};

// Panqueque visto desde arriba: coc 0 crudo → 1 dorado; bur 0→1 burbujas
const Panqueque: React.FC<{t: number; x: number; y: number; s?: number; r?: number; coc?: number; bur?: number; cara?: boolean; boca?: Boca; mx?: number; my?: number; dormido?: boolean; filtro?: boolean}> = ({t, x, y, s = 1, r = 0, coc = 1, bur = 0, cara = true, boca = 'feliz', mx = 0, my = 0, dormido = false, filtro = true}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <g filter={filtro ? 'url(#pqVPanq)' : undefined}>
      <path d={blob(150, 12, 5, 0.06)} fill="url(#pqMasa)" />
      <path d={blob(150, 12, 5, 0.06)} fill="url(#pqDorado)" opacity={coc} />
    </g>
    {bur > 0 ? Array.from({length: 14}, (_, i) => {
      const k = clamp(bur * 14 - i), a = rnd(i, 21) * 6.28, rr = 30 + rnd(i, 22) * 95;
      return k > 0 ? <circle key={i} cx={Math.cos(a) * rr} cy={Math.sin(a) * rr} r={(4 + rnd(i, 23) * 6) * Math.min(1, k * 2)} fill={k > 0.6 ? '#B9802F' : '#FFF6D8'} stroke="#C98E3E" strokeWidth={2} opacity={0.9} /> : null;
    }) : null}
    {cara ? (dormido
      ? <g stroke={TIN} strokeWidth={6} fill="none" strokeLinecap="round"><path d="M-48 -6 q16 12 32 0 M16 -6 q16 12 32 0" /><path d="M-10 30 q10 8 20 0" /></g>
      : <Cara t={t + x * 0.01} x={0} y={-16} s={0.42} mx={mx} my={my} boca={boca} sep={68} />) : null}
  </g>
);

// Sartén desde arriba (centro x,y; radio 300·s) con mango hacia abajo a la derecha
const Sarten: React.FC<{x: number; y: number; s?: number; children?: React.ReactNode}> = ({x, y, s = 1, children}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <g filter="url(#pqVMetal)">
      <rect x={230} y={160} width={300} height={60} rx={28} transform="rotate(40 230 190)" fill="#2A2420" />
      <circle r={320} fill="#30343A" />
      <circle r={290} fill="url(#pqSarten)" />
    </g>
    <path d="M-200 -170 A260 260 0 0 1 120 -240" stroke="#fff" strokeWidth={10} fill="none" opacity={0.12} strokeLinecap="round" />
    {children}
  </g>
);

// Espátula de madera con ojos
const Espatula: React.FC<{t: number; x: number; y: number; s?: number; r?: number; boca?: Boca; mx?: number; my?: number}> = ({t, x, y, s = 1, r = 0, boca = 'feliz', mx = 0, my = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <g filter="url(#pqVPer)">
      <rect x={-22} y={60} width={44} height={380} rx={20} fill="#B5733A" />
      <path d="M-90 -150 L90 -150 L80 70 Q0 96 -80 70 Z" fill="#D9A066" />
      {[-40, 0, 40].map((xx) => <rect key={xx} x={xx - 8} y={-120} width={16} height={110} rx={8} fill="#B5733A" opacity={0.7} />)}
    </g>
    <Cara t={t + 1.1} x={0} y={20} s={0.34} mx={mx} my={my} boca={boca} sep={64} />
  </g>
);

// Reloj de mesa: k 0→1 vueltas de la aguja
const Reloj: React.FC<{x: number; y: number; s?: number; k?: number; r?: number}> = ({x, y, s = 1, k = 0, r = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <g filter="url(#pqVPer)"><circle r={92} fill={ROJO} /><circle cx={-70} cy={-82} r={26} fill={ROJO} /><circle cx={70} cy={-82} r={26} fill={ROJO} /></g>
    <circle r={72} fill="#FFF8E8" stroke={TIN} strokeWidth={4} />
    {Array.from({length: 12}, (_, i) => <rect key={i} x={-3} y={-66} width={6} height={12} fill={TIN} transform={`rotate(${i * 30})`} />)}
    <rect x={-4} y={-58} width={8} height={60} rx={4} fill={TIN} transform={`rotate(${k * 360})`} />
    <rect x={-5} y={-40} width={10} height={42} rx={5} fill={ROJO} transform={`rotate(${k * 30 + 120})`} />
    <circle r={9} fill={TIN} />
  </g>
);

// Taza medidora con asa; inclina en grados; texto = fracción
const Taza: React.FC<{x: number; y: number; s?: number; r?: number; texto: string; lleno?: string}> = ({x, y, s = 1, r = 0, texto, lleno}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <g filter="url(#pqVMetal)">
      <rect x={110} y={-30} width={190} height={46} rx={20} fill="#D84A34" />
      <path d="M-120 -90 L120 -90 L100 90 Q0 110 -100 90 Z" fill="#E85A40" />
      <ellipse cx={0} cy={-90} rx={120} ry={26} fill={lleno ?? '#B83A26'} />
    </g>
    <Txt x={0} y={30} s={64} c="#FFF3E0">{texto}</Txt>
  </g>
);

// Plato blanco desde arriba
const Plato: React.FC<{x: number; y: number; s?: number; children?: React.ReactNode}> = ({x, y, s = 1, children}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <Sombra x={14} y={22} rx={250} ry={240} o={0.7} />
    <g filter="url(#pqVHuevo)"><circle r={240} fill="#FBFAF6" /></g>
    <circle r={170} fill="none" stroke="#E7E1D4" strokeWidth={6} />
    {children}
  </g>
);

// Chispa de golpe (líneas que salen)
const Chispa: React.FC<{x: number; y: number; k: number; s?: number; c?: string}> = ({x, y, k, s = 1, c = '#FFE27A'}) => {
  if (k <= 0 || k >= 1) return null;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} opacity={1 - k}>
      {Array.from({length: 8}, (_, i) => { const a = (i / 8) * 6.283, r0 = 40 + k * 90; return <line key={i} x1={Math.cos(a) * r0} y1={Math.sin(a) * r0} x2={Math.cos(a) * (r0 + 46)} y2={Math.sin(a) * (r0 + 46)} stroke={c} strokeWidth={12} strokeLinecap="round" />; })}
    </g>
  );
};

// Estrella brillante
const Estrella: React.FC<{x: number; y: number; s?: number; r?: number; o?: number}> = ({x, y, s = 1, r = 0, o = 1}) => (
  <path transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} opacity={o} d="M0 -60 L14 -14 L60 0 L14 14 L0 60 L-14 14 L-60 0 L-14 -14 Z" fill="#FFF3A6" stroke="#F2B633" strokeWidth={4} />
);

// ═════════════ fondos ═════════════
const Motas: React.FC<{t: number; n?: number; x0?: number; y0?: number; w?: number; h?: number; c?: string; o?: number}> = ({t, n = 16, x0 = 0, y0 = 450, w = 1080, h = 1100, c = '#FFF2C4', o = 0.5}) => (
  <g>{Array.from({length: n}, (_, i) => <circle key={i} cx={x0 + rnd(i, 51) * w + Math.sin(t * 0.7 + i) * 24} cy={y0 + (((rnd(i, 52) * h - t * (16 + rnd(i, 53) * 22)) % h) + h) % h} r={3 + rnd(i, 54) * 5} fill={c} opacity={o * (0.4 + rnd(i, 55) * 0.6)} />)}</g>
);
const VeloArriba: React.FC<{o?: number}> = ({o = 0.35}) => (
  <rect x={-400} y={-400} width={1880} height={960} fill="url(#pqVelo)" opacity={o} />
);

// Encimera de azulejo verde agua vista desde arriba, con mantel crema y rayo de ventana
const FondoEnci: React.FC<{t: number; calido?: number}> = ({t, calido = 0}) => (
  <g>
    <rect x={-400} y={-400} width={1880} height={2720} fill="url(#pqEnci)" />
    <g stroke="#E8FFF8" strokeWidth={5} opacity={0.32}>
      {Array.from({length: 14}, (_, i) => <line key={`h${i}`} x1={-400} x2={1480} y1={-120 + i * 170} y2={-120 + i * 170} />)}
      {Array.from({length: 12}, (_, i) => <line key={`v${i}`} y1={-400} y2={2320} x1={-300 + i * 170} x2={-300 + i * 170} />)}
    </g>
    {Array.from({length: 40}, (_, i) => <rect key={i} x={-290 + (i % 10) * 170} y={-110 + Math.floor(i / 10) * 170 * 3 + (i % 3) * 170} width={60} height={14} rx={7} fill="#fff" opacity={0.1} />)}
    <g transform="rotate(-4 540 1200)">
      <rect x={60} y={820} width={960} height={900} rx={14} fill="url(#pqMantel)" />
      <g stroke="#D9C49C" strokeWidth={2} opacity={0.5}>{Array.from({length: 30}, (_, i) => <line key={i} x1={60 + i * 32} x2={60 + i * 32} y1={820} y2={1720} />)}</g>
      <rect x={60} y={850} width={960} height={18} fill={ROJO} opacity={0.75} /><rect x={60} y={1672} width={960} height={18} fill={ROJO} opacity={0.75} />
    </g>
    <path d={`M${-200 + Math.sin(t * 0.5) * 16} -100 L360 -100 L1300 1700 L700 1900 Z`} fill="url(#pqRayo)" opacity={0.75 + calido * 0.25} />
    <Motas t={t} n={18} x0={0} y0={300} w={900} h={1300} />
    {calido > 0 ? <rect x={-400} y={-400} width={1880} height={2720} fill="#FFC86A" opacity={calido * 0.22} /> : null}
    <VeloArriba />
  </g>
);

// Cocina de frente: pared de azulejo verde agua, ventana con luz, estante desenfocado y encimera de madera
const FondoCocina: React.FC<{t: number; mesa?: number; dx?: number; calido?: number; frio?: number}> = ({t, mesa = 1300, dx = 0, calido = 0, frio = 0}) => (
  <g>
    <rect x={-400} y={-400} width={1880} height={2720} fill="url(#pqPared)" />
    <g transform={`translate(${dx - t * 6} 0)`}>
      <g stroke="#CFF5EC" strokeWidth={4} opacity={0.28}>
        {Array.from({length: 22}, (_, i) => <line key={`h${i}`} x1={-500} x2={1700} y1={60 + i * 70} y2={60 + i * 70} />)}
        {Array.from({length: 22 * 9}, (_, i) => { const f = Math.floor(i / 9), k = i % 9; const x = -420 + k * 240 + (f % 2) * 120; return <line key={`v${i}`} x1={x} x2={x} y1={60 + f * 70} y2={130 + f * 70} />; })}
      </g>
      <g filter="url(#b8)">
        <rect x={40} y={420} width={400} height={560} rx={24} fill="#5C3A22" />
        <rect x={64} y={444} width={352} height={512} rx={12} fill="#FFE7B0" />
        <rect x={64} y={444} width={352} height={260} fill="#FFF6D8" />
        <rect x={232} y={444} width={16} height={512} fill="#5C3A22" /><rect x={64} y={690} width={352} height={14} fill="#5C3A22" />
        <ellipse cx={330} cy={930} rx={60} ry={30} fill="#B5603A" /><path d="M300 920 C280 840 320 820 330 900 C340 820 380 840 360 920 Z" fill="#5FA05A" />
        <rect x={600} y={680} width={560} height={20} fill="#6B4426" />
        {[0, 1, 2, 3].map((i) => <rect key={i} x={630 + i * 120} y={560 - (i % 2) * 20} width={80} height={120 + (i % 2) * 20} rx={18} fill={['#E9C77E', '#F4EEDD', '#D9694A', '#9CC27A'][i]} opacity={0.75} />)}
      </g>
    </g>
    <path d={`M${120 + Math.sin(t * 0.6) * 12} 450 L420 450 L1200 ${mesa + 300} L560 ${mesa + 300} Z`} fill="url(#pqRayo)" opacity={0.6 + calido * 0.4} />
    <Motas t={t} n={14} x0={100} y0={450} w={800} h={mesa - 400} />
    <rect x={-400} y={mesa} width={1880} height={1200} fill="url(#pqMad)" />
    <rect x={-400} y={mesa} width={1880} height={1200} fill="#fff" filter="url(#madera)" opacity={0.5} />
    <rect x={-400} y={mesa - 4} width={1880} height={16} fill="#FFE2B0" opacity={0.6} />
    {calido > 0 ? <rect x={-400} y={-400} width={1880} height={2720} fill="#FFB85A" opacity={calido * 0.2} /> : null}
    {frio > 0 ? <rect x={-400} y={-400} width={1880} height={2720} fill="#20304A" opacity={frio * 0.3} /> : null}
    <VeloArriba />
  </g>
);

// Placa de la cocina desde arriba, oscura, con azulejo arriba
const FondoEstufa: React.FC<{t: number}> = ({t}) => (
  <g>
    <rect x={-400} y={-400} width={1880} height={2720} fill="url(#pqEstufa)" />
    <g stroke="#7FD3C6" strokeWidth={3} opacity={0.18}>{Array.from({length: 9}, (_, i) => <line key={i} x1={-400} x2={1480} y1={40 + i * 60} y2={40 + i * 60} />)}</g>
    <rect x={-400} y={560} width={1880} height={30} fill="#9FB2B4" opacity={0.6} />
    {[[90, 760], [1000, 760], [90, 1700], [1000, 1720]].map(([x, y], i) => (
      <g key={i} opacity={0.75}><circle cx={x} cy={y} r={170} fill="none" stroke="#3A4A4C" strokeWidth={22} /><circle cx={x} cy={y} r={100} fill="none" stroke="#2C3A3C" strokeWidth={14} /></g>
    ))}
    <Motas t={t} n={10} c="#BFE8FF" o={0.25} />
    <VeloArriba o={0.5} />
  </g>
);

// Interior de la pulpa del plátano: células por capas
const FondoPulpa: React.FC<{t: number; verde?: number}> = ({t, verde = 0}) => (
  <g>
    <rect x={-400} y={-400} width={1880} height={2720} fill="url(#pqPulpa)" />
    {verde > 0 ? <rect x={-400} y={-400} width={1880} height={2720} fill="url(#pqPulpaV)" opacity={verde} /> : null}
    <g transform={`translate(${-t * 10} ${-t * 4})`} fill="none" stroke="#C8A250" strokeWidth={7} opacity={0.35}>
      {Array.from({length: 24}, (_, i) => <path key={i} d={blob(120 + rnd(i, 61) * 60, 7, i + 9, 0.25)} transform={`translate(${-100 + (i % 6) * 250 + (Math.floor(i / 6) % 2) * 125} ${380 + Math.floor(i / 6) * 330})`} />)}
    </g>
    <Motas t={t} n={20} c="#FFFFFF" o={0.35} />
    <VeloArriba o={0.3} />
  </g>
);

// Mesa de madera desde arriba con mantel
const FondoMesa: React.FC<{t: number}> = ({t}) => (
  <g>
    <rect x={-400} y={-400} width={1880} height={2720} fill="url(#pqMad)" />
    <rect x={-400} y={-400} width={1880} height={2720} fill="#fff" filter="url(#madera)" opacity={0.45} />
    {Array.from({length: 8}, (_, i) => <line key={i} x1={-400} x2={1480} y1={-60 + i * 300} y2={-60 + i * 300} stroke="#5A3416" strokeWidth={6} opacity={0.5} />)}
    <rect x={-400} y={560} width={1880} height={1100} fill="url(#pqMantel)" opacity={0.92} />
    <g stroke={ROJO} strokeWidth={10} opacity={0.5}>{Array.from({length: 14}, (_, i) => <line key={i} x1={-400 + i * 140} x2={-400 + i * 140} y1={560} y2={1660} />)}</g>
    <path d={`M${-100 + Math.sin(t * 0.4) * 10} -100 L400 -100 L1400 1800 L800 2000 Z`} fill="url(#pqRayo)" opacity={0.7} />
    <Motas t={t} n={14} />
    <VeloArriba />
  </g>
);

// ═════════════ más piezas ═════════════
const rotP = (p: P, deg: number, s = 1): P => { const a = (deg * Math.PI) / 180; return {x: (p.x * Math.cos(a) - p.y * Math.sin(a)) * s, y: (p.x * Math.sin(a) + p.y * Math.cos(a)) * s}; };

// Pila de panqueques con un trozo cortado: se ve la miga por dentro con trocitos de plátano
const PilaCorte: React.FC<{x: number; y: number; s?: number; n?: number}> = ({x, y, s = 1, n = 3}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <g filter="url(#pqVPanq)">
      {Array.from({length: n}, (_, i) => (
        <g key={i} transform={`translate(${(i % 2) * 6} ${-i * 46})`}>
          <path d="M-170 0 L-170 -30 A170 50 0 0 1 170 -30 L170 0 A170 50 0 0 1 -170 0 Z" fill="#C67A2C" />
          <ellipse cx={0} cy={-30} rx={170} ry={50} fill="url(#pqDorado)" />
        </g>
      ))}
    </g>
    <path d={`M20 ${-n * 46 + 10} L170 ${-n * 46 + 30} L170 30 L20 10 Z`} fill="#F4D58E" />
    {Array.from({length: 16}, (_, i) => <circle key={i} cx={40 + rnd(i, 71) * 120} cy={-n * 46 + 30 + rnd(i, 72) * n * 46} r={3 + rnd(i, 73) * 5} fill={i % 4 ? '#D9A957' : '#FFE27A'} opacity={0.9} />)}
    {Array.from({length: n}, (_, i) => <path key={i} d={`M20 ${-i * 46 + 8} L170 ${-i * 46 + 28}`} stroke="#B86D24" strokeWidth={6} />)}
    <path d={`M-130 ${-n * 46 - 20} Q-60 ${-n * 46 - 50} 20 ${-n * 46 - 30}`} stroke="#FFF2C8" strokeWidth={8} fill="none" opacity={0.6} strokeLinecap="round" />
  </g>
);

// Cubo de basura de pedal (tapa 0 cerrada → 1 abierta)
const Cubo: React.FC<{x: number; y: number; s?: number; tapa?: number}> = ({x, y, s = 1, tapa = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <Sombra x={0} y={300} rx={190} ry={30} />
    <g filter="url(#pqVMetal)">
      <path d="M-150 0 L150 0 L130 300 L-130 300 Z" fill="url(#pqBase)" />
      <rect x={-40} y={290} width={80} height={20} rx={8} fill="#5A666C" />
    </g>
    <ellipse cx={0} cy={0} rx={150} ry={30} fill="#2A2F33" />
    <g transform={`rotate(${-lerp(0, 105, tapa)} 150 -6)`} filter="url(#pqVMetal)"><rect x={-158} y={-22} width={316} height={30} rx={14} fill="#8E9AA0" /><rect x={-20} y={-38} width={40} height={18} rx={6} fill="#5A666C" /></g>
  </g>
);

// Frutero de madera (frente) — contenido detrás del borde
const Frutero: React.FC<{x: number; y: number; s?: number; children?: React.ReactNode}> = ({x, y, s = 1, children}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <Sombra x={0} y={110} rx={300} ry={36} />
    {children}
    <g filter="url(#pqVPer)"><path d="M-280 -20 L280 -20 Q260 110 0 110 Q-260 110 -280 -20 Z" fill="#A8683A" /></g>
    {[-180, -60, 60, 180].map((xx) => <path key={xx} d={`M${xx} -14 Q${xx * 1.02} 50 ${xx * 0.9} 100`} stroke="#7A4420" strokeWidth={5} fill="none" opacity={0.6} />)}
    <rect x={-290} y={-34} width={580} height={22} rx={11} fill="#C98A52" />
  </g>
);

// Frasco de cristal (miel, harina...)
const Frasco: React.FC<{x: number; y: number; s?: number; r?: number; relleno: string; nivel?: number; tapa?: string; etiqueta?: string}> = ({x, y, s = 1, r = 0, relleno, nivel = 0.8, tapa = '#C8392A', etiqueta}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <Sombra x={0} y={6} rx={120} ry={22} />
    <rect x={-100} y={-260} width={200} height={260} rx={40} fill="#E8FFFA" opacity={0.25} />
    <rect x={-92} y={-260 * nivel} width={184} height={260 * nivel - 8} rx={34} fill={relleno} />
    <rect x={-100} y={-260} width={200} height={260} rx={40} fill="url(#pqVidrio)" stroke="#D6F2EC" strokeWidth={6} />
    <rect x={-80} y={-240} width={18} height={200} rx={9} fill="#fff" opacity={0.4} />
    <g filter="url(#pqVMetal)"><rect x={-90} y={-300} width={180} height={52} rx={14} fill={tapa} /></g>
    {etiqueta ? <g><rect x={-84} y={-170} width={168} height={70} rx={12} fill="#FFF8E8" stroke={TIN} strokeWidth={4} /><Txt x={0} y={-120} s={42} c={TIN}>{etiqueta}</Txt></g> : null}
  </g>
);

// Cubito de azúcar con carita
const CuboAz: React.FC<{t: number; x: number; y: number; s?: number; r?: number; boca?: Boca; o?: number; brillo?: number}> = ({t, x, y, s = 1, r = 0, boca = 'feliz', o = 1, brillo = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} opacity={o}>
    {brillo > 0 ? <circle r={90} fill="url(#pqHalo)" opacity={brillo} /> : null}
    <path d="M-50 -30 L-22 -56 L56 -56 L56 22 L28 50 L-50 50 Z" fill="#FFFFFF" />
    <path d="M28 -30 L56 -56 L56 22 L28 50 Z" fill="#C9D6DE" />
    <path d="M-50 -30 L-22 -56 L56 -56 L28 -30 Z" fill="#F4F8FB" />
    <rect x={-50} y={-30} width={78} height={80} fill="#EEF3F6" />
    {[[-34, -14], [10, 30], [-18, 34], [14, -8]].map(([a, b], i) => <circle key={i} cx={a} cy={b} r={3} fill="#BFCBD3" />)}
    <Cara t={t + x * 0.01} x={-11} y={2} s={0.24} boca={boca} sep={60} />
  </g>
);

// Gránulo de almidón (bolita gris) que se parte: parte 0 entero → 1 roto
const Grano: React.FC<{t: number; x: number; y: number; s?: number; parte?: number; boca?: Boca; i: number}> = ({t, x, y, s = 1, parte = 0, boca = 'feliz', i}) => {
  const p = clamp(parte), sh = p > 0 && p < 0.25 ? Math.sin(t * 80) * 5 : 0;
  return (
    <g transform={`translate(${x + sh} ${y}) scale(${s})`}>
      {p < 0.35 ? (
        <g>
          <path d={blob(70, 8, i + 40, 0.18)} fill="url(#pqAlmidon)" />
          {[0, 1, 2].map((k) => <path key={k} d={blob(26 + k * 16, 8, i + 41, 0.1)} fill="none" stroke="#9AA0A6" strokeWidth={3} opacity={0.5} />)}
          {p > 0.1 ? <path d="M-10 -70 L4 -30 L-8 0 L10 40" stroke={TIN} strokeWidth={5} fill="none" /> : null}
          <Cara t={t + i * 0.3} x={0} y={-6} s={0.26} boca={p > 0.1 ? 'o' : boca} sep={66} />
        </g>
      ) : (
        <g>
          {[-1, 1].map((l) => <path key={l} d={`M0 -70 A70 70 0 0 ${l > 0 ? 1 : 0} 0 70 Z`} transform={`translate(${l * 80 * ease((p - 0.35) / 0.4)} ${30 * ease((p - 0.35) / 0.4)}) rotate(${l * 30 * p})`} fill="url(#pqAlmidon)" opacity={1 - ease((p - 0.5) / 0.4)} />)}
          {[[-50, -30, -12], [46, -20, 14], [0, 46, 4]].map(([a, b, rr], k) => <CuboAz key={k} t={t} x={a * ease((p - 0.35) / 0.4)} y={b * ease((p - 0.35) / 0.4)} s={0.75 * back(prog(p, 0.35 + k * 0.08, 0.7 + k * 0.08))} r={rr} />)}
        </g>
      )}
    </g>
  );
};

// Lupa con mango; children se ven dentro del cristal
const Lupa: React.FC<{id: string; x: number; y: number; r?: number; ang?: number; children?: React.ReactNode}> = ({id, x, y, r = 210, ang = 40, children}) => (
  <g transform={`translate(${x} ${y})`}>
    <g transform={`rotate(${ang})`} filter="url(#pqVMetal)"><rect x={r - 6} y={-30} width={260} height={60} rx={26} fill="#3A2A20" /><rect x={r - 20} y={-38} width={50} height={76} rx={12} fill="#B8A26A" /></g>
    <clipPath id={`pqLu${id}`}><circle r={r} /></clipPath>
    <g clipPath={`url(#pqLu${id})`}>{children}</g>
    <circle r={r} fill="none" stroke="#C8B27A" strokeWidth={22} />
    <circle r={r} fill="none" stroke="#7A6436" strokeWidth={6} />
    <path d={`M${-r * 0.6} ${-r * 0.5} A${r * 0.8} ${r * 0.8} 0 0 1 ${r * 0.2} ${-r * 0.75}`} stroke="#fff" strokeWidth={10} fill="none" opacity={0.45} strokeLinecap="round" />
  </g>
);

// ═════════════ escenas ═════════════
// e0 · «Tu desayuno dulce no necesita harina ni azúcar.»
const EscGancho: React.FC<E> = ({t, d, c}) => {
  const tH = c('harina'), tA = c('azúcar'), tDu = c('dulce');
  const z = lerp(1.0, 1.1, ease(prog(t, 0, d))), fy = lerp(1060, 930, ease(prog(t, 0, d)));
  const x1 = prog(t, tH - 0.05, tH + 0.22), x2 = prog(t, tA - 0.05, tA + 0.22);
  const va1 = easeIn(prog(t, tH + 0.3, tH + 0.75)), va2 = easeIn(prog(t, tA + 0.25, d));
  const hambre = Math.sin(t * 55) * 5 * golpe(t, tDu, 0.6);
  const pl = easeOut(prog(t, 0, 0.35));
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={z} fx={540} fy={fy}>
        <FondoEnci t={t} />
        <Licuadora id="g0" t={t} x={60} y={1000} s={0.42} r={4}><rect x={-140} y={-200} width={280} height={200} fill="#E6C487" /></Licuadora>
        <Silla x={230 - va1 * 320} y={820} s={0.85} r={-va1 * 25} cartel="HARINA" tacha={x1} />
        <Silla x={540} y={820 + va2 * 40} s={0.85} r={va2 * 8} cartel="AZÚCAR" tacha={x2} />
        <Silla x={850} y={820} s={0.85} cartel="PEGAMENTO" luz={golpe(t, tA + 0.15, 0.4)} />
        <Chispa x={230} y={600} k={prog(t, tH + 0.1, tH + 0.5)} />
        <Chispa x={540} y={600} k={prog(t, tA + 0.1, tA + 0.5)} c={ROJO} />
        <Monton t={t} x={200} y={1300} s={1.15} boca={t > tH ? 'o' : 'feliz'} mx={t > tH ? 0.6 : 0.3} my={-0.6} sq={golpe(t, tH, 0.3)} />
        <Plato x={540 + hambre} y={1360} s={0.82}>
          <PilaCorte x={0} y={60} s={0.9} />
        </Plato>
        <Vaho t={t} x={540} y={1180} w={200} n={6} alto={360} o={0.5} />
        <Huevo t={t} x={790} y={1350} s={0.78} r={-6 + Math.sin(t * 5) * 3} boca={t > tA ? 'o' : 'feliz'} mx={-0.7} my={-0.5} brazos={t > tA ? 1 : 0.2} />
        <Huevo t={t} x={930} y={1370} s={0.74} r={6 - Math.sin(t * 5) * 3} boca={t > tA ? 'o' : 'feliz'} mx={-0.9} my={-0.4} brazos={t > tA ? 1 : 0.2} />
        <Platano t={t} x={lerp(1200, 960, pl)} y={1060} s={1.15} r={-112 + Math.sin(t * 4) * 4} pecas={1} boca={t > tA ? 'risa' : 'feliz'} mx={-0.8} my={0.4} />
      </Cam>
      <Vin />
    </g>
  );
};

// e1 · «Y lo dulce lo pone la que casi tiras.»
const EscCubo: React.FC<E> = ({t, d, c}) => {
  const tDu = c('dulce'), tPo = c('pone'), tCa = c('casi'), tTi = c('tiras');
  const lleva = easeOut(prog(t, 0, 0.5)), suelta = prog(t, tCa, tCa + 0.25);
  const R = 70, S = 1.15;
  const hx = lerp(520, 770, lleva), hy = lerp(1000, 1030, lleva);
  const tallo = rotP({x: 215, y: -80}, R, S);
  const bx0 = hx - tallo.x, by0 = hy - tallo.y;
  const bx = lerp(bx0, 800, easeIn(suelta)), by = lerp(by0, 1160, easeIn(suelta)), br = lerp(R, 10, ease(suelta));
  const z = lerp(1.02, 1.14, ease(prog(t, 0, d))), fx = lerp(540, 640, ease(prog(t, tCa - 0.2, d)));
  const orgullo = prog(t, tDu, tDu + 0.2) * (1 - prog(t, tCa, tCa + 0.1));
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={z} fx={fx} fy={1040}>
        <FondoCocina t={t} mesa={1380} />
        <Frutero x={230} y={1400} s={0.9}>
          <Platano t={t} x={-60} y={-60} s={0.8} r={-20} verde={0.85} pecas={0} boca="o" mx={1} my={-0.6} />
          <Platano t={t} x={90} y={-40} s={0.75} r={15} verde={0.5} pecas={0.1} boca={t > tCa ? 'o' : 'feliz'} mx={1} my={-0.8} />
        </Frutero>
        <Cubo x={820} y={1180} s={1.05} tapa={1} />
        <Platano t={t} x={bx} y={by} s={S} r={br} pecas={1} boca={t < tDu ? 'o' : suelta > 0 ? 'o' : 'risa'} mx={suelta > 0 ? 0 : -0.5} my={suelta > 0 ? -1 : 0} brillo={golpe(t, tDu, 0.7) * 0.9} corona={prog(t, tPo - 0.05, tPo + 0.25)} brazos={suelta > 0.6 ? 1 : orgullo > 0 ? -0.2 : 0} sq={golpe(t, tCa + 0.25, 0.25)} />
        {suelta < 0.4 ? <Mano x={hx} y={hy} s={0.9} r={-30} agarra={1 - suelta * 2} /> : <Mano x={hx + 60 * suelta} y={hy - 140 * suelta} s={0.9} r={-30} agarra={0} />}
        <Estrella x={bx0 - 120} y={by0 - 150} s={back(prog(t, tDu, tDu + 0.25)) * (1 - prog(t, tCa, tCa + 0.2))} r={t * 90} />
        <Estrella x={bx0 + 140} y={by0 + 90} s={0.6 * back(prog(t, tDu + 0.1, tDu + 0.35)) * (1 - prog(t, tCa, tCa + 0.2))} r={-t * 90} />
        <Chispa x={800} y={1120} k={prog(t, tCa + 0.25, tCa + 0.6)} s={1.2} c="#fff" />
        {t > tTi ? <g transform={`translate(${lerp(560, 430, ease(prog(t, tTi, tTi + 0.3)))} ${lerp(900, 700, ease(prog(t, tTi, tTi + 0.3)))}) rotate(-8) scale(${back(prog(t, tTi, tTi + 0.25))})`}>
          <rect x={-170} y={-60} width={340} height={110} rx={26} fill={ROJO} stroke={TIN} strokeWidth={6} />
          <Txt x={0} y={20} s={62} c="#fff">¡AÚN NO!</Txt>
        </g> : null}
      </Cam>
      <Vin />
    </g>
  );
};

// e2 · «Media taza de avena en la licuadora: ya es harina.»
const EscLicuadora: React.FC<E> = ({t, d, c}) => {
  const tTa = c('taza'), tAv = c('avena'), tYa = c('ya'), tHa = c('harina');
  const p2 = t >= tYa;
  const vuelca = ease(prog(t, tTa - 0.3, tAv));
  const fondo = clamp(prog(t, tAv - 0.1, tYa) * 1.1);
  const z = p2 ? lerp(1.18, 1.3, ease(prog(t, tYa, d))) : lerp(1, 1.06, ease(prog(t, 0, tYa)));
  const fy = p2 ? 1120 : 1060;
  const polvo = ease(prog(t, tYa + 0.05, tHa));
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={z} fx={540} fy={fy} rot={p2 ? -1.5 : 0}>
        <FondoCocina t={t} mesa={1520} dx={p2 ? -60 : 0} />
        <Frasco x={150} y={1520} s={0.8} relleno="#E6C487" nivel={0.5} tapa="#7C8A3A" etiqueta="AVENA" />
        <Huevo t={t} x={300} y={1525} s={0.42} boca="o" mx={0.8} my={-0.6} />
        <Platano t={t} x={890} y={1470} s={0.62} r={-8} boca={p2 ? 'o' : 'feliz'} mx={-0.9} my={-0.7} />
        <Licuadora id="l2" t={t} x={540} y={1300} s={1} tapa={p2} on={p2 ? 1 : 0} gira={p2 ? 1 : 0}>
          {!p2 ? (
            <g filter="url(#pqVCopo)">
              {Array.from({length: 18}, (_, i) => <Copo key={i} t={t} i={i} x={-110 + (i % 6) * 44} y={-40 - Math.floor(i / 6) * 34 + (1 - fondo) * 300} s={0.7} r={rnd(i, 3) * 80} o={prog(fondo, i / 22, i / 22 + 0.1)} />)}
            </g>
          ) : (
            <g>
              <path d={`M-200 ${lerp(-140, -420, polvo)} Q0 ${lerp(-180, -470, polvo)} 200 ${lerp(-140, -420, polvo)} L200 0 L-200 0 Z`} fill="#F1E3C2" />
              {Array.from({length: 7}, (_, i) => { const a = t * 9 + i * 0.9, rr = 40 + i * 16; return <path key={i} d={`M${Math.cos(a) * rr} ${-200 + Math.sin(a) * rr * 0.4} q30 -14 60 0`} stroke="#D9C49A" strokeWidth={8} fill="none" strokeLinecap="round" />; })}
              {Array.from({length: 6}, (_, i) => { const a = t * 7 + i * 1.05; return <Copo key={i} t={t} i={i + 50} x={Math.cos(a) * 90} y={-220 + Math.sin(a) * 50 - polvo * 100} s={0.9 * (1 - polvo * 0.75)} r={t * 300 + i * 60} cara boca="o" mx={Math.sin(t * 20 + i)} my={Math.cos(t * 20 + i)} />; })}
            </g>
          )}
        </Licuadora>
        {!p2 ? (
          <g>
            <Taza x={lerp(820, 760, vuelca)} y={lerp(760, 700, vuelca)} s={0.85} r={lerp(0, -118, vuelca)} texto="½" lleno="#E6C487" />
            {Array.from({length: 9}, (_, i) => {
              const k = prog(t, tTa + i * 0.07, tTa + 0.45 + i * 0.07);
              if (k <= 0 || k >= 1) return null;
              return <Copo key={i} t={t} i={i + 20} x={lerp(660, 470 + (i % 4) * 50, k)} y={lerp(720, 1180, k * k)} s={1.1} r={k * 400 + i * 40} cara={i % 3 === 0} boca="o" mx={0} my={1} />;
            })}
          </g>
        ) : null}
      </Cam>
      {p2 && t > tHa - 0.05 ? (
        <g transform={`translate(540 560) scale(${back(prog(t, tHa - 0.05, tHa + 0.2))})`}>
          <rect x={-230} y={-62} width={460} height={124} rx={36} fill="#3FBF77" stroke={TIN} strokeWidth={7} />
          <Txt x={-26} y={24} s={70} c="#fff">HARINA</Txt>
          <circle cx={170} cy={0} r={36} fill="#fff" /><path d="M152 0 L166 15 L190 -14" stroke={VERDE} strokeWidth={10} fill="none" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      ) : null}
      {p2 ? <Chispa x={540} y={760} k={prog(t, tYa, tYa + 0.4)} s={1.6} c="#FFF6D8" /> : null}
      <rect x={-50} y={-50} width={1180} height={2020} fill="#FFF8EA" opacity={ease(prog(t, d - 0.18, d)) * 0.85} />
      <Vin />
    </g>
  );
};

// e3 · «Pero ¿de dónde sale lo dulce?»
const EscDulce: React.FC<E> = ({t, d, c}) => {
  const tDo = c('dónde'), tDu = c('dulce');
  const blanco = 1 - ease(prog(t, 0, 0.2));
  const fx = lerp(560, 520, ease(prog(t, 0, d))), z = lerp(1.0, 1.1, ease(prog(t, 0, d)));
  const tapa = ease(prog(t, tDu - 0.1, tDu + 0.15));
  const asoma = ease(prog(t, tDo, tDo + 0.3));
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={z} fx={fx} fy={1040}>
        <FondoEnci t={t + 3} />
        <Platano t={t} x={640 + asoma * 90} y={lerp(1000, 900, asoma)} s={0.9} r={-80} boca="feliz" mx={-0.8} my={0.2} />
        <Frasco x={540} y={1260} s={1.35} relleno="#F1E3C2" nivel={0.85} tapa="#3C4448" etiqueta="HARINA" />
        <g transform={`translate(210 1300)`}>
          <Sombra x={0} y={10} rx={150} ry={26} />
          <g filter="url(#pqVHuevo)"><path d="M-130 -150 L130 -150 L110 0 L-110 0 Z" fill="#FFFFFF" /><ellipse cx={0} cy={-150} rx={130} ry={26} fill="#E9E2D4" /></g>
          <ellipse cx={0} cy={-150} rx={110} ry={18} fill="#B9AE9C" />
          <path d="M-100 -150 L100 -150 M-80 -170 L80 -130 M-80 -130 L80 -170 M0 -176 L0 -124" stroke="#fff" strokeWidth={2} opacity={0.8 * tapa} />
          <g transform={`rotate(${-tapa * 70} -130 -160)`} filter="url(#pqVHuevo)"><ellipse cx={0} cy={-162} rx={136} ry={28} fill="#F7F3EA" /><circle cx={0} cy={-192} r={18} fill="#E3D9C6" /></g>
          <Cara t={t} x={0} y={-80} s={0.36} boca={t > tDu ? 'o' : 'triste'} mx={0.6} />
        </g>
        <g transform={`translate(880 1310) rotate(${Math.sin(t * 4) * 3})`}>
          <Frasco x={0} y={0} s={0.85} relleno="#E8A21C" nivel={0.75} tapa="#8A5A2A" />
          <g stroke={ROJO} strokeWidth={18} strokeLinecap="round"><path d="M-80 -260 L80 -40" /><path d="M80 -260 L-80 -40" /></g>
        </g>
        <g transform={`translate(${540 + Math.sin(t * 2) * 6} 690) scale(${back(prog(t, 0.05, 0.3))})`}>
          <rect x={-250} y={-90} width={500} height={160} rx={40} fill="#FFF8E8" stroke={TIN} strokeWidth={7} />
          <Txt x={0} y={30} s={100} c={TIN}>¿DULCE?</Txt>
        </g>
        {[[-1, 130, 900], [1, 960, 880]].map(([l, x, y], i) => (
          <g key={i} transform={`translate(${x} ${y - back(prog(t, tDo + i * 0.1, tDo + 0.3 + i * 0.1)) * 40}) rotate(${l * 15})`} opacity={prog(t, tDo - 0.1, tDo + 0.1)}>
            <Txt x={0} y={0} s={130} c={l < 0 ? '#FFC928' : ROJO}>?</Txt>
          </g>
        ))}
        <Monton t={t} x={540} y={1530} s={0.7} boca="o" mx={0.8} my={-0.8} nervio={0.5} />
      </Cam>
      <rect x={-50} y={-50} width={1180} height={2020} fill="#FFF8EA" opacity={blanco * 0.85} />
      <Vin />
    </g>
  );
};

// e4 · «¡Del plátano maduro! Su almidón se volvió azúcar.»
const EscAlmidon: React.FC<E> = ({t, d, c}) => {
  const tPl = c('plátano'), tMa = c('maduro'), tSu = c('Su'), tAl = c('almidón'), tAz = c('azúcar');
  const p2 = t >= tSu;
  if (!p2) {
    const z = lerp(1.0, 1.12, ease(prog(t, 0, tSu))), pec = prog(t, tMa - 0.25, tSu);
    return (
      <g>
        <LuzDefs /><MisDefs />
        <Cam z={z} fx={560} fy={1000}>
          <FondoCocina t={t} mesa={1250} frio={0.3} />
          <Platano t={t} x={290} y={1120} s={1.05} r={-6} verde={1} pecas={0} boca="triste" mx={0.8} my={-0.3} />
          <Platano t={t} x={790} y={1110} s={1.2 * (1 + golpe(t, tPl, 0.3) * 0.06)} r={8} pecas={pec} boca={t > tMa ? 'risa' : 'feliz'} mx={-0.8} my={-0.4} brillo={ease(prog(t, tMa, tSu)) * 0.7} brazos={t > tMa ? 0.9 : -0.2} />
          <Lupa id="a1" x={300} y={1470} r={190} ang={30}>
            <rect x={-200} y={-200} width={400} height={400} fill="url(#pqPulpaV)" />
            <g>{Array.from({length: 12}, (_, i) => <circle key={i} cx={-140 + (i % 4) * 92 + (Math.floor(i / 4) % 2) * 46} cy={-110 + Math.floor(i / 4) * 100} r={44} fill="url(#pqAlmidon)" />)}</g>
          </Lupa>
          <path d="M290 1180 L300 1280" stroke="#fff" strokeWidth={6} strokeDasharray="12 10" opacity={0.7} />
          <Lupa id="a2" x={790} y={1470} r={190} ang={150}>
            <rect x={-200} y={-200} width={400} height={400} fill="url(#pqPulpa)" />
            {Array.from({length: 7}, (_, i) => <CuboAz key={i} t={t} x={-120 + (i % 3) * 110 + (Math.floor(i / 3) % 2) * 50} y={-90 + Math.floor(i / 3) * 100} s={0.7 * back(prog(t, tPl + i * 0.1, tPl + 0.25 + i * 0.1))} r={rnd(i, 4) * 30 - 15} />)}
          </Lupa>
        </Cam>
        <Vin />
      </g>
    );
  }
  const u = t - tSu, z = lerp(1.0, 1.08, ease(prog(t, tSu, d)));
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={z} fx={540} fy={1000}>
        <FondoPulpa t={t} />
        {Array.from({length: 9}, (_, i) => {
          const gx = 200 + (i % 3) * 330 + (Math.floor(i / 3) % 2) * 60 - 30, gy = 620 + Math.floor(i / 3) * 270;
          const parte = prog(t, tAl + 0.15 + i * 0.09, tAl + 0.75 + i * 0.09);
          return <Grano key={i} t={t} i={i} x={gx + Math.sin(t * 2 + i) * 6} y={gy + Math.cos(t * 2 + i) * 6} s={1.15} parte={parte} />;
        })}
        {t > tAz ? Array.from({length: 6}, (_, i) => <Estrella key={i} x={180 + rnd(i, 81) * 720} y={600 + rnd(i, 82) * 650} s={0.5 * golpe(t, tAz + i * 0.04, 0.5)} r={i * 20} />) : null}
        <Rot x={300} y={520 + 40} ax={200} ay={620} k={prog(t, tAl - 0.1, tAl + 0.2) * (1 - prog(t, tAz - 0.2, tAz))}>almidón</Rot>
        <Rot x={760} y={560} ax={870} ay={660} k={prog(t, tAz - 0.1, tAz + 0.15)}>azúcar</Rot>
        <Platano t={t} x={860} y={1420} s={0.7} r={-10} pecas={1} boca="risa" mx={-0.7} my={-0.6} brillo={0.3 + golpe(t, tAz, 0.8) * 0.6} corona={prog(t, tAz, tAz + 0.25)} />
        <g transform={`translate(380 1440) scale(${back(prog(u, 0.05, 0.3))})`}>
          <rect x={-300} y={-60} width={600} height={110} rx={30} fill="#FFF8E8" stroke={TIN} strokeWidth={6} />
          <Txt x={-140} y={18} s={46} c="#7C8288">ALMIDÓN</Txt>
          <path d="M-10 0 L60 0 M40 -18 L62 0 L40 18" stroke={ROJO} strokeWidth={9} fill="none" strokeLinecap="round" strokeLinejoin="round" />
          <Txt x={170} y={18} s={46} c={t > tAz ? VERDE : TIN}>AZÚCAR</Txt>
        </g>
      </Cam>
      <Vin />
    </g>
  );
};

// Rodaja de plátano (de frente)
const Rodaja: React.FC<{x: number; y: number; s?: number; r?: number}> = ({x, y, s = 1, r = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <ellipse rx={48} ry={44} fill="#F6E7B0" stroke="#E3C46A" strokeWidth={6} />
    {Array.from({length: 6}, (_, i) => <circle key={i} cx={Math.cos(i * 1.05) * 14} cy={Math.sin(i * 1.05) * 14} r={3.5} fill="#8A6A3A" />)}
  </g>
);

// Perilla de la cocina: ang en grados
const Perilla: React.FC<{x: number; y: number; s?: number; ang?: number}> = ({x, y, s = 1, ang = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <circle r={210} fill="#1A2A2C" opacity={0.6} />
    {[-120, -60, 0, 60, 120].map((a, i) => <rect key={a} x={-6} y={-200} width={12} height={i === 2 ? 44 : 28} rx={6} fill={i === 2 ? '#FFC928' : '#9FB2B4'} transform={`rotate(${a})`} />)}
    <g filter="url(#pqVMetal)"><circle r={150} fill="#C9D2D6" /><circle r={118} fill="#AEB9BE" /></g>
    <g transform={`rotate(${ang})`}><rect x={-28} y={-140} width={56} height={240} rx={26} fill="#E9EEF0" stroke="#7C878C" strokeWidth={4} /><rect x={-7} y={-130} width={14} height={60} rx={7} fill={ROJO} /></g>
  </g>
);

// Llamas azules alrededor del borde de la sartén
const Llamas: React.FC<{t: number; x: number; y: number; r: number; k?: number}> = ({t, x, y, r, k = 1}) => (
  <g transform={`translate(${x} ${y})`}>
    {Array.from({length: 18}, (_, i) => {
      const a = (i / 18) * 6.283, h = (36 + Math.sin(t * 17 + i * 2.1) * 10) * k;
      return <ellipse key={i} cx={Math.cos(a) * (r + h * 0.4)} cy={Math.sin(a) * (r + h * 0.4)} rx={16 * k + 4} ry={h} transform={`rotate(${(a * 180) / Math.PI + 90} ${Math.cos(a) * (r + h * 0.4)} ${Math.sin(a) * (r + h * 0.4)})`} fill="url(#pqLlama)" />;
    })}
  </g>
);

// e5 · «Súmale dos huevos, el pegamento, y licúa hasta que quede liso.»
const EscHuevos: React.FC<E> = ({t, d, c}) => {
  const tDo = c('dos'), tHu = c('huevos'), tPe = c('pegamento'), tLi = c('licúa'), tLs = c('liso');
  const p2 = t >= tLi;
  if (!p2) {
    const z = lerp(1.0, 1.08, ease(prog(t, 0, tLi)));
    const huevo = (i: number) => {
      const t0 = i ? tHu : tDo, cae = prog(t, t0 - 0.45, t0), x = i ? 610 : 400;
      return {x, y: lerp(720, 850, easeIn(cae)), roto: t > t0, k: prog(t, t0, t0 + 0.35)};
    };
    return (
      <g>
        <LuzDefs /><MisDefs />
        <Cam z={z} fx={560} fy={1020} rot={2}>
          <FondoCocina t={t + 5} mesa={1560} dx={-120} />
          <Silla x={880} y={1260} s={0.72} cartel="PEGAMENTO" luz={golpe(t, tPe, 0.6)} ok={prog(t, tPe, tPe + 0.25)} />
          <Licuadora id="h5" t={t} x={500} y={1340} s={1.02} r={-2} tapa={false}>
            <rect x={-200} y={-120} width={400} height={120} fill="#F1E3C2" />
            {Array.from({length: 5}, (_, i) => <Rodaja key={i} x={-90 + i * 46} y={lerp(-700, -150 - (i % 2) * 40, easeIn(prog(t, 0.02 + i * 0.05, 0.3 + i * 0.05)))} s={0.9} r={i * 30} />)}
            {[0, 1].map((i) => {
              const h = huevo(i);
              if (!h.roto) return null;
              return <g key={i} transform={`translate(${(i ? 60 : -60)} ${lerp(-560, -250 - i * 30, easeOut(h.k))})`}>
                <path d={blob(80, 8, 11 + i, 0.3)} fill="#FFFDF4" opacity={0.75} />
                <circle r={46} fill="url(#pqYema)" />
                <Cara t={t + i} x={0} y={-8} s={0.24} boca="risa" mx={i ? -0.4 : 0.4} sep={66} />
                <g transform={`translate(${i ? -56 : 56} ${-30 - 20 * h.k})`}><rect x={-12} y={-6} width={28} height={26} rx={10} fill="#FFC21F" stroke="#C57A0A" strokeWidth={3} /><rect x={-6} y={-32} width={12} height={30} rx={6} fill="#FFC21F" stroke="#C57A0A" strokeWidth={3} /></g>
              </g>;
            })}
          </Licuadora>
          {[0, 1].map((i) => {
            const h = huevo(i);
            if (!h.roto) return <Huevo key={i} t={t} x={h.x} y={h.y} s={0.55} r={(i ? -1 : 1) * 10} boca="feliz" my={1} brazos={1} />;
            return <g key={i}>
              {[-1, 1].map((l) => <g key={l} transform={`translate(${h.x + l * (40 + 160 * h.k)} ${lerp(h.y - 60, 1500, easeIn(h.k))}) rotate(${l * 120 * h.k})`} filter="url(#pqVHuevo)"><path d={l < 0 ? 'M0 -50 C-34 -50 -50 -14 -50 10 L-30 0 L-14 14 L0 0 Z' : 'M0 -50 C34 -50 50 -14 50 10 L30 0 L14 14 L0 0 Z'} fill="url(#pqHuevo)" /></g>)}
              <Chispa x={h.x} y={h.y - 70} k={h.k} s={1.1} c="#FFF6D8" />
            </g>;
          })}
          <Monton t={t} x={180} y={1560} s={0.6} boca="risa" mx={0.8} my={-0.8} nervio={0.4} />
        </Cam>
        <Vin />
      </g>
    );
  }
  const u = t - tLi, liso = prog(t, tLs - 0.1, tLs + 0.15), gira = 1 - liso;
  const z = lerp(1.25, 1.36, ease(prog(t, tLi, d)));
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={z} fx={540} fy={1060}>
        <FondoCocina t={t + 5} mesa={1560} dx={80} />
        <Licuadora id="h5b" t={t} x={540} y={1340} s={1.02} tapa={liso < 0.5} on={gira} gira={gira}>
          <path d={`M-220 ${-330 + Math.sin(t * 20) * 30 * gira} Q0 ${-330 + 120 * gira} 220 ${-330 - Math.sin(t * 20) * 30 * gira} L220 0 L-220 0 Z`} fill="url(#pqMasa)" />
          {gira > 0 ? Array.from({length: 8}, (_, i) => { const a = t * 12 + i * 0.8, rr = 30 + i * 14; return <path key={i} d={`M${Math.cos(a) * rr} ${-180 + Math.sin(a) * rr * 0.4} q34 -16 68 0`} stroke="#E8B451" strokeWidth={10} fill="none" strokeLinecap="round" opacity={gira} />; }) : null}
          {gira > 0 ? Array.from({length: 5}, (_, i) => { const a = t * 10 + i * 1.26; return <Rodaja key={i} x={Math.cos(a) * 100} y={-170 + Math.sin(a) * 60} s={0.7 * (1 - prog(u, 0, 0.9))} r={t * 500} />; }) : null}
          {liso > 0 ? <path d="M-170 -322 Q0 -300 170 -322" stroke="#FFF8DC" strokeWidth={12} fill="none" opacity={0.8 * liso} strokeLinecap="round" /> : null}
        </Licuadora>
        {liso > 0 ? (
          <g transform={`translate(${lerp(760, 620, ease(liso))} ${lerp(620, 700, ease(liso))}) rotate(-30)`}>
            <path d={`M-20 70 C${-20 + Math.sin(t * 6) * 10} 180 ${10} 260 0 ${300}`} stroke="#F8D67E" strokeWidth={22} fill="none" strokeLinecap="round" />
            <g filter="url(#pqVMetal)"><path d="M-70 0 A70 50 0 0 0 70 0 Z" fill="#B9C3C8" /><rect x={60} y={-12} width={260} height={22} rx={10} fill="#8E9AA0" /></g>
            <ellipse cx={0} cy={2} rx={66} ry={14} fill="#F8D67E" />
          </g>
        ) : null}
        <Huevo t={t} x={210} y={1560} s={0.4} boca="risa" mx={0.8} my={-0.6} brazos={1} />
        <Platano t={t} x={880} y={1490} s={0.6} r={-10} boca={liso > 0 ? 'risa' : 'o'} mx={-0.9} my={-0.7} />
        <Chispa x={540} y={1010} k={prog(t, tLs + 0.05, tLs + 0.4)} s={1.6} c="#FFF6D8" />
      </Cam>
      <Vin />
    </g>
  );
};

// e6 · «Ahora la sartén: ¿cuándo se voltea?»
const EscSarten: React.FC<E> = ({t, d, c}) => {
  const tSa = c('sartén'), tCu = c('cuándo'), tVo = c('voltea');
  const z = lerp(1.0, 1.1, ease(prog(t, 0, d)));
  const vap = ease(prog(t, tCu - 0.1, d));
  const rasca = t > tVo ? Math.sin(t * 22) * 8 : 0;
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={z} fx={540} fy={1060} rot={lerp(0, 4, prog(t, 0, d))}>
        <FondoEstufa t={t} />
        <Llamas t={t} x={540} y={1100} r={320} k={0.9 + golpe(t, tSa, 0.4) * 0.6} />
        <Sarten x={540} y={1100} s={1.0}>
          {[[-90, -60], [60, 40], [-20, 120]].map(([a, b], i) => <ellipse key={i} cx={a} cy={b} rx={24} ry={16} fill="#E8C84A" opacity={0.7} />)}
          <Txt x={0} y={60 - vap * 150} s={340} c="#FFFFFF" o={0.75 * vap}>?</Txt>
          <Vaho t={t} x={0} y={-40} w={260} n={6} alto={300} o={0.45} />
        </Sarten>
        <Espatula t={t} x={170} y={1150} s={0.9} r={-20 + rasca} boca={t > tCu ? 'o' : 'feliz'} mx={0.8} my={0.2} />
        <Reloj x={850} y={640} s={1.0} k={t > tCu ? (t - tCu) * 2 : 0} r={Math.sin(t * 8) * (t > tCu ? 6 : 0)} />
        <Frasco x={200} y={760} s={0.65} relleno="#F8D67E" nivel={0.8} tapa="#3C4448" etiqueta="MASA" />
        <Chispa x={540} y={760} k={prog(t, tSa, tSa + 0.4)} s={1.3} c="#8FD0FF" />
      </Cam>
      <Vin />
    </g>
  );
};

// e7 · «Fuego medio, unas gotas de aceite, un cuarto de taza.»
const EscVierte: React.FC<E> = ({t, d, c}) => {
  const tFu = c('Fuego'), tMe = c('medio'), tGo = c('gotas'), tAc = c('aceite'), tCu = c('cuarto'), tUn = tCu - 0.19, tTa = c('taza');
  if (t < tUn) {
    const ang = lerp(-120, 0, back(prog(t, tMe - 0.2, tMe + 0.1)));
    return (
      <g>
        <LuzDefs /><MisDefs />
        <Cam z={lerp(1.0, 1.06, prog(t, 0, tUn))} fx={540} fy={1020}>
          <FondoEstufa t={t + 2} />
          <Llamas t={t} x={760} y={1000} r={300} k={lerp(0.5, 1, prog(t, tMe - 0.2, tMe + 0.1)) + golpe(t, tFu, 0.3) * 0.3} />
          <Sarten x={760} y={1000} s={0.95}>
            {Array.from({length: 3}, (_, i) => {
              const cae = prog(t, tGo - 0.3 + i * 0.1, tGo + i * 0.1), patina = Math.max(0, t - tAc);
              if (cae <= 0) return null;
              const x = -80 + i * 80 + Math.sin(patina * 5 + i * 2) * 70 * Math.min(1, patina * 3), y = lerp(-500, -40 + i * 50, easeIn(cae)) + Math.cos(patina * 4 + i) * 50 * Math.min(1, patina * 3);
              return <g key={i} transform={`translate(${x} ${y})`}>
                <path d="M0 -40 C22 -10 26 6 26 16 C26 32 14 40 0 40 C-14 40 -26 32 -26 16 C-26 6 -22 -10 0 -40 Z" fill="#F2C53A" stroke="#C89416" strokeWidth={4} />
                <circle cx={-8} cy={8} r={7} fill="#FFF6C8" />
                <Cara t={t + i} x={0} y={14} s={0.14} boca="risa" sep={70} />
                <Chispa x={0} y={0} k={prog(t, tAc + i * 0.08, tAc + 0.35 + i * 0.08)} s={0.6} />
              </g>;
            })}
          </Sarten>
          <g transform={`translate(${lerp(960, 820, ease(prog(t, tGo - 0.5, tGo - 0.2)))} ${lerp(760, 660, ease(prog(t, tGo - 0.5, tGo - 0.2)))}) rotate(${lerp(0, 140, ease(prog(t, tGo - 0.5, tGo - 0.2)))})`} filter="url(#pqVMetal)">
            <rect x={-50} y={-130} width={100} height={210} rx={30} fill="#E3B530" opacity={0.85} /><rect x={-18} y={-190} width={36} height={70} rx={10} fill="#3C4448" />
          </g>
          <Perilla x={250} y={1260} s={0.95} ang={ang} />
          <Rot x={250} y={960} ax={250} ay={1080} k={prog(t, tMe, tMe + 0.2)}>MEDIO</Rot>
          <Espatula t={t} x={230} y={640} s={0.6} r={70} boca="feliz" mx={0.6} my={0.6} />
        </Cam>
        <Vin />
      </g>
    );
  }
  const pos: P[] = [{x: -125, y: -125}, {x: 125, y: -125}, {x: -125, y: 125}, {x: 125, y: 125}];
  const tk = (i: number) => tCu - 0.1 + i * 0.22;
  const idx = clamp(Math.floor((t - tCu + 0.1) / 0.22), 0, 3);
  const tz = pos[idx];
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={lerp(1.08, 1.0, ease(prog(t, tUn, d)))} fx={540} fy={1060}>
        <FondoEstufa t={t + 2} />
        <Llamas t={t} x={540} y={1080} r={350} k={0.9} />
        <Sarten x={540} y={1080} s={1.12}>
          {pos.map((p, i) => {
            const k = prog(t, tk(i), tk(i) + 0.3);
            return k > 0 ? <g key={i}><Panqueque t={t} x={p.x} y={p.y} s={0.55 * easeOut(k)} coc={0} dormido={k > 0.9} cara={k > 0.5} filtro={false} />
              <g transform={`translate(${p.x + 70} ${p.y - 70}) scale(${back(prog(t, tk(i) + 0.15, tk(i) + 0.35))})`}><circle r={30} fill={ROJO} stroke={TIN} strokeWidth={4} /><Txt x={0} y={13} s={38} c="#fff">{i + 1}</Txt></g>
            </g> : null;
          })}
        </Sarten>
        <g transform={`translate(${540 + tz.x * 1.12 + 120} ${1080 + tz.y * 1.12 - 200}) rotate(${-100 + Math.sin(t * 10) * 4})`}>
          <Taza x={0} y={0} s={0.7 * back(prog(t, tUn, tUn + 0.2))} r={0} texto="¼" lleno="#F8D67E" />
        </g>
        {t > tCu - 0.1 && t < tk(3) + 0.25 ? <path d={`M${540 + tz.x * 1.12 + 70} ${1080 + tz.y * 1.12 - 160} Q${540 + tz.x * 1.12 + 20} ${1080 + tz.y * 1.12 - 80} ${540 + tz.x * 1.12} ${1080 + tz.y * 1.12}`} stroke="#F8D67E" strokeWidth={26} fill="none" strokeLinecap="round" /> : null}
        <Chispa x={540} y={1080} k={prog(t, tTa, tTa + 0.4)} s={1.8} />
      </Cam>
      <Vin />
    </g>
  );
};

// e8 · «Burbujas y bordes firmes: ¡voltea!»
const EscVoltea: React.FC<E> = ({t, d, c}) => {
  const tBu = c('Burbujas'), tBo = c('bordes'), tFi = c('firmes'), tVo = c('voltea');
  const vu = prog(t, tVo, tVo + 0.36), sube = Math.sin(vu * Math.PI);
  const z = lerp(1.0, 1.12, ease(prog(t, 0, tVo))) - 0.1 * ease(prog(t, tVo - 0.1, tVo + 0.2));
  const borde = prog(t, tBo - 0.1, tFi + 0.1);
  const lupaA = lerp(-150, 20, ease(prog(t, tBo - 0.1, tVo)));
  const la = (lupaA * Math.PI) / 180;
  const esp = ease(prog(t, tVo - 0.3, tVo));
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={z} fx={540} fy={1060}>
        <FondoEstufa t={t + 4} />
        <Llamas t={t} x={540} y={1160} r={470} k={1} />
        <Sarten x={540} y={1160} s={1.5}>
          <Panqueque t={t} x={-250} y={170} s={0.45} coc={0.3} bur={1} cara={false} filtro={false} />
        </Sarten>
        <g transform={`translate(540 ${1160 - sube * 520}) rotate(${vu * 30}) scale(1 ${vu > 0 && vu < 1 ? Math.abs(Math.cos(vu * Math.PI)) : 1})`}>
          <Panqueque t={t} x={0} y={0} s={1.5} coc={vu > 0.5 ? 1 : lerp(0.05, 0.3, borde)} bur={vu > 0.5 ? 0 : prog(t, tBu - 0.05, tBo + 0.2)} boca={vu > 0 ? 'risa' : t > tBo ? 'o' : 'feliz'} mx={Math.cos(la)} my={Math.sin(la)} />
          {borde > 0 && vu < 0.5 ? <circle r={222} fill="none" stroke="#B9802F" strokeWidth={20 * borde} opacity={0.75} /> : null}
        </g>
        {t < tVo ? <Lupa id="v8" x={540 + Math.cos(la) * 230} y={1160 + Math.sin(la) * 230} r={120} ang={lupaA}>
          <rect x={-130} y={-130} width={260} height={260} fill="#1A1C20" />
          <circle cx={-Math.cos(la) * 230 * 2} cy={-Math.sin(la) * 230 * 2} r={460} fill="url(#pqDorado)" stroke="#9A5518" strokeWidth={40 * borde} />
        </Lupa> : null}
        <Espatula t={t} x={lerp(1150, 760, esp) - sube * 80} y={lerp(1400, 1260, esp) - sube * 120} s={1.0} r={lerp(-60, -100, esp) - sube * 30} boca={vu > 0 ? 'risa' : 'feliz'} mx={-0.8} my={-0.6} />
        <Chispa x={540} y={1160} k={prog(t, tVo + 0.36, tVo + 0.7)} s={2.2} />
        {Array.from({length: 5}, (_, i) => <Estrella key={i} x={540 + Math.cos(i * 1.26) * 330} y={1160 + Math.sin(i * 1.26) * 330} s={0.6 * golpe(t, tVo + 0.36, 0.4)} r={i * 30} />)}
        <Reloj x={870} y={640} s={0.9} k={t * 0.5} />
      </Cam>
      <Vin />
    </g>
  );
};

// e9 · «Salen cuatro en quince minutos; dos por persona, unas 200 calorías sin fruta.»
const EscPlatos: React.FC<E> = ({t, d, c}) => {
  const tCu = c('cuatro'), tQu = c('quince'), tMi = c('minutos'), tDo = c('dos'), tPe = c('persona'), tFr = c('fruta'), t200 = c('calorías') - 0.37;
  if (t < t200) {
    const p2 = t >= tDo;
    const z = p2 ? lerp(1.04, 1.12, ease(prog(t, tDo, t200))) : lerp(1.0, 1.05, prog(t, 0, tDo));
    const fy = p2 ? 1160 : 1000;
    const destino = (i: number): P => i < 2 ? {x: 270, y: 1360} : {x: 810, y: 1360};
    return (
      <g>
        <LuzDefs /><MisDefs />
        <Cam z={z} fx={540} fy={fy}>
          <FondoMesa t={t} />
          <Plato x={540} y={960} s={0.78} />
          <Plato x={270} y={1360} s={0.62} />
          <Plato x={810} y={1360} s={0.62} />
          {[0, 1, 2, 3].map((i) => {
            const mv = ease(prog(t, (i < 2 ? tDo : tPe) - 0.1 + (i % 2) * 0.12, (i < 2 ? tDo : tPe) + 0.25 + (i % 2) * 0.12));
            const pilaX = 540 + (i % 2 ? 10 : -10), pilaY = 990 - i * 24;
            const dd = destino(i);
            return <Panqueque key={i} t={t} x={lerp(pilaX, dd.x + (i % 2) * 14, mv)} y={lerp(pilaY, dd.y - (i % 2) * 22, mv) - Math.sin(mv * Math.PI) * 90} s={0.82} coc={1} cara={i === 3 || mv > 0.9} boca="risa" mx={0} my={-0.5} />;
          })}
          {!p2 ? [0, 1, 2, 3].map((i) => <g key={i} transform={`translate(${380 + i * 107} 760) scale(${back(prog(t, tCu - 0.1 + i * 0.08, tCu + 0.15 + i * 0.08))})`}><circle r={40} fill={ROJO} stroke={TIN} strokeWidth={5} /><Txt x={0} y={17} s={48} c="#fff">{i + 1}</Txt></g>) : null}
          <g transform={`translate(${p2 ? 540 : 860} ${p2 ? 900 : 620})`}>
            <Reloj x={0} y={0} s={p2 ? 0.8 : 1.15} k={ease(prog(t, tQu - 0.1, tMi + 0.4)) * 1} />
            {t > tQu ? <g transform={`translate(0 160) scale(${back(prog(t, tQu, tQu + 0.25))})`}><rect x={-110} y={-44} width={220} height={80} rx={24} fill="#FFF8E8" stroke={TIN} strokeWidth={5} /><Txt x={0} y={14} s={46} c={TIN}>15 min</Txt></g> : null}
          </g>
          <g transform={`translate(${p2 ? 120 : 170} ${p2 ? 1120 : 720})`}><Sombra x={0} y={60} rx={90} ry={20} /><g filter="url(#pqVHuevo)"><circle r={78} fill="#FBFAF6" /><circle r={56} fill="#6B3A1E" /></g><circle cx={-16} cy={-14} r={12} fill="#A9643A" opacity={0.6} /></g>
          {p2 ? <Espatula t={t} x={lerp(540, 860, ease(prog(t, tPe - 0.2, tPe + 0.2)))} y={1060} s={0.7} r={lerp(-30, 30, ease(prog(t, tPe - 0.2, tPe + 0.2)))} boca="risa" mx={0} my={0.6} /> : null}
          {p2 ? [270, 810].map((x, i) => <g key={x} transform={`translate(${x} 1120) scale(${back(prog(t, (i ? tPe : tDo) + 0.2, (i ? tPe : tDo) + 0.4))})`}><circle r={44} fill={VERDE} stroke={TIN} strokeWidth={5} /><Txt x={0} y={18} s={50} c="#fff">2</Txt></g>) : null}
        </Cam>
        <Vin />
      </g>
    );
  }
  const z = lerp(1.0, 1.06, ease(prog(t, t200, d)));
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={z} fx={540} fy={1040}>
        <FondoMesa t={t + 3} />
        <Plato x={560} y={1060} s={1.45}>
          <Panqueque t={t} x={-30} y={20} s={1.15} coc={1} cara={false} />
          <Panqueque t={t} x={20} y={-30} s={1.15} coc={1} boca="risa" mx={0.4} my={-0.6} />
        </Plato>
        <g transform={`translate(${lerp(1300, 700, easeOut(prog(t, t200 - 0.2, t200)))} 760) rotate(-8) scale(${1 + golpe(t, t200, 0.25) * 0.15})`}>
          <rect x={-230} y={-80} width={460} height={160} rx={40} fill="#FFC928" stroke={TIN} strokeWidth={8} />
          <Txt x={0} y={30} s={86} c={TIN}>≈ 200 kcal</Txt>
        </g>
        <g transform="translate(150 1420)">
          {[[-40, 0], [40, 30], [0, -60]].map(([a, b], i) => <Rodaja key={i} x={a} y={b} s={0.9} r={i * 40} />)}
          <path d="M60 -100 C110 -100 120 -40 90 0 C70 26 40 26 30 0 C10 -40 20 -100 60 -100 Z" fill="#E2373A" />
          <path d="M40 -104 L60 -126 L80 -104" stroke="#3E8A3A" strokeWidth={10} fill="none" strokeLinecap="round" />
        </g>
        <Rot x={300} y={1240} ax={170} ay={1360} k={prog(t, tFr - 0.15, tFr + 0.1)}>fruta aparte</Rot>
        <Fuente x={540} y={1490} texto="USDA" k={prog(t, t200 + 0.2, t200 + 0.45)} />
        <Vaho t={t} x={560} y={900} w={260} n={6} alto={300} o={0.4} />
      </Cam>
      <Vin />
    </g>
  );
};

// e10 · «Cero harina: el dulce lo puso el plátano que ibas a tirar.»
const EscFinal: React.FC<E> = ({t, d, c}) => {
  const tCe = c('Cero'), tHa = c('harina'), tDu = c('dulce'), tPl = c('plátano'), tTi = c('tirar');
  const p2 = t >= tDu;
  const z = p2 ? lerp(1.02, 0.94, ease(prog(t, tDu, d))) : lerp(1.2, 1.14, prog(t, 0, tDu));
  const fy = p2 ? 1040 : 860;
  const ok = (i: number) => prog(t, tHa - 0.25 + i * 0.13, tHa + 0.05 + i * 0.13);
  const salta = p2 ? Math.sin(prog(t, tDu, tDu + 0.4) * Math.PI) * 70 : 0;
  const cierra = easeIn(prog(t, tTi - 0.15, tTi + 0.05));
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={z} fx={540} fy={fy}>
        <FondoEnci t={t + 6} calido={p2 ? 0.4 + 0.6 * prog(t, tDu, d) : 0.3} />
        <Silla x={230} y={880} s={0.92} cartel="HARINA" tacha={1} ok={ok(0)}>
          <Monton t={t} x={0} y={-10} s={0.72} boca={ok(0) > 0.5 ? 'risa' : 'feliz'} mx={0.5} my={0.3} nervio={0.3} sq={golpe(t, tHa + 0.05, 0.3)} />
        </Silla>
        <Silla x={540} y={880} s={0.92} cartel="AZÚCAR" tacha={1} ok={ok(1)}>
          <Platano t={t} x={0} y={-60 - salta} s={0.66} r={-8} pecas={1} corona={1} boca={t > tTi ? 'risa' : 'risa'} mx={p2 ? 0.8 : 0} my={p2 ? 0.4 : 0.3} brazos={0} saluda={p2 && t < tTi ? 1 : 0} lengua={prog(t, tTi, tTi + 0.15)} brillo={golpe(t, tPl, 0.6)} />
        </Silla>
        <Silla x={850} y={880} s={0.92} cartel="PEGAMENTO" tacha={1} ok={ok(2)}>
          <Huevo t={t} x={-50} y={-6} s={0.38} boca="risa" mx={-0.5} brazos={ok(2)} />
          <Huevo t={t} x={50} y={-6} s={0.38} boca="risa" mx={-0.5} brazos={ok(2)} />
        </Silla>
        {[0, 1, 2].map((i) => <Chispa key={i} x={[230, 540, 850][i]} y={620} k={prog(t, tHa + 0.05 + i * 0.13, tHa + 0.45 + i * 0.13)} c="#7CF0A8" />)}
        <Plato x={470} y={1360} s={0.8}><PilaCorte x={0} y={60} s={0.9} n={4} /></Plato>
        <Vaho t={t} x={470} y={1160} w={200} n={6} alto={300} o={0.5} />
        <Cubo x={860} y={1180} s={0.75} tapa={1 - cierra} />
        <Chispa x={860} y={1170} k={prog(t, tTi + 0.05, tTi + 0.4)} s={1.1} c="#fff" />
        {p2 ? Array.from({length: 14}, (_, i) => {
          const q = prog(t, tDu + rnd(i, 91) * 0.5, tDu + 1.6 + rnd(i, 91) * 0.5);
          return q > 0 && q < 1 ? <rect key={i} x={120 + rnd(i, 92) * 840} y={560 + q * 900} width={18} height={30} rx={4} fill={[ROJO, '#FFC928', '#3FBF77', '#7FCDBE'][i % 4]} transform={`rotate(${q * 600 + i * 40} ${130 + rnd(i, 92) * 840} ${575 + q * 900})`} /> : null;
        }) : null}
        <Chispa x={540} y={640} k={prog(t, tCe, tCe + 0.4)} s={1.4} c="#FFC928" />
      </Cam>
      <Vin />
    </g>
  );
};

// Móvil de mano pequeño con flecha de enviar
const MovilMano: React.FC<{t: number; x: number; y: number; s?: number; r?: number; pulso?: number}> = ({x, y, s = 1, r = 0, pulso = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <g filter="url(#pqVMetal)"><rect x={-90} y={-170} width={180} height={340} rx={30} fill="#1B2224" /></g>
    <rect x={-76} y={-150} width={152} height={300} rx={18} fill="#F7F3E8" />
    <rect x={-76} y={-150} width={152} height={50} fill={VERDE} />
    <g transform={`translate(0 0) scale(${1 + golpe(pulso, 0, 0.3) * 0.2})`}><circle r={46} fill={VERDE} /><path d="M-22 -18 L28 0 L-22 18 L-14 0 Z" fill="#fff" /></g>
    <path d="M-30 90 C-30 70 0 70 0 92 C0 70 30 70 30 90 C30 110 0 124 0 130 C0 124 -30 110 -30 90 Z" fill={ROJO} />
  </g>
);

// e11+e12 · «Mándaselo a quien tira los plátanos manchados.» «Hoy, usa el plátano más manchado del frutero.»
const EscFrutero: React.FC<E> = ({t, d, c}) => {
  const tMa = c('Mándaselo'), tTi = c('tira'), tMn = c('manchados'), tHoy = c('Hoy'), tMas = c('más'), tMd = c('manchado', 1), tFr = c('frutero');
  if (t < tHoy) {
    const cae = prog(t, tTi, tTi + 0.18), recoge = prog(t, tTi + 0.18, tTi + 0.4);
    const dy = 170 * easeIn(cae) * (1 - ease(recoge));
    const vuela = prog(t, tMa, tMa + 0.6);
    return (
      <g>
        <LuzDefs /><MisDefs />
        <Cam z={lerp(1.0, 1.1, ease(prog(t, 0, tHoy)))} fx={560} fy={1060}>
          <FondoCocina t={t + 8} mesa={1400} dx={60} calido={0.15} />
          <Frutero x={200} y={1430} s={0.75}>
            <Platano t={t} x={0} y={-50} s={0.75} r={-10} pecas={0.7} boca="o" mx={1} my={-0.5} />
          </Frutero>
          <Cubo x={760} y={1250} s={0.9} tapa={1} />
          <Platano t={t} x={760} y={930 + dy} s={1.0} r={60} pecas={1} boca={cae > 0 && recoge < 1 ? 'o' : 'triste'} mx={-0.6} my={dy > 20 ? 1 : -0.3} brillo={golpe(t, tMn, 0.6) * 0.9} brazos={cae > 0 && recoge < 1 ? 1 : 0.2} />
          {t > tMn ? Array.from({length: 4}, (_, i) => <Estrella key={i} x={700 + rnd(i, 3) * 140} y={820 + rnd(i, 4) * 220 + dy} s={0.35 * golpe(t, tMn + i * 0.05, 0.5)} r={i * 30} />) : null}
          <Mano x={lerp(830, 840, recoge) + 8} y={810 + (cae > 0 && recoge < 1 ? dy + 60 : 0)} s={0.8} r={-40} agarra={cae > 0 && recoge < 0.6 ? 0 : 1} />
          <g transform={`translate(${lerp(-200, 230, easeOut(prog(t, 0, 0.3)))} 930)`}>
            <Mano x={0} y={60} s={0.8} r={200} agarra={0.6} manga="#C86A4A" />
            <MovilMano t={t} x={20} y={-30} s={0.9} r={-8} pulso={t - tMa} />
          </g>
          {vuela > 0 && vuela < 1 ? <g transform={`translate(${lerp(260, 1150, vuela)} ${930 - Math.sin(vuela * Math.PI) * 300}) rotate(${-20 + vuela * 30})`}>
            <path d="M-60 -30 L70 0 L-60 30 L-36 0 Z" fill="#fff" stroke={VERDE} strokeWidth={6} strokeLinejoin="round" />
            {[1, 2, 3].map((k) => <line key={k} x1={-70 - k * 30} y1={k * 6 - 12} x2={-90 - k * 30} y2={k * 6 - 12} stroke="#fff" strokeWidth={6} strokeLinecap="round" opacity={0.7} />)}
          </g> : null}
          <Licuadora id="f11" t={t} x={420} y={1220} s={0.38}><rect x={-140} y={-260} width={280} height={260} fill="#F8D67E" /></Licuadora>
        </Cam>
        <Vin />
      </g>
    );
  }
  const u = t - tHoy;
  const mano = ease(prog(t, tHoy, tMd + 0.1)), coge = prog(t, tFr, tFr + 0.2);
  const adelante = back(prog(t, tMas - 0.05, tMd + 0.1));
  const xs = [-330, -110, 110, 330];
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={lerp(1.08, 1.0, ease(prog(u, 0, d - tHoy)))} fx={540} fy={1080}>
        <FondoCocina t={t + 8} mesa={1360} dx={-200} calido={0.35} />
        <Licuadora id="f12" t={t} x={140} y={1120} s={0.36}><rect x={-140} y={-200} width={280} height={200} fill="#E6C487" /></Licuadora>
        <Frutero x={540} y={1420} s={1.5}>
          {xs.map((x, i) => {
            const yo = i === 3;
            return <Platano key={i} t={t} x={x * 0.62} y={-150 + (yo ? 40 * adelante : 0) - (yo ? 100 * coge : 0)} s={yo ? 0.62 * (1 + 0.18 * adelante) : 0.58} r={-76 + i * 3} verde={[1, 0.55, 0.15, 0][i]} pecas={[0, 0.12, 0.4, 1][i]} boca={yo ? 'risa' : i === 0 ? 'triste' : 'feliz'} mx={-0.8} my={0} corona={yo ? 1 : 0} />;
          })}
        </Frutero>
        <Mano x={lerp(-100, 760, mano)} y={lerp(980, 1050, mano) - 150 * coge} s={0.8} r={160 + Math.sin(t * 8) * 4 * (1 - mano)} agarra={coge} manga="#C86A4A" />
        <g transform={`translate(${540 + 330 * 0.96} ${860 - 30 * Math.sin(prog(t, tMd, tMd + 0.3) * Math.PI)}) scale(${back(prog(t, tMd - 0.1, tMd + 0.15)) * (1 - coge)})`}>
          <path d="M-40 -60 L40 -60 L40 0 L70 0 L0 70 L-70 0 L-40 0 Z" fill="#FFC928" stroke={TIN} strokeWidth={5} strokeLinejoin="round" />
        </g>
        <g transform={`translate(${540 + 330 * 0.96 - 120} 760) scale(${back(prog(t, tFr - 0.05, tFr + 0.2))})`}><circle r={50} fill={VERDE} stroke={TIN} strokeWidth={6} /><path d="M-22 0 L-6 17 L24 -16" stroke="#fff" strokeWidth={11} fill="none" strokeLinecap="round" strokeLinejoin="round" /></g>
        <Chispa x={860} y={1080} k={prog(t, tFr, tFr + 0.35)} s={1.2} />
      </Cam>
      <Vin />
    </g>
  );
};

// Reloj de pared
const RelojPared: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <g filter="url(#pqVPer)"><circle r={90} fill="#F4EEDD" /></g>
    <circle r={78} fill="none" stroke="#5C3A22" strokeWidth={8} />
    <rect x={-5} y={-62} width={10} height={64} rx={5} fill={TIN} />
    <rect x={-50} y={-5} width={52} height={10} rx={5} fill={TIN} />
    <circle r={8} fill={ROJO} />
  </g>
);

// Encimera de delante (tapa el cuerpo de la persona)
const Delante: React.FC<{y: number}> = ({y}) => (
  <g>
    <rect x={-400} y={y} width={1880} height={900} fill="url(#pqMad)" />
    <rect x={-400} y={y} width={1880} height={900} fill="#fff" filter="url(#madera)" opacity={0.5} />
    <rect x={-400} y={y} width={1880} height={18} fill="#FFE2B0" opacity={0.7} />
  </g>
);

// e13 · «Quieres desayunar mejor, pero cada receta parece pedir diez ingredientes.»
const EscProblema: React.FC<E> = ({t, d, c}) => {
  const tDe = c('desayunar'), tPe = c('pero'), tCa = c('cada'), tRe = c('receta'), tDi = c('diez'), tIn = c('ingredientes');
  const p2 = t >= tPe;
  const rasca = prog(t, tDi - 0.2, tDi + 0.1);
  const manoI: P = rasca > 0 ? {x: lerp(-200, -120, rasca), y: lerp(240, -330, ease(rasca)) + Math.sin(t * 24) * 10 * rasca} : {x: -200, y: 240};
  const manoD: P = {x: 170, y: lerp(-20, 40, prog(t, tCa, tCa + 0.4))};
  const cascada = ease(prog(t, tCa - 0.1, tIn + 0.4));
  const z = p2 ? lerp(0.98, 1.04, ease(prog(t, tPe, d))) : lerp(1.32, 1.4, prog(t, 0, tPe));
  const fx = p2 ? 560 : 520, fy = p2 ? 1060 : 1000;
  const PX = 420, PY = 1150, S = 0.95;
  const movil = {x: PX + manoD.x * S, y: PY + manoD.y * S};
  const frascos: [number, string, string, string][] = [[640, '#FFFFFF', '#3C4448', 'SAL'], [760, '#F4EEDD', '#C8392A', 'AZÚCAR'], [880, '#F1E3C2', '#7C8A3A', 'HARINA'], [990, '#FFF8E8', '#4F7FB8', 'LECHE'], [700, '#F6D45A', '#C89416', ''], [830, '#5A3418', '#2A3034', ''], [950, '#FFFFFF', '#E3A126', '']];
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={z} fx={fx} fy={fy}>
        <FondoCocina t={t + 10} mesa={1420} frio={0.45} />
        <RelojPared x={850} y={760} s={0.8} />
        <Persona t={t} x={PX} y={PY} s={S} boca={t < tCa ? 'feliz' : t < tDi ? 'o' : 'triste'} mx={0.7} my={0.6} manoI={manoI} manoD={manoD} ceja={rasca}
          enManoD={<g transform="rotate(-12)"><g filter="url(#pqVMetal)"><rect x={-70} y={-130} width={140} height={250} rx={24} fill="#1B2224" /></g><rect x={-58} y={-114} width={116} height={218} rx={14} fill="#F7F3E8" />{Array.from({length: 6}, (_, i) => <rect key={i} x={-46} y={-100 + i * 34} width={92 - (i % 3) * 18} height={16} rx={8} fill="#B9B2A0" />)}</g>} />
        <Delante y={1440} />
        {Array.from({length: 7}, (_, i) => {
          const [x, rel, tp, et] = frascos[i];
          const k = back(prog(t, tDi - 0.5 + i * 0.09, tDi - 0.25 + i * 0.09));
          const tam = Math.sin(t * 9 + i) * 5 * prog(t, tDi, tDi + 0.2);
          return k > 0 ? <Frasco key={i} x={x} y={i < 4 ? 1450 : 1450 - 250} s={0.62 * k} r={tam} relleno={rel} nivel={0.8} tapa={tp} etiqueta={et || undefined} /> : null;
        })}
        {cascada > 0 ? (
          <g>
            <path d={`M${movil.x - 50} ${movil.y + 100} L${movil.x + 50} ${movil.y + 100} L${movil.x + 70 - 120 * cascada} ${movil.y + 100 + 520 * cascada} L${movil.x - 70 - 120 * cascada} ${movil.y + 100 + 520 * cascada} Z`} fill="#FFFDF4" stroke="#D9CFB8" strokeWidth={4} />
            {Array.from({length: Math.floor(cascada * 12)}, (_, i) => { const q = (i + 0.5) / 12; return <rect key={i} x={movil.x - 40 - 120 * q * cascada} y={movil.y + 110 + q * 520 * cascada} width={70 - (i % 3) * 14} height={12} rx={6} fill="#9A917E" />; })}
            <ellipse cx={movil.x - 90 - 120 * cascada} cy={movil.y + 640 * cascada} rx={90 * cascada} ry={40 * cascada} fill="#FFFDF4" stroke="#D9CFB8" strokeWidth={4} />
          </g>
        ) : null}
        {t > tDi ? <g transform={`translate(${movil.x + 150} ${movil.y - 90}) scale(${back(prog(t, tDi, tDi + 0.25))})`}><circle r={62} fill={ROJO} stroke={TIN} strokeWidth={6} /><Txt x={0} y={22} s={64} c="#fff">10</Txt></g> : null}
        <Vaho t={t} x={250} y={1360} w={60} n={4} alto={200} o={0.3 * (1 - prog(t, 0, d))} />
        <g transform="translate(250 1440)"><g filter="url(#pqVHuevo)"><path d="M-50 -90 L50 -90 L44 0 L-44 0 Z" fill="#F4EEDD" /></g><path d="M50 -70 Q86 -60 50 -24" stroke="#F4EEDD" strokeWidth={14} fill="none" /></g>
        <Chispa x={movil.x} y={movil.y} k={prog(t, tRe, tRe + 0.4)} s={1.1} c="#FFFFFF" />
        {p2 ? null : <Estrella x={600} y={760} s={0.5 * golpe(t, tDe, 0.6)} />}
      </Cam>
      <Vin />
    </g>
  );
};

// e14 · «Con Caluru sigues un paso, luego otro, y cocinar deja de darte miedo.»
const EscCaluru: React.FC<E> = ({t, d, c}) => {
  const tCa = c('Caluru'), tPa = c('paso'), tLu = c('luego'), tOt = c('otro'), tDe = c('deja'), tMi = c('miedo');
  const plano = t < tLu ? 0 : t < tDe ? 1 : 2;
  const z = plano === 0 ? lerp(1.0, 1.05, prog(t, 0, tLu)) : plano === 1 ? lerp(1.3, 1.38, prog(t, tLu, tDe)) : lerp(1.06, 1.0, ease(prog(t, tDe, d)));
  const fx = plano === 1 ? 720 : 540, fy = plano === 1 ? 1060 : 1040;
  const sube = ease(prog(t, tDe, tMi));
  const manoI: P = {x: lerp(-200, -190, sube), y: lerp(240, -260, sube)};
  const paso2 = t >= tOt - 0.15;
  const mini = <Licuadora id={paso2 ? 'mc2' : 'mc1'} t={t} x={0} y={60} s={0.3} gira={paso2 && t < tMi ? 1 : 0} on={1}><rect x={-200} y={-300} width={400} height={300} fill={paso2 ? '#F8D67E' : '#F1E3C2'} /></Licuadora>;
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={z} fx={fx} fy={fy}>
        <FondoCocina t={t + 10} mesa={1420} calido={1} />
        <RelojPared x={520} y={700} s={0.7} />
        <Persona t={t} x={300} y={1150} s={0.9} boca={plano === 2 ? 'risa' : 'feliz'} mx={plano === 2 ? 0.2 : 0.9} my={plano === 2 ? -0.3 : 0.4} manoI={manoI} manoD={{x: 210, y: 250}}
          enManoI={sube > 0.1 ? <Espatula t={t} x={0} y={-90} s={0.55} r={10} boca="risa" mx={0.5} /> : undefined} />
        <Delante y={1440} />
        <Frasco x={130} y={1460} s={0.55} relleno="#E6C487" nivel={0.5} tapa="#7C8A3A" etiqueta="AVENA" />
        <Huevo t={t} x={290} y={1470} s={0.32} boca="feliz" mx={1} my={-0.3} />
        <Huevo t={t} x={370} y={1475} s={0.3} boca="feliz" mx={1} my={-0.3} />
        <Platano t={t} x={500} y={1420} s={0.55} r={-6} pecas={1} boca="risa" mx={1} my={-0.5} />
        <Vaho t={t} x={700} y={900} w={300} n={5} alto={300} o={0.25} />
        <Movil id="cal" x={735} y={1060} s={0.68} r={2} titulo="Caluru" sub="Modo cocina" brillo={golpe(t, tCa, 0.6)}>
          {!paso2 ? <PantallaCocina t={t} t0={-1} paso="Paso 1" lineas={['Licúa la avena', 'hasta hacer harina']} dibujo={mini} tiempo="✓" tIni={0} tFin={tPa} />
            : <PantallaCocina t={t} t0={tOt - 0.15} paso="Paso 2" lineas={['Suma plátano', 'y dos huevos;', 'licúa hasta liso']} dibujo={mini} tiempo="✓" tIni={tOt} tFin={tMi} />}
          {!paso2 && t > tPa ? <g transform={`translate(220 -300) scale(${back(prog(t, tPa, tPa + 0.2))})`}><circle r={50} fill={VERDE} stroke={TIN} strokeWidth={6} /><path d="M-22 0 L-6 17 L24 -16" stroke="#fff" strokeWidth={11} fill="none" strokeLinecap="round" strokeLinejoin="round" /></g> : null}
        </Movil>
        <Chispa x={720} y={760} k={prog(t, tOt - 0.1, tOt + 0.3)} s={1.4} c="#7CF0A8" />
      </Cam>
      <Vin />
    </g>
  );
};

// e15 · «Si tienes iPhone, comenta APP y te envío Caluru.»
const EscCta: React.FC<E> = ({t, d, c}) => {
  const tIp = c('iPhone'), tCo = c('comenta'), tAp = c('APP'), tEn = c('envío'), tCal = c('Caluru');
  const z = t < d - 0.5 ? lerp(1.0, 1.06, ease(prog(t, 0, d - 0.5))) : lerp(1.06, 1.0, ease(prog(t, d - 0.5, d)));
  const app = 1 + golpe(t, tAp, 0.35) * 0.18;
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={z} fx={540} fy={1000}>
        <FondoEnci t={t + 12} calido={0.7} />
        <ComentarioAPP t={t} tCom={tCo} tApp={-1} tEnv={tEn} y={680} escribe={false} tarjetaPos={{x: 470, y: 960}} tarjetaDesde="izquierda" tarjetaSub="enlace enviado"
          avatar={<Platano t={t} x={0} y={-10} s={0.28} r={-10} pecas={1} cara={false} />} />
        <g transform={`translate(328 760) scale(${app})`}><Txt x={0} y={0} s={150} c="#1E6A4A" a="start" ls={10}>APP</Txt></g>
        <g transform={`translate(0 ${(1 - back(prog(t, tIp - 0.1, tIp + 0.25))) * 900})`}>
          <Movil id="cta" x={800} y={1230} s={0.46} r={6} titulo="Caluru" sub="Modo cocina" brillo={golpe(t, tCal, 0.6)}>
            <PantallaCocina t={t} t0={-1} paso="Paso 2" lineas={['Suma plátano', 'y dos huevos']} tiempo="✓" tIni={0} tFin={tEn} />
          </Movil>
        </g>
        <Plato x={250} y={1420} s={0.55}><PilaCorte x={0} y={60} s={0.9} /></Plato>
        <Platano t={t} x={300} y={1210 + Math.sin(t * 3) * 6} s={0.85} r={-14} pecas={1} corona={1} boca="risa" mx={0.6} my={-0.3} brazos={0} saluda={1} />
        <Huevo t={t} x={560} y={1520} s={0.52} boca="risa" mx={0.5} my={-0.8} brazos={1} />
        <Huevo t={t} x={680} y={1530} s={0.5} boca="risa" mx={0.6} my={-0.8} brazos={1} />
        <Monton t={t} x={430} y={1570} s={0.75} boca="risa" mx={0.6} my={-0.8} nervio={0.4} />
        {Array.from({length: 6}, (_, i) => <Estrella key={i} x={540 + Math.cos(i * 1.05) * 420} y={700 + Math.sin(i * 1.05) * 200} s={0.45 * golpe(t, tAp + i * 0.04, 0.5)} r={i * 30} />)}
        <Chispa x={470} y={960} k={prog(t, tEn + 0.2, tEn + 0.55)} s={1.6} c="#7CF0A8" />
      </Cam>
      <Vin />
    </g>
  );
};

export const tramos: Tramo[] = [
  {de: 0, a: 0, C: EscGancho},
  {de: 1, a: 1, C: EscCubo},
  {de: 2, a: 2, C: EscLicuadora},
  {de: 3, a: 3, C: EscDulce},
  {de: 4, a: 4, C: EscAlmidon},
  {de: 5, a: 5, C: EscHuevos},
  {de: 6, a: 6, C: EscSarten},
  {de: 7, a: 7, C: EscVierte},
  {de: 8, a: 8, C: EscVoltea},
  {de: 9, a: 9, C: EscPlatos},
  {de: 10, a: 10, C: EscFinal},
  {de: 11, a: 12, C: EscFrutero},
  {de: 13, a: 13, C: EscProblema},
  {de: 14, a: 14, C: EscCaluru},
  {de: 15, a: 15, C: EscCta},
];
