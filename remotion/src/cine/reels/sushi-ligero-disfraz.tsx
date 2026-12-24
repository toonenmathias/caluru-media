import React from 'react';
import {Cam, Fuente, Txt, back, clamp, ease, easeIn, easeOut, golpe, lerp, prog, rnd, E, Tramo} from '../base';
import {LuzDefs, G, Sombra, Vaho, Vin, Cara, Rot, blob, Boca} from '../luz';
import {Movil, PantallaPlan, ComentarioAPP} from '../kit';

// ═══════════════ Reel «El disfraz del sushi» ═══════════════
// Paleta: turquesa mar, rojo lacado, crema arroz, naranja salmón, negro alga.

const MisDefs: React.FC = () => (
  <defs>
    <G id="suArroz" c={[[0, '#FFFFFF'], [0.6, '#F8F3E7'], [1, '#DED4BD']]} />
    <G id="suSalmon" c={[[0, '#FFB78E'], [0.55, '#FF8552'], [1, '#DD562A']]} />
    <G id="suNori" cx="40%" cy="35%" c={[[0, '#44523F'], [0.7, '#1D2821'], [1, '#0B110D']]} />
    <G id="suReboz" c={[[0, '#FFE9A8'], [0.6, '#EDB45A'], [1, '#B4742A']]} />
    <G id="suOro" c={[[0, '#FFF7C8'], [0.45, '#F7C844'], [1, '#C68610']]} />
    <G id="suMayo" c={[[0, '#FFFFFF'], [0.6, '#FFF4D8'], [1, '#E6CF98']]} />
    <G id="suQueso" c={[[0, '#FFFFFF'], [0.7, '#F7F5EF'], [1, '#D6D1C4']]} />
    <G id="suPepino" c={[[0, '#D8F6AA'], [0.6, '#8CCB4E'], [1, '#3C7826']]} />
    <G id="suPiel" c={[[0, '#F8D3B2'], [0.7, '#E5A97F'], [1, '#B97A52']]} />
    <G id="suTomate" c={[[0, '#FF9A7A'], [0.6, '#E8402A'], [1, '#A82012']]} />
    <G id="suFarol" cx="50%" cy="50%" r="50%" c={[[0, '#FFD27A', 0.85], [0.4, '#FF7A3A', 0.4], [1, '#FF4A2A', 0]]} />
    <G id="suHalo" cx="50%" cy="50%" r="50%" c={[[0, '#FFF4D0', 0.9], [0.5, '#FFE8A8', 0.35], [1, '#FFE8A8', 0]]} />
    <G id="suTeal" cx="60%" cy="45%" r="85%" c={[[0, '#33B2A6'], [0.55, '#146560'], [1, '#05292A']]} />
    <G id="suCorte" cx="50%" cy="52%" r="72%" c={[[0, '#6AE6D6'], [0.5, '#1E9A93'], [1, '#08393B']]} />
    <G id="suRojo" cx="55%" cy="55%" r="85%" c={[[0, '#E0503A'], [0.55, '#9A1E16'], [1, '#3E0806']]} />
    <G id="suFogon" cx="50%" cy="58%" r="75%" c={[[0, '#40464F'], [0.7, '#1A1D22'], [1, '#07080A']]} />
    <G id="suAceite" cx="42%" cy="38%" r="65%" c={[[0, '#FFEA94'], [0.6, '#E8A92A'], [1, '#93580A']]} />
    <G id="suVerde" cx="50%" cy="45%" r="85%" c={[[0, '#64D894'], [0.55, '#227A52'], [1, '#082A1C']]} />
    <G id="suNoche" cx="25%" cy="35%" r="95%" c={[[0, '#4C5296'], [0.5, '#242856'], [1, '#0A0B20']]} />
    <G id="suDia" cx="25%" cy="30%" r="95%" c={[[0, '#FFEFC4'], [0.5, '#F7BE80'], [1, '#B76A40']]} />
    <G id="suLampara" cx="50%" cy="50%" r="50%" c={[[0, '#FFE2A0', 0.85], [0.5, '#FFB860', 0.3], [1, '#FFB860', 0]]} />
    <G id="suPlato" c={[[0, '#FFFFFF'], [0.75, '#F2F0EA'], [1, '#CFCAC0']]} />
    <linearGradient id="suMadera" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#E9C089" /><stop offset="1" stopColor="#AE7A46" /></linearGradient>
    <linearGradient id="suNogal" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#6E4628" /><stop offset="1" stopColor="#2E1A0E" /></linearGradient>
    <linearGradient id="suMetal" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#F4F8F8" /><stop offset="0.5" stopColor="#B7C4C6" /><stop offset="1" stopColor="#77878B" /></linearGradient>
    <linearGradient id="suLaca" x1="0" y1="0" x2="0.4" y2="1"><stop offset="0" stopColor="#C42C1E" /><stop offset="0.6" stopColor="#8A160E" /><stop offset="1" stopColor="#4E0A06" /></linearGradient>
    <linearGradient id="suRayo" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#FFF4D0" stopOpacity="0.55" /><stop offset="1" stopColor="#FFF4D0" stopOpacity="0" /></linearGradient>
    <linearGradient id="suSudadera" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#7080CC" /><stop offset="1" stopColor="#36427E" /></linearGradient>
    <linearGradient id="suCielo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#141A40" /><stop offset="1" stopColor="#3A3A78" /></linearGradient>
    <linearGradient id="suCieloD" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8FD0F0" /><stop offset="1" stopColor="#FFE0A8" /></linearGradient>
  </defs>
);

// ───────────────────────── piezas ─────────────────────────
const GR = Array.from({length: 54}, (_, i) => {
  const a = rnd(i, 3) * Math.PI * 2, q = Math.sqrt(rnd(i, 4)) * 0.92;
  return {x: Math.cos(a) * q, y: Math.sin(a) * q, r: rnd(i, 5) * 180};
});
const Granos: React.FC<{R: number; n?: number}> = ({R, n = 54}) => (
  <g>{GR.slice(0, n).map((g, i) => <ellipse key={i} cx={g.x * R} cy={g.y * R} rx={R * 0.085} ry={R * 0.045} transform={`rotate(${g.r.toFixed(0)} ${(g.x * R).toFixed(1)} ${(g.y * R).toFixed(1)})`} fill="#FFFFFF" stroke="#E2D7BF" strokeWidth={R * 0.012} />)}</g>
);
const MIGAS = Array.from({length: 46}, (_, i) => ({a: (i / 46) * Math.PI * 2 + rnd(i, 8) * 0.1, q: 0.9 + rnd(i, 9) * 0.16, r: 11 + rnd(i, 10) * 11}));
const SALSA = 'M-176 -150 L-120 -84 L-62 -158 L-4 -84 L54 -158 L112 -84 L172 -150';
const GOTITA = 'M0 -26 C14 -6 18 6 18 14 C18 26 8 32 0 32 C-8 32 -18 26 -18 14 C-18 6 -14 -6 0 -26 Z';

// Capas del disfraz (coordenadas del rollo, radio 200)
const CapaQueso: React.FC<{k: number}> = ({k}) => (k <= 0 ? null : (
  <g transform={`translate(0 -150) scale(${k})`} filter="url(#vQueso)">
    <path d="M-190 40 C-200 -30 -130 -70 -80 -60 C-60 -122 40 -132 70 -70 C130 -92 202 -40 190 30 C200 62 170 82 150 70 C140 112 118 122 108 80 C60 90 0 80 -40 90 C-50 132 -82 132 -86 86 C-130 90 -180 80 -190 40 Z" fill="url(#suQueso)" />
    <path d="M-120 -30 C-80 -52 -40 -52 0 -42" stroke="#fff" strokeWidth={12} fill="none" strokeLinecap="round" />
  </g>
));
const CapaSalsa: React.FC<{k: number}> = ({k}) => (k <= 0 ? null : (
  <g>
    <path d={SALSA} stroke="#C9A866" strokeWidth={28} fill="none" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="1000" strokeDashoffset={(1 - k) * 1000} transform="translate(4 6)" opacity={0.6} />
    <path d={SALSA} stroke="#FFF2D2" strokeWidth={24} fill="none" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="1000" strokeDashoffset={(1 - k) * 1000} />
    <path d={SALSA} stroke="#fff" strokeWidth={7} fill="none" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="1000" strokeDashoffset={(1 - k) * 1000} transform="translate(-4 -5)" opacity={0.8} />
  </g>
));
const CapaReboz: React.FC<{k: number}> = ({k}) => (k <= 0 ? null : (
  <g opacity={clamp(k * 1.6)}>
    <path d={blob(200 * (1 + 0.13 * k), 30, 7, 0.12)} fill="url(#suReboz)" filter="url(#vParm)" />
    {MIGAS.map((m, i) => <circle key={i} cx={Math.cos(m.a) * 200 * m.q} cy={Math.sin(m.a) * 200 * m.q} r={m.r * k} fill={i % 3 ? '#F3C66E' : '#FFE3A0'} stroke="#B8782C" strokeWidth={3} />)}
  </g>
));

type MP = {t: number; x: number; y: number; s?: number; r?: number; boca?: Boca; mx?: number; my?: number; tag?: number; tagCae?: number; queso?: number; reboz?: number; salsa?: number; brazos?: number; sudor?: number; sq?: number; halo?: number; pez?: number; brillaPez?: number};
// Maki: el rollo cortado, de frente (alga, arroz, salmón y pepino)
const Maki: React.FC<MP> = ({t, x, y, s = 1, r = 0, boca = 'feliz', mx = 0, my = 0, tag = 0, tagCae = 0, queso = 0, reboz = 0, salsa = 0, brazos = 0, sudor = 0, sq = 0, halo = 0, pez = 1, brillaPez = 0}) => {
  const R = 200;
  const roto = tagCae > 0.92;
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s * (1 + sq * 0.1)} ${s * (1 - sq * 0.1)})`}>
      {halo > 0 ? <circle r={R * 1.8} fill="url(#suHalo)" opacity={halo} /> : null}
      {[-1, 1].map((l) => {
        const hx = l * lerp(R + 34, R + 70, brazos), hy = lerp(140, -150, brazos) + Math.sin(t * 5 + l) * 6;
        return (
          <g key={l}>
            <path d={`M${l * R * 0.78} 70 Q${l * (R + 60)} ${lerp(100, 0, brazos)} ${hx} ${hy}`} stroke="#22302A" strokeWidth={24} fill="none" strokeLinecap="round" />
            <circle cx={hx} cy={hy} r={24} fill="#F7F2E6" stroke="#22302A" strokeWidth={6} />
          </g>
        );
      })}
      <circle cx={14} cy={20} r={R} fill="#0A100C" />
      <CapaReboz k={reboz} />
      <circle r={R} fill="url(#suNori)" filter="url(#vDuro)" opacity={1 - clamp(reboz) * 0.6} />
      {reboz > 0 ? MIGAS.map((m, i) => (i % 2 ? <circle key={i} cx={Math.cos(m.a + 0.07) * R * 0.94} cy={Math.sin(m.a + 0.07) * R * 0.94} r={m.r * reboz * 0.9} fill="#F0BC60" /> : null)) : null}
      <g filter="url(#vMiga)">
        <circle r={R * 0.84} fill="url(#suArroz)" />
        <Granos R={R * 0.8} />
      </g>
      <g transform={`translate(0 -50) scale(${pez})`} filter="url(#vQueso)">
        {brillaPez > 0 ? <circle r={120} fill="url(#suHalo)" opacity={brillaPez} /> : null}
        <rect x={-114} y={-30} width={46} height={60} rx={12} fill="url(#suPepino)" />
        <rect x={-62} y={-42} width={124} height={84} rx={24} fill="url(#suSalmon)" />
        {[-30, 0, 30].map((d) => <path key={d} d={`M${d - 14} -38 Q${d + 8} 0 ${d - 10} 38`} stroke="#FFE2CC" strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.85} />)}
      </g>
      <Cara t={t} x={0} y={58} s={0.48} sep={92} mx={mx} my={my} boca={boca} />
      <CapaQueso k={queso} />
      <CapaSalsa k={salsa} />
      {sudor > 0 ? <path d={GOTITA} transform={`translate(${R * 0.8} ${-R * 0.35 + ((t * 60) % 50)}) scale(1.3)`} fill="#A8E4FF" stroke="#2A6E9A" strokeWidth={4} opacity={sudor} /> : null}
      {tag > 0 ? (
        <g transform={`translate(${tagCae * 300} ${-R - 6 + easeIn(tagCae) * 760}) rotate(${Math.sin(t * 2.4) * 6 * (1 - tagCae) + tagCae * 30})`} opacity={tag * (1 - clamp((tagCae - 0.97) * 30))}>
          {!roto ? (
            <g transform={`scale(${tag})`}>
              <path d="M-40 -6 L-40 -40 M40 -6 L40 -40" stroke="#5A3A1A" strokeWidth={6} />
              <rect x={-128} y={-118} width={256} height={80} rx={18} fill="#FFF3D6" stroke="#C0392B" strokeWidth={7} />
              <Txt x={0} y={-62} s={48} c="#C0392B">LIGERO</Txt>
            </g>
          ) : (
            <g>
              <g transform={`translate(-70 -78) rotate(${-28}) translate(-60 0)`}><rect x={-64} y={-40} width={128} height={80} rx={14} fill="#FFF3D6" stroke="#C0392B" strokeWidth={7} /><Txt x={0} y={16} s={48} c="#C0392B">LIG</Txt></g>
              <g transform={`translate(70 -78) rotate(${32}) translate(60 0)`}><rect x={-64} y={-40} width={128} height={80} rx={14} fill="#FFF3D6" stroke="#C0392B" strokeWidth={7} /><Txt x={0} y={16} s={48} c="#C0392B">ERO</Txt></g>
            </g>
          )}
        </g>
      ) : null}
    </g>
  );
};

// Nigiri de salmón: bloque de arroz y lámina naranja con vetas
const SALM = 'M-175 -36 C-160 -104 110 -118 178 -58 C190 -30 168 -8 124 -4 L-150 -4 C-178 -8 -186 -22 -175 -36 Z';
const Nigiri: React.FC<{t: number; x: number; y: number; s?: number; r?: number; boca?: Boca; mx?: number; my?: number; check?: number; halo?: number}> = ({t, x, y, s = 1, r = 0, boca = 'feliz', mx = 0, my = 0, check = 0, halo = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    {halo > 0 ? <ellipse rx={260} ry={200} fill="url(#suHalo)" opacity={halo} /> : null}
    <ellipse cx={10} cy={70} rx={190} ry={30} fill="#000" opacity={0.25} />
    <g filter="url(#vMiga)">
      <ellipse cx={0} cy={14} rx={164} ry={62} fill="url(#suArroz)" />
      <g transform="translate(0 16) scale(1 0.38)"><Granos R={150} n={34} /></g>
    </g>
    <g filter="url(#vQueso)">
      <path d={SALM} fill="url(#suSalmon)" />
      {[-110, -50, 10, 70, 128].map((d) => <path key={d} d={`M${d} -98 Q${d + 22} -60 ${d - 6} -10`} stroke="#FFE6D2" strokeWidth={8} fill="none" strokeLinecap="round" opacity={0.85} />)}
    </g>
    <Cara t={t + 0.7} x={0} y={-66} s={0.34} sep={84} mx={mx} my={my} boca={boca} />
    {check > 0 ? <Check k={check} x={150} y={-110} /> : null}
  </g>
);
const Sashimi: React.FC<{x: number; y: number; s?: number; r?: number; check?: number}> = ({x, y, s = 1, r = 0, check = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <g filter="url(#vQueso)">
      {[-1, 0, 1].map((i) => (
        <g key={i} transform={`translate(${i * 70} ${Math.abs(i) * 10}) rotate(${i * 14})`}>
          <rect x={-52} y={-100} width={104} height={200} rx={34} fill="url(#suSalmon)" />
          {[-60, -10, 40].map((d) => <path key={d} d={`M-44 ${d} Q0 ${d + 26} 44 ${d}`} stroke="#FFE6D2" strokeWidth={8} fill="none" strokeLinecap="round" opacity={0.85} />)}
        </g>
      ))}
    </g>
    {check > 0 ? <Check k={check} x={110} y={-110} /> : null}
  </g>
);
const Check: React.FC<{k: number; x: number; y: number}> = ({k, x, y}) => (
  <g transform={`translate(${x} ${y}) scale(${back(k)})`}>
    <circle r={44} fill="#3CC46E" stroke="#fff" strokeWidth={7} />
    <path d="M-20 0 L-6 16 L22 -16" stroke="#fff" strokeWidth={11} fill="none" strokeLinecap="round" strokeLinejoin="round" />
  </g>
);

// Cuchara sopera con queso crema (con carita), aceite o mayonesa
const Cuchara: React.FC<{t: number; x: number; y: number; s?: number; r?: number; lleno?: number; tipo: 'queso' | 'aceite' | 'mayo'; boca?: Boca; mx?: number; my?: number; rubor?: number}> = ({t, x, y, s = 1, r = 0, lleno = 1, tipo, boca = 'feliz', mx = 0, my = 0, rubor = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <path d="M-90 14 L-340 62" stroke="#6C7C80" strokeWidth={42} strokeLinecap="round" />
    <path d="M-90 8 L-340 56" stroke="url(#suMetal)" strokeWidth={30} strokeLinecap="round" />
    <ellipse rx={122} ry={76} fill="url(#suMetal)" filter="url(#vDuro)" />
    <ellipse cy={-6} rx={102} ry={56} fill="#8A9A9E" />
    {tipo === 'aceite' ? (
      <g opacity={lleno}>
        <ellipse cy={-8} rx={98} ry={52} fill="url(#suAceite)" />
        <ellipse cx={-34} cy={-26} rx={34} ry={11} fill="#fff" opacity={0.65} />
        {[0, 1, 2].map((i) => <circle key={i} cx={-30 + i * 34} cy={-4 + Math.sin(t * 4 + i) * 6} r={6} fill="#FFF6C0" opacity={0.6} />)}
      </g>
    ) : lleno > 0 ? (
      <g transform={`translate(0 -14) scale(${lleno})`}>
        <path d={blob(98, 12, tipo === 'mayo' ? 9 : 7, 0.2)} transform="translate(0 -30) scale(1 0.72)" fill={tipo === 'mayo' ? 'url(#suMayo)' : 'url(#suQueso)'} filter="url(#vQueso)" />
        {tipo === 'queso' ? <Cara t={t + 1.1} x={0} y={-48} s={0.3} sep={84} mx={mx} my={my} boca={boca} /> : null}
        {rubor > 0 ? <g opacity={rubor}><ellipse cx={-50} cy={-22} rx={20} ry={9} fill="#FF8F9B" /><ellipse cx={50} cy={-22} rx={20} ry={9} fill="#FF8F9B" /></g> : null}
      </g>
    ) : null}
  </g>
);

// Gota de aceite con gafas de sol subidas a la frente
const GOTA = 'M0 -132 C44 -66 86 -20 86 34 C86 86 48 116 0 116 C-48 116 -86 86 -86 34 C-86 -20 -44 -66 0 -132 Z';
const Gota: React.FC<{t: number; x: number; y: number; s?: number; r?: number; boca?: Boca; mx?: number; my?: number; brazo?: number; o?: number}> = ({t, x, y, s = 1, r = 0, boca = 'feliz', mx = 0, my = 0, brazo = 0, o = 1}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} opacity={o}>
    {brazo > 0 ? <g><path d={`M60 50 Q120 ${50 - brazo * 20} ${150} ${40 - brazo * 80}`} stroke="#C68610" strokeWidth={16} fill="none" strokeLinecap="round" /><circle cx={150} cy={40 - brazo * 80} r={18} fill="#F7C844" stroke="#C68610" strokeWidth={5} /></g> : null}
    <path d={GOTA} fill="url(#suOro)" filter="url(#vBola)" />
    <ellipse cx={-34} cy={-10} rx={13} ry={32} fill="#fff" opacity={0.55} transform="rotate(24 -34 -10)" />
    <Cara t={t + 0.4} x={0} y={42} s={0.4} sep={72} mx={mx} my={my} boca={boca} />
    <g transform="translate(0 -22)">
      <rect x={-70} y={-17} width={58} height={32} rx={13} fill="#18182A" />
      <rect x={12} y={-17} width={58} height={32} rx={13} fill="#18182A" />
      <path d="M-12 -4 Q0 -13 12 -4" stroke="#18182A" strokeWidth={6} fill="none" />
      <path d="M-60 -8 L-40 -8 M22 -8 L42 -8" stroke="#fff" strokeWidth={4} opacity={0.6} strokeLinecap="round" />
    </g>
  </g>
);

// Tarro de mayonesa con bigote
const Tarro: React.FC<{t: number; x: number; y: number; s?: number; r?: number; boca?: Boca; mx?: number; my?: number; tapa?: boolean}> = ({t, x, y, s = 1, r = 0, boca = 'feliz', mx = 0, my = 0, tapa = true}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    {tapa ? <ellipse cx={0} cy={156} rx={130} ry={22} fill="#000" opacity={0.25} /> : null}
    <rect x={-118} y={-150} width={236} height={302} rx={58} fill="url(#suMayo)" filter="url(#vDuro)" />
    {tapa ? <rect x={-102} y={-198} width={204} height={60} rx={16} fill="#D6362A" filter="url(#vDuro)" /> : <g><rect x={-96} y={-172} width={192} height={36} rx={10} fill="#E8D8B0" /><ellipse cx={0} cy={-172} rx={90} ry={14} fill="#FFF6DE" /></g>}
    <rect x={-118} y={36} width={236} height={82} fill="#F2B544" />
    <Txt x={0} y={94} s={48} c="#7A1E10">MAYO</Txt>
    <Cara t={t + 1.5} x={0} y={-86} s={0.44} sep={70} mx={mx} my={my} boca={boca} />
    <path d="M0 -60 C-14 -72 -42 -72 -58 -52 C-40 -60 -20 -54 0 -52 C20 -54 40 -60 58 -52 C42 -72 14 -72 0 -60 Z" fill="#2A1710" />
  </g>
);

// Báscula de cocina con pantalla
const Bascula: React.FC<{x: number; y: number; s?: number; texto: string; destello?: number}> = ({x, y, s = 1, texto, destello = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={108} rx={290} ry={30} fill="#000" opacity={0.3} />
    <rect x={-250} y={-40} width={500} height={144} rx={44} fill="#E2EDE9" filter="url(#vDuro)" />
    <rect x={-120} y={-64} width={240} height={30} rx={8} fill="#8E9E9C" />
    <ellipse cx={0} cy={-68} rx={232} ry={34} fill="url(#suMetal)" filter="url(#vDuro)" />
    <rect x={-160} y={-10} width={320} height={96} rx={18} fill="#0C2420" />
    {destello > 0 ? <rect x={-160} y={-10} width={320} height={96} rx={18} fill="#7CF0C0" opacity={destello * 0.5} /> : null}
    <path d="M-128 66 C-150 46 -138 26 -124 12 C-124 28 -114 30 -110 24 C-100 40 -104 58 -128 66 Z" fill="#FF8A3A" />
    <Txt x={-10} y={64} s={66} c="#8CFFD0">{texto}</Txt>
    <Txt x={110} y={64} s={30} c="#8CFFD0" a="middle">kcal</Txt>
  </g>
);

// Sello que cae
const Sello: React.FC<{x: number; y: number; k: number; n: string; c?: string; r?: number; s?: number}> = ({x, y, k, n, c = '#C0392B', r = -10, s = 1}) => {
  if (k <= 0) return null;
  const e = easeIn(clamp(k));
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${lerp(2.4, 1, e) * s})`} opacity={clamp(k * 3)}>
      <circle r={112} fill={c} stroke="#fff" strokeWidth={8} />
      <circle r={92} fill="none" stroke="#fff" strokeWidth={4} strokeDasharray="10 9" opacity={0.8} />
      <Txt x={0} y={-40} s={42} c="#fff">≈</Txt>
      <Txt x={0} y={24} s={76} c="#fff">{n}</Txt>
      <Txt x={0} y={70} s={36} c="#fff">kcal</Txt>
    </g>
  );
};

const Palillos: React.FC<{x: number; y: number; r?: number; s?: number; abre?: number}> = ({x, y, r = 0, s = 1, abre = 6}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} filter="url(#vDuro)">
    {[-1, 1].map((l) => <path key={l} transform={`rotate(${l * abre})`} d={`M-300 ${l * 16 - 9} L300 ${l * 16 - 4} L300 ${l * 16 + 4} L-300 ${l * 16 + 9} Z`} fill="#D29A5A" />)}
    {[-1, 1].map((l) => <rect key={`p${l}`} transform={`rotate(${l * abre})`} x={-300} y={l * 16 - 10} width={60} height={20} fill="#8A3A20" />)}
  </g>
);
const Cuenco: React.FC<{x: number; y: number; s?: number; t: number}> = ({x, y, s = 1, t}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={8} cy={12} rx={96} ry={96} fill="#000" opacity={0.25} />
    <circle r={92} fill="url(#suPlato)" filter="url(#vBola)" />
    <circle r={82} fill="none" stroke="#2E6AA8" strokeWidth={6} strokeDasharray="14 10" />
    <circle r={68} fill="#3A1608" />
    <ellipse cx={-22 + Math.sin(t) * 4} cy={-24} rx={26} ry={10} fill="#fff" opacity={0.35} />
  </g>
);
const Farol: React.FC<{x: number; y: number; t: number; s?: number; fase?: number}> = ({x, y, t, s = 1, fase = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${Math.sin(t * 1.3 + fase) * 4}) scale(${s})`}>
    <line x1={0} y1={-140} x2={0} y2={-600} stroke="#1A0A06" strokeWidth={5} />
    <circle r={210} fill="url(#suFarol)" />
    <ellipse rx={78} ry={98} fill="#D83A2A" filter="url(#vBola)" />
    {[-50, -20, 10, 40, 70].map((d) => <path key={d} d={`M-76 ${d - 10} Q0 ${d + 8} 76 ${d - 10}`} stroke="#8A1A12" strokeWidth={4} fill="none" opacity={0.6} />)}
    <rect x={-40} y={-112} width={80} height={22} rx={6} fill="#1A0A06" />
    <rect x={-40} y={90} width={80} height={22} rx={6} fill="#1A0A06" />
    <path d="M0 112 L0 150" stroke="#F2B544" strokeWidth={6} />
  </g>
);
const PLATOS = ['#E8505B', '#F2B544', '#3BA4D8', '#7CC46E', '#B06AD8'];
const PlatoCinta: React.FC<{x: number; y: number; i: number}> = ({x, y, i}) => (
  <g transform={`translate(${x} ${y})`}>
    <ellipse cy={10} rx={96} ry={26} fill="#000" opacity={0.3} />
    <ellipse rx={92} ry={26} fill={PLATOS[i % 5]} />
    <ellipse cy={-4} rx={70} ry={18} fill="#fff" opacity={0.25} />
    {i % 2 ? (
      <g transform="translate(0 -30)">{[-34, 34].map((d) => <g key={d} transform={`translate(${d} 0)`}><circle r={30} fill="#1D2821" /><circle r={23} fill="#F7F2E6" /><circle r={9} fill="#FF8552" /></g>)}</g>
    ) : (
      <g transform="translate(0 -22) scale(0.36)"><ellipse cy={14} rx={164} ry={62} fill="#F7F2E6" /><path d={SALM} fill="#FF8552" /></g>
    )}
  </g>
);

// Persona del sofá (sudadera). movil: contenido de su pantalla (124×220 centrada). mano: 0→1 lleva la mano derecha al botón
const Persona: React.FC<{t: number; x: number; y: number; s?: number; boca?: Boca; mx?: number; my?: number; ojeras?: number; movil?: React.ReactNode; mano?: number; r?: number}> = ({t, x, y, s = 1, boca = 'feliz', mx = 0, my = 0, ojeras = 0, movil, mano = 0, r = 0}) => {
  const mr = {x: lerp(78, 30, mano), y: lerp(206, 232, mano)};
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
      <path d="M-130 30 C-140 -40 140 -40 130 30 Z" fill="#323C76" />
      <path d="M-214 320 C-218 150 -172 50 -60 34 L60 34 C172 50 218 150 214 320 Z" fill="url(#suSudadera)" filter="url(#vDuro)" />
      <path d="M-30 50 L-36 130 M30 50 L36 130" stroke="#E8ECF8" strokeWidth={7} strokeLinecap="round" />
      <rect x={-36} y={-14} width={72} height={64} rx={22} fill="#D2936A" />
      <ellipse cx={-108} cy={-98} rx={20} ry={30} fill="#E0A27A" />
      <ellipse cx={108} cy={-98} rx={20} ry={30} fill="#E0A27A" />
      <ellipse cx={0} cy={-102} rx={110} ry={126} fill="url(#suPiel)" filter="url(#vBola)" />
      <path d="M-116 -110 C-126 -236 124 -246 118 -110 C104 -156 64 -176 14 -170 C-30 -192 -84 -168 -116 -110 Z" fill="#3A2418" />
      <Cara t={t} x={0} y={-96} s={0.42} sep={84} mx={mx} my={my} boca={boca} />
      {ojeras > 0 ? <g opacity={ojeras}>{[-1, 1].map((l) => <path key={l} d={`M${l * 35 - 18} -70 Q${l * 35} -60 ${l * 35 + 18} -70`} stroke="#7A4A7A" strokeWidth={5} fill="none" strokeLinecap="round" />)}</g> : null}
      {movil ? (
        <g>
          <path d="M-172 100 Q-236 236 -86 214" stroke="#4A58A0" strokeWidth={60} fill="none" strokeLinecap="round" />
          <path d={`M172 100 Q236 236 ${mr.x + 8} ${mr.y + 6}`} stroke="#4A58A0" strokeWidth={60} fill="none" strokeLinecap="round" />
          <g transform="translate(0 150)">
            <rect x={-72} y={-124} width={144} height={248} rx={24} fill="#15151A" />
            <rect x={-62} y={-112} width={124} height={224} rx={16} fill="#FFFFFF" />
            {movil}
          </g>
          <circle cx={-80} cy={210} r={30} fill="#E0A27A" />
          <circle cx={mr.x} cy={mr.y} r={30} fill="#E0A27A" />
        </g>
      ) : (
        <g>
          <path d="M-172 100 Q-220 200 -196 310" stroke="#4A58A0" strokeWidth={60} fill="none" strokeLinecap="round" />
          <path d="M172 100 Q220 200 196 310" stroke="#4A58A0" strokeWidth={60} fill="none" strokeLinecap="round" />
          <circle cx={-196} cy={326} r={30} fill="#E0A27A" />
          <circle cx={196} cy={326} r={30} fill="#E0A27A" />
        </g>
      )}
    </g>
  );
};

const Tomate: React.FC<{t: number; x: number; y: number; s?: number; mx?: number; my?: number; boca?: Boca}> = ({t, x, y, s = 1, mx = 0, my = 0, boca = 'feliz'}) => (
  <g transform={`translate(${x} ${y}) rotate(${Math.sin(t * 2.2) * 4}) scale(${s})`}>
    <ellipse cy={96} rx={110} ry={18} fill="#000" opacity={0.25} />
    <ellipse rx={118} ry={104} fill="url(#suTomate)" filter="url(#vBola)" />
    <path d="M0 -100 L-40 -128 L-14 -96 L-56 -88 L-6 -84 L0 -60 L8 -84 L56 -88 L16 -96 L40 -128 Z" fill="#3E8A2E" />
    <Cara t={t + 0.3} x={0} y={0} s={0.42} sep={80} mx={mx} my={my} boca={boca} />
  </g>
);
const Brocoli: React.FC<{t: number; x: number; y: number; s?: number; mx?: number; my?: number}> = ({t, x, y, s = 1, mx = 0, my = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${Math.sin(t * 1.8 + 1) * 4}) scale(${s})`}>
    <ellipse cy={150} rx={90} ry={16} fill="#000" opacity={0.25} />
    <path d="M-36 150 L-26 20 L26 20 L36 150 Z" fill="#9CCB6A" filter="url(#vHoja)" />
    <g filter="url(#vHoja)">{[[-70, -10, 62], [0, -50, 74], [70, -10, 62], [-36, 30, 54], [36, 30, 54]].map(([a, b, rr], i) => <circle key={i} cx={a} cy={b} r={rr} fill={i % 2 ? '#4E9A3C' : '#3C8A30'} />)}</g>
    <Cara t={t + 0.9} x={0} y={20} s={0.36} sep={74} mx={mx} my={my} />
  </g>
);

// ───────────────────────── fondos ─────────────────────────
const Motas: React.FC<{t: number; x0: number; x1: number; y0: number; y1: number; n?: number; c?: string; o?: number}> = ({t, x0, x1, y0, y1, n = 14, c = '#FFF1C8', o = 0.35}) => (
  <g>{Array.from({length: n}, (_, i) => <circle key={i} cx={x0 + rnd(i, 61) * (x1 - x0) + Math.sin(t * 0.7 + i) * 24} cy={y0 + (((rnd(i, 62) * (y1 - y0) - t * (16 + rnd(i, 63) * 20)) % (y1 - y0)) + (y1 - y0)) % (y1 - y0)} r={3 + rnd(i, 64) * 5} fill={c} opacity={o} />)}</g>
);

// Restaurante con cinta: pared turquesa con listones, shoji iluminado, botellas, farolillos, cinta con platos de colores
const FondoRest: React.FC<{t: number; cinta?: number; vel?: number}> = ({t, cinta = 1300, vel = 140}) => (
  <g>
    <rect x={-700} y={-500} width={2480} height={3000} fill="url(#suTeal)" />
    {Array.from({length: 18}, (_, i) => <rect key={i} x={-500 + i * 130} y={380} width={10} height={cinta - 400} fill="#04201F" opacity={0.35} />)}
    <g filter="url(#b8)">
      <rect x={600} y={500} width={420} height={420} rx={10} fill="#FFE4A8" opacity={0.6} />
      {[1, 2, 3].map((i) => <rect key={i} x={600 + i * 105} y={500} width={8} height={420} fill="#5A3A1A" opacity={0.7} />)}
      {[1, 2, 3].map((i) => <rect key={`h${i}`} x={600} y={500 + i * 105} width={420} height={8} fill="#5A3A1A" opacity={0.7} />)}
    </g>
    <rect x={-400} y={940} width={2000} height={26} fill="#2A160C" />
    <g filter="url(#b8)" opacity={0.75}>
      {Array.from({length: 7}, (_, i) => <rect key={i} x={40 + i * 74} y={820 - (i % 3) * 30} width={46} height={120 + (i % 3) * 30} rx={14} fill={['#2E7A4A', '#E8E0C8', '#8A2A1A', '#F2B544', '#3A5A8A', '#E8E0C8', '#2E7A4A'][i]} />)}
    </g>
    <path d={`M620 420 L1060 420 L760 ${cinta} L40 ${cinta} Z`} fill="url(#suRayo)" opacity={0.45} />
    <Motas t={t} x0={100} x1={900} y0={520} y1={cinta - 40} />
    <Farol x={130} y={660} t={t} s={0.95} />
    <Farol x={960} y={700} t={t} s={0.8} fase={1.7} />
    <rect x={-400} y={cinta - 36} width={2000} height={120} fill="#273034" />
    {Array.from({length: 30}, (_, i) => { const xx = ((i * 80 - t * vel) % 2400 + 2400) % 2400 - 600; return <rect key={i} x={xx} y={cinta - 30} width={4} height={110} fill="#11181A" opacity={0.6} />; })}
    <rect x={-400} y={cinta - 48} width={2000} height={16} fill="url(#suMetal)" />
    {Array.from({length: 9}, (_, i) => { const xx = ((i * 300 - t * vel) % 2700 + 2700) % 2700 - 600; return <PlatoCinta key={i} x={xx} y={cinta - 56} i={i} />; })}
    <rect x={-400} y={cinta + 84} width={2000} height={1000} fill="url(#suMadera)" />
    <rect x={-400} y={cinta + 84} width={2000} height={1000} fill="#fff" filter="url(#madera)" opacity={0.45} />
    <rect x={-400} y={cinta + 80} width={2000} height={12} fill="#FFE6B8" opacity={0.6} />
  </g>
);

// Mesa vista desde arriba: nogal, esterilla de bambú y tabla
const FondoTabla: React.FC<{t: number}> = ({t}) => (
  <g>
    <rect x={-700} y={-500} width={2480} height={3000} fill="url(#suNogal)" />
    <rect x={-700} y={-500} width={2480} height={3000} fill="#fff" filter="url(#madera)" opacity={0.35} />
    <g transform="rotate(-8 540 1050)">
      <rect x={40} y={540} width={1000} height={1020} rx={18} fill="#CDB97C" />
      {Array.from({length: 36}, (_, i) => <line key={i} x1={40} x2={1040} y1={556 + i * 28} y2={556 + i * 28} stroke="#9A844E" strokeWidth={4} />)}
      {[260, 820].map((xx) => <line key={xx} x1={xx} x2={xx} y1={540} y2={1560} stroke="#5A4426" strokeWidth={6} />)}
    </g>
    <g transform="rotate(4 540 1060)">
      <rect x={170} y={720} width={740} height={700} rx={40} fill="url(#suMadera)" filter="url(#vDuro)" />
      {Array.from({length: 9}, (_, i) => <path key={i} d={`M190 ${760 + i * 74} q180 ${-14 + (i % 3) * 10} 360 0 t340 0`} stroke="#A26A38" strokeWidth={3} fill="none" opacity={0.45} />)}
    </g>
    <g transform="translate(150 600)">
      <circle r={124} fill="#22222E" filter="url(#vBola)" />
      <circle r={100} fill="url(#suArroz)" />
      <Granos R={92} n={40} />
    </g>
    <g transform="translate(960 600)"><circle r={64} fill="#E2F0EA" filter="url(#vBola)" /><circle r={30} fill="#C0392B" /></g>
    <g transform="translate(170 1480)">{[0, 1, 2].map((i) => <ellipse key={i} cx={i * 26} cy={-i * 10} rx={50} ry={34} fill="#F7B7A8" stroke="#E08A80" strokeWidth={3} />)}</g>
    <path d={blob(44, 9, 3, 0.25)} transform="translate(860 1470)" fill="#8CC84E" filter="url(#vHoja)" />
    <path d="M-200 420 L700 420 L1300 1700 L200 1700 Z" fill="url(#suRayo)" opacity={0.3} />
    <Motas t={t} x0={100} x1={1000} y0={500} y1={1500} n={10} />
  </g>
);

const FondoCorte: React.FC<{t: number}> = ({t}) => (
  <g>
    <rect x={-1200} y={-1200} width={3480} height={4400} fill="url(#suCorte)" />
    {Array.from({length: 26}, (_, i) => {
      const yy = ((rnd(i, 71) * 2200 - t * (30 + rnd(i, 72) * 40)) % 2200 + 2200) % 2200 - 100, xx = rnd(i, 73) * 1300 - 110 + Math.sin(t + i) * 20;
      return <ellipse key={i} cx={xx} cy={yy} rx={22 + rnd(i, 74) * 14} ry={12 + rnd(i, 75) * 6} transform={`rotate(${(rnd(i, 76) * 180 + t * 30).toFixed(0)} ${xx.toFixed(0)} ${yy.toFixed(0)})`} fill="#F7F2E6" opacity={0.18 + rnd(i, 77) * 0.2} />;
    })}
    {Array.from({length: 12}, (_, i) => { const q = (t * 0.25 + rnd(i, 78)) % 1; return <circle key={`b${i}`} cx={rnd(i, 79) * 1080} cy={1700 - q * 1300} r={8 + rnd(i, 80) * 14} fill="none" stroke="#CFFFF6" strokeWidth={4} opacity={0.4 * (1 - q)} />; })}
  </g>
);

type Tono = 'teal' | 'crema' | 'azul';
const TONOS: Record<Tono, [string, string, string]> = {teal: ['#3AA49C', '#155C58', '#E2F4EE'], crema: ['#F5E4C4', '#D2AE7C', '#FFFFFF'], azul: ['#3E8AC0', '#173C64', '#E4F0FA']};
// Encimera a ras: azulejos con junta, ventana con luz, utensilios colgados
const FondoEncimera: React.FC<{t: number; tono: Tono; mesa?: number}> = ({t, tono, mesa = 1330}) => {
  const [a, b, j] = TONOS[tono];
  return (
    <g>
      <linearGradient id={`suEn${tono}`} x1="0" y1="0" x2="0.5" y2="1"><stop offset="0" stopColor={b} /><stop offset="0.6" stopColor={a} /><stop offset="1" stopColor={b} /></linearGradient>
      <rect x={-700} y={-500} width={2480} height={3000} fill={`url(#suEn${tono})`} />
      {Array.from({length: 22}, (_, i) => <line key={`h${i}`} x1={-700} x2={1800} y1={420 + i * 110} y2={420 + i * 110} stroke={j} strokeWidth={5} opacity={0.22} />)}
      {Array.from({length: 24}, (_, i) => <line key={`v${i}`} x1={-560 + i * 110} x2={-560 + i * 110} y1={420} y2={mesa} stroke={j} strokeWidth={5} opacity={0.22} />)}
      {Array.from({length: 12}, (_, i) => <rect key={`g${i}`} x={-540 + Math.floor(rnd(i, 21) * 20) * 110 + 16} y={440 + Math.floor(rnd(i, 22) * 8) * 110 + 14} width={30} height={10} rx={5} fill="#fff" opacity={0.3} />)}
      <g>
        <rect x={30} y={500} width={340} height={440} rx={14} fill="#5A3A22" />
        <rect x={50} y={520} width={300} height={400} fill="url(#suCieloD)" />
        <rect x={194} y={520} width={12} height={400} fill="#5A3A22" />
        <rect x={50} y={714} width={300} height={12} fill="#5A3A22" />
        <circle cx={290} cy={580} r={40} fill="#FFF6D0" opacity={0.9} />
      </g>
      <path d={`M60 520 L360 520 L1100 ${mesa} L420 ${mesa} Z`} fill="url(#suRayo)" opacity={0.5} />
      <Motas t={t} x0={200} x1={900} y0={560} y1={mesa - 20} />
      <g transform={`translate(860 520) rotate(${Math.sin(t * 1.1) * 3})`} opacity={0.85}>
        <line x1={-150} x2={150} y1={0} y2={0} stroke="#6C5A48" strokeWidth={10} />
        <path d="M-100 0 L-100 150 M-100 150 a30 22 0 1 0 1 0" stroke="#8A989A" strokeWidth={10} fill="none" />
        <path d="M0 0 L0 120 C-34 150 -34 210 0 226 C34 210 34 150 0 120" stroke="#8A989A" strokeWidth={8} fill="none" />
        <path d="M100 0 L100 140 L84 200 L116 200 L100 140" stroke="#8A989A" strokeWidth={8} fill="#B8C4C6" />
      </g>
      <rect x={-700} y={mesa} width={2480} height={46} fill="#ECE5D6" />
      <rect x={-700} y={mesa} width={2480} height={10} fill="#fff" opacity={0.8} />
      <rect x={-700} y={mesa + 46} width={2480} height={1000} fill="#6E4024" />
      {Array.from({length: 8}, (_, i) => <rect key={i} x={-500 + i * 330} y={mesa + 80} width={300} height={600} rx={12} fill="#7E4C2C" stroke="#4E2A14" strokeWidth={6} />)}
    </g>
  );
};

// Fogón visto desde arriba: acero, llamas azules alrededor del fuego y borde de la campana
const Llamas: React.FC<{t: number; cx: number; cy: number; r: number; n?: number}> = ({t, cx, cy, r, n = 26}) => (
  <g>{Array.from({length: n}, (_, i) => {
    const a = (i / n) * Math.PI * 2, h = 34 + Math.sin(t * 13 + i * 2.1) * 8;
    return <path key={i} transform={`translate(${cx + Math.cos(a) * r} ${cy + Math.sin(a) * r}) rotate(${(a * 180) / Math.PI + 90})`} d={`M-12 0 Q-10 ${-h * 0.6} 0 ${-h} Q10 ${-h * 0.6} 12 0 Z`} fill={i % 2 ? '#4AA8FF' : '#8AD0FF'} opacity={0.9} />;
  })}</g>
);
const FondoFogon: React.FC<{t: number}> = ({t}) => (
  <g>
    <rect x={-700} y={-500} width={2480} height={3000} fill="url(#suFogon)" />
    {Array.from({length: 40}, (_, i) => <line key={i} x1={-700} x2={1800} y1={420 + i * 40} y2={430 + i * 40} stroke="#fff" strokeWidth={2} opacity={0.04} />)}
    <rect x={-700} y={380} width={2480} height={110} fill="#2A2E34" />
    <rect x={-700} y={486} width={2480} height={8} fill="#8A949A" opacity={0.6} />
    {[[110, 640], [970, 640], [110, 1500], [970, 1500]].map(([a, b], i) => (
      <g key={i} transform={`translate(${a} ${b})`}><circle r={120} fill="#111316" /><circle r={90} fill="none" stroke="#3A3E44" strokeWidth={14} /><circle r={40} fill="#26292E" /></g>
    ))}
  </g>
);

// Mesa de restaurante (arriba): laca roja con reflejos y esterilla
const FondoMesa: React.FC<{t: number}> = ({t}) => (
  <g>
    <rect x={-700} y={-500} width={2480} height={3000} fill="url(#suLaca)" />
    {[0, 1, 2].map((i) => <path key={i} d={`M${-300 + i * 520 + Math.sin(t * 0.4) * 20} 420 L${-120 + i * 520} 420 L${300 + i * 520} 1700 L${120 + i * 520} 1700 Z`} fill="#fff" opacity={0.05} />)}
    <g transform="rotate(6 540 1100)">
      <rect x={110} y={720} width={860} height={760} rx={16} fill="#D8C48A" opacity={0.95} />
      {Array.from({length: 30}, (_, i) => <line key={i} x1={110} x2={970} y1={734 + i * 25} y2={734 + i * 25} stroke="#A68E56" strokeWidth={3} />)}
    </g>
    <g transform="translate(150 560)"><circle r={86} fill="#2A3A30" filter="url(#vBola)" /><circle r={66} fill="#8AB860" /><ellipse cx={-20} cy={-20} rx={22} ry={8} fill="#fff" opacity={0.4} /></g>
    <g transform="translate(930 1480)"><ellipse rx={90} ry={60} fill="url(#suPlato)" />{[0, 1, 2].map((i) => <ellipse key={i} cx={-20 + i * 20} cy={-i * 6} rx={34} ry={22} fill="#F7B7A8" stroke="#E08A80" strokeWidth={3} />)}</g>
    <Motas t={t} x0={100} x1={1000} y0={500} y1={1500} n={8} o={0.2} />
  </g>
);

// Salón: noche (ventana con ciudad, nevera casi vacía) o luz cálida (sol, nevera llena)
const FondoSalon: React.FC<{t: number; calido?: boolean; reloj?: number}> = ({t, calido = false, reloj = 0}) => (
  <g>
    <rect x={-700} y={-500} width={2480} height={3000} fill={calido ? 'url(#suDia)' : 'url(#suNoche)'} />
    <g>
      <rect x={20} y={480} width={420} height={560} rx={12} fill={calido ? '#8A5A3A' : '#1A1A30'} />
      <rect x={40} y={500} width={380} height={520} fill={calido ? 'url(#suCieloD)' : 'url(#suCielo)'} />
      {calido ? <circle cx={330} cy={600} r={60} fill="#FFF2C0" /> : <circle cx={340} cy={580} r={34} fill="#F4F0D8" />}
      {Array.from({length: 7}, (_, i) => <rect key={i} x={40 + i * 56} y={760 + (i % 3) * 50} width={50} height={300} fill={calido ? '#C99A76' : '#22244A'} />)}
      {!calido ? Array.from({length: 24}, (_, i) => <rect key={`w${i}`} x={50 + (i % 7) * 56 + (i % 2) * 18} y={790 + Math.floor(i / 7) * 46 + (i % 3) * 50} width={12} height={16} fill="#FFD77A" opacity={0.5 + 0.5 * rnd(i, 5)} />) : null}
      <rect x={220} y={500} width={10} height={520} fill={calido ? '#8A5A3A' : '#1A1A30'} />
      <path d={`M10 470 L120 470 Q${100 + Math.sin(t * 1.3) * 10} 760 ${80 + Math.sin(t * 1.1) * 14} 1060 L10 1060 Z`} fill={calido ? '#E8C27A' : '#5A3A6A'} opacity={0.95} />
    </g>
    {calido ? <path d="M60 500 L420 500 L1000 1500 L420 1500 Z" fill="url(#suRayo)" opacity={0.55} /> : null}
    <g transform="translate(560 520)">
      <rect x={0} y={0} width={240} height={560} rx={20} fill={calido ? '#F4F0E6' : '#B8BCD0'} />
      <rect x={14} y={14} width={212} height={532} rx={10} fill={calido ? '#FFF8E0' : '#E8F0FF'} opacity={calido ? 1 : 0.85} />
      {[180, 330, 470].map((yy) => <rect key={yy} x={14} y={yy} width={212} height={8} fill="#A8B0C0" />)}
      {calido ? (
        <g>
          {[[50, 150, '#E8402A'], [110, 140, '#8CCB4E'], [180, 150, '#F2B544'], [60, 300, '#FF8552'], [140, 300, '#3C8A30'], [70, 440, '#F7F2E6'], [160, 440, '#C0392B']].map(([a, b, c], i) => <circle key={i} cx={a as number} cy={b as number} r={28} fill={c as string} />)}
        </g>
      ) : <rect x={150} y={250} width={34} height={80} rx={10} fill="#8AA0B8" />}
      <path d="M240 0 L330 40 L330 600 L240 560 Z" fill={calido ? '#E8E2D4' : '#9EA2B8'} />
    </g>
    {!calido ? <ellipse cx={680} cy={820} rx={200} ry={300} fill="#DDEBFF" opacity={0.12} /> : null}
    <g transform={`translate(960 620)`}>
      <circle r={260} fill="url(#suLampara)" opacity={calido ? 0.6 : 0.9} />
      <path d="M-70 -50 L70 -50 L100 40 L-100 40 Z" fill="#F2D49A" />
      <rect x={-6} y={40} width={12} height={900} fill="#3A2A20" />
    </g>
    <rect x={-700} y={1020} width={2480} height={1000} fill={calido ? '#9A6A48' : '#2A2440'} />
    <path d="M-100 1080 Q540 1040 1180 1080 L1180 1300 L-100 1300 Z" fill={calido ? '#D2875A' : '#4A3E70'} filter="url(#vDuro)" />
    <rect x={-100} y={1290} width={1280} height={400} rx={40} fill={calido ? '#B8703E' : '#3A305E'} />
    {reloj > 0 ? (
      <g transform={`translate(860 1330) scale(${1 + golpe(t, reloj, 0.35) * 0.15})`}>
        <rect x={-130} y={-70} width={260} height={130} rx={24} fill="#16161E" filter="url(#vDuro)" />
        <Txt x={0} y={22} s={70} c="#FF6B4A">21:00</Txt>
      </g>
    ) : null}
  </g>
);

// ══ ESCENAS ══
const scr = (x: number, y: number, z: number, fx: number, fy: number) => ({x: 540 + (x - fx) * z, y: 960 + (y - fy) * z});
const Anillos: React.FC<{t: number; t0: number; x: number; y: number; c?: string; r?: number}> = ({t, t0, x, y, c = '#FFF4D0', r = 260}) => {
  const k = prog(t, t0, t0 + 0.4);
  return k <= 0 || k >= 1 ? null : <g>{[0, 1].map((i) => <circle key={i} cx={x} cy={y} r={r * (0.4 + easeOut(k) * (0.8 + i * 0.4))} fill="none" stroke={c} strokeWidth={14 * (1 - k)} opacity={1 - k} />)}</g>;
};

// e0 · «¿Pides sushi para cenar ligero? Mira lo que se le sube encima.»
const EscGancho: React.FC<E> = ({t, d, c}) => {
  const tSu = c('sushi'), tLi = c('ligero'), tMi = c('Mira'), tSb = c('sube'), tEn = c('encima');
  const B = t >= tMi;
  const z = B ? lerp(1.3, 1.4, ease(prog(t, tMi, d))) : lerp(1.08, 1.16, ease(prog(t, 0, tMi)));
  const fy = B ? 920 : 900;
  const cae = easeIn(prog(t, tMi + 0.05, tEn + 0.1));
  const llega = t >= tEn + 0.1;
  const tiembla = t > tLi && !llega ? Math.sin(t * 38) * 1.6 : 0;
  const boca: Boca = llega ? 'triste' : B ? 'o' : t > tSu ? 'risa' : 'feliz';
  const goteo = easeIn(prog(t, 0, tMi));
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={z} fx={540} fy={fy}>
        <FondoRest t={t} />
        <Nigiri t={t} x={190} y={1220} s={0.72} r={-4} mx={0.9} my={-0.3} boca={llega ? 'o' : 'feliz'} />
        <Sombra x={540} y={1300} rx={290} ry={40} />
        <Maki t={t} x={540} y={1060} s={1.25} r={tiembla} boca={boca} mx={B && !llega ? -0.3 : 0} my={B && !llega ? -1 : 0} tag={1} queso={llega ? 1 : 0} salsa={B ? easeOut(prog(t, tSb, tEn + 0.25)) : 0} sq={-golpe(t, tSu, 0.45) * 0.9 + golpe(t, tEn + 0.1, 0.35) * 1.4} sudor={llega ? 1 : 0} brazos={B ? lerp(0, 0.9, ease(prog(t, tMi, tMi + 0.3))) : golpe(t, tLi, 0.5)} />
        {!B ? <g transform={`translate(540 ${lerp(600, 690, goteo)}) scale(0.28)`}><g transform="translate(0 150)"><CapaQueso k={1} /></g></g> : null}
        {B ? <Cuchara t={t} tipo="queso" x={lerp(120, 300, easeOut(prog(t, tMi, tMi + 0.3)))} y={640} s={0.6} r={lerp(0, 70, ease(prog(t, tMi + 0.1, tSb)))} lleno={0} /> : null}
        {B && !llega ? <g transform={`translate(${lerp(360, 540, cae)} ${lerp(640, 872, cae)}) rotate(${lerp(-40, 0, cae)}) scale(${1.25 * lerp(0.55, 1, cae)})`}><g transform="translate(0 150)"><CapaQueso k={1} /></g></g> : null}
        {B ? <Gota t={t} x={llega ? 760 : lerp(800, 740, cae)} y={llega ? 880 : lerp(660, 860, cae)} s={0.55} r={llega ? -10 : lerp(30, -10, cae)} boca={llega ? 'risa' : 'o'} mx={-1} /> : null}
        <Anillos t={t} t0={tEn + 0.1} x={540} y={880} />
        <Cuenco x={800} y={1400} s={0.85} t={t} />
        <Palillos x={330} y={1420} r={-10} s={1.0} />
        <g transform="translate(560 1420)">{[0, 1, 2].map((i) => <ellipse key={i} cx={i * 30} cy={-i * 8} rx={50} ry={30} fill="#F7B7A8" stroke="#E08A80" strokeWidth={3} />)}</g>
      </Cam>
      <Vin />
    </g>
  );
};

// e1 · «Vamos a desmontar un rollo, capa a capa.»
const ANILLO = 'M-200 0 a200 200 0 1 0 400 0 a200 200 0 1 0 -400 0 Z M-166 0 a166 166 0 1 1 332 0 a166 166 0 1 1 -332 0 Z';
const EscDesmonta: React.FC<E> = ({t, d, c}) => {
  const tDe = c('desmontar'), tRo = c('rollo'), tC1 = c('capa');
  const k = easeOut(prog(t, tDe, tDe + 0.4));
  const S = 1.05, RX = 420, RY = 1080;
  const nY = lerp(RY, 690, k), pY = lerp(RY - 52 * S, 1430, easeOut(prog(t, tRo - 0.1, tRo + 0.3)));
  const boca: Boca = t < tDe ? 'feliz' : t < tC1 ? 'o' : 'risa';
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={lerp(1.24, 1.12, ease(prog(t, 0, d)))} fx={560} fy={1080} rot={lerp(-3, 0, ease(prog(t, 0, d)))}>
        <FondoTabla t={t} />
        <circle cx={RX + 14} cy={RY + 20} r={200 * S} fill="#000" opacity={0.3} />
        <g transform={`translate(${RX} ${RY}) scale(${S})`}>
          <g filter="url(#vMiga)"><circle r={168} fill="url(#suArroz)" /><Granos R={160} /></g>
          {pY > RY ? <rect x={-66} y={-96} width={132} height={92} rx={26} fill="#E9DFC8" opacity={clamp((pY - RY) / 60)} /> : null}
          <Cara t={t} x={0} y={58} s={0.48} sep={92} boca={boca} my={k > 0.3 ? -1 : 0} />
          {[-1, 1].map((l) => {
            const hy = lerp(110, (nY - RY) / S + 180, k), hx = l * lerp(190, 150, k);
            return <g key={l}><path d={`M${l * 150} 70 Q${l * 220} ${lerp(80, 0, k)} ${hx} ${hy}`} stroke="#C9BFA6" strokeWidth={22} fill="none" strokeLinecap="round" /><circle cx={hx} cy={hy} r={22} fill="#F7F2E6" stroke="#C9BFA6" strokeWidth={6} /></g>;
          })}
        </g>
        <g transform={`translate(${RX} ${nY}) rotate(${-14 * k}) scale(${S})`}>
          <path d={ANILLO} fill="url(#suNori)" fillRule="evenodd" filter="url(#vDuro)" />
          {[0, 1, 2, 3, 4, 5].map((i) => <path key={i} d={`M${Math.cos(i) * 170} ${Math.sin(i) * 170} L${Math.cos(i) * 196} ${Math.sin(i) * 196}`} stroke="#5A6A52" strokeWidth={4} opacity={0.6} />)}
        </g>
        <g transform={`translate(${RX} ${pY}) rotate(${prog(t, tRo, tRo + 0.4) * 12}) scale(${S})`} filter="url(#vQueso)">
          <rect x={-114} y={-30} width={46} height={60} rx={12} fill="url(#suPepino)" />
          <rect x={-62} y={-42} width={124} height={84} rx={24} fill="url(#suSalmon)" />
          {[-30, 0, 30].map((dd) => <path key={dd} d={`M${dd - 14} -38 Q${dd + 8} 0 ${dd - 10} 38`} stroke="#FFE2CC" strokeWidth={6} fill="none" strokeLinecap="round" />)}
          <Cara t={t + 0.5} x={0} y={0} s={0.2} sep={110} boca="o" />
        </g>
        {[0, 1, 2].map((i) => {
          const q = back(prog(t, tC1 - 0.12 + i * 0.12, tC1 + 0.14 + i * 0.12));
          return q > 0 ? (
            <g key={i} transform={`translate(860 ${700 + i * 270}) scale(${q}) rotate(${Math.sin(t * 3 + i) * 3})`}>
              <rect x={-120} y={-100} width={240} height={200} rx={34} fill="#000" opacity={0.25} stroke="#FFF3D6" strokeWidth={8} strokeDasharray="22 14" />
              <Txt x={-50} y={34} s={96} c="#FFF3D6">{String(i + 1)}</Txt>
              <Txt x={50} y={34} s={84} c="#F2B544">?</Txt>
            </g>
          ) : null;
        })}
        <Anillos t={t} t0={tDe} x={RX} y={RY} c="#FFE8A8" />
      </Cam>
      <Vin />
    </g>
  );
};

// e2 · «Por dentro, un rollo simple es pescado, alga y sobre todo arroz.»
const GCARAS = Array.from({length: 22}, (_, i) => {
  const a = (i < 11 ? -Math.PI * 0.95 + (i / 10) * Math.PI * 0.9 : Math.PI * 0.08 + ((i - 11) / 10) * Math.PI * 0.84);
  const q = i < 11 ? 0.72 + (i % 2) * 0.07 : 0.74 + (i % 2) * 0.06;
  return {x: Math.cos(a) * 420 * q, y: Math.sin(a) * 420 * q, r: rnd(i, 91) * 60 - 30};
});
const GranoCara: React.FC<{t: number; x: number; y: number; s?: number; r?: number; i: number; mx?: number}> = ({t, x, y, s = 1, r = 0, i, mx = 0}) => (
  <g transform={`translate(${x} ${y + Math.sin(t * 4 + i) * 3}) rotate(${r + Math.sin(t * 3 + i) * 6}) scale(${s})`}>
    <ellipse rx={46} ry={26} fill="#FFFFFF" stroke="#D8CCB0" strokeWidth={3} />
    <ellipse cx={-14} cy={-10} rx={16} ry={5} fill="#fff" />
    <Cara t={t + i * 0.37} x={0} y={-2} s={0.13} sep={100} mx={mx} boca={i % 3 ? 'feliz' : 'risa'} />
  </g>
);
const EscDentro: React.FC<E> = ({t, d, c}) => {
  const tPe = c('pescado'), tAl = c('alga'), tSo = c('sobre'), tAr = c('arroz');
  const P = t < tPe ? 1 : t < tSo ? 2 : 3;
  const z = P === 1 ? lerp(0.85, 1.1, ease(prog(t, 0, tPe))) : P === 2 ? 1.55 : lerp(0.95, 1.04, ease(prog(t, tSo, d)));
  const fx = P === 2 ? lerp(560, 380, ease(prog(t, tAl - 0.25, tSo))) : 540;
  const fy = P === 2 ? lerp(900, 960, ease(prog(t, tAl - 0.25, tSo))) : 1000;
  const pez = P === 3 ? lerp(1, 0.55, ease(prog(t, tSo, tAr + 0.15))) : 1;
  const nGr = P === 1 ? 6 : P === 2 ? 10 : Math.round(lerp(10, 22, prog(t, tSo, tAr + 0.2)));
  const salmon = scr(540, 895, z, fx, fy), anillo = scr(140, 1000, z, fx, fy), arroz = scr(330, 1180, z, fx, fy);
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={z} fx={fx} fy={fy}>
        <FondoCorte t={t} />
        <Vaho t={t} x={540} y={620} w={700} n={6} alto={260} o={0.35} />
        <Maki t={t} x={540} y={1000} s={2.1} boca={P === 1 ? 'feliz' : P === 2 ? 'risa' : 'o'} mx={P === 2 ? -0.5 : 0} my={P === 2 ? -0.7 : 0.3} pez={pez} brillaPez={P === 2 ? 0.9 - 0.3 * prog(t, tPe, tSo) : 0} sq={golpe(t, tPe, 0.3) * 0.4} />
        {GCARAS.slice(0, nGr).map((g, i) => <GranoCara key={i} t={t} i={i} x={540 + g.x} y={1000 + g.y} r={g.r} s={back(prog(t, i < 6 ? 0.1 + i * 0.05 : P === 2 ? tPe + (i - 6) * 0.06 : tSo + (i - 10) * 0.04, (i < 6 ? 0.3 + i * 0.05 : P === 2 ? tPe + 0.2 + (i - 6) * 0.06 : tSo + 0.2 + (i - 10) * 0.04))) * (P === 3 ? 1.1 : 1)} mx={P === 2 ? 0.6 : 0} />)}
        <Anillos t={t} t0={tPe} x={540} y={895} r={160} />
        <Anillos t={t} t0={tAr} x={540} y={1000} r={380} c="#FFFFFF" />
      </Cam>
      {P === 2 ? <Rot x={780} y={620} ax={salmon.x + 60} ay={salmon.y - 40} k={prog(t, tPe, tPe + 0.25)}>pescado</Rot> : null}
      {P === 2 ? <Rot x={330} y={1440} ax={anillo.x} ay={anillo.y + 60} k={prog(t, tAl, tAl + 0.25)}>alga</Rot> : null}
      {P === 3 ? <Rot x={300} y={1470} ax={arroz.x} ay={arroz.y} k={prog(t, tAr - 0.05, tAr + 0.2)}>arroz</Rot> : null}
      <Vin />
    </g>
  );
};

// Tabla, cuchillo y planta de bambú para la encimera
const Bambu: React.FC<{t: number; x: number; y: number; s?: number; sopla?: number}> = ({t, x, y, s = 1, sopla = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-80 0 L80 0 L64 150 L-64 150 Z" fill="#E9E2D4" filter="url(#vDuro)" />
    {[-30, 0, 30].map((dx, i) => {
      const sw = Math.sin(t * 1.6 + i) * 3 + sopla * 14;
      return (
        <g key={i} transform={`translate(${dx} 0) rotate(${sw})`}>
          <rect x={-8} y={-360 + i * 40} width={16} height={360 - i * 40} rx={6} fill="#7CB24A" />
          {[-300, -220, -140, -60].map((yy) => <rect key={yy} x={-10} y={yy + i * 40} width={20} height={6} fill="#4E7A2A" />)}
          <g filter="url(#vHoja)">{[-320, -240, -160].map((yy, j) => <path key={yy} d={`M0 ${yy + i * 40} q${(j % 2 ? 1 : -1) * 70} -30 ${(j % 2 ? 1 : -1) * 120} 6 q${(j % 2 ? -1 : 1) * 60} 10 ${(j % 2 ? -1 : 1) * 120} -6`} fill="#5EA63A" />)}</g>
        </g>
      );
    })}
  </g>
);
const TablaCuchillo: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-170} y={-24} width={340} height={44} rx={12} fill="url(#suMadera)" filter="url(#vDuro)" />
    <path d="M-120 -40 L120 -52 L130 -36 L-120 -30 Z" fill="url(#suMetal)" />
    <rect x={-200} y={-46} width={84} height={20} rx={8} fill="#3A2214" />
  </g>
);

// e3 · «Hasta ahí, plan tranquilo. Pero ahora entra el queso.»
const EscQueso: React.FC<E> = ({t, d, c}) => {
  const tTr = c('tranquilo'), tPe = c('Pero'), tEn = c('entra'), tQu = c('queso');
  const B = t >= tPe;
  const z = B ? lerp(1.42, 1.5, ease(prog(t, tPe, d))) : lerp(1.22, 1.28, ease(prog(t, 0, tPe)));
  const fx = B ? 560 : lerp(520, 560, ease(prog(t, 0, tPe))), fy = B ? 1010 : 950;
  const ent = easeOut(prog(t, tEn - 0.15, tQu + 0.05));
  const llego = t >= tQu + 0.05;
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={z} fx={fx} fy={fy}>
        <FondoEncimera t={t} tono="teal" />
        <Bambu t={t} x={930} y={1180} s={0.8} sopla={golpe(t, tTr, 0.9)} />
        <TablaCuchillo x={170} y={1310} s={1} />
        <Bascula x={500} y={1258} s={0.9} texto={llego ? (Math.floor((t - tQu) * 6) % 2 ? '?' : '? ?') : '- -'} destello={golpe(t, tQu + 0.05, 0.4)} />
        <Sombra x={770} y={1322} rx={110} ry={16} />
        <Maki t={t} x={770} y={1222} s={0.5} r={Math.sin(t * 2) * 3} boca={llego ? 'o' : t > tTr ? 'risa' : 'feliz'} mx={B ? -1 : 0} sudor={llego ? 1 : 0} tag={1} sq={golpe(t, tQu + 0.05, 0.3) * -1} />
        {B ? <Cuchara t={t} tipo="queso" x={lerp(-260, 500, ent)} y={1176} s={0.72} r={lerp(-8, 0, ent) + (llego ? 0 : Math.sin(t * 20) * 2)} boca="o" my={0.6} mx={0.5} rubor={1} /> : null}
        <Anillos t={t} t0={tQu + 0.05} x={500} y={1180} r={180} />
        <Cuenco x={300} y={1440} s={0.8} t={t} />
        <Palillos x={720} y={1450} r={-6} s={0.8} />
      </Cam>
      <Vin />
    </g>
  );
};

// e4 · «Una cucharada de queso crema: unas cincuenta calorías.»
const Servilletas: React.FC<{x: number; y: number}> = ({x, y}) => (
  <g transform={`translate(${x} ${y})`}>{[0, 1, 2, 3].map((i) => <rect key={i} x={-110 + i * 3} y={-20 - i * 16} width={220} height={20} rx={4} fill={i % 2 ? '#FFFFFF' : '#F2ECE0'} stroke="#D8CEB8" strokeWidth={2} />)}</g>
);
const EscCincuenta: React.FC<E> = ({t, d, c}) => {
  const tCu = c('cucharada'), tUn = c('unas'), tCi = c('cincuenta');
  const B = t >= tUn;
  const z = B ? lerp(1.5, 1.6, ease(prog(t, tUn, d))) : lerp(1.2, 1.26, ease(prog(t, 0, tUn)));
  const fy = B ? 1200 : 930;
  const n = Math.round(50 * ease(prog(t, tUn, tCi + 0.25)));
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={z} fx={540} fy={fy}>
        <FondoEncimera t={t} tono="crema" />
        <Servilletas x={160} y={1330} />
        <g transform="translate(880 1316) rotate(-8)" filter="url(#vHoja)"><path d="M-130 0 C-60 -50 60 -50 130 0 C60 30 -60 30 -130 0 Z" fill="#5EA63A" /><path d="M-120 0 L120 0" stroke="#3E7A26" strokeWidth={4} /></g>
        <Sombra x={880} y={1320} rx={100} ry={14} />
        <Maki t={t} x={880} y={1232} s={0.45} r={-6} boca={t > tCi + 0.2 ? 'o' : 'feliz'} mx={-1} my={0.3} sudor={t > tCi ? 1 : 0} tag={1} />
        <Bascula x={540} y={1290} s={1.4} texto={String(n)} destello={golpe(t, tCi + 0.25, 0.45)} />
        <Cuchara t={t} tipo="queso" x={560} y={1150} s={1.0} lleno={back(prog(t, tCu - 0.05, tCu + 0.25))} boca={t > tCi ? 'triste' : 'o'} my={0.5} rubor={0.8} />
        <Anillos t={t} t0={tCu} x={560} y={1110} r={160} />
        <Palillos x={330} y={1470} r={4} s={0.9} />
        <Cuenco x={820} y={1470} s={0.75} t={t} />
      </Cam>
      <Sello x={850} y={760} k={prog(t, tCi + 0.1, tCi + 0.35)} n="50" c="#2E9468" r={-12} />
      <Fuente x={540} y={1480} texto="USDA FoodData Central" k={prog(t, tCi, tCi + 0.3)} />
      <Vin />
    </g>
  );
};

// e5 · «Luego lo rebozan y lo fríen. ¿Cuánto aceite bebe ese crujido?»
const Sarten: React.FC<{t: number; x: number; y: number; r: number}> = ({t, x, y, r}) => (
  <g>
    <Llamas t={t} cx={x} cy={y} r={r + 40} n={30} />
    <path d={`M${x + r * 0.9} ${y + r * 0.3} L${x + r + 330} ${y + r + 260}`} stroke="#1A1A1E" strokeWidth={70} strokeLinecap="round" />
    <circle cx={x} cy={y} r={r + 26} fill="#222428" filter="url(#vDuro)" />
    <circle cx={x} cy={y} r={r} fill="url(#suAceite)" />
    {Array.from({length: 18}, (_, i) => { const q = (t * 1.3 + rnd(i, 51)) % 1, a = rnd(i, 52) * Math.PI * 2, rr = r * Math.sqrt(rnd(i, 53)) * 0.9; return <circle key={i} cx={x + Math.cos(a) * rr} cy={y + Math.sin(a) * rr} r={6 + q * 16} fill="none" stroke="#FFF3B0" strokeWidth={4} opacity={0.7 * (1 - q)} />; })}
    <ellipse cx={x - r * 0.35} cy={y - r * 0.45} rx={r * 0.32} ry={r * 0.1} fill="#fff" opacity={0.3} transform={`rotate(-30 ${x - r * 0.35} ${y - r * 0.45})`} />
  </g>
);
const EscFrie: React.FC<E> = ({t, d, c}) => {
  const tRe = c('rebozan'), tFr = c('fríen'), tAc = c('aceite'), tBe = c('bebe'), tCr = c('crujido');
  const P = t < tFr ? 1 : t < tAc ? 2 : 3;
  const reboz = ease(prog(t, tRe, tRe + 0.45));
  if (P === 3) {
    const pores = [[330, 900], [470, 860], [620, 862], [760, 910]];
    return (
      <g>
        <LuzDefs /><MisDefs />
        <rect x={-100} y={-100} width={1280} height={2120} fill="url(#suAceite)" />
        {Array.from({length: 16}, (_, i) => { const q = (t * 1.1 + rnd(i, 54)) % 1; return <circle key={i} cx={rnd(i, 55) * 1080} cy={1700 - q * 1000} r={10 + rnd(i, 56) * 22} fill="none" stroke="#FFF3B0" strokeWidth={5} opacity={0.6 * (1 - q)} />; })}
        <Maki t={t} x={540} y={1360} s={2.5} boca={t > tCr ? 'o' : 'triste'} my={-1} reboz={1} sq={golpe(t, tCr, 0.3) * 0.5} />
        {pores.map(([px, py], i) => <ellipse key={`p${i}`} cx={px} cy={py} rx={26 * prog(t, tBe - 0.2 + i * 0.08, tBe + i * 0.08)} ry={14 * prog(t, tBe - 0.2 + i * 0.08, tBe + i * 0.08)} fill="#7A4A12" />)}
        {pores.map(([px, py], i) => {
          const k = easeIn(prog(t, tAc + i * 0.1, tBe + 0.1 + i * 0.1));
          return k < 1 ? <Gota key={i} t={t + i} x={lerp(px + (i - 1.5) * 90, px, k)} y={lerp(600, py - 10, k)} s={lerp(0.5, 0.12, k)} r={(i - 1.5) * 14 * (1 - k)} boca="risa" my={1} /> : null;
        })}
        {t > tCr ? [0, 1, 2, 3, 4, 5].map((i) => { const k = prog(t, tCr, tCr + 0.35), a = -Math.PI * 0.9 + i * 0.36; return <path key={`c${i}`} d={`M${540 + Math.cos(a) * 560} ${1360 + Math.sin(a) * 560} L${540 + Math.cos(a) * (600 + k * 90)} ${1360 + Math.sin(a) * (600 + k * 90)}`} stroke="#FFF6D0" strokeWidth={16} strokeLinecap="round" opacity={1 - k} />; }) : null}
        <Vin />
      </g>
    );
  }
  const z = P === 1 ? lerp(1.0, 1.06, ease(prog(t, 0, tFr))) : lerp(1.14, 1.22, ease(prog(t, tFr, tAc)));
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={z} fx={540} fy={P === 1 ? 1020 : 1080}>
        <FondoFogon t={t} />
        <Sarten t={t} x={540} y={1100} r={360} />
        {P === 1 ? (
          <g>
            <g transform="translate(180 640)"><circle r={110} fill="#E8E2D4" filter="url(#vBola)" /><circle r={88} fill="#F2C66E" />{Array.from({length: 16}, (_, i) => <circle key={i} cx={Math.cos(i * 2.4) * 60 * rnd(i, 57)} cy={Math.sin(i * 2.4) * 60 * rnd(i, 57)} r={9} fill="#FFE3A0" />)}</g>
            <ellipse cx={560} cy={1140} rx={220} ry={210} fill="#000" opacity={0.35} />
            <Maki t={t} x={540} y={980} s={1.0} r={Math.sin(t * 6) * 3} boca={t > tRe ? 'o' : 'feliz'} my={-0.8} reboz={reboz} brazos={0.9} sq={golpe(t, tRe, 0.3) * 0.4} />
            {t > tRe - 0.2 ? Array.from({length: 30}, (_, i) => { const q = ((t - tRe + 0.2) * 1.6 + rnd(i, 58)) % 1; return <rect key={i} x={360 + rnd(i, 59) * 360} y={600 + q * 380} width={14} height={10} rx={3} transform={`rotate(${i * 37} ${360 + rnd(i, 59) * 360} ${600 + q * 380})`} fill={i % 2 ? '#F3C66E' : '#FFE3A0'} opacity={1 - q * 0.6} />; }) : null}
          </g>
        ) : (
          <g>
            <Maki t={t} x={540} y={1090 + Math.sin(t * 7) * 6} s={0.9} r={Math.sin(t * 5) * 6} boca="triste" mx={0.4} my={-0.5} reboz={1} brazos={0.7} sudor={1} sq={golpe(t, tFr, 0.3) * 1.2} />
            {Array.from({length: 14}, (_, i) => { const k = easeOut(prog(t, tFr, tFr + 0.6)), a = (i / 14) * Math.PI * 2; return k < 1 ? <path key={i} d={GOTITA} transform={`translate(${540 + Math.cos(a) * (180 + k * 300)} ${1090 + Math.sin(a) * (180 + k * 300)}) rotate(${(a * 180) / Math.PI + 90}) scale(${1.4 * (1 - k * 0.5)})`} fill="#FFD960" opacity={1 - k} /> : null; })}
            {Array.from({length: 10}, (_, i) => { const q = (t * 2 + rnd(i, 60)) % 1, a = rnd(i, 61) * Math.PI * 2; return <circle key={`b${i}`} cx={540 + Math.cos(a) * 230} cy={1090 + Math.sin(a) * 230} r={10 + q * 26} fill="none" stroke="#FFF6C0" strokeWidth={5} opacity={0.9 * (1 - q)} />; })}
          </g>
        )}
        <Anillos t={t} t0={tFr} x={540} y={1090} r={300} c="#FFE58A" />
      </Cam>
      <Vin />
    </g>
  );
};

// e6 · «Y una cucharada de aceite son unas ciento veinte calorías.»
const EscCientoVeinte: React.FC<E> = ({t, d, c}) => {
  const tCu = c('cucharada'), tAc = c('aceite'), tSo = c('son'), tCi = c('ciento'), tVe = c('veinte');
  const B = t >= tSo;
  const z = B ? lerp(1.5, 1.58, ease(prog(t, tSo, d))) : lerp(1.2, 1.25, ease(prog(t, 0, tSo)));
  const fy = B ? 1200 : 930;
  const n = Math.round(120 * ease(prog(t, tCi, tVe + 0.3)));
  const sube = easeOut(prog(t, tCu - 0.1, tAc + 0.2));
  const barra = 4.2;
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={z} fx={540} fy={fy}>
        <FondoEncimera t={t} tono="azul" />
        <Gota t={t} x={210} y={1232} s={0.85} brazo={1} boca={t > tVe ? 'risa' : 'feliz'} mx={1} r={Math.sin(t * 3) * 4} />
        <Sombra x={900} y={1322} rx={90} ry={12} />
        <Maki t={t} x={900} y={1250} s={lerp(0.42, 0.34, prog(t, tCi, tVe))} boca={t > tCi ? 'o' : 'triste'} mx={-1} reboz={1} sudor={1} />
        <Bascula x={560} y={1290} s={1.4} texto={String(n)} destello={golpe(t, tVe + 0.3, 0.45)} />
        <Cuchara t={t} tipo="aceite" x={lerp(1150, 580, sube)} y={lerp(860, 1150, sube)} r={lerp(-25, 0, sube)} s={1.0} />
        <Anillos t={t} t0={tAc + 0.2} x={580} y={1130} r={160} c="#FFE58A" />
        <g transform="translate(700 1460)"><ellipse rx={110} ry={30} fill="url(#suPlato)" filter="url(#vBola)" /><ellipse cy={-4} rx={70} ry={16} fill="url(#suAceite)" /></g>
      </Cam>
      {B ? (
        <g>
          <rect x={90} y={1540 - 50 * barra} width={90} height={50 * barra} rx={14} fill="none" stroke="#FFF3D6" strokeWidth={6} strokeDasharray="16 10" opacity={0.8} />
          <Txt x={135} y={1540 - 50 * barra - 20} s={44} c="#FFF3D6" o={0.85}>50</Txt>
          <rect x={210} y={1540 - n * barra} width={100} height={n * barra} rx={14} fill="#F7C844" stroke="#fff" strokeWidth={6} />
          <Txt x={260} y={1540 - n * barra - 22} s={56} c="#FFF6C8">{String(n)}</Txt>
        </g>
      ) : null}
      <Sello x={850} y={760} k={prog(t, tVe + 0.15, tVe + 0.4)} n="120" c="#C68610" r={10} />
      <Fuente x={600} y={1480} texto="USDA FoodData Central" k={prog(t, tVe, tVe + 0.3)} />
      <Vin />
    </g>
  );
};

// e7 · «¿Terminó? No. Falta la salsa de arriba.»
const EscSalsa: React.FC<E> = ({t, d, c}) => {
  const tTe = c('Terminó'), tNo = c('No'), tSa = c('salsa');
  const B = t >= tNo;
  const z = B ? lerp(1.3, 1.36, ease(prog(t, tNo, d))) : lerp(1.12, 1.16, ease(prog(t, 0, tNo)));
  const sh = golpe(t, tNo, 0.35);
  const jx = lerp(1350, 800, easeOut(prog(t, tNo - 0.2, tNo + 0.02)));
  const inclina = ease(prog(t, tSa - 0.15, tSa + 0.25));
  const fx = 560 + Math.sin(t * 70) * sh * 10, fy = 1060;
  const mk = scr(500, 860, z, fx, fy);
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={z} fx={fx} fy={fy}>
        <FondoMesa t={t} />
        <Cuenco x={190} y={760} s={0.9} t={t} />
        <circle cx={510} cy={1130} r={270} fill="#000" opacity={0.3} />
        <circle cx={500} cy={1120} r={260} fill="url(#suPlato)" filter="url(#vBola)" />
        <circle cx={500} cy={1120} r={200} fill="none" stroke="#2E6AA8" strokeWidth={5} opacity={0.5} />
        <Maki t={t} x={500} y={1080} s={0.82} r={B ? -6 * sh : 0} boca={B ? 'o' : 'feliz'} mx={B ? 1 : 0} reboz={1} brazos={!B ? golpe(t, tTe + 0.1, 0.7) * 1.0 : 0.6} sudor={B ? 1 : 0.5 * (1 - prog(t, tTe, tNo))} sq={sh * 0.8} />
        <Palillos x={260} y={1430} r={28} s={0.9} />
        <Tarro t={t} x={jx} y={1020} s={0.85} r={lerp(0, -38, inclina) + (B ? 0 : 0)} boca={B ? 'risa' : 'feliz'} mx={-1} my={0.4} />
        <Anillos t={t} t0={tNo + 0.02} x={800} y={1020} r={220} c="#FFFFFF" />
      </Cam>
      <Rot x={380} y={1470} ax={mk.x} ay={mk.y + 120} k={prog(t, tSa, tSa + 0.25)}>¿última capa?</Rot>
      <Vin />
    </g>
  );
};

// e8 · «Es cremosa porque suele llevar mayonesa: unas noventa calorías por cucharada.»
const SALSA_P = [[-176, -150], [-120, -84], [-62, -158], [-4, -84], [54, -158], [112, -84], [172, -150]];
const puntaSalsa = (k: number) => {
  const f = clamp(k) * 6, i = Math.min(5, Math.floor(f)), u = f - i;
  return {x: lerp(SALSA_P[i][0], SALSA_P[i + 1][0], u), y: lerp(SALSA_P[i][1], SALSA_P[i + 1][1], u)};
};
const Pizarra: React.FC<{x: number; y: number; r?: number}> = ({x, y, r = -4}) => (
  <g transform={`translate(${x} ${y}) rotate(${r})`}>
    <rect x={-170} y={-120} width={340} height={240} rx={14} fill="#7A4A2A" filter="url(#vDuro)" />
    <rect x={-150} y={-100} width={300} height={200} rx={8} fill="#22302A" />
    <Txt x={0} y={-12} s={50} c="#F4EEDD" w={700}>salsa</Txt>
    <Txt x={0} y={58} s={50} c="#F2B544" w={700}>cremosa</Txt>
  </g>
);
const EscMayo: React.FC<E> = ({t, d, c}) => {
  const tCr = c('cremosa'), tMa = c('mayonesa'), tUn = c('unas'), tNo = c('noventa'), tPo = c('por');
  const B = t >= tMa;
  const sal = easeOut(prog(t, tCr - 0.05, tCr + 0.9));
  const pt = puntaSalsa(sal);
  const MX = 560, MY = 1130, MS = 1.4;
  const n = Math.round(90 * ease(prog(t, tUn, tNo + 0.25)));
  const rev = Math.sin(prog(t, tMa, tMa + 0.7) * Math.PI);
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={B ? lerp(1.0, 1.05, ease(prog(t, tMa, d))) : lerp(1.08, 1.16, ease(prog(t, 0, tMa)))} fx={540} fy={B ? 970 : 990}>
        <rect x={-700} y={-500} width={2480} height={3000} fill="url(#suRojo)" />
        {Array.from({length: 9}, (_, i) => <rect key={i} x={-300 + i * 180} y={400} width={12} height={1000} fill="#2A0604" opacity={0.3} />)}
        <Farol x={120} y={600} t={t} s={0.7} />
        <Farol x={980} y={620} t={t} s={0.6} fase={2} />
        <Motas t={t} x0={100} x1={1000} y0={520} y1={1350} n={10} />
        <rect x={-700} y={1350} width={2480} height={900} fill="url(#suMadera)" />
        <rect x={-700} y={1350} width={2480} height={900} fill="#fff" filter="url(#madera)" opacity={0.4} />
        {!B ? (
          <g>
            <Pizarra x={250} y={720} />
            <Sombra x={MX} y={MY + 300} rx={300} ry={40} />
            <Maki t={t} x={MX} y={MY} s={MS} boca={sal > 0.6 ? 'triste' : 'o'} my={-1} reboz={1} salsa={sal} sudor={sal > 0.5 ? 1 : 0} />
            {sal > 0 && sal < 1 ? <path d={`M790 800 Q${MX + pt.x * MS + 40} ${700} ${MX + pt.x * MS} ${MY + pt.y * MS}`} stroke="#FFF2D2" strokeWidth={22} fill="none" strokeLinecap="round" /> : null}
            <Tarro t={t} x={860} y={720} s={0.6} r={-118} tapa={false} boca="risa" mx={-1} />
          </g>
        ) : (
          <g>
            <Pizarra x={260} y={640} r={3} />
            <g transform={`rotate(${-rev * 24} 240 1330)`}><Tarro t={t} x={240} y={1180} s={0.85} boca="risa" mx={1} /></g>
            <Bascula x={620} y={1300} s={1.15} texto={String(n)} destello={golpe(t, tNo + 0.25, 0.45)} />
            <Cuchara t={t} tipo="mayo" x={640} y={1188} s={0.85} lleno={1} />
            <Maki t={t} x={400} y={1420} s={0.36} boca="o" mx={1} my={-0.6} reboz={1} salsa={1} />
          </g>
        )}
      </Cam>
      {B ? (
        <g>
          <Sello x={880} y={650} k={1} n="50" c="#2E9468" r={-8} s={0.72 * (1 + golpe(t, tPo, 0.3) * 0.1)} />
          <Sello x={880} y={860} k={1} n="120" c="#C68610" r={6} s={0.72 * (1 + golpe(t, tPo + 0.08, 0.3) * 0.1)} />
          <Sello x={880} y={1070} k={prog(t, tNo + 0.1, tNo + 0.35)} n="90" c="#3A7FB0" r={-6} s={0.72 * (1 + golpe(t, tPo + 0.16, 0.3) * 0.1)} />
        </g>
      ) : null}
      <Fuente x={480} y={1490} texto="USDA FoodData Central" k={prog(t, tNo, tNo + 0.3)} />
      <Vin />
    </g>
  );
};

// e9 · «El pescado nunca fue el problema. Fue el disfraz.»
const EscDisfraz: React.FC<E> = ({t, d, c}) => {
  const tNu = c('nunca'), tFu = c('Fue'), tDi = c('disfraz');
  const B = t >= tFu;
  const z = B ? lerp(1.38, 1.46, ease(prog(t, tFu, d))) : lerp(1.0, 1.04, ease(prog(t, 0, tFu)));
  const fx = B ? 700 : 540, fy = B ? 1080 : 980;
  const cae = easeIn(prog(t, tDi, tDi + 0.45));
  const quita = t >= tDi;
  const brilla = t > tNu ? clamp(prog(t, tNu, tNu + 0.3)) * (1 - 0.4 * prog(t, tNu + 0.3, tDi)) : 0;
  const MX = 720, MY = 1130;
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={z} fx={fx} fy={fy}>
        <FondoRest t={t} cinta={1360} vel={60} />
        <Nigiri t={t} x={250} y={1240} s={0.8} boca="feliz" mx={0.6} halo={brilla * 0.5} />
        <g transform="translate(250 1450)"><ellipse rx={190} ry={60} fill="url(#suPlato)" filter="url(#vBola)" /><Sashimi x={0} y={-10} s={0.5} r={90} /></g>
        <Sombra x={MX} y={MY + 220} rx={240} ry={34} />
        {quita && cae < 1 ? <g transform={`translate(${MX - cae * 60} ${MY + cae * 700}) rotate(${-cae * 30})`}><CapaReboz k={1} /></g> : null}
        <Maki t={t} x={MX} y={MY} s={1.0} boca={quita ? (t > tDi + 0.4 ? 'risa' : 'o') : t > tNu ? 'o' : 'feliz'} my={quita ? 0 : -0.6} queso={quita ? 0 : 1} reboz={quita ? 0 : 1} salsa={quita ? 0 : 1} brillaPez={brilla} halo={brilla * 0.5} tag={1} tagCae={prog(t, tDi, tDi + 0.5)} brazos={quita ? 1 : 0} sq={golpe(t, tDi, 0.35) * -1} />
        {quita && cae < 1 ? <g transform={`translate(${MX + cae * 80} ${MY + cae * 760}) rotate(${cae * 40})`}><CapaQueso k={1} /><CapaSalsa k={1} /></g> : null}
        <Anillos t={t} t0={tDi} x={MX} y={MY} r={260} />
      </Cam>
      <Vin />
    </g>
  );
};

// e10 · «Mándaselo a ese amigo que pide sushi por ligero.»
const Burbuja: React.FC<{x: number; y: number; w: number; h: number; k: number; propia?: boolean; children?: React.ReactNode}> = ({x, y, w, h, k, propia = false, children}) => (k <= 0 ? null : (
  <g transform={`translate(${x} ${y}) scale(${back(k)})`}>
    <rect x={propia ? -w : 0} y={-h / 2} width={w} height={h} rx={30} fill={propia ? '#D4F5C4' : '#FFFFFF'} stroke="#B8B0A4" strokeWidth={3} />
    <g transform={`translate(${propia ? -w / 2 : w / 2} 0)`}>{children}</g>
  </g>
));
const EscEnvia: React.FC<E> = ({t, d, c}) => {
  const tMa = c('Mándaselo'), tLi = c('ligero');
  const vuela = prog(t, tMa, tMa + 0.35);
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={lerp(1.0, 1.06, ease(prog(t, 0, d)))} fx={540} fy={1040}>
        <rect x={-700} y={-500} width={2480} height={3000} fill="url(#suTeal)" />
        <Farol x={70} y={640} t={t} s={0.8} />
        <Farol x={1010} y={720} t={t} s={0.7} fase={1} />
        <Motas t={t} x0={0} x1={1080} y0={500} y1={1600} n={12} />
        <rect x={160} y={440} width={760} height={1240} rx={90} fill="#111214" filter="url(#vDuro)" />
        <rect x={180} y={460} width={720} height={1200} rx={72} fill="#ECE5DD" />
        {Array.from({length: 14}, (_, i) => <circle key={i} cx={230 + (i % 4) * 190 + (Math.floor(i / 4) % 2) * 90} cy={650 + Math.floor(i / 4) * 230} r={26} fill="none" stroke="#B8AE9E" strokeWidth={5} opacity={0.25} />)}
        <path d="M180 590 L180 532 Q180 460 252 460 L828 460 Q900 460 900 532 L900 590 Z" fill="#1E6A5A" />
        <circle cx={270} cy={525} r={44} fill="#F6CFAE" />
        <path d="M228 512 Q232 470 270 476 Q310 470 312 512 Q294 492 270 494 Q246 492 228 512 Z" fill="#3A2418" />
        <Cara t={t} x={270} y={522} s={0.2} sep={92} boca={t > tLi ? 'o' : 'feliz'} />
        <Txt x={336} y={543} s={46} c="#fff" a="start">Amigo</Txt>
        <Burbuja x={210} y={700} w={480} h={100} k={1}><Txt x={0} y={14} s={40} c="#222">¿Sushi el viernes?</Txt></Burbuja>
        <Burbuja x={870} y={925} w={380} h={300} k={prog(t, tMa + 0.3, tMa + 0.55)} propia>
          <rect x={-170} y={-130} width={340} height={260} rx={22} fill="url(#suTeal)" />
          <Maki t={t} x={0} y={30} s={0.42} boca="feliz" queso={1} reboz={1} salsa={1} tag={1} />
        </Burbuja>
        {t > tLi + 0.12 ? <g transform={`translate(520 1062) scale(${back(prog(t, tLi + 0.12, tLi + 0.35))})`}><circle r={40} fill="#fff" stroke="#B8B0A4" strokeWidth={3} /><circle r={28} fill="#FFD25A" /><Cara t={t} x={0} y={-4} s={0.16} sep={80} boca="o" /></g> : null}
        <Burbuja x={210} y={1180} w={300} h={100} k={prog(t, tLi, tLi + 0.25)}><Txt x={0} y={15} s={44} c="#222">¿en serio?</Txt></Burbuja>
        <rect x={205} y={1440} width={540} height={92} rx={46} fill="#fff" stroke="#D0C8BC" strokeWidth={3} />
        <Txt x={250} y={1500} s={36} c="#9A9488" a="start" w={600}>Mensaje</Txt>
        <g transform={`translate(820 1486) scale(${1 - golpe(t, tMa, 0.25) * 0.2})`}><circle r={54} fill="#1E9A6A" /><path d="M-22 -24 L28 0 L-22 24 L-12 0 Z" fill="#fff" /></g>
        {vuela > 0 && vuela < 1 ? <path d="M-30 -30 L40 0 L-30 30 L-16 0 Z" transform={`translate(${lerp(820, 680, vuela)} ${lerp(1486, 930, easeOut(vuela))}) rotate(${-60}) scale(${1.6 - vuela * 0.6})`} fill="#1E9A6A" stroke="#fff" strokeWidth={4} /> : null}
        {t > tLi ? (
          <g transform={`translate(540 1330) rotate(-6) scale(${back(prog(t, tLi, tLi + 0.25))})`}>
            <rect x={-230} y={-66} width={460} height={132} rx={26} fill="#FFF3D6" stroke="#C0392B" strokeWidth={10} />
            <Txt x={0} y={24} s={72} c="#C0392B">«LIGERO»</Txt>
          </g>
        ) : null}
      </Cam>
      <Vin />
    </g>
  );
};

// e11 · «Hoy, nigiri o sashimi, y la salsa aparte.»
const Bolsa: React.FC<{x: number; y: number}> = ({x, y}) => (
  <g transform={`translate(${x} ${y}) rotate(-14)`}>
    <rect x={-140} y={-170} width={280} height={340} rx={14} fill="#C8955A" filter="url(#vDuro)" />
    <rect x={-120} y={-150} width={240} height={140} rx={8} fill="#6A4424" />
    <path d="M-60 -150 Q0 -230 60 -150" stroke="#8A5A30" strokeWidth={14} fill="none" />
    <circle cx={0} cy={60} r={46} fill="#2E9468" opacity={0.8} />
  </g>
);
const EscRegla: React.FC<E> = ({t, d, c}) => {
  const tNi = c('nigiri'), tSa = c('sashimi'), tY = c('y'), tSl = c('salsa'), tAp = c('aparte');
  const B = t >= tY;
  const z = B ? lerp(1.32, 1.4, ease(prog(t, tY, d))) : lerp(1.0, 1.04, ease(prog(t, 0, tY)));
  const fx = B ? 640 : 540, fy = B ? 1200 : 1060;
  const sale = easeOut(prog(t, tSl - 0.05, tAp + 0.2));
  const bx = lerp(690, 860, sale), by = lerp(1200, 1430, sale);
  const bol = scr(bx, by, z, fx, fy);
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={z} fx={fx} fy={fy}>
        <rect x={-700} y={-500} width={2480} height={3000} fill="url(#suMadera)" />
        <rect x={-700} y={-500} width={2480} height={3000} fill="#fff" filter="url(#madera)" opacity={0.5} />
        <g transform="rotate(-6 540 1060)">
          <rect x={60} y={500} width={960} height={1100} fill="#F4EEDD" opacity={0.92} />
          {Array.from({length: 24}, (_, i) => <line key={i} x1={60 + i * 40} x2={60 + i * 40} y1={500} y2={1600} stroke="#E0D4BC" strokeWidth={3} />)}
          <rect x={60} y={500} width={30} height={1100} fill="#C0392B" opacity={0.6} /><rect x={990} y={500} width={30} height={1100} fill="#C0392B" opacity={0.6} />
        </g>
        <path d="M-200 420 L600 420 L1300 1700 L300 1700 Z" fill="url(#suRayo)" opacity={0.35} />
        <Bolsa x={170} y={650} />
        <g transform="translate(900 640)"><circle r={74} fill="#BFE2EE" opacity={0.6} filter="url(#vBola)" /><circle r={56} fill="#E6F6FA" opacity={0.6} /></g>
        <circle cx={532} cy={1076} r={320} fill="#000" opacity={0.25} />
        <circle cx={520} cy={1060} r={310} fill="url(#suPlato)" filter="url(#vBola)" />
        <Nigiri t={t} x={380} y={970} s={0.55} r={-8} boca={t > tNi ? 'risa' : 'feliz'} check={prog(t, tNi, tNi + 0.25)} />
        <Nigiri t={t + 0.6} x={650} y={930} s={0.55} r={10} boca={t > tNi ? 'risa' : 'feliz'} check={prog(t, tNi + 0.12, tNi + 0.37)} />
        <Sashimi x={450} y={1200} s={0.55} r={90} check={prog(t, tSa, tSa + 0.25)} />
        <Cuenco x={bx} y={by} s={0.62} t={t} />
        <Palillos x={540} y={1520} r={2} s={0.8} abre={2} />
        <Anillos t={t} t0={tAp + 0.2} x={860} y={1430} r={110} />
      </Cam>
      {B ? <Rot x={330} y={1470} ax={bol.x - 60} ay={bol.y} k={prog(t, tAp, tAp + 0.25)}>aparte</Rot> : null}
      <Vin />
    </g>
  );
};

// e12 · «Son las nueve, nadie quiere cocinar y pides lo de siempre.»
const AppPedido: React.FC<{t: number; tPulsa: number}> = ({t, tPulsa}) => (
  <g>
    <rect x={-62} y={-112} width={124} height={46} fill="#E8503A" />
    <Txt x={0} y={-80} s={22} c="#fff">Pedidos</Txt>
    <g transform="translate(0 -20)">{[-28, 28].map((dx) => <g key={dx} transform={`translate(${dx} 0)`}><circle r={24} fill="#1D2821" /><circle r={18} fill="#F7F2E6" /><circle r={7} fill="#FF8552" /></g>)}</g>
    <Txt x={0} y={30} s={17} c="#333">Lo de siempre</Txt>
    <g transform={`translate(0 76) scale(${1 - golpe(t, tPulsa, 0.25) * 0.15})`}>
      <rect x={-54} y={-22} width={108} height={44} rx={22} fill={t > tPulsa ? '#9A2A1A' : '#E8503A'} />
      <Txt x={0} y={8} s={22} c="#fff">Repetir</Txt>
    </g>
  </g>
);
const EscProblema: React.FC<E> = ({t, d, c}) => {
  const tNu = c('nueve'), tNa = c('nadie'), tCo = c('cocinar'), tY = c('y'), tSi = c('siempre');
  const B = t >= tY;
  const z = B ? lerp(1.6, 1.68, ease(prog(t, tY, d))) : lerp(1.04, 1.08, ease(prog(t, 0, tY)));
  const fx = B ? 440 : 540, fy = B ? 1180 : 1000;
  const nube = back(prog(t, tNa - 0.1, tNa + 0.2)), tacha = prog(t, tCo, tCo + 0.3);
  const pulsa = tSi + 0.05;
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={z} fx={fx} fy={fy}>
        <FondoSalon t={t} reloj={Math.max(0.01, tNu)} />
        <Persona t={t} x={440} y={1150} s={1.35} r={-2} boca="triste" my={0.8} ojeras={1} mano={ease(prog(t, tSi - 0.2, pulsa))} movil={<AppPedido t={t} tPulsa={pulsa} />} />
        {nube > 0 && !B ? (
          <g>
            <circle cx={590} cy={880} r={16 * nube} fill="#fff" opacity={0.9} />
            <circle cx={650} cy={810} r={26 * nube} fill="#fff" opacity={0.9} />
            <g transform={`translate(790 690) scale(${nube})`}>
              <circle r={130} fill="#fff" opacity={0.95} />
              <circle cx={-14} cy={0} r={58} fill="#2A2A30" /><circle cx={-14} cy={0} r={44} fill="#3E3E46" />
              <path d="M40 10 L110 30" stroke="#2A2A30" strokeWidth={20} strokeLinecap="round" />
              <path d="M-80 -80 L80 80" stroke="#E8402A" strokeWidth={20} strokeLinecap="round" strokeDasharray="230" strokeDashoffset={(1 - tacha) * 230} />
              <path d="M80 -80 L-80 80" stroke="#E8402A" strokeWidth={20} strokeLinecap="round" strokeDasharray="230" strokeDashoffset={(1 - prog(t, tCo + 0.15, tCo + 0.45)) * 230} />
            </g>
          </g>
        ) : null}
        {t > pulsa + 0.05 ? <Maki t={t} x={600} y={1230} s={0.2 * back(prog(t, pulsa + 0.05, pulsa + 0.3))} boca="risa" queso={1} reboz={1} salsa={1} /> : null}
      </Cam>
      <Vin />
    </g>
  );
};

// e13 · «Con Caluru la semana ya está decidida: abres, cocinas y respiras.»
const IcSalmon: React.FC = () => (
  <g><circle r={56} fill="#FFF3E0" /><rect x={-40} y={-22} width={80} height={44} rx={16} fill="#FF8552" /><path d="M-20 -20 Q-10 0 -22 20 M4 -20 Q14 0 2 20" stroke="#FFE2CC" strokeWidth={5} fill="none" /><circle cx={30} cy={26} r={12} fill="#6AB04C" /></g>
);
const IcLentejas: React.FC = () => (
  <g><circle r={56} fill="#F4E4C8" /><circle r={42} fill="#9A5A2A" />{Array.from({length: 12}, (_, i) => <circle key={i} cx={Math.cos(i * 2.4) * 26 * rnd(i, 3)} cy={Math.sin(i * 2.4) * 26 * rnd(i, 3)} r={6} fill="#C8803A" />)}<rect x={8} y={-14} width={18} height={8} rx={3} fill="#F28A30" /></g>
);
const IcPollo: React.FC = () => (
  <g><circle r={56} fill="#FFF8E8" /><ellipse cx={-14} cy={6} rx={30} ry={22} fill="#D8963A" /><circle cx={22} cy={-4} r={20} fill="#fff" stroke="#E2D8C0" strokeWidth={3} /><circle cx={20} cy={28} r={10} fill="#7CC46E" /></g>
);
const IcTortilla: React.FC = () => (
  <g><circle r={56} fill="#FFF3E0" /><circle r={40} fill="#F2C24A" /><path d="M0 0 L40 0 A40 40 0 0 0 28 -28 Z" fill="#FFE08A" /><circle cx={-10} cy={10} r={4} fill="#D89A2A" /></g>
);
const FILAS = [
  {titulo: 'Salmón al horno', sub: 'con verduras', icono: <IcSalmon />},
  {titulo: 'Lentejas', sub: 'con zanahoria', icono: <IcLentejas />},
  {titulo: 'Pollo con arroz', sub: 'y ensalada', icono: <IcPollo />},
  {titulo: 'Tortilla', sub: 'de patata', icono: <IcTortilla />},
];
const Olla: React.FC<{t: number; x: number; y: number; s?: number}> = ({t, x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <Vaho t={t} x={0} y={-90} w={120} n={6} alto={260} o={0.7} />
    <ellipse cy={80} rx={130} ry={20} fill="#000" opacity={0.25} />
    <rect x={-120} y={-70} width={240} height={150} rx={30} fill="#C0392B" filter="url(#vDuro)" />
    <rect x={-150} y={-50} width={40} height={20} rx={8} fill="#7A1E10" /><rect x={110} y={-50} width={40} height={20} rx={8} fill="#7A1E10" />
    <ellipse cy={-74} rx={126} ry={22} fill="#A02818" /><circle cy={-96} r={14} fill="#2A1710" />
  </g>
);
const EscCaluru: React.FC<E> = ({t, d, c}) => {
  const tCa = c('Caluru'), tSe = c('semana'), tDe = c('decidida'), tAb = c('abres'), tCo = c('cocinas'), tRe = c('respiras');
  const B = t >= tAb;
  const z = B ? lerp(1.28, 1.36, ease(prog(t, tAb, d))) : lerp(1.0, 1.04, ease(prog(t, 0, tAb)));
  const fx = B ? 560 : 540, fy = 990;
  const calma = ease(prog(t, tRe, tRe + 0.5));
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={z} fx={fx} fy={fy}>
        <FondoSalon t={t} calido />
        <ellipse cx={540} cy={1000} rx={800} ry={900} fill="url(#suHalo)" opacity={0.25 + calma * 0.35} />
        <Persona t={t} x={250} y={1240} s={1.0} boca={t > tRe ? 'risa' : 'feliz'} mx={t > tRe ? 0.2 : 1} my={t > tRe ? -0.8 : 0} />
        {t > tRe ? [0, 1, 2].map((i) => { const k = prog(t, tRe + i * 0.12, tRe + 0.7 + i * 0.12); return k > 0 && k < 1 ? <circle key={i} cx={300 + k * 140} cy={1180 - k * 160} r={20 + k * 40} fill="#fff" opacity={0.6 * (1 - k)} /> : null; }) : null}
        <Movil id="e13" x={700} y={1010} s={0.6} sub="Tu semana" brillo={golpe(t, tCa, 0.5)}>
          <PantallaPlan t={t} tDias={-2} tFilas={-2} filas={FILAS} hoy={2} destaca={0} tDestaca={B ? tAb : tDe} />
        </Movil>
        <Anillos t={t} t0={tSe} x={700} y={830} r={240} c="#FFFFFF" />
        <Tomate t={t} x={480} y={1430} s={0.55} mx={1} my={-1} boca={t > tDe ? 'risa' : 'feliz'} />
        <Brocoli t={t} x={660} y={1390} s={0.5} mx={0.6} my={-1} />
        {t > tCo - 0.1 ? <Olla t={t} x={880} y={1420} s={0.6 * back(prog(t, tCo - 0.1, tCo + 0.15))} /> : null}
      </Cam>
      <Vin />
    </g>
  );
};

// e14 · «Si tienes iPhone, comenta APP y te envío Caluru.»
const EscCTA: React.FC<E> = ({t, d, c}) => {
  const tIp = c('iPhone'), tEn = c('envío');
  const fin = ease(prog(t, d - 0.5, d));
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={lerp(1.04, 1.0, fin)} fx={540} fy={1000}>
        <rect x={-700} y={-500} width={2480} height={3000} fill="url(#suVerde)" />
        {Array.from({length: 22}, (_, i) => {
          const yy = ((rnd(i, 81) * 2000 - t * (30 + rnd(i, 82) * 30)) % 2000 + 2000) % 2000, xx = rnd(i, 83) * 1080;
          return <ellipse key={i} cx={xx} cy={yy} rx={22} ry={12} transform={`rotate(${(rnd(i, 84) * 180 + t * 40).toFixed(0)} ${xx.toFixed(0)} ${yy.toFixed(0)})`} fill="#F7F2E6" opacity={0.25} />;
        })}
        <Movil id="cta" x={540} y={1215} s={0.6} sub="Tu semana" latido={golpe(t, tIp, 0.5)} brillo={golpe(t, tEn + 0.25, 0.5)}>
          <PantallaPlan t={t} tDias={-2} tFilas={-2} filas={FILAS} hoy={Math.floor(t * 2.5) % 7} destaca={Math.floor(t * 2) % 4} tDestaca={Math.floor(t * 2) / 2} />
        </Movil>
        <Maki t={t} x={170} y={1400 - Math.abs(Math.sin(t * 5)) * 40} s={0.5} r={Math.sin(t * 3) * 8} brazos={0.6 + 0.4 * Math.sin(t * 6)} boca="risa" mx={1} my={-0.5} />
        <Nigiri t={t} x={910} y={1000 - Math.abs(Math.sin(t * 4 + 1)) * 30} s={0.42} r={Math.sin(t * 4) * 8} boca="risa" mx={-1} my={-0.4} />
      </Cam>
      <ComentarioAPP t={t} tCom={0} tApp={0.02} tEnv={tEn} avatar={<Maki t={t} x={0} y={0} s={0.26} />} y={640} tarjetaPos={{x: 560, y: 1230}} />
      <Vin />
    </g>
  );
};

export const tramos: Tramo[] = [
  {de: 0, a: 0, C: EscGancho},
  {de: 1, a: 1, C: EscDesmonta},
  {de: 2, a: 2, C: EscDentro},
  {de: 3, a: 3, C: EscQueso},
  {de: 4, a: 4, C: EscCincuenta},
  {de: 5, a: 5, C: EscFrie},
  {de: 6, a: 6, C: EscCientoVeinte},
  {de: 7, a: 7, C: EscSalsa},
  {de: 8, a: 8, C: EscMayo},
  {de: 9, a: 9, C: EscDisfraz},
  {de: 10, a: 10, C: EscEnvia},
  {de: 11, a: 11, C: EscRegla},
  {de: 12, a: 12, C: EscProblema},
  {de: 13, a: 13, C: EscCaluru},
  {de: 14, a: 14, C: EscCTA},
];
