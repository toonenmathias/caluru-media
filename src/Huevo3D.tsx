// Prueba 3D (sesión 9): un huevo con carita cae en agua hirviendo. Todo es geometría y luz por código (three.js).
import React from 'react';
import {AbsoluteFill, continueRender, delayRender, useCurrentFrame, useVideoConfig} from 'remotion';
import * as THREE from 'three';

export const TAU = Math.PI * 2;
export const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const suave = (a: number, b: number, x: number) => { const t = clamp((x - a) / (b - a)); return t * t * (3 - 2 * t); };
export const mezcla = (a: number, b: number, t: number) => a + (b - a) * t;
export const azar = (n: number) => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };

// Tiempos (s)
export const CAE = 0.75, TOCA = 1.25;
export const AGUA = 1.05; // altura del agua
const R_OLLA = 2.0;

// Altura del centro del huevo: espera, cae, se hunde y sube a flotar un poco
const alturaHuevo = (t: number) => {
  if (t < CAE) return 3.3 + Math.sin(t * 5) * 0.05;
  if (t < TOCA) { const u = (t - CAE) / (TOCA - CAE); return mezcla(3.3, AGUA + 0.45, u * u); }
  const u = t - TOCA;
  return AGUA + 0.13 + 0.32 * Math.exp(-u * 5) - 0.95 * Math.exp(-u * 2.1) * Math.sin(u * 5.2) + Math.sin(u * 6.3) * 0.035 * clamp(u);
};

export const texturaCascara = () => {
  const c = document.createElement('canvas'); c.width = 1024; c.height = 512;
  const g = c.getContext('2d')!;
  g.fillStyle = '#d99a68'; g.fillRect(0, 0, 1024, 512);
  for (let i = 0; i < 9000; i++) {
    const a = azar(i), b = azar(i + 0.3), k = azar(i + 0.7);
    g.fillStyle = k > 0.5 ? `rgba(255,224,190,${0.05 + k * 0.08})` : `rgba(120,62,30,${0.04 + k * 0.14})`;
    g.beginPath(); g.arc(a * 1024, b * 512, 0.6 + azar(i + 0.9) * 2.4, 0, TAU); g.fill();
  }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
};
export const texturaPoros = () => {
  const c = document.createElement('canvas'); c.width = 1024; c.height = 512;
  const g = c.getContext('2d')!; g.fillStyle = '#808080'; g.fillRect(0, 0, 1024, 512);
  for (let i = 0; i < 14000; i++) { g.fillStyle = `rgba(0,0,0,${azar(i + 5) * 0.35})`; g.beginPath(); g.arc(azar(i + 1) * 1024, azar(i + 2) * 512, 0.7 + azar(i + 3), 0, TAU); g.fill(); }
  return new THREE.CanvasTexture(c);
};
export const texturaMadera = () => {
  const c = document.createElement('canvas'); c.width = 1024; c.height = 1024;
  const g = c.getContext('2d')!; g.fillStyle = '#b98556'; g.fillRect(0, 0, 1024, 1024);
  for (let i = 0; i < 420; i++) {
    const y = azar(i) * 1024; g.strokeStyle = azar(i + 9) > 0.5 ? `rgba(92,52,24,${0.05 + azar(i + 4) * 0.16})` : `rgba(240,196,146,${azar(i + 4) * 0.15})`;
    g.lineWidth = 0.6 + azar(i + 2) * 4; g.beginPath(); g.moveTo(0, y);
    for (let x = 0; x <= 1024; x += 32) g.lineTo(x, y + Math.sin(x * 0.006 + i) * 9);
    g.stroke();
  }
  for (let k = 0; k < 5; k++) { g.fillStyle = 'rgba(50,25,10,.55)'; g.fillRect(0, k * 205, 1024, 4); }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(3, 3); t.anisotropy = 8; return t;
};
export const texturaVapor = () => {
  const c = document.createElement('canvas'); c.width = c.height = 256;
  const g = c.getContext('2d')!;
  for (let i = 0; i < 26; i++) {
    const a = azar(i) * TAU, r = azar(i + 3) * 62, x = 128 + Math.cos(a) * r, y = 128 + Math.sin(a) * r, R = 26 + azar(i + 6) * 38;
    const d = g.createRadialGradient(x, y, 0, x, y, R); d.addColorStop(0, 'rgba(255,255,255,.13)'); d.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = d; g.fillRect(0, 0, 256, 256);
  }
  return new THREE.CanvasTexture(c);
};

export const radioHuevo = (y: number) => 0.62 * Math.sqrt(Math.max(0, 1 - y * y)) * (1 - 0.17 * y); // y en [-1,1]
export const LARGO = 0.82;

export const crearHuevo = () => {
  const grupo = new THREE.Group();
  const pts: THREE.Vector2[] = [];
  for (let i = 0; i <= 80; i++) { const a = -Math.PI / 2 + (Math.PI * i) / 80; const y = Math.sin(a); pts.push(new THREE.Vector2(i === 0 || i === 80 ? 0 : radioHuevo(y), y * LARGO)); }
  const geo = new THREE.LatheGeometry(pts, 96);
  const cascara = new THREE.Mesh(geo, new THREE.MeshPhysicalMaterial({map: texturaCascara(), bumpMap: texturaPoros(), bumpScale: 0.6, roughness: 0.5, clearcoat: 0.25, clearcoatRoughness: 0.4, sheen: 0.4, sheenColor: new THREE.Color('#ffd9b5'), sheenRoughness: 0.6}));
  cascara.castShadow = cascara.receiveShadow = true; grupo.add(cascara);

  // Carita: piezas pequeñas apoyadas en la superficie
  const enSuperficie = (x: number, y: number, fuera: number) => { const r = radioHuevo(y / LARGO); return new THREE.Vector3(x, y, Math.sqrt(Math.max(0, r * r - x * x)) + fuera); };
  const negro = new THREE.MeshPhysicalMaterial({color: '#23140d', roughness: 0.12, clearcoat: 1});
  const blanco = new THREE.MeshBasicMaterial({color: '#ffffff'});
  const ojos: THREE.Group[] = [];
  for (const s of [-1, 1]) {
    const o = new THREE.Group(); o.position.copy(enSuperficie(s * 0.185, 0.17, 0.0));
    const bola = new THREE.Mesh(new THREE.SphereGeometry(0.078, 32, 24), negro); bola.scale.set(0.9, 1.15, 0.5); o.add(bola);
    const b1 = new THREE.Mesh(new THREE.SphereGeometry(0.023, 16, 12), blanco); b1.position.set(-0.022, 0.036, 0.036); o.add(b1);
    const b2 = new THREE.Mesh(new THREE.SphereGeometry(0.011, 12, 10), blanco); b2.position.set(0.024, -0.026, 0.037); o.add(b2);
    o.rotation.y = s * 0.3; grupo.add(o); ojos.push(o);
    const m = new THREE.Mesh(new THREE.CircleGeometry(0.075, 32), new THREE.MeshBasicMaterial({color: '#e8604a', transparent: true, opacity: 0.42, depthWrite: false}));
    m.position.copy(enSuperficie(s * 0.33, 0.0, 0.012)); m.rotation.y = s * 0.62; m.scale.y = 0.7; grupo.add(m);
  }
  const boca = new THREE.Mesh(new THREE.SphereGeometry(0.07, 32, 20), new THREE.MeshStandardMaterial({color: '#5a1a14', roughness: 0.5}));
  boca.position.copy(enSuperficie(0, -0.03, -0.004)); grupo.add(boca);
  const sonrisa = new THREE.Mesh(new THREE.TorusGeometry(0.085, 0.016, 12, 40, Math.PI * 0.8), negro);
  sonrisa.rotation.z = Math.PI * 1.1; sonrisa.position.copy(enSuperficie(0, 0.02, 0.006)); grupo.add(sonrisa);
  return {grupo, ojos, boca, sonrisa};
};

export const crearOlla = () => {
  const g = new THREE.Group();
  const acero = new THREE.MeshPhysicalMaterial({color: '#cfd3d6', metalness: 1, roughness: 0.16, side: THREE.DoubleSide});
  const p = [[0, 0], [1.82, 0], [1.95, 0.04], [2.02, 0.16], [2.05, 0.4], [2.05, 1.62], [2.13, 1.67], [2.15, 1.72], [2.1, 1.76], [2.02, 1.72], [1.99, 1.6], [1.99, 0.2], [1.9, 0.08], [0, 0.08]].map(([x, y]) => new THREE.Vector2(x, y));
  const cuerpo = new THREE.Mesh(new THREE.LatheGeometry(p, 128), acero); cuerpo.castShadow = cuerpo.receiveShadow = true; g.add(cuerpo);
  for (const s of [-1, 1]) {
    const curva = new THREE.CatmullRomCurve3([[2.0, 1.32, -0.42], [2.36, 1.36, -0.4], [2.52, 1.38, 0], [2.36, 1.36, 0.4], [2.0, 1.32, 0.42]].map(([x, y, z]) => new THREE.Vector3(x * s, y, z)));
    const asa = new THREE.Mesh(new THREE.TubeGeometry(curva, 48, 0.075, 16), acero); asa.castShadow = true; g.add(asa);
  }
  return g;
};

// Superficie del agua: hervor + anillos del impacto
export const olaAgua = (x: number, z: number, t: number) => {
  const r = Math.hypot(x, z);
  let h = 0.024 * Math.sin(x * 5.1 + t * 7) * Math.sin(z * 4.7 - t * 6.1) + 0.015 * Math.sin(x * 9.3 - t * 10 + z * 7.7);
  for (let i = 0; i < 16; i++) { // borbotones
    const per = 0.42 + azar(i) * 0.4, f = t / per + azar(i + 40), n = Math.floor(f), u = f - n;
    const a = azar(i * 7 + n * 3.3) * TAU, R = Math.sqrt(azar(i * 5 + n * 1.7)) * 1.8;
    const d2 = (x - Math.cos(a) * R) ** 2 + (z - Math.sin(a) * R) ** 2;
    h += 0.1 * Math.sin(u * Math.PI) * Math.exp(-d2 / 0.03);
  }
  const u = t - TOCA;
  if (u > 0) { const frente = u * 2.7; h += 0.3 * Math.exp(-u * 2.2) * Math.exp(-((r - frente) ** 2) / 0.35) * Math.cos((r - frente) * 8); h -= 0.45 * Math.exp(-u * 7) * Math.exp(-(r * r) / 0.3); }
  return h * clamp((1.99 - r) * 6, 0.25, 1);
};

// Entorno de estudio: paneles de luz y zonas oscuras para que el metal y el agua tengan qué reflejar
export const entorno = (renderer: THREE.WebGLRenderer, base = '#a99c8c', fuerza = 9) => {
  const s = new THREE.Scene();
  s.add(new THREE.Mesh(new THREE.BoxGeometry(20, 12, 20), new THREE.MeshBasicMaterial({color: base, side: THREE.BackSide})));
  const panel = (x: number, y: number, z: number, a: number, b: number, k: number, c = '#fff4e2') => { const m = new THREE.Mesh(new THREE.PlaneGeometry(a, b), new THREE.MeshBasicMaterial({color: new THREE.Color(c).multiplyScalar(k), side: THREE.DoubleSide})); m.position.set(x, y, z); m.lookAt(0, 0, 0); s.add(m); };
  panel(-7, 3, 5, 3, 7, fuerza); panel(7, 2, 3, 1.4, 8, fuerza * 0.7, '#ffd9ac'); panel(0, 5.8, 0, 6, 4, fuerza * 0.7); panel(2.5, 1, 9.5, 1, 6, fuerza * 0.45);
  panel(-3.5, 0, 9.5, 1.3, 9, 0.12); panel(6, 0, 8, 1.6, 9, 0.12); panel(0.2, 0, 9.6, 2.6, 9, 1.5, '#d8c4a8'); panel(-9, 0, -1, 4, 9, 0.03); panel(0, -5.5, 4, 14, 8, 0.8, '#b3a797');
  return new THREE.PMREMGenerator(renderer).fromScene(s, 0.008, 0.1, 50).texture;
};
export const paredCocina = () => {
  const c = document.createElement('canvas'); c.width = 1024; c.height = 1024; const g = c.getContext('2d')!;
  const o = document.createElement('canvas'); o.width = o.height = 1024; const h = o.getContext('2d')!;
  h.fillStyle = '#d9b98f'; h.fillRect(0, 0, 1024, 1024);
  for (let f = 0; f < 13; f++) for (let k = -1; k < 8; k++) { const l = 78 + azar(f * 9 + k) * 9; h.fillStyle = `hsl(${34 + azar(f + k * 5) * 6},52%,${l}%)`; h.fillRect(k * 150 + (f % 2) * 75 + 4, f * 80 + 4, 142, 72); }
  // estante con frascos y planta
  h.fillStyle = '#7d4d2b'; h.fillRect(0, 470, 1024, 26); h.fillStyle = 'rgba(60,30,10,.35)'; h.fillRect(0, 496, 1024, 30);
  ([[300, 90, 150, '#c9452e'], [410, 74, 190, '#e9dfc9'], [640, 86, 130, '#6f8f3d'], [740, 70, 175, '#d98a24']] as [number, number, number, string][]).forEach(([x, a, b, k]) => { h.fillStyle = k; h.beginPath(); h.roundRect(x, 470 - b, a, b, 16); h.fill(); h.fillStyle = '#5d3a22'; h.fillRect(x + 6, 470 - b - 16, a - 12, 22); h.fillStyle = 'rgba(255,255,255,.35)'; h.fillRect(x + 12, 480 - b, 10, b - 30); });
  for (let i = 0; i < 40; i++) { h.fillStyle = `hsl(${95 + azar(i) * 25},45%,${28 + azar(i + 2) * 18}%)`; h.beginPath(); h.ellipse(560 + (azar(i + 5) - 0.5) * 130, 360 + (azar(i + 7) - 0.5) * 130, 26, 10, azar(i + 3) * 3, 0, TAU); h.fill(); }
  h.fillStyle = '#b65f3a'; h.fillRect(520, 410, 80, 60);
  g.filter = 'blur(9px)'; g.drawImage(o, 0, 0); g.filter = 'none';
  const l = g.createRadialGradient(330, 260, 40, 512, 512, 800); l.addColorStop(0, 'rgba(255,240,205,.5)'); l.addColorStop(1, 'rgba(70,30,10,.55)'); g.fillStyle = l; g.fillRect(0, 0, 1024, 1024);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
  const m = new THREE.Mesh(new THREE.PlaneGeometry(17, 17), new THREE.MeshBasicMaterial({map: t, fog: false, toneMapped: false})); return m;
};
export const materialAgua = () => new THREE.MeshPhysicalMaterial({color: '#e6f7fa', roughness: 0.03, transmission: 1, ior: 1.33, thickness: 0.01, attenuationColor: new THREE.Color('#8fd3df'), attenuationDistance: 2.2, envMapIntensity: 1.1, side: THREE.DoubleSide, depthWrite: false});

const crearMundo = (w: number, h: number) => {
  const renderer = new THREE.WebGLRenderer({antialias: true, preserveDrawingBuffer: true});
  renderer.setPixelRatio(1); renderer.setSize(w, h, false);
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.toneMapping = THREE.NeutralToneMapping; renderer.toneMappingExposure = 0.92;
  const escena = new THREE.Scene();
  escena.background = new THREE.Color('#f0c98f'); escena.fog = new THREE.Fog('#f0c98f', 11, 24);
  escena.environment = entorno(renderer); escena.environmentIntensity = 0.8;
  const pared = paredCocina(); escena.add(pared);
  const sol = new THREE.DirectionalLight('#fff0d6', 3.1); sol.position.set(-4.5, 8, 5); sol.castShadow = true;
  sol.shadow.mapSize.set(2048, 2048); sol.shadow.radius = 7; sol.shadow.bias = -0.0004; sol.shadow.normalBias = 0.02;
  Object.assign(sol.shadow.camera, {left: -5, right: 5, top: 5, bottom: -5, near: 1, far: 22}); escena.add(sol);
  const contra = new THREE.DirectionalLight('#ffb27a', 1.3); contra.position.set(5, 4, -5); escena.add(contra);

  const mesa = new THREE.Mesh(new THREE.PlaneGeometry(60, 60), new THREE.MeshStandardMaterial({map: texturaMadera(), roughness: 0.62}));
  (mesa.material as THREE.MeshStandardMaterial).map!.repeat.set(9, 9); mesa.rotation.x = -Math.PI / 2; mesa.position.y = -0.32; mesa.receiveShadow = true; escena.add(mesa);
  // Placa de cocina
  const placa = new THREE.Mesh(new THREE.CylinderGeometry(2.75, 2.8, 0.2, 96), new THREE.MeshPhysicalMaterial({color: '#1b1b1f', roughness: 0.15, clearcoat: 1})); placa.position.y = -0.21; placa.receiveShadow = placa.castShadow = true; escena.add(placa);
  const brasa = new THREE.Mesh(new THREE.TorusGeometry(2.2, 0.06, 12, 128), new THREE.MeshBasicMaterial({color: '#ff5a1f'})); brasa.rotation.x = Math.PI / 2; brasa.position.y = -0.1; escena.add(brasa);

  escena.add(crearOlla());
  const huevo = crearHuevo(); escena.add(huevo.grupo);

  // Agua: disco polar
  const NR = 64, NA = 160, pos: number[] = [], idx: number[] = [];
  for (let i = 0; i <= NR; i++) for (let j = 0; j < NA; j++) { const r = (i / NR) * 1.985, a = (j / NA) * TAU; pos.push(Math.cos(a) * r, 0, Math.sin(a) * r); }
  for (let i = 0; i < NR; i++) for (let j = 0; j < NA; j++) { const a = i * NA + j, b = i * NA + ((j + 1) % NA), c = a + NA, d = b + NA; idx.push(a, b, c, b, d, c); }
  const geoAgua = new THREE.BufferGeometry(); geoAgua.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); geoAgua.setIndex(idx);
  const agua = new THREE.Mesh(geoAgua, materialAgua());
  agua.position.y = AGUA; agua.renderOrder = 2; escena.add(agua);

  // Burbujas, gotas del chapuzón y vapor
  const matBurbuja = new THREE.MeshPhysicalMaterial({color: '#ffffff', roughness: 0.03, transparent: true, opacity: 0.42, envMapIntensity: 2.4, clearcoat: 1, depthWrite: false});
  const burbujas = new THREE.InstancedMesh(new THREE.SphereGeometry(1, 20, 14), matBurbuja, 230); burbujas.renderOrder = 3; burbujas.frustumCulled = false; escena.add(burbujas);
  const gotas = new THREE.InstancedMesh(new THREE.SphereGeometry(1, 16, 12), new THREE.MeshPhysicalMaterial({color: '#d9f3fb', roughness: 0.02, transparent: true, opacity: 0.75, envMapIntensity: 2.6, clearcoat: 1}), 120); gotas.renderOrder = 4; gotas.frustumCulled = false; escena.add(gotas);
  const tv = texturaVapor();
  const vapor = Array.from({length: 22}, () => { const s = new THREE.Sprite(new THREE.SpriteMaterial({map: tv, transparent: true, depthWrite: false, fog: false})); s.renderOrder = 6; escena.add(s); return s; });

  const camara = new THREE.PerspectiveCamera(34, w / h, 0.1, 60);
  const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), v = new THREE.Vector3(), e = new THREE.Vector3(), mira = new THREE.Vector3();

  const pintar = (t: number) => {
    // Huevo
    const y = alturaHuevo(t), u = t - TOCA, cayendo = suave(CAE, CAE + 0.12, t) * (1 - suave(TOCA, TOCA + 0.12, t));
    const golpe = u > 0 ? Math.exp(-u * 6) * Math.sin(u * 22) : 0;
    const H = huevo.grupo; H.position.set(0, y, 0);
    H.scale.set(1 - cayendo * 0.05 + golpe * 0.07, 1 + cayendo * 0.08 - golpe * 0.09, 1 - cayendo * 0.05 + golpe * 0.07);
    // Siempre mira un poco hacia la cámara
    const ang = mezcla(-0.5, 0.42, suave(0, 5, t));
    const flota = clamp(u * 1.4);
    H.rotation.set(-0.34 * flota + Math.sin(t * 4.3) * 0.05 * flota, ang * 0.85 + Math.sin(t * 2.1) * 0.07, Math.sin(t * 3.4) * 0.09 * flota + (t < CAE ? Math.sin(t * 9) * 0.05 : 0));
    // Expresión: mira abajo, susto al caer, alivio al flotar
    const susto = suave(0.5, 0.8, t) * (1 - suave(2.1, 2.5, t));
    const feliz = suave(2.3, 2.7, t);
    const parp = [0.32, 2.45, 3.6, 4.5].reduce((m, p) => Math.max(m, 1 - clamp(Math.abs(t - p) / 0.075)), 0);
    huevo.ojos.forEach((o) => { const g = 1 + susto * 0.32; o.scale.set(g, g * (1 - parp * 0.92), 1); });
    huevo.boca.scale.set(0.45 + susto * 0.65, 0.4 + susto * 1.0, 0.35); huevo.boca.visible = feliz < 0.5;
    huevo.sonrisa.visible = feliz >= 0.5; huevo.sonrisa.scale.setScalar(0.7 + 0.3 * suave(2.5, 2.75, t));

    // Agua
    const P = geoAgua.attributes.position as THREE.BufferAttribute;
    for (let i = 0; i < P.count; i++) P.setY(i, olaAgua(P.getX(i), P.getZ(i), t));
    P.needsUpdate = true; geoAgua.computeVertexNormals();

    // Burbujas: suben desde el fondo y revientan arriba
    for (let i = 0; i < 230; i++) {
      const per = 0.55 + azar(i) * 0.7, f = t / per + azar(i + 11), n = Math.floor(f), k = f - n;
      const a = azar(i * 3 + n * 7.7) * TAU, r = Math.sqrt(azar(i * 9 + n * 2.9)) * 1.85, x = Math.cos(a) * r + Math.sin(k * 9 + i) * 0.03, z = Math.sin(a) * r;
      const sube = clamp(k / 0.72), revienta = clamp((k - 0.72) / 0.28);
      let s = (0.03 + azar(i + 77) * 0.075) * (0.45 + 0.55 * sube) * (1 + revienta * 0.35) * (revienta >= 0.97 ? 0 : 1);
      if (u > -0.05 && Math.hypot(x, z) < 0.66) s = 0;
      v.set(x, mezcla(0.12, AGUA + olaAgua(x, z, t), sube), z); burbujas.setMatrixAt(i, m4.compose(v, q.identity(), e.set(s, s * (1 - revienta * 0.35), s)));
    }
    burbujas.instanceMatrix.needsUpdate = true;

    // Chapuzón
    for (let i = 0; i < 120; i++) {
      const a = azar(i + 200) * TAU, vh = 0.5 + azar(i + 300) * 1.5, vy = 2.6 + azar(i + 400) * 3.6, tt = u - azar(i + 500) * 0.06;
      const r = 0.55 + vh * tt, yy = AGUA + vy * tt - 4.9 * tt * tt;
      const vive = tt > 0 && yy > AGUA - 0.05 && !(r > 1.95 && yy < 1.7);
      const s = vive ? 0.018 + azar(i + 600) * 0.05 : 0;
      v.set(Math.cos(a) * r, yy, Math.sin(a) * r); gotas.setMatrixAt(i, m4.compose(v, q.identity(), e.set(s, s * 1.25, s)));
    }
    gotas.instanceMatrix.needsUpdate = true;

    vapor.forEach((s, i) => {
      const per = 2.4 + azar(i + 21) * 1.2, k = (t / per + azar(i + 31)) % 1, a = azar(i + 51) * TAU, r = 0.4 + azar(i + 61) * 1.3;
      s.position.set(Math.cos(a) * r + Math.sin(k * 4 + i) * 0.25, 1.35 + k * 3.4, Math.sin(a) * r - 0.5);
      s.scale.setScalar(1.0 + k * 2.1); s.material.rotation = i + k * 0.9; s.material.opacity = 0.5 * Math.sin(k * Math.PI) * (1 - 0.35 * feliz);
    });

    // Cámara: gira despacio, baja siguiendo la caída y termina cerca de la carita
    const caida = suave(0.6, 1.5, t), cerca = suave(1.9, 4.6, t);
    const dist = mezcla(mezcla(11.6, 10.6, caida), 6.5, cerca), alt = mezcla(mezcla(4.6, 5.9, caida), 4.7, cerca);
    const tiembla = u > 0 ? Math.exp(-u * 7) * 0.06 : 0;
    camara.position.set(Math.sin(ang) * dist + Math.sin(t * 71) * tiembla, alt + Math.sin(t * 83) * tiembla, Math.cos(ang) * dist);
    camara.lookAt(mira.set(0, mezcla(mezcla(2.05, 1.35, caida), 1.3, cerca), 0));
    // la pared acompaña a la cámara (con algo de paralaje) para que nunca se vea el borde
    pared.position.set(-Math.sin(ang * 0.8) * 7, 3.6, -Math.cos(ang * 0.8) * 7); pared.rotation.y = ang * 0.8;
    renderer.render(escena, camara);
  };
  return {renderer, pintar};
};

export const Huevo3D: React.FC = () => {
  const frame = useCurrentFrame(); const {fps, width, height} = useVideoConfig();
  const caja = React.useRef<HTMLDivElement>(null); const mundo = React.useRef<ReturnType<typeof crearMundo> | null>(null);
  React.useLayoutEffect(() => {
    const id = delayRender('3d ' + frame);
    if (!mundo.current) { mundo.current = crearMundo(width, height); const c = mundo.current.renderer.domElement; c.style.width = '100%'; c.style.height = '100%'; caja.current!.appendChild(c); }
    mundo.current.pintar(frame / fps); continueRender(id);
  }, [frame, fps, width, height]);
  return <AbsoluteFill ref={caja} style={{backgroundColor: '#f0c98f'}} />;
};
