(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,76366,e=>{"use strict";e.i(47167);var r=e.i(43476),a=e.i(71645),t=e.i(59039);let o="/manifesto-madonna-preview",n=t.m.texto.split(/(?<=\.)\s+/),s=n[n.length-1],i=n.slice(0,-1).join(" ");e.s(["Cierre",0,function(){let e=(0,a.useRef)(null);(0,a.useEffect)(()=>{let r=e.current;if(!r)return;let a=r.querySelectorAll("[data-reveal]");if(!a.length)return;let t=new IntersectionObserver(e=>{for(let r of e)r.isIntersecting&&(r.target.dataset.visible="",t.unobserve(r.target))},{threshold:.35});return a.forEach(e=>t.observe(e)),()=>t.disconnect()},[]);let n=t.F.anchos.map(e=>`${o}${t.F.base}-${e}.webp ${e}w`).join(", ");return(0,r.jsxs)("section",{ref:e,className:"co-cierre","aria-labelledby":"co-cierre-t",children:[(0,r.jsx)("div",{className:"co-cierre__monumento","data-reveal":!0,children:(0,r.jsx)("img",{src:`${o}${t.F.base}-1200.webp`,srcSet:n,sizes:"(min-width: 64rem) 34vw, 78vw",width:t.F.width,height:t.F.height,alt:t.F.alt,loading:"lazy",decoding:"async"})}),(0,r.jsxs)("div",{className:"co-cierre__epilogo","data-reveal":!0,children:[(0,r.jsx)("p",{className:"co-kicker","aria-hidden":"true",children:"Acto IV"}),(0,r.jsx)("h2",{id:"co-cierre-t",className:"co-cierre__h",children:t.m.titulo}),(0,r.jsx)("p",{className:"co-cierre__texto",children:i}),(0,r.jsx)("p",{className:"co-cierre__remate",children:s})]})]})}])},99051,e=>{"use strict";var r=e.i(43476),a=e.i(71645);let t=2*Math.PI,o=Math.PI/180;function n(e,r){return[e[0]+r[0],e[1]+r[1],e[2]+r[2]]}function s(e,r){return[e[0]-r[0],e[1]-r[1],e[2]-r[2]]}function i(e,r){return[e[0]*r,e[1]*r,e[2]*r]}function c(e,r){return e[0]*r[0]+e[1]*r[1]+e[2]*r[2]}function l(e,r){return[e[1]*r[2]-e[2]*r[1],e[2]*r[0]-e[0]*r[2],e[0]*r[1]-e[1]*r[0]]}function u(e){let r=Math.sqrt(c(e,e));return r>1e-6?[e[0]/r,e[1]/r,e[2]/r]:[0,1,0]}function d(e){return(43758.5453*Math.sin(12.9898*e)%1+1)%1}let m=[{frec:3,fase:0,a:.062,r:.052,sem:1.3,start:0,len:1,espinas:8,nudos:[.9,2.7,4.6]},{frec:3,fase:2.09,a:.064,r:.047,sem:2.9,start:0,len:1,espinas:9,nudos:[1.6,3.8,5.5]},{frec:3,fase:4.19,a:.06,r:.05,sem:4.1,start:0,len:1,espinas:8,nudos:[.3,3.2,5]},{frec:5,fase:.9,a:.1,r:.026,sem:5.7,start:0,len:1,espinas:7,nudos:[2.1,4.2]},{frec:-4,fase:2.2,a:.105,r:.024,sem:7.2,start:0,len:1,espinas:7,nudos:[1,5.2]},{frec:2,fase:.4,a:.16,r:.022,sem:8.8,start:.5,len:.9,espinas:5,nudos:[]},{frec:2,fase:3.1,a:.19,r:.02,sem:9.9,start:3.4,len:1,espinas:5,nudos:[]},{frec:1,fase:5,a:.15,r:.02,sem:11.3,start:5,len:.8,espinas:4,nudos:[]}];function p(e){let r=.56*(1+.075*Math.sin(2*e+.6)+.045*Math.sin(3*e+2.1)+.02*Math.sin(5*e+1));return[r*Math.cos(e),.075*Math.sin(2*e+.3)+.04*Math.sin(3*e+1.7),.9*r*Math.sin(e)]}function h(e){let r=p(e),a=u(s(p(e+8e-4),p(e-8e-4))),t=u(l([0,1,0],a));0>c(t,[r[0],0,r[2]])&&(t=i(t,-1));let o=u(l(a,t));return{P:r,T:a,Nr:t,B:o}}function f(e,r,a){let t=r.frec*e+r.fase+.55*Math.sin(2*e+r.sem),o=r.a*(.62+.38*(.5+.5*Math.sin(3*e+1.7*r.sem)));return n(a.P,n(i(a.Nr,Math.cos(t)*o),i(a.B,Math.sin(t)*o)))}let v=`#version 300 es
precision highp float;
in vec3 aPos;
in vec3 aNrm;
in vec3 aCen;
in vec3 aMeta;
in vec2 aUv;

uniform mat4 uMVP;
uniform float uPresion;
uniform float uTime;
uniform float uYaw;

out vec3 vPos;
out vec3 vNrm;
out vec3 vMeta;
out vec2 vUv;

void main(){
  float pr = uPresion;
  vec3 n = aNrm;

  // Se comprime solo el eje de cada rama; su grosor se conserva (y crece un poco)
  vec3 c = aCen;
  float th = atan(c.z, c.x);
  vec2 dir = c.xz / max(length(c.xz), 0.0001);

  float buck = pr * (0.055 * sin(3.0 * th + 1.0) + 0.03 * sin(5.0 * th + 2.0) + 0.02 * sin(2.0 * th));
  c.xz += dir * buck;

  float sw = pr * 0.3 * sin(2.0 * th + 0.8);
  float cs = cos(sw), sn = sin(sw);
  c.xz = vec2(cs * c.x - sn * c.z, sn * c.x + cs * c.z);

  c.xz *= vec2(mix(1.0, 0.52, pr), mix(1.0, 0.74, pr));
  c.y = c.y * mix(1.0, 1.25, pr) + pr * (0.05 * sin(2.0 * th + 0.5) - 0.02);

  float tt = aMeta.y;
  if (tt > 0.0) {
    vec2 toC = -normalize(c.xz + vec2(0.0001));
    c.xz += toC * pr * 0.09 * tt;
    c.y -= pr * 0.05 * tt;
  }

  vec3 p = c + (aPos - aCen) * mix(1.0, 1.12, pr);


  float cy = cos(uYaw), sy2 = sin(uYaw);
  p.xz = vec2(cy * p.x + sy2 * p.z, -sy2 * p.x + cy * p.z);
  n.xz = vec2(cy * n.x + sy2 * n.z, -sy2 * n.x + cy * n.z);

  vPos = p;
  vNrm = n;
  vMeta = aMeta;
  vUv = aUv;
  gl_Position = uMVP * vec4(p, 1.0);
}`,x=`#version 300 es
precision highp float;

in vec3 vPos;
in vec3 vNrm;
in vec3 vMeta;
in vec2 vUv;

uniform vec3 uCam;
uniform float uPresion;
uniform float uAtm;

out vec4 fragColor;

float hash13(vec3 p){
  p = fract(p * 0.1031);
  p += dot(p, p.yzx + 33.33);
  return fract((p.x + p.y) * p.z);
}

float vnoise(vec3 p){
  vec3 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(mix(hash13(i), hash13(i + vec3(1,0,0)), f.x), mix(hash13(i + vec3(0,1,0)), hash13(i + vec3(1,1,0)), f.x), f.y),
    mix(mix(hash13(i + vec3(0,0,1)), hash13(i + vec3(1,0,1)), f.x), mix(hash13(i + vec3(0,1,1)), hash13(i + vec3(1,1,1)), f.x), f.y),
    f.z);
}

vec3 embed(vec2 uv, float seed){
  float k = 1.4 + 1.0 * cos(uv.y);
  return vec3(k * cos(uv.x), k * sin(uv.x), 1.0 * sin(uv.y)) + seed * 17.0;
}

void main(){
  float pr = uPresion;
  vec3 N = normalize(vNrm);
  vec3 V = normalize(uCam - vPos);
  float isThorn = step(0.001, vMeta.y);
  float tt = clamp((vMeta.y - 0.05) / 0.95, 0.0, 1.0);

  vec3 q = embed(vUv, vMeta.z);
  float h = 0.55 * vnoise(q) + 0.3 * vnoise(q * 2.7) + 0.15 * vnoise(q * 7.3);
  float c = abs(vnoise(q * 4.1 + 3.3) - 0.5);
  float crack = 1.0 - smoothstep(0.0, 0.035 + 0.03 * pr, c);

  vec3 dpdx = dFdx(vPos), dpdy = dFdy(vPos);
  vec3 r1 = cross(dpdy, N), r2 = cross(N, dpdx);
  float det = dot(dpdx, r1);
  vec3 grad = sign(det) * (dFdx(h) * r1 + dFdy(h) * r2);
  N = normalize(abs(det) * N - 0.0045 * grad);

  vec3 cDark = vec3(0.05, 0.032, 0.02);
  vec3 cMid  = vec3(0.2, 0.135, 0.08);
  vec3 cPale = vec3(0.4, 0.31, 0.22);
  vec3 body = mix(cDark, cMid, smoothstep(0.25, 0.65, h));
  body = mix(body, cPale, smoothstep(0.62, 0.85, h) * 0.55);
  body = mix(body, vec3(dot(body, vec3(0.33))) * vec3(1.0, 0.97, 0.92), 0.45);
  body *= 1.0 - 0.8 * crack;

  vec3 thornCol = mix(body * vec3(0.62, 0.55, 0.5), vec3(0.46, 0.34, 0.21) * (0.7 + 0.5 * h), smoothstep(0.25, 0.95, tt));
  body = mix(body, thornCol, isThorn);

  vec3 L1 = normalize(vec3(-0.55, 0.8, 0.5));
  vec3 L2 = normalize(vec3(0.75, 0.25, -0.7));
  vec3 L3 = normalize(vec3(0.5, -0.4, 0.6));
  vec3 key = vec3(1.0, 0.76, 0.5) * 1.25 * (1.0 - 0.1 * uAtm);
  vec3 rimL = vec3(0.9, 0.5, 0.24) * 0.9;
  vec3 fill = vec3(0.18, 0.2, 0.28) * 0.25;

  float ao = vMeta.x;
  float d1 = max(dot(N, L1), 0.0);
  float d2 = max(dot(N, L2), 0.0);
  float d3 = max(dot(N, L3), 0.0);

  vec3 col = body * (vec3(0.035, 0.027, 0.02) * ao + key * d1 * ao + rimL * d2 * ao * 0.8 + fill * d3);

  vec3 H = normalize(L1 + V);
  col += pow(max(dot(N, H), 0.0), 22.0) * 0.12 * (0.4 + h) * key * ao;
  col += pow(1.0 - max(dot(N, V), 0.0), 3.0) * 0.18 * vec3(0.9, 0.55, 0.28) * ao;

  col *= 1.0 - 0.08 * uAtm;
  col = mix(col, col * vec3(1.1, 0.8, 0.7), uAtm * 0.3);

  col = (col * (2.51 * col + 0.03)) / (col * (2.43 * col + 0.59) + 0.14);
  col = pow(max(col, vec3(0.0)), vec3(1.0 / 2.2));
  fragColor = vec4(col, 1.0);
}`,b=`#version 300 es
precision highp float;
out vec2 vUv;
void main(){
  vec2 p = vec2(float((gl_VertexID << 1) & 2), float(gl_VertexID & 2));
  vUv = p;
  gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0);
}`,g=`#version 300 es
precision highp float;
in vec2 vUv;
uniform float uAspect;
uniform float uPresion;
out vec4 fragColor;
void main(){
  float pr = uPresion;
  vec2 q = vUv * 2.0 - 1.0;
  q.x *= uAspect * 0.75;
  float r = length(q * vec2(0.9, 1.0));
  vec3 base = vec3(0.03, 0.024, 0.017);
  vec3 warm = mix(vec3(0.17, 0.1, 0.045), vec3(0.2, 0.06, 0.03), pr * 0.5);
  float halo = exp(-r * r * 2.2);
  vec3 col = base + warm * halo * (0.6 - 0.2 * pr);
  float d = fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453);
  col += (d - 0.5) / 255.0;
  fragColor = vec4(col, 1.0);
}`;function y(e,r,a){let t=e.createShader(r);if(!t)throw Error("createShader null");if(e.shaderSource(t,a),e.compileShader(t),!e.getShaderParameter(t,e.COMPILE_STATUS)){let r=e.getShaderInfoLog(t)??"";throw e.deleteShader(t),Error(`Shader: ${r}`)}return t}function _(e,r,a){let t,o;try{t=y(e,e.VERTEX_SHADER,r),o=y(e,e.FRAGMENT_SHADER,a)}catch(e){return console.error(e),null}let n=e.createProgram();return n?(e.attachShader(n,t),e.attachShader(n,o),e.linkProgram(n),e.deleteShader(t),e.deleteShader(o),e.getProgramParameter(n,e.LINK_STATUS))?n:(console.error(e.getProgramInfoLog(n)),e.deleteProgram(n),null):null}function w(e){if(e.destruido)return;let{gl:r,prog:a,progBg:t,vao:o}=e,n=e.reducido?e.presion:e.presionVis,s=e.reducido?0:(performance.now()-e.t0)*.001,i=n*n*(3-2*n),c=1-Math.min(1,Math.max(0,(n-.35)/.4)),l=.28+(e.reducido?0:.3*Math.sin(.22*s)*c);r.disable(r.DEPTH_TEST),r.disable(r.CULL_FACE),r.useProgram(t),r.uniform1f(e.ub.uAspect,e.aspect),r.uniform1f(e.ub.uPresion,i),r.drawArrays(r.TRIANGLES,0,3),r.clear(r.DEPTH_BUFFER_BIT),r.enable(r.DEPTH_TEST),r.useProgram(a),r.bindVertexArray(o),r.uniformMatrix4fv(e.u.uMVP,!1,function(e,r){let a=new Float32Array(16);for(let t=0;t<4;t++)for(let o=0;o<4;o++){let n=0;for(let a=0;a<4;a++)n+=e[t+4*a]*r[a+4*o];a[t+4*o]=n}return a}(e.proj,e.view)),r.uniform1f(e.u.uPresion,n),r.uniform1f(e.u.uAtm,i),r.uniform3fv(e.u.uCam,e.camPos),r.uniform1f(e.u.uTime,s),r.uniform1f(e.u.uYaw,l),r.drawElements(r.TRIANGLES,e.numIdx,e.is32?r.UNSIGNED_INT:r.UNSIGNED_SHORT,0),r.bindVertexArray(null)}let M=1e3/30;function N(e){let r=e*e*(3-2*e);return{vignette:.15+.3*r,glow:.3+.5*r}}e.s(["CoronaPresion",0,function(){let e=(0,a.useRef)(null),p=(0,a.useRef)(null),y=(0,a.useRef)(null),A=(0,a.useRef)(null),P=(0,a.useRef)(!1),j=(0,a.useRef)(0),F=(0,a.useRef)(0),C=(0,a.useRef)(null),E=(0,a.useRef)(!1),L=(0,a.useRef)(!1),R=(0,a.useRef)(0),S=(0,a.useRef)(0),[k,z]=(0,a.useState)(0),[I,T]=(0,a.useState)(!1),[U,V]=(0,a.useState)(!1),q=(0,a.useCallback)(()=>window.innerWidth<640||(navigator.hardwareConcurrency??4)<=2?1.25:1.5,[]),$=(0,a.useCallback)(r=>{let a=e.current;if(!a)return;a.style.setProperty("--co-presion",String(r));let t=N(r);a.style.setProperty("--co-vignette-o",String(t.vignette)),a.style.setProperty("--co-glow-o",String(t.glow))},[]);(0,a.useEffect)(()=>{let e=y.current;if(!e)return;let r=function(e){let r=e.getContext("webgl2",{alpha:!1,antialias:!0,powerPreference:"default"});if(!r)return null;let a=_(r,v,x),o=_(r,b,g);if(!a||!o)return null;let p=function(){let e=[],r=[],a=[],o=[],p=[];function v(t,n,s,i,c,l,u){return e.push(t[0],t[1],t[2]),r.push(n[0],n[1],n[2]),a.push(s,i,c),o.push(l,u),e.length/3-1}function x(r,a,o,d,m,h,f,x){let b=u(s(o,i(a,c(o,a)))),g=e.length/3;for(let e=0;e<=6;e++){let o=e/6,s=n(n(r,i(a,d*o)),i(b,.3*d*o*o)),c=u(n(i(a,d),i(b,.6*d*o))),p=.9>Math.abs(c[1])?[0,1,0]:[1,0,0],g=u(l(c,p)),y=l(c,g),_=m*Math.pow(1-o,.9)+h*o;for(let e=0;e<6;e++){let r=e/6*t,a=n(i(g,Math.cos(r)),i(y,Math.sin(r)));v(n(s,i(a,_)),s,.5+.5*o,.05+.95*o,f,x+.02*o,r)}}for(let e=0;e<6;e++){let r=g+6*e,a=r+6;for(let e=0;e<6;e++){let t=(e+1)%6;p.push(r+e,r+t,a+e,a+e,r+t,a+t)}}}for(let r of m){let a=d(r.sem),o=e.length/3,m=[];for(let e=0;e<=150;e++){let d=r.start+r.len*t*(e/150),x=h(d),b=f(d,r,x),g=u(s(f(d+8e-4,r,h(d+8e-4)),f(d-8e-4,r,h(d-8e-4)))),y=function(e,r){let a=r.r*(1+.18*Math.sin(11*e+3*r.sem)+.07*Math.sin(23*e+5*r.sem));for(let o of r.nudos){let r=function(e,r){let a=(e-r)%t;return a>Math.PI&&(a-=t),a<-Math.PI&&(a+=t),a}(e,o)/.13;a*=1+.55*Math.exp(-r*r)}return r.len<1&&(a*=.18+.82*Math.pow(Math.sin(Math.PI*Math.min(1,Math.max(0,(e-r.start)/(r.len*t)))),.55)),a}(d,r);m.push({M:x,C:b,T:g,rr:y,th:d});let _=u(l(g,x.Nr)),w=u(l(g,_)),M=u(s(b,x.P));for(let e=0;e<12;e++){let o=e/12*t,s=n(i(_,Math.cos(o)),i(w,Math.sin(o))),l=y*(1+.16*Math.sin(3*o+2.3*d+r.sem)+.09*Math.sin(5*o-3.7*d+2*r.sem)),u=.4+.6*(.5+.5*c(s,M));v(n(b,i(s,l)),b,u,0,a,d,o)}if(e>0){let r=o+(e-1)*12,a=o+12*e;for(let e=0;e<12;e++){let t=(e+1)%12;p.push(r+e,r+t,a+e,a+e,r+t,a+t)}}}for(let e=0;e<r.espinas;e++){let t=m[Math.min(150,Math.max(0,Math.round((e+.15+.7*d(7.7*e+3*r.sem))/r.espinas*150)))],o=u(s(t.C,t.M.P)),c=d(3.1*e+r.sem)>.5?1:-1,l=(d(5.3*e+2*r.sem)-.5)*.9,p=u(n(n(i(o,.55+.3*d(e+r.sem)),i(t.M.Nr,.45)),n(i(t.T,c*(.25+.9*d(1.7*e+4*r.sem))),[0,l,0]))),h=d(9.1*e+6*r.sem)>.88?.3:.11+.17*Math.pow(d(11.1*e+20*r.sem),1.3),f=t.rr*(.42+.18*d(2.9*e+r.sem));x(s(t.C,i(p,-.3*t.rr)),p,i(t.T,c),h,f,0,a,t.th)}}for(let e of[{th:1.2,h:0,len:.2},{th:3.9,h:1,len:.24},{th:5.6,h:2,len:.18}]){let r=m[e.h],a=h(e.th),t=f(e.th,r,a),o=u(s(t,a.P)),c=u(n(n(i(o,.7),i(a.Nr,.5)),[0,.35,0]));x(s(t,i(c,.01)),c,a.T,e.len,.026,.011,d(e.th),e.th)}let b=e.length/3,g=new Float32Array(e.length);for(let r=0;r<p.length;r+=3){let a=p[r],t=p[r+1],o=p[r+2],n=[e[3*a],e[3*a+1],e[3*a+2]],i=[e[3*t],e[3*t+1],e[3*t+2]],c=[e[3*o],e[3*o+1],e[3*o+2]],u=l(s(i,n),s(c,n));for(let e of[a,t,o])g[3*e]+=u[0],g[3*e+1]+=u[1],g[3*e+2]+=u[2]}let y=0;for(let e of m){if(e.len>=1){let e=y,r=y+1800;for(let a=0;a<12;a++)for(let t=0;t<3;t++){let o=g[(e+a)*3+t]+g[(r+a)*3+t];g[(e+a)*3+t]=o,g[(r+a)*3+t]=o}}y+=1812+7*e.espinas*6}for(let a=0;a<b;a++){let t=u([g[3*a],g[3*a+1],g[3*a+2]]);0>c(t,[e[3*a]-r[3*a],e[3*a+1]-r[3*a+1],e[3*a+2]-r[3*a+2]])&&(t=i(t,-1)),g[3*a]=t[0],g[3*a+1]=t[1],g[3*a+2]=t[2]}return{pos:new Float32Array(e),nrm:g,cen:new Float32Array(r),meta:new Float32Array(a),uv:new Float32Array(o),idx:b<=65535?new Uint16Array(p):new Uint32Array(p),count:p.length,is32:b>65535}}(),y=r.createVertexArray();r.bindVertexArray(y);let w=[];function M(e,t,o){let n=r.createBuffer();r.bindBuffer(r.ARRAY_BUFFER,n),r.bufferData(r.ARRAY_BUFFER,t,r.STATIC_DRAW);let s=r.getAttribLocation(a,e);s>=0&&(r.enableVertexAttribArray(s),r.vertexAttribPointer(s,o,r.FLOAT,!1,0,0)),w.push(n)}M("aPos",p.pos,3),M("aNrm",p.nrm,3),M("aCen",p.cen,3),M("aMeta",p.meta,3),M("aUv",p.uv,2);let N=r.createBuffer();r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,N),r.bufferData(r.ELEMENT_ARRAY_BUFFER,p.idx,r.STATIC_DRAW),w.push(N),r.bindVertexArray(null),r.depthFunc(r.LEQUAL);let A=window.matchMedia("(prefers-reduced-motion: reduce)").matches;return{gl:r,prog:a,progBg:o,vao:y,bufs:w,numIdx:p.count,is32:p.is32,raf:0,t0:performance.now(),presion:0,presionVis:0,reducido:A,destruido:!1,proj:new Float32Array(16),view:new Float32Array(16),camPos:[0,.9,1.9],aspect:1.33,u:{uMVP:r.getUniformLocation(a,"uMVP"),uPresion:r.getUniformLocation(a,"uPresion"),uCam:r.getUniformLocation(a,"uCam"),uTime:r.getUniformLocation(a,"uTime"),uYaw:r.getUniformLocation(a,"uYaw"),uAtm:r.getUniformLocation(a,"uAtm")},ub:{uAspect:r.getUniformLocation(o,"uAspect"),uPresion:r.getUniformLocation(o,"uPresion")}}}(e);if(!r)return void T(!0);A.current=r;let a=()=>{let e=p.current;e&&A.current&&(!function(e,r,a,t){var n,i;let d,m,p,h,f,v,x,b,g,{gl:y}=e,_=Math.round(r*t),w=Math.round(a*t);y.canvas.width=_,y.canvas.height=w,y.viewport(0,0,_,w);let M=_/w,N=(m=Math.tan((d=38*o)/2),{eye:[0,Math.sin(p=(M>=1.2?30:M>=.8?34:40)*o)*(h=Math.max(1.02/(m*M),.74/m)),Math.cos(p)*h],fov:d});e.aspect=M,e.camPos=N.eye,n=N.fov,v=-1/29.95,e.proj=new Float32Array([(f=1/Math.tan(.5*n))/M,0,0,0,0,f,0,0,0,0,30.05*v,-1,0,0,3*v,0]),i=N.eye,x=u(s(i,[0,0,0])),b=u(l([0,1,0],x)),g=l(x,b),e.view=new Float32Array([b[0],g[0],x[0],0,b[1],g[1],x[1],0,b[2],g[2],x[2],0,-c(b,i),-c(g,i),-c(x,i),1])}(A.current,e.clientWidth,e.clientHeight,q()),C.current?.())};a();let N=performance.now(),E=e=>{let r=A.current;if(!r||r.destruido)return;if(!P.current){r.raf=0;return}let a=Math.min((e-N)/1e3,.05);if(N=e,e-F.current>4e3&&r.presion>.001&&(r.presion=Math.max(0,r.presion-.12*a),z(r.presion),$(r.presion)),r.reducido||.002>Math.abs(r.presion-r.presionVis)?r.presionVis=r.presion:r.presionVis+=(r.presion-r.presionVis)*(1-Math.exp(-(6*a))),e-j.current>=M&&(w(r),j.current=e),r.reducido&&r.presion<.001){w(r),r.raf=0;return}r.raf=requestAnimationFrame(E)},L=()=>{let e=A.current;e&&!e.destruido&&P.current&&(e.raf||(N=performance.now(),e.raf=requestAnimationFrame(E)))};C.current=L;let R=new IntersectionObserver(([e])=>{if(P.current=e.isIntersecting,e.isIntersecting)L();else{let e=A.current;e?.raf&&(cancelAnimationFrame(e.raf),e.raf=0)}},{threshold:.05});R.observe(e);let S=()=>{if(document.hidden){let e=A.current;e?.raf&&(cancelAnimationFrame(e.raf),e.raf=0)}else P.current&&L()};document.addEventListener("visibilitychange",S);let k=new ResizeObserver(a);return p.current&&k.observe(p.current),w(r),P.current=!0,N=performance.now(),r.raf=requestAnimationFrame(E),()=>{R.disconnect(),k.disconnect(),document.removeEventListener("visibilitychange",S),C.current=null,A.current&&function(e){e.destruido=!0,e.raf&&cancelAnimationFrame(e.raf);let{gl:r,prog:a,progBg:t,vao:o,bufs:n}=e;for(let e of n)r.deleteBuffer(e);r.deleteVertexArray(o),r.deleteProgram(a),r.deleteProgram(t)}(A.current),A.current=null}},[q,$]);let D=(0,a.useCallback)(e=>{let r=Math.max(0,Math.min(1,e)),a=A.current;a&&(a.presion=r,z(r),$(r),F.current=performance.now(),E.current||(E.current=!0,V(!0)),C.current?.())},[$]),O=(0,a.useCallback)(e=>{L.current=!0,R.current=e.clientY,S.current=A.current?.presion??0,e.target.setPointerCapture(e.pointerId)},[]),B=(0,a.useCallback)(e=>{if(!L.current)return;let r=p.current;if(!r)return;let a=(e.clientY-R.current)/r.clientHeight;D(S.current+2*a)},[D]),Y=(0,a.useCallback)(e=>{L.current=!1;try{e.target.releasePointerCapture(e.pointerId)}catch{}},[]),H=(0,a.useCallback)(e=>{D(parseFloat(e.target.value))},[D]),G=(0,a.useCallback)(e=>{let r=A.current;if(r){if("ArrowUp"===e.key||"ArrowLeft"===e.key)D(r.presion-.05);else{if("ArrowDown"!==e.key&&"ArrowRight"!==e.key)return;D(r.presion+.05)}e.preventDefault()}},[D]);return I?(0,r.jsxs)("section",{className:"co-corona","aria-label":"El peso",children:[(0,r.jsxs)("header",{className:"co-corona__cab",children:[(0,r.jsx)("p",{className:"co-kicker co-kicker--dark","aria-hidden":"true",children:"Acto III"}),(0,r.jsx)("h2",{className:"co-corona__h",children:"El peso"}),(0,r.jsx)("span",{className:"co-corona__tipo",children:"Interpretación de MANIFESTO"})]}),(0,r.jsx)("div",{className:"co-fallback",children:(0,r.jsx)("p",{children:"Esta instalación requiere un navegador con WebGL2."})})]}):(0,r.jsxs)("section",{ref:e,className:"co-corona",style:{"--co-presion":k,"--co-vignette-o":N(k).vignette,"--co-glow-o":N(k).glow},"aria-label":"El peso",children:[(0,r.jsxs)("header",{className:"co-corona__cab",children:[(0,r.jsx)("p",{className:"co-kicker co-kicker--dark","aria-hidden":"true",children:"Acto III"}),(0,r.jsx)("h2",{className:"co-corona__h",children:"El peso"}),(0,r.jsx)("span",{className:"co-corona__tipo",children:"Interpretación de MANIFESTO"})]}),(0,r.jsx)("div",{className:"co-corona__escenario",children:(0,r.jsxs)("div",{ref:p,className:"co-corona__lienzo",onPointerDown:O,onPointerMove:B,onPointerUp:Y,onPointerCancel:Y,onKeyDown:G,tabIndex:0,role:"img","aria-label":"Corona de espinas tridimensional. Arrastra hacia abajo para comprimir la corona. Usa las flechas como alternativa.",children:[(0,r.jsx)("canvas",{ref:y,"aria-hidden":"true"}),!U&&(0,r.jsx)("p",{className:"co-corona__pista","aria-hidden":"true",children:"Arrastra hacia abajo"})]})}),(0,r.jsxs)("div",{className:"co-corona__respuesta",children:[(0,r.jsx)("p",{className:"co-corona__pie","aria-live":"polite",children:k<.3?"La corona descansa. Ramas secas y espinas sostenidas en equilibrio.":k<.7?"La presión aumenta. Las ramas se acercan, las espinas buscan el centro.":"La corona se aprieta. El peso no necesita ser visible para ser real."}),(0,r.jsxs)("div",{className:"co-corona__control",children:[(0,r.jsx)("label",{htmlFor:"corona-presion",className:"co-corona__label",children:"Presión"}),(0,r.jsx)("input",{id:"corona-presion",className:"co-corona__slider",type:"range",min:"0",max:"1",step:"0.01",value:k,onChange:H,"aria-label":"Nivel de presión sobre la corona","aria-valuemin":0,"aria-valuemax":100,"aria-valuenow":Math.round(100*k),"aria-valuetext":`${Math.round(100*k)} por ciento`})]})]})]})}],99051)},47307,e=>{"use strict";e.i(47167);var r=e.i(43476),a=e.i(71645),t=e.i(59039);let o="/manifesto-madonna-preview",n=[{s:2,px:42,py:47,mx:29,my:39},{s:1.75,px:42,py:33,mx:45,my:18},{s:1.9,px:49,py:70.5,mx:86,my:82}];e.s(["Explorador",0,function(){let e,s,[i,c]=(0,a.useState)(-1),[l,u]=(0,a.useState)(-1),d=(0,a.useRef)(null),m=(0,a.useRef)(void 0);(0,a.useEffect)(()=>{let e=d.current;if(!e)return;let r=e.querySelectorAll("[data-reveal]");if(!r.length)return;let a=new IntersectionObserver(e=>{for(let r of e)r.isIntersecting&&(r.target.dataset.visible="",a.unobserve(r.target))},{threshold:.12});return r.forEach(e=>a.observe(e)),()=>a.disconnect()},[]),(0,a.useEffect)(()=>()=>window.clearTimeout(m.current),[]);let p=(0,a.useCallback)(e=>{window.clearTimeout(m.current);let r=window.matchMedia("(prefers-reduced-motion: reduce)").matches;(c(e),e<0)?u(-1):u(a=>a>=0&&a!==e&&!r?(m.current=window.setTimeout(()=>u(e),320),-1):e)},[]),h=(0,a.useCallback)(e=>p(i===e?-1:e),[i,p]),f=t.F.anchos.map(e=>`${o}${t.F.base}-${e}.webp ${e}w`).join(", "),v=i>=0?t.w[i]:null;return(0,r.jsxs)("section",{ref:d,className:"co-explorador","aria-labelledby":"co-explorador-t",onKeyDown:e=>{"Escape"===e.key&&i>=0&&p(-1)},children:[(0,r.jsxs)("header",{className:"co-explorador__intro","data-reveal":!0,children:[(0,r.jsx)("p",{className:"co-kicker","aria-hidden":"true",children:"Acto II"}),(0,r.jsx)("h2",{id:"co-explorador-t",className:"co-explorador__h",children:"La mirada revela"}),(0,r.jsx)("p",{className:"co-explorador__sub",children:"Tres detalles en la pintura de Reni."})]}),(0,r.jsxs)("div",{className:"co-explorador__escena","data-reveal":!0,children:[(0,r.jsxs)("div",{className:"co-explorador__lupa",children:[(0,r.jsx)("img",{className:"co-explorador__pintura",style:{transform:function(e){if(e<0)return"translate(0%,0%) scale(1)";let r=n[e];return`translate(${(50-r.px*r.s).toFixed(2)}%,${(50-r.py*r.s).toFixed(2)}%) scale(${r.s})`}(l),transformOrigin:"0 0"},src:`${o}${t.F.base}-2100.webp`,srcSet:f,sizes:"(min-width: 64rem) 42vw, 90vw",width:t.F.width,height:t.F.height,alt:"",loading:"lazy",decoding:"async"}),l<0&&i<0&&n.map((e,a)=>(0,r.jsx)("button",{type:"button",className:"co-explorador__marca",style:{left:`${e.mx}%`,top:`${e.my}%`,"--i":a},onClick:()=>p(a),tabIndex:-1,"aria-hidden":"true",children:(0,r.jsx)("span",{children:String(a+1).padStart(2,"0")})},a)),i>=0&&(0,r.jsxs)("button",{type:"button",className:"co-explorador__mini",onClick:()=>p(-1),"aria-label":"Volver a la vista de conjunto",children:[(0,r.jsx)("img",{src:`${o}${t.F.base}-600.webp`,alt:"",width:t.F.width,height:t.F.height,decoding:"async"}),(0,r.jsx)("span",{className:"co-explorador__mini-v",style:(s=100/(e=n[l<0?i:l]).s,{left:`${e.px-s/2}%`,top:`${e.py-s/2}%`,width:`${s}%`,height:`${s}%`}),"data-aleja":l<0?"":void 0})]})]}),(0,r.jsxs)("div",{className:"co-explorador__panel",children:[(0,r.jsx)("nav",{className:"co-explorador__nav","aria-label":"Regiones de la pintura",children:t.w.map((e,a)=>(0,r.jsxs)("button",{className:"co-explorador__btn","data-active":i===a?"":void 0,onClick:()=>h(a),"aria-pressed":i===a,"aria-controls":"co-lectura",children:[(0,r.jsx)("span",{className:"co-explorador__num",children:String(a+1).padStart(2,"0")}),(0,r.jsx)("span",{className:"co-explorador__btn-t",children:e.titulo})]},e.id))}),(0,r.jsx)("div",{id:"co-lectura",className:"co-explorador__lectura",role:"region","aria-live":"polite",children:v?(0,r.jsxs)("div",{className:"co-explorador__texto",children:[(0,r.jsx)("h3",{className:"co-explorador__dt",children:v.titulo}),(0,r.jsx)("p",{className:"co-explorador__dd",children:v.texto}),(0,r.jsx)("span",{className:"co-explorador__tipo",children:v.tipo}),(0,r.jsx)("button",{type:"button",className:"co-explorador__volver",onClick:()=>p(-1),children:"Ver el conjunto"})]},i):(0,r.jsx)("p",{className:"co-explorador__invita",children:"Elige un punto de la pintura o una región de la lista. Cada detalle revela una decisión de Reni."})})]})]}),(0,r.jsx)("p",{className:"sr-only",children:t.F.alt})]})}])},59039,e=>{"use strict";e.s(["F",0,{base:"/corona/corona",anchos:[600,1200,2100],width:2826,height:3553,ratio:3553/2826,alt:"Cristo, con los ojos alzados y lágrimas en el rostro, lleva una corona de espinas sobre la cabeza. Fondo oscuro, luz cálida sobre la piel."},"w",0,[{id:"luz",titulo:"La luz que modela",texto:"La luz cae desde la izquierda y recorre la piel con una suavidad casi escultórica. Reni no pinta sombras: las disuelve. La transición entre luz y oscuridad en el pecho, el cuello y el pómulo no tiene bordes. La carne parece translúcida, modelada con luz en lugar de con líneas.",tipo:"Observación documentada"},{id:"corona-detalle",titulo:"La corona sin sangre",texto:"Otros pintores del Ecce Homo muestran espinas clavadas en la carne y sangre corriendo por la frente. Reni no. Su corona descansa sobre la cabeza sin presión visible: no hay heridas, no hay sangre en el rostro. El instrumento de tortura se ha convertido en algo casi ceremonial. La paradoja central de esta pintura: el símbolo más pesado, representado sin peso.",tipo:"Observación documentada"},{id:"cana",titulo:"La caña y el manto",texto:"Cristo sostiene una caña: el cetro de burla que los soldados le entregaron. El manto púrpura sobre el hombro izquierdo es la parodia de la vestimenta real. Ambos objetos de humillación están sostenidos con una dignidad que contradice su propósito. Reni elimina la violencia de la escena y la sustituye por compostura.",tipo:"Observación documentada"}],"m",0,{titulo:"Lo que la luz revela",texto:"Reni no pintó un mártir. Pintó a alguien que ya había aceptado. La corona está ahí, pero no define el rostro. La caña está en la mano, pero no se cierra con fuerza. Lo que queda cuando apartas los instrumentos de la humillación no es un héroe: es presencia."}])}]);