(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,22586,e=>{"use strict";var a=e.i(43476),o=e.i(71645),t=e.i(26980),r=e.i(43438);e.s(["Contemplar",0,function(){let e=(0,o.useRef)(null);return(0,a.jsxs)(a.Fragment,{children:[(0,a.jsx)("button",{type:"button",className:"mf-btn",onClick:()=>e.current?.showModal(),children:"Contemplar"}),(0,a.jsxs)("dialog",{ref:e,className:"vd-contemp","aria-label":"Contemplación de la pintura",onClick:a=>{a.target===a.currentTarget&&e.current?.close()},children:[(0,a.jsx)("button",{type:"button",className:"vd-contemp__cerrar",onClick:()=>e.current?.close(),"aria-label":"Cerrar la contemplación",autoFocus:!0,children:"×"}),(0,a.jsx)("img",{src:`${(0,r.f)(t.x.base)}-${t.x.anchos[1]}.webp`,width:t.x.width,height:t.x.height,alt:t.x.alt,decoding:"async",onClick:()=>e.current?.close()})]})]})}])},4168,e=>{"use strict";var a=e.i(43476),o=e.i(71645),t=e.i(26980),r=e.i(43438);let n=100*t.x.ratio,l=`${(0,r.f)(t.x.base)}-${t.x.anchos[1]}.webp`,s=e=>t.d[Math.min(t.d.length-1,Math.max(0,Math.floor(e*t.d.length)))],c=e=>t.V.pasos.findIndex(a=>a.id===e);function i({paso:e,fundido:o}){let r=e=>(100*e).toFixed(2),s=e=>(e*n).toFixed(2),d=t.V.cabeza,u=`M${r(t.V.manoIzq.x)},${s(t.V.manoIzq.y)} L${r(t.V.manoDer.x)},${s(t.V.manoDer.y)} L${r(t.V.pies.x)},${s(t.V.pies.y)}Z`,m=100*d.x,p=d.y*n,f=100*d.r,v=e>=c("ejes"),h=e>=c("triangulo"),x=e>=c("circulo"),b=e>=c("nucleo");return(0,a.jsxs)("div",{className:"vd-nucleo",role:"img","aria-label":e<0?"La pintura, sin guías":`La pintura con ${["los ejes","el triángulo","el círculo","el núcleo"][e]} dibujado encima`,children:[(0,a.jsx)("img",{className:"vd-img",src:l,width:t.x.width,height:t.x.height,alt:"",loading:"lazy",decoding:"async",draggable:!1,style:{filter:`brightness(${(1-.78*o).toFixed(3)}) saturate(${(1-.5*o).toFixed(2)})`}}),(0,a.jsxs)("svg",{className:"vd-svg vd-svg--geo",viewBox:`0 0 100 ${n}`,"aria-hidden":"true",preserveAspectRatio:"none",children:[(0,a.jsx)("defs",{children:(0,a.jsxs)("radialGradient",{id:"vd-nuc",cx:"0.5",cy:"0.5",r:"0.5",children:[(0,a.jsx)("stop",{offset:"0",stopColor:"#fff6d8",stopOpacity:"0.95"}),(0,a.jsx)("stop",{offset:"0.45",stopColor:"#e0b95a",stopOpacity:"0.5"}),(0,a.jsx)("stop",{offset:"1",stopColor:"#e0b95a",stopOpacity:"0"})]})}),(0,a.jsxs)("g",{className:"vd-geo","data-on":v,children:[(0,a.jsx)("line",{x1:r(t.V.ejeX),x2:r(t.V.ejeX),y1:"0",y2:n,className:"vd-eje"}),(0,a.jsx)("line",{x1:"0",x2:"100",y1:s(t.V.ejeY),y2:s(t.V.ejeY),className:"vd-eje"})]}),(0,a.jsx)("path",{d:u,className:"vd-geo vd-tri","data-on":h}),(0,a.jsx)("circle",{cx:m,cy:p,r:f,className:"vd-geo vd-circ","data-on":x}),(0,a.jsxs)("g",{className:"vd-geo","data-on":b,children:[[t.V.manoIzq,t.V.manoDer,t.V.pies].map((e,o)=>(0,a.jsx)("line",{x1:r(e.x),y1:s(e.y),x2:m,y2:p,className:"vd-conv"},o)),(0,a.jsx)("circle",{cx:m,cy:p,r:1.9*f,fill:"url(#vd-nuc)"}),(0,a.jsx)("circle",{cx:m,cy:p,r:"1.3",fill:"#fff6d8"})]})]})]})}let d=`#version 300 es
in vec2 p;
void main() { gl_Position = vec4(p, 0.0, 1.0); }`,u=`#version 300 es
precision highp float;
uniform vec2 uRes;
uniform vec3 aPos, aFwd, aRight, aUp;
uniform vec3 bPos, bFwd, bRight, bUp;
uniform float uDual;
uniform float uCostura;
uniform float uMundo;
uniform vec4 uGeo;
uniform float uFoco;
out vec4 color;

// Luz clave cenital y fr\xeda; contraluz \xe1mbar desde el horizonte, al fondo de la bah\xeda
const vec3 L = normalize(vec3(-0.22, 1.0, 0.18));
const vec3 RIM = normalize(vec3(0.12, 0.1, -1.0));
const vec3 FRIO = vec3(0.86, 0.92, 1.0);
const vec3 AMBAR = vec3(1.0, 0.6, 0.28);
const vec3 NOCHE = vec3(0.012, 0.018, 0.04);
const float NUBES = -9.0;
const float VELOS = -5.2;
const float MAR = -16.0;
const vec3 MA = vec3(-2.2, 1.0, 0.24);
const vec3 MB = vec3(2.2, 1.0, 0.24);
const vec3 MC = vec3(0.0, -3.0, 0.24);
const vec3 S = vec3(0.0, 0.48, 0.34);
const mat2 GIRO = mat2(0.8, 0.6, -0.6, 0.8);

float hash(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float ruido(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y);
}
// fbm con giro entre octavas: sin rejilla visible
float fbm(vec2 p, int n) {
  float v = 0.0, a = 0.5;
  for (int i = 0; i < 5; i++) {
    if (i >= n) break;
    v += a * ruido(p);
    p = GIRO * p * 2.03 + vec2(1.7, 9.2);
    a *= 0.5;
  }
  return v;
}

float sdCaja(vec3 p, vec3 b, float r) { vec3 q = abs(p) - b; return length(max(q, 0.0)) + min(max(q.x, max(q.y, q.z)), 0.0) - r; }
float sdCapsula(vec3 p, vec3 a, vec3 b, float r) { vec3 pa = p - a, ba = b - a; float h = clamp(dot(pa, ba) / dot(ba, ba), 0.0, 1.0); return length(pa - ba * h) - r; }

// x: distancia, y: material (1 bronce, 3 esfera pulida). Las varillas del tri\xe1ngulo (2) se dibujan aparte

vec2 mapa(vec3 p) {
  // Vigas biseladas y un nudo en el cruce
  float dv = sdCaja(p - vec3(0.0, -1.0, 0.0), vec3(0.075, 2.75, 0.075), 0.032);
  float dh = sdCaja(p - vec3(0.0, 1.0, 0.0), vec3(2.38, 0.065, 0.065), 0.032);
  float dn = sdCaja(p - vec3(0.0, 1.0, 0.0), vec3(0.125, 0.125, 0.125), 0.025);
  vec2 r = vec2(min(min(dv, dh), dn), 1.0);
  float ds = length(p - S) - 0.27;
  if (ds < r.x) r = vec2(ds, 3.0);
  return r;
}

vec3 normal(vec3 p) {
  const vec2 e = vec2(0.0012, -0.0012);
  return normalize(e.xyy * mapa(p + e.xyy).x + e.yyx * mapa(p + e.yyx).x + e.yxy * mapa(p + e.yxy).x + e.xxx * mapa(p + e.xxx).x);
}

bool toca(vec3 ro, vec3 rd, out float t0, out float t1) {
  vec3 oc = ro - vec3(0.0, -0.9, 0.0);
  float b = dot(oc, rd), c = dot(oc, oc) - 19.0;
  float h = b * b - c;
  if (h < 0.0) return false;
  h = sqrt(h);
  t0 = max(0.0, -b - h);
  t1 = -b + h;
  return t1 > 0.0;
}

float sombra(vec3 ro, vec3 rd, float k) {
  float t0, t1;
  if (!toca(ro, rd, t0, t1)) return 1.0;
  float res = 1.0, t = max(t0, 0.02);
  for (int i = 0; i < 26; i++) {
    float h = mapa(ro + rd * t).x;
    res = min(res, k * h / t);
    t += clamp(h, 0.02, 0.45);
    if (res < 0.003 || t > t1) break;
  }
  return clamp(res, 0.0, 1.0);
}

float oclusion(vec3 p, vec3 n) {
  float o = 0.0, s = 1.0;
  for (int i = 1; i <= 4; i++) {
    float h = 0.05 * float(i);
    o += (h - mapa(p + n * h).x) * s;
    s *= 0.6;
  }
  return clamp(1.0 - 3.2 * o, 0.0, 1.0);
}

// Cielo: vac\xedo profundo arriba, con variaci\xf3n tonal lenta, y un ocaso suave en el horizonte
vec3 cielo(vec3 rd) {
  float y = rd.y;
  vec3 c = mix(NOCHE * 0.5, NOCHE * 1.5, smoothstep(-0.2, 0.6, y));
  c *= 0.75 + 0.5 * fbm(rd.xz / (abs(y) + 0.25) * 1.3, 3);
  float cerca = exp(-abs(y + 0.006) * 34.0);
  float lejos = exp(-abs(y + 0.01) * (7.0 - 2.5 * uMundo));
  c += AMBAR * (cerca * (0.32 + 0.38 * uMundo) + lejos * (0.06 + 0.14 * uMundo));
  c += vec3(0.04, 0.06, 0.14) * exp(-abs(y - 0.1) * 5.0) * (0.25 + 0.35 * uMundo);
  vec2 q = rd.xz / max(0.05, rd.y + 0.3) * 60.0;
  float estrella = step(0.996, hash(floor(q))) * smoothstep(0.12, 0.0, length(fract(q) - 0.5));
  c += estrella * smoothstep(0.3, 0.75, y) * 0.5;
  return c;
}

// Cielo sin estrellas ni ruido, para los reflejos de los metales (evita puntos sobre las varillas)
vec3 cieloLiso(vec3 rd) {
  float y = rd.y;
  vec3 c = mix(NOCHE * 0.5, NOCHE * 1.5, smoothstep(-0.2, 0.6, y));
  c += AMBAR * (exp(-abs(y + 0.006) * 34.0) * (0.32 + 0.38 * uMundo) + exp(-abs(y + 0.01) * 7.0) * (0.06 + 0.14 * uMundo));
  return c + FRIO * 0.05 * smoothstep(0.6, 1.0, dot(rd, L));
}

// Sierra al fondo de la bah\xeda: siluetas lejanas con bruma y borde \xe1mbar
vec3 fondo(vec3 rd) {
  vec3 c = cielo(rd);
  float az = atan(rd.x, -rd.z);
  float cresta = 0.004 + 0.022 * fbm(vec2(az * 7.0, 3.1), 3) * smoothstep(0.9, 0.2, abs(az + 0.35));
  if (rd.y > -0.004 && rd.y < cresta) {
    float b = smoothstep(cresta, cresta - 0.003, rd.y);
    vec3 roca = mix(vec3(0.03, 0.03, 0.05), AMBAR * 0.18, 0.35 + 0.3 * uMundo);
    roca += AMBAR * 0.35 * exp(-(cresta - rd.y) * 600.0);
    c = mix(c, roca, b);
  }
  return c;
}

// Niebla por alturas: m\xe1s densa cerca del mar, casi nula en el vac\xedo
float nieblaAltura(vec3 ro, vec3 rd, float t) {
  const float k = 0.16, d = 0.05;
  float h0 = ro.y - MAR, h1 = ro.y + rd.y * t - MAR;
  float dy = rd.y * t;
  float f = abs(dy) < 1e-3 ? exp(-k * h0) * t : (exp(-k * h0) - exp(-k * h1)) / (k * rd.y);
  return 1.0 - exp(-d * max(0.0, f));
}

// Agua: oscura, con el reflejo del ocaso en un camino estrecho; costa y barcas
vec3 agua(vec3 ro, vec3 rd, float t) {
  vec3 p = ro + rd * t;
  vec2 w = p.xz * 0.5;
  vec3 n = normalize(vec3((ruido(w * 3.0) - 0.5) * 0.1, 1.0, (ruido(w * 3.0 + 7.0) - 0.5) * 0.1));
  vec3 r = reflect(rd, n);
  float fres = 0.03 + 0.97 * pow(1.0 - max(0.0, dot(-rd, n)), 5.0);
  vec3 c = vec3(0.004, 0.011, 0.026) * (1.0 + 1.2 * uMundo) + cielo(r) * fres * 0.5;
  vec3 sol = normalize(vec3(0.08, 0.012, -1.0));
  float g = max(0.0, dot(r, sol));
  c += AMBAR * (pow(g, 900.0) * 2.6 + pow(g, 50.0) * 0.08) * (0.55 + 0.6 * uMundo);
  // Costa a la izquierda: roca oscura con una l\xednea de espuma
  // Solo se lee desde cerca del agua; desde el vac\xedo queda fundida en la bruma
  float cerca = smoothstep(-4.0, -11.0, ro.y);
  float tierra = fbm(p.xz * 0.045 + vec2(4.0, 2.0), 4) + smoothstep(6.0, -22.0, p.x) * 0.35 - 0.62;
  if (tierra > 0.0) c = mix(c, mix(vec3(0.016, 0.014, 0.018), vec3(0.05, 0.035, 0.03), fbm(p.xz * 0.6, 2)) * (0.7 + 0.6 * uMundo), cerca);
  c += vec3(0.5, 0.45, 0.4) * exp(-abs(tierra) * 60.0) * 0.08 * (0.5 + uMundo) * cerca;
  // Barcas: cascos oscuros
  return c;
}

// Una barca: silueta en el plano que la contiene (casco bajo y una vela triangular)
float barca(vec3 ro, vec3 rd, vec2 c, float k, float tMar) {
  float t = (c.y - ro.z) / rd.z;
  if (t <= 0.0 || t > tMar + 0.5) return 0.0;
  vec3 q = ro + rd * t;
  float x = q.x - c.x, y = q.y - MAR;
  float aa = 0.0015 * t;
  float casco = smoothstep(aa, -aa, abs(x) - (0.75 - max(0.0, -y) * 2.0) * k) * smoothstep(-0.04 * k - aa, -0.04 * k, y) * smoothstep(0.12 * k + aa, 0.12 * k, y);
  float h = (y - 0.12 * k) / (0.95 * k);
  float vela = step(0.0, h) * step(h, 1.0) * smoothstep(aa, -aa, x - 0.55 * k * (1.0 - h)) * smoothstep(-aa, aa, x + 0.04 * k);
  return max(casco, vela);
}

vec4 nubes(vec3 ro, vec3 rd, float t, float altura, float escala, int oct, float fuerza) {
  vec3 p = ro + rd * t;
  float d = fbm(p.xz * escala + vec2(3.0, 1.0) * altura, oct);
  float a = smoothstep(0.42, 0.78, d) * fuerza;
  // Se disuelven a lo lejos: sin bandas en el horizonte
  a *= exp(-t * 0.011);
  if (a < 0.01) return vec4(0.0);
  float s = altura < -7.0 ? sombra(p + vec3(0.0, 0.05, 0.0), L, 22.0) : 1.0;
  vec3 c = mix(vec3(0.006, 0.009, 0.018), vec3(0.07, 0.078, 0.1), smoothstep(0.45, 0.9, d) * s * (0.5 + 0.5 * uMundo));
  if (rd.y > 0.0) c = mix(vec3(0.012, 0.016, 0.03), AMBAR * 0.18, (0.1 + 0.55 * uMundo) * (1.0 - d));
  return vec4(c, a);
}

float aSegmento(vec3 ro, vec3 rd, vec3 a, vec3 b, out float tr) {
  vec3 d = b - a, w = ro - a;
  float rdd = dot(rd, d), dd = dot(d, d), den = max(1e-5, dd - rdd * rdd);
  float s = clamp((dot(d, w) - dot(rd, w) * rdd) / den, 0.0, 1.0);
  vec3 q = a + d * s;
  tr = max(0.0, dot(q - ro, rd));
  return length(ro + rd * tr - q);
}
float linea(vec3 ro, vec3 rd, vec3 a, vec3 b, float tHit) {
  float tr;
  float d = aSegmento(ro, rd, a, b, tr);
  float w = 0.0016 * tr + 0.0015;
  float g = exp(-d * d / (w * w)) + 0.18 * exp(-d * d / (36.0 * w * w));
  return g * (tr < tHit ? 1.0 : 0.25);
}

// Bronce, metal fr\xedo y esfera pulida: metales con reflejo tintado, rugosidad y contraluz
vec3 material(vec3 p, vec3 n, vec3 rd, float id, float t) {
  float sh = sombra(p + n * 0.012, L, 10.0);
  float ao = oclusion(p, n);
  float nv = max(0.0, dot(n, -rd));
  vec3 hv = normalize(L - rd), hr = normalize(RIM - rd);
  float dif = max(0.0, dot(n, L));
  vec3 f0;
  float rug, kd;
  if (id < 1.5) {
    // P\xe1tina: zonas mates y oscuras sobre el bronce
    float pat = smoothstep(0.45, 0.8, fbm(p.xy * 2.6 + p.z * 4.0, 3));
    f0 = mix(vec3(0.62, 0.42, 0.22), vec3(0.16, 0.14, 0.1), pat * 0.75);
    rug = mix(0.32, 0.7, pat);
    kd = 0.12 + 0.2 * pat;
  } else if (id < 2.5) {
    f0 = vec3(0.78, 0.8, 0.84); rug = 0.22; kd = 0.08;
  } else {
    f0 = vec3(0.86, 0.88, 0.92); rug = 0.06; kd = 0.18;
  }
  vec3 F = f0 + (1.0 - f0) * pow(1.0 - nv, 5.0);
  float e = mix(220.0, 14.0, rug);
  float sKey = pow(max(0.0, dot(n, hv)), e) * (e + 8.0) / 40.0;
  float sRim = pow(max(0.0, dot(n, hr)), e * 0.6) * (e + 8.0) / 60.0;
  vec3 r = reflect(rd, n);
  vec3 env = mix(cieloLiso(r), NOCHE * 2.0, rug * 0.6);
  // Rebote \xe1mbar desde abajo, cielo nocturno desde arriba
  vec3 amb = mix(AMBAR * (0.05 + 0.1 * uMundo), NOCHE * 2.2, n.y * 0.5 + 0.5) * ao;
  vec3 c = f0 * kd * (FRIO * dif * sh * 2.0 + amb * 2.0);
  c += F * FRIO * sKey * sh * 2.4;
  c += F * AMBAR * sRim * (0.9 + 0.6 * uMundo);
  c += F * env * (1.0 - rug * 0.7) * ao;
  // Contorno: el borde que mira al horizonte se enciende
  float contorno = pow(1.0 - nv, 3.0) * max(0.0, dot(n, RIM) + 0.35);
  c += AMBAR * contorno * 0.22 * ao;
  return c;
}

vec3 escena(vec3 ro, vec3 rd) {
  vec3 col = fondo(rd);
  float tMar = rd.y < 0.0 ? (MAR - ro.y) / rd.y : -1.0;
  if (tMar > 0.0) {
    vec3 a = agua(ro, rd, tMar);
    vec3 bruma = vec3(0.02, 0.03, 0.06) + AMBAR * (0.03 + 0.07 * uMundo) * smoothstep(-0.25, 0.0, rd.y);
    col = mix(a, bruma, nieblaAltura(ro, rd, tMar));
  }
  // Dos capas: el manto de nubes y velos altos m\xe1s tenues
  float tN = (NUBES - ro.y) / rd.y;
  if (tN > 0.0 && (tMar < 0.0 || tN < tMar)) {
    vec4 n = nubes(ro, rd, tN, NUBES, 0.075, 4, 0.92);
    col = mix(col, n.rgb, n.a);
  }
  float tV = (VELOS - ro.y) / rd.y;
  if (tV > 0.0 && (tMar < 0.0 || tV < tMar)) {
    vec4 n = nubes(ro, rd, tV, VELOS, 0.05, 3, 0.22);
    col = mix(col, n.rgb, n.a);
  }
  // Barcas: casco y vela recortados a contraluz sobre el camino de luz
  // Solo desde cerca del agua: desde el vac\xedo quedan bajo la bruma y las nubes
  float cercaMar = smoothstep(-4.0, -11.0, ro.y);
  if (tMar > 0.0 && cercaMar > 0.0) {
    col = mix(col, vec3(0.012, 0.01, 0.01), barca(ro, rd, vec2(3.3, -24.0), 1.0, tMar) * cercaMar);
    col = mix(col, vec3(0.012, 0.01, 0.01), barca(ro, rd, vec2(-6.5, -46.0), 1.25, tMar) * 0.85 * cercaMar);
  }

  // El haz cenital: luz fr\xeda que cae sobre la estructura atravesando el vac\xedo
  float tr;
  // Se desvanece hacia los dos extremos: sin bordes circulares
  vec3 ha = S + L * 7.0, hb = S - L * 4.0, hd = hb - ha, hw = ro - ha;
  float hrd = dot(rd, hd), hs = clamp((dot(hd, hw) - dot(rd, hw) * hrd) / max(1e-5, dot(hd, hd) - hrd * hrd), 0.0, 1.0);
  vec3 hq = ha + hd * hs;
  tr = max(0.0, dot(hq - ro, rd));
  float dh = length(ro + rd * tr - hq);
  float haz = (exp(-dh * dh / 1.4) * 0.05 + exp(-dh * dh / 0.25) * 0.035) * pow(sin(3.14159 * hs), 2.0) * smoothstep(2.5, 6.0, tr);

  float tHit = 1e5, t0, t1;
  if (toca(ro, rd, t0, t1)) {
    float t = t0;
    vec2 h = vec2(1.0, 0.0);
    for (int i = 0; i < 90; i++) {
      h = mapa(ro + rd * t);
      if (h.x < 0.00035 * t || t > t1) break;
      t += h.x;
    }
    // Solo cuenta como superficie si la marcha ha convergido de verdad
    if (t < t1 && h.x < 0.002 * t) {
      tHit = t;
      vec3 p = ro + rd * t, n = normal(p);
      vec3 c = material(p, n, rd, h.y, t);
      col = mix(c, NOCHE, 1.0 - exp(-t * 0.012));
    }
  }
  // Varillas del tri\xe1ngulo: cobertura anal\xedtica seg\xfan el tama\xf1o del p\xedxel (sin dientes de sierra)
  for (int i = 0; i < 3; i++) {
    vec3 va = i == 0 ? MA : (i == 1 ? MB : MC);
    vec3 vb = i == 0 ? MB : (i == 1 ? MC : MA);
    float tv;
    float dv = aSegmento(ro, rd, va, vb, tv);
    const float RV = 0.021;
    float pix = 1.2 * tv / (uRes.y * uFoco);
    float cov = smoothstep(RV + pix, RV - pix, dv);
    if (cov > 0.002 && tv < tHit) {
      vec3 q = ro + rd * tv;
      vec3 ab = vb - va;
      vec3 cq = va + ab * clamp(dot(q - va, ab) / dot(ab, ab), 0.0, 1.0);
      vec3 nv = normalize(q - cq + rd * -0.0001);
      vec3 cr = material(cq + nv * RV, nv, rd, 2.0, tv);
      col = mix(col, mix(cr, NOCHE, 1.0 - exp(-tv * 0.012)), cov);
    }
  }
  col += FRIO * haz * (tr < tHit ? 1.0 : 0.5) * (1.0 - 0.6 * uMundo);

  if (uGeo.x + uGeo.y + uGeo.z + uGeo.w > 0.001) {
    vec3 oro = vec3(1.0, 0.82, 0.48);
    float g = 0.0;
    g += uGeo.x * (linea(ro, rd, vec3(0.0, 4.2, 0.0), vec3(0.0, -5.6, 0.0), tHit) + linea(ro, rd, vec3(-3.6, 1.0, 0.0), vec3(3.6, 1.0, 0.0), tHit));
    g += uGeo.y * (linea(ro, rd, MA, MB, tHit) + linea(ro, rd, MB, MC, tHit) + linea(ro, rd, MC, MA, tHit));
    float tz = (S.z + 0.02 - ro.z) / rd.z;
    if (tz > 0.0) {
      vec3 q = ro + rd * tz;
      float d = abs(length(q.xy - S.xy) - 0.5);
      float w = 0.0016 * tz + 0.0015;
      g += uGeo.z * (exp(-d * d / (w * w)) + 0.18 * exp(-d * d / (36.0 * w * w))) * (tz < tHit ? 1.0 : 0.25);
    }
    g += uGeo.w * (linea(ro, rd, MA, S, tHit) + linea(ro, rd, MB, S, tHit) + linea(ro, rd, MC, S, tHit));
    float dn = aSegmento(ro, rd, S, S, tr);
    g += uGeo.w * exp(-dn * dn / 0.03) * 0.7;
    col += oro * g * 1.3;
  }
  return col;
}

vec3 rayo(vec3 f, vec3 r, vec3 u, vec2 uv) { return normalize(f * uFoco + r * uv.x + u * uv.y); }

void main() {
  vec2 uv = (gl_FragCoord.xy - 0.5 * uRes) / uRes.y;
  float v = gl_FragCoord.y / uRes.y;
  float banda = 0.1;
  float wA = mix(1.0, smoothstep(uCostura - banda, uCostura + banda, v), uDual);
  vec3 col = vec3(0.0);
  if (wA > 0.001) col += wA * escena(aPos, rayo(aFwd, aRight, aUp, uv));
  if (wA < 0.999) col += (1.0 - wA) * escena(bPos, rayo(bFwd, bRight, bUp, uv));
  col *= 1.0 - 0.42 * dot(uv * vec2(0.75, 0.9), uv * vec2(0.75, 0.9));
  col = col * (2.51 * col + 0.03) / (col * (2.43 * col + 0.59) + 0.14);
  col = pow(clamp(col, 0.0, 1.0), vec3(1.0 / 2.2));
  col += (hash(gl_FragCoord.xy) - 0.5) * 0.01;
  color = vec4(col, 1.0);
}`,m=e=>{let a=Math.hypot(e[0],e[1],e[2])||1;return[e[0]/a,e[1]/a,e[2]/a]},p=(e,a)=>[e[1]*a[2]-e[2]*a[1],e[2]*a[0]-e[0]*a[2],e[0]*a[1]-e[1]*a[0]];function f(e,a){let o=m([a[0]-e[0],a[1]-e[1],a[2]-e[2]]),t=m(p(o,[0,1,0])),r=p(t,o);return{pos:e,fwd:o,right:t,up:r}}function v(e,a,o){let t=e.createShader(a);if(e.shaderSource(t,o),e.compileShader(t),!e.getShaderParameter(t,e.COMPILE_STATUS))throw Error(e.getShaderInfoLog(t)??"shader");return t}let h=["El punto imposible","Dos mundos","La geometría del silencio"],x=["El punto","Dos mundos","Geometría"],b=["I","II","III"],g=[0,-.6,0],y=(e,a,o)=>Math.min(o,Math.max(a,e)),M=e=>e*Math.PI/180,j=(e,a,o)=>[e[0]+(a[0]-e[0])*o,e[1]+(a[1]-e[1])*o,e[2]+(a[2]-e[2])*o],w=(e,a,o=1)=>[[g[0]+8.4*o*Math.cos(M(a))*Math.sin(M(e)),g[1]+8.4*o*Math.sin(M(a)),g[2]+8.4*o*Math.cos(M(a))*Math.cos(M(e))],g],z=e=>{let a=[0,-13.8,18],o=Math.atan(.378/e);return[a,[0,a[1]+20*Math.sin(o),a[2]-20*Math.cos(o)]]},A=[[[0,8,5.8],[0,-1,0]],[[0,.4,10.5],[0,-1.3,0]],[[0,-7.9,15],[0,-3.4,-6]],z(1.6)],R=t.g.dali,C=t.g.max;e.s(["Imposible",0,function(){let[e,r]=(0,o.useState)(0),[n,l]=(0,o.useState)(R),[c,m]=(0,o.useState)(!0),[p,M]=(0,o.useState)(0),[L,q]=(0,o.useState)(0),[N,F]=(0,o.useState)(!0),[E,S]=(0,o.useState)(null),V=(0,o.useRef)(null),k=(0,o.useRef)(null),I=(0,o.useRef)({momento:0,az:0,el:R,dual:1,m:0,paso:0,geo:1,elF:R,mF:0,pos:w(0,R)[0],obj:g,dualV:1,mundoV:0,geoV:[0,0,0,0],quieto:!1,visible:!1,raf:0,ultimo:0,escala:1,lentos:0,arrastre:null});(0,o.useEffect)(()=>{let e=I.current,a=V.current,o=function(e){let a,o=e.getContext("webgl2",{antialias:!1,alpha:!1,powerPreference:"high-performance",preserveDrawingBuffer:!1});if(!o)return null;try{if(a=o.createProgram(),o.attachShader(a,v(o,o.VERTEX_SHADER,d)),o.attachShader(a,v(o,o.FRAGMENT_SHADER,u)),o.linkProgram(a),!o.getProgramParameter(a,o.LINK_STATUS))return null}catch{return null}o.useProgram(a);let t=o.createBuffer();o.bindBuffer(o.ARRAY_BUFFER,t),o.bufferData(o.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),o.STATIC_DRAW);let r=o.getAttribLocation(a,"p");o.enableVertexAttribArray(r),o.vertexAttribPointer(r,2,o.FLOAT,!1,0,0);let n={res:o.getUniformLocation(a,"uRes"),dual:o.getUniformLocation(a,"uDual"),costura:o.getUniformLocation(a,"uCostura"),mundo:o.getUniformLocation(a,"uMundo"),geo:o.getUniformLocation(a,"uGeo"),foco:o.getUniformLocation(a,"uFoco"),aPos:o.getUniformLocation(a,"aPos"),aFwd:o.getUniformLocation(a,"aFwd"),aRight:o.getUniformLocation(a,"aRight"),aUp:o.getUniformLocation(a,"aUp"),bPos:o.getUniformLocation(a,"bPos"),bFwd:o.getUniformLocation(a,"bFwd"),bRight:o.getUniformLocation(a,"bRight"),bUp:o.getUniformLocation(a,"bUp")};return{medir(a){let t=Math.max(1,Math.round(e.clientWidth*a)),r=Math.max(1,Math.round(e.clientHeight*a));(e.width!==t||e.height!==r)&&(e.width=t,e.height=r),o.viewport(0,0,t,r)},pintar(a){o.uniform2f(n.res,e.width,e.height),o.uniform3fv(n.aPos,a.a.pos),o.uniform3fv(n.aFwd,a.a.fwd),o.uniform3fv(n.aRight,a.a.right),o.uniform3fv(n.aUp,a.a.up),o.uniform3fv(n.bPos,a.b.pos),o.uniform3fv(n.bFwd,a.b.fwd),o.uniform3fv(n.bRight,a.b.right),o.uniform3fv(n.bUp,a.b.up),o.uniform1f(n.dual,a.dual),o.uniform1f(n.costura,a.costura),o.uniform1f(n.mundo,a.mundo),o.uniform4fv(n.geo,a.geo),o.uniform1f(n.foco,a.foco),o.drawArrays(o.TRIANGLES,0,3)},liberar(){o.deleteBuffer(t),o.deleteProgram(a),o.getExtension("WEBGL_lose_context")?.loseContext()}}}(a),t=matchMedia("(prefers-reduced-motion: reduce)");e.quieto=t.matches;let r=()=>Math.min(Math.min(devicePixelRatio||1,2),Math.sqrt(45e4/Math.max(1,a.clientWidth*a.clientHeight)));e.escala=r(),S(!!o);let n=()=>{if(!o)return;let t=1.6*Math.min(1,a.clientWidth/Math.max(1,a.clientHeight)/1.5),r=f(e.pos,e.obj),n=z(t),l=f(n[0],n[1]);o.pintar({a:r,b:l,dual:e.dualV,costura:.38,mundo:e.mundoV,geo:e.geoV,foco:t})},l=a=>{e.raf=0;let t=e.ultimo?Math.min(.1,(a-e.ultimo)/1e3):1/60;e.ultimo=a;let r=e.quieto?1:1-Math.exp(-(3.2*t)),s=0,c=(e,a,o=r)=>{let t=a-e;return 1e-4>Math.abs(t)?a:(s=Math.max(s,Math.abs(t)),e+t*o)},[i,d]=(()=>{if(1===e.momento){let a,o,t,r;return a=y(e.m,0,1)*(A.length-1),o=Math.min(A.length-2,Math.floor(a)),r=(t=a-o)*t*(3-2*t),[j(A[o][0],A[o+1][0],r),j(A[o][1],A[o+1][1],r)]}return 2===e.momento?w(e.az,Math.min(e.el,24),1.18):w(e.az,e.el)})();e.pos=[c(e.pos[0],i[0]),c(e.pos[1],i[1]),c(e.pos[2],i[2])],e.obj=[c(e.obj[0],d[0]),c(e.obj[1],d[1]),c(e.obj[2],d[2])],e.dualV=c(e.dualV,0===e.momento&&e.dual?1:0),e.mundoV=c(e.mundoV,1===e.momento?e.m:0===e.momento?.35:.2);let u=2===e.momento&&e.geo?e.paso:-1;e.geoV=[0,1,2,3].map(a=>c(e.geoV[a],+(u>=a),e.quieto?1:1-Math.exp(-(2.2*t)))),t>.028&&!e.quieto?++e.lentos>8&&e.escala>.5&&(e.escala*=.82,e.lentos=0,o?.medir(e.escala)):e.lentos=Math.max(0,e.lentos-1),n(),s>0&&e.visible&&(e.raf=requestAnimationFrame(l))},s=()=>{!e.raf&&e.visible&&(e.ultimo=0,e.raf=requestAnimationFrame(l))};k.current={despertar:s};let c=()=>{e.escala=r(),o?.medir(e.escala),n()};c();let i=new ResizeObserver(c);i.observe(a);let m=new IntersectionObserver(([a])=>{e.visible=a.isIntersecting,e.visible&&s()});m.observe(a);let p=()=>{e.quieto=t.matches,s()};t.addEventListener("change",p);let h=e=>{e.preventDefault(),S(!1)};return a.addEventListener("webglcontextlost",h),()=>{i.disconnect(),m.disconnect(),t.removeEventListener("change",p),a.removeEventListener("webglcontextlost",h),cancelAnimationFrame(e.raf),e.raf=0,k.current=null,o?.liberar()}},[]),(0,o.useEffect)(()=>{Object.assign(I.current,{momento:e,el:n,dual:+!!c,m:p,paso:L,geo:+!!N}),k.current?.despertar()},[e,n,c,p,L,N]);let D=()=>{I.current.az=0,l(R),m(!0),M(0),q(0),F(!0),k.current?.despertar()},P=()=>I.current.arrastre=null,U=a=>1===e?M(y(a,0,1)):l(y(a,0,1)*C),B=(0,o.useRef)(!1),O=a=>{if("pointerdown"===a.type){B.current=!0;try{a.currentTarget.setPointerCapture(a.pointerId)}catch{}}else if(!B.current)return;let o=a.currentTarget.getBoundingClientRect(),t=(a.clientY-o.top)/o.height;U(1===e?t:1-t)},H=t.g.tramos.find(e=>n<=e.hasta)??t.g.tramos[t.g.tramos.length-1],$=Math.round(n-3),T=.08+.87*p,G=t.w.find(e=>T<e.hasta),_=t.V.pasos[L],Y=1===e?`${G.nombre}, luz ${s(T)} por ciento`:`${Math.round(n)} grados sobre la estructura`,K=0===e?`Estructura suspendida vista desde ${Math.round(n)} grados${c?"; la bahía, abajo, casi de frente":"; toda la escena con la misma mirada"}.`:1===e?`Descenso de la mirada: ${G.nombre.toLowerCase()}.`:`Geometr\xeda de la estructura: ${N?t.V.pasos.slice(0,L+1).map(e=>e.nombre.toLowerCase()).join(", "):"sin líneas"}.`;return(0,a.jsxs)("section",{id:"perspectiva-imposible",className:"pi-sala","data-momento":e,"data-gl":!1===E?"no":"si","aria-labelledby":"pi-titulo","aria-roledescription":"instalación",children:[(0,a.jsxs)("div",{className:"pi-escena",children:[(0,a.jsx)("canvas",{ref:V,className:"pi-lienzo",tabIndex:0,role:"img","aria-label":`${K} Flechas para cambiar el punto de vista; Inicio para restablecerlo.`,onKeyDown:a=>{let o={ArrowUp:1,ArrowDown:-1}[a.key],t={ArrowLeft:-1,ArrowRight:1}[a.key];if(o)1===e?M(e=>y(e-.05*o,0,1)):l(e=>y(e+4*o,0,C));else if(t&&1!==e)I.current.az=y(I.current.az+8*t,-70,70),k.current?.despertar();else{if("Home"!==a.key&&"0"!==a.key)return;D()}a.preventDefault()},onPointerDown:e=>{Object.assign(I.current,{elF:n,mF:p}),I.current.arrastre={x:e.clientX,y:e.clientY,tipo:e.pointerType};try{e.currentTarget.setPointerCapture(e.pointerId)}catch{}},onPointerMove:a=>{let o=I.current.arrastre;if(!o)return;let t=a.clientX-o.x,r=a.clientY-o.y;o.x=a.clientX,o.y=a.clientY;let n=a.currentTarget.clientHeight||500;if(1!==e&&(I.current.az=y(I.current.az-.25*t,-70,70)),"mouse"===o.tipo){let a=I.current;1===e?(a.mF=y(a.mF+r/(1.4*n),0,1),M(Math.round(100*a.mF)/100)):(a.elF=y(a.elF+r/n*90,0,C),l(Math.round(a.elF)))}k.current?.despertar()},onPointerUp:P,onPointerCancel:P}),(0,a.jsx)("div",{className:"pi-alternativa","aria-hidden":"true",children:(0,a.jsx)("svg",{viewBox:"-50 -40 100 80",preserveAspectRatio:"xMidYMid slice",children:(0,a.jsxs)("g",{className:"pi-alt-cruz",children:[(0,a.jsx)("path",{d:"M-26 -10 L26 -10 M0 -22 L0 18"}),(0,a.jsx)("path",{d:"M-25 -9 L25 -9 L0 16 Z",className:"pi-alt-tri"}),(0,a.jsx)("circle",{cx:"0",cy:"-12",r:"3.4",className:"pi-alt-esf"})]})})}),(0,a.jsx)("div",{className:"pi-costura","aria-hidden":"true","data-on":0===e&&c}),(0,a.jsxs)("header",{className:"pi-cabeza",children:[(0,a.jsx)("p",{className:"pi-ante",children:"Instalación · escena 3D"}),(0,a.jsx)("h2",{id:"pi-titulo",children:"La perspectiva imposible"}),(0,a.jsx)("div",{className:"pi-momentos",role:"group","aria-label":"Momento",children:h.map((o,t)=>(0,a.jsxs)("button",{type:"button","aria-label":o,"aria-pressed":e===t,onClick:()=>r(t),children:[(0,a.jsx)("span",{"aria-hidden":"true",children:b[t]})," ",(0,a.jsx)("b",{className:"pi-largo",children:o}),(0,a.jsx)("b",{className:"pi-corto","aria-hidden":"true",children:x[t]})]},o))})]}),2!==e?(0,a.jsxs)("div",{className:"pi-rail",role:"slider",tabIndex:0,"aria-orientation":"vertical","aria-label":1===e?"Descenso de la mirada, del vacío a la bahía":"Elevación de la mirada","aria-valuemin":0,"aria-valuemax":1===e?100:C,"aria-valuenow":1===e?Math.round(100*p):Math.round(n),"aria-valuetext":Y,onPointerDown:O,onPointerMove:O,onPointerUp:()=>B.current=!1,onPointerCancel:()=>B.current=!1,onKeyDown:a=>{let o={ArrowUp:1,ArrowRight:1,ArrowDown:-1,ArrowLeft:-1}[a.key];if(o&&1===e)M(e=>y(e-.05*o,0,1));else if(o)l(e=>y(e+4*o,0,C));else if("Home"===a.key)U(+(1!==e));else{if("End"!==a.key)return;U(+(1===e))}a.preventDefault()},children:[(0,a.jsx)("span",{className:"pi-rail__via"}),0===e?(0,a.jsx)("span",{className:"pi-rail__dali",style:{top:`${(1-R/C)*100}%`},title:"Mirada de Dalí"}):null,(0,a.jsx)("span",{className:"pi-rail__asa",style:{top:`${(1===e?p:1-n/C)*100}%`},children:(0,a.jsx)("i",{children:1===e?G.nombre:`${Math.round(n)}\xb0`})})]}):null,(0,a.jsxs)("div",{className:"pi-acciones",children:[0===e?(0,a.jsx)("button",{type:"button","aria-pressed":!c,onClick:()=>m(!c),children:c?"Una sola mirada":"Como en el cuadro"}):null,2===e?(0,a.jsx)("button",{type:"button","aria-pressed":N,onClick:()=>F(!N),children:N?"Ocultar la geometría":"Mostrar la geometría"}):null,(0,a.jsxs)("button",{type:"button",className:"pi-restablecer",onClick:D,"aria-label":"Restablecer la vista",children:[(0,a.jsx)("svg",{viewBox:"0 0 24 24","aria-hidden":"true",children:(0,a.jsx)("path",{d:"M4 12a8 8 0 1 0 2.3-5.6M4 4v4h4"})}),(0,a.jsx)("span",{children:"Vista original"})]})]})]}),(0,a.jsxs)("div",{className:"pi-cartela",children:[(0,a.jsxs)("div",{className:"pi-texto","aria-live":"polite",children:[(0,a.jsxs)("p",{className:"pi-n",children:[b[e]," · ",h[e]]}),0===e?(0,a.jsxs)(a.Fragment,{children:[(0,a.jsx)("h3",{children:$>10&&c?`La estructura a ${Math.round(n)}\xb0, la bah\xeda a 3\xb0`:c?"Las dos miradas coinciden":`Una sola mirada, a ${Math.round(n)}\xb0`}),(0,a.jsx)("p",{children:H.texto}),c?(0,a.jsx)("p",{className:"pi-dato",children:$>10?"Imposible: ningún punto de vista ve así las dos cosas a la vez. Pulsa «Una sola mirada» para unirlas.":"Con la mirada baja, la escena vuelve a ser posible."}):(0,a.jsx)("p",{className:"pi-dato",children:"Con una sola cámara, la bahía también se ve desde arriba: el cuadro no lo hace."})]}):null,1===e?(0,a.jsxs)(a.Fragment,{children:[(0,a.jsx)("h3",{children:G.nombre}),(0,a.jsx)("p",{children:G.texto}),(0,a.jsxs)("p",{className:"pi-dato",children:["Luz medida en la franja equivalente de la reproducción: ",(0,a.jsxs)("b",{children:[s(T)," ","%"]})," · media arriba ",t.a.arriba," ","%, abajo ",t.a.abajo," ","%"]})]}):null,2===e?(0,a.jsxs)(a.Fragment,{children:[(0,a.jsx)("h3",{children:_.nombre}),(0,a.jsxs)("p",{children:[(0,a.jsx)("span",{className:"pi-etiqueta","data-tipo":_.tipo,children:"documentado"===_.tipo?"Documentado":"Interpretación"})," ",_.texto]}),L===t.V.pasos.length-1?(0,a.jsxs)("blockquote",{className:"pi-cita",children:[(0,a.jsx)("p",{children:t.V.cita}),(0,a.jsx)("footer",{children:t.V.citaFuente})]}):null]}):null]}),2===e?(0,a.jsx)("div",{className:"pi-pasos",role:"group","aria-label":"Geometría, paso a paso",children:t.V.pasos.map((e,o)=>(0,a.jsxs)("button",{type:"button","aria-pressed":L===o,onClick:()=>q(o),children:[(0,a.jsx)("span",{"aria-hidden":"true",children:o+1})," ",e.nombre]},e.id))}):null,2===e?(0,a.jsxs)("figure",{className:"pi-lamina",children:[(0,a.jsx)(i,{paso:N?L:-1,fundido:.35*!!N}),(0,a.jsxs)("figcaption",{children:["Las mismas guías sobre la pintura",N?"":" (ocultas)","."]})]}):null,(0,a.jsxs)("details",{className:"pi-notas",children:[(0,a.jsx)("summary",{children:"Documentado e interpretación"}),(0,a.jsxs)("p",{children:[(0,a.jsx)("b",{children:"Documentado."})," ",0===e?t.g.documentado:1===e?t.f:"En un boceto del cuadro, un triángulo representa el cuerpo de Cristo y un círculo ocupa el lugar de la cabeza; Dalí relacionó la imagen con el núcleo del átomo."]}),(0,a.jsxs)("p",{children:[(0,a.jsx)("b",{children:"Interpretación."})," ",0===e?t.g.interpretacion:1===e?t.e:t.V.interpretacion]}),(0,a.jsx)("p",{children:"La escena 3D es una abstracción original de MANIFESTO: dos vigas, el triángulo y la esfera del boceto. No representa el cuerpo de Cristo."})]})]})]})}],4168)},82731,e=>{"use strict";var a=e.i(71645);e.s(["FundidoEstados",0,function(){return(0,a.useEffect)(()=>{if(window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;let e=document.querySelectorAll(".mu-sala [aria-live]"),a=new WeakSet,o=new MutationObserver(e=>{for(let o of e){let e=(o.target instanceof HTMLElement?o.target:o.target.parentElement)?.closest(".mu-sala [aria-live]");!e||a.has(e)||(a.add(e),requestAnimationFrame(()=>{a.delete(e),e.classList.remove("mu-fundido"),e.offsetWidth,e.classList.add("mu-fundido")}))}});return e.forEach(e=>o.observe(e,{childList:!0,subtree:!0,characterData:!0})),()=>o.disconnect()},[]),null}])},26980,e=>{"use strict";e.s(["x",0,{base:"/cristo-dali/cristo",anchos:[400,800],width:800,height:1426,ratio:1.7825,alt:"Cristo de San Juan de la Cruz, de Dalí: un Cristo crucificado visto desde arriba, con la cabeza inclinada y sin rostro visible, flota sobre una bahía de Port Lligat con una barca y dos pescadores bajo un cielo de nubes."},"a",0,{arriba:11,abajo:24},"w",0,[{hasta:.4,nombre:"El espacio oscuro",texto:"Arriba, la cruz flota en un negro casi total. La única luz cae sobre el cuerpo y el travesaño; no hay suelo ni cielo."},{hasta:.64,nombre:"El umbral",texto:"El tronco se apaga justo donde empiezan las nubes. Allí termina la sombra y empieza el mundo que se puede habitar."},{hasta:1.01,nombre:"La bahía de Port Lligat",texto:"Abajo, una bahía con una barca y dos pescadores, a una luz tranquila de atardecer. Es un lugar real, mirado desde muy arriba."}],"f",0,"Glasgow Life señala que el espectador mira a la vez hacia el agua y hacia abajo, sobre Cristo. Las figuras de los pescadores se basan en dos obras: un cuadro de Louis Le Nain y un estudio de Velázquez.","e",0,"Que el cuadro sean «dos mundos» (el oscuro, el luminoso) es una lectura de esta página; el brillo es medido sobre la reproducción, no sobre el lienzo.","V",0,{manoIzq:{x:.125,y:.112},manoDer:{x:.875,y:.109},pies:{x:.504,y:.393},cabeza:{x:.52,y:.302,r:.07},ejeX:.5,ejeY:.112,pasos:[{id:"ejes",nombre:"Los ejes",texto:"Dos líneas se cruzan: el eje vertical del tronco y el horizontal de los brazos. Es la cruz reducida a su esquema.",tipo:"interpretacion"},{id:"triangulo",nombre:"El triángulo",texto:"En un boceto preparatorio, un triángulo representa el cuerpo de Cristo. Aquí se apoya en las dos manos y en los pies.",tipo:"documentado"},{id:"circulo",nombre:"El círculo",texto:"En el mismo boceto, un círculo ocupa el lugar de la cabeza. Aquí se traza sobre la cabeza inclinada, la única parte del rostro que no vemos.",tipo:"documentado"},{id:"nucleo",nombre:"El núcleo",texto:"Dalí creía que Cristo representaba el núcleo del átomo y lo llamó «misticismo nuclear». Triángulo, círculo y ejes se reúnen en un solo punto.",tipo:"documentado"}],cita:"Dalí anotó bajo el boceto que en 1950 tuvo un «sueño cósmico» en el que vio esta imagen en color y que, en el sueño, representaba el núcleo del átomo. Después ese núcleo cobró para él un sentido metafísico: la unidad misma del universo, el Cristo.",citaFuente:"Paráfrasis de MANIFESTO a partir de la transcripción en inglés que da Glasgow Life de la nota de Dalí en el boceto PR.1980.18. No se ha localizado el texto original.",interpretacion:"El boceto es un documento; las líneas que se trazan sobre el cuadro acabado son de MANIFESTO. Dalí no marcó estas guías en la obra final, y la posición exacta del triángulo y del círculo sobre ella es una medida nuestra, no suya."},"d",0,[12,13,15,31,35,22,22,17,17,14,10,8,9,9,8,7,6,5,5,5,4,4,4,6,8,10,20,21,23,30,32,35,32,27,26,34,33,15,19,21],"g",0,{min:0,max:74,dali:58,tramos:[{hasta:18,texto:"A ras de la cruz, es un crucificado de frente: dos brazos y un tronco vertical, como en cualquier cruz."},{hasta:48,texto:"Al subir la mirada, el travesaño se aplana y el tronco empieza a alejarse: sus bordes convergen hacia abajo."},{hasta:75,texto:"Casi desde arriba, el travesaño queda ancho y cercano, y el tronco huye hacia un punto de fuga bajo: es la mirada que elige el cuadro."}],documentado:"Dalí contó que el cuadro nació de un dibujo de la crucifixión de San Juan de la Cruz, visto desde arriba, y de un sueño en el que Cristo flotaba sobre la bahía de Port Lligat. Según Glasgow, el modelo, un especialista de cine, posó colgado del techo.",interpretacion:"Esta escena es un modelo geométrico de MANIFESTO: una cruz de bloques vista desde distintas alturas. No reconstruye la figura ni calcula la perspectiva exacta del cuadro; sirve para ver por qué la mirada «desde arriba» hace caer el tronco y concentra la luz en el travesaño."}])}]);