import React from 'react';
import {AbsoluteFill, Audio, Composition, Img, Sequence, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {Calu} from './Calu';
import {Escenario} from './Escenas';
import {Acciones, accionDe, objetosDe, planoDeAccion} from './Acciones';
import {Chispas} from './Chispas';
import {LUGARES, Lugar, R} from './Lugar';
import {C, FPS, fontFamily, H, TEMAS, W} from './tema';
import type {Escena, Guion, Palabra} from './tipos';
import ejemplo from './ejemplo.json';
import {Cine} from './cine/Cine';
import lata from './cine/datos/viaje-lata-refresco.json';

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
          <span key={i} style={{display: 'inline-block', transform: `scale(${activa ? 1 + 0.16 * Math.max(0, 1 - (t - p.inicio) / 0.16) : 1})`, fontFamily, fontWeight: 800, fontSize: 70, lineHeight: 1, padding: '12px 14px 8px', borderRadius: 24, background: activa ? C.ambar : 'transparent', color: activa ? C.tinta : tema.texto, textShadow: activa ? 'none' : `0 0 14px ${tema.fondo}, 0 0 6px ${tema.fondo}, 0 3px 0 ${tema.fondo}`, whiteSpace: 'nowrap'}}>
            {p.palabra.replace(/[.,;:]+$/, '')}
          </span>
        );
      })}
    </div>
  );
};

type Plano = 'centro' | 'izq' | 'mini' | 'fuera';
const PLANOS: Record<Plano, {l: number; t: number; w: number}> = {centro: {l: 280, t: 1000, w: 520}, izq: {l: 30, t: 1090, w: 430}, mini: {l: 50, t: 1235, w: 310}, fuera: {l: 280, t: 1980, w: 520}};
const HUECOS: Record<Plano, number[]> = {centro: [140, 940], izq: [590, 780, 960], mini: [480, 690, 900], fuera: [150, 400, 680, 930]};
const PLANO_TIPO: Record<string, Plano> = {hook: 'centro', dato: 'izq', versus: 'mini', lista: 'mini', frase: 'centro', puente: 'izq', cta: 'centro'};
const hash = (s: string) => [...s].reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, 7);
const lugarDe = (g: Guion, i: number): string => {
  const e = g.escenas[i];
  return e.lugar && TEMAS[e.lugar] ? e.lugar : LUGARES[(hash(g.id) + i) % LUGARES.length];
};
const planoDe = (e: Escena): Plano => (planoDeAccion(accionDe(e), e.plano) as Plano | null) ?? (e.plano && PLANOS[e.plano] ? e.plano : PLANO_TIPO[e.tipo] ?? 'centro');
// Objetos que ya salieron: se van quedando sobre la encimera junto a Calu (los más recientes)
const visibles = (g: Guion, idx: number): string[] => {
  const pila: string[] = [];
  for (let j = 0; j <= idx; j++) for (const o of objetosDe(g.escenas[j])) { const k = pila.indexOf(o); if (k >= 0) pila.splice(k, 1); pila.push(o); }
  return pila.slice(-HUECOS[planoDe(g.escenas[idx])].length);
};

const Encimera: React.FC<{g: Guion; idx: number; local: number}> = ({g, idx, local}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const k = spring({frame: local - 2, fps, config: {damping: 13, stiffness: 110}});
  const act = visibles(g, idx), ant = idx > 0 ? visibles(g, idx - 1) : [];
  const hAct = HUECOS[planoDe(g.escenas[idx])], hAnt = idx > 0 ? HUECOS[planoDe(g.escenas[idx - 1])] : [];
  return (
    <>
      {act.map((o, i) => {
        const j = ant.indexOf(o), nuevo = j < 0;
        const x = interpolate(k, [0, 1], [nuevo ? hAct[i] : hAnt[j], hAct[i]]);
        const pop = nuevo ? spring({frame: local - 5 - i * 4, fps, config: {damping: 8, stiffness: 140}}) : 1;
        const salto = nuevo ? 0 : -Math.sin(Math.min(1, Math.max(0, k)) * Math.PI) * 46;
        return (
          <div key={o} style={{position: 'absolute', left: x - 85, top: 1548 - 170 + salto, width: 170, height: 170, transformOrigin: '50% 100%', transform: `scale(${pop}) rotate(${Math.sin((frame + i * 37) / 17) * 5}deg)`, filter: 'drop-shadow(0 10px 8px rgba(0,0,0,0.22))'}}>
            <Img src={staticFile(`emoji/${o}.svg`)} style={{width: '100%', height: '100%'}} />
          </div>
        );
      })}
    </>
  );
};

// Barrido de color que tapa cada cambio de escena
const Barrido: React.FC<{g: Guion}> = ({g}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const col = [C.ambar, C.bosque, C.coral];
  return (
    <>
      {g.escenas.map((e, i) => {
        if (!i) return null;
        const p = (frame - Math.round(e.inicio * fps) + 6) / 12;
        if (p <= 0 || p >= 1.25) return null;
        const d = i % 2 ? 1 : -1;
        const banda = (q: number, c: string, key: string) => (q <= 0 || q >= 1 ? null : <div key={key} style={{position: 'absolute', left: -210, top: -100, width: 1500, height: 2120, background: c, transform: `translateX(${interpolate(q, [0, 1], [-1950 * d, 1950 * d])}px) skewX(-10deg)`}} />);
        return <React.Fragment key={i}>{banda(p, col[i % 3], 'a')}{banda(p - 0.22, col[(i + 1) % 3], 'b')}</React.Fragment>;
      })}
    </>
  );
};

const Confeti: React.FC<{local: number}> = ({local}) => (
  <>
    {Array.from({length: 30}, (_, i) => {
      const y = (local - R(i, 2) * 24) * (10 + R(i, 3) * 9) - 120;
      if (y < -100 || y > 1560) return null;
      return <div key={i} style={{position: 'absolute', left: R(i) * W + Math.sin(local / 9 + i) * 30, top: y, width: 26, height: 14, borderRadius: 4, background: [C.ambar, C.coral, C.bosque, '#fff'][i % 4], transform: `rotate(${local * (5 + R(i, 4) * 9)}deg)`}} />;
    })}
  </>
);

export const Reel: React.FC<Guion> = (g) => {
  const frame = useCurrentFrame();
  const {fps, durationInFrames} = useVideoConfig();
  const t = frame / fps;
  let idx = g.escenas.findIndex((e) => t >= e.inicio && t < e.fin);
  if (idx < 0) idx = g.escenas.length - 1;
  const esc = g.escenas[idx];
  const ini = Math.round(esc.inicio * fps), local = frame - ini;
  const durF = Math.max(1, Math.round((esc.fin - esc.inicio) * fps));
  const lugar = lugarDe(g, idx);
  // boca sincronizada con las sílabas de cada palabra y suavizada (sin tirones entre palabras)
  const bocaEn = (tt: number) => {
    const p = g.palabras.find((w) => tt >= w.inicio && tt <= w.fin);
    if (!p) return g.palabras.some((w) => w.inicio > tt && w.inicio - tt < 0.14) && g.palabras.some((w) => w.fin < tt && tt - w.fin < 0.14) ? 0.22 : 0;
    const sil = Math.max(1, Math.round(p.palabra.replace(/[^a-záéíóúñü]/gi, '').length / 3));
    return 0.3 + 0.7 * Math.abs(Math.sin((Math.PI * sil * (tt - p.inicio)) / Math.max(0.06, p.fin - p.inicio)));
  };
  const boca = (bocaEn(t - 1 / fps) + 2 * bocaEn(t) + bocaEn(t + 1 / fps)) / 4;
  let energia = 0;
  for (let q = -9; q <= 9; q += 3) energia += g.palabras.some((w) => t + q / fps >= w.inicio - 0.05 && t + q / fps <= w.fin + 0.05) ? 1 / 7 : 0;
  // cámara: golpe de zoom al entrar + acercamiento lento + paneo alterno
  const golpe = spring({frame: local, fps, config: {damping: 15, stiffness: 120}});
  const pulso = local >= 38 ? Math.exp(-(local % 38) / 5) * 0.04 : 0;
  const zoom = interpolate(golpe, [0, 1], [idx === 0 ? 1.35 : 1.12, 1]) * (1 + 0.045 * (local / durF)) + pulso;
  const temblor = idx === 0 && frame < 9 ? (R(frame, 9) - 0.5) * 26 * (1 - frame / 9) : 0;
  const pan = (idx % 2 ? 1 : -1) * interpolate(local, [0, durF], [-14, 14]);
  // Calu cambia de sitio y de tamaño en cada plano, con un saltito
  const a = PLANOS[idx > 0 ? planoDe(g.escenas[idx - 1]) : planoDe(esc)], b = PLANOS[planoDe(esc)];
  const k = spring({frame: local - 1, fps, config: {damping: 14, stiffness: 120}});
  const cw = interpolate(k, [0, 1], [a.w, b.w]);
  const caja = {l: interpolate(k, [0, 1], [a.l, b.l]), t: interpolate(k, [0, 1], [a.t, b.t]), w: cw};
  const salto = local < 12 && idx > 0 ? -Math.sin((local / 12) * Math.PI) * 44 : 0;
  return (
    <AbsoluteFill style={{overflow: 'hidden'}}>
      <Lugar lugar={lugar} pan={pan * 2.2} />
      <div style={{position: 'absolute', inset: 0, transformOrigin: '50% 42%', transform: `scale(${zoom}) translate(${pan + temblor}px, ${temblor * 0.6}px) rotate(${pulso * 9 * (idx % 2 ? 1 : -1)}deg)`}}>
        <Acciones escena={esc} local={local} durF={durF} calu={caja} capa="detras" />
        {g.escenas.map((e, i) => (
          <Sequence key={i} from={Math.round(e.inicio * fps)} durationInFrames={Math.max(1, Math.round((e.fin - e.inicio) * fps))} layout="none">
            <Escenario escena={e} fondo={lugarDe(g, i)} />
          </Sequence>
        ))}
        <Encimera g={g} idx={idx} local={local} />
        <div style={{position: 'absolute', left: caja.l, top: caja.t + salto, width: cw, height: (cw * 1100) / 620}}>
          <Calu expresion={esc.calu ?? 'neutral'} boca={boca} energia={energia} cambio={ini} />
        </div>
        <Acciones escena={esc} local={local} durF={durF} calu={caja} capa="delante" />
        {esc.tipo === 'cta' ? <Confeti local={local} /> : null}
      </div>
      <Barrido g={g} />
      <Chispas palabras={g.palabras} />
      {frame < 7 ? <AbsoluteFill style={{background: '#fff', opacity: 0.85 * (1 - frame / 7)}} /> : null}
      <Subtitulos palabras={g.palabras} fondo={lugar} />
      <div style={{position: 'absolute', left: 0, top: 0, height: 12, width: (W * frame) / durationInFrames, background: C.ambar}} />
      {g.audio ? <Audio src={staticFile(g.audio)} /> : null}
    </AbsoluteFill>
  );
};

export const Root: React.FC = () => (
  <>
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
    <Composition
      id="Cine"
      component={Cine as unknown as React.FC<Record<string, unknown>>}
      width={W}
      height={H}
      fps={FPS}
      durationInFrames={300}
      defaultProps={lata as unknown as Record<string, unknown>}
      calculateMetadata={({props}) => ({durationInFrames: Math.max(30, Math.ceil(((props as unknown as {duracion: number}).duracion ?? 10) * FPS))})}
    />
  </>
);
