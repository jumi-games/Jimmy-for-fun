var l1=Object.defineProperty;var Je=(t,e,n)=>()=>{if(n)throw n[0];try{return t&&(e=t(t=0)),e}catch(r){throw n=[r],r}};var c1=(t,e)=>{for(var n in e)l1(t,n,{get:e[n],enumerable:!0})};function ss(t,e,n){t=Math.max(1,Math.round(+t||0)),e=Math.max(1,Math.round(+e||0));let r=n!==void 0&&n>0?+n:Math.min(t,e)/360,a=`${t}x${e}@${r}`,o=is.get(a);if(o)return o;let s=t*e/230400;return o=Object.freeze({w:t,h:e,k:r,area:s,px:(i,l=1)=>i===0?0:Math.sign(i)*Math.max(l,Math.round(Math.abs(i)*r)),len:i=>i*r,count:(i,l=1)=>Math.max(l,Math.round(i*s)),fx:i=>Math.round(i*t),fy:i=>Math.round(i*e)}),is.size>64&&is.clear(),is.set(a,o),o}function ls(t,e,n){let r=ss(t,e,n);if(!la[1]&&la[0]>0&&r.k!==1&&!la[2]){la[2]=1;let a=`setFrame(${r.w}, ${r.h}): the frame was asked ${la[0]} time(s) before it was set, and answered 640 \xD7 360 (unit 1): whatever was built then (kits, figures, feel tables at a module's top level) took its size DEFAULTS at that size and keeps them; this frame's unit is ${Math.round(r.k*1e3)/1e3}. Call setFrame(w, h) FIRST in the module (createApp calls it too, but only when it runs)`;h1.push(a),typeof console<"u"&&console.warn(`[pixelcore] ${a}`)}return la[1]=1,jn=r,jn}function Rn(){return la[1]||la[0]++,jn}function Bc(){return jn}function Me(t){if(t==null)return la[1]||la[0]++,jn;if(typeof t=="number")return t>0?ss(jn.w,jn.h,t):jn;if(Array.isArray(t)||ArrayBuffer.isView(t)){let e=t;return e.length>=2&&e[0]>0&&e[1]>0?Nl(e[0],e[1]):jn}if(typeof t!="object"&&typeof t!="function")return jn;if(typeof t.px=="function"&&typeof t.k=="number")return t;if(t.unit!==void 0&&t.unit!==null&&t.unit!==t&&typeof t.unit!="function"){let e=t.unit;if(typeof e!="number"||e>0)return Me(e)}return t.view&&t.view!==t&&typeof t.view=="object"&&t.view.length>=2?Me(t.view):t.viewW>0&&t.viewH>0?Nl(t.viewW,t.viewH):typeof t.width=="number"&&typeof t.height=="number"&&t.width>0&&t.height>0&&t.albedo===void 0?Nl(t.width,t.height):(la[1]||la[0]++,jn)}function Ve(t,e){return!(t>0)||!(e>0)?(la[1]||la[0]++,jn.k):t===jn.w&&e===jn.h?jn.k:Math.min(t,e)/360}function cr(t,e,n,r){let a=Me(n),o=a.k,s={...t};if(o===1)return s;for(let i of e){let l=s[i];typeof l=="number"?s[i]=l*o:Array.isArray(l)&&(s[i]=l.map(c=>typeof c=="number"?c*o:c))}if(r)for(let i of r){let l=s[i];typeof l=="number"?s[i]=a.px(l):Array.isArray(l)&&(s[i]=l.map(c=>typeof c=="number"?a.px(c):c))}return s}var is,jn,la,h1,Nl,fe=Je(()=>{is=new Map;jn=ss(640,360),la=new Int32Array(3),h1=[];Nl=(t,e)=>Math.round(t)===jn.w&&Math.round(e)===jn.h?jn:ss(t,e)});function Kc(t){let e=t.getContext("webgl2",{alpha:!1,antialias:!1,depth:!1,stencil:!1,premultipliedAlpha:!1,preserveDrawingBuffer:!1,powerPreference:"high-performance",desynchronized:!0});if(!e)throw new Error("WebGL2 is required but not available");let n=e.getExtension("EXT_color_buffer_float"),r=e.getExtension("EXT_color_buffer_half_float"),a=e.getExtension("OES_texture_float_linear"),o=e.getExtension("WEBGL_debug_renderer_info"),s={floatTargets:!!(n||r),floatLinear:!!a,maxTextureSize:e.getParameter(e.MAX_TEXTURE_SIZE),maxDrawBuffers:e.getParameter(e.MAX_DRAW_BUFFERS),renderer:String(o?e.getParameter(o.UNMASKED_RENDERER_WEBGL):e.getParameter(e.RENDERER)),software:!1,timerExt:e.getExtension("EXT_disjoint_timer_query_webgl2")};return s.software=/swiftshader|llvmpipe|softpipe|software|basic render/i.test(s.renderer),e.pixelStorei(e.UNPACK_ALIGNMENT,1),e.pixelStorei(e.PACK_ALIGNMENT,1),Zc(e),{gl:e,caps:s}}function Zc(t){let e=hs.get(t);if(e)return e.bytes=0,e.sizes=new WeakMap,e.kinds.clear(),e;let n=e={bytes:0,sizes:new WeakMap,kinds:new Map};hs.set(t,n);let r=a=>{let o=t[a].bind(t);try{t[a]=s=>{if(s){let i=n.sizes.get(s);if(i){n.bytes-=i.b,n.sizes.delete(s);let l=n.kinds.get(i.k);l&&(l.n--,l.bytes-=i.b,l.n<=0&&n.kinds.delete(i.k))}}o(s)}}catch{}};return r("deleteTexture"),r("deleteRenderbuffer"),n}function p1(t,e){switch(e){case t.RGBA16F:case t.RGBA16UI:case t.RGBA16I:return 8;case t.RGBA32F:return 16;case t.R8:return 1;case t.RG8:case t.R16F:return 2;case t.RGB8:return 3;default:return 4}}function Qc(t,e,n,r){let a=hs.get(t)||Zc(t);a.sizes.set(e,{b:n,k:r}),a.bytes+=n;let o=a.kinds.get(r);o?(o.n++,o.bytes+=n):a.kinds.set(r,{n:1,bytes:n})}function x1(t,e){switch(e){case t.RGBA8:return"RGBA8";case t.RGBA16F:return"RGBA16F";case t.RGBA16UI:return"RGBA16UI";case t.RG8:return"RG8";case t.R8:return"R8";case t.RG16F:return"RG16F";case t.R16F:return"R16F";case t.RGBA32F:return"RGBA32F";case t.R11F_G11F_B10F:return"R11F_G11F_B10F";case t.RGB8:return"RGB8";default:return"0x"+e.toString(16)}}function Jc(t){let e=hs.get(t);return e?e.bytes:0}function De(t,e,n,r="program"){let a=Yc(t,t.VERTEX_SHADER,e,r+".vs"),o=Yc(t,t.FRAGMENT_SHADER,n,r+".fs"),s=t.createProgram();if(t.attachShader(s,a),t.attachShader(s,o),t.linkProgram(s),!t.getProgramParameter(s,t.LINK_STATUS)){let h=t.getProgramInfoLog(s);throw t.deleteProgram(s),new Error(`[gl] link failed for ${r}: ${h}`)}t.deleteShader(a),t.deleteShader(o);let i={},l={},c=t.getProgramParameter(s,t.ACTIVE_UNIFORMS);for(let h=0;h<c;h++){let m=t.getActiveUniform(s,h);if(!m)continue;let d=m.name.replace(/\[0\]$/,""),g=t.getUniformLocation(s,m.name);i[d]=g,l[d]=y1(t,m.type,m.size,g)}let f={},u=t.getProgramParameter(s,t.ACTIVE_ATTRIBUTES);for(let h=0;h<u;h++){let m=t.getActiveAttrib(s,h);m&&(f[m.name]=t.getAttribLocation(s,m.name))}return{program:s,loc:i,attr:f,use(){t.useProgram(s)},set(h){for(let m in h){let d=l[m];d&&d(h[m])}}}}function ef(t,e){tf.set(t,e||"")}function Yc(t,e,n,r){let a=t.createShader(e),o=tf.get(t);if(o){let s=/^\s*#version[^\n]*\n/.exec(n);s&&(n=s[0]+o+(o.endsWith(`
`)?"":`
`)+n.slice(s[0].length))}if(t.shaderSource(a,n),t.compileShader(a),!t.getShaderParameter(a,t.COMPILE_STATUS)){let s=t.getShaderInfoLog(a)||"",i=n.split(`
`).map((l,c)=>String(c+1).padStart(4)+": "+l).join(`
`);throw t.deleteShader(a),new Error(`[gl] compile failed for ${r}:
${s}
${i}`)}return a}function y1(t,e,n,r){let a=n>1;switch(e){case t.FLOAT:return a?o=>t.uniform1fv(r,o):o=>t.uniform1f(r,o);case t.FLOAT_VEC2:return o=>t.uniform2fv(r,o);case t.FLOAT_VEC3:return o=>t.uniform3fv(r,o);case t.FLOAT_VEC4:return o=>t.uniform4fv(r,o);case t.INT:case t.BOOL:return a?o=>t.uniform1iv(r,o):o=>t.uniform1i(r,o);case t.INT_VEC2:case t.BOOL_VEC2:return o=>t.uniform2iv(r,o);case t.INT_VEC3:case t.BOOL_VEC3:return o=>t.uniform3iv(r,o);case t.INT_VEC4:case t.BOOL_VEC4:return o=>t.uniform4iv(r,o);case t.FLOAT_MAT2:return o=>t.uniformMatrix2fv(r,!1,o);case t.FLOAT_MAT3:return o=>t.uniformMatrix3fv(r,!1,o);case t.FLOAT_MAT4:return o=>t.uniformMatrix4fv(r,!1,o);case t.SAMPLER_2D:case t.SAMPLER_3D:case t.SAMPLER_2D_ARRAY:case t.INT_SAMPLER_2D:case t.UNSIGNED_INT_SAMPLER_2D:{let o=e===t.SAMPLER_3D?t.TEXTURE_3D:e===t.SAMPLER_2D_ARRAY?t.TEXTURE_2D_ARRAY:t.TEXTURE_2D;return s=>{if(typeof s=="number"){t.uniform1i(r,s);return}t.activeTexture(t.TEXTURE0+s.unit),t.bindTexture(s.target||o,s.tex),t.uniform1i(r,s.unit)}}default:return()=>{throw new Error("[gl] unsupported uniform type 0x"+e.toString(16))}}}function an(t,e){let n=t.createTexture(),r=e.depth?t.TEXTURE_3D:t.TEXTURE_2D,a=e.internalFormat??t.RGBA8,o=e.format??t.RGBA,s=e.type??t.UNSIGNED_BYTE,i=e.filter??t.NEAREST,l=e.wrap??t.CLAMP_TO_EDGE;return t.bindTexture(r,n),e.depth?(t.texImage3D(r,0,a,e.width,e.height,e.depth,0,o,s,e.data??null),t.texParameteri(r,t.TEXTURE_WRAP_R,l)):t.texImage2D(r,0,a,e.width,e.height,0,o,s,e.data??null),t.texParameteri(r,t.TEXTURE_MIN_FILTER,i),t.texParameteri(r,t.TEXTURE_MAG_FILTER,i),t.texParameteri(r,t.TEXTURE_WRAP_S,l),t.texParameteri(r,t.TEXTURE_WRAP_T,l),Qc(t,n,e.width*e.height*(e.depth||1)*p1(t,a),`${e.width}x${e.height}${e.depth?"x"+e.depth:""} ${x1(t,a)}`),n}function ke(t,e){let n=e.attachments??[{}],r=t.createFramebuffer();t.bindFramebuffer(t.FRAMEBUFFER,r);let a=n.map((l,c)=>{let f=an(t,{width:e.width,height:e.height,...l});return t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+c,t.TEXTURE_2D,f,0),f}),o=null;e.depth&&(o=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,o),t.renderbufferStorage(t.RENDERBUFFER,t.DEPTH_COMPONENT24,e.width,e.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.RENDERBUFFER,o),o&&Qc(t,o,e.width*e.height*4,`${e.width}x${e.height} depth`));let s=t.checkFramebufferStatus(t.FRAMEBUFFER);if(s!==t.FRAMEBUFFER_COMPLETE)throw new Error("[gl] framebuffer incomplete: 0x"+s.toString(16));t.bindFramebuffer(t.FRAMEBUFFER,null);let i=a.map((l,c)=>t.COLOR_ATTACHMENT0+c);return{fbo:r,tex:a,depth:o,width:e.width,height:e.height,bind(){t.bindFramebuffer(t.FRAMEBUFFER,r),t.viewport(0,0,e.width,e.height),t.drawBuffers(i)},dispose(){t.deleteFramebuffer(r),a.forEach(l=>t.deleteTexture(l)),o&&t.deleteRenderbuffer(o)}}}function je(t){t.bindVertexArray(null),t.drawArrays(t.TRIANGLES,0,3)}function Da(t,e){return e.floatTargets?{internalFormat:t.RGBA16F,format:t.RGBA,type:t.HALF_FLOAT}:{internalFormat:t.RGBA8,format:t.RGBA,type:t.UNSIGNED_BYTE}}function nf(t,e){let r=e.timerExt,a={},o=[],s=[],i=[],l=null;return{results:a,get pendingCount(){return s.length},get poolSize(){return o.length},begin(c){if(!r||l||s.length>=64)return;let f=o.length?o.pop():t.createQuery();if(!f)return;t.beginQuery(r.TIME_ELAPSED_EXT,f),l=f;let u=i.length?i.pop():{name:"",q:null};u.name=c,u.q=f,s.push(u)},end(){!r||!l||(t.endQuery(r.TIME_ELAPSED_EXT),l=null)},poll(){if(!r||s.length===0)return a;let c=t.getParameter(r.GPU_DISJOINT_EXT),f=0;for(let u=0;u<s.length;u++){let h=s[u],m=h.q;m!==l&&t.getQueryParameter(m,t.QUERY_RESULT_AVAILABLE)?(c||(a[h.name]=t.getQueryParameter(m,t.QUERY_RESULT)/1e6),o.push(m),h.q=null,i.push(h)):s[f++]=h}return s.length=f,a},dispose(){l&&(t.endQuery(r.TIME_ELAPSED_EXT),l=null);for(let c of s)c.q&&t.deleteQuery(c.q);for(let c of o)t.deleteQuery(c);s.length=0,o.length=0,i.length=0}}}var hs,Ye,tf,Yn=Je(()=>{hs=new WeakMap;Ye=`#version 300 es
precision highp float;
out vec2 v_uv;
void main() {
  vec2 p = vec2(float((gl_VertexID << 1) & 2), float(gl_VertexID & 2));
  v_uv = p;
  gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0);
}`;tf=new WeakMap});function Yr(t){if(typeof t=="number"){if(!(t>=0&&t<32))throw new RangeError(`materialId: id ${t} is outside 0..31`);return t|0}if(!t)return 0;let e=ds(t.receive,1,2),n=ds(t.gloss,0,1),r=ds(t.transl,0,1),a=ds(t.reflect,0,1),o=e+n*64+r*64*32+a*64*32*32+(t.unlit?2048*32*32:0),s=af.get(o);if(s!==void 0)return s;if(Ko>=32)throw new RangeError("materialId: more than 32 distinct materials (light props are held in 1/16 steps: merge the ones that differ by less)");let i=Ko++,l=i*8;return fr[l]=e/Vr,fr[l+1]=n/Vr,fr[l+2]=r/Vr,fr[l+3]=a/Vr,fr[l+4]=t.unlit?1:0,af.set(o,i),of++,i}function sf(){for(let t=1;t<Ko;t++)if(fr[t*8+4]>.5)return!0;return!1}function Xl(t=new Uint8Array(256)){for(let e=0;e<32;e++){let n=e*8,r=fr,a=e<Ko;t[e*4]=Math.round((a?r[n]:1)*112),t[e*4+1]=Math.round(r[n+1]*255),t[e*4+2]=Math.round(r[n+2]*255),t[e*4+3]=Math.round(r[n+3]*255);let o=(32+e)*4;t[o]=r[n+4]>.5?255:0,t[o+1]=0,t[o+2]=0,t[o+3]=0}return t}var rf,fr,Vr,af,Ko,of,ds,ms,jl,ur=Je(()=>{rf=2.2767857142857144,fr=new Float32Array(256);fr[0]=1;Vr=16,af=new Map([[Vr,0]]),Ko=1,of=1,ds=(t,e,n)=>{let r=t==null?e:+t;return Math.max(0,Math.min(n*Vr,Math.round((r===r?r:e)*Vr)))};ms=()=>Ko,jl=()=>of});function Qo(t=Zo,e={}){let n=[];for(let b of Object.keys(t)){let w=t[b];if(!w||typeof w.z!="number"||!(w.z>0&&w.z<=1))throw new Error(`depth band ${b}: z must be in (0, 1]`);n.push({name:b,z:w.z,parallax:typeof w.parallax=="number"?w.parallax:1})}for(let b of M1)if(!n.some(w=>w.name===b))throw new Error(`depth model needs a ${b} band`);n.sort((b,w)=>b.z-w.z);let r={},a={};for(let b of n)r[b.name]=b.z,a[b.name]=b.parallax;let o=r.WALL,s=r.FRONT,i=n.filter(b=>b.z>o&&b.parallax!==1&&b.z<.97),l=n.filter(b=>b.z>=.97),c=i.length?i[i.length-1].z:o,f=(b,w)=>(b+w)/2,u=e.bgStart??(i.length?f(o,i[0].z):f(o,1)),h=i.length>1?f(i[0].z,i[1].z):2,m=i.length>2?f(i[1].z,i[2].z):2,d=[];for(let b=0;b<n.length;b++){let w=n[b],T=n[b+1];if(!T){d.push([1/0,w.parallax]);break}T.parallax!==w.parallax&&d.push([f(w.z,T.z),w.parallax])}let g=b=>{for(let[w,T]of d)if(b<w)return T;return d[d.length-1][1]},y=En(d[d.length-1][1]);for(let b=d.length-2;b>=0;b--)y=`(z) < ${En(d[b][0])} ? ${En(d[b][1])} : ${y}`;let M={playMin:e.playMin??s-.05,playMax:e.playMax??o,behind:e.behind??o+.02,frameZ:e.frameZ??.18,fullFg:e.fullFg??s-.02,skyZ:e.skyZ??.97,airZ:e.airZ??.5,tol:e.tol??.045},E=Math.round(r.HERO*255),x=Math.round(r.ACTOR*255),p=[`#define Z_FRONT ${En(s)}`,`#define Z_WALL ${En(o)}`,`#define Z_FAR ${En(c)}`,`#define Z_SURFACE ${En(r.SURFACE)}`,`#define PLAY_Z_MIN ${En(M.playMin)}`,`#define PLAY_Z_MAX ${En(M.playMax)}`,`#define Z_BEHIND ${En(M.behind)}`,`#define Z_FRAME ${En(M.frameZ)}`,`#define Z_FULL_FG ${En(M.fullFg)}`,`#define Z_BG_START ${En(u)}`,`#define Z_BG_SPLIT1 ${En(h)}`,`#define Z_BG_SPLIT2 ${En(m)}`,`#define Z_AIR ${En(M.airZ)}`,`#define CLS_TOL ${En(M.tol)}`,`#define ZB_ACTOR_MIN ${En(E-1)}`,`#define ZB_ACTOR_MAX ${En(x+1)}`,`#define ZB_HERO_MAX ${En(E+1.5)}`,`#define PARALLAX_OF(z) (${y})`].join(`
`)+`
`;return Object.freeze({Z:Object.freeze(r),PARALLAX:Object.freeze(a),bands:Object.freeze(n),...M,bgStart:u,bgSplit1:h,bgSplit2:m,far:c,zToByte:dn,byteToZ:w1,parallaxOf:g,glsl:p,parallaxGlsl:y})}var Zo,M1,En,hr,dn,w1,xn,zn,Px,Ux,Bx,fn=Je(()=>{Zo=Object.freeze({NEAR:{z:.06,parallax:1.25},FORE:{z:.14,parallax:1.1},FRONT:{z:.3},HERO:{z:.36},ACTOR:{z:.38},SURFACE:{z:.42},PROP:{z:.46},WALL:{z:.56},BG1:{z:.68,parallax:.75},BG2:{z:.8,parallax:.5},BG3:{z:.92,parallax:.25},SKY:{z:1,parallax:.05}}),M1=["FRONT","HERO","ACTOR","SURFACE","WALL"],En=t=>Number.isInteger(t)?t.toFixed(1):String(t),hr=.97,dn=t=>Math.max(1,Math.min(255,Math.round(t*255))),w1=t=>t/255;xn=Qo(),zn=xn.Z,Px=xn.PARALLAX,Ux=xn.playMin,Bx=xn.playMax});var In,ps,Ca,Lr,xs,ys,dr,Ms,Pa=Je(()=>{In=`#version 300 es
precision highp float;
precision highp int;
precision highp sampler2D;
precision mediump sampler3D;
`,ps=`
// depth defines: see depth.js (Z_FRONT, Z_WALL, PLAY_Z_MIN, PLAY_Z_MAX, \u2026)
`,Ca=`
vec3 srgbToLinear(vec3 c) {
  return mix(c / 12.92, pow((c + 0.055) / 1.055, vec3(2.4)), step(vec3(0.04045), c));
}
vec3 linearToSrgb(vec3 c) {
  c = max(c, vec3(0.0));
  return mix(c * 12.92, 1.055 * pow(c, vec3(1.0 / 2.4)) - 0.055, step(vec3(0.0031308), c));
}
float luma(vec3 c) { return dot(c, vec3(0.2126, 0.7152, 0.0722)); }
`,Lr=`
const int BAYER4[16] = int[16](0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5);
float bayer4(ivec2 p) { return (float(BAYER4[(p.y & 3) * 4 + (p.x & 3)]) + 0.5) / 16.0; }
`,xs=`
float hash21(ivec2 p) {
  uint h = (uint(p.x) * 0x27D4EB2Du) ^ (uint(p.y) * 0x165667B1u);
  h = (h ^ (h >> 15)) * 0x2C1B3C6Du;
  h = (h ^ (h >> 12)) * 0x297A2D39u;
  return float(h ^ (h >> 15)) / 4294967296.0;
}
float vnoise(vec2 p) {
  vec2 i = floor(p), f = p - i;
  f = f * f * (3.0 - 2.0 * f);
  ivec2 ip = ivec2(i);
  float a = hash21(ip), b = hash21(ip + ivec2(1, 0));
  float c = hash21(ip + ivec2(0, 1)), d = hash21(ip + ivec2(1, 1));
  return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}
`,ys=`
bool thinLine(vec2 p, vec2 a, vec2 b, bool firstIsB) {
  const float TIE = 1.0 / 1024.0;
  vec2 d = b - a;
  vec2 m = 0.5 * (a + b);
  bool xMajor = abs(d.x) >= abs(d.y);
  // "u" = major axis, "v" = minor axis
  float pu = xMajor ? p.x : p.y, pv = xMajor ? p.y : p.x;
  float au = xMajor ? a.x : a.y, av = xMajor ? a.y : a.x;
  float bu = xMajor ? b.x : b.y, bv = xMajor ? b.y : b.x;
  float du = bu - au, dv = bv - av;
  float mv = xMajor ? m.y : m.x;
  float lo = min(au, bu), hi = max(au, bu);
  if (ceil(lo - 0.5) + 0.5 > hi) return all(equal(floor(p), floor(m)));   // no pixel centre in range
  if (pu < lo || pu > hi) return false;
  float v = du != 0.0 ? av + (pu - au) * (dv / du) : av;
  float vr = floor(v + 0.5);                 // nearest pixel boundary
  float row = floor(v);
  if (abs(v - vr) < TIE) {                   // through a pixel corner: rows vr-1 and vr tie
    float toward = mv - v;
    if (abs(toward) < TIE) toward = (firstIsB ? bv : av) - v;
    if (abs(toward) < TIE) toward = 1.0;
    row = toward > 0.0 ? vr : vr - 1.0;
  }
  return row == floor(pv);
}
float distL1(vec2 p, vec2 a, vec2 b) {
  vec2 d = b - a, q = p - a;
  float best = min(abs(q.x) + abs(q.y), abs(q.x - d.x) + abs(q.y - d.y));
  if (d.x != 0.0) { vec2 e = q - d * clamp(q.x / d.x, 0.0, 1.0); best = min(best, abs(e.x) + abs(e.y)); }
  if (d.y != 0.0) { vec2 e = q - d * clamp(q.y / d.y, 0.0, 1.0); best = min(best, abs(e.x) + abs(e.y)); }
  return best;
}
bool thinChain(vec2 p, vec2 a, vec2 b) {
  // sampled slightly up-left so a segment exactly on a pixel boundary takes the pixel that starts there
  return distL1(p - vec2(1.0 / 256.0, 1.0 / 512.0), a, b) <= 0.5;
}
`,dr=`
#define MAX_CLS 8
uniform float u_clsZ[MAX_CLS];   // nominal z per class; world and unused slots hold -10
uniform int u_clsWorld;          // index of the world class
uniform int u_clsSky;            // index of the screen-anchored sky class, or -1
uniform int u_clsCount;
int scrollClass(float zb) {
  if (zb >= 254.5 && u_clsSky >= 0) return u_clsSky;
  float z = zb / 255.0;
  int best = u_clsWorld;
  float bd = CLS_TOL;
  for (int i = 0; i < MAX_CLS; i++) {
    if (i >= u_clsCount) break;
    float d = abs(z - u_clsZ[i]);
    if (d < bd) { bd = d; best = i; }
  }
  return best;
}
`,Ms=`
vec2 homeView(vec2 lp, vec2 par, vec2 range, out vec2 homeCam) {
  homeCam = clamp((lp - VIEW_HALF) / max(par, vec2(1.0e-3)), vec2(0.0), range);
  return lp - homeCam * par;
}
`});var ql,lf,ws,gs,bs,cf,Gl,$l,ff,uf,hf,df=Je(()=>{Pa();ql=0,lf=1,ws=2,gs=3,bs=4,cf=5,Gl=6,$l=7,ff=`
#define T_RECT 0
#define T_RECT_ROT 1
#define T_LINE 2
#define T_CAPSULE 3
#define T_CIRCLE 4
#define T_ELLIPSE 5
#define T_QUAD 6
#define T_TRI 7
`,uf=`#version 300 es
precision highp float;
precision highp int;
${ff}
layout(location = 0) in vec4 a_g0;
layout(location = 1) in vec4 a_g1;
layout(location = 2) in vec4 a_color;
layout(location = 3) in uvec4 a_style;
layout(location = 4) in vec4 a_outline;
layout(location = 5) in float a_param;
uniform vec2 u_origin;    // world px of buffer coordinate (0,0)  (= integer camera - pad)
uniform vec2 u_bufSize;
flat out vec4 v_g0;
flat out vec4 v_g1;
flat out vec4 v_color;
flat out ivec4 v_style;
flat out float v_mat;
flat out vec3 v_outline;
flat out float v_param;

void main() {
  int type = int(a_style.z & 15u);
  vec2 c = vec2(float(gl_VertexID & 1), float((gl_VertexID >> 1) & 1));
  vec2 s = c * 2.0 - 1.0;
  vec4 g0 = a_g0, g1 = a_g1;
  vec2 pos;
  const float PAD = 1.5;
  if (type == T_RECT) {
    g0 -= u_origin.xyxy;
    pos = mix(g0.xy - 0.5, g0.zw + 0.5, c);
  } else if (type == T_RECT_ROT || type == T_ELLIPSE) {
    g0.xy -= u_origin;
    vec2 ax = g1.xy, ay = vec2(-g1.y, g1.x);
    vec2 h = g0.zw + PAD;
    pos = g0.xy + ax * (h.x * s.x) + ay * (h.y * s.y);
  } else if (type == T_LINE || type == T_CAPSULE) {
    g0 -= u_origin.xyxy;
    vec2 a = g0.xy, b = g0.zw;
    vec2 d = b - a;
    float len = length(d);
    vec2 t = len > 1e-5 ? d / len : vec2(1.0, 0.0);
    vec2 n = vec2(-t.y, t.x);
    float r = (type == T_LINE ? 0.5 : max(g1.x, g1.y)) + PAD;
    pos = mix(a - t * r, b + t * r, c.x) + n * (r * s.y);
  } else if (type == T_CIRCLE) {
    g0.xy -= u_origin;
    pos = g0.xy + (g0.z + PAD) * s;
  } else {
    g0 -= u_origin.xyxy;
    g1 -= u_origin.xyxy;
    vec2 lo = min(min(g0.xy, g0.zw), min(g1.xy, g1.zw));
    vec2 hi = max(max(g0.xy, g0.zw), max(g1.xy, g1.zw));
    pos = mix(lo - PAD, hi + PAD, c);
  }
  v_g0 = g0;
  v_g1 = g1;
  v_color = a_color;
  v_style = ivec4(a_style);
  v_outline = a_outline.rgb;
  v_mat = a_outline.a > 0.99 ? 0.0 : a_outline.a;   // 255 = an outline without a material
  v_param = a_param;
  gl_Position = vec4(pos / u_bufSize * 2.0 - 1.0, 0.0, 1.0);
}
`,hf=`${In}
${ff}
flat in vec4 v_g0;
flat in vec4 v_g1;
flat in vec4 v_color;
flat in ivec4 v_style;
flat in float v_mat;
flat in vec3 v_outline;
flat in float v_param;
layout(location = 0) out vec4 o_albedo;
layout(location = 1) out vec4 o_aux;
layout(location = 2) out vec4 o_mat;   // material id, ao (0 for dynamic primitives)

const vec2 BIAS = vec2(1.0 / 256.0, 1.0 / 512.0);
const float SLACK = 1.0 / 4096.0;
const float BEVEL_W = 2.0;
${ys}

// Exact signed distance to a tapered capsule (hull of two discs). g = unit gradient,
// rl = local radius (for the shading dome). Requires |b-a| > |ra-rb| (batch.js guarantees it).
float sdCapsule(vec2 p, vec2 a, vec2 b, float ra, float rb, out vec2 g, out float rl) {
  vec2 ab = b - a;
  float len = length(ab);
  vec2 t = ab / len;
  vec2 n = vec2(-t.y, t.x);
  vec2 q = p - a;
  float y = dot(q, t);
  float xs = dot(q, n);
  float x = abs(xs);
  float sx = xs < 0.0 ? -1.0 : 1.0;
  float s = (ra - rb) / len;
  float c = sqrt(max(0.0, 1.0 - s * s));
  float k = c * y - s * x;
  float d;
  vec2 gl;
  if (k < 0.0) {
    float l = length(vec2(x, y));
    d = l - ra;
    gl = l > 1e-5 ? vec2(x, y) / l : vec2(0.0);
    rl = ra;
  } else if (k > c * len) {
    vec2 e = vec2(x, y - len);
    float l = length(e);
    d = l - rb;
    gl = l > 1e-5 ? e / l : vec2(0.0);
    rl = rb;
  } else {
    d = c * x + s * y - ra;
    gl = vec2(c, s);
    rl = mix(ra, rb, clamp(k / max(c * len, 1e-5), 0.0, 1.0));
  }
  g = n * (gl.x * sx) + t * gl.y;
  return d;
}

float capsuleD(vec2 p) {
  vec2 g; float rl;
  return sdCapsule(p, v_g0.xy, v_g0.zw, v_g1.x, v_g1.y, g, rl);
}

float ellipseF(vec2 q, vec2 r) { vec2 k = q / r; return dot(k, k); }

void main() {
  vec2 p = gl_FragCoord.xy;       // buffer px centre (y down)
  vec2 pb = p + BIAS;
  int flags = v_style.z;
  int type = flags & 15;
  int shade = (flags >> 4) & 3;
  bool wantOutline = (flags & 64) != 0;
  bool assist = (flags & 128) != 0;
  int flags1 = v_style.w;

  float d = 0.0;        // signed distance (<= 0 inside), exact enough for the 1 px bands
  vec2 g = vec2(0.0);   // outward unit gradient
  float R = v_param;    // dome half-width
  bool edge = false;    // pixel has a 4-neighbour outside the shape

  if (type == T_RECT) {
    vec2 lo = v_g0.xy, hi = v_g0.zw;
    if (p.x < lo.x || p.y < lo.y || p.x >= hi.x || p.y >= hi.y) discard;
    vec2 dq = max(lo - p, p - hi);
    vec2 sg = vec2(p.x * 2.0 < lo.x + hi.x ? -1.0 : 1.0, p.y * 2.0 < lo.y + hi.y ? -1.0 : 1.0);
    if (dq.x > dq.y) { d = dq.x; g = vec2(sg.x, 0.0); } else { d = dq.y; g = vec2(0.0, sg.y); }
    edge = p.x - 1.0 < lo.x || p.y - 1.0 < lo.y || p.x + 1.0 >= hi.x || p.y + 1.0 >= hi.y;
  } else if (type == T_RECT_ROT) {
    vec2 ax = v_g1.xy, ay = vec2(-v_g1.y, v_g1.x);
    vec2 q = pb - v_g0.xy;
    vec2 ql = vec2(dot(q, ax), dot(q, ay));
    vec2 dq = abs(ql) - v_g0.zw;
    if (max(dq.x, dq.y) > SLACK) discard;
    if (dq.x > dq.y) { d = dq.x; g = ax * (ql.x < 0.0 ? -1.0 : 1.0); }
    else { d = dq.y; g = ay * (ql.y < 0.0 ? -1.0 : 1.0); }
    float m = max(abs(ax.x), abs(ax.y));
    edge = max(dq.x, dq.y) + m > SLACK;
  } else if (type == T_LINE) {
    if (!((flags1 & 16) != 0 ? thinChain(p, v_g0.xy, v_g0.zw) : thinLine(p, v_g0.xy, v_g0.zw, (flags1 & 32) != 0))) discard;
    wantOutline = false;
  } else if (type == T_CAPSULE) {
    float rl;
    d = sdCapsule(pb, v_g0.xy, v_g0.zw, v_g1.x, v_g1.y, g, rl);
    R = rl;
    if (d > SLACK) {
      if (!(assist && ((flags1 & 16) != 0 ? thinChain(p, v_g0.xy, v_g0.zw) : thinLine(p, v_g0.xy, v_g0.zw, false)))) discard;
      d = 0.0; g = vec2(0.0); edge = true;
    } else if (wantOutline) {
      edge = capsuleD(pb + vec2(1.0, 0.0)) > SLACK || capsuleD(pb - vec2(1.0, 0.0)) > SLACK
          || capsuleD(pb + vec2(0.0, 1.0)) > SLACK || capsuleD(pb - vec2(0.0, 1.0)) > SLACK;
    }
  } else if (type == T_CIRCLE) {
    vec2 q = p - v_g0.xy;
    float r = v_g0.z, r2 = r * r;
    float l2 = dot(q, q);
    if (l2 > r2) discard;
    float l = sqrt(l2);
    d = l - r;
    g = l > 1e-5 ? q / l : vec2(0.0);
    R = r;
    vec2 qa = abs(q) + 1.0;   // the farther of the two neighbours on each axis
    edge = qa.x * qa.x + q.y * q.y > r2 || q.x * q.x + qa.y * qa.y > r2;
  } else if (type == T_ELLIPSE) {
    vec2 ax = v_g1.xy, ay = vec2(-v_g1.y, v_g1.x);
    vec2 q = p - v_g0.xy;
    vec2 ql = vec2(dot(q, ax), dot(q, ay));
    vec2 r = v_g0.zw;
    float f = ellipseF(ql, r);
    if (f > 1.0) discard;
    float k1 = sqrt(f);
    vec2 gq = ql / (r * r);
    float k2 = length(gq);
    d = k2 > 1e-6 ? k1 * (k1 - 1.0) / k2 : -min(r.x, r.y);
    vec2 gl = k2 > 1e-6 ? gq / k2 : vec2(0.0);
    g = ax * gl.x + ay * gl.y;
    R = min(r.x, r.y);
    if (shade == 1) { d = (k1 - 1.0) * R; }   // dome from the implicit function: smooth on any aspect
    // neighbours along world x / y expressed in the ellipse frame
    vec2 ex = vec2(ax.x, ay.x), ey = vec2(ax.y, ay.y);
    edge = ellipseF(ql + ex, r) > 1.0 || ellipseF(ql - ex, r) > 1.0
        || ellipseF(ql + ey, r) > 1.0 || ellipseF(ql - ey, r) > 1.0;
  } else {
    // convex polygon: 3 or 4 half-planes; flags1 bits 0..3 mark edges that are real silhouette
    // edges (fan-internal edges do not outline or bevel)
    vec2 V[4] = vec2[4](v_g0.xy, v_g0.zw, v_g1.xy, v_g1.zw);
    int n = type == T_TRI ? 3 : 4;
    float dmax = -1e9, dext = -1e9, band = -1e9;
    for (int i = 0; i < 4; i++) {
      if (i >= n) break;
      vec2 va = V[i];
      vec2 vb = V[i + 1 == n ? 0 : i + 1];
      vec2 e = vb - va;
      float l = length(e);
      if (l < 1e-6) continue;
      vec2 nn = vec2(e.y, -e.x) / l;
      float di = dot(pb - va, nn);
      dmax = max(dmax, di);
      if (((flags1 >> i) & 1) != 0) {
        if (di > dext) { dext = di; g = nn; }
        band = max(band, di + max(abs(nn.x), abs(nn.y)));
      }
    }
    if (dmax > SLACK) discard;
    d = min(dext, 0.0);
    edge = band > SLACK;
  }

  vec3 col = v_color.rgb;
  float emis = float(v_style.y);
  if (wantOutline && edge) { col = v_outline; emis = 0.0; }

  vec2 nrm = vec2(0.0);
  if (shade == 1) nrm = g * clamp(1.0 + d / max(R, 0.5), 0.0, 1.0);
  else if (shade == 2) nrm = g * clamp(1.0 + d / min(max(R, 0.5), BEVEL_W), 0.0, 1.0);

  float z = float(v_style.x) / 255.0;
  o_albedo = vec4(col, v_color.a);
  o_aux = vec4(z, emis / 255.0, (nrm * 127.0 + 128.0) / 255.0);
  o_mat = vec4(v_mat, 0.0, 0.0, 0.0);
  gl_FragDepth = z;
}
`});function aa(t){let e={...t},n=0;t.z!==void 0&&(n|=wo,e._zb=dn(t.z)),t.occ!==void 0&&(n|=ai,e._occ=bo(t.occ)),t.emis!==void 0&&(n|=ri,e._emis=bo(t.emis)),t.shade!==void 0&&(n|=oi,e._shade=t.shade==="round"?1:t.shade==="bevel"?2:0),t.outline!==void 0&&(n|=ii,e._outline=t.outline===null||t.outline===!1||t.outline<0?-1:t.outline|0);let r=A1(t);return r!==-2&&(n|=si,e._egi=r),t.mat!==void 0&&(n|=li,e._mat=Yr(t.mat)),e._m=n,Object.freeze(e)}var g1,ks,Jo,xo,ti,b1,Wl,Rr,go,ca,bo,_1,v1,yo,ei,wa,ni,_s,mr,ga,pr,vs,xr,Mo,Ir,mf,k1,A1,wo,ai,ri,oi,ii,si,li,Hl,_o,As,Kn=Je(()=>{ur();Yn();fn();df();g1=dn(zn.ACTOR),ks=12,Jo=ks*4,xo=64<<16,ti=8388608,b1=16<<24,Wl=32<<24,Rr=.75,go=6,ca=(t,e)=>t>>16&255|t&65280|(t&255)<<16|e<<24,bo=t=>t===!0?255:t<0?0:t>255?255:t|0,_1=t=>{let e=t.z;return e!==void 0?dn(e):-1},v1=t=>{let e=t.emis;return e!==void 0?bo(e):-1},yo=new Float64Array(2),ei=0,wa=1,ni=2,_s=3,mr=4,ga=5,pr=6,vs=7,xr=8,Mo=9,Ir=10,mf=14,k1=t=>1+Math.round((t<0?0:t>255?255:t)*mf/255),A1=t=>t.emisGI!==void 0?t.emisGI===null||t.emisGI===!1||t.emisGI<0?-1:t.emisGI>255?255:t.emisGI|0:t.noGI!==void 0?t.noGI?0:-1:-2,wo=1,ai=2,ri=4,oi=8,ii=16,si=32,li=64;Hl=class{constructor(e){this._m=0,this._zb=0,this._occ=0,this._emis=0,this._shade=0,this._outline=-1,this._egi=-1,this._mat=0,this._v=new Float64Array(3),this._sh="flat",this._ol=null,this._eg=null,e&&(e.z!==void 0&&(this.z=e.z),e.occ!==void 0&&(this.occ=e.occ),e.emis!==void 0&&(this.emis=e.emis),e.shade!==void 0&&(this.shade=e.shade),e.outline!==void 0&&(this.outline=e.outline),e.mat!==void 0&&(this.mat=e.mat),e.emisGI!==void 0?this.emisGI=e.emisGI:e.noGI!==void 0&&(this.noGI=e.noGI))}get z(){return this._m&wo?this._v[0]:void 0}set z(e){if(e===void 0){this._m&=~wo;return}this._m|=wo,this._v[0]=e,this._zb=dn(e)}get zb(){return this._zb}set zb(e){this._m|=wo,this._zb=e|0,this._v[0]=(e|0)/255}get mat(){return this._m&li?this._mat:void 0}set mat(e){if(e===void 0){this._m&=~li;return}this._m|=li,this._mat=Yr(e)}get occ(){return this._m&ai?this._v[1]:void 0}set occ(e){if(e===void 0){this._m&=~ai;return}this._m|=ai,this._v[1]=e===!0?255:+e,this._occ=bo(e)}get emis(){return this._m&ri?this._v[2]:void 0}set emis(e){if(e===void 0){this._m&=~ri;return}this._m|=ri,this._v[2]=e===!0?255:+e,this._emis=bo(e)}get shade(){return this._m&oi?this._sh:void 0}set shade(e){if(e===void 0){this._m&=~oi;return}this._m|=oi,this._sh=e,this._shade=e==="round"?1:e==="bevel"?2:0}get outline(){return this._m&ii?this._ol:void 0}set outline(e){if(e===void 0){this._m&=~ii;return}this._m|=ii,this._ol=e,this._outline=e===null||e===!1||e<0?-1:e|0}get emisGI(){return this._m&si?this._eg:void 0}set emisGI(e){if(e===void 0){this._m&=~si;return}this._m|=si,this._eg=e,this._egi=e===null||e===!1||e<0?-1:e>255?255:e|0}get noGI(){}set noGI(e){e!==void 0&&(this.emisGI=e?0:null)}},_o=t=>new Hl(t),As=class{constructor(e=4096){this._cap=e,this._defZB=g1,this._buf=new ArrayBuffer(e*Jo),this._f=new Float32Array(this._buf),this._u=new Uint32Array(this._buf),this.count=0,this.lastCount=0,this._scratch=new Float32Array(256),this._sx=new Float32Array(128),this._sy=new Float32Array(128),this._sw=new Float64Array(128),this._lb=new Float64Array(go*64),this.hasEmissive=!1,this._uploaded=0,this._s=new Int32Array(12),this._s[mr]=-1,this._s[xr]=-1,this.resetStyle(),this._gl=null,this._prog=null,this._vao=null,this._vbo=null}get defaultZ(){return this._defZB/255}set defaultZ(e){this._defZB=dn(e)}resetStyle(){return this._s[ei]=this._defZB,this._s[vs]=0,this._s[ni]=0,this._s[_s]=0,this._s[mr]=-1,this._s[xr]=-1,this._s[Mo]=0,this._restyle(),this}style(e){let n=e._m;if(n!==void 0){let f=e;return n&wo&&(this._s[ei]=f._zb),n&ai&&(this._s[vs]=f._occ),n&ri&&(this._s[ni]=f._emis),n&oi&&(this._s[_s]=f._shade),n&ii&&(this._s[mr]=f._outline),n&si&&(this._s[xr]=f._egi),n&li&&(this._s[Mo]=f._mat),this._restyle(),this}let r=e,a=this._s,o=r.occ,s=r.shade,i=r.outline,l=r.emisGI;if("z"in r){let f=_1(r);f>=0&&(a[ei]=f)}if(o!==void 0&&(a[vs]=bo(o)),"emis"in r){let f=v1(r);f>=0&&(a[ni]=f)}if(s!==void 0&&(a[_s]=s==="round"?1:s==="bevel"?2:0),i!==void 0&&(a[mr]=i===null||i===!1||i<0?-1:i),l!==void 0)a[xr]=l===null||l===!1||l<0?-1:l>255?255:l|0;else{let f=r.noGI;f!==void 0&&(a[xr]=f?0:-1)}let c=r.mat;return c!==void 0&&(a[Mo]=Yr(c)),this._restyle(),this}styleZ(e,n){return this.style(e),this._s[ei]=n|0,this._restyle(),this}_restyle(){this._s[wa]=this._s[xr]>=0?k1(this._s[xr]):this._s[vs],this._s[ga]=(this._s[ei]|this._s[ni]<<8|this._s[_s]<<20|(this._s[mr]>=0?xo:0))>>>0,this._s[Ir]=this._s[Mo]<<24,this._s[pr]=this._s[mr]>=0?ca(this._s[mr],this._s[Mo]>0?this._s[Mo]:255):this._s[Ir]}_next(){return this.count===this._cap&&this._grow(),(this._s[xr]<0?this._s[ni]!==0:this._s[xr]>0)&&(this.hasEmissive=!0),this.count++*ks}_grow(){let e=this._cap*2,n=new ArrayBuffer(e*Jo);new Uint32Array(n).set(this._u),this._buf=n,this._f=new Float32Array(n),this._u=new Uint32Array(n),this._cap=e}hash(){let e=this._u,n=this.count*ks,r=2166136261^this.count,a=0;for(let o=0;o<n;o++){let s=e[o];r=Math.imul(r^s,16777619),a=a+Math.imul(s^o,2654435761)|0}return(r^a>>>7^Math.imul(a,2246822507))&1073741823}clear(){return this.count=0,this.hasEmissive=!1,this}rect(e,n,r,a,o,s=0){if(r<0&&(e+=r,r=-r),a<0&&(n+=a,a=-a),r===0||a===0)return this;let i=this._next(),l=this._f,c=this._u;return s===0?(l[i]=e,l[i+1]=n,l[i+2]=e+r,l[i+3]=n+a,l[i+4]=0,l[i+5]=0,l[i+6]=0,l[i+7]=0,c[i+9]=(this._s[ga]|ql<<16)>>>0):(l[i]=e+r*.5,l[i+1]=n+a*.5,l[i+2]=r*.5,l[i+3]=a*.5,l[i+4]=Math.cos(s),l[i+5]=Math.sin(s),l[i+6]=0,l[i+7]=0,c[i+9]=(this._s[ga]|lf<<16)>>>0),c[i+8]=ca(o,this._s[wa]),c[i+10]=this._s[pr],l[i+11]=(r<a?r:a)*.5,this}pixel(e,n,r){let a=this._next(),o=this._f,s=this._u;return e=Math.floor(e),n=Math.floor(n),o[a]=e,o[a+1]=n,o[a+2]=e+1,o[a+3]=n+1,o[a+4]=0,o[a+5]=0,o[a+6]=0,o[a+7]=0,s[a+8]=ca(r,this._s[wa]),s[a+9]=(this._s[ga]&~xo|ql<<16)>>>0,s[a+10]=this._s[Ir],o[a+11]=.5,this}line(e,n,r,a,o,s){if(!(o>=0&&o<=4096))throw new RangeError(`r.batch.line(x0, y0, x1, y1, width, color): width ${o} is not a px width (PixelBuf.line takes color, width; r.batch.line takes width, color)`);return o>=1.5?this.capsule(e,n,r,a,o*.5,o*.5,s):(this._thin(e,n,r,a,ca(s,this._s[wa]),this._s[ga]),this)}_thin(e,n,r,a,o,s){let i=r-e,l=a-n,c=0;if(Math.abs(i)>=Math.abs(l)?i<0:l<0){let m=e;e=r,r=m,m=n,n=a,a=m,c=Wl}let f=this._next(),u=this._f,h=this._u;u[f]=e,u[f+1]=n,u[f+2]=r,u[f+3]=a,u[f+4]=0,u[f+5]=0,u[f+6]=0,u[f+7]=0,h[f+8]=o,h[f+9]=(s&~(xo|ti)|ws<<16|c)>>>0,h[f+10]=this._s[Ir],u[f+11]=.5}capsule(e,n,r,a,o,s,i){return this._capsule(e,n,r,a,o,s,ca(i,this._s[wa]),this._s[ga],this._s[pr],0,!0),this}_capsule(e,n,r,a,o,s,i,l,c,f,u){o<0&&(o=0),s<0&&(s=0);let h=o>s?o:s;if(h<Rr){u&&this._thin(e,n,r,a,i,(l|f)>>>0);return}let m=r-e,d=a-n,g=o-s;if(m*m+d*d<=g*g+1e-6){o>=s?this._circle(e,n,o,i,l,c):this._circle(r,a,s,i,l,c);return}let y=this._next(),M=this._f,E=this._u;M[y]=e,M[y+1]=n,M[y+2]=r,M[y+3]=a,M[y+4]=o,M[y+5]=s,M[y+6]=0,M[y+7]=0,E[y+8]=i,E[y+9]=(l|gs<<16|f|(u&&(o<Rr||s<Rr)?ti:0))>>>0,E[y+10]=c,M[y+11]=h}circle(e,n,r,a){return r<Rr?this.pixel(e,n,a):(this._circle(e,n,r,ca(a,this._s[wa]),this._s[ga],this._s[pr]),this)}_circle(e,n,r,a,o,s){let i=this._next(),l=this._f,c=this._u;l[i]=e,l[i+1]=n,l[i+2]=r,l[i+3]=0,l[i+4]=0,l[i+5]=0,l[i+6]=0,l[i+7]=0,c[i+8]=a,c[i+9]=(o|bs<<16)>>>0,c[i+10]=s,l[i+11]=r}ellipse(e,n,r,a,o,s){r<.5&&(r=.5),a<.5&&(a=.5);let i=this._next(),l=this._f,c=this._u;return l[i]=e,l[i+1]=n,l[i+2]=r,l[i+3]=a,l[i+4]=o?Math.cos(o):1,l[i+5]=o?Math.sin(o):0,l[i+6]=0,l[i+7]=0,c[i+8]=ca(s,this._s[wa]),c[i+9]=(this._s[ga]|cf<<16)>>>0,c[i+10]=this._s[pr],l[i+11]=r<a?r:a,this}tri(e,n,r,a,o,s,i){let l=(r-e)*(s-n)-(o-e)*(a-n);if(l===0)return this;let c=r-e,f=a-n,u=o-r,h=s-a,m=e-o,d=n-s,g=Math.sqrt(c*c+f*f)+Math.sqrt(u*u+h*h)+Math.sqrt(m*m+d*d),y=ca(i,this._s[wa]);return yo[1]=Math.abs(l)/g,l>0?this._poly3(e,n,r,a,o,s,y,7):this._poly3(e,n,o,s,r,a,y,7),this}quad(e,n,r,a,o,s,i,l,c){let f=e*a-r*n+(r*s-o*a)+(o*l-i*s)+(i*n-e*l);if(f===0)return this;let u=r-e,h=a-n,m=o-r,d=s-a,g=i-o,y=l-s,M=e-i,E=n-l,x=Math.sqrt(u*u+h*h)+Math.sqrt(m*m+d*d)+Math.sqrt(g*g+y*y)+Math.sqrt(M*M+E*E),p=ca(c,this._s[wa]);return yo[1]=Math.abs(f)/x,f>0?this._poly4(e,n,r,a,o,s,i,l,p,15):this._poly4(e,n,i,l,o,s,r,a,p,15),this}_poly3(e,n,r,a,o,s,i,l){let c=this._next(),f=this._f,u=this._u;f[c]=e,f[c+1]=n,f[c+2]=r,f[c+3]=a,f[c+4]=o,f[c+5]=s,f[c+6]=o,f[c+7]=s,u[c+8]=i,u[c+9]=(this._s[ga]|$l<<16|l<<24)>>>0,u[c+10]=this._s[pr],f[c+11]=yo[1]}_poly4(e,n,r,a,o,s,i,l,c,f){let u=this._next(),h=this._f,m=this._u;h[u]=e,h[u+1]=n,h[u+2]=r,h[u+3]=a,h[u+4]=o,h[u+5]=s,h[u+6]=i,h[u+7]=l,m[u+8]=c,m[u+9]=(this._s[ga]|Gl<<16|f<<24)>>>0,m[u+10]=this._s[pr],h[u+11]=yo[1]}_load(e){let n=e.length;if(n===0)return 0;if(ArrayBuffer.isView(e))return this._scratch.length<n&&(this._scratch=new Float32Array(n*2)),this._scratch.set(e),n>>1;let r=e[0];if(typeof r=="number")return this._scratch.length<n&&(this._scratch=new Float32Array(n*2)),this._scratch.set(e),n>>1;let a=n;this._scratch.length<a*2&&(this._scratch=new Float32Array(a*4));let o=this._scratch;if(r.length!==void 0)for(let s=0;s<a;s++){let i=e[s];o[s*2]=i[0],o[s*2+1]=i[1]}else for(let s=0;s<a;s++){let i=e[s];o[s*2]=i.x,o[s*2+1]=i.y}return a}poly(e,n){let r=this._load(e);if(r<3)return this;let a=this._scratch,o=0,s=0;for(let h=0,m=r-1;h<r;m=h++){o+=a[m*2]*a[h*2+1]-a[h*2]*a[m*2+1];let d=a[h*2]-a[m*2],g=a[h*2+1]-a[m*2+1];s+=Math.sqrt(d*d+g*g)}if(o===0)return this;let i=ca(n,this._s[wa]),l=Math.abs(o)/s;if(o<0)for(let h=0,m=r-1;h<m;h++,m--){let d=a[h*2];a[h*2]=a[m*2],a[m*2]=d,d=a[h*2+1],a[h*2+1]=a[m*2+1],a[m*2+1]=d}let c=this._s[ga],f=this._s[pr],u=1;for(;u+2<r;){let h=6|(u===1?1:0)|(u+2===r-1?8:0),m=u*2,d=this._next(),g=this._f,y=this._u;g[d]=a[0],g[d+1]=a[1],g[d+2]=a[m],g[d+3]=a[m+1],g[d+4]=a[m+2],g[d+5]=a[m+3],g[d+6]=a[m+4],g[d+7]=a[m+5],y[d+8]=i,y[d+9]=(c|Gl<<16|h<<24)>>>0,y[d+10]=f,g[d+11]=l,u+=2}if(u+1<r){let h=u*2,m=this._next(),d=this._f,g=this._u;d[m]=a[0],d[m+1]=a[1],d[m+2]=a[h],d[m+3]=a[h+1],d[m+4]=a[h+2],d[m+5]=a[h+3],d[m+6]=a[h+2],d[m+7]=a[h+3],g[m+8]=i,g[m+9]=(c|$l<<16|(6|(u===1?1:0))<<24)>>>0,g[m+10]=f,d[m+11]=l}return this}strip(e,n,r){let a=this._load(e);if(a<2)return this;this._sx.length<a&&(this._sx=new Float32Array(a*2),this._sy=new Float32Array(a*2));let o=this._scratch,s=this._sx,i=this._sy;for(let f=0;f<a;f++)s[f]=o[f*2],i[f]=o[f*2+1];if(typeof n=="number")return this.polyline(s,i,a,n,r);let l=typeof n=="function"?a:n.length;this._sw.length<(l>a?l:a)&&(this._sw=new Float64Array((l>a?l:a)*2));let c=this._sw;if(typeof n=="function"){let f=1/(a-1);c[0]=n(0);for(let u=1;u<a;u++)c[u]=n(u*f)}else c.set(n);return this.polyline(s,i,a,c,r)}polyline(e,n,r,a,o,s=0){if(r<2)return this;if(!ArrayBuffer.isView(e)||!ArrayBuffer.isView(n)){let u=e.length>n.length?e.length:n.length;this._sx.length<u&&(this._sx=new Float32Array(u*2),this._sy=new Float32Array(u*2)),this._sx.set(e),this._sy.set(n),e=this._sx,n=this._sy}if(typeof a!="number"&&!ArrayBuffer.isView(a)){let u=a.length;this._sw.length<u&&(this._sw=new Float64Array(u*2)),this._sw.set(a),a=this._sw}let i=ca(o,this._s[wa]),l=(this._s[ga]&~xo)>>>0,c=r>2?b1:0,f=typeof a=="number"?null:a;return yo[0]=typeof a=="number"?a:0,this._s[mr]>=0?(this._chainXY(e,n,r,s,f,ca(this._s[mr],this._s[wa]),(l&-65281)>>>0,c,0,!0),this._chainXY(e,n,r,s,f,i,l,c,1,!1)):this._chainXY(e,n,r,s,f,i,l,c,0,!0),this}_chainXY(e,n,r,a,o,s,i,l,c,f){let u=((i|l)&~(xo|ti))>>>0,h=yo[0]*.5-c,m=Math.max(0,o!==null?o[a]*.5-c:h);for(let d=0;d+1<r;d++){let g=a+d,y=Math.max(0,o!==null?o[g+1]*.5-c:h),M=e[g],E=n[g],x=e[g+1],p=n[g+1],b=m>y?m:y,w=x-M,T=p-E,O=m-y;if(b<Rr){if(f){let v=0;if(Math.abs(w)>=Math.abs(T)?w<0:T<0){let j=M;M=x,x=j,j=E,E=p,p=j,v=Wl}let Y=this._next(),N=this._f,R=this._u;N[Y]=M,N[Y+1]=E,N[Y+2]=x,N[Y+3]=p,N[Y+4]=0,N[Y+5]=0,N[Y+6]=0,N[Y+7]=0,R[Y+8]=s,R[Y+9]=(u|ws<<16|v)>>>0,R[Y+10]=this._s[Ir],N[Y+11]=.5}}else if(w*w+T*T<=O*O+1e-6){let v=this._next(),Y=this._f,N=this._u;Y[v]=m>=y?M:x,Y[v+1]=m>=y?E:p,Y[v+2]=b,Y[v+3]=0,Y[v+4]=0,Y[v+5]=0,Y[v+6]=0,Y[v+7]=0,N[v+8]=s,N[v+9]=(i|bs<<16)>>>0,N[v+10]=this._s[Ir],Y[v+11]=b}else{let v=this._next(),Y=this._f,N=this._u;Y[v]=M,Y[v+1]=E,Y[v+2]=x,Y[v+3]=p,Y[v+4]=m,Y[v+5]=y,Y[v+6]=0,Y[v+7]=0,N[v+8]=s,N[v+9]=(i|gs<<16|l|(f&&(m<Rr||y<Rr)?ti:0))>>>0,N[v+10]=this._s[Ir],Y[v+11]=b}m=y}}lines(e,n,r=-1,a=0){if(!ArrayBuffer.isView(e)){let u=e.length;this._lb.length<u&&(this._lb=new Float64Array(u*2)),this._lb.set(e),e=this._lb}let o=this._s[wa],s=this._s[ga],i=this._s[pr],l=(s&~(xo|ti))>>>0,c=r>=0,f=c?ca(r|0,o):0;for(let u=0;u<n;u++){let h=(a+u)*go,m=e[h],d=e[h+1],g=e[h+2],y=e[h+3],M=e[h+4]*.5,E=c?f:ca(e[h+5]|0,o),x=g-m,p=y-d;if(M<Rr){let b=0;if(Math.abs(x)>=Math.abs(p)?x<0:p<0){let v=m;m=g,g=v,v=d,d=y,y=v,b=Wl}let w=this._next(),T=this._f,O=this._u;T[w]=m,T[w+1]=d,T[w+2]=g,T[w+3]=y,T[w+4]=0,T[w+5]=0,T[w+6]=0,T[w+7]=0,O[w+8]=E,O[w+9]=(l|ws<<16|b)>>>0,O[w+10]=this._s[Ir],T[w+11]=.5}else if(x*x+p*p<=1e-6){let b=this._next(),w=this._f,T=this._u;w[b]=m,w[b+1]=d,w[b+2]=M,w[b+3]=0,w[b+4]=0,w[b+5]=0,w[b+6]=0,w[b+7]=0,T[b+8]=E,T[b+9]=(s|bs<<16)>>>0,T[b+10]=i,w[b+11]=M}else{let b=this._next(),w=this._f,T=this._u;w[b]=m,w[b+1]=d,w[b+2]=g,w[b+3]=y,w[b+4]=M,w[b+5]=M,w[b+6]=0,w[b+7]=0,T[b+8]=E,T[b+9]=(s|gs<<16)>>>0,T[b+10]=i,w[b+11]=M}}return this}init(e){this._gl=e,this._prog=De(e,uf,hf,"batch"),this._vao=e.createVertexArray(),this._vbo=e.createBuffer(),e.bindVertexArray(this._vao),e.bindBuffer(e.ARRAY_BUFFER,this._vbo);let n=(r,a,o,s,i,l=!1)=>{e.enableVertexAttribArray(r),l?e.vertexAttribIPointer(r,a,o,Jo,i):e.vertexAttribPointer(r,a,o,s,Jo,i),e.vertexAttribDivisor(r,1)};n(0,4,e.FLOAT,!1,0),n(1,4,e.FLOAT,!1,16),n(2,4,e.UNSIGNED_BYTE,!0,32),n(3,4,e.UNSIGNED_BYTE,!1,36,!0),n(4,4,e.UNSIGNED_BYTE,!0,40),n(5,1,e.FLOAT,!1,44),e.bindVertexArray(null),e.bindBuffer(e.ARRAY_BUFFER,null)}flush(e,n,r,a){let o=this._gl,s=this.count;return this.lastCount=s,!o||!this._prog||s===0?0:(o.bindVertexArray(this._vao),o.bindBuffer(o.ARRAY_BUFFER,this._vbo),o.bufferData(o.ARRAY_BUFFER,this._cap*Jo,o.STREAM_DRAW),o.bufferSubData(o.ARRAY_BUFFER,0,this._u,0,s*ks),o.useProgram(this._prog.program),o.uniform2f(this._prog.loc.u_origin,e,n),o.uniform2f(this._prog.loc.u_bufSize,r,a),o.drawArraysInstanced(o.TRIANGLE_STRIP,0,4,s),o.bindVertexArray(null),this._uploaded=s,s)}redraw(e,n,r,a){let o=this._gl,s=this._uploaded<this.count?this._uploaded:this.count;return!o||!this._prog||s===0?0:(o.bindVertexArray(this._vao),o.useProgram(this._prog.program),o.uniform2f(this._prog.loc.u_origin,e,n),o.uniform2f(this._prog.loc.u_bufSize,r,a),o.drawArraysInstanced(o.TRIANGLE_STRIP,0,4,s),o.bindVertexArray(null),s)}dispose(){let e=this._gl;e&&(this._prog&&e.deleteProgram(this._prog.program),this._vao&&e.deleteVertexArray(this._vao),this._vbo&&e.deleteBuffer(this._vbo),this._prog=null,this._vao=null,this._vbo=null,this._gl=null)}}});function xf(t,e){Vl.set(t,e),ci.delete(t),vo.delete(t)}function T1(t){return[yr(t>>16&255),yr(t>>8&255),yr(t&255)]}function yf(t,e,n){let r=Math.cbrt(.4122214708*t+.5363325363*e+.0514459929*n),a=Math.cbrt(.2119034982*t+.6806995451*e+.1073969566*n),o=Math.cbrt(.0883024619*t+.2817188376*e+.6299787005*n);Mr[0]=.2104542553*r+.793617785*a-.0040720468*o,Mr[1]=1.9779984951*r-2.428592205*a+.4505937099*o,Mr[2]=.0259040371*r+.7827717662*a-.808675766*o}function Mf(t,e={}){let n=typeof performance<"u"?()=>performance.now():()=>0,r=e.size??64,a=e.maxDitherDist??.25,o=e.deadZone??.08,s=e.chromaWeight??4,i=Math.min(256,t.length);if(i<1)throw new Error("[palette] empty palette");let l=n(),c=new Uint8Array(256*4),f=new Float64Array(i*3);for(let j=0;j<i;j++){let L=t[j],V=L>>16&255,q=L>>8&255,U=L&255;c[j*4]=V,c[j*4+1]=q,c[j*4+2]=U,c[j*4+3]=255,yf(yr(V),yr(q),yr(U)),f[j*3]=Mr[0],f[j*3+1]=Mr[1],f[j*3+2]=Mr[2]}let u=Array.from({length:i},(j,L)=>L).sort((j,L)=>f[j*3]-f[L*3]),h=new Float64Array(i),m=new Float64Array(i),d=new Float64Array(i),g=new Int32Array(i);for(let j=0;j<i;j++){let L=u[j];h[j]=f[L*3],m[j]=f[L*3+1],d[j]=f[L*3+2],g[j]=L}let y=new Int32Array(i+1),M=[],E=[];for(let j=0;j<i;j++){y[j]=M.length;for(let L=0;L<i;L++){if(L===j)continue;let V=f[j*3]-f[L*3],q=(f[j*3+1]-f[L*3+1])*s,U=(f[j*3+2]-f[L*3+2])*s,H=V*V+q*q+U*U;if(H>1e-10&&H<=a*a){let _=f[L*3]-f[j*3],k=f[L*3+1]-f[j*3+1],S=f[L*3+2]-f[j*3+2];M.push(L),E.push(_,k,S,_*_+k*k+S*S)}}}y[i]=M.length;let x=Int32Array.from(M),p=Float64Array.from(E),b=new Float64Array(r);for(let j=0;j<r;j++){let L=(j+.5)/r;b[j]=L<=.04045?L/12.92:Math.pow((L+.055)/1.055,2.4)}let w=new Uint8Array(r*r*r*4),T={size:r,data:w,palette:c,count:i,buildMs:0},O=0,v=!1,Y=n()-l;function N(j){let L=j*r*r*4,V=b[j];for(let q=0;q<r;q++){let U=b[q],H=-1;for(let _=0;_<r;_++,L+=4){let k=b[_],S=Math.cbrt(.4122214708*k+.5363325363*U+.0514459929*V),I=Math.cbrt(.2119034982*k+.6806995451*U+.1073969566*V),W=Math.cbrt(.0883024619*k+.2817188376*U+.6299787005*V),$=.2104542553*S+.793617785*I-.0040720468*W,B=1.9779984951*S-2.428592205*I+.4505937099*W,Z=.0259040371*S+.7827717662*I-.808675766*W,A=0,F=i;for(;A<F;){let kt=A+F>>1;h[kt]<$?A=kt+1:F=kt}let D=A,K=A-1,rt=0,Mt=1/0;if(H>=0){let kt=f[H*3]-$,$t=B-f[H*3+1],xt=Z-f[H*3+2];Mt=(kt*kt+$t*$t+xt*xt)*(1+1e-12)+1e-300}for(;;){let kt=!1;if(D<i){let $t=h[D]-$;if($t*$t<Mt){let xt=B-m[D],Gt=Z-d[D],Q=$t*$t+xt*xt+Gt*Gt;Q<Mt&&(Mt=Q,rt=g[D]),D++,kt=!0}else D=i}if(K>=0){let $t=h[K]-$;if($t*$t<Mt){let xt=B-m[K],Gt=Z-d[K],Q=$t*$t+xt*xt+Gt*Gt;Q<Mt&&(Mt=Q,rt=g[K]),K--,kt=!0}else K=-1}if(!kt)break}H=rt;let St=rt,Nt=0,It=Mt,At=f[rt*3],tt=f[rt*3+1],zt=f[rt*3+2],at=$-At,dt=B-tt,vt=Z-zt;for(let kt=y[rt],$t=y[rt+1];kt<$t;kt++){let xt=kt*4,Gt=p[xt],Q=p[xt+1],lt=p[xt+2],ht=at*Gt+dt*Q+vt*lt;if(ht<=0)continue;let ct=ht/p[xt+3];ct>.5&&(ct=.5);let ot=At+Gt*ct-$,ft=tt+Q*ct-B,mt=zt+lt*ct-Z,wt=ot*ot+ft*ft+mt*mt;wt<It-1e-9&&(It=wt,St=x[kt],Nt=ct)}Nt<o&&(Nt=0),w[L]=rt,w[L+1]=St,w[L+2]=Math.round(Nt*510),w[L+3]=255}}}function R(){let j=L=>Math.min(r-1,L*r/255|0);for(let L=0;L<i;L++){let V=j(c[L*4]),q=j(c[L*4+1]),U=j(c[L*4+2]);for(let _=-1;_<=1;_++)for(let k=-1;k<=1;k++)for(let S=-1;S<=1;S++){let I=V+S,W=q+k,$=U+_;if(I<0||W<0||$<0||I>=r||W>=r||$>=r)continue;let B=(I+r*(W+r*$))*4;w[B]===L&&(w[B+2]=0)}let H=(V+r*(q+r*U))*4;w[H]=L,w[H+1]=L,w[H+2]=0}}return{lut:T,get done(){return v},get progress(){return v?1:O/(r+1)},step(j=1/0){if(v)return!0;let L=n();do N(O++);while(O<r&&n()-L<j);return O>=r&&(R(),v=!0),Y+=n()-L,T.buildMs=Y,v}}}function pf(t,e={}){let n=Mf(t,e);return n.step(1/0),n.lut}function wf(t,e={}){let n=typeof t=="string"?ci.get(t):Ts.get(t);if(n)return Promise.resolve(n);let r=vo.get(t);if(r)return r.promise;let a=typeof t=="string"?Vl.get(t):t;if(!a)return Promise.resolve(null);let o=Mf(a),s=e.sliceMs??4,i=(async()=>{for(;!o.done;){if(await S1(),vo.get(t)!==l)return typeof t=="string"?Yl(t):o.lut;o.step(s)}return gf(t,o.lut),o.lut})(),l={builder:o,promise:i};return vo.set(t,l),i}function gf(t,e){vo.delete(t),typeof t=="string"?ci.set(t,e):Ts.set(t,e)}function Yl(t){let e=vo.get(t);if(e)return e.builder.step(1/0),gf(t,e.builder.lut),e.builder.lut;if(typeof t=="string"){let r=ci.get(t);if(!r){let a=Vl.get(t);if(!a)return null;r=pf(a),ci.set(t,r)}return r}let n=Ts.get(t);return n||(n=pf(t),Ts.set(t,n)),n}function fi(t){return yf(yr(t>>16&255),yr(t>>8&255),yr(t&255)),[Mr[0],Mr[1],Mr[2]]}function Ss(t,e,n){let r=(t+.3963377774*e+.2158037573*n)**3,a=(t-.1055613458*e-.0638541728*n)**3,o=(t-.0894841775*e-1.291485548*n)**3,s=i=>{let l=i<=.0031308?i*12.92:1.055*Math.pow(Math.max(0,i),.4166666666666667)-.055;return Math.max(0,Math.min(255,Math.round(l*255)))};return s(4.0767416621*r-3.3077115913*a+.2309699292*o)<<16|s(-1.2684380046*r+2.6097574011*a-.3413193965*o)<<8|s(-.0041960863*r-.7034186147*a+1.707614701*o)}function Xn(t,e,n={}){if(!t||!t.length)throw new Error("rampFrom: at least one anchor");let r=Math.max(1,e|0),a=t.map(fi);if(a.length===1){let[i,l,c]=a[0],f=n.spread??.3,u=Math.max(.04,i-f),h=Math.min(.98,i+f),m=[];for(let d=0;d<r;d++){let g=r===1?.5:d/(r-1),y=u+(h-u)*g,M=1-Math.min(1,Math.abs(y-i)/Math.max(.001,f))*.6;m.push(Ss(y,l*M,c*M))}return m}let o=[],s=a.length-1;for(let i=0;i<r;i++){let l=r===1?0:i/(r-1)*s,c=Math.min(s-1,Math.floor(l)),f=l-c,u=a[c],h=a[c+1];o.push(Ss(u[0]+(h[0]-u[0])*f,u[1]+(h[1]-u[1])*f,u[2]+(h[2]-u[2])*f))}return o}function E1(t=16,e=.15,n=.96){let r=[];for(let a=0;a<t;a++)r.push(Ss(e+(n-e)*(t===1?0:a/(t-1)),0,0));return r}function bf(t){let e=z1(t);if(e.count>256)throw new Error(e.message);return e.colors}function z1(t,e={}){let n=[],r=new Set,a=[],o=y=>(y=y&16777215,r.has(y)?0:(r.add(y),n.push(y),1)),s=t&&t.names||[];(t&&t.ramps||[]).forEach((y,M)=>{let E=Array.isArray(y)?y:Xn(y.anchors,y.steps,{spread:y.spread}),x=0;for(let p of E)x+=o(p);a.push({name:s[M]??`ramp ${M}`,size:E.length,adds:x})});let i=0;for(let y of t&&t.colors||[])i+=o(y);if(i&&a.push({name:"colors",size:(t&&t.colors||[]).length,adds:i}),t&&t.grey){i=0;for(let y of E1(t.grey))i+=o(y);a.push({name:"grey",size:t.grey,adds:i})}let l=e.twin??.012,c=n.map(fi),f=0;for(let y=0;y<c.length;y++)for(let M=0;M<y;M++)if(Math.hypot(c[y][0]-c[M][0],c[y][1]-c[M][1],c[y][2]-c[M][2])<l){f++;break}let u=n.length,h=e.near??224,m=u<=256,d=[...a].sort((y,M)=>M.adds-y.adds).slice(0,5).map(y=>`${y.name} +${y.adds}`).join(", "),g=`palette: ${u} colours of 256 (${256-u} left)`;return u>h&&(g=(m?`palette: ${u} colours (near the cap: at most 256, ${256-u} left).`:`buildPalette: ${u} colours (at most 256: ${u-256} over).`)+` Biggest additions: ${d}. ${f} colours are near-twins of another (Oklab < ${l}). What to cut: fewer steps in mix / lit ramps (4\u20135 instead of 6\u20139); slice each ramp to the steps a plane really paints (body \xB1 2) before mixRamps / litRamp; mix ramps only for materials a light covers in BIG areas (props snap fine to their own ramps); one ramp per far plane, not per object; drop \`grey\` when the materials already hold neutrals.`),{count:u,left:256-u,colors:n,ramps:a,twins:f,ok:m,message:g}}function Kl(t,e={}){let n=e.exposure??1,r=e.tint??[1,1,1],a=e.shoulder??.6,o=e.contrast??1,s=e.saturation??1,i=[0,0,0];for(let f=0;f<3;f++){let u=Math.max(0,t[f]*n*r[f]);a<.999&&u>a&&(u=a+(1-a)*(1-Math.exp(-(u-a)/(1-a)))),u=Math.min(1,u),i[f]=u<=.0031308?u*12.92:1.055*Math.pow(u,1/2.4)-.055,i[f]=(i[f]-.5)*o+.5}let l=.2126*i[0]+.7152*i[1]+.0722*i[2],c=0;for(let f=0;f<3;f++)c=c<<8|Math.max(0,Math.min(255,Math.round((l+(i[f]-l)*s)*255)));return c}function F1(t,e,n={}){let r=n.fill??[.1,.1,.1],a=Math.max(2,n.steps??6),o=Math.max(2,n.levels??12),s=n.litClamp??.7,i=t.length,l=Math.round((n.from??.15)*(i-1)),c=Math.round((n.to??.85)*(i-1)),f=[];for(let d=Math.min(l,c);d<=Math.max(l,c);d++){let g=T1(t[d]);for(let y=0;y<o;y++){let M=y/(o-1),E=[0,0,0];for(let b=0;b<3;b++)E[b]=g[b]*(r[b]+e[b]*M);let x=Math.max(E[0],E[1],E[2]);if(x>s)for(let b=0;b<3;b++)E[b]*=s/x;if(n.fog&&n.fogAmount)for(let b=0;b<3;b++)E[b]+=(n.fog[b]-E[b])*n.fogAmount;let p=Kl(E,n.grade);f.push([fi(p)[0],p])}}f.sort((d,g)=>d[0]-g[0]);let u=f[0][0],h=f[f.length-1][0],m=[];for(let d=0;d<a;d++){let g=u+(h-u)*d/a,y=u+(h-u)*(d+1)/a,M=0,E=0,x=0,p=0;for(let[b,w]of f){if(b<g||(d<a-1?b>=y:b>h))continue;let T=fi(w);M+=T[0],E+=T[1],x+=T[2],p++}if(p){let b=Ss(M/p,E/p,x/p);m[m.length-1]!==b&&m.push(b)}}return m}function _f(t,e,n={}){let r=[];for(let a of t)for(let o of e)r.push(F1(a,o,n));return r}var yr,Vl,ci,Ts,Mr,vo,S1,ko=Je(()=>{yr=t=>{let e=t/255;return e<=.04045?e/12.92:Math.pow((e+.055)/1.055,2.4)},Vl=new Map,ci=new Map,Ts=new WeakMap;Mr=new Float64Array(3);vo=new Map,S1=()=>new Promise(t=>{if(typeof MessageChannel<"u"){let e=new MessageChannel;e.port1.onmessage=()=>{e.port1.close(),t(void 0)},e.port2.postMessage(0)}else setTimeout(t,0)})});function vf(t){let e={on:!1,floor:0,ceil:2,win:120,downWins:2,n:0,slow:0,fast:0,slowWins:0,backoff:1,hold:0,probing:!1,skip:!0,verify:!1,changes:0,last:"",from:0,everFast:!1},n=new Float64Array(12),r=0,a=1,o=2,s=3,i=4,l=5,c=6,f=7,u=8,h=9,m=10,d=11;n[o]=1/0,n[l]=18.5,n[s]=18.5,n[c]=2e4,n[u]=2e3;function g(){e.n=0,e.slow=0,e.fast=0,n[a]=0,n[f]=0}function y(p,b){p>e.hold&&(e.hold=p);let w=b+750*p/45;w>n[h]&&(n[h]=w)}function M(p,b,w){t.apply(Ua[p],b),e.hold=0,n[h]=0,y(45,w),g(),e.slowWins=0,e.everFast=!1,e.changes++,e.last=b}function E(p,b,w=!1){let T=Ua.indexOf(t.tier());T<=e.floor||(e.probing&&(e.probing=!1,e.backoff=Math.min(16,e.backoff*2)),M(w?e.floor:T-1,"slow",p),e.verify=!0,e.from=T,n[d]=b)}function x(p,b){if(!e.verify||(e.verify=!1,b<=.85*n[d]))return!0;let w=Ua.indexOf(t.tier());return b>250&&(b=250),b<n[o]&&(n[o]=b),n[s]=Math.max(n[l],n[o]*1.3),w<e.ceil&&M(Math.min(e.ceil,Math.max(w+1,e.from)),"same",p),!1}return{get on(){return e.on},set(p,b=0){if(!p){e.on=!1,e.probing=!1;return}let w=typeof p=="object"?p:{},T=Ua.indexOf(w.floor??"low"),O=Ua.indexOf(w.ceil??"high");e.floor=T<0?0:T,e.ceil=Math.max(e.floor,O<0?2:O),n[l]=typeof w.slowMs=="number"&&w.slowMs>0?w.slowMs:18.5,n[c]=typeof w.upAfterMs=="number"&&w.upAfterMs>=0?w.upAfterMs:2e4,n[u]=typeof w.windowMs=="number"&&w.windowMs>0?w.windowMs:2e3,e.win=Math.max(3,(typeof w.windowFrames=="number"?w.windowFrames:120)|0),e.downWins=Math.max(1,(typeof w.downWindows=="number"?w.downWindows:2)|0),e.on||(g(),e.slowWins=0,e.backoff=1,e.probing=!1,e.skip=!0,e.verify=!1,e.everFast=!1,n[i]=0,n[o]=1/0,n[s]=n[l],n[m]=0,e.hold=0,n[h]=0,y(30,b)),e.on=!0},get floorIndex(){return e.floor},get ceilIndex(){return e.ceil},frame(p){if(!e.on)return;let b=p-n[r];if(n[r]=p,e.skip){e.skip=!1;return}if(!(b>0)||b>2e4)return;if(e.hold>0){if(p<n[h]){e.hold--;return}e.hold=0}if(e.n++,n[f]+=b,n[a]+=b>250?250:b,b>n[s]&&e.slow++,b<(n[o]<1/0?Math.max(66,n[o]*1.3):66)&&(e.fast++,e.everFast=!0),e.fast===0&&(e.n>=3&&n[f]>=1e3||e.n>=2&&n[f]>=3e3||!e.everFast&&b>=2e3)){let Y=n[f]/e.n;n[m]=Y,n[i]=0,g(),e.slowWins=0,x(p,Y)&&E(p,Y,!0);return}if(e.n<3||e.n<e.win&&n[f]<n[u])return;let w=n[a]/e.n,T=e.slow>e.n*.1,O=n[f],v=O/e.n;if(n[m]=v,Ua.indexOf(t.tier())<=e.floor&&w<n[o]&&(n[o]=w),n[s]=n[o]<1/0?Math.max(n[l],n[o]*1.3):n[l],g(),!!x(p,v)){if(!T){e.slowWins=0,n[i]+=O,e.probing&&n[i]>8e3&&(e.probing=!1,e.backoff=1);return}n[i]=0,!(++e.slowWins<e.downWins)&&(e.slowWins=0,E(p,v))}},newScene(p){if(g(),e.slowWins=0,e.verify=!1,e.hold=0,n[h]=0,y(45,p),!e.on)return;let b=Ua.indexOf(t.tier());b<e.ceil&&n[i]>=n[c]*e.backoff&&(n[i]=0,e.probing=!0,M(b+1,"probe",p))},hold(p,b){e.on&&y(p,b)},hidden(){e.skip=!0},info(p){return{tier:p,floor:Ua[e.floor],ceil:Ua[e.ceil],slowWindows:e.slowWins,probing:e.probing,changes:e.changes,last:e.last,thresholdMs:n[s],goodMs:n[i],avgMs:n[m],windowFrames:e.n,held:e.hold}}}}var Ua,Zl=Je(()=>{Ua=["low","med","high"]});var kf,Af,Tf,Sf=Je(()=>{Pa();kf=`${In}
${Ca}
uniform vec2 u_view;        // view size (px)
uniform vec3 u_top;
uniform vec3 u_bottom;
uniform vec3 u_glowColor;
uniform vec3 u_glow;        // centre x, y (home view px; x = far-layer px with u_glowFar), radius (px)
uniform ivec2 u_scroll;     // layer px = buffer px + u_scroll (the sky's scroll class)
uniform vec2 u_par;         // parallax of that class
uniform vec2 u_camRange;    // camera travel of the scene
uniform vec2 u_glowPar;     // parallax the glow centre scrolls with per axis (env.well; 0 = fixed in the view)
${Ms}
layout(location = 0) out vec4 o_albedo;
layout(location = 1) out vec4 o_aux;
layout(location = 2) out vec4 o_mat;
void main() {
  o_mat = vec4(0.0);
  vec2 lp = vec2(ivec2(gl_FragCoord.xy) + u_scroll), hc;
  vec2 v = homeView(lp, u_par, u_camRange, hc) + 0.5;     // home view px (pixel centre)
  float t = clamp(v.y / u_view.y, 0.0, 1.0);
  vec3 c = mix(u_top, u_bottom, t);
  // the glow where it is in the pixel's home view (a well on the far layer: a fixed place on that layer)
  vec2 gc = u_glow.xy - floor(hc * u_glowPar);
  float g = clamp(1.0 - length(v - gc) / max(u_glow.z, 1.0), 0.0, 1.0);
  c += u_glowColor * (g * g * (3.0 - 2.0 * g));
  o_albedo = vec4(linearToSrgb(clamp(c, 0.0, 1.0)), 0.0);
  o_aux = vec4(1.0, 0.0, 128.0 / 255.0, 128.0 / 255.0);
  gl_FragDepth = 1.0;
}
`,Af=`#version 300 es
precision highp float;
uniform vec4 u_rect;        // x0, y0, x1, y1 in buffer px
uniform vec2 u_bufSize;
void main() {
  vec2 c = vec2(float(gl_VertexID & 1), float((gl_VertexID >> 1) & 1));
  vec2 pos = mix(u_rect.xy, u_rect.zw, c);
  gl_Position = vec4(pos / u_bufSize * 2.0 - 1.0, 0.0, 1.0);
}
`,Tf=`${In}
uniform sampler2D u_albedo;
uniform sampler2D u_aux;
uniform sampler2D u_mat;    // RG8: material id, ao (bound only when u_hasMat = 1)
uniform int u_hasMat;
uniform ivec2 u_off;        // buffer px of the chunk's texel (0,0)
layout(location = 0) out vec4 o_albedo;
layout(location = 1) out vec4 o_aux;
layout(location = 2) out vec4 o_mat;
void main() {
  ivec2 t = ivec2(gl_FragCoord.xy) - u_off;
  vec4 aux = texelFetch(u_aux, t, 0);
  float zb = floor(aux.r * 255.0 + 0.5);
  if (zb < 0.5) discard;
  o_albedo = texelFetch(u_albedo, t, 0);
  o_aux = aux;
  o_mat = u_hasMat != 0 ? vec4(texelFetch(u_mat, t, 0).rg, 0.0, 0.0) : vec4(0.0);
  gl_FragDepth = zb / 255.0;
}
`});function Rf(t,e,n){let r=n.width,a=n.height,o=n.depth||xn,s=o.bgStart,i=Math.round(o.playMin*255),l={internalFormat:t.RG8,format:t.RG,type:t.UNSIGNED_BYTE},c=ke(t,{width:r,height:a,depth:!0,attachments:[{},{},l]}),f=an(t,{width:1,height:1,...l,data:new Uint8Array(2)}),u=De(t,Ye,kf,"sky"),h=De(t,Af,Tf,"layer");t.useProgram(h.program),t.uniform1i(h.loc.u_albedo,0),t.uniform1i(h.loc.u_aux,1),t.uniform1i(h.loc.u_mat,2),t.uniform1i(h.loc.u_hasMat,0),t.uniform2f(h.loc.u_bufSize,r,a);let m=[],d=null,g=null,y=0,M=!1,E=new Set,x={count:1,world:0,sky:-1,far:-1,farPar:new Float32Array(2),camRange:new Float32Array(2),scroll:new Int32Array(qe*2),par:new Float32Array(qe*2),z:new Float32Array(qe).fill(-10),frac:new Float64Array(qe*2),anchor:new Int32Array(qe*2),kind:new Uint8Array(qe),px:new Float64Array(qe),py:new Float64Array(qe),lx:new Float64Array(qe),ly:new Float64Array(qe)},p=!1,b=new Float32Array(3),w=new Float32Array(6),T={layers:0,chunks:0,bytes:0,fullBytes:0,reused:0,created:0,uploads:0,rectUploads:0};function O(){for(let $ of m)for(let B of $.chunks)B.tex&&t.deleteTexture(B.tex),B.aux&&t.deleteTexture(B.aux),B.mat&&t.deleteTexture(B.mat);m=[]}function v($){let B=[{kind:0,z:o.Z.SURFACE,px:1,py:1,lx:0,ly:0}],Z=!1,A=null;for(let F of $){let D=F.parallax?F.parallax[0]:1,K=F.parallax?F.parallax[1]:1;D===1&&K===1||(F.z>=o.skyZ&&(Z=!0),F.z>s&&(!A||F.z>A.z)&&(A=F),B.push({kind:1,z:F.z,px:D,py:K,lx:F.x||0,ly:F.y||0}))}if(!Z&&!A&&B.push({kind:2,z:1,px:0,py:0,lx:0,ly:0}),B.sort((F,D)=>F.z-D.z),B.length>qe)for(p||(p=!0,console.warn(`[gbuffer] more than ${qe-2} parallax layers: the farthest share the world scroll class`));B.length>qe;){let F=B.length-1;for(;F>=0&&B[F].kind!==1;)F--;B.splice(F,1)}x.count=B.length,x.sky=-1,x.far=-1,x.z.fill(-10);for(let F=0;F<B.length;F++){let D=B[F];x.kind[F]=D.kind,x.px[F]=D.px,x.py[F]=D.py,x.lx[F]=D.lx,x.ly[F]=D.ly,x.par[F*2]=D.px,x.par[F*2+1]=D.py,D.kind===0?x.world=F:D.kind===2&&(x.sky=F),D.kind===1&&(x.z[F]=D.z,A&&D.z===A.z&&(x.far=F))}x.far>=0&&!Z&&(x.sky=x.far),x.farPar[0]=x.far>=0?x.px[x.far]:1,x.farPar[1]=x.far>=0?x.py[x.far]:1,x.camRange[0]=A&&x.farPar[0]>0?Math.max(0,Math.round((A.width-(r-2*On))/x.farPar[0])):0,x.camRange[1]=A&&x.farPar[1]>0?Math.max(0,Math.round((A.height-(a-2*On))/x.farPar[1])):0}function Y($,B,Z,A,F,D){for(let K=A;K<D;K++){let rt=K*B;for(let Mt=Z;Mt<F;Mt++)if(($[rt+Mt]&255)!==0)return 1}return 0}function N($,B,Z,A,F,D){for(let K=A;K<D;K++){let rt=K*B;for(let Mt=Z;Mt<F;Mt++){let St=$[rt+Mt];if((St&65280)!==0){let Nt=St&255;if(Nt>=i&&Nt<=I1)return!0}}}return!1}function R($,B){return($.byteOffset&3)===0?new Uint32Array($.buffer,$.byteOffset,B):null}function j($,B,Z,A){let F=[],D=new Map;for(let K=0;K<Z;K++){let rt=new Map,Mt=0;for(;Mt<B;){if(!($[K*B+Mt]&1)){Mt++;continue}let St=Mt;for(;St<B&&$[K*B+St]&1&&St-Mt<A;)St++;let Nt=Mt*4096+St,It=D.get(Nt);if(It&&It[3]<A)It[3]++,rt.set(Nt,It);else{let At=[Mt,K,St-Mt,1];F.push(At),rt.set(Nt,At)}Mt=St}D=rt}return F}function L($,B,Z){let A=$.src;if(!A)return;t.pixelStorei(t.UNPACK_ROW_LENGTH,$.w),t.pixelStorei(t.UNPACK_SKIP_PIXELS,B.cx),t.pixelStorei(t.UNPACK_SKIP_ROWS,B.cy);let F=Z?Z.get(B.cw*8192+B.ch):null;if(F&&F.length){let K=F.pop();B.tex=K[0],B.aux=K[1],t.bindTexture(t.TEXTURE_2D,B.tex),t.texSubImage2D(t.TEXTURE_2D,0,0,0,B.cw,B.ch,t.RGBA,t.UNSIGNED_BYTE,A.albedo),t.bindTexture(t.TEXTURE_2D,B.aux),t.texSubImage2D(t.TEXTURE_2D,0,0,0,B.cw,B.ch,t.RGBA,t.UNSIGNED_BYTE,A.aux),T.reused++}else B.tex=an(t,{width:B.cw,height:B.ch,data:A.albedo}),B.aux=an(t,{width:B.cw,height:B.ch,data:A.aux}),T.created++;let D=A.mat;D&&D.length>=$.w*$.h*2&&(t.pixelStorei(t.UNPACK_ALIGNMENT,1),B.mat?(t.bindTexture(t.TEXTURE_2D,B.mat),t.texSubImage2D(t.TEXTURE_2D,0,0,0,B.cw,B.ch,t.RG,t.UNSIGNED_BYTE,D)):B.mat=an(t,{width:B.cw,height:B.ch,...l,data:D}),t.pixelStorei(t.UNPACK_ALIGNMENT,4),M=!0),t.pixelStorei(t.UNPACK_ROW_LENGTH,0),t.pixelStorei(t.UNPACK_SKIP_PIXELS,0),t.pixelStorei(t.UNPACK_SKIP_ROWS,0),T.uploads++}function V($){if(!(!d||d.has($.name)||!$.src)){for(let B of $.chunks)if(!B.tex)return;$.src=null}}function q($,B){let Z=new Map;for(let D of m)for(let K of D.chunks){if(K.mat&&(t.deleteTexture(K.mat),K.mat=null),!K.tex||!K.aux)continue;let rt=K.cw*8192+K.ch,Mt=Z.get(rt);Mt||Z.set(rt,Mt=[]),Mt.push([K.tex,K.aux])}m=[],M=!1,d=B&&B.keep?new Set(B.keep):null;let A=Math.min(e.maxTextureSize,4096),F=Math.max(1,Math.floor(A/tn));T.reused=0,T.created=0,T.uploads=0,T.bytes=0,T.fullBytes=0,T.chunks=0;for(let D of $||[]){let K=D&&D.width|0,rt=D&&D.height|0;if(!(K>0&&rt>0)||!D.albedo||!D.aux||D.albedo.length<K*rt*4||D.aux.length<K*rt*4){B&&B.restore&&D&&D.albedo==null&&D.aux==null||console.warn(`[gbuffer] skipping malformed layer "${D&&D.name}"`);continue}let Mt=Math.ceil(K/tn),St=Math.ceil(rt/tn),Nt=new Uint8Array(Mt*St),It=R(D.aux,K*rt),At=0;for(let at=0;at<St;at++)for(let dt=0;dt<Mt;dt++){let vt=It?Y(It,K,dt*tn,at*tn,Math.min(K,dt*tn+tn),Math.min(rt,at*tn+tn)):1;Nt[at*Mt+dt]=vt,vt&1&&At++}let tt=[];if(At>=R1*Mt*St){for(let at=0;at<rt;at+=A)for(let dt=0;dt<K;dt+=A)tt.push({tex:null,aux:null,cx:dt,cy:at,cw:Math.min(A,K-dt),ch:Math.min(A,rt-at)});for(let at=0;at<Nt.length;at++)Nt[at]|=4}else for(let[at,dt,vt,kt]of j(Nt,Mt,St,F)){let $t=at*tn,xt=dt*tn;tt.push({tex:null,aux:null,cx:$t,cy:xt,cw:Math.min(K,$t+vt*tn)-$t,ch:Math.min(rt,xt+kt*tn)-xt});for(let Gt=dt;Gt<dt+kt;Gt++)for(let Q=at;Q<at+vt;Q++)Nt[Gt*Mt+Q]|=4}let zt={name:D.name,z:D.z,px:D.parallax?D.parallax[0]:1,py:D.parallax?D.parallax[1]:1,x:D.x||0,y:D.y||0,w:K,h:rt,chunks:tt,src:D,cols:Mt,rows:St,cells:Nt};for(let at of tt)T.bytes+=at.cw*at.ch*8,L(zt,at,Z);T.fullBytes+=K*rt*8,T.chunks+=tt.length,m.push(zt)}for(let D of Z.values())for(let K of D)t.deleteTexture(K[0]),t.deleteTexture(K[1]);for(let D of m)V(D);T.layers=m.length,m.sort((D,K)=>K.z-D.z),v($||[]),t.bindTexture(t.TEXTURE_2D,null)}function U($,B,Z,A,F){let D=null;for(let At=0;At<m.length;At++)if(m[At].name===$){D=m[At];break}if(!D)return!1;let K=D.src;if(!K)return E.has($)||(E.add($),console.warn(`[gbuffer] updateLayerRect("${$}"): the layer's CPU arrays were released (setLayers keep list)`)),!1;let rt=Math.max(0,Math.floor(B)),Mt=Math.max(0,Math.floor(Z)),St=Math.min(D.w,Math.ceil(B+A)),Nt=Math.min(D.h,Math.ceil(Z+F));if(St<=rt||Nt<=Mt)return!0;let It=R(K.aux,D.w*D.h);for(let At=Math.floor(Mt/tn);At<=Math.floor((Nt-1)/tn);At++)for(let tt=Math.floor(rt/tn);tt<=Math.floor((St-1)/tn);tt++){let zt=At*D.cols+tt,at=D.cells[zt]&4,dt=tt*tn,vt=At*tn,kt=Math.min(D.w,dt+tn)-dt,$t=Math.min(D.h,vt+tn)-vt,xt=It?Y(It,D.w,dt,vt,dt+kt,vt+$t):1;if(D.cells[zt]=xt|at,!at&&xt&1){let Gt={tex:null,aux:null,cx:dt,cy:vt,cw:kt,ch:$t};L(D,Gt,null),D.chunks.push(Gt),D.cells[zt]|=4,T.chunks++,T.bytes+=kt*$t*8}}t.pixelStorei(t.UNPACK_ROW_LENGTH,D.w);for(let At=0;At<D.chunks.length;At++){let tt=D.chunks[At];if(!tt.tex||!tt.aux)continue;let zt=Math.max(rt,tt.cx),at=Math.max(Mt,tt.cy),dt=Math.min(St,tt.cx+tt.cw),vt=Math.min(Nt,tt.cy+tt.ch);if(dt<=zt||vt<=at)continue;t.pixelStorei(t.UNPACK_SKIP_PIXELS,zt),t.pixelStorei(t.UNPACK_SKIP_ROWS,at),t.bindTexture(t.TEXTURE_2D,tt.tex),t.texSubImage2D(t.TEXTURE_2D,0,zt-tt.cx,at-tt.cy,dt-zt,vt-at,t.RGBA,t.UNSIGNED_BYTE,K.albedo),t.bindTexture(t.TEXTURE_2D,tt.aux),t.texSubImage2D(t.TEXTURE_2D,0,zt-tt.cx,at-tt.cy,dt-zt,vt-at,t.RGBA,t.UNSIGNED_BYTE,K.aux);let kt=K.mat;kt&&kt.length>=D.w*D.h*2&&(t.pixelStorei(t.UNPACK_ALIGNMENT,1),tt.mat?(t.bindTexture(t.TEXTURE_2D,tt.mat),t.texSubImage2D(t.TEXTURE_2D,0,zt-tt.cx,at-tt.cy,dt-zt,vt-at,t.RG,t.UNSIGNED_BYTE,kt)):(t.pixelStorei(t.UNPACK_SKIP_PIXELS,tt.cx),t.pixelStorei(t.UNPACK_SKIP_ROWS,tt.cy),tt.mat=an(t,{width:tt.cw,height:tt.ch,...l,data:kt}),M=!0),t.pixelStorei(t.UNPACK_ALIGNMENT,4))}return t.pixelStorei(t.UNPACK_ROW_LENGTH,0),t.pixelStorei(t.UNPACK_SKIP_PIXELS,0),t.pixelStorei(t.UNPACK_SKIP_ROWS,0),t.bindTexture(t.TEXTURE_2D,null),T.rectUploads++,!0}function H($,B=0){for(let Z=0;Z<m.length;Z++){let A=m[Z],F=A.x-Math.floor($[0]*A.px)+On,D=A.y-Math.floor($[1]*A.py)+On,K=Math.max(0,Math.floor((-B-F)/tn)),rt=Math.min(A.cols-1,Math.floor((r+B-1-F)/tn)),Mt=Math.max(0,Math.floor((-B-D)/tn)),St=Math.min(A.rows-1,Math.floor((a+B-1-D)/tn));for(let Nt=Mt;Nt<=St;Nt++)for(let It=K;It<=rt;It++){let At=Nt*A.cols+It,tt=A.cells[At];if(tt&1){if(!(tt&8)){let zt=A.src,at=zt?R(zt.aux,A.w*A.h):null,dt=at?N(at,A.w,It*tn,Nt*tn,Math.min(A.w,It*tn+tn),Math.min(A.h,Nt*tn+tn)):!0;tt=A.cells[At]=tt|8|(dt?2:0)}if(tt&2)return!0}}}return!1}function _($){let B=2166136261;for(let Z=0;Z<m.length;Z++){let A=m[Z];B=Math.imul(B^Math.floor($[0]*A.px),16777619),B=Math.imul(B^Math.floor($[1]*A.py),16777619)}return B&1073741823}function k($){let B=$[0],Z=$[1];for(let A=0;A<x.count;A++){if(x.kind[A]===2){x.frac[A*2]=0,x.frac[A*2+1]=0,x.anchor[A*2]=0,x.anchor[A*2+1]=0,x.scroll[A*2]=-On,x.scroll[A*2+1]=-On;continue}let D=B*x.px[A],K=Z*x.py[A],rt=Math.floor(D),Mt=Math.floor(K);x.frac[A*2]=Math.round((D-rt)*4096)/4096,x.frac[A*2+1]=Math.round((K-Mt)*4096)/4096,x.scroll[A*2]=rt-x.lx[A]-On,x.scroll[A*2+1]=Mt-x.ly[A]-On,x.anchor[A*2]=Lf(x.scroll[A*2]),x.anchor[A*2+1]=Lf(x.scroll[A*2+1])}}function S($,B,Z,A,F){if(!m.length)return 0;let D=0;t.useProgram(h.program),t.uniform2f(h.loc.u_bufSize,Z,A);for(let K=0;K<m.length;K++){let rt=m[K],Mt=rt.x-Math.floor($*rt.px)+On+F,St=rt.y-Math.floor(B*rt.py)+On+F;for(let Nt=0;Nt<rt.chunks.length;Nt++){let It=rt.chunks[Nt];if(!It.tex)continue;let At=Mt+It.cx,tt=St+It.cy;At>=Z||tt>=A||At+It.cw<=0||tt+It.ch<=0||(t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,It.tex),t.activeTexture(t.TEXTURE1),t.bindTexture(t.TEXTURE_2D,It.aux),t.activeTexture(t.TEXTURE2),t.bindTexture(t.TEXTURE_2D,It.mat||f),t.uniform1i(h.loc.u_hasMat,It.mat?1:0),t.uniform4f(h.loc.u_rect,At,tt,At+It.cw,tt+It.ch),t.uniform2i(h.loc.u_off,At,tt),t.drawArrays(t.TRIANGLE_STRIP,0,4),D++)}}return D}function I($,B){let Z=$.camF[0],A=$.camF[1],F=0;k($.camF),c.bind(),t.disable(t.BLEND),t.enable(t.DEPTH_TEST),t.depthFunc(t.LEQUAL),t.depthMask(!0),t.clearBufferfv(t.COLOR,0,Ef),t.clearBufferfv(t.COLOR,1,zf),t.clearBufferfv(t.COLOR,2,L1),t.clearBufferfv(t.DEPTH,0,Ff),t.useProgram(u.program),t.uniform2f(u.loc.u_view,r-2*On,a-2*On),t.uniform3fv(u.loc.u_top,$.skyTop),t.uniform3fv(u.loc.u_bottom,$.skyBottom),t.uniform3fv(u.loc.u_glowColor,$.skyGlowColor),b[0]=$.skyGlow[0]*(r-2*On),b[1]=$.skyGlow[1]*(a-2*On),b[2]=$.skyGlow[2]*(a-2*On),t.uniform3fv(u.loc.u_glow,b);let D=x.sky>=0?x.sky:x.world;t.uniform2i(u.loc.u_scroll,x.scroll[D*2],x.scroll[D*2+1]);let K=x.kind[D]===2;return w[0]=K?1:x.px[D],w[1]=K?1:x.py[D],w[2]=K?0:x.camRange[0],w[3]=K?0:x.camRange[1],w[4]=$.skyGlowPar||0,w[5]=$.skyGlowParY||0,t.uniform2fv(u.loc.u_par,w,0,2),t.uniform2fv(u.loc.u_camRange,w,2,2),t.uniform2fv(u.loc.u_glowPar,w,4,2),t.bindVertexArray(null),t.drawArrays(t.TRIANGLES,0,3),F++,F+=S(Z,A,r,a,0),B&&B.flush(Math.floor(Z)-On,Math.floor(A)-On,r,a)>0&&F++,t.disable(t.DEPTH_TEST),t.depthMask(!1),F}function W($,B,Z){(!g||y!==Z)&&(g&&g.dispose(),g=ke(t,{width:r+2*Z,height:a+2*Z,depth:!0,attachments:[{},{}]}),y=Z);let A=$.camF[0],F=$.camF[1],D=r+2*Z,K=a+2*Z;g.bind(),t.disable(t.BLEND),t.enable(t.DEPTH_TEST),t.depthFunc(t.LEQUAL),t.depthMask(!0),t.clearBufferfv(t.COLOR,0,Ef),t.clearBufferfv(t.COLOR,1,zf),t.clearBufferfv(t.DEPTH,0,Ff),t.bindVertexArray(null);let rt=S(A,F,D,K,Z);return B&&B.redraw(Math.floor(A)-On-Z,Math.floor(F)-On-Z,D,K)>0&&rt++,t.disable(t.DEPTH_TEST),t.depthMask(!1),rt}return{target:c,get albedo(){return c.tex[0]},get aux(){return c.tex[1]},get mat(){return c.tex[2]},get hasMat(){return M},get wideTarget(){return g},classes:x,setLayers:q,get pending(){return 0},updateLayerRect:U,emissiveInView:H,scrollHash:_,render:I,renderWide:W,freeWide(){g&&(g.dispose(),g=null,y=0)},stats:T,layerNames:()=>m.map($=>$.name),scrollClasses(){let $=[];for(let B of m){let Z=B.px===1&&B.py===1,A=x.world;if(!Z){for(let F=0;F<x.count;F++)if(x.kind[F]===1&&x.z[F]===B.z&&x.px[F]===B.px&&x.py[F]===B.py){A=F;break}}$.push({name:B.name,z:B.z,px:B.px,py:B.py,x:B.x,y:B.y,w:B.w,h:B.h,cls:A,kind:Z?"world":"layer"})}return x.sky>=0&&$.push({name:"sky",z:1,px:x.kind[x.sky]===2?0:x.px[x.sky],py:x.kind[x.sky]===2?0:x.py[x.sky],x:0,y:0,w:0,h:0,cls:x.sky,kind:"sky"}),$},describe:()=>m.map($=>({name:$.name,w:$.w,h:$.h,kept:!!$.src,chunks:$.chunks.map(B=>[B.cx,B.cy,B.cw,B.ch,B.tex?1:0])})),dispose(){O(),g&&g.dispose(),c.dispose(),t.deleteTexture(f),t.deleteProgram(u.program),t.deleteProgram(h.program)}}}var qe,tn,On,Ef,zf,Ff,L1,Lf,R1,I1,Kr=Je(()=>{Yn();Sf();fn();qe=8,tn=128,On=1,Ef=new Float32Array([0,0,0,0]),zf=new Float32Array([0,0,128/255,128/255]),Ff=new Float32Array([1]),L1=new Float32Array([0,0,0,0]),Lf=t=>(t%4+4)%4,R1=.8,I1=254});var If,Of,Nf,Df=Je(()=>{Pa();If=`${In}
${Ca}
${ps}
uniform sampler2D u_albedo;
uniform sampler2D u_aux;
uniform vec2 u_gain;     // x = emissive gain on the play plane, y = gain of background emitters
out vec4 o;
void main() {
  ivec2 px = ivec2(gl_FragCoord.xy);
  vec4 alb = texelFetch(u_albedo, px, 0);
  vec4 aux = texelFetch(u_aux, px, 0);
  float zb = floor(aux.r * 255.0 + 0.5);
  float z = zb / 255.0;
  if (zb < 0.5 || zb > 254.5 || z < PLAY_Z_MIN) { o = vec4(0.0); return; }   // empty, sky, framing foreground
  // play range [FRONT-0.05, WALL]: full gain; behind it the gain falls to bgGain within 0.06 z
  float back = smoothstep(PLAY_Z_MAX + 0.005, PLAY_Z_MAX + 0.06, z);
  float emis = aux.g * 4.0;                                   // 255 \u2192 4\xD7 albedo radiance
  float ob = floor(alb.a * 255.0 + 0.5);
  bool own = ob > 0.5 && ob < 15.5;                           // batch.js emisGI: its own light level, no occlusion
  if (own) emis = emis > 0.0 ? (ob - 1.0) * (4.0 / 14.0) : 0.0;
  vec3 rad = srgbToLinear(alb.rgb) * (emis * mix(u_gain.x, u_gain.y, back));
  float occ = z <= PLAY_Z_MAX + 0.02 ? (own ? 0.0 : alb.a) : (emis > 0.0 ? -1.0 : 0.0);
  o = vec4(rad, occ);
}
`,Of=`#version 300 es
precision highp float;
layout(location = 0) in vec4 a_light;   // x, y (buffer px), disc radius, 1 = soft (radiance falls off to the rim)
layout(location = 1) in vec3 a_rad;     // linear radiance
uniform vec2 u_bufSize;
flat out vec4 v_light;
flat out vec3 v_rad;
void main() {
  vec2 c = vec2(float(gl_VertexID & 1), float((gl_VertexID >> 1) & 1)) * 2.0 - 1.0;
  vec2 pos = a_light.xy + c * (a_light.z + 1.0);
  v_light = a_light;
  v_rad = a_rad;
  gl_Position = vec4(pos / u_bufSize * 2.0 - 1.0, 0.0, 1.0);
}
`,Nf=`${In}
flat in vec4 v_light;
flat in vec3 v_rad;
out vec4 o;
void main() {
  vec2 q = gl_FragCoord.xy - v_light.xy;
  float r2 = dot(q, q) / (v_light.z * v_light.z);
  if (r2 > 1.0) discard;
  // soft: radiance (1 \u2212 \u03C1\xB2)\xB2 \xD7 3 (the same flux as the flat disc): no rim where the fluence would step
  float w = v_light.w > 0.5 ? 3.0 * (1.0 - r2) * (1.0 - r2) : 1.0;
  o = vec4(v_rad * w, 0.0);
}
`});function zs(t,e,n){let r=n.width,a=n.height,o=ke(t,{width:r,height:a,attachments:[{...Da(t,e),filter:t.NEAREST}]}),s=De(t,Ye,If,"extract");t.useProgram(s.program),t.uniform1i(s.loc.u_albedo,0),t.uniform1i(s.loc.u_aux,1);let i=De(t,Of,Nf,"extract.light");t.useProgram(i.program),t.uniform2f(i.loc.u_bufSize,r,a);let l=new Float32Array(Es*ui),c=[t.COLOR_ATTACHMENT0],f=0,u=t.createVertexArray(),h=t.createBuffer();return t.bindVertexArray(u),t.bindBuffer(t.ARRAY_BUFFER,h),t.bufferData(t.ARRAY_BUFFER,l.byteLength,t.STREAM_DRAW),t.enableVertexAttribArray(0),t.vertexAttribPointer(0,4,t.FLOAT,!1,ui*4,0),t.vertexAttribDivisor(0,1),t.enableVertexAttribArray(1),t.vertexAttribPointer(1,3,t.FLOAT,!1,ui*4,16),t.vertexAttribDivisor(1,1),t.bindVertexArray(null),t.bindBuffer(t.ARRAY_BUFFER,null),{target:o,get texture(){return o.tex[0]},render(m,d,g,y,M,E=0){if(f=0,o.bind(),t.disable(t.BLEND),t.useProgram(s.program),t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,m),t.activeTexture(t.TEXTURE1),t.bindTexture(t.TEXTURE_2D,d),t.uniform2fv(s.loc.u_gain,g.gain),t.bindVertexArray(null),t.drawArrays(t.TRIANGLES,0,3),M<=0)return 1;let x=0;for(let p=0;p<M&&x<Es;p++){let b=y[p];if(!(b.intensity>0)||!(b.radius>0))continue;let w=b.gi;if(w!==void 0&&!(w>0))continue;let T=!!b.soft,O=T?Math.min(32,Math.max(4,b.radius*.3)):Math.min(4,Math.max(1.5,b.radius*.04)),v=b.x+E,Y=b.y+E,N=b.intensity*g.lightGain*b.radius/O*(w===void 0?1:w),R=Math.min(r-1-O,Math.max(O+1,v)),j=Math.min(a-1-O,Math.max(O+1,Y));if(R!==v||j!==Y){let V=1-Math.sqrt((R-v)*(R-v)+(j-Y)*(j-Y))/b.radius;if(V<=0)continue;N*=V*V,v=R,Y=j}let L=x*ui;l[L]=v,l[L+1]=Y,l[L+2]=O,l[L+3]=T?1:0,l[L+4]=b.color[0]*N,l[L+5]=b.color[1]*N,l[L+6]=b.color[2]*N,x++}return f=x,x===0?1:(t.enable(t.BLEND),t.blendFunc(t.ONE,t.ONE),t.colorMask(!0,!0,!0,!1),t.useProgram(i.program),t.bindVertexArray(u),t.bindBuffer(t.ARRAY_BUFFER,h),t.bufferSubData(t.ARRAY_BUFFER,0,l,0,x*ui),t.drawArraysInstanced(t.TRIANGLE_STRIP,0,4,x),t.bindVertexArray(null),t.colorMask(!0,!0,!0,!0),t.disable(t.BLEND),2)},get lightsDrawn(){return f},copyFrom(m,d){t.bindFramebuffer(t.READ_FRAMEBUFFER,m.fbo),t.readBuffer(t.COLOR_ATTACHMENT0),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,o.fbo),t.drawBuffers(c),t.blitFramebuffer(d,d,d+r,d+a,0,0,r,a,t.COLOR_BUFFER_BIT,t.NEAREST),t.bindFramebuffer(t.READ_FRAMEBUFFER,null),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,null)},dispose(){o.dispose(),t.deleteProgram(s.program),t.deleteProgram(i.program),t.deleteVertexArray(u),t.deleteBuffer(h)}}}var Es,ui,Cf=Je(()=>{Yn();Df();Es=256,ui=7});var ba,Or,Pf,Ql=Je(()=>{Pa();ur();ba=16,Or=8,Pf=`${In}
#define MAX_POINTS ${ba}
#define MAX_AREAS ${Or}
#define PT_TAPS 72
${Ca}
${ps}
${Lr}
${xs}
float parallaxOf(float z) { return PARALLAX_OF(z); }
${dr}
${Ms}
uniform ivec2 u_clsScroll[MAX_CLS];   // per scroll class: layer px = buffer px + scroll (world px on the play plane)
uniform vec2 u_clsPar[MAX_CLS];       // per scroll class: parallax
uniform vec2 u_camRange;              // camera travel of the scene (px)
uniform vec2 u_farPar;                // parallax of the far layer (the frozen light's own space)
uniform vec4 u_frz;                   // frozen light: xy = 1 / atlas size (half-res texels), z = on
uniform vec4 u_frzBand[MAX_CLS];      // per scroll class: band y (texels), width, height, 1 = the class has a band
uniform int u_frzCls;                 // >= 0: every pixel reads THIS class's band at its position there (overlay mode)
uniform vec4 u_giFar;                 // rgb = constant GI behind the play plane, a = rigid background on
uniform sampler2D u_albedo;
uniform sampler2D u_aux;
uniform sampler2D u_sunTex;
uniform sampler2D u_giTex;
uniform sampler2D u_giDir;
uniform sampler2D u_shaftsTex;
uniform sampler2D u_scene;  // a = play-plane occluder (point-light visibility)
uniform vec2 u_invBuf;
uniform vec2 u_camera;      // integer world px of buffer pixel (1,1)
uniform float u_time;
uniform vec3 u_ambNear;
uniform vec3 u_ambFar;
uniform vec3 u_sunColor;    // colour \xD7 intensity
uniform vec3 u_ambNearF;    // ambient / sun colour for pixels BEHIND the play plane: dimmed by the scene's constant
uniform vec3 u_ambFarF;     //   darkness only (env.darkFar), never by env.dark, so the background does not re-tone
uniform vec3 u_sunColorF;   //   when the darkness of the place an actor stands in changes
uniform vec4 u_sun;         // toLight.x, toLight.y, wrap, face (share of the key a camera-facing px gets)
uniform vec4 u_gi;          // intensity, depthFalloff, normal strength, direction source (0 gradient, \xB11 texture)
uniform vec4 u_light;       // fgLight, emissiveGain, bands, skyGain
uniform vec3 u_fogNear;
uniform vec3 u_fogFar;
uniform vec4 u_fog;         // density, start, heightFalloff, mist
uniform vec4 u_fog2;        // height base y (world px), 1/height range, 1/mist scale, mist speed
uniform vec3 u_shaft;       // zNear, zFar, gain
uniform vec4 u_shaftCol;    // rgb = shaft colour \xD7 intensity \xD7 0.4 (what the pass multiplies its amount by), a = beam contrast
uniform vec4 u_shaftQ;      // x levels (0 = smooth, as rendered), y amount of the top level, z far-sun well lo, w far-sun well hi
uniform vec4 u_far;         // x farWell (0..1), y lit-clamp, z mist fps, w fog.form (share of the key's modelling kept through fog)
uniform vec4 u_warm;        // warm cap: x clamp, y shoulder knee (fraction of the clamp), zw r/g ratio range (z >= w: off)
uniform vec4 u_beamA;       // x 1/scale (0 = threshold the half-res beams instead), yzw = octave phases
uniform vec4 u_beamB;       // xy = toward the light (parallel) or origin px (radial), zw = lateral origin px
uniform vec4 u_beamC;       // x radial (0/1), y reference radius, z breathe amplitude, w breathe phase
uniform vec4 u_frame;       // rgb = colour to output for z < a (already grade-inverted), a = env.frame's z (0 = off)
uniform vec4 u_far2;        // x = 1: behind the play plane the occ byte is KEY SHADE (env.sun.farShadow), y = key share in
                            // full shade, z = ambient.form (the fill models normals: up-facing lighter), w = fog.hue
uniform vec4 u_misc;        // x = share of the shaft haze added over SKY px (env.shafts.sky), y = lights.penumbra, z = share of the shafts
                            // and area glow that lands on a px in full baked key shade (sun.farShadowAir; 1 = all), w = share of the
                            // haze taken off such a px (fog.keepShade; 0 = none)
uniform int u_ptCount;
uniform vec4 u_ptPos[MAX_POINTS];    // xy = buffer px, z = falloff length (px; < 0: a soft light, no core), w = cutoff (px)
uniform vec4 u_ptCol[MAX_POINTS];    // rgb = colour \xD7 intensity (\xD7 lights.tint), a = kind: > 0 point / glow, < 0 spark, 0 pool
uniform vec4 u_ptExt[MAX_POINTS];    // x = aspect (pool height / width), y = 1 soft (flat-topped bell, no core), zw unused
uniform vec3 u_ptT;         // falloff thresholds on u, descending
uniform vec3 u_ptV;         // value of each step \xD7 lights.k
uniform vec4 u_ptOpt;       // x shadowMin (least share passing other solids), y soakOwn px, z soakOther px, w free px
uniform vec2 u_ptN;         // x normal strength, y march stride px
uniform vec3 u_ptNear;      // extra tint of the surface term inside the first step (gone halfway to the second)
uniform vec4 u_ptQ;         // x levels (0 smooth, < 0 three hard steps), y fade end (fraction of the last threshold),
                            // z spark light on its carrier's pixels (0..1), w unused
uniform vec4 u_actor;       // rgb = least light an actor pixel receives (linear), a = on
uniform vec4 u_toe;         // rgb = the darkest a lit pixel gets (linear), a = on
uniform int u_areaCount;
uniform vec4 u_area[MAX_AREAS];      // xy = world px of the glow's base (centre), z = half width px, w = height px
uniform vec4 u_areaCol[MAX_AREAS];   // rgb = linear light added at the core level (colour \xD7 gain \xD7 level), a = onMaterial share
uniform vec4 u_areaK[MAX_AREAS];     // x = shape (0 column, 1 pool), y = share kept per background band further back,
                                     // z = wobble of a pool's edge, w unused
uniform vec3 u_areaLv;      // share of u_areaCol at the core / middle / outer level
uniform vec4 u_rim;         // xy = whole-px step toward the rim light, z = width px (1 \u2026 4), w = 1: the foreground takes it too (2: against the play plane as well)
uniform vec4 u_rimCol;      // rgb = rim colour \xD7 gain (linear), a = 1 when env.rim is on
uniform vec4 u_rimK;        // x = share of the neighbour's own emissive light, y = share of the area glow there, z = 0 (albedo \xD7 rim) or 1 + rim.solid (the line), w = luminance the rim stops under (0 = none)
uniform vec4 u_rimP;        // the rim as a LIT PLANE (rim.plane): xy = px wide on an edge facing the light along x / y, signed toward the
                            // light (0 = that axis takes none), z = least member thickness px (0 = off: the edge / line rim), w unused
uniform ivec4 u_rimExt;     // the play layers' extent in buffer px, inclusive (x0, y0, x1, y1): a neighbour outside it is never an open edge
uniform vec4 u_fogL[3];     // rgb = flat fog colour of bg1 / bg2 / bg3 (dimmed by the scene's darkness), a = 1 when set
uniform vec4 u_fogLK[3];    // x = 0 the one curve, 1 own density (y), 2 own fog share (y)
uniform sampler2D u_darkMap; // R8 darkness map of the scene: one texel per tile, world space; 1 = env.dark in full
uniform vec4 u_darkRect;    // xy = world px of the map's top-left corner, zw = 1 / the map's size in px
uniform vec4 u_dark;        // x = env.dark (what a map value of 1 stands for), y = darkAmbient, z = the sky scale the GI pass
                            // traced with (one per scene), w = 1 while a map is set (0: the uniforms are already dimmed)
uniform vec3 u_giSky;       // env.gi.sky \xD7 that sky scale: the most skylight a GI texel can hold
uniform vec4 u_ptDith;      // x = width of the world-anchored dither on a point light's smooth falloff (share of the value; 0 = off),
                            // y = flat levels of the spark's falloff (0 = smooth), z = dither between those levels
                            // (share of a level), w unused
uniform vec4 u_ptW;         // x = wobble of a point light's falloff (share of the value), y = wobble of the spark's,
                            // z = normal strength of pools (< 0: the point lights'), w = 1 / cell size of the wobble noise (px)
uniform vec4 u_poolQ;       // pools of plain lights: x = flat levels (0 = smooth), y = dither between levels, z = wobble, w unused
uniform vec4 u_skyA;        // rgb = sky top (linear), a = flat levels of the well (0 = off: the sky pass's gradient as written)
uniform vec4 u_skyB;        // rgb = sky bottom, a = dither between two levels (share of a level)
uniform vec4 u_skyG;        // rgb = glow colour, a = 1: u_skyRamp holds the colour of each level
uniform vec4 u_skyP;        // xy = glow centre (home view px), zw = 1 / radius x, y (px)
uniform vec4 u_skyQ;        // xy = parallax the glow centre scrolls with per axis, z = view height px, w unused
uniform vec3 u_skyRamp[4];  // linear colour of level 1 \u2026 4 (u_skyG.a = 1)
uniform vec4 u_toe2;        // x = how far the toe follows the albedo (0 = off), y = 1 / reference albedo luma, z = fog cut per unit
                            // of a background pixel's emissive (0 = off), w = lower limit of the albedo term (\u22121 \u2026 0)
uniform vec4 u_ambL[3];     // rgb = ambient of bg1 / bg2 / bg3 pixels (already dimmed by the scene's darkness), a = 1 when set
uniform sampler2D u_mat;    // gMat: r = material id, g = ao
uniform sampler2D u_matTab; // MAT_MAX \xD7 2: row 0 = receive \xD7 112 / 255, gloss, transl, reflect; row 1 = unlit
uniform vec4 u_matK;        // x = 1 while materials or ao are in use, y = occlusion.fill, z = occlusion.key, w = luminance the gloss stops under (0 = none)
uniform vec4 u_unlit;       // undo of the grade for an unlit px: x = 1 / contrast, yzw = 1 / (exposure \xD7 tint)
uniform int u_mode;
out vec4 o;
float g_gloss = 0.0;        // gloss of this px's material (the lamps add their highlight to g_spec)
vec3 g_spec = vec3(0.0);
// two flat levels of a highlight: the cosine between the px's normal and the half vector of view and light
float glossLevel(vec2 n, vec3 toL) {
  float sp = dot(vec3(n, sqrt(max(1.0 - dot(n, n), 0.0))), normalize(normalize(toL) + vec3(0.0, 0.0, 1.0)));
  return sp >= 0.985 ? 1.0 : sp >= 0.94 ? 0.5 : 0.0;
}
float g_poolK = 1.0;        // pools (lights with u_ptCol.a == 0) \xD7 the darkness of the receiving pixel (darkness map)
float g_dith = 0.5;         // world-anchored Bayer threshold of this pixel (falloff dither)
float g_wob = 0.0;          // world-anchored low-frequency noise of this pixel, \u22120.5 \u2026 0.5 (irregular falloff contours)
uniform float u_giRange;    // 0 = u_giTex holds linear fluence; > 0 = RGBA8 sqrt-encoded (rgb\xB7rgb\xB7range)

vec3 giFetch(vec2 uv) {
  vec3 g = textureLod(u_giTex, uv, 0.0).rgb;
  return u_giRange > 0.0 ? g * g * u_giRange : g;
}

vec3 bandLight(vec3 L, float n, float thr) {
  float l = max(max(L.r, L.g), L.b);
  if (l <= 1e-5) return L;
  float s = sqrt(l);                                        // band on a perceptual axis
  float q = max(floor(s * n + 0.5 + (thr - 0.5) * 0.6), 0.0) / n;
  return L * (q * q / l);
}

float vnoise1(float x) {
  float i = floor(x), u = x - i; u = u * u * (3.0 - 2.0 * u);
  return mix(hash21(ivec2(int(i), 77)), hash21(ivec2(int(i) + 1, 77)), u);
}
// Shaft light at this pixel; amt = raw amount (0 \u2026 ~1) for the far-sun term.
// Frozen (u_frz.z): the band of a scroll layer read at the layer position llp (px), beams measured there too;
// else the per-frame pass at the screen position.
vec3 shaftLight(vec2 uv, vec2 llp, vec4 band, out float amt) {
  vec4 sh;
  if (u_frz.z > 0.5) {
    if (band.w < 0.5) { amt = 0.0; return vec3(0.0); }
    vec2 t = clamp((llp + 1.5) * 0.5, vec2(0.5), band.yz - 0.5);
    sh = textureLod(u_shaftsTex, (t + vec2(0.0, band.x)) * u_frz.xy, 0.0);
  } else sh = textureLod(u_shaftsTex, uv, 0.0);
  amt = sh.a;
  if (u_shaftQ.x < 0.5 || sh.a <= 1e-5) return sh.rgb * u_shaft.z;
  float q = min(floor(sh.a / u_shaftQ.y * u_shaftQ.x + 0.5), u_shaftQ.x + 1.0) * (u_shaftQ.y / u_shaftQ.x);
  float fb;
  if (u_beamA.x > 0.0) {
    // the pass's beam pattern (shafts.js stage 2) re-evaluated per full-res pixel and made binary
    vec2 p = u_frz.z > 0.5 ? llp + 1.5 : gl_FragCoord.xy;
    float a;
    if (u_beamC.x > 0.5) { vec2 rel = p - u_beamB.xy; a = atan(rel.x, rel.y) * u_beamC.y; }
    else a = dot(p - u_beamB.zw, vec2(-u_beamB.y, u_beamB.x));
    a *= u_beamA.x;
    float b = 0.46 * vnoise1(a + u_beamA.y) + 0.24 * vnoise1(a * 2.37 + u_beamA.z) + 0.30 * vnoise1(a * 0.41 + u_beamA.w);
    fb = 1.0 + u_shaftCol.a * (b >= 0.5 ? 1.0 : -1.0);
    if (u_beamC.z > 0.0) fb *= 1.0 + u_beamC.z * sin(u_beamC.w + 12.566 * vnoise1(a * 0.37 + 5.3));
  } else {
    float base = luma(u_shaftCol.rgb) * sh.a;
    float beam = base > 1e-6 ? luma(sh.rgb) / base : 1.0;   // 1 \xB1 contrast (+ motes) as rendered at half res
    fb = 1.0 + u_shaftCol.a * (beam >= 1.0 ? 1.0 : -1.0);
  }
  return u_shaftCol.rgb * (q * fb * u_shaft.z);
}

// Transmittance of the play-plane solids between this pixel and a light (see the header).
float pointVis(vec2 p, vec2 lp, float dist, bool solid) {
  float n = clamp(ceil(dist / u_ptN.y), 1.0, float(PT_TAPS));
  vec2 dv = (lp - p) / n;
  float s = dist / n, own = 0.0, other = 0.0;
  bool inOwn = solid;
  ivec2 hi = textureSize(u_scene, 0) - 1;
  for (int i = 0; i < PT_TAPS; i++) {
    if (float(i) >= n - 0.5) break;
    float c = texelFetch(u_scene, clamp(ivec2(p + dv * (float(i) + 0.75)), ivec2(0), hi), 0).a;
    if (inOwn) { if (c >= 0.5) own += s; else inOwn = false; }
    else if (c >= 0.5) { other += s; if (other > u_ptOpt.w + 4.0 * u_ptOpt.z) return exp(-own / u_ptOpt.y) * u_ptOpt.x; }
  }
  return exp(-own / u_ptOpt.y) * max(exp(-max(other - u_ptOpt.w, 0.0) / u_ptOpt.z), u_ptOpt.x);
}

// Falloff: u = e^(\u2212d/falloff)\xB7vis\xB7N \u2192 value (see the header).
float pointValue(float u) {
  if (u_ptQ.x < -0.5) return u >= u_ptT.x ? u_ptV.x : u >= u_ptT.y ? u_ptV.y : u >= u_ptT.z ? u_ptV.z : 0.0;
  float end = u_ptT.z * u_ptQ.y;
  float v = u >= u_ptT.x ? u_ptV.x
          : u >= u_ptT.y ? mix(u_ptV.y, u_ptV.x, (u - u_ptT.y) / (u_ptT.x - u_ptT.y))
          : u >= u_ptT.z ? mix(u_ptV.z, u_ptV.y, (u - u_ptT.z) / (u_ptT.y - u_ptT.z))
          : u_ptV.z * clamp((u - end) / max(u_ptT.z - end, 1.0e-4), 0.0, 1.0);
  if (u_ptQ.x > 0.5) v = floor(v / u_ptV.x * u_ptQ.x + 0.5) * (u_ptV.x / u_ptQ.x);
  return v;
}

// Surface light of all analytic lights (rgb). carrier: the pixel belongs to the HERO band (a spark barely lights the one
// who carries it).
vec3 pointLight(vec2 p, vec2 n, bool solid, bool carrier) {
  vec3 sum = vec3(0.0);
  float uMin = u_ptQ.x < -0.5 ? u_ptT.z : u_ptT.z * u_ptQ.y;
  for (int i = 0; i < MAX_POINTS; i++) {
    if (i >= u_ptCount) break;
    vec4 lp = u_ptPos[i], ex = u_ptExt[i];
    vec2 d = lp.xy - p;
    float dist = length(d);
    float de = length(vec2(d.x, d.y / ex.x));              // distance in the pool's own shape (aspect = height / width)
    if (de >= lp.w) continue;
    vec4 col = u_ptCol[i];
    float u;
    if (ex.y > 0.5) {
      // soft: NO CORE \u2014 the light of a lamp that stands a little IN FRONT of the surface (height h): flat on top,
      // peaks at the SECOND step, a long gentle tail, u' = T.y \xB7 (1 + (s / h)\xB2)^\u22121.5 with s = d / D, D = \u2212ln(T.z) \xB7
      // falloff (where the plain falloff reaches the third step) and h chosen so u' = T.z at s = 1. The light's own
      // position is no brighter than the plateau round it: a light can stand ON a wall or land on a floor
      float s = de / (-log(u_ptT.z) * lp.z);
      float h2 = 1.0 / (pow(u_ptT.z / u_ptT.y, -2.0 / 3.0) - 1.0);
      u = u_ptT.y * pow(1.0 + s * s / h2, -1.5);
    } else u = exp(-de / lp.z);
    if (u < uMin) continue;
    // form: point lights and sparks with lights.normal; pools with their own strength (rims that face the light are lit)
    float nk = col.a == 0.0 && u_ptW.z >= 0.0 ? u_ptW.z : u_ptN.x;
    float nr = max(0.5, min(nk, 0.75));
    float nn = dot(n, n) > 0.001 && dist > 1.0 ? clamp(1.0 + nk * dot(n, d / dist), 1.0 - nr, 1.0 + nr) : 1.0;
    u *= nn;
    if (u < uMin) continue;
    float vis = pointVis(p, lp.xy, dist, solid);
    if (u_misc.y > 0.0 && col.a > 0.0) {
      // penumbra: two more rays to the light's edges (\xB1 penumbra \xD7 distance, across the ray): the shadow of a solid
      // gets a half-tone band that widens with its distance from the receiver instead of a stepped hard wedge
      vec2 pr = vec2(-d.y, d.x) * u_misc.y;
      vis = (vis + pointVis(p, lp.xy + pr, length(d + pr), solid) + pointVis(p, lp.xy - pr, length(d - pr), solid)) * (1.0 / 3.0);
    }
    u *= vis;
    // gloss: the lamp's own colour where the surface mirrors it toward the viewer (never a spark on its carrier)
    if (g_gloss > 0.0 && !(col.a < 0.0 && carrier)) g_spec += col.rgb * (vis * glossLevel(n, vec3(d, max(abs(lp.z), 1.0))) * (col.a == 0.0 ? g_poolK : 1.0));
    float v = pointValue(u);
    if (col.a < 0.0 && carrier) v *= u_ptQ.z;
    if (col.a > 0.0) {
      // a point light: the smooth falloff is dithered in WORLD space \u2014 where the palette would draw a closed contour
      // arc on a bare surface it draws an ordered-dither seam that stays on the surface \u2014 and bent by the wobble
      v *= 1.0 + (g_dith - 0.5) * u_ptDith.x + g_wob * u_ptW.x;
    } else {
      // a spark MOVES: flat levels, so the moving pool changes pixels at two or three ring edges instead of along every
      // palette contour; the edges are bent by the world-fixed wobble and carry a narrow ordered seam. Pools of plain
      // lights STAND: their own levels / dither / wobble (lights.pool.*; levels 0 = smooth, the palette resolves the
      // falloff per material).
      bool pl = col.a == 0.0;
      float lvN = pl ? u_poolQ.x : u_ptDith.y;
      v *= 1.0 + g_wob * (pl ? u_poolQ.z : u_ptW.y);
      if (lvN > 0.5) v = floor(v / u_ptV.x * lvN + 0.5 + (g_dith - 0.5) * (pl ? u_poolQ.y : u_ptDith.z)) * (u_ptV.x / lvN);
      if (pl) v *= g_poolK;
    }
    // optional extra tint next to the light (lights.tintNear), plain light colour further out
    sum += col.rgb * mix(vec3(1.0), u_ptNear, smoothstep(0.5 * (u_ptT.y + u_ptT.x), u_ptT.x, u)) * v;
  }
  return sum;
}

// Area glow at the layer position lp of a pixel of scroll class cls (see the header): three flat levels per area, the
// brightest area per channel. mat = what the landed share (onMaterial) is multiplied by (the layer's albedo \xD7 4; 1 on
// sky px), band = background bands behind the back wall (0 wall, 1 \u2026 3 bg1 \u2026 bg3, 4 sky).
vec3 areaGlow(vec2 lp, int cls, vec3 mat, float band) {
  vec3 g = vec3(0.0);
  vec2 par = u_clsPar[cls];
  for (int i = 0; i < MAX_AREAS; i++) {
    if (i >= u_areaCount) break;
    vec4 pt = u_area[i], k = u_areaK[i];
    // the point's place on this layer: where it lines up with the play plane at the point's home camera
    vec2 hc = clamp(pt.xy - VIEW_HALF, vec2(0.0), u_camRange);
    vec2 d = lp + 0.5 - (pt.xy - hc * (vec2(1.0) - par));
    float lv;
    if (k.x > 0.5) {
      // a pool: three nested flat ellipses round the point (pt.zw = half width, half height); the edge is bent by a
      // noise of the pixel's own layer position, so the levels are patches of light and not clean discs
      float e = length(d / pt.zw);
      if (e >= 1.5) continue;
      // (the noise is offset by the point's own place, never by its index in the list: an area keeps its edge when
      // others are added, dropped or reordered, and two identical areas are one)
      // (k.w: the noise cell of a frame that is not 640 \xD7 360-class, 1 / px; 0 = the 9 px cell)
      if (k.z > 0.0) e *= 1.0 + k.z * ((k.w > 0.0 ? vnoise(lp * k.w + pt.xy * vec2(0.37, 0.61)) : vnoise(lp * (1.0 / 9.0) + pt.xy * vec2(0.37, 0.61))) - 0.5);
      lv = e < 0.40 ? u_areaLv.x : e < 0.72 ? u_areaLv.y : e < 1.0 ? u_areaLv.z : 0.0;
    } else {
      float ax = abs(d.x) / pt.z, up = -d.y / pt.w;        // up: 0 at the base, 1 at the top of the glow
      if (up < -0.1 || up >= 1.0 || ax >= 1.0) continue;
      up = max(up, 0.0);
      // three nested tapering columns, each one flat
      lv = ax < 0.40 * pow(max(1.0 - up / 0.42, 0.0), 0.6) ? u_areaLv.x
         : ax < 0.72 * pow(max(1.0 - up / 0.72, 0.0), 0.6) ? u_areaLv.y
         : ax < pow(1.0 - up, 0.6) ? u_areaLv.z : 0.0;
    }
    vec4 col = u_areaCol[i];
    vec3 c = col.rgb * lv;
    if (k.y != 1.0 && band > 0.5) c *= pow(k.y, band);     // weaker on every band further back
    if (col.a > 0.0) c *= mix(vec3(1.0), mat, col.a);      // the share that lands on the layer's material
    g = max(g, c);
  }
  return g;
}

// Background bands behind the back wall, for the per-area falloff: 0 wall, 1 \u2026 3 bg1 \u2026 bg3, 4 sky.
float areaBand(float z, float zb) {
  return zb > 254.5 ? 4.0 : z <= Z_BG_START ? 0.0 : z < Z_BG_SPLIT1 ? 1.0 : z < Z_BG_SPLIT2 ? 2.0 : 3.0;
}

// is buffer px q beyond the play layers' own extent (the world's end)? What shows there is not behind an edge.
bool rimBeyond(ivec2 q) { return q.x < u_rimExt.x || q.y < u_rimExt.y || q.x > u_rimExt.z || q.y > u_rimExt.w; }

// ---- the rim as a LIT PLANE (rim.plane; see the header)
#define RIM_T 24
// is buffer px q OPEN to a rim receiver: a background layer or the sky (fgAll: anything behind the foreground)?
bool rimOpen(ivec2 q, ivec2 hi, bool fgAll, out vec4 na) {
  na = texelFetch(u_aux, clamp(q, ivec2(0), hi), 0);
  if (rimBeyond(q)) return false;                           // past the end of the world: not an edge
  float nzb = floor(na.r * 255.0 + 0.5), nz = nzb / 255.0;
  return nzb > 0.5 && (fgAll ? nz >= PLAY_Z_MIN : nz > Z_BEHIND);
}
// One px axis: s = the whole-px step toward the light along it, w = px the rim is wide there, T = least thickness.
// true = px is within w px of an open px that way AND its mass is \u2265 T px into the mass and \u2265 T px along the edge, on
// the px's own row and on the row T px in.
bool rimAxis(ivec2 px, ivec2 s, int w, int T, ivec2 hi, bool fgAll, out ivec2 q, out vec4 na) {
  int k = 0;
  for (int i = 1; i <= 4; i++) {
    if (i > w) break;
    if (rimOpen(px + s * i, hi, fgAll, na)) { k = i; break; }
  }
  if (k == 0) return false;
  q = clamp(px + s * k, ivec2(0), hi);
  vec4 t;
  // The thickness is counted INSIDE the world: a px beyond the play layers' extent is neither open nor mass, so it
  // ends a run and adds nothing to it (a member that only touches the world's end is as thin as it shows)
  for (int j = 1; j <= RIM_T; j++) {                         // into the mass (away from the light)
    if (j > T - k) break;
    if (rimBeyond(px - s * j) || rimOpen(px - s * j, hi, fgAll, t)) return false;
  }
  // along the edge: the member's width on the px's own row AND on the row T px into the mass. A thin member standing
  // under a thin one (a strand or a post under a bar, a comb of strands) is deep on its own column and long on the
  // bar's row, yet narrow on the far row: neither is a mass
  ivec2 p = abs(s.yx);
  for (int r = 0; r < 2; r++) {
    ivec2 o = r == 0 ? px : px - s * max(T - k, 0);
    int run = 1;
    for (int j = 1; j < RIM_T; j++) { if (run >= T || rimBeyond(o + p * j) || rimOpen(o + p * j, hi, fgAll, t)) break; run++; }
    for (int j = 1; j < RIM_T; j++) { if (run >= T || rimBeyond(o - p * j) || rimOpen(o - p * j, hi, fgAll, t)) break; run++; }
    if (run < T) return false;
  }
  return true;
}
// Rim colour is gated once by the callers of rimLight (u_rimCol.a > 0.5). Do not repeat that compare inside these
// two functions: on ANGLE D3D11 it makes FXC recurse until the GPU process overflows its stack, so composite fails
// to link (issue #3).
vec3 rimPlane(ivec2 px, float z) {
  if (z > Z_BEHIND || (u_rim.w < 0.5 && z < PLAY_Z_MIN)) return vec3(0.0);
  ivec2 hi = textureSize(u_aux, 0) - 1, q;
  bool fgAll = u_rim.w > 1.5 && z < PLAY_Z_MIN;
  int T = int(u_rimP.z + 0.5), wx = int(abs(u_rimP.x) + 0.5), wy = int(abs(u_rimP.y) + 0.5);
  vec4 na;
  bool hit = wy > 0 && rimAxis(px, ivec2(0, u_rimP.y > 0.0 ? 1 : -1), wy, T, hi, fgAll, q, na);
  if (!hit) hit = wx > 0 && rimAxis(px, ivec2(u_rimP.x > 0.0 ? 1 : -1, 0), wx, T, hi, fgAll, q, na);
  if (!hit) return vec3(0.0);
  float nzb = floor(na.r * 255.0 + 0.5), nz = nzb / 255.0;
  vec3 r = u_rimCol.rgb;
  if (nz <= Z_BEHIND) return r;
  if (u_rimK.x > 0.0 && na.g > 0.0) r += srgbToLinear(texelFetch(u_albedo, q, 0).rgb) * (na.g * 4.0 * u_light.y * u_rimK.x);
  if (u_rimK.y > 0.0 && u_areaCount > 0) {
    int nc = scrollClass(nzb);
    r += areaGlow(vec2(q + u_clsScroll[nc]), nc, vec3(1.0), areaBand(nz, nzb)) * u_rimK.y;
  }
  return r;
}


// Rim light of a play-plane or foreground px (env.rim; see the header): its colour when a neighbour toward the light
// is behind the play plane, plus what bleeds through from that neighbour. \xD7 the receiver's albedo by the caller.
vec3 rimLight(ivec2 px, float z) {
  if (u_rimP.z > 0.5) return rimPlane(px, z);              // rim.plane: the lit plane instead of the edge
  if (z > Z_BEHIND || (u_rim.w < 0.5 && z < PLAY_Z_MIN)) return vec3(0.0);
  ivec2 st = ivec2(u_rim.xy), hi = textureSize(u_aux, 0) - 1;
  if (rimBeyond(px)) return vec3(0.0);                     // a px that is itself past the world's end has no edge
  // the world ends at the play layers' extent: a neighbour past it is read at the nearest px inside, so the face the
  // world's end cuts meets only its own mass (no rim) and an edge that runs up to the end keeps its rim to the last px
  ivec2 lo = max(ivec2(0), u_rimExt.xy), up = min(hi, u_rimExt.zw);
  // rim.fg 'all': a foreground px stands against whatever is behind the foreground (the play plane too)
  bool fgAll = u_rim.w > 1.5 && z < PLAY_Z_MIN;
  for (int k = 1; k <= 4; k++) {
    if (float(k) > u_rim.z + 0.5) break;
    ivec2 q = clamp(px + st * k, lo, up);
    vec4 na = texelFetch(u_aux, q, 0);
    float nzb = floor(na.r * 255.0 + 0.5), nz = nzb / 255.0;
    if (nzb < 0.5 || (fgAll ? nz < PLAY_Z_MIN : nz <= Z_BEHIND)) continue;   // still the play plane / foreground: look one px further
    vec3 r = u_rimCol.rgb;
    if (nz <= Z_BEHIND) return r;                          // (fg 'all') a play-plane neighbour: the rim colour, no bleed
    if (u_rimK.x > 0.0 && na.g > 0.0) r += srgbToLinear(texelFetch(u_albedo, q, 0).rgb) * (na.g * 4.0 * u_light.y * u_rimK.x);
    if (u_rimK.y > 0.0 && u_areaCount > 0) {
      int nc = scrollClass(nzb);
      r += areaGlow(vec2(q + u_clsScroll[nc]), nc, vec3(1.0), areaBand(nz, nzb)) * u_rimK.y;
    }
    return r;
  }
  return vec3(0.0);
}

// The rim on its receiver: c + rim \xD7 albedo, of which the share rim.solid is the light's own colour whatever the
// albedo; then held under the bloom threshold (u_rimK.w > 0), unless the px was over it before the rim.
vec3 rimAdd(vec3 c, vec3 albedo, vec3 r) {
  vec3 v = c + r * mix(albedo, vec3(1.0), max(u_rimK.z - 1.0, 0.0));
  if (u_rimK.w > 0.0) {
    float cap = max(u_rimK.w, luma(c)), m = luma(v);
    if (m > cap) v *= cap / m;
  }
  return v;
}

void main() {
  ivec2 px = ivec2(gl_FragCoord.xy);
  vec2 uv = gl_FragCoord.xy * u_invBuf;
  vec4 alb = texelFetch(u_albedo, px, 0);
  vec4 aux = texelFetch(u_aux, px, 0);
  float zb = floor(aux.r * 255.0 + 0.5);
  vec3 albedo = srgbToLinear(alb.rgb);
  // the pixel's own layer, its home view and the far-layer position its frozen light comes from
  int cls = scrollClass(zb);
  vec2 lp = vec2(px + u_clsScroll[cls]), homeCam;
  vec2 hv = homeView(lp, u_clsPar[cls], u_camRange, homeCam);
  // frozen light: read in the pixel's own layer (rigid on every layer), or \u2014 overlay mode \u2014 in one layer's
  // space for every pixel
  int lc = u_frzCls >= 0 ? u_frzCls : cls;
  float shAmt;
  vec3 shafts = shaftLight(uv, vec2(px + u_clsScroll[lc]), u_frzBand[lc], shAmt);
  bool rigid = u_giFar.a > 0.5;

  if (zb > 254.5) {                                         // sky: unlit backdrop + air light
    vec3 air = shafts * u_misc.x;                           // env.shafts.sky: the haze over a painted sky (1 = all of it)
    if (u_areaCount > 0) air += areaGlow(lp, cls, vec3(1.0), 4.0);
    vec3 skyC = albedo;
    if (u_skyA.a > 0.5) {
      // the well in flat levels: the sky pass's own expression at the pixel's home view, elliptical, resolved to
      // u_skyA.a levels whose edges are an ordered dither in the sky's own layer
      vec2 v = hv + 0.5;
      vec2 gc = u_skyP.xy - floor(homeCam * u_skyQ.xy);
      vec3 base = mix(u_skyA.rgb, u_skyB.rgb, clamp(v.y / u_skyQ.z, 0.0, 1.0));
      // only the sky pass's OWN px: what it wrote here is this gradient + its round glow (gbuffer.glsl.js SKY_FS). A px
      // that holds anything else was painted on the sky layer or drawn there by a kit, and keeps its albedo
      float g0 = clamp(1.0 - length(v - gc) * u_skyP.z, 0.0, 1.0);
      vec3 own = linearToSrgb(clamp(base + u_skyG.rgb * (g0 * g0 * (3.0 - 2.0 * g0)), 0.0, 1.0));
      vec3 dv = abs(own - alb.rgb);
      if (max(max(dv.r, dv.g), dv.b) < 2.5 / 255.0) {
        float g = clamp(1.0 - length((v - gc) * u_skyP.zw), 0.0, 1.0);
        g = g * g * (3.0 - 2.0 * g);
        float lv = clamp(floor(g * u_skyA.a + 0.5 + (bayer4(ivec2(lp)) - 0.5) * u_skyB.a), 0.0, u_skyA.a);
        skyC = lv < 0.5 ? base : u_skyG.a > 0.5 ? u_skyRamp[int(min(lv, 4.0)) - 1] : base + u_skyG.rgb * (lv / u_skyA.a);
      }
    }
    vec3 c = skyC * u_light.w + air;
    o = vec4(u_mode == 1 ? vec3(0.0) : u_mode == 2 ? vec3(1.0) : u_mode == 3 ? air : c, 0.0);
    return;
  }
  if (zb < 0.5) { o = vec4(0.0, 0.0, 0.0, 0.0); return; }

  float z = zb / 255.0;
  // the px's material row and baked occlusion (id 0, ao 0 = plain shading)
  vec4 mrow = vec4(1.0, 0.0, 0.0, 0.0);
  float mao = 0.0;
  bool munlit = false;
  if (u_matK.x > 0.5) {
    vec2 mb = texelFetch(u_mat, px, 0).rg;
    int mid = int(mb.r * 255.0 + 0.5);
    mao = mb.g;
    if (mid > 0) {
      mrow = texelFetch(u_matTab, ivec2(mid, 0), 0);
      mrow.x *= ${rf.toFixed(7)};
      munlit = texelFetch(u_matTab, ivec2(mid, 1), 0).r > 0.5;
    }
  }
  // (an unlit material wins over the framing band: its own tone, not the band's)
  if (u_frame.a > 0.0 && z < u_frame.a) if (!munlit) {      // framing band: one fixed tone (env.frame, nearer than its z)
    vec3 fc = u_frame.rgb, fr = vec3(0.0);
    if (u_rimCol.a > 0.5) { fr = rimLight(px, z); fc = rimAdd(fc, albedo, fr); }   // env.rim: the edge of the flat band that faces the light
    // a rim-LINE px is never dithered, on the flat frame as on the play plane (alpha 1 = the grade leaves it alone)
    o = vec4(u_mode != 0 ? vec3(0.0) : fc, u_rimK.z > 0.5 && max(max(fr.r, fr.g), fr.b) > 0.0 ? 1.0 : 0.0);
    return;
  }
  vec2 n = (aux.ba * 255.0 - 128.0) / 127.0;
  float nl = dot(n, n);
  vec2 world = u_camera + gl_FragCoord.xy - 1.5;            // integer world px
  bool behind = z > Z_BEHIND;                               // background layers
  // darkness of the PLACE: play plane and foreground only, read at the pixel's world position
  float dk = 0.0;
  if (u_dark.w > 0.5 && !behind) {
    dk = u_dark.x * textureLod(u_darkMap, (world + 0.5 - u_darkRect.xy) * u_darkRect.zw, 0.0).r;
    g_poolK = smoothstep(0.05, 0.30, dk);
  }
  g_dith = bayer4(ivec2(world));

  // ---- light
  float fgW = mix(u_light.x, 1.0, smoothstep(Z_FRAME, Z_FULL_FG, z));
  vec3 L = mix(behind ? u_ambNearF : u_ambNear, behind ? u_ambFarF : u_ambFar, clamp((z - Z_FRONT) / (Z_FAR - Z_FRONT), 0.0, 1.0));
  int li = z < Z_BG_SPLIT1 ? 0 : z < Z_BG_SPLIT2 ? 1 : 2;   // background band of a px beyond Z_BG_START (bg1 \u2026 bg3)
  if (behind) {                                             // a far layer's own ambient (env.ambient.bg1 \u2026 bg3)
    if (z > Z_BG_START && u_ambL[li].a > 0.5) L = u_ambL[li].rgb;
  }
  L *= 1.0 - u_dark.y * dk;                                 // the fill keeps a floor in the dark (darkAmbient)
  // ambient.form: the fill comes from the sky, so a facet that faces up gets more of it and one that faces down less \u2014
  // the form a mass keeps where no key reaches it (in shade, behind the play plane where the GI is one constant)
  if (u_far2.z > 0.0 && nl > 0.001) L *= max(1.0 - u_far2.z * n.y, 0.0);
  // baked contact / crevice occlusion dims the fill, and the key less (env.occlusion)
  float aoKey = 1.0;
  if (mao > 0.0) { L *= 1.0 - mao * u_matK.y; aoKey = 1.0 - mao * u_matK.z; }
  vec3 Lfill = L;

  float sunVis = textureLod(u_sunTex, uv, 0.0).r;
  if (behind && u_far.x > 0.0) sunVis *= mix(1.0, smoothstep(u_shaftQ.z, u_shaftQ.w, shAmt), u_far.x);
  // key shade baked into a background layer (paint/surface.js castKeyShade / paintKeyShade write the occ byte there):
  // a function of the layer's own px, so rigid
  if (behind && u_far2.x > 0.5) sunVis *= mix(1.0, u_far2.y, alb.a);
  // how deep this px sits in that baked shade, for what is added after the key (haze, shafts, pools); an emitter's
  // occ byte is its GI level, never shade
  float shade = behind && u_far2.x > 0.5 && aux.g <= 0.0 ? alb.a : 0.0;
  // sun.face < 1: a camera-facing px gets that share of the key, a facet tilted toward the light more, one rolling away
  // less (its face share \xD7 nz) \u2014 high suns light tops and ledges, faces stay in half light (face 1 = 1 + wrap\xB7N\xB7L)
  float face = u_sun.w < 0.999 ? mix(1.0, sqrt(max(1.0 - nl, 0.0)), 1.0 - u_sun.w) * u_sun.w : 1.0;
  float sunN = clamp(face + u_sun.z * dot(n, u_sun.xy), 0.0, 2.0);
  vec3 sunK = (behind ? u_sunColorF : u_sunColor) * (sunVis * fgW * (1.0 - dk) * aoKey);
  L += sunK * sunN;
  vec3 sunMod = sunK * (sunN - u_sun.w);                   // the key's MODELLING: lit facets +, shaded facets \u2212 (fog.form)

  bool giConst = rigid && behind;                           // constant skylight behind the play plane
  vec3 gi = giConst ? u_giFar.rgb / max(u_gi.x, 1.0e-4) : giFetch(uv);
  // darkness map: the GI was traced with ONE sky scale for the scene; give this pixel the skylight of its own place
  if (u_dark.w > 0.5 && !giConst) gi += min(gi, u_giSky) * ((1.0 - dk) / max(u_dark.z, 1.0e-3) - 1.0);
  float giD = z <= Z_WALL ? 1.0 : exp(-(z - Z_WALL) * u_gi.y * 3.0);
  float giN = 1.0;
  if (!giConst && nl > 0.001 && u_gi.z > 0.0) {
    vec2 dir; float conf;
    if (u_gi.w != 0.0) {
      dir = textureLod(u_giDir, uv, 0.0).rg * u_gi.w;       // toward the dominant light
      float dl = length(dir);
      conf = clamp(dl * 4.0, 0.0, 1.0);
      dir = dl > 1e-5 ? dir / dl : vec2(0.0);
    } else {
      vec2 e = 2.0 * u_invBuf;
      float gx = luma(giFetch(uv + vec2(e.x, 0.0))) - luma(giFetch(uv - vec2(e.x, 0.0)));
      float gy = luma(giFetch(uv + vec2(0.0, e.y))) - luma(giFetch(uv - vec2(0.0, e.y)));
      dir = vec2(gx, gy);
      float gl = length(dir);
      conf = clamp(gl / (luma(gi) * 0.2 + 1e-4), 0.0, 1.0);   // relative change over 4 px
      dir = gl > 1e-7 ? dir / gl : vec2(0.0);
    }
    giN = clamp(1.0 + u_gi.z * conf * dot(n, dir), 0.0, 2.0);
  }
  L += gi * (u_gi.x * giD * giN * fgW);

  if (u_light.z > 0.5) L = bandLight(L, u_light.z, bayer4(ivec2(lp)));
  // actors keep a least light: the tones of a character survive in a dark scene
  bool actor = zb >= ZB_ACTOR_MIN && zb <= ZB_ACTOR_MAX;
  if (u_actor.a > 0.5 && actor) L = max(L, u_actor.rgb);

  // ---- analytic point lights: surface term on the play plane and the foreground (never behind it: it would slide)
  vec3 ptL = vec3(0.0);
  if (u_ptCount > 0 && !behind) {
    if (u_ptW.x > 0.0 || u_ptW.y > 0.0) {
      vec2 wq = world * u_ptW.w;
      g_wob = 0.62 * vnoise(wq) + 0.38 * vnoise(wq * 2.3 + 31.7) - 0.5;
    }
    bool solid = z >= PLAY_Z_MIN - 0.004 && alb.a >= 0.5;
    g_gloss = mrow.y;
    ptL = pointLight(gl_FragCoord.xy, n, solid, actor && zb < ZB_HERO_MAX) * (fgW * aoKey);
    g_spec *= fgW * aoKey;
  }
  // receive: the share of the key, the bounce and the lamps a material takes on top of its fill
  if (mrow.x != 1.0) { L = Lfill + (L - Lfill) * mrow.x; ptL *= mrow.x; }

  // Non-emissive light stays under litClamp; with env.warmCap, warm light (r/g in the ratio range) stops at the warm
  // clamp through a shoulder (identity below the knee), so what it lights keeps its material and form
  vec3 lit = albedo * (L + ptL);
  float m = max(max(lit.r, lit.g), lit.b);
  float warm = u_warm.z < u_warm.w ? smoothstep(u_warm.z, u_warm.w, lit.r / max(lit.g, 1e-4)) : 0.0;
  float cap = mix(u_far.y, min(u_far.y, u_warm.x), warm);
  float knee = cap * mix(1.0, u_warm.y, warm);
  if (m > knee) lit *= (cap - knee > 1.0e-4 ? knee + (cap - knee) * (1.0 - exp(-(m - knee) / (cap - knee))) : cap) / m;
  // toe: nothing lit sinks under env.toe (see the header)
  if (u_toe.a > 0.5) {
    float tl = max(max(u_toe.r, u_toe.g), u_toe.b), ml = max(max(lit.r, lit.g), lit.b);
    // u_toe.a = 1: soft maximum (the darks all land ON the toe). u_toe.a = 1 + K (K \u2265 1.5): the lift fades as
    // e^(\u2212l / (K\xB7toe)) \u2014 slope 1 \u2212 1/K at black, so tones darker than the toe keep most of their separation.
    // toeAlbedo: the lift is scaled by the albedo, its shape is not
    float tk = u_toe2.x > 0.0 ? 1.0 + u_toe2.x * clamp(luma(albedo) * u_toe2.y - 1.0, u_toe2.w, 1.0) : 1.0;
    lit += u_toe.rgb * (tk * (u_toe.a > 1.5 ? exp(-ml / ((u_toe.a - 1.0) * max(tl, 1.0e-5))) : (sqrt(ml * ml + tl * tl) - ml) / max(tl, 1.0e-5)));
  }
  lit += albedo * (aux.g * 4.0 * u_light.y);
  // transl: light through the px (the key its front does not get; the area glow of its own layer position)
  if (mrow.z > 0.0) {
    vec3 thr = sunK * clamp(1.0 - sunN, 0.0, 1.0);
    if (u_areaCount > 0) thr += areaGlow(lp, cls, vec3(1.0), areaBand(z, zb));
    lit += albedo * thr * mrow.z;
  }
  // gloss: the light's own colour in flat levels, under the bloom threshold
  if (mrow.y > 0.0) {
    vec3 sp = g_spec + sunK * glossLevel(n, vec3(u_sun.xy, 1.0));
    if (max(max(sp.r, sp.g), sp.b) > 0.0) {
      vec3 v = lit + sp * mrow.y;
      if (u_matK.w > 0.0) { float cp = max(u_matK.w, luma(lit)), mv = luma(v); if (mv > cp) v *= cp / mv; }
      lit = v;
    }
  }
  // env.rim: light from behind on the silhouette edge that faces it (play plane and foreground only)
  vec3 rimL = vec3(0.0);
  if (u_rimCol.a > 0.5 && !behind && !munlit) { rimL = rimLight(px, z); lit = rimAdd(lit, albedo, rimL); }
  // unlit: the albedo is the final tone (the grade undone); nothing above reaches it
  if (munlit) lit = srgbToLinear(clamp((alb.rgb - 0.5) * u_unlit.x + 0.5, 0.0, 1.0)) * u_unlit.yzw;
  // the line is never dithered (a seam between two palette entries would dot it)
  bool rimLine = u_rimK.z > 0.5 && max(max(rimL.r, rimL.g), rimL.b) > 0.0;

  // ---- depth fog (never on the play plane)
  float d = clamp((z - u_fog.y) / max(1.0 - u_fog.y, 1e-3), 0.0, 1.0);
  float f = behind ? 1.0 - exp(-2.0 * u_fog.x * d * d) : 0.0;
  // a background band's own fog (env.fog.layers): its density on the same curve, or its share outright
  bool fogBand = behind && z > Z_BG_START;
  if (fogBand && u_fogLK[li].x > 0.5) f = u_fogLK[li].x > 1.5 ? u_fogLK[li].y : 1.0 - exp(-2.0 * u_fogLK[li].y * d * d);
  // height: at the pixel's home world y when rigid (the world row it sits behind when it crosses the centre)
  if (u_fog.z != 0.0) f *= exp(-u_fog.z * max((u_fog2.x - (rigid ? hv.y + homeCam.y : world.y)) * u_fog2.y, 0.0));
  if (u_fog.w > 0.0 && f > 0.0) {
    // the pixel's own layer space: mist bands move with the layer they fog, not with the play plane
    vec2 wp = rigid ? floor(lp * 0.5) : floor(((gl_FragCoord.xy - 1.5) + floor(u_camera * parallaxOf(z))) * 0.5);   // 2\xD72 layer blocks
    // rigid background: the mist does not drift (a drifting quantised field re-forms its bands)
    float t = rigid ? 0.0 : (u_far.z > 0.0 ? floor(u_time * u_far.z) / u_far.z : u_time) * u_fog2.w;
    float mn = 0.65 * vnoise(wp * (2.0 * u_fog2.z) + vec2(t, t * 0.31) * u_fog2.z)
             + 0.35 * vnoise(wp * (5.4 * u_fog2.z) - vec2(t * 1.7, t * 0.2) * u_fog2.z + 17.0);
    mn = floor(mn * 6.0 + 0.5) / 6.0;                       // quantised \u2192 flat pixel-art bands
    f = clamp(f * (1.0 + u_fog.w * (mn * 2.0 - 1.0) * 2.0), 0.0, 1.0);
  }
  if (u_toe2.z > 0.0 && behind) f *= 1.0 - clamp(aux.g * 4.0 * u_toe2.z, 0.0, 1.0);   // a far emitter's own glow reaches through the haze
  // fog.keepShade: a px in baked key shade takes less of the haze (the dark end of a far plane survives a day haze)
  if (u_misc.w > 0.0 && shade > 0.0) f *= 1.0 - u_misc.w * shade;
  vec3 fogCol = mix(u_fogNear, u_fogFar, d);
  if (fogBand && u_fogL[li].a > 0.5) fogCol = u_fogL[li].rgb;
  // fog.hue: the haze takes on the material's own hue (its luma unchanged), so a warm far mass in bright daylight stays
  // warm and lighter instead of going to the fog's grey
  if (u_far2.w > 0.0 && f > 0.0) fogCol *= mix(vec3(1.0), clamp(albedo / max(luma(albedo), 1.0e-3), vec3(0.0), vec3(2.5)), u_far2.w);
  vec3 c = mix(lit, fogCol, f);
  // fog.form: the fog veils the body but keeps this share of the key's modelling (lit ledges, shaded flanks) \u2014 a
  // function of the pixel's own normal and depth, so it stays rigid
  if (u_far.w > 0.0 && f > 0.0 && !munlit) c = max(c + albedo * sunMod * (f * u_far.w), vec3(0.0));

  // ---- shafts live between zNear..zFar: the play plane occludes them, far layers are washed
  vec3 air = shafts * smoothstep(u_shaft.x, u_shaft.y, z);
  if (u_areaCount > 0 && z >= Z_AIR) air += areaGlow(lp, cls, min(albedo * 4.0, vec3(2.0)), areaBand(z, zb));
  // sun.farShadowAir: shafts and sun pools do not undo a baked shade
  if (u_misc.z < 1.0 && shade > 0.0) air *= mix(1.0, u_misc.z, shade);
  c += air;

  if (u_mode == 1) c = fogCol * f;
  else if (u_mode == 2) c = L + ptL + rimL;
  else if (u_mode == 3) c = air;
  // a = 1 where a point light lights the surface: the grade pass does not dither there
  o = vec4(c, rimLine || max(max(ptL.r, ptL.g), ptL.b) > 0.02 ? 1.0 : 0.0);
  if (munlit) o.a = 2.0;                                    // a fixed tone: the grade adds no bloom and no dither
}
`});function Bf(t,e,n){let r=n.width,a=n.height,o={...Da(t,e),filter:t.NEAREST},s=ke(t,{width:r,height:a,attachments:[o]}),i=ke(t,{width:r,height:a,attachments:[o]}),l=De(t,Ye,Pf,"composite"),c=l.loc;t.useProgram(l.program),t.uniform1i(c.u_albedo,0),t.uniform1i(c.u_aux,1),t.uniform1i(c.u_sunTex,2),t.uniform1i(c.u_giTex,3),t.uniform1i(c.u_shaftsTex,4),t.uniform1i(c.u_giDir,5),t.uniform1i(c.u_scene,6),t.uniform1i(c.u_darkMap,7),t.uniform1i(c.u_mat,8),t.uniform1i(c.u_matTab,9);let f=new Uint8Array(256),u=new Float32Array(4),h=new Float32Array(4),m=an(t,{width:32,height:2,data:Xl(f)}),d=jl(),g=()=>{let C=jl();C!==d&&(d=C,t.bindTexture(t.TEXTURE_2D,m),t.texSubImage2D(t.TEXTURE_2D,0,0,0,32,2,t.RGBA,t.UNSIGNED_BYTE,Xl(f)))};t.uniform2f(c.u_invBuf,1/r,1/a);let y=new Float32Array(4),M=new Float32Array(4),E=new Float32Array(4),x=new Float32Array(ba*4),p=new Float32Array(ba*4),b=new Float32Array(ba*4),w=new Float32Array(ba),T=new Float32Array(Ba),O=new Float32Array(Ba),v=new Float32Array(Ba*4),Y=new Float32Array(Ba*4),N=new Float32Array(Ba*4),R=new Float32Array(hi),j=new Float32Array(hi),L=new Float32Array(hi),V=new Int32Array(hi).fill(-1e9),q=0,U=NaN,H=null,_=!0;function k(C,G,ut,Dt){let Et=-1,_t=0,Lt=-1,Rt=576;for(let qt=0;qt<hi;qt++){if(q-V[qt]>30){Et<0&&(Et=qt);continue}let Qt=R[qt]-C,te=j[qt]-G,se=Qt*Qt+te*te;if(se<4)return V[qt]!==q&&(L[qt]=Math.min(1,L[qt]+ut),V[qt]=q,R[qt]=C,j[qt]=G),L[qt];V[qt]!==q&&se<Rt&&(Rt=se,Lt=qt),V[qt]<V[_t]&&(_t=qt)}if(Dt)return-1;if(Lt>=0)return L[Lt]=Math.min(1,L[Lt]+ut),V[Lt]=q,R[Lt]=C,j[Lt]=G,L[Lt];if(Et<0&&V[_t]===q)return 1;let Bt=Et>=0?Et:_t;return R[Bt]=C,j[Bt]=G,L[Bt]=_||ut>=1?1:Math.min(1,ut),V[Bt]=q,L[Bt]}let S={candidates:0,used:0,budget:t0,slots:ba,dropped:0,droppedIdx:new Int16Array(Ba),overCap:0},I=new Int16Array(Ba),W=new Float32Array(Ba),$=new Set,B=new Float32Array(Ba),Z=0,A=C=>C.name||`${B1[C.kind]||"plain"} at view ${Math.round(C.x-1)},${Math.round(C.y-1)}`;function F(C,G,ut,Dt){if($.size>96)return;let Et=[],_t=0;for(let Lt=0;Lt<2;Lt++)for(let Rt=0;Rt<G;Rt++){let Bt=C[S.droppedIdx[Rt]];if(!Bt.name!=(Lt===1))continue;let qt=A(Bt);$.has(qt)||($.add(qt),_t++,Et.length<4&&Et.push(`"${qt}" ${Math.round(B[Rt]*100)} %`))}_t!==0&&console.warn(`[renderer] light budget: ${ut} analytic lights reach the view and ${Dt} are shown in full (env.lights.budget; important lights first, then nearest the view centre). Faded out: ${Et.join(", ")}${_t>Et.length?`, +${_t-Et.length} more`:""}. Mark the light that must stay { important: true }, merge small lights (a string of lamps = a few lights), drop fills, or raise env.lights.budget (max ${ba}). stats.lightBudget lists them.`)}let D=new Float32Array(3),K=new Float32Array(4),rt=new Int32Array(qe*2),Mt=new Float32Array(qe).fill(-10),St=new Float32Array(qe*2).fill(1),Nt=new Float32Array(2),It=new Float32Array([1,1]),At={internalFormat:t.R8,format:t.RED,type:t.UNSIGNED_BYTE,filter:t.LINEAR},tt=an(t,{width:1,height:1,data:new Uint8Array([255]),...At}),zt=null,at=0,dt=0,vt=-1,kt=new Float32Array(4),$t=new Float32Array(4),xt={tex:tt,u:kt,rect:$t};function Gt(C){let G=C.darkMap;return!G||!G.on||!G.data||!(G.cols>0&&G.rows>0)||G.data.length<G.cols*G.rows?!1:(G.version===vt&&zt||(t.activeTexture(t.TEXTURE7),t.pixelStorei(t.UNPACK_ALIGNMENT,1),!zt||G.cols!==at||G.rows!==dt?(zt&&t.deleteTexture(zt),zt=an(t,{width:G.cols,height:G.rows,data:G.data,...At}),at=G.cols,dt=G.rows):(t.bindTexture(t.TEXTURE_2D,zt),t.texSubImage2D(t.TEXTURE_2D,0,0,0,at,dt,t.RED,t.UNSIGNED_BYTE,G.data)),t.pixelStorei(t.UNPACK_ALIGNMENT,4),vt=G.version),!0)}let Q=new Float32Array(4),lt=new Float32Array(4),ht=new Float32Array(4),ct=new Float32Array(4),ot=new Float32Array(4),ft=new Float32Array(12),mt=ft,wt=ft.subarray(0,4),jt=ft.subarray(4,8),nt=ft.subarray(8,12);function Ct(C){let G=C.ctx,ut=G&&G.lights,Dt=C.pt;if(!ut||!G.scene||Dt[0]<=0)return 0;let Et=Dt[1],_t=Dt[2],Lt=C.ptBreath[0],Rt=C.ptBreath[1],Bt=C.camI[0],qt=C.camI[1],Qt=C.pool,te=C.ptTint,se=Dt[3]>=1?Math.min(ba,Dt[3]):t0,ne=C.time[0],Vt=ne>U?(ne-U)*60:ne===U?0:1e6,we=C.ptArrive>=0?C.ptArrive:D1,be=we>0?Vt/we:1;G.env!==H&&(H=G.env,_=!0,V.fill(-1e9)),q++,U=ne;for(let Re=0;Re<ut.length;Re++){let Ht=ut[Re];Ht.kind===1&&Ht.intensity>0&&Ht.radius>0&&k(Ht.x+Bt,Ht.y+qt,be,!0)}G.pointRampFrame=G.frame;let ve=0,Ee=0;for(let Re=0;Re<ut.length;Re++){let Ht=ut[Re];if(!(Ht.intensity>0)||!(Ht.radius>0)||Ht.kind!==1&&Ht.kind!==2&&Ht.kind!==3&&!(Qt[0]>0&&Ht.intensity>=Qt[2]&&Ht.radius>=24))continue;let Le=Ht.intensity,et=Ht.radius,Ot=1;if(Ht.kind===1){let ce=k(Ht.x+Bt,Ht.y+qt,be,!1),mn=ce*ce*(3-2*ce);Ht.ramp=mn,Le*=mn,Lt>0&&(Le*=1+Lt*Math.sin(Rt+(Ht.x+Bt)*.731+(Ht.y+qt)*.377))}if(Ht.kind===2){let ce=C.spark;if(Le=ce[0]*Math.min(1.6,Math.max(Ht.intensity,ce[2]*Math.min(1,Ht.intensity*10))),!(Le>.004))continue;et=Ht.radius*ce[1],Ot=-1}else if(Ht.kind===3){if(Le=Ht.intensity*C.glowL[0],et=Ht.radius*C.glowL[1],Ot=.001,!(Le>.004))continue}else if(Ht.kind!==1&&(Le=Qt[0]*Math.min(1.5,Ht.intensity),et=Ht.radius*Qt[1],Ot=0,!(Le>.004)))continue;let Wt=et*_t;if(Ht.x<-Wt||Ht.y<-Wt||Ht.x>r+Wt||Ht.y>a+Wt)continue;if(ve>=Ba){Ee++;continue}let Zt=Ht.x-r*.5,Jt=Ht.y-a*.5;T[ve]=Math.sqrt(Zt*Zt+Jt*Jt)-et+(Ht.kind===2?-4096:Ht.kind===1?0:Ht.kind===3?2048:4096)+(Ht.important?j1:0),I[ve]=Re;let he=Math.min(Ht.x+Wt,r+Wt-Ht.x),ue=Math.min(Ht.y+Wt,a+Wt-Ht.y);W[ve]=Math.min(1,Math.min(he,ue)/Math.max(N1,Wt*.5)),O[ve]=W[ve]*(Ht.kind===1?Math.min(1,Ht.intensity*2):1);let ye=ve*4,Yt=C.ptColor[3]>.5&&(Ht.kind===1||Ht.kind===2||Ht.kind!==3&&!(Qt[3]>.5))?C.ptColor:Ht.color;v[ye]=Ht.x,v[ye+1]=Ht.y,v[ye+2]=Math.max(1,et*Et),v[ye+3]=Wt;let $e=Ht.aspect;N[ye]=$e>0?$e:1,N[ye+1]=Ht.soft?1:0,N[ye+2]=0,N[ye+3]=0,Y[ye]=Yt[0]*Le*te[0],Y[ye+1]=Yt[1]*Le*te[1],Y[ye+2]=Yt[2]*Le*te[2],Y[ye+3]=Ot,ve++}let Ge=ve>se,Ae=0,me=0;for(let Re=0;Re<ve;Re++){let Ht=1,Le=T[Re];if(Ge){let Zt=0;for(let Jt=0;Jt<ve;Jt++){if(Jt===Re)continue;let he=(Le-T[Jt])*(1/O1)+.5;he>0&&(Zt+=O[Jt]*(he<1?he:1))}if(Ht=se-Zt,Ht<Uf&&W[Re]>=1&&(B[me]=Math.max(0,Ht),S.droppedIdx[me++]=I[Re]),!(Ht>.004))continue;Ht>1&&(Ht=1)}let et=Ae<ba?Ae:ba-1;if(Ae>=ba&&Le>=w[et]){Ge&&Ht<Uf||(B[me]=0,S.droppedIdx[me++]=I[Re]);continue}for(;et>0&&w[et-1]>Le;){w[et]=w[et-1];for(let Zt=0;Zt<4;Zt++)x[et*4+Zt]=x[(et-1)*4+Zt],p[et*4+Zt]=p[(et-1)*4+Zt],b[et*4+Zt]=b[(et-1)*4+Zt];et--}w[et]=Le;let Ot=et*4,Wt=Re*4;x[Ot]=v[Wt],x[Ot+1]=v[Wt+1],x[Ot+2]=v[Wt+2],x[Ot+3]=v[Wt+3],p[Ot]=Y[Wt]*Ht,p[Ot+1]=Y[Wt+1]*Ht,p[Ot+2]=Y[Wt+2]*Ht,p[Ot+3]=Y[Wt+3],b[Ot]=N[Wt],b[Ot+1]=N[Wt+1],b[Ot+2]=N[Wt+2],b[Ot+3]=N[Wt+3],Ae<ba&&Ae++}_=!1,S.candidates=ve,S.used=Ae,S.dropped=me,S.overCap=Ee;let Pe=0;for(let Re=0;Re<me;Re++){let Ht=ut[S.droppedIdx[Re]];Pe=Math.imul(Pe^S.droppedIdx[Re]+1,16777619),Pe=Math.imul(Pe^Math.round(Ht.x),16777619),Pe=Math.imul(Pe^Math.round(Ht.y),16777619)}return me>0&&Pe!==Z&&F(ut,me,ve,se),Z=Pe,Ee>0&&!$.has("#over")&&($.add("#over"),console.warn(`[renderer] light budget: more than ${Ba} analytic lights reach the view; ${Ee} were ignored this frame. Merge small lights (a string of lamps = a few lights, not one each).`)),Ae}return{target:s,scratch:i,pointStats:S,get texture(){return s.tex[0]},get dark(){return xt.tex=kt[3]>.5&&zt?zt:tt,xt},get materials(){return t.activeTexture(t.TEXTURE9),g(),t.activeTexture(t.TEXTURE0),m},render(C,G,ut=0,Dt=s){Dt.bind(),t.disable(t.BLEND),t.useProgram(l.program);let Et=Ct(G);t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,C.gAlbedo),t.activeTexture(t.TEXTURE1),t.bindTexture(t.TEXTURE_2D,C.gAux),t.activeTexture(t.TEXTURE2),t.bindTexture(t.TEXTURE_2D,C.sun),t.activeTexture(t.TEXTURE3),t.bindTexture(t.TEXTURE_2D,C.gi),t.activeTexture(t.TEXTURE4),t.bindTexture(t.TEXTURE_2D,C.shafts),t.activeTexture(t.TEXTURE5),t.bindTexture(t.TEXTURE_2D,C.giDir||C.gi),t.activeTexture(t.TEXTURE6),t.bindTexture(t.TEXTURE_2D,Et>0?G.ctx.scene:C.gAlbedo);let _t=G.darkU[3]>.5&&Gt(G);t.activeTexture(t.TEXTURE7),t.bindTexture(t.TEXTURE_2D,_t&&zt?zt:tt);let Lt=C.gMat;t.activeTexture(t.TEXTURE8),t.bindTexture(t.TEXTURE_2D,Lt||tt),t.activeTexture(t.TEXTURE9),g(),t.bindTexture(t.TEXTURE_2D,m);let Rt=G.matK;u[0]=Lt&&C.matOn?1:0,u[1]=Rt?Rt[1]:.6,u[2]=Rt?Rt[2]:.3,u[3]=Rt?Rt[3]:0,t.uniform4fv(c.u_matK,u);{let Vt=G.grade,we=G.tint,be=Math.max(.001,Vt[0]);h[0]=1/Math.max(.001,Vt[1]),h[1]=1/(be*Math.max(.001,we[0])),h[2]=1/(be*Math.max(.001,we[1])),h[3]=1/(be*Math.max(.001,we[2])),t.uniform4fv(c.u_unlit,h)}if(_t){let Vt=G.darkMap,we=Vt.tile>0?Vt.tile:8;kt[0]=G.darkU[0],kt[1]=G.darkU[1],kt[2]=G.darkU[2],kt[3]=1,$t[0]=Vt.x,$t[1]=Vt.y,$t[2]=1/(Vt.cols*we),$t[3]=1/(Vt.rows*we),t.uniform4fv(c.u_darkRect,$t),t.uniform3fv(c.u_giSky,G.giSkyL)}else kt[0]=0,kt[1]=0,kt[2]=1,kt[3]=0;t.uniform4fv(c.u_dark,kt),t.uniform4fv(c.u_ptDith,G.ptDith),t.uniform4fv(c.u_ptW,G.ptW),t.uniform4fv(c.u_poolQ,G.poolQ),t.uniform4fv(c.u_toe2,G.toe2),t.uniform4fv(c.u_ambL,G.ambL),t.uniform4fv(c.u_warm,G.warm);let Bt=G.skyLv;if(Bt[0]>.5){let Vt=r-2,we=a-2,be=(Bt[2]>0?Bt[2]:G.skyGlow[2])*we;Q[0]=G.skyTop[0],Q[1]=G.skyTop[1],Q[2]=G.skyTop[2],Q[3]=Bt[0],lt[0]=G.skyBottom[0],lt[1]=G.skyBottom[1],lt[2]=G.skyBottom[2],lt[3]=Bt[1],ht[0]=G.skyGlowColor[0],ht[1]=G.skyGlowColor[1],ht[2]=G.skyGlowColor[2],ht[3]=Bt[3],ct[0]=G.skyGlow[0]*Vt,ct[1]=G.skyGlow[1]*we,ct[2]=1/Math.max(1,G.skyGlow[2]*we),ct[3]=1/Math.max(1,be),ot[0]=G.skyGlowPar||0,ot[1]=G.skyGlowParY||0,ot[2]=we,ot[3]=0,t.uniform4fv(c.u_skyB,lt),t.uniform4fv(c.u_skyG,ht),t.uniform4fv(c.u_skyP,ct),t.uniform4fv(c.u_skyQ,ot),Bt[3]>.5&&t.uniform3fv(c.u_skyRamp,G.skyRamp)}else Q[3]=0;t.uniform4fv(c.u_skyA,Q),t.uniform2f(c.u_camera,G.camI[0],G.camI[1]);let qt=G.cls;qt?(t.uniform1fv(c.u_clsZ,qt.z),t.uniform1i(c.u_clsWorld,qt.world),t.uniform1i(c.u_clsSky,qt.sky),t.uniform1i(c.u_clsCount,qt.count),t.uniform2iv(c.u_clsScroll,qt.scroll),t.uniform2fv(c.u_clsPar,qt.par),t.uniform2fv(c.u_camRange,qt.camRange),t.uniform2fv(c.u_farPar,qt.farPar)):(t.uniform1fv(c.u_clsZ,Mt),t.uniform1i(c.u_clsWorld,0),t.uniform1i(c.u_clsSky,-1),t.uniform1i(c.u_clsCount,1),rt[0]=G.camI[0]-1,rt[1]=G.camI[1]-1,t.uniform2iv(c.u_clsScroll,rt),t.uniform2fv(c.u_clsPar,St),t.uniform2fv(c.u_camRange,Nt),t.uniform2fv(c.u_farPar,It));let Qt=!!C.frozen&&!!qt&&G.frz[2]>.5;K[0]=Qt?G.frz[0]:0,K[1]=Qt?G.frz[1]:0,K[2]=Qt?1:0,K[3]=0,t.uniform4fv(c.u_frz,K),Qt&&t.uniform4fv(c.u_frzBand,G.frzBand),t.uniform1i(c.u_frzCls,Qt&&G.frzOverlay&&qt.far>=0?qt.far:-1),t.uniform4fv(c.u_giFar,G.giFar),t.uniform3fv(c.u_ambNear,_t?G.ambNear0:G.ambNear),t.uniform3fv(c.u_ambFar,_t?G.ambFar0:G.ambFar),t.uniform3fv(c.u_sunColor,_t?G.sunColor0:G.sunColor),t.uniform3fv(c.u_ambNearF,G.farAmbNear),t.uniform3fv(c.u_ambFarF,G.farAmbFar),t.uniform3fv(c.u_sunColorF,G.farSun),t.uniform4fv(c.u_sun,G.sun),y[0]=G.gi[0],y[1]=G.gi[1],y[2]=G.gi[2],y[3]=C.giDir?G.gi[3]:0,t.uniform4fv(c.u_gi,y),t.uniform4fv(c.u_light,G.light),t.uniform3fv(c.u_fogNear,G.fogNear),t.uniform3fv(c.u_fogFar,G.fogFar),t.uniform4fv(c.u_fog,G.fog),M[0]=G.fog2[0]===G.fog2[0]?G.fog2[0]:G.camI[1]+(a-2),M[1]=G.fog2[1],M[2]=G.fog2[2],M[3]=G.fog2[3],t.uniform4fv(c.u_fog2,M),t.uniform3fv(c.u_shaft,G.shaft),t.uniform4fv(c.u_shaftCol,G.shaftCol),t.uniform4fv(c.u_shaftQ,G.shaftQ),t.uniform4fv(c.u_far,G.far),t.uniform4fv(c.u_far2,G.far2),t.uniform4fv(c.u_misc,G.misc);let te=Qt?G.frzBeam:G.ctx&&G.ctx.shaftBeam;te&&te[0]>.5?(mt[0]=te[1],mt[1]=te[2],mt[2]=te[3],mt[3]=te[4],mt[4]=te[5],mt[5]=te[6],mt[6]=te[7],mt[7]=te[8],mt[8]=te[9],mt[9]=te[10],mt[10]=te[11],mt[11]=te[12]):mt[0]=0,t.uniform4fv(c.u_beamA,wt),t.uniform4fv(c.u_beamB,jt),t.uniform4fv(c.u_beamC,nt);let se=G.frame;if(se[3]>0){let Vt=G.grade,we=G.tint,be=Math.max(.001,Vt[1]),ve=Math.max(.001,Vt[0]);for(let Ee=0;Ee<3;Ee++){let Ge=(P1(se[Ee])-.5)/be+.5;E[Ee]=C1(Math.min(1,Math.max(0,Ge)))/(ve*Math.max(.001,we[Ee]))}E[3]=se[3]}else E[3]=0;t.uniform4fv(c.u_frame,E),t.uniform1i(c.u_ptCount,Et),t.uniform4fv(c.u_actor,G.actor),t.uniform4fv(c.u_toe,G.toe);let ne=Math.min(Or,G.areaCount|0);if(t.uniform1i(c.u_areaCount,ne),ne>0&&(t.uniform4fv(c.u_area,G.area),t.uniform4fv(c.u_areaCol,G.areaCol),t.uniform4fv(c.u_areaK,G.areaK),t.uniform3fv(c.u_areaLv,G.areaLv)),t.uniform4fv(c.u_rimCol,G.rimCol),G.rimCol[3]>.5){t.uniform4fv(c.u_rim,G.rim),t.uniform4fv(c.u_rimK,G.rimK),t.uniform4fv(c.u_rimP,G.rimP);let Vt=G.playExt;t.uniform4i(c.u_rimExt,Vt[0]-G.camI[0]+1,Vt[1]-G.camI[1]+1,Vt[2]-G.camI[0]+1,Vt[3]-G.camI[1]+1)}if(t.uniform4fv(c.u_fogL,G.fogL),t.uniform4fv(c.u_fogLK,G.fogLK),Et>0){t.uniform4fv(c.u_ptPos,x),t.uniform4fv(c.u_ptCol,p),t.uniform4fv(c.u_ptExt,b),t.uniform3fv(c.u_ptT,G.ptT);let Vt=G.ptV,we=G.pt[0];D[0]=Vt[0]*we,D[1]=Vt[1]*we,D[2]=Vt[2]*we,t.uniform3fv(c.u_ptV,D),t.uniform4fv(c.u_ptOpt,G.ptOpt),t.uniform4fv(c.u_ptQ,G.ptQ),t.uniform3fv(c.u_ptNear,G.ptNear),t.uniform2fv(c.u_ptN,G.ptN)}return t.uniform1f(c.u_giRange,C.giRange|0),t.uniform1i(c.u_mode,ut),t.bindVertexArray(null),t.drawArrays(t.TRIANGLES,0,3),t.activeTexture(t.TEXTURE8),t.bindTexture(t.TEXTURE_2D,null),t.activeTexture(t.TEXTURE7),t.bindTexture(t.TEXTURE_2D,null),t.activeTexture(t.TEXTURE6),t.bindTexture(t.TEXTURE_2D,null),t.activeTexture(t.TEXTURE0),Dt.tex[0]},dispose(){s.dispose(),i.dispose(),zt&&t.deleteTexture(zt),t.deleteTexture(tt),t.deleteTexture(m),t.deleteProgram(l.program)}}}var di,t0,O1,N1,Ba,D1,hi,C1,P1,U1,B1,Uf,j1,e0=Je(()=>{Yn();Ql();Kr();ur();di=Object.freeze({normal:0,fog:1,light:2,haze:3}),t0=12,O1=96,N1=48,Ba=64,D1=9,hi=48,C1=t=>t<=.04045?t/12.92:Math.pow((t+.055)/1.055,2.4),P1=t=>t<=0?0:t<=.0031308?t*12.92:1.055*Math.pow(t,1/2.4)-.055,U1=Object.freeze({plain:0,point:1,spark:2,glow:3}),B1=["plain","point","spark","glow"],Uf=.25,j1=-8192});var jf,Fs,n0,a0,mi,Xf,qf,Gf,r0,$f,Wf,Hf,Vf,Yf,Kf,Zf=Je(()=>{Pa();jf=0,Fs=1,n0=2,a0=3,mi=4,Xf=5,qf=6,Gf=7,r0=9,$f=8,Wf=10,Hf=11,Vf=12,Yf=`#version 300 es
precision highp float;
precision highp int;
layout(location = 0) in vec4 a_g0;
layout(location = 1) in vec4 a_g1;       // x: line radius, y: gain
layout(location = 2) in vec4 a_color;    // sRGB rgb + alpha
layout(location = 3) in uvec4 a_flags;   // type, blend (0 alpha, 1 add), lit (bit 0) + on material (bit 1), z byte (0 = no depth test)
layout(location = 4) in vec4 a_g2;
layout(location = 5) in vec4 a_g3;
layout(location = 6) in vec4 a_g4;
layout(location = 7) in vec4 a_g5;
uniform vec2 u_origin;
uniform vec2 u_bufSize;
flat out vec4 v_g0;
flat out vec4 v_g1;
flat out vec4 v_g2;
flat out vec4 v_g3;
flat out vec4 v_g4;
flat out vec4 v_g5;
flat out vec4 v_color;
flat out ivec4 v_flags;
void main() {
  int type = int(a_flags.x);
  vec2 c = vec2(float(gl_VertexID & 1), float((gl_VertexID >> 1) & 1));
  vec2 s = c * 2.0 - 1.0;
  vec4 g0 = a_g0;
  vec2 pos;
  if (type == 1 || type == 10 || type == 11 || type == 12) {
    g0 -= u_origin.xyxy;
    pos = mix(g0.xy - 0.5, g0.zw + 0.5, c);
  } else if (type == 2) {
    g0 -= u_origin.xyxy;
    vec2 d = g0.zw - g0.xy;
    float len = length(d);
    vec2 t = len > 1e-5 ? d / len : vec2(1.0, 0.0);
    vec2 n = vec2(-t.y, t.x);
    float r = max(a_g1.x, 0.5) + 1.5;
    pos = mix(g0.xy - t * r, g0.zw + t * r, c.x) + n * (r * s.y);
  } else if (type == 4) {
    g0 -= u_origin.xyxy;
    vec2 cc = a_g1.zw - u_origin;
    pos = gl_VertexID == 0 ? g0.xy : gl_VertexID == 1 ? g0.zw : cc;
  } else if (type == 5) {
    g0.xy -= u_origin;
    pos = g0.xy + (g0.z * vec2(1.0, max(a_g1.z, 1e-3)) + 1.0) * s;
  } else if (type == 6 || type == 7) {
    g0.xy -= u_origin;
    pos = g0.xy + (g0.zw + 1.0) * s;
  } else if (type == 9) {
    g0 -= u_origin.xyxy;
    float R = max(a_g4.x, a_g4.y) + abs(a_g4.z) + 1.0;
    pos = mix(min(g0.xy, g0.zw) - R, max(g0.xy, g0.zw) + R, c);
  } else if (type == 8) {
    g0.xy -= u_origin;
    float hw = g0.w + a_g2.y * 1.3 + 1.0;
    int sd = int(a_g1.x + 0.5);                          // the way it runs: 0 down, 1 right, 2 up, 3 left
    if (sd == 1) pos = vec2(mix(g0.x - 1.0, g0.x + g0.z + 1.0, c.x), g0.y + hw * s.y);
    else if (sd == 2) pos = vec2(g0.x + hw * s.x, mix(g0.y - g0.z - 1.0, g0.y + 1.0, c.y));
    else if (sd == 3) pos = vec2(mix(g0.x - g0.z - 1.0, g0.x + 1.0, c.x), g0.y + hw * s.y);
    else pos = vec2(g0.x + hw * s.x, mix(g0.y - 1.0, g0.y + g0.z + 1.0, c.y));
  } else {
    g0.xy -= u_origin;
    pos = g0.xy + (g0.z + 1.0) * s;
  }
  v_g0 = g0;
  v_g1 = a_g1;
  v_g2 = a_g2;
  v_g3 = a_g3;
  v_g4 = a_g4;
  v_g5 = a_g5;
  v_color = a_color;
  v_flags = ivec4(a_flags);
  gl_Position = vec4(pos / u_bufSize * 2.0 - 1.0, 0.0, 1.0);
}
`,Kf=`${In}
${Ca}
${ys}
${Lr}
${xs}
flat in vec4 v_g0;
flat in vec4 v_g1;
flat in vec4 v_g2;
flat in vec4 v_g3;
flat in vec4 v_g4;
flat in vec4 v_g5;
flat in vec4 v_color;
flat in ivec4 v_flags;
uniform sampler2D u_aux;
uniform sampler2D u_mat;      // gMat: r = material id
uniform sampler2D u_matTab;   // the material table (a = reflect)
uniform sampler2D u_sun;
uniform sampler2D u_giTex;
uniform vec2 u_invBuf;
uniform vec3 u_ambient;
uniform vec3 u_sunColor;
uniform vec4 u_gi;          // x = GI intensity
uniform float u_giRange;    // > 0: u_giTex is RGBA8 sqrt-encoded (rgb\xB7rgb\xB7range)
uniform sampler2D u_darkMap; // the composite's darkness map (world space; see composite.glsl.js DARKNESS)
uniform vec4 u_darkRect;    // xy = world px of the map's top-left, zw = 1 / map size in px
uniform vec4 u_dark;        // x = env.dark, y = darkAmbient, w = 1 when a map is on
uniform vec2 u_origin;      // world px of buffer px (0, 0) (shared with the vertex shader)
uniform vec2 u_camF;        // the frame's float camera (layer anchoring: floor(camF \xB7 parallax), as the G-buffer does)
uniform sampler2D u_scene;  // the frame before this pass (blend 'mix', shimmer); a 1\xD71 stand-in when nothing reads it
out vec4 o;

// linear rgb \u2194 Oklab (blend 'mix'). The matrices are Bj\xF6rn Ottosson's Oklab (published as public domain / MIT).
vec3 toOklab(vec3 c) {
  c = max(c, vec3(0.0));
  float l = 0.4122214708 * c.r + 0.5363325363 * c.g + 0.0514459929 * c.b;
  float m = 0.2119034982 * c.r + 0.6806995451 * c.g + 0.1073969566 * c.b;
  float s = 0.0883024619 * c.r + 0.2817188376 * c.g + 0.6299787005 * c.b;
  l = pow(l, 1.0 / 3.0); m = pow(m, 1.0 / 3.0); s = pow(s, 1.0 / 3.0);
  return vec3(0.2104542553 * l + 0.7936177850 * m - 0.0040720468 * s,
              1.9779984951 * l - 2.4285922050 * m + 0.4505937099 * s,
              0.0259040371 * l + 0.7827717662 * m - 0.8086757660 * s);
}
vec3 fromOklab(vec3 c) {
  float l = c.x + 0.3963377774 * c.y + 0.2158037573 * c.z;
  float m = c.x - 0.1055613458 * c.y - 0.0638541728 * c.z;
  float s = c.x - 0.0894841775 * c.y - 1.2914855480 * c.z;
  l = l * l * l; m = m * m * m; s = s * s * s;
  return max(vec3(4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
                  -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
                  -0.0041960863 * l - 0.7034186147 * m + 1.7076147010 * s), vec3(0.0));
}
// caustic: F2 \u2212 F1 and F3 \u2212 F1 of a cellular field whose feature points circle (radius 0.3 cell) with phase; causticAt
// samples it at layer px lp (warped by a coarse noise so the net is organic)
vec2 causticF(vec2 u, float phase, int seed) {
  vec2 i = floor(u);
  float f1 = 9.0, f2 = 9.0, f3 = 9.0;
  for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) {
    ivec2 c = ivec2(i) + ivec2(x, y);
    float h1 = hash21(c + ivec2(seed * 31, 0)), h2 = hash21(c + ivec2(0, seed * 31 + 7919));
    float ang = 6.2831853 * (phase + h1);
    vec2 q = vec2(c) + 0.5 + 0.22 * vec2(h1 - 0.5, h2 - 0.5) + 0.3 * vec2(cos(ang), sin(ang + 6.2831853 * h2));
    float d = length(q - u);
    if (d < f1) { f3 = f2; f2 = f1; f1 = d; } else if (d < f2) { f3 = f2; f2 = d; } else if (d < f3) f3 = d;
  }
  return vec2(f2 - f1, f3 - f1);
}

// value noise whose lattice repeats every w cells in x and y (w = 0: no repeat) \u2014 a drift of w cells is seamless
float vnoiseW(vec2 p, float w) {
  vec2 i = floor(p), f = p - i, j = i + 1.0;
  f = f * f * (3.0 - 2.0 * f);
  if (w > 0.5) { i -= w * floor(i / w); j -= w * floor(j / w); }   // float mod: defined for negative cells too
  ivec2 i0 = ivec2(i), i1 = ivec2(j);
  float a = hash21(i0), b = hash21(ivec2(i1.x, i0.y)), c = hash21(ivec2(i0.x, i1.y)), d = hash21(i1);
  return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}
vec2 causticAt(vec2 lp, vec2 cell, float phase, int seed) {
  vec2 u = lp / cell;
  u += (vec2(vnoiseW(lp / (cell * 2.7), 0.0), vnoiseW(lp / (cell * 2.7) + 19.7, 0.0)) - 0.5) * 0.7;
  return causticF(u, phase, seed);
}
// world px of buffer px \u2192 the px of a layer with parallax par (the layer's own position: rigid under camera moves)
vec2 layerPx(vec2 p, float par) {
  vec2 w = u_origin + floor(p);
  return w - (u_origin + 1.0) + floor(u_camF * par);
}
// veil shape: 1 inside \u2026 0 outside, edge (share of the radius) wide; fade = thinning along a plume (0 elsewhere)
float veilShape(vec2 p, out float along) {
  along = 0.0;
  float e;
  if (v_flags.x == 9) {
    vec2 a = v_g0.xy, ax = v_g0.zw - a;
    float l2 = max(dot(ax, ax), 1e-4), len = sqrt(l2);
    vec2 q = p - a, nrm = vec2(-ax.y, ax.x) / len;
    float s = dot(q, ax) / l2, sc = clamp(s, 0.0, 1.0);
    float r = max(mix(v_g4.x, v_g4.y, sc), 0.5);
    float dp = abs(dot(q, nrm) - v_g4.z * sc * sc) / r;
    float da = s < 0.0 ? -s * len / max(v_g4.x, 0.5) : s > 1.0 ? (s - 1.0) * len / max(v_g4.y, 0.5) : 0.0;
    e = (1.0 - length(vec2(dp, da))) / max(v_g3.x, 1e-3);
    along = sc * v_g4.w;
  } else {
    if (v_flags.x == 7) {
      // box: a rim of the same thickness on every side (edge \xD7 the smaller half size), so a long bank fades only at
      // its ends, not across its whole length
      vec2 d = v_g0.zw - abs(p - v_g0.xy);
      e = min(d.x, d.y) / max(v_g3.x * min(v_g0.z, v_g0.w), 1e-3);
    } else {
      vec2 q = (p - v_g0.xy) / max(v_g0.zw, vec2(1e-3));
      e = (1.0 - length(q)) / max(v_g3.x, 1e-3);
    }
  }
  return clamp(e, 0.0, 1.0);
}
// veil density at buffer px p / layer px lp \u2014 0..1
float veilDensity(vec2 p, vec2 lp) {
  float along;
  float sh = veilShape(p, along);
  if (sh <= 0.0) return 0.0;
  vec2 u = lp + v_g1.zw;
  float w = floor(v_g2.z / 16.0);
  if (v_g5.w != 0.0) { float cs = cos(v_g5.w), sn = sin(v_g5.w); u = vec2(cs * u.x - sn * u.y, sn * u.x + cs * u.y); w = 0.0; }
  u /= max(v_g2.xy, vec2(1.0));
  float n = vnoiseW(u, w) * 0.55 + vnoiseW(u * 2.0 + 17.3, w * 2.0) * 0.3 + vnoiseW(u * 4.0 + 41.7, w * 4.0) * 0.15;
  n = smoothstep(0.22, 0.78, n);                     // full contrast: the noise really carves
  float g = v_g2.w;
  // grain 0: the shape alone; 1: noise carves holes in the body and breaks the rim
  float dn = clamp(sh * (1.0 + 0.5 * g) - g * (1.0 - n) * 0.9 - along, 0.0, 1.0);
  // core: a solid body inside the rim (full where sh = 1); its border (sh \u2248 0.4\u20130.85) wobbles with the noise, never a
  // ruled inset line
  if (v_g5.y > 0.0) dn = max(dn, v_g5.y * clamp((sh - 0.62 + 0.45 * (n - 0.5)) / 0.12, 0.0, 1.0) * (1.0 - along));
  return dn;
}

void main() {
  vec2 p = gl_FragCoord.xy;
  int type = v_flags.x;
  float a = v_color.a;
  float shadeMul = 1.0;
  if (type == 10) {
    // SHIMMER: whole-px sideways shift of the frame, rows anchored to the layer
    if (p.x < v_g0.x || p.y < v_g0.y || p.x >= v_g0.z || p.y >= v_g0.w) discard;
    vec2 lp = layerPx(p, v_g2.w);
    float rowH = max(v_g2.x, 1.0);
    int row = int(floor(lp.y / rowH)), sd = int(v_g1.w);
    float h0 = hash21(ivec2(row, sd + 3));
    float seg = v_g2.y > 0.5 ? floor((lp.x + h0 * v_g2.y) / v_g2.y) : 0.0;
    float h1 = hash21(ivec2(row, int(seg) * 13 + sd)), h2 = hash21(ivec2(int(seg) * 7 + sd, row + 911));
    float w = 0.65 * sin(6.2831853 * (v_g1.z + h1)) + 0.35 * sin(6.2831853 * (2.0 * v_g1.z + h2));
    vec2 hs = (v_g0.zw - v_g0.xy) * 0.5;
    vec2 dd = hs - abs(p - (v_g0.xy + hs));
    float rim = clamp(min(dd.x, dd.y) / max(v_g2.z * min(hs.x, hs.y), 1e-3), 0.0, 1.0);
    float dx = floor(v_g1.x * rim * w + 0.5);
    if (abs(dx) < 0.5) discard;
    ivec2 px = ivec2(p), src = px + ivec2(int(dx), 0);
    ivec2 bs = textureSize(u_scene, 0);
    if (src.x < 0 || src.x >= bs.x) discard;
    if (v_flags.w > 0) {
      float zb = floor(texelFetch(u_aux, px, 0).r * 255.0 + 0.5), zs = floor(texelFetch(u_aux, src, 0).r * 255.0 + 0.5);
      if ((zb > 0.5 && zb < float(v_flags.w) - 0.5) || (zs > 0.5 && zs < float(v_flags.w) - 0.5)) discard;
    }
    o = vec4(texelFetch(u_scene, src, 0).rgb, 1.0);
    return;
  }
  vec3 mirrorC = vec3(1.0);
  if (type == 12) {
    // MIRROR: the frame above the waterline, flipped into the band below it, broken into rows
    if (p.x < v_g0.x || p.y < v_g0.y || p.x >= v_g0.z || p.y >= v_g0.w) discard;
    // q = (along the line, across it): the line runs along x (axis y) or along y (axis x)
    bool ax = v_g3.z > 0.5;
    vec2 q = ax ? p.yx : p.xy;
    vec2 lo = ax ? v_g0.yx : v_g0.xy, hi2 = ax ? v_g0.wz : v_g0.zw;
    float wl = floor(v_g1.x + 0.5) - (ax ? u_origin.x : u_origin.y);   // the mirror line in buffer rows (columns)
    // the rect lies past the line (below a floor line, right of a pane's edge) or wholly before it: it shows the other
    // side. A rect that STRADDLES the line counts as past it (its rows before the line draw nothing)
    bool past = hi2.y > wl;
    float d = past ? floor(q.y) - wl : wl - 1.0 - floor(q.y);
    if (d < 0.0) discard;
    float rowH = max(v_g2.x, 1.0), row = floor(d / rowH);
    float t = clamp(d / max(v_g4.z > 0.5 ? v_g4.z : past ? hi2.y - max(lo.y, wl) : min(hi2.y, wl) - lo.y, 1.0), 0.0, 1.0);
    ivec2 key = ivec2(int(row) + int(floor(v_g1.z)) * 7919, int(v_g1.w) + 5003);
    float h1 = hash21(key), h2 = hash21(key + ivec2(0, 9187));
    if (h1 < v_g2.z * t) discard;                                      // dropped rows show the surface as it is
    float dx = floor((h2 * 2.0 - 1.0) * v_g2.y * (0.3 + 0.7 * t) + 0.5) + v_g3.w;
    float al = floor(q.x) + dx;
    if (v_g4.y > 1.5) { float sm = max(floor(v_g4.y * t + 0.5), 1.0); al = floor(al / sm) * sm + floor(sm * 0.5); }
    float off = floor(d * max(v_g2.w, 0.05));
    float ac = past ? wl - 1.0 - off : wl + off;
    ivec2 src = ax ? ivec2(int(ac), int(al)) : ivec2(int(al), int(ac));
    a *= 1.0 - clamp(v_g4.x, 0.0, 1.0) * t;
    ivec2 bs = textureSize(u_scene, 0);
    if (src.x < 0 || src.y < 0 || src.x >= bs.x || src.y >= bs.y) discard;
    float zs = floor(texelFetch(u_aux, src, 0).r * 255.0 + 0.5);
    if (zs < 0.5) discard;                                             // nothing there to reflect
    if (v_g3.x > 0.5 || v_g3.y > 0.5) { if (zs < v_g3.x - 0.5 || zs > v_g3.y + 0.5) discard; }
    mirrorC = texelFetch(u_scene, src, 0).rgb;
  } else if (type == 0) {
    float d = length(p - v_g0.xy) / max(v_g0.z, 1e-3);
    if (d >= 1.0) discard;
    a *= pow(1.0 - d, v_g0.w);
  } else if (type == 1) {
    if (p.x < v_g0.x || p.y < v_g0.y || p.x >= v_g0.z || p.y >= v_g0.w) discard;
  } else if (type == 2) {
    if (v_g1.x <= 0.0) {
      if (!thinLine(p, v_g0.xy, v_g0.zw, false)) discard;
    } else {
      vec2 pb = p + vec2(1.0 / 256.0, 1.0 / 512.0);
      vec2 ab = v_g0.zw - v_g0.xy, q = pb - v_g0.xy;
      float h = clamp(dot(q, ab) / max(dot(ab, ab), 1e-8), 0.0, 1.0);
      vec2 e = q - ab * h;
      if (dot(e, e) > v_g1.x * v_g1.x) discard;
    }
  } else if (type == 5) {
    vec2 q = p - v_g0.xy;
    q.y /= max(v_g1.z, 1e-3);
    float d2 = dot(q, q), ri = max(v_g0.z - v_g0.w, 0.0);
    if (d2 > v_g0.z * v_g0.z || (ri > 0.0 && d2 <= ri * ri)) discard;
  } else if (type == 3) {
    vec2 q = p - v_g0.xy;
    if (dot(q, q) > v_g0.z * v_g0.z) discard;
  } else if (type == 6 || type == 7 || type == 9) {
    vec2 lp = layerPx(p, v_g3.y);
    float levels = max(mod(v_g2.z, 16.0), 1.0);
    float dn = veilDensity(p, lp);
    float th = bayer4(ivec2(lp)) - 0.5;
    float lv = clamp(floor(dn * levels + 0.5 + th * v_g3.w), 0.0, levels);
    if (lv < 0.5) discard;
    a *= lv / levels;
    if (v_g3.z != 0.0) {
      // lit side: the density falls toward the light \u2192 this px is on the edge that faces it
      vec2 L = vec2(cos(v_g1.x), sin(v_g1.x)) * max(2.0, min(v_g2.x, v_g2.y) * 0.35);
      float g = dn - veilDensity(p + L, lp + L);
      float side = clamp(floor(g * 4.0 + 0.5 + th * 0.6), -1.0, 1.0);
      shadeMul = 1.0 + v_g3.z * side;
    }
  } else if (type == 8) {
    float rowH = max(v_g2.w, 1.0);
    int sd = int(v_g1.x + 0.5);                          // 0 down, 1 right, 2 up, 3 left
    bool sideways = sd == 1 || sd == 3;
    float y = sd == 0 ? p.y - v_g0.y : sd == 2 ? v_g0.y - p.y : sd == 1 ? p.x - v_g0.x : v_g0.x - p.x;
    if (y < 0.0 || y >= v_g0.z) discard;
    float row = floor(y / rowH), t = (row * rowH) / max(v_g0.z, 1.0);   // 0 at the root \u2026 1 at the tip
    ivec2 key = ivec2(int(row) + int(v_g1.w) * 7919, int(v_g1.z));
    float h1 = hash21(key), h2 = hash21(key + ivec2(0, 9187));
    if (h1 < v_g2.x * t) discard;                                     // breaks: more of them toward the tip
    float hw = max(0.5, v_g0.w * (1.0 - v_g2.z * t) * (0.6 + 0.8 * h2));
    float cx = (sideways ? v_g0.y : v_g0.x) + (h2 - 0.5) * 2.0 * v_g2.y * (0.3 + t);
    if (abs(floor(sideways ? p.y : p.x) + 0.5 - cx) > hw) discard;
    a *= 1.0 - 0.6 * t;
  } else if (type == 11) {
    // CAUSTIC: net lines + knots, broken by grain, thinned (dithered) by the rim and the top \u2192 bottom fade
    if (p.x < v_g0.x || p.y < v_g0.y || p.x >= v_g0.z || p.y >= v_g0.w) discard;
    vec2 lp = layerPx(p, v_g3.z), cell = max(v_g2.xy, vec2(2.0));
    int sd = int(v_g1.w);
    // the field at this px and one px right / down: distance to a border in PX = value / gradient (any cell aspect)
    vec2 F = causticAt(lp, cell, v_g1.z, sd);
    vec2 Fx = causticAt(lp + vec2(1.0, 0.0), cell, v_g1.z, sd) - F, Fy = causticAt(lp + vec2(0.0, 1.0), cell, v_g1.z, sd) - F;
    float dl = F.x / max(length(vec2(Fx.x, Fy.x)), 1e-4), dk = F.y / max(length(vec2(Fx.y, Fy.y)), 1e-4);
    float wl = v_g1.x * 0.5;
    bool knot = dk < wl * 2.2;
    if (dl >= wl && !knot) discard;
    if (!knot && vnoiseW(lp / (cell * 1.3) + vec2(float(sd) * 3.1, 5.0), 0.0) < v_g2.z) discard;
    vec2 hs = (v_g0.zw - v_g0.xy) * 0.5;
    vec2 dd = hs - abs(p - (v_g0.xy + hs));
    float rim = clamp(min(dd.x, dd.y) / max(v_g2.w * min(hs.x, hs.y), 1e-3), 0.0, 1.0);
    float ty = clamp((p.y - v_g0.y) / max(v_g0.w - v_g0.y, 1.0), 0.0, 1.0);
    float keep = rim * mix(v_g3.x, v_g3.y, ty);
    if (keep < 0.999 && keep <= vnoiseW(lp / (cell * 0.6) + 31.7, 0.0)) discard;   // whole stretches drop out
    a *= knot ? 1.0 : 0.55;
  }
  ivec2 px = ivec2(p);
  if (v_flags.w > 0 || v_g5.x > 0.5) {
    float zb = floor(texelFetch(u_aux, px, 0).r * 255.0 + 0.5);
    // hidden behind anything nearer in the G-buffer
    if (v_flags.w > 0 && zb > 0.5 && zb < float(v_flags.w) - 0.5) discard;
    // receiver band: only on px of that depth band (empty px never match)
    if (v_g5.x > 0.5) {
      float zn = floor(v_g5.x / 256.0), zf = v_g5.x - zn * 256.0;
      if (zb < 0.5 || zb < zn - 0.5 || zb > zf + 0.5) discard;
    }
  }
  if ((v_flags.z & 2) != 0) {
    // on material: only where the px's material reflects, by its reflect share
    int mid = int(texelFetch(u_mat, px, 0).r * 255.0 + 0.5);
    float rf = mid > 0 ? texelFetch(u_matTab, ivec2(mid, 0), 0).a : 0.0;
    if (rf <= 0.0) discard;
    a *= rf;
  }
  vec3 c = srgbToLinear(v_color.rgb) * v_g1.y * shadeMul * mirrorC;
  if ((v_flags.z & 1) != 0) {
    vec2 uv = p * u_invBuf;
    vec3 gi = textureLod(u_giTex, uv, 0.0).rgb;
    if (u_giRange > 0.0) gi = gi * gi * u_giRange;
    // the darkness of the PLACE dims the fill (darkAmbient share) and the key, as on the play plane
    float dk = u_dark.w > 0.5 ? u_dark.x * textureLod(u_darkMap, (u_origin + p - u_darkRect.xy) * u_darkRect.zw, 0.0).r : 0.0;
    c *= u_ambient * (1.0 - u_dark.y * dk) + u_sunColor * textureLod(u_sun, uv, 0.0).r * (1.0 - dk) + gi * u_gi.x;
  }
  if (v_flags.y == 2) {
    // 'mix': the hue-safe air mix over the frame copy (paint/air.js mixAir: the same numbers)
    vec3 B = toOklab(texelFetch(u_scene, px, 0).rgb), V = toOklab(c);
    float t = clamp(a, 0.0, 1.0), cb = length(B.yz), cv = length(V.yz);
    float cosd = cb > 0.02 && cv > 0.02 ? dot(B.yz, V.yz) / (cb * cv) : 1.0;
    float k = clamp(0.5 - cosd, 0.0, 1.0);
    vec2 ab = mix(mix(B.yz, V.yz, t), V.yz * (0.35 + 0.65 * t), k);
    o = vec4(fromOklab(vec3(mix(B.x, V.x, t), ab)), 1.0);
    return;
  }
  o = vec4(c * a, v_flags.y != 0 ? 0.0 : a * (1.0 - v_g5.z));
}
`});var Jf,pi,ja,Qf,xi,o0=Je(()=>{Yn();fn();Zf();Jf=6,pi=26,ja=pi*4,Qf=(t,e)=>{let n=e<=0?0:e>=1?255:e*255+.5|0;return(t>>16&255|t&65280|(t&255)<<16|n<<24)>>>0},xi=class{constructor(e=2048){this._cap=e,this._buf=new ArrayBuffer(e*ja),this._f=new Float32Array(this._buf),this._u=new Uint32Array(this._buf),this.count=0,this.lastCount=0,this._gain=1,this._flags=0,this._air=!1,this._on=0,this._clear=0,this.skipAir=!1,this._vs=new Float32Array(13),this._ss=new Float32Array(5),this._hs=new Float32Array(5),this._cs=new Float32Array(10),this._ms=new Float32Array(12),this._readsScene=!1,this._sceneCopy=null,this._dummy=null,this._resetVeil(),this._gl=null,this._prog=null,this._vao=null,this._vbo=null,this._bufW=0,this._bufH=0}resetStyle(){return this._gain=1,this._flags=0,this._air=!1,this._on=0,this._clear=0,this._resetVeil(),this}_resetVeil(){let e=this._vs;e[0]=24,e[1]=24,e[2]=3,e[3]=.6,e[4]=.5,e[5]=1,e[6]=0,e[7]=.25,e[8]=Math.atan2(-1,-1),e[9]=0,e[10]=0,e[11]=0,e[12]=0;let n=this._ss;n[0]=.6,n[1]=1,n[2]=.6,n[3]=1,n[4]=0;let r=this._hs;r[0]=1,r[1]=32,r[2]=.3,r[3]=1,r[4]=0;let a=this._cs;a[0]=22,a[1]=22,a[2]=1,a[3]=.3,a[4]=.25,a[5]=1,a[6]=1,a[7]=1,a[8]=0,a[9]=0;let o=this._ms;o[0]=1,o[1]=1,o[2]=.35,o[3]=1,o[4]=0,o[5]=0,o[6]=0,o[7]=0,o[8]=0,o[9]=0,o[10]=0,o[11]=0}mirrorStyle(e){let n=this._ms;if(e.row!==void 0&&(n[0]=Math.max(1,Math.round(e.row))),e.jitter!==void 0&&(n[1]=Math.max(0,e.jitter)),e.gap!==void 0&&(n[2]=Math.max(0,Math.min(1,e.gap))),e.stretch!==void 0&&(n[3]=Math.max(.05,e.stretch)),e.src!==void 0){let r=e.src;r&&r.length>=2?(n[4]=Math.max(1,dn(Math.min(r[0],r[1]))),n[5]=Math.max(1,dn(Math.max(r[0],r[1])))):(n[4]=0,n[5]=0)}return e.seed!==void 0&&(n[6]=e.seed|0),e.axis!==void 0&&(n[7]=e.axis==="x"?1:0),e.dx!==void 0&&(n[8]=Math.round(e.dx)),e.fade!==void 0&&(n[9]=Math.max(0,Math.min(1,e.fade))),e.smear!==void 0&&(n[10]=Math.max(0,Math.round(e.smear))),e.depth!==void 0&&(n[11]=Math.max(0,e.depth)),this}mirror(e,n,r,a,o,s=16777215,i=1,l=0){if(!(r>0)||!(a>0)||!(i>0))return this;let c=this._ms,f=this._put(Vf,e,n,e+r,n+a,o,s,i,Math.floor(l),c[6]);if(f<0)return this;let u=this._f;return u[f+10]=c[0],u[f+11]=c[1],u[f+12]=c[2],u[f+13]=c[3],u[f+14]=c[4],u[f+15]=c[5],u[f+16]=c[7],u[f+17]=c[8],u[f+18]=c[9],u[f+19]=c[10],u[f+20]=c[11],this._readsScene=!0,this}shimmerStyle(e){let n=this._hs;return e.row!==void 0&&(n[0]=Math.max(1,Math.round(e.row))),e.cell!==void 0&&(n[1]=Math.max(0,e.cell)),e.edge!==void 0&&(n[2]=Math.max(0,e.edge)),e.parallax!==void 0&&(n[3]=e.parallax),e.seed!==void 0&&(n[4]=e.seed|0),this}causticStyle(e){let n=this._cs;return e.cell!==void 0&&(typeof e.cell=="number"?(n[0]=e.cell,n[1]=e.cell):(n[0]=e.cell[0],n[1]=e.cell[1])),e.width!==void 0&&(n[2]=Math.max(.5,e.width)),e.grain!==void 0&&(n[3]=e.grain),e.edge!==void 0&&(n[4]=e.edge),e.fade!==void 0&&(n[5]=e.fade[0],n[6]=e.fade[1]),e.parallax!==void 0&&(n[7]=e.parallax),e.seed!==void 0&&(n[8]=e.seed|0),this}shimmer(e,n,r,a,o=1,s=0){if(!(r>0)||!(a>0)||!(o>=.5)||this.skipAir)return this;let i=this._put(Wf,e,n,e+r,n+a,o,0,1,s,this._hs[4]);if(i<0)return this;let l=this._f,c=this._hs;return l[i+10]=c[0],l[i+11]=c[1],l[i+12]=c[2],l[i+13]=c[3],this._readsScene=!0,this}caustic(e,n,r,a,o,s=1,i=0){if(!(r>0)||!(a>0)||!(s>0))return this;let l=this._cs,c=this._put(Hf,e,n,e+r,n+a,l[2],o,s,i,l[8]);if(c<0)return this;let f=this._f;return f[c+10]=l[0],f[c+11]=l[1],f[c+12]=l[3],f[c+13]=l[4],f[c+14]=l[5],f[c+15]=l[6],f[c+16]=l[7],this}veilStyle(e){let n=this._vs;return e.cell!==void 0&&(typeof e.cell=="number"?(n[0]=e.cell,n[1]=e.cell):(n[0]=e.cell[0],n[1]=e.cell[1])),e.levels!==void 0&&(n[2]=Math.max(1,Math.min(15,Math.round(e.levels)))),e.grain!==void 0&&(n[3]=e.grain),e.edge!==void 0&&(n[4]=e.edge),e.parallax!==void 0&&(n[5]=e.parallax),e.shade!==void 0&&(n[6]=e.shade),e.dither!==void 0&&(n[7]=e.dither),e.light!==void 0&&(n[8]=Math.atan2(e.light[1],e.light[0])),e.wrap!==void 0&&(n[9]=Math.max(0,Math.round(e.wrap))),e.seed!==void 0&&(n[10]=e.seed|0),e.core!==void 0&&(n[11]=Math.max(0,Math.min(1,e.core))),e.turn!==void 0&&(n[12]=e.turn==="axis"?NaN:+e.turn||0),this}streakStyle(e){let n=this._ss;return e.gap!==void 0&&(n[0]=e.gap),e.jitter!==void 0&&(n[1]=e.jitter),e.taper!==void 0&&(n[2]=e.taper),e.row!==void 0&&(n[3]=Math.max(1,Math.round(e.row))),e.dir!==void 0&&(n[4]=e.dir==="right"?1:e.dir==="up"?2:e.dir==="left"?3:0),this}style(e){if(e.air!==void 0&&(this._air=!!e.air),e.on!==void 0){let r=e.on;this._on=r&&r.length>=2?Math.max(1,dn(Math.min(r[0],r[1])))*256+Math.max(1,dn(Math.max(r[0],r[1]))):0}e.absorb!==void 0&&(this._clear=1-Math.max(0,Math.min(1,e.absorb)));let n=this._flags;return e.blend!==void 0&&(n=n&-65281|(e.blend==="add"?256:e.blend==="mix"?512:0)),e.lit!==void 0&&(n=n&-65537|(e.lit?65536:0)),e.onMat!==void 0&&(n=n&-131073|(e.onMat?131072:0)),e.z!==void 0&&(n=n&16777215|(e.z>0?dn(e.z):0)<<24),e.gain!==void 0&&(this._gain=e.gain),this._flags=n>>>0,this}clear(){return this.count=0,this._readsScene=!1,this}_next(){if(this.count===this._cap){let e=this._cap*2,n=new ArrayBuffer(e*ja);new Uint32Array(n).set(this._u),this._buf=n,this._f=new Float32Array(n),this._u=new Uint32Array(n),this._cap=e}return this.count++*pi}_put(e,n,r,a,o,s,i,l,c=0,f=0){if(this._air&&this.skipAir)return-1;let u=this._next(),h=this._f,m=this._u;h[u]=n,h[u+1]=r,h[u+2]=a,h[u+3]=o,h[u+4]=s,h[u+5]=this._gain,h[u+6]=c,h[u+7]=f,m[u+8]=Qf(i,l),m[u+9]=(this._flags|e)>>>0;for(let d=10;d<pi;d++)h[u+d]=0;return h[u+22]=this._on,h[u+24]=this._clear,(this._flags&65280)===512&&(this._readsScene=!0),u}veil(e,n,r,a,o,s=1,i=0,l=0){return this._veil(qf,e,n,r,a,o,s,i,l)}veilRect(e,n,r,a,o,s=1,i=0,l=0){return this._veil(Gf,e+r/2,n+a/2,r/2,a/2,o,s,i,l)}plume(e,n,r,a,o,s,i,l=1,c=0,f=0,u=0,h=0){if(!(l>0)||!(o>0||s>0))return this;let m=this._veilRec(r0,e,n,r,a,i,l,u,h);if(m>=0){let d=this._f;d[m+18]=o,d[m+19]=s,d[m+20]=c,d[m+21]=f,d[m+25]!==d[m+25]&&(d[m+25]=Math.atan2(r-e,a-n))}return this}_veilRec(e,n,r,a,o,s,i,l,c){let f=this._vs,u=this._put(e,n,r,a,o,f[8],s,i,l,c+f[10]*997);if(u<0)return u;let h=this._f;return h[u+10]=f[0],h[u+11]=f[1],h[u+12]=f[2]+16*f[9],h[u+13]=f[3],h[u+14]=f[4],h[u+15]=f[5],h[u+16]=f[6],h[u+17]=f[7],h[u+23]=f[11],h[u+25]=f[12]!==f[12]&&e!==r0?0:f[12],u}_veil(e,n,r,a,o,s,i,l,c){return!(i>0)||!(a>0)||!(o>0)?this:(this._veilRec(e,n,r,a,o,s,i,l,c),this)}streak(e,n,r,a,o,s=1,i=0,l=0){if(!(s>0)||!(r>0)||!(a>0))return this;let c=this._put($f,e,n,r,a,this._ss[4],o,s,i|0,Math.floor(l));if(c<0)return this;let f=this._f,u=this._ss;return f[c+10]=u[0],f[c+11]=u[1],f[c+12]=u[2],f[c+13]=u[3],this}tri(e,n,r,a,o,s,i,l=1){return l>0&&this._put(mi,e,n,r,a,0,i,l,o,s),this}quad(e,n,r,a,o,s,i,l,c,f=1){return f<=0?this:(this._put(mi,e,n,r,a,0,c,f,o,s),this._put(mi,e,n,o,s,0,c,f,i,l),this)}poly(e,n,r=1,a=e.length>>1){if(r<=0||a<3)return this;let o=e[0],s=e[1];for(let i=1;i+1<a;i++)this._put(mi,o,s,e[i*2],e[i*2+1],0,n,r,e[i*2+2],e[i*2+3]);return this}band(e,n,r,a,o,s,i,l=1){let c=r-e,f=a-n,u=Math.sqrt(c*c+f*f);if(l<=0||u<1e-6)return this;let h=-f/u,m=c/u,d=o*.5,g=s*.5;return this.quad(e+h*d,n+m*d,r+h*g,a+m*g,r-h*g,a-m*g,e-h*d,n-m*d,i,l)}ring(e,n,r,a,o,s=1,i=1){return s>0&&r>0&&a>0&&this._put(Xf,e,n,r,a,0,o,s,i>0?i:1,0),this}star(e,n,r,a,o=1,s=1){if(!(o>0))return this;let i=Math.floor(e),l=Math.floor(n),c=s>=2?2:1,f=Math.max(0,Math.round(r));if(this.rect(i,l,c,c,a,o),f<1)return this;let u=Math.ceil(f/2),h=f-u;if(this.rect(i-u,l,u,c,a,o).rect(i+c,l,u,c,a,o),this.rect(i,l-u,c,u,a,o).rect(i,l+c,c,u,a,o),h>0){let m=o*.5;this.rect(i-f,l,h,c,a,m).rect(i+c+u,l,h,c,a,m),this.rect(i,l-f,c,h,a,m).rect(i,l+c+u,c,h,a,m)}return this}ellipse(e,n,r,a,o,s=1){return r>0&&a>0?this.ring(e,n,r,r,o,s,a/r):this}glow(e,n,r,a,o=1,s=2){return r>0&&o>0&&this._put(jf,e,n,r,s,0,a,o),this}rect(e,n,r,a,o,s=1){return r<0&&(e+=r,r=-r),a<0&&(n+=a,a=-a),r>0&&a>0&&s>0&&this._put(Fs,e,n,e+r,n+a,0,o,s),this}line(e,n,r,a,o,s,i=1){if(i<=0)return this;if(o<1.5){let l=r-e,c=a-n;if(Math.abs(l)>=Math.abs(c)?l<0:c<0){let f=e;e=r,r=f,f=n,n=a,a=f}this._put(n0,e,n,r,a,0,s,i)}else this._put(n0,e,n,r,a,o*.5,s,i);return this}circle(e,n,r,a,o=1){return o<=0?this:r<.75?this.point(e,n,1,a,o):(this._put(a0,e,n,r,0,0,a,o),this)}point(e,n,r,a,o=1){if(o<=0)return this;let s=r<1?1:Math.round(r),i=Math.floor(e-(s-1)*.5),l=Math.floor(n-(s-1)*.5);return this._put(Fs,i,l,i+s,l+s,0,a,o),this}pixel(e,n,r,a=1){return this.point(e,n,1,r,a)}points(e,n){if(this._air&&this.skipAir)return this;let r=this._flags,a=this._gain;for(let o=0,s=0;o<n;o++,s+=Jf){let i=e[s+4];if(!(i>0))continue;let l=this._next(),c=this._f,f=this._u,u=e[s+2],h=Fs;if(e[s+5]>=.5&&u*.5>=.75)h=a0,c[l]=e[s],c[l+1]=e[s+1],c[l+2]=u*.5,c[l+3]=0;else{let m=e[s+5]>=.5||u<1?1:Math.round(u),d=(m-1)*.5,g=Math.floor(e[s]-d),y=Math.floor(e[s+1]-d);c[l]=g,c[l+1]=y,c[l+2]=g+m,c[l+3]=y+m}c[l+4]=0,c[l+5]=a,c[l+6]=0,c[l+7]=0,f[l+8]=Qf(e[s+3]|0,i),f[l+9]=(r|h)>>>0;for(let m=10;m<pi;m++)c[l+m]=0;c[l+22]=this._on,c[l+24]=this._clear,(r&65280)===512&&(this._readsScene=!0)}return this}init(e,n){this._gl=e,this._bufW=n.width,this._bufH=n.height;let r=this._prog=De(e,Yf,Kf,"fx");e.useProgram(r.program),e.uniform1i(r.loc.u_aux,0),e.uniform1i(r.loc.u_sun,1),e.uniform1i(r.loc.u_giTex,2),e.uniform1i(r.loc.u_darkMap,3),e.uniform1i(r.loc.u_scene,4),e.uniform1i(r.loc.u_mat,5),e.uniform1i(r.loc.u_matTab,6),this._dummy=an(e,{width:1,height:1,data:new Uint8Array(4)}),e.uniform2f(r.loc.u_bufSize,n.width,n.height),e.uniform2f(r.loc.u_invBuf,1/n.width,1/n.height),this._vao=e.createVertexArray(),this._vbo=e.createBuffer(),e.bindVertexArray(this._vao),e.bindBuffer(e.ARRAY_BUFFER,this._vbo),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,4,e.FLOAT,!1,ja,0),e.vertexAttribDivisor(0,1),e.enableVertexAttribArray(1),e.vertexAttribPointer(1,4,e.FLOAT,!1,ja,16),e.vertexAttribDivisor(1,1),e.enableVertexAttribArray(2),e.vertexAttribPointer(2,4,e.UNSIGNED_BYTE,!0,ja,32),e.vertexAttribDivisor(2,1),e.enableVertexAttribArray(3),e.vertexAttribIPointer(3,4,e.UNSIGNED_BYTE,ja,36),e.vertexAttribDivisor(3,1),e.enableVertexAttribArray(4),e.vertexAttribPointer(4,4,e.FLOAT,!1,ja,40),e.vertexAttribDivisor(4,1),e.enableVertexAttribArray(5),e.vertexAttribPointer(5,4,e.FLOAT,!1,ja,56),e.vertexAttribDivisor(5,1),e.enableVertexAttribArray(6),e.vertexAttribPointer(6,4,e.FLOAT,!1,ja,72),e.vertexAttribDivisor(6,1),e.enableVertexAttribArray(7),e.vertexAttribPointer(7,4,e.FLOAT,!1,ja,88),e.vertexAttribDivisor(7,1),e.bindVertexArray(null),e.bindBuffer(e.ARRAY_BUFFER,null)}flush(e,n,r){let a=this._gl,o=this.count,s=this._prog;if(this.lastCount=o,!a||!s||o===0)return 0;let i=this._readsScene?this._copyScene(a,e):null;e.bind(),a.enable(a.BLEND),a.blendFunc(a.ONE,a.ONE_MINUS_SRC_ALPHA),a.colorMask(!0,!0,!0,!1),a.useProgram(s.program),a.activeTexture(a.TEXTURE0),a.bindTexture(a.TEXTURE_2D,n.gAux),a.activeTexture(a.TEXTURE1),a.bindTexture(a.TEXTURE_2D,n.sun),a.activeTexture(a.TEXTURE2),a.bindTexture(a.TEXTURE_2D,n.gi),a.uniform2f(s.loc.u_origin,r.camI[0]-1,r.camI[1]-1),a.uniform2f(s.loc.u_camF,r.camF[0],r.camF[1]),a.uniform3fv(s.loc.u_ambient,r.ambNear),a.uniform3fv(s.loc.u_sunColor,r.sunColor),a.uniform4fv(s.loc.u_gi,r.gi),a.uniform1f(s.loc.u_giRange,n.giRange|0);let l=n.dark;return l&&l.tex?(a.activeTexture(a.TEXTURE3),a.bindTexture(a.TEXTURE_2D,l.tex),a.uniform4fv(s.loc.u_dark,l.u),a.uniform4fv(s.loc.u_darkRect,l.rect)):a.uniform4f(s.loc.u_dark,0,0,1,0),a.activeTexture(a.TEXTURE4),a.bindTexture(a.TEXTURE_2D,i||this._dummy),a.activeTexture(a.TEXTURE5),a.bindTexture(a.TEXTURE_2D,n.gMat||this._dummy),a.activeTexture(a.TEXTURE6),a.bindTexture(a.TEXTURE_2D,n.matTab||this._dummy),a.activeTexture(a.TEXTURE0),a.bindVertexArray(this._vao),a.bindBuffer(a.ARRAY_BUFFER,this._vbo),a.bufferData(a.ARRAY_BUFFER,this._cap*ja,a.STREAM_DRAW),a.bufferSubData(a.ARRAY_BUFFER,0,this._u,0,o*pi),a.drawArraysInstanced(a.TRIANGLE_STRIP,0,4,o),a.bindVertexArray(null),a.colorMask(!0,!0,!0,!0),a.disable(a.BLEND),o}_copyScene(e,n){let r=this._sceneCopy;if(!r||r.width!==n.width||r.height!==n.height){r&&r.dispose(),e.bindFramebuffer(e.FRAMEBUFFER,n.fbo);let a=e.getFramebufferAttachmentParameter(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.FRAMEBUFFER_ATTACHMENT_COMPONENT_TYPE),o=e.getFramebufferAttachmentParameter(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.FRAMEBUFFER_ATTACHMENT_RED_SIZE),s=a===e.FLOAT?o>16?{internalFormat:e.RGBA32F,format:e.RGBA,type:e.FLOAT}:{internalFormat:e.RGBA16F,format:e.RGBA,type:e.HALF_FLOAT}:{internalFormat:e.RGBA8,format:e.RGBA,type:e.UNSIGNED_BYTE};r=this._sceneCopy=ke(e,{width:n.width,height:n.height,attachments:[s]})}return e.bindFramebuffer(e.READ_FRAMEBUFFER,n.fbo),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,r.fbo),e.blitFramebuffer(0,0,n.width,n.height,0,0,n.width,n.height,e.COLOR_BUFFER_BIT,e.NEAREST),e.bindFramebuffer(e.FRAMEBUFFER,null),r.tex[0]}dispose(){let e=this._gl;e&&(this._sceneCopy&&(this._sceneCopy.dispose(),this._sceneCopy=null),this._dummy&&(e.deleteTexture(this._dummy),this._dummy=null),this._prog&&e.deleteProgram(this._prog.program),this._vao&&e.deleteVertexArray(this._vao),this._vbo&&e.deleteBuffer(this._vbo),this._prog=null,this._vao=null,this._vbo=null,this._gl=null)}}});var tu,i0,eu,nu,au,ru=Je(()=>{Pa();tu=`${In}
${Ca}
${Lr}
${dr}
uniform sampler2D u_hdr;
uniform sampler2D u_bloom;
uniform sampler2D u_aux;
uniform sampler2D u_albedo;  // material colour (sRGB) for the landed share of the bloom
uniform vec4 u_land;         // x = landed share of the bloom on surfaces, y = gain on albedo, z = cap (\xD7 plain add)
uniform sampler3D u_lutA;
uniform sampler3D u_lutB;
uniform sampler2D u_palA;
uniform sampler2D u_palB;
uniform vec2 u_invBuf;
uniform vec4 u_grade[2];     // [0] exposure, contrast, saturation, dither \xB7 [1] env.dof: focus z, range, strength (0 = off), 1 / range
uniform vec3 u_tint;
uniform vec4 u_opts;         // shoulder, palette mix, snap (0/1/2 = off / A / A+B), bloom gain
uniform vec4 u_post;         // bloom quantum (0 = smooth), dither behind the play plane, framing band z (0 = none), hdr.a flags point light (0/1)
uniform ivec2 u_clsAnchor[MAX_CLS];
out vec4 o;

vec3 snap(sampler3D lut, sampler2D pal, vec3 s, float thr, float width) {
  int n = textureSize(lut, 0).x;
  vec4 e = texelFetch(lut, min(ivec3(s * float(n)), ivec3(n - 1)), 0);
  int i1 = int(e.r * 255.0 + 0.5), i2 = int(e.g * 255.0 + 0.5);
  float t = e.b * 0.5;                                    // 0 .. 0.5
  float p = width > 0.0 ? max(0.0, 0.5 - (0.5 - t) / width) : 0.0;
  return texelFetch(pal, ivec2(p > thr ? i2 : i1, 0), 0).rgb;
}

// env.dof: how far out of focus a px of depth byte zb is, 0 \u2026 1 (0 behind the play plane, on sky and empty px).
float dofW(float zb) {
  if (zb < 0.5 || zb > Z_BEHIND * 255.0) return 0.0;
  return clamp((abs(zb / 255.0 - u_grade[1].x) - u_grade[1].y) * u_grade[1].w, 0.0, 1.0);
}

void main() {
  ivec2 px = ivec2(gl_FragCoord.xy);
  vec2 uv = gl_FragCoord.xy * u_invBuf;
  float zb = floor(texelFetch(u_aux, px, 0).r * 255.0 + 0.5);
  bool frame = u_post.z > 0.0 && zb > 0.5 && zb < u_post.z * 255.0;
  vec3 bloom = textureLod(u_bloom, uv, 0.0).rgb * u_opts.w;
  if (u_post.x > 0.0) {                                   // two flat levels: \u2265 \xBD quant \u2192 quant, \u2265 1\xBD quant \u2192 2 quant
    float bl = max(max(bloom.r, bloom.g), bloom.b);
    bloom *= bl > 1e-5 ? min(floor(bl / u_post.x + 0.5), 2.0) * u_post.x / bl : 0.0;
  }
  vec4 hdr = texelFetch(u_hdr, px, 0);                    // a = 1: lit by a point light (composite) \u2192 no dither
  if (u_post.w > 0.5 && hdr.a > 1.5) frame = true;        // a = 2: an UNLIT material px (fixed tone): no bloom, no dither
  if (u_grade[1].z > 0.0) {                               // env.dof (see the header)
    float w = dofW(zb);
    if (w > 0.0) {
      int c0 = scrollClass(zb);
      ivec2 hi = textureSize(u_hdr, 0) - 1;
      vec3 sum = hdr.rgb;
      float n = 1.0;
      for (int j = -1; j <= 1; j++) for (int i = -1; i <= 1; i++) {
        if (i == 0 && j == 0) continue;
        ivec2 q = clamp(px + ivec2(i, j), ivec2(0), hi);
        float qz = floor(texelFetch(u_aux, q, 0).r * 255.0 + 0.5);
        if (dofW(qz) <= 0.0 || scrollClass(qz) != c0) continue;
        sum += texelFetch(u_hdr, q, 0).rgb; n += 1.0;
      }
      hdr.rgb = mix(hdr.rgb, sum / n, w * u_grade[1].z);
    }
  }
  if (u_land.x > 0.0 && zb > 0.5 && zb < 254.5) {
    vec4 ax = texelFetch(u_aux, px, 0);
    if (ax.g < 0.002) {                                   // a lit surface (not an emitter): the glow lands on its material
      vec3 alb = srgbToLinear(texelFetch(u_albedo, px, 0).rgb);
      bloom = mix(bloom, min(bloom * alb * u_land.y, bloom * u_land.z), u_land.x);
    }
  }
  vec3 c = hdr.rgb + (frame ? vec3(0.0) : bloom);
  c = max(c * u_grade[0].x * u_tint, vec3(0.0));
  float sh = u_opts.x;
  if (sh < 0.999) c = mix(c, sh + (1.0 - sh) * (1.0 - exp(-(c - sh) / (1.0 - sh))), step(vec3(sh), c));
  vec3 s = linearToSrgb(min(c, vec3(1.0)));
  s = (s - 0.5) * u_grade[0].y + 0.5;
  s = mix(vec3(luma(s)), s, u_grade[0].z);
  s = clamp(s, 0.0, 1.0);

  int cls = scrollClass(zb);
  if (u_opts.z > 0.5) {
    float thr = bayer4(px + u_clsAnchor[cls]);
    float width = frame || (u_post.w > 0.5 && hdr.a > 0.5) ? 0.0 : zb > Z_BEHIND * 255.0 ? u_post.y : u_grade[0].w;
    vec3 a = snap(u_lutA, u_palA, s, thr, width);
    if (u_opts.z > 1.5) a = mix(a, snap(u_lutB, u_palB, s, thr, width), u_opts.y);
    s = a;
  }
  o = vec4(s, float(cls) / 255.0);
}
`,i0=Object.freeze({albedo:1,depth:2,normal:3,emissive:4,occluder:5,scene:6,sun:7,gi:8,shafts:9,linear:10,lightHatch:11,lightStops:12,shadow:13,material:14,occlusion:15}),eu=9,nu=3,au=`${In}
${Ca}
${dr}
uniform sampler2D u_albedo;
uniform sampler2D u_aux;
uniform sampler2D u_tex;     // the texture being inspected (scene / sun / gi / shafts / linear)
uniform vec2 u_invBuf;
uniform int u_view;
uniform float u_gain;
uniform vec4 u_lview;        // lightStops view: x unused, y = stops black \u2192 white, z = log2 of the light shown white
out vec4 o;
vec3 tone(vec3 c) { return linearToSrgb(c / (1.0 + c)); }   // Reinhard, so HDR values stay readable
void main() {
  ivec2 px = ivec2(gl_FragCoord.xy);
  vec2 uv = gl_FragCoord.xy * u_invBuf;
  vec4 alb = texelFetch(u_albedo, px, 0);
  vec4 aux = texelFetch(u_aux, px, 0);
  float zb = floor(aux.r * 255.0 + 0.5);
  vec4 t = textureLod(u_tex, uv, 0.0);
  vec3 c;
  if (u_view == 1) c = alb.rgb;
  else if (u_view == 2) c = zb < 0.5 ? vec3(0.4, 0.0, 0.4) : vec3(1.0 - aux.r);                 // near = white
  else if (u_view == 3) c = vec3(aux.b, aux.a, 0.5);                                            // flat = grey
  else if (u_view == 4) c = alb.rgb * min(aux.g * 4.0, 1.0) + vec3(aux.g > 0.0 ? 0.0 : 0.02);
  else if (u_view == 5) c = mix(alb.rgb * 0.2, vec3(1.0), alb.a);                               // occluders white
  else if (u_view == 6) c = mix(tone(t.rgb * u_gain), vec3(0.10, 0.16, 0.36), t.a * 0.7);       // occluders blue
  else if (u_view == 7) c = vec3(t.r);                                                          // sun visibility (shadow \xD7 cookie)
  else if (u_view == 13) c = vec3(t.g);                                                         // the shadow term alone
  else if (u_view == 14) {
    float id = floor(t.r * 255.0 + 0.5);
    c = zb < 0.5 ? vec3(0.0) : id < 0.5 ? vec3(0.12) : 0.55 + 0.45 * cos(6.2831853 * (id * 0.381966 + vec3(0.0, 0.33, 0.67)));
  }
  else if (u_view == 15) c = zb < 0.5 ? vec3(0.4, 0.0, 0.4) : vec3(1.0 - t.g);
  else if (u_view == 8) c = tone(t.rgb * u_gain);
  else if (u_view == 9) c = tone(t.rgb * u_gain);
  else if (u_view == 11) {
    // the light view: light \xD7 u_gain (the renderer passes 0.5: light 2 = white); ABOVE white a diagonal hatch whose
    // density is the stop: 1 line in 4 for light 2\u20134, 2 in 4 for 4\u20138, 3 in 4 for 8 and more. A pool brighter than 2
    // shows its shape as hatch bands instead of a flat white floor.
    vec3 x = max(t.rgb * u_gain, vec3(0.0));
    c = linearToSrgb(min(x, vec3(1.0)));
    float m = max(max(x.r, x.g), x.b);
    if (m >= 1.0) {
      float k = min(floor(log2(m)), 2.0);
      if (float((px.x + px.y) & 3) <= k) c *= 0.72;
    }
  }
  else if (u_view == 12) {
    // 'lightstops': light in STOPS, never clips. Every doubling is one equal step of grey (u_lview.y stops from black to
    // white, white at light 2^u_lview.z), hue kept: light 1 \u2248 0.67, 2 \u2248 0.78, 4 \u2248 0.89, 8 = white, 1/8 \u2248 0.33.
    vec3 x = max(t.rgb, vec3(0.0));
    float m = max(max(x.r, x.g), x.b);
    float v = clamp((log2(max(luma(x), 1.0e-6)) - u_lview.z) / u_lview.y + 1.0, 0.0, 1.0);
    c = m > 1.0e-6 ? v * linearToSrgb(x / m) : vec3(0.0);     // the hue as the eye reads it (sRGB), value in stops
  }
  else c = linearToSrgb(clamp(t.rgb * u_gain, 0.0, 1.0));
  o = vec4(c, float(scrollClass(zb)) / 255.0);
}
`});function ou(t,e,n){let r=n.width,a=n.height,o=ke(t,{width:r,height:a,attachments:[{filter:t.LINEAR}]}),s=ke(t,{width:r,height:a,attachments:[{filter:t.LINEAR}]}),i=De(t,Ye,tu,"grade"),l=i.loc;t.useProgram(i.program),t.uniform1i(l.u_hdr,0),t.uniform1i(l.u_bloom,1),t.uniform1i(l.u_aux,2),t.uniform1i(l.u_palA,3),t.uniform1i(l.u_palB,4),t.uniform1i(l.u_lutA,5),t.uniform1i(l.u_lutB,6),t.uniform1i(l.u_albedo,7),t.uniform2f(l.u_invBuf,1/r,1/a);let c=De(t,Ye,au,"debugview"),f=c.loc;t.useProgram(c.program),t.uniform1i(f.u_albedo,0),t.uniform1i(f.u_aux,1),t.uniform1i(f.u_tex,2),t.uniform2f(f.u_invBuf,1/r,1/a);let u=an(t,{width:1,height:1,depth:1,data:new Uint8Array([0,0,0,255])}),h=an(t,{width:1,height:1,data:new Uint8Array([0,0,0,255])}),m=new Float32Array(4),d=new Float32Array(1),g=new Float32Array(4),y=new Float32Array(4),M=new Float32Array(4),E=new Map,x=new Set;function p(w){if(w==null)return null;let T=E.get(w);if(T!==void 0)return T;let O=Yl(w);if(!O)return x.has(w)||(x.add(w),console.warn(`[lut] palette "${String(w)}" is not registered \u2014 passing colours through`)),null;let v=O.size,Y={lut:an(t,{width:v,height:v,depth:v,data:O.data}),pal:an(t,{width:256,height:1,data:O.palette}),size:v,buildMs:O.buildMs};return E.set(w,Y),t.bindTexture(t.TEXTURE_3D,null),t.bindTexture(t.TEXTURE_2D,null),Y}function b(w,T){t.uniform1fv(w.u_clsZ,T.z),t.uniform1i(w.u_clsWorld,T.world),t.uniform1i(w.u_clsSky,T.sky),t.uniform1i(w.u_clsCount,T.count)}return{target:o,scratch:s,get texture(){return o.tex[0]},resolve:p,render(w,T,O,v,Y,N,R=o,j=null){let L=N?p(v.palette):null,V=L&&v.opts[1]>0?p(v.paletteB):null;R.bind(),t.disable(t.BLEND),t.useProgram(i.program),t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,w),t.activeTexture(t.TEXTURE1),t.bindTexture(t.TEXTURE_2D,T),t.activeTexture(t.TEXTURE2),t.bindTexture(t.TEXTURE_2D,O),t.activeTexture(t.TEXTURE3),t.bindTexture(t.TEXTURE_2D,L?L.pal:h),t.activeTexture(t.TEXTURE4),t.bindTexture(t.TEXTURE_2D,V?V.pal:h),t.activeTexture(t.TEXTURE5),t.bindTexture(t.TEXTURE_3D,L?L.lut:u),t.activeTexture(t.TEXTURE6),t.bindTexture(t.TEXTURE_3D,V?V.lut:u),t.activeTexture(t.TEXTURE7),t.bindTexture(t.TEXTURE_2D,j||h),y[0]=j&&v.land?v.land[0]:0,y[1]=v.land?v.land[1]:0,y[2]=v.land?v.land[2]:0,t.uniform4fv(l.u_land,y),t.uniform4fv(l.u_grade,v.grade),t.uniform3fv(l.u_tint,v.tint),m[0]=v.opts[0],m[1]=v.opts[1],m[2]=L?V?2:1:0,m[3]=v.opts[3],t.uniform4fv(l.u_opts,m);let q=v.post;return g[0]=q?q[0]:0,g[1]=q?q[1]:v.grade[3],g[2]=v.frame?v.frame[3]:0,v.ctx&&v.ctx.bloomQuantized&&(g[0]=0),g[3]=v.ptQ?1:0,t.uniform4fv(l.u_post,g),t.uniform2iv(l.u_clsAnchor,Y.anchor),b(l,Y),t.bindVertexArray(null),t.drawArrays(t.TRIANGLES,0,3),t.activeTexture(t.TEXTURE5),t.bindTexture(t.TEXTURE_3D,null),t.activeTexture(t.TEXTURE6),t.bindTexture(t.TEXTURE_3D,null),R.tex[0]},renderDebug(w,T,O,v,Y,N=1,R=o){return R.bind(),t.disable(t.BLEND),t.useProgram(c.program),t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,T),t.activeTexture(t.TEXTURE1),t.bindTexture(t.TEXTURE_2D,O),t.activeTexture(t.TEXTURE2),t.bindTexture(t.TEXTURE_2D,v),t.uniform1i(f.u_view,i0[w]||i0.linear),d[0]=N,t.uniform1fv(f.u_gain,d),M[0]=1,M[1]=eu,M[2]=nu,t.uniform4fv(f.u_lview,M),b(f,Y),t.bindVertexArray(null),t.drawArrays(t.TRIANGLES,0,3),R.tex[0]},dispose(){o.dispose(),s.dispose(),t.deleteProgram(i.program),t.deleteProgram(c.program),t.deleteTexture(u),t.deleteTexture(h);for(let w of E.values())w&&(t.deleteTexture(w.lut),t.deleteTexture(w.pal));E.clear()}}}var iu=Je(()=>{Yn();ru();ko()});function Ao(t,e){let n=t&&t.loop>0?+t.loop:0;return n>0&&e>0?n/Math.max(1,Math.round(n/e)):e}function s0(t={}){let e=Math.PI/180,n=Me(t.unit),r=(t.azimuth??110)*e,a=Math.min(90,Math.max(0,t.elevation??45)),o=a*e,s=!!t.behind,i=Math.sin(o),l=Math.cos(o),c=x=>Math.round(x*1e6)/1e6+0,f=[c(-Math.cos(r)),c(Math.sin(r))],u=t.color?[t.color[0],t.color[1],t.color[2]]:null,h=t.intensity??1,m=i>.001?Math.min(3,l/i):3,d=t.face!==void 0?Math.min(1,Math.max(0,t.face)):lu(a,s),g=s?.9:.6+.35*l,y=t.length??n.len(90)*m*(s?1.5:1),M=t.caster??Math.min(n.len(48),t.length!==void 0?t.length*48/90:n.len(48)*Math.max(.25,m)),E={sun:{enabled:!0,dir:f,face:c(d),wrap:c(g),shadowLength:c(y),cast:{dist:c(Math.min(2*n.len(160),(t.length??n.len(160))*Math.max(.25,m))),casterDist:c(Math.max(0,M)),casterThrow:c(Math.max(0,t.throw??Math.max(.25,m))),actorDist:c(t.actor??n.len(24)*Math.min(1,Math.max(.75,m)))}}};return u&&(E.sun.color=u),t.intensity!==void 0&&(E.sun.intensity=h),s&&(E.rim={plane:!0,dir:f,gain:c(1.2*h),width:2},u&&(E.rim.color=u)),E}function lu(t=45,e=!1){let n=Math.sin(Math.min(90,Math.max(0,t))*(Math.PI/180));return e?.3+.15*n:.35+.65*n}function l0(t){if(!t||!t.palette)return"";let e=t.lights?+t.lights.dither:NaN,n=t.grade?+t.grade.dither:NaN,r=[];return e>er.lights&&r.push(`lights.dither ${e} is over ${er.lights}`),n>er.grade&&r.push(`grade.dither ${n} is over ${er.grade}`),r.length?`dither: ${r.join(" and ")} with a palette set: the seam between two palette entries becomes a stipple of single px across every lit surface. Keep lights.dither \u2264 ${er.lights} and grade.dither \u2264 ${er.grade}; steps round a lamp are cured by ramps that hold the lamp-lit tones and by lights.wobble 0.1\u20130.4, not by a wider dither.`:""}var su,nr,er,Nr=Je(()=>{fe();su=Object.freeze([["palette","null","registered palette name or a STABLE colour array; null = no snap","24\u201396 colours as hue ramps"],["paletteB / paletteMix","null / 0","second palette and cross-fade 0..1",""],["grade.exposure","1","multiplies the lit image before the shoulder","0.8\u20131.2"],["grade.contrast","1","contrast about 0.5 (sRGB)","0.9\u20131.1"],["grade.saturation","1","0 = grey","0.75\u20131.1"],["grade.tint","[1,1,1]","multiplies the image (keep ~neutral: tint shifts every material)",""],["grade.shoulder","0.6","identity below, soft roll-off to 1 above","0.5\u20130.8"],["grade.dither","0.03","width of the dithered seam between two palette entries (0 hard, 1 full ordered gradient); wide dither reads as a checker at 1\xD7. Past 0.06 with a palette set the renderer says so once (ditherNotice)","0\u20130.06"],["grade.ditherFar","0","the same behind the play plane [bg]","0"],["grade.bands","0","> 0: light quantised to that many perceptual bands before shading","0"],["sky.top / sky.bottom","[.03,.03,.03] / [.05,.05,.05]","sky gradient (unlit; \xD7 sky.gain) [bg]",""],["sky.gain","1","sky brightness [bg]","0.5\u20131.5"],["sky.glow {x,y,radius,color}",".5, .1, .6, black","glow blob (x, y view fractions; radius of the view height) [bg]","radius 0.45\u20130.6"],["sky.glow {levels,dither,radiusY,ramp}","3 when sky.glow is given, else 0; 0.2, = radius, \u2013","the glow as 1\u20134 FLAT levels, layer-anchored dither, ellipse, colour per level [bg]. levels > 0 REBUILDS the gradient px the sky pass wrote (z 1.0) from these numbers; a px whose albedo is not that gradient (a painted sky layer, a kit drawn on the sky plane) keeps it, so a sky you painted whole needs no sky.glow block (or levels 0)","levels 3, dither 0.2"],["well {x, y?, parallax}","\u2013, \u2013, 0.25","anchor the glow / shaft source in FAR-LAYER px (y for scenes that scroll vertically) [bg]",""],["ambient.near / ambient.far","[.3,.3,.3] / [.4,.4,.4]","fill at z = FRONT \u2192 at the last background band","near 0.05\u20130.3, far 0.1\u20130.45"],["ambient.bg1 / bg2 / bg3","\u2013","a background band's own constant ambient [bg]",""],["ambient.ceiling","\u2013 (silent)","true, or the share of the key the fill must stay under (0.5): ONE console line per scene when ambient.near is past it \u2014 the key = the sun + the strongest light of the frame; past half of it lit and shaded sides sit under a stop apart (flat light). stats.ambientCeiling holds fill / key for every env, asked or not","true while lighting a scene"],["ambient.form","0","the fill comes from the sky: a facet facing up gets (1 + form) of it, one facing down (1 \u2212 form). The form a mass keeps where no key reaches (in shade, and behind the play plane where the GI is one constant) [rigid]","0.4\u20130.7 with relief normals"],["fgLight","0.1","share of key / GI the framing foreground (z < frameZ) gets","0\u20130.2"],["sun.enabled","true","key light on",""],["sun.dir","[0.35, 0.94]","direction the light TRAVELS (x right, y down)","mostly down"],["sun.color / sun.intensity","white / 1 (0.6 without a sun block)","key light","intensity 0\u20131.6"],["sun.wrap","0.6","normal wrap of the key (face + wrap\xB7N\xB7L)","0.3\u20130.9; relief 0.9\u20131"],["sun.face","1","share of the key a CAMERA-FACING px gets (flat normal); a facet tilted away gets face \xD7 nz. < 1 = tops, ledges and lit flanks carry the key, faces sit in half light (high suns). FIGURES TAKE IT TOO: a flat-drawn mover is all camera-facing px, so every px of it gets exactly face \xD7 the key (one tone per colour, never a split) and it sits in the same half light as the walls round it. A figure whose ramp was picked for the full key reads a step dark under face < 1: lift it with env.actorLight, or pass keyLight({ face: 1 })","noon 0.35\u20130.5; 1 elsewhere"],["sun.shadowLength / softness / bias / slack / maxDist","90 / .5 / .012 / .75 / 48","depth-offset shadows (shadowLength and maxDist are px that scale with the frame)",""],["sun.casterMin / casterClamp / farFade / shadowStrength",".24 / Z.HERO / [WALL+.015, bgStart] / 1","who casts; receivers fade before the background",""],["sun.cast {dist, floor, floorFar, near, spread, soak, topDist}","160, .2, .55, [40,88], .06, [2.5,6], = dist","play-plane cast shadow (umbra floor, steps by distance; spread = the half-tone band at a shadow's edge, 2 \xD7 spread \xD7 distance px wide and drawn from where that is a whole px: within 0.5 / spread px of its caster a shadow is crisp, so a short one is all umbra; spread 0 = crisp at any distance)","floor 0.18\u20130.25, floorFar ~0.55"],["sun.cookie {scale, contrast, speed, coverage, softness, wind, fps, far}","140, 0 (off), 0, .55, .5, [1,.25], 12, 0","dappled light patches (contrast > 0 turns them on; speed > 0 makes the scene boil)","contrast \u2264 0.3, speed 0"],["sun.cookie {kind, aspect, farAspect}","'dapple', 1.5, 3","kind 'cloud' = CLOUD SHADOW, the key that is SEEN to move: a few large masses (scale px wide, scale / aspect tall) in two flat levels (umbra + a half-tone band `softness` wide) that TRANSLATE by whole px (wind \xD7 speed), so a shadow slides and nothing boils. Evaluated at the px's own layer position: with `far` > 0 the planes behind show it too (each at its own scale and speed \xD7 its parallax, squashed by farAspect: shadows lying on a sea, a plain), moving in time only, never with the camera [bg, rigid]. The dapple (default) is leaf light: it morphs, and at contrast < 0.3 its drift changes a few px in a hundred. stats.key.cloud says which","contrast 0.3\u20130.45, scale 200\u2013300, speed 4\u201310, far 0.5\u20130.8"],["sun.cast {casterDist, self}","48, true","FORM CASTERS: a play-plane solid painted with occ OCC_CAST (176; gfx/pixelbuf.js) keeps its own light \u2014 the key never shades it with its own body \u2014 and throws its shadow at most casterDist px: nothing more than casterDist px from a form caster is shaded by it, on the ground or on another form caster. casterDist is ONE length for every form caster of the frame, the CAP: under it each caster throws as far as its own body runs along the light (the casterThrow row), so a low prop's shadow is as long as the prop is tall and only a mass taller than the cap reaches it. keyLight() writes the cap from the elevation (48 up to 45\xB0, 28 at 60\xB0, 13 at 75\xB0, never under 12; its `caster` option sets it outright). A thing whose shadow must be longer than the cap, or lie apart from its body, leaves the per-frame cast: a thin thing held off the ground (a rail, a bar on posts) is painted occ 0 with contact shade (paint/rimbake.js bakeOcclusion), a standing mass gets its own baked cast (bakeCast with its `length` and `perByte`). For a mass with its own normals over what it shades (a hull, an envelope, a tank, a boulder); ground and ledges stay occ 255. self false = every solid is a form caster. A low sun with occ 255 masses otherwise puts each mass and everything `dist` px behind it in umbra","casterDist 12\u201364"],["sun.cast.casterThrow","1 (0 with a casterDist of your own)","px of shadow a FORM CASTER throws per px of its OWN BODY along the light, up to casterDist. The cast reads a silhouette, so the body behind the face that looks at a receiver stands for the caster's height: a bar 2 px thick throws 2 px \xD7 casterThrow, a prop 9 px tall 9 px \xD7 casterThrow, a tall mass the whole casterDist, and a rounded body a rounded shadow. An upright throws from its FOOT by the body straight above it: a pole 2 px thick under a side key throws a line as long as it is tall \xD7 casterThrow from its foot (beside its length only its thickness \xD7 casterThrow). keyLight() writes cot(elevation), 0.25 \u2026 3 (1.28 at 38\xB0, 1 at 45\xB0, 0.58 at 60\xB0; its `throw` option sets it outright). A COVER is exempt: an awning, a porch roof, a roof over an open side painted occ OCC_COVER (192; gfx/pixelbuf.js) shades everything within casterDist px down-light of it however thin it is. 0 = no such limit for any form caster, and that is what an env gets that sets casterDist itself and no casterThrow (the length it names is thrown by every form caster). Not applied with self false","0.25\u20133; 0 for the plain sweep"],["sun.cast.actorDist","\u2013 (no cap of its own)","px a MOVER throws its shadow: every px the frame drew that is not the play layer's own (a figure, a carried prop, a Batch platform). Caps the depth-offset shadow (a figure onto the wall behind it) and the cast march (a Batch solid) alike; the scene's own relief keeps shadowLength / maxDist / cast.dist. keyLight() sets it (24 px \xD7 the frame unit, less under a high key), so a low key that runs the scene's shadows long leaves a figure a short one. Needs the play layer's caster map (the renderer builds it for every scene)","12\u201332 \xD7 the frame unit"],["sun.farShadowAir","1","share of the shafts and area pools (env.areas) that still lands on a background px in FULL baked key shade (needs sun.farShadow). They are added after the key, so at 1 they lift a baked shade back to the plane's mid value [bg, rigid]","0.2\u20130.5"],["fog.keepShade","0","share of the haze taken off a background px in FULL baked key shade (needs sun.farShadow; mark door voids, deep undersides, the lee of a mass with paintKeyShade / castKeyShade): the darks of a far plane survive a daylight haze [bg, rigid]","0.4\u20130.7"],["rim {plane, minThick}","false, 10","the rim as a LIT PLANE (plane: true \u2014 ask for this one): an edge that faces the light along x is round(width \xD7 |dir.x|) px wide, one that faces it along y round(width \xD7 |dir.y|) (width default 2 here: 2 px where the edge faces the key squarely, 1 where it grazes it), and only a mass at least minThick px thick, into the mass and along the edge, takes it: posts, poles, crate lips, ropes, nets and grass keep their own colour. The foreground takes none unless fg is given (true / 'all'). solid defaults to 0.3; undithered and under the bloom threshold like the line. stats.key.rim = 3","width 2, minThick 8\u201314, gain 1\u20132.5"],["sun.farWell / farWellRange","0 / [.05,.35]","farWell > 0 WITH env.shafts: background layers get the key only where the frozen shaft haze amount passes farWellRange (the well). 0 = the key reaches every far layer. Without a shafts block the gate is off (a warning says so); a well with no visible haze = shafts.intensity 0 [bg]","0; 1 with a well"],["sun.farShadow","\u2013 (off)","key share left in a baked KEY SHADE behind the play plane: on background layers the occ byte becomes how deep a px sits in the key's shadow (paint/surface.js castKeyShade, paintKeyShade). The px keeps its relief and the fill, so the shaded part stays a form [bg, rigid]","0.1\u20130.25"],["litClamp","0.7","the brightest channel a non-emissive px reaches (the colour is scaled down whole, hue kept): keeps lit surfaces under the hot palette entries. White under a warm SUN needs 1\u20131.1, or it stops at a light grey and snaps to whatever pale entry is nearest; white under a warm LAMP is the lamp case (at 1\u20131.1 its pool sits near white and takes the ramp's own top steps)","0.42\u20130.7 lamps (on white 0.6\u20130.8); 1\u20131.1 sunlit white"],["warmCap {clamp, knee, ratio}","off (clamp .45, knee .6, ratio [1.15,1.6])","light whose r/g is in ratio stops at clamp through a shoulder",""],["emissiveGain","0.5","self-brightness of emissive pixels (albedo \xD7 emis \xD7 4 \xD7 gain)","0.25\u20131"],["gi.intensity","1","scale of the bounce / emitter light","0.6\u20131.4"],["gi.emissiveGain","1","how strongly emissive pixels light the scene","1\u20133 (small emitters need more)"],["gi.bgGain","0.3","emitters on background layers, relative",""],["gi.lightGain","0.35","addLight() disc gain",""],["gi.sky / gi.skyBelow","[0,0,0] / 1","skylight radiance and its share from below (world-space sky map)","outdoors 0.1\u20130.25; closed 0"],["gi.far","0.55","constant GI behind the play plane = sky \xD7 far [bg]",""],["gi.depthFalloff / normal / dirSign","2 / .7 / 1","GI behind the wall, normal response, direction sign",""],["gi.absorption / bounce / solidDepth / emitMin / opaqueAt / emitterOpacity / bgOpacity",".008 / 1 / 4 / .02 / .5 / .1 / 0","transport details (passes/gi.js)","solidDepth 6\u201312 in caves"],["gi.cadence / cadenceFrom / lowPool / edgeFade","2 / 0 / 1 / 0","perf knobs",""],["fog {near, far, density, start}","[.21]\xD73, [.52]\xD73, .825 (0 without a block), .46","depth fog behind the play plane only; the defaults give 24 / 48 / 70 % at z .68 / .80 / .92 [bg]","bg1 ~20\u201325 %, bg2 ~45 %, bg3 ~75 %"],["fog.hue","0","share of the material's own hue the fog colour takes on (its luma unchanged): a warm far mass in bright daylight stays warm and lighter instead of going to the fog's grey-blue [bg, rigid]","0.4\u20130.6 high-key daylight"],["fog.form","0","share of the key's MODELLING (lit facets brighter, shaded facets darker than a flat face) kept through the depth fog: the fog veils the body, the form stays [bg, rigid]","0.4\u20130.7 with relief normals behind"],["fog {heightFalloff, baseY, heightRange, mist, mistScale, mistSpeed, mistFps, emissiveCut}","0, view bottom, view height, 0, 90, 6, 10, 0","height fog, quantised mist (no drift when rigid), far emitters cut through [bg]","mist \u2264 0.05"],["shafts.enabled / mode / dir / origin","true when env.shafts is given, else off / auto / sun.dir / \u2013","god rays (parallel or radial); FROZEN per scene in scrolling scenes [bg]","parallel"],["shafts.color / intensity / gain","[1,1,1] / .75 / 1","haze colour and strength [bg]","intensity 0.3\u20131"],["shafts.sky","1","share of the haze added over SKY px (z 255). Over a painted sky the haze draws its own discs and arcs round the source: 0\u20130.2 keeps it on the far layers only [bg]","0\u20130.2 over a painted sky"],["shafts.decay / density / zNear / zFar / zFrame",".985 / 1.5 / .5 / .95 / .2","march reach and the volume's depth range [bg]","decay 0.96\u20130.99"],["shafts.occlusion / midOcclusion / softness / sourceDepth / farGain / glowWeight / skyLum",".4 / .15 / .4 / 20 / .9 / 1 / 0","volume definition [bg]",""],["shafts.source {x, y, radius, radiusY, power} / sources[\u22642]","sky.glow","bright source region; radiusY \u226B radius + power 2 = flat-topped column [bg]",""],["shafts.streak {scale|count, contrast, speed, parallax, sway, breathe}","{36, .26, 0, .1, 0, 0}","beam structure (frozen at t = 0 when rigid) [bg]","contrast \u2264 0.3"],["shafts.levels / levelTop","3 / .9","haze resolved to flat levels with binary beam edges at full res [bg]","levels 3"],["shafts.peak / peakNear / peakRange","1 / 1 / [.45,.95]","frozen-light resolve: mean vs brightest moment per layer pixel [bg]",""],["shafts.noise / motes / fps / anchor / overlay","0 / 0 / 12 / world / \u2013","dust variation along the beams, mote sparkle, beam animation steps per second (0 = continuous), what the half-res grid is locked to ('world' | 'screen'). overlay: 'far' breaks the rigid rule on purpose: only for seeing a rigid check fail [bg]",""],["bloom.enabled / threshold / knee / intensity","true / .95 / .5 / 1.6","glow source and strength","threshold 0.9\u20131.2, intensity 1\u20133"],["bloom.radius / halo / tight / emissive / sky / max / gain","10 / .1 / 1.4 / .8 / .1 / 6 / 1",'shape of the glow (a wide halo on small emitters draws a flat "soap bubble")',"radius 10, halo 0.1"],["bloom.quant / hyst / half / dither / ditherFar",".05 / .2 / 0 / 0 / 0","glow as flat levels with hysteresis (no flicker between palette steps)","quant 0.05"],["bloom.land / landGain / landMax",".85 / 4 / 1.5","share of the glow that lands on a surface as light on its material (\xD7 albedo \xD7 landGain, \u2264 landMax \xD7 the plain add): bricks round a lamp brighten in their own hue, joints stay dark. Sky, emitters: plain add. 0 = a flat veil (grey / violet discs over dark walls)","land .85; 0 only for a lens-glare look"],["bloom.glow {gain, radius, window, threshold, knee, points, step, stepDither}","{1.8, 8, 10, .02, .04, true, 0, 0}","a light's presence in the air: wide smooth halo round 'point' lights' emitters","gain \u2264 2, radius 6\u201310"],["lights.enabled / k","true / 3","analytic surface term of addLight kinds point / spark / glow / pools","k 2\u20134"],["lights.falloff / cutoff / steps",".55 / 2 / [[.635,1.1],[.32,.42],[.15,.15]]","u = e^(\u2212d / (falloff\xB7radius)) \u2192 value through steps; cut at cutoff\xB7radius",""],["lights.levels / fade","0 / .4","flat levels of the falloff (0 smooth, \u22121 three hard steps); fade end. Flat levels on a standing light = hard concentric discs","levels 0"],["lights.color / tint / tintNear","own / [1,1,1] / [1,1,1]","one colour for every point / spark light; multiplier; extra tint near the light",""],["lights.soak / shadow / free / normal / stride","28 / 6 / 3 / .3 / 2","occlusion march: soak = px a light fades over INSIDE the solid it touches; shadow = px over which it fades through OTHER solids (bigger = lighter shadows); free = px passed for free; normal = how much a surface facing the light gains (bumps, bevels, tilted blocks)","speckle: shadow 2, soak 40; figures by a lamp: shadow 12\u201316"],["lights.penumbra","0","soft occluder shadows: two more rays to the light's edges (\xB1 penumbra \xD7 distance) \u2014 the shadow of an occ 255 solid gets a half-tone band that widens away from it instead of a stepped hard wedge (3\xD7 the march cost of point / glow lights)","0.15\u20130.25 by shelves, beams, props"],["lights.shadowMin","0","least share of a point light that gets through other solids: the floor of every occluder shadow (an occ 255 figure by a lamp throws a readable shadow, not a black cone)","0.25\u20130.45"],["lights.dither / wobble / wobbleScale",".02 / .4 / 9","world-anchored dither seam and noise that bends the falloff contours (0 / 0 = the palette draws contour RINGS round every light). A dither past 0.02 stipples every lamp pool with single px: with a palette set the renderer says so once (ditherNotice); break rings with wobble and with ramps that hold the lamp-lit tones instead","dither \u2264 0.02, wobble 0.1\u20130.4"],["lights.breath / breathPeriod / arrive / budget",".02 / 4.2 / 9 / 12","slow swell of point lights; ticks to come on; lights shown in full (past it the furthest from the view centre fade: addLight({ important: true }) keeps one, the renderer names the faded ones once)","breath \u2264 0.03"],["loop","0 (off)","seamless-loop length in seconds: every time-driven period (lights.breathPeriod, shafts.streak.swayPeriod / breathePeriod) snaps to a divisor of it and every drift (fog.mistSpeed, sun.cookie.speed, shafts.streak.speed, shaft noise) stops. Time-driven fields otherwise: breath 4.2 s, sway 24 s, breathe 6.5 s","the clip length (films / GIF loops)"],["lights.spark {k, reach, lit, self, levels, dither, wobble}","{.5, 1.5, .12, .2, 3, .1, .35}","small carried light; weak on the HERO band (its carrier)","levels 3"],["lights.glow {k, reach}","{1, .6}","kind 'glow': own colour, lit scenes too",""],["lights.pool {enabled, k, reach, min, own, normal, levels, dither, wobble}","{true, 2.2, 1.8, .2, true, .55, 0, 0, = lights.wobble}","'plain' lights as pools of light in a dark scene","k 2\u20132.5"],["dark / darkGain","0 / 1","darkness of the play plane + foreground (\xD7 setDarkMap map)","0\u20130.95"],["darkAmbient","0.6","share of the fill that dims with darkness (rest = floor that keeps form)","0.6\u20130.85"],["darkFar / darkFarGain / darkFarRate","= dark / 1 / 3.5","constant darkness behind the play plane, eased per second [bg]",""],["toe","\u2013","[r,g,b] darkest lit tone (soft max) or [r,g,b,K] fading lift","K 5"],["toeAlbedo","\u2013","[gain, refLuma, low]: toe follows albedo (dark keeps form)","[0.3, 0.014, 0]"],["actorLight","\u2013","least light an actor-band pixel (HERO \u2026 ACTOR) receives","open-shade level"],["frame","\u2013","[r,g,b] or {color, z}: EVERY px nearer than z (default .18: NEAR and FORE) outputs this one flat colour \u2014 no light, bloom, dither or detail. A near layer that must show lit detail goes past z (or set z lower)","the palette's darkest ink; z .1\u2013.18"],["areas / areaGlow {color, gain, levels, spread, height}","\u2013 / {[.2,.2,.2], 1, [1,.55,.25], 1, 110}","columns of glow rising from world points, in each layer's own px [bg]",""],["areas[] {x, y, w, h, color, gain, shape, falloff, onMaterial, level}","\u2264 8; color / gain = areaGlow's, column, 1, 0, 1","one SPILL of light onto everything behind the play plane, placed in each layer's own px at the point's home camera (rigid: keep x, y fixed, e.g. a lamp's pivot, never its swinging bob). shape 'column' rises from (x, y); 'pool' is an ellipse w \xD7 h round it. gain multiplies areaGlow.gain; falloff = share kept per background band further back (wall 1, bg1 f, bg2 f\xB2, bg3 f\xB3, sky f\u2074); onMaterial = share that lands \xD7 the layer's albedo (sky px: plain); level 0..1 is held to 8 steps (a lamp that kindles) [bg]","pool w 80\u2013160; falloff 0.6\u20130.8; onMaterial 0.5\u20131"],["areaGlow.wobble","0.25","how far a layer-anchored noise bends the edge of a 'pool' spill (0 = clean ellipses) [bg, rigid]","0.15\u20130.3"],["rim {dir, width, color, gain, emissive, glow, fg}","\u2013 (off); sun.dir, 1, sun.color, 1, 0, 0, true","light from BEHIND on silhouette edges: a play-plane or foreground px whose neighbour toward the light (dir = the way the light TRAVELS, snapped to 8 ways; 1\u20134 px) is a background layer or the sky adds albedo \xD7 color \xD7 gain. emissive / glow: + that share of the neighbour's own emissive light / of the area glow there (light bleeding through). fg false = play plane only. With env.frame the flat band takes the rim too. Receivers are never behind the play plane","gain 0.4\u20131.5, width 1; glow \u2264 1"],["rim {line, solid, bloom}","false, 0.5, false","the rim as ONE UNBROKEN LINE (line: true; also on when solid or bloom is given; off by default: an env with only rim {width, color, gain} gets the plain albedo \xD7 color \xD7 gain rim): the share `solid` of it is the light's own colour whatever the albedo under it (an ink outline or a flat black frame px takes it too; albedo alone leaves a dotted edge), a rim px is never dithered by the grade, and it stops just under bloom.threshold, so gain is free of the bloom (bloom true = let it glow; a blooming rim slides its halo over the planes behind). Without line = albedo \xD7 color \xD7 gain only, dithered: a dotted edge wherever the edge px is dark. fg 'all' = a foreground px takes the rim against the play plane too (rope coils, caps of a fore frame in front of a lit deck), not only against the background. A rim for the planes BEHIND the play plane is baked: paint/rimbake.js bakeRim","solid 0.4\u20130.8; gain 1\u20133"],["fog.layers {bg1, bg2, bg3: {density, amount, color}}","\u2013 (the one fog curve)","a background band's own fog: density = fog.density for that band, or amount = its fog share 0..1 outright; color = one flat fog colour for it (else fog.near \u2192 fog.far). One haze step per plane [bg, rigid]","amount .2 / .45 / .7"],["occlusion {fill, key}","0.6, 0.3","how far a px's baked ao byte (paint/rimbake.js bakeOcclusion: contact and crevice darkening from the forms, on any plane) dims the fill and the key (and lamps). 0, 0 = the ao byte is ignored [rigid: a constant of the layer's own px]","fill 0.4\u20130.8, key 0.2\u20130.4"],["dof {focus, range, strength}","\u2013 (off); the middle of the play band, its half depth + .02, 0.6","depth of field on the play band and foreground ONLY: a px mixes toward the mean of its 3 \xD7 3 neighbours of the same scroll layer by strength \xD7 how far its z lies outside focus \xB1 range (full at 2 \xD7 range). Only out-of-focus px of the same layer are tapped: silhouettes stay crisp; background softness is baked into the layers, never blurred here","strength 0.4\u20130.8"]]);nr=(t,e)=>t&&t.loop>0?0:e;er=Object.freeze({lights:.02,grade:.06})});var cu,fu,uu=Je(()=>{Pa();cu=`#version 300 es
precision highp float;
precision highp int;
layout(location = 0) in vec4 a_rect;     // x, y, w, h (view px, integers)
layout(location = 1) in vec4 a_src;      // atlas x, y, bitmap scale (0 = solid rect), unused
layout(location = 2) in vec4 a_clip;     // x0, y0, x1, y1
layout(location = 3) in vec4 a_color;    // sRGB rgb + alpha
uniform vec2 u_viewSize;
flat out vec4 v_rect;
flat out vec4 v_src;
flat out vec4 v_clip;
flat out vec4 v_color;
void main() {
  vec2 c = vec2(float(gl_VertexID & 1), float((gl_VertexID >> 1) & 1));
  vec2 pos = a_rect.xy + a_rect.zw * c;
  v_rect = a_rect;
  v_src = a_src;
  v_clip = a_clip;
  v_color = a_color;
  gl_Position = vec4(pos / u_viewSize * 2.0 - 1.0, 0.0, 1.0);
}
`,fu=`${In}
flat in vec4 v_rect;
flat in vec4 v_src;
flat in vec4 v_clip;
flat in vec4 v_color;
uniform sampler2D u_atlas;   // R8, texel > 0 = set
out vec4 o;
void main() {
  vec2 p = gl_FragCoord.xy;
  if (p.x < v_clip.x || p.y < v_clip.y || p.x >= v_clip.z || p.y >= v_clip.w) discard;
  if (v_src.z > 0.0) {
    ivec2 t = ivec2(floor((p - v_rect.xy) / v_src.z)) + ivec2(v_src.xy);
    if (texelFetch(u_atlas, t, 0).r < 0.5) discard;
  }
  o = vec4(v_color.rgb * v_color.a, v_color.a);
}
`});var c0,Zr,Dr,yi,f0=Je(()=>{Yn();uu();c0=13,Zr=c0*4,Dr=1024,yi=class{constructor(e,n,r=1024){this.width=e,this.height=n,this._cap=r,this._buf=new ArrayBuffer(r*Zr),this._f=new Float32Array(this._buf),this._u=new Uint32Array(this._buf),this.count=0,this.lastCount=0,this._cx0=0,this._cy0=0,this._cx1=e,this._cy1=n,this._atlasH=256,this._atlas=new Uint8Array(Dr*this._atlasH),this._entries=new WeakMap,this._shelfX=0,this._shelfY=0,this._shelfH=0,this._dirty=!0,this._warnedFull=!1,this._gl=null,this._prog=null,this._vao=null,this._vbo=null,this._tex=null,this._texH=0,this.target=null}clear(){return this.count=0,this.unclip(),this}_next(){if(this.count===this._cap){let e=this._cap*2,n=new ArrayBuffer(e*Zr);new Uint32Array(n).set(this._u),this._buf=n,this._f=new Float32Array(n),this._u=new Uint32Array(n),this._cap=e}return this.count++*c0}_put(e,n,r,a,o,s,i,l,c){let f=this._next(),u=this._f;u[f]=e,u[f+1]=n,u[f+2]=r,u[f+3]=a,u[f+4]=o,u[f+5]=s,u[f+6]=i,u[f+7]=0,u[f+8]=this._cx0,u[f+9]=this._cy0,u[f+10]=this._cx1,u[f+11]=this._cy1;let h=c<=0?0:c>=1?255:c*255+.5|0;this._u[f+12]=(l>>16&255|l&65280|(l&255)<<16|h<<24)>>>0}rect(e,n,r,a,o,s=1){r<0&&(e+=r,r=-r),a<0&&(n+=a,a=-a);let i=Math.round(e),l=Math.round(n),c=Math.round(e+r),f=Math.round(n+a);return c>i&&f>l&&s>0&&this._put(i,l,c-i,f-l,0,0,0,o,s),this}px(e,n,r,a=1){return a>0&&this._put(Math.round(e),Math.round(n),1,1,0,0,0,r,a),this}bitmap(e,n,r,a,o,s,i=1,l=1){if(!e||i<=0||n<=0||r<=0)return this;let c=this._entries.get(e);if((!c||c.w!==n||c.h!==r)&&(c=this._add(e,n,r),!c))return this;let f=l<1?1:Math.round(l);return this._put(Math.round(a),Math.round(o),n*f,r*f,c.x,c.y,f,s,i),this}clip(e,n,r,a){return this._cx0=Math.round(e),this._cy0=Math.round(n),this._cx1=Math.round(e+r),this._cy1=Math.round(n+a),this}unclip(){return this._cx0=0,this._cy0=0,this._cx1=this.width,this._cy1=this.height,this}invalidate(e){let n=this._entries.get(e);return n&&this._copy(e,n),this}_add(e,n,r){if(n>Dr||e.length<n*r)return console.warn("[ui] bitmap too large or shorter than w*h \u2014 skipped"),null;for(this._shelfX+n>Dr&&(this._shelfY+=this._shelfH,this._shelfX=0,this._shelfH=0);this._shelfY+r>this._atlasH;){if(this._atlasH>=4096)return this._warnedFull||(this._warnedFull=!0,console.warn("[ui] bitmap atlas is full")),null;let o=new Uint8Array(Dr*this._atlasH*2);o.set(this._atlas),this._atlas=o,this._atlasH*=2,this._dirty=!0}let a={x:this._shelfX,y:this._shelfY,w:n,h:r};return this._shelfX+=n,r>this._shelfH&&(this._shelfH=r),this._entries.set(e,a),this._copy(e,a),a}_copy(e,n){let r=this._atlas;for(let o=0;o<n.h;o++){let s=(n.y+o)*Dr+n.x;for(let i=0;i<n.w;i++)r[s+i]=e[o*n.w+i]?255:0}let a=this._gl;a&&this._tex&&!this._dirty&&(a.bindTexture(a.TEXTURE_2D,this._tex),a.pixelStorei(a.UNPACK_ROW_LENGTH,Dr),a.pixelStorei(a.UNPACK_SKIP_PIXELS,n.x),a.pixelStorei(a.UNPACK_SKIP_ROWS,n.y),a.texSubImage2D(a.TEXTURE_2D,0,n.x,n.y,n.w,n.h,a.RED,a.UNSIGNED_BYTE,r),a.pixelStorei(a.UNPACK_ROW_LENGTH,0),a.pixelStorei(a.UNPACK_SKIP_PIXELS,0),a.pixelStorei(a.UNPACK_SKIP_ROWS,0),a.bindTexture(a.TEXTURE_2D,null))}init(e){this._gl=e,this.target=ke(e,{width:this.width,height:this.height,attachments:[{filter:e.LINEAR}]});let n=this._prog=De(e,cu,fu,"ui");e.useProgram(n.program),e.uniform1i(n.loc.u_atlas,0),e.uniform2f(n.loc.u_viewSize,this.width,this.height),this._vao=e.createVertexArray(),this._vbo=e.createBuffer(),e.bindVertexArray(this._vao),e.bindBuffer(e.ARRAY_BUFFER,this._vbo),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,4,e.FLOAT,!1,Zr,0),e.vertexAttribDivisor(0,1),e.enableVertexAttribArray(1),e.vertexAttribPointer(1,4,e.FLOAT,!1,Zr,16),e.vertexAttribDivisor(1,1),e.enableVertexAttribArray(2),e.vertexAttribPointer(2,4,e.FLOAT,!1,Zr,32),e.vertexAttribDivisor(2,1),e.enableVertexAttribArray(3),e.vertexAttribPointer(3,4,e.UNSIGNED_BYTE,!0,Zr,48),e.vertexAttribDivisor(3,1),e.bindVertexArray(null),e.bindBuffer(e.ARRAY_BUFFER,null),this._tex=null,this._texH=0,this._dirty=!0}_uploadAtlas(){let e=this._gl;this._tex&&this._texH!==this._atlasH&&(e.deleteTexture(this._tex),this._tex=null),this._tex?(e.bindTexture(e.TEXTURE_2D,this._tex),e.texSubImage2D(e.TEXTURE_2D,0,0,0,Dr,this._atlasH,e.RED,e.UNSIGNED_BYTE,this._atlas)):(this._tex=an(e,{width:Dr,height:this._atlasH,internalFormat:e.R8,format:e.RED,data:this._atlas}),this._texH=this._atlasH),this._dirty=!1}flush(){let e=this._gl,n=this._prog,r=this.target,a=this.count;return this.lastCount=a,!e||!n||!r||(r.bind(),e.disable(e.BLEND),e.clearColor(0,0,0,0),e.clear(e.COLOR_BUFFER_BIT),a===0)?0:(this._dirty&&this._uploadAtlas(),e.enable(e.BLEND),e.blendFunc(e.ONE,e.ONE_MINUS_SRC_ALPHA),e.useProgram(n.program),e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,this._tex),e.bindVertexArray(this._vao),e.bindBuffer(e.ARRAY_BUFFER,this._vbo),e.bufferData(e.ARRAY_BUFFER,this._cap*Zr,e.STREAM_DRAW),e.bufferSubData(e.ARRAY_BUFFER,0,this._u,0,a*c0),e.drawArraysInstanced(e.TRIANGLE_STRIP,0,4,a),e.bindVertexArray(null),e.disable(e.BLEND),a)}dispose(){let e=this._gl;e&&(this.target&&this.target.dispose(),this._prog&&e.deleteProgram(this._prog.program),this._vao&&e.deleteVertexArray(this._vao),this._vbo&&e.deleteBuffer(this._vbo),this._tex&&e.deleteTexture(this._tex),this.target=null,this._prog=null,this._vao=null,this._vbo=null,this._tex=null,this._gl=null)}}});function hu(t,e,n){let r=De(t,Ye,X1,"present"),a=r.loc;t.useProgram(r.program),t.uniform1i(a.u_final,0),t.uniform1i(a.u_ui,1),t.uniform2f(a.u_bufSize,n.width,n.height),t.uniform2f(a.u_viewSize,e.width,e.height);let o=an(t,{width:1,height:1,data:new Uint8Array([0,0,0,0])}),s=new Float32Array(qe*2),i=new Float32Array(qe*2),l=new Float32Array(4),c=new Float32Array(2),f=new Float32Array([0,0,1]),u={scale:1,x:0,y:0,w:e.width,h:e.height,canvasW:0,canvasH:0,integer:!0};function h(m,d,g,y,M,E,x,p,b,w){t.disable(t.BLEND),t.useProgram(r.program),t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,m),t.activeTexture(t.TEXTURE1),t.bindTexture(t.TEXTURE_2D,d||o),l[0]=M,l[1]=E,l[2]=x,l[3]=p,t.uniform4fv(a.u_view,l),t.uniform2fv(a.u_frac,y),c[0]=b,c[1]=w,t.uniform2fv(a.u_shake,c),t.uniform3fv(a.u_zoom,f),t.uniform1i(a.u_clsCount,g.count),t.uniform1i(a.u_clsWorld,g.world),t.bindVertexArray(null),t.drawArrays(t.TRIANGLES,0,3)}return{layout:u,zoom:f,setZoom(m,d=e.width/2,g=e.height/2){let y=Math.min(8,Math.max(1,Math.round(+m||1))),M=e.width/y,E=e.height/y;f[2]=y,f[0]=y>1?Math.min(Math.floor(e.width-M),Math.max(0,Math.round(d-M/2))):0,f[1]=y>1?Math.min(Math.floor(e.height-E),Math.max(0,Math.round(g-E/2))):0},render(m,d,g,y,M,E,x,p,b){let w=E>0?E:Math.floor(Math.min(y/e.width,M/e.height));w<1&&(w=Math.min(y/e.width,M/e.height));let T=Number.isInteger(w),O=Math.round(e.width*w),v=Math.round(e.height*w),Y=Math.floor((y-O)/2),N=Math.floor((M-v)/2);u.scale=w,u.x=Y,u.y=N,u.w=O,u.h=v,u.canvasW=y,u.canvasH=M,u.integer=T;let R=w*f[2];for(let V=0;V<g.count*2;V++){let q=p?g.frac[V]:0;s[V]=T?Math.round(q*R)/R:q}t.bindFramebuffer(t.FRAMEBUFFER,null),t.viewport(0,0,y,M),t.disable(t.SCISSOR_TEST),t.clearBufferfv(t.COLOR,0,x),t.enable(t.SCISSOR_TEST),t.scissor(Math.max(0,Y),Math.max(0,M-N-v),O,v);let j=b?b[0]:0,L=b?b[1]:0;T&&(j=Math.round(j*w)/w,L=Math.round(L*w)/w),h(m,d,g,s,Y,N,w,M,j,L),t.disable(t.SCISSOR_TEST)},compose(m,d,g,y){y.bind(),h(m,d,g,i,0,0,1,0,0,0)},dispose(){t.deleteProgram(r.program),t.deleteTexture(o)}}}var X1,du=Je(()=>{Yn();Pa();Kr();X1=`${In}
#define MAX_CLS ${qe}
uniform sampler2D u_final;     // BUF, RGBA8, LINEAR; a = scroll class / 255
uniform sampler2D u_ui;        // VIEW, RGBA8 premultiplied, LINEAR
uniform vec4 u_view;           // x, y of the view's top-left (device px, y down), scale, flip height (0 = no flip)
uniform vec2 u_bufSize;
uniform vec2 u_viewSize;
uniform vec2 u_frac[MAX_CLS];
uniform vec2 u_shake;          // displacement of the world image, view px
uniform vec3 u_zoom;           // punch-in: xy = view px of the window's top-left, z = whole factor (1 = off)
uniform int u_clsCount;
uniform int u_clsWorld;
out vec4 o;

vec2 sharp(vec2 t, float s) {
  vec2 seam = floor(t + 0.5);
  return seam + clamp((t - seam) * s, -0.5, 0.5);
}

void main() {
  vec2 fc = gl_FragCoord.xy;
  if (u_view.w > 0.0) fc.y = u_view.w - fc.y;
  vec2 v = (fc - u_view.xy) / u_view.z;            // continuous view px, (0,0) = top-left
  // Where the world image is sampled. Device pixels the shake pulls in from outside the view show
  // what the view's outermost device pixel shows (the edge repeats; the pad row is not used for
  // this: at a scene boundary it lies outside the baked layers).
  float zs = u_view.z * u_zoom.z;                  // device px per px of the world image
  vec2 edge = vec2(0.5 / zs);
  vec2 vw = clamp(u_zoom.xy + (v - u_shake) / u_zoom.z, edge, u_viewSize - edge);
  ivec2 hi = ivec2(u_bufSize) - 1;
  // nearest class whose own shifted sample really is of that class
  vec2 hitTs = vec2(0.0), weakTs = vec2(0.0), worldTs = vec2(0.0);
  bool found = false, weak = false;
  for (int i = 0; i < MAX_CLS; i++) {
    if (i >= u_clsCount) break;
    vec2 ts = sharp(vw + u_frac[i], zs);
    int c = int(texelFetch(u_final, clamp(ivec2(floor(ts)) + 1, ivec2(0), hi), 0).a * 255.0 + 0.5);
    if (i == u_clsWorld) worldTs = ts;
    if (c == i) { hitTs = ts; found = true; break; }
    if (c > i) { weakTs = ts; weak = true; }              // class i is absent here: something farther shows
  }
  // Disocclusion (a farther layer's own sample is hidden behind a nearer one in the buffer):
  // show what lies beside the occluder's edge in the occluder's own frame \u2014 the sample of the
  // FARTHEST class that still saw through to something farther \u2014 instead of smearing the occluder.
  vec2 ts = found ? hitTs : weak ? weakTs : worldTs;
  vec3 col = textureLod(u_final, (ts + 1.0) / u_bufSize, 0.0).rgb;
  vec4 ui = textureLod(u_ui, sharp(v, u_view.z) / u_viewSize, 0.0);
  o = vec4(col * (1.0 - ui.a) + ui.rgb, 1.0);
}
`});var Xa,u0,wr,qa=Je(()=>{fn();ur();ur();Xa=176,u0=192,wr=class{constructor(e,n){this.w=e|0,this.h=n|0,this.albedo=new Uint8Array(this.w*this.h*4),this.aux=new Uint8Array(this.w*this.h*4),this.zb=dn(zn.SURFACE),this.occ=0,this.emis=0,this.nx=128,this.ny=128,this.ztest=!0,this.mat=null,this.matId=0,this.ao=0,this.rejected=0,this.view=null}brush(e){return e.z!==void 0&&(this.zb=e.z>=hr?255:dn(e.z)),e.occ!==void 0&&(this.occ=e.occ&255),e.emis!==void 0&&(this.emis=e.emis&255),e.nx!==void 0&&(this.nx=Math.round(e.nx*127+128)),e.ny!==void 0&&(this.ny=Math.round(e.ny*127+128)),e.ztest!==void 0&&(this.ztest=e.ztest),e.mat!==void 0&&(this.matId=Yr(e.mat)),e.ao!==void 0&&(this.ao=e.ao<0?0:e.ao>255?255:e.ao|0),(this.matId!==0||this.ao!==0)&&!this.mat&&(this.mat=new Uint8Array(this.w*this.h*2)),this}needMat(){return this.mat||(this.mat=new Uint8Array(this.w*this.h*2))}inside(e,n){return e>=0&&n>=0&&e<this.w&&n<this.h}has(e,n){return e>=0&&n>=0&&e<this.w&&n<this.h&&this.aux[(n*this.w+e)*4]!==0}zAt(e,n){return e>=0&&n>=0&&e<this.w&&n<this.h?this.aux[(n*this.w+e)*4]:0}colorAt(e,n){if(!this.inside(e,n))return 0;let r=(n*this.w+e)*4;return this.albedo[r]<<16|this.albedo[r+1]<<8|this.albedo[r+2]}isEdge(e,n,r,a){return this.has(e,n)&&!this.has(e+r,n+a)}matAt(e,n){return this.mat&&e>=0&&n>=0&&e<this.w&&n<this.h?this.mat[(n*this.w+e)*2]:0}aoAt(e,n){return this.mat&&e>=0&&n>=0&&e<this.w&&n<this.h?this.mat[(n*this.w+e)*2+1]:0}clearAbove(e,n,r=8){let a=0;for(;a<r&&!this.has(e,n-1-a);)a++;return a}put(e,n,r){if(e|=0,n|=0,e<0||n<0||e>=this.w||n>=this.h)return;let a=(n*this.w+e)*4,o=this.aux[a];if(this.ztest&&o!==0&&o<this.zb){this.rejected++;return}let s=this.albedo,i=this.aux;s[a]=r>>16&255,s[a+1]=r>>8&255,s[a+2]=r&255,s[a+3]=this.occ,i[a]=this.zb,i[a+1]=this.emis,i[a+2]=this.nx,i[a+3]=this.ny;let l=this.mat;l!==null&&(l[a>>1]=this.matId,l[(a>>1)+1]=this.ao)}tint(e,n,r){if(!this.has(e,n))return;let a=(n*this.w+e)*4;this.albedo[a]=r>>16&255,this.albedo[a+1]=r>>8&255,this.albedo[a+2]=r&255}setEmis(e,n,r){this.has(e,n)&&(this.aux[(n*this.w+e)*4+1]=r&255)}setNormal(e,n,r,a){if(!this.has(e,n))return;let o=(n*this.w+e)*4;this.aux[o+2]=Math.round(r*127+128),this.aux[o+3]=Math.round(a*127+128)}setMat(e,n,r){if(!this.has(e,n))return;let a=Yr(r);a===0&&!this.mat||(this.needMat()[(n*this.w+e)*2]=a)}setAo(e,n,r,a=!1){if(!this.has(e,n))return;let o=r<0?0:r>255?255:r|0;if(o===0&&!this.mat)return;let s=this.needMat(),i=(n*this.w+e)*2+1;s[i]=a&&s[i]>o?s[i]:o}erase(e,n){if(!this.inside(e,n))return;let r=(n*this.w+e)*4;this.albedo[r]=this.albedo[r+1]=this.albedo[r+2]=this.albedo[r+3]=0,this.aux[r]=this.aux[r+1]=0,this.aux[r+2]=this.aux[r+3]=128,this.mat&&(this.mat[r>>1]=0,this.mat[(r>>1)+1]=0)}clear(){return this.albedo.fill(0),this.aux.fill(0),this.mat&&this.mat.fill(0),this}rect(e,n,r,a,o){e|=0,n|=0,r|=0,a|=0;let s=Math.max(0,e),i=Math.max(0,n),l=Math.min(this.w,e+r),c=Math.min(this.h,n+a);for(let f=i;f<c;f++)for(let u=s;u<l;u++)this.put(u,f,o);return this}hline(e,n,r,a){if(n<e){let o=e;e=n,n=o}for(let o=e|0;o<=(n|0);o++)this.put(o,r,a);return this}vline(e,n,r,a){if(r<n){let o=n;n=r,r=o}for(let o=n|0;o<=(r|0);o++)this.put(e,o,a);return this}line(e,n,r,a,o,s=1){if(!(s>=0&&s<=1024))throw new RangeError(`PixelBuf.line(x0, y0, x1, y1, color, width): width ${s} is not a px width (r.batch.line takes width, color; PixelBuf.line takes color, width)`);if(!Number.isFinite(e+n+r+a))throw new RangeError(`PixelBuf.line: endpoint not a finite number (${e}, ${n}) \u2192 (${r}, ${a})`);if(s>1.5)return this.capsule(e,n,r,a,s/2,s/2,o);e=Math.round(e),n=Math.round(n),r=Math.round(r),a=Math.round(a);let i=Math.abs(r-e),l=-Math.abs(a-n),c=e<r?1:-1,f=n<a?1:-1,u=i+l;for(;this.put(e,n,o),!(e===r&&n===a);){let h=2*u;h>=l&&(u+=l,e+=c),h<=i&&(u+=i,n+=f)}return this}disc(e,n,r,a){return this.ellipse(e,n,r,r,a)}ellipse(e,n,r,a,o){if(r<=0||a<=0)return this;if(!(r<=4096&&a<=4096))throw new RangeError(`PixelBuf.ellipse: radius ${Math.max(r,a)} (a colour passed as a size?)`);let s=Math.max(0,Math.floor(e-r)),i=Math.min(this.w-1,Math.ceil(e+r)),l=Math.max(0,Math.floor(n-a)),c=Math.min(this.h-1,Math.ceil(n+a));for(let f=l;f<=c;f++)for(let u=s;u<=i;u++){let h=(u+.5-e)/r,m=(f+.5-n)/a;h*h+m*m<=1&&this.put(u,f,o)}return this}ellipseRot(e,n,r,a,o,s){if(r<=0||a<=0)return this;let i=Math.cos(o),l=Math.sin(o);if(!(r<=4096&&a<=4096))throw new RangeError(`PixelBuf.ellipseRot: radius ${Math.max(r,a)} (a colour passed as a size?)`);let c=Math.sqrt(r*r*i*i+a*a*l*l),f=Math.sqrt(r*r*l*l+a*a*i*i),u=Math.max(0,Math.floor(n-f)),h=Math.min(this.h-1,Math.ceil(n+f)),m=Math.max(0,Math.floor(e-c)),d=Math.min(this.w-1,Math.ceil(e+c));for(let g=u;g<=h;g++)for(let y=m;y<=d;y++){let M=y+.5-e,E=g+.5-n,x=(M*i+E*l)/r,p=(-M*l+E*i)/a;x*x+p*p<=1&&this.put(y,g,s)}return this}paintRotated(e,n,r,a,o,s){let i=Math.cos(r),l=Math.sin(r),c=Math.abs(a*i)+Math.abs(o*l),f=Math.abs(a*l)+Math.abs(o*i),u=Math.max(0,Math.floor(e-c)),h=Math.min(this.w-1,Math.ceil(e+c)),m=Math.max(0,Math.floor(n-f)),d=Math.min(this.h-1,Math.ceil(n+f));for(let g=m;g<=d;g++)for(let y=u;y<=h;y++){let M=y+.5-e,E=g+.5-n,x=M*i+E*l,p=-M*l+E*i;if(x<-a||x>a||p<-o||p>o)continue;let b=s(x,p,y,g);b>=0&&this.put(y,g,b)}return this}capsule(e,n,r,a,o,s,i){let l=Math.max(o,s);if(!(l<=4096))throw new RangeError(`PixelBuf.capsule: radius ${l} (a colour passed as a size?)`);let c=Math.max(0,Math.floor(Math.min(e,r)-l)),f=Math.min(this.w-1,Math.ceil(Math.max(e,r)+l)),u=Math.max(0,Math.floor(Math.min(n,a)-l)),h=Math.min(this.h-1,Math.ceil(Math.max(n,a)+l)),m=r-e,d=a-n,g=m*m+d*d||1e-6;for(let y=u;y<=h;y++)for(let M=c;M<=f;M++){let E=M+.5-e,x=y+.5-n,p=(E*m+x*d)/g;p=p<0?0:p>1?1:p;let b=E-m*p,w=x-d*p,T=o+(s-o)*p;b*b+w*w<=T*T&&this.put(M,y,i)}return this}poly(e,n){let r=e.length;if(r<3)return this;let a=1/0,o=-1/0;for(let c of e)c[1]<a&&(a=c[1]),c[1]>o&&(o=c[1]);let s=Math.max(0,Math.floor(a)),i=Math.min(this.h-1,Math.ceil(o)),l=[];for(let c=s;c<=i;c++){let f=c+.5;l.length=0;for(let u=0,h=r-1;u<r;h=u++){let m=e[u][1],d=e[h][1];(m<=f&&d>f||d<=f&&m>f)&&l.push(e[u][0]+(f-m)/(d-m)*(e[h][0]-e[u][0]))}l.sort((u,h)=>u-h);for(let u=0;u+1<l.length;u+=2){let h=Math.ceil(l[u]-.5),m=Math.floor(l[u+1]-.5);for(let d=h;d<=m;d++)this.put(d,c,n)}}return this}tri(e,n,r,a,o,s,i){return this.poly([[e,n],[r,a],[o,s]],i)}strip(e,n,r){let a=e.length;for(let o=0;o+1<a;o++){let s=o/(a-1),i=(o+1)/(a-1),l=typeof n=="function"?n(s):n,c=typeof n=="function"?n(i):n,f=typeof r=="function"?r(s,e[o][0],e[o][1]):r;l<=1.5&&c<=1.5?this.line(e[o][0],e[o][1],e[o+1][0],e[o+1][1],f,1):this.capsule(e[o][0],e[o][1],e[o+1][0],e[o+1][1],l/2,c/2,f)}return this}paintRect(e,n,r,a,o){let s=Math.max(0,e|0),i=Math.max(0,n|0),l=Math.min(this.w,e+r|0),c=Math.min(this.h,n+a|0);for(let f=i;f<c;f++)for(let u=s;u<l;u++){let h=o(u,f);h>=0&&this.put(u,f,h)}return this}recolorRect(e,n,r,a,o){let s=Math.max(0,e|0),i=Math.max(0,n|0),l=Math.min(this.w,e+r|0),c=Math.min(this.h,n+a|0),f=this.albedo,u=this.aux,h=this.w;for(let m=i;m<c;m++)for(let d=s;d<l;d++){let g=(m*h+d)*4;if(u[g]===0)continue;let y=o(d,m,f[g]<<16|f[g+1]<<8|f[g+2]);y>=0&&(f[g]=y>>16&255,f[g+1]=y>>8&255,f[g+2]=y&255)}return this}computeNormals(e,n,r,a,o=2,s=10){let i=Math.max(0,e|0),l=Math.max(0,n|0),c=Math.min(this.w,e+r|0),f=Math.min(this.h,n+a|0),u=this.aux,h=this.w,m=this.h;for(let d=l;d<f;d++)for(let g=i;g<c;g++){let y=(d*h+g)*4,M=u[y];if(M===0)continue;let E=0,x=0;for(let b=-o;b<=o;b++)for(let w=-o;w<=o;w++){if(w===0&&b===0)continue;let T=g+w,O=d+b,v=!0;if(T>=0&&O>=0&&T<h&&O<m){let Y=u[(O*h+T)*4];v=Y===0||Y>M+s}if(v){let Y=1/Math.hypot(w,b);E+=w*Y*Y,x+=b*Y*Y}}let p=Math.hypot(E,x);if(p>1e-4){let b=Math.min(1,p/o)/p;u[y+2]=Math.round(E*b*127+128),u[y+3]=Math.round(x*b*127+128)}}return this}blit(e,n,r,a={}){let o=!!a.flipX,s=a.zShift|0,i=e.mat,l=i?this.needMat():this.mat;for(let c=0;c<e.h;c++){let f=c+r;if(!(f<0||f>=this.h))for(let u=0;u<e.w;u++){let h=(o?e.w-1-u:u)+n;if(h<0||h>=this.w)continue;let m=(c*e.w+u)*4,d=e.aux[m];if(d===0)continue;let g=Math.max(1,Math.min(255,d+s)),y=(f*this.w+h)*4,M=this.aux[y];M!==0&&M<g||(this.albedo[y]=e.albedo[m],this.albedo[y+1]=e.albedo[m+1],this.albedo[y+2]=e.albedo[m+2],this.albedo[y+3]=e.albedo[m+3],this.aux[y]=g,this.aux[y+1]=e.aux[m+1],this.aux[y+2]=o?256-e.aux[m+2]:e.aux[m+2],this.aux[y+3]=e.aux[m+3],l&&(l[y>>1]=i?i[m>>1]:0,l[(y>>1)+1]=i?i[(m>>1)+1]:0))}}return this}toLayer(e,n,r=[1,1],a=0,o=0){let s={name:e,z:n,parallax:r,x:a,y:o,width:this.w,height:this.h,albedo:this.albedo,aux:this.aux};return this.mat&&(s.mat=this.mat),s}}});function xu(t,e,n,r,a,o,s,i,l,c){if(r=Math.max(0,r|0),a=Math.max(0,a|0),o=Math.min(e,o|0),s=Math.min(n,s|0),o<=r||s<=a)return 0;let f=Xa-24,u=Xa+24,h=0;for(let m=a;m<s;m++)for(let d=r,g=(m*e+r)*2+1;d<o;d++,g+=2)t[g]<128&&(t[g]=0);for(let m=0;m<2;m++){let d=m===0,g=d?a:r,y=d?s:o,M=Math.max(0,(d?r:a)-i-1),E=Math.min(d?e:n,(d?o:s)+i+1),x=d?r:a,p=d?o:s,b=d?2:2*e;for(let w=g;w<y;w++){let T=-1,O=0;for(let v=M,Y=d?(w*e+M)*2:(M*e+w)*2;v<E;v++,Y+=b){let N=t[Y+1];if(N<128)continue;let R=t[Y],j=N>=f&&N<=u&&R>=l&&R<=c;if(j&&T>=0&&v-T>1&&v-T-1<=i)for(let L=Math.max(T+1,x),V=Y-(v-L)*b;L<v&&L<p;L++,V+=b){let q=t[V];t[V+1]!==wi&&Math.abs(q-R)<=pu&&Math.abs(q-O)<=pu&&(t[V+1]=wi,h++)}j?(T=v,O=R):T=-1}}}return h}function wu(t){let e=Math.min(1,Math.max(0,t))*10,n=Math.min(9,Math.floor(e));return d0[n]+(d0[n+1]-d0[n])*(e-n)}function x0(t,e,n){let r=Ve(n.viewWidth||n.width-2,n.viewHeight||n.height-2),a=n.depth||xn,o=V1(a),s=Ls(a),i=yu(r),l=$1(r),c=Math.ceil((a.playMin-.004)*255),f=Math.floor((a.playMax+.02)*255),u=a.bgStart-.02,h=a.bgStart+.01,m=[a.Z.WALL+.015,a.bgStart],d=ke(t,{width:n.width,height:n.height,attachments:[{filter:t.NEAREST}]}),g=ke(t,{width:n.width,height:n.height,attachments:[{internalFormat:t.RG8,format:t.RG,type:t.UNSIGNED_BYTE,filter:t.NEAREST}]}),y=De(t,Ye,K1(o,i),"sun.dilate"),M=De(t,Ye,Y1(o,i),"sun.mapDilate"),E={},x="high",p={internalFormat:t.RG8,format:t.RG,type:t.UNSIGNED_BYTE,filter:t.NEAREST},b=Math.min(e&&e.maxTextureSize||4096,8192),w=null,T=null,O=0,v=0,Y=0,N=0,R=!1,j=NaN,L=NaN,V=16,q=new Int32Array(V*4),U=0,H=new Int32Array([0,0,-1,-1]),_=an(t,{width:1,height:1,data:new Uint8Array([0,0]),...p}),k={u_gAlbedo:{tex:null,unit:0},u_gAux:{tex:null,unit:1},u_mapOcc:{tex:_,unit:2},u_mapRect:H,u_toLight:new Float32Array(2)},S={u_map:{tex:null,unit:0},u_toLight:k.u_toLight},I={u_gAux:{tex:null,unit:0},u_occ:{tex:g.tex[0],unit:1},u_map:{tex:_,unit:2},u_mapOcc:{tex:_,unit:3},u_mapRect:H,u_camera:new Float32Array(2),u_toLight:k.u_toLight,u_shadow:new Float32Array(4),u_range:new Float32Array(4),u_strength:1,u_clampZ:a.Z.HERO,u_cookie:new Float32Array(4),u_drift:new Float32Array(4),u_cast:new Float32Array(4),u_soak:new Float32Array(2),u_castFar:new Float32Array(3),u_castTop:192,u_form:new Float32Array(2),u_formRun:mu,u_actor:1e4,u_cloud:new Float32Array(4),u_clsScroll:new Int32Array(qe*2),u_clsPar:new Float32Array(qe*2).fill(1),u_clsZ:new Float32Array(qe).fill(-10),u_clsWorld:0,u_clsSky:-1,u_clsCount:1},W=new Float32Array(qe).fill(-10),$=new Float32Array(qe*2).fill(1),B=new Int32Array(qe*2),Z=A=>{let F=A in h0?A:"high";return E[F]||(E[F]=De(t,Ye,Z1(h0[F],F==="low"?1:2,a,i),"sun."+F))};return Z(x),{render(A){let F=A.env||{},D=F.sun||{},K=D.cookie||{},rt=D.cast||Q1;if(t.disable(t.BLEND),t.disable(t.DEPTH_TEST),t.disable(t.SCISSOR_TEST),t.disable(t.CULL_FACE),t.disable(t.STENCIL_TEST),t.colorMask(!0,!0,!0,!0),D.enabled===!1||!A.gAux)return d.bind(),t.clearColor(1,1,1,1),t.clear(t.COLOR_BUFFER_BIT),t.bindFramebuffer(t.FRAMEBUFFER,null),d.tex[0];let Mt=D.dir||em,St=+Mt[0]||0,Nt=+Mt[1]||0,It=Math.hypot(St,Nt);It<1e-6?(St=0,Nt=1):(St/=It,Nt/=It),I.u_toLight[0]=-St,I.u_toLight[1]=-Nt;let At=A.camera;I.u_camera[0]=At?Math.floor(At.x):0,I.u_camera[1]=At?Math.floor(At.y):0;let tt=Qe(D.shadowLength,90*r),zt=D.farFade||m;I.u_shadow[0]=tt,I.u_shadow[1]=Qe(D.bias,.012),I.u_shadow[2]=Qe(D.slack,.75),I.u_shadow[3]=Math.max(0,Qe(D.softness,.5)),I.u_range[0]=Qe(D.maxDist,48*r),I.u_range[1]=Qe(D.casterMin,.24),I.u_range[2]=Math.min(Qe(zt[0],m[0]),u),I.u_range[3]=Math.min(Math.max(Qe(zt[1],m[1]),I.u_range[2]+.001),h),I.u_clampZ=Qe(D.casterClamp,a.Z.HERO),I.u_strength=tt>0?Math.min(1,Math.max(0,Qe(D.shadowStrength,1))):0;let at=rt.enabled!==!1&&!!A.gAlbedo,dt=rt.soak||J1;I.u_cast[0]=at?Math.min(Mu*i,Math.max(0,Qe(rt.dist,160*r))):0,I.u_cast[1]=Math.min(1,Math.max(0,Qe(rt.floor,.2))),I.u_cast[2]=Math.max(0,Qe(rt.spread,.06)),I.u_cast[3]=Math.min(1,Math.max(0,Qe(K.far,0))),I.u_soak[0]=Math.max(0,Qe(dt[0],2.5)),I.u_soak[1]=Math.max(I.u_soak[0],Qe(dt[1],6));let vt=rt.near||tm;I.u_castFar[0]=Math.min(1,Math.max(I.u_cast[1],Qe(rt.floorFar,.55))),I.u_castFar[1]=Math.max(0,Qe(vt[0],40*r)),I.u_castFar[2]=Math.max(I.u_castFar[1],Qe(vt[1],88*r)),I.u_castTop=Math.max(0,Math.min(I.u_cast[0],Qe(rt.topDist,I.u_cast[0]))),I.u_form[0]=Math.max(0,Math.min(I.u_cast[0],Qe(rt.casterDist,48*r))),I.u_form[1]=rt.self===!1?1:0,I.u_formRun=Math.max(0,Qe(rt.casterThrow,typeof rt.casterDist=="number"?0:mu)),I.u_actor=Math.max(0,Qe(rt.actorDist,1e4));let kt=Math.max(4,Qe(K.scale,140*r)),$t=Math.min(.98,Math.max(.02,Qe(K.coverage,.55))),xt=Qe(K.fps,12),Gt=+A.time||0,Q=xt>0?Math.floor(Gt*xt)/xt:Gt,lt=K.wind||nm,ht=Math.hypot(lt[0],lt[1])||1,ct=nr(F,Qe(K.speed,0))*Q/kt;I.u_cookie[0]=1/kt,I.u_cookie[1]=Math.min(1,Math.max(0,Qe(K.contrast,0))),I.u_cookie[2]=.5+(.5-$t)*.55,I.u_cookie[3]=.004+.03*Math.max(0,Qe(K.softness,.5)),I.u_drift[0]=-(lt[0]/ht)*ct,I.u_drift[1]=-(lt[1]/ht)*ct,I.u_drift[2]=lt[1]/ht*ct*.6+11.3,I.u_drift[3]=-(lt[0]/ht)*ct*.45+4.7;let ot=K.kind==="cloud";if(I.u_cloud[0]=ot?1:0,ot){let jt=nr(F,Qe(K.speed,0))*Gt;I.u_cookie[2]=wu($t),I.u_cloud[1]=Math.min(8,Math.max(.25,Qe(K.aspect,1.5))),I.u_cloud[2]=Math.min(8,Math.max(.25,Qe(K.farAspect,3))),I.u_cloud[3]=.03*Math.max(0,Qe(K.softness,.5)),I.u_drift[0]=lt[0]/ht*jt,I.u_drift[1]=lt[1]/ht*jt;let nt=A.cls;nt?(I.u_clsScroll=nt.scroll,I.u_clsPar=nt.par,I.u_clsZ=nt.z,I.u_clsWorld=nt.world,I.u_clsSky=nt.sky,I.u_clsCount=nt.count):(B[0]=I.u_camera[0]-1,B[1]=I.u_camera[1]-1,I.u_clsScroll=B,I.u_clsPar=$,I.u_clsZ=W,I.u_clsWorld=0,I.u_clsSky=-1,I.u_clsCount=1)}let ft=!!w&&!!T;if(ft&&T&&(R||j!==I.u_toLight[0]||L!==I.u_toLight[1]))R=!1,U=0,j=I.u_toLight[0],L=I.u_toLight[1],S.u_map.tex=w,T.bind(),M.use(),M.set(S),je(t);else if(ft&&T&&U>0){S.u_map.tex=w,T.bind(),M.use(),M.set(S),t.enable(t.SCISSOR_TEST);for(let jt=0;jt<U;jt++){let nt=Math.max(0,q[jt*4]-i),Ct=Math.max(0,q[jt*4+1]-i),C=Math.min(O,q[jt*4]+q[jt*4+2]+i),G=Math.min(v,q[jt*4+1]+q[jt*4+3]+i);C<=nt||G<=Ct||(t.scissor(nt,Ct,C-nt,G-Ct),je(t))}t.disable(t.SCISSOR_TEST),U=0}H[0]=I.u_camera[0]-1-Y,H[1]=I.u_camera[1]-1-N,H[2]=ft?O-1:-1,H[3]=ft?v-1:-1;let mt=ft&&T?T.tex[0]:_;I.u_cast[0]>.5&&(k.u_gAlbedo.tex=A.gAlbedo,k.u_gAux.tex=A.gAux,k.u_mapOcc.tex=mt,g.bind(),y.use(),y.set(k),je(t)),I.u_gAux.tex=A.gAux,I.u_map.tex=ft?w:_,I.u_mapOcc.tex=mt,d.bind();let wt=Z(A.quality||x);return wt.use(),wt.set(I),je(t),t.activeTexture(t.TEXTURE3),t.bindTexture(t.TEXTURE_2D,null),t.activeTexture(t.TEXTURE2),t.bindTexture(t.TEXTURE_2D,null),t.activeTexture(t.TEXTURE1),t.bindTexture(t.TEXTURE_2D,null),t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,null),t.bindFramebuffer(t.FRAMEBUFFER,null),d.tex[0]},setCasterMap(A,F=0,D=0,K=0,rt=0){return!A||!(F>0&&D>0)||F>b||D>b||A.length<F*D*2?(w&&t.deleteTexture(w),T&&T.dispose(),w=null,T=null,O=v=0,!1):(xu(A,F,D,0,0,F,D,l,c,f),t.pixelStorei(t.UNPACK_ALIGNMENT,1),!w||!T||F!==O||D!==v?(w&&t.deleteTexture(w),T&&T.dispose(),w=an(t,{width:F,height:D,data:A,...p}),T=ke(t,{width:F,height:D,attachments:[p]}),O=F,v=D):(t.bindTexture(t.TEXTURE_2D,w),t.texSubImage2D(t.TEXTURE_2D,0,0,0,F,D,t.RG,t.UNSIGNED_BYTE,A)),t.pixelStorei(t.UNPACK_ALIGNMENT,4),t.bindTexture(t.TEXTURE_2D,null),t.bindFramebuffer(t.FRAMEBUFFER,null),Y=K|0,N=rt|0,R=!0,!0)},updateCasterMap(A,F,D,K,rt,Mt){if(!w||!T||F!==O||!A||A.length<O*v*2)return!1;if(Math.min(O,(D|0)+(rt|0))<=Math.max(0,D|0)||Math.min(v,(K|0)+(Mt|0))<=Math.max(0,K|0))return!0;let St=Math.max(0,(D|0)-l),Nt=Math.max(0,(K|0)-l),It=Math.min(O,(D|0)+(rt|0)+l),At=Math.min(v,(K|0)+(Mt|0)+l);return xu(A,O,v,St,Nt,It,At,l,c,f),t.bindTexture(t.TEXTURE_2D,w),t.pixelStorei(t.UNPACK_ALIGNMENT,1),t.pixelStorei(t.UNPACK_ROW_LENGTH,O),t.pixelStorei(t.UNPACK_SKIP_PIXELS,St),t.pixelStorei(t.UNPACK_SKIP_ROWS,Nt),t.texSubImage2D(t.TEXTURE_2D,0,St,Nt,It-St,At-Nt,t.RG,t.UNSIGNED_BYTE,A),t.pixelStorei(t.UNPACK_ROW_LENGTH,0),t.pixelStorei(t.UNPACK_SKIP_PIXELS,0),t.pixelStorei(t.UNPACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_ALIGNMENT,4),t.bindTexture(t.TEXTURE_2D,null),U>=V?R=!0:(q[U*4]=St,q[U*4+1]=Nt,q[U*4+2]=It-St,q[U*4+3]=At-Nt,U++),!0},objZByte:s,get hasCasterMap(){return!!w},setQuality(A){x=A in h0?A:"high",Z(x)},get occluderTexture(){return g.tex[0]},dispose(){d.dispose(),g.dispose(),w&&t.deleteTexture(w),T&&T.dispose(),t.deleteTexture(_),t.deleteProgram(y.program),t.deleteProgram(M.program);for(let A in E)t.deleteProgram(E[A].program)}}}var h0,yu,Mu,Mi,mu,Ls,q1,fa,G1,p0,wi,pu,$1,W1,d0,m0,H1,V1,Y1,K1,Z1,Q1,J1,tm,em,nm,Qe,y0=Je(()=>{Yn();fn();Nr();fe();qa();Pa();Kr();h0={high:16,med:12,low:8},yu=t=>Math.min(16,Math.max(4,Math.round(8*t))),Mu=24,Mi=16,mu=1,Ls=t=>Math.round(t.Z.SURFACE*255)+1,q1=Ls(xn),fa=t=>Number.isInteger(t)?t.toFixed(1):String(t),G1=(Xa-24)/255,p0=(Xa+24)/255,wi=64,pu=8,$1=t=>Math.min(48,Math.max(6,Math.round(24*t)));W1=(Xa+u0)/2/255,d0=[.95,.688,.627,.579,.537,.497,.458,.416,.369,.308,.06];m0=t=>`(${t} > ${fa((wi-24)/255)} && ${t} < ${fa((wi+24)/255)})`,H1=`
float parallaxOf(float z) { return PARALLAX_OF(z); }`,V1=t=>`z >= ${fa(t.playMin-.004)} && z <= ${fa(t.playMax+.02)}`,Y1=(t,e)=>`#version 300 es
precision highp float; precision highp int; precision highp sampler2D;
uniform sampler2D u_map;     // world px: r = z byte, g = occluder opacity (${wi} / 255: a slot)
uniform vec2 u_toLight;
out vec4 o_color;
// x = what casts at q (a solid's opacity; a slot as a form caster), y = what is there (a solid's opacity, the slot mark, 0)
vec2 castAt(ivec2 q) {
  vec2 t = texelFetch(u_map, q, 0).rg;
  float z = t.r;
  if (t.g >= 0.5) { float a = (${t}) ? t.g : 0.0; return vec2(a, a); }
  return ${m0("t.g")} ? vec2(${fa(Xa/255)}, t.g) : vec2(0.0);
}
void main() {
  ivec2 ip = ivec2(gl_FragCoord.xy), hi = textureSize(u_map, 0) - 1;
  vec2 own = castAt(ip);
  float m = own.x;
  for (int j = 1; j < ${e}; j++) {
    if (m > ${fa(p0)}) break;
    m = max(m, castAt(clamp(ip + ivec2(floor(u_toLight * float(j) + 0.5)), ivec2(0), hi)).x);
  }
  o_color = vec4(m, own.y, 0.0, 1.0);
}`,K1=(t,e)=>`#version 300 es
precision highp float; precision highp int; precision highp sampler2D;
uniform sampler2D u_gAlbedo;  // a = occluder opacity
uniform sampler2D u_gAux;     // r = z byte
uniform sampler2D u_mapOcc;   // world px: g = the scene's own solid
uniform ivec4 u_mapRect;      // xy: map texel = buffer px + xy, zw = map size - 1 (z < 0: no caster map)
uniform vec2 u_toLight;
out vec4 o_color;
float solidAt(ivec2 q, ivec2 hi) {
  if (u_mapRect.z >= 0) { if (q.x < 0 || q.y < 0 || q.x > hi.x || q.y > hi.y) return 0.0; }
  else q = clamp(q, ivec2(0), hi);
  float z = texelFetch(u_gAux, q, 0).r, a = texelFetch(u_gAlbedo, q, 0).a;
  if (!(${t} && a >= 0.5)) return 0.0;
  if (u_mapRect.z >= 0 && texelFetch(u_mapOcc, clamp(q + u_mapRect.xy, ivec2(0), u_mapRect.zw), 0).g > 0.5) return 0.0;
  return a;
}
void main() {
  ivec2 ip = ivec2(gl_FragCoord.xy), hi = textureSize(u_gAux, 0) - 1;
  float own = solidAt(ip, hi), m = own;
  for (int j = 1; j < ${e}; j++) {
    if (m > ${fa(p0)}) break;
    m = max(m, solidAt(ip + ivec2(floor(u_toLight * float(j) + 0.5)), hi));
  }
  o_color = vec4(m, own, 0.0, 1.0);
}`,Z1=(t,e,n,r)=>`#version 300 es
precision highp float; precision highp int; precision highp sampler2D;
#define STEPS ${t}
#define NEAR ${t>=12?8:4}
uniform sampler2D u_gAux;     // r = z byte, g = emissive, ba = normal
uniform sampler2D u_occ;      // the FRAME's play-plane solids, dilated (r = within ${r} px toward the light, g = here)
uniform sampler2D u_map;      // WORLD px, the scene's play layer: r = z byte, g = occluder opacity
uniform sampler2D u_mapOcc;   // WORLD px, the scene's solids dilated like u_occ (g under 0.5: 0, or the mark of a slot in a form caster)
uniform ivec4 u_mapRect;      // xy: map texel = buffer px + xy, zw = map size - 1 (z < 0: no caster map)
uniform vec2  u_camera;       // integer world px of buffer pixel (1,1)
uniform vec2  u_toLight;      // unit vector receiver -> light (screen space, y down)
uniform vec4  u_shadow;       // x shadowLength, y bias, z slack, w softness
uniform vec4  u_range;        // x maxDist, y casterMin, z fadeZ0, w fadeZ1
uniform float u_strength;     // shadow strength
uniform float u_clampZ;       // casters nearer than this cast as if they were at this depth
uniform vec4  u_cookie;       // x 1/scale, y contrast, z threshold, w edge softness
uniform vec4  u_drift;        // xy = drift of octave A, zw = drift of octave B (noise units)
uniform vec4  u_cast;         // x march px (0 = off), y floor, z spread (tan), w cookie strength on far layers
uniform vec2  u_soak;         // px of own body above a solid receiver: x = still lit, y = still half tone
uniform vec3  u_castFar;      // x umbra floor far from the caster, y / z = caster distances (px) of the two steps toward it
uniform float u_castTop;      // px marched from the lit top of a slab (<= u_cast.x)
uniform vec2  u_form;         // x = px a form caster (occ OCC_CAST) throws its shadow, y = 1: every solid is one (cast.self false)
uniform float u_formRun;      // px of shadow a form caster throws per px of its own body along the light (0 = no such limit)
uniform float u_actor;        // px a mover (a frame px that is not the play layer's own) throws its shadow (1e4 = no cap)
uniform vec4  u_cloud;        // x = 1: the cookie is CLOUD SHADOW, y = aspect on the play plane, z = on the planes behind, w = half-tone band (noise units)
out vec4 o_color;

${H1}
${dr}
uniform ivec2 u_clsScroll[MAX_CLS];   // per scroll class: layer px = buffer px + scroll
uniform vec2  u_clsPar[MAX_CLS];      // per scroll class: parallax
// a solid of the masks that keeps its own light (the OCC_CAST band of occluder opacity, or every solid)
bool isForm(float v) { return v > 0.5 && (u_form.y > 0.5 || (v > ${fa(G1)} && v < ${fa(p0)})); }
// the BODY of a form caster: its solid px, and the marks painted on it (the mask's slots: no solids, yet part of it)
bool isBody(float v) { return isForm(v) || ${m0("v")}; }

uint hashu(ivec2 p) {
  uint h = (uint(p.x) * 0x27d4eb2du) ^ (uint(p.y) * 0x165667b1u);
  h ^= h >> 15; h *= 0x2c1b3c6du; h ^= h >> 12; h *= 0x297a2d39u; h ^= h >> 15;
  return h;
}
float h21(ivec2 p) { return float(hashu(p) >> 8) * (1.0 / 16777216.0); }
float vnoise(vec2 p) {
  ivec2 i = ivec2(floor(p)); vec2 u = fract(p); u = u * u * (3.0 - 2.0 * u);
  return mix(mix(h21(i), h21(i + ivec2(1, 0)), u.x), mix(h21(i + ivec2(0, 1)), h21(i + ivec2(1, 1)), u.x), u.y);
}
float cellF1(vec2 p) {            // distance to the nearest feature point, in cell units
  ivec2 i = ivec2(floor(p)); vec2 u = fract(p); float d = 8.0;
  for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) {
    ivec2 c = i + ivec2(x, y);
    vec2 o = vec2(float(x), float(y)) + vec2(h21(c), h21(c + ivec2(7919, 104729))) - u;
    d = min(d, dot(o, o));
  }
  return sqrt(d);
}

float cookie(vec2 cp) {
  vec2 q = cp * u_cookie.x;
  // domain warp \u2192 irregular patches; cell flecks break their rims into leaf-gap dapples
  vec2 wv = vec2(vnoise(q * 1.9 + u_drift.zw + 13.1), vnoise(q * 1.9 - u_drift.zw + 71.9)) - 0.5;
  float n = 0.58 * vnoise(q + wv * 0.9 + u_drift.xy) + 0.28 * vnoise(q * 2.3 - wv * 0.7 + u_drift.zw)
          + 0.14 * vnoise(q * 5.3 + u_drift.xy * 2.1);
  float cell = cellF1(q * 6.5 + wv * 2.5 + u_drift.zw * 2.3);
  float m = n + (0.38 - cell) * 0.20;
  float c = smoothstep(u_cookie.z - u_cookie.w, u_cookie.z + u_cookie.w, m);
  return 1.0 - u_cookie.y * (1.0 - c);
}

// CLOUD SHADOW at the layer position lp of a px (see the header): large masses in two flat levels, translated by
// whole px. behind: a plane behind the play plane shows the field at its own scale and speed (\xD7 its parallax).
float cloudCookie(vec2 lp, vec2 par, bool behind, int c) {
  float pk = behind ? clamp(par.x, 0.2, 1.0) : 1.0;
  vec2 p = lp - floor(u_drift.xy * pk);
  vec2 q = vec2(p.x, p.y * (behind ? u_cloud.z : u_cloud.y)) * (u_cookie.x / pk) + float(c) * vec2(7.31, 3.17);
  float n = 0.60 * vnoise(q) + 0.27 * vnoise(q * 2.07 + 17.3) + 0.13 * vnoise(q * 4.3 + 41.7);
  float lv = n >= u_cookie.z + u_cloud.w ? 1.0 : n >= u_cookie.z - u_cloud.w ? 0.5 : 0.0;
  return 1.0 - u_cookie.y * (1.0 - lv);
}

// One caster of the depth-offset shadow: depth zo at t px toward the light \u2192 0..1 (far-end ramp included).
float occl(float zo, float z, float t, bool solid) {
  float gap = z - max(zo, u_clampZ);                       // front decoration casts like an actor would
  if (zo < u_range.y || gap <= u_shadow.y) return 0.0;     // framing fg / empty / not nearer
  // dressing that sits ON a slab (tufts, lips at FRONT depth) shades the slab's hidden top, not its face
  if (solid && zo < u_clampZ - 0.002) return 0.0;
  float reach = gap * u_shadow.x;                          // this occluder's shadow length
  // far-end ramp: at least 4 px wide when soft, so the half-tone band below is \u2265 2 px
  float w = u_shadow.w > 0.0 ? max(4.0, u_shadow.w * (2.0 + 0.6 * reach)) : 1.0e-3;
  return clamp((reach + u_shadow.z - t) / w, 0.0, 1.0);
}

// Depth-offset shadow, 0 = lit \u2026 1 = shadowed, resolved to {0, 0.5, 1} (no dither).
float shadowTerm(ivec2 ip, float z, ivec2 size, bool solid) {
  float len = u_shadow.x;
  float maxT = min((z - u_range.y) * len + u_shadow.z, u_range.x);
  if (maxT < 1.0) return 0.0;
  bool hasMap = u_mapRect.z >= 0;
  float sh = 0.0;
  for (int i = 0; i < STEPS; i++) {
    // every pixel of the first NEAR px, then spreading out to maxT
    float k = float(i - NEAR + 1) / float(STEPS - NEAR);
    float t = i < NEAR ? float(i + 1) : float(NEAR) + (maxT - float(NEAR)) * k * sqrt(k);
    if (t > maxT) break;
    ivec2 q = ip + ivec2(floor(u_toLight * t + 0.5));
    if (hasMap) {
      // the scene's own casters, at the tap's world position (the same at every camera) \u2026
      float zm = texelFetch(u_map, clamp(q + u_mapRect.xy, ivec2(0), u_mapRect.zw), 0).r;
      sh = max(sh, occl(zm, z, t, solid));
      // \u2026 and whatever the frame drew there (actors, moving props); nothing outside the buffer. A px that is not the
      // play layer's own is a MOVER: it shades no farther than u_actor px
      if (q.x >= 0 && q.y >= 0 && q.x < size.x && q.y < size.y) {
        float zf = texelFetch(u_gAux, q, 0).r;
        if (t <= u_actor || abs(zf - zm) < 0.002) sh = max(sh, occl(zf, z, t, solid));
      }
    } else sh = max(sh, occl(texelFetch(u_gAux, clamp(q, ivec2(0), size - 1), 0).r, z, t, solid));   // z byte / 255 = z; 0 = empty
  }
  return sh < 0.25 ? 0.0 : sh < 0.75 ? 0.5 : 1.0;
}

// Play-plane solids at buffer px q: x = any solid within ${r} px toward the light, y = solid here. The scene's
// own from the world mask (exists outside the view too), the frame's from u_occ (inside the buffer only).
vec2 occAt(ivec2 q, ivec2 hi) {
  if (u_mapRect.z < 0) return texelFetch(u_occ, clamp(q, ivec2(0), hi), 0).rg;
  vec2 o = texelFetch(u_mapOcc, clamp(q + u_mapRect.xy, ivec2(0), u_mapRect.zw), 0).rg;
  if (q.x >= 0 && q.y >= 0 && q.x <= hi.x && q.y <= hi.y) o = max(o, texelFetch(u_occ, q, 0).rg);
  return o;
}
// The same for a CASTER d px from its receiver: with a caster map the frame's own solids (u_occ: the movers) count
// only within u_actor px.
float casterAt(ivec2 q, ivec2 hi, float d) {
  if (u_mapRect.z < 0) return texelFetch(u_occ, clamp(q, ivec2(0), hi), 0).r;
  float o = texelFetch(u_mapOcc, clamp(q + u_mapRect.xy, ivec2(0), u_mapRect.zw), 0).r;
  if (d <= u_actor && q.x >= 0 && q.y >= 0 && q.x <= hi.x && q.y <= hi.y) o = max(o, texelFetch(u_occ, q, 0).r);
  return o;
}

// The exact px from a march sample to the caster its dilated value saw (0 \u2026 ${r-1}; a solid, or a slot of a form
// caster): the march steps ${r} px at a time, so without it the distance to a caster would depend on where in a
// stride the receiver sits.
float aheadTo(ivec2 q, ivec2 hi) {
  for (int j = 0; j < ${r}; j++) { float v = occAt(q + ivec2(floor(u_toLight * float(j) + 0.5)), hi).y; if (v > 0.5 || ${m0("v")}) return float(j); }
  return float(${r-1});
}

// Does the FORM CASTER a march sample saw at q (dilated: its face is aheadTo px on) shade a receiver t px from q?
// Only within u_form.x px of its face, and (unless it is a cover) only as far as its own body runs along the light \xD7
// u_formRun: the body must go on for (distance / u_formRun) px behind that face, or, where the face is the body's
// foot, straight above it. Looked at px by px up to ${Mi} px, in ${Mi} even
// steps past that (a slot narrower than a step does not end a long body).
bool formHit(ivec2 q, ivec2 hi, float t) {
  float a = aheadTo(q, hi), d = t + a;
  if (d > u_form.x) return false;
  if (u_formRun <= 0.0 || u_form.y > 0.5) return true;
  if (occAt(q + ivec2(floor(u_toLight * a + 0.5)), hi).y > ${fa(W1)}) return true;   // a cover: the plain sweep
  float need = d / u_formRun;
  if (need <= 1.0) return true;
  float st = max(1.0, ceil(need / ${fa(Mi)}));
  bool along = true;
  for (int j = 1; j <= ${Mi}; j++) {
    float r = float(j) * st;
    if (r >= need) break;
    if (!isBody(occAt(q + ivec2(floor(u_toLight * (a + r) + 0.5)), hi).y)) { along = false; break; }
  }
  if (along) return true;
  // AN UPRIGHT. The ray came in at the body's FOOT (no body 2 px under the face): what stands for the caster's height
  // is the body straight above the foot, whatever the light's side angle. A pole 2 px thick under a side key has
  // 2 px of body along the light and its whole height above its foot.
  ivec2 face = q + ivec2(floor(u_toLight * a + 0.5));
  if (isBody(occAt(face + ivec2(0, 1), hi).y) && isBody(occAt(face + ivec2(0, 2), hi).y)) return false;
  for (int j = 1; j <= ${Mi}; j++) {
    float r = float(j) * st;
    if (r >= need) break;
    if (!isBody(occAt(face - ivec2(0, int(r)), hi).y)) return false;
  }
  return true;
}

// Play-plane cast shadow \u2192 sun visibility in {floor, half tone, 1}. here = the solid under this px (its opacity; 0 =
// none; the slot mark on a px painted over a form caster): on a FORM CASTER \u2014 its own face, a mark on it, or an
// actor standing in front of it \u2014 the march first leaves that body.
float castTerm(ivec2 ip, ivec2 size, bool solid, float here) {
  ivec2 hi = size - 1;
  float fl = u_cast.y, half_ = 0.5 * (1.0 + fl);
  float lvl = 1.0, start = 1.0, spread = u_cast.z, reach = u_cast.x, base = 0.0;
  bool form = isBody(here);
  if (form) {
    if (solid) spread = 0.0;                               // (its own face: one ray, like a slab's)
  } else if (solid) {
    // the face of a slab: how much of its own body lies between this pixel and the light?
    float run = float(${Math.max(r,8)} + 1);                 // (soak is whole px at any frame size: at least 8 px looked at)
    for (int k = 1; k <= ${Math.max(r,8)}; k++) {
      if (occAt(ip + ivec2(floor(u_toLight * float(k) + 0.5)), hi).y < 0.5) { run = float(k); break; }
    }
    if (run > u_soak.y + 0.5) return fl;
    lvl = run <= u_soak.x + 0.5 ? 1.0 : half_;
    start = run; spread = 0.0;
    if (lvl > 0.99) reach = min(reach, u_castTop);
  }
  vec2 p0 = vec2(ip) + 0.5, perp = vec2(-u_toLight.y, u_toLight.x);
  float ta = 1.0e4, tb = 1.0e4;                            // px to the first caster on each ray
  bool own = form;                                         // still inside the form caster this px belongs to
  for (int i = 0; i < ${Mu}; i++) {
    float t = start + float(i * ${r});
    vec2 c = p0 + u_toLight * t;
    if (own) {
      if (isBody(occAt(ivec2(floor(c)), hi).y)) continue;  // its own body (a mark painted on it too): not its shadow
      own = false; base = t - 1.0;                         // left it here: the cast distance counts from this point
      // \u2026 at the exact px, not the sample: a form caster's reach is a hard length, and measured from a sample it
      // would end one stride sooner or later from column to column (a comb along the shadow's far end)
      for (int k = 1; k < ${r}; k++) {
        float tk = t - float(k);
        if (tk < start || isBody(occAt(ivec2(floor(p0 + u_toLight * tk)), hi).y)) break;
        base = tk - 1.0;
      }
    }
    if (t - base > reach) break;
    // the fan's half width at this distance (the caster a sample sees lies up to a stride on: half a stride is
    // added). While it is under half a px at the sample itself the two rays are ONE: a penumbra narrower than a px
    // cannot be drawn, and two rays a fraction of a px apart land in different px on every second column, which
    // rings a short shadow with a flat half-tone px. So a shadow is crisp near its caster and soft from where the
    // band is a whole px wide (0.5 / spread px from the receiver: 8 px at the default spread)
    bool fan = spread * (t - base) >= 0.5;
    vec2 lat = fan ? perp * (spread * (t - base + float(${r/2}))) : vec2(0.0);
    // (a form caster shades no farther than u_form.x px and than its own body allows, a mover no farther than
    // u_actor px: all counted from the RECEIVER, t, not from where the ray left the receiver's own body, or one thin
    // caster above a tall form caster would shade the whole column of it; past that the ray goes on to the next caster)
    if (ta > 9.0e3) { ivec2 q = ivec2(floor(c + lat)); float o = casterAt(q, hi, t); if (o > 0.5 && (!isForm(o) || formHit(q, hi, t))) ta = t; }
${e>1?`    if (!fan) tb = ta;
    else {
      if (tb > 9.0e3) { ivec2 q = ivec2(floor(c - lat)); float o = casterAt(q, hi, t); if (o > 0.5 && (!isForm(o) || formHit(q, hi, t))) tb = t; }
      // a form caster thinner than the fan stands BETWEEN the two rays (a pole, a rail): a ray down the middle finds
      // it, within the reach of a form caster only. One ray of three: its shadow goes on as a half tone, in one piece
      if (min(ta, tb) > 9.0e3 && t <= u_form.x + float(${r})) { ivec2 q = ivec2(floor(c)); float o = casterAt(q, hi, t); if (isForm(o) && formHit(q, hi, t)) ta = t; }
    }
    if (max(ta, tb) < 9.0e3) break;`:`    tb = ta;
    if (ta < 9.0e3) break;`}
  }
  float blk = (ta < 9.0e3 ? 1.0 : 0.0) + (tb < 9.0e3 ? 1.0 : 0.0);
  if (blk < 0.5) return lvl;
  // The umbra lightens with the distance to its caster, in flat steps: black-ish right under a
  // ledge, softer a storey below it \u2014 skylight wraps round what is far above. cast.floorFar = cast.floor: one floor.
  float th = (blk > 1.5 ? max(ta, tb) : min(ta, tb)) - (form ? base : start);
  float fd = th < u_castFar.y ? fl : th < u_castFar.z ? 0.5 * (fl + u_castFar.x) : u_castFar.x;
  return min(lvl, blk > 1.5 ? fd : 0.5 * (1.0 + fd));
}

void main() {
  ivec2 ip = ivec2(gl_FragCoord.xy);
  ivec2 size = textureSize(u_gAux, 0);
  float z = texelFetch(u_gAux, ip, 0).r;
  if (z < 0.002 || z > 0.985) { o_color = vec4(1.0); return; }    // empty or sky: fully lit

  float far = smoothstep(u_range.z, u_range.w, z);                  // 0 play plane \u2026 1 background layers
  float strength = u_strength * (1.0 - far);
  bool castOn = u_cast.x > 0.5 && z >= u_range.y && z <= ${fa(n.Z.WALL+.04)};      // wall relief included
  // a slab's own face: a solid the frame drew, or the scene's solid when this pixel IS the scene's pixel (an actor
  // standing in front of a solid is a free receiver)
  bool solid = castOn && texelFetch(u_occ, ip, 0).g > 0.5;
  if (castOn && !solid && u_mapRect.z >= 0) {
    ivec2 rq = clamp(ip + u_mapRect.xy, ivec2(0), u_mapRect.zw);
    float rz = texelFetch(u_map, rq, 0).r;
    // (an object-owned solid is stamped with its own z byte: whatever the frame drew there is that object's face)
    solid = texelFetch(u_mapOcc, rq, 0).g > 0.5 && (abs(rz - z) < 0.003 || abs(rz * 255.0 - ${fa(Ls(n))}) < 0.5);
  }
  float sh = strength > 0.001 ? shadowTerm(ip, z, size, solid) * strength : 0.0;
  float lit = 1.0 - sh;
  if (castOn) lit = min(lit, castTerm(ip, size, solid, occAt(ip, size - 1).y));

  // cookie in the pixel's own layer space, displaced along the light by depth; off on the far layers
  float ckAmt = mix(1.0, u_cast.w, far);
  float ck = 1.0;
  if (u_cookie.y * ckAmt > 0.001) {
    if (u_cloud.x > 0.5) {
      // cloud shadow: at the px's own layer position (the layer's integer scroll), so it is rigid on every plane
      int c = scrollClass(floor(z * 255.0 + 0.5));
      ck = mix(1.0, cloudCookie(vec2(ip + u_clsScroll[c]), u_clsPar[c], z > Z_BEHIND, c), ckAmt);
    } else {
      vec2 lp = (gl_FragCoord.xy - 1.5) + floor(u_camera * parallaxOf(z));
      vec2 cp = lp + u_toLight * (z - ${fa(n.Z.SURFACE)}) * u_shadow.x;
      ck = mix(1.0, cookie(cp), ckAmt);
    }
  }
  o_color = vec4(lit * ck, lit, ck, 1.0);
}`;Q1=Object.freeze({}),J1=[2.5,6],tm=[40,88],em=[.35,.94],nm=[1,.25],Qe=(t,e)=>typeof t=="number"&&Number.isFinite(t)?t:e});function gu(t){return`#version 300 es
precision highp float;
precision highp int;
precision highp sampler2D;
precision highp usampler2D;
const float DMAX = ${63.75.toFixed(2)};
const float TAU = 6.283185307179586;
${t?`
vec3 enc(vec3 v) { return v; }
vec3 dec(vec3 v) { return v; }
vec3 encOut(vec3 v) { return v; }
vec3 decOut(vec3 v) { return v; }
float encTaps(float n) { return n; }
const float ALPHA_MIN = 0.003;
`:`
vec3 enc(vec3 v) { return sqrt(clamp(v * (1.0 / ${64 .toFixed(1)}), 0.0, 1.0)); }
vec3 dec(vec3 v) { return v * v * ${64 .toFixed(1)}; }
vec3 encOut(vec3 v) { return sqrt(clamp(v * (1.0 / ${16 .toFixed(1)}), 0.0, 1.0)); }
vec3 decOut(vec3 v) { return v * v * ${16 .toFixed(1)}; }
float encTaps(float n) { return n / 255.0; }
const float ALPHA_MIN = 0.006;
`}
float luma(vec3 c) { return dot(c, vec3(0.2126, 0.7152, 0.0722)); }
`}var bu,_u,vu,ku,Au,Tu,Su,Eu,zu,Fu,M0,Lu,Ru,Iu,To,Ou,Nu,Du=Je(()=>{bu=`
uniform sampler2D u_skyMap;
uniform vec4 u_skyCol;        // rgb = env.gi.sky x scale (linear radiance); a > 0.5: the map is in use
uniform ivec2 u_skyOff;       // buffer px -> map texel
// add the baked sky light to a pixel's fluence Fo and to its first moment M (luminance-weighted direction)
void addSky(inout vec3 Fo, inout vec2 M) {
  if (u_skyCol.a < 0.5) return;
  ivec2 q = clamp(ivec2(gl_FragCoord.xy) + u_skyOff, ivec2(0), textureSize(u_skyMap, 0) - 1);
  vec4 sm = texelFetch(u_skyMap, q, 0);
  vec3 S = u_skyCol.rgb * (sm.r * sm.r);
  Fo += S;
  M += (sm.gb * 255.0 - 128.0) * (luma(S) / 127.0);
}
`,_u=`
uniform sampler2D u_scene;     // rgb = linear emitted radiance, a = occluder opacity (< 0: emit-only background emitter)
uniform sampler2D u_albedo;    // gAlbedo (sRGB) for the bounce, or a 1x1 grey
uniform sampler2D u_prev;      // last frame's output fluence (buffer size)
uniform ivec2 u_size;          // scene size (buffer + 2 \xB7 guard)
uniform ivec2 u_prevShift;     // integer camera delta since last frame - guard
uniform ivec2 u_prevSize;      // size of u_prev
uniform ivec2 u_albOff;        // scene px -> u_albedo texel
uniform float u_bounce;        // env.gi.bounce (1 = physically plausible), 0 = off
uniform float u_sceneScale;
uniform float u_emitMin;       // emission below this (max channel) is ignored
uniform float u_opq;           // 1 / radiance at which an emitter pixel becomes opaque
uniform float u_edgeFade;      // 1 / width (px) of the band along the scene edge in which emission fades in (0 = off)
layout(location = 0) out vec4 o_surf;
layout(location = 1) out vec4 o_vol;

// premultiplied emission + emission opacity of one non-solid pixel; z = 1 when it is an
// emit-only (background) emitter
// Emission fades in over the outermost px of the scene (the far side of the guard band): an emitter that scrolls
// into the scene then raises the far light over several frames of camera travel instead of in one.
float edgeGain(ivec2 q) {
  if (u_edgeFade <= 0.0) return 1.0;
  vec2 d = min(vec2(q) + 0.5, vec2(u_size - q) - 0.5);
  return clamp(min(d.x, d.y) * u_edgeFade, 0.0, 1.0);
}

vec4 medium(vec4 s, ivec2 q, out float bg) {
  vec3 e = max(s.rgb, 0.0) * (u_sceneScale * edgeGain(q));
  float l = max(e.r, max(e.g, e.b));
  float a = l < u_emitMin ? 0.0 : clamp(l * u_opq, 0.0, 1.0);
#ifdef COV
  // half-resolution scene (HALF_DOWN): rgb = the radiance of the emitting part of the 2x2 block, |a| = 0.05 +
  // 0.4 x the share of the block it covers, sign = emit-only. Opacity x coverage is the block's mean medium.
  a *= clamp((abs(s.a) - 0.05) * 2.5, 0.0, 1.0);
  a = 1.0 - (1.0 - a) * (1.0 - a);          // a ray crosses 2 px of it per cell
  bg = s.a < -0.01 ? a : 0.0;
#else
  bg = s.a < -0.25 ? a : 0.0;
#endif
  return vec4(e * a, a);
}

void main() {
  ivec2 p = ivec2(gl_FragCoord.xy);
  vec4 c = texelFetch(u_scene, p, 0);
  if (c.a >= 0.5) {
    vec3 e = max(c.rgb, 0.0) * (u_sceneScale * edgeGain(p));
    if (u_bounce > 0.0) {
      ivec2 q = p + u_prevShift;
      if (q.x >= 0 && q.y >= 0 && q.x < u_prevSize.x && q.y < u_prevSize.y) {
        vec3 alb = texelFetch(u_albedo, clamp(p + u_albOff, ivec2(0), textureSize(u_albedo, 0) - 1), 0).rgb;
        alb = alb * alb * (0.305 + 0.695 * alb);          // cheap sRGB \u2192 linear
        // Flatland Lambert: radiance = albedo \xB7 irradiance / 2, irradiance = 2 \xB7 (fluence that
        // arrives from the open side). The fluence next to a wall already contains the wall's
        // own radiance in half of its directions; solving that out gives the factor below and
        // keeps the feedback loop stable for any albedo \u2264 1.
        vec3 k = alb * u_bounce;
        e += 2.0 * k / (1.0 + k) * max(decOut(texelFetch(u_prev, q, 0).rgb) - 0.5 * e, 0.0);
      }
    }
    o_surf = vec4(enc(e), 1.0);
    o_vol = vec4(0.0);
    return;
  }
  // free pixel: normalised 3x3 binomial of the medium (solid neighbours neither give nor take)
  float bg;
  vec4 acc = medium(c, p, bg) * 4.0;
  float nb = bg * 4.0;           // emit-only share of the opacity
  float n = 4.0;
  for (int j = -1; j <= 1; j++) {
    for (int i = -1; i <= 1; i++) {
      if (i == 0 && j == 0) continue;
      float w = (i == 0 || j == 0) ? 2.0 : 1.0;
      ivec2 q = p + ivec2(i, j);
      if (q.x < 0 || q.y < 0 || q.x >= u_size.x || q.y >= u_size.y) { n += w; continue; }
      vec4 s = texelFetch(u_scene, q, 0);
      if (s.a < 0.5) { acc += w * medium(s, q, bg); nb += w * bg; n += w; }
    }
  }
  acc /= n;
  o_surf = vec4(0.0);
  // a pixel whose medium is purely emit-only is stored with a negative opacity
  o_vol = vec4(enc(acc.rgb), nb >= acc.a * n * 0.999 ? -acc.a : acc.a);
}
`,vu=`
uniform sampler2D u_vol;
uniform sampler2D u_surf;
uniform ivec2 u_size;
out vec4 o_vol;
void main() {
  ivec2 p = ivec2(gl_FragCoord.xy);
  if (texelFetch(u_surf, p, 0).a >= 0.5) { o_vol = vec4(0.0); return; }
  vec4 c = texelFetch(u_vol, p, 0);
  vec4 acc = vec4(dec(c.rgb), abs(c.a)) * 4.0;
  float ab = max(c.a, 0.0) * 4.0;      // absorbing share (a < 0 = emit-only)
  float n = 4.0;
  for (int j = -1; j <= 1; j++) {
    for (int i = -1; i <= 1; i++) {
      if (i == 0 && j == 0) continue;
      float w = (i == 0 || j == 0) ? 2.0 : 1.0;
      ivec2 q = p + ivec2(i, j) * 2;
      if (q.x < 0 || q.y < 0 || q.x >= u_size.x || q.y >= u_size.y) { n += w; continue; }
      if (texelFetch(u_surf, p + ivec2(i, j), 0).a >= 0.5) continue;
      if (texelFetch(u_surf, q, 0).a >= 0.5) continue;
      vec4 s = texelFetch(u_vol, q, 0);
      acc += w * vec4(dec(s.rgb), abs(s.a));
      ab += w * max(s.a, 0.0);
      n += w;
    }
  }
  acc /= n;
  o_vol = vec4(enc(acc.rgb), ab > 0.0 ? acc.a : -acc.a);
}
`,ku=`
uniform sampler2D u_surf;
uniform sampler2D u_vol;
out uvec4 o_seed;
void main() {
  ivec2 p = ivec2(gl_FragCoord.xy);
  bool solid = texelFetch(u_surf, p, 0).a >= 0.5;
  bool emit = abs(texelFetch(u_vol, p, 0).a) > ALPHA_MIN;
  o_seed = uvec4(solid ? 0x80u : 0u, 0u, emit ? 64u : 0u, 64u);
}
`,Au=`
uniform sampler2D u_scene;
uniform ivec2 u_size;      // full buffer size
uniform ivec2 u_par;       // world parity of the buffer origin (keeps the coarse grid world-fixed)
uniform ivec2 u_guard;     // buffer px -> scene texel
out uvec4 o_seed;
void main() {
  ivec2 b = ivec2(gl_FragCoord.xy) * 2 - u_par;
  float a = 0.0;
  for (int j = 0; j < 2; j++) {
    for (int i = 0; i < 2; i++) {
      ivec2 q = b + ivec2(i, j);
      if (q.x < 0 || q.y < 0 || q.x >= u_size.x || q.y >= u_size.y) continue;
      a = max(a, texelFetch(u_scene, q + u_guard, 0).a);
    }
  }
  o_seed = uvec4(a >= 0.5 ? 0x80u : 0u, 0u, 0u, 0u);
}
`,Tu=`
uniform sampler2D u_scene;
uniform sampler2D u_albedo;
uniform ivec2 u_size;      // full buffer size
uniform ivec2 u_par;       // world parity of the buffer origin (the 2 px cells are world-fixed)
uniform float u_sceneScale;
uniform float u_emitMin;
uniform float u_opq;
layout(location = 0) out vec4 o_scene;
layout(location = 1) out vec4 o_alb;
void main() {
  ivec2 b = ivec2(gl_FragCoord.xy) * 2 - u_par;
  ivec2 amax = textureSize(u_albedo, 0) - 1;
  vec3 es = vec3(0.0), as = vec3(0.0), af = vec3(0.0), ea = vec3(0.0);
  float ns = 0.0, nf = 0.0, sa = 0.0, sbg = 0.0;
  for (int j = 0; j < 2; j++) {
    for (int i = 0; i < 2; i++) {
      ivec2 q = b + ivec2(i, j);
      if (q.x < 0 || q.y < 0 || q.x >= u_size.x || q.y >= u_size.y) continue;
      vec4 s = texelFetch(u_scene, q, 0);
      vec3 al = texelFetch(u_albedo, min(q, amax), 0).rgb;
      vec3 e = max(s.rgb, 0.0);
      if (s.a >= 0.5) { es += e; as += al; ns += 1.0; continue; }
      af += al; nf += 1.0;
      float l = max(e.r, max(e.g, e.b)) * u_sceneScale;
      float a = l < u_emitMin ? 0.0 : clamp(l * u_opq, 0.0, 1.0);
      ea += e * a; sa += a;
      if (s.a < -0.25) sbg += a;
    }
  }
  if (ns > 0.0) {
    o_scene = vec4(es / ns, 1.0);
    o_alb = vec4(as / ns, 1.0);
  } else if (sa > 0.0) {
    vec3 e = ea / sa;                                            // radiance of the emitting part
    float a1 = clamp(max(e.r, max(e.g, e.b)) * u_sceneScale * u_opq, 1e-3, 1.0);
    float cov = clamp(sa * 0.25 / a1, 0.0, 1.0);
    o_scene = vec4(e, (sbg >= sa * 0.999 ? -1.0 : 1.0) * (0.05 + 0.4 * cov));
    o_alb = vec4(af / max(nf, 1.0), 0.0);
  } else {
    o_scene = vec4(0.0);
    o_alb = vec4(nf > 0.0 ? af / nf : vec3(0.5), 0.0);
  }
}
`,Su=`
uniform sampler2D u_c0;       // half-res fluence, LINEAR
#ifdef DIR
uniform sampler2D u_c0dir;    // half-res direction, LINEAR
layout(location = 1) out vec4 o_dir;
#endif
uniform vec2 u_par;
uniform vec2 u_c0Inv;         // 1 / half-res size
${bu}
layout(location = 0) out vec4 o_fluence;
void main() {
  vec2 uv = (gl_FragCoord.xy + u_par) * 0.5 * u_c0Inv;
  vec4 c = textureLod(u_c0, uv, 0.0);
  vec2 d = vec2(0.0);
#ifdef DIR
  d = textureLod(u_c0dir, uv, 0.0).rg;
#endif
  if (u_skyCol.a > 0.5) {
    vec3 Fo = decOut(c.rgb);
    vec2 M = d * luma(Fo);
    addSky(Fo, M);
    c.rgb = encOut(Fo);
    d = M / (luma(Fo) + 1e-5);
    float l = length(d);
    if (l > 1.0) d /= l;
  }
  o_fluence = vec4(c.rgb, 1.0);
#ifdef DIR
  o_dir = vec4(d, 0.0, 1.0);
#endif
}
`,Eu=`
uniform sampler2D u_scene;
uniform ivec2 u_size;      // full buffer size
uniform ivec2 u_par;
uniform ivec2 u_guard;
uniform vec2 u_fcOff;      // texel offset of cell (0,0) in the padded texture
uniform float u_sceneScale;
uniform float u_emitMin;
out vec4 o_emit;
void main() {
  ivec2 b = ivec2(gl_FragCoord.xy - u_fcOff) * 2 - u_par;
  vec3 e = vec3(0.0);
  for (int j = 0; j < 2; j++) {
    for (int i = 0; i < 2; i++) {
      ivec2 q = b + ivec2(i, j);
      if (q.x < 0 || q.y < 0 || q.x >= u_size.x || q.y >= u_size.y) continue;
      vec3 c = max(texelFetch(u_scene, q + u_guard, 0).rgb, 0.0) * u_sceneScale;
      if (max(c.r, max(c.g, c.b)) >= u_emitMin) e += c;
    }
  }
  o_emit = vec4(enc(e * 0.25), 1.0);
}
`,zu=`
uniform usampler2D u_seeds;
uniform ivec2 u_fsize;     // size of the seed texture
uniform int u_step;
out uvec4 o_seed;
const int NONE = 1 << 20;
void main() {
  ivec2 p = ivec2(gl_FragCoord.xy);
  uint flag = texelFetch(u_seeds, p, 0).r & 0x80u;
  ivec2 bestA = ivec2(NONE);          // offsets from p
  ivec2 bestB = ivec2(NONE);
  int dA = 0x3FFFFFFF;
  int dB = 0x3FFFFFFF;
  for (int j = -1; j <= 1; j++) {
    for (int i = -1; i <= 1; i++) {
      ivec2 o = ivec2(i, j) * u_step;
      ivec2 q = p + o;
      if (q.x < 0 || q.y < 0 || q.x >= u_fsize.x || q.y >= u_fsize.y) continue;
      uvec4 v = texelFetch(u_seeds, q, 0);
      ivec2 ca = ivec2(NONE);
      if ((v.r & 0x80u) != flag) ca = o;              // q itself is of the opposite solidity
      else if ((v.r & 0x7Fu) != 0u) ca = o + ivec2(int(v.r & 0x7Fu), int(v.g)) - 64;
      if (abs(ca.x) <= 63 && abs(ca.y) <= 63) {
        int d = ca.x * ca.x + ca.y * ca.y;
        if (d < dA) { dA = d; bestA = ca; }
      }
      if (v.b != 0u) {
        ivec2 cb = o + ivec2(int(v.b), int(v.a)) - 64;
        if (abs(cb.x) <= 63 && abs(cb.y) <= 63) {
          int d = cb.x * cb.x + cb.y * cb.y;
          if (d < dB) { dB = d; bestB = cb; }
        }
      }
    }
  }
  bool hasA = dA < 0x3FFFFFFF, hasB = dB < 0x3FFFFFFF;
  o_seed = uvec4(flag | (hasA ? uint(bestA.x + 64) : 0u), hasA ? uint(bestA.y + 64) : 0u,
                 hasB ? uint(bestB.x + 64) : 0u, hasB ? uint(bestB.y + 64) : 0u);
}
`,Fu=`
uniform usampler2D u_seeds;
uniform float u_reach;     // distance the flood is guaranteed to have covered (unreached = this far)
out vec4 o_field;
void main() {
  ivec2 p = ivec2(gl_FragCoord.xy);
  uvec4 v = texelFetch(u_seeds, p, 0);
  bool hasA = (v.r & 0x7Fu) != 0u;
  vec2 a = vec2(float(v.r & 0x7Fu), float(v.g)) - 64.0;        // offset to the nearest pixel of the other solidity
  float dE = v.b == 0u ? u_reach : min(length(vec2(float(v.b), float(v.a)) - 64.0), u_reach);
  if ((v.r & 0x80u) != 0u) {
    vec2 off = hasA ? a : vec2(-128.0);
    o_field = vec4(dE / DMAX, 0.0, (off + 128.0) / 255.0);
  } else {
    float dS = hasA ? min(length(a), u_reach) : u_reach;
    o_field = vec4(dE / DMAX, dS / DMAX, 128.0 / 255.0, 128.0 / 255.0);
  }
}
`,M0=`
uniform sampler2D u_field;
uniform vec2 u_size;
uniform vec2 u_invSize;
bool probePos(ivec2 pi, float s, vec2 poff, float maxReloc, out vec2 X, out vec2 dd) {
  vec2 xn = (vec2(pi) + 0.5) * s + poff;
  ivec2 px = clamp(ivec2(floor(xn)), ivec2(0), ivec2(u_size) - 1);
  vec4 f = texelFetch(u_field, px, 0);
  X = vec2(px) + 0.5;
  dd = f.rg * DMAX;
  if (f.g > 0.0) return true;
  if (f.b + f.a == 0.0) return false;
  vec2 off = floor(f.ba * 255.0 + 0.5) - 128.0;
  if (dot(off, off) > maxReloc * maxReloc) return false;
  px += ivec2(off);
  X = vec2(px) + 0.5;
  dd = texelFetch(u_field, px, 0).rg * DMAX;
  return true;
}
`,Lu=`
${M0}
uniform float u_s;         // this cascade: probe spacing, lattice offset, relocation reach
uniform vec2 u_poff;
uniform float u_maxReloc;
uniform ivec2 u_NUi;       // probes per axis, upper cascade
uniform float u_sU;
uniform vec2 u_poffU;
uniform float u_maxRelocU;
uniform float u_visTest;
out vec4 o_link;

bool visible(vec2 a, vec2 b) {
  vec2 dv = b - a;
  float len = length(dv);
  if (len < 0.75) return true;
  vec2 dir = dv / len;
  float t = 0.0;
  for (int i = 0; i < 20; i++) {
    float d = textureLod(u_field, (a + dir * t) * u_invSize, 0.0).g * DMAX;
    if (d < 0.75) return false;
    t += max(d - 0.5, 1.0);
    if (t >= len) return true;
  }
  return false;
}

void main() {
  ivec2 pi = ivec2(gl_FragCoord.xy);
  vec2 X, dd;
  if (!probePos(pi, u_s, u_poff, u_maxReloc, X, dd)) { o_link = vec4(0.0); return; }
  vec2 u = (X - u_poffU) / u_sU - 0.5;
  vec2 fl = floor(u);
  vec2 f = u - fl;
  ivec2 i0 = ivec2(fl);
  float w[4];
  for (int k = 0; k < 4; k++) {
    ivec2 o = ivec2(k & 1, k >> 1);
    ivec2 ip = i0 + o;
    float bw = (o.x == 1 ? f.x : 1.0 - f.x) * (o.y == 1 ? f.y : 1.0 - f.y);
    w[k] = 0.0;
    if (bw <= 0.0 || ip.x < 0 || ip.y < 0 || ip.x >= u_NUi.x || ip.y >= u_NUi.y) continue;
    vec2 P, d2;
    if (!probePos(ip, u_sU, u_poffU, u_maxRelocU, P, d2)) continue;
    if (u_visTest > 0.5 && !visible(X, P)) continue;
    w[k] = bw;
  }
  float r0 = w[0] + w[1];
  float r1 = w[2] + w[3];
  float tot = r0 + r1;
  o_link = vec4(r0 > 0.0 ? w[1] / r0 : 0.0, r1 > 0.0 ? w[3] / r1 : 0.0,
                tot > 0.0 ? r1 / tot : 0.0, tot > 0.0 ? 1.0 : 0.5);
}
`,Ru=`
${M0}
uniform sampler2D u_vol;
uniform sampler2D u_surf;
uniform ivec2 u_N;           // probes per axis
uniform ivec2 u_fcOff;       // texel offset of probe (0,0): cascade 0 sits in a padded texture
uniform int u_T;             // direction tiles per axis (2^c)
uniform float u_s;           // probe spacing (px)
uniform vec2 u_poff;         // lattice offset (world anchoring)
uniform float u_maxReloc;
uniform float u_t0;          // interval start
uniform float u_t1;          // interval end incl. overlap (1e9 on the top cascade)
uniform vec2 u_winA;         // (start, 1/width) of the fade-in ramp  (hand-over from cascade c-1)
uniform vec2 u_winB;         // (start, 1/width) of the fade-out ramp (hand-over to cascade c+1)
uniform float u_angStep;     // TAU / rays
uniform float u_minStep;
uniform float u_hit;         // 0.5 + minStep/4: a 1 px wall is then thicker than any step across it
uniform int u_maxSteps;
uniform vec3 u_sky;
uniform float u_skyBelow;
uniform float u_sigma;       // absorption per px (distance falloff)
uniform vec2 u_absorb;       // absorbing fraction of an emitter pixel: x = play plane, y = emit-only
#ifndef TOP
uniform sampler2D u_upper;
#ifdef UDIR
uniform sampler2D u_upperDir; // first angular moment per stored direction of the upper cascade
#endif
uniform sampler2D u_link;
uniform vec2 u_NU;           // probes per axis of the upper cascade
uniform int u_TU;            // its tiles per axis
uniform vec2 u_invTexU;
uniform float u_sU;
uniform vec2 u_poffU;
uniform float u_maxRelocU;
uniform float u_tB;          // nominal end of this interval = start of the upper one
uniform vec2 u_upShift;      // probe-index offset into the upper cascade's texture when that one was
                             // rendered on an earlier frame with another lattice base (cadence)
#endif
layout(location = 0) out vec4 o_rad;
#ifdef DIR
layout(location = 1) out vec4 o_dir;
#endif

const int MEDIUM_STEPS = 64;
float g_taps;
vec2 g_P[4];                 // lattice positions of the 4 parent probes
float g_pw[4];               // their normalised merge weights (all 0: nobody above)

float ramp(float t, vec2 w) {
  float x = clamp((t - w.x) * w.y, 0.0, 1.0);
  return x * x * (3.0 - 2.0 * x);
}

// Share of the emissive medium at p that the parent cascade will deliver to this probe: each
// parent fades in with ITS distance to p, so the hand-over sums to exactly one.
float fadeOut(vec2 p) {
#if defined(TOP) || defined(BFIX)
  return 0.0;
#else
  float u = 0.0;
  for (int i = 0; i < 4; i++) u += g_pw[i] * ramp(distance(p, g_P[i]), u_winB);
  return u;
#endif
}

vec3 sky(vec2 dir) { return u_sky * mix(u_skyBelow, 1.0, clamp(0.5 - dir.y, 0.0, 1.0)); }

// March O + dir\xB7[tStart, tMax]. Solids terminate the ray (surface radiance, T = 0); the emissive
// medium emits/absorbs with the interval windows; leaving the buffer returns the sky (T = 0).
// tBase = distance of O from the probe (windows and absorption are measured from the probe).
vec4 march(vec2 O, vec2 dir, float tStart, float tMax, float tBase) {
  vec2 tb = (mix(vec2(0.0), u_size, step(vec2(0.0), dir)) - O) / dir;
  float tExit = min(tb.x, tb.y);
  float tEnd = min(tMax, tExit);
  float t = tStart;
  vec3 LA = vec3(0.0), LB = vec3(0.0);
  float TA = 1.0, TB = 1.0;          // transmittance for everything behind (absorption only)
  float EA = 1.0, EB = 1.0;          // self-occlusion INSIDE the emitter the ray is crossing (its emission
                                     // saturates at its radiance); reset when the ray leaves it
  bool done = t >= tEnd;
  if (!done) {
    // u_maxSteps bounds the steps through EMPTY space (a ray that needs more is skimming a wall).
    // Steps inside an emitter are 1 px by construction and do not count: a ray may cross a
    // 30 px sign and go on (up to MEDIUM_STEPS such steps), instead of dying inside it.
    int budget = u_maxSteps;
    for (int i = 0; i < u_maxSteps + MEDIUM_STEPS; i++) {
      vec2 p = O + dir * t;
      vec2 d = textureLod(u_field, p * u_invSize, 0.0).rg * DMAX;
      g_taps += 1.0;
      if (d.y < u_hit) {
        vec4 s = textureLod(u_surf, (p + dir * 0.75) * u_invSize, 0.0);
        g_taps += 1.0;
        return vec4(LA + dec(s.rgb / max(s.a, 0.25)) * (TA * exp(-u_sigma * (t + tBase))), 0.0);
      }
      float st = max(min(d.x - 1.0, d.y - 0.5), u_minStep);
      bool inside = false;
      if (d.x < 2.0) {
        st = min(st, 1.0);
        if (d.x < 1.25) {
          vec4 v = textureLod(u_vol, p * u_invSize, 0.0);
          g_taps += 1.0;
          float va = abs(v.a);
          if (va > 0.001) {
            inside = true;
            // An emitter pixel EMITS like a surface of opacity va (a ray through one emitter
            // saturates at its radiance) but ABSORBS light from behind \u2014 other emitters
            // included \u2014 only with the fraction u_absorb.x (play plane) / u_absorb.y (emit-only
            // background emitters, v.a < 0).
            float tt = t + tBase;
            vec3 S = dec(v.rgb) * (exp(-u_sigma * tt) / va);
            float a = min(va * min(st, tEnd - t), 1.0);    // the last step is clipped to the interval
            float f = v.a > 0.0 ? u_absorb.x : u_absorb.y;
            float wA = ramp(tt, u_winA);
            float aA = a * wA;
            float aB = aA * (1.0 - fadeOut(p));
            float kA = 1.0 - aA * f, kB = 1.0 - aB * f;
            LA += S * (TA * EA * aA); TA *= kA; EA *= (1.0 - aA) / max(kA, 1e-4);
            LB += S * (TB * EB * aB); TB *= kB; EB *= (1.0 - aB) / max(kB, 1e-4);
            if (TB < 0.01) return vec4(LB, 0.0);
          }
        }
      }
      t += st;
      if (t >= tEnd) { done = true; break; }
      if (!inside) {
        EA = 1.0; EB = 1.0;
        if (--budget <= 0) break;
      }
    }
    if (!done) return vec4(LA, 0.0);        // out of steps (skimming a wall): treat as blocked
  }
  if (tExit <= tMax) return vec4(LA + sky(dir) * TA, 0.0);
  return vec4(LB, TB);
}

void main() {
  ivec2 fc = ivec2(gl_FragCoord.xy) - u_fcOff;
  ivec2 tile = fc / u_N;
  ivec2 pi = fc - tile * u_N;
  int bin = tile.y * u_T + tile.x;
  vec2 X, dd;
  g_taps = 1.0;
  if (!probePos(pi, u_s, u_poff, u_maxReloc, X, dd)) {
#ifdef C0
    o_rad = vec4(0.0);
#else
    o_rad = vec4(0.0, 0.0, 0.0, encTaps(g_taps));
#endif
#ifdef DIR
    o_dir = vec4(0.0, 0.0, g_taps, 0.0);
#endif
    return;
  }
  float safe = min(dd.x - 1.0, dd.y - 0.5);    // radius around the probe known to be empty

#ifndef TOP
  vec4 lk = texelFetch(u_link, pi, 0);
  g_taps += 1.0;
  bool hasUp = lk.a > 0.75;
  vec2 ui = floor((X - u_poffU) / u_sU - 0.5);
  float hu = hasUp ? 1.0 : 0.0;
  g_pw[0] = hu * (1.0 - lk.b) * (1.0 - lk.r); g_pw[1] = hu * (1.0 - lk.b) * lk.r;
  g_pw[2] = hu * lk.b * (1.0 - lk.g);         g_pw[3] = hu * lk.b * lk.g;
  for (int k = 0; k < 4; k++) g_P[k] = (ui + vec2(float(k & 1), float(k >> 1)) + 0.5) * u_sU + u_poffU;
#ifdef BFIX
  for (int k = 0; k < 4; k++) {
    if (g_pw[k] > 0.0) {
      vec2 d2;
      probePos(ivec2(ui) + ivec2(k & 1, k >> 1), u_sU, u_poffU, u_maxRelocU, g_P[k], d2);
      g_taps += 1.0;
    }
  }
#else
  vec2 tapA = clamp(ui + vec2(lk.r, 0.0) + 0.5 + u_upShift, vec2(0.5), u_NU - 0.5);
  vec2 tapB = clamp(ui + vec2(lk.g, 1.0) + 0.5 + u_upShift, vec2(0.5), u_NU - 0.5);
#endif
#endif

  vec3 sum = vec3(0.0);
  vec2 dsum = vec2(0.0);
  for (int k = 0; k < 4; k++) {
    int r = bin * 4 + k;
    float ang = (float(r) + 0.5) * u_angStep;
    vec2 dir = vec2(cos(ang), sin(ang));
    vec3 rad;
    vec2 mom;                                   // luminance-weighted direction of this ray's light
#ifdef TOP
    rad = march(X, dir, max(u_t0, safe), u_t1, 0.0).rgb;
    mom = dir * luma(rad);
#else
    vec2 org = vec2(float(r % u_TU), float(r / u_TU)) * u_NU;
#ifdef BFIX
    if (hasUp) {
      rad = vec3(0.0);
      mom = vec2(0.0);
      vec2 a = X + dir * u_t0;
      for (int j = 0; j < 4; j++) {
        if (g_pw[j] <= 0.0) continue;
        vec2 seg = g_P[j] + dir * u_tB - a;
        float len = max(length(seg), 1e-3);
        vec4 m = march(a, seg / len, max(0.0, safe - u_t0), len, u_t0);
        vec2 mm = dir * luma(m.rgb);
        if (m.a > 0.0) {
          vec2 tuv = (org + clamp(ui + vec2(float(j & 1), float(j >> 1)) + u_upShift, vec2(0.0), u_NU - 1.0) + 0.5) * u_invTexU;
          vec3 up = m.a * dec(textureLod(u_upper, tuv, 0.0).rgb);
          g_taps += 1.0;
#ifdef UDIR
          mm += m.a * textureLod(u_upperDir, tuv, 0.0).rg;
          g_taps += 1.0;
#else
          mm += dir * luma(up);
#endif
          m.rgb += up;
        }
        rad += m.rgb * g_pw[j];
        mom += mm * g_pw[j];
      }
    } else {
      rad = march(X, dir, max(u_t0, safe), u_t1, 0.0).rgb;
      mom = dir * luma(rad);
    }
#else
    vec4 m = march(X, dir, max(u_t0, safe), u_t1, 0.0);
    mom = dir * luma(m.rgb);
    if (m.a > 0.0 && hasUp) {
      vec3 up = m.a * dec(mix(textureLod(u_upper, (org + tapA) * u_invTexU, 0.0).rgb,
                              textureLod(u_upper, (org + tapB) * u_invTexU, 0.0).rgb, lk.b));
      g_taps += 2.0;
#ifdef UDIR
      mom += m.a * mix(textureLod(u_upperDir, (org + tapA) * u_invTexU, 0.0).rg,
                       textureLod(u_upperDir, (org + tapB) * u_invTexU, 0.0).rg, lk.b);
      g_taps += 2.0;
#else
      mom += dir * luma(up);
#endif
      m.rgb += up;
    }
    rad = m.rgb;
#endif
#endif
    sum += rad;
    dsum += mom;
  }
#ifdef C0
  o_rad = vec4(enc(sum * 0.25), 1.0);          // a = valid probe (mip chain \u2192 fill of solid pixels)
#else
  o_rad = vec4(enc(sum * 0.25), encTaps(g_taps));
#endif
#ifdef DIR
  o_dir = vec4(dsum * 0.25, g_taps, 1.0);
#endif
}
`,Iu=`
${M0}
uniform sampler2D u_c0;      // LINEAR_MIPMAP_LINEAR
#ifdef DIR
uniform sampler2D u_c0dir;   // LINEAR_MIPMAP_LINEAR
layout(location = 1) out vec4 o_dir;
#endif
uniform float u_solidDepth;
uniform float u_s;
uniform vec2 u_poff;
uniform float u_maxReloc;
uniform ivec2 u_N;
uniform ivec2 u_c0Off;       // texel of probe (0,0) in the padded cascade-0 texture (keeps its
uniform vec2 u_c0Inv;        // mip chain aligned to the world: no crawl in the fill when panning)
uniform vec2 u_guard;        // output (buffer) px -> scene px
${bu}
layout(location = 0) out vec4 o_fluence;

void fetchProbe(vec2 pos, out vec3 F, out vec2 V) {
#ifdef HALF
  vec2 u = (pos - u_poff) / u_s - 0.5;
  vec2 fl = floor(u);
  vec2 f = u - fl;
  vec3 accF = vec3(0.0); vec2 accV = vec2(0.0); float wsum = 0.0;
  vec3 anyF = vec3(0.0); vec2 anyV = vec2(0.0); float anyW = 0.0;
  for (int k = 0; k < 4; k++) {
    ivec2 o = ivec2(k & 1, k >> 1);
    ivec2 ip = ivec2(fl) + o;
    float bw = (o.x == 1 ? f.x : 1.0 - f.x) * (o.y == 1 ? f.y : 1.0 - f.y);
    if (ip.x < 0 || ip.y < 0 || ip.x >= u_N.x || ip.y >= u_N.y) continue;
    vec2 P, dd;
    if (!probePos(ip, u_s, u_poff, u_maxReloc, P, dd)) continue;
    vec3 c = dec(texelFetch(u_c0, ip + u_c0Off, 0).rgb);
    vec2 v = vec2(0.0);
#ifdef DIR
    v = texelFetch(u_c0dir, ip + u_c0Off, 0).rg;
#endif
    float aw = bw + 1e-4;
    anyF += c * aw; anyV += v * aw; anyW += aw;
    if (textureLod(u_field, mix(pos, P, 0.333) * u_invSize, 0.0).g * DMAX < 0.75) continue;   // wall between
    if (textureLod(u_field, mix(pos, P, 0.667) * u_invSize, 0.0).g * DMAX < 0.75) continue;
    accF += c * bw; accV += v * bw; wsum += bw;
  }
  if (wsum > 1e-4) { F = accF / wsum; V = accV / wsum; }
  else if (anyW > 0.0) { F = anyF / anyW; V = anyV / anyW; }
  else { F = vec3(0.0); V = vec2(0.0); }
#else
  ivec2 ip = ivec2(pos - u_guard) + u_c0Off;
  F = dec(texelFetch(u_c0, ip, 0).rgb);
  V = vec2(0.0);
#ifdef DIR
  V = texelFetch(u_c0dir, ip, 0).rg;
#endif
#endif
}

void main() {
  vec2 fc = gl_FragCoord.xy + u_guard;                               // scene px
  ivec2 px = ivec2(fc);
  vec4 f = texelFetch(u_field, px, 0);
  vec3 F = vec3(0.0); vec2 V = vec2(0.0);
  float att = 1.0;
  if (f.g > 0.0) {
    fetchProbe(fc, F, V);
  } else if (f.b + f.a > 0.0) {
    float depth = length(floor(f.ba * 255.0 + 0.5) - 128.0);        // px to the nearest free pixel
    att = exp(-max(depth - 1.0, 0.0) / u_solidDepth);
    if (att > 0.003) {
      vec2 uv = ((fc - u_poff) / u_s + vec2(u_c0Off)) * u_c0Inv;   // this pixel in cascade-0 texture space
      // lod = log2(3\xB7depth): the coarser of the two blended levels then always reaches a free
      // pixel. Capped at 32 px blocks: that is how far the mip chain is aligned to the world.
      float cap = 5.0 - log2(u_s);
      float lod = log2(3.0 * depth / u_s);
      vec4 c = textureLod(u_c0, uv, min(lod, cap));
      if (c.a > 1e-4) {
        F = dec(c.rgb / c.a);
#ifdef DIR
        V = textureLod(u_c0dir, uv, min(lod, cap)).rg / c.a;
#endif
        if (lod > cap) att *= min(c.a * 8.0, 1.0);  // deeper than the cap: fade out with coverage
      }
    }
  }
  // what the cascades found (attenuated inside solids) plus the scene's baked sky light; the direction is the
  // luminance-weighted mean of both (without the map this is V / luma(F))
  vec3 Fo = F * att;
  vec2 M = V * att;
  addSky(Fo, M);
  o_fluence = vec4(encOut(Fo), 1.0);
#ifdef DIR
  M /= luma(Fo) + 1e-5 * max(att, 1e-3);
  float l = length(M);
  o_dir = vec4(l > 1.0 ? M / l : M, 0.0, 1.0);
#endif
}
`,To=32,Ou=`
uniform sampler2D u_fieldL;   // half-res field (g = distance to solid in cells / DMAX)
uniform vec2 u_par;
uniform vec2 u_invLow;
uniform int u_n;
uniform vec4 u_lpos[${To}];     // x, y (buffer px), radius, intensity \xB7 lightGain
uniform vec3 u_lcol[${To}];
uniform vec3 u_sky;
uniform float u_sigma;
uniform float u_shadows;
uniform sampler2D u_emit;     // half-res emission (LOW_EMIT), LINEAR_MIPMAP_LINEAR, same padded layout as this target
uniform vec2 u_emitInv;
uniform float u_pool;         // gain of the emissive glow pool (0 = off)
layout(location = 0) out vec4 o_rad;        // rgb = enc(fluence), a = 1 valid cell
#ifdef DIR
layout(location = 1) out vec4 o_dir;
#endif

uniform vec2 u_fcOff;         // texel offset of cell (0,0) in the padded light texture
uniform vec2 u_size;

float solidDist(vec2 pos) { return textureLod(u_fieldL, (pos + u_par) * 0.5 * u_invLow, 0.0).g * (DMAX * 2.0); }

void main() {
  vec2 fc = gl_FragCoord.xy - u_fcOff;
  vec2 pos = fc * 2.0 - u_par;                    // cell centre in buffer px
  float ds = texelFetch(u_fieldL, ivec2(fc), 0).g * (DMAX * 2.0);
  if (ds == 0.0 || pos.x < 0.0 || pos.y < 0.0 || pos.x > u_size.x || pos.y > u_size.y) {
    o_rad = vec4(0.0);
#ifdef DIR
    o_dir = vec4(0.0);
#endif
    return;
  }
  vec3 F = u_sky * (0.6 * (0.35 + 0.65 * smoothstep(0.0, 28.0, ds)));   // crude openness
  vec2 V = vec2(0.0);
  if (u_pool > 0.0) {
    // Emissive pixels (glowing caps, light fittings, signs): no cascades here, so their light is the emission blurred over
    // 4 / 8 / 16 / 32 px blocks. A small emitter of radiance R and width w gives a block of size b the mean
    // R\xB7w\xB2/b\xB2; weights proportional to b make the sum fall off as 1/d like the 2D light of the cascade tiers
    // (R\xB7w / (2\u03C0\xB7d) for w of 2-3 px). Unshadowed: a pool, not a light.
    vec2 uv = gl_FragCoord.xy * u_emitInv;
    vec3 pool = dec(textureLod(u_emit, uv, 1.0).rgb) * 0.127 + dec(textureLod(u_emit, uv, 2.0).rgb) * 0.25
              + dec(textureLod(u_emit, uv, 3.0).rgb) * 0.51 + dec(textureLod(u_emit, uv, 4.0).rgb) * 1.0;
    F += pool * u_pool;
  }
  for (int i = 0; i < u_n; i++) {
    vec4 L = u_lpos[i];
    vec2 dv = L.xy - pos;
    float d = length(dv);
    float reach = L.z * 4.0;
    if (d >= reach) continue;
    float a = clamp(L.z * 0.04, 1.5, 4.0);                      // the disc extract.js splats
    float fall = L.w * L.z / (3.14159265 * max(d, a)) * exp(-u_sigma * d);
    fall *= smoothstep(reach, reach * 0.5, d);
    float sh = 1.0;
    vec2 dir = dv / max(d, 1e-3);
    if (u_shadows > 0.5 && d > 6.0) {
      // sphere-traced soft shadow (closest-approach estimate, light radius 3 px); the last
      // 3 px before the light are not tested so that lights resting on the ground still shine
      float t = 1.0, ph = 1e9, k = d / 3.0;
      bool reached = false;
      for (int j = 0; j < 24; j++) {
        float h = solidDist(pos + dir * t) - 1.5;
        if (h <= 0.0) { sh = 0.0; reached = true; break; }
        float y = h * h / (2.0 * ph);
        // closest approach between this sample and the previous one; when the nearest surface
        // is the one the ray is leaving (y ~ h) fall back to the plain h / t estimate
        if (y < 0.9 * h && y < t - 0.5) sh = min(sh, k * sqrt(h * h - y * y) / (t - y));
        else sh = min(sh, k * h / t);
        ph = h;
        t += max(h, 2.0);
        if (t >= d - 3.0) { reached = true; break; }
      }
      if (!reached) sh = 0.0;
      sh = clamp(sh, 0.0, 1.0);
      sh = sh * sh * (3.0 - 2.0 * sh);
    }
    vec3 c = u_lcol[i] * (fall * sh);
    F += c;
    V += dir * luma(c);
  }
  o_rad = vec4(enc(F), 1.0);
#ifdef DIR
  o_dir = vec4(V, 0.0, 1.0);
#endif
}
`,Nu=`
uniform sampler2D u_scene;
uniform sampler2D u_fieldL;
uniform sampler2D u_c0;       // half-res light (rgb\xB7valid, valid), LINEAR_MIPMAP_LINEAR
#ifdef DIR
uniform sampler2D u_c0dir;
layout(location = 1) out vec4 o_dir;
#endif
uniform vec2 u_par;
uniform vec2 u_c0Off;         // texel offset of cell (0,0) in the padded light texture
uniform vec2 u_c0Inv;
uniform float u_solidDepth;
uniform ivec2 u_guard;        // buffer px -> scene texel
layout(location = 0) out vec4 o_fluence;
void main() {
  vec2 cu = (gl_FragCoord.xy + u_par) * 0.5;      // this pixel in half-res cell coordinates
  vec2 uv = (cu + u_c0Off) * u_c0Inv;
  float lod = 0.0, att = 1.0;
  if (texelFetch(u_scene, ivec2(gl_FragCoord.xy) + u_guard, 0).a >= 0.5) {
    vec4 f = texelFetch(u_fieldL, ivec2(cu), 0);
    float depth = f.b + f.a == 0.0 ? 1e3 : max(length(floor(f.ba * 255.0 + 0.5) - 128.0) * 2.0 - 1.0, 1.0);
    att = exp(-(depth - 1.0) / u_solidDepth);
    lod = log2(1.5 * depth);
  }
  vec3 F = vec3(0.0); vec2 V = vec2(0.0);
  if (att > 0.003) {
    vec4 c = textureLod(u_c0, uv, min(lod, 4.0));
    if (c.a < 0.05 && lod < 1.0) { lod = 1.5; c = textureLod(u_c0, uv, lod); }   // free pixel in a blocked cell
    if (c.a > 1e-4) {
      F = dec(c.rgb / c.a);
#ifdef DIR
      V = textureLod(u_c0dir, uv, min(lod, 4.0)).rg / c.a;
#endif
      if (lod > 4.0) att *= min(c.a * 8.0, 1.0);
    }
  } else {
    att = 0.0;
  }
  o_fluence = vec4(encOut(F * att), 1.0);
#ifdef DIR
  V /= luma(F) + 1e-5;
  float l = length(V);
  o_dir = vec4(l > 1.0 ? V / l : V, 0.0, 1.0);
#endif
}
`});function Is(t,e,n,r={}){let a=Math.max(16,n.width|0),o=Math.max(16,n.height|0),s=!!e.floatTargets,i={...Da(t,e),filter:t.LINEAR},l={internalFormat:t.RGBA8UI,format:t.RGBA_INTEGER,type:t.UNSIGNED_BYTE},c=gu(s),f=s?`#define DIR
`:"",u=r.cellPx===2?2:1,h=u===2?`#define COV
`:"",m=0,d=a,g=o,y=1,M={};function E(et,Ot,Wt="",Zt="scene"){let Jt=M[et];if(Jt)return Jt;Jt=De(t,Ye,c+Wt+Ot,"gi."+et),Jt.use();for(let he in rn)Jt.loc[he]!=null&&t.uniform1i(Jt.loc[he],rn[he]);return Jt.sizeInt=/uniform ivec2 u_size/.test(Ot),Jt.space=Zt,Jt.sizeEpoch=0,M[et]=Jt,Jt}function x(et){if(et.use(),et.sizeEpoch===y)return;et.sizeEpoch=y;let Ot=et.space==="buf"?a:d,Wt=et.space==="buf"?o:g;et.loc.u_size!=null&&(et.sizeInt?t.uniform2i(et.loc.u_size,Ot,Wt):t.uniform2f(et.loc.u_size,Ot,Wt)),et.loc.u_invSize!=null&&t.uniform2f(et.loc.u_invSize,1/Ot,1/Wt)}function p(et,Ot){t.activeTexture(t.TEXTURE0+et),t.bindTexture(t.TEXTURE_2D,Ot)}let b={internalFormat:t.RG16F,format:t.RG,type:t.HALF_FLOAT,filter:t.LINEAR},w=ke(t,{width:a,height:o,attachments:s?[i,b]:[i]}),T=an(t,{width:1,height:1,data:new Uint8Array([128,128,128,255])}),O=Math.ceil(a/2)+1,v=Math.ceil(o/2)+1,Y=null,N=null,R=null,j=E("prep",_u,h),L=E("seed",ku),V=E("jfa",zu),q=E("dist",Fu);function U(){return Y||(Y={prep:ke(t,{width:d,height:g,attachments:[i,i]}),vol2:null,jfa:[ke(t,{width:d,height:g,attachments:[l]}),ke(t,{width:d,height:g,attachments:[l]})],field:ke(t,{width:d,height:g,attachments:[{filter:t.LINEAR}]})},nt++,mt="",ne.live.includes("shared")||ne.live.push("shared"),Y)}function H(){Y&&(Y.prep.dispose(),Y.vol2&&Y.vol2.dispose(),Y.jfa[0].dispose(),Y.jfa[1].dispose(),Y.field.dispose(),Y=null,mt="")}let _={},k={},S={};function I(et){return S[et]||(S[et]=k[et]||{...w0[et],...r.tiers&&r.tiers[et]})}function W(et){return _[et]||$(et)}function $(et){let Ot=I(et),Wt=oe=>Ot.sp&&Ot.sp[oe]>0?Ot.sp[oe]|0:Ot.s0*(1<<oe),Zt=Ot.altFrom!=null?Math.max(1,Ot.altFrom|0):99,Jt=String(Ot.fix),he=Jt==="bilinear"?0:/^bilinear:\d+$/.test(Jt)?+Jt.slice(9):99,ue=/^bilinear<\d+$/.test(Jt)?+Jt.slice(9):0,ye=oe=>oe>=he||oe<ue,Yt=oe=>Ot.L0*(Math.pow(4,oe+1)-1)/3,$e=oe=>Ot.overlap*Wt(oe+1),ce=[];for(let oe=0;oe<Ot.n;oe++){let Ut=Wt(oe),Te=1<<oe,ae=oe===Ot.n-1,sn=Ut===1?a:Math.ceil(a/Ut)+1,An=Ut===1?o:Math.ceil(o/Ut)+1,Cn=oe<=1&&s,$n=oe===0&&s&&Ot.n>1,yn=ye(oe)&&!ae,_n=oe>0&&ye(oe-1),un="casc"+(ae?"T":"")+(Cn?"D":"")+($n?"U":"")+(yn?"B":"");ce.push({c:oe,s:Ut,T:Te,nx:sn,ny:An,top:ae,tw:sn*Te,th:An*Te,shift:Ut===1?0:-.5,maxReloc:Ut===1?0:.75*Ut,t0:oe===0?0:Yt(oe-1),tB:Yt(oe),t1:ae?1e9:Yt(oe)+$e(oe),bfix:yn,winA:oe===0||_n?[-1e6,1]:[Yt(oe-1),1/$e(oe-1)],winB:ae||yn?[1e9,1]:[Yt(oe),1/$e(oe)],angStep:Math.PI*2/Math.pow(4,oe+1),rays:Math.pow(4,oe+1),minStep:Ot.minStep[Math.min(oe,Ot.minStep.length-1)],maxSteps:Ot.maxSteps[Math.min(oe,Ot.maxSteps.length-1)],prog:E(un+(oe===0?"0":""),Ru,(ae?`#define TOP
`:"")+(oe===0?`#define C0
`:"")+(Cn?`#define DIR
`:"")+($n?`#define UDIR
`:"")+(yn?`#define BFIX
`:"")),pad:oe===0?ra/Ut:0,target:ke(t,{width:sn*Te+(oe===0?ra/Ut:0),height:An*Te+(oe===0?ra/Ut:0),attachments:Cn?[i,oe===0?i:b]:[i]}),link:ae?null:ke(t,{width:sn,height:An,attachments:[{}]}),lx:0,ly:0,valid:!1,linkEpoch:0,per:Math.max(1,(Ot.per&&Ot.per[oe])|0||(oe>=Zt?2:1)),ph:Ot.ph&&Ot.ph[oe]!=null?Ot.ph[oe]|0:oe&1,perM:Ot.perMove?Math.max(1,Ot.perMove[oe]|0):0,phM:Ot.phMove&&Ot.phMove[oe]!=null?Ot.phMove[oe]|0:oe&1,U:null})}for(let oe=0;oe<Ot.n;oe++){let Ut=ce[oe],Te=oe+1<Ot.n?ce[oe+1]:null;Ut.U=new Float32Array([Ut.t0,Ut.t1,Ut.winA[0],Ut.winA[1],Ut.winB[0],Ut.winB[1],Ut.angStep,Ut.minStep,.5+.25*Ut.minStep,Ut.tB,Te?1/Te.tw:0,Te?1/Te.th:0,Ut.maxReloc,Ut.s])}for(let oe of ce[0].target.tex)t.bindTexture(t.TEXTURE_2D,oe),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR_MIPMAP_LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAX_LEVEL,Math.round(Math.log2(ra/ce[0].s))),t.generateMipmap(t.TEXTURE_2D);let mn=ce[0].s!==1,Be={name:et,def:Ot,casc:ce,altFrom:Zt,moveAt:Ot.perMove?Math.max(0,+Ot.moveAt||0):0,jfa:Ot.reach===31?im:Cu,reach:Ot.reach===31?31.75:63.75,visTest:Ot.visTest!=null?!!Ot.visTest:!0,pLink:E("link",Lu),pWide:Ot.wide?E("volwide",vu):null,pFinal:E("final"+(mn?"H":""),Iu,f+(mn?`#define HALF
`:"")),lastUsed:ht};return _[et]=Be,ne.live.includes(et)||ne.live.push(et),Be}function B(et){let Ot=_[et];if(Ot){for(let Wt of Ot.casc)Wt.target.dispose(),Wt.link&&Wt.link.dispose();delete _[et],mt===et&&(mt="")}}let Z=null,A=0;function F(){if(Z)return Z;let et=ke(t,{width:O,height:v,attachments:[{...Da(t,e),filter:t.NEAREST},{}]}),Ot=Is(t,e,{width:O,height:v},{cellPx:2,quality:"high",tiers:{high:I("med").sub||{}}});return E("halfDown",Tu,"","buf"),E("halfUp",Su,f,"buf"),Z={down:et,pass:Ot,ctx:{gl:t,caps:e,scene:null,gAlbedo:null,env:null,time:0,camera:{x:0,y:0},quality:"high",timer:null,lights:null,fieldStatic:!1,sceneStatic:!1,sceneEmpty:!1,giFull:!1,skyScale:1,guard:0,sceneWide:null,gAlbedoWide:null}},ne.live.includes("half")||ne.live.push("half"),Z}function D(){Z&&(Z.down.dispose(),Z.pass.dispose(),Z=null)}let K=et=>et==="med"&&I("med").half===!0;function rt(et,Ot,Wt,Zt,Jt,he){let ue=F();A=ht;let ye=ua(Zt,2),Yt=ua(Jt,2),$e=M.halfDown;ue.down.bind(),x($e),p(rn.u_scene,Ot),p(rn.u_albedo,et.gAlbedo||T),t.uniform2i($e.loc.u_par,ye,Yt),t.uniform1f($e.loc.u_sceneScale,Wt.sceneScale!=null?+Wt.sceneScale:1),t.uniform1f($e.loc.u_emitMin,Wt.emitMin!=null?+Wt.emitMin:.02),t.uniform1f($e.loc.u_opq,1/Math.max(.001,Wt.opaqueAt!=null?+Wt.opaqueAt:.5)),je(t);let ce=ue.ctx;ce.scene=ue.down.tex[0],ce.gAlbedo=ue.down.tex[1],ce.env=et.env,ce.time=et.time,ce.camera.x=Math.floor(Zt/2)+1,ce.camera.y=Math.floor(Jt/2)+1,ce.fieldStatic=et.fieldStatic===!0,ce.sceneStatic=et.sceneStatic===!0,ce.giFull=et.giFull===!0,ce.skyScale=typeof et.skyScale=="number"?et.skyScale:1;let mn=!he&&Mt(et);ce.skyOff=!!mn;let Be,oe;if(he){let ae=ue.pass.bakeSky(ce);Be=ae?ae.tex:null,oe=ae?ae.dir:null}else Be=ue.pass.render(ce),oe=ue.pass.directionTex;let Ut=M.halfUp;if(t.disable(t.BLEND),(he?R:w).bind(),x(Ut),p(rn.u_c0,Be),s&&p(rn.u_c0dir,oe),t.uniform2f(Ut.loc.u_par,ye,Yt),t.uniform2f(Ut.loc.u_c0Inv,1/O,1/v),Nt(Ut,mn,et,Wt,Zt,Jt),je(t),he)return;let Te=ue.pass.debug.stats;ne.traced=Te.traced,ne.fieldSkipped=Te.fieldSkipped,ne.jumped=Te.jumped,mt=""}function Mt(et){let Ot=et.skyMap;return s&&Ot&&Ot.tex&&Ot.w>0&&Ot.h>0?Ot:null}let St=new Float32Array(4);function Nt(et,Ot,Wt,Zt,Jt,he){if(et.loc.u_skyCol==null)return;let ue=Zt.sky,ye=typeof Wt.skyScale=="number"?Wt.skyScale:1;St[0]=Ot&&ue?(+ue[0]||0)*ye:0,St[1]=Ot&&ue?(+ue[1]||0)*ye:0,St[2]=Ot&&ue?(+ue[2]||0)*ye:0,St[3]=Ot?1:0,t.uniform4fv(et.loc.u_skyCol,St),p(rn.u_skyMap,Ot?Ot.tex:T),t.uniform2i(et.loc.u_skyOff,Ot?Jt-(Ot.x|0):0,Ot?he-(Ot.y|0):0)}function It(){if(N)return N;N={jfa:[ke(t,{width:O,height:v,attachments:[l]}),ke(t,{width:O,height:v,attachments:[l]})],field:ke(t,{width:O,height:v,attachments:[{filter:t.LINEAR}]}),light:ke(t,{width:O+ra/2,height:v+ra/2,attachments:s?[i,i]:[i]}),emit:ke(t,{width:O+ra/2,height:v+ra/2,attachments:[i]})};for(let et of[...N.light.tex,N.emit.tex[0]])t.bindTexture(t.TEXTURE_2D,et),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR_MIPMAP_LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAX_LEVEL,Math.round(Math.log2(ra/2))),t.generateMipmap(t.TEXTURE_2D);return E("lowSeed",Au,"","buf"),E("lowEmit",Eu,"","buf"),E("lowLight",Ou,f,"buf"),E("lowFinal",Nu,f,"buf"),ne.live.includes("low")||ne.live.push("low"),N}function At(){N&&(N.jfa[0].dispose(),N.jfa[1].dispose(),N.field.dispose(),N.light.dispose(),N.emit.dispose(),N=null)}let tt=r.quality==="med"||r.quality==="low"?r.quality:"high",zt=0,at=0,dt=0,vt=!1,kt=new Float64Array(3),$t=0,xt=1,Gt=2;kt[$t]=NaN,kt[xt]=NaN;let Q=0,lt=!1,ht=0,ct=!1,ot=0,ft=0,mt="",wt=0,jt=0,nt=0,Ct=0,C="",G=0,ut=0,Dt=!1,Et=new Float32Array(2),_t=new Float32Array(4),Lt=new Float32Array(8),Rt=12,Bt=13,qt=new Float32Array(To*4),Qt=new Float32Array(To*3),te=new Float32Array(3),se=new Uint8Array(16),ne={fieldSkipped:!1,lights:0,jumped:!1,skipped:"none",traced:0,live:[],moving:!1,skyMap:!1},Vt={prep:!1,field:!1,link:!1,casc:!1,final:!1,mask:0};function we(et){let Ot=et.sky;kt[Gt]=(et.bounce!=null?+et.bounce:1)*1.37+(et.sceneScale!=null?+et.sceneScale:1)*2.11+(et.emitMin!=null?+et.emitMin:.02)*31.7+(et.opaqueAt!=null?+et.opaqueAt:.5)*5.3+(et.skyBelow!=null?+et.skyBelow:1)*7.9+(et.absorption!=null?+et.absorption:.008)*113.1+(et.solidDepth!=null?+et.solidDepth:4)*.61+(et.emitterOpacity!=null?+et.emitterOpacity:.1)*17.3+(et.bgOpacity!=null?+et.bgOpacity:0)*23.9+(et.lightGain!=null?+et.lightGain:.35)*3.3+(et.edgeFade!=null?+et.edgeFade*.0731:0)+(et.lowPool!=null?+et.lowPool*.0519:0)+(et.lowShadows===!1?.77:0)+(et.cadence!=null?+et.cadence:2)*.013+(et.cadenceFrom!=null?+et.cadenceFrom:0)*.0171+(Ot?(+Ot[0]||0)*41.3+(+Ot[1]||0)*57.1+(+Ot[2]||0)*71.9:0)}function be(){ne.live.length=0;for(let et in _)ne.live.push(et);Z&&ne.live.push("half"),N&&ne.live.push("low"),Y&&ne.live.push("shared")}function ve(){for(let et in _)(et!==tt||K(tt))&&ht-_[et].lastUsed>Rs&&B(et);N&&tt!=="low"&&ht-G>Rs&&At(),Z&&!K(tt)&&ht-A>Rs&&D(),Y&&(tt==="low"||K(tt))&&ht-ut>Rs&&H(),be()}function Ee(et){et!==m&&(m=et,d=a+2*et,g=o+2*et,y++,H(),Ge())}function Ge(){ct=!1,Ct=0,kt[xt]=NaN,mt="",at=0,dt=0,kt[$t]=NaN,Q=0;for(let et in _)for(let Ot of _[et].casc)Ot.valid=!1;Z&&Z.pass.resetHistory()}function Ae(et,Ot,Wt,Zt){V.use(),t.uniform2i(V.loc.u_fsize,Ot,Wt);let Jt=0;for(let he=0;he<Zt.length;he++)et[1-Jt].bind(),p(rn.u_seeds,et[Jt].tex[0]),t.uniform1i(V.loc.u_step,Zt[he]),je(t),Jt=1-Jt;return et[Jt].tex[0]}function me(et,Ot,Wt,Zt){t.uniform2i(et.loc.u_N,Ot.nx,Ot.ny),t.uniform1fv(et.loc.u_s,Ot.U,Bt,1),Et[0]=Ot.shift-ua(Wt,Ot.s)+m,Et[1]=Ot.shift-ua(Zt,Ot.s)+m,t.uniform2fv(et.loc.u_poff,Et),t.uniform1fv(et.loc.u_maxReloc,Ot.U,Rt,1)}function Pe(et,Ot,Wt,Zt){t.uniform1fv(et.loc.u_sU,Ot.U,Bt,1),Et[0]=Ot.shift-ua(Wt,Ot.s)+m,Et[1]=Ot.shift-ua(Zt,Ot.s)+m,t.uniform2fv(et.loc.u_poffU,Et),t.uniform1fv(et.loc.u_maxRelocU,Ot.U,Rt,1)}function Re(et,Ot,Wt,Zt,Jt,he,ue,ye,Yt,$e){let ce=Zt.casc,mn=ce.length,Be=U();Zt.pWide&&!Be.vol2&&(Be.vol2=ke(t,{width:d,height:g,attachments:[i]}));let oe=ct&&!$e?Math.max(0,Wt.bounce!=null?+Wt.bounce:1):0,Ut=$e?null:Mt(et),Te=!$e&&(!!Ut||et.skyOff===!0);if(ne.skyMap=!!Ut,Zt.lastUsed=ht,ut=ht,Jt&&Jt.begin("gi.prep"),!Vt.prep){Be.prep.bind(),x(j),p(rn.u_scene,Ot);let Xe=m>0&&et.gAlbedoWide?et.gAlbedoWide:null;p(rn.u_albedo,Xe||et.gAlbedo||T),p(rn.u_prev,w.tex[0]),t.uniform2i(j.loc.u_prevShift,he-ot-m,ue-ft-m),t.uniform2i(j.loc.u_prevSize,a,o),t.uniform2i(j.loc.u_albOff,Xe?0:-m,Xe?0:-m);let Se=Zt.def.legacy?0:Math.min(m,Wt.edgeFade!=null?Math.max(0,+Wt.edgeFade):um);Lt[0]=oe,Lt[1]=Wt.sceneScale!=null?+Wt.sceneScale:1,Lt[2]=Wt.emitMin!=null?+Wt.emitMin:.02,Lt[3]=1/Math.max(.001,Wt.opaqueAt!=null?+Wt.opaqueAt:.5),Lt[4]=Se>0?1/Se:0,t.uniform1fv(j.loc.u_bounce,Lt,0,1),t.uniform1fv(j.loc.u_sceneScale,Lt,1,1),t.uniform1fv(j.loc.u_emitMin,Lt,2,1),t.uniform1fv(j.loc.u_opq,Lt,3,1),t.uniform1fv(j.loc.u_edgeFade,Lt,4,1),je(t)}let ae=Be.prep.tex[1];p(rn.u_surf,Be.prep.tex[0]),p(rn.u_vol,ae),Zt.pWide&&(Vt.prep||(Be.vol2.bind(),x(Zt.pWide),je(t)),ae=Be.vol2.tex[0],p(rn.u_vol,ae)),Jt&&Jt.end();let sn=!$e&&(Yt||et.fieldStatic===!0)&&mt===Zt.name&&wt===he&&jt===ue;if(ne.fieldSkipped=sn,!sn&&!Vt.field){Jt&&Jt.begin("gi.field"),Be.jfa[0].bind(),L.use(),je(t);let Xe=Ae(Be.jfa,d,g,Zt.jfa);Be.field.bind(),q.use(),p(rn.u_seeds,Xe),Lt[5]=Zt.reach,t.uniform1fv(q.loc.u_reach,Lt,5,1),je(t),Jt&&Jt.end(),mt=Zt.name,wt=he,jt=ue,nt++}p(rn.u_field,Be.field.tex[0]);let An=Wt.cadence!=null?Wt.cadence|0:2,Cn=Wt.cadenceFrom!=null?Math.max(1,Wt.cadenceFrom|0):-1,$n=Zt.def.legacy?zt:at+dt,yn=!$e&&(lt||Q>0)&&Zt.moveAt>0;ne.moving=yn;let _n=0;for(let Xe=0;Xe<mn;Xe++){let Se=ce[Xe],Ie=Cn>=0?Xe>=Cn?2:1:yn&&Se.perM>0?Se.perM:Se.per,z=yn&&Se.perM>0?Se.phM:Se.ph;se[Xe]=$e||ye||An<2||!Se.valid||Ie<2||($n+z)%Ie===0?1:0,se[Xe]&&!(Vt.casc||Vt.mask&1<<Xe)&&(_n|=1<<Xe)}if($e||(ne.traced=_n),!Vt.link){Jt&&Jt.begin("gi.link");let Xe=Zt.pLink,Se=!1;for(let Ie=0;Ie<mn-1;Ie++){let z=ce[Ie],P=ce[Ie+1];!se[Ie]||z.linkEpoch===nt||(Se||(x(Xe),Se=!0),z.link.bind(),t.uniform1f(Xe.loc.u_visTest,Zt.visTest||!z.bfix?1:0),me(Xe,z,he,ue),t.uniform2i(Xe.loc.u_NUi,P.nx,P.ny),Pe(Xe,P,he,ue),je(t),z.linkEpoch=nt)}Jt&&Jt.end()}Jt&&Jt.begin("gi.casc");let un=Wt.sky,ta=typeof et.skyScale=="number"?et.skyScale:1;te[0]=un?(+un[0]||0)*ta:0,te[1]=un?(+un[1]||0)*ta:0,te[2]=un?(+un[2]||0)*ta:0,$e?(te[0]=1,te[1]=1,te[2]=1):Te&&(te[0]=0,te[1]=0,te[2]=0);let Pn=Wt.skyBelow!=null?+Wt.skyBelow:1,$r=(Wt.absorption!=null?Math.max(0,+Wt.absorption||0):.008)*u,Sr=Wt.emitterOpacity!=null?Math.min(1,Math.max(0,+Wt.emitterOpacity||0)):.1,lo=Wt.bgOpacity!=null?Math.min(1,Math.max(0,+Wt.bgOpacity||0)):0;_t[0]=Pn,_t[1]=$r,_t[2]=Sr,_t[3]=lo;for(let Xe=mn-1;Xe>=0;Xe--){if(!(_n&1<<Xe))continue;let Se=ce[Xe],Ie=Se.prog;if(Se.target.bind(),x(Ie),me(Ie,Se,he,ue),Xe===0){let z=ua(Math.floor(he/Se.s),Se.pad),P=ua(Math.floor(ue/Se.s),Se.pad);t.clearBufferfv(t.COLOR,0,Qr),s&&t.clearBufferfv(t.COLOR,1,Qr),t.viewport(z,P,Se.nx,Se.ny),t.uniform2i(Ie.loc.u_fcOff,z,P)}else t.uniform2i(Ie.loc.u_fcOff,0,0);if(t.uniform1i(Ie.loc.u_T,Se.T),t.uniform1fv(Ie.loc.u_t0,Se.U,0,1),t.uniform1fv(Ie.loc.u_t1,Se.U,1,1),t.uniform2fv(Ie.loc.u_winA,Se.U,2,2),t.uniform2fv(Ie.loc.u_winB,Se.U,4,2),t.uniform1fv(Ie.loc.u_angStep,Se.U,6,1),t.uniform1fv(Ie.loc.u_minStep,Se.U,7,1),t.uniform1fv(Ie.loc.u_hit,Se.U,8,1),t.uniform1i(Ie.loc.u_maxSteps,Se.maxSteps),t.uniform3fv(Ie.loc.u_sky,te),t.uniform1fv(Ie.loc.u_skyBelow,_t,0,1),t.uniform1fv(Ie.loc.u_sigma,_t,1,1),t.uniform2fv(Ie.loc.u_absorb,_t,2,2),!Se.top){let z=ce[Xe+1];p(rn.u_upper,z.target.tex[0]),Xe===0&&s&&p(rn.u_upperDir,z.target.tex[1]),p(rn.u_link,Se.link.tex[0]),t.uniform2f(Ie.loc.u_NU,z.nx,z.ny),t.uniform1i(Ie.loc.u_TU,z.T),t.uniform2fv(Ie.loc.u_invTexU,Se.U,10,2),Pe(Ie,z,he,ue),t.uniform1fv(Ie.loc.u_tB,Se.U,9,1),t.uniform2f(Ie.loc.u_upShift,z.valid?Math.floor(he/z.s)-z.lx:0,z.valid?Math.floor(ue/z.s)-z.ly:0)}je(t),Se.lx=Math.floor(he/Se.s),Se.ly=Math.floor(ue/Se.s),Se.valid=!0}Jt&&Jt.end(),Jt&&Jt.begin("gi.final");let Wn=ce[0],ia=Zt.pFinal;if(($e?R:w).bind(),x(ia),p(rn.u_c0,Wn.target.tex[0]),Vt.final||t.generateMipmap(t.TEXTURE_2D),s&&(p(rn.u_c0dir,Wn.target.tex[1]),Vt.final||t.generateMipmap(t.TEXTURE_2D)),me(ia,Wn,he,ue),t.uniform2i(ia.loc.u_c0Off,ua(Math.floor(he/Wn.s),Wn.pad),ua(Math.floor(ue/Wn.s),Wn.pad)),Et[0]=1/(Wn.nx+Wn.pad),Et[1]=1/(Wn.ny+Wn.pad),t.uniform2fv(ia.loc.u_c0Inv,Et),t.uniform2f(ia.loc.u_guard,m,m),Lt[6]=Math.max(.05,(Wt.solidDepth!=null?+Wt.solidDepth:4)/u),t.uniform1fv(ia.loc.u_solidDepth,Lt,6,1),Nt(ia,Ut,et,Wt,he,ue),Vt.final||je(t),Jt&&Jt.end(),$e){for(let Xe=0;Xe<mn;Xe++)ce[Xe].valid=!1;mt=""}}function Ht(et,Ot,Wt,Zt,Jt,he){let ue=It();G=ht;let ye=ua(Jt,2),Yt=ua(he,2);Zt&&Zt.begin("gi.field");let $e=M.lowSeed;ue.jfa[0].bind(),x($e),p(rn.u_scene,Ot),t.uniform2i($e.loc.u_par,ye,Yt),t.uniform2i($e.loc.u_guard,m,m),je(t);let ce=Ae(ue.jfa,O,v,sm);ue.field.bind(),q.use(),p(rn.u_seeds,ce),t.uniform1f(q.loc.u_reach,15),je(t),Zt&&Zt.end(),Zt&&Zt.begin("gi.final");let mn=et.lights,Be=mn?Math.min(typeof et.lightCount=="number"?et.lightCount:mn.length,mn.length):0,oe=Wt.lightGain!=null?+Wt.lightGain:.35,Ut=0;for(let _n=0;_n<Be&&Ut<To;_n++){let un=mn[_n];if(!un||!(un.intensity>0)||!(un.radius>0))continue;let ta=un.gi??1;if(!(ta>0))continue;let Pn=un.color;qt[Ut*4]=un.x,qt[Ut*4+1]=un.y,qt[Ut*4+2]=un.radius,qt[Ut*4+3]=un.intensity*oe*ta,Qt[Ut*3]=Pn?Pn[0]:1,Qt[Ut*3+1]=Pn?Pn[1]:1,Qt[Ut*3+2]=Pn?Pn[2]:1,Ut++}ne.lights=Ut;let Te=M.lowLight,ae=ua(Math.floor(Jt/2),ra/2),sn=ua(Math.floor(he/2),ra/2),An=Wt.lowPool!=null?Math.max(0,+Wt.lowPool||0):Pu;if(An>0){let _n=M.lowEmit;ue.emit.bind(),t.clearBufferfv(t.COLOR,0,Qr),t.viewport(ae,sn,O,v),x(_n),p(rn.u_scene,Ot),t.uniform2i(_n.loc.u_par,ye,Yt),t.uniform2i(_n.loc.u_guard,m,m),t.uniform2f(_n.loc.u_fcOff,ae,sn),t.uniform1f(_n.loc.u_sceneScale,Wt.sceneScale!=null?+Wt.sceneScale:1),t.uniform1f(_n.loc.u_emitMin,Wt.emitMin!=null?+Wt.emitMin:.02),je(t),p(rn.u_emit,ue.emit.tex[0]),t.generateMipmap(t.TEXTURE_2D)}else p(rn.u_emit,ue.emit.tex[0]);ue.light.bind(),t.clearBufferfv(t.COLOR,0,Qr),s&&t.clearBufferfv(t.COLOR,1,Qr),t.viewport(ae,sn,O,v),x(Te),t.uniform2f(Te.loc.u_fcOff,ae,sn),p(rn.u_fieldL,ue.field.tex[0]),t.uniform2f(Te.loc.u_par,ye,Yt),t.uniform2f(Te.loc.u_invLow,1/O,1/v),t.uniform1i(Te.loc.u_n,Ut),t.uniform4fv(Te.loc.u_lpos,qt),t.uniform3fv(Te.loc.u_lcol,Qt);let Cn=Wt.sky,$n=typeof et.skyScale=="number"?et.skyScale:1;te[0]=Cn?(+Cn[0]||0)*$n:0,te[1]=Cn?(+Cn[1]||0)*$n:0,te[2]=Cn?(+Cn[2]||0)*$n:0,t.uniform3fv(Te.loc.u_sky,te),t.uniform1f(Te.loc.u_sigma,Wt.absorption!=null?Math.max(0,+Wt.absorption||0):.008),t.uniform1f(Te.loc.u_shadows,Wt.lowShadows===!1?0:1),t.uniform2f(Te.loc.u_emitInv,1/(O+ra/2),1/(v+ra/2)),t.uniform1f(Te.loc.u_pool,An),je(t);let yn=M.lowFinal;w.bind(),x(yn),p(rn.u_scene,Ot),p(rn.u_c0,ue.light.tex[0]),t.generateMipmap(t.TEXTURE_2D),s&&(p(rn.u_c0dir,ue.light.tex[1]),t.generateMipmap(t.TEXTURE_2D)),t.uniform2f(yn.loc.u_par,ye,Yt),t.uniform2f(yn.loc.u_c0Off,ae,sn),t.uniform2f(yn.loc.u_c0Inv,1/(O+ra/2),1/(v+ra/2)),t.uniform2i(yn.loc.u_guard,m,m),t.uniform1f(yn.loc.u_solidDepth,Math.max(.05,Wt.solidDepth!=null?+Wt.solidDepth:4)),je(t),Zt&&Zt.end(),mt="",ne.traced=0,ne.fieldSkipped=!1}let Le={directionTex:s?w.tex[1]:null,encoding:s?{type:"linear",range:1}:{type:"sqrt",range:16},profile:!1,render(et){if(!et||!et.scene)return w.tex[0];let Ot=et.quality;Ot!==tt&&(Ot==="high"||Ot==="med"||Ot==="low")&&(tt=Ot);let Wt=et.env&&et.env.gi||Uu,Zt=et.camera,Jt=(Zt?Math.floor(+Zt.x||0):0)-1,he=(Zt?Math.floor(+Zt.y||0):0)-1,ue=Le.profile&&et.timer?et.timer:null,ye=et.sceneWide&&et.guard>0&&Le.wantsGuard(tt)?et.guard|0:0;ye!==m&&Ee(ye),ht++,tt==="low"?G=ht:K(tt)?A=ht:(ut=ht,_[tt]&&(_[tt].lastUsed=ht)),(ht&63)===0&&ve();let Yt=ye>0?et.sceneWide:et.scene,$e=typeof et.skyScale=="number"?et.skyScale:1,ce=tt==="low"?null:Mt(et);we(Wt);let mn=kt[Gt]+$e*.917+(ce?.0613+(ce.rev|0)%4096*37e-5:0)+(et.skyOff===!0?.0291:0),Be=Wt.sky;if(et.sceneEmpty===!0&&!($e>0&&Be&&(Be[0]>0||Be[1]>0||Be[2]>0))){Dt||(w.bind(),t.colorMask(!0,!0,!0,!0),t.clearBufferfv(t.COLOR,0,Qr),s&&t.clearBufferfv(t.COLOR,1,Qr),Dt=!0);for(let sn in _)for(let An of _[sn].casc)An.valid=!1;return ct=!0,ot=Jt,ft=he,Ct=0,mt="",ne.skipped="empty",ne.traced=0,ne.fieldSkipped=!0,w.tex[0]}Dt=!1;let oe=typeof et.time=="number"?et.time:NaN,Ut=oe-kt[$t];if(vt=ct&&(Ut<0||Ut>cm),kt[$t]=oe,vt){ct=!1,at=0,dt=0;for(let sn in _)for(let An of _[sn].casc)An.valid=!1}let Te=et.sceneStatic===!0&&ct&&Jt===ot&&he===ft&&mn===kt[xt]&&tt===C;if(Te&&et.giFull!==!0){if(Ct>=lm)return ne.skipped="static",w.tex[0];Ct++}else Ct=0;kt[xt]=mn,C=tt,ne.skipped="none",vt||(Ut===0?dt++:(at++,dt=0));let ae=tt==="low"||K(tt)?0:W(tt).moveAt;if(ae>0&&ct&&!vt&&Math.max(Math.abs(Jt-ot),Math.abs(he-ft))>=ae?Q=hm:Q>0&&Q--,t.disable(t.BLEND),t.disable(t.DEPTH_TEST),t.disable(t.STENCIL_TEST),t.disable(t.SCISSOR_TEST),t.disable(t.CULL_FACE),t.disable(t.DITHER),t.colorMask(!0,!0,!0,!0),zt++,tt==="low")Ht(et,Yt,Wt,ue,Jt,he);else if(K(tt))rt(et,Yt,Wt,Jt,he,!1);else{let sn=W(tt);if(Re(et,Yt,Wt,sn,ue,Jt,he,Te||et.giFull===!0||vt,!1,!1),vt&&!sn.def.legacy)for(let An=1;An<fm;An++)ct=!0,ot=Jt,ft=he,Re(et,Yt,Wt,sn,ue,Jt,he,!0,!0,!1)}return ne.jumped=vt,ct=!0,ot=Jt,ft=he,t.activeTexture(t.TEXTURE0),w.tex[0]},bakeSky(et){if(!et)return R&&(R.dispose(),R=null),Z&&Z.pass.bakeSky(null),null;let Ot=et.quality==="med"||et.quality==="low"||et.quality==="high"?et.quality:tt;if(!s||!et.scene||Ot==="low")return null;let Wt=et.env&&et.env.gi||Uu,Zt=et.camera,Jt=(Zt?Math.floor(+Zt.x||0):0)-1,he=(Zt?Math.floor(+Zt.y||0):0)-1,ue=et.sceneWide&&et.guard>0&&Le.wantsGuard(Ot)?et.guard|0:0;return ue!==m&&Ee(ue),R||(R=ke(t,{width:a,height:o,attachments:[i,b]})),t.disable(t.BLEND),t.disable(t.DEPTH_TEST),t.disable(t.STENCIL_TEST),t.disable(t.SCISSOR_TEST),t.disable(t.CULL_FACE),t.disable(t.DITHER),t.colorMask(!0,!0,!0,!0),K(Ot)?rt(et,ue>0?et.sceneWide:et.scene,Wt,Jt,he,!0):Re(et,ue>0?et.sceneWide:et.scene,Wt,W(Ot),null,Jt,he,!0,!1,!0),t.activeTexture(t.TEXTURE0),{tex:R.tex[0],dir:R.tex[1]}},lowPool(){return Pu>0},wantsGuard(et){return(et==="high"||et==="med")&&I(et).guard!==!1},setQuality(et){et!=="high"&&et!=="med"&&et!=="low"||(tt=et,et==="low"?(It(),G=ht):K(et)?(F(),A=ht):(W(et).lastUsed=ht,U(),ut=ht),be())},resetHistory:Ge,dispose(){for(let et in M)t.deleteProgram(M[et].program);for(let et in _)B(et);At(),D(),H(),w.dispose(),R&&(R.dispose(),R=null),t.deleteTexture(T)},debug:{width:a,height:o,isFloat:s,stats:ne,skip:Vt,get quality(){return tt},get guard(){return m},get frame(){return zt},get tier(){return tt==="low"?null:K(tt)?F().pass.debug.tier:W(tt)},get half(){return Z?Z.pass:null},get low(){return N},out:w,get targets(){let et=U();return{prep:et.prep,vol2:et.vol2,jfa:et.jfa,field:et.field,out:w}},freeIdle:ve,expire(){for(let et in _)_[et].lastUsed=-1e9;G=-1e9,ut=-1e9,A=-1e9,ve()},jfaSteps:Cu,useLegacy(et){lt!==!!et&&(lt=!!et,Ge())},get legacy(){return lt},get moveHold(){return Q},defineTier(et,Ot){Ot?k[et]={...w0[et],...Ot}:delete k[et],delete S[et],B(et),et==="med"&&D(),Ge()},taps(){if(K(tt))return Z?Z.pass.debug.taps():[];let et=tt==="low"?null:_[tt];if(!et||!s)return[];let Ot=t.createFramebuffer(),Wt=[];t.bindFramebuffer(t.FRAMEBUFFER,Ot);for(let Zt of et.casc){let Jt=Zt.target.width,he=Zt.target.height,ue=new Float32Array(Jt*he*4);t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,Zt.target.tex[Zt.c===0?1:0],0),t.readBuffer(t.COLOR_ATTACHMENT0),t.readPixels(0,0,Jt,he,t.RGBA,t.FLOAT,ue);let ye=0;for(let Yt=Zt.c===0?2:3;Yt<ue.length;Yt+=4)ye+=ue[Yt];Wt.push(Math.round(ye))}return t.bindFramebuffer(t.FRAMEBUFFER,null),t.deleteFramebuffer(Ot),Wt}}};return Le}var rn,w0,ra,Cu,im,sm,lm,cm,fm,Pu,um,hm,Rs,Uu,Qr,ua,g0=Je(()=>{Yn();Du();rn={u_scene:0,u_albedo:1,u_prev:2,u_surf:3,u_vol:4,u_seeds:5,u_field:6,u_upper:7,u_link:8,u_c0:9,u_c0dir:10,u_fieldL:11,u_upperDir:12,u_emit:13,u_skyMap:14},w0={high:{s0:1,L0:1,n:5,wide:!1,fix:"bilinear",overlap:1.5,per:[1,1,2,4,4],ph:[0,0,1,0,2],perMove:[1,1,1,2,2],phMove:[0,0,0,0,1],moveAt:3,maxSteps:[5,10,16,20,28],minStep:[1,1,1.25,1.5,1.75]},med:{half:!0,guard:!1,sub:{s0:1,L0:1,n:5,wide:!1,fix:"bilinear",overlap:1.5,per:[1,1,2,4,4],ph:[0,0,1,0,2],perMove:[1,1,1,2,2],phMove:[0,0,0,0,1],moveAt:2,maxSteps:[5,10,16,20,28],minStep:[1,1,1.25,1.5,1.75]}}},ra=32,Cu=[1,32,16,8,4,2,1],im=[1,16,8,4,2,1],sm=[1,8,4,2,1],lm=12,cm=.25,fm=3,Pu=1,um=0,hm=6,Rs=300,Uu=Object.freeze({}),Qr=new Float32Array(4),ua=(t,e)=>(t%e+e)%e});function ju(t,e,n,r={}){let a=r.pad??1,o=n.width-2*a,s=n.height-2*a,i=!!e.floatTargets,l=Math.min(e.maxTextureSize,8192),c=null,f=null,u=null,h=null,m=new Int32Array(4),d=new Float32Array(2),g=new Float32Array(4),y={tex:null,x:0,y:0,w:0,h:0,rev:0},M=!1;function E(){c||(c=De(t,Ye,dm,"sky.add"),c.use(),t.uniform1i(c.loc.u_tex,0),t.uniform1i(c.loc.u_dir,1),f=De(t,Ye,mm,"sky.resolve"),f.use(),t.uniform1i(f.loc.u_acc,0))}return{ok:i,get map(){return y.tex?y:null},get building(){return M},get bytes(){return(u?u.width*u.height*4:0)+(h?h.width*h.height*8:0)},begin(x,p,b,w,T,O){if(!i||!(b>0&&w>0)||b>l||w>l)return!1;E();let v=!!u&&u.width===b&&u.height===w&&y.x===x&&y.y===p;if(!(!!T&&v&&!!y.tex))u&&(u.width!==b||u.height!==w)&&(u.dispose(),u=null),u||(u=ke(t,{width:b,height:w,attachments:[{}]})),O&&v||(y.tex=null),y.x=x,y.y=p,y.w=b,y.h=w,m[0]=0,m[1]=0,m[2]=b,m[3]=w;else{let N=T,R=Math.max(0,Math.floor(N[0])),j=Math.max(0,Math.floor(N[1]));m[0]=R,m[1]=j,m[2]=Math.max(0,Math.min(b,Math.ceil(N[0]+N[2]))-R),m[3]=Math.max(0,Math.min(w,Math.ceil(N[1]+N[3]))-j)}return h&&(h.width!==b||h.height!==w)&&(h.dispose(),h=null),h||(h=ke(t,{width:b,height:w,attachments:[{internalFormat:t.RGBA16F,format:t.RGBA,type:t.HALF_FLOAT}]})),h.bind(),t.disable(t.BLEND),t.enable(t.SCISSOR_TEST),t.scissor(m[0],m[1],m[2],m[3]),t.clearBufferfv(t.COLOR,0,g),t.disable(t.SCISSOR_TEST),M=!0,!0},add(x,p,b,w,T,O){if(!M||!h||!c)return;let v=b-y.x,Y=w-y.y,N=Math.max(m[0],v),R=Math.max(m[1],Y),j=Math.min(m[0]+m[2],v+o),L=Math.min(m[1]+m[3],Y+s);j<=N||L<=R||(h.bind(),t.enable(t.SCISSOR_TEST),t.scissor(N,R,j-N,L-R),t.enable(t.BLEND),t.blendFunc(t.ONE,t.ONE),c.use(),t.activeTexture(t.TEXTURE1),t.bindTexture(t.TEXTURE_2D,p),t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,x),t.uniform2i(c.loc.u_org,v,Y),d[0]=o,d[1]=s,t.uniform2fv(c.loc.u_view,d),d[0]=1/Math.max(1,T),d[1]=1/Math.max(1,O),t.uniform2fv(c.loc.u_ramp,d),t.uniform1i(c.loc.u_pad,a),je(t),t.disable(t.BLEND),t.disable(t.SCISSOR_TEST))},finish(){if(!M||!h||!u||!f){M=!1;return}u.bind(),t.disable(t.BLEND),t.enable(t.SCISSOR_TEST),t.scissor(m[0],m[1],m[2],m[3]),f.use(),t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,h.tex[0]),je(t),t.disable(t.SCISSOR_TEST),h.dispose(),h=null,M=!1,y.tex=u.tex[0],y.rev=y.rev+1|0},cancel(){h&&(h.dispose(),h=null),M=!1},release(){h&&(h.dispose(),h=null),u&&(u.dispose(),u=null),y.tex=null,y.w=0,y.h=0,M=!1},dispose(){h&&h.dispose(),u&&u.dispose(),h=null,u=null,y.tex=null,M=!1,c&&t.deleteProgram(c.program),f&&t.deleteProgram(f.program),c=null,f=null}}}var Bu,dm,mm,Xu=Je(()=>{Yn();Bu=`#version 300 es
precision highp float;
precision highp int;
precision highp sampler2D;
`,dm=`${Bu}
uniform sampler2D u_tex;      // bakeSky fluence (r = openness), buffer size
uniform sampler2D u_dir;      // bakeSky direction (rg)
uniform ivec2 u_org;          // map texel of view px (0, 0)
uniform vec2 u_view;          // view size in px
uniform vec2 u_ramp;          // 1 / ramp width per axis (px)
uniform int u_pad;            // buffer px of view px 0
out vec4 o;
void main() {
  ivec2 v = ivec2(gl_FragCoord.xy) - u_org;
  vec2 c = vec2(v) + 0.5;
  vec2 e = min(c, u_view - c) * u_ramp;                       // 0 at the edge of the view, 1 inside the ramp
  float w = clamp(e.x, 0.0, 1.0) * clamp(e.y, 0.0, 1.0);
  float op = max(texelFetch(u_tex, v + u_pad, 0).r, 0.0);
  vec2 d = texelFetch(u_dir, v + u_pad, 0).rg;
  o = vec4(op, op * d.x, op * d.y, 1.0) * w;
}
`,mm=`${Bu}
uniform sampler2D u_acc;
out vec4 o;
void main() {
  vec4 a = texelFetch(u_acc, ivec2(gl_FragCoord.xy), 0);
  if (a.a <= 1.0e-6) { o = vec4(0.0, 128.0 / 255.0, 128.0 / 255.0, 0.0); return; }
  float op = a.r / a.a;
  vec2 d = a.r > 1.0e-7 ? a.gb / a.r : vec2(0.0);
  float l = length(d);
  if (l > 1.0) d /= l;
  o = vec4(sqrt(clamp(op, 0.0, 1.0)), (d * 127.0 + 128.0) / 255.0, 1.0);
}
`});function b0(t,e,n){let r=n.width,a=n.height,o=Ve(n.viewWidth||n.width-2,n.viewHeight||n.height-2),s=Math.ceil(r/2),i=Math.ceil(a/2),l=s+1,c=i+1,f=Da(t,e),u={filter:t.LINEAR},h=ke(t,{width:l,height:c,attachments:[u]}),m=ke(t,{width:l,height:c,attachments:[{...f,...u}]}),d=ke(t,{width:l,height:c,attachments:[{...f,...u}]});for(let V of[m,d])t.bindTexture(t.TEXTURE_2D,V.tex[0]),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR_MIPMAP_LINEAR),t.generateMipmap(t.TEXTURE_2D);t.bindTexture(t.TEXTURE_2D,null);let g=ke(t,{width:s,height:i,attachments:[{...f,...u}]}),y=De(t,Ye,ym,"shafts.mask"),M={},E=V=>M[V]||(M[V]=[0,1,2].map(q=>De(t,Ye,Mm(V,q),`shafts.march${q}.${V}`))),x="high",p=V=>Math.max(3,Math.min(12,Math.round(Math.cbrt(V))));E(p(So.high));let b={u_gAux:{tex:null,unit:0},u_gAlbedo:{tex:null,unit:1},u_anchor:new Int32Array(2),u_z:new Float32Array(4),u_glow:new Float32Array(4),u_k:new Float32Array(4),u_midOcc:.15,u_glowB:new Float32Array(4),u_glowC:new Float32Array(2),u_glowD:new Float32Array(4),u_glowE:new Float32Array(2),u_glowPow:1},w={u_src:{tex:null,unit:0},u_srcTexel:new Float32Array([1/l,1/c]),u_anchor:new Float32Array(2),u_fragOff:new Float32Array(2),u_light:new Float32Array(3),u_march:new Float32Array(4),u_soft:0,u_color:new Float32Array(3),u_streak:new Float32Array(4),u_phase:new Float32Array(4),u_ref:new Float32Array(4),u_camera:new Float32Array(2),u_breathe:new Float32Array(2)},T=new Float32Array(13),O=null,v=null,Y=null,N=null,R=null,j=null,L=[];return{render(V){let q=V.env||{},U=q.shafts||{},H=U.streak||{};t.disable(t.BLEND),t.disable(t.DEPTH_TEST),t.disable(t.SCISSOR_TEST),t.disable(t.CULL_FACE),t.disable(t.STENCIL_TEST),t.colorMask(!0,!0,!0,!0);let _=Fe(U.intensity,.75);if(U.enabled===!1||U.enabled===void 0&&!q.shafts||_<=0||!V.gAux)return T[0]=0,V.shaftBeam=T,g.bind(),t.clearColor(0,0,0,0),t.clear(t.COLOR_BUFFER_BIT),t.bindFramebuffer(t.FRAMEBUFFER,null),g.tex[0];let k=V.camera,S=k?Math.floor(k.x):0,I=k?Math.floor(k.y):0,W=U.anchor==="screen",$=W?0:S+1&1,B=W?0:I+1&1,Z=+V.time||0,A=Fe(U.fps,12),F=A>0?Math.floor(Z*A)/A:Z,D=Fe(U.zNear,.5),K=Math.max(Fe(U.zFar,.95),D+.01),rt=Math.min(1,Math.max(0,Fe(U.occlusion,.4))),Mt=rt*rt*Os,St=Math.min(Os,1/Math.max(1,Fe(U.sourceDepth,20*o))),Nt=U.source||q.sky&&q.sky.glow||null,It=q.well&&typeof q.well.x=="number"?q.well:null,At=It?Fe(It.parallax,.25):0,tt=V.cameraF?+V.cameraF.x||0:S,zt=It?Math.floor(tt*At):0,at=V.cameraF?+V.cameraF.y||0:I,dt=It&&typeof It.y=="number"?It.y-Math.floor(at*At)+1:0;b.u_gAux.tex=V.gAux,b.u_gAlbedo.tex=V.gAlbedo||V.gAux,b.u_anchor[0]=$,b.u_anchor[1]=B,b.u_z[0]=D,b.u_z[1]=K,b.u_z[2]=Fe(U.zFrame,.2),b.u_z[3]=Math.max(0,Fe(U.farGain,.9));let vt=Nt?Fe(Nt.radius,.6):.6;b.u_glow[0]=It?It.x-zt+1:(Nt?Fe(Nt.x,.5):.5)*r,b.u_glow[1]=dt+(Nt?Fe(Nt.y,0):0)*a,b.u_glow[2]=1/Math.max(1,vt*a),b.u_glow[3]=Nt||It?Math.min(1,Math.max(0,Fe(U.glowWeight,1))):0,b.u_glowB[0]=1/Math.max(1,(Nt?Fe(Nt.radiusY,vt):vt)*a),b.u_glowPow=Math.min(4,Math.max(.5,Nt?Fe(Nt.power,1):1));let kt=U.sources&&U.sources.length?U.sources[0]:null;if(kt&&b.u_glow[3]>0){let C=Fe(kt.radius,.3);b.u_glowB[1]=Math.max(0,Fe(kt.weight,.5)),b.u_glowB[2]=typeof kt.worldX=="number"?kt.worldX-Math.floor(tt*(At||.25))+1:Fe(kt.x,.5)*r,b.u_glowB[3]=typeof kt.worldY=="number"?kt.worldY-Math.floor(at*(At||.25))+1:Fe(kt.y,0)*a,b.u_glowC[0]=1/Math.max(1,C*a),b.u_glowC[1]=1/Math.max(1,Fe(kt.radiusY,C)*a)}else b.u_glowB[1]=0;let $t=U.sources&&U.sources.length>1?U.sources[1]:null;if($t&&b.u_glow[3]>0){let C=Fe($t.radius,.3);b.u_glowD[0]=Math.max(0,Fe($t.weight,.5)),b.u_glowD[1]=typeof $t.worldX=="number"?$t.worldX-Math.floor(tt*(At||.25))+1:Fe($t.x,.5)*r,b.u_glowD[2]=typeof $t.worldY=="number"?$t.worldY-Math.floor(at*(At||.25))+1:Fe($t.y,0)*a,b.u_glowE[0]=1/Math.max(1,C*a),b.u_glowE[1]=1/Math.max(1,Fe($t.radiusY,C)*a)}else b.u_glowD[0]=0;b.u_k[0]=Mt,b.u_k[1]=St,b.u_k[2]=V.gAlbedo?Math.max(0,Fe(U.skyLum,0)):0,b.u_k[3]=1/Os,b.u_midOcc=Math.max(0,Fe(U.midOcclusion,.15)),h.bind(),y.use(),y.set(b),je(t);let xt=p(Fe(U.samples,So[V.quality]||So[x]||So.high)),Gt=E(xt),lt=Math.max(8,Fe(U.density,1.5)*a)/(xt*xt*xt),ht=Math.log(Math.min(1,Math.max(.5,Fe(U.decay,.985))))*32/a,ct=U.mode?U.mode==="radial":!!U.origin;if(ct){let C=U.origin||vm;w.u_light[0]=Fe(C[0],.5)*r,w.u_light[1]=Fe(C[1],-.35)*a,w.u_light[2]=1}else{let C=U.dir||q.sun&&q.sun.dir||km,G=+C[0]||0,ut=+C[1]||0,Dt=Math.hypot(G,ut);Dt<1e-6?(G=0,ut=1):(G/=Dt,ut/=Dt),w.u_light[0]=-G,w.u_light[1]=-ut,w.u_light[2]=0}w.u_anchor[0]=$,w.u_anchor[1]=B;let ot=U.color||Am,ft=_*pm;w.u_color[0]=Fe(ot[0],1)*ft,w.u_color[1]=Fe(ot[1],1)*ft,w.u_color[2]=Fe(ot[2],1)*ft;let mt=Math.max(3,H.count>0?r/H.count:Fe(H.scale,36*o));w.u_streak[0]=1/mt,w.u_streak[1]=Math.min(1,Math.max(0,Fe(H.contrast,.26))),w.u_streak[2]=Math.max(0,Fe(U.noise,0)),w.u_streak[3]=Math.max(0,Fe(U.motes,0));let wt=nr(q,Fe(H.speed,0))*F/mt+(It?0:S*Fe(H.parallax,.1)/mt),jt=Fe(H.sway,0)>0?Fe(H.sway,0)*Math.sin(6.2831853*Z/Math.max(1,Ao(q,Fe(H.swayPeriod,24))))/mt:0;w.u_phase[0]=wt+jt+3.7,w.u_phase[1]=-wt*1.7+jt*2.37+31.7,w.u_phase[2]=wt*.45+jt*.41+7.3,w.u_phase[3]=nr(q,F*.06),w.u_ref[0]=ct?Math.max(60,Math.hypot(w.u_light[0]-r/2,w.u_light[1]-a/2)):1,w.u_ref[1]=It?b.u_glow[0]:r/2,w.u_ref[2]=a/2,w.u_ref[3]=Z,w.u_breathe[0]=Math.max(0,Fe(H.breathe,0)),w.u_breathe[1]=6.2831853*Z/Math.max(.5,Ao(q,Fe(H.breathePeriod,6.5))),T[0]=1,T[1]=w.u_streak[0],T[2]=w.u_phase[0],T[3]=w.u_phase[1],T[4]=w.u_phase[2],T[5]=w.u_light[0],T[6]=w.u_light[1],T[7]=w.u_ref[1],T[8]=w.u_ref[2],T[9]=w.u_light[2],T[10]=w.u_ref[0],T[11]=w.u_breathe[0],T[12]=w.u_breathe[1],V.shaftBeam=T,w.u_camera[0]=S,w.u_camera[1]=I;let nt=Math.max(0,Fe(U.softness,.4));w.u_soft=nt;let Ct=lt;for(let C=0;C<3;C++){let G=C===0?m:C===1?d:g;w.u_src.tex=C===0?h.tex[0]:C===1?m.tex[0]:d.tex[0],w.u_fragOff[0]=C===2?0:-$,w.u_fragOff[1]=C===2?0:-B,w.u_march[0]=Ct,w.u_march[1]=Math.exp(ht*Ct),w.u_march[2]=1-Math.exp(-St*lt),w.u_march[3]=Os,G.bind(),Gt[C].use(),Gt[C].set(w),je(t),C<2&&nt>0&&(t.bindTexture(t.TEXTURE_2D,G.tex[0]),t.generateMipmap(t.TEXTURE_2D)),Ct*=xt}return t.activeTexture(t.TEXTURE1),t.bindTexture(t.TEXTURE_2D,null),t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,null),t.bindFramebuffer(t.FRAMEBUFFER,null),g.tex[0]},outWidth:s,outHeight:i,canFreeze:!!e.floatTargets,freezeBegin(V){let q=1,U=0,H=[];for(let _ of V)H.push(U),q=Math.max(q,_.w),U+=_.h+_m;return U=Math.max(1,U),(!O||O.width!==q||O.height!==U)&&(O&&O.dispose(),O=ke(t,{width:q,height:U,attachments:[{...f,...u}]})),(!v||v.width!==q||v.height!==U)&&(v&&v.dispose(),v=ke(t,{width:q,height:U,attachments:[{...f},{...f}]})),(!Y||Y.width!==q||Y.height!==U)&&(Y&&Y.dispose(),Y=ke(t,{width:q,height:U,attachments:[{...f}]})),R||(R=De(t,Ye,wm,"shafts.freezeAdd"),N=De(t,Ye,gm,"shafts.freezeMax"),j=De(t,Ye,bm,"shafts.freezeEnd")),L=V.map((_,k)=>({y:H[k],w:_.w,h:_.h})),t.disable(t.SCISSOR_TEST),t.disable(t.BLEND),t.clearColor(0,0,0,0),v.bind(),t.clear(t.COLOR_BUFFER_BIT),Y.bind(),t.clear(t.COLOR_BUFFER_BIT),t.bindFramebuffer(t.FRAMEBUFFER,null),H},freezeAdd(V,q,U){let H=L[V];!v||!R||!H||(v.bind(),t.enable(t.SCISSOR_TEST),t.scissor(0,H.y,H.w,H.h),t.enable(t.BLEND),t.blendFunc(t.ONE,t.ONE),t.useProgram(R.program),t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,g.tex[0]),t.uniform1i(R.loc.u_src,0),t.uniform2i(R.loc.u_off,q,H.y+U),je(t),Y&&N&&(Y.bind(),t.scissor(0,H.y,H.w,H.h),t.blendEquation(t.MAX),t.useProgram(N.program),t.uniform1i(N.loc.u_src,0),t.uniform2i(N.loc.u_off,q,H.y+U),je(t),t.blendEquation(t.FUNC_ADD)),t.disable(t.BLEND),t.disable(t.SCISSOR_TEST),t.bindTexture(t.TEXTURE_2D,null),t.bindFramebuffer(t.FRAMEBUFFER,null))},freezeEnd(V,q=.15,U=.6){if(!(!v||!O||!j||!Y)){O.bind(),t.disable(t.BLEND),t.disable(t.SCISSOR_TEST),t.clearColor(0,0,0,0),t.clear(t.COLOR_BUFFER_BIT),t.useProgram(j.program),t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,v.tex[0]),t.activeTexture(t.TEXTURE1),t.bindTexture(t.TEXTURE_2D,v.tex[1]),t.activeTexture(t.TEXTURE2),t.bindTexture(t.TEXTURE_2D,Y.tex[0]),t.uniform1i(j.loc.u_sum,0),t.uniform1i(j.loc.u_cnt,1),t.uniform1i(j.loc.u_max,2),t.uniform2f(j.loc.u_range,q,Math.max(U,q+.001)),t.enable(t.SCISSOR_TEST);for(let H=0;H<L.length;H++){let _=L[H];t.scissor(0,_.y,_.w,_.h),t.uniform1f(j.loc.u_peak,V?Math.min(1,Math.max(0,+V[H]||0)):0),je(t)}t.disable(t.SCISSOR_TEST),t.activeTexture(t.TEXTURE2),t.bindTexture(t.TEXTURE_2D,null),t.activeTexture(t.TEXTURE1),t.bindTexture(t.TEXTURE_2D,null),t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,null),t.bindFramebuffer(t.FRAMEBUFFER,null)}},freezeRelease(){v&&(v.dispose(),v=null),Y&&(Y.dispose(),Y=null),L=[]},get frozenTexture(){return O?O.tex[0]:null},get frozenWidth(){return O?O.width:0},get frozenHeight(){return O?O.height:0},setQuality(V){x=V in So?V:"high",E(p(So[x]))},get maskTexture(){return h.tex[0]},dispose(){h.dispose(),m.dispose(),d.dispose(),g.dispose(),O&&(O.dispose(),O=null),v&&(v.dispose(),v=null),Y&&(Y.dispose(),Y=null),N&&t.deleteProgram(N.program),R&&t.deleteProgram(R.program),j&&t.deleteProgram(j.program),t.deleteProgram(y.program);for(let V in M)for(let q of M[V])t.deleteProgram(q.program)}}}var So,Os,pm,xm,ym,Mm,wm,gm,bm,_m,vm,km,Am,Fe,_0=Je(()=>{Yn();Nr();fe();So={high:512,med:216,low:125},Os=1,pm=.4,xm=`
uint hashu(ivec2 p) {
  uint h = (uint(p.x) * 0x27d4eb2du) ^ (uint(p.y) * 0x165667b1u);
  h ^= h >> 15; h *= 0x2c1b3c6du; h ^= h >> 12; h *= 0x297a2d39u; h ^= h >> 15;
  return h;
}
float h21(ivec2 p) { return float(hashu(p) >> 8) * (1.0 / 16777216.0); }
float vnoise1(float x) {
  float i = floor(x), u = x - i; u = u * u * (3.0 - 2.0 * u);
  return mix(h21(ivec2(int(i), 77)), h21(ivec2(int(i) + 1, 77)), u);
}
float vnoise2(vec2 p) {
  ivec2 i = ivec2(floor(p)); vec2 u = fract(p); u = u * u * (3.0 - 2.0 * u);
  return mix(mix(h21(i), h21(i + ivec2(1, 0)), u.x), mix(h21(i + ivec2(0, 1)), h21(i + ivec2(1, 1)), u.x), u.y);
}`,ym=`#version 300 es
precision highp float; precision highp int; precision highp sampler2D;
uniform sampler2D u_gAux;
uniform sampler2D u_gAlbedo;
uniform ivec2 u_anchor;      // world-anchoring offset (0/1 per axis)
uniform vec4  u_z;           // x zNear, y zFar, z zFrame, w farGain
uniform vec4  u_glow;        // xy centre (buffer px), z 1/radius x (px), w glow weight
uniform vec4  u_glowB;       // x 1/radius y (px), y weight of source 2 (0 = none), zw centre of source 2 (buffer px)
uniform vec2  u_glowC;       // source 2: 1/radius x, 1/radius y
uniform vec4  u_glowD;       // source 3 (a third sky gap): x weight (0 = none), yz centre (buffer px)
uniform vec2  u_glowE;       // source 3: 1/radius x, 1/radius y
uniform float u_glowPow;     // exponent on d\xB2: 1 = gaussian, 2 = flat-topped with steeper sides
uniform vec4  u_k;           // x kOcc, y kSky, z skyLum, w 1/KMAX
uniform float u_midOcc;      // extinction scale of layers inside the volume
out vec4 o_color;
void main() {
  ivec2 size = textureSize(u_gAux, 0);
  ivec2 base = ivec2(gl_FragCoord.xy) * 2 - u_anchor;
  float S = 0.0, K = 0.0;
  for (int j = 0; j < 2; j++) for (int i = 0; i < 2; i++) {
    ivec2 p = clamp(base + ivec2(i, j), ivec2(0), size - 1);
    float z = texelFetch(u_gAux, p, 0).r;
    if (z < 0.002) z = 1.0;                                   // empty = sky
    vec2 d = (vec2(p) + 0.5 - u_glow.xy) * vec2(u_glow.z, u_glowB.x);
    float gs = exp(-pow(dot(d, d), u_glowPow));
    if (u_glowB.y > 0.0) { vec2 d2 = (vec2(p) + 0.5 - u_glowB.zw) * u_glowC; gs = min(gs + u_glowB.y * exp(-dot(d2, d2)), 1.0); }
    if (u_glowD.x > 0.0) { vec2 d3 = (vec2(p) + 0.5 - u_glowD.yz) * u_glowE; gs = min(gs + u_glowD.x * exp(-dot(d3, d3)), 1.0); }
    float g = mix(1.0, gs, u_glow.w);
    if (u_k.z > 0.0) {
      vec3 a = texelFetch(u_gAlbedo, p, 0).rgb;
      g *= mix(1.0, dot(a * a, vec3(0.2126, 0.7152, 0.0722)), u_k.z);
    }
    if (z >= u_z.y) { S += g; K += u_k.y; }
    else if (z > u_z.x) {
      float r = (z - u_z.x) / (u_z.y - u_z.x);
      S += g * u_z.w * r * r; K += u_k.x * u_midOcc * (1.0 - r) * (1.0 - r);
    } else if (z >= u_z.z) { K += u_k.x; }
  }
  o_color = vec4(S * 0.25, sqrt(K * 0.25 * u_k.w), 0.0, 1.0);
}`,Mm=(t,e)=>`#version 300 es
precision highp float; precision highp int; precision highp sampler2D;
#define TAPS ${t}
uniform sampler2D u_src;      // mask (stage 0) or (L, T) of the previous stage
uniform vec2  u_srcTexel;     // 1 / size of the anchored half-res textures
uniform vec2  u_anchor;       // world-anchoring offset of those textures (buffer px)
uniform vec2  u_fragOff;      // buffer px = gl_FragCoord.xy * 2 + u_fragOff
uniform vec3  u_light;        // radial: xy = origin (buffer px), z = 1 \xB7 parallel: xy = unit vector toward the light, z = 0
uniform vec4  u_march;        // x step (px), y decay per tap, z emission per tap (stage 0), w KMAX
uniform float u_soft;         // penumbra: cone width per px of distance (stages 1, 2 read mips)
${e===2?`
uniform vec3  u_color;        // colour \xD7 intensity
uniform vec4  u_streak;       // x 1/scale, y contrast, z dust amount, w motes amount
uniform vec4  u_phase;        // xyz = beam octave phases, w = dust phase
uniform vec4  u_ref;          // x reference radius (px), yz = lateral origin of the beam pattern (px), w time (s)
uniform vec2  u_breathe;      // x amplitude, y phase (2\u03C0 t / period)
uniform vec2  u_camera;
${xm}`:""}
out vec4 o_color;
void main() {
  vec2 bufPx = gl_FragCoord.xy * 2.0 + u_fragOff;
  vec2 toL; float maxT;
  if (u_light.z > 0.5) { vec2 d = u_light.xy - bufPx; maxT = length(d); toL = d / max(maxT, 1.0e-3); }
  else { toL = u_light.xy; maxT = 1.0e9; }
  float L = 0.0, T = 1.0, w = 1.0;
  for (int j = 0; j < TAPS; j++) {
    float t = (float(j)${e===0?" + 0.5":""}) * u_march.x;
    if (t > maxT) break;
${e===0?`
    vec4 s = textureLod(u_src, (bufPx + toL * t + u_anchor) * 0.5 * u_srcTexel, 0.0);`:`
    // cone: segments farther from the pixel are read from a wider footprint (mip) \u2192 penumbrae widen with distance
    float lod = j == 0 ? 0.0 : log2(max(u_soft * (t + 0.5 * u_march.x), 1.0));
    vec4 s = textureLod(u_src, (bufPx + toL * t + u_anchor) * 0.5 * u_srcTexel, lod);`}
${e===0?`
    L += T * w * s.r * u_march.z;
    T *= exp(-s.g * s.g * u_march.w * u_march.x);`:`
    L += T * w * s.r;
    T *= s.g;`}
    w *= u_march.y;
  }
${e===2?`
  // ---- beam structure: 1D noise of the lateral coordinate (constant along each ray)
  float a, r;
  if (u_light.z > 0.5) { vec2 rel = bufPx - u_light.xy; r = length(rel); a = atan(rel.x, rel.y) * u_ref.x; }
  else { vec2 rel = bufPx - u_ref.yz; a = dot(rel, vec2(-toL.y, toL.x)); r = 400.0 - dot(rel, toL); }
  a *= u_streak.x;
  float b = 0.46 * vnoise1(a + u_phase.x) + 0.24 * vnoise1(a * 2.37 + u_phase.y) + 0.30 * vnoise1(a * 0.41 + u_phase.z);
  float beam = smoothstep(0.30, 0.70, b);
  float f = 1.0 + u_streak.y * (beam * 2.0 - 1.0);
  // per-beam breathing: same slow period everywhere, phase varies smoothly across the beams
  if (u_breathe.x > 0.0) f *= 1.0 + u_breathe.x * sin(u_breathe.y + 12.566 * vnoise1(a * 0.37 + 5.3));
  // ---- dust density: very low frequency, sliding slowly down the beams
  f *= 1.0 + u_streak.z * (vnoise2(vec2(a * 0.7 + 9.0, r * 0.009 - u_phase.w)) - 0.5) * 1.6;
  // ---- motes: sparse soft specks that twinkle inside the light
  float m = 0.0;
  if (u_streak.w > 0.0) {
    vec2 mp = (bufPx + u_camera * 0.6 + vec2(sin(u_ref.w * 0.23) * 3.0, -u_ref.w * 1.6)) / 11.0;
    ivec2 ci = ivec2(floor(mp)); float hs = h21(ci);
    if (hs < 0.28) {
      vec2 c = 0.2 + 0.6 * vec2(h21(ci + ivec2(13, 57)), h21(ci + ivec2(91, 7)));
      float tw = 0.5 + 0.5 * sin(u_ref.w * (0.7 + hs * 7.0) + hs * 140.0);
      m = smoothstep(1.7, 0.4, length(fract(mp) - c) * 11.0) * tw * tw * tw * u_streak.w * 3.0;
    }
  }
  o_color = vec4(u_color * max(L * (f + m), 0.0), L);`:`
  o_color = vec4(L, T, 0.0, 1.0);`}
}`;wm=`#version 300 es
precision highp float; precision highp int; precision highp sampler2D;
uniform sampler2D u_src;
uniform ivec2 u_off;         // atlas texel of the render's texel (0, 0)
layout(location = 0) out vec4 o_sum;
layout(location = 1) out vec4 o_cnt;
void main() {
  ivec2 t = ivec2(gl_FragCoord.xy) - u_off;
  ivec2 size = textureSize(u_src, 0);
  if (t.x < 0 || t.y < 0 || t.x >= size.x || t.y >= size.y) discard;
  o_sum = texelFetch(u_src, t, 0);
  o_cnt = vec4(1.0);
}`,gm=`#version 300 es
precision highp float; precision highp int; precision highp sampler2D;
uniform sampler2D u_src;
uniform ivec2 u_off;
out vec4 o_color;
void main() {
  ivec2 t = ivec2(gl_FragCoord.xy) - u_off;
  ivec2 size = textureSize(u_src, 0);
  if (t.x < 0 || t.y < 0 || t.x >= size.x || t.y >= size.y) discard;
  o_color = texelFetch(u_src, t, 0);
}`,bm=`#version 300 es
precision highp float; precision highp int; precision highp sampler2D;
uniform sampler2D u_sum;
uniform sampler2D u_cnt;
uniform sampler2D u_max;
uniform float u_peak;
uniform vec2 u_range;        // share of its cameras a layer pixel must be lit in: below x it keeps the mean, above y the peak
out vec4 o_color;
void main() {
  ivec2 t = ivec2(gl_FragCoord.xy);
  float n = texelFetch(u_cnt, t, 0).r;
  vec4 mean = n > 0.5 ? texelFetch(u_sum, t, 0) / n : vec4(0.0);
  vec4 mx = max(texelFetch(u_max, t, 0), mean);
  // mean / max = how steadily this layer pixel is lit over the cameras that show it: a pixel lit at most of them
  // takes its brightest moment, one the light only brushes past keeps the low average (the union stays narrow)
  float r = mx.a > 1.0e-5 ? mean.a / mx.a : 0.0;
  o_color = mix(mean, mx, u_peak * smoothstep(u_range.x, u_range.y, r));
}`,_m=2,vm=[.5,-.35],km=[.35,.94],Am=[1,1,1],Fe=(t,e)=>typeof t=="number"&&Number.isFinite(t)?t:e});function k0(t,e,n){let r=n.depth||xn,a=n.width,o=n.height,s=Ve(n.viewWidth||n.width-2,n.viewHeight||n.height-2),i=Math.min(1,s),l=Math.ceil((a+8)/8)*8,c=Math.ceil((o+8)/8)*8,f=[{...Da(t,e),filter:t.LINEAR}];if(e.floatTargets)try{let A=[{internalFormat:t.R11F_G11F_B10F,format:t.RGB,type:t.UNSIGNED_INT_10F_11F_11F_REV,filter:t.LINEAR}];ke(t,{width:4,height:4,attachments:A}).dispose(),f=A}catch{}let u=(A,F)=>ke(t,{width:A,height:F,attachments:f}),h=u(l/2,c/2),m=u(l/4,c/4),d=u(l/8,c/8),g=u(l/2,c/2),y=u(a,o),M=u(l/4,c/4),E=new Float32Array([2/l,2/c]),x=new Float32Array([4/l,4/c]),p=new Float32Array([8/l,8/c]),b=De(t,Ye,Tm,"bloom.extract"),w=De(t,Ye,Sm,"bloom.down"),T=De(t,Ye,Em,"bloom.downblur"),O=De(t,Ye,zm,"bloom.combine"),v=De(t,Ye,Lm,"bloom.resolve"),Y=De(t,Ye,Fm,"bloom.glow"),N=new Float32Array([1/l,1/c,0,0]),R=new Float32Array(2),j={u_src:{tex:null,unit:0},u_srcTexel:null,u_spread:1,u_thr:new Float32Array(2),u_vsize:new Float32Array([l,c,0,0]),u_winN:0,u_win:new Float32Array(v0*4)},L=De(t,Ye,Rm,"bloom.quant"),V={internalFormat:t.R8,format:t.RED,type:t.UNSIGNED_BYTE,filter:t.NEAREST},q=null;try{q=[ke(t,{width:a,height:o,attachments:[f[0],V]}),ke(t,{width:a,height:o,attachments:[f[0],V]})]}catch{q=null}let U=0,H=NaN,_=NaN,k={u_src:{tex:y.tex[0],unit:0},u_prev:{tex:null,unit:1},u_shift:new Int32Array(2),u_q:new Float32Array(3),u_glow:{tex:M.tex[0],unit:2},u_glowP:N,u_glowAnchor:R,u_gAux:{tex:null,unit:3},u_dw:new Float32Array(4),u_gsd:0,u_clsAnchor:new Int32Array(qe*2),u_clsZ:new Float32Array(qe).fill(-10),u_clsWorld:0,u_clsSky:-1,u_clsCount:1},S=Math.round(r.behind*255)+.5,I={u_hdr:{tex:null,unit:0},u_gAux:{tex:null,unit:1},u_anchor:new Int32Array(2),u_p:new Float32Array(4),u_max:6},W={u_src:{tex:null,unit:0},u_srcTexel:E,u_spread:1,u_anchor:new Float32Array(2)},$={u_src:W.u_src,u_srcTexel:E,u_anchor:W.u_anchor,u_addGlow:0,u_glow:{tex:M.tex[0],unit:2},u_glowP:N,u_glowAnchor:R},B={u_l1:{tex:h.tex[0],unit:0},u_l2:{tex:m.tex[0],unit:1},u_l3:{tex:d.tex[0],unit:2},u_t1:E,u_t2:x,u_t3:p,u_w:new Float32Array(3)},Z=()=>(y.bind(),t.clearColor(0,0,0,0),t.clear(t.COLOR_BUFFER_BIT),t.bindFramebuffer(t.FRAMEBUFFER,null),y.tex[0]);return{render(A,F){let D=A.env||{},K=D.bloom||{};t.disable(t.BLEND),t.disable(t.DEPTH_TEST),t.disable(t.SCISSOR_TEST),t.disable(t.CULL_FACE),t.disable(t.STENCIL_TEST),t.colorMask(!0,!0,!0,!0);let rt=Sn(K.intensity,1.6);if(K.enabled===!1||rt<=0||!F||!A.gAux)return Z();let Mt=A.camera,St=Mt?Math.floor(Mt.x):0,Nt=Mt?Math.floor(Mt.y):0,It=((St-1)%8+8)%8,At=((Nt-1)%8+8)%8;I.u_hdr.tex=F,I.u_gAux.tex=A.gAux,I.u_anchor[0]=It,I.u_anchor[1]=At,I.u_p[0]=Sn(K.threshold,.95),I.u_p[1]=1/Math.max(.001,Sn(K.knee,.5)),I.u_p[2]=Math.max(0,Sn(K.emissive,.8)),I.u_p[3]=Math.max(0,Sn(K.sky,.1)),I.u_max=Math.max(.1,Sn(K.max,6)),h.bind(),b.use(),b.set(I),je(t),t.activeTexture(t.TEXTURE1),t.bindTexture(t.TEXTURE_2D,null);let tt=Math.max(0,Sn(K.halo,.1));W.u_src.tex=h.tex[0],W.u_srcTexel=E,m.bind(),w.use(),w.set(W),je(t),W.u_src.tex=m.tex[0],W.u_srcTexel=x,W.u_spread=Math.min(40,Math.max(8*i,Sn(K.radius,10*s)))/22,d.bind(),T.use(),T.set(W),je(t);let zt=K.glow||Om,at=Math.max(0,Sn(zt.gain,1.8))*rt;if(N[2]=at,R[0]=It,R[1]=At,at>0){j.u_src.tex=m.tex[0],j.u_srcTexel=x,j.u_spread=Math.min(40,Math.max(6*i,Sn(zt.radius,8*s)))/11.2,j.u_thr[0]=Math.max(0,Sn(zt.threshold,.02)),j.u_thr[1]=1/Math.max(.001,Sn(zt.knee,.04)),j.u_vsize[2]=It,j.u_vsize[3]=At;let kt=0,$t=zt.points===!1?null:A.lights,xt=Math.max(4,Sn(zt.window,10*s)),Gt=A.pointRampFrame===A.frame;if($t)for(let Q=0;Q<$t.length&&kt<v0;Q++){let lt=$t[Q];if(lt.kind!==1||lt.soft||!(lt.intensity>0)||lt.x<-48||lt.y<-48||lt.x>a+48||lt.y>o+48)continue;let ht=kt*4,ct=Math.min(2.5,Math.max(.5,lt.radius/96));j.u_win[ht]=lt.x,j.u_win[ht+1]=lt.y,j.u_win[ht+2]=xt*ct,j.u_win[ht+3]=Math.min(1,lt.intensity)*(Gt&&typeof lt.ramp=="number"?lt.ramp:1),kt++}j.u_winN=kt,$t&&kt===0?N[2]=0:(M.bind(),Y.use(),Y.set(j),je(t))}let dt=Math.max(0,Sn(K.tight,1.4));B.u_w[0]=rt*dt*.6,B.u_w[1]=rt*dt*.9,B.u_w[2]=rt*tt*Im,g.bind(),O.use(),O.set(B),je(t),t.activeTexture(t.TEXTURE2),t.bindTexture(t.TEXTURE_2D,null),t.activeTexture(t.TEXTURE1),t.bindTexture(t.TEXTURE_2D,null);let vt=Math.max(0,Sn(K.quant,.05));if(W.u_src.tex=g.tex[0],W.u_srcTexel=E,W.u_anchor[0]=It,W.u_anchor[1]=At,$.u_addGlow=vt>0&&q?0:1,y.bind(),v.use(),v.set($),je(t),t.activeTexture(t.TEXTURE2),t.bindTexture(t.TEXTURE_2D,null),A.bloomQuantized=!1,vt>0&&q){let kt=q[U],$t=q[1-U],xt=St-H,Gt=Nt-_,Q=!(Math.abs(xt)<=64&&Math.abs(Gt)<=64);k.u_prev.tex=$t.tex[1],k.u_shift[0]=Q?1e4:xt,k.u_shift[1]=Q?0:Gt,k.u_q[0]=vt,k.u_q[1]=Math.min(.45,Math.max(0,Sn(K.hyst,.2))),k.u_q[2]=Sn(K.half,0)>0?1:0;let lt=A.cls;return k.u_gAux.tex=A.gAux,k.u_dw[0]=lt?Math.min(1,Math.max(0,Sn(K.ditherFar,0))):0,k.u_dw[1]=lt?Math.min(1,Math.max(0,Sn(K.dither,0))):0,k.u_dw[2]=lt&&N[2]>0?Math.max(0,Sn(zt.step,0)):0,k.u_dw[3]=S,k.u_gsd=Math.min(1,Math.max(0,Sn(zt.stepDither,0))),lt&&(k.u_clsAnchor=lt.anchor,k.u_clsZ=lt.z,k.u_clsWorld=lt.world,k.u_clsSky=lt.sky,k.u_clsCount=lt.count),kt.bind(),L.use(),L.set(k),je(t),H=St,_=Nt,U=1-U,A.bloomQuantized=!0,t.activeTexture(t.TEXTURE3),t.bindTexture(t.TEXTURE_2D,null),t.activeTexture(t.TEXTURE2),t.bindTexture(t.TEXTURE_2D,null),t.activeTexture(t.TEXTURE1),t.bindTexture(t.TEXTURE_2D,null),t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,null),t.bindFramebuffer(t.FRAMEBUFFER,null),kt.tex[0]}return t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,null),t.bindFramebuffer(t.FRAMEBUFFER,null),y.tex[0]},resetHistory(){H=NaN,_=NaN},dispose(){for(let A of[h,m,d,M,g,y])A.dispose();if(q)for(let A of q)A.dispose();for(let A of[b,w,T,O,v,L,Y])t.deleteProgram(A.program)}}}var Jr,Tm,Sm,Em,zm,v0,Fm,qu,Lm,Rm,Im,Om,Sn,A0=Je(()=>{Yn();Pa();Kr();fn();fe();Jr=`#version 300 es
precision highp float; precision highp int; precision highp sampler2D;
`,Tm=Jr+`
uniform sampler2D u_hdr;
uniform sampler2D u_gAux;
uniform ivec2 u_anchor;      // world-anchoring offset 0..7
uniform vec4  u_p;           // x threshold, y 1/knee, z emissive weight, w sky weight
uniform float u_max;
out vec4 o_color;
void main() {
  ivec2 size = textureSize(u_gAux, 0);
  ivec2 base = ivec2(gl_FragCoord.xy) * 2 - u_anchor;
  vec3 acc = vec3(0.0);
  for (int j = 0; j < 2; j++) for (int i = 0; i < 2; i++) {
    ivec2 p = base + ivec2(i, j);
    if (p.x < 0 || p.y < 0 || p.x >= size.x || p.y >= size.y) continue;
    vec3 c = textureLod(u_hdr, (vec2(p) + 0.5) / vec2(size), 0.0).rgb;
    vec2 ze = texelFetch(u_gAux, p, 0).rg;
    float lum = dot(c, vec3(0.2126, 0.7152, 0.0722));
    float k = clamp((lum - u_p.x) * u_p.y, 0.0, 1.0);
    float w = max(k * k * (3.0 - 2.0 * k), clamp(ze.g * u_p.z, 0.0, 1.0));
    if (ze.r > 0.985 || ze.r < 0.002) w *= u_p.w;
    acc += min(max(c, vec3(0.0)), vec3(u_max)) * w;
  }
  o_color = vec4(acc * 0.25, 1.0);
}`,Sm=Jr+`
uniform sampler2D u_src;
uniform vec2 u_srcTexel;
out vec4 o_color;
void main() {
  vec2 uv = gl_FragCoord.xy * 2.0 * u_srcTexel;
  vec3 c = textureLod(u_src, uv, 0.0).rgb * 4.0;
  c += textureLod(u_src, uv + vec2(-1.0, -1.0) * u_srcTexel, 0.0).rgb;
  c += textureLod(u_src, uv + vec2( 1.0, -1.0) * u_srcTexel, 0.0).rgb;
  c += textureLod(u_src, uv + vec2(-1.0,  1.0) * u_srcTexel, 0.0).rgb;
  c += textureLod(u_src, uv + vec2( 1.0,  1.0) * u_srcTexel, 0.0).rgb;
  o_color = vec4(c * 0.125, 1.0);
}`,Em=Jr+`
uniform sampler2D u_src;     // L2
uniform vec2 u_srcTexel;
uniform float u_spread;      // kernel scale (1 = \u03C3 \u2248 2.8 source texels \u2248 11 px)
out vec4 o_color;
const float WGT[5] = float[5](1.0, 0.775, 0.361, 0.101, 0.017);   // exp(-k\xB2 \xB7 0.255)
void main() {
  vec2 uv = gl_FragCoord.xy * 2.0 * u_srcTexel, d = u_srcTexel * 2.0 * u_spread;
  vec3 c = vec3(0.0); float ws = 0.0;
  for (int j = -4; j <= 4; j++) for (int i = -4; i <= 4; i++) {
    float w = WGT[abs(i)] * WGT[abs(j)];
    c += textureLod(u_src, uv + vec2(float(i), float(j)) * d, 0.0).rgb * w; ws += w;
  }
  o_color = vec4(c / ws, 1.0);
}`,zm=Jr+`
uniform sampler2D u_l1;
uniform sampler2D u_l2;
uniform sampler2D u_l3;
uniform vec2 u_t1;           // texel sizes of the three levels
uniform vec2 u_t2;
uniform vec2 u_t3;
uniform vec3 u_w;            // weights: tight L1, tight L2, halo L3 (intensity folded in)
out vec4 o_color;
vec3 tap4(sampler2D s, vec2 uv, vec2 h) {   // 4 bilinear taps at \xB1half a texel = 3\xD73 tent
  return 0.25 * (textureLod(s, uv + vec2(-h.x, -h.y), 0.0).rgb + textureLod(s, uv + vec2(h.x, -h.y), 0.0).rgb
               + textureLod(s, uv + vec2(-h.x, h.y), 0.0).rgb + textureLod(s, uv + vec2(h.x, h.y), 0.0).rgb);
}
void main() {
  vec2 uv = gl_FragCoord.xy * u_t1;
  vec3 c = tap4(u_l1, uv, u_t1 * 0.5) * u_w.x + tap4(u_l2, uv, u_t2 * 0.5) * u_w.y + tap4(u_l3, uv, u_t3 * 0.5) * u_w.z;
  o_color = vec4(c, 1.0);
}`,v0=6,Fm=Jr+`#define GLOW_LIGHTS ${v0}

uniform sampler2D u_src;     // L2
uniform vec2 u_srcTexel;
uniform float u_spread;
uniform vec2 u_thr;          // soft threshold on the luminance of L2: x = start, y = 1 / width
uniform vec4 u_vsize;        // xy = virtual full-res size (px), zw = anchoring offset (buffer px = uv \xB7 size \u2212 anchor)
uniform int u_winN;          // > 0: only the source inside a window round one of these lights; 0 = everywhere
uniform vec4 u_win[GLOW_LIGHTS];   // xy = buffer px of a point light, z = window radius px, w = weight
out vec4 o_color;
const float WGT[5] = float[5](1.0, 0.775, 0.361, 0.101, 0.017);
void main() {
  vec2 uv = gl_FragCoord.xy * u_srcTexel, d = u_srcTexel * u_spread;   // same resolution as L2: a blur, not a downsample
  vec3 c = vec3(0.0); float ws = 0.0;
  for (int j = -4; j <= 4; j++) for (int i = -4; i <= 4; i++) {
    float w = WGT[abs(i)] * WGT[abs(j)];
    vec2 tuv = uv + vec2(float(i), float(j)) * d;
    vec3 t = textureLod(u_src, tuv, 0.0).rgb;
    float k = clamp((dot(t, vec3(0.2126, 0.7152, 0.0722)) - u_thr.x) * u_thr.y, 0.0, 1.0);
    k = k * k * (3.0 - 2.0 * k);
    if (u_winN > 0) {
      vec2 p = tuv * u_vsize.xy - u_vsize.zw;
      float m = 0.0;
      for (int q = 0; q < GLOW_LIGHTS; q++) {
        if (q >= u_winN) break;
        m = max(m, u_win[q].w * (1.0 - smoothstep(0.6 * u_win[q].z, u_win[q].z, distance(p, u_win[q].xy))));
      }
      k *= m;
    }
    c += t * (k * w); ws += w;
  }
  o_color = vec4(c / ws, 1.0);
}`,qu=`
uniform sampler2D u_glow;    // wide glow, quarter res (world-anchored like the pyramid)
uniform vec4 u_glowP;        // xy = 1 / virtual full-res size, z = gain (0 = off)
uniform vec2 u_glowAnchor;
vec3 glowAt() {
  if (u_glowP.z <= 0.0) return vec3(0.0);
  vec2 uv = (gl_FragCoord.xy + u_glowAnchor) * u_glowP.xy, h = u_glowP.xy * 2.0;
  return 0.25 * u_glowP.z * (textureLod(u_glow, uv + vec2(-h.x, -h.y), 0.0).rgb + textureLod(u_glow, uv + vec2(h.x, -h.y), 0.0).rgb
                           + textureLod(u_glow, uv + vec2(-h.x, h.y), 0.0).rgb + textureLod(u_glow, uv + vec2(h.x, h.y), 0.0).rgb);
}`,Lm=Jr+`
uniform sampler2D u_src;
uniform vec2 u_srcTexel;
uniform vec2 u_anchor;
uniform float u_addGlow;     // 1: no quantise pass follows \u2014 the smooth glow is added here
${qu}
out vec4 o_color;
void main() {
  vec3 c = textureLod(u_src, (gl_FragCoord.xy + u_anchor) * 0.5 * u_srcTexel, 0.0).rgb;
  if (u_addGlow > 0.5) c += glowAt();
  o_color = vec4(c, 1.0);
}`,Rm=Jr+`
${Lr}
${dr}
uniform sampler2D u_src;     // smooth glow, BUF size
uniform sampler2D u_prev;    // r = level chosen last frame (0, 1, 2 \u2192 0, 85, 170 / 255)
uniform sampler2D u_gAux;    // r = z byte: which layer the pixel belongs to
uniform ivec2 u_clsAnchor[MAX_CLS];   // per scroll class: dither anchor (the grade pass's)
uniform ivec2 u_shift;       // previous buffer px = this px + shift (camera travel); x > 9000: no history
uniform vec3 u_q;            // x quantum (linear), y hysteresis (share of a level), z = 1: a half level below the first
uniform vec4 u_dw;           // dither width of a level edge (share of a level): x behind the play plane, y on it;
                             // z = step of the smooth glow behind the play plane (linear; 0 = smooth); w = z byte above which a pixel is behind
uniform float u_gsd;         // dither between two steps of the point lights' glow (0 = flat steps, 1 = a full ordered gradient)
${qu}
layout(location = 0) out vec4 o_color;
layout(location = 1) out vec4 o_level;
// states 0..3 = levels 0, \xBD (only with u_q.z), 1, 2 quanta; a state holds x in [LO, HI)
const float LVL[4] = float[4](0.0, 0.5, 1.0, 2.0);
void main() {
  ivec2 ip = ivec2(gl_FragCoord.xy), size = textureSize(u_src, 0);
  vec3 b = texelFetch(u_src, ip, 0).rgb;
  float bl = max(max(b.r, b.g), b.b), x = bl / u_q.x;
  // the pixel's own layer: its Bayer threshold moves the level edges (a dithered seam on the layer, not a ring)
  float zb = floor(texelFetch(u_gAux, ip, 0).r * 255.0 + 0.5);
  bool far = zb > u_dw.w;
  float thr = bayer4(ip + u_clsAnchor[scrollClass(zb)]);
  x += (thr - 0.5) * (far ? u_dw.x : u_dw.y);
  bool hf = u_q.z > 0.5;
  float t0 = hf ? 0.25 : 0.5, t1 = hf ? 0.75 : 0.5;         // without the half level state 1 is empty
  int st = x < t0 ? 0 : x < t1 ? 1 : x < 1.5 ? 2 : 3;
  ivec2 pp = ip + u_shift;
  if (u_shift.x < 9000 && pp.x >= 0 && pp.y >= 0 && pp.x < size.x && pp.y < size.y) {
    int prev = int(floor(texelFetch(u_prev, pp, 0).r * 3.0 + 0.5));
    if (prev != 1 || hf) {
      // the remembered state holds while x stays within its range widened by the hysteresis
      float lo = prev == 0 ? -1.0 : prev == 1 ? t0 : prev == 2 ? t1 : 1.5;
      float hi = prev == 0 ? t0 : prev == 1 ? t1 : prev == 2 ? 1.5 : 1.0e9;
      float mlo = u_q.y * (prev == 3 ? 1.0 : hf ? 0.5 : 1.0), mhi = u_q.y * (prev == 2 ? 1.0 : hf ? 0.5 : 1.0);
      if (x >= lo - mlo && x < hi + mhi) st = prev;
    }
  }
  float lvl = LVL[st];
  vec3 gw = glowAt();
  if (far && u_dw.z > 0.0) {                                 // the lights' glow over a far layer: ordered steps, layer-anchored
    float gm = max(max(gw.r, gw.g), gw.b);
    gw *= gm > 1.0e-5 ? floor(gm / u_dw.z + 0.5 + (thr - 0.5) * u_gsd) * u_dw.z / gm : 0.0;
  }
  o_color = vec4((bl > 1.0e-5 ? b * (lvl * u_q.x / bl) : vec3(0.0)) + gw, 1.0);
  o_level = vec4(float(st) / 3.0, 0.0, 0.0, 1.0);
}`,Im=3.5;Om=Object.freeze({}),Sn=(t,e)=>typeof t=="number"&&Number.isFinite(t)?t:e});var rh={};c1(rh,{AMBIENT_CEILING:()=>Qu,BLOOM_LAND:()=>eh,BLOOM_LAND_GAIN:()=>nh,DEBUG_VIEW_NAMES:()=>Ku,DEFAULT_HEIGHT:()=>Vu,DEFAULT_WIDTH:()=>Hu,GI_GUARD_DEFAULT:()=>Yu,LIGHT_ENV_FIELDS:()=>su,LIGHT_PASS_SLOTS:()=>Zu,PAD:()=>Cr,RIM_PLANE:()=>Ns,RIM_SOLID:()=>Ju,captureToDataURL:()=>ah,createRenderer:()=>jm,createResolvedEnv:()=>th,getLightPass:()=>Cm,registerLightPass:()=>Dm,resolveEnv:()=>Ds});function Dm(t,e){if(!(t in Cs))throw new Error(`registerLightPass: unknown slot "${t}" (${Zu.join(", ")})`);Cs[t]=e}function th(){let t=e=>new Float32Array(e);return{camF:new Float64Array(2),camI:new Int32Array(2),time:t(1),skyTop:t(3),skyBottom:t(3),skyGlowColor:t(3),skyGlow:t(3),ambNear:t(3),ambFar:t(3),sunColor:t(3),sun:t(4),gi:t(4),light:t(4),fogNear:t(3),fogFar:t(3),fog:t(4),fog2:t(4),shaft:t(3),gain:t(2),lightGain:.35,grade:t(8),tint:t(3),opts:t(4),palette:null,paletteB:null,dark:0,darkFar:0,darkNow:0,darkT:0,darkEnv:null,farAmbNear:t(3),farAmbFar:t(3),farSun:t(3),frame:t(4),shaftCol:t(4),shaftQ:t(4),far:t(4),far2:t(4),misc:t(4),matK:t(4),warm:t(4),pt:t(4),ptT:t(3),ptV:t(3),ptOpt:t(4),ptN:t(2),ptTint:t(3),ptColor:t(4),ptNear:t(3),ptQ:t(4),spark:t(4),pool:t(4),ptDith:t(4),ptBreath:t(2),glowL:t(2),ptW:t(4),poolQ:t(4),ptArrive:-1,actor:t(4),toe:t(4),area:t(4*Or),areaCount:0,areaCol:t(4*Or),areaK:t(4*Or),areaLv:t(3),rim:t(4),rimCol:t(4),rimK:t(4),rimP:t(4),playExt:Int32Array.of(-Pr,-Pr,Pr,Pr),fogL:t(12),fogLK:t(12),post:t(4),land:t(4),cls:null,skyGlowPar:0,skyGlowParY:0,giFar:t(4),frz:t(4),frzBand:t(4*qe),frzOverlay:!1,frzBeam:t(13),frzTex:null,ctx:null,darkMap:{on:!1,cols:0,rows:0,data:null,x:0,y:0,tile:8,mean:1,version:0},darkU:t(4),giSkyL:t(3),ambNear0:t(3),ambFar0:t(3),sunColor0:t(3),skyLv:t(4),skyRamp:t(12),toe2:t(4),ambL:t(12)}}function Ds(t,e,n,r,a){let o=Ve(r,a),s=t.sky||ze,i=s.glow||ze;Nn(e.skyTop,s.top,.03,.03,.03),Nn(e.skyBottom,s.bottom,.05,.05,.05),Nn(e.skyGlowColor,i.color,0,0,0),e.skyGlow[0]=pt(i.x,.5),e.skyGlow[1]=pt(i.y,.1),e.skyGlow[2]=pt(i.radius,.6);let l=t.ambient||ze;Nn(e.ambNear,l.near,.3,.3,.3),Nn(e.ambFar,l.far,.4,.4,.4);let c=t.sun||ze,f=c.enabled===!1?0:pt(c.intensity,t.sun?1:.6);Nn(e.sunColor,c.color,1,1,1),e.sunColor[0]*=f,e.sunColor[1]*=f,e.sunColor[2]*=f;let u=.35,h=.94;c.dir&&c.dir.length>=2&&(u=+c.dir[0]||0,h=+c.dir[1]||0);let m=Math.sqrt(u*u+h*h);m<1e-6?(u=0,h=1):(u/=m,h/=m),e.sun[0]=-u,e.sun[1]=-h,e.sun[2]=pt(c.wrap,.6),e.sun[3]=Math.min(1,Math.max(0,pt(c.face,1)));let d=t.gi||ze;e.gi[0]=pt(d.intensity,1),e.gi[1]=pt(d.depthFalloff,2),e.gi[2]=pt(d.normal,.7),e.gi[3]=pt(d.dirSign,1),e.gain[0]=pt(d.emissiveGain,1),e.gain[1]=pt(d.bgGain,.3)*e.gain[0],e.lightGain=pt(d.lightGain,.35);let g=t.grade||ze;e.light[0]=pt(t.fgLight,.1),e.light[1]=pt(t.emissiveGain,.5),e.light[2]=pt(g.bands,0),e.light[3]=pt(s.gain,1);let y=t.fog||ze;Nn(e.fogNear,y.near,.21,.21,.21),Nn(e.fogFar,y.far,.52,.52,.52),e.fog[0]=t.fog?pt(y.density,.825):0,e.fog[1]=pt(y.start,.46),e.fog[2]=pt(y.heightFalloff,0),e.fog[3]=pt(y.mist,0),e.fog2[0]=pt(y.baseY,NaN),e.fog2[1]=1/Math.max(1,pt(y.heightRange,a)),e.fog2[2]=1/Math.max(4,pt(y.mistScale,90*o)),e.fog2[3]=nr(t,pt(y.mistSpeed,6*o));let M=t.shafts||ze;e.shaft[0]=pt(M.zNear,.5),e.shaft[1]=Math.max(pt(M.zFar,.95),e.shaft[0]+.01),e.shaft[2]=M.enabled===!1||M.enabled===void 0&&!t.shafts?0:pt(M.gain,1),e.frzOverlay=M.overlay==="far";let E=t.bloom||ze;e.grade[0]=pt(g.exposure,1),e.grade[1]=pt(g.contrast,1),e.grade[2]=pt(g.saturation,1),e.grade[3]=Math.min(1,Math.max(0,pt(g.dither,.03)));let x=t.dof;if(x&&typeof x=="object"&&x.enabled!==!1){let at=Math.max(.005,pt(x.range,(xn.playMax-xn.playMin)*.5+.02));e.grade[4]=pt(x.focus,(xn.playMin+xn.playMax)*.5),e.grade[5]=at,e.grade[6]=Math.min(1,Math.max(0,pt(x.strength,.6))),e.grade[7]=1/at}else e.grade[4]=0,e.grade[5]=0,e.grade[6]=0,e.grade[7]=0;Nn(e.tint,g.tint,1,1,1),e.palette=t.palette??null,e.paletteB=t.paletteB??null,e.opts[0]=Math.min(1,Math.max(0,pt(g.shoulder,.6))),e.opts[1]=e.paletteB!==null?Math.min(1,Math.max(0,pt(t.paletteMix,0))):0,e.opts[2]=0,e.opts[3]=E.enabled===!1?0:pt(E.gain,1),n&&(e.ctx=n,n.cls=e.cls);let p=t.well;if(e.skyGlowPar=0,e.skyGlowParY=0,p&&typeof p.x=="number"){let at=pt(p.parallax,.25);e.cls&&e.cls.far>=0?(e.skyGlow[0]=p.x/r,e.skyGlowPar=at,typeof p.y=="number"&&(e.skyGlow[1]+=p.y/a,e.skyGlowParY=at)):(e.skyGlow[0]=(p.x-Math.floor(e.camF[0]*at))/r,typeof p.y=="number"&&(e.skyGlow[1]=(p.y-Math.floor(e.camF[1]*at))/a))}let b=e.darkMap,w=!!(b&&b.on&&b.data),T=Math.min(1,Math.max(0,pt(t.dark,0)*Math.max(0,pt(t.darkGain,1)))),O=w?T*b.mean:T,v=1-O;e.dark=T;let Y=T;if(typeof t.darkFar=="number"){let at=Math.min(1,Math.max(0,t.darkFar*Math.max(0,pt(t.darkFarGain,1)))),dt=e.time[0],vt=dt-e.darkT;e.darkEnv!==t||!(vt>=0)||vt>1?e.darkNow=at:vt>0&&(e.darkNow+=(at-e.darkNow)*(1-Math.exp(-vt*Math.max(0,pt(t.darkFarRate,3.5)))),Math.abs(at-e.darkNow)<.002&&(e.darkNow=at)),e.darkT=dt,e.darkEnv=t,Y=Math.round(e.darkNow*500)/500}e.darkFar=Y;let N=1-Y,R=Math.min(1,Math.max(0,pt(t.darkAmbient,.6))),j=1-R*O;n&&(n.skyScale=v),e.darkU[0]=T,e.darkU[1]=R,e.darkU[2]=v,e.darkU[3]=w?1:0,Nn(e.giSkyL,d.sky,0,0,0),e.giSkyL[0]*=v,e.giSkyL[1]*=v,e.giSkyL[2]*=v;for(let at=0;at<3;at++)e.ambNear0[at]=e.ambNear[at],e.ambFar0[at]=e.ambFar[at],e.sunColor0[at]=e.sunColor[at],e.farAmbNear[at]=e.ambNear[at]*N,e.farAmbFar[at]=e.ambFar[at]*N,e.farSun[at]=e.sunColor[at]*N,e.ambNear[at]*=j,e.ambFar[at]*=j,e.sunColor[at]*=v,e.fogNear[at]*=N,e.fogFar[at]*=N;e.shaft[2]*=N,e.light[3]*=N;let L=Math.max(0,pt(d.far,Bm))*N*e.gi[0];Nn(e.giFar,d.sky,0,0,0),e.giFar[0]*=L,e.giFar[1]*=L,e.giFar[2]*=L,e.giFar[3]=e.cls&&e.cls.far>=0?1:0;let V=t.frame&&(t.frame.length>=3?t.frame:t.frame.color);V&&V.length>=3?(Nn(e.frame,V,0,0,0),e.frame[3]=Math.min(.5,Math.max(.01,pt(t.frame.length>=3?void 0:t.frame.z,e.frameZ0??xn.frameZ)))):e.frame[3]=0;let q=M.streak||ze,U=pt(M.intensity,.75)*.4;Nn(e.shaftCol,M.color,1,1,1),e.shaftCol[0]*=U,e.shaftCol[1]*=U,e.shaftCol[2]*=U,e.shaftCol[3]=Math.min(1,Math.max(0,pt(q.contrast,.26)));let H=c.farWellRange||ze;e.shaftQ[0]=Math.max(0,Math.round(pt(M.levels,3))),e.shaftQ[1]=Math.max(.001,pt(M.levelTop,.9)),e.shaftQ[2]=pt(H[0],.05),e.shaftQ[3]=Math.max(pt(H[1],.35),e.shaftQ[2]+.001);let _=!!(t.shafts&&typeof t.shafts=="object"&&t.shafts.enabled!==!1);e.far[0]=_?Math.min(1,Math.max(0,pt(c.farWell,0))):0,!_&&pt(c.farWell,0)>0&&!Gu&&(Gu=!0,console.warn("[renderer] env.sun.farWell needs env.shafts (the well is the shaft haze): ignored, the far layers take the key everywhere. Light far planes without visible haze: shafts.intensity 0; shade part of a band: sun.farShadow + castKeyShade / paintKeyShade.")),e.far[1]=Math.max(.05,pt(t.litClamp,.7)),e.far[2]=Math.max(0,pt(y.mistFps,10)),e.far[3]=Math.min(1,Math.max(0,pt(y.form,0)));let k=c.farShadow;e.far2[0]=k==null||k===!1?0:1,e.far2[1]=Math.min(1,Math.max(0,typeof k=="number"?k:.15)),e.far2[2]=Math.min(1,Math.max(0,pt((t.ambient||ze).form,0))),e.far2[3]=Math.min(1,Math.max(0,pt(y.hue,0))),e.misc[0]=Math.max(0,pt(M.sky,1)),e.misc[1]=Math.min(.5,Math.max(0,pt((t.lights||ze).penumbra,0))),e.misc[2]=Math.min(1,Math.max(0,pt(c.farShadowAir,1))),e.misc[3]=Math.min(1,Math.max(0,pt(y.keepShade,0)));let S=t.occlusion||ze,I=t.bloom||ze;e.matK[1]=Math.min(1,Math.max(0,pt(S.fill,.6))),e.matK[2]=Math.min(1,Math.max(0,pt(S.key,.3))),e.matK[3]=I.enabled!==!1?Math.max(.05,pt(I.threshold,.95))*.98:0;let W=t.warmCap;if(W&&typeof W=="object"){let at=W.ratio||ze;e.warm[0]=Math.max(.05,pt(W.clamp,.45)),e.warm[1]=Math.min(1,Math.max(.1,pt(W.knee,.6))),e.warm[2]=pt(at[0],1.15),e.warm[3]=pt(at[1],1.6)}else e.warm[0]=1,e.warm[1]=1,e.warm[2]=0,e.warm[3]=0;let $=t.lights||ze,B=$.steps||ze;e.pt[0]=$.enabled===!1?0:Math.max(0,pt($.k,3)),e.pt[1]=Math.max(.01,pt($.falloff,.55)),e.pt[2]=Math.max(.1,pt($.cutoff,2)),e.pt[3]=Math.min(16,Math.max(0,Math.round(pt($.budget,0))));for(let at=0;at<3;at++){let dt=B[at];e.ptT[at]=dt?pt(dt[0],$u[at]):$u[at],e.ptV[at]=dt?pt(dt[1],Wu[at]):Wu[at]}e.ptOpt[0]=Math.min(1,Math.max(0,pt($.shadowMin,0))),e.ptOpt[1]=Math.max(.5,pt($.soak,28*o)),e.ptOpt[2]=Math.max(.25,pt($.shadow,6*o)),e.ptOpt[3]=Math.max(0,pt($.free,3*o)),e.ptN[0]=pt($.normal,.3),e.ptN[1]=Math.max(1,pt($.stride,2)),Nn(e.ptTint,$.tint,1,1,1),$.color&&$.color.length>=3?(Nn(e.ptColor,$.color,1,1,1),e.ptColor[3]=1):e.ptColor[3]=0,Nn(e.ptNear,$.tintNear,1,1,1);let Z=$.spark||ze;if(e.ptQ[0]=Math.round(pt($.levels,0)),e.ptQ[1]=Math.min(.95,Math.max(.05,pt($.fade,.4))),e.ptQ[2]=Math.min(1,Math.max(0,pt(Z.self,.2))),e.ptQ[3]=0,e.spark[0]=e.pt[0]>0&&Z.enabled!==!1?Math.max(0,pt(Z.k,.5)):0,e.spark[1]=Math.max(.2,pt(Z.reach,1.5)),e.spark[2]=Math.min(1,Math.max(0,pt(Z.lit,.12))),e.spark[3]=0,t.actorLight&&t.actorLight.length>=3?(Nn(e.actor,t.actorLight,0,0,0),e.actor[3]=1):e.actor[3]=0,t.toe&&t.toe.length>=3){let at=pt(t.toe[3],0);Nn(e.toe,t.toe,0,0,0),e.toe[3]=at>0?1+Math.max(1.5,at):1}else e.toe[3]=0;let A=$.pool||ze,F=Math.min(1,Math.max(0,(T-.05)/.25));e.pool[0]=e.pt[0]>0&&A.enabled!==!1?Math.max(0,pt(A.k,2.2))*(w?F>0?1:0:F*F*(3-2*F)):0,e.pool[1]=Math.max(.2,pt(A.reach,1.8)),e.pool[2]=Math.max(0,pt(A.min,.2)),e.pool[3]=A.own===!1?0:1,e.ptDith[0]=Math.min(1,Math.max(0,pt($.dither,.02))),e.ptDith[1]=Math.max(0,Math.round(pt(Z.levels,3))),e.ptDith[2]=Math.min(1,Math.max(0,pt(Z.dither,.1))),e.ptDith[3]=0;let D=$.glow||ze;e.glowL[0]=e.pt[0]>0?Math.max(0,pt(D.k,1)):0,e.glowL[1]=Math.max(.1,pt(D.reach,.6)),e.ptW[0]=Math.min(1,Math.max(0,pt($.wobble,.4))),e.ptW[1]=Math.min(1,Math.max(0,pt(Z.wobble,.35))),e.ptW[2]=Math.min(2,pt(A.normal,.55)),e.ptW[3]=1/Math.max(2,pt($.wobbleScale,9*o)),e.poolQ[0]=Math.max(0,Math.round(pt(A.levels,0))),e.poolQ[1]=Math.min(1,Math.max(0,pt(A.dither,0))),e.poolQ[2]=Math.min(1,Math.max(0,pt(A.wobble,e.ptW[0]))),e.poolQ[3]=0,e.ptArrive=pt($.arrive,-1),e.ptBreath[0]=Math.min(.1,Math.max(0,pt($.breath,.02))),e.ptBreath[1]=e.ptBreath[0]>0?6.2831853*Math.floor(e.time[0]*10)/(10*Math.max(.5,Ao(t,pt($.breathPeriod,4.2)))):0;let K=i.ramp;if(e.skyLv[0]=e.cls&&e.cls.far>=0?Math.min(4,Math.max(0,Math.round(pt(i.levels,s.glow?3:0)))):0,e.skyLv[1]=Math.min(1,Math.max(0,pt(i.dither,.2))),e.skyLv[2]=Math.max(0,pt(i.radiusY,0)),e.skyLv[3]=K&&K.length>=e.skyLv[0]&&e.skyLv[0]>0?1:0,e.skyLv[3]>0)for(let at=0;at<4&&at<K.length;at++){let dt=K[at]||ze;e.skyRamp[at*3]=pt(dt[0],0),e.skyRamp[at*3+1]=pt(dt[1],0),e.skyRamp[at*3+2]=pt(dt[2],0)}let rt=t.toeAlbedo;e.toe2[0]=rt&&rt.length>=2?Math.min(.9,Math.max(0,pt(rt[0],0))):0,e.toe2[1]=rt&&rt.length>=2?1/Math.max(1e-4,pt(rt[1],.05)):0,e.toe2[2]=Math.max(0,pt(y.emissiveCut,0)),e.toe2[3]=rt?Math.min(0,Math.max(-1,pt(rt[2],-1))):-1;for(let at=0;at<3;at++){let dt=at===0?l.bg1:at===1?l.bg2:l.bg3,vt=at*4;dt&&dt.length>=3?(e.ambL[vt]=pt(dt[0],0)*N,e.ambL[vt+1]=pt(dt[1],0)*N,e.ambL[vt+2]=pt(dt[2],0)*N,e.ambL[vt+3]=1):e.ambL[vt+3]=0}let Mt=t.areaGlow||ze,St=Mt.enabled===!1?null:t.areas,Nt=Math.max(0,pt(Mt.gain,1)),It=0;if(St&&St.length&&Nt>0){let at=Mt.color&&Mt.color.length>=3?Mt.color:Pm,dt=pt(Mt.spread,1),vt=Math.min(1,Math.max(0,pt(Mt.wobble,.25)));for(let $t=0;$t<St.length&&It<Or;$t++){let xt=St[$t];if(!xt||typeof xt.x!="number"||typeof xt.y!="number")continue;let Gt=typeof xt.level=="number"?Math.round(Math.min(1,Math.max(0,xt.level))*8)/8:1;if(!(Gt>0))continue;let Q=It*4,lt=(xt.shape??Mt.shape)==="pool";e.area[Q]=xt.x,e.area[Q+1]=xt.y,lt?(e.area[Q+2]=Math.max(4,pt(xt.w,80*o)*.5*dt),e.area[Q+3]=Math.max(4,pt(xt.h,pt(xt.w,80*o))*.5)):(e.area[Q+2]=Math.max(4,pt(xt.w,40*o)*.5*dt),e.area[Q+3]=Math.max(8,pt(xt.h,pt(Mt.height,110*o))));let ht=xt.color&&xt.color.length>=3?xt.color:at,ct=Nt*N*Math.max(0,pt(xt.gain,1))*Gt;e.areaCol[Q]=ht[0],e.areaCol[Q+1]=ht[1],e.areaCol[Q+2]=ht[2],e.areaCol[Q]*=ct,e.areaCol[Q+1]*=ct,e.areaCol[Q+2]*=ct,e.areaCol[Q+3]=Math.min(1,Math.max(0,pt(xt.onMaterial,pt(Mt.onMaterial,0)))),e.areaK[Q]=lt?1:0,e.areaK[Q+1]=Math.min(1,Math.max(0,pt(xt.falloff,pt(Mt.falloff,1)))),e.areaK[Q+2]=lt?vt:0,e.areaK[Q+3]=o===1?0:1/(9*o),It++}let kt=Mt.levels||ze;e.areaLv[0]=pt(kt[0],1),e.areaLv[1]=pt(kt[1],.55),e.areaLv[2]=pt(kt[2],.25)}e.areaCount=It;let At=t.rim,tt=At&&typeof At=="object"&&At.enabled!==!1?Math.max(0,pt(At.gain,1)):0;if(tt>0||At&&(pt(At.emissive,0)>0||pt(At.glow,0)>0)&&At.enabled!==!1){let at=u,dt=h;At.dir&&At.dir.length>=2&&(+At.dir[0]||+At.dir[1])&&(at=+At.dir[0]||0,dt=+At.dir[1]||0);let vt=Math.max(Math.abs(at),Math.abs(dt),1e-6);e.rim[0]=0-Math.round(at/vt),e.rim[1]=0-Math.round(dt/vt),e.rim[2]=Math.min(4,Math.max(1,Math.round(pt(At.width,1)))),e.rim[3]=At.fg===!1?0:At.fg==="all"?2:1;let kt=At.plane===!0;if(kt){let Gt=Math.hypot(at,dt)||1,Q=Math.min(4,Math.max(1,pt(At.width,Ns.width))),lt=Math.round(Q*Math.abs(at)/Gt),ht=Math.round(Q*Math.abs(dt)/Gt);e.rimP[0]=at>0?0-lt:lt,e.rimP[1]=dt>0?0-ht:ht,e.rimP[2]=Math.min(24,Math.max(1,Math.round(pt(At.minThick,Ns.minThick*o)))),e.rimP[3]=0,e.rim[3]=At.fg===!0?1:At.fg==="all"?2:0}else e.rimP[0]=0,e.rimP[1]=0,e.rimP[2]=0,e.rimP[3]=0;let $t=At.color&&At.color.length>=3?At.color:c.color&&c.color.length>=3?c.color:Um;e.rimCol[0]=$t[0]*tt*N,e.rimCol[1]=$t[1]*tt*N,e.rimCol[2]=$t[2]*tt*N,e.rimCol[3]=1,e.rimK[0]=Math.max(0,pt(At.emissive,0)),e.rimK[1]=Math.max(0,pt(At.glow,0));let xt=kt||At.line===!0||At.line!==!1&&(At.solid!==void 0||At.bloom!==void 0);e.rimK[2]=xt?1+Math.min(1,Math.max(0,pt(At.solid,kt?Ns.solid:Ju))):0,e.rimK[3]=xt&&At.bloom!==!0&&E.enabled!==!1?Math.max(.05,pt(E.threshold,.95))*.98:0}else e.rimCol[0]=0,e.rimCol[1]=0,e.rimCol[2]=0,e.rimCol[3]=0,e.rimK[0]=0,e.rimK[1]=0,e.rimK[2]=0,e.rimK[3]=0,e.rimP[2]=0;let zt=y.layers||ze;for(let at=0;at<3;at++){let dt=at===0?zt.bg1:at===1?zt.bg2:zt.bg3,vt=at*4,kt=dt&&dt.color;kt&&kt.length>=3?(e.fogL[vt]=pt(kt[0],0)*N,e.fogL[vt+1]=pt(kt[1],0)*N,e.fogL[vt+2]=pt(kt[2],0)*N,e.fogL[vt+3]=1):e.fogL[vt+3]=0,dt&&typeof dt.amount=="number"?(e.fogLK[vt]=2,e.fogLK[vt+1]=Math.min(1,Math.max(0,dt.amount))):dt&&typeof dt.density=="number"?(e.fogLK[vt]=1,e.fogLK[vt+1]=Math.max(0,dt.density)):(e.fogLK[vt]=0,e.fogLK[vt+1]=0)}e.post[0]=Math.max(0,pt(E.quant,.05)),e.post[1]=Math.min(1,Math.max(0,pt(g.ditherFar,0))),e.land[0]=Math.min(1,Math.max(0,pt(E.land,eh))),e.land[1]=Math.max(0,pt(E.landGain,nh)),e.land[2]=Math.max(0,pt(E.landMax,1.5))}function jm(t,e={}){let n=Math.max(16,Math.round(e.width??Hu)),r=Math.max(16,Math.round(e.height??Vu)),a=n+2*Cr,o=r+2*Cr,s=e.depth,i=s?typeof s.glsl=="string"&&s.Z?s:Qo(s):xn,l=Object.freeze({width:a,height:o,depth:i,viewWidth:n,viewHeight:r,pad:Cr}),c=X=>Number.isInteger(X)?X.toFixed(1):String(X),f=`${i.glsl}#define VIEW_W ${c(n)}
#define VIEW_H ${c(r)}
#define VIEW_HALF vec2(${c(n/2)}, ${c(r/2)})
`,u=e.letterbox??[.027,.031,.039],h=new Float32Array([u[0],u[1],u[2],1]),m=e.autoResize!==!1,d=e.subpixel!==!1,g=!!e.debugGL,y=e.nopasses,M=y===!0||y==="1"||y==="true"||y==="all",E=new Set(Array.isArray(y)?y.map(String):typeof y=="string"&&!M?y.split(",").map(X=>X.trim()):[]),x=X=>!(M||E.has(X)),p,b,w=new As;w.defaultZ=i.Z.ACTOR;let T=new xi,O=new yi(n,r),v,Y,N,R,j,L,V,q,U=null,H=e.passes||{},_=X=>({name:X,factory:H[X]===!1||H[X]===null?null:H[X]||Cs[X],pass:null,failed:!1,white:Nm[X]}),k={sun:_("sun"),gi:_("gi"),shafts:_("shafts"),bloom:_("bloom")},S=th();S.frameZ0=i.frameZ;let I=ze,W=[],$=e.quality??"high",B=new Float64Array(4),Z=0,A=1,F=2,D=3,K=!1,rt=!1,Mt=!1,St=e.profile!==!1,Nt=performance.now(),It=e.scale??0,At=0,tt=0,zt=new Float32Array(2),at=Math.max(0,Math.min(128,(e.guard??Yu)|0)),dt=null,vt=new Set,kt,$t=[],xt=[],Gt=Math.round((i.playMax+.02)*255),Q=new Set,lt={layer:null,zb:0};function ht(X,J){let st=256,bt=-1;for(let Pt=0;Pt<xt.length;Pt++){let Xt=xt[Pt],pe=Math.floor(X-Xt.x),ee=Math.floor(J-Xt.y);if(pe<0||ee<0||pe>=Xt.width||ee>=Xt.height)continue;let Tt=(ee*Xt.width+pe)*4,_e=Xt.aux[Tt];_e===0||_e>Gt||_e>=st||(st=_e,bt=Xt.albedo[Tt+3],lt.layer=Xt,lt.zb=_e)}return bt}let ct=0;function ot(){let X=0,J=0,st=-1;if(xt.length===0){ae.lightsInSolid=0;return}for(let bt=0;bt<ye;bt++){let Pt=Jt[bt];!(Pt.intensity>0)||!(Pt.radius>0)||ht(Pt.x,Pt.y)<128||(X++,st<0&&(st=bt),J=Math.imul(J^bt+1,16777619),J=Math.imul(J^Math.round(Pt.x),16777619),J=Math.imul(J^Math.round(Pt.y),16777619))}ae.lightsInSolid=X,X>0&&J!==ct&&Q.size<64&&ft(st),ct=J}function ft(X){let J=[],st=0;for(let bt=X;bt<ye;bt++){let Pt=Jt[bt];if(!(Pt.intensity>0)||!(Pt.radius>0))continue;let Xt=ht(Pt.x,Pt.y);if(Xt<128)continue;let pe=Pt.name||`${Pt.kind}@${Math.round(Pt.x)},${Math.round(Pt.y)}`;Q.has(pe)||(Q.add(pe),st++,J.length<4&&J.push(`${Pt.name?`"${Pt.name}"`:`#${bt}`} (${["plain","point","spark","glow"][Pt.kind]||"plain"} at ${Math.round(Pt.x)},${Math.round(Pt.y)}: layer "${lt.layer.name}", occ ${Xt}, z ${(lt.zb/255).toFixed(2)})`))}st!==0&&console.warn(`[renderer] ${st} light(s) sit INSIDE a play-plane occluder: ${J.join(", ")}${st>J.length?`, +${st-J.length} more`:""}. Blocked in every direction, such a light shows a hard star-shaped core and leaves the wall round it dark. Back walls, panels and fixtures behind the actors take occ 0 \u2014 brush({ z: Z.WALL, occ: 0 }) before painting them (a parallax-1 layer starts at occ 255) \u2014 or move the light out of the solid (stats.lightsInSolid counts them).`)}let mt=!1;function wt(){if(mt||!I.palette)return;let X=I.lights,J=I.grade;if(!(X&&X.dither>er.lights||J&&J.dither>er.grade))return;mt=!0;let st=l0(I);st&&console.warn(`[renderer] ${st}`)}let jt=!1;function nt(){let X=I.ambient?I.ambient.ceiling:void 0,J=typeof X=="number"&&X>0?X:Qu,st=0;for(let Xt=0;Xt<ye;Xt++){let pe=Jt[Xt];if(!(pe.intensity>0)||!(pe.radius>0))continue;let ee=gi(pe.color)*pe.intensity;ee>st&&(st=ee)}let bt=gi(S.ambNear),Pt=gi(S.sunColor)+st;if(!(Pt>1e-4)||!(bt>J*Pt*1.02)){ae.ambientCeiling=0;return}ae.ambientCeiling=Math.round(bt/Pt*100)/100,!(jt||!X)&&(jt=!0,console.warn(`[renderer] ambient ceiling: env.ambient.near (luma ${bt.toFixed(3)}) is ${Math.round(100*bt/Pt)} % of the key (sun + the strongest light, luma ${Pt.toFixed(3)}); past ${Math.round(J*100)} % the lit and the shaded side sit under one stop apart and the scene reads flat. Lower ambient.near (0.05\u20130.3 of the key) or raise the key; shade keeps its form through ambient.form and the toe, not through more fill (stats.ambientCeiling).`))}let Ct=1,C=1,G=new Float64Array(4),ut=new Uint32Array(G.buffer),Dt=-1,Et=-1,_t=!1,Lt=!1,Rt=new Uint8Array(4),Bt=e.shaftMarch===!0,qt=!0,Qt=null,te=-1,se=!1,ne=8,Vt=!1,we=null,be=e.skyMap!==!1,ve=-1,Ee="",Ge=NaN,Ae=0,me=0,Pe=!1,Re=!1,Ht=new Int32Array(10),Le=new Int32Array(5),et=0,Ot=new Int32Array(4),Wt=Ua,Zt=vf({tier:()=>$,apply:(X,J)=>$r(X,J)}),Jt=[],he=[],ue=[],ye=0,Yt={gAlbedo:null,gAux:null,gMat:null,matOn:!1,matTab:null,sun:null,gi:null,giDir:null,shafts:null,giRange:0},$e=null,ce=-1;function mn(X){if($e===X&&ce===ms()||($e=X,ce=ms(),!sf()))return;let J=X&&X.grade||ze,st=[];pt(J.saturation,1)!==1&&st.push(`grade.saturation ${J.saturation} shifts it (set 1, or paint the tone you want after the desaturation)`),pt(J.shoulder,.6)<.999&&pt(J.exposure,1)>1.5&&st.push(`grade.exposure ${J.exposure} pushes it into the shoulder`),b.floatTargets||st.push("no float render targets: bloom may still land on it"),X&&X.palette&&pt(J.dither,.03)>.2&&st.push("a wide grade.dither does not touch it, but a tone that is not a palette entry snaps to the nearest one"),st.length&&console.warn(`[renderer] an unlit material's fixed tone is not exact under this env: ${st.join("; ")}.`)}let Be,oe,Ut={gl:null,caps:null,width:a,height:o,viewWidth:n,viewHeight:r,pad:Cr,gAlbedo:null,gAux:null,scene:null,env:ze,time:0,dt:0,frame:0,camera:{x:0,y:0},cameraF:{x:0,y:0},quality:$,timer:null,lights:ue,sunTex:null,giTex:null,shaftsTex:null,fieldStatic:!1,sceneStatic:!1,sceneEmpty:!1,giFull:!1,guard:0,sceneWide:null,gAlbedoWide:null,skyMap:null},Te={gbuffer:0,extract:0,sun:0,gi:0,shafts:0,composite:0,fx:0,bloom:0,lut:0,ui:0,present:0,total:0},ae={frame:0,drawCalls:0,instances:0,batchInstances:0,fxInstances:0,uiInstances:0,lights:0,submitMs:Te,passMs:Te,gpuMs:null,giSkipped:"none",calibration:null,glErrors:0,contextLost:!1,scale:1,lutBuildMs:0,lightFreezes:0,lightFreezeCams:0,lightFreezeMs:0,restoreMs:[0,0],skyMap:{bakes:0,partial:0,views:0,done:0,ready:!1,tier:"",bytes:0},autoTier:"",gpuBytes:0,passesOff:[],points:0,pointCandidates:0,lightBudget:null,lightsInSolid:0,ambientCeiling:0,key:{sun:0,shadows:0,cast:0,cookie:0,drift:0,shafts:0,rim:0,farShadow:0,cloud:0,cookieFar:0}};function sn(){let X=ae.key,J=I.sun||ze,st=J.cookie||ze,bt=J.cast||ze,Pt=I.shafts,Xt=J.enabled!==!1&&gi(S.sunColor)>1e-4;X.sun=Xt?Math.round(gi(S.sunColor)*1e3)/1e3:0,X.shadows=Xt&&pt(J.shadowLength,90)>0?Math.min(1,Math.max(0,pt(J.shadowStrength,1))):0,X.cast=Xt&&bt.enabled!==!1&&pt(bt.dist,160)>0?1:0,X.cookie=Xt?Math.min(1,Math.max(0,pt(st.contrast,0))):0,X.drift=X.cookie>0?Math.abs(nr(I,pt(st.speed,0))):0,X.cloud=X.cookie>0&&st.kind==="cloud"?1:0,X.cookieFar=X.cookie>0?Math.min(1,Math.max(0,pt(st.far,0))):0,X.shafts=Pt&&typeof Pt=="object"&&Pt.enabled!==!1?Math.max(0,pt(Pt.intensity,.75)):0,X.rim=S.rimCol[3]>.5?S.rimP[2]>.5?3:S.rimK[2]>.5?2:1:0,X.farShadow=S.far2[0]}let An=new Set,Cn=new Set;function $n(X,J=!1){if(X.pass=null,X.failed=!1,!(!J&&!x(X.name)||!X.factory)){try{if(X.pass=X.factory(p,b,l),!X.pass||typeof X.pass.render!="function")throw new Error("factory did not return a pass");typeof X.pass.setQuality=="function"&&X.pass.setQuality($)}catch(st){X.pass=null,X.failed=!0,console.warn(`[renderer] ${X.name} pass could not be created \u2014 using a neutral texture.`,st)}ie()}}function yn(){ae.passesOff.length=0;for(let X of["sun","gi","shafts","bloom"])(!k[X].pass||k[X].failed||vt.has(X))&&ae.passesOff.push(X)}function _n(){let X=k.gi.pass;X&&!k.gi.failed&&typeof X.resetHistory=="function"&&X.resetHistory();let J=k.bloom.pass;J&&!k.bloom.failed&&typeof J.resetHistory=="function"&&J.resetHistory(),Dt=-1,Et=-1}function un(){p.bindFramebuffer(p.FRAMEBUFFER,null),p.readPixels(0,0,1,1,p.RGBA,p.UNSIGNED_BYTE,Rt)}function ta(X){wn._frame(),wn._frame(),un();let J=performance.now();for(let bt=0;bt<X;bt++)wn._frame();un();let st=performance.now();return un(),(st-J-(performance.now()-st))/X}function Pn(X){$=X,Ut.quality=X;for(let bt of["sun","gi","shafts","bloom"]){let Pt=k[bt];if(Pt.pass&&!Pt.failed&&typeof Pt.pass.setQuality=="function")try{Pt.pass.setQuality(X)}catch(Xt){console.warn(`[renderer] ${bt}.setQuality failed`,Xt)}}let J=k.gi.pass;!(X!=="low"&&J&&!k.gi.failed&&(typeof J.wantsGuard!="function"||J.wantsGuard(X)))&&!rt&&v&&(v.freeWide(),dt&&(dt.dispose(),dt=null)),Dt=-1,Et=-1,Vt=!1}function $r(X,J){if(Pn(X),ae.autoTier=X,typeof wn.onAutoQuality=="function")try{wn.onAutoQuality(X,J)}catch(st){console.warn("[renderer] onAutoQuality threw",st)}}function Sr(){!Zt.on||_t||Zt.frame(performance.now())}function lo(X){Zt.on&&Zt.hold(X,performance.now())}function Wn(){Zt.on&&Zt.newScene(performance.now())}function ia(){if(se)return!0;if(le!==-1&&I===Qt&&C===te&&(ae.frame&15)!==0)return!1;Qt=I,te=C;let X=Ne();return X===le?!1:(le=X,!0)}function Xe(){let X=St?performance.now():0,J=n1(ne)===!0;if(se=J,!J){let st=k.shafts.pass;if(st&&!k.shafts.failed&&typeof st.freezeRelease=="function")try{st.freezeRelease()}catch{}}St&&(ae.lightFreezeMs=performance.now()-X),lo(8),Vt=!1}let Se=96,Ie=1,z=24,P=96;function it(){let X=null;for(let J=0;J<W.length;J++){let st=W[J],bt=st&&st.parallax;st&&(!bt||bt[0]===1&&bt[1]===1)&&(!X||st.name==="play")&&(X=st)}return X&&(X.width|0)>0&&(X.height|0)>0?X:null}function yt(){let X=I.gi||ze;return Math.round((pt(X.skyBelow,1)*7.9+pt(X.solidDepth,4)*.61+pt(X.sceneScale,1)*2.11+at*.0131)*1e3)|0}function gt(X,J,st,bt){let Pt=Ht[2],Xt=Ht[3],pe=0,ee=0,Tt=Pt,_e=Xt;st>0&&bt>0&&(pe=Math.max(0,Math.floor(X)),ee=Math.max(0,Math.floor(J)),Tt=Math.min(Pt,Math.ceil(X+st)),_e=Math.min(Xt,Math.ceil(J+bt))),Le[4]&&(pe=Math.min(pe,Le[0]),ee=Math.min(ee,Le[1]),Tt=Math.max(Tt,Le[2]),_e=Math.max(_e,Le[3])),Le[0]=pe,Le[1]=ee,Le[2]=Tt,Le[3]=_e,Le[4]=1,et=ae.frame}function Ft(X,J=!1){let st=k.gi.pass,bt=we,Pt=be&&!!bt&&bt.ok&&!!st&&!k.gi.failed&&!vt.has("gi")&&typeof st.bakeSky=="function";if(!Pt||$==="low"||v.pending>0){if(!Pt&&bt&&(bt.map||bt.building))bt.cancel(),bt.release(),ve=-1,me=0,Ae=0,Pe=!1;else if(bt&&bt.building&&$==="low"&&(bt.cancel(),ve=-1,Ae=me,Pe=!1,Re=!1,st&&typeof st.bakeSky=="function"))try{st.bakeSky(null)}catch{}Ut.skyMap=null,ae.skyMap.ready=!1;return}let Xt=bt,pe=(I.gi||ze).sky;if(!Xt.building&&!(pe&&(pe[0]>0||pe[1]>0||pe[2]>0))){Ut.skyMap=null,ae.skyMap.ready=!1;return}if(ve!==C||me>0&&Ae>=me&&(Ge!==yt()||Wt.indexOf($)>Wt.indexOf(Ee))){let ee=ve!==C;ve=C,Le[4]=0;let Tt=it();if(Xt.cancel(),me=0,Ae=0,Pe=!1,Re=!1,!Tt||!Xt.begin(Tt.x|0,Tt.y|0,Tt.width|0,Tt.height|0,null,!ee))Xt.release();else{let _e=Tt.width|0,Ce=Tt.height|0,gn=Math.max(0,_e-n),Oe=Math.max(0,Ce-r),vn=gn>0?Math.ceil(gn/(n-Se))+1:1,ge=Oe>0?Math.ceil(Oe/(r-Se))+1:1;Ht[0]=Tt.x|0,Ht[1]=Tt.y|0,Ht[2]=_e,Ht[3]=Ce,Ht[4]=vn,Ht[5]=ge,Ht[6]=vn>1?Math.max(1,Math.round(n-gn/(vn-1))):1,Ht[7]=ge>1?Math.max(1,Math.round(r-Oe/(ge-1))):1,me=vn*ge,Pe=ee,Ee=$,Ge=yt(),ae.skyMap.bakes++,ae.skyMap.views=me,ae.skyMap.tier=$}}else Le[4]&&me>0&&Ae>=me&&(X||ae.frame-et>=z)&&(Le[4]=0,Xt.begin(Ht[0],Ht[1],Ht[2],Ht[3],null,!0)&&(Ae=0,Re=!1,Ee=$,ae.skyMap.partial++));if(Ae<me&&Xt.building&&(X||!J)){let ee=Ht[4],Tt=Ht[5],_e=Math.max(0,Ht[2]-n),Ce=Math.max(0,Ht[3]-r),gn=typeof st.wantsGuard!="function"||st.wantsGuard($)?at:0,Oe=S.camF[0],vn=S.camF[1],ge=S.camI[0],Un=S.camI[1],pn=S.gain[0],cn=S.gain[1];S.gain[0]=0,S.gain[1]=0;let Ln=X?me:Ie,pa=!0;try{for(;Ae<me&&Ln>0;){let $o=Ae%ee,Ol=Ae/ee|0,xa=Ht[0]+(ee>1?Math.round($o*_e/(ee-1)):0),or=Ht[1]+(Tt>1?Math.round(Ol*Ce/(Tt-1)):0);if(Ae++,Re){let ya=xa-Ht[0],Ma=or-Ht[1];if(ya>=Ot[0]+Ot[2]||ya+n<=Ot[0]||Ma>=Ot[1]+Ot[3]||Ma+r<=Ot[1])continue}if(Ln--,S.camF[0]=xa,S.camF[1]=or,S.camI[0]=xa,S.camI[1]=or,v.render(S,null),gn>0){v.renderWide(S,null,gn);let ya=v.wideTarget;(!dt||dt.target.width!==a+2*gn)&&(dt&&dt.dispose(),dt=zs(p,b,{width:a+2*gn,height:o+2*gn})),dt.render(ya.tex[0],ya.tex[1],S,he,0,gn),Y.copyFrom(dt.target,gn),Ut.sceneWide=dt.texture,Ut.gAlbedoWide=ya.tex[0],Ut.guard=gn}else Y.render(v.albedo,v.aux,S,he,0),Ut.sceneWide=null,Ut.gAlbedoWide=null,Ut.guard=0;Ut.gAlbedo=v.albedo,Ut.gAux=v.aux,Ut.scene=Y.texture,Ut.env=I,Ut.camera.x=xa,Ut.camera.y=or,Ut.cameraF.x=xa,Ut.cameraF.y=or,Ut.quality=$;let Vn=st.bakeSky(Ut);if(!Vn){pa=!1;break}Xt.add(Vn.tex,Vn.dir,xa,or,Ht[6],Ht[7]),ae.skyMap.done=Ae}}catch($o){pa=!1,console.warn("[renderer] sky map bake failed \u2014 the GI pass traces the sky per frame.",$o)}if(S.gain[0]=pn,S.gain[1]=cn,S.camF[0]=Oe,S.camF[1]=vn,S.camI[0]=ge,S.camI[1]=Un,Ut.camera.x=ge,Ut.camera.y=Un,Ut.cameraF.x=Oe,Ut.cameraF.y=vn,ie(),!pa)Xt.cancel(),Pe&&Xt.release(),Ae=me,Pe=!1,Re=!1,be=!1;else if(Ae>=me){Xt.finish(),Pe=!1,Re=!1;try{st.bakeSky(null)}catch{}}Dt=-1,Et=-1,lo(4),Vt=!1}Ut.skyMap=Xt.map,ae.skyMap.ready=!!Ut.skyMap,ae.skyMap.bytes=Xt.bytes}function re(){let X=Kc(t);p=X.gl,b=X.caps,Ut.gl=p,Ut.caps=b,ef(p,f),V=an(p,{width:1,height:1,data:new Uint8Array([255,255,255,255])}),q=an(p,{width:1,height:1,data:new Uint8Array([0,0,0,255])}),v=Rf(p,b,l),Y=zs(p,b,l),dt=null,we=null;try{we=ju(p,b,l,{pad:Cr})}catch(st){console.warn("[renderer] sky map unavailable \u2014 the GI pass traces the sky per frame.",st)}ve=-1,me=0,Ae=0,Pe=!1,Re=!1,Le[4]=0,Ut.skyMap=null,N=Bf(p,b,l),R=ou(p,b,l),j=hu(p,{width:n,height:r},l),L=null,w.init(p),T.init(p,l),O.init(p),$n(k.sun),$n(k.gi),$n(k.shafts),$n(k.bloom),yn(),U=e.gpuTiming&&b.timerExt?nf(p,b):null,ae.gpuMs=U?U.results:null;let J=typeof wn.onContextRestored=="function";v.setLayers(W,J?{...kt||ze,restore:!0}:kt),S.cls=v.classes,le=-1,C++,S.frz[2]=0,S.frzTex=null,Ct++,Dt=-1,Et=-1,Yt.gAlbedo=v.albedo,Yt.gAux=v.aux,Yt.gMat=v.mat,Yt.sun=V,Yt.gi=q,Yt.giDir=null,Yt.shafts=q,Be=q,oe=N.texture,Mt=!1,ie()}function ie(){p.disable(p.BLEND),p.disable(p.DEPTH_TEST),p.disable(p.SCISSOR_TEST),p.disable(p.CULL_FACE),p.disable(p.STENCIL_TEST),p.depthMask(!1),p.colorMask(!0,!0,!0,!0),p.bindVertexArray(null),p.activeTexture(p.TEXTURE0)}let le=-1,en=96,ln=1,Mn=1,Er=[.45,.95],We=new Float64Array(1),sa=new Uint32Array(We.buffer),Kt=(X,J)=>(We[0]=typeof J=="number"?J:J===!1?-1:J==null?-2:1,Math.imul(Math.imul(X^sa[0],16777619)^sa[1],16777619));function Ne(){let X=I.shafts||ze,J=X.source||I.sky&&I.sky.glow||ze,st=X.streak||ze,bt=I.well||ze,Pt=X.sources&&X.sources[0]||ze,Xt=X.dir||I.sun&&I.sun.dir||ze,pe=X.origin||ze,ee=X.color||ze,Tt=2166136261^C;Tt=Kt(Tt,X.enabled),Tt=Kt(Tt,X.intensity),Tt=Kt(Tt,X.decay),Tt=Kt(Tt,X.density),Tt=Kt(Tt,X.zNear),Tt=Kt(Tt,X.zFar),Tt=Kt(Tt,X.zFrame),Tt=Kt(Tt,X.occlusion),Tt=Kt(Tt,X.midOcclusion),Tt=Kt(Tt,X.softness),Tt=Kt(Tt,X.sourceDepth),Tt=Kt(Tt,X.farGain),Tt=Kt(Tt,X.glowWeight),Tt=Kt(Tt,X.skyLum),Tt=Kt(Tt,X.noise),Tt=Kt(Tt,X.mode==="radial"?1:0),Tt=Kt(Tt,J.x),Tt=Kt(Tt,J.y),Tt=Kt(Tt,J.radius),Tt=Kt(Tt,J.radiusY),Tt=Kt(Tt,J.power),Tt=Kt(Tt,Pt.worldX),Tt=Kt(Tt,Pt.x),Tt=Kt(Tt,Pt.y),Tt=Kt(Tt,Pt.radius),Tt=Kt(Tt,Pt.radiusY),Tt=Kt(Tt,Pt.weight),Tt=Kt(Tt,bt.x),Tt=Kt(Tt,bt.y),Tt=Kt(Tt,bt.parallax),Tt=Kt(Tt,Pt.worldY),Tt=Kt(Tt,Xt[0]),Tt=Kt(Tt,Xt[1]),Tt=Kt(Tt,pe[0]),Tt=Kt(Tt,pe[1]),Tt=Kt(Tt,ee[0]),Tt=Kt(Tt,ee[1]),Tt=Kt(Tt,ee[2]),Tt=Kt(Tt,st.scale),Tt=Kt(Tt,st.count),Tt=Kt(Tt,st.contrast),Tt=Kt(Tt,X.peak),Tt=Kt(Tt,X.peakNear),Tt=Kt(Tt,(X.peakRange||ze)[0]),Tt=Kt(Tt,(X.peakRange||ze)[1]);let _e=X.sources&&X.sources[1]||ze;return Tt=Kt(Tt,_e.worldX),Tt=Kt(Tt,_e.worldY),Tt=Kt(Tt,_e.x),Tt=Kt(Tt,_e.y),Tt=Kt(Tt,_e.radius),Tt=Kt(Tt,_e.radiusY),Tt=Kt(Tt,_e.weight),Tt>>>0}let Ze=null,Ia=!1,ea=-1,hn=-1,He=-1,Tn=0,Hn=-1,Ta=(X,J)=>{let st=[];for(let bt=0;bt<X;bt+=J)st.push(bt);return st.push(X),st},co=(X,J)=>Math.round(X*J)>>1;function n1(X){let J=v.classes,st=k.shafts,bt=st.pass,Pt=Tn>0&&Hn===C;if(Tn>0&&Tn--,Ia||(He=C),Ze&&(Ze.epoch!==C||Ze.pass!==bt)&&(Ze=null,le=Ne(),Qt=I,te=C),!bt||st.failed||vt.has("shafts")||J.far<0||!bt.canFreeze||!(J.farPar[0]>0)||!(J.farPar[1]>0)){Ze=null,ea=C,S.frz[2]=0,S.frzTex=null,S.frzBand.fill(0);return}let Xt=Ze;if(!Xt){let Vn=J.farPar[0],ya=J.farPar[1],Ma=bt.outWidth,Bn=bt.outHeight,ir=Math.max(1,Math.round(2/Vn)),sr=Math.max(1,Math.round(2/ya)),rs=Math.floor(J.camRange[0]/ir),os=Math.floor(J.camRange[1]/sr),Cc=rs>0&&os>0,i1=Math.max(1,Math.ceil((rs+1)/(Cc?16:en))),s1=Math.max(1,Math.ceil((os+1)/(Cc?10:en))),Pc=[];for(let uo=0;uo<J.count;uo++)(uo===J.world||J.kind[uo]===1&&J.z[uo]>i.bgStart-.02)&&Pc.push(uo);Xt={epoch:C,pass:bt,ow:Ma,oh:Bn,bx:ir,by:sr,lx:Ta(rs,i1),ly:Ta(os,s1),ids:Pc,camX1:rs*ir,camY1:os*sr,ys:[],at:0,slices:0,tier:$},hn!==C&&(S.frz[2]=0,S.frzTex=null,S.frzBand.fill(0))}let{ow:pe,oh:ee,bx:Tt,by:_e,lx:Ce,ly:gn,ids:Oe,camX1:vn,camY1:ge}=Xt,Un=Ce.length*gn.length,cn=!(X>0)||Ia||Lt||_t||!Pt?Un:Math.min(Un,Xt.at+(X|0)),Ln=S.camF[0],pa=S.camF[1],$o=S.camI[0],Ol=S.camI[1],xa=!0,or=!1;try{for(Ze||(Xt.ys=bt.freezeBegin(Oe.map(Vn=>({w:pe+co(vn,J.px[Vn]),h:ee+co(ge,J.py[Vn])}))),Ze=Xt);Xt.at<cn&&xa;Xt.at++){let Vn=Xt.at%Ce.length,ya=Xt.at/Ce.length|0,Ma=Ce[Vn]*Tt,Bn=gn[ya]*_e;if(S.camF[0]=Ma,S.camF[1]=Bn,S.camI[0]=Ma,S.camI[1]=Bn,v.render(S,null),Ut.gAlbedo=v.albedo,Ut.gAux=v.aux,Ut.env=I,Ut.time=0,Ut.dt=0,Ut.camera.x=Ma,Ut.camera.y=Bn,Ut.cameraF.x=Ma,Ut.cameraF.y=Bn,Ut.quality=Xt.tier,!(bt.render(Ut)instanceof WebGLTexture)){xa=!1;break}for(let sr=0;sr<Oe.length;sr++)bt.freezeAdd(sr,co(Ma,J.px[Oe[sr]]),co(Bn,J.py[Oe[sr]]));Xt.at===0&&Ut.shaftBeam&&S.frzBeam.set(Ut.shaftBeam)}if(Xt.slices++,xa&&Xt.at>=Un){let Vn=I.shafts||ze,ya=[];for(let Bn=0;Bn<Oe.length;Bn++)ya.push(Oe[Bn]===J.far?pt(Vn.peak,ln):pt(Vn.peakNear,Mn));let Ma=Vn.peakRange||ze;bt.freezeEnd(ya,pt(Ma[0],Er[0]),pt(Ma[1],Er[1])),S.frzBand.fill(0);for(let Bn=0;Bn<Oe.length;Bn++){let ir=Oe[Bn]*4;S.frzBand[ir]=Xt.ys[Bn],S.frzBand[ir+1]=pe+co(vn,J.px[Oe[Bn]]),S.frzBand[ir+2]=ee+co(ge,J.py[Oe[Bn]]),S.frzBand[ir+3]=1}or=!0}}catch(Vn){xa=!1,console.warn("[renderer] light freeze failed \u2014 the shafts pass runs per frame.",Vn)}if(S.camF[0]=Ln,S.camF[1]=pa,S.camI[0]=$o,S.camI[1]=Ol,Ut.quality=$,ie(),xa&&!or)return!0;if(Ze=null,ea=C,!xa||!bt.frozenTexture){S.frz[2]=0,S.frzTex=null,S.frzBand.fill(0);return}S.frzTex=bt.frozenTexture,S.frz[0]=1/bt.frozenWidth,S.frz[1]=1/bt.frozenHeight,S.frz[2]=1,hn=C,ae.lightFreezes++,ae.lightFreezeCams=Un}let xl=-1,zr=null,Qi=null,Wr=0,Ji=0,ts=0,es=0,Sc=-1,yl=0,ns=!1,Ml="",Ec=12,Bo=64,Sa=new Int32Array(Ec*4),Za=0,na=new Int32Array(Bo*4),fo=new Int32Array(Bo*4),jo=new Int32Array(Bo*4),Fr=new Float32Array(Bo*4),wl=0;function zc(){Xo=wl;for(let X=0;X<Xo;X++){let J=X*4,st=Math.floor(Fr[J]-ts),bt=Math.floor(Fr[J+1]-es);na[J]=st,na[J+1]=bt,na[J+2]=Math.ceil(Fr[J]+Fr[J+2]-ts)-st,na[J+3]=Math.ceil(Fr[J+1]+Fr[J+3]-es)-bt}}let Xo=0,gl=0;function a1(X,J,st,bt,Pt){if(yl++,X!==Ml||Za<0)return;if(Za>=Ec){Za=-1;return}let Xt=Za*4;Sa[Xt]=J|0,Sa[Xt+1]=st|0,Sa[Xt+2]=bt|0,Sa[Xt+3]=Pt|0,Za++}function Fc(X,J,st,bt,Pt){let Xt=zr,pe=X.albedo,ee=X.aux,Tt=Math.max(0,J),_e=Math.max(0,st),Ce=Math.min(Wr,J+bt),gn=Math.min(Ji,st+Pt);for(let Oe=_e;Oe<gn;Oe++)for(let vn=Tt,ge=(Oe*Wr+Tt)*4,Un=(Oe*Wr+Tt)*2;vn<Ce;vn++,ge+=4,Un+=2)Xt[Un]=ee[ge],Xt[Un+1]=pe[ge+3]}function Lc(X){let J=zr;for(let st=0;st<Xo;st++){let bt=st*4,Pt=Math.max(0,na[bt]),Xt=Math.max(0,na[bt+1]),pe=Math.min(Wr,na[bt]+na[bt+2]),ee=Math.min(Ji,na[bt+1]+na[bt+3]);for(let Tt=Xt;Tt<ee;Tt++)for(let _e=Pt,Ce=(Tt*Wr+Pt)*2;_e<pe;_e++,Ce+=2)J[Ce]=X,J[Ce+1]=255}fo.set(na),gl=Xo}function r1(){let X=k.sun,J=X.pass;if(!J||X.failed||typeof J.setCasterMap!="function")return;let st=it(),bt=st&&st.albedo&&st.aux?st:null,Pt=bt?bt.width|0:0,Xt=bt?bt.height|0:0,pe=Ct-Sc,ee=yl,Tt=ns;if(Sc=Ct,yl=0,ns=!1,!bt||!(Pt>0&&Xt>0)||bt.albedo.length<Pt*Xt*4||bt.aux.length<Pt*Xt*4){J.setCasterMap(null),Qi=null,Za=0,Ml="",gl=0;return}let _e=Pt*Xt,Ce=typeof J.objZByte=="number"?J.objZByte:108,gn=Qi===bt.albedo&&Wr===Pt&&Ji===Xt&&!!zr&&Za>=0&&pe===ee&&typeof J.updateCasterMap=="function"&&J.hasCasterMap;try{if(gn){let Oe=zr;for(let ge=0;ge<Za;ge++)Fc(bt,Sa[ge*4],Sa[ge*4+1],Sa[ge*4+2],Sa[ge*4+3]);let vn=Tt?gl:0;for(let ge=0;ge<vn;ge++)Fc(bt,fo[ge*4],fo[ge*4+1],fo[ge*4+2],fo[ge*4+3]);jo.set(fo),Tt&&zc(),Lc(Ce);for(let ge=0;ge<Za;ge++)J.updateCasterMap(Oe,Pt,Sa[ge*4],Sa[ge*4+1],Sa[ge*4+2],Sa[ge*4+3]);for(let ge=0;ge<vn;ge++)J.updateCasterMap(Oe,Pt,jo[ge*4],jo[ge*4+1],jo[ge*4+2],jo[ge*4+3]);if(Tt)for(let ge=0;ge<Xo;ge++)J.updateCasterMap(Oe,Pt,na[ge*4],na[ge*4+1],na[ge*4+2],na[ge*4+3])}else{(!zr||zr.length<_e*2)&&(zr=new Uint8Array(_e*2)),Wr=Pt,Ji=Xt,ts=bt.x||0,es=bt.y||0,Qi=bt.albedo,Ml=bt.name||"";let Oe=bt.albedo,vn=bt.aux,ge=zr;for(let Un=0,pn=0,cn=0;Un<_e;Un++,pn+=4,cn+=2)ge[cn]=vn[pn],ge[cn+1]=Oe[pn+3];zc(),Lc(Ce),J.setCasterMap(ge,Pt,Xt,ts,es)}}catch(Oe){console.warn("[renderer] world-space shadow mask failed \u2014 the sun pass marches the screen.",Oe);try{J.setCasterMap(null)}catch{}Qi=null}Za=0,ie()}let bl=["gbuffer","extract","sun","gi","shafts","composite","fx","bloom","lut","ui","present"],_l=0,vl=1,kl=2,Al=3,Tl=4,Sl=5,El=6,zl=7,Fl=8,Ll=9,Rl=10,Ea=new Float64Array(bl.length),qo=!1,Il=16;function Oa(X){U&&U.begin(bl[X]),qo&&(B[F]=performance.now())}function Na(X){if(qo&&(Ea[X]=performance.now()-B[F]),U&&U.end(),g){let J=p.getError();J!==p.NO_ERROR&&J!==p.CONTEXT_LOST_WEBGL&&(ae.glErrors++,An.has(X)||(An.add(X),console.error(`[renderer] GL error 0x${J.toString(16)} after pass "${bl[X]}"`)))}}function as(X,J){let st=X.white?V:q;if(!X.pass||X.failed||vt.has(X.name))return st;let bt=st;try{let Pt=J?X.pass.render(Ut,J):X.pass.render(Ut);if(!(Pt instanceof WebGLTexture))throw new Error("render() did not return a WebGLTexture");bt=Pt}catch(Pt){X.failed=!0,yn(),console.warn(`[renderer] ${X.name} pass failed \u2014 disabled, using a neutral texture.`,Pt)}return ie(),bt}let Go=null;if(m&&typeof ResizeObserver<"u"){Go=new ResizeObserver(X=>{let J=X[X.length-1],st=J.devicePixelContentBoxSize;if(st&&st[0])At=st[0].inlineSize,tt=st[0].blockSize;else{let bt=window.devicePixelRatio||1,Pt=J.contentBoxSize&&J.contentBoxSize[0];At=Math.round((Pt?Pt.inlineSize:J.contentRect.width)*bt),tt=Math.round((Pt?Pt.blockSize:J.contentRect.height)*bt)}});try{Go.observe(t,{box:"device-pixel-content-box"})}catch{Go.observe(t)}}function o1(){if(!m)return;let X=At,J=tt;if(!(X>0&&J>0)){let st=typeof window<"u"&&window.devicePixelRatio||1;X=Math.round((t.clientWidth||0)*st),J=Math.round((t.clientHeight||0)*st)}X>0&&J>0&&(t.width!==X||t.height!==J)&&(t.width=X,t.height=J)}let Rc=X=>{X.preventDefault(),rt=!0,ae.contextLost=!0,K=!1},Ic=()=>{try{let X=performance.now();re(),rt=!1,ae.contextLost=!1;let J=performance.now();typeof wn.onContextRestored=="function"&&wn.onContextRestored(),ae.restoreMs[0]=J-X,ae.restoreMs[1]=performance.now()-J}catch(X){console.error("[renderer] could not rebuild GL resources after context restore",X)}};t.addEventListener("webglcontextlost",Rc),t.addEventListener("webglcontextrestored",Ic);function Oc(X,J){let st=v.classes;switch(X){case"final":return R.render(oe,Be,Yt.gAux,S,st,!0,J,Yt.gAlbedo);case"prelut":return R.render(oe,Be,Yt.gAux,S,st,!1,J,Yt.gAlbedo);case"albedo":case"depth":case"normal":case"emissive":case"occluder":return R.renderDebug(X,Yt.gAlbedo,Yt.gAux,Yt.gAlbedo,st,1,J);case"scene":return R.renderDebug("scene",Yt.gAlbedo,Yt.gAux,Y.texture,st,1,J);case"sun":return R.renderDebug("sun",Yt.gAlbedo,Yt.gAux,Yt.sun,st,1,J);case"shadow":return R.renderDebug("shadow",Yt.gAlbedo,Yt.gAux,Yt.sun,st,1,J);case"material":case"occlusion":return R.renderDebug(X,Yt.gAlbedo,Yt.gAux,Yt.gMat,st,1,J);case"gi":return R.renderDebug("gi",Yt.gAlbedo,Yt.gAux,Yt.gi,st,2,J);case"shafts":return R.renderDebug("shafts",Yt.gAlbedo,Yt.gAux,Yt.shafts,st,2,J);case"bloom":return R.renderDebug("linear",Yt.gAlbedo,Yt.gAux,Be,st,1,J);case"hdr":return R.renderDebug("linear",Yt.gAlbedo,Yt.gAux,oe,st,1,J);case"fog":case"light":case"lightstops":case"haze":{let bt=N.render(Yt,S,X==="fog"?di.fog:X==="haze"?di.haze:di.light,N.scratch);return X==="light"?R.renderDebug("lightHatch",Yt.gAlbedo,Yt.gAux,bt,st,.5,J):X==="lightstops"?R.renderDebug("lightStops",Yt.gAlbedo,Yt.gAux,bt,st,1,J):R.renderDebug("linear",Yt.gAlbedo,Yt.gAux,bt,st,X==="haze"?2:1,J)}default:return Cn.has(X)||(Cn.add(X),console.warn(`[renderer] unknown debugView "${X}" \u2014 showing final`)),R.render(oe,Be,Yt.gAux,S,st,!0,J,Yt.gAlbedo)}}let Nc=X=>X==="final"||X==="prelut"||!Ku.includes(X),Dc=null,wn={canvas:t,get gl(){return p},get caps(){return b},width:n,height:r,bufWidth:a,bufHeight:o,depth:i,batch:w,fx:T,ui:O,debugView:"final",stats:ae,ctx:Ut,camera:{x:0,y:0},time:0,get quality(){return $},get layout(){return j.layout},setEnvironment(X){I=X||ze},get environment(){return I},frameLights(){let X=["pool","point","spark","glow"],J=[];for(let st=0;st<ye;st++){let bt=Jt[st];J.push({name:bt.name,x:bt.x,y:bt.y,radius:bt.radius,kind:X[bt.kind]||"pool",intensity:bt.intensity,color:[bt.color[0],bt.color[1],bt.color[2]]})}return J},setLayers(X,J){W=X||[],kt=J,xt.length=0,Q.clear(),ct=0,jt=!1;let st=S.playExt;st[0]=st[1]=Pr,st[2]=st[3]=-Pr;for(let Xt of W){let pe=Xt&&Xt.parallax,ee=Xt?Xt.width|0:0,Tt=Xt?Xt.height|0:0;if(!Xt||pe&&(pe[0]!==1||pe[1]!==1)||ee<=0||Tt<=0)continue;let _e=Xt.x|0,Ce=Xt.y|0;_e<st[0]&&(st[0]=_e),Ce<st[1]&&(st[1]=Ce),_e+ee-1>st[2]&&(st[2]=_e+ee-1),Ce+Tt-1>st[3]&&(st[3]=Ce+Tt-1)}st[2]<st[0]&&(st[0]=st[1]=-Pr,st[2]=st[3]=Pr);for(let Xt of W)!Xt||!Xt.aux||!Xt.albedo||!Xt.parallax||Xt.parallax[0]!==1||Xt.parallax[1]!==1||J&&J.keep&&J.keep.indexOf(Xt.name)<0||xt.push(Xt);let bt=J&&J.keep?J.keep:null,Pt=W.length!==$t.length;for(let Xt=0;Xt<W.length&&!Pt;Xt++){let pe=W[Xt],ee=$t[Xt];(!pe||pe!==ee&&pe.albedo!==ee)&&(Pt=!0)}$t.length=0;for(let Xt=0;Xt<W.length;Xt++){let pe=W[Xt];$t.push(pe?!bt||bt.indexOf(pe.name)>=0?pe.albedo:pe:null)}rt||v.setLayers(W,J),Ct++,Pt&&(C++,S.darkEnv=null),Pt?(_n(),Wn()):gt(0,0,0,0),Vt=!1},get layersPending(){return rt?0:v.pending},get layerStats(){return v.stats},updateLayerRect(X,J,st,bt,Pt){if(rt)return!1;a1(X,J,st,bt,Pt);let Xt=it();return Xt&&Xt.name===X&&gt(J,st,bt,Pt),Ct++,v.updateLayerRect(X,J,st,bt,Pt)},setScreenShake(X,J){zt[0]=+X||0,zt[1]=+J||0},setZoom(X,J,st){j.setZoom(X,J,st)},get zoom(){return j.zoom},setDarkMap(X,J,st,bt){let Pt=S.darkMap;if(X|=0,J|=0,!st||!(X>0&&J>0)||st.length<X*J)return wn.clearDarkMap(),!1;let Xt=X*J,pe=0;for(let ee=0;ee<Xt;ee++)pe+=st[ee];return Pt.cols=X,Pt.rows=J,Pt.data=st,Pt.x=bt?pt(bt.x,0):0,Pt.y=bt?pt(bt.y,0):0,Pt.tile=bt?Math.max(1,pt(bt.tile,8)):8,Pt.mean=pe/(255*Xt),Pt.on=!0,Pt.version++,Vt=!1,!0},clearDarkMap(){let X=S.darkMap;!X.on&&!X.data||(X.on=!1,X.data=null,X.mean=1,X.version++,Vt=!1)},get darkMap(){return S.darkMap.on?S.darkMap:null},setCasterRects(X,J){let st=X?Math.max(0,Math.min(Bo,Math.min(J===void 0?1/0:J|0,X.length/4|0))):0,bt=st===wl;for(let Pt=0;Pt<st*4&&bt;Pt++)Fr[Pt]!==Math.fround(+X[Pt])&&(bt=!1);if(bt)return st;for(let Pt=0;Pt<st*4;Pt++)Fr[Pt]=+X[Pt];return wl=st,ns=!0,Vt=!1,st},onContextRestored:null,begin(X,J){S.camF[0]=+X.x||0,S.camF[1]=+X.y||0,S.camI[0]=Math.floor(S.camF[0]),S.camI[1]=Math.floor(S.camF[1]),B[A]=B[Z],B[Z]=J!==void 0?J:(performance.now()-Nt)/1e3,S.time[0]=B[Z],wn.camera.x=S.camF[0],wn.camera.y=S.camF[1],wn.time=B[Z],Ut.camera.x=S.camI[0],Ut.camera.y=S.camI[1],Ut.cameraF.x=S.camF[0],Ut.cameraF.y=S.camF[1],Ut.time=B[Z],Ut.dt=B[Z]-B[A],w.clear().resetStyle(),T.clear().resetStyle(),O.clear(),ye=0,K=!0},addLight(X){if(ye>=Es)return;let J=Jt[ye];J||(J=Jt[ye]={x:0,y:0,color:new Float32Array(3),intensity:1,radius:64,kind:0,soft:!1,aspect:1,gi:1,important:!1,name:""},he[ye]={x:0,y:0,color:J.color,intensity:1,radius:64,kind:0,soft:!1,aspect:1,gi:1,important:!1,name:""}),J.important=!!X.important,J.name=typeof X.name=="string"?X.name:"",J.x=X.x,J.y=X.y,J.intensity=pt(X.intensity,1),J.radius=pt(X.radius,64*Ve(n,r)),J.soft=!!X.soft,J.aspect=Math.min(8,Math.max(.125,pt(X.aspect,1))),J.gi=Math.min(4,Math.max(0,pt(X.gi,1)));let st=X.kind;J.kind=st==="point"||st===1?1:st==="spark"||st===2?2:st==="glow"||st===3?3:0,Nn(J.color,X.color,1,1,1),ye++},end(){if(!K||rt||p.isContextLost()){K=!1;return}K=!1,Vt=!1,wn._frame(),Sr()},_frame(){qo=St&&(Il<=1||ae.frame%Il===0),qo&&(B[D]=performance.now());let X=S.camI[0],J=S.camI[1];o1(),Ds(I,S,Ut,n,r),ie();let st=0,bt=!1;v.pending===0?(ia()&&(Xe(),bt=!0),xl!==Ct&&(bt=!0),(xl!==Ct||ns)&&(xl=Ct,r1())):(S.frz[2]=0,le=-1),Ft(Lt||_t,bt),Oa(_l),st+=v.render(S,w),Na(_l);for(let pn=0;pn<ye;pn++){let cn=Jt[pn],Ln=he[pn];Ln.x=cn.x-X+Cr,Ln.y=cn.y-J+Cr,Ln.intensity=cn.intensity,Ln.radius=cn.radius,Ln.kind=cn.kind,Ln.soft=cn.soft,Ln.aspect=cn.aspect,Ln.gi=cn.gi,Ln.important=cn.important,Ln.name=cn.name}for(ot(),nt(),wt(),sn(),ue.length>ye&&(ue.length=ye);ue.length<ye;)ue.push(he[ue.length]);Oa(vl);let Pt=!!k.gi.pass&&!k.gi.failed&&!vt.has("gi"),Xt=Pt&&$!=="low"&&(typeof k.gi.pass.wantsGuard!="function"||k.gi.pass.wantsGuard($))?at:0,pe=0;if(Xt>0){st+=v.renderWide(S,w,Xt);let pn=v.wideTarget;(!dt||dt.target.width!==a+2*Xt)&&(dt&&dt.dispose(),dt=zs(p,b,{width:a+2*Xt,height:o+2*Xt})),st+=dt.render(pn.tex[0],pn.tex[1],S,he,ye,Xt),Y.copyFrom(dt.target,Xt),pe=dt.lightsDrawn,Ut.sceneWide=dt.texture,Ut.gAlbedoWide=pn.tex[0],Ut.guard=Xt}else{let pn=$==="low"&&Pt&&typeof k.gi.pass.lowPool=="function"&&k.gi.pass.lowPool();st+=Y.render(Yt.gAlbedo,Yt.gAux,S,he,pn?0:ye),pe=pn?ye:Y.lightsDrawn,Ut.sceneWide=null,Ut.gAlbedoWide=null,Ut.guard=0}Na(vl);let ee=2166136261,Tt=2166136261;ee=Math.imul(ee^X,16777619),ee=Math.imul(ee^J,16777619),ee=Math.imul(ee^Ct,16777619),ee=Math.imul(ee^Xt,16777619),ee=Math.imul(ee^v.scrollHash(S.camF),16777619),ee=Math.imul(ee^w.hash(),16777619),G[0]=S.gain[0],G[1]=S.gain[1],G[2]=S.lightGain,G[3]=ye;for(let pn=0;pn<8;pn++)ee=Math.imul(ee^ut[pn],16777619);for(let pn=0;pn<ye;pn++){let cn=he[pn];G[0]=cn.x,G[1]=cn.y,G[2]=cn.radius,G[3]=cn.intensity>0?1:0;for(let pa=0;pa<8;pa++)ee=Math.imul(ee^ut[pa],16777619);let Ln=cn.intensity*(cn.gi??1)*(cn.soft?-1:1);G[0]=cn.color[0]*Ln,G[1]=cn.color[1]*Ln,G[2]=cn.color[2]*Ln;for(let pa=0;pa<6;pa++)Tt=Math.imul(Tt^ut[pa],16777619)}ee&=1073741823,Tt&=1073741823,Ut.fieldStatic=!_t&&ee===Dt,Ut.sceneStatic=Ut.fieldStatic&&Tt===Et,Dt=ee,Et=Tt,Ut.sceneEmpty=!_t&&pe===0&&!w.hasEmissive&&!v.emissiveInView(S.camF,Xt),Ut.giFull=Lt,Ut.gAlbedo=Yt.gAlbedo,Ut.gAux=Yt.gAux,Ut.scene=Y.texture,Ut.env=I,Ut.time=B[Z],Ut.dt=B[Z]-B[A],Ut.frame=ae.frame,Ut.camera.x=X,Ut.camera.y=J,Ut.cameraF.x=S.camF[0],Ut.cameraF.y=S.camF[1],Ut.quality=$,Oa(kl),Yt.sun=as(k.sun),Na(kl),Ut.sunTex=Yt.sun,Oa(Al),Yt.gi=as(k.gi),Na(Al),Ut.giTex=Yt.gi;let _e=k.gi.pass&&!k.gi.failed?k.gi.pass.directionTex:null;Yt.giDir=_e instanceof WebGLTexture?_e:null;let Ce=k.gi.pass&&!k.gi.failed&&Yt.gi!==q?k.gi.pass.encoding:null;Yt.giRange=Ce&&Ce.type==="sqrt"?Ce.range|0:0,Oa(Tl);let gn=S.frz[2]>.5&&!!S.frzTex&&!vt.has("shafts"),Oe=k.shafts.pass,vn=Bt||v.classes.far<0||!Oe||!Oe.canFreeze;Yt.shafts=gn?S.frzTex:vn?as(k.shafts):q,Yt.frozen=gn,Na(Tl),Ut.shaftsTex=Yt.shafts,Oa(Sl),Yt.matOn=v.hasMat||ms()>1,Yt.matOn&&mn(I),oe=N.render(Yt,S),st++,Na(Sl),Oa(El),Yt.dark=N.dark,Yt.matTab=Yt.matOn?N.materials:null,T.flush(N.target,Yt,S)>0&&st++,Na(El),Oa(zl),Be=$==="low"&&!qt?q:as(k.bloom,oe),Na(zl),Oa(Fl);let ge=Oc(wn.debugView,R.target);st++,Na(Fl),Oa(Ll),O.flush()>0&&st++,Na(Ll),Oa(Rl),j.render(ge,Nc(wn.debugView)?O.target.tex[0]:null,v.classes,p.drawingBufferWidth,p.drawingBufferHeight,It,h,d,zt),st++,Na(Rl);let Un=k.gi.pass;ae.giSkipped=Un&&!k.gi.failed&&!vt.has("gi")&&Un.debug?Un.debug.stats.skipped:"none",U&&U.poll(),Mt=!0,ae.frame++,ae.drawCalls=st,ae.batchInstances=w.lastCount,ae.fxInstances=T.lastCount,ae.uiInstances=O.lastCount,ae.instances=w.lastCount+T.lastCount+O.lastCount,ae.lights=ye,ae.points=N.pointStats.used,ae.pointCandidates=N.pointStats.candidates,ae.lightBudget=N.pointStats,ae.gpuBytes=Jc(p),ae.scale=j.layout.scale,qo&&(Te.gbuffer=Ea[_l],Te.extract=Ea[vl],Te.sun=Ea[kl],Te.gi=Ea[Al],Te.shafts=Ea[Tl],Te.composite=Ea[Sl],Te.fx=Ea[El],Te.bloom=Ea[zl],Te.lut=Ea[Fl],Te.ui=Ea[Ll],Te.present=Ea[Rl],Te.total=performance.now()-B[D])},capture(X){let J=new Uint8Array(n*r*4);if(rt||!Mt)return{width:n,height:r,data:J};let st=X??wn.debugView;ie();let bt=st===wn.debugView?R.texture:Oc(st,R.scratch);return L||(L=ke(p,{width:n,height:r,attachments:[{}]})),j.compose(bt,Nc(st)?O.target.tex[0]:null,v.classes,L),p.readPixels(0,0,n,r,p.RGBA,p.UNSIGNED_BYTE,J),p.bindFramebuffer(p.FRAMEBUFFER,null),{width:n,height:r,data:J}},captureDataURL(X,J=1){return wn.captureSettle&&!Vt&&!rt&&Mt&&!p.isContextLost()&&wn.settle(),ah(wn.capture(X),J,Dc||(Dc=document.createElement("canvas")))},setQuality(X){Zt.set(!1),Pn(X)},setAutoQuality(X){if(!X){Zt.set(!1);return}Zt.set(X,performance.now());let J=Wt.indexOf($);b&&b.software&&J>Zt.floorIndex?$r(Wt[Zt.floorIndex],"software"):J<Zt.floorIndex?Pn(Wt[Zt.floorIndex]):J>Zt.ceilIndex&&Pn(Wt[Zt.ceilIndex]),ae.autoTier=$},get autoQuality(){return Zt.on?Zt.info($):null},noteHidden(){Zt.hidden()},onAutoQuality:null,captureSettle:!0,get shaftMarch(){return Bt},set shaftMarch(X){Bt=!!X,le=-1},get lowBloom(){return qt},set lowBloom(X){qt=!!X},get skyPending(){return Pe&&Ae<me},finishSky(){return rt||!v||p.isContextLost()||v.pending>0?!1:(Ds(I,S,Ut,n,r),Ft(!0),!!Ut.skyMap)},get skyMapEnabled(){return be},set skyMapEnabled(X){be=!!X,ve=-1,Dt=-1,Et=-1,Vt=!1},get scrollClasses(){return rt||!v?[]:v.scrollClasses()},get lightPending(){return Tn=3,Hn=C,se||!rt&&!!v&&(v.pending>0||ea!==C)},finishLight(){if(rt||!v||p.isContextLost()||v.pending>0||He!==C)return!1;if(Ds(I,S,Ut,n,r),ie(),se||ia()){Ia=!0;try{Xe()}finally{Ia=!1}ie()}return!se},get freezeQuality(){return $},setPassEnabled(X,J){let st=k[X];if(!st)return!1;let bt=!!st.pass&&!st.failed&&!vt.has(X);return J?(vt.delete(X),!st.pass&&!st.failed&&!rt&&$n(st,!0)):vt.add(X),(!!st.pass&&!st.failed&&!vt.has(X))===bt||(Dt=-1,Et=-1,Vt=!1,X==="shafts"&&(le=-1,S.frz[2]=0),X==="gi"&&(ve=-1),yn()),!0},passEnabled(X){let J=k[X];return!!J&&!!J.pass&&!J.failed&&!vt.has(X)},passObject(X){let J=k[X];return J&&J.pass&&!J.failed?J.pass:null},bench(X){let J=Math.max(2,(X&&X.frames||40)&-2),st=Math.max(1,X&&X.rounds||3),bt=["gi","sun","shafts","bloom"],Pt={frames:J,rounds:st,quality:$,guard:at,total:0,base:0,gi:0,sun:0,shafts:0,bloom:0};if(rt||p.isContextLost())return Pt;let Xt=bt.map(_e=>vt.has(_e)),pe=()=>{bt.forEach((_e,Ce)=>{Xt[Ce]?vt.add(_e):vt.delete(_e)})},ee=new Float64Array(bt.length+2).fill(1/0);_t=!0;try{for(let _e=0;_e<st;_e++){pe(),ee[0]=Math.min(ee[0],ta(J));for(let Ce=0;Ce<bt.length;Ce++)pe(),vt.add(bt[Ce]),ee[1+Ce]=Math.min(ee[1+Ce],ta(J));for(let Ce of bt)vt.add(Ce);ee[bt.length+1]=Math.min(ee[bt.length+1],ta(J))}}finally{pe(),_t=!1,Dt=-1,Et=-1}let Tt=_e=>Math.round(_e*1e3)/1e3;return Pt.total=Tt(ee[0]),Pt.base=Tt(ee[bt.length+1]),Pt.gi=Tt(ee[0]-ee[1]),Pt.sun=Tt(ee[0]-ee[2]),Pt.shafts=Tt(ee[0]-ee[3]),Pt.bloom=Tt(ee[0]-ee[4]),Pt},async calibrate(X){let J=X&&X.budgetMs||8,st=Math.max(2,(X&&X.frames||24)&-2),bt=X&&X.gapMs!=null?Math.max(0,+X.gapMs||0):60,Pt=X&&X.tiers||["high","med","low"],Xt=$,pe={budgetMs:J,pick:Xt};if(rt||p.isContextLost()||!Pt.length)return Xt;let ee=Pt[Pt.length-1],Tt=!!(b&&b.software)&&!(X&&X.measure===!0);Tt&&(pe.software=!0),_t=!0;try{for(let Ce of Tt?[]:Pt){Pn(Ce),wn._frame(),un();let gn=performance.now();wn._frame(),un();let Oe=performance.now()-gn;if(Oe<J*6&&(Oe=ta(4)),Oe<J*4){Oe=1/0;for(let vn=0;vn<3&&(Oe=Math.min(Oe,ta(st)),!(Oe<J*.6||rt||p.isContextLost()));vn++)_t=!1,await new Promise(ge=>setTimeout(ge,bt)),_t=!0}if(pe[Ce]=Math.round(Oe*100)/100,Oe<J){ee=Ce;break}if(rt||p.isContextLost())break}}finally{_t=!1,Dt=-1,Et=-1}pe.pick=ee,ae.calibration=pe;let _e=!(X&&X.apply===!1);return Pn(_e?ee:Xt),_e&&X&&X.auto?wn.setAutoQuality({floor:Pt[Pt.length-1],ceil:Pt[0]}):_e&&Zt.set(!1),ee},settle(X=8,J=!0){if(rt||p.isContextLost())return 0;J&&_n(),Lt=!0;try{for(let st=0;st<X;st++)wn._frame()}finally{Lt=!1}return Vt=X>=8&&J,X},setGuardBand(X){at=Math.max(0,Math.min(128,X|0)),at===0&&!rt&&(v.freeWide(),dt&&(dt.dispose(),dt=null)),Dt=-1,Et=-1},get guardBand(){return at},setProfile(X,J){St=!!X,J!==void 0&&(Il=Math.max(1,J|0))},setScale(X){It=X>0?X:0},preloadPalette(X,J){let st=()=>{if(rt)return;let bt=R.resolve(X);bt&&(ae.lutBuildMs=bt.buildMs)};if(J&&J.async)return wf(X,J).then(st);st()},clientToView(X,J){let st=t.getBoundingClientRect(),bt=j.layout,Pt=st.width>0?t.width/st.width:1,Xt=st.height>0?t.height/st.height:1;return{x:((X-st.left)*Pt-bt.x)/bt.scale,y:((J-st.top)*Xt-bt.y)/bt.scale}},get contextLost(){return rt},dispose(){if(t.removeEventListener("webglcontextlost",Rc),t.removeEventListener("webglcontextrestored",Ic),Go&&Go.disconnect(),!rt){for(let X of["sun","gi","shafts","bloom"]){let J=k[X];if(J.pass&&typeof J.pass.dispose=="function")try{J.pass.dispose()}catch{}}w.dispose(),T.dispose(),O.dispose(),v.dispose(),Y.dispose(),N.dispose(),R.dispose(),j.dispose(),dt&&dt.dispose(),we&&(we.dispose(),we=null),U&&typeof U.dispose=="function"&&U.dispose(),L&&L.dispose(),p.deleteTexture(V),p.deleteTexture(q)}}};return re(),wn}function ah(t,e=1,n){let r=n||document.createElement("canvas"),a=Math.max(1,Math.round(e));if(r.width=t.width,r.height=t.height,r.getContext("2d").putImageData(new ImageData(new Uint8ClampedArray(t.data.buffer,t.data.byteOffset,t.data.length),t.width,t.height),0,0),a===1)return r.toDataURL("image/png");let s=document.createElement("canvas");s.width=t.width*a,s.height=t.height*a;let i=s.getContext("2d");return i.imageSmoothingEnabled=!1,i.drawImage(r,0,0,s.width,s.height),s.toDataURL("image/png")}var Cr,Pr,Hu,Vu,Yu,Ku,Zu,Cs,Nm,Cm,pt,Nn,ze,Qu,Pm,Um,Ju,Ns,gi,Gu,$u,Wu,Bm,eh,nh,T0=Je(()=>{Yn();Kn();ko();Zl();fn();Kr();ur();Cf();e0();Ql();o0();iu();Nr();fe();f0();du();y0();g0();Xu();_0();A0();Nr();Cr=1,Pr=1<<29,Hu=640,Vu=360,Yu=48,Ku=Object.freeze(["final","prelut","albedo","depth","normal","emissive","occluder","scene","sun","gi","shafts","fog","light","lightstops","hdr","bloom","haze","material","occlusion","shadow"]),Zu=Object.freeze(["sun","gi","shafts","bloom"]),Cs={sun:x0,gi:Is,shafts:b0,bloom:k0},Nm={sun:!0,gi:!1,shafts:!1,bloom:!1};Cm=t=>Cs[t]??null,pt=(t,e)=>typeof t=="number"&&t===t?t:e,Nn=(t,e,n,r,a)=>{e&&e.length>=3?(t[0]=e[0],t[1]=e[1],t[2]=e[2]):(t[0]=n,t[1]=r,t[2]=a)},ze=Object.freeze({}),Qu=.5,Pm=Object.freeze([.2,.2,.2]),Um=Object.freeze([1,1,1]),Ju=.5,Ns=Object.freeze({width:2,minThick:10,solid:.3}),gi=t=>.2126*t[0]+.7152*t[1]+.0722*t[2],Gu=!1;$u=[.635,.32,.15],Wu=[1.1,.42,.15],Bm=.55,eh=.85,nh=4});var lr={version:1,size:[270,560],scene:[270,560],start:[.78,.9],seed:1,tones:"local",source:{kind:"brief"},palette:{colors:[528166,1515322,2502735,3687009,4937331,269118,1520218,2902648,4678800,6454953,7563333,11707772,16115384,16775373,16775376,3935006,5906997,8010318,9852777,11695493,6115653,9536373,13154472,16773601,16774887,2036269,3417413,4864606,6377844,7891595,9775,1457994,3037798,5076353,7115421,4861709,7426349,10122830,12689016,15386788,1510955,2760769,4010840,5326956,6708865,2180448,4681615,7314624,10537966,13827071,6320248,10334393,14677247,15269119,15400191,2627849,4206365,5916210,7561036,9206375,197909,659234,1317424,2106939,2896711,7677440,11095808,14711327,16755811,16769181],ramps:{r1:[528166,1515322,2502735,3687009,4937331],r2:[269118,1520218,2902648,4678800,6454953],r3:[7563333,11707772,16115384,16775373,16775376],r4:[3935006,5906997,8010318,9852777,11695493],r5:[6115653,9536373,13154472,16773601,16774887],r6:[2036269,3417413,4864606,6377844,7891595],r7:[9775,1457994,3037798,5076353,7115421],r8:[4861709,7426349,10122830,12689016,15386788],r9:[1510955,2760769,4010840,5326956,6708865],r10:[2180448,4681615,7314624,10537966,13827071],r11:[6320248,10334393,14677247,15269119,15400191],r12:[2627849,4206365,5916210,7561036,9206375],r13:[197909,659234,1317424,2106939,2896711],r14:[7677440,11095808,14711327,16755811,16769181]}},planes:[{name:"fore",depth:-1,value:[14,30]},{name:"play",depth:0,value:[33,100]},{name:"mid",depth:.5,value:[27,67]},{name:"far",depth:1,value:[30,100]},{name:"sky",depth:1,value:[24,40]}],shapes:[{id:"night-wall",plane:"sky",role:"mass",shape:{box:[0,0,1,.8]},form:{kind:"flat"},material:{ramp:"r1",body:2,pattern:{cell:.07,kind:"panels"},cast:"none"},tone:2502735},{id:"window-glass",plane:"far",role:"mass",shape:{box:[.695,.05,.26,.25]},form:{kind:"flat"},material:{ramp:"r2",body:2,emis:16,cast:"none"},tone:2902648},{id:"moon",plane:"far",role:"accent",shape:{box:[.83,.075,.085,.048],kind:"ellipse"},form:{kind:"flat"},material:{ramp:"r3",body:2,emis:60,cast:"none"},tone:16115384},{id:"curtain-l",plane:"mid",role:"accent",shape:{box:[.675,.04,.045,.28],edge:{kind:"scallop",amp:.02,cell:.04}},form:{kind:"relief"},material:{ramp:"r4",body:2,pattern:{kind:"weave",cell:.03},cast:"none"},tone:8010318},{id:"curtain-r",plane:"mid",role:"accent",shape:{box:[.94,.04,.045,.28],edge:{kind:"scallop",amp:.02,cell:.04}},form:{kind:"relief"},material:{ramp:"r4",body:2,pattern:{kind:"weave",cell:.03},cast:"none"},tone:8010318},{id:"wall-clock",plane:"far",role:"accent",shape:{box:[.63,.06,.055,.032],kind:"ellipse"},form:{kind:"flat"},material:{ramp:"r5",body:2,cast:"none"},tone:13154472},{id:"far-cabinet",plane:"far",role:"mass",shape:{box:[.63,.345,.36,.085]},form:{kind:"relief"},material:{ramp:"r6",body:2,pattern:{kind:"panels",cell:.03},cast:"none"},tone:4864606},{id:"backsplash",plane:"mid",role:"mass",shape:{box:[.615,.435,.385,.165]},form:{kind:"flat"},material:{ramp:"r7",body:2,pattern:{cell:.035,kind:"courses"},cast:"none"},tone:3037798},{id:"counter-top",plane:"mid",role:"mass",shape:{box:[.6,.6,.4,.045]},form:{kind:"relief"},material:{ramp:"r8",body:2,pattern:{kind:"boards",cell:.03},cast:"none"},tone:10122830},{id:"counter-body",plane:"mid",role:"mass",shape:{box:[.625,.645,.375,.195]},form:{kind:"relief"},material:{ramp:"r9",body:2,pattern:{kind:"panels",cell:.03},cast:"none"},tone:4010840},{id:"fridge-frame",plane:"play",role:"mass",shape:{box:[.075,.125,.53,.715]},form:{kind:"relief"},material:{ramp:"r10",body:2,pattern:{kind:"panels",cell:.03},cast:"form"},tone:7314624},{id:"fridge-inside",plane:"play",role:"mass",shape:{box:[.105,.152,.465,.66]},form:{kind:"flat"},material:{ramp:"r11",body:2,pattern:{kind:"panels",cell:.03},emis:28,cast:"none"},tone:14677247},{id:"rug",plane:"play",role:"accent",shape:{box:[.2,.875,.6,.09]},form:{kind:"plane",pitch:58,horizon:.8},material:{ramp:"r4",body:2,pattern:{kind:"weave",cell:.03},cast:"none"},tone:8010318},{id:"floor",plane:"play",role:"mass",shape:{box:[0,.84,1,.16]},form:{kind:"plane",pitch:58,horizon:.84},material:{ramp:"r12",body:2,pattern:{cell:.055,kind:"courses"},light:{reflect:.45,gloss:.7},cast:"slab"},tone:5916210},{id:"fore-left",plane:"fore",role:"mass",shape:{box:[0,0,.05,1],edge:{kind:"scallop",amp:.03,cell:.05}},form:{kind:"relief"},material:{ramp:"r13",body:2,cast:"form"},tone:1317424},{id:"fore-right",plane:"fore",role:"mass",shape:{box:[.95,0,.05,1],edge:{kind:"scallop",amp:.03,cell:.05}},form:{kind:"relief"},material:{ramp:"r13",body:2,cast:"form"},tone:1317424},{id:"hero",plane:"play",role:"mass",shape:{box:[.68,.74,.2,.16]},form:{kind:"flat"},material:{ramp:"r14",body:2,cast:"none"},tone:14711327,figure:!0},{id:"fore-top",plane:"fore",role:"mass",shape:{box:[0,0,1,.03]},form:{kind:"relief"},material:{ramp:"r13",body:2,cast:"form"},tone:1317424}],light:{key:{azimuth:250,elevation:35,behind:!1,color:9419007,intensity:.55},fill:{near:.48,far:.5},haze:{color:1845064,from:.1,to:.6},lamps:[{plane:"play",color:12577535,radius:.85,x:.32,y:.46}],mirrors:[{axis:"y",line:.84,plane:"play"}]},motion:[],regions:[{name:"fridge-light-pool",box:[.05,.45,.55,.5],shape:"fridge-inside"},{name:"floor-cold-spill",box:[.1,.79,.6,.2],shape:"floor"},{name:"window-moon",box:[.68,.04,.3,.28],shape:"window-glass"}]};var Qa=.016666666666666666,u1=5;function Uc(t){let e=t.step??Qa,n=e*1e3,r=t.maxSteps??u1,a=t.update,o=t.render??(()=>{}),s=t.frozenUpdate??null,i=t.now??(()=>globalThis.performance.now()),l=globalThis,c=t.raf??(typeof l.requestAnimationFrame=="function"?x=>l.requestAnimationFrame(x):x=>setTimeout(()=>x(i()),16)),f=t.caf??(typeof l.cancelAnimationFrame=="function"?x=>l.cancelAnimationFrame(x):x=>clearTimeout(x)),u=0,h=0,m=!1,d=-1,g=null;function y(){if(E.tick++,E.hitstopLeft>0){E.hitstopLeft--,s&&s(e);return}a(e),E.frame++,E.time=E.frame*e,h>0&&--h===0&&(E.timeScale=1)}function M(x){if(!E.running)return;g=c(M);let p=d<0?n:x-d;d=x,E.advance(p)}let E={running:!1,paused:!1,frame:0,tick:0,time:0,alpha:0,timeScale:1,hitstopLeft:0,stats:{stepsLastFrame:0,droppedMs:0,frames:0},start(){E.running||(E.running=!0,d=-1,g=c(M))},stop(){E.running=!1,g!==null&&f(g),g=null},pause(x=!0){E.paused=x,x||(u=0)},resume(){E.pause(!1)},step(x=1){for(let p=0;p<x;p++)y();u=0,E.alpha=0,o(0)},hitstop(x){x>E.hitstopLeft&&(E.hitstopLeft=x|0)},slowMo(x,p){E.timeScale=x>0?x:1,h=Math.max(0,p|0),h===0&&(E.timeScale=1)},resetAccumulator(){u=0,d=-1,m=!0},advance(x){let p=0;if(!E.paused){let b=x<0?0:x>250?250:x;for(Math.abs(b-n)<1.5?b=n:Math.abs(b-n*.5)<1?b=n*.5:Math.abs(b-n*2)<2&&(b=n*2),u+=b*E.timeScale,m=!1;u>=n-1e-6&&p<r;){if(y(),p++,m){u=0;break}u-=n}m=!1,u<0&&(u=0),u>=n&&(E.stats.droppedMs+=u-u%n,u%=n),E.alpha=u/n}return E.stats.stepsLastFrame=p,E.stats.frames++,o(E.paused?0:E.alpha),p}};return E}fe();function za(t){let e=t>>>0,n=()=>{e=e+1831565813>>>0;let r=e;return r=Math.imul(r^r>>>15,r|1),r^=r+Math.imul(r^r>>>7,r|61),((r^r>>>14)>>>0)/4294967296};return Object.assign(n,{range:(r,a)=>r+(a-r)*n(),int:(r,a)=>r+Math.floor(n()*(a-r+1)),chance:r=>n()<r,pick:r=>r[Math.floor(n()*r.length)],signed:()=>n()*2-1,fork:(r=0)=>za(Math.imul(e^2654435769,2246822507)+r*3266489909>>>0)})}function de(t,e,n=0){let r=(Math.imul(t|0,668265261)^Math.imul(e|0,374761393)^Math.imul(n|0,2654435761))>>>0;return r=Math.imul(r^r>>>15,739982445)>>>0,r=Math.imul(r^r>>>12,695872825)>>>0,((r^r>>>15)>>>0)/4294967296}var cs=(t,e=0)=>de(t,20973,e);function ho(t){let e=2166136261;for(let n=0;n<t.length;n++)e^=t.charCodeAt(n),e=Math.imul(e,16777619);return e>>>0}function nn(t,e,n=0){let r=Math.floor(t),a=Math.floor(e),o=t-r,s=e-a;o=o*o*(3-2*o),s=s*s*(3-2*s);let i=Math.imul(n|0,2654435761),l=Math.imul(r|0,668265261),c=Math.imul(r+1|0,668265261),f=Math.imul(a|0,374761393),u=Math.imul(a+1|0,374761393),h=(l^f^i)>>>0;h=Math.imul(h^h>>>15,739982445)>>>0,h=Math.imul(h^h>>>12,695872825)>>>0;let m=((h^h>>>15)>>>0)/4294967296;h=(c^f^i)>>>0,h=Math.imul(h^h>>>15,739982445)>>>0,h=Math.imul(h^h>>>12,695872825)>>>0;let d=((h^h>>>15)>>>0)/4294967296;h=(l^u^i)>>>0,h=Math.imul(h^h>>>15,739982445)>>>0,h=Math.imul(h^h>>>12,695872825)>>>0;let g=((h^h>>>15)>>>0)/4294967296;h=(c^u^i)>>>0,h=Math.imul(h^h>>>15,739982445)>>>0,h=Math.imul(h^h>>>12,695872825)>>>0;let y=((h^h>>>15)>>>0)/4294967296;return m+(d-m)*o+(g-m)*s+(m-d-g+y)*o*s}var jc=()=>({f1:9,f2:9,id:0,dx:0,dy:0});function Xc(t,e,n,r=0){let a=Math.floor(e),o=Math.floor(n),s=9,i=9,l=0,c=0,f=0;for(let u=-1;u<=1;u++)for(let h=-1;h<=1;h++){let m=a+h,d=o+u,g=m+de(m,d,r)-e,y=d+de(m,d,r+7919)-n,M=Math.sqrt(g*g+y*y);M<s?(i=s,s=M,l=de(m,d,r+104729),c=g,f=y):M<i&&(i=M)}return t.f1=s,t.f2=i,t.id=l,t.dx=c,t.dy=f,t}var Sx=Math.PI*2;var zx=Math.PI*2,Wo=(t,e,n)=>t<e?e:t>n?n:t,qc=t=>t<0?0:t>1?1:t,Ho=(t,e,n)=>t+(e-t)*n;var Hr=(t,e,n)=>t<e?Math.min(t+n,e):Math.max(t-n,e);var Vo=(t,e)=>1-Math.exp(-t*e);var Dl=(t,e,n)=>(t&255)<<16|(e&255)<<8|n&255;var mo=t=>{let e=t/255;return e<=.04045?e/12.92:Math.pow((e+.055)/1.055,2.4)},po=t=>{let e=t<=.0031308?t*12.92:1.055*Math.pow(t,.4166666666666667)-.055;return Math.round(qc(e)*255)};function Gc(t,e,n){let r=mo(t),a=mo(e),o=mo(n),s=Math.cbrt(.4122214708*r+.5363325363*a+.0514459929*o),i=Math.cbrt(.2119034982*r+.6806995451*a+.1073969566*o),l=Math.cbrt(.0883024619*r+.2817188376*a+.6299787005*o);return[.2104542553*s+.793617785*i-.0040720468*l,1.9779984951*s-2.428592205*i+.4505937099*l,.0259040371*s+.7827717662*i-.808675766*l]}function $c(t,e,n){let r=Math.pow(t+.3963377774*e+.2158037573*n,3),a=Math.pow(t-.1055613458*e-.0638541728*n,3),o=Math.pow(t-.0894841775*e-1.291485548*n,3);return[po(4.0767416621*r-3.3077115913*a+.2309699292*o),po(-1.2684380046*r+2.6097574011*a-.3413193965*o),po(-.0041960863*r-.7034186147*a+1.707614701*o)]}var Ja=t=>Gc(t>>16&255,t>>8&255,t&255);function Yo(t,e,n){let r=$c(t,e,n);return Dl(r[0],r[1],r[2])}var tr=(t,e=1)=>[mo(t>>16&255)*e,mo(t>>8&255)*e,mo(t&255)*e],Cl=t=>Dl(po(t[0]),po(t[1]),po(t[2]));function Wc(){let t=new Map,e=[],n=new Map,r=0,a=0,o={history:[],on(s,i){let l=t.get(s);return t.set(s,l?[...l,i]:[i]),()=>o.off(s,i)},once(s,i){let l=(c,f)=>{o.off(s,l),i(c,f)};return o.on(s,l)},off(s,i){let l=t.get(s);if(!l)return;let c=l.indexOf(i);c<0||(l.length===1?t.delete(s):t.set(s,l.filter((f,u)=>u!==c)))},onAny(s){return e=[...e,s],()=>{e=e.filter(i=>i!==s)}},emit(s,i){a++,n.set(s,(n.get(s)||0)+1),r>0&&(o.history.push({type:s,payload:i,seq:a}),o.history.length>r&&o.history.splice(0,o.history.length-r));let l=t.get(s);if(l)for(let f=0;f<l.length;f++)l[f](i,s);let c=e;for(let f=0;f<c.length;f++)c[f](i,s)},record(s=256){r=s,s===0&&(o.history.length=0)},count(s){return n.get(s)||0},clear(){t.clear(),e=[],n.clear(),o.history.length=0}};return o}var Pl=Object.freeze(["left","right","up","down","confirm","cancel","pause"]),Ul={ArrowLeft:["left"],KeyA:["left"],ArrowRight:["right"],KeyD:["right"],ArrowUp:["up"],KeyW:["up"],ArrowDown:["down"],KeyS:["down"]},Bl={12:["up"],13:["down"],14:["left"],15:["right"]},us=Object.freeze({platformer:Object.freeze({actions:Object.freeze([...Pl,"jump","attack","dash","interact"]),keys:Object.freeze({...Ul,KeyZ:["jump","confirm"],Space:["jump","confirm"],KeyK:["jump","confirm"],KeyX:["attack","cancel"],KeyJ:["attack"],KeyC:["dash"],ShiftLeft:["dash"],KeyL:["dash"],KeyE:["interact"],Enter:["confirm","interact"],NumpadEnter:["confirm","interact"],Escape:["pause","cancel"],Backspace:["cancel"],KeyP:["pause"]}),padButtons:Object.freeze({...Bl,0:["jump","confirm"],1:["dash","cancel"],2:["attack"],3:["interact"],5:["dash"],9:["pause"]})}),menu:Object.freeze({actions:Pl,keys:Object.freeze({...Ul,Enter:["confirm"],NumpadEnter:["confirm"],Space:["confirm"],KeyZ:["confirm"],Escape:["cancel","pause"],Backspace:["cancel"],KeyX:["cancel"]}),padButtons:Object.freeze({...Bl,0:["confirm"],1:["cancel"],9:["pause"]})}),topdown:Object.freeze({actions:Object.freeze([...Pl,"primary","secondary","interact"]),keys:Object.freeze({...Ul,Space:["primary","confirm"],KeyZ:["primary","confirm"],KeyJ:["primary"],KeyX:["secondary","cancel"],KeyK:["secondary"],ShiftLeft:["secondary"],KeyE:["interact"],Enter:["confirm","interact"],NumpadEnter:["confirm","interact"],Escape:["pause","cancel"],Backspace:["cancel"]}),padButtons:Object.freeze({...Bl,0:["primary","confirm"],1:["cancel"],2:["secondary"],3:["interact"],9:["pause"]})})}),Rx=us.platformer.actions,Ix=us.platformer.keys,Ox=us.platformer.padButtons,d1=.35,m1=.55,Hc=60,fs=1e9;function Vc(t={}){let e=typeof t.preset=="object"?t.preset:us[t.preset??"platformer"];if(!e)throw new Error(`createInput: unknown preset ${String(t.preset)}`);let n=t.actions??e.actions,r=t.extraActions?[...n,...t.extraActions.filter(nt=>!n.includes(nt))]:n,a=r.length;if(a>31)throw new Error("createInput: at most 31 actions (they are bits of an int mask)");let o=t.deadzoneX??d1,s=t.deadzoneY??m1,i=Object.create(null);for(let nt=0;nt<a;nt++)i[r[nt]]=nt;let l=nt=>{let Ct=0;for(let C of nt)i[C]!==void 0&&(Ct|=1<<i[C]);return Ct},c=new Map;for(let[nt,Ct]of Object.entries({...t.keys??e.keys,...t.extraKeys??{}}))c.set(nt,l(Ct));let f=[];for(let[nt,Ct]of Object.entries(t.padButtons??e.padButtons))f.push([Number(nt),l(Ct)]);let u=nt=>i[nt]===void 0?0:1<<i[nt],h=u("left"),m=u("right"),d=u("up"),g=u("down"),y=globalThis,M=t.getGamepads??(y.navigator&&typeof y.navigator.getGamepads=="function"?()=>y.navigator.getGamepads():null),E=new Set,x=new Int16Array(a),p=0,b=0,w=new Int32Array(a),T=0,O=0,v=new Float64Array(a).fill(fs),Y=null,N=0,R=!1,j=!1,L=null,V=-1,q=-1,U=0,H=!1,_=0,k=!1,S="mouse",I=!1,W=0,$=0,B=!1,Z=0,A=!1,F=null,D=null,K=!1,rt=0,Mt=0,St=[],Nt=0,It=0,At=nt=>{if(!D)return;let Ct=D(nt.clientX,nt.clientY);V=Ct.x,q=Ct.y,k=!0,nt.pointerType==="pen"||nt.pointerType==="touch"?S=nt.pointerType:S="mouse"},kt=[["pointermove",At],["pointerdown",nt=>{if(At(nt),(nt.button===0||nt.button===void 0)&&(U|=1,H=!0),nt.target&&typeof nt.target.setPointerCapture=="function"&&nt.pointerId!==void 0)try{nt.target.setPointerCapture(nt.pointerId)}catch{}}],["pointerup",nt=>{At(nt),(nt.button===0||nt.button===void 0)&&(U&=-2)}],["pointerleave",()=>{U&1||(k=!1)}],["pointercancel",()=>{U=0,k=!1}],["wheel",nt=>{_+=Number(nt.deltaY)||0}]];function $t(){let nt=wt.pointer,Ct,C,G;I?(Ct=W,C=$,Z>0?(G=!0,Z--):G=B,nt.inside=!0,nt.type="script",nt.wheel=0):(Ct=V,C=q,G=!wt.suspended&&((U&1)!==0||H),nt.inside=k,nt.type=S,nt.wheel=_),H=!1,_=0,nt.moved=Ct!==nt.x||C!==nt.y,nt.x=Ct,nt.y=C,nt.pressed=G&&!A,nt.released=!G&&A,nt.down=G,A=G}let xt=(nt,Ct)=>{if(nt!==void 0)if(typeof nt=="string")Ct(nt);else for(let C=0;C<nt.length;C++)Ct(nt[C])},Gt=nt=>nt.at!==void 0?Math.max(0,Math.round(nt.at)):Math.max(0,Math.round((nt.t??0)*Hc));function Q(nt){xt(nt.release,Ct=>wt.script.release(Ct)),xt(nt.hold,Ct=>wt.script.hold(Ct)),xt(nt.tap,Ct=>wt.script.tap(Ct,nt.ticks??1)),nt.pointer===null?I=!1:nt.pointer&&wt.script.pointerTo(nt.pointer[0],nt.pointer[1]),nt.down!==void 0&&wt.script.pointerButton(!!nt.down),nt.click&&wt.script.click(nt.click[0],nt.click[1],nt.ticks??2),nt.stick===null?wt.script.stick(null):nt.stick&&wt.script.stick(nt.stick[0],nt.stick[1])}function lt(){if(Nt>=St.length)return;let nt=wt.frame-It;for(;Nt<St.length&&Gt(St[Nt])<=nt;)Q(St[Nt++]);wt.script.timelineDone=Nt>=St.length}let ht=nt=>{nt.ctrlKey||nt.metaKey||nt.altKey||wt.handleKey(nt.code,!0)&&nt.preventDefault&&nt.preventDefault()},ct=nt=>{wt.handleKey(nt.code,!1)},ot=()=>{E.clear(),x.fill(0),p=0};function ft(){if(!M)return 0;let nt=0,Ct=0,C=0,G=M();if(!G)return 0;for(let ut=0;ut<G.length;ut++){let Dt=G[ut];if(!Dt||Dt.connected===!1)continue;let Et=Dt.buttons;for(let Rt=0;Rt<f.length;Rt++){let Bt=Et[f[Rt][0]];Bt&&(Bt.pressed||Bt.value>.5)&&(nt|=f[Rt][1])}let _t=Dt.axes[0]||0,Lt=Dt.axes[1]||0;Math.abs(_t)>Math.abs(Ct)&&(Ct=_t),Math.abs(Lt)>Math.abs(C)&&(C=Lt)}return wt.stickX=Math.abs(Ct)<o?0:Math.sign(Ct)*(Math.abs(Ct)-o)/(1-o),wt.stickY=Math.abs(C)<s?0:Math.sign(C)*(Math.abs(C)-s)/(1-s),Ct<=-o&&(nt|=h),Ct>=o&&(nt|=m),C<=-s&&(nt|=d),C>=s&&(nt|=g),nt}let mt=nt=>{let Ct=i[nt];return Ct===void 0?0:1<<Ct},wt={actions:r,stickX:0,stickY:0,mask:0,frame:0,lastDevice:"keyboard",suspended:!1,update(){lt(),O=T;let nt=0;if(Y)nt=Y[N++]|0,N>=Y.length&&(R?N=0:(Y=null,wt.script.playing=!1));else{let C=0;if(!wt.suspended){let ut=p;for(let Et=0;Et<a;Et++)x[Et]>0&&(ut|=1<<Et);let Dt=ft();K&&(Dt&=~(h|m|d|g)),Dt&~O?wt.lastDevice="gamepad":ut&~O&&(wt.lastDevice="keyboard"),C=ut|Dt}let G=b;for(let ut=0;ut<a;ut++)w[ut]>0&&(G|=1<<ut,w[ut]--);K&&(wt.stickX=rt,wt.stickY=Mt,rt<=-o&&(G|=h),rt>=o&&(G|=m),Mt<=-s&&(G|=d),Mt>=s&&(G|=g)),G&~O&&(wt.lastDevice="script"),nt=C|G}p=0,T=nt,wt.mask=T;let Ct=T&~O;for(let C=0;C<a;C++)Ct&1<<C?v[C]=0:v[C]<fs&&v[C]++;j&&wt.script.recording.push(T),$t(),wt.frame++},down(nt){return(T&mt(nt))!==0},pressed(nt){return(T&~O&mt(nt))!==0},released(nt){return(~T&O&mt(nt))!==0},buffered(nt,Ct){let C=i[nt];return C===void 0?!1:v[C]<Ct*Hc-1e-6},consume(nt){let Ct=i[nt];Ct!==void 0&&(v[Ct]=fs)},has(nt){return i[nt]!==void 0},axisX(){return(T&m?1:0)-(T&h?1:0)},axisY(){return(T&g?1:0)-(T&d?1:0)},any(){return(T&~O)!==0},script:{recording:[],playing:!1,hold(nt){b|=mt(nt)},release(nt){b&=~mt(nt);let Ct=i[nt];Ct!==void 0&&(w[Ct]=0)},tap(nt,Ct=1){let C=i[nt];C!==void 0&&(w[C]=Math.max(1,Ct|0))},releaseAll(){b=0,w.fill(0),B=!1,Z=0},record(nt=!0){j=nt,nt&&(wt.script.recording=[])},play(nt,Ct=!1){Y=nt.length?nt:null,N=0,R=Ct,wt.script.playing=!!Y},timelineDone:!0,timeline(nt){let Ct=Array.from(nt||[]);for(let C of Ct)for(let G of["hold","release","tap"])xt(C[G],ut=>{if(i[ut]===void 0)throw new Error(`input timeline: unknown action "${ut}" (have: ${r.join(" ")})`)});St=Ct.map((C,G)=>({s:C,i:G,k:Gt(C)})).sort((C,G)=>C.k-G.k||C.i-G.i).map(C=>C.s),Nt=0,It=wt.frame,wt.script.timelineDone=St.length===0},pointerTo(nt,Ct){I=!0,W=+nt,$=+Ct},pointerButton(nt){I=!0,B=!!nt,nt||(Z=0)},click(nt,Ct,C=2){I=!0,W=+nt,$=+Ct,B=!1,Z=Math.max(1,C|0)},stick(nt,Ct=0){if(nt===null){K=!1,wt.stickX=0,wt.stickY=0;return}K=!0,rt=Math.max(-1,Math.min(1,+nt||0)),Mt=Math.max(-1,Math.min(1,+Ct||0))},pointerOff(){I=!1,B=!1,Z=0}},pointer:{x:-1,y:-1,down:!1,pressed:!1,released:!1,moved:!1,inside:!1,wheel:0,type:"mouse",attach(nt,Ct){wt.pointer.detach(),F=nt,D=Ct;for(let[C,G]of kt)nt.addEventListener(C,G,C==="wheel"?{passive:!0}:void 0)},detach(){if(F){for(let[nt,Ct]of kt)F.removeEventListener(nt,Ct);F=null,D=null}},feed(nt,Ct,C){C&1&&!(U&1)&&(H=!0),V=nt,q=Ct,U=C|0,k=!0}},attach(nt){wt.detach(),L=nt,nt.addEventListener("keydown",ht),nt.addEventListener("keyup",ct),nt.addEventListener("blur",ot)},detach(){L&&(L.removeEventListener("keydown",ht),L.removeEventListener("keyup",ct),L.removeEventListener("blur",ot),L=null)},handleKey(nt,Ct){let C=c.get(nt);if(C===void 0)return!1;if(Ct){if(!E.has(nt)){E.add(nt);for(let G=0;G<a;G++)C&1<<G&&x[G]++;p|=C}}else if(E.delete(nt))for(let G=0;G<a;G++)C&1<<G&&x[G]>0&&x[G]--;return!0},reset(){ot(),b=0,w.fill(0),St=[],Nt=0,wt.script.timelineDone=!0,I=!1,B=!1,Z=0,K=!1,U=0,H=!1,_=0,A=!1,wt.pointer.down=wt.pointer.pressed=wt.pointer.released=!1,T=O=0,wt.mask=0,v.fill(fs),Y=null,wt.script.playing=!1}},jt=t.source!==void 0?t.source:typeof y.window<"u"?y.window:null;return jt&&wt.attach(jt),wt}T0();fn();ko();qa();Kn();Zl();Yn();fe();Nr();fn();ur();fe();var Xm=new Float32Array(256);for(let t=0;t<256;t++){let e=t/255;Xm[t]=e<=.04045?e/12.92:Math.pow((e+.055)/1.055,2.4)}var jM=Math.PI*2;var qM=new Float32Array(128);Nr();e0();o0();f0();y0();g0();_0();A0();var Ue=Object.freeze({EMPTY:0,SOLID:1,ONEWAY:2,LADDER:3,SLOPE_R:4,SLOPE_L:5,HAZARD:6,WATER:7,WATER_SURFACE:8,CRUMBLE:9,BREAKABLE:10}),qm=Object.freeze({".":[Ue.EMPTY,0]," ":[Ue.EMPTY,0],"#":[Ue.SOLID,1],"-":[Ue.ONEWAY,1],H:[Ue.LADDER,0]});function S0(t,e,n={}){let r=t.length,a=0;for(let c of t)c.length>a&&(a=c.length);let o=n.useDefault===!1?{...e??{}}:{...qm,...e??{}},s=new Uint8Array(a*r),i=new Uint8Array(a*r),l=new Map;for(let c=0;c<r;c++){let f=t[c];for(let u=0;u<a;u++){let h=u<f.length?f[u]:".",m=o[h];if(m)s[c*a+u]=m[0],i[c*a+u]=m[1];else{let d=l.get(h);d||(d=[],l.set(h,d)),d.push({tx:u,ty:c,x:u*8+8/2,y:(c+1)*8})}}}return{w:a,h:r,pxW:a*8,pxH:r*8,tile:8,seed:(n.seed??1)>>>0,kinds:s,mats:i,marks:l,exits:n.exits??[],rows:[...t]}}var Ga=t=>t===Ue.SOLID||t===Ue.CRUMBLE||t===Ue.BREAKABLE;qa();fe();fn();var Gm=t=>t>=hr?255:dn(t),$m=xn.behind,$a=()=>typeof performance<"u"?performance.now():Date.now();function Wm(t,e,n,r,a,o){return[Math.ceil(Math.max(0,t-a)*n)+a,Math.ceil(Math.max(0,e-o)*r)+o]}var oh=(t,e,n)=>e*t+n/2*(1-t);function*Hm(t){let e=$a(),n=Rn(),r=t.view??[n.w,n.h],a=t.grid??null,o=a?a.pxW:(t.size??r)[0],s=a?a.pxH:(t.size??r)[1],i=(t.seed??(a?a.seed:1))>>>0,l=za(i),c=t.budgetMs??0,f=$a(),u=[],h=[],m=[],d=new Uint8Array(o*s),g={},y={};for(let H of t.layers){if(g[H.name])throw new Error(`bakeScene: duplicate layer "${H.name}"`);let _=Array.isArray(H.parallax)?H.parallax[0]:H.parallax,k=Array.isArray(H.parallax)?H.parallax[1]:H.parallax,[S,I]=H.size??(_===1&&k===1?[o,s]:Wm(o,s,_,k,r[0],r[1])),W=new wr(S,I);W.view=r;let $=H.brush??{};W.brush({z:$.z??H.z,occ:$.occ??(_===1&&H.z<=$m?255:0),emis:$.emis??0,nx:$.nx??0,ny:$.ny??0}),g[H.name]=W,y[H.name]={...H,px:_,py:k,zb:Gm(H.z)},H.z>=hr&&H.z<1&&u.push(`layer "${H.name}" at z ${H.z} is SKY (z \u2265 ${hr} \u2192 byte 255: unlit, unfogged); a lit, fogged far layer needs z < ${hr}`)}for(let H=1;H<t.layers.length;H++)for(let _=0;_<H;_++)Math.abs(t.layers[H].z-t.layers[_].z)<.045&&u.push(`layers "${t.layers[_].name}" and "${t.layers[H].name}" have z closer than 0.045: the renderer may merge their scroll classes`);let M=H=>{let _=y[H];if(!_)throw new Error(`bakeScene: no layer "${H}"`);return _},E=new Set,x={seed:i,stage:"",rng:l,fork:H=>l.fork(typeof H=="string"?ho(H):H),view:r,width:o,height:s,grid:a,surface:null,layers:g,defs:y,toLayerX:(H,_)=>oh(M(H).px,_,r[0]),toLayerY:(H,_)=>oh(M(H).py,_,r[1]),toLayer:(H,_,k)=>[x.toLayerX(H,_),x.toLayerY(H,k)],fromLayer:(H,_,k)=>{let S=M(H);return[(_-r[0]/2*(1-S.px))/S.px,(k-r[1]/2*(1-S.py))/S.py]},keep:(H,_)=>{H|=0,_|=0,H>=0&&_>=0&&H<o&&_<s&&(d[_*o+H]=1)},addLight:H=>{h.push(H)},addDynamic:H=>{m.push(H)},due:()=>c>0&&$a()-f>=c,warn:H=>{E.has(H)||(E.add(H),u.push(H))},data:t.data??{}},p={};function*b(H,_){let k=$a(),S=0,I=_();if(I&&typeof I.next=="function")for(;;){let W=I.next();if(W.done){I=W.value;break}S+=$a()-k,(yield)!==!1&&(f=$a()),k=$a()}return S+=$a()-k,p[H]=(p[H]??0)+S,I}a&&(x.surface=yield*b("surface",()=>Qm(a,x.due)));let w={},T=()=>{let H=0;for(let _ in g)H+=g[_].rejected;return H};for(let H of t.stages){x.stage=H.name,x.rng=l.fork(ho(H.name));let _=x.rng;x.fork=I=>_.fork(typeof I=="string"?ho(I):I);let k=T();yield*b(H.name,()=>H.paint(x));let S=T()-k;S>0&&(w[H.name]=(w[H.name]??0)+S),yield H.name}x.stage="finish";let O=0,v=0,Y=0,N=0,R=$a();for(let H of t.layers){if(!H.finish)continue;let _=H.finish===!0?{}:H.finish,k=g[H.name],S=k.w===o&&k.h===s,I=S?d:null;if(_.join!==!1&&(O+=ih(k,I),O+=ih(k,I)),_.despeckle&&a&&x.surface&&S){let W=typeof _.despeckle=="object"?_.despeckle:{};N+=Jm(k,x.surface.solid,I,W.zMin??1,W.zMax??255).orphans}_.normals!==!1&&(v+=tp(k,_.bevelRadius??2,_.bevelDepthGap??10,0,k.h,_.thinFlat!==!1)),_.normals!==!1&&_.joinNormals!==!1&&(Y+=ep(k)),x.due()&&(yield,f=$a())}p.finish=$a()-R;let j=[],L={};for(let H of t.layers){let _=g[H.name],k=np(_);if(L[H.name]={w:_.w,h:_.h,filled:k},k===0&&!t.keepEmpty)continue;let S=y[H.name];j.push(_.toLayer(H.name,H.z,[S.px,S.py]))}let V={};for(let H of t.layers){let _=y[H.name];if(_.px!==1||_.py!==1)continue;let k=Ym(g[H.name]);if(k>0&&(V[H.name]=k),k>=Vm){let S=`layer "${H.name}": ${Math.round(k*100)} % of its px are back-wall depth (z \u2265 ${sh.toFixed(2)}) with occ 255 \u2014 an occluder the size of a wall. Lights in front of it show hard star-shaped cores and the wall stays dark. Back walls, panels and fixtures behind the actors take occ 0: brush({ z: Z.WALL, occ: 0 }) (a parallax-1 layer starts at occ 255).`;u.push(S),typeof console<"u"&&console.warn(`[bake] ${S}`)}}let q=0;for(let H in p)q+=p[H];p.total=q;let U=o*s/(r[0]*r[1]);return{layers:j,buffers:g,surface:x.surface,lights:h,dynamic:m,ctx:x,stats:{ms:p,screens:U,msPerScreen:q/Math.max(1e-6,U),joined:O,bevelPx:v,normalsJoined:Y,orphans:N,layers:L,warnings:u,hidden:w,wallOcc:V}}}var sh=xn.Z.WALL-.04,Vm=.08;function Ym(t){let e=dn(sh),n=dn(xn.playMax+.02),r=t.albedo,a=t.aux,o=t.w*t.h,s=0;for(let i=0;i<o;i++){let l=a[i*4];l>=e&&l<=n&&r[i*4+3]>=128&&s++}return o>0?s/o:0}function lh(t){let e=Hm({...t,budgetMs:0});for(;;){let n=e.next();if(n.done)return n.value}}function ch(t,e,n={}){let r=n.play??"SURFACE",a=e??t.bands.filter(s=>s.parallax!==1&&s.z<.97||s.name===r).map(s=>s.name),o=[];for(let s of a){let i=t.bands.find(l=>l.name===s);if(!i)throw new Error(`layersFromDepth: no band ${s}`);o.push({name:s.toLowerCase(),z:i.z,parallax:i.parallax,finish:s===r})}return o.sort((s,i)=>i.z-s.z)}var Km=Object.freeze({top:!0,bottom:!0,left:!0,right:!0});function*Zm(t,e,n,r,a){let o=e*n,s=new Uint8Array(o),i=new Uint8Array(o);r()&&(yield);let l=new Uint8Array(o),c=new Uint8Array(o);r()&&(yield);let f=n>512?31:63;for(let M=0;M<e;M++){let E=a.top?200:0;for(let x=0,p=M;x<n;x++,p+=e)E=t[p]?E<255?E+1:255:0,s[p]=E;E=a.bottom?200:0;for(let x=n-1,p=(n-1)*e+M;x>=0;x--,p-=e)E=t[p]?E<255?E+1:255:0,i[p]=E;(M&f)===f&&r()&&(yield)}for(let M=0;M<n;M++){let E=a.left?200:0;for(let x=0,p=M*e;x<e;x++,p++)E=t[p]?E<255?E+1:255:0,l[p]=E;E=a.right?200:0;for(let x=e-1,p=M*e+e-1;x>=0;x--,p--)E=t[p]?E<255?E+1:255:0,c[p]=E;(M&31)===31&&r()&&(yield)}r()&&(yield);let u=e+2,h=n+2,m=new Uint16Array(u*h),d=function*(){for(let M=1;M<=n;M++){(M&31)===0&&r()&&(yield);for(let E=1,x=M*u+1;E<=e;E++,x++){let p=m[x];if(p===0)continue;let b=m[x-1]+3;b<p&&(p=b),b=m[x-u]+3,b<p&&(p=b),b=m[x-u-1]+4,b<p&&(p=b),b=m[x-u+1]+4,b<p&&(p=b),m[x]=p}}for(let M=n;M>=1;M--){(M&31)===0&&r()&&(yield);for(let E=e,x=M*u+e;E>=1;E--,x--){let p=m[x];if(p===0)continue;let b=m[x+1]+3;b<p&&(p=b),b=m[x+u]+3,b<p&&(p=b),b=m[x+u+1]+4,b<p&&(p=b),b=m[x+u-1]+4,b<p&&(p=b),m[x]=p}}},g=new Uint8Array(o),y=new Uint8Array(o);r()&&(yield),m.fill(6e4),a.top||m.fill(0,0,u),a.bottom||m.fill(0,(h-1)*u,h*u);for(let M=0;M<h;M++)a.left||(m[M*u]=0),a.right||(m[M*u+u-1]=0);for(let M=0;M<n;M++){for(let E=0,x=M*e,p=(M+1)*u+1;E<e;E++,x++,p++)m[p]=t[x]?6e4:0;(M&127)===127&&r()&&(yield)}r()&&(yield),yield*d(),r()&&(yield);for(let M=0;M<n;M++){for(let E=0,x=M*e,p=(M+1)*u+1;E<e;E++,x++,p++){let b=(m[p]+1)/3|0;g[x]=b>255?255:b}(M&127)===127&&r()&&(yield)}r()&&(yield),m.fill(6e4);for(let M=0;M<n;M++){for(let E=0,x=M*e,p=(M+1)*u+1;E<e;E++,x++,p++)m[p]=t[x]?0:6e4;(M&127)===127&&r()&&(yield)}r()&&(yield),yield*d(),r()&&(yield);for(let M=0;M<n;M++){for(let E=0,x=M*e,p=(M+1)*u+1;E<e;E++,x++,p++){let b=(m[p]+1)/3|0;y[x]=b>255?255:b}(M&127)===127&&r()&&(yield)}return r()&&(yield),{up:s,dn:i,lf:l,rt:c,dist:g,distOut:y}}function*Qm(t,e){let n=8,r=t.w,a=t.h,o=t.pxW,s=t.pxH,i=o*s,l=t.kinds,c=t.mats,f=new Uint8Array(i),u=new Uint8Array(i),h=new Uint8Array(r*a);for(let _=0;_<r*a;_++)l[_]===Ue.EMPTY&&c[_]&&(h[_]=c[_]);let m=_=>_===Ue.BREAKABLE||_===Ue.CRUMBLE,d=_=>_===Ue.ONEWAY||_===Ue.LADDER||_===Ue.HAZARD||m(_);for(let _=0;_<a;_++)for(let k=0;k<r;k++){if(!d(l[_*r+k]))continue;let S=k-1,I=k+1;for(;S>=0&&d(l[_*r+S]);)S--;for(;I<r&&d(l[_*r+I]);)I++;let W=S>=0&&l[_*r+S]===Ue.EMPTY?c[_*r+S]:0,$=I<r&&l[_*r+I]===Ue.EMPTY?c[_*r+I]:0;if(W&&W===$){h[_*r+k]=W;continue}for(S=_-1,I=_+1;S>=0&&d(l[S*r+k]);)S--;for(;I<a&&d(l[I*r+k]);)I++;let B=S>=0&&l[S*r+k]===Ue.EMPTY?c[S*r+k]:0,Z=I<a&&l[I*r+k]===Ue.EMPTY?c[I*r+k]:0;B&&B===Z?h[_*r+k]=B:W&&B&&W===B||W&&Z&&W===Z?h[_*r+k]=W:$&&B&&$===B||$&&Z&&$===Z?h[_*r+k]=$:l[_*r+k]===Ue.BREAKABLE&&(h[_*r+k]=W||$||B||Z)}e()&&(yield);for(let _=0;_<a;_++){(_&7)===7&&e()&&(yield);for(let k=0;k<r;k++){let S=l[_*r+k],I=c[_*r+k],W=h[_*r+k];if(W)for(let B=0;B<n;B++)u.fill(W,(_*n+B)*o+k*n,(_*n+B)*o+k*n+n);if(S===Ue.EMPTY)continue;let $=I||1;if(Ga(S))for(let B=0;B<n;B++)f.fill($,(_*n+B)*o+k*n,(_*n+B)*o+k*n+n);else if(S===Ue.SLOPE_R||S===Ue.SLOPE_L)for(let B=0;B<n;B++)for(let Z=0;Z<n;Z++){let A=S===Ue.SLOPE_R?Z:n-1-Z;B>=n-1-A&&(f[(_*n+B)*o+k*n+Z]=$)}}}e()&&(yield);let{up:g,dn:y,lf:M,rt:E,dist:x,distOut:p}=yield*Zm(f,o,s,e,Km),b=(_,k)=>_<0||k<0||_>=r||k>=a?Ue.SOLID:l[k*r+_],w=(_,k)=>_<0||k<0||_>=r||k>=a?0:c[k*r+_]||1,T=(_,k)=>Ga(b(_,k)),O=_=>_===Ue.SLOPE_R||_===Ue.SLOPE_L,v=new Float32Array(r*a),Y=new Uint8Array(r*a),N=18;for(let _=0;_<a;_++){for(let k=0;k<r;k++){let S=0,I=0;for(let W=-1;W<=1;W++){let $=1;for(let B=1;;B++){let Z=_-B;if(Z<0)break;let A=k+Math.round(W*B*.5);if(A<0||A>=r){I++,B<=N&&($=(B-1)/N);break}let F=l[Z*r+A];if(Ga(F)||O(F)){I++,B<=N&&($=(B-1)/N);break}}S+=$}v[_*r+k]=S/3,Y[_*r+k]=I}(_&7)===7&&e()&&(yield)}let R=(_,k)=>{for(_=_<0?0:_>=r?r-1:_,k=k<0?0:k>=a?a-1:k;k>0&&(Ga(l[k*r+_])||O(l[k*r+_]));)k--;return v[k*r+_]};e()&&(yield);let j=[],L=[],V=[],q=[],U=[];for(let _=0;_<a;_++){let k=null,S=null;for(let I=0;I<=r;I++){let W=I<r?l[_*r+I]:-1,$=I<r?w(I,_):-1,B=b(I,_-1),Z=I<r&&(Ga(W)||W===Ue.ONEWAY)&&!Ga(B)&&!O(B);k&&(!Z||k.mat!==$||k.kind!==W)&&(k.sky/=k.len/n,j.push(k),k=null),Z&&(k||(k={tx:I,ty:_,x:I*n,y:_*n,len:0,mat:$,kind:W,sky:0}),k.len+=n,k.sky+=R(I,_-1));let A=I<r&&(Ga(W)||O(W))&&!T(I,_+1);S&&(!A||S.mat!==$)&&(L.push(S),S=null),A&&(S||(S={tx:I,ty:_,x:I*n,y:(_+1)*n,len:0,mat:$,kind:W}),S.len+=n)}(_&31)===31&&e()&&(yield)}e()&&(yield);for(let _=0;_<r;_++){(_&31)===31&&e()&&(yield);for(let S of[-1,1]){let I=null;for(let W=0;W<=a;W++){let $=W<a?l[W*r+_]:-1,B=W<a?w(_,W):-1,Z=b(_+S,W),A=Ga(Z)||(S<0?Z===Ue.SLOPE_R:Z===Ue.SLOPE_L),F=W<a&&Ga($)&&!A;I&&(!F||I.mat!==B)&&(V.push(I),I=null),F&&(I||(I={tx:_,ty:W,x:S<0?_*n:(_+1)*n,y:W*n,len:0,mat:B,kind:$,side:S}),I.len+=n)}}let k=null;for(let S=0;S<=a;S++){let I=S<a&&l[S*r+_]===Ue.LADDER;k&&!I&&(U.push(k),k=null),I&&(k||(k={tx:_,ty:S,x:_*n,y:S*n,len:0,mat:c[S*r+_],kind:Ue.LADDER}),k.len+=n)}}e()&&(yield);for(let _=0;_<a;_++)for(let k=0;k<r;k++){let S=l[_*r+k];if(!O(S))continue;let I=S===Ue.SLOPE_R?1:-1,W=w(k,_),$=k-I,B=_+1;if($>=0&&$<r&&B<a&&l[B*r+$]===S&&w($,B)===W)continue;let Z=0,A=0;for(;;){let F=k+I*Z,D=_-Z;if(F<0||F>=r||D<0||l[D*r+F]!==S||w(F,D)!==W)break;A+=R(F,D-1),Z++}q.push({tx:k,ty:_,x:I>0?k*n:(k+1)*n,y:(_+1)*n,len:Z*n,mat:W,kind:S,dir:I,sky:A/Z})}let H=[];e()&&(yield);for(let _=1;_<a;_++)for(let k=1;k<r;k++){let S=T(k-1,_-1),I=T(k,_-1),W=T(k-1,_),$=T(k,_),B=(S?1:0)+(I?1:0)+(W?1:0)+($?1:0);if(B!==1&&B!==3)continue;let Z=B===1,A=(Z?S||W:!S||!W)?-1:1,F=(Z?S||I:!S||!I)?-1:1,D=Z?-A:A,K=Z?-F:F,rt=Z?k+(A<0?-1:0):k+(A<0?0:-1),Mt=Z?_+(F<0?-1:0):_+(F<0?0:-1);H.push({x:k*n,y:_*n,convex:Z,sx:D,sy:K,mat:w(rt,Mt)})}return{w:o,h:s,tw:r,th:a,solid:f,back:u,backTile:h,dist:x,distOut:p,up:g,dn:y,lf:M,rt:E,skyTile:v,roofTile:Y,roofed:(_,k)=>{let S=_>>3,I=k>>3;return S<0||I<0||S>=r||I>=a?0:Y[I*r+S]/3},tops:j,undersides:L,walls:V,slopes:q,ladders:U,corners:H,sky:(_,k)=>R(_>>3,k>>3),solidAt:(_,k)=>_<0||k<0||_>=o||k>=s?255:f[k*o+_],distAt:(_,k)=>_<0||k<0||_>=o||k>=s?255:x[k*o+_]}}function Jm(t,e,n,r=1,a=255,o=1,s=t.h-1){let i=t.w,l=t.h,c=t.albedo,f=t.aux,u=i*4,h=0,m=0;o<1&&(o=1),s>l-1&&(s=l-1);for(let d=o;d<s;d++)for(let g=1,y=d*i+1;g<i-1;g++,y++){if(e&&!e[y]||n&&n[y])continue;let M=y*4,E=f[M];if(E===0||E<r||E>a||f[M+1]!==0)continue;let x=M-4,p=M+4,b=M-u,w=M+u;if(f[x]===0||f[p]===0||f[b]===0||f[w]===0||(f[x]===E?1:0)+(f[p]===E?1:0)+(f[b]===E?1:0)+(f[w]===E?1:0)<3)continue;m++;let T=c[M]<<16|c[M+1]<<8|c[M+2],O=c[x]<<16|c[x+1]<<8|c[x+2];if(O===T)continue;let v=c[p]<<16|c[p+1]<<8|c[p+2];if(v===T)continue;let Y=c[b]<<16|c[b+1]<<8|c[b+2];if(Y===T)continue;let N=c[w]<<16|c[w+1]<<8|c[w+2];if(N===T)continue;let R=b-4,j=b+4,L=w-4,V=w+4;if((c[R]<<16|c[R+1]<<8|c[R+2])===T&&(c[V]<<16|c[V+1]<<8|c[V+2])===T||(c[j]<<16|c[j+1]<<8|c[j+2])===T&&(c[L]<<16|c[L+1]<<8|c[L+2])===T)continue;h++;let q=O;O===v||O===Y||O===N?q=O:v===Y||v===N?q=v:Y===N&&(q=Y),c[M]=q>>16&255,c[M+1]=q>>8&255,c[M+2]=q&255}return{orphans:h,tested:m}}var E0=4,Ur=12;function ih(t,e,n=1,r=t.h-1){let a=t.w,o=t.h,s=t.albedo,i=t.aux,l=a*4,c=0;n<1&&(n=1),r>o-1&&(r=o-1);for(let f=n;f<r;f++)for(let u=1,h=f*a+1;u<a-1;u++,h++){let m=h*4,d=i[m];if(d===0||i[m+1]!==0||e&&e[h])continue;let g=s[m],y=s[m+1],M=s[m+2],E=m-4,x=m+4,p=m-l,b=m+l;if(i[E]!==0&&s[E]===g&&s[E+1]===y&&s[E+2]===M||i[x]!==0&&s[x]===g&&s[x+1]===y&&s[x+2]===M)continue;let w=i[p]!==0&&s[p]===g&&s[p+1]===y&&s[p+2]===M,T=i[b]!==0&&s[b]===g&&s[b+1]===y&&s[b+2]===M;if(w||T){let U=1;if(w)for(let H=p,_=f-1;U<E0&&_>=0&&i[H]!==0&&s[H]===g&&s[H+1]===y&&s[H+2]===M;H-=l,_--)U++;if(T)for(let H=b,_=f+1;U<E0&&_<o&&i[H]!==0&&s[H]===g&&s[H+1]===y&&s[H+2]===M;H+=l,_++)U++;if(U>=E0)continue}else{let U=p-4,H=p+4,_=b-4,k=b+4;if(i[U]!==0&&i[k]!==0&&s[U]===g&&s[U+1]===y&&s[U+2]===M&&s[k]===g&&s[k+1]===y&&s[k+2]===M||i[H]!==0&&i[_]!==0&&s[H]===g&&s[H+1]===y&&s[H+2]===M&&s[_]===g&&s[_+1]===y&&s[_+2]===M)continue}let O=i[E]!==0&&i[E+1]===0&&(i[E]>d?i[E]-d:d-i[E])<=Ur,v=i[x]!==0&&i[x+1]===0&&(i[x]>d?i[x]-d:d-i[x])<=Ur,Y=!w&&i[p]!==0&&i[p+1]===0&&(i[p]>d?i[p]-d:d-i[p])<=Ur,N=!T&&i[b]!==0&&i[b+1]===0&&(i[b]>d?i[b]-d:d-i[b])<=Ur,R=O?s[E]<<16|s[E+1]<<8|s[E+2]:-1,j=v?s[x]<<16|s[x+1]<<8|s[x+2]:-2,L=Y?s[p]<<16|s[p+1]<<8|s[p+2]:-3,V=N?s[b]<<16|s[b+1]<<8|s[b+2]:-4,q=-1;O&&(R===j||R===L||R===V)?q=E:v&&(j===L||j===V)?q=x:Y&&L===V?q=p:O&&v?q=(u^f)&1?E:x:q=O?E:v?x:Y?p:N?b:-1,!(q<0)&&(s[m]=s[q],s[m+1]=s[q+1],s[m+2]=s[q+2],i[m]=i[q],i[m+2]=i[q+2],i[m+3]=i[q+3],c++)}return c}function tp(t,e=2,n=10,r=0,a=t.h,o=!0){let s=t.w,i=t.h,l=t.aux,c=s*4,f=0;r<0&&(r=0),a>i&&(a=i);for(let u=r;u<a;u++){let h=u>=e&&u<i-e;for(let m=0,d=u*c;m<s;m++,d+=4){let g=l[d];if(g===0)continue;let y=g+n;if(h&&m>=e&&m<s-e){let p=l[d-4];if(p!==0&&p<=y&&(p=l[d+4],p!==0&&p<=y&&(p=l[d-c],p!==0&&p<=y&&(p=l[d+c],p!==0&&p<=y&&(p=l[d-e*4],p!==0&&p<=y&&(p=l[d+e*4],p!==0&&p<=y&&(p=l[d-e*c],p!==0&&p<=y&&(p=l[d+e*c],p!==0&&p<=y&&(p=l[d-c-4],p!==0&&p<=y&&(p=l[d-c+4],p!==0&&p<=y&&(p=l[d+c-4],p!==0&&p<=y&&(p=l[d+c+4],p!==0&&p<=y))))))))))))continue}if(o&&h&&m>=e&&m<s-e){let p=l[d-4],b=1;if(p!==0&&p<=y&&(b++,p=l[d-8],p!==0&&p<=y&&b++),p=l[d+4],p!==0&&p<=y&&(b++,p=l[d+8],p!==0&&p<=y&&b++),b<=2||(p=l[d-c],b=1,p!==0&&p<=y&&(b++,p=l[d-2*c],p!==0&&p<=y&&b++),p=l[d+c],p!==0&&p<=y&&(b++,p=l[d+2*c],p!==0&&p<=y&&b++),b<=2))continue}let M=0,E=0;for(let p=-e;p<=e;p++){let b=u+p;if(!(b<0||b>=i))for(let w=-e;w<=e;w++){if(w===0&&p===0)continue;let T=m+w;if(T<0||T>=s)continue;let O=l[(b*s+T)*4];if(O===0||O>y){let v=1/(w*w+p*p);M+=w*v,E+=p*v}}}let x=Math.sqrt(M*M+E*E);if(x>1e-4){let p=Math.min(1,x/e)/x;l[d+2]=Math.round(M*p*127+128),l[d+3]=Math.round(E*p*127+128),f++}}}return f}function ep(t,e=1,n=t.h-1){let r=t.w,a=t.h,o=t.albedo,s=t.aux,i=r*4,l=0;e<1&&(e=1),n>a-1&&(n=a-1);for(let c=e;c<n;c++)for(let f=1,u=(c*r+1)*4;f<r-1;f++,u+=4){let h=s[u];if(h===0)continue;let m=o[u],d=o[u+1],g=o[u+2],y=s[u+2],M=s[u+3],E=u-4,x=u+4,p=u-i,b=u+i,w=s[E],T=w!==0&&o[E]===m&&o[E+1]===d&&o[E+2]===g&&(w>h?w-h:h-w)<=Ur;if(T&&s[E+2]===y&&s[E+3]===M)continue;w=s[x];let O=w!==0&&o[x]===m&&o[x+1]===d&&o[x+2]===g&&(w>h?w-h:h-w)<=Ur;if(O&&s[x+2]===y&&s[x+3]===M)continue;w=s[p];let v=w!==0&&o[p]===m&&o[p+1]===d&&o[p+2]===g&&(w>h?w-h:h-w)<=Ur;if(v&&s[p+2]===y&&s[p+3]===M)continue;w=s[b];let Y=w!==0&&o[b]===m&&o[b+1]===d&&o[b+2]===g&&(w>h?w-h:h-w)<=Ur;if(Y&&s[b+2]===y&&s[b+3]===M||!T&&!O&&!v&&!Y)continue;let N=T?s[E+2]<<8|s[E+3]:-1,R=O?s[x+2]<<8|s[x+3]:-2,j=v?s[p+2]<<8|s[p+3]:-3,L=Y?s[b+2]<<8|s[b+3]:-4,V;T&&(N===R||N===j||N===L)?V=E:O&&(R===j||R===L)?V=x:v&&j===L?V=p:T&&O?V=(f^c)&1?E:x:V=T?E:O?x:v?p:b,s[u+2]=s[V+2],s[u+3]=s[V+3],l++}return l}function np(t){let e=t.aux,n=0;for(let r=0;r<e.length;r+=4)e[r]!==0&&n++;return n}fe();var Ps=.001,ap={FOCUS_OFFSET_Y:-18,LOOKAHEAD_X:40,LOOKAHEAD_SPEED:110,LOOKAHEAD_EASE_PX:10,LOOKAHEAD_FLIP_TIME:.3,DEADZONE_X:24,AIR_BAND_Y:56,FALL_TRACK_SPEED:220,FALL_LOOK_Y:32,K_X:24,K_Y:5,K_FALL:10,LOOK_HOLD_TIME:.6,LOOK_PAN_Y:64,LOOK_PAN_SPEED:160,ZONE_BLEND_TIME:.4,FRAME_BOTTOM:30,FRAME_TOP:28,FRAME_SIDE:28,ARRIVE_LOOK_Y:0,ARRIVE_HOLD:.5,ARRIVE_EASE:40,LOCK_BLEND_TIME:.6,LOCK_PAN_SPEED:200,SHAKE_MAX_X:6,SHAKE_MAX_Y:4,SHAKE_SPEED:25,SHAKE_RESTART:.1,TRAUMA_DECAY:2,KICK_DECAY:14},rp=Object.freeze(["FOCUS_OFFSET_Y","LOOKAHEAD_X","LOOKAHEAD_SPEED","LOOKAHEAD_EASE_PX","DEADZONE_X","AIR_BAND_Y","FALL_TRACK_SPEED","FALL_LOOK_Y","LOOK_PAN_Y","LOOK_PAN_SPEED","FRAME_BOTTOM","FRAME_TOP","FRAME_SIDE","ARRIVE_LOOK_Y","ARRIVE_EASE","LOCK_PAN_SPEED","SHAKE_MAX_X","SHAKE_MAX_Y"]);function fh(t={}){let e=Rn(),n=t.viewW??e.w,r=t.viewH??e.h,a={...cr(ap,rp,t.unit??[n,r]),...t.tuning||{}},o=t.seed??11,s=0,i=0,l=0,c=0,f=0,u=0,h=0,m=NaN,d=0,g=0,y=0,M=0,E=0,x=0,p=0,b=0,w=0,T=0,O=0,v=!1,Y=0,N=0,R=n,j=r,L=[],V=null,q=1,U=a.ZONE_BLEND_TIME,H=0,_=0,k=!1,S=0,I=0,W=0,$=0,B=0,Z=0,A=!1,F=0,D=a.LOCK_BLEND_TIME,K=0,rt=0,Mt=0,St=0,Nt=!1,It=!1,At=0,tt=0,zt=0,at=0,dt=ot=>{let ft=W+a.FRAME_SIDE-n,mt=S-a.FRAME_SIDE;return ft>mt?(ft+mt)/2:ot<ft?ft:ot>mt?mt:ot},vt=ot=>{let ft=$+a.FRAME_BOTTOM-r,mt=I-a.FRAME_TOP;return ft>mt?(ft+mt)/2:ot<ft?ft:ot>mt?mt:ot},kt=(ot,ft,mt)=>mt<=n?ft+(mt-n)/2:Wo(ot,ft,ft+mt-n),$t=(ot,ft,mt)=>mt<=r?ft+(mt-r)/2:Wo(ot,ft,ft+mt-r);function xt(ot,ft){for(let mt=0;mt<L.length;mt++){let wt=L[mt].rect;if(ot>=wt[0]&&ot<wt[0]+wt[2]&&ft>=wt[1]&&ft<wt[1]+wt[3])return L[mt]}return null}function Gt(ot,ft){let mt=Math.floor(ot),wt=ot-mt;wt=wt*wt*(3-2*wt);let jt=(mt&1?-1:1)*(mt===0?1:.6+.4*cs(mt,ft)),nt=(mt&1?1:-1)*(mt===-1?1:.6+.4*cs(mt+1,ft));return jt+(nt-jt)*wt}let Q=0,lt=0;function ht(){let ot=s+l,ft=i+g+y+B;if(V){if(V.type==="camera-offset"&&V.offset)ot+=V.offset[0],ft+=V.offset[1];else if(V.type==="camera-vista"){let jt=V.rect;ot=V.target?V.target[0]:jt[0]+jt[2]/2,ft=V.target?V.target[1]:jt[1]+jt[3]/2}}let mt=dt(ot-n/2),wt=vt(ft-r/2);if(V&&V.type==="camera-lock"){let jt=V.bounds||V.rect;V.lockX!==!1&&(mt=kt(mt,jt[0],jt[2])),V.lockY!==!1&&(wt=$t(wt,jt[1],jt[3]))}if(At=mt,tt=wt,F>0){let jt=F*F*(3-2*F),nt=kt(mt,K,rt-K);if(mt=A?zt+(nt-zt)*jt:mt+(nt-mt)*jt,Nt){let Ct=$t(wt,Mt,St-Mt);wt=A?at+(Ct-at)*jt:wt+(Ct-wt)*jt}}Q=kt(mt,Y,R),lt=$t(wt,N,j)}let ct={x:0,y:0,prevX:0,prevY:0,shakeX:0,shakeY:0,viewW:n,viewH:r,trauma:0,shakeEnabled:!0,tuning:a,get cx(){return ct.x+n/2},get cy(){return ct.y+r/2},get baseX(){return x},get baseY(){return p},get lookX(){return l},get lookSide(){return c},get zone(){return V},get locked(){return A},get lockWeight(){return F},get arriveLook(){return B},get window(){return[s-a.DEADZONE_X/2,i-a.AIR_BAND_Y,a.DEADZONE_X,a.AIR_BAND_Y*2]},setBounds(ot,ft,mt,wt){Y=ot,N=ft,R=mt,j=wt},setZones(ot){L=(ot||[]).filter(ft=>ft&&typeof ft.type=="string"&&ft.type.startsWith("camera-")&&ft.rect),V=null},setScene(ot){ct.setBounds(0,0,ot.pxW,ot.pxH),ct.setZones(ot.zones??(ot.def&&ot.def.zones)??null),A=!1,F=0,It=!1,B=0,Z=0},setRoom(ot){ct.setScene(ot)},setLock(ot,ft,mt){let wt=Math.min(ot,ft),jt=Math.max(ot,ft),nt=!!mt&&typeof mt.y0=="number"&&typeof mt.y1=="number",Ct=nt&&mt?Math.min(mt.y0,mt.y1):0,C=nt&&mt?Math.max(mt.y0,mt.y1):0;A&&wt===K&&jt===rt&&nt===Nt&&(!nt||Ct===Mt&&C===St)||(K=wt,rt=jt,Nt=nt,Mt=Ct,St=C,D=mt&&typeof mt.blend=="number"?Math.max(0,mt.blend):a.LOCK_BLEND_TIME,It=!(mt&&typeof mt.blend=="number"),zt=x,at=p,F=0,A=!0,(!k||D<=0)&&(F=1))},clearLock(ot){ot&&typeof ot.blend=="number"?(D=Math.max(0,ot.blend),It=!1):A&&(D=a.LOCK_BLEND_TIME,It=!0),A=!1,(!k||D<=0)&&(F=0)},addTrauma(ot){ot>0&&((ct.trauma<=0||ot>=a.SHAKE_RESTART)&&(b=0,w++),ct.trauma=Wo(ct.trauma+ot,0,1))},kick(ot,ft){T+=ot,O+=ft},snap(ot,ft){s=ot.x+ot.w/2,i=ot.y+ot.h/2+a.FOCUS_OFFSET_Y,S=ot.x,I=ot.y,W=ot.x+ot.w,$=ot.y+ot.h,l=0,g=0,y=0,M=0,E=0,c=0,f=0,u=0,h=0,m=s,d=0,B=0,Z=0;let mt=ft||ot.camArrive;mt&&((mt.dirX>0||mt.dirX<0)&&(c=mt.dirX>0?1:-1,l=c*(a.LOOKAHEAD_X+a.DEADZONE_X/2)),(mt.dirY>0||mt.dirY<0)&&(B=(mt.dirY>0?1:-1)*a.ARRIVE_LOOK_Y,Z=a.ARRIVE_HOLD),ot.camArrive===mt&&(ot.camArrive=null)),A&&(F=1),V=xt(s,i),q=1,ht(),x=H=Q,p=_=lt,T=O=0,ct.x=ct.prevX=x,ct.y=ct.prevY=p,ct.shakeX=ct.shakeY=0,k=!0},place(ot,ft){return s=ot+n/2,i=ft+r/2,l=0,g=0,y=0,M=0,E=0,c=0,f=0,u=0,h=0,m=s,d=0,B=0,Z=0,V=null,q=1,x=H=Q=kt(ot,Y,R),p=_=lt=$t(ft,N,j),T=O=0,ct.x=ct.prevX=x,ct.y=ct.prevY=p,ct.shakeX=ct.shakeY=0,k=!0,ct},placeCentre(ot,ft){return ct.place(ot-n/2,ft-r/2)},update(ot,ft){k||ct.snap(ft),ct.prevX=ct.x,ct.prevY=ct.y;let mt=ft.vx||0,wt=ft.vy||0,jt=ft.x+ft.w/2,nt=ft.y+ft.h/2+a.FOCUS_OFFSET_Y;S=ft.x,I=ft.y,W=ft.x+ft.w,$=ft.y+ft.h;let Ct=a.DEADZONE_X/2;jt>s+Ct?s=jt-Ct:jt<s-Ct&&(s=jt+Ct);let C=jt-m;m=jt,(C!==C||Math.abs(C)>32||ft.camHoldLook)&&(C=0);let G=C>0?1:C<0?-1:0;if(G!==0&&(G!==f&&(f=G,u=0,h=0),u+=C*G,h+=ot,f!==c&&(u>=a.DEADZONE_X||h>=a.LOOKAHEAD_FLIP_TIME-1e-6)&&(c=f,d=0),G===c)){let Bt=Vo(a.K_X,ot);d=Math.max(d,Math.min(Math.abs(mt),200));let qt=d*ot*(1-Bt)/Bt,Qt=c*(a.LOOKAHEAD_X+Ct+qt),te=Math.abs(Qt-l),se=a.LOOKAHEAD_SPEED*ot,ne=te>=a.LOOKAHEAD_EASE_PX?se:Math.max(se*.12,se*te/a.LOOKAHEAD_EASE_PX);l=Hr(l,Qt,ne)}let ut=ft.camAnchored!==void 0?ft.camAnchored:!!ft.onGround;if(v=!ut&&wt>a.FALL_TRACK_SPEED&&nt>i,ut||v?i=nt:nt<i-a.AIR_BAND_Y?i=nt+a.AIR_BAND_Y:nt>i+a.AIR_BAND_Y&&(i=nt-a.AIR_BAND_Y),g=Hr(g,v?a.FALL_LOOK_Y:0,120*ot),B!==0&&(ut&&Z>0&&(Z-=ot),Z<=0&&(B=Hr(B,0,a.ARRIVE_EASE*ot))),It){It=!1,ht();let Bt=A?zt:At,qt=A?at:tt,Qt=Math.abs(kt(At,K,rt-K)-Bt);Nt&&(Qt=Math.max(Qt,Math.abs($t(tt,Mt,St-Mt)-qt))),a.LOCK_PAN_SPEED>0&&Qt/a.LOCK_PAN_SPEED>D&&(D=Qt/a.LOCK_PAN_SPEED)}(A?F<1:F>0)&&(F=D>0?Hr(F,A?1:0,ot/D):A?1:0);let Dt=ft.camLook||0;Dt!==0&&Dt===E?M+=ot:(M=0,E=Dt),y=Hr(y,M>=a.LOOK_HOLD_TIME?Dt*a.LOOK_PAN_Y:0,a.LOOK_PAN_SPEED*ot);let Et=xt(jt,nt);if(Et!==V){ht();let Bt=q*q*(3-2*q);H+=(Q-H)*Bt,_+=(lt-_)*Bt,U=Et&&Et.blend!==void 0?Et.blend:V&&V.blend!==void 0?V.blend:a.ZONE_BLEND_TIME,V=Et,q=U>0?0:1}q<1&&(q=Math.min(1,q+ot/U)),ht();let _t=q*q*(3-2*q),Lt=H+(Q-H)*_t,Rt=_+(lt-_)*_t;q<1&&F<=0&&!(V&&V.type==="camera-lock")&&(Lt=kt(dt(Lt),Y,R),Rt=$t(vt(Rt),N,j)),x+=(Lt-x)*Vo(a.K_X,ot),p+=(Rt-p)*Vo(v?a.K_FALL:a.K_Y,ot),Lt-x<Ps&&x-Lt<Ps&&(x=Lt),Rt-p<Ps&&p-Rt<Ps&&(p=Rt),x=kt(x,Y,R),p=$t(p,N,j),ct.shake(ot)},shake(ot){let ft=0,mt=0;if(ct.trauma>0){let jt=b*a.SHAKE_SPEED,nt=w&1?-1:1;ft=a.SHAKE_MAX_X*ct.trauma*nt*Gt(jt,o+w*7),mt=a.SHAKE_MAX_Y*ct.trauma*Gt(jt-.5,o+57+w*13),ct.trauma=Math.max(0,ct.trauma-a.TRAUMA_DECAY*ot)}b+=ot;let wt=Vo(a.KICK_DECAY,ot);T-=T*wt,O-=O*wt,Math.abs(T)<.05&&(T=0),Math.abs(O)<.05&&(O=0),ct.shakeEnabled?(ft+=T,mt+=O):ft=mt=0,ct.x=x,ct.y=p,ct.shakeX=ft,ct.shakeY=mt},interp(ot,ft){return ft.x=ct.prevX+(ct.x-ct.prevX)*ot,ft.y=ct.prevY+(ct.y-ct.prevY)*ot,ft},sees(ot,ft,mt,wt,jt=16){return ot+mt>ct.x-jt&&ot<ct.x+n+jt&&ft+wt>ct.y-jt&&ft<ct.y+r+jt}};return ct}function op(t){let e=new Map;return{name:t,register(n,r){e.set(n,r)},get(n){return e.get(n)},has(n){return e.has(n)},types(){return[...e.keys()]},unregister(n){return e.delete(n)},clear(){e.clear()},create(n,...r){let a=e.get(n);if(a===void 0)throw new Error(`${t} registry: unknown type "${n}" (registered: ${[...e.keys()].join(", ")||"none"})`);if(typeof a=="function")return a(...r);if(a&&typeof a.create=="function")return a.create(...r);throw new Error(`${t} registry: "${n}" has no factory`)}}}var ow=op("entity");fn();Kr();var Ha=(t,e)=>t[e<=0?0:e>=t.length-1?t.length-1:e|0];function z0(t,e,n){if(n<=0)return t;if(n>=1)return e;let r=t*4096+Math.round(n*4095),a=e,o=uh.get(a);o||(o=new Map,uh.set(a,o));let s=o.get(r);if(s===void 0){let i=Ja(t),l=Ja(e);s=Yo(Ho(i[0],l[0],n),Ho(i[1],l[1],n),Ho(i[2],l[2],n)),o.set(r,s)}return s}var uh=new Map;var bi=.05,js=7,_i=.64,Us=.94,hh=.03,vi=1e-9,Bs=["FRONT","HERO","ACTOR","SURFACE","PROP","WALL"],ip=[{name:"fore",z:.14,parallax:1.1},{name:"near",z:.06,parallax:1.25}],Zn=t=>Math.round(t*1e4)/1e4,ki=t=>typeof t=="number"?tr(t).map(Zn):[Zn(t[0]),Zn(t[1]),Zn(t[2])],to=(t,e,n)=>[Zn(t[0]+(e[0]-t[0])*n),Zn(t[1]+(e[1]-t[1])*n),Zn(t[2]+(e[2]-t[2])*n)],eo=t=>.2126*t[0]+.7152*t[1]+.0722*t[2],sp=t=>t<=.04045?t/12.92:Math.pow((t+.055)/1.055,2.4),lp=t=>t<=.0031308?t*12.92:1.055*Math.pow(t,1/2.4)-.055,Eo=Object.freeze({floor:Object.freeze({near:.1,far:.42}),hue:.5,form:.5,keepShade:.5}),dh=Object.freeze({near:.14,far:.5}),cp=.18,Ai=Object.freeze({sun:Object.freeze({shadowStrength:1,shadowLength:120,farShadowAir:.35,cast:Object.freeze({enabled:!0,dist:160}),cookie:Object.freeze({kind:"cloud",contrast:.34,scale:240,coverage:.6,softness:.5,speed:6,wind:Object.freeze([1,.2]),fps:6,far:0,aspect:1.5,farAspect:3})}),shafts:Object.freeze({enabled:!0,intensity:.6,levels:3,sky:.15,streak:Object.freeze({contrast:.3})})});function mh(t={}){let e=typeof t.planes=="number"||t.planes==null?Array.from({length:t.planes??3},()=>({})):t.planes,n=e.length;if(n<1||n>js)throw new Error(`layerStack: 1 to ${js} background planes (got ${n})`);let r=n<=5?.68:n===6?.66:_i,a=n<=6?.92:Us,o=[],s=new Map,i=e.map((A,F)=>{let D=Zn(typeof A.z=="number"?A.z:typeof A.depth=="number"?_i+(Us-_i)*A.depth:n===1?.8:r+(a-r)*F/(n-1)),K=String(A.name??`bg${F+1}`);if(!(D>=_i-vi&&D<=Us+vi))throw new Error(`layerStack: plane "${K}" z ${D} is outside ${_i} \u2026 ${Us}`);let rt={name:K.toLowerCase(),band:K.toUpperCase(),z:D,parallax:A.parallax??NaN,haze:A.haze??NaN,color:A.color!=null?ki(A.color):[],hex:0,slot:"bg1",detail:A.detail??NaN,floor:0};return typeof A.floor=="number"&&s.set(rt,A.floor),rt}).sort((A,F)=>A.z-F.z);for(let A=0;A<n;A++){let F=i[A],D=i[A-1];if(D&&F.z-D.z<bi-vi)throw new Error(`layerStack: planes "${D.name}" (z ${D.z}) and "${F.name}" (z ${F.z}) are closer than ${bi}`);if(Number.isNaN(F.parallax)&&(F.parallax=Math.min(15,Math.max(1,Math.round((.75-(F.z-.68)*(.5/.24))*16)))/16,D&&F.parallax>=D.parallax&&(F.parallax=Math.max(1/32,D.parallax-1/16))),!(F.parallax>0&&F.parallax<1))throw new Error(`layerStack: plane "${F.name}" parallax must be in (0, 1)`);F.slot=A===0?"bg1":A===1?"bg2":"bg3",Number.isNaN(F.detail)&&(F.detail=Zn(1-.6*(n>1?A/(n-1):.5)))}let l=typeof t.near=="number"||t.near==null?ip.slice(0,Math.max(0,Math.min(2,t.near??1))):t.near,c=String(t.play??"SURFACE").toUpperCase();if(!Bs.includes(c))throw new Error(`layerStack: play must be one of ${Bs.join(", ")}`);let f={};for(let A of Bs)f[A]=Zo[A];let u=(A,F,D)=>{let K=A.toUpperCase();if(K in f||K==="SKY")throw new Error(`layerStack: layer name "${A}" is taken`);return f[K]={z:F,parallax:D},K},h=[];for(let A of l){if(!(A.z>0&&A.z<Zo.FRONT.z-bi+vi&&A.parallax>1))throw new Error(`layerStack: near plane "${A.name}" needs z < 0.25 and parallax > 1`);h.push(u(A.name,A.z,A.parallax))}for(let A of i)h.push(u(A.name,A.z,A.parallax));h.push(c),f.SKY={z:1,parallax:typeof t.sky=="object"&&t.sky.parallax||Zo.SKY.parallax},t.sky&&h.push("SKY");let m=Qo(f),d=ch(m,h,{play:c});for(let A=1;A<d.length;A++)if(d[A-1].z-d[A].z<bi-vi)throw new Error(`layerStack: layers "${d[A-1].name}" and "${d[A].name}" are closer than ${bi} in z`);let g=d.length-1;1+g>qe&&o.push(`layerStack: ${g} parallax layers, the renderer scrolls ${qe-1} on their own (MAX_CLS ${qe}): the farthest will move with the play plane`);let y=typeof t.haze=="string"?{preset:t.haze}:t.haze||{};if(y.preset!=null&&y.preset!=="day")throw new Error(`layerStack: haze preset "${y.preset}" (known: 'day')`);let M=y.preset==="day";for(let A of["color","near"]){let F=y[A];typeof F=="number"&&!Number.isInteger(F)&&o.push(`layerStack: haze.${A} is a COLOUR (0xRRGGBB or linear [r, g, b]); ${F} reads as black. Shares are haze.from / haze.to`)}let E=ki(y.color??[.52,.52,.52]),x=y.near!=null?ki(y.near):to([0,0,0],E,.4),p=i[0].z,b=i[n-1].z,w=(A,F)=>{let D=.46;if(n>1&&A<F){let K=Math.sqrt(Math.log(1-A)/Math.log(1-F));D=Math.min(p-.02,Math.max(0,(p-K*b)/(1-K)))}return Zn(D)},T=(A,F)=>Math.min(1,Math.max(0,(A-F)/(1-F))),O=(A,F)=>Math.min(.97,Math.max(.005,sp(Math.min(1,Math.max(0,A)))/Math.max(F,1e-4))),v=y.floor??(M?Eo.floor:null),Y=v==null?null:typeof v=="number"?{near:v,far:v}:{near:v.near??Eo.floor.near,far:v.far??Eo.floor.far},N=Math.min(.97,Math.max(.01,y.to??.7)),R=Math.min(N,Math.max(.005,y.from??N*.34));if(Y){let A=eo(E),F=A;for(let D=0;D<4;D++){y.to==null&&(N=Math.max(.01,O(Y.far,F))),y.from==null&&(R=Math.min(N,O(n>1?Y.near:Y.far,A)));let K=w(R,N);A=eo(to(x,E,T(p,K))),F=eo(to(x,E,T(b,K)))}}let j=w(R,N),L=A=>T(A,j),V=Zn(-Math.log(1-N)/(2*L(b)*L(b))),q=(A,F)=>Zn(-Math.log(1-A)/(2*L(F)*L(F))),U={};for(let A=0;A<n;A++){let F=i[A],D=L(F.z),K=A<2||n===3,rt=s.get(F)??NaN;(!Number.isNaN(F.haze)||F.color.length>0||!Number.isNaN(rt))&&!K&&(o.push(`layerStack: plane "${F.name}" shares the bg3 haze slot with the planes behind bg2: its own haze / color is ignored`),F.haze=NaN,F.color=[],rt=NaN),F.color.length||(F.color=to(x,E,D)),F.haze=Zn(Number.isNaN(F.haze)?Number.isNaN(rt)?1-Math.exp(-2*V*D*D):O(rt,eo(F.color)):Math.min(.97,Math.max(0,F.haze))),F.hex=Cl(F.color),F.floor=Zn(lp(F.haze*eo(F.color))),K&&(U[F.slot]={density:q(F.haze,F.z),color:F.color})}let H={},_=typeof y.keepShade=="number"?Math.min(1,Math.max(0,y.keepShade)):M?Eo.keepShade:null;if(t.fog!==!1&&(H.fog={...M?{hue:Eo.hue,form:Eo.form}:{},..._!=null?{keepShade:_}:{},...t.fog||{},density:V,start:j,near:x,far:E,layers:U}),t.ambient){let A=ki(t.ambient.from),F=ki(t.ambient.to),D=K=>n>1?K/(n-1):1;H.ambient={bg1:to(A,F,D(0))},n>1&&(H.ambient.bg2=to(A,F,D(1))),n>2&&(H.ambient.bg3=to(A,F,(D(2)+1)/2))}let k=A=>{let F=String(A).toUpperCase(),D=m.Z[F];if(typeof D!="number")throw new Error(`layerStack: no layer "${A}"`);return Bs.includes(F)?[m.playMin,m.behind]:[D-hh,Math.min(1,D+hh)]},S=(A,F)=>{let D=k(A),K=k(F),rt=D[1]<=K[1]?D:K,Mt=rt===D?K:D,St=(rt[1]+Mt[0])/2,Nt=Mt[0]-rt[1]>=.01;return{zNear:Zn(Nt?rt[1]:St-.005),zFar:Zn(Nt?Mt[0]:St+.005)}},I=t.light??(M?"day":!1);if(typeof I=="string"&&I!=="day")throw new Error(`layerStack: light preset "${I}" (known: 'day')`);if(I){let A=typeof I=="object"?I:{},F={};if(A.shadows!==!1){let D={...Ai.sun,...A.shadows||{}};for(let K in D)K!=="cookie"&&K!=="cast"&&(F[K]=D[K]);F.cast={...Ai.sun.cast,...A.shadows&&A.shadows.cast||{}}}if(A.cookie!==!1&&(F.cookie={...Ai.sun.cookie,...A.cookie||{}},F.cookie.wind=[F.cookie.wind[0],F.cookie.wind[1]],F.cookie.far>0&&F.cookie.kind!=="cloud"&&(o.push(`layerStack: light.cookie.far ${F.cookie.far} with a dapple cookie would boil over the planes behind the play plane (not rigid): held at 0. kind: 'cloud' lies in each plane's own px and may`),F.cookie.far=0)),Object.keys(F).length&&(H.sun=F),A.shafts!==!1){let D={...Ai.shafts,...A.shafts||{}};D.streak={...Ai.shafts.streak,...A.shafts&&A.shafts.streak||{}};let K=n>1?S(i[0].name,i[Math.min(2,n-1)].name):S(c,i[0].name);D.zNear==null&&(D.zNear=K.zNear),D.zFar==null&&(D.zFar=K.zFar),H.shafts=D}}let W=y.limit,$=W===!1?null:typeof W=="number"?{near:W,far:W}:{near:(W&&W.near)??dh.near,far:(W&&W.far)??dh.far},B=!1,Z=A=>{if(B||!$||t.fog===!1)return"";B=!0;let F=[];for(let K=0;K<n;K++){let rt=i[K],Mt=n>1?$.near+($.far-$.near)*K/(n-1):$.far;rt.floor>Mt+.005&&F.push(`${rt.name} ${rt.floor.toFixed(2)} (limit ${Mt.toFixed(2)}, haze ${Math.round(rt.haze*100)} %)`)}if(!F.length)return"";let D=`layerStack: ${A}: the haze lifts black to ${F.join(", ")} (sRGB 0..1). Nothing on those planes shows darker, so the picture loses its dark end and reads washed out. Fit the shares to a floor (haze: { preset: 'day', color } or haze.floor: { near, far }), lower haze.from / haze.to, give a plane its own floor, or darken haze.near; haze.limit / haze.daylight: false silence this`;return o.push(D),D};if((y.daylight===!0||M&&y.daylight!==!1)&&Z("daylight haze"),!t.quiet)for(let A of o)console.warn(A);return{layers:d,depth:m,env:H,planes:i,warnings:o,tone(A,F,D=.5){let K=i.find(rt=>rt.name===String(A).toLowerCase());return K?z0(F,K.hex,Math.min(1,K.haze*D)):(k(A),F)},between:S,apply(A){let F=A;H.fog&&(F.fog={...F.fog||{},...H.fog}),H.ambient&&(F.ambient={...F.ambient||{},...H.ambient});let D=[],K=St=>typeof St=="object"&&St!==null?JSON.stringify(St):String(St),rt=(St,Nt,It,At=[])=>{let tt=Nt&&typeof Nt=="object"?Nt:{},zt={...St,...tt};for(let at in St){if(At.includes(at)){zt[at]=St[at]&&typeof St[at]=="object"?rt(St[at],tt[at],`${It}.${at}`):tt[at]??St[at];continue}tt[at]!==void 0&&K(tt[at])!==K(St[at])&&D.push(`${It}.${at} ${K(tt[at])} (stack: ${K(St[at])})`)}return zt};if(H.sun&&(F.sun=rt(H.sun,F.sun,"sun",["cookie","cast"])),H.shafts&&(F.shafts=rt(H.shafts,F.shafts,"shafts",["streak"])),D.length){let St=`layerStack.apply: the env's own values are kept where it sets them: ${D.join(", ")}. The stack's light preset does not replace an explicit field; drop it from the env to take the stack's, or pass it to layerStack({ light }) to say it once`;o.includes(St)||(o.push(St),t.quiet||console.warn(St))}let Mt=F.sky;if(y.daylight!==!1&&Mt&&Mt.top&&Mt.bottom&&Mt.top.length>=3&&Mt.bottom.length>=3){let St=.5*(eo(Mt.top)+eo(Mt.bottom))*(typeof Mt.gain=="number"?Mt.gain:1);if(St>=cp){let Nt=Z(`a daylight env (sky luma ${St.toFixed(2)})`);Nt&&!t.quiet&&console.warn(Nt)}}return A}}}fn();var gw=Object.freeze([1,.75,.5]);var bw=new Float32Array(2);fe();Nr();ko();qa();var fp=256,Fw=Object.freeze(["flat","plane","round","relief"]),Lw=Object.freeze(["sphere","dome","cylinder","cylinderX","cone"]),Rw=Object.freeze(["courses","boards","panels","tiles","scales","weave","clumps","streaks","cells","grain","marks","none"]),Iw=Object.freeze(["move","turn","warp","flow","cycle","flicker"]),Ow=Object.freeze(["wind","wave","ripple","noise","pulse","disturb"]),Nw=Object.freeze(["mass","opening","accent","light"]),Dw=Object.freeze(["wobble","chip","scallop","step"]),ph=7,up=1.5,xh=.025,yh=.04,Mh=12,wh=.7;var ha=t=>typeof t=="number"&&Number.isFinite(t),no=t=>Array.isArray(t)&&t.length===2&&ha(t[0])&&ha(t[1]),Br=t=>Number.isInteger(t)&&t>=0&&t<=16777215,Lo=t=>ha(t)&&t>=0&&t<=1;function Fa(t){if(!t||typeof t!="object")return null;if(Array.isArray(t.box)&&t.box.length===4&&t.box.every(ha))return t.box.slice();if(Array.isArray(t.outline)&&t.outline.length>=3&&t.outline.every(no)){let e=1/0,n=1/0,r=-1/0,a=-1/0;for(let o of t.outline)o[0]<e&&(e=o[0]),o[1]<n&&(n=o[1]),o[0]>r&&(r=o[0]),o[1]>a&&(a=o[1]);return[e,n,r-e,a-n]}return null}function F0(t){let e=(t.planes||[]).filter(i=>i&&typeof i.name=="string"&&ha(i.depth)),n=e.find(i=>i.name==="sky")||null,r=e.filter(i=>i!==n),a=r.find(i=>i.depth===0)||null,o=r.filter(i=>i.depth>0).sort((i,l)=>i.depth-l.depth).slice(0,js),s=r.filter(i=>i.depth<0).sort((i,l)=>l.depth-i.depth).slice(0,2);return{sky:n,play:a,back:o,front:s}}function hp(t){let{sky:e,back:n,front:r}=F0(t),a=n.length?n:[{name:"bg1",depth:.5}],o=a.length,s=a.map((f,u)=>{let h={name:f.name,depth:o===1?.55:.12+.88*u/(o-1)};return ha(f.parallax)&&f.parallax>0&&f.parallax<1&&(h.parallax=f.parallax),h}),i=r.map((f,u)=>({name:f.name,z:u===0?.14:.06,parallax:ha(f.parallax)&&f.parallax>1?f.parallax:u===0?1.1:1.25})),l=t.light&&t.light.haze||{},c={};return Br(l.color)&&(c.color=l.color),Lo(l.to)&&(c.to=Math.min(.97,Math.max(.01,l.to))),Lo(l.from)&&(c.from=Math.min(c.to??.7,Math.max(.005,l.from))),{planes:s,near:i,sky:!!e,haze:c,quiet:!0,...t.tones==="seen"?{fog:!1}:{}}}var Xs=t=>{let e=t/255;return e<=.04045?e/12.92:Math.pow((e+.055)/1.055,2.4)},zo=t=>[Xs(t>>16&255),Xs(t>>8&255),Xs(t&255)];function Fo(t,e){let n=t.material||{},r=Array.isArray(n.ramp)?n.ramp:e[n.ramp];return r&&r.length?r[Math.max(0,Math.min(r.length-1,Number.isInteger(n.body)?n.body:r.length>>1))]:Br(t.tone)?t.tone:8421504}function dp(t,e,n,r){if(r[0]=0,r[1]=0,!!t){if(t.kind==="plane")r[1]=-Math.sin((t.pitch||0)*Math.PI/180)*.9,r[0]=-Math.sin((t.yaw||0)*Math.PI/180)*.9;else if(t.kind==="round"){let a=t.of||"sphere",o=t.bands>1?t.bands:5,s=i=>(Math.min(o-1,Math.floor(i*o))+.5)/o*2-1;a!=="cylinderX"&&(r[0]=s(e)*.9),a==="sphere"||a==="cylinderX"?r[1]=s(n)*.9:a==="dome"&&(r[1]=-(1-Math.min(1,Math.floor(n*o)/o))*.9)}}}function L0(t,e={}){if(!t||!no(t.size))throw new Error("blockoutScene: the plan has no size (run validatePlan)");let n=e.view??[t.size[0],t.size[1]],r=Me(n),a=no(t.scene)?t.scene:t.size,o=Math.max(n[0],Math.round(a[0]/t.size[0]*n[0])),s=Math.max(n[1],Math.round(a[1]/t.size[1]*n[1])),i=Math.min(n[0],n[1]),l=e.seed??t.seed??1,{sky:c,play:f,back:u,front:h}=F0(t);if(!f)throw new Error("blockoutScene: the plan has no play plane (a plane with depth 0)");let m=mh(hp(t)),d={[f.name]:m.layers.find(Q=>Q.finish)?.name??"surface"};for(let Q of u)d[Q.name]=Q.name.toLowerCase();u.length||(d.bg1="bg1");for(let Q of h)d[Q.name]=Q.name.toLowerCase();c&&(d.sky="sky");let g=t.palette&&t.palette.ramps||{},y=[...m.warnings],M=(t.shapes||[]).filter(Q=>Q&&d[Q.plane]&&Q.shape),E=e.figures===!1?M.filter(Q=>Q.figure!==!0):M,x=new Map;if(c&&t.tones!=="seen")for(let Q of E)pp(Q)&&x.set(Q.id,xp(Q,g));let p=t.light&&t.light.key&&ha(t.light.key.azimuth)?t.light.key.azimuth*Math.PI/180:null,b=p===null?void 0:[Math.cos(p),-Math.sin(p)],w=[0,0],T={};for(let Q of u)T[Q.name]=m.planes.find(lt=>lt.name===Q.name.toLowerCase())?.detail??1;let O=(Q,lt,ht,ct)=>{let ot=ct.shape,ft=Fa(ot);if(!ft)return;let mt=Bt=>Bt*lt.w,wt=Bt=>Bt*lt.h,jt=Math.round(mt(ft[0])),nt=Math.round(wt(ft[1])),Ct=Math.round(mt(ft[0]+ft[2])),C=Math.round(wt(ft[1]+ft[3])),G=Fo(ct,g),ut=ct.material||{},Dt=ct.form||null,Et=Math.max(1,Ct-jt),_t=Math.max(1,C-nt);lt.brush({emis:ut.emis?Math.round(ut.emis):0,nx:0,ny:0,mat:ut.light||0});let Rt=Dt&&(Dt.kind==="plane"||Dt.kind==="round")?wp(lt,jt,nt,Et,_t):null;if(Array.isArray(ot.outline)?lt.poly(ot.outline.map(Bt=>[mt(Bt[0]),wt(Bt[1])]),G):ot.kind==="ellipse"?lt.ellipse((jt+Ct)/2,(nt+C)/2,Et/2,_t/2,G):lt.rect(jt,nt,Et,_t,G),Rt)for(let Bt=Math.max(0,nt);Bt<Math.min(lt.h,C);Bt++)for(let qt=Math.max(0,jt);qt<Math.min(lt.w,Ct);qt++){let Qt=(Bt*lt.w+qt)*4,te=((Bt-nt)*Et+(qt-jt))*4;lt.aux[Qt]===0||(lt.albedo[Qt]<<16|lt.albedo[Qt+1]<<8|lt.albedo[Qt+2])!==G||Rt[te+3]!==0&&(Rt[te]<<16|Rt[te+1]<<8|Rt[te+2])===G||(dp(Dt,(qt-jt+.5)/Et,(Bt-nt+.5)/_t,w),lt.setNormal(qt,Bt,w[0],w[1]))}},v=[],Y=[...c?[c]:[],...u.slice().reverse(),f,...h];for(let Q of Y){let lt=d[Q.name],ht=E.filter(ct=>ct.plane===Q.name);ht.length&&(ht.sort((ct,ot)=>{let ft=Fa(ct.shape),mt=Fa(ot.shape);return(mt?mt[2]*mt[3]:0)-(ft?ft[2]*ft[3]:0)}),v.push({name:`plan:${Q.name}`,paint:ct=>{let ot=ct.layers[lt];if(!ot){ct.warn(`blockout: no layer "${lt}" for plane "${Q.name}"`);return}let ft=ct.defs[lt],mt=Q===f||h.includes(Q),wt=[0,0,ot.w,ot.h];for(let jt of ht){let nt=jt.material||{},C=(jt.role==="light"||jt.role==="opening"||nt.emis>0||jt.figure===!0)&&nt.cast!=="none"?{...nt,cast:"none"}:nt;ot.brush({z:ft.z,occ:mt?C.cast==="slab"?255:C.cast==="form"?Xa:0:0,emis:0,nx:0,ny:0});let G=x.get(jt.id);if(G){yp(ot,Fa(jt.shape),G,i,l);continue}if(e.paint)try{let ut=e.paint,Dt={short:i,seed:l+v.length*131+ht.indexOf(jt)},Et=ut.shapeOf(jt.shape,wt,Dt),_t=ut.formOf(jt.form||{kind:"flat"},wt,{...Dt,shape:Et,light:b}),Lt=ut.materialOf(C.ramp!=null?C:{...C,ramp:[Fo(jt,g)]},g,{...Dt,detail:T[Q.name]});ut.paintSurface(ot,Et,_t,Lt,{z:ft.z,ztest:!1});continue}catch(ut){ct.warn(`blockout: shape "${jt.id}" fell back to a flat fill (${ut.message})`)}O(ct,ot,lt,jt)}ot.brush({z:ft.z,occ:0,emis:0,nx:0,ny:0,mat:0})}}))}let N=t.light||{},R=N.key||null,j={};if(R&&ha(R.azimuth)){let Q=ht=>Math.round(ht*1e4)/1e4,lt=s0({azimuth:R.azimuth,elevation:ha(R.elevation)?R.elevation:45,behind:!!R.behind,color:zo(Br(R.color)?R.color:16777215).map(Q),intensity:ha(R.intensity)?R.intensity:1,unit:r});j.sun=lt.sun,lt.rim&&(j.rim=lt.rim)}if(N.fill&&Lo(N.fill.near)&&Lo(N.fill.far)){let Q=Br(N.haze&&N.haze.color)?zo(N.haze.color):[1,1,1],lt=Math.max(Q[0],Q[1],Q[2],.001),ht=ct=>Q.map(ot=>Math.round(Xs(ct*255)*(.5+.5*(ot/lt))*1e4)/1e4);j.ambient={near:ht(N.fill.near),far:ht(N.fill.far)}}let L=c?E.filter(Q=>Q.plane==="sky"):[];if(L.length){let Q=L.slice().sort((ct,ot)=>(Fa(ct.shape)||[0,0])[1]-(Fa(ot.shape)||[0,0])[1]),lt=x.get(Q[0].id),ht=x.get(Q[Q.length-1].id);j.sky={top:zo(lt?lt[0]:Fo(Q[0],g)),bottom:zo(ht?ht[ht.length-1]:Fo(Q[Q.length-1],g))}}let V={};for(let Q of m.layers){let lt=Array.isArray(Q.parallax)?Q.parallax:[Q.parallax,Q.parallax];V[Q.name]=[Math.round(n[0]+(o-n[0])*lt[0]),Math.round(n[1]+(s-n[1])*lt[1])]}let q=Q=>(V[Q]||[o,s])[0],U=Q=>(V[Q]||[o,s])[1],H=(Q,lt,ht,ct)=>{let ot=0,ft=1/0,mt=q(d[Q.plane]),wt=U(d[Q.plane]);for(let jt of E){let nt=jt.material&&jt.material.emis,Ct=jt.plane===Q.plane&&nt>0?Fa(jt.shape):null;if(!Ct)continue;let C=Math.max(Ct[0]*mt-lt,0,lt-(Ct[0]+Ct[2])*mt),G=Math.max(Ct[1]*wt-ht,0,ht-(Ct[1]+Ct[3])*wt),ut=Math.hypot(C,G);ut<=ct&&ut<ft&&(ft=ut,ot=Math.round(nt))}return ot},_=(N.lamps||[]).filter(Q=>d[Q.plane]&&ha(Q.x)&&ha(Q.y)).map(Q=>{let lt=Math.round(Q.x*q(d[Q.plane])),ht=Math.round(Q.y*U(d[Q.plane])),ct=Math.max(2,Math.round((Q.radius||.15)*i)),ot=H(Q,lt,ht,ct);return{x:lt,y:ht,layer:d[Q.plane],color:Br(Q.color)?Q.color:16777215,radius:ct,...ot?{emis:ot}:{}}}),k=(N.mirrors||[]).filter(Q=>d[Q.plane]&&ha(Q.line)).map(Q=>({axis:Q.axis==="x"?"x":"y",line:Math.round(Q.line*(Q.axis==="x"?q(d[Q.plane]):U(d[Q.plane]))),layer:d[Q.plane]})),S=(Q,lt="")=>{let ht=lt?q(lt):o,ct=lt?U(lt):s;return[Math.round(Q[0]*ht),Math.round(Q[1]*ct),Math.max(1,Math.round(Q[2]*ht)),Math.max(1,Math.round(Q[3]*ct))]},I=new Map(E.map(Q=>[Q.id,Q])),W=(t.motion||[]).filter(Q=>I.has(Q.shape)).map(Q=>{let lt=I.get(Q.shape);return{shape:Q.shape,layer:d[lt.plane],op:Q.op,field:Q.field??null,amp:Math.max(1,Math.round((Q.amp??.006)*i)),period:Q.period??null,box:S(Fa(lt.shape)||[0,0,1,1],d[lt.plane])}}),$=(t.regions||[]).filter(Q=>Q&&Array.isArray(Q.box)).map(Q=>({name:Q.name,shape:Q.shape??null,box:S(Q.box)})),B=M.filter(Q=>Q.figure===!0&&Fa(Q.shape)).map(Q=>({id:Q.id,layer:d[Q.plane],box:S(Fa(Q.shape),d[Q.plane])})),Z=new Set;for(let Q of t.palette&&t.palette.colors||[])Br(Q)&&Z.add(Q);for(let Q of Object.values(g))if(Array.isArray(Q))for(let lt of Q)Br(lt)&&Z.add(lt);for(let Q of x.values())for(let lt of Q)Z.add(lt);let A=fp-Math.max(0,e.spare??40),F=j.ambient||{near:[.1,.1,.1],far:[.1,.1,.1]},D=j.sun?j.sun.color.map(Q=>Q*(j.sun.intensity??1)*1.75):null,K=new Map(m.planes.map(Q=>[Q.name,Q])),rt=new Map,Mt=[],St=[],Nt=[],It=new Set,At=[0,0,0],tt=(Q,lt,ht,ct,ot,ft)=>{let mt=`${lt}|${ht}|${ct}|${ot?ot.haze:0}|${ft}`;if(It.has(mt))return;It.add(mt);let wt=D?Mh:1,jt=ct?Mh:1;for(let nt of lt){let Ct=zo(nt);for(let C=0;C<wt;C++)for(let G=0;G<jt;G++){let ut=wt>1?(C/(wt-1))**3:0,Dt=jt>1?(G/(jt-1))**3:0,Et=0;for(let Rt=0;Rt<3;Rt++)At[Rt]=Ct[Rt]*(ht[Rt]+(D?D[Rt]*ut:0)+(ct?ct[Rt]*Dt:0)),At[Rt]>Et&&(Et=At[Rt]);if(Et>wh)for(let Rt=0;Rt<3;Rt++)At[Rt]*=wh/Et;if(ot)for(let Rt=0;Rt<3;Rt++)At[Rt]+=(ot.color[Rt]-At[Rt])*ot.haze;let _t=Kl(At),Lt=rt.get(_t);Lt===void 0?(rt.set(_t,Mt.length),Mt.push(_t),St.push(ft),Nt.push(Q)):St[Lt]<ft&&(St[Lt]=ft,Nt[Lt]=Q)}}};for(let Q of E){let lt=Q.material||{},ht=Q.plane,ct=d[ht],ot=Fa(Q.shape);if(ht==="sky"||!ot||lt.light&&lt.light.unlit||lt.emis>0||h.some(Lt=>Lt.name===ht))continue;let ft=Array.isArray(lt.ramp)?lt.ramp:g[lt.ramp],mt=ft?Math.max(0,Math.min(ft.length-1,Number.isInteger(lt.body)?lt.body:ft.length>>1)):0,wt=ft&&ft.length?ft.slice(Math.max(0,mt-2),mt+3).filter(Br):[Fo(Q,g)];if(!wt.length)continue;let jt=ht===f.name?null:K.get(ct),nt=jt&&t.tones!=="seen"&&jt.haze>0?jt:null,Ct=(ht===f.name?1:.7)*(ot[2]*ot[3]<.01?.8:1),C=ht===f.name?F.near:F.far,[G,ut,Dt,Et]=S(ot,ct),_t=!1;for(let Lt of _){if(Lt.layer!==ct)continue;let Rt=Math.max(G-Lt.x,0,Lt.x-(G+Dt)),Bt=Math.max(ut-Lt.y,0,Lt.y-(ut+Et));Rt*Rt+Bt*Bt>=Lt.radius*Lt.radius||(_t=!0,tt(Q.id,wt,C,zo(Lt.color).map(qt=>qt*up),nt,Ct))}_t||tt(Q.id,wt,C,null,nt,Ct)}let zt=Mt.length,at=new Float64Array(zt),dt=new Float64Array(zt),vt=new Float64Array(zt),kt=new Float64Array(zt).fill(1/0);for(let Q=0;Q<zt;Q++){let lt=Ja(Mt[Q]);at[Q]=lt[0],dt[Q]=lt[1],vt[Q]=lt[2]}let $t=Q=>{let lt=Ja(Q);for(let ht=0;ht<zt;ht++){let ct=(at[ht]-lt[0])**2+(dt[ht]-lt[1])**2+(vt[ht]-lt[2])**2;ct<kt[ht]&&(kt[ht]=ct)}};for(let Q of Z)$t(Q);for(;;){let Q=-1,lt=xh*xh;for(let ht=0;ht<zt;ht++){let ct=kt[ht]*St[ht]*St[ht];ct>lt&&(lt=ct,Q=ht)}if(Q<0)break;if(Z.size>=A){let ht=0,ct=-1;for(let ot=0;ot<zt;ot++)kt[ot]>ht&&(ht=kt[ot],ct=ot);Math.sqrt(ht)>yh&&y.push(`blockout: the palette is full (${Z.size} of ${A} colours): a lit tone of shape "${Nt[ct]}" is left ${Math.sqrt(ht).toFixed(3)} (Oklab) from its nearest entry, far enough to snap to another hue (${yh} at most); merge ramps in the plan or lower \`spare\``);break}Z.add(Mt[Q]),$t(Mt[Q])}let{start:xt,first:Gt}=mp(t,n);return{stack:m,stages:v,size:[o,s],view:n,seed:l,env:j,key:R,layerOf:d,layerBox:V,lamps:_,mirrors:k,motion:W,regions:$,figures:B,colors:[...Z],start:xt,first:Gt,warnings:y}}function mp(t,e){let n=e??t.size,r=no(t.scene)?t.scene:t.size,a=Math.max(n[0],Math.round(r[0]/t.size[0]*n[0])),o=Math.max(n[1],Math.round(r[1]/t.size[1]*n[1])),s=no(t.start)&&Lo(t.start[0])&&Lo(t.start[1]),i=s?t.start:[0,1],l=Math.max(0,Math.min(a-n[0],Math.round(i[0]*a-n[0]/2))),c=Math.max(0,Math.min(o-n[1],Math.round(i[1]*o-n[1]/2)));return{size:[a,o],start:s?[Math.round(i[0]*a),Math.round(i[1]*o)]:[l+(n[0]>>1),c+(n[1]>>1)],first:[l,c,n[0],n[1]]}}function pp(t){let e=t.shape,n=t.material||{};return t.plane==="sky"&&e&&Array.isArray(e.box)&&e.kind!=="ellipse"&&!e.edge&&!(n.emis>0)&&(!t.form||t.form.kind==="flat")&&(!n.pattern||n.pattern.kind==="none")}function xp(t,e){let n=t.material||{},r=Array.isArray(n.ramp)?n.ramp:e[n.ramp],a=Fo(t,e);if(!r||r.length<2)return[a];let o=r.length,s=Math.max(0,Math.min(o-1,Number.isInteger(n.body)?n.body:o>>1)),i=Ja(a),l=Ja(r[Math.max(0,s-1)]),c=Ja(r[Math.min(o-1,s+1)]),f=[];for(let u=0;u<ph;u++){let h=u/(ph-1)*2-1,m=h<0?l:c,d=Math.abs(h)*.6,g=Yo(i[0]+(m[0]-i[0])*d,i[1]+(m[1]-i[1])*d,i[2]+(m[2]-i[2])*d);f[f.length-1]!==g&&f.push(g)}return f}function yp(t,e,n,r,a){let o=Math.max(0,Math.round(e[0]*t.w)),s=Math.min(t.w,Math.round((e[0]+e[2])*t.w)),i=Math.max(0,Math.round(e[1]*t.h)),l=Math.min(t.h,Math.round((e[1]+e[3])*t.h)),c=n.length;if(c<2||l-i<c*3){t.rect(o,i,s-o,l-i,n[c>>1]);return}let f=(l-i)/c,u=Math.min(f*.3,r*.02),h=2*Math.PI/(r*1.3),m=a%97*.37;for(let d=o;d<s;d++){let g=i;for(let y=0;y<c;y++){let M=Math.sin(d*h+y*1.7+m)+.5*Math.sin(d*h*2.3+y*2.9+m),E=y===c-1?l:Math.max(g,Math.min(l,Math.round(i+f*(y+1)+u*M)+(d+y&1)));E>g&&t.rect(d,g,1,E-g,n[y]),g=E}}}function gh(t,e,n={}){if(!t||!no(t.size))throw new Error("planGrid: the plan has no size (run validatePlan)");let r=e??t.size,a=no(t.scene)?t.scene:t.size,o=Math.max(r[0],Math.round(a[0]/t.size[0]*r[0])),s=Math.max(r[1],Math.round(a[1]/t.size[1]*r[1])),i=Math.ceil(o/8),l=Math.ceil(s/8),{play:c}=F0(t),f=Array.from({length:l},()=>new Array(i).fill("."));for(let h of t.shapes||[]){let m=h&&h.material,d=h&&Fa(h.shape);if(!d||!c||h.plane!==c.name||!m||m.cast!=="slab"||h.role==="light"||h.role==="opening"||h.figure===!0)continue;let g=h.shape,y=Math.max(0,Math.round(d[0]*o/8)),M=Math.max(0,Math.round(d[1]*s/8)),E=Math.min(i,Math.max(y+1,Math.round((d[0]+d[2])*o/8))),x=Math.min(l,Math.max(M+1,Math.round((d[1]+d[3])*s/8)));for(let p=M;p<x;p++)for(let b=y;b<E;b++){let w=(b+.5)*8/o,T=(p+.5)*8/s;(Array.isArray(g.outline)?Mp(g.outline,w,T):g.kind!=="ellipse"||((w-d[0]-d[2]/2)/(d[2]/2))**2+((T-d[1]-d[3]/2)/(d[3]/2))**2<=1)&&(f[p][b]="#")}}let u=Math.max(0,Math.min(i>>2,Math.round(n.ends??0)));for(let h=0;h<l;h++)for(let m=0;m<u;m++)f[h][m]="#",f[h][i-1-m]="#";if(n.slopes){let h=(m,d)=>m<0||m>=i||d<0||d>=l?"#":f[d][m];for(let m=1;m<l-1;m++)for(let d=1;d<i-1;d++)h(d,m)!=="."||h(d,m+1)!=="#"||h(d,m-1)!=="."||(h(d+1,m)==="#"&&h(d+1,m-1)==="."&&h(d-1,m)==="."?f[m][d]="/":h(d-1,m)==="#"&&h(d-1,m-1)==="."&&h(d+1,m)==="."&&(f[m][d]="\\"))}return S0(f.map(h=>h.join("")),{"/":[Ue.SLOPE_R,1],"\\":[Ue.SLOPE_L,1]},{seed:t.seed??1})}function Mp(t,e,n){let r=!1;for(let a=0,o=t.length-1;a<t.length;o=a++){let s=t[a],i=t[o];s[1]>n!=i[1]>n&&e<(i[0]-s[0])*(n-s[1])/(i[1]-s[1])+s[0]&&(r=!r)}return r}function wp(t,e,n,r,a){let o=new Uint8Array(r*a*4);for(let s=0;s<a;s++)for(let i=0;i<r;i++){let l=e+i,c=n+s;if(l<0||c<0||l>=t.w||c>=t.h)continue;let f=(c*t.w+l)*4,u=(s*r+i)*4;o[u]=t.albedo[f],o[u+1]=t.albedo[f+1],o[u+2]=t.albedo[f+2],o[u+3]=t.aux[f]}return o}fe();fe();function bh(t,e,n,r){return n=Math.max(0,Math.round(n)),r=Math.max(0,Math.round(r)),{x:Math.round(t),y:Math.round(e),w:n,h:r,m:new Uint8Array(n*r),f:null}}function _a(t,e,n,r){let a=bh(t,e,n,r);return a.m.fill(1),a}function qs(t,e,n,r,a){let o=bh(t,e,n,r);for(let s=0;s<o.h;s++)for(let i=0;i<o.w;i++){let l=a(o.x+i,o.y+s);o.m[s*o.w+i]=l>0?l>=255?255:l<1?1:l|0:0}return o}function _h(t,e,n,r=0,a=0){if(t.length<(e|0)*(n|0))throw new Error(`shapeMask: mask has ${t.length} px, needs ${(e|0)*(n|0)}`);return{x:Math.round(r),y:Math.round(a),w:e|0,h:n|0,m:t,f:null}}function vh(t,e,n){let r=e-t.x,a=n-t.y;return r>=0&&a>=0&&r<t.w&&a<t.h?t.m[a*t.w+r]:0}function kh(t){if(t.f)return t.f;let e=t.w,n=t.h,r=e*n,a=t.m,o=new Uint16Array(r),s=6e4;for(let d=0;d<r;d++)o[d]=a[d]?s:0;let i=(d,g)=>d<0||g<0||d>=e||g>=n?0:o[g*e+d];for(let d=0;d<n;d++)for(let g=0;g<e;g++){let y=d*e+g;if(!o[y])continue;let M=Math.min(i(g-1,d)+3,i(g,d-1)+3,i(g-1,d-1)+4,i(g+1,d-1)+4);M<o[y]&&(o[y]=M)}let l=0,c=new Uint8Array(r);for(let d=n-1;d>=0;d--)for(let g=e-1;g>=0;g--){let y=d*e+g;if(!o[y])continue;let M=Math.min(i(g+1,d)+3,i(g,d+1)+3,i(g+1,d+1)+4,i(g-1,d+1)+4);M<o[y]&&(o[y]=M);let E=Math.min(255,Math.max(1,Math.round(o[y]/3)));c[y]=E,E>l&&(l=E)}let f=new Uint8Array(r),u=new Uint8Array(r),h=new Uint8Array(r),m=new Uint8Array(r);for(let d=0;d<n;d++)for(let g=0;g<e;g++){let y=d*e+g;a[y]&&(f[y]=Math.min(255,(d>0?f[y-e]:0)+1),h[y]=Math.min(255,(g>0?h[y-1]:0)+1))}for(let d=n-1;d>=0;d--)for(let g=e-1;g>=0;g--){let y=d*e+g;a[y]&&(u[y]=Math.min(255,(d<n-1?u[y+e]:0)+1),m[y]=Math.min(255,(g<e-1?m[y+1]:0)+1))}return t.f={dist:c,raw:o,up:f,dn:u,lf:h,rt:m,max:l},t.f}function Ah(t){let e=kh(t),n=t.w,r=t.h,a=n*r,o=new Uint8Array(a);for(let h=0;h<a;h++)o[h]=t.m[h];let s=new Uint16Array(a);for(let h=0;h<a;h++)s[h]=o[h]?0:6e4;let i=(h,m)=>h<0||m<0||h>=n||m>=r?6e4:s[m*n+h];for(let h=0;h<r;h++)for(let m=0;m<n;m++){let d=h*n+m;s[d]&&(s[d]=Math.min(s[d],i(m-1,h)+3,i(m,h-1)+3,i(m-1,h-1)+4,i(m+1,h-1)+4))}let l=new Uint8Array(a);for(let h=r-1;h>=0;h--)for(let m=n-1;m>=0;m--){let d=h*n+m;s[d]&&(s[d]=Math.min(s[d],i(m+1,h)+3,i(m,h+1)+3,i(m+1,h+1)+4,i(m-1,h+1)+4),l[d]=Math.min(255,Math.max(1,Math.round(s[d]/3))))}let c=Math.ceil(n/4),f=Math.ceil(r/4),u=new Uint8Array(c*f);return{w:n,h:r,tw:c,th:f,solid:o,back:new Uint8Array(a),backTile:u,dist:e.dist,distOut:l,up:e.up,dn:e.dn,lf:e.lf,rt:e.rt,skyTile:new Float32Array(c*f).fill(1),roofTile:u,roofed:()=>0,sky:()=>1,tops:[],undersides:[],walls:[],slopes:[],ladders:[],corners:[],solidAt:(h,m)=>h<0||m<0||h>=n||m>=r?0:o[m*n+h],distAt:(h,m)=>h<0||m<0||h>=n||m>=r?0:e.dist[m*n+h]}}fe();qa();fe();fe();qa();fe();var R0=()=>({joint:0,corner:0,id:0,lx:0,ly:0,w:0,h:0,cx:0,cy:0,row:0,tall:0});function I0(t={}){let e=Me(t.unit),n=t.courses&&t.courses.length?t.courses.slice():[8,7,9,8,7,9].map(q=>e.px(q,2)),r=n.length,a=new Int32Array(r+1);for(let q=0;q<r;q++)a[q+1]=a[q]+n[q];let o=a[r],s=Math.max(4,t.joint??e.px(18)),i=Math.max(0,Math.min(s/2-1,t.jitter??e.px(5))),l=t.tall??.27,c=t.seed??0,f=t.chamfer!==!1,u=Math.max(1,t.mortar??1),h=R0(),m=0,d=0,g=0,y=1,M=0,E=1,x=0,p=0,b=0,w=0,T=0,O=0,v=0,Y=0,N=(q,U)=>q*s+Math.round((de(q,U,c+1)-.5)*2*i),R=q=>de(q,17,c)*s|0,j=(q,U)=>{let H=R(U),_=q+H,k=Math.floor(_/s),S=N(k,U),I=N(k+1,U);_<S?(k--,I=S,S=N(k,U)):_>=I&&(k++,S=I,I=N(k+1,U)),m=k,d=S-H,g=I-H},L=(q,U)=>l>0&&de(q,U,c+3)<l;function V(q,U){if(q=Math.floor(q),U=Math.floor(U),q<y||q>=M||U<E||U>=x){let $=Math.floor(U/o),B=U-$*o,Z=r-1;for(;B<a[Z];)Z--;let A=$*r+Z,F=$*o+a[Z],D,K,rt=F,Mt=n[Z],St,Nt=A,It=0;if((A&1)===0)j(q,A),D=d,K=g,St=m,L(m,A)&&(It=1,Mt+=n[(Z+1)%r]);else{j(q,A-1);let At=m,tt=d,zt=g;if(L(At,A-1)){It=1,D=tt,K=zt,St=At,Nt=A-1;let at=n[(Z-1+r)%r];rt=F-at,Mt+=at}else{j(q,A),D=d,K=g,St=m;let at=R(A-1),dt=At,vt=tt;for(;vt>D;){if(dt--,L(dt,A-1)){D=vt;break}vt=N(dt,A-1)-at}for(dt=At,vt=zt;vt<K;){if(dt++,L(dt,A-1)){K=vt;break}vt=N(dt+1,A-1)-at}}}y=D,M=K,E=rt,x=rt+Mt,T=D,O=rt,v=K-D,Y=Mt,p=de(St,Nt,c+2),b=Nt,w=It}let H=q-T,_=U-O,k=v,S=Y,I=H<u||_<u||k<4?1:0,W=0;return!I&&f&&k>=6&&(H===u||H===k-1)&&(_===u||_===S-1)&&(I=1,W=1),h.joint=I,h.corner=W,h.id=p,h.lx=H,h.ly=_,h.w=k,h.h=S,h.cx=T+k/2,h.cy=O+S/2,h.row=b,h.tall=w,h}return{at:V,cell:h,period:o}}function Th(t={}){let e=Me(t.unit),n=Math.max(2,t.width??e.px(5)),r=Math.max(6,t.length??e.px(34)),a=t.jitter??.45,o=t.gap??1,s=t.seed??0,i=t.nails!==!1,l={...R0(),nail:0},c=1e9,f=1,u=0,h=0,m=(g,y)=>Math.round(y*r+(de(y,g,s+5)-.5)*r*a)+(de(g,9,s)*r|0);function d(g,y){g=Math.floor(g),y=Math.floor(y);let M=Math.floor(y/n),E=y-M*n;if(M!==c||g<f||g>=u){let b=Math.floor((g-(de(M,9,s)*r|0))/r),w=m(M,b),T=m(M,b+1);for(;g<w;)b--,T=w,w=m(M,b);for(;g>=T;)b++,w=T,T=m(M,b+1);c=M,f=w,u=T,h=de(b,M,s+7)}let x=g-f,p=u-f;return l.joint=o>0&&E<o||x===0?1:0,l.corner=0,l.nail=i&&!l.joint&&n>=4&&(x===2||x===p-3)&&E===n+o>>1?1:0,l.nail&&de(c,f,s+8)<.4&&(l.nail=0),l.id=h,l.lx=x,l.ly=E,l.w=p,l.h=n,l.cx=f+p/2,l.cy=M*n+n/2,l.row=M,l.tall=0,l}return{at:d,cell:l}}function Sh(t={}){let e=Me(t.unit),n=Math.max(3,t.w??e.px(24)),r=Math.max(3,t.h??e.px(16)),a=t.offset??0,o=t.jitter??0,s=t.seam??1,i=t.bevel??0,l=t.rivet??0,c=t.seed??0,f={...R0(),edge:0,rivet:0},u=(m,d)=>m*n+Math.round((d&1)*a*n)+(o>0?Math.round((de(m,d,c+1)-.5)*o*n):0);function h(m,d){m=Math.floor(m),d=Math.floor(d);let g=Math.floor(d/r),y=d-g*r,M=Math.floor((m-Math.round((g&1)*a*n))/n),E=u(M,g),x=u(M+1,g);for(;m<E;)M--,x=E,E=u(M,g);for(;m>=x;)M++,E=x,x=u(M+1,g);let p=m-E,b=x-E;if(f.joint=p<s||y<s?1:0,f.corner=0,f.edge=0,!f.joint&&i>0&&(p<s+i||y<s+i?f.edge=1:(p>=b-i||y>=r-i)&&(f.edge=-1)),f.rivet=0,!f.joint&&l>0&&b>2*l+4&&r>2*l+2){let w=p===s+l||p===s+l+1||p===b-l-1||p===b-l-2,T=y===s+l||y===r-l-1;w&&T&&(f.rivet=1)}return f.id=de(M,g,c+2),f.lx=p,f.ly=y,f.w=b,f.h=r,f.cx=E+b/2,f.cy=g*r+r/2,f.row=g,f.tall=0,f}return{at:h,cell:f}}function Eh(t,e,n,r={}){let a=r.freq??.022/Ve(),o=Math.max(.1,r.aspect??2.5),s=Math.sqrt(o),i=nn(t*a/s,e*a*s,n+61);return i>1-(r.up??.3)?1:i<(r.down??.1)?-1:0}var Ke={dz:0,nx:0,ny:0,emis:-1},da=3,ao=(t,e,n,r)=>n/t.du<da||r/t.dv<da||(e.detail??1)<.34,Ti=(t,e,n)=>t.du>e||t.dv>n,La=(t,e,n,r)=>n>1&&t+(e-Math.floor(e))+n>=r+1;function Si(t,e,n,r,a,o,s){let i=1;for(;n*i<2*da*r&&i<1024;)i*=2;let l=n*i,c=(Math.floor(t/l)+.5)*l;return s?br(e,c,a,o,.4,l):br(c,e,a,o,2.5,l)}var qn=Object.freeze({courses:Object.freeze([18,8]),boards:Object.freeze([34,5]),panels:Object.freeze([24,16]),tiles:Object.freeze([12,12]),scales:Object.freeze([10,8]),weave:Object.freeze([6,6]),clumps:Object.freeze([11,8]),streaks:Object.freeze([70,5]),cells:Object.freeze([17,28]),grain:Object.freeze([38,10])});function gr(t,e,n){if(typeof t=="number"){let r=Math.max(2,t),a=r/Math.min(e,n);return[Math.max(2,Math.round(e*a)),Math.max(2,Math.round(n*a))]}return t&&t.length>=2?[Math.max(2,t[0]),Math.max(2,t[1])]:[e,n]}var Ei={up:.3,down:.1,freq:.022,aspect:2.5},zi={cell:8,aspect:1.4,gap:.14,lightY:-1},Gs={fx:.014,fy:.2,amount:.3},$s={size:[17,28],shear:.35},Ws={big:1,bigFreq:.016,mid:1,cell:7,small:.035,course:10,run:38,align:"rows",grain:1},gp={big:1,bigFreq:.016,mid:0,small:0,course:10,run:38,align:"rows",grain:1};function Ro(t,e={}){let n=Me(e.unit),r=e.seed??0,a=e.step??-1,o=e.relief??2,s=Math.max(1,e.joint??1),i=e.along==="v";switch(t){case"none":return bp;case"courses":{let[l,c]=gr(e.cell,n.px(qn.courses[0]),n.px(qn.courses[1])),f=Math.round(c),u={courses:f>=6?[f,f-1,f+1]:[f],joint:l,jitter:(e.jitter??.28)*l,tall:f>=4?e.tall??.2:0,mortar:s,seed:r},h=I0(u),m=[],d=g=>m[g]||(m[g]=I0({...u,joint:l*g,jitter:u.jitter*g,tall:0}));return(g,y)=>{let M=l/g.du,E=c/g.dv,x=E>da?E:da;if(M<x&&E>=da&&(y.detail??1)>=.34){let w=2;for(;w<8&&M*w<x;)w*=2;let T=d(M*w<x?1024:w).at(Math.floor(g.u),Math.floor(g.v));return M*w<x?T.ly<s||La(T.ly,g.v,g.dv,T.h)?(Ke.dz=o,a):Si(g.u,T.cy,l,g.du,r,y):T.joint||La(T.lx,g.u,g.du,T.w)||La(T.ly,g.v,g.dv,T.h)?(Ke.dz=o,a):br(T.cx,T.cy,r,y,2.5,l*w)}let p=h.at(Math.floor(g.u),Math.floor(g.v)),b=br(p.cx,p.cy,r,y,2.5,l);return ao(g,y,l,c)?Ti(g,l,c)?0:b:p.joint||La(p.lx,g.u,g.du,p.w)||La(p.ly,g.v,g.dv,p.h)?(Ke.dz=o,a):b}}case"boards":{let[l,c]=gr(e.cell,n.px(qn.boards[0]),n.px(qn.boards[1])),f=Th({width:Math.round(c),length:l,jitter:e.jitter??.45,gap:s,nails:!!e.nails,seed:r});return(u,h)=>{let m=i?u.v:u.u,d=i?u.u:u.v,g=i?u.dv:u.du,y=i?u.du:u.dv,M=f.at(Math.floor(m),Math.floor(d)),E=br(i?M.cy:M.cx,i?M.cx:M.cy,r,h,i?.4:2.5,l);return l/g<da&&c/y>=da&&(h.detail??1)>=.34?s>0&&M.ly<s||La(M.ly,d,y,M.h)?(Ke.dz=o,a):Si(m,M.cy,l,g,r,h,i):l/g<da||c/y<da||(h.detail??1)<.34?g>l||y>c?0:E:M.joint||La(M.lx,m,g,M.w)||La(M.ly,d,y,M.h)?(Ke.dz=o,a):M.nail?-1:E}}case"tiles":case"panels":{let[l,c]=gr(e.cell,n.px(qn[t][0]),n.px(qn[t][1])),f=e.stagger??(t==="tiles"?.5:0),u=Sh({w:Math.round(l),h:Math.round(c),offset:f,jitter:e.jitter??0,seam:s,bevel:e.bevel??0,seed:r});return(h,m)=>{let d=u.at(Math.floor(h.u),Math.floor(h.v)),g=br(d.cx,d.cy,r,m,1.6,l);if((m.detail??1)>=.34){let y=l/h.du<da,M=c/h.dv<da;if(y&&!M)return d.ly<s||La(d.ly,h.v,h.dv,d.h)?(Ke.dz=o,a):Si(h.u,d.cy,l,h.du,r,m);if(M&&!y&&f===0&&!(e.jitter>0))return d.lx<s||La(d.lx,h.u,h.du,d.w)?(Ke.dz=o,a):Si(h.v,d.cx,c,h.dv,r,m,!0)}return ao(h,m,l,c)?Ti(h,l,c)?0:g:d.joint||La(d.lx,h.u,h.du,d.w)||La(d.ly,h.v,h.dv,d.h)?(Ke.dz=o,a):g+d.edge}}case"scales":{let[l,c]=gr(e.cell,n.px(qn.scales[0]),n.px(qn.scales[1]));return(f,u)=>{let h=Math.floor(f.v/c),m=h&1?l/2:0,d=Math.floor((f.u-m)/l),g=br((d+.5)*l+m,(h+.5)*c,r,u,1.6,l);if(l/f.du<da&&c/f.dv>=da&&(u.detail??1)>=.34)return f.v-h*c>=c-f.dv?(Ke.dz=o,a):Si(f.u,(h+.5)*c,l,f.du,r,u);if(ao(f,u,l,c))return Ti(f,l,c)?0:g;let y=(f.u-m-d*l-l/2)/(l/2),M=(f.v-h*c)/c;if(y*y+M*M>1)return Ke.dz=o,a;let E=M+f.dv/c,x=Math.abs(y)+f.du/(l/2);if(y*y+E*E>1||x*x+M*M>1)return Ke.dz=-1,g;Ke.nx=y>.5?.3:y<-.5?-.3:0,Ke.ny=M<.3?-.25:0;let p=de(d,h,r+571),b=u.vary??.3;return g+(p<b*.5?-1:p>1-b*.4?1:0)}}case"weave":{let[l,c]=gr(e.cell,n.px(qn.weave[0]),n.px(qn.weave[1]));return(f,u)=>{let h=Math.floor(f.u/l),m=Math.floor(f.v/c),d=br((h+.5)*l,(m+.5)*c,r,u,1,l*3);if(ao(f,u,l,c))return Ti(f,l,c)?0:d;let g=f.u-h*l,y=f.v-m*c;return(h+m&1)===0?y<f.dv*s||y>=c-f.dv*.999?a:(Ke.ny=y<c/2?-.3:.3,Ke.dz=-1,d):g<f.du*s||g>=l-f.du*.999?(Ke.dz=o,a):(Ke.nx=g<l/2?-.3:.3,Ke.dz=1,d-(g<f.du*(s+1)||g>=l-f.du*2?1:0))}}case"clumps":{let[l,c]=gr(e.cell,n.px(qn.clumps[0]),n.px(qn.clumps[1])),f=e.gap??.14,u=e.lightV??-1;return(h,m)=>{if(ao(h,m,l,c))return br(h.u,h.v,r,m,1.4,l*2);zi.cell=c,zi.aspect=l/c,zi.gap=f,zi.lightY=u;let d=Hs(h.u,h.v,r+573,zi);return d<0&&(Ke.dz=Math.min(o,1)),d}}case"streaks":{let[l,c]=gr(e.cell,n.px(qn.streaks[0]),n.px(qn.streaks[1])),f=e.amount??.3;return(u,h)=>{let m=i?u.v:u.u,d=i?u.u:u.v,g=i?u.du:u.dv;return c/g<2||(h.detail??1)<.34?0:(Gs.fx=1/l,Gs.fy=1/c,Gs.amount=f,Fh(m,d,r+575,Gs)?a:0)}}case"cells":{let[l,c]=gr(e.cell,n.px(qn.cells[0]),n.px(qn.cells[1])),f=e.cracks??.35,u=e.shear??.35;return(h,m)=>{$s.size[0]=l,$s.size[1]=c,$s.shear=u,Fi(h.u,h.v,r+577,$s);let d=m.vary??.3,g=(oa.id>>>4)%100/100,y=g<d*.6?-1:g>1-d*.5?1:0;return ao(h,m,l,c)?Ti(h,l,c)?0:y:oa.edge*Math.min(l,c)<Math.max(h.du,h.dv)*.9&&((oa.id^oa.nid)>>>3)%100<f*100?(Ke.dz=o,a):y}}case"grain":{let l=n.k,c=e.small??.035,f=e.align??"rows",[u,h]=gr(e.cell,n.px(qn.grain[0]),n.px(qn.grain[1])),m=Math.max(3,Math.round(h*.7));return(d,g)=>{let y=ao(d,g,m*2,m)?gp:Ws;return y.bigFreq=.016/l,y.course=h,y.run=u,y.align=f,y.big=(g.vary??.3)>0?1:0,y===Ws&&(Ws.cell=m,Ws.small=d.du>1.5||d.dv>1.5?0:c),Lh(Math.floor(d.u),Math.floor(d.v),r+579,y)}}case"marks":{let l=e.amount??.05;return(c,f)=>{if((f.detail??1)<.67)return 0;let u=Math.max(c.du,c.dv),h=u>1.5;if(h&&!(c.x===c.x&&c.y===c.y))return 0;let m=Math.floor(h?c.x:c.u),d=Math.floor(h?c.y:c.v);return de(m>>1,d,r+581)<(h?l/u:l)*(.4+1.6*nn(m*.045,d*.045,r+582))?a:0}}default:throw new Error(`patternOf: unknown kind '${t}' (courses, boards, panels, tiles, scales, weave, clumps, streaks, cells, grain, marks, none)`)}}var bp=()=>0;function br(t,e,n,r,a,o){let s=r.vary??.3;return s<=0?0:(Ei.up=s,Ei.down=s/3,Ei.aspect=a,Ei.freq=.4/Math.max(4,o),Eh(t,e,n+583,Ei))}function zh(t,e){let n=e.wear;if(!n)return 0;let r=Me(e.unit),a=typeof n=="number"?_p:n,o=typeof n=="number"?n:n.amount??.5;if(o<=0||(e.detail??1)<.67)return 0;let s=Math.max(3,a.run??r.px(5,3)),i=Math.max(s*2,a.cluster??r.px(26)),l=(e.seed??0)+587;if(i/Math.max(t.du,t.dv)<s)return 0;let c=nn(t.u/i,t.v/i,l);if(c<.56)return 0;let f=t.x,u=t.y;t.uy!==0&&(f=Math.floor(t.x*t.ux+t.y*t.uy),u=Math.floor(t.y*t.ux-t.x*t.uy));let h=u>>1,m=de(h>>1,3,l+1)*s,d=Math.floor(f+m),g=Math.floor(d/s),y=d-g*s;if(((h^g)&1)!==(de(g,h>>1,l+6)<.5?0:1)||de(g,h,l+2)>=o*Math.min(1,(c-.56)*5)*Math.min(1,t.k))return 0;let M=2+Math.floor(de(g,u,l+3)*(s-2)),E=Math.floor(de(g,u,l+4)*(s-M));return y<E||y>=E+M||(u&1)===1&&de(g,h,l+5)<.45?0:a.step??-1}var _p=Object.freeze({});fn();var Vs=6,ro={mat:0,ao:0};function Gn(t,e,n,r,a={}){let o=r,s=o.ramp,i=o.body??s.length>>1,l=o.pattern??null,c=o.emis??0,f=a.clip??null,u=a.part??0,h=!!o.wear,m=t.zb,d=t.occ,g=t.emis,y=t.nx,M=t.ny,E=t.ztest,x=t.matId,p=t.ao,b=a.z!==void 0&&a.z>=hr,w=a.z!==void 0?b?255:dn(a.z):t.zb,T=!!(o.light&&o.light.unlit),O=T&&a.shade?a.shade:null,v=0,Y=0,N=0;if(O){let _=O.light??vp,k=Math.hypot(_[0],_[1])||1;v=_[0]/k,Y=_[1]/k,N=O.steps??1}ro.mat=o.light??0,ro.ao=0,t.brush(ro),t.occ=(o.occ??0)&255,a.ztest!==void 0&&(t.ztest=a.ztest);let R=Rh,j=e.w,L=e.m,V=t.rejected,q=a.origin?Math.round(a.origin[0]):0,U=a.origin?Math.round(a.origin[1]):0;va.x=q,va.y=U;let H=0;for(let _=0;_<e.h;_++){let k=e.y+_;if(!(k<0||k>=t.h))for(let S=0;S<j;S++){let I=L[_*j+S];if(!I||u&&I!==u)continue;let W=e.x+S;if(W<0||W>=t.w||f&&!vh(f,W,k)||!n.at(W,k,R))continue;R.x=W-q,R.y=k-U,Ke.dz=0,Ke.nx=0,Ke.ny=0,Ke.emis=-1;let $=i+(l?l(R,o):0);h&&($+=zh(R,o));let B=R.nx,Z=R.ny;if(Ke.nx!==0||Ke.ny!==0){B+=Ke.nx*R.ux+Ke.ny*R.vx,Z+=Ke.nx*R.uy+Ke.ny*R.vy;let D=Math.hypot(B,Z);D>1&&(B/=D,Z/=D)}O&&($+=Math.round((B*v+Z*Y)*N*1.4));let A=R.dz+Ke.dz;A=A<-Vs?-Vs:A>Vs?Vs:A;let F=b?255:w+A;t.zb=F<1?1:F>254&&!b?254:F,t.emis=(Ke.emis>=0?Ke.emis:c)&255,t.nx=Math.round(B*127+128),t.ny=Math.round(Z*127+128),t.put(W,k,Ha(s,$)),H++}}return va.x=0,va.y=0,H-=t.rejected-V,ro.mat=x,ro.ao=p,t.brush(ro),ro.mat=0,t.zb=m,t.occ=d,t.emis=g,t.nx=y,t.ny=M,t.ztest=E,H}var vp=Object.freeze([-.5,-1]);var N0=6,ar=16,ig=new Int32Array(ar).fill(2147483647),sg=new Int32Array(ar),lg=new Int32Array(ar),cg=new Float32Array(ar),fg=new Uint8Array(ar),ug=new Float32Array(ar),hg=new Int8Array(ar),dg=new Float32Array(ar*N0),mg=new Float32Array(ar*N0),pg=new Float32Array(ar*N0);var O0=new Float32Array(0),Ih=new Float32Array(0),Oh=new Int16Array(0),Nh=new Int16Array(0),kp=Object.freeze([[.02,3.5],[.065,1.2]]);function Dh(t,e,n={}){let r=Me(n.unit??t).k,a=n.seed??0,o=Math.max(1,n.round??Math.max(1,Math.round(10*r))),s=n.bulge??o*.8,i=n.bumps??(r===1?kp:[[.02/r,3.5*r],[.065/r,1.2*r]]),l=n.grain??1,c=Math.max(3,n.facets??8),f=n.tilt??[.4,.75],u=n.strength??1,h=f.length,m=n.ox??0,d=n.oy??0,g=n.mat??0,y=n.zMin===void 0?1:Math.round(n.zMin*255),M=n.zMax===void 0?255:Math.round(n.zMax*255),E=Math.max(0,n.x0??0),x=Math.max(0,n.y0??0),p=Math.min(e.w-1,n.x1??e.w-1),b=Math.min(e.h-1,n.y1??e.h-1);if(p<E||b<x)return 0;let w=Math.max(0,E-1),T=Math.max(0,x-1),O=Math.min(e.w-1,p+1)-w+1,v=Math.min(e.h-1,b+1)-T+1,Y=O*v;O0.length<Y&&(O0=new Float32Array(Y+(Y>>2)),Ih=new Float32Array(Y+(Y>>2)),Oh=new Int16Array(Y+(Y>>2)),Nh=new Int16Array(Y+(Y>>2)));let N=O0,R=Oh,j=Nh,L=t.aux,V=t.w,q=t.h,U=(I,W)=>{let $=e.solid[W*e.w+I];if(!$||g&&$!==g)return!1;let B=I+m,Z=W+d;if(B<0||Z<0||B>=V||Z>=q)return!1;let A=L[(Z*V+B)*4];return A!==0&&A>=y&&A<=M};for(let I=0;I<v;I++)for(let W=0;W<O;W++){let $=w+W,B=T+I,Z=I*O+W;if(!U($,B)){N[Z]=0;continue}let A=e.dist[B*e.w+$]/o,F=A>=1?0:1-A,D=s*Math.sqrt(1-F*F);for(let K=0;K<i.length;K++){let rt=i[K][0];D+=i[K][1]*(nn($*rt/l,B*rt,a+701+K*37)-.5)*2}N[Z]=D}for(let I=0;I<(n.smooth??1);I++){let W=Ih;for(let $=0;$<v;$++)for(let B=0;B<O;B++){let Z=$*O+B;W[Z]=(N[B>0?Z-1:Z]+N[Z]+N[B<O-1?Z+1:Z])/3}for(let $=0;$<v;$++)for(let B=0;B<O;B++){let Z=$*O+B;N[Z]=(W[$>0?Z-O:Z]+W[Z]+W[$<v-1?Z+O:Z])/3}}let H=Math.PI*2,_=H/c;for(let I=0;I<v;I++)for(let W=0;W<O;W++){let $=I*O+W,B=w+W,Z=T+I;if(B<E||Z<x||B>p||Z>b||!U(B,Z)){R[$]=-1;continue}let A=W>0?N[$-1]:N[$],F=W<O-1?N[$+1]:N[$],D=I>0?N[$-O]:N[$],K=I<v-1?N[$+O]:N[$],rt=(F-A)*.5,Mt=(K-D)*.5,St=1/Math.sqrt(1+rt*rt+Mt*Mt),Nt=-rt*St,It=-Mt*St,At=Math.sqrt(Nt*Nt+It*It),tt=-1;for(let at=0;at<h;at++)At>=f[at]*(at===0?.5:.5+.5*f[at-1]/f[at])&&(tt=at);if(tt<0){R[$]=0;continue}let zt=Math.round(Math.atan2(It,Nt)/_);zt=(zt%c+c)%c,R[$]=1+tt*c+zt}let k=n.ledges;if(k){let I=Math.max(4,k.every??Math.round(14*r)),W=Math.max(1,k.lip??1),$=Math.max(0,k.shade??2),B=k.gaps??.35,Z=k.wobble??2,A=h-1,F=1+A*c+(Math.round(-Math.PI/2/_)%c+c)%c,D=1+A*c+(Math.round(Math.PI/2/_)%c+c)%c;for(let K=0;K<v;K++)for(let rt=0;rt<O;rt++){let Mt=K*O+rt;if(R[Mt]<0)continue;let St=w+rt,Nt=T+K,It=Nt*e.w+St;if(e.up[It]<=W+1||e.dn[It]<=$+1||e.lf[It]<=1||e.rt[It]<=1)continue;let At=Nt+(k.phase??0)+Math.round(Z*(nn(St*.045/(l*r),.5,a+801)-.5)*2),tt=Math.floor(At/I),zt=At-tt*I;zt>=W+$||nn(St*.03/(l*r),tt*1.7+.3,a+803)<B||(R[Mt]=zt<W?F:D)}}for(let I=0;I<2;I++){j.set(R.subarray(0,Y));for(let W=1;W<v-1;W++)for(let $=1;$<O-1;$++){let B=W*O+$,Z=j[B];if(Z<0)continue;let A=j[B-1],F=j[B+1],D=j[B-O],K=j[B+O];if(A===Z||F===Z||D===Z||K===Z)continue;let rt=-1;A>=0&&(A===F||A===D||A===K)?rt=A:F>=0&&(F===D||F===K)?rt=F:D>=0&&D===K?rt=D:rt=A>=0?A:F>=0?F:D>=0?D:K,rt>=0&&(R[B]=rt)}}let S=0;for(let I=0;I<v;I++)for(let W=0;W<O;W++){let $=R[I*O+W];if($<0)continue;let B=((T+I+d)*V+w+W+m)*4;if($===0){L[B+2]=128,L[B+3]=128,S++;continue}let Z=($-1)/c|0,A=($-1)%c,F=Math.min(1,f[Z]*u),D=A*_;L[B+2]=Math.round(128+127*F*Math.cos(D)),L[B+3]=Math.round(128+127*F*Math.sin(D)),S++}return S}var xg=Object.freeze([.4,.75]),yg=Object.freeze([.35,.75]);var Mg=Object.freeze([Object.freeze([.75,.15,-.55]),Object.freeze([.8,.4,-.1,-.6]),Object.freeze([.8,.5,.2,-.25,-.65]),Object.freeze([.82,.58,.32,.08,-.3,-.68])]),wg=Object.freeze([Object.freeze([.3,.72]),Object.freeze([.2,.47,.76]),Object.freeze([.14,.34,.57,.8]),Object.freeze([.11,.27,.45,.64,.83])]);var gg=Object.freeze([-.5,-1]);var Rh={u:0,v:0,du:1,dv:1,nx:0,ny:0,dz:0,k:1,ux:1,uy:0,vx:0,vy:1,x:0,y:0},va={x:0,y:0},Ch=Math.PI/180,D0=8,Ig=Object.freeze([-.5,-1]);function Uh(t){t.ux=1,t.uy=0,t.vx=0,t.vy=1,t.k=1,t.dz=0}function Ra(t={}){let e=t.origin?t.origin[0]:0,n=t.origin?t.origin[1]:0,r=!t.origin;return{kind:"flat",free:r,at(a,o,s){return s.u=a-e,s.v=o-n,r&&(s.u-=va.x,s.v-=va.y),s.du=1,s.dv=1,s.nx=0,s.ny=0,Uh(s),!0},to(a,o,s){return s[0]=e+a+(r?va.x:0),s[1]=n+o+(r?va.y:0),s[2]=1,!0}}}function Li(t={}){let e=Me(t.unit),n=t.origin?t.origin[0]:0,r=t.origin?t.origin[1]:0,a=t.horizon===void 0?null:t.horizon,o=t.vanish===void 0?null:t.vanish,s=a===null&&o!==null&&typeof o!="number",i=t.pitch??0;a!==null&&i===0&&(i=r>a?60:-60);let l=B=>Math.max(-83,Math.min(83,B))*Ch,c=l(i),f=l(t.yaw??0),u=(t.roll??0)*Ch,h=Math.cos(c),m=Math.sin(c),d=Math.cos(f),g=Math.sin(f),y=Math.cos(u),M=Math.sin(u),E=(t.tilt??.6)/Math.SQRT1_2,x=-g*E,p=-d*m*E;{let B=Math.hypot(x,p);B>1&&(x/=B,p/=B)}let b=t.depth??0,w=Math.max(1,t.span??e.px(64));if(a!==null||s){let B=s?o[0]:typeof o=="number"?o:n,Z=s?o[1]:a,A=s?n-B:r-Z;if(!A)throw new Error("formPlane: the origin lies on the horizon (or the vanishing point): no size there");let F=!s&&g!==0,D=F?d:1,K=F?g:0,rt=1/(s?d:h),Mt=F?1:1/(s?h:d);F&&(x=0);let St=M!==0,Nt=!F&&!St,It=x*y-p*M,At=x*M+p*y,tt=D0*4;return{kind:"plane",at(zt,at,dt){let vt=zt+.5,kt=at+.5;if(St){let wt=vt-n,jt=kt-r;vt=n+wt*y+jt*M,kt=r-wt*M+jt*y}let $t=s?vt-B:kt-Z,xt=$t/A;if(!(xt>.02))return!1;let Gt=A*rt*(1-1/xt),Q=s?(kt-Z)/xt-(r-Z):(vt-B)/xt-(n-B),lt=rt/(xt*xt),ht=Mt/xt;if(s)dt.u=Gt,dt.v=Q*Mt,dt.du=Math.min(tt,lt),dt.dv=Math.min(tt,ht);else if(!F)dt.v=Gt,dt.u=Q*Mt,dt.dv=Math.min(tt,lt),dt.du=Math.min(tt,ht);else{dt.u=Q*D-Gt*K,dt.v=Q*K+Gt*D;let wt=Math.abs(D),jt=Math.abs(K);dt.du=Math.min(tt,wt*ht+jt*lt),dt.dv=Math.min(tt,jt*ht+wt*lt)}if(dt.k=xt,dt.dz=b?Math.round(Math.max(-1,Math.min(1,1-xt))*b):0,Nt)return dt.nx=x,dt.ny=p,dt.ux=1,dt.uy=0,dt.vx=0,dt.vy=1,!0;let ct=1,ot=0,ft=0,mt=1;if(F){let wt=(Q+(n-B))*xt*xt/(A*rt),jt=xt*xt/rt,nt=xt;ct=D*nt-K*wt,ot=0-K*jt,ft=K*nt+D*wt,mt=D*jt;let Ct=Math.hypot(ct,ot)||1,C=Math.hypot(ft,mt)||1;ct/=Ct,ot/=Ct,ft/=C,mt/=C}return dt.ux=ct*y-ot*M,dt.uy=ct*M+ot*y,dt.vx=ft*y-mt*M,dt.vy=ft*M+mt*y,dt.nx=It||0,dt.ny=At||0,!0},to(zt,at,dt){let vt=F?zt*D+at*K:s?at:zt,kt=F?at*D-zt*K:s?zt:at,$t=vt/Mt,xt=1-kt/(A*rt);if(!(xt>0))return!1;let Gt=1/xt,Q,lt;if(s?(Q=B+A*Gt,lt=Z+($t+(r-Z))*Gt):(lt=Z+A*Gt,Q=B+($t+(n-B))*Gt),St){let ht=Q-n,ct=lt-r;Q=n+ht*y-ct*M,lt=r+ht*M+ct*y}return dt[0]=Q,dt[1]=lt,dt[2]=Gt,Gt>.02}}}let T=d,O=-g*m,v=0,Y=h,N=t.axes??null,R=N?N[0]:T*y-O*M,j=N?N[1]:T*M+O*y,L=N?N[2]:v*y-Y*M,V=N?N[3]:v*M+Y*y,q=R*V-j*L||1e-6,U=Math.hypot(R,j)||1e-6,H=Math.hypot(L,V)||1e-6,_=Math.min(D0,1/U),k=Math.min(D0,1/H),S=t.normal?t.normal[0]:x*y-p*M,I=t.normal?t.normal[1]:x*M+p*y,W=-g*h,$=-m;return{kind:"plane",at(B,Z,A){let F=B+.5-n,D=Z+.5-r;return A.u=(F*V-D*L)/q,A.v=(D*R-F*j)/q,A.du=_,A.dv=k,A.nx=S||0,A.ny=I||0,A.ux=R/U,A.uy=j/U,A.vx=L/H,A.vy=V/H,A.k=1,A.dz=b?Math.round(Math.max(-1,Math.min(1,(A.u*W+A.v*$)/w))*b):0,!0},to(B,Z,A){return A[0]=n+B*R+Z*L,A[1]=r+B*j+Z*V,A[2]=1,!0}}}var Og=Object.freeze([.3,.72]),Ng=Object.freeze([.2,.47,.76]),Dg=Object.freeze([.14,.34,.57,.8]),Cg=Object.freeze([.11,.27,.45,.64,.83]),C0=[];function Tp(t,e,n,r,a,o,s){let i=0,l=0;for(let h=0;h<o;h++)!n[h]||r[h]<s||(i++,(a[h*2]!==0||a[h*2+1]!==0)&&l++);if(i<256||l*10>=i)return;let c=JSON.stringify(t);if(C0.indexOf(c)>=0||C0.length>=8)return;C0.push(c);let f=.5*(e&&e.length?e[0]:.4),u=t.reduce((h,m)=>Math.max(h,m[0]*m[1]),0);typeof console<"u"&&console.warn(`[formRelief] bumps ${c} turn ${Math.round(100*l/i)} % of the face (${i} px more than round ${s} px from the outline): they are under the facet cut-off (a px turns where the height changes by ${Math.round(f*100)/100} px per px; the steepest of these has height \xD7 frequency ${Math.round(u*1e3)/1e3}), so the face stays flat and takes one tone. Raise a bump's height \xD7 frequency to about 0.2 (at 640 \xD7 360 [[0.05, 4], [0.14, 1.4]] turns over half the face), add \`ledges\`, or lower tilt[0].`)}function Io(t){let e=Me(t.unit),n=e.k,r=t.shape??null,a=t.surface??(r?Ah(r):null);if(!a)throw new Error("formRelief: needs a shape or a surface");let o=r?r.x:t.x??0,s=r?r.y:t.y??0,i=a.w,l=a.h,c=Math.max(1,t.round??e.px(10)),f=t.depth??3,u=t.bumps??[[.02/n,3.5*n],[.065/n,1.2*n]],h=new wr(i,l);for(let g=0;g<i*l;g++)a.solid[g]&&(h.aux[g*4]=128);Dh(h,a,{seed:t.seed??0,round:c,bulge:t.bulge,bumps:u,facets:t.facets,tilt:t.tilt,grain:t.grain,ledges:t.ledges});let m=new Int8Array(i*l*2),d=a.dist;for(let g=0;g<i*l;g++)m[g*2]=h.aux[g*4+2]-128,m[g*2+1]=h.aux[g*4+3]-128;return t.bumps&&!t.ledges&&Tp(t.bumps,t.tilt,a.solid,d,m,i*l,c),{kind:"relief",free:!0,at(g,y,M){let E=g-o,x=y-s;if(E<0||x<0||E>=i||x>=l)return!1;let p=x*i+E;return a.solid[p]?(M.u=g-va.x,M.v=y-va.y,M.du=1,M.dv=1,M.nx=m[p*2]/127,M.ny=m[p*2+1]/127,Uh(M),M.dz=-Math.round(Math.min(1,d[p]/c)*f),!0):!1},to(g,y,M){return M[0]=g+va.x,M[1]=y+va.y,M[2]=1,!0}}}var Pg=Object.freeze([.4,.75]);var Ug=Object.freeze([-.55,-.6,0,-.8,.55,-.6,-.8,-.15,.8,-.15,0,0,-.45,-.2,.2,.4]);var oa={id:0,edge:0,cx:0,cy:0,nid:0},Ep=Object.freeze([17,28]),zp=Object.freeze({});function Fi(t,e,n,r=zp){let a=r.size??Ep,o=r.size?1:Ve(),s=Math.max(3,a[0]*o),i=Math.max(3,a[1]*o),l=r.shear??.35,c=r.jitter??.8,f=t/s,u=e/i,h=Math.floor(f),m=Math.floor(u),d=1/0,g=1/0,y=0,M=0,E=0,x=0,p=0,b=0;for(let w=m-1;w<=m+1;w++)for(let T=h-2;T<=h+2;T++){let O=T+.5+(de(T,w,n+71)-.5)*c,v=w+.5+(de(T,w,n+72)-.5)*c,Y=u-v,N=f-O+l*Y,R=Math.abs(N)+Math.abs(Y)*.85+Math.abs(N-Y)*.3;R<d?(g=d,E=y,x=M,d=R,y=T,M=w,p=O,b=v):R<g&&(g=R,E=T,x=w)}return oa.id=de(y,M,n+73)*2147483647|0,oa.nid=de(E,x,n+73)*2147483647|0,oa.edge=Math.min(1,(g-d)*2),oa.cx=p*s,oa.cy=b*i,oa}var Yg=Object.freeze([-.55,-.6,0,-.8,.55,-.6,-.8,-.15,.8,-.15,0,0,-.45,-.2,.2,.4]);fe();var Ks=t=>t.unit===void 0||t.unit===null?Ve():typeof t.unit=="number"&&t.unit>0?t.unit:Me(t.unit).k;function jh(t,e,n,r={}){let a=r.quiet??.62,o=r.fx===void 0||r.fy===void 0?Ks(r):1,s=nn(t*(r.fx??.028/o),e*(r.fy??.045/o),n+977);return s<=a?0:Math.min(1,(s-a)/Math.max(.05,(1-a)*.5))}var Ri=jc();function Hs(t,e,n,r={}){let a=r.cell??Math.max(3,8*Ks(r)),o=r.aspect??1.4;Xc(Ri,t/(a*o),e/a,n);let s=r.gap??.14,i=r.lightY??-1;if(Ri.f2-Ri.f1<s)return-1;let l=-Ri.dy*i,c=Ri.id;return c>1-(r.paleShare??.3)?l>-.02?1:0:c<(r.darkShare??.22)?l>.14?0:-1:l>.2?1:l<-.24?-1:0}var tb=Object.freeze([4,10,19]);function Fh(t,e,n,r={}){let a=r.fx===void 0||r.fy===void 0?Ks(r):1;return nn(t*(r.fx??.014/a),e*(r.fy??Math.min(.5,.2/a)),n+313)>1-(r.amount??.3)}var Bh=Object.freeze({}),B0={quiet:.62,unit:1},Ys={cell:7,aspect:1.4,gap:.08};function Lh(t,e,n,r=Bh){let a=r.grain??1,o=t/a,s=Ks(r),i=0,l=r.big??1;if(l){let f=r.bigFreq??.016/s,u=r.align??"rows",h=r.block,m=o,d=e,g=f,y=f;if(h)m=h.cx/a,d=h.cy,g=f*.7,y=f*1.6;else if(u==="facets")Fi(t,e,n+1310,r.facet??Bh),m=oa.cx/a,d=oa.cy,g=f*1.3,y=f*1.3;else if(u!=="none"){let E=u==="cols",x=Math.max(2,r.course??Math.round(10*s)),p=Math.max(4,r.run??Math.round(38*s)),b=E?e:o,T=Math.floor((E?o:e)/x),O=de(T,7,n+1309)*p,Y=(Math.floor((b+O)/p)+.5)*p-O,N=(T+.5)*x;E?(m=N,d=Y,g=f*1.6,y=f*.7):(m=Y,d=N,g=f*.7,y=f*1.6)}let M=nn(m*g,d*y,n+1301)*.75+nn(m*g*2.7,d*y*2.7,n+1302)*.25;i+=M>.63?l:M<.33?-l:0}(r.mid??1)&&(B0.quiet=r.quiet??.7,B0.unit=s,jh(o,e,n+1303,B0)>.5&&(Ys.cell=r.cell??Math.max(3,Math.round(7*s)),Ys.aspect=(r.aspect??2.1)*a,Ys.gap=r.gap??.08,i+=Hs(t,e,n+1304,Ys)));let c=r.small??.035;return c>0&&(de(t>>1,e>>1,n+1305)<.3?de(t>>1,e>>1,n+1307):de(t>>1,e,n+1308))<c*(.4+1.6*nn(o*.045/s,e*.045/s,n+1306))&&(i-=1),i}fe();var ib=new Float32Array(3);fe();var fb=new Float64Array(256);var ub=new Uint16Array(0),hb=new Uint16Array(0),db=new Int32Array(0),mb=new Float32Array(0);fe();var Lp=Object.freeze([0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5]),kb=(()=>{let t=[0,2,3,1],e=new Float32Array(64);for(let n=0;n<8;n++)for(let r=0;r<8;r++)e[n*8+r]=(4*Lp[(n&3)*4+(r&3)]+t[(n>>2)*2+(r>>2)]+.5)/64;return e})();qa();fn();fe();qa();var Cb=Object.freeze({wide:[.84,1.2],tall:[.84,1.2],lean:[-1,1],sag:[0,1],wear:[0,1],tone:[-1,1,"int"]});var Pb=Object.freeze({wide:1,tall:1,lean:0,sag:0,wear:.5,tone:0});fe();qa();var e_=Object.freeze([.5,1]),n_=Object.freeze([.6,-.3]);fe();Kn();fe();fe();fe();ur();var L_=Uint8Array.of(0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5);fe();var j_=Object.freeze([0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5]);fe();var W_=Object.freeze({unlit:!0});fe();var i5=Object.freeze([.45,.8]);var f5=Object.freeze({NONE:0,BACK:1,FLOOR:2,CEIL:3,LEFT:4,RIGHT:5});fe();var k5=Object.freeze([0,0]),A5=Object.freeze([.35,.75]),T5=Object.freeze([.06,.11]),S5=Object.freeze([Object.freeze([.75,.1,-.6]),Object.freeze([.8,.4,-.1,-.6]),Object.freeze([.8,.5,.15,-.4,-.7]),Object.freeze([.82,.58,.3,.05,-.4,-.7])]);fe();var V5=Object.freeze([.4,.75]),Y5=Object.freeze([.35,.75]);var K5=Object.freeze([Object.freeze([.75,.25,-.55]),Object.freeze([.78,.42,.14,-.55]),Object.freeze([.8,.52,.26,-.22,-.62]),Object.freeze([.82,.58,.34,.12,-.28,-.66])]);var Z5=Object.freeze([Object.freeze([.75,0,-.6]),Object.freeze([.8,.4,0,-.62]),Object.freeze([.8,.46,0,-.44,-.72]),Object.freeze([.82,.56,.28,0,-.44,-.72])]);fe();var ev=Object.freeze({unlit:!0});fe();var ov=Int8Array.of(1,-1,0,0,1,1,-1,-1),iv=Int8Array.of(0,0,1,-1,1,-1,1,-1);var{EMPTY:Xv,SOLID:qv,ONEWAY:Gv,LADDER:$v,SLOPE_R:Wv,SLOPE_L:Hv,HAZARD:Vv,WATER:Yv,WATER_SURFACE:Kv,CRUMBLE:Zv,BREAKABLE:Qv}=Ue;fe();var Up=Object.freeze({BODY_W:8,BODY_H:16,END_MARGIN:4,RUN_MAX:120,RUN_ACCEL:1200,RUN_DECEL:1400,RUN_TURN:1800,RUN_REDUCE:400,AIR_MULT:.65,GRAVITY:900,HALF_GRAV_THRESHOLD:40,MAX_FALL:300,FAST_FALL_MAX:400,JUMP_SPEED:285,JUMP_CUT_MULT:.45,COYOTE_TIME:.1,INPUT_BUFFER:.1,CORNER_CORRECTION:4,LEDGE_POP:4,ONEWAY_DROP_TIME:.15,LADDER_UP:60,LADDER_DOWN:90,LADDER_SNAP:120,HARD_LANDING_PX:48,STEP_UP:1,SLIDE_ANGLE:0,SLIDE_ACCEL:700,SLIDE_MAX:240,WALL_SLIDE_MAX:0,WALL_JUMP_X:0,WALL_JUMP_Y:270,WALL_JUMP_LOCK:.14,WALL_REACH:2,WALL_COYOTE:.08,SWIM:0,SWIM_DEPTH:8,SWIM_FLOAT:.75,SWIM_RUN_MAX:60,SWIM_DRAG:.5,SWIM_ACCEL:500,SWIM_RISE:50,SWIM_SINK:70,SWIM_STROKE:120,SWIM_JUMP:240}),f3=Object.freeze(["BODY_W","BODY_H","END_MARGIN","RUN_MAX","RUN_ACCEL","RUN_DECEL","RUN_TURN","RUN_REDUCE","GRAVITY","HALF_GRAV_THRESHOLD","MAX_FALL","FAST_FALL_MAX","JUMP_SPEED","CORNER_CORRECTION","LEDGE_POP","LADDER_UP","LADDER_DOWN","LADDER_SNAP","HARD_LANDING_PX","SLIDE_ACCEL","SLIDE_MAX","WALL_SLIDE_MAX","WALL_JUMP_X","WALL_JUMP_Y","WALL_REACH","SWIM_DEPTH","SWIM_RUN_MAX","SWIM_ACCEL","SWIM_RISE","SWIM_SINK","SWIM_STROKE","SWIM_JUMP"]);fe();fe();var L3=Math.PI/180,R3=Object.freeze({}),j0=6,Bp=256,I3=new Float32Array(Bp*j0);var O3=new Float32Array(1);fe();fn();Kn();fe();var B3=Math.PI*2;var j3=new Float32Array(2),X3=Object.freeze(["wind","wave","ripple","noise","pulse","disturb"]);var Q3=Math.PI*2,J3=new Float32Array(2);var tk=aa({});fe();var hk=Object.freeze({blend:"alpha",lit:!1,gain:1,z:0,air:!1,on:null,absorb:1});fe();Kn();fn();fe();var bk=Math.PI*2;Kn();fn();fe();fe();ko();var vk=Math.PI*2,kk=Object.freeze({squash:Object.freeze({f:7,z:.35}),lean:Object.freeze({f:5,z:.9}),look:Object.freeze({f:4,z:.8}),tip:Object.freeze({f:3,z:.3}),cloth:Object.freeze({f:4.5,z:.45}),pose:Object.freeze({f:6,z:1}),snap:Object.freeze({f:14,z:1}),whip:Object.freeze({f:11,z:.55}),drift:Object.freeze({f:1.2,z:1}),aim:Object.freeze({f:6,z:.5}),heavy:Object.freeze({f:2.5,z:.7})}),Ak=new Float64Array(2);var Ii=()=>new Float64Array([1,0,0,0,-1,0]);function Zs(t,e){let n=(e.sx??1)*(e.turn??1),r=e.sy??1,a=e.shear??0,o=e.rot??0,s=Math.cos(o),i=Math.sin(o),l=n,c=n*a,f=0,u=-r;return t[0]=s*l-i*f,t[1]=s*c-i*u,t[2]=e.px,t[3]=i*l+s*f,t[4]=i*c+s*u,t[5]=e.py,t}function Aa(t,e,n,r){return r[0]=t[0]*e+t[1]*n+t[2],r[1]=t[3]*e+t[4]*n+t[5],r}function Qs(t,e){let n=t[0]*t[4]-t[1]*t[3];if(Math.abs(n)<1e-9)return!1;let r=1/n;return e[0]=t[4]*r,e[1]=-t[1]*r,e[3]=-t[3]*r,e[4]=t[0]*r,e[2]=-(e[0]*t[2]+e[1]*t[5]),e[5]=-(e[3]*t[2]+e[4]*t[5]),!0}function Yh(t,e,n={}){let r=t*e,a=n.maxRects??256,o=new Uint8Array(r),s=new Uint8Array(r),i=new Int32Array([t,e,-1,-1]),l=new Float64Array(32),c={rx:new Int16Array(a),ry:new Int16Array(a),rw:new Int16Array(a),rh:new Int16Array(a),key:new Uint8Array(a),n:0,nSil:0,dropped:0},f=64,u=new Int16Array(f),h=new Int16Array(f),m=new Int16Array(f),d=new Int16Array(f),g=new Int16Array(f),y=new Uint8Array(f),M=n.ox??t>>1,E=n.oy??e-2;function x(T,O,v){T<1||O<1||T>=t-1||O>=e-1||(o[O*t+T]=v,T<i[0]&&(i[0]=T),T>i[2]&&(i[2]=T),O<i[1]&&(i[1]=O),O>i[3]&&(i[3]=O))}function p(T,O,v,Y,N){let R=c.n;if(R>=a){c.dropped++;return}c.rx[R]=T-M,c.ry[R]=O-E,c.rw[R]=v,c.rh[R]=Y,c.key[R]=N,c.n=R+1}function b(T,O,v,Y){let N=0,R=i[0],j=i[2];for(let L=i[1];L<=i[3]+1;L++){let V=0;if(L<=i[3]){let U=L*t,H=R;for(;H<=j;){let _=T[U+H];if(_<O||_>v){H++;continue}let k=H;for(H++;H<=j;){let S=T[U+H];if(S<O||S>v)break;H++}V<f&&(d[V]=k,g[V]=H,y[V]=0,V++)}}let q=0;for(let U=0;U<N;U++){let H=!1;for(let _=0;_<V;_++)if(!y[_]&&d[_]===u[U]&&g[_]===h[U]){y[_]=1,H=!0;break}H?(u[q]=u[U],h[q]=h[U],m[q]=m[U],q++):p(u[U],m[U],h[U]-u[U],L-m[U],Y)}N=q;for(let U=0;U<V;U++)!y[U]&&N<f&&(u[N]=d[U],h[N]=g[U],m[N]=L,N++)}}let w={w:t,h:e,ox:M,oy:E,part:o,tone:s,bb:i,list:c,reduced:!1,clear(){if(i[2]>=i[0])for(let T=i[1];T<=i[3];T++){let O=T*t;o.fill(0,O+i[0],O+i[2]+1),s.fill(0,O+i[0],O+i[2]+1)}i[0]=t,i[1]=e,i[2]=-1,i[3]=-1,c.n=0,c.nSil=0,c.dropped=0},put:x,capsule(T,O,v,Y,N,R,j){let L=N>R?N:R,V=Math.floor((T<v?T:v)-L),q=Math.ceil((T>v?T:v)+L),U=Math.floor((O<Y?O:Y)-L),H=Math.ceil((O>Y?O:Y)+L),_=v-T,k=Y-O,S=_*_+k*k;for(let I=U;I<=H;I++)for(let W=V;W<=q;W++){let $=W+.5-T,B=I+.5-O,Z=S>1e-6?($*_+B*k)/S:0;Z=Z<0?0:Z>1?1:Z;let A=$-_*Z,F=B-k*Z,D=N+(R-N)*Z;A*A+F*F<=D*D&&x(W,I,j)}},polyFill(T,O,v,Y){let N=1/0,R=-1/0;for(let V=0;V<v;V++)O[V]<N&&(N=O[V]),O[V]>R&&(R=O[V]);let j=Math.ceil(N-.5),L=Math.ceil(R-.5)-1;j<1&&(j=1),L>e-2&&(L=e-2);for(let V=j;V<=L;V++){let q=V+.5,U=0;for(let H=0,_=v-1;H<v;_=H++){let k=O[_],S=O[H];k<=q!=S<=q&&U<32&&(l[U++]=T[_]+(q-k)*(T[H]-T[_])/(S-k))}for(let H=1;H<U;H++){let _=l[H],k=H-1;for(;k>=0&&l[k]>_;)l[k+1]=l[k],k--;l[k+1]=_}for(let H=0;H+1<U;H+=2){let _=Math.ceil(l[H]-.5),k=Math.ceil(l[H+1]-.5)-1;for(let S=_;S<=k;S++)x(S,V,Y)}}},line(T,O,v,Y,N,R=!0){let j=Math.floor(T),L=Math.floor(O),V=Math.floor(v),q=Math.floor(Y),U=Math.abs(V-j),H=-Math.abs(q-L),_=j<V?1:-1,k=L<q?1:-1,S=U+H;for(let I=0;I<t+e&&((!R||j>0&&L>0&&j<t-1&&L<e-1&&o[L*t+j]===0)&&x(j,L,N),!(j===V&&L===q));I++){let W=2*S;W>=H&&(S+=H,j+=_),W<=U&&(S+=U,L+=k)}},classify(T){if(i[2]<i[0])return;let O=T.limbMax??0,v=T.outline,Y=T.mid,N=T.rim??-1;for(let R=i[1];R<=i[3];R++){let j=R*t;for(let L=i[0];L<=i[2];L++){let V=j+L,q=o[V];if(q===0)continue;if(q<=O){s[V]=T.limbTone?T.limbTone(q):v;continue}if(o[V-1]<=O||o[V+1]<=O||o[V-t]<=O||o[V+t]<=O){s[V]=v;continue}let U=N>=0&&V-2*t>=0&&o[V-2*t]<=O,H=T.tone?T.tone(L,R,q,U):-1;H<0&&(H=U?N:Y),s[V]=H}}},emit(T,O){c.n=0,c.dropped=0,b(s,1,255,T),c.nSil=c.n;for(let v=0;v<O.length;v++)O[v]!==T&&b(s,O[v],O[v],O[v]);return c.n},emitBudget(T,O,v,Y,N=8){if(w.reduced){let R=w.emit(T,O);if(R<=Y-N)return w.reduced=!1,R}else{let R=w.emit(T,O);if(R<=Y)return R;w.reduced=!0}return w.emit(T,v)}};return w}function Kh(t,e,n,r,a,o=0,s=e.n){for(let i=o;i<s;i++)t.rect(n+e.rx[i],r+e.ry[i],e.rw[i],e.rh[i],a[e.key[i]])}Kn();fn();var $k=Object.freeze({steady:{base:1,breath:.006,breathS:5.2,share:0,wave:"none",hz:0,amp:0,reach:1,duty:1},flame:{base:1,breath:.006,breathS:5.2,share:.3,wave:"step",hz:6,amp:.1,reach:.45,duty:1},gutter:{base:.4,breath:0,breathS:5.2,share:.6,wave:"drop",hz:5,amp:.5,reach:.7,duty:.6},pulse:{base:.4,breath:0,breathS:5.2,share:.6,wave:"sine",hz:1/2.4,amp:0,reach:1,duty:1},neon:{base:.65,breath:0,breathS:5.2,share:.35,wave:"drop",hz:12,amp:.25,reach:1,duty:.94},strobe:{base:0,breath:0,breathS:5.2,share:1,wave:"square",hz:2,amp:0,reach:1,duty:.5}});var Wk=Object.freeze({intensity:.4,radius:.6,spill:.5,spillGain:.45,gi:.5,glass:.65,warm:.5,cap:.3}),Hk=Object.freeze({bracket:{w:5,h:7,arm:5,post:0},post:{w:5,h:7,arm:0,post:22},lantern:{w:6,h:8,arm:0,post:0}});var Vk=Math.PI*2;var lA=Math.PI*2;Kn();fn();fe();var pA=Math.PI*2,Fn=t=>new Int8Array(t),G0=[-2,-1,4,0,-2,0,4,0,2,-1,1,0,3,-1,1,2,-3,0,1,0],$0=[-1,-1,2,0,-1,0,2,0],Oi=[-1,-1,3,0,-2,0,5,0,-1,1,3,0,1,-1,1,2],xA={birds:{rest:Fn([1,-6,2,0,1,-5,2,0,3,-5,1,2,0,-4,3,0,-1,-3,4,0,-1,-3,2,1,-2,-2,3,0,0,-1,1,1]),alt:Fn([-1,-4,3,0,-2,-3,5,0,-1,-2,2,0,2,-2,1,0,3,-1,1,2,0,-1,1,1]),fly:[Fn([...G0,-1,-3,2,1,-1,-2,2,1]),Fn([...G0,-3,-1,5,1]),Fn([...G0,-1,1,2,1,-1,2,2,1])]},bats:{rest:Fn([0,0,1,1,-1,1,3,1,-1,2,3,0,-1,3,3,0,0,4,1,0,-1,5,1,0,1,5,1,0]),alt:Fn([0,0,1,1,-2,1,5,1,-1,2,3,0,-1,3,3,0,0,4,1,0,-1,5,1,0,1,5,1,0]),fly:[Fn([...$0,-3,-2,2,1,1,-2,2,1,-4,-3,2,1,2,-3,2,1]),Fn([...$0,-5,-1,4,1,1,-1,4,1]),Fn([...$0,-3,1,2,1,1,1,2,1,-4,2,2,1,2,2,2,1])]},fish:{rest:Fn([...Oi,-4,-1,1,1,-3,0,1,1,-4,1,1,1]),alt:Fn([...Oi,-3,0,2,1]),fly:[Fn([...Oi,-4,-1,1,1,-3,0,1,1]),Fn([...Oi,-4,0,2,1]),Fn([...Oi,-3,0,1,1,-4,1,1,1])]},insects:{rest:Fn([0,0,1,0]),alt:Fn([0,0,1,0,-1,-1,1,1,1,-1,1,1]),fly:[Fn([0,0,1,0,-1,-1,1,1,1,-1,1,1]),Fn([0,0,1,0,-1,0,1,1,1,0,1,1]),Fn([0,0,1,0,0,-1,1,1])]}};fe();var _A=Math.PI*2;var vA=Object.freeze({blend:"add",lit:!1,gain:1,z:0,air:!0,on:null,absorb:1}),kA=Object.freeze({blend:"alpha",lit:!1,gain:1,z:0,air:!1,on:null,absorb:1});Kn();fn();fe();qa();fn();fe();var FA=Math.PI*2;var LA=Math.PI/180,RA=new Float32Array(2),IA={n:0,m:new Uint8Array(0),d:new Uint8Array(0),use:new Uint8Array(0),on:0,src:new Int32Array(0),u:new Float32Array(0),v:new Float32Array(0),om:new Uint8Array(0),od:new Uint8Array(0)};var XA=Math.PI*2;var qA=new Float64Array(8);fe();Kn();fn();fe();fe();Kn();fn();var W0=[16777215,14211288,10132122],Qh=[11579568,7368816],No=[15263976,12632256],t4=Math.PI*2,e4=Math.PI/180,Jh=Object.freeze({smoke:{rate:10,angle:-90,spread:25,speed:[14,30],life:[.8,1.6],gravity:-12,drag:.8,wind:2.5,size:[2,5],colors:[9211020,6974058],alpha:[0,.45,.25,0]},steam:{rate:8,angle:-90,spread:30,speed:[10,24],life:[.6,1.2],gravity:-18,drag:1.2,wind:2,size:[2,4],colors:No,alpha:[0,.35,.15,0]},fire:{rate:26,angle:-90,spread:30,speed:[16,40],life:[.25,.55],gravity:-40,drag:1.5,wind:.8,size:[2.4,1],colors:W0,alpha:[1,.9,0],emissive:[1,.5],blend:"add",area:[4,2]},embers:{rate:5,angle:-90,spread:50,speed:[10,34],life:[1,2.2],gravity:-14,drag:.6,wind:1.6,wander:26,size:[1.4,1],colors:W0,alpha:[1,.9,0],emissive:[1,.3],blend:"add",dieInWater:!0},sparks:{burst:6,angle:-90,spread:120,speed:[60,160],life:[.25,.6],gravity:420,drag:1,size:[1.4,1],colors:W0,alpha:[1,.9,.2],emissive:[1,.4],blend:"add",collide:"bounce",bounce:.45,friction:.3,dieInWater:!0,report:!0},rain:{rate:120,angle:98,spread:3,speed:[280,330],life:[1.2,1.5],size:[1,1],colors:[13158600],alpha:[.5,.5],collide:"die",dieInWater:!0,report:!0,area:[700,8]},snow:{rate:14,angle:90,spread:30,speed:[18,34],life:[9,13],wind:1.2,wander:18,size:[2,2],colors:No,alpha:[0,.9,.9,.9],collide:"die",dieInWater:!0,report:!0,area:[700,8]},leaves:{rate:2,angle:100,spread:50,speed:[14,30],life:[6,10],gravity:10,drag:.6,wind:2.2,wander:44,size:[2,2],colors:Qh,alpha:[1,1,1,0],collide:"stick",blend:"solid",area:[700,8]},petals:{rate:3,angle:100,spread:60,speed:[8,20],life:[7,11],gravity:6,drag:.8,wind:2.6,wander:36,size:[2,2],colors:No,alpha:[1,1,1,0],collide:"stick",blend:"solid",area:[700,8]},dust:{burst:8,angle:-90,spread:170,speed:[20,60],life:[.25,.5],gravity:80,drag:5,wind:1,size:[2.4,1],colors:Qh,alpha:[.85,0]},motes:{rate:6,spread:360,speed:[1,6],life:[3,7],wander:14,wind:.8,size:[1,1],colors:[14737632],alpha:[0,.8,.8,0],emissive:[.6,.6],blend:"add",area:[64,64]},spores:{rate:3,angle:-90,spread:80,speed:[3,10],life:[4,8],gravity:-3,wander:22,wind:1.2,size:[2,2],colors:No,alpha:[0,.7,.7,0],emissive:[.4,.4],blend:"add",area:[48,8]},drip:{rate:.7,angle:90,spread:0,speed:[4,10],life:[1.5,2.5],gravity:520,size:[2,2],colors:[13684944],alpha:[.9,.9],collide:"die",dieInWater:!0,report:!0},splash:{burst:3,angle:-90,spread:110,speed:[24,70],life:[.18,.4],gravity:380,drag:1,size:[1.6,1],colors:No,alpha:[.8,.6,0]},spray:{rate:30,burst:4,angle:-90,spread:70,speed:[30,90],life:[.3,.7],gravity:260,drag:1.2,wind:1,size:[2,1],colors:No,alpha:[.7,.4,0]},bubbles:{rate:4,angle:-90,spread:20,speed:[10,22],life:[1,2.4],gravity:-20,drag:1.5,wander:30,size:[1.6,2.6],colors:[15263976],alpha:[0,.6,.6,0]},ash:{rate:8,angle:95,spread:40,speed:[8,20],life:[5,9],gravity:4,drag:.5,wind:2,wander:20,size:[2,2],colors:[10132122,6974058],alpha:[0,.7,.7,0],collide:"die",area:[700,8]}});for(let t of Object.keys(Jh))Object.freeze(Jh[t]);var n4=Object.freeze(["speed","gravity","wander","area"]);var Wp=128,a4=new Float32Array(Wp*j0),r4=Object.freeze({blend:"alpha",lit:!1,gain:1,z:0,air:!1,on:null,absorb:1});var Hp={smoke:{life:3.2,len:54,sizes:[2,3,5,6],lean:22,wob:3,grow:.62,colors:[11579568,9211020,6974058]},steam:{life:1.6,len:34,sizes:[2,3,4],lean:14,wob:2,grow:.5,colors:[16777215,15263976,12632256]}},o4=Object.freeze(Object.keys(Hp));var m4=Math.PI*2;fe();fe();Kn();var R4=Object.freeze({crest:{len:[3,12],drift:.25,period:[2.4,5]},tuft:{len:[2,7],drift:.12,period:[3,6]},streak:{len:[5,34],drift:.5,period:[0,0]}}),I4=new Float32Array(2);var O4=Math.PI*2;fn();fe();var Vp=Object.freeze({EMPTY:0,SOLID:1,SAND:2,WATER:3,SMOKE:4,FIRE:5});var{EMPTY:H0,SOLID:j4,SAND:X4,WATER:Yp,SMOKE:td,FIRE:q4}=Vp;var G4=1<<H0|1<<Yp|1<<td,$4=1<<H0|1<<td,W4=1<<H0;function ed(){return{jx:0,jy:0,ex:0,ey:0,a0:0,a1:0,stretch:0}}function V0(t,e,n,r,a,o,s,i=1,l=.999){let c=r-e,f=a-n,u=Math.sqrt(c*c+f*f),h=o+s;t.stretch=h>0?u/h:0,u<1e-6&&(c=0,f=1,u=1e-6);let m=Math.abs(o-s)+1e-4,d=h*l,g=u<m?m:u>d?d:u,y=c/u,M=f/u,E=(o*o-s*s+g*g)/(2*g),x=o*o-E*E,p=x>0?Math.sqrt(x):0,b=i>=0?1:-1;return t.jx=e+y*E+M*p*b,t.jy=n+M*E-y*p*b,t.ex=e+y*g,t.ey=n+M*g,t.a0=Math.atan2(t.jy-n,t.jx-e),t.a1=Math.atan2(t.ey-t.jy,t.ex-t.jx),t}fe();var K4=new Float32Array(2);fe();var Do=Object.freeze({biped:Object.freeze([0,.5]),hop:Object.freeze([0,0]),walk:Object.freeze([0,.5,.75,.25]),trot:Object.freeze([0,.5,.5,0]),gallop:Object.freeze([0,.1,.6,.5]),bound:Object.freeze([0,0,.5,.5]),tripod:Object.freeze([0,.5,.5,0,0,.5]),ripple:Object.freeze([0,.5,1/3,5/6,2/3,1/6]),tetrapod:Object.freeze([0,.5,.5,0,0,.5,.5,0])});function Ni(){return{x:0,y:0,planted:!0,swing:0,stanceT:0}}function Y0(t,e,n){let r=t+e[n%e.length];return r-Math.floor(r)}function Di(t,e,n,r,a,o=0){if(e-=Math.floor(e),e<n){let s=e/n;t.x=r*(1-2*s),t.y=0,t.planted=!0,t.swing=0,t.stanceT=s}else{let s=(e-n)/(1-n),i=s*s*(3-2*s);t.x=r*(2*i-1),t.y=-a*(Math.sin(Math.PI*s)+o*Math.sin(Math.PI*Math.min(1,s*1.6))*(1-s)),t.planted=!1,t.swing=s,t.stanceT=0}return t}function nd(t,e,n=.08){return e*Math.cos(4*Math.PI*(t-n))}fe();var nT=Math.PI*2;var K0=48,aT=new Float64Array(K0+1),rT=new Float64Array(K0+1),oT=new Float64Array(K0+1);var Qn=32;function Z0(t){let[e,n]=t.size,r=Object.keys(t.parts);if(r.length<1||r.length>Qn-1)throw new Error(`createFigure: 1\u2013${Qn-1} parts`);let a=t.root?t.root[0]:e>>1,o=t.root?t.root[1]:n-4,s=Yh(e,n,{ox:a,oy:o,maxRects:t.maxRects??Math.max(512,e*n>>3)}),i=Ii(),l=Ii(),c=Ii(),f=Ii(),u=t.light?t.light[0]:-.6,h=t.light?t.light[1]:-.8;{let C=Math.hypot(u,h)||1;u/=C,h/=C}let m=!1,d=t.march??24,g=[0,t.outline],y=new Uint8Array(Qn),M=new Uint8Array(Qn),E=new Uint8Array(Qn),x=new Uint8Array(Qn),p=new Uint8Array(Qn),b=new Uint8Array(Qn),w=new Uint8Array(Qn),T=new Uint8Array(Qn),O=new Array(Qn).fill(null),v=Object.create(null);if(r.forEach((C,G)=>{let ut=G+1,Dt=t.parts[C],Et=Dt.ramp.length;if(Et<1||Et>12)throw new Error(`createFigure: part ${C} needs 1\u201312 ramp colours`);if(v[C]=ut,y[ut]=g.length,M[ut]=Et,E[ut]=Math.min(Et-1,Dt.base??(Et<=4?1:2)),x[ut]=Dt.dim??0,p[ut]=Dt.flat?1:0,b[ut]=Dt.seam===!1?0:1,T[ut]=Dt.finish==="metal"?1:Dt.finish==="gloss"?2:0,O[ut]=Dt.pattern??null,w[ut]=ut,Dt.join!==void 0){let _t=v[Dt.join];if(_t===void 0)throw new Error(`createFigure: part ${C} joins '${Dt.join}', which is not declared before it`);w[ut]=w[_t]}for(let _t=0;_t<Et;_t++)g.push(Dt.ramp[_t])}),g.length>255)throw new Error("createFigure: more than 254 colours");let Y=new Uint8Array(g.length-1);for(let C=1;C<g.length;C++)Y[C-1]=C;let N=new Float64Array(2),R=new Float64Array(2),j=new Float64Array(Qn),L=new Float64Array(Qn),V=ed(),q={ju:0,jv:0,eu:0,ev:0},U={px:a,py:o,sx:1,sy:1,shear:0,rot:0,turn:1},H=[-1,0,1,-1,1,-1,0,1],_=[-1,-1,-1,0,0,1,1,1],k=new Int8Array(d+1),S=new Int8Array(d+1),I=()=>{for(let C=0;C<=d;C++)k[C]=Math.round(u*C),S[C]=Math.round(h*C)};I();let W=new Float64Array(5),$=new Uint8Array(Qn),B=new Uint8Array(e*n),Z=new Uint8Array(e*n),A=(C,G)=>{if(W[K]>0||W[F]===0||G<4)return;(U.turn<0?-U.turn:U.turn)<.34&&($[C]=1)},F=0,D=1,K=2,rt=3,Mt=4,St=255,Nt=64,It=20,At=new Uint8Array(e*n),tt=new Float64Array(Nt*It),zt=new Uint8Array(Nt),at=new Float64Array(3),dt=new Float64Array(6),vt=new Float64Array(6),kt=0;function $t(C){let G=at[0];if(G===0)return 0;let ut=U.turn,Dt=ut<0?-ut:ut,Et=U.px;U.px=W[D]+G*W[Mt],Dt<Gt&&(U.turn=ut<0?-Gt:Gt),Zs(dt,U),Qs(dt,vt),U.turn=ut,U.px=Et;let _t=0;for(let Rt=kt;Rt>=1&&_t===0;Rt--){let Bt=Rt*It;zt[Rt]===C&&tt[Bt]===vt[0]&&tt[Bt+1]===vt[1]&&tt[Bt+2]===vt[2]&&tt[Bt+3]===vt[3]&&tt[Bt+4]===vt[4]&&tt[Bt+5]===vt[5]&&(_t=Rt)}if(_t===0){if(kt>=Nt-1)return 0;_t=++kt,zt[_t]=C;let Rt=_t*It;for(let qt=0;qt<6;qt++)tt[Rt+qt]=vt[qt];tt[Rt+8]=at[1],tt[Rt+9]=at[2],tt[Rt+10]=Dt,tt[Rt+11]=W[rt],tt[Rt+12]=W[K],tt[Rt+13]=G;let Bt=Dt<Gt?Dt/Gt:1;return tt[Rt+14]=dt[2],tt[Rt+15]=dt[5],tt[Rt+16]=dt[0]*Bt,tt[Rt+17]=dt[3]*Bt,_t}let Lt=_t*It;return at[1]<tt[Lt+8]&&(tt[Lt+8]=at[1]),at[2]>tt[Lt+9]&&(tt[Lt+9]=at[2]),W[K]>tt[Lt+12]&&(tt[Lt+12]=W[K]),_t}function xt(C,G,ut,Dt,Et,_t){let Lt=C<1?1:C,Rt=ut>e-2?e-2:ut,Bt=G<1?1:G,qt=Dt>n-2?n-2:Dt,Qt=s.part;for(let te=Bt;te<=qt;te++){let se=te*e;for(let ne=Lt;ne<=Rt;ne++)Qt[se+ne]===St&&(Qt[se+ne]=Et,At[se+ne]=_t)}}W[D]=a+.5;let Gt=.02,Q=()=>{if(W[K]<=0)return 1;let C=U.turn<0?-U.turn:U.turn,G=C>Gt?C:Gt;return Math.sqrt(C*C+W[K]*W[K]*W[rt]*W[rt])/G};function lt(){let C=U.turn,G=C<0?-C:C;W[Mt]=-(C<0?-1:1)*W[rt],U.px=W[D]+W[F]*W[Mt],G<Gt&&(U.turn=C<0?-Gt:Gt),Zs(i,U),Qs(i,l),U.turn=C}let ht={part:Object.freeze(v),colors:g,G:s,M:i,Mi:l,facing:1,turn:1,rot:0,front:0,joint:q,info:{key0:y,steps:M,flat:p,dim:x,base:E},squeezed:$,rig:null,begin(C){U.sx=C?.sx??1,U.sy=C?.sy??1,U.shear=C?.shear??0,U.rot=C?.rot??0;let G=C?.yaw;if(G!==void 0&&G===G){let ut=Math.cos(G),Dt=Math.sin(G);U.turn=Math.abs(ut)<1e-9?0:ut,W[rt]=Math.abs(Dt)<1e-9?0:Dt}else{U.turn=C?.turn??1;let ut=U.turn<0?-U.turn:U.turn;W[rt]=ut<1?Math.sqrt(1-ut*ut):0}ht.facing=U.turn<0?-1:1,ht.turn=U.turn,ht.rot=U.rot,ht.front=W[rt],U.px=a+.5+(C?.dx??0),U.py=o+1+(C?.dy??0),W[F]=0,W[D]=U.px,W[K]=0,lt(),s.clear(),$.fill(0),kt&&(At.fill(0),kt=0)},reframe(C){if(C.sx!==void 0&&(U.sx=C.sx),C.sy!==void 0&&(U.sy=C.sy),C.shear!==void 0&&(U.shear=C.shear),C.rot!==void 0&&(U.rot=C.rot),C.yaw!==void 0&&C.yaw===C.yaw){let G=Math.cos(C.yaw),ut=Math.sin(C.yaw);U.turn=Math.abs(G)<1e-9?0:G,W[rt]=Math.abs(ut)<1e-9?0:ut}else if(C.turn!==void 0){U.turn=C.turn;let G=U.turn<0?-U.turn:U.turn,ut=G<1?Math.sqrt(1-G*G):0;W[rt]=W[rt]<0?-ut:ut}ht.turn=U.turn,ht.rot=U.rot,ht.front=W[rt],lt()},z(C){W[F]=C,lt()},solid(C){W[K]=C<0?0:C>4?4:C},light(C,G){let ut=Math.sqrt(C*C+G*G);if(!(ut>1e-6))return;let Dt=C/ut,Et=G/ut;Dt===u&&Et===h||(u=Dt,h=Et,I())},depth(C,G){let ut=U.turn<0?-U.turn:U.turn;return C*W[rt]+G*ut},bounds(C,G,ut){return wt[2]<wt[0]?(ut[0]=C,ut[1]=G,ut[2]=0,ut[3]=0,ut):(ut[0]=C+wt[0]-a,ut[1]=G+wt[1]-o,ut[2]=wt[2]-wt[0]+1,ut[3]=wt[3]-wt[1]+1,ut)},capsule(C,G,ut,Dt,Et,_t,Lt){if(Aa(i,C,G,N),Aa(i,ut,Dt,R),O[Lt]===null||W[F]===0&&kt===0){s.capsule(N[0],N[1],R[0],R[1],Et,_t,Lt);return}let Rt=Et>_t?Et:_t;at[0]=W[F],at[1]=(C<ut?C:ut)-Rt,at[2]=(C>ut?C:ut)+Rt;let Bt=$t(Lt);s.capsule(N[0],N[1],R[0],R[1],Et,_t,St),xt(Math.floor((N[0]<R[0]?N[0]:R[0])-Rt),Math.floor((N[1]<R[1]?N[1]:R[1])-Rt),Math.ceil((N[0]>R[0]?N[0]:R[0])+Rt),Math.ceil((N[1]>R[1]?N[1]:R[1])+Rt),Lt,Bt)},ellipse(C,G,ut,Dt,Et,_t=0){let Lt=Q(),Rt=1/Lt;A(Et,2*ut);let Bt=-1;O[Et]!==null&&(W[F]!==0||kt>0)&&(at[0]=W[F],at[1]=C-ut,at[2]=C+ut,Bt=$t(Et));let qt=Math.cos(_t),Qt=Math.sin(_t),te=1/0,se=1/0,ne=-1/0,Vt=-1/0;for(let me=0;me<4;me++){let Pe=me<2?me?-ut:ut:0,Re=me<2?0:me===2?Dt:-Dt;Aa(i,C+(Pe*qt-Re*Qt)*Lt,G+Pe*Qt+Re*qt,N);let Ht=Math.max(ut,Dt);N[0]-Ht<te&&(te=N[0]-Ht),N[0]+Ht>ne&&(ne=N[0]+Ht),N[1]-Ht<se&&(se=N[1]-Ht),N[1]+Ht>Vt&&(Vt=N[1]+Ht)}let we=Math.max(1,Math.floor(te)),be=Math.min(e-2,Math.ceil(ne)),ve=Math.max(1,Math.floor(se)),Ee=Math.min(n-2,Math.ceil(Vt)),Ge=1/Math.max(.25,ut),Ae=1/Math.max(.25,Dt);for(let me=ve;me<=Ee;me++)for(let Pe=we;Pe<=be;Pe++){Aa(l,Pe+.5,me+.5,N);let Re=(N[0]-C)*Rt,Ht=N[1]-G,Le=(Re*qt+Ht*Qt)*Ge,et=(-Re*Qt+Ht*qt)*Ae;Le*Le+et*et<=1&&(s.put(Pe,me,Et),Bt>=0&&(At[me*e+Pe]=Bt))}},poly(C,G,ut,Dt){let Et=ut<Qn?ut:Qn,_t=Q(),Lt=0;if(_t!==1){for(let Vt=0;Vt<Et;Vt++)Lt+=C[Vt];Lt/=Et}else if(W[F]!==0&&W[K]<=0){let Vt=1/0,we=-1/0;for(let be=0;be<Et;be++)C[be]<Vt&&(Vt=C[be]),C[be]>we&&(we=C[be]);A(Dt,we-Vt)}for(let Vt=0;Vt<Et;Vt++)Aa(i,Lt+(C[Vt]-Lt)*_t,G[Vt],N),j[Vt]=N[0],L[Vt]=N[1];if(O[Dt]===null||W[F]===0&&kt===0){s.polyFill(j,L,Et,Dt);return}let Rt=1/0,Bt=-1/0,qt=1/0,Qt=-1/0,te=1/0,se=-1/0;for(let Vt=0;Vt<Et;Vt++)C[Vt]<Rt&&(Rt=C[Vt]),C[Vt]>Bt&&(Bt=C[Vt]),j[Vt]<qt&&(qt=j[Vt]),j[Vt]>Qt&&(Qt=j[Vt]),L[Vt]<te&&(te=L[Vt]),L[Vt]>se&&(se=L[Vt]);at[0]=W[F],at[1]=Rt,at[2]=Bt;let ne=$t(Dt);s.polyFill(j,L,Et,St),xt(Math.floor(qt)-1,Math.floor(te)-1,Math.ceil(Qt)+1,Math.ceil(se)+1,Dt,ne)},line(C,G,ut,Dt,Et,_t=!1){if(Aa(i,C,G,N),Aa(i,ut,Dt,R),O[Et]===null||W[F]===0&&kt===0){s.line(N[0],N[1],R[0],R[1],Et,_t);return}at[0]=W[F],at[1]=C<ut?C:ut,at[2]=C>ut?C:ut;let Lt=$t(Et);s.line(N[0],N[1],R[0],R[1],St,_t),xt(Math.floor(N[0]<R[0]?N[0]:R[0]),Math.floor(N[1]<R[1]?N[1]:R[1]),Math.floor(N[0]>R[0]?N[0]:R[0]),Math.floor(N[1]>R[1]?N[1]:R[1]),Et,Lt)},limb(C,G,ut,Dt,Et,_t,Lt,Rt,Bt,qt,Qt){V0(V,C,-G,ut,-Dt,Et,_t,Lt),q.ju=V.jx,q.jv=-V.jy,q.eu=V.ex,q.ev=-V.ey,ht.capsule(C,G,q.ju,q.jv,Rt,Bt,Qt),ht.capsule(q.ju,q.jv,q.eu,q.ev,Bt,qt,Qt)},capsuleZ(C,G,ut,Dt,Et,_t,Lt,Rt,Bt){Aa(i,C,G,N),Aa(i,Dt,Et,R);let qt=N[0]+(ut-W[F])*W[Mt],Qt=R[0]+(_t-W[F])*W[Mt],te=(ut+_t)*.5;if(O[Bt]===null||te===0&&kt===0){s.capsule(qt,N[1],Qt,R[1],Lt,Rt,Bt);return}let se=Lt>Rt?Lt:Rt;at[0]=te,at[1]=(C<Dt?C:Dt)-se,at[2]=(C>Dt?C:Dt)+se;let ne=$t(Bt);s.capsule(qt,N[1],Qt,R[1],Lt,Rt,St),xt(Math.floor((qt<Qt?qt:Qt)-se),Math.floor((N[1]<R[1]?N[1]:R[1])-se),Math.ceil((qt>Qt?qt:Qt)+se),Math.ceil((N[1]>R[1]?N[1]:R[1])+se),Bt,ne)},limbZ(C,G,ut,Dt,Et,_t,Lt,Rt,Bt,qt,Qt,te,se){let ne=_t-ut,Vt=Lt+Rt,we=Math.sqrt(Math.max(.09,1-ne*ne/(Vt*Vt)));V0(V,C,-G,Dt,-Et,Lt*we,Rt*we,Bt),q.ju=V.jx,q.jv=-V.jy,q.eu=V.ex,q.ev=-V.ey;let be=ut+ne*.6;ht.capsuleZ(C,G,ut,q.ju,q.jv,be,qt,Qt,se),ht.capsuleZ(q.ju,q.jv,be,q.eu,q.ev,_t,Qt,te,se)},toRest(C,G,ut){return Aa(l,C+a,G+o,ut)},at(C,G,ut){return Aa(i,C,G,ut),ut[0]-=a,ut[1]-=o,ut},finish(){m=t.selout??(wt[2]>=wt[0]&&wt[3]-wt[1]+1>=32);let C=U.turn,G=C<0?-C:C,ut=U.px;U.turn=(C<0?-1:1)*(G>.7?G:.7),U.px=W[D],Zs(f,U),Qs(f,c),U.turn=C,U.px=ut;for(let Dt=1;Dt<=kt;Dt++){let Et=Dt*It,_t=tt[Et+10],Lt=tt[Et+11],Rt=tt[Et+12],Bt=Rt>0?Math.sqrt(_t*_t+Rt*Rt*Lt*Lt):_t,qt=Bt>.7?Bt:.7,Qt=tt[Et+13]<0&&_t<.7?2*_t/.7-1:1,te=(tt[Et+8]+tt[Et+9])*.5;tt[Et+6]=te,tt[Et+7]=(_t>Gt?_t:Gt)/qt*Qt,tt[Et+18]=tt[Et+14]+tt[Et+16]*te,tt[Et+19]=tt[Et+15]+tt[Et+17]*te}return Ct(),s.emit(1,Y)},draw(C,G,ut){Kh(C,s.list,G,ut,g)},stats(C){let G=C??{w:0,h:0,colors:0,tones:0,rects:0,dropped:0};if(ct.fill(0),wt[2]>=wt[0])for(let _t=wt[1];_t<=wt[3];_t++)for(let Lt=wt[0];Lt<=wt[2];Lt++)ct[s.tone[_t*e+Lt]]=1;let ut=0,Dt=0;for(let _t=1;_t<g.length;_t++)ct[_t]&&(ot[ut++]=g[_t]);ot.subarray(0,ut).sort();let Et=ut?1:0;for(let _t=1;_t<ut;_t++)ot[_t]!==ot[_t-1]&&Et++;ut=Et;for(let _t=1;_t<=r.length;_t++){let Lt=0;for(let Rt=y[_t];Rt<y[_t]+M[_t];Rt++)Lt+=ct[Rt];Lt>Dt&&(Dt=Lt)}return G.w=wt[2]<wt[0]?0:wt[2]-wt[0]+1,G.h=wt[2]<wt[0]?0:wt[3]-wt[1]+1,G.colors=ut,G.tones=Dt,G.rects=s.list.n,G.dropped=s.list.dropped,G}},ct=new Uint8Array(256),ot=new Int32Array(256),ft=s.part,mt=s.tone,wt=s.bb,jt=new Int32Array([-1,1,-e,e]);function nt(C,G,ut,Dt){let Et=kt?At[G]:0;if(Et===0)return Aa(c,ut+.5,Dt+.5,N),C(N[0],N[1]);let _t=Et*It,Lt=ut+.5-tt[_t+18],Rt=Dt+.5-tt[_t+19];return C(tt[_t+6]+(tt[_t]*Lt+tt[_t+1]*Rt)*tt[_t+7],tt[_t+3]*Lt+tt[_t+4]*Rt)}function Ct(){if(wt[2]<wt[0])return;let C=wt[0],G=wt[2],ut=wt[1],Dt=wt[3];for(let Et=ut;Et<=Dt;Et++){let _t=Et*e;for(let Lt=C;Lt<=G;Lt++){let Rt=_t+Lt,Bt=ft[Rt];if(Bt===0)continue;if(Z[Rt]=0,ft[Rt-1]===0||ft[Rt+1]===0||ft[Rt-e]===0||ft[Rt+e]===0){let se=1;if(m){let ne=0,Vt=0;for(let be=0;be<8;be++)ft[Rt+_[be]*e+H[be]]===0&&(ne+=H[be],Vt+=_[be]);let we=Math.hypot(ne,Vt);we>0&&(ne*u+Vt*h)/we>.45&&(se=y[Bt])}mt[Rt]=se;continue}let qt=M[Bt],Qt=w[Bt],te=E[Bt]-x[Bt];if(p[Bt]){let se=O[Bt];se&&(te+=nt(se,Rt,Lt,Et))}else{let se=!1;if(b[Bt]){let ne=ft[Rt-1],Vt=ft[Rt+1],we=ft[Rt-e],be=ft[Rt+e];se=ne>Bt&&w[ne]!==Qt||Vt>Bt&&w[Vt]!==Qt||we>Bt&&w[we]!==Qt||be>Bt&&w[be]!==Qt}if(se)te=0;else{let ne=d,Vt=d,we=0;for(let Ge=1;Ge<=d;Ge++){let Ae=Lt+k[Ge],me=Et+S[Ge],Pe=Ae<0||me<0||Ae>=e||me>=n?0:ft[me*e+Ae];if(Pe===0||w[Pe]!==Qt){ne=Ge,we=Pe;break}}for(let Ge=1;Ge<=d;Ge++){let Ae=Lt-k[Ge],me=Et-S[Ge],Pe=Ae<0||me<0||Ae>=e||me>=n?0:ft[me*e+Ae];if(Pe===0||w[Pe]!==Qt){Vt=Ge;break}}let be=ne+Vt-1,ve=(ne-.5)/be,Ee=0;T[Bt]===1?(be<=2?Ee=ve<.5?2:-1:Ee=ve<.14?2:ve<.3?1:ve<.46?-2:ve<.7?0:ve<.88?-1:1,ne===2&&we===0&&(Ee=2)):be<=2?Ee=ve<.5?1:0:be>=10?(Ee=ve<.1?2:ve<.3?1:ve>.86?-2:ve>.64?-1:0,ne===2&&we===0&&(Ee=2)):(ve<.26?Ee=1:ve>.7&&(Ee=-1),be>=7&&ve>.88&&(Ee=-2),ne===2&&we===0&&be>=4&&(Ee=2)),T[Bt]===2&&be>=4&&ve<.12&&(Ee=2),we>Bt&&ne<=2&&(Ee=Ee>0?0:Ee-1),te+=Ee}if(!se){let ne=O[Bt];if(ne){let Vt=nt(ne,Rt,Lt,Et);Vt!==0&&(te+=Vt,Z[Rt]=1)}}}mt[Rt]=y[Bt]+(te<0?0:te>qt-1?qt-1:te)}}for(let Et=0;Et<2;Et++){let _t=0;for(let Lt=ut;Lt<=Dt;Lt++){let Rt=Lt*e;for(let Bt=C;Bt<=G;Bt++){let qt=Rt+Bt,Qt=ft[qt];if(B[qt]=0,Qt===0||p[Qt]||ft[qt-1]===0||ft[qt+1]===0||ft[qt-e]===0||ft[qt+e]===0)continue;let te=g[mt[qt]],se=!1;for(let Ee=0;Ee<8;Ee++)if(g[mt[qt+_[Ee]*e+H[Ee]]]===te){se=!0;break}if(se)continue;let ne=y[Qt],Vt=ne+M[Qt],we=Z[qt],be=0,ve=0;for(let Ee=0;Ee<4;Ee++){let Ge=mt[qt+jt[Ee]];if(ft[qt+jt[Ee]]!==Qt||Ge<ne||Ge>=Vt||Z[qt+jt[Ee]]!==we)continue;let Ae=0;for(let me=0;me<4;me++)ft[qt+jt[me]]===Qt&&mt[qt+jt[me]]===Ge&&Z[qt+jt[me]]===we&&Ae++;(Ae>ve||Ae===ve&&Ge<be)&&(ve=Ae,be=Ge)}ve>0&&(B[qt]=be,_t++)}}if(!_t)break;for(let Lt=ut;Lt<=Dt;Lt++){let Rt=Lt*e;for(let Bt=C;Bt<=G;Bt++){let qt=Rt+Bt,Qt=B[qt];if(!(Qt===0||Qt<mt[qt]))for(let te=0;te<4;te++){let se=qt+jt[te];if(B[se]!==0&&mt[se]===Qt&&ft[se]===ft[qt]&&Z[se]===Z[qt]){B[qt]=0;break}}}}for(let Lt=ut;Lt<=Dt;Lt++){let Rt=Lt*e;for(let Bt=C;Bt<=G;Bt++)B[Rt+Bt]&&(mt[Rt+Bt]=B[Rt+Bt])}}}return ht}fe();var hT=Math.PI*2;function ad(t={}){let e=t.legs??2,n=t.table??(e===2?Do.biped:e===4?Do.walk:Do.tripod),r=t.unit??Ve(),a=t.halfStride??3*r,o=t.stance??.6;return{legs:e,table:n,halfStride:a,stance:o,lift:t.lift??Math.max(1,2*r),bob:t.bob??Math.max(1,r),kick:t.kick??0,u:new Float64Array(e),v:new Float64Array(e),planted:new Uint8Array(e),swing:new Float64Array(e),body:0,cycleLen:2*a/o}}var Ci=Ni();function rd(t,e){for(let n=0;n<t.legs;n++)Di(Ci,Y0(e,t.table,n),t.stance,t.halfStride,t.lift,t.kick),t.u[n]=Ci.x,t.v[n]=-Ci.y,t.planted[n]=Ci.planted?1:0,t.swing[n]=Ci.swing;return t.body=-nd(e,t.bob*.5)-t.bob*.5,t}fe();var mT=Math.PI*2;var Kp=()=>({x:0,y:0,tx:1,ty:0,curv:0});var xT=Kp();var MT=new Float64Array(3);fe();var od={blend:"alpha",lit:!1,gain:1,z:0};function Q0(t,e,n,r,a,o=0,s=.5,i=3,l=0,c=!1){let f=Math.max(0,1-o/Math.max(8,r*1.5));if(f<=.02||r<1)return 0;od.z=a,t.style(od);let u=r*.5*(.6+.4*f),h=Math.max(1,u*.22),m=Math.floor(n)+.5,d=Math.max(1,i|0),g=s*f/d,y=Math.floor(e),M=Math.floor(n);for(let E=0;E<d;E++){let x=1-.75*E/d,p=Math.max(.6,u*x),b=Math.max(.6,h*(1-.5*E/d));if(c||!t.rect){t.ellipse(y+.5,m,p,b,l,g);continue}for(let w=0;w<b;w++){let T=(w+.5)/b;if(T>=1)break;let O=Math.floor(p*Math.sqrt(1-T*T));t.rect(y-O,M+w,2*O+1,1,l,g)}}return d}var _T=Object.freeze({front:Math.PI/2,threeQuarter:Math.PI/4,side:0,threeQuarterBack:-Math.PI/4,back:-Math.PI/2,sideLeft:Math.PI,threeQuarterLeft:3*Math.PI/4,threeQuarterBackLeft:-3*Math.PI/4}),vT={1:[["side",0]],2:[["front",Math.PI/2],["side",0]],3:[["front",Math.PI/2],["side",0],["back",-Math.PI/2]],4:[["front",Math.PI/2],["3/4",Math.PI/4],["side",0],["back",-Math.PI/2]],5:[["front",Math.PI/2],["3/4",Math.PI/4],["side",0],["3/4 back",-Math.PI/4],["back",-Math.PI/2]],8:[["front",Math.PI/2],["3/4",Math.PI/4],["side",0],["3/4 back",-Math.PI/4],["back",-Math.PI/2],["3/4 back L",-3*Math.PI/4],["side L",Math.PI],["3/4 L",3*Math.PI/4]]};var Ui=[];function Zp(t,e,n,r,a,o=0){let s=null;for(let i=0;i<Ui.length;i++)if(Ui[i].name===t){s=Ui[i];break}return s||(s={name:t,x:0,y:0,w:0,h:0,t:0},Ui.push(s)),s.x=e,s.y=n,s.w=r,s.h=a,s.t=o,s}var Pi=new Float64Array(4),J0=new Map,tc=new Map;function Qp(t,e){let n=e.G,r=n.w*n.h;(!t||t.fig!==e||t.G.part.length!==r)&&(t={fig:e,part:e.part,colors:e.colors,info:e.info,front:0,turn:1,squeezed:new Uint8Array(e.squeezed.length),rig:null,G:{w:n.w,h:n.h,ox:n.ox,oy:n.oy,bb:new Int32Array(4),part:new Uint8Array(r),tone:new Uint8Array(r)}}),t.G.part.set(n.part),t.G.tone.set(n.tone),t.G.bb.set(n.bb),t.front=e.front,t.turn=e.turn,t.squeezed.set(e.squeezed);let a=e.rig;if(!a)t.rig=null;else{let o=t.rig;(!o||o.legs!==a.legs)&&(o=t.rig={legs:a.legs,feet:a.feet,head:a.head,face:a.face,pairs:a.pairs,v:new Float64Array(a.v.length),eyes:a.eyes?{want:a.eyes.want,on:new Uint8Array(2),x:new Int32Array(2),y:new Int32Array(2),w:a.eyes.w,h:a.eyes.h}:null}),o.v.set(a.v),o.eyes&&a.eyes&&(o.eyes.on.set(a.eyes.on),o.eyes.x.set(a.eyes.x),o.eyes.y.set(a.eyes.y),o.eyes.want=a.eyes.want,o.eyes.w=a.eyes.w,o.eyes.h=a.eyes.h)}return t}function ec(t,e,n,r,a=0){e.bounds(n,r,Pi),J0.get(t)!==e&&J0.set(t,e);let o=tc.get(t),s=Qp(o,e);return s!==o&&tc.set(t,s),Zp(t,Pi[0],Pi[1],Pi[2],Pi[3],a)}var Bi=t=>J0.get(t),id=t=>tc.get(t),ji=()=>Ui;fe();fe();var sd=Object.freeze({hero:24,actor:14,subject:40,crowd:10,tiny:6,closeup:80}),fd=24,Jp=Object.freeze(["face","snout","muzzle","beak","bill","nose","mouth","jaw","eye","eyes","brow"]),t2=-.2,e2=40;function nc(t,e){let n=(t>>16&255)-(e>>16&255),r=(t>>8&255)-(e>>8&255),a=(t&255)-(e&255);return Math.sqrt(.3*n*n+.59*r*r+.11*a*a)/255}function n2(t,e={}){let n=t.G,r=n.w,a=n.bb,o=t.rig,s=t.info,i=[],l=[];if(a[2]<a[0])return{problems:i,notes:l};let c=Object.keys(t.part),f=a[3]-a[1]+1,u=new Uint32Array(33);for(let w=a[1];w<=a[3];w++)for(let T=a[0];T<=a[2];T++)u[n.part[w*r+T]]++;for(let w of c)t.squeezed[t.part[w]]&&u[t.part[w]]&&l.push(`part '${w}' is placed with fig.z() and drawn without fig.solid(k): in this view it is 0\u20131 px wide (wrap its shapes in fig.solid(k), k = its width across / its depth along u)`);for(let[w,T]of e.pairs??(o?o.pairs:[])){let O=t.part[w],v=t.part[T];if(O===void 0||v===void 0||!u[O]||!u[v])continue;let Y=s.steps[O],N=s.base[O]-s.dim[O],R=s.base[v]-s.dim[v],j=Y===s.steps[v];for(let L=0;j&&L<Y;L++)j=t.colors[s.key0[O]+L]===t.colors[s.key0[v]+L];if(j){let L=Math.abs(N-R);L<2?i.push(`limb-split: '${w}' and its far twin '${T}' are ${L} ramp step${L===1?"":"s"} apart (far: { dim: 2 } or far: { ramp })`):N>R&&N<=0&&i.push(`limb-split: '${w}' has its mid tone on the ramp's darkest step, so its far twin '${T}' cannot go under it (base: 1 or more on the near limb, or far: { ramp })`)}else{let L=(q,U)=>t.colors[s.key0[q]+Math.max(0,Math.min(s.steps[q]-1,U))],V=nc(L(O,N),L(v,R));V<.12&&i.push(`limb-split: '${w}' and its far twin '${T}' are ${V.toFixed(2)} apart in colour, 0.12 needed (a darker or another-hued far ramp)`)}}if(!o)return{problems:i,notes:l};o.v[1]>.05&&f<sd.closeup&&i.push(`whole-px: the body sits ${o.v[1].toFixed(2)} px off the px grid, smooth on a ${f} px figure (leave smooth off under ${sd.closeup} px)`);let h=t.front,m=h>=.85?"front":h<=-.85?"back":"";if(!m||f<e2)return{problems:i,notes:l};let d=w=>w.map(T=>t.part[T]).filter(T=>T!==void 0),g=d(o.head),y=d(o.face),M=(w,T,O)=>{if(w<1||T<1||w>=r-1||T>=n.h-1)return!1;let v=T*r+w;return O.includes(n.part[v])&&n.part[v-1]!==0&&n.part[v+1]!==0&&n.part[v-r]!==0&&n.part[v+r]!==0},E=o.eyes;if(E&&E.want>0){let w=E.on[0]+E.on[1];if(m==="back")w&&i.push(`view-drawn: back view shows ${w===1?"an eye":"eyes"}`);else if(w<E.want)i.push(`view-drawn: front view shows ${w} of ${E.want} eye${E.want===1?"":"s"} (eyes.spread: about half the head's half width)`);else{let T=0;for(let O=0;O<2;O++)if(E.on[O]){let v=!0,Y=0;for(let N=0;N<E.h;N++)for(let R=0;R<E.w;R++){let j=E.x[O]+R+n.ox,L=E.y[O]+N+n.oy;M(j,L,g)?y.includes(n.part[L*r+j])&&Y++:v=!1}(!v||Y*2>E.w*E.h)&&T++}T&&i.push(`view-drawn: front view: ${T===1?"an eye is":"both eyes are"} off the head, on its outline or on the snout (spread + w / 2 inside the head's half width \u2212 1, clear of the snout)`)}}if(m==="back"){let w=c.filter(O=>o.face.includes(O)||O.replace(/([a-z0-9])([A-Z])/g,"$1 $2").toLowerCase().split(/[^a-z]+/).some(v=>Jp.includes(v))),T=d(w);for(let O of w){let v=t.part[O];if(v===void 0||!u[v])continue;let Y=0;for(let N=a[1];N<=a[3];N++){let R=-1,j=-1;for(let L=a[0];L<=a[2];L++)g.includes(n.part[N*r+L])&&!T.includes(n.part[N*r+L])&&(R<0&&(R=L),j=L);for(let L=R+1;L<j;L++)n.part[N*r+L]===v&&Y++}Y>=4&&i.push(`view-drawn: back view shows '${O}' on the back of the head, ${Y} px (draw a face part before the head while fig.front < -0.2)`)}}let x=new Int8Array(33).fill(-1);o.legs.forEach((w,T)=>{let O=t.part[w];O!==void 0&&(x[O]=T)}),o.feet.forEach((w,T)=>{let O=t.part[w];O!==void 0&&x[O]<0&&(x[O]=T)});let p=1e9,b=-1;for(let w=a[1];w<=a[3];w++)for(let T=a[0];T<=a[2];T++)x[n.part[w*r+T]]>=0&&(w<p&&(p=w),w>b&&(b=w));if(o.v[0]>=2&&b>=p){let w=b-p+1,T=Math.max(3,Math.round(w*.2)),O=0,v=0,Y=1e9,N=1e9,R=-1;for(let j=a[0];j<=a[2];j++)x[n.part[b*r+j]]>=0&&(j<N&&(N=j),R=j);for(let j=p;j<=a[3];j++){let L=0,V=0,q=-1,U=0,H=0,_=!1,k=0;for(let S=a[0];S<=a[2]+1;S++){let I=S<=a[2]?n.part[j*r+S]:0,W=I?x[I]:-1;W!==q&&(q>=0&&(L++,V>U&&(U=V)),V=0,q=W),V++,I?(H++,(W>=0||j>b&&S>=N&&S<=R)&&(_=!0)):(_&&H>k&&(k=H),H=0,_=!1)}if(j>b){k>v&&(v=k);continue}j>=p+(w>>1)&&L>O&&(O=L),j>b-T?k>v&&(v=k):j>b-2*T&&U>0&&U<Y&&(Y=U)}O<2?i.push(`view-drawn: ${m} view shows one leg (set the pair's roots apart across the body: the z of \`at\`)`):o.v[2]&&Y<1e9&&v<=Y&&i.push(`view-drawn: ${m} view: the feet are no wider than the legs, ${v} px on ${Y} px (a plan limb's foot: [len, r, across])`)}return{problems:i,notes:l}}function Js(t,e){let n=t.G,r=n.bb,a=n.w;if(r[2]<r[0])return{w:0,h:0,bits:new Uint8Array(0)};let o=r[2]-r[0]+1,s=r[3]-r[1]+1,i=new Uint8Array(o*s),l=e?e.map(c=>t.part[c]).filter(c=>c!==void 0):null;for(let c=0;c<s;c++)for(let f=0;f<o;f++){let u=(c+r[1])*a+f+r[0],h=n.part[u];i[c*o+f]=h?l?l.includes(h)&&n.tone[u]!==1?1:0:1:0}return{w:o,h:s,bits:i}}var vr=(t,e)=>(.2126*t.data[e]+.7152*t.data[e+1]+.0722*t.data[e+2])/255,Jn=(t,e)=>{if(!t.length)return NaN;let n=t.slice().sort((r,a)=>r-a);return n[Math.min(n.length-1,Math.max(0,Math.round(e*(n.length-1))))]};function ld(t,e,n={}){let r=t.width,a=t.height,o=Me([r,a]),s=n.ring??o.px(4,3),i=Math.round(e.x),l=Math.round(e.y),c=Math.round(e.w),f=Math.round(e.h),u=(F,D)=>F>=0&&D>=0&&F<r&&D<a,h=[],m=[];for(let F=l-s;F<l+f+s;F++)for(let D=i-s;D<i+c+s;D++){if(D>=i&&D<i+c&&F>=l&&F<l+f||!u(D,F))continue;let K=(F*r+D)*4;h.push(vr(t,K)),m.push(t.data[K]<<16|t.data[K+1]<<8|t.data[K+2])}let d=new Uint8Array(Math.max(0,c*f)),g=n.mask,y=[...new Set(m)],M=(F,D)=>{let K=((l+D)*r+i+F)*4,rt=t.data[K],Mt=t.data[K+1],St=t.data[K+2],Nt=1e9;for(let It of y){let At=rt-(It>>16),tt=Mt-(It>>8&255),zt=St-(It&255),at=At*At+tt*tt+zt*zt;if(at<Nt&&(Nt=at),Nt<400)break}return Nt>=400},E=NaN;if(g&&g.w===c&&g.h===f){d.set(g.bits);let F=0,D=0;for(let K=0;K<f;K++)for(let rt=0;rt<c;rt++)d[K*c+rt]&&u(i+rt,l+K)&&(F++,M(rt,K)&&D++);E=F?D/F:0}else for(let F=0;F<f;F++)for(let D=0;D<c;D++)u(i+D,l+F)&&(d[F*c+D]=M(D,F)?1:0);let x=[],p=0,b=0,w=[-1,1,0,0],T=[0,0,-1,1];for(let F=0;F<f;F++)for(let D=0;D<c;D++){if(!d[F*c+D]||!u(i+D,l+F))continue;let K=vr(t,((l+F)*r+i+D)*4);x.push(K);let rt=!1,Mt=0;for(let St=0;St<4;St++){let Nt=D+w[St],It=F+T[St];if(Nt>=0&&It>=0&&Nt<c&&It<f&&d[It*c+Nt]||!u(i+Nt,l+It))continue;rt=!0;let tt=Math.abs(K-vr(t,((l+It)*r+i+Nt)*4));tt>Mt&&(Mt=tt)}rt&&(p++,Mt>=.08&&b++)}let O=Jn(x,.5),v=Jn(h,.5),Y=Math.abs(O-v),N=Jn(x,.9)-Jn(x,.1),R=p?b/p:0,j=NaN,L=NaN,V=NaN,q=NaN,U=NaN,H=NaN,_=n.face;if(_&&_.w===c&&_.h===f){let F=[],D=[],K=[],rt=1e9,Mt=1e9,St=-1,Nt=-1;for(let It=0;It<f;It++)for(let At=0;At<c;At++)if(_.bits[It*c+At]&&u(i+At,l+It)){let tt=vr(t,((l+It)*r+i+At)*4);F.push(tt),_.bits[It*c+At]===1&&D.push(tt),At<rt&&(rt=At),At>St&&(St=At),It<Mt&&(Mt=It),It>Nt&&(Nt=It)}if(F.length>=6){let It=Jn(D.length>=6?D:F,.5);U=Jn(F,.5),V=It,j=0,H=D.length>=o2?It:U;let At=U,tt=[0,0,0,0,0,0,0,0];for(let vt=Mt;vt<=Nt;vt++)for(let kt=rt;kt<=St;kt++){if(!_.bits[vt*c+kt]||!u(i+kt,l+vt))continue;let $t=0;for(let Q=-1;Q<=1;Q++)for(let lt=-1;lt<=1;lt++){let ht=kt+lt,ct=vt+Q;(lt||Q)&&(ht<0||ct<0||ht>=c||ct>=f||!_.bits[ct*c+ht]||!u(i+ht,l+ct)||(tt[$t++]=vr(t,((l+ct)*r+i+ht)*4)))}if($t<5)continue;let xt=tt.slice(0,$t).sort((Q,lt)=>Q-lt),Gt=xt[$t>>1]-vr(t,((l+vt)*r+i+kt)*4);Gt>j&&(j=Gt,At=xt[$t>>1])}q=0;for(let vt=0;vt<F.length;vt++)Math.abs(F[vt]-At)<=.12&&q++;let zt=n.over&&n.over.w===c&&n.over.h===f?n.over:null,at=!!zt;if(zt){for(let vt=0;vt<zt.bits.length;vt++)if(zt.bits[vt]){at=!1;break}}let dt=[];if(!at)for(let vt=Mt-3;vt<=Nt+3;vt++)for(let kt=rt-3;kt<=St+3;kt++){if(kt<0||vt<0||kt>=c||vt>=f||_.bits[vt*c+kt]||!d[vt*c+kt]||!u(i+kt,l+vt))continue;let $t=Math.abs(vr(t,((l+vt)*r+i+kt)*4)-It);kt>0&&vt>0&&kt<c-1&&vt<f-1&&d[vt*c+kt-1]&&d[vt*c+kt+1]&&d[(vt-1)*c+kt]&&d[(vt+1)*c+kt]?K.push($t):dt.push($t)}if(K.length<4)for(let vt=0;vt<dt.length;vt++)K.push(dt[vt]);K.length>=4&&(L=Jn(K,.5))}}let k=0,S=0,I=NaN,W=0;{let F=f,D=-1;for(let tt=0;tt<f;tt++)for(let zt=0;zt<c;zt++)d[tt*c+zt]&&(tt<F&&(F=tt),tt>D&&(D=tt));W=D>=F?D-F+1:0;let K=F+Math.ceil(W*(n.headShare??.34)),rt=[],Mt=(tt,zt)=>vr(t,((l+zt)*r+i+tt)*4),St=(tt,zt)=>tt>0&&zt>0&&tt<c-1&&zt<f-1&&u(i+tt,l+zt)&&d[zt*c+tt]&&d[zt*c+tt-1]&&d[zt*c+tt+1]&&d[(zt-1)*c+tt]&&d[(zt+1)*c+tt];for(let tt=F;tt<K&&tt<f;tt++)for(let zt=0;zt<c;zt++)St(zt,tt)&&rt.push(Mt(zt,tt));let Nt=rt.length>=4?(Jn(rt,.1)+Jn(rt,.9))/2:0,It=NaN,At=[0,0,0,0,0,0,0,0];for(let tt=F;tt<K&&tt<f;tt++)for(let zt=0;zt<c;zt++){if(!St(zt,tt))continue;let at=Mt(zt,tt);if(at>Nt)continue;let dt=0,vt=0;for(let Gt=-1;Gt<=1;Gt++)for(let Q=-1;Q<=1;Q++){if(!(Q||Gt))continue;let lt=zt+Q,ht=tt+Gt;if(lt<0||ht<0||lt>=c||ht>=f||!d[ht*c+lt]||!u(i+lt,l+ht))continue;let ct=Mt(lt,ht);At[dt++]=ct,ct>Nt&&vt++}if(dt<7||vt<5)continue;let kt=At.slice(0,dt).sort((Gt,Q)=>Gt-Q),$t=kt[dt>>1],xt=$t-at;xt>k&&(k=xt,It=$t)}if(rt.length>=4&&(I=Jn(rt,.9)-Jn(rt,.1)),It===It)for(let tt=0;tt<rt.length;tt++)Math.abs(rt[tt]-It)<=.08&&S++}let $={},B=n.minPart??.12,Z=n.partRing??o.px(3,2);if(n.parts)for(let F of Object.keys(n.parts)){let D=n.parts[F];if(!D||D.w!==c||D.h!==f){$[F]={px:0,contrast:NaN,ok:!0,range:NaN};continue}let K=[],rt=c+2*Z,Mt=new Uint8Array(rt*(f+2*Z)),St=[[],[],[]],Nt=[[],[],[]];for(let tt=0;tt<f;tt++)for(let zt=0;zt<c;zt++){if(!D.bits[tt*c+zt]||!u(i+zt,l+tt))continue;let at=((l+tt)*r+i+zt)*4;St[0].push(t.data[at]),St[1].push(t.data[at+1]),St[2].push(t.data[at+2]),K.push(vr(t,at));for(let dt=-Z;dt<=Z;dt++)for(let vt=-Z;vt<=Z;vt++){let kt=zt+vt,$t=tt+dt,xt=($t+Z)*rt+kt+Z;if(Mt[xt]||!u(i+kt,l+$t)||(Mt[xt]=1,kt>=0&&$t>=0&&kt<c&&$t<f&&d[$t*c+kt]))continue;let Gt=((l+$t)*r+i+kt)*4;Nt[0].push(t.data[Gt]),Nt[1].push(t.data[Gt+1]),Nt[2].push(t.data[Gt+2])}}let It=tt=>Math.round(Jn(tt[0],.5))<<16|Math.round(Jn(tt[1],.5))<<8|Math.round(Jn(tt[2],.5)),At=St[0].length>=2&&Nt[0].length>=4?nc(It(St),It(Nt)):NaN;$[F]={px:St[0].length,contrast:At,ok:!(At<B),range:K.length?Jn(K,.9)-Jn(K,.1):NaN}}let A=[];if(x.length<8)A.push(`only ${x.length} figure px found in the box: pass o.mask (figureMask) or check the box`);else{(n.features??n.role==="hero")&&W>=fd&&(k<(n.minMark??.25)?A.push(`face: no eye with skin round it in the head (the top ${Math.round((n.headShare??.34)*100)} % of the figure; strongest dark mark ${k.toFixed(2)} < ${n.minMark??.25}): it reads as a blob (an eye in the outline colour on a lighter face patch: createBiped face: true, head share \u2265 0.3)`):S<8&&A.push(`face: the tone round the eye covers only ${S} px: the face is too small to read (head share \u2265 0.3, a shorter hair cap, createBiped face: true)`),I===I&&I<.15&&A.push(`head: its inside spans only ${I.toFixed(2)} in luma: hair, skin and eye are one value under this light (hair 2+ steps off the skin, a lighter face patch)`));for(let F of Object.keys($)){let D=$[F];D.ok||A.push(`part '${F}': only ${D.contrast.toFixed(2)} (colour distance) from what is behind it: it vanishes (contrastRamp(color, against), or a hue the background does not have)`)}R<.55&&A.push(`silhouette: only ${Math.round(R*100)} % of its edge stands \u2265 0.08 off what is beside it: it melts into the surroundings (darken the outline side away from the key, add a rim on the lit side, or move it off a same-value area)`),Y<.05&&R<.75&&A.push(`value: the figure (${O.toFixed(2)}) sits on the same value as its surroundings (${v.toFixed(2)}): step its ramps apart or put it on a lighter / darker area`),N<.1&&A.push(`form: the inside spans only ${N.toFixed(2)} in luma under this light: the key flattens it (a ramp with more value range, a lit edge, less ambient on it)`),j===j&&j<Math.max(.15,.5*H)&&A.push(`face: the darkest marks sit only ${j.toFixed(2)} under the skin (${H.toFixed(2)}): the eye and brow do not read (an eye in the outline colour, a brow mark, form tones turned to the light, characters.md \xA70.6)`),L===L&&L<.1&&A.push(`face: the skin (\xB1${L.toFixed(2)}) is the same value as the hair and top round it under this light: the head reads as one blob (hair 2+ steps darker, a top off the key's hue, characters.md \xA70.6)`)}return{ok:A.length===0,problems:A,px:x.length,edge:R,figLuma:O,bgLuma:v,sep:Y,range:N,faceLuma:V,faceMark:j,faceSep:L,faceSkin:q,visible:E,headMark:k,skinPx:S,headRange:I,parts:$}}var cd=Object.freeze({head:Object.freeze(["head","face","hair","hat","hood","ear","ears","beak","snout","jaw","horn","horns","brow","eye","eyes"]),legs:Object.freeze(["leg","legs","shoe","shoes","foot","feet","boot","boots","thigh","shin","knee","paw","paws","hoof","hooves"])});function a2(t){let e={},n=t.rig;for(let r of Object.keys(t.part)){let a=r.replace(/([a-z0-9])([A-Z])/g,"$1 $2").toLowerCase().split(/[^a-z]+/),o=n&&(n.head.includes(r)||n.face.includes(r))?"head":n&&(n.legs.includes(r)||n.feet.includes(r))?"legs":a.some(s=>cd.head.includes(s))?"head":a.some(s=>cd.legs.includes(s))?"legs":"body";(e[o]||(e[o]=[])).push(r)}return e}var ud=Object.freeze(["head","face"]),r2=Object.freeze(["hair","hat","hood","cap","helm","helmet"]),o2=12,i2=new Uint8Array(0);function s2(t){let e=t.rig,n=Object.keys(t.part),r=e&&Array.isArray(e.head)?n.filter(a=>e.head.includes(a)&&!ud.includes(a)):n.filter(a=>a.replace(/([a-z0-9])([A-Z])/g,"$1 $2").toLowerCase().split(/[^a-z]+/).some(o=>r2.includes(o)));return r.length?Js(t,r):null}function l2(t,e=ud){let n=e.filter(l=>t.part[l]!==void 0);if(!n.length)return null;let r=Js(t,n),a=t.G,o=a.bb,s=a.w,i=t.info;for(let l=0;l<r.h;l++)for(let c=0;c<r.w;c++){if(!r.bits[l*r.w+c])continue;let f=(l+o[1])*s+c+o[0],u=a.part[f];!i.flat[u]&&i.base[u]>i.dim[u]&&a.tone[f]===i.key0[u]&&(r.bits[l*r.w+c]=2)}return r}function hd(t,e={}){let n=[],r=Math.floor(e.camX??0),a=Math.floor(e.camY??0);for(let o of ji()){if(e.names&&!e.names.includes(o.name))continue;let s=Bi(o.name)?id(o.name):void 0,i={x:o.x-r,y:o.y-a,w:o.w,h:o.h},l={};if(e.roles&&e.roles[o.name]&&(l.role=e.roles[o.name]),s){l.mask=Js(s);let u=s.front<=t2,h=u?null:l2(s);h&&(l.face=h,l.over=s2(s)??{w:l.mask.w,h:l.mask.h,bits:i2}),u&&(l.features=!1)}let c=ld(t,i,l),f=[];if(s){let u=n2(s);f=u.notes;for(let h of u.problems)c.problems.push(h);u.problems.length&&(c.ok=!1)}if(s&&e.parts!==!1){let u=e.parts||a2(s),h={};for(let m of Object.keys(u)){let d=u[m].filter(g=>s.part[g]!==void 0);d.length&&(h[m]=Js(s,d))}Object.keys(h).length&&(c.parts=ld(t,i,{mask:l.mask,parts:h}).parts)}n.push({name:o.name,...c,notes:f})}return n}Kn();fn();var DT=Math.PI*2;function dd(t){let e=t.L??24,n=t.coat,r=t.belly??n,a=t.dark??n,o=(t.legs??.42)*e,s=(t.girth??.42)*e,i=(t.headSize??.17)*e,l=(t.neck??.18)*e,c=t.snout??.9,f=(t.earLen??.9)*i,u=t.ears??"up",h=(t.tailLen??.45)*e,m=Math.max(.8,(t.tailW??.05)*e),d=s/2,g=o+d*.75,y=Math.max(1,.055*e),M=Math.max(.9,.045*e),E=y*.8<3,x=E?2:1,p={},b=t.parts??{},w=xt=>{for(let Gt in b)(b[Gt].layer??"front")===xt&&(p[Gt]=b[Gt])};w("back"),p.earFar={ramp:n,dim:1},p.tail={ramp:n},p.legsFar={ramp:n,dim:x},p.pawsFar={ramp:a,dim:t.dark?x:x+1},E&&(p.legsMid={ramp:n,dim:1},p.pawsMid={ramp:a,dim:t.dark?1:2}),p.body={ramp:n},p.under={ramp:r,join:"body"},p.legsNear={ramp:n},p.pawsNear={ramp:a,dim:t.dark?0:2},w("body"),p.head={ramp:n},p.muzzle={ramp:r,join:"head"},p.earNear={ramp:n},w("head"),w("front");let T=Math.ceil(e*2.2)+14,O=Math.ceil(o+s+i*2+l+f)+14,v=Z0({size:[T,O],outline:t.outline,light:t.light??[-.6,-.8],parts:p,root:[T>>1,O-4]}),Y=v.part,N=ad({legs:4,stance:.68,halfStride:e*.13,lift:Math.max(1,e*.07),bob:1}),R=t.z??zn.ACTOR,j=_o({z:R,occ:0,emis:0,emisGI:null,outline:null,shade:"flat"}),L=_o({z:R-.004,occ:0,emis:0,emisGI:null,outline:null,shade:"flat"}),V=new Float64Array([R]),q=d*.6,U=i*.5,H={mode:"stand",stride:0,halfStride:e*.13,breath:0,ear:0,tail:0,head:0,look:0,blink:0,turn:1,dx:0,sy:1,yaw:NaN,feet:new Float64Array(8),pitch:0,lift:0},_={L:e,bodyU:0,bodyV:0,headU:0,headV:0,headR:i,tailU:0,tailV:0,backV:0},k={turn:1,dx:0,sy:1,yaw:NaN},S=new Float64Array(2),I=new Float64Array(4),W={x:0,y:0,h:1,on:!0},$={x:0,y:0,h:1,on:!1},B=new Float64Array(7),Z=Math.max(1,(g-d*.3-M-.2)*.54),A="stand",F=t.smooth===!0,D=Math.max(2*M,Math.min(2*M+3,2*q-1)),K={want:2,on:new Uint8Array(2),x:new Int32Array(2),y:new Int32Array(2),w:1,h:1},rt=new Float64Array([4,0,1]);v.rig={legs:E?["legsNear","legsFar","legsMid"]:["legsNear","legsFar"],feet:E?["pawsNear","pawsFar","pawsMid"]:["pawsNear","pawsFar"],face:["muzzle"],pairs:E?[["legsNear","legsFar"]]:[],eyes:K,v:rt,head:Object.keys(p).filter(xt=>xt==="head"||xt==="muzzle"||xt==="earNear"||xt==="earFar"||b[xt]&&b[xt].layer==="head")};let Mt=E?Y.legsMid:Y.legsFar,St=E?Y.pawsMid:Y.pawsFar;function Nt(){let xt=H;A=xt.mode,k.turn=xt.turn,k.dx=xt.dx,k.sy=xt.sy,k.yaw=xt.yaw,v.begin(k);let Gt=v.front<-.15;t.add&&t.add(v,_,"back");let Q=F?0:Math.round(xt.breath*Math.max(1,s*.04)),lt=F?xt.breath*Math.max(.5,s*.04):Q*.5,ht=0,ct=g,ot=0,ft=0,mt=0,wt=0;A==="walk"?(N.halfStride=xt.halfStride,rd(N,xt.stride),wt=N.body):A==="sit"?(ht=-.12*e,ct=o*.55+d,ot=.55):A==="lie"?ct=d*.95:A==="curl"?ct=d*1.05:A==="free"&&(wt=xt.lift,ot=xt.pitch);let jt=Math.round(wt);rt[0]=A==="stand"||A==="walk"||A==="free"?4:0,rt[1]=F?Math.abs(wt-jt):0,ct+=F?wt:jt;let nt=A==="curl"?e*.4:e*.5,Ct=(A==="curl"?d*1.15:d)+lt,C=ct+Q*.5;_.bodyU=ht,_.bodyV=ct,_.backV=C+Ct;let G=F?xt.head*.22*e:Math.round(xt.head*.22*e);if(A==="curl")ft=ht+nt*.72,mt=i*.95;else if(A==="lie")ft=ht+e*.5,mt=ct+d*.6+l*.7+G*.5;else if(A==="sit")ft=ht+e*.42,mt=ct+d*1.6+l+G;else if(A==="free"){let Et=e*.55+l*.35;ft=ht+Et*Math.cos(ot),mt=ct+d*.55+l+G+Et*Math.sin(ot)}else ft=ht+e*.55+l*.35,mt=ct+d*.55+l+G;if(ft+=F?xt.look*.5:Math.round(xt.look*.5),_.headU=ft,_.headV=mt,v.z(-i*.6),B[0]=ht,B[1]=ct,B[2]=nt,B[3]=ft,B[4]=mt,B[5]=xt.ear,B[6]=ot,tt(-1,Y.earFar),v.z(0),h>0){let Et=ht-nt*.92*Math.cos(ot),_t=ct+d*.25-nt*.92*Math.sin(ot)*.6;if(_.tailU=Et,_.tailV=_t,A==="curl")v.capsule(Et,d*.4,ht+nt*.1,m*.9,m,m*.9,Y.tail),v.capsule(ht+nt*.1,m*.9,ht+nt*.55+xt.tail*.6,m*.9,m*.9,m*.7,Y.tail);else{let Lt=(A==="sit"||A==="lie"?-.15:.55)+xt.tail*.35,Rt=Lt+.35+xt.tail*.3,Bt=Et-Math.cos(Lt)*h*.5,qt=_t+Math.sin(Lt)*h*.5;A==="sit"||A==="lie"?v.capsule(Et,_t,Et-h*.45,m+.3,m,m*.8,Y.tail):(v.capsule(Et,_t,Bt,qt,m,m*.9,Y.tail),v.capsule(Bt,qt,Bt-Math.cos(Rt)*h*.5,qt+Math.sin(Rt)*h*.5,m*.9,m*.6,Y.tail))}}(v.turn<0?-v.turn:v.turn)>.34?zt(1,Y.legsFar,Y.pawsFar):zt(1,Mt,St),Gt&&At(A),v.z(0),v.solid(.95*d/nt),v.ellipse(ht,C,nt,Ct,Y.body,ot),A!=="curl"&&v.ellipse(ht+nt*.15,ct-Ct*.55,nt*.6,Ct*.4,Y.under,ot),(A==="sit"||A==="lie")&&v.ellipse(ht-nt*.6,Math.max(d*.8,ct-d*.4),d*.9,d*.85,Y.body),v.solid(0),zt(0,Y.legsNear,Y.pawsNear),t.add&&t.add(v,_,"body"),Gt||At(A),t.add&&t.add(v,_,"head"),t.add&&t.add(v,_,"front"),v.finish();let ut=e>=28?2:1;v.z(U),v.at(ft+i*.45,mt+i*.12,S),W.x=Math.floor(S[0]),W.y=Math.floor(S[1]),W.h=ut,W.on=!Gt&&v.depth(i*.7,U)>.05*i,v.z(-U),v.at(ft+i*.45,mt+i*.12,S),$.x=Math.floor(S[0]),$.y=Math.floor(S[1]),$.h=ut,$.on=!Gt&&v.front>.2&&v.depth(i*.7,-U)>.05*i&&$.x!==W.x,K.on[0]=W.on?1:0,K.on[1]=$.on?1:0,K.x[0]=W.x,K.y[0]=W.y,K.x[1]=$.x,K.y[1]=$.y,K.h=ut,v.z(0);let Dt=i*c;v.at(ft+i*.4+Dt+i*.25,mt-i*.35,S),It.x=Math.floor(S[0]),It.y=Math.floor(S[1]),It.on=!Gt}let It={x:0,y:0,on:!0};function At(xt){let Gt=B[0],Q=B[1],lt=B[2],ht=B[3],ct=B[4];v.z(0),xt!=="curl"&&v.capsule(Gt+lt*.7*(xt==="free"?Math.cos(B[6]):1),Q+d*.25+(xt==="free"?Math.sin(B[6])*lt*.7:0),ht-i*.2,ct-i*.2,d*.62,i*.7,Y.body);let ot=i*c,ft=v.front<-.2;ot>.3&&ft&&v.capsule(ht+i*.4,ct-i*.3,ht+i*.4+ot,ct-i*.45,i*.55,i*.42,Y.muzzle),v.solid(.95),v.ellipse(ht,ct,i*1.05,i*(xt==="curl"?.85:1),Y.head),v.solid(0),ot>.3&&!ft&&v.capsule(ht+i*.4,ct-i*.3,ht+i*.4+ot,ct-i*.45,i*.55,i*.42,Y.muzzle),v.z(i*.6),tt(1,Y.earNear),v.z(0)}function tt(xt,Gt){if(u==="none")return;let Q=B[3],lt=B[4],ht=B[5],ct=Q-i*(xt>0?.1:.35),ot=lt+i*.7,ft=ht*.6;u==="up"?v.capsule(ct,ot,ct-i*.25-ft*i*.4,ot+f,i*.32,i*.12,Gt):u==="round"?v.ellipse(ct-i*.1,ot+i*.25,i*.42,i*.38,Gt):v.capsule(ct,ot,ct-i*.35,ot-f*(.8-ft*.4),i*.32,i*.26,Gt)}function zt(xt,Gt,Q){let lt=A,ht=B[0],ct=B[1],ot=B[2],ft=v.front<0?-v.front:v.front;if(lt==="curl"){v.z(xt?-q:q),v.capsule(ht+ot*.45,M+.2,ht+ot*.75,M+.2,M*1.1,M,Q);return}for(let mt=0;mt<2;mt++){let wt=mt*2+xt,jt=mt===0,nt=(xt?-q:q)+(jt?.5:-.5);v.z(nt);let Ct=jt?ht+ot*.55:ht-ot*.55,C=ct-d*.3,G=Ct,ut=M+.2;if(lt==="free"){let Et=H.feet,_t=Math.cos(B[6]),Lt=Math.sin(B[6]),Rt=(jt?1:-1)*ot*.55;G+=Et[wt*2]+(xt?-.5:.5),ut+=Et[wt*2+1],Ct=ht+Rt*_t,C=ct-d*.3+Rt*Lt,v.limb(Ct,C,G,ut,Z,Z,jt?1:-1,y*(jt?1:1.25),y*.8,y*.7,Gt),at(v.joint.eu,v.joint.ev,Q,ft);continue}if(lt==="walk"?(G+=N.u[wt]+(xt?-.5:.5),ut+=N.v[wt]):lt==="stand"&&(G+=(xt?-.04:.04)*e*(jt?1:-1)),lt==="sit")if(jt)Ct=ht+ot*.35,C=ct,G=Ct+e*.06;else{v.capsule(ht-ot*.35,M+.2,ht-ot*.05,M+.2,M*1.1,M,Q);continue}else if(lt==="lie"){jt&&(v.capsule(ht+ot*.5,y,ht+ot*1.05+(xt?-1:0),M,y,M,Gt),v.capsule(ht+ot*1+(xt?-1:0),M,ht+ot*1.15+(xt?-1:0),M,M,M,Q));continue}let Dt=Math.max(1,(C-ut)*.54);v.limb(Ct,C,G,ut,Dt,Dt,jt?1:-1,y*(jt?1:1.25),y*.8,y*.7,Gt),at(v.joint.eu,v.joint.ev,Q,ft)}}function at(xt,Gt,Q,lt){v.capsule(xt,Gt,xt+M*.8,Gt-.2,M,M,Q),lt>.75&&(v.solid(D/(2.8*M)),v.ellipse(xt+M*.4,Gt-.1,M*1.4,M,Q),v.solid(0))}function dt(xt,Gt,Q,lt){!H.blink&&A!=="curl"?xt.rect(Gt+lt.x,Q+lt.y,1,lt.h,t.outline):xt.rect(Gt+lt.x-1,Q+lt.y+lt.h-1,2,1,t.outline)}function vt(xt,Gt,Q,lt,ht){let ct=Math.round(Gt),ot=Math.round(Q),ft=xt.batch,mt=lt===void 0?R:lt;mt!==V[0]&&(V[0]=mt,j.z=mt,L.z=mt-.004),ft.style(j),v.draw(ft,ct,ot),ft.style(L),W.on&&dt(ft,ct,ot,W),$.on&&dt(ft,ct,ot,$),c*i>.3&&It.on&&ft.rect(ct+It.x,ot+It.y,1,1,t.outline),t.shadow!==!1&&xt.fx&&Q0(xt.fx,ct,ot,e*1.05,mt+.004,0,.5,3,0,t.shadow==="full");let wt=ht??t.name;wt&&ec(wt,v,ct,ot,xt.time??0)}return{pose:H,J:_,fig:v,part:Y,build:Nt,draw:vt,at:(xt,Gt,Q)=>v.at(xt,Gt,Q),bounds:(xt,Gt)=>v.bounds(Math.round(xt),Math.round(Gt),I),eye:W,eyeFar:$,L:e,styles:{fig:j,eye:L}}}Kn();fn();fe();var $T=Math.PI*2;var HT=new Float64Array(2);var YT=Math.PI*2,KT=Object.freeze({});var QT=Object.freeze({});fe();Kn();fn();var M6=Math.PI*2,w6=Object.freeze(["idle","run","anticipate","rise","apex","fall","land","climb"]);var g6=new Uint8Array([0,1,2,3,3,3,4,5]);var b6=Object.freeze(["idle","travel","air","land","slide","wall","climb","sit","swim"]),c2=Object.freeze({PHASE:0,CLIMB:1,AIRK:2,LANDK:3,SPEEDK:4,TIME:5,SWIM:9,K:10,STRIDE:11,TURN:12});fe();var S6=Math.PI*2,f2=8,u2=9,h2=10,d2=11,m2=12,p2=13,x2=14,E6=Object.freeze({FEET:0,PITCH:f2,LIFT:u2,SY:h2,TAIL:d2,HEAD:m2,EAR:p2,SIZE:x2});var O6=Math.PI*2,N6=Object.freeze(["sine","linear","hold","bounce","in","out"]);var y2=Object.freeze({left:"\u25C0",right:"\u25B6",up:"\u25B2",down:"\u25BC",arrowL:"\u2190",arrowR:"\u2192",arrowU:"\u2191",arrowD:"\u2193",heart:"\u2665",bolt:"\u26A1",diamond:"\u25C6",dot:"\u2022",ellipsis:"\u2026",times:"\xD7",check:"\u2713",cursor:"\uE002"});var M2={A:".###./#...#/#...#/#####/#...#/#...#/#...#",B:"####./#...#/#...#/####./#...#/#...#/####.",C:".####/#..../#..../#..../#..../#..../.####",D:"####./#...#/#...#/#...#/#...#/#...#/####.",E:"#####/#..../#..../####./#..../#..../#####",F:"#####/#..../#..../####./#..../#..../#....",G:".####/#..../#..../#.###/#...#/#...#/.####",H:"#...#/#...#/#...#/#####/#...#/#...#/#...#",I:"###/.#./.#./.#./.#./.#./###",J:"..###/...#./...#./...#./...#./#..#./.##..",K:"#...#/#..#./#.#../##.../#.#../#..#./#...#",L:"#..../#..../#..../#..../#..../#..../#####",M:"#...#/##.##/#.#.#/#.#.#/#...#/#...#/#...#",N:"#...#/##..#/##..#/#.#.#/#..##/#..##/#...#",O:".###./#...#/#...#/#...#/#...#/#...#/.###.",P:"####./#...#/#...#/####./#..../#..../#....",Q:".###./#...#/#...#/#...#/#.#.#/#..#./.##.#",R:"####./#...#/#...#/####./#.#../#..#./#...#",S:".####/#..../#..../.###./....#/....#/####.",T:"#####/..#../..#../..#../..#../..#../..#..",U:"#...#/#...#/#...#/#...#/#...#/#...#/.###.",V:"#...#/#...#/#...#/#...#/.#.#./.#.#./..#..",W:"#...#/#...#/#...#/#.#.#/#.#.#/#.#.#/.#.#.",X:"#...#/#...#/.#.#./..#../.#.#./#...#/#...#",Y:"#...#/#...#/.#.#./..#../..#../..#../..#..",Z:"#####/....#/...#./..#../.#.../#..../#####",0:".###./#...#/#..##/#.#.#/##..#/#...#/.###.",1:".#./##./.#./.#./.#./.#./###",2:".###./#...#/....#/...#./..#../.#.../#####",3:"####./....#/....#/.###./....#/....#/####.",4:"...#./..##./.#.#./#..#./#####/...#./...#.",5:"#####/#..../####./....#/....#/#...#/.###.",6:".###./#..../#..../####./#...#/#...#/.###.",7:"#####/....#/...#./...#./..#../..#../..#..",8:".###./#...#/#...#/.###./#...#/#...#/.###.",9:".###./#...#/#...#/.####/....#/....#/.###.",".":"./././././#/#",",":"./././././#/#/#",":":"./#/#/././#/#",";":"./#/#/././#/#/#","!":"#/#/#/#/#/./#","?":".###./#...#/....#/..##./..#../...../..#..","'":"#/#",'"':"#.#/#.#","-":"..../..../..../####","+":"...../..#../..#../#####/..#../..#..","/":"....#/....#/...#./..#../.#.../#..../#....","\\":"#..../#..../.#.../..#../...#./....#/....#","(":".#/#./#./#./#./#./.#",")":"#./.#/.#/.#/.#/.#/#.","[":"##/#./#./#./#./#./##","]":"##/.#/.#/.#/.#/.#/##","%":"##..#/##.#./...#./..#../.#.../.#.##/#..##","#":".#.#./.#.#./#####/.#.#./#####/.#.#./.#.#.","*":"...../#.#.#/.###./#####/.###./#.#.#","=":"..../..../####/..../####","<":"...#/..#./.#../#.../.#../..#./...#",">":"#.../.#../..#./...#/..#./.#../#...",_:"...../...../...../...../...../...../#####","`":"#./.#","{":".##/.#./.#./#../.#./.#./.##","}":"##./.#./.#./..#/.#./.#./##.","&":".##../#..#./#..#./.##../#.#.#/#..#./.##.#","@":".###./#...#/#.###/#.#.#/#.###/#..../.####",$:"..#../.####/#.#../.###./..#.#/####./..#..","~":"...../...../.#..#/#.##.","^":".#./#.#","|":"#/#/#/#/#/#/#","\u25C0":"...#/..##/.###/####/.###/..##/...#","\u25B6":"#.../##../###./####/###./##../#...","\u25B2":"......./...#.../..###../.#####./#######","\u25BC":"......./......./#######/.#####./..###../...#...","\u2190":"...../..#../.#.../#####/.#.../..#..","\u2192":"...../..#../...#./#####/...#./..#..","\u2191":"..#../.###./#.#.#/..#../..#../..#../..#..","\u2193":"..#../..#../..#../..#../#.#.#/.###./..#..","\u2665":"......./.##.##./#######/#######/.#####./..###../...#...","\u26A1":"...##/..##./.##../#####/..##./.##../##...","\uE002":"#..../##.../###../####./###../##.../#....","\u25C6":"...../..#../.###./#####/.###./..#..","\u2022":".../.../.#./###/.#.","\u2026":"...../...../...../...../...../...../#.#.#","\xD7":".../.../#.#/.#./#.#","\u2713":"...../....#/...#./#.#../.#...","\u2013":"...../...../...../#####","\u2014":"......./......./......./#######","\u2018":".#/##","\u2019":"##/#.","\u201C":".#.#/####","\u201D":"####/#.#.","\xB0":".#./#.#/.#.","\xB7":"./././#","\u2212":"..../..../..../####","\xF7":"...../..#../...../#####/...../..#..","\xB1":"...../..#../..#../#####/..#../..#../#####"},w2={a:".##./#..#/####/#..#/#..#",b:"###./#..#/###./#..#/###.",c:".###/#.../#.../#.../.###",d:"###./#..#/#..#/#..#/###.",e:"####/#.../###./#.../####",f:"####/#.../###./#.../#...",g:".###/#.../#.##/#..#/.###",h:"#..#/#..#/####/#..#/#..#",i:"#/#/#/#/#",j:"..#/..#/..#/#.#/.#.",k:"#..#/#.#./##../#.#./#..#",l:"#../#../#../#../###",m:"#...#/##.##/#.#.#/#...#/#...#",n:"#..#/##.#/#.##/#..#/#..#",o:".##./#..#/#..#/#..#/.##.",p:"###./#..#/###./#.../#...",q:".##./#..#/#..#/#.#./.#.#",r:"###./#..#/###./#.#./#..#",s:".###/#.../.##./...#/###.",t:"###/.#./.#./.#./.#.",u:"#..#/#..#/#..#/#..#/.##.",v:"#...#/#...#/.#.#./.#.#./..#..",w:"#...#/#...#/#.#.#/#.#.#/.#.#.",x:"#..#/#..#/.##./#..#/#..#",y:"#.#/#.#/.#./.#./.#.",z:"####/...#/.##./#.../####"},g2={M:"##...##/###.###/#######/##.#.##/##...##/##...##/##...##",N:"##..##/###.##/###.##/######/##.###/##.###/##..##",W:"##...##/##...##/##...##/##.#.##/##.#.##/#######/.##.##.",X:"##..##/##..##/.####./..##../.####./##..##/##..##",K:"##..##/##.##./####../###.../####../##.##./##..##",V:"##..##/##..##/##..##/##..##/.####./.####./..##..",Y:"##..##/##..##/.####./..##../..##../..##../..##..",Z:"######/...###/...##./..##../.##.../###.../######",0:".####./##..##/##.###/######/###.##/##..##/.####.",2:".####./##..##/....##/...##./..##../.##.../######",4:"...##./..###./.####./##.##./######/...##./...##.",7:"######/....##/...##./...##./..##../..##../..##..","%":"##..##/##.##./...##./..##../.##.../.##.##/##..##","#":".##.##./.##.##./#######/.##.##./#######/.##.##./.##.##.","*":"....../#.##.#/.####./######/.####./#.##.#","/":"....##/....##/...##./..##../.##.../##..../##....","?":".####./##..##/....##/...##./..##../....../..##..","&":".###../##.##./##.##./.###../##.###/##.##./.###.#","@":".####./##..##/##.###/##.#.#/##.###/##..../.#####","\u2665":"......./.##.##./#######/#######/.#####./..###../...#...","\u26A1":"...###/..###./.###../######/..###./.###../###...","\u25C0":"...#/..##/.###/####/.###/..##/...#","\u25B6":"#.../##../###./####/###./##../#...","\u25B2":"......./...#.../..###../.#####./#######","\u25BC":"......./......./#######/.#####./..###../...#...","\uE002":"#..../##.../###../####./###../##.../#....","\u25C6":"...../..#../.###./#####/.###./..#..","\u2713":"....../....##/...##./##.##./.###../..#...","\u2026":"......../......../......../......../......../##.##.##/##.##.##","\xB0":".##./#..#/#..#/.##."},b2={A:".#./#.#/###/#.#/#.#",B:"##./#.#/##./#.#/##.",C:".##/#../#../#../.##",D:"##./#.#/#.#/#.#/##.",E:"###/#../##./#../###",F:"###/#../##./#../#..",G:".##/#../#.#/#.#/.##",H:"#.#/#.#/###/#.#/#.#",I:"#/#/#/#/#",J:"..#/..#/..#/#.#/.#.",K:"#.#/#.#/##./#.#/#.#",L:"#../#../#../#../###",M:"#...#/##.##/#.#.#/#...#/#...#",N:"#..#/##.#/#.##/#..#/#..#",O:".#./#.#/#.#/#.#/.#.",P:"##./#.#/##./#../#..",Q:".#./#.#/#.#/#.#/.##",R:"##./#.#/##./#.#/#.#",S:".##/#../.#./..#/##.",T:"###/.#./.#./.#./.#.",U:"#.#/#.#/#.#/#.#/###",V:"#.#/#.#/#.#/#.#/.#.",W:"#...#/#...#/#.#.#/#.#.#/.#.#.",X:"#.#/#.#/.#./#.#/#.#",Y:"#.#/#.#/.#./.#./.#.",Z:"###/..#/.#./#../###",0:"###/#.#/#.#/#.#/###",1:".#/##/.#/.#/.#",2:"##./..#/.#./#../###",3:"##./..#/.#./..#/##.",4:"#.#/#.#/###/..#/..#",5:"###/#../##./..#/##.",6:".##/#../###/#.#/###",7:"###/..#/.#./.#./.#.",8:"###/#.#/###/#.#/###",9:"###/#.#/###/..#/##.",".":"./././#",",":"./././#/#",":":"./#/./#","!":"#/#/#/./#","?":"##./..#/.#./.../.#.","-":".../.../###","+":".../.#./###/.#.","/":"..#/..#/.#./#../#..","(":".#/#./#./#./.#",")":"#./.#/.#/.#/#.","'":"#/#","%":"#.#/..#/.#./#../#.#","=":".../###/.../###","<":"..#/.#./#../.#./..#",">":"#../.#./..#/.#./#..","[":"##/#./#./#./##","]":"##/.#/.#/.#/##",_:".../.../.../.../###","*":".../#.#/.#./#.#","\u25C0":"..#/.##/###/.##/..#","\u25B6":"#../##./###/##./#..","\u25B2":"...../..#../.###./#####","\u25BC":"...../#####/.###./..#..","\u2665":"#.#/###/###/.#.","\u26A1":"..#/.#./###/.#./#..","\u25C6":".../.#./###/.#.","\u2022":".../.../#","\xD7":".../#.#/.#./#.#","\u2713":".../..#/#.#/.#.","\uE002":"#../##./###/##./#..",'"':"#.#/#.#","#":"#.#/###/#.#/###/#.#",$:".##/##./.#./.##/##.","&":".#./#.#/.#./#.#/.##",";":"./#/./#/#","@":".##./#..#/#.##/#.../.###","\\":"#../#../.#./..#/..#","^":".#./#.#","`":"#./.#","{":".#/.#/#./.#/.#","|":"#/#/#/#/#","}":"#./#./.#/#./#.","~":"..../..../.#.#/#.#.","\u2190":"..#../.#.../#####/.#.../..#..","\u2192":"..#../...#./#####/...#./..#..","\u2191":"..#../.###./#.#.#/..#../..#..","\u2193":"..#../..#../#.#.#/.###./..#..","\u2026":"...../...../...../...../#.#.#","\u2013":"..../..../####","\u2014":"....../....../######","\u2018":".#/##","\u2019":"##/#.","\u201C":".#.#/####","\u201D":"####/#.#.","\xB0":".#./#.#/.#.","\xB7":"././#","\u2212":".../.../###","\xF7":".#./.../###/.../.#.","\xB1":".#./###/.#./.../###"},_2={"\u201A":",","\u201E":'"',"\u2032":"'","\u2033":'"',"\u2010":"-","\u2011":"-","\u2012":"-","\u2015":"\u2014","\u2039":"<","\u203A":">","\xAB":"<","\xBB":">","\u2715":"\xD7","\u2716":"\xD7","\u2219":"\xB7","\xB4":"'",\u02BC:"\u2019"};function rc(t,e){t.set(160,{bits:null,w:0,h:0,adv:e,yo:0});for(let[n,r]of Object.entries(_2)){let a=t.get(r.charCodeAt(0));a&&!t.has(n.charCodeAt(0))&&t.set(n.charCodeAt(0),a)}}function io(t,e=0){let n=t.split("/"),r=0;for(let i of n)i.length>r&&(r=i.length);let a=0;for(;a<n.length-1&&!n[a].includes("#");)a++;let o=n.length-a,s=new Uint8Array(r*o);for(let i=0;i<o;i++){let l=n[a+i];for(let c=0;c<l.length;c++)l.charCodeAt(c)===35&&(s[i*r+c]=1)}return{bits:s,w:r,h:o,adv:r+1,yo:e+a}}function v2(t){let e=t.w+1,n=t.h,r=t.bits,a=new Uint8Array(e*n);for(let o=0;o<n;o++)for(let s=0;s<t.w;s++)r[o*t.w+s]&&(a[o*e+s]=1,a[o*e+s+1]=1);return{bits:a,w:e,h:n,adv:e+1,yo:t.yo}}function so(t,e,n){for(let r of t.split(" "))r.length===2&&n.set(r.charCodeAt(0)<<16|r.charCodeAt(1),e)}var ac="LT LV LY TA AT AV VA AY YA TJ FA PA FJ PJ VJ YJ WA AW T. T, Y. Y, V. V, P. P, F. F, W. W, 7. 7, L' A' 'A /A A\\ T- -T Y- -Y",k2="lt lv ly ta at av va ay ya tj fa pa fj pj Ta Tc Td Te Tg To Tq Ts Va Ya Fa Pa Ty Tu Tr Tm Tn t. t, y. y, v. v, p. p, f. f, r. r,";function A2(){let t=new Map;for(let[n,r]of Object.entries(M2))t.set(n.charCodeAt(0),io(r));for(let[n,r]of Object.entries(w2))t.set(n.charCodeAt(0),io(r,2));let e=new Map;return so(ac,-1,e),so(k2,-1,e),so("L'",-2,e),rc(t,4),{name:"ui",height:7,lineHeight:10,space:4,glyphs:t,kern:e,missing:io("####/#..#/#..#/#..#/#..#/#..#/####"),scale:1}}function T2(t){let e=new Map;for(let[r,a]of t.glyphs)r>=97&&r<=122||e.set(r,v2(a));for(let[r,a]of Object.entries(g2))e.set(r.charCodeAt(0),io(a));for(let r=97;r<=122;r++)e.set(r,e.get(r-32));let n=new Map;return so(ac,-1,n),so(ac.toLowerCase(),-1,n),rc(e,5),{name:"bold",height:7,lineHeight:11,space:5,glyphs:e,kern:n,missing:io("#####/#...#/#...#/#...#/#...#/#...#/#####"),scale:1}}function S2(){let t=new Map;for(let[n,r]of Object.entries(b2))t.set(n.charCodeAt(0),io(r));for(let n=97;n<=122;n++)t.set(n,t.get(n-32));let e=new Map;return so("LT LY LV TA AT TJ",-1,e),so("lt ly lv ta at tj",-1,e),rc(t,3),{name:"tiny",height:5,lineHeight:7,space:3,glyphs:t,kern:e,missing:io("###/#.#/#.#/#.#/###"),scale:1}}var oc=A2(),md=T2(oc),pd=S2();fe();function ic(t){return Math.max(1,Math.round(Me(t).k))}var xd=new WeakMap;function yd(t,e=ic(t)){let n=Math.max(1,Math.round(e));if(n===1)return t;let r=xd.get(t);r||xd.set(t,r=new Map);let a=r.get(n);return a||(a={unit:n,base:t,get width(){return Math.floor((t.width??Rn().w)/n)},get height(){return Math.floor((t.height??Rn().h)/n)},rect:(o,s,i,l,c,f)=>t.rect(o*n,s*n,i*n,l*n,c,f),px:(o,s,i,l)=>t.rect(Math.round(o)*n,Math.round(s)*n,n,n,i,l),bitmap:(o,s,i,l,c,f,u,h=1)=>t.bitmap(o,s,i,Math.round(l)*n,Math.round(c)*n,f,u,h*n),clip:(o,s,i,l)=>t.clip(o*n,s*n,i*n,l*n),unclip:()=>t.unclip()},r.set(n,a)),a}var Md=Object.freeze({ink:789518,fill:1842208,fillAlpha:.94,cell:2500139,frame:9211028,frameLo:5921378,inner:1118484,text:14606050,textHi:16777215,textDim:10132130,textOff:6052964,accent:13684952,barFrom:6974066,barTo:11842748,ghost:15790320,keyCap:12895436,keyLip:8026754,keyLegend:1842208});function F2(t={}){let e={...Md,...t},n={window:{fill:e.fill,fillAlpha:e.fillAlpha,frame:e.frame,frameLo:e.frameLo,inner:e.inner,cut:1,ornament:!0,accent:e.accent},tag:{fill:e.fill,fillAlpha:e.fillAlpha,frame:e.frame,frameLo:e.frameLo,inner:null,cut:1},cell:{fill:e.cell,frame:e.frameLo,inner:null,cut:1},strip:{fill:e.fill,fillAlpha:Math.min(e.fillAlpha,.86),frame:e.frame,frameLo:e.frame,inner:null,cut:0},...t.panels??{}};return{...e,font:t.font??oc,fontBold:t.fontBold??md,fontTiny:t.fontTiny??pd,shadow:t.shadow===void 0?e.ink:t.shadow,panels:n,keyLabels:{left:"\u2190",right:"\u2192",up:"\u2191",down:"\u2193",confirm:"Z",cancel:"X",pause:"ESC",...t.keyLabels??{}},actions:{up:"up",down:"down",left:"left",right:"right",confirm:"confirm",cancel:"cancel",...t.actions??{}},cursor:t.cursor??"\uE002"}}var dS=F2();function Xi(t,e={}){let n=t.split("/"),r=n.length,a=0;for(let i of n)i.length>a&&(a=i.length);let o=new Map;for(let i=0;i<r;i++){let l=n[i];for(let c=0;c<l.length;c++){let f=l[c];if(f==="."||f===" ")continue;let u=o.get(f);u||(u=new Uint8Array(a*r),o.set(f,u)),u[i*a+c]=1}}let s=[];for(let[i,l]of o){let c=e[i]!==void 0?e[i]:e["#"]!==void 0?e["#"]:Md.text;s.push({bits:l,color:c})}return{w:a,h:r,layers:s}}var mS=Object.freeze({heart:Xi(".##.##./#######/#######/.#####./..###../...#..."),diamond:Xi("..#../.###./#####/.###./..#.."),more:Xi("#####/.###./..#.."),cursor:Xi("#.../##../###./####/###./##../#..."),marker:Xi(".###./#####/##.##/#####/.###.")});fe();var sc=new WeakMap;function wd(t){return!!t&&typeof t.startRendering=="function"}function xe(t,e){let n=e.context;if(!wd(n)){t.connect(e);return}let r=sc.get(e);if(!r){sc.set(e,e),t.connect(e);return}let a=n.createGain();a.connect(r),t.connect(a),sc.set(e,a)}var gd=new WeakMap;function _d(t){let e=gd.get(t);if(e)return e;let n=Math.floor(t.sampleRate);e=t.createBuffer(1,n,t.sampleRate);let r=e.getChannelData(0),a=za(24301);for(let o=0;o<n;o++)r[o]=a()*2-1;return gd.set(t,e),e}function on(t,e,n,r,a,o,s,i,l=.004){let c=t.createOscillator(),f=t.createGain();return c.type=n,c.frequency.setValueAtTime(Math.max(1,a),r),o!==a&&c.frequency.exponentialRampToValueAtTime(Math.max(1,o),r+s),f.gain.setValueAtTime(0,r),f.gain.linearRampToValueAtTime(i,r+l),f.gain.exponentialRampToValueAtTime(8e-4,r+s),xe(c,f),xe(f,e),c.start(r),c.stop(r+s+.02),c}function Dn(t,e,n,r,a,o,s,i,l,c=.003,f=0){let u=t.createBufferSource(),h=t.createBiquadFilter(),m=t.createGain();u.buffer=_d(t),u.loop=!0,h.type=n,h.Q.value=s,h.frequency.setValueAtTime(Math.max(10,a),r),o!==a&&h.frequency.exponentialRampToValueAtTime(Math.max(10,o),r+i),m.gain.setValueAtTime(0,r),m.gain.linearRampToValueAtTime(l,r+c),m.gain.exponentialRampToValueAtTime(8e-4,r+i),xe(u,h),xe(h,m),xe(m,e),u.start(r,f%.9),u.stop(r+i+.02)}var fc={jump(t,e,n,r,a){return on(t,e,"square",n,250*r,540*r,.1,.1*a),on(t,e,"triangle",n,500*r,1080*r,.08,.1*a),.12},land(t,e,n,r,a){return on(t,e,"sine",n,130*r,48*r,.14,.5*a,.002),Dn(t,e,"lowpass",n,900,220,.7,.07,.22*a),.16},land_hard(t,e,n,r,a){return on(t,e,"sine",n,110*r,36*r,.24,.7*a,.002),Dn(t,e,"lowpass",n,1600,180,.7,.16,.4*a),.26},whoosh(t,e,n,r,a){return Dn(t,e,"bandpass",n,700*r,3200*r,1.4,.17,.5*a,.03,.31),.19},hit(t,e,n,r,a){return Dn(t,e,"highpass",n,900,2400,.7,.07,.42*a,.001,.12),on(t,e,"square",n,210*r,80*r,.09,.22*a,.001),on(t,e,"sine",n,95*r,50*r,.12,.4*a,.001),.13},hurt(t,e,n,r,a){let o=on(t,e,"sawtooth",n,330*r,110*r,.28,.2*a,.004),s=t.createOscillator(),i=t.createGain();return s.frequency.value=28,i.gain.value=26,xe(s,i),i.connect(o.frequency),s.start(n),s.stop(n+.3),Dn(t,e,"bandpass",n,1200,400,1,.16,.22*a,.002,.5),.3},pickup(t,e,n,r,a){return on(t,e,"sine",n,1175*r,1175*r,.22,.2*a,.002),on(t,e,"sine",n+.06,1760*r,1760*r,.32,.2*a,.002),on(t,e,"triangle",n+.06,3520*r,3520*r,.14,.05*a,.002),.4},ignite(t,e,n,r,a){return Dn(t,e,"bandpass",n,240,2600,.9,.55,.45*a,.12,.2),on(t,e,"sine",n,196*r,392*r,.7,.22*a,.15),on(t,e,"sine",n+.22,784*r,784*r,.5,.12*a,.01),on(t,e,"sine",n+.3,1175*r,1175*r,.5,.1*a,.01),.85},ui_move(t,e,n,r,a){return on(t,e,"triangle",n,700*r,700*r,.045,.22*a,.002),.06},ui_select(t,e,n,r,a){return on(t,e,"triangle",n,660*r,660*r,.06,.22*a,.002),on(t,e,"triangle",n+.055,990*r,990*r,.12,.22*a,.002),.19},ui_back(t,e,n,r,a){return on(t,e,"triangle",n,560*r,560*r,.06,.2*a,.002),on(t,e,"triangle",n+.055,392*r,392*r,.12,.2*a,.002),.19},dash(t,e,n,r,a){return Dn(t,e,"bandpass",n,500,2600,.8,.2,.5*a,.012,.66),on(t,e,"sawtooth",n,420*r,140*r,.16,.08*a,.004),.22},step(t,e,n,r,a){return Dn(t,e,"lowpass",n,1400*r,500*r,.8,.045,.22*a,.001,.4),.05},blip(t,e,n,r,a){return on(t,e,"square",n,440*r,420*r,.04,.09*a,.002),.05},error(t,e,n,r,a){return on(t,e,"square",n,150*r,140*r,.07,.14*a,.002),on(t,e,"square",n+.1,120*r,110*r,.1,.14*a,.002),.22},death(t,e,n,r,a){return on(t,e,"sawtooth",n,420*r,55*r,.9,.2*a,.006),on(t,e,"sine",n,210*r,40*r,.9,.3*a,.006),Dn(t,e,"lowpass",n,3e3,200,.7,.7,.25*a,.01,.05),.95},splash(t,e,n,r,a){return Dn(t,e,"lowpass",n,3800*r,500*r,.6,.36,.45*a,.006,.77),on(t,e,"sine",n,300*r,90*r,.12,.2*a,.002),.4},growl(t,e,n,r,a){let o=on(t,e,"sawtooth",n,90*r,60*r,.6,.3*a,.05),s=t.createOscillator(),i=t.createGain();return s.frequency.value=17,i.gain.value=14,xe(s,i),i.connect(o.frequency),s.start(n),s.stop(n+.62),Dn(t,e,"lowpass",n,500,260,1,.5,.2*a,.05,.6),.62},explosion(t,e,n,r,a){return Dn(t,e,"lowpass",n,2400*r,120*r,.8,.9,.7*a,.004,.1),on(t,e,"sine",n,90*r,30*r,.7,.8*a,.003),Dn(t,e,"highpass",n,2500,1200,.7,.08,.3*a,.001,.45),.95},generic(t,e,n,r,a){return on(t,e,"sine",n,520*r,480*r,.08,.2*a,.003),.1}},bS=Object.freeze(Object.keys(fc)),bd={land_soft:["land",1],land_heavy:["land_hard",1],double_jump:["jump",1.5],wall_jump:["jump",1.18],swing:["whoosh",1],swish:["whoosh",1.2],throw:["whoosh",1.3],flap:["whoosh",.6],gust:["whoosh",.4],footstep:["step",1],footstep_stone:["step",1.2],footstep_metal:["step",1.6],footstep_wood:["step",1],footstep_soft:["step",.8],footstep_water:["splash",2.2],ladder_step:["step",1.4],break:["hit",.8],smash:["hit",.7],crumble:["hit",.6],coin:["pickup",1.2],save:["pickup",.75],power_on:["ignite",1],power_up:["ignite",1.3],ui_pause:["ui_select",.75],ui_open:["ui_select",1.25],ui_close:["ui_back",1],splash_in:["splash",1],splash_out:["splash",1.3],drip:["pickup",2.2],thunder:["explosion",.5],boom:["explosion",1],roar:["growl",.8],creak:["growl",1.8]};var L2=[[/step|foot/,"step",1],[/jump|bounce|boing|hop/,"jump",1],[/land|thud|drop/,"land",1],[/explo|boom|blast|thunder/,"explosion",1],[/swing|whip|swish|whoosh|throw|gust|flap|puff|vent|slash|swipe/,"whoosh",1],[/hit|smash|break|clank|fire|impact|punch|slam|knock/,"hit",1],[/hurt|pain|damage/,"hurt",1],[/pickup|chime|coin|gem|collect|get|recover|read/,"pickup",1],[/ignite|light|power|burn|activate/,"ignite",1],[/select|confirm|open/,"ui_select",1],[/back|cancel|close/,"ui_back",1],[/^ui|move|tick|hover/,"ui_move",1],[/dash|charge|rush/,"dash",1],[/die|death/,"death",1],[/splash|water|drip|swim/,"splash",1],[/blip|talk|voice/,"blip",1],[/fail|error|deny/,"error",1],[/roar|growl|rumble|creak/,"growl",1]],lc=new Map;function vd(t){let e=lc.get(t);if(e)return e;let n=t.replace(/-/g,"_");if(n!==t)return e=vd(n),lc.set(t,e),e;if(fc[t])e=[t,1];else if(bd[t])e=bd[t];else{for(let[r,a,o]of L2)if(r.test(t)){e=[a,o];break}if(!e){let r=0;for(let a=0;a<t.length;a++)r=r*31+t.charCodeAt(a)>>>0;e=["generic",.7+r%13/12]}}return lc.set(t,e),e}function tl(t,e,n,r){let[a,o]=vd(n),s=r&&r.gain!==void 0?r.gain:1;if(s<=0)return 0;let i=o*(r&&r.pitch!==void 0?r.pitch:1),l=Math.max(t.currentTime,r&&r.when!==void 0?r.when:0)+.001;return fc[a](t,e,l,i,s)}var qi={hum:["lowpass",260,1.2,.14,55,0,0],machine:["lowpass",320,1.5,.18,48,3.3,80],rain:["highpass",2400,.5,.12,0,0,0],wind:["bandpass",520,.8,.16,0,.13,320],water:["lowpass",900,.7,.12,0,.4,260],fire:["bandpass",1300,.6,.1,0,7,500],default:["lowpass",800,.6,.1,0,0,0]},R2=Object.freeze(Object.keys(qi).filter(t=>t!=="default"));function I2(t){if(qi[t])return qi[t];let e=t.replace(/-/g,"_");for(let n of R2)if(e.includes(n))return qi[n];return qi.default}function kd(t,e,n,r){let[a,o,s,i,l,c,f]=I2(n),u=(r&&r.gain!==void 0?r.gain:1)*i,h=t.currentTime+.001,m=t.createBufferSource(),d=t.createBiquadFilter(),g=t.createGain();m.buffer=_d(t),m.loop=!0,d.type=a,d.frequency.value=o,d.Q.value=s,g.gain.setValueAtTime(0,h),g.gain.linearRampToValueAtTime(u,h+.08),xe(m,d),xe(d,g),xe(g,e),m.start(h);let y=null;if(l>0){y=t.createOscillator();let x=t.createGain();y.type="triangle",y.frequency.value=l,x.gain.value=.5,xe(y,x),xe(x,g),y.start(h)}let M=null;if(c>0){M=t.createOscillator();let x=t.createGain();M.frequency.value=c,x.gain.value=f,xe(M,x),x.connect(d.frequency),M.start(h)}let E=!1;return{stop(x=.1){if(E)return;E=!0;let p=t.currentTime;g.gain.cancelScheduledValues(p),g.gain.setTargetAtTime(0,p,Math.max(.005,x/4)),m.stop(p+x+.05),y&&y.stop(p+x+.05),M&&M.stop(p+x+.05)}}}var O2={c:0,d:2,e:4,f:5,g:7,a:9,b:11};function Ad(t){if(typeof t=="number")return t;let e=/^([A-Ga-g])([#b]?)(-?\d)$/.exec(String(t).trim());if(!e)throw new Error(`note "${t}" is not a note (C4, F#3, Bb2 or a MIDI number)`);let n=O2[e[1].toLowerCase()]+(e[2]==="#"?1:e[2]==="b"?-1:0);return(Number(e[3])+1)*12+n}var Td=t=>440*Math.pow(2,(Ad(t)-69)/12);function Xr(t,e,n,r,a,o){let s=t.createGain();return s.gain.setValueAtTime(0,e),s.gain.linearRampToValueAtTime(r,e+n),a>n&&s.gain.setValueAtTime(r,e+a),s.gain.setTargetAtTime(0,Math.max(e+n,e+a),o/4),s}function ma(t,e,n,r,a,o,s=0){let i=t.createOscillator();return i.type=n,i.frequency.setValueAtTime(Math.max(1,r),a),s&&i.detune.setValueAtTime(s,a),xe(i,e),i.start(a),i.stop(o),i}var cc={pluck:{len:.3,play(t,e,n,r,a,o){let i=n+a+.18,l=t.createBiquadFilter();l.type="lowpass",l.Q.value=2,l.frequency.setValueAtTime(Math.min(16e3,r*8),n),l.frequency.exponentialRampToValueAtTime(Math.max(80,r*1.5),n+a+.18);let c=Xr(t,n,.004,.16*o,.02,a+.18);return xe(l,c),xe(c,e),ma(t,l,"sawtooth",r,n,i+.05),ma(t,l,"triangle",r*2,n,i+.05),a+.18}},bass:{len:.28,play(t,e,n,r,a,o){let i=n+a+.08,l=t.createBiquadFilter();l.type="lowpass",l.Q.value=4,l.frequency.setValueAtTime(Math.min(4e3,r*6),n),l.frequency.exponentialRampToValueAtTime(Math.max(60,r*2),n+Math.min(.2,a));let c=Xr(t,n,.006,.22*o,a,.08);return xe(l,c),xe(c,e),ma(t,l,"sawtooth",r,n,i+.05),ma(t,c,"sine",r/2,n,i+.05),a+.08}},lead:{len:.25,play(t,e,n,r,a,o){let i=n+a+.06,l=Xr(t,n,.01,.09*o,a,.06);xe(l,e);let c=ma(t,l,"square",r,n,i+.05),f=t.createOscillator(),u=t.createGain();return f.frequency.value=5.5,u.gain.setValueAtTime(0,n),u.gain.linearRampToValueAtTime(r*.012,n+Math.min(.3,a)),xe(f,u),u.connect(c.frequency),f.start(n),f.stop(i+.05),a+.06}},pad:{len:1.2,play(t,e,n,r,a,o){let i=n+a+.6,l=t.createBiquadFilter();l.type="lowpass",l.Q.value=.7,l.frequency.value=Math.min(6e3,r*3);let c=Xr(t,n,Math.min(.35,a*.4),.07*o,a,.6);return xe(l,c),xe(c,e),ma(t,l,"sawtooth",r,n,i+.05,-7),ma(t,l,"sawtooth",r,n,i+.05,7),a+.6}},bell:{len:.1,play(t,e,n,r,a,o){let s=1.4+a,i=n+s,l=Xr(t,n,.002,.14*o,.002,s);xe(l,e);let c=Xr(t,n,.002,.06*o,.002,s*.4);return xe(c,e),ma(t,l,"sine",r,n,i+.05),ma(t,c,"sine",r*2.76,n,i+.05),s}},organ:{len:.4,play(t,e,n,r,a,o){let i=n+a+.05,l=Xr(t,n,.01,.08*o,a,.05);return xe(l,e),ma(t,l,"sine",r,n,i+.05),ma(t,l,"sine",r*2,n,i+.05),ma(t,l,"triangle",r/2,n,i+.05),a+.05}},bowed:{len:.6,play(t,e,n,r,a,o){let i=n+a+.16,l=t.createBiquadFilter();l.type="lowpass",l.Q.value=1.2,l.frequency.value=Math.min(9e3,r*5);let c=t.createBiquadFilter();c.type="peaking",c.frequency.value=900,c.Q.value=1.4,c.gain.value=5;let f=Xr(t,n,Math.min(.09,a*.3),.1*o,a,.16);xe(l,c),xe(c,f),xe(f,e);let u=ma(t,l,"sawtooth",r,n,i+.05),h=ma(t,l,"sawtooth",r,n,i+.05,4),m=t.createOscillator(),d=t.createGain();return m.frequency.value=5.2,d.gain.setValueAtTime(0,n),d.gain.setValueAtTime(0,n+Math.min(.15,a*.5)),d.gain.linearRampToValueAtTime(r*.009,n+Math.min(.4,a)),xe(m,d),d.connect(u.frequency),d.connect(h.frequency),m.start(n),m.stop(i+.05),Dn(t,f,"bandpass",n,r*3,r*3,1.5,a+.16*.5,.05,Math.min(.08,a*.3)),a+.16}},kick:{len:.25,play(t,e,n,r,a,o){let s=r>0?r:140;return on(t,e,"sine",n,s,s*.32,a,.75*o,.002),Dn(t,e,"lowpass",n,2400,300,.7,.03,.2*o,.001),a}},snare:{len:.16,play(t,e,n,r,a,o){return Dn(t,e,"bandpass",n,2600,1400,.8,a,.45*o,.001,.4),on(t,e,"triangle",n,r>0?r:200,(r>0?r:200)*.7,a*.6,.25*o,.001),a}},clap:{len:.14,play(t,e,n,r,a,o){let s=r>0?r:1500;for(let i=0;i<3;i++)Dn(t,e,"bandpass",n+i*.011,s,s,1.1,.02,.38*o,.001,.13*i);return Dn(t,e,"bandpass",n+.03,s,s*.7,.9,a,.2*o,.002,.5),a+.03}},hat:{len:.05,play(t,e,n,r,a,o){return Dn(t,e,"highpass",n,r>0?r:7e3,r>0?r:7e3,.9,a,.22*o,.001,.7),a}}},N2=Object.freeze(Object.keys(cc));function Sd(t,e,n,r,a={}){let o=cc[n]??cc.pluck,s=Math.max(t.currentTime,a.when??t.currentTime);return o.play(t,e,s,r,Math.max(.01,a.len??o.len),a.gain??1)}var el=Math.PI/2,D2=1.5;function Co(t,e,n,r,a){if(t.setValueAtTime(r,e),n<=0){t.setValueAtTime(a,e);return}let o=a>r;for(let s=1;s<=8;s++){let i=s/8,l=o?Math.sin(i*el):1-Math.cos(i*el);t.linearRampToValueAtTime(r+(a-r)*l,e+n*i)}}function uc(t,e){let n=e,r=e,a=0,o=0;t.value=e;let s={valueAt(i){if(o<=0||i>=a+o)return r;if(i<=a)return n;let l=(i-a)/o,c=r>n?Math.sin(l*el):1-Math.cos(l*el);return n+(r-n)*c},fade(i,l,c){let f=s.valueAt(l);t.cancelScheduledValues(l),Co(t,l,c,f,i),n=f,r=i,a=l,o=c},get target(){return r}};return s}function hc(t,e,n){let r=e&&n.loopEnd&&n.loopEnd>.1&&n.loopEnd<t?n.loopEnd:t,a=e&&n.loopStart&&n.loopStart>0&&n.loopStart<r-.2?n.loopStart:0,o=e?Math.max(0,Math.min(n.xfade||0,(r-a)/3)):0;return{S:a,E:r,X:o}}function nl(t,e,n,r){let a=t.createGain();xe(a,n);let o=uc(a.gain,0),s=r.rate&&r.rate>0?r.rate:1,i=!!r.loop,l=e.duration,c=r.duration&&r.duration>.05&&r.duration<l?r.duration:l,{S:f,E:u,X:h}=hc(c,i,r),m=(u-h)/s,d=(u-h-f)/s,g=h/s,y=[],M=0,E=!1,x=!1,p=0;function b(T,O,v,Y){let N=t.createBufferSource(),R=t.createGain();N.buffer=e,N.playbackRate.value=s,xe(N,R),xe(R,a);let j=1/0;i&&h>0?(O?Co(R.gain,T,g,0,1):R.gain.setValueAtTime(1,T),Co(R.gain,T+Y,g,1,0),j=T+Y+g+.03,N.start(T,v),N.stop(j)):i?(N.loop=!0,N.loopStart=f,N.loopEnd=u,N.start(T,0)):(N.start(T,0),j=T+l/s+.03),y.push({src:N,g:R,end:j})}return{out:a,fader:o,loop:i,period:d,xfade:g,length:c,stream:!1,get stopped(){return x},done(T){return x?y.length===0||T>y[y.length-1].end:!i&&E&&T>y[0].end},start(T,O,v){E||(E=!0,p=T,o.fade(O,T,v),b(T,!1,0,m),M=T+m)},tick(T){if(!(!E||x)){if(i&&h>0)for(M<T&&(M=T+.02);M-T<D2;)b(M,!0,f,d),M+=d;for(;y.length>1&&y[0].end<T;)y.shift().g.disconnect()}},stop(T,O){if(x)return;x=!0,o.fade(0,T,O);let v=T+O+.05;for(let Y of y){try{Y.src.stop(v)}catch{}Y.end=Math.min(Y.end,v)}},dispose(){for(let T of y)T.g.disconnect();y.length=0,a.disconnect()},position(T){if(!E)return 0;let O=T-p;return O<m||d<=0?O*s:f+(O-m)%d*s},pause(){},resume(){}}}var al=new WeakMap,dc=new WeakMap;function C2(t){let e=al.get(t),n=e&&e.pop();if(!n){let r=new Audio;r.preload="auto";let a=t.createMediaElementSource(r),o=t.createGain();xe(a,o),n={el:r,src:a,g:o,until:0,resume:!1},dc.set(t,(dc.get(t)||0)+1)}return n.until=0,n.resume=!1,n.g.gain.cancelScheduledValues(t.currentTime),n.g.gain.value=0,n}function P2(t,e){e.el.pause(),e.el.removeAttribute("src");try{e.el.load()}catch{}e.g.disconnect();let n=al.get(t);n||(n=[],al.set(t,n)),n.push(e)}function Ed(t){let e=al.get(t);return{made:dc.get(t)||0,idle:e?e.length:0}}function mc(t,e,n,r){let a=t.createGain();xe(a,n);let o=uc(a.gain,0),s=!!r.loop,i=[],l=0,c=!1,f=!1,u=1/0,h=!1,m=!1,d=!1,g=!1,y=!1,M=null;function E(){let R=C2(t);return R.el.src=e,xe(R.g,a),i.push(R),R}function x(R,j){try{Math.abs(R.el.currentTime-j)>.01&&(R.el.currentTime=j)}catch{}let L=R.el.play();L&&typeof L.catch=="function"&&L.catch(V=>{V&&V.name==="NotAllowedError"&&!d&&!y&&(y=!0,r.onBlocked&&r.onBlocked())})}let p=E(),b=()=>{},w=new Promise(R=>{let j=!1,L=H=>{j||(j=!0,clearTimeout(U),p.el.removeEventListener("canplay",V),p.el.removeEventListener("error",q),g=!H,R(H))};b=L;let V=()=>L(!0),q=()=>L(!1);p.el.addEventListener("canplay",V),p.el.addEventListener("error",q);let U=setTimeout(()=>L(!p.el.error),r.timeout||6e3);p.el.readyState>=3&&L(!0)}),T=()=>r.duration&&r.duration>.05?r.duration:Number.isFinite(p.el.duration)?p.el.duration:0,O=null,v=()=>{if(O)return O;let R=T(),j=hc(R,s,r);return s&&j.X<.05&&(j.X=Math.min(.05,j.E/3)),R>0&&(O=j),j};function Y(R){if(m=!1,f||h||d)return;let{S:j,X:L}=v(),V=i[l],q=i[1-l]||E();q.until=0,x(q,j),q.g.gain.cancelScheduledValues(R),V.g.gain.cancelScheduledValues(R),Co(q.g.gain,R,L,0,1),Co(V.g.gain,R,L,1,0),V.until=R+L+.15,l=i.indexOf(q),N.loops++}let N={out:a,fader:o,loop:s,stream:!0,ready:w,get failed(){return g},loops:0,get stopped(){return f},get elements(){return i.length},done(R){return f?R>u:!s&&c&&p.el.ended},start(R,j,L){if(!(c||d)&&(c=!0,o.fade(j,R,L),p.g.gain.setValueAtTime(1,t.currentTime),x(p,0),s)){let V=E(),{S:q}=v();if(q>0)try{V.el.currentTime=q}catch{}}},tick(R){if(!c||f||h||d)return;let j=v();for(let q=0;q<i.length;q++){let U=i[q];if(U.until&&R>U.until){U.until=0,U.el.pause();try{U.el.currentTime=j.S}catch{}}}if(!s||m||j.E<=0)return;let L=i[l],V=j.E-j.X-L.el.currentTime;L.el.ended||V<=.02?Y(R):V<.3&&(m=!0,M=setTimeout(()=>{M=null,Y(t.currentTime)},V*1e3))},stop(R,j){f||(f=!0,M&&(clearTimeout(M),M=null),o.fade(0,R,j),u=R+j+.1)},dispose(){if(!d){d=!0,f=!0,M&&(clearTimeout(M),M=null),b(!1);for(let R of i)P2(t,R);i.length=0,a.disconnect()}},position(){return c&&i[l]?i[l].el.currentTime:0},pause(){if(!(h||d)){h=!0,M&&(clearTimeout(M),M=null,m=!1);for(let R of i)R.resume=!R.el.paused,R.resume&&R.el.pause()}},resume(){if(!(!h||d)){h=!1;for(let R of i){if(!R.resume)continue;R.resume=!1;let j=R.el.play();j&&typeof j.catch=="function"&&j.catch(()=>{})}}}};return N}var U2=new Set(["play","stinger","duck","stopv","note"]);async function rl(t,e){let n=globalThis.OfflineAudioContext;if(typeof n!="function")throw new Error("renderAudioTrace: no OfflineAudioContext (browser only)");let r=e.sampleRate??44100,a=e.from??0,o=Math.max(.05,e.seconds),s=Math.ceil(o*r),i=new n(e.channels??2,s,r),l=sl({context:i,manifest:e.manifestUrl?void 0:e.manifest??{},manifestUrl:e.manifestUrl||void 0,storageKey:null,seed:e.seed,pauseWhenHidden:!1});if(e.volumes)for(let[x,p]of Object.entries(e.volumes))l.setVolume(x,p);await l.unlock(),await l.preloadAsync();let c=128/r,f=new Map;for(let x of t){let p=x.t-a;if(p<0){if(U2.has(x.op)&&p<-.25)continue;p=0}if(p>=o)continue;let b=Math.floor(p/c+1e-6),w=f.get(b);w||(w=[],f.set(b,w)),w.push(x)}let u=Math.max(c,e.tickEvery??.1);for(let x=u;x<o;x+=u){let p=Math.floor(x/c+1e-6);f.has(p)||f.set(p,[])}let h=new Map,m=new Map,d=x=>{let p=x.id;switch(x.op){case"play":{let b=l.play(p,x.o);b&&x.h!==void 0&&m.set(x.h,b);break}case"stopv":l.stop(m.get(x.h)??0,x.a);break;case"loop":h.set(x.h,l.loop(p,x.o));break;case"hstop":h.get(x.h)?.stop(x.a);break;case"hgain":h.get(x.h)?.setGain(x.a,x.b);break;case"hpos":h.get(x.h)?.setPosition(x.a,x.b);break;case"music":p===null?l.stopMusic(x.a):l.playMusic(p,{fade:x.a});break;case"amb":l.playAmbience(p,{fade:x.a});break;case"scene":l.setScene(p,{fade:x.a});break;case"stinger":l.stinger(p,x.o);break;case"note":l.note(p,x.a,x.o);break;case"duck":l.duck(x.a,x.b,x.c,x.d);break;case"lowpass":l.setLowpass(x.a,x.b);break;case"volume":l.setVolume(p,x.a);break;case"muted":l.setMuted(x.a);break;case"listener":l.setListener(x.a,x.b);break;default:break}},g=async()=>{for(let x=0;x<200&&l.stats().queued>0;x++)await new Promise(p=>setTimeout(p,10))},y=[...f.keys()].sort((x,p)=>x-p),M=f.get(0);if(M){for(let x of M)d(x);l.update(),await g()}for(let x of y){if(x===0)continue;let p=f.get(x);i.suspend(x*c).then(async()=>{for(let b of p)d(b);l.update(),await g(),i.resume()})}let E=await i.startRendering();return l.dispose(),E}async function pc(t,e){let n=e.sampleRate??44100,r=e.from??0,a=Math.max(.05,e.seconds),o=Math.max(0,e.pre??2),s=t.loop>0?a/t.loop:0,i=s>0&&Math.abs(s-Math.round(s))<1e-6,l=i?Math.min(e.xfade??.5,a/4):0,c=r-o,f=r+a+l,u=t.events(c,f,c),h=await rl(u,{from:0,seconds:f-c,sampleRate:n,manifest:e.manifest,manifestUrl:e.manifestUrl,volumes:e.volumes,seed:e.seed}),m=Math.round(o*n),d=Math.round(a*n),g=Math.round(l*n),y=[];for(let E=0;E<h.numberOfChannels;E++){let x=h.getChannelData(E),p=new Float32Array(d);p.set(x.subarray(m,m+d));for(let b=0;b<g;b++){let w=b/g;p[b]=x[m+b]*w+x[m+d+b]*(1-w)}y.push(p)}return{buffer:{sampleRate:n,numberOfChannels:y.length,length:d,getChannelData:E=>y[E]},seamless:i,xfade:l,events:u.length}}function ol(t){let e=t.numberOfChannels,n=t.length,r=t.sampleRate,a=44+n*e*2,o=new Uint8Array(a),s=new DataView(o.buffer),i=(f,u)=>{for(let h=0;h<u.length;h++)o[f+h]=u.charCodeAt(h)};i(0,"RIFF"),s.setUint32(4,a-8,!0),i(8,"WAVE"),i(12,"fmt "),s.setUint32(16,16,!0),s.setUint16(20,1,!0),s.setUint16(22,e,!0),s.setUint32(24,r,!0),s.setUint32(28,r*e*2,!0),s.setUint16(32,e*2,!0),s.setUint16(34,16,!0),i(36,"data"),s.setUint32(40,n*e*2,!0);let l=[];for(let f=0;f<e;f++)l.push(t.getChannelData(f));let c=44;for(let f=0;f<n;f++)for(let u=0;u<e;u++){let h=Math.max(-1,Math.min(1,l[u][f]));s.setInt16(c,h<0?Math.round(h*32768):Math.round(h*32767),!0),c+=2}return o}function il(t){let e=0,n=0,r=0;for(let a=0;a<t.numberOfChannels;a++){let o=t.getChannelData(a);for(let s=0;s<o.length;s++){let i=Math.abs(o[s]);i>e&&(e=i),n+=i*i,r++}}return{peakDb:e>0?20*Math.log10(e):-1/0,rmsDb:n>0?10*Math.log10(n/r):-1/0}}var RS=1/60;var xc=Object.freeze(["master","music","ambience","sfx","ui"]),B2=Object.freeze({master:1,music:.8,ambience:.8,sfx:1,ui:.9}),ll=24,j2=6,cl=8,X2=12,q2=.5,G2=340,yc=150,zd=780,Gi=Object.freeze({off:2e4,pause:900,underwater:520}),$2=Object.freeze({music:2,ambience:2}),W2=16,Fd=.15,H2=8,Ld=2,V2=Object.freeze(["jump","land","land_*","step*","hit","hit_*","hurt","pickup","ui_*"]),Y2=()=>({music:{},ambience:{},sfx:{},scenes:{}}),Rd=Object.freeze({id:"",playing:!1,pending:!1,stop(){},setPosition(){},setGain(){}}),Id=32,K2=Object.freeze(["x","y","gain","pitch","pan","delay","bus","fadeIn","fade","duck","len"]);function sl(t={}){let e=typeof window<"u"?window:null,n=!!t.context,r=e?e.AudioContext||e.webkitAudioContext:void 0,a=e&&e.location?e.location.search:"",o=!n&&/[?&]mute=1(&|$)/.test(a)||t.muted===!0,s=(n||!!r)&&!o,i=s&&!n&&t.stream!==!1&&!/[?&]audiostream=0(&|$)/.test(a)&&!!e&&typeof e.Audio=="function"&&!!r&&typeof r.prototype.createMediaElementSource=="function",l=t.storageKey===void 0?"pixelcore.audio":t.storageKey,c=new Map,f=new Int16Array(cl+1);for(let[z,P]of Object.entries(t.voiceBudgets??{})){if(c.size>=cl)break;c.set(z,c.size+1),f[c.size]=Math.max(1,P|0)}let u=new Int16Array(cl+1),h=new Array(cl+1).fill(null),m=za(t.seed===void 0?658704:t.seed),d=(t.sfxCapMB===void 0?W2:t.sfxCapMB)*1048576,g=Object.assign({},B2),y=!1;try{if(l&&e&&e.localStorage){let z=JSON.parse(e.localStorage.getItem(l)||"null");if(z&&typeof z=="object"){for(let P of xc)typeof z[P]=="number"&&(g[P]=Math.min(1,Math.max(0,z[P])));y=!!z.muted}}}catch{}let M=t.manifest?Nd(t.manifest).manifest:Y2(),E="",x=!!t.manifest,p=null,b,w={},T=null,O=null,v=1,Y=null,N=!1,R=null,j=0,L=0,V=0,q=t.trace===!0||/[?&]audiotrace=1(&|$)/.test(a),U=0,H=0,_=[],k=()=>p?p.currentTime:0;function S(z,P,it,yt,gt,Ft,re,ie){let le={t:k(),op:z,id:P};if(it){let en={};for(let ln of K2)it[ln]!==void 0&&(en[ln]=it[ln]);le.o=en}yt!==void 0&&(le.h=yt),gt!==void 0&&(le.a=gt),Ft!==void 0&&(le.b=Ft),re!==void 0&&(le.c=re),ie!==void 0&&(le.d=ie),_.push(le)}function I(z,P){return{id:P,playing:!1,pending:!1,stop(it=.12){q&&!U&&S("hstop",null,null,z,it)},setPosition(it,yt){q&&!U&&S("hpos",null,null,z,it,yt)},setGain(it,yt=.05){q&&!U&&S("hgain",null,null,z,it,yt)}}}let W=new Map,$=[],B=0,Z=0,A=0,F=1,D=5,K=null,rt=0,Mt=0,St=0,Nt=0,It=[],At=[],tt=[];function zt(z){return/^([a-z]+:)?\/\//i.test(z)||z.startsWith("/")||z.startsWith("data:")||z.startsWith("mem:")?z:E+z}function at(z,P){let it=W.get(z);return it||(it={url:z,kind:P,data:null,buffer:null,fetching:null,decoding:null,failed:!1,used:0,pins:0,bytes:0,core:!1,set:0,hz:0},W.set(z,it)),it}function dt(z){if(z.data)return Promise.resolve(z.data);if(z.failed||typeof fetch!="function")return Promise.resolve(null);if(!z.fetching){let P=typeof performance<"u"?performance.now():0;z.fetching=fetch(z.url).then(it=>it.ok?it.arrayBuffer():null).then(it=>(z.fetching=null,!it||it.byteLength===0?(z.failed=!0,null):(P&&(D+=(performance.now()-P-D)*.25),z.data=it,it)),()=>(z.fetching=null,z.failed=!0,null))}return z.fetching}function vt(z=0){if(n)return p;if(b===void 0){b=null;try{let P=e?e.OfflineAudioContext||e.webkitOfflineAudioContext:void 0;P&&s&&(b=new P(1,1,44100))}catch{b=null}}if(z>0&&z!==44100&&b){let P=kt.get(z);if(P===void 0){P=null;try{P=new b.constructor(1,1,z)}catch{P=null}kt.set(z,P)}if(P)return P}return b||p}let kt=new Map;function $t(z){if(z.used=++V,z.buffer)return Promise.resolve(z.buffer);let P=vt(z.hz);return z.failed||!P?Promise.resolve(null):(z.decoding||(z.decoding=dt(z).then(it=>it?P.decodeAudioData(it.slice(0)).then(yt=>yt,()=>(z.failed=!0,null)):null).then(it=>(z.decoding=null,it&&(z.buffer=it,z.kind==="sfx"?(z.bytes=it.length*it.numberOfChannels*4,Z+=z.bytes,Gt(z)):xt(z.kind)),it))),z.decoding)}function xt(z){if(z==="sfx")return;let P=$2[z];for(;;){let it=0,yt=null;for(let gt of W.values())gt.kind!==z||!gt.buffer||(it++,gt.pins===0&&(!yt||gt.used<yt.used)&&(yt=gt));if(it<=P||!yt)return;yt.buffer=null}}function Gt(z){for(;Z>d;){let P=null,it=!0;for(let yt of W.values()){if(yt.kind!=="sfx"||!yt.buffer||yt.bytes===0||yt.pins>0||yt.core||yt===z)continue;let gt=yt.set===F;(!P||it&&!gt||gt===it&&yt.used<P.used)&&(P=yt,it=gt)}if(!P)return;P.buffer=null,Z-=P.bytes,P.bytes=0,A++}}function Q(){for(;B<3&&$.length;){let z=$.shift(),P=W.get(z.url);if(!P||P.buffer||P.failed)continue;B++,(z.decode&&P.kind==="sfx"&&vt()?$t(P):dt(P)).then(()=>{B--,Q()})}}function lt(z,P,it=!0){let yt=at(z,P);if(yt.buffer||yt.failed||yt.data&&(P!=="sfx"||!it))return;let gt=$.find(Ft=>Ft.url===z);gt?gt.decode=gt.decode||it:$.push({url:z,decode:it}),Q()}let ht=[],ct=[],ot=new Map,ft=0,mt=new Float64Array(Id),wt=0,jt=0;function nt(z,P,it,yt){for(let gt=0;gt<it;gt++){let Ft=z.createGain(),re=typeof z.createStereoPanner=="function"?z.createStereoPanner():null;re?(xe(Ft,re),xe(re,P)):xe(Ft,P),yt.push({gain:Ft,pan:re,src:null,id:"",start:0,end:0,gen:0,wait:-1,cat:0})}}function Ct(){let z=p,P=z.createDynamicsCompressor();P.threshold.value=-6,P.knee.value=6,P.ratio.value=12,P.attack.value=.003,P.release.value=.15,xe(P,z.destination);for(let it of xc)w[it]=z.createGain();xe(w.master,P),Y=z.createBiquadFilter(),Y.type="lowpass",Y.frequency.value=Gi.off,Y.Q.value=.7,xe(Y,w.master),xe(w.music,Y),xe(w.ambience,Y),xe(w.sfx,w.master),xe(w.ui,w.master),T=z.createGain(),xe(T,w.music),O=z.createGain(),xe(O,w.ambience),nt(z,w.sfx,ll,ht),nt(z,w.ui,j2,ct),C(0)}function C(z){if(!p)return;let P=p.currentTime;for(let it of xc){let yt=it==="master"&&y?0:g[it];z<=0?w[it].gain.value=yt:w[it].gain.setTargetAtTime(yt,P,z)}}function G(){try{l&&e&&e.localStorage&&e.localStorage.setItem(l,JSON.stringify(Object.assign({muted:y},g)))}catch{}}function ut(){return p||!s||(p=t.context||new r({latencyHint:"interactive"}),Ct()),p}let Dt=()=>!!p&&(n||p.state==="running");function Et(z){let P=null,it=[],yt=null,gt=null,Ft=1.5,re=0,ie=null,le=Kt=>M[z][Kt],en=()=>z==="music"?T:O,ln=Kt=>({loop:Kt.loop!==!1,xfade:Kt.loopXfade||0,duration:Kt.duration,loopStart:Kt.loopStart,loopEnd:Kt.loopEnd,onBlocked:Mn});function Mn(){i=!1,yt&&(yt.looper.dispose(),yt=null),P&&P.looper.stream&&(P.looper.dispose(),P=null),ie=null,We()}let Er=(Kt,Ne)=>{let Ze=W.get(zt(Ne.file));return i&&!!p&&!(Ze&&Ze.buffer)&&Kt!==""};function We(){if(!Dt()||!x)return;let Kt=p;if(P&&P.id===gt)return;if(!gt){sa(Kt.currentTime,Ft);return}let Ne=gt,Ze=le(Ne);if(!Ze){sa(Kt.currentTime,Ft);return}if(ie===Ne)return;ie=Ne;let Ia=++re,ea=Ze.gain===void 0?1:Ze.gain;if(Er(Ne,Ze)){let He;yt&&yt.id===Ne?(He=yt.looper,yt=null):He=mc(Kt,zt(Ze.file),en(),ln(Ze)),He.ready.then(Tn=>{if(ie===Ne&&(ie=null),Ia!==re||gt!==Ne||!p){He.dispose();return}let Hn=p.currentTime,Ta=!!P;if(sa(Hn,Ft),!Tn){He.dispose();return}He.start(Hn+.02,ea,Ta?Ft:Math.min(Ft,.8)),P={id:Ne,looper:He,entry:null}});return}let hn=at(zt(Ze.file),z);hn.pins++,$t(hn).then(He=>{if(hn.pins--,ie===Ne&&(ie=null),Ia!==re||gt!==Ne||!p)return;let Tn=p.currentTime,Hn=!!P;if(sa(Tn,Ft),!He)return;let Ta=nl(p,He,en(),ln(Ze));hn.pins++,Ta.start(Tn+.02,ea,Hn?Ft:Math.min(Ft,.8)),P={id:Ne,looper:Ta,entry:hn}})}function sa(Kt,Ne){P&&(P.looper.stop(Kt,Ne),it.push(P),P=null)}return{get id(){return P?P.id:null},get want(){return gt},get streamed(){return!!P&&P.looper.stream},get elements(){let Kt=yt?yt.looper.elements:0;P&&P.looper.stream&&(Kt+=P.looper.elements);for(let Ne of it)Ne.looper.stream&&(Kt+=Ne.looper.elements);return Kt},get loops(){return P&&P.looper.stream?P.looper.loops:0},set(Kt,Ne){gt=Kt,Ft=Ne,We()},apply:We,warm(Kt){if(!Kt||!Dt()||P&&P.id===Kt||ie===Kt||yt&&yt.id===Kt)return;let Ne=le(Kt);!Ne||!Er(Kt,Ne)||(yt&&yt.looper.dispose(),yt={id:Kt,looper:mc(p,zt(Ne.file),en(),ln(Ne))})},tick(Kt){P&&P.looper.tick(Kt);for(let Ne=it.length-1;Ne>=0;Ne--){let Ze=it[Ne];Ze.looper.done(Kt)&&(Ze.looper.dispose(),Ze.entry&&Ze.entry.pins--,it.splice(Ne,1),xt(z))}},position(Kt){return P?P.looper.position(Kt):0},hold(Kt){P&&(Kt?P.looper.pause():P.looper.resume());for(let Ne of it)Kt?Ne.looper.pause():Ne.looper.resume()},dispose(){P&&P.looper.dispose();for(let Kt of it)Kt.looper.dispose();yt&&yt.looper.dispose(),P=null,yt=null,it.length=0}}}let _t=Et("music"),Lt=Et("ambience"),Rt=null,Bt=2;function qt(z){let P=ot.get(z);return P||(P={last:-1,variant:-1,urls:null,tokens:1e3,tAt:0,loud:0,loudAt:-1,calls:0,starts:0,limited:0},ot.set(z,P)),P}function Qt(z){let P=qt(z);if(P.urls)return P.urls;let it=M.sfx[z];if(!it||!it.files||!it.files.length)return null;if(P.urls=it.files.map(zt),it.hz)for(let yt of P.urls)at(yt,"sfx").hz=it.hz;return P.urls}function te(z){if(M.sfx[z]||!M.aliases)return z;let P=M.aliases[z];return P===void 0?z:P}let se=null;function ne(z){if(!se){se=new Map;let it=M.sets;if(it)for(let yt of Object.keys(it)){if(yt==="core"||yt==="common")continue;let gt=Vt(it[yt]);for(let Ft of gt)se.has(Ft)||se.set(Ft,gt)}}let P=se.get(z);if(!(!P||t.preloadSfx===!1))for(let it=0;it<P.length;it++)he(P[it],!0,!0)}function Vt(z){let P=[];if(!z)return P;let it=Object.keys(M.sfx);for(let yt of z)if(yt.startsWith("set:")){let gt=M.sets&&M.sets[yt.slice(4)];if(gt&&yt!=="set:core"&&yt!=="set:common")for(let Ft of Vt(gt.filter(re=>!re.startsWith("set:"))))P.includes(Ft)||P.push(Ft)}else if(yt.startsWith("category:")){let gt=yt.slice(9);for(let Ft of it)M.sfx[Ft].category===gt&&!P.includes(Ft)&&P.push(Ft)}else if(yt.endsWith("*")){let gt=yt.slice(0,-1);for(let Ft of it)Ft.startsWith(gt)&&!P.includes(Ft)&&P.push(Ft)}else M.sfx[yt]&&!P.includes(yt)&&P.push(yt);return P}function we(){if(!(!s||t.preloadSfx===!1||!x))for(let z of Vt(M.sets&&M.sets.core||V2)){let P=Qt(z);if(P)for(let it of P)at(it,"sfx").core=!0,lt(it,"sfx")}}function be(z,P){let it=b?44100:p?p.sampleRate:44100,yt=0;for(let gt of W.values())(gt.core||gt.pins>0)&&(yt+=gt.bytes);for(let gt of z){let Ft=Qt(gt),re=M.sfx[gt];if(Ft){if(Ot(re)){P&&he(gt,!0,!1);continue}for(let ie=0;ie<Ft.length;ie++){let le=at(Ft[ie],"sfx");P&&(le.set=F),!le.core&&(yt+=le.bytes||(re.durations&&re.durations[ie]?re.durations[ie]:1)*(re.hz||it)*4,lt(Ft[ie],"sfx",P&&yt<=d))}}}}function ve(z){let P=M.scenes[z];return Vt(M.sets&&M.sets.common).concat(Vt(P&&P.sfx)).filter((it,yt,gt)=>gt.indexOf(it)===yt)}function Ee(z){if(!s||t.preloadSfx===!1||!x)return;F++,be(ve(z),!0);let P=M.sets;if(P)for(let it of Object.keys(P))it!=="core"&&it!=="common"&&be(Vt(P[it]),!1);Gt(null)}function Ge(z,P){let it=z-j,yt=P-L;Ae=it/G2,Ae<-1?Ae=-1:Ae>1&&(Ae=1);let gt=Math.sqrt(it*it+yt*yt);if(gt<=yc)me=1;else if(gt>=zd)me=0;else{let Ft=1-(gt-yc)/(zd-yc);me=Ft*Ft}}let Ae=0,me=1;function Pe(z,P,it,yt,gt){let Ft=null,re=null,ie=null,le=null,en=0;u.fill(0),h.fill(null);for(let ln=0;ln<z.length;ln++){let Mn=z[ln];if(Mn.end<=yt){Ft||(Ft=Mn);continue}(!ie||Mn.start<ie.start)&&(ie=Mn),Mn.id===P&&(en++,(!re||Mn.start<re.start)&&(re=Mn)),Mn.cat>0&&Mn.id!==""&&(u[Mn.cat]++,(!h[Mn.cat]||Mn.start<h[Mn.cat].start)&&(h[Mn.cat]=Mn),(!le||Mn.start<le.start)&&(le=Mn))}if(en>=it&&re&&(re.cat>0&&(u[re.cat]--,h[re.cat]===re&&(h[re.cat]=null)),re===le&&(le=null),Re(re,yt)),gt>0&&u[gt]>=f[gt]&&h[gt]){let ln=h[gt];ln===le&&(le=null),Re(ln,yt)}if(!Ft&&ie){let ln=le||ie;if(Re(ln,yt),ln.src)try{ln.src.stop(yt)}catch{}Ft=ln}return Ft}function Re(z,P){if(z.gain.gain.cancelScheduledValues(P),z.gain.gain.setTargetAtTime(0,P,.006),z.src)try{z.src.stop(P+.04)}catch{}z.end=P+.04,z.wait=-1,z.id=""}function Ht(z,P,it,yt){let Ft=p.createBufferSource();Ft.buffer=P,Ft.playbackRate.value=yt,xe(Ft,z.gain),Ft.start(it),z.src=Ft,z.end=it+P.duration/yt+.02}let Le=(z,P)=>{z.length<40&&!z.includes(P)&&z.push(P)},et=new Map,Ot=z=>!!z&&z.stream===!0&&i&&!!p;function Wt(z,P){let it=et.get(z);if(!it){let yt=p,gt=new Audio;gt.preload="auto",gt.preservesPitch=!1,gt.src=zt(P.files[0]);let Ft=yt.createMediaElementSource(gt),re=yt.createGain(),ie=typeof yt.createStereoPanner=="function"?yt.createStereoPanner():null;xe(Ft,re),ie?(xe(re,ie),xe(ie,w.sfx)):xe(re,w.sfx),it={el:gt,src:Ft,g:re,pan:ie},et.set(z,it)}return it}function Zt(z,P,it,yt,gt,Ft){let re=Wt(z,P);re.g.gain.cancelScheduledValues(Ft),re.g.gain.setValueAtTime(it,Ft),re.pan&&re.pan.pan.setValueAtTime(yt,Ft);try{re.el.currentTime=0}catch{}re.el.playbackRate=gt;let ie=re.el.play();ie&&typeof ie.catch=="function"&&ie.catch(le=>{if(!le||le.name==="AbortError")return;P.stream=!1,Jt++;let en=ot.get(z);en&&(en.last=-1,en.tokens+=1),fl.gain=it/(P.gain!==void 0?P.gain:1),fl.pan=yt,fl.pitch=gt,ue(z,fl)})}let Jt=0;function he(z,P,it){let yt=M.sfx[z];if(Ot(yt)){P&&Dt()&&Wt(z,yt);return}let gt=Qt(z);if(gt)for(let Ft=0;Ft<gt.length;Ft++)it&&(at(gt[Ft],"sfx").set=F),lt(gt[Ft],"sfx",P)}function ue(z,P){let it=++H;q&&!U&&S("play",z,P,it);let yt=Yt(z,P);return yt&&q&&ye.set(yt,it),yt}let ye=new Map;function Yt(z,P){if(!Dt())return 0;let it=p,yt=it.currentTime;M.sfx[z]===void 0&&(z=te(z));let gt=M.sfx[z],Ft=qt(z);Ft.calls++;let re=gt&&gt.cooldown!==void 0?gt.cooldown:.02;if(yt-Ft.last<re)return Ft.limited++,ft++,0;let ie=P&&P.pan!==void 0?P.pan:0,le=1;if(P&&P.x!==void 0&&P.y!==void 0&&(Ge(P.x,P.y),ie=Ae,le=me,le<=.002))return 0;let en=gt&&gt.rate!==void 0?gt.rate:X2;if(en>0){let hn=gt&&gt.burst!==void 0?gt.burst:en<6?2:3,He=Ft.tokens+(yt-Ft.tAt)*en;He>hn&&(He=hn);let Tn=(P&&P.gain!==void 0?P.gain:1)*le;if(yt-Ft.loudAt>.6&&(Ft.loud=0),Ft.tokens=He,Ft.tAt=yt,He<1||He<2&&Tn<Ft.loud*q2)return Ft.limited++,ft++,0;Ft.tokens=He-1,Tn>=Ft.loud&&(Ft.loud=Tn,Ft.loudAt=yt)}if(Ot(gt)){Ft.last=yt,Ft.starts++;let hn=(gt.gain!==void 0?gt.gain:1)*(P&&P.gain!==void 0?P.gain:1)*le,He=P&&P.pitch!==void 0?P.pitch:1;return gt.pitchVar&&(He*=1+(m()*2-1)*gt.pitchVar),hn*=1+(m()*2-1)*(gt.gainVar!==void 0?gt.gainVar:.05),Zt(z,gt,hn,ie,He,yt),0}let Mn=P&&P.bus==="ui"||gt&&gt.bus==="ui"||(!P||!P.bus)&&z.startsWith("ui_")?ct:ht,Er=gt&&gt.category?c.get(gt.category)??0:0,We=Pe(Mn,z,gt&&gt.max!==void 0?gt.max:3,yt,Er);if(!We)return 0;Ft.last=yt,Ft.starts++;let sa=yt+(P&&P.delay?P.delay:0),Kt=(gt&&gt.gain!==void 0?gt.gain:1)*(P&&P.gain!==void 0?P.gain:1)*le,Ne=P&&P.pitch!==void 0?P.pitch:1;gt&&gt.pitchVar&&(Ne*=1+(m()*2-1)*gt.pitchVar),Kt*=1+(m()*2-1)*(gt&&gt.gainVar!==void 0?gt.gainVar:.05);let Ze=null,Ia=null,ea=Qt(z);if(ea){let hn=ea.length===1?0:Math.floor(m()*ea.length);ea.length>1&&hn===Ft.variant&&(hn=(hn+1)%ea.length);let He=at(ea[hn],"sfx");if(He.buffer)Ze=He.buffer,He.used=++V;else if(!He.failed){for(let Hn=0;Hn<ea.length&&!Ze;Hn++){let Ta=W.get(ea[Hn]);Ta&&Ta.buffer&&(Ze=Ta.buffer,Ta.used=++V,hn=Hn)}ne(z);let Tn=$t(He);!Ze&&!n&&(He.data||D<60)&&(Ia=Tn)}Ft.variant=hn,gt.gains&&gt.gains[hn]!==void 0&&(Kt*=gt.gains[hn])}else gt||Le(It,z);if(We.gen++,We.id=z,We.start=yt,We.wait=-1,We.cat=Er,We.gain.gain.cancelScheduledValues(yt),We.gain.gain.setValueAtTime(Kt,yt),We.pan&&We.pan.pan.setValueAtTime(ie,yt),Ze)Ht(We,Ze,sa,Ne);else if(Ia){let hn=We.gen;We.src=null,We.wait=hn,We.end=sa+Fd+.05,rt++,Le(At,z),Ia.then(He=>{if(!p||We.wait!==hn||We.gen!==hn)return;We.wait=-1;let Tn=p.currentTime,Hn=Tn-yt;He&&Hn<=Fd?(Ht(We,He,Math.max(sa,Tn),Ne),Hn*1e3>Mt&&(Mt=Hn*1e3)):He?(Nt++,We.end=Tn):(St++,Le(tt,z),We.end=Tn+tl(p,We.gain,z,{pitch:Ne,when:Math.max(sa,Tn)})+.03)})}else We.src=null,St++,Le(tt,z),We.end=sa+tl(it,We.gain,z,{pitch:Ne,when:sa})+.03;return((Mn===ct?ll:0)+Mn.indexOf(We)+1)*65536+(We.gen&65535)}function $e(z,P=.03){if(q&&!U&&z&&S("stopv",null,null,ye.get(z)??0,P),!p||!z)return;let it=Math.floor(z/65536)-1,yt=z&65535,gt=it<ll?ht[it]:ct[it-ll];if(!gt||(gt.gen&65535)!==yt)return;let Ft=p.currentTime;if(!(gt.end<=Ft)){if(gt.wait=-1,gt.gain.gain.cancelScheduledValues(Ft),gt.gain.gain.setTargetAtTime(0,Ft,Math.max(.004,P/4)),gt.src)try{gt.src.stop(Ft+P+.02)}catch{}gt.end=Ft+P+.02}}let ce=[];function mn(z){let P=0;for(let it=0;it<ce.length;it++)ce[it].id===z&&ce[it].playing&&P++;return P>Ld?Math.sqrt(Ld/P):1}function Be(z,P){if(!z._node||!p)return;let it=0,yt=1;z._pos&&(Ge(z._x,z._y),it=Ae,yt=me);let gt=p.currentTime;z._node.gain.setTargetAtTime(z._base*z._gain*yt*mn(z.id),gt,P),z._pan&&z._pan.pan.setTargetAtTime(it,gt,P)}function oe(z){for(let P=0;P<ce.length;P++)ce[P].id===z&&ce[P].playing&&Be(ce[P],.05)}function Ut(z,P){let it=++H;if(q&&!U&&S("loop",z,P,it),!s)return q?I(it,z):Rd;x&&M.sfx[z]===void 0&&(z=te(z));let yt=M.sfx[z],gt=0;for(let re=0;re<ce.length;re++)ce[re].id===z&&ce[re].playing&&gt++;if(gt>=(yt&&yt.maxLoops!==void 0?yt.maxLoops:H2))return q?I(it,z):Rd;let Ft={id:z,playing:!0,pending:!0,_x:P&&P.x!==void 0?P.x:0,_y:P&&P.y!==void 0?P.y:0,_pos:!!(P&&P.x!==void 0&&P.y!==void 0),_gain:P&&P.gain!==void 0?P.gain:1,_base:1,_pitch:P&&P.pitch!==void 0?P.pitch:1,_fadeIn:P&&P.fadeIn!==void 0?P.fadeIn:.08,_node:null,_pan:null,_looper:null,_synth:null,_stopAt:1/0,_serial:it,stop(re=.12){if(q&&!U&&S("hstop",null,null,it,re),!Ft.playing)return;if(Ft.playing=!1,!p||!Ft._node){Ft._stopAt=-1;return}let ie=p.currentTime;Ft._looper&&Ft._looper.stop(ie,re),Ft._synth&&Ft._synth.stop(re),Ft._stopAt=ie+re+.1,oe(Ft.id)},setPosition(re,ie){q&&!U&&S("hpos",null,null,it,re,ie),Ft._x=re,Ft._y=ie,Ft._pos=!0,Be(Ft,.03)},setGain(re,ie=.05){q&&!U&&S("hgain",null,null,it,re,ie),Ft._gain=re,Be(Ft,Math.max(.005,ie/3))}};return ce.push(Ft),Dt()&&Te(Ft),Ft}function Te(z){let P=p;M.sfx[z.id]===void 0&&(z.id=te(z.id));let it=z.id,yt=M.sfx[it];z.pending=!1,z._base=yt&&yt.gain!==void 0?yt.gain:1;let gt=P.createGain(),Ft=typeof P.createStereoPanner=="function"?P.createStereoPanner():null;Ft?(xe(gt,Ft),xe(Ft,w.sfx)):xe(gt,w.sfx),z._node=gt,z._pan=Ft,gt.gain.value=0,Be(z,.005),mn(it)<1&&oe(it);let re=Qt(it),ie=le=>{if(!(!z.playing||!p||!z._node))if(le){let en=yt&&yt.loopXfade!==void 0?yt.loopXfade:0;z._looper=nl(p,le,z._node,{loop:!0,xfade:en,rate:z._pitch}),z._looper.start(p.currentTime+.01,1,z._fadeIn)}else yt||Le(It,it),St++,Le(tt,it),z._synth=kd(p,z._node,it,{gain:1})};if(re){let le=at(re[0],"sfx");le.buffer?(le.used=++V,ie(le.buffer)):(ne(it),$t(le).then(ie))}else ie(null)}let ae=new Map,sn=new Map;function An(z,P){let it=sn.get(z);if(!it){let yt=p,gt=new Audio;gt.preload="auto",gt.src=zt(P.file);let Ft=yt.createMediaElementSource(gt),re=yt.createGain();xe(Ft,re),xe(re,w.music),it={el:gt,src:Ft,g:re},sn.set(z,it)}return it}function Cn(){if(!(!i||!Dt()||!x))for(let z of Object.keys(M.music)){let P=M.music[z];P.loop===!1&&An(z,P)}}function $n(){if(!p)return;let z=p.currentTime;_t.tick(z),Lt.tick(z);let P=_t.want,it=P?M.music[P]:void 0,yt=it&&it.duckAmbience!==void 0?it.duckAmbience:1;yt!==v&&O&&(O.gain.cancelScheduledValues(z),O.gain.setTargetAtTime(yt,z,yt<v?.2:.5),v=yt);for(let gt=ce.length-1;gt>=0;gt--){let Ft=ce[gt];Ft._looper&&Ft._looper.tick(z),z>Ft._stopAt&&(Ft._looper&&Ft._looper.dispose(),Ft._node&&Ft._node.disconnect(),Ft._pan&&Ft._pan.disconnect(),Ft._node=null,Ft._pan=null,Ft._looper=null,Ft._synth=null,ce.splice(gt,1))}for(let gt=yn.length-1;gt>=0;gt--)yn[gt].done(z)&&(yn[gt].dispose(),yn.splice(gt,1))}let yn=[];function _n(){if(!N){N=!0,Ie.unlocked=!0,Wn(),!n&&!R&&(R=setInterval($n,120)),un(),we();for(let z=0;z<ce.length;z++)ce[z].pending&&ce[z].playing&&Te(ce[z])}}function un(){if(x){if(Rt!==null){let z=M.scenes[Rt];z&&(_t.set(z.music||null,Bt),Lt.set(z.ambience||null,Bt)),Rt=null,Cn()}_t.apply(),Lt.apply()}}function ta(){let z=ut();if(!z)return Promise.resolve(!1);if(n)return _n(),Promise.resolve(!0);let P=z;return P.state==="running"?(_n(),Promise.resolve(!0)):P.resume().then(()=>(P.state==="running"&&_n(),P.state==="running"),()=>!1)}let Pn=["pointerdown","keydown","touchend"],$r=()=>{ta()},Sr=!1;function lo(){if(!(!e||!s||n||Sr)){Sr=!0;for(let z of Pn)e.addEventListener(z,$r,{capture:!0,passive:!0})}}function Wn(){if(!(!e||!Sr)){Sr=!1;for(let z of Pn)e.removeEventListener(z,$r,{capture:!0})}}lo();let ia=!1;e&&s&&!n&&t.pauseWhenHidden!==!1&&e.document&&e.document.addEventListener("visibilitychange",()=>{let z=p;!z||!N||(e.document.hidden?z.state==="running"&&(ia=!0,_t.hold(!0),Lt.hold(!0),z.suspend()):ia&&(ia=!1,z.resume(),_t.hold(!1),Lt.hold(!1)))});function Xe(){x=!0,ot.clear(),se=null,we(),K!==null&&Ee(K),N&&un()}let Se;if(t.manifest)E=t.manifestUrl?t.manifestUrl.replace(/[^/]*$/,""):"",Se=Promise.resolve();else if(!s||typeof fetch!="function"||!t.manifestUrl)x=!0,Se=Promise.resolve();else{let z=t.manifestUrl;E=z.replace(/[^/]*$/,""),Se=fetch(z).then(P=>P.ok?P.json():null).then(P=>{P&&typeof P=="object"&&(M=Nd(P).manifest,Ie.manifest=M)},()=>{}).then(Xe)}let Ie={enabled:s,unlocked:!1,ready:Se,manifest:M,manifestUrl:t.manifestUrl??"",seed:t.seed===void 0?658704:t.seed,get context(){return p},unlock:ta,trace(z=!0){q=!!z,z&&(_=[])},get tracing(){return q},traceEvents(){return _},setClock(z){k=z},async preloadAsync(z){if(!s)return;await Se;let P=z?Vt(z):Object.keys(M.sfx),it=[];for(let yt of P){let gt=Qt(yt);if(gt)for(let Ft of gt)it.push($t(at(Ft,"sfx")))}await Promise.all(it)},update:$n,setVolume(z,P){q&&!U&&S("volume",z,null,void 0,P),z in g&&(g[z]=Math.min(1,Math.max(0,P)),C(.02),G())},getVolume(z){return g[z]===void 0?0:g[z]},setMuted(z){q&&!U&&S("muted",null,null,void 0,!!z),y=!!z,C(.02),G()},get muted(){return y||!s},setListener(z,P){if(!(z===j&&P===L)){q&&!U&&S("listener",null,null,void 0,z,P),j=z,L=P;for(let it=0;it<ce.length;it++)ce[it]._pos&&ce[it].playing&&Be(ce[it],.04)}},play:ue,stop:$e,loop:Ut,sfxLoop(z){if(!z||typeof z.id!="string")return null;let P=z.key===void 0?z.id:String(z.key),it=ae.get(P);if(z.on===!1)return it&&(it.stop(z.fade===void 0?.15:z.fade),ae.delete(P)),null;if(it&&it.playing&&(it.id===z.id||it.id===te(z.id)))return z.x!==void 0&&z.y!==void 0&&it.setPosition(z.x,z.y),z.gain!==void 0&&it.setGain(z.gain),it;it&&(it.stop(.1),ae.delete(P));let yt=Ut(z.id,z);return yt.playing&&ae.set(P,yt),yt},sfxLoopOn(z){let P=ae.get(String(z));return!!P&&P.playing},stopLoops(z=.1){for(let P of ae.values())P.stop(z);ae.clear()},ui(z,P=1){return Od.gain=P,ue(z,Od)},playMusic(z,P){let it=P&&P.fade!==void 0?P.fade:1.5;q&&!U&&S("music",z,null,void 0,it),_t.set(z,it)},stopMusic(z=1.5){q&&!U&&S("music",null,null,void 0,z),_t.set(null,z)},playAmbience(z,P){let it=P&&P.fade!==void 0?P.fade:2;q&&!U&&S("amb",z,null,void 0,it),Lt.set(z,it)},setScene(z,P){Bt=P&&P.fade!==void 0?P.fade:2,q&&!U&&S("scene",z,null,void 0,Bt),Rt=z,K!==z&&(K=z,Ee(z)),Ie.preloadScene(z),Dt()&&un()},preloadScene(z){if(!s||!x)return;let P=M.scenes[z];P&&(i?(_t.warm(P.music),Lt.warm(P.ambience)):(P.music&&M.music[P.music]&&lt(zt(M.music[P.music].file),"music"),P.ambience&&M.ambience[P.ambience]&&lt(zt(M.ambience[P.ambience].file),"ambience")),z!==K&&t.preloadSfx!==!1&&be(ve(z),!1))},preload(z){if(!(!s||!x))for(let P of Vt(z))he(P,!0,!0)},stinger(z,P){if(q&&!U&&S("stinger",z,P),!!Dt()){U++;try{Ie._stinger(z,P)}finally{U--}}},_stinger(z,P){let it=p;!M.music[z]&&M.aliases&&M.aliases[z]&&(z=M.aliases[z]);let yt=M.music[z],gt=P&&P.duck!==void 0?P.duck:.3,Ft=(P&&P.gain!==void 0?P.gain:1)*(yt&&yt.gain!==void 0?yt.gain:1);if(!yt){Ie.duck(gt,.8),ue(z,Z2);return}let re=()=>{let le=at(zt(yt.file),"sfx");$t(le).then(en=>{if(!p)return;if(!en){Ie.duck(gt,.8),tl(it,w.music,"pickup",{gain:Ft});return}let ln=nl(p,en,w.music,{loop:!1});ln.start(p.currentTime+.01,Ft,0),yn.push(ln),Ie.duck(gt,Math.max(.3,en.duration-.6))})},ie=W.get(zt(yt.file));if(i&&!(ie&&ie.buffer)){let le=An(z,yt);le.g.gain.cancelScheduledValues(it.currentTime),le.g.gain.setValueAtTime(Ft,it.currentTime);try{le.el.currentTime=0}catch{}let en=le.el.play();en&&typeof en.catch=="function"&&en.catch(ln=>{!ln||ln.name==="AbortError"||(ln.name==="NotAllowedError"&&(i=!1),re())}),Ie.duck(gt,Math.max(.3,(yt.duration||3)-.6));return}re()},duck(z=.35,P=1,it=.08,yt=.9){if(q&&!U&&S("duck",null,null,void 0,z,P,it,yt),!p||!T)return;let gt=p.currentTime,Ft=T.gain;Ft.cancelScheduledValues(gt),Ft.setTargetAtTime(z,gt,it/3),Ft.setTargetAtTime(1,gt+it+P,yt/3)},setLowpass(z,P=.25){if(q&&!U&&S("lowpass",null,null,void 0,z,P),!p||!Y)return;let it=typeof z=="number"?z:z===!0?Gi.pause:z===!1?Gi.off:Gi[z]||Gi.off,yt=p.currentTime;Y.frequency.cancelScheduledValues(yt),Y.frequency.setTargetAtTime(it,yt,Math.max(.005,P/3)),Y.Q.setTargetAtTime(z==="underwater"?1.6:.7,yt,.05)},registerBuffer(z,P,it="sfx"){let yt=at(zt(z),it);yt.buffer=P,yt.failed=!1,yt.pins++},stats(){let z=0,P=0,it=0,yt=0,gt=0;for(let le of W.values())le.buffer&&(z++,it+=le.buffer.length*le.buffer.numberOfChannels*4,le.core&&(yt+=le.bytes)),le.data&&(gt+=le.data.byteLength),le.failed&&P++;let Ft=p?p.currentTime:0,re=0;for(let le of ht)le.end>Ft&&re++;for(let le of ct)le.end>Ft&&re++;let ie=le=>Math.round(le/1048576*10)/10;return{enabled:s,unlocked:N,state:p?p.state:"none",time:Ft,music:_t.id,musicWanted:_t.want,ambience:Lt.id,ambienceWanted:Lt.want,musicPos:_t.position(Ft),voices:re,loops:ce.length,files:W.size,decoded:z,failed:P,queued:$.length+B,decodedMB:ie(it),sfxIds:Object.keys(M.sfx).length,musicIds:Object.keys(M.music).length,sfxMB:ie(Z),capMB:ie(d),coreMB:ie(yt),compressedMB:ie(gt),evictions:A,streaming:i,musicStreamed:_t.streamed,ambienceStreamed:Lt.streamed,streams:_t.elements+Lt.elements+sn.size+et.size,musicLoops:_t.loops,sfxStreams:et.size,streamFallbacks:Jt,decks:p?Ed(p).made:0,scene:K,ambienceDuck:v,deferred:rt,lateMaxMs:Math.round(Mt*10)/10,lateIds:At.slice(),dropped:Nt,fallbacks:St,fallbackIds:tt.slice(),missing:It.slice(),limited:ft,notesPlayed:wt,notesDropped:jt}},note(z,P,it){if(q&&!U&&S("note",z,it,void 0,P),!Dt())return 0;let yt=p,gt=yt.currentTime+(it&&it.delay?Math.max(0,it.delay):0),Ft=-1;for(let ie=0;ie<Id;ie++)if(mt[ie]<=gt){Ft=ie;break}if(Ft<0)return jt++,0;let re=Sd(yt,T??w.music,z,P===0?0:Td(P),{len:it&&it.len,gain:it&&it.gain!==void 0?it.gain:1,when:gt});return mt[Ft]=gt+re,wt++,re},idStats(z){let P=ot.get(z);return P?{calls:P.calls,starts:P.starts,limited:P.limited}:{calls:0,starts:0,limited:0}},dispose(){R&&(clearInterval(R),R=null),Wn(),_t.dispose(),Lt.dispose();for(let z of sn.values()){z.el.pause(),z.el.removeAttribute("src");try{z.el.load()}catch{}z.src.disconnect(),z.g.disconnect()}for(let z of et.values()){z.el.pause(),z.el.removeAttribute("src");try{z.el.load()}catch{}z.src.disconnect(),z.g.disconnect(),z.pan&&z.pan.disconnect()}if(sn.clear(),et.clear(),ae.clear(),p&&!n){let z=p;z.state!=="closed"&&z.close()}p=null}};return t.manifest&&we(),Ie}var Od={bus:"ui",gain:1},Z2={gain:1},fl={gain:1,pan:0,pitch:1};function Nd(t){let e=[],n=[],r={music:{},ambience:{},sfx:{},scenes:{}};if(!t||typeof t!="object")return e.push("manifest is not an object"),{manifest:r,errors:e,warnings:n};let a=i=>typeof i=="number"&&Number.isFinite(i);for(let i of["music","ambience"]){let l=t[i]||{};for(let c of Object.keys(l)){let f=l[c];if(!f||typeof f.file!="string"||!f.file){e.push(`${i}.${c}: needs a "file"`);continue}for(let u of["duration","loopXfade","loopStart","loopEnd","gain","duckAmbience"])f[u]!==void 0&&!a(f[u])&&e.push(`${i}.${c}.${u}: not a number`);a(f.loopStart)&&a(f.loopEnd)&&f.loopEnd<=f.loopStart&&e.push(`${i}.${c}: loopEnd <= loopStart`),r[i][c]={...f}}}let o=t.sfx||{};for(let i of Object.keys(o)){let l=o[i];if(!l||!Array.isArray(l.files)||!l.files.length||!l.files.every(c=>typeof c=="string"&&c)){e.push(`sfx.${i}: needs "files": [non-empty strings]`);continue}for(let c of["gain","pitchVar","gainVar","max","cooldown","rate","burst","maxLoops","loopXfade","hz"])l[c]!==void 0&&!a(l[c])&&e.push(`sfx.${i}.${c}: not a number`);l.gains!==void 0&&(!Array.isArray(l.gains)||l.gains.length!==l.files.length)&&n.push(`sfx.${i}.gains: length differs from files`),r.sfx[i]={...l}}if(t.sets&&typeof t.sets=="object"){let i={};for(let l of Object.keys(t.sets)){let c=t.sets[l];if(!Array.isArray(c)){e.push(`sets.${l}: not a list`);continue}i[l]=c.filter(f=>typeof f=="string");for(let f of i[l])Dd(r,f,t.sets)||n.push(`sets.${l}: "${f}" matches no sfx`)}r.sets=i}let s=t.scenes||{};for(let i of Object.keys(s)){let l=s[i]||{};l.music&&!r.music[l.music]&&n.push(`scenes.${i}.music: no music "${l.music}"`),l.ambience&&!r.ambience[l.ambience]&&n.push(`scenes.${i}.ambience: no ambience "${l.ambience}"`);let c=Array.isArray(l.sfx)?l.sfx.filter(f=>typeof f=="string"):[];for(let f of c)Dd(r,f,t.sets)||n.push(`scenes.${i}.sfx: "${f}" matches no sfx`);r.scenes[i]={music:l.music,ambience:l.ambience,sfx:c}}if(t.aliases&&typeof t.aliases=="object"){let i={};for(let l of Object.keys(t.aliases)){let c=t.aliases[l];if(typeof c!="string"||!r.sfx[c]){n.push(`aliases.${l}: no sfx "${c}"`);continue}i[l]=c}r.aliases=i}return t.meta&&typeof t.meta=="object"&&(r.meta={...t.meta}),{manifest:r,errors:e,warnings:n}}function Dd(t,e,n){let r=Object.keys(t.sfx);if(e.startsWith("set:"))return!!(n&&n[e.slice(4)]);if(e.startsWith("category:")){let a=e.slice(9);return r.some(o=>t.sfx[o].category===a)}if(e.endsWith("*")){let a=e.slice(0,-1);return r.some(o=>o.startsWith(a))}return!!t.sfx[e]}fe();var ul=1<<20,qr=t=>Math.round(t*10)/10;function $i(t,e=0,n=new Set){if(t===null||typeof t!="object")return typeof t=="function"?void 0:typeof t=="number"&&!Number.isFinite(t)?String(t):t;if(n.has(t)||e>6)return"[\u2026]";if(n.add(t),ArrayBuffer.isView(t))return Array.from(t).slice(0,256);if(Array.isArray(t))return t.slice(0,256).map(a=>$i(a,e+1,n));let r={};for(let a of Object.keys(t)){let o=$i(t[a],e+1,n);o!==void 0&&(r[a]=o)}return r}function Cd(t,e={}){let n=e.target??globalThis,r=e.name??"__px",a=null,o=()=>{let l=t.stack||[];for(let c=l.length-1;c>=0;c--)if(l[c].scene&&l[c].scene.score)return l[c].scene.score;return null},s=()=>({frame:t.loop.frame,tick:t.tick,sceneTick:t.sceneTick,scene:t.sceneName,fps:Math.round(t.fps*10)/10,paused:t.loop.paused}),i={get ready(){return!!t.ready},set ready(l){t.ready=l},stats(){return{...t.renderer&&t.renderer.stats?t.renderer.stats:{},...s(),enterMs:qr(t.enterMs||0),bake:t.bake?{totalMs:qr(t.bake.totalMs),msPerScreen:qr(t.bake.msPerScreen)}:null}},state(){let l=t.scene,c=t.camera,f={...s(),time:t.renderer&&Number.isFinite(t.renderer.time)?t.renderer.time:t.tick/60,cam:c?{x:c.x,y:c.y}:null};return l&&typeof l.inspect=="function"&&Object.assign(f,$i(l.inspect(t))),f},boxes(){let l=t.scene,c=t.camera||{x:0,y:0};return!l||typeof l.boxes!="function"?[]:(l.boxes(t)||[]).map(f=>({name:String(f.name),x:+f.x,y:+f.y,w:+f.w,h:+f.h,vx:Math.round(+f.x-Math.floor(c.x)),vy:Math.round(+f.y-Math.floor(c.y)),...f.role?{role:String(f.role)}:null,...f.state?{state:String(f.state)}:null}))},figures(){let l=t.renderer;if(!l||typeof l.capture!="function")return null;let c=-1/0,f=[];for(let d of ji())Bi(d.name)&&d.t>c&&(c=d.t);for(let d of ji())Bi(d.name)&&d.t===c&&f.push(d.name);if(!f.length)return null;t.loop.step(0);let u=t.camera||{x:0,y:0},h=t.scene,m={};if(h&&typeof h.boxes=="function")for(let d of h.boxes(t)||[])d&&d.role&&(m[String(d.name)]=String(d.role));return $i(hd(l.capture("final"),{camX:u.x,camY:u.y,names:f,roles:m}))},bake(){return t.bake?{...t.bake,totalMs:qr(t.bake.totalMs),msPerScreen:qr(t.bake.msPerScreen),enterMs:qr(t.enterMs||0),stages:t.bake.stages.map(l=>({name:l.name,ms:qr(l.ms)}))}:t.enterMs?{scene:t.sceneName,enterMs:qr(t.enterMs),stages:[],totalMs:0,msPerScreen:0,warnings:[]}:null},step(l=1){return t.loop.pause(!0),typeof t.releaseTime=="function"?t.releaseTime():t.timeOverride=null,t.loop.step(Math.max(0,l|0)),s()},pause(l=!0){return!l&&typeof t.releaseTime=="function"&&t.releaseTime(),t.loop.pause(!!l),t.loop.paused},async time(l){return await t.seek(Number(l)||0),s()},set(l){let c={};for(let u of Object.keys(l||{})){let h=l[u];u==="cam"?typeof t.setCam=="function"?t.setCam(h):t.camOverride=h&&Number.isFinite(h.x)&&Number.isFinite(h.y)?{x:+h.x,y:+h.y}:null:u==="hud"?t.hud=!!h:u==="view"&&t.renderer?t.renderer.debugView=String(h):u==="env"&&t.renderer&&t.renderer.patchEnvironment?t.renderer.patchEnvironment(h):c[u]=h}if(Object.keys(c).length){Object.assign(t.extras,c);let u=t.scene;u&&typeof u.set=="function"&&u.set(c,t)}t.loop.paused&&t.loop.step(0);let f=t.camOverride?{x:t.camOverride.x,y:t.camOverride.y}:t.camName&&t.camera?{x:t.camera.x,y:t.camera.y}:null;return t.camName?{...s(),cam:f,camName:t.camName}:{...s(),cam:f}},capture(l="final",c=1){let f=t.renderer;return!f||typeof f.captureDataURL!="function"?null:(t.loop.step(0),f.captureDataURL(l,c))},layers(){return t.layers.map(l=>({name:l.name,z:l.z,parallax:l.parallax}))},lights(){let l=t.renderer,c=l&&typeof l.frameLights=="function"?l.frameLights():null;return Array.isArray(c)?c:[]},env(){let l=t.renderer?t.renderer.environment:null;return!l||typeof l!="object"?null:$i({palette:typeof l.palette=="string"?l.palette:null,litClamp:l.litClamp,emissiveGain:l.emissiveGain,lights:l.lights,bloom:l.bloom,grade:l.grade})},get input(){return t.input.script},audio:{events(){let l=t.audio;return l&&typeof l.traceEvents=="function"?l.traceEvents().slice():[]},score(){let l=o();return l?{loop:l.loop,beds:(l.beds||[]).map(c=>c.id),hits:l.hits??0}:null},async render(l){let c=t.audio;if(!c||typeof c.traceEvents!="function")return null;let f={};for(let m of["master","music","ambience","sfx","ui"])f[m]=c.getVolume(m);if(l.score){let m=o();if(!m)return{error:"the scene has no score (give it score: createScore({ \u2026 }), sound.md \xA79)"};let d=await pc(m,{from:l.from??0,seconds:l.seconds,manifest:c.manifest,manifestUrl:c.manifestUrl,volumes:f,seed:c.seed});return a=ol(d.buffer),{bytes:a.length,chunks:Math.ceil(a.length/ul),sampleRate:d.buffer.sampleRate,channels:d.buffer.numberOfChannels,events:d.events,seamless:d.seamless,xfade:d.xfade,loop:m.loop,...il(d.buffer)}}let u=c.traceEvents(),h=await rl(u,{from:l.from??0,seconds:l.seconds,manifest:c.manifest,manifestUrl:c.manifestUrl,volumes:f,seed:c.seed});return a=ol(h),{bytes:a.length,chunks:Math.ceil(a.length/ul),sampleRate:h.sampleRate,channels:h.numberOfChannels,events:u.length,...il(h)}},chunk(l){if(!a)return"";let c=a.subarray(l*ul,Math.min(a.length,(l+1)*ul)),f="";for(let u=0;u<c.length;u+=32768)f+=String.fromCharCode.apply(null,c.subarray(u,u+32768));return btoa(f)}},get renderer(){return t.renderer},get app(){return t}};try{n[r]=i}catch{}return i}var YS=new Float32Array(2);fe();function Q2(){let t,e=function(){};return t=new Proxy(e,{get(n,r){if(r===Symbol.toPrimitive)return a=>a==="string"?"":0;if(r!=="then")return r==="length"?0:t},apply(){return t},set(){return!0}}),t}function Pd(t=Rn().w,e=Rn().h){let n=Q2(),r=[],a={headless:!0,width:t,height:e,time:0,camera:{x:0,y:0},stats:{drawCalls:0,lights:0},lightPending:!1,skyPending:!1,layersPending:!1,contextLost:!1,debugView:"final",layers:[],env:null,batch:n,fx:n,ui:n,begin(o,s){a.camera.x=o?o.x:0,a.camera.y=o?o.y:0,s!==void 0&&(a.time=s),r.length=0},end(){},setLayers(o){a.layers=o},setEnvironment(o){a.env=o},get environment(){return a.env},preloadPalette(){},addLight(o){o&&r.length<64&&r.push(o)},frameLights(){return r.map(o=>({name:typeof o.name=="string"?o.name:"",x:o.x,y:o.y,radius:o.radius,kind:typeof o.kind=="string"?o.kind:"pool",intensity:o.intensity??1,color:o.color?[o.color[0],o.color[1],o.color[2]]:[1,1,1]}))},finishLight(){},finishSky(){},settle(){},capture(){return null},captureDataURL(){return null},setScreenShake(){},clientToView(o,s){return{x:o,y:s}},dispose(){}};return new Proxy(a,{get(o,s){return s in o?o[s]:n}})}function Mc(t=""){let e={},n=t.startsWith("?")?t.slice(1):t;for(let s of n.split("&")){if(!s)continue;let i=s.indexOf("="),l=decodeURIComponent(i<0?s:s.slice(0,i));e[l]=i<0?"1":decodeURIComponent(s.slice(i+1).replace(/\+/g," "))}let r={raw:e},a=s=>{let i=Number(e[s]);return e[s]!==void 0&&Number.isFinite(i)?i:void 0},o=s=>e[s]!==void 0&&e[s]!=="0"&&e[s]!=="false";if(a("seed")!==void 0&&(r.seed=a("seed")>>>0),e.paused!==void 0&&(r.paused=o("paused")),a("t")!==void 0&&(r.t=a("t")),e.cam){let[s,i]=e.cam.split(",").map(Number);e.cam.includes(",")&&Number.isFinite(s)&&Number.isFinite(i)?r.cam={x:s,y:i}:r.camName=e.cam}if(e.view&&(r.view=e.view),e.nohud!==void 0&&(r.nohud=o("nohud")),(e.q==="high"||e.q==="med"||e.q==="low"||e.q==="auto")&&(r.q=e.q),e.nopasses&&(r.nopasses=e.nopasses),(o("nofx")||e.nopasses!==void 0&&e.nopasses.split(",").map(s=>s.trim()).includes("fx"))&&(r.nofx=!0),o("noair")&&(r.noair=!0),o("baketime")&&(r.baketime=!0),e.mute!==void 0&&(r.mute=o("mute")),a("scale")!==void 0&&(r.scale=a("scale")),e.env)try{let s=JSON.parse(e.env);s&&typeof s=="object"&&!Array.isArray(s)?r.env=s:r.envError="not a JSON object"}catch(s){r.envError=String(s.message||s)}return r}function J2(t,e,n){let a=(typeof t=="string"?Mc(t).raw:t&&typeof t.raw=="object"&&t.raw!==null?t.raw:t||{})[e];if(a===void 0)return n;if(typeof n=="number"){let o=Number(a);return a.trim()!==""&&Number.isFinite(o)?o:n}return typeof n=="boolean"?!(a==="0"||a==="false"||a==="off"||a==="no"):a}function Ud(t,e){let n=e??(typeof location<"u"?location.search:""),r=Mc(n);return r.env?Wi(t,r.env):t}function Wi(t,e){if(!e)return t;let n={...t};for(let r of Object.keys(e)){let a=e[r],o=n[r];n[r]=a&&typeof a=="object"&&!Array.isArray(a)&&o&&typeof o=="object"&&!Array.isArray(o)?Wi(o,a):a}return n}async function Bd(t){let e=globalThis,n=typeof t.params=="object"?t.params:Mc(t.params??(e.location?String(e.location.search):"")),r=Bc(),a=t.renderer&&typeof t.renderer=="object"&&t.renderer.width>0&&t.renderer.height>0?t.renderer:null,o=t.width??(a?a.width:r.w),s=t.height??(a?a.height:r.h);ls(o,s,t.unit??(r.w===o&&r.h===s?r.k:void 0));let i=null;if(t.renderer&&typeof t.renderer=="object")i=t.renderer;else if(e.__PX_NODE_RUN__)i=Pd(o,s);else if(t.canvas||typeof t.renderer=="function"){let h={width:o,height:s,...t.rendererOptions??{}};n.q&&n.q!=="auto"&&(h.quality=n.q),n.nopasses&&(h.nopasses=n.nopasses),n.scale&&(h.scale=n.scale),i=(typeof t.renderer=="function"?t.renderer:(await Promise.resolve().then(()=>(T0(),rh))).createRenderer)(t.canvas,h),n.q==="auto"&&typeof i.setAutoQuality=="function"&&i.setAutoQuality(!0)}i&&n.view&&(i.debugView=n.view),i&&n.noair&&i.fx&&(i.fx.skipAir=!0);let l={base:null,patch:n.env??null};if(n.envError&&e.console&&e.console.error(`pixelcore: env= URL parameter ignored (${n.envError})`),i&&typeof i.setEnvironment=="function"){let h=i.setEnvironment.bind(i);i.setEnvironment=(m,...d)=>(l.base=m,h(Wi(m,l.patch),...d)),i.patchEnvironment=m=>(l.patch=m?Wi(l.patch??{},m):null,l.base&&h(Wi(l.base,l.patch)),l.patch)}let c=t.input&&typeof t.input.update=="function"?t.input:Vc(t.input??{}),f=null;t.audio&&typeof t.audio.play=="function"?f=t.audio:t.audio&&(f=sl({...t.audio,muted:n.mute===!0||t.audio.muted===!0}));let u=tx(t,n,i,c,f,o,s);return t.canvas&&i&&typeof i.clientToView=="function"&&c.pointer&&t.pointer!==!1&&c.pointer.attach(t.canvas,(h,m)=>i.clientToView(h,m)),f&&typeof f.setClock=="function"&&f.setClock(()=>u.tick*Qa),t.pageContract!==!1&&(typeof e.window<"u"||t.pageContract===!0)&&Cd(u),await u.enterInitial(),u}function tx(t,e,n,r,a,o,s){let i=globalThis,l=()=>typeof performance<"u"?performance.now():Date.now(),c=(e.seed??t.seed??1)>>>0,f=Wc(),u=[],h={x:0,y:0},m={x:0,y:0};function d(k){for(let S=u.length-1;S>=0;S--){let I=u[S].scene.cameras,W=I?I[k]:void 0;if(W!==void 0)return typeof W=="function"&&(W=W(_)),W?(Array.isArray(W)?(m.x=+W[0],m.y=+W[1]):Number.isFinite(W.cx)&&Number.isFinite(W.cy)?(m.x=W.cx-o/2,m.y=W.cy-s/2):(m.x=+W.x,m.y=+W.y),Number.isFinite(m.x)&&Number.isFinite(m.y)?m:null):null}return null}let g=0,y=0,M=0,E=0,x=null,p=0,b=0;function w(k,S){let I=t.scenes[k];if(!I)throw new Error(`app: no scene "${k}" (have: ${Object.keys(t.scenes).join(", ")})`);let W=typeof I=="function"?I(_,S):I;return W.name||(W.name=k),W}function T(){for(let k of r.actions)r.consume(k)}function O(k,S){let I=w(k,S);if(u.push({name:k,scene:I,data:S}),_.sceneTick=0,_.sceneRng=_.rng.fork(ho(k)),!I.enter)return;let W=l(),$=I.enter(_,S);return $&&typeof $.then=="function"?$.then(()=>{_.enterMs=l()-W,v(k)}):(_.enterMs=l()-W,v(k),$)}function v(k){if(!e.baketime||!i.console)return;let S=_.bake&&_.bake.scene===k?_.bake:null,I=`[bake] scene "${k}": enter ${_.enterMs.toFixed(1)} ms`;if(!S){i.console.info(`${I} (per-stage times: pass the whole bakeScene result to app.setLayers(baked))`);return}let W=S.stages.map($=>`  ${$.name.padEnd(18)} ${$.ms.toFixed(1).padStart(8)} ms`).join(`
`);i.console.info(`${I}, bake ${S.totalMs.toFixed(1)} ms (${S.msPerScreen.toFixed(1)} ms per screen)
${W}${S.warnings.length?`
  warnings: ${S.warnings.join(" | ")}`:""}`)}function Y(k){k.exit&&k.exit(_),k.score&&typeof k.score.stop=="function"&&k.score.stop()}function N(){for(;u.length;)Y(u.pop().scene)}function R(){let k=u.length-1;for(;k>0&&u[k].scene.modal===!1;)k--;return k<0?0:k}function j(){let k=u.length-1;for(;k>0&&u[k].scene.transparent;)k--;return k<0?0:k}function L(k){if(_.tick++,r.update(),x&&q(),!x||x.phase==="in"){let S=u.slice(R());for(let W=S.length-1;W>=0;W--){let $=S[W];u.includes($)&&$.scene.update&&$.scene.update(k,_)}_.sceneTick++;let I=u[u.length-1];I&&I.scene.score&&a&&_.timeOverride===null&&I.scene.score.update(_.loop.frame*Qa+_.timeOffset,a)}_.feel&&typeof _.feel.tick=="function"&&_.feel.tick(k),t.onTick&&t.onTick(_)}function V(k){_.tick++,r.update();let S=u[u.length-1];S&&S.scene.frozenUpdate&&S.scene.frozenUpdate(k,_),_.feel&&typeof _.feel.tick=="function"&&_.feel.tick(k),t.onTick&&t.onTick(_)}function q(){if(!x)return;let k=x.o;if(x.t++,x.phase==="out"){if(p=k.out>0?Math.min(1,x.t/k.out):1,x.t>=k.out){x.phase="enter",x.t=0,p=1,N(),T();let S=O(x.name,x.data);if(S&&typeof S.then=="function"){let I=x;x.pending=S.then(()=>{I.done=!0},W=>{I.done=!0,_.error=W,console.error(W)})}else x.done=!0}}else if(x.phase==="enter")p=1,x.done&&(x.phase="hold",x.t=0,_.loop.resetAccumulator());else if(x.phase==="hold"){p=1;let S=n&&n.lightPending&&x.t<90;x.t>=k.hold&&!S&&(x.phase="in",x.t=0)}else if(p=k.in>0?Math.max(0,1-x.t/k.in):0,x.t>=k.in){p=0;let S=x.resolve;x=null,S()}}function U(k){let S=typeof performance<"u"?performance.now():Date.now();if(E&&(g+=S-E,y++,g>=500&&(M=y*1e3/g,g=0,y=0)),E=S,_.frames++,!n){x||(_.ready=!0);return}let I=j(),W=null;for(let Z=u.length-1;Z>=I;Z--)if(u[Z].scene.camera){W=u[Z].scene.camera;break}let $=_.camName&&!_.camOverride?d(_.camName):null;if(_.camOverride?(h.x=_.camOverride.x,h.y=_.camOverride.y):$?(h.x=$.x,h.y=$.y):W&&typeof W.interp=="function"?W.interp(k,h):W?(h.x=W.x,h.y=W.y):(h.x=0,h.y=0),typeof n.setScreenShake=="function"){let Z=W&&!_.camOverride&&!$&&!x;n.setScreenShake(Z&&W.shakeX||0,Z&&W.shakeY||0)}let B=_.timeOverride!==null?_.timeOverride:(_.loop.frame+k)*Qa+_.timeOffset;n.begin(h,B);for(let Z=I;Z<u.length;Z++){let A=u[Z].scene;A.render&&A.render(n,k,_)}if(!_.fx&&n.fx&&typeof n.fx.clear=="function"&&n.fx.clear(),_.hud&&n.ui){let Z=_.uiUnit>1?yd(n.ui,_.uiUnit):n.ui;for(let A=I;A<u.length;A++){let F=u[A].scene;F.drawUi&&F.drawUi(Z,_)}}p>0&&n.ui&&n.ui.rect(0,0,o,s,b,p),n.end(),a&&typeof a.setListener=="function"&&(a.setListener(h.x+o/2,h.y+s/2),a.update()),_.firstFrame?!_.ready&&!n.lightPending&&!x&&(_.ready=!0):(_.firstFrame=!0,n.lightPending||(_.ready=!0))}let H=Uc({update:L,frozenUpdate:V,render:U,now:t.clock?.now,raf:t.clock?.raf,caf:t.clock?.caf}),_={opts:t,params:e,width:o,height:s,frame:Rn(),seed:c,renderer:n,input:r,audio:a,events:f,loop:H,rng:za(c),sceneRng:za(c),feel:null,tick:0,sceneTick:0,frames:0,hud:e.nohud!==!0,uiUnit:t.uiUnit==="frame"?ic(Rn()):Math.max(1,Math.round(t.uiUnit||1)),fx:e.nofx!==!0,camOverride:e.cam??null,camName:e.camName??"",setCam(k){if(_.camOverride=null,_.camName="",k==null||k==="")return null;if(typeof k=="string"){let $=k.split(",").map(Number);if(k.includes(",")&&Number.isFinite($[0])&&Number.isFinite($[1]))return _.camOverride={x:$[0],y:$[1]},_.camOverride;_.camName=k;let B=d(k);return B?{x:B.x,y:B.y}:k}let S=k,I=Array.isArray(S)||ArrayBuffer.isView(S)?+S[0]:+S.x,W=Array.isArray(S)||ArrayBuffer.isView(S)?+S[1]:+S.y;return Number.isFinite(I)&&Number.isFinite(W)&&(_.camOverride={x:I,y:W}),_.camOverride},timeOverride:null,timeOffset:0,ready:!1,firstFrame:!1,error:null,layers:[],extras:{},stack:u,get scene(){return u.length?u[u.length-1].scene:null},get sceneName(){return u.length?u[u.length-1].name:""},get transitioning(){return x!==null},get fade(){return p},get fps(){return M},get camera(){return h},enterMs:0,bake:null,param(k,S){return J2(e,k,S)},start(){H.start()},releaseTime(){_.timeOverride!==null&&(_.timeOffset=_.timeOverride-_.loop.frame*Qa,_.timeOverride=null)},stop(){H.stop()},setLayers(k,S){if(!Array.isArray(k)){let I=k&&k.stats;if(I&&I.ms){let W=Object.keys(I.ms).filter($=>$!=="total").map($=>({name:$,ms:+I.ms[$]||0}));_.bake={scene:_.sceneName,stages:W,totalMs:+I.ms.total||W.reduce(($,B)=>$+B.ms,0),msPerScreen:+I.msPerScreen||0,warnings:(I.warnings||[]).map(String)}}k=k.layers}if(!Array.isArray(k))throw new Error("app.setLayers: expected the layers array or a bakeScene result ({ layers, stats })");_.layers=k.map(I=>({name:I.name,z:I.z,parallax:I.parallax})),n&&typeof n.setLayers=="function"&&n.setLayers(k,S)},switchTo(k,S,I={}){let W=()=>{},$=new Promise(Z=>{W=Z}),B={out:I.out??11,hold:I.hold??2,in:I.in??14,color:I.color??0};return b=B.color,x={phase:"out",t:0,o:B,name:k,data:S,pending:null,done:!1,resolve:W},$},replace(k,S){return N(),T(),O(k,S)},push(k,S){return T(),O(k,S)},pop(){let k=u.pop();return k&&Y(k.scene),T(),k?k.scene:null},async seek(k){H.pause(!0);let S=u[u.length-1];if(!S)return;if(S.scene.score&&S.scene.score.seek(k),S.scene.time){_.timeOverride=k,S.scene.time(k,_),H.step(0);return}_.timeOverride=null;let I=Math.max(0,Math.round(k/Qa));if(I<_.sceneTick){let{name:$,data:B}=S;u.pop(),Y(S.scene),r.reset();let Z=O($,B);Z&&typeof Z.then=="function"&&await Z}let W=I-_.sceneTick;H.step(W>0?W:0)},async enterInitial(){let k=O(t.initial,t.initialData);k&&typeof k.then=="function"&&await k,e.t!==void 0?await _.seek(e.t):H.step(0),n&&!_.ready&&typeof n.finishLight=="function"&&!x&&(n.finishLight(),H.step(0)),e.paused&&H.pause(!0)}};return _}fn();var kr=Xn([9063708,12876340,15179602,16171130,16507056],5),wc=Xn([12614712,14522960,15776890],3),Hi=Xn([10127990,14207150,16248024,16775920],4),jd=Xn([5530222,9150638,12899291,15660278],3),Xd=Xn([4007954,7228962,11045210,14272158],3),qd=Xn([10376544,14256786,16040644],3),Gd=[kr,Hi,jd,Xd,qd,wc],ex=Math.PI*2,nx={parts:{farCoat:{ramp:kr,dim:2,layer:"body",flat:!0,seam:!1},farWhite:{ramp:Hi,dim:2,layer:"body",flat:!0,seam:!1,base:3},coatBody:{ramp:kr,layer:"body",flat:!0,seam:!1},white:{ramp:Hi,layer:"body",flat:!0,seam:!1,base:3},stripe:{ramp:wc,layer:"body",flat:!0,seam:!1,base:0},earFar:{ramp:kr,dim:1,layer:"head",flat:!0,seam:!1},ear:{ramp:kr,layer:"head",flat:!0,seam:!1},headCoat:{ramp:kr,layer:"head",flat:!0,seam:!1},headStripe:{ramp:wc,layer:"head",flat:!0,seam:!1,base:0},faceWhite:{ramp:Hi,layer:"head",flat:!0,seam:!1,base:3},pink:{ramp:qd,layer:"head",flat:!0},lid:{ramp:kr,layer:"head",flat:!0,base:0},fogNear:{ramp:jd,layer:"head",flat:!0,base:1},fogFar:{ramp:Xd,layer:"head",flat:!0}},add(t,e,n){$d(t,e,n,null)}};function $d(t,e,n,r){let a=e.L,o=t.part,s=t.front,i=r?.mode??"stand",l=i==="free"?r.pitch??0:0,c=i==="free"?r.lift??0:0,f=(r?.head??0)*.07*a,u=(r?.tail??0)*.06*a,h=(r?.ear??0)*.03*a,m=(r?.breath??0)*.008*a,d=Math.cos(l),g=Math.sin(l),y=(V,q)=>V*d-(q-.55*a)*g,M=(V,q)=>.55*a+V*g+(q-.55*a)*d+c,E=(V,q,U,H,_,k,S)=>t.capsule(y(V,q),M(V,q),y(U,H),M(U,H),_,k,S),x=(V,q,U,H,_,k=0)=>t.ellipse(y(V,q),M(V,q),U,H,_,k-l),p=(V,q)=>t.poly(V.map(U=>y(U[0],U[1])),V.map(U=>M(U[0],U[1])),V.length,q),b=(V,q,U,H,_)=>t.line(y(V,q),M(V,q),y(U,H),M(U,H),_),w=[[.37,.035],[.29,.035],[-.33,.035],[-.25,.035]];if(i==="walk"&&r){let V=[.25,.75,0,.5];for(let q=0;q<4;q++){let U=ex*((r.stride??0)+V[q]);w[q][0]+=Math.sin(U)*.13,w[q][1]+=Math.max(0,Math.cos(U))*.07}}else if(i==="free"&&r?.feet)for(let V=0;V<4;V++)w[V][0]+=r.feet[V*2]/a,w[V][1]+=r.feet[V*2+1]/a;let T=(V,q,U)=>x(V*a+.02*a,Math.max(q,.03)*a,.075*a,.034*a,U),O=(V,q,U)=>{let[H,_]=w[V],k=(V===0?.37:.3)*a,S=.54*a,I=(k+H*a)/2-.035*a,W=(S+_*a)/2;E(k,S,I,W,.072*a,.052*a,q),E(I,W,H*a,Math.max(_,.05)*a,.05*a,.042*a,q),T(H,_,U)},v=(V,q,U)=>{let[H,_]=w[V],k=(V===2?-.33:-.26)*a;x(k-.02*a,.47*a,.155*a,.2*a,q,.25);let S=k+.05*a,I=.3*a,W=H*a-.04*a,$=Math.max(_+.1,.14)*a;E(S,I,W,$,.062*a,.046*a,q),E(W,$,H*a,Math.max(_,.05)*a,.046*a,.042*a,q),T(H,_,U)},Y=(V,q,U,H)=>{let _=[[V,q],[V-.13*a,q+.16*a],[U-.03*a+u*.5,(q+H)/2],[U+u,H]],k=[o.coatBody,o.stripe,o.coatBody,o.white];for(let S=0;S<3;S++)E(_[S][0],_[S][1],_[S+1][0],_[S+1][1],(.06-S*.006)*a,(.054-S*.006)*a,k[S]);E(_[3][0],_[3][1],_[3][0]+.015*a,_[3][1]+.06*a,.046*a,.038*a,o.white)},N=()=>{let V=[[-.34,.73,.64],[-.2,.76,.65],[-.06,.77,.68],[.08,.76,.66],[.2,.74,.65],[.3,.71,.64]];for(let[q,U,H]of V)E(q*a,U*a+m,(q+.05)*a,H*a,.011*a,.009*a,o.stripe);E(-.4*a,.56*a,-.3*a,.48*a,.013*a,.011*a,o.stripe),E(.3*a,.4*a,.38*a,.4*a,.011*a,.011*a,o.stripe),E(.31*a,.3*a,.38*a,.3*a,.011*a,.011*a,o.stripe)};if(n==="body"){if(t.z(0),s>.85)return rx(t,e,o,i,r);if(s<-.85)return ix(t,e,o,i,u);if(i==="sit"){E(-.34*a,.05*a,.05*a,.04*a,.045*a,.042*a,o.coatBody),E(.05*a,.04*a,.34*a,.05*a,.042*a,.038*a,o.stripe),x(.38*a,.05*a,.06*a,.035*a,o.white),x(-.24*a,.28*a,.24*a,.3*a,o.coatBody,-.15),p([[-.38*a,.1*a],[-.1*a,.62*a],[.22*a,.8*a],[.4*a,.72*a],[.42*a,.34*a],[.3*a,.08*a],[-.05*a,.05*a]],o.coatBody),x(.36*a,.54*a,.07*a,.22*a,o.white,.08),x(-.02*a,.07*a,.11*a,.04*a,o.white),E(.24*a,.46*a,.25*a,.06*a,.055*a,.045*a,o.farCoat),x(.28*a,.04*a,.07*a,.033*a,o.farWhite),E(.36*a,.46*a,.37*a,.06*a,.06*a,.048*a,o.coatBody),x(.4*a,.04*a,.075*a,.034*a,o.white),E(-.3*a,.52*a,-.2*a,.4*a,.013*a,.011*a,o.stripe),E(-.14*a,.6*a,-.06*a,.48*a,.013*a,.011*a,o.stripe);return}if(i==="lie"||i==="curl"){let V=i==="curl";Y(-.42*a,.22*a,-.58*a,.3*a),x(0,(V?.3:.26)*a,(V?.44:.5)*a,(V?.3:.24)*a,o.coatBody),x(-.3*a,.24*a,.2*a,.22*a,o.coatBody,.2),V||(E(.34*a,.14*a,.62*a,.06*a,.055*a,.045*a,o.coatBody),x(.66*a,.045*a,.07*a,.033*a,o.white),x(.4*a,.3*a,.09*a,.16*a,o.white,.3)),ax(a,o,E);return}Y(-.43*a,.64*a,-.52*a,1.08*a),O(1,o.farCoat,o.farWhite),v(3,o.farCoat,o.farWhite),p([[-.45*a,.6*a],[-.4*a,.74*a],[-.16*a,.79*a+m],[.14*a,.79*a+m],[.34*a,.75*a],[.45*a,.62*a],[.44*a,.47*a],[.32*a,.41*a],[.04*a,.43*a],[-.26*a,.43*a],[-.42*a,.48*a]],o.coatBody),x(-.34*a,.59*a,.16*a,.19*a,o.coatBody),x(.32*a,.57*a,.15*a,.2*a,o.coatBody),p([[.26*a,.77*a],[.48*a,.9*a+f],[.6*a,.72*a+f],[.45*a,.46*a],[.32*a,.52*a]],o.coatBody),v(2,o.coatBody,o.white),O(0,o.coatBody,o.white),N();return}if(n!=="head")return;if(t.z(0),s>.85)return ox(t,e,o,r,f,h);if(s<-.85)return sx(t,e,o,h);let R=.54*a,j=.86*a+f;i==="sit"&&(R=.34*a,j=.94*a+f),i==="lie"&&(R=.56*a,j=.56*a+f),i==="curl"&&(R=.34*a,j=.34*a);let L=.165*a;x(R-L*.1,j-L*.55,L*1.02,L*.92,o.coatBody),i!=="lie"&&i!=="curl"&&(p([[.26*a,.77*a],[.48*a,.9*a+f],[.6*a,.72*a+f],[.45*a,.46*a],[.32*a,.52*a]],o.coatBody),i==="sit"?x(.36*a,.54*a,.07*a,.22*a,o.white,.08):x((.42+s*.02)*a,.58*a,(.055+s*.045)*a,.155*a,o.white,.12)),p([[R-L*.72,j+L*.42],[R-L*.1,j+L*.62],[R-L*.52-h,j+L*1.52]],o.earFar),p([[R-L*.48,j+L*.55],[R+L*.38,j+L*.68],[R-L*.02-h,j+L*1.72]],o.ear),x(R-L*.06,j+L*.08,L*.92,L*.88,o.headCoat,-.05),p([[R+L*.3,j+L*.72],[R+L*.86,j+L*.34],[R+L*.92,j-L*.1],[R+L*.72,j-L*.62],[R+L*.18,j-L*.58]],o.headCoat),p([[R-L*.14,j+L*.82],[R+L*.1,j+L*.88],[R-L*.01-h,j+L*1.4]],o.pink);for(let V of[-.3,-.06,.18])b(R+L*V,j+L*.86,R+L*(V+.03),j+L*.6,o.headStripe);s<-.2||(p([[R+L*.6,j+L*.58],[R+L*.88,j+L*.1],[R+L*.82,j-L*.3],[R+L*.6,j-L*.08]],o.faceWhite),x(R+L*.68,j-L*.4,L*.24,L*.21,o.faceWhite),x(R+L*.48,j-L*.7,L*.28,L*.14,o.faceWhite),r?.blink?b(R+L*.14,j+L*.16,R+L*.48,j+L*.12,o.lid):(x(R+L*.3,j+L*.12,L*.23,L*.26,o.lid),x(R+L*.3,j+L*.11,L*.19,L*.22,o.fogNear),x(R+L*.37,j+L*.21,L*.055,L*.055,o.faceWhite)),s>.25&&!r?.blink&&(x(R+L*.62,j+L*.15,L*.12,L*.2,o.lid),x(R+L*.62,j+L*.14,L*.085,L*.16,o.fogFar),x(R+L*.65,j+L*.2,L*.045,L*.08,o.fogNear)),x(R+L*.9,j-L*.2,L*.12,L*.085,o.pink),b(R+L*.84,j-L*.38,R+L*.68,j-L*.5,o.lid),b(R+L*.66,j-L*.34,R+L*1.18,j-L*.24,o.faceWhite),b(R+L*.66,j-L*.48,R+L*1.12,j-L*.62,o.faceWhite))}function ax(t,e,n){for(let r of[-.3,-.16,-.02,.12,.26])n(r*t,.48*t,(r+.03)*t,.36*t,.013*t,.011*t,e.stripe)}function rx(t,e,n,r,a){let o=e.L,s=r==="sit"||r==="lie"||r==="curl";t.z(.3*o),t.capsule(0,.1*o,0,.05*o,.045*o,.042*o,n.coatBody),t.z(.22*o),t.capsule(0,.05*o,0,.045*o,.042*o,.038*o,n.stripe),t.z(.13*o),t.ellipse(0,.045*o,.06*o,.034*o,n.white),t.z(0);for(let i of[-1,1])t.z(i*.18*o),t.solid(.85),t.ellipse(0,(s?.24:.3)*o,.15*o,(s?.26:.3)*o,n.coatBody),t.solid(0);t.z(0),t.solid(1),t.ellipse(0,(s?.5:.54)*o,.24*o,(s?.36:.34)*o,n.coatBody),t.solid(0),t.solid(.9),t.ellipse(0,.62*o,.16*o,.2*o,n.white),t.ellipse(0,.4*o,.1*o,.18*o,n.white),t.solid(0);for(let i of[-1,1])t.z(i*.135*o),t.capsule(0,.44*o,0,.07*o,.058*o,.048*o,n.coatBody),t.solid(1.1),t.ellipse(0,.04*o,.068*o,.034*o,n.white),t.solid(0),t.z(i*.24*o),t.capsule(0,.58*o,0,.44*o,.012*o,.01*o,n.stripe);t.z(0),t.capsule(0,.42*o,0,.1*o,.01*o,.01*o,n.stripe),t.z(0)}function ox(t,e,n,r,a,o){let s=e.L,i=.94*s+a,l=.21*s;t.z(0),t.solid(.9),t.ellipse(0,.62*s,.16*s,.2*s,n.white),t.ellipse(0,.4*s,.1*s,.18*s,n.white),t.solid(0);for(let f of[-1,1])t.z(f*.13*s),t.capsule(0,i+l*.55,0,i+l*1.45-o,l*.42,l*.07,f<0?n.earFar:n.ear),t.capsule(0,i+l*.82,0,i+l*1.22-o,l*.18,l*.04,n.pink);t.z(0),t.solid(1),t.ellipse(0,i,l*1.02,l*.94,n.headCoat),t.ellipse(0,i-l*.42,l*.88,l*.6,n.headCoat),t.solid(0);for(let f of[-.36,-.13,.13,.36])t.z(f*l),t.line(0,i+l*.92,0,i+l*.64,n.headStripe);t.z(0),t.solid(.55),t.ellipse(0,i+l*.1,l*.3,l*.66,n.faceWhite),t.solid(.85),t.ellipse(0,i-l*.52,l*.46,l*.32,n.faceWhite),t.solid(0);let c=(f,u,h)=>{t.z(f*l*.46),t.solid(1),t.ellipse(0,i+l*.16,l*h,l*.27,n.lid),t.ellipse(0,i+l*.15,l*(h-.05),l*.23,u),t.solid(0),t.z(0)};if(r?.blink){for(let f of[-1,1])t.z(f*l*.46),t.line(0,i+l*.14,0,i+l*.14,n.lid);t.z(0)}else c(-1,n.fogNear,.26),c(1,n.fogFar,.23);t.solid(1),t.ellipse(0,i-l*.42,l*.15,l*.1,n.pink),t.solid(0),t.line(0,i-l*.54,0,i-l*.66,n.lid)}function ix(t,e,n,r,a){let o=e.L;t.z(.14*o+a),t.capsule(0,.62*o,0,1.04*o,.05*o,.04*o,n.coatBody),t.ellipse(0,1.08*o,.045*o,.06*o,n.white),t.z(0);for(let s of[-1,1])t.z(s*.17*o),t.solid(.85),t.ellipse(0,.34*o,.16*o,.3*o,n.coatBody),t.solid(0),t.capsule(0,.3*o,0,.07*o,.055*o,.046*o,n.coatBody),t.solid(1.1),t.ellipse(0,.04*o,.066*o,.033*o,n.white),t.solid(0);t.z(0),t.solid(1),t.ellipse(0,.58*o,.26*o,.3*o,n.coatBody),t.solid(0);for(let s of[-.14,0,.14])t.z(s*o),t.capsule(0,.8*o,0,.62*o,.012*o,.01*o,n.stripe);t.z(0)}function sx(t,e,n,r){let a=e.L,o=.94*a,s=.21*a;for(let i of[-1,1])t.z(i*.13*a),t.capsule(0,o+s*.55,0,o+s*1.45-r,s*.42,s*.07,i<0?n.earFar:n.ear);t.z(0),t.solid(1),t.ellipse(0,o,s*1.02,s*.94,n.headCoat),t.solid(0);for(let i of[-.3,0,.3])t.z(i*s),t.capsule(0,o+s*.8,0,o+s*.3,.012*a,.01*a,n.headStripe);t.z(0)}function Wd(t=54,e={}){let n=null;n=dd({L:t,girth:.36,coat:kr,belly:kr,dark:Hi,outline:4860948,legs:.42,neck:.06,snout:0,headSize:.19,tailW:.05,tailLen:0,ears:"none",name:"jumi",parts:nx.parts,add(a,o,s){$d(a,o,s,n?.pose)},...e});let r=n.build;return n.build=()=>{r(),n.eye.on=!1,n.eyeFar.on=!1},n}var[Ya,Ka]=lr.size,Vi=ls(Ya,Ka),gc=Vi.px,lx=(lr.planes.find(t=>t.depth===0&&t.name!=="sky")??{}).name,Jd=t=>t.plane===lx&&t.material?.cast==="slab"&&t.figure!==!0,rr=L0(lr,{view:[Ya,Ka],figures:!1}),cx=L0({...lr,shapes:lr.shapes.filter(t=>!Jd(t))},{view:[Ya,Ka],figures:!1}),fx=gh(lr,[Ya,Ka],{slopes:!0}),kc=lr.shapes.filter(Jd)[0],Ki=kc&&lr.palette.ramps[kc.material.ramp]||[3023128,4863526,6966838,9071178,11045214],Hd=Math.min(Ki.length-2,Math.max(1,kc?.material.body??Ki.length>>1)),Vd=Xn([5909520,11031576,14711327,16162876,16763274],6),Ac=Xn([9075304,13351328,15984336,16775142],5),Ar=Xn([4868690,10133672,14212578,15858316],5),Tr=Xn([3756142,7314624,11062248,14216442,16055295],6),ux=tr(12577535).map(t=>t*3);xf("plan",bf({colors:rr.colors,ramps:[...Gd,Vd,Ac,Ar,Tr,Xn([10336472,14412542,16317180],3),Xn([10370396,15170203,16761553],3),..._f([Vd.slice(1,5),Ac.slice(1,4),Tr.slice(1,5),Ki.slice(1,4)],[ux],{steps:5,from:0,to:1,fill:[.04,.05,.09],litClamp:.8})]}));var hx=Ud(rr.stack.apply({...rr.env,palette:"plan",areas:[],bloom:{halo:.35},lights:{dither:.02},sky:{top:[.03,.05,.12],bottom:[.07,.1,.22]},litClamp:.8})),dx={name:"ground",paint(t){let e=t.layers.surface,n=t.surface,r=t.seed,a=_h(n.solid,n.w,n.h),o=qs(0,0,n.w,n.h,(s,i)=>n.solid[i*n.w+s]&&n.up[i*n.w+s]<=2?1:0);Gn(e,a,Io({surface:n,round:gc(8),bumps:[[.02/Vi.k,Vi.len(9)],[.06/Vi.k,Vi.len(4)]],seed:r}),{ramp:Ki,body:Hd,pattern:Ro("courses",{cell:[gc(42),gc(7)],seed:r+1}),wear:.3,occ:255,seed:r+1,reflect:.45,gloss:.7},{z:zn.SURFACE}),Gn(e,o,Li({pitch:58}),{ramp:Ki,body:Hd+1,occ:255,reflect:.5,gloss:.75},{z:zn.SURFACE,ztest:!1})}};function t1(t){let e=t>>>0;return()=>(e=e*1664525+1013904223>>>0)/4294967296}var hl=[14964509,16765503,8111231,16739229,15984336,9357807].map(t=>Xn([t,16777215],3)),bc=(t,e,n,r,a,o,s)=>{let i=_a(e,n,r,a);Gn(t,i,Io({shape:i,round:4}),o,{z:s,ztest:!1})},mx={name:"detail",paint(t){let e=t1(20261219),n=t.layers.mid,r=t.layers.far,a=t.layers.surface;for(let o=0;o<4;o++){let s=163+o*79;Gn(a,_a(30,s,122,4),Ra(),{ramp:Tr,body:2,emis:30,occ:0},{z:.52,ztest:!1});for(let i=0;i<5;i++){let l=36+i*24+Math.floor(e()*6),c=16+Math.floor(e()*22),f=12+Math.floor(e()*8);bc(a,l,s-c,f,c,{ramp:hl[Math.floor(e()*hl.length)],body:1,emis:18,occ:0},.51)}}Gn(a,_a(78,91,30,6),Ra(),{ramp:Xn([12577535,16777215],3),body:2,emis:125,occ:0},{z:.5,ztest:!1}),Gn(r,_a(220,28,4,140),Ra(),{ramp:Tr,body:0,occ:0},{z:.9,ztest:!1}),Gn(r,_a(188,96,70,4),Ra(),{ramp:Tr,body:0,occ:0},{z:.9,ztest:!1});for(let o=0;o<26;o++)Gn(r,_a(190+Math.floor(e()*64),33+Math.floor(e()*130),2,2),Ra(),{ramp:Ac,body:3,emis:26,occ:0},{z:.92,ztest:!1});for(let o=0;o<6;o++){let s=176+o*15,i=12+Math.floor(e()*8);bc(r,s,194-i,9,i,{ramp:hl[o%hl.length],body:1,emis:6,occ:0},.8)}bc(n,196,306,26,24,{ramp:Ar,body:2,occ:0},.6),Gn(n,_a(204,294,10,10),Ra(),{ramp:Ar,body:1,occ:0},{z:.6,ztest:!1}),Gn(n,_a(232,327,30,6),Ra(),{ramp:Ar,body:0,occ:0},{z:.6,ztest:!1}),Gn(n,_a(238,271,18,18),Ra(),{ramp:Ar,body:1,occ:0},{z:.62,ztest:!1}),Gn(n,_a(245,250,4,18),Ra(),{ramp:Ar,body:0,occ:0},{z:.62,ztest:!1})}},Nz=Xn([10336472,14412542,16317180],3),Po=Wd(62),kn=t=>document.getElementById(t),_c=29,ml=11,dl=30,Yd=["\u55B5\uFF1F\uFF01\u9580\uFF01","\u51B7\u51B7\u51B7\u51B7\uFF01","\u6211\u7684\u88AB\u7AA9\uFF01","\u8AB0\u958B\u7684\uFF01\u55B5\uFF01","\u8033\u6735\u8981\u7D50\u51B0\u4E86\uFF01"],Kd=["\u7830\u3002\u597D\u3002","\u95DC\u597D\u3002\u55B5\u3002","\u5B88\u4F4F\u4E86\uFF01","\u518D\u958B\u6211\u54AC\u4F60\u3002\u55B5\u3002"],Gr=null,Yi=null;function Zi(){if(!Gr)try{Gr=new(window.AudioContext||window.webkitAudioContext)}catch{}return Gr&&Gr.state==="suspended"&&Gr.resume(),Gr}function px(){let t=Zi();if(!t)return;let e=t.createOscillator(),n=t.createGain();e.type="sawtooth",e.frequency.setValueAtTime(1400,t.currentTime),e.frequency.exponentialRampToValueAtTime(2300,t.currentTime+.18),e.frequency.exponentialRampToValueAtTime(1100,t.currentTime+.34),n.gain.setValueAtTime(1e-4,t.currentTime),n.gain.exponentialRampToValueAtTime(.05,t.currentTime+.05),n.gain.exponentialRampToValueAtTime(1e-4,t.currentTime+.36),e.connect(n).connect(t.destination),e.start(),e.stop(t.currentTime+.4)}function xx(){let t=Zi();if(!t)return;let e=t.currentTime,n=t.createOscillator(),r=t.createGain();n.type="sine",n.frequency.setValueAtTime(160,e),n.frequency.exponentialRampToValueAtTime(45,e+.22),r.gain.setValueAtTime(.6,e),r.gain.exponentialRampToValueAtTime(1e-4,e+.28),n.connect(r).connect(t.destination),n.start(),n.stop(e+.3);let a=t.sampleRate*.12,o=t.createBuffer(1,a,t.sampleRate),s=o.getChannelData(0);for(let f=0;f<a;f++)s[f]=(Math.random()*2-1)*(1-f/a);let i=t.createBufferSource();i.buffer=o;let l=t.createBiquadFilter();l.type="lowpass",l.frequency.value=900;let c=t.createGain();c.gain.value=.5,i.connect(l).connect(c).connect(t.destination),i.start()}function Zd(t){let e=Zi();if(!e)return;let n=e.currentTime,r=e.createOscillator(),a=e.createGain(),o=e.createBiquadFilter();r.type="triangle",o.type="bandpass",o.frequency.value=1100,o.Q.value=1.2;let s=t?720:520;r.frequency.setValueAtTime(s,n),r.frequency.exponentialRampToValueAtTime(s*1.5,n+.12),r.frequency.exponentialRampToValueAtTime(s*.8,n+.34),a.gain.setValueAtTime(1e-4,n),a.gain.exponentialRampToValueAtTime(.22,n+.06),a.gain.exponentialRampToValueAtTime(1e-4,n+.38),r.connect(o).connect(a).connect(e.destination),r.start(),r.stop(n+.42)}function yx(){let t=Zi();if(!t||Yi)return;let e=t.sampleRate*2,n=t.createBuffer(1,e,t.sampleRate),r=n.getChannelData(0);for(let i=0;i<e;i++)r[i]=Math.random()*2-1;let a=t.createBufferSource();a.buffer=n,a.loop=!0;let o=t.createBiquadFilter();o.type="bandpass",o.frequency.value=600,o.Q.value=.6;let s=t.createGain();s.gain.setValueAtTime(1e-4,t.currentTime),s.gain.exponentialRampToValueAtTime(.16,t.currentTime+.15),a.connect(o).connect(s).connect(t.destination),a.start(),Yi={src:a,g:s}}function Mx(){if(!Yi||!Gr)return;let{src:t,g:e}=Yi;Yi=null,e.gain.exponentialRampToValueAtTime(1e-4,Gr.currentTime+.12),setTimeout(()=>{try{t.stop()}catch{}},180)}function wx(t){let e=t.seed,n=t1(e^20907),r=fh({viewW:Ya,viewH:Ka,seed:e});r.setScene({pxW:Ya,pxH:Ka}),r.snap({x:Ya/2,y:Ka/2,w:1,h:1});let a={cam:r,state:"menu",door:"closed",openness:0,temp:_c,timeLeft:dl,elapsed:0,closes:0,cansGot:0,openTime:0,nextWarnAt:1.4,warnEndsAt:0,can:null,bubbleT:0,shake:0,lastWin:!1,difficulty(){return Math.min(1,a.elapsed/dl)},scheduleNext(){let o=a.difficulty();a.nextWarnAt=a.elapsed+(1.6-.8*o)+n()*(.6-.25*o)},say(o,s=1100){let i=kn("bubble");i&&(i.textContent=o,i.classList.add("show"),a.bubbleT=s/1e3)},setDoor(o){a.door=o;let s=kn("doorBanner");s&&(s.textContent=o==="warn"?"\u9580\u5728\u6296\uFF01\u5FEB\u6309\u4F4F\u5B83\uFF01":"\u9580\u958B\u4E86\uFF01\u9EDE\u756B\u9762\u95DC\u9580\uFF01",s.classList.toggle("show",o!=="closed"&&a.state==="play"),s.classList.toggle("open",o==="open")),o==="warn"&&px(),o==="open"&&(yx(),a.say(Yd[Math.floor(n()*Yd.length)]),!a.can&&n()<.34&&a.spawnCan()),o==="closed"&&Mx()},spawnCan(){a.can={x:60,y:457,vx:55+n()*50,vy:-30,rot:0,rest:0,got:0}},closeDoor(){if(a.state!=="play"||a.door==="closed")return;let o=a.door==="open";a.setDoor("closed"),a.closes++,xx(),a.shake=.22,o&&(a.temp=Math.min(_c,a.temp+.2),n()<.4&&a.say(Kd[Math.floor(n()*Kd.length)],800)),a.scheduleNext(),a.hud()},tap(o,s){if(a.state!=="play")return;let i=a.can;if(i&&!i.got&&Math.hypot(o-i.x,s-i.y)<26){i.got=.001,a.cansGot++,Zd(!0),a.say("\u7F50\u982D\uFF01\u55B5\u55B5\u55B5\uFF01",900),a.hud();return}a.closeDoor()},start(){Zi(),a.state="play",a.temp=_c,a.timeLeft=dl,a.elapsed=0,a.closes=0,a.cansGot=0,a.openTime=0,a.can=null,a.nextWarnAt=1.4,a.setDoor("closed"),kn("startOv")?.classList.add("hidden"),kn("endOv")?.classList.add("hidden"),a.say("\u5B88\u9580\u958B\u59CB\uFF01\u55B5\uFF01",1e3),a.hud()},end(o){a.state="end",a.lastWin=!o,a.setDoor("closed"),a.hud();try{window.JumiPlay?.complete()}catch{}let s=Math.max(ml,a.temp);if(kn("endTitle")){kn("endTitle").textContent=o?"\u51CD\u6210\u51B0\u68D2\u4E86\uFF01":"\u5B88\u4F4F\u4E86\uFF01",kn("finalTemp").innerHTML=s.toFixed(1)+"<small>\xB0C</small>";let i=o?"":s>=26?"\u51B0\u7BB1\u9580\uFF1F\u4E0D\u5B58\u5728\u7684\u3002\u88AB\u7AA9\u662F\u6696\u7684\uFF0C\u7F50\u982D\u662F\u6211\u7684\u3002\u55B5\uFF01":s>=21?"\u51B7\u98A8\u9032\u4F86\u4E00\u9EDE\u9EDE\uFF0C\u6211\u8E6D\u8E6D\u5C31\u6696\u4E86\u3002\u55B5\u3002":s>=16?"\u8033\u6735\u6DBC\u6DBC\u7684\u2026\u2026\u4F46\u9084\u6D3B\u8457\u3002\u55B5\u3002":"\u5DEE\u4E00\u9EDE\u5C31\u8B8A\u51B7\u51CD\u7117\u7C73\u3002\u55B5\u55DA\u3002";kn("endText").innerHTML=(o?`<b>\u6B7B\u56E0\uFF1A\u5BA4\u6EAB\u6389\u5230 11\xB0C</b>\u2014\u2014\u9580\u7D2F\u8A08\u958B\u4E86\u7D04 ${a.openTime.toFixed(1)} \u79D2\uFF0C\u51B7\u7A7A\u6C23\u628A\u5EDA\u623F\u704C\u6EFF\uFF0C\u7117\u7C73\u51CD\u6210\u51B0\u68D2\u3002<br>\u4E0B\u6B21\u9580\u4E00\u6296\u5C31\u5148\u95DC\uFF0C\u7F50\u982D\u7B49\u9580\u95DC\u597D\u518D\u64BF\u3002<br>`:i+"<br>")+`\u7830\u5730\u95DC\u9580 <b>${a.closes} \u6B21</b> \xB7 \u64BF\u5230\u7F50\u982D <b>${a.cansGot} \u9846</b> \xB7 \u9580\u7D2F\u8A08\u958B\u4E86 ${a.openTime.toFixed(1)} \u79D2`,kn("endOv").classList.remove("hidden")}Zd(!o)},hud(){if(!kn("tempPill"))return;kn("tempPill").innerHTML=a.temp.toFixed(1)+"<small>\xB0C</small>",kn("tempPill").classList.toggle("danger",a.temp<16),kn("tempPill").classList.toggle("cold",a.temp>=16&&a.temp<21),kn("tempLabel").textContent=a.door==="open"?"\u51B7\u7A7A\u6C23\u704C\u9032\u4F86\uFF01\u5BA4\u6EAB\u5728\u6389\uFF01":a.door==="warn"?"\u9580\u5728\u6296\u2026\u2026\u8981\u958B\u4E86\uFF01":"\u5BA4\u6EAB\u30FB\u5B88\u4F4F\u5B83\uFF01",kn("timer").textContent=Math.ceil(a.timeLeft)+" \u79D2",kn("cans").textContent="\u7F50\u982D \xD7 "+a.cansGot;let o=kn("coldVig");o&&(o.style.opacity=a.door==="open"?"1":"0")},step(o){let s=a.door==="open"?1:a.door==="warn"?.08+Math.abs(Math.sin(a.elapsed*40))*.05:0;a.openness+=(s-a.openness)*Math.min(1,o*(a.door==="closed"?18:10)),a.shake>0&&(a.shake-=o),a.bubbleT>0&&(a.bubbleT-=o,a.bubbleT<=0&&kn("bubble")?.classList.remove("show"));let i=a.can;i&&(i.got?(i.got+=o*2.6,i.x+=(212-i.x)*o*7,i.y+=(476-i.y)*o*7,i.rot+=o*9,i.got>1&&(a.can=null)):(i.vy+=320*o,i.x+=i.vx*o,i.y+=i.vy*o,i.rot+=i.vx*o*.06,i.y>511&&(i.y=511,i.vy*=-.35,i.vx*=.82,Math.abs(i.vy)<18&&(i.vy=0)),i.x>168&&(i.x=168,i.vx*=-.4),i.rest+=o,i.rest>4.2&&(a.can=null))),a.state==="play"&&(a.elapsed+=o,a.timeLeft=Math.max(0,dl-a.elapsed),a.door==="closed"&&a.elapsed>=a.nextWarnAt?(a.setDoor("warn"),a.warnEndsAt=a.elapsed+(.75-.3*a.difficulty())):a.door==="warn"&&a.elapsed>=a.warnEndsAt&&a.setDoor("open"),a.door==="open"&&(a.openTime+=o,a.temp-=o*(1.05+1*a.difficulty())),a.hud(),a.temp<=ml?(a.temp=ml,a.end(!0)):a.timeLeft<=0&&a.end(!1))}};return a.hud(),t.param("auto",!1)&&(a.state="play"),t.param("open",!1)&&(a.state="play",a.setDoor("open"),a.openness=1),a}var bn=null;function gx(t){let e=lh({grid:fx,layers:rr.stack.layers,stages:[dx,...cx.stages,mx],view:[Ya,Ka],size:rr.size,seed:rr.seed}),n=wx(t);bn=n;let r=aa({z:.3,emis:0,emisGI:0}),a=aa({z:.36,emis:22,emisGI:0}),o=aa({z:.34,emis:0,emisGI:0}),s=aa({z:.32,emis:34,emisGI:0});return{camera:n.cam,enter(){t.renderer.setEnvironment(hx),t.renderer.preloadPalette("plan"),t.setLayers(e),t.renderer.setAutoQuality?.(!0)},update(i){n.step(i)},time(i){n.start();for(let l=0,c=Math.round(i/Qa);l<c;l++)n.step(Qa)},render(i){let l=i.time,c=n.openness,f=n.shake>0?Math.round(Math.sin(l*90)*2*n.shake*4):0;i.batch.style(o),i.batch.ellipse(214+f,523,46,15,0,12734494),i.batch.ellipse(214+f,518,42,13,0,14964509),i.batch.ellipse(214+f,516,34,10,0,15889966);let u=24+f,h=72,m=136,d=396,g=Math.max(10,Math.round(m*(1-c*.88))),y=Math.round(c*14);i.batch.style(r),i.batch.quad(u,h+y,u+g,h,u+g,h+d,u,h+d-y,Tr[2]),i.batch.quad(u+4,h+y+4,u+g-3,h+4,u+g-3,h+d-4,u+4,h+d-y-4,Tr[3]);let M=h+Math.round(d*.34);if(i.batch.rect(u+3,M,Math.max(4,g-6),4,Tr[1]),g>26){i.batch.rect(u+g-12,h+175,6,107,Tr[0]),i.batch.rect(u+g-11,h+180,3,40,16765503);let T=[[.22,.52,16765503],[.4,.64,16739229],[.24,.78,8376575],[.55,.2,14964509]];for(let[O,v,Y]of T)i.batch.ellipse(u+Math.round(g*O),h+Math.round(d*v),5,5,0,Y)}i.batch.style(s);let E=2+Math.round(c*10);if(i.batch.rect(u+g,h+6,E,d-12,14677247),c>.25)for(let T=0;T<14;T++){let O=(l*.35+T*.173)%1,v=Math.round(u+g+14+O*120),Y=Math.round(140+T*61%327+Math.sin(l*2+T)*4+O*46),N=3+Math.round(O*6);i.batch.ellipse(v,Y,N,Math.max(2,N>>1),0,T%3?8366280:11062248)}let x=n.can;if(x){let T=x.got?Math.max(.3,1-x.got*.7):1,O=Math.round(15*T),v=Math.round(19*T);i.batch.style(a),i.batch.rect(Math.round(x.x-O/2),Math.round(x.y-v/2),O,v,Ar[1]),i.batch.rect(Math.round(x.x-O/2),Math.round(x.y-v/2),Math.max(2,O>>2),v,Ar[3]),i.batch.ellipse(Math.round(x.x),Math.round(x.y-v/2),O/2,3,0,Ar[3]),i.batch.rect(Math.round(x.x-O/2),Math.round(x.y-3*T),O,Math.round(7*T),15228164)}let p=n.door==="open"?Math.round(Math.sin(l*55)*1.4):0;Po.pose.mode="sit",Po.pose.turn=-1,Po.pose.tail=Math.sin(l*2.4)*.7,Po.pose.head=n.door==="warn"?.5:n.door==="open"?-.3:.15+Math.sin(l*.9)*.1,Po.build(),Po.draw(i,192+p+f,521,zn.ACTOR,"jumi");let b=n.door==="warn"?.5+Math.abs(Math.sin(l*34))*.9:1,w=(.38+c*1.15)*b;i.addLight({x:96,y:270,color:tr(12577535),intensity:w,radius:165+c*125,kind:"point"}),i.addLight({x:222,y:98,color:tr(9419007),intensity:.45,radius:130,kind:"point"}),i.addLight({x:247,y:330,color:tr(16757611),intensity:.34,radius:115,kind:"point"})},inspect(){return{state:n.state,door:n.door,openness:+n.openness.toFixed(2),temp:+n.temp.toFixed(1),timeLeft:Math.ceil(n.timeLeft),closes:n.closes,cans:n.cansGot,openTime:+n.openTime.toFixed(1),can:!!n.can,warnings:[...rr.warnings],regions:rr.regions.length}},boxes(){return[{name:"jumi",role:"hero",x:184,y:450,w:64,h:72},{name:"fridge-door",x:24,y:72,w:136,h:396}]}}}var Uo=document.getElementById("view");function e1(){let t=Uo.getBoundingClientRect();return Math.max(.1,Math.min(t.width/Ya,t.height/Ka))}var Tc=await Bd({canvas:Uo,width:Ya,height:Ka,seed:rr.seed,scenes:{level:gx},initial:"level",input:{preset:"platformer"},rendererOptions:{depth:rr.stack.depth,quality:"low",letterbox:[.04,.06,.14],scale:e1()},audio:{manifest:{},storageKey:"fridge-door.audio"}}),Qd=globalThis.__px;Qd&&(Qd.lights=()=>[{name:"fridge-cold",x:96,y:270,emis:125}]);Tc.start();Uo.focus();var pl=()=>Tc.renderer.setScale(e1());addEventListener("resize",pl);addEventListener("orientationchange",()=>setTimeout(pl,60));window.visualViewport?.addEventListener("resize",pl);pl();kn("stage").addEventListener("pointerdown",t=>{if(!bn||bn.state!=="play"||t.target.closest(".overlay"))return;let e=Uo.getBoundingClientRect();bn.tap((t.clientX-e.left)/e.width*Ya,(t.clientY-e.top)/e.height*Ka)});window.addEventListener("keydown",t=>{(t.code==="Space"||t.code==="Enter")&&(t.preventDefault(),bn?.state==="play"?bn.closeDoor():bn?.start())});kn("startBtn")?.addEventListener("click",()=>bn.start());kn("againBtn")?.addEventListener("click",()=>bn.start());kn("shareBtn")?.addEventListener("click",async()=>{let e=`\u51B0\u7BB1\u9580\u8981\u958B\u4E86\uFF01\u6211\u5E6B\u7117\u7C73\u5B88\u4F4F ${Math.max(ml,bn.temp).toFixed(1)}\xB0C\u3001\u7830\u5730\u95DC\u9580 ${bn.closes} \u6B21\u3001\u64BF\u5230 ${bn.cansGot} \u9846\u7F50\u982D${bn.lastWin?"":"\uFF0C\u6700\u5F8C\u51CD\u6210\u51B0\u68D2"}\u3002\u4F60\u5B88\u5F97\u4F4F\u55CE\uFF1F\u55B5\uFF01`,n="https://jumi-games.pages.dev/games/fridge-door/?utm_source=share&utm_medium=endcard&utm_campaign=fridge-door";try{if(window.JumiShare){let r=await JumiShare.share({text:e,medium:"endcard",campaign:"fridge-door"});vc(r==="cancelled"?"\u6C92\u5206\u4EAB\u4E5F\u6C92\u95DC\u4FC2":"\u6230\u5831\u9001\u51FA\u53BB\u4E86")}else navigator.share?await navigator.share({title:"\u51B0\u7BB1\u9580\u95DC\u597D\uFF01",text:e,url:n}):(await navigator.clipboard.writeText(e+" "+n),vc("\u6230\u5831\u8907\u88FD\u597D\u4E86"))}catch(r){r?.name!=="AbortError"&&vc("\u5206\u4EAB\u5931\u6557\uFF0C\u518D\u8A66\u4E00\u6B21")}});function vc(t){let e=kn("toast");e&&(e.textContent=t,e.classList.add("show"),setTimeout(()=>e.classList.remove("show"),1800))}window.__fridge={start:()=>bn.start(),tap:(t,e)=>bn.tap(t,e),state:()=>bn&&{state:bn.state,door:bn.door,openness:+bn.openness.toFixed(2),temp:+bn.temp.toFixed(1),closes:bn.closes,cans:bn.cansGot,timeLeft:Math.ceil(bn.timeLeft),openTime:+bn.openTime.toFixed(1),viewFill:Uo.getBoundingClientRect().width?+(Tc.renderer.layout.w/Uo.getBoundingClientRect().width).toFixed(3):0,endText:document.getElementById("endText")?.textContent||""}};
