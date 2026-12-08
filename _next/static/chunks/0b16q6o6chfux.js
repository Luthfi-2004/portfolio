(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,11646,a=>{"use strict";var b=a.i(43476),c=a.i(71645);let d=c.useLayoutEffect,e={dark:{"--gn-frame":"rgba(12, 12, 14, 0.74)","--gn-frame-edge":"rgba(255, 255, 255, 0.12)","--gn-frame-highlight":"rgba(255, 255, 255, 0.16)","--gn-frame-shadow":"0 20px 40px -20px rgba(0, 0, 0, 0.85), 0 6px 16px -8px rgba(0, 0, 0, 0.6)","--gn-ink":"#ffffff","--gn-muted":"#a1a1aa"},light:{"--gn-frame":"rgba(240, 240, 242, 0.85)","--gn-frame-edge":"rgba(5, 5, 5, 0.1)","--gn-frame-highlight":"rgba(255, 255, 255, 0.95)","--gn-frame-shadow":"0 20px 40px -22px rgba(5, 5, 5, 0.3), 0 6px 16px -10px rgba(5, 5, 5, 0.16)","--gn-ink":"#050505","--gn-muted":"#52525b"}},f={dark:{color:"#e4e4e7",hover:"rgba(255, 255, 255, 0.08)",shadow:.45},light:{color:"#050505",hover:"rgba(5, 5, 5, 0.06)",shadow:.2}},g={sm:"gooey-nav--sm",md:"gooey-nav--md",lg:"gooey-nav--lg"},h=[{label:"Projects",href:"#projects"},{label:"Experience",href:"#experience"},{label:"Certificates",href:"#certificates"},{label:"Gallery",href:"#gallery"},{label:"Contact",href:"#contact"}],i=`#version 300 es
in vec2 aPosition;
void main() {
  gl_Position = vec4(aPosition, 0.0, 1.0);
}
`,j=`#version 300 es
precision highp float;

uniform vec2 uSize;
uniform float uRatio;
uniform vec4 uPills[4];
uniform vec4 uHover;
uniform vec4 uDrops[32];
uniform vec2 uTails[32];
uniform vec3 uTints[32];
uniform int uCount;
uniform float uSmooth;
uniform vec3 uPill;
uniform vec4 uHoverColor;
uniform float uShadow;

out vec4 outColor;

float sdPill(vec2 p, vec4 box) {
  vec2 extent = max(box.zw, vec2(0.0));
  float r = min(extent.x, extent.y);
  vec2 q = abs(p - box.xy) - extent + r;
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
}

float sdCapsule(vec2 p, vec2 a, vec2 b, float r) {
  vec2 pa = p - a;
  vec2 ba = b - a;
  float h = clamp(dot(pa, ba) / max(dot(ba, ba), 0.0001), 0.0, 1.0);
  return length(pa - ba * h) - r;
}

vec4 blend(vec4 a, vec4 b, float k) {
  float h = clamp(0.5 + 0.5 * (b.w - a.w) / k, 0.0, 1.0);
  return vec4(mix(b.rgb, a.rgb, h), mix(b.w, a.w, h) - k * h * (1.0 - h));
}

vec4 field(vec2 p) {
  vec4 shape = vec4(uPill, 1e5);
  for (int i = 0; i < 4; i++) {
    vec4 pill = uPills[i];
    if (pill.z <= 0.0) continue;
    shape = blend(shape, vec4(uPill, sdPill(p, pill)), uSmooth);
  }
  for (int i = 0; i < 32; i++) {
    if (i >= uCount) break;
    vec4 drop = uDrops[i];
    if (drop.z <= 0.0) continue;
    float d = sdCapsule(p, drop.xy, drop.xy - uTails[i], drop.z);
    if (d > shape.w + uSmooth) continue;
    shape = blend(shape, vec4(uTints[i], d), uSmooth);
  }
  return shape;
}

void main() {
  vec2 p = vec2(gl_FragCoord.x, uSize.y * uRatio - gl_FragCoord.y) / uRatio;
  vec4 shape = field(p);
  float d = shape.w;
  float aa = max(fwidth(d), 0.35);
  float body = clamp(0.5 - d / aa, 0.0, 1.0);

  vec2 grad = vec2(dFdx(d), -dFdy(d));
  vec2 n = length(grad) > 0.0001 ? normalize(grad) : vec2(0.0, 1.0);
  float rim = (1.0 - smoothstep(0.0, 1.6, -d)) * max(0.0, -n.y) * 0.3;
  vec3 fill = mix(shape.rgb, vec3(1.0), rim) * (1.0 - 0.06 * max(0.0, n.y) * (1.0 - smoothstep(0.0, 6.0, -d)));

  float lifted = field(p - vec2(0.0, 3.0)).w;
  float shadow = (1.0 - smoothstep(-3.0, 9.0, lifted)) * uShadow * (1.0 - body);

  float hover = clamp(0.5 - sdPill(p, uHover) / aa, 0.0, 1.0) * uHoverColor.a;

  vec4 color = vec4(0.0, 0.0, 0.0, shadow);
  color = vec4(uHoverColor.rgb * hover, hover) + color * (1.0 - hover);
  color = vec4(fill * body, body) + color * (1.0 - body);
  outColor = color;
}
`,k=a=>{let b=/^#?([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(String(a).trim());if(b){let a=3===b[1].length?b[1].replace(/./g,a=>a+a):b[1];return[0,2,4].map(b=>parseInt(a.slice(b,b+2),16)/255).concat(1)}let c=/rgba?\(([^)]+)\)/i.exec(String(a));if(c){let a=c[1].split(",").map(a=>parseFloat(a));return[a[0]/255,a[1]/255,a[2]/255,a[3]??1]}return[1,1,1,1]},l=a=>Math.min(1,Math.max(0,a)),m=a=>{let b=l(a);return b<.5?4*b*b*b:1-(-2*b+2)**3/2},n=(a,b,c,d,e)=>{let f=1-e;return f*f*f*a+3*f*f*e*b+3*f*e*e*c+e*e*e*d},o=(a,b,c)=>{let d=a.createShader(b);return a.shaderSource(d,c),a.compileShader(d),d},p=["uSize","uRatio","uPills","uHover","uDrops","uTails","uTints","uCount","uSmooth","uPill","uHoverColor","uShadow"];a.s(["default",0,({items:a=h,initialActiveIndex:q=0,activeIndex:r,onChange:s,theme:t="dark",color:u="#ffffff",activeTextColor:v="#050505",colors:w=["#ffffff","#e4e4e7","#a1a1aa"],size:x="sm",frame:y=!0,animationTime:z=560,particleCount:A=12,timeVariance:B=240,spread:C=48,gooeyness:D=.48,wobble:E=.45,hoverEffect:F=!0,className:G="",style:H})=>{let[I,J]=(0,c.useState)(q),K=Math.min(Math.max(0,r??I),Math.max(0,a.length-1)),L=(0,c.useRef)(null),M=(0,c.useRef)(null),N=(0,c.useRef)(null),O=(0,c.useRef)(null),P=(0,c.useRef)(null),Q=(0,c.useRef)(null),R=(0,c.useRef)(K),S="light"===t?"light":"dark",T=u||f[S].color,U=k(T),V={animationTime:z,particleCount:A,timeVariance:B,spread:C,gooeyness:D,wobble:E,hoverEffect:F,pillRgb:U,tints:w.map(k),hoverRgb:k(f[S].hover),shadow:f[S].shadow},W=(0,c.useRef)(V);d(()=>{R.current=K,W.current=V}),d(()=>{let a=L.current,b=M.current,c=N.current,d=O.current,e=P.current;if(!a||!b||!c||!d||!e)return;let f=window.matchMedia("(prefers-reduced-motion: reduce)").matches,g=b.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!1}),h=g?(a=>{let b=a.createProgram();if(a.attachShader(b,o(a,a.VERTEX_SHADER,i)),a.attachShader(b,o(a,a.FRAGMENT_SHADER,j)),a.linkProgram(b),!a.getProgramParameter(b,a.LINK_STATUS))return a.deleteProgram(b),null;let c=Object.fromEntries(p.map(c=>[c,a.getUniformLocation(b,c)])),d=a.createBuffer();return a.bindBuffer(a.ARRAY_BUFFER,d),a.bufferData(a.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),a.STATIC_DRAW),{program:b,uniforms:c,buffer:d,position:a.getAttribLocation(b,"aPosition")}})(g):null;e.style.display=h?"none":"block",b.style.display=h?"block":"none";let k={width:0,height:0},q=[],r=-1,s=new Map,t=[],u={x:0,y:0,w:0,h:0,alpha:0,index:-1},v=new Float32Array(16),w=new Float32Array(128),x=new Float32Array(64),y=new Float32Array(96),z=0,A=0,B=!1,C=()=>{let d=a.getBoundingClientRect(),e=Math.min(window.devicePixelRatio||1,2);k.width=d.width,k.height=d.height;let f=d.width+144,g=d.height+144;Object.assign(b.style,{left:"-72px",top:"-72px",width:`${f}px`,height:`${g}px`});let h=Math.max(1,Math.round(f*e)),i=Math.max(1,Math.round(g*e));(b.width!==h||b.height!==i)&&(b.width=h,b.height=i),q=Array.from(c.children).map(a=>{let b=a.getBoundingClientRect();return{x:b.left-d.left,y:b.top-d.top,w:b.width,h:b.height}})},D=a=>(s.has(a)||s.set(a,{mass:0,scale:0,velocity:0,outgoing:0}),s.get(a)),E=(a,b)=>{let c=q[a];if(!c||b<=.002)return null;let d=c.h*Math.min(1.08,.42+.58*Math.sqrt(Math.max(0,b))),e=Math.max(d,c.w*Math.max(0,b)**.75);return{x:c.x+c.w/2-e/2,y:c.y+c.h/2-d/2,w:e,h:d}},F=(a,b,c,d)=>{let e=W.current,f=q[b];if(!f)return;let g=Math.max(0,e.spread),h=f.x+f.w/2+(Math.random()-.5)*f.w*.45,i=f.y+f.h/2+(Math.random()-.5)*f.h*.2,j=Math.max(.15,Math.max(.15,e.animationTime/1e3)*(.62+.32*Math.random())+.6*((Math.random()-.5)*(Math.max(0,e.timeVariance)/1e3))),k=Math.random()*Math.PI*2,l=Math.random()*Math.PI*2,m=g*(.7+.6*Math.random()),n=g*(.55+.55*Math.random()),o=Math.min(j/3,.12);a.index=b,a.start=c,a.duration=j,a.path=[a.x,a.y,d?a.x+Math.cos(k)*m*1.6:a.x+a.vx*o,d?a.y+Math.sin(k)*m*1.6:a.y+a.vy*o,h+Math.cos(l)*n*1.5,i+Math.sin(l)*n*1.5,h,i]},G=(a,b,c)=>{let d=W.current,e=s.get(a),f=q[a];if(!e||!f||!q[b])return;let g=e.mass-e.outgoing;if(g<=.002)return;let h=Math.min(32-t.length,Math.max(1,Math.round(Math.max(1,d.particleCount)*g)));if(h<=0)return;let i=.16*Math.max(.15,d.animationTime/1e3);for(let j=0;j<h;j++){let j=g/h;e.outgoing+=j,t.push({x:f.x+f.w/2+(Math.random()-.5)*f.w*.6,y:f.y+f.h/2+(Math.random()-.5)*f.h*.3,vx:0,vy:0,mass:j,size:.8+.4*Math.random(),given:0,source:a,index:b,leave:c+Math.random()*i*1e3,emerged:0,absorbed:0,state:"waiting",tint:d.tints.length?d.tints[Math.floor(Math.random()*d.tints.length)]:null})}},H=()=>{let a=W.current,c=q[r]?.h??q[0]?.h??36,f=c*(.18+.5*l(a.gooeyness)),i=[],j=[];for(let[a,b]of s){let c=E(a,b.scale);c&&i.push({cx:c.x+c.w/2,cy:c.y+c.h/2,hw:c.w/2,hh:c.h/2})}for(let a of t){if("waiting"===a.state)continue;let b=.26*c*a.size*Math.min(a.emerged,1-a.absorbed);if(b<=.05)continue;let d=Math.hypot(a.vx,a.vy),e=Math.min(1.1*b,.018*d);j.push({x:a.x,y:a.y,r:b,tx:d>.01?a.vx/d*e:0,ty:d>.01?a.vy/d*e:0,tint:a.tint})}if(1!==i.length||j.length)d.style.clipPath=`path('${((a,b,c)=>{let d=(d,e)=>{let f=1e5,g=a=>{let b=l(.5+.5*(a-f)/c);f=a+(f-a)*b-c*b*(1-b)};for(let b of a){let a=Math.min(b.hw,b.hh),c=Math.abs(d-b.cx)-b.hw+a,f=Math.abs(e-b.cy)-b.hh+a;g(Math.hypot(Math.max(c,0),Math.max(f,0))+Math.min(Math.max(c,f),0)-a)}for(let a of b){let b=d-a.x,h=e-a.y,i=-a.tx,j=-a.ty,k=i*i+j*j,m=k>1e-4?l((b*i+h*j)/k):0,n=Math.hypot(b-i*m,h-j*m)-a.r;n>f+c||g(n)}return f},e=[];for(let a=0;a<k.height;a+=1){let b=a+.5,c=d(0,b),f=c<0?0:null;for(let g=2;g<=k.width+2;g+=2){let h=d(Math.min(g,k.width),b);if(c<0!=h<0){let b=g-2+2*c/(c-h);h<0?f=b:null!==f&&(e.push(`M${f.toFixed(1)},${a}H${b.toFixed(1)}V${a+1}H${f.toFixed(1)}Z`),f=null)}c=h}null!==f&&e.push(`M${f.toFixed(1)},${a}H${k.width}V${a+1}H${f.toFixed(1)}Z`)}return e.join("")})(i,j,f)||"M0,0Z"}')`;else{let a=i[0];d.style.clipPath=`path('${((a,b,c,d)=>{if(c<=.5||d<=.5)return"";let e=Math.min(c,d)/2;return`M${a+e},${b}H${a+c-e}A${e},${e} 0 0 1 ${a+c},${b+e}V${b+d-e}A${e},${e} 0 0 1 ${a+c-e},${b+d}H${a+e}A${e},${e} 0 0 1 ${a},${b+d-e}V${b+e}A${e},${e} 0 0 1 ${a+e},${b}Z`})(a.cx-a.hw,a.cy-a.hh,2*a.hw,2*a.hh)}')`}if(d.style.visibility="visible",!h||!g){let a=E(r,1);a&&(e.style.transform=`translate(${a.x.toFixed(2)}px, ${a.y.toFixed(2)}px)`,e.style.width=`${a.w}px`,e.style.height=`${a.h}px`),e.style.opacity=a?"1":"0";return}let m=0;for(let a of i){if(m>=4)break;v[4*m]=a.cx+72,v[4*m+1]=a.cy+72,v[4*m+2]=a.hw,v[4*m+3]=a.hh,m+=1}v.fill(0,4*m);let n=0;for(let b of j){if(n>=32)break;w[4*n]=b.x+72,w[4*n+1]=b.y+72,w[4*n+2]=b.r,w[4*n+3]=0,x[2*n]=b.tx,x[2*n+1]=b.ty;let c=b.tint||a.pillRgb;y[3*n]=c[0],y[3*n+1]=c[1],y[3*n+2]=c[2],n+=1}let{program:o,uniforms:p,buffer:z,position:A}=h;g.viewport(0,0,b.width,b.height),g.clearColor(0,0,0,0),g.clear(g.COLOR_BUFFER_BIT),g.useProgram(o),g.bindBuffer(g.ARRAY_BUFFER,z),g.enableVertexAttribArray(A),g.vertexAttribPointer(A,2,g.FLOAT,!1,0,0),g.uniform2f(p.uSize,k.width+144,k.height+144),g.uniform1f(p.uRatio,b.width/Math.max(1,k.width+144)),g.uniform4fv(p.uPills,v),g.uniform4f(p.uHover,u.x+72,u.y+72,u.w/2,u.h/2),g.uniform4fv(p.uDrops,w),g.uniform2fv(p.uTails,x),g.uniform3fv(p.uTints,y),g.uniform1i(p.uCount,n),g.uniform1f(p.uSmooth,f),g.uniform3f(p.uPill,a.pillRgb[0],a.pillRgb[1],a.pillRgb[2]),g.uniform4f(p.uHoverColor,a.hoverRgb[0],a.hoverRgb[1],a.hoverRgb[2],a.hoverRgb[3]*u.alpha),g.uniform1f(p.uShadow,a.shadow),g.drawArrays(g.TRIANGLE_STRIP,0,4)},I=a=>{z=0;let b=W.current,c=Math.min(.05,(a-A)/1e3||0);A=a;for(let b=t.length-1;b>=0;b--){let d=t[b];if("waiting"===d.state){if(a<d.leave)continue;d.state="flying",F(d,d.index,a,!0)}if("flying"===d.state){d.emerged=Math.min(1,d.emerged+c/.09);let b=s.get(d.source);if(b&&d.given<d.mass){let a=Math.min(d.mass*(c/.09),d.mass-d.given);b.mass=Math.max(0,b.mass-a),b.outgoing=Math.max(0,b.outgoing-a),d.given+=a}let e=l((a-(d.start??a))/1e3/(d.duration??1)),f=m(e),[g,h,i,j,k,o,p,q]=d.path??[d.x,d.y,d.x,d.y,d.x,d.y,d.x,d.y],r=n(g,i,k,p,f),t=n(h,j,o,q,f);c>0&&(d.vx=(r-d.x)/c,d.vy=(t-d.y)/c),d.x=r,d.y=t,e>=1&&(d.state="absorbing")}if("absorbing"===d.state){let a=Math.min(1-d.absorbed,c/.12);d.absorbed+=a,d.vx*=.8,d.vy*=.8;let e=D(d.index);e.mass=Math.min(1,e.mass+d.mass*a),d.absorbed>=1&&t.splice(b,1)}}let d=f?1:1-.72*l(b.wobble),e=Math.max(1,Math.ceil(c/(1/240))),g=c/e;for(let[a,b]of s){for(let a=0;a<e;a++)b.velocity+=(676*(b.mass-b.scale)-2*d*26*b.velocity)*g,b.scale+=b.velocity*g;a!==r&&b.mass<=.002&&b.outgoing<=.002&&.004>Math.abs(b.scale)&&s.delete(a)}if(u.index>=0&&q[u.index]){let a=q[u.index],b=1-Math.exp(-c/.06);u.x+=(a.x+a.w/2-u.x)*b,u.y+=(a.y+a.h/2-u.y)*b,u.w+=(a.w-u.w)*b,u.h+=(a.h-u.h)*b}let h=b.hoverEffect&&u.index>=0&&u.index!==r?1:0;u.alpha+=(h-u.alpha)*(1-Math.exp(-c/.08)),H();let i=s.get(r),j=0===t.length&&1===s.size&&i&&8e-4>Math.abs(i.mass-i.scale)&&.004>Math.abs(i.velocity),k=q[u.index],o=Math.abs(h-u.alpha)>.003||k&&Math.abs(k.x+k.w/2-u.x)+Math.abs(k.w-u.w)>.1;!j||o?z=requestAnimationFrame(I):(i.mass=1,i.scale=1,i.velocity=0,u.alpha=h,H())},J=()=>{z||B||(A=performance.now(),z=requestAnimationFrame(I))},K=a=>{s.clear(),t.length=0,r=a;let b=D(a);b.mass=1,b.scale=1,b.velocity=0,H()},S=a=>{let b=a.target.closest("[data-gooey-index]");if(!b||!c.contains(b))return;let d=Number(b.dataset.gooeyIndex),e=q[d];e&&(u.alpha<.01&&(u.x=e.x+e.w/2,u.y=e.y+e.h/2,u.w=e.w,u.h=e.h),u.index=d,J())},T=()=>{u.index=-1,J()},U=new ResizeObserver(()=>{C(),t.length?H():K(r<0?R.current:r)});return U.observe(a),U.observe(c),c.addEventListener("pointerover",S),c.addEventListener("pointerleave",T),C(),K(R.current),document.fonts?.ready.then(()=>{!B&&(C(),t.length||K(r))}),Q.current={go:a=>((a,b)=>{if(a===r)return;if(!q[a]||!b||f||r<0)return void K(a);let c=performance.now();for(let b of(r=a,D(a),t))b.index=a,"flying"===b.state&&F(b,a,c,!1),"absorbing"===b.state&&(b.state="flying",b.mass*=1-b.absorbed,b.absorbed=0,F(b,a,c,!1));for(let b of[...s.keys()])b!==a&&G(b,a,c);J()})(a,!0),refresh:()=>{H(),J()}},()=>{B=!0,cancelAnimationFrame(z),U.disconnect(),c.removeEventListener("pointerover",S),c.removeEventListener("pointerleave",T),g&&h&&(g.deleteBuffer(h.buffer),g.deleteProgram(h.program)),Q.current=null}},[a.length]),(0,c.useEffect)(()=>{Q.current?.go(K)},[K]),(0,c.useEffect)(()=>{Q.current?.refresh()},[T,S,D,x,y]);let X=v||(.2126*U[0]+.7152*U[1]+.0722*U[2]>.55?"#050505":"#ffffff"),Y=c=>a.map((d,e)=>{let f=(0,b.jsxs)(b.Fragment,{children:[d.icon&&(0,b.jsx)("span",{className:"gooey-nav__icon",children:d.icon}),d.label&&(0,b.jsx)("span",{className:"gooey-nav__label",children:d.label})]});if(!c)return(0,b.jsx)("li",{className:"gooey-nav__item",children:(0,b.jsx)("span",{className:"gooey-nav__link",children:f})},e);let g={className:"gooey-nav__link","aria-current":e===K?"location":void 0,onClick:b=>{(!d.href||"#"===d.href||s&&d.href.startsWith("#"))&&b.preventDefault(),void 0===r&&J(e),s?.(e,a[e])}};return(0,b.jsx)("li",{className:"gooey-nav__item","data-gooey-index":e,"data-active":e===K?"":void 0,children:d.href?(0,b.jsx)("a",{href:d.href,...g,children:f}):(0,b.jsx)("button",{type:"button",...g,children:f})},e)});return(0,b.jsxs)("div",{className:`gooey-nav ${g[x]??g.md}${y?" gooey-nav--framed":""} ${G}`.trim(),style:{...e[S],"--gn-pill":T,"--gn-active-ink":X,...H},children:[y&&(0,b.jsx)("span",{className:"gooey-nav__rim"}),(0,b.jsxs)("div",{ref:L,className:"gooey-nav__stage",children:[(0,b.jsx)("canvas",{ref:M,className:"gooey-nav__canvas","aria-hidden":"true"}),(0,b.jsx)("span",{ref:P,className:"gooey-nav__fallback","aria-hidden":"true"}),(0,b.jsx)("ul",{ref:N,className:"gooey-nav__list",children:Y(!0)}),(0,b.jsx)("ul",{ref:O,className:"gooey-nav__list gooey-nav__list--active","aria-hidden":"true",children:Y(!1)})]})]})}])},45568,function(a){a.n(a.i(11646))}]);