import React from 'react';
import {Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {C, fontFamily, TEMAS, W} from './tema';
import type {Escena, Lado} from './tipos';

const emoji = (n?: string) => (n ? staticFile(`emoji/${n}.svg`) : '');
const useEntrada = (retraso = 0, cfg = {damping: 12, stiffness: 140}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  return spring({frame: frame - retraso, fps, config: cfg});
};

const Objeto: React.FC<{nombre: string; tam: number; retraso?: number; cae?: boolean; flota?: boolean}> = ({nombre, tam, retraso = 0, cae, flota = true}) => {
  const frame = useCurrentFrame();
  const k = useEntrada(retraso, cae ? {damping: 9, stiffness: 120} : {damping: 12, stiffness: 150});
  const y = cae ? interpolate(k, [0, 1], [-700, 0]) : 0;
  const s = cae ? 1 : k;
  const f = flota ? Math.sin((frame + retraso * 7) / 14) * 8 : 0;
  return (
    <div style={{width: tam, height: tam, transform: `translateY(${y + f}px) scale(${s}) rotate(${Math.sin((frame + retraso) / 23) * 3}deg)`, filter: 'drop-shadow(0 18px 18px rgba(0,0,0,0.18))'}}>
      <Img src={emoji(nombre)} style={{width: '100%', height: '100%'}} />
    </div>
  );
};

const Titular: React.FC<{texto: string; color: string; tam?: number; retraso?: number}> = ({texto, color, tam = 84, retraso = 0}) => {
  const k = useEntrada(retraso, {damping: 14, stiffness: 170});
  return (
    <div style={{fontFamily, fontWeight: 800, fontSize: tam, lineHeight: 1.06, color, textAlign: 'center', letterSpacing: -1, transform: `translateY(${interpolate(k, [0, 1], [40, 0])}px)`, opacity: k, textWrap: 'balance' as never, padding: '0 20px'}}>
      {texto}
    </div>
  );
};

const Chip: React.FC<{valor: string; unidad?: string; etiqueta?: string; fuente?: string; retraso?: number; fondo?: string; color?: string}> = ({valor, unidad, etiqueta, fuente, retraso = 6, fondo = C.ambar, color = C.tinta}) => {
  const frame = useCurrentFrame();
  const k = useEntrada(retraso, {damping: 10, stiffness: 160});
  // cuenta ascendente si el valor es un número entero
  const num = /^\d+$/.test(valor) ? parseInt(valor, 10) : null;
  const prog = interpolate(frame - retraso, [0, 18], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const mostrado = num === null ? valor : String(Math.round(num * prog));
  return (
    <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14, transform: `scale(${k})`}}>
      <div style={{position: 'relative', textShadow: 'none', background: fondo, color, borderRadius: 44, padding: '14px 44px 10px', fontFamily, fontWeight: 800, fontSize: mostrado.length > 4 ? 100 : 132, lineHeight: 1, display: 'flex', alignItems: 'baseline', gap: 14, boxShadow: '0 14px 0 rgba(0,0,0,0.12)'}}>
        <span style={{fontVariantNumeric: 'tabular-nums', whiteSpace: 'nowrap'}}>{mostrado}</span>
        {unidad ? <span style={{fontSize: unidad.length > 9 ? 44 : 56, fontWeight: 700, lineHeight: 1.05}}>{unidad}</span> : null}
        <div style={{position: 'absolute', inset: -14, borderRadius: 58, border: `10px solid ${fondo}`, opacity: interpolate(frame - retraso, [16, 34], [0.9, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}), transform: `scale(${interpolate(frame - retraso, [16, 34], [1, 1.45], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})})`}} />
      </div>
      {etiqueta ? <div style={{fontFamily, fontWeight: 700, fontSize: 46, color: 'inherit', textAlign: 'center', lineHeight: 1.15}}>{etiqueta}</div> : null}
      {fuente ? <div style={{fontFamily, fontWeight: 600, fontSize: 32, opacity: 0.75, textAlign: 'center'}}>Fuente: {fuente}</div> : null}
    </div>
  );
};

const Tarjeta: React.FC<{lado: Lado; retraso: number; tema: (typeof TEMAS)[string]}> = ({lado, retraso, tema}) => {
  const k = useEntrada(retraso, {damping: 12, stiffness: 150});
  return (
    <div style={{textShadow: 'none', width: 440, background: tema.tarjeta, color: tema.textoTarjeta, borderRadius: 48, padding: '34px 22px 30px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12, transform: `translateY(${interpolate(k, [0, 1], [80, 0])}px) scale(${interpolate(k, [0, 1], [0.8, 1])})`, opacity: k, boxShadow: '0 16px 0 rgba(0,0,0,0.10)', border: lado.gana ? `10px solid ${C.ambar}` : '10px solid transparent'}}>
      {lado.objeto ? <Objeto nombre={lado.objeto} tam={210} retraso={retraso + 3} /> : null}
      <div style={{fontFamily, fontWeight: 700, fontSize: 44, textAlign: 'center', lineHeight: 1.1}}>{lado.titulo}</div>
      {lado.valor ? <div style={{fontFamily, fontWeight: 800, fontSize: 76, lineHeight: 1, color: C.bosque}}>{lado.valor}</div> : null}
      {lado.nota ? <div style={{fontFamily, fontWeight: 600, fontSize: 32, opacity: 0.7, textAlign: 'center'}}>{lado.nota}</div> : null}
    </div>
  );
};

const Telefono: React.FC<{imagen?: string}> = ({imagen}) => {
  const frame = useCurrentFrame();
  const k = useEntrada(4, {damping: 13, stiffness: 120});
  return (
    <div style={{width: 380, height: 560, borderRadius: 54, background: C.tinta, padding: 14, transform: `translateY(${interpolate(k, [0, 1], [500, 0])}px) rotate(${interpolate(k, [0, 1], [10, -3])}deg)`, boxShadow: '0 24px 40px rgba(0,0,0,0.3)'}}>
      <div style={{width: '100%', height: '100%', borderRadius: 42, overflow: 'hidden', background: C.crema, position: 'relative'}}>
        {imagen ? (
          <Img src={staticFile(`app/${imagen}`)} style={{width: '100%', position: 'absolute', top: 0, transform: `translateY(${-interpolate(frame, [20, 110], [0, 160], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}px)`}} />
        ) : (
          <div style={{fontFamily, fontWeight: 800, fontSize: 60, color: C.bosque, display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%'}}>Caluru</div>
        )}
      </div>
    </div>
  );
};

// Zona de escenario: x 60-1020, y 300-880 (por encima de los subtítulos y de Calu)
export const Escenario: React.FC<{escena: Escena; fondo: string}> = ({escena, fondo}) => {
  const tema = TEMAS[fondo] ?? TEMAS.crema;
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const dur = Math.max(1, Math.round((escena.fin - escena.inicio) * fps));
  const caja: React.CSSProperties = {position: 'absolute', left: 50, width: W - 100, top: 290, height: 600, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 26, color: tema.texto, textShadow: `0 0 18px ${tema.fondo}, 0 0 8px ${tema.fondo}, 0 0 3px ${tema.fondo}`};
  const objs = escena.objetos ?? [];

  if (escena.tipo === 'hook') {
    return (
      <div style={caja}>
        {escena.titular ? <Titular texto={escena.titular} color={tema.texto} tam={escena.titular.length > 34 ? 76 : 92} /> : null}
        <div style={{display: 'flex', gap: 50, alignItems: 'flex-end', marginTop: 10}}>
          {objs.slice(0, 2).map((o, i) => <Objeto key={o + i} nombre={o} tam={objs.length > 1 ? 270 : 330} retraso={i * 7} cae />)}
        </div>
      </div>
    );
  }
  if (escena.tipo === 'dato') {
    return (
      <div style={{...caja, flexDirection: 'row', gap: 40}}>
        {objs[0] ? <Objeto nombre={objs[0]} tam={300} retraso={0} /> : null}
        {escena.chip ? <div style={{maxWidth: objs[0] ? 600 : 900, color: tema.texto}}><Chip {...escena.chip} fuente={escena.fuente} /></div> : escena.titular ? <Titular texto={escena.titular} color={tema.texto} tam={72} /> : null}
      </div>
    );
  }
  if (escena.tipo === 'versus' && escena.izq && escena.der) {
    const kvs = spring({frame: frame - 14, fps, config: {damping: 9, stiffness: 180}});
    return (
      <div style={caja}>
        {escena.titular ? <Titular texto={escena.titular} color={tema.texto} tam={60} /> : null}
        <div style={{display: 'flex', gap: 30, alignItems: 'center', position: 'relative'}}>
          <Tarjeta lado={escena.izq} retraso={2} tema={tema} />
          <Tarjeta lado={escena.der} retraso={Math.min(Math.round(dur * 0.4), 40)} tema={tema} />
          <div style={{position: 'absolute', left: '50%', top: '38%', transform: `translate(-50%,-50%) scale(${kvs})`, background: C.coral, color: '#fff', fontFamily, fontWeight: 800, fontSize: 44, width: 104, height: 104, borderRadius: 52, display: 'flex', alignItems: 'center', justifyContent: 'center', border: `8px solid ${tema.fondo}`}}>VS</div>
        </div>
        {escena.fuente ? <div style={{fontFamily, fontWeight: 600, fontSize: 30, opacity: 0.75}}>Fuente: {escena.fuente}</div> : null}
      </div>
    );
  }
  if (escena.tipo === 'lista' && escena.items) {
    const n = escena.items.length;
    const paso = Math.max(8, Math.floor((dur * 0.8) / n));
    return (
      <div style={{...caja, gap: 16, justifyContent: n > 3 ? 'flex-start' : 'center', top: 270, height: 630}}>
        {escena.titular ? <Titular texto={escena.titular} color={tema.texto} tam={56} /> : null}
        {escena.items.slice(0, 5).map((it, i) => {
          const k = spring({frame: frame - 6 - i * paso, fps, config: {damping: 13, stiffness: 170}});
          return (
            <div key={i} style={{textShadow: 'none', width: 900, minHeight: n > 4 ? 92 : 108, background: tema.tarjeta, color: tema.textoTarjeta, borderRadius: 36, display: 'flex', alignItems: 'center', gap: 22, padding: '8px 26px', transform: `translateX(${interpolate(k, [0, 1], [-120, 0])}px)`, opacity: k, boxShadow: '0 10px 0 rgba(0,0,0,0.08)'}}>
              {escena.numerada !== false ? <div style={{minWidth: 70, height: 70, borderRadius: 35, background: C.ambar, color: C.tinta, fontFamily, fontWeight: 800, fontSize: 42, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{i + 1}</div> : null}
              {it.objeto ? <Img src={emoji(it.objeto)} style={{width: 76, height: 76}} /> : null}
              <div style={{fontFamily, fontWeight: 700, fontSize: n > 4 ? 38 : 42, lineHeight: 1.1, flex: 1}}>{it.texto}</div>
              {it.valor ? <div style={{fontFamily, fontWeight: 800, fontSize: 44, color: C.bosque, whiteSpace: 'nowrap'}}>{it.valor}</div> : null}
            </div>
          );
        })}
      </div>
    );
  }
  if (escena.tipo === 'puente') {
    return (
      <div style={{...caja, flexDirection: 'row', gap: 36}}>
        <Telefono imagen={escena.pantalla} />
        <div style={{maxWidth: 520}}>{escena.titular ? <Titular texto={escena.titular} color={tema.texto} tam={64} retraso={8} /> : null}</div>
      </div>
    );
  }
  if (escena.tipo === 'cta') {
    const k = spring({frame: frame - 3, fps, config: {damping: 8, stiffness: 150}});
    const late = 1 + Math.sin(frame / 6) * 0.03;
    if (escena.modo === 'envia') {
      return (
        <div style={caja}>
          <div style={{transform: `scale(${k * late}) rotate(-8deg)`, fontSize: 0}}><Img src={emoji('speech-balloon')} style={{width: 250, height: 250}} /></div>
          {escena.titular ? <Titular texto={escena.titular} color={tema.texto} tam={66} retraso={6} /> : null}
        </div>
      );
    }
    return (
      <div style={caja}>
        <div style={{fontFamily, fontWeight: 700, fontSize: 54, opacity: k}}>Comenta</div>
        <div style={{textShadow: 'none', transform: `scale(${k * late})`, background: C.ambar, color: C.tinta, fontFamily, fontWeight: 800, fontSize: 190, lineHeight: 1, padding: '26px 70px 18px', borderRadius: 70, boxShadow: '0 18px 0 rgba(0,0,0,0.14)', position: 'relative'}}>
          APP
          <div style={{position: 'absolute', left: 90, bottom: -46, width: 0, height: 0, borderLeft: '34px solid transparent', borderRight: '34px solid transparent', borderTop: `52px solid ${C.ambar}`}} />
        </div>
        <div style={{textShadow: 'none', marginTop: 44, background: tema.tarjeta, color: tema.textoTarjeta, fontFamily, fontWeight: 700, fontSize: 44, padding: '14px 34px', borderRadius: 40, opacity: interpolate(frame, [14, 24], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}}>{escena.nota ?? 'iPhone · 7 días gratis'}</div>
      </div>
    );
  }
  // frase
  return (
    <div style={caja}>
      {objs[0] ? <Objeto nombre={objs[0]} tam={230} /> : null}
      {escena.titular ? <Titular texto={escena.titular} color={tema.texto} tam={escena.titular.length > 40 ? 68 : 84} retraso={3} /> : null}
      {escena.fuente ? <div style={{fontFamily, fontWeight: 600, fontSize: 30, opacity: 0.75}}>Fuente: {escena.fuente}</div> : null}
    </div>
  );
};
