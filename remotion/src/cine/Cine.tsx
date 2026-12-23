import React from 'react';
import {AbsoluteFill, Audio, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import type {Palabra} from '../tipos';
import {Defs} from './base';
import {AcabadoDefs, AcabadoEncima, ACABADOS, ArteCtx, Subs, Transicion, TRANSICIONES, ctxDe, filtroEscena, salto, vibra} from './arte';
import type {Arte} from './arte';
import {REELS} from './reels';

export type Viaje = {id: string; audio: string; duracion: number; palabras: Palabra[]; escenas: {inicio: number; fin: number; voz: string}[]; arte?: Arte};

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
  const acabado = ACABADOS.includes(v.arte?.acabado ?? '') ? (v.arte?.acabado as string) : 'limpio';
  const trans = TRANSICIONES.includes(v.arte?.transicion ?? '') ? (v.arte?.transicion as string) : 'flash';
  const ctx = ctxDe(v.arte);
  const z = salto(trans, t, i === 0);
  return (
    <AbsoluteFill style={{background: '#04130D', overflow: 'hidden'}}>
      <ArteCtx.Provider value={ctx}>
        <svg viewBox="0 0 1080 1920" width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
          <Defs />
          <AcabadoDefs acabado={acabado} frame={frame} />
          <g filter={filtroEscena(acabado)} transform={[vibra(acabado, frame), z !== 1 ? `translate(540 960) scale(${z}) translate(-540 -960)` : undefined].filter(Boolean).join(' ') || undefined}>
            <tr.C t={t} d={fin - ini} c={c} f={frame} />
          </g>
          <AcabadoEncima acabado={acabado} />
          <Transicion tipo={trans} desde={t} hasta={i === TRAMOS.length - 1 ? 9 : fin - T} acento={ctx.acento} primera={i === 0} />
        </svg>
      </ArteCtx.Provider>
      {v.arte?.subs === 'mathias' ? <div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 500, background: 'linear-gradient(180deg, rgba(38,16,8,0.86) 0%, rgba(38,16,8,0.8) 45%, rgba(38,16,8,0.62) 68%, rgba(38,16,8,0.22) 88%, rgba(38,16,8,0) 100%)'}} /> : null}
      <Subs palabras={v.palabras} arte={v.arte} />
      {v.audio ? <Audio src={staticFile(v.audio)} /> : null}
    </AbsoluteFill>
  );
};
