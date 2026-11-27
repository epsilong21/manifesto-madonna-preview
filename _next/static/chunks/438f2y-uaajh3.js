(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,74344,e=>{"use strict";var a=e.i(43476),t=e.i(71645),r=e.i(41069),n=e.i(91206),o=e.i(38319);e.s(["Epilogo",0,function(){let e=(0,t.useRef)(null),s=(0,t.useMemo)(()=>(0,n.V)(),[]);(0,o.f)(e,.8);let l=(e,t)=>(0,a.jsx)("g",{className:e,filter:t,children:s.map((e,t)=>(0,a.jsx)("path",{d:e,fillRule:"evenodd"},t))});return(0,a.jsx)("section",{ref:e,className:"bc-epi","aria-labelledby":"bc-epi-t",children:(0,a.jsxs)("div",{className:"bc-epi__fijo",children:[(0,a.jsx)("span",{className:"bc-epi__suelo","aria-hidden":"true"}),(0,a.jsxs)("span",{className:"bc-epi__cables","aria-hidden":"true",children:[(0,a.jsx)("i",{}),(0,a.jsx)("i",{}),(0,a.jsx)("i",{})]}),(0,a.jsxs)("svg",{className:"bc-epi__muro",viewBox:"-0.66 -0.14 1.32 1.3",preserveAspectRatio:"xMidYMid meet","aria-hidden":"true",children:[(0,a.jsxs)("defs",{children:[(0,a.jsx)("filter",{id:"bc-epi-nit",x:"-20%",y:"-20%",width:"140%",height:"140%",children:(0,a.jsx)("feGaussianBlur",{stdDeviation:"0.004"})}),(0,a.jsx)("filter",{id:"bc-epi-pen",x:"-30%",y:"-30%",width:"160%",height:"160%",children:(0,a.jsx)("feGaussianBlur",{stdDeviation:"0.022"})}),(0,a.jsx)("filter",{id:"bc-epi-res",x:"-40%",y:"-40%",width:"180%",height:"180%",children:(0,a.jsx)("feGaussianBlur",{stdDeviation:"0.045"})})]}),l("bc-epi__sombra","url(#bc-epi-nit)"),l("bc-epi__sombra-difusa","url(#bc-epi-pen)"),l("bc-epi__halo","url(#bc-epi-res)"),l("bc-epi__negativo","url(#bc-epi-nit)")]}),(0,a.jsxs)("div",{className:"bc-epi__texto",children:[(0,a.jsx)("h2",{id:"bc-epi-t",className:"bc-epi__h",children:r.m.titulo}),(0,a.jsx)("p",{children:r.m.linea}),(0,a.jsxs)("a",{className:"bc-bajar",href:"#bc-titulo",children:["↑ ",r.m.volver]})]})]})})}])},98363,e=>{"use strict";var a=e.i(43476),t=e.i(71645),r=e.i(41069),n=e.i(65258);let o=`#version 300 es
void main(){ vec2 p = vec2(float((gl_VertexID << 1) & 2), float(gl_VertexID & 2)); gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0); }`,s=`#version 300 es
precision highp float;
uniform vec2 uRes;
uniform float uUnit;
uniform vec2 uLuz;
uniform float uRadio, uInt, uAmb, uAp, uTen, uAltar, uSom;
out vec4 fragColor;

// ── Escena ──
const vec3 CAM = vec3(0.0, 0.3, 4.3);
const float FOCAL = 3.05;
const float Z_MURO = -0.95;
const float Y_SUELO = -1.08;
const vec3 CENTRO = vec3(-0.06, 0.02, 0.04); // esfera que contiene la figura
const float RADIO_F = 0.98;
const vec3 ANCLA = vec3(0.0, 0.83, 0.0); // punto de suspensi\xf3n
const vec3 CENIT = vec3(0.04, 2.6, 0.3); // luz cenital del suelo

vec3 LUZ;
int ZERO; // 0 en tiempo de ejecuci\xf3n, desconocido al compilar: los bucles se quedan como bucles y el shader compila mucho m\xe1s r\xe1pido

// ── Ruido ──
float hash3(vec3 p){ p = fract(p * 0.3183099 + 0.1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
float vn(vec3 x){
  vec3 i = floor(x), f = fract(x); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(mix(hash3(i), hash3(i + vec3(1,0,0)), f.x), mix(hash3(i + vec3(0,1,0)), hash3(i + vec3(1,1,0)), f.x), f.y),
             mix(mix(hash3(i + vec3(0,0,1)), hash3(i + vec3(1,0,1)), f.x), mix(hash3(i + vec3(0,1,1)), hash3(i + vec3(1,1,1)), f.x), f.y), f.z);
}
float h2(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }

// ── Primitivas ──
float sdEll(vec3 p, vec3 r){ float k0 = length(p / r); float k1 = length(p / (r * r)); return k0 * (k0 - 1.0) / k1; }
float sdRC(vec3 p, vec3 a, vec3 b, float r1, float r2){
  vec3 ba = b - a; float l2 = dot(ba, ba); float rr = r1 - r2; float a2 = l2 - rr * rr; float il2 = 1.0 / l2;
  vec3 pa = p - a; float y = dot(pa, ba); float z = y - l2; vec3 xv = pa * l2 - ba * y; float x2 = dot(xv, xv);
  float y2 = y * y * l2; float z2 = z * z * l2; float k = sign(rr) * rr * rr * x2;
  if (sign(z) * a2 * z2 > k) return sqrt(x2 + z2) * il2 - r2;
  if (sign(y) * a2 * y2 < k) return sqrt(x2 + y2) * il2 - r1;
  return (sqrt(x2 * a2 * il2) + y * rr) * il2 - r1;
}
float smin(float a, float b, float k){ float h = clamp(0.5 + 0.5 * (b - a) / k, 0.0, 1.0); return mix(b, a, h) - k * h * (1.0 - h); }
float smax(float a, float b, float k){ return -smin(-a, -b, k); }

// Punto donde la cuerda lateral engancha la materia y la direcci\xf3n en que tira. No hay miembro: la superficie se estira
// en una punta (un pellizco de piel) y de ah\xed salen los pliegues de tensi\xf3n.
const vec3 P0 = vec3(-0.24, 0.3, 0.0);
const vec3 DIRT = vec3(-0.49, 0.87, -0.08);
float largoT(){ return 0.2 + 0.12 * uTen; }
// Torsi\xf3n alrededor del eje de suspensi\xf3n: crece hacia abajo y con la tensi\xf3n (carne retorcida, no un \xf3valo)
float torsion(float y){ return (0.4 + 0.5 * uTen) * (0.83 - y); }
// Del espacio del cuerpo (ya descolgado y retorcido) al del mundo
// Inclinaci\xf3n del cuerpo desde el ancla: tira la cuerda lateral y el eje deja de ser vertical
float inclina(){ return 0.17 + 0.11 * uTen; }
vec3 aMundo(vec3 qv){
  float a = torsion(qv.y);
  qv.xz = mat2(cos(a), sin(a), -sin(a), cos(a)) * qv.xz;
  qv.x += 0.025 * sin(max(0.0, 0.83 - qv.y) * 2.4);
  float i = inclina();
  vec2 r = qv.xy - ANCLA.xy;
  qv.xy = ANCLA.xy + mat2(cos(i), -sin(i), sin(i), cos(i)) * r;
  return qv;
}
vec3 puntaLobulo(){ return aMundo(P0 + DIRT * largoT()); }
float gT; // peso del tir\xf3n en el \xfaltimo punto evaluado (para el material: tenso = liso y con brillo)

// ── El desgarro: una grieta irregular y asim\xe9trica que se abre en profundidad ──
// Devuelve la distancia al volumen que se retira del cuerpo.
float gSd; // lado de la grieta en el \xfaltimo punto evaluado (0 izquierdo, 1 derecho)
float gG; // distancia a la grieta en el \xfaltimo punto evaluado
float grieta(vec3 pw){
  // La abertura sigue al cuerpo inclinado (no al mundo): se mide en el espacio del cuerpo sin torsi\xf3n
  float i = inclina();
  vec3 p = pw;
  p.xy = ANCLA.xy + mat2(cos(i), sin(i), -sin(i), cos(i)) * (pw.xy - ANCLA.xy);
  vec3 q = p - vec3(-0.02, -0.02, 0.0);
  float y = q.y;
  float env = smoothstep(-0.42, -0.2, y) * (1.0 - smoothstep(0.18, 0.36, y));
  // Oblicua: nace arriba a la izquierda y se desv\xeda hacia el costado pesado; no es una lente vertical
  float c = 0.06 * sin(y * 5.5 + 1.2) + 0.07 * (vn(vec3(y * 6.0, 1.7, 0.3)) - 0.5) + 0.2 * y + 0.03;
  float dx = q.x - c;
  // Labios distintos a cada lado: el derecho cede m\xe1s que el izquierdo
  // (transici\xf3n continua entre lados: un salto en el campo hace que el rayo atraviese la superficie)
  float sd = smoothstep(-0.03, 0.03, dx);
  gSd = sd;
  float lado = mix(0.55, 1.0 + 0.6 * uAp, sd);
  float irr = 0.45 + 1.1 * mix(vn(vec3(y * 11.0, 8.0, 0.0)), vn(vec3(y * 11.0, 3.0, 0.0)), sd);
  // Puentes de tejido: en algunos tramos la materia no llega a separarse y la abertura se parte en bolsas desiguales
  float puente = smoothstep(-0.2, 0.55, sin(y * 9.0 + 0.8 * sd + 1.7 * sin(y * 3.9 + 1.0)));
  float ancho = (0.006 + 0.12 * uAp) * env * irr * lado * mix(puente * 0.9 + 0.1, 1.0, 0.18 * uAp);
  // Profundidad: con poca apertura es una fisura somera; abierta, entra hasta el interior
  // (el fondo es irregular: un plano liso al fondo se le\xeda como un recorte con el muro detr\xe1s)
  // (nunca llega al otro lado: queda siempre una pared trasera. Con un fondo m\xe1s hondo, en las zonas
  // delgadas del cuerpo el corte lo atravesaba y por la grieta se ve\xeda el muro: se le\xeda como un recorte)
  float fondo = 0.14 - 0.11 * uAp - 0.04 * vn(vec3(q.x * 7.0, y * 7.0, 4.0));
  return max(max(abs(dx) - ancho, fondo - q.z), abs(y + 0.03) - 0.4);
}

// Cuerpo sin detalle (masas). Devuelve distancia y marca si el punto es hueso.
float masas(vec3 p, out float hueso){
  // Peso: lo que cuelga se descuelga m\xe1s cuanto m\xe1s lejos del ancla
  vec3 q = p;
  float i = inclina();
  q.xy = ANCLA.xy + mat2(cos(i), sin(i), -sin(i), cos(i)) * (p.xy - ANCLA.xy);
  float caida = max(0.0, 0.83 - q.y);
  q.x -= 0.025 * sin(caida * 2.4);
  // Torsi\xf3n leve alrededor del eje de suspensi\xf3n
  float a = torsion(q.y);
  q.xz = mat2(cos(a), -sin(a), sin(a), cos(a)) * q.xz;

  gT = exp(-length(q - (P0 + DIRT * largoT() * 0.4)) * 3.4);

  // Cuello reunido en el punto de sujeci\xf3n: la materia se comprime donde la sostiene el cable
  float d = sdRC(q, vec3(0.0, 0.8, 0.0), vec3(0.03, 0.43, 0.02), 0.035, 0.2);
  // Masa principal, pesada abajo y descentrada: dos masas desiguales
  d = smin(d, sdEll(q - vec3(0.03, 0.08, 0.0), vec3(0.36, 0.44, 0.19)), 0.14);
  d = smin(d, sdEll(q - vec3(0.1, -0.25, 0.04), vec3(0.38, 0.3, 0.2)), 0.16);
  // Lo vencido: una masa que cede por su peso en el costado opuesto al tir\xf3n, ancha y aplastada abajo (no un cono)
  float ced = 0.07 * (1.0 - uTen);
  vec3 qs = q - vec3(0.24, -0.16 - ced, -0.05);
  qs.xy = mat2(0.96, 0.28, -0.28, 0.96) * qs.xy;
  d = smin(d, sdEll(qs, vec3(0.19, 0.3 + ced, 0.15)), 0.17);
  // Lo que cede por abajo: una sola masa pesada, ladeada y desigual (dos remates sim\xe9tricos se le\xedan como muslos de ave)
  // El extremo es ancho y se funde con la masa (con punta fina y cuello se le\xeda como una gota o un pez\xf3n; demasiado ancho, como una bolsa)
  d = smin(d, sdRC(q, vec3(0.08, -0.4, 0.02), vec3(0.2, -0.68, 0.0), 0.23, 0.14), 0.26);
  // Silueta quebrada: l\xf3bulos anchos de baja frecuencia que rompen la curva de las elipses (no en el cuello, que es fino)
  d += (vn(q * 1.9 + vec3(2.0, 5.0, 1.0)) - 0.5) * 0.25 * smoothstep(0.6, 0.28, q.y);
  // Pellizco: la cuerda estira la materia en una punta fina; la base es ancha y se funde con el cuerpo (piel tirada por un gancho)
  d = smin(d, sdRC(q, P0 - DIRT * 0.12, P0 + DIRT * largoT(), 0.15, 0.03), 0.14); // punta roma: afilada se le\xeda como la esquina de una tela
  // Cresta \xf3sea que rompe la piel por el costado (una arista larga y medio enterrada)
  vec3 qb = q - vec3(0.27, -0.34, 0.1);
  qb.xy = mat2(0.92, 0.39, -0.39, 0.92) * qb.xy;
  float hb = sdEll(qb, vec3(0.03, 0.16, 0.035)) + 0.006 * sin(qb.y * 60.0);
  hueso = step(hb, d + 0.004);
  return smin(d, hb, 0.025);
}

// Detalle: pliegues que nacen en el ancla, surcos de ca\xedda y rugosidad desigual (m\xe1s quebrada en unas zonas que en otras)
float pliegues(vec3 p, out float rugo){
  float ang = atan(p.z, p.x - 0.02);
  // Sin singularidad en el eje: cerca del eje el \xe1ngulo no tiene sentido y los pliegues se apagan
  float cerca = smoothstep(0.1, 0.62, p.y) * smoothstep(0.03, 0.14, length(vec2(p.x - 0.02, p.z)));
  // Pliegues radiales suaves bajo el ancla. (Un fruncido m\xe1s profundo abr\xeda bajo la luz cenital un valle que se le\xeda
  // como un hueco; el estrangulamiento lo hace la geometr\xeda del cuello.) Fase: cresta de frente a la c\xe1mara.
  float radial = sin(ang * 7.0 + 3.1416 + 1.3 * sin(ang * 2.0)) * 0.011 * cerca;
  float caida = sin(p.x * 13.0 + 2.4 * sin(p.y * 3.1) + p.z * 6.0) * 0.012 * (1.0 - cerca);
  float zona = smoothstep(0.35, 0.75, vn(p * 2.2 + 3.0)); // d\xf3nde la superficie se quiebra
  // Relieve grueso alargado en vertical: descolgamientos, no hoyuelos (los hoyuelos se le\xedan como ojos)
  float grueso = (vn(vec3(p.x * 6.0, p.y * 2.2, p.z * 6.0)) - 0.5) * 0.04;
  float fino = (vn(p * 17.0) - 0.5) * 0.013 * zona;
  // Pliegues de tensi\xf3n: nacen en el punto de tir\xf3n y se abren hacia el cuerpo (m\xe1s marcados cuanto m\xe1s tira la cuerda)
  vec3 pt = puntaLobulo();
  vec2 rr = p.xy - pt.xy;
  float dt = length(rr);
  float abanico = smoothstep(0.15, 0.7, dot(rr / max(dt, 1e-3), -normalize(DIRT.xy)));
  float pliegueT = sin(atan(rr.y, rr.x) * 11.0 + 2.0 * sin(p.y * 9.0)) * (0.007 + 0.011 * uTen)
                   * exp(-dt * 2.6) * smoothstep(0.04, 0.2, dt) * abanico;
  // Espiral de la torsi\xf3n: pliegues anchos que recorren el cuerpo (tres brazos, giran con la altura)
  float espiral = sin(ang * 3.0 + p.y * 7.0 + 1.3 * sin(p.y * 4.3 + p.x * 3.0)) * 0.02 * smoothstep(0.3, 0.0, p.y) * smoothstep(-0.6, -0.2, p.y + 0.3);
  // Fisuras de la materia seca: l\xedneas finas y profundas solo donde la superficie se quiebra (contornos de un ruido)
  float cresta = 1.0 - abs(2.0 * vn(p * vec3(8.0, 6.0, 8.0) + 5.0) - 1.0);
  float fis = pow(cresta, 7.0) * 0.02 * smoothstep(0.45, 0.75, zona + 0.15) * (1.0 - gT);
  rugo = zona * (1.0 - gT);
  return radial + caida + grueso + fino + pliegueT + espiral + fis;
}

// Mapa completo. mat: 0 carne, 1 hueso, 2 interior. prof: profundidad bajo la piel (interior)
float mapa(vec3 p, out float mat, out float prof, out float rugo){
  float hueso;
  float d = masas(p, hueso);
  rugo = 0.0;
  if (d < 0.12) d += pliegues(p, rugo) * (1.0 - hueso * 0.85);
  // Grieta: los labios se hinchan alrededor y la materia se retira
  float g = grieta(p);
  gG = g;
  // Labios de distinto espesor: el derecho se enrolla hacia fuera, grueso y seco; el izquierdo queda fino
  // y, alrededor, la piel se arruga perpendicular a la abertura (tirantez)
  float cerca = exp(-max(g, 0.0) * 28.0);
  float labio = (0.04 * (0.25 + uAp) * mix(0.35, 1.7, gSd) * cerca
                 + 0.009 * (0.3 + uAp) * sin(p.y * 38.0 + 2.6 * sin(p.x * 17.0 + p.y * 5.0)) * exp(-max(g, 0.0) * 11.0)) * step(0.0, p.z);
  float piel = d - labio * (1.0 - hueso);
  float dd = smax(piel, -g, 0.02 + 0.03 * uAp);
  prof = max(0.0, -piel);
  mat = hueso > 0.5 ? 1.0 : (g < 0.01 && piel < -0.004 ? 2.0 : 0.0);
  return dd;
}
// Versi\xf3n barata para sombras: sin rugosidad fina
float mapaSombra(vec3 p){ float h; float d = masas(p, h); return smax(d, -grieta(p), 0.02); }

// \xbfCruza el segmento ro→ro+rd*tmax la esfera de la figura? Devuelve el tramo (o -1)
vec2 esfera(vec3 ro, vec3 rd, float tmax, float R){
  vec3 oc = ro - CENTRO; float b = dot(oc, rd); float c = dot(oc, oc) - R * R; float h = b * b - c;
  if (h < 0.0) return vec2(-1.0);
  h = sqrt(h);
  vec2 t = vec2(max(-b - h, 0.0), min(-b + h, tmax));
  return t.x < t.y ? t : vec2(-1.0);
}

// Cuerdas: l\xedneas anal\xedticas (con suavizado), m\xe1s finas que un p\xedxel si hace falta
float cuerda(vec3 ro, vec3 rd, vec3 a, vec3 b, float r, float px, inout float tHit){
  vec3 ba = b - a, oa = ro - a;
  float baba = dot(ba, ba), bard = dot(ba, rd), baoa = dot(ba, oa), rdoa = dot(rd, oa);
  float den = baba - bard * bard;
  float t = (baba * -rdoa + bard * baoa) / den;
  float s = clamp((baoa + t * bard) / baba, 0.0, 1.0);
  t = max(dot(a + ba * s - ro, rd), 0.0);
  float d = length(ro + rd * t - (a + ba * s));
  float w = max(r, px * t);
  float cov = (1.0 - smoothstep(w * 0.5, w * 1.5, d)) * (r / w);
  if (cov > 0.0) tHit = t;
  return cov;
}

// Luz que la l\xe1mpara deja en el aire (bruma): integral anal\xedtica de una luz puntual
float bruma(vec3 ro, vec3 rd, float t){
  vec3 q = ro - LUZ; float b = dot(rd, q); float c = dot(q, q);
  float s = 1.0 / sqrt(max(c - b * b, 1e-4));
  return s * (atan((t + b) * s) - atan(b * s));
}

const vec3 HUESO = vec3(0.5, 0.43, 0.33);
const vec3 CARNE = vec3(0.21, 0.13, 0.11);
const vec3 SEBO = vec3(0.4, 0.32, 0.25);
const vec3 SECO = vec3(0.2, 0.045, 0.035); // carmes\xed seco
const vec3 CALIDA = vec3(1.0, 0.74, 0.5);

vec3 luzLampara(vec3 p, out vec3 l, out float aten){
  vec3 lv = LUZ - p; float dist = length(lv); l = lv / dist;
  aten = uInt / (1.0 + pow(dist / uRadio, 2.0));
  return CALIDA * aten;
}

void main(){
  ZERO = min(int(uRes.x), 0);
  vec2 uv = (gl_FragCoord.xy - 0.5 * uRes) / uUnit;
  float px = 1.5 / (uUnit * FOCAL);
  LUZ = vec3(uLuz.x * 1.75, uLuz.y * 1.2 + 0.05, 1.25);

  vec3 ro = CAM;
  vec3 fw = normalize(vec3(0.0, -0.13, 0.0) - CAM);
  vec3 ri = normalize(cross(fw, vec3(0.0, 1.0, 0.0)));
  vec3 up = cross(ri, fw);
  vec3 rd = normalize(fw * FOCAL + ri * uv.x + up * uv.y);

  // Planos: muro y suelo
  float tM = (Z_MURO - ro.z) / rd.z;
  float tS = rd.y < 0.0 ? (Y_SUELO - ro.y) / rd.y : 1e5;
  float tFondo = min(tM, tS);
  bool esSuelo = tS < tM;

  // Figura
  float tF = -1.0; float mat = 0.0, prof = 0.0, rugo = 0.0;
  float tenso = 0.0, lado = 0.0, gHit = 0.0, aoV = 1.0;
  vec3 nF = vec3(0.0);
  vec2 tr = esfera(ro, rd, tFondo, RADIO_F);
  if (tr.x >= 0.0){
    // Una sola copia del mapa completo en el shader. Fase 0: el rayo (hasta 91 evaluaciones; la \xfaltima no avanza: un rayo que agota
    // los pasos dentro de la rendija est\xe1 rozando sus paredes, es materia y no un hueco). Fase 1: en el impacto, 4 tomas para la
    // normal y 4 para la oclusi\xf3n.
    float t = tr.x;
    vec3 pH = vec3(0.0), nn = vec3(0.0);
    float oo = 0.0, ss = 1.0;
    int fase = 0, paso = 0, k = 0;
    for (int i = ZERO; i < 99; i++){
      vec3 e = 0.5773 * (2.0 * vec3(float(((k + 3) >> 1) & 1), float((k >> 1) & 1), float(k & 1)) - 1.0);
      float h = 0.035 * float(k - 3);
      vec3 q = fase == 0 ? ro + rd * t : (k < 4 ? pH + 0.0031 * e : pH + nn * h);
      float m_, pr_, r_;
      float d = mapa(q, m_, pr_, r_);
      if (fase == 0){
        mat = m_; prof = pr_; rugo = r_;
        if (paso == 90 || d < 0.0012 * t){
          tF = t; pH = q; fase = 1;
          tenso = smoothstep(0.08, 0.55, gT); // zona estirada por la cuerda
          lado = gSd;
          gHit = gG;
          continue;
        }
        paso++;
        t += d * 0.7;
        if (t > tr.y) break;
      } else {
        if (k < 4) nn += e * d;
        else { oo += (h - d) * ss; ss *= 0.62; }
        k++;
        if (k == 4) nn = normalize(nn);
        if (k == 8) break;
      }
    }
    nF = nn;
    aoV = clamp(1.0 - 2.6 * oo, 0.0, 1.0);
  }

  vec3 col;
  float tFin;
  // Punto y normal de lo que se ve (figura o plano), y su luz y sombras: una sola copia de cada c\xe1lculo, para compilar menos c\xf3digo
  bool golpe = tF > 0.0;
  vec3 pV = ro + rd * (golpe ? tF : tFondo);
  vec3 nV = esSuelo ? vec3(0.0, 1.0, 0.0) : vec3(0.0, 0.0, 1.0);
  if (golpe){
    nV = nF;
  }
  vec3 lV; float atenV;
  vec3 LcV = luzLampara(pV, lV, atenV);
  // Rect\xe1ngulo de la luz cenital en el suelo (antes de las sombras, para saber si hace falta la suya)
  vec2 rA = pV.xz - vec2(0.04, 0.32);
  float mA = 0.0;
  if (!golpe && esSuelo && uAltar > 0.0){
    float bx = abs(rA.x) - 0.46, bz = abs(rA.y) - 0.24;
    float suave = 0.012 + 0.05 * smoothstep(-0.2, 0.3, rA.x) + 0.02 * vn(vec3(pV.xz * 6.0, 2.0));
    mA = 1.0 - smoothstep(-suave, suave, max(bx, bz));
  }
  float arr = 0.002;
  float shV = 1.0, shc = 1.0;
  // Autosombra blanda en la figura (con borde duro y sin relleno, una sombra sobre la piel se le\xeda como un agujero)
  // El rayo de sombra usa el cuerpo sin pliegues: en un valle de la piel (hasta ~0,03 por dentro de ese volumen) arrancar\xeda
  // dentro de la masa y saldr\xeda negro, con cualquier luz (dos bolsas oscuras emparejadas en el hombro que se le\xedan como ojos).
  // Se arranca fuera del volumen suave, lo justo (pasada 0: la sonda que mide cu\xe1nto).
  // Una sola copia del mapa de sombras en el shader. Pasada 0: sonda del arranque (solo en la figura); 1: l\xe1mpara; 2: cenital (solo donde cae el rect\xe1ngulo)
  for (int s = ZERO; s < 3; s++){
    if (s == 0 ? !golpe : (s == 2 && !(mA > 0.002))) continue;
    vec3 so = s == 0 ? pV : pV + nV * (s == 2 ? 0.002 : arr);
    vec3 sd = s == 2 ? normalize(CENIT - pV) : lV;
    float tm = length((s == 2 ? CENIT : LUZ) - pV);
    float k = s == 2 ? 14.0 : (golpe ? 2.0 : 16.0);
    vec2 tr2 = s == 0 ? vec2(0.0, 1.0) : esfera(so, sd, tm, RADIO_F + 0.35);
    if (tr2.x < 0.0) continue;
    float res = 1.0;
    float t = s == 0 ? 0.0 : max(tr2.x, 0.01);
    for (int i = ZERO; i < 26; i++){
      float h = mapaSombra(so + sd * t);
      if (s == 0){ arr = 0.01 + max(0.0, -h); break; }
      res = min(res, k * h / t);
      t += clamp(h, 0.012, 0.09);
      if (res < 0.02 || t > tr2.y) break;
    }
    if (s == 1) shV = clamp(res, 0.0, 1.0);
    if (s == 2) shc = clamp(res, 0.0, 1.0);
  }
  if (golpe){
    vec3 p = pV;
    vec3 n = nV;
    float ao = aoV;
    // Relieve fino (solo en la normal): grano de tejido que sigue la ca\xedda, m\xe1s marcado donde la superficie se quiebra
    if (mat < 0.5 || mat > 1.5){
      vec3 bq = vec3(p.x * 30.0, p.y * 11.0, p.z * 30.0);
      float b0 = vn(bq);
      vec3 bg = vec3(vn(bq + vec3(0.6, 0.0, 0.0)) - b0, vn(bq + vec3(0.0, 0.6, 0.0)) - b0, vn(bq + vec3(0.0, 0.0, 0.6)) - b0);
      n = normalize(n - bg * (mat > 1.5 ? 1.5 : 0.4 + 1.9 * rugo)); // en el interior: fibra desgarrada
    }
    vec3 l = lV; float aten = atenV; vec3 Lc = LcV;
    float sh = shV;
    float ndl = dot(n, l);
    // Materia: el tono sigue la estructura (cavidades m\xe1s oscuras y rojizas, crestas m\xe1s claras)
    float var = vn(p * 3.3 + 7.0);
    vec3 base = mix(CARNE, SEBO, 0.7 * smoothstep(0.4, 0.85, var));
    // Regueros de tono que caen con la gravedad
    float reguero = vn(vec3(p.x * 7.0, p.y * 1.4, p.z * 7.0));
    base *= 0.66 + 0.5 * reguero;
    base = mix(base, SECO * 1.4, clamp((1.0 - ao) * 0.36 + 0.3 * smoothstep(0.6, 0.85, reguero), 0.0, 0.5));
    base *= 0.7 + 0.45 * vn(p * 9.0);
    // Materia seca y quebrada: opaca, gris\xe1cea y sin brillo, solo donde la superficie se rompe
    base = mix(base, vec3(0.2, 0.17, 0.15), 0.6 * rugo);
    base = mix(base, vec3(0.22, 0.2, 0.18), 0.3 * smoothstep(0.55, 0.9, vn(p * 1.7 + 11.0)));
    // Zonas vencidas por el peso (abajo, en el lado cedido): m\xe1s oscuras y amoratadas
    base = mix(base, vec3(0.2, 0.1, 0.09), 0.35 * smoothstep(0.0, -0.45, p.y));
    // Zona tensa: la piel estirada se aclara y se adelgaza (poco: m\xe1s clara y brillante se le\xeda como cera)
    base = mix(base, vec3(0.44, 0.3, 0.25), 0.28 * tenso);
    // Ligadura: la cuerda aprieta la materia en su punto de enganche
    base = mix(base, vec3(0.045, 0.028, 0.022), 0.85 * exp(-length(p - puntaLobulo()) * 16.0));
    float wrap = 0.1, brillo = 0.0, rug = 0.55 + 0.45 * rugo, cav = 1.0;
    vec3 interior = vec3(0.0); // el interior de la materia no es un vac\xedo: devuelve algo de la luz
    if (mat > 1.5){
      // Interior: capas seg\xfan la profundidad bajo la piel, con l\xedmites irregulares
      float pr = prof + 0.02 * (vn(p * 18.0) - 0.5);
      // Borde de sebo p\xe1lido, luego carne carmes\xed, luego un fondo que no se ve
      vec3 capa = mix(vec3(0.3, 0.22, 0.17), vec3(0.22, 0.055, 0.045), smoothstep(0.01, 0.05 + 0.05 * vn(p * 14.0), pr));
      capa = mix(capa, vec3(0.13, 0.03, 0.026), smoothstep(0.06, 0.12, pr));
      capa = mix(capa, vec3(0.15, 0.04, 0.032), smoothstep(0.13, 0.22, pr));
      // Fibras irregulares y jaspeado (no listones): tejido desgarrado, m\xe1s oscuro cuanto m\xe1s hondo
      float fib = vn(vec3(p.x * 16.0, p.y * 3.0, p.z * 16.0));
      float jaspe = vn(p * 7.0 + 4.0);
      base = capa * (0.55 + 0.7 * smoothstep(0.35, 0.8, fib)) * (0.75 + 0.5 * jaspe);
      base = mix(base, vec3(0.3, 0.2, 0.15), 0.25 * smoothstep(0.6, 0.9, jaspe) * (1.0 - smoothstep(0.02, 0.1, pr)));
      wrap = 0.25; brillo = 0.1;
      // Hondura: la luz apenas entra y la translucidez solo se nota junto al labio
      // (un brillo propio uniforme aplanaba el fondo y lo convert\xeda en una incrustaci\xf3n)
      cav = mix(1.0, 0.3, smoothstep(0.015, 0.12, pr));
      interior = vec3(0.05, 0.011, 0.008) * mix(1.0, 0.32, smoothstep(0.02, 0.14, pr));
    } else if (mat > 0.5){
      base = HUESO * (0.9 + 0.15 * vn(p * 12.0)); wrap = 0.15; brillo = 0.15; rug = 0.35;
    } else {
      // Costra seca en el borde de la abertura, m\xe1s gruesa en el labio derecho
      float costra = exp(-max(gHit, 0.0) * 40.0) * (0.3 + 0.7 * lado) * smoothstep(0.0, 0.12, uAp + 0.1);
      base = mix(base, SECO * 0.9, 0.75 * costra);
      brillo = 0.03 + 0.13 * tenso * (1.0 - rugo);
    }
    float dif = max((ndl + wrap) / (1.0 + wrap), 0.0) * mix(0.48, 1.0, sh);
    vec3 h = normalize(l - rd);
    float spec = pow(max(dot(n, h), 0.0), mix(46.0, 12.0, rug)) * brillo * sh;
    // Luz de base: un relleno muy bajo desde arriba y el rebote c\xe1lido del muro por detr\xe1s (contornos)
    float relleno = uAmb * (0.5 + 0.5 * n.y) * ao;
    float rebote = uAmb * 0.9 * pow(clamp(1.0 + dot(n, rd), 0.0, 1.0), 3.0) * ao;
    // Cenital (Acto III): roza los hombros
    vec3 lc = normalize(CENIT - p);
    float cen = uAltar * 0.35 * max(dot(n, lc), 0.0) * ao;
    col = base * cav * (Lc * dif * ao + vec3(0.2, 0.19, 0.2) * relleno + vec3(0.3, 0.17, 0.1) * cen) + CALIDA * spec * aten + vec3(0.25, 0.14, 0.08) * rebote + interior;
    tFin = tF;
  } else {
    vec3 p = pV;
    vec3 n = nV;
    vec3 l = lV; float aten = atenV; vec3 Lc = LcV;
    float sh = mix(1.0, shV, uSom);
    float dif = max(dot(n, l), 0.0);
    vec3 base;
    if (esSuelo){
      // Suelo de piedra gastada
      base = vec3(0.11, 0.085, 0.068) * (0.7 + 0.45 * vn(vec3(p.xz * 2.2, 0.0))) * (0.85 + 0.25 * vn(vec3(p.xz * 11.0, 3.0)));
    } else {
      // Muro: yeso con manchas grandes y regueros verticales
      float mancha = vn(vec3(p.xy * 1.4, 1.0));
      float reguero = vn(vec3(p.x * 9.0, p.y * 0.7, 5.0));
      base = vec3(0.13, 0.095, 0.075) * (0.65 + 0.5 * mancha) * (0.88 + 0.22 * reguero);
      // Huella en el muro: una marca p\xe1lida y borrosa donde antes colg\xf3 algo (segundo plano tenue)
      vec2 hq = (p.xy - vec2(0.42, 0.12)) / vec2(0.36, 0.62);
      base *= 1.0 + 0.16 * (1.0 - smoothstep(0.4, 1.0, length(hq) + 0.25 * vn(vec3(p.xy * 3.0, 9.0))));
    }
    col = base * Lc * dif * sh;
    col += base * vec3(0.3, 0.23, 0.17) * uAmb * 0.55;
    // Luz cenital: un rect\xe1ngulo en el suelo, con bordes que se definen en un lado y se pierden en el otro
    if (esSuelo && uAltar > 0.0){
      col += vec3(0.6, 0.5, 0.38) * base * 4.2 * mA * uAltar * mix(0.12, 1.0, shc);
      // Halo de la luz cenital en el suelo
      col += vec3(0.05, 0.035, 0.025) * uAltar * exp(-dot(rA, rA) * 3.0);
    }
    tFin = tFondo;
  }

  // Cuerdas: el cable de suspensi\xf3n y la cuerda que tensa el l\xf3bulo
  float tC = 1e5;
  vec3 pl = puntaLobulo();
  float c1 = cuerda(ro, rd, ANCLA, vec3(0.0, 3.0, 0.0), 0.006, px, tC);
  float tC2 = 1e5;
  float c2 = cuerda(ro, rd, pl, vec3(-1.55, 2.6, -0.2), 0.0045, px, tC2);
  float luzC = 0.06 + 0.5 * uInt / (1.0 + pow(length(LUZ - ANCLA) / uRadio, 2.0));
  vec3 colC = vec3(0.18, 0.14, 0.1) * luzC;
  if (tC < tFin) col = mix(col, colC, c1);
  if (tC2 < tFin) col = mix(col, colC, c2);

  // Aire: bruma en el haz de la l\xe1mpara
  col += CALIDA * 0.0045 * uInt * min(bruma(ro, rd, tFin), 2.2) * (0.7 + 0.6 * vn(vec3(uv * 3.0, 1.0)));
  // Vi\xf1eta, tono y grano fijo
  col *= 1.0 - 0.5 * smoothstep(0.7, 1.9, length(uv * vec2(0.85, 1.0)));
  col = col / (1.0 + col * 0.9);
  col = pow(max(col, 0.0), vec3(1.0 / 2.2));
  col = mix(col, col * col * (3.0 - 2.0 * col), 0.55);
  col += (h2(gl_FragCoord.xy) - 0.5) * 0.022;
  fragColor = vec4(col, 1.0);
}`,l="KHR_parallel_shader_compile";function i(e){try{performance.mark(`bacon:${e}`)}catch{}}class c{canvas;gl;ext;paralelo;pendiente;motor;descartar;constructor(e,a,t){this.canvas=e,this.gl=a,this.ext=t,this.pendiente=null,this.motor=null,this.descartar=!1,this.paralelo=!!t}static abrir(e){let a=u.get(e);if(a)return a;let t=e.getContext("webgl2",{antialias:!1,alpha:!1,powerPreference:"default",preserveDrawingBuffer:!1});if(!t)return null;let r=new c(e,t,t.getExtension(l));return u.set(e,r),r}compilar(){return(this.descartar=!1,this.motor)?Promise.resolve(this.motor):(this.pendiente??=this.construir().then(e=>{if(this.pendiente=null,this.descartar)throw e.destruir(),Error("descartado");return this.motor=e,e},e=>{throw this.pendiente=null,e}),this.pendiente)}soltar(){this.descartar=!0,this.motor&&(this.motor.destruir(),this.motor=null)}reiniciar(){this.pendiente=null,this.motor=null,this.ext=this.gl.getExtension(l)}async construir(){let{gl:e,ext:a}=this;i("compilacion-inicio");let t=e.createShader(e.VERTEX_SHADER),r=e.createShader(e.FRAGMENT_SHADER);e.shaderSource(t,o),e.shaderSource(r,s),e.compileShader(t),e.compileShader(r);let n=e.createProgram();e.attachShader(n,t),e.attachShader(n,r),e.linkProgram(n);try{if(a?await new Promise((t,r)=>{let o=()=>{e.isContextLost()?r(Error("contexto perdido")):e.getProgramParameter(n,a.COMPLETION_STATUS_KHR)?t():setTimeout(o,100)};o()}):await new Promise(e=>requestAnimationFrame(()=>setTimeout(e,0))),e.isContextLost())throw Error("contexto perdido");if(!e.getProgramParameter(n,e.LINK_STATUS))throw console.error(e.getShaderInfoLog(t),e.getShaderInfoLog(r),e.getProgramInfoLog(n)),Error("el programa no compila")}catch(a){throw e.deleteProgram(n),e.deleteShader(t),e.deleteShader(r),a}i("enlace-listo"),e.useProgram(n);let l={res:e.getUniformLocation(n,"uRes"),luz:e.getUniformLocation(n,"uLuz"),radio:e.getUniformLocation(n,"uRadio"),int:e.getUniformLocation(n,"uInt"),amb:e.getUniformLocation(n,"uAmb"),ap:e.getUniformLocation(n,"uAp"),ten:e.getUniformLocation(n,"uTen"),altar:e.getUniformLocation(n,"uAltar"),som:e.getUniformLocation(n,"uSom"),unit:e.getUniformLocation(n,"uUnit")};return new d(this.canvas,e,l,t,r,n)}}let u=new WeakMap;class d{canvas;gl;loc;vs;fs;prog;anchoCss;altoCss;dpr;escala;constructor(e,a,t,r,n,o){this.canvas=e,this.gl=a,this.loc=t,this.vs=r,this.fs=n,this.prog=o,this.anchoCss=0,this.altoCss=0,this.dpr=1,this.escala=1}ajustar(){let e=this.canvas.getBoundingClientRect(),a=700>Math.min(innerWidth,innerHeight),t=a?42e4:13e5,r=Math.min(window.devicePixelRatio||1,a?1.25:1.5),n=e.width*e.height*r*r;n>t&&(r*=Math.sqrt(t/n)),this.anchoCss=e.width,this.altoCss=e.height,this.dpr=r,this.aplicar()}calidad(e){let a="interactiva"===e?.5:1;a!==this.escala&&(this.escala=a,this.aplicar())}aplicar(){let e=Math.max(1,Math.round(this.anchoCss*this.dpr*this.escala)),a=Math.max(1,Math.round(this.altoCss*this.dpr*this.escala));(e!==this.canvas.width||a!==this.canvas.height)&&(this.canvas.width=e,this.canvas.height=a)}dibujar(e){let{gl:a,loc:t}=this,r=this.canvas.width,n=this.canvas.height;a.viewport(0,0,r,n);let o=Math.min(.5*n,.8*r);a.uniform2f(t.res,r,n),a.uniform2f(t.luz,e.luzX,e.luzY),a.uniform1f(t.radio,e.radio),a.uniform1f(t.int,e.intensidad),a.uniform1f(t.amb,e.ambiente),a.uniform1f(t.ap,e.apertura),a.uniform1f(t.ten,e.tension),a.uniform1f(t.altar,e.altar),a.uniform1f(t.som,e.sombra),a.uniform1f(t.unit,o),a.drawArrays(a.TRIANGLES,0,3)}destruir(){let{gl:e}=this;e.deleteProgram(this.prog),e.deleteShader(this.vs),e.deleteShader(this.fs)}}let m={i:{luzX:.1,luzY:.85,radio:.95,intensidad:1.05,ambiente:.2,apertura:0,tension:.3,altar:0,sombra:.75},ii:{luzX:-.6,luzY:.3,radio:1.25,intensidad:1.5,ambiente:.12,apertura:.35,tension:.6,altar:0,sombra:.9},iii:{luzX:.12,luzY:-.55,radio:1.35,intensidad:1.7,ambiente:.08,apertura:.6,tension:.95,altar:1,sombra:1}},p={luzX:.85,luzY:-.9,radio:.5,intensidad:0,ambiente:.012,apertura:0,tension:.3,altar:0,sombra:.75},h=[{ms:1e3,estado:p,enc:[1.42,5]},{ms:1600,estado:{...p,luzX:.78,luzY:-.72,radio:.72,intensidad:.55,ambiente:.03},enc:[1.32,3.5]},{ms:1800,estado:{...m.i,luzX:.04,luzY:.92,intensidad:1.15},enc:[1.12,.5]},{ms:1400,estado:{...m.ii,apertura:.12,luzX:-.55,luzY:.38},enc:[1,0]},{ms:1800,estado:{...m.ii,apertura:.88,luzX:-.42,luzY:.18,intensidad:1.6},enc:[1.17,-1.5]},{ms:2e3,estado:m.iii,enc:[1,0]}],f=(e,a,t)=>Math.min(t,Math.max(a,e)),b=()=>"function"==typeof matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches;function v(e){return e<.25?r.U[0]:e<.65?r.U[1]:r.U[2]}e.s(["Instalacion",0,function(){let[e,o]=(0,t.useState)(0),[s,l]=(0,t.useState)(!1),[u,d]=(0,t.useState)("inicio"),x="sin-gl"===u,g=(0,t.useRef)(null),y=(0,t.useRef)("inicio"),[M,j]=(0,t.useState)(m.ii.apertura),[_,w]=(0,t.useState)({x:m.i.luzX,y:m.i.luzY}),[z,q]=(0,t.useState)("no"),A=(0,t.useRef)("no"),[C,R]=(0,t.useState)(-1),[L,N]=(0,t.useState)({s:1,y:0,ms:0}),S=(0,t.useRef)([]),k=(0,t.useRef)(!1),T=(0,t.useRef)(null),E=(0,t.useRef)(null),I=(0,t.useRef)(null),P=(0,t.useRef)({...p}),F=(0,t.useRef)({...p}),U=(0,t.useRef)(null),D=(0,t.useRef)(!1),O=(0,t.useRef)(0),V=(0,t.useRef)(0),H=(0,t.useRef)(!0),Y=(0,t.useRef)(!1),$=(0,t.useRef)(0),X=(0,t.useCallback)(()=>{I.current?.dibujar(P.current)},[]),B=(0,t.useCallback)(()=>{clearTimeout($.current),$.current=window.setTimeout(()=>{!U.current&&I.current&&H.current&&(I.current.calidad("final"),X(),T.current&&P.current.intensidad>.5&&(0,n.n)(T.current))},180)},[X]),Z=(0,t.useCallback)(()=>{if(!I.current||!H.current||(I.current.calidad("interactiva"),clearTimeout($.current),O.current&&performance.now()-V.current<500))return;O.current&&cancelAnimationFrame(O.current),V.current=performance.now();let e=a=>{O.current=0;let t=U.current;if(t){let r=b()?1:f((a-t.t0)/t.dur,0,1),n=r<.5?4*r*r*r:1-Math.pow(-2*r+2,3)/2,o=P.current,s=F.current,l=t.desde;Object.keys(s).forEach(e=>{D.current&&("luzX"===e||"luzY"===e)||(o[e]=l[e]+(s[e]-l[e])*n)}),D.current||w({x:o.luzX,y:o.luzY}),r>=1?U.current=null:O.current=requestAnimationFrame(e)}X(),U.current||B()};O.current=requestAnimationFrame(e)},[X,B]),G=(0,t.useCallback)((e,a)=>{U.current={desde:{...P.current},t0:performance.now(),dur:a},F.current={...e},Z()},[Z]),K=(0,t.useCallback)(e=>{y.current=e,d(e)},[]),W=(0,t.useRef)(()=>{}),Q=(0,t.useCallback)(e=>{A.current=e,q(e)},[]),J=()=>{S.current.forEach(clearTimeout),S.current=[]},ee=(0,t.useCallback)(()=>{if(!I.current)return;J(),Q("corriendo"),D.current=!1;let e=0;P.current.intensidad>.05&&(G(p,700),N({s:1.42,y:5,ms:700}),e=750),h.forEach((a,t)=>{S.current.push(window.setTimeout(()=>{R(t),N({s:a.enc[0],y:a.enc[1],ms:a.ms+400}),G(a.estado,a.ms)},e)),e+=a.ms}),S.current.push(window.setTimeout(()=>{R(-1),N({s:1,y:0,ms:1400}),o(2),j(m.iii.apertura),Q("hecha")},e+300))},[G,Q]),ea=(0,t.useCallback)(()=>{"hecha"!==A.current&&(J(),R(-1),N({s:1,y:0,ms:900}),Q("hecha"),F.current.intensidad<.5&&(o(0),j(0),G({...m.i,apertura:0},900)))},[G,Q]);(0,t.useEffect)(()=>{let e=T.current;if(!e)return;let a=!0,t=!1,r=[];K("inicio"),l(!0),b()&&(P.current={...m.i},F.current={...m.i},A.current="hecha");let n=async r=>{let n=y.current;if(!a||"preparando"===n||"lista"===n||"sin-gl"===n)return;let o=g.current??c.abrir(e);if(!o)return void K("sin-gl");if(g.current=o,!o.paralelo&&!r)return void K("manual");K("preparando");try{let e=await o.compilar();if(!a)return;I.current=e,e.ajustar(),X(),i("primer-fotograma"),requestAnimationFrame(()=>requestAnimationFrame(()=>i("escena-presentada"))),K("lista"),U.current&&Z(),"no"===A.current&&k.current&&ee()}catch{a&&!t&&K("error")}};W.current=n;let o=new IntersectionObserver(([e])=>{e.isIntersecting&&(o.disconnect(),(()=>{if("hidden"!==document.visibilityState)return n(!1);let e=()=>{"hidden"!==document.visibilityState&&(document.removeEventListener("visibilitychange",e),n(!1))};document.addEventListener("visibilitychange",e),r.push(()=>document.removeEventListener("visibilitychange",e))})())},{rootMargin:"250% 0px 250% 0px"});o.observe(e);let s=new ResizeObserver(()=>{I.current?.ajustar(),X()});s.observe(e);let u=new IntersectionObserver(([e])=>{H.current=e.isIntersecting,e.isIntersecting&&Z()});u.observe(e);let d=new IntersectionObserver(([e])=>{k.current=e.intersectionRatio>=.55,k.current&&"no"===A.current&&"lista"===y.current&&ee()},{threshold:[0,.55,.8]});d.observe(e);let p=e=>{e.preventDefault(),t=!0,I.current=null,g.current?.reiniciar(),K("preparando")},h=()=>{t=!1,K("inicio"),n(!0)};return e.addEventListener("webglcontextlost",p),e.addEventListener("webglcontextrestored",h),()=>{a=!1,r.forEach(e=>e()),clearTimeout($.current),S.current.forEach(clearTimeout),S.current=[],o.disconnect(),s.disconnect(),u.disconnect(),d.disconnect(),cancelAnimationFrame(O.current),O.current=0,e.removeEventListener("webglcontextlost",p),e.removeEventListener("webglcontextrestored",h),g.current?.soltar(),I.current=null}},[X,Z,K,ee,Q]);let et=(0,t.useCallback)(e=>{let a=r.Y[e].id,t=m[a],n="i"===a?0:t.apertura;"hecha"!==A.current&&(J(),R(-1),N({s:1,y:0,ms:900}),Q("hecha")),o(e),j(n),D.current=!1,G({...t,apertura:n},1900)},[G,Q]),er=(0,t.useCallback)((e,a)=>{ea();let t=f(e,-.95,.95),r=f(a,-.95,.95);D.current=!0,P.current.luzX=t,P.current.luzY=r,F.current.luzX=t,F.current.luzY=r,w({x:t,y:r}),Z()},[Z,ea]),en=e=>{let a=T.current.getBoundingClientRect(),t=Math.min(.5*a.height,.8*a.width);er((e.clientX-a.left-a.width/2)/t,-(e.clientY-a.top-a.height/2)/t)},eo=()=>{Y.current=!1},es=e=>{let a=e.shiftKey?.2:.08,t={ArrowLeft:[-a,0],ArrowRight:[a,0],ArrowUp:[0,a],ArrowDown:[0,-a]}[e.key];t&&(e.preventDefault(),er(P.current.luzX+t[0],P.current.luzY+t[1]))},el=(0,t.useRef)(null),ei=e=>{let a=el.current.getBoundingClientRect();er(((e.clientX-a.left)/a.width-.5)*1.9,-(.95*(2*((e.clientY-a.top)/a.height-.5))))},ec=r.Y[e],eu=e>0,ed="lista"!==u&&"sin-gl"!==u,em={"--enc-s":L.s,"--enc-y":`${L.y}%`,"--enc-t":`${L.ms}ms`};return(0,a.jsxs)("section",{className:`bc-inst${s?" is-js":""}${ed?" is-espera":""}`,"aria-labelledby":"bc-inst-t","data-acto":ec.id,"data-cine":z,children:[(0,a.jsxs)("header",{className:"bc-inst__cab",children:[(0,a.jsx)("p",{className:"bc-kicker",children:r.E.kicker}),(0,a.jsx)("h2",{id:"bc-inst-t",className:"bc-inst__h",children:r.E.titulo})]}),(0,a.jsx)("div",{className:"bc-inst__escena",children:(0,a.jsxs)("div",{ref:E,className:`bc-lienzo${"lista"===u?" is-lista":""}`,style:em,role:"group","aria-busy":"preparando"===u||void 0,tabIndex:0,"aria-label":"Escena: una lámpara ilumina la forma suspendida. Usa las flechas del teclado para mover la luz.",onKeyDown:es,onPointerDown:e=>{0!==e.button||e.target.closest("button")||(Y.current=!0,e.currentTarget.setPointerCapture(e.pointerId),en(e))},onPointerMove:e=>{Y.current&&en(e)},onPointerUp:eo,onPointerCancel:eo,children:[(0,a.jsx)("canvas",{ref:T,className:"bc-canvas","aria-hidden":"true"}),"error"===u||x?(0,a.jsx)("div",{className:"bc-sin-gl",role:"img","aria-label":"Alternativa estática: una forma oscura suspendida en un muro apenas iluminado."}):null,"lista"===u?(0,a.jsxs)(a.Fragment,{children:[(0,a.jsx)("p",{className:"bc-cine__momento","aria-hidden":"true",children:C>=0?r.E.momentos[C]:""},C),"corriendo"===z?(0,a.jsx)("button",{type:"button",className:"bc-cine__saltar",onClick:ea,children:r.E.saltar}):null]}):null,x?null:(0,a.jsx)("div",{className:"bc-espera","data-fase":u,"aria-hidden":"lista"===u||void 0,children:(0,a.jsxs)("div",{className:"bc-espera__cuerpo",children:[(0,a.jsx)("p",{className:"bc-espera__k",children:"La materia del sacrificio"}),"error"===u?(0,a.jsxs)(a.Fragment,{children:[(0,a.jsx)("p",{className:"bc-espera__t",children:"No se pudo preparar la escena."}),(0,a.jsx)("p",{className:"bc-espera__n",children:"Los tres actos y sus textos siguen disponibles. La escena depende de WebGL2 y no ha podido arrancar aquí."}),(0,a.jsx)("button",{type:"button",className:"bc-espera__btn",onClick:()=>{g.current?.reiniciar(),K("inicio"),W.current(!0)},children:"Reintentar"})]}):"manual"===u?(0,a.jsxs)(a.Fragment,{children:[(0,a.jsx)("p",{className:"bc-espera__t",children:"La materia permanece oculta."}),(0,a.jsx)("p",{className:"bc-espera__n",children:"Este navegador no puede preparar la escena sin detener la página durante la compilación. Puedes seguir leyendo sin ella, o prepararla ahora."}),(0,a.jsx)("button",{type:"button",className:"bc-espera__btn",onClick:()=>W.current(!0),children:"Preparar la instalación"})]}):(0,a.jsxs)(a.Fragment,{children:[(0,a.jsx)("p",{className:"bc-espera__t",children:"La materia permanece oculta."}),(0,a.jsx)("p",{className:"bc-espera__p",children:"inicio"===u?"La escena se prepara al acercarte.":"Preparando la instalación…"}),(0,a.jsx)("span",{className:"bc-espera__hilo","aria-hidden":"true"}),(0,a.jsx)("p",{className:"bc-espera__n",children:"Puedes seguir leyendo y recorriendo la página: la escena aparecerá aquí cuando esté lista. Si mueves la luz o cambias de acto, se aplicará al aparecer."})]})]})}),(0,a.jsx)("span",{className:"bc-sr",role:"status",children:"lista"===u?"La escena está lista.":"error"===u?"No se pudo preparar la escena.":""})]})}),(0,a.jsxs)("div",{className:"bc-inst__panel",children:[(0,a.jsx)("ol",{className:"bc-actos","aria-label":"Actos",children:r.Y.map((t,r)=>(0,a.jsx)("li",{children:(0,a.jsxs)("button",{type:"button",className:"bc-acto-btn","aria-current":r===e?"step":void 0,"aria-label":`Acto ${t.numero}: ${t.titulo}`,onClick:()=>et(r),children:[(0,a.jsx)("span",{className:"bc-acto-btn__n",children:t.numero}),(0,a.jsx)("span",{className:"bc-acto-btn__c",children:t.corto}),(0,a.jsx)("span",{className:"bc-acto-btn__t",children:t.titulo})]})},t.id))}),(0,a.jsxs)("p",{className:"bc-pista",children:[(0,a.jsxs)("span",{children:["Acto ",ec.numero]})," ",ec.pista]}),(0,a.jsxs)("div",{className:"bc-mandos",children:[(0,a.jsxs)("div",{className:"bc-mando bc-mando--luz",children:[(0,a.jsx)("span",{className:"bc-mando__k",id:"bc-luz-k",children:"Luz"}),(0,a.jsx)("p",{className:"bc-mando__eco",children:r.H.luz.frase}),(0,a.jsx)("div",{ref:el,className:"bc-pad",role:"group","aria-labelledby":"bc-luz-k","aria-describedby":"bc-luz-ay",tabIndex:0,onKeyDown:es,onPointerDown:e=>{e.currentTarget.setPointerCapture(e.pointerId),Y.current=!1,ei(e)},onPointerMove:e=>{e.buttons&&ei(e)},children:(0,a.jsx)("span",{className:"bc-pad__punto",style:{left:`${(_.x/.95/2+.5)*100}%`,top:`${(-_.y/.95/2+.5)*100}%`}})}),(0,a.jsxs)("span",{id:"bc-luz-ay",className:"bc-mando__ay",children:[(0,a.jsxs)("span",{className:"bc-mando__guia",children:[r.H.luz.guia," "]}),"Arrastra, o usa las flechas."]})]}),(0,a.jsxs)("label",{className:`bc-mando bc-mando--ap${eu?"":" is-off"}`,children:[(0,a.jsx)("span",{className:"bc-mando__k",id:"bc-ap-k",children:"Apertura"}),(0,a.jsx)("span",{className:"bc-mando__eco",children:r.H.apertura.frase}),(0,a.jsx)("span",{id:"bc-ap-ay",className:"bc-mando__ay bc-mando__guia",children:r.H.apertura.guia}),(0,a.jsx)("input",{type:"range",min:0,max:1,step:.01,value:M,disabled:!eu,onChange:e=>{var a;return a=Number(e.target.value),void(ea(),j(a),P.current.apertura=a,F.current.apertura=a,U.current&&(U.current.desde.apertura=a),Z())},"aria-labelledby":"bc-ap-k","aria-describedby":"bc-ap-ay","aria-valuetext":v(M)}),(0,a.jsx)("span",{className:"bc-mando__ay","aria-live":"polite",children:eu?v(M):"Disponible desde el Acto II"})]}),(0,a.jsxs)("div",{className:"bc-pasos",children:[(0,a.jsx)("button",{type:"button",className:"bc-paso",onClick:()=>et(Math.max(0,e-1)),disabled:0===e,children:"← Acto anterior"}),(0,a.jsx)("button",{type:"button",className:"bc-paso bc-paso--sig",onClick:()=>et(Math.min(r.Y.length-1,e+1)),disabled:e===r.Y.length-1,children:"Siguiente acto →"})]}),"lista"!==u||"hecha"!==z||b()?null:(0,a.jsxs)("button",{type:"button",className:"bc-volver",onClick:ee,children:["↺ ",r.E.volver]})]}),(0,a.jsx)("div",{className:"bc-inst__acto",children:r.Y.map((t,r)=>(0,a.jsxs)("article",{className:"bc-acto","data-activo":r===e?"":void 0,"aria-hidden":!!s&&r!==e||void 0,children:[(0,a.jsxs)("p",{className:"bc-acto__linea","aria-live":r===e?"polite":void 0,children:[(0,a.jsx)("span",{children:t.titulo})," ",t.linea]}),(0,a.jsxs)("details",{className:"bc-acto__mas",children:[(0,a.jsx)("summary",{children:"Qué ves · qué puedes hacer"}),(0,a.jsxs)("dl",{className:"bc-acto__ayuda",children:[(0,a.jsxs)("div",{children:[(0,a.jsx)("dt",{children:"Qué ves"}),(0,a.jsx)("dd",{children:t.ves})]}),(0,a.jsxs)("div",{children:[(0,a.jsx)("dt",{children:"Qué puedes hacer"}),(0,a.jsx)("dd",{children:t.haz})]}),(0,a.jsxs)("div",{children:[(0,a.jsx)("dt",{children:"Por qué importa"}),(0,a.jsx)("dd",{children:t.porque})]})]})]})]},t.id))})]})]})}],98363)},17562,e=>{"use strict";var a=e.i(43476),t=e.i(71645),r=e.i(41069),n=e.i(91206);let o=[.03,-.02,.012],s=[3,2.55,2.15],l=e=>e.Y0+1.1*e.U;function i(e,a){let t=document.createElement("canvas");return t.width=Math.max(1,Math.round(e)),t.height=Math.max(1,Math.round(a)),t}function c(e,a,t,r){let n=Math.max(1,Math.round(r)),o=e,s=new Float32Array(e.length);for(let r=0;r<2;r++){for(let e=0;e<t;e++){let t=0,r=e*a;for(let e=-n;e<=n;e++)t+=o[r+Math.min(a-1,Math.max(0,e))];for(let e=0;e<a;e++)s[r+e]=t/(2*n+1),t+=o[r+Math.min(a-1,e+n+1)]-o[r+Math.max(0,e-n)]}let r=new Float32Array(e.length);for(let e=0;e<a;e++){let o=0;for(let r=-n;r<=n;r++)o+=s[Math.min(t-1,Math.max(0,r))*a+e];for(let l=0;l<t;l++)r[l*a+e]=o/(2*n+1),o+=s[Math.min(t-1,l+n+1)*a+e]-s[Math.max(0,l-n)*a+e]}o=r,s=new Float32Array(e.length)}return o}function u(e,a,t){let r=e.getImageData(0,0,a,t).data,n=new Float32Array(a*t);for(let e=0;e<n.length;e++)n[e]=r[4*e+3]/255;return n}function d(e,a){e.moveTo(a[0][0],a[0][1]);for(let t=1;t<a.length;t++)e.lineTo(a[t][0],a[t][1]);e.closePath()}function m(e){let a=performance.now();return async()=>{performance.now()-a<10||(await e(),a=performance.now())}}async function p(e,a,t,r){var o,s,l;let p,h,f,b,{U:v,q:x}=a,g=m(r),y=(0,n.Q)()[e].map(t=>t.map(t=>({hueco:!!t.hueco,pts:t.pts.map(t=>{let r,n,o;return r=a.cx+t[0]*a.U,n=a.Y0+t[1]*a.U,o=a.s[e],[a.L[0]+(r-a.L[0])/o-a.objetivo[e]*a.U,a.L[1]+(n-a.L[1])/o]})}))),M=1/0,j=1/0,_=-1/0,w=-1/0;for(let e of y)for(let a of e)if(!a.hueco)for(let[e,t]of a.pts)M=Math.min(M,e),j=Math.min(j,t),_=Math.max(_,e),w=Math.max(w,t);let z=M-.035*v,q=_+.035*v,A=.17*v;if(q-z<A){let e=(z+q)/2;z=e-A/2,q=e+A/2}let C=Math.max(.03*a.H,j-.05*v),R=Math.min(a.H-.02*v,Math.max(w+.05*v,C+(q-z)*1.25)),L=.028*v,N=Math.max(28,.07*v),S=Math.min(z,M)-N,k=Math.min(C,j)-N,T=Math.max(q,_)+N-S,E=Math.max(R,w)+N-k,I=Math.max(2,Math.ceil(T*x)),P=Math.max(2,Math.ceil(E*x)),F=q-z,U=R-C,D=[z+.1*F,C+.004*v],O=[q-.1*F,C+.004*v],V=i(I,P),H=V.getContext("2d",{willReadFrequently:!0}),Y=()=>{H.setTransform(x,0,0,x,-S*x,-k*x)};for(let e of(Y(),H.fillStyle="#fff",y)){for(let a of(H.beginPath(),e))d(H,a.pts);H.fill("evenodd")}let $=u(H,I,P);await g(),H.setTransform(1,0,0,1,0,0),H.clearRect(0,0,I,P),Y();let X=(o=z,s=q,l=101+17*e,p=(0,n.E)(l),h=[],(f=(e,a,t,r,n,o,s)=>{for(let i=0;i<n;i++){let c=i/n,u=-(r-a),d=t-e,m=Math.hypot(u,d)||1,f=(p()-.5)*o+Math.sin(9*c+l)*o*.6;f+=Math.sin(3.1*c+.7*l)*o*1.4,s&&p()<s&&(f-=p()*o*4),h.push([e+(t-e)*c+u/m*f,a+(r-a)*c+d/m*f])}})(o,C,s,C,16,.5*(b=.022*v),0),f(s,C,s,R,34,1.2*b,.08),f(s,R,o,R,26,1.8*b,.3),f(o,R,o,C,34,1.2*b,.08),h).map(([e,a])=>{if(a>C+.02*v)return[e,a];let t=Math.min(1,Math.max(0,(e-D[0])/(O[0]-D[0])));return[e,a+L*Math.sin(Math.PI*t)]});H.beginPath(),d(H,X),H.fill(),H.globalCompositeOperation="destination-out";let B=(0,n.E)(300+31*e),Z=3+Math.floor(3*B());for(let a=0;a<Z;a++){let t=z+(.15+.7*B())*F,r=C+(.2+.72*B())*U,o=.6>B();H.beginPath(),d(H,(0,n.K)(t,r,(o?.008:.02+.02*B())*v,(o?.04+.05*B():.018+.02*B())*v,(B()-.5)*.5,.35,400+a+13*e,40)),H.fill()}H.globalCompositeOperation="source-over";let G=u(H,I,P);await g();let K=c($,I,P,3*x);await g();let W=c(G,I,P,4*x);await g();let Q=H.createImageData(I,P),J=H.createImageData(I,P),ee=Q.data,ea=J.data,et=[1,.86,.72][e],er=1/v,en=5+e;for(let a=0;a<P;a++){let r=k+a/x,n=Math.min(1,Math.max(0,(r-C)/U)),o=(.68+.9*Math.pow(n,1.2))*et,s=.18+.82*Math.pow(1-n,1.6);for(let l=0;l<I;l++){let i=a*I+l,c=G[i],u=$[i];if(c<.004&&u<.004)continue;let d=S+l/x,m=(d-z)/F,p=t(d*er*9,r*er*9),h=t(d*er*55+37,r*er*4),f=t(d*er*33+11,r*er*33+5),b=(m-.5)*Math.PI*en/(.3+.9*n)+1.4*Math.sin(5*n+1.7*e)+(p-.5)*2,v=s*Math.sin(b),g=s*Math.cos(b),y=Math.min(1,Math.max(0,(.86-W[i])*2.3))*c,M=Math.min(1,Math.max(0,.45+7*(W[a*I+Math.min(I-1,l+1)]-W[a*I+Math.max(0,l-1)]))),j=c*Math.min(.62,Math.max(.1,.21+.28*(p-.3)+.24*(h-.5)+.07*(f-.5)+.13*Math.max(0,-v))),_=Math.min(1,Math.max(0,(p-.35)/.4)),w=.5+.5*h,q=(185+-89*_)*w,A=(166+-114*_)*w,C=(136+-96*_)*w;q+=70*(1-(j=Math.min(.9,Math.max(j,.62*y))))*n,A+=22*(1-j)*n,C+=8*(1-j)*n;let R=(.82+.34*(1-m))*(1+.3*g);q*=o*R,A*=o*R,C*=o*R;let L=92+146*M,N=40+166*M,k=30+136*M,T=.75*y;q+=(L*o-q)*T,A+=(N*o-A)*T,C+=(k*o-C)*T;let E=0,U=0,D=0;if(u>.004){let e=Math.min(1.6,Math.max(.22,.55-3.6*(K[Math.min(P-1,a+1)*I+l]-K[Math.max(0,a-1)*I+l])+1.2*(K[a*I+Math.min(I-1,l+1)]-K[a*I+Math.max(0,l-1)]))),t=Math.min(1,.8*f+.2*p),r=e*(1-.28*K[i])*(.75+.5*n)*et;E=(120+85*t)*r,U=(44+128*t)*r,D=(32+106*t)*r}let O=.98*u,V=Math.max(j,O),H=4*i,Y=V>0?O/V:0;ee[H]=q+(E-q)*Y,ee[H+1]=A+(U-A)*Y,ee[H+2]=C+(D-C)*Y,ee[H+3]=255*V;let X=Math.max(c*(.05+.1*p+.08*Math.max(0,-v)+.42*y),.97*u);ea[H]=9,ea[H+1]=4,ea[H+2]=3,ea[H+3]=255*X}(7&a)==7&&await g()}H.setTransform(1,0,0,1,0,0),H.putImageData(Q,0,0),await g();let eo=i(I,P);eo.getContext("2d").putImageData(J,0,0);let es=i(.5*I,.5*P);es.getContext("2d").drawImage(eo,0,0,es.width,es.height);let el=i(.25*I,.25*P);el.getContext("2d").drawImage(es,0,0,el.width,el.height);let ei=i(.1*I,.1*P);ei.getContext("2d").drawImage(el,0,0,ei.width,ei.height);let ec=i(ei.width,ei.height),eu=ec.getContext("2d");eu.drawImage(ei,0,0),eu.globalCompositeOperation="source-in",eu.fillStyle="rgb(255,196,132)",eu.fillRect(0,0,ec.width,ec.height);let ed=Math.max(1,Math.ceil(T/4)),em=Math.max(1,Math.ceil(E/4)),ep=new Uint8Array(ed*em);for(let e=0;e<em;e++)for(let a=0;a<ed;a++){let t=Math.min(I-1,Math.floor(4*a*x)),r=Math.min(P-1,Math.floor(4*e*x));ep[e*ed+a]=ee[(r*I+t)*4+3]}return{tex:V,sombra:es,sombraSuave:ei,halo:ec,ox:S,oy:k,w:T,h:E,ancla:[(z+q)/2,C],enganches:[D,O],hit:ep,hw:ed,hh:em,mem:[z,C,q,R]}}async function h(e,a,t){let r=m(t),o=Math.max(2,Math.ceil(.5*e.W)),s=Math.max(2,Math.ceil(.5*e.H)),c=i(o,s),u=c.getContext("2d",{willReadFrequently:!0}),d=u.createImageData(o,s),p=d.data,h=1/e.U,f=l(e),b=e.cx-.74*e.U,v=b>6,x=(e,t)=>.6*a(e*h*26+91,t*h*30+17)+.4*a(e*h*70+5,t*h*70+61);for(let t=0;t<s;t++){let n=t/.5,s=n>f;(7&t)==7&&await r();for(let r=0;r<o;r++){let l=r/.5,i=(t*o+r)*4;if(s){let t=a(l*h*7+41,n*h*22+3),r=a(l*h*2.2+70,n*h*9+8),o=1/(1+Math.pow(Math.hypot((l-e.L[0])*.55,(n-e.L[1])*1.6)*h/.32,2.4)),s=(.62+.5*t)*(.7+.6*r)*(.1+1.3*o)*(1-.35*Math.exp(-(n-f)*h*40));p[i]=30*s+30*o,p[i+1]=23*s+15*o,p[i+2]=18*s+6*o,p[i+3]=255;continue}let c=v&&l<b,u=a(l*h*12+3,n*h*12+7),d=a(l*h*2.4+20,n*h*2.1+44),m=Math.pow(a(l*h*6+8,n*h*.8+3),2.2)*Math.max(0,1-n/(.9*f)),g=a(l*h*50+13,n*h*1.6+2),y=1/(1+Math.pow(Math.hypot(l-e.L[0],n-e.L[1])*h/1.25,2)),M=x(l,n)-x(l,n-3),j=Math.max(0,1-(f-n)*h*.9)*y,_=(1-.45*Math.exp(-(f-n)*h*30))*(1-.42*Math.exp(-(f-n)*h*4.5)),w=1-.5*Math.exp(-n*h*2.6),z=1;if(v){let e=(l-b)*h;c?(z=.62-.18*Math.min(1,-(1.4*e)),y*=.55):z=1-.38*Math.exp(-(5.5*e)),.006>Math.abs(e)&&(z*=.45)}let q=(.62+.4*u)*(.9+.14*g)*(.76+.5*d)*(1-.32*m)*(.12+1.4*y)*_*w*z*(1+5.5*M*j);p[i]=57*q+34*y,p[i+1]=44*q+16*y,p[i+2]=36*q+6*y,p[i+3]=255}}u.putImageData(d,0,0);let g=(0,n.E)(1933);u.save(),u.scale(.5,.5);let y=e.H,M=e.W,j=[.045,.11,.2,.34,.56,1].map(e=>f+e*(y-f));for(let a=0;a<j.length-1;a++){let t=j[a],r=j[a+1],n=.6+.4*(t-f)/(y-f),o=.6+.4*(r-f)/(y-f),s=.5*e.U;for(let l=-8;l<=8;l++){let i=e.cx+(l+a%2*.37)*s*n,c=e.cx+(l+a%2*.37)*s*o,d=e.cx+(l+a%2*.37+1)*s*n,m=e.cx+(l+a%2*.37+1)*s*o;if(d<0||i>M)continue;let p=g();u.fillStyle=p>.5?`rgba(255,214,160,${.02+.04*(p-.5)})`:`rgba(0,0,0,${.04+.1*(.5-p)})`,u.beginPath(),u.moveTo(i,t),u.lineTo(d,t),u.lineTo(m,r),u.lineTo(c,r),u.closePath(),u.fill(),u.strokeStyle="rgba(0,0,0,0.3)",u.lineWidth=1.2,u.beginPath(),u.moveTo(i,t),u.lineTo(c,r),u.stroke()}u.strokeStyle="rgba(0,0,0,0.34)",u.lineWidth=1.4,u.beginPath(),u.moveTo(0,t),u.lineTo(M,t),u.stroke(),u.strokeStyle="rgba(255,214,160,0.05)",u.lineWidth=1,u.beginPath(),u.moveTo(0,t+1.6),u.lineTo(M,t+1.6),u.stroke()}return u.restore(),c}let f=[-.16,.14,-.09],b=[90,19],v=[2,1,0],x=()=>"function"==typeof matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches,g=(e,a,t)=>Math.min(t,Math.max(a,e)),y=(e,a,t)=>{let r=g((t-e)/(a-e),0,1);return r*r*(3-2*r)};e.s(["Negativo",0,function(){let e=(0,t.useRef)(null),i=(0,t.useRef)(null),[c,u]=(0,t.useState)("espera"),[d,m]=(0,t.useState)(0),[M,j]=(0,t.useState)(!1),[_,w]=(0,t.useState)(!1),z=(0,t.useRef)(0),q=(0,t.useRef)(null),A=(0,t.useRef)([]),C=(0,t.useRef)(null),R=(0,t.useRef)(1),L=(0,t.useRef)([...f]),N=(0,t.useRef)([0,0,0]),S=(0,t.useRef)([null,null,null]),k=(0,t.useRef)([0,0,0]),T=(0,t.useRef)([0,0,0]),E=(0,t.useRef)([0,0,0]),I=(0,t.useRef)(0),P=(0,t.useRef)(null),F=(0,t.useRef)(0),U=(0,t.useRef)(0),D=(0,t.useRef)(!1),O=(0,t.useRef)(!1),V=(0,t.useRef)(!1),H=(0,t.useRef)(!1),Y=(0,t.useRef)([[90,19],[90,19],[90,19]]),$=(0,t.useRef)([0,0,0]),X=(0,t.useRef)(!1),B=(0,t.useRef)(-1),Z=(0,t.useRef)(!1),G=(0,t.useRef)(0),K=(0,t.useCallback)(()=>{let e=i.current,a=q.current,t=C.current;if(!e||!a||!t||A.current.length<3)return;let r=e.getContext("2d");if(!r)return;let{W:n,H:s,U:c,L:u,s:d}=a,m=I.current;r.setTransform(R.current,0,0,R.current,0,0),r.globalCompositeOperation="source-over",r.globalAlpha=1,r.drawImage(t,0,0,n,s);let p=0,h=0;for(let e=0;e<3;e++){let a=A.current[e],t=(a.mem[0]+a.mem[2])/2+(L.current[e]-o[e])*c;p+=y(.16*c,0,Math.abs(t-u[0])),h+=k.current[e]}let f=1-.1*Math.min(1,p),b=u[0]+.05*h*c,x=r.createRadialGradient(b,u[1],0,b,u[1],(1.15+.3*m)*c);x.addColorStop(0,`rgba(255,176,96,${(.1+.22*m)*f})`),x.addColorStop(.55,`rgba(200,120,60,${(.04+.1*m)*f})`),x.addColorStop(1,"rgba(0,0,0,0)"),r.globalCompositeOperation="lighter",r.fillStyle=x,r.fillRect(0,0,n,s),r.globalCompositeOperation="source-over";let g=[0,1,2].map(e=>((e,a,t)=>{let r=(L.current[e]-o[e])*t,n=k.current[e],s=.55*n,l=1.15*n,i=1-Math.min(.08,.9*Math.abs(n)),c=Math.cos(s),u=Math.sin(s),[d,m]=a.ancla;return{punto:(e,a)=>{let t=a-m,n=(e-d)*i+l*t;return[d+r+c*n-u*t,m+u*n+c*t]},aplicar:e=>{e.translate(d+r,m),e.rotate(s),e.transform(1,0,l,1,0,0),e.scale(i,1),e.translate(-d,-m)}}})(e,A.current[e],c)),M=[.22,.45,.75];if(r.save(),r.beginPath(),r.rect(0,0,n,l(a)),r.clip(),m>.01)for(let e of v){let a=A.current[e];r.save(),r.translate(u[0],u[1]),r.scale(1.07*d[e],1.07*d[e]),r.translate(-u[0],-u[1]),g[e].aplicar(r),r.globalAlpha=.26*m,r.drawImage(a.sombraSuave,a.ox,a.oy,a.w,a.h),r.restore()}for(let e of v){let a=A.current[e],t=Math.min(1,M[e]+m);r.save(),r.translate(u[0],u[1]),r.scale(d[e],d[e]),r.translate(-u[0],-u[1]),g[e].aplicar(r),t<1&&(r.globalAlpha=.92*(1-t),r.drawImage(a.sombraSuave,a.ox,a.oy,a.w,a.h)),r.globalAlpha=(.86+.12*m)*t,r.drawImage(a.sombra,a.ox,a.oy,a.w,a.h),r.restore()}r.restore();let j=P.current?.i??-1;for(let e of v){let a=A.current[e],t=g[e];e<2&&(r.save(),r.translate(.014*c,.02*c),t.aplicar(r),r.globalAlpha=.34,r.drawImage(a.sombraSuave,a.ox,a.oy,a.w,a.h),r.restore());let n=e===j?.3:e===B.current?.2:V.current&&e===z.current?.24:0;r.save();let[s,l]=[(a.mem[0]+a.mem[2])/2,(a.mem[1]+a.mem[3])/2];t.aplicar(r),r.translate(s,l),r.scale(1.05,1.03),r.translate(-s,-l),r.globalCompositeOperation="lighter",r.globalAlpha=.1+n+.18*m,r.drawImage(a.halo,a.ox,a.oy,a.w,a.h),r.restore();let i=V.current&&e===z.current||e===j;for(let n of(r.globalAlpha=1,r.strokeStyle=i?"rgba(200,149,90,0.85)":"rgba(214,196,168,0.36)",r.lineWidth=1,r.beginPath(),a.enganches)){let[s,l]=t.punto(n[0],n[1]),i=n[0]+(L.current[e]-o[e])*c+(n===a.enganches[0]?-.02:.02)*c;r.moveTo(i,0),r.lineTo(s,l)}if(r.stroke(),r.save(),t.aplicar(r),r.globalAlpha=1-.22*m,r.drawImage(a.tex,a.ox,a.oy,a.w,a.h),r.restore(),!H.current){let[e,n]=t.punto((a.mem[0]+a.mem[2])/2,a.mem[3]),o=Math.max(14,(a.mem[2]-a.mem[0])*.28);r.strokeStyle="rgba(232,212,180,0.6)",r.lineWidth=1.2,r.beginPath(),r.moveTo(e-o,n-5),r.lineTo(e-o-5,n),r.lineTo(e-o,n+5),r.moveTo(e+o,n-5),r.lineTo(e+o+5,n),r.lineTo(e+o,n+5),r.stroke()}}r.globalAlpha=1;let _=r.createRadialGradient(n/2,.45*s,.25*Math.min(n,s),n/2,.5*s,.62*Math.hypot(n,s));_.addColorStop(0,"rgba(4,3,2,0)"),_.addColorStop(1,`rgba(4,3,2,${.55+.25*m})`),r.fillStyle=_,r.fillRect(0,0,n,s)},[]),W=(0,t.useRef)(()=>{}),Q=(0,t.useCallback)(a=>{let t;F.current=0;let r=Math.min(.05,U.current?(a-U.current)/1e3:.016);U.current=a;let n=x(),s=!!P.current;for(let e=0;e<3;e++){let t=S.current[e];if(null!==t&&P.current?.i!==e)if(n)L.current[e]=t,N.current[e]=0,S.current[e]=null;else if(a<$.current[e])s=!0;else{let[a,n]=Y.current[e],o=-a*(L.current[e]-t)-n*N.current[e];N.current[e]+=o*r,L.current[e]+=N.current[e]*r,X.current&&(E.current[e]=.9*N.current[e]),1e-4>Math.abs(L.current[e]-t)&&.001>Math.abs(N.current[e])?(L.current[e]=t,N.current[e]=0,S.current[e]=null):s=!0}if(null===S.current[e]&&(Y.current[e]=b),n)k.current[e]=0,T.current[e]=0;else{E.current[e]*=Math.exp(-(7*r));let a=g(-(.05*E.current[e]),-.07,.07),t=-58*(k.current[e]-a)-7.5*T.current[e];T.current[e]+=t*r,k.current[e]+=T.current[e]*r,Math.abs(k.current[e])>5e-4||Math.abs(T.current[e])>.005||Math.abs(E.current[e])>.002?s=!0:(k.current[e]=0,T.current[e]=0)}}X.current&&S.current.every(e=>null===e)&&(X.current=!1);let l=(t=g(1-L.current.reduce((e,a,t)=>e+Math.abs(a-o[t]),0)/.06,0,1))*t;n?I.current=l:(I.current+=(l-I.current)*Math.min(1,2.4*r),Math.abs(l-I.current)>.002?s=!0:I.current=l),!s&&e.current&&(e.current.dataset.x=L.current.map(e=>e.toFixed(3)).join(" ")),!n&&G.current<.6&&I.current>=.6&&(T.current[0]+=.2,T.current[1]-=.15,T.current[2]+=.1,s=!0),G.current=I.current;let i=I.current>.92;i!==O.current&&(O.current=i,j(i)),K(),s&&D.current&&"hidden"!==document.visibilityState?F.current=requestAnimationFrame(e=>W.current(e)):U.current=0},[K]);(0,t.useEffect)(()=>{W.current=Q},[Q]);let J=(0,t.useCallback)(()=>{!F.current&&D.current&&(F.current=requestAnimationFrame(e=>W.current(e)))},[]),ee=(0,t.useCallback)(e=>{.04>Math.abs(L.current[e]-o[e])&&(Y.current[e]=b,$.current[e]=0,S.current[e]=o[e]),J()},[J]);(0,t.useEffect)(()=>{let a=e.current,t=i.current;if(!a||!t)return;if(!t.getContext("2d"))return void u("sin-canvas");let r=!0,l=!1,c="",d=function(){let e=(0,n.E)(1933),a=new Float32Array(16384);for(let t=0;t<a.length;t++)a[t]=e();let t=(e,t)=>{let r=Math.floor(e),n=Math.floor(t),o=e-r,s=t-n;o=o*o*(3-2*o),s=s*s*(3-2*s);let l=127&r,i=127&n,c=r+1&127,u=n+1&127,d=a[128*i+l],m=a[128*i+c],p=a[128*u+l];return d+(m-d)*o+(p-d)*s+(d-m-p+a[128*u+c])*o*s};return(e,a)=>.55*t(e,a)+.3*t(2.03*e+17.1,2.03*a+5.3)+.15*t(4.1*e+3.7,4.1*a+29.9)}(),m=()=>{Z.current||!q.current||H.current||x()||(Z.current=!0,T.current[0]+=.3,T.current[1]-=.22,T.current[2]+=.16,J())},f=async()=>{var e;let n,i,b,v=Math.round(a.clientWidth),x=Math.round(a.clientHeight);if(!v||!x||l||`${v}x${x}`===c)return;l=!0,c=`${v}x${x}`;let g=700>Math.min(innerWidth,innerHeight),y=Math.min(window.devicePixelRatio||1,g?1.5:1.75),M=(e=Math.min(y,1.25),n=Math.min(v/1,x/1.3),i=Math.max(.04*x,(x-1.3*n)/2+.09*n),b=v/2,{W:v,H:x,U:n,cx:b,Y0:i,L:[b+.02*n,i+1.22*n],s:s,objetivo:o,q:e}),j=()=>new Promise(e=>setTimeout(e,0)),_=await h(M,d,j),w=[];for(let e=0;e<3;e++){if(!r)return;w.push(await p(e,M,d,j))}r&&(R.current=y,t.width=Math.round(v*y),t.height=Math.round(x*y),q.current=M,C.current=_,A.current=w,a.dataset.planos=w.map(e=>`${Math.round((e.mem[0]+e.mem[2])/2)},${Math.round((e.mem[1]+e.mem[3])/2)}`).join(" "),a.dataset.u=M.U.toFixed(1),a.dataset.x=L.current.map(e=>e.toFixed(3)).join(" "),l=!1,u("lista"),K(),D.current&&m(),`${Math.round(a.clientWidth)}x${Math.round(a.clientHeight)}`!==c&&f())},b=new IntersectionObserver(([e])=>{e.isIntersecting&&(b.disconnect(),f())},{rootMargin:"150% 0px 150% 0px"});b.observe(a);let v=new IntersectionObserver(([e])=>{D.current=e.intersectionRatio>0,e.intersectionRatio>=.5&&m(),e.isIntersecting&&J()},{threshold:[0,.5]});v.observe(a);let g=0,y=new ResizeObserver(()=>{q.current&&(clearTimeout(g),g=window.setTimeout(f,220))});y.observe(a);let M=()=>{"hidden"!==document.visibilityState&&J()};return document.addEventListener("visibilitychange",M),()=>{r=!1,b.disconnect(),v.disconnect(),y.disconnect(),clearTimeout(g),document.removeEventListener("visibilitychange",M),cancelAnimationFrame(F.current),F.current=0}},[K,J]);let ea=e=>{let a=i.current.getBoundingClientRect();return[e.clientX-a.left,e.clientY-a.top]},et=(e,a,t=10)=>{let r=q.current;if(!r)return -1;for(let n=0;n<3;n++){let s=A.current[n],l=e-(L.current[n]-o[n])*r.U,[i,c,u,d]=s.mem;if(l>=i-t&&l<=u+t&&a>=c-t&&a<=d+t)return n;let m=Math.floor((l-s.ox)/4),p=Math.floor((a-s.oy)/4);if(m>=0&&p>=0&&m<s.hw&&p<s.hh&&s.hit[p*s.hw+m]>30)return n}return -1},er=e=>{let a=P.current;a&&a.id===e.pointerId&&(P.current=null,e.currentTarget.classList.remove("is-arrastre"),ee(a.i))},en=e=>{z.current=e,m(e),V.current=!0,K()};return(0,a.jsxs)("section",{className:"bc-neg","aria-labelledby":"bc-neg-t","data-alineado":M?"":void 0,children:[(0,a.jsxs)("header",{className:"bc-neg__cab",children:[(0,a.jsx)("p",{className:"bc-kicker",children:r.F.kicker}),(0,a.jsx)("h2",{id:"bc-neg-t",className:"bc-neg__h",children:r.F.titulo}),(0,a.jsx)("p",{className:"bc-neg__linea",children:r.F.linea})]}),(0,a.jsxs)("div",{ref:e,className:`bc-neg__escena${"lista"===c?" is-lista":""}`,role:"group",tabIndex:0,"aria-label":r.F.aria,"aria-describedby":"bc-neg-ay",onKeyDown:e=>{let a=z.current;if("1"===e.key||"2"===e.key||"3"===e.key){e.preventDefault(),en(Number(e.key)-1);return}if("ArrowUp"===e.key||"ArrowDown"===e.key){e.preventDefault(),en((a+("ArrowDown"===e.key?1:2))%3);return}let t="ArrowLeft"===e.key?-1:+("ArrowRight"===e.key);if(!t)return;e.preventDefault(),V.current=!0,H.current=!0,_||w(!0),S.current[a]=null;let r=e.shiftKey?.03:.008;L.current[a]=g(L.current[a]+t*r,o[a]-.26,o[a]+.26),E.current[a]=t*(e.shiftKey?1.2:.5),J()},onKeyUp:e=>{("ArrowLeft"===e.key||"ArrowRight"===e.key)&&ee(z.current)},onBlur:()=>{V.current=!1,K()},children:[(0,a.jsx)("canvas",{ref:i,className:"bc-neg__canvas","aria-hidden":"true",onPointerDown:e=>{if(0!==e.button||!q.current)return;let[a,t]=ea(e),r=et(a,t,"touch"===e.pointerType?24:10);r<0||(e.currentTarget.setPointerCapture(e.pointerId),P.current={i:r,id:e.pointerId,x0:L.current[r],p0:a,ultimo:a,t:performance.now()},S.current[r]=null,N.current[r]=0,z.current=r,m(r),V.current=!1,H.current=!0,_||w(!0),T.current[r]+=.06,e.currentTarget.classList.add("is-arrastre"),J())},onPointerMove:e=>{let a=P.current,t=q.current;if(!t)return;let[r,n]=ea(e);if(!a||a.id!==e.pointerId){if("mouse"===e.pointerType){let a=et(r,n);e.currentTarget.classList.toggle("is-sobre",a>=0),a!==B.current&&(B.current=a,K())}return}let s=performance.now(),l=g(a.x0+(r-a.p0)/t.U,o[a.i]-.26,o[a.i]+.26),i=o[a.i]-l;L.current[a.i]=l+.5*i*y(.028,0,Math.abs(i));let c=Math.max(1,s-a.t);E.current[a.i]=.6*E.current[a.i]+.4*((r-a.ultimo)/t.U/(c/1e3)),a.ultimo=r,a.t=s,J()},onPointerUp:er,onPointerCancel:er,onPointerLeave:e=>{e.currentTarget.classList.remove("is-sobre"),B.current>=0&&(B.current=-1,K())}}),(0,a.jsx)("p",{className:"bc-neg__toque","aria-hidden":"true","data-oculto":_||"lista"!==c?"":void 0,children:r.F.toque}),(0,a.jsx)("p",{className:"bc-neg__encuentro","aria-hidden":!M,children:r.F.encuentro}),(0,a.jsx)("span",{className:"bc-sr",role:"status",children:M?r.F.encuentroSr:""}),"sin-canvas"===c?(0,a.jsx)("p",{className:"bc-neg__sin",children:r.F.sinCanvas}):null]}),(0,a.jsxs)("div",{className:"bc-neg__mandos",children:[(0,a.jsx)("div",{className:"bc-neg__planos",role:"group","aria-label":"Plano seleccionado para el teclado",children:r.F.planos.map((t,r)=>(0,a.jsx)("button",{type:"button",className:"bc-neg__plano","aria-pressed":d===r,onClick:()=>{en(r),e.current?.focus()},children:t},t))}),(0,a.jsx)("button",{type:"button",className:"bc-neg__reunir","aria-disabled":!!M||void 0,onClick:()=>{if(X.current||O.current&&S.current.every(e=>null===e))return;let e=performance.now(),a=[[26,9,0],[21,8.2,120],[17,7.4,250]];H.current=!0,w(!0);let t=!1;for(let r=0;r<3;r++)if(P.current?.i!==r){if(!(Math.abs(L.current[r]-o[r])>.003)){L.current[r]=o[r];continue}Y.current[r]=[a[r][0],a[r][1]],$.current[r]=e+(Math.abs(L.current[r]-o[r])>.02?a[r][2]:0),S.current[r]=o[r],N.current[r]=0,t=!0}X.current=t,J()},children:r.F.reunir}),(0,a.jsx)("button",{type:"button",className:"bc-neg__separar",onClick:()=>{X.current=!1;for(let e=0;e<3;e++)Y.current[e]=b,$.current[e]=0,S.current[e]=f[e],N.current[e]=0;J()},children:r.F.separar}),(0,a.jsx)("p",{id:"bc-neg-ay",className:"bc-neg__ay",children:r.F.ayuda})]})]})}],17562)},82233,e=>{"use strict";var a=e.i(43476),t=e.i(71645),r=e.i(41069),n=e.i(65258),o=e.i(38319);let s=[[.11,.02],[.25,.02],[.39,.02],[.56,.09],[.8,9]];e.s(["Umbral",0,function(){let e=(0,t.useRef)(null),l=(0,t.useRef)(null),i=(0,t.useRef)(null),[c,u]=(0,t.useState)(!1);return(0,o.f)(e,.5),(0,t.useEffect)(()=>{let e=()=>{let e=(0,n.D)();if(e){for(let a of[l.current,i.current])a&&(a.width=e.width,a.height=e.height,a.getContext("2d")?.drawImage(e,0,0));u(!0)}};return e(),(0,n.g)(e)},[]),(0,a.jsx)("section",{ref:e,className:"bc-paso-umbral","aria-label":"Transición: el cuerpo se retira",children:(0,a.jsxs)("div",{className:"bc-paso-umbral__fijo",children:[(0,a.jsxs)("div",{className:"bc-paso-umbral__sala","aria-hidden":"true",children:[(0,a.jsx)("span",{className:"bc-paso-umbral__arriba"}),(0,a.jsx)("span",{className:"bc-paso-umbral__luz"}),(0,a.jsx)("span",{className:"bc-paso-umbral__suelo"}),(0,a.jsx)("span",{className:"bc-paso-umbral__huella","data-sin-imagen":c?void 0:""}),(0,a.jsx)("canvas",{ref:i,className:"bc-paso-umbral__marca","data-vacia":c?void 0:""}),(0,a.jsx)("canvas",{ref:l,className:"bc-paso-umbral__forma","data-vacia":c?void 0:""}),(0,a.jsx)("span",{className:"bc-paso-umbral__cable"}),(0,a.jsxs)("span",{className:"bc-paso-umbral__hilos",children:[(0,a.jsx)("i",{}),(0,a.jsx)("i",{}),(0,a.jsx)("i",{})]})]}),(0,a.jsx)("div",{className:"bc-paso-umbral__lineas",children:r.G.lineas.map((e,t)=>(0,a.jsx)("p",{"data-largo":e.length>40?"":void 0,style:{"--c":s[t][0],"--h":s[t][1]},children:e},e))})]})})}])},65258,e=>{"use strict";let a=null,t=0,r=new Set;e.s(["g",0,function(e){return r.add(e),()=>r.delete(e)},"n",0,function(e){let n=performance.now();if(!(n-t<1200)&&e.width&&e.height){t=n;try{let t=Math.min(e.width,720),n=Math.round(e.height*t/e.width),o=a&&a.width===t&&a.height===n?a:document.createElement("canvas");o.width=t,o.height=n,o.getContext("2d")?.drawImage(e,0,0,t,n),a=o,r.forEach(e=>e())}catch{}}},"D",0,function(){return a}])},91206,e=>{"use strict";function a(e){let a=e>>>0;return()=>{let e=a=a+0x6d2b79f5>>>0;return e=Math.imul(e^e>>>15,1|e),(((e^=e+Math.imul(e^e>>>7,61|e))^e>>>14)>>>0)/0x100000000}}function t(e,a=5){let r=Array.from({length:a},(a,t)=>({k:t+2,a:e()/(t+1.4),f:e()*Math.PI*2}));return e=>r.reduce((a,t)=>a+t.a*Math.sin(t.k*e+t.f),0)}function r(e,n,o,s,l,i,c,u=64){let d=a(c),m=t(d),p=t(d,3),h=Math.cos(l),f=Math.sin(l),b=[];for(let a=0;a<u;a++){let t=a/u*Math.PI*2,r=1+i*(.9*m(t)+.35*p(3.1*t)),l=Math.cos(t)*o*r,c=Math.sin(t)*s*r;b.push([e+l*h-c*f,n+l*f+c*h])}return b}function n(e,r,o,s,l,i,c,u=44){let d=a(c),m=t(d),p=t(d),h=[],f=[];for(let a=0;a<=u;a++){let t=a/u,n=1-t,c=n*n*e[0]+2*n*t*r[0]+t*t*o[0],d=n*n*e[1]+2*n*t*r[1]+t*t*o[1],b=2*n*(r[0]-e[0])+2*t*(o[0]-r[0]),v=2*n*(r[1]-e[1])+2*t*(o[1]-r[1]),x=Math.hypot(b,v)||1,g=-v/x,y=b/x,M=.85*Math.sqrt(Math.min(1,9*Math.min(t,1-t)))+.15,j=(s+(l-s)*t)/2*M,_=1+i*m(7*t),w=1+i*p(7*t);h.push([c+g*j*_,d+y*j*_]),f.push([c-g*j*w,d-y*j*w])}return[...h,...f.reverse()]}function o(){return[[[{pts:n([-.5,.2],[-.33,.215],[-.13,.245],.05,.068,.26,11)}],[{pts:n([-.07,.235],[.22,.2],[.46,.36],.078,.044,.24,12)}],[{pts:r(.15,.232,.11,.07,.45,.32,13)}],[{pts:n([.44,.34],[.47,.42],[.43,.5],.026,.008,.45,14)}],[{pts:n([.4,.33],[.39,.39],[.405,.46],.018,.006,.45,16)}],[{pts:n([.455,.33],[.53,.15],[.62,-.06],.009,.006,.05,17)}],[{pts:r(.03,.47,.045,.07,.2,.3,15)}]],[[{pts:r(.035,.42,.16,.25,.22,.24,21)},{pts:r(.05,.43,.05,.13,.32,.45,23),hueco:!0},{pts:n([-.09,.3],[-.06,.315],[-.03,.34],.016,.008,.3,26),hueco:!0},{pts:n([-.1,.37],[-.07,.385],[-.04,.41],.014,.007,.3,27),hueco:!0}],[{pts:r(-.045,.26,.12,.085,-.35,.3,22)}],[{pts:n([.01,-.04],[-.01,.07],[.02,.17],.011,.02,.15,24)}],[{pts:r(.02,.165,.032,.022,.5,.4,29)}],[{pts:r(-.36,.21,.05,.03,.1,.3,25)}]],[[{pts:n([-.005,-.08],[.01,.2],[.012,.47],.034,.03,.14,31)}],[{pts:n([.03,.55],[.035,.8],[.02,1.05],.03,.026,.14,36)}],[{pts:r(.09,.72,.19,.14,.42,.28,32)}],[{pts:r(.16,.87,.07,.1,.25,.35,33)}],[{pts:n([.17,.94],[.15,1],[.18,1.06],.012,.005,.3,37)}],[{pts:r(.31,.23,.05,.03,.2,.3,34)}],[{pts:r(-.03,.6,.04,.05,.4,.3,35)}]]]}e.s(["Q",0,o,"V",0,function(){return o().flat().map(e=>e.map(e=>"M"+e.pts.map(([e,a])=>`${e.toFixed(4)} ${a.toFixed(4)}`).join("L")+"Z").join(""))},"K",0,r,"E",0,a])},38319,e=>{"use strict";var a=e.i(71645);e.s(["f",0,function(e,t=.5){(0,a.useEffect)(()=>{let a=e.current;if(!a)return;if(matchMedia("(prefers-reduced-motion: reduce)").matches)return void a.style.setProperty("--p",String(t));let r=0,n=!1,o=()=>{r=0;let e=a.getBoundingClientRect(),t=Math.max(1,e.height-innerHeight),n=Math.min(1,Math.max(0,-e.top/t));a.style.setProperty("--p",n.toFixed(4))},s=()=>{n&&!r&&(r=requestAnimationFrame(o))},l=new IntersectionObserver(([e])=>{n=e.isIntersecting,s()},{rootMargin:"20% 0px 20% 0px"});return l.observe(a),addEventListener("scroll",s,{passive:!0}),addEventListener("resize",s),o(),()=>{l.disconnect(),removeEventListener("scroll",s),removeEventListener("resize",s),cancelAnimationFrame(r)}},[e,t])}])},41069,e=>{"use strict";e.s(["Y",0,[{id:"i",numero:"I",titulo:"La aparición de la forma",corto:"Aparición",pista:"Lo que no se ilumina, no existe.",linea:"Algo cuelga en la oscuridad. Todavía no se sabe qué.",ves:"Una masa que cuelga de un solo punto. La luz apenas roza sus bordes y sus pliegues.",haz:"Mueve la luz. Cada posición descubre otro volumen y desplaza su sombra en el muro.",porque:"No hay figura hasta que la luz decide dónde está. Aquí el cuerpo existe por lo que se le ilumina."},{id:"ii",numero:"II",titulo:"La materia se abre",corto:"Apertura",pista:"Un adentro que la superficie no muestra.",linea:"La luz se ensancha y la forma enseña que tiene un adentro.",ves:"Una materia retorcida que una cuerda tira de lado, otra parte que cede por su peso y una grieta que se abre en bolsas desiguales, con capas por dentro.",haz:"Abre o cierra la materia con el control «Apertura». Sin dejar de mover la luz.",porque:"La herida no es un detalle: es el modo de leer la pieza. Cuanto más se abre, menos cuerpo y más soporte."},{id:"iii",numero:"III",titulo:"El sacrificio sin altar",corto:"Sin altar",pista:"Baja la luz: la sombra crece. Abajo, un lugar que nadie ocupa.",linea:"No hay escena ni testigos. Solo un cuerpo-emblema y el vacío que lo rodea.",ves:"La luz viene de abajo y la sombra sube por el muro. Desde arriba, otra luz marca en el suelo un rectángulo vacío; solo la sombra del cuerpo entra en él.",haz:"Prueba a mover la luz hasta que la sombra pese más que la forma.",porque:"El altar está donde no hay nada. El sacrificio queda en la sombra y en el espacio que se deja vacío."}],"E",0,{kicker:"Instalación I",titulo:"La materia del sacrificio",saltar:"Saltar y explorar",volver:"Volver a ver la aparición",momentos:["Oscuridad.","Algo cuelga.","La luz lo encuentra.","Tiene un adentro.","La materia se abre.","Queda la sombra."]},"m",0,{titulo:"La forma que permanece",linea:"No queda el cuerpo. Queda el lugar donde la luz no pudo pasar.",volver:"Volver a la pintura"},"U",0,["La materia resiste: la fisura apenas se insinúa.","La materia cede: se ve el interior.","La materia queda abierta: el cuerpo es ya soporte."],"H",0,{luz:{frase:"La luz revela lo que la oscuridad protege.",guia:"Desplaza la iluminación y descubre cómo cambia la forma."},apertura:{frase:"La superficie no cuenta toda la historia.",guia:"Explora la apertura para observar el vacío que atraviesa la materia."}},"F",0,{kicker:"Instalación II",titulo:"El negativo del cuerpo",linea:"Tres membranas cuelgan ante un muro. Ninguna contiene el cuerpo.",toque:"Arrastra los planos · mira el muro",ayuda:"Arrastra un plano a izquierda o derecha. Con teclado: elige plano (1, 2, 3 o ↑↓) y muévelo con ← →.",aria:"Tres planos suspendidos delante de un muro, iluminados desde abajo. Sus sombras se suman en el muro. Usa las flechas izquierda y derecha para mover el plano elegido; arriba y abajo para cambiar de plano.",planos:["Delante","En medio","Al fondo"],reunir:"Reunir la figura",separar:"Separar los planos",encuentro:"Ningún plano lo contiene. Solo su sombra lo reúne.",encuentroSr:"Las tres sombras coinciden: en el muro aparece una figura suspendida.",sinCanvas:"Este navegador no puede dibujar la sala."},"G",0,{lineas:["El cuerpo se retira.","Queda el lugar que ocupaba.","Y su sombra, repartida.","Cuando el cuerpo deja de ser una forma completa, ¿qué permanece de él?","En la siguiente sala, la figura ya no existe en una sola pieza. Solo puede encontrarse reuniendo sus sombras."]}])}]);