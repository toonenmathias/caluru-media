import React from 'react';
import {Img, interpolate, spring, staticFile, useVideoConfig} from 'remotion';
import {R} from './Lugar';
import {C, fontFamily, W} from './tema';
import type {Accion, Escena} from './tipos';

export type Caja = {l: number; t: number; w: number};
export const ACCIONES = ['lluvia', 'sube', 'baja', 'orbita', 'come', 'apila', 'balanza', 'medidor', 'carrito', 'viaje', 'ninguna'];
const ZONA = new Set(['apila', 'balanza', 'medidor']);

export const objetosDe = (e: Escena): string[] => [...new Set([...(e.objetos ?? []), e.izq?.objeto, e.der?.objeto, ...(e.items ?? []).map((x) => x.objeto)].filter(Boolean) as string[])];
export const accionDe = (e: Escena): Accion => {
  const a = e.accion;
  if (a && typeof a === 'object' && ACCIONES.includes(a.tipo)) return a;
  if (typeof a === 'string' && ACCIONES.includes(a)) return {tipo: a};
  const d: Record<string, string> = {hook: 'lluvia', dato: 'orbita', versus: 'balanza', lista: e.lugar === 'super' ? 'carrito' : 'lluvia', frase: 'orbita', puente: 'lluvia', cta: 'ninguna'};
  return {tipo: d[e.tipo] ?? 'ninguna'};
};
// Plano que necesita cada acción (null = el que toque por tipo de escena)
export const planoDeAccion = (a: Accion, pedido?: string): string | null => {
  if (a.tipo === 'come' || a.tipo === 'orbita') return 'centro';
  if (ZONA.has(a.tipo)) return pedido === 'mini' ? 'mini' : 'izq';
  if (a.tipo === 'viaje' || a.tipo === 'carrito') return pedido === 'fuera' ? 'fuera' : 'mini';
  return null;
};

const Em: React.FC<{o: string; x: number; y: number; s: number; r?: number; op?: number; sombra?: boolean}> = ({o, x, y, s, r = 0, op = 1, sombra}) => (
  <Img src={staticFile(`emoji/${o}.svg`)} style={{position: 'absolute', left: x - s / 2, top: y - s / 2, width: s, height: s, transform: `rotate(${r}deg)`, opacity: op, filter: sombra ? 'drop-shadow(0 8px 6px rgba(0,0,0,0.2))' : undefined}} />
);
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const RUTA = [[540, 250], [230, 520], [850, 790], [330, 1060], [740, 1300]];
const enRuta = (p: number) => {
  const s = Math.min(0.9999, Math.max(0, p)) * (RUTA.length - 1), i = Math.floor(s), f = s - i, e = f * f * (3 - 2 * f);
  return [lerp(RUTA[i][0], RUTA[i + 1][0], e), lerp(RUTA[i][1], RUTA[i + 1][1], e)];
};

// Capa de acción: algo que se mueve durante TODA la escena e ilustra lo que dice la voz.
export const Acciones: React.FC<{escena: Escena; local: number; durF: number; calu: Caja; capa: 'detras' | 'delante'}> = ({escena, local, durF, calu, capa}) => {
  const {fps} = useVideoConfig();
  const a = accionDe(escena);
  const base = objetosDe(escena);
  const objs = a.objeto ? [a.objeto, ...base.filter((o) => o !== a.objeto)] : base.length ? base : ['sparkles'];
  const ent = spring({frame: local - 4, fps, config: {damping: 12, stiffness: 120}});
  const els: React.ReactNode[] = [];
  const det = capa === 'detras';

  if (a.tipo === 'lluvia' && det) {
    for (let i = 0; i < 12; i++) {
      const v = 8 + R(i, 2) * 8, s = 70 + R(i, 4) * 90;
      els.push(<Em key={i} o={objs[i % objs.length]} x={R(i) * W} y={((local * v + R(i, 3) * 2200) % 2200) - 150} s={s} r={local * (2 + R(i, 5) * 4)} op={s < 110 ? 0.5 : 0.85} />);
    }
  }
  if ((a.tipo === 'sube' || a.tipo === 'baja') && det) {
    for (let i = 0; i < 12; i++) {
      const y = ((local * (8 + R(i, 2) * 7) + R(i, 3) * 1900) % 1900) - 150;
      els.push(<Em key={i} o={a.tipo === 'sube' ? 'up-arrow' : 'down-arrow'} x={i % 2 ? 50 + R(i) * 170 : 860 + R(i) * 170} y={a.tipo === 'sube' ? 1650 - y : y} s={70 + R(i, 4) * 60} op={0.7} />);
    }
  }
  if (a.tipo === 'orbita') {
    const n = Math.max(3, objs.length), cx = calu.l + calu.w / 2, cy = calu.t + calu.w * 0.36;
    for (let i = 0; i < n; i++) {
      const g = local * 0.075 + (i * Math.PI * 2) / n, sn = Math.sin(g);
      if (sn > 0 === det) continue;
      els.push(<Em key={i} o={objs[i % objs.length]} x={cx + Math.cos(g) * calu.w * 0.74} y={cy + sn * calu.w * 0.2} s={130 * (0.85 + 0.25 * sn) * ent} r={Math.sin(local / 11 + i) * 12} sombra />);
    }
  }
  if (a.tipo === 'come' && !det) {
    const per = 28, p = (local % per) / per, vuelta = Math.floor(local / per), mx = calu.l + calu.w / 2, my = calu.t + calu.w * 0.612;
    const lado = vuelta % 2 ? -1 : 1;
    els.push(<Em key="b" o={objs[vuelta % objs.length]} x={lerp(mx + lado * 360, mx, p)} y={lerp(calu.t + 60, my, p) - Math.sin(p * Math.PI) * 170} s={170 * (1 - 0.8 * p)} r={p * 220 * lado} sombra />);
    if (vuelta > 0 && p < 0.35) for (let i = 0; i < 5; i++) els.push(<div key={'m' + i} style={{position: 'absolute', left: mx + Math.cos(i * 1.3) * p * 190, top: my + Math.sin(i * 1.3) * p * 110 + p * p * 160, width: 16, height: 16, borderRadius: 8, background: C.ambar, opacity: 1 - p / 0.35}} />);
  }
  if (a.tipo === 'apila' && !det) {
    const n = Math.min(12, Math.max(1, Math.round(a.n ?? 5))), cols = n <= 6 ? n : Math.ceil(n / 2), filas = n <= 6 ? 1 : 2;
    const celda = Math.min(112, 500 / cols), x0 = 770 - (cols * celda) / 2 + celda / 2, y0 = filas === 1 ? 1262 : 1205;
    const paso = Math.max(3, Math.floor((durF * 0.55) / n)), cuenta = Math.min(n, Math.max(0, Math.floor((local - 6) / paso) + 1));
    for (let i = 0; i < n; i++) {
      const k = spring({frame: local - 6 - i * paso, fps, config: {damping: 8, stiffness: 150}});
      if (k > 0.01) els.push(<Em key={i} o={objs[0]} x={x0 + (i % cols) * celda} y={y0 + Math.floor(i / cols) * celda + Math.sin(local / 9 + i) * 5} s={celda * 0.92 * k} r={Math.sin(local / 13 + i * 2) * 8} sombra />);
    }
    els.push(<div key="c" style={{position: 'absolute', left: 520, width: 500, top: 1062, display: 'flex', justifyContent: 'center'}}><div style={{background: C.ambar, color: C.tinta, fontFamily, fontWeight: 800, fontSize: 58, lineHeight: 1, padding: '12px 30px 8px', borderRadius: 34, transform: `scale(${ent * (1 + 0.05 * Math.sin(local / 4))})`, boxShadow: '0 8px 0 rgba(0,0,0,0.12)', whiteSpace: 'nowrap'}}>{cuenta}{a.etiqueta ? ` ${a.etiqueta}` : ''}</div></div>);
  }
  if (a.tipo === 'balanza' && !det) {
    const px = 770, py = 1296, L = 205, ang = (a.pesa === 'izq' ? -10 : a.pesa === 'der' ? 10 : 0) * ent + Math.sin(local / 12) * 5, rad = (ang * Math.PI) / 180;
    const o1 = escena.izq?.objeto ?? objs[0], o2 = escena.der?.objeto ?? objs[1] ?? objs[0];
    els.push(<div key="t" style={{position: 'absolute', left: px - 46, top: py, width: 0, height: 0, borderLeft: '46px solid transparent', borderRight: '46px solid transparent', borderBottom: `76px solid ${C.bosque}`}} />);
    els.push(<div key="v" style={{position: 'absolute', left: px - L - 30, top: py - 9, width: (L + 30) * 2, height: 18, borderRadius: 9, background: C.bosque, transform: `rotate(${ang}deg)`}} />);
    els.push(<Em key="i" o={o1} x={px - L * Math.cos(rad)} y={py - L * Math.sin(rad) - 82} s={150 * ent} r={ang} sombra />);
    els.push(<Em key="d" o={o2} x={px + L * Math.cos(rad)} y={py + L * Math.sin(rad) - 82} s={150 * ent} r={ang} sombra />);
  }
  if (a.tipo === 'medidor' && !det) {
    const cx = 230, cy = 236, r = 180, pt = (g: number, rr = r) => `${cx + rr * Math.cos((g * Math.PI) / 180)} ${cy - rr * Math.sin((g * Math.PI) / 180)}`;
    const arco = (g1: number, g2: number, c: string) => <path d={`M${pt(g1)} A${r} ${r} 0 0 1 ${pt(g2)}`} stroke={c} strokeWidth={46} fill="none" />;
    const g = 180 - 1.8 * Math.min(100, Math.max(0, a.nivel ?? 50)) * ent + Math.sin(local / 5) * 3;
    els.push(
      <div key="m" style={{position: 'absolute', left: 540, top: 1066, width: 460, height: 300}}>
        <svg width={460} height={300}>{arco(180, 121, C.coral)}{arco(119, 61, C.ambar)}{arco(59, 0, '#6FB36A')}<path d={`M${cx} ${cy} L${pt(g, r - 34)}`} stroke={C.tinta} strokeWidth={14} strokeLinecap="round" /><circle cx={cx} cy={cy} r={22} fill={C.tinta} /></svg>
        {a.etiqueta ? <div style={{position: 'absolute', left: 0, width: 460, top: 244, textAlign: 'center'}}><span style={{background: '#fff', color: C.tinta, fontFamily, fontWeight: 800, fontSize: 40, padding: '6px 22px', borderRadius: 24}}>{a.etiqueta}</span></div> : null}
      </div>,
    );
  }
  if (a.tipo === 'carrito' && det) {
    const x = ((local * 8) % (W + 560)) - 280, y0 = 1548;
    objs.slice(0, 3).forEach((o, i) => els.push(<Em key={i} o={o} x={x - 62 + i * 62} y={y0 - 188 - Math.abs(Math.sin(local / 5 + i)) * 12} s={104} r={Math.sin(local / 7 + i) * 10} />));
    els.push(
      <svg key="c" width={300} height={240} style={{position: 'absolute', left: x - 150, top: y0 - 236}}>
        <path d="M12 26 L46 26 L62 62" stroke={C.bosque} strokeWidth={12} fill="none" strokeLinecap="round" />
        <path d="M52 62 L270 62 L244 158 L80 158 Z" stroke={C.bosque} strokeWidth={12} fill="rgba(255,255,255,0.55)" strokeLinejoin="round" />
        {[102, 222].map((wx) => <g key={wx} transform={`translate(${wx} 200) rotate(${local * 14})`}><circle r={24} fill={C.bosque} /><rect x={-3} y={-20} width={6} height={40} fill={C.crema} /></g>)}
      </svg>,
    );
  }
  if (a.tipo === 'viaje' && det) {
    const pts = Array.from({length: 41}, (_, i) => enRuta(i / 40).join(',')).join(' '), fin = RUTA[RUTA.length - 1], late = 1 + Math.sin(local / 6) * 0.05;
    els.push(<svg key="t" width={W} height={1560} style={{position: 'absolute', left: 0, top: 0}}><polyline points={pts} stroke="#E58E7C" strokeWidth={150} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={0.25} /><ellipse cx={fin[0]} cy={fin[1]} rx={200 * late} ry={140 * late} fill="#E58E7C" opacity={0.45} /></svg>);
    for (let i = 0; i < 3; i++) {
      const p = (local / 72 + i / 3) % 1, [x, y] = enRuta(p);
      els.push(<Em key={i} o={objs[i % objs.length]} x={x} y={y} s={140 * (1 - 0.55 * p)} r={local * 4 + i * 90} sombra />);
    }
  }
  return <>{els}</>;
};
