(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,17295,e=>{"use strict";var a=e.i(43476),o=e.i(71645);let r="/san-pedro/san-pedro",s="Pedro, anciano de barba y cabello canosos, con la boca entreabierta y la mirada alzada al cielo, apoya la cabeza en una mano. Viste un manto pardo y ocre y con la otra mano sostiene un objeto oscuro. A la derecha hay un bloque de piedra claro. El fondo es oscuro; la luz cae sobre el rostro, la barba y el manto.",t="San Pedro penitente",n="Taller de Jusepe de Ribera",i="Óleo sobre lienzo",l="125,7 × 99,4 cm",c=["Según Mateo 16:18, Jesús dijo a Simón: «tú eres Pedro, y sobre esta piedra edificaré mi iglesia».","La noche del arresto, Pedro siguió a Jesús «de lejos» hasta la casa del príncipe de los sacerdotes y se sentó junto al fuego que habían encendido en la sala (Lucas 22:54–55). Allí fue reconocido tres veces y tres veces lo negó. Los cuatro Evangelios cuentan el episodio: Mateo 26:69–75, Marcos 14:66–72, Lucas 22:54–62 y Juan 18:15–27.","Esta versión se cataloga como taller de Jusepe de Ribera (Xàtiva, 1591 – Nápoles, 1652). Christie's la describe como probable producción de taller de una composición que Ribera repitió varias veces, la más conocida la versión firmada y fechada en 1628 de la Corporation Art Gallery de Glasgow."],d=[{numero:1,cita:"Mujer, no le conozco.",fuente:"Lucas 22:57",contexto:"Una criada lo ve sentado junto al fuego y dice: «Y éste con él estaba» (Lucas 22:56). Pedro lo niega."},{numero:2,cita:"Hombre, no soy.",fuente:"Lucas 22:58",contexto:"Un poco después, otro lo reconoce: «Y tú de ellos eras». Juan 18:25 recoge la misma negación junto al fuego: «No soy»."},{numero:3,cita:"Hombre, no sé qué dices.",fuente:"Lucas 22:60",contexto:"Pasada una hora, un tercero insiste en que estaba con él. Marcos 14:71 añade que Pedro empezó a maldecir y a jurar."}],u=["Pedro, anciano de barba y cabello canosos, alza los ojos al cielo con la boca entreabierta y apoya la cabeza en una mano; con la otra sostiene un objeto oscuro. Christie's describe las lágrimas en sus ojos y mejillas y el rostro vuelto hacia el cielo, iluminado desde arriba.","No hay gallo, ni fuego, ni patio: solo la figura de medio cuerpo, un bloque de piedra y un fondo oscuro. La luz modela el rostro, la barba y el manto ocre y deja el resto en sombra."],m=["Ribera no pinta el momento de las negaciones. Pinta lo que queda después: un hombre solo con el peso de lo que ha dicho.","En esta experiencia la luz se retira con cada negación porque lo que se pierde no es material, y vuelve de otra manera: no como estaba. Es una lectura de MANIFESTO, no un dato de la pintura ni de los Evangelios."],p=[[0,{luz:0,sat:1,sombra:0,radio:.08,fx:.2,fy:.78,brasa:1,calido:1,ambiente:0,tono:.9,escala:.86}],[.25,{luz:0,sat:1,sombra:0,radio:.08,fx:.2,fy:.78,brasa:1,calido:1,ambiente:0,tono:.9,escala:.86}],[.62,{luz:.55,sat:1,sombra:0,radio:.5,fx:.42,fy:.5,brasa:.8,calido:1,ambiente:.5,tono:.9,escala:.94}],[1,{luz:1,sat:1,sombra:0,radio:1.4,fx:.55,fy:.36,brasa:0,calido:.5,ambiente:1,tono:.85,escala:1}],[2,{luz:1,sat:1,sombra:0,radio:1.45,fx:.56,fy:.38,brasa:0,calido:.5,ambiente:1,tono:.8,escala:1}],[3,{luz:.85,sat:.62,sombra:.2,radio:1.2,fx:.58,fy:.34,brasa:0,calido:.3,ambiente:.62,tono:.2,escala:1}],[4,{luz:.6,sat:.3,sombra:.5,radio:.8,fx:.61,fy:.3,brasa:0,calido:.1,ambiente:.28,tono:-.25,escala:1}],[4.85,{luz:.3,sat:.05,sombra:.85,radio:.4,fx:.64,fy:.24,brasa:0,calido:0,ambiente:.05,tono:-.45,escala:1}],[5.25,{luz:0,sat:0,sombra:1,radio:.1,fx:.64,fy:.24,brasa:.5,calido:0,ambiente:0,tono:-.45,escala:1}],[5.6,{luz:0,sat:0,sombra:1,radio:.08,fx:.2,fy:.78,brasa:1,calido:1,ambiente:0,tono:-.45,escala:.93}],[6.25,{luz:0,sat:0,sombra:1,radio:.08,fx:.2,fy:.78,brasa:1,calido:1,ambiente:0,tono:-.45,escala:.93}],[6.65,{luz:.35,sat:.2,sombra:.55,radio:.3,fx:.64,fy:.24,brasa:.5,calido:-.2,ambiente:.2,tono:-.55,escala:.95}],[7,{luz:1,sat:.9,sombra:.15,radio:1.3,fx:.64,fy:.2,brasa:0,calido:-.15,ambiente:.7,tono:-.15,escala:1}],[7.65,{luz:1,sat:1,sombra:.05,radio:1.65,fx:.58,fy:.34,brasa:0,calido:.3,ambiente:.8,tono:.3,escala:1}]],f=Object.keys(p[0][1]);function h(e){let a;if(e<=p[0][0])return{...p[0][1]};let o=p[p.length-1];if(e>=o[0])return{...o[1]};let r=0;for(;r<p.length-2&&e>p[r+1][0];)r++;let[s,t]=p[r],[n,i]=p[r+1],l=(a=(e-s)/(n-s))*a*(3-2*a),c={...t};for(let e of f)c[e]=t[e]+(i[e]-t[e])*l;return c}let b=`#version 300 es
in vec2 a_pos;
out vec2 v_uv;
void main() {
  v_uv = a_pos * 0.5 + 0.5;
  gl_Position = vec4(a_pos, 0.0, 1.0);
}`,v=`#version 300 es
precision highp float;
in vec2 v_uv;
out vec4 o;

uniform sampler2D u_tex;
uniform vec2 u_res;
uniform vec4 u_rect;      // x, y, w, h de la pintura en p\xedxeles del canvas (origen arriba-izquierda)
uniform vec4 u_ref;       // mismo rect\xe1ngulo a escala 1: ancla los haces y la brasa mientras la pintura crece
uniform float u_t;
uniform float u_luz, u_sat, u_sombra, u_radio, u_brasa, u_calido, u_amb, u_tono;
uniform float u_cargada, u_reducido;
uniform vec2 u_foco;
uniform vec2 u_pun;

float h(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}
float vn(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(h(i), h(i + vec2(1, 0)), f.x), mix(h(i + vec2(0, 1)), h(i + vec2(1, 1)), f.x), f.y);
}
float fbm(vec2 p) {
  float a = 0.5, s = 0.0;
  for (int i = 0; i < 4; i++) { s += a * vn(p); p = p * 2.03 + vec2(17.1, 9.7); a *= 0.5; }
  return s;
}

void main() {
  vec2 fc = vec2(gl_FragCoord.x, u_res.y - gl_FragCoord.y);
  vec2 p = (fc - u_rect.xy) / u_rect.zw;
  float asp = u_rect.z / u_rect.w;
  float t = u_reducido > 0.5 ? 0.0 : u_t;
  vec3 col = vec3(0.0);
  float visP = 0.0;   // cu\xe1nto de la pintura se ve en este punto (para no cubrirla con el ambiente)

  // ── Pintura ────────────────────────────────────────────
  float borde = smoothstep(0.0, 0.035, p.x) * smoothstep(0.0, 0.035, 1.0 - p.x)
              * smoothstep(0.0, 0.025, p.y) * smoothstep(0.0, 0.025, 1.0 - p.y);
  if (borde > 0.0 && u_luz > 0.001) {
    vec3 tex = texture(u_tex, clamp(p, 0.0, 1.0)).rgb;
    float lum = dot(tex, vec3(0.2126, 0.7152, 0.0722));

    vec2 foco = u_foco + u_pun * 0.035;
    vec2 d = (p - foco) * vec2(asp, 1.0);
    float dist = length(d * vec2(1.0, 0.9));
    float n = fbm(p * 2.6 + vec2(0.0, t * 0.04));

    // haz con borde irregular, algo m\xe1s fuerte por la izquierda (luz rasante)
    float r = max(u_radio, 0.001) * (0.85 + 0.3 * n);
    float haz = 1.0 - smoothstep(r * 0.12, r, dist);
    haz *= haz;
    float lado = mix(1.0, 0.62 + 0.38 * (1.0 - p.x), 0.7);

    // sombras que devoran, con ruido, empezando por los bordes
    float umbral = 1.25 - u_sombra * 1.35;
    float cre = smoothstep(umbral, umbral + 0.35, dist * 1.2 + (n - 0.5) * 0.55);

    float vis = haz * lado * u_luz * (1.0 - cre);
    visP = vis;

    vec3 c = mix(vec3(lum), tex, u_sat);
    vec3 calida = vec3(1.10, 0.96, 0.80);
    vec3 fria = vec3(0.92, 0.98, 1.06);
    c *= mix(vec3(1.0), calida, clamp(u_calido, 0.0, 1.0));
    c *= mix(vec3(1.0), fria, clamp(-u_calido, 0.0, 1.0));
    c = pow(max(c, 0.0), vec3(1.0 + u_sombra * 0.45));
    c *= vis * 1.12;
    c += c * c * vis * 0.35;          // los claros respiran un poco
    col += c * borde * u_cargada;
  }

  // ── Ambiente: haces de luz en el aire oscuro ───────────
  // Unidades: altura de la pintura, origen en su centro. Tres haces divergen
  // desde una fuente fuera de plano (arriba a la izquierda) y viajan hacia la
  // pintura. Cada negaci\xf3n apaga uno; el principal, el que alcanza el rostro,
  // resiste hasta la tercera. La luz es aditiva y continua a trav\xe9s del borde
  // (sin m\xe1scara rectangular) y se apaga al acercarse al cuadro, que es quien
  // la recibe.
  float A = u_amb * u_cargada;
  if (A > 0.002) {
    // los haces viven en el espacio de referencia (estable); el borde es el de la pintura real
    vec2 pr = (fc - u_ref.xy) / u_ref.zw;
    float asR = u_ref.z / u_ref.w;
    vec2 qq = vec2((pr.x - 0.5) * asR, pr.y - 0.5);
    vec2 qd = abs(vec2((p.x - 0.5) * asp, p.y - 0.5)) - vec2(asp * 0.5, 0.5);
    float dBorde = (length(max(qd, 0.0)) + min(max(qd.x, qd.y), 0.0)) * (u_rect.w / u_ref.w);   // <0 dentro

    // apaisado: la fuente queda a la izquierda y los haces cruzan el espacio vac\xedo;
    // vertical: m\xe1s empinada, y los haces atraviesan la zona oscura de la pintura
    bool vert = u_res.x < u_res.y * 1.2;
    vec2 fuente = vert ? vec2(-0.9, -1.35) : vec2(-2.1, -0.95);
    vec2 rostro = vec2(0.14 * asR, -0.26);
    vec2 eje = normalize(rostro - fuente);
    vec2 v = qq - fuente;
    float along = length(v);
    float ang = atan(v.y, v.x) - atan(eje.y, eje.x);      // 0 = eje hacia el rostro

    float polvo = fbm(vec2(ang * 22.0 + t * 0.004, along * 1.6 - t * 0.012) + 11.0);
    float vida = 0.55 + 0.9 * polvo;
    float caida = exp(-along * 0.30) * smoothstep(0.4, 1.4, along);

    float a1 = (ang + 0.17) / 0.045;
    float a2 = ang / 0.07;
    float a3 = (ang - 0.15) / 0.04;
    float haces = 0.85 * exp(-a1 * a1) * smoothstep(0.7, 0.95, A)
                + 1.00 * exp(-a2 * a2) * smoothstep(0.02, 0.32, A)
                + 0.70 * exp(-a3 * a3) * smoothstep(0.35, 0.7, A);

    float dC = dot(-fuente, eje);                           // distancia al centro de la pintura
    float entra = mix(vert ? 0.55 : 0.0, 1.0, smoothstep(-0.15, 0.10, dBorde))
                * (1.0 - smoothstep(dC - 0.3, dC + 0.4, dot(v, eje)));

    // atm\xf3sfera de fondo: una balsa de luz muy baja que crece con el ambiente
    vec2 qc = qq - vec2(-0.12, -0.18);
    float radioA = 0.45 + 0.55 * A;
    float lenta = vn(qq * 0.8 + vec2(3.1, 1.7) + t * vec2(0.006, 0.004));
    float balsa = exp(-dot(qc, qc) / (radioA * radioA)) * (0.8 + 0.4 * lenta);

    float amb = 0.34 * (0.55 + 0.45 * A) * haces * vida * caida * entra + 0.03 * balsa * A;

    vec3 calida = vec3(1.0, 0.80, 0.55);
    vec3 neutra = vec3(0.88, 0.86, 0.80);
    vec3 fria = vec3(0.58, 0.72, 0.95);
    vec3 tinte = u_tono >= 0.0 ? mix(neutra, calida, u_tono) : mix(neutra, fria, -u_tono);

    col += tinte * amb;
  }

  // ── Brasa: el fuego del patio (Lucas 22:55) ────────────
  if (u_brasa > 0.001) {
    vec2 ep = u_ref.xy + u_ref.zw * vec2(0.1, 0.9);
    float ed = length(fc - ep) / u_ref.w;
    float pul = u_reducido > 0.5 ? 0.85 : 0.82 + 0.18 * sin(u_t * 1.3) + 0.1 * (vn(vec2(u_t * 2.3, 3.0)) - 0.5);
    float nucleo = exp(-ed * ed * 9000.0);
    float halo = exp(-ed * ed * 260.0) * 0.22;
    col += vec3(1.0, 0.5, 0.18) * (nucleo * 0.95 + halo) * u_brasa * pul;

    // el fuego tambi\xe9n toca el suelo: un reflejo muy bajo que se abre hacia los lados
    vec2 ds = (fc - ep) / u_ref.w;
    float suelo = exp(-ds.x * ds.x / 0.9 - (ds.y - 0.1) * (ds.y - 0.1) / 0.18);
    col += vec3(1.0, 0.42, 0.14) * suelo * 0.045 * u_brasa * pul;
  }

  // grano fino: evita bandas en los negros (m\xe1s suave donde solo hay ambiente)
  float amp = 0.008 + 0.006 * borde * step(0.001, visP);
  col += (h(fc + fract(t) * 91.7) - 0.5) * amp * step(0.001, dot(col, vec3(1.0)));
  o = vec4(max(col, 0.0), 1.0);
}`,x=["u_tex","u_res","u_rect","u_ref","u_t","u_luz","u_sat","u_sombra","u_radio","u_brasa","u_calido","u_amb","u_tono","u_cargada","u_reducido","u_foco","u_pun"];function g(e,a,o){let r=e.createShader(a);return r?(e.shaderSource(r,o),e.compileShader(r),e.getShaderParameter(r,e.COMPILE_STATUS))?r:(console.error("[san-pedro] shader:",e.getShaderInfoLog(r)),e.deleteShader(r),null):null}let _="/manifesto-madonna-preview",j=1e3/30,y=[600,1200,1576].map(e=>`${_}${r}-${e}.webp ${e}w`).join(", "),w=e=>`${_}${r}-${e}.webp`;function E({tipo:e}){return(0,a.jsx)("span",{className:`sp-tag sp-tag--${e}`,children:"doc"===e?"Documentado":"Interpretación de MANIFESTO"})}function N(){return(0,a.jsxs)(a.Fragment,{children:[(0,a.jsx)("section",{className:"sp-beat sp-beat--hero","data-beat":!0,"aria-labelledby":"sp-h1",children:(0,a.jsxs)("div",{className:"sp-bloque",children:[(0,a.jsx)("p",{className:"sp-ojo",children:"Acto I · El encuentro a oscuras"}),(0,a.jsx)("h1",{id:"sp-h1",className:"sp-titulo",children:t}),(0,a.jsxs)("p",{className:"sp-autor",children:[n," · ","siglo XVII"]}),(0,a.jsx)("p",{className:"sp-baja","aria-hidden":"true",children:"Desplaza para encender la luz"})]})}),(0,a.jsx)("section",{className:"sp-beat","data-beat":!0,"aria-labelledby":"sp-doc-h",children:(0,a.jsxs)("div",{className:"sp-bloque sp-rev",children:[(0,a.jsx)("h2",{id:"sp-doc-h",className:"sp-h2",children:"La escena"}),(0,a.jsx)(E,{tipo:"doc"}),c.map((e,o)=>(0,a.jsx)("p",{className:"sp-p",children:e},o))]})}),d.map((e,o)=>(0,a.jsx)("section",{className:"sp-beat","data-beat":!0,"aria-labelledby":`sp-neg-${e.numero}`,children:(0,a.jsxs)("div",{className:"sp-bloque sp-rev",children:[(0,a.jsxs)("p",{className:"sp-ojo",children:[0===o?"Acto II · Las tres negaciones · ":"",["Primera","Segunda","Tercera"][o]," negación"]}),(0,a.jsxs)("h2",{id:`sp-neg-${e.numero}`,className:"sr-only",children:[["Primera","Segunda","Tercera"][o]," negación"]}),(0,a.jsxs)("blockquote",{className:"sp-cita",children:[(0,a.jsxs)("p",{children:["«",e.cita,"»"]}),(0,a.jsx)("cite",{children:e.fuente})]}),(0,a.jsx)("p",{className:"sp-p",children:e.contexto}),(0,a.jsx)(E,{tipo:"doc"}),2===o&&(0,a.jsxs)("blockquote",{className:"sp-cita sp-cita--gallo",children:[(0,a.jsxs)("p",{children:["«","Y luego, estando él aún hablando, el gallo cantó.","»"]}),(0,a.jsx)("cite",{children:"Lucas 22:60"})]})]})},e.numero)),(0,a.jsx)("section",{className:"sp-beat sp-beat--silencio","data-beat":!0,"aria-labelledby":"sp-sil-h",children:(0,a.jsxs)("div",{className:"sp-bloque sp-bloque--silencio",children:[(0,a.jsx)("p",{className:"sp-ojo",children:"Acto III · El silencio"}),(0,a.jsx)("h2",{id:"sp-sil-h",className:"sp-silencio",children:"Lo que sigue a la traición no tiene fondo."}),(0,a.jsx)(E,{tipo:"int"}),(0,a.jsx)("p",{className:"sp-nota",children:"La brasa es el fuego junto al que Pedro se sentó (Lucas 22:55)."})]})}),(0,a.jsx)("section",{className:"sp-beat","data-beat":!0,"aria-label":"La luz reaparece",children:(0,a.jsxs)("div",{className:"sp-bloque sp-rev",children:[(0,a.jsxs)("blockquote",{className:"sp-cita sp-cita--suave",children:[(0,a.jsxs)("p",{children:["«","Entonces, vuelto el Señor, miró a Pedro.","»"]}),(0,a.jsx)("cite",{children:"Lucas 22:61"})]}),(0,a.jsxs)("blockquote",{className:"sp-cita",children:[(0,a.jsxs)("p",{children:["«","Y saliendo fuera Pedro, lloró amargamente.","»"]}),(0,a.jsx)("cite",{children:"Lucas 22:62"})]}),(0,a.jsx)(E,{tipo:"doc"})]})}),(0,a.jsx)("div",{className:"sp-beat sp-beat--contemplar","data-beat":!0,"aria-hidden":"true"}),(0,a.jsx)("section",{className:"sp-beat sp-beat--fin","data-beat":!0,"aria-labelledby":"sp-fin-h",children:(0,a.jsxs)("div",{className:"sp-bloque sp-rev",children:[(0,a.jsx)("p",{className:"sp-ojo",children:"Acto IV · Lo que permanece"}),(0,a.jsx)("h2",{id:"sp-fin-h",className:"sp-h2",children:"Lo que permanece"}),(0,a.jsxs)("div",{className:"sp-grupo",children:[(0,a.jsx)(E,{tipo:"doc"}),u.map((e,o)=>(0,a.jsx)("p",{className:"sp-p",children:e},o)),(0,a.jsxs)("dl",{className:"sp-ficha",children:[(0,a.jsx)("dt",{children:"Obra"}),(0,a.jsxs)("dd",{children:[t," (","The Penitent Saint Peter","), ",n]}),(0,a.jsx)("dt",{children:"Técnica"}),(0,a.jsxs)("dd",{children:[i,", ",l]}),(0,a.jsx)("dt",{children:"Procedencia"}),(0,a.jsx)("dd",{children:"Sotheby's, Nueva York, 5 de junio de 2014, lote 31 (entonces como Jusepe de Ribera); Christie's, Nueva York, 17 de abril de 2024, venta 23048, lote 203"})]})]}),(0,a.jsxs)("div",{className:"sp-grupo",children:[(0,a.jsx)(E,{tipo:"int"}),m.map((e,o)=>(0,a.jsx)("p",{className:"sp-p",children:e},o))]})]})})]})}e.s(["Experiencia",0,function(){let e=(0,o.useRef)(null),r=(0,o.useRef)(null),c=(0,o.useRef)(null),d=(0,o.useRef)(null),u=(0,o.useRef)(null),m=(0,o.useRef)(!1),p=(0,o.useRef)(null),[_,E]=(0,o.useState)(!1);(0,o.useEffect)(()=>{let a=e.current,o=r.current;if(!a||!o)return;let s=function(e){let a=e.getContext("webgl2",{alpha:!1,antialias:!1,powerPreference:"low-power"});if(!a)return null;let o=g(a,a.VERTEX_SHADER,b),r=g(a,a.FRAGMENT_SHADER,v);if(!o||!r)return null;let s=a.createProgram();if(!s)return null;if(a.attachShader(s,o),a.attachShader(s,r),a.linkProgram(s),a.deleteShader(o),a.deleteShader(r),!a.getProgramParameter(s,a.LINK_STATUS))return console.error("[san-pedro] programa:",a.getProgramInfoLog(s)),null;a.useProgram(s);let t=a.createBuffer();a.bindBuffer(a.ARRAY_BUFFER,t),a.bufferData(a.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),a.STATIC_DRAW);let n=a.getAttribLocation(s,"a_pos");a.enableVertexAttribArray(n),a.vertexAttribPointer(n,2,a.FLOAT,!1,0,0);let i=a.createTexture();a.bindTexture(a.TEXTURE_2D,i),a.texImage2D(a.TEXTURE_2D,0,a.RGBA,1,1,0,a.RGBA,a.UNSIGNED_BYTE,new Uint8Array([0,0,0,255]));let l={};for(let e of x)l[e]=a.getUniformLocation(s,e);return{gl:a,prog:s,tex:i,buf:t,loc:l,cargada:0,tieneImagen:!1,reducido:window.matchMedia("(prefers-reduced-motion: reduce)").matches,destruido:!1}}(a);if(!s)return void E(!0);o.classList.add("sp-js");let t=e=>{e.preventDefault(),E(!0)};a.addEventListener("webglcontextlost",t);let n=s.reducido,i=h(0),l=h(0),c={x:0,y:0,w:1,h:1},d=!0,_=1,y=0,N=!0,q=0,A=0,T=window.matchMedia("(pointer: coarse)").matches,z=window.innerWidth,R=window.innerHeight,L=[0,0],P=[0,0],I=()=>{let e=Array.from(o.querySelectorAll("[data-beat]"));if(e.length<2)return 0;let a=.5*R,r=e.map(e=>e.getBoundingClientRect().top),s=e[e.length-1].getBoundingClientRect().bottom;if(a<r[0])return 0;for(let o=0;o<e.length;o++){let t=o+1<e.length?r[o+1]:s;if(a<t)return o+(a-r[o])/Math.max(1,t-r[o])}return e.length},S=()=>{var e,a;let o,r=window.innerWidth,t=window.innerHeight;(!T||Math.abs(r-z)>1)&&(z=r,R=t);let n=r<700||(navigator.hardwareConcurrency??4)<=2;e=Math.round(r*(_=Math.min(window.devicePixelRatio||1,n?1:1.5))),a=Math.round(t*_),(o=s.gl.canvas).width!==e&&(o.width=e),o.height!==a&&(o.height=a),s.gl.viewport(0,0,e,a);let i=function(e,a){if(e/a>=1.2){let o=Math.max(.07*a,76),r=Math.min(.788*Math.max(120,a-o-66),.5*e);return{x:.67*e-r/2,y:o,w:r,h:r/.788}}let o=.6*a-124,r=Math.max(120,Math.min(o,(e-32)/.788)),s=.788*r;return{x:(e-s)/2,y:124+(o-r)/2,w:s,h:r}}(r,R);c={x:i.x*_,y:i.y*_,w:i.w*_,h:i.h*_},d=r/R>=1.2},M=e=>{var a,o;let r,t,n;return function(e,a,o,r,s,t){if(e.destruido)return;let{gl:n,loc:i}=e;n.activeTexture(n.TEXTURE0),n.bindTexture(n.TEXTURE_2D,e.tex),n.uniform1i(i.u_tex,0),n.uniform2f(i.u_res,n.canvas.width,n.canvas.height),n.uniform4f(i.u_rect,r.x,r.y,r.w,r.h),n.uniform4f(i.u_ref,s.x,s.y,s.w,s.h),n.uniform1f(i.u_t,o),n.uniform1f(i.u_luz,a.luz),n.uniform1f(i.u_sat,a.sat),n.uniform1f(i.u_sombra,a.sombra),n.uniform1f(i.u_radio,a.radio),n.uniform1f(i.u_brasa,a.brasa),n.uniform1f(i.u_calido,a.calido),n.uniform1f(i.u_amb,a.ambiente),n.uniform1f(i.u_tono,a.tono),n.uniform1f(i.u_cargada,e.tieneImagen?e.cargada:0),n.uniform1f(i.u_reducido,+!!e.reducido),n.uniform2f(i.u_foco,a.fx,a.fy),n.uniform2f(i.u_pun,t[0],t[1]),n.drawArrays(n.TRIANGLE_STRIP,0,4)}(s,i,e,(a=c,r=i.escala,o=d?r:1-(1-r)*.6,t=a.w*o,n=a.h*o,{x:a.x+(a.w-t)/2,y:a.y+(a.h-n)/2,w:t,h:n}),c,L)},U=()=>{Object.assign(i,h(I())),s.cargada=1,M(0)},C=e=>{if(y=0,!N||document.hidden||m.current||(y=requestAnimationFrame(C),e-q<j-3))return;let a=Math.min(.1,(e-(q||e-j))/1e3);q=e,A||(A=e),function(e,a,o){let r=1-Math.exp(-o/.16);for(let o of f){let s=a[o]-e[o];Math.abs(s)>5e-4?e[o]+=s*r:e[o]=a[o]}}(i,h(I()),a),s.cargada=Math.min(1,s.cargada+.7*a),L[0]+=(P[0]-L[0])*Math.min(1,3*a),L[1]+=(P[1]-L[1])*Math.min(1,3*a),M((e-A)/1e3)},D=()=>{n?requestAnimationFrame(U):y||!N||document.hidden||m.current||(q=0,y=requestAnimationFrame(C))},F=()=>{y&&cancelAnimationFrame(y),y=0};p.current={arrancar:D,parar:F},S(),D();let B=()=>{S(),n&&requestAnimationFrame(U)},X=()=>{n&&requestAnimationFrame(U)},k=e=>{!n&&window.innerWidth/window.innerHeight>=1.2&&(P[0]=e.clientX/window.innerWidth*2-1,P[1]=e.clientY/window.innerHeight*2-1)},G=()=>document.hidden?F():D();window.addEventListener("resize",B),window.addEventListener("scroll",X,{passive:!0}),window.matchMedia("(hover: hover)").matches&&window.addEventListener("pointermove",k,{passive:!0}),document.addEventListener("visibilitychange",G);let O=new IntersectionObserver(([e])=>{N=e.isIntersecting,a.style.visibility=N?"":"hidden",N?D():F()},{threshold:0});O.observe(o);let Y=document.querySelector(".sp-footer"),$=new IntersectionObserver(([e])=>{let a=e.boundingClientRect.top<0;u.current&&(u.current.dataset.oculto=e.isIntersecting||a?"1":"")},{rootMargin:"0px 0px -96px 0px",threshold:0});Y&&$.observe(Y);let W=new Image;W.decoding="async",W.onload=()=>{!s.destruido&&(!function(e,a){let{gl:o}=e;o.bindTexture(o.TEXTURE_2D,e.tex),o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,!1),o.texImage2D(o.TEXTURE_2D,0,o.RGBA,o.RGBA,o.UNSIGNED_BYTE,a),o.generateMipmap(o.TEXTURE_2D),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_MIN_FILTER,o.LINEAR_MIPMAP_LINEAR),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_MAG_FILTER,o.LINEAR),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_WRAP_S,o.CLAMP_TO_EDGE),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_WRAP_T,o.CLAMP_TO_EDGE),e.tieneImagen=!0}(s,W),n&&requestAnimationFrame(U))},W.src=w(window.innerWidth<700?1200:1576);let H=new IntersectionObserver(e=>e.forEach(e=>{e.isIntersecting&&(e.target.classList.add("is-in"),H.unobserve(e.target))}),{threshold:.2});return o.querySelectorAll(".sp-rev").forEach(e=>H.observe(e)),()=>{F(),O.disconnect(),$.disconnect(),H.disconnect(),a.removeEventListener("webglcontextlost",t),window.removeEventListener("resize",B),window.removeEventListener("scroll",X),window.removeEventListener("pointermove",k),document.removeEventListener("visibilitychange",G),p.current=null,function(e){e.destruido=!0;let{gl:a}=e;a.deleteTexture(e.tex),a.deleteBuffer(e.buf),a.deleteProgram(e.prog)}(s)}},[]);let q=(0,o.useCallback)(()=>{let e=c.current;e&&!e.open&&(m.current=!0,p.current?.parar(),document.documentElement.classList.add("sp-bloqueado"),e.showModal())},[]),A=(0,o.useCallback)(()=>{m.current=!1,document.documentElement.classList.remove("sp-bloqueado"),d.current?.focus(),p.current?.arrancar()},[]);(0,o.useEffect)(()=>()=>document.documentElement.classList.remove("sp-bloqueado"),[]);let T=(0,a.jsx)("dialog",{ref:c,className:"sp-visor","aria-label":"La pintura completa, sin efectos",onClose:A,onClick:e=>{e.target===c.current&&c.current?.close()},children:(0,a.jsxs)("div",{className:"sp-visor__in",children:[(0,a.jsx)("img",{src:w(1200),srcSet:y,sizes:"min(92vw, 70svh)",width:1576,height:2e3,alt:s,decoding:"async",className:"sp-visor__img"}),(0,a.jsxs)("p",{className:"sp-visor__pie",children:[t," · ",n," · ",i,", ",l]}),(0,a.jsx)("form",{method:"dialog",children:(0,a.jsx)("button",{className:"sp-btn",autoFocus:!0,children:"Cerrar"})})]})}),z=(0,a.jsx)("button",{ref:d,type:"button",className:"sp-btn sp-btn--visor",onClick:q,children:"Ver la pintura completa"});return _?(0,a.jsxs)("div",{className:"sp-pista sp-fallback",children:[(0,a.jsx)("figure",{className:"sp-fb-fig",children:(0,a.jsx)("img",{src:w(1200),srcSet:y,sizes:"(min-width: 900px) 40vw, 90vw",width:1576,height:2e3,alt:s,decoding:"async"})}),(0,a.jsx)(N,{})]}):(0,a.jsxs)(a.Fragment,{children:[(0,a.jsx)("div",{ref:u,className:"sp-visor-zona",children:z}),(0,a.jsxs)("div",{className:"sp-escena",children:[(0,a.jsx)("canvas",{ref:e,className:"sp-canvas",role:"img","aria-label":s}),(0,a.jsxs)("div",{ref:r,className:"sp-pista",children:[(0,a.jsxs)("noscript",{children:[(0,a.jsx)("style",{children:".sp-canvas,.sp-visor-zona,.sp-vel,.sp-baja{display:none}.sp-pista .sp-beat{min-height:0;padding:2.5rem var(--sp-gutter)}.sp-pista .sp-beat--hero .sp-bloque{margin-top:0}.sp-pista .sp-beat--contemplar{display:none}.sp-pista .sp-bloque{margin:0 auto;max-width:36rem;background:transparent;border:0;padding:0}.sp-fb-fig--nojs{padding-top:5rem}"}),(0,a.jsx)("figure",{className:"sp-fb-fig sp-fb-fig--nojs",children:(0,a.jsx)("img",{src:w(1200),width:1576,height:2e3,alt:s})})]}),(0,a.jsx)(N,{})]})]}),T]})}],17295)}]);