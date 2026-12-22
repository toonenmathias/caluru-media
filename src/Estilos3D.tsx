import React from 'react';
import {AbsoluteFill, continueRender, delayRender, useCurrentFrame, useVideoConfig} from 'remotion';
import * as T from './e3e';
import * as Z from './belleza';
const L = [T.anuncio, T.cuerpo, T.microscopio, T.moleculas, T.vidrio, T.globos, T.peluche, T.gelatina, T.miniatura, T.isometrico, T.bloques, T.origami, T.madera, T.puntos, T.blanco];
const Uno: React.FC<{f: (w: number, h: number) => HTMLCanvasElement}> = ({f}) => { const r = React.useRef<HTMLDivElement>(null), {width, height} = useVideoConfig(); React.useLayoutEffect(() => { const id = delayRender('e'); const c = f(width, height); c.style.width = c.style.height = '100%'; r.current!.replaceChildren(c); continueRender(id); return () => { (c.getContext('webgl2') as WebGL2RenderingContext | null)?.getExtension('WEBGL_lose_context')?.loseContext(); }; }, [f, width, height]); return <AbsoluteFill ref={r} />; };
const LB = [Z.melocotones, Z.citricos, Z.tortitas, Z.bebe];
export const Belleza: React.FC = () => { const n = useCurrentFrame(); return <Uno key={n} f={LB[n]} />; };
export const Estilos3D: React.FC = () => { const n = useCurrentFrame(); return <Uno key={n} f={L[n]} />; };
