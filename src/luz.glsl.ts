// Trazador de rayos propio: cada píxel sigue cientos de rayos reales por la escena (rebotes, cristal, luz que entra en la comida).
export const NUCLEO = (escena: string) => `#version 300 es
precision highp float; precision highp int; out vec4 o; uniform vec2 R; uniform int F; uniform sampler2D prev; uniform vec4 B[70]; uniform vec4 Q[70];
#define PI 3.14159265
uvec4 s; float rnd(){ s=s*1664525u+1013904223u; s.x+=s.y*s.w; s.y+=s.z*s.x; s.z+=s.x*s.y; s.w+=s.y*s.z; s^=s>>16u; s.x+=s.y*s.w; s.y+=s.z*s.x; s.z+=s.x*s.y; s.w+=s.y*s.z; return float(s.x>>8u)/16777216.; }
float h1(vec3 p){ uvec3 q=uvec3(ivec3(floor(p))+ivec3(32768)); uint n=q.x*1597334677u^q.y*3812015801u^q.z*2798796415u; n=(n^(n>>15u))*2246822519u; n^=n>>13u; return float(n&0xffffffu)/16777216.; }
float ns(vec3 p){ vec3 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(mix(h1(i),h1(i+vec3(1,0,0)),f.x),mix(h1(i+vec3(0,1,0)),h1(i+vec3(1,1,0)),f.x),f.y),mix(mix(h1(i+vec3(0,0,1)),h1(i+vec3(1,0,1)),f.x),mix(h1(i+vec3(0,1,1)),h1(i+vec3(1,1,1)),f.x),f.y),f.z); }
float fb(vec3 p){ float a=.5,r=0.; for(int i=0;i<5;i++){ r+=a*ns(p); p=p*2.03+7.1; a*=.5; } return r/.97; }
float smin(float a,float b,float k){ float h=max(k-abs(a-b),0.)/k; return min(a,b)-h*h*k*.25; }
mat2 rot(float a){ float c=cos(a),q=sin(a); return mat2(c,-q,q,c); }
struct M{ vec3 c; float ru; float f0; float sss; };
${escena}
float O1(vec3 p){ return mapO(p).x; }
vec3 nO(vec3 p){ const vec2 k=vec2(1,-1); const float e=.0007; return normalize(k.xyy*O1(p+k.xyy*e)+k.yyx*O1(p+k.yyx*e)+k.yxy*O1(p+k.yxy*e)+k.xxx*O1(p+k.xxx*e)); }
vec3 nG(vec3 p){ const vec2 k=vec2(1,-1); const float e=.0007; return normalize(k.xyy*mapG(p+k.xyy*e)+k.yyx*mapG(p+k.yyx*e)+k.yxy*mapG(p+k.yxy*e)+k.xxx*mapG(p+k.xxx*e)); }
float march(vec3 ro,vec3 rd,float sg,float mx,out int que){ float t=0.; que=0; for(int i=0;i<220;i++){ vec3 p=ro+rd*t; float a=O1(p), b=sg*mapG(p), d=min(a,b); if(d<.0004+.00004*t){ que=a<b?1:2; return t; } t+=d*PASO; if(t>mx)break; } return mx; }
mat3 base(vec3 n){ vec3 a=abs(n.y)<.99?vec3(0,1,0):vec3(1,0,0),x=normalize(cross(a,n)); return mat3(x,cross(n,x),n); }
vec3 cosd(vec3 n){ float a=2.*PI*rnd(),r=sqrt(rnd()); return base(n)*vec3(r*cos(a),r*sin(a),sqrt(max(0.,1.-r*r))); }
vec3 ggx(vec3 n,float ru){ float a=ru*ru,u=rnd(),f=2.*PI*rnd(),c=sqrt((1.-u)/(1.+(a*a-1.)*u)),q=sqrt(max(0.,1.-c*c)); return base(n)*vec3(q*cos(f),q*sin(f),c); }
// ventana: centro LC, ejes LX LY (semilados), con cruceta
vec3 LN(){ return normalize(cross(LX,LY)); }
float marco(vec2 u){ return step(.03,abs(u.x))*step(.02,abs(u.y))*step(.015,abs(abs(u.y)-.52)); }
vec3 nee(vec3 p,vec3 n){ vec2 u=vec2(rnd(),rnd())*2.-1.; if(marco(u)<.5)return vec3(0); vec3 q=LC+LX*u.x+LY*u.y,d=q-p; float r2=dot(d,d),r=sqrt(r2); d/=r; float c=dot(n,d),cl=abs(dot(LN(),d)); if(c<=0.)return vec3(0); int w; float t=march(p+n*.003,d,1.,r-.01,w); if(w!=0)return vec3(0); return LE*c*cl*4.*length(LX)*length(LY)/(r2*PI); }
float luz(vec3 ro,vec3 rd,out vec2 u){ vec3 n=LN(); float d=dot(rd,n); if(abs(d)<1e-5)return 1e9; float t=dot(LC-ro,n)/d; if(t<.001)return 1e9; vec3 q=ro+rd*t-LC; u=vec2(dot(q,LX)/dot(LX,LX),dot(q,LY)/dot(LY,LY)); if(abs(u.x)>1.||abs(u.y)>1.||marco(u)<.5)return 1e9; return t; }
vec3 inv(vec3 A){ A=clamp(A,.001,.98); return 1.-exp(-5.09406*A+2.61188*A*A-4.31805*A*A*A); }
vec3 traza(vec3 ro,vec3 rd){ vec3 T=vec3(1),L=vec3(0); bool es=true; float sg=mapG(ro)<0.?-1.:1.;
  for(int b=0;b<14;b++){ int w; float t=march(ro,rd,sg,60.,w); vec2 u; float tl=sg>0.?luz(ro,rd,u):1e9; if(tl<t){ if(es)L+=(b>1&&sg>0.?min(T*LE,vec3(3.5)):T*LE); break; } if(w==0){ L+=T*cielo(rd,b); break; }
    vec3 p=ro+rd*t; if(sg<0.){ vec3 a=vec3(0); float tt=min(t,6.); for(int i=0;i<10;i++)a+=absor(ro+rd*tt*(float(i)+rnd())/10.); T*=exp(-a*tt/10.); }
    if(w==2){ vec3 n=nG(p)*sg; n=normalize(n); float c=clamp(-dot(rd,n),0.,1.),e=sg>0.?1./IOR:IOR,k=1.-e*e*(1.-c*c),f; if(k<0.)f=1.; else { float c2=sqrt(k),a=(e*c-c2)/(e*c+c2),q=(c-e*c2)/(c+e*c2); f=.5*(a*a+q*q); } if(rnd()<f){ rd=reflect(rd,n); ro=p+n*.0025; } else { rd=normalize(e*rd+(e*c-sqrt(k))*n); ro=p-n*.0025; sg=-sg; } es=true; continue; }
    float id=mapO(p).y; vec3 n=nO(p); if(dot(n,rd)>0.)n=-n; vec3 g=n; M m=mat(id,p,n); if(dot(n,rd)>-.02)n=normalize(n-rd*(dot(n,rd)+.03)); vec3 h=ggx(n,m.ru); float vh=clamp(-dot(rd,h),0.,1.),fr=m.f0+(1.-m.f0)*pow(1.-vh,5.)*(1.-m.ru*.7);
    if(rnd()<fr){ rd=reflect(rd,h); if(dot(rd,g)<=0.)break; ro=p+g*.003; es=true; continue; }
    if(sg<0.){ T*=m.c; rd=cosd(n); ro=p+g*.003; es=true; continue; }
    if(m.sss>0.){ vec3 al=inv(m.c),q=p-g*.004,d=cosd(-g); bool ok=false; for(int i=0;i<48;i++){ float l=-log(max(rnd(),1e-6))*m.sss; float dd=-O1(q); if(l<dd)q+=d*l; else { vec3 z=q+d*l; if(O1(z)<0.)q=z; else { float lo=0.,hi=l; for(int j=0;j<7;j++){ float mi=.5*(lo+hi); if(O1(q+d*mi)<0.)lo=mi; else hi=mi; } q+=d*hi; ok=true; break; } } T*=al; float mxx=max(T.x,max(T.y,T.z)); if(mxx<.02)break; float a=2.*PI*rnd(),zz=2.*rnd()-1.,rr=sqrt(1.-zz*zz); d=vec3(rr*cos(a),rr*sin(a),zz); } if(!ok)break; p=q; g=nO(p); n=g; }
    else T*=m.c;
    L+=T*nee(p,n); rd=cosd(n); if(dot(rd,g)<=0.)rd=reflect(rd,g); ro=p+g*.003; es=false; if(b>3){ float q=clamp(max(T.x,max(T.y,T.z)),.05,1.); if(rnd()>q)break; T/=q; } }
  return L; }
void main(){ s=uvec4(gl_FragCoord.xy,uint(F),uint(gl_FragCoord.x*7.)+77u); for(int i=0;i<3;i++)rnd();
  vec2 j=vec2(rnd()+rnd()-1.,rnd()+rnd()-1.)*.75, u=(gl_FragCoord.xy+j-.5*R)/R.y*2.*TANF; vec3 w=normalize(CA-CP),x=normalize(cross(w,vec3(0,1,0))),y=cross(x,w); vec3 d=normalize(w+x*u.x+y*u.y); float ft=FOCO/dot(d,w); vec3 fp=CP+d*ft; float a=2.*PI*rnd(),r=LENTE*sqrt(rnd()); vec3 ro=CP+(x*cos(a)+y*sin(a))*r; vec3 c=traza(ro,normalize(fp-ro)); if(any(isnan(c))||any(isinf(c)))c=vec3(0); c=min(c,vec3(5.)); vec4 q=texelFetch(prev,ivec2(gl_FragCoord.xy),0); o=q+vec4(c,1.); }`;
export const REVELADO = `#version 300 es
precision highp float; out vec4 o; uniform vec2 R; uniform sampler2D prev; uniform float ex; uniform float sg2;
vec3 agx(vec3 v){ const mat3 A=mat3(.842479,.0423282,.0423756,.0784336,.878469,.0784336,.0792237,.0791661,.879143); v=A*v; v=clamp(log2(max(v,1e-10)),-12.47393,4.026069); v=(v+12.47393)/16.5; vec3 x2=v*v,x4=x2*x2; v=15.5*x4*x2-40.14*x4*v+31.96*x4-6.868*x2*v+.4298*x2+.1191*v-.00232; float l=dot(v,vec3(.2126,.7152,.0722)); v=pow(v,vec3(1.36)); v=l*.0+mix(vec3(dot(v,vec3(.2126,.7152,.0722))),v,1.42); const mat3 I=mat3(1.19688,-.0528968,-.0529716,-.0980209,1.1519,-.0980434,-.0990297,-.0989612,1.15107); return clamp(I*v,0.,1.); }
vec3 px(ivec2 p){ vec4 q=texelFetch(prev,clamp(p,ivec2(0),ivec2(R)-1),0); return q.rgb/max(q.a,1.); }
void main(){ ivec2 p=ivec2(gl_FragCoord.xy); vec3 a=vec3(0),P[9]; float w=0.; for(int k=0;k<9;k++)P[k]=sqrt(px(p+ivec2(k%3-1,k/3-1))+.004); for(int y=-5;y<=5;y++)for(int x=-5;x<=5;x++){ float e=0.; for(int k=0;k<9;k++){ vec3 d=sqrt(px(p+ivec2(x+k%3-1,y+k/3-1))+.004)-P[k]; e+=min(dot(d,d),.02); } float g=exp(-max(e/9.-sg2,0.)/(sg2*.7)-float(x*x+y*y)*.03); a+=min(px(p+ivec2(x,y)),vec3(9.))*g; w+=g; } vec3 c=a/w; vec2 v=gl_FragCoord.xy/R-.5; c*=ex*(1.-.75*dot(v,v)); c=agx(c); float g=fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453)-.5; c+=g*.016; o=vec4(c,1.); }`;
const LINO = `float lino(vec3 p){ return (.09*sin(p.x*1.1+p.z*.8+1.)*sin(p.z*.9-p.x*.45)+.09)+.10*pow(fb(vec3(p.xz*.55+3.,1.)),2.); }
float tela(vec3 p){ vec2 q=p.xz*88.+.8*vec2(ns(p*6.),ns(p*6.+9.)); float a=abs(sin(q.x)),b=abs(sin(q.y)); float k=step(0.,sin(q.x*.5+PI*.25)*sin(q.y*.5+PI*.25)); return mix(a*.6+b*.25,b*.6+a*.25,k)*(.75+.5*ns(vec3(q*.35,2.))); }`;
const MADERA = `vec3 mad(vec3 p,out float al){ float pl=floor(p.z*.42+20.); vec3 q=vec3(p.x*.32+pl*7.3,p.z*2.3,pl); float an=fb(vec3(q.x*.6,q.y*.55,pl))*9.+q.y*1.2, r=.5+.5*sin(an*3.); float fi=fb(vec3(p.x*1.6,p.z*58.,pl)), f2=ns(vec3(p.x*7.,p.z*190.,1.)); fi=smoothstep(.2,.8,fi); al=fi*.6+r*.25+f2*.25; vec3 c=mix(M1,M2,clamp(r*.28+fi*.72-.02,0.,1.)); c*=.82+.36*f2; c*=.85+.3*h1(vec3(pl,3.,1.)); float ju=abs(fract(p.z*.42+20.)-.5); c*=1.-.75*smoothstep(.494,.4995,ju); return c; }
#define ONDA(H,E,K) { float a0=H(p); vec3 gr=vec3(H(p+vec3(E,0,0))-a0,H(p+vec3(0,E,0))-a0,H(p+vec3(0,0,E))-a0)/E; n=normalize(n-K*(gr-n*dot(gr,n))); }
`;
const CUARTO = `vec3 cielo(vec3 d,int b){ vec3 c=mix(vec3(.17,.15,.13),vec3(.42,.40,.37),smoothstep(-.3,.9,d.y)); c+=vec3(.5,.42,.33)*.7*smoothstep(.72,.98,dot(d,normalize(vec3(.95,.35,.35)))); c+=FONDO(d); return c*AMB; }`;
export const ESCENAS: {n: string; f: string; ex: number}[] = [
{n: 'huevos', ex: 1.75, f: `
const vec3 LC=vec3(-6.,5.2,-1.5),LX=vec3(1.1,0,2.4),LY=vec3(0.9,2.1,-.41),LE=vec3(15.,13.6,11.6),CP=vec3(.6,4.1,7.6),CA=vec3(0,.62,0); const float TANF=.385,FOCO=7.7,LENTE=.13,PASO=.86,IOR=1.5,AMB=1.0; const vec3 M1=vec3(.10,.052,.028),M2=vec3(.33,.19,.105);
vec3 FONDO(vec3 d){return vec3(0);} ${LINO}${MADERA}${CUARTO}
float ov(vec3 p,vec3 c,vec3 r,float k){ p-=c; p.xy*=rot(r.z); p.yz*=rot(r.x); p.xz*=rot(r.y); p/=k; float w=1.+.17*p.y; return (length(vec3(p.x*w,p.y*.745,p.z*w))-.5)*.86*k; }
vec3 loc(vec3 p,vec3 c,vec3 r){ p-=c; p.xy*=rot(r.z); p.yz*=rot(r.x); p.xz*=rot(r.y); return p; }
float bol(vec3 p){ p-=vec3(0,1.55,0); float r=length(p.xz); r+=.012*sin(atan(p.z,p.x)*3.); float d=abs(length(vec2(r,p.y*1.18))-1.68)-.045; d=max(d,p.y+.62); float e=length(vec2(r-1.59,p.y+.62))-.052; return min(smin(d*.84,e,.03),max(length(vec2(max(r-.72,0.),0.))-.02,abs(p.y+1.42)-.12)); }
const vec3 E1=vec3(-.54,.98,.38),E2=vec3(.55,.98,.34),E3=vec3(.0,1.0,-.55),E4=vec3(.02,1.66,-.05),E5=vec3(.95,.54,2.0); const vec3 R1=vec3(.35,.3,.55),R2=vec3(.3,1.,-.75),R3=vec3(.2,2.,1.4),R4=vec3(.25,.6,1.2),R5=vec3(.25,1.4,1.15);
vec2 mapO(vec3 p){ vec2 r=vec2(p.y,1.); float cl=max(abs((p.x+.35)*.92+p.z*.3)-2.35,abs(p.z*.95-(p.x+.35)*.3+.1)-2.6); float te=max(p.y-.012-.75*lino(p)*smoothstep(2.6,1.4,length(p.xz))-.35*lino(p),cl)*.8; if(te<r.x)r=vec2(te,2.); float b=bol(p-vec3(0,.03,0)); if(b<r.x)r=vec2(b,3.); float a=ov(p,E1,R1,1.),c=ov(p,E2,R2,1.02),d=ov(p,E3,R3,.98),e=ov(p,E4,R4,1.),f=ov(p,E5,R5,1.); if(a<r.x)r=vec2(a,10.); if(c<r.x)r=vec2(c,11.); if(d<r.x)r=vec2(d,12.); if(e<r.x)r=vec2(e,13.); if(f<r.x)r=vec2(f,14.); return r; }
float mapG(vec3 p){return 1e3;} vec3 absor(vec3 p){return vec3(0);}
float poro(vec3 p){ return .35*ns(p*34.)+.5*ns(p*75.)+.12*fb(p*9.); } float mh(vec3 p){ float a; mad(p,a); return a; }
float gra(vec3 p){ return ns(p*40.)*.6+ns(p*15.); }
M mat(float id,vec3 p,inout vec3 n){ if(id<1.5){ float a; vec3 c=mad(p,a); ONDA(mh,.002,.0035) return M(c,.42+.2*a,.04,0.); } if(id<2.5){ ONDA(tela,.0015,.0045) float t=tela(p); return M(mix(vec3(.42,.36,.29),vec3(.74,.67,.57),.35+.65*t),.95,.02,0.); }
  if(id<3.5){ ONDA(gra,.003,.0022) float sp=smoothstep(.73,.79,ns(p*24.))+.7*smoothstep(.78,.83,ns(p*46.+4.)); vec3 c=mix(vec3(.72,.67,.58),vec3(.22,.13,.07),clamp(sp,0.,1.)*.75); float bo=smoothstep(.92,.985,p.y); c=mix(c,vec3(.33,.2,.11),bo*.8); return M(c,.24,.045,0.); }
  vec3 q; vec3 c; if(id<10.5){q=loc(p,E1,R1);c=vec3(.62,.36,.215);} else if(id<11.5){q=loc(p,E2,R2);c=vec3(.71,.475,.32);} else if(id<12.5){q=loc(p,E3,R3);c=vec3(.56,.31,.18);} else if(id<13.5){q=loc(p,E4,R4);c=vec3(.66,.405,.255);} else {q=loc(p,E5,R5);c=vec3(.88,.79,.68);}
  float f=fb(q*3.1+id); c*=id>13.5?.95+.1*f:.86+.3*f; c=mix(c,vec3(.86,.72,.6),.2*smoothstep(.52,.75,fb(q*7.+id*3.))); float sp=smoothstep(.80,.86,ns(q*21.+id*5.))*step(.3,fb(q*1.7+id)); c=mix(c,vec3(.27,.12,.055),sp*.55); ONDA(poro,.002,.0021) return M(c,.40,.036,.018); }`},
{n: 'miel', ex: 1.6, f: `
const vec3 LC=vec3(-4.6,4.6,-5.6),LX=vec3(2.6,0,-1.7),LY=vec3(.45,2.3,.7),LE=vec3(15.5,13.4,10.6),CP=vec3(.5,3.0,8.6),CA=vec3(.15,1.25,0); const float TANF=.36,FOCO=8.2,LENTE=.12,PASO=.85,IOR=1.5,AMB=.95; const vec3 M1=vec3(.15,.082,.042),M2=vec3(.44,.27,.15);
vec3 FONDO(vec3 d){ float a=ns(d*5.+2.); return vec3(.16,.19,.09)*smoothstep(.35,.8,a)*step(d.z,0.)*.8+vec3(.4,.33,.22)*.6*smoothstep(-.2,.35,d.y)*smoothstep(.4,-.7,d.x)*step(d.z,0.);} ${LINO}${MADERA}${CUARTO}
float cil(vec3 p,float r,float h,float k){ vec2 d=vec2(length(p.xz)-r+k,abs(p.y)-h+k); return min(max(d.x,d.y),0.)+length(max(d,0.))-k; }
#define NIV 1.92
float mapG(vec3 p){ float an=atan(p.z,p.x); float r=length(p.xz); float d=cil(p-vec3(0,1.17,0),1.06,1.1,.2); d=smin(d,cil(p-vec3(0,2.42,0),.86,.32,.04),.16); d=min(d,length(vec2(r-.87,clamp(p.y,2.4,2.58)-p.y))-.055); d=min(d,length(vec2(r-.85,p.y-2.73))-.055); float ca=min(cil(p-vec3(0,2.05,0),.98,1.05-.05,.17),cil(p-vec3(0,2.8,0),.78,.8,.03)); ca=min(max(cil(p-vec3(0,1.2,0),.98,1.03,.17),0.*p.y-1.),cil(p-vec3(0,2.6,0),.775,.75,.03)); float me=.05*exp(-(.98-r)*(.98-r)*81.); ca=max(ca,NIV+me-p.y); return max(d,-ca)*.92; }
vec3 absor(vec3 p){ float in1=cil(p-vec3(0,1.2,0),.98,1.03,.17); if(in1<0.&&p.y<NIV+.06) return vec3(.05,.27,1.45); return vec3(.05,.02,.045); }
vec3 dp(vec3 p){ p-=vec3(1.0,.33,2.0); p.xz*=rot(-.42); p.xy*=rot(-.075); return p; }
float dip(vec3 p){ vec3 q=dp(p); float r=length(q.yz); float s=length(vec3(max(abs(q.x-1.55)-1.35,0.),q.yz))-.062-.02*smoothstep(1.,2.9,q.x); float e=length(q*vec3(.82,1,1))-.36; float su=.05*(.5+.5*cos(q.x*46.)); return min(s,(e+su*step(abs(q.x),.42))*.62); }
float gota(vec3 p){ vec3 q=p-vec3(.86,.0,2.12); float a=atan(q.z,q.x); return (length(vec3(q.x*.8,q.y*3.4,q.z)*(1.+.06*sin(a*3.)))-.52)*.29; }
vec2 mapO(vec3 p){ vec2 r=vec2(p.y,1.); float d=dip(p); if(d<r.x)r=vec2(d,4.); float g=smin(gota(p),length(dp(p)*vec3(.85,1,1))-.345,.12); if(g<r.x)r=vec2(g,5.); float cl=max(abs((p.x+1.8)*.9+p.z*.35)-1.7,abs(p.z*.9-(p.x+1.8)*.35+.4)-2.3),te=max(p.y-.012-lino(p*1.3)*.35,cl)*.75; if(te<r.x)r=vec2(te,2.); return r; }
float mh(vec3 p){ float a; mad(p,a); return a; }
M mat(float id,vec3 p,inout vec3 n){ if(id<1.5){ float a; vec3 c=mad(p,a); ONDA(mh,.002,.0035) return M(c,.4+.2*a,.04,0.); } if(id<2.5){ ONDA(tela,.0015,.0045) float t=tela(p); return M(mix(vec3(.45,.4,.32),vec3(.78,.72,.62),.35+.65*t),.95,.02,0.); }
  if(id<4.5){ vec3 q=dp(p); float f=fb(vec3(q.x*2.,q.yz*34.)); return M(mix(vec3(.42,.24,.12),vec3(.68,.45,.26),f),.5,.04,0.); } return M(vec3(.93,.50,.06),.05,.045,.11); }`},
{n: 'arandanos', ex: 1.9, f: `
const vec3 LC=vec3(-5.6,5.4,-2.6),LX=vec3(1.5,0,2.3),LY=vec3(.9,2.,-.6),LE=vec3(14.,13.4,12.4),CP=vec3(.3,4.2,6.6),CA=vec3(0,.78,.05); const float TANF=.40,FOCO=6.75,LENTE=.12,PASO=.84,IOR=1.33,AMB=1.05; const vec3 M1=vec3(.10,.055,.03),M2=vec3(.36,.215,.125);
vec3 FONDO(vec3 d){return vec3(0);} ${LINO}${MADERA}${CUARTO}
float bol(vec3 p){ p-=vec3(0,1.62,0); float r=length(p.xz)+.01*sin(atan(p.z,p.x)*3.); float d=max(abs(length(vec2(r,p.y*1.2))-1.6)-.04,p.y+.55); return min(smin(d*.82,length(vec2(r-1.46,p.y+.55))-.05,.03),max(r-.7,abs(p.y+1.47)-.13)); }
mat3 base2(vec3 n){ vec3 a=abs(n.y)<.99?vec3(0,1,0):vec3(1,0,0),x=normalize(cross(a,n)); return mat3(x,cross(n,x),n); }
#define NB 70
float bay(vec3 p,int i,out vec3 q){ q=p-B[i].xyz; float R=B[i].w,l=length(q); if(l>R*1.35)return l-R*1.14; vec3 a=Q[i].xyz; float y=dot(q,a); vec3 e=q-a*y; float r=length(e)/R; mat3 b=base2(a); float an=atan(dot(q,b[1]),dot(q,b[0])); float d=l-R*(1.-.05*y*y/(R*R)); if(y>0.){ float es=.36+.085*cos(an*5.+Q[i].w*9.); float co=smoothstep(.075,.0,abs(r-es+.05)); d-=R*.10*co*(.7+.3*cos(an*5.+Q[i].w*9.)); d+=R*.17*smoothstep(es-.05,es-.17,r); } return d*.72; }
vec2 mapO(vec3 p){ vec2 r=vec2(p.y,1.); float cl=max(abs((p.x-.5)*.92-p.z*.35)-2.2,abs(p.z*.95+(p.x-.5)*.35)-2.5),te=max(p.y-.012-lino(p)*.5,cl)*.8; if(te<r.x)r=vec2(te,2.); float b=bol(p-vec3(0,.03,0)); if(b<r.x)r=vec2(b,3.); vec3 q; float bd=min(length(p-vec3(0,1.05,0))-1.75,length(p-vec3(1.2,.2,2.))-1.3); if(bd<.05||bd<r.x){ if(bd>.1){ if(bd<r.x)r=vec2(bd,20.); } else for(int i=0;i<NB;i++){ float d=bay(p,i,q); if(d<r.x)r=vec2(d,20.+float(i)); } } return r; }
float mapG(vec3 p){return 1e3;} vec3 absor(vec3 p){return vec3(0);} float mh(vec3 p){ float a; mad(p,a); return a; } float pi2(vec3 p){ return fb(p*13.)+.25*ns(p*90.); }
M mat(float id,vec3 p,inout vec3 n){ if(id<1.5){ float a; vec3 c=mad(p,a); ONDA(mh,.002,.0035) return M(c,.42+.2*a,.04,0.); } if(id<2.5){ ONDA(tela,.0015,.0045) float t=tela(p); return M(mix(vec3(.42,.37,.3),vec3(.76,.7,.6),.35+.65*t),.95,.02,0.); } if(id<3.5){ float sp=smoothstep(.76,.82,ns(p*26.)); return M(mix(vec3(.76,.73,.67),vec3(.3,.2,.12),sp*.6),.2,.045,0.); }
  int i=int(id-19.5); vec3 q=p-B[i].xyz; float R=B[i].w; vec3 a=Q[i].xyz; float y=dot(q,a),r=length(q-a*y)/R; float f=fb(q*7.+float(i)*3.),f2=fb(q*19.+float(i)); float ce=smoothstep(.36,.72,f*.75+f2*.35+.12*Q[i].w); ce*=1.-.75*smoothstep(.62,.74,fb(q*vec3(11.,5.,8.)+9.+float(i))); vec3 c=mix(vec3(.018,.017,.05),vec3(.20,.245,.42),ce*.82); c=mix(c,vec3(.07,.025,.075),.35*smoothstep(.5,.7,fb(q*3.+float(i)*7.))); if(y>0.&&r<.42){ float k=smoothstep(.42,.24,r); c=mix(c,vec3(.075,.045,.05),k*.85); } ONDA(pi2,.003,.0035) return M(c,mix(.27,.62,ce),.042,0.); }`},
{n: 'aguacate', ex: 1.6, f: `
const vec3 LC=vec3(-5.8,5.0,-2.4),LX=vec3(1.4,0,2.4),LY=vec3(.9,2.1,-.5),LE=vec3(15.,13.8,12.),CP=vec3(.25,5.4,5.9),CA=vec3(.12,.35,.1); const float TANF=.43,FOCO=7.35,LENTE=.10,PASO=.8,IOR=1.33,AMB=1.05; const vec3 M1=vec3(.24,.14,.075),M2=vec3(.58,.39,.235);
vec3 FONDO(vec3 d){return vec3(0);} ${LINO}${MADERA}${CUARTO}
float per(vec3 p,float R){ float a=length(p-vec3(0,0,.38))-R, b=length(p-vec3(0,0,-.62))-R*.55; return smin(a,b,1.15*R)+.0; }
vec3 L1(vec3 p){ p-=vec3(-.72,.72,.35); p.xz*=rot(.35); p.xy*=rot(-.05); p.yz*=rot(.03); return p; } vec3 L2(vec3 p){ p-=vec3(.95,.70,-.35); p.xz*=rot(-.5); p.xy*=rot(.13); p.yz*=rot(-.06); return p; }
float pie(vec3 q){ return .022*(fb(q*8.)-.5)+.02*(1.-abs(ns(q*13.)*2.-1.)); }
float mit(vec3 q,float hu){ float d=per(q,.86); if(d<.12)d-=pie(q)*smoothstep(.0,-.12,q.y); float c=q.y-.006*sin(q.x*5.+1.)*sin(q.z*4.)-.0016*sin(q.z*60.+q.x*9.); float k=.035,h=max(k-abs(d-c),0.)/k; d=max(d,c)+h*h*k*.25; if(hu>.5)d=max(d,-(length((q-vec3(0,.02,.40))*vec3(1,1.05,.96))-.435)); return d*.85; }
float hue(vec3 q){ return (length((q-vec3(0,.05,.40))*vec3(1,1.05,.96))-.42)*.92; }
vec2 mapO(vec3 p){ vec2 r=vec2(p.y+.0,1.); float a=mit(L1(p),1.),b=mit(L2(p),1.),h=hue(L1(p)); if(a<r.x)r=vec2(a,30.); if(b<r.x)r=vec2(b,31.); if(h<r.x)r=vec2(h,32.); vec3 sq=p; for(int i=0;i<16;i++){ vec3 q=(i<11?L1(p):p)-B[i].xyz; if(dot(q,q)<.02){ q.xz*=rot(Q[i].w*6.); q.xy*=rot(Q[i].x); vec3 e=abs(q)-vec3(.026,.011,.021)*(.6+Q[i].y); float d=(length(max(e,0.))+min(max(e.x,max(e.y,e.z)),0.)-.003); if(d<r.x)r=vec2(d,33.); } else { float d=length(q)-.09; if(d<r.x)r=vec2(max(d,.04),33.); } } return r; }
float mapG(vec3 p){return 1e3;} vec3 absor(vec3 p){return vec3(0);} float mh(vec3 p){ float a; mad(p,a); return a; } float hb(vec3 p){ return fb(L1(p)*vec3(7.,4.,7.))+.3*ns(p*50.); } float cb(vec3 p){ return fb(p*16.)*.8+.25*ns(p*60.); }
M mat(float id,vec3 p,inout vec3 n){ if(id<1.5){ float a; vec3 c=mad(p,a); ONDA(mh,.002,.0035) return M(c,.45+.2*a,.04,0.); }
  if(id>32.5)return M(vec3(.95),.12,.05,.05); if(id>31.5){ vec3 q=L1(p)-vec3(0,.05,.4); float f=fb(vec3(atan(q.z,q.x)*2.,q.y*3.,2.)+q*3.),v=smoothstep(.06,.0,abs(fb(q*4.5+3.)-.5)); vec3 c=mix(vec3(.23,.10,.042),vec3(.47,.255,.12),f); c=mix(c,vec3(.17,.07,.03),v*.6); ONDA(hb,.003,.006) return M(c,.30,.045,0.); }
  vec3 q=id<30.5?L1(p):L2(p); float d=per(q,.86); if(q.y>-.045&&d<-.012){ float w=-d; float h=length((q-vec3(0,.02,.4)))-.43; vec3 c=mix(vec3(.34,.47,.10),vec3(.70,.74,.27),smoothstep(.0,.16,w)); c=mix(c,vec3(.86,.80,.42),smoothstep(.10,.40,w)); c=mix(c,vec3(.80,.70,.34),smoothstep(.10,.0,h)*.6); c*=.93+.14*fb(q*9.); c=mix(c,vec3(.60,.62,.2),.35*smoothstep(.62,.72,fb(vec3(q.x*16.,1.,q.z*5.)))); ONDA(cb,.003,.0045) return M(c,.30,.042,.035); }
  float t=pie(q)*22.; return M(mix(vec3(.018,.026,.010),vec3(.085,.11,.032),clamp(t+.3,0.,1.)),.38,.045,0.); }`},
];
