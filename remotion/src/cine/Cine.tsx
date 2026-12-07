import React from 'react';
import {AbsoluteFill, Audio, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {fontFamily} from '../tema';
import type {Palabra} from '../tipos';
import {Defs, K} from './base';
import {REELS} from './reels';

export type Viaje = {id: string; audio: string; duracion: number; palabras: Palabra[]; escenas: {inicio: number; fin: number; voz: string}[]};

// Subtítulos arriba (la imagen es la protagonista): 1-3 palabras, la activa en pastilla ámbar
const Subs: React.FC<{palabras: Palabra[]}> = ({palabras}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  const grupos = React.useMemo(() => {
    const g: Palabra[][] = [];
    let act: Palabra[] = [];
    for (const p of palabras) {
      const largo = act.reduce((s, x) => s + x.palabra.length + 1, 0) + p.palabra.length;
      const pausa = act.length ? p.inicio - act[act.length - 1].fin > 0.35 : false;
      if (act.length && (act.length >= 3 || largo > 20 || pausa)) { g.push(act); act = []; }
      act.push(p);
      if (/[.!?…:,]$/.test(p.palabra)) { g.push(act); act = []; }
    }
    if (act.length) g.push(act);
    return g;
  }, [palabras]);
  const gi = grupos.findIndex((g, i) => t >= g[0].inicio - 0.05 && t < (grupos[i + 1]?.[0].inicio ?? g[g.length - 1].fin + 0.6) - 0.05);
  if (gi < 0) return null;
  const g = grupos[gi];
  const ent = Math.min(1, 0.86 + Math.max(0, t - g[0].inicio + 0.05) * 1.6);
  return (
    <div style={{position: 'absolute', left: 30, width: 1020, top: 262, height: 120, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 0, transform: `scale(${ent})`}}>
      {g.map((p, i) => {
        const activa = t >= p.inicio - 0.03 && t < (g[i + 1]?.inicio ?? p.fin + 0.3);
        return (
          <span key={i} style={{display: 'inline-block', transform: `scale(${activa ? 1 + 0.14 * Math.max(0, 1 - (t - p.inicio) / 0.16) : 1})`, fontFamily, fontWeight: 800, fontSize: 66, lineHeight: 1, padding: '12px 13px 8px', borderRadius: 22, background: activa ? K.ambar : 'transparent', color: activa ? K.linea : '#fff', textShadow: activa ? 'none' : '0 4px 0 rgba(0,0,0,0.55), 0 0 18px rgba(0,0,0,0.75)', whiteSpace: 'nowrap'}}>
            {p.palabra.replace(/[.,;:]+$/, '')}
          </span>
        );
      })}
    </div>
  );
};

const limpia = (s: string) => s.toLowerCase().replace(/[^a-záéíóúñü]/g, '');

export const Cine: React.FC<Viaje> = (v) => {
  const TRAMOS = REELS[v.id];
  if (!TRAMOS) throw new Error(`No hay escenas para el reel «${v.id}» en src/cine/reels/`);
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const T = frame / fps;
  let i = TRAMOS.findIndex((x) => T >= v.escenas[x.de].inicio && T < v.escenas[x.a].fin);
  if (i < 0) i = TRAMOS.length - 1;
  const tr = TRAMOS[i], ini = v.escenas[tr.de].inicio, fin = v.escenas[tr.a].fin;
  const c = (palabra: string, n = 0) => {
    const w = v.palabras.filter((p) => p.inicio >= ini - 0.01 && p.inicio < fin && limpia(p.palabra).startsWith(limpia(palabra)))[n];
    return (w ? w.inicio : fin) - ini;
  };
  const t = T - ini;
  return (
    <AbsoluteFill style={{background: '#04130D', overflow: 'hidden'}}>
      <svg viewBox="0 0 1080 1920" width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
        <Defs />
        <tr.C t={t} d={fin - ini} c={c} f={frame} />
        {i > 0 && t < 0.14 ? <rect width={1080} height={1920} fill="#fff" opacity={0.3 * (1 - t / 0.14)} /> : null}
      </svg>
      <Subs palabras={v.palabras} />
      {v.audio ? <Audio src={staticFile(v.audio)} /> : null}
    </AbsoluteFill>
  );
};
