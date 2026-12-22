// Segunda tanda, estilos 3D (16–30)
import * as THREE from 'three';
import {MeshSurfaceSampler} from 'three/examples/jsm/math/MeshSurfaceSampler.js';
import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import {EffectComposer} from 'three/examples/jsm/postprocessing/EffectComposer.js';
import {RenderPass} from 'three/examples/jsm/postprocessing/RenderPass.js';
import {UnrealBloomPass} from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import {OutputPass} from 'three/examples/jsm/postprocessing/OutputPass.js';
import {TAU, azar, texturaMadera} from './Huevo3D';
import {V3, deformar, estudio, lienzo, malla, std, tubo, v3} from './e3d';
import {COL, Mat, fruta, tuboVar} from './comida';

const G = `precision highp float;uniform vec2 R;const float T=TT;
float h1(float n){return fract(sin(n*127.1)*43758.5453);}vec3 h3(vec3 p){p=vec3(dot(p,vec3(127.1,311.7,74.7)),dot(p,vec3(269.5,183.3,246.1)),dot(p,vec3(113.5,271.9,124.6)));return fract(sin(p)*43758.5453);}
float ns(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);float n=0.;for(int k=0;k<8;k++){vec3 o=vec3(k&1,(k>>1)&1,(k>>2)&1);vec3 w=mix(1.-f,f,o);n+=h3(i+o).x*w.x*w.y*w.z;}return n;}
float fb(vec3 p){float a=.5,s=0.;for(int i=0;i<5;i++){s+=a*ns(p);p=p*2.03+7.;a*=.5;}return s;}
float sm(float a,float b,float k){float h=max(k-abs(a-b),0.)/k;return min(a,b)-h*h*k*.25;}
mat2 rt(float a){float c=cos(a),s=sin(a);return mat2(c,-s,s,c);}
float mt;float map(vec3 p);
vec3 nr(vec3 p,float e){vec2 k=vec2(1,-1);return normalize(k.xyy*map(p+k.xyy*e)+k.yyx*map(p+k.yyx*e)+k.yxy*map(p+k.yxy*e)+k.xxx*map(p+k.xxx*e));}
float sh(vec3 o,vec3 d){float r=1.,t=.03;for(int i=0;i<40;i++){float h=map(o+d*t);r=min(r,9.*h/t);t+=clamp(h,.02,.2);if(r<.01||t>6.)break;}return clamp(r,0.,1.);}
float ao(vec3 p,vec3 n){float o=0.,s=1.;for(int i=1;i<6;i++){float h=.09*float(i);o+=(h-map(p+n*h))*s;s*=.72;}return clamp(1.-1.1*o,0.,1.);}
float march(vec3 o,vec3 d,float mx,float k){float t=.02;for(int i=0;i<220;i++){float h=map(o+d*t);if(h<.0008*t)return t;t+=h*k;if(t>mx)break;}return -1.;}
vec3 cam(vec2 u,vec3 o,vec3 a,float f){vec3 w=normalize(a-o),x=normalize(cross(w,vec3(0,1,0))),y=cross(x,w);return normalize(u.x*x+u.y*y+f*w);}
vec3 fin(vec3 c){c=c*(2.51*c+.03)/(c*(2.43*c+.59)+.14);return pow(clamp(c,0.,1.),vec3(1./2.2));}
`;
const sdf = (cuerpo: string) => (w: number, h: number) => {
  const r = new THREE.WebGLRenderer({preserveDrawingBuffer: true}); r.setPixelRatio(1); r.setSize(w, h, false); r.outputColorSpace = THREE.LinearSRGBColorSpace;
  const m = new THREE.RawShaderMaterial({glslVersion: THREE.GLSL3, uniforms: {R: {value: new THREE.Vector2(w, h)}}, vertexShader: 'in vec3 position;void main(){gl_Position=vec4(position,1.);}', fragmentShader: G.replace('TT', '1.3') + 'out vec4 sal;' + cuerpo + 'void main(){vec3 c=vec3(0);for(int i=0;i<2;i++){vec2 f=gl_FragCoord.xy+vec2(float(i)*.5,float(i)*.5);c+=img((2.*f-R)/R.x);}sal=vec4(c/2.,1.);}'});
  const e = new THREE.Scene(); e.add(new THREE.Mesh(new THREE.PlaneGeometry(2, 2), m)); e.children[0].frustumCulled = false; r.render(e, new THREE.Camera()); return r.domElement;
};

// 16 · Anuncio de comida: fresa cayendo en leche
export const anuncio = sdf(`
float fre(vec3 p){p-=vec3(.05,.95,.0);p.xy*=rt(.35);p.yz*=rt(.25);float t=clamp((p.y+1.)/2.,0.,1.);float r=.36+.62*pow(t,.6);vec3 q=vec3(p.x/r,p.y/1.05,p.z/r);float d=(length(q)-1.)*.62;
 float a=atan(p.z,p.x),v=p.y*7.5;float f=floor(v);vec2 s=vec2(fract(a*11./6.2832+.5*mod(f,2.))-.5,fract(v)-.5);float g=length(s*vec2(1.,1.15));d+=.035*exp(-g*g*22.)*smoothstep(1.,.7,abs(p.y));return d;}
float hoj(vec3 p){p-=vec3(.05,.95,.0);p.xy*=rt(.35);p.yz*=rt(.25);p.y-=.98;float d=9.;for(int i=0;i<8;i++){float a=float(i)*.785+h1(float(i))*.3;vec3 q=p;q.xz*=rt(a);q.y+=q.x*q.x*.75-.13*sin(q.x*5.);q.x-=.34;d=min(d,(length(q/vec3(.38,.03,.15*(1.15-q.x)))-1.)*.028);}vec3 q=p;q.y-=.18;q.x-=.03*q.y;d=min(d,max(length(q.xz)-.035,abs(q.y)-.2));return d;}
float lec(vec3 p){float r=length(p.xz),a=atan(p.z,p.x);float d=p.y-.05*sin(r*7.-1.)*exp(-r*.5)-.02*sin(p.x*2.+p.z*3.);
 float al=.62+.2*sin(a*3.+1.)+.12*sin(a*7.);float w=1.08+.34*max(p.y,0.);float cr=length(vec2(r-w,max(p.y-al,0.)+min(p.y,0.)*.6))-(.085-.03*p.y);d=sm(d,cr*.75,.34);
 for(int i=0;i<13;i++){float k=float(i),b=k*6.2832/13.+h1(k)*.25;float H=.75+.45*h1(k+3.),q=1.36+.18*h1(k+5.);vec3 c=vec3(cos(b)*q,H,sin(b)*q);d=sm(d,length(p-c)-.07-.04*h1(k+8.),.2);vec3 e=vec3(cos(b)*(q+.25+.3*h1(k+2.)),H+.25+.75*h1(k+9.),sin(b)*(q+.25));d=min(d,length(p-e)-.03-.06*h1(k+6.));}
 return d;}
float map(vec3 p){float a=lec(p),b=fre(p),c=hoj(p);float d=min(a,min(b,c));mt=d==a?0.:d==b?1.:2.;return d;}
vec3 img(vec2 u){vec3 o=vec3(0.,2.5,6.2),d=cam(u,o,vec3(0,.72,0),2.9);vec3 bg=mix(vec3(.98,.33,.36),vec3(1.,.72,.68),smoothstep(-.6,1.6,u.y+.2*u.x));bg+=.35*exp(-dot(u-vec2(-.5,1.),u-vec2(-.5,1.))*1.5);
 float t=march(o,d,16.,.62);if(t<0.)return fin(bg*.9);vec3 p=o+d*t;map(p);float m=mt;vec3 n=nr(p,m<.5?.004:.002),l=normalize(vec3(-.6,1.,.55)),hv=normalize(l-d);float s=sh(p+n*.01,l),A=ao(p,n),df=max(dot(n,l),0.),fr=pow(1.-max(dot(n,-d),0.),4.);vec3 c;
 if(m<.5){c=vec3(1.,.965,.93);float ss=.5+.5*dot(n,l);c=c*(vec3(1.35,1.3,1.22)*mix(df,ss*ss,.45)*(.35+.65*s)+vec3(.42,.34,.36)*A);c+=vec3(1)*pow(max(dot(n,hv),0.),90.)*.8*s+fr*.12;float cer=exp(-max(fre(p),0.)*5.);c=mix(c,c*vec3(1.05,.72,.72),cer*.6);}
 else if(m<1.5){vec3 q=p-vec3(.05,.95,.0);q.xy*=rt(.35);q.yz*=rt(.25);float a=atan(q.z,q.x),v=q.y*7.5,f=floor(v);vec2 z=vec2(fract(a*11./6.2832+.5*mod(f,2.))-.5,fract(v)-.5);float g=length(z*vec2(1.5,1.));vec3 k=mix(vec3(.78,.015,.012),vec3(.95,.12,.05),smoothstep(-.8,1.,q.y)*.5);k=mix(k,vec3(.95,.62,.16),smoothstep(.17,.1,g)*smoothstep(1.,.8,abs(q.y)));c=k*(vec3(1.6,1.5,1.4)*df*s+vec3(.55,.35,.35)*A+.35*pow(1.-max(dot(n,-d),0.),2.));c+=pow(max(dot(n,hv),0.),70.)*1.1*s+fr*.35;}
 else{c=vec3(.12,.38,.05)*(1.8*df*s+.7*A)+pow(max(dot(n,hv),0.),30.)*.25;}
 float ho=smoothstep(7.,14.,t);return fin(mix(c,bg,ho));}`);

// 17 · Dentro del cuerpo: intestino
export const cuerpo = sdf(`
vec2 eje(float z){return vec2(.7*sin(z*.33),.55*cos(z*.27)-.55);}
float bol(vec3 p){float d=9.;for(int i=0;i<16;i++){float k=float(i);float z=2.2+k*.75;vec2 e=eje(z);float a=h1(k)*6.28,r=.25+.7*h1(k+4.);d=min(d,length(p-vec3(e+vec2(cos(a),sin(a))*r,z))-.09-.1*h1(k+7.));}return d;}
float map(vec3 p){vec3 q=p;q.xy-=eje(p.z);float a=atan(q.y,q.x),r=length(q.xy);float pl=.17*sin(p.z*1.9+.5*sin(a*2.));float d=2.05-r-pl;
 float n=26.;float fz=p.z*4.2;float id=floor(fz);vec2 c=vec2(fract(a*n/6.2832+.5*mod(id,2.))-.5,fract(fz)-.5);float la=floor(a*n/6.2832+.5*mod(id,2.));float H=.3+.22*h1(la+id*7.);c.x+=.12*sin(id+r*5.);float w=length(c*vec2(.45,.24))-.075;float dedo=max(w,-(d)-0.);dedo=max(w,d-H);dedo=sm(dedo,length(vec3(c*vec2(.45,.24),d-H))-.075,.05);
 float t=sm(d,dedo,.13);float b=bol(p);mt=b<t?1.:0.;return min(t,b);}
vec3 img(vec2 u){vec3 o=vec3(eje(0.),0.);vec3 d=cam(u,o,vec3(eje(4.5),4.5),1.35);float t=march(o,d,22.,.5);vec3 nb=vec3(.16,.015,.03);if(t<0.)return fin(nb);vec3 p=o+d*t;map(p);float m=mt;vec3 n=nr(p,.004);vec3 L=vec3(eje(1.4)+vec2(-.3,.5),1.4)-p;float dl=length(L);L/=dl;vec3 L2=normalize(vec3(eje(9.),9.)-p);float A=ao(p,n),df=max(dot(n,L),0.),f=1.-max(dot(n,-d),0.);vec3 hv=normalize(L-d);vec3 c;
 if(m<.5){vec3 q=p;q.xy-=eje(p.z);float pr=smoothstep(2.1,1.45,length(q.xy));vec3 k=mix(vec3(.55,.05,.07),vec3(1.,.42,.38),pr);k*=.85+.3*fb(p*5.);c=k*(3.6*df/(1.+dl*dl*.3)+.38*A)+vec3(1.,.25,.15)*pow(f,2.)*.55*A+vec3(1.,.4,.25)*max(dot(n,L2),0.)*.35;c+=vec3(1,.9,.85)*pow(max(dot(n,hv),0.),60.)*1.3;}
 else{float w=h1(floor(p.z/.75));vec3 k=w<.4?vec3(1.,.72,.12):w<.7?vec3(.35,.85,.35):vec3(.3,.7,1.);c=k*(1.8*df+.7)+pow(f,2.)*k*.9+pow(max(dot(n,hv),0.),80.)*1.5;}
 return fin(mix(c,nb,1.-exp(-t*t*.012)));}`);

// 18 · Microscopio electrónico: bacterias sobre una superficie
export const microscopio = sdf(`
float cap(vec3 p,vec3 a,vec3 b,float r){vec3 pa=p-a,ba=b-a;float h=clamp(dot(pa,ba)/dot(ba,ba),0.,1.);return length(pa-ba*h)-r*(1.-.18*exp(-pow((h-.5)*16.,2.)));}
float map(vec3 p){float s=p.y+.5-.42*fb(p*vec3(.9,.4,.9))-.12*fb(p*3.7);float d=9.;for(int i=0;i<34;i++){float k=float(i);vec3 c=vec3((h1(k)-.5)*5.2,.1+.28*h1(k+1.)+(i>24?.35:0.),(h1(k+2.)-.55)*8.);float a=h1(k+3.)*6.28;vec3 e=vec3(cos(a),.5*(h1(k+4.)-.5),sin(a))*(.36+.2*h1(k+5.));float bd=length(p-c)-1.;if(bd>.6){d=min(d,bd);continue;}d=sm(d,cap(p,c-e,c+e,.24),.03);
  vec3 q=p-c-e;for(int j=0;j<3;j++){float m=float(j);vec3 z=normalize(e+vec3(h1(k+m)-.5,h1(k+m+2.)-.2,h1(k+m+4.)-.5)*.6);float l=clamp(dot(q,z),0.,1.1);vec3 w=q-z*l;w.y+=.09*sin(l*11.+k);w.x+=.09*cos(l*11.+k);d=min(d,(length(w)-.018)*.6);}}
 d+=.012*ns(p*22.);mt=d<s?1.:0.;return sm(s,d,.07);}
vec3 img(vec2 u){vec3 o=vec3(1.2,4.6,5.2),d=cam(u,o,vec3(0,.1,-.3),2.05);float t=march(o,d,20.,.6);if(t<0.)return vec3(.02);vec3 p=o+d*t;map(p);float m=mt;vec3 n=nr(p,.003);float f=pow(1.-max(dot(n,-d),0.),1.7),A=ao(p,n);float g=.1+.95*f+.32*max(dot(n,normalize(vec3(-.8,.5,.2))),0.);g*=A*.85+.15;g=mix(g,g*.55,1.-m);g*=exp(-max(t-6.,0.)*.12);vec3 c=mix(vec3(g*.42,g*.5,g*.6),vec3(g*.95,g*.62,g*.18)*1.25,m);c+=(h1(dot(u,vec2(91.7,37.3)))-.5)*.05;return pow(clamp(c*1.15,0.,1.),vec3(.72));}`);

const fondoG = (e: THREE.Scene, a: string, b: string, c?: string) => { e.background = lienzo(1024, (g) => { const d = g.createRadialGradient(420, 330, 40, 512, 512, 780); d.addColorStop(0, a); d.addColorStop(c ? 0.45 : 1, b); if (c) d.addColorStop(1, c); g.fillStyle = d; g.fillRect(0, 0, 1024, 1024); }, 1, true); };
const suelo = (e: THREE.Scene, y: number, m: THREE.Material) => { const s = malla(new THREE.PlaneGeometry(80, 80), m, [0, y, 0]); s.rotation.x = -Math.PI / 2; e.add(s); return s; };
const pon = (e: THREE.Object3D, g: THREE.Object3D, p: V3, s = 1, r: V3 = [0, 0, 0]) => { g.position.set(...p); g.scale.setScalar(s); g.rotation.set(...r); e.add(g); return g; };

// 19 · Moléculas: cafeína
export const moleculas = (w: number, h: number) => {
  const {e, fin} = estudio(w, h, {fondo: '#2a140a', cam: [0.6, 1.2, 13], mira: [0, 0.2, 0], fov: 46, luz: 3, env: 0.9, base: '#a08c7a'}); fondoG(e, '#b87444', '#5a2c16', '#1e0d06');
  const s3 = Math.sqrt(3) / 2, A: Record<string, [number, number, string]> = {N1: [-s3, 0.5, 'N'], C2: [-s3, -0.5, 'C'], N3: [0, -1, 'N'], C4: [s3, -0.5, 'C'], C5: [s3, 0.5, 'C'], C6: [0, 1, 'C'], N9: [1.82, -0.81, 'N'], C8: [2.4, 0, 'C'], N7: [1.82, 0.81, 'N'], O2: [-1.75, -1.0, 'O'], O6: [0, 2.0, 'O'], M1: [-1.75, 1.0, 'C'], M3: [0, -2.05, 'C'], M7: [2.15, 1.8, 'C'], H8: [3.15, 0, 'H']};
  const B: [string, string, number][] = [['N1', 'C2', 1], ['C2', 'N3', 1], ['N3', 'C4', 1], ['C4', 'C5', 2], ['C5', 'C6', 1], ['C6', 'N1', 1], ['C4', 'N9', 1], ['N9', 'C8', 2], ['C8', 'N7', 1], ['N7', 'C5', 1], ['C2', 'O2', 2], ['C6', 'O6', 2], ['N1', 'M1', 1], ['N3', 'M3', 1], ['N7', 'M7', 1], ['C8', 'H8', 1]];
  const M: Record<string, THREE.Material> = {C: std('#3a3a40', 0.18, {clearcoat: 1}), N: std('#2f6bff', 0.15, {clearcoat: 1}), O: std('#f0302a', 0.15, {clearcoat: 1}), H: std('#f6f4ef', 0.2, {clearcoat: 1}), b: std('#d9c9b4', 0.25, {clearcoat: 1})}, R: Record<string, number> = {C: 0.4, N: 0.4, O: 0.42, H: 0.25};
  const g = new THREE.Group(), pos = (k: string) => new THREE.Vector3(A[k][0] - 0.75, A[k][1], 0), palo = (a: THREE.Vector3, b: THREE.Vector3, r: number) => { const c = malla(new THREE.CylinderGeometry(r, r, a.distanceTo(b), 20), M.b); c.position.copy(a).lerp(b, 0.5); c.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), b.clone().sub(a).normalize()); g.add(c); };
  Object.keys(A).forEach((k) => { g.add(malla(new THREE.SphereGeometry(R[A[k][2]], 48, 36), M[A[k][2]], pos(k).toArray() as V3)); if (k[0] === 'M') { const p = pos(k), c = pos({M1: 'N1', M3: 'N3', M7: 'N7'}[k]!), u = p.clone().sub(c).normalize(), v = new THREE.Vector3(0, 0, 1), x = u.clone().cross(v); for (let i = 0; i < 3; i++) { const a = (i / 3) * TAU + 0.5, q = p.clone().addScaledVector(u, 0.28).addScaledVector(v, Math.cos(a) * 0.62).addScaledVector(x, Math.sin(a) * 0.62); g.add(malla(new THREE.SphereGeometry(0.25, 32, 24), M.H, q.toArray() as V3)); palo(p, q, 0.08); } } });
  B.forEach(([a, b, n]) => { const p = pos(a), q = pos(b), o = new THREE.Vector3(0, 0, 1).cross(q.clone().sub(p).normalize()).multiplyScalar(0.11); if (n === 1) palo(p, q, 0.09); else { palo(p.clone().add(o), q.clone().add(o), 0.06); palo(p.clone().sub(o), q.clone().sub(o), 0.06); } });
  pon(e, g, [0, 1.1, 0], 1.02, [-0.35, 0.55, 0.18]);
  // granos de café
  const cf = std('#4a2412', 0.35, {clearcoat: 0.5}); for (let i = 0; i < 46; i++) { const c = new THREE.Group(); const m = malla(deformar(new THREE.SphereGeometry(0.42, 40, 28), 0.02, 4, i), cf); m.scale.set(0.72, 1, 0.5); c.add(m); c.add(tubo([[0.02, -0.38, 0.13], [0.05, -0.15, 0.215], [-0.05, 0.15, 0.215], [-0.01, 0.38, 0.13]], 0.022, std('#1d0c05', 0.8))); pon(e, c, i < 34 ? [(azar(i) - 0.5) * 7.4, -4.6 + azar(i + 3) * 1.7, -1.6 + azar(i + 5) * 3] : [(azar(i) - 0.5) * 8, -1 + azar(i + 2) * 7, -5 - azar(i) * 3], 0.95 + azar(i) * 0.3, [azar(i + 1) * 1.4 - 0.7, azar(i + 6) * 1.6 - 0.8, azar(i + 7) * 6]); }
  return fin();
};

// 20 · Vidrio soplado
export const vidrio = (w: number, h: number) => {
  const {r, e, fin} = estudio(w, h, {fondo: '#fff', cam: [0.3, 2.2, 10], mira: [0, 1.2, 0], luz: 2, env: 1.5, base: '#d9e2ea', fov: 40}); fondoG(e, '#ffffff', '#cfe3ee', '#8fb3c9'); r.toneMappingExposure = 1;
  const v = (c: string, d = 0.9) => new THREE.MeshPhysicalMaterial({color: '#ffffff', transmission: 1, roughness: 0.02, ior: 1.42, thickness: 1.4, attenuationColor: new THREE.Color(c), attenuationDistance: d, clearcoat: 1, specularIntensity: 1, envMapIntensity: 1.3}); const M: Mat = (p) => v({rojo: '#ff1a24', hoja: '#0fae4b', tallo: '#0c8f3f', amarillo: '#ffb400', semilla: '#ffe08a'}[p] ?? '#ff7a00', p === 'rojo' ? 0.75 : 0.6);
  // manchas de luz de color en la mesa (lo que haría el vidrio al sol)
  suelo(e, -0.92, std('#ffffff', 0.35, {map: lienzo(1024, (g) => { g.fillStyle = '#eef4f7'; g.fillRect(0, 0, 1024, 1024); for (const [x, y, c] of [[505, 530, '255,40,50'], [526, 522, '255,180,0'], [516, 541, '255,60,70']] as [number, number, string][]) { const d = g.createRadialGradient(x, y, 0, x, y, 17); d.addColorStop(0, `rgba(${c},.75)`); d.addColorStop(0.5, `rgba(${c},.35)`); d.addColorStop(1, `rgba(${c},0)`); g.fillStyle = d; g.fillRect(x - 20, y - 20, 40, 40); } }, 1, true)}));
  pon(e, fruta('manzana', M), [-0.55, 0.35, 0], 1.35, [0.1, 0.5, 0.08]); pon(e, fruta('limon', M), [1.6, -0.12, 1.3], 0.82, [0.2, 0.4, 1.35]); pon(e, fruta('fresa', M), [-1.45, -0.2, 2.1], 0.68, [0.5, 0, 0.5]); pon(e, fruta('fresa', M), [0.9, 3.2, -1.2], 0.0);
  return fin();
};

// 21 · Globos metálicos
export const globos = (w: number, h: number) => {
  const {r, e, fin} = estudio(w, h, {fondo: '#fff', cam: [0, 0.6, 12], mira: [0, 0.6, 0], luz: 2.4, env: 1.25, base: '#c9b6d8', fov: 42}); fondoG(e, '#ffd9ec', '#c9a7ff', '#7f8cff'); r.toneMappingExposure = 1.05;
  const arr = lienzo(1024, (g) => { g.fillStyle = '#808080'; g.fillRect(0, 0, 1024, 1024); for (let i = 0; i < 260; i++) { const x = (i / 260) * 1024 + azar(i) * 6, l = 60 + azar(i + 1) * 210, top = i % 2 === 0; const d = g.createLinearGradient(0, top ? 0 : 1024, 0, top ? l : 1024 - l); d.addColorStop(0, i % 4 < 2 ? 'rgba(255,255,255,.8)' : 'rgba(0,0,0,.8)'); d.addColorStop(1, 'rgba(128,128,128,0)'); g.strokeStyle = d; g.lineWidth = 3 + azar(i + 2) * 6; g.beginPath(); g.moveTo(x, top ? 0 : 1024); g.lineTo(x + (azar(i + 3) - 0.5) * 30, top ? l : 1024 - l); g.stroke(); } });
  const M: Mat = (p) => std({rojo: '#ff2350', hoja: '#19c26b', tallo: '#14a05a', amarillo: '#ffc21a', semilla: '#ffe9a0', naranja: '#ff7a1a', piel: '#1c8f4c', carne1: '#5fd36a', carne2: '#a6ea7a', carne3: '#e6ff9c', hueso: '#b5652a'}[p] ?? COL[p], 0.13, {metalness: 0.95, bumpMap: arr, bumpScale: 5, clearcoat: 1, clearcoatRoughness: 0.08});
  const L: [string, V3, number, V3][] = [['fresa', [-1.0, 2.2, 0], 1.45, [0.15, 0.3, 0.18]], ['platano', [1.35, 0.1, 0.8], 1.05, [0.1, -0.3, -0.35]], ['manzana', [-1.35, -1.2, 0.9], 0.98, [0.2, 0.4, 0.1]], ['naranja', [1.7, 3.6, -1.8], 0.95, [0, 0, 0.1]], ['limon', [1.55, -2.1, 0.4], 0.7, [0, 0, 0.7]]];
  L.forEach(([t, p, s, r2], i) => { const g = fruta(t, M); g.traverse((o) => { if ((o as THREE.Mesh).geometry && t !== 'platano' && !(o instanceof THREE.InstancedMesh)) deformar((o as THREE.Mesh).geometry, 0.012, 3, i); }); pon(e, g, p, s, r2); e.add(tubo([[p[0], p[1] - s * 0.95, p[2]], [p[0] + 0.15, p[1] - 2.2, p[2]], [p[0] * 0.5 - 0.15, p[1] - 4, p[2] * 0.5], [0.1, -7, 0]], 0.014, std('#ffffff', 0.4))); });
  for (let i = 0; i < 60; i++) { const c = malla(new THREE.PlaneGeometry(0.12, 0.2), std(['#ff2350', '#ffc21a', '#19c26b', '#ffffff', '#4fc3ff'][i % 5], 0.2, {metalness: 0.8, side: THREE.DoubleSide}), [(azar(i) - 0.5) * 8, -4 + azar(i + 1) * 10, -3 + azar(i + 2) * 5]); c.rotation.set(azar(i) * 6, azar(i + 4) * 6, 0); c.castShadow = false; e.add(c); }
  return fin();
};

// 22 · Peluche
export const peluche = (w: number, h: number) => {
  const {e, fin} = estudio(w, h, {fondo: '#f6d9c4', cam: [0.7, 1.3, 7.6], mira: [0, 0.35, 0], luz: 3, env: 0.55, fov: 40}); fondoG(e, '#fff1dd', '#f3c4a4', '#d98f72'); suelo(e, -1.52, std('#f0b592', 1));
  const pelo = (o: THREE.Mesh, n: number, l: number, c: string, dest: THREE.Object3D, filtro?: (p: THREE.Vector3) => string | null) => { const s = new MeshSurfaceSampler(o).build(), g = new THREE.ConeGeometry(0.007, 1, 4, 1, true); g.translate(0, 0.5, 0); const im = new THREE.InstancedMesh(g, std('#ffffff', 0.9, {sheen: 1, sheenColor: new THREE.Color(c), sheenRoughness: 0.4}), n), p = new THREE.Vector3(), nn = new THREE.Vector3(), q = new THREE.Quaternion(), m = new THREE.Matrix4(), k = new THREE.Color(), up = new THREE.Vector3(0, 1, 0); im.castShadow = im.receiveShadow = true; im.frustumCulled = false; for (let i = 0; i < n; i++) { s.sample(p, nn); const cc = filtro ? filtro(p) : c; nn.x += (Math.random() - 0.5) * 0.9; nn.y += (Math.random() - 0.5) * 0.9 - 0.35; nn.z += (Math.random() - 0.5) * 0.9; nn.normalize(); q.setFromUnitVectors(up, nn); const L = cc ? l * (0.7 + Math.random() * 0.6) : 0; im.setMatrixAt(i, m.compose(p, q, new THREE.Vector3(1, L, 1))); im.setColorAt(i, k.set(cc ?? c).multiplyScalar(0.78 + Math.random() * 0.4)); } im.applyMatrix4(o.matrixWorld); dest.add(im); };
  const H = new THREE.Group(), cu = (y: number) => 0.98 - 0.3 * y, geo = new THREE.SphereGeometry(1, 120, 90), P = geo.attributes.position; for (let i = 0; i < P.count; i++) { const y = P.getY(i), k = cu(y); P.setXYZ(i, P.getX(i) * k, y * 1.4, P.getZ(i) * k * 0.72); } geo.computeVertexNormals();
  const cara = (p: THREE.Vector3) => { if (p.z < 0.05) return '#3f7a34'; const y = p.y / 1.4, e2 = Math.hypot(p.x / (cu(y) * 0.98), y); return e2 > 0.86 ? '#3f7a34' : e2 > 0.72 ? '#a9cc62' : '#e7e8a0'; };
  const cp = malla(geo, std('#8aa650', 1)); H.add(cp); pelo(cp, 130000, 0.1, '#3f7a34', H, cara);
  const hu = malla(new THREE.SphereGeometry(0.43, 48, 36), std('#8a5228', 1), [0, -0.5, 0.6]); hu.scale.z = 0.62; hu.updateMatrixWorld(); H.add(hu); pelo(hu, 26000, 0.08, '#8a5228', H);
  for (const s of [-1, 1]) { const o = malla(new THREE.SphereGeometry(0.1, 32, 24), std('#15100d', 0.05, {clearcoat: 1}), [s * 0.25, 0.36, 0.72]); H.add(o); H.add(malla(new THREE.SphereGeometry(0.028, 12, 10), new THREE.MeshBasicMaterial({color: '#fff'}), [s * 0.25 - 0.03, 0.4, 0.81])); for (const [x, y, z, a, b] of [[s * 0.98, 0.0, 0.18, 0.17, 0.36], [s * 0.5, -1.28, 0.3, 0.25, 0.2]]) { const m = malla(new THREE.SphereGeometry(1, 32, 24), std('#3f7a34', 1), [x, y, z]); m.scale.set(a, b, a); m.rotation.z = y === 0 ? s * 0.7 : 0; m.updateMatrixWorld(); H.add(m); pelo(m, 11000, 0.4, '#3f7a34', H); const im = H.children.at(-1) as THREE.InstancedMesh; void im; } }
  H.add(tubo([[-0.13, 0.17, 0.79], [-0.06, 0.1, 0.81], [0, 0.085, 0.815], [0.06, 0.1, 0.81], [0.13, 0.17, 0.79]], 0.02, std('#4a2a18', 0.8))); pon(e, H, [0, 0.0, 0], 1, [-0.05, 0.12, 0.04]);
  return fin();
};

// 23 · Gelatina
export const gelatina = (w: number, h: number) => {
  const {r, e, fin} = estudio(w, h, {fondo: '#fff', cam: [0, 3.1, 8.6], mira: [0, 0.8, 0], luz: 2.6, env: 1.2, base: '#cfd9d2', fov: 40}); fondoG(e, '#fffbe6', '#b9ecd2', '#4fbfa8'); r.toneMappingExposure = 1.05; suelo(e, -0.42, std('#8fe0c4', 0.5));
  e.add(malla(new THREE.LatheGeometry([[0, -0.1], [2.1, -0.1], [2.6, 0.1], [2.65, 0.05], [2.1, -0.2], [1.2, -0.36], [1.1, -0.42], [0, -0.42]].map(([x, y]) => new THREE.Vector2(x, y)), 120), std('#ffffff', 0.12, {clearcoat: 1, side: THREE.DoubleSide})));
  const g = new THREE.LatheGeometry(new THREE.SplineCurve([[0, -0.08], [1.75, -0.08], [1.85, 0.1], [1.7, 0.75], [1.5, 1.5], [1.2, 2.0], [0.7, 2.15], [0, 2.1]].map(([x, y]) => new THREE.Vector2(x, y))).getPoints(110), 260), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i), a = Math.atan2(z, x), k = 1 + 0.075 * Math.abs(Math.cos(a * 7)) * Math.min(1, Math.hypot(x, z)); p.setXYZ(i, x * k + 0.06 * Math.sin(y * 2.2), y, z * k); } g.computeVertexNormals();
  const j = malla(g, new THREE.MeshPhysicalMaterial({color: '#ffffff', transmission: 1, roughness: 0.06, ior: 1.36, thickness: 2.6, attenuationColor: new THREE.Color('#ff2a4d'), attenuationDistance: 1.5, clearcoat: 1, clearcoatRoughness: 0.04, envMapIntensity: 1.4})); e.add(j);
  const M: Mat = (q) => std(COL[q], 0.4); for (let i = 0; i < 9; i++) { const a = i * 2.4, d = 0.25 + azar(i) * 0.8; pon(e, fruta(i % 3 ? 'fresa' : 'naranja', M), [Math.cos(a) * d, 0.45 + azar(i + 3) * 1.1, Math.sin(a) * d], 0.27, [azar(i) * 3, azar(i + 1) * 3, azar(i + 2) * 3]); }
  // nata y fresa encima
  const n = std('#fffaf2', 0.4, {clearcoat: 0.4}); for (let k = 0; k < 4; k++) { const t = malla(new THREE.TorusGeometry(0.42 - k * 0.11, 0.17 - k * 0.012, 20, 60), n, [0, 2.24 + k * 0.17, 0]); t.rotation.x = Math.PI / 2; e.add(t); } pon(e, fruta('fresa', M), [0, 3.15, 0], 0.42, [Math.PI * 0.94, 0, 0.15]);
  return fin();
};

// 24 · Miniatura (gente diminuta en un bosque de brócoli) con desenfoque de maqueta
export const miniatura = (w: number, h: number) => {
  const {r, e, fin} = estudio(w, h, {fondo: '#bfe3f2', cam: [2.2, 3.7, 9.4], mira: [0, 0.55, 0], luz: 3.4, env: 0.6, fov: 36, sol: [-5, 6, 4]}); fondoG(e, '#fdf3d7', '#b5dcec', '#7fb8d8'); r.toneMappingExposure = 1.05;
  suelo(e, -0.55, std('#e9d3ad', 0.8)); const tabla = malla(new RoundedBoxGeometry(6.6, 0.5, 7, 4, 0.14), std('#ffffff', 0.6, {map: texturaMadera()}), [0, -0.3, 0]); e.add(tabla);
  const M: Mat = (p) => std(COL[p], p === 'verde' ? 0.75 : 0.5); ([[-1.9, 1.3, -0.9, 1.3], [-0.5, 1.55, -2.1, 1.5], [1.35, 1.35, -1.6, 1.25], [2.35, 0.95, -0.2, 0.9], [-2.6, 0.85, 0.75, 0.8]] as number[][]).forEach(([x, y, z, s], i) => pon(e, fruta('brocoli', M), [x, y * 0.86, z], s, [0, i, 0.05 * (i % 3 - 1)]));
  // zanahoria como tronco que cortan dos leñadores
  pon(e, fruta('zanahoria', M), [0.35, 0.28, 1.5], 0.95, [0, -0.25, Math.PI / 2]); for (let i = 0; i < 4; i++) { const c = malla(new THREE.CylinderGeometry(0.3, 0.3, 0.12, 40), std('#ff9a3a', 0.4), [2.35 + (i % 2) * 0.12, 0.02 + i * 0.125, 1.75]); e.add(c); e.add(malla(new THREE.CylinderGeometry(0.14, 0.14, 0.125, 30), std('#ffc06a', 0.4), [2.35 + (i % 2) * 0.12, 0.022 + i * 0.125, 1.75])); }
  const gente = (x: number, y: number, z: number, ro: number, ca: string, pa: string, pose: number) => { const g = new THREE.Group(), piel = std('#e8b088', 0.5), c = (m: THREE.Material, a: V3, b: V3, q: number) => g.add(malla(tuboVar([a, v3(a).lerp(v3(b), 0.5).toArray() as V3, b], () => q, 8, 12), m)); c(std(pa, 0.7), [-0.05, 0.02, 0], [-0.045, 0.24, 0], 0.045); c(std(pa, 0.7), [0.06, 0.02, 0.03], [0.045, 0.24, 0], 0.045); const t = malla(new THREE.CapsuleGeometry(0.085, 0.16, 8, 16), std(ca, 0.7), [0, 0.36, 0]); g.add(t); g.add(malla(new THREE.SphereGeometry(0.075, 24, 18), piel, [0, 0.57, 0])); const co = malla(new THREE.SphereGeometry(0.083, 24, 12, 0, TAU, 0, 1.5), std('#f7c325', 0.3), [0, 0.585, 0]); g.add(co); g.add(malla(new THREE.CylinderGeometry(0.11, 0.11, 0.012, 24), std('#f7c325', 0.3), [0, 0.59, 0.015])); for (const s of [-1, 1]) c(std(ca, 0.7), [s * 0.09, 0.44, 0], pose ? [s * 0.07, 0.42, 0.2] : [s * 0.2, 0.27, 0.05], 0.032); if (pose === 1) { c(std('#8a5a30', 0.6), [0, 0.42, 0.18], [0, 0.72, 0.4], 0.014); const k = malla(new THREE.BoxGeometry(0.02, 0.1, 0.13), std('#cfd6da', 0.2, {metalness: 1}), [0, 0.7, 0.42]); g.add(k); } pon(e, g, [x, y, z], 1.15, [0, ro, 0]); };
  gente(-0.55, 0, 2.35, Math.PI - 0.2, '#d9382e', '#2b3f6b', 1); gente(0.75, 0, 2.3, Math.PI + 0.25, '#2f74c9', '#3a3a3a', 1); gente(1.75, 0, 2.35, 0.9, '#f08a24', '#2b3f6b', 0); gente(-1.6, 0, 1.75, 0.5, '#3aa36a', '#5b4632', 0); gente(0.25, 0.53, 1.4, 0.2, '#8a4fc0', '#2b3f6b', 0);
  // escalera al brócoli
  for (const s of [-0.09, 0.09]) e.add(tubo([[-0.75 + s, -0.02, 0.2], [-0.65 + s, 1.0, -0.45], [-0.55 + s, 2.0, -1.1]], 0.02, std('#c98a4a', 0.6))); for (let i = 1; i < 11; i++) e.add(tubo([[-0.85 + i * 0.019, i * 0.18, 0.2 - i * 0.118], [-0.76 + i * 0.019, i * 0.18, 0.2 - i * 0.118], [-0.66 + i * 0.019, i * 0.18, 0.2 - i * 0.118]], 0.014, std('#c98a4a', 0.6), 4));
  for (let i = 0; i < 26; i++) e.add(malla(new THREE.SphereGeometry(0.09, 20, 14), std('#6cc04a', 0.35, {clearcoat: 0.4}), [-3 + azar(i) * 6, 0.03, 2.5 + azar(i + 2) * 0.8]));
  const im = fin(), c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d')!; g.drawImage(im, 0, 0); for (const [d, b] of [[0.17, 5], [0.24, 10], [0.33, 18]]) { const t = document.createElement('canvas'); t.width = w; t.height = h; const q = t.getContext('2d')!; q.filter = `blur(${b}px)`; q.drawImage(im, 0, 0); q.filter = 'none'; q.globalCompositeOperation = 'destination-in'; const l = q.createLinearGradient(0, 0, 0, h), m = 0.57; l.addColorStop(0, '#000'); l.addColorStop(Math.max(0, m - d - 0.05), '#000'); l.addColorStop(m - d + 0.06, 'transparent'); l.addColorStop(Math.min(0.99, m + d * 0.75 - 0.05), 'transparent'); l.addColorStop(Math.min(1, m + d * 0.75 + 0.05), '#000'); q.fillStyle = l; q.fillRect(0, 0, w, h); g.drawImage(t, 0, 0); } return c;
};

// 25 · Habitación isométrica
export const isometrico = (w: number, h: number) => {
  const {r, e} = estudio(w, h, {fondo: '#ffb199', cam: [9, 8.2, 9], mira: [0, 1.6, 0], luz: 2.6, env: 0.7, sol: [3, 9, 6]}); fondoG(e, '#ffd6bf', '#ff9f8a', '#e9717a'); const o = new THREE.OrthographicCamera(-4.1, 4.1, (4.1 * h) / w, (-4.1 * h) / w, 0.1, 60); o.position.set(12, 10.4, 12); o.lookAt(0, 1.3, 0);
  const b = (x: number, y: number, z: number, a: number, c: number, d: number, col: string, ro = 0.5, ex: object = {}) => { const m = malla(new RoundedBoxGeometry(a, c, d, 4, Math.min(0.07, a / 3, c / 3, d / 3)), std(col, ro, ex), [x, y, z]); e.add(m); return m; };
  b(0, -0.15, 0, 5.2, 0.3, 5.2, '#7a4b8c'); for (let i = 0; i < 8; i++) for (let k = 0; k < 8; k++) b(-2.19 + i * 0.63, 0.02, -2.19 + k * 0.63, 0.61, 0.06, 0.61, (i + k) % 2 ? '#fff4e6' : '#f7c9b0', 0.35); b(-2.5, 1.85, 0, 0.2, 3.8, 5.2, '#5fbfb4'); b(0, 1.85, -2.5, 5.2, 3.8, 0.2, '#74d0c4');
  // muebles
  const mue = '#fff1dc', enc = '#f4a261'; b(-0.25, 0.5, -2.0, 3.0, 0.9, 0.8, mue); b(-0.25, 1.0, -2.0, 3.1, 0.12, 0.88, enc); for (let i = 0; i < 3; i++) { b(-1.25 + i * 1.0, 0.5, -1.59, 0.88, 0.74, 0.05, '#ffe2bd'); b(-1.25 + i * 1.0, 0.76, -1.55, 0.3, 0.05, 0.05, '#e76f51'); }
  b(1.85, 1.15, -1.95, 1.1, 2.25, 0.95, '#e63946', 0.25, {clearcoat: 1}); b(1.85, 1.62, -1.46, 1.02, 1.2, 0.06, '#f25562', 0.25, {clearcoat: 1}); b(1.85, 0.55, -1.46, 1.02, 0.85, 0.06, '#f25562', 0.25, {clearcoat: 1}); for (const y of [1.45, 0.75]) b(1.45, y, -1.4, 0.06, 0.4, 0.08, '#fff', 0.2, {metalness: 0.6});
  b(-2.0, 0.5, -0.55, 0.8, 0.9, 1.05, '#3d405b'); b(-2.0, 1.0, -0.55, 0.88, 0.1, 1.1, '#22243a', 0.15); b(-1.59, 0.42, -0.55, 0.04, 0.5, 0.75, '#ffb347', 0.2, {emissive: '#ff8a1a', emissiveIntensity: 0.9}); for (const z of [-0.85, -0.65, -0.45, -0.25]) { const k = malla(new THREE.CylinderGeometry(0.05, 0.05, 0.06, 16), std('#ffd166'), [-1.57, 0.82, z]); k.rotation.z = Math.PI / 2; e.add(k); }
  const ol = malla(new THREE.CylinderGeometry(0.3, 0.27, 0.34, 40), std('#2a9d8f', 0.2, {clearcoat: 1}), [-2.02, 1.22, -0.55]); e.add(ol); e.add(malla(new THREE.CylinderGeometry(0.31, 0.31, 0.05, 40), std('#e9f5f2', 0.2), [-2.02, 1.41, -0.55])); e.add(malla(new THREE.SphereGeometry(0.05, 16, 12), std('#264653'), [-2.02, 1.48, -0.55])); for (let i = 0; i < 6; i++) { const v = malla(new THREE.SphereGeometry(0.09 + i * 0.03, 20, 14), new THREE.MeshPhysicalMaterial({color: '#fff', transparent: true, opacity: 0.55 - i * 0.07, roughness: 1}), [-2.0 + Math.sin(i) * 0.1, 1.65 + i * 0.2, -0.5]); v.castShadow = false; e.add(v); } b(-2.1, 2.95, -0.55, 0.65, 0.45, 1.05, '#ffd166'); b(-2.2, 3.45, -0.55, 0.4, 0.7, 0.4, '#f4a261');
  // ventana, estantes, lámpara
  b(-0.3, 2.45, -2.39, 1.5, 1.3, 0.06, '#fff'); b(-0.3, 2.45, -2.36, 1.32, 1.12, 0.06, '#8fd8ff', 0.1, {emissive: '#6fc8ff', emissiveIntensity: 0.35}); b(-0.3, 2.45, -2.32, 0.06, 1.12, 0.05, '#fff'); b(-0.3, 2.45, -2.32, 1.32, 0.06, 0.05, '#fff'); for (const y of [2.1, 2.8]) { b(-2.2, y, 1.25, 0.45, 0.07, 1.7, enc); for (let i = 0; i < 6; i++) b(-2.2, y + 0.18 + azar(i + y) * 0.06, 0.62 + i * 0.25, 0.2, 0.27 + azar(i + y) * 0.14, 0.17, ['#e63946', '#ffd166', '#06a77d', '#f1faee', '#7a4b8c', '#ff8c61'][(i + (y > 2.5 ? 2 : 0)) % 6]); }
  // mesa con comida
  const mt = malla(new THREE.CylinderGeometry(1.0, 1.0, 0.1, 80), std('#ffe8c7', 0.35), [0.75, 0.92, 0.85]); e.add(mt); e.add(malla(new THREE.CylinderGeometry(0.09, 0.35, 0.88, 40), std('#f4a261'), [0.75, 0.45, 0.85])); const M: Mat = (p) => std(COL[p], 0.4); ([['tomate', [0.35, 1.13, 0.75], 0.17], ['platano', [0.95, 1.08, 1.35], 0.26], ['brocoli', [1.3, 1.23, 0.7], 0.23], ['aguacate', [0.75, 1.06, 0.5], 0.2], ['naranja', [0.62, 1.14, 1.12], 0.17]] as [string, V3, number][]).forEach(([t, p, s], i) => pon(e, fruta(t, M), p, s, t === 'aguacate' ? [-Math.PI / 2, 0, 0.5] : t === 'platano' ? [Math.PI / 2, 0, 0.3] : [0, i, 0]));
  for (const [x, z] of [[-0.55, 1.35], [1.0, 2.15]]) { e.add(malla(new THREE.CylinderGeometry(0.33, 0.33, 0.13, 40), std('#e76f51', 0.6), [x, 0.6, z])); for (let i = 0; i < 4; i++) { const a = (i / 4) * TAU + 0.7; e.add(tubo([[x + Math.cos(a) * 0.2, 0.56, z + Math.sin(a) * 0.2], [x + Math.cos(a) * 0.24, 0.3, z + Math.sin(a) * 0.24], [x + Math.cos(a) * 0.28, 0.05, z + Math.sin(a) * 0.28]], 0.03, std('#7a4b8c'))); } }
  e.add(tubo([[0.75, 4.4, 0.85], [0.75, 4, 0.85], [0.75, 3.1, 0.85]], 0.015, std('#3d405b'))); e.add(malla(new THREE.LatheGeometry([[0.1, 0.4], [0.18, 0.36], [0.5, 0.02], [0.46, 0]].map(([x, y]) => new THREE.Vector2(x, y)), 60), std('#ffd166', 0.3, {side: THREE.DoubleSide, clearcoat: 1}), [0.75, 2.75, 0.85])); const bu = malla(new THREE.SphereGeometry(0.15, 24, 18), new THREE.MeshBasicMaterial({color: '#fff6c9'}), [0.75, 2.82, 0.85]); bu.castShadow = false; e.add(bu); const pl = new THREE.PointLight('#ffd98a', 9, 5); pl.position.set(0.75, 2.6, 0.85); e.add(pl);
  e.add(malla(new THREE.CylinderGeometry(0.28, 0.2, 0.42, 30), std('#e07a5f'), [-2.0, 0.25, 2.1])); for (let i = 0; i < 9; i++) { const a = i * 2.4; e.add(malla(tuboVar([[-2.0, 0.4, 2.1], [-2.0 + Math.cos(a) * 0.2, 0.95 + azar(i) * 0.3, 2.1 + Math.sin(a) * 0.2], [-2.0 + Math.cos(a) * 0.45, 1.0 + azar(i) * 0.5, 2.1 + Math.sin(a) * 0.45]], (t) => 0.02 + 0.07 * Math.sin(t * 3)), std('#2f9e5b', 0.5))); }
  r.render(e, o); return r.domElement;
};

// 26 · Bloques de construcción
export const bloques = (w: number, h: number) => {
  const {r, e, fin} = estudio(w, h, {fondo: '#ffcf33', cam: [3.2, 4.6, 9.6], mira: [0, 1.75, 0], luz: 3, env: 0.8, fov: 38}); fondoG(e, '#ffe680', '#ffc21f', '#f09a00'); r.toneMappingExposure = 1.02;
  const D = 0.26, HY = 0.29, L: {p: V3; c: string; t: boolean}[] = [], set = new Map<string, string>(); const f = (x: number, y: number, z: number, c: string) => set.set(`${x},${y},${z}`, c);
  for (let y = 0; y < 13; y++) { const t = (y + 0.5) / 13, R = 6.6 * Math.pow(Math.sin(Math.PI * Math.pow(t, 0.62) * 0.94 + 0.12), 0.75); for (let x = -8; x <= 8; x++) for (let z = -8; z <= 8; z++) if (Math.hypot(x, z) <= R) f(x, y, z, (x * 3 + y * 5 + z * 7) % 9 === 0 && y < 12 ? '#ffd64a' : '#e2231a'); }
  for (let x = -7; x <= 7; x++) for (let z = -7; z <= 7; z++) { const d = Math.hypot(x, z), a = Math.atan2(z, x); if (d < 6.8 * (0.55 + 0.45 * Math.abs(Math.cos(a * 2.5)))) f(x, 13, z, '#1f9d3f'); if (d < 2.2) f(x, 14, z, '#2fbf54'); if (d < 1) for (const y of [15, 16]) f(x, y, z, '#7a4a21'); }
  for (let x = -14; x <= 14; x++) for (let z = -14; z <= 14; z++) f(x, -1, z, '#2a7de1');
  set.forEach((c, k) => { const [x, y, z] = k.split(',').map(Number); const tapa = set.has(`${x},${y + 1},${z}`); if (tapa && [[1, 0], [-1, 0], [0, 1], [0, -1]].every(([a, b]) => set.has(`${x + a},${y},${z + b}`))) return; L.push({p: [x * D, y * HY + 0.15, z * D], c, t: !tapa}); });
  const m = std('#ffffff', 0.16, {clearcoat: 1, clearcoatRoughness: 0.08}), a = new THREE.InstancedMesh(new RoundedBoxGeometry(D * 0.99, HY * 0.985, D * 0.99, 2, 0.012), m, L.length), T = L.filter((q) => q.t), b = new THREE.InstancedMesh(new THREE.CylinderGeometry(D * 0.31, D * 0.31, 0.06, 28), m, T.length), M = new THREE.Matrix4(), C = new THREE.Color(); for (const i of [a, b]) { i.castShadow = i.receiveShadow = true; i.frustumCulled = false; e.add(i); }
  L.forEach((q, i) => { a.setMatrixAt(i, M.makeTranslation(...q.p)); a.setColorAt(i, C.set(q.c).multiplyScalar(0.95 + azar(i) * 0.08)); }); T.forEach((q, i) => { b.setMatrixAt(i, M.makeTranslation(q.p[0], q.p[1] + HY / 2 + 0.03, q.p[2])); b.setColorAt(i, C.set(q.c)); });
  return fin();
};

// 27 · Origami: un salmón que salta entre olas de papel
export const origami = (w: number, h: number) => {
  const {e, fin} = estudio(w, h, {fondo: '#f7ead8', cam: [0, 0.8, 11.5], mira: [0, 0.7, 0], luz: 2.7, env: 0.75, fov: 42, base: '#cfc6b8', ombre: 9}); fondoG(e, '#fff8ea', '#f8d9b6', '#eab08a');
  const pa = lienzo(512, (g) => { g.fillStyle = '#808080'; g.fillRect(0, 0, 512, 512); for (let i = 0; i < 7000; i++) { g.strokeStyle = `rgba(${azar(i) > 0.5 ? 255 : 0},0,0,.12)`; const x = azar(i + 1) * 512, y = azar(i + 2) * 512; g.beginPath(); g.moveTo(x, y); g.lineTo(x + 5, y + 5 * azar(i)); g.stroke(); } });
  const tri = (P: V3[], F: number[][], cs: string[], dest: THREE.Object3D) => F.forEach((f, i) => { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(f.flatMap((k) => P[k]), 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(f.flatMap((k) => [P[k][0] * 0.4, P[k][1] * 0.4]), 2)); g.computeVertexNormals(); dest.add(malla(g, std(cs[i % cs.length], 0.85, {side: THREE.DoubleSide, bumpMap: pa, bumpScale: 1, flatShading: true}))); });
  const S = new THREE.Group(); // cuerpo del pez
  const P: V3[] = [[-2.6, 0, 0], [-1.7, 0.62, 0.05], [-1.75, 0.0, 0.55], [-1.6, -0.5, 0.05], [-0.4, 1.0, 0.05], [-0.4, 0.05, 0.75], [-0.3, -0.75, 0.05], [1.0, 0.62, 0.02], [0.95, 0.0, 0.5], [0.95, -0.5, 0.02], [1.9, 0, 0.18], [2.9, 0.95, 0.12], [2.55, 0.02, -0.05], [2.9, -0.95, 0.12], [-0.7, 1.0, 0], [0.35, 1.65, -0.05], [0.55, 0.78, 0], [-0.55, -0.3, 0.62], [0.35, -1.25, 0.75], [0.2, -0.2, 0.6]];
  tri(P, [[0, 2, 1], [0, 3, 2], [1, 2, 5], [1, 5, 4], [2, 3, 6], [2, 6, 5], [4, 5, 8], [4, 8, 7], [5, 6, 9], [5, 9, 8], [7, 8, 10], [8, 9, 10], [10, 12, 11], [10, 13, 12], [14, 16, 15], [17, 18, 19]], ['#ef6f4d', '#ffb59c', '#e85a3b', '#f37a58', '#ffc9b3', '#ffa488', '#f28463', '#e4502f', '#ffb8a0', '#ff9a7c', '#e85a3b', '#ff9a7c', '#d9432a', '#ef6f4d', '#d9432a', '#ff8a68'], S);
  const oj = malla(new THREE.CircleGeometry(0.12, 32), std('#ffffff', 0.8)); oj.position.set(-1.93, 0.22, 0.42); oj.rotation.set(-0.5, -0.45, 0); S.add(oj); const oj2 = malla(new THREE.CircleGeometry(0.065, 32), std('#1d1a1a', 0.8)); oj2.position.set(-1.94, 0.23, 0.45); oj2.rotation.copy(oj.rotation); S.add(oj2); pon(e, S, [0.1, 1.9, 0.4], 1.02, [0.05, 0.25, -0.62]);
  for (let f = 0; f < 4; f++) { const z = -1.4 + f * 0.95, y = -1.5 - f * 0.75, Q: V3[] = [], F: number[][] = [], n = 13; for (let i = 0; i <= n; i++) { const x = -4.4 + (i / n) * 8.8 + (f % 2) * 0.34; Q.push([x, y + (i % 2 ? 0.55 : 0) + azar(i + f * 9) * 0.25, z + (i % 2 ? 0.3 : 0)], [x, y - 3.6, z + 0.2]); } for (let i = 0; i < n; i++) F.push([i * 2, i * 2 + 1, i * 2 + 2], [i * 2 + 1, i * 2 + 3, i * 2 + 2]); tri(Q, F, [['#1f5f8f', '#2a74a8'], ['#2f86bd', '#3f9ad0'], ['#5ab4e0', '#74c5ea'], ['#a4dcf2', '#c2e9f7']][f], e); }
  for (let i = 0; i < 10; i++) { const g = new THREE.TetrahedronGeometry(0.13 + azar(i) * 0.13); const m = malla(g, std(i % 2 ? '#a4dcf2' : '#ffffff', 0.85, {flatShading: true}), [-2.6 + azar(i + 1) * 5.4, -0.9 + azar(i + 4) * 1.6, 1.2]); m.rotation.set(i, i * 2, 0); e.add(m); } const sol = malla(new THREE.CylinderGeometry(1.35, 1.35, 0.05, 12), std('#ffcf5c', 0.9, {flatShading: true}), [1.4, 4.6, -2.4]); sol.rotation.x = Math.PI / 2; e.add(sol); return fin();
};

// 28 · Juguete de madera
export const madera = (w: number, h: number) => {
  const {e, fin} = estudio(w, h, {fondo: '#e8efe4', cam: [0.4, 4.6, 8.4], mira: [0, 0.55, 0], luz: 3, env: 0.6, fov: 40}); fondoG(e, '#fbfaf2', '#dfe8d6', '#b3c7ab'); suelo(e, -0.42, std('#dfe8d6', 0.9));
  const ve = lienzo(1024, (g) => { g.fillStyle = '#fff'; g.fillRect(0, 0, 1024, 1024); for (let i = 0; i < 260; i++) { const y = (i / 260) * 1024; g.strokeStyle = `rgba(110,60,20,${0.06 + azar(i) * 0.3})`; g.lineWidth = 0.8 + azar(i + 1) * 3.4; g.beginPath(); for (let x = 0; x <= 1024; x += 16) { const d = Math.hypot((x - 380) / 240, (y - 520) / 90); const yy = y + (y < 520 ? -1 : 1) * 60 * Math.exp(-d * d) + Math.sin(x * 0.007) * 12; x ? g.lineTo(x, yy) : g.moveTo(x, yy); } g.stroke(); } }, 1, true);
  const m = (c: string, r2 = 0.55) => std(c, r2, {map: ve, bumpMap: ve, bumpScale: 0.8, clearcoat: 0.12}), M: Mat = (p) => m({rojo: '#e4513d', hoja: '#5a9e4b', tallo: '#a8713c', amarillo: '#f4c542', naranja: '#ef8c3a', piel: '#4a7a3a', carne1: '#a9c76a', carne2: '#dbe29a', carne3: '#f3efc2', hueso: '#9a6236'}[p] ?? '#f0d9b0');
  const tb = malla(new RoundedBoxGeometry(5.0, 0.3, 4.2, 6, 0.12), m('#e9bd84'), [0, -0.27, 0.2]); e.add(tb);
  const media = (t: string, p: V3, s: number, ro: V3, corte: string) => { const g = new THREE.Group(), q = fruta(t, M); g.add(q); const d = malla(new THREE.CylinderGeometry(0.985, 0.985, 0.05, 60), m('#f3dcb2', 0.6)); void corte; d.rotation.z = Math.PI / 2; g.add(d); pon(e, g, p, s, ro); }; media('manzana', [-1.25, 0.72, -0.35], 0.92, [0, 0.55, 0.05], '');
  pon(e, fruta('aguacate', M), [1.15, 0.12, 0.05], 0.98, [-Math.PI / 2 + 0.1, 0, 0.3]); pon(e, fruta('zanahoria', M), [0.05, 0.2, 1.75], 0.82, [0, 0.12, Math.PI / 2]); pon(e, fruta('limon', M), [-1.75, 0.42, 1.0], 0.55, [0, 0.4, 1.3]); pon(e, fruta('fresa', M), [1.95, 0.35, -1.25], 0.55, [0.2, 0, 0.1]);
  const cu = new THREE.Shape(); cu.moveTo(0, 0); cu.lineTo(1.5, 0); cu.quadraticCurveTo(1.6, 0.42, 1.2, 0.46); cu.lineTo(0, 0.46); const ho = malla(new THREE.ExtrudeGeometry(cu, {depth: 0.07, bevelSize: 0.025, bevelThickness: 0.025}), m('#f3dcb2')); const kn = new THREE.Group(); kn.add(ho); const ma = malla(new THREE.CapsuleGeometry(0.15, 0.8, 10, 24), m('#4f9ec4')); ma.rotation.z = Math.PI / 2; ma.position.set(-0.45, 0.25, 0.035); kn.add(ma); pon(e, kn, [-0.45, 1.55, 0.3], 1.0, [0, 0.7, -0.5]); return fin();
};

// 29 · Nube de puntos que se deshace
export const puntos = (w: number, h: number) => {
  const r = new THREE.WebGLRenderer({antialias: true, preserveDrawingBuffer: true}); r.setPixelRatio(1); r.setSize(w, h, false); r.toneMapping = THREE.ACESFilmicToneMapping; const e = new THREE.Scene(); e.background = new THREE.Color('#07060d'); const c = new THREE.PerspectiveCamera(40, w / h, 0.1, 60); c.position.set(0.8, 0.9, 7.2); c.lookAt(0.1, 0.15, 0);
  const g = fruta('manzana', (p) => new THREE.MeshBasicMaterial({color: COL[p]})); g.scale.setScalar(1.35); g.rotation.set(0.12, 0.4, 0.1); g.updateMatrixWorld(true); const P: number[] = [], C: number[] = [], v = new THREE.Vector3(), k = new THREE.Color(), a = new THREE.Color('#ff2d3f'), b = new THREE.Color('#ffb545'), z = new THREE.Color('#4fd8ff');
  g.children.forEach((o, i) => { const m = o as THREE.Mesh, s = new MeshSurfaceSampler(m).build(), n = i ? 9000 : 130000; for (let j = 0; j < n; j++) { s.sample(v); v.applyMatrix4(m.matrixWorld); const u = Math.max(0, (v.x - 0.05 + 0.35 * Math.sin(v.y * 3)) / 1.3), t = Math.random() < u * 0.85 ? Math.pow(Math.random(), 2.2) * u : 0; const L = i ? 0.9 : 0.35 + 0.65 * Math.max(0, (-v.x * 0.55 + v.y * 0.5 + v.z * 0.6) / 1.35); if (i) k.set('#58e07a'); else k.copy(a).lerp(b, Math.min(1, Math.max(0, v.y * 0.4 + 0.25))); k.lerp(z, Math.min(1, t * 1.3)).multiplyScalar(L); P.push(v.x + t * 3.6, v.y + t * (1.6 * Math.sin(v.y * 3 + t * 4) + 0.9) + (Math.random() - 0.5) * t, v.z + (Math.random() - 0.5) * t * 2); C.push(k.r, k.g, k.b); } });
  const q = new THREE.BufferGeometry(); q.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); q.setAttribute('color', new THREE.Float32BufferAttribute(C, 3)); e.add(new THREE.Points(q, new THREE.PointsMaterial({size: 0.019, vertexColors: true}))); const o = malla(new THREE.SphereGeometry(1.1, 32, 24), new THREE.MeshBasicMaterial({color: '#0b0508'})); e.add(o); o.scale.set(0.9, 0.85, 0.9); o.position.x = -0.15;
  const co = new EffectComposer(r); co.setSize(w, h); co.addPass(new RenderPass(e, c)); co.addPass(new UnrealBloomPass(new THREE.Vector2(w, h), 0.45, 0.5, 0.2)); co.addPass(new OutputPass()); co.render(); return r.domElement;
};

// 30 · Todo blanco, un solo color
export const blanco = (w: number, h: number) => {
  const {r, e, fin} = estudio(w, h, {fondo: '#f1efeb', cam: [0.2, 3.5, 9.4], mira: [0, 0.85, 0], luz: 2.3, env: 0.75, fov: 40, base: '#d9d6d0', ombre: 12}); fondoG(e, '#ffffff', '#efece7', '#d8d3cb'); r.toneMappingExposure = 0.98; const b = std('#f4f1ec', 0.85), M: Mat = () => b; suelo(e, -0.3, b);
  e.add(malla(new THREE.LatheGeometry(new THREE.SplineCurve([[0, -0.2], [0.7, -0.2], [1.6, 0.25], [2.05, 0.95], [2.0, 0.98], [1.5, 0.35], [0.6, -0.05], [0, -0.05]].map(([x, y]) => new THREE.Vector2(x, y))).getPoints(80), 120), std('#f4f1ec', 0.8, {side: THREE.DoubleSide})));
  ([['brocoli', [-0.95, 1.35, -0.5], 0.85, [0.1, 0, 0.3]], ['zanahoria', [0.95, 1.45, -0.7], 0.95, [-0.2, 0, -0.5]], ['platano', [-0.1, 1.05, 0.95], 0.75, [0.5, 0, 0.1]], ['limon', [1.15, 1.0, 0.45], 0.5, [0, 0, 1]], ['naranja', [-1.0, 0.95, 0.5], 0.55, [0, 0, 0]], ['aguacate', [-2.2, 0.25, 2.0], 0.62, [-1.2, 0, 0.4]], ['fresa', [2.1, 0.12, 1.9], 0.45, [0.4, 0, 1.3]]] as [string, V3, number, V3][]).forEach(([t, p, s, q]) => pon(e, fruta(t, M), p, s, q));
  pon(e, fruta('tomate', (p) => std(p === 'rojo' ? '#e3170f' : '#2f8f33', 0.16, {clearcoat: 1})), [0.1, 1.75, 0.15], 0.82, [0.25, 0.3, -0.1]); return fin();
};

// Bodegón que usan los estilos «pintados» como modelo del natural
export const modelo = (w: number, h: number, L: [string, V3, number, V3][], bg: [string, string, string], col: Record<string, string> = {}, su = '#8a4a2a', cam: V3 = [0, 2.2, 8.6], mira: V3 = [0, 0.6, 0]) => {
  const {e, fin} = estudio(w, h, {fondo: '#000', cam, mira, luz: 3.6, env: 0.42, fov: 40, sol: [-6, 6, 4]}); fondoG(e, ...bg); if (su) suelo(e, -0.8, std(su, 0.8)); L.forEach(([t, p, s, r]) => pon(e, fruta(t, (q) => std(col[q] ?? COL[q], 0.38, {clearcoat: 0.3})), p, s, r)); return fin();
};
