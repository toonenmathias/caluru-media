import React from 'react';
import {AbsoluteFill, continueRender, delayRender, useCurrentFrame, useVideoConfig} from 'remotion';
import * as T from './e3d';
import {Anime, Comic, Goma, Vector, acuarela, tiza} from './e2d';
const c2 = (f: (g: CanvasRenderingContext2D) => void) => () => { const c = document.createElement('canvas'); c.width = 1080; c.height = 1920; f(c.getContext('2d')!); return c; };
const L: ({c: (w: number, h: number) => HTMLCanvasElement} | {s: React.FC})[] = [{c: T.realista}, {c: T.corte}, {c: T.pelicula}, {c: T.plastilina}, {c: T.lana}, {c: T.papel}, {c: T.facetas}, {c: T.cubos}, {c: T.rayosX}, {s: Vector}, {s: Anime}, {s: Comic}, {s: Goma}, {c: c2(acuarela)}, {c: c2(tiza)}];
const Lienzo: React.FC<{f: (w: number, h: number) => HTMLCanvasElement}> = ({f}) => {
  const r = React.useRef<HTMLDivElement>(null); const {width, height} = useVideoConfig();
  React.useLayoutEffect(() => { const id = delayRender('estilo'); const c = f(width, height); c.style.width = c.style.height = '100%'; r.current!.replaceChildren(c); continueRender(id); return () => { (c.getContext('webgl2') as WebGL2RenderingContext | null)?.getExtension('WEBGL_lose_context')?.loseContext(); }; }, [f, width, height]);
  return <AbsoluteFill ref={r} />;
};
export const Estilos: React.FC = () => { const n = useCurrentFrame(), e = L[n]; return 'c' in e ? <Lienzo key={n} f={e.c} /> : <AbsoluteFill><e.s /></AbsoluteFill>; };
