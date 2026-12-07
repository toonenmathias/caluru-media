import React from 'react';
import {AbsoluteFill, Audio, Composition, Sequence, interpolate, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {Calu} from './Calu';
import {Escenario} from './Escenas';
import {C, FPS, fontFamily, H, TEMAS, W} from './tema';
import type {Guion, Palabra} from './tipos';
import ejemplo from './ejemplo.json';

const Fondo: React.FC<{fondo: string}> = ({fondo}) => {
  const t = TEMAS[fondo] ?? TEMAS.crema;
  const frame = useCurrentFrame();
  const d = (frame * 0.25) % 120;
  return (
    <AbsoluteFill style={{background: t.fondo}}>
      <svg width={W} height={H} style={{position: 'absolute'}}>
        <defs>
          <pattern id="azulejo" width="120" height="120" patternUnits="userSpaceOnUse" patternTransform={`translate(${-d} ${-d * 0.5})`}>
            <rect width="120" height="120" fill={t.pared} />
            <path d="M0 0H120M0 0V120" stroke={t.linea} strokeWidth="5" />
          </pattern>
        </defs>
        <rect width={W} height={1560} fill="url(#azulejo)" />
        <rect y={1540} width={W} height={380} fill={t.encimera} />
        <rect y={1540} width={W} height={16} fill="rgba(0,0,0,0.10)" />
      </svg>
    </AbsoluteFill>
  );
};

// Subtítulos: grupos de 1-3 palabras; la palabra activa va en pastilla ámbar.
const Subtitulos: React.FC<{palabras: Palabra[]; fondo: string}> = ({palabras, fondo}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  const grupos = React.useMemo(() => {
    const g: Palabra[][] = [];
    let act: Palabra[] = [];
    for (const p of palabras) {
      const largo = act.reduce((s, x) => s + x.palabra.length + 1, 0) + p.palabra.length;
      const pausa = act.length ? p.inicio - act[act.length - 1].fin > 0.35 : false;
      if (act.length && (act.length >= 3 || largo > 18 || pausa)) { g.push(act); act = []; }
      act.push(p);
      if (/[.!?…:]$/.test(p.palabra)) { g.push(act); act = []; }
    }
    if (act.length) g.push(act);
    return g;
  }, [palabras]);
  const gi = grupos.findIndex((g, i) => t >= g[0].inicio - 0.05 && t < (grupos[i + 1]?.[0].inicio ?? g[g.length - 1].fin + 0.6) - 0.05);
  if (gi < 0) return null;
  const g = grupos[gi];
  const tema = TEMAS[fondo] ?? TEMAS.crema;
  const ent = interpolate(t - g[0].inicio, [-0.05, 0.08], [0.85, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  return (
    <div style={{position: 'absolute', left: 40, width: W - 80, top: 905, height: 130, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 2, transform: `scale(${ent})`}}>
      {g.map((p, i) => {
        const activa = t >= p.inicio - 0.03 && t < (g[i + 1]?.inicio ?? p.fin + 0.3);
        return (
          <span key={i} style={{fontFamily, fontWeight: 800, fontSize: 70, lineHeight: 1, padding: '12px 14px 8px', borderRadius: 24, background: activa ? C.ambar : 'transparent', color: activa ? C.tinta : tema.texto, textShadow: activa ? 'none' : `0 3px 0 ${tema.fondo}`, whiteSpace: 'nowrap'}}>
            {p.palabra.replace(/[.,;:]+$/, '')}
          </span>
        );
      })}
    </div>
  );
};

export const Reel: React.FC<Guion> = (g) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  let idx = g.escenas.findIndex((e) => t >= e.inicio && t < e.fin);
  if (idx < 0) idx = g.escenas.length - 1;
  const esc = g.escenas[idx];
  const hablando = g.palabras.some((p) => t >= p.inicio - 0.02 && t <= p.fin + 0.04);
  return (
    <AbsoluteFill>
      <Fondo fondo={g.fondo} />
      {g.escenas.map((e, i) => (
        <Sequence key={i} from={Math.round(e.inicio * fps)} durationInFrames={Math.max(1, Math.round((e.fin - e.inicio) * fps))} layout="none">
          <Escenario escena={e} fondo={g.fondo} />
        </Sequence>
      ))}
      <Subtitulos palabras={g.palabras} fondo={g.fondo} />
      <div style={{position: 'absolute', left: (W - 520) / 2, top: 1000, width: 520, height: 923}}>
        <Calu expresion={esc.calu ?? 'neutral'} hablando={hablando} cambio={Math.round(esc.inicio * fps)} />
      </div>
      {g.audio ? <Audio src={staticFile(g.audio)} /> : null}
    </AbsoluteFill>
  );
};

export const Root: React.FC = () => (
  <Composition
    id="Reel"
    component={Reel as unknown as React.FC<Record<string, unknown>>}
    width={W}
    height={H}
    fps={FPS}
    durationInFrames={300}
    defaultProps={ejemplo as unknown as Record<string, unknown>}
    calculateMetadata={({props}) => ({durationInFrames: Math.max(30, Math.ceil(((props as unknown as Guion).duracion ?? 10) * FPS))})}
  />
);
