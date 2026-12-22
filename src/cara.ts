// Carita Caluru en 3D: ojo blanco con borde negro grueso, pupila grande con brillo (como en «La salsa se hace en la tabla»)
import * as THREE from 'three';
import {std, tubo, V3} from './e3d';
export type Boca = 'o' | 'triste' | 'sonrisa' | 'risa';
const negro = new THREE.MeshBasicMaterial({color: '#0d0a0c'});
export const crearCara = (r = 0.27, sep = 0.42, cachetes = true, tumba = 0) => {
  const g = new THREE.Group(), bajo = new THREE.Group(), ojos: {g: THREE.Group; p: THREE.Group}[] = [], bl = std('#ffffff', 0.3, {clearcoat: 0.6, emissive: '#ffffff', emissiveIntensity: 0.38}), pu = std('#0b0809', 0.08, {clearcoat: 1}), br = new THREE.MeshBasicMaterial({color: '#ffffff'});
  const S = (R: number, m: THREE.Material, x: number, y: number, z: number, k: V3) => { const s = new THREE.Mesh(new THREE.SphereGeometry(R, 40, 30), m); s.position.set(x, y, z); s.scale.set(...k); return s; };
  for (const s of [-1, 1]) {
    const o = new THREE.Group(); o.position.set(s * sep, r * 1.05, 0); o.add(S(r, negro, 0, 0, 0, [1, 1.14, 0.4])); const w = S(r * 0.84, bl, 0, 0, r * 0.16, [1, 1.16, 0.42]); w.castShadow = false; o.add(w);
    const p = new THREE.Group(); p.add(S(r * 0.54, pu, 0, 0, 0, [1, 1.12, 0.3])); p.add(S(r * 0.2, br, r * 0.17, r * 0.24, r * 0.15, [1, 1, 0.4])); p.add(S(r * 0.09, br, -r * 0.18, -r * 0.22, r * 0.15, [1, 1, 0.4])); p.position.z = r * 0.44; o.add(p); g.add(o); ojos.push({g: o, p});
    if (cachetes) { const c = new THREE.Mesh(new THREE.CircleGeometry(r * 0.55, 32), new THREE.MeshBasicMaterial({color: '#ff7d6e', transparent: true, opacity: 0.6, depthWrite: false})); c.position.set(s * (sep + r * 0.95), -r * 0.55, r * 0.12); c.scale.y = 0.72; bajo.add(c); }
  }
  const cejas = [-1, 1].map((s) => { const c = tubo([[-r * 0.75, 0, 0], [0, r * 0.22, 0.02], [r * 0.75, 0, 0]], r * 0.14, negro, 20); c.position.set(s * sep, r * 2.75, r * 0.2); g.add(c); return c; });
  const B: Record<Boca, THREE.Group> = {o: new THREE.Group(), triste: new THREE.Group(), sonrisa: new THREE.Group(), risa: new THREE.Group()};
  B.o.add(S(r * 0.62, negro, 0, 0, 0, [0.8, 1, 0.25]), S(r * 0.46, std('#8d1f28', 0.4), 0, -r * 0.03, r * 0.07, [0.8, 1, 0.25]), S(r * 0.26, std('#ff7f86', 0.4), 0, -r * 0.24, r * 0.13, [0.9, 0.6, 0.25]));
  const arc = (f: number) => tubo(Array.from({length: 9}, (_, i) => { const x = -1 + i / 4; return [x * r * 0.75, f * (x * x - 0.5) * r * 0.62, 0] as V3; }), r * 0.14, negro, 30); B.triste.add(arc(-1)); B.sonrisa.add(arc(1));
  const D = (k: number) => { const s = new THREE.Shape(); s.moveTo(-r * 1.0 * k, r * 0.36 * k); s.quadraticCurveTo(0, r * 0.2 * k, r * 1.0 * k, r * 0.36 * k); s.bezierCurveTo(r * 0.85 * k, -r * 0.85 * k, -r * 0.85 * k, -r * 0.85 * k, -r * 1.0 * k, r * 0.36 * k); return new THREE.ExtrudeGeometry(s, {depth: r * 0.06, bevelEnabled: false, curveSegments: 30}); };
  B.risa.add(new THREE.Mesh(D(1), negro)); const d2 = new THREE.Mesh(D(0.8), std('#8d1f28', 0.4)); d2.position.set(0, -r * 0.01, r * 0.05); B.risa.add(d2); B.risa.add(S(r * 0.36, std('#ff7f86', 0.4), 0, -r * 0.34, r * 0.1, [1, 0.5, 0.2])); const di = new THREE.Mesh(new THREE.BoxGeometry(r * 1.1, r * 0.15, r * 0.05), bl); di.position.set(0, r * 0.13, r * 0.14); B.risa.add(di);
  Object.values(B).forEach((b) => { b.position.set(0, -r * 0.78, r * 0.12); bajo.add(b); }); bajo.rotation.x = -tumba; g.add(bajo); g.traverse((o) => { o.castShadow = false; });
  const pon = (o: {mira?: [number, number]; abre?: number; parp?: number; boca?: Boca; habla?: number; ceja?: number}) => {
    const [mx, my] = o.mira ?? [0, 0], a = o.abre ?? 1, p = o.parp ?? 0; ojos.forEach((e) => { e.g.scale.set(a, a * (1 - 0.9 * p), 1); e.p.position.x = mx * r * 0.3; e.p.position.y = my * r * 0.34; });
    cejas.forEach((c, i) => { const s = i ? 1 : -1; c.rotation.z = -s * (o.ceja ?? 0) * 0.5; c.position.y = r * (2.55 + 0.45 * (a - 1) * 3 + 0.12 * Math.abs(o.ceja ?? 0)); }); (Object.keys(B) as Boca[]).forEach((k) => { B[k].visible = k === (o.boca ?? 'sonrisa'); B[k].scale.set(1, 1 + (o.habla ?? 0), 1); });
  };
  return {g, pon};
};
