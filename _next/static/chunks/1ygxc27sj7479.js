(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,5157,a=>{"use strict";var b=a.i(43476),c=a.i(71645);let d=["#1e3fd8","#f6f8ff","#a5d8ff","#38bdf8"],e=" =+xX0S8#@",f='"IBM Plex Mono", ui-monospace, SFMono-Regular, Menlo, Consolas, monospace',g={horizon:0,pinch:1,rise:2,eclipse:3},h={none:0,wave:1,burst:2},i=`#version 300 es
out vec2 vUv;
void main() {
  vec2 p = vec2(float((gl_VertexID << 1) & 2), float(gl_VertexID & 2));
  vUv = p;
  gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0);
}`,j=`
float hash12(vec2 p) {
  vec3 q = fract(vec3(p.xyx) * 0.1031);
  q += dot(q, q.yzx + 33.33);
  return fract((q.x + q.y) * q.z);
}
`,k=`#version 300 es
precision highp float;
precision highp int;
uniform float uAspect;
uniform float uTime;
uniform int uShape;
uniform vec3 uRamp[8];
uniform int uCount;
uniform float uScale;
uniform float uSoftness;
uniform float uFlow;
uniform vec2 uSeed;
uniform vec4 uTrail[24];
uniform float uRadius;
uniform vec4 uClicks[4];
uniform int uClickEffect;
uniform float uIntro;
uniform float uFrame;
in vec2 vUv;
layout(location = 0) out vec4 outColor;
layout(location = 1) out vec4 outAux;
${j}
vec2 hash22(vec2 p) {
  vec3 q = fract(vec3(p.xyx) * vec3(0.1031, 0.103, 0.0973));
  q += dot(q, q.yzx + 33.33);
  return fract((q.xx + q.yz) * q.zy) * 2.0 - 1.0;
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
  float a = dot(hash22(i), f);
  float b = dot(hash22(i + vec2(1.0, 0.0)), f - vec2(1.0, 0.0));
  float c = dot(hash22(i + vec2(0.0, 1.0)), f - vec2(0.0, 1.0));
  float d = dot(hash22(i + vec2(1.0, 1.0)), f - vec2(1.0, 1.0));
  return 0.5 + 0.5 * mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}

vec3 labToRgb(vec3 lab) {
  float l = lab.x + 0.3963377774 * lab.y + 0.2158037573 * lab.z;
  float m = lab.x - 0.1055613458 * lab.y - 0.0638541728 * lab.z;
  float s = lab.x - 0.0894841775 * lab.y - 1.2914855480 * lab.z;
  l = l * l * l;
  m = m * m * m;
  s = s * s * s;
  return vec3(
    4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
    -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
    -0.0041960863 * l - 0.7034186147 * m + 1.7076147010 * s
  );
}

vec3 encode(vec3 c) {
  c = clamp(c, 0.0, 1.0);
  return mix(c * 12.92, 1.055 * pow(c, vec3(1.0 / 2.4)) - 0.055, step(0.0031308, c));
}

vec3 horizon(vec2 p, float time, out float order) {
  float span = 0.5 * max(uAspect, 1.0);
  float x = p.x / span;
  float arch = -0.17 - 0.2 * x * x + 0.02 * sin(time * 0.6);
  float soft = mix(0.05, 0.22, uSoftness);
  float edge = p.y - arch;
  float rim = 0.38 * smoothstep(-soft, 0.42, edge);
  vec2 sun = vec2(0.08 * sin(time * 0.31) * span, 0.58);
  float spread = length((p - sun) / vec2(0.95 * span, 0.75));
  float sky = mix(0.55, 1.0, smoothstep(0.2, 0.95, spread));
  order = clamp(edge * 1.3, 0.0, 1.0);
  return vec3(rim, sky, smoothstep(0.18, 0.62, edge));
}

vec3 pinch(vec2 p, float time, out float order) {
  float span = 0.5 * max(uAspect, 0.75);
  float x = p.x / span;
  float sway = 0.02 * sin(x * 1.7 + time * 0.55);
  float breathe = 1.0 + 0.06 * sin(time * 0.8);
  float width = (0.13 + 0.22 * x * x) * breathe * mix(0.85, 1.2, uSoftness);
  float y = abs(p.y - sway) / width;
  float t = exp(-pow(y, 2.2)) * (0.42 + 0.58 * exp(-x * x * 1.8));
  order = clamp(abs(p.y - sway) * 2.4 + abs(x) * 0.3, 0.0, 1.0);
  return vec3(t, t, 0.0);
}

vec3 rise(vec2 p, float time, out float order) {
  float wide = max(uAspect, 0.9);
  vec2 center = vec2(0.05 * sin(time * 0.45) * wide, -0.7);
  vec2 radius = vec2(0.82 * wide, 0.64 * (1.0 + 0.04 * sin(time * 0.8)));
  float d = length((p - center) / radius);
  float soft = mix(0.6, 1.15, uSoftness);
  float t = clamp(pow(clamp(1.0 - d, 0.0, 1.0), soft) * 1.35, 0.0, 1.0);
  order = clamp((d - 0.2) * 1.3, 0.0, 1.0);
  return vec3(t, t, 0.0);
}

vec3 eclipse(vec2 p, float time, out float order) {
  float fit = min(1.0, uAspect * 1.25);
  float r = 0.23 * fit * (1.0 + 0.015 * sin(time * 0.9));
  float angle = atan(p.y, p.x);
  float rays = noise(vec2(cos(angle), sin(angle)) * 2.2 + time * 0.08) * 0.8 + 0.6;
  float d = length(p) - r;
  float reach = mix(0.07, 0.15, uSoftness) * rays * fit;
  float t = smoothstep(-0.006, 0.006 + 0.02 * uSoftness, d) * exp(-max(d, 0.0) / reach);
  order = clamp(d * 2.0, 0.0, 1.0);
  return vec3(t, t, 0.0);
}

vec4 tone(float t) {
  float x = smoothstep(0.3, 1.0, t) * float(uCount - 1);
  int index = int(floor(x));
  return vec4(mix(uRamp[index], uRamp[min(index + 1, uCount - 1)], fract(x)), smoothstep(0.0, 0.38, t));
}

void main() {
  vec2 p = (vUv - 0.5) * vec2(uAspect, 1.0);
  float time = uTime;
  vec2 q = p / uScale;
  vec2 warp = vec2(
    noise(q * 1.6 + uSeed + vec2(0.0, time * 0.3)),
    noise(q * 1.6 + uSeed.yx + vec2(4.3, -time * 0.24))
  ) - 0.5;
  q += warp * uFlow * (uShape == 3 ? 0.04 : 0.18);
  float order = 0.0;
  vec3 shape;
  if (uShape == 0) shape = horizon(q, time, order);
  else if (uShape == 1) shape = pinch(q, time, order);
  else if (uShape == 2) shape = rise(q, time, order);
  else shape = eclipse(q, time, order);

  float reveal = clamp((uIntro * 1.45 - order) / 0.45, 0.0, 1.0);
  reveal = reveal * reveal * (3.0 - 2.0 * reveal);

  float scramble = 0.0;
  for (int i = 0; i < 24; i++) {
    vec4 point = uTrail[i];
    if (point.z <= 0.0) continue;
    vec2 d = p - point.xy;
    scramble = max(scramble, point.z * exp(-dot(d, d) / (uRadius * uRadius)));
  }
  for (int i = 0; i < 4; i++) {
    vec4 c = uClicks[i];
    if (c.w <= 0.0) continue;
    float d = length(p - c.xy);
    if (uClickEffect == 1) {
      scramble = max(scramble, exp(-pow((d - c.z * 0.75) / 0.06, 2.0)) * c.w);
    } else if (uClickEffect == 2) {
      float size = 0.08 + 0.22 * (1.0 - exp(-c.z * 5.0));
      scramble = max(scramble, (1.0 - smoothstep(size * 0.6, size, d)) * c.w);
    }
  }
  vec2 t = clamp(shape.xy * mix(0.7, 1.0, reveal), 0.0, 1.0);
  vec4 mixed = mix(tone(t.x), tone(t.y), shape.z);
  vec3 color = encode(labToRgb(mixed.rgb));
  float alpha = mixed.a * reveal;
  float dither = (hash12(gl_FragCoord.xy + uFrame * 13.7) - 0.5) / 255.0;
  outColor = clamp(vec4(color * alpha + dither, alpha + dither), 0.0, 1.0);
  outAux = vec4(reveal, scramble, 0.0, 1.0);
}`,l=`
uniform sampler2D uField;
uniform sampler2D uAux;
uniform sampler2D uAtlas;
uniform vec2 uResolution;
uniform vec2 uCell;
uniform vec2 uOffset;
uniform vec2 uAtlasGrid;
uniform float uCount;
uniform float uDensity;
uniform float uOpacity;
uniform float uFlicker;
uniform float uDepth;
uniform float uGlyphTime;
uniform float uSeedValue;
uniform float uLight;
${j}
float sampleGlyph(float index, vec2 local, vec2 coord, float soft) {
  float column = mod(index, uAtlasGrid.x);
  float row = floor(index / uAtlasGrid.x);
  vec2 atlasUv = vec2((column + local.x) / uAtlasGrid.x, (row + 1.0 - local.y) / uAtlasGrid.y);
  vec2 continuous = coord / uAtlasGrid;
  float scale = exp2(soft);
  return textureGrad(uAtlas, atlasUv, dFdx(continuous) * scale, dFdy(continuous) * scale).a;
}

vec4 glyphAt(vec2 px) {
  vec2 coord = (px - uOffset) / uCell;
  vec2 cell = floor(coord);
  vec2 local = coord - cell;
  vec2 uv = clamp(((cell + 0.5) * uCell + uOffset) / uResolution, vec2(0.0), vec2(1.0));
  vec4 field = texture(uField, uv);
  vec4 aux = texture(uAux, uv);
  vec3 visible = uLight > 0.5 ? field.rgb + (1.0 - field.a) : field.rgb;
  float luma = dot(visible, vec3(0.2126, 0.7152, 0.0722));
  float value = uLight > 0.5 ? clamp((1.0 - luma) * 1.5, 0.0, 1.0) : luma;
  float pick = hash12(cell + uSeedValue * 7.31);
  float level = hash12(cell * 1.73 + 4.1 + uSeedValue);
  float tick = floor(uGlyphTime * 9.0 + level * 9.0);
  float wobble = (hash12(cell * 2.31 + tick * 17.7) - 0.5) * uFlicker * 0.4 + (level - 0.5) * 0.1;
  float tone = clamp(pow(value, 0.75) + wobble, 0.0, 1.0);
  float index = floor(tone * (uCount - 1.0) + 0.5);
  float decode = max(aux.g, 1.0 - aux.r);
  if (decode > 0.02) {
    float frame = floor(uGlyphTime * 20.0);
    if (hash12(cell * 3.7 + frame * 5.3) < decode * 1.25) index = 1.0 + floor(hash12(cell + frame * 1.37) * (uCount - 1.0));
  }
  float present = step(pick, uDensity * mix(1.0, 0.3 + tone * 1.1, 0.55));
  float cutoff = smoothstep(0.03, 0.1, value);
  float focus = step(hash12(cell * 0.71 + 9.2 + uSeedValue), uDepth);
  float coverage = sampleGlyph(index, local, coord, focus * 1.2);
  float alpha = uOpacity * present * cutoff * coverage * mix(1.0, 0.35 + 0.65 * level, 0.55) * (1.0 - focus * 0.5);
  if (uLight < 0.5) {
    vec3 light = field.rgb * 0.55 + vec3(0.03) * field.a;
    return vec4(light * alpha, 0.6 * field.a * alpha);
  }
  vec3 ink = visible * 0.8;
  return vec4(ink * alpha, alpha);
}
`,m=`#version 300 es
precision highp float;
uniform float uDownscale;
in vec2 vUv;
out vec4 outColor;
${l}
void main() {
  outColor = glyphAt(gl_FragCoord.xy * uDownscale);
}`,n=`#version 300 es
precision highp float;
uniform sampler2D uSource;
uniform vec2 uStep;
in vec2 vUv;
out vec4 outColor;
void main() {
  vec4 sum = texture(uSource, vUv) * 0.2270270270;
  sum += texture(uSource, vUv + uStep * 1.3846153846) * 0.3162162162;
  sum += texture(uSource, vUv - uStep * 1.3846153846) * 0.3162162162;
  sum += texture(uSource, vUv + uStep * 3.2307692308) * 0.0702702703;
  sum += texture(uSource, vUv - uStep * 3.2307692308) * 0.0702702703;
  outColor = sum;
}`,o=`#version 300 es
precision highp float;
uniform sampler2D uHalo;
uniform float uGlow;
uniform float uGradient;
uniform float uGrain;
uniform float uFrame;
in vec2 vUv;
out vec4 outColor;
${l}
void main() {
  vec4 base = texture(uField, vUv) * uGradient;
  vec4 glyph = glyphAt(gl_FragCoord.xy);
  vec4 halo = texture(uHalo, vUv) * uGlow;
  vec4 color;
  if (uLight < 0.5) {
    color = base + glyph + halo;
  } else {
    color = glyph + base * (1.0 - glyph.a);
    color += halo * 0.6 * (1.0 - color.a);
  }
  float grain = (hash12(gl_FragCoord.xy + uFrame * vec2(17.0, 59.0)) + hash12(gl_FragCoord.xy * 1.31 + uFrame * 7.0) - 1.0) * uGrain;
  float body = clamp(color.a, 0.0, 1.0);
  color.rgb += grain * (0.25 + body) * 0.5;
  color.a = clamp(color.a, 0.0, 1.0);
  color.rgb = clamp(color.rgb, 0.0, color.a);
  outColor = color;
}`,p=(a,b,c)=>Math.min(c,Math.max(b,a)),q=a=>a<=.04045?a/12.92:((a+.055)/1.055)**2.4,r=(a,b,c)=>{let d=a.createShader(b);return d?(a.shaderSource(d,c),a.compileShader(d),d):null},s=(a,b)=>{let c=r(a,a.VERTEX_SHADER,i),d=r(a,a.FRAGMENT_SHADER,b),e=a.createProgram();return c&&d&&e?(a.attachShader(e,c),a.attachShader(e,d),a.linkProgram(e),a.deleteShader(c),a.deleteShader(d),{program:e,uniforms:{}}):null},t=(a,b)=>{if(!a.getProgramParameter(b.program,a.LINK_STATUS))return!1;let c=a.getProgramParameter(b.program,a.ACTIVE_UNIFORMS);for(let d=0;d<c;d++){let c=a.getActiveUniform(b.program,d);if(!c)continue;let e=c.name.replace(/\[0\]$/,"");b.uniforms[e]=a.getUniformLocation(b.program,e)}return!0},u=(a,b)=>({textures:Array.from({length:b},()=>{let b=a.createTexture();return a.bindTexture(a.TEXTURE_2D,b),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MIN_FILTER,a.LINEAR),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MAG_FILTER,a.LINEAR),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_S,a.CLAMP_TO_EDGE),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_T,a.CLAMP_TO_EDGE),b}),framebuffer:a.createFramebuffer(),width:0,height:0}),v=(a,b,c,d)=>{(b.width!==c||b.height!==d)&&(b.width=c,b.height=d,a.bindFramebuffer(a.FRAMEBUFFER,b.framebuffer),b.textures.forEach((b,e)=>{a.bindTexture(a.TEXTURE_2D,b),a.texImage2D(a.TEXTURE_2D,0,a.RGBA8,c,d,0,a.RGBA,a.UNSIGNED_BYTE,null),a.framebufferTexture2D(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0+e,a.TEXTURE_2D,b,0)}),a.bindFramebuffer(a.FRAMEBUFFER,null))},w=(a,b,c)=>{let d=[...new Set([...b].filter(a=>"\n"!==a&&"\r"!==a))];d.length||d.push(" ");let e=`300 78px ${c}`,f=Math.min(16,d.length),g=Math.ceil(d.length/f),h=document.createElement("canvas");h.width=60*f,h.height=100*g;let i=h.getContext("2d");i&&(i.font=e,i.textAlign="center",i.textBaseline="middle",i.fillStyle="#fff",d.forEach((a,b)=>{let c=Math.floor(b/f);i.fillText(a,b%f*60+30,100*c+50+3)}));let j=a.createTexture();return a.bindTexture(a.TEXTURE_2D,j),a.pixelStorei(a.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),a.texImage2D(a.TEXTURE_2D,0,a.RGBA8,a.RGBA,a.UNSIGNED_BYTE,h),a.generateMipmap(a.TEXTURE_2D),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MIN_FILTER,a.LINEAR_MIPMAP_LINEAR),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MAG_FILTER,a.LINEAR),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_S,a.CLAMP_TO_EDGE),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_T,a.CLAMP_TO_EDGE),{texture:j,count:d.length,grid:[f,g]}};a.s(["default",0,({colors:a=d,shape:i="horizon",characters:j=e,cellSize:l=18,density:r=.8,glyphOpacity:x=.85,glow:y=.2,depthOfField:z=0,flicker:A=.2,softness:B=.5,scale:C=1,flow:D=.5,speed:E=1,gradientOpacity:F=.9,grain:G=.08,variation:H=0,mouseInteraction:I=!0,scrambleRadius:J=.1,clickEffect:K="wave",intro:L=!0,lightMode:M=!1,fontFamily:N=f,dpr:O,className:P="",style:Q,...R})=>{let S=(0,c.useRef)(null),T=(0,c.useRef)(null),U=(0,c.useRef)(null),V=(Array.isArray(a)&&a.length?a:d).slice(0,8),W={colors:V.length>1?V:[V[0],V[0]],shape:g[i]??0,characters:j||e,cellSize:p(l,6,64),density:p(r,0,1),glyphOpacity:p(x,0,1),glow:p(y,0,2),depthOfField:p(z,0,1),flicker:p(A,0,1),softness:p(B,0,1),scale:p(C,.4,2.5),flow:p(D,0,2),speed:Math.max(0,E),gradientOpacity:p(F,0,1),grain:p(G,0,.4),variation:Math.max(0,H),mouseInteraction:I,scrambleRadius:p(J,.02,.4),clickEffect:h[K]??1,intro:L,lightMode:M,fontFamily:N||f,dpr:O},X=(0,c.useRef)(W);return(0,c.useEffect)(()=>{X.current=W,U.current?.()}),(0,c.useEffect)(()=>{let a=S.current,b=T.current,c=b?.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!1,depth:!1,stencil:!1});if(!a||!b||!c)return;let d=c.getExtension("KHR_parallel_shader_compile"),e=s(c,k),f=s(c,m),g=s(c,n),h=s(c,o);if(!e||!f||!g||!h)return;let i=[e,f,g,h];if(!d&&!i.every(a=>t(c,a)))return void i.forEach(a=>c.deleteProgram(a.program));let j=c.createVertexArray(),l=u(c,2),r=u(c,1),x=u(c,1),y=document.createElement("canvas").getContext("2d",{willReadFrequently:!0}),z=new Map,A=window.matchMedia?.("(prefers-reduced-motion: reduce)").matches??!1,B={width:1,height:1,ratio:1},C=new Float32Array(24),D=new Float32Array(16),E=[],F=new Float32Array(96),G=[],H={x:0,y:0,inside:!1},I=null,J="",K="",L=0,M=0,N=X.current.intro&&!A?0:1,O=0,P=0,Q=0,R=0,V=!0,W=!1,Y=!d,Z=()=>!d||i.every(a=>c.getProgramParameter(a.program,d.COMPLETION_STATUS_KHR)),$=()=>{if(!c.isContextLost()){if(!Y&&!Z())return void requestAnimationFrame($);i.forEach(a=>c.deleteProgram(a.program))}},_=(a,b,d)=>{if(!I)return;let e=X.current,f=a.uniforms,g=e.cellSize*B.ratio,h=.6*g;c.activeTexture(c.TEXTURE0),c.bindTexture(c.TEXTURE_2D,l.textures[0]),c.uniform1i(f.uField,0),c.activeTexture(c.TEXTURE1),c.bindTexture(c.TEXTURE_2D,l.textures[1]),c.uniform1i(f.uAux,1),c.activeTexture(c.TEXTURE2),c.bindTexture(c.TEXTURE_2D,I.texture),c.uniform1i(f.uAtlas,2),c.uniform2f(f.uResolution,b,d),c.uniform2f(f.uCell,h,g),c.uniform2f(f.uOffset,(b-Math.ceil(b/h)*h)/2,(d-Math.ceil(d/g)*g)/2),c.uniform2f(f.uAtlasGrid,I.grid[0],I.grid[1]),c.uniform1f(f.uCount,I.count),c.uniform1f(f.uDensity,e.density),c.uniform1f(f.uOpacity,e.glyphOpacity),c.uniform1f(f.uFlicker,A?0:e.flicker),c.uniform1f(f.uDepth,e.depthOfField),c.uniform1f(f.uGlyphTime,M),c.uniform1f(f.uSeedValue,e.variation),c.uniform1f(f.uLight,+!!e.lightMode)},aa=()=>{let a,d,i,k;if(!Y)return;let m=X.current,n=B.width/B.height;a=X.current,(d=`${a.fontFamily}|${a.characters}`)===J&&I||(J=d,I&&c.deleteTexture(I.texture),I=w(c,a.characters,a.fontFamily),document.fonts?.load?.(`300 64px ${a.fontFamily}`,a.characters).then(()=>{W||J!==d||(I&&c.deleteTexture(I.texture),I=w(c,a.characters,a.fontFamily),aa())},()=>{})),(k=(i=X.current).colors.join(","))!==K&&(K=k,i.colors.forEach((a,b)=>C.set((([a,b,c])=>{let d=q(a),e=q(b),f=q(c),g=Math.cbrt(.4122214708*d+.5363325363*e+.0514459929*f),h=Math.cbrt(.2119034982*d+.6806995451*e+.1073969566*f),i=Math.cbrt(.0883024619*d+.2817188376*e+.6299787005*f);return[.2104542553*g+.793617785*h-.0040720468*i,1.9779984951*g-2.428592205*h+.4505937099*i,.0259040371*g+.7827717662*h-.808675766*i]})((a=>{let b=String(a),c=z.get(b);if(c)return c;let d=[0,0,0];if(y){y.clearRect(0,0,1,1),y.fillStyle="#000000",y.fillStyle=b,y.fillRect(0,0,1,1);let[a,c,e]=y.getImageData(0,0,1,1).data;d=[a/255,c/255,e/255]}return z.set(b,d),d})(a)),3*b))),c.bindVertexArray(j),c.disable(c.BLEND),c.bindFramebuffer(c.FRAMEBUFFER,l.framebuffer),c.drawBuffers([c.COLOR_ATTACHMENT0,c.COLOR_ATTACHMENT1]),c.viewport(0,0,l.width,l.height),c.useProgram(e.program);let o=e.uniforms;c.uniform1f(o.uAspect,n),c.uniform1f(o.uTime,L),c.uniform1i(o.uShape,m.shape),c.uniform3fv(o.uRamp,C),c.uniform1i(o.uCount,m.colors.length),c.uniform1f(o.uScale,m.scale),c.uniform1f(o.uSoftness,m.softness),c.uniform1f(o.uFlow,m.flow),c.uniform2f(o.uSeed,3.17*m.variation,1.91*m.variation),c.uniform4fv(o.uTrail,F),c.uniform1f(o.uRadius,m.scrambleRadius),c.uniform4fv(o.uClicks,D),c.uniform1i(o.uClickEffect,m.clickEffect),c.uniform1f(o.uIntro,N),c.uniform1f(o.uFrame,O),c.drawArrays(c.TRIANGLES,0,3);let p=m.glow>.001;p&&(c.bindFramebuffer(c.FRAMEBUFFER,r.framebuffer),c.drawBuffers([c.COLOR_ATTACHMENT0]),c.viewport(0,0,r.width,r.height),c.useProgram(f.program),_(f,b.width,b.height),c.uniform1f(f.uniforms.uDownscale,b.width/r.width),c.drawArrays(c.TRIANGLES,0,3),c.useProgram(g.program),c.activeTexture(c.TEXTURE0),c.uniform1i(g.uniforms.uSource,0),c.bindFramebuffer(c.FRAMEBUFFER,x.framebuffer),c.bindTexture(c.TEXTURE_2D,r.textures[0]),c.uniform2f(g.uniforms.uStep,1/r.width,0),c.drawArrays(c.TRIANGLES,0,3),c.bindFramebuffer(c.FRAMEBUFFER,r.framebuffer),c.bindTexture(c.TEXTURE_2D,x.textures[0]),c.uniform2f(g.uniforms.uStep,0,1/r.height),c.drawArrays(c.TRIANGLES,0,3)),c.bindFramebuffer(c.FRAMEBUFFER,null),c.viewport(0,0,b.width,b.height),c.useProgram(h.program),_(h,b.width,b.height);let s=h.uniforms;c.activeTexture(c.TEXTURE3),c.bindTexture(c.TEXTURE_2D,r.textures[0]),c.uniform1i(s.uHalo,3),c.uniform1f(s.uGlow,p?m.glow:0),c.uniform1f(s.uGradient,m.gradientOpacity),c.uniform1f(s.uGrain,m.grain),c.uniform1f(s.uFrame,O),c.drawArrays(c.TRIANGLES,0,3)},ab=()=>{let d=X.current;B.width=Math.max(1,a.clientWidth),B.height=Math.max(1,a.clientHeight),B.ratio=Math.min(d.dpr||window.devicePixelRatio||1,2),b.width=Math.max(1,Math.round(B.width*B.ratio)),b.height=Math.max(1,Math.round(B.height*B.ratio)),v(c,l,Math.max(1,Math.round(b.width/2)),Math.max(1,Math.round(b.height/2)));let e=Math.max(1,Math.round(b.width/4)),f=Math.max(1,Math.round(b.height/4));v(c,r,e,f),v(c,x,e,f),aa(),ad()},ac=a=>{if(Q=0,W||!V||document.hidden)return;if(!Y){if(!c.isContextLost()&&!Z()){Q=requestAnimationFrame(ac);return}if(!i.every(a=>t(c,a)))return void ak();Y=!0}let b=X.current,d=R?p((a-R)/1e3,.001,.05):1/60;R=a,A||(L+=d*b.speed*.5,M+=d*Math.max(b.speed,.15)),N<1&&(N=Math.min(1,N+d/2.4)),P+=d,!A&&P>1/24&&(P=0,O=(O+1)%97),(a=>{for(G.forEach(b=>{b.age+=a});G.length&&G[G.length-1].age>.7;)G.pop();for(let a=0;a<24;a++){let b=G[a];if(!b){F[4*a+2]=0;continue}let c=1-b.age/.7;F.set([b.x,b.y,c*c,0],4*a)}for(E.forEach(b=>{b.age+=a});E.length&&E[E.length-1].age>1.2;)E.pop();for(let a=0;a<4;a++){let b=E[a];if(!b){D[4*a+3]=0;continue}let c=b.age/1.2,d=Math.min(1,b.age/.08)*(1-c)*(1-c);D.set([b.x,b.y,b.age,d],4*a)}})(d),aa(),!A||N<1||E.length>0||G.length>0?Q=requestAnimationFrame(ac):R=0};function ad(){Q||W||!V||document.hidden||(Q=requestAnimationFrame(ac))}let ae=b=>{let c=a.getBoundingClientRect(),d=(b.clientX-c.left)/Math.max(1,c.width),e=1-(b.clientY-c.top)/Math.max(1,c.height),f=c.width/Math.max(1,c.height);H.inside=d>=0&&d<=1&&e>=0&&e<=1,H.x=(d-.5)*f,H.y=e-.5},af=a=>{ae(a);let b=X.current;if(!H.inside||!b.mouseInteraction||A)return;let c=G[0],d=c?Math.hypot(H.x-c.x,H.y-c.y):1/0;if(!(d<.015)){if(c&&c.age<.1){let a=Math.min(6,Math.floor(d/.03));for(let b=1;b<=a;b++){let d=b/(a+1);G.unshift({x:c.x+(H.x-c.x)*d,y:c.y+(H.y-c.y)*d,age:0})}}G.unshift({x:H.x,y:H.y,age:0}),G.length=Math.min(G.length,24),ad()}},ag=a=>{ae(a);let b=X.current;H.inside&&b.clickEffect&&!A&&(E.unshift({x:H.x,y:H.y,age:0}),E.length>4&&E.pop(),ad())},ah=()=>{R=0,ad()},ai=new ResizeObserver(ab);ai.observe(a);let aj=new IntersectionObserver(a=>{(V=a.some(a=>a.isIntersecting))&&(R=0,ad())});aj.observe(a),window.addEventListener("pointermove",af,{passive:!0}),window.addEventListener("pointerdown",ag,{passive:!0}),document.addEventListener("visibilitychange",ah),ab(),U.current=ad;let ak=()=>{W||(W=!0,cancelAnimationFrame(Q),U.current=null,ai.disconnect(),aj.disconnect(),window.removeEventListener("pointermove",af),window.removeEventListener("pointerdown",ag),document.removeEventListener("visibilitychange",ah),[l,r,x].forEach(a=>{a.textures.forEach(a=>c.deleteTexture(a)),c.deleteFramebuffer(a.framebuffer)}),I&&c.deleteTexture(I.texture),c.deleteVertexArray(j),b.isConnected?$():(i.forEach(a=>c.deleteProgram(a.program)),c.getExtension("WEBGL_lose_context")?.loseContext()))};return ak},[]),(0,b.jsx)("div",{ref:S,className:`gradient-ascii-container${P?` ${P}`:""}`,style:Q,...R,children:(0,b.jsx)("canvas",{ref:T,className:"gradient-ascii-canvas","aria-hidden":"true"})})}])},54167,function(a){a.n(a.i(5157))}]);