import React from 'react';
import {Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import type {Palabra} from './tipos';

// Cuando la voz nombra algo, ese algo aparece en pantalla (un evento nuevo cada ~1 s, sincronizado con la voz).
const DIC: [string, string][] = [
  ['papa', 'potato'], ['patata', 'potato'], ['huevo', 'egg'], ['croissant', 'croissant'], ['cuernito', 'croissant'], ['arroz', 'cooked-rice'], ['pollo', 'poultry-leg'],
  ['lenteja', 'pot-of-food'], ['frijol', 'beans'], ['avena', 'bowl-with-spoon'], ['yogur', 'glass-of-milk'], ['leche', 'glass-of-milk'], ['naranja', 'tangerine'],
  ['manzana', 'red-apple'], ['platano', 'banana'], ['banana', 'banana'], ['aguacate', 'avocado'], ['aceite', 'botella-aceite'], ['jugo', 'tumbler-glass'], ['zumo', 'tumbler-glass'],
  ['refresco', 'cup-with-straw'], ['agua', 'droplet'], ['azucar', 'candy'], ['galleta', 'cookie'], ['pizza', 'pizza'], ['hamburguesa', 'hamburger'], ['ensalada', 'green-salad'],
  ['verdura', 'leafy-green'], ['fruta', 'red-apple'], ['carne', 'cut-of-meat'], ['pescado', 'fish'], ['queso', 'cheese-wedge'], ['proteina', 'flexed-biceps'], ['musculo', 'flexed-biceps'],
  ['fibra', 'leafy-green'], ['caloria', 'fire'], ['energia', 'high-voltage'], ['hambre', 'fork-and-knife-with-plate'], ['cena', 'crescent-moon'], ['noche', 'crescent-moon'],
  ['desayun', 'sun'], ['manana', 'sun'], ['semana', 'calendar'], ['lista', 'clipboard'], ['compra', 'shopping-cart'], ['super', 'shopping-cart'], ['gratis', 'wrapped-gift'],
  ['iphone', 'mobile-phone'], ['app', 'mobile-phone'], ['minuto', 'stopwatch'], ['tiempo', 'stopwatch'], ['estudio', 'microscope'], ['cerebro', 'brain'], ['corazon', 'anatomical-heart'],
  ['familia', 'house'], ['casa', 'house'], ['receta', 'cooking'], ['cocina', 'cooking'], ['olla', 'pot-of-food'], ['cuchara', 'spoon'], ['plato', 'fork-and-knife-with-plate'],
  ['chocolate', 'chocolate-bar'], ['cafe', 'hot-beverage'], ['taco', 'taco'], ['tortilla', 'flatbread'], ['maiz', 'ear-of-corn'], ['tomate', 'tomato'], ['cebolla', 'onion'],
  ['limon', 'lemon'], ['fresa', 'strawberry'], ['uva', 'grapes'], ['almendra', 'chestnut'], ['nuez', 'chestnut'], ['cacahuate', 'peanuts'], ['mantequilla', 'butter'], ['miel', 'honey-pot'],
  ['helado', 'ice-cream'], ['dulce', 'lollipop'], ['dorm', 'zzz'], ['sueno', 'zzz'], ['ejercicio', 'person-lifting-weights'], ['entrena', 'person-lifting-weights'], ['camina', 'running-shoe'],
  ['peso', 'balance-scale'], ['mito', 'cross-mark'], ['error', 'cross-mark'], ['verdad', 'check-mark-button'], ['truco', 'light-bulb'], ['idea', 'light-bulb'], ['doble', 'collision'],
  ['dinero', 'money-bag'], ['ahorr', 'money-bag'], ['pan', 'bread'], ['sal', 'salt'],
];
const EXACTAS = new Set(['pan', 'sal', 'app', 'casa', 'cena', 'peso', 'taco', 'uva', 'mito', 'idea', 'agua', 'super', 'papa', 'noche']);
const plano = (s: string) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z]/g, '');
const busca = (w: string): string | null => {
  const p = plano(w);
  if (p.length < 3) return null;
  for (const [k, v] of DIC) if (EXACTAS.has(k) ? p === k || p === k + 's' : p.startsWith(k)) return v;
  return null;
};

export const Chispas: React.FC<{palabras: Palabra[]}> = ({palabras}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  const lista = React.useMemo(() => {
    const out: {o: string; t: number; i: number}[] = [];
    let ult = -9;
    for (const p of palabras) {
      const o = busca(p.palabra);
      if (!o || p.inicio - ult < 0.75) continue;
      out.push({o, t: p.inicio, i: out.length}); ult = p.inicio;
    }
    return out;
  }, [palabras]);
  return (
    <>
      {lista.map((c) => {
        const d = t - c.t;
        if (d < 0 || d > 0.95) return null;
        const k = spring({frame: d * fps, fps, config: {damping: 7, stiffness: 190}});
        const izq = c.i % 2 === 0, x = izq ? 150 : 930, y = 330 + ((c.i * 97) % 3) * 40 - d * 70;
        const op = interpolate(d, [0.65, 0.95], [1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
        return (
          <div key={c.i} style={{position: 'absolute', left: x - 95, top: y - 95, width: 190, height: 190, opacity: op, transform: `scale(${k}) rotate(${(izq ? -1 : 1) * (14 - d * 20)}deg)`}}>
            <div style={{position: 'absolute', inset: 6, borderRadius: 95, background: 'rgba(255,255,255,0.92)', boxShadow: '0 10px 0 rgba(0,0,0,0.12)'}} />
            <Img src={staticFile(`emoji/${c.o}.svg`)} style={{position: 'absolute', left: 30, top: 30, width: 130, height: 130}} />
          </div>
        );
      })}
    </>
  );
};
