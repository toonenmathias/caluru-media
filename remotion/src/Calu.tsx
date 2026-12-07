import React from 'react';
import {interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {C, fontFamily} from './tema';
import type {Expresion} from './tipos';

// Calu: personaje propio de Caluru. Busto 2D plano, camiseta verde bosque con «Caluru».
// Lienzo local 620 × 1100 (el cuerpo sale por debajo del encuadre). Nunca se voltea en espejo (el texto de la camiseta debe leerse).
// boca: 0-1, apertura sincronizada con cada sílaba (suavizada). energia: 0-1, cuánto está hablando (suavizada): mueve las manos.
export const Calu: React.FC<{expresion: Expresion; boca: number; energia: number; cambio: number}> = ({expresion, boca, energia, cambio}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  // entrada suave de cada expresión
  const k = spring({frame: frame - cambio, fps, config: {damping: 14, stiffness: 160}});
  const bob = Math.sin(t * 2.1) * 5;
  const tilt = (expresion === 'duda' ? 5 : expresion === 'feliz' ? -3 : 0) * k + Math.sin(t * 1.3) * 1.2;
  // parpadeo cada ~3,1 s
  const fase = (frame + 17) % 94;
  const parpadeo = fase < 5 ? interpolate(fase, [0, 2, 5], [1, 0.08, 1]) : 1;
  const sorpresa = expresion === 'sorpresa' ? k : 0;
  const feliz = expresion === 'feliz' ? k : 0;
  const duda = expresion === 'duda' ? k : 0;
  const senala = expresion === 'senala' ? k : 0;
  const ojoRy = 30 + sorpresa * 9;
  const cejaY = -sorpresa * 22 - feliz * 6;
  // boca: al hablar alterna abertura; en reposo sonríe
  const bocaAbierta = Math.max(boca * 20, sorpresa * 26);
  const sonrisa = 16 + feliz * 14 - duda * 14 - sorpresa * 10;

  return (
    <svg viewBox="0 0 620 1100" width="100%" height="100%" style={{overflow: 'visible'}}>
      <g transform={`translate(0 ${bob})`}>
        {/* brazo que señala hacia arriba (lado derecho del espectador) */}
        <g transform={`rotate(${interpolate(senala, [0, 1], [70, 8])} 540 600)`} opacity={senala}>
          <rect x="508" y="330" width="64" height="290" rx="32" fill={C.piel} />
          <rect x="500" y="500" width="80" height="140" rx="36" fill={C.bosque} />
          <circle cx="540" cy="330" r="46" fill={C.piel} />
          <rect x="524" y="222" width="32" height="100" rx="16" fill={C.piel} />
        </g>
        {/* hombros y camiseta */}
        <path d="M30 2700 L30 700 C30 560 110 500 220 482 L400 482 C510 500 590 560 590 700 L590 2700 Z" fill={C.bosque} />
        <path d="M228 482 Q310 530 392 482 L392 470 L228 470 Z" fill={C.bosqueOsc} />
        {/* cuello */}
        <path d="M250 400 L370 400 L370 486 Q310 536 250 486 Z" fill={C.pielSombra} />
        <text x="310" y="612" textAnchor="middle" fontFamily={fontFamily} fontWeight={800} fontSize="84" fill={C.crema} letterSpacing="1">
          Caluru
        </text>
        {/* manos que gesticulan (siempre en movimiento; más al hablar) */}
        <g transform={`rotate(${-10 + Math.sin(frame / 9) * (5 + 9 * energia)} 96 850)`}>
          <rect x="62" y="650" width="68" height="200" rx="34" fill={C.bosqueOsc} />
          <circle cx="96" cy="648" r="46" fill={C.piel} />
        </g>
        <g transform={`rotate(${10 + Math.cos(frame / 10.5) * (5 + 9 * energia)} 524 850)`} opacity={1 - senala}>
          <rect x="490" y="650" width="68" height="200" rx="34" fill={C.bosqueOsc} />
          <circle cx="524" cy="648" r="46" fill={C.piel} />
        </g>
        {/* cabeza */}
        <g transform={`translate(0 ${-boca * 4}) rotate(${tilt} 310 430)`}>
          <ellipse cx="152" cy="282" rx="26" ry="36" fill={C.pielSombra} />
          <ellipse cx="468" cy="282" rx="26" ry="36" fill={C.pielSombra} />
          <ellipse cx="310" cy="265" rx="160" ry="176" fill={C.piel} />
          {/* pelo con remolino (guiño al brote del logo) */}
          <path d="M150 262 C132 120 222 70 314 72 C420 70 494 128 470 262 C452 196 410 160 330 168 C250 160 176 190 150 262 Z" fill={C.pelo} />
          <path d="M300 84 C290 40 318 16 350 22 C332 40 330 62 334 84 Z" fill={C.pelo} />
          <path d="M318 82 C330 48 366 40 388 54 C362 62 350 74 344 90 Z" fill={C.pelo} />
          {/* cejas */}
          <g transform={`translate(0 ${cejaY})`}>
            <rect x="204" y="214" width="78" height="15" rx="7.5" fill={C.pelo} transform={`translate(0 ${-duda * 16}) rotate(${3 - duda * 9 - feliz * 4} 243 221)`} />
            <rect x="338" y="214" width="78" height="15" rx="7.5" fill={C.pelo} transform={`translate(0 ${duda * 6}) rotate(${-3 + duda * 4 + feliz * 4} 377 221)`} />
          </g>
          {/* ojos */}
          {feliz > 0.6 ? (
            <>
              <path d="M214 282 Q244 250 274 282" stroke={C.tinta} strokeWidth="11" fill="none" strokeLinecap="round" />
              <path d="M346 282 Q376 250 406 282" stroke={C.tinta} strokeWidth="11" fill="none" strokeLinecap="round" />
            </>
          ) : (
            <g transform={`translate(0 ${276 * (1 - parpadeo)}) scale(1 ${parpadeo})`}>
              <ellipse cx="244" cy="276" rx="27" ry={ojoRy} fill="#fff" />
              <ellipse cx="376" cy="276" rx="27" ry={ojoRy} fill="#fff" />
              <circle cx={246 + senala * 5 + Math.sin(frame / 27) * 4} cy={280 - senala * 12 - sorpresa * 2} r="15" fill={C.tinta} />
              <circle cx={378 + senala * 5 + Math.sin(frame / 27) * 4} cy={280 - senala * 12 - sorpresa * 2} r="15" fill={C.tinta} />
              <circle cx={251 + senala * 5} cy={274 - senala * 12} r="5" fill="#fff" />
              <circle cx={383 + senala * 5} cy={274 - senala * 12} r="5" fill="#fff" />
            </g>
          )}
          {/* mejillas y nariz */}
          <circle cx="200" cy="336" r="24" fill="#E98F73" opacity="0.35" />
          <circle cx="420" cy="336" r="24" fill="#E98F73" opacity="0.35" />
          <path d="M300 300 Q292 334 312 338" stroke={C.pielSombra} strokeWidth="9" fill="none" strokeLinecap="round" />
          {/* boca */}
          {bocaAbierta > 2.2 ? (
            <g>
              {sorpresa > 0.5 ? (
                <ellipse cx="310" cy="384" rx="26" ry={8 + bocaAbierta} fill="#5B2A22" />
              ) : (
                <path d={`M264 368 Q310 ${372 + bocaAbierta * 2.6 + 14} 356 368 Q310 378 264 368 Z`} fill="#5B2A22" stroke="#5B2A22" strokeWidth="8" strokeLinejoin="round" />
              )}
              <ellipse cx="310" cy={388 + bocaAbierta * 0.7} rx={15} ry={Math.max(2, bocaAbierta * 0.4)} fill="#E0736A" />
            </g>
          ) : (
            <path d={`M262 ${372 - sonrisa * 0.2} Q310 ${372 + sonrisa * 1.6} 358 ${372 - sonrisa * 0.2 - duda * 10}`} stroke={C.tinta} strokeWidth="11" fill="none" strokeLinecap="round" />
          )}
        </g>
      </g>
    </svg>
  );
};
