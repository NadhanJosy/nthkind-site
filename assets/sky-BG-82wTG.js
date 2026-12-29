import{En as e,Tn as t,u as n,wn as r}from"./three.core-CROD219l.js";import{s as i}from"./outside-ttLtUjcr.js";var a=(e,t,r,i,a,o,s,c,l,u)=>({zenith:new n(e),horizon:new n(t),glow:new n(r),light:new n(i),sun:a,fill:o,lamps:s,exposure:c,stars:l,cloud:new n(u)}),o=[[-18,a(`#040812`,`#111c31`,`#141f36`,`#8fb0e6`,.5,.6,1.9,1.15,1,`#162138`)],[-8,a(`#0a1633`,`#2b3a63`,`#7a4a52`,`#8fb0e6`,.4,.75,1.8,1.1,.6,`#2a3558`)],[-2,a(`#1f3a70`,`#8d7690`,`#ff7f45`,`#ff9a66`,.5,1.05,1.5,1,.1,`#a8718a`)],[3,a(`#37619f`,`#d9a68c`,`#ffa04e`,`#ffa765`,2.6,1.2,.95,.86,0,`#ffb992`)],[12,a(`#1d4474`,`#5f7f9f`,`#ffd9a0`,`#ffdcae`,3.4,.95,1.4,.74,0,`#8d9db2`)],[40,a(`#1a4680`,`#5d86ac`,`#fff0d8`,`#fff0dc`,4,1.05,1.3,.7,0,`#a3b4c8`)]],s=e=>{let t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)};function c(e,t=i){let r=l(e),a=s((t.cloud-.45)/.5),o=Math.max(t.rain,t.snow*.5),c=Math.max(a*.85,t.fog);if(!a&&!t.fog)return r;let u=s((.15-e)/.35),d=.6*a+1.1*t.fog+.6*t.snow,f=r.cloud.r*.3+r.cloud.g*.5+r.cloud.b*.2,p=r.cloud.clone().lerp(new n(f*.94,f,f*1.1),c*.8).multiplyScalar(1-.35*o-(t.thunder?.15:0)).add(new n(.04,.041,.055).multiplyScalar(u*d));return{...r,zenith:r.zenith.clone().lerp(p.clone().multiplyScalar(.7),c),horizon:r.horizon.clone().lerp(p.clone().multiplyScalar(.95),c*.8),cloud:p.clone().multiplyScalar(1+.25*t.snow),glow:r.glow.clone().multiplyScalar(1-.9*c),light:r.light.clone().lerp(new n(`#dfe6f0`).multiply(r.light),c*.5),sun:r.sun*(1-.72*c),fill:r.fill*(1+.25*c),stars:r.stars*(1-c),exposure:r.exposure*(1-.16*t.snow*(1-u))}}function l(e){let t=Math.asin(Math.max(-1,Math.min(1,e)))*180/Math.PI,n=o.findIndex(([e])=>e>t);if(n===0)return o[0][1];if(n<0)return o[o.length-1][1];let[r,i]=o[n-1],[a,s]=o[n],c=(t-r)/(a-r),l=e=>i[e]+(s[e]-i[e])*c,u=e=>i[e].clone().lerp(s[e],c);return{zenith:u(`zenith`),horizon:u(`horizon`),glow:u(`glow`),light:u(`light`),cloud:u(`cloud`),sun:l(`sun`),fill:l(`fill`),lamps:l(`lamps`),exposure:l(`exposure`),stars:l(`stars`)}}var u={uZenith:{value:new n},uHorizon:{value:new n},uGlow:{value:new n},uCloud:{value:new n},uSun:{value:new t(0,1,0)},uStars:{value:0},uTime:{value:0},uLamps:{value:1},uNight:{value:1},uFloors:{value:[1,1,1,1,1,1]},uWave:{value:-50},uCover:{value:.28},uWhite:{value:0},uWet:{value:0},uFalling:{value:0},uFlash:{value:0},uBolt:{value:new r},uHaze:{value:new r(1e4,0)},uAgents:{value:Array.from({length:10},()=>new e(0,-99,0,0))},uHues:{value:Array.from({length:10},()=>new n)}},d=`
uniform vec3 uZenith; uniform vec3 uHorizon; uniform vec3 uGlow; uniform vec3 uCloud; uniform vec3 uSun; uniform float uStars; uniform float uTime;
uniform float uCover; uniform float uWhite; uniform float uWet; uniform float uFlash; uniform vec2 uBolt; uniform vec2 uHaze;
float hash21(vec2 p) { p = fract(p * vec2(234.34, 435.345)); p += dot(p, p + 34.23); return fract(p.x * p.y); }
float noise2(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash21(i), hash21(i + vec2(1, 0)), f.x), mix(hash21(i + vec2(0, 1)), hash21(i + vec2(1, 1)), f.x), f.y); }
float fbm2(vec2 p) { float a = 0.5, s = 0.0; for (int i = 0; i < 4; i++) { s += a * noise2(p); p = p * 2.03 + 17.1; a *= 0.5; } return s; }
// How much of a thing is left at some distance: its own share of clear air, and what the weather takes.
float through(float far, float from, float thick) { return exp(-max(far - from, 0.0) * thick - max(far - uHaze.x, 0.0) * uHaze.y); }
vec3 skyPlain(vec3 d) {
  float y = max(d.y, 0.0), s = max(dot(d, normalize(uSun)), 0.0);
  vec3 c = mix(uHorizon, uZenith, pow(smoothstep(0.0, 0.8, y), 0.55));
  float low = exp(-y * 4.5);
  return c + uGlow * (pow(s, 5.0) * 0.42 * low + pow(s, 90.0) * 0.5 * step(-0.06, uSun.y));
}
vec3 sky(vec3 d) {
  vec3 c = skyPlain(d);
  float s = max(dot(d, normalize(uSun)), 0.0);
  c += uGlow * smoothstep(0.99965, 0.9999, s) * 14.0 * step(-0.03, uSun.y);
  if (d.y > 0.01) {
    vec2 p = d.xz / (d.y + 0.16);
    float f = fbm2(p * 1.1 + vec2(uTime * 0.0045, 0.0)), g = fbm2(p * 2.6 - vec2(uTime * 0.006, 3.0));
    float edge = mix(0.6, 0.1, uCover); float cover = smoothstep(edge, edge + 0.36, f + g * 0.22) * smoothstep(0.01, 0.2, d.y);
    float closed = smoothstep(0.5, 1.0, uCover);
    c = mix(c, uCloud * (0.72 + 0.5 * pow(s, 3.0)) * mix(1.0, 0.45 + 1.15 * smoothstep(0.25, 0.8, g * 0.6 + f * 0.5), closed), cover * mix(0.62, 0.92, closed));
    if (uFlash > 0.004) {
      float a = atan(d.x, -d.z), near = exp(-abs(a - uBolt.x) * 1.6), path = abs(a - uBolt.x - (noise2(vec2(d.y * 16.0, uBolt.y)) - 0.5) * 0.16 - (noise2(vec2(d.y * 70.0, uBolt.y + 5.0)) - 0.5) * 0.03);
      c += vec3(0.5, 0.6, 0.95) * uFlash * (0.15 + near * (0.4 + g) * cover);
      c += vec3(0.8, 0.88, 1.0) * uFlash * uFlash * (smoothstep(0.0035, 0.0012, path) * 7.0 + exp(-path * 60.0) * 0.5) * smoothstep(0.42, 0.34, d.y);
    }
    if (uStars > 0.01) {
      vec2 q = d.xz / (1.0 + d.y) * 420.0; vec2 cell = floor(q); float r = hash21(cell);
      float star = step(0.984, r) * smoothstep(0.42, 0.1, length(fract(q) - 0.5 - (vec2(hash21(cell + 3.1), hash21(cell + 7.7)) - 0.5) * 0.5));
      c += vec3(0.8, 0.88, 1.0) * star * uStars * (0.35 + 0.65 * fract(r * 91.7)) * (0.8 + 0.2 * sin(uTime * 1.7 + r * 900.0)) * (1.0 - cover) * smoothstep(0.04, 0.3, d.y);
    }
  }
  return c;
}`;export{u as n,c as r,d as t};