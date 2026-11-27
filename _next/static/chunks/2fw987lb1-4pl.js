(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,11283,e=>{"use strict";var t=e.i(43476),a=e.i(71645);let r=[10,10,11,16,19,21,23,25,28,30,30,32,35,36,33,29,26,20,16,12,12,11,12,11,12,14,14,14,13,13,14,15,16,17,18,19,22,20,17,16,17,17,18,20,22,24,26,24],i=[{id:"base",titulo:"Entre las alas",x:.32,y:.9,zoom:1.6,texto:"El viaje empieza abajo: ángeles envueltos en mantos oscuros sostienen a los recién llegados. Casi no hay luz."},{id:"alma",titulo:"El cuerpo que se eleva",x:.62,y:.76,zoom:1.6,texto:"Un desnudo de brazos abiertos sube sin esfuerzo, acompañado. Es la figura más iluminada de la mitad inferior."},{id:"guia",titulo:"Guiados",x:.36,y:.52,zoom:1.8,texto:"Un ángel de alas rojas conduce a otra figura. Aquí la oscuridad se aclara: el fondo empieza a tener halo."},{id:"pareja",titulo:"Los que miran arriba",x:.82,y:.4,zoom:2,texto:"Una pareja, ya fuera del grupo, alza la vista hacia el túnel. Nadie mira atrás."},{id:"luz",titulo:"La luz",x:.31,y:.268,zoom:2.4,texto:"Dentro del túnel, una figura diminuta espera ante un círculo casi blanco. Es lo más luminoso del cuadro y lo más pequeño."}],o=[{tinte:[.3,.4,.55],nucleo:[1,.84,.6]},{tinte:[.5,.44,.42],nucleo:[1,.87,.68]},{tinte:[.55,.26,.22],nucleo:[1,.82,.62]},{tinte:[.3,.38,.52],nucleo:[.96,.9,.8]},{tinte:[.78,.74,.66],nucleo:[1,.97,.9]}],n=`#version 300 es
in vec2 p;
void main() { gl_Position = vec4(p, 0.0, 1.0); }`,l=`#version 300 es
precision highp float;
uniform vec2 uRes;
uniform float uTiempo;
uniform float uViaje;
uniform float uLuz;
uniform float uFinal;
uniform vec3 uTinte;
uniform vec3 uNucleo;
uniform vec2 uPar;
out vec4 color;

float hash(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
// Ruido peri\xf3dico en x (periodo entero P): el \xe1ngulo da la vuelta sin costura
float ruido(vec2 p, float P) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  float x0 = mod(i.x, P), x1 = mod(i.x + 1.0, P);
  return mix(mix(hash(vec2(x0, i.y)), hash(vec2(x1, i.y)), f.x), mix(hash(vec2(x0, i.y + 1.0)), hash(vec2(x1, i.y + 1.0)), f.x), f.y);
}

void main() {
  vec2 uv = (gl_FragCoord.xy - 0.5 * uRes) / uRes.y;
  // Punto de fuga por encima del centro; el puntero lo desplaza un poco (profundidad)
  vec2 c = vec2(uPar.x * 0.07, 0.17 - uPar.y * 0.05);
  vec2 d = uv - c;
  d.y *= 1.1;
  float r = length(d);
  float a = atan(d.y, d.x) / 6.2831853 + 0.5;

  float viaje = uViaje * 1.35 + uTiempo * 0.035;
  float z = 0.38 / (r + 0.03) + viaje;

  // Anillos: bandas finas que se suceden hacia el fondo
  float banda = fract(z * 0.85);
  float anillo = smoothstep(0.0, 0.05, banda) * smoothstep(0.2, 0.05, banda);
  // Vetas de la pared, estiradas por la profundidad
  float vetas = ruido(vec2(a * 46.0, z * 1.4), 46.0) * 0.65 + ruido(vec2(a * 140.0, z * 3.0), 140.0) * 0.35;
  float profundo = smoothstep(1.35, 0.02, r);
  float pared = (anillo * 0.7 + pow(vetas, 2.2) * 0.55) * profundo * profundo;

  // N\xfacleo y halo
  float radio = mix(0.03, 0.075, uLuz) + uFinal * 0.09;
  float nucleo = exp(-pow(r / radio, 2.0));
  float halo = 0.012 / (r * r + 0.012);

  // Haces volum\xe9tricos que salen del n\xfacleo
  float haz = ruido(vec2(a * 18.0, uTiempo * 0.05), 18.0) * ruido(vec2(a * 7.0, uTiempo * 0.03 + 3.1), 7.0);
  float haces = pow(haz, 2.0) * smoothstep(1.2, 0.04, r) * (0.25 + uLuz * 0.9 + uFinal);

  // Motas que vienen hacia quien mira
  vec2 q = vec2(a * 64.0, z * 1.6);
  vec2 celda = floor(q);
  vec2 f = fract(q) - 0.5;
  float h = hash(celda);
  float mota = step(0.9, h) * smoothstep(0.18, 0.0, length(f * vec2(1.0, 0.5))) * smoothstep(0.04, 0.4, r) * profundo;

  vec3 col = uTinte * pared * (0.45 + uLuz * 1.3)
    + uNucleo * (nucleo * 2.6 + halo * (0.15 + uLuz * 0.75 + uFinal * 0.8))
    + uNucleo * haces * 0.28
    + vec3(1.0, 0.95, 0.85) * mota * (0.35 + uLuz);

  // Penumbra en los bordes del encuadre
  col *= smoothstep(1.35, 0.2, length(uv * vec2(0.85, 1.0)));
  col = 1.0 - exp(-col * (1.25 + uFinal * 0.35));
  col += (hash(gl_FragCoord.xy + fract(uTiempo) * 91.0) - 0.5) * 0.03;
  color = vec4(col, 1.0);
}`;function u(e,t,a){let r=e.createShader(t);if(e.shaderSource(r,a),e.compileShader(r),!e.getShaderParameter(r,e.COMPILE_STATUS))throw Error(e.getShaderInfoLog(r)??"shader");return r}var s=e.i(43438);let c=`${(0,s.f)("/empireo/ascension")}-${1200}.webp`,d=["I","II","III","IV","V"],m=i.length-1,h=i.map(e=>{let t,a,i;return Math.round((i=Math.min((a=Math.floor(t=Math.min(1,Math.max(0,e.y))*(r.length-1)))+1,r.length-1),r[a]+(r[i]-r[a])*(t-a)))}),f=Math.min(...r),p=Math.max(...r),v=2668/1200,x=(e,t,a)=>Math.min(a,Math.max(t,e)),g=(e,t)=>{let a,r=Math.min(Math.floor(e),m);return a=t(r),a+(t(Math.min(r+1,m))-a)*(e-r)},b=(e,t)=>[g(e,e=>t(e)[0]),g(e,e=>t(e)[1]),g(e,e=>t(e)[2])],y=i.map(e=>{let t=.5/e.zoom,a=.5/(e.zoom*v);return{x:x(e.x,t,1-t),y:x(e.y,a,1-a),z:e.zoom}});e.s(["Umbral",0,function(){let e=(0,a.useRef)(null),r=(0,a.useRef)(null),s=(0,a.useRef)(null),j=(0,a.useRef)([]),M=(0,a.useRef)(()=>{}),z=(0,a.useRef)({viaje:0,meta:0,sube:!1,desde:0,t:0,par:[0,0],parMeta:[0,0],quieto:!1,est:0}),[w,L]=(0,a.useState)(0),[A,P]=(0,a.useState)(!1),[E,N]=(0,a.useState)(!1),[R,T]=(0,a.useState)(!1),_=(0,a.useCallback)(t=>{let a=z.current,r=a.viaje;j.current.forEach((e,t)=>{if(!e)return;let a=r-t,i=Math.max(0,1-Math.abs(a)/.55);e.style.opacity=(i*i*(3-2*i)).toFixed(3),e.style.visibility=i>0?"visible":"hidden",e.style.setProperty("--k",(1+.4*a).toFixed(3))});let n=g(r,e=>h[e]);s.current?.style.setProperty("--y",g(r,e=>i[e].y).toFixed(4)),e.current?.style.setProperty("--luz",((n-f)/(p-f)).toFixed(3));let l=Math.round(r);l!==a.est&&(a.est=l,L(l)),T(a.meta>=m-.001),t?.pintar({tiempo:a.t,viaje:r,luz:(n-f)/(p-f),final:x(r-(m-1),0,1)**2,tinte:b(r,e=>o[e].tinte),nucleo:b(r,e=>o[e].nucleo),par:[a.par[0],a.par[1]]})},[]);(0,a.useEffect)(()=>{let t=r.current,a=e.current;if(!t||!a)return;let i=z.current,o=window.matchMedia("(prefers-reduced-motion: reduce)");i.quieto=o.matches;let s=function(e){let t,a=e.getContext("webgl2",{antialias:!1,alpha:!1,powerPreference:"low-power"});if(!a)return null;try{if(t=a.createProgram(),a.attachShader(t,u(a,a.VERTEX_SHADER,n)),a.attachShader(t,u(a,a.FRAGMENT_SHADER,l)),a.linkProgram(t),!a.getProgramParameter(t,a.LINK_STATUS))return null}catch{return null}a.useProgram(t);let r=a.createBuffer();a.bindBuffer(a.ARRAY_BUFFER,r),a.bufferData(a.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),a.STATIC_DRAW);let i=a.getAttribLocation(t,"p");a.enableVertexAttribArray(i),a.vertexAttribPointer(i,2,a.FLOAT,!1,0,0);let o={res:a.getUniformLocation(t,"uRes"),tiempo:a.getUniformLocation(t,"uTiempo"),viaje:a.getUniformLocation(t,"uViaje"),luz:a.getUniformLocation(t,"uLuz"),final:a.getUniformLocation(t,"uFinal"),tinte:a.getUniformLocation(t,"uTinte"),nucleo:a.getUniformLocation(t,"uNucleo"),par:a.getUniformLocation(t,"uPar")};return{medir(t){let r=Math.max(1,Math.round(e.clientWidth*t)),i=Math.max(1,Math.round(e.clientHeight*t));(e.width!==r||e.height!==i)&&(e.width=r,e.height=i),a.viewport(0,0,r,i)},pintar(t){a.uniform2f(o.res,e.width,e.height),a.uniform1f(o.tiempo,t.tiempo),a.uniform1f(o.viaje,t.viaje),a.uniform1f(o.luz,t.luz),a.uniform1f(o.final,t.final),a.uniform3fv(o.tinte,t.tinte),a.uniform3fv(o.nucleo,t.nucleo),a.uniform2fv(o.par,t.par),a.drawArrays(a.TRIANGLES,0,3)},liberar(){a.deleteBuffer(r),a.deleteProgram(t),a.getExtension("WEBGL_lose_context")?.loseContext()}}}(t);P(!!s);let c=Math.min(window.devicePixelRatio||1,1.5)*(window.matchMedia("(pointer: coarse)").matches?.75:1),d=0,h=0,f=0,p=!1,v=e=>{d=requestAnimationFrame(v);let t=Math.min(.05,h?(e-h)/1e3:.016);h=e,t>.026?f++:f=Math.max(0,f-1),f>45&&c>.5&&(c*=.8,s?.medir(c),f=0),i.t+=t,i.sube&&(i.meta=Math.min(m,i.meta+.6*t));let a=1-Math.exp(-(3.2*t));i.viaje+=(i.meta-i.viaje)*a,i.par[0]+=(i.parMeta[0]-i.par[0])*a,i.par[1]+=(i.parMeta[1]-i.par[1])*a,_(s)},x=()=>{cancelAnimationFrame(d),d=0,h=0},g=()=>{d||i.quieto||!p||document.hidden||(d=requestAnimationFrame(v))};M.current=()=>{i.quieto&&(i.viaje=i.meta,_(s))};let b=()=>{s?.medir(c),_(s)};b();let y=new ResizeObserver(b);y.observe(t);let j=new IntersectionObserver(([e])=>{(p=e.isIntersecting)?g():x()});j.observe(a);let w=()=>document.hidden?x():g();document.addEventListener("visibilitychange",w);let L=()=>{i.quieto=o.matches,i.quieto?(x(),M.current()):g()};o.addEventListener("change",L);let A=e=>{e.preventDefault(),x(),s=null,P(!1),g()};return t.addEventListener("webglcontextlost",A),()=>{x(),y.disconnect(),j.disconnect(),document.removeEventListener("visibilitychange",w),o.removeEventListener("change",L),t.removeEventListener("webglcontextlost",A),s?.liberar()}},[_]);let S=e=>{z.current.meta=x(e,0,m),z.current.sube=!1,M.current()},F=()=>S(Math.floor(z.current.meta+.001)+1),q=()=>S(Math.ceil(z.current.meta-.001)-1),U=e=>{let t=z.current;if(!t.desde)return;let a=e.timeStamp-t.desde<260;if(t.desde=0,N(!1),t.quieto||a){t.sube=!1,F();return}t.sube=!1,t.meta=Math.min(m,Math.round(t.meta+.25))},I=i[w];return(0,t.jsxs)("section",{ref:e,className:"um-sala","data-gl":A?"si":"no","aria-labelledby":"um-titulo","aria-roledescription":"instalación",onKeyDown:e=>{let t={ArrowUp:F,PageUp:F,ArrowRight:F,ArrowDown:q,PageDown:q,ArrowLeft:q,Home:()=>S(0),End:()=>S(m)}[e.key];t&&(e.preventDefault(),t())},onPointerMove:e=>{if("mouse"!==e.pointerType||z.current.quieto)return;let t=e.currentTarget.getBoundingClientRect();z.current.parMeta=[(e.clientX-t.left)/t.width-.5,(e.clientY-t.top)/t.height-.5]},onPointerLeave:()=>z.current.parMeta=[0,0],style:{"--y":i[0].y},children:[(0,t.jsx)("div",{className:"um-fondo","aria-hidden":"true"}),(0,t.jsx)("canvas",{ref:r,className:"um-lienzo","aria-hidden":"true"}),y.map((e,a)=>(0,t.jsx)("div",{ref:e=>{j.current[a]=e},className:"um-vision","aria-hidden":"true",style:{"--x":e.x,"--y":e.y,"--z":e.z,"--alto":v,backgroundImage:`url(${c})`,opacity:+(0===a),visibility:0===a?"visible":"hidden"}},i[a].id)),(0,t.jsxs)("header",{className:"um-cab",children:[(0,t.jsx)("p",{className:"um-cab__k",children:"Instalación de MANIFESTO"}),(0,t.jsx)("h2",{id:"um-titulo",className:"um-cab__t",children:"Umbral de luz"}),(0,t.jsx)("p",{className:"um-cab__p",children:"Atraviesa el túnel en cinco estaciones. Su luz sigue la luz medida en cada tramo de la tabla."})]}),(0,t.jsxs)("div",{className:"um-pie","aria-live":"polite",children:[(0,t.jsxs)("p",{className:"um-pie__n",children:[(0,t.jsx)("span",{children:d[w]})," ",(0,t.jsxs)("em",{className:"um-pie__e",children:["Estación ",w+1," de ",i.length," · "]}),h[w]," % de luz"]}),(0,t.jsx)("h3",{className:"um-pie__t",children:I.titulo}),(0,t.jsx)("p",{className:"um-pie__x",children:I.texto})]}),(0,t.jsxs)("div",{className:"um-eje",children:[(0,t.jsxs)("div",{ref:s,className:"um-mapa",style:{backgroundImage:`url(${c})`},children:[(0,t.jsx)("span",{className:"um-mapa__luz",style:{backgroundImage:`url(${c})`},"aria-hidden":"true"}),i.map((e,a)=>(0,t.jsx)("button",{type:"button",className:"um-nodo",style:{top:`${100*e.y}%`},"aria-current":w===a?"step":void 0,"aria-label":`Estaci\xf3n ${a+1}: ${e.titulo}`,onClick:()=>S(a),children:(0,t.jsx)("span",{"aria-hidden":"true",children:d[a]})},e.id))]}),(0,t.jsxs)("div",{className:"um-control",children:[(0,t.jsx)("button",{type:"button",className:"um-bajar",onClick:q,disabled:0===w,"aria-label":"Descender una estación",children:(0,t.jsx)("svg",{viewBox:"0 0 20 20","aria-hidden":"true",children:(0,t.jsx)("path",{d:"M10 4v12M5 11l5 5 5-5"})})}),R?(0,t.jsx)("button",{type:"button",className:"um-subir",onClick:()=>S(0),"aria-label":"Volver a la primera estación",children:(0,t.jsx)("svg",{viewBox:"0 0 20 20","aria-hidden":"true",children:(0,t.jsx)("path",{d:"M4 10a6 6 0 1 0 2-4.5M4 3v3h3"})})}):(0,t.jsx)("button",{type:"button",className:"um-subir","data-activo":E,"aria-label":"Ascender: mantén pulsado para subir, o pulsa para pasar a la estación siguiente",onPointerDown:e=>{if(0===e.button){try{e.currentTarget.setPointerCapture(e.pointerId)}catch{}z.current.desde=e.timeStamp||1,z.current.quieto||(z.current.sube=!0),N(!0)}},onPointerUp:U,onLostPointerCapture:U,onClick:e=>{0===e.detail&&F()},onContextMenu:e=>e.preventDefault(),children:(0,t.jsx)("svg",{viewBox:"0 0 20 20","aria-hidden":"true",children:(0,t.jsx)("path",{d:"M10 16V4M5 9l5-5 5 5"})})})]}),(0,t.jsx)("p",{className:"um-pista","aria-hidden":"true",children:R?"Volver":"Mantén para ascender"})]}),(0,t.jsx)("ol",{className:"um-nojs",children:i.map((e,a)=>(0,t.jsxs)("li",{children:[(0,t.jsxs)("strong",{children:[d[a]," · ",e.titulo]})," (",h[a]," % de luz). ",e.texto]},e.id))})]})}],11283)},82731,e=>{"use strict";var t=e.i(71645);e.s(["FundidoEstados",0,function(){return(0,t.useEffect)(()=>{if(window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;let e=document.querySelectorAll(".mu-sala [aria-live]"),t=new WeakSet,a=new MutationObserver(e=>{for(let a of e){let e=(a.target instanceof HTMLElement?a.target:a.target.parentElement)?.closest(".mu-sala [aria-live]");!e||t.has(e)||(t.add(e),requestAnimationFrame(()=>{t.delete(e),e.classList.remove("mu-fundido"),e.offsetWidth,e.classList.add("mu-fundido")}))}});return e.forEach(e=>a.observe(e,{childList:!0,subtree:!0,characterData:!0})),()=>a.disconnect()},[]),null}])}]);