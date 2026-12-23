import {loadFont as fFigtree} from '@remotion/google-fonts/Figtree';
import React from 'react';
import {useCurrentFrame, useVideoConfig} from 'remotion';
import {loadFont as fAnton} from '@remotion/google-fonts/Anton';
import {loadFont as fMarker} from '@remotion/google-fonts/PermanentMarker';
import {loadFont as fBangers} from '@remotion/google-fonts/Bangers';
import {loadFont as fMono} from '@remotion/google-fonts/SpaceMono';
import {loadFont as fSerif} from '@remotion/google-fonts/DMSerifDisplay';
import {loadFont as fLilita} from '@remotion/google-fonts/LilitaOne';
import {loadFont as fElite} from '@remotion/google-fonts/SpecialElite';
import {fontFamily as poppins} from '../tema';
import type {Palabra} from '../tipos';
import {ArteCtx, rnd} from './base';

// Dirección de arte por vídeo: cada reel elige subtítulos, tipografía, acabado y transición (guion.json → "arte").
// Así dos reels seguidos no se parecen aunque los dibuje el mismo agente.
export type Arte = {subs?: string; fuente?: string; acabado?: string; acento?: string; transicion?: string};

const L = ['latin', 'latin-ext'] as const;
const carga = (f: (s?: 'normal', o?: Record<string, unknown>) => {fontFamily: string}, o: Record<string, unknown> = {}) => {
  try { return f('normal', {subsets: [...L], ...o}).fontFamily; } catch { return f().fontFamily; }
};
const anton = carga(fAnton as never), marker = carga(fMarker as never, {subsets: ['latin']}), bangers = carga(fBangers as never), mono = carga(fMono as never, {weights: ['700']}),
  serif = carga(fSerif as never), lilita = carga(fLilita as never), elite = carga(fElite as never, {subsets: ['latin']});

// Tipografía del texto dibujado dentro de las escenas (<Txt>, chips, cifras)
export const FUENTES: Record<string, {fuente: string; peso?: number}> = {
  poppins: {fuente: poppins},
  anton: {fuente: anton, peso: 400},
  marker: {fuente: marker, peso: 400},
  bangers: {fuente: bangers, peso: 400},
  mono: {fuente: mono, peso: 700},
  serif: {fuente: serif, peso: 400},
  lilita: {fuente: lilita, peso: 400},
};
// Contorno oscuro macizo para las palabras blancas del subtítulo clásico: se leen igual sobre fondo claro que oscuro.
const BORDE_SUB = [[5,0],[-5,0],[0,5],[0,-5],[4,4],[-4,4],[4,-4],[-4,-4],[5,2],[-5,2],[5,-2],[-5,-2],[2,5],[-2,5],[2,-5],[-2,-5]].map(([x, y]) => `${x}px ${y}px 0 #16211B`).join(', ') + ', 0 9px 0 rgba(22,33,27,0.35)';
export const SUBS = ['mathias', 'pastilla', 'recorte', 'rotulador', 'golpe', 'dymo', 'comic'];
export const ACABADOS = ['limpio', 'papel', 'riso', 'grano'];
export const TRANSICIONES = ['flash', 'cortina', 'salto', 'ninguna'];

export const ctxDe = (a?: Arte) => {
  const f = FUENTES[a?.fuente ?? 'poppins'] ?? FUENTES.poppins;
  return {fuente: f.fuente, peso: f.peso, acento: a?.acento || '#F2B544'};
};
export {ArteCtx};

const figtree = fFigtree('normal', {weights: ['500', '800'], subsets: ['latin', 'latin-ext']}).fontFamily;
// ───────── Subtítulos ─────────
const INK = '#141414';
const sinPunto = (s: string) => s.replace(/[.,;:]+$/, '');
const agrupa = (palabras: Palabra[], max: number, largoMax: number) => {
  const g: Palabra[][] = [];
  let act: Palabra[] = [];
  for (const p of palabras) {
    const largo = act.reduce((s, x) => s + x.palabra.length + 1, 0) + p.palabra.length;
    const pausa = act.length ? p.inicio - act[act.length - 1].fin > 0.35 : false;
    if (act.length && (act.length >= max || largo > largoMax || pausa)) { g.push(act); act = []; }
    act.push(p);
    if (/[.!?…:,]$/.test(p.palabra)) { g.push(act); act = []; }
  }
  if (act.length) g.push(act);
  return g;
};
const caja: React.CSSProperties = {position: 'absolute', left: 30, width: 1020, top: 250, height: 144, display: 'flex', justifyContent: 'center', alignItems: 'center'};
const borde = (px: number, c = INK): React.CSSProperties => ({WebkitTextStroke: `${px}px ${c}`, paintOrder: 'stroke fill'} as React.CSSProperties);

export const Subs: React.FC<{palabras: Palabra[]; arte?: Arte}> = ({palabras, arte}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  const estilo = SUBS.includes(arte?.subs ?? '') ? (arte?.subs as string) : 'pastilla';
  const acento = arte?.acento || '#F2B544';
  const grupos = React.useMemo(() => agrupa(palabras, estilo === 'mathias' ? 4 : estilo === 'golpe' ? 1 : 3, estilo === 'mathias' ? 20 : estilo === 'dymo' ? 15 : estilo === 'rotulador' ? 15 : estilo === 'recorte' ? 17 : 19), [palabras, estilo]);
  const gi = grupos.findIndex((g, i) => t >= g[0].inicio - 0.05 && t < (grupos[i + 1]?.[0].inicio ?? g[g.length - 1].fin + 0.6) - 0.05);
  if (gi < 0) return null;
  const g = grupos[gi];
  const tg = Math.max(0, t - g[0].inicio + 0.05);
  const ent = Math.min(1, 0.86 + tg * 1.6);
  const activa = (i: number) => t >= g[i].inicio - 0.03 && t < (g[i + 1]?.inicio ?? g[i].fin + 0.3);
  const pop = (p: Palabra, k = 0.14, dur = 0.16) => 1 + k * Math.max(0, 1 - (t - p.inicio) / dur);

  if (estilo === 'mathias') {
    // Estilo fijo desde el 22-dic: arriba a la izquierda, sin caja ni borde; la palabra que suena en blanco y negrita, las ya dichas en gris
    return (
      <div style={{position: 'absolute', left: 58, top: 268, width: 1000, display: 'flex', gap: 25, alignItems: 'baseline', fontFamily: figtree, fontSize: 98, lineHeight: 1.15, letterSpacing: -1, whiteSpace: 'nowrap'}}>
        {g.map((p, i) => {
          if (t < p.inicio - 0.05) return null;
          const a = i === g.length - 1 || t < g[i + 1].inicio - 0.05, k = Math.min(1, (t - p.inicio + 0.05) / 0.12);
          return <span key={i} style={{fontWeight: a ? 800 : 500, color: a ? '#FFFFFF' : 'rgba(236,226,218,0.62)', opacity: 0.3 + 0.7 * k, transform: `translateY(${(1 - k) * 14}px)`, display: 'inline-block'}}>{p.palabra.replace(/[.,;:]+$/, '')}</span>;
        })}
      </div>
    );
  }
  if (estilo === 'golpe') {
    // Una palabra cada vez, enorme: tipografía cinética
    const p = g[0], txt = sinPunto(p.palabra).toUpperCase();
    const clave = txt.length >= 7 || /\d/.test(txt);
    const size = Math.min(150, 980 / (Math.max(3, txt.length) * 0.5));
    const k = Math.max(0, 1 - tg / 0.11);
    return (
      <div style={caja}>
        <span style={{display: 'inline-block', fontFamily: anton, fontSize: size, lineHeight: 1, letterSpacing: 2, color: clave ? acento : '#fff', ...borde(16), textShadow: '0 10px 0 rgba(0,0,0,0.45)', transform: `scale(${1 + 0.55 * k}) rotate(${(gi % 2 ? 2.5 : -2.5) * (1 - k * 0.4)}deg)`}}>{txt}</span>
      </div>
    );
  }
  if (estilo === 'dymo') {
    // Cinta de rotuladora: letras en relieve que se van «imprimiendo»
    const chars = g.reduce((s, x) => s + x.palabra.length + 1, 0);
    const size = Math.min(76, 900 / (chars * 0.74));
    return (
      <div style={caja}>
        <div style={{display: 'flex', gap: size * 0.55, padding: `${size * 0.34}px ${size * 0.6}px ${size * 0.28}px`, background: `linear-gradient(180deg, ${INK} 0%, #2a2a2a 46%, #0c0c0c 100%)`, borderRadius: 7, boxShadow: '0 10px 0 rgba(0,0,0,0.35), inset 0 2px 0 rgba(255,255,255,0.18)', transform: `rotate(${gi % 2 ? 1.4 : -1.6}deg) translateX(${(1 - Math.min(1, tg / 0.12)) * -40}px)`, borderLeft: `${size * 0.3}px solid ${acento}`}}>
          {g.map((p, i) => {
            const dicha = t >= p.inicio - 0.03;
            return <span key={i} style={{fontFamily: mono, fontWeight: 700, fontSize: size, lineHeight: 1, letterSpacing: size * 0.09, textTransform: 'uppercase', color: activa(i) ? acento : '#F4F1E8', opacity: dicha ? 1 : 0.3, textShadow: '0 -2px 0 rgba(255,255,255,0.35), 0 3px 0 rgba(0,0,0,0.9)', transform: `scale(${activa(i) ? pop(p, 0.1) : 1})`, display: 'inline-block'}}>{sinPunto(p.palabra)}</span>;
          })}
        </div>
      </div>
    );
  }
  if (estilo === 'recorte') {
    // Collage de recortes: cada palabra en su papel, con su letra y su giro
    const papeles = ['#F4EDDB', '#FFFFFF', '#EFE3C4', '#F8F1E4'], letras = [anton, serif, elite, lilita];
    return (
      <div style={{...caja, gap: 10, transform: `scale(${ent})`}}>
        {g.map((p, i) => {
          const s = gi * 7 + i, a = activa(i), txt = sinPunto(p.palabra);
          const f = letras[Math.floor(rnd(s, 3) * letras.length)];
          return <span key={i} style={{display: 'inline-block', fontFamily: f, fontSize: f === anton ? 78 : 68, lineHeight: 1, textTransform: f === anton ? 'uppercase' : 'none', padding: '13px 18px 10px', background: a ? acento : papeles[Math.floor(rnd(s, 5) * papeles.length)], color: INK, boxShadow: '0 7px 0 rgba(0,0,0,0.4)', clipPath: `polygon(${rnd(s, 1) * 3}% ${rnd(s, 2) * 8}%, ${100 - rnd(s, 4) * 2}% 0%, 100% ${100 - rnd(s, 6) * 9}%, ${rnd(s, 7) * 3}% 100%)`, transform: `rotate(${(rnd(s, 9) - 0.5) * 9}deg) scale(${a ? pop(p, 0.18) * 1.06 : 1}) translateY(${(rnd(s, 8) - 0.5) * 14}px)`}}>{txt}</span>;
        })}
      </div>
    );
  }
  if (estilo === 'rotulador') {
    // Escrito a rotulador, con un subrayado que se traza bajo la palabra que suena
    return (
      <div style={{...caja, gap: 22, transform: `scale(${ent}) rotate(-2deg)`}}>
        {g.map((p, i) => {
          const a = activa(i), k = Math.min(1, Math.max(0, (t - p.inicio) / 0.18));
          return (
            <span key={i} style={{position: 'relative', display: 'inline-block', fontFamily: marker, fontSize: Math.min(98, 930 / (g.reduce((s, x) => s + x.palabra.length + 1, 0) * 0.62)), lineHeight: 1, color: a ? acento : '#fff', ...borde(16), textShadow: '0 7px 0 rgba(0,0,0,0.45)', transform: `scale(${a ? pop(p, 0.1) : 1})`}}>
              {sinPunto(p.palabra)}
              {a ? <svg viewBox="0 0 100 14" preserveAspectRatio="none" style={{position: 'absolute', left: '-4%', bottom: -20, width: '108%', height: 22, overflow: 'visible'}}><path d="M2 8 C 22 2, 38 13, 56 6 S 86 3, 98 9" fill="none" stroke={INK} strokeWidth={13} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - k} vectorEffect="non-scaling-stroke" /><path d="M2 8 C 22 2, 38 13, 56 6 S 86 3, 98 9" fill="none" stroke={acento} strokeWidth={7} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - k} vectorEffect="non-scaling-stroke" /></svg> : null}
            </span>
          );
        })}
      </div>
    );
  }
  if (estilo === 'comic') {
    // Rotulación de cómic: relleno vivo, contorno negro y sombra dura
    return (
      <div style={{...caja, gap: 30, transform: `scale(${ent})`}}>
        {g.map((p, i) => {
          const a = activa(i);
          return <span key={i} style={{display: 'inline-block', fontFamily: bangers, fontSize: Math.min(104, 960 / (g.reduce((s, x) => s + x.palabra.length + 1, 0) * 0.46)), lineHeight: 1, letterSpacing: 3, textTransform: 'uppercase', color: a ? acento : '#fff', ...borde(14), textShadow: `7px 8px 0 ${INK}`, transform: `rotate(${a ? (i % 2 ? 4 : -4) : 0}deg) scale(${a ? pop(p, 0.22) * 1.08 : 1})`}}>{sinPunto(p.palabra)}</span>;
        })}
      </div>
    );
  }
  // pastilla (el estilo original)
  return (
    <div style={{...caja, top: 262, height: 120, gap: 0, transform: `scale(${ent})`}}>
      {g.map((p, i) => {
        const a = activa(i);
        return <span key={i} style={{display: 'inline-block', transform: `scale(${a ? pop(p) : 1})`, fontFamily: poppins, fontWeight: 800, fontSize: 66, lineHeight: 1, padding: '12px 13px 8px', borderRadius: 22, background: a ? acento : 'transparent', color: a ? '#16211B' : '#fff', textShadow: a ? 'none' : BORDE_SUB, margin: '0 2px'}}>{sinPunto(p.palabra)}</span>;
      })}
    </div>
  );
};

// ───────── Acabado: la «mano» con la que está hecho el vídeo ─────────
// papel  → línea que tiembla (como dibujada a mano, a 7 dibujos por segundo) + grano de papel
// riso   → impresión en risografía: tinta desplazada, trama de puntos y grano
// grano  → cine: grano que se mueve, ligera vibración de la película y viñeta
export const AcabadoDefs: React.FC<{acabado: string; frame: number}> = ({acabado, frame}) => {
  const s4 = Math.floor(frame / 4), s2 = Math.floor(frame / 2);
  return (
    <defs>
      {acabado === 'papel' ? <filter id="aEscena" x="-2%" y="-2%" width="104%" height="104%"><feTurbulence type="fractalNoise" baseFrequency="0.022" numOctaves={2} seed={s4 % 9} result="n" /><feDisplacementMap in="SourceGraphic" in2="n" scale={9} xChannelSelector="R" yChannelSelector="G" /></filter> : null}
      {acabado === 'riso' ? <filter id="aEscena" x="-2%" y="-2%" width="104%" height="104%"><feColorMatrix in="SourceGraphic" type="matrix" values="1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0" result="r" /><feOffset in="r" dx={7} dy={4} result="rOff" /><feColorMatrix in="SourceGraphic" type="matrix" values="0 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 1 0" result="gb" /><feComposite in="rOff" in2="gb" operator="arithmetic" k1={0} k2={1} k3={1} k4={0} /></filter> : null}
      <filter id="aGrano" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency={acabado === 'grano' ? 0.9 : 0.75} numOctaves={2} seed={acabado === 'grano' ? s2 % 23 : s4 % 5} /><feColorMatrix type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  1.5 0 0 0 -0.42" /></filter>
      <pattern id="aTrama" width="13" height="13" patternUnits="userSpaceOnUse" patternTransform="rotate(28)"><circle cx="6.5" cy="6.5" r="2.5" fill="#1b1b1b" /></pattern>
      <radialGradient id="aVin" cx="50%" cy="48%" r="72%"><stop offset="0.45" stopColor="#000" stopOpacity="0" /><stop offset="1" stopColor="#000" stopOpacity="0.62" /></radialGradient>
    </defs>
  );
};
export const filtroEscena = (acabado: string) => (acabado === 'papel' || acabado === 'riso' ? 'url(#aEscena)' : undefined);
export const vibra = (acabado: string, frame: number) => (acabado === 'grano' ? `translate(${(rnd(Math.floor(frame / 3), 4) - 0.5) * 3} ${(rnd(Math.floor(frame / 3), 5) - 0.5) * 3})` : undefined);
export const AcabadoEncima: React.FC<{acabado: string}> = ({acabado}) => {
  if (acabado === 'papel') return <><rect width={1080} height={1920} fill="#F2E3C2" opacity={0.1} style={{mixBlendMode: 'multiply'}} /><rect width={1080} height={1920} filter="url(#aGrano)" opacity={0.3} style={{mixBlendMode: 'multiply'}} /></>;
  if (acabado === 'riso') return <><rect width={1080} height={1920} fill="url(#aTrama)" opacity={0.1} style={{mixBlendMode: 'multiply'}} /><rect width={1080} height={1920} filter="url(#aGrano)" opacity={0.34} style={{mixBlendMode: 'multiply'}} /></>;
  if (acabado === 'grano') return <><rect width={1080} height={1920} filter="url(#aGrano)" opacity={0.36} style={{mixBlendMode: 'overlay'}} /><rect width={1080} height={1920} fill="url(#aVin)" /></>;
  return null;
};

// ───────── Transición entre planos ─────────
// k: segundos desde el corte (negativo = todavía en el plano anterior)
export const Transicion: React.FC<{tipo: string; desde: number; hasta: number; acento: string; primera: boolean}> = ({tipo, desde, hasta, acento, primera}) => {
  if (tipo === 'ninguna' || tipo === 'salto') return null;
  if (tipo === 'cortina') {
    // una banda de color cruza la pantalla en diagonal justo en el corte
    const k = !primera && desde < 0.16 ? 0.5 + desde / 0.32 : hasta < 0.16 ? 0.5 - hasta / 0.32 : -1;
    if (k < 0) return null;
    const x = -1700 + k * 3400;
    return <g transform={`translate(${x} 0) skewX(-14)`}><rect x={-160} y={-100} width={1500} height={2120} fill={acento} /><rect x={-260} y={-100} width={70} height={2120} fill="#fff" opacity={0.85} /></g>;
  }
  return !primera && desde < 0.14 ? <rect width={1080} height={1920} fill="#fff" opacity={0.3 * (1 - desde / 0.14)} /> : null;
};
export const salto = (tipo: string, desde: number, primera: boolean) => (tipo === 'salto' && !primera && desde < 0.2 ? 1 + 0.09 * Math.pow(1 - desde / 0.2, 2) : 1);
