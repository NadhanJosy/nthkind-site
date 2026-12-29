import{n as e}from"./three.module-BfrxKHrT.js";import{C as t,D as n,En as r,G as i,H as a,I as o,J as s,L as c,O as l,On as u,P as d,R as f,Tn as p,U as m,Y as h,Yt as g,a as _,an as v,c as y,ct as b,it as x,on as S,s as C,sn as w,wn as T}from"./three.core-CROD219l.js";import{a as E,c as D,d as O,f as k,h as A,i as j,l as M,m as N,n as P,o as F,p as I,r as L,s as R,t as z,u as B}from"./world-st-_XEg2.js";var V={still:0,ring:1,gear:6,hand:6+P.length,joint:7+P.length,meridian:12+P.length,count:13+P.length},H={plain:0,day:1,rail:2,gear:3,hand:4,dark:5,meridian:6,study:7,jewel:8},U=class{pos=[];nor=[];tan=[];tag=[];tri(e,t,n,r,i){for(let a=0;a<3;a++)this.pos.push(...e[a]),this.nor.push(...t[a]),this.tan.push(...n[a]),this.tag.push(r,i)}turn(e,t,n,r,{soft:i=!1,closed:a=!1,axis:o=null,at:s=[0,0,0]}={}){let c=a?e.length:e.length-1,l=Array.from({length:c},(t,n)=>{let r=e[n],i=e[(n+1)%e.length],a=Math.hypot(i[0]-r[0],i[1]-r[1])||1;return[(i[1]-r[1])/a,-(i[0]-r[0])/a]}),u=(e,t)=>{if(!i)return l[t];let n=l[a?(e-1+c)%c:Math.max(0,e-1)],r=l[a?e%c:Math.min(c-1,e)],o=Math.hypot(n[0]+r[0],n[1]+r[1])||1;return[(n[0]+r[0])/o,(n[1]+r[1])/o]},d=o?A(o):[0,1,0],f=A(Math.abs(d[1])>.9&&o?O([0,0,1],d):o?O([0,1,0],d):[1,0,0]),p=O(f,d),m=(e,t,n,r=!0)=>{let i=Math.sin(n)*e,a=-Math.cos(n)*e;return[0,1,2].map(e=>f[e]*i+d[e]*t+p[e]*a+(r?s[e]:0))};for(let i=0;i<c;i++){let a=e[i],o=e[(i+1)%e.length],s=u(i,i),c=u(i+1,i);for(let e=0;e<t;e++){let i=e/t*D,l=(e+1)/t*D,u=m(a[0],a[1],i),d=m(o[0],o[1],i),f=m(o[0],o[1],l),p=m(a[0],a[1],l),h=m(s[0],s[1],i,!1),g=m(c[0],c[1],i,!1),_=m(c[0],c[1],l,!1),v=m(s[0],s[1],l,!1),y=m(1,0,i+Math.PI/2,!1),b=m(1,0,l+Math.PI/2,!1);k(O([d[0]-u[0],d[1]-u[1],d[2]-u[2]],[f[0]-u[0],f[1]-u[1],f[2]-u[2]]),h)>=0?(this.tri([u,d,f],[h,g,_],[y,y,b],n,r),this.tri([u,f,p],[h,_,v],[y,b,b],n,r)):(this.tri([u,f,d],[h,_,g],[y,b,y],n,r),this.tri([u,p,f],[h,v,_],[y,b,b],n,r))}}}band(e,t,n,r,i,a=288,o=.014){let s=Math.min(o,n*.6);this.turn([[e+s,-n],[t-s,-n],[t,-n+s],[t,n-s],[t-s,n],[e+s,n],[e,n-s],[e,-n+s]],a,r,i,{closed:!0})}add(e,t,n,r=e=>e){let i=e.index?e.toNonIndexed():e,a=i.getAttribute(`position`),o=i.getAttribute(`normal`);for(let e=0;e<a.count;e++){let i=r([a.getX(e),a.getY(e),a.getZ(e)]),s=r([o.getX(e),o.getY(e),o.getZ(e)]),c=Math.hypot(i[0],i[2])||1;this.pos.push(...i),this.nor.push(...A(s)),this.tan.push(-i[2]/c,0,i[0]/c),this.tag.push(t,n)}e.dispose()}done(){let e=new _;return e.setAttribute(`position`,new l(this.pos,3)),e.setAttribute(`normal`,new l(this.nor,3)),e.setAttribute(`aTan`,new l(this.tan,3)),e.setAttribute(`aTag`,new l(this.tag,2)),e}},W=1/30;function ee(e,t,r){let i=e*W/2,a=new w,o=D/e,s=i+W*.9,c=i-W*1.1;for(let t=0;t<e;t++)for(let[e,n]of[[-.31,c],[-.24,i],[-.1,s],[.1,s],[.24,i],[.31,c]]){let r=(t+e)*o,i=Math.cos(r)*n,s=Math.sin(r)*n;t===0&&e===-.31?a.moveTo(i,s):a.lineTo(i,s)}if(a.closePath(),r){let e=c-.085,t=Math.min(.2,i*.3),n=.03;for(let i=0;i<r;i++){let o=i/r*D,s=(i+1)/r*D,c=new x,l=(e,t,n,r)=>{for(let i=0;i<=14;i++){let a=t+(n-t)*i/14,o=Math.cos(a)*e,s=Math.sin(a)*e;r&&i===0?c.moveTo(o,s):c.lineTo(o,s)}};l(e,o+n/e,s-n/e,!0),l(t,s-n*1.4/t,o+n*1.4/t,!1),c.closePath(),a.holes.push(c)}}return new n(a,{depth:t,bevelEnabled:!0,bevelThickness:.006,bevelSize:.005,bevelSegments:1,curveSegments:1})}var G=e=>e.turn===void 0?[0,e.y,0]:[Math.sin(e.turn)*e.x,e.y,Math.cos(e.turn)*e.x];function te(){let e=new U;F.forEach((t,n)=>{let[r,i,a]=R[t],o=V.ring+n;t===`study`?(e.band(r,r+E,a,o,H.study,320),e.band(i-E,i,a,o,H.study,320)):e.band(r,i,a,o,t===`day`?H.day:H.rail,320)}),P.forEach((t,n)=>{if(e.add(ee(t.teeth,t.thick,t.spokes),V.gear+n,H.gear,e=>[e[0],e[2],-e[1]]),t.turn!==void 0&&t.by===1){let n=G(t);e.turn([[0,-.3],[.03,-.29],[.036,0],[.05,.01],[.05,.04],[.026,.05],[.026,.42],[.012,.45],[0,.45]],20,V.still,H.dark,{at:[n[0],n[1],n[2]]}),e.turn([[.13,0],[.13,.03],[.115,.045],[.06,.045],[.045,.03]],28,V.still,H.plain,{at:[n[0],n[1]-.27,n[2]]}),e.turn([[.045,0],[.03,.02],[0,.026]],16,V.still,H.jewel,{at:[n[0],n[1]+.44,n[2]]})}}),e.turn([[.3,-.03],[1.77,-.03],[1.78,-.02],[1.78,.02],[1.77,.03],[.3,.03]],160,V.still,H.gear,{at:[0,-1.18,0]});let t=[[.9,z],[.9,z+.1],[.84,z+.16],[.7,z+.18],[.66,z+.26],[.42,z+.42],[.24,z+.8],[.17,z+1.3],[.2,z+1.7],[.33,z+2],[.37,z+2.2],[.3,z+2.4],[.17,z+2.55],[.21,z+2.62],[.21,z+2.7],[.13,z+2.78],[.12,-1.4],[.34,-1.3],[.34,-1.22]];e.turn(K(t,5),72,V.still,H.plain,{soft:!0}),e.turn([[.12,-1.2],[.12,.05],[.2,.08],[.26,.13],[.27,.17],[.24,.2],[.24,.24],[.3,.27],[.31,.3],[.3,.33],[.2,.34],[.1,.34],[.05,.4],[0,.4]],64,V.still,H.plain,{soft:!1});for(let t=0;t<12;t++){let n=t/12*D;e.turn([[.012,0],[.012,.12],[.02,.14],[0,.16]],8,V.still,H.plain,{at:[Math.sin(n)*.285,.31,Math.cos(n)*.285]})}return ne(e),[[R.day[1],R.made[0]],[R.made[1],R.carried[0]],[R.carried[1],R.study[0]],[R.study[1],R.life[0]],[R.life[1],j[0]]].forEach(([t,n],r)=>{let i=.8+r*.13;for(let a of[1,-1]){let o=n-t,s=[[0,-.05],[.05*i,-.05],[.05*i,.05],[.085*i,.055],[.095*i,.07],[.095*i,.13],[.085*i,.145],[.045*i,.15],[.032*i,.17],[.032*i,o-.17],[.045*i,o-.15],[.085*i,o-.145],[.095*i,o-.13],[.095*i,o-.07],[.085*i,o-.055],[.05*i,o-.05],[.05*i,o+.05],[0,o+.05]];e.turn(s,24,V.joint+r,H.plain,{axis:[a,0,0],at:[a*t,0,0]})}}),e.band(j[0],j[1],.07,V.meridian,H.meridian,360,.02),e.done()}function K(e,t){let n=[];for(let r=0;r<e.length-1;r++){let[i,a,o,s]=[e[Math.max(0,r-1)],e[r],e[r+1],e[Math.min(e.length-1,r+2)]];for(let e=0;e<t;e++){let r=e/t;n.push([0,1].map(e=>.5*(2*a[e]+(o[e]-i[e])*r+(2*i[e]-5*a[e]+4*o[e]-s[e])*r*r+(3*a[e]-i[e]-3*o[e]+s[e])*r*r*r)))}}return n.push(e[e.length-1]),n.map(([e,t])=>[Math.max(0,e),t])}function ne(e){let t=.12,n=[[.32,.05],[.6,.032],[2.1,.012],[2.9,.008]],r=(t,n)=>{let r=[0,0,1];e.tri([t[0],t[1],t[2]],[n,n,n],[r,r,r],V.hand,H.hand),e.tri([t[0],t[2],t[3]],[n,n,n],[r,r,r],V.hand,H.hand)};for(let e=0;e<n.length-1;e++){let[i,a]=n[e],[o,s]=n[e+1];for(let e of[1,-1]){let n=[[0,.142,i],[e*a,t,i],[e*s,t,o],[0,.142,o]];r(e>0?[n[0],n[3],n[2],n[1]].reverse():[n[0],n[3],n[2],n[1]],A([e*.022,a,0]))}}}function re(){let e=new U;return e.turn([[.3,-.5],[.8,-.5],[1,-.32],[1,.1],[.82,.3],[.62,.5],[.3,.5]],24,0,H.plain,{}),e.done()}function ie(){let e=new U;return e.turn([[1,0],[1,1]],12,0,H.plain,{}),e.done()}function ae(){let e=new U,t=[];for(let e=0;e<6;e++){let n=e/6*D;t.push([1+Math.cos(n)*.011,Math.sin(n)*.011])}return e.turn(t,72,0,H.plain,{soft:!0,closed:!0}),e.done()}function oe(){let e=new U;return e.turn(K([[.26,.34],[.275,.42],[.34,.56],[.375,.72],[.35,.9],[.27,1.06],[.215,1.2],[.205,1.4],[.215,1.56],[.225,1.6]],5),72,0,0,{soft:!0}),e.done()}function se(){let e=new U;e.turn([[0,-.24],[.07,-.16],[.125,.02],[.08,.17],[0,.32]],7,0,0,{at:L}),e.turn([[.018,-.36],[.018,-.2]],8,0,0,{at:L});for(let t=0;t<e.pos.length;t+=9){let n=[0,3,6].map(n=>e.pos.slice(t+n,t+n+3)),r=A(O([n[1][0]-n[0][0],n[1][1]-n[0][1],n[1][2]-n[0][2]],[n[2][0]-n[0][0],n[2][1]-n[0][1],n[2][2]-n[0][2]]));if(Number.isFinite(r[0])&&Math.hypot(...r)>.5)for(let n of[0,3,6])e.nor.splice(t+n,3,...r)}return e.done()}function ce(){let e=new _,t=[],n=[],r=[];for(let e=0;e<=5;e++){let t=e/5*Math.PI/2;r.push([0,-Math.cos(t),Math.sin(t)])}for(let e=1;e<28;e++)r.push([e/28,0,1]);for(let e=0;e<=5;e++){let t=e/5*Math.PI/2;r.push([1,Math.sin(t),Math.cos(t)])}for(let[e,n,i]of r)for(let r=0;r<=14;r++)t.push(e,n,i,r/14*D);for(let e=0;e<r.length-1;e++)for(let t=0;t<14;t++){let r=e*15+t,i=r+14+1;n.push(r,r+1,i,i,r+1,i+1)}return e.setAttribute(`aShape`,new l(t,4)),e.setAttribute(`position`,new l(Array(t.length/4*3).fill(0),3)),e.setIndex(n),e}var q=e=>e.toFixed(4),J=`
precision highp float;
uniform vec3 uEye, uLamp, uGround, uKey, uKeyColor, uRight, uTop, uBack;
uniform float uPower, uDay, uTime;
uniform vec4 uRing[7]; // where a ring looks, and how far it is there yet
uniform vec2 uSpan[7];
const vec3 AMBER = vec3(1.0, 0.56, 0.17);
const vec3 BRASS = vec3(0.86, 0.60, 0.29);
const vec3 PATINA = vec3(0.13, 0.36, 0.29);

float box(vec2 q, vec2 b, float s) { vec2 d = smoothstep(b + s, b - s, abs(q)); return d.x * d.y; }
vec3 room(vec3 d, float s) {
  float up = d.y * 0.5 + 0.5;
  // Night: a tall window with some sky in it, one narrow door ajar behind, and the floor under the lamp.
  vec3 kr = normalize(cross(vec3(0.0, 1.0, 0.0), uKey)), ku = cross(uKey, kr);
  float k = dot(d, uKey); vec2 q = vec2(dot(d, kr), dot(d, ku)) / max(k, 0.05);
  float win = step(0.05, k) * box(q, vec2(0.42, 0.95), 0.05 + s) / (1.0 + s * 1.3);
  win *= mix(1.0 - 0.8 * (smoothstep(0.05, 0.02, abs(q.x)) + smoothstep(0.04, 0.02, abs(q.y - 0.2))), 0.85, smoothstep(0.0, 0.3, s));
  float back = -dot(d, uKey); vec2 r = vec2(dot(d, kr) + 0.35, d.y) / max(back, 0.05);
  float door = step(0.05, back) * box(r, vec2(0.07, 1.6), 0.03 + s * 0.8) / (1.0 + s * 2.0);
  vec3 night = uGround * (0.8 + 2.2 * up) + vec3(0.040, 0.034, 0.022) * smoothstep(-0.2, 0.9, d.y) * (0.55 + 0.45 * sin(atan(d.x, d.z) * 3.0 + d.y * 2.0)) + uKeyColor * win + uKeyColor * vec3(0.9, 0.62, 0.34) * door * 0.55;
  night += AMBER * 0.05 * uPower * smoothstep(-0.1, -0.9, d.y);
  // Day: light from everywhere, and dark edges for the metal to have a shape.
  float edge = smoothstep(0.30 + s * 0.5, 0.0, abs(d.y + 0.10)) * (0.6 + 0.4 * sin(atan(d.x, d.z) * 2.0 + 0.6));
  vec3 day = mix(vec3(0.20, 0.21, 0.19), vec3(0.80, 0.82, 0.79), smoothstep(-0.6, 0.9, d.y)) * (1.0 - 0.80 * edge) + uKeyColor * win * 1.7;
  return mix(night, day, uDay);
}

/** How much of the light at q reaches p past the rings. Their edges get softer the further they are from what they fall on. */
float past(vec3 p, vec3 q, float soft) {
  float lit = 1.0;
  for (int i = 0; i < 7; i++) {
    float a = dot(p, uRing[i].xyz), b = dot(q, uRing[i].xyz);
    if (a * b >= 0.0 || abs(a) < 0.09) continue;
    float t = a / (a - b); vec3 x = mix(p, q, t); float r = length(x), w = 0.02 + soft * length(x - p);
    lit *= 1.0 - uRing[i].w * smoothstep(uSpan[i].x - w, uSpan[i].x + w, r) * smoothstep(uSpan[i].y + w, uSpan[i].y - w, r) * min(1.0, (uSpan[i].y - uSpan[i].x) / w);
  }
  return lit;
}
float hash(vec2 p) { vec3 q = fract(vec3(p.xyx) * 0.1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
float noise(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y); }
`,Y=`
precision highp float;
uniform mat4 uParts[PARTS];
attribute vec3 aTan; attribute vec2 aTag;
varying vec3 vL, vW, vN, vT, vNl; varying float vPart; flat varying int vCut;
void main() {
#ifdef MANY
  mat4 m = instanceMatrix; vPart = 0.0;
#else
  mat4 m = uParts[int(aTag.x + 0.5)]; vPart = aTag.x;
#endif
  vL = position; vNl = normal; vCut = int(aTag.y + 0.5);
  vec4 w = m * vec4(position, 1.0); vW = w.xyz;
  // Rods and collars are stretched, so their normals are set right by the squares of the stretch.
  mat3 r = mat3(m); vec3 s = vec3(dot(r[0], r[0]), dot(r[1], r[1]), dot(r[2], r[2]));
  vN = r * (normal / max(s, vec3(1e-6))); vT = r * aTan;
  gl_Position = projectionMatrix * viewMatrix * w;
}`,X=`
${J}
uniform sampler2D uFigures;
uniform float uNow, uDim, uHand;
uniform vec2 uSun;
uniform float uLit[6];
uniform vec3 uPulse[5];
varying vec3 vL, vW, vN, vT, vNl; varying float vPart; flat varying int vCut;

/** Brass that was brushed along t: what it mirrors is drawn out across the brush, and light lies on it as a wedge. */
vec3 metal(vec3 p, vec3 n, vec3 t, vec3 v, vec3 f0, float rough, float shade) {
  vec3 b = normalize(cross(n, t)); t = cross(b, n);
  vec3 sum = vec3(0.0); float all = 0.0;
  for (int i = -2; i <= 2; i++) { float k = float(i), w = exp(-k * k * 0.32); vec3 m = normalize(n + b * k * rough * 0.62); sum += room(reflect(-v, m), rough * 0.55) * w; all += w; }
  f0 *= mix(vec3(1.0), vec3(0.98, 0.84, 0.62), uDay); float nv = clamp(dot(n, v), 0.03, 1.0); vec3 fr = f0 + (1.0 - f0) * pow(1.0 - nv, 5.0);
  vec3 c = sum / all * fr;
  vec3 to = uLamp - p; float d2 = dot(to, to); vec3 l = to * inversesqrt(d2); float nl = max(dot(n, l), 0.0);
  float reach = uPower * 9.5 / (1.0 + 0.32 * d2);
  if (nl > 0.0) {
    vec3 h = normalize(l + v); float hn = max(dot(h, n), 0.001), ht = dot(h, t) / 0.13, hb = dot(h, b) / (0.12 + rough);
    float sharp = exp(-(ht * ht + hb * hb) / (hn * hn)) * 1.15, wide = pow(hn, 5.0) * 0.20;
    c += AMBER * fr * reach * nl * (sharp / sqrt(nl * nv + 0.02) * 0.42 + wide) * shade;
  }
  // By day the window is the light, and what it draws is the shape of the metal.
  vec3 h = normalize(uKey + v); float hn = max(dot(h, n), 0.001), ht = dot(h, t) / 0.16, hb = dot(h, b) / (0.16 + rough);
  c += uKeyColor * fr * max(dot(n, uKey), 0.0) * (exp(-(ht * ht + hb * hb) / (hn * hn)) * 1.6 + pow(hn, 4.0) * 0.16) * mix(0.5, 1.0, uDay);
  return c;
}
const float TAU = 6.2831853;
/** A line of half the width w, that fades instead of breaking up when it gets thinner than a pixel. */
float line(float d, float w, float px) { float a = max(w, px * 0.6); return smoothstep(a + px * 0.6, a - px * 0.6, abs(d)) * min(1.0, w / a); }
float ticks(float u, float count, float r, float w, float px) { float d = (abs(fract(u * count + 0.5) - 0.5)) / count * TAU * r; return line(d, w, px); }
float within(float x, float a, float b, float px) { return smoothstep(a - px, a + px, x) * smoothstep(b + px, b - px, x); }
float turnOf(vec2 p) { return fract(atan(p.x, -p.y) / TAU + 1.0); }
void main() {
  if (vW.y < ${q(z)}) discard;
  vec3 N = normalize(vN), T = normalize(vT - N * dot(N, vT)), V = normalize(uEye - vW);
  if (dot(N, V) < 0.0 && vCut != ${H.hand}) N = -N;
  float r = length(vL.xz), u = turnOf(vL.xz), px = max(length(dFdx(vL)), length(dFdy(vL)));
  float groove = 0.0, ink = 0.0, glow = 0.0, rough = 0.34, wear = 0.0, enamel = 0.0; vec3 lacquer = vec3(0.0), f0 = BRASS;
  bool top = abs(vNl.y) > 0.9; float side = vNl.y > 0.0 ? 1.0 : 0.0;
  float focus = 0.0, pulse = 0.0; int ring = int(vPart + 0.5) - 1;
  if (ring >= 0 && ring < 5) {
    focus = uLit[ring]; vec3 p = uPulse[ring]; float away = abs(fract(u - p.x + 0.5) - 0.5), front = p.y * 0.42;
    pulse = p.z * smoothstep(front + 0.004, front - 0.002, away) * exp(-(front - away) * 26.0) * exp(-p.y * 1.5);
  }
  if (vCut == ${H.day}) {
    if (top && side > 0.5) {
      float hour = u * 24.0, k = floor(hour + 0.5);
      // The track of enamel: light where the sun is up, dark where it is not.
      float up = smoothstep(uSun.x - 0.004, uSun.x + 0.004, u) * smoothstep(uSun.y + 0.004, uSun.y - 0.004, u);
      enamel = within(r, 1.72, 1.86, px);
      lacquer = mix(vec3(0.004, 0.016, 0.014), vec3(0.80, 0.72, 0.55), up);
      float dotted = smoothstep(0.012 + px, 0.012 - px, length(vec2((fract(hour * 2.0 + 0.5) - 0.5) / 48.0 * TAU * r, r - 1.79)));
      lacquer = mix(lacquer, mix(vec3(0.75, 0.62, 0.36), vec3(0.02, 0.03, 0.025), up), dotted);
      groove = max(line(r - 1.70, 0.006, px), line(r - 1.88, 0.006, px));
      // The figures stand with their feet towards the reader at the front.
      vec2 g = vec2(-(hour - k) / 24.0 * TAU * r, 2.085 - r) / 0.30;
      if (abs(g.x) < 0.5 && abs(g.y) < 0.5) {
        float cell = mod(k + 23.0, 24.0); vec2 at = (vec2(mod(cell, 6.0), floor(cell / 6.0)) + vec2(g.x + 0.5, 0.5 - g.y)) / vec2(6.0, 4.0);
        ink = texture2D(uFigures, vec2(at.x, 1.0 - at.y), -0.6).r;
      }
      groove = max(groove, line(r - 2.27, 0.004, px));
      float scale = within(r, 2.30, 2.345, px) * ticks(u, 288.0, r, 0.0035, px) + within(r, 2.30, 2.385, px) * ticks(u, 96.0, r, 0.0045, px) + within(r, 2.30, 2.43, px) * ticks(u, 24.0, r, 0.010, px);
      ink = max(ink, min(1.0, scale));
      // The channel that the events lie in.
      float bed = within(r, 2.475, 2.805, px); groove = max(groove, max(line(r - 2.47, 0.008, px), line(r - 2.81, 0.008, px)));
      wear = bed * 0.72; rough = mix(rough, 0.2, bed);
      groove = max(groove, bed * ticks(u, 24.0, r, 0.004, px) * 0.6);
      glow = line(r - 2.872, 0.009, px); groove = max(groove, line(r - 2.872, 0.014, px));
      // What is over has gone dark in its engraving. What is still to come holds light.
      float ahead = fract(u - uNow + 1.0), soon = 1.0 - smoothstep(0.0, 0.5, ahead) * 0.75;
      wear += 0.10 * smoothstep(0.45, 0.55, ahead);
      glow *= 0.16 + 0.45 * focus * soon;
    } else if (!top) { groove = ticks(u, 288.0, r, 0.004, px) * 0.8; }
  } else if (vCut == ${H.rail} || vCut == ${H.study}) {
    if (top) {
      vec2 e = vCut == ${H.study} ? (r > 6.7 ? vec2(${q(R.study[1]-.13)}, ${q(R.study[1])}) : vec2(${q(R.study[0])}, ${q(R.study[0]+.13)})) : (ring == 1 ? vec2(${q(R.made[0])}, ${q(R.made[1])}) : ring == 2 ? vec2(${q(R.carried[0])}, ${q(R.carried[1])}) : vec2(${q(R.life[0])}, ${q(R.life[1])}));
      float q = (r - e.x) / (e.y - e.x), w = e.y - e.x, fine = ring == 1 ? 360.0 : ring == 2 ? 240.0 : ring == 3 ? 360.0 : 420.0;
      ink = within(q, 0.10, 0.34, px / w) * ticks(u, fine, r, 0.0042, px) + within(q, 0.10, 0.52, px / w) * ticks(u, fine / 5.0, r, 0.006, px);
      ink = min(1.0, ink + within(q, 0.10, 0.62, px / w) * ticks(u, fine / 30.0, r, 0.010, px));
      glow = line(r - mix(e.x, e.y, 0.78), 0.009, px); groove = max(line(r - mix(e.x, e.y, 0.78), 0.016, px), line(r - mix(e.x, e.y, 0.08), 0.004, px));
      glow *= 0.06 + 0.5 * focus;
    }
  } else if (vCut == ${H.gear}) {
    rough = 0.26; if (ring < 5 && ring != -1) rough = 0.3;
    // The plate has stripes of polishing, as the inside of a good watch.
    if (int(vPart + 0.5) == 0 && top) { float s = vL.x * 0.8 + vL.z * 0.6; float w = fract(s * 5.0); T = normalize(mix(T, vec3(0.6, 0.0, -0.8), 1.0)); N = normalize(N + vec3(0.8, 0.0, 0.6) * (w - 0.5) * 0.35 * smoothstep(0.35, 0.05, px * 5.0)); wear = 0.42; }
    else if (top) groove = max(groove, line(r - 0.11, 0.004, px));
  } else if (vCut == ${H.meridian}) {
    float q = r; if (top) { ink = within(q, 9.29, 9.36, px) * ticks(u, 720.0, r, 0.006, px) + within(q, 9.29, 9.42, px) * ticks(u, 72.0, r, 0.010, px); groove = max(line(r - 9.52, 0.012, px), line(r - 9.27, 0.006, px)); }
    wear = 0.22;
  } else if (vCut == ${H.dark}) { f0 = vec3(0.36, 0.37, 0.35); rough = 0.12; }
  else if (vCut == ${H.jewel}) { f0 = vec3(0.05); rough = 0.02; }
  else if (vCut == ${H.hand}) { rough = 0.15; }

  float keen = 0.0;
  if (!top && ring >= 0 && ring < 5 && abs(vNl.y) < 0.1) {
    float half_ = ring == 0 ? 0.05 : ring == 2 ? 0.055 : ring == 3 ? 0.04 : 0.045, y = vL.y / half_;
    if (ring > 0) { groove = max(line(abs(vL.y) - half_ * 0.52, 0.0035, px), line(vL.y, 0.002, px)); }
    keen = smoothstep(0.72, 1.0, abs(y));
  } else if (abs(vNl.y) > 0.1 && abs(vNl.y) < 0.9) keen = 1.0;
  // Cut lines lie deeper than the face, and their walls catch the light.
  float cut = clamp(groove + ink, 0.0, 1.0), near = smoothstep(0.013, 0.004, px);
  float h = -cut * 0.011 - enamel * 0.004;
  vec3 dx = dFdx(vW), dy = dFdy(vW), r1 = cross(dy, N), r2 = cross(N, dx); float det = dot(dx, r1);
  vec3 M = normalize(abs(det) * N - sign(det) * (dFdx(h) * r1 + dFdy(h) * r2) * near + N * 1e-9);
  // The marks of the brush, and the places that hands and years have dulled.
  float over_ = r + (top ? 0.0 : vL.y); float brush = (noise(vec2(over_ * 210.0, u * 40.0)) - 0.5) * smoothstep(0.007, 0.0015, px) + (noise(vec2(over_ * 60.0, u * 14.0)) - 0.5) * 0.6 * smoothstep(0.03, 0.006, px);
  vec3 B = cross(M, T); M = normalize(M + B * brush * 0.16 * (1.0 - cut));
  float age = noise(vL.xz * 1.7 + vPart * 7.0) * 0.6 + noise(vL.xz * 6.0 + vL.y * 3.0) * 0.4;
  wear = clamp(wear + smoothstep(0.50, 0.95, age) * 0.35, 0.0, 1.0);

  float shade = past(vW, uLamp, 0.045), sun = mix(1.0, past(vW, vW + uKey * 40.0, 0.03), 0.75 * uDay);
  vec3 c = metal(vW, M, T, V, mix(f0, f0 * vec3(0.42, 0.40, 0.36), wear), rough + wear * 0.12, shade);
  c *= mix(1.0, sun, uDay);
  { vec3 l = uLamp - vW; float d2 = dot(l, l); c += BRASS * keen * (AMBER * uPower * 1.1 / (1.0 + 0.2 * d2) * (0.25 + 0.75 * shade) + uKeyColor * 0.10) * (0.35 + 0.65 * pow(1.0 - min(abs(dot(N, V)), 1.0), 2.0)); }
  // Patina keeps to the grooves and the corners.
  vec3 old = (PATINA * 0.16 * (uPower * 2.4 / (1.0 + 0.3 * dot(uLamp - vW, uLamp - vW)) * shade + 0.05 + uDay * 1.1 * sun));
  c = mix(c, old * mix(0.55, 0.10, uDay), cut * 0.9); c += PATINA * wear * 0.010 * (1.0 + uDay * 4.0);
  if (enamel > 0.0) {
    vec3 L = normalize(uLamp - vW); float d2 = dot(uLamp - vW, uLamp - vW);
    vec3 e = lacquer * (AMBER * 3.4 * uPower * max(dot(N, L), 0.0) * shade / (1.0 + 0.32 * d2) + 0.05 + uDay * 0.75 * sun) + room(reflect(-V, N), 0.04) * (0.04 + 0.5 * pow(1.0 - clamp(dot(N, V), 0.0, 1.0), 5.0));
    c = mix(c, e, enamel);
  }
  if (vCut == ${H.jewel}) c = AMBER * 0.10 * uPower + room(reflect(-V, N), 0.02) * 0.4 + AMBER * pow(max(dot(N, V), 0.0), 3.0) * 0.12;
  float bright = mix(1.0, uDim + (1.0 - uDim) * max(focus, step(float(ring), -0.5) + step(4.5, float(ring))), 1.0 - 0.7 * uDay); c *= bright;
  // Light in the inlay, and what runs along it.
  float edge = !top ? 0.6 : 0.0;
  vec3 fire = AMBER * (glow * uPower * 1.1 + pulse * (glow * 9.0 + ink * 0.55 + 0.022 + edge) * 1.6);
  if (vCut == ${H.hand}) { float mid = 1.0 - smoothstep(0.10, 0.75, abs(vL.x) / mix(0.05, 0.010, smoothstep(0.3, 2.2, vL.z))); fire += vec3(1.0, 0.70, 0.34) * (0.35 + 0.9 * smoothstep(0.4, 2.6, vL.z)) * (0.25 + mid) * 1.5 * uPower * uHand; }
  if (vCut == ${H.day} && top && side > 0.5) {
    // The hand lights the hour that it stands over.
    float d = abs(fract(u - uNow + 0.5) - 0.5) * TAU * r; fire += AMBER * uPower * uHand * (exp(-d * d * 16.0) * 0.20 + exp(-d * 9.0) * 0.16 * within(r, 2.45, 2.95, px)) * (1.0 - cut * 0.4) * mix(1.0, 0.8, uDay);
    fire += vec3(1.0, 0.74, 0.42) * ink * (0.05 + 0.34 * focus * (1.0 - smoothstep(0.02, 0.5, fract(u - uNow + 1.0)))) * uPower * (1.0 - uDay);
  }
  gl_FragColor = vec4(c + fire, 1.0);
}`,le=`
varying vec2 vP; void main() { vP = position.xy; gl_Position = vec4(position.xy, 1.0, 1.0); }`,ue=`
${J}
uniform vec2 uShift, uTan;
varying vec2 vP;
void main() {
  vec3 d = normalize(uRight * (vP.x - uShift.x) * uTan.x + uTop * (vP.y - uShift.y) * uTan.y - uBack);
  vec3 to = uLamp - uEye; float along = dot(to, d), off = length(to - d * along), far = length(to);
  // The air holds a little of the light. It is thickest round the lamp and has no edge.
  float air = uPower / (1.0 + off * off * 0.16) * 0.030 + uPower * exp(-off * 0.45) * 0.022;
  float drift = noise(d.xz * 3.0 + d.y * 2.0 + uTime * 0.006) * 0.6 + noise(d.yx * 7.0 - uTime * 0.01) * 0.4;
  vec3 night = uGround * (0.55 + 0.75 * smoothstep(-0.5, 0.7, d.y) + 0.5 * drift) + AMBER * vec3(0.8, 0.85, 0.7) * air * (0.7 + 0.6 * drift);
  vec3 day = uGround * (0.86 + 0.24 * smoothstep(-0.3, 0.8, dot(d, normalize(uKey + vec3(0.0, 0.4, 0.0)))) + 0.05 * drift);
  // Light cannot be added to white, so by day the lamp colours the air instead.
  day *= mix(vec3(1.0), vec3(1.02, 0.80, 0.50), clamp(uPower * (exp(-off * off * 1.1) * 0.62 + exp(-off * 0.9) * 0.30), 0.0, 0.85));
  vec3 c = mix(night, day, uDay);
  if (d.y < -0.002) {
    float t = (${q(z)} - uEye.y) / d.y; vec3 p = uEye + d * t; float out_ = length(p.xz), fade = exp(-out_ * out_ * 0.0038) * smoothstep(0.0, 0.05, -d.y);
    vec3 l = uLamp - p; float d2 = dot(l, l), nl = l.y * inversesqrt(d2), shade = past(p, uLamp, 0.05);
    float slab = noise(p.xz * 0.9) * 0.5 + noise(p.xz * 3.7) * 0.3 + noise(p.xz * 17.0) * 0.2;
    vec3 stone = mix(vec3(0.019, 0.029, 0.027), vec3(0.030, 0.042, 0.039), slab);
    vec3 f = stone * (AMBER * uPower * 58.0 * nl / (6.0 + d2) * (0.05 + 0.95 * shade) + 0.10);
    // Polished: the rings stand on their heads in it.
    vec3 m = vec3(d.x, -d.y, d.z), mirror = vec3(0.0);
    for (int i = 0; i < 7; i++) {
      float q = dot(m, uRing[i].xyz); if (abs(q) < 0.001) continue;
      float s = -dot(p, uRing[i].xyz) / q; if (s < 0.0) continue;
      vec3 x = p + m * s; float r = length(x), w = 0.05 + s * 0.035;
      if (x.y < ${q(z)}) continue;
      float a = smoothstep(uSpan[i].x - w, uSpan[i].x + w, r) * smoothstep(uSpan[i].y + w, uSpan[i].y - w, r) * min(1.0, (uSpan[i].y - uSpan[i].x) / w) * uRing[i].w;
      mirror = mix(mirror, BRASS * AMBER * uPower * 0.85 / (1.0 + 0.16 * dot(x - uLamp, x - uLamp)), a);
    }
    float hit = length(cross(uLamp - p, m)); mirror += AMBER * uPower * (exp(-hit * hit * 1.4) * 1.8 + exp(-hit * 1.3) * 0.28);
    f += mirror * (0.07 + 0.5 * pow(1.0 - min(abs(d.y), 1.0), 4.0)) * (0.75 + 0.35 * slab);
    float foot = smoothstep(0.6, 2.4, out_), sun = past(p, p + uKey * 60.0, 0.055), amb = 1.0 - 0.10 * exp(-(out_ - 3.0) * (out_ - 3.0) / 12.0);
    vec3 china = uGround * mix(0.50, 1.05, sun) * amb * mix(0.72, 1.0, foot) + mix(vec3(0.0), AMBER * 0.10, uPower * nl * shade / (1.0 + d2 * 0.03)) + mirror * 0.03;
    c = mix(c, mix(f, china, uDay), fade * mix(0.92, 1.0, uDay));
  }
  gl_FragColor = vec4(c, 1.0);
}`,de=`
precision highp float;
uniform vec3 uRight, uTop, uBack, uEye;
attribute vec4 aAt; attribute vec4 aLook; attribute vec3 aTint; attribute vec3 aAxis;
varying vec3 vP, vC, vTint, vAxis; varying float vR; varying vec4 vLook;
void main() {
  vec3 b = normalize(uEye - aAt.xyz), r = normalize(cross(vec3(0.0, 1.0, 0.0), b)), t = cross(b, r);
  float big = aLook.y > 1.5 ? 9.0 : aLook.y > 0.5 ? 2.4 : 2.9;
  vC = aAt.xyz; vR = aAt.w; vLook = aLook; vTint = aTint; vAxis = aAxis;
  vP = vC + (r * position.x + t * position.y) * vR * big;
  gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.0);
}`,et=`
${J}
uniform mat4 projectionMatrix;
varying vec3 vP, vC, vTint, vAxis; varying float vR; varying vec4 vLook; // done, kind, glow, seed
void main() {
  if (vR < 0.002) discard;
  vec3 d = normalize(vP - uEye), oc = uEye - vC; float b = dot(oc, d), off = sqrt(max(dot(oc, oc) - b * b, 0.0)) / vR, px = fwidth(off);
  vec3 V = normalize(oc), R = normalize(cross(vec3(0.0, 1.0, 0.0), V)), U = cross(V, R);
  vec3 col = vec3(0.0); float alpha = 0.0, glow = vLook.z, depth = -b;
  if (vLook.y > 1.5) {
    // A flame: a lamp that waits for its owner, or a sentence on its way.
    float core = smoothstep(1.0 + px, 1.0 - px, off) * vLook.x, h = 1.0 / (1.0 + off * off * 1.8) - 1.0 / (1.0 + 81.0 * 1.8);
    h *= smoothstep(9.0, 5.0, off);
    col = mix(vTint, vec3(1.0, 0.86, 0.62), core * 0.8) * (core * 5.0 + h * h * 2.2 + h * 0.22) * glow; alpha = core * mix(0.6, 1.0, uDay);
    float veil = min(1.0, core + h * 0.75) * min(glow, 1.0); col = mix(col, mix(vec3(0.85, 0.27, 0.02), vec3(1.7, 0.80, 0.20), core) * veil, uDay); alpha = mix(alpha, veil, uDay);
  } else {
    float cover = smoothstep(1.0 + px * 0.5, 1.0 - px * 1.0, off);
    if (cover > 0.0) {
      float half_ = sqrt(max(1.0 - off * off, 0.0)) * vR; vec3 n = normalize(uEye + d * (-b - half_) - vC), p = vC + n * vR; depth = -b - half_;
      float nv = clamp(dot(n, -d), 0.0, 1.0), fr = pow(1.0 - nv, 4.0);
      vec3 toL = uLamp - p; float d2 = dot(toL, toL), reach = uPower * 9.5 / (1.0 + 0.32 * d2); vec3 L = normalize(toL);
      float shade = past(vC, uLamp, 0.05);
      vec3 skin = room(reflect(d, n), 0.02) * (0.06 + 0.94 * fr) * mix(1.0, 0.8, uDay);
      vec3 H = normalize(L - d); skin += AMBER * reach * shade * pow(max(dot(n, H), 0.0), 420.0) * 1.6;
      skin += uKeyColor * pow(max(dot(n, normalize(uKey - d)), 0.0), 300.0) * 0.8;
      // Through the glass: the room upside down, and the lamp gathered on the far side.
      vec3 in_ = refract(d, n, 0.67); float reachIn = -dot(in_, n) * 2.0 * vR; vec3 e = p + in_ * reachIn, en = normalize(e - vC); vec3 thru = refract(in_, -en, 1.5); if (dot(thru, thru) < 0.1) thru = reflect(in_, -en);
      vec3 smoke = mix(vec3(0.34, 0.44, 0.39), vec3(0.60, 0.70, 0.64), uDay);
      col = room(thru, 0.10) * smoke; alpha = mix(0.62, 0.82, fr);
      col += AMBER * reach * shade * pow(max(dot(-L, en) * -1.0, 0.0), 14.0) * 0.18;
      col += AMBER * reach * shade * pow(max(dot(n, -L), 0.0), 3.0) * 0.10 * (0.4 + fr);
      // The moon inside. Its lit part is what is done.
      float small = vLook.y > 0.5 ? 0.74 : 0.585; vec3 o = n; float bb = dot(o, in_), cc = dot(o, o) - small * small, disc = bb * bb - cc;
      if (disc > 0.0) {
        vec3 q = (o + in_ * (-bb - sqrt(disc))) / small; vec3 m = clamp(vec3(dot(q, R), dot(q, U), dot(q, V)), -1.0, 1.0);
        float soft = 0.05 + px * 2.0, edge = cos(3.14159 * clamp(vLook.x, 0.0, 1.0)) * sqrt(max(1.0 - m.y * m.y, 0.0));
        float day = vLook.x < 0.01 ? 0.0 : vLook.x > 0.99 ? 1.0 : smoothstep(edge - soft, edge + soft, m.x);
        // Cut as the back of a watch is: fine waves round a pole.
        vec3 ax = normalize(vAxis + 0.001); float lat = dot(q, ax); vec3 s = normalize(cross(ax, vec3(0.31, 0.2, 0.93))); float lon = atan(dot(q, cross(ax, s)), dot(q, s));
        float cutPx = px * 1.6, wave = lat * 9.0 + 0.16 * sin(lon * 18.0), g = abs(fract(wave) - 0.5) * 2.0; g = mix(smoothstep(0.55, 0.95, g), 0.18, smoothstep(0.03, 0.10, cutPx));
        float lim = pow(max(m.z, 0.0), 0.55), rim = pow(1.0 - max(m.z, 0.0), 3.0);
        vec3 lamp = AMBER * reach * shade * max(dot(q, L), 0.0) * 0.10;
        // It burns from within, so it is hottest where it faces us and deep in colour towards its edge.
        vec3 hue = mix(vTint, vTint * vTint, 0.7 * uDay), hot = mix(hue * hue * 0.55, mix(hue, vec3(1.0, 0.90, 0.74), mix(0.38, 0.12, uDay)), pow(max(m.z, 0.0), 2.2));
        vec3 lit = hot * (0.16 + 0.78 * lim) * (1.0 - 0.62 * g) * glow, dark = (uGround * mix(1.4, 0.42, uDay) + vTint * 0.022 * (0.4 + glow)) * (1.0 - 0.45 * g) + lamp * vec3(0.5, 0.55, 0.45) + vTint * rim * 0.05 * glow;
        float term = exp(-(m.x - edge) * (m.x - edge) / 0.0081) * step(0.01, vLook.x) * step(vLook.x, 0.99);
        vec3 inner = mix(dark, lit + lamp, day) + vTint * term * 0.35 * glow;
        float seen = smoothstep(0.0, 0.10, disc / (small * small));
        col = mix(col, inner, seen * 0.96); alpha = mix(alpha, 0.98, seen);
      }
      col += skin; col += vTint * fr * 0.16 * glow; alpha = max(alpha, fr); col *= cover; alpha *= cover;
    }
    float h = max(off - 1.0, 0.0); col += vTint * exp(-h * 4.2) * smoothstep(1.7, 0.6, h) * (1.0 - cover) * 0.10 * glow * mix(0.25 + 0.75 * vLook.x, 0.0, uDay * 0.7);
  }
  vec4 clip = projectionMatrix * viewMatrix * vec4(uEye + d * depth, 1.0); gl_FragDepth = clamp(clip.z / clip.w * 0.5 + 0.5, 0.0, 1.0);
  gl_FragColor = vec4(col, alpha);
}`,tt=`
precision highp float;
uniform mat4 uFrame;
attribute vec4 aShape; attribute vec4 aSpan; attribute vec4 aLook; attribute vec3 aTint;
varying vec3 vW, vN, vTint; varying vec4 vLook; varying float vT, vLong;
void main() {
  float rad = aSpan.z, a0 = aSpan.x * 6.2831853, a1 = (aSpan.x + aSpan.y) * 6.2831853, r = aSpan.w, cap = aShape.y * rad / r;
  float a = mix(a0, a1, aShape.x) + cap; vec3 out_ = vec3(sin(a), 0.0, -cos(a)), along = vec3(cos(a), 0.0, sin(a));
  float c = cos(aShape.w), s = sin(aShape.w); vec3 across = out_ * c + vec3(0.0, 1.0, 0.0) * s;
  vec3 p = out_ * r + across * rad * aShape.z * vec3(1.0, 0.86, 1.0) + vec3(0.0, 0.05 + rad * 0.55 + aLook.w, 0.0);
  vN = mat3(uFrame) * normalize(across * aShape.z + along * aShape.y); vW = (uFrame * vec4(p, 1.0)).xyz;
  vT = aShape.x; vLong = aSpan.y; vLook = aLook; vTint = aTint;
  gl_Position = projectionMatrix * viewMatrix * vec4(vW, 1.0);
}`,nt=`
${J}
varying vec3 vW, vN, vTint; varying vec4 vLook; varying float vT, vLong; // done, glow, flare, lift
void main() {
  vec3 N = normalize(vN), d = normalize(vW - uEye); float nv = clamp(dot(N, -d), 0.0, 1.0), fr = pow(1.0 - nv, 4.0);
  vec3 toL = uLamp - vW; float d2 = dot(toL, toL), reach = uPower * 9.5 / (1.0 + 0.32 * d2); vec3 L = normalize(toL), H = normalize(L - d);
  vec3 skin = room(reflect(d, N), 0.03) * (0.05 + 0.95 * fr) + AMBER * reach * pow(max(dot(N, H), 0.0), 220.0) * 1.2 + uKeyColor * pow(max(dot(N, normalize(uKey - d)), 0.0), 200.0) * 0.8;
  vec3 thru = refract(d, N, 0.67); vec3 c = room(thru, 0.12) * mix(vec3(0.30, 0.40, 0.35), vec3(0.62, 0.70, 0.64), uDay);
  // A thread of light runs in the middle of it. It burns where the hand has been, and waits where it has not.
  float w = max(fwidth(vT), 0.0005), been = vLook.x >= 0.999 ? 1.0 : smoothstep(vLook.x + w, vLook.x - w, vT) * step(0.001, vLook.x), thread = pow(nv, 5.0);
  vec3 hue = mix(vTint, vTint * vTint, uDay); c *= mix(1.0, 0.55, uDay); c += mix(hue, vec3(1.0, 0.86, 0.62), thread * mix(0.5, 0.12, uDay)) * (thread * (0.62 + 0.6 * been) + pow(nv, 1.5) * 0.16 + 0.04) * vLook.y; c += vTint * pow(max(dot(N, -L), 0.0), 2.0) * 0.12 * reach * 0.2;
  float front = vLook.x > 0.001 && vLook.x < 0.999 ? exp(-abs(vT - vLook.x) * vLong * 160.0) : 0.0; c += vec3(1.0, 0.72, 0.38) * front * 1.6;
  c += skin + vTint * (fr * 0.30 + 0.10) * vLook.y * (0.4 + vLook.z);
  gl_FragColor = vec4(c, 1.0);
}`,rt=`
${J}
varying vec3 vL, vW, vN, vT, vNl; varying float vPart; flat varying int vCut;
void main() {
  vec3 N = normalize(vN), V = normalize(uEye - vW); float nv = abs(dot(N, V)), f = pow(nv, 1.6);
  float cell = hash(floor(N.xy * 40.0) + floor(N.z * 40.0)), beat = 0.92 + 0.08 * sin(uTime * 1.7 + cell * 6.0);
  vec3 c = mix(vec3(1.0, 0.42, 0.09), vec3(1.0, 0.83, 0.52), f) * (0.9 + 3.6 * f + cell * 1.3) * beat;
  c += room(reflect(-V, N), 0.03) * 0.6;
  c = mix(c, mix(vec3(0.95, 0.20, 0.015), vec3(1.5, 0.60, 0.10), f) * (0.75 + 0.5 * cell), uDay);
  gl_FragColor = vec4(c * (0.06 + uPower * mix(0.95, 1.35, uDay)), 1.0);
}`,it=`
${J}
varying vec3 vL, vW, vN, vT, vNl; varying float vPart; flat varying int vCut;
void main() {
  vec3 N = normalize(vN), V = normalize(uEye - vW); if (dot(N, V) < 0.0) N = -N;
  float nv = clamp(dot(N, V), 0.0, 1.0), fr = pow(1.0 - nv, 3.0);
  vec3 c = room(reflect(-V, N), 0.02) * (0.05 + 0.8 * fr);
  vec3 L = normalize(uLamp - vW); c += AMBER * uPower * (fr * 0.85 + pow(1.0 - nv, 9.0) * 1.2) * (0.5 + 0.5 * smoothstep(1.7, 0.5, vL.y)); 
  c += AMBER * uPower * 0.05;
  c = mix(c, vec3(0.62, 0.34, 0.10) * (0.25 + fr) + room(reflect(-V, N), 0.02) * 0.3 * fr, uDay * 0.75);
  gl_FragColor = vec4(c * mix(1.0, 0.55 * fr + 0.12, uDay * 0.75), clamp(mix(fr * 0.33 + 0.02, fr * 0.72 + 0.10, uDay), 0.0, 1.0));
}`,at=`
precision highp float;
uniform float uTime, uPx, uLitUp, uStars; attribute vec3 aSeed; varying float vA; varying vec3 vC;
void main() {
  vec4 p = viewMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * p; gl_Position.z = gl_Position.w * 0.99999;
  float on = clamp((uStars - aSeed.z) * 1.0, 0.0, 1.0), beat = 0.72 + 0.28 * sin(uTime * (0.5 + aSeed.x) + aSeed.y * 40.0), size = mix(1.7, 5.2, pow(aSeed.x, 3.0));
  gl_PointSize = size * uPx * (1.0 + uLitUp * 1.1) * 2.6 * on; vA = beat * on * (0.45 + 0.9 * aSeed.x) * (0.55 + uLitUp);
  vC = mix(vec3(1.0, 0.86, 0.62), vec3(0.62, 0.95, 0.83), step(0.62, aSeed.y));
}`,ot=`
precision highp float; uniform float uDay; varying float vA; varying vec3 vC;
void main() { vec2 p = gl_PointCoord * 2.0 - 1.0; float d = length(p), core = smoothstep(0.42, 0.10, d), halo = pow(max(1.0 - d, 0.0), 3.0) * 0.35, ray = max(0.0, 1.0 - abs(p.x) * 16.0) * max(0.0, 1.0 - abs(p.y)) + max(0.0, 1.0 - abs(p.y) * 16.0) * max(0.0, 1.0 - abs(p.x));
  float a = (core + halo + ray * 0.25) * vA; gl_FragColor = mix(vec4(vC * a * 1.25, 0.0), vec4(vec3(0.42, 0.24, 0.06) * min(1.0, core * (0.5 + vA)), min(1.0, core * (0.5 + vA))), uDay); }`,st=`
precision highp float;
uniform float uTime, uPx, uPower; uniform vec3 uLamp, uEye; attribute vec4 aSeed; varying float vA;
void main() {
  vec3 p = position + vec3(sin(uTime * 0.05 + aSeed.x * 40.0), sin(uTime * 0.037 + aSeed.y * 40.0) * 0.8, cos(uTime * 0.043 + aSeed.z * 40.0)) * 0.5;
  vec4 q = viewMatrix * vec4(p, 1.0); gl_Position = projectionMatrix * q; float z = -q.z, d = length(p - uLamp);
  float size = (0.008 + 0.016 * aSeed.w) * uPx * 900.0 / z; gl_PointSize = clamp(size, 1.0, 26.0 * uPx);
  vA = uPower * 0.55 / (1.0 + d * d * 0.35) * min(1.0, size) / (1.0 + max(size - 4.0, 0.0) * 0.30) * smoothstep(0.6, 2.5, z) * (0.6 + 0.4 * sin(uTime * 0.3 + aSeed.x * 60.0));
}`,ct=`
precision highp float; uniform float uDay; varying float vA;
void main() { float d = length(gl_PointCoord * 2.0 - 1.0), a = smoothstep(1.0, 0.3, d) * vA; gl_FragColor = vec4(vec3(1.0, 0.70, 0.36) * a * (1.0 - uDay * 0.7), 0.0); }`,lt=`
precision highp float;
uniform float uTime, uPx; uniform vec3 uLamp, uTop; attribute vec2 aBorn; varying float vA;
void main() {
  float t = clamp((uTime - aBorn.x) / (0.62 + aBorn.y * 0.5), 0.0, 1.0), e = t * t * (2.2 - 1.2 * t);
  vec3 bend = position + uTop * (1.2 + aBorn.y * 1.4) + vec3(sin(aBorn.y * 80.0), cos(aBorn.y * 47.0), sin(aBorn.y * 31.0)) * 1.3;
  vec3 p = mix(mix(position, bend, e), mix(bend, uLamp, e), e);
  vec4 q = viewMatrix * vec4(p, 1.0); gl_Position = projectionMatrix * q; vA = t > 0.0 && t < 1.0 ? smoothstep(0.0, 0.12, t) * (0.35 + 0.65 * t) : 0.0;
  gl_PointSize = vA > 0.0 ? clamp((0.09 + 0.08 * aBorn.y) * uPx * 900.0 / -q.z, 2.5, 40.0) : 0.0;
}`,ut=`
precision highp float; uniform float uDay; varying float vA;
void main() { float d = length(gl_PointCoord * 2.0 - 1.0), a = max(exp(-d * d * 7.0) - 0.001, 0.0) * vA; gl_FragColor = mix(vec4(vec3(1.0, 0.66, 0.26) * a * 3.4, 0.0), vec4(vec3(0.9, 0.30, 0.02) * a, a), uDay); }`,dt=`varying vec2 vUv; void main() { vUv = position.xy * 0.5 + 0.5; gl_Position = vec4(position.xy, 0.0, 1.0); }`,en=`
precision highp float; uniform sampler2D uFrom; uniform vec2 uStep; uniform float uCut; varying vec2 vUv;
vec3 at(vec2 o) { vec3 c = min(texture2D(uFrom, vUv + o * uStep).rgb, vec3(14.0)); return uCut > 0.0 ? c * smoothstep(uCut, uCut * 2.4, max(c.r, max(c.g, c.b))) : c; }
void main() { gl_FragColor = vec4(at(vec2(0.0)) * 0.25 + (at(vec2(-1.0, -1.0)) + at(vec2(1.0, -1.0)) + at(vec2(-1.0, 1.0)) + at(vec2(1.0, 1.0))) * 0.125 + (at(vec2(-2.0, 0.0)) + at(vec2(2.0, 0.0)) + at(vec2(0.0, 2.0)) + at(vec2(0.0, -2.0))) * 0.0625, 1.0); }`,tn=`
precision highp float; uniform sampler2D uFrom, uSame; uniform vec2 uStep; uniform float uKeep; varying vec2 vUv;
void main() { vec3 c = vec3(0.0); for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) c += texture2D(uFrom, vUv + vec2(x, y) * uStep).rgb * (x == 0 ? 2.0 : 1.0) * (y == 0 ? 2.0 : 1.0); gl_FragColor = vec4(texture2D(uSame, vUv).rgb + c / 16.0 * uKeep, 1.0); }`,nn=`
precision highp float; uniform sampler2D uFrom, uBloom; uniform float uDay, uSeed, uOn; uniform vec2 uSize, uMid; varying vec2 vUv;
float hash(vec2 p) { vec3 q = fract(vec3(p.xyx) * 0.1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
void main() {
  vec3 c = texture2D(uFrom, vUv).rgb + texture2D(uBloom, vUv).rgb * mix(0.105, 0.045, uDay);
  vec2 v = (vUv - uMid) * vec2(uSize.x / uSize.y, 1.0) * 0.62; c *= mix(1.0 - 0.62 * smoothstep(0.25, 1.15, length(v)), 1.0 - 0.34 * smoothstep(0.35, 1.4, length(v)), uDay); c *= uOn;
  c = clamp(c * (2.51 * c + 0.03) / (c * (2.43 * c + 0.59) + 0.14), 0.0, 1.0);
  c = mix(c * 12.92, 1.055 * pow(c, vec3(1.0 / 2.4)) - 0.055, step(0.0031308, c));
  float g = hash(gl_FragCoord.xy + uSeed) + hash(gl_FragCoord.xy * 1.7 + uSeed * 3.1 + 9.0) - 1.0; c += g * 0.017 * (1.0 - 0.45 * dot(c, vec3(0.333)));
  gl_FragColor = vec4(c, 1.0);
}`,rn=[R.day,R.made,R.carried,[R.study[0],R.study[0]+.13],[R.study[1]-.13,R.study[1]],R.life,j].map(e=>[e[0],e[1]]),Z=220,Q=4e3,an=e=>{let t=e;return()=>(t=t*16807%0x7fffffff)/0x7fffffff},on=e=>{let t=2.51-2.43*e,n=.03-.59*e,r=-.14*e;return(-n+Math.sqrt(n*n-4*t*r))/(2*t)},sn=e=>e<=.04045?e/12.92:((e+.055)/1.055)**2.4,$={working:[1,.62,.24],waiting:[1,.56,.17],ready:[.42,.62,.5],failed:[1,.36,.25],later:[.5,.5,.42],past:[.42,.44,.38]},cn={working:1.05,waiting:1.15,ready:.5,failed:.95,later:.4,past:.3},ln=class{rig;renderer;room=new v;camera=new C;flat=new v;full;down=[];up=[];screen;passes;u;parts=new Float32Array(V.count*16);look=new Float32Array(880);atR=new Float32Array(880);tint=new Float32Array(660);axis=new Float32Array(660);bodies;beads;collars;rods;wires;sparkPoints;m=new s;throwaway=[];figures;gone=!1;width=0;height=0;scale=1;day=0;dayTo=0;ground=[0,0,0];groundTo=[0,0,0];themed=!1;constructor(n,m){this.rig=m;let g=this.renderer=new e({canvas:n,antialias:!1,alpha:!1,stencil:!1,depth:!1,powerPreference:`high-performance`,failIfMajorPerformanceCaveat:!0});g.autoClear=!1,g.toneMapping=0,g.outputColorSpace=i,g.info.autoReset=!1,g.debug.checkShaderErrors=!1,this.full=new u(4,4,{type:d,samples:4,minFilter:a,magFilter:a}),this.figures=this.numerals();let v=()=>({value:new p}),y=(e=0)=>({value:e});this.u={uEye:v(),uLamp:{value:new p(...L)},uGround:v(),uKey:v(),uKeyColor:v(),uRight:v(),uTop:v(),uBack:v(),uPower:y(),uDay:y(),uTime:y(),uPx:y(1),uRing:{value:Array.from({length:7},()=>new r(0,1,0,1))},uSpan:{value:rn.map(e=>new T(e[0],e[1]))},uParts:{value:this.parts},uFigures:{value:this.figures},uNow:y(),uDim:y(1),uHand:y(),uSun:{value:new T(.3,.7)},uLit:{value:new Float32Array(6)},uPulse:{value:Array.from({length:5},()=>new p)},uShift:{value:new T},uTan:{value:new T(1,1)},uFrame:{value:new s},uLitUp:y(),uStars:y()};let x=(e,t,n={})=>{let r=new S({vertexShader:e,fragmentShader:t,uniforms:this.u,toneMapped:!1,...n});return this.throwaway.push(r),r},C={transparent:!0,depthWrite:!1,blending:5,blendEquation:100,blendSrc:201,blendDst:205},w=(e,t)=>(e.renderOrder=t,e.frustumCulled=!1,e.matrixAutoUpdate=!1,this.room.add(e),e),E=new _;E.setAttribute(`position`,new l([-1,-1,0,3,-1,0,-1,3,0],3)),this.throwaway.push(E);let O=e=>(this.throwaway.push(e),e),k={PARTS:V.count},A=x(Y,X,{defines:k,side:0}),j=x(Y,X,{defines:{...k,MANY:1}});w(new h(O(te()),A),0);let M=(e,n)=>{let r=w(new f(O(e),j,Z),n);return r.instanceMatrix.setUsage(t),r.count=0,this.throwaway.push(r),r};this.collars=M(re(),1),this.rods=M(ie(),1),this.wires=M(ae(),1),w(new h(O(se()),x(Y,rt,{defines:k,side:2})),1),this.beads=O(new c);let N=ce();for(let e of Object.keys(N.attributes))this.beads.setAttribute(e,N.getAttribute(e));this.beads.setIndex(N.index);for(let[e,n]of[[`aSpan`,4],[`aLook`,4],[`aTint`,3]])this.beads.setAttribute(e,new o(new Float32Array(64*n),n).setUsage(t));w(new h(this.beads,x(tt,nt,{side:2})),2),w(new h(E,x(le,ue,{depthWrite:!1})),3);let P=an(77),F=O(new _),I=[],R=[];for(let e=0;e<Q;e++){let t=e%5<3,n=t?.9+Math.PI+.55+(P()+P()-1):P()*D,r=t?.03+P()*.5:.04+P()**1.5*1.2,i=17+P()**1.4*34;I.push(Math.sin(n)*Math.cos(r)*i,Math.sin(r)*i,Math.cos(n)*Math.cos(r)*i),R.push(P(),P(),e)}F.setAttribute(`position`,new l(I,3)),F.setAttribute(`aSeed`,new l(R,3)),w(new b(F,x(at,ot,C)),4),w(new h(O(oe()),x(Y,it,{...C,defines:k,side:2})),5),this.bodies=O(new c),this.bodies.setAttribute(`position`,new l([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),this.bodies.setIndex([0,1,2,0,2,3]);for(let[e,n,r]of[[`aAt`,this.atR,4],[`aLook`,this.look,4],[`aTint`,this.tint,3],[`aAxis`,this.axis,3]])this.bodies.setAttribute(e,new o(n,r).setUsage(t));w(new h(this.bodies,x(de,et,C)),6);let z=O(new _),B=[],H=[];for(let e=0;e<420;e++){let e=P()*D,t=.6+P()**.8*7.5;B.push(Math.sin(e)*t,(P()-.35)*5,Math.cos(e)*t),H.push(P(),P(),P(),P()**3)}z.setAttribute(`position`,new l(B,3)),z.setAttribute(`aSeed`,new l(H,4)),w(new b(z,x(st,ct,C)),7),this.sparkPoints=O(new _),this.sparkPoints.setAttribute(`position`,new l(new Float32Array(288),3)),this.sparkPoints.setAttribute(`aBorn`,new l(new Float32Array(192).fill(-99),2)),w(new b(this.sparkPoints,x(lt,ut,{...C,depthTest:!1})),8);let U=(e,t)=>{let n=new S({vertexShader:dt,fragmentShader:e,uniforms:t,depthTest:!1,depthWrite:!1,blending:0,toneMapped:!1});return this.throwaway.push(n),n};this.passes={down:U(en,{uFrom:{value:null},uStep:{value:new T},uCut:{value:0}}),up:U(tn,{uFrom:{value:null},uSame:{value:null},uStep:{value:new T},uKeep:{value:1}}),last:U(nn,{uFrom:{value:null},uBloom:{value:null},uDay:this.u.uDay,uSeed:{value:0},uOn:{value:0},uSize:{value:new T(1,1)},uMid:{value:new T(.5,.5)}})},this.screen=new h(E,this.passes.last),this.screen.frustumCulled=!1,this.flat.add(this.screen),this.camera.matrixAutoUpdate=!1,this.camera.matrixWorldAutoUpdate=!1,this.room.matrixWorldAutoUpdate=!1}numerals(){let e=document.createElement(`canvas`);e.width=1536,e.height=1024;let t=e.getContext(`2d`),n=()=>{t.fillStyle=`#000`,t.fillRect(0,0,e.width,e.height),t.fillStyle=`#fff`,t.textAlign=`center`,t.textBaseline=`middle`;for(let e=0;e<24;e++)t.font=`236px "Instrument Serif", "Times New Roman", serif`,t.fillText(String(e+1),(e%6+.5)*256,(Math.floor(e/6)+.53)*256,236)};n();let r=new y(e);return r.format=g,r.minFilter=m,r.generateMipmaps=!0,r.anisotropy=8,this.throwaway.push(r),document.fonts.load(`236px "Instrument Serif"`,`0123456789`).then(()=>{this.gone||(n(),r.needsUpdate=!0,this.onFont?.())}).catch(()=>{}),r}onFont;theme(e,t,n=!1){let r=document.createElement(`canvas`).getContext(`2d`);r.fillStyle=e;let i=/^#(..)(..)(..)/.exec(r.fillStyle),a=i?[1,2,3].map(e=>parseInt(i[e],16)/255):t?[.86,.9,.87]:[.027,.067,.059];this.groundTo=a.map(e=>on(sn(e))),this.dayTo=+!!t,(n||!this.themed)&&(this.ground=[...this.groundTo],this.day=this.dayTo,this.themed=!0)}get turning(){return Math.abs(this.day-this.dayTo)>.002}resize(e,t,n){this.width=e,this.height=t,this.scale=n;let r=Math.max(2,Math.round(e*n)),i=Math.max(2,Math.round(t*n));this.renderer.setPixelRatio(1),this.renderer.setSize(r,i,!1),this.full.setSize(r,i);for(let e of[...this.down,...this.up])e.dispose();this.down=[],this.up=[];for(let e=1;e<=6&&Math.min(r,i)>>e>6;e++){let t={type:d,depthBuffer:!1,minFilter:a,magFilter:a};this.down.push(new u(r>>e,i>>e,t)),this.up.push(new u(r>>e,i>>e,t))}}frameOf(e,t,n,r=1){this.parts.set([t.x[0]*r,t.x[1]*r,t.x[2]*r,0,t.y[0]*r,t.y[1]*r,t.y[2]*r,0,t.z[0]*r,t.z[1]*r,t.z[2]*r,0,n[0],n[1],n[2],1],e*16)}hour(){let e=this.rig.scene,t=B((e.now-e.sun.rise)/Math.max(.01,e.sun.set-e.sun.rise),0,1),n=e.now>e.sun.rise&&e.now<e.sun.set?Math.sin(t*Math.PI):0,r=this.day,i=B(1-Math.min(Math.abs(e.now-e.sun.rise),Math.abs(e.now-e.sun.set))/.06,0,1),a=n>0?(.5-t)*1.5:-.75,o=A([-.62-a*.25,.62+.3*n*r,.34+.25*r]),s=[.36+.5*i,.6+.02*i,.56-.14*i],c=[1.28,1.2-.16*i-.05*(1-n),1.06-.4*i-.12*(1-n)],l=this.u;l.uKey.value.set(...o),l.uKeyColor.value.set(...[0,1,2].map(e=>s[e]*.62*(1-r)+c[e]*r)),l.uSun.value.set(e.sun.rise,e.sun.set)}draw(e){let t=this.rig,n=this.u,r=1-Math.exp(-e*5);if(!t.scene||!this.width)return;if(t.calm)this.day=this.dayTo,this.ground=[...this.groundTo];else{this.day+=(this.dayTo-this.day)*r;for(let e=0;e<3;e++)this.ground[e]+=(this.groundTo[e]-this.ground[e])*r}let i=(e,t)=>n[e].value.set(...t);i(`uEye`,t.eye),i(`uRight`,t.right),i(`uTop`,t.top),i(`uBack`,t.back),i(`uGround`,this.ground),this.hour();let a=t.calm?1:1+.035*Math.sin(t.time*.9)+.02*Math.sin(t.time*2.3+1);n.uTime.value=t.calm?4:t.time%3600,n.uDay.value=this.day,n.uPower.value=Math.max(0,t.power.x*a+B(t.flare.x,-.2,1.6)*.45+t.sparkle*.5)*(1-.35*this.day),n.uNow.value=(t.now.x%1+1)%1,n.uDim.value=t.dim.x,n.uHand.value=B(t.rise.day.x,0,1),n.uPx.value=this.scale*(t.phone?.8:1),n.uStars.value=Math.min(Q,t.scene.stars)*B(t.rise.life.x,0,1),n.uLitUp.value+=(+(t.station===`memory`&&!t.chosen)-n.uLitUp.value)*(t.calm?1:r*.5);let o=[0,0,0],s={x:[1,0,0],y:[0,1,0],z:[0,0,1]},c=n.uRing.value,l=n.uLit.value,u=n.uPulse.value;this.frameOf(V.still,s,o);let d=(()=>{let e=t.arch.x+(1-t.meridian.x)*1.6,n=[Math.sin(e),0,Math.cos(e)];return{x:[Math.cos(e),0,-Math.sin(e)],y:n,z:[0,-1,0]}})(),f=[0,1,2,3,5];F.forEach((e,n)=>{let r=t.frames[e],i=.8+.2*t.rise[e].x,a=B(t.rise[e].x,0,1);this.frameOf(V.ring+n,r,o,i),l[n]=t.lit[e].x,u[n].set(t.pulses[n].at,t.pulses[n].age,t.pulses[n].power),c[f[n]].set(...r.y,a),e===`study`&&c[4].set(...r.y,a)}),this.frameOf(V.meridian,d,o,.94+.06*t.meridian.x),c[6].set(...d.y,B(t.meridian.x,0,1));let p=[];P.forEach((e,n)=>{let r=G(e),i=t.drive.x;if(e.of>=0&&e.by===1)i=p[e.of];else if(e.of>=0){let t=P[e.of],n=Math.atan2(-r[2],r[0]);i=n+Math.PI-(Math.PI-(n-p[e.of])*t.teeth)/e.teeth}p.push(i);let a=Math.sin(i),o=Math.cos(i);this.frameOf(V.gear+n,{x:[o,0,-a],y:[0,1,0],z:[a,0,o]},r)});let m=t.frames.day,h=t.now.x*D-Math.PI,g=e=>I(m,e);this.frameOf(V.hand,{x:g([Math.cos(h),0,Math.sin(h)]),y:m.y,z:g([-Math.sin(h),0,Math.cos(h)])},o,B(t.rise.day.x,.01,1.1));for(let e=0;e<5;e++){let n=t.frames[F[e]].y,r=e<4?t.frames[F[e+1]].y:d.y,i=A(O(n,r)),a=e<4?A(M(n,r)):n;this.frameOf(V.joint+e,{x:i,y:a,z:O(i,a)},o,.8+.2*t.rise[F[e]].x)}n.uFrame.value.fromArray(this.parts,V.ring*16),this.fill();let _=this.width/this.height,v=t.tan;this.camera.matrixWorld.set(t.right[0],t.top[0],t.back[0],t.eye[0],t.right[1],t.top[1],t.back[1],t.eye[1],t.right[2],t.top[2],t.back[2],t.eye[2],0,0,0,1),this.camera.matrixWorldInverse.copy(this.camera.matrixWorld).invert(),this.camera.projectionMatrix.set(1/(v*_),0,-t.sx.x,0,0,1/v,-t.sy.x,0,0,0,-160.12/159.88,-38.4/159.88,0,0,-1,0),n.uShift.value.set(t.sx.x,t.sy.x),n.uTan.value.set(v*_,v);let y=this.renderer,b=this.passes;y.info.reset(),y.setRenderTarget(this.full),y.clear(!0,!0,!1),y.render(this.room,this.camera);let x=this.full;this.down.forEach((e,t)=>{b.down.uniforms.uFrom.value=x.texture,b.down.uniforms.uStep.value.set(1/x.width,1/x.height),b.down.uniforms.uCut.value=t?0:.55+this.day*1.2,this.through(b.down,e),x=e});for(let e=this.down.length-2;e>=0;e--)b.up.uniforms.uFrom.value=x.texture,b.up.uniforms.uSame.value=this.down[e].texture,b.up.uniforms.uStep.value.set(1/x.width,1/x.height),b.up.uniforms.uKeep.value=.95,this.through(b.up,this.up[e]),x=this.up[e];let S=b.last.uniforms;S.uFrom.value=this.full.texture,S.uBloom.value=x.texture,S.uSeed.value=t.calm?1:t.time*60%97,S.uSize.value.set(this.width,this.height),S.uMid.value.set(.5+t.sx.x*.42,.5+t.sy.x*.42),S.uOn.value=t.calm?1:B(this.day*.6+t.rise.day.x*1.4,0,1),this.through(b.last,null)}through(e,t){this.screen.material=e,this.renderer.setRenderTarget(t),this.renderer.render(this.flat,this.camera)}n=0;ball(e,t,n,r,i,a,o){if(this.n>=Z)return;let s=this.n++;this.atR.set([e[0],e[1],e[2],t],s*4),this.look.set([n,r,i,0],s*4),this.tint.set(a,s*3),this.axis.set(o,s*3)}place(e,t,n,r,i){if(e.count>=Z)return;let a=A(Math.abs(n[1])>.95?O([1,0,0],n):O([0,1,0],n)),o=O(a,n),s=this.m.elements;s[0]=a[0]*r,s[1]=a[1]*r,s[2]=a[2]*r,s[4]=n[0]*i,s[5]=n[1]*i,s[6]=n[2]*i,s[8]=o[0]*r,s[9]=o[1]*r,s[10]=o[2]*r,s[12]=t[0],s[13]=t[1],s[14]=t[2],s[15]=1,s[3]=s[7]=s[11]=0,e.setMatrixAt(e.count++,this.m)}fill(){let e=this.rig,t=[],n=(n,r)=>t.push({z:k(M(n,e.eye,-1),e.back),f:r});this.n=0,this.collars.count=this.rods.count=this.wires.count=0;let r=this.beads.getAttribute(`aSpan`),i=this.beads.getAttribute(`aLook`),a=this.beads.getAttribute(`aTint`),o=0;for(let t of e.spots.values()){let s=t.body,c=t.r,l=t.lift.x,u=s.needs?$.waiting:$[s.state],d=cn[s.state]*(1+l*.35)+t.flare.x*1.6;if(c<.002)continue;if(s.ring===`day`){if(o>=64)continue;let e=t.lanes>1,n=B(t.size.x,0,1.2);r.setXYZW(o,t.place.x,(s.length??0)*n,(e?.066:.095)*n*(1+l*.12),e?t.far.x+(t.lane?.085:-.085):t.far.x);let c=s.state===`past`?[.42,.62,.52]:s.state===`later`?[.75,.52,.26]:[1,.6,.22];i.setXYZW(o,t.done.x,(s.state===`past`?.28:s.state===`later`?.55:1.15)*(1+l*.8)+t.flare.x,l,l*.05),a.setXYZ(o,...c),o++;continue}let f=e.frames[s.ring],p=A(M(f.y,t.along,.5));n(t.pos,()=>this.ball(t.pos,c,t.done.x,+(s.ring===`life`),d,u,p));let m=s.ring===`study`?A(O(t.along,f.y)):t.along,h=s.ring===`life`?.62:.5;for(let e of[1,-1])this.place(this.collars,M(t.pos,m,e*c*1.02),[m[0]*e,m[1]*e,m[2]*e],c*h,c*.24);if(s.ring===`study`){let n=I(f,N(t.place.x,R.study[0]-.12));this.place(this.rods,n,A(M(I(f,N(t.place.x,1)),[0,0,0])),.026,(R.study[1]-R.study[0]+.24)*B(e.rise.study.x,0,1))}if(s.needs){let r=M(t.pos,f.y,c*.9),i=M(t.pos,f.y,c*(s.ring===`life`?2.6:1.75)),a=e.calm?1:.86+.14*Math.sin(e.time*2.1+s.at*30);this.place(this.rods,r,f.y,.011,c*(s.ring===`life`?1.5:.75)),this.place(this.collars,M(i,f.y,-c*.13),f.y,Math.min(.05,c*.2),c*.09),n(i,()=>this.ball(i,Math.max(.04,c*.13),1,2,a*(.75+l*.4)*B(t.size.x,0,1),$.waiting,p))}if(s.moons.length&&s.ring!==`life`){let r=A(M(M(f.y,e.right,.38),t.along,.16)),i=A(O(r,[0,0,1])),a=O(i,r),o=c*(s.ring===`carried`?1.72:1.5),l=(e.calm?0:e.time*.045)+s.at*9,u=c*(s.moons.length>6?.105:.13);s.ring,this.place(this.wires,t.pos,r,o,o),s.moons.forEach((e,r)=>{let c=l+r/s.moons.length*D,d=M(M(t.pos,i,Math.cos(c)*o),a,Math.sin(c)*o);n(d,()=>this.ball(d,u,+!!e.done,1,e.done?.62:.35,e.done?s.state===`failed`?$.later:[.6,.8,.66]:$.later,p))})}}if(e.comet){let t=e.comet;n(t.p,()=>this.ball(t.p,.09*t.size,1,2,1.5,$.waiting,[0,1,0])),t.tail.forEach((e,r)=>{let i=1-r/44;r&&n(e,()=>this.ball(e,.05*t.size*(.35+.65*i),0,2,.34*i*i,$.waiting,[0,1,0]))})}t.sort((e,t)=>e.z-t.z);for(let e of t)e.f();this.bodies.instanceCount=this.n,this.beads.instanceCount=o;for(let e of[`aAt`,`aLook`,`aTint`,`aAxis`])this.bodies.getAttribute(e).needsUpdate=!0;r.needsUpdate=i.needsUpdate=a.needsUpdate=!0;for(let e of[this.collars,this.rods,this.wires])e.instanceMatrix.needsUpdate=!0;let s=this.sparkPoints.getAttribute(`position`),c=this.sparkPoints.getAttribute(`aBorn`),l=e.sparks,u=e.time-e.time%3600;for(let e=0;e<96;e++)s.setXYZ(e,l[e*5+2],l[e*5+3],l[e*5+4]),c.setXY(e,l[e*5]-u,l[e*5+1]);s.needsUpdate=c.needsUpdate=!0}async ready(){let e=this.passes,t=this.screen.geometry,n=new v;for(let r of[e.down,e.up,e.last]){let e=new h(t,r);e.frustumCulled=!1,n.add(e)}this.renderer.setRenderTarget(this.full),await Promise.all([this.renderer.compileAsync(this.room,this.camera),this.renderer.compileAsync(n,this.camera)])}get calls(){return this.renderer.info.render.calls}destroy(){this.gone=!0;for(let e of[this.full,...this.down,...this.up,...this.throwaway])e.dispose();this.renderer.dispose(),this.renderer.domElement.isConnected||this.renderer.forceContextLoss()}};export{ln as Gl};