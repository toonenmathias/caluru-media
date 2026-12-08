import React from 'react';
import {Chip, K, P, Txt, back, clamp, ease, easeOut, golpe, lerp, lerpP, prog, rnd} from './base';

// Kit «cine»: piezas reutilizables para las escenas que se repiten en todos los reels (cocina, móvil y pantallas de la app,
// envío del reel, comentario «APP»). Todo sale de props: `t` (segundos de la escena) y los instantes que pasa el reel
// (normalmente sacados de c('palabra')). El kit no inventa textos ni cifras: los pone el reel. Ids de degradados: prefijo «kit».

const coma = (n: number, dec = 0) => n.toFixed(dec).replace('.', ',');
const L = K.linea;

// ── Piezas pequeñas ─────────────────────────────────────────────────────────────────────
// Brote de Caluru (icono de la marca)
export const Brote: React.FC<{x?: number; y?: number; s?: number; c?: string; w?: number}> = ({x = 0, y = 0, s = 1, c = K.crema, w = 10}) => (
  <path transform={`translate(${x} ${y}) scale(${s})`} d="M0 34 L0 -8 M0 -8 C0 -40 -32 -44 -38 -40 C-36 -14 -16 -4 0 -8 M0 -18 C2 -46 30 -52 38 -48 C36 -24 18 -12 0 -18" stroke={c} strokeWidth={w} fill="none" strokeLinecap="round" strokeLinejoin="round" />
);

// Vapor que sube (x, y = base; ancho = reparto horizontal)
export const Vapor: React.FC<{t: number; x: number; y: number; ancho: number; n?: number; alto?: number; o?: number; c?: string}> = ({t, x, y, ancho, n = 4, alto = 300, o = 0.3, c = '#FFF6E6'}) => (
  <g>
    {Array.from({length: n}, (_, i) => {
      const q = (t * 0.55 + i / n) % 1, xx = x - ancho / 2 + ((i + 0.5) * ancho) / n + Math.sin(t * 2 + i) * 10, yy = y - q * alto;
      return <path key={i} d={`M${xx} ${yy} q-26 -40 0 -80 q26 -40 0 -80`} stroke={c} strokeWidth={14} fill="none" strokeLinecap="round" opacity={o * Math.sin(q * Math.PI)} />;
    })}
  </g>
);

// Confeti que cae desde t0 (en la franja y0 … y0 + alto)
export const Confeti: React.FC<{t: number; t0: number; n?: number; y0?: number; alto?: number; colores?: string[]; semilla?: number}> = ({t, t0, n = 22, y0 = 460, alto = 1100, colores = [K.ambar, K.menta, K.coral, '#fff'], semilla = 1}) => (
  t < t0 ? null : (
    <g>
      {Array.from({length: n}, (_, i) => {
        const q = ((t - t0) * 0.7 + rnd(i, semilla)) % 1, x = rnd(i, semilla + 1) * 1040 + 20, y = y0 + q * alto;
        return <rect key={i} x={x} y={y} width={22} height={12} rx={4} fill={colores[i % colores.length]} transform={`rotate(${t * 300 + i * 40} ${x + 11} ${y + 6})`} opacity={1 - q} />;
      })}
    </g>
  )
);

// Sello grande con rebote (p. ej. «✓ EXACTAS», «comida real ✓»)
export const Sello: React.FC<{t: number; t0: number; x: number; y: number; texto: string; color?: string; tinta?: string; r?: number; s?: number}> = ({t, t0, x, y, texto, color = K.menta, tinta = L, r = -6, s = 1}) => {
  if (t < t0) return null;
  const w = texto.length * 30 + 90;
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s * back(prog(t, t0, t0 + 0.22)) * (1 + golpe(t, t0 + 0.22, 0.3) * 0.12)})`}>
      <rect x={-w / 2} y={-50} width={w} height={100} rx={26} fill={color} stroke={L} strokeWidth={9} />
      <Txt x={0} y={17} s={50} c={tinta}>{texto}</Txt>
    </g>
  );
};

// Número que sube de `de` a `a` entre t0 y t1 (formato con coma decimal)
export const Contador: React.FC<{t: number; t0: number; t1: number; de?: number; a: number; dec?: number; sufijo?: string; x: number; y: number; s?: number; c?: string; a2?: 'start' | 'middle' | 'end'}> = ({t, t0, t1, de = 0, a, dec = 0, sufijo = '', x, y, s = 140, c = K.ambar, a2 = 'middle'}) => {
  if (t < t0) return null;
  const v = lerp(de, a, ease(prog(t, t0, t1)));
  return (
    <g transform={`translate(${x} ${y}) scale(${1 + golpe(t, t1, 0.3) * 0.12})`}>
      <Txt x={0} y={0} s={s} c={c} a={a2}>{coma(v, dec) + sufijo}</Txt>
    </g>
  );
};

// Barra que se llena (k = 0…1). marca: posición 0…1 de una línea de referencia (la mitad, la meta…). tinta: color de los textos
export const Barra: React.FC<{x: number; y: number; w: number; h?: number; k: number; color?: string; fondo?: string; marca?: number; etiqueta?: string; valor?: string; tinta?: string}> = ({x, y, w, h = 56, k, color = K.camiseta, fondo = '#fff', marca, etiqueta, valor, tinta = L}) => (
  <g transform={`translate(${x} ${y})`}>
    {etiqueta ? <Txt x={4} y={-18} s={34} c={tinta} a="start">{etiqueta}</Txt> : null}
    {valor ? <Txt x={w - 4} y={-18} s={34} c={tinta} a="end">{valor}</Txt> : null}
    <rect width={w} height={h} rx={h / 2} fill={fondo} stroke={L} strokeWidth={6} />
    {k > 0 ? <rect x={6} y={6} width={Math.max(h - 12, (w - 12) * clamp(k))} height={h - 12} rx={(h - 12) / 2} fill={color} /> : null}
    {k > 0.05 ? <rect x={16} y={10} width={Math.max(0, (w - 40) * clamp(k) - 10)} height={(h - 12) * 0.25} rx={4} fill="#fff" opacity={0.35} /> : null}
    {marca !== undefined ? <line x1={w * marca} x2={w * marca} y1={-10} y2={h + 10} stroke={L} strokeWidth={6} strokeDasharray="10 7" /> : null}
  </g>
);

// Dedo que toca la pantalla en t0 (llega desde abajo y deja una onda)
export const Toque: React.FC<{t: number; t0: number; x: number; y: number; piel?: string}> = ({t, t0, x, y, piel = K.piel}) => {
  const llega = ease(prog(t, t0 - 0.3, t0)), sale = prog(t, t0 + 0.1, t0 + 0.35), onda = golpe(t, t0, 0.35);
  if (llega <= 0 || sale >= 1) return onda > 0 ? <circle cx={x} cy={y} r={50 + (1 - onda) * 90} fill="none" stroke={K.ambar} strokeWidth={8} opacity={onda} /> : null;
  return (
    <g>
      <circle cx={x} cy={lerp(y + 560, y, llega) + sale * 200} r={46} fill={piel} stroke={L} strokeWidth={8} opacity={1 - sale} />
      {onda > 0 ? <circle cx={x} cy={y} r={50 + (1 - onda) * 90} fill="none" stroke={K.ambar} strokeWidth={8} opacity={onda} /> : null}
    </g>
  );
};

// Barrido de salida: rayas de luz que cruzan la pantalla (k = 0…1). Ponlo fuera de Cam.
export const Barrido: React.FC<{k: number; o?: number}> = ({k, o = 0.3}) => (
  k <= 0 ? null : <g>{Array.from({length: 12}, (_, i) => <rect key={i} x={rnd(i, 3) * 1080} y={-300 + k * 2400 - rnd(i, 4) * 600} width={8} height={380} rx={4} fill="#fff" opacity={o * k} />)}</g>
);

// Cabeza estilizada (familia, quien recibe el reel, avatares). Origen en el centro de la cara.
export const Cabeza: React.FC<{x?: number; y?: number; s?: number; piel?: string; pelo?: string; ropa?: string; peinado?: 0 | 1 | 2; boca?: 'feliz' | 'seria' | 'o'; mira?: P; cuerpo?: boolean}> = ({x = 0, y = 0, s = 1, piel = K.piel, pelo = K.pelo, ropa = K.camiseta, peinado = 0, boca = 'feliz', mira = {x: 0, y: 0}, cuerpo = true}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {cuerpo ? <path d="M-70 126 Q-70 46 0 46 Q70 46 70 126 Z" fill={ropa} stroke={L} strokeWidth={7} /> : null}
    {peinado === 2 ? <path d="M-56 -10 Q-70 60 -40 70 L40 70 Q70 60 56 -10 Z" fill={pelo} stroke={L} strokeWidth={6} /> : null}
    <circle r={50} fill={piel} stroke={L} strokeWidth={7} />
    {peinado === 1
      ? [-34, 0, 34].map((xx, i) => <circle key={i} cx={xx} cy={-44 + Math.abs(xx) * 0.3} r={24} fill={pelo} stroke={L} strokeWidth={5} />)
      : <path d="M-52 -4 Q-56 -62 0 -60 Q56 -62 52 -4 Q40 -36 0 -36 Q-40 -36 -52 -4 Z" fill={pelo} stroke={L} strokeWidth={6} />}
    <circle cx={-17 + mira.x * 4} cy={4 + mira.y * 4} r={6} fill={L} /><circle cx={17 + mira.x * 4} cy={4 + mira.y * 4} r={6} fill={L} />
    <circle cx={-30} cy={22} r={8} fill="#E9735A" opacity={0.35} /><circle cx={30} cy={22} r={8} fill="#E9735A" opacity={0.35} />
    {boca === 'feliz' ? <path d="M-14 22 Q0 36 14 22 Z" fill="#5B2A22" stroke={L} strokeWidth={4} strokeLinejoin="round" /> : boca === 'o' ? <ellipse cx={0} cy={28} rx={8} ry={10} fill="#5B2A22" stroke={L} strokeWidth={4} /> : <path d="M-12 26 L12 26" stroke={L} strokeWidth={5} strokeLinecap="round" />}
  </g>
);

// Plato. vista «arriba» (origen en el centro, contenido dentro de un círculo de r = 172) o «lado» (origen en el centro del
// borde; contenido dentro de una elipse 212×52). children = la comida, en esas coordenadas.
export const Plato: React.FC<{x: number; y: number; s?: number; vista?: 'arriba' | 'lado'; id: string; loza?: string; filete?: string; fondo?: string; children?: React.ReactNode}> = ({x, y, s = 1, vista = 'arriba', id, loza = '#FBF6EA', filete = '#3E7CB1', fondo = '#E9DFC8', children}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <clipPath id={`kitPl${id}`}>{vista === 'arriba' ? <circle r={172} /> : <ellipse cy={8} rx={212} ry={52} />}</clipPath>
    {vista === 'arriba' ? (
      <g>
        <circle cx={16} cy={22} r={236} fill="#000" opacity={0.35} />
        <circle r={230} fill={loza} stroke={L} strokeWidth={8} />
        <circle r={206} fill="none" stroke={filete} strokeWidth={6} />
        <circle r={176} fill={fondo} stroke={L} strokeWidth={5} />
        <g clipPath={`url(#kitPl${id})`}>{children}</g>
        <path d="M-190 -110 A220 220 0 0 1 -60 -212" stroke="#fff" strokeWidth={12} fill="none" strokeLinecap="round" opacity={0.6} />
      </g>
    ) : (
      <g>
        <ellipse cx={0} cy={128} rx={236} ry={30} fill="#000" opacity={0.3} />
        <path d="M-250 0 C-244 96 -150 132 0 132 C150 132 244 96 250 0 Z" fill={loza} stroke={L} strokeWidth={8} strokeLinejoin="round" />
        <path d="M-226 40 C-196 90 -110 112 0 114" stroke="#fff" strokeWidth={10} fill="none" opacity={0.55} strokeLinecap="round" />
        <ellipse rx={250} ry={70} fill={loza} stroke={L} strokeWidth={8} />
        <ellipse rx={232} ry={61} fill="none" stroke={filete} strokeWidth={6} />
        <ellipse cy={8} rx={212} ry={52} fill={fondo} stroke={L} strokeWidth={5} />
        <g clipPath={`url(#kitPl${id})`}>{children}</g>
      </g>
    )}
  </g>
);

// ── Fondo: cocina ───────────────────────────────────────────────────────────────────────
const TONOS: Record<string, [string, string, string]> = {
  verde: ['#2F7C5B', '#164A34', '#061A11'], calido: ['#9A5A32', '#5A2C16', '#1F0E06'], noche: ['#34477A', '#1A2446', '#080B1A'], morado: ['#5A3C86', '#2C1A4A', '#0E0718'],
};
// enc: altura de la encimera/mesa · ventana: x de la ventana (false = sin ventana) · encimera: «madera» (con armarios) o «mantel» (cuadros)
// estante: frascos bajo la ventana · azulejo: «ladrillo» o «cuadro» · pared: 3 colores propios (luz, medio, sombra) en vez de `tono`
export const Cocina: React.FC<{t: number; enc?: number; ventana?: number | false; tono?: 'verde' | 'calido' | 'noche' | 'morado'; pared?: [string, string, string]; encimera?: 'madera' | 'mantel'; mantel?: string; estante?: boolean; azulejo?: 'ladrillo' | 'cuadro'; cortina?: string}> = ({t, enc = 1250, ventana = 850, tono = 'verde', pared, encimera = 'madera', mantel = K.coral, estante = true, azulejo = 'ladrillo', cortina = K.coral}) => {
  const P3 = pared ?? TONOS[tono], id = `kitPared${P3.join('').replace(/#/g, '')}`;
  const vx = ventana === false ? 0 : ventana, vy = enc - 680;
  return (
    <g>
      <defs>
        <radialGradient id={id} cx="50%" cy="30%" r="85%"><stop offset="0" stopColor={P3[0]} /><stop offset="0.55" stopColor={P3[1]} /><stop offset="1" stopColor={P3[2]} /></radialGradient>
        <radialGradient id="kitLuz" cx="50%" cy="50%" r="50%"><stop offset="0" stopColor="#FFD58A" stopOpacity="0.55" /><stop offset="1" stopColor="#FFD58A" stopOpacity="0" /></radialGradient>
        <linearGradient id="kitVentana" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFF4D2" /><stop offset="1" stopColor="#F7B733" /></linearGradient>
        <linearGradient id="kitMadera" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#A06A3B" /><stop offset="1" stopColor="#5A361B" /></linearGradient>
      </defs>
      <rect x={-900} y={-900} width={2880} height={3720} fill={`url(#${id})`} />
      {azulejo === 'ladrillo'
        ? Array.from({length: 16 * 10}, (_, i) => { const fila = Math.floor(i / 10), col = i % 10; return <rect key={i} x={-300 + col * 160 + (fila % 2) * 80} y={enc - 80 - fila * 76} width={152} height={68} rx={10} fill="#fff" opacity={0.045} />; })
        : Array.from({length: 14 * 12}, (_, i) => { const fila = Math.floor(i / 12), col = i % 12; return <rect key={i} x={-300 + col * 120} y={enc - 116 - fila * 120} width={112} height={112} rx={8} fill="#fff" opacity={(fila + col) % 2 ? 0.07 : 0.03} />; })}
      {ventana !== false ? (
        <g>
          <circle cx={vx} cy={vy + 170} r={520} fill="url(#kitLuz)" opacity={0.55 + 0.05 * Math.sin(t * 2)} />
          <rect x={vx - 160} y={vy} width={320} height={330} rx={18} fill="#FFE3A3" stroke={L} strokeWidth={10} />
          <rect x={vx - 148} y={vy + 12} width={296} height={306} rx={10} fill="url(#kitVentana)" />
          <circle cx={vx + 80} cy={vy + 90} r={44} fill="#FFF8E0" opacity={0.8} />
          <path d={`M${vx - 148} ${vy + 270} q78 -50 148 -10 q70 -50 148 0 L${vx + 148} ${vy + 318} L${vx - 148} ${vy + 318} Z`} fill="#7CC36A" opacity={0.6} />
          <line x1={vx} y1={vy + 12} x2={vx} y2={vy + 318} stroke={L} strokeWidth={9} /><line x1={vx - 148} y1={vy + 165} x2={vx + 148} y2={vy + 165} stroke={L} strokeWidth={9} />
          <path d={`M${vx - 170} ${vy - 10} Q${vx - 150} ${vy + 170} ${vx - 182} ${vy + 350} L${vx - 210} ${vy + 350} Q${vx - 186} ${vy + 170} ${vx - 210} ${vy - 10} Z`} fill={cortina} stroke={L} strokeWidth={7} />
          {[0, 1, 2].map((i) => <path key={i} d={`M${vx - 150 + i * 90} ${vy + 330} L${vx - 330 + i * 60} ${enc} L${vx - 250 + i * 60} ${enc} L${vx - 100 + i * 90} ${vy + 330} Z`} fill="#FFE9B0" opacity={0.05 + 0.02 * Math.sin(t * 1.5 + i)} />)}
          {Array.from({length: 14}, (_, i) => <circle key={i} cx={vx - 230 + rnd(i, 41) * 380 + Math.sin(t * 0.8 + i) * 20} cy={vy + 370 + ((rnd(i, 42) * 450 + t * 25) % 450)} r={3 + rnd(i, 43) * 3} fill="#FFF3C4" opacity={0.5} />)}
          {estante ? (
            <g>
              <rect x={vx - 160} y={vy + 522} width={330} height={20} rx={6} fill="url(#kitMadera)" stroke={L} strokeWidth={6} />
              {[['#8A5426', 0], ['#F3EBD6', 1], ['#F2C14E', 1]].map(([c, tipo], j) => (
                <g key={j} transform={`translate(${vx - 100 + j * 105} ${vy + 522})`}>
                  <rect x={-46} y={-118} width={92} height={118} rx={18} fill="#CFE8DD" opacity={0.25} stroke={L} strokeWidth={6} />
                  <rect x={-40} y={-80} width={80} height={76} rx={12} fill={c as string} />
                  {Array.from({length: 10}, (_, i) => (tipo === 0 ? <ellipse key={i} cx={-28 + (i % 5) * 14} cy={-66 + Math.floor(i / 5) * 30} rx={7} ry={5} fill="#5E3814" /> : <rect key={i} x={-30 + (i % 5) * 13} y={-66 + Math.floor(i / 5) * 30} width={6} height={12} rx={3} fill="#fff" opacity={0.5} />))}
                  <rect x={-50} y={-136} width={100} height={26} rx={8} fill={K.coral} stroke={L} strokeWidth={6} />
                  <rect x={-34} y={-104} width={10} height={88} rx={5} fill="#fff" opacity={0.3} />
                </g>
              ))}
            </g>
          ) : null}
        </g>
      ) : null}
      {encimera === 'mantel' ? (
        <g>
          <rect x={-900} y={enc} width={2880} height={90} fill="#F3E6CC" />
          {Array.from({length: 36}, (_, i) => <rect key={'c' + i} x={-900 + i * 80} y={enc} width={40} height={90} fill={mantel} opacity={0.32} />)}
          <rect x={-900} y={enc + 32} width={2880} height={26} fill={mantel} opacity={0.3} />
          <rect x={-900} y={enc + 90} width={2880} height={1400} fill="#E2D2B2" />
          {Array.from({length: 36}, (_, i) => <rect key={'d' + i} x={-900 + i * 80} y={enc + 90} width={40} height={1400} fill={mantel} opacity={0.3} />)}
          {Array.from({length: 18}, (_, i) => <rect key={'e' + i} x={-900} y={enc + 110 + i * 80} width={2880} height={40} fill={mantel} opacity={0.28} />)}
          <rect x={-900} y={enc + 86} width={2880} height={10} fill={L} opacity={0.5} />
        </g>
      ) : (
        <g>
          <rect x={-900} y={enc} width={2880} height={110} fill="url(#kitMadera)" />
          <rect x={-900} y={enc} width={2880} height={16} fill="#E6A766" />
          <line x1={-900} x2={1980} y1={enc} y2={enc} stroke={L} strokeWidth={6} />
          <rect x={-900} y={enc + 110} width={2880} height={1800} fill={P3[2]} />
          {Array.from({length: 9}, (_, i) => <g key={i}><rect x={-300 + i * 260} y={enc + 140} width={236} height={500} rx={16} fill="none" stroke="#fff" strokeOpacity={0.1} strokeWidth={8} /><rect x={-230 + i * 260} y={enc + 170} width={96} height={14} rx={7} fill={K.crema} opacity={0.5} /></g>)}
        </g>
      )}
    </g>
  );
};

// ── Móvil y pantallas de la app ─────────────────────────────────────────────────────────
// Móvil grande. La pantalla mide 700×1100 con el origen en su centro; la cabecera ocupa y -550…-400 y el contenido
// (las Pantalla…) vive en x -320…320, y -380…530. entra: 0→1 sube desde abajo girando (pásale p. ej. easeOut(prog(t, 0, 0.4))).
export const Movil: React.FC<{x?: number; y?: number; s?: number; r?: number; entra?: number; id: string; titulo?: string; sub?: string; seccion?: string; color?: string; fondo?: string; brillo?: number; latido?: number; children?: React.ReactNode}> = ({x = 540, y = 983, s = 1, r = 0, entra = 1, id, titulo = 'Caluru', sub, seccion, color = K.camiseta, fondo = '#F7F3E8', brillo = 0, latido = 0, children}) => (
  <g transform={`translate(${x} ${y + (1 - entra) * 1300}) rotate(${r + (1 - clamp(entra)) * 8}) scale(${s})`}>
    {brillo > 0 ? <rect x={-400} y={-610} width={800} height={1220} rx={110} fill={K.menta} opacity={0.25 * brillo} /> : null}
    <rect x={-372} y={-575} width={744} height={1150} rx={86} fill={L} />
    <rect x={-374} y={-200} width={6} height={120} rx={3} fill="#3A4A44" />
    <clipPath id={`kitMv${id}`}><rect x={-350} y={-550} width={700} height={1100} rx={64} /></clipPath>
    <g clipPath={`url(#kitMv${id})`}>
      <rect x={-350} y={-550} width={700} height={1100} fill={fondo} />
      <rect x={-350} y={-550} width={700} height={150} fill={color} />
      <Brote x={-282} y={-458} s={1 + latido * 0.3} />
      {sub ? <><Txt x={-228} y={-462} s={54} c="#fff" a="start">{titulo}</Txt><Txt x={-226} y={-414} s={32} c={K.crema} a="start" w={600}>{sub}</Txt></>
        : <Txt x={-228} y={-440} s={56} c="#fff" a="start">{titulo}</Txt>}
      {seccion ? <g transform="translate(222 -458)"><rect x={-100} y={-30} width={200} height={60} rx={30} fill={K.ambar} stroke={L} strokeWidth={5} /><Txt x={0} y={11} s={30} c={L}>{seccion}</Txt></g> : null}
      {children}
    </g>
    <rect x={-80} y={-537} width={160} height={30} rx={15} fill={L} />
    <rect x={-70} y={512} width={140} height={10} rx={5} fill={L} opacity={0.3} />
  </g>
);

// Móvil pequeño para la mano de Calu (enManoD) o para dejarlo sobre una mesa. children = lo que se ve en pantalla
// (típicamente una <MiniReel/>), en coordenadas de la miniatura (180×300 centrada). enviado: pantalla «Enviado ✓».
export const MovilMini: React.FC<{id: string; luz?: number; r?: number; s?: number; encendido?: boolean; enviado?: boolean; children?: React.ReactNode}> = ({id, luz = 0, r = -6, s = 1, encendido = true, enviado = false, children}) => (
  <g transform={`rotate(${r}) scale(${s})`}>
    <rect x={-62} y={-170} width={124} height={228} rx={22} fill={L} />
    <clipPath id={`kitMm${id}`}><rect x={-52} y={-158} width={104} height={204} rx={14} /></clipPath>
    <g clipPath={`url(#kitMm${id})`}>
      <rect x={-52} y={-158} width={104} height={204} fill={encendido ? '#123E2D' : '#1F2A25'} />
      {enviado ? <g><rect x={-52} y={-158} width={104} height={204} fill={K.crema} /><Txt x={0} y={-78} s={24} c={K.camisetaOsc}>Enviado</Txt><path d="M-22 -40 L-6 -22 L24 -58" stroke={K.camiseta} strokeWidth={9} fill="none" strokeLinecap="round" strokeLinejoin="round" /></g>
        : encendido ? <g transform="translate(0 -56) scale(0.6)">{children}</g> : null}
    </g>
    {luz > 0 ? <rect x={-70} y={-178} width={140} height={244} rx={26} fill="none" stroke={K.ambar} strokeWidth={6 + luz * 12} opacity={luz} /> : null}
  </g>
);

// Miniatura del reel (tarjeta vertical 180×300 con botón de play). children = un trocito del gancho del reel, centrado.
export const MiniReel: React.FC<{id: string; s?: number; r?: number; fondo?: string; play?: boolean; children?: React.ReactNode}> = ({id, s = 1, r = 0, fondo = '#164A34', play = true, children}) => (
  <g transform={`rotate(${r}) scale(${s})`}>
    <rect x={-90} y={-150} width={180} height={300} rx={24} fill={fondo} stroke={L} strokeWidth={8} />
    <clipPath id={`kitMr${id}`}><rect x={-86} y={-146} width={172} height={292} rx={20} /></clipPath>
    <g clipPath={`url(#kitMr${id})`}>{children}</g>
    {play ? <g><circle r={34} fill="#fff" opacity={0.85} /><path d="M-10 -16 L18 0 L-10 16 Z" fill={K.camisetaOsc} /></g> : null}
    <rect x={-90} y={-150} width={180} height={300} rx={24} fill="none" stroke={L} strokeWidth={8} />
  </g>
);

const entraFila = (t: number, t0: number, i: number, paso = 0.14) => easeOut(prog(t, t0 + i * paso, t0 + 0.32 + i * paso));
const Check: React.FC<{k: number; x: number; y: number; s?: number; color?: string}> = ({k, x, y, s = 1, color = K.menta}) => (
  k <= 0 ? null : <g transform={`translate(${x} ${y}) scale(${back(k) * s})`}><circle r={26} fill={color} stroke={L} strokeWidth={5} /><path d="M-11 0 L-3 9 L12 -9" stroke={L} strokeWidth={6} fill="none" strokeLinecap="round" strokeLinejoin="round" /></g>
);
const Tarjeta: React.FC<{y: number; h: number; borde?: string; grosor?: number; children?: React.ReactNode}> = ({y, h, borde = L, grosor = 6, children}) => (
  <g transform={`translate(0 ${y})`}><rect x={-322} y={0} width={644} height={h} rx={34} fill="#fff" stroke={borde} strokeWidth={grosor} />{children}</g>
);

// Plan semanal: fila de días (que entran en tDias) y una tarjeta por comida (entran en tFilas, una tras otra).
// filas: {titulo, sub?, icono? (dibujo ~120 px centrado), extra? (pastilla a la derecha, p. ej. «420 kcal»)}
export const PantallaPlan: React.FC<{t: number; tDias: number; tFilas: number; filas: {titulo: string; sub?: string; icono?: React.ReactNode; extra?: string}[]; dias?: string[]; hoy?: number; recorre?: boolean; destaca?: number; tDestaca?: number}> = ({t, tDias, tFilas, filas, dias = ['L', 'M', 'X', 'J', 'V', 'S', 'D'], hoy = 2, recorre = false, destaca, tDestaca = 0}) => (
  <g>
    {dias.map((d, i) => {
      const q = back(prog(t, tDias - 0.12 + i * 0.05, tDias + 0.12 + i * 0.05));
      const act = recorre ? Math.floor(Math.max(0, t - tDias) * 3.2) % dias.length === i : i === hoy;
      return q > 0 ? (
        <g key={i} transform={`translate(${-270 + i * 90} -300) scale(${q * (act ? 1.15 : 1)})`}>
          <circle r={36} fill={act ? K.ambar : '#fff'} stroke={L} strokeWidth={6} />
          <Txt x={0} y={12} s={34} c={L}>{d}</Txt>
          {!recorre ? <Check k={1} x={26} y={-26} s={0.45} color={K.camiseta} /> : null}
        </g>
      ) : null;
    })}
    {filas.map((m, i) => {
      const q = entraFila(t, tFilas, i, 0.16), hl = destaca === i ? golpe(t, tDestaca, 0.4) : 0;
      return q > 0 ? (
        <g key={i} transform={`translate(${(1 - q) * 760} 0)`}>
          <Tarjeta y={-210 + i * 186} h={166} borde={hl > 0 ? K.camiseta : L} grosor={6 + hl * 6}>
            <g transform={`translate(-236 83) rotate(${Math.sin(t * 4 + i) * 4}) scale(${1 + hl * 0.12})`}>{m.icono ?? <circle r={56} fill="#DDF3E6" stroke={L} strokeWidth={6} />}</g>
            <Txt x={-152} y={m.sub ? 70 : 96} s={38} c={L} a="start">{m.titulo}</Txt>
            {m.sub ? <Txt x={-152} y={118} s={30} c="#6B7C72" a="start" w={600}>{m.sub}</Txt> : null}
            {m.extra ? <g transform="translate(232 122)"><rect x={-74} y={-24} width={148} height={44} rx={22} fill={K.ambar} stroke={L} strokeWidth={4} /><Txt x={0} y={8} s={26} c={L}>{m.extra}</Txt></g> : null}
          </Tarjeta>
        </g>
      ) : null;
    })}
  </g>
);

// Receta con cantidades: foto del plato (children de `foto`, ~300 px), título y lista de ingredientes; en tCant las
// cantidades se iluminan una a una. ingredientes: [nombre, cantidad]
export const PantallaReceta: React.FC<{t: number; titulo: string; foto?: React.ReactNode; tFoto?: number; ingredientes: [string, string][]; tIng: number; tCant: number; acento?: string}> = ({t, titulo, foto, tFoto = 0, ingredientes, tIng, tCant, acento = K.ambar}) => (
  <g>
    {foto ? <g transform={`translate(0 -210) scale(${back(prog(t, tFoto - 0.1, tFoto + 0.2))})`}>{foto}</g> : null}
    <g opacity={prog(t, tFoto, tFoto + 0.2)}><Txt x={0} y={foto ? 0 : -300} s={46} c={L}>{titulo}</Txt></g>
    {ingredientes.map(([nom, cant], i) => {
      const q = entraFila(t, tIng, i, 0.12), hl = prog(t, tCant - 0.05 + i * 0.13, tCant + 0.1 + i * 0.13);
      return q > 0 ? (
        <g key={i} transform={`translate(${(1 - q) * 700} ${(foto ? 80 : -220) + i * 86})`}>
          <rect x={-300} y={-36} width={600} height={72} rx={22} fill="#fff" stroke={L} strokeWidth={4} />
          <circle cx={-262} cy={0} r={12} fill={acento} stroke={L} strokeWidth={3} />
          <Txt x={-236} y={12} s={32} c={L} a="start" w={700}>{nom}</Txt>
          <g transform={`translate(200 0) scale(${1 + golpe(t, tCant + 0.1 + i * 0.13, 0.25) * 0.25})`}>
            <rect x={-80} y={-25} width={160} height={50} rx={25} fill={hl > 0 ? acento : '#E6E1D2'} stroke={L} strokeWidth={4} />
            <Txt x={0} y={11} s={30} c={L}>{cant}</Txt>
          </g>
        </g>
      ) : null;
    })}
  </g>
);

// Lista de la compra: los artículos entran en tItems y se marcan (✓ + tachado) desde tMarca, uno tras otro.
// items: {nombre, cant?, icono? (dibujo ~60 px)}
export const PantallaLista: React.FC<{t: number; titulo?: string; items: {nombre: string; cant?: string; icono?: React.ReactNode}[]; tItems: number; tMarca?: number; paso?: number}> = ({t, titulo = 'Lista de la compra', items, tItems, tMarca = 1e9, paso = 0.18}) => (
  <g>
    <Txt x={-310} y={-320} s={44} c={L} a="start">{titulo}</Txt>
    <rect x={-310} y={-300} width={620} height={6} rx={3} fill={K.camiseta} opacity={0.4} />
    {items.map((it, i) => {
      const q = entraFila(t, tItems, i, 0.1), m = prog(t, tMarca + i * paso, tMarca + 0.15 + i * paso);
      const y = -240 + i * 104, w = it.nombre.length * 19;
      return q > 0 ? (
        <g key={i} transform={`translate(${(1 - q) * 700} ${y})`} opacity={1 - m * 0.35}>
          <rect x={-310} y={0} width={620} height={88} rx={22} fill="#fff" stroke={L} strokeWidth={4} />
          <rect x={-288} y={20} width={48} height={48} rx={12} fill={m > 0 ? K.camiseta : '#fff'} stroke={L} strokeWidth={5} />
          {m > 0 ? <path d="M-276 44 L-266 55 L-249 33" stroke="#fff" strokeWidth={7} fill="none" strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - m} /> : null}
          {it.icono ? <g transform="translate(-186 44)">{it.icono}</g> : null}
          <Txt x={it.icono ? -136 : -216} y={56} s={34} c={L} a="start" w={700}>{it.nombre}</Txt>
          {m > 0 ? <line x1={(it.icono ? -136 : -216) - 6} x2={(it.icono ? -136 : -216) + (w + 12) * m} y1={44} y2={44} stroke={K.coral} strokeWidth={6} strokeLinecap="round" /> : null}
          {it.cant ? <Txt x={290} y={56} s={30} c="#6B7C72" a="end" w={700}>{it.cant}</Txt> : null}
        </g>
      ) : null;
    })}
  </g>
);

// Grupo familiar: una receta, una fila por persona con su barra (parte 0…1) y su cantidad (texto). tGrupo: aparece la
// pastilla «Grupo familiar»; tEntra: filas; tLlena: se llenan las barras (una tras otra); tOk: ✓ de cada persona.
// plato: dibuja a la derecha un plato que se llena a la medida (relleno = color de la comida).
export const PantallaFamilia: React.FC<{t: number; tGrupo: number; tEntra: number; tLlena: number; tOk: number; personas: {nombre: string; parte: number; cantidad?: string; piel?: string; pelo?: string; ropa?: string; peinado?: 0 | 1 | 2; s?: number}[]; relleno?: string; grano?: string; plato?: boolean; etiqueta?: string}> = ({t, tGrupo, tEntra, tLlena, tOk, personas, relleno = '#86521F', grano = '#A76A30', plato = true, etiqueta = 'Grupo familiar'}) => (
  <g>
    <g transform={`translate(0 -293) scale(${back(prog(t, tGrupo - 0.05, tGrupo + 0.25))})`}>
      <rect x={-280} y={-40} width={560} height={80} rx={40} fill={K.ambar} stroke={L} strokeWidth={6} />
      {personas.slice(0, 4).map((p, i) => <Cabeza key={i} x={-232 + i * 28} y={-4} s={0.3} piel={p.piel} pelo={p.pelo} ropa={p.ropa ?? K.camisetaOsc} peinado={p.peinado} />)}
      <Txt x={-120} y={15} s={42} c={L} a="start">{etiqueta}</Txt>
    </g>
    {personas.map((p, i) => {
      const entra = easeOut(prog(t, tEntra - 0.2 + i * 0.1, tEntra + 0.1 + i * 0.1));
      if (entra <= 0) return null;
      const ll = ease(prog(t, tLlena - 0.05 + i * 0.16, tLlena + 0.3 + i * 0.16)) * p.parte, ok = prog(t, tOk + i * 0.07, tOk + 0.2 + i * 0.07);
      const ancho = plato ? 300 : 420;
      return (
        <g key={i} transform={`translate(${(1 - entra) * 700} ${-213 + i * 178})`}>
          <rect x={-322} y={0} width={644} height={158} rx={34} fill="#fff" stroke={L} strokeWidth={6} />
          <Cabeza x={-248} y={84} s={0.8 * (p.s ?? 1) + 0.1} piel={p.piel} pelo={p.pelo} peinado={p.peinado} cuerpo={false} boca={ok > 0 ? 'feliz' : 'seria'} />
          <Txt x={-180} y={62} s={44} c={L} a="start">{p.nombre}</Txt>
          {p.cantidad ? <g opacity={clamp(ll * 3)}><Txt x={-180 + ancho} y={62} s={36} c={L} a="end">{p.cantidad}</Txt></g> : null}
          <rect x={-180} y={86} width={ancho} height={40} rx={20} fill="#E9E2D0" stroke={L} strokeWidth={5} />
          {ll > 0 ? <rect x={-176} y={90} width={Math.max(32, (ancho - 8) * ll)} height={32} rx={16} fill={relleno} /> : null}
          {Array.from({length: Math.floor(ll * ancho / 25)}, (_, j) => <ellipse key={j} cx={-160 + j * 23} cy={106} rx={8} ry={6} fill={grano} />)}
          {plato ? (
            <g transform="translate(220 80)">
              <circle r={56} fill={K.crema} stroke={L} strokeWidth={6} />
              <circle r={42 * Math.max(0.05, ll)} fill={relleno} />
              {Array.from({length: Math.floor(ll * 9)}, (_, j) => <ellipse key={j} cx={Math.cos(j * 2.4) * 22 * ll} cy={Math.sin(j * 2.4) * 22 * ll} rx={7} ry={5} fill={grano} />)}
            </g>
          ) : null}
          <Check k={ok} x={290} y={24} />
        </g>
      );
    })}
  </g>
);

// Calorías y proteína contadas: tarjetas de comidas (con sus cifras, que pone el reel) y barras del día que se llenan.
// comidas: {momento?, nombre, icono?, kcal?, prot?} · barras: {etiqueta, valor, k (0…1 final), color?}
export const PantallaMacros: React.FC<{t: number; tItems: number; tBarras: number; comidas: {momento?: string; nombre: string; icono?: React.ReactNode; kcal?: string; prot?: string}[]; barras: {etiqueta: string; valor: string; k: number; color?: string}[]; sello?: string; tSello?: number}> = ({t, tItems, tBarras, comidas, barras, sello, tSello = 1e9}) => (
  <g>
    {comidas.map((m, i) => {
      const q = entraFila(t, tItems, i, 0.16);
      return q > 0 ? (
        <g key={i} transform={`translate(${(1 - q) * 760} 0)`}>
          <Tarjeta y={-380 + i * 180} h={160}>
            <g transform={`translate(-236 80) rotate(${Math.sin(t * 4 + i) * 5})`}>{m.icono ?? <circle r={56} fill="#DDF3E6" stroke={L} strokeWidth={6} />}</g>
            {m.momento ? <Txt x={-152} y={56} s={28} c="#6B7C72" a="start" w={700}>{m.momento.toUpperCase()}</Txt> : null}
            <Txt x={-152} y={m.momento ? 106 : 92} s={36} c={L} a="start">{m.nombre}</Txt>
            {m.kcal ? <g transform="translate(240 46)"><rect x={-74} y={-26} width={148} height={46} rx={23} fill={K.ambar} /><Txt x={0} y={7} s={26} c={L}>{m.kcal}</Txt></g> : null}
            {m.prot ? <g transform="translate(240 106)"><rect x={-74} y={-26} width={148} height={46} rx={23} fill={K.menta} /><Txt x={0} y={7} s={26} c={L}>{m.prot}</Txt></g> : null}
          </Tarjeta>
        </g>
      ) : null;
    })}
    {barras.map((b, i) => {
      const y = -380 + comidas.length * 180 + 70 + i * 120, q = prog(t, tBarras - 0.2 + i * 0.1, tBarras + i * 0.1);
      return q > 0 ? <g key={i} opacity={q}><Barra x={-320} y={y} w={640} h={54} k={ease(prog(t, tBarras + i * 0.15, tBarras + 0.7 + i * 0.15)) * b.k} color={b.color ?? (i ? K.coral : K.camiseta)} etiqueta={b.etiqueta} valor={b.valor} /></g> : null;
    })}
    {sello ? <Sello t={t} t0={tSello} x={110} y={470} texto={sello} s={0.85} /> : null}
  </g>
);

// Foto del plato: visor de cámara con el plato (children de `plato`, ~360 px centrado), disparo en tFoto, escaneo y
// resultados (que pone el reel) que aparecen en tRes. resultados: {etiqueta, valor}
export const PantallaFoto: React.FC<{t: number; tFoto: number; tRes: number; plato: React.ReactNode; resultados: {etiqueta: string; valor: string; color?: string}[]}> = ({t, tFoto, tRes, plato, resultados}) => {
  const flash = golpe(t, tFoto, 0.3), scan = prog(t, tFoto + 0.1, tRes);
  const C = [[-280, -360, 1, 1], [280, -360, -1, 1], [-280, 160, 1, -1], [280, 160, -1, -1]];
  return (
    <g>
      <rect x={-350} y={-400} width={700} height={600} fill="#0B1F17" />
      <g transform={`translate(0 -110) scale(${1 - flash * 0.04})`}>{plato}</g>
      {C.map(([x, y, sx, sy], i) => <path key={i} d={`M${x} ${y + sy * 60} L${x} ${y} L${x + sx * 60} ${y}`} stroke={t > tFoto ? K.menta : '#fff'} strokeWidth={10} fill="none" strokeLinecap="round" />)}
      {scan > 0 && scan < 1 ? <g><rect x={-280} y={lerp(-360, 160, scan) - 4} width={560} height={8} rx={4} fill={K.menta} /><rect x={-280} y={lerp(-360, 160, scan) - 60} width={560} height={56} fill={K.menta} opacity={0.15} /></g> : null}
      {t < tFoto ? <g transform="translate(0 280)"><circle r={54} fill="#fff" stroke={L} strokeWidth={7} /><circle r={38} fill="none" stroke={L} strokeWidth={4} /></g> : null}
      {resultados.map((r, i) => {
        const q = back(prog(t, tRes + i * 0.15, tRes + 0.25 + i * 0.15));
        return q > 0 ? (
          <g key={i} transform={`translate(0 ${260 + i * 92}) scale(${q})`}>
            <rect x={-300} y={-38} width={600} height={76} rx={38} fill="#fff" stroke={L} strokeWidth={5} />
            <Txt x={-266} y={12} s={32} c={L} a="start" w={700}>{r.etiqueta}</Txt>
            <g transform="translate(190 0)"><rect x={-90} y={-26} width={180} height={52} rx={26} fill={r.color ?? K.ambar} stroke={L} strokeWidth={4} /><Txt x={0} y={11} s={30} c={L}>{r.valor}</Txt></g>
          </g>
        ) : null;
      })}
      {flash > 0 ? <rect x={-350} y={-550} width={700} height={1100} fill="#fff" opacity={flash * 0.8} /> : null}
    </g>
  );
};

// Modo cocina: paso (p. ej. «Paso 2 de 4»), texto en 1-3 líneas, dibujo opcional y temporizador que corre de tIni a tFin.
export const PantallaCocina: React.FC<{t: number; t0: number; paso: string; lineas: string[]; dibujo?: React.ReactNode; tiempo: string; tIni: number; tFin: number}> = ({t, t0, paso, lineas, dibujo, tiempo, tIni, tFin}) => {
  const q = easeOut(prog(t, t0, t0 + 0.3)), k = prog(t, tIni, tFin), R = 110;
  return (
    <g opacity={q} transform={`translate(${(1 - q) * 300} 0)`}>
      <g transform="translate(-310 -330)"><rect width={250} height={56} rx={28} fill={K.camiseta} /><Txt x={125} y={39} s={32} c="#fff">{paso}</Txt></g>
      {lineas.map((l, i) => <Txt key={i} x={-310} y={-200 + i * 62} s={50} c={L} a="start">{l}</Txt>)}
      {dibujo ? <g transform="translate(0 110)">{dibujo}</g> : null}
      <g transform="translate(0 380)">
        <circle r={R} fill="#fff" stroke={L} strokeWidth={8} />
        <circle r={R - 18} fill="none" stroke="#E6E1D2" strokeWidth={20} />
        <circle r={R - 18} fill="none" stroke={K.ambar} strokeWidth={20} strokeLinecap="round" pathLength={1} strokeDasharray={`${k} 1`} transform="rotate(-90)" />
        <Txt x={0} y={18} s={52} c={L}>{tiempo}</Txt>
        {k >= 1 ? <circle r={R + 10 + golpe(t, tFin, 0.4) * 40} fill="none" stroke={K.menta} strokeWidth={8} opacity={golpe(t, tFin, 0.4)} /> : null}
      </g>
    </g>
  );
};

// ── Envío del reel ──────────────────────────────────────────────────────────────────────
// La miniatura (children, p. ej. <MiniReel/>) sale de `de` en t0 y vuela en arco hasta `a` en t1, con estela. Al llegar,
// destello en el destino. rotulo: rasgo de quien lo recibe (2-4 palabras), con rebote en tRotulo (en coordenadas del mismo grupo).
export const EnvioVuela: React.FC<{t: number; t0: number; t1: number; de: P; a: P; alto?: number; s0?: number; s1?: number; giro?: number; color?: string; children: React.ReactNode; rotulo?: string; tRotulo?: number; rotuloPos?: P; rotuloColor?: string; rotuloTinta?: string}> = ({t, t0, t1, de, a, alto = 600, s0 = 0.85, s1 = 0.5, giro = 24, color = K.ambar, children, rotulo, tRotulo = 0, rotuloPos = {x: 540, y: 480}, rotuloColor = K.coral, rotuloTinta = '#fff'}) => {
  const v = ease(prog(t, t0, t1)), llega = golpe(t, t1, 0.4);
  const en = (q: number): P => { const p = lerpP(de, a, q); return {x: p.x, y: p.y - Math.sin(q * Math.PI) * alto}; };
  const p = en(v);
  return (
    <g>
      {v > 0 && v < 1 ? (
        <g>
          {Array.from({length: 7}, (_, i) => { const pp = en(Math.max(0, v - i * 0.04)); return <circle key={i} cx={pp.x} cy={pp.y} r={14 - i * 1.6} fill={color} opacity={0.7 - i * 0.09} />; })}
          <g transform={`translate(${p.x} ${p.y}) rotate(${Math.sin(v * Math.PI) * giro}) scale(${lerp(s0, s1, v)})`}>{children}</g>
        </g>
      ) : null}
      {llega > 0 ? <g transform={`translate(${a.x} ${a.y})`}>{Array.from({length: 8}, (_, i) => { const an = (i / 8) * Math.PI * 2, r0 = 60 + (1 - llega) * 90; return <line key={i} x1={Math.cos(an) * r0} y1={Math.sin(an) * r0} x2={Math.cos(an) * (r0 + 40)} y2={Math.sin(an) * (r0 + 40)} stroke={color} strokeWidth={9} strokeLinecap="round" opacity={llega} />; })}</g> : null}
      {rotulo ? <Chip x={rotuloPos.x} y={rotuloPos.y} texto={rotulo} k={prog(t, tRotulo - 0.1, tRotulo + 0.15)} color={rotuloColor} tinta={rotuloTinta} s={1.3} /> : null}
    </g>
  );
};

// ── CTA: comentario «APP» y llegada de Caluru ───────────────────────────────────────────
// Tarjeta de Caluru que entra en t0 desde un lado (o desde abajo) y da un golpe al llegar.
export const TarjetaCaluru: React.FC<{t: number; t0: number; x?: number; y?: number; desde?: 'derecha' | 'izquierda' | 'abajo'; sub?: string; s?: number; color?: string}> = ({t, t0, x = 580, y = 1110, desde = 'derecha', sub = 'enlace enviado ✓', s = 1, color = K.camiseta}) => {
  const k = easeOut(prog(t, t0 - 0.1, t0 + 0.25));
  if (k <= 0) return null;
  const dx = desde === 'derecha' ? (1 - k) * 900 : desde === 'izquierda' ? -(1 - k) * 900 : 0, dy = desde === 'abajo' ? (1 - k) * 800 : 0;
  return (
    <g transform={`translate(${x + dx} ${y + dy}) rotate(${(1 - k) * (desde === 'izquierda' ? -12 : 12)}) scale(${s * (1 + golpe(t, t0 + 0.25, 0.3) * 0.07)})`}>
      <rect x={-270} y={-100} width={540} height={200} rx={48} fill={color} stroke={L} strokeWidth={10} />
      <rect x={-238} y={-68} width={136} height={136} rx={34} fill={K.crema} stroke={L} strokeWidth={7} />
      <Brote x={-170} y={6} s={1.2} c={K.camisetaOsc} />
      <Txt x={-76} y={-4} s={64} c="#fff" a="start">Caluru</Txt>
      <Txt x={-76} y={48} s={30} c={K.crema} a="start" w={600}>{sub}</Txt>
    </g>
  );
};

// Caja de comentario donde se escribe «APP» letra a letra (desde tApp), botón de enviar que se activa y, en tEnv, llega
// la tarjeta de Caluru. tCom: la caja aparece/late. avatar: el alimento del reel, dibujado en ~120 px centrado.
// tema «claro» (crema) u «oscuro» (verde noche con borde menta). marco: silueta de iPhone alrededor (centrada en marcoY).
// cola: la caja es un bocadillo. escribe=false: no escribe «APP» (el reel dibuja sus propias letras encima).
export const ComentarioAPP: React.FC<{t: number; tCom: number; tApp: number; tEnv: number; avatar: React.ReactNode; x?: number; y?: number; s?: number; tema?: 'claro' | 'oscuro'; acento?: string; titulo?: string; marco?: boolean; marcoY?: number; cola?: boolean; escribe?: boolean; tarjeta?: boolean; tarjetaPos?: P; tarjetaDesde?: 'derecha' | 'izquierda' | 'abajo'; tarjetaSub?: string}> = ({t, tCom, tApp, tEnv, avatar, x = 540, y = 680, s = 1, tema = 'claro', acento = K.camiseta, titulo, marco = false, marcoY = 1000, cola = false, escribe = true, tarjeta = true, tarjetaPos = {x: 580, y: 1110}, tarjetaDesde = 'derecha', tarjetaSub}) => {
  const letras = t < tApp ? 0 : Math.min(3, 1 + Math.floor((t - tApp) / 0.1));
  const claro = tema === 'claro', tinta = claro ? K.camisetaOsc : '#fff';
  const entra = back(prog(t, 0.05, 0.35)) * (1 + golpe(t, tCom, 0.3) * 0.06);
  return (
    <g>
      {marco ? (
        <g transform={`translate(540 ${marcoY}) scale(${lerp(1.3, 1, easeOut(prog(t, 0, 0.3)))})`} opacity={prog(t, 0, 0.2)}>
          <rect x={-480} y={-545} width={960} height={1090} rx={110} fill="#04130D" opacity={0.35} stroke={L} strokeWidth={30} />
          <rect x={-480} y={-545} width={960} height={1090} rx={110} fill="none" stroke="#8E99A0" strokeWidth={6} />
          <rect x={-120} y={-521} width={240} height={44} rx={22} fill={L} /><rect x={478} y={-300} width={10} height={120} rx={5} fill="#8E99A0" />
        </g>
      ) : null}
      <g transform={`translate(${x} ${y}) scale(${s * entra})`}>
        {cola ? <path d="M-340 130 L-340 215 L-260 130 Z" fill={claro ? K.crema : '#0B1F17'} stroke={claro ? L : K.menta} strokeWidth={claro ? 10 : 6} strokeLinejoin="round" /> : null}
        <rect x={-420} y={-140} width={840} height={280} rx={50} fill={claro ? K.crema : '#0B1F17'} stroke={claro ? L : K.menta} strokeWidth={claro ? 10 : 6} />
        {titulo ? <Txt x={-380} y={-92} s={32} c={claro ? '#6B7C72' : K.menta} a="start" w={700}>{titulo}</Txt> : null}
        <g transform="translate(-310 20)"><circle r={68} fill={claro ? '#fff' : K.crema} stroke={L} strokeWidth={7} />{avatar}</g>
        {!escribe ? (t < tApp ? [0, 1, 2].map((i) => <circle key={i} cx={-190 + i * 52} cy={20 + Math.sin(t * 12 - i) * 10} r={15} fill="#8E9A90" />) : null) : letras === 0 ? <><Txt x={-210} y={-34} s={30} c="#8E9A90" a="start" w={700}>Añade un comentario…</Txt>{[0, 1, 2].map((i) => <circle key={i} cx={-190 + i * 52} cy={40 + Math.sin(t * 12 - i) * 10} r={15} fill="#8E9A90" />)}</>
          : <Txt x={-212} y={80} s={140} c={tinta} a="start" ls={8}>{'APP'.slice(0, letras)}</Txt>}
        {escribe && letras > 0 && letras < 3 && Math.floor(t * 6) % 2 === 0 ? <rect x={-212 + letras * 106} y={-34} width={10} height={124} rx={5} fill={claro ? L : K.menta} /> : null}
        <g transform={`translate(330 20) scale(${(1 - golpe(t, tEnv - 0.15, 0.25) * 0.25) * (1 + golpe(t, tApp + 0.35, 0.3) * 0.25)})`}>
          <circle r={52} fill={letras === 3 ? acento : claro ? '#C9C2AE' : '#2A3A33'} stroke={L} strokeWidth={7} />
          <path d="M-20 -22 L26 0 L-20 22 L-12 0 Z" fill="#fff" stroke={L} strokeWidth={4} strokeLinejoin="round" />
        </g>
      </g>
      {tarjeta ? <TarjetaCaluru t={t} t0={tEnv} x={tarjetaPos.x} y={tarjetaPos.y} desde={tarjetaDesde} sub={tarjetaSub} /> : null}
    </g>
  );
};
