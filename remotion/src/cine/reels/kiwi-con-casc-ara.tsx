import React from 'react';
import {Cam as CamBase, Txt, Fuente, back, clamp, ease, easeIn, easeOut, golpe, lerp, prog, rnd, E, Tramo} from '../base';
import {LuzDefs, Vol, G, Sombra, Vaho, Vin, Cara, Rot, blob, Boca} from '../luz';
import {Movil, TarjetaCaluru} from '../kit';

// Reel «La cáscara del kiwi se come» · paleta: verde kiwi, amarillo sol, coral, crema, celeste
const VERDE = '#7DB52E', SOL = '#F7C829', CORAL = '#FF6F5B', CREMA = '#FFF3DF', CELESTE = '#8FD3F2', TIN = '#1C100B';
const pas = (t: number, a: number, d = 0.25) => back(prog(t, a, a + d));
// Cámara del reel: un poco más cerca y más baja, para que la acción llene el centro y no quede mostrador vacío abajo
const Cam: React.FC<{z: number; fx: number; fy: number; rot?: number; children: React.ReactNode}> = ({z, fx, fy, rot = 0, children}) => <CamBase z={z * 1.1} fx={fx} fy={fy - 110} rot={rot}>{children}</CamBase>;

const MisDefs: React.FC = () => (
  <defs>
    <G id="kwPielV" cx="38%" cy="30%" r="80%" c={[[0, '#B89058'], [0.55, '#8E6438'], [1, '#5A3A1C']]} />
    <G id="kwPielA" cx="38%" cy="30%" r="80%" c={[[0, '#E3B66A'], [0.55, '#B9853F'], [1, '#7E5422']]} />
    <G id="kwPulpaV" cx="50%" cy="50%" r="50%" c={[[0, '#F7F9E2'], [0.2, '#EAF2BE'], [0.3, '#B9DA5E'], [0.78, '#7DB52E'], [1, '#4F8A1C']]} />
    <G id="kwPulpaA" cx="50%" cy="50%" r="50%" c={[[0, '#FFFCEA'], [0.2, '#FFF2BC'], [0.3, '#FFE46A'], [0.78, '#F7C829'], [1, '#D99A12']]} />
    <G id="kwHalo" cx="50%" cy="50%" r="50%" c={[[0, '#FFFBE6', 0.85], [0.5, '#FFF1C0', 0.35], [1, '#FFF1C0', 0]]} />
    <G id="kwSol" cx="50%" cy="50%" r="50%" c={[[0, '#FFFFF4'], [0.3, '#FFF0A8'], [0.6, '#FFE27A', 0.5], [1, '#FFE27A', 0]]} />
    <G id="kwLamp" cx="50%" cy="50%" r="50%" c={[[0, '#FFE3A0', 0.9], [0.4, '#FFC867', 0.4], [1, '#FFB04A', 0]]} />
    <G id="kwManz" cx="36%" cy="30%" r="80%" c={[[0, '#FF8A70'], [0.5, '#E0392A'], [1, '#8E1A14']]} />
    <G id="kwPera" cx="36%" cy="30%" r="80%" c={[[0, '#EEF59A'], [0.55, '#C2D54A'], [1, '#7E9424']]} />
    <G id="kwPim" cx="36%" cy="30%" r="80%" c={[[0, '#B8F07A'], [0.5, '#4EA82E'], [1, '#1E5A14']]} />
    <G id="kwCeb" cx="36%" cy="30%" r="80%" c={[[0, '#F7D9B0'], [0.55, '#D9A061'], [1, '#93582A']]} />
    <G id="kwEsp" cx="36%" cy="30%" r="80%" c={[[0, '#FFF6A8'], [0.55, '#F7D23A'], [1, '#C79416']]} />
    <G id="kwBola" cx="36%" cy="30%" r="80%" c={[[0, '#C9925A'], [0.6, '#8A5A30'], [1, '#5A3818']]} />
    <G id="kwRinon" cx="40%" cy="34%" r="80%" c={[[0, '#E2786A'], [0.55, '#B2403A'], [1, '#6E1A1C']]} />
    <G id="kwPiel" cx="38%" cy="30%" r="80%" c={[[0, '#F6C9A2'], [0.6, '#E5A57A'], [1, '#B8744A']]} />
    <G id="kwGota" cx="35%" cy="30%" r="80%" c={[[0, '#FFFFFF'], [0.4, '#BFEAFF'], [1, '#3BA6E0']]} />
    <linearGradient id="kwCielo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#5FB6E8" /><stop offset="0.45" stopColor="#A9DDF6" /><stop offset="0.8" stopColor="#FFF0D0" /></linearGradient>
    <linearGradient id="kwMadera" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#D69A5C" /><stop offset="0.3" stopColor="#B87A40" /><stop offset="1" stopColor="#7A4A22" /></linearGradient>
    <linearGradient id="kwTabla" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#E8B47A" /><stop offset="1" stopColor="#B97A42" /></linearGradient>
    <linearGradient id="kwPared" x1="0" y1="0" x2="0.4" y2="1"><stop offset="0" stopColor="#2E7A80" /><stop offset="0.6" stopColor="#5FA8A0" /><stop offset="1" stopColor="#A9D2B8" /></linearGradient>
    <linearGradient id="kwAzul" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0E2448" /><stop offset="0.5" stopColor="#1C4A80" /><stop offset="1" stopColor="#123060" /></linearGradient>
    <linearGradient id="kwTubo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#E07888" /><stop offset="0.18" stopColor="#FFC2C8" /><stop offset="0.5" stopColor="#FFE3E2" /><stop offset="0.82" stopColor="#FFC2C8" /><stop offset="1" stopColor="#D96878" /></linearGradient>
    <linearGradient id="kwNoche" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#141E3C" /><stop offset="0.6" stopColor="#25355E" /><stop offset="1" stopColor="#3A3A5A" /></linearGradient>
    <linearGradient id="kwNocheC" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3A2A4A" /><stop offset="0.6" stopColor="#7A4A4A" /><stop offset="1" stopColor="#B8704A" /></linearGradient>
    <linearGradient id="kwAcero" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#F2F6F8" /><stop offset="0.5" stopColor="#C3CDD3" /><stop offset="1" stopColor="#8A979F" /></linearGradient>
    <linearGradient id="kwAgua" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#9EDCFF" stopOpacity="0.6" /><stop offset="0.4" stopColor="#E8F8FF" stopOpacity="0.95" /><stop offset="1" stopColor="#5CC4F0" stopOpacity="0.7" /></linearGradient>
    <linearGradient id="kwMenta" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#7FBFB0" /><stop offset="0.5" stopColor="#BFE3D4" /><stop offset="1" stopColor="#E6F4EC" /></linearGradient>
    <linearGradient id="kwTarde" x1="0" y1="0" x2="0.3" y2="1"><stop offset="0" stopColor="#3E6E8A" /><stop offset="0.55" stopColor="#E89A5A" /><stop offset="1" stopColor="#FFD59A" /></linearGradient>
    <linearGradient id="kwDia" x1="0" y1="0" x2="0.3" y2="1"><stop offset="0" stopColor="#3A8A8E" /><stop offset="0.6" stopColor="#8CC7BC" /><stop offset="1" stopColor="#F4E6C8" /></linearGradient>
    <Vol id="kwVPiel" b={16} s="#2E1A08" so={0.55} lo={0.45} e={0.25} ex={20} tex={['0.11', 3.2]} />
    <Vol id="kwVPielA" b={16} s="#4A2C0C" so={0.5} lo={0.55} e={0.5} ex={28} tex={['0.05', 1.4]} />
    <Vol id="kwVJugo" b={10} s="#2E5A10" so={0.35} lo={0.6} e={0.9} ex={34} />
    <Vol id="kwVFruta" b={18} s="#4A1208" so={0.5} lo={0.55} e={0.75} ex={36} />
    <Vol id="kwVCara" b={18} s="#8A4020" so={0.45} lo={0.4} e={0.3} ex={24} />
    <Vol id="kwVTela" b={6} s="#3A2A20" so={0.45} lo={0.4} e={0.15} ex={20} tex={['0.06', 2]} />
  </defs>
);

// ═══════════════ PIEZAS ═══════════════
const PIEL = 'M0 -195 C118 -195 176 -104 176 8 C176 128 104 200 0 200 C-104 200 -176 128 -176 8 C-176 -104 -118 -195 0 -195 Z';
type KP = {t: number; x: number; y: number; s?: number; r?: number; boca?: Boca; mx?: number; my?: number; pelo?: number; id?: string; pelado?: number; brazos?: number; brazos2?: number; sq?: number; dorado?: boolean; brillo?: number; sudor?: number; sombra?: boolean; desnudo?: boolean; tiri?: number};
// Kiwi entero con pelitos y carita. pelo 0 (peinado) → 1 (erizado). pelado 0→1: tira de cáscara quitada (se ve la pulpa).
const Kiwi: React.FC<KP> = ({t, x, y, s = 1, r = 0, boca = 'feliz', mx = 0, my = 0, pelo = 0.35, id = 'a', pelado = 0, brazos = -1, brazos2, sq = 0, dorado = false, brillo = 0, sudor = 0, sombra = true, desnudo = false, tiri = 0}) => {
  const n = dorado ? 34 : 86, b2 = brazos2 ?? brazos;
  const tx = tiri * Math.sin(t * 60) * 5;
  return (
    <g transform={`translate(${x + tx} ${y}) rotate(${r}) scale(${s * (1 + sq * 0.09)} ${s * (1 - sq * 0.09)})`}>
      {sombra ? <Sombra x={0} y={196} rx={180} ry={32} /> : null}
      {brillo > 0 ? <circle r={320} fill="url(#kwHalo)" opacity={brillo} /> : null}
      {brazos >= 0 ? [-1, 1].map((l) => { const k = l < 0 ? brazos : b2; const hx = l * lerp(232, 150, Math.max(0, k - 0.6) * 2), hy = lerp(110, -210, k); return <g key={l}><path d={`M${l * 160} 40 Q${l * 230} ${lerp(80, -40, k)} ${hx} ${hy}`} stroke={desnudo ? '#5E9A22' : '#6B4626'} strokeWidth={20} fill="none" strokeLinecap="round" /><circle cx={hx} cy={hy} r={19} fill={desnudo ? '#8CC43C' : '#8E6438'} /></g>; }) : null}
      {!desnudo ? (
        <g stroke={dorado ? '#CFA466' : '#C49A62'} strokeWidth={4.5} strokeLinecap="round" opacity={0.9}>
          {Array.from({length: n}, (_, i) => {
            const a = (i / n) * Math.PI * 2 + rnd(i, 5) * 0.06, L = (5 + rnd(i, 7) * 8) * (0.45 + pelo * 1.6) * (dorado ? 0.5 : 1);
            const j = pelo > 0.7 ? Math.sin(t * 40 + i) * 0.25 : 0;
            const ex = Math.cos(a) * 172, ey = 6 + Math.sin(a) * 194, nx = Math.cos(a + j + (1 - pelo) * 0.9), ny = Math.sin(a + j + (1 - pelo) * 0.9);
            return <line key={i} x1={ex} y1={ey} x2={ex + nx * L} y2={ey + ny * L} />;
          })}
        </g>
      ) : null}
      <g filter={desnudo ? 'url(#kwVJugo)' : dorado ? 'url(#kwVPielA)' : 'url(#kwVPiel)'}>
        <path d={PIEL} fill={desnudo ? 'url(#kwPulpaV)' : dorado ? 'url(#kwPielA)' : 'url(#kwPielV)'} />
        {dorado ? <ellipse cx={0} cy={-196} rx={16} ry={10} fill="#6A4418" /> : <ellipse cx={0} cy={-192} rx={22} ry={12} fill="#4A2E14" />}
      </g>
      {pelado > 0 ? (
        <g>
          <clipPath id={`kwC${id}`}><path d={PIEL} /></clipPath>
          <g clipPath={`url(#kwC${id})`}>
            <path d={`M60 -210 L150 -210 L150 ${lerp(-210, 220, pelado)} Q105 ${lerp(-180, 250, pelado)} 60 ${lerp(-210, 220, pelado)} Z`} fill="#8CC43C" />
            <path d={`M78 -200 L132 -200 L132 ${lerp(-210, 200, pelado)} L78 ${lerp(-210, 200, pelado)} Z`} fill="#B6DA62" opacity={0.7} />
            {Array.from({length: 6}, (_, i) => (-180 + i * 64 < lerp(-210, 200, pelado) ? <ellipse key={i} cx={105} cy={-180 + i * 64} rx={6} ry={12} fill="#2A2A10" opacity={0.5} /> : null))}
          </g>
        </g>
      ) : null}
      {!desnudo ? <path d="M-120 -120 C-90 -160 -40 -178 10 -176" stroke="#FFF4DA" strokeWidth={12} fill="none" opacity={0.28} strokeLinecap="round" /> : null}
      <Cara t={t} x={0} y={-6} s={0.62} mx={mx} my={my} boca={boca} />
      {sudor > 0 ? <path d="M150 -120 C138 -96 136 -78 150 -72 C164 -78 162 -96 150 -120 Z" fill="url(#kwGota)" transform={`translate(0 ${sudor * 50})`} opacity={clamp(1.4 - sudor)} /> : null}
      {tiri > 0 ? [0, 1, 2].map((i) => <path key={i} d={`M${-230 - i * 10} ${-60 + i * 50} q-20 12 0 24 q20 12 0 24`} stroke="#9ED8FF" strokeWidth={6} fill="none" opacity={0.8 * tiri} />) : null}
    </g>
  );
};

// Kiwi partido (corte transversal): cáscara, pulpa, rayos, anillo de semillas y corazón blanco
const Corte: React.FC<{t: number; x: number; y: number; s?: number; r?: number; dorado?: boolean; piel?: boolean; luzPiel?: number; cara?: boolean; boca?: Boca; mx?: number; my?: number; id?: string; mordida?: number; brazos?: number; sombra?: boolean}> = ({t, x, y, s = 1, r = 0, dorado = false, piel = true, luzPiel = 0, cara = false, boca = 'feliz', mx = 0, my = 0, id = 'c', mordida = 0, brazos = -1, sombra = false}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    {sombra ? <Sombra x={0} y={190} rx={190} ry={26} /> : null}
    {brazos >= 0 ? [-1, 1].map((l) => { const hx = l * lerp(250, 200, brazos), hy = lerp(80, -190, brazos); return <g key={l}><path d={`M${l * 180} 20 Q${l * 270} ${lerp(40, -60, brazos)} ${hx} ${hy}`} stroke={dorado ? '#9A6A2A' : '#6B4626'} strokeWidth={24} fill="none" strokeLinecap="round" />{brazos > 0.6 ? <circle cx={l * 236} cy={lerp(40, -70, brazos)} r={22} fill={dorado ? '#B9853F' : '#8E6438'} /> : null}<circle cx={hx} cy={hy} r={22} fill={dorado ? '#C9954A' : '#8E6438'} /></g>; }) : null}
    {mordida > 0 ? <mask id={`kwM${id}`}><rect x={-260} y={-260} width={520} height={520} fill="#fff" />{[[150, -120], [190, -40], [100, -170]].map(([a, b], i) => <circle key={i} cx={a} cy={b} r={58 * clamp(mordida * 3 - i)} fill="#000" />)}</mask> : null}
    <g mask={mordida > 0 ? `url(#kwM${id})` : undefined}>
      <g filter="url(#kwVJugo)">
        {piel ? <ellipse rx={202} ry={188} fill={dorado ? '#8E6230' : '#6E4824'} /> : null}
        <ellipse rx={piel ? 189 : 196} ry={piel ? 175 : 182} fill={dorado ? 'url(#kwPulpaA)' : 'url(#kwPulpaV)'} />
      </g>
      <g stroke={dorado ? '#FFF6C8' : '#E8F4B0'} strokeWidth={4} opacity={0.6} strokeLinecap="round">
        {Array.from({length: 30}, (_, i) => { const a = (i / 30) * Math.PI * 2; return <line key={i} x1={Math.cos(a) * 58} y1={Math.sin(a) * 45} x2={Math.cos(a) * 160} y2={Math.sin(a) * 148} />; })}
      </g>
      {Array.from({length: 48}, (_, i) => { const a = (i / 48) * Math.PI * 2 + rnd(i, 3) * 0.08, rr = 74 + rnd(i, 9) * 22; return <ellipse key={i} cx={Math.cos(a) * rr} cy={Math.sin(a) * rr * 0.9} rx={4} ry={8} fill="#1A140A" transform={`rotate(${(a * 180) / Math.PI + 90} ${Math.cos(a) * rr} ${Math.sin(a) * rr * 0.9})`} />; })}
      <ellipse rx={54} ry={40} fill="#FFFDF0" opacity={0.9} />
      <path d="M-130 -110 C-90 -150 -30 -165 20 -160" stroke="#fff" strokeWidth={14} fill="none" opacity={0.45} strokeLinecap="round" />
      {luzPiel > 0 && piel ? <ellipse rx={196} ry={182} fill="none" stroke="#FFE27A" strokeWidth={22} opacity={luzPiel} /> : null}
      {mordida > 0 ? [[150, -120], [190, -40], [100, -170]].map(([a, b], i) => <circle key={i} cx={a} cy={b} r={58 * clamp(mordida * 3 - i)} fill="none" stroke={dorado ? '#E0A820' : '#5E9A22'} strokeWidth={6} opacity={0.8} />) : null}
    </g>
    {cara ? <Cara t={t} x={0} y={-10} s={0.72} mx={mx} my={my} boca={boca} /> : null}
  </g>
);

// Frutas de compañía
type FP = {t: number; x: number; y: number; s?: number; r?: number; boca?: Boca; mx?: number; my?: number; cara?: boolean; sq?: number; tiri?: number; pelada?: number};
const Manzana: React.FC<FP> = ({t, x, y, s = 1, r = 0, boca = 'feliz', mx = 0, my = 0, cara = true, sq = 0, tiri = 0, pelada = 0}) => (
  <g transform={`translate(${x + tiri * Math.sin(t * 60) * 4} ${y}) rotate(${r}) scale(${s * (1 + sq * 0.08)} ${s * (1 - sq * 0.08)})`}>
    <Sombra x={0} y={150} rx={150} ry={26} />
    <path d="M0 -150 C-10 -190 -4 -210 14 -228" stroke="#5A3418" strokeWidth={14} fill="none" strokeLinecap="round" />
    <path d="M10 -196 C50 -236 110 -226 128 -200 C90 -176 44 -178 10 -196 Z" fill="#5FA83A" />
    <g filter="url(#kwVFruta)"><path d="M0 -128 C60 -175 165 -150 168 -30 C170 80 100 158 30 150 C14 148 6 142 0 142 C-6 142 -14 148 -30 150 C-100 158 -170 80 -168 -30 C-165 -150 -60 -175 0 -128 Z" fill={pelada > 0.5 ? '#FFF1C8' : 'url(#kwManz)'} /></g>
    {pelada > 0 && pelada <= 0.5 ? <path d="M-168 -30 C-120 -10 -40 -60 40 -40 C100 -24 150 -50 168 -30 C170 20 150 60 120 80 C40 50 -60 90 -150 50 C-160 20 -168 0 -168 -30 Z" fill="#FFF1C8" opacity={pelada * 2} /> : null}
    <path d="M-110 -100 C-80 -130 -40 -136 -10 -128" stroke="#fff" strokeWidth={14} fill="none" opacity={0.4} strokeLinecap="round" />
    {cara ? <Cara t={t + 0.7} x={0} y={-6} s={0.52} mx={mx} my={my} boca={boca} /> : null}
    {tiri > 0 ? [0, 1].map((i) => <path key={i} d={`M${200 + i * 14} ${-40 + i * 50} q20 12 0 24 q-20 12 0 24`} stroke="#9ED8FF" strokeWidth={6} fill="none" opacity={0.8 * tiri} />) : null}
  </g>
);
const Pera: React.FC<FP> = ({t, x, y, s = 1, r = 0, boca = 'feliz', mx = 0, my = 0, tiri = 0, pelada = 0}) => (
  <g transform={`translate(${x + tiri * Math.sin(t * 55) * 4} ${y}) rotate(${r}) scale(${s})`}>
    <Sombra x={0} y={150} rx={130} ry={24} />
    <path d="M0 -230 C-4 -260 6 -280 18 -290" stroke="#5A3418" strokeWidth={12} fill="none" strokeLinecap="round" />
    <g filter="url(#kwVFruta)"><path d="M0 -232 C50 -232 60 -160 80 -110 C140 -60 150 40 120 100 C90 150 -90 150 -120 100 C-150 40 -140 -60 -80 -110 C-60 -160 -50 -232 0 -232 Z" fill={pelada ? '#FBF3C8' : 'url(#kwPera)'} /></g>
    <Cara t={t + 1.3} x={0} y={0} s={0.46} mx={mx} my={my} boca={boca} />
    {tiri > 0 ? [0, 1].map((i) => <path key={i} d={`M${170 + i * 14} ${-60 + i * 50} q20 12 0 24 q-20 12 0 24`} stroke="#9ED8FF" strokeWidth={6} fill="none" opacity={0.8 * tiri} />) : null}
  </g>
);
const Pimiento: React.FC<FP> = ({t, x, y, s = 1, r = 0, boca = 'feliz', mx = 0, my = 0, sq = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s * (1 + sq * 0.08)} ${s * (1 - sq * 0.08)})`}>
    <Sombra x={0} y={160} rx={150} ry={26} />
    <path d="M-10 -150 C-14 -190 10 -210 40 -214" stroke="#6A4A1A" strokeWidth={22} fill="none" strokeLinecap="round" />
    <g filter="url(#kwVFruta)"><path d="M0 -140 C40 -170 150 -160 150 -40 C150 60 120 160 60 164 C30 166 20 140 0 140 C-20 140 -30 166 -60 164 C-120 160 -150 60 -150 -40 C-150 -160 -40 -170 0 -140 Z" fill="url(#kwPim)" /></g>
    <path d="M-4 -120 C-14 -40 -10 60 0 130 M-80 -120 C-110 -40 -100 80 -60 150 M80 -120 C110 -40 100 80 60 150" stroke="#1E5A14" strokeWidth={6} fill="none" opacity={0.45} />
    <path d="M60 -130 C110 -120 130 -80 130 -40" stroke="#fff" strokeWidth={12} fill="none" opacity={0.4} strokeLinecap="round" />
    <Cara t={t + 0.4} x={0} y={-6} s={0.48} mx={mx} my={my} boca={boca} />
  </g>
);
const Cebolla: React.FC<FP> = ({t, x, y, s = 1, r = 0, boca = 'feliz', mx = 0, my = 0, sq = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s * (1 + sq * 0.08)} ${s * (1 - sq * 0.08)})`}>
    <Sombra x={0} y={150} rx={140} ry={24} />
    <path d="M-6 -150 C-10 -200 -2 -230 10 -250 M6 -150 C10 -190 26 -214 40 -226" stroke="#8A5A28" strokeWidth={10} fill="none" strokeLinecap="round" />
    <g filter="url(#kwVFruta)"><path d="M0 -160 C20 -110 150 -90 150 20 C150 110 80 150 0 150 C-80 150 -150 110 -150 20 C-150 -90 -20 -110 0 -160 Z" fill="url(#kwCeb)" /></g>
    {[-80, -40, 40, 80].map((xx) => <path key={xx} d={`M${xx * 0.2} -140 C${xx * 1.3} -60 ${xx * 1.3} 60 ${xx * 0.6} 146`} stroke="#93582A" strokeWidth={4} fill="none" opacity={0.5} />)}
    <Cara t={t + 1.1} x={0} y={0} s={0.48} mx={mx} my={my} boca={boca} />
  </g>
);
const Platano: React.FC<{x: number; y: number; s?: number; r?: number}> = ({x, y, s = 1, r = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} filter="url(#kwVFruta)">
    <path d="M-200 -40 C-120 60 80 80 200 -40 C210 -50 226 -40 218 -26 C120 120 -120 110 -214 -24 C-222 -36 -208 -50 -200 -40 Z" fill="url(#kwEsp)" />
    <path d="M200 -40 L226 -70" stroke="#5A3A18" strokeWidth={14} strokeLinecap="round" />
    {[-120, -40, 40, 120].map((xx) => <circle key={xx} cx={xx} cy={44 - Math.abs(xx) * 0.3} r={5} fill="#7A5A18" opacity={0.6} />)}
  </g>
);

// Persona de hombros para arriba (una cabeza, sin manos). cejas: -1 preocupada · 1 contenta
const Persona: React.FC<{t: number; x: number; y: number; s?: number; r?: number; boca?: Boca; mx?: number; my?: number; cejas?: number; ropa?: string; pelo?: string; bata?: boolean; trapo?: boolean; delantal?: boolean; sudor?: number; mono?: boolean}> = ({t, x, y, s = 1, r = 0, boca = 'feliz', mx = 0, my = 0, cejas = 0, ropa = '#2F8A8E', pelo = '#3A2418', bata = false, trapo = false, delantal = false, sudor = 0, mono = true}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-280 460 C-280 200 -180 90 -60 70 L60 70 C180 90 280 200 280 460 Z" fill={bata ? '#F4F6F4' : ropa} filter="url(#kwVTela)" />
    {bata ? <g><path d="M-60 70 L0 240 L60 70" fill={ropa} /><path d="M-60 70 L-10 260 L-110 460 M60 70 L10 260 L110 460" stroke="#C9D3D0" strokeWidth={8} fill="none" /><path d="M-70 90 C-120 200 -90 300 -30 320 M70 90 C120 200 90 300 30 320" stroke="#3A4A50" strokeWidth={10} fill="none" /><circle cx={0} cy={330} r={30} fill="url(#kwAcero)" stroke="#3A4A50" strokeWidth={6} /></g> : null}
    {delantal ? <path d="M-130 160 L130 160 L150 460 L-150 460 Z M-130 160 L-60 74 M130 160 L60 74" fill="#FFF3DF" stroke="#E8C79A" strokeWidth={8} /> : null}
    {trapo ? <g transform="translate(150 120) rotate(28)" filter="url(#kwVTela)"><rect x={-50} y={-40} width={100} height={210} rx={12} fill="#FFF3DF" />{[0, 1, 2, 3, 4].map((i) => <rect key={i} x={-50} y={-30 + i * 42} width={100} height={14} fill={CORAL} opacity={0.75} />)}{[-25, 15].map((xx) => <rect key={xx} x={xx} y={-40} width={12} height={210} fill={CORAL} opacity={0.5} />)}</g> : null}
    <g transform={`rotate(${r} 0 60)`}>
      <rect x={-42} y={-10} width={84} height={90} rx={30} fill="#D9946A" />
      {mono ? <circle cx={0} cy={-300} r={64} fill={pelo} /> : null}
      <ellipse cx={0} cy={-150} rx={140} ry={150} fill={pelo} />
      {[-1, 1].map((l) => <ellipse key={l} cx={l * 122} cy={-140} rx={24} ry={34} fill="#E5A57A" />)}
      <g filter="url(#kwVCara)"><ellipse cx={0} cy={-150} rx={120} ry={136} fill="url(#kwPiel)" /></g>
      <path d="M-128 -170 C-120 -290 120 -300 130 -170 C90 -240 -20 -250 -128 -170 Z" fill={pelo} />
      <path d="M-14 -126 Q0 -112 14 -126" stroke="#B8744A" strokeWidth={6} fill="none" strokeLinecap="round" />
      {[-1, 1].map((l) => <path key={`c${l}`} d={`M${l * 22} ${-206 + (cejas < 0 ? 0 : 6)} L${l * 66} ${-206 + cejas * -12 + (cejas < 0 ? 16 : 0)}`} stroke={pelo} strokeWidth={10} strokeLinecap="round" />)}
      <Cara t={t + 0.3} x={0} y={-162} s={0.48} sep={88} mx={mx} my={my} boca={boca} />
      {sudor > 0 ? <path d="M108 -230 C96 -206 94 -188 108 -182 C122 -188 120 -206 108 -230 Z" fill="url(#kwGota)" transform={`translate(0 ${(sudor % 1) * 60})`} opacity={1 - (sudor % 1)} /> : null}
    </g>
  </g>
);

// Mano que sale de la manga (desde la derecha por defecto). La herramienta va en children, con el agarre en (0,0).
const Mano: React.FC<{x: number; y: number; r?: number; s?: number; manga?: string; children?: React.ReactNode}> = ({x, y, r = 0, s = 1, manga = CORAL, children}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    {children}
    <rect x={60} y={-62} width={800} height={124} rx={30} fill={manga} filter="url(#kwVTela)" />
    <rect x={46} y={-56} width={36} height={112} rx={14} fill={CREMA} />
    <g filter="url(#kwVCara)">
      <path d="M-34 -50 C0 -66 52 -60 62 -44 L62 46 C44 62 0 62 -34 50 C-50 30 -50 -30 -34 -50 Z" fill="#E5A57A" />
    </g>
    {[-34, -12, 12, 34].map((yy) => <ellipse key={yy} cx={-38} cy={yy} rx={24} ry={12} fill="#EDB088" stroke="#C07A50" strokeWidth={3} />)}
    <ellipse cx={4} cy={-56} rx={34} ry={14} fill="#EDB088" stroke="#C07A50" strokeWidth={3} />
  </g>
);
const Pelador: React.FC = () => (
  <g>
    <rect x={-70} y={-16} width={130} height={32} rx={14} fill="#3E8A5A" />
    <path d="M-60 0 L-150 -50 L-210 0 L-150 50 Z" fill="none" stroke="url(#kwAcero)" strokeWidth={12} strokeLinejoin="round" />
    <line x1={-150} y1={-44} x2={-150} y2={44} stroke="#E8EEF2" strokeWidth={8} />
  </g>
);
const Cuchillo: React.FC = () => (
  <g>
    <rect x={-30} y={-18} width={150} height={36} rx={12} fill="#5A3A22" />
    <path d="M-30 -18 L-330 -22 C-360 -10 -360 10 -330 20 L-30 18 Z" fill="url(#kwAcero)" />
    <path d="M-60 -14 L-320 -16" stroke="#fff" strokeWidth={4} opacity={0.6} />
  </g>
);

// Gotita, estrella de brillo, interrogación, visto
const Gota: React.FC<{x: number; y: number; s?: number; o?: number}> = ({x, y, s = 1, o = 1}) => <path d="M0 -40 C-14 -14 -22 4 -22 14 C-22 28 -12 38 0 38 C12 38 22 28 22 14 C22 4 14 -14 0 -40 Z" transform={`translate(${x} ${y}) scale(${s})`} fill="url(#kwGota)" opacity={o} />;
const Brillo: React.FC<{x: number; y: number; k: number; s?: number; c?: string}> = ({x, y, k, s = 1, c = '#FFF6C0'}) => {
  if (k <= 0 || k >= 1) return null;
  const e = Math.sin(k * Math.PI);
  return <g transform={`translate(${x} ${y}) scale(${s * (0.4 + 0.8 * easeOut(k))}) rotate(${k * 60})`} opacity={e}><path d="M0 -60 L12 -12 L60 0 L12 12 L0 60 L-12 12 L-60 0 L-12 -12 Z" fill={c} />{[0, 1, 2, 3, 4, 5, 6, 7].map((i) => { const a = (i / 8) * Math.PI * 2; return <line key={i} x1={Math.cos(a) * 80} y1={Math.sin(a) * 80} x2={Math.cos(a) * 110} y2={Math.sin(a) * 110} stroke={c} strokeWidth={8} strokeLinecap="round" />; })}</g>;
};
const Visto: React.FC<{x: number; y: number; k: number; s?: number}> = ({x, y, k, s = 1}) => (k <= 0 ? null : (
  <g transform={`translate(${x} ${y}) scale(${s * back(k)})`}>
    <circle r={60} fill="#3BB56A" stroke="#fff" strokeWidth={8} />
    <path d="M-28 2 L-8 24 L30 -20" stroke="#fff" strokeWidth={14} fill="none" strokeLinecap="round" strokeLinejoin="round" />
  </g>
));
const Burbuja: React.FC<{x: number; y: number; k: number; texto: string; s?: number; cola?: [number, number]; c?: string; rompe?: number}> = ({x, y, k, texto, s = 1, cola = [0, 120], c = '#FFFDF4', rompe = 0}) => {
  if (k <= 0 || rompe >= 1) return null;
  const w = texto.length * 30 + 70;
  return (
    <g transform={`translate(${x} ${y}) scale(${s * back(k) * (1 + rompe * 0.6)})`} opacity={1 - rompe}>
      <circle cx={cola[0] * 0.5} cy={cola[1] * 0.62} r={14} fill={c} />
      <circle cx={cola[0] * 0.8} cy={cola[1] * 0.9} r={9} fill={c} />
      <rect x={-w / 2} y={-50} width={w} height={100} rx={50} fill={c} stroke="#E0C79A" strokeWidth={5} />
      <Txt x={0} y={17} s={50} c={TIN}>{texto}</Txt>
    </g>
  );
};

// ═══════════════ FONDOS ═══════════════
const Motas: React.FC<{t: number; n?: number; x0?: number; y0?: number; w?: number; h?: number; c?: string; o?: number}> = ({t, n = 14, x0 = 0, y0 = 500, w = 1080, h = 1000, c = '#FFF6D0', o = 0.35}) => (
  <g>{Array.from({length: n}, (_, i) => <circle key={i} cx={x0 + rnd(i, 61) * w + Math.sin(t * 0.7 + i) * 24} cy={y0 + (((rnd(i, 62) * h - t * (12 + rnd(i, 63) * 22)) % h) + h) % h} r={3 + rnd(i, 64) * 5} fill={c} opacity={o} />)}</g>
);

const Mercado: React.FC<{t: number; mostrador?: number; luz?: number}> = ({t, mostrador = 1300, luz = 0}) => (
  <g>
    <rect x={-600} y={-600} width={2280} height={3400} fill="url(#kwCielo)" />
    <g transform="translate(860 640)">
      <circle r={320 + luz * 120} fill="url(#kwSol)" />
      <g transform={`rotate(${t * 8})`} opacity={0.22}>{Array.from({length: 12}, (_, i) => <path key={i} d="M-22 -160 L0 -460 L22 -160 Z" fill="#FFF6C8" transform={`rotate(${i * 30})`} />)}</g>
    </g>
    <g filter="url(#b8)" opacity={0.9}>
      {Array.from({length: 8}, (_, i) => {
        const w = 150 + rnd(i, 2) * 70, h = 240 + rnd(i, 3) * 240, xx = -90 + i * 160, top = mostrador - 160 - h;
        return (
          <g key={i}>
            <rect x={xx} y={top} width={w} height={h + 200} fill={['#F4C9A8', '#F7E2B8', '#E8A994', '#CFE3D0', '#F2D6A0'][i % 5]} />
            {[0, 1, 2, 3].map((j) => <rect key={j} x={xx + 26 + (j % 2) * 64} y={top + 40 + Math.floor(j / 2) * 90} width={38} height={54} fill="#6E9AB8" opacity={0.6} />)}
            <path d={`M${xx - 12} ${top} L${xx + w / 2} ${top - 60} L${xx + w + 12} ${top} Z`} fill="#C9624A" />
          </g>
        );
      })}
    </g>
    <path d={`M${700 + Math.sin(t * 0.4) * 20} 600 L1500 1700 L200 1800 Z`} fill="#FFF6D0" opacity={0.1} />
    {/* banderines */}
    <path d={`M-100 640 Q540 ${720 + Math.sin(t * 1.3) * 8} 1180 640`} stroke="#8A5A30" strokeWidth={5} fill="none" />
    {Array.from({length: 12}, (_, i) => { const u = i / 11, xx = -60 + u * 1200, yy = 640 + Math.sin(u * Math.PI) * (80 + Math.sin(t * 1.3) * 8) - 4; return <path key={i} d="M-28 0 L28 0 L0 54 Z" fill={[CORAL, SOL, VERDE, CELESTE, CREMA][i % 5]} transform={`translate(${xx} ${yy}) rotate(${Math.sin(t * 2 + i) * 6})`} />; })}
    {/* toldo a rayas */}
    {[40, 1010].map((xx) => <rect key={xx} x={xx} y={380} width={30} height={mostrador - 380} fill="#7A4A22" />)}
    {Array.from({length: 14}, (_, i) => { const xx = -90 + i * 90, col = i % 2 ? CREMA : CORAL; return <g key={i}><rect x={xx} y={260} width={90} height={250} fill={col} /><circle cx={xx + 45} cy={510 + Math.sin(t * 1.6 + i * 0.5) * 3} r={45} fill={col} /></g>; })}
    <rect x={-100} y={260} width={1300} height={40} fill="#C9483A" opacity={0.5} />
    {/* cajas de fruta detrás */}
    <g filter="url(#b8)">
      {[[120, '#F29A2E'], [400, '#D93A2A'], [700, '#9AC23A'], [960, '#F2C230']].map(([xx, col], i) => (
        <g key={i}>
          {Array.from({length: 7}, (_, j) => <circle key={j} cx={(xx as number) - 90 + (j % 4) * 60 + (j > 3 ? 30 : 0)} cy={mostrador - 120 - (j > 3 ? 46 : 0)} r={34} fill={col as string} />)}
          <rect x={(xx as number) - 130} y={mostrador - 100} width={260} height={100} fill="#A8743E" />
        </g>
      ))}
    </g>
    <Motas t={t} n={12} y0={560} h={700} />
    {/* mostrador */}
    <rect x={-600} y={mostrador} width={2280} height={1400} fill="url(#kwMadera)" />
    <rect x={-600} y={mostrador} width={2280} height={1400} fill="#fff" filter="url(#madera)" opacity={0.45} />
    {[1, 2, 3].map((i) => <line key={i} x1={-600} x2={1680} y1={mostrador + i * 130} y2={mostrador + i * 130} stroke="#5A3418" strokeWidth={4} opacity={0.35} />)}
    <rect x={-600} y={mostrador - 4} width={2280} height={14} fill="#F2C48E" opacity={0.7} />
  </g>
);

const Cocina: React.FC<{t: number; mesa?: number; tarde?: boolean; ventanaX?: number}> = ({t, mesa = 1260, tarde = false, ventanaX = 80}) => (
  <g>
    <rect x={-600} y={-600} width={2280} height={3400} fill={tarde ? 'url(#kwTarde)' : 'url(#kwDia)'} />
    {/* azulejos con junta y brillo */}
    {Array.from({length: 9}, (_, i) => <line key={`h${i}`} x1={-600} x2={1680} y1={mesa - 40 - i * 90} y2={mesa - 40 - i * 90} stroke="#fff" strokeWidth={4} opacity={0.18} />)}
    {Array.from({length: 14}, (_, i) => <line key={`v${i}`} x1={-60 + i * 90} x2={-60 + i * 90} y1={mesa - 850} y2={mesa} stroke="#fff" strokeWidth={4} opacity={0.14} />)}
    {/* ventana con luz */}
    <g transform={`translate(${ventanaX} 520)`}>
      <rect x={-10} y={-10} width={380} height={480} rx={16} fill="#F4E6C8" />
      <rect x={0} y={0} width={360} height={460} rx={10} fill={tarde ? '#FFD08A' : '#E8F8FF'} />
      <circle cx={260} cy={120} r={70} fill={tarde ? '#FF9A4A' : '#FFF6C8'} opacity={0.9} filter="url(#b8)" />
      <path d="M0 360 C80 320 160 340 360 300 L360 460 L0 460 Z" fill={tarde ? '#C97A4A' : '#9CCB8A'} opacity={0.7} />
      <rect x={172} y={0} width={16} height={460} fill="#F4E6C8" /><rect x={0} y={222} width={360} height={16} fill="#F4E6C8" />
      <path d={`M-20 -10 C${30 + Math.sin(t * 1.4) * 14} 160 ${10 + Math.sin(t * 1.4) * 18} 320 ${-10 + Math.sin(t * 1.4) * 10} 470 L-30 470 L-30 -10 Z`} fill={CORAL} opacity={0.85} />
    </g>
    <path d={`M${ventanaX + 60} 520 L${ventanaX + 380} 520 L1300 ${mesa + 300} L${ventanaX + 300} ${mesa + 300} Z`} fill="#FFF8DC" opacity={0.13} />
    {/* estante desenfocado */}
    <g filter="url(#b8)" opacity={0.85}>
      <rect x={620} y={720} width={520} height={20} fill="#8A5A30" />
      {[0, 1, 2, 3].map((i) => <rect key={i} x={650 + i * 110} y={620 - (i % 2) * 30} width={78} height={100 + (i % 2) * 30} rx={18} fill={['#F2C230', CREMA, '#E07A5A', '#9CCB8A'][i]} />)}
      {Array.from({length: 7}, (_, i) => <ellipse key={i} cx={960 + rnd(i, 4) * 120} cy={540 + rnd(i, 6) * 120} rx={50} ry={20} fill="#5FA83A" transform={`rotate(${rnd(i) * 160} ${960 + rnd(i, 4) * 120} ${540 + rnd(i, 6) * 120})`} />)}
    </g>
    <Motas t={t} n={12} x0={ventanaX} y0={560} w={700} h={800} />
    <rect x={-600} y={mesa} width={2280} height={1400} fill="url(#kwMadera)" />
    <rect x={-600} y={mesa} width={2280} height={1400} fill="#fff" filter="url(#madera)" opacity={0.5} />
    <rect x={-600} y={mesa - 6} width={2280} height={30} fill="#FFE9C4" opacity={0.6} filter="url(#b8)" />
  </g>
);

const Intestino: React.FC<{t: number; y0?: number; y1?: number}> = ({t, y0 = 720, y1 = 1400}) => {
  const ond = (y: number, k: number) => Array.from({length: 25}, (_, i) => { const x = -300 + i * 70; return `${i ? 'L' : 'M'}${x} ${(y + Math.sin(i * 0.9 + t * 1.5) * 14 * k).toFixed(1)}`; }).join(' ');
  return (
    <g>
      <rect x={-600} y={-600} width={2280} height={3400} fill="url(#kwAzul)" />
      {Array.from({length: 10}, (_, i) => <circle key={i} cx={rnd(i, 21) * 1200} cy={460 + rnd(i, 22) * 1300} r={40 + rnd(i, 23) * 70} fill="#6FB8F0" opacity={0.08} />)}
      <path d={`${ond(y0 - 40, 1)} L1400 ${y1 + 40} L-300 ${y1 + 40} Z`} fill="#B24A5A" />
      <path d={`${ond(y0, 1)} L1400 ${y1} L-300 ${y1} Z`} fill="url(#kwTubo)" />
      {/* vellosidades */}
      {Array.from({length: 24}, (_, i) => { const x = -280 + i * 70; return <g key={i}><rect x={x} y={y0 + Math.sin(i * 0.9 + t * 1.5) * 14 - 6} width={34} height={64 + Math.sin(t * 2 + i) * 6} rx={17} fill="#F8A0AC" /><rect x={x + 20} y={y1 - 70 - Math.sin(t * 2 + i) * 6} width={34} height={80} rx={17} fill="#F8A0AC" /></g>; })}
      <path d={`M-300 ${y1} L1400 ${y1} L1400 ${y1 + 60} L-300 ${y1 + 60} Z`} fill="#8E2A3A" />
      {Array.from({length: 8}, (_, i) => <circle key={`p${i}`} cx={((rnd(i, 31) * 1400 + t * 60) % 1400) - 160} cy={y0 + 120 + rnd(i, 32) * (y1 - y0 - 240)} r={6 + rnd(i, 33) * 6} fill="#fff" opacity={0.3} />)}
    </g>
  );
};

const Mantel: React.FC<{t: number}> = ({t}) => (
  <g>
    <rect x={-600} y={-600} width={2280} height={3400} fill="#F7E8CF" />
    {Array.from({length: 16}, (_, i) => <rect key={`a${i}`} x={-200 + i * 100} y={-600} width={50} height={3400} fill={CORAL} opacity={0.12} />)}
    {Array.from({length: 30}, (_, i) => <rect key={`b${i}`} x={-600} y={-100 + i * 100} width={2280} height={50} fill={CORAL} opacity={0.12} />)}
    <path d={`M-200 300 L${600 + Math.sin(t * 0.5) * 20} 300 L1400 1700 L400 1900 Z`} fill="#FFF8E0" opacity={0.25} />
    <rect x={-600} y={-600} width={2280} height={3400} fill="#fff" filter="url(#madera)" opacity={0.06} />
  </g>
);

const Fregadero: React.FC<{t: number}> = ({t}) => (
  <g>
    <rect x={-600} y={-600} width={2280} height={3400} fill="#4E9AA0" />
    {Array.from({length: 22}, (_, i) => <line key={`h${i}`} x1={-600} x2={1680} y1={i * 110} y2={i * 110} stroke="#BFE3E0" strokeWidth={6} opacity={0.5} />)}
    {Array.from({length: 12}, (_, i) => <line key={`v${i}`} x1={i * 110 - 40} x2={i * 110 - 40} y1={0} y2={2000} stroke="#BFE3E0" strokeWidth={6} opacity={0.5} />)}
    <rect x={-600} y={1480} width={2280} height={600} fill="url(#kwMadera)" />
    <rect x={60} y={640} width={960} height={900} rx={90} fill="#DDE5EA" />
    <rect x={100} y={680} width={880} height={820} rx={70} fill="url(#kwAcero)" />
    <rect x={100} y={680} width={880} height={120} rx={60} fill="#5A6A72" opacity={0.25} />
    <ellipse cx={540} cy={1380} rx={64} ry={30} fill="#6A7880" /><ellipse cx={540} cy={1380} rx={44} ry={18} fill="#2E383E" />
    {[0, 1, 2].map((i) => <ellipse key={i} cx={540} cy={1380} rx={80 + ((t * 60 + i * 40) % 120)} ry={36 + ((t * 30 + i * 20) % 60)} fill="none" stroke="#E8F8FF" strokeWidth={4} opacity={0.4 * (1 - ((t * 60 + i * 40) % 120) / 120)} />)}
    {/* grifo */}
    <rect x={500} y={520} width={80} height={60} rx={14} fill="url(#kwAcero)" />
    <path d="M540 560 C540 470 700 470 700 560 L700 610" stroke="url(#kwAcero)" strokeWidth={44} fill="none" strokeLinecap="round" />
    <ellipse cx={700} cy={620} rx={30} ry={12} fill="#7A8A92" />
    <circle cx={420} cy={545} r={34} fill="url(#kwAcero)" /><circle cx={660} cy={545} r={0} fill="none" />
  </g>
);

const Noche: React.FC<{t: number; calido?: number; mesa?: number}> = ({t, calido = 0, mesa = 1300}) => (
  <g>
    <rect x={-600} y={-600} width={2280} height={3400} fill="url(#kwNoche)" />
    <rect x={-600} y={-600} width={2280} height={3400} fill="url(#kwNocheC)" opacity={calido} />
    {/* ventana con luna */}
    <g transform="translate(700 520)">
      <rect x={-10} y={-10} width={340} height={420} rx={14} fill="#5A4A5A" />
      <rect x={0} y={0} width={320} height={400} rx={8} fill="#0E1630" />
      <circle cx={220} cy={110} r={56} fill="#FFF4D0" /><circle cx={244} cy={96} r={50} fill="#0E1630" />
      {Array.from({length: 9}, (_, i) => <circle key={i} cx={30 + rnd(i, 51) * 260} cy={30 + rnd(i, 52) * 340} r={3 + rnd(i, 53) * 3} fill="#fff" opacity={0.5 + 0.5 * Math.sin(t * 2 + i) * 0.3} />)}
      <rect x={152} y={0} width={16} height={400} fill="#5A4A5A" /><rect x={0} y={192} width={320} height={16} fill="#5A4A5A" />
    </g>
    {/* reloj: las nueve */}
    <g transform="translate(200 640)">
      <circle r={88} fill="#FFF3DF" stroke="#7A4A30" strokeWidth={12} />
      {Array.from({length: 12}, (_, i) => <line key={i} x1={0} y1={-70} x2={0} y2={-58} stroke="#7A4A30" strokeWidth={6} transform={`rotate(${i * 30})`} />)}
      <line x1={0} y1={0} x2={-46} y2={0} stroke={TIN} strokeWidth={10} strokeLinecap="round" />
      <line x1={0} y1={0} x2={0} y2={-64} stroke={TIN} strokeWidth={6} strokeLinecap="round" transform={`rotate(${t * 20})`} />
    </g>
    {/* lámpara colgante */}
    <line x1={420} y1={-100} x2={420} y2={470} stroke="#2A2030" strokeWidth={6} />
    <path d="M340 540 L500 540 L460 470 L380 470 Z" fill="#E0A040" />
    <ellipse cx={420} cy={700} rx={520 + calido * 200} ry={560 + calido * 200} fill="url(#kwLamp)" opacity={0.55 + calido * 0.35} />
    <path d="M340 540 L500 540 L820 1400 L20 1400 Z" fill="#FFD88A" opacity={0.1 + calido * 0.08} />
    <Motas t={t} n={10} x0={100} y0={600} w={700} h={700} c="#FFE0A0" o={0.3} />
    <rect x={-600} y={mesa} width={2280} height={1400} fill="url(#kwMadera)" />
    <rect x={-600} y={mesa} width={2280} height={1400} fill="#fff" filter="url(#madera)" opacity={0.45} />
    <rect x={-600} y={mesa} width={2280} height={1400} fill="#1A1030" opacity={0.35 * (1 - calido)} />
    <rect x={-600} y={mesa - 6} width={2280} height={20} fill="#FFD88A" opacity={0.4} />
  </g>
);

const Consulta: React.FC<{t: number; mesa?: number}> = ({t, mesa = 1300}) => (
  <g>
    <rect x={-600} y={-600} width={2280} height={3400} fill="url(#kwMenta)" />
    <g transform="translate(60 560)">
      <rect x={0} y={0} width={300} height={420} rx={10} fill="#FFF6D8" />
      {Array.from({length: 11}, (_, i) => <rect key={i} x={0} y={i * 38} width={300} height={22} fill="#E8F0F0" opacity={0.9} />)}
    </g>
    <path d={`M80 560 L360 560 L900 ${mesa + 200} L300 ${mesa + 200} Z`} fill="#FFFBE6" opacity={0.18} />
    <g transform="translate(880 620)">
      <rect x={-80} y={-80} width={160} height={160} rx={20} fill="#fff" />
      <path d="M-20 -60 L20 -60 L20 -20 L60 -20 L60 20 L20 20 L20 60 L-20 60 L-20 20 L-60 20 L-60 -20 L-20 -20 Z" fill="#3BB56A" />
    </g>
    <Motas t={t} n={8} x0={100} y0={560} w={800} h={700} c="#FFFFFF" o={0.3} />
    <rect x={-600} y={mesa} width={2280} height={1400} fill="#F2E6D0" />
    <rect x={-600} y={mesa} width={2280} height={40} fill="#D9C4A0" />
    <rect x={-600} y={mesa + 40} width={2280} height={1400} fill="#fff" filter="url(#madera)" opacity={0.25} />
  </g>
);

// ═══════════════ PIEZAS DE ESCENA ═══════════════
const Cesta: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <Sombra x={0} y={110} rx={200} ry={30} />
    <g filter="url(#vDuro)">
      <path d="M-180 -40 L180 -40 L150 110 L-150 110 Z" fill="#C98A4A" />
      {[0, 1, 2, 3].map((i) => <path key={i} d={`M${-178 + i * 4} ${-10 + i * 32} L${178 - i * 4} ${-10 + i * 32}`} stroke="#8A5424" strokeWidth={8} />)}
      {Array.from({length: 9}, (_, i) => <line key={i} x1={-160 + i * 40} y1={-40} x2={-136 + i * 34} y2={110} stroke="#A86A34" strokeWidth={6} />)}
      <rect x={-196} y={-56} width={392} height={30} rx={15} fill="#B87A3E" />
    </g>
  </g>
);
const Pelo: React.FC<{x: number; y: number; s?: number; r?: number; t: number}> = ({x, y, s = 1, r = 0, t}) => (
  <g transform={`translate(${x} ${y}) rotate(${r + Math.sin(t * 3 + x) * 10}) scale(${s})`}>
    <path d="M0 -60 C20 -30 -20 0 0 30 C14 50 6 70 -4 80" stroke="#C49A62" strokeWidth={10} fill="none" strokeLinecap="round" />
    <circle cx={-10} cy={-50} r={9} fill="#fff" stroke={TIN} strokeWidth={3} /><circle cx={12} cy={-50} r={9} fill="#fff" stroke={TIN} strokeWidth={3} />
    <circle cx={-9} cy={-48} r={4.5} fill={TIN} /><circle cx={13} cy={-48} r={4.5} fill={TIN} />
  </g>
);
const Esponja: React.FC<{t: number; x: number; y: number; s?: number; boca?: Boca; mx?: number}> = ({t, x, y, s = 1, boca = 'feliz', mx = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${Math.sin(t * 2.2) * 4}) scale(${s})`}>
    <g filter="url(#vMiga)">
      <path d={blob(150, 12, 7, 0.18)} fill="#F7D23A" />
      {Array.from({length: 14}, (_, i) => <ellipse key={i} cx={(rnd(i, 71) - 0.5) * 220} cy={(rnd(i, 72) - 0.5) * 220} rx={10 + rnd(i, 73) * 10} ry={8 + rnd(i, 74) * 8} fill="#C99416" opacity={0.75} />)}
    </g>
    {Array.from({length: 5}, (_, i) => <path key={`h${i}`} d={`M${-130 + i * 60} 120 q20 30 -6 60`} stroke="#5FA83A" strokeWidth={8} fill="none" strokeLinecap="round" />)}
    <Cara t={t + 0.5} x={0} y={-10} s={0.55} mx={mx} boca={boca} />
  </g>
);
const Bolita: React.FC<{t: number; x: number; y: number; s?: number; boca?: Boca; mx?: number; salta?: number}> = ({t, x, y, s = 1, boca = 'triste', mx = 0, salta = 0}) => (
  <g transform={`translate(${x} ${y - Math.abs(Math.sin(t * 9 + x)) * 30 * salta}) scale(${s})`}>
    <circle r={60} fill="url(#kwBola)" />
    <path d="M-34 -30 C-20 -44 0 -46 14 -42" stroke="#E8C090" strokeWidth={7} fill="none" opacity={0.6} strokeLinecap="round" />
    <Cara t={t + x * 0.01} x={0} y={-6} s={0.3} sep={70} mx={mx} boca={boca} />
  </g>
);
const Lupa: React.FC<{x: number; y: number; s?: number; r?: number}> = ({x, y, s = 1, r = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <rect x={120} y={-30} width={260} height={60} rx={30} fill="#7A4A22" transform="rotate(40)" />
    <circle r={160} fill="#DFF4FF" opacity={0.25} />
    <circle r={160} fill="none" stroke="url(#kwAcero)" strokeWidth={30} />
    <path d="M-100 -80 C-70 -120 -20 -134 20 -130" stroke="#fff" strokeWidth={14} fill="none" opacity={0.7} strokeLinecap="round" />
  </g>
);
const Cartel: React.FC<{x: number; y: number; k: number; children: React.ReactNode; c?: string; w?: number; h?: number}> = ({x, y, k, children, c = CREMA, w = 300, h = 140}) => (k <= 0 ? null : (
  <g transform={`translate(${x} ${y}) scale(${back(k)})`}>
    <rect x={-w / 2 + 8} y={-h / 2 + 10} width={w} height={h} rx={24} fill="#000" opacity={0.2} />
    <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={24} fill={c} stroke="#7A4A22" strokeWidth={8} />
    {children}
  </g>
));

// ═══════════════ ESCENAS ═══════════════
// e0 · «¿Y si la parte del kiwi que tiras es la mejor?»
const EscGancho: React.FC<E> = ({t, d, c}) => {
  const tTi = c('tiras'), tMe = c('mejor');
  const pel = ease(prog(t, tTi - 0.2, tTi + 0.3));
  const entra = easeOut(prog(t, 0, 0.35)), sale = easeIn(prog(t, tMe, tMe + 0.3));
  const mano = {x: lerp(1300, 905, entra) + sale * 500, y: lerp(800, 1250, pel)};
  const trofeo = ease(prog(t, tMe - 0.05, tMe + 0.2));
  const kx = 560, ky = 1080, ks = 1.25;
  const boca: Boca = t < tTi ? 'feliz' : t < tMe ? 'o' : 'risa';
  const aplaude = t > tMe ? 0.55 + 0.45 * Math.sin(t * 28) : 0.15;
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={lerp(1.12, 1.0, easeOut(prog(t, 0, d)))} fx={540} fy={1040}>
        <Mercado t={t} />
        <Cartel x={240} y={860} k={1}><rect x={-130} y={-50} width={260} height={100} rx={12} fill="#2E4A3A" /><Txt x={0} y={22} s={64} c={CREMA}>KIWIS</Txt></Cartel>
        {/* balanza de aguja */}
        <g transform="translate(930 1220)" filter="url(#vDuro)">
          <rect x={-90} y={-20} width={180} height={100} rx={20} fill="#E8E2D0" />
          <circle cx={0} cy={-60} r={70} fill="#FFFDF2" stroke="#C9483A" strokeWidth={10} />
          <line x1={0} y1={-60} x2={Math.sin(t * 2) * 10 + 30} y2={-110} stroke={TIN} strokeWidth={6} strokeLinecap="round" />
          <rect x={-120} y={-150} width={240} height={20} rx={10} fill="url(#kwAcero)" />
        </g>
        <Cesta x={190} y={1330} />
        {[[80, 1240, 0], [190, 1225, 1], [300, 1245, 2]].map(([xx, yy, i]) => <Kiwi key={i} t={t + i} id={`g${i}`} x={xx} y={yy} s={0.3} r={(i - 1) * 8} boca={t < tTi ? 'o' : t < tMe ? 'o' : 'risa'} mx={0.8} pelo={0.5} tiri={t > tTi && t < tMe ? 1 : 0} brazos={t > tMe ? aplaude : -1} sombra={false} />)}
        <Kiwi t={t + 2} id="gA" x={150} y={1130} s={0.3} r={-10} dorado boca={t < tMe ? 'o' : 'risa'} mx={0.9} my={0.2} brazos={t > tMe ? aplaude : -1} sombra={false} />
        <Kiwi t={t} id="gK" x={kx} y={ky} s={ks} r={Math.sin(t * 3) * 2} pelado={pel} boca={boca} mx={t < tMe ? 0.7 : 0} my={t < tMe ? -0.1 : -0.6} brazos={lerp(0.2, 1, trofeo)} sudor={t > tTi ? prog(t, tTi, tTi + 0.9) : 0} sq={golpe(t, tTi, 0.3) - golpe(t, tMe, 0.3) * 0.7} brillo={trofeo * 0.6} />
        {/* la tira de cáscara: cuelga del pelador y luego es el trofeo */}
        {pel > 0 ? (
          trofeo <= 0 ? (
            <path d={`M${mano.x - 150} ${mano.y} c-40 ${30 * pel} 40 ${60 * pel} 0 ${90 * pel} c-40 ${30 * pel} 40 ${60 * pel} -10 ${110 * pel}`} stroke="#7A5226" strokeWidth={30} fill="none" strokeLinecap="round" />
          ) : (
            <g>
              <path d={`M${kx - 205} ${ky - 262} Q${kx} ${ky - 262 - 260 * trofeo} ${kx + 205} ${ky - 262}`} stroke="#7A5226" strokeWidth={40} fill="none" strokeLinecap="round" />
              <path d={`M${kx - 205} ${ky - 262} Q${kx} ${ky - 262 - 260 * trofeo} ${kx + 205} ${ky - 262}`} stroke="#C49A62" strokeWidth={6} fill="none" strokeDasharray="6 10" />
              <Brillo x={kx} y={ky - 400} k={prog(t, tMe, tMe + 0.5)} s={1.2} />
              <Brillo x={kx - 220} y={ky - 330} k={prog(t, tMe + 0.1, tMe + 0.55)} s={0.7} />
            </g>
          )
        ) : null}
        <Mano x={mano.x} y={mano.y} r={-8}><Pelador /></Mano>
        {/* primer plano desenfocado */}
        <Corte t={t} x={980} y={1450} s={0.42} r={-12} />
        <Kiwi t={t + 3} id="gF" x={360} y={1450} s={0.34} r={-70} boca="o" mx={0.9} my={-0.6} pelo={0.4} />
        <g transform="translate(760 1470) rotate(8)"><Cuchillo /></g>
      </Cam>
      <Vin />
    </g>
  );
};

// e1 · «Cómo comerla sin pelitos, y cuándo no.»
const EscPromesa: React.FC<E> = ({t, d, c}) => {
  const tSin = c('sin'), tPe = c('pelitos'), tCu = c('cuándo');
  const cep = prog(t, tPe - 0.15, tPe + 0.45);
  const pelo = lerp(1, 0.05, ease(cep));
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={lerp(1.0, 1.1, ease(prog(t, 0, d)))} fx={540} fy={1060}>
        <Mercado t={t + 3} mostrador={760} />
        <g filter="url(#vDuro)"><rect x={110} y={800} width={860} height={700} rx={60} fill="url(#kwTabla)" /></g>
        <rect x={110} y={800} width={860} height={700} rx={60} fill="#fff" filter="url(#madera)" opacity={0.35} />
        <g transform="translate(250 1420) rotate(-12)"><Cuchillo /></g>
        <Cartel x={200} y={640} k={pas(t, tSin - 0.1)} w={220} h={200}>
          <circle r={70} fill="#fff" stroke="#D93A2A" strokeWidth={12} />
          <path d="M-10 -50 C10 -20 -14 10 6 40" stroke="#B8925C" strokeWidth={10} fill="none" strokeLinecap="round" />
          <line x1={-50} y1={-50} x2={50} y2={50} stroke="#D93A2A" strokeWidth={12} strokeLinecap="round" />
        </Cartel>
        <Cartel x={880} y={640} k={pas(t, tCu - 0.1)} w={220} h={200} c="#FFE066">
          <path d="M0 -70 L72 60 L-72 60 Z" fill={SOL} stroke={TIN} strokeWidth={10} strokeLinejoin="round" />
          <Txt x={0} y={44} s={90} c={TIN}>!</Txt>
        </Cartel>
        <Brillo x={880} y={640} k={prog(t, tCu, tCu + 0.4)} s={1.4} />
        <Kiwi t={t} id="pK" x={540} y={1110} s={1.1} r={Math.sin(t * 2.5) * 3} pelo={pelo} boca={t < tPe ? 'feliz' : t < tCu ? 'risa' : 'o'} mx={t < tCu ? lerp(-0.6, 0.6, cep) : 0.8} my={t < tCu ? 0 : -0.5} sq={golpe(t, tCu, 0.3)} brazos={t > tCu ? 0.55 : 0.2} />
        {/* cepillo que peina los pelitos */}
        {cep > 0 && cep < 1 ? (
          <g transform={`translate(${lerp(220, 880, cep)} ${lerp(880, 940, cep)}) rotate(${-20 + cep * 40})`}>
            <rect x={-110} y={-40} width={220} height={60} rx={24} fill="#B8743E" filter="url(#vDuro)" />
            {Array.from({length: 12}, (_, i) => <line key={i} x1={-96 + i * 17} y1={20} x2={-96 + i * 17} y2={64} stroke="#F4E6C8" strokeWidth={7} strokeLinecap="round" />)}
            {[0, 1, 2].map((i) => <path key={`a${i}`} d={`M${-170 - i * 30} ${40 + i * 30} h-70`} stroke="#fff" strokeWidth={8} strokeLinecap="round" opacity={0.7} />)}
          </g>
        ) : null}
        <Corte t={t} x={110} y={1480} s={0.5} r={-10} />
        <Corte t={t} x={980} y={1470} s={0.45} r={14} dorado />
      </Cam>
      <Vin />
    </g>
  );
};

// e2 · «Sí, la cáscara del kiwi se come.»
const EscSeCome: React.FC<E> = ({t, d, c}) => {
  const tSi = c('Sí'), tCa = c('cáscara'), tCo = c('come');
  const mord = prog(t, tCo - 0.05, tCo + 0.3);
  const z = lerp(1.0, 1.08, ease(prog(t, 0, d - 0.3))) + 0.55 * easeIn(prog(t, d - 0.3, d));
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={z} fx={540} fy={1020}>
        <Cocina t={t} mesa={1290} />
        <Manzana t={t} x={720} y={1180} s={0.32} mx={-0.6} boca={t > tCo ? 'risa' : 'o'} />
        <g filter="url(#vDuro)"><rect x={250} y={1250} width={580} height={70} rx={30} fill="url(#kwTabla)" /></g>
        <Corte t={t} id="sc" x={540} y={1050} s={1.0} r={Math.sin(t * 2) * 2} mordida={mord} sombra />
        <Visto x={790} y={800} k={prog(t, tSi - 0.05, tSi + 0.25)} s={1.6} />
        <Rot x={280} y={640} ax={410} ay={900} k={prog(t, tCa - 0.1, tCa + 0.2)}>cáscara</Rot>
        <Kiwi t={t} id="s1" x={150} y={1200} s={0.6} r={6} mx={0.9} boca={t < tSi + 0.2 ? 'o' : t > tCo ? 'risa' : 'feliz'} brazos={t > tCo ? 0.95 : 0.3} sq={golpe(t, tCo, 0.3)} />
        <Kiwi t={t + 1} id="s2" x={935} y={1210} s={0.6} r={-6} dorado mx={-0.9} boca={t > tCo ? 'risa' : 'feliz'} brazos={t > tSi + 0.2 ? 0.9 : 0.2} brazos2={0.3} sq={golpe(t, tSi, 0.3)} />
        {/* plato con rodajas delante */}
        <g transform="translate(540 1420)">
          <ellipse rx={300} ry={70} fill="#fff" filter="url(#vDuro)" />
          <ellipse rx={230} ry={46} fill="#F2EEE4" />
          {[-130, 0, 130].map((xx, i) => <g key={i} transform={`translate(${xx} -14) scale(0.38 0.16)`}><ellipse rx={202} ry={188} fill="#6E4824" /><ellipse rx={188} ry={174} fill="url(#kwPulpaV)" /><ellipse rx={54} ry={40} fill="#FFFDF0" /></g>)}
        </g>
        {mord > 0 && mord < 1 ? Array.from({length: 6}, (_, i) => <circle key={i} cx={720 + rnd(i, 3) * 80 + mord * 60 * Math.cos(i)} cy={860 + mord * 80 * Math.sin(i)} r={8} fill="#8CC43C" opacity={1 - mord} />) : null}
      </Cam>
      <Vin />
    </g>
  );
};

// e3 · «Con cáscara, el kiwi amarillo trae cerca de la mitad más de fibra.»
const EscFibra: React.FC<E> = ({t, d, c}) => {
  const tCa = c('cáscara'), tAm = c('amarillo'), tCe = c('cerca'), tMi = c('mitad'), tMa = c('más');
  const B = t >= tCe - 0.05;
  if (!B) {
    const luz = ease(prog(t, tCa - 0.1, tCa + 0.2));
    return (
      <g>
        <LuzDefs /><MisDefs />
        <Cam z={lerp(1.0, 1.07, ease(prog(t, 0, tCe)))} fx={540} fy={1020}>
          <rect x={-600} y={-600} width={2280} height={3400} fill="#0F4650" />
          <circle cx={540} cy={1020} r={720} fill="url(#kwHalo)" opacity={0.35 + luz * 0.25} />
          <Motas t={t} n={18} y0={450} h={1200} c="#FFE27A" o={0.3} />
          {/* hebras de fibra que nacen de la cáscara */}
          {Array.from({length: 8}, (_, i) => {
            const a = -2.6 + i * 0.75, k = easeOut(prog(t, tCa + 0.1 + i * 0.12, tCa + 0.5 + i * 0.12));
            if (k <= 0) return null;
            const x0 = 540 + Math.cos(a) * 420, y0 = 1020 + Math.sin(a) * 390, x1 = 540 + Math.cos(a) * (420 + 150 * k), y1 = 1020 + Math.sin(a) * (390 + 150 * k);
            return <path key={i} d={`M${x0} ${y0} Q${(x0 + x1) / 2 + 30 * Math.sin(t * 3 + i)} ${(y0 + y1) / 2 - 20} ${x1} ${Math.max(470, y1)}`} stroke="#6FCB3A" strokeWidth={14} fill="none" strokeLinecap="round" />;
          })}
          <Corte t={t} x={540} y={1020} s={2.1} dorado luzPiel={luz} cara boca={t < tAm ? 'feliz' : 'risa'} mx={t < tAm ? -0.6 : 0} my={t < tAm ? -0.5 : 0} />
          <Rot x={280} y={540} ax={250} ay={760} k={prog(t, tCa - 0.05, tCa + 0.25)}>cáscara</Rot>
          <Rot x={810} y={1450} ax={700} ay={1260} k={prog(t, tAm - 0.1, tAm + 0.2)}>kiwi amarillo</Rot>
        </Cam>
        <Vin />
      </g>
    );
  }
  const crece = easeOut(prog(t, tCe - 0.05, tMi)), mas = back(prog(t, tMi + 0.05, tMa + 0.2));
  const hL = 220 * crece, hR = 220 * crece + 110 * mas;
  const Barra: React.FC<{x: number; h: number; col: string}> = ({x, h, col}) => (
    <g>
      <rect x={x - 80} y={1440 - h} width={160} height={h} rx={22} fill={col} filter="url(#vHilo)" />
      {[0, 1, 2, 3].map((i) => <path key={i} d={`M${x - 56 + i * 37} 1430 C${x - 70 + i * 37} ${1430 - h * 0.3} ${x - 40 + i * 37} ${1430 - h * 0.6} ${x - 56 + i * 37} ${1450 - h}`} stroke="#C8F08A" strokeWidth={6} fill="none" opacity={h > 30 ? 0.8 : 0} />)}
    </g>
  );
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={1} fx={lerp(560, 540, ease(prog(t, tCe, d)))} fy={1080}>
        <rect x={-600} y={-600} width={2280} height={3400} fill="#12505A" />
        <rect x={-600} y={1440} width={2280} height={800} fill="#0B3840" />
        <circle cx={790} cy={1000} r={520} fill="url(#kwHalo)" opacity={0.25 + mas * 0.3} />
        <Motas t={t} n={14} y0={450} h={1200} c="#FFE27A" o={0.25} />
        <Txt x={290} y={590} s={50} c={CREMA}>SOLO PULPA</Txt>
        <Txt x={790} y={590} s={50} c={SOL}>CON CÁSCARA</Txt>
        <Corte t={t} x={290} y={800} s={0.6} dorado piel={false} cara boca="o" mx={0.8} />
        <Corte t={t + 1} x={790} y={800} s={0.62} dorado cara boca={mas > 0.3 ? 'risa' : 'feliz'} brazos={mas} />
        <Barra x={290} h={hL} col="#4E9A30" />
        <Barra x={790} h={hR} col="#6FCB3A" />
        <Txt x={540} y={1330} s={50} c="#C8F08A">FIBRA</Txt>
        {mas > 0 ? <g transform={`translate(790 ${1400 - hR - 40}) scale(${mas})`}><Txt x={0} y={0} s={96} c={SOL}>+½</Txt></g> : null}
        <Brillo x={880} y={1440 - hR} k={prog(t, tMa, tMa + 0.45)} s={1} />
        <Fuente x={540} y={1500} texto="Nutrients 2018" k={prog(t, tCe, tCe + 0.3)} />
      </Cam>
      <Vin />
    </g>
  );
};

// e4 · «¿Y la fibra para qué? Mira este estudio.»
const EscPara: React.FC<E> = ({t, d, c}) => {
  const tFi = c('fibra'), tQu = c('qué'), tMi = c('Mira'), tEs = c('estudio');
  const ex = lerp(-260, 360, easeOut(prog(t, 0, 0.35)));
  const hincha = ease(prog(t, tFi, tFi + 0.6));
  const lupa = pas(t, tMi - 0.1, 0.3);
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={lerp(1.0, 1.08, ease(prog(t, 0, d)))} fx={lerp(500, 590, ease(prog(t, 0, d)))} fy={1060}>
        <Intestino t={t} y0={760} y1={1380} />
        {/* gotitas de agua que la fibra absorbe */}
        {Array.from({length: 7}, (_, i) => { const k = prog(t, tFi - 0.15 + i * 0.07, tFi + 0.35 + i * 0.07); if (k <= 0 || k >= 1) return null; const a = i * 0.9; return <Gota key={i} x={lerp(ex + Math.cos(a) * 320, ex, easeIn(k))} y={lerp(1070 + Math.sin(a) * 230, 1070, easeIn(k))} s={0.8} />; })}
        <Esponja t={t} x={ex} y={1070} s={lerp(0.85, 1.3, hincha)} boca={t < tFi ? 'feliz' : 'risa'} mx={t > tMi ? 1 : 0} />
        {[[740, 1000], [860, 960], [960, 1060], [800, 1140], [920, 1180], [1040, 980]].map(([xx, yy], i) => <Bolita key={i} t={t} x={xx} y={yy} s={0.9} boca={t > tEs ? 'o' : 'triste'} mx={-0.8} />)}
        {/* señales de atasco */}
        {[0, 1].map((i) => <g key={i} transform={`translate(${700 + i * 260} 1300)`}><path d="M0 -60 L30 20 L-30 20 Z" fill="#FF8A3A" /><rect x={-26} y={-20} width={52} height={10} fill="#fff" /></g>)}
        <Rot x={330} y={600} ax={ex} ay={930} k={prog(t, tFi - 0.05, tFi + 0.25)}>fibra</Rot>
        {lupa > 0 ? <Lupa x={lerp(1400, 880, lupa)} y={1060} s={1.05} r={-10} /> : null}
        <Cartel x={830} y={1440} k={pas(t, tEs - 0.05)} c={CORAL} w={330} h={100}><Txt x={0} y={17} s={52} c="#fff">ESTUDIO</Txt></Cartel>
        <g transform={`translate(210 1430) rotate(-8) scale(${pas(t, tQu)})`}>
          <rect x={-110} y={-70} width={220} height={140} rx={12} fill={CREMA} filter="url(#vDuro)" />
          {[0, 1, 2, 3].map((i) => <line key={i} x1={-80} x2={80 - (i % 2) * 40} y1={-36 + i * 24} y2={-36 + i * 24} stroke="#9AA8B0" strokeWidth={6} />)}
          <rect x={-110} y={-70} width={24} height={140} fill={CORAL} />
        </g>
      </Cam>
      <Vin />
    </g>
  );
};

// e5 · «Estreñidos, dos kiwis verdes al día, cuatro semanas: iban más al baño.»
const EscEstudio: React.FC<E> = ({t, d, c}) => {
  const tDo = c('dos'), tDi = c('día'), tCu = c('cuatro'), tSe = c('semanas'), tIb = c('iban'), tMa = c('más'), tBa = c('baño');
  if (t < tCu - 0.05) {
    const plato = pas(t, tDo - 0.1, 0.25);
    return (
      <g>
        <LuzDefs /><MisDefs />
        <Cam z={lerp(1.05, 1.0, ease(prog(t, 0, tCu)))} fx={540} fy={1040}>
          <Mantel t={t} />
          <g transform="translate(860 640) rotate(10)" filter="url(#vDuro)"><rect x={-70} y={-90} width={140} height={160} rx={20} fill="#fff" /><path d="M70 -50 C120 -50 120 30 70 30" stroke="#fff" strokeWidth={20} fill="none" /><ellipse cx={0} cy={-90} rx={70} ry={20} fill="#C98A4A" /></g>
          {plato > 0 ? (
            <g transform={`translate(540 1080) scale(${plato})`}>
              <ellipse rx={330} ry={300} fill="#fff" filter="url(#vDuro)" />
              <ellipse rx={250} ry={226} fill="#F4F0E6" />
              <Corte t={t} x={-120} y={-20} s={0.5} cara boca="feliz" mx={0.4} />
              <Corte t={t + 0.6} x={130} y={20} s={0.5} cara boca="feliz" mx={-0.4} />
            </g>
          ) : null}
          {plato > 0 ? <g transform={`translate(540 700) scale(${plato})`}><Txt x={0} y={60} s={200} c={CORAL}>2</Txt></g> : null}
          {/* desayuno y cena: sol y luna */}
          <g transform={`translate(180 1100) scale(${pas(t, tDi - 0.15)})`}><circle r={70} fill="#FFD23A" />{Array.from({length: 8}, (_, i) => <line key={i} x1={0} y1={-88} x2={0} y2={-116} stroke="#FFB020" strokeWidth={10} strokeLinecap="round" transform={`rotate(${i * 45})`} />)}</g>
          <g transform={`translate(900 1100) scale(${pas(t, tDi - 0.05)})`}><circle r={70} fill="#2E3E72" /><circle cx={-14} cy={-10} r={48} fill="#FFF4C8" /><circle cx={6} cy={-22} r={44} fill="#2E3E72" /></g>
          {/* las bolitas atascadas esperan */}
          {[0, 1, 2, 3].map((i) => { const k = ease(prog(t, tDo - 0.2, tDo + 0.15)); return <Bolita key={i} t={t} x={lerp(270 + i * 180, 300 + i * 150, k)} y={lerp(1060 + (i % 2) * 90, 1420 + (i % 2) * 20, k)} s={lerp(1.6, 0.85, k)} boca={t > tDo ? 'o' : 'triste'} mx={k > 0.5 ? 0.3 : 0} />; })}
          {t < tDo ? <g transform={`translate(540 760) scale(${pas(t, 0.05)})`}><Txt x={0} y={20} s={64} c="#8A5A30">atasco</Txt></g> : null}
        </Cam>
        <Vin />
      </g>
    );
  }
  const corre = prog(t, tIb - 0.1, d);
  const puerta = ease(prog(t, tBa - 0.2, tBa + 0.1));
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={lerp(1.0, 1.06, ease(prog(t, tCu, d)))} fx={540} fy={1080}>
        <Mantel t={t + 2} />
        <g transform="translate(420 870) rotate(-3)">
          <rect x={-310} y={-280} width={620} height={560} rx={24} fill="#fff" filter="url(#vDuro)" />
          <rect x={-310} y={-280} width={620} height={110} rx={24} fill={CORAL} />
          <Txt x={0} y={-205} s={56} c="#fff">4 SEMANAS</Txt>
          {Array.from({length: 4}, (_, r) => (
            <g key={r}>
              {Array.from({length: 7}, (_, k) => <rect key={k} x={-280 + k * 80} y={-150 + r * 105} width={66} height={86} rx={10} fill="#F4EEDD" />)}
              {(() => { const k = easeOut(prog(t, tCu + r * 0.17, tCu + 0.18 + r * 0.17)); return k > 0 ? <path d={`M-280 ${-107 + r * 105} L${-280 + 546 * k} ${-107 + r * 105}`} stroke="#3BB56A" strokeWidth={16} strokeLinecap="round" /> : null; })()}
            </g>
          ))}
        </g>
        {/* cuaderno con la flecha que sube */}
        <g transform="translate(890 820) rotate(6)">
          <rect x={-130} y={-170} width={260} height={340} rx={16} fill={CREMA} filter="url(#vDuro)" />
          {[0, 1, 2, 3, 4].map((i) => <line key={i} x1={-100} x2={100} y1={-120 + i * 60} y2={-120 + i * 60} stroke="#C9D3D0" strokeWidth={4} />)}
          {(() => { const k = easeOut(prog(t, tMa - 0.1, tMa + 0.3)); return <g><path d={`M-90 110 L${lerp(-90, 80, k)} ${lerp(110, -110, k)}`} stroke="#3BB56A" strokeWidth={14} strokeLinecap="round" />{k > 0.9 ? <path d="M40 -110 L84 -114 L80 -70" stroke="#3BB56A" strokeWidth={14} fill="none" strokeLinecap="round" strokeLinejoin="round" /> : null}</g>; })()}
        </g>
        {/* puerta del baño */}
        <g transform="translate(830 1300)">
          <rect x={-110} y={-170} width={220} height={300} rx={14} fill="#5A3A22" />
          <rect x={-96} y={-156} width={192} height={272} fill="#FFF3C0" opacity={puerta} />
          <g transform={`translate(-96 0) scale(${1 - puerta * 0.8} 1)`}><rect x={0} y={-156} width={192} height={272} rx={8} fill="#2F8A8E" /><circle cx={170} cy={0} r={10} fill={SOL} /></g>
          <rect x={-60} y={-230} width={120} height={56} rx={14} fill="#fff" /><Txt x={0} y={-188} s={42} c={TIN}>WC</Txt>
        </g>
        {Array.from({length: 4}, (_, i) => { const x = lerp(-80 - i * 120, 760, clamp(corre * 1.4 - i * 0.12)); return x < 740 || puerta < 0.5 ? <Bolita key={i} t={t} x={x} y={1390} s={0.75} boca={t > tIb ? 'risa' : 'feliz'} mx={1} salta={t > tIb ? 1 : 0} /> : null; })}
        <Fuente x={420} y={1470} texto="Chan 2007" k={prog(t, tCu, tCu + 0.3)} />
      </Cam>
      <Vin />
    </g>
  );
};

// e6-e7 · «¿Y los pelitos?» «Lávalo y frótalo con un paño: casi no se sienten.»
const EscPelos: React.FC<E> = ({t, d, c}) => {
  const tPe = c('pelitos'), tLa = c('Lávalo'), tFr = c('frótalo'), tCa = c('casi');
  if (t < tLa - 0.06) {
    const eriza = ease(prog(t, tPe - 0.1, tPe + 0.15));
    return (
      <g>
        <LuzDefs /><MisDefs />
        <Cam z={lerp(1.0, 1.06, ease(prog(t, 0, tLa)))} fx={540} fy={1100}>
          <rect x={-600} y={-600} width={2280} height={3400} fill="#1F5E6A" />
          <circle cx={540} cy={1100} r={760} fill="url(#kwHalo)" opacity={0.4} />
          <Motas t={t} n={16} y0={450} h={1200} c="#FFE9B0" o={0.35} />
          <Kiwi t={t} id="zK" x={540} y={1130} s={2.45} r={Math.sin(t * 4) * 2} pelo={lerp(0.4, 1, eriza)} boca="o" mx={Math.sin(t * 5) * 0.6} my={-0.2} sudor={prog(t, tPe, tPe + 0.6)} sombra={false} />
          <Pelo t={t} x={170} y={640} s={1.3} r={-20} />
          <Pelo t={t + 1} x={900} y={600} s={1.2} r={25} />
          <Pelo t={t + 2} x={140} y={1380} s={1.1} r={10} />
          <Rot x={780} y={1400} ax={900} ay={1250} k={prog(t, tPe - 0.05, tPe + 0.2)}>pelitos</Rot>
        </Cam>
        <Vin />
      </g>
    );
  }
  const fr = prog(t, tFr, tFr + 1.0);
  const panoX = 660 + (fr > 0 && fr < 1 ? Math.sin(fr * Math.PI * 4) * 190 : fr >= 1 ? 340 : 380);
  const pelo = lerp(0.9, 0.05, ease(fr));
  const kx = 640, ky = 1080;
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={lerp(1.02, 1.1, ease(prog(t, tLa, d)))} fx={560} fy={1060}>
        <Fregadero t={t} />
        {/* chorro */}
        <path d={`M680 625 C${684 + Math.sin(t * 20) * 3} 720 ${676 - Math.sin(t * 18) * 3} 820 ${kx + 20} ${ky - 170}`} stroke="url(#kwAgua)" strokeWidth={44} fill="none" strokeLinecap="round" opacity={t < tCa ? 1 : 0.4} />
        {Array.from({length: 10}, (_, i) => { const q = (t * 1.6 + i / 10) % 1; return <circle key={i} cx={kx + (rnd(i, 4) - 0.5) * 380 * q} cy={ky - 170 + q * 330} r={8 + rnd(i, 5) * 10} fill="#E8F8FF" opacity={0.7 * (1 - q)} />; })}
        <Kiwi t={t} id="fK" x={kx} y={ky} s={0.95} r={Math.sin(t * 3) * 4} pelo={pelo} boca={t < tFr ? 'o' : t < tCa ? 'feliz' : 'risa'} mx={t < tCa ? 0.6 : 0} my={-0.6} brillo={golpe(t, tCa, 0.7) * 0.8} sq={golpe(t, tFr + 0.25, 0.2) * 0.6 + golpe(t, tFr + 0.75, 0.2) * 0.6} />
        {/* los pelitos se van por el desagüe */}
        {fr > 0 ? Array.from({length: 16}, (_, i) => { const k = prog(t, tFr + i * 0.05, tFr + 0.8 + i * 0.05); if (k <= 0 || k >= 1) return null; const a = i * 2.1 + k * 6; return <circle key={i} cx={lerp(kx + Math.cos(i) * 150, 540 + Math.cos(a) * 60 * (1 - k), k)} cy={lerp(ky + Math.sin(i) * 160, 1380 + Math.sin(a) * 26 * (1 - k), k)} r={7} fill="#E8C080" />; }) : null}
        <Mano x={panoX + 60} y={ky + 20} r={-6} manga={CELESTE}>
          <g transform="translate(-150 0) rotate(8)" filter="url(#kwVTela)">
            <rect x={-130} y={-110} width={220} height={220} rx={26} fill={CREMA} />
            {[0, 1, 2, 3].map((i) => <rect key={i} x={-130} y={-96 + i * 56} width={220} height={22} fill={CORAL} opacity={0.6} />)}
            {[0, 1, 2].map((i) => <rect key={`v${i}`} x={-110 + i * 70} y={-110} width={22} height={220} fill={CORAL} opacity={0.4} />)}
          </g>
        </Mano>
        <Brillo x={kx - 120} y={ky - 130} k={prog(t, tCa, tCa + 0.5)} s={1} />
        <Brillo x={kx + 140} y={ky + 40} k={prog(t, tCa + 0.15, tCa + 0.65)} s={0.8} />
        <Rot x={270} y={1450} ax={500} ay={1380} k={prog(t, tFr + 0.3, tFr + 0.6)}>pelitos fuera</Rot>
      </Cam>
      <Vin />
    </g>
  );
};

// Dedo índice que aprieta (sale por la derecha)
const Dedo: React.FC<{x: number; y: number; r?: number; manga?: string}> = ({x, y, r = 0, manga = CORAL}) => (
  <g transform={`translate(${x} ${y}) rotate(${r})`}>
    <rect x={90} y={-62} width={800} height={124} rx={30} fill={manga} filter="url(#kwVTela)" />
    <rect x={76} y={-56} width={36} height={112} rx={14} fill={CREMA} />
    <g filter="url(#kwVCara)">
      <path d="M-10 -50 C20 -66 80 -60 92 -44 L92 50 C70 64 10 64 -10 50 C-24 30 -24 -30 -10 -50 Z" fill="#E5A57A" />
      <rect x={-110} y={-42} width={130} height={40} rx={20} fill="#EDB088" />
    </g>
    <ellipse cx={-92} cy={-22} rx={12} ry={14} fill="#FFE0CC" opacity={0.8} />
    {[0, 22].map((yy) => <ellipse key={yy} cx={-14} cy={yy + 10} rx={26} ry={12} fill="#EDB088" stroke="#C07A50" strokeWidth={3} />)}
  </g>
);
const Nevera: React.FC<{x: number; y: number; no: number}> = ({x, y, no}) => (
  <g transform={`translate(${x} ${y})`}>
    <g filter="url(#vDuro)"><rect x={-170} y={-420} width={340} height={860} rx={40} fill="#F2F6F8" /></g>
    <line x1={-170} x2={170} y1={-120} y2={-120} stroke="#B9C7D0" strokeWidth={8} />
    <rect x={120} y={-300} width={20} height={130} rx={10} fill="#9AA8B0" /><rect x={120} y={-60} width={20} height={170} rx={10} fill="#9AA8B0" />
    {[0, 1, 2].map((i) => <circle key={i} cx={-90 + i * 70} cy={-300 + (i % 2) * 40} r={22} fill={[CORAL, SOL, VERDE][i]} />)}
    {no > 0 ? <g transform={`scale(${back(no)})`} opacity={clamp(no * 2)}><circle r={170} fill="none" stroke="#E0362A" strokeWidth={30} /><line x1={-120} y1={-120} x2={120} y2={120} stroke="#E0362A" strokeWidth={30} strokeLinecap="round" /></g> : null}
  </g>
);
const Rinon: React.FC<{t: number; x: number; y: number; s?: number; piedras?: number}> = ({t, x, y, s = 1, piedras = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${Math.sin(t * 1.5) * 2}) scale(${s})`}>
    <g filter="url(#vBola)"><path d="M-40 -330 C150 -360 280 -200 280 0 C280 220 150 360 -40 330 C-180 310 -230 230 -200 140 C-170 70 -80 60 -80 0 C-80 -60 -170 -70 -200 -140 C-230 -230 -180 -310 -40 -330 Z" fill="url(#kwRinon)" /></g>
    <path d="M-10 -260 C120 -270 210 -150 210 0 C210 150 120 270 -10 260 C-110 250 -140 200 -120 150 C-80 100 0 70 0 0 C0 -70 -80 -100 -120 -150 C-140 -200 -110 -250 -10 -260 Z" fill="#E88878" opacity={0.6} />
    {[-160, -80, 0, 80, 160].map((yy, i) => <path key={i} d={`M30 ${yy * 0.6} Q${120 + Math.abs(yy) * 0.1} ${yy} ${150 - Math.abs(yy) * 0.3} ${yy * 1.25}`} stroke="#F7C8A0" strokeWidth={26} fill="none" strokeLinecap="round" />)}
    <path d="M-80 0 C-140 0 -200 40 -260 140" stroke="#F7C8A0" strokeWidth={34} fill="none" strokeLinecap="round" />
    {[[80, -80], [110, 110]].map(([a, b], i) => { const k = back(prog(piedras, i * 0.3, 0.4 + i * 0.3)); return k > 0 ? <g key={i} transform={`translate(${a} ${b}) scale(${k})`}><path d={blob(46, 8, 11 + i, 0.4)} fill="#9AA0A4" filter="url(#vDuro)" /><Cara t={t + i} x={0} y={-6} s={0.24} sep={70} boca="triste" /></g> : null; })}
  </g>
);
const MovilChico: React.FC<{x: number; y: number; s?: number; r?: number}> = ({x, y, s = 1, r = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <rect x={-80} y={-150} width={160} height={300} rx={26} fill={TIN} />
    <rect x={-68} y={-134} width={136} height={268} rx={18} fill="#F7F3E8" />
    <rect x={-68} y={-134} width={136} height={50} rx={18} fill="#2F9468" />
    <circle cx={0} cy={10} r={44} fill="#8CC43C" /><circle cx={0} cy={10} r={14} fill="#FFFDF0" />
    <path d="M-30 100 L30 100 M14 84 L30 100 L14 116" stroke="#2F9468" strokeWidth={10} fill="none" strokeLinecap="round" strokeLinejoin="round" />
  </g>
);

// e8 · «¿Duro? Déjalo fuera del refri hasta que ceda al apretarlo.»
const EscMadura: React.FC<E> = ({t, d, c}) => {
  const tDu = c('Duro'), tDe = c('Déjalo'), tRe = c('refri'), tCe = c('ceda'), tAp = c('apretarlo');
  if (t < tDe - 0.05) {
    const cae = prog(t, 0, 0.18), bote = golpe(t, 0.18, 0.4);
    return (
      <g>
        <LuzDefs /><MisDefs />
        <Cam z={lerp(1.06, 1.0, ease(prog(t, 0, tDe)))} fx={540} fy={1050}>
          <Cocina t={t} mesa={1300} ventanaX={600} />
          <Kiwi t={t} id="dK" x={540} y={lerp(700, 1100, easeIn(cae)) - Math.sin(bote * Math.PI) * 120} s={1.0} r={-6} boca="triste" mx={0} my={0.3} pelo={0.2} sq={golpe(t, 0.18, 0.15) * -0.2} />
          <path d="M440 1300 L470 1340 L450 1370 M640 1300 L610 1336 L640 1360" stroke="#5A3418" strokeWidth={6} fill="none" opacity={prog(t, 0.18, 0.22)} />
          <Cartel x={830} y={720} k={pas(t, tDu - 0.05)} c={CORAL} w={240} h={110}><Txt x={0} y={20} s={64} c="#fff">¡TOC!</Txt></Cartel>
          <Manzana t={t} x={180} y={1170} s={0.4} r={-14} boca="o" mx={0.8} tiri={golpe(t, 0.18, 0.5)} />
          <Pera t={t} x={900} y={1180} s={0.38} r={12} boca="o" mx={-0.8} tiri={golpe(t, 0.18, 0.5)} />
        </Cam>
        <Vin />
      </g>
    );
  }
  const dedo = ease(prog(t, tCe - 0.2, tCe + 0.1)) - ease(prog(t, tAp + 0.25, tAp + 0.5));
  const hunde = ease(prog(t, tCe - 0.05, tCe + 0.15)) * (1 - prog(t, tAp + 0.3, tAp + 0.5));
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={lerp(1.0, 1.06, ease(prog(t, tDe, d)))} fx={lerp(520, 580, ease(prog(t, tDe, d)))} fy={1040}>
        <Cocina t={t + 2} mesa={1330} ventanaX={420} />
        <g transform="translate(900 640)"><circle r={74} fill={CREMA} stroke="#7A4A30" strokeWidth={10} /><line x1={0} y1={0} x2={0} y2={-50} stroke={TIN} strokeWidth={8} strokeLinecap="round" transform={`rotate(${t * 90})`} /><line x1={0} y1={0} x2={34} y2={0} stroke={TIN} strokeWidth={10} strokeLinecap="round" /></g>
        <Nevera x={200} y={900} no={prog(t, tRe - 0.1, tRe + 0.2)} />
        {/* frutero */}
        <Vaho t={t} x={760} y={1150} w={260} n={5} alto={260} o={0.25} />
        <Manzana t={t} x={860} y={1170} s={0.36} boca="feliz" mx={-0.6} />
        <Platano x={560} y={1220} s={0.6} r={-10} />
        <Kiwi t={t} id="m1" x={500} y={1120} s={0.48} pelo={0.3} boca={t < tRe + 0.1 ? 'triste' : 'feliz'} mx={t < tRe + 0.1 ? -1 : 0.3} sq={golpe(t, tDe, 0.25)} />
        <Kiwi t={t + 1} id="m2" x={720} y={1110} s={0.48} pelo={0.3} boca={hunde > 0.3 ? 'risa' : 'feliz'} mx={0.9} sq={hunde * 0.9} r={-hunde * 6} />
        <g filter="url(#vDuro)"><path d="M360 1170 L960 1170 C940 1340 840 1400 660 1400 C480 1400 380 1340 360 1170 Z" fill="#E8D8B8" /></g>
        <path d="M380 1200 C520 1230 800 1230 940 1200" stroke="#B8A070" strokeWidth={8} fill="none" />
        <Dedo x={lerp(1200, 900, dedo)} y={1050} r={-16} />
        {hunde > 0.3 ? <Brillo x={790} y={980} k={prog(t, tCe + 0.1, tCe + 0.5)} s={0.8} /> : null}
      </Cam>
      <Vin />
    </g>
  );
};

// e9 · «Con piedras en el riñón, pregunta antes a tu médico.»
const EscMedico: React.FC<E> = ({t, d, c}) => {
  const tPi = c('piedras'), tRi = c('riñón'), tPr = c('pregunta'), tMe = c('médico');
  if (t < tPr - 0.05) {
    return (
      <g>
        <LuzDefs /><MisDefs />
        <Cam z={lerp(1.0, 1.1, ease(prog(t, 0, tPr)))} fx={540} fy={1020}>
          <rect x={-600} y={-600} width={2280} height={3400} fill="#3A1A3A" />
          <circle cx={540} cy={1000} r={700} fill="#8A3A5A" opacity={0.4} />
          {Array.from({length: 14}, (_, i) => <circle key={i} cx={rnd(i, 81) * 1080} cy={500 + rnd(i, 82) * 1200} r={30 + rnd(i, 83) * 40} fill="#F7A8B0" opacity={0.08} />)}
          <Rinon t={t} x={560} y={1000} s={1.15} piedras={prog(t, tPi - 0.05, tPi + 0.5)} />
          <Rot x={240} y={560} ax={420} ay={720} k={prog(t, tRi - 0.1, tRi + 0.2)}>riñón</Rot>
          <Rot x={830} y={1400} ax={700} ay={1130} k={prog(t, tPi + 0.1, tPi + 0.4)}>piedras</Rot>
          <Kiwi t={t} id="rK" x={180} y={1370} s={0.5} r={10} boca="o" mx={0.8} my={-0.5} tiri={prog(t, tPi, tPi + 0.2)} />
        </Cam>
        <Vin />
      </g>
    );
  }
  const asiente = t > tMe ? Math.sin((t - tMe) * 14) * 4 * (1 - prog(t, tMe + 0.4, tMe + 0.7)) : 0;
  const escribe = prog(t, tMe - 0.1, tMe + 0.4);
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={lerp(1.0, 1.05, ease(prog(t, tPr, d)))} fx={540} fy={1020}>
        <Consulta t={t} mesa={1260} />
        <Persona t={t} x={690} y={950} s={0.85} bata ropa="#7FB8D0" pelo="#6A6A6A" mono={false} r={asiente} boca="feliz" mx={-0.7} my={0.3} cejas={0.5} />
        <rect x={-600} y={1260} width={2280} height={60} fill="#D9C4A0" />
        <Kiwi t={t} id="mK" x={260} y={1180} s={0.5} boca={t < tMe ? 'o' : 'feliz'} mx={0.8} my={-0.4} />
        <Rinon t={t} x={470} y={1250} s={0.18} piedras={1} />
        <g transform="translate(640 1400) rotate(-4)">
          <rect x={-150} y={-90} width={300} height={180} rx={14} fill="#fff" filter="url(#vDuro)" />
          {[0, 1, 2].map((i) => <line key={i} x1={-120} y1={-46 + i * 40} x2={lerp(-120, 110 - i * 30, clamp(escribe * 3 - i))} y2={-46 + i * 40} stroke="#2F8A8E" strokeWidth={8} strokeLinecap="round" />)}
          <g transform={`translate(${lerp(-110, 90, escribe)} ${-50 + Math.floor(escribe * 2.99) * 40}) rotate(30)`}><rect x={-10} y={-90} width={20} height={100} rx={6} fill={SOL} /><path d="M-10 10 L0 30 L10 10 Z" fill={TIN} /></g>
        </g>
        <Visto x={900} y={680} k={prog(t, tMe, tMe + 0.25)} s={1.1} />
      </Cam>
      <Vin />
    </g>
  );
};

// e10 · «Hoy, lava un kiwi y pruébalo con cáscara, en rodajas.»
const EscRodajas: React.FC<E> = ({t, d, c}) => {
  const tHo = c('Hoy'), tLa = c('lava'), tPr = c('pruébalo'), tCa = c('cáscara'), tRo = c('rodajas');
  if (t < tPr - 0.05) {
    return (
      <g>
        <LuzDefs /><MisDefs />
        <Cam z={lerp(1.0, 1.08, ease(prog(t, 0, tPr)))} fx={540} fy={1050}>
          <Cocina t={t} tarde mesa={1290} ventanaX={620} />
          <Cartel x={220} y={700} k={pas(t, tHo - 0.05)} c={SOL} w={240} h={130}><Txt x={0} y={22} s={70} c={TIN}>HOY</Txt></Cartel>
          <g transform="translate(870 1160)" filter="url(#vDuro)"><path d="M-70 -150 L70 -150 L56 120 L-56 120 Z" fill="#DFF4FF" opacity={0.75} /><path d="M-64 -60 L64 -60 L56 120 L-56 120 Z" fill="#8FD3F2" opacity={0.6} /></g>
          <g transform="translate(200 1330) rotate(-6)" filter="url(#kwVTela)"><rect x={-130} y={-50} width={260} height={100} rx={10} fill={CREMA} />{[0, 1, 2].map((i) => <rect key={i} x={-130} y={-40 + i * 34} width={260} height={10} fill={VERDE} opacity={0.6} />)}</g>
          <Kiwi t={t} id="lK" x={540} y={1080} s={1.15} r={Math.sin(t * 3) * 3} pelo={0.08} boca={t < tLa ? 'feliz' : 'risa'} mx={0} my={-0.4} brillo={golpe(t, tLa, 0.6) * 0.7} sq={golpe(t, tLa, 0.25)} />
          {Array.from({length: 6}, (_, i) => <Gota key={i} x={430 + i * 45} y={880 + Math.abs(i - 2.5) * 22 + rnd(i, 92) * 20 + prog(t, tLa, tLa + 0.8) * 30} s={0.55} o={prog(t, tLa - 0.1, tLa + 0.1)} />)}
          <Brillo x={420} y={880} k={prog(t, tLa, tLa + 0.45)} s={1.1} />
        </Cam>
        <Vin />
      </g>
    );
  }
  const corta = prog(t, tPr - 0.05, tPr + 0.3);
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={lerp(1.04, 1.0, ease(prog(t, tPr, d)))} fx={540} fy={1060}>
        <Cocina t={t + 1} tarde mesa={1150} ventanaX={-40} />
        <g filter="url(#vDuro)"><rect x={60} y={1180} width={720} height={300} rx={40} fill="url(#kwTabla)" /></g>
        <Kiwi t={t} id="rK2" x={300} y={1150} s={0.72} r={-80} pelo={0.08} boca="risa" mx={0.6} />
        <Corte t={t} x={560} y={1170} s={0.34 * easeOut(corta)} r={-6} />
        <Mano x={lerp(1100, 760, ease(corta)) - golpe(t, tRo, 0.3) * 30} y={lerp(850, 1010, Math.abs(Math.sin(corta * Math.PI * 2)))} r={-30} manga={VERDE}><Cuchillo /></Mano>
        <Rot x={330} y={760} ax={500} ay={1110} k={prog(t, tCa - 0.1, tCa + 0.2)}>con cáscara</Rot>
        {/* plato con las rodajas en abanico */}
        <g transform="translate(720 1440)">
          <ellipse rx={260} ry={90} fill="#fff" filter="url(#vDuro)" />
          <ellipse rx={200} ry={64} fill="#F4F0E6" />
          {[0, 1, 2].map((i) => { const k = prog(t, tRo - 0.15 + i * 0.12, tRo + 0.05 + i * 0.12); return k > 0 ? <g key={i} transform={`translate(${-110 + i * 110} ${lerp(-380, -20, easeIn(k))}) rotate(${-20 + i * 20}) scale(0.3 ${lerp(0.3, 0.16, k)})`}><ellipse rx={202} ry={188} fill="#6E4824" /><ellipse rx={188} ry={174} fill="url(#kwPulpaV)" />{Array.from({length: 20}, (_, j) => <circle key={j} cx={Math.cos(j * 0.314) * 84} cy={Math.sin(j * 0.314) * 80} r={8} fill="#1A140A" />)}<ellipse rx={54} ry={40} fill="#FFFDF0" /></g> : null; })}
        </g>
        <Brillo x={720} y={1380} k={prog(t, tRo + 0.25, tRo + 0.65)} s={1} />
      </Cam>
      <Vin />
    </g>
  );
};

// e11 · «Mándaselo a quien pela hasta las manzanas.»
const EscEnvia: React.FC<E> = ({t, d, c}) => {
  const tMa = c('Mándaselo'), tPe = c('pela'), tMz = c('manzanas');
  const pel = clamp(0.15 + t / d);
  const vuela = ease(prog(t, tMa, tMa + 0.6));
  const espiral = Array.from({length: 30}, (_, i) => { const u = i / 29 * pel; return `${i ? 'L' : 'M'}${(680 + Math.sin(u * 22) * 60 * (0.4 + u)).toFixed(1)} ${(1270 + u * 340).toFixed(1)}`; }).join(' ');
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={lerp(1.0, 1.08, ease(prog(t, 0, d)))} fx={540} fy={1060}>
        <Cocina t={t} mesa={1300} ventanaX={660} />
        <Persona t={t} x={520} y={860} s={0.78} delantal ropa="#C9483A" pelo="#2A1A10" boca={t < tMz ? 'feliz' : 'o'} mx={0.3} my={0.9} cejas={0.2} />
        <Manzana t={t} x={560} y={1180} s={0.8} r={Math.sin(t * 6) * 6} pelada={pel * 0.6} boca="o" mx={-0.6} my={-0.5} />
        <path d={espiral} stroke="#C8261C" strokeWidth={24} fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <path d={espiral} stroke="#FFF1C8" strokeWidth={8} fill="none" strokeLinecap="round" opacity={0.6} />
        <Mano x={800} y={1160 + Math.sin(t * 14) * 14} r={-20} manga="#C9483A"><g transform="translate(20 0) scale(0.8)"><Pelador /></g></Mano>
        {/* bandeja con frutas ya peladas que tiritan */}
        <g transform="translate(220 1440)"><ellipse rx={210} ry={60} fill="#B9C7D0" filter="url(#vDuro)" /></g>
        <Kiwi t={t} id="nK" x={140} y={1360} s={0.32} desnudo boca="o" mx={0.6} tiri={1} brazos={0.4} sombra={false} />
        <Pera t={t} x={300} y={1370} s={0.3} pelada={1} boca="o" mx={0.8} tiri={1} />
        <MovilChico x={180} y={760} s={1.1} r={-8} />
        {vuela > 0 && vuela < 1 ? <g transform={`translate(${lerp(240, 470, vuela)} ${lerp(720, 600, vuela) - Math.sin(vuela * Math.PI) * 120}) rotate(${vuela * 30}) scale(1.4)`}><path d="M-40 -20 L40 0 L-40 20 L-26 0 Z" fill="#2F9468" /></g> : null}
        <Brillo x={470} y={620} k={prog(t, tMa + 0.6, tMa + 1.0)} s={0.8} c="#9AF0B8" />
        <Rot x={830} y={1440} ax={700} ay={1400} k={prog(t, tPe - 0.05, tPe + 0.2)}>¡toda la piel!</Rot>
      </Cam>
      <Vin />
    </g>
  );
};

// e12 · «En la cocina siempre dudas: ¿esto se pela, se cocina o se tira?»
const EscDudas: React.FC<E> = ({t, d, c}) => {
  const tDu = c('dudas'), tEs = c('esto'), tPe = c('pela'), tCo = c('cocina', 1), tTi = c('tira');
  if (t < tEs - 0.05) {
    return (
      <g>
        <LuzDefs /><MisDefs />
        <Cam z={lerp(1.0, 1.07, ease(prog(t, 0, tEs)))} fx={540} fy={1060}>
          <Noche t={t} mesa={1300} />
          <Persona t={t} x={540} y={940} s={0.92} r={-6 + Math.sin(t * 1.5) * 2} trapo boca="triste" cejas={-1} mx={Math.sin(t * 2) * 0.6} my={0.5} sudor={t * 0.9} />
          {[[250, 640], [540, 610], [830, 640]].map(([xx, yy], i) => <Burbuja key={i} x={xx} y={yy} k={prog(t, tDu - 0.1 + i * 0.08, tDu + 0.15 + i * 0.08)} texto="?" s={1.1} cola={[(540 - xx) * 0.4, 110]} />)}
          <Kiwi t={t} id="n1" x={160} y={1380} s={0.38} boca="o" mx={0.6} my={-0.8} sq={golpe(t, tDu, 0.3)} />
          <Manzana t={t} x={390} y={1400} s={0.36} boca="o" mx={0.5} my={-0.8} sq={golpe(t, tDu + 0.05, 0.3)} />
          <Pimiento t={t} x={680} y={1395} s={0.36} boca="o" mx={-0.5} my={-0.8} sq={golpe(t, tDu + 0.1, 0.3)} />
          <Cebolla t={t} x={900} y={1400} s={0.34} boca="o" mx={-0.6} my={-0.8} sq={golpe(t, tDu + 0.15, 0.3)} />
        </Cam>
        <Vin />
      </g>
    );
  }
  const tapa = ease(prog(t, tTi - 0.1, tTi + 0.15));
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={lerp(1.0, 1.06, ease(prog(t, tEs, d)))} fx={540} fy={1080}>
        <Noche t={t + 3} mesa={1360} />
        <Kiwi t={t} id="n2" x={190} y={1260} s={0.6} boca={t < tPe ? 'o' : 'triste'} mx={0.2} my={-0.8} sq={golpe(t, tPe, 0.3)} tiri={golpe(t, tPe, 0.5)} />
        <Pimiento t={t} x={460} y={1290} s={0.55} boca="o" mx={0} my={-0.8} sq={golpe(t, tCo, 0.3)} />
        <Manzana t={t} x={700} y={1300} s={0.5} boca={t < tTi ? 'o' : 'triste'} mx={0.8} my={0} sq={golpe(t, tTi, 0.3)} tiri={golpe(t, tTi, 0.6)} />
        <Cebolla t={t} x={380} y={1500} s={0.36} boca="o" mx={0.4} my={-0.8} />
        <Burbuja x={230} y={820} k={prog(t, tPe - 0.15, tPe + 0.1)} texto="¿pelar?" s={1} cola={[-20, 130]} />
        <Burbuja x={500} y={640} k={prog(t, tCo - 0.15, tCo + 0.1)} texto="¿cocinar?" s={1} cola={[-20, 130]} />
        <Burbuja x={760} y={860} k={prog(t, tTi - 0.15, tTi + 0.1)} texto="¿tirar?" s={1} cola={[-40, 130]} />
        {/* cubo de basura */}
        <g transform="translate(880 1360)">
          <g filter="url(#vDuro)"><path d="M-90 -110 L90 -110 L76 120 L-76 120 Z" fill="#5A7A8A" /></g>
          {[-40, 0, 40].map((xx) => <line key={xx} x1={xx} y1={-90} x2={xx * 0.9} y2={100} stroke="#3A5A6A" strokeWidth={8} />)}
          <g transform={`translate(-100 -114) rotate(${-tapa * 70})`}><rect x={0} y={-20} width={200} height={26} rx={10} fill="#7A9AAA" /><rect x={80} y={-40} width={40} height={22} rx={8} fill="#7A9AAA" /></g>
        </g>
      </Cam>
      <Vin />
    </g>
  );
};

// e13 · «Con Caluru sigues cada paso en la receta, y cocinar deja de darte dudas.»
const EscCaluru: React.FC<E> = ({t, d, c}) => {
  const tCa = c('Caluru'), tPa = c('paso'), tRe = c('receta'), tCo = c('cocinar'), tDu = c('dudas');
  if (t < tCo - 0.05) {
    const p2 = t >= tPa;
    const q = easeOut(prog(t, tPa - 0.05, tPa + 0.2));
    return (
      <g>
        <LuzDefs /><MisDefs />
        <Cam z={lerp(1.0, 1.05, ease(prog(t, 0, tCo)))} fx={540} fy={1000}>
          <Noche t={t} calido={1} mesa={1380} />
          <circle cx={540} cy={1000} r={620} fill="url(#kwHalo)" opacity={0.35 + golpe(t, tCa, 0.6) * 0.4} />
          <Movil id="kwC" x={540} y={1000} s={0.72} sub="Modo cocina" brillo={golpe(t, tCa, 0.6)}>
            <g transform="translate(-300 -350)"><rect width={230} height={60} rx={30} fill="#2F9468" /><Txt x={115} y={42} s={42} c="#fff">{p2 ? 'Paso 2' : 'Paso 1'}</Txt></g>
            <g transform={`translate(${p2 ? (1 - q) * 300 : 0} 0)`} opacity={p2 ? q : 1}>
              <Txt x={-300} y={-200} s={56} c={TIN} a="start">{p2 ? 'Córtalo en' : 'Lava el kiwi'}</Txt>
              <Txt x={-300} y={-136} s={56} c={TIN} a="start">{p2 ? 'rodajas' : 'y frótalo'}</Txt>
              {p2 ? (
                <g transform="translate(0 110)">{[-150, 0, 150].map((xx, i) => <g key={i} transform={`translate(${xx} 0) scale(0.32)`}><ellipse rx={202} ry={188} fill="#6E4824" /><ellipse rx={188} ry={174} fill="url(#kwPulpaV)" />{Array.from({length: 20}, (_, j) => <circle key={j} cx={Math.cos(j * 0.314) * 84} cy={Math.sin(j * 0.314) * 80} r={8} fill="#1A140A" />)}<ellipse rx={54} ry={40} fill="#FFFDF0" /></g>)}</g>
              ) : (
                <Kiwi t={t} id="cK" x={0} y={110} s={0.5} pelo={0.3} boca="feliz" mx={0} />
              )}
            </g>
            {['Lavar', 'Cortar', 'Probar'].map((s, i) => { const hecho = (i === 0 && p2) || (i === 1 && t > tRe + 0.2); return <g key={i} transform={`translate(${-230 + i * 230} 420)`}><circle r={44} fill={hecho ? '#3BB56A' : '#E6E1D2'} />{hecho ? <path d="M-18 2 L-4 16 L20 -12" stroke="#fff" strokeWidth={10} fill="none" strokeLinecap="round" /> : null}<Txt x={0} y={96} s={42} c={TIN}>{s}</Txt></g>; })}
          </Movil>
          <Kiwi t={t} id="c1" x={150} y={1410} s={0.42} r={14} boca="risa" mx={0.9} my={-0.6} brazos={0.6} />
          <Pimiento t={t} x={940} y={1410} s={0.34} r={-10} boca="feliz" mx={-0.9} my={-0.6} />
          <Brillo x={300} y={600} k={prog(t, tCa, tCa + 0.5)} s={1.2} c="#9AF0B8" />
        </Cam>
        <Vin />
      </g>
    );
  }
  const rompe = prog(t, tDu - 0.1, tDu + 0.25);
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={lerp(1.06, 1.0, ease(prog(t, tCo, d)))} fx={540} fy={1060}>
        <Noche t={t + 4} calido={1} mesa={1300} />
        <Persona t={t} x={500} y={940} s={0.92} r={Math.sin(t * 2) * 2} trapo boca={t < tDu ? 'feliz' : 'risa'} cejas={1} mx={0.6} my={0.5} />
        {[[230, 660], [520, 620], [800, 660]].map(([xx, yy], i) => <Burbuja key={i} x={xx} y={yy} k={1} texto="?" s={1.0} rompe={rompe} c="#E6E8F4" />)}
        {rompe > 0 ? [[230, 660], [520, 620], [800, 660]].map(([xx, yy], i) => <Brillo key={i} x={xx} y={yy} k={rompe} s={0.9} c="#FFE9A8" />) : null}
        <g transform="translate(830 1170) rotate(-8)"><Movil id="kwC2" x={0} y={0} s={0.26} sub="Modo cocina"><Txt x={0} y={0} s={90} c={TIN}>Paso 2</Txt></Movil></g>
        <Kiwi t={t} id="c2" x={170} y={1380} s={0.38} boca="risa" mx={0.6} my={-0.6} />
        <Manzana t={t} x={400} y={1400} s={0.36} boca="feliz" mx={0.4} my={-0.6} />
        <Pimiento t={t} x={620} y={1395} s={0.36} boca="feliz" mx={-0.3} my={-0.6} />
        {[[170, 1220], [400, 1250], [620, 1240]].map(([xx, yy], i) => <Visto key={i} x={xx} y={yy} k={prog(t, tCo + 0.1 + i * 0.15, tCo + 0.35 + i * 0.15)} s={0.7} />)}
        <Vaho t={t} x={560} y={830} w={60} n={3} alto={140} o={0.5 * prog(t, tDu, tDu + 0.2)} />
      </Cam>
      <Vin />
    </g>
  );
};

// e14 · «Si tienes iPhone, comenta APP y te envío Caluru.»
const EscCTA: React.FC<E> = ({t, d, c}) => {
  const tIp = c('iPhone'), tAp = c('APP'), tEn = c('envío'), tCa = c('Caluru');
  const z = t < d - 0.5 ? lerp(1.0, 1.06, ease(prog(t, 0, d - 0.5))) : lerp(1.06, 1.0, ease(prog(t, d - 0.5, d)));
  const salta = golpe(t, tAp, 0.35);
  return (
    <g>
      <LuzDefs /><MisDefs />
      <Cam z={z} fx={540} fy={1040}>
        <Mercado t={t + 6} luz={prog(t, tCa, tCa + 0.5)} />
        {/* confeti */}
        {Array.from({length: 26}, (_, i) => { const y = 460 + (((rnd(i, 41) * 1100 + t * (160 + rnd(i, 42) * 120)) % 1100)); return <rect key={i} x={rnd(i, 43) * 1080 + Math.sin(t * 3 + i) * 20} y={y} width={16} height={26} rx={4} fill={[VERDE, SOL, CORAL, '#FFFFFF'][i % 4]} transform={`rotate(${t * 200 + i * 40} ${rnd(i, 43) * 1080} ${y})`} opacity={0.8} />; })}
        {/* globo de comentario con APP */}
        <g transform={`translate(540 ${800 - salta * 40}) rotate(${golpe(t, tIp, 0.5) * -4}) scale(${back(prog(t, 0, 0.2)) * (1 + salta * 0.08)})`}>
          <rect x={-380} y={-170} width={760} height={340} rx={70} fill="#fff" filter="url(#vDuro)" />
          <path d="M-200 160 L-240 260 L-110 168 Z" fill="#fff" />
          <circle cx={-250} cy={0} r={90} fill="#E8F4D0" />
          <Kiwi t={t} id="aK" x={-250} y={10} s={0.36} boca="risa" mx={0.6} sombra={false} />
          <Txt x={110} y={60} s={190} c="#2F9468">APP</Txt>
          {t > tAp ? <g transform={`translate(330 -150) scale(${back(prog(t, tAp, tAp + 0.25))})`}><path d="M0 30 C-60 -10 -40 -60 0 -30 C40 -60 60 -10 0 30 Z" fill={CORAL} /></g> : null}
        </g>
        <Kiwi t={t} id="a1" x={170} y={1260} s={0.6} r={8} boca="risa" mx={0.6} my={-0.5} brazos={0.3} brazos2={t > tEn ? 0.8 + 0.2 * Math.sin(t * 14) : 0.5} />
        <Kiwi t={t + 1} id="a2" x={900} y={1260} s={0.6} r={-8} dorado boca="risa" mx={-0.6} my={-0.5} brazos={t > tEn ? 0.8 + 0.2 * Math.sin(t * 14 + 1) : 0.5} brazos2={0.3} />
        <TarjetaCaluru t={t} t0={tEn} x={540} y={1210} desde="abajo" s={0.95} />
        <Brillo x={330} y={1150} k={prog(t, tCa, tCa + 0.5)} s={1.1} c="#9AF0B8" />
      </Cam>
      <Vin />
    </g>
  );
};

export const tramos: Tramo[] = [
  {de: 0, a: 0, C: EscGancho},
  {de: 1, a: 1, C: EscPromesa},
  {de: 2, a: 2, C: EscSeCome},
  {de: 3, a: 3, C: EscFibra},
  {de: 4, a: 4, C: EscPara},
  {de: 5, a: 5, C: EscEstudio},
  {de: 6, a: 7, C: EscPelos},
  {de: 8, a: 8, C: EscMadura},
  {de: 9, a: 9, C: EscMedico},
  {de: 10, a: 10, C: EscRodajas},
  {de: 11, a: 11, C: EscEnvia},
  {de: 12, a: 12, C: EscDudas},
  {de: 13, a: 13, C: EscCaluru},
  {de: 14, a: 14, C: EscCTA},
];
