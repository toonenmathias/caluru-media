// Estilos 3D: cada función devuelve un canvas con la misma escena hecha con OTRA técnica.
import * as THREE from 'three';
import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import {EffectComposer} from 'three/examples/jsm/postprocessing/EffectComposer.js';
import {RenderPass} from 'three/examples/jsm/postprocessing/RenderPass.js';
import {UnrealBloomPass} from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import {OutputPass} from 'three/examples/jsm/postprocessing/OutputPass.js';
import {AGUA, LARGO, TAU, azar, crearHuevo, crearOlla, entorno, materialAgua, olaAgua, paredCocina, radioHuevo, texturaCascara, texturaMadera, texturaPoros, texturaVapor} from './Huevo3D';

export type V3 = [number, number, number];
export const v3 = (a: V3) => new THREE.Vector3(...a);
export const estudio = (w: number, h: number, o: {fondo: string; cam: V3; mira: V3; fov?: number; luz?: number; env?: number; base?: string; sol?: V3; ombre?: number}) => {
  const r = new THREE.WebGLRenderer({antialias: true, preserveDrawingBuffer: true}); r.setPixelRatio(1); r.setSize(w, h, false);
  r.shadowMap.enabled = true; r.shadowMap.type = THREE.PCFSoftShadowMap; r.toneMapping = THREE.NeutralToneMapping;
  const e = new THREE.Scene(); e.background = new THREE.Color(o.fondo); e.environment = entorno(r, o.base ?? '#8d8378', 7); e.environmentIntensity = o.env ?? 0.7;
  const s = new THREE.DirectionalLight('#fff1da', o.luz ?? 2.8); s.position.set(...(o.sol ?? [-4.5, 8, 5])); s.castShadow = true; s.shadow.mapSize.set(4096, 4096); s.shadow.radius = o.ombre ?? 6; s.shadow.bias = -0.0004; s.shadow.normalBias = 0.02;
  Object.assign(s.shadow.camera, {left: -9, right: 9, top: 9, bottom: -9, near: 0.5, far: 30}); e.add(s);
  const c = new THREE.PerspectiveCamera(o.fov ?? 43, w / h, 0.1, 80); c.position.set(...o.cam); c.lookAt(v3(o.mira));
  return {r, e, c, fin: () => { r.render(e, c); return r.domElement; }};
};
export const malla = (g: THREE.BufferGeometry, m: THREE.Material, p: V3 = [0, 0, 0]) => { const x = new THREE.Mesh(g, m); x.position.set(...p); x.castShadow = x.receiveShadow = true; return x; };
export const std = (color: string, roughness = 0.6, extra: object = {}) => new THREE.MeshPhysicalMaterial({color, roughness, ...extra});
export const perfilHuevo = (n = 64, k = 1) => Array.from({length: n + 1}, (_, i) => { const y = Math.sin(-Math.PI / 2 + (Math.PI * i) / n); return new THREE.Vector2(i === 0 || i === n ? 0 : radioHuevo(y) * k, y * LARGO * k); });
export const enSup = (x: number, y: number, f = 0) => { const r = radioHuevo(y / LARGO); return new THREE.Vector3(x, y, Math.sqrt(Math.max(0, r * r - x * x)) + f); };
const perfilOlla = [[0, 0], [1.82, 0], [1.95, 0.05], [2.02, 0.18], [2.05, 0.4], [2.05, 1.62], [2.13, 1.67], [2.15, 1.72], [2.1, 1.77], [2.02, 1.73], [1.97, 1.6], [1.97, 0.2], [1.88, 0.1], [0, 0.1]];
const geoAgua = (t: number, amp = 1, nr = 70, na = 180) => {
  const g = new THREE.RingGeometry(0.001, 1.97, na, nr); g.rotateX(-Math.PI / 2); const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) p.setY(i, AGUA + olaAgua(p.getX(i), p.getZ(i), t) * amp); g.computeVertexNormals(); return g;
};
export const ruido = (x: number, y: number, z: number) => Math.sin(x * 3.1 + y * 1.7) * Math.sin(y * 2.9 - z * 2.3) * Math.sin(z * 3.3 + x * 1.1);
export const deformar = (g: THREE.BufferGeometry, k: number, f = 1, s = 0) => { const p = g.attributes.position, n = g.attributes.normal; for (let i = 0; i < p.count; i++) { const d = ruido(p.getX(i) * f + s, p.getY(i) * f, p.getZ(i) * f - s) * k; p.setXYZ(i, p.getX(i) + n.getX(i) * d, p.getY(i) + n.getY(i) * d, p.getZ(i) + n.getZ(i) * d); } g.computeVertexNormals(); return g; };
export const lienzo = (n: number, f: (g: CanvasRenderingContext2D) => void, rep = 1, color = false) => { const c = document.createElement('canvas'); c.width = c.height = n; f(c.getContext('2d')!); const t = new THREE.CanvasTexture(c); if (color) t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rep, rep); t.anisotropy = 8; return t; };
export const tubo = (ps: V3[], r: number, m: THREE.Material, seg = 60) => malla(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(ps.map(v3)), seg, r, 16), m);

// 1 · Realista
export const realista = (w: number, h: number) => {
  const {r, e, c, fin} = estudio(w, h, {fondo: '#caa77a', cam: [0.5, 5.3, 8.2], mira: [0, 1.25, 0], luz: 3, base: '#a99c8c', env: 0.8}); r.toneMappingExposure = 0.9;
  const p = paredCocina(); p.position.set(0, 2.2, -7); e.add(p);
  const mt = texturaMadera(); mt.repeat.set(7, 7); const mesa = malla(new THREE.PlaneGeometry(40, 40), std('#ffffff', 0.5, {map: mt, clearcoat: 0.2}), [0, -0.32, 0]); mesa.rotation.x = -Math.PI / 2; e.add(mesa);
  e.add(malla(new THREE.CylinderGeometry(2.75, 2.8, 0.2, 128), std('#17171a', 0.12, {clearcoat: 1}), [0, -0.21, 0]));
  e.add(crearOlla());
  const poros = texturaPoros();
  for (const [x, z, s, rot, cara] of [[-0.35, 0.35, 1, 0.1, 1], [0.95, -0.45, 0.93, 2.2, 0]] as number[][]) { const H = crearHuevo(); H.sonrisa.visible = true; H.boca.visible = false; H.grupo.position.set(x, 1.22, z); H.grupo.rotation.set(-0.42, rot, x * -0.15); H.grupo.scale.setScalar(s); if (!cara) H.grupo.children.slice(1).forEach((k) => (k.visible = false)); e.add(H.grupo); }
  // huevos fuera, para dar contexto
  for (const [x, z, a] of [[-2.75, 2.6, 1.4], [-3.4, 1.7, 0.5]]) { const m = malla(new THREE.LatheGeometry(perfilHuevo(), 80), std('#ffffff', 0.5, {map: texturaCascara(), bumpMap: poros, bumpScale: 0.6}), [x, 0.27, z]); m.rotation.set(Math.PI / 2, 0, a); e.add(m); }
  const ag = new THREE.Mesh(geoAgua(3.1), materialAgua()); e.add(ag);
  const N = 420, b = new THREE.InstancedMesh(new THREE.SphereGeometry(1, 24, 16), new THREE.MeshPhysicalMaterial({color: '#fff', roughness: 0, transparent: true, opacity: 0.3, envMapIntensity: 2.2, clearcoat: 1, depthWrite: false}), N), m4 = new THREE.Matrix4();
  for (let i = 0; i < N; i++) { const a = azar(i) * TAU, q = Math.sqrt(azar(i + 9)) * 1.9, x = Math.cos(a) * q, z = Math.sin(a) * q, s = 0.018 + azar(i + 4) ** 3 * 0.11, d = Math.hypot(x + 0.35, z - 0.35); m4.makeScale(s, s * 0.8, s).setPosition(x, AGUA + olaAgua(x, z, 3.1) - (i % 3 ? 0 : azar(i + 2) * 0.6), z); if (d < 0.6) m4.makeScale(0, 0, 0); b.setMatrixAt(i, m4); } e.add(b);
  const tv = texturaVapor(); for (let i = 0; i < 16; i++) { const s = new THREE.Sprite(new THREE.SpriteMaterial({map: tv, transparent: true, opacity: 0.3, depthWrite: false})); s.position.set((azar(i) - 0.5) * 3, 2.2 + azar(i + 2) * 3, -0.8 - azar(i + 5)); s.scale.setScalar(1.6 + azar(i + 7) * 1.8); e.add(s); }
  return fin();
};

// 2 · Corte por dentro
export const corte = (w: number, h: number) => {
  const {e, fin} = estudio(w, h, {fondo: '#e9eef0', cam: [1.4, 2.7, 9.6], mira: [0, 1.05, 0], luz: 2.6, env: 0.75, sol: [-3, 7, 7]});
  const suelo = malla(new THREE.PlaneGeometry(60, 60), std('#dfe6e8', 0.9), [0, -0.42, 0]); suelo.rotation.x = -Math.PI / 2; e.add(suelo);
  const medio = (ps: THREE.Vector2[], m: THREE.Material) => malla(new THREE.LatheGeometry(ps, 96, Math.PI / 2, Math.PI), m);
  const P = perfilOlla.map(([x, y]) => new THREE.Vector2(x, y)); e.add(medio(P, std('#c9ced2', 0.2, {metalness: 1, side: THREE.DoubleSide})));
  const plano = (ps: THREE.Vector2[], col: string, z: number, esp = true) => { const s = new THREE.Shape([...ps, ...(esp ? [...ps].reverse().map((q) => new THREE.Vector2(-q.x, q.y)) : [])]); return malla(new THREE.ShapeGeometry(s, 40), std(col, 0.45, {side: THREE.DoubleSide}), [0, 0, z]); };
  e.add(plano(P.slice(1), '#8d979d', 0.004)); // canto de la olla
  // agua cortada
  const ag = plano([new THREE.Vector2(1.88, 0.1), new THREE.Vector2(1.97, 0.2), ...Array.from({length: 40}, (_, i) => { const x = 1.97 - (i / 40) * 1.97; return new THREE.Vector2(x, 1.34 + Math.sin(x * 9) * 0.03); })], '#58b9d6', 0.0); (ag.material as THREE.MeshPhysicalMaterial).transparent = true; (ag.material as THREE.MeshPhysicalMaterial).opacity = 0.62; ag.castShadow = false; e.add(ag);
  // huevo cortado: cáscara, clara cuajándose, yema
  const H = new THREE.Group(); H.position.set(0, 0.98, 0.03); H.scale.setScalar(0.98);
  H.add(medio(perfilHuevo(), std('#d99a68', 0.5, {side: THREE.DoubleSide})));
  const capa = (k: number, col: string, z: number, ro = 0.3) => { const q = perfilHuevo(64, k), s = new THREE.Shape([...q, ...[...q].reverse().map((a) => new THREE.Vector2(-a.x, a.y))]); const m = malla(new THREE.ShapeGeometry(s, 60), std(col, ro, {clearcoat: 0.6, clearcoatRoughness: 0.25}), [0, 0, z]); return m; };
  H.add(capa(1, '#c98552', 0.004), capa(0.955, '#fffaf0', 0.01), capa(0.78, '#f4efdf', 0.014), capa(0.66, '#efe9d2', 0.018));
  const y = malla(new THREE.SphereGeometry(0.33, 64, 48), std('#f7a01c', 0.22, {clearcoat: 1, clearcoatRoughness: 0.15}), [0, -0.06, 0.02]); y.scale.z = 0.32; H.add(y);
  const ne = std('#23140d', 0.1, {clearcoat: 1}); for (const s of [-1, 1]) { const o = malla(new THREE.SphereGeometry(0.04, 24, 18), ne, [s * 0.11, 0.0, 0.118]); o.scale.set(1, 1.25, 0.5); H.add(o); const b = malla(new THREE.SphereGeometry(0.013, 12, 10), new THREE.MeshBasicMaterial({color: '#fff'}), [s * 0.11 - 0.012, 0.022, 0.138]); H.add(b); }
  const so = malla(new THREE.TorusGeometry(0.055, 0.011, 10, 30, Math.PI * 0.8), ne, [0, -0.07, 0.125]); so.rotation.z = Math.PI * 1.1; H.add(so); e.add(H);
  // calor: flechas que suben por el agua y entran al huevo
  const rojo = std('#ef4b2b', 0.35, {emissive: '#b32408', emissiveIntensity: 0.35, clearcoat: 0.5});
  const flecha = (ps: V3[]) => { const cu = new THREE.CatmullRomCurve3(ps.map(v3)); e.add(malla(new THREE.TubeGeometry(cu, 40, 0.045, 14), rojo)); const k = malla(new THREE.ConeGeometry(0.12, 0.24, 28), rojo); k.position.copy(cu.getPoint(1)); k.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), cu.getTangent(1)); e.add(k); };
  for (const s of [-1, 1]) { flecha([[s * 1.5, 0.3, 0.2], [s * 1.62, 0.75, 0.24], [s * 1.35, 1.1, 0.24], [s * 0.86, 1.02, 0.22]]); flecha([[s * 0.95, 0.24, 0.2], [s * 0.98, 0.45, 0.24], [s * 0.74, 0.64, 0.24]]); }
  for (let i = 0; i < 46; i++) { const x = (azar(i) - 0.5) * 3.6, yy = 0.2 + azar(i + 3) * 1.1, s = 0.025 + azar(i + 6) * 0.05; if ((x / 0.72) ** 2 + ((yy - 0.98) / 0.95) ** 2 < 1) continue; e.add(malla(new THREE.SphereGeometry(s, 20, 14), new THREE.MeshPhysicalMaterial({color: '#fff', transparent: true, opacity: 0.6, roughness: 0.02, envMapIntensity: 2}), [x, yy, 0.04])); }
  // llama
  for (let i = 0; i < 13; i++) { const x = -1.5 + i * 0.25; for (const [k, col] of [[1, '#2f7bff'], [0.55, '#bfe6ff']] as [number, string][]) { const f = malla(new THREE.SphereGeometry(0.1 * k, 18, 14), new THREE.MeshBasicMaterial({color: col}), [x, -0.17 - (1 - k) * 0.07, 0.3 + (k < 1 ? 0.09 : 0)]); f.scale.y = 1.7; f.castShadow = false; e.add(f); } }
  e.add(malla(new THREE.CylinderGeometry(1.7, 1.8, 0.1, 80), std('#33383c', 0.4), [0, -0.37, 0]));
  return fin();
};

// 3 · Película de animación 3D
export const pelicula = (w: number, h: number) => {
  const {r, e, fin} = estudio(w, h, {fondo: '#2b9bb0', cam: [0, 3.4, 8.6], mira: [0, 1.75, 0], luz: 3.2, env: 0.75, base: '#7a8fb0'}); r.toneMappingExposure = 1.05;
  const pa = malla(new THREE.PlaneGeometry(40, 30), new THREE.MeshBasicMaterial({map: lienzo(512, (g) => { const d = g.createRadialGradient(200, 210, 10, 256, 256, 330); d.addColorStop(0, '#ffe7a8'); d.addColorStop(0.35, '#59c3c0'); d.addColorStop(1, '#14576f'); g.fillStyle = d; g.fillRect(0, 0, 512, 512); for (let i = 0; i < 26; i++) { g.fillStyle = `rgba(255,236,180,${0.05 + azar(i) * 0.14})`; g.beginPath(); g.arc(150 + azar(i + 2) * 220, 150 + azar(i + 4) * 200, 4 + azar(i + 6) * 13, 0, TAU); g.fill(); } }, 1, true), toneMapped: false}), [0, 3, -9]); e.add(pa);
  const me = malla(new THREE.PlaneGeometry(40, 16), std('#f2a65a', 0.55), [0, -0.05, 0]); me.rotation.x = -Math.PI / 2; e.add(me);
  const contra = new THREE.DirectionalLight('#7fe3ff', 3.5); contra.position.set(5, 5, -6); e.add(contra);
  // olla esmaltada redondita
  const rojo = std('#e2352f', 0.18, {clearcoat: 1, clearcoatRoughness: 0.05, side: THREE.DoubleSide});
  const q = [[0, 0], [1.5, 0], [1.85, 0.12], [2.08, 0.5], [2.12, 0.95], [2.04, 1.4], [1.98, 1.55]].map(([x, y]) => new THREE.Vector2(x, y)); e.add(malla(new THREE.LatheGeometry(new THREE.SplineCurve(q).getPoints(60), 128), rojo));
  const cr = std('#fff3dc', 0.25, {clearcoat: 1}); const bo = malla(new THREE.TorusGeometry(2.0, 0.1, 24, 128), cr, [0, 1.58, 0]); bo.rotation.x = Math.PI / 2; e.add(bo);
  for (const s of [-1, 1]) e.add(tubo([[s * 2.0, 1.2, 0.35], [s * 2.42, 1.27, 0.3], [s * 2.55, 1.28, 0], [s * 2.42, 1.27, -0.3], [s * 2.0, 1.2, -0.35]], 0.11, cr));
  for (let i = 0; i < 9; i++) { const a = -1.2 + i * 0.3; e.add((() => { const m = malla(new THREE.SphereGeometry(0.11, 24, 16), cr, [Math.sin(a) * 2.09, 0.72, Math.cos(a) * 2.09]); m.scale.setScalar(1); m.scale.z = 1; return m; })()); }
  const ag = malla(geoAgua(3.1, 0.7), std('#4fc9ea', 0.06, {clearcoat: 1, transparent: true, opacity: 0.85}), [0, 0.3, 0]); ag.castShadow = false; e.add(ag);
  // espuma redondita
  const es = std('#f4fdff', 0.25, {clearcoat: 0.6, sheen: 1}); for (let i = 0; i < 90; i++) { const a = azar(i) * TAU, d = i < 40 ? 1.0 + azar(i + 1) * 0.12 : 1.1 + azar(i + 1) * 0.8, s = 0.05 + azar(i + 8) * 0.13; e.add(malla(new THREE.SphereGeometry(s, 24, 18), es, [Math.cos(a) * d, 1.36 + s * 0.3, Math.sin(a) * d])); }
  // huevo personaje
  const H = new THREE.Group(); H.position.set(0, 2.05, 0.1); H.scale.setScalar(1.5); H.rotation.set(-0.05, 0.08, -0.08);
  H.add(malla(new THREE.LatheGeometry(perfilHuevo(80), 96), std('#ffc793', 0.42, {sheen: 1, sheenColor: new THREE.Color('#ff9a6b'), sheenRoughness: 0.5, clearcoat: 0.25})));
  for (const s of [-1, 1]) {
    const o = new THREE.Group(); o.position.copy(enSup(s * 0.2, 0.2, -0.1)); o.rotation.y = s * 0.2;
    o.add(malla(new THREE.SphereGeometry(0.19, 48, 36), std('#ffffff', 0.08, {clearcoat: 1})));
    const iris = malla(new THREE.SphereGeometry(0.112, 40, 30), std('#2a8f5b', 0.15, {clearcoat: 1}), [-s * 0.028, 0.012, 0.105]); iris.scale.z = 0.8; o.add(iris);
    const pu = malla(new THREE.SphereGeometry(0.066, 32, 24), std('#0d0a08', 0.05, {clearcoat: 1}), [-s * 0.034, 0.014, 0.155]); pu.scale.z = 0.7; o.add(pu);
    o.add(malla(new THREE.SphereGeometry(0.026, 16, 12), new THREE.MeshBasicMaterial({color: '#fff'}), [-s * 0.034 - 0.035, 0.06, 0.2]));
    const pa2 = malla(new THREE.SphereGeometry(0.2, 40, 20, 0, TAU, 0, Math.PI * 0.25), std('#f5ae78', 0.5)); pa2.rotation.x = 0.12; o.add(pa2);
    H.add(o);
    const ce = tubo([[s * 0.08, 0.46, 0.47], [s * 0.2, 0.52, 0.42], [s * 0.33, 0.47, 0.32]], 0.024, std('#8a4a22', 0.7)); H.add(ce);
    const me2 = malla(new THREE.CircleGeometry(0.09, 32), new THREE.MeshBasicMaterial({color: '#ff6a55', transparent: true, opacity: 0.4, depthWrite: false})); me2.position.copy(enSup(s * 0.38, -0.04, 0.012)); me2.rotation.y = s * 0.7; me2.castShadow = false; H.add(me2);
    // bracitos agarrados al borde
    const piel = std('#ffc793', 0.45); e.add(tubo([[s * 0.86, 1.85, 0.35], [s * 1.2, 2.12, 0.75], [s * 1.18, 1.95, 1.3], [s * 1.1, 1.75, 1.68]], 0.085, piel)); for (let k = -1; k <= 1; k++) e.add((() => { const d = malla(new THREE.CapsuleGeometry(0.075, 0.14, 8, 16), piel, [s * 1.08 + k * 0.14, 1.64, 1.76]); d.rotation.x = 0.35; return d; })());
  }
  const bs = new THREE.Shape(); bs.moveTo(-0.17, 0.05); bs.quadraticCurveTo(0, 0.0, 0.17, 0.05); bs.quadraticCurveTo(0.12, -0.17, 0, -0.17); bs.quadraticCurveTo(-0.12, -0.17, -0.17, 0.05);
  const pega = (g: THREE.BufferGeometry, f: number, dy: number) => { const p = g.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), yy = p.getY(i) + dy; p.setXYZ(i, x, yy, enSup(x, yy, f).z); } g.computeVertexNormals(); return g; };
  H.add(malla(pega(new THREE.ShapeGeometry(bs, 30), 0.012, -0.1), std('#7a1420', 0.4, {side: THREE.DoubleSide})));
  const di = new THREE.Shape(); di.moveTo(-0.14, 0.035); di.quadraticCurveTo(0, -0.006, 0.14, 0.035); di.lineTo(0.12, -0.012); di.quadraticCurveTo(0, -0.045, -0.12, -0.012); H.add(malla(pega(new THREE.ShapeGeometry(di, 30), 0.02, -0.1), std('#ffffff', 0.2, {side: THREE.DoubleSide})));
  const le = new THREE.Shape(); le.absellipse(0, -0.125, 0.075, 0.036, 0, TAU, false, 0); H.add(malla(pega(new THREE.ShapeGeometry(le, 30), 0.02, -0.1), std('#ff6f78', 0.35, {side: THREE.DoubleSide})));
  e.add(H); return fin();
};

// 4 · Plastilina
export const plastilina = (w: number, h: number) => {
  const {e, fin} = estudio(w, h, {fondo: '#f4c6cf', cam: [0.4, 3.9, 8.9], mira: [0, 1.45, 0], luz: 3, env: 0.4, ombre: 4});
  const huella = lienzo(1024, (g) => { g.fillStyle = '#808080'; g.fillRect(0, 0, 1024, 1024); for (let i = 0; i < 16; i++) { const x = azar(i) * 1024, y = azar(i + 5) * 1024, a = azar(i + 8) * 3; g.save(); g.translate(x, y); g.rotate(a); g.beginPath(); g.ellipse(0, 0, 80, 110, 0, 0, TAU); g.clip(); for (let r = 5; r < 130; r += 9) { g.strokeStyle = 'rgba(20,20,20,.55)'; g.lineWidth = 4; g.beginPath(); g.ellipse(Math.sin(r) * 2, 12, r * 0.75, r, 0, 0, TAU); g.stroke(); } g.restore(); } for (let i = 0; i < 900; i++) { g.fillStyle = `rgba(${azar(i) > 0.5 ? 255 : 0},${azar(i) > 0.5 ? 255 : 0},0,.1)`; g.beginPath(); g.ellipse(azar(i + 1) * 1024, azar(i + 2) * 1024, 14 * azar(i + 3), 4, azar(i) * 6, 0, TAU); g.fill(); } }, 1);
  const pl = (c: string) => std(c, 0.58, {bumpMap: huella, bumpScale: 2.2, sheen: 0.4});
  const pega = (g: THREE.BufferGeometry, c: string, p: V3, k = 0.05, f = 1, s = 0) => { const m = malla(deformar(g, k, f, s), pl(c), p); e.add(m); return m; };
  const su = malla(new THREE.PlaneGeometry(40, 40, 60, 60), pl('#e79aa9'), [0, -0.1, 0]); su.rotation.x = -Math.PI / 2; e.add(su);
  pega(new THREE.LatheGeometry(new THREE.SplineCurve([[0, 0], [1.75, 0.02], [2, 0.3], [2.04, 1], [2.02, 1.5], [1.8, 1.55], [1.75, 1.1], [0, 1]].map(([x, y]) => new THREE.Vector2(x, y))).getPoints(60), 96), '#3d7bd9', [0, 0, 0], 0.07, 0.9);
  const bo = pega(new THREE.TorusGeometry(1.95, 0.15, 24, 120), '#2f62b8', [0, 1.55, 0], 0.05, 1.6); bo.rotation.x = Math.PI / 2;
  for (const s of [-1, 1]) { const a = pega(new THREE.TorusGeometry(0.32, 0.13, 20, 48), '#2f62b8', [s * 2.2, 1.12, 0], 0.05, 2, s); a.rotation.y = 0.5 * s; }
  // agua: churros enrollados en espiral
  const esp: V3[] = []; for (let i = 0; i < 260; i++) { const a = i * 0.2, r = 0.62 + (i / 260) * 1.18; esp.push([Math.cos(a) * r, 1.27 + Math.sin(i * 0.7) * 0.03, Math.sin(a) * r]); }
  e.add(tubo(esp, 0.105, pl('#8fd8ee'), 1400)); e.add(tubo(esp.map(([x, y, z]) => [x * 1.02, y + 0.07, z * 1.02] as V3).filter((_, i) => i % 40 < 13).slice(0, 13), 0.05, pl('#ffffff')));
  const H = new THREE.Group(); H.position.set(0, 1.98, 0.1); H.rotation.z = 0.1; H.scale.setScalar(1.25);
  H.add(malla(deformar(new THREE.LatheGeometry(perfilHuevo(80), 96), 0.035, 1.5), pl('#fbe3c0')));
  for (const s of [-1, 1]) { const o = malla(deformar(new THREE.SphereGeometry(0.14, 32, 24), 0.012, 5, s), pl('#ffffff')); o.position.copy(enSup(s * 0.2, 0.2, 0.0)); o.scale.z = 0.6; H.add(o); const p = malla(new THREE.SphereGeometry(0.065, 24, 18), pl('#1d1a1a')); p.position.copy(enSup(s * 0.2 + 0.03, 0.19, 0.075)); p.scale.z = 0.5; H.add(p); const m = malla(new THREE.SphereGeometry(0.09, 24, 18), pl('#f0796d')); m.position.copy(enSup(s * 0.37, -0.03, 0)); m.scale.z = 0.35; m.rotation.y = s * 0.7; H.add(m); }
  H.add(tubo([-0.17, -0.09, 0, 0.09, 0.17].map((x) => { const y = -0.18 + x * x * 3.6, p = enSup(x, y, 0.012); return [p.x, p.y, p.z] as V3; }), 0.024, pl('#8f2f2a'))); e.add(H);
  for (let i = 0; i < 26; i++) { const a = azar(i) * TAU, d = 1.0 + azar(i + 2) * 0.9, s = 0.06 + azar(i + 4) * 0.1; pega(new THREE.SphereGeometry(s, 24, 18), i % 3 ? '#d8f3fb' : '#8fd8ee', [Math.cos(a) * d, 1.4 + (i % 4 === 0 && Math.sin(a) < 0 ? 0.4 + azar(i + 7) * 1.2 : 0), Math.sin(a) * d], 0.02, 5, i); }
  // vapor de churritos
  for (const [x, z] of [[-1.35, -0.7], [1.3, -0.8], [0.1, -1.4]]) e.add(tubo(Array.from({length: 9}, (_, i) => [x + Math.sin(i * 0.95) * 0.2, 1.9 + i * 0.27, z] as V3), 0.075, pl('#fff6f4')));
  for (let i = 0; i < 9; i++) { const a = -1.3 + i * 0.32; const f = pega(new THREE.ConeGeometry(0.2, 0.55, 24, 8), i % 2 ? '#f7a823' : '#ee5a2a', [Math.sin(a) * 2.15, 0.17, Math.cos(a) * 2.15], 0.04, 4, i); f.rotation.z = (azar(i) - 0.5) * 0.4; }
  return fin();
};

// 5 · Ganchillo (cada punto de lana es una pieza)
export const lana = (w: number, h: number) => {
  const {e, fin} = estudio(w, h, {fondo: '#efe3d0', cam: [0.3, 4.0, 8.6], mira: [0, 1.4, 0], luz: 3, env: 0.45});
  const hilo = lienzo(128, (g) => { g.fillStyle = '#999'; g.fillRect(0, 0, 128, 128); for (let i = -10; i < 24; i++) { g.strokeStyle = i % 2 ? 'rgba(0,0,0,.5)' : 'rgba(255,255,255,.5)'; g.lineWidth = 4; g.beginPath(); g.moveTo(i * 10, 0); g.lineTo(i * 10 + 60, 128); g.stroke(); } }, 1);
  const mat = () => std('#ffffff', 0.95, {bumpMap: hilo, bumpScale: 2, sheen: 1, sheenRoughness: 0.8, sheenColor: new THREE.Color('#ffffff')});
  const tejer = (ps: {p: THREE.Vector3; n: THREE.Vector3; u: THREE.Vector3; a: number; c: string}[], dest: THREE.Object3D) => {
    const im = new THREE.InstancedMesh(new THREE.SphereGeometry(1, 12, 9), mat(), ps.length * 2), B = new THREE.Matrix4(), col = new THREE.Color(); im.castShadow = im.receiveShadow = true; im.frustumCulled = false;
    ps.forEach(({p, n, u, a, c}, i) => { const v = n.clone().cross(u).normalize().multiplyScalar(-1); if (v.y < 0) v.multiplyScalar(-1); for (const s of [-1, 1]) { const l = v.clone().multiplyScalar(0.82).addScaledVector(u, s * 0.57).normalize(), t = l.clone().cross(n).normalize(); const o = p.clone().addScaledVector(u, s * a * 0.24); B.makeBasis(t.multiplyScalar(a * 0.24), l.multiplyScalar(a * 0.62), n.clone().multiplyScalar(a * 0.3)).setPosition(o); const k = i * 2 + (s > 0 ? 1 : 0); im.setMatrixAt(k, B); im.setColorAt(k, col.set(c).multiplyScalar(0.88 + azar(k) * 0.16)); } });
    dest.add(im);
  };
  const vuelta = (perf: (t: number) => [number, number], filas: number, a: number, color: (y: number, ang: number, i: number) => string) => { const out = []; for (let i = 0; i < filas; i++) { const t = (i + 0.5) / filas, [r, y] = perf(t), [r2, y2] = perf(t + 0.004), nn = Math.max(5, Math.round((TAU * r) / a)); const dr = r2 - r, dy = y2 - y, L = Math.hypot(dr, dy) || 1; for (let j = 0; j < nn; j++) { const g = (j / nn) * TAU, s = Math.sin(g), c = Math.cos(g); out.push({p: new THREE.Vector3(s * r, y, c * r), n: new THREE.Vector3((s * dy) / L, -dr / L, (c * dy) / L), u: new THREE.Vector3(c, 0, -s), a, c: color(y, g, i)}); } } return out; };
  const olla = new THREE.Group(); e.add(olla); e.add(malla(new THREE.CylinderGeometry(1.95, 1.9, 1.5, 64, 1, true), std('#8a3328', 1, {side: THREE.DoubleSide}), [0, 0.75, 0]));
  tejer(vuelta((t) => [1.98 + Math.sin(t * Math.PI) * 0.12, 0.02 + t * 1.55], 15, 0.15, (y, g, i) => (i === 7 || i === 9 ? '#fff1d8' : i === 8 && Math.floor((g / TAU) * 44) % 2 ? '#fff1d8' : '#cf4a3a')), olla);
  const bor = malla(new THREE.TorusGeometry(2.0, 0.11, 16, 140), std('#fff1d8', 0.95, {bumpMap: hilo, bumpScale: 3}), [0, 1.6, 0]); bor.rotation.x = Math.PI / 2; e.add(bor);
  // agua: disco tejido
  const ag = []; for (let i = 0; i < 15; i++) { const r = 0.2 + i * 0.12, n = Math.max(6, Math.round((TAU * r) / 0.14)); for (let j = 0; j < n; j++) { const g = (j / n) * TAU + i * 0.1; ag.push({p: new THREE.Vector3(Math.sin(g) * r, 1.3 + Math.sin(r * 9 + g * 3) * 0.05, Math.cos(g) * r), n: new THREE.Vector3(0, 1, 0), u: new THREE.Vector3(Math.cos(g), 0, -Math.sin(g)), a: 0.14, c: (i + j) % 7 === 0 ? '#ffffff' : i % 3 ? '#6fc4d8' : '#9adbe8'}); } } tejer(ag, e); e.add(malla(new THREE.CylinderGeometry(1.95, 1.95, 0.1, 60), std('#3f93a8', 1), [0, 1.2, 0]));
  const H = new THREE.Group(); H.position.set(0, 2.02, 0.15); H.scale.setScalar(1.35); H.rotation.set(-0.08, 0.05, -0.1); H.add(malla(new THREE.LatheGeometry(perfilHuevo(60, 0.975), 64), std('#c98f5c', 1)));
  tejer(vuelta((t) => { const y = Math.sin(-Math.PI / 2 + Math.PI * (0.02 + t * 0.96)); return [radioHuevo(y), y * LARGO]; }, 27, 0.088, () => '#eebd8a'), H);
  for (const s of [-1, 1]) { const b = malla(new THREE.CylinderGeometry(0.1, 0.1, 0.045, 40), std('#2b1d18', 0.25, {clearcoat: 1})); b.position.copy(enSup(s * 0.2, 0.17, 0.045)); b.rotation.x = Math.PI / 2; b.rotation.z = -s * 0.3; H.add(b); for (const [dx, dy] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) { const a = malla(new THREE.SphereGeometry(0.014, 12, 10), std('#f3e6d0', 0.8)); a.position.copy(enSup(s * 0.2 + dx * 0.026, 0.17 + dy * 0.026, 0.07)); H.add(a); } const pts: V3[] = []; for (let k = 0; k < 26; k++) { const g = k * 0.75, r = k * 0.0034, p = enSup(s * 0.37 + Math.cos(g) * r, -0.05 + Math.sin(g) * r * 0.8, 0.04); pts.push([p.x, p.y, p.z]); } H.add(tubo(pts, 0.013, std('#e8705f', 1), 160)); }
  H.add(tubo([-0.12, -0.06, 0, 0.06, 0.12].map((x) => { const p = enSup(x, -0.13 + x * x * 5, 0.042); return [p.x, p.y, p.z] as V3; }), 0.018, std('#5a2a20', 1, {bumpMap: hilo}))); e.add(H);
  // ovillo y pompones de espuma
  for (let k = 0; k < 16; k++) { const a = azar(k) * TAU, d = 1.05 + azar(k + 3) * 0.7, g = new THREE.Group(); g.position.set(Math.cos(a) * d, 1.42, Math.sin(a) * d); const s = 0.07 + azar(k + 6) * 0.07; tejer(vuelta((t) => { const y = -Math.cos(t * Math.PI); return [Math.sqrt(1 - y * y) * s, y * s]; }, 5, 0.05, () => '#ffffff'), g); e.add(g); }
  const ov = new THREE.Group(); ov.position.set(-2.5, 0.42, 2.0); for (let k = 0; k < 34; k++) { const t = malla(new THREE.TorusGeometry(0.5, 0.032, 10, 70), std('#6fc4d8', 0.95, {bumpMap: hilo, bumpScale: 2})); t.rotation.set(azar(k) * 3 + (k % 3), azar(k + 4) * 3, 0); ov.add(t); } e.add(ov); e.add(tubo([[-2.3, 0.0, 2.4], [-1.4, 0, 3.0], [-0.4, 0, 2.7], [0.6, 0, 3.1], [1.9, 0, 2.7]], 0.035, std('#6fc4d8', 0.95, {bumpMap: hilo})));
  const su = malla(new THREE.PlaneGeometry(40, 40), std('#e2cfb0', 1), [0, -0.05, 0]); su.rotation.x = -Math.PI / 2; e.add(su); return fin();
};

// 6 · Papel recortado en capas
export const papel = (w: number, h: number) => {
  const r = new THREE.WebGLRenderer({antialias: true, preserveDrawingBuffer: true}); r.setPixelRatio(1); r.setSize(w, h, false); r.shadowMap.enabled = true; r.shadowMap.type = THREE.PCFSoftShadowMap;
  const e = new THREE.Scene(); e.add(new THREE.AmbientLight('#fff', 1.75)); const s = new THREE.DirectionalLight('#fff4e0', 1.75); s.position.set(-5, 8, 9); s.castShadow = true; s.shadow.mapSize.set(4096, 4096); s.shadow.radius = 5; s.shadow.normalBias = 0.01; Object.assign(s.shadow.camera, {left: -9, right: 9, top: 11, bottom: -11, near: 0.1, far: 40}); e.add(s);
  const c = new THREE.OrthographicCamera(-4.5, 4.5, 8, -8, 0.1, 50); c.position.z = 20;
  const gr = lienzo(512, (g) => { g.fillStyle = '#888'; g.fillRect(0, 0, 512, 512); for (let i = 0; i < 9000; i++) { g.strokeStyle = `rgba(${azar(i) > 0.5 ? '255,255,255' : '0,0,0'},.16)`; const x = azar(i + 1) * 512, y = azar(i + 2) * 512, a = azar(i + 3) * 6; g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(a) * 9, y + Math.sin(a) * 9); g.stroke(); } }, 0.5);
  const capa = (ps: [number, number][] | THREE.Shape, col: string, z: number, x = 0, y = 0, hueco?: [number, number][]) => { const sh = Array.isArray(ps) ? new THREE.Shape(ps.map(([a, b]) => new THREE.Vector2(a, b))) : ps; if (hueco) sh.holes.push(new THREE.Path(hueco.map(([a, b]) => new THREE.Vector2(a, b)))); const m = malla(new THREE.ExtrudeGeometry(sh, {depth: 0.035, bevelEnabled: true, bevelSize: 0.008, bevelThickness: 0.008, bevelSegments: 1, curveSegments: 48}), new THREE.MeshStandardMaterial({color: col, roughness: 1, bumpMap: gr, bumpScale: 1.3}), [x, y, z]); e.add(m); return m; };
  const cir = (R: number, f = 0, k = 0, n = 180): [number, number][] => Array.from({length: n}, (_, i) => { const a = (i / n) * TAU; const q = R + f * Math.sin(a * k + R * 3); return [Math.cos(a) * q, Math.sin(a) * q]; });
  const caja: [number, number][] = [[-6, -9], [6, -9], [6, 9], [-6, 9]];
  capa(caja, '#ffd98a', -0.2); ['#ffc46b', '#f9a75a', '#f0854f', '#d9603f', '#a93f35'].forEach((k, i) => capa(caja, k, i * 0.2, 0, 0.9, cir(2.75 + i * 0.52, 0.12 + i * 0.03, 9 + i)));
  const huevo = (k: number): [number, number][] => { const o: [number, number][] = []; for (let i = 0; i <= 60; i++) { const y = Math.sin(-Math.PI / 2 + (Math.PI * i) / 60); o.push([radioHuevo(y) * k, y * LARGO * k]); } return [...o, ...o.slice(1, -1).reverse().map(([a, b]) => [-a, b] as [number, number])]; };
  const onda = (y: number, a: number, k: number, f: number, an: number, ba: number): [number, number][] => [[-an, ba], [an, ba], ...Array.from({length: 90}, (_, i) => { const x = an - (i / 89) * an * 2; return [x, y + Math.sin(x * k + f) * a] as [number, number]; })];
  // vapor
  for (const [x, y, k, g] of [[-1.7, 3.6, 1, '#fff3e0'], [1.75, 4.1, -1, '#ffffff'], [0.1, 5.2, 1, '#ffe9cf']] as [number, number, number, string][]) { const L: [number, number][] = [], R: [number, number][] = []; for (let i = 0; i <= 50; i++) { const t = i / 50, q = Math.sin(t * 7) * 0.32 * k, an = 0.23 * Math.sin(Math.PI * Math.min(1, t * 0.93 + 0.07)); L.push([q - an, t * 2.3 - 1.1]); R.unshift([q + an, t * 2.3 - 1.1]); } capa([...L, ...R], g, 1.05, x, y); }
  capa(onda(0.25, 0.16, 2.6, 0, 2.75, -1.8), '#2f8fa8', 1.15); capa(onda(-0.05, 0.17, 2.9, 1.4, 2.75, -1.8), '#58b7c9', 1.35);
  capa(huevo(1.92), '#f3c08d', 1.6, 0.05, 1.05).rotation.z = 0.07; const br = capa(huevo(1.62), '#fbd3a6', 1.7, -0.1, 1.12); br.rotation.z = 0.07;
  for (const q of [-1, 1]) { capa(cir(0.17), '#3a221a', 1.8, q * 0.42 - 0.05, 1.45); capa(cir(0.055), '#ffffff', 1.86, q * 0.42 - 0.11, 1.52); capa(cir(0.17), '#f0806a', 1.8, q * 0.74 - 0.04, 1.05); }
  const so: [number, number][] = []; for (let i = 0; i <= 24; i++) { const a = Math.PI + (i / 24) * Math.PI; so.push([Math.cos(a) * 0.23, Math.sin(a) * 0.2]); } capa([...so, [0.23, 0.05], [-0.23, 0.05]], '#8a2d2a', 1.8, -0.02, 1.13);
  capa(onda(-0.38, 0.17, 2.4, 2.6, 2.75, -1.8), '#8fd8e0', 1.95); capa(onda(-0.72, 0.13, 3.2, 0.6, 2.75, -1.8), '#c9f0f0', 2.1);
  for (let i = 0; i < 15; i++) capa(cir(0.07 + azar(i) * 0.13), i % 2 ? '#ffffff' : '#dff7f7', 2.2 + azar(i + 4) * 0.12, (azar(i + 2) - 0.5) * 4.7, -0.42 - azar(i + 8) * 0.3 + (i % 5 === 0 ? 1.6 + azar(i) * 1.3 : 0));
  const ol = new THREE.Shape(); ol.moveTo(-2.75, -0.85); ol.lineTo(2.75, -0.85); ol.lineTo(2.68, -3.6); ol.quadraticCurveTo(2.6, -4.25, 1.9, -4.25); ol.lineTo(-1.9, -4.25); ol.quadraticCurveTo(-2.6, -4.25, -2.68, -3.6);
  for (const q of [-1, 1]) { const a = capa(cir(0.62), '#1f4a63', 2.2, q * 2.95, -1.75, cir(0.33).reverse()); a.scale.y = 0.8; }
  capa(ol, '#2b6483', 2.35); capa([[-2.95, -1.05], [2.95, -1.05], [2.95, -0.72], [-2.95, -0.72]], '#3c82a5', 2.5);
  for (let i = 0; i < 7; i++) capa(cir(0.2, 0.05, 5), '#ffd98a', 2.5, -2.1 + i * 0.7, -2.5); capa(onda(-3.2, 0.1, 4.5, 0, 2.63, -3.45), '#3c82a5', 2.48);
  for (let i = 0; i < 9; i++) for (const [k, g, z] of [[1, '#e8432e', 2.0], [0.62, '#ffb02e', 2.6]] as [number, string, number][]) { const f = new THREE.Shape(), H = (0.9 + azar(i) * 0.5) * k, W = 0.36 * k; f.moveTo(0, H); f.bezierCurveTo(W * 0.3, H * 0.6, W * 1.3, H * 0.4, W, 0); f.bezierCurveTo(W * 0.7, -0.25 * k, -W * 0.7, -0.25 * k, -W, 0); f.bezierCurveTo(-W * 1.2, H * 0.4, -W * 0.2, H * 0.5, 0, H); capa(f, g, z, -2.4 + i * 0.6, -5.1); }
  capa(onda(-5.4, 0.07, 1.2, 0, 6, -9), '#5e2a2c', 2.8); capa(onda(-6.4, 0.09, 1.5, 2, 6, -9), '#43191f', 3.0);
  r.render(e, c); return r.domElement;
};

// 7 · Facetado (pocos polígonos)
export const facetas = (w: number, h: number) => {
  const {r, e, fin} = estudio(w, h, {fondo: '#2d2a5c', cam: [4.6, 5.4, 7.4], mira: [0, 1.0, 0], luz: 3.4, env: 0.35, base: '#56538f'}); r.toneMappingExposure = 1.1;
  const f = (g: THREE.BufferGeometry, k: number, s = 0) => { const n = g.index ? g.toNonIndexed() : g, p = n.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i), q = Math.round(x * 97) + Math.round(y * 57) * 3 + Math.round(z * 41) * 7 + s; p.setXYZ(i, x + (azar(q) - 0.5) * k, y + (azar(q + 1) - 0.5) * k, z + (azar(q + 2) - 0.5) * k); } n.computeVertexNormals(); return n; };
  const m = (c: string, x: object = {}) => std(c, 0.55, {flatShading: true, side: THREE.DoubleSide, ...x});
  const colorea = (g: THREE.BufferGeometry, a: string, b: string) => { const p = g.attributes.position, C: number[] = [], A = new THREE.Color(a), B = new THREE.Color(b); for (let i = 0; i < p.count; i += 3) { const k = A.clone().lerp(B, azar(i * 0.37)); for (let j = 0; j < 3; j++) C.push(k.r, k.g, k.b); } g.setAttribute('color', new THREE.Float32BufferAttribute(C, 3)); return g; };
  const isla = malla(colorea(f(new THREE.CylinderGeometry(3.6, 2.1, 1.6, 11, 3), 0.3), '#6fbf73', '#3f9a77'), m('#fff', {vertexColors: true}), [0, -0.98, 0]); e.add(isla); e.add(malla(colorea(f(new THREE.ConeGeometry(2.2, 2.4, 9, 3), 0.4), '#8a5a4a', '#5b3b4a'), m('#fff', {vertexColors: true}), [0, -2.9, 0])); e.children.at(-1)!.rotation.x = Math.PI;
  e.add(malla(colorea(f(new THREE.LatheGeometry([[0, 0], [1.7, 0], [1.95, 0.5], [2, 1.55], [2.15, 1.7], [1.9, 1.7], [1.8, 1.1], [0, 1]].map(([x, y]) => new THREE.Vector2(x, y)), 13), 0.06), '#ff7a59', '#e24e5a'), m('#fff', {vertexColors: true})));
  for (const s of [-1, 1]) { const a = malla(f(new THREE.TorusGeometry(0.36, 0.11, 5, 9), 0.02), m('#ffd166'), [s * 2.12, 1.2, 0]); e.add(a); }
  const ag = new THREE.RingGeometry(0.01, 1.9, 15, 6); ag.rotateX(-Math.PI / 2); e.add(malla(colorea(f(ag, 0.24), '#4fd1e8', '#2a94d6'), m('#fff', {vertexColors: true, roughness: 0.2}), [0, 1.34, 0]));
  const H = new THREE.Group(); H.position.set(0, 2.02, 0); H.rotation.set(-0.1, 0.56, 0); H.scale.setScalar(1.35); const gh = f(new THREE.LatheGeometry(perfilHuevo(8), 11), 0.035); H.add(malla(colorea(gh, '#ffe3bf', '#ffc98f'), m('#fff', {vertexColors: true})));
  for (const s of [-1, 1]) { const o = malla(new THREE.OctahedronGeometry(0.1), m('#2a1b2e')); o.position.copy(enSup(s * 0.2, 0.16, 0.01)); o.scale.set(0.85, 1.25, 0.5); H.add(o); const b = malla(new THREE.TetrahedronGeometry(0.03), new THREE.MeshBasicMaterial({color: '#fff'})); b.position.copy(enSup(s * 0.2 - 0.02, 0.21, 0.06)); H.add(b); const c = malla(new THREE.CircleGeometry(0.08, 5), m('#ff8a7a')); c.position.copy(enSup(s * 0.36, -0.03, 0.025)); c.rotation.y = s * 0.7; H.add(c); }
  const bo = malla(new THREE.ConeGeometry(0.085, 0.1, 3), m('#a0304a')); bo.position.copy(enSup(0, -0.04, 0.02)); bo.rotation.set(Math.PI, Math.PI, 0); bo.scale.z = 0.4; H.add(bo); e.add(H);
  for (let i = 0; i < 34; i++) { const a = azar(i) * TAU, d = 0.95 + azar(i + 1) * 0.9, up = i % 3 === 0 ? 0.4 + azar(i + 5) * 1.7 : 0; const g = malla(new THREE.IcosahedronGeometry(0.06 + azar(i + 3) * 0.1, 0), m(i % 2 ? '#d9f8ff' : '#7fe0f0'), [Math.cos(a) * d * (up ? 1.25 : 1), 1.5 + up, up ? -Math.abs(Math.sin(a) * d) : Math.sin(a) * d]); g.rotation.set(i, i * 2, 0); e.add(g); }
  for (let i = 0; i < 9; i++) { const c = malla(new THREE.IcosahedronGeometry(0.3 + azar(i) * 0.3, 0), m('#f3ecff', {transparent: true, opacity: 0.9}), [-0.9 + azar(i + 1) * 1.8, 3.9 + i * 0.27, -0.7 + azar(i + 2)]); c.rotation.set(i, i, 0); c.scale.y = 0.7; e.add(c); }
  for (let i = 0; i < 12; i++) { const a = (i / 12) * TAU, k = malla(new THREE.ConeGeometry(0.2, 0.6 + azar(i) * 0.3, 4), m(i % 2 ? '#ffb703' : '#ff5a36', {emissive: '#ff4a10', emissiveIntensity: 0.6}), [Math.cos(a) * 2.2, 0.1, Math.sin(a) * 2.2]); k.castShadow = false; e.add(k); }
  for (const [x, z, s] of [[-2.9, 0.9, 1], [-2.5, -1.7, 1.3], [2.6, -1.6, 1.1]]) { e.add(malla(f(new THREE.ConeGeometry(0.45 * s, 1.1 * s, 6), 0.05), m('#2f8f6b'), [x, 0.45 * s, z])); e.add(malla(f(new THREE.ConeGeometry(0.33 * s, 0.8 * s, 6), 0.05), m('#49b07a'), [x, 0.95 * s, z])); }
  return fin();
};

// 8 · Cubitos
export const cubos = (w: number, h: number) => {
  const {r, e, fin} = estudio(w, h, {fondo: '#8fd0f5', cam: [2.6, 7.2, 11], mira: [0, 1.3, 0], luz: 3.2, env: 0.5, fov: 37}); r.toneMappingExposure = 1.05;
  const D = 0.135, mapa = new Map<string, string>(), pon = (x: number, y: number, z: number, c: string) => mapa.set(`${x},${y},${z}`, c), G = 0.2;
  for (let x = -26; x <= 26; x++) for (let z = -26; z <= 26; z++) for (let y = -4; y <= 0; y++) if (Math.max(Math.abs(x), Math.abs(z)) <= 24) pon(x, y, z, y === 0 ? ((Math.floor((x + 40) / 5) + Math.floor((z + 40) / 5)) % 2 ? '#f4e9d2' : '#e3a869') : '#a86a3c');
  for (let x = -20; x <= 20; x++) for (let z = -20; z <= 20; z++) { const q = Math.hypot(x, z); for (let y = 2; y <= 14; y++) { if (q > 14 && q <= 15.4) pon(x, y, z, y >= 13 ? '#5b6b7d' : '#3f4d5e'); else if (q <= 14 && y === 2) pon(x, y, z, '#3f4d5e'); else if (q <= 14 && y === 11) pon(x, y, z, azar(x * 7 + z * 13) > 0.86 ? '#ffffff' : azar(x * 3 + z * 5) > 0.5 ? '#3fa9f5' : '#57b9fa'); } if (q > 12 && q <= 16.5) pon(x, 1, z, azar(x + z * 3) > 0.5 ? '#ff7a1a' : '#ffd23f'); }
  for (const s of [-1, 1]) for (let k = -3; k <= 3; k++) for (const d of [16, 17, 18]) if (d === 18 || Math.abs(k) === 3) for (const y of [10, 11]) pon(s * d, y, k, '#5b6b7d');
  for (let x = -7; x <= 7; x++) for (let z = -7; z <= 7; z++) for (let y = -9; y <= 9; y++) { const yy = y / 9.4, R = Math.abs(yy) < 1 ? (radioHuevo(yy) / 0.62) * 6.7 : 0; if (Math.hypot(x, z) <= R) pon(x, y + 18, z, azar(x * 3 + y * 7 + z) > 0.8 ? '#f2cfa0' : '#ffe2b8'); }
  // cara orientada a la cámara: se pinta la capa exterior según el ángulo
  mapa.forEach((_, k) => { const [x, y, z] = k.split(',').map(Number); const yy = y - 18; if (y < 9 || Math.hypot(x, z) > 7 || yy > 9) return; const u = x * Math.cos(G * 0.8) - z * Math.sin(G * 0.8), v = x * Math.sin(G * 0.8) + z * Math.cos(G * 0.8); if (v < 3.2 || Math.hypot(x, z) < (radioHuevo(yy / 9.4) / 0.62) * 6.7 - 1.45) return; const a = Math.abs(Math.round(u)); if ((a === 3 || a === 2) && yy >= 2 && yy <= 4) mapa.set(k, Math.round(u) % 5 === (u < 0 ? -3 : 2) && yy === 4 ? '#ffffff' : '#2b1a14'); if ((a === 5 || a === 4) && yy === 0) mapa.set(k, '#ff8f80'); if ((a <= 1 && yy === -1) || (a === 2 && yy === 0)) mapa.set(k, '#8f2330'); });
  for (let i = 0; i < 46; i++) { const a = azar(i) * TAU, d = 8.5 + azar(i + 1) * 5.5, y = i % 2 ? 12 : 13 + Math.floor(azar(i + 2) * 13); if (Math.sin(a) > 0 && (y > 12 || Math.abs(Math.cos(a) * d) < 7)) continue; pon(Math.round(Math.cos(a) * d), y, Math.round(Math.sin(a) * d), i % 3 ? '#d6f1ff' : '#7cc9fb'); }
  const nube = (X: number, Y: number, Z: number) => { for (let x = -5; x <= 5; x++) for (let z = -2; z <= 2; z++) for (let y = 0; y <= 2; y++) if (Math.abs(x) + y * 2 + Math.abs(z) < 7) pon(x + X, y + Y, z + Z, '#ffffff'); }; nube(-9, 33, -8); nube(9, 37, -9); nube(-2, 41, -4);
  const vis = [...mapa].filter(([k]) => { const [x, y, z] = k.split(',').map(Number); return ![[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]].every(([a, b, c]) => mapa.has(`${x + a},${y + b},${z + c}`)); });
  const im = new THREE.InstancedMesh(new RoundedBoxGeometry(D * 0.985, D * 0.985, D * 0.985, 2, D * 0.1), std('#ffffff', 0.4, {clearcoat: 0.3}), vis.length), M = new THREE.Matrix4(), C = new THREE.Color(); im.castShadow = im.receiveShadow = true; im.frustumCulled = false;
  vis.forEach(([k, c], i) => { const [x, y, z] = k.split(',').map(Number); im.setMatrixAt(i, M.makeTranslation(x * D, y * D - 0.2, z * D)); im.setColorAt(i, C.set(c)); }); e.add(im); return fin();
};

// 9 · Rayos X / holograma
export const rayosX = (w: number, h: number) => {
  const r = new THREE.WebGLRenderer({antialias: true, preserveDrawingBuffer: true}); r.setPixelRatio(1); r.setSize(w, h, false); r.toneMapping = THREE.ACESFilmicToneMapping;
  const e = new THREE.Scene(); e.background = new THREE.Color('#020a16'); const c = new THREE.PerspectiveCamera(42, w / h, 0.1, 80); c.position.set(1.6, 3.6, 8.9); c.lookAt(0, 1.45, 0);
  const fr = (col: string, k: number, p: number, base = 0.03) => new THREE.ShaderMaterial({transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, uniforms: {c: {value: new THREE.Color(col)}, k: {value: k}, p: {value: p}, b: {value: base}}, vertexShader: 'varying vec3 n;varying vec3 v;varying float y;void main(){vec4 m=modelViewMatrix*vec4(position,1.);n=normalMatrix*normal;v=-m.xyz;y=(modelMatrix*vec4(position,1.)).y;gl_Position=projectionMatrix*m;}', fragmentShader: 'uniform vec3 c;uniform float k,p,b;varying vec3 n;varying vec3 v;varying float y;void main(){float f=pow(1.-abs(dot(normalize(n),normalize(v))),p);float l=.75+.25*step(.5,fract(y*22.));gl_FragColor=vec4(c*(b+f*k)*l,1.);}'});
  const M = (g: THREE.BufferGeometry, m: THREE.Material, p: V3 = [0, 0, 0]) => { const x = new THREE.Mesh(g, m); x.position.set(...p); return x; };
  e.add(M(new THREE.LatheGeometry(perfilOlla.map(([x, y]) => new THREE.Vector2(x, y)), 128), fr('#1f8fe0', 0.42, 2.6, 0.008)));
  const linea = (ps: THREE.Vector3[], col: string, o = 0.5, cer = true) => { const l = new (cer ? THREE.LineLoop : THREE.Line)(new THREE.BufferGeometry().setFromPoints(ps), new THREE.LineBasicMaterial({color: col, transparent: true, opacity: o, blending: THREE.AdditiveBlending, depthWrite: false})); return l; };
  const aro = (R: number, y: number) => Array.from({length: 128}, (_, i) => new THREE.Vector3(Math.cos((i / 128) * TAU) * R, y, Math.sin((i / 128) * TAU) * R));
  for (let i = 0; i <= 8; i++) e.add(linea(aro(2.05, 0.1 + i * 0.195), '#3fc3ff', 0.35)); for (let i = 0; i < 26; i++) { const a = (i / 26) * TAU; e.add(linea([new THREE.Vector3(Math.cos(a) * 2.05, 0.1, Math.sin(a) * 2.05), new THREE.Vector3(Math.cos(a) * 2.05, 1.66, Math.sin(a) * 2.05)], '#3fc3ff', 0.22, false)); }
  const H = new THREE.Group(); H.position.set(0, 1.62, 0); H.scale.setScalar(1.5); H.rotation.z = -0.12; H.rotation.y = 0.15;
  H.add(M(new THREE.LatheGeometry(perfilHuevo(80), 96), fr('#58d8ff', 0.9, 2.6, 0.015))); H.add(M(new THREE.LatheGeometry(perfilHuevo(80, 0.9), 96), fr('#2f90e8', 0.3, 3, 0.0)));
  for (let i = 1; i < 15; i++) { const y = -1 + (i / 15) * 2; H.add(linea(aro(radioHuevo(y), y * LARGO), '#9ff2ff', 0.3)); }
  const ye = M(new THREE.SphereGeometry(0.33, 48, 36), fr('#ff9a1e', 0.75, 1.3, 0.13), [0, -0.06, 0]); H.add(ye); H.add(M(new THREE.SphereGeometry(0.2, 32, 24), fr('#ff5a10', 0.5, 1, 0.12), [0, -0.06, 0]));
  for (const s of [-1, 1]) { const o = M(new THREE.SphereGeometry(0.062, 24, 18), new THREE.MeshBasicMaterial({color: '#eaffff'})); o.position.copy(enSup(s * 0.2, 0.3, 0)); o.scale.set(0.9, 1.3, 0.4); H.add(o); } const so = M(new THREE.TorusGeometry(0.08, 0.014, 10, 30, Math.PI * 0.8), new THREE.MeshBasicMaterial({color: '#eaffff'})); so.position.copy(enSup(0, 0.24, 0)); so.rotation.z = Math.PI * 1.1; H.add(so); e.add(H);
  // partículas: el calor (rojo) sube y entra; el agua (azul) circula
  const P: number[] = [], C: number[] = []; const A = new THREE.Color('#ff4a1a'), B = new THREE.Color('#39b8ff'), K = new THREE.Color(); for (let i = 0; i < 9000; i++) { const a = azar(i) * TAU, q = Math.sqrt(azar(i + 0.4)) * 1.9, y = 0.12 + azar(i + 0.8) * 1.1; P.push(Math.cos(a) * q, y, Math.sin(a) * q); K.copy(A).lerp(B, Math.min(1, y / 0.75)); C.push(K.r, K.g, K.b); }
  for (let i = 0; i < 1500; i++) { const s = i % 10, a = (s / 10) * TAU, t = azar(i + 0.2), q = 2.3 - t * 1.5 + (azar(i + 0.5) - 0.5) * 0.08; P.push(Math.cos(a + t * 0.9) * q, -0.5 + t * 1.75 + (azar(i + 0.7) - 0.5) * 0.08, Math.sin(a + t * 0.9) * q); C.push(1.6, 0.5, 0.12); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(C, 3)); e.add(new THREE.Points(g, new THREE.PointsMaterial({size: 0.028, vertexColors: true, transparent: true, opacity: 0.4, blending: THREE.AdditiveBlending, depthWrite: false})));
  const gr = new THREE.GridHelper(40, 60, '#1768a8', '#0c3a63'); gr.position.y = -0.6; (gr.material as THREE.Material).transparent = true; (gr.material as THREE.Material).opacity = 0.55; e.add(gr); for (const R of [2.4, 2.7, 3.4]) e.add(linea(aro(R, -0.58), '#37c6ff', 0.8));
  const co = new EffectComposer(r); co.setSize(w, h); co.addPass(new RenderPass(e, c)); co.addPass(new UnrealBloomPass(new THREE.Vector2(w, h), 0.28, 0.5, 0.35)); co.addPass(new OutputPass()); co.render(); return r.domElement;
};
