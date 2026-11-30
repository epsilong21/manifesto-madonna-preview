(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,13958,e=>{e.v({className:"FfycyG_className",variable:"FfycyG_variable"})},12144,e=>{e.v({className:"DaAiYa_className",variable:"DaAiYa_variable"})},55677,e=>{"use strict";var a=e.i(43476),o=e.i(71645),t=e.i(24958),r=e.i(13931);e.i(74179);var l=e.i(82536),i=e.i(12144);let n={className:i.default.className,style:{fontFamily:"'Lora', 'Lora Fallback'"}};null!=i.default.variable&&(n.variable=i.default.variable);let s=[{id:"arquitectura",titulo:"Arquitectura fragmentada",entrada:"Los fragmentos que flotan",texto:"Nueve piezas de piedra suspendidas sobre el mar. Tras Hiroshima, Dalí declaró el átomo como su principal interés artístico: las figuras y la arquitectura se descomponen como si una fuerza invisible las atravesara. Lo que parece destrucción es, para él, transformación espiritual — el Manifiesto místico de 1951 lo explicará por escrito.",capitulo:{id:"atomo",titulo:"Ciencia, átomos y espiritualidad"},region:{x:"4%",y:"2%",w:"92%",h:"90%"}},{id:"gala",titulo:"Gala y la ausencia",entrada:"El centro de la composición",texto:"En el centro de la pintura, Gala aparece como la Virgen con el Niño. Dalí no la imaginó: la pintó como la veía. La instalación de MANIFESTO deja ese lugar deliberadamente vacío — lo que has recorrido o recorrerás es el espacio que ella ocupa en la composición original.",capitulo:{id:"gala",titulo:"Gala y la imagen de la Virgen"},region:{x:"26%",y:"22%",w:"48%",h:"50%"}},{id:"simbolos",titulo:"Concha y huevo",entrada:"Las referencias renacentistas",texto:"En la parte superior de la composición, un huevo pende de una concha. Ambas fuentes primarias lo leen como una referencia directa al Retablo de Montefeltro de Piero della Francesca, a quien Dalí llamaba «el divino Piero». La concha, además, alude a la peregrinación o al bautismo.",capitulo:{id:"renacimiento",titulo:"Herencia del Renacimiento"},region:{x:"22%",y:"0%",w:"56%",h:"28%"}},{id:"paisaje",titulo:"Paisaje de Portlligat",entrada:"La bahía real",texto:"El paisaje no es inventado. Es la bahía de Portlligat, junto a Cadaqués, donde Dalí y Gala vivieron la mayor parte de su vida. Las montañas, el mar y la luz son los que se veían desde su estudio — el propio estudio se convierte en escenario de la obra.",capitulo:{id:"portlligat",titulo:"Portlligat"},region:{x:"2%",y:"14%",w:"96%",h:"34%"}}];e.s(["Explorar",0,function(){let[e,i]=(0,o.useState)(0),[c,d]=(0,o.useState)(()=>({estado:"sin"}));(0,o.useEffect)(()=>{(0,t.v)().then(d)},[]);let u=s[e],p="integra"===c.estado;return(0,a.jsxs)("section",{id:"explorar",className:`ex ${l.f.variable} ${n.variable}`,"aria-labelledby":"ex-titulo",children:[(0,a.jsxs)("header",{className:"ex-intro",children:[(0,a.jsx)("p",{className:"ex-kicker",children:"MANIFESTO · Exploración guiada"}),(0,a.jsx)("h2",{id:"ex-titulo",className:"ex-titulo",children:"Explorar la obra"}),(0,a.jsx)("p",{className:"ex-lead",children:"Cuatro lecturas sobre los elementos de la composición. Cada una conecta lo que ves en la pintura con lo que las fuentes documentan."})]}),(0,a.jsxs)("div",{className:"ex-escena",children:[p&&(0,a.jsxs)("div",{className:"ex-pintura","aria-hidden":"true",children:[(0,a.jsx)("img",{className:"ex-pintura__img",src:c.src,width:r.M.ancho,height:r.M.alto,alt:"",draggable:!1}),(0,a.jsx)("div",{className:"ex-marco",style:{left:u.region.x,top:u.region.y,width:u.region.w,height:u.region.h}})]}),(0,a.jsxs)("div",{className:"ex-contenido",children:[(0,a.jsx)("nav",{className:"ex-nav","aria-label":"Lecturas de la obra",children:s.map((o,t)=>(0,a.jsxs)("button",{type:"button",className:"ex-nav__btn","aria-pressed":t===e,onClick:()=>i(t),children:[(0,a.jsx)("span",{className:"ex-nav__n","aria-hidden":"true",children:String(t+1).padStart(2,"0")}),o.titulo]},o.id))}),(0,a.jsxs)("div",{className:"ex-lectura",children:[(0,a.jsx)("p",{className:"ex-lectura__k",children:u.entrada}),(0,a.jsx)("h3",{className:"ex-lectura__t",children:u.titulo}),(0,a.jsx)("p",{className:"ex-lectura__texto",children:u.texto}),(0,a.jsxs)("a",{className:"ex-lectura__enlace",href:`#cp-${u.capitulo.id}`,children:["Leer: ",u.capitulo.titulo," →"]})]})]})]}),(0,a.jsx)("p",{className:"ex-puente",children:"Los siete capítulos que siguen documentan la historia, los símbolos y el contexto de esta obra con fuentes primarias citadas en cada afirmación."})]})}],55677)},93304,e=>{"use strict";var a=e.i(43476),o=e.i(71645),t=e.i(22016),r=e.i(41768);let l=e=>`vec3(${e[0].toFixed(4)},${e[1].toFixed(4)},${e[2].toFixed(4)})`,i=e=>{let a;return l([(a=parseInt(e.slice(1),16))>>16&255,a>>8&255,255&a].map(e=>e/255).map(e=>Math.pow(e,2.2)))},n={cornisa:"#72839a",bloque:"#687a91",concha:"#dcd9e2",huevo:"#ebe6e6",zocalo:"#6f8f8c",rollo:"#6f98aa",friso:"#5f93a8",moldura:"#8a92a8",tapa:"#98a0b4",cieloHor:"#e8edf9",cielo1:"#bccdf3",cielo2:"#5d86e0",cielo3:"#1f4cb8",cieloZen:"#0a2a78"},s=["v21","a","b","hybrid"],c={...n,cornisa:"#6c7e96",bloque:"#62758d",zocalo:"#6a8786",rollo:"#6a8fa0",friso:"#5a8a9f",moldura:"#838ba1",tapa:"#919aaf"},d={...n,cornisa:"#7685a0",bloque:"#6d7d9a",zocalo:"#74908f",rollo:"#7499ad",friso:"#6397ad",moldura:"#8f93ad",tapa:"#9ca3bb"},u={a:{rb:3,rim:.55,lig:[-.84,.36,.3],luz:[.92,.96,1,3.6],wrap:0,sombraMin:.05,ambA:[.075,.07,.16],ambB:[.1,.17,.4],amb:.62,nieb:1,cavOcc:.66,cavGlow:[.018,.03,.085],jh:3.4,jw:6.5,pj0:.07,pj1:.85,jancho:.24,relieve:1,jOsc:.1,hue:.035,macro:.2,suave:0,lechos:.09,bloques:.06,desgaste:1.1,claro:.42,picado:.16,lluvia:.2,degrada:0},b:{rb:3.4,rim:1,lig:[-.62,.52,.58],luz:[1,.95,.91,2.7],wrap:.35,sombraMin:.22,ambA:[.135,.095,.215],ambB:[.115,.165,.39],amb:.95,nieb:1.55,cavOcc:.62,cavGlow:[.04,.034,.105],jh:4.2,jw:8,pj0:.03,pj1:.5,jancho:.3,relieve:.7,jOsc:.07,hue:.12,macro:.3,suave:.85,lechos:.16,bloques:.03,desgaste:1.7,claro:.28,picado:.1,lluvia:.16,degrada:.11},hybrid:{rb:3,rim:.8,lig:[-.82,.38,.32],luz:[.94,.96,1,4.2],wrap:.1,sombraMin:.025,ambA:[.09,.07,.17],ambB:[.1,.17,.4],amb:.6,nieb:1.7,cavOcc:.84,cavGlow:[.032,.036,.11],jh:3.8,jw:7,pj0:.6,pj1:0,jancho:.34,relieve:2.2,jOsc:.28,hue:.12,macro:.42,suave:.5,lechos:.36,bloques:0,desgaste:2.4,claro:.62,picado:.15,lluvia:.28,degrada:.14,hibrido:!0}},p=`#version 300 es
in vec2 p;
void main(){gl_Position=vec4(p,0,1);}`;function m(e,a,o){let t=e.createShader(a);return t?(e.shaderSource(t,o),e.compileShader(t),e.getShaderParameter(t,e.COMPILE_STATUS))?t:(console.error("Shader:",e.getShaderInfoLog(t)),e.deleteShader(t),null):null}function f(e,a,o="v21",t=!1){let s=e.getContext("webgl2",{antialias:!1,alpha:!1,powerPreference:"movil"===a?"low-power":"high-performance",preserveDrawingBuffer:!1});if(!s||s.isContextLost())return null;let h=m(s,s.VERTEX_SHADER,p),x=m(s,s.FRAGMENT_SHADER,function(e,a,o=!1){let t="v21"===a?null:u[a],s="a"===a||"hybrid"===a?c:"b"===a?d:n,p=t?t.rb:1,m=(e,a)=>t?a:e,f=e=>l([e.hx,e.hy,e.hz]),h=(e,a)=>Math.hypot(e.hx,e.hy,e.hz)+.03*a,x=[r.g.zocalo,r.g.rollo,r.g.friso,r.g.moldura,r.g.tapa],v=-r.g.h/2,b=x.map(([e,a,o])=>{let t=v+e*r.g.h/2;return v+=e*r.g.h,{yc:t,half:[r.g.hw*a,e*r.g.h/2,r.g.hz*o]}}).map((e,a)=>`const float PY${a}=${e.yc.toFixed(4)};const vec3 PH${a}=${l(e.half)};`).join("\n"),y=Math.cos(r.y.incl),g=Math.sin(r.y.incl),j=(r.X.marco-r.X.marcoInt)/2,z=(2*r.X.hx-r.X.marco-r.X.marcoInt)/2,w=r.X.hy-r.X.marco,M=[0,Math.sin(r.p.elevacion),-Math.cos(r.p.elevacion)],q=t?.hibrido?"piedraH":"piedraE",R=t?.hibrido?`
/* ── V2.2B \xb7 modelo h\xedbrido ─────────────────────────────────────────────────────────────────────────
   Tres niveles que no compiten: MACRO (tono, lechos suaves, exposici\xf3n) siempre; MEDIO (desgaste de aristas y bocas, juntas
   escasas) se funde con la distancia; MICRO (grano) solo en proximidad. Las juntas son lechos de altura irregular que se
   interrumpen con extremos erosionados, nunca llegan a las aristas (all\xed manda el desgaste) y las cabezas son segmentos
   que mueren en un lecho visible: no hay rejilla ni l\xedneas suspendidas. */
float yLecho(float k,float seed){return (k+.35*(h21(vec2(k,seed+31.))*2.-1.))*JH;}

void capaH(vec2 uv,float seed,float fp,float fd,float ed,float ws,out float hg,out float junta,out float lecho,out vec4 m){
  m=nz(uv+seed*13.7,1./90.,fp);
  float wob=m.a-.5;
  float s1=uv.y/BED1+wob*.45;
  float i1=floor(s1),f1=s1-i1;
  float t1=h21(vec2(i1,seed+1.)),t1n=h21(vec2(i1+1.,seed+1.));
  lecho=mix(t1,t1n,f1*f1*(3.-2.*f1))-.5;
  float y=uv.y+wob*.5;
  float k0=floor(y/JH);
  float k=y<yLecho(k0,seed)?k0-1.:(y>=yLecho(k0+1.,seed)?k0+1.:k0);
  float yb=yLecho(k,seed),yt=yLecho(k+1.,seed);
  float zona=smoothstep(.5,1.7,ed/(DESG*ws));
  float vb=step(h21(vec2(k,seed+21.)),PJ0)*(.5+.5*smoothstep(.25,.7,nz(vec2(uv.x,k*29.7+seed*3.),1./60.,fp).g))*zona;
  float vt=step(h21(vec2(k+1.,seed+21.)),PJ0)*(.5+.5*smoothstep(.25,.7,nz(vec2(uv.x,(k+1.)*29.7+seed*3.),1./60.,fp).g))*zona;
  float jw=JANCHO*(.7+.9*m.b)+.45*fp;
  float g=max(vb*(1.-smoothstep(jw*.6,jw*3.5,y-yb)),vt*(1.-smoothstep(jw*.6,jw*3.5,yt-y)));
  /* Juntas de cabeza: a lo sumo una cada JW, solo entre dos lechos visibles */
  float xc=floor(uv.x/JW);
  float xa=(xc+(h21(vec2(k,xc+seed))-.5)*.6)*JW,xb=(xc+1.+(h21(vec2(k,xc+1.+seed))-.5)*.6)*JW;
  float ea=step(h21(vec2(k*1.7,xc+seed+5.)),.30),eb=step(h21(vec2(k*1.7,xc+1.+seed+5.)),.30);
  float dh=min(mix(1e3,abs(uv.x-xa),ea),mix(1e3,abs(uv.x-xb),eb));
  g=max(g,min(vb,vt)*(1.-smoothstep(jw*.8,jw*2.4,dh)));
  junta=g;
  hg=RELIEVE*(1.8*(m.r-.5)+.4*(m.g-.5))+fd*RELIEVE*(-.38*junta+.30*lecho);
}

vec3 piedraH(vec3 q,inout vec3 n,vec3 alb,float seed,float fp,vec3 bd,float ws){
  vec3 an=abs(n);
  bool pz=an.z>=an.x&&an.z>=an.y,px=!pz&&an.x>=an.y;
  vec2 uv=pz?q.xy:(px?q.zy:q.xz);
  seed+=(pz?0.:(px?1.:2.))*3.+((pz?n.z:(px?n.x:n.y))>0.?17.:0.);
  float ed=bd.x;
  float fd=1.-smoothstep(.10,.9,fp);
  float h0,jn,lc;vec4 m;
  capaH(uv,seed,fp,fd,ed,ws,h0,jn,lc,m);
  if(fp<1.5){
    float e=max(.06,.8*fp);
    float hu,hv,a1,a2;vec4 m1;
    capaH(uv+vec2(e,0.),seed,fp,fd,ed,ws,hu,a1,a2,m1);
    capaH(uv+vec2(0.,e),seed,fp,fd,ed,ws,hv,a1,a2,m1);
    vec3 tu=pz?vec3(1,0,0):(px?vec3(0,0,1):vec3(1,0,0));
    vec3 tv=pz||px?vec3(0,1,0):vec3(0,0,1);
    n=normalize(n-((hu-h0)*tu+(hv-h0)*tv)/e);
  }
  vec4 m2=nz(uv+seed*5.7,1./10.,fp);
  float wd=DESG*ws;
  float we=1.-smoothstep(0.,wd,ed+(m2.g-.5)*wd*1.2);
  float chip=we*smoothstep(.62,.9,m2.b);
  vec3 c=alb;
  /* macro */
  c*=1.+MACRO*(m.r-.5)*2.;
  c*=mix(vec3(1.-HUE,1.,1.+HUE),vec3(1.+HUE,1.-.3*HUE,1.-1.2*HUE),smoothstep(.2,.8,m.g));
  c*=1.+LECHOS*lc*2.;
  c*=1.+.13*(nz(uv+seed*2.3,1./30.,fp).g-.5);
  float st=nz(uv.yx+seed*3.1,1./64.,fp).a;
  c*=1.-LLUVIA*smoothstep(.56,.86,st)*(1.-an.y);
  c*=1.+DEGR*bd.z;
  /* medio */
  c*=1.-JOSC*jn*fd*vec3(1.,.92,.78);
  c=mix(c,c*(1.+CLARO)+.01,we*.55*fd+we*.2*(1.-fd));
  c*=1.-.16*chip*fd;
  c*=1.-PICADO*smoothstep(.36,.16,m2.g)*we*fd;
  /* micro */
  c*=1.+.14*(1.-smoothstep(.03,.25,fp))*(m2.b-.5);
  return c;
}
`:"",N=t?`
/* ════════ V2.2A \xb7 material escult\xf3rico (look ${a}) ════════
   Detalle en el sombreado, no en la geometr\xeda: el SDF y los pasos de marcha son los de V2.1. El patr\xf3n vive en
   coordenadas LOCALES de cada pieza (no se desliza cuando la pieza flota). Ruido: textura propia con mipmaps. */
#define JH ${t.jh.toFixed(4)}
#define JW ${t.jw.toFixed(4)}
#define PJ0 ${t.pj0.toFixed(4)}
#define PJ1 ${t.pj1.toFixed(4)}
#define JANCHO ${t.jancho.toFixed(4)}
#define RELIEVE ${t.relieve.toFixed(4)}
#define JOSC ${t.jOsc.toFixed(4)}
#define HUE ${t.hue.toFixed(4)}
#define MACRO ${t.macro.toFixed(4)}
#define SUAVE ${t.suave.toFixed(4)}
#define LECHOS ${t.lechos.toFixed(4)}
#define BLOQ ${t.bloques.toFixed(4)}
#define DESG ${t.desgaste.toFixed(4)}
#define CLARO ${t.claro.toFixed(4)}
#define PICADO ${t.picado.toFixed(4)}
#define LLUVIA ${t.lluvia.toFixed(4)}
#define DEGR ${t.degrada.toFixed(4)}
#define BED1 5.7
#define BED2 2.2

/* Ruido propio con el LOD que corresponde al tama\xf1o del p\xedxel en esa escala (fp = unidades por p\xedxel) */
vec4 nz(vec2 uv,float sc,float fp){return textureLod(uN,uv*sc,max(log2(fp*sc*256.),0.));}

float bordeCaja(vec3 q,vec3 h,vec3 sel){
  vec3 m=h-abs(q)+1e3*sel;
  return min(m.x,min(m.y,m.z));
}

/* Distancia (unidades) a la arista o boca m\xe1s cercana \xb7 profundidad de cavidad 0…1 (0 fuera) \xb7 altura relativa en la pieza */
vec3 bordes(int id,vec3 q,vec3 n){
  if(id<2||id==9) return vec3(1e3,0.,0.);
  vec3 an=abs(n);
  float fx=an.x>=an.y&&an.x>=an.z?1.:0.;
  float fy=fx<.5&&an.y>=an.z?1.:0.;
  vec3 sel=vec3(fx,fy,(1.-fx)*(1.-fy));
  float ed=1e3,dep=0.,hy=1.;
  if(id>=4&&id<=7){
    vec3 h=id<=5?BS_H:BI_H;
    float pa=id<=5?BS_P:BI_P,fo=id<=5?BS_F:BI_F;
    hy=h.y;
    vec2 cv=h.xy-pa;
    bool dentro=abs(q.x)<cv.x+.08&&abs(q.y)<cv.y+.08&&q.z<h.z-.04;
    if(dentro){
      dep=clamp((h.z-q.z)/(2.*h.z-fo),0.,1.);
      ed=h.z-q.z;
    }else{
      ed=bordeCaja(q,h,sel);
      if(sel.z>.5&&q.z>0.) ed=min(ed,abs(max(abs(q.x)-cv.x,abs(q.y)-cv.y)));
    }
  }else if(id<=3){
    if(id==3) q.x=-q.x;
    vec3 h=CORN_H;
    hy=h.y;
    ed=bordeCaja(q,h,sel);
    if(sel.z>.5&&q.z>0.) ed=min(ed,abs(max(abs(q.x-CORN_PX)-CORN_PH.x,abs(q.y)-CORN_PH.y)));
  }else{
    float ly=q.y;
    int b=ly>PY3+PH3.y?4:(ly>PY2+PH2.y?3:(ly>PY1+PH1.y?2:(ly>PY0+PH0.y?1:0)));
    vec3 h=b==0?PH0:(b==1?PH1:(b==2?PH2:(b==3?PH3:PH4)));
    float yc=b==0?PY0:(b==1?PY1:(b==2?PY2:(b==3?PY3:PY4)));
    hy=h.y;
    ed=bordeCaja(q-vec3(0.,yc,0.),h,sel);
    q.y-=yc;
  }
  return vec3(ed,dep,clamp(q.y/hy,-1.,1.));
}

/* Capa de piedra en el plano de una cara: relieve, junta (selectiva), tono de sillar y de lecho */
void capa(vec2 uv,float seed,float fp,float fd,float pj,out float hg,out float junta,out float lip,out float tono,out float lecho,out vec4 m){
  m=nz(uv+seed*13.7,1./90.,fp);
  float wob=m.a-.5;
  /* Lechos de estratificaci\xf3n: escalonados (A) o continuos (B) */
  float s1=uv.y/BED1+wob*.45;
  float i1=floor(s1),f1=s1-i1;
  float t1=h21(vec2(i1,seed+1.));
  float t1n=h21(vec2(i1+1.,seed+1.));
  float lineaL=step(.78,h21(vec2(i1*1.7,seed+4.)))*(1.-smoothstep(0.,.22+.5*fp/BED1,f1));
  lecho=mix(t1-.5,mix(t1,t1n,f1*f1*(3.-2.*f1))-.5,SUAVE);
  float i2=floor(uv.y/BED2+wob*.7+7.);
  lecho+=.5*(h21(vec2(i2,seed+11.))-.5)*(1.-SUAVE);
  /* Siller\xeda grande y selectiva: la hilada y el sillar existen, pero solo algunas juntas se marcan */
  float cyc=JH*3.1;
  float gi=floor(uv.y/cyc);
  float f=(uv.y/cyc-gi)*3.1;
  float r0=step(1.,f),r1=step(1.8,f);
  float row=gi*3.+r0+r1;
  float y0=mix(0.,mix(1.,1.8,r1),r0);
  float hh=mix(1.,mix(.8,1.3,r1),r0);
  float fy=(f-y0)/hh;
  float rowH=hh*JH;
  float bl=JW*(.75+.5*h21(vec2(row,seed)));
  float uu=uv.x/bl+h21(vec2(row*1.7,seed+3.));
  float bi=floor(uu),fx=uu-bi;
  vec2 cell=vec2(bi,row)+seed*7.;
  tono=h21(cell)-.5;
  float vB=step(h21(vec2(row*2.3,seed+21.)),pj);
  float vT=step(h21(vec2(row*2.3+2.3,seed+21.)),pj);
  float vL=step(h21(cell*1.31+5.),pj*.8);
  float vR=step(h21((cell+vec2(1,0))*1.31+5.),pj*.8);
  float dh=min(mix(1e3,fy*rowH,vB),mix(1e3,(1.-fy)*rowH,vT));
  float dv=min(mix(1e3,fx*bl,vL),mix(1e3,(1.-fx)*bl,vR));
  float dj=min(dh,dv);
  float jw=JANCHO+.45*fp;
  float rot=.3+.7*smoothstep(.22,.66,.55*m.b+.45*m.g);
  junta=(1.-smoothstep(jw,jw*3.2,dj))*rot;
  lip=smoothstep(jw*3.2,jw*7.,dj)*(1.-smoothstep(jw*7.,jw*16.,dj))*rot;
  hg=RELIEVE*(1.8*(m.r-.5)+.4*(m.g-.5))+fd*RELIEVE*(-.42*junta+.07*lip-.07*lineaL+.22*(t1-.5)+.10*tono);
}

vec3 piedraE(vec3 q,inout vec3 n,vec3 alb,float seed,float fp,vec3 bd,float ws){
  vec3 an=abs(n);
  bool pz=an.z>=an.x&&an.z>=an.y,px=!pz&&an.x>=an.y;
  vec2 uv=pz?q.xy:(px?q.zy:q.xz);
  seed+=(pz?0.:(px?1.:2.))*3.+((pz?n.z:(px?n.x:n.y))>0.?17.:0.);
  float ed=bd.x;
  float fd=1.-smoothstep(.10,.9,fp);
  float pj=mix(PJ1,PJ0,smoothstep(0.,3.4*ws,ed));
  float h0,jn,lp,tn,lc;vec4 m;
  capa(uv,seed,fp,fd,pj,h0,jn,lp,tn,lc,m);
  if(fp<1.5){
    float e=max(.06,.8*fp);
    float hu,hv,a1,a2,a3,a4;vec4 m1;
    capa(uv+vec2(e,0.),seed,fp,fd,pj,hu,a1,a2,a3,a4,m1);
    capa(uv+vec2(0.,e),seed,fp,fd,pj,hv,a1,a2,a3,a4,m1);
    vec3 tu=pz?vec3(1,0,0):(px?vec3(0,0,1):vec3(1,0,0));
    vec3 tv=pz||px?vec3(0,1,0):vec3(0,0,1);
    n=normalize(n-((hu-h0)*tu+(hv-h0)*tv)/e);
  }
  vec4 m2=nz(uv+seed*5.7,1./10.,fp);
  float wd=DESG*ws;
  float we=1.-smoothstep(0.,wd,ed+(m2.g-.5)*wd*1.4);
  float chip=we*smoothstep(.66,.92,.5*m.b+.5*m2.b);
  vec3 c=alb;
  c*=1.+MACRO*(m.r-.5)*2.;
  c*=mix(vec3(1.-HUE,1.,1.+HUE),vec3(1.+HUE,1.-.3*HUE,1.-1.2*HUE),smoothstep(.3,.7,m.g));
  c*=1.+LECHOS*lc*2.+BLOQ*tn*2.;
  float st=nz(uv.yx+seed*3.1,1./64.,fp).a;
  c*=1.-LLUVIA*smoothstep(.56,.86,st)*(1.-an.y);
  c*=.94+.12*m2.b;
  c*=1.-PICADO*smoothstep(.36,.16,m2.g)*fd;
  c*=1.-JOSC*jn*fd;
  c*=1.+.10*lp*fd;
  c*=1.+DEGR*bd.z;
  c=mix(c,c*(1.+CLARO)+.012,we*.6);
  c*=1.-.38*chip;
  return c;
}

${R}
vec3 detalleE(int id,vec3 q,inout vec3 n,vec3 alb,float t,vec3 bd){
  float fp=PXW*t;
  if(id>=2&&id<=7) return ${q}(q,n,alb,float(id),fp,bd,id<=3?1.3:1.);
  if(id==8){
    float ly=q.y;
    if(ly<=PY0+PH0.y||ly>PY3+PH3.y) return ${q}(q,n,alb,8.,fp,bd,2.4);
    vec4 m=nz(q.xy+8.,1./90.,fp);
    if(ly>PY1+PH1.y&&ly<=PY2+PH2.y) return alb*(.88+.24*m.g);
    return alb*(.92+.14*m.r);
  }
  return alb;
}
`:"";return`#version 300 es
precision highp float;
uniform vec2 uRes;
uniform float uTime;
uniform vec3 uCam;
uniform mat3 uBase;
uniform vec3 uC[${r.v.length}];
uniform vec3 uHB;
uniform float uProx;
uniform float uFocal;
uniform int uDbg;
${m("","uniform sampler2D uN;")}
out vec4 C;

#define PASOS ${"desktop"===e?80:48}
#define SPASOS ${"desktop"===e?16:9}
#define RPASOS ${"desktop"===e?22:12}
#define EPS 0.002
#define PI 3.14159265

/* ── Medidas (composicion.ts) ── */
const vec3 CORN_H=${f(r.X)};
const float CORN_RB=${(r.X.rb*p).toFixed(4)},CORN_RN=${r.X.rn.toFixed(4)},CORN_RP=${r.X.rp.toFixed(4)},CORN_PROF=${r.X.prof.toFixed(4)};
const float CORN_PX=${j.toFixed(4)};
const vec3 CORN_PH=${l([z,w,0])};
const vec3 BS_H=${f(r.W)};
const vec3 BI_H=${f(r.L)};
const float BS_P=${r.W.pared.toFixed(4)},BI_P=${r.L.pared.toFixed(4)};
const float BS_RB=${(r.W.rb*p).toFixed(4)},BI_RB=${(r.L.rb*p).toFixed(4)},BS_F=${r.W.fondo.toFixed(4)},BI_F=${r.L.fondo.toFixed(4)};
${b}
const float PS=${r.g.s.toFixed(4)};
const vec3 PED_B=${l([r.g.hw+.02*r.g.s,r.g.h/2+.02*r.g.s,r.g.hz+.02*r.g.s])};
const vec2 PED_FOOT=vec2(${r.g.hw.toFixed(4)},${r.g.hz.toFixed(4)});
const float CR=${r.y.r.toFixed(4)},CHB=${r.y.hb.toFixed(4)},CT=${r.y.grosor.toFixed(4)},CW=${r.y.onda.toFixed(4)},CF=${r.y.feston.toFixed(4)},CN=${r.y.nervios.toFixed(4)};
const float CC=${y.toFixed(4)},CS=${g.toFixed(4)};
const vec3 EGG_R=${l([r.b.rx,r.b.ry,r.b.rx])};
const vec3 HA=${l(r.N.a)};
const float HR=${r.N.r.toFixed(4)};
const vec3 BMIN=${l(r.h.min)};
const vec3 BMAX=${l(r.h.max)};
const vec3 LP=${l(r.J.pos)};
const float LR=${r.J.radio.toFixed(4)};
const vec3 SUN=${l(M)};
const float CH=1.5; /* altura de hilada, igual en todas las piezas: da la escala */

float PXW; /* \xe1ngulo de un p\xedxel (rad) */

/* ── SDF primitivas ── */
float sdBox(vec3 p,vec3 b){vec3 q=abs(p)-b;return length(max(q,0.))+min(max(q.x,max(q.y,q.z)),0.);}
float sdRBox(vec3 p,vec3 b,float r){return sdBox(p,b-r)-r;}
float sdEllipsoid(vec3 p,vec3 r){float k0=length(p/r);float k1=length(p/(r*r));return k0*(k0-1.)/k1;}
float sdCapsule(vec3 p,vec3 a,vec3 b,float r){vec3 pa=p-a,ba=b-a;float h=clamp(dot(pa,ba)/dot(ba,ba),0.,1.);return length(pa-ba*h)-r;}

float h21(vec2 p){p=fract(p*vec2(.1031,.1030));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x);}
float hash3(vec3 p){p=fract(p*vec3(443.9,397.3,491.2));p+=dot(p,p.yzx+19.19);return fract((p.x+p.y)*p.z);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float a=.5,s=0.;for(int i=0;i<2;i++){s+=a*vn(p);p=p*2.03+17.1;a*=.5;}return s;}

/* ════════════════════════════════════════════════════════════
   FRAGMENTOS — cada SDF es max(primer t\xe9rmino, …), as\xed que su valor nunca baja del
   primer t\xe9rmino (cota de la poda). Posiciones: uC[i] (CPU).
   ════════════════════════════════════════════════════════════ */
float sdCornisa(vec3 q){
  float d=sdRBox(q,CORN_H,CORN_RB);
  float le=length(q.xy-vec2(CORN_H.x,-CORN_H.y));
  d=max(d,CORN_RN-le);
  float rec=max(sdBox(q-vec3(CORN_PX,0.,CORN_H.z),vec3(CORN_PH.x,CORN_PH.y,CORN_PROF)),CORN_RP-le);
  return max(d,-rec);
}

/* Volumen hueco, abierto por delante (+z); el fondo deja una pared de espesor \xabfondo\xbb */
float sdHueco(vec3 q,vec3 h,float pared,float rb,float fondo){
  float d=sdRBox(q,h,rb);
  float hzc=h.z*1.9;
  float zc=-h.z+fondo+hzc;
  ${m("return max(d,-sdBox(q-vec3(0.,0.,zc),vec3(h.x-pared,h.y-pared,hzc)));",`/* Boca con filete (m\xe1ximo suave: nunca baja del m\xe1ximo duro, la cota de la poda se conserva) */
  float c=-sdBox(q-vec3(0.,0.,zc),vec3(h.x-pared,h.y-pared,hzc));
  float k=${(t?t.rim:1).toFixed(4)}*max(rb,.1);
  float hh=max(k-abs(d-c),0.);
  return max(d,c)+hh*hh*.25/k;`)}
}
${"b1"===o?`
/* B1 — Ruina sobria: abertura amplia (uni\xf3n de dos brechas) + pilar macizo */
float sdHuecoCavB1(vec3 q,vec3 h,float pared,float rb,float fondo){
  float d=sdRBox(q,h,rb);
  float hzc=h.z*1.9;
  float zc=-h.z+fondo+hzc;
  ${m("d=max(d,-sdBox(q-vec3(0.,0.,zc),vec3(h.x-pared,h.y-pared,hzc)));",`float c=-sdBox(q-vec3(0.,0.,zc),vec3(h.x-pared,h.y-pared,hzc));
  float k=${(t?t.rim:1).toFixed(4)}*max(rb,.1);
  float hh=max(k-abs(d-c),0.);
  d=max(d,c)+hh*hh*.25/k;`)}
  d=max(d,-min(
    sdRBox(q-vec3(-.6,1.2,-h.z),vec3(2.6,4.,fondo*2.),.5),
    sdRBox(q-vec3(.8,-3.,-h.z),vec3(2.2,2.5,fondo*2.),.35)));
  float pb=-(h.y-pared)+.3,pt=-(h.y-pared)+(h.y-pared)*2.*.42;
  d=min(d,sdRBox(q-vec3(-(h.x-pared)*.5,(pb+pt)*.5,-h.z+fondo+2.8),vec3(.65,(pt-pb)*.5,2.5),.15));
  return d;
}`:""}
${"b2"===o?`
/* B2 — Ruina estratificada: doble brecha + cornisa a nivel del dintel + estante inferior */
float sdHuecoCavB2(vec3 q,vec3 h,float pared,float rb,float fondo){
  float d=sdRBox(q,h,rb);
  float hzc=h.z*1.9;
  float zc=-h.z+fondo+hzc;
  ${m("d=max(d,-sdBox(q-vec3(0.,0.,zc),vec3(h.x-pared,h.y-pared,hzc)));",`float c=-sdBox(q-vec3(0.,0.,zc),vec3(h.x-pared,h.y-pared,hzc));
  float k=${(t?t.rim:1).toFixed(4)}*max(rb,.1);
  float hh=max(k-abs(d-c),0.);
  d=max(d,c)+hh*hh*.25/k;`)}
  d=max(d,-min(
    sdRBox(q-vec3(.2,3.5,-h.z),vec3(2.5,2.8,fondo*2.),.35),
    sdRBox(q-vec3(-.3,-3.5,-h.z),vec3(2.8,2.5,fondo*2.),.3)));
  float cy1=-(h.y-pared)+(h.y-pared)*2.*.49;
  d=min(d,sdRBox(q-vec3(-(h.x-pared)*.15,cy1,-h.z+fondo+3.),vec3((h.x-pared)*.55,.4,2.8),.1));
  float cy2=-(h.y-pared)+(h.y-pared)*2.*.2;
  d=min(d,sdRBox(q-vec3((h.x-pared)*.3,cy2,-h.z+fondo+2.),vec3((h.x-pared)*.4,.28,1.6),.06));
  return d;
}`:""}
${"completa"===o?`
/* ═══ COMPOSICI\xd3N INTEGRAL — cuatro cavidades diferenciadas ═══ */

/* Bloq 4 — La brecha: abertura amplia asim\xe9trica + contrafuerte anclado a esquina inferior derecha */
float sdHuecoBloq4(vec3 q,vec3 h,float pared,float rb,float fondo){
  float d=sdRBox(q,h,rb);
  float hzc=h.z*1.9;
  float zc=-h.z+fondo+hzc;
  ${m("d=max(d,-sdBox(q-vec3(0.,0.,zc),vec3(h.x-pared,h.y-pared,hzc)));",`float c=-sdBox(q-vec3(0.,0.,zc),vec3(h.x-pared,h.y-pared,hzc));
  float k=${(t?t.rim:1).toFixed(4)}*max(rb,.1);
  float hh=max(k-abs(d-c),0.);
  d=max(d,c)+hh*hh*.25/k;`)}
  /* Brecha: uni\xf3n de dos recortes descentrados, desplazada arriba */
  d=max(d,-min(
    sdRBox(q-vec3(-.5,1.8,-h.z),vec3(2.8,4.2,fondo*2.),.45),
    sdRBox(q-vec3(.9,-2.0,-h.z),vec3(2.4,3.2,fondo*2.),.3)));
  /* Contrafuerte: masa anclada a esquina inferior derecha de la cavidad */
  float cbx=h.x-pared-.3;
  float cby=-(h.y-pared)+.2;
  d=min(d,sdRBox(q-vec3(cbx*.5,cby+1.8,-h.z+fondo+2.5),vec3(1.1,2.2,2.5),.2));
  return d;
}

/* Bloq 5 — La masa: cavidad profunda y cerrada + plano horizontal interior parcialmente colapsado */
float sdHuecoBloq5(vec3 q,vec3 h,float pared,float rb,float fondo){
  float d=sdRBox(q,h,rb);
  /* Muro posterior m\xe1s grueso: fondo \xd7 1.4 */
  float fondoG=fondo*1.4;
  float hzc=h.z*1.9;
  float zc=-h.z+fondoG+hzc;
  ${m("d=max(d,-sdBox(q-vec3(0.,0.,zc),vec3(h.x-pared,h.y-pared,hzc)));",`float c=-sdBox(q-vec3(0.,0.,zc),vec3(h.x-pared,h.y-pared,hzc));
  float k=${(t?t.rim:1).toFixed(4)}*max(rb,.1);
  float hh=max(k-abs(d-c),0.);
  d=max(d,c)+hh*hh*.25/k;`)}
  /* Plano horizontal interior: losa colapsada a 40% de la altura, apoyada a la izquierda */
  float py=-(h.y-pared)+(h.y-pared)*2.*.4;
  d=min(d,sdRBox(q-vec3(-(h.x-pared)*.25,py,-h.z+fondoG+2.2),vec3((h.x-pared)*.65,.35,2.0),.08));
  return d;
}

/* Bloq 6 — El derrumbe: colapso asim\xe9trico en cuadrante superior izquierdo del muro posterior */
float sdHuecoBloq6(vec3 q,vec3 h,float pared,float rb,float fondo){
  float d=sdRBox(q,h,rb);
  float hzc=h.z*1.9;
  float zc=-h.z+fondo+hzc;
  ${m("d=max(d,-sdBox(q-vec3(0.,0.,zc),vec3(h.x-pared,h.y-pared,hzc)));",`float c=-sdBox(q-vec3(0.,0.,zc),vec3(h.x-pared,h.y-pared,hzc));
  float k=${(t?t.rim:1).toFixed(4)}*max(rb,.1);
  float hh=max(k-abs(d-c),0.);
  d=max(d,c)+hh*hh*.25/k;`)}
  /* Derrumbe: abertura en cuadrante superior izquierdo (dos recortes descentrados formando L invertida) */
  float bx=h.x-pared;
  float by=h.y-pared;
  d=max(d,-min(
    sdRBox(q-vec3(-bx*.45,by*.55,-h.z),vec3(bx*.65,by*.55,fondo*2.),.25),
    sdRBox(q-vec3(-bx*.15,by*.35,-h.z),vec3(bx*.35,by*.75,fondo*2.),.2)));
  return d;
}
`:""}

float sdPedestal(vec3 q){
  float d=sdRBox(q-vec3(0.,PY4,0.),PH4,.01*PS);
  d=min(d,sdRBox(q-vec3(0.,PY3,0.),PH3,.006*PS));
  float f=sdRBox(q-vec3(0.,PY2,0.),PH2,.008*PS);
  f=max(f,-sdBox(q-vec3(0.,PY2,PH2.z),vec3(PH2.x-.18*PS,PH2.y-.06*PS,.035*PS)));
  d=min(d,f);
  d=min(d,sdRBox(q-vec3(0.,PY1,0.),PH1,PH1.y*.9));
  return min(d,sdRBox(q-vec3(0.,PY0,0.),PH0,.008*PS));
}

struct Hit{float d;int id;};

Hit objetos(vec3 p,Hit h){
  vec3 q;float d;

  /* 8 — Pedestal */
  q=p-uC[8];
  if(sdBox(q,PED_B)<h.d){
    d=sdPedestal(q);
    if(d<h.d) h=Hit(d,8);
  }

  /* 1 — Huevo y hilo (baratos: siempre) */
  q=p-uC[1];
  d=sdEllipsoid(q,EGG_R);
  if(d<h.d) h=Hit(d,1);
  d=sdCapsule(q,HA,uHB,max(HR,.6*PXW*length(p-uCam)));
  if(d<h.d) h=Hit(d,9);

  /* 0 — Concha: cuenco abierto inclinado hacia la c\xe1mara */
  q=p-uC[0];
  if(length(q)-${(r.y.r+r.y.onda+r.y.margen).toFixed(4)}<h.d){
    vec3 s=vec3(q.x,q.y*CC+q.z*CS,-q.y*CS+q.z*CC);
    float dO=max(sdEllipsoid(s,vec3(CR,CHB,CR)),length(s)-CR);
    if(dO-CW<h.d){
      float on=sin(atan(s.z,s.x)*CN);
      float dI=sdEllipsoid(s,vec3(CR-CT,CHB-CT,CR-CT));
      d=max(max(dO,-dI),s.y+CF*on);
      d+=on*CW*smoothstep(0.,.1*CR,length(s.xz));
      if(d<h.d) h=Hit(d,0);
    }
  }

  /* 2, 3 — Cornisas */
  q=p-uC[2];
  if(length(q)-${h(r.X,r.V.cornisa).toFixed(4)}<h.d){
    d=sdCornisa(q);
    if(d<h.d) h=Hit(d,2);
  }
  q=p-uC[3];
  if(length(q)-${h(r.X,r.V.cornisa).toFixed(4)}<h.d){
    d=sdCornisa(vec3(-q.x,q.y,q.z));
    if(d<h.d) h=Hit(d,3);
  }

  /* 4, 5 — Vol\xfamenes superiores */
  q=p-uC[4];
  if(length(q)-${h(r.W,r.V.sup).toFixed(4)}<h.d){
    d=${"completa"===o?"sdHuecoBloq4":"b1"===o?"sdHuecoCavB1":"b2"===o?"sdHuecoCavB2":"sdHueco"}(q,BS_H,BS_P,BS_RB,BS_F);
    if(d<h.d) h=Hit(d,4);
  }
  q=p-uC[5];
  if(length(q)-${h(r.W,r.V.sup).toFixed(4)}<h.d){
    d=${"completa"===o?"sdHuecoBloq5":"sdHueco"}(q,BS_H,BS_P,BS_RB,BS_F);
    if(d<h.d) h=Hit(d,5);
  }

  /* 6, 7 — Vol\xfamenes inferiores */
  q=p-uC[6];
  if(length(q)-${h(r.L,r.V.inf).toFixed(4)}<h.d){
    d=${"completa"===o?"sdHuecoBloq6":"sdHueco"}(q,BI_H,BI_P,BI_RB,BI_F);
    if(d<h.d) h=Hit(d,6);
  }
  q=p-uC[7];
  if(length(q)-${h(r.L,r.V.inf).toFixed(4)}<h.d){
    d=sdHueco(q,BI_H,BI_P,BI_RB,BI_F);
    if(d<h.d) h=Hit(d,7);
  }
  return h;
}

float mapD(vec3 p){return objetos(p,Hit(1e4,-1)).d;}

/* Normal con un paso del tama\xf1o de medio p\xedxel a esa distancia */
vec3 nor(vec3 p,float t){
  float e=.6*max(.002,.5*PXW*t);
  vec2 k=vec2(1,-1);
  return normalize(k.xyy*mapD(p+k.xyy*e)+k.yyx*mapD(p+k.yyx*e)+k.yxy*mapD(p+k.yxy*e)+k.xxx*mapD(p+k.xxx*e));
}

vec2 cajaRayo(vec3 ro,vec3 rd,vec3 bmin,vec3 bmax){
  vec3 r=sign(rd+1e-20)*max(abs(rd),1e-5);
  vec3 inv=1./r;
  vec3 a=(bmin-ro)*inv,b=(bmax-ro)*inv;
  vec3 mn=min(a,b),mx=max(a,b);
  return vec2(max(max(mn.x,mn.y),mn.z),min(min(mx.x,mx.y),mx.z));
}

/* Sombra suave de la luz clave. Si el rayo no cruza la caja del conjunto inflada, no hay nada que marchar. */
float sombra(vec3 ro,vec3 rd,float mi,float ma){
  vec2 tb=cajaRayo(ro,rd,BMIN-12.,BMAX+12.);
  if(tb.x>=tb.y||tb.y<mi) return 1.;
  float r=1.,t=mi;
  for(int i=0;i<SPASOS;i++){
    float h=mapD(ro+rd*t);
    if(h<.003*t) return 0.;
    r=min(r,15.*h/t);
    if(r<.02) return 0.;
    t+=clamp(h,.08+.02*t,18.);
    if(t>ma||t>tb.y) break;
  }
  return clamp(r,0.,1.);
}

/* AO de dos muestras con radios proporcionales a la distancia (tama\xf1o de p\xedxel) */
float ao(vec3 p,vec3 n,float t){
  float r=0.,w=1.;
  for(int i=1;i<=2;i++){
    float d=float(i)*(.7+.011*t);
    r+=w*(d-mapD(p+n*d))/d;
    w*=.55;
  }
  return clamp(1.-r*1.1,0.,1.);
}

/* ════════ Cielo, cabos, niebla ════════ */
vec3 cielo(vec3 rd){
  float y=max(rd.y,0.);
  vec3 c=mix(${i(s.cieloHor)},${i(s.cielo1)},smoothstep(0.,.07,y));
  c=mix(c,${i(s.cielo2)},smoothstep(.05,.26,y));
  c=mix(c,${i(s.cielo3)},smoothstep(.2,.55,y));
  c=mix(c,${i(s.cieloZen)},smoothstep(.5,1.,y));
  /* Calidez rosada/dorada cerca del horizonte en todo el acimut */
  vec3 warmHor=vec3(.52,.26,.14);
  c+=warmHor*smoothstep(.06,0.,y)*.18;
  /* Variaci\xf3n lateral: ligeramente m\xe1s c\xe1lido hacia la derecha (cabo dorado) */
  vec3 sd=normalize(vec3(rd.x,0.,rd.z));
  float lateral=sd.x*.5+.5;
  c=mix(c,c*vec3(1.03,1.0,.96),lateral*smoothstep(.08,0.,y)*.35);
  /* Bruma baja: neblina transl\xfacida pegada al horizonte */
  float bruma=smoothstep(.025,0.,y)*smoothstep(-.005,0.,rd.y);
  c=mix(c,${i(s.cieloHor)}*vec3(1.04,1.01,.97),.35*bruma);
  /* Al alinearse, el mundo fr\xedo se aquieta */
  c*=1.-.42*uProx*smoothstep(.0,.40,y);
  /* Resplandor del sol */
  float azc=max(dot(sd,vec3(0.,0.,-1.)),0.);
  float yy=rd.y-SUN.y;
  float bw=.15+.10*uProx;float banda=exp(-yy*yy/(bw*bw));
  float g=(pow(azc,30.)*.90+pow(azc,12.)*.32*uProx+pow(azc,5.)*(.06+.24*uProx))*banda*(.40+.85*uProx);
  return mix(c,vec3(.95,.60,.33),clamp(g,0.,.92));
}

/* Siluetas angulares de los cabos del horizonte: devuelve el color y la opacidad. Asim\xe9tricos y con forma
   propia (un cabo largo y bajo a la izquierda, otro m\xe1s alto y macizo a la derecha, con estratos horizontales);
   el sol, detr\xe1s, los perfila con un borde c\xe1lido. V2.6B.3A: cabos m\xe1s prominentes, estratos irregulares,
   color con identidad propia (izquierdo fr\xedo/oscuro, derecho c\xe1lido/dorado). */
vec4 costas(vec3 rd){
  float az=atan(rd.x,-rd.z);
  float e=rd.y;
  float aa=PXW*1.5;
  vec3 hz=cielo(normalize(vec3(rd.x,.0,rd.z)));
  vec3 calido=vec3(.95,.62,.36);

  /* Cadena lejana (ambos lados): variaci\xf3n de altura asim\xe9trica */
  float h0=.018+.014*sin(az*5.+.7)+.009*sin(az*11.+1.5)+.006*sin(az*23.+3.1)+.004*sin(az*37.)+.003*sin(az*47.+2.3)+.002*sin(az*73.+5.);
  h0*=smoothstep(.42,.95,abs(az));
  float a0=(1.-smoothstep(h0-aa,h0,e))*step(0.,e);
  vec3 c0=mix(hz,vec3(.28,.30,.50),.45);
  c0*=.90+.15*sin(az*7.+2.);
  vec4 o=vec4(c0,a0);

  /* Cabo izquierdo: bajo, oscuro, fr\xedo — masa org\xe1nica con perfiles irregulares */
  float u1=(az+.66)/.26;
  float u1b=(az+1.0)/.12;
  float u1c=(az+.48)/.08;
  float b1=exp(-u1*u1);
  float b1b=exp(-u1b*u1b);
  float b1c=exp(-u1c*u1c);
  float rug1=fbm(vec2(az*45.,1.))-.5;
  float h1=max(.048*b1+.011*b1*rug1*2.+.017*b1b+.014*b1c+.005*b1*sin(az*60.+3.)+.006*b1*sin(az*85.+1.)+.003*b1*sin(az*120.+4.),1e-4);
  float a1=(1.-smoothstep(h1-aa,h1,e))*step(0.,e);
  float k1=clamp(e/h1,0.,1.);
  vec3 c1=mix(hz,vec3(.24,.22,.30),.78);
  float st1=floor(k1*4.);
  c1*=.82+.22*h21(vec2(st1,7.));
  c1=mix(c1*.82,c1*1.06+calido*.06,k1*k1*k1);
  o=vec4(mix(o.rgb,c1,a1),max(o.a,a1));

  /* Cabo derecho: alto, macizo, c\xe1lido — formaci\xf3n estratificada con escalones y una cresta luminosa */
  float x2=(az-.52)/.38;
  float in2=step(abs(x2),1.);
  float xc=clamp(x2,-1.,1.);
  float prof2=(1.-smoothstep(-.15,.85,xc))*smoothstep(-1.,-.30,xc);
  float rug2=fbm(vec2(az*26.,4.))-.5;
  float escal=.015*sin(az*18.+1.)*.5*(1.+smoothstep(.0,.5,prof2));
  float h2=max(in2*prof2*(.105+.035*rug2)+escal,1e-4);
  float a2=(1.-smoothstep(h2-aa,h2,e))*step(0.,e)*in2;
  float k2=clamp(e/h2,0.,1.);
  float st2=floor(k2*5.+.4*rug2);
  vec3 base2=mix(hz,vec3(.56,.40,.24),.74);
  base2*=.82+.28*h21(vec2(st2,3.));
  float crs=smoothstep(.85,.98,k2);
  base2=mix(base2,base2*1.25+vec3(.10,.06,.02),crs);
  base2=mix(base2*.84,base2*1.08+calido*.14,k2*k2);
  o=vec4(mix(o.rgb,base2,a2),max(o.a,a2));
  return o;
}

vec3 fondoCielo(vec3 rd){
  vec3 c=cielo(rd);
  if(rd.y<.16){
    vec4 k=costas(rd);
    c=mix(c,k.rgb,k.a);
  }
  return c;
}

/* Perspectiva a\xe9rea: depende de la altura (m\xe1s densa junto al mar) y toma el color del cielo cercano al
   horizonte en esa direcci\xf3n, con su calidez hacia el sol. V2.6B.3A: m\xe1s densa cerca del mar y entre los
   planos m\xe1s lejanos; el factor de altura separa los fragmentos pr\xf3ximos de la costa. */
vec3 niebla(vec3 col,vec3 dir,float dist,float ymid){
  float hf=exp(-max(ymid,0.)*.014);
  float dens=${m(".00105",(.00105*(t?.nieb??1)).toFixed(5))}*(0.7+0.3*hf);
  float f=1.-exp(-dist*dens);
  vec3 fc=cielo(normalize(vec3(dir.x,.035,dir.z)));
  return mix(col,fc,f);
}

/* ════════ Materiales ════════ */
vec3 albedoDe(int id,vec3 pos){
  if(id==0) return ${i(s.concha)};
  if(id==1||id==9) return ${i(s.huevo)};
  if(id<=3) return ${i(s.cornisa)};
  if(id<=7) return ${i(s.bloque)};
  float ly=pos.y-uC[8].y;
  vec3 a=${i(s.zocalo)};
  a=ly>PY0+PH0.y?${i(s.rollo)}:a;
  a=ly>PY1+PH1.y?${i(s.friso)}:a;
  a=ly>PY2+PH2.y?${i(s.moldura)}:a;
  a=ly>PY3+PH3.y?${i(s.tapa)}:a;
  return a;
}

/* Siller\xeda: hiladas de altura constante en todas las piezas (ciclo de tres alturas), sillares con tono propio, juntas
   que se funden con la distancia, manchas amplias y vetas de lluvia. sillar() da la celda, su tono, la distancia a la
   junta m\xe1s cercana y la altura de la hilada; el color y el relieve (normal) salen de \xe9l. */
void sillar(vec2 uv,float seed,out vec2 cell,out float tone,out float dj,out float rowH,out vec2 fxy){
  float cyc=CH*3.1;
  float gi=floor(uv.y/cyc);
  float f=(uv.y/cyc-gi)*3.1;
  float r0=step(1.,f),r1=step(1.8,f);
  float row=gi*3.+r0+r1;
  float y0=mix(0.,mix(1.,1.8,r1),r0);
  float hh=mix(1.,mix(.8,1.3,r1),r0);
  float fy=(f-y0)/hh;
  rowH=hh*CH;
  float bl=2.5+1.7*h21(vec2(row,seed));
  float uu=uv.x/bl+h21(vec2(row*1.7,seed+3.));
  float bi=floor(uu);
  float fx=uu-bi;
  cell=vec2(bi,row)+seed*7.;
  tone=h21(cell);
  dj=min(min(fx,1.-fx)*bl,min(fy,1.-fy)*rowH);
  fxy=vec2(min(fx,1.-fx)*bl/rowH,min(fy,1.-fy));
}

/* Altura del relieve en uv (0 en la junta, 1 en la cara, algo abombada) */
float alturaSillar(vec2 uv,float seed){
  vec2 cell,fxy;float tone,dj,rowH;
  sillar(uv,seed,cell,tone,dj,rowH,fxy);
  /* Junta hundida y suave, cara ondulada y con desnivel propio: siller\xeda desgastada, no azulejo */
  return smoothstep(0.,.6,dj)*.8+.55*vn(uv*1.15+seed*9.)+.35*(tone-.5);
}

vec3 piedra(vec3 pos,inout vec3 n,vec3 alb,float seed,float fp){
  vec3 an=abs(n);
  bool pz=an.z>=an.x&&an.z>=an.y,px=!pz&&an.x>=an.y;
  vec2 uv=pz?pos.xy:(px?pos.zy:pos.xz);
  vec2 cell,fxy;float tone,dj,rowH;
  sillar(uv,seed,cell,tone,dj,rowH,fxy);
  float jw=.035+.5*fp;
  float joint=1.-smoothstep(jw,jw*2.6,dj);
  float fade=1.-smoothstep(.22,.65,fp/CH);
  /* Relieve: la normal sigue el gradiente de la altura del sillar (juntas hundidas, caras abombadas) */
  float amt=.06*(1.-smoothstep(.15,.5,fp/CH));
  if(amt>.001){
    float e=max(.05,.8*fp);
    float h0=alturaSillar(uv,seed);
    float gu=(alturaSillar(uv+vec2(e,0.),seed)-h0)/e;
    float gv=(alturaSillar(uv+vec2(0.,e),seed)-h0)/e;
    vec3 tu=pz?vec3(1,0,0):(px?vec3(0,0,1):vec3(1,0,0));
    vec3 tv=pz||px?vec3(0,1,0):vec3(0,0,1);
    n=normalize(n-amt*(gu*tu+gv*tv));
  }
  vec3 c=alb*(.80+.34*tone);
  c*=mix(vec3(1.),vec3(.95,.98,1.06),h21(cell+9.));
  float centro=smoothstep(0.,.5,min(fxy.x,fxy.y));
  c*=.90+.14*centro;
  /* Erosi\xf3n: manchas amplias, picado fino y vetas de lluvia en las caras verticales */
  float w1=fbm(uv*.028+seed*3.);
  float w2=fbm(vec2(uv.x*.5,uv.y*.025)+seed*5.);
  float w3=vn(uv*.7+seed);
  c*=.70+.52*w1;
  c*=1.-.34*smoothstep(.42,.9,w2)*(1.-an.y);
  c*=.93+.14*w3;
  float lip=smoothstep(jw*2.6,jw*6.,dj)*(1.-smoothstep(jw*6.,jw*15.,dj));
  c*=1.+.10*lip*fade;
  c*=1.-.40*joint*fade;
  return mix(c,alb*.9,(1.-fade)*.45);
}

/* Detalle propio de cada pieza (sobre el albedo plano) */
vec3 detalle(int id,vec3 pos,inout vec3 n,vec3 alb,float t){
  float fp=PXW*t;
  if(id>=2&&id<=7) return piedra(pos,n,alb,float(id),fp);
  if(id==8){
    float ly=pos.y-uC[8].y;
    if(ly<=PY0+PH0.y||ly>PY3+PH3.y) return piedra(pos,n,alb,8.,fp);
    if(ly>PY1+PH1.y&&ly<=PY2+PH2.y){
      /* friso: veta suave de m\xe1rmol */
      float v=fbm(vec2(pos.x*.11+pos.y*.3,pos.y*.5));
      return alb*(.88+.26*v);
    }
    return alb*(.94+.1*fbm(pos.xy*.4));
  }
  return alb;
}

${N}
/* Distancia en planta de un punto del mar a la huella del pedestal (sombra de contacto y espuma) */
float contactoPedestal(vec3 p){
  vec2 q=abs(p.xz-uC[8].xz)-PED_FOOT;
  float d=length(max(q,0.))+min(max(q.x,q.y),0.);
  return d;
}

/* ════════ Reflejo del conjunto en el mar (marcha corta y color plano) ════════ */
vec4 reflejo(vec3 o,vec3 d,float td){
  vec2 tb=cajaRayo(o,d,BMIN,BMAX);
  if(tb.x>=tb.y||tb.y<=0.) return vec4(0.);
  float t=max(tb.x,0.);
  for(int i=0;i<RPASOS;i++){
    Hit m=objetos(o+d*t,Hit(1e4,-1));
    if(m.d<max(.01,.6*PXW*(t+td))){
      vec3 p=o+d*t;
      vec3 a=albedoDe(m.id,p);
      float lum=.30+.55*smoothstep(0.,115.,p.y);
      vec3 c=a*lum*1.7;
      c=niebla(c,d,t+td,.5*p.y);
      return vec4(c,1.);
    }
    t+=m.d;
    if(t>tb.y) break;
  }
  return vec4(0.);
}

/* ════════ Mar ════════ */
vec3 mar(vec3 ro,vec3 rd,float ts){
  vec3 p=ro+rd*ts;
  float T=uTime;
  float att=1./(1.+ts*.012);
  vec2 g=vec2(0.);
  { vec2 d=vec2(.20,-.98); float k=.045; g+=d*k*.90*cos(dot(p.xz,d)*k+T*.55); }
  { vec2 d=vec2(-.50,-.86); float k=.110; g+=d*k*.35*cos(dot(p.xz,d)*k+T*.80+1.3); }
  { vec2 d=vec2(.80,-.60); float k=.270; g+=d*k*.12*cos(dot(p.xz,d)*k+T*1.10+2.6); }
  { vec2 d=vec2(-.20,-.98); float k=.630; g+=d*k*.04*cos(dot(p.xz,d)*k+T*1.50+.4); }
  g*=.40*att;
  vec3 n=normalize(vec3(-g.x,1.,-g.y));
  float cs=clamp(-dot(rd,n),0.,1.);
  float F=.02+.98*pow(1.-cs,5.);
  vec3 rr=reflect(rd,n);
  vec3 refl=fondoCielo(rr);
  if(F>.035){
    vec4 rg=reflejo(p+n*.05,rr,ts);
    refl=mix(refl,rg.rgb,rg.a);
  }
  /* Color propio del agua: variaci\xf3n crom\xe1tica seg\xfan distancia y direcci\xf3n lateral */
  vec3 bodyNear=vec3(.028,.038,.165);
  vec3 bodyFar=vec3(.115,.148,.390);
  float dfact=smoothstep(0.,.5,1.-cs);
  vec3 body=mix(bodyNear,bodyFar,dfact);
  /* Variaci\xf3n lateral: lila hacia la izquierda (cabo fr\xedo), azul verdoso hacia la derecha (cabo c\xe1lido) */
  vec3 flatDir=normalize(vec3(rd.x,0.,rd.z));
  float lr=flatDir.x*.5+.5;
  body=mix(body*vec3(1.02,.98,1.06),body*vec3(.97,1.02,.96),lr*.3);
  /* Variaci\xf3n de distancia: m\xe1s luminoso y p\xe1lido lejos */
  float distFade=1.-exp(-ts*.0045);
  body=mix(body,body*1.4+vec3(.02,.025,.04),distFade*.35);
  float dp=contactoPedestal(p);
  float cont=exp(-max(dp,0.)/6.);
  body*=1.-.50*cont;
  vec3 c=mix(body,refl,F);
  float sunGl=pow(max(dot(rr,SUN),0.),180.)*.28*att;
  c+=vec3(.95,.60,.33)*sunGl;
  c=mix(c,vec3(.78,.84,.92)*.5,.10*exp(-max(dp,0.)/1.4));
  return niebla(c,rd,ts*.55,.0);
}

/* ════════ Render ════════ */
void main(){
  vec2 uv=(gl_FragCoord.xy-.5*uRes)/uRes.y;
  PXW=1./(uRes.y*uFocal);
  vec3 ro=uCam;
  vec3 rd=uBase*normalize(vec3(uv,uFocal));
  float tSea=rd.y<-1e-4?-ro.y/rd.y:1e9;

  float t=0.;
  Hit hit=Hit(100.,-1);
  vec2 tb=cajaRayo(ro,rd,BMIN,BMAX);
  if(tb.x<tb.y&&tb.y>0.&&tb.x<tSea){
    t=max(tb.x,0.);
    float tlim=min(tb.y,tSea);
    Hit m=Hit(100.,-1);
    bool agotado=true;
    for(int i=0;i<PASOS;i++){
      m=objetos(ro+rd*t,Hit(1e4,-1));
      if(abs(m.d)<max(EPS,.4*PXW*t)){hit=m;agotado=false;break;}
      t+=m.d;
      if(t>tlim){agotado=false;break;}
    }
    if(agotado&&m.d<.05*(1.+t*.02)) hit=m;
  }

  /* QA: id del fragmento como color plano (R = (id+1)/16; fondo = 0) */
  if(uDbg==1){C=vec4(float(hit.id+1)/16.,0.,0.,1.);return;}

  vec3 col;
  if(hit.id<0){
    if(rd.y<-1e-4){
      col=mar(ro,rd,tSea);
    }else if(rd.y<.003){
      /* Transici\xf3n suave horizonte-mar: bruma de 0,3\xb0 que funde los dos planos */
      float hm=smoothstep(-.001,.003,rd.y);
      vec3 csky=fondoCielo(rd);
      vec3 csea=mar(ro,rd,tSea);
      col=mix(csea,csky,hm);
    }else{
      col=fondoCielo(rd);
    }
  }else{
    vec3 pos=ro+rd*t;
    vec3 n=nor(pos,t);

${m(`    /* Luz clave: fr\xeda, desde la izquierda y delante (la misma direcci\xf3n que la pintura) */
    vec3 lig=normalize(vec3(-.55,.52,.66));
    vec3 lc=vec3(.88,.94,1.)*2.7*(1.-.42*uProx);

    vec3 alb=detalle(hit.id,pos,n,albedoDe(hit.id,pos),t);

    float dif=max(dot(n,lig),0.);
    float sha=dif>.02?mix(.08,1.,sombra(pos+n*(.02+.002*t),lig,.1+.004*t,260.)):1.;
    float occ=.42+.58*ao(pos,n,t);

    /* Ambiente hemisf\xe9rico: cielo arriba, rebote lila del mar abajo */
    vec3 amb=mix(vec3(.08,.075,.17),vec3(.10,.17,.40),.5+.5*n.y)*(1.-.34*uProx);
    vec3 luz=amb+dif*sha*lc;`,t?`    /* V2.2A — la luz clave llega m\xe1s rasante para dar volumen; el patr\xf3n y el desgaste usan coordenadas locales */
    vec3 lig=normalize(${l(t.lig)});
    vec3 lc=${l(t.luz.slice(0,3))}*${t.luz[3].toFixed(4)}*(1.-.42*uProx);

    vec3 q=pos-uC[hit.id==9?1:hit.id];
    vec3 bd=bordes(hit.id,q,n);
    vec3 alb=detalleE(hit.id,q,n,albedoDe(hit.id,pos),t,bd);

    float dif=max((dot(n,lig)+${t.wrap.toFixed(4)})/(1.+${t.wrap.toFixed(4)}),0.);
    float sha=dif>.02?mix(${t.sombraMin.toFixed(4)},1.,sombra(pos+n*(.02+.002*t),lig,.1+.004*t,260.)):1.;
    float occ=.42+.58*ao(pos,n,t);
    /* Cavidades: oscuridad progresiva hacia el fondo y un rebote fr\xedo m\xednimo, para que se lean como volumen hueco */
    float cav=smoothstep(0.,.55,bd.y);
    occ*=1.-${t.cavOcc.toFixed(4)}*cav;

    vec3 amb=mix(${l(t.ambA)},${l(t.ambB)},.5+.5*n.y)*${t.amb.toFixed(4)}*(1.-.34*uProx);
    vec3 luz=amb+dif*sha*lc+${l(t.cavGlow)}*cav/max(occ,.12);`:"")}

    /* Luz c\xe1lida del vac\xedo: dise\xf1ada; la enciende la alineaci\xf3n */
    vec3 lv=LP-pos;
    float dd=length(lv);
    float wl=max(dot(n,lv/dd)*.85+.15,0.);
    float att=1./(1.+dd*dd/(LR*LR));
    luz+=vec3(1.,.56,.25)*(.06+.94*uProx)*13.*wl*att*att;

    col=alb*luz*occ;
    col=1.-exp(-col*1.15); /* hombro suave: los claros no se queman */

    /* Huevo y concha: algo de brillo especular */
    if(hit.id<=1||hit.id==9){
      float sp=pow(max(dot(reflect(-lig,n),-rd),0.),30.);
      col+=sp*.35*sha;
    }
    col=niebla(col,rd,t,.5*(ro.y+pos.y));
  }

  /* Gamma */
  col=pow(clamp(col,0.,1.),vec3(.4545));

  /* Vi\xf1eta suave */
  vec2 q=gl_FragCoord.xy/uRes;
  col*=.88+.12*pow(16.*q.x*q.y*(1.-q.x)*(1.-q.y),.12);

  /* Dithering */
  col+=(hash3(vec3(gl_FragCoord.xy,uTime*.1))-.5)/255.;

  C=vec4(col,1);
}`}(a,o,t));if(!h||!x)return null;let v=s.createProgram();if(s.attachShader(v,h),s.attachShader(v,x),s.linkProgram(v),!s.getProgramParameter(v,s.LINK_STATUS))return console.error("Link:",s.getProgramInfoLog(v)),null;s.useProgram(v);let b=s.createBuffer();s.bindBuffer(s.ARRAY_BUFFER,b),s.bufferData(s.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),s.STATIC_DRAW);let y=s.getAttribLocation(v,"p");s.enableVertexAttribArray(y),s.vertexAttribPointer(y,2,s.FLOAT,!1,0,0);let g=s.getUniformLocation(v,"uRes"),j=s.getUniformLocation(v,"uTime"),z=s.getUniformLocation(v,"uCam"),w=s.getUniformLocation(v,"uBase"),M=s.getUniformLocation(v,"uC"),q=s.getUniformLocation(v,"uHB"),R=s.getUniformLocation(v,"uProx"),N=s.getUniformLocation(v,"uFocal"),S=s.getUniformLocation(v,"uDbg");s.uniform1f(N,1),s.uniform1i(S,0);let P="v21"===o?null:function(e){let a=(e,a,o)=>{let t=Math.imul(e,0x165667b1)^Math.imul(a,0x27d4eb2f)^Math.imul(o,0x55fdc781);return t=Math.imul(t^t>>>13,0x4bf19f61),((t^=t>>>16)>>>0)/0x100000000},o=(e,o,t,r,l)=>{let i=e*t,n=o*r,s=Math.floor(i),c=Math.floor(n),d=i-s,u=n-c,p=d*d*d*(d*(6*d-15)+10),m=u*u*u*(u*(6*u-15)+10),f=(s%t+t)%t,h=(f+1)%t,x=(c%r+r)%r,v=(x+1)%r,b=a(f,x,l),y=a(h,x,l),g=a(f,v,l);return b+(y-b)*p+(g-b)*m+(b-y-g+a(h,v,l))*p*m},t=(e,a,t,r,l,i)=>{let n=.5,s=0,c=0;for(let d=0;d<l;d++)s+=n*o(e,a,t<<d,r<<d,i+31*d),c+=n,n*=.5;return Math.min(1,Math.max(0,(s/c-.5)*1.7+.5))},r=new Uint8Array(262144);for(let e=0;e<256;e++)for(let a=0;a<256;a++){let o=a/256,l=e/256,i=(256*e+a)*4;r[i]=255*t(o,l,4,4,5,1),r[i+1]=255*t(o,l,8,8,4,101),r[i+2]=255*t(o,l,32,32,2,211),r[i+3]=255*t(o,l,3,24,3,307)}let l=e.createTexture();return l?(e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,l),e.texImage2D(e.TEXTURE_2D,0,e.RGBA8,256,256,0,e.RGBA,e.UNSIGNED_BYTE,r),e.generateMipmap(e.TEXTURE_2D),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR_MIPMAP_LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.REPEAT),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.REPEAT),l):null}(s);if("v21"!==o){if(!P)return null;s.uniform1i(s.getUniformLocation(v,"uN"),0)}let E=new Float32Array(3*r.v.length),_=(e,a)=>{s.uniform1f(j,e),s.uniform3fv(M,(0,r.$)(e,a,E));let o=(0,r.d)(e,a);s.uniform3f(q,o[0],o[1],o[2])};_(0,0);let C=e.width,H=e.height;s.viewport(0,0,C,H),s.uniform2f(g,C,H);let A=!1,F=()=>s.drawArrays(s.TRIANGLES,0,3);return{pintar(){A||F()},ambiente(e,a){_(e,a)},encuadre(e){s.uniform1f(N,e)},muestrear(e){let a=[],o=new Uint8Array(4);s.uniform1i(S,1),F();let t=C/H;for(let[r,l]of e){let e=Math.round((r/t+.5)*C-.5),i=Math.round((l+.5)*H-.5);if(e<0||i<0||e>=C||i>=H){a.push(-2);continue}s.readPixels(e,i,1,1,s.RGBA,s.UNSIGNED_BYTE,o),a.push(Math.round(o[0]/16)-1)}return s.uniform1i(S,0),F(),a},silueta(){let e=new Uint8Array(C*H*4);s.uniform1i(S,1),F(),s.readPixels(0,0,C,H,s.RGBA,s.UNSIGNED_BYTE,e);let a=new Map;for(let o=0;o<H;o++)for(let t=0;t<C;t++){let r=Math.round(e[(o*C+t)*4]/16)-1;if(r<0)continue;let l=(t+.5-C/2)/H,i=(o+.5)/H-.5,n=a.get(r);n?(n.n++,n.u0=Math.min(n.u0,l),n.u1=Math.max(n.u1,l),n.v0=Math.min(n.v0,i),n.v1=Math.max(n.v1,i)):a.set(r,{id:r,n:1,u0:l,u1:l,v0:i,v1:i})}return s.uniform1i(S,0),F(),[...a.values()].sort((e,a)=>e.id-a.id)},medir(a){let o=Math.max(1,Math.round(e.clientWidth*a)),t=Math.max(1,Math.round(e.clientHeight*a));return(o!==C||t!==H)&&(C=o,H=t,e.width=C,e.height=H,s.viewport(0,0,C,H),s.uniform2f(g,C,H),!0)},camara(e,a){let o=(0,r.j)(e,a);s.uniform3f(z,e[0],e[1],e[2]),s.uniformMatrix3fv(w,!1,[...o.cu,...o.cv,...o.cw])},proximidad(e){s.uniform1f(R,e)},get perdido(){return A},set perdido(e){A=e},liberar(){!s.isContextLost()&&(s.deleteProgram(v),s.deleteShader(h),s.deleteShader(x),s.deleteBuffer(b),P&&s.deleteTexture(P))}}}let h=e=>{let a=[...e].sort((e,a)=>e-a);return a[Math.floor(a.length/2)]},x={desktop:45e4,movil:3e5},v={desktop:2,movil:1.5},b=1e3/12,y=(e,a,o)=>Math.min(o,Math.max(a,e)),g={estacion:0,cerca:!0,alineado:!1,libre:!1,pausa:!1},j={zoom:1,sx:0,sy:0};function z({activa:e,reserva:t=0,look:l,cavidad:i,onVista:n,onGl:c,apiRef:d,sliderRef:u}){let p=(0,o.useRef)(null),[m,j]=(0,o.useState)(!0),w=(0,o.useRef)({onVista:n,onGl:c});(0,o.useEffect)(()=>{w.current={onVista:n,onGl:c}});let M=(0,o.useRef)({escena:null,control:null,pf:"desktop",p:0,pS:0,pMeta:null,libre:!1,az:0,el:0,azS:0,elS:0,tAmb:0,tFijo:null,mFijo:null,pausa:!1,zoom:1,sx:0,sy:0,reserva:0,reservaS:-1,coreo:null,prox:0,m:1,ultimo:0,drag:!1,px0:0,py0:0,p0:0,az0:0,el0:0,activoHasta:0,vista:g,forzada:null,visible:!0,enPantalla:!0,reducido:!1,activa:!1,raf:0,timer:0,dormido:!1,sucio:!0,tamano:!0,modo:"activo",ultimoRender:0,ultimoActivo:0,ultimoReposo:0,sondaHasta:0,sondaLibre:0,renders:0,despertar:()=>{}}),q=e=>{let a=M.current,o={...a.vista,...e};(o.estacion!==a.vista.estacion||o.cerca!==a.vista.cerca||o.alineado!==a.vista.alineado||o.libre!==a.vista.libre||o.pausa!==a.vista.pausa)&&(a.vista=o,w.current.onVista(M.current.vista))};(0,o.useEffect)(()=>{let e=M.current;e.reserva=Math.max(0,t),e.despertar()},[t]),(0,o.useImperativeHandle)(d,()=>({coreografia:(e,a)=>{let o=M.current,t=e[e.length-1];if(o.reducido){o.coreo=null,o.zoom=t.zoom,o.sx=t.sx,o.sy=t.sy,o.despertar(),a?.();return}o.coreo={t0:null,claves:e,fin:a},o.despertar()},encuadre:e=>{let a=M.current;a.coreo=null,a.zoom=e.zoom,a.sx=e.sx,a.sy=e.sy,a.despertar()},encuadreActual:()=>({zoom:M.current.zoom,sx:M.current.sx,sy:M.current.sy}),irA:e=>{let a=M.current;a.libre=!1,a.az=a.el=0,q({libre:!1}),a.reducido?(a.p=a.pS=e,a.pMeta=null,a.azS=a.elS=0):a.pMeta=e,a.despertar()},fijar:e=>{let a=M.current;a.libre=!1,a.az=a.el=0,a.pMeta=null,a.p=y(e,0,1),a.reducido&&(a.pS=a.p),q({libre:!1}),a.despertar()},siguiente:()=>{let e=M.current,a=e.pMeta??e.p,o=r.P.find(e=>e.p>a+.02);return o?o.p:null},anterior:()=>{let e=M.current,a=e.pMeta??e.p,o=null;return r.P.forEach(e=>{e.p<a-.02&&(o=e.p)}),o},reiniciar:()=>{let e=M.current;e.libre=!1,e.az=e.azS=e.el=e.elS=0,e.p=e.pS=0,e.pMeta=null,e.tAmb=0,e.coreo=null,e.zoom=1,e.sx=0,e.sy=0,q({libre:!1}),e.despertar()},alternarLibre:()=>{let e=M.current;e.libre=!e.libre,e.pMeta=null,!e.libre&&(e.az=0,e.el=0,e.reducido&&(e.azS=e.elS=0)),q({libre:e.libre}),e.despertar()},pausar:e=>{let a=M.current;a.pausa=e,q({pausa:e}),a.despertar()},posicion:()=>M.current.pS}),[]),(0,o.useEffect)(()=>{let a=M.current;a.activa=e,e&&(a.tamano=!0,a.despertar())},[e]),(0,o.useEffect)(()=>{var e;let a,o,t,n,c,d,m,g,z,R,N,S,P,E,_,C,H,A,F,B=p.current;if(!B)return;let k=M.current;k.pf=window.innerWidth<768||"ontouchstart"in window?"movil":"desktop";let $=window.matchMedia("(prefers-reduced-motion: reduce)");k.reducido=$.matches;let L=new URLSearchParams(window.location.search),D=L.has("qa"),I=L.get("look"),O=l??s.find(e=>e===I)??"hybrid",T=i??!1,U=f(B,k.pf,O,T);if(!U){j(!1),w.current.onGl?.(!1);return}k.escena=U,w.current.onGl?.(!0);let G=()=>Math.min(devicePixelRatio,v[k.pf]),V=Math.max(B.clientWidth*B.clientHeight,1),X=Math.min(G(),Math.sqrt(x[k.pf]/Math.max(V,1))),Y=(a=(e={inicial:X,min:Math.min(.35,X),max:G()}).min,o=Math.max(e.max,a),t=Math.min(Math.max(e.inicial,a),o),n=[],c=[],d=[],m=0,g=0,z=1/0,R=6e3,N=-1/0,S=-1/0,P=0,E=3e4,_=null,C=!0,H=10,(A=(e,a,o,r,l)=>{let i={t:e,de:a,a:o,motivo:r,fps:Math.round(l)};return n.push(i),n.length>200&&n.shift(),t=o,H=Math.max(H,3),i})(0,t,t,"inicio",0),F=(e,o,r,l,i)=>{let n=Math.max(a,t*r);return t-n<.01?null:(e-N<8e3&&(R=Math.min(2*R,6e4)),z=.97*t,g=e+R,S=e,C=!1,_={de:t,a:n,medAntes:i},m=0,A(e,t,n,l,o))},{get escala(){return t},get max(){return o},registro:n,diagnostico:()=>({escala:t,max:o,min:a,enfriamientoMs:R,congeladoHasta:P,hastaSubir:g,limiteSuperior:z,cambios:n.length-1}),muestra(e,r){let l;if(H>0)return H--,null;if(c.push(e),c.length<30)return null;let i=h(c),n=(l=[...c].sort((e,a)=>e-a))[Math.min(l.length-1,Math.floor(.95*l.length))];c=[];let s=1e3/i;if(_){let e=_;if(_=null,s<50&&i>.92*e.medAntes)return P=r+E,E=Math.min(2*E,24e4),z=1/0,m=0,A(r,t,e.de,"sin-mejora",s)}if(r<P)return null;if(s<50)return(m=0,t<=a+1e-6)?null:F(r,s,Math.min(.92,Math.max(.7,Math.sqrt(1e3/58/i))),"bajar",i);if(s>=57&&n<=24){m++,r>=g&&(z=1/0);let e=Math.min(o,z);if(m>=(C?2:3)&&r>=g&&t<e-1e-6){let a=Math.min(e,Math.max(t*(C?1.12:1.06),t+.02));return m=0,N=r,r-S>4*R&&(R=6e3),A(r,t,a,"subir",s)}}else m=0;return null},muestraReposo(e,o,r){if(d.push(e/o),d.length<8)return null;let l=h(d);if(d=[],l<=1.5||r<P||t<=a+1e-6)return null;let i=Math.min(.92,Math.max(.7,Math.sqrt(1/l)));return F(r,1e3/(l*o),i,"reposo-lento",l*o)},corte(){c=[],d=[],m=0,H=10},quiereSonda:e=>t<o-1e-6&&e>=g&&e>=P,fijarMax:(e,r)=>t>(o=Math.max(e,a))?A(r,t,o,"techo",0):null,forzar(e,r,l="forzado"){let i=Math.min(Math.max(e,a),o);return 1e-9>Math.abs(i-t)?null:(c=[],m=0,_=null,H=10,A(r,t,i,l,0))}});k.control=Y;let W=()=>Math.min(Math.max(k.reservaS,0),Math.max(B.clientHeight-1,0)),K=()=>Math.max(B.clientWidth,1)/Math.max(B.clientHeight-W(),1),J=K(),Z=()=>k.forzada?k.forzada:k.libre||Math.abs(k.azS)>1e-4||Math.abs(k.elS)>1e-4?(0,r.Z)(k.pS,k.azS,k.elS):(0,r.E)(k.pS),Q=e=>{let a=Math.max(B.clientHeight,1),o=W(),t=(0,r.Q)(e,J)*k.zoom*((a-o)/a),l=k.sy-o/(2*a);if(0===k.sx&&0===l)return{pos:e.pos,mira:e.mira,foco:t};let i=(0,r.j)(e.pos,e.mira),n=Math.hypot(e.mira[0]-e.pos[0],e.mira[1]-e.pos[1],e.mira[2]-e.pos[2]),s=n*k.sx/t,c=n*l/t,d=[e.mira[0]-i.cu[0]*s-i.cv[0]*c,e.mira[1]-i.cu[1]*s-i.cv[1]*c,e.mira[2]-i.cu[2]*s-i.cv[2]*c];return{pos:e.pos,mira:d,foco:t}},ee=e=>k.pausa?0:k.mFijo??(k.reducido?0:(0,r.D)(e)),ea=e=>{let a,o,t;e.medir(Y.escala),a=Z(),k.prox=(o=(0,r.R)(a,J)).revelacion,k.m=ee(o.revelacion),t=Q(a),e.camara(t.pos,t.mira),e.encuadre(t.foco),e.proximidad(o.revelacion),e.ambiente(k.tFijo??k.tAmb,k.m)};ea(U);let eo=()=>{k.escena?.medir(Y.escala)&&(k.sucio=!0)};D&&(window.__madonna={estado:()=>{let e=Z(),a=(0,r.R)(e,J);return{p:k.pS,pMeta:k.pMeta,aspecto:J,pose:e,error:a.error,revelacion:a.revelacion,alineado:a.alineado,m:k.m,tAmb:k.tAmb,w:B.width,h:B.height,escala:Y.escala,modo:k.modo,renders:k.renders,dormido:k.dormido,perdido:!!k.escena?.perdido,activa:k.activa,pausa:k.pausa,zoom:k.zoom,sx:k.sx,sy:k.sy}},fijar:(e,a=0,o=0)=>{k.p=k.pS=y(e,0,1),k.pMeta=null,k.az=k.azS=a,k.el=k.elS=o,k.forzada=null,k.despertar()},ambiente:(e,a)=>{k.tFijo=e,k.mFijo=a,k.despertar()},sondas:()=>{let e=Z(),a=(0,r.R)(e,J),o=k.escena.muestrear(a.sondas.map(e=>e??[9,9]));return r.v.map((e,a)=>({nombre:e.nombre,esperado:e.id,leido:o[a]}))},puntos:()=>r.v.map(e=>(0,r.F)(e).length),escala:e=>{Y.forzar(e,performance.now()),eo(),k.despertar()}});let et=e=>{k.raf||k.timer||(e>12?k.timer=window.setTimeout(()=>{k.timer=0,k.raf=requestAnimationFrame(ei)},e-8):k.raf=requestAnimationFrame(ei))};k.despertar=()=>{k.sucio=!0,k.activoHasta=performance.now()+400,k.timer&&(window.clearTimeout(k.timer),k.timer=0),k.dormido&&(k.dormido=!1,k.ultimo=0,k.ultimoActivo=0,k.ultimoReposo=0,Y.corte()),k.raf||(k.raf=requestAnimationFrame(ei))};let er=()=>{let e=k.activoHasta;k.despertar(),k.activoHasta=e},el=e=>{let a=Y.diagnostico();a.escala<a.max-1e-6?et(Math.max(250,Math.max(a.hastaSubir,a.congeladoHasta,k.sondaLibre)-e)):k.dormido=!0};function ei(e){let a;k.raf=0;let o=k.escena;if(!o||o.perdido||!k.visible||!k.enPantalla||!k.activa){k.dormido=!0;return}let t=k.ultimo?Math.min((e-k.ultimo)/1e3,.1):.016;if(k.ultimo=e,null!==k.pMeta&&!k.drag&&!k.pausa){let e=1-Math.exp(-(2.4*t)),a=k.pMeta-k.p,o=Math.min(Math.abs(a)*e,.5*t);k.p+=Math.sign(a)*Math.max(o,Math.min(Math.abs(a),.05*t)),.0015>Math.abs(k.pMeta-k.p)&&(k.p=k.pMeta,k.pMeta=null)}let l=!1;if(k.coreo){let o=k.coreo;null===o.t0&&(o.t0=e);let t=e-o.t0,r=o.claves,i=r[r.length-1];if(t>=i.t)k.zoom=i.zoom,k.sx=i.sx,k.sy=i.sy,a=o.fin,k.coreo=null;else{let e=0;for(;e<r.length-2&&t>=r[e+1].t;)e++;let a=r[e],o=r[e+1],i=Math.min(1,Math.max(0,(t-a.t)/Math.max(1,o.t-a.t))),n=i*i*(3-2*i);k.zoom=a.zoom+(o.zoom-a.zoom)*n,k.sx=a.sx+(o.sx-a.sx)*n,k.sy=a.sy+(o.sy-a.sy)*n,l=!0}k.sucio=!0}let i=!1;k.reservaS<0||k.reducido?(k.reservaS=k.reserva,J=K(),k.sucio=!0):k.reservaS!==k.reserva&&(k.reservaS+=(k.reserva-k.reservaS)*(1-Math.exp(-(6*t))),.25>Math.abs(k.reserva-k.reservaS)?k.reservaS=k.reserva:i=!0,J=K(),k.sucio=!0);let n=1-Math.exp(-t*(k.reducido?40:7));k.pS+=(k.p-k.pS)*n,k.azS+=(k.az-k.azS)*n,k.elS+=(k.el-k.elS)*n;let s=Math.abs(k.p-k.pS)>2e-4||Math.abs(k.az-k.azS)>.001||Math.abs(k.el-k.elS)>.001;s||(k.pS=k.p,k.azS=k.az,k.elS=k.el);let c=Z(),d=(0,r.R)(c,J);k.prox=d.revelacion;let p=ee(d.revelacion);k.m=p,null===k.tFijo&&(k.tAmb+=t*p);let m=k.drag||null!==k.pMeta&&!k.pausa||s||e<k.activoHasta||l||i;!m&&e>=k.sondaHasta&&e>=k.sondaLibre&&Y.quiereSonda(e)&&(k.sondaHasta=e+3500,k.sondaLibre=k.sondaHasta+1e4);let f=m||e<k.sondaHasta,h=f?"activo":"reposo";h!==k.modo&&(Y.corte(),k.ultimoActivo=0,k.ultimoReposo=0,k.modo=h),k.tamano&&(k.tamano=!1,J=K(),Y.fijarMax(G(),e),eo(),k.sucio=!0);let x=k.reducido||p<=0,v=!x&&e-k.ultimoRender>=b-3;if(!(f||k.sucio||v))return x?void el(e):void et(b-(performance.now()-k.ultimoRender));if(f){let a=k.ultimoActivo?Y.muestra(e-k.ultimoActivo,e):null;a&&(eo(),"subir"===a.motivo&&e<k.sondaHasta&&(k.sondaHasta=e+3500,k.sondaLibre=k.sondaHasta+1e4)),k.ultimoActivo=e}else x||(k.ultimoReposo&&Y.muestraReposo(e-k.ultimoReposo,b,e)&&eo(),k.ultimoReposo=e);let y=Q(c);o.camara(y.pos,y.mira),o.encuadre(y.foco),o.proximidad(d.revelacion),o.ambiente(k.tFijo??k.tAmb,p);let g=-1;r.P.forEach((e,a)=>{.035>=Math.abs(e.p-k.pS)&&(g=a)});let j=g>=0;q({estacion:j?g:k.vista.estacion,cerca:j,alineado:d.alineado&&!k.libre});let z=u.current;z&&document.activeElement!==z&&(z.value=String(Math.round(1e3*k.pS))),o.pintar(),k.renders++,k.sucio=!1,k.ultimoRender=e,a&&a(),f?et(0):x?el(e):et(b-(performance.now()-e))}let en=new IntersectionObserver(([e])=>{k.enPantalla=e.isIntersecting,k.enPantalla&&er()},{threshold:.05});en.observe(B);let es=()=>{k.visible="visible"===document.visibilityState,k.visible&&er()};document.addEventListener("visibilitychange",es);let ec=new ResizeObserver(()=>{k.tamano=!0,er()});ec.observe(B);let ed=e=>{k.reducido=e.matches,er()};$.addEventListener("change",ed);let eu=e=>{e.preventDefault();let a=1===e.deltaMode?32*e.deltaY:2===e.deltaMode?600*e.deltaY:e.deltaY;k.libre||(k.pMeta=null,k.p=y(k.p+a/1800,0,1),k.despertar())};B.addEventListener("wheel",eu,{passive:!1});let ep=e=>{e.preventDefault(),k.escena&&(k.escena.perdido=!0)},em=()=>{let e=f(B,k.pf,O,T);if(!e){j(!1),w.current.onGl?.(!1);return}k.escena?.liberar(),k.escena=e,ea(e),er()};return B.addEventListener("webglcontextlost",ep),B.addEventListener("webglcontextrestored",em),k.despertar(),()=>{cancelAnimationFrame(k.raf),window.clearTimeout(k.timer),k.raf=0,k.timer=0,k.despertar=()=>{},en.disconnect(),ec.disconnect(),document.removeEventListener("visibilitychange",es),$.removeEventListener("change",ed),B.removeEventListener("wheel",eu),B.removeEventListener("webglcontextlost",ep),B.removeEventListener("webglcontextrestored",em),delete window.__madonna,k.escena?.liberar(),k.escena=null,B.isConnected||B.getContext("webgl2")?.getExtension("WEBGL_lose_context")?.loseContext()}},[]);let R=()=>{M.current.drag=!1,M.current.despertar()};return(0,a.jsxs)("div",{className:"pr-inst__escena","data-gl":m?"si":"no",children:[(0,a.jsx)("canvas",{ref:p,className:"pr-inst__lienzo",onPointerDown:e=>{let a=M.current;a.drag=!0,a.px0=e.clientX,a.py0=e.clientY,a.p0=a.p,a.az0=a.az,a.el0=a.el,a.pMeta=null,e.target.setPointerCapture(e.pointerId),a.despertar()},onPointerMove:e=>{let a=M.current;if(!a.drag)return;let o=e.clientX-a.px0,t=e.clientY-a.py0;if(a.libre){let e="movil"===a.pf?.006:.004;a.az=y(a.az0-o*e,-1.1,1.1),a.el=y(a.el0+t*e,-.4,.55)}else{let e=p.current,r=e?Math.max(e.clientWidth,e.clientHeight):800;a.p=y(a.p0+(o-t)/(.85*r),0,1)}a.despertar()},onPointerUp:R,onPointerCancel:R,onKeyDown:e=>{let a=M.current,o=e=>{a.libre=!1,q({libre:!1}),a.az=a.el=0,a.pMeta=null,a.p=y(a.p+e,0,1),a.reducido&&(a.pS=a.p)},t=e=>{a.libre=!1,q({libre:!1}),a.az=a.el=0,a.reducido?(a.p=a.pS=e,a.pMeta=null,a.azS=a.elS=0):a.pMeta=e};if(a.libre&&["ArrowLeft","ArrowRight","ArrowUp","ArrowDown"].includes(e.key))"ArrowLeft"===e.key?a.az=y(a.az-.06,-1.1,1.1):"ArrowRight"===e.key?a.az=y(a.az+.06,-1.1,1.1):"ArrowUp"===e.key?a.el=y(a.el+.06,-.4,.55):a.el=y(a.el-.06,-.4,.55);else if("ArrowRight"===e.key||"ArrowUp"===e.key)o(.03);else if("ArrowLeft"===e.key||"ArrowDown"===e.key)o(-.03);else if("PageDown"===e.key||" "===e.key)o(.12);else if("PageUp"===e.key)o(-.12);else if("Home"===e.key)t(0);else if("End"===e.key)t(1);else{if("1"!==e.key&&"2"!==e.key&&"3"!==e.key)return;t(r.P[Number(e.key)-1].p)}e.preventDefault(),a.despertar()},tabIndex:0,role:"img","aria-label":"Instalación tridimensional: nueve fragmentos arquitectónicos colosales suspendidos sobre el mar. Arrastra, usa la rueda o las flechas para avanzar por el recorrido; hay tres posiciones: la aparición lejana, entre los fragmentos y la revelación."}),(0,a.jsxs)("div",{className:"pr-inst__alternativa","aria-hidden":m,children:[(0,a.jsxs)("svg",{viewBox:"0 0 100 150",fill:"none",xmlns:"http://www.w3.org/2000/svg",role:"img","aria-label":"La composición alineada: concha, huevo, dos cornisas, cuatro volúmenes y un pedestal, con un centro vacío",children:[(0,a.jsxs)("defs",{children:[(0,a.jsxs)("linearGradient",{id:"pr-cielo",x1:"0",y1:"0",x2:"0",y2:"1",children:[(0,a.jsx)("stop",{offset:"0",stopColor:"#0a2a78"}),(0,a.jsx)("stop",{offset:".55",stopColor:"#5d86e0"}),(0,a.jsx)("stop",{offset:"1",stopColor:"#e8edf9"})]}),(0,a.jsxs)("radialGradient",{id:"pr-calido",cx:".5",cy:".5",r:".5",children:[(0,a.jsx)("stop",{offset:"0",stopColor:"#f0a35c",stopOpacity:".85"}),(0,a.jsx)("stop",{offset:"1",stopColor:"#f0a35c",stopOpacity:"0"})]})]}),(0,a.jsx)("rect",{width:"100",height:"68",fill:"url(#pr-cielo)"}),(0,a.jsx)("rect",{y:"68",width:"100",height:"82",fill:"#6f78c0"}),(0,a.jsx)("ellipse",{cx:"50",cy:"68",rx:"26",ry:"34",fill:"url(#pr-calido)"}),(0,a.jsx)("path",{d:"M42.6 6 H57.4 Q56 14 50 15 Q44 14 42.6 6 Z",fill:"#dcd9e2"}),(0,a.jsx)("line",{x1:"50",y1:"15",x2:"50",y2:"24",stroke:"#dcd9e2",strokeWidth:".4"}),(0,a.jsx)("ellipse",{cx:"50",cy:"26.1",rx:"1.5",ry:"2.1",fill:"#ebe6e6"}),(0,a.jsx)("path",{d:"M16.4 17.6 H44.4 V37.2 A8.4 8.4 0 0 0 36 45.6 H16.4 Z",fill:"#8e9cac"}),(0,a.jsx)("path",{d:"M83.6 17.6 H55.6 V37.2 A8.4 8.4 0 0 1 64 45.6 H83.6 Z",fill:"#8e9cac"}),(0,a.jsxs)("g",{fill:"#7f8c9b",children:[(0,a.jsx)("path",{fillRule:"evenodd",d:"M16.4 56.4 h19.3 v27.7 h-19.3 Z M18.6 58.6 v23.3 h14.9 v-23.3 Z"}),(0,a.jsx)("path",{fillRule:"evenodd",d:"M64.3 56.4 h19.3 v27.7 h-19.3 Z M66.5 58.6 v23.3 h14.9 v-23.3 Z"}),(0,a.jsx)("path",{fillRule:"evenodd",d:"M16.7 82.6 h14.4 v33.3 h-14.4 Z M18.9 84.8 v28.9 h10 v-28.9 Z"}),(0,a.jsx)("path",{fillRule:"evenodd",d:"M68.9 82.6 h14.4 v33.3 h-14.4 Z M71.1 84.8 v28.9 h10 v-28.9 Z"})]}),(0,a.jsx)("rect",{x:"5",y:"122.6",width:"90",height:"6",fill:"#98a0b4"}),(0,a.jsx)("rect",{x:"7",y:"128.6",width:"86",height:"9",fill:"#5f93a8"}),(0,a.jsx)("rect",{x:"2.4",y:"137.6",width:"95.2",height:"7.4",fill:"#6f8f8c"})]}),(0,a.jsx)("p",{className:"pr-inst__alt-txt",children:"Esta instalación requiere WebGL2. Aquí se muestra la composición alineada, estática."})]})]})}var w=e.i(24958),M=e.i(13931);e.i(74179);var q=e.i(82536),R=e.i(92333);let N="manifesto.msto@gmail.com",S={razonSocial:{valor:"MANIFESTO S.A.S.",pendiente:"razón social"},nit:{valor:"901.853.982",pendiente:"NIT"},direccion:{valor:"Cl. 20 #101A-37, Cañasgordas, Cali, Valle del Cauca, Colombia",pendiente:"dirección de contacto"},telefono:{valor:"+57 317 308 6100",pendiente:"teléfono"},pais:{valor:"República de Colombia",pendiente:"país"}};S.telefono.valor&&S.telefono.valor.replace(/\s/g,""),Object.values(S).filter(e=>null===e.valor).length;let P=["La aparición lejana: una arquitectura fragmentada suspendida sobre el mar.","Entre los fragmentos: la cámara atraviesa la arquitectura y el paisaje se ve entre las piezas.","La revelación: las piezas se recomponen y el movimiento se detiene."],E=["I","II","III"],_=["Una arquitectura fragmentada, suspendida sobre el mar de Portlligat.","Entre las piezas, el paisaje real que Dalí veía desde su estudio.","Las piezas se recomponen. El centro queda vacío."];function C(e){let a=window.matchMedia("(prefers-reduced-motion: reduce)");return a.addEventListener("change",e),()=>a.removeEventListener("change",e)}let H=()=>window.matchMedia("(prefers-reduced-motion: reduce)").matches,A=(0,a.jsxs)(a.Fragment,{children:["Gala aparece como la Virgen ante la bahía de Portlligat; la concha y el huevo remiten al ",(0,a.jsx)("i",{children:"Retablo de Montefeltro"})," de Piero della Francesca, y las figuras y la arquitectura se fragmentan."]}),F=/^(.*?)\s*(\(.+\))$/.exec(w.K.titulo),B=F?.[1]??w.K.titulo,k=F?.[2];e.s(["Presencia",0,function(){let[e,l]=(0,o.useState)("encuentro"),[i,n]=(0,o.useState)("en-curso"),[s,c]=(0,o.useState)("sala"),[d,u]=(0,o.useState)(M.g),[p,m]=(0,o.useState)(!1),[f,h]=(0,o.useState)(!1),[x,v]=(0,o.useState)(g),[b,y]=(0,o.useState)(!0),S=(0,o.useSyncExternalStore)(C,H,()=>!1),[F,$]=(0,o.useState)(!1),[L,D]=(0,o.useState)(!1),[I,O]=(0,o.useState)(()=>({estado:"sin"})),[T,U]=(0,o.useState)(""),[G,V]=(0,o.useState)(!1),[X,Y]=(0,o.useState)({x:0,y:0,w:0,h:0}),[W,K]=(0,o.useState)(!1),J=(0,o.useRef)(null),Z=(0,o.useRef)(null),Q=(0,o.useRef)(null),ee=(0,o.useRef)(null),ea=(0,o.useRef)(null),eo=(0,o.useRef)(null),et=(0,o.useRef)(null),er=(0,o.useRef)(null),el=(0,o.useRef)(null),[ei,en]=(0,o.useState)(0),[es,ec]=(0,o.useState)(!1),ed=(0,o.useRef)(0),eu=(0,o.useRef)(j),ep=(0,o.useRef)({w:1,h:1}),em=(0,o.useRef)(0),ef=(0,o.useRef)("sala"),eh=(0,o.useRef)("encuentro"),ex=(0,o.useRef)(!1),ev=(0,o.useRef)(M.g),eb=(0,o.useRef)(!1),ey=(0,o.useRef)(!1);(0,o.useEffect)(()=>{eh.current=e,ex.current=S,ev.current=d,eb.current=p,ey.current=G});let eg=(0,o.useCallback)(()=>n("asentada"),[]);(0,o.useEffect)(()=>{let e=window.setTimeout(eg,3600);return()=>window.clearTimeout(e)},[eg]),(0,o.useEffect)(()=>{let e=!0;return(0,w.v)().then(a=>{e&&O(a)}),()=>{e=!1}},[]),(0,o.useEffect)(()=>{let e=new URLSearchParams(window.location.search),a=(e,o=0)=>{J.current?e():o<60&&window.setTimeout(()=>a(e,o+1),50)},o=window.setTimeout(()=>{let o=e.get("regreso");("a"===o||"a1"===o||"a2"===o||"r1"===o||"r2"===o)&&u(o),"ventana"===e.get("detener")&&m(!0),"integral"===e.get("arq")&&K("completa");let t=e.get("inicio");"instalacion"===t||"revelacion"===t?(h(!0),ec(!0),l("instalacion"),"revelacion"===t&&a(()=>J.current?.fijar(1))):"regreso"===t&&(h(!0),l("regreso"),a(()=>J.current?.fijar(1)))},0);return()=>window.clearTimeout(o)},[]),(0,o.useEffect)(()=>{let a="entrando"===e||"instalacion"===e||"volviendo"===e,o=document.documentElement;return a&&(o.style.overflow="hidden"),()=>{o.style.overflow=""}},[e]);let ej=(0,o.useCallback)(()=>{let e=et.current,a=eo.current;if(!e||!a)return;let o=e.getBoundingClientRect(),t=a.getBoundingClientRect();o.width<2||t.height<2||(ep.current={w:t.width,h:t.height},eu.current=(0,M.J)({left:o.left-t.left,top:o.top-t.top,width:o.width,height:o.height},t.width,t.height),Y(e=>Math.abs(e.x-o.left)+Math.abs(e.y-o.top)+Math.abs(e.w-o.width)+Math.abs(e.h-o.height)<.5?e:{x:o.left,y:o.top,w:o.width,h:o.height}),"regreso"===eh.current&&J.current?.encuadre(eu.current))},[]);(0,o.useEffect)(()=>{let e=et.current;if(!e)return;ej();let a=new ResizeObserver(ej);return a.observe(e),window.addEventListener("resize",ej),()=>{a.disconnect(),window.removeEventListener("resize",ej)}},[ej,I.estado,f]),(0,o.useEffect)(()=>{("regreso"===e||"instalacion"===e)&&ej()},[e,ej]),(0,o.useEffect)(()=>{let e=el.current;if(!e)return;let a=()=>en(Math.round(e.getBoundingClientRect().height));a();let o=new ResizeObserver(a);return o.observe(e),()=>o.disconnect()},[]);let ez=()=>{window.clearTimeout(em.current),em.current=0,window.clearTimeout(ed.current),ed.current=0},ew=(0,o.useCallback)(e=>{if("encuentro"!==eh.current&&"regreso"!==eh.current)return;ez(),D(!1),n("asentada"),h(!0),ef.current=e,c(e),U("reanuda"===e?"La cámara vuelve al centro vacío.":"La sala se oscurece y aparece la instalación.");let a=()=>{em.current=0,l("instalacion")};if("reinicia"===e&&J.current?.reiniciar(),ex.current){"reanuda"===e&&J.current?.encuadre(j),ec(!0),a();return}"reanuda"===e?(ej(),J.current?.coreografia((0,M.I)(eu.current)),l("entrando"),ed.current=window.setTimeout(()=>{ed.current=0,ec(!0)},700),em.current=window.setTimeout(a,M.z)):(ec(!0),l("entrando"),em.current=window.setTimeout(a,2300))},[ej]),eM=(0,o.useCallback)(()=>{if("instalacion"!==eh.current)return;ez(),V(!1),ej();let e=eu.current,a=ev.current;if(U("Regresas a la pintura: la cámara retrocede hasta que la composición coincide con la lámina."),ex.current){J.current?.encuadre(e),ec(!1),l("regreso");return}J.current?.coreografia((0,M.i)(e,a)),ec(!1),l("volviendo"),eb.current||(em.current=window.setTimeout(()=>{em.current=0,l("regreso")},M.k[a].total))},[ej]),eq=(0,o.useCallback)(()=>{let e=eh.current;("entrando"===e||"volviendo"===e)&&(ez(),$(!0),requestAnimationFrame(()=>requestAnimationFrame(()=>$(!1))),"entrando"===e?("reanuda"===ef.current&&J.current?.encuadre(j),ec(!0),l("instalacion")):(J.current?.encuadre(eu.current),ec(!1),l("regreso")))},[]);(0,o.useEffect)(()=>()=>ez(),[]);let eR=(0,o.useCallback)(()=>{Q.current?.contains(document.activeElement)&&ee.current?.focus({preventScroll:!0}),V(!1)},[]);(0,o.useEffect)(()=>{let e=e=>{if("Escape"!==e.key)return;let a=eh.current;"entrando"===a||"volviendo"===a?eq():"instalacion"===a&&(ey.current?eR():eM())};return window.addEventListener("keydown",e),()=>window.removeEventListener("keydown",e)},[eq,eM,eR]),(0,o.useEffect)(()=>{G&&Q.current?.querySelector("button")?.focus({preventScroll:!0})},[G]),(0,o.useEffect)(()=>{"instalacion"===e?ea.current?.querySelector("canvas")?.focus({preventScroll:!0}):"regreso"===e&&er.current?.focus({preventScroll:!0})},[e]);let eN=(0,o.useCallback)(e=>{v(e),e.alineado&&V(!1)},[]),eS=()=>h(!0),eP=e=>J.current?.irA(e),eE=()=>{let e=J.current?.anterior();null!=e&&eP(e)},e_="entrando"===e||"instalacion"===e||"volviendo"===e,eC="encuentro"===e,eH="regreso"===e,eA=(0,w.j)(),eF=r.P[x.estacion],eB="instalacion"===e&&x.alineado,ek=!b,e$="instalacion"===e?P[x.estacion]+(x.alineado?" El centro está vacío.":""):T,eL="integra"===I.estado&&"local-pendiente"===I.origen,eD=M.k[d],eI={"--pr-t-camara":eD.camara,"--pr-t-fundido":eD.fundido,"--pr-t-fundido-dur":eD.fundidoDur,"--pr-t-sust":eD.sust,"--pr-t-sust-dur":eD.sustDur,"--pr-t-barras":eD.barras,"--pr-t-barras-dur":eD.barrasDur},eO="integra"===I.estado?(0,a.jsx)("img",{ref:et,className:"pr-placa__marco",src:I.src,width:M.M.ancho,height:M.M.alto,alt:`${w.K.titulo}, ${w.K.artista}, ${w.K.fecha}. Reproducci\xf3n \xedntegra de la obra original, sin alteraciones.`,draggable:!1}):(0,a.jsxs)("svg",{ref:et,className:"pr-placa__marco pr-placa__vacia",width:M.M.ancho,height:M.M.alto,viewBox:`0 0 ${M.M.ancho} ${M.M.alto}`,role:"img","aria-label":"Lámina vacía: la reproducción de la obra no está disponible en esta edición",children:[(0,a.jsx)("rect",{x:"0.5",y:"0.5",width:M.M.ancho-1,height:M.M.alto-1,fill:"rgb(238 242 251 / 0.03)",stroke:"rgb(238 242 251 / 0.24)"}),(0,a.jsx)("text",{x:M.M.ancho/2,y:M.M.alto/2-10,textAnchor:"middle",fontSize:"34",fill:"#eef2fb",fontFamily:"Instrument Serif, Georgia, serif",children:"Reproducción no disponible"}),(0,a.jsx)("text",{x:M.M.ancho/2,y:M.M.alto/2+34,textAnchor:"middle",fontSize:"22",fill:"#b4bfd4",fontFamily:"system-ui, sans-serif",children:"en esta edición"})]});return(0,a.jsxs)("div",{className:`pr ${q.f.variable}`,"data-fase":e,"data-llegada":"encuentro"===e?i:"asentada","data-desde":s,"data-alt":d,"data-detener":p?"si":"no","data-corte":F?"si":"no","data-reducido":S?"si":"no","data-alineado":eB?"si":"no","data-opciones":G?"si":"no","data-est":x.cerca?x.estacion:"x","data-repro":"sin"===I.estado?"sin":I.origen,style:eI,children:[(0,a.jsxs)("main",{className:"pr-sala",inert:!eC&&("entrando"!==e||"sala"!==s)||void 0,onPointerDownCapture:eg,onKeyDownCapture:eg,onFocusCapture:eg,children:[(0,a.jsxs)("header",{className:"pr-sala__cab pr-cromo",children:[(0,a.jsx)("p",{className:"pr-ante",children:"MANIFESTO"}),eL&&(0,a.jsx)("p",{className:"pr-aviso pr-aviso--corto",role:"note",children:"Local · pendiente de autorización · no se publica"})]}),(0,a.jsxs)("div",{className:"pr-centro",children:[(0,a.jsxs)("figure",{className:"pr-lamina-fig",children:[(0,a.jsx)("div",{className:"pr-lamina","data-estado":I.estado,children:"integra"===I.estado?(0,a.jsx)("img",{className:"pr-lamina__img",src:I.src,width:M.M.ancho,height:M.M.alto,alt:`${w.K.titulo}, ${w.K.artista}, ${w.K.fecha}. Reproducci\xf3n \xedntegra de la obra original, sin alteraciones.`,draggable:!1}):(0,a.jsxs)("div",{className:"pr-lamina__vacia",role:"img","aria-label":"Lámina vacía: la reproducción de la obra no está disponible en esta edición",children:[(0,a.jsx)("p",{className:"pr-lamina__vacia-t",children:"Reproducción no disponible"}),(0,a.jsx)("p",{className:"pr-lamina__vacia-s",children:"La obra está protegida y MANIFESTO solo la muestra con autorización. Puedes verla en la ficha oficial."})]})}),(0,a.jsxs)("figcaption",{className:"pr-ficha",children:[(0,a.jsxs)("div",{className:"pr-ficha__cabeza pr-cromo",children:[(0,a.jsx)("h1",{className:"pr-ficha__titulo",children:(0,a.jsxs)("cite",{children:[B,k&&(0,a.jsxs)("span",{className:"pr-ficha__ed",children:[" ",k]})]})}),(0,a.jsxs)("p",{className:"pr-ficha__linea",children:[w.K.artista,", ",w.K.fecha]})]}),(0,a.jsxs)("div",{className:"pr-ficha__datos pr-cromo",children:[(0,a.jsxs)("p",{children:[w.K.tecnica," · ",w.K.medidas]}),(0,a.jsxs)("p",{children:[w.K.coleccion,". ",w.K.credito,". Cat. ",w.K.catalogo,"."]}),"integra"===I.estado&&(0,a.jsxs)("p",{children:[w.K.derechos,". ",I.credito]})]})]})]}),(0,a.jsxs)("div",{className:"pr-texto",children:[(0,a.jsxs)("p",{className:"pr-doc pr-cromo",children:[(0,a.jsx)("span",{className:"pr-rotulo",children:"Documentado"})," ",A]}),(0,a.jsx)("p",{className:"pr-narrativa pr-cromo",children:"Fragmentos de piedra suspendidos sobre el mar. En el centro, Dalí pintó a Gala como la Virgen. La instalación de MANIFESTO deja ese lugar vacío."}),(0,a.jsxs)("div",{className:"pr-invita pr-cromo",children:[(0,a.jsxs)("button",{type:"button",className:"pr-btn pr-btn--principal pr-btn--umbral",onClick:()=>ew("sala"),onPointerEnter:eS,onFocus:eS,onTouchStart:eS,disabled:!eC,children:[(0,a.jsx)("span",{className:"pr-umbral__t",children:"Cruzar el umbral"}),(0,a.jsx)("span",{className:"pr-umbral__s",children:"Recorrido interactivo en 3D"})]}),(0,a.jsx)("a",{className:"pr-enlace-secundario pr-cromo",href:"#explorar",children:"Explorar la obra"}),(0,a.jsxs)("a",{className:"pr-enlace-comprender pr-cromo",href:"#comprender",children:["Comprender la obra ",(0,a.jsx)("span",{className:"pr-solo-ancho",children:"— historia, símbolos y contexto"})]})]}),(0,a.jsxs)("p",{className:"pr-pista pr-interp pr-cromo",children:[(0,a.jsx)("span",{className:"pr-rotulo pr-rotulo--int",children:"Interpretación"})," Una instalación original de MANIFESTO, a tu ritmo. Puedes quedarte con la pintura."]}),(0,a.jsxs)("div",{className:"pr-fuentes pr-cromo",children:[(0,a.jsxs)("p",{className:"pr-fichas",children:[(0,a.jsx)("a",{href:w.m.catalogo.url,target:"_blank",rel:"noopener noreferrer",children:w.m.catalogo.nombre}),(0,a.jsx)("a",{href:w.m.museo.url,target:"_blank",rel:"noopener noreferrer",children:w.m.museo.nombre})]}),"sin"===eA.estado?(0,a.jsxs)("p",{className:"pr-derechos",children:[w.K.derechos,". Protegida por derechos de autor hasta el ",R.h.hasta," (",R.h.gestion,"); reproducirla requiere su autorización, que no consta en esta edición. Esta página es un proyecto editorial de divulgación e interpretación: la pintura original y la instalación de MANIFESTO que sigue son cosas distintas y se presentan por separado. MANIFESTO no está afiliado a la Fundació Gala-Salvador Dalí ni a VEGAP. Consultas o reclamaciones de derechos:"," ",(0,a.jsx)("a",{href:`mailto:${N}`,children:N})," · ",(0,a.jsx)(t.default,{href:"/aviso-legal",children:"Aviso legal"}),"."]}):"integra"===eA.estado&&"editorial-sin-licencia"===eA.origen?(0,a.jsxs)("p",{className:"pr-derechos",children:[w.K.derechos,". Protegida por derechos de autor hasta el ",R.h.hasta," (",R.h.gestion,"). No hay autorización de VEGAP ni de la Fundació Gala-Salvador Dalí: esta reproducción se publica por decisión editorial de MANIFESTO S.A.S., con finalidad divulgativa, y se retirará si lo pide el titular de los derechos. Este aviso no concede ni sustituye ninguna autorización. La pintura original y la instalación de MANIFESTO que sigue son cosas distintas y se presentan por separado. MANIFESTO no está afiliado a la Fundació Gala-Salvador Dalí ni a VEGAP. Consultas o reclamaciones de derechos:"," ",(0,a.jsx)("a",{href:`mailto:${N}`,children:N})," · ",(0,a.jsx)(t.default,{href:"/aviso-legal",children:"Aviso legal"}),"."]}):null]})]})]})]}),(0,a.jsxs)("section",{ref:eo,className:"pr-inst","aria-label":"Instalación: El retablo que espera",inert:"instalacion"!==e||void 0,children:[(0,a.jsx)("div",{className:"pr-inst__capa",ref:ea,onPointerDownCapture:()=>V(!1),children:f&&(0,a.jsx)(z,{activa:e_,reserva:es?ei:0,cavidad:W,onVista:eN,onGl:y,apiRef:J,sliderRef:Z},W||"std")}),(0,a.jsx)("div",{ref:el,className:"pr-inst__sonda","aria-hidden":"true"}),(0,a.jsx)("div",{className:"pr-vela pr-vela--borde","aria-hidden":"true"}),(0,a.jsx)("div",{className:"pr-vela pr-vela--total","aria-hidden":"true"}),(0,a.jsxs)("div",{className:"pr-hud",children:[(0,a.jsxs)("header",{className:"pr-hud__cabeza",children:[(0,a.jsx)("p",{className:"pr-ante",children:"MANIFESTO · Interpretación artística"}),(0,a.jsx)("h2",{className:"pr-hud__titulo",children:"El retablo que espera"}),(0,a.jsx)("p",{className:"pr-hud__narrativa",children:_[x.estacion]},x.estacion)]}),(0,a.jsx)("div",{className:"pr-hud__arriba",children:(0,a.jsxs)("button",{type:"button",className:"pr-btn pr-btn--sec pr-btn--salir",onClick:eM,children:["Salir",(0,a.jsx)("span",{className:"pr-sr",children:" a la pintura"})]})}),(0,a.jsxs)("nav",{className:"pr-mando","aria-label":"Recorrido de la cámara",children:[(0,a.jsx)("p",{className:"pr-hud__pista","aria-hidden":"true",children:"Arrastra, desplaza o pulsa › para avanzar"}),(0,a.jsxs)("div",{id:"pr-opciones",ref:Q,className:"pr-opciones",role:"group","aria-label":"Opciones del recorrido",hidden:!G,children:[(0,a.jsx)("div",{className:"pr-opciones__est",role:"group","aria-label":"Ir a una posición",children:r.P.map((e,o)=>(0,a.jsxs)("button",{type:"button",className:"pr-btn","aria-pressed":!x.libre&&x.cerca&&x.estacion===o,onClick:()=>eP(e.p),children:[(0,a.jsx)("span",{className:"pr-est__n","aria-hidden":"true",children:E[o]}),(0,a.jsx)("span",{className:"pr-est__t",children:e.nombre})]},e.id))}),(0,a.jsxs)("label",{className:"pr-deslizador",children:[(0,a.jsx)("span",{className:"pr-etiqueta",children:"Recorrido"}),(0,a.jsx)("input",{ref:Z,type:"range",min:0,max:1e3,step:1,defaultValue:0,onChange:e=>J.current?.fijar(Number(e.target.value)/1e3),"aria-label":"Recorrido","aria-valuetext":eF.nombre})]}),(0,a.jsxs)("div",{className:"pr-opciones__acc",children:[(0,a.jsx)("button",{type:"button",className:"pr-btn pr-btn--sec","aria-pressed":x.pausa,onClick:()=>J.current?.pausar(!x.pausa),children:x.pausa?"Reanudar":"Pausar"}),(0,a.jsx)("button",{type:"button",className:"pr-btn pr-btn--sec","aria-pressed":x.libre,onClick:()=>J.current?.alternarLibre(),children:"Explorar libremente"}),(0,a.jsx)("button",{type:"button",className:"pr-btn pr-btn--sec",onClick:()=>J.current?.reiniciar(),disabled:ek,children:"Reiniciar"}),(0,a.jsx)("button",{type:"button",className:"pr-btn pr-btn--sec","aria-pressed":"completa"===W,onClick:()=>K(e=>"completa"!==e&&"completa"),children:"completa"===W?"Arquitectura integral":"Arquitectura anterior"})]})]}),(0,a.jsxs)("div",{className:"pr-recorre",children:[(0,a.jsx)("button",{type:"button",className:"pr-btn pr-btn--flecha",onClick:eE,"aria-label":"Posición anterior",disabled:ek,children:"‹"}),(0,a.jsxs)("div",{className:"pr-indica",children:[(0,a.jsxs)("p",{className:"pr-indica__nombre",children:[(0,a.jsxs)("span",{className:"pr-sr",children:["Posición ",x.estacion+1," de ",r.P.length,". "]}),(0,a.jsx)("span",{className:"pr-indica__num","aria-hidden":"true",children:E[x.estacion]}),eF.nombre]}),(0,a.jsx)("span",{className:"pr-indica__tramos","aria-hidden":"true",children:r.P.map((e,o)=>(0,a.jsx)("i",{"data-estado":o===x.estacion?"actual":o<x.estacion?"pasada":"futura"},e.id))})]}),(0,a.jsx)("button",{type:"button",className:"pr-btn pr-btn--flecha",onClick:()=>{let e=J.current?.siguiente();null!=e&&eP(e)},"aria-label":"Posición siguiente",disabled:ek,children:"›"}),(0,a.jsxs)("button",{ref:ee,type:"button",className:"pr-btn pr-btn--opciones","aria-expanded":G,"aria-controls":"pr-opciones","aria-label":"Opciones del recorrido",onClick:()=>G?eR():V(!0),children:[(0,a.jsxs)("svg",{className:"pr-opc__ico",viewBox:"0 0 20 20",width:"20",height:"20","aria-hidden":"true",focusable:"false",children:[(0,a.jsx)("circle",{cx:"4",cy:"10",r:"1.7"}),(0,a.jsx)("circle",{cx:"10",cy:"10",r:"1.7"}),(0,a.jsx)("circle",{cx:"16",cy:"10",r:"1.7"})]}),(0,a.jsx)("span",{className:"pr-opc__t","aria-hidden":"true",children:"Opciones"})]})]})]}),(0,a.jsxs)("div",{className:"pr-revela","aria-hidden":!eB,children:[(0,a.jsx)("p",{className:"pr-revela__linea",children:"El centro está vacío."}),(0,a.jsxs)("div",{className:"pr-revela__acciones",children:[(0,a.jsx)("button",{type:"button",className:"pr-btn",onClick:eE,tabIndex:eB?0:-1,children:"‹ Atrás"}),(0,a.jsx)("button",{type:"button",className:"pr-btn pr-btn--principal",onClick:eM,tabIndex:eB?0:-1,children:"Volver a la pintura"})]})]})]})]}),(0,a.jsxs)("section",{className:"pr-regreso","aria-label":"La pintura, de vuelta",inert:!eH||void 0,children:[(0,a.jsx)("div",{className:"pr-ventana","aria-hidden":"true",style:{left:X.x,top:X.y,width:X.w,height:X.h}}),(0,a.jsxs)("div",{className:"pr-regreso__rejilla",children:[(0,a.jsx)("header",{className:"pr-barra pr-regreso__arriba",children:(0,a.jsxs)("p",{className:"pr-regreso__titulo",children:[(0,a.jsx)("cite",{children:B}),k&&(0,a.jsx)("span",{className:"pr-regreso__edicion",children:k}),(0,a.jsxs)("span",{className:"pr-regreso__autor",children:[w.K.artista,", ",w.K.fecha]})]})}),(0,a.jsx)("div",{className:"pr-regreso__ranura",children:(0,a.jsx)("figure",{className:"pr-placa",children:eO})}),(0,a.jsxs)("footer",{className:"pr-barra pr-regreso__abajo",children:[(0,a.jsx)("p",{className:"pr-regreso__cierre pr-barra",children:"El vacío que has recorrido ya no está vacío."}),(0,a.jsxs)("div",{className:"pr-acciones pr-acciones--quietas",children:[(0,a.jsx)("button",{ref:er,type:"button",className:"pr-btn pr-btn--quieto pr-btn--quieto-principal",onClick:()=>ew("reanuda"),disabled:!eH,children:(0,a.jsxs)("span",{children:["Volver al centro",(0,a.jsx)("span",{className:"pr-solo-ancho",children:" vacío"})]})}),(0,a.jsx)("button",{type:"button",className:"pr-btn pr-btn--quieto",onClick:()=>ew("reinicia"),disabled:!eH,children:"Recorrer de nuevo"}),(0,a.jsx)("button",{type:"button",className:"pr-btn pr-btn--quieto",disabled:!eH,onClick:()=>{D(!1),l("encuentro"),requestAnimationFrame(()=>{document.getElementById("explorar")?.scrollIntoView({behavior:"smooth"})})},children:"Explorar la obra"})]}),(0,a.jsxs)("details",{className:"pr-mas",open:L,onToggle:e=>D(e.currentTarget.open),children:[(0,a.jsx)("summary",{children:"Ficha e interpretación"}),(0,a.jsxs)("div",{className:"pr-mas__cuerpo",children:[(0,a.jsxs)("section",{className:"pr-mas__bloque","aria-labelledby":"pr-mas-doc",children:[(0,a.jsx)("h3",{id:"pr-mas-doc",className:"pr-rotulo",children:"Documentado"}),(0,a.jsx)("p",{className:"pr-doc",children:A}),(0,a.jsxs)("p",{className:"pr-doc pr-doc--datos",children:[w.K.tecnica," · ",w.K.medidas," · ",w.K.coleccion,". ",w.K.credito,". Cat. ",w.K.catalogo,"."]}),(0,a.jsxs)("p",{className:"pr-fichas",children:[(0,a.jsx)("a",{href:w.m.catalogo.url,target:"_blank",rel:"noopener noreferrer",children:w.m.catalogo.nombre}),(0,a.jsx)("a",{href:w.m.museo.url,target:"_blank",rel:"noopener noreferrer",children:w.m.museo.nombre})]}),"integra"===I.estado?(0,a.jsxs)("p",{className:"pr-derechos",children:[w.K.derechos,". ",I.credito]}):(0,a.jsxs)("p",{className:"pr-pista",children:["En esta edición la reproducción no está disponible (obra protegida hasta el ",R.h.hasta,","," ",R.h.gestion,"; no consta autorización): la ficha oficial permite verla. MANIFESTO no está afiliado a su titular. Esta versión no tiene el mismo efecto que una edición con la pintura. Consultas o reclamaciones de derechos: ",(0,a.jsx)(t.default,{href:"/aviso-legal",children:"aviso legal"}),"."]})]}),(0,a.jsxs)("section",{className:"pr-mas__bloque","aria-labelledby":"pr-mas-int",children:[(0,a.jsx)("h3",{id:"pr-mas-int",className:"pr-rotulo pr-rotulo--int",children:"Interpretación"}),(0,a.jsx)("p",{className:"pr-doc",children:"En el centro que has recorrido vacío, la pintura sitúa a la Virgen y al Niño, bajo la concha y el huevo. Que la instalación deje ese lugar vacío es una lectura de MANIFESTO."})]}),(0,a.jsx)("p",{className:"pr-pista",children:(0,a.jsx)("a",{className:"pr-enlace-comprender",href:"#comprender",children:"Comprender la obra — historia, símbolos y contexto"})}),eL&&(0,a.jsx)("p",{className:"pr-derechos",children:"Local · pendiente de autorización · no se publica"})]})]})]})]})]}),(0,a.jsx)("button",{type:"button",className:"pr-btn pr-omitir",onClick:eq,hidden:"entrando"!==e&&"volviendo"!==e,children:"Omitir transición"}),(0,a.jsx)("p",{className:"pr-estado",role:"status","aria-live":"polite",children:e$})]})}],93304)},24958,41768,13931,74179,82536,e=>{"use strict";var a=e.i(47167);let o=!0,t="madona-portlligat-1949-referencia.jpg",r=640,l="Reproducción de baja resolución (500 × 632 px), sin licencia de reproducción de la Fundació Gala-Salvador Dalí ni de VEGAP. Se publica por decisión editorial de MANIFESTO S.A.S. (25/11/2026), con finalidad educativa, y se retirará si lo pide el titular de los derechos. Este aviso no concede ni sustituye ninguna autorización.",i="1"===a.default.env.NEXT_PUBLIC_MADONA_REPRO_LOCAL,n=i?"/obras/madona-portlligat-1949-referencia.jpg":"",s="/manifesto-madonna-preview";function c(){if(o){let e=t.replace(/\.\w+$/,"");return{estado:"integra",origen:"editorial-sin-licencia",src:`${s}/img/${e}-${r}.webp`,credito:l}}return i?{estado:"integra",origen:"local-pendiente",src:`${s}${n}`,credito:"Reproducción de referencia local, pendiente de autorización. No se publica."}:{estado:"sin"}}e.s(["m",0,{catalogo:{nombre:"Ficha del catálogo razonado (Fundació Gala-Salvador Dalí)",url:"https://catalogues.salvador-dali.org/catalogues/es/heritageobject/333-bc25/"},museo:{nombre:"Ficha del Haggerty Museum of Art",url:"https://haggerty.zetcom.net/en/collection/item/943/"}},"K",0,{artista:"Salvador Dalí",titulo:"La Madona de Portlligat (primera versión)",fecha:"1949",tecnica:"Óleo sobre tela",medidas:"49,5 × 38,3 cm",coleccion:"Haggerty Museum of Art, Marquette University, Milwaukee",credito:"Donación de Mr. y Mrs. Ira Haupt",catalogo:"P 643",derechos:"© Salvador Dalí, Fundació Gala-Salvador Dalí, Figueres",proporcion:38.3/49.5},"j",0,c,"v",0,function(){let e=c();return"sin"===e.estado?Promise.resolve({estado:"sin"}):new Promise(a=>{let o=new Image;o.onload=()=>a(e),o.onerror=()=>a({estado:"sin"}),o.src=e.src})}],24958);let d={concha:9,huevo:9,cornisa:64/6,sup:100/7,inf:134/7.6,pedestal:190/8.4},u=87.4,p=(e,a)=>e/100*.92*a,m=(e,a)=>u+(.5-e/100)*.92*a,f=(e,a)=>0-e-a/2,h=-5.25,x=5.25,v=+d.cornisa,b=+d.sup,y=+d.inf;function g(e,a,o){let t=(a+o)/a,{x0:r,x1:l,y0:i,y1:n}=e;l<=0?l*=t:r>=0&&(r*=t);let s=50-i,c=50-n;return s<0&&(i=50-s*t),c>0&&(n=50-c*t),{x0:r,x1:l,y0:i,y1:n}}let j=g({x0:-24,x1:-4,y0:9,y1:29},64,v),z=g({x0:-24,x1:-10.2,y0:36.7,y1:56.5},100,b),w=g({x0:-23.8,x1:-13.5,y0:55.4,y1:79.2},134,y),M=p(j.x1-j.x0,64)/2,q={hx:M,hy:p(j.y1-j.y0,64)/2,hz:v/2,rb:.012*d.cornisa,rn:.6*M,rp:.96*M,marco:.2*M,marcoInt:.126*M,prof:.14*d.cornisa};function R(e,a,o,t){let r=p(e.x1-e.x0,a)/2;return{hx:r,hy:p(e.y1-e.y0,a)/2,hz:o/2,pared:.23*r,fondo:.12*t,rb:.012*t}}let N=R(z,100,b,d.sup),S=R(w,134,y,d.inf),P=.8*d.pedestal,E=(.5-.84)*.92*(190+P),_=-87.4,C={hw:p(68,190)/2,h:E-_,hz:P/2,s:d.pedestal,zocalo:[.2,1,1],rollo:[.13,.93,.93],friso:[.29,.915,.85],moldura:[.13,.965,.95],tapa:[.25,.985,1]},H=p(x-h,36)/2,A={r:H,hb:.55*H,incl:50*Math.PI/180,nervios:13,grosor:.012*d.concha,onda:.006*d.concha,feston:.01*d.concha,margen:.01*d.concha},F=p(3,41.4)/2,B={rx:.72*F,ry:F},k=[0,m(2.6,36),-36],$=[0,m(15.1,41.4),-41.4],L=[k[0],k[1]-A.hb*Math.cos(A.incl),k[2]-A.hb*Math.sin(A.incl)],D={a:[0,B.ry,0],b:[L[0]-$[0],L[1]-$[1],L[2]-$[2]],r:.0035*d.concha},I=e=>{let a=Math.cos(A.incl),o=Math.sin(A.incl);return[e[0],e[1]*a-e[2]*o,e[1]*o+e[2]*a]},O=e=>{let a=[1/0,1/0,1/0],o=[-1/0,-1/0,-1/0];for(let t of e)for(let e=0;e<3;e++)a[e]=Math.min(a[e],t[e]),o[e]=Math.max(o[e],t[e]);return{min:a,max:o}},T=(e,a,o,t)=>({min:[-e-t,-a-t,-o-t],max:[e+t,a+t,o+t]}),U=function(){let e=A.onda+A.feston+.006*d.concha,a=[[0,-A.hb-e,0]];for(let o of[0,-.45,-.8]){let t=Math.sqrt(Math.max(0,1-o*o)),r=A.r*t+e,l=A.hb*o-(0===o?-e:e);for(let e=0;e<16;e++){let o=e/16*2*Math.PI;a.push([r*Math.cos(o),l,r*Math.sin(o)])}}return a.map(I)}(),G=(()=>{let e=B.rx+.01*d.huevo,a=B.ry+.01*d.huevo,o=[];for(let t of[-e,e])for(let r of[-a,a])for(let a of[-e,e])o.push([t,r,a]);let t=.01*d.huevo;return o.push([D.b[0]-t,D.b[1],D.b[2]],[D.b[0]+t,D.b[1]+t,D.b[2]+t]),o})(),V=(e,a,o,t)=>{let[r,l]=[(e.x0+e.x1)/2,(e.y0+e.y1)/2];return[t*p(Math.abs(r),a),m(l,a),f(a,o)]},X=[0,u+(E+_)/2,f(190,2*C.hz)],Y=T(q.hx,q.hy,q.hz,.02*d.cornisa),W=T(N.hx,N.hy,N.hz,.02*d.sup),K=T(S.hx,S.hy,S.hz,.02*d.inf),J=[{id:0,nombre:"concha",centro:k,fase:0,peso:.1,esc:2*H,sonda:[0,0,0],caja:O(U),puntos:U},{id:1,nombre:"huevo",centro:$,fase:0,peso:.1,esc:2*H,sonda:[0,0,0],caja:O(G),puntos:G},{id:2,nombre:"cornisa izquierda",centro:V(j,64,v,-1),fase:3,peso:.4,esc:2*q.hx,sonda:[-q.hx+.05*d.cornisa,q.hy-.05*d.cornisa,0],caja:Y},{id:3,nombre:"cornisa derecha",centro:V(j,64,v,1),fase:4.5,peso:.4,esc:2*q.hx,sonda:[q.hx-.05*d.cornisa,q.hy-.05*d.cornisa,0],caja:Y},{id:4,nombre:"bloque superior izquierdo",centro:V(z,100,b,-1),fase:6,peso:.7,esc:2*N.hx,sonda:[0,0,0],caja:W},{id:5,nombre:"bloque superior derecho",centro:V(z,100,b,1),fase:7.5,peso:.7,esc:2*N.hx,sonda:[0,0,0],caja:W},{id:6,nombre:"bloque inferior izquierdo",centro:V(w,134,y,-1),fase:8.2,peso:.8,esc:2*S.hx,sonda:[0,0,0],caja:K},{id:7,nombre:"bloque inferior derecho",centro:V(w,134,y,1),fase:9.4,peso:.8,esc:2*S.hx,sonda:[0,0,0],caja:K},{id:8,nombre:"pedestal",centro:X,fase:9,peso:.98,esc:2*C.hw,sonda:[0,0,0],caja:T(C.hw,C.h/2,C.hz,.04*d.pedestal)}],Z=(e,a)=>[e[0]-a[0],e[1]-a[1],e[2]-a[2]],Q=(e,a)=>[e[0]+a[0],e[1]+a[1],e[2]+a[2]],ee=(e,a)=>e[0]*a[0]+e[1]*a[1]+e[2]*a[2],ea=(e,a)=>[e[1]*a[2]-e[2]*a[1],e[2]*a[0]-e[0]*a[2],e[0]*a[1]-e[1]*a[0]],eo=e=>{let a=Math.hypot(e[0],e[1],e[2]);return[e[0]/a,e[1]/a,e[2]/a]},et={amp:1.6*F,w:.85},er=e=>(1-.85*e.peso)*e.esc*.05;function el(e,a){return[Math.sin(e*et.w+.7)*et.amp*a,0,Math.sin(e*et.w*.5+2.1)*et.amp*.35*a]}let ei=e=>{let a=er(e),o=1===e.id?et.amp:0;return[a+o,1.4*a,.8*a+.35*o]},en=(()=>{let e=[1/0,1/0,1/0],a=[-1/0,-1/0,-1/0];for(let o of J){let t=ei(o);for(let r=0;r<3;r++)e[r]=Math.min(e[r],o.centro[r]+o.caja.min[r]-t[r]-3),a[r]=Math.max(a[r],o.centro[r]+o.caja.max[r]+t[r]+3)}return{min:e,max:a}})(),es={pos:[0,m(56,134),-122],radio:92};function ec(e,a){let o=eo(Z(a,e)),t=eo(ea(o,[0,1,0])),r=ea(t,o);return{cw:o,cu:t,cv:r}}function ed(e,a,o,t){let r=Z(e,a),l=ee(r,o.cw);return l<.05?null:[ee(r,o.cu)/l*t,ee(r,o.cv)/l*t]}let eu=[0,u,0],ep=[0,u,-110],em=[{id:"I",p:0,pos:[-84,26,-44],mira:[4,69,-150],foco:1},{id:"flanco",p:.14,pos:[-70,48,-40],mira:[2,78,-150],foco:1},{id:"umbral",p:.28,pos:[-52,80,-32],mira:[5,80,-150],foco:1},{id:"II",p:.5,pos:[-36,88,-58],mira:[6,74,-155],foco:1.05},{id:"cruce",p:.66,pos:[-8,86,-46],mira:[0,84,-160],foco:1},{id:"retroceso-1",p:.78,pos:[0,86.5,-28],mira:[0,94,-150],foco:1},{id:"retroceso-2",p:.89,pos:[0,87,-12],mira:[0,91,-125],foco:1},{id:"III",p:1,pos:eu,mira:ep,foco:1}];function ef(e,a){let o=em.length-1;return e<=0||e>=o?0:(a(em[e+1])-a(em[e-1]))/(em[e+1].p-em[e-1].p)}function eh(e){let a=em.length-1,o=Math.min(1,Math.max(0,e)),t=0;for(;t<a-1&&o>em[t+1].p;)t++;let r=e=>{var a;let r,l,i,n,s,c;return r=em[a=t],i=(l=em[a+1]).p-r.p,(2*(c=(s=(n=(o-r.p)/i)*n)*n)-3*s+1)*e(r)+(c-2*s+n)*i*ef(a,e)+(-2*c+3*s)*e(l)+(c-s)*i*ef(a+1,e)};return{pos:[r(e=>e.pos[0]),r(e=>e.pos[1]),r(e=>e.pos[2])],mira:[r(e=>e.mira[0]),r(e=>e.mira[1]),r(e=>e.mira[2])],foco:r(e=>e.foco)}}let ex=null,ev=e=>{if(e.puntos)return e.puntos;let{min:a,max:o}=e.caja,t=[];for(let e of[a[0],o[0]])for(let r of[a[1],o[1]])for(let l of[a[2],o[2]])t.push([e,r,l]);return t},eb=J.map(ev),ey=J.map(e=>{let a=ed(Q(e.centro,e.sonda),eu,ec(eu,ep),1);if(!a)throw Error(`Sonda ${e.nombre} detr\xe1s de la c\xe1mara alineada`);return a}),eg=(()=>{let e=0,a=-1/0,o=1/0;for(let t of J){let r=ei(t);for(let l of ev(t))for(let i of[-1,1])for(let n of[-1,1])for(let s of[-1,1]){let c=ed(Q(Q(t.centro,l),[r[0]*i,r[1]*n,r[2]*s]),eu,ec(eu,ep),1);if(!c)throw Error(`Caja ${t.nombre} detr\xe1s de la c\xe1mara alineada`);e=Math.max(e,Math.abs(c[0])),a=Math.max(a,c[1]),o=Math.min(o,c[1])}}return{ex:e,ytop:a,ybot:o}})(),ej=Math.hypot(2*eg.ex,eg.ytop-eg.ybot);function ez(e){return Math.min(.45/Math.max(Math.abs(eg.ytop),Math.abs(eg.ybot)),.5*e*.92/eg.ex)}function ew(e,a){let o=eM(.5,1.3,a);return ez(a)*(1+(e.foco-1)*(-.45+1.45*o))}({...eg,diag:ej});let eM=(e,a,o)=>{let t=Math.min(1,Math.max(0,(o-e)/(a-e)));return t*t*(3-2*t)};e.s(["L",0,S,"W",0,N,"h",0,en,"y",0,A,"X",0,q,"V",0,d,"P",0,[{id:"inmenso",nombre:"La aparición lejana",p:0},{id:"aproximacion",nombre:"Entre los fragmentos",p:.5},{id:"ausencia",nombre:"La revelación",p:1}],"v",0,J,"N",0,D,"b",0,B,"Y",0,.92,"J",0,es,"g",0,C,"p",0,{elevacion:-.026},"j",0,ec,"$",0,function(e,a,o=new Float32Array(3*J.length)){return J.forEach((t,r)=>{let l,i=(l=er(t)*a,[Math.sin(.3*e+t.fase)*l,Math.sin(.22*e+1.7*t.fase)*l*1.4,Math.sin(.26*e+2.3*t.fase)*l*.8]);1===t.id&&(i=Q(i,el(e,a))),o[3*r]=t.centro[0]+i[0],o[3*r+1]=t.centro[1]+i[1],o[3*r+2]=t.centro[2]+i[2]}),o},"R",0,function(e,a){var o;let t=ec(e.pos,e.mira),r=ew(e,a),l=[],i=[],n=[];J.forEach((o,s)=>{let c=ed(Q(o.centro,o.sonda),e.pos,t,1);i.push(c?[c[0]*r,c[1]*r]:null),l.push(c?Math.hypot(c[0]-ey[s][0],c[1]-ey[s][1])/ej:1/0);let d=!0;for(let l of eb[s]){let i=ed(Q(o.centro,l),e.pos,t,r);if(!i||Math.abs(i[0])>a/2||Math.abs(i[1])>.5){d=!1;break}}n.push(d)});let s=Math.max(...l),c=n.every(Boolean),d=s<=.012,u=d?1:Math.min(.99,1-eM(.012,.15,s)),p=d?1:Math.min(.999,1-eM(0,1,Math.min(1,Math.hypot((o=e).pos[0]-eu[0],o.pos[1]-eu[1],o.pos[2]-eu[2])/62+Math.acos(Math.min(1,Math.max(-1,ee(eo(Z(o.mira,o.pos)),eo(Z(ep,eu))))))/.55)));return{error:s,errorPorFragmento:l,visibles:n,todosVisibles:c,alineado:d,prox:u,revelacion:p,sondas:i}},"Q",0,ew,"O",0,ez,"d",0,function(e,a){let o=el(e,a);return[D.b[0]-o[0],D.b[1]-o[1],D.b[2]-o[2]]},"D",0,e=>e>=1?0:1-eM(.08,.94,e),"E",0,eh,"Z",0,function(e,a,o){let t,r=eh(e),l={pos:(t=e=>{let t=Z(e,ep),r=Math.cos(-o),l=Math.sin(-o),i=t[1]*r-t[2]*l,n=t[1]*l+t[2]*r,s=Math.cos(a),c=Math.sin(a);return Q([t[0]*s+n*c,i,-t[0]*c+n*s],ep)})(r.pos),mira:t(r.mira),foco:r.foco};return{pos:function(e){ex??=J.map(e=>({c:[0,1,2].map(a=>e.centro[a]+(e.caja.min[a]+e.caja.max[a])/2),h:[0,1,2].map(a=>(e.caja.max[a]-e.caja.min[a])/2+6)}));let a=[e[0],e[1],e[2]];for(let e=0;e<3;e++){for(let e of ex){let o=[a[0]-e.c[0],a[1]-e.c[1],a[2]-e.c[2]],t=Math.max(Math.abs(o[0])/e.h[0],Math.abs(o[1])/e.h[1],Math.abs(o[2])/e.h[2]);if(!(t>=1)){if(t<1e-9){a[2]=e.c[2]+e.h[2];continue}a[0]=e.c[0]+o[0]/t,a[1]=e.c[1]+o[1]/t,a[2]=e.c[2]+o[2]/t}}a[1]<12&&(a[1]=12)}return a}(l.pos),mira:l.mira,foco:l.foco}},"F",0,ev],41768);let eq={ancho:768,alto:986,ejeX:397.5,yArriba:65,hComp:840},eR={a:{camara:1100,fundido:0,fundidoDur:0,sust:1500,sustDur:1100,barras:3200,barrasDur:800,total:4300},a1:{camara:1e3,fundido:1300,fundidoDur:0,sust:1300,sustDur:0,barras:2100,barrasDur:700,total:2900},a2:{camara:1e3,fundido:1300,fundidoDur:350,sust:1800,sustDur:0,barras:2600,barrasDur:700,total:3400},r1:{camara:1e3,fundido:1300,fundidoDur:200,sust:1500,sustDur:0,barras:2100,barrasDur:600,total:2800},r2:{camara:1e3,fundido:1200,fundidoDur:300,sust:1500,sustDur:0,barras:2200,barrasDur:600,total:2900}};e.s(["z",0,1900,"M",0,eq,"k",0,eR,"g",0,"r1","i",0,function(e,a){let o=eR[a];return[{t:0,zoom:1,sx:0,sy:0},{t:o.camara,...e},{t:o.sust,...e}]},"I",0,function(e){return[{t:0,...e},{t:700,...e},{t:1800,zoom:1,sx:0,sy:0}]},"J",0,function(e,a,o){let t=e.width/eq.ancho,r=e.left+eq.ejeX*t,l=e.top+(eq.yArriba+eq.hComp/2)*t,i=ez(a/o);return{zoom:eq.hComp*t/(.92*i*o),sx:(r-a/2)/o,sy:(o/2-l)/o}}],13931);var eN=e.i(13958);let eS={className:eN.default.className,style:{fontFamily:"'Cormorant Garamond', 'Cormorant Garamond Fallback'"}};null!=eN.default.variable&&(eS.variable=eN.default.variable),e.s([],74179),e.s(["f",0,eS],82536)}]);