var Jd=Object.defineProperty;var Je=(t,e,n)=>()=>{if(n)throw n[0];try{return t&&(e=t(t=0)),e}catch(r){throw n=[r],r}};var t1=(t,e)=>{for(var n in e)Jd(t,n,{get:e[n],enumerable:!0})};function ss(t,e,n){t=Math.max(1,Math.round(+t||0)),e=Math.max(1,Math.round(+e||0));let r=n!==void 0&&n>0?+n:Math.min(t,e)/360,a=`${t}x${e}@${r}`,i=is.get(a);if(i)return i;let s=t*e/230400;return i=Object.freeze({w:t,h:e,k:r,area:s,px:(o,l=1)=>o===0?0:Math.sign(o)*Math.max(l,Math.round(Math.abs(o)*r)),len:o=>o*r,count:(o,l=1)=>Math.max(l,Math.round(o*s)),fx:o=>Math.round(o*t),fy:o=>Math.round(o*e)}),is.size>64&&is.clear(),is.set(a,i),i}function ls(t,e,n){let r=ss(t,e,n);if(!sr[1]&&sr[0]>0&&r.k!==1&&!sr[2]){sr[2]=1;let a=`setFrame(${r.w}, ${r.h}): the frame was asked ${sr[0]} time(s) before it was set, and answered 640 \xD7 360 (unit 1): whatever was built then (kits, figures, feel tables at a module's top level) took its size DEFAULTS at that size and keeps them; this frame's unit is ${Math.round(r.k*1e3)/1e3}. Call setFrame(w, h) FIRST in the module (createApp calls it too, but only when it runs)`;r1.push(a),typeof console<"u"&&console.warn(`[pixelcore] ${a}`)}return sr[1]=1,jn=r,jn}function Rn(){return sr[1]||sr[0]++,jn}function Cc(){return jn}function Me(t){if(t==null)return sr[1]||sr[0]++,jn;if(typeof t=="number")return t>0?ss(jn.w,jn.h,t):jn;if(Array.isArray(t)||ArrayBuffer.isView(t)){let e=t;return e.length>=2&&e[0]>0&&e[1]>0?Nl(e[0],e[1]):jn}if(typeof t!="object"&&typeof t!="function")return jn;if(typeof t.px=="function"&&typeof t.k=="number")return t;if(t.unit!==void 0&&t.unit!==null&&t.unit!==t&&typeof t.unit!="function"){let e=t.unit;if(typeof e!="number"||e>0)return Me(e)}return t.view&&t.view!==t&&typeof t.view=="object"&&t.view.length>=2?Me(t.view):t.viewW>0&&t.viewH>0?Nl(t.viewW,t.viewH):typeof t.width=="number"&&typeof t.height=="number"&&t.width>0&&t.height>0&&t.albedo===void 0?Nl(t.width,t.height):(sr[1]||sr[0]++,jn)}function Ve(t,e){return!(t>0)||!(e>0)?(sr[1]||sr[0]++,jn.k):t===jn.w&&e===jn.h?jn.k:Math.min(t,e)/360}function ca(t,e,n,r){let a=Me(n),i=a.k,s={...t};if(i===1)return s;for(let o of e){let l=s[o];typeof l=="number"?s[o]=l*i:Array.isArray(l)&&(s[o]=l.map(c=>typeof c=="number"?c*i:c))}if(r)for(let o of r){let l=s[o];typeof l=="number"?s[o]=a.px(l):Array.isArray(l)&&(s[o]=l.map(c=>typeof c=="number"?a.px(c):c))}return s}var is,jn,sr,r1,Nl,fe=Je(()=>{is=new Map;jn=ss(640,360),sr=new Int32Array(3),r1=[];Nl=(t,e)=>Math.round(t)===jn.w&&Math.round(e)===jn.h?jn:ss(t,e)});function Vc(t){let e=t.getContext("webgl2",{alpha:!1,antialias:!1,depth:!1,stencil:!1,premultipliedAlpha:!1,preserveDrawingBuffer:!1,powerPreference:"high-performance",desynchronized:!0});if(!e)throw new Error("WebGL2 is required but not available");let n=e.getExtension("EXT_color_buffer_float"),r=e.getExtension("EXT_color_buffer_half_float"),a=e.getExtension("OES_texture_float_linear"),i=e.getExtension("WEBGL_debug_renderer_info"),s={floatTargets:!!(n||r),floatLinear:!!a,maxTextureSize:e.getParameter(e.MAX_TEXTURE_SIZE),maxDrawBuffers:e.getParameter(e.MAX_DRAW_BUFFERS),renderer:String(i?e.getParameter(i.UNMASKED_RENDERER_WEBGL):e.getParameter(e.RENDERER)),software:!1,timerExt:e.getExtension("EXT_disjoint_timer_query_webgl2")};return s.software=/swiftshader|llvmpipe|softpipe|software|basic render/i.test(s.renderer),e.pixelStorei(e.UNPACK_ALIGNMENT,1),e.pixelStorei(e.PACK_ALIGNMENT,1),Yc(e),{gl:e,caps:s}}function Yc(t){let e=hs.get(t);if(e)return e.bytes=0,e.sizes=new WeakMap,e.kinds.clear(),e;let n=e={bytes:0,sizes:new WeakMap,kinds:new Map};hs.set(t,n);let r=a=>{let i=t[a].bind(t);try{t[a]=s=>{if(s){let o=n.sizes.get(s);if(o){n.bytes-=o.b,n.sizes.delete(s);let l=n.kinds.get(o.k);l&&(l.n--,l.bytes-=o.b,l.n<=0&&n.kinds.delete(o.k))}}i(s)}}catch{}};return r("deleteTexture"),r("deleteRenderbuffer"),n}function i1(t,e){switch(e){case t.RGBA16F:case t.RGBA16UI:case t.RGBA16I:return 8;case t.RGBA32F:return 16;case t.R8:return 1;case t.RG8:case t.R16F:return 2;case t.RGB8:return 3;default:return 4}}function Kc(t,e,n,r){let a=hs.get(t)||Yc(t);a.sizes.set(e,{b:n,k:r}),a.bytes+=n;let i=a.kinds.get(r);i?(i.n++,i.bytes+=n):a.kinds.set(r,{n:1,bytes:n})}function s1(t,e){switch(e){case t.RGBA8:return"RGBA8";case t.RGBA16F:return"RGBA16F";case t.RGBA16UI:return"RGBA16UI";case t.RG8:return"RG8";case t.R8:return"R8";case t.RG16F:return"RG16F";case t.R16F:return"R16F";case t.RGBA32F:return"RGBA32F";case t.R11F_G11F_B10F:return"R11F_G11F_B10F";case t.RGB8:return"RGB8";default:return"0x"+e.toString(16)}}function Zc(t){let e=hs.get(t);return e?e.bytes:0}function De(t,e,n,r="program"){let a=Wc(t,t.VERTEX_SHADER,e,r+".vs"),i=Wc(t,t.FRAGMENT_SHADER,n,r+".fs"),s=t.createProgram();if(t.attachShader(s,a),t.attachShader(s,i),t.linkProgram(s),!t.getProgramParameter(s,t.LINK_STATUS)){let h=t.getProgramInfoLog(s);throw t.deleteProgram(s),new Error(`[gl] link failed for ${r}: ${h}`)}t.deleteShader(a),t.deleteShader(i);let o={},l={},c=t.getProgramParameter(s,t.ACTIVE_UNIFORMS);for(let h=0;h<c;h++){let m=t.getActiveUniform(s,h);if(!m)continue;let d=m.name.replace(/\[0\]$/,""),g=t.getUniformLocation(s,m.name);o[d]=g,l[d]=l1(t,m.type,m.size,g)}let f={},u=t.getProgramParameter(s,t.ACTIVE_ATTRIBUTES);for(let h=0;h<u;h++){let m=t.getActiveAttrib(s,h);m&&(f[m.name]=t.getAttribLocation(s,m.name))}return{program:s,loc:o,attr:f,use(){t.useProgram(s)},set(h){for(let m in h){let d=l[m];d&&d(h[m])}}}}function Jc(t,e){Qc.set(t,e||"")}function Wc(t,e,n,r){let a=t.createShader(e),i=Qc.get(t);if(i){let s=/^\s*#version[^\n]*\n/.exec(n);s&&(n=s[0]+i+(i.endsWith(`
`)?"":`
`)+n.slice(s[0].length))}if(t.shaderSource(a,n),t.compileShader(a),!t.getShaderParameter(a,t.COMPILE_STATUS)){let s=t.getShaderInfoLog(a)||"",o=n.split(`
`).map((l,c)=>String(c+1).padStart(4)+": "+l).join(`
`);throw t.deleteShader(a),new Error(`[gl] compile failed for ${r}:
${s}
${o}`)}return a}function l1(t,e,n,r){let a=n>1;switch(e){case t.FLOAT:return a?i=>t.uniform1fv(r,i):i=>t.uniform1f(r,i);case t.FLOAT_VEC2:return i=>t.uniform2fv(r,i);case t.FLOAT_VEC3:return i=>t.uniform3fv(r,i);case t.FLOAT_VEC4:return i=>t.uniform4fv(r,i);case t.INT:case t.BOOL:return a?i=>t.uniform1iv(r,i):i=>t.uniform1i(r,i);case t.INT_VEC2:case t.BOOL_VEC2:return i=>t.uniform2iv(r,i);case t.INT_VEC3:case t.BOOL_VEC3:return i=>t.uniform3iv(r,i);case t.INT_VEC4:case t.BOOL_VEC4:return i=>t.uniform4iv(r,i);case t.FLOAT_MAT2:return i=>t.uniformMatrix2fv(r,!1,i);case t.FLOAT_MAT3:return i=>t.uniformMatrix3fv(r,!1,i);case t.FLOAT_MAT4:return i=>t.uniformMatrix4fv(r,!1,i);case t.SAMPLER_2D:case t.SAMPLER_3D:case t.SAMPLER_2D_ARRAY:case t.INT_SAMPLER_2D:case t.UNSIGNED_INT_SAMPLER_2D:{let i=e===t.SAMPLER_3D?t.TEXTURE_3D:e===t.SAMPLER_2D_ARRAY?t.TEXTURE_2D_ARRAY:t.TEXTURE_2D;return s=>{if(typeof s=="number"){t.uniform1i(r,s);return}t.activeTexture(t.TEXTURE0+s.unit),t.bindTexture(s.target||i,s.tex),t.uniform1i(r,s.unit)}}default:return()=>{throw new Error("[gl] unsupported uniform type 0x"+e.toString(16))}}}function rn(t,e){let n=t.createTexture(),r=e.depth?t.TEXTURE_3D:t.TEXTURE_2D,a=e.internalFormat??t.RGBA8,i=e.format??t.RGBA,s=e.type??t.UNSIGNED_BYTE,o=e.filter??t.NEAREST,l=e.wrap??t.CLAMP_TO_EDGE;return t.bindTexture(r,n),e.depth?(t.texImage3D(r,0,a,e.width,e.height,e.depth,0,i,s,e.data??null),t.texParameteri(r,t.TEXTURE_WRAP_R,l)):t.texImage2D(r,0,a,e.width,e.height,0,i,s,e.data??null),t.texParameteri(r,t.TEXTURE_MIN_FILTER,o),t.texParameteri(r,t.TEXTURE_MAG_FILTER,o),t.texParameteri(r,t.TEXTURE_WRAP_S,l),t.texParameteri(r,t.TEXTURE_WRAP_T,l),Kc(t,n,e.width*e.height*(e.depth||1)*i1(t,a),`${e.width}x${e.height}${e.depth?"x"+e.depth:""} ${s1(t,a)}`),n}function ke(t,e){let n=e.attachments??[{}],r=t.createFramebuffer();t.bindFramebuffer(t.FRAMEBUFFER,r);let a=n.map((l,c)=>{let f=rn(t,{width:e.width,height:e.height,...l});return t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+c,t.TEXTURE_2D,f,0),f}),i=null;e.depth&&(i=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,i),t.renderbufferStorage(t.RENDERBUFFER,t.DEPTH_COMPONENT24,e.width,e.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.RENDERBUFFER,i),i&&Kc(t,i,e.width*e.height*4,`${e.width}x${e.height} depth`));let s=t.checkFramebufferStatus(t.FRAMEBUFFER);if(s!==t.FRAMEBUFFER_COMPLETE)throw new Error("[gl] framebuffer incomplete: 0x"+s.toString(16));t.bindFramebuffer(t.FRAMEBUFFER,null);let o=a.map((l,c)=>t.COLOR_ATTACHMENT0+c);return{fbo:r,tex:a,depth:i,width:e.width,height:e.height,bind(){t.bindFramebuffer(t.FRAMEBUFFER,r),t.viewport(0,0,e.width,e.height),t.drawBuffers(o)},dispose(){t.deleteFramebuffer(r),a.forEach(l=>t.deleteTexture(l)),i&&t.deleteRenderbuffer(i)}}}function je(t){t.bindVertexArray(null),t.drawArrays(t.TRIANGLES,0,3)}function Dr(t,e){return e.floatTargets?{internalFormat:t.RGBA16F,format:t.RGBA,type:t.HALF_FLOAT}:{internalFormat:t.RGBA8,format:t.RGBA,type:t.UNSIGNED_BYTE}}function tf(t,e){let r=e.timerExt,a={},i=[],s=[],o=[],l=null;return{results:a,get pendingCount(){return s.length},get poolSize(){return i.length},begin(c){if(!r||l||s.length>=64)return;let f=i.length?i.pop():t.createQuery();if(!f)return;t.beginQuery(r.TIME_ELAPSED_EXT,f),l=f;let u=o.length?o.pop():{name:"",q:null};u.name=c,u.q=f,s.push(u)},end(){!r||!l||(t.endQuery(r.TIME_ELAPSED_EXT),l=null)},poll(){if(!r||s.length===0)return a;let c=t.getParameter(r.GPU_DISJOINT_EXT),f=0;for(let u=0;u<s.length;u++){let h=s[u],m=h.q;m!==l&&t.getQueryParameter(m,t.QUERY_RESULT_AVAILABLE)?(c||(a[h.name]=t.getQueryParameter(m,t.QUERY_RESULT)/1e6),i.push(m),h.q=null,o.push(h)):s[f++]=h}return s.length=f,a},dispose(){l&&(t.endQuery(r.TIME_ELAPSED_EXT),l=null);for(let c of s)c.q&&t.deleteQuery(c.q);for(let c of i)t.deleteQuery(c);s.length=0,i.length=0,o.length=0}}}var hs,Ye,Qc,Vn=Je(()=>{hs=new WeakMap;Ye=`#version 300 es
precision highp float;
out vec2 v_uv;
void main() {
  vec2 p = vec2(float((gl_VertexID << 1) & 2), float(gl_VertexID & 2));
  v_uv = p;
  gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0);
}`;Qc=new WeakMap});function Va(t){if(typeof t=="number"){if(!(t>=0&&t<32))throw new RangeError(`materialId: id ${t} is outside 0..31`);return t|0}if(!t)return 0;let e=ds(t.receive,1,2),n=ds(t.gloss,0,1),r=ds(t.transl,0,1),a=ds(t.reflect,0,1),i=e+n*64+r*64*32+a*64*32*32+(t.unlit?2048*32*32:0),s=ef.get(i);if(s!==void 0)return s;if(Ko>=32)throw new RangeError("materialId: more than 32 distinct materials (light props are held in 1/16 steps: merge the ones that differ by less)");let o=Ko++,l=o*8;return fa[l]=e/Wa,fa[l+1]=n/Wa,fa[l+2]=r/Wa,fa[l+3]=a/Wa,fa[l+4]=t.unlit?1:0,ef.set(i,o),rf++,o}function af(){for(let t=1;t<Ko;t++)if(fa[t*8+4]>.5)return!0;return!1}function Xl(t=new Uint8Array(256)){for(let e=0;e<32;e++){let n=e*8,r=fa,a=e<Ko;t[e*4]=Math.round((a?r[n]:1)*112),t[e*4+1]=Math.round(r[n+1]*255),t[e*4+2]=Math.round(r[n+2]*255),t[e*4+3]=Math.round(r[n+3]*255);let i=(32+e)*4;t[i]=r[n+4]>.5?255:0,t[i+1]=0,t[i+2]=0,t[i+3]=0}return t}var nf,fa,Wa,ef,Ko,rf,ds,ms,jl,ua=Je(()=>{nf=2.2767857142857144,fa=new Float32Array(256);fa[0]=1;Wa=16,ef=new Map([[Wa,0]]),Ko=1,rf=1,ds=(t,e,n)=>{let r=t==null?e:+t;return Math.max(0,Math.min(n*Wa,Math.round((r===r?r:e)*Wa)))};ms=()=>Ko,jl=()=>rf});function Qo(t=Zo,e={}){let n=[];for(let b of Object.keys(t)){let w=t[b];if(!w||typeof w.z!="number"||!(w.z>0&&w.z<=1))throw new Error(`depth band ${b}: z must be in (0, 1]`);n.push({name:b,z:w.z,parallax:typeof w.parallax=="number"?w.parallax:1})}for(let b of c1)if(!n.some(w=>w.name===b))throw new Error(`depth model needs a ${b} band`);n.sort((b,w)=>b.z-w.z);let r={},a={};for(let b of n)r[b.name]=b.z,a[b.name]=b.parallax;let i=r.WALL,s=r.FRONT,o=n.filter(b=>b.z>i&&b.parallax!==1&&b.z<.97),l=n.filter(b=>b.z>=.97),c=o.length?o[o.length-1].z:i,f=(b,w)=>(b+w)/2,u=e.bgStart??(o.length?f(i,o[0].z):f(i,1)),h=o.length>1?f(o[0].z,o[1].z):2,m=o.length>2?f(o[1].z,o[2].z):2,d=[];for(let b=0;b<n.length;b++){let w=n[b],T=n[b+1];if(!T){d.push([1/0,w.parallax]);break}T.parallax!==w.parallax&&d.push([f(w.z,T.z),w.parallax])}let g=b=>{for(let[w,T]of d)if(b<w)return T;return d[d.length-1][1]},y=En(d[d.length-1][1]);for(let b=d.length-2;b>=0;b--)y=`(z) < ${En(d[b][0])} ? ${En(d[b][1])} : ${y}`;let M={playMin:e.playMin??s-.05,playMax:e.playMax??i,behind:e.behind??i+.02,frameZ:e.frameZ??.18,fullFg:e.fullFg??s-.02,skyZ:e.skyZ??.97,airZ:e.airZ??.5,tol:e.tol??.045},z=Math.round(r.HERO*255),x=Math.round(r.ACTOR*255),p=[`#define Z_FRONT ${En(s)}`,`#define Z_WALL ${En(i)}`,`#define Z_FAR ${En(c)}`,`#define Z_SURFACE ${En(r.SURFACE)}`,`#define PLAY_Z_MIN ${En(M.playMin)}`,`#define PLAY_Z_MAX ${En(M.playMax)}`,`#define Z_BEHIND ${En(M.behind)}`,`#define Z_FRAME ${En(M.frameZ)}`,`#define Z_FULL_FG ${En(M.fullFg)}`,`#define Z_BG_START ${En(u)}`,`#define Z_BG_SPLIT1 ${En(h)}`,`#define Z_BG_SPLIT2 ${En(m)}`,`#define Z_AIR ${En(M.airZ)}`,`#define CLS_TOL ${En(M.tol)}`,`#define ZB_ACTOR_MIN ${En(z-1)}`,`#define ZB_ACTOR_MAX ${En(x+1)}`,`#define ZB_HERO_MAX ${En(z+1.5)}`,`#define PARALLAX_OF(z) (${y})`].join(`
`)+`
`;return Object.freeze({Z:Object.freeze(r),PARALLAX:Object.freeze(a),bands:Object.freeze(n),...M,bgStart:u,bgSplit1:h,bgSplit2:m,far:c,zToByte:dn,byteToZ:f1,parallaxOf:g,glsl:p,parallaxGlsl:y})}var Zo,c1,En,ha,dn,f1,xn,zn,Ax,Tx,Sx,fn=Je(()=>{Zo=Object.freeze({NEAR:{z:.06,parallax:1.25},FORE:{z:.14,parallax:1.1},FRONT:{z:.3},HERO:{z:.36},ACTOR:{z:.38},SURFACE:{z:.42},PROP:{z:.46},WALL:{z:.56},BG1:{z:.68,parallax:.75},BG2:{z:.8,parallax:.5},BG3:{z:.92,parallax:.25},SKY:{z:1,parallax:.05}}),c1=["FRONT","HERO","ACTOR","SURFACE","WALL"],En=t=>Number.isInteger(t)?t.toFixed(1):String(t),ha=.97,dn=t=>Math.max(1,Math.min(255,Math.round(t*255))),f1=t=>t/255;xn=Qo(),zn=xn.Z,Ax=xn.PARALLAX,Tx=xn.playMin,Sx=xn.playMax});var In,ps,Pr,La,xs,ys,da,Ms,Cr=Je(()=>{In=`#version 300 es
precision highp float;
precision highp int;
precision highp sampler2D;
precision mediump sampler3D;
`,ps=`
// depth defines: see depth.js (Z_FRONT, Z_WALL, PLAY_Z_MIN, PLAY_Z_MAX, \u2026)
`,Pr=`
vec3 srgbToLinear(vec3 c) {
  return mix(c / 12.92, pow((c + 0.055) / 1.055, vec3(2.4)), step(vec3(0.04045), c));
}
vec3 linearToSrgb(vec3 c) {
  c = max(c, vec3(0.0));
  return mix(c * 12.92, 1.055 * pow(c, vec3(1.0 / 2.4)) - 0.055, step(vec3(0.0031308), c));
}
float luma(vec3 c) { return dot(c, vec3(0.2126, 0.7152, 0.0722)); }
`,La=`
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
`,da=`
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
`});var ql,of,ws,gs,bs,sf,Gl,$l,lf,cf,ff,uf=Je(()=>{Cr();ql=0,of=1,ws=2,gs=3,bs=4,sf=5,Gl=6,$l=7,lf=`
#define T_RECT 0
#define T_RECT_ROT 1
#define T_LINE 2
#define T_CAPSULE 3
#define T_CIRCLE 4
#define T_ELLIPSE 5
#define T_QUAD 6
#define T_TRI 7
`,cf=`#version 300 es
precision highp float;
precision highp int;
${lf}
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
`,ff=`${In}
${lf}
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
`});function nr(t){let e={...t},n=0;t.z!==void 0&&(n|=wo,e._zb=dn(t.z)),t.occ!==void 0&&(n|=ri,e._occ=bo(t.occ)),t.emis!==void 0&&(n|=ai,e._emis=bo(t.emis)),t.shade!==void 0&&(n|=oi,e._shade=t.shade==="round"?1:t.shade==="bevel"?2:0),t.outline!==void 0&&(n|=ii,e._outline=t.outline===null||t.outline===!1||t.outline<0?-1:t.outline|0);let r=x1(t);return r!==-2&&(n|=si,e._egi=r),t.mat!==void 0&&(n|=li,e._mat=Va(t.mat)),e._m=n,Object.freeze(e)}var u1,ks,Jo,xo,ti,h1,Hl,Fa,go,lr,bo,d1,m1,yo,ei,Mr,ni,_s,ma,wr,pa,vs,xa,Mo,Ra,hf,p1,x1,wo,ri,ai,oi,ii,si,li,Wl,_o,As,Yn=Je(()=>{ua();Vn();fn();uf();u1=dn(zn.ACTOR),ks=12,Jo=ks*4,xo=64<<16,ti=8388608,h1=16<<24,Hl=32<<24,Fa=.75,go=6,lr=(t,e)=>t>>16&255|t&65280|(t&255)<<16|e<<24,bo=t=>t===!0?255:t<0?0:t>255?255:t|0,d1=t=>{let e=t.z;return e!==void 0?dn(e):-1},m1=t=>{let e=t.emis;return e!==void 0?bo(e):-1},yo=new Float64Array(2),ei=0,Mr=1,ni=2,_s=3,ma=4,wr=5,pa=6,vs=7,xa=8,Mo=9,Ra=10,hf=14,p1=t=>1+Math.round((t<0?0:t>255?255:t)*hf/255),x1=t=>t.emisGI!==void 0?t.emisGI===null||t.emisGI===!1||t.emisGI<0?-1:t.emisGI>255?255:t.emisGI|0:t.noGI!==void 0?t.noGI?0:-1:-2,wo=1,ri=2,ai=4,oi=8,ii=16,si=32,li=64;Wl=class{constructor(e){this._m=0,this._zb=0,this._occ=0,this._emis=0,this._shade=0,this._outline=-1,this._egi=-1,this._mat=0,this._v=new Float64Array(3),this._sh="flat",this._ol=null,this._eg=null,e&&(e.z!==void 0&&(this.z=e.z),e.occ!==void 0&&(this.occ=e.occ),e.emis!==void 0&&(this.emis=e.emis),e.shade!==void 0&&(this.shade=e.shade),e.outline!==void 0&&(this.outline=e.outline),e.mat!==void 0&&(this.mat=e.mat),e.emisGI!==void 0?this.emisGI=e.emisGI:e.noGI!==void 0&&(this.noGI=e.noGI))}get z(){return this._m&wo?this._v[0]:void 0}set z(e){if(e===void 0){this._m&=~wo;return}this._m|=wo,this._v[0]=e,this._zb=dn(e)}get zb(){return this._zb}set zb(e){this._m|=wo,this._zb=e|0,this._v[0]=(e|0)/255}get mat(){return this._m&li?this._mat:void 0}set mat(e){if(e===void 0){this._m&=~li;return}this._m|=li,this._mat=Va(e)}get occ(){return this._m&ri?this._v[1]:void 0}set occ(e){if(e===void 0){this._m&=~ri;return}this._m|=ri,this._v[1]=e===!0?255:+e,this._occ=bo(e)}get emis(){return this._m&ai?this._v[2]:void 0}set emis(e){if(e===void 0){this._m&=~ai;return}this._m|=ai,this._v[2]=e===!0?255:+e,this._emis=bo(e)}get shade(){return this._m&oi?this._sh:void 0}set shade(e){if(e===void 0){this._m&=~oi;return}this._m|=oi,this._sh=e,this._shade=e==="round"?1:e==="bevel"?2:0}get outline(){return this._m&ii?this._ol:void 0}set outline(e){if(e===void 0){this._m&=~ii;return}this._m|=ii,this._ol=e,this._outline=e===null||e===!1||e<0?-1:e|0}get emisGI(){return this._m&si?this._eg:void 0}set emisGI(e){if(e===void 0){this._m&=~si;return}this._m|=si,this._eg=e,this._egi=e===null||e===!1||e<0?-1:e>255?255:e|0}get noGI(){}set noGI(e){e!==void 0&&(this.emisGI=e?0:null)}},_o=t=>new Wl(t),As=class{constructor(e=4096){this._cap=e,this._defZB=u1,this._buf=new ArrayBuffer(e*Jo),this._f=new Float32Array(this._buf),this._u=new Uint32Array(this._buf),this.count=0,this.lastCount=0,this._scratch=new Float32Array(256),this._sx=new Float32Array(128),this._sy=new Float32Array(128),this._sw=new Float64Array(128),this._lb=new Float64Array(go*64),this.hasEmissive=!1,this._uploaded=0,this._s=new Int32Array(12),this._s[ma]=-1,this._s[xa]=-1,this.resetStyle(),this._gl=null,this._prog=null,this._vao=null,this._vbo=null}get defaultZ(){return this._defZB/255}set defaultZ(e){this._defZB=dn(e)}resetStyle(){return this._s[ei]=this._defZB,this._s[vs]=0,this._s[ni]=0,this._s[_s]=0,this._s[ma]=-1,this._s[xa]=-1,this._s[Mo]=0,this._restyle(),this}style(e){let n=e._m;if(n!==void 0){let f=e;return n&wo&&(this._s[ei]=f._zb),n&ri&&(this._s[vs]=f._occ),n&ai&&(this._s[ni]=f._emis),n&oi&&(this._s[_s]=f._shade),n&ii&&(this._s[ma]=f._outline),n&si&&(this._s[xa]=f._egi),n&li&&(this._s[Mo]=f._mat),this._restyle(),this}let r=e,a=this._s,i=r.occ,s=r.shade,o=r.outline,l=r.emisGI;if("z"in r){let f=d1(r);f>=0&&(a[ei]=f)}if(i!==void 0&&(a[vs]=bo(i)),"emis"in r){let f=m1(r);f>=0&&(a[ni]=f)}if(s!==void 0&&(a[_s]=s==="round"?1:s==="bevel"?2:0),o!==void 0&&(a[ma]=o===null||o===!1||o<0?-1:o),l!==void 0)a[xa]=l===null||l===!1||l<0?-1:l>255?255:l|0;else{let f=r.noGI;f!==void 0&&(a[xa]=f?0:-1)}let c=r.mat;return c!==void 0&&(a[Mo]=Va(c)),this._restyle(),this}styleZ(e,n){return this.style(e),this._s[ei]=n|0,this._restyle(),this}_restyle(){this._s[Mr]=this._s[xa]>=0?p1(this._s[xa]):this._s[vs],this._s[wr]=(this._s[ei]|this._s[ni]<<8|this._s[_s]<<20|(this._s[ma]>=0?xo:0))>>>0,this._s[Ra]=this._s[Mo]<<24,this._s[pa]=this._s[ma]>=0?lr(this._s[ma],this._s[Mo]>0?this._s[Mo]:255):this._s[Ra]}_next(){return this.count===this._cap&&this._grow(),(this._s[xa]<0?this._s[ni]!==0:this._s[xa]>0)&&(this.hasEmissive=!0),this.count++*ks}_grow(){let e=this._cap*2,n=new ArrayBuffer(e*Jo);new Uint32Array(n).set(this._u),this._buf=n,this._f=new Float32Array(n),this._u=new Uint32Array(n),this._cap=e}hash(){let e=this._u,n=this.count*ks,r=2166136261^this.count,a=0;for(let i=0;i<n;i++){let s=e[i];r=Math.imul(r^s,16777619),a=a+Math.imul(s^i,2654435761)|0}return(r^a>>>7^Math.imul(a,2246822507))&1073741823}clear(){return this.count=0,this.hasEmissive=!1,this}rect(e,n,r,a,i,s=0){if(r<0&&(e+=r,r=-r),a<0&&(n+=a,a=-a),r===0||a===0)return this;let o=this._next(),l=this._f,c=this._u;return s===0?(l[o]=e,l[o+1]=n,l[o+2]=e+r,l[o+3]=n+a,l[o+4]=0,l[o+5]=0,l[o+6]=0,l[o+7]=0,c[o+9]=(this._s[wr]|ql<<16)>>>0):(l[o]=e+r*.5,l[o+1]=n+a*.5,l[o+2]=r*.5,l[o+3]=a*.5,l[o+4]=Math.cos(s),l[o+5]=Math.sin(s),l[o+6]=0,l[o+7]=0,c[o+9]=(this._s[wr]|of<<16)>>>0),c[o+8]=lr(i,this._s[Mr]),c[o+10]=this._s[pa],l[o+11]=(r<a?r:a)*.5,this}pixel(e,n,r){let a=this._next(),i=this._f,s=this._u;return e=Math.floor(e),n=Math.floor(n),i[a]=e,i[a+1]=n,i[a+2]=e+1,i[a+3]=n+1,i[a+4]=0,i[a+5]=0,i[a+6]=0,i[a+7]=0,s[a+8]=lr(r,this._s[Mr]),s[a+9]=(this._s[wr]&~xo|ql<<16)>>>0,s[a+10]=this._s[Ra],i[a+11]=.5,this}line(e,n,r,a,i,s){if(!(i>=0&&i<=4096))throw new RangeError(`r.batch.line(x0, y0, x1, y1, width, color): width ${i} is not a px width (PixelBuf.line takes color, width; r.batch.line takes width, color)`);return i>=1.5?this.capsule(e,n,r,a,i*.5,i*.5,s):(this._thin(e,n,r,a,lr(s,this._s[Mr]),this._s[wr]),this)}_thin(e,n,r,a,i,s){let o=r-e,l=a-n,c=0;if(Math.abs(o)>=Math.abs(l)?o<0:l<0){let m=e;e=r,r=m,m=n,n=a,a=m,c=Hl}let f=this._next(),u=this._f,h=this._u;u[f]=e,u[f+1]=n,u[f+2]=r,u[f+3]=a,u[f+4]=0,u[f+5]=0,u[f+6]=0,u[f+7]=0,h[f+8]=i,h[f+9]=(s&~(xo|ti)|ws<<16|c)>>>0,h[f+10]=this._s[Ra],u[f+11]=.5}capsule(e,n,r,a,i,s,o){return this._capsule(e,n,r,a,i,s,lr(o,this._s[Mr]),this._s[wr],this._s[pa],0,!0),this}_capsule(e,n,r,a,i,s,o,l,c,f,u){i<0&&(i=0),s<0&&(s=0);let h=i>s?i:s;if(h<Fa){u&&this._thin(e,n,r,a,o,(l|f)>>>0);return}let m=r-e,d=a-n,g=i-s;if(m*m+d*d<=g*g+1e-6){i>=s?this._circle(e,n,i,o,l,c):this._circle(r,a,s,o,l,c);return}let y=this._next(),M=this._f,z=this._u;M[y]=e,M[y+1]=n,M[y+2]=r,M[y+3]=a,M[y+4]=i,M[y+5]=s,M[y+6]=0,M[y+7]=0,z[y+8]=o,z[y+9]=(l|gs<<16|f|(u&&(i<Fa||s<Fa)?ti:0))>>>0,z[y+10]=c,M[y+11]=h}circle(e,n,r,a){return r<Fa?this.pixel(e,n,a):(this._circle(e,n,r,lr(a,this._s[Mr]),this._s[wr],this._s[pa]),this)}_circle(e,n,r,a,i,s){let o=this._next(),l=this._f,c=this._u;l[o]=e,l[o+1]=n,l[o+2]=r,l[o+3]=0,l[o+4]=0,l[o+5]=0,l[o+6]=0,l[o+7]=0,c[o+8]=a,c[o+9]=(i|bs<<16)>>>0,c[o+10]=s,l[o+11]=r}ellipse(e,n,r,a,i,s){r<.5&&(r=.5),a<.5&&(a=.5);let o=this._next(),l=this._f,c=this._u;return l[o]=e,l[o+1]=n,l[o+2]=r,l[o+3]=a,l[o+4]=i?Math.cos(i):1,l[o+5]=i?Math.sin(i):0,l[o+6]=0,l[o+7]=0,c[o+8]=lr(s,this._s[Mr]),c[o+9]=(this._s[wr]|sf<<16)>>>0,c[o+10]=this._s[pa],l[o+11]=r<a?r:a,this}tri(e,n,r,a,i,s,o){let l=(r-e)*(s-n)-(i-e)*(a-n);if(l===0)return this;let c=r-e,f=a-n,u=i-r,h=s-a,m=e-i,d=n-s,g=Math.sqrt(c*c+f*f)+Math.sqrt(u*u+h*h)+Math.sqrt(m*m+d*d),y=lr(o,this._s[Mr]);return yo[1]=Math.abs(l)/g,l>0?this._poly3(e,n,r,a,i,s,y,7):this._poly3(e,n,i,s,r,a,y,7),this}quad(e,n,r,a,i,s,o,l,c){let f=e*a-r*n+(r*s-i*a)+(i*l-o*s)+(o*n-e*l);if(f===0)return this;let u=r-e,h=a-n,m=i-r,d=s-a,g=o-i,y=l-s,M=e-o,z=n-l,x=Math.sqrt(u*u+h*h)+Math.sqrt(m*m+d*d)+Math.sqrt(g*g+y*y)+Math.sqrt(M*M+z*z),p=lr(c,this._s[Mr]);return yo[1]=Math.abs(f)/x,f>0?this._poly4(e,n,r,a,i,s,o,l,p,15):this._poly4(e,n,o,l,i,s,r,a,p,15),this}_poly3(e,n,r,a,i,s,o,l){let c=this._next(),f=this._f,u=this._u;f[c]=e,f[c+1]=n,f[c+2]=r,f[c+3]=a,f[c+4]=i,f[c+5]=s,f[c+6]=i,f[c+7]=s,u[c+8]=o,u[c+9]=(this._s[wr]|$l<<16|l<<24)>>>0,u[c+10]=this._s[pa],f[c+11]=yo[1]}_poly4(e,n,r,a,i,s,o,l,c,f){let u=this._next(),h=this._f,m=this._u;h[u]=e,h[u+1]=n,h[u+2]=r,h[u+3]=a,h[u+4]=i,h[u+5]=s,h[u+6]=o,h[u+7]=l,m[u+8]=c,m[u+9]=(this._s[wr]|Gl<<16|f<<24)>>>0,m[u+10]=this._s[pa],h[u+11]=yo[1]}_load(e){let n=e.length;if(n===0)return 0;if(ArrayBuffer.isView(e))return this._scratch.length<n&&(this._scratch=new Float32Array(n*2)),this._scratch.set(e),n>>1;let r=e[0];if(typeof r=="number")return this._scratch.length<n&&(this._scratch=new Float32Array(n*2)),this._scratch.set(e),n>>1;let a=n;this._scratch.length<a*2&&(this._scratch=new Float32Array(a*4));let i=this._scratch;if(r.length!==void 0)for(let s=0;s<a;s++){let o=e[s];i[s*2]=o[0],i[s*2+1]=o[1]}else for(let s=0;s<a;s++){let o=e[s];i[s*2]=o.x,i[s*2+1]=o.y}return a}poly(e,n){let r=this._load(e);if(r<3)return this;let a=this._scratch,i=0,s=0;for(let h=0,m=r-1;h<r;m=h++){i+=a[m*2]*a[h*2+1]-a[h*2]*a[m*2+1];let d=a[h*2]-a[m*2],g=a[h*2+1]-a[m*2+1];s+=Math.sqrt(d*d+g*g)}if(i===0)return this;let o=lr(n,this._s[Mr]),l=Math.abs(i)/s;if(i<0)for(let h=0,m=r-1;h<m;h++,m--){let d=a[h*2];a[h*2]=a[m*2],a[m*2]=d,d=a[h*2+1],a[h*2+1]=a[m*2+1],a[m*2+1]=d}let c=this._s[wr],f=this._s[pa],u=1;for(;u+2<r;){let h=6|(u===1?1:0)|(u+2===r-1?8:0),m=u*2,d=this._next(),g=this._f,y=this._u;g[d]=a[0],g[d+1]=a[1],g[d+2]=a[m],g[d+3]=a[m+1],g[d+4]=a[m+2],g[d+5]=a[m+3],g[d+6]=a[m+4],g[d+7]=a[m+5],y[d+8]=o,y[d+9]=(c|Gl<<16|h<<24)>>>0,y[d+10]=f,g[d+11]=l,u+=2}if(u+1<r){let h=u*2,m=this._next(),d=this._f,g=this._u;d[m]=a[0],d[m+1]=a[1],d[m+2]=a[h],d[m+3]=a[h+1],d[m+4]=a[h+2],d[m+5]=a[h+3],d[m+6]=a[h+2],d[m+7]=a[h+3],g[m+8]=o,g[m+9]=(c|$l<<16|(6|(u===1?1:0))<<24)>>>0,g[m+10]=f,d[m+11]=l}return this}strip(e,n,r){let a=this._load(e);if(a<2)return this;this._sx.length<a&&(this._sx=new Float32Array(a*2),this._sy=new Float32Array(a*2));let i=this._scratch,s=this._sx,o=this._sy;for(let f=0;f<a;f++)s[f]=i[f*2],o[f]=i[f*2+1];if(typeof n=="number")return this.polyline(s,o,a,n,r);let l=typeof n=="function"?a:n.length;this._sw.length<(l>a?l:a)&&(this._sw=new Float64Array((l>a?l:a)*2));let c=this._sw;if(typeof n=="function"){let f=1/(a-1);c[0]=n(0);for(let u=1;u<a;u++)c[u]=n(u*f)}else c.set(n);return this.polyline(s,o,a,c,r)}polyline(e,n,r,a,i,s=0){if(r<2)return this;if(!ArrayBuffer.isView(e)||!ArrayBuffer.isView(n)){let u=e.length>n.length?e.length:n.length;this._sx.length<u&&(this._sx=new Float32Array(u*2),this._sy=new Float32Array(u*2)),this._sx.set(e),this._sy.set(n),e=this._sx,n=this._sy}if(typeof a!="number"&&!ArrayBuffer.isView(a)){let u=a.length;this._sw.length<u&&(this._sw=new Float64Array(u*2)),this._sw.set(a),a=this._sw}let o=lr(i,this._s[Mr]),l=(this._s[wr]&~xo)>>>0,c=r>2?h1:0,f=typeof a=="number"?null:a;return yo[0]=typeof a=="number"?a:0,this._s[ma]>=0?(this._chainXY(e,n,r,s,f,lr(this._s[ma],this._s[Mr]),(l&-65281)>>>0,c,0,!0),this._chainXY(e,n,r,s,f,o,l,c,1,!1)):this._chainXY(e,n,r,s,f,o,l,c,0,!0),this}_chainXY(e,n,r,a,i,s,o,l,c,f){let u=((o|l)&~(xo|ti))>>>0,h=yo[0]*.5-c,m=Math.max(0,i!==null?i[a]*.5-c:h);for(let d=0;d+1<r;d++){let g=a+d,y=Math.max(0,i!==null?i[g+1]*.5-c:h),M=e[g],z=n[g],x=e[g+1],p=n[g+1],b=m>y?m:y,w=x-M,T=p-z,R=m-y;if(b<Fa){if(f){let _=0;if(Math.abs(w)>=Math.abs(T)?w<0:T<0){let W=M;M=x,x=W,W=z,z=p,p=W,_=Hl}let G=this._next(),I=this._f,B=this._u;I[G]=M,I[G+1]=z,I[G+2]=x,I[G+3]=p,I[G+4]=0,I[G+5]=0,I[G+6]=0,I[G+7]=0,B[G+8]=s,B[G+9]=(u|ws<<16|_)>>>0,B[G+10]=this._s[Ra],I[G+11]=.5}}else if(w*w+T*T<=R*R+1e-6){let _=this._next(),G=this._f,I=this._u;G[_]=m>=y?M:x,G[_+1]=m>=y?z:p,G[_+2]=b,G[_+3]=0,G[_+4]=0,G[_+5]=0,G[_+6]=0,G[_+7]=0,I[_+8]=s,I[_+9]=(o|bs<<16)>>>0,I[_+10]=this._s[Ra],G[_+11]=b}else{let _=this._next(),G=this._f,I=this._u;G[_]=M,G[_+1]=z,G[_+2]=x,G[_+3]=p,G[_+4]=m,G[_+5]=y,G[_+6]=0,G[_+7]=0,I[_+8]=s,I[_+9]=(o|gs<<16|l|(f&&(m<Fa||y<Fa)?ti:0))>>>0,I[_+10]=this._s[Ra],G[_+11]=b}m=y}}lines(e,n,r=-1,a=0){if(!ArrayBuffer.isView(e)){let u=e.length;this._lb.length<u&&(this._lb=new Float64Array(u*2)),this._lb.set(e),e=this._lb}let i=this._s[Mr],s=this._s[wr],o=this._s[pa],l=(s&~(xo|ti))>>>0,c=r>=0,f=c?lr(r|0,i):0;for(let u=0;u<n;u++){let h=(a+u)*go,m=e[h],d=e[h+1],g=e[h+2],y=e[h+3],M=e[h+4]*.5,z=c?f:lr(e[h+5]|0,i),x=g-m,p=y-d;if(M<Fa){let b=0;if(Math.abs(x)>=Math.abs(p)?x<0:p<0){let _=m;m=g,g=_,_=d,d=y,y=_,b=Hl}let w=this._next(),T=this._f,R=this._u;T[w]=m,T[w+1]=d,T[w+2]=g,T[w+3]=y,T[w+4]=0,T[w+5]=0,T[w+6]=0,T[w+7]=0,R[w+8]=z,R[w+9]=(l|ws<<16|b)>>>0,R[w+10]=this._s[Ra],T[w+11]=.5}else if(x*x+p*p<=1e-6){let b=this._next(),w=this._f,T=this._u;w[b]=m,w[b+1]=d,w[b+2]=M,w[b+3]=0,w[b+4]=0,w[b+5]=0,w[b+6]=0,w[b+7]=0,T[b+8]=z,T[b+9]=(s|bs<<16)>>>0,T[b+10]=o,w[b+11]=M}else{let b=this._next(),w=this._f,T=this._u;w[b]=m,w[b+1]=d,w[b+2]=g,w[b+3]=y,w[b+4]=M,w[b+5]=M,w[b+6]=0,w[b+7]=0,T[b+8]=z,T[b+9]=(s|gs<<16)>>>0,T[b+10]=o,w[b+11]=M}}return this}init(e){this._gl=e,this._prog=De(e,cf,ff,"batch"),this._vao=e.createVertexArray(),this._vbo=e.createBuffer(),e.bindVertexArray(this._vao),e.bindBuffer(e.ARRAY_BUFFER,this._vbo);let n=(r,a,i,s,o,l=!1)=>{e.enableVertexAttribArray(r),l?e.vertexAttribIPointer(r,a,i,Jo,o):e.vertexAttribPointer(r,a,i,s,Jo,o),e.vertexAttribDivisor(r,1)};n(0,4,e.FLOAT,!1,0),n(1,4,e.FLOAT,!1,16),n(2,4,e.UNSIGNED_BYTE,!0,32),n(3,4,e.UNSIGNED_BYTE,!1,36,!0),n(4,4,e.UNSIGNED_BYTE,!0,40),n(5,1,e.FLOAT,!1,44),e.bindVertexArray(null),e.bindBuffer(e.ARRAY_BUFFER,null)}flush(e,n,r,a){let i=this._gl,s=this.count;return this.lastCount=s,!i||!this._prog||s===0?0:(i.bindVertexArray(this._vao),i.bindBuffer(i.ARRAY_BUFFER,this._vbo),i.bufferData(i.ARRAY_BUFFER,this._cap*Jo,i.STREAM_DRAW),i.bufferSubData(i.ARRAY_BUFFER,0,this._u,0,s*ks),i.useProgram(this._prog.program),i.uniform2f(this._prog.loc.u_origin,e,n),i.uniform2f(this._prog.loc.u_bufSize,r,a),i.drawArraysInstanced(i.TRIANGLE_STRIP,0,4,s),i.bindVertexArray(null),this._uploaded=s,s)}redraw(e,n,r,a){let i=this._gl,s=this._uploaded<this.count?this._uploaded:this.count;return!i||!this._prog||s===0?0:(i.bindVertexArray(this._vao),i.useProgram(this._prog.program),i.uniform2f(this._prog.loc.u_origin,e,n),i.uniform2f(this._prog.loc.u_bufSize,r,a),i.drawArraysInstanced(i.TRIANGLE_STRIP,0,4,s),i.bindVertexArray(null),s)}dispose(){let e=this._gl;e&&(this._prog&&e.deleteProgram(this._prog.program),this._vao&&e.deleteVertexArray(this._vao),this._vbo&&e.deleteBuffer(this._vbo),this._prog=null,this._vao=null,this._vbo=null,this._gl=null)}}});function mf(t,e){Vl.set(t,e),ci.delete(t),vo.delete(t)}function y1(t){return[ya(t>>16&255),ya(t>>8&255),ya(t&255)]}function pf(t,e,n){let r=Math.cbrt(.4122214708*t+.5363325363*e+.0514459929*n),a=Math.cbrt(.2119034982*t+.6806995451*e+.1073969566*n),i=Math.cbrt(.0883024619*t+.2817188376*e+.6299787005*n);Ma[0]=.2104542553*r+.793617785*a-.0040720468*i,Ma[1]=1.9779984951*r-2.428592205*a+.4505937099*i,Ma[2]=.0259040371*r+.7827717662*a-.808675766*i}function xf(t,e={}){let n=typeof performance<"u"?()=>performance.now():()=>0,r=e.size??64,a=e.maxDitherDist??.25,i=e.deadZone??.08,s=e.chromaWeight??4,o=Math.min(256,t.length);if(o<1)throw new Error("[palette] empty palette");let l=n(),c=new Uint8Array(256*4),f=new Float64Array(o*3);for(let W=0;W<o;W++){let Z=t[W],J=Z>>16&255,V=Z>>8&255,q=Z&255;c[W*4]=J,c[W*4+1]=V,c[W*4+2]=q,c[W*4+3]=255,pf(ya(J),ya(V),ya(q)),f[W*3]=Ma[0],f[W*3+1]=Ma[1],f[W*3+2]=Ma[2]}let u=Array.from({length:o},(W,Z)=>Z).sort((W,Z)=>f[W*3]-f[Z*3]),h=new Float64Array(o),m=new Float64Array(o),d=new Float64Array(o),g=new Int32Array(o);for(let W=0;W<o;W++){let Z=u[W];h[W]=f[Z*3],m[W]=f[Z*3+1],d[W]=f[Z*3+2],g[W]=Z}let y=new Int32Array(o+1),M=[],z=[];for(let W=0;W<o;W++){y[W]=M.length;for(let Z=0;Z<o;Z++){if(Z===W)continue;let J=f[W*3]-f[Z*3],V=(f[W*3+1]-f[Z*3+1])*s,q=(f[W*3+2]-f[Z*3+2])*s,H=J*J+V*V+q*q;if(H>1e-10&&H<=a*a){let v=f[Z*3]-f[W*3],A=f[Z*3+1]-f[W*3+1],E=f[Z*3+2]-f[W*3+2];M.push(Z),z.push(v,A,E,v*v+A*A+E*E)}}}y[o]=M.length;let x=Int32Array.from(M),p=Float64Array.from(z),b=new Float64Array(r);for(let W=0;W<r;W++){let Z=(W+.5)/r;b[W]=Z<=.04045?Z/12.92:Math.pow((Z+.055)/1.055,2.4)}let w=new Uint8Array(r*r*r*4),T={size:r,data:w,palette:c,count:o,buildMs:0},R=0,_=!1,G=n()-l;function I(W){let Z=W*r*r*4,J=b[W];for(let V=0;V<r;V++){let q=b[V],H=-1;for(let v=0;v<r;v++,Z+=4){let A=b[v],E=Math.cbrt(.4122214708*A+.5363325363*q+.0514459929*J),F=Math.cbrt(.2119034982*A+.6806995451*q+.1073969566*J),X=Math.cbrt(.0883024619*A+.2817188376*q+.6299787005*J),j=.2104542553*E+.793617785*F-.0040720468*X,P=1.9779984951*E-2.428592205*F+.4505937099*X,Y=.0259040371*E+.7827717662*F-.808675766*X,k=0,L=o;for(;k<L;){let kt=k+L>>1;h[kt]<j?k=kt+1:L=kt}let O=k,$=k-1,at=0,Mt=1/0;if(H>=0){let kt=f[H*3]-j,$t=P-f[H*3+1],xt=Y-f[H*3+2];Mt=(kt*kt+$t*$t+xt*xt)*(1+1e-12)+1e-300}for(;;){let kt=!1;if(O<o){let $t=h[O]-j;if($t*$t<Mt){let xt=P-m[O],Gt=Y-d[O],K=$t*$t+xt*xt+Gt*Gt;K<Mt&&(Mt=K,at=g[O]),O++,kt=!0}else O=o}if($>=0){let $t=h[$]-j;if($t*$t<Mt){let xt=P-m[$],Gt=Y-d[$],K=$t*$t+xt*xt+Gt*Gt;K<Mt&&(Mt=K,at=g[$]),$--,kt=!0}else $=-1}if(!kt)break}H=at;let St=at,Nt=0,It=Mt,At=f[at*3],tt=f[at*3+1],zt=f[at*3+2],rt=j-At,dt=P-tt,vt=Y-zt;for(let kt=y[at],$t=y[at+1];kt<$t;kt++){let xt=kt*4,Gt=p[xt],K=p[xt+1],lt=p[xt+2],ht=rt*Gt+dt*K+vt*lt;if(ht<=0)continue;let ct=ht/p[xt+3];ct>.5&&(ct=.5);let ot=At+Gt*ct-j,ft=tt+K*ct-P,mt=zt+lt*ct-Y,wt=ot*ot+ft*ft+mt*mt;wt<It-1e-9&&(It=wt,St=x[kt],Nt=ct)}Nt<i&&(Nt=0),w[Z]=at,w[Z+1]=St,w[Z+2]=Math.round(Nt*510),w[Z+3]=255}}}function B(){let W=Z=>Math.min(r-1,Z*r/255|0);for(let Z=0;Z<o;Z++){let J=W(c[Z*4]),V=W(c[Z*4+1]),q=W(c[Z*4+2]);for(let v=-1;v<=1;v++)for(let A=-1;A<=1;A++)for(let E=-1;E<=1;E++){let F=J+E,X=V+A,j=q+v;if(F<0||X<0||j<0||F>=r||X>=r||j>=r)continue;let P=(F+r*(X+r*j))*4;w[P]===Z&&(w[P+2]=0)}let H=(J+r*(V+r*q))*4;w[H]=Z,w[H+1]=Z,w[H+2]=0}}return{lut:T,get done(){return _},get progress(){return _?1:R/(r+1)},step(W=1/0){if(_)return!0;let Z=n();do I(R++);while(R<r&&n()-Z<W);return R>=r&&(B(),_=!0),G+=n()-Z,T.buildMs=G,_}}}function df(t,e={}){let n=xf(t,e);return n.step(1/0),n.lut}function yf(t,e={}){let n=typeof t=="string"?ci.get(t):Ts.get(t);if(n)return Promise.resolve(n);let r=vo.get(t);if(r)return r.promise;let a=typeof t=="string"?Vl.get(t):t;if(!a)return Promise.resolve(null);let i=xf(a),s=e.sliceMs??4,o=(async()=>{for(;!i.done;){if(await M1(),vo.get(t)!==l)return typeof t=="string"?Yl(t):i.lut;i.step(s)}return Mf(t,i.lut),i.lut})(),l={builder:i,promise:o};return vo.set(t,l),o}function Mf(t,e){vo.delete(t),typeof t=="string"?ci.set(t,e):Ts.set(t,e)}function Yl(t){let e=vo.get(t);if(e)return e.builder.step(1/0),Mf(t,e.builder.lut),e.builder.lut;if(typeof t=="string"){let r=ci.get(t);if(!r){let a=Vl.get(t);if(!a)return null;r=df(a),ci.set(t,r)}return r}let n=Ts.get(t);return n||(n=df(t),Ts.set(t,n)),n}function fi(t){return pf(ya(t>>16&255),ya(t>>8&255),ya(t&255)),[Ma[0],Ma[1],Ma[2]]}function Ss(t,e,n){let r=(t+.3963377774*e+.2158037573*n)**3,a=(t-.1055613458*e-.0638541728*n)**3,i=(t-.0894841775*e-1.291485548*n)**3,s=o=>{let l=o<=.0031308?o*12.92:1.055*Math.pow(Math.max(0,o),.4166666666666667)-.055;return Math.max(0,Math.min(255,Math.round(l*255)))};return s(4.0767416621*r-3.3077115913*a+.2309699292*i)<<16|s(-1.2684380046*r+2.6097574011*a-.3413193965*i)<<8|s(-.0041960863*r-.7034186147*a+1.707614701*i)}function zr(t,e,n={}){if(!t||!t.length)throw new Error("rampFrom: at least one anchor");let r=Math.max(1,e|0),a=t.map(fi);if(a.length===1){let[o,l,c]=a[0],f=n.spread??.3,u=Math.max(.04,o-f),h=Math.min(.98,o+f),m=[];for(let d=0;d<r;d++){let g=r===1?.5:d/(r-1),y=u+(h-u)*g,M=1-Math.min(1,Math.abs(y-o)/Math.max(.001,f))*.6;m.push(Ss(y,l*M,c*M))}return m}let i=[],s=a.length-1;for(let o=0;o<r;o++){let l=r===1?0:o/(r-1)*s,c=Math.min(s-1,Math.floor(l)),f=l-c,u=a[c],h=a[c+1];i.push(Ss(u[0]+(h[0]-u[0])*f,u[1]+(h[1]-u[1])*f,u[2]+(h[2]-u[2])*f))}return i}function w1(t=16,e=.15,n=.96){let r=[];for(let a=0;a<t;a++)r.push(Ss(e+(n-e)*(t===1?0:a/(t-1)),0,0));return r}function wf(t){let e=g1(t);if(e.count>256)throw new Error(e.message);return e.colors}function g1(t,e={}){let n=[],r=new Set,a=[],i=y=>(y=y&16777215,r.has(y)?0:(r.add(y),n.push(y),1)),s=t&&t.names||[];(t&&t.ramps||[]).forEach((y,M)=>{let z=Array.isArray(y)?y:zr(y.anchors,y.steps,{spread:y.spread}),x=0;for(let p of z)x+=i(p);a.push({name:s[M]??`ramp ${M}`,size:z.length,adds:x})});let o=0;for(let y of t&&t.colors||[])o+=i(y);if(o&&a.push({name:"colors",size:(t&&t.colors||[]).length,adds:o}),t&&t.grey){o=0;for(let y of w1(t.grey))o+=i(y);a.push({name:"grey",size:t.grey,adds:o})}let l=e.twin??.012,c=n.map(fi),f=0;for(let y=0;y<c.length;y++)for(let M=0;M<y;M++)if(Math.hypot(c[y][0]-c[M][0],c[y][1]-c[M][1],c[y][2]-c[M][2])<l){f++;break}let u=n.length,h=e.near??224,m=u<=256,d=[...a].sort((y,M)=>M.adds-y.adds).slice(0,5).map(y=>`${y.name} +${y.adds}`).join(", "),g=`palette: ${u} colours of 256 (${256-u} left)`;return u>h&&(g=(m?`palette: ${u} colours (near the cap: at most 256, ${256-u} left).`:`buildPalette: ${u} colours (at most 256: ${u-256} over).`)+` Biggest additions: ${d}. ${f} colours are near-twins of another (Oklab < ${l}). What to cut: fewer steps in mix / lit ramps (4\u20135 instead of 6\u20139); slice each ramp to the steps a plane really paints (body \xB1 2) before mixRamps / litRamp; mix ramps only for materials a light covers in BIG areas (props snap fine to their own ramps); one ramp per far plane, not per object; drop \`grey\` when the materials already hold neutrals.`),{count:u,left:256-u,colors:n,ramps:a,twins:f,ok:m,message:g}}function Kl(t,e={}){let n=e.exposure??1,r=e.tint??[1,1,1],a=e.shoulder??.6,i=e.contrast??1,s=e.saturation??1,o=[0,0,0];for(let f=0;f<3;f++){let u=Math.max(0,t[f]*n*r[f]);a<.999&&u>a&&(u=a+(1-a)*(1-Math.exp(-(u-a)/(1-a)))),u=Math.min(1,u),o[f]=u<=.0031308?u*12.92:1.055*Math.pow(u,1/2.4)-.055,o[f]=(o[f]-.5)*i+.5}let l=.2126*o[0]+.7152*o[1]+.0722*o[2],c=0;for(let f=0;f<3;f++)c=c<<8|Math.max(0,Math.min(255,Math.round((l+(o[f]-l)*s)*255)));return c}function b1(t,e,n={}){let r=n.fill??[.1,.1,.1],a=Math.max(2,n.steps??6),i=Math.max(2,n.levels??12),s=n.litClamp??.7,o=t.length,l=Math.round((n.from??.15)*(o-1)),c=Math.round((n.to??.85)*(o-1)),f=[];for(let d=Math.min(l,c);d<=Math.max(l,c);d++){let g=y1(t[d]);for(let y=0;y<i;y++){let M=y/(i-1),z=[0,0,0];for(let b=0;b<3;b++)z[b]=g[b]*(r[b]+e[b]*M);let x=Math.max(z[0],z[1],z[2]);if(x>s)for(let b=0;b<3;b++)z[b]*=s/x;if(n.fog&&n.fogAmount)for(let b=0;b<3;b++)z[b]+=(n.fog[b]-z[b])*n.fogAmount;let p=Kl(z,n.grade);f.push([fi(p)[0],p])}}f.sort((d,g)=>d[0]-g[0]);let u=f[0][0],h=f[f.length-1][0],m=[];for(let d=0;d<a;d++){let g=u+(h-u)*d/a,y=u+(h-u)*(d+1)/a,M=0,z=0,x=0,p=0;for(let[b,w]of f){if(b<g||(d<a-1?b>=y:b>h))continue;let T=fi(w);M+=T[0],z+=T[1],x+=T[2],p++}if(p){let b=Ss(M/p,z/p,x/p);m[m.length-1]!==b&&m.push(b)}}return m}function gf(t,e,n={}){let r=[];for(let a of t)for(let i of e)r.push(b1(a,i,n));return r}var ya,Vl,ci,Ts,Ma,vo,M1,ko=Je(()=>{ya=t=>{let e=t/255;return e<=.04045?e/12.92:Math.pow((e+.055)/1.055,2.4)},Vl=new Map,ci=new Map,Ts=new WeakMap;Ma=new Float64Array(3);vo=new Map,M1=()=>new Promise(t=>{if(typeof MessageChannel<"u"){let e=new MessageChannel;e.port1.onmessage=()=>{e.port1.close(),t(void 0)},e.port2.postMessage(0)}else setTimeout(t,0)})});function bf(t){let e={on:!1,floor:0,ceil:2,win:120,downWins:2,n:0,slow:0,fast:0,slowWins:0,backoff:1,hold:0,probing:!1,skip:!0,verify:!1,changes:0,last:"",from:0,everFast:!1},n=new Float64Array(12),r=0,a=1,i=2,s=3,o=4,l=5,c=6,f=7,u=8,h=9,m=10,d=11;n[i]=1/0,n[l]=18.5,n[s]=18.5,n[c]=2e4,n[u]=2e3;function g(){e.n=0,e.slow=0,e.fast=0,n[a]=0,n[f]=0}function y(p,b){p>e.hold&&(e.hold=p);let w=b+750*p/45;w>n[h]&&(n[h]=w)}function M(p,b,w){t.apply(Ur[p],b),e.hold=0,n[h]=0,y(45,w),g(),e.slowWins=0,e.everFast=!1,e.changes++,e.last=b}function z(p,b,w=!1){let T=Ur.indexOf(t.tier());T<=e.floor||(e.probing&&(e.probing=!1,e.backoff=Math.min(16,e.backoff*2)),M(w?e.floor:T-1,"slow",p),e.verify=!0,e.from=T,n[d]=b)}function x(p,b){if(!e.verify||(e.verify=!1,b<=.85*n[d]))return!0;let w=Ur.indexOf(t.tier());return b>250&&(b=250),b<n[i]&&(n[i]=b),n[s]=Math.max(n[l],n[i]*1.3),w<e.ceil&&M(Math.min(e.ceil,Math.max(w+1,e.from)),"same",p),!1}return{get on(){return e.on},set(p,b=0){if(!p){e.on=!1,e.probing=!1;return}let w=typeof p=="object"?p:{},T=Ur.indexOf(w.floor??"low"),R=Ur.indexOf(w.ceil??"high");e.floor=T<0?0:T,e.ceil=Math.max(e.floor,R<0?2:R),n[l]=typeof w.slowMs=="number"&&w.slowMs>0?w.slowMs:18.5,n[c]=typeof w.upAfterMs=="number"&&w.upAfterMs>=0?w.upAfterMs:2e4,n[u]=typeof w.windowMs=="number"&&w.windowMs>0?w.windowMs:2e3,e.win=Math.max(3,(typeof w.windowFrames=="number"?w.windowFrames:120)|0),e.downWins=Math.max(1,(typeof w.downWindows=="number"?w.downWindows:2)|0),e.on||(g(),e.slowWins=0,e.backoff=1,e.probing=!1,e.skip=!0,e.verify=!1,e.everFast=!1,n[o]=0,n[i]=1/0,n[s]=n[l],n[m]=0,e.hold=0,n[h]=0,y(30,b)),e.on=!0},get floorIndex(){return e.floor},get ceilIndex(){return e.ceil},frame(p){if(!e.on)return;let b=p-n[r];if(n[r]=p,e.skip){e.skip=!1;return}if(!(b>0)||b>2e4)return;if(e.hold>0){if(p<n[h]){e.hold--;return}e.hold=0}if(e.n++,n[f]+=b,n[a]+=b>250?250:b,b>n[s]&&e.slow++,b<(n[i]<1/0?Math.max(66,n[i]*1.3):66)&&(e.fast++,e.everFast=!0),e.fast===0&&(e.n>=3&&n[f]>=1e3||e.n>=2&&n[f]>=3e3||!e.everFast&&b>=2e3)){let G=n[f]/e.n;n[m]=G,n[o]=0,g(),e.slowWins=0,x(p,G)&&z(p,G,!0);return}if(e.n<3||e.n<e.win&&n[f]<n[u])return;let w=n[a]/e.n,T=e.slow>e.n*.1,R=n[f],_=R/e.n;if(n[m]=_,Ur.indexOf(t.tier())<=e.floor&&w<n[i]&&(n[i]=w),n[s]=n[i]<1/0?Math.max(n[l],n[i]*1.3):n[l],g(),!!x(p,_)){if(!T){e.slowWins=0,n[o]+=R,e.probing&&n[o]>8e3&&(e.probing=!1,e.backoff=1);return}n[o]=0,!(++e.slowWins<e.downWins)&&(e.slowWins=0,z(p,_))}},newScene(p){if(g(),e.slowWins=0,e.verify=!1,e.hold=0,n[h]=0,y(45,p),!e.on)return;let b=Ur.indexOf(t.tier());b<e.ceil&&n[o]>=n[c]*e.backoff&&(n[o]=0,e.probing=!0,M(b+1,"probe",p))},hold(p,b){e.on&&y(p,b)},hidden(){e.skip=!0},info(p){return{tier:p,floor:Ur[e.floor],ceil:Ur[e.ceil],slowWindows:e.slowWins,probing:e.probing,changes:e.changes,last:e.last,thresholdMs:n[s],goodMs:n[o],avgMs:n[m],windowFrames:e.n,held:e.hold}}}}var Ur,Zl=Je(()=>{Ur=["low","med","high"]});var _f,vf,kf,Af=Je(()=>{Cr();_f=`${In}
${Pr}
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
`,vf=`#version 300 es
precision highp float;
uniform vec4 u_rect;        // x0, y0, x1, y1 in buffer px
uniform vec2 u_bufSize;
void main() {
  vec2 c = vec2(float(gl_VertexID & 1), float((gl_VertexID >> 1) & 1));
  vec2 pos = mix(u_rect.xy, u_rect.zw, c);
  gl_Position = vec4(pos / u_bufSize * 2.0 - 1.0, 0.0, 1.0);
}
`,kf=`${In}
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
`});function Lf(t,e,n){let r=n.width,a=n.height,i=n.depth||xn,s=i.bgStart,o=Math.round(i.playMin*255),l={internalFormat:t.RG8,format:t.RG,type:t.UNSIGNED_BYTE},c=ke(t,{width:r,height:a,depth:!0,attachments:[{},{},l]}),f=rn(t,{width:1,height:1,...l,data:new Uint8Array(2)}),u=De(t,Ye,_f,"sky"),h=De(t,vf,kf,"layer");t.useProgram(h.program),t.uniform1i(h.loc.u_albedo,0),t.uniform1i(h.loc.u_aux,1),t.uniform1i(h.loc.u_mat,2),t.uniform1i(h.loc.u_hasMat,0),t.uniform2f(h.loc.u_bufSize,r,a);let m=[],d=null,g=null,y=0,M=!1,z=new Set,x={count:1,world:0,sky:-1,far:-1,farPar:new Float32Array(2),camRange:new Float32Array(2),scroll:new Int32Array(qe*2),par:new Float32Array(qe*2),z:new Float32Array(qe).fill(-10),frac:new Float64Array(qe*2),anchor:new Int32Array(qe*2),kind:new Uint8Array(qe),px:new Float64Array(qe),py:new Float64Array(qe),lx:new Float64Array(qe),ly:new Float64Array(qe)},p=!1,b=new Float32Array(3),w=new Float32Array(6),T={layers:0,chunks:0,bytes:0,fullBytes:0,reused:0,created:0,uploads:0,rectUploads:0};function R(){for(let j of m)for(let P of j.chunks)P.tex&&t.deleteTexture(P.tex),P.aux&&t.deleteTexture(P.aux),P.mat&&t.deleteTexture(P.mat);m=[]}function _(j){let P=[{kind:0,z:i.Z.SURFACE,px:1,py:1,lx:0,ly:0}],Y=!1,k=null;for(let L of j){let O=L.parallax?L.parallax[0]:1,$=L.parallax?L.parallax[1]:1;O===1&&$===1||(L.z>=i.skyZ&&(Y=!0),L.z>s&&(!k||L.z>k.z)&&(k=L),P.push({kind:1,z:L.z,px:O,py:$,lx:L.x||0,ly:L.y||0}))}if(!Y&&!k&&P.push({kind:2,z:1,px:0,py:0,lx:0,ly:0}),P.sort((L,O)=>L.z-O.z),P.length>qe)for(p||(p=!0,console.warn(`[gbuffer] more than ${qe-2} parallax layers: the farthest share the world scroll class`));P.length>qe;){let L=P.length-1;for(;L>=0&&P[L].kind!==1;)L--;P.splice(L,1)}x.count=P.length,x.sky=-1,x.far=-1,x.z.fill(-10);for(let L=0;L<P.length;L++){let O=P[L];x.kind[L]=O.kind,x.px[L]=O.px,x.py[L]=O.py,x.lx[L]=O.lx,x.ly[L]=O.ly,x.par[L*2]=O.px,x.par[L*2+1]=O.py,O.kind===0?x.world=L:O.kind===2&&(x.sky=L),O.kind===1&&(x.z[L]=O.z,k&&O.z===k.z&&(x.far=L))}x.far>=0&&!Y&&(x.sky=x.far),x.farPar[0]=x.far>=0?x.px[x.far]:1,x.farPar[1]=x.far>=0?x.py[x.far]:1,x.camRange[0]=k&&x.farPar[0]>0?Math.max(0,Math.round((k.width-(r-2*On))/x.farPar[0])):0,x.camRange[1]=k&&x.farPar[1]>0?Math.max(0,Math.round((k.height-(a-2*On))/x.farPar[1])):0}function G(j,P,Y,k,L,O){for(let $=k;$<O;$++){let at=$*P;for(let Mt=Y;Mt<L;Mt++)if((j[at+Mt]&255)!==0)return 1}return 0}function I(j,P,Y,k,L,O){for(let $=k;$<O;$++){let at=$*P;for(let Mt=Y;Mt<L;Mt++){let St=j[at+Mt];if((St&65280)!==0){let Nt=St&255;if(Nt>=o&&Nt<=k1)return!0}}}return!1}function B(j,P){return(j.byteOffset&3)===0?new Uint32Array(j.buffer,j.byteOffset,P):null}function W(j,P,Y,k){let L=[],O=new Map;for(let $=0;$<Y;$++){let at=new Map,Mt=0;for(;Mt<P;){if(!(j[$*P+Mt]&1)){Mt++;continue}let St=Mt;for(;St<P&&j[$*P+St]&1&&St-Mt<k;)St++;let Nt=Mt*4096+St,It=O.get(Nt);if(It&&It[3]<k)It[3]++,at.set(Nt,It);else{let At=[Mt,$,St-Mt,1];L.push(At),at.set(Nt,At)}Mt=St}O=at}return L}function Z(j,P,Y){let k=j.src;if(!k)return;t.pixelStorei(t.UNPACK_ROW_LENGTH,j.w),t.pixelStorei(t.UNPACK_SKIP_PIXELS,P.cx),t.pixelStorei(t.UNPACK_SKIP_ROWS,P.cy);let L=Y?Y.get(P.cw*8192+P.ch):null;if(L&&L.length){let $=L.pop();P.tex=$[0],P.aux=$[1],t.bindTexture(t.TEXTURE_2D,P.tex),t.texSubImage2D(t.TEXTURE_2D,0,0,0,P.cw,P.ch,t.RGBA,t.UNSIGNED_BYTE,k.albedo),t.bindTexture(t.TEXTURE_2D,P.aux),t.texSubImage2D(t.TEXTURE_2D,0,0,0,P.cw,P.ch,t.RGBA,t.UNSIGNED_BYTE,k.aux),T.reused++}else P.tex=rn(t,{width:P.cw,height:P.ch,data:k.albedo}),P.aux=rn(t,{width:P.cw,height:P.ch,data:k.aux}),T.created++;let O=k.mat;O&&O.length>=j.w*j.h*2&&(t.pixelStorei(t.UNPACK_ALIGNMENT,1),P.mat?(t.bindTexture(t.TEXTURE_2D,P.mat),t.texSubImage2D(t.TEXTURE_2D,0,0,0,P.cw,P.ch,t.RG,t.UNSIGNED_BYTE,O)):P.mat=rn(t,{width:P.cw,height:P.ch,...l,data:O}),t.pixelStorei(t.UNPACK_ALIGNMENT,4),M=!0),t.pixelStorei(t.UNPACK_ROW_LENGTH,0),t.pixelStorei(t.UNPACK_SKIP_PIXELS,0),t.pixelStorei(t.UNPACK_SKIP_ROWS,0),T.uploads++}function J(j){if(!(!d||d.has(j.name)||!j.src)){for(let P of j.chunks)if(!P.tex)return;j.src=null}}function V(j,P){let Y=new Map;for(let O of m)for(let $ of O.chunks){if($.mat&&(t.deleteTexture($.mat),$.mat=null),!$.tex||!$.aux)continue;let at=$.cw*8192+$.ch,Mt=Y.get(at);Mt||Y.set(at,Mt=[]),Mt.push([$.tex,$.aux])}m=[],M=!1,d=P&&P.keep?new Set(P.keep):null;let k=Math.min(e.maxTextureSize,4096),L=Math.max(1,Math.floor(k/tn));T.reused=0,T.created=0,T.uploads=0,T.bytes=0,T.fullBytes=0,T.chunks=0;for(let O of j||[]){let $=O&&O.width|0,at=O&&O.height|0;if(!($>0&&at>0)||!O.albedo||!O.aux||O.albedo.length<$*at*4||O.aux.length<$*at*4){P&&P.restore&&O&&O.albedo==null&&O.aux==null||console.warn(`[gbuffer] skipping malformed layer "${O&&O.name}"`);continue}let Mt=Math.ceil($/tn),St=Math.ceil(at/tn),Nt=new Uint8Array(Mt*St),It=B(O.aux,$*at),At=0;for(let rt=0;rt<St;rt++)for(let dt=0;dt<Mt;dt++){let vt=It?G(It,$,dt*tn,rt*tn,Math.min($,dt*tn+tn),Math.min(at,rt*tn+tn)):1;Nt[rt*Mt+dt]=vt,vt&1&&At++}let tt=[];if(At>=v1*Mt*St){for(let rt=0;rt<at;rt+=k)for(let dt=0;dt<$;dt+=k)tt.push({tex:null,aux:null,cx:dt,cy:rt,cw:Math.min(k,$-dt),ch:Math.min(k,at-rt)});for(let rt=0;rt<Nt.length;rt++)Nt[rt]|=4}else for(let[rt,dt,vt,kt]of W(Nt,Mt,St,L)){let $t=rt*tn,xt=dt*tn;tt.push({tex:null,aux:null,cx:$t,cy:xt,cw:Math.min($,$t+vt*tn)-$t,ch:Math.min(at,xt+kt*tn)-xt});for(let Gt=dt;Gt<dt+kt;Gt++)for(let K=rt;K<rt+vt;K++)Nt[Gt*Mt+K]|=4}let zt={name:O.name,z:O.z,px:O.parallax?O.parallax[0]:1,py:O.parallax?O.parallax[1]:1,x:O.x||0,y:O.y||0,w:$,h:at,chunks:tt,src:O,cols:Mt,rows:St,cells:Nt};for(let rt of tt)T.bytes+=rt.cw*rt.ch*8,Z(zt,rt,Y);T.fullBytes+=$*at*8,T.chunks+=tt.length,m.push(zt)}for(let O of Y.values())for(let $ of O)t.deleteTexture($[0]),t.deleteTexture($[1]);for(let O of m)J(O);T.layers=m.length,m.sort((O,$)=>$.z-O.z),_(j||[]),t.bindTexture(t.TEXTURE_2D,null)}function q(j,P,Y,k,L){let O=null;for(let At=0;At<m.length;At++)if(m[At].name===j){O=m[At];break}if(!O)return!1;let $=O.src;if(!$)return z.has(j)||(z.add(j),console.warn(`[gbuffer] updateLayerRect("${j}"): the layer's CPU arrays were released (setLayers keep list)`)),!1;let at=Math.max(0,Math.floor(P)),Mt=Math.max(0,Math.floor(Y)),St=Math.min(O.w,Math.ceil(P+k)),Nt=Math.min(O.h,Math.ceil(Y+L));if(St<=at||Nt<=Mt)return!0;let It=B($.aux,O.w*O.h);for(let At=Math.floor(Mt/tn);At<=Math.floor((Nt-1)/tn);At++)for(let tt=Math.floor(at/tn);tt<=Math.floor((St-1)/tn);tt++){let zt=At*O.cols+tt,rt=O.cells[zt]&4,dt=tt*tn,vt=At*tn,kt=Math.min(O.w,dt+tn)-dt,$t=Math.min(O.h,vt+tn)-vt,xt=It?G(It,O.w,dt,vt,dt+kt,vt+$t):1;if(O.cells[zt]=xt|rt,!rt&&xt&1){let Gt={tex:null,aux:null,cx:dt,cy:vt,cw:kt,ch:$t};Z(O,Gt,null),O.chunks.push(Gt),O.cells[zt]|=4,T.chunks++,T.bytes+=kt*$t*8}}t.pixelStorei(t.UNPACK_ROW_LENGTH,O.w);for(let At=0;At<O.chunks.length;At++){let tt=O.chunks[At];if(!tt.tex||!tt.aux)continue;let zt=Math.max(at,tt.cx),rt=Math.max(Mt,tt.cy),dt=Math.min(St,tt.cx+tt.cw),vt=Math.min(Nt,tt.cy+tt.ch);if(dt<=zt||vt<=rt)continue;t.pixelStorei(t.UNPACK_SKIP_PIXELS,zt),t.pixelStorei(t.UNPACK_SKIP_ROWS,rt),t.bindTexture(t.TEXTURE_2D,tt.tex),t.texSubImage2D(t.TEXTURE_2D,0,zt-tt.cx,rt-tt.cy,dt-zt,vt-rt,t.RGBA,t.UNSIGNED_BYTE,$.albedo),t.bindTexture(t.TEXTURE_2D,tt.aux),t.texSubImage2D(t.TEXTURE_2D,0,zt-tt.cx,rt-tt.cy,dt-zt,vt-rt,t.RGBA,t.UNSIGNED_BYTE,$.aux);let kt=$.mat;kt&&kt.length>=O.w*O.h*2&&(t.pixelStorei(t.UNPACK_ALIGNMENT,1),tt.mat?(t.bindTexture(t.TEXTURE_2D,tt.mat),t.texSubImage2D(t.TEXTURE_2D,0,zt-tt.cx,rt-tt.cy,dt-zt,vt-rt,t.RG,t.UNSIGNED_BYTE,kt)):(t.pixelStorei(t.UNPACK_SKIP_PIXELS,tt.cx),t.pixelStorei(t.UNPACK_SKIP_ROWS,tt.cy),tt.mat=rn(t,{width:tt.cw,height:tt.ch,...l,data:kt}),M=!0),t.pixelStorei(t.UNPACK_ALIGNMENT,4))}return t.pixelStorei(t.UNPACK_ROW_LENGTH,0),t.pixelStorei(t.UNPACK_SKIP_PIXELS,0),t.pixelStorei(t.UNPACK_SKIP_ROWS,0),t.bindTexture(t.TEXTURE_2D,null),T.rectUploads++,!0}function H(j,P=0){for(let Y=0;Y<m.length;Y++){let k=m[Y],L=k.x-Math.floor(j[0]*k.px)+On,O=k.y-Math.floor(j[1]*k.py)+On,$=Math.max(0,Math.floor((-P-L)/tn)),at=Math.min(k.cols-1,Math.floor((r+P-1-L)/tn)),Mt=Math.max(0,Math.floor((-P-O)/tn)),St=Math.min(k.rows-1,Math.floor((a+P-1-O)/tn));for(let Nt=Mt;Nt<=St;Nt++)for(let It=$;It<=at;It++){let At=Nt*k.cols+It,tt=k.cells[At];if(tt&1){if(!(tt&8)){let zt=k.src,rt=zt?B(zt.aux,k.w*k.h):null,dt=rt?I(rt,k.w,It*tn,Nt*tn,Math.min(k.w,It*tn+tn),Math.min(k.h,Nt*tn+tn)):!0;tt=k.cells[At]=tt|8|(dt?2:0)}if(tt&2)return!0}}}return!1}function v(j){let P=2166136261;for(let Y=0;Y<m.length;Y++){let k=m[Y];P=Math.imul(P^Math.floor(j[0]*k.px),16777619),P=Math.imul(P^Math.floor(j[1]*k.py),16777619)}return P&1073741823}function A(j){let P=j[0],Y=j[1];for(let k=0;k<x.count;k++){if(x.kind[k]===2){x.frac[k*2]=0,x.frac[k*2+1]=0,x.anchor[k*2]=0,x.anchor[k*2+1]=0,x.scroll[k*2]=-On,x.scroll[k*2+1]=-On;continue}let O=P*x.px[k],$=Y*x.py[k],at=Math.floor(O),Mt=Math.floor($);x.frac[k*2]=Math.round((O-at)*4096)/4096,x.frac[k*2+1]=Math.round(($-Mt)*4096)/4096,x.scroll[k*2]=at-x.lx[k]-On,x.scroll[k*2+1]=Mt-x.ly[k]-On,x.anchor[k*2]=zf(x.scroll[k*2]),x.anchor[k*2+1]=zf(x.scroll[k*2+1])}}function E(j,P,Y,k,L){if(!m.length)return 0;let O=0;t.useProgram(h.program),t.uniform2f(h.loc.u_bufSize,Y,k);for(let $=0;$<m.length;$++){let at=m[$],Mt=at.x-Math.floor(j*at.px)+On+L,St=at.y-Math.floor(P*at.py)+On+L;for(let Nt=0;Nt<at.chunks.length;Nt++){let It=at.chunks[Nt];if(!It.tex)continue;let At=Mt+It.cx,tt=St+It.cy;At>=Y||tt>=k||At+It.cw<=0||tt+It.ch<=0||(t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,It.tex),t.activeTexture(t.TEXTURE1),t.bindTexture(t.TEXTURE_2D,It.aux),t.activeTexture(t.TEXTURE2),t.bindTexture(t.TEXTURE_2D,It.mat||f),t.uniform1i(h.loc.u_hasMat,It.mat?1:0),t.uniform4f(h.loc.u_rect,At,tt,At+It.cw,tt+It.ch),t.uniform2i(h.loc.u_off,At,tt),t.drawArrays(t.TRIANGLE_STRIP,0,4),O++)}}return O}function F(j,P){let Y=j.camF[0],k=j.camF[1],L=0;A(j.camF),c.bind(),t.disable(t.BLEND),t.enable(t.DEPTH_TEST),t.depthFunc(t.LEQUAL),t.depthMask(!0),t.clearBufferfv(t.COLOR,0,Tf),t.clearBufferfv(t.COLOR,1,Sf),t.clearBufferfv(t.COLOR,2,_1),t.clearBufferfv(t.DEPTH,0,Ef),t.useProgram(u.program),t.uniform2f(u.loc.u_view,r-2*On,a-2*On),t.uniform3fv(u.loc.u_top,j.skyTop),t.uniform3fv(u.loc.u_bottom,j.skyBottom),t.uniform3fv(u.loc.u_glowColor,j.skyGlowColor),b[0]=j.skyGlow[0]*(r-2*On),b[1]=j.skyGlow[1]*(a-2*On),b[2]=j.skyGlow[2]*(a-2*On),t.uniform3fv(u.loc.u_glow,b);let O=x.sky>=0?x.sky:x.world;t.uniform2i(u.loc.u_scroll,x.scroll[O*2],x.scroll[O*2+1]);let $=x.kind[O]===2;return w[0]=$?1:x.px[O],w[1]=$?1:x.py[O],w[2]=$?0:x.camRange[0],w[3]=$?0:x.camRange[1],w[4]=j.skyGlowPar||0,w[5]=j.skyGlowParY||0,t.uniform2fv(u.loc.u_par,w,0,2),t.uniform2fv(u.loc.u_camRange,w,2,2),t.uniform2fv(u.loc.u_glowPar,w,4,2),t.bindVertexArray(null),t.drawArrays(t.TRIANGLES,0,3),L++,L+=E(Y,k,r,a,0),P&&P.flush(Math.floor(Y)-On,Math.floor(k)-On,r,a)>0&&L++,t.disable(t.DEPTH_TEST),t.depthMask(!1),L}function X(j,P,Y){(!g||y!==Y)&&(g&&g.dispose(),g=ke(t,{width:r+2*Y,height:a+2*Y,depth:!0,attachments:[{},{}]}),y=Y);let k=j.camF[0],L=j.camF[1],O=r+2*Y,$=a+2*Y;g.bind(),t.disable(t.BLEND),t.enable(t.DEPTH_TEST),t.depthFunc(t.LEQUAL),t.depthMask(!0),t.clearBufferfv(t.COLOR,0,Tf),t.clearBufferfv(t.COLOR,1,Sf),t.clearBufferfv(t.DEPTH,0,Ef),t.bindVertexArray(null);let at=E(k,L,O,$,Y);return P&&P.redraw(Math.floor(k)-On-Y,Math.floor(L)-On-Y,O,$)>0&&at++,t.disable(t.DEPTH_TEST),t.depthMask(!1),at}return{target:c,get albedo(){return c.tex[0]},get aux(){return c.tex[1]},get mat(){return c.tex[2]},get hasMat(){return M},get wideTarget(){return g},classes:x,setLayers:V,get pending(){return 0},updateLayerRect:q,emissiveInView:H,scrollHash:v,render:F,renderWide:X,freeWide(){g&&(g.dispose(),g=null,y=0)},stats:T,layerNames:()=>m.map(j=>j.name),scrollClasses(){let j=[];for(let P of m){let Y=P.px===1&&P.py===1,k=x.world;if(!Y){for(let L=0;L<x.count;L++)if(x.kind[L]===1&&x.z[L]===P.z&&x.px[L]===P.px&&x.py[L]===P.py){k=L;break}}j.push({name:P.name,z:P.z,px:P.px,py:P.py,x:P.x,y:P.y,w:P.w,h:P.h,cls:k,kind:Y?"world":"layer"})}return x.sky>=0&&j.push({name:"sky",z:1,px:x.kind[x.sky]===2?0:x.px[x.sky],py:x.kind[x.sky]===2?0:x.py[x.sky],x:0,y:0,w:0,h:0,cls:x.sky,kind:"sky"}),j},describe:()=>m.map(j=>({name:j.name,w:j.w,h:j.h,kept:!!j.src,chunks:j.chunks.map(P=>[P.cx,P.cy,P.cw,P.ch,P.tex?1:0])})),dispose(){R(),g&&g.dispose(),c.dispose(),t.deleteTexture(f),t.deleteProgram(u.program),t.deleteProgram(h.program)}}}var qe,tn,On,Tf,Sf,Ef,_1,zf,v1,k1,Ya=Je(()=>{Vn();Af();fn();qe=8,tn=128,On=1,Tf=new Float32Array([0,0,0,0]),Sf=new Float32Array([0,0,128/255,128/255]),Ef=new Float32Array([1]),_1=new Float32Array([0,0,0,0]),zf=t=>(t%4+4)%4,v1=.8,k1=254});var Ff,Rf,If,Of=Je(()=>{Cr();Ff=`${In}
${Pr}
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
`,Rf=`#version 300 es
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
`,If=`${In}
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
`});function zs(t,e,n){let r=n.width,a=n.height,i=ke(t,{width:r,height:a,attachments:[{...Dr(t,e),filter:t.NEAREST}]}),s=De(t,Ye,Ff,"extract");t.useProgram(s.program),t.uniform1i(s.loc.u_albedo,0),t.uniform1i(s.loc.u_aux,1);let o=De(t,Rf,If,"extract.light");t.useProgram(o.program),t.uniform2f(o.loc.u_bufSize,r,a);let l=new Float32Array(Es*ui),c=[t.COLOR_ATTACHMENT0],f=0,u=t.createVertexArray(),h=t.createBuffer();return t.bindVertexArray(u),t.bindBuffer(t.ARRAY_BUFFER,h),t.bufferData(t.ARRAY_BUFFER,l.byteLength,t.STREAM_DRAW),t.enableVertexAttribArray(0),t.vertexAttribPointer(0,4,t.FLOAT,!1,ui*4,0),t.vertexAttribDivisor(0,1),t.enableVertexAttribArray(1),t.vertexAttribPointer(1,3,t.FLOAT,!1,ui*4,16),t.vertexAttribDivisor(1,1),t.bindVertexArray(null),t.bindBuffer(t.ARRAY_BUFFER,null),{target:i,get texture(){return i.tex[0]},render(m,d,g,y,M,z=0){if(f=0,i.bind(),t.disable(t.BLEND),t.useProgram(s.program),t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,m),t.activeTexture(t.TEXTURE1),t.bindTexture(t.TEXTURE_2D,d),t.uniform2fv(s.loc.u_gain,g.gain),t.bindVertexArray(null),t.drawArrays(t.TRIANGLES,0,3),M<=0)return 1;let x=0;for(let p=0;p<M&&x<Es;p++){let b=y[p];if(!(b.intensity>0)||!(b.radius>0))continue;let w=b.gi;if(w!==void 0&&!(w>0))continue;let T=!!b.soft,R=T?Math.min(32,Math.max(4,b.radius*.3)):Math.min(4,Math.max(1.5,b.radius*.04)),_=b.x+z,G=b.y+z,I=b.intensity*g.lightGain*b.radius/R*(w===void 0?1:w),B=Math.min(r-1-R,Math.max(R+1,_)),W=Math.min(a-1-R,Math.max(R+1,G));if(B!==_||W!==G){let J=1-Math.sqrt((B-_)*(B-_)+(W-G)*(W-G))/b.radius;if(J<=0)continue;I*=J*J,_=B,G=W}let Z=x*ui;l[Z]=_,l[Z+1]=G,l[Z+2]=R,l[Z+3]=T?1:0,l[Z+4]=b.color[0]*I,l[Z+5]=b.color[1]*I,l[Z+6]=b.color[2]*I,x++}return f=x,x===0?1:(t.enable(t.BLEND),t.blendFunc(t.ONE,t.ONE),t.colorMask(!0,!0,!0,!1),t.useProgram(o.program),t.bindVertexArray(u),t.bindBuffer(t.ARRAY_BUFFER,h),t.bufferSubData(t.ARRAY_BUFFER,0,l,0,x*ui),t.drawArraysInstanced(t.TRIANGLE_STRIP,0,4,x),t.bindVertexArray(null),t.colorMask(!0,!0,!0,!0),t.disable(t.BLEND),2)},get lightsDrawn(){return f},copyFrom(m,d){t.bindFramebuffer(t.READ_FRAMEBUFFER,m.fbo),t.readBuffer(t.COLOR_ATTACHMENT0),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,i.fbo),t.drawBuffers(c),t.blitFramebuffer(d,d,d+r,d+a,0,0,r,a,t.COLOR_BUFFER_BIT,t.NEAREST),t.bindFramebuffer(t.READ_FRAMEBUFFER,null),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,null)},dispose(){i.dispose(),t.deleteProgram(s.program),t.deleteProgram(o.program),t.deleteVertexArray(u),t.deleteBuffer(h)}}}var Es,ui,Nf=Je(()=>{Vn();Of();Es=256,ui=7});var gr,Ia,Df,Ql=Je(()=>{Cr();ua();gr=16,Ia=8,Df=`${In}
#define MAX_POINTS ${gr}
#define MAX_AREAS ${Ia}
#define PT_TAPS 72
${Pr}
${ps}
${La}
${xs}
float parallaxOf(float z) { return PARALLAX_OF(z); }
${da}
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
      mrow.x *= ${nf.toFixed(7)};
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
`});function Cf(t,e,n){let r=n.width,a=n.height,i={...Dr(t,e),filter:t.NEAREST},s=ke(t,{width:r,height:a,attachments:[i]}),o=ke(t,{width:r,height:a,attachments:[i]}),l=De(t,Ye,Df,"composite"),c=l.loc;t.useProgram(l.program),t.uniform1i(c.u_albedo,0),t.uniform1i(c.u_aux,1),t.uniform1i(c.u_sunTex,2),t.uniform1i(c.u_giTex,3),t.uniform1i(c.u_shaftsTex,4),t.uniform1i(c.u_giDir,5),t.uniform1i(c.u_scene,6),t.uniform1i(c.u_darkMap,7),t.uniform1i(c.u_mat,8),t.uniform1i(c.u_matTab,9);let f=new Uint8Array(256),u=new Float32Array(4),h=new Float32Array(4),m=rn(t,{width:32,height:2,data:Xl(f)}),d=jl(),g=()=>{let N=jl();N!==d&&(d=N,t.bindTexture(t.TEXTURE_2D,m),t.texSubImage2D(t.TEXTURE_2D,0,0,0,32,2,t.RGBA,t.UNSIGNED_BYTE,Xl(f)))};t.uniform2f(c.u_invBuf,1/r,1/a);let y=new Float32Array(4),M=new Float32Array(4),z=new Float32Array(4),x=new Float32Array(gr*4),p=new Float32Array(gr*4),b=new Float32Array(gr*4),w=new Float32Array(gr),T=new Float32Array(Br),R=new Float32Array(Br),_=new Float32Array(Br*4),G=new Float32Array(Br*4),I=new Float32Array(Br*4),B=new Float32Array(hi),W=new Float32Array(hi),Z=new Float32Array(hi),J=new Int32Array(hi).fill(-1e9),V=0,q=NaN,H=null,v=!0;function A(N,U,ut,Dt){let Et=-1,_t=0,Ft=-1,Rt=576;for(let qt=0;qt<hi;qt++){if(V-J[qt]>30){Et<0&&(Et=qt);continue}let Qt=B[qt]-N,te=W[qt]-U,se=Qt*Qt+te*te;if(se<4)return J[qt]!==V&&(Z[qt]=Math.min(1,Z[qt]+ut),J[qt]=V,B[qt]=N,W[qt]=U),Z[qt];J[qt]!==V&&se<Rt&&(Rt=se,Ft=qt),J[qt]<J[_t]&&(_t=qt)}if(Dt)return-1;if(Ft>=0)return Z[Ft]=Math.min(1,Z[Ft]+ut),J[Ft]=V,B[Ft]=N,W[Ft]=U,Z[Ft];if(Et<0&&J[_t]===V)return 1;let Bt=Et>=0?Et:_t;return B[Bt]=N,W[Bt]=U,Z[Bt]=v||ut>=1?1:Math.min(1,ut),J[Bt]=V,Z[Bt]}let E={candidates:0,used:0,budget:t0,slots:gr,dropped:0,droppedIdx:new Int16Array(Br),overCap:0},F=new Int16Array(Br),X=new Float32Array(Br),j=new Set,P=new Float32Array(Br),Y=0,k=N=>N.name||`${F1[N.kind]||"plain"} at view ${Math.round(N.x-1)},${Math.round(N.y-1)}`;function L(N,U,ut,Dt){if(j.size>96)return;let Et=[],_t=0;for(let Ft=0;Ft<2;Ft++)for(let Rt=0;Rt<U;Rt++){let Bt=N[E.droppedIdx[Rt]];if(!Bt.name!=(Ft===1))continue;let qt=k(Bt);j.has(qt)||(j.add(qt),_t++,Et.length<4&&Et.push(`"${qt}" ${Math.round(P[Rt]*100)} %`))}_t!==0&&console.warn(`[renderer] light budget: ${ut} analytic lights reach the view and ${Dt} are shown in full (env.lights.budget; important lights first, then nearest the view centre). Faded out: ${Et.join(", ")}${_t>Et.length?`, +${_t-Et.length} more`:""}. Mark the light that must stay { important: true }, merge small lights (a string of lamps = a few lights), drop fills, or raise env.lights.budget (max ${gr}). stats.lightBudget lists them.`)}let O=new Float32Array(3),$=new Float32Array(4),at=new Int32Array(qe*2),Mt=new Float32Array(qe).fill(-10),St=new Float32Array(qe*2).fill(1),Nt=new Float32Array(2),It=new Float32Array([1,1]),At={internalFormat:t.R8,format:t.RED,type:t.UNSIGNED_BYTE,filter:t.LINEAR},tt=rn(t,{width:1,height:1,data:new Uint8Array([255]),...At}),zt=null,rt=0,dt=0,vt=-1,kt=new Float32Array(4),$t=new Float32Array(4),xt={tex:tt,u:kt,rect:$t};function Gt(N){let U=N.darkMap;return!U||!U.on||!U.data||!(U.cols>0&&U.rows>0)||U.data.length<U.cols*U.rows?!1:(U.version===vt&&zt||(t.activeTexture(t.TEXTURE7),t.pixelStorei(t.UNPACK_ALIGNMENT,1),!zt||U.cols!==rt||U.rows!==dt?(zt&&t.deleteTexture(zt),zt=rn(t,{width:U.cols,height:U.rows,data:U.data,...At}),rt=U.cols,dt=U.rows):(t.bindTexture(t.TEXTURE_2D,zt),t.texSubImage2D(t.TEXTURE_2D,0,0,0,rt,dt,t.RED,t.UNSIGNED_BYTE,U.data)),t.pixelStorei(t.UNPACK_ALIGNMENT,4),vt=U.version),!0)}let K=new Float32Array(4),lt=new Float32Array(4),ht=new Float32Array(4),ct=new Float32Array(4),ot=new Float32Array(4),ft=new Float32Array(12),mt=ft,wt=ft.subarray(0,4),jt=ft.subarray(4,8),nt=ft.subarray(8,12);function Pt(N){let U=N.ctx,ut=U&&U.lights,Dt=N.pt;if(!ut||!U.scene||Dt[0]<=0)return 0;let Et=Dt[1],_t=Dt[2],Ft=N.ptBreath[0],Rt=N.ptBreath[1],Bt=N.camI[0],qt=N.camI[1],Qt=N.pool,te=N.ptTint,se=Dt[3]>=1?Math.min(gr,Dt[3]):t0,ne=N.time[0],Vt=ne>q?(ne-q)*60:ne===q?0:1e6,we=N.ptArrive>=0?N.ptArrive:S1,be=we>0?Vt/we:1;U.env!==H&&(H=U.env,v=!0,J.fill(-1e9)),V++,q=ne;for(let Re=0;Re<ut.length;Re++){let Wt=ut[Re];Wt.kind===1&&Wt.intensity>0&&Wt.radius>0&&A(Wt.x+Bt,Wt.y+qt,be,!0)}U.pointRampFrame=U.frame;let ve=0,Ee=0;for(let Re=0;Re<ut.length;Re++){let Wt=ut[Re];if(!(Wt.intensity>0)||!(Wt.radius>0)||Wt.kind!==1&&Wt.kind!==2&&Wt.kind!==3&&!(Qt[0]>0&&Wt.intensity>=Qt[2]&&Wt.radius>=24))continue;let Fe=Wt.intensity,et=Wt.radius,Ot=1;if(Wt.kind===1){let ce=A(Wt.x+Bt,Wt.y+qt,be,!1),mn=ce*ce*(3-2*ce);Wt.ramp=mn,Fe*=mn,Ft>0&&(Fe*=1+Ft*Math.sin(Rt+(Wt.x+Bt)*.731+(Wt.y+qt)*.377))}if(Wt.kind===2){let ce=N.spark;if(Fe=ce[0]*Math.min(1.6,Math.max(Wt.intensity,ce[2]*Math.min(1,Wt.intensity*10))),!(Fe>.004))continue;et=Wt.radius*ce[1],Ot=-1}else if(Wt.kind===3){if(Fe=Wt.intensity*N.glowL[0],et=Wt.radius*N.glowL[1],Ot=.001,!(Fe>.004))continue}else if(Wt.kind!==1&&(Fe=Qt[0]*Math.min(1.5,Wt.intensity),et=Wt.radius*Qt[1],Ot=0,!(Fe>.004)))continue;let Ht=et*_t;if(Wt.x<-Ht||Wt.y<-Ht||Wt.x>r+Ht||Wt.y>a+Ht)continue;if(ve>=Br){Ee++;continue}let Zt=Wt.x-r*.5,Jt=Wt.y-a*.5;T[ve]=Math.sqrt(Zt*Zt+Jt*Jt)-et+(Wt.kind===2?-4096:Wt.kind===1?0:Wt.kind===3?2048:4096)+(Wt.important?R1:0),F[ve]=Re;let he=Math.min(Wt.x+Ht,r+Ht-Wt.x),ue=Math.min(Wt.y+Ht,a+Ht-Wt.y);X[ve]=Math.min(1,Math.min(he,ue)/Math.max(T1,Ht*.5)),R[ve]=X[ve]*(Wt.kind===1?Math.min(1,Wt.intensity*2):1);let ye=ve*4,Yt=N.ptColor[3]>.5&&(Wt.kind===1||Wt.kind===2||Wt.kind!==3&&!(Qt[3]>.5))?N.ptColor:Wt.color;_[ye]=Wt.x,_[ye+1]=Wt.y,_[ye+2]=Math.max(1,et*Et),_[ye+3]=Ht;let $e=Wt.aspect;I[ye]=$e>0?$e:1,I[ye+1]=Wt.soft?1:0,I[ye+2]=0,I[ye+3]=0,G[ye]=Yt[0]*Fe*te[0],G[ye+1]=Yt[1]*Fe*te[1],G[ye+2]=Yt[2]*Fe*te[2],G[ye+3]=Ot,ve++}let Ge=ve>se,Ae=0,me=0;for(let Re=0;Re<ve;Re++){let Wt=1,Fe=T[Re];if(Ge){let Zt=0;for(let Jt=0;Jt<ve;Jt++){if(Jt===Re)continue;let he=(Fe-T[Jt])*(1/A1)+.5;he>0&&(Zt+=R[Jt]*(he<1?he:1))}if(Wt=se-Zt,Wt<Pf&&X[Re]>=1&&(P[me]=Math.max(0,Wt),E.droppedIdx[me++]=F[Re]),!(Wt>.004))continue;Wt>1&&(Wt=1)}let et=Ae<gr?Ae:gr-1;if(Ae>=gr&&Fe>=w[et]){Ge&&Wt<Pf||(P[me]=0,E.droppedIdx[me++]=F[Re]);continue}for(;et>0&&w[et-1]>Fe;){w[et]=w[et-1];for(let Zt=0;Zt<4;Zt++)x[et*4+Zt]=x[(et-1)*4+Zt],p[et*4+Zt]=p[(et-1)*4+Zt],b[et*4+Zt]=b[(et-1)*4+Zt];et--}w[et]=Fe;let Ot=et*4,Ht=Re*4;x[Ot]=_[Ht],x[Ot+1]=_[Ht+1],x[Ot+2]=_[Ht+2],x[Ot+3]=_[Ht+3],p[Ot]=G[Ht]*Wt,p[Ot+1]=G[Ht+1]*Wt,p[Ot+2]=G[Ht+2]*Wt,p[Ot+3]=G[Ht+3],b[Ot]=I[Ht],b[Ot+1]=I[Ht+1],b[Ot+2]=I[Ht+2],b[Ot+3]=I[Ht+3],Ae<gr&&Ae++}v=!1,E.candidates=ve,E.used=Ae,E.dropped=me,E.overCap=Ee;let Ce=0;for(let Re=0;Re<me;Re++){let Wt=ut[E.droppedIdx[Re]];Ce=Math.imul(Ce^E.droppedIdx[Re]+1,16777619),Ce=Math.imul(Ce^Math.round(Wt.x),16777619),Ce=Math.imul(Ce^Math.round(Wt.y),16777619)}return me>0&&Ce!==Y&&L(ut,me,ve,se),Y=Ce,Ee>0&&!j.has("#over")&&(j.add("#over"),console.warn(`[renderer] light budget: more than ${Br} analytic lights reach the view; ${Ee} were ignored this frame. Merge small lights (a string of lamps = a few lights, not one each).`)),Ae}return{target:s,scratch:o,pointStats:E,get texture(){return s.tex[0]},get dark(){return xt.tex=kt[3]>.5&&zt?zt:tt,xt},get materials(){return t.activeTexture(t.TEXTURE9),g(),t.activeTexture(t.TEXTURE0),m},render(N,U,ut=0,Dt=s){Dt.bind(),t.disable(t.BLEND),t.useProgram(l.program);let Et=Pt(U);t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,N.gAlbedo),t.activeTexture(t.TEXTURE1),t.bindTexture(t.TEXTURE_2D,N.gAux),t.activeTexture(t.TEXTURE2),t.bindTexture(t.TEXTURE_2D,N.sun),t.activeTexture(t.TEXTURE3),t.bindTexture(t.TEXTURE_2D,N.gi),t.activeTexture(t.TEXTURE4),t.bindTexture(t.TEXTURE_2D,N.shafts),t.activeTexture(t.TEXTURE5),t.bindTexture(t.TEXTURE_2D,N.giDir||N.gi),t.activeTexture(t.TEXTURE6),t.bindTexture(t.TEXTURE_2D,Et>0?U.ctx.scene:N.gAlbedo);let _t=U.darkU[3]>.5&&Gt(U);t.activeTexture(t.TEXTURE7),t.bindTexture(t.TEXTURE_2D,_t&&zt?zt:tt);let Ft=N.gMat;t.activeTexture(t.TEXTURE8),t.bindTexture(t.TEXTURE_2D,Ft||tt),t.activeTexture(t.TEXTURE9),g(),t.bindTexture(t.TEXTURE_2D,m);let Rt=U.matK;u[0]=Ft&&N.matOn?1:0,u[1]=Rt?Rt[1]:.6,u[2]=Rt?Rt[2]:.3,u[3]=Rt?Rt[3]:0,t.uniform4fv(c.u_matK,u);{let Vt=U.grade,we=U.tint,be=Math.max(.001,Vt[0]);h[0]=1/Math.max(.001,Vt[1]),h[1]=1/(be*Math.max(.001,we[0])),h[2]=1/(be*Math.max(.001,we[1])),h[3]=1/(be*Math.max(.001,we[2])),t.uniform4fv(c.u_unlit,h)}if(_t){let Vt=U.darkMap,we=Vt.tile>0?Vt.tile:8;kt[0]=U.darkU[0],kt[1]=U.darkU[1],kt[2]=U.darkU[2],kt[3]=1,$t[0]=Vt.x,$t[1]=Vt.y,$t[2]=1/(Vt.cols*we),$t[3]=1/(Vt.rows*we),t.uniform4fv(c.u_darkRect,$t),t.uniform3fv(c.u_giSky,U.giSkyL)}else kt[0]=0,kt[1]=0,kt[2]=1,kt[3]=0;t.uniform4fv(c.u_dark,kt),t.uniform4fv(c.u_ptDith,U.ptDith),t.uniform4fv(c.u_ptW,U.ptW),t.uniform4fv(c.u_poolQ,U.poolQ),t.uniform4fv(c.u_toe2,U.toe2),t.uniform4fv(c.u_ambL,U.ambL),t.uniform4fv(c.u_warm,U.warm);let Bt=U.skyLv;if(Bt[0]>.5){let Vt=r-2,we=a-2,be=(Bt[2]>0?Bt[2]:U.skyGlow[2])*we;K[0]=U.skyTop[0],K[1]=U.skyTop[1],K[2]=U.skyTop[2],K[3]=Bt[0],lt[0]=U.skyBottom[0],lt[1]=U.skyBottom[1],lt[2]=U.skyBottom[2],lt[3]=Bt[1],ht[0]=U.skyGlowColor[0],ht[1]=U.skyGlowColor[1],ht[2]=U.skyGlowColor[2],ht[3]=Bt[3],ct[0]=U.skyGlow[0]*Vt,ct[1]=U.skyGlow[1]*we,ct[2]=1/Math.max(1,U.skyGlow[2]*we),ct[3]=1/Math.max(1,be),ot[0]=U.skyGlowPar||0,ot[1]=U.skyGlowParY||0,ot[2]=we,ot[3]=0,t.uniform4fv(c.u_skyB,lt),t.uniform4fv(c.u_skyG,ht),t.uniform4fv(c.u_skyP,ct),t.uniform4fv(c.u_skyQ,ot),Bt[3]>.5&&t.uniform3fv(c.u_skyRamp,U.skyRamp)}else K[3]=0;t.uniform4fv(c.u_skyA,K),t.uniform2f(c.u_camera,U.camI[0],U.camI[1]);let qt=U.cls;qt?(t.uniform1fv(c.u_clsZ,qt.z),t.uniform1i(c.u_clsWorld,qt.world),t.uniform1i(c.u_clsSky,qt.sky),t.uniform1i(c.u_clsCount,qt.count),t.uniform2iv(c.u_clsScroll,qt.scroll),t.uniform2fv(c.u_clsPar,qt.par),t.uniform2fv(c.u_camRange,qt.camRange),t.uniform2fv(c.u_farPar,qt.farPar)):(t.uniform1fv(c.u_clsZ,Mt),t.uniform1i(c.u_clsWorld,0),t.uniform1i(c.u_clsSky,-1),t.uniform1i(c.u_clsCount,1),at[0]=U.camI[0]-1,at[1]=U.camI[1]-1,t.uniform2iv(c.u_clsScroll,at),t.uniform2fv(c.u_clsPar,St),t.uniform2fv(c.u_camRange,Nt),t.uniform2fv(c.u_farPar,It));let Qt=!!N.frozen&&!!qt&&U.frz[2]>.5;$[0]=Qt?U.frz[0]:0,$[1]=Qt?U.frz[1]:0,$[2]=Qt?1:0,$[3]=0,t.uniform4fv(c.u_frz,$),Qt&&t.uniform4fv(c.u_frzBand,U.frzBand),t.uniform1i(c.u_frzCls,Qt&&U.frzOverlay&&qt.far>=0?qt.far:-1),t.uniform4fv(c.u_giFar,U.giFar),t.uniform3fv(c.u_ambNear,_t?U.ambNear0:U.ambNear),t.uniform3fv(c.u_ambFar,_t?U.ambFar0:U.ambFar),t.uniform3fv(c.u_sunColor,_t?U.sunColor0:U.sunColor),t.uniform3fv(c.u_ambNearF,U.farAmbNear),t.uniform3fv(c.u_ambFarF,U.farAmbFar),t.uniform3fv(c.u_sunColorF,U.farSun),t.uniform4fv(c.u_sun,U.sun),y[0]=U.gi[0],y[1]=U.gi[1],y[2]=U.gi[2],y[3]=N.giDir?U.gi[3]:0,t.uniform4fv(c.u_gi,y),t.uniform4fv(c.u_light,U.light),t.uniform3fv(c.u_fogNear,U.fogNear),t.uniform3fv(c.u_fogFar,U.fogFar),t.uniform4fv(c.u_fog,U.fog),M[0]=U.fog2[0]===U.fog2[0]?U.fog2[0]:U.camI[1]+(a-2),M[1]=U.fog2[1],M[2]=U.fog2[2],M[3]=U.fog2[3],t.uniform4fv(c.u_fog2,M),t.uniform3fv(c.u_shaft,U.shaft),t.uniform4fv(c.u_shaftCol,U.shaftCol),t.uniform4fv(c.u_shaftQ,U.shaftQ),t.uniform4fv(c.u_far,U.far),t.uniform4fv(c.u_far2,U.far2),t.uniform4fv(c.u_misc,U.misc);let te=Qt?U.frzBeam:U.ctx&&U.ctx.shaftBeam;te&&te[0]>.5?(mt[0]=te[1],mt[1]=te[2],mt[2]=te[3],mt[3]=te[4],mt[4]=te[5],mt[5]=te[6],mt[6]=te[7],mt[7]=te[8],mt[8]=te[9],mt[9]=te[10],mt[10]=te[11],mt[11]=te[12]):mt[0]=0,t.uniform4fv(c.u_beamA,wt),t.uniform4fv(c.u_beamB,jt),t.uniform4fv(c.u_beamC,nt);let se=U.frame;if(se[3]>0){let Vt=U.grade,we=U.tint,be=Math.max(.001,Vt[1]),ve=Math.max(.001,Vt[0]);for(let Ee=0;Ee<3;Ee++){let Ge=(z1(se[Ee])-.5)/be+.5;z[Ee]=E1(Math.min(1,Math.max(0,Ge)))/(ve*Math.max(.001,we[Ee]))}z[3]=se[3]}else z[3]=0;t.uniform4fv(c.u_frame,z),t.uniform1i(c.u_ptCount,Et),t.uniform4fv(c.u_actor,U.actor),t.uniform4fv(c.u_toe,U.toe);let ne=Math.min(Ia,U.areaCount|0);if(t.uniform1i(c.u_areaCount,ne),ne>0&&(t.uniform4fv(c.u_area,U.area),t.uniform4fv(c.u_areaCol,U.areaCol),t.uniform4fv(c.u_areaK,U.areaK),t.uniform3fv(c.u_areaLv,U.areaLv)),t.uniform4fv(c.u_rimCol,U.rimCol),U.rimCol[3]>.5){t.uniform4fv(c.u_rim,U.rim),t.uniform4fv(c.u_rimK,U.rimK),t.uniform4fv(c.u_rimP,U.rimP);let Vt=U.playExt;t.uniform4i(c.u_rimExt,Vt[0]-U.camI[0]+1,Vt[1]-U.camI[1]+1,Vt[2]-U.camI[0]+1,Vt[3]-U.camI[1]+1)}if(t.uniform4fv(c.u_fogL,U.fogL),t.uniform4fv(c.u_fogLK,U.fogLK),Et>0){t.uniform4fv(c.u_ptPos,x),t.uniform4fv(c.u_ptCol,p),t.uniform4fv(c.u_ptExt,b),t.uniform3fv(c.u_ptT,U.ptT);let Vt=U.ptV,we=U.pt[0];O[0]=Vt[0]*we,O[1]=Vt[1]*we,O[2]=Vt[2]*we,t.uniform3fv(c.u_ptV,O),t.uniform4fv(c.u_ptOpt,U.ptOpt),t.uniform4fv(c.u_ptQ,U.ptQ),t.uniform3fv(c.u_ptNear,U.ptNear),t.uniform2fv(c.u_ptN,U.ptN)}return t.uniform1f(c.u_giRange,N.giRange|0),t.uniform1i(c.u_mode,ut),t.bindVertexArray(null),t.drawArrays(t.TRIANGLES,0,3),t.activeTexture(t.TEXTURE8),t.bindTexture(t.TEXTURE_2D,null),t.activeTexture(t.TEXTURE7),t.bindTexture(t.TEXTURE_2D,null),t.activeTexture(t.TEXTURE6),t.bindTexture(t.TEXTURE_2D,null),t.activeTexture(t.TEXTURE0),Dt.tex[0]},dispose(){s.dispose(),o.dispose(),zt&&t.deleteTexture(zt),t.deleteTexture(tt),t.deleteTexture(m),t.deleteProgram(l.program)}}}var di,t0,A1,T1,Br,S1,hi,E1,z1,L1,F1,Pf,R1,e0=Je(()=>{Vn();Ql();Ya();ua();di=Object.freeze({normal:0,fog:1,light:2,haze:3}),t0=12,A1=96,T1=48,Br=64,S1=9,hi=48,E1=t=>t<=.04045?t/12.92:Math.pow((t+.055)/1.055,2.4),z1=t=>t<=0?0:t<=.0031308?t*12.92:1.055*Math.pow(t,1/2.4)-.055,L1=Object.freeze({plain:0,point:1,spark:2,glow:3}),F1=["plain","point","spark","glow"],Pf=.25,R1=-8192});var Uf,Ls,n0,r0,mi,Bf,jf,Xf,a0,qf,Gf,$f,Hf,Wf,Vf,Yf=Je(()=>{Cr();Uf=0,Ls=1,n0=2,r0=3,mi=4,Bf=5,jf=6,Xf=7,a0=9,qf=8,Gf=10,$f=11,Hf=12,Wf=`#version 300 es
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
`,Vf=`${In}
${Pr}
${ys}
${La}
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
`});var Zf,pi,jr,Kf,xi,o0=Je(()=>{Vn();fn();Yf();Zf=6,pi=26,jr=pi*4,Kf=(t,e)=>{let n=e<=0?0:e>=1?255:e*255+.5|0;return(t>>16&255|t&65280|(t&255)<<16|n<<24)>>>0},xi=class{constructor(e=2048){this._cap=e,this._buf=new ArrayBuffer(e*jr),this._f=new Float32Array(this._buf),this._u=new Uint32Array(this._buf),this.count=0,this.lastCount=0,this._gain=1,this._flags=0,this._air=!1,this._on=0,this._clear=0,this.skipAir=!1,this._vs=new Float32Array(13),this._ss=new Float32Array(5),this._hs=new Float32Array(5),this._cs=new Float32Array(10),this._ms=new Float32Array(12),this._readsScene=!1,this._sceneCopy=null,this._dummy=null,this._resetVeil(),this._gl=null,this._prog=null,this._vao=null,this._vbo=null,this._bufW=0,this._bufH=0}resetStyle(){return this._gain=1,this._flags=0,this._air=!1,this._on=0,this._clear=0,this._resetVeil(),this}_resetVeil(){let e=this._vs;e[0]=24,e[1]=24,e[2]=3,e[3]=.6,e[4]=.5,e[5]=1,e[6]=0,e[7]=.25,e[8]=Math.atan2(-1,-1),e[9]=0,e[10]=0,e[11]=0,e[12]=0;let n=this._ss;n[0]=.6,n[1]=1,n[2]=.6,n[3]=1,n[4]=0;let r=this._hs;r[0]=1,r[1]=32,r[2]=.3,r[3]=1,r[4]=0;let a=this._cs;a[0]=22,a[1]=22,a[2]=1,a[3]=.3,a[4]=.25,a[5]=1,a[6]=1,a[7]=1,a[8]=0,a[9]=0;let i=this._ms;i[0]=1,i[1]=1,i[2]=.35,i[3]=1,i[4]=0,i[5]=0,i[6]=0,i[7]=0,i[8]=0,i[9]=0,i[10]=0,i[11]=0}mirrorStyle(e){let n=this._ms;if(e.row!==void 0&&(n[0]=Math.max(1,Math.round(e.row))),e.jitter!==void 0&&(n[1]=Math.max(0,e.jitter)),e.gap!==void 0&&(n[2]=Math.max(0,Math.min(1,e.gap))),e.stretch!==void 0&&(n[3]=Math.max(.05,e.stretch)),e.src!==void 0){let r=e.src;r&&r.length>=2?(n[4]=Math.max(1,dn(Math.min(r[0],r[1]))),n[5]=Math.max(1,dn(Math.max(r[0],r[1])))):(n[4]=0,n[5]=0)}return e.seed!==void 0&&(n[6]=e.seed|0),e.axis!==void 0&&(n[7]=e.axis==="x"?1:0),e.dx!==void 0&&(n[8]=Math.round(e.dx)),e.fade!==void 0&&(n[9]=Math.max(0,Math.min(1,e.fade))),e.smear!==void 0&&(n[10]=Math.max(0,Math.round(e.smear))),e.depth!==void 0&&(n[11]=Math.max(0,e.depth)),this}mirror(e,n,r,a,i,s=16777215,o=1,l=0){if(!(r>0)||!(a>0)||!(o>0))return this;let c=this._ms,f=this._put(Hf,e,n,e+r,n+a,i,s,o,Math.floor(l),c[6]);if(f<0)return this;let u=this._f;return u[f+10]=c[0],u[f+11]=c[1],u[f+12]=c[2],u[f+13]=c[3],u[f+14]=c[4],u[f+15]=c[5],u[f+16]=c[7],u[f+17]=c[8],u[f+18]=c[9],u[f+19]=c[10],u[f+20]=c[11],this._readsScene=!0,this}shimmerStyle(e){let n=this._hs;return e.row!==void 0&&(n[0]=Math.max(1,Math.round(e.row))),e.cell!==void 0&&(n[1]=Math.max(0,e.cell)),e.edge!==void 0&&(n[2]=Math.max(0,e.edge)),e.parallax!==void 0&&(n[3]=e.parallax),e.seed!==void 0&&(n[4]=e.seed|0),this}causticStyle(e){let n=this._cs;return e.cell!==void 0&&(typeof e.cell=="number"?(n[0]=e.cell,n[1]=e.cell):(n[0]=e.cell[0],n[1]=e.cell[1])),e.width!==void 0&&(n[2]=Math.max(.5,e.width)),e.grain!==void 0&&(n[3]=e.grain),e.edge!==void 0&&(n[4]=e.edge),e.fade!==void 0&&(n[5]=e.fade[0],n[6]=e.fade[1]),e.parallax!==void 0&&(n[7]=e.parallax),e.seed!==void 0&&(n[8]=e.seed|0),this}shimmer(e,n,r,a,i=1,s=0){if(!(r>0)||!(a>0)||!(i>=.5)||this.skipAir)return this;let o=this._put(Gf,e,n,e+r,n+a,i,0,1,s,this._hs[4]);if(o<0)return this;let l=this._f,c=this._hs;return l[o+10]=c[0],l[o+11]=c[1],l[o+12]=c[2],l[o+13]=c[3],this._readsScene=!0,this}caustic(e,n,r,a,i,s=1,o=0){if(!(r>0)||!(a>0)||!(s>0))return this;let l=this._cs,c=this._put($f,e,n,e+r,n+a,l[2],i,s,o,l[8]);if(c<0)return this;let f=this._f;return f[c+10]=l[0],f[c+11]=l[1],f[c+12]=l[3],f[c+13]=l[4],f[c+14]=l[5],f[c+15]=l[6],f[c+16]=l[7],this}veilStyle(e){let n=this._vs;return e.cell!==void 0&&(typeof e.cell=="number"?(n[0]=e.cell,n[1]=e.cell):(n[0]=e.cell[0],n[1]=e.cell[1])),e.levels!==void 0&&(n[2]=Math.max(1,Math.min(15,Math.round(e.levels)))),e.grain!==void 0&&(n[3]=e.grain),e.edge!==void 0&&(n[4]=e.edge),e.parallax!==void 0&&(n[5]=e.parallax),e.shade!==void 0&&(n[6]=e.shade),e.dither!==void 0&&(n[7]=e.dither),e.light!==void 0&&(n[8]=Math.atan2(e.light[1],e.light[0])),e.wrap!==void 0&&(n[9]=Math.max(0,Math.round(e.wrap))),e.seed!==void 0&&(n[10]=e.seed|0),e.core!==void 0&&(n[11]=Math.max(0,Math.min(1,e.core))),e.turn!==void 0&&(n[12]=e.turn==="axis"?NaN:+e.turn||0),this}streakStyle(e){let n=this._ss;return e.gap!==void 0&&(n[0]=e.gap),e.jitter!==void 0&&(n[1]=e.jitter),e.taper!==void 0&&(n[2]=e.taper),e.row!==void 0&&(n[3]=Math.max(1,Math.round(e.row))),e.dir!==void 0&&(n[4]=e.dir==="right"?1:e.dir==="up"?2:e.dir==="left"?3:0),this}style(e){if(e.air!==void 0&&(this._air=!!e.air),e.on!==void 0){let r=e.on;this._on=r&&r.length>=2?Math.max(1,dn(Math.min(r[0],r[1])))*256+Math.max(1,dn(Math.max(r[0],r[1]))):0}e.absorb!==void 0&&(this._clear=1-Math.max(0,Math.min(1,e.absorb)));let n=this._flags;return e.blend!==void 0&&(n=n&-65281|(e.blend==="add"?256:e.blend==="mix"?512:0)),e.lit!==void 0&&(n=n&-65537|(e.lit?65536:0)),e.onMat!==void 0&&(n=n&-131073|(e.onMat?131072:0)),e.z!==void 0&&(n=n&16777215|(e.z>0?dn(e.z):0)<<24),e.gain!==void 0&&(this._gain=e.gain),this._flags=n>>>0,this}clear(){return this.count=0,this._readsScene=!1,this}_next(){if(this.count===this._cap){let e=this._cap*2,n=new ArrayBuffer(e*jr);new Uint32Array(n).set(this._u),this._buf=n,this._f=new Float32Array(n),this._u=new Uint32Array(n),this._cap=e}return this.count++*pi}_put(e,n,r,a,i,s,o,l,c=0,f=0){if(this._air&&this.skipAir)return-1;let u=this._next(),h=this._f,m=this._u;h[u]=n,h[u+1]=r,h[u+2]=a,h[u+3]=i,h[u+4]=s,h[u+5]=this._gain,h[u+6]=c,h[u+7]=f,m[u+8]=Kf(o,l),m[u+9]=(this._flags|e)>>>0;for(let d=10;d<pi;d++)h[u+d]=0;return h[u+22]=this._on,h[u+24]=this._clear,(this._flags&65280)===512&&(this._readsScene=!0),u}veil(e,n,r,a,i,s=1,o=0,l=0){return this._veil(jf,e,n,r,a,i,s,o,l)}veilRect(e,n,r,a,i,s=1,o=0,l=0){return this._veil(Xf,e+r/2,n+a/2,r/2,a/2,i,s,o,l)}plume(e,n,r,a,i,s,o,l=1,c=0,f=0,u=0,h=0){if(!(l>0)||!(i>0||s>0))return this;let m=this._veilRec(a0,e,n,r,a,o,l,u,h);if(m>=0){let d=this._f;d[m+18]=i,d[m+19]=s,d[m+20]=c,d[m+21]=f,d[m+25]!==d[m+25]&&(d[m+25]=Math.atan2(r-e,a-n))}return this}_veilRec(e,n,r,a,i,s,o,l,c){let f=this._vs,u=this._put(e,n,r,a,i,f[8],s,o,l,c+f[10]*997);if(u<0)return u;let h=this._f;return h[u+10]=f[0],h[u+11]=f[1],h[u+12]=f[2]+16*f[9],h[u+13]=f[3],h[u+14]=f[4],h[u+15]=f[5],h[u+16]=f[6],h[u+17]=f[7],h[u+23]=f[11],h[u+25]=f[12]!==f[12]&&e!==a0?0:f[12],u}_veil(e,n,r,a,i,s,o,l,c){return!(o>0)||!(a>0)||!(i>0)?this:(this._veilRec(e,n,r,a,i,s,o,l,c),this)}streak(e,n,r,a,i,s=1,o=0,l=0){if(!(s>0)||!(r>0)||!(a>0))return this;let c=this._put(qf,e,n,r,a,this._ss[4],i,s,o|0,Math.floor(l));if(c<0)return this;let f=this._f,u=this._ss;return f[c+10]=u[0],f[c+11]=u[1],f[c+12]=u[2],f[c+13]=u[3],this}tri(e,n,r,a,i,s,o,l=1){return l>0&&this._put(mi,e,n,r,a,0,o,l,i,s),this}quad(e,n,r,a,i,s,o,l,c,f=1){return f<=0?this:(this._put(mi,e,n,r,a,0,c,f,i,s),this._put(mi,e,n,i,s,0,c,f,o,l),this)}poly(e,n,r=1,a=e.length>>1){if(r<=0||a<3)return this;let i=e[0],s=e[1];for(let o=1;o+1<a;o++)this._put(mi,i,s,e[o*2],e[o*2+1],0,n,r,e[o*2+2],e[o*2+3]);return this}band(e,n,r,a,i,s,o,l=1){let c=r-e,f=a-n,u=Math.sqrt(c*c+f*f);if(l<=0||u<1e-6)return this;let h=-f/u,m=c/u,d=i*.5,g=s*.5;return this.quad(e+h*d,n+m*d,r+h*g,a+m*g,r-h*g,a-m*g,e-h*d,n-m*d,o,l)}ring(e,n,r,a,i,s=1,o=1){return s>0&&r>0&&a>0&&this._put(Bf,e,n,r,a,0,i,s,o>0?o:1,0),this}star(e,n,r,a,i=1,s=1){if(!(i>0))return this;let o=Math.floor(e),l=Math.floor(n),c=s>=2?2:1,f=Math.max(0,Math.round(r));if(this.rect(o,l,c,c,a,i),f<1)return this;let u=Math.ceil(f/2),h=f-u;if(this.rect(o-u,l,u,c,a,i).rect(o+c,l,u,c,a,i),this.rect(o,l-u,c,u,a,i).rect(o,l+c,c,u,a,i),h>0){let m=i*.5;this.rect(o-f,l,h,c,a,m).rect(o+c+u,l,h,c,a,m),this.rect(o,l-f,c,h,a,m).rect(o,l+c+u,c,h,a,m)}return this}ellipse(e,n,r,a,i,s=1){return r>0&&a>0?this.ring(e,n,r,r,i,s,a/r):this}glow(e,n,r,a,i=1,s=2){return r>0&&i>0&&this._put(Uf,e,n,r,s,0,a,i),this}rect(e,n,r,a,i,s=1){return r<0&&(e+=r,r=-r),a<0&&(n+=a,a=-a),r>0&&a>0&&s>0&&this._put(Ls,e,n,e+r,n+a,0,i,s),this}line(e,n,r,a,i,s,o=1){if(o<=0)return this;if(i<1.5){let l=r-e,c=a-n;if(Math.abs(l)>=Math.abs(c)?l<0:c<0){let f=e;e=r,r=f,f=n,n=a,a=f}this._put(n0,e,n,r,a,0,s,o)}else this._put(n0,e,n,r,a,i*.5,s,o);return this}circle(e,n,r,a,i=1){return i<=0?this:r<.75?this.point(e,n,1,a,i):(this._put(r0,e,n,r,0,0,a,i),this)}point(e,n,r,a,i=1){if(i<=0)return this;let s=r<1?1:Math.round(r),o=Math.floor(e-(s-1)*.5),l=Math.floor(n-(s-1)*.5);return this._put(Ls,o,l,o+s,l+s,0,a,i),this}pixel(e,n,r,a=1){return this.point(e,n,1,r,a)}points(e,n){if(this._air&&this.skipAir)return this;let r=this._flags,a=this._gain;for(let i=0,s=0;i<n;i++,s+=Zf){let o=e[s+4];if(!(o>0))continue;let l=this._next(),c=this._f,f=this._u,u=e[s+2],h=Ls;if(e[s+5]>=.5&&u*.5>=.75)h=r0,c[l]=e[s],c[l+1]=e[s+1],c[l+2]=u*.5,c[l+3]=0;else{let m=e[s+5]>=.5||u<1?1:Math.round(u),d=(m-1)*.5,g=Math.floor(e[s]-d),y=Math.floor(e[s+1]-d);c[l]=g,c[l+1]=y,c[l+2]=g+m,c[l+3]=y+m}c[l+4]=0,c[l+5]=a,c[l+6]=0,c[l+7]=0,f[l+8]=Kf(e[s+3]|0,o),f[l+9]=(r|h)>>>0;for(let m=10;m<pi;m++)c[l+m]=0;c[l+22]=this._on,c[l+24]=this._clear,(r&65280)===512&&(this._readsScene=!0)}return this}init(e,n){this._gl=e,this._bufW=n.width,this._bufH=n.height;let r=this._prog=De(e,Wf,Vf,"fx");e.useProgram(r.program),e.uniform1i(r.loc.u_aux,0),e.uniform1i(r.loc.u_sun,1),e.uniform1i(r.loc.u_giTex,2),e.uniform1i(r.loc.u_darkMap,3),e.uniform1i(r.loc.u_scene,4),e.uniform1i(r.loc.u_mat,5),e.uniform1i(r.loc.u_matTab,6),this._dummy=rn(e,{width:1,height:1,data:new Uint8Array(4)}),e.uniform2f(r.loc.u_bufSize,n.width,n.height),e.uniform2f(r.loc.u_invBuf,1/n.width,1/n.height),this._vao=e.createVertexArray(),this._vbo=e.createBuffer(),e.bindVertexArray(this._vao),e.bindBuffer(e.ARRAY_BUFFER,this._vbo),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,4,e.FLOAT,!1,jr,0),e.vertexAttribDivisor(0,1),e.enableVertexAttribArray(1),e.vertexAttribPointer(1,4,e.FLOAT,!1,jr,16),e.vertexAttribDivisor(1,1),e.enableVertexAttribArray(2),e.vertexAttribPointer(2,4,e.UNSIGNED_BYTE,!0,jr,32),e.vertexAttribDivisor(2,1),e.enableVertexAttribArray(3),e.vertexAttribIPointer(3,4,e.UNSIGNED_BYTE,jr,36),e.vertexAttribDivisor(3,1),e.enableVertexAttribArray(4),e.vertexAttribPointer(4,4,e.FLOAT,!1,jr,40),e.vertexAttribDivisor(4,1),e.enableVertexAttribArray(5),e.vertexAttribPointer(5,4,e.FLOAT,!1,jr,56),e.vertexAttribDivisor(5,1),e.enableVertexAttribArray(6),e.vertexAttribPointer(6,4,e.FLOAT,!1,jr,72),e.vertexAttribDivisor(6,1),e.enableVertexAttribArray(7),e.vertexAttribPointer(7,4,e.FLOAT,!1,jr,88),e.vertexAttribDivisor(7,1),e.bindVertexArray(null),e.bindBuffer(e.ARRAY_BUFFER,null)}flush(e,n,r){let a=this._gl,i=this.count,s=this._prog;if(this.lastCount=i,!a||!s||i===0)return 0;let o=this._readsScene?this._copyScene(a,e):null;e.bind(),a.enable(a.BLEND),a.blendFunc(a.ONE,a.ONE_MINUS_SRC_ALPHA),a.colorMask(!0,!0,!0,!1),a.useProgram(s.program),a.activeTexture(a.TEXTURE0),a.bindTexture(a.TEXTURE_2D,n.gAux),a.activeTexture(a.TEXTURE1),a.bindTexture(a.TEXTURE_2D,n.sun),a.activeTexture(a.TEXTURE2),a.bindTexture(a.TEXTURE_2D,n.gi),a.uniform2f(s.loc.u_origin,r.camI[0]-1,r.camI[1]-1),a.uniform2f(s.loc.u_camF,r.camF[0],r.camF[1]),a.uniform3fv(s.loc.u_ambient,r.ambNear),a.uniform3fv(s.loc.u_sunColor,r.sunColor),a.uniform4fv(s.loc.u_gi,r.gi),a.uniform1f(s.loc.u_giRange,n.giRange|0);let l=n.dark;return l&&l.tex?(a.activeTexture(a.TEXTURE3),a.bindTexture(a.TEXTURE_2D,l.tex),a.uniform4fv(s.loc.u_dark,l.u),a.uniform4fv(s.loc.u_darkRect,l.rect)):a.uniform4f(s.loc.u_dark,0,0,1,0),a.activeTexture(a.TEXTURE4),a.bindTexture(a.TEXTURE_2D,o||this._dummy),a.activeTexture(a.TEXTURE5),a.bindTexture(a.TEXTURE_2D,n.gMat||this._dummy),a.activeTexture(a.TEXTURE6),a.bindTexture(a.TEXTURE_2D,n.matTab||this._dummy),a.activeTexture(a.TEXTURE0),a.bindVertexArray(this._vao),a.bindBuffer(a.ARRAY_BUFFER,this._vbo),a.bufferData(a.ARRAY_BUFFER,this._cap*jr,a.STREAM_DRAW),a.bufferSubData(a.ARRAY_BUFFER,0,this._u,0,i*pi),a.drawArraysInstanced(a.TRIANGLE_STRIP,0,4,i),a.bindVertexArray(null),a.colorMask(!0,!0,!0,!0),a.disable(a.BLEND),i}_copyScene(e,n){let r=this._sceneCopy;if(!r||r.width!==n.width||r.height!==n.height){r&&r.dispose(),e.bindFramebuffer(e.FRAMEBUFFER,n.fbo);let a=e.getFramebufferAttachmentParameter(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.FRAMEBUFFER_ATTACHMENT_COMPONENT_TYPE),i=e.getFramebufferAttachmentParameter(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.FRAMEBUFFER_ATTACHMENT_RED_SIZE),s=a===e.FLOAT?i>16?{internalFormat:e.RGBA32F,format:e.RGBA,type:e.FLOAT}:{internalFormat:e.RGBA16F,format:e.RGBA,type:e.HALF_FLOAT}:{internalFormat:e.RGBA8,format:e.RGBA,type:e.UNSIGNED_BYTE};r=this._sceneCopy=ke(e,{width:n.width,height:n.height,attachments:[s]})}return e.bindFramebuffer(e.READ_FRAMEBUFFER,n.fbo),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,r.fbo),e.blitFramebuffer(0,0,n.width,n.height,0,0,n.width,n.height,e.COLOR_BUFFER_BIT,e.NEAREST),e.bindFramebuffer(e.FRAMEBUFFER,null),r.tex[0]}dispose(){let e=this._gl;e&&(this._sceneCopy&&(this._sceneCopy.dispose(),this._sceneCopy=null),this._dummy&&(e.deleteTexture(this._dummy),this._dummy=null),this._prog&&e.deleteProgram(this._prog.program),this._vao&&e.deleteVertexArray(this._vao),this._vbo&&e.deleteBuffer(this._vbo),this._prog=null,this._vao=null,this._vbo=null,this._gl=null)}}});var Qf,i0,Jf,tu,eu,nu=Je(()=>{Cr();Qf=`${In}
${Pr}
${La}
${da}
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
`,i0=Object.freeze({albedo:1,depth:2,normal:3,emissive:4,occluder:5,scene:6,sun:7,gi:8,shafts:9,linear:10,lightHatch:11,lightStops:12,shadow:13,material:14,occlusion:15}),Jf=9,tu=3,eu=`${In}
${Pr}
${da}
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
`});function ru(t,e,n){let r=n.width,a=n.height,i=ke(t,{width:r,height:a,attachments:[{filter:t.LINEAR}]}),s=ke(t,{width:r,height:a,attachments:[{filter:t.LINEAR}]}),o=De(t,Ye,Qf,"grade"),l=o.loc;t.useProgram(o.program),t.uniform1i(l.u_hdr,0),t.uniform1i(l.u_bloom,1),t.uniform1i(l.u_aux,2),t.uniform1i(l.u_palA,3),t.uniform1i(l.u_palB,4),t.uniform1i(l.u_lutA,5),t.uniform1i(l.u_lutB,6),t.uniform1i(l.u_albedo,7),t.uniform2f(l.u_invBuf,1/r,1/a);let c=De(t,Ye,eu,"debugview"),f=c.loc;t.useProgram(c.program),t.uniform1i(f.u_albedo,0),t.uniform1i(f.u_aux,1),t.uniform1i(f.u_tex,2),t.uniform2f(f.u_invBuf,1/r,1/a);let u=rn(t,{width:1,height:1,depth:1,data:new Uint8Array([0,0,0,255])}),h=rn(t,{width:1,height:1,data:new Uint8Array([0,0,0,255])}),m=new Float32Array(4),d=new Float32Array(1),g=new Float32Array(4),y=new Float32Array(4),M=new Float32Array(4),z=new Map,x=new Set;function p(w){if(w==null)return null;let T=z.get(w);if(T!==void 0)return T;let R=Yl(w);if(!R)return x.has(w)||(x.add(w),console.warn(`[lut] palette "${String(w)}" is not registered \u2014 passing colours through`)),null;let _=R.size,G={lut:rn(t,{width:_,height:_,depth:_,data:R.data}),pal:rn(t,{width:256,height:1,data:R.palette}),size:_,buildMs:R.buildMs};return z.set(w,G),t.bindTexture(t.TEXTURE_3D,null),t.bindTexture(t.TEXTURE_2D,null),G}function b(w,T){t.uniform1fv(w.u_clsZ,T.z),t.uniform1i(w.u_clsWorld,T.world),t.uniform1i(w.u_clsSky,T.sky),t.uniform1i(w.u_clsCount,T.count)}return{target:i,scratch:s,get texture(){return i.tex[0]},resolve:p,render(w,T,R,_,G,I,B=i,W=null){let Z=I?p(_.palette):null,J=Z&&_.opts[1]>0?p(_.paletteB):null;B.bind(),t.disable(t.BLEND),t.useProgram(o.program),t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,w),t.activeTexture(t.TEXTURE1),t.bindTexture(t.TEXTURE_2D,T),t.activeTexture(t.TEXTURE2),t.bindTexture(t.TEXTURE_2D,R),t.activeTexture(t.TEXTURE3),t.bindTexture(t.TEXTURE_2D,Z?Z.pal:h),t.activeTexture(t.TEXTURE4),t.bindTexture(t.TEXTURE_2D,J?J.pal:h),t.activeTexture(t.TEXTURE5),t.bindTexture(t.TEXTURE_3D,Z?Z.lut:u),t.activeTexture(t.TEXTURE6),t.bindTexture(t.TEXTURE_3D,J?J.lut:u),t.activeTexture(t.TEXTURE7),t.bindTexture(t.TEXTURE_2D,W||h),y[0]=W&&_.land?_.land[0]:0,y[1]=_.land?_.land[1]:0,y[2]=_.land?_.land[2]:0,t.uniform4fv(l.u_land,y),t.uniform4fv(l.u_grade,_.grade),t.uniform3fv(l.u_tint,_.tint),m[0]=_.opts[0],m[1]=_.opts[1],m[2]=Z?J?2:1:0,m[3]=_.opts[3],t.uniform4fv(l.u_opts,m);let V=_.post;return g[0]=V?V[0]:0,g[1]=V?V[1]:_.grade[3],g[2]=_.frame?_.frame[3]:0,_.ctx&&_.ctx.bloomQuantized&&(g[0]=0),g[3]=_.ptQ?1:0,t.uniform4fv(l.u_post,g),t.uniform2iv(l.u_clsAnchor,G.anchor),b(l,G),t.bindVertexArray(null),t.drawArrays(t.TRIANGLES,0,3),t.activeTexture(t.TEXTURE5),t.bindTexture(t.TEXTURE_3D,null),t.activeTexture(t.TEXTURE6),t.bindTexture(t.TEXTURE_3D,null),B.tex[0]},renderDebug(w,T,R,_,G,I=1,B=i){return B.bind(),t.disable(t.BLEND),t.useProgram(c.program),t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,T),t.activeTexture(t.TEXTURE1),t.bindTexture(t.TEXTURE_2D,R),t.activeTexture(t.TEXTURE2),t.bindTexture(t.TEXTURE_2D,_),t.uniform1i(f.u_view,i0[w]||i0.linear),d[0]=I,t.uniform1fv(f.u_gain,d),M[0]=1,M[1]=Jf,M[2]=tu,t.uniform4fv(f.u_lview,M),b(f,G),t.bindVertexArray(null),t.drawArrays(t.TRIANGLES,0,3),B.tex[0]},dispose(){i.dispose(),s.dispose(),t.deleteProgram(o.program),t.deleteProgram(c.program),t.deleteTexture(u),t.deleteTexture(h);for(let w of z.values())w&&(t.deleteTexture(w.lut),t.deleteTexture(w.pal));z.clear()}}}var au=Je(()=>{Vn();nu();ko()});function Ao(t,e){let n=t&&t.loop>0?+t.loop:0;return n>0&&e>0?n/Math.max(1,Math.round(n/e)):e}function s0(t={}){let e=Math.PI/180,n=Me(t.unit),r=(t.azimuth??110)*e,a=Math.min(90,Math.max(0,t.elevation??45)),i=a*e,s=!!t.behind,o=Math.sin(i),l=Math.cos(i),c=x=>Math.round(x*1e6)/1e6+0,f=[c(-Math.cos(r)),c(Math.sin(r))],u=t.color?[t.color[0],t.color[1],t.color[2]]:null,h=t.intensity??1,m=o>.001?Math.min(3,l/o):3,d=t.face!==void 0?Math.min(1,Math.max(0,t.face)):iu(a,s),g=s?.9:.6+.35*l,y=t.length??n.len(90)*m*(s?1.5:1),M=t.caster??Math.min(n.len(48),t.length!==void 0?t.length*48/90:n.len(48)*Math.max(.25,m)),z={sun:{enabled:!0,dir:f,face:c(d),wrap:c(g),shadowLength:c(y),cast:{dist:c(Math.min(2*n.len(160),(t.length??n.len(160))*Math.max(.25,m))),casterDist:c(Math.max(0,M)),casterThrow:c(Math.max(0,t.throw??Math.max(.25,m))),actorDist:c(t.actor??n.len(24)*Math.min(1,Math.max(.75,m)))}}};return u&&(z.sun.color=u),t.intensity!==void 0&&(z.sun.intensity=h),s&&(z.rim={plane:!0,dir:f,gain:c(1.2*h),width:2},u&&(z.rim.color=u)),z}function iu(t=45,e=!1){let n=Math.sin(Math.min(90,Math.max(0,t))*(Math.PI/180));return e?.3+.15*n:.35+.65*n}function l0(t){if(!t||!t.palette)return"";let e=t.lights?+t.lights.dither:NaN,n=t.grade?+t.grade.dither:NaN,r=[];return e>ea.lights&&r.push(`lights.dither ${e} is over ${ea.lights}`),n>ea.grade&&r.push(`grade.dither ${n} is over ${ea.grade}`),r.length?`dither: ${r.join(" and ")} with a palette set: the seam between two palette entries becomes a stipple of single px across every lit surface. Keep lights.dither \u2264 ${ea.lights} and grade.dither \u2264 ${ea.grade}; steps round a lamp are cured by ramps that hold the lamp-lit tones and by lights.wobble 0.1\u20130.4, not by a wider dither.`:""}var ou,na,ea,Oa=Je(()=>{fe();ou=Object.freeze([["palette","null","registered palette name or a STABLE colour array; null = no snap","24\u201396 colours as hue ramps"],["paletteB / paletteMix","null / 0","second palette and cross-fade 0..1",""],["grade.exposure","1","multiplies the lit image before the shoulder","0.8\u20131.2"],["grade.contrast","1","contrast about 0.5 (sRGB)","0.9\u20131.1"],["grade.saturation","1","0 = grey","0.75\u20131.1"],["grade.tint","[1,1,1]","multiplies the image (keep ~neutral: tint shifts every material)",""],["grade.shoulder","0.6","identity below, soft roll-off to 1 above","0.5\u20130.8"],["grade.dither","0.03","width of the dithered seam between two palette entries (0 hard, 1 full ordered gradient); wide dither reads as a checker at 1\xD7. Past 0.06 with a palette set the renderer says so once (ditherNotice)","0\u20130.06"],["grade.ditherFar","0","the same behind the play plane [bg]","0"],["grade.bands","0","> 0: light quantised to that many perceptual bands before shading","0"],["sky.top / sky.bottom","[.03,.03,.03] / [.05,.05,.05]","sky gradient (unlit; \xD7 sky.gain) [bg]",""],["sky.gain","1","sky brightness [bg]","0.5\u20131.5"],["sky.glow {x,y,radius,color}",".5, .1, .6, black","glow blob (x, y view fractions; radius of the view height) [bg]","radius 0.45\u20130.6"],["sky.glow {levels,dither,radiusY,ramp}","3 when sky.glow is given, else 0; 0.2, = radius, \u2013","the glow as 1\u20134 FLAT levels, layer-anchored dither, ellipse, colour per level [bg]. levels > 0 REBUILDS the gradient px the sky pass wrote (z 1.0) from these numbers; a px whose albedo is not that gradient (a painted sky layer, a kit drawn on the sky plane) keeps it, so a sky you painted whole needs no sky.glow block (or levels 0)","levels 3, dither 0.2"],["well {x, y?, parallax}","\u2013, \u2013, 0.25","anchor the glow / shaft source in FAR-LAYER px (y for scenes that scroll vertically) [bg]",""],["ambient.near / ambient.far","[.3,.3,.3] / [.4,.4,.4]","fill at z = FRONT \u2192 at the last background band","near 0.05\u20130.3, far 0.1\u20130.45"],["ambient.bg1 / bg2 / bg3","\u2013","a background band's own constant ambient [bg]",""],["ambient.ceiling","\u2013 (silent)","true, or the share of the key the fill must stay under (0.5): ONE console line per scene when ambient.near is past it \u2014 the key = the sun + the strongest light of the frame; past half of it lit and shaded sides sit under a stop apart (flat light). stats.ambientCeiling holds fill / key for every env, asked or not","true while lighting a scene"],["ambient.form","0","the fill comes from the sky: a facet facing up gets (1 + form) of it, one facing down (1 \u2212 form). The form a mass keeps where no key reaches (in shade, and behind the play plane where the GI is one constant) [rigid]","0.4\u20130.7 with relief normals"],["fgLight","0.1","share of key / GI the framing foreground (z < frameZ) gets","0\u20130.2"],["sun.enabled","true","key light on",""],["sun.dir","[0.35, 0.94]","direction the light TRAVELS (x right, y down)","mostly down"],["sun.color / sun.intensity","white / 1 (0.6 without a sun block)","key light","intensity 0\u20131.6"],["sun.wrap","0.6","normal wrap of the key (face + wrap\xB7N\xB7L)","0.3\u20130.9; relief 0.9\u20131"],["sun.face","1","share of the key a CAMERA-FACING px gets (flat normal); a facet tilted away gets face \xD7 nz. < 1 = tops, ledges and lit flanks carry the key, faces sit in half light (high suns). FIGURES TAKE IT TOO: a flat-drawn mover is all camera-facing px, so every px of it gets exactly face \xD7 the key (one tone per colour, never a split) and it sits in the same half light as the walls round it. A figure whose ramp was picked for the full key reads a step dark under face < 1: lift it with env.actorLight, or pass keyLight({ face: 1 })","noon 0.35\u20130.5; 1 elsewhere"],["sun.shadowLength / softness / bias / slack / maxDist","90 / .5 / .012 / .75 / 48","depth-offset shadows (shadowLength and maxDist are px that scale with the frame)",""],["sun.casterMin / casterClamp / farFade / shadowStrength",".24 / Z.HERO / [WALL+.015, bgStart] / 1","who casts; receivers fade before the background",""],["sun.cast {dist, floor, floorFar, near, spread, soak, topDist}","160, .2, .55, [40,88], .06, [2.5,6], = dist","play-plane cast shadow (umbra floor, steps by distance; spread = the half-tone band at a shadow's edge, 2 \xD7 spread \xD7 distance px wide and drawn from where that is a whole px: within 0.5 / spread px of its caster a shadow is crisp, so a short one is all umbra; spread 0 = crisp at any distance)","floor 0.18\u20130.25, floorFar ~0.55"],["sun.cookie {scale, contrast, speed, coverage, softness, wind, fps, far}","140, 0 (off), 0, .55, .5, [1,.25], 12, 0","dappled light patches (contrast > 0 turns them on; speed > 0 makes the scene boil)","contrast \u2264 0.3, speed 0"],["sun.cookie {kind, aspect, farAspect}","'dapple', 1.5, 3","kind 'cloud' = CLOUD SHADOW, the key that is SEEN to move: a few large masses (scale px wide, scale / aspect tall) in two flat levels (umbra + a half-tone band `softness` wide) that TRANSLATE by whole px (wind \xD7 speed), so a shadow slides and nothing boils. Evaluated at the px's own layer position: with `far` > 0 the planes behind show it too (each at its own scale and speed \xD7 its parallax, squashed by farAspect: shadows lying on a sea, a plain), moving in time only, never with the camera [bg, rigid]. The dapple (default) is leaf light: it morphs, and at contrast < 0.3 its drift changes a few px in a hundred. stats.key.cloud says which","contrast 0.3\u20130.45, scale 200\u2013300, speed 4\u201310, far 0.5\u20130.8"],["sun.cast {casterDist, self}","48, true","FORM CASTERS: a play-plane solid painted with occ OCC_CAST (176; gfx/pixelbuf.js) keeps its own light \u2014 the key never shades it with its own body \u2014 and throws its shadow at most casterDist px: nothing more than casterDist px from a form caster is shaded by it, on the ground or on another form caster. casterDist is ONE length for every form caster of the frame, the CAP: under it each caster throws as far as its own body runs along the light (the casterThrow row), so a low prop's shadow is as long as the prop is tall and only a mass taller than the cap reaches it. keyLight() writes the cap from the elevation (48 up to 45\xB0, 28 at 60\xB0, 13 at 75\xB0, never under 12; its `caster` option sets it outright). A thing whose shadow must be longer than the cap, or lie apart from its body, leaves the per-frame cast: a thin thing held off the ground (a rail, a bar on posts) is painted occ 0 with contact shade (paint/rimbake.js bakeOcclusion), a standing mass gets its own baked cast (bakeCast with its `length` and `perByte`). For a mass with its own normals over what it shades (a hull, an envelope, a tank, a boulder); ground and ledges stay occ 255. self false = every solid is a form caster. A low sun with occ 255 masses otherwise puts each mass and everything `dist` px behind it in umbra","casterDist 12\u201364"],["sun.cast.casterThrow","1 (0 with a casterDist of your own)","px of shadow a FORM CASTER throws per px of its OWN BODY along the light, up to casterDist. The cast reads a silhouette, so the body behind the face that looks at a receiver stands for the caster's height: a bar 2 px thick throws 2 px \xD7 casterThrow, a prop 9 px tall 9 px \xD7 casterThrow, a tall mass the whole casterDist, and a rounded body a rounded shadow. An upright throws from its FOOT by the body straight above it: a pole 2 px thick under a side key throws a line as long as it is tall \xD7 casterThrow from its foot (beside its length only its thickness \xD7 casterThrow). keyLight() writes cot(elevation), 0.25 \u2026 3 (1.28 at 38\xB0, 1 at 45\xB0, 0.58 at 60\xB0; its `throw` option sets it outright). A COVER is exempt: an awning, a porch roof, a roof over an open side painted occ OCC_COVER (192; gfx/pixelbuf.js) shades everything within casterDist px down-light of it however thin it is. 0 = no such limit for any form caster, and that is what an env gets that sets casterDist itself and no casterThrow (the length it names is thrown by every form caster). Not applied with self false","0.25\u20133; 0 for the plain sweep"],["sun.cast.actorDist","\u2013 (no cap of its own)","px a MOVER throws its shadow: every px the frame drew that is not the play layer's own (a figure, a carried prop, a Batch platform). Caps the depth-offset shadow (a figure onto the wall behind it) and the cast march (a Batch solid) alike; the scene's own relief keeps shadowLength / maxDist / cast.dist. keyLight() sets it (24 px \xD7 the frame unit, less under a high key), so a low key that runs the scene's shadows long leaves a figure a short one. Needs the play layer's caster map (the renderer builds it for every scene)","12\u201332 \xD7 the frame unit"],["sun.farShadowAir","1","share of the shafts and area pools (env.areas) that still lands on a background px in FULL baked key shade (needs sun.farShadow). They are added after the key, so at 1 they lift a baked shade back to the plane's mid value [bg, rigid]","0.2\u20130.5"],["fog.keepShade","0","share of the haze taken off a background px in FULL baked key shade (needs sun.farShadow; mark door voids, deep undersides, the lee of a mass with paintKeyShade / castKeyShade): the darks of a far plane survive a daylight haze [bg, rigid]","0.4\u20130.7"],["rim {plane, minThick}","false, 10","the rim as a LIT PLANE (plane: true \u2014 ask for this one): an edge that faces the light along x is round(width \xD7 |dir.x|) px wide, one that faces it along y round(width \xD7 |dir.y|) (width default 2 here: 2 px where the edge faces the key squarely, 1 where it grazes it), and only a mass at least minThick px thick, into the mass and along the edge, takes it: posts, poles, crate lips, ropes, nets and grass keep their own colour. The foreground takes none unless fg is given (true / 'all'). solid defaults to 0.3; undithered and under the bloom threshold like the line. stats.key.rim = 3","width 2, minThick 8\u201314, gain 1\u20132.5"],["sun.farWell / farWellRange","0 / [.05,.35]","farWell > 0 WITH env.shafts: background layers get the key only where the frozen shaft haze amount passes farWellRange (the well). 0 = the key reaches every far layer. Without a shafts block the gate is off (a warning says so); a well with no visible haze = shafts.intensity 0 [bg]","0; 1 with a well"],["sun.farShadow","\u2013 (off)","key share left in a baked KEY SHADE behind the play plane: on background layers the occ byte becomes how deep a px sits in the key's shadow (paint/surface.js castKeyShade, paintKeyShade). The px keeps its relief and the fill, so the shaded part stays a form [bg, rigid]","0.1\u20130.25"],["litClamp","0.7","the brightest channel a non-emissive px reaches (the colour is scaled down whole, hue kept): keeps lit surfaces under the hot palette entries. White under a warm SUN needs 1\u20131.1, or it stops at a light grey and snaps to whatever pale entry is nearest; white under a warm LAMP is the lamp case (at 1\u20131.1 its pool sits near white and takes the ramp's own top steps)","0.42\u20130.7 lamps (on white 0.6\u20130.8); 1\u20131.1 sunlit white"],["warmCap {clamp, knee, ratio}","off (clamp .45, knee .6, ratio [1.15,1.6])","light whose r/g is in ratio stops at clamp through a shoulder",""],["emissiveGain","0.5","self-brightness of emissive pixels (albedo \xD7 emis \xD7 4 \xD7 gain)","0.25\u20131"],["gi.intensity","1","scale of the bounce / emitter light","0.6\u20131.4"],["gi.emissiveGain","1","how strongly emissive pixels light the scene","1\u20133 (small emitters need more)"],["gi.bgGain","0.3","emitters on background layers, relative",""],["gi.lightGain","0.35","addLight() disc gain",""],["gi.sky / gi.skyBelow","[0,0,0] / 1","skylight radiance and its share from below (world-space sky map)","outdoors 0.1\u20130.25; closed 0"],["gi.far","0.55","constant GI behind the play plane = sky \xD7 far [bg]",""],["gi.depthFalloff / normal / dirSign","2 / .7 / 1","GI behind the wall, normal response, direction sign",""],["gi.absorption / bounce / solidDepth / emitMin / opaqueAt / emitterOpacity / bgOpacity",".008 / 1 / 4 / .02 / .5 / .1 / 0","transport details (passes/gi.js)","solidDepth 6\u201312 in caves"],["gi.cadence / cadenceFrom / lowPool / edgeFade","2 / 0 / 1 / 0","perf knobs",""],["fog {near, far, density, start}","[.21]\xD73, [.52]\xD73, .825 (0 without a block), .46","depth fog behind the play plane only; the defaults give 24 / 48 / 70 % at z .68 / .80 / .92 [bg]","bg1 ~20\u201325 %, bg2 ~45 %, bg3 ~75 %"],["fog.hue","0","share of the material's own hue the fog colour takes on (its luma unchanged): a warm far mass in bright daylight stays warm and lighter instead of going to the fog's grey-blue [bg, rigid]","0.4\u20130.6 high-key daylight"],["fog.form","0","share of the key's MODELLING (lit facets brighter, shaded facets darker than a flat face) kept through the depth fog: the fog veils the body, the form stays [bg, rigid]","0.4\u20130.7 with relief normals behind"],["fog {heightFalloff, baseY, heightRange, mist, mistScale, mistSpeed, mistFps, emissiveCut}","0, view bottom, view height, 0, 90, 6, 10, 0","height fog, quantised mist (no drift when rigid), far emitters cut through [bg]","mist \u2264 0.05"],["shafts.enabled / mode / dir / origin","true when env.shafts is given, else off / auto / sun.dir / \u2013","god rays (parallel or radial); FROZEN per scene in scrolling scenes [bg]","parallel"],["shafts.color / intensity / gain","[1,1,1] / .75 / 1","haze colour and strength [bg]","intensity 0.3\u20131"],["shafts.sky","1","share of the haze added over SKY px (z 255). Over a painted sky the haze draws its own discs and arcs round the source: 0\u20130.2 keeps it on the far layers only [bg]","0\u20130.2 over a painted sky"],["shafts.decay / density / zNear / zFar / zFrame",".985 / 1.5 / .5 / .95 / .2","march reach and the volume's depth range [bg]","decay 0.96\u20130.99"],["shafts.occlusion / midOcclusion / softness / sourceDepth / farGain / glowWeight / skyLum",".4 / .15 / .4 / 20 / .9 / 1 / 0","volume definition [bg]",""],["shafts.source {x, y, radius, radiusY, power} / sources[\u22642]","sky.glow","bright source region; radiusY \u226B radius + power 2 = flat-topped column [bg]",""],["shafts.streak {scale|count, contrast, speed, parallax, sway, breathe}","{36, .26, 0, .1, 0, 0}","beam structure (frozen at t = 0 when rigid) [bg]","contrast \u2264 0.3"],["shafts.levels / levelTop","3 / .9","haze resolved to flat levels with binary beam edges at full res [bg]","levels 3"],["shafts.peak / peakNear / peakRange","1 / 1 / [.45,.95]","frozen-light resolve: mean vs brightest moment per layer pixel [bg]",""],["shafts.noise / motes / fps / anchor / overlay","0 / 0 / 12 / world / \u2013","dust variation along the beams, mote sparkle, beam animation steps per second (0 = continuous), what the half-res grid is locked to ('world' | 'screen'). overlay: 'far' breaks the rigid rule on purpose: only for seeing a rigid check fail [bg]",""],["bloom.enabled / threshold / knee / intensity","true / .95 / .5 / 1.6","glow source and strength","threshold 0.9\u20131.2, intensity 1\u20133"],["bloom.radius / halo / tight / emissive / sky / max / gain","10 / .1 / 1.4 / .8 / .1 / 6 / 1",'shape of the glow (a wide halo on small emitters draws a flat "soap bubble")',"radius 10, halo 0.1"],["bloom.quant / hyst / half / dither / ditherFar",".05 / .2 / 0 / 0 / 0","glow as flat levels with hysteresis (no flicker between palette steps)","quant 0.05"],["bloom.land / landGain / landMax",".85 / 4 / 1.5","share of the glow that lands on a surface as light on its material (\xD7 albedo \xD7 landGain, \u2264 landMax \xD7 the plain add): bricks round a lamp brighten in their own hue, joints stay dark. Sky, emitters: plain add. 0 = a flat veil (grey / violet discs over dark walls)","land .85; 0 only for a lens-glare look"],["bloom.glow {gain, radius, window, threshold, knee, points, step, stepDither}","{1.8, 8, 10, .02, .04, true, 0, 0}","a light's presence in the air: wide smooth halo round 'point' lights' emitters","gain \u2264 2, radius 6\u201310"],["lights.enabled / k","true / 3","analytic surface term of addLight kinds point / spark / glow / pools","k 2\u20134"],["lights.falloff / cutoff / steps",".55 / 2 / [[.635,1.1],[.32,.42],[.15,.15]]","u = e^(\u2212d / (falloff\xB7radius)) \u2192 value through steps; cut at cutoff\xB7radius",""],["lights.levels / fade","0 / .4","flat levels of the falloff (0 smooth, \u22121 three hard steps); fade end. Flat levels on a standing light = hard concentric discs","levels 0"],["lights.color / tint / tintNear","own / [1,1,1] / [1,1,1]","one colour for every point / spark light; multiplier; extra tint near the light",""],["lights.soak / shadow / free / normal / stride","28 / 6 / 3 / .3 / 2","occlusion march: soak = px a light fades over INSIDE the solid it touches; shadow = px over which it fades through OTHER solids (bigger = lighter shadows); free = px passed for free; normal = how much a surface facing the light gains (bumps, bevels, tilted blocks)","speckle: shadow 2, soak 40; figures by a lamp: shadow 12\u201316"],["lights.penumbra","0","soft occluder shadows: two more rays to the light's edges (\xB1 penumbra \xD7 distance) \u2014 the shadow of an occ 255 solid gets a half-tone band that widens away from it instead of a stepped hard wedge (3\xD7 the march cost of point / glow lights)","0.15\u20130.25 by shelves, beams, props"],["lights.shadowMin","0","least share of a point light that gets through other solids: the floor of every occluder shadow (an occ 255 figure by a lamp throws a readable shadow, not a black cone)","0.25\u20130.45"],["lights.dither / wobble / wobbleScale",".02 / .4 / 9","world-anchored dither seam and noise that bends the falloff contours (0 / 0 = the palette draws contour RINGS round every light). A dither past 0.02 stipples every lamp pool with single px: with a palette set the renderer says so once (ditherNotice); break rings with wobble and with ramps that hold the lamp-lit tones instead","dither \u2264 0.02, wobble 0.1\u20130.4"],["lights.breath / breathPeriod / arrive / budget",".02 / 4.2 / 9 / 12","slow swell of point lights; ticks to come on; lights shown in full (past it the furthest from the view centre fade: addLight({ important: true }) keeps one, the renderer names the faded ones once)","breath \u2264 0.03"],["loop","0 (off)","seamless-loop length in seconds: every time-driven period (lights.breathPeriod, shafts.streak.swayPeriod / breathePeriod) snaps to a divisor of it and every drift (fog.mistSpeed, sun.cookie.speed, shafts.streak.speed, shaft noise) stops. Time-driven fields otherwise: breath 4.2 s, sway 24 s, breathe 6.5 s","the clip length (films / GIF loops)"],["lights.spark {k, reach, lit, self, levels, dither, wobble}","{.5, 1.5, .12, .2, 3, .1, .35}","small carried light; weak on the HERO band (its carrier)","levels 3"],["lights.glow {k, reach}","{1, .6}","kind 'glow': own colour, lit scenes too",""],["lights.pool {enabled, k, reach, min, own, normal, levels, dither, wobble}","{true, 2.2, 1.8, .2, true, .55, 0, 0, = lights.wobble}","'plain' lights as pools of light in a dark scene","k 2\u20132.5"],["dark / darkGain","0 / 1","darkness of the play plane + foreground (\xD7 setDarkMap map)","0\u20130.95"],["darkAmbient","0.6","share of the fill that dims with darkness (rest = floor that keeps form)","0.6\u20130.85"],["darkFar / darkFarGain / darkFarRate","= dark / 1 / 3.5","constant darkness behind the play plane, eased per second [bg]",""],["toe","\u2013","[r,g,b] darkest lit tone (soft max) or [r,g,b,K] fading lift","K 5"],["toeAlbedo","\u2013","[gain, refLuma, low]: toe follows albedo (dark keeps form)","[0.3, 0.014, 0]"],["actorLight","\u2013","least light an actor-band pixel (HERO \u2026 ACTOR) receives","open-shade level"],["frame","\u2013","[r,g,b] or {color, z}: EVERY px nearer than z (default .18: NEAR and FORE) outputs this one flat colour \u2014 no light, bloom, dither or detail. A near layer that must show lit detail goes past z (or set z lower)","the palette's darkest ink; z .1\u2013.18"],["areas / areaGlow {color, gain, levels, spread, height}","\u2013 / {[.2,.2,.2], 1, [1,.55,.25], 1, 110}","columns of glow rising from world points, in each layer's own px [bg]",""],["areas[] {x, y, w, h, color, gain, shape, falloff, onMaterial, level}","\u2264 8; color / gain = areaGlow's, column, 1, 0, 1","one SPILL of light onto everything behind the play plane, placed in each layer's own px at the point's home camera (rigid: keep x, y fixed, e.g. a lamp's pivot, never its swinging bob). shape 'column' rises from (x, y); 'pool' is an ellipse w \xD7 h round it. gain multiplies areaGlow.gain; falloff = share kept per background band further back (wall 1, bg1 f, bg2 f\xB2, bg3 f\xB3, sky f\u2074); onMaterial = share that lands \xD7 the layer's albedo (sky px: plain); level 0..1 is held to 8 steps (a lamp that kindles) [bg]","pool w 80\u2013160; falloff 0.6\u20130.8; onMaterial 0.5\u20131"],["areaGlow.wobble","0.25","how far a layer-anchored noise bends the edge of a 'pool' spill (0 = clean ellipses) [bg, rigid]","0.15\u20130.3"],["rim {dir, width, color, gain, emissive, glow, fg}","\u2013 (off); sun.dir, 1, sun.color, 1, 0, 0, true","light from BEHIND on silhouette edges: a play-plane or foreground px whose neighbour toward the light (dir = the way the light TRAVELS, snapped to 8 ways; 1\u20134 px) is a background layer or the sky adds albedo \xD7 color \xD7 gain. emissive / glow: + that share of the neighbour's own emissive light / of the area glow there (light bleeding through). fg false = play plane only. With env.frame the flat band takes the rim too. Receivers are never behind the play plane","gain 0.4\u20131.5, width 1; glow \u2264 1"],["rim {line, solid, bloom}","false, 0.5, false","the rim as ONE UNBROKEN LINE (line: true; also on when solid or bloom is given; off by default: an env with only rim {width, color, gain} gets the plain albedo \xD7 color \xD7 gain rim): the share `solid` of it is the light's own colour whatever the albedo under it (an ink outline or a flat black frame px takes it too; albedo alone leaves a dotted edge), a rim px is never dithered by the grade, and it stops just under bloom.threshold, so gain is free of the bloom (bloom true = let it glow; a blooming rim slides its halo over the planes behind). Without line = albedo \xD7 color \xD7 gain only, dithered: a dotted edge wherever the edge px is dark. fg 'all' = a foreground px takes the rim against the play plane too (rope coils, caps of a fore frame in front of a lit deck), not only against the background. A rim for the planes BEHIND the play plane is baked: paint/rimbake.js bakeRim","solid 0.4\u20130.8; gain 1\u20133"],["fog.layers {bg1, bg2, bg3: {density, amount, color}}","\u2013 (the one fog curve)","a background band's own fog: density = fog.density for that band, or amount = its fog share 0..1 outright; color = one flat fog colour for it (else fog.near \u2192 fog.far). One haze step per plane [bg, rigid]","amount .2 / .45 / .7"],["occlusion {fill, key}","0.6, 0.3","how far a px's baked ao byte (paint/rimbake.js bakeOcclusion: contact and crevice darkening from the forms, on any plane) dims the fill and the key (and lamps). 0, 0 = the ao byte is ignored [rigid: a constant of the layer's own px]","fill 0.4\u20130.8, key 0.2\u20130.4"],["dof {focus, range, strength}","\u2013 (off); the middle of the play band, its half depth + .02, 0.6","depth of field on the play band and foreground ONLY: a px mixes toward the mean of its 3 \xD7 3 neighbours of the same scroll layer by strength \xD7 how far its z lies outside focus \xB1 range (full at 2 \xD7 range). Only out-of-focus px of the same layer are tapped: silhouettes stay crisp; background softness is baked into the layers, never blurred here","strength 0.4\u20130.8"]]);na=(t,e)=>t&&t.loop>0?0:e;ea=Object.freeze({lights:.02,grade:.06})});var su,lu,cu=Je(()=>{Cr();su=`#version 300 es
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
`,lu=`${In}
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
`});var c0,Ka,Na,yi,f0=Je(()=>{Vn();cu();c0=13,Ka=c0*4,Na=1024,yi=class{constructor(e,n,r=1024){this.width=e,this.height=n,this._cap=r,this._buf=new ArrayBuffer(r*Ka),this._f=new Float32Array(this._buf),this._u=new Uint32Array(this._buf),this.count=0,this.lastCount=0,this._cx0=0,this._cy0=0,this._cx1=e,this._cy1=n,this._atlasH=256,this._atlas=new Uint8Array(Na*this._atlasH),this._entries=new WeakMap,this._shelfX=0,this._shelfY=0,this._shelfH=0,this._dirty=!0,this._warnedFull=!1,this._gl=null,this._prog=null,this._vao=null,this._vbo=null,this._tex=null,this._texH=0,this.target=null}clear(){return this.count=0,this.unclip(),this}_next(){if(this.count===this._cap){let e=this._cap*2,n=new ArrayBuffer(e*Ka);new Uint32Array(n).set(this._u),this._buf=n,this._f=new Float32Array(n),this._u=new Uint32Array(n),this._cap=e}return this.count++*c0}_put(e,n,r,a,i,s,o,l,c){let f=this._next(),u=this._f;u[f]=e,u[f+1]=n,u[f+2]=r,u[f+3]=a,u[f+4]=i,u[f+5]=s,u[f+6]=o,u[f+7]=0,u[f+8]=this._cx0,u[f+9]=this._cy0,u[f+10]=this._cx1,u[f+11]=this._cy1;let h=c<=0?0:c>=1?255:c*255+.5|0;this._u[f+12]=(l>>16&255|l&65280|(l&255)<<16|h<<24)>>>0}rect(e,n,r,a,i,s=1){r<0&&(e+=r,r=-r),a<0&&(n+=a,a=-a);let o=Math.round(e),l=Math.round(n),c=Math.round(e+r),f=Math.round(n+a);return c>o&&f>l&&s>0&&this._put(o,l,c-o,f-l,0,0,0,i,s),this}px(e,n,r,a=1){return a>0&&this._put(Math.round(e),Math.round(n),1,1,0,0,0,r,a),this}bitmap(e,n,r,a,i,s,o=1,l=1){if(!e||o<=0||n<=0||r<=0)return this;let c=this._entries.get(e);if((!c||c.w!==n||c.h!==r)&&(c=this._add(e,n,r),!c))return this;let f=l<1?1:Math.round(l);return this._put(Math.round(a),Math.round(i),n*f,r*f,c.x,c.y,f,s,o),this}clip(e,n,r,a){return this._cx0=Math.round(e),this._cy0=Math.round(n),this._cx1=Math.round(e+r),this._cy1=Math.round(n+a),this}unclip(){return this._cx0=0,this._cy0=0,this._cx1=this.width,this._cy1=this.height,this}invalidate(e){let n=this._entries.get(e);return n&&this._copy(e,n),this}_add(e,n,r){if(n>Na||e.length<n*r)return console.warn("[ui] bitmap too large or shorter than w*h \u2014 skipped"),null;for(this._shelfX+n>Na&&(this._shelfY+=this._shelfH,this._shelfX=0,this._shelfH=0);this._shelfY+r>this._atlasH;){if(this._atlasH>=4096)return this._warnedFull||(this._warnedFull=!0,console.warn("[ui] bitmap atlas is full")),null;let i=new Uint8Array(Na*this._atlasH*2);i.set(this._atlas),this._atlas=i,this._atlasH*=2,this._dirty=!0}let a={x:this._shelfX,y:this._shelfY,w:n,h:r};return this._shelfX+=n,r>this._shelfH&&(this._shelfH=r),this._entries.set(e,a),this._copy(e,a),a}_copy(e,n){let r=this._atlas;for(let i=0;i<n.h;i++){let s=(n.y+i)*Na+n.x;for(let o=0;o<n.w;o++)r[s+o]=e[i*n.w+o]?255:0}let a=this._gl;a&&this._tex&&!this._dirty&&(a.bindTexture(a.TEXTURE_2D,this._tex),a.pixelStorei(a.UNPACK_ROW_LENGTH,Na),a.pixelStorei(a.UNPACK_SKIP_PIXELS,n.x),a.pixelStorei(a.UNPACK_SKIP_ROWS,n.y),a.texSubImage2D(a.TEXTURE_2D,0,n.x,n.y,n.w,n.h,a.RED,a.UNSIGNED_BYTE,r),a.pixelStorei(a.UNPACK_ROW_LENGTH,0),a.pixelStorei(a.UNPACK_SKIP_PIXELS,0),a.pixelStorei(a.UNPACK_SKIP_ROWS,0),a.bindTexture(a.TEXTURE_2D,null))}init(e){this._gl=e,this.target=ke(e,{width:this.width,height:this.height,attachments:[{filter:e.LINEAR}]});let n=this._prog=De(e,su,lu,"ui");e.useProgram(n.program),e.uniform1i(n.loc.u_atlas,0),e.uniform2f(n.loc.u_viewSize,this.width,this.height),this._vao=e.createVertexArray(),this._vbo=e.createBuffer(),e.bindVertexArray(this._vao),e.bindBuffer(e.ARRAY_BUFFER,this._vbo),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,4,e.FLOAT,!1,Ka,0),e.vertexAttribDivisor(0,1),e.enableVertexAttribArray(1),e.vertexAttribPointer(1,4,e.FLOAT,!1,Ka,16),e.vertexAttribDivisor(1,1),e.enableVertexAttribArray(2),e.vertexAttribPointer(2,4,e.FLOAT,!1,Ka,32),e.vertexAttribDivisor(2,1),e.enableVertexAttribArray(3),e.vertexAttribPointer(3,4,e.UNSIGNED_BYTE,!0,Ka,48),e.vertexAttribDivisor(3,1),e.bindVertexArray(null),e.bindBuffer(e.ARRAY_BUFFER,null),this._tex=null,this._texH=0,this._dirty=!0}_uploadAtlas(){let e=this._gl;this._tex&&this._texH!==this._atlasH&&(e.deleteTexture(this._tex),this._tex=null),this._tex?(e.bindTexture(e.TEXTURE_2D,this._tex),e.texSubImage2D(e.TEXTURE_2D,0,0,0,Na,this._atlasH,e.RED,e.UNSIGNED_BYTE,this._atlas)):(this._tex=rn(e,{width:Na,height:this._atlasH,internalFormat:e.R8,format:e.RED,data:this._atlas}),this._texH=this._atlasH),this._dirty=!1}flush(){let e=this._gl,n=this._prog,r=this.target,a=this.count;return this.lastCount=a,!e||!n||!r||(r.bind(),e.disable(e.BLEND),e.clearColor(0,0,0,0),e.clear(e.COLOR_BUFFER_BIT),a===0)?0:(this._dirty&&this._uploadAtlas(),e.enable(e.BLEND),e.blendFunc(e.ONE,e.ONE_MINUS_SRC_ALPHA),e.useProgram(n.program),e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,this._tex),e.bindVertexArray(this._vao),e.bindBuffer(e.ARRAY_BUFFER,this._vbo),e.bufferData(e.ARRAY_BUFFER,this._cap*Ka,e.STREAM_DRAW),e.bufferSubData(e.ARRAY_BUFFER,0,this._u,0,a*c0),e.drawArraysInstanced(e.TRIANGLE_STRIP,0,4,a),e.bindVertexArray(null),e.disable(e.BLEND),a)}dispose(){let e=this._gl;e&&(this.target&&this.target.dispose(),this._prog&&e.deleteProgram(this._prog.program),this._vao&&e.deleteVertexArray(this._vao),this._vbo&&e.deleteBuffer(this._vbo),this._tex&&e.deleteTexture(this._tex),this.target=null,this._prog=null,this._vao=null,this._vbo=null,this._tex=null,this._gl=null)}}});function fu(t,e,n){let r=De(t,Ye,I1,"present"),a=r.loc;t.useProgram(r.program),t.uniform1i(a.u_final,0),t.uniform1i(a.u_ui,1),t.uniform2f(a.u_bufSize,n.width,n.height),t.uniform2f(a.u_viewSize,e.width,e.height);let i=rn(t,{width:1,height:1,data:new Uint8Array([0,0,0,0])}),s=new Float32Array(qe*2),o=new Float32Array(qe*2),l=new Float32Array(4),c=new Float32Array(2),f=new Float32Array([0,0,1]),u={scale:1,x:0,y:0,w:e.width,h:e.height,canvasW:0,canvasH:0,integer:!0};function h(m,d,g,y,M,z,x,p,b,w){t.disable(t.BLEND),t.useProgram(r.program),t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,m),t.activeTexture(t.TEXTURE1),t.bindTexture(t.TEXTURE_2D,d||i),l[0]=M,l[1]=z,l[2]=x,l[3]=p,t.uniform4fv(a.u_view,l),t.uniform2fv(a.u_frac,y),c[0]=b,c[1]=w,t.uniform2fv(a.u_shake,c),t.uniform3fv(a.u_zoom,f),t.uniform1i(a.u_clsCount,g.count),t.uniform1i(a.u_clsWorld,g.world),t.bindVertexArray(null),t.drawArrays(t.TRIANGLES,0,3)}return{layout:u,zoom:f,setZoom(m,d=e.width/2,g=e.height/2){let y=Math.min(8,Math.max(1,Math.round(+m||1))),M=e.width/y,z=e.height/y;f[2]=y,f[0]=y>1?Math.min(Math.floor(e.width-M),Math.max(0,Math.round(d-M/2))):0,f[1]=y>1?Math.min(Math.floor(e.height-z),Math.max(0,Math.round(g-z/2))):0},render(m,d,g,y,M,z,x,p,b){let w=z>0?z:Math.floor(Math.min(y/e.width,M/e.height));w<1&&(w=Math.min(y/e.width,M/e.height));let T=Number.isInteger(w),R=Math.round(e.width*w),_=Math.round(e.height*w),G=Math.floor((y-R)/2),I=Math.floor((M-_)/2);u.scale=w,u.x=G,u.y=I,u.w=R,u.h=_,u.canvasW=y,u.canvasH=M,u.integer=T;let B=w*f[2];for(let J=0;J<g.count*2;J++){let V=p?g.frac[J]:0;s[J]=T?Math.round(V*B)/B:V}t.bindFramebuffer(t.FRAMEBUFFER,null),t.viewport(0,0,y,M),t.disable(t.SCISSOR_TEST),t.clearBufferfv(t.COLOR,0,x),t.enable(t.SCISSOR_TEST),t.scissor(Math.max(0,G),Math.max(0,M-I-_),R,_);let W=b?b[0]:0,Z=b?b[1]:0;T&&(W=Math.round(W*w)/w,Z=Math.round(Z*w)/w),h(m,d,g,s,G,I,w,M,W,Z),t.disable(t.SCISSOR_TEST)},compose(m,d,g,y){y.bind(),h(m,d,g,o,0,0,1,0,0,0)},dispose(){t.deleteProgram(r.program),t.deleteTexture(i)}}}var I1,uu=Je(()=>{Vn();Cr();Ya();I1=`${In}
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
`});var Xr,u0,wa,qr=Je(()=>{fn();ua();ua();Xr=176,u0=192,wa=class{constructor(e,n){this.w=e|0,this.h=n|0,this.albedo=new Uint8Array(this.w*this.h*4),this.aux=new Uint8Array(this.w*this.h*4),this.zb=dn(zn.SURFACE),this.occ=0,this.emis=0,this.nx=128,this.ny=128,this.ztest=!0,this.mat=null,this.matId=0,this.ao=0,this.rejected=0,this.view=null}brush(e){return e.z!==void 0&&(this.zb=e.z>=ha?255:dn(e.z)),e.occ!==void 0&&(this.occ=e.occ&255),e.emis!==void 0&&(this.emis=e.emis&255),e.nx!==void 0&&(this.nx=Math.round(e.nx*127+128)),e.ny!==void 0&&(this.ny=Math.round(e.ny*127+128)),e.ztest!==void 0&&(this.ztest=e.ztest),e.mat!==void 0&&(this.matId=Va(e.mat)),e.ao!==void 0&&(this.ao=e.ao<0?0:e.ao>255?255:e.ao|0),(this.matId!==0||this.ao!==0)&&!this.mat&&(this.mat=new Uint8Array(this.w*this.h*2)),this}needMat(){return this.mat||(this.mat=new Uint8Array(this.w*this.h*2))}inside(e,n){return e>=0&&n>=0&&e<this.w&&n<this.h}has(e,n){return e>=0&&n>=0&&e<this.w&&n<this.h&&this.aux[(n*this.w+e)*4]!==0}zAt(e,n){return e>=0&&n>=0&&e<this.w&&n<this.h?this.aux[(n*this.w+e)*4]:0}colorAt(e,n){if(!this.inside(e,n))return 0;let r=(n*this.w+e)*4;return this.albedo[r]<<16|this.albedo[r+1]<<8|this.albedo[r+2]}isEdge(e,n,r,a){return this.has(e,n)&&!this.has(e+r,n+a)}matAt(e,n){return this.mat&&e>=0&&n>=0&&e<this.w&&n<this.h?this.mat[(n*this.w+e)*2]:0}aoAt(e,n){return this.mat&&e>=0&&n>=0&&e<this.w&&n<this.h?this.mat[(n*this.w+e)*2+1]:0}clearAbove(e,n,r=8){let a=0;for(;a<r&&!this.has(e,n-1-a);)a++;return a}put(e,n,r){if(e|=0,n|=0,e<0||n<0||e>=this.w||n>=this.h)return;let a=(n*this.w+e)*4,i=this.aux[a];if(this.ztest&&i!==0&&i<this.zb){this.rejected++;return}let s=this.albedo,o=this.aux;s[a]=r>>16&255,s[a+1]=r>>8&255,s[a+2]=r&255,s[a+3]=this.occ,o[a]=this.zb,o[a+1]=this.emis,o[a+2]=this.nx,o[a+3]=this.ny;let l=this.mat;l!==null&&(l[a>>1]=this.matId,l[(a>>1)+1]=this.ao)}tint(e,n,r){if(!this.has(e,n))return;let a=(n*this.w+e)*4;this.albedo[a]=r>>16&255,this.albedo[a+1]=r>>8&255,this.albedo[a+2]=r&255}setEmis(e,n,r){this.has(e,n)&&(this.aux[(n*this.w+e)*4+1]=r&255)}setNormal(e,n,r,a){if(!this.has(e,n))return;let i=(n*this.w+e)*4;this.aux[i+2]=Math.round(r*127+128),this.aux[i+3]=Math.round(a*127+128)}setMat(e,n,r){if(!this.has(e,n))return;let a=Va(r);a===0&&!this.mat||(this.needMat()[(n*this.w+e)*2]=a)}setAo(e,n,r,a=!1){if(!this.has(e,n))return;let i=r<0?0:r>255?255:r|0;if(i===0&&!this.mat)return;let s=this.needMat(),o=(n*this.w+e)*2+1;s[o]=a&&s[o]>i?s[o]:i}erase(e,n){if(!this.inside(e,n))return;let r=(n*this.w+e)*4;this.albedo[r]=this.albedo[r+1]=this.albedo[r+2]=this.albedo[r+3]=0,this.aux[r]=this.aux[r+1]=0,this.aux[r+2]=this.aux[r+3]=128,this.mat&&(this.mat[r>>1]=0,this.mat[(r>>1)+1]=0)}clear(){return this.albedo.fill(0),this.aux.fill(0),this.mat&&this.mat.fill(0),this}rect(e,n,r,a,i){e|=0,n|=0,r|=0,a|=0;let s=Math.max(0,e),o=Math.max(0,n),l=Math.min(this.w,e+r),c=Math.min(this.h,n+a);for(let f=o;f<c;f++)for(let u=s;u<l;u++)this.put(u,f,i);return this}hline(e,n,r,a){if(n<e){let i=e;e=n,n=i}for(let i=e|0;i<=(n|0);i++)this.put(i,r,a);return this}vline(e,n,r,a){if(r<n){let i=n;n=r,r=i}for(let i=n|0;i<=(r|0);i++)this.put(e,i,a);return this}line(e,n,r,a,i,s=1){if(!(s>=0&&s<=1024))throw new RangeError(`PixelBuf.line(x0, y0, x1, y1, color, width): width ${s} is not a px width (r.batch.line takes width, color; PixelBuf.line takes color, width)`);if(!Number.isFinite(e+n+r+a))throw new RangeError(`PixelBuf.line: endpoint not a finite number (${e}, ${n}) \u2192 (${r}, ${a})`);if(s>1.5)return this.capsule(e,n,r,a,s/2,s/2,i);e=Math.round(e),n=Math.round(n),r=Math.round(r),a=Math.round(a);let o=Math.abs(r-e),l=-Math.abs(a-n),c=e<r?1:-1,f=n<a?1:-1,u=o+l;for(;this.put(e,n,i),!(e===r&&n===a);){let h=2*u;h>=l&&(u+=l,e+=c),h<=o&&(u+=o,n+=f)}return this}disc(e,n,r,a){return this.ellipse(e,n,r,r,a)}ellipse(e,n,r,a,i){if(r<=0||a<=0)return this;if(!(r<=4096&&a<=4096))throw new RangeError(`PixelBuf.ellipse: radius ${Math.max(r,a)} (a colour passed as a size?)`);let s=Math.max(0,Math.floor(e-r)),o=Math.min(this.w-1,Math.ceil(e+r)),l=Math.max(0,Math.floor(n-a)),c=Math.min(this.h-1,Math.ceil(n+a));for(let f=l;f<=c;f++)for(let u=s;u<=o;u++){let h=(u+.5-e)/r,m=(f+.5-n)/a;h*h+m*m<=1&&this.put(u,f,i)}return this}ellipseRot(e,n,r,a,i,s){if(r<=0||a<=0)return this;let o=Math.cos(i),l=Math.sin(i);if(!(r<=4096&&a<=4096))throw new RangeError(`PixelBuf.ellipseRot: radius ${Math.max(r,a)} (a colour passed as a size?)`);let c=Math.sqrt(r*r*o*o+a*a*l*l),f=Math.sqrt(r*r*l*l+a*a*o*o),u=Math.max(0,Math.floor(n-f)),h=Math.min(this.h-1,Math.ceil(n+f)),m=Math.max(0,Math.floor(e-c)),d=Math.min(this.w-1,Math.ceil(e+c));for(let g=u;g<=h;g++)for(let y=m;y<=d;y++){let M=y+.5-e,z=g+.5-n,x=(M*o+z*l)/r,p=(-M*l+z*o)/a;x*x+p*p<=1&&this.put(y,g,s)}return this}paintRotated(e,n,r,a,i,s){let o=Math.cos(r),l=Math.sin(r),c=Math.abs(a*o)+Math.abs(i*l),f=Math.abs(a*l)+Math.abs(i*o),u=Math.max(0,Math.floor(e-c)),h=Math.min(this.w-1,Math.ceil(e+c)),m=Math.max(0,Math.floor(n-f)),d=Math.min(this.h-1,Math.ceil(n+f));for(let g=m;g<=d;g++)for(let y=u;y<=h;y++){let M=y+.5-e,z=g+.5-n,x=M*o+z*l,p=-M*l+z*o;if(x<-a||x>a||p<-i||p>i)continue;let b=s(x,p,y,g);b>=0&&this.put(y,g,b)}return this}capsule(e,n,r,a,i,s,o){let l=Math.max(i,s);if(!(l<=4096))throw new RangeError(`PixelBuf.capsule: radius ${l} (a colour passed as a size?)`);let c=Math.max(0,Math.floor(Math.min(e,r)-l)),f=Math.min(this.w-1,Math.ceil(Math.max(e,r)+l)),u=Math.max(0,Math.floor(Math.min(n,a)-l)),h=Math.min(this.h-1,Math.ceil(Math.max(n,a)+l)),m=r-e,d=a-n,g=m*m+d*d||1e-6;for(let y=u;y<=h;y++)for(let M=c;M<=f;M++){let z=M+.5-e,x=y+.5-n,p=(z*m+x*d)/g;p=p<0?0:p>1?1:p;let b=z-m*p,w=x-d*p,T=i+(s-i)*p;b*b+w*w<=T*T&&this.put(M,y,o)}return this}poly(e,n){let r=e.length;if(r<3)return this;let a=1/0,i=-1/0;for(let c of e)c[1]<a&&(a=c[1]),c[1]>i&&(i=c[1]);let s=Math.max(0,Math.floor(a)),o=Math.min(this.h-1,Math.ceil(i)),l=[];for(let c=s;c<=o;c++){let f=c+.5;l.length=0;for(let u=0,h=r-1;u<r;h=u++){let m=e[u][1],d=e[h][1];(m<=f&&d>f||d<=f&&m>f)&&l.push(e[u][0]+(f-m)/(d-m)*(e[h][0]-e[u][0]))}l.sort((u,h)=>u-h);for(let u=0;u+1<l.length;u+=2){let h=Math.ceil(l[u]-.5),m=Math.floor(l[u+1]-.5);for(let d=h;d<=m;d++)this.put(d,c,n)}}return this}tri(e,n,r,a,i,s,o){return this.poly([[e,n],[r,a],[i,s]],o)}strip(e,n,r){let a=e.length;for(let i=0;i+1<a;i++){let s=i/(a-1),o=(i+1)/(a-1),l=typeof n=="function"?n(s):n,c=typeof n=="function"?n(o):n,f=typeof r=="function"?r(s,e[i][0],e[i][1]):r;l<=1.5&&c<=1.5?this.line(e[i][0],e[i][1],e[i+1][0],e[i+1][1],f,1):this.capsule(e[i][0],e[i][1],e[i+1][0],e[i+1][1],l/2,c/2,f)}return this}paintRect(e,n,r,a,i){let s=Math.max(0,e|0),o=Math.max(0,n|0),l=Math.min(this.w,e+r|0),c=Math.min(this.h,n+a|0);for(let f=o;f<c;f++)for(let u=s;u<l;u++){let h=i(u,f);h>=0&&this.put(u,f,h)}return this}recolorRect(e,n,r,a,i){let s=Math.max(0,e|0),o=Math.max(0,n|0),l=Math.min(this.w,e+r|0),c=Math.min(this.h,n+a|0),f=this.albedo,u=this.aux,h=this.w;for(let m=o;m<c;m++)for(let d=s;d<l;d++){let g=(m*h+d)*4;if(u[g]===0)continue;let y=i(d,m,f[g]<<16|f[g+1]<<8|f[g+2]);y>=0&&(f[g]=y>>16&255,f[g+1]=y>>8&255,f[g+2]=y&255)}return this}computeNormals(e,n,r,a,i=2,s=10){let o=Math.max(0,e|0),l=Math.max(0,n|0),c=Math.min(this.w,e+r|0),f=Math.min(this.h,n+a|0),u=this.aux,h=this.w,m=this.h;for(let d=l;d<f;d++)for(let g=o;g<c;g++){let y=(d*h+g)*4,M=u[y];if(M===0)continue;let z=0,x=0;for(let b=-i;b<=i;b++)for(let w=-i;w<=i;w++){if(w===0&&b===0)continue;let T=g+w,R=d+b,_=!0;if(T>=0&&R>=0&&T<h&&R<m){let G=u[(R*h+T)*4];_=G===0||G>M+s}if(_){let G=1/Math.hypot(w,b);z+=w*G*G,x+=b*G*G}}let p=Math.hypot(z,x);if(p>1e-4){let b=Math.min(1,p/i)/p;u[y+2]=Math.round(z*b*127+128),u[y+3]=Math.round(x*b*127+128)}}return this}blit(e,n,r,a={}){let i=!!a.flipX,s=a.zShift|0,o=e.mat,l=o?this.needMat():this.mat;for(let c=0;c<e.h;c++){let f=c+r;if(!(f<0||f>=this.h))for(let u=0;u<e.w;u++){let h=(i?e.w-1-u:u)+n;if(h<0||h>=this.w)continue;let m=(c*e.w+u)*4,d=e.aux[m];if(d===0)continue;let g=Math.max(1,Math.min(255,d+s)),y=(f*this.w+h)*4,M=this.aux[y];M!==0&&M<g||(this.albedo[y]=e.albedo[m],this.albedo[y+1]=e.albedo[m+1],this.albedo[y+2]=e.albedo[m+2],this.albedo[y+3]=e.albedo[m+3],this.aux[y]=g,this.aux[y+1]=e.aux[m+1],this.aux[y+2]=i?256-e.aux[m+2]:e.aux[m+2],this.aux[y+3]=e.aux[m+3],l&&(l[y>>1]=o?o[m>>1]:0,l[(y>>1)+1]=o?o[(m>>1)+1]:0))}}return this}toLayer(e,n,r=[1,1],a=0,i=0){let s={name:e,z:n,parallax:r,x:a,y:i,width:this.w,height:this.h,albedo:this.albedo,aux:this.aux};return this.mat&&(s.mat=this.mat),s}}});function mu(t,e,n,r,a,i,s,o,l,c){if(r=Math.max(0,r|0),a=Math.max(0,a|0),i=Math.min(e,i|0),s=Math.min(n,s|0),i<=r||s<=a)return 0;let f=Xr-24,u=Xr+24,h=0;for(let m=a;m<s;m++)for(let d=r,g=(m*e+r)*2+1;d<i;d++,g+=2)t[g]<128&&(t[g]=0);for(let m=0;m<2;m++){let d=m===0,g=d?a:r,y=d?s:i,M=Math.max(0,(d?r:a)-o-1),z=Math.min(d?e:n,(d?i:s)+o+1),x=d?r:a,p=d?i:s,b=d?2:2*e;for(let w=g;w<y;w++){let T=-1,R=0;for(let _=M,G=d?(w*e+M)*2:(M*e+w)*2;_<z;_++,G+=b){let I=t[G+1];if(I<128)continue;let B=t[G],W=I>=f&&I<=u&&B>=l&&B<=c;if(W&&T>=0&&_-T>1&&_-T-1<=o)for(let Z=Math.max(T+1,x),J=G-(_-Z)*b;Z<_&&Z<p;Z++,J+=b){let V=t[J];t[J+1]!==wi&&Math.abs(V-B)<=du&&Math.abs(V-R)<=du&&(t[J+1]=wi,h++)}W?(T=_,R=B):T=-1}}}return h}function yu(t){let e=Math.min(1,Math.max(0,t))*10,n=Math.min(9,Math.floor(e));return d0[n]+(d0[n+1]-d0[n])*(e-n)}function x0(t,e,n){let r=Ve(n.viewWidth||n.width-2,n.viewHeight||n.height-2),a=n.depth||xn,i=U1(a),s=Fs(a),o=pu(r),l=D1(r),c=Math.ceil((a.playMin-.004)*255),f=Math.floor((a.playMax+.02)*255),u=a.bgStart-.02,h=a.bgStart+.01,m=[a.Z.WALL+.015,a.bgStart],d=ke(t,{width:n.width,height:n.height,attachments:[{filter:t.NEAREST}]}),g=ke(t,{width:n.width,height:n.height,attachments:[{internalFormat:t.RG8,format:t.RG,type:t.UNSIGNED_BYTE,filter:t.NEAREST}]}),y=De(t,Ye,j1(i,o),"sun.dilate"),M=De(t,Ye,B1(i,o),"sun.mapDilate"),z={},x="high",p={internalFormat:t.RG8,format:t.RG,type:t.UNSIGNED_BYTE,filter:t.NEAREST},b=Math.min(e&&e.maxTextureSize||4096,8192),w=null,T=null,R=0,_=0,G=0,I=0,B=!1,W=NaN,Z=NaN,J=16,V=new Int32Array(J*4),q=0,H=new Int32Array([0,0,-1,-1]),v=rn(t,{width:1,height:1,data:new Uint8Array([0,0]),...p}),A={u_gAlbedo:{tex:null,unit:0},u_gAux:{tex:null,unit:1},u_mapOcc:{tex:v,unit:2},u_mapRect:H,u_toLight:new Float32Array(2)},E={u_map:{tex:null,unit:0},u_toLight:A.u_toLight},F={u_gAux:{tex:null,unit:0},u_occ:{tex:g.tex[0],unit:1},u_map:{tex:v,unit:2},u_mapOcc:{tex:v,unit:3},u_mapRect:H,u_camera:new Float32Array(2),u_toLight:A.u_toLight,u_shadow:new Float32Array(4),u_range:new Float32Array(4),u_strength:1,u_clampZ:a.Z.HERO,u_cookie:new Float32Array(4),u_drift:new Float32Array(4),u_cast:new Float32Array(4),u_soak:new Float32Array(2),u_castFar:new Float32Array(3),u_castTop:192,u_form:new Float32Array(2),u_formRun:hu,u_actor:1e4,u_cloud:new Float32Array(4),u_clsScroll:new Int32Array(qe*2),u_clsPar:new Float32Array(qe*2).fill(1),u_clsZ:new Float32Array(qe).fill(-10),u_clsWorld:0,u_clsSky:-1,u_clsCount:1},X=new Float32Array(qe).fill(-10),j=new Float32Array(qe*2).fill(1),P=new Int32Array(qe*2),Y=k=>{let L=k in h0?k:"high";return z[L]||(z[L]=De(t,Ye,X1(h0[L],L==="low"?1:2,a,o),"sun."+L))};return Y(x),{render(k){let L=k.env||{},O=L.sun||{},$=O.cookie||{},at=O.cast||q1;if(t.disable(t.BLEND),t.disable(t.DEPTH_TEST),t.disable(t.SCISSOR_TEST),t.disable(t.CULL_FACE),t.disable(t.STENCIL_TEST),t.colorMask(!0,!0,!0,!0),O.enabled===!1||!k.gAux)return d.bind(),t.clearColor(1,1,1,1),t.clear(t.COLOR_BUFFER_BIT),t.bindFramebuffer(t.FRAMEBUFFER,null),d.tex[0];let Mt=O.dir||H1,St=+Mt[0]||0,Nt=+Mt[1]||0,It=Math.hypot(St,Nt);It<1e-6?(St=0,Nt=1):(St/=It,Nt/=It),F.u_toLight[0]=-St,F.u_toLight[1]=-Nt;let At=k.camera;F.u_camera[0]=At?Math.floor(At.x):0,F.u_camera[1]=At?Math.floor(At.y):0;let tt=Qe(O.shadowLength,90*r),zt=O.farFade||m;F.u_shadow[0]=tt,F.u_shadow[1]=Qe(O.bias,.012),F.u_shadow[2]=Qe(O.slack,.75),F.u_shadow[3]=Math.max(0,Qe(O.softness,.5)),F.u_range[0]=Qe(O.maxDist,48*r),F.u_range[1]=Qe(O.casterMin,.24),F.u_range[2]=Math.min(Qe(zt[0],m[0]),u),F.u_range[3]=Math.min(Math.max(Qe(zt[1],m[1]),F.u_range[2]+.001),h),F.u_clampZ=Qe(O.casterClamp,a.Z.HERO),F.u_strength=tt>0?Math.min(1,Math.max(0,Qe(O.shadowStrength,1))):0;let rt=at.enabled!==!1&&!!k.gAlbedo,dt=at.soak||G1;F.u_cast[0]=rt?Math.min(xu*o,Math.max(0,Qe(at.dist,160*r))):0,F.u_cast[1]=Math.min(1,Math.max(0,Qe(at.floor,.2))),F.u_cast[2]=Math.max(0,Qe(at.spread,.06)),F.u_cast[3]=Math.min(1,Math.max(0,Qe($.far,0))),F.u_soak[0]=Math.max(0,Qe(dt[0],2.5)),F.u_soak[1]=Math.max(F.u_soak[0],Qe(dt[1],6));let vt=at.near||$1;F.u_castFar[0]=Math.min(1,Math.max(F.u_cast[1],Qe(at.floorFar,.55))),F.u_castFar[1]=Math.max(0,Qe(vt[0],40*r)),F.u_castFar[2]=Math.max(F.u_castFar[1],Qe(vt[1],88*r)),F.u_castTop=Math.max(0,Math.min(F.u_cast[0],Qe(at.topDist,F.u_cast[0]))),F.u_form[0]=Math.max(0,Math.min(F.u_cast[0],Qe(at.casterDist,48*r))),F.u_form[1]=at.self===!1?1:0,F.u_formRun=Math.max(0,Qe(at.casterThrow,typeof at.casterDist=="number"?0:hu)),F.u_actor=Math.max(0,Qe(at.actorDist,1e4));let kt=Math.max(4,Qe($.scale,140*r)),$t=Math.min(.98,Math.max(.02,Qe($.coverage,.55))),xt=Qe($.fps,12),Gt=+k.time||0,K=xt>0?Math.floor(Gt*xt)/xt:Gt,lt=$.wind||W1,ht=Math.hypot(lt[0],lt[1])||1,ct=na(L,Qe($.speed,0))*K/kt;F.u_cookie[0]=1/kt,F.u_cookie[1]=Math.min(1,Math.max(0,Qe($.contrast,0))),F.u_cookie[2]=.5+(.5-$t)*.55,F.u_cookie[3]=.004+.03*Math.max(0,Qe($.softness,.5)),F.u_drift[0]=-(lt[0]/ht)*ct,F.u_drift[1]=-(lt[1]/ht)*ct,F.u_drift[2]=lt[1]/ht*ct*.6+11.3,F.u_drift[3]=-(lt[0]/ht)*ct*.45+4.7;let ot=$.kind==="cloud";if(F.u_cloud[0]=ot?1:0,ot){let jt=na(L,Qe($.speed,0))*Gt;F.u_cookie[2]=yu($t),F.u_cloud[1]=Math.min(8,Math.max(.25,Qe($.aspect,1.5))),F.u_cloud[2]=Math.min(8,Math.max(.25,Qe($.farAspect,3))),F.u_cloud[3]=.03*Math.max(0,Qe($.softness,.5)),F.u_drift[0]=lt[0]/ht*jt,F.u_drift[1]=lt[1]/ht*jt;let nt=k.cls;nt?(F.u_clsScroll=nt.scroll,F.u_clsPar=nt.par,F.u_clsZ=nt.z,F.u_clsWorld=nt.world,F.u_clsSky=nt.sky,F.u_clsCount=nt.count):(P[0]=F.u_camera[0]-1,P[1]=F.u_camera[1]-1,F.u_clsScroll=P,F.u_clsPar=j,F.u_clsZ=X,F.u_clsWorld=0,F.u_clsSky=-1,F.u_clsCount=1)}let ft=!!w&&!!T;if(ft&&T&&(B||W!==F.u_toLight[0]||Z!==F.u_toLight[1]))B=!1,q=0,W=F.u_toLight[0],Z=F.u_toLight[1],E.u_map.tex=w,T.bind(),M.use(),M.set(E),je(t);else if(ft&&T&&q>0){E.u_map.tex=w,T.bind(),M.use(),M.set(E),t.enable(t.SCISSOR_TEST);for(let jt=0;jt<q;jt++){let nt=Math.max(0,V[jt*4]-o),Pt=Math.max(0,V[jt*4+1]-o),N=Math.min(R,V[jt*4]+V[jt*4+2]+o),U=Math.min(_,V[jt*4+1]+V[jt*4+3]+o);N<=nt||U<=Pt||(t.scissor(nt,Pt,N-nt,U-Pt),je(t))}t.disable(t.SCISSOR_TEST),q=0}H[0]=F.u_camera[0]-1-G,H[1]=F.u_camera[1]-1-I,H[2]=ft?R-1:-1,H[3]=ft?_-1:-1;let mt=ft&&T?T.tex[0]:v;F.u_cast[0]>.5&&(A.u_gAlbedo.tex=k.gAlbedo,A.u_gAux.tex=k.gAux,A.u_mapOcc.tex=mt,g.bind(),y.use(),y.set(A),je(t)),F.u_gAux.tex=k.gAux,F.u_map.tex=ft?w:v,F.u_mapOcc.tex=mt,d.bind();let wt=Y(k.quality||x);return wt.use(),wt.set(F),je(t),t.activeTexture(t.TEXTURE3),t.bindTexture(t.TEXTURE_2D,null),t.activeTexture(t.TEXTURE2),t.bindTexture(t.TEXTURE_2D,null),t.activeTexture(t.TEXTURE1),t.bindTexture(t.TEXTURE_2D,null),t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,null),t.bindFramebuffer(t.FRAMEBUFFER,null),d.tex[0]},setCasterMap(k,L=0,O=0,$=0,at=0){return!k||!(L>0&&O>0)||L>b||O>b||k.length<L*O*2?(w&&t.deleteTexture(w),T&&T.dispose(),w=null,T=null,R=_=0,!1):(mu(k,L,O,0,0,L,O,l,c,f),t.pixelStorei(t.UNPACK_ALIGNMENT,1),!w||!T||L!==R||O!==_?(w&&t.deleteTexture(w),T&&T.dispose(),w=rn(t,{width:L,height:O,data:k,...p}),T=ke(t,{width:L,height:O,attachments:[p]}),R=L,_=O):(t.bindTexture(t.TEXTURE_2D,w),t.texSubImage2D(t.TEXTURE_2D,0,0,0,L,O,t.RG,t.UNSIGNED_BYTE,k)),t.pixelStorei(t.UNPACK_ALIGNMENT,4),t.bindTexture(t.TEXTURE_2D,null),t.bindFramebuffer(t.FRAMEBUFFER,null),G=$|0,I=at|0,B=!0,!0)},updateCasterMap(k,L,O,$,at,Mt){if(!w||!T||L!==R||!k||k.length<R*_*2)return!1;if(Math.min(R,(O|0)+(at|0))<=Math.max(0,O|0)||Math.min(_,($|0)+(Mt|0))<=Math.max(0,$|0))return!0;let St=Math.max(0,(O|0)-l),Nt=Math.max(0,($|0)-l),It=Math.min(R,(O|0)+(at|0)+l),At=Math.min(_,($|0)+(Mt|0)+l);return mu(k,R,_,St,Nt,It,At,l,c,f),t.bindTexture(t.TEXTURE_2D,w),t.pixelStorei(t.UNPACK_ALIGNMENT,1),t.pixelStorei(t.UNPACK_ROW_LENGTH,R),t.pixelStorei(t.UNPACK_SKIP_PIXELS,St),t.pixelStorei(t.UNPACK_SKIP_ROWS,Nt),t.texSubImage2D(t.TEXTURE_2D,0,St,Nt,It-St,At-Nt,t.RG,t.UNSIGNED_BYTE,k),t.pixelStorei(t.UNPACK_ROW_LENGTH,0),t.pixelStorei(t.UNPACK_SKIP_PIXELS,0),t.pixelStorei(t.UNPACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_ALIGNMENT,4),t.bindTexture(t.TEXTURE_2D,null),q>=J?B=!0:(V[q*4]=St,V[q*4+1]=Nt,V[q*4+2]=It-St,V[q*4+3]=At-Nt,q++),!0},objZByte:s,get hasCasterMap(){return!!w},setQuality(k){x=k in h0?k:"high",Y(x)},get occluderTexture(){return g.tex[0]},dispose(){d.dispose(),g.dispose(),w&&t.deleteTexture(w),T&&T.dispose(),t.deleteTexture(v),t.deleteProgram(y.program),t.deleteProgram(M.program);for(let k in z)t.deleteProgram(z[k].program)}}}var h0,pu,xu,Mi,hu,Fs,O1,cr,N1,p0,wi,du,D1,P1,d0,m0,C1,U1,B1,j1,X1,q1,G1,$1,H1,W1,Qe,y0=Je(()=>{Vn();fn();Oa();fe();qr();Cr();Ya();h0={high:16,med:12,low:8},pu=t=>Math.min(16,Math.max(4,Math.round(8*t))),xu=24,Mi=16,hu=1,Fs=t=>Math.round(t.Z.SURFACE*255)+1,O1=Fs(xn),cr=t=>Number.isInteger(t)?t.toFixed(1):String(t),N1=(Xr-24)/255,p0=(Xr+24)/255,wi=64,du=8,D1=t=>Math.min(48,Math.max(6,Math.round(24*t)));P1=(Xr+u0)/2/255,d0=[.95,.688,.627,.579,.537,.497,.458,.416,.369,.308,.06];m0=t=>`(${t} > ${cr((wi-24)/255)} && ${t} < ${cr((wi+24)/255)})`,C1=`
float parallaxOf(float z) { return PARALLAX_OF(z); }`,U1=t=>`z >= ${cr(t.playMin-.004)} && z <= ${cr(t.playMax+.02)}`,B1=(t,e)=>`#version 300 es
precision highp float; precision highp int; precision highp sampler2D;
uniform sampler2D u_map;     // world px: r = z byte, g = occluder opacity (${wi} / 255: a slot)
uniform vec2 u_toLight;
out vec4 o_color;
// x = what casts at q (a solid's opacity; a slot as a form caster), y = what is there (a solid's opacity, the slot mark, 0)
vec2 castAt(ivec2 q) {
  vec2 t = texelFetch(u_map, q, 0).rg;
  float z = t.r;
  if (t.g >= 0.5) { float a = (${t}) ? t.g : 0.0; return vec2(a, a); }
  return ${m0("t.g")} ? vec2(${cr(Xr/255)}, t.g) : vec2(0.0);
}
void main() {
  ivec2 ip = ivec2(gl_FragCoord.xy), hi = textureSize(u_map, 0) - 1;
  vec2 own = castAt(ip);
  float m = own.x;
  for (int j = 1; j < ${e}; j++) {
    if (m > ${cr(p0)}) break;
    m = max(m, castAt(clamp(ip + ivec2(floor(u_toLight * float(j) + 0.5)), ivec2(0), hi)).x);
  }
  o_color = vec4(m, own.y, 0.0, 1.0);
}`,j1=(t,e)=>`#version 300 es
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
    if (m > ${cr(p0)}) break;
    m = max(m, solidAt(ip + ivec2(floor(u_toLight * float(j) + 0.5)), hi));
  }
  o_color = vec4(m, own, 0.0, 1.0);
}`,X1=(t,e,n,r)=>`#version 300 es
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

${C1}
${da}
uniform ivec2 u_clsScroll[MAX_CLS];   // per scroll class: layer px = buffer px + scroll
uniform vec2  u_clsPar[MAX_CLS];      // per scroll class: parallax
// a solid of the masks that keeps its own light (the OCC_CAST band of occluder opacity, or every solid)
bool isForm(float v) { return v > 0.5 && (u_form.y > 0.5 || (v > ${cr(N1)} && v < ${cr(p0)})); }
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
  if (occAt(q + ivec2(floor(u_toLight * a + 0.5)), hi).y > ${cr(P1)}) return true;   // a cover: the plain sweep
  float need = d / u_formRun;
  if (need <= 1.0) return true;
  float st = max(1.0, ceil(need / ${cr(Mi)}));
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
  for (int i = 0; i < ${xu}; i++) {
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
  bool castOn = u_cast.x > 0.5 && z >= u_range.y && z <= ${cr(n.Z.WALL+.04)};      // wall relief included
  // a slab's own face: a solid the frame drew, or the scene's solid when this pixel IS the scene's pixel (an actor
  // standing in front of a solid is a free receiver)
  bool solid = castOn && texelFetch(u_occ, ip, 0).g > 0.5;
  if (castOn && !solid && u_mapRect.z >= 0) {
    ivec2 rq = clamp(ip + u_mapRect.xy, ivec2(0), u_mapRect.zw);
    float rz = texelFetch(u_map, rq, 0).r;
    // (an object-owned solid is stamped with its own z byte: whatever the frame drew there is that object's face)
    solid = texelFetch(u_mapOcc, rq, 0).g > 0.5 && (abs(rz - z) < 0.003 || abs(rz * 255.0 - ${cr(Fs(n))}) < 0.5);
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
      vec2 cp = lp + u_toLight * (z - ${cr(n.Z.SURFACE)}) * u_shadow.x;
      ck = mix(1.0, cookie(cp), ckAmt);
    }
  }
  o_color = vec4(lit * ck, lit, ck, 1.0);
}`;q1=Object.freeze({}),G1=[2.5,6],$1=[40,88],H1=[.35,.94],W1=[1,.25],Qe=(t,e)=>typeof t=="number"&&Number.isFinite(t)?t:e});function Mu(t){return`#version 300 es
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
`}var wu,gu,bu,_u,vu,ku,Au,Tu,Su,Eu,M0,zu,Lu,Fu,To,Ru,Iu,Ou=Je(()=>{wu=`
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
`,gu=`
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
`,bu=`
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
`,_u=`
uniform sampler2D u_surf;
uniform sampler2D u_vol;
out uvec4 o_seed;
void main() {
  ivec2 p = ivec2(gl_FragCoord.xy);
  bool solid = texelFetch(u_surf, p, 0).a >= 0.5;
  bool emit = abs(texelFetch(u_vol, p, 0).a) > ALPHA_MIN;
  o_seed = uvec4(solid ? 0x80u : 0u, 0u, emit ? 64u : 0u, 64u);
}
`,vu=`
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
`,ku=`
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
`,Au=`
uniform sampler2D u_c0;       // half-res fluence, LINEAR
#ifdef DIR
uniform sampler2D u_c0dir;    // half-res direction, LINEAR
layout(location = 1) out vec4 o_dir;
#endif
uniform vec2 u_par;
uniform vec2 u_c0Inv;         // 1 / half-res size
${wu}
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
`,Tu=`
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
`,Su=`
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
`,Eu=`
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
`,zu=`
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
`,Lu=`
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
`,Fu=`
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
${wu}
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
`,To=32,Ru=`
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
`,Iu=`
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
`});function Is(t,e,n,r={}){let a=Math.max(16,n.width|0),i=Math.max(16,n.height|0),s=!!e.floatTargets,o={...Dr(t,e),filter:t.LINEAR},l={internalFormat:t.RGBA8UI,format:t.RGBA_INTEGER,type:t.UNSIGNED_BYTE},c=Mu(s),f=s?`#define DIR
`:"",u=r.cellPx===2?2:1,h=u===2?`#define COV
`:"",m=0,d=a,g=i,y=1,M={};function z(et,Ot,Ht="",Zt="scene"){let Jt=M[et];if(Jt)return Jt;Jt=De(t,Ye,c+Ht+Ot,"gi."+et),Jt.use();for(let he in an)Jt.loc[he]!=null&&t.uniform1i(Jt.loc[he],an[he]);return Jt.sizeInt=/uniform ivec2 u_size/.test(Ot),Jt.space=Zt,Jt.sizeEpoch=0,M[et]=Jt,Jt}function x(et){if(et.use(),et.sizeEpoch===y)return;et.sizeEpoch=y;let Ot=et.space==="buf"?a:d,Ht=et.space==="buf"?i:g;et.loc.u_size!=null&&(et.sizeInt?t.uniform2i(et.loc.u_size,Ot,Ht):t.uniform2f(et.loc.u_size,Ot,Ht)),et.loc.u_invSize!=null&&t.uniform2f(et.loc.u_invSize,1/Ot,1/Ht)}function p(et,Ot){t.activeTexture(t.TEXTURE0+et),t.bindTexture(t.TEXTURE_2D,Ot)}let b={internalFormat:t.RG16F,format:t.RG,type:t.HALF_FLOAT,filter:t.LINEAR},w=ke(t,{width:a,height:i,attachments:s?[o,b]:[o]}),T=rn(t,{width:1,height:1,data:new Uint8Array([128,128,128,255])}),R=Math.ceil(a/2)+1,_=Math.ceil(i/2)+1,G=null,I=null,B=null,W=z("prep",gu,h),Z=z("seed",_u),J=z("jfa",Su),V=z("dist",Eu);function q(){return G||(G={prep:ke(t,{width:d,height:g,attachments:[o,o]}),vol2:null,jfa:[ke(t,{width:d,height:g,attachments:[l]}),ke(t,{width:d,height:g,attachments:[l]})],field:ke(t,{width:d,height:g,attachments:[{filter:t.LINEAR}]})},nt++,mt="",ne.live.includes("shared")||ne.live.push("shared"),G)}function H(){G&&(G.prep.dispose(),G.vol2&&G.vol2.dispose(),G.jfa[0].dispose(),G.jfa[1].dispose(),G.field.dispose(),G=null,mt="")}let v={},A={},E={};function F(et){return E[et]||(E[et]=A[et]||{...w0[et],...r.tiers&&r.tiers[et]})}function X(et){return v[et]||j(et)}function j(et){let Ot=F(et),Ht=oe=>Ot.sp&&Ot.sp[oe]>0?Ot.sp[oe]|0:Ot.s0*(1<<oe),Zt=Ot.altFrom!=null?Math.max(1,Ot.altFrom|0):99,Jt=String(Ot.fix),he=Jt==="bilinear"?0:/^bilinear:\d+$/.test(Jt)?+Jt.slice(9):99,ue=/^bilinear<\d+$/.test(Jt)?+Jt.slice(9):0,ye=oe=>oe>=he||oe<ue,Yt=oe=>Ot.L0*(Math.pow(4,oe+1)-1)/3,$e=oe=>Ot.overlap*Ht(oe+1),ce=[];for(let oe=0;oe<Ot.n;oe++){let Ut=Ht(oe),Te=1<<oe,re=oe===Ot.n-1,sn=Ut===1?a:Math.ceil(a/Ut)+1,An=Ut===1?i:Math.ceil(i/Ut)+1,Pn=oe<=1&&s,Gn=oe===0&&s&&Ot.n>1,yn=ye(oe)&&!re,_n=oe>0&&ye(oe-1),un="casc"+(re?"T":"")+(Pn?"D":"")+(Gn?"U":"")+(yn?"B":"");ce.push({c:oe,s:Ut,T:Te,nx:sn,ny:An,top:re,tw:sn*Te,th:An*Te,shift:Ut===1?0:-.5,maxReloc:Ut===1?0:.75*Ut,t0:oe===0?0:Yt(oe-1),tB:Yt(oe),t1:re?1e9:Yt(oe)+$e(oe),bfix:yn,winA:oe===0||_n?[-1e6,1]:[Yt(oe-1),1/$e(oe-1)],winB:re||yn?[1e9,1]:[Yt(oe),1/$e(oe)],angStep:Math.PI*2/Math.pow(4,oe+1),rays:Math.pow(4,oe+1),minStep:Ot.minStep[Math.min(oe,Ot.minStep.length-1)],maxSteps:Ot.maxSteps[Math.min(oe,Ot.maxSteps.length-1)],prog:z(un+(oe===0?"0":""),Lu,(re?`#define TOP
`:"")+(oe===0?`#define C0
`:"")+(Pn?`#define DIR
`:"")+(Gn?`#define UDIR
`:"")+(yn?`#define BFIX
`:"")),pad:oe===0?rr/Ut:0,target:ke(t,{width:sn*Te+(oe===0?rr/Ut:0),height:An*Te+(oe===0?rr/Ut:0),attachments:Pn?[o,oe===0?o:b]:[o]}),link:re?null:ke(t,{width:sn,height:An,attachments:[{}]}),lx:0,ly:0,valid:!1,linkEpoch:0,per:Math.max(1,(Ot.per&&Ot.per[oe])|0||(oe>=Zt?2:1)),ph:Ot.ph&&Ot.ph[oe]!=null?Ot.ph[oe]|0:oe&1,perM:Ot.perMove?Math.max(1,Ot.perMove[oe]|0):0,phM:Ot.phMove&&Ot.phMove[oe]!=null?Ot.phMove[oe]|0:oe&1,U:null})}for(let oe=0;oe<Ot.n;oe++){let Ut=ce[oe],Te=oe+1<Ot.n?ce[oe+1]:null;Ut.U=new Float32Array([Ut.t0,Ut.t1,Ut.winA[0],Ut.winA[1],Ut.winB[0],Ut.winB[1],Ut.angStep,Ut.minStep,.5+.25*Ut.minStep,Ut.tB,Te?1/Te.tw:0,Te?1/Te.th:0,Ut.maxReloc,Ut.s])}for(let oe of ce[0].target.tex)t.bindTexture(t.TEXTURE_2D,oe),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR_MIPMAP_LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAX_LEVEL,Math.round(Math.log2(rr/ce[0].s))),t.generateMipmap(t.TEXTURE_2D);let mn=ce[0].s!==1,Be={name:et,def:Ot,casc:ce,altFrom:Zt,moveAt:Ot.perMove?Math.max(0,+Ot.moveAt||0):0,jfa:Ot.reach===31?Z1:Nu,reach:Ot.reach===31?31.75:63.75,visTest:Ot.visTest!=null?!!Ot.visTest:!0,pLink:z("link",zu),pWide:Ot.wide?z("volwide",bu):null,pFinal:z("final"+(mn?"H":""),Fu,f+(mn?`#define HALF
`:"")),lastUsed:ht};return v[et]=Be,ne.live.includes(et)||ne.live.push(et),Be}function P(et){let Ot=v[et];if(Ot){for(let Ht of Ot.casc)Ht.target.dispose(),Ht.link&&Ht.link.dispose();delete v[et],mt===et&&(mt="")}}let Y=null,k=0;function L(){if(Y)return Y;let et=ke(t,{width:R,height:_,attachments:[{...Dr(t,e),filter:t.NEAREST},{}]}),Ot=Is(t,e,{width:R,height:_},{cellPx:2,quality:"high",tiers:{high:F("med").sub||{}}});return z("halfDown",ku,"","buf"),z("halfUp",Au,f,"buf"),Y={down:et,pass:Ot,ctx:{gl:t,caps:e,scene:null,gAlbedo:null,env:null,time:0,camera:{x:0,y:0},quality:"high",timer:null,lights:null,fieldStatic:!1,sceneStatic:!1,sceneEmpty:!1,giFull:!1,skyScale:1,guard:0,sceneWide:null,gAlbedoWide:null}},ne.live.includes("half")||ne.live.push("half"),Y}function O(){Y&&(Y.down.dispose(),Y.pass.dispose(),Y=null)}let $=et=>et==="med"&&F("med").half===!0;function at(et,Ot,Ht,Zt,Jt,he){let ue=L();k=ht;let ye=fr(Zt,2),Yt=fr(Jt,2),$e=M.halfDown;ue.down.bind(),x($e),p(an.u_scene,Ot),p(an.u_albedo,et.gAlbedo||T),t.uniform2i($e.loc.u_par,ye,Yt),t.uniform1f($e.loc.u_sceneScale,Ht.sceneScale!=null?+Ht.sceneScale:1),t.uniform1f($e.loc.u_emitMin,Ht.emitMin!=null?+Ht.emitMin:.02),t.uniform1f($e.loc.u_opq,1/Math.max(.001,Ht.opaqueAt!=null?+Ht.opaqueAt:.5)),je(t);let ce=ue.ctx;ce.scene=ue.down.tex[0],ce.gAlbedo=ue.down.tex[1],ce.env=et.env,ce.time=et.time,ce.camera.x=Math.floor(Zt/2)+1,ce.camera.y=Math.floor(Jt/2)+1,ce.fieldStatic=et.fieldStatic===!0,ce.sceneStatic=et.sceneStatic===!0,ce.giFull=et.giFull===!0,ce.skyScale=typeof et.skyScale=="number"?et.skyScale:1;let mn=!he&&Mt(et);ce.skyOff=!!mn;let Be,oe;if(he){let re=ue.pass.bakeSky(ce);Be=re?re.tex:null,oe=re?re.dir:null}else Be=ue.pass.render(ce),oe=ue.pass.directionTex;let Ut=M.halfUp;if(t.disable(t.BLEND),(he?B:w).bind(),x(Ut),p(an.u_c0,Be),s&&p(an.u_c0dir,oe),t.uniform2f(Ut.loc.u_par,ye,Yt),t.uniform2f(Ut.loc.u_c0Inv,1/R,1/_),Nt(Ut,mn,et,Ht,Zt,Jt),je(t),he)return;let Te=ue.pass.debug.stats;ne.traced=Te.traced,ne.fieldSkipped=Te.fieldSkipped,ne.jumped=Te.jumped,mt=""}function Mt(et){let Ot=et.skyMap;return s&&Ot&&Ot.tex&&Ot.w>0&&Ot.h>0?Ot:null}let St=new Float32Array(4);function Nt(et,Ot,Ht,Zt,Jt,he){if(et.loc.u_skyCol==null)return;let ue=Zt.sky,ye=typeof Ht.skyScale=="number"?Ht.skyScale:1;St[0]=Ot&&ue?(+ue[0]||0)*ye:0,St[1]=Ot&&ue?(+ue[1]||0)*ye:0,St[2]=Ot&&ue?(+ue[2]||0)*ye:0,St[3]=Ot?1:0,t.uniform4fv(et.loc.u_skyCol,St),p(an.u_skyMap,Ot?Ot.tex:T),t.uniform2i(et.loc.u_skyOff,Ot?Jt-(Ot.x|0):0,Ot?he-(Ot.y|0):0)}function It(){if(I)return I;I={jfa:[ke(t,{width:R,height:_,attachments:[l]}),ke(t,{width:R,height:_,attachments:[l]})],field:ke(t,{width:R,height:_,attachments:[{filter:t.LINEAR}]}),light:ke(t,{width:R+rr/2,height:_+rr/2,attachments:s?[o,o]:[o]}),emit:ke(t,{width:R+rr/2,height:_+rr/2,attachments:[o]})};for(let et of[...I.light.tex,I.emit.tex[0]])t.bindTexture(t.TEXTURE_2D,et),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR_MIPMAP_LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAX_LEVEL,Math.round(Math.log2(rr/2))),t.generateMipmap(t.TEXTURE_2D);return z("lowSeed",vu,"","buf"),z("lowEmit",Tu,"","buf"),z("lowLight",Ru,f,"buf"),z("lowFinal",Iu,f,"buf"),ne.live.includes("low")||ne.live.push("low"),I}function At(){I&&(I.jfa[0].dispose(),I.jfa[1].dispose(),I.field.dispose(),I.light.dispose(),I.emit.dispose(),I=null)}let tt=r.quality==="med"||r.quality==="low"?r.quality:"high",zt=0,rt=0,dt=0,vt=!1,kt=new Float64Array(3),$t=0,xt=1,Gt=2;kt[$t]=NaN,kt[xt]=NaN;let K=0,lt=!1,ht=0,ct=!1,ot=0,ft=0,mt="",wt=0,jt=0,nt=0,Pt=0,N="",U=0,ut=0,Dt=!1,Et=new Float32Array(2),_t=new Float32Array(4),Ft=new Float32Array(8),Rt=12,Bt=13,qt=new Float32Array(To*4),Qt=new Float32Array(To*3),te=new Float32Array(3),se=new Uint8Array(16),ne={fieldSkipped:!1,lights:0,jumped:!1,skipped:"none",traced:0,live:[],moving:!1,skyMap:!1},Vt={prep:!1,field:!1,link:!1,casc:!1,final:!1,mask:0};function we(et){let Ot=et.sky;kt[Gt]=(et.bounce!=null?+et.bounce:1)*1.37+(et.sceneScale!=null?+et.sceneScale:1)*2.11+(et.emitMin!=null?+et.emitMin:.02)*31.7+(et.opaqueAt!=null?+et.opaqueAt:.5)*5.3+(et.skyBelow!=null?+et.skyBelow:1)*7.9+(et.absorption!=null?+et.absorption:.008)*113.1+(et.solidDepth!=null?+et.solidDepth:4)*.61+(et.emitterOpacity!=null?+et.emitterOpacity:.1)*17.3+(et.bgOpacity!=null?+et.bgOpacity:0)*23.9+(et.lightGain!=null?+et.lightGain:.35)*3.3+(et.edgeFade!=null?+et.edgeFade*.0731:0)+(et.lowPool!=null?+et.lowPool*.0519:0)+(et.lowShadows===!1?.77:0)+(et.cadence!=null?+et.cadence:2)*.013+(et.cadenceFrom!=null?+et.cadenceFrom:0)*.0171+(Ot?(+Ot[0]||0)*41.3+(+Ot[1]||0)*57.1+(+Ot[2]||0)*71.9:0)}function be(){ne.live.length=0;for(let et in v)ne.live.push(et);Y&&ne.live.push("half"),I&&ne.live.push("low"),G&&ne.live.push("shared")}function ve(){for(let et in v)(et!==tt||$(tt))&&ht-v[et].lastUsed>Rs&&P(et);I&&tt!=="low"&&ht-U>Rs&&At(),Y&&!$(tt)&&ht-k>Rs&&O(),G&&(tt==="low"||$(tt))&&ht-ut>Rs&&H(),be()}function Ee(et){et!==m&&(m=et,d=a+2*et,g=i+2*et,y++,H(),Ge())}function Ge(){ct=!1,Pt=0,kt[xt]=NaN,mt="",rt=0,dt=0,kt[$t]=NaN,K=0;for(let et in v)for(let Ot of v[et].casc)Ot.valid=!1;Y&&Y.pass.resetHistory()}function Ae(et,Ot,Ht,Zt){J.use(),t.uniform2i(J.loc.u_fsize,Ot,Ht);let Jt=0;for(let he=0;he<Zt.length;he++)et[1-Jt].bind(),p(an.u_seeds,et[Jt].tex[0]),t.uniform1i(J.loc.u_step,Zt[he]),je(t),Jt=1-Jt;return et[Jt].tex[0]}function me(et,Ot,Ht,Zt){t.uniform2i(et.loc.u_N,Ot.nx,Ot.ny),t.uniform1fv(et.loc.u_s,Ot.U,Bt,1),Et[0]=Ot.shift-fr(Ht,Ot.s)+m,Et[1]=Ot.shift-fr(Zt,Ot.s)+m,t.uniform2fv(et.loc.u_poff,Et),t.uniform1fv(et.loc.u_maxReloc,Ot.U,Rt,1)}function Ce(et,Ot,Ht,Zt){t.uniform1fv(et.loc.u_sU,Ot.U,Bt,1),Et[0]=Ot.shift-fr(Ht,Ot.s)+m,Et[1]=Ot.shift-fr(Zt,Ot.s)+m,t.uniform2fv(et.loc.u_poffU,Et),t.uniform1fv(et.loc.u_maxRelocU,Ot.U,Rt,1)}function Re(et,Ot,Ht,Zt,Jt,he,ue,ye,Yt,$e){let ce=Zt.casc,mn=ce.length,Be=q();Zt.pWide&&!Be.vol2&&(Be.vol2=ke(t,{width:d,height:g,attachments:[o]}));let oe=ct&&!$e?Math.max(0,Ht.bounce!=null?+Ht.bounce:1):0,Ut=$e?null:Mt(et),Te=!$e&&(!!Ut||et.skyOff===!0);if(ne.skyMap=!!Ut,Zt.lastUsed=ht,ut=ht,Jt&&Jt.begin("gi.prep"),!Vt.prep){Be.prep.bind(),x(W),p(an.u_scene,Ot);let Xe=m>0&&et.gAlbedoWide?et.gAlbedoWide:null;p(an.u_albedo,Xe||et.gAlbedo||T),p(an.u_prev,w.tex[0]),t.uniform2i(W.loc.u_prevShift,he-ot-m,ue-ft-m),t.uniform2i(W.loc.u_prevSize,a,i),t.uniform2i(W.loc.u_albOff,Xe?0:-m,Xe?0:-m);let Se=Zt.def.legacy?0:Math.min(m,Ht.edgeFade!=null?Math.max(0,+Ht.edgeFade):nm);Ft[0]=oe,Ft[1]=Ht.sceneScale!=null?+Ht.sceneScale:1,Ft[2]=Ht.emitMin!=null?+Ht.emitMin:.02,Ft[3]=1/Math.max(.001,Ht.opaqueAt!=null?+Ht.opaqueAt:.5),Ft[4]=Se>0?1/Se:0,t.uniform1fv(W.loc.u_bounce,Ft,0,1),t.uniform1fv(W.loc.u_sceneScale,Ft,1,1),t.uniform1fv(W.loc.u_emitMin,Ft,2,1),t.uniform1fv(W.loc.u_opq,Ft,3,1),t.uniform1fv(W.loc.u_edgeFade,Ft,4,1),je(t)}let re=Be.prep.tex[1];p(an.u_surf,Be.prep.tex[0]),p(an.u_vol,re),Zt.pWide&&(Vt.prep||(Be.vol2.bind(),x(Zt.pWide),je(t)),re=Be.vol2.tex[0],p(an.u_vol,re)),Jt&&Jt.end();let sn=!$e&&(Yt||et.fieldStatic===!0)&&mt===Zt.name&&wt===he&&jt===ue;if(ne.fieldSkipped=sn,!sn&&!Vt.field){Jt&&Jt.begin("gi.field"),Be.jfa[0].bind(),Z.use(),je(t);let Xe=Ae(Be.jfa,d,g,Zt.jfa);Be.field.bind(),V.use(),p(an.u_seeds,Xe),Ft[5]=Zt.reach,t.uniform1fv(V.loc.u_reach,Ft,5,1),je(t),Jt&&Jt.end(),mt=Zt.name,wt=he,jt=ue,nt++}p(an.u_field,Be.field.tex[0]);let An=Ht.cadence!=null?Ht.cadence|0:2,Pn=Ht.cadenceFrom!=null?Math.max(1,Ht.cadenceFrom|0):-1,Gn=Zt.def.legacy?zt:rt+dt,yn=!$e&&(lt||K>0)&&Zt.moveAt>0;ne.moving=yn;let _n=0;for(let Xe=0;Xe<mn;Xe++){let Se=ce[Xe],Ie=Pn>=0?Xe>=Pn?2:1:yn&&Se.perM>0?Se.perM:Se.per,S=yn&&Se.perM>0?Se.phM:Se.ph;se[Xe]=$e||ye||An<2||!Se.valid||Ie<2||(Gn+S)%Ie===0?1:0,se[Xe]&&!(Vt.casc||Vt.mask&1<<Xe)&&(_n|=1<<Xe)}if($e||(ne.traced=_n),!Vt.link){Jt&&Jt.begin("gi.link");let Xe=Zt.pLink,Se=!1;for(let Ie=0;Ie<mn-1;Ie++){let S=ce[Ie],D=ce[Ie+1];!se[Ie]||S.linkEpoch===nt||(Se||(x(Xe),Se=!0),S.link.bind(),t.uniform1f(Xe.loc.u_visTest,Zt.visTest||!S.bfix?1:0),me(Xe,S,he,ue),t.uniform2i(Xe.loc.u_NUi,D.nx,D.ny),Ce(Xe,D,he,ue),je(t),S.linkEpoch=nt)}Jt&&Jt.end()}Jt&&Jt.begin("gi.casc");let un=Ht.sky,Jn=typeof et.skyScale=="number"?et.skyScale:1;te[0]=un?(+un[0]||0)*Jn:0,te[1]=un?(+un[1]||0)*Jn:0,te[2]=un?(+un[2]||0)*Jn:0,$e?(te[0]=1,te[1]=1,te[2]=1):Te&&(te[0]=0,te[1]=0,te[2]=0);let Cn=Ht.skyBelow!=null?+Ht.skyBelow:1,Ga=(Ht.absorption!=null?Math.max(0,+Ht.absorption||0):.008)*u,Ta=Ht.emitterOpacity!=null?Math.min(1,Math.max(0,+Ht.emitterOpacity||0)):.1,lo=Ht.bgOpacity!=null?Math.min(1,Math.max(0,+Ht.bgOpacity||0)):0;_t[0]=Cn,_t[1]=Ga,_t[2]=Ta,_t[3]=lo;for(let Xe=mn-1;Xe>=0;Xe--){if(!(_n&1<<Xe))continue;let Se=ce[Xe],Ie=Se.prog;if(Se.target.bind(),x(Ie),me(Ie,Se,he,ue),Xe===0){let S=fr(Math.floor(he/Se.s),Se.pad),D=fr(Math.floor(ue/Se.s),Se.pad);t.clearBufferfv(t.COLOR,0,Za),s&&t.clearBufferfv(t.COLOR,1,Za),t.viewport(S,D,Se.nx,Se.ny),t.uniform2i(Ie.loc.u_fcOff,S,D)}else t.uniform2i(Ie.loc.u_fcOff,0,0);if(t.uniform1i(Ie.loc.u_T,Se.T),t.uniform1fv(Ie.loc.u_t0,Se.U,0,1),t.uniform1fv(Ie.loc.u_t1,Se.U,1,1),t.uniform2fv(Ie.loc.u_winA,Se.U,2,2),t.uniform2fv(Ie.loc.u_winB,Se.U,4,2),t.uniform1fv(Ie.loc.u_angStep,Se.U,6,1),t.uniform1fv(Ie.loc.u_minStep,Se.U,7,1),t.uniform1fv(Ie.loc.u_hit,Se.U,8,1),t.uniform1i(Ie.loc.u_maxSteps,Se.maxSteps),t.uniform3fv(Ie.loc.u_sky,te),t.uniform1fv(Ie.loc.u_skyBelow,_t,0,1),t.uniform1fv(Ie.loc.u_sigma,_t,1,1),t.uniform2fv(Ie.loc.u_absorb,_t,2,2),!Se.top){let S=ce[Xe+1];p(an.u_upper,S.target.tex[0]),Xe===0&&s&&p(an.u_upperDir,S.target.tex[1]),p(an.u_link,Se.link.tex[0]),t.uniform2f(Ie.loc.u_NU,S.nx,S.ny),t.uniform1i(Ie.loc.u_TU,S.T),t.uniform2fv(Ie.loc.u_invTexU,Se.U,10,2),Ce(Ie,S,he,ue),t.uniform1fv(Ie.loc.u_tB,Se.U,9,1),t.uniform2f(Ie.loc.u_upShift,S.valid?Math.floor(he/S.s)-S.lx:0,S.valid?Math.floor(ue/S.s)-S.ly:0)}je(t),Se.lx=Math.floor(he/Se.s),Se.ly=Math.floor(ue/Se.s),Se.valid=!0}Jt&&Jt.end(),Jt&&Jt.begin("gi.final");let $n=ce[0],or=Zt.pFinal;if(($e?B:w).bind(),x(or),p(an.u_c0,$n.target.tex[0]),Vt.final||t.generateMipmap(t.TEXTURE_2D),s&&(p(an.u_c0dir,$n.target.tex[1]),Vt.final||t.generateMipmap(t.TEXTURE_2D)),me(or,$n,he,ue),t.uniform2i(or.loc.u_c0Off,fr(Math.floor(he/$n.s),$n.pad),fr(Math.floor(ue/$n.s),$n.pad)),Et[0]=1/($n.nx+$n.pad),Et[1]=1/($n.ny+$n.pad),t.uniform2fv(or.loc.u_c0Inv,Et),t.uniform2f(or.loc.u_guard,m,m),Ft[6]=Math.max(.05,(Ht.solidDepth!=null?+Ht.solidDepth:4)/u),t.uniform1fv(or.loc.u_solidDepth,Ft,6,1),Nt(or,Ut,et,Ht,he,ue),Vt.final||je(t),Jt&&Jt.end(),$e){for(let Xe=0;Xe<mn;Xe++)ce[Xe].valid=!1;mt=""}}function Wt(et,Ot,Ht,Zt,Jt,he){let ue=It();U=ht;let ye=fr(Jt,2),Yt=fr(he,2);Zt&&Zt.begin("gi.field");let $e=M.lowSeed;ue.jfa[0].bind(),x($e),p(an.u_scene,Ot),t.uniform2i($e.loc.u_par,ye,Yt),t.uniform2i($e.loc.u_guard,m,m),je(t);let ce=Ae(ue.jfa,R,_,Q1);ue.field.bind(),V.use(),p(an.u_seeds,ce),t.uniform1f(V.loc.u_reach,15),je(t),Zt&&Zt.end(),Zt&&Zt.begin("gi.final");let mn=et.lights,Be=mn?Math.min(typeof et.lightCount=="number"?et.lightCount:mn.length,mn.length):0,oe=Ht.lightGain!=null?+Ht.lightGain:.35,Ut=0;for(let _n=0;_n<Be&&Ut<To;_n++){let un=mn[_n];if(!un||!(un.intensity>0)||!(un.radius>0))continue;let Jn=un.gi??1;if(!(Jn>0))continue;let Cn=un.color;qt[Ut*4]=un.x,qt[Ut*4+1]=un.y,qt[Ut*4+2]=un.radius,qt[Ut*4+3]=un.intensity*oe*Jn,Qt[Ut*3]=Cn?Cn[0]:1,Qt[Ut*3+1]=Cn?Cn[1]:1,Qt[Ut*3+2]=Cn?Cn[2]:1,Ut++}ne.lights=Ut;let Te=M.lowLight,re=fr(Math.floor(Jt/2),rr/2),sn=fr(Math.floor(he/2),rr/2),An=Ht.lowPool!=null?Math.max(0,+Ht.lowPool||0):Du;if(An>0){let _n=M.lowEmit;ue.emit.bind(),t.clearBufferfv(t.COLOR,0,Za),t.viewport(re,sn,R,_),x(_n),p(an.u_scene,Ot),t.uniform2i(_n.loc.u_par,ye,Yt),t.uniform2i(_n.loc.u_guard,m,m),t.uniform2f(_n.loc.u_fcOff,re,sn),t.uniform1f(_n.loc.u_sceneScale,Ht.sceneScale!=null?+Ht.sceneScale:1),t.uniform1f(_n.loc.u_emitMin,Ht.emitMin!=null?+Ht.emitMin:.02),je(t),p(an.u_emit,ue.emit.tex[0]),t.generateMipmap(t.TEXTURE_2D)}else p(an.u_emit,ue.emit.tex[0]);ue.light.bind(),t.clearBufferfv(t.COLOR,0,Za),s&&t.clearBufferfv(t.COLOR,1,Za),t.viewport(re,sn,R,_),x(Te),t.uniform2f(Te.loc.u_fcOff,re,sn),p(an.u_fieldL,ue.field.tex[0]),t.uniform2f(Te.loc.u_par,ye,Yt),t.uniform2f(Te.loc.u_invLow,1/R,1/_),t.uniform1i(Te.loc.u_n,Ut),t.uniform4fv(Te.loc.u_lpos,qt),t.uniform3fv(Te.loc.u_lcol,Qt);let Pn=Ht.sky,Gn=typeof et.skyScale=="number"?et.skyScale:1;te[0]=Pn?(+Pn[0]||0)*Gn:0,te[1]=Pn?(+Pn[1]||0)*Gn:0,te[2]=Pn?(+Pn[2]||0)*Gn:0,t.uniform3fv(Te.loc.u_sky,te),t.uniform1f(Te.loc.u_sigma,Ht.absorption!=null?Math.max(0,+Ht.absorption||0):.008),t.uniform1f(Te.loc.u_shadows,Ht.lowShadows===!1?0:1),t.uniform2f(Te.loc.u_emitInv,1/(R+rr/2),1/(_+rr/2)),t.uniform1f(Te.loc.u_pool,An),je(t);let yn=M.lowFinal;w.bind(),x(yn),p(an.u_scene,Ot),p(an.u_c0,ue.light.tex[0]),t.generateMipmap(t.TEXTURE_2D),s&&(p(an.u_c0dir,ue.light.tex[1]),t.generateMipmap(t.TEXTURE_2D)),t.uniform2f(yn.loc.u_par,ye,Yt),t.uniform2f(yn.loc.u_c0Off,re,sn),t.uniform2f(yn.loc.u_c0Inv,1/(R+rr/2),1/(_+rr/2)),t.uniform2i(yn.loc.u_guard,m,m),t.uniform1f(yn.loc.u_solidDepth,Math.max(.05,Ht.solidDepth!=null?+Ht.solidDepth:4)),je(t),Zt&&Zt.end(),mt="",ne.traced=0,ne.fieldSkipped=!1}let Fe={directionTex:s?w.tex[1]:null,encoding:s?{type:"linear",range:1}:{type:"sqrt",range:16},profile:!1,render(et){if(!et||!et.scene)return w.tex[0];let Ot=et.quality;Ot!==tt&&(Ot==="high"||Ot==="med"||Ot==="low")&&(tt=Ot);let Ht=et.env&&et.env.gi||Pu,Zt=et.camera,Jt=(Zt?Math.floor(+Zt.x||0):0)-1,he=(Zt?Math.floor(+Zt.y||0):0)-1,ue=Fe.profile&&et.timer?et.timer:null,ye=et.sceneWide&&et.guard>0&&Fe.wantsGuard(tt)?et.guard|0:0;ye!==m&&Ee(ye),ht++,tt==="low"?U=ht:$(tt)?k=ht:(ut=ht,v[tt]&&(v[tt].lastUsed=ht)),(ht&63)===0&&ve();let Yt=ye>0?et.sceneWide:et.scene,$e=typeof et.skyScale=="number"?et.skyScale:1,ce=tt==="low"?null:Mt(et);we(Ht);let mn=kt[Gt]+$e*.917+(ce?.0613+(ce.rev|0)%4096*37e-5:0)+(et.skyOff===!0?.0291:0),Be=Ht.sky;if(et.sceneEmpty===!0&&!($e>0&&Be&&(Be[0]>0||Be[1]>0||Be[2]>0))){Dt||(w.bind(),t.colorMask(!0,!0,!0,!0),t.clearBufferfv(t.COLOR,0,Za),s&&t.clearBufferfv(t.COLOR,1,Za),Dt=!0);for(let sn in v)for(let An of v[sn].casc)An.valid=!1;return ct=!0,ot=Jt,ft=he,Pt=0,mt="",ne.skipped="empty",ne.traced=0,ne.fieldSkipped=!0,w.tex[0]}Dt=!1;let oe=typeof et.time=="number"?et.time:NaN,Ut=oe-kt[$t];if(vt=ct&&(Ut<0||Ut>tm),kt[$t]=oe,vt){ct=!1,rt=0,dt=0;for(let sn in v)for(let An of v[sn].casc)An.valid=!1}let Te=et.sceneStatic===!0&&ct&&Jt===ot&&he===ft&&mn===kt[xt]&&tt===N;if(Te&&et.giFull!==!0){if(Pt>=J1)return ne.skipped="static",w.tex[0];Pt++}else Pt=0;kt[xt]=mn,N=tt,ne.skipped="none",vt||(Ut===0?dt++:(rt++,dt=0));let re=tt==="low"||$(tt)?0:X(tt).moveAt;if(re>0&&ct&&!vt&&Math.max(Math.abs(Jt-ot),Math.abs(he-ft))>=re?K=rm:K>0&&K--,t.disable(t.BLEND),t.disable(t.DEPTH_TEST),t.disable(t.STENCIL_TEST),t.disable(t.SCISSOR_TEST),t.disable(t.CULL_FACE),t.disable(t.DITHER),t.colorMask(!0,!0,!0,!0),zt++,tt==="low")Wt(et,Yt,Ht,ue,Jt,he);else if($(tt))at(et,Yt,Ht,Jt,he,!1);else{let sn=X(tt);if(Re(et,Yt,Ht,sn,ue,Jt,he,Te||et.giFull===!0||vt,!1,!1),vt&&!sn.def.legacy)for(let An=1;An<em;An++)ct=!0,ot=Jt,ft=he,Re(et,Yt,Ht,sn,ue,Jt,he,!0,!0,!1)}return ne.jumped=vt,ct=!0,ot=Jt,ft=he,t.activeTexture(t.TEXTURE0),w.tex[0]},bakeSky(et){if(!et)return B&&(B.dispose(),B=null),Y&&Y.pass.bakeSky(null),null;let Ot=et.quality==="med"||et.quality==="low"||et.quality==="high"?et.quality:tt;if(!s||!et.scene||Ot==="low")return null;let Ht=et.env&&et.env.gi||Pu,Zt=et.camera,Jt=(Zt?Math.floor(+Zt.x||0):0)-1,he=(Zt?Math.floor(+Zt.y||0):0)-1,ue=et.sceneWide&&et.guard>0&&Fe.wantsGuard(Ot)?et.guard|0:0;return ue!==m&&Ee(ue),B||(B=ke(t,{width:a,height:i,attachments:[o,b]})),t.disable(t.BLEND),t.disable(t.DEPTH_TEST),t.disable(t.STENCIL_TEST),t.disable(t.SCISSOR_TEST),t.disable(t.CULL_FACE),t.disable(t.DITHER),t.colorMask(!0,!0,!0,!0),$(Ot)?at(et,ue>0?et.sceneWide:et.scene,Ht,Jt,he,!0):Re(et,ue>0?et.sceneWide:et.scene,Ht,X(Ot),null,Jt,he,!0,!1,!0),t.activeTexture(t.TEXTURE0),{tex:B.tex[0],dir:B.tex[1]}},lowPool(){return Du>0},wantsGuard(et){return(et==="high"||et==="med")&&F(et).guard!==!1},setQuality(et){et!=="high"&&et!=="med"&&et!=="low"||(tt=et,et==="low"?(It(),U=ht):$(et)?(L(),k=ht):(X(et).lastUsed=ht,q(),ut=ht),be())},resetHistory:Ge,dispose(){for(let et in M)t.deleteProgram(M[et].program);for(let et in v)P(et);At(),O(),H(),w.dispose(),B&&(B.dispose(),B=null),t.deleteTexture(T)},debug:{width:a,height:i,isFloat:s,stats:ne,skip:Vt,get quality(){return tt},get guard(){return m},get frame(){return zt},get tier(){return tt==="low"?null:$(tt)?L().pass.debug.tier:X(tt)},get half(){return Y?Y.pass:null},get low(){return I},out:w,get targets(){let et=q();return{prep:et.prep,vol2:et.vol2,jfa:et.jfa,field:et.field,out:w}},freeIdle:ve,expire(){for(let et in v)v[et].lastUsed=-1e9;U=-1e9,ut=-1e9,k=-1e9,ve()},jfaSteps:Nu,useLegacy(et){lt!==!!et&&(lt=!!et,Ge())},get legacy(){return lt},get moveHold(){return K},defineTier(et,Ot){Ot?A[et]={...w0[et],...Ot}:delete A[et],delete E[et],P(et),et==="med"&&O(),Ge()},taps(){if($(tt))return Y?Y.pass.debug.taps():[];let et=tt==="low"?null:v[tt];if(!et||!s)return[];let Ot=t.createFramebuffer(),Ht=[];t.bindFramebuffer(t.FRAMEBUFFER,Ot);for(let Zt of et.casc){let Jt=Zt.target.width,he=Zt.target.height,ue=new Float32Array(Jt*he*4);t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,Zt.target.tex[Zt.c===0?1:0],0),t.readBuffer(t.COLOR_ATTACHMENT0),t.readPixels(0,0,Jt,he,t.RGBA,t.FLOAT,ue);let ye=0;for(let Yt=Zt.c===0?2:3;Yt<ue.length;Yt+=4)ye+=ue[Yt];Ht.push(Math.round(ye))}return t.bindFramebuffer(t.FRAMEBUFFER,null),t.deleteFramebuffer(Ot),Ht}}};return Fe}var an,w0,rr,Nu,Z1,Q1,J1,tm,em,Du,nm,rm,Rs,Pu,Za,fr,g0=Je(()=>{Vn();Ou();an={u_scene:0,u_albedo:1,u_prev:2,u_surf:3,u_vol:4,u_seeds:5,u_field:6,u_upper:7,u_link:8,u_c0:9,u_c0dir:10,u_fieldL:11,u_upperDir:12,u_emit:13,u_skyMap:14},w0={high:{s0:1,L0:1,n:5,wide:!1,fix:"bilinear",overlap:1.5,per:[1,1,2,4,4],ph:[0,0,1,0,2],perMove:[1,1,1,2,2],phMove:[0,0,0,0,1],moveAt:3,maxSteps:[5,10,16,20,28],minStep:[1,1,1.25,1.5,1.75]},med:{half:!0,guard:!1,sub:{s0:1,L0:1,n:5,wide:!1,fix:"bilinear",overlap:1.5,per:[1,1,2,4,4],ph:[0,0,1,0,2],perMove:[1,1,1,2,2],phMove:[0,0,0,0,1],moveAt:2,maxSteps:[5,10,16,20,28],minStep:[1,1,1.25,1.5,1.75]}}},rr=32,Nu=[1,32,16,8,4,2,1],Z1=[1,16,8,4,2,1],Q1=[1,8,4,2,1],J1=12,tm=.25,em=3,Du=1,nm=0,rm=6,Rs=300,Pu=Object.freeze({}),Za=new Float32Array(4),fr=(t,e)=>(t%e+e)%e});function Uu(t,e,n,r={}){let a=r.pad??1,i=n.width-2*a,s=n.height-2*a,o=!!e.floatTargets,l=Math.min(e.maxTextureSize,8192),c=null,f=null,u=null,h=null,m=new Int32Array(4),d=new Float32Array(2),g=new Float32Array(4),y={tex:null,x:0,y:0,w:0,h:0,rev:0},M=!1;function z(){c||(c=De(t,Ye,am,"sky.add"),c.use(),t.uniform1i(c.loc.u_tex,0),t.uniform1i(c.loc.u_dir,1),f=De(t,Ye,om,"sky.resolve"),f.use(),t.uniform1i(f.loc.u_acc,0))}return{ok:o,get map(){return y.tex?y:null},get building(){return M},get bytes(){return(u?u.width*u.height*4:0)+(h?h.width*h.height*8:0)},begin(x,p,b,w,T,R){if(!o||!(b>0&&w>0)||b>l||w>l)return!1;z();let _=!!u&&u.width===b&&u.height===w&&y.x===x&&y.y===p;if(!(!!T&&_&&!!y.tex))u&&(u.width!==b||u.height!==w)&&(u.dispose(),u=null),u||(u=ke(t,{width:b,height:w,attachments:[{}]})),R&&_||(y.tex=null),y.x=x,y.y=p,y.w=b,y.h=w,m[0]=0,m[1]=0,m[2]=b,m[3]=w;else{let I=T,B=Math.max(0,Math.floor(I[0])),W=Math.max(0,Math.floor(I[1]));m[0]=B,m[1]=W,m[2]=Math.max(0,Math.min(b,Math.ceil(I[0]+I[2]))-B),m[3]=Math.max(0,Math.min(w,Math.ceil(I[1]+I[3]))-W)}return h&&(h.width!==b||h.height!==w)&&(h.dispose(),h=null),h||(h=ke(t,{width:b,height:w,attachments:[{internalFormat:t.RGBA16F,format:t.RGBA,type:t.HALF_FLOAT}]})),h.bind(),t.disable(t.BLEND),t.enable(t.SCISSOR_TEST),t.scissor(m[0],m[1],m[2],m[3]),t.clearBufferfv(t.COLOR,0,g),t.disable(t.SCISSOR_TEST),M=!0,!0},add(x,p,b,w,T,R){if(!M||!h||!c)return;let _=b-y.x,G=w-y.y,I=Math.max(m[0],_),B=Math.max(m[1],G),W=Math.min(m[0]+m[2],_+i),Z=Math.min(m[1]+m[3],G+s);W<=I||Z<=B||(h.bind(),t.enable(t.SCISSOR_TEST),t.scissor(I,B,W-I,Z-B),t.enable(t.BLEND),t.blendFunc(t.ONE,t.ONE),c.use(),t.activeTexture(t.TEXTURE1),t.bindTexture(t.TEXTURE_2D,p),t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,x),t.uniform2i(c.loc.u_org,_,G),d[0]=i,d[1]=s,t.uniform2fv(c.loc.u_view,d),d[0]=1/Math.max(1,T),d[1]=1/Math.max(1,R),t.uniform2fv(c.loc.u_ramp,d),t.uniform1i(c.loc.u_pad,a),je(t),t.disable(t.BLEND),t.disable(t.SCISSOR_TEST))},finish(){if(!M||!h||!u||!f){M=!1;return}u.bind(),t.disable(t.BLEND),t.enable(t.SCISSOR_TEST),t.scissor(m[0],m[1],m[2],m[3]),f.use(),t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,h.tex[0]),je(t),t.disable(t.SCISSOR_TEST),h.dispose(),h=null,M=!1,y.tex=u.tex[0],y.rev=y.rev+1|0},cancel(){h&&(h.dispose(),h=null),M=!1},release(){h&&(h.dispose(),h=null),u&&(u.dispose(),u=null),y.tex=null,y.w=0,y.h=0,M=!1},dispose(){h&&h.dispose(),u&&u.dispose(),h=null,u=null,y.tex=null,M=!1,c&&t.deleteProgram(c.program),f&&t.deleteProgram(f.program),c=null,f=null}}}var Cu,am,om,Bu=Je(()=>{Vn();Cu=`#version 300 es
precision highp float;
precision highp int;
precision highp sampler2D;
`,am=`${Cu}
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
`,om=`${Cu}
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
`});function b0(t,e,n){let r=n.width,a=n.height,i=Ve(n.viewWidth||n.width-2,n.viewHeight||n.height-2),s=Math.ceil(r/2),o=Math.ceil(a/2),l=s+1,c=o+1,f=Dr(t,e),u={filter:t.LINEAR},h=ke(t,{width:l,height:c,attachments:[u]}),m=ke(t,{width:l,height:c,attachments:[{...f,...u}]}),d=ke(t,{width:l,height:c,attachments:[{...f,...u}]});for(let J of[m,d])t.bindTexture(t.TEXTURE_2D,J.tex[0]),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR_MIPMAP_LINEAR),t.generateMipmap(t.TEXTURE_2D);t.bindTexture(t.TEXTURE_2D,null);let g=ke(t,{width:s,height:o,attachments:[{...f,...u}]}),y=De(t,Ye,lm,"shafts.mask"),M={},z=J=>M[J]||(M[J]=[0,1,2].map(V=>De(t,Ye,cm(J,V),`shafts.march${V}.${J}`))),x="high",p=J=>Math.max(3,Math.min(12,Math.round(Math.cbrt(J))));z(p(So.high));let b={u_gAux:{tex:null,unit:0},u_gAlbedo:{tex:null,unit:1},u_anchor:new Int32Array(2),u_z:new Float32Array(4),u_glow:new Float32Array(4),u_k:new Float32Array(4),u_midOcc:.15,u_glowB:new Float32Array(4),u_glowC:new Float32Array(2),u_glowD:new Float32Array(4),u_glowE:new Float32Array(2),u_glowPow:1},w={u_src:{tex:null,unit:0},u_srcTexel:new Float32Array([1/l,1/c]),u_anchor:new Float32Array(2),u_fragOff:new Float32Array(2),u_light:new Float32Array(3),u_march:new Float32Array(4),u_soft:0,u_color:new Float32Array(3),u_streak:new Float32Array(4),u_phase:new Float32Array(4),u_ref:new Float32Array(4),u_camera:new Float32Array(2),u_breathe:new Float32Array(2)},T=new Float32Array(13),R=null,_=null,G=null,I=null,B=null,W=null,Z=[];return{render(J){let V=J.env||{},q=V.shafts||{},H=q.streak||{};t.disable(t.BLEND),t.disable(t.DEPTH_TEST),t.disable(t.SCISSOR_TEST),t.disable(t.CULL_FACE),t.disable(t.STENCIL_TEST),t.colorMask(!0,!0,!0,!0);let v=Le(q.intensity,.75);if(q.enabled===!1||q.enabled===void 0&&!V.shafts||v<=0||!J.gAux)return T[0]=0,J.shaftBeam=T,g.bind(),t.clearColor(0,0,0,0),t.clear(t.COLOR_BUFFER_BIT),t.bindFramebuffer(t.FRAMEBUFFER,null),g.tex[0];let A=J.camera,E=A?Math.floor(A.x):0,F=A?Math.floor(A.y):0,X=q.anchor==="screen",j=X?0:E+1&1,P=X?0:F+1&1,Y=+J.time||0,k=Le(q.fps,12),L=k>0?Math.floor(Y*k)/k:Y,O=Le(q.zNear,.5),$=Math.max(Le(q.zFar,.95),O+.01),at=Math.min(1,Math.max(0,Le(q.occlusion,.4))),Mt=at*at*Os,St=Math.min(Os,1/Math.max(1,Le(q.sourceDepth,20*i))),Nt=q.source||V.sky&&V.sky.glow||null,It=V.well&&typeof V.well.x=="number"?V.well:null,At=It?Le(It.parallax,.25):0,tt=J.cameraF?+J.cameraF.x||0:E,zt=It?Math.floor(tt*At):0,rt=J.cameraF?+J.cameraF.y||0:F,dt=It&&typeof It.y=="number"?It.y-Math.floor(rt*At)+1:0;b.u_gAux.tex=J.gAux,b.u_gAlbedo.tex=J.gAlbedo||J.gAux,b.u_anchor[0]=j,b.u_anchor[1]=P,b.u_z[0]=O,b.u_z[1]=$,b.u_z[2]=Le(q.zFrame,.2),b.u_z[3]=Math.max(0,Le(q.farGain,.9));let vt=Nt?Le(Nt.radius,.6):.6;b.u_glow[0]=It?It.x-zt+1:(Nt?Le(Nt.x,.5):.5)*r,b.u_glow[1]=dt+(Nt?Le(Nt.y,0):0)*a,b.u_glow[2]=1/Math.max(1,vt*a),b.u_glow[3]=Nt||It?Math.min(1,Math.max(0,Le(q.glowWeight,1))):0,b.u_glowB[0]=1/Math.max(1,(Nt?Le(Nt.radiusY,vt):vt)*a),b.u_glowPow=Math.min(4,Math.max(.5,Nt?Le(Nt.power,1):1));let kt=q.sources&&q.sources.length?q.sources[0]:null;if(kt&&b.u_glow[3]>0){let N=Le(kt.radius,.3);b.u_glowB[1]=Math.max(0,Le(kt.weight,.5)),b.u_glowB[2]=typeof kt.worldX=="number"?kt.worldX-Math.floor(tt*(At||.25))+1:Le(kt.x,.5)*r,b.u_glowB[3]=typeof kt.worldY=="number"?kt.worldY-Math.floor(rt*(At||.25))+1:Le(kt.y,0)*a,b.u_glowC[0]=1/Math.max(1,N*a),b.u_glowC[1]=1/Math.max(1,Le(kt.radiusY,N)*a)}else b.u_glowB[1]=0;let $t=q.sources&&q.sources.length>1?q.sources[1]:null;if($t&&b.u_glow[3]>0){let N=Le($t.radius,.3);b.u_glowD[0]=Math.max(0,Le($t.weight,.5)),b.u_glowD[1]=typeof $t.worldX=="number"?$t.worldX-Math.floor(tt*(At||.25))+1:Le($t.x,.5)*r,b.u_glowD[2]=typeof $t.worldY=="number"?$t.worldY-Math.floor(rt*(At||.25))+1:Le($t.y,0)*a,b.u_glowE[0]=1/Math.max(1,N*a),b.u_glowE[1]=1/Math.max(1,Le($t.radiusY,N)*a)}else b.u_glowD[0]=0;b.u_k[0]=Mt,b.u_k[1]=St,b.u_k[2]=J.gAlbedo?Math.max(0,Le(q.skyLum,0)):0,b.u_k[3]=1/Os,b.u_midOcc=Math.max(0,Le(q.midOcclusion,.15)),h.bind(),y.use(),y.set(b),je(t);let xt=p(Le(q.samples,So[J.quality]||So[x]||So.high)),Gt=z(xt),lt=Math.max(8,Le(q.density,1.5)*a)/(xt*xt*xt),ht=Math.log(Math.min(1,Math.max(.5,Le(q.decay,.985))))*32/a,ct=q.mode?q.mode==="radial":!!q.origin;if(ct){let N=q.origin||mm;w.u_light[0]=Le(N[0],.5)*r,w.u_light[1]=Le(N[1],-.35)*a,w.u_light[2]=1}else{let N=q.dir||V.sun&&V.sun.dir||pm,U=+N[0]||0,ut=+N[1]||0,Dt=Math.hypot(U,ut);Dt<1e-6?(U=0,ut=1):(U/=Dt,ut/=Dt),w.u_light[0]=-U,w.u_light[1]=-ut,w.u_light[2]=0}w.u_anchor[0]=j,w.u_anchor[1]=P;let ot=q.color||xm,ft=v*im;w.u_color[0]=Le(ot[0],1)*ft,w.u_color[1]=Le(ot[1],1)*ft,w.u_color[2]=Le(ot[2],1)*ft;let mt=Math.max(3,H.count>0?r/H.count:Le(H.scale,36*i));w.u_streak[0]=1/mt,w.u_streak[1]=Math.min(1,Math.max(0,Le(H.contrast,.26))),w.u_streak[2]=Math.max(0,Le(q.noise,0)),w.u_streak[3]=Math.max(0,Le(q.motes,0));let wt=na(V,Le(H.speed,0))*L/mt+(It?0:E*Le(H.parallax,.1)/mt),jt=Le(H.sway,0)>0?Le(H.sway,0)*Math.sin(6.2831853*Y/Math.max(1,Ao(V,Le(H.swayPeriod,24))))/mt:0;w.u_phase[0]=wt+jt+3.7,w.u_phase[1]=-wt*1.7+jt*2.37+31.7,w.u_phase[2]=wt*.45+jt*.41+7.3,w.u_phase[3]=na(V,L*.06),w.u_ref[0]=ct?Math.max(60,Math.hypot(w.u_light[0]-r/2,w.u_light[1]-a/2)):1,w.u_ref[1]=It?b.u_glow[0]:r/2,w.u_ref[2]=a/2,w.u_ref[3]=Y,w.u_breathe[0]=Math.max(0,Le(H.breathe,0)),w.u_breathe[1]=6.2831853*Y/Math.max(.5,Ao(V,Le(H.breathePeriod,6.5))),T[0]=1,T[1]=w.u_streak[0],T[2]=w.u_phase[0],T[3]=w.u_phase[1],T[4]=w.u_phase[2],T[5]=w.u_light[0],T[6]=w.u_light[1],T[7]=w.u_ref[1],T[8]=w.u_ref[2],T[9]=w.u_light[2],T[10]=w.u_ref[0],T[11]=w.u_breathe[0],T[12]=w.u_breathe[1],J.shaftBeam=T,w.u_camera[0]=E,w.u_camera[1]=F;let nt=Math.max(0,Le(q.softness,.4));w.u_soft=nt;let Pt=lt;for(let N=0;N<3;N++){let U=N===0?m:N===1?d:g;w.u_src.tex=N===0?h.tex[0]:N===1?m.tex[0]:d.tex[0],w.u_fragOff[0]=N===2?0:-j,w.u_fragOff[1]=N===2?0:-P,w.u_march[0]=Pt,w.u_march[1]=Math.exp(ht*Pt),w.u_march[2]=1-Math.exp(-St*lt),w.u_march[3]=Os,U.bind(),Gt[N].use(),Gt[N].set(w),je(t),N<2&&nt>0&&(t.bindTexture(t.TEXTURE_2D,U.tex[0]),t.generateMipmap(t.TEXTURE_2D)),Pt*=xt}return t.activeTexture(t.TEXTURE1),t.bindTexture(t.TEXTURE_2D,null),t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,null),t.bindFramebuffer(t.FRAMEBUFFER,null),g.tex[0]},outWidth:s,outHeight:o,canFreeze:!!e.floatTargets,freezeBegin(J){let V=1,q=0,H=[];for(let v of J)H.push(q),V=Math.max(V,v.w),q+=v.h+dm;return q=Math.max(1,q),(!R||R.width!==V||R.height!==q)&&(R&&R.dispose(),R=ke(t,{width:V,height:q,attachments:[{...f,...u}]})),(!_||_.width!==V||_.height!==q)&&(_&&_.dispose(),_=ke(t,{width:V,height:q,attachments:[{...f},{...f}]})),(!G||G.width!==V||G.height!==q)&&(G&&G.dispose(),G=ke(t,{width:V,height:q,attachments:[{...f}]})),B||(B=De(t,Ye,fm,"shafts.freezeAdd"),I=De(t,Ye,um,"shafts.freezeMax"),W=De(t,Ye,hm,"shafts.freezeEnd")),Z=J.map((v,A)=>({y:H[A],w:v.w,h:v.h})),t.disable(t.SCISSOR_TEST),t.disable(t.BLEND),t.clearColor(0,0,0,0),_.bind(),t.clear(t.COLOR_BUFFER_BIT),G.bind(),t.clear(t.COLOR_BUFFER_BIT),t.bindFramebuffer(t.FRAMEBUFFER,null),H},freezeAdd(J,V,q){let H=Z[J];!_||!B||!H||(_.bind(),t.enable(t.SCISSOR_TEST),t.scissor(0,H.y,H.w,H.h),t.enable(t.BLEND),t.blendFunc(t.ONE,t.ONE),t.useProgram(B.program),t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,g.tex[0]),t.uniform1i(B.loc.u_src,0),t.uniform2i(B.loc.u_off,V,H.y+q),je(t),G&&I&&(G.bind(),t.scissor(0,H.y,H.w,H.h),t.blendEquation(t.MAX),t.useProgram(I.program),t.uniform1i(I.loc.u_src,0),t.uniform2i(I.loc.u_off,V,H.y+q),je(t),t.blendEquation(t.FUNC_ADD)),t.disable(t.BLEND),t.disable(t.SCISSOR_TEST),t.bindTexture(t.TEXTURE_2D,null),t.bindFramebuffer(t.FRAMEBUFFER,null))},freezeEnd(J,V=.15,q=.6){if(!(!_||!R||!W||!G)){R.bind(),t.disable(t.BLEND),t.disable(t.SCISSOR_TEST),t.clearColor(0,0,0,0),t.clear(t.COLOR_BUFFER_BIT),t.useProgram(W.program),t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,_.tex[0]),t.activeTexture(t.TEXTURE1),t.bindTexture(t.TEXTURE_2D,_.tex[1]),t.activeTexture(t.TEXTURE2),t.bindTexture(t.TEXTURE_2D,G.tex[0]),t.uniform1i(W.loc.u_sum,0),t.uniform1i(W.loc.u_cnt,1),t.uniform1i(W.loc.u_max,2),t.uniform2f(W.loc.u_range,V,Math.max(q,V+.001)),t.enable(t.SCISSOR_TEST);for(let H=0;H<Z.length;H++){let v=Z[H];t.scissor(0,v.y,v.w,v.h),t.uniform1f(W.loc.u_peak,J?Math.min(1,Math.max(0,+J[H]||0)):0),je(t)}t.disable(t.SCISSOR_TEST),t.activeTexture(t.TEXTURE2),t.bindTexture(t.TEXTURE_2D,null),t.activeTexture(t.TEXTURE1),t.bindTexture(t.TEXTURE_2D,null),t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,null),t.bindFramebuffer(t.FRAMEBUFFER,null)}},freezeRelease(){_&&(_.dispose(),_=null),G&&(G.dispose(),G=null),Z=[]},get frozenTexture(){return R?R.tex[0]:null},get frozenWidth(){return R?R.width:0},get frozenHeight(){return R?R.height:0},setQuality(J){x=J in So?J:"high",z(p(So[x]))},get maskTexture(){return h.tex[0]},dispose(){h.dispose(),m.dispose(),d.dispose(),g.dispose(),R&&(R.dispose(),R=null),_&&(_.dispose(),_=null),G&&(G.dispose(),G=null),I&&t.deleteProgram(I.program),B&&t.deleteProgram(B.program),W&&t.deleteProgram(W.program),t.deleteProgram(y.program);for(let J in M)for(let V of M[J])t.deleteProgram(V.program)}}}var So,Os,im,sm,lm,cm,fm,um,hm,dm,mm,pm,xm,Le,_0=Je(()=>{Vn();Oa();fe();So={high:512,med:216,low:125},Os=1,im=.4,sm=`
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
}`,lm=`#version 300 es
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
}`,cm=(t,e)=>`#version 300 es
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
${sm}`:""}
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
}`;fm=`#version 300 es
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
}`,um=`#version 300 es
precision highp float; precision highp int; precision highp sampler2D;
uniform sampler2D u_src;
uniform ivec2 u_off;
out vec4 o_color;
void main() {
  ivec2 t = ivec2(gl_FragCoord.xy) - u_off;
  ivec2 size = textureSize(u_src, 0);
  if (t.x < 0 || t.y < 0 || t.x >= size.x || t.y >= size.y) discard;
  o_color = texelFetch(u_src, t, 0);
}`,hm=`#version 300 es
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
}`,dm=2,mm=[.5,-.35],pm=[.35,.94],xm=[1,1,1],Le=(t,e)=>typeof t=="number"&&Number.isFinite(t)?t:e});function k0(t,e,n){let r=n.depth||xn,a=n.width,i=n.height,s=Ve(n.viewWidth||n.width-2,n.viewHeight||n.height-2),o=Math.min(1,s),l=Math.ceil((a+8)/8)*8,c=Math.ceil((i+8)/8)*8,f=[{...Dr(t,e),filter:t.LINEAR}];if(e.floatTargets)try{let k=[{internalFormat:t.R11F_G11F_B10F,format:t.RGB,type:t.UNSIGNED_INT_10F_11F_11F_REV,filter:t.LINEAR}];ke(t,{width:4,height:4,attachments:k}).dispose(),f=k}catch{}let u=(k,L)=>ke(t,{width:k,height:L,attachments:f}),h=u(l/2,c/2),m=u(l/4,c/4),d=u(l/8,c/8),g=u(l/2,c/2),y=u(a,i),M=u(l/4,c/4),z=new Float32Array([2/l,2/c]),x=new Float32Array([4/l,4/c]),p=new Float32Array([8/l,8/c]),b=De(t,Ye,ym,"bloom.extract"),w=De(t,Ye,Mm,"bloom.down"),T=De(t,Ye,wm,"bloom.downblur"),R=De(t,Ye,gm,"bloom.combine"),_=De(t,Ye,_m,"bloom.resolve"),G=De(t,Ye,bm,"bloom.glow"),I=new Float32Array([1/l,1/c,0,0]),B=new Float32Array(2),W={u_src:{tex:null,unit:0},u_srcTexel:null,u_spread:1,u_thr:new Float32Array(2),u_vsize:new Float32Array([l,c,0,0]),u_winN:0,u_win:new Float32Array(v0*4)},Z=De(t,Ye,vm,"bloom.quant"),J={internalFormat:t.R8,format:t.RED,type:t.UNSIGNED_BYTE,filter:t.NEAREST},V=null;try{V=[ke(t,{width:a,height:i,attachments:[f[0],J]}),ke(t,{width:a,height:i,attachments:[f[0],J]})]}catch{V=null}let q=0,H=NaN,v=NaN,A={u_src:{tex:y.tex[0],unit:0},u_prev:{tex:null,unit:1},u_shift:new Int32Array(2),u_q:new Float32Array(3),u_glow:{tex:M.tex[0],unit:2},u_glowP:I,u_glowAnchor:B,u_gAux:{tex:null,unit:3},u_dw:new Float32Array(4),u_gsd:0,u_clsAnchor:new Int32Array(qe*2),u_clsZ:new Float32Array(qe).fill(-10),u_clsWorld:0,u_clsSky:-1,u_clsCount:1},E=Math.round(r.behind*255)+.5,F={u_hdr:{tex:null,unit:0},u_gAux:{tex:null,unit:1},u_anchor:new Int32Array(2),u_p:new Float32Array(4),u_max:6},X={u_src:{tex:null,unit:0},u_srcTexel:z,u_spread:1,u_anchor:new Float32Array(2)},j={u_src:X.u_src,u_srcTexel:z,u_anchor:X.u_anchor,u_addGlow:0,u_glow:{tex:M.tex[0],unit:2},u_glowP:I,u_glowAnchor:B},P={u_l1:{tex:h.tex[0],unit:0},u_l2:{tex:m.tex[0],unit:1},u_l3:{tex:d.tex[0],unit:2},u_t1:z,u_t2:x,u_t3:p,u_w:new Float32Array(3)},Y=()=>(y.bind(),t.clearColor(0,0,0,0),t.clear(t.COLOR_BUFFER_BIT),t.bindFramebuffer(t.FRAMEBUFFER,null),y.tex[0]);return{render(k,L){let O=k.env||{},$=O.bloom||{};t.disable(t.BLEND),t.disable(t.DEPTH_TEST),t.disable(t.SCISSOR_TEST),t.disable(t.CULL_FACE),t.disable(t.STENCIL_TEST),t.colorMask(!0,!0,!0,!0);let at=Sn($.intensity,1.6);if($.enabled===!1||at<=0||!L||!k.gAux)return Y();let Mt=k.camera,St=Mt?Math.floor(Mt.x):0,Nt=Mt?Math.floor(Mt.y):0,It=((St-1)%8+8)%8,At=((Nt-1)%8+8)%8;F.u_hdr.tex=L,F.u_gAux.tex=k.gAux,F.u_anchor[0]=It,F.u_anchor[1]=At,F.u_p[0]=Sn($.threshold,.95),F.u_p[1]=1/Math.max(.001,Sn($.knee,.5)),F.u_p[2]=Math.max(0,Sn($.emissive,.8)),F.u_p[3]=Math.max(0,Sn($.sky,.1)),F.u_max=Math.max(.1,Sn($.max,6)),h.bind(),b.use(),b.set(F),je(t),t.activeTexture(t.TEXTURE1),t.bindTexture(t.TEXTURE_2D,null);let tt=Math.max(0,Sn($.halo,.1));X.u_src.tex=h.tex[0],X.u_srcTexel=z,m.bind(),w.use(),w.set(X),je(t),X.u_src.tex=m.tex[0],X.u_srcTexel=x,X.u_spread=Math.min(40,Math.max(8*o,Sn($.radius,10*s)))/22,d.bind(),T.use(),T.set(X),je(t);let zt=$.glow||Am,rt=Math.max(0,Sn(zt.gain,1.8))*at;if(I[2]=rt,B[0]=It,B[1]=At,rt>0){W.u_src.tex=m.tex[0],W.u_srcTexel=x,W.u_spread=Math.min(40,Math.max(6*o,Sn(zt.radius,8*s)))/11.2,W.u_thr[0]=Math.max(0,Sn(zt.threshold,.02)),W.u_thr[1]=1/Math.max(.001,Sn(zt.knee,.04)),W.u_vsize[2]=It,W.u_vsize[3]=At;let kt=0,$t=zt.points===!1?null:k.lights,xt=Math.max(4,Sn(zt.window,10*s)),Gt=k.pointRampFrame===k.frame;if($t)for(let K=0;K<$t.length&&kt<v0;K++){let lt=$t[K];if(lt.kind!==1||lt.soft||!(lt.intensity>0)||lt.x<-48||lt.y<-48||lt.x>a+48||lt.y>i+48)continue;let ht=kt*4,ct=Math.min(2.5,Math.max(.5,lt.radius/96));W.u_win[ht]=lt.x,W.u_win[ht+1]=lt.y,W.u_win[ht+2]=xt*ct,W.u_win[ht+3]=Math.min(1,lt.intensity)*(Gt&&typeof lt.ramp=="number"?lt.ramp:1),kt++}W.u_winN=kt,$t&&kt===0?I[2]=0:(M.bind(),G.use(),G.set(W),je(t))}let dt=Math.max(0,Sn($.tight,1.4));P.u_w[0]=at*dt*.6,P.u_w[1]=at*dt*.9,P.u_w[2]=at*tt*km,g.bind(),R.use(),R.set(P),je(t),t.activeTexture(t.TEXTURE2),t.bindTexture(t.TEXTURE_2D,null),t.activeTexture(t.TEXTURE1),t.bindTexture(t.TEXTURE_2D,null);let vt=Math.max(0,Sn($.quant,.05));if(X.u_src.tex=g.tex[0],X.u_srcTexel=z,X.u_anchor[0]=It,X.u_anchor[1]=At,j.u_addGlow=vt>0&&V?0:1,y.bind(),_.use(),_.set(j),je(t),t.activeTexture(t.TEXTURE2),t.bindTexture(t.TEXTURE_2D,null),k.bloomQuantized=!1,vt>0&&V){let kt=V[q],$t=V[1-q],xt=St-H,Gt=Nt-v,K=!(Math.abs(xt)<=64&&Math.abs(Gt)<=64);A.u_prev.tex=$t.tex[1],A.u_shift[0]=K?1e4:xt,A.u_shift[1]=K?0:Gt,A.u_q[0]=vt,A.u_q[1]=Math.min(.45,Math.max(0,Sn($.hyst,.2))),A.u_q[2]=Sn($.half,0)>0?1:0;let lt=k.cls;return A.u_gAux.tex=k.gAux,A.u_dw[0]=lt?Math.min(1,Math.max(0,Sn($.ditherFar,0))):0,A.u_dw[1]=lt?Math.min(1,Math.max(0,Sn($.dither,0))):0,A.u_dw[2]=lt&&I[2]>0?Math.max(0,Sn(zt.step,0)):0,A.u_dw[3]=E,A.u_gsd=Math.min(1,Math.max(0,Sn(zt.stepDither,0))),lt&&(A.u_clsAnchor=lt.anchor,A.u_clsZ=lt.z,A.u_clsWorld=lt.world,A.u_clsSky=lt.sky,A.u_clsCount=lt.count),kt.bind(),Z.use(),Z.set(A),je(t),H=St,v=Nt,q=1-q,k.bloomQuantized=!0,t.activeTexture(t.TEXTURE3),t.bindTexture(t.TEXTURE_2D,null),t.activeTexture(t.TEXTURE2),t.bindTexture(t.TEXTURE_2D,null),t.activeTexture(t.TEXTURE1),t.bindTexture(t.TEXTURE_2D,null),t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,null),t.bindFramebuffer(t.FRAMEBUFFER,null),kt.tex[0]}return t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,null),t.bindFramebuffer(t.FRAMEBUFFER,null),y.tex[0]},resetHistory(){H=NaN,v=NaN},dispose(){for(let k of[h,m,d,M,g,y])k.dispose();if(V)for(let k of V)k.dispose();for(let k of[b,w,T,R,_,Z,G])t.deleteProgram(k.program)}}}var Qa,ym,Mm,wm,gm,v0,bm,ju,_m,vm,km,Am,Sn,A0=Je(()=>{Vn();Cr();Ya();fn();fe();Qa=`#version 300 es
precision highp float; precision highp int; precision highp sampler2D;
`,ym=Qa+`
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
}`,Mm=Qa+`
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
}`,wm=Qa+`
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
}`,gm=Qa+`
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
}`,v0=6,bm=Qa+`#define GLOW_LIGHTS ${v0}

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
}`,ju=`
uniform sampler2D u_glow;    // wide glow, quarter res (world-anchored like the pyramid)
uniform vec4 u_glowP;        // xy = 1 / virtual full-res size, z = gain (0 = off)
uniform vec2 u_glowAnchor;
vec3 glowAt() {
  if (u_glowP.z <= 0.0) return vec3(0.0);
  vec2 uv = (gl_FragCoord.xy + u_glowAnchor) * u_glowP.xy, h = u_glowP.xy * 2.0;
  return 0.25 * u_glowP.z * (textureLod(u_glow, uv + vec2(-h.x, -h.y), 0.0).rgb + textureLod(u_glow, uv + vec2(h.x, -h.y), 0.0).rgb
                           + textureLod(u_glow, uv + vec2(-h.x, h.y), 0.0).rgb + textureLod(u_glow, uv + vec2(h.x, h.y), 0.0).rgb);
}`,_m=Qa+`
uniform sampler2D u_src;
uniform vec2 u_srcTexel;
uniform vec2 u_anchor;
uniform float u_addGlow;     // 1: no quantise pass follows \u2014 the smooth glow is added here
${ju}
out vec4 o_color;
void main() {
  vec3 c = textureLod(u_src, (gl_FragCoord.xy + u_anchor) * 0.5 * u_srcTexel, 0.0).rgb;
  if (u_addGlow > 0.5) c += glowAt();
  o_color = vec4(c, 1.0);
}`,vm=Qa+`
${La}
${da}
uniform sampler2D u_src;     // smooth glow, BUF size
uniform sampler2D u_prev;    // r = level chosen last frame (0, 1, 2 \u2192 0, 85, 170 / 255)
uniform sampler2D u_gAux;    // r = z byte: which layer the pixel belongs to
uniform ivec2 u_clsAnchor[MAX_CLS];   // per scroll class: dither anchor (the grade pass's)
uniform ivec2 u_shift;       // previous buffer px = this px + shift (camera travel); x > 9000: no history
uniform vec3 u_q;            // x quantum (linear), y hysteresis (share of a level), z = 1: a half level below the first
uniform vec4 u_dw;           // dither width of a level edge (share of a level): x behind the play plane, y on it;
                             // z = step of the smooth glow behind the play plane (linear; 0 = smooth); w = z byte above which a pixel is behind
uniform float u_gsd;         // dither between two steps of the point lights' glow (0 = flat steps, 1 = a full ordered gradient)
${ju}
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
}`,km=3.5;Am=Object.freeze({}),Sn=(t,e)=>typeof t=="number"&&Number.isFinite(t)?t:e});var nh={};t1(nh,{AMBIENT_CEILING:()=>Ku,BLOOM_LAND:()=>Ju,BLOOM_LAND_GAIN:()=>th,DEBUG_VIEW_NAMES:()=>Vu,DEFAULT_HEIGHT:()=>Hu,DEFAULT_WIDTH:()=>$u,GI_GUARD_DEFAULT:()=>Wu,LIGHT_ENV_FIELDS:()=>ou,LIGHT_PASS_SLOTS:()=>Yu,PAD:()=>Da,RIM_PLANE:()=>Ns,RIM_SOLID:()=>Zu,captureToDataURL:()=>eh,createRenderer:()=>Rm,createResolvedEnv:()=>Qu,getLightPass:()=>Em,registerLightPass:()=>Sm,resolveEnv:()=>Ds});function Sm(t,e){if(!(t in Ps))throw new Error(`registerLightPass: unknown slot "${t}" (${Yu.join(", ")})`);Ps[t]=e}function Qu(){let t=e=>new Float32Array(e);return{camF:new Float64Array(2),camI:new Int32Array(2),time:t(1),skyTop:t(3),skyBottom:t(3),skyGlowColor:t(3),skyGlow:t(3),ambNear:t(3),ambFar:t(3),sunColor:t(3),sun:t(4),gi:t(4),light:t(4),fogNear:t(3),fogFar:t(3),fog:t(4),fog2:t(4),shaft:t(3),gain:t(2),lightGain:.35,grade:t(8),tint:t(3),opts:t(4),palette:null,paletteB:null,dark:0,darkFar:0,darkNow:0,darkT:0,darkEnv:null,farAmbNear:t(3),farAmbFar:t(3),farSun:t(3),frame:t(4),shaftCol:t(4),shaftQ:t(4),far:t(4),far2:t(4),misc:t(4),matK:t(4),warm:t(4),pt:t(4),ptT:t(3),ptV:t(3),ptOpt:t(4),ptN:t(2),ptTint:t(3),ptColor:t(4),ptNear:t(3),ptQ:t(4),spark:t(4),pool:t(4),ptDith:t(4),ptBreath:t(2),glowL:t(2),ptW:t(4),poolQ:t(4),ptArrive:-1,actor:t(4),toe:t(4),area:t(4*Ia),areaCount:0,areaCol:t(4*Ia),areaK:t(4*Ia),areaLv:t(3),rim:t(4),rimCol:t(4),rimK:t(4),rimP:t(4),playExt:Int32Array.of(-Pa,-Pa,Pa,Pa),fogL:t(12),fogLK:t(12),post:t(4),land:t(4),cls:null,skyGlowPar:0,skyGlowParY:0,giFar:t(4),frz:t(4),frzBand:t(4*qe),frzOverlay:!1,frzBeam:t(13),frzTex:null,ctx:null,darkMap:{on:!1,cols:0,rows:0,data:null,x:0,y:0,tile:8,mean:1,version:0},darkU:t(4),giSkyL:t(3),ambNear0:t(3),ambFar0:t(3),sunColor0:t(3),skyLv:t(4),skyRamp:t(12),toe2:t(4),ambL:t(12)}}function Ds(t,e,n,r,a){let i=Ve(r,a),s=t.sky||ze,o=s.glow||ze;Nn(e.skyTop,s.top,.03,.03,.03),Nn(e.skyBottom,s.bottom,.05,.05,.05),Nn(e.skyGlowColor,o.color,0,0,0),e.skyGlow[0]=pt(o.x,.5),e.skyGlow[1]=pt(o.y,.1),e.skyGlow[2]=pt(o.radius,.6);let l=t.ambient||ze;Nn(e.ambNear,l.near,.3,.3,.3),Nn(e.ambFar,l.far,.4,.4,.4);let c=t.sun||ze,f=c.enabled===!1?0:pt(c.intensity,t.sun?1:.6);Nn(e.sunColor,c.color,1,1,1),e.sunColor[0]*=f,e.sunColor[1]*=f,e.sunColor[2]*=f;let u=.35,h=.94;c.dir&&c.dir.length>=2&&(u=+c.dir[0]||0,h=+c.dir[1]||0);let m=Math.sqrt(u*u+h*h);m<1e-6?(u=0,h=1):(u/=m,h/=m),e.sun[0]=-u,e.sun[1]=-h,e.sun[2]=pt(c.wrap,.6),e.sun[3]=Math.min(1,Math.max(0,pt(c.face,1)));let d=t.gi||ze;e.gi[0]=pt(d.intensity,1),e.gi[1]=pt(d.depthFalloff,2),e.gi[2]=pt(d.normal,.7),e.gi[3]=pt(d.dirSign,1),e.gain[0]=pt(d.emissiveGain,1),e.gain[1]=pt(d.bgGain,.3)*e.gain[0],e.lightGain=pt(d.lightGain,.35);let g=t.grade||ze;e.light[0]=pt(t.fgLight,.1),e.light[1]=pt(t.emissiveGain,.5),e.light[2]=pt(g.bands,0),e.light[3]=pt(s.gain,1);let y=t.fog||ze;Nn(e.fogNear,y.near,.21,.21,.21),Nn(e.fogFar,y.far,.52,.52,.52),e.fog[0]=t.fog?pt(y.density,.825):0,e.fog[1]=pt(y.start,.46),e.fog[2]=pt(y.heightFalloff,0),e.fog[3]=pt(y.mist,0),e.fog2[0]=pt(y.baseY,NaN),e.fog2[1]=1/Math.max(1,pt(y.heightRange,a)),e.fog2[2]=1/Math.max(4,pt(y.mistScale,90*i)),e.fog2[3]=na(t,pt(y.mistSpeed,6*i));let M=t.shafts||ze;e.shaft[0]=pt(M.zNear,.5),e.shaft[1]=Math.max(pt(M.zFar,.95),e.shaft[0]+.01),e.shaft[2]=M.enabled===!1||M.enabled===void 0&&!t.shafts?0:pt(M.gain,1),e.frzOverlay=M.overlay==="far";let z=t.bloom||ze;e.grade[0]=pt(g.exposure,1),e.grade[1]=pt(g.contrast,1),e.grade[2]=pt(g.saturation,1),e.grade[3]=Math.min(1,Math.max(0,pt(g.dither,.03)));let x=t.dof;if(x&&typeof x=="object"&&x.enabled!==!1){let rt=Math.max(.005,pt(x.range,(xn.playMax-xn.playMin)*.5+.02));e.grade[4]=pt(x.focus,(xn.playMin+xn.playMax)*.5),e.grade[5]=rt,e.grade[6]=Math.min(1,Math.max(0,pt(x.strength,.6))),e.grade[7]=1/rt}else e.grade[4]=0,e.grade[5]=0,e.grade[6]=0,e.grade[7]=0;Nn(e.tint,g.tint,1,1,1),e.palette=t.palette??null,e.paletteB=t.paletteB??null,e.opts[0]=Math.min(1,Math.max(0,pt(g.shoulder,.6))),e.opts[1]=e.paletteB!==null?Math.min(1,Math.max(0,pt(t.paletteMix,0))):0,e.opts[2]=0,e.opts[3]=z.enabled===!1?0:pt(z.gain,1),n&&(e.ctx=n,n.cls=e.cls);let p=t.well;if(e.skyGlowPar=0,e.skyGlowParY=0,p&&typeof p.x=="number"){let rt=pt(p.parallax,.25);e.cls&&e.cls.far>=0?(e.skyGlow[0]=p.x/r,e.skyGlowPar=rt,typeof p.y=="number"&&(e.skyGlow[1]+=p.y/a,e.skyGlowParY=rt)):(e.skyGlow[0]=(p.x-Math.floor(e.camF[0]*rt))/r,typeof p.y=="number"&&(e.skyGlow[1]=(p.y-Math.floor(e.camF[1]*rt))/a))}let b=e.darkMap,w=!!(b&&b.on&&b.data),T=Math.min(1,Math.max(0,pt(t.dark,0)*Math.max(0,pt(t.darkGain,1)))),R=w?T*b.mean:T,_=1-R;e.dark=T;let G=T;if(typeof t.darkFar=="number"){let rt=Math.min(1,Math.max(0,t.darkFar*Math.max(0,pt(t.darkFarGain,1)))),dt=e.time[0],vt=dt-e.darkT;e.darkEnv!==t||!(vt>=0)||vt>1?e.darkNow=rt:vt>0&&(e.darkNow+=(rt-e.darkNow)*(1-Math.exp(-vt*Math.max(0,pt(t.darkFarRate,3.5)))),Math.abs(rt-e.darkNow)<.002&&(e.darkNow=rt)),e.darkT=dt,e.darkEnv=t,G=Math.round(e.darkNow*500)/500}e.darkFar=G;let I=1-G,B=Math.min(1,Math.max(0,pt(t.darkAmbient,.6))),W=1-B*R;n&&(n.skyScale=_),e.darkU[0]=T,e.darkU[1]=B,e.darkU[2]=_,e.darkU[3]=w?1:0,Nn(e.giSkyL,d.sky,0,0,0),e.giSkyL[0]*=_,e.giSkyL[1]*=_,e.giSkyL[2]*=_;for(let rt=0;rt<3;rt++)e.ambNear0[rt]=e.ambNear[rt],e.ambFar0[rt]=e.ambFar[rt],e.sunColor0[rt]=e.sunColor[rt],e.farAmbNear[rt]=e.ambNear[rt]*I,e.farAmbFar[rt]=e.ambFar[rt]*I,e.farSun[rt]=e.sunColor[rt]*I,e.ambNear[rt]*=W,e.ambFar[rt]*=W,e.sunColor[rt]*=_,e.fogNear[rt]*=I,e.fogFar[rt]*=I;e.shaft[2]*=I,e.light[3]*=I;let Z=Math.max(0,pt(d.far,Fm))*I*e.gi[0];Nn(e.giFar,d.sky,0,0,0),e.giFar[0]*=Z,e.giFar[1]*=Z,e.giFar[2]*=Z,e.giFar[3]=e.cls&&e.cls.far>=0?1:0;let J=t.frame&&(t.frame.length>=3?t.frame:t.frame.color);J&&J.length>=3?(Nn(e.frame,J,0,0,0),e.frame[3]=Math.min(.5,Math.max(.01,pt(t.frame.length>=3?void 0:t.frame.z,e.frameZ0??xn.frameZ)))):e.frame[3]=0;let V=M.streak||ze,q=pt(M.intensity,.75)*.4;Nn(e.shaftCol,M.color,1,1,1),e.shaftCol[0]*=q,e.shaftCol[1]*=q,e.shaftCol[2]*=q,e.shaftCol[3]=Math.min(1,Math.max(0,pt(V.contrast,.26)));let H=c.farWellRange||ze;e.shaftQ[0]=Math.max(0,Math.round(pt(M.levels,3))),e.shaftQ[1]=Math.max(.001,pt(M.levelTop,.9)),e.shaftQ[2]=pt(H[0],.05),e.shaftQ[3]=Math.max(pt(H[1],.35),e.shaftQ[2]+.001);let v=!!(t.shafts&&typeof t.shafts=="object"&&t.shafts.enabled!==!1);e.far[0]=v?Math.min(1,Math.max(0,pt(c.farWell,0))):0,!v&&pt(c.farWell,0)>0&&!Xu&&(Xu=!0,console.warn("[renderer] env.sun.farWell needs env.shafts (the well is the shaft haze): ignored, the far layers take the key everywhere. Light far planes without visible haze: shafts.intensity 0; shade part of a band: sun.farShadow + castKeyShade / paintKeyShade.")),e.far[1]=Math.max(.05,pt(t.litClamp,.7)),e.far[2]=Math.max(0,pt(y.mistFps,10)),e.far[3]=Math.min(1,Math.max(0,pt(y.form,0)));let A=c.farShadow;e.far2[0]=A==null||A===!1?0:1,e.far2[1]=Math.min(1,Math.max(0,typeof A=="number"?A:.15)),e.far2[2]=Math.min(1,Math.max(0,pt((t.ambient||ze).form,0))),e.far2[3]=Math.min(1,Math.max(0,pt(y.hue,0))),e.misc[0]=Math.max(0,pt(M.sky,1)),e.misc[1]=Math.min(.5,Math.max(0,pt((t.lights||ze).penumbra,0))),e.misc[2]=Math.min(1,Math.max(0,pt(c.farShadowAir,1))),e.misc[3]=Math.min(1,Math.max(0,pt(y.keepShade,0)));let E=t.occlusion||ze,F=t.bloom||ze;e.matK[1]=Math.min(1,Math.max(0,pt(E.fill,.6))),e.matK[2]=Math.min(1,Math.max(0,pt(E.key,.3))),e.matK[3]=F.enabled!==!1?Math.max(.05,pt(F.threshold,.95))*.98:0;let X=t.warmCap;if(X&&typeof X=="object"){let rt=X.ratio||ze;e.warm[0]=Math.max(.05,pt(X.clamp,.45)),e.warm[1]=Math.min(1,Math.max(.1,pt(X.knee,.6))),e.warm[2]=pt(rt[0],1.15),e.warm[3]=pt(rt[1],1.6)}else e.warm[0]=1,e.warm[1]=1,e.warm[2]=0,e.warm[3]=0;let j=t.lights||ze,P=j.steps||ze;e.pt[0]=j.enabled===!1?0:Math.max(0,pt(j.k,3)),e.pt[1]=Math.max(.01,pt(j.falloff,.55)),e.pt[2]=Math.max(.1,pt(j.cutoff,2)),e.pt[3]=Math.min(16,Math.max(0,Math.round(pt(j.budget,0))));for(let rt=0;rt<3;rt++){let dt=P[rt];e.ptT[rt]=dt?pt(dt[0],qu[rt]):qu[rt],e.ptV[rt]=dt?pt(dt[1],Gu[rt]):Gu[rt]}e.ptOpt[0]=Math.min(1,Math.max(0,pt(j.shadowMin,0))),e.ptOpt[1]=Math.max(.5,pt(j.soak,28*i)),e.ptOpt[2]=Math.max(.25,pt(j.shadow,6*i)),e.ptOpt[3]=Math.max(0,pt(j.free,3*i)),e.ptN[0]=pt(j.normal,.3),e.ptN[1]=Math.max(1,pt(j.stride,2)),Nn(e.ptTint,j.tint,1,1,1),j.color&&j.color.length>=3?(Nn(e.ptColor,j.color,1,1,1),e.ptColor[3]=1):e.ptColor[3]=0,Nn(e.ptNear,j.tintNear,1,1,1);let Y=j.spark||ze;if(e.ptQ[0]=Math.round(pt(j.levels,0)),e.ptQ[1]=Math.min(.95,Math.max(.05,pt(j.fade,.4))),e.ptQ[2]=Math.min(1,Math.max(0,pt(Y.self,.2))),e.ptQ[3]=0,e.spark[0]=e.pt[0]>0&&Y.enabled!==!1?Math.max(0,pt(Y.k,.5)):0,e.spark[1]=Math.max(.2,pt(Y.reach,1.5)),e.spark[2]=Math.min(1,Math.max(0,pt(Y.lit,.12))),e.spark[3]=0,t.actorLight&&t.actorLight.length>=3?(Nn(e.actor,t.actorLight,0,0,0),e.actor[3]=1):e.actor[3]=0,t.toe&&t.toe.length>=3){let rt=pt(t.toe[3],0);Nn(e.toe,t.toe,0,0,0),e.toe[3]=rt>0?1+Math.max(1.5,rt):1}else e.toe[3]=0;let k=j.pool||ze,L=Math.min(1,Math.max(0,(T-.05)/.25));e.pool[0]=e.pt[0]>0&&k.enabled!==!1?Math.max(0,pt(k.k,2.2))*(w?L>0?1:0:L*L*(3-2*L)):0,e.pool[1]=Math.max(.2,pt(k.reach,1.8)),e.pool[2]=Math.max(0,pt(k.min,.2)),e.pool[3]=k.own===!1?0:1,e.ptDith[0]=Math.min(1,Math.max(0,pt(j.dither,.02))),e.ptDith[1]=Math.max(0,Math.round(pt(Y.levels,3))),e.ptDith[2]=Math.min(1,Math.max(0,pt(Y.dither,.1))),e.ptDith[3]=0;let O=j.glow||ze;e.glowL[0]=e.pt[0]>0?Math.max(0,pt(O.k,1)):0,e.glowL[1]=Math.max(.1,pt(O.reach,.6)),e.ptW[0]=Math.min(1,Math.max(0,pt(j.wobble,.4))),e.ptW[1]=Math.min(1,Math.max(0,pt(Y.wobble,.35))),e.ptW[2]=Math.min(2,pt(k.normal,.55)),e.ptW[3]=1/Math.max(2,pt(j.wobbleScale,9*i)),e.poolQ[0]=Math.max(0,Math.round(pt(k.levels,0))),e.poolQ[1]=Math.min(1,Math.max(0,pt(k.dither,0))),e.poolQ[2]=Math.min(1,Math.max(0,pt(k.wobble,e.ptW[0]))),e.poolQ[3]=0,e.ptArrive=pt(j.arrive,-1),e.ptBreath[0]=Math.min(.1,Math.max(0,pt(j.breath,.02))),e.ptBreath[1]=e.ptBreath[0]>0?6.2831853*Math.floor(e.time[0]*10)/(10*Math.max(.5,Ao(t,pt(j.breathPeriod,4.2)))):0;let $=o.ramp;if(e.skyLv[0]=e.cls&&e.cls.far>=0?Math.min(4,Math.max(0,Math.round(pt(o.levels,s.glow?3:0)))):0,e.skyLv[1]=Math.min(1,Math.max(0,pt(o.dither,.2))),e.skyLv[2]=Math.max(0,pt(o.radiusY,0)),e.skyLv[3]=$&&$.length>=e.skyLv[0]&&e.skyLv[0]>0?1:0,e.skyLv[3]>0)for(let rt=0;rt<4&&rt<$.length;rt++){let dt=$[rt]||ze;e.skyRamp[rt*3]=pt(dt[0],0),e.skyRamp[rt*3+1]=pt(dt[1],0),e.skyRamp[rt*3+2]=pt(dt[2],0)}let at=t.toeAlbedo;e.toe2[0]=at&&at.length>=2?Math.min(.9,Math.max(0,pt(at[0],0))):0,e.toe2[1]=at&&at.length>=2?1/Math.max(1e-4,pt(at[1],.05)):0,e.toe2[2]=Math.max(0,pt(y.emissiveCut,0)),e.toe2[3]=at?Math.min(0,Math.max(-1,pt(at[2],-1))):-1;for(let rt=0;rt<3;rt++){let dt=rt===0?l.bg1:rt===1?l.bg2:l.bg3,vt=rt*4;dt&&dt.length>=3?(e.ambL[vt]=pt(dt[0],0)*I,e.ambL[vt+1]=pt(dt[1],0)*I,e.ambL[vt+2]=pt(dt[2],0)*I,e.ambL[vt+3]=1):e.ambL[vt+3]=0}let Mt=t.areaGlow||ze,St=Mt.enabled===!1?null:t.areas,Nt=Math.max(0,pt(Mt.gain,1)),It=0;if(St&&St.length&&Nt>0){let rt=Mt.color&&Mt.color.length>=3?Mt.color:zm,dt=pt(Mt.spread,1),vt=Math.min(1,Math.max(0,pt(Mt.wobble,.25)));for(let $t=0;$t<St.length&&It<Ia;$t++){let xt=St[$t];if(!xt||typeof xt.x!="number"||typeof xt.y!="number")continue;let Gt=typeof xt.level=="number"?Math.round(Math.min(1,Math.max(0,xt.level))*8)/8:1;if(!(Gt>0))continue;let K=It*4,lt=(xt.shape??Mt.shape)==="pool";e.area[K]=xt.x,e.area[K+1]=xt.y,lt?(e.area[K+2]=Math.max(4,pt(xt.w,80*i)*.5*dt),e.area[K+3]=Math.max(4,pt(xt.h,pt(xt.w,80*i))*.5)):(e.area[K+2]=Math.max(4,pt(xt.w,40*i)*.5*dt),e.area[K+3]=Math.max(8,pt(xt.h,pt(Mt.height,110*i))));let ht=xt.color&&xt.color.length>=3?xt.color:rt,ct=Nt*I*Math.max(0,pt(xt.gain,1))*Gt;e.areaCol[K]=ht[0],e.areaCol[K+1]=ht[1],e.areaCol[K+2]=ht[2],e.areaCol[K]*=ct,e.areaCol[K+1]*=ct,e.areaCol[K+2]*=ct,e.areaCol[K+3]=Math.min(1,Math.max(0,pt(xt.onMaterial,pt(Mt.onMaterial,0)))),e.areaK[K]=lt?1:0,e.areaK[K+1]=Math.min(1,Math.max(0,pt(xt.falloff,pt(Mt.falloff,1)))),e.areaK[K+2]=lt?vt:0,e.areaK[K+3]=i===1?0:1/(9*i),It++}let kt=Mt.levels||ze;e.areaLv[0]=pt(kt[0],1),e.areaLv[1]=pt(kt[1],.55),e.areaLv[2]=pt(kt[2],.25)}e.areaCount=It;let At=t.rim,tt=At&&typeof At=="object"&&At.enabled!==!1?Math.max(0,pt(At.gain,1)):0;if(tt>0||At&&(pt(At.emissive,0)>0||pt(At.glow,0)>0)&&At.enabled!==!1){let rt=u,dt=h;At.dir&&At.dir.length>=2&&(+At.dir[0]||+At.dir[1])&&(rt=+At.dir[0]||0,dt=+At.dir[1]||0);let vt=Math.max(Math.abs(rt),Math.abs(dt),1e-6);e.rim[0]=0-Math.round(rt/vt),e.rim[1]=0-Math.round(dt/vt),e.rim[2]=Math.min(4,Math.max(1,Math.round(pt(At.width,1)))),e.rim[3]=At.fg===!1?0:At.fg==="all"?2:1;let kt=At.plane===!0;if(kt){let Gt=Math.hypot(rt,dt)||1,K=Math.min(4,Math.max(1,pt(At.width,Ns.width))),lt=Math.round(K*Math.abs(rt)/Gt),ht=Math.round(K*Math.abs(dt)/Gt);e.rimP[0]=rt>0?0-lt:lt,e.rimP[1]=dt>0?0-ht:ht,e.rimP[2]=Math.min(24,Math.max(1,Math.round(pt(At.minThick,Ns.minThick*i)))),e.rimP[3]=0,e.rim[3]=At.fg===!0?1:At.fg==="all"?2:0}else e.rimP[0]=0,e.rimP[1]=0,e.rimP[2]=0,e.rimP[3]=0;let $t=At.color&&At.color.length>=3?At.color:c.color&&c.color.length>=3?c.color:Lm;e.rimCol[0]=$t[0]*tt*I,e.rimCol[1]=$t[1]*tt*I,e.rimCol[2]=$t[2]*tt*I,e.rimCol[3]=1,e.rimK[0]=Math.max(0,pt(At.emissive,0)),e.rimK[1]=Math.max(0,pt(At.glow,0));let xt=kt||At.line===!0||At.line!==!1&&(At.solid!==void 0||At.bloom!==void 0);e.rimK[2]=xt?1+Math.min(1,Math.max(0,pt(At.solid,kt?Ns.solid:Zu))):0,e.rimK[3]=xt&&At.bloom!==!0&&z.enabled!==!1?Math.max(.05,pt(z.threshold,.95))*.98:0}else e.rimCol[0]=0,e.rimCol[1]=0,e.rimCol[2]=0,e.rimCol[3]=0,e.rimK[0]=0,e.rimK[1]=0,e.rimK[2]=0,e.rimK[3]=0,e.rimP[2]=0;let zt=y.layers||ze;for(let rt=0;rt<3;rt++){let dt=rt===0?zt.bg1:rt===1?zt.bg2:zt.bg3,vt=rt*4,kt=dt&&dt.color;kt&&kt.length>=3?(e.fogL[vt]=pt(kt[0],0)*I,e.fogL[vt+1]=pt(kt[1],0)*I,e.fogL[vt+2]=pt(kt[2],0)*I,e.fogL[vt+3]=1):e.fogL[vt+3]=0,dt&&typeof dt.amount=="number"?(e.fogLK[vt]=2,e.fogLK[vt+1]=Math.min(1,Math.max(0,dt.amount))):dt&&typeof dt.density=="number"?(e.fogLK[vt]=1,e.fogLK[vt+1]=Math.max(0,dt.density)):(e.fogLK[vt]=0,e.fogLK[vt+1]=0)}e.post[0]=Math.max(0,pt(z.quant,.05)),e.post[1]=Math.min(1,Math.max(0,pt(g.ditherFar,0))),e.land[0]=Math.min(1,Math.max(0,pt(z.land,Ju))),e.land[1]=Math.max(0,pt(z.landGain,th)),e.land[2]=Math.max(0,pt(z.landMax,1.5))}function Rm(t,e={}){let n=Math.max(16,Math.round(e.width??$u)),r=Math.max(16,Math.round(e.height??Hu)),a=n+2*Da,i=r+2*Da,s=e.depth,o=s?typeof s.glsl=="string"&&s.Z?s:Qo(s):xn,l=Object.freeze({width:a,height:i,depth:o,viewWidth:n,viewHeight:r,pad:Da}),c=C=>Number.isInteger(C)?C.toFixed(1):String(C),f=`${o.glsl}#define VIEW_W ${c(n)}
#define VIEW_H ${c(r)}
#define VIEW_HALF vec2(${c(n/2)}, ${c(r/2)})
`,u=e.letterbox??[.027,.031,.039],h=new Float32Array([u[0],u[1],u[2],1]),m=e.autoResize!==!1,d=e.subpixel!==!1,g=!!e.debugGL,y=e.nopasses,M=y===!0||y==="1"||y==="true"||y==="all",z=new Set(Array.isArray(y)?y.map(String):typeof y=="string"&&!M?y.split(",").map(C=>C.trim()):[]),x=C=>!(M||z.has(C)),p,b,w=new As;w.defaultZ=o.Z.ACTOR;let T=new xi,R=new yi(n,r),_,G,I,B,W,Z,J,V,q=null,H=e.passes||{},v=C=>({name:C,factory:H[C]===!1||H[C]===null?null:H[C]||Ps[C],pass:null,failed:!1,white:Tm[C]}),A={sun:v("sun"),gi:v("gi"),shafts:v("shafts"),bloom:v("bloom")},E=Qu();E.frameZ0=o.frameZ;let F=ze,X=[],j=e.quality??"high",P=new Float64Array(4),Y=0,k=1,L=2,O=3,$=!1,at=!1,Mt=!1,St=e.profile!==!1,Nt=performance.now(),It=e.scale??0,At=0,tt=0,zt=new Float32Array(2),rt=Math.max(0,Math.min(128,(e.guard??Wu)|0)),dt=null,vt=new Set,kt,$t=[],xt=[],Gt=Math.round((o.playMax+.02)*255),K=new Set,lt={layer:null,zb:0};function ht(C,Q){let st=256,bt=-1;for(let Ct=0;Ct<xt.length;Ct++){let Xt=xt[Ct],pe=Math.floor(C-Xt.x),ee=Math.floor(Q-Xt.y);if(pe<0||ee<0||pe>=Xt.width||ee>=Xt.height)continue;let Tt=(ee*Xt.width+pe)*4,_e=Xt.aux[Tt];_e===0||_e>Gt||_e>=st||(st=_e,bt=Xt.albedo[Tt+3],lt.layer=Xt,lt.zb=_e)}return bt}let ct=0;function ot(){let C=0,Q=0,st=-1;if(xt.length===0){re.lightsInSolid=0;return}for(let bt=0;bt<ye;bt++){let Ct=Jt[bt];!(Ct.intensity>0)||!(Ct.radius>0)||ht(Ct.x,Ct.y)<128||(C++,st<0&&(st=bt),Q=Math.imul(Q^bt+1,16777619),Q=Math.imul(Q^Math.round(Ct.x),16777619),Q=Math.imul(Q^Math.round(Ct.y),16777619))}re.lightsInSolid=C,C>0&&Q!==ct&&K.size<64&&ft(st),ct=Q}function ft(C){let Q=[],st=0;for(let bt=C;bt<ye;bt++){let Ct=Jt[bt];if(!(Ct.intensity>0)||!(Ct.radius>0))continue;let Xt=ht(Ct.x,Ct.y);if(Xt<128)continue;let pe=Ct.name||`${Ct.kind}@${Math.round(Ct.x)},${Math.round(Ct.y)}`;K.has(pe)||(K.add(pe),st++,Q.length<4&&Q.push(`${Ct.name?`"${Ct.name}"`:`#${bt}`} (${["plain","point","spark","glow"][Ct.kind]||"plain"} at ${Math.round(Ct.x)},${Math.round(Ct.y)}: layer "${lt.layer.name}", occ ${Xt}, z ${(lt.zb/255).toFixed(2)})`))}st!==0&&console.warn(`[renderer] ${st} light(s) sit INSIDE a play-plane occluder: ${Q.join(", ")}${st>Q.length?`, +${st-Q.length} more`:""}. Blocked in every direction, such a light shows a hard star-shaped core and leaves the wall round it dark. Back walls, panels and fixtures behind the actors take occ 0 \u2014 brush({ z: Z.WALL, occ: 0 }) before painting them (a parallax-1 layer starts at occ 255) \u2014 or move the light out of the solid (stats.lightsInSolid counts them).`)}let mt=!1;function wt(){if(mt||!F.palette)return;let C=F.lights,Q=F.grade;if(!(C&&C.dither>ea.lights||Q&&Q.dither>ea.grade))return;mt=!0;let st=l0(F);st&&console.warn(`[renderer] ${st}`)}let jt=!1;function nt(){let C=F.ambient?F.ambient.ceiling:void 0,Q=typeof C=="number"&&C>0?C:Ku,st=0;for(let Xt=0;Xt<ye;Xt++){let pe=Jt[Xt];if(!(pe.intensity>0)||!(pe.radius>0))continue;let ee=gi(pe.color)*pe.intensity;ee>st&&(st=ee)}let bt=gi(E.ambNear),Ct=gi(E.sunColor)+st;if(!(Ct>1e-4)||!(bt>Q*Ct*1.02)){re.ambientCeiling=0;return}re.ambientCeiling=Math.round(bt/Ct*100)/100,!(jt||!C)&&(jt=!0,console.warn(`[renderer] ambient ceiling: env.ambient.near (luma ${bt.toFixed(3)}) is ${Math.round(100*bt/Ct)} % of the key (sun + the strongest light, luma ${Ct.toFixed(3)}); past ${Math.round(Q*100)} % the lit and the shaded side sit under one stop apart and the scene reads flat. Lower ambient.near (0.05\u20130.3 of the key) or raise the key; shade keeps its form through ambient.form and the toe, not through more fill (stats.ambientCeiling).`))}let Pt=1,N=1,U=new Float64Array(4),ut=new Uint32Array(U.buffer),Dt=-1,Et=-1,_t=!1,Ft=!1,Rt=new Uint8Array(4),Bt=e.shaftMarch===!0,qt=!0,Qt=null,te=-1,se=!1,ne=8,Vt=!1,we=null,be=e.skyMap!==!1,ve=-1,Ee="",Ge=NaN,Ae=0,me=0,Ce=!1,Re=!1,Wt=new Int32Array(10),Fe=new Int32Array(5),et=0,Ot=new Int32Array(4),Ht=Ur,Zt=bf({tier:()=>j,apply:(C,Q)=>Ga(C,Q)}),Jt=[],he=[],ue=[],ye=0,Yt={gAlbedo:null,gAux:null,gMat:null,matOn:!1,matTab:null,sun:null,gi:null,giDir:null,shafts:null,giRange:0},$e=null,ce=-1;function mn(C){if($e===C&&ce===ms()||($e=C,ce=ms(),!af()))return;let Q=C&&C.grade||ze,st=[];pt(Q.saturation,1)!==1&&st.push(`grade.saturation ${Q.saturation} shifts it (set 1, or paint the tone you want after the desaturation)`),pt(Q.shoulder,.6)<.999&&pt(Q.exposure,1)>1.5&&st.push(`grade.exposure ${Q.exposure} pushes it into the shoulder`),b.floatTargets||st.push("no float render targets: bloom may still land on it"),C&&C.palette&&pt(Q.dither,.03)>.2&&st.push("a wide grade.dither does not touch it, but a tone that is not a palette entry snaps to the nearest one"),st.length&&console.warn(`[renderer] an unlit material's fixed tone is not exact under this env: ${st.join("; ")}.`)}let Be,oe,Ut={gl:null,caps:null,width:a,height:i,viewWidth:n,viewHeight:r,pad:Da,gAlbedo:null,gAux:null,scene:null,env:ze,time:0,dt:0,frame:0,camera:{x:0,y:0},cameraF:{x:0,y:0},quality:j,timer:null,lights:ue,sunTex:null,giTex:null,shaftsTex:null,fieldStatic:!1,sceneStatic:!1,sceneEmpty:!1,giFull:!1,guard:0,sceneWide:null,gAlbedoWide:null,skyMap:null},Te={gbuffer:0,extract:0,sun:0,gi:0,shafts:0,composite:0,fx:0,bloom:0,lut:0,ui:0,present:0,total:0},re={frame:0,drawCalls:0,instances:0,batchInstances:0,fxInstances:0,uiInstances:0,lights:0,submitMs:Te,passMs:Te,gpuMs:null,giSkipped:"none",calibration:null,glErrors:0,contextLost:!1,scale:1,lutBuildMs:0,lightFreezes:0,lightFreezeCams:0,lightFreezeMs:0,restoreMs:[0,0],skyMap:{bakes:0,partial:0,views:0,done:0,ready:!1,tier:"",bytes:0},autoTier:"",gpuBytes:0,passesOff:[],points:0,pointCandidates:0,lightBudget:null,lightsInSolid:0,ambientCeiling:0,key:{sun:0,shadows:0,cast:0,cookie:0,drift:0,shafts:0,rim:0,farShadow:0,cloud:0,cookieFar:0}};function sn(){let C=re.key,Q=F.sun||ze,st=Q.cookie||ze,bt=Q.cast||ze,Ct=F.shafts,Xt=Q.enabled!==!1&&gi(E.sunColor)>1e-4;C.sun=Xt?Math.round(gi(E.sunColor)*1e3)/1e3:0,C.shadows=Xt&&pt(Q.shadowLength,90)>0?Math.min(1,Math.max(0,pt(Q.shadowStrength,1))):0,C.cast=Xt&&bt.enabled!==!1&&pt(bt.dist,160)>0?1:0,C.cookie=Xt?Math.min(1,Math.max(0,pt(st.contrast,0))):0,C.drift=C.cookie>0?Math.abs(na(F,pt(st.speed,0))):0,C.cloud=C.cookie>0&&st.kind==="cloud"?1:0,C.cookieFar=C.cookie>0?Math.min(1,Math.max(0,pt(st.far,0))):0,C.shafts=Ct&&typeof Ct=="object"&&Ct.enabled!==!1?Math.max(0,pt(Ct.intensity,.75)):0,C.rim=E.rimCol[3]>.5?E.rimP[2]>.5?3:E.rimK[2]>.5?2:1:0,C.farShadow=E.far2[0]}let An=new Set,Pn=new Set;function Gn(C,Q=!1){if(C.pass=null,C.failed=!1,!(!Q&&!x(C.name)||!C.factory)){try{if(C.pass=C.factory(p,b,l),!C.pass||typeof C.pass.render!="function")throw new Error("factory did not return a pass");typeof C.pass.setQuality=="function"&&C.pass.setQuality(j)}catch(st){C.pass=null,C.failed=!0,console.warn(`[renderer] ${C.name} pass could not be created \u2014 using a neutral texture.`,st)}ie()}}function yn(){re.passesOff.length=0;for(let C of["sun","gi","shafts","bloom"])(!A[C].pass||A[C].failed||vt.has(C))&&re.passesOff.push(C)}function _n(){let C=A.gi.pass;C&&!A.gi.failed&&typeof C.resetHistory=="function"&&C.resetHistory();let Q=A.bloom.pass;Q&&!A.bloom.failed&&typeof Q.resetHistory=="function"&&Q.resetHistory(),Dt=-1,Et=-1}function un(){p.bindFramebuffer(p.FRAMEBUFFER,null),p.readPixels(0,0,1,1,p.RGBA,p.UNSIGNED_BYTE,Rt)}function Jn(C){wn._frame(),wn._frame(),un();let Q=performance.now();for(let bt=0;bt<C;bt++)wn._frame();un();let st=performance.now();return un(),(st-Q-(performance.now()-st))/C}function Cn(C){j=C,Ut.quality=C;for(let bt of["sun","gi","shafts","bloom"]){let Ct=A[bt];if(Ct.pass&&!Ct.failed&&typeof Ct.pass.setQuality=="function")try{Ct.pass.setQuality(C)}catch(Xt){console.warn(`[renderer] ${bt}.setQuality failed`,Xt)}}let Q=A.gi.pass;!(C!=="low"&&Q&&!A.gi.failed&&(typeof Q.wantsGuard!="function"||Q.wantsGuard(C)))&&!at&&_&&(_.freeWide(),dt&&(dt.dispose(),dt=null)),Dt=-1,Et=-1,Vt=!1}function Ga(C,Q){if(Cn(C),re.autoTier=C,typeof wn.onAutoQuality=="function")try{wn.onAutoQuality(C,Q)}catch(st){console.warn("[renderer] onAutoQuality threw",st)}}function Ta(){!Zt.on||_t||Zt.frame(performance.now())}function lo(C){Zt.on&&Zt.hold(C,performance.now())}function $n(){Zt.on&&Zt.newScene(performance.now())}function or(){if(se)return!0;if(le!==-1&&F===Qt&&N===te&&(re.frame&15)!==0)return!1;Qt=F,te=N;let C=Ne();return C===le?!1:(le=C,!0)}function Xe(){let C=St?performance.now():0,Q=Wd(ne)===!0;if(se=Q,!Q){let st=A.shafts.pass;if(st&&!A.shafts.failed&&typeof st.freezeRelease=="function")try{st.freezeRelease()}catch{}}St&&(re.lightFreezeMs=performance.now()-C),lo(8),Vt=!1}let Se=96,Ie=1,S=24,D=96;function it(){let C=null;for(let Q=0;Q<X.length;Q++){let st=X[Q],bt=st&&st.parallax;st&&(!bt||bt[0]===1&&bt[1]===1)&&(!C||st.name==="play")&&(C=st)}return C&&(C.width|0)>0&&(C.height|0)>0?C:null}function yt(){let C=F.gi||ze;return Math.round((pt(C.skyBelow,1)*7.9+pt(C.solidDepth,4)*.61+pt(C.sceneScale,1)*2.11+rt*.0131)*1e3)|0}function gt(C,Q,st,bt){let Ct=Wt[2],Xt=Wt[3],pe=0,ee=0,Tt=Ct,_e=Xt;st>0&&bt>0&&(pe=Math.max(0,Math.floor(C)),ee=Math.max(0,Math.floor(Q)),Tt=Math.min(Ct,Math.ceil(C+st)),_e=Math.min(Xt,Math.ceil(Q+bt))),Fe[4]&&(pe=Math.min(pe,Fe[0]),ee=Math.min(ee,Fe[1]),Tt=Math.max(Tt,Fe[2]),_e=Math.max(_e,Fe[3])),Fe[0]=pe,Fe[1]=ee,Fe[2]=Tt,Fe[3]=_e,Fe[4]=1,et=re.frame}function Lt(C,Q=!1){let st=A.gi.pass,bt=we,Ct=be&&!!bt&&bt.ok&&!!st&&!A.gi.failed&&!vt.has("gi")&&typeof st.bakeSky=="function";if(!Ct||j==="low"||_.pending>0){if(!Ct&&bt&&(bt.map||bt.building))bt.cancel(),bt.release(),ve=-1,me=0,Ae=0,Ce=!1;else if(bt&&bt.building&&j==="low"&&(bt.cancel(),ve=-1,Ae=me,Ce=!1,Re=!1,st&&typeof st.bakeSky=="function"))try{st.bakeSky(null)}catch{}Ut.skyMap=null,re.skyMap.ready=!1;return}let Xt=bt,pe=(F.gi||ze).sky;if(!Xt.building&&!(pe&&(pe[0]>0||pe[1]>0||pe[2]>0))){Ut.skyMap=null,re.skyMap.ready=!1;return}if(ve!==N||me>0&&Ae>=me&&(Ge!==yt()||Ht.indexOf(j)>Ht.indexOf(Ee))){let ee=ve!==N;ve=N,Fe[4]=0;let Tt=it();if(Xt.cancel(),me=0,Ae=0,Ce=!1,Re=!1,!Tt||!Xt.begin(Tt.x|0,Tt.y|0,Tt.width|0,Tt.height|0,null,!ee))Xt.release();else{let _e=Tt.width|0,Pe=Tt.height|0,gn=Math.max(0,_e-n),Oe=Math.max(0,Pe-r),vn=gn>0?Math.ceil(gn/(n-Se))+1:1,ge=Oe>0?Math.ceil(Oe/(r-Se))+1:1;Wt[0]=Tt.x|0,Wt[1]=Tt.y|0,Wt[2]=_e,Wt[3]=Pe,Wt[4]=vn,Wt[5]=ge,Wt[6]=vn>1?Math.max(1,Math.round(n-gn/(vn-1))):1,Wt[7]=ge>1?Math.max(1,Math.round(r-Oe/(ge-1))):1,me=vn*ge,Ce=ee,Ee=j,Ge=yt(),re.skyMap.bakes++,re.skyMap.views=me,re.skyMap.tier=j}}else Fe[4]&&me>0&&Ae>=me&&(C||re.frame-et>=S)&&(Fe[4]=0,Xt.begin(Wt[0],Wt[1],Wt[2],Wt[3],null,!0)&&(Ae=0,Re=!1,Ee=j,re.skyMap.partial++));if(Ae<me&&Xt.building&&(C||!Q)){let ee=Wt[4],Tt=Wt[5],_e=Math.max(0,Wt[2]-n),Pe=Math.max(0,Wt[3]-r),gn=typeof st.wantsGuard!="function"||st.wantsGuard(j)?rt:0,Oe=E.camF[0],vn=E.camF[1],ge=E.camI[0],Un=E.camI[1],pn=E.gain[0],cn=E.gain[1];E.gain[0]=0,E.gain[1]=0;let Fn=C?me:Ie,mr=!0;try{for(;Ae<me&&Fn>0;){let $o=Ae%ee,Ol=Ae/ee|0,pr=Wt[0]+(ee>1?Math.round($o*_e/(ee-1)):0),oa=Wt[1]+(Tt>1?Math.round(Ol*Pe/(Tt-1)):0);if(Ae++,Re){let xr=pr-Wt[0],yr=oa-Wt[1];if(xr>=Ot[0]+Ot[2]||xr+n<=Ot[0]||yr>=Ot[1]+Ot[3]||yr+r<=Ot[1])continue}if(Fn--,E.camF[0]=pr,E.camF[1]=oa,E.camI[0]=pr,E.camI[1]=oa,_.render(E,null),gn>0){_.renderWide(E,null,gn);let xr=_.wideTarget;(!dt||dt.target.width!==a+2*gn)&&(dt&&dt.dispose(),dt=zs(p,b,{width:a+2*gn,height:i+2*gn})),dt.render(xr.tex[0],xr.tex[1],E,he,0,gn),G.copyFrom(dt.target,gn),Ut.sceneWide=dt.texture,Ut.gAlbedoWide=xr.tex[0],Ut.guard=gn}else G.render(_.albedo,_.aux,E,he,0),Ut.sceneWide=null,Ut.gAlbedoWide=null,Ut.guard=0;Ut.gAlbedo=_.albedo,Ut.gAux=_.aux,Ut.scene=G.texture,Ut.env=F,Ut.camera.x=pr,Ut.camera.y=oa,Ut.cameraF.x=pr,Ut.cameraF.y=oa,Ut.quality=j;let Wn=st.bakeSky(Ut);if(!Wn){mr=!1;break}Xt.add(Wn.tex,Wn.dir,pr,oa,Wt[6],Wt[7]),re.skyMap.done=Ae}}catch($o){mr=!1,console.warn("[renderer] sky map bake failed \u2014 the GI pass traces the sky per frame.",$o)}if(E.gain[0]=pn,E.gain[1]=cn,E.camF[0]=Oe,E.camF[1]=vn,E.camI[0]=ge,E.camI[1]=Un,Ut.camera.x=ge,Ut.camera.y=Un,Ut.cameraF.x=Oe,Ut.cameraF.y=vn,ie(),!mr)Xt.cancel(),Ce&&Xt.release(),Ae=me,Ce=!1,Re=!1,be=!1;else if(Ae>=me){Xt.finish(),Ce=!1,Re=!1;try{st.bakeSky(null)}catch{}}Dt=-1,Et=-1,lo(4),Vt=!1}Ut.skyMap=Xt.map,re.skyMap.ready=!!Ut.skyMap,re.skyMap.bytes=Xt.bytes}function ae(){let C=Vc(t);p=C.gl,b=C.caps,Ut.gl=p,Ut.caps=b,Jc(p,f),J=rn(p,{width:1,height:1,data:new Uint8Array([255,255,255,255])}),V=rn(p,{width:1,height:1,data:new Uint8Array([0,0,0,255])}),_=Lf(p,b,l),G=zs(p,b,l),dt=null,we=null;try{we=Uu(p,b,l,{pad:Da})}catch(st){console.warn("[renderer] sky map unavailable \u2014 the GI pass traces the sky per frame.",st)}ve=-1,me=0,Ae=0,Ce=!1,Re=!1,Fe[4]=0,Ut.skyMap=null,I=Cf(p,b,l),B=ru(p,b,l),W=fu(p,{width:n,height:r},l),Z=null,w.init(p),T.init(p,l),R.init(p),Gn(A.sun),Gn(A.gi),Gn(A.shafts),Gn(A.bloom),yn(),q=e.gpuTiming&&b.timerExt?tf(p,b):null,re.gpuMs=q?q.results:null;let Q=typeof wn.onContextRestored=="function";_.setLayers(X,Q?{...kt||ze,restore:!0}:kt),E.cls=_.classes,le=-1,N++,E.frz[2]=0,E.frzTex=null,Pt++,Dt=-1,Et=-1,Yt.gAlbedo=_.albedo,Yt.gAux=_.aux,Yt.gMat=_.mat,Yt.sun=J,Yt.gi=V,Yt.giDir=null,Yt.shafts=V,Be=V,oe=I.texture,Mt=!1,ie()}function ie(){p.disable(p.BLEND),p.disable(p.DEPTH_TEST),p.disable(p.SCISSOR_TEST),p.disable(p.CULL_FACE),p.disable(p.STENCIL_TEST),p.depthMask(!1),p.colorMask(!0,!0,!0,!0),p.bindVertexArray(null),p.activeTexture(p.TEXTURE0)}let le=-1,en=96,ln=1,Mn=1,Sa=[.45,.95],He=new Float64Array(1),ir=new Uint32Array(He.buffer),Kt=(C,Q)=>(He[0]=typeof Q=="number"?Q:Q===!1?-1:Q==null?-2:1,Math.imul(Math.imul(C^ir[0],16777619)^ir[1],16777619));function Ne(){let C=F.shafts||ze,Q=C.source||F.sky&&F.sky.glow||ze,st=C.streak||ze,bt=F.well||ze,Ct=C.sources&&C.sources[0]||ze,Xt=C.dir||F.sun&&F.sun.dir||ze,pe=C.origin||ze,ee=C.color||ze,Tt=2166136261^N;Tt=Kt(Tt,C.enabled),Tt=Kt(Tt,C.intensity),Tt=Kt(Tt,C.decay),Tt=Kt(Tt,C.density),Tt=Kt(Tt,C.zNear),Tt=Kt(Tt,C.zFar),Tt=Kt(Tt,C.zFrame),Tt=Kt(Tt,C.occlusion),Tt=Kt(Tt,C.midOcclusion),Tt=Kt(Tt,C.softness),Tt=Kt(Tt,C.sourceDepth),Tt=Kt(Tt,C.farGain),Tt=Kt(Tt,C.glowWeight),Tt=Kt(Tt,C.skyLum),Tt=Kt(Tt,C.noise),Tt=Kt(Tt,C.mode==="radial"?1:0),Tt=Kt(Tt,Q.x),Tt=Kt(Tt,Q.y),Tt=Kt(Tt,Q.radius),Tt=Kt(Tt,Q.radiusY),Tt=Kt(Tt,Q.power),Tt=Kt(Tt,Ct.worldX),Tt=Kt(Tt,Ct.x),Tt=Kt(Tt,Ct.y),Tt=Kt(Tt,Ct.radius),Tt=Kt(Tt,Ct.radiusY),Tt=Kt(Tt,Ct.weight),Tt=Kt(Tt,bt.x),Tt=Kt(Tt,bt.y),Tt=Kt(Tt,bt.parallax),Tt=Kt(Tt,Ct.worldY),Tt=Kt(Tt,Xt[0]),Tt=Kt(Tt,Xt[1]),Tt=Kt(Tt,pe[0]),Tt=Kt(Tt,pe[1]),Tt=Kt(Tt,ee[0]),Tt=Kt(Tt,ee[1]),Tt=Kt(Tt,ee[2]),Tt=Kt(Tt,st.scale),Tt=Kt(Tt,st.count),Tt=Kt(Tt,st.contrast),Tt=Kt(Tt,C.peak),Tt=Kt(Tt,C.peakNear),Tt=Kt(Tt,(C.peakRange||ze)[0]),Tt=Kt(Tt,(C.peakRange||ze)[1]);let _e=C.sources&&C.sources[1]||ze;return Tt=Kt(Tt,_e.worldX),Tt=Kt(Tt,_e.worldY),Tt=Kt(Tt,_e.x),Tt=Kt(Tt,_e.y),Tt=Kt(Tt,_e.radius),Tt=Kt(Tt,_e.radiusY),Tt=Kt(Tt,_e.weight),Tt>>>0}let Ze=null,Ir=!1,tr=-1,hn=-1,We=-1,Tn=0,Hn=-1,Ar=(C,Q)=>{let st=[];for(let bt=0;bt<C;bt+=Q)st.push(bt);return st.push(C),st},co=(C,Q)=>Math.round(C*Q)>>1;function Wd(C){let Q=_.classes,st=A.shafts,bt=st.pass,Ct=Tn>0&&Hn===N;if(Tn>0&&Tn--,Ir||(We=N),Ze&&(Ze.epoch!==N||Ze.pass!==bt)&&(Ze=null,le=Ne(),Qt=F,te=N),!bt||st.failed||vt.has("shafts")||Q.far<0||!bt.canFreeze||!(Q.farPar[0]>0)||!(Q.farPar[1]>0)){Ze=null,tr=N,E.frz[2]=0,E.frzTex=null,E.frzBand.fill(0);return}let Xt=Ze;if(!Xt){let Wn=Q.farPar[0],xr=Q.farPar[1],yr=bt.outWidth,Bn=bt.outHeight,ia=Math.max(1,Math.round(2/Wn)),sa=Math.max(1,Math.round(2/xr)),as=Math.floor(Q.camRange[0]/ia),os=Math.floor(Q.camRange[1]/sa),Nc=as>0&&os>0,Zd=Math.max(1,Math.ceil((as+1)/(Nc?16:en))),Qd=Math.max(1,Math.ceil((os+1)/(Nc?10:en))),Dc=[];for(let uo=0;uo<Q.count;uo++)(uo===Q.world||Q.kind[uo]===1&&Q.z[uo]>o.bgStart-.02)&&Dc.push(uo);Xt={epoch:N,pass:bt,ow:yr,oh:Bn,bx:ia,by:sa,lx:Ar(as,Zd),ly:Ar(os,Qd),ids:Dc,camX1:as*ia,camY1:os*sa,ys:[],at:0,slices:0,tier:j},hn!==N&&(E.frz[2]=0,E.frzTex=null,E.frzBand.fill(0))}let{ow:pe,oh:ee,bx:Tt,by:_e,lx:Pe,ly:gn,ids:Oe,camX1:vn,camY1:ge}=Xt,Un=Pe.length*gn.length,cn=!(C>0)||Ir||Ft||_t||!Ct?Un:Math.min(Un,Xt.at+(C|0)),Fn=E.camF[0],mr=E.camF[1],$o=E.camI[0],Ol=E.camI[1],pr=!0,oa=!1;try{for(Ze||(Xt.ys=bt.freezeBegin(Oe.map(Wn=>({w:pe+co(vn,Q.px[Wn]),h:ee+co(ge,Q.py[Wn])}))),Ze=Xt);Xt.at<cn&&pr;Xt.at++){let Wn=Xt.at%Pe.length,xr=Xt.at/Pe.length|0,yr=Pe[Wn]*Tt,Bn=gn[xr]*_e;if(E.camF[0]=yr,E.camF[1]=Bn,E.camI[0]=yr,E.camI[1]=Bn,_.render(E,null),Ut.gAlbedo=_.albedo,Ut.gAux=_.aux,Ut.env=F,Ut.time=0,Ut.dt=0,Ut.camera.x=yr,Ut.camera.y=Bn,Ut.cameraF.x=yr,Ut.cameraF.y=Bn,Ut.quality=Xt.tier,!(bt.render(Ut)instanceof WebGLTexture)){pr=!1;break}for(let sa=0;sa<Oe.length;sa++)bt.freezeAdd(sa,co(yr,Q.px[Oe[sa]]),co(Bn,Q.py[Oe[sa]]));Xt.at===0&&Ut.shaftBeam&&E.frzBeam.set(Ut.shaftBeam)}if(Xt.slices++,pr&&Xt.at>=Un){let Wn=F.shafts||ze,xr=[];for(let Bn=0;Bn<Oe.length;Bn++)xr.push(Oe[Bn]===Q.far?pt(Wn.peak,ln):pt(Wn.peakNear,Mn));let yr=Wn.peakRange||ze;bt.freezeEnd(xr,pt(yr[0],Sa[0]),pt(yr[1],Sa[1])),E.frzBand.fill(0);for(let Bn=0;Bn<Oe.length;Bn++){let ia=Oe[Bn]*4;E.frzBand[ia]=Xt.ys[Bn],E.frzBand[ia+1]=pe+co(vn,Q.px[Oe[Bn]]),E.frzBand[ia+2]=ee+co(ge,Q.py[Oe[Bn]]),E.frzBand[ia+3]=1}oa=!0}}catch(Wn){pr=!1,console.warn("[renderer] light freeze failed \u2014 the shafts pass runs per frame.",Wn)}if(E.camF[0]=Fn,E.camF[1]=mr,E.camI[0]=$o,E.camI[1]=Ol,Ut.quality=j,ie(),pr&&!oa)return!0;if(Ze=null,tr=N,!pr||!bt.frozenTexture){E.frz[2]=0,E.frzTex=null,E.frzBand.fill(0);return}E.frzTex=bt.frozenTexture,E.frz[0]=1/bt.frozenWidth,E.frz[1]=1/bt.frozenHeight,E.frz[2]=1,hn=N,re.lightFreezes++,re.lightFreezeCams=Un}let xl=-1,Ea=null,Qi=null,$a=0,Ji=0,ts=0,es=0,Ac=-1,yl=0,ns=!1,Ml="",Tc=12,Bo=64,Tr=new Int32Array(Tc*4),Zr=0,er=new Int32Array(Bo*4),fo=new Int32Array(Bo*4),jo=new Int32Array(Bo*4),za=new Float32Array(Bo*4),wl=0;function Sc(){Xo=wl;for(let C=0;C<Xo;C++){let Q=C*4,st=Math.floor(za[Q]-ts),bt=Math.floor(za[Q+1]-es);er[Q]=st,er[Q+1]=bt,er[Q+2]=Math.ceil(za[Q]+za[Q+2]-ts)-st,er[Q+3]=Math.ceil(za[Q+1]+za[Q+3]-es)-bt}}let Xo=0,gl=0;function Vd(C,Q,st,bt,Ct){if(yl++,C!==Ml||Zr<0)return;if(Zr>=Tc){Zr=-1;return}let Xt=Zr*4;Tr[Xt]=Q|0,Tr[Xt+1]=st|0,Tr[Xt+2]=bt|0,Tr[Xt+3]=Ct|0,Zr++}function Ec(C,Q,st,bt,Ct){let Xt=Ea,pe=C.albedo,ee=C.aux,Tt=Math.max(0,Q),_e=Math.max(0,st),Pe=Math.min($a,Q+bt),gn=Math.min(Ji,st+Ct);for(let Oe=_e;Oe<gn;Oe++)for(let vn=Tt,ge=(Oe*$a+Tt)*4,Un=(Oe*$a+Tt)*2;vn<Pe;vn++,ge+=4,Un+=2)Xt[Un]=ee[ge],Xt[Un+1]=pe[ge+3]}function zc(C){let Q=Ea;for(let st=0;st<Xo;st++){let bt=st*4,Ct=Math.max(0,er[bt]),Xt=Math.max(0,er[bt+1]),pe=Math.min($a,er[bt]+er[bt+2]),ee=Math.min(Ji,er[bt+1]+er[bt+3]);for(let Tt=Xt;Tt<ee;Tt++)for(let _e=Ct,Pe=(Tt*$a+Ct)*2;_e<pe;_e++,Pe+=2)Q[Pe]=C,Q[Pe+1]=255}fo.set(er),gl=Xo}function Yd(){let C=A.sun,Q=C.pass;if(!Q||C.failed||typeof Q.setCasterMap!="function")return;let st=it(),bt=st&&st.albedo&&st.aux?st:null,Ct=bt?bt.width|0:0,Xt=bt?bt.height|0:0,pe=Pt-Ac,ee=yl,Tt=ns;if(Ac=Pt,yl=0,ns=!1,!bt||!(Ct>0&&Xt>0)||bt.albedo.length<Ct*Xt*4||bt.aux.length<Ct*Xt*4){Q.setCasterMap(null),Qi=null,Zr=0,Ml="",gl=0;return}let _e=Ct*Xt,Pe=typeof Q.objZByte=="number"?Q.objZByte:108,gn=Qi===bt.albedo&&$a===Ct&&Ji===Xt&&!!Ea&&Zr>=0&&pe===ee&&typeof Q.updateCasterMap=="function"&&Q.hasCasterMap;try{if(gn){let Oe=Ea;for(let ge=0;ge<Zr;ge++)Ec(bt,Tr[ge*4],Tr[ge*4+1],Tr[ge*4+2],Tr[ge*4+3]);let vn=Tt?gl:0;for(let ge=0;ge<vn;ge++)Ec(bt,fo[ge*4],fo[ge*4+1],fo[ge*4+2],fo[ge*4+3]);jo.set(fo),Tt&&Sc(),zc(Pe);for(let ge=0;ge<Zr;ge++)Q.updateCasterMap(Oe,Ct,Tr[ge*4],Tr[ge*4+1],Tr[ge*4+2],Tr[ge*4+3]);for(let ge=0;ge<vn;ge++)Q.updateCasterMap(Oe,Ct,jo[ge*4],jo[ge*4+1],jo[ge*4+2],jo[ge*4+3]);if(Tt)for(let ge=0;ge<Xo;ge++)Q.updateCasterMap(Oe,Ct,er[ge*4],er[ge*4+1],er[ge*4+2],er[ge*4+3])}else{(!Ea||Ea.length<_e*2)&&(Ea=new Uint8Array(_e*2)),$a=Ct,Ji=Xt,ts=bt.x||0,es=bt.y||0,Qi=bt.albedo,Ml=bt.name||"";let Oe=bt.albedo,vn=bt.aux,ge=Ea;for(let Un=0,pn=0,cn=0;Un<_e;Un++,pn+=4,cn+=2)ge[cn]=vn[pn],ge[cn+1]=Oe[pn+3];Sc(),zc(Pe),Q.setCasterMap(ge,Ct,Xt,ts,es)}}catch(Oe){console.warn("[renderer] world-space shadow mask failed \u2014 the sun pass marches the screen.",Oe);try{Q.setCasterMap(null)}catch{}Qi=null}Zr=0,ie()}let bl=["gbuffer","extract","sun","gi","shafts","composite","fx","bloom","lut","ui","present"],_l=0,vl=1,kl=2,Al=3,Tl=4,Sl=5,El=6,zl=7,Ll=8,Fl=9,Rl=10,Sr=new Float64Array(bl.length),qo=!1,Il=16;function Or(C){q&&q.begin(bl[C]),qo&&(P[L]=performance.now())}function Nr(C){if(qo&&(Sr[C]=performance.now()-P[L]),q&&q.end(),g){let Q=p.getError();Q!==p.NO_ERROR&&Q!==p.CONTEXT_LOST_WEBGL&&(re.glErrors++,An.has(C)||(An.add(C),console.error(`[renderer] GL error 0x${Q.toString(16)} after pass "${bl[C]}"`)))}}function rs(C,Q){let st=C.white?J:V;if(!C.pass||C.failed||vt.has(C.name))return st;let bt=st;try{let Ct=Q?C.pass.render(Ut,Q):C.pass.render(Ut);if(!(Ct instanceof WebGLTexture))throw new Error("render() did not return a WebGLTexture");bt=Ct}catch(Ct){C.failed=!0,yn(),console.warn(`[renderer] ${C.name} pass failed \u2014 disabled, using a neutral texture.`,Ct)}return ie(),bt}let Go=null;if(m&&typeof ResizeObserver<"u"){Go=new ResizeObserver(C=>{let Q=C[C.length-1],st=Q.devicePixelContentBoxSize;if(st&&st[0])At=st[0].inlineSize,tt=st[0].blockSize;else{let bt=window.devicePixelRatio||1,Ct=Q.contentBoxSize&&Q.contentBoxSize[0];At=Math.round((Ct?Ct.inlineSize:Q.contentRect.width)*bt),tt=Math.round((Ct?Ct.blockSize:Q.contentRect.height)*bt)}});try{Go.observe(t,{box:"device-pixel-content-box"})}catch{Go.observe(t)}}function Kd(){if(!m)return;let C=At,Q=tt;if(!(C>0&&Q>0)){let st=typeof window<"u"&&window.devicePixelRatio||1;C=Math.round((t.clientWidth||0)*st),Q=Math.round((t.clientHeight||0)*st)}C>0&&Q>0&&(t.width!==C||t.height!==Q)&&(t.width=C,t.height=Q)}let Lc=C=>{C.preventDefault(),at=!0,re.contextLost=!0,$=!1},Fc=()=>{try{let C=performance.now();ae(),at=!1,re.contextLost=!1;let Q=performance.now();typeof wn.onContextRestored=="function"&&wn.onContextRestored(),re.restoreMs[0]=Q-C,re.restoreMs[1]=performance.now()-Q}catch(C){console.error("[renderer] could not rebuild GL resources after context restore",C)}};t.addEventListener("webglcontextlost",Lc),t.addEventListener("webglcontextrestored",Fc);function Rc(C,Q){let st=_.classes;switch(C){case"final":return B.render(oe,Be,Yt.gAux,E,st,!0,Q,Yt.gAlbedo);case"prelut":return B.render(oe,Be,Yt.gAux,E,st,!1,Q,Yt.gAlbedo);case"albedo":case"depth":case"normal":case"emissive":case"occluder":return B.renderDebug(C,Yt.gAlbedo,Yt.gAux,Yt.gAlbedo,st,1,Q);case"scene":return B.renderDebug("scene",Yt.gAlbedo,Yt.gAux,G.texture,st,1,Q);case"sun":return B.renderDebug("sun",Yt.gAlbedo,Yt.gAux,Yt.sun,st,1,Q);case"shadow":return B.renderDebug("shadow",Yt.gAlbedo,Yt.gAux,Yt.sun,st,1,Q);case"material":case"occlusion":return B.renderDebug(C,Yt.gAlbedo,Yt.gAux,Yt.gMat,st,1,Q);case"gi":return B.renderDebug("gi",Yt.gAlbedo,Yt.gAux,Yt.gi,st,2,Q);case"shafts":return B.renderDebug("shafts",Yt.gAlbedo,Yt.gAux,Yt.shafts,st,2,Q);case"bloom":return B.renderDebug("linear",Yt.gAlbedo,Yt.gAux,Be,st,1,Q);case"hdr":return B.renderDebug("linear",Yt.gAlbedo,Yt.gAux,oe,st,1,Q);case"fog":case"light":case"lightstops":case"haze":{let bt=I.render(Yt,E,C==="fog"?di.fog:C==="haze"?di.haze:di.light,I.scratch);return C==="light"?B.renderDebug("lightHatch",Yt.gAlbedo,Yt.gAux,bt,st,.5,Q):C==="lightstops"?B.renderDebug("lightStops",Yt.gAlbedo,Yt.gAux,bt,st,1,Q):B.renderDebug("linear",Yt.gAlbedo,Yt.gAux,bt,st,C==="haze"?2:1,Q)}default:return Pn.has(C)||(Pn.add(C),console.warn(`[renderer] unknown debugView "${C}" \u2014 showing final`)),B.render(oe,Be,Yt.gAux,E,st,!0,Q,Yt.gAlbedo)}}let Ic=C=>C==="final"||C==="prelut"||!Vu.includes(C),Oc=null,wn={canvas:t,get gl(){return p},get caps(){return b},width:n,height:r,bufWidth:a,bufHeight:i,depth:o,batch:w,fx:T,ui:R,debugView:"final",stats:re,ctx:Ut,camera:{x:0,y:0},time:0,get quality(){return j},get layout(){return W.layout},setEnvironment(C){F=C||ze},get environment(){return F},frameLights(){let C=["pool","point","spark","glow"],Q=[];for(let st=0;st<ye;st++){let bt=Jt[st];Q.push({name:bt.name,x:bt.x,y:bt.y,radius:bt.radius,kind:C[bt.kind]||"pool",intensity:bt.intensity,color:[bt.color[0],bt.color[1],bt.color[2]]})}return Q},setLayers(C,Q){X=C||[],kt=Q,xt.length=0,K.clear(),ct=0,jt=!1;let st=E.playExt;st[0]=st[1]=Pa,st[2]=st[3]=-Pa;for(let Xt of X){let pe=Xt&&Xt.parallax,ee=Xt?Xt.width|0:0,Tt=Xt?Xt.height|0:0;if(!Xt||pe&&(pe[0]!==1||pe[1]!==1)||ee<=0||Tt<=0)continue;let _e=Xt.x|0,Pe=Xt.y|0;_e<st[0]&&(st[0]=_e),Pe<st[1]&&(st[1]=Pe),_e+ee-1>st[2]&&(st[2]=_e+ee-1),Pe+Tt-1>st[3]&&(st[3]=Pe+Tt-1)}st[2]<st[0]&&(st[0]=st[1]=-Pa,st[2]=st[3]=Pa);for(let Xt of X)!Xt||!Xt.aux||!Xt.albedo||!Xt.parallax||Xt.parallax[0]!==1||Xt.parallax[1]!==1||Q&&Q.keep&&Q.keep.indexOf(Xt.name)<0||xt.push(Xt);let bt=Q&&Q.keep?Q.keep:null,Ct=X.length!==$t.length;for(let Xt=0;Xt<X.length&&!Ct;Xt++){let pe=X[Xt],ee=$t[Xt];(!pe||pe!==ee&&pe.albedo!==ee)&&(Ct=!0)}$t.length=0;for(let Xt=0;Xt<X.length;Xt++){let pe=X[Xt];$t.push(pe?!bt||bt.indexOf(pe.name)>=0?pe.albedo:pe:null)}at||_.setLayers(X,Q),Pt++,Ct&&(N++,E.darkEnv=null),Ct?(_n(),$n()):gt(0,0,0,0),Vt=!1},get layersPending(){return at?0:_.pending},get layerStats(){return _.stats},updateLayerRect(C,Q,st,bt,Ct){if(at)return!1;Vd(C,Q,st,bt,Ct);let Xt=it();return Xt&&Xt.name===C&&gt(Q,st,bt,Ct),Pt++,_.updateLayerRect(C,Q,st,bt,Ct)},setScreenShake(C,Q){zt[0]=+C||0,zt[1]=+Q||0},setZoom(C,Q,st){W.setZoom(C,Q,st)},get zoom(){return W.zoom},setDarkMap(C,Q,st,bt){let Ct=E.darkMap;if(C|=0,Q|=0,!st||!(C>0&&Q>0)||st.length<C*Q)return wn.clearDarkMap(),!1;let Xt=C*Q,pe=0;for(let ee=0;ee<Xt;ee++)pe+=st[ee];return Ct.cols=C,Ct.rows=Q,Ct.data=st,Ct.x=bt?pt(bt.x,0):0,Ct.y=bt?pt(bt.y,0):0,Ct.tile=bt?Math.max(1,pt(bt.tile,8)):8,Ct.mean=pe/(255*Xt),Ct.on=!0,Ct.version++,Vt=!1,!0},clearDarkMap(){let C=E.darkMap;!C.on&&!C.data||(C.on=!1,C.data=null,C.mean=1,C.version++,Vt=!1)},get darkMap(){return E.darkMap.on?E.darkMap:null},setCasterRects(C,Q){let st=C?Math.max(0,Math.min(Bo,Math.min(Q===void 0?1/0:Q|0,C.length/4|0))):0,bt=st===wl;for(let Ct=0;Ct<st*4&&bt;Ct++)za[Ct]!==Math.fround(+C[Ct])&&(bt=!1);if(bt)return st;for(let Ct=0;Ct<st*4;Ct++)za[Ct]=+C[Ct];return wl=st,ns=!0,Vt=!1,st},onContextRestored:null,begin(C,Q){E.camF[0]=+C.x||0,E.camF[1]=+C.y||0,E.camI[0]=Math.floor(E.camF[0]),E.camI[1]=Math.floor(E.camF[1]),P[k]=P[Y],P[Y]=Q!==void 0?Q:(performance.now()-Nt)/1e3,E.time[0]=P[Y],wn.camera.x=E.camF[0],wn.camera.y=E.camF[1],wn.time=P[Y],Ut.camera.x=E.camI[0],Ut.camera.y=E.camI[1],Ut.cameraF.x=E.camF[0],Ut.cameraF.y=E.camF[1],Ut.time=P[Y],Ut.dt=P[Y]-P[k],w.clear().resetStyle(),T.clear().resetStyle(),R.clear(),ye=0,$=!0},addLight(C){if(ye>=Es)return;let Q=Jt[ye];Q||(Q=Jt[ye]={x:0,y:0,color:new Float32Array(3),intensity:1,radius:64,kind:0,soft:!1,aspect:1,gi:1,important:!1,name:""},he[ye]={x:0,y:0,color:Q.color,intensity:1,radius:64,kind:0,soft:!1,aspect:1,gi:1,important:!1,name:""}),Q.important=!!C.important,Q.name=typeof C.name=="string"?C.name:"",Q.x=C.x,Q.y=C.y,Q.intensity=pt(C.intensity,1),Q.radius=pt(C.radius,64*Ve(n,r)),Q.soft=!!C.soft,Q.aspect=Math.min(8,Math.max(.125,pt(C.aspect,1))),Q.gi=Math.min(4,Math.max(0,pt(C.gi,1)));let st=C.kind;Q.kind=st==="point"||st===1?1:st==="spark"||st===2?2:st==="glow"||st===3?3:0,Nn(Q.color,C.color,1,1,1),ye++},end(){if(!$||at||p.isContextLost()){$=!1;return}$=!1,Vt=!1,wn._frame(),Ta()},_frame(){qo=St&&(Il<=1||re.frame%Il===0),qo&&(P[O]=performance.now());let C=E.camI[0],Q=E.camI[1];Kd(),Ds(F,E,Ut,n,r),ie();let st=0,bt=!1;_.pending===0?(or()&&(Xe(),bt=!0),xl!==Pt&&(bt=!0),(xl!==Pt||ns)&&(xl=Pt,Yd())):(E.frz[2]=0,le=-1),Lt(Ft||_t,bt),Or(_l),st+=_.render(E,w),Nr(_l);for(let pn=0;pn<ye;pn++){let cn=Jt[pn],Fn=he[pn];Fn.x=cn.x-C+Da,Fn.y=cn.y-Q+Da,Fn.intensity=cn.intensity,Fn.radius=cn.radius,Fn.kind=cn.kind,Fn.soft=cn.soft,Fn.aspect=cn.aspect,Fn.gi=cn.gi,Fn.important=cn.important,Fn.name=cn.name}for(ot(),nt(),wt(),sn(),ue.length>ye&&(ue.length=ye);ue.length<ye;)ue.push(he[ue.length]);Or(vl);let Ct=!!A.gi.pass&&!A.gi.failed&&!vt.has("gi"),Xt=Ct&&j!=="low"&&(typeof A.gi.pass.wantsGuard!="function"||A.gi.pass.wantsGuard(j))?rt:0,pe=0;if(Xt>0){st+=_.renderWide(E,w,Xt);let pn=_.wideTarget;(!dt||dt.target.width!==a+2*Xt)&&(dt&&dt.dispose(),dt=zs(p,b,{width:a+2*Xt,height:i+2*Xt})),st+=dt.render(pn.tex[0],pn.tex[1],E,he,ye,Xt),G.copyFrom(dt.target,Xt),pe=dt.lightsDrawn,Ut.sceneWide=dt.texture,Ut.gAlbedoWide=pn.tex[0],Ut.guard=Xt}else{let pn=j==="low"&&Ct&&typeof A.gi.pass.lowPool=="function"&&A.gi.pass.lowPool();st+=G.render(Yt.gAlbedo,Yt.gAux,E,he,pn?0:ye),pe=pn?ye:G.lightsDrawn,Ut.sceneWide=null,Ut.gAlbedoWide=null,Ut.guard=0}Nr(vl);let ee=2166136261,Tt=2166136261;ee=Math.imul(ee^C,16777619),ee=Math.imul(ee^Q,16777619),ee=Math.imul(ee^Pt,16777619),ee=Math.imul(ee^Xt,16777619),ee=Math.imul(ee^_.scrollHash(E.camF),16777619),ee=Math.imul(ee^w.hash(),16777619),U[0]=E.gain[0],U[1]=E.gain[1],U[2]=E.lightGain,U[3]=ye;for(let pn=0;pn<8;pn++)ee=Math.imul(ee^ut[pn],16777619);for(let pn=0;pn<ye;pn++){let cn=he[pn];U[0]=cn.x,U[1]=cn.y,U[2]=cn.radius,U[3]=cn.intensity>0?1:0;for(let mr=0;mr<8;mr++)ee=Math.imul(ee^ut[mr],16777619);let Fn=cn.intensity*(cn.gi??1)*(cn.soft?-1:1);U[0]=cn.color[0]*Fn,U[1]=cn.color[1]*Fn,U[2]=cn.color[2]*Fn;for(let mr=0;mr<6;mr++)Tt=Math.imul(Tt^ut[mr],16777619)}ee&=1073741823,Tt&=1073741823,Ut.fieldStatic=!_t&&ee===Dt,Ut.sceneStatic=Ut.fieldStatic&&Tt===Et,Dt=ee,Et=Tt,Ut.sceneEmpty=!_t&&pe===0&&!w.hasEmissive&&!_.emissiveInView(E.camF,Xt),Ut.giFull=Ft,Ut.gAlbedo=Yt.gAlbedo,Ut.gAux=Yt.gAux,Ut.scene=G.texture,Ut.env=F,Ut.time=P[Y],Ut.dt=P[Y]-P[k],Ut.frame=re.frame,Ut.camera.x=C,Ut.camera.y=Q,Ut.cameraF.x=E.camF[0],Ut.cameraF.y=E.camF[1],Ut.quality=j,Or(kl),Yt.sun=rs(A.sun),Nr(kl),Ut.sunTex=Yt.sun,Or(Al),Yt.gi=rs(A.gi),Nr(Al),Ut.giTex=Yt.gi;let _e=A.gi.pass&&!A.gi.failed?A.gi.pass.directionTex:null;Yt.giDir=_e instanceof WebGLTexture?_e:null;let Pe=A.gi.pass&&!A.gi.failed&&Yt.gi!==V?A.gi.pass.encoding:null;Yt.giRange=Pe&&Pe.type==="sqrt"?Pe.range|0:0,Or(Tl);let gn=E.frz[2]>.5&&!!E.frzTex&&!vt.has("shafts"),Oe=A.shafts.pass,vn=Bt||_.classes.far<0||!Oe||!Oe.canFreeze;Yt.shafts=gn?E.frzTex:vn?rs(A.shafts):V,Yt.frozen=gn,Nr(Tl),Ut.shaftsTex=Yt.shafts,Or(Sl),Yt.matOn=_.hasMat||ms()>1,Yt.matOn&&mn(F),oe=I.render(Yt,E),st++,Nr(Sl),Or(El),Yt.dark=I.dark,Yt.matTab=Yt.matOn?I.materials:null,T.flush(I.target,Yt,E)>0&&st++,Nr(El),Or(zl),Be=j==="low"&&!qt?V:rs(A.bloom,oe),Nr(zl),Or(Ll);let ge=Rc(wn.debugView,B.target);st++,Nr(Ll),Or(Fl),R.flush()>0&&st++,Nr(Fl),Or(Rl),W.render(ge,Ic(wn.debugView)?R.target.tex[0]:null,_.classes,p.drawingBufferWidth,p.drawingBufferHeight,It,h,d,zt),st++,Nr(Rl);let Un=A.gi.pass;re.giSkipped=Un&&!A.gi.failed&&!vt.has("gi")&&Un.debug?Un.debug.stats.skipped:"none",q&&q.poll(),Mt=!0,re.frame++,re.drawCalls=st,re.batchInstances=w.lastCount,re.fxInstances=T.lastCount,re.uiInstances=R.lastCount,re.instances=w.lastCount+T.lastCount+R.lastCount,re.lights=ye,re.points=I.pointStats.used,re.pointCandidates=I.pointStats.candidates,re.lightBudget=I.pointStats,re.gpuBytes=Zc(p),re.scale=W.layout.scale,qo&&(Te.gbuffer=Sr[_l],Te.extract=Sr[vl],Te.sun=Sr[kl],Te.gi=Sr[Al],Te.shafts=Sr[Tl],Te.composite=Sr[Sl],Te.fx=Sr[El],Te.bloom=Sr[zl],Te.lut=Sr[Ll],Te.ui=Sr[Fl],Te.present=Sr[Rl],Te.total=performance.now()-P[O])},capture(C){let Q=new Uint8Array(n*r*4);if(at||!Mt)return{width:n,height:r,data:Q};let st=C??wn.debugView;ie();let bt=st===wn.debugView?B.texture:Rc(st,B.scratch);return Z||(Z=ke(p,{width:n,height:r,attachments:[{}]})),W.compose(bt,Ic(st)?R.target.tex[0]:null,_.classes,Z),p.readPixels(0,0,n,r,p.RGBA,p.UNSIGNED_BYTE,Q),p.bindFramebuffer(p.FRAMEBUFFER,null),{width:n,height:r,data:Q}},captureDataURL(C,Q=1){return wn.captureSettle&&!Vt&&!at&&Mt&&!p.isContextLost()&&wn.settle(),eh(wn.capture(C),Q,Oc||(Oc=document.createElement("canvas")))},setQuality(C){Zt.set(!1),Cn(C)},setAutoQuality(C){if(!C){Zt.set(!1);return}Zt.set(C,performance.now());let Q=Ht.indexOf(j);b&&b.software&&Q>Zt.floorIndex?Ga(Ht[Zt.floorIndex],"software"):Q<Zt.floorIndex?Cn(Ht[Zt.floorIndex]):Q>Zt.ceilIndex&&Cn(Ht[Zt.ceilIndex]),re.autoTier=j},get autoQuality(){return Zt.on?Zt.info(j):null},noteHidden(){Zt.hidden()},onAutoQuality:null,captureSettle:!0,get shaftMarch(){return Bt},set shaftMarch(C){Bt=!!C,le=-1},get lowBloom(){return qt},set lowBloom(C){qt=!!C},get skyPending(){return Ce&&Ae<me},finishSky(){return at||!_||p.isContextLost()||_.pending>0?!1:(Ds(F,E,Ut,n,r),Lt(!0),!!Ut.skyMap)},get skyMapEnabled(){return be},set skyMapEnabled(C){be=!!C,ve=-1,Dt=-1,Et=-1,Vt=!1},get scrollClasses(){return at||!_?[]:_.scrollClasses()},get lightPending(){return Tn=3,Hn=N,se||!at&&!!_&&(_.pending>0||tr!==N)},finishLight(){if(at||!_||p.isContextLost()||_.pending>0||We!==N)return!1;if(Ds(F,E,Ut,n,r),ie(),se||or()){Ir=!0;try{Xe()}finally{Ir=!1}ie()}return!se},get freezeQuality(){return j},setPassEnabled(C,Q){let st=A[C];if(!st)return!1;let bt=!!st.pass&&!st.failed&&!vt.has(C);return Q?(vt.delete(C),!st.pass&&!st.failed&&!at&&Gn(st,!0)):vt.add(C),(!!st.pass&&!st.failed&&!vt.has(C))===bt||(Dt=-1,Et=-1,Vt=!1,C==="shafts"&&(le=-1,E.frz[2]=0),C==="gi"&&(ve=-1),yn()),!0},passEnabled(C){let Q=A[C];return!!Q&&!!Q.pass&&!Q.failed&&!vt.has(C)},passObject(C){let Q=A[C];return Q&&Q.pass&&!Q.failed?Q.pass:null},bench(C){let Q=Math.max(2,(C&&C.frames||40)&-2),st=Math.max(1,C&&C.rounds||3),bt=["gi","sun","shafts","bloom"],Ct={frames:Q,rounds:st,quality:j,guard:rt,total:0,base:0,gi:0,sun:0,shafts:0,bloom:0};if(at||p.isContextLost())return Ct;let Xt=bt.map(_e=>vt.has(_e)),pe=()=>{bt.forEach((_e,Pe)=>{Xt[Pe]?vt.add(_e):vt.delete(_e)})},ee=new Float64Array(bt.length+2).fill(1/0);_t=!0;try{for(let _e=0;_e<st;_e++){pe(),ee[0]=Math.min(ee[0],Jn(Q));for(let Pe=0;Pe<bt.length;Pe++)pe(),vt.add(bt[Pe]),ee[1+Pe]=Math.min(ee[1+Pe],Jn(Q));for(let Pe of bt)vt.add(Pe);ee[bt.length+1]=Math.min(ee[bt.length+1],Jn(Q))}}finally{pe(),_t=!1,Dt=-1,Et=-1}let Tt=_e=>Math.round(_e*1e3)/1e3;return Ct.total=Tt(ee[0]),Ct.base=Tt(ee[bt.length+1]),Ct.gi=Tt(ee[0]-ee[1]),Ct.sun=Tt(ee[0]-ee[2]),Ct.shafts=Tt(ee[0]-ee[3]),Ct.bloom=Tt(ee[0]-ee[4]),Ct},async calibrate(C){let Q=C&&C.budgetMs||8,st=Math.max(2,(C&&C.frames||24)&-2),bt=C&&C.gapMs!=null?Math.max(0,+C.gapMs||0):60,Ct=C&&C.tiers||["high","med","low"],Xt=j,pe={budgetMs:Q,pick:Xt};if(at||p.isContextLost()||!Ct.length)return Xt;let ee=Ct[Ct.length-1],Tt=!!(b&&b.software)&&!(C&&C.measure===!0);Tt&&(pe.software=!0),_t=!0;try{for(let Pe of Tt?[]:Ct){Cn(Pe),wn._frame(),un();let gn=performance.now();wn._frame(),un();let Oe=performance.now()-gn;if(Oe<Q*6&&(Oe=Jn(4)),Oe<Q*4){Oe=1/0;for(let vn=0;vn<3&&(Oe=Math.min(Oe,Jn(st)),!(Oe<Q*.6||at||p.isContextLost()));vn++)_t=!1,await new Promise(ge=>setTimeout(ge,bt)),_t=!0}if(pe[Pe]=Math.round(Oe*100)/100,Oe<Q){ee=Pe;break}if(at||p.isContextLost())break}}finally{_t=!1,Dt=-1,Et=-1}pe.pick=ee,re.calibration=pe;let _e=!(C&&C.apply===!1);return Cn(_e?ee:Xt),_e&&C&&C.auto?wn.setAutoQuality({floor:Ct[Ct.length-1],ceil:Ct[0]}):_e&&Zt.set(!1),ee},settle(C=8,Q=!0){if(at||p.isContextLost())return 0;Q&&_n(),Ft=!0;try{for(let st=0;st<C;st++)wn._frame()}finally{Ft=!1}return Vt=C>=8&&Q,C},setGuardBand(C){rt=Math.max(0,Math.min(128,C|0)),rt===0&&!at&&(_.freeWide(),dt&&(dt.dispose(),dt=null)),Dt=-1,Et=-1},get guardBand(){return rt},setProfile(C,Q){St=!!C,Q!==void 0&&(Il=Math.max(1,Q|0))},setScale(C){It=C>0?C:0},preloadPalette(C,Q){let st=()=>{if(at)return;let bt=B.resolve(C);bt&&(re.lutBuildMs=bt.buildMs)};if(Q&&Q.async)return yf(C,Q).then(st);st()},clientToView(C,Q){let st=t.getBoundingClientRect(),bt=W.layout,Ct=st.width>0?t.width/st.width:1,Xt=st.height>0?t.height/st.height:1;return{x:((C-st.left)*Ct-bt.x)/bt.scale,y:((Q-st.top)*Xt-bt.y)/bt.scale}},get contextLost(){return at},dispose(){if(t.removeEventListener("webglcontextlost",Lc),t.removeEventListener("webglcontextrestored",Fc),Go&&Go.disconnect(),!at){for(let C of["sun","gi","shafts","bloom"]){let Q=A[C];if(Q.pass&&typeof Q.pass.dispose=="function")try{Q.pass.dispose()}catch{}}w.dispose(),T.dispose(),R.dispose(),_.dispose(),G.dispose(),I.dispose(),B.dispose(),W.dispose(),dt&&dt.dispose(),we&&(we.dispose(),we=null),q&&typeof q.dispose=="function"&&q.dispose(),Z&&Z.dispose(),p.deleteTexture(J),p.deleteTexture(V)}}};return ae(),wn}function eh(t,e=1,n){let r=n||document.createElement("canvas"),a=Math.max(1,Math.round(e));if(r.width=t.width,r.height=t.height,r.getContext("2d").putImageData(new ImageData(new Uint8ClampedArray(t.data.buffer,t.data.byteOffset,t.data.length),t.width,t.height),0,0),a===1)return r.toDataURL("image/png");let s=document.createElement("canvas");s.width=t.width*a,s.height=t.height*a;let o=s.getContext("2d");return o.imageSmoothingEnabled=!1,o.drawImage(r,0,0,s.width,s.height),s.toDataURL("image/png")}var Da,Pa,$u,Hu,Wu,Vu,Yu,Ps,Tm,Em,pt,Nn,ze,Ku,zm,Lm,Zu,Ns,gi,Xu,qu,Gu,Fm,Ju,th,T0=Je(()=>{Vn();Yn();ko();Zl();fn();Ya();ua();Nf();e0();Ql();o0();au();Oa();fe();f0();uu();y0();g0();Bu();_0();A0();Oa();Da=1,Pa=1<<29,$u=640,Hu=360,Wu=48,Vu=Object.freeze(["final","prelut","albedo","depth","normal","emissive","occluder","scene","sun","gi","shafts","fog","light","lightstops","hdr","bloom","haze","material","occlusion","shadow"]),Yu=Object.freeze(["sun","gi","shafts","bloom"]),Ps={sun:x0,gi:Is,shafts:b0,bloom:k0},Tm={sun:!0,gi:!1,shafts:!1,bloom:!1};Em=t=>Ps[t]??null,pt=(t,e)=>typeof t=="number"&&t===t?t:e,Nn=(t,e,n,r,a)=>{e&&e.length>=3?(t[0]=e[0],t[1]=e[1],t[2]=e[2]):(t[0]=n,t[1]=r,t[2]=a)},ze=Object.freeze({}),Ku=.5,zm=Object.freeze([.2,.2,.2]),Lm=Object.freeze([1,1,1]),Zu=.5,Ns=Object.freeze({width:2,minThick:10,solid:.3}),gi=t=>.2126*t[0]+.7152*t[1]+.0722*t[2],Xu=!1;qu=[.635,.32,.15],Gu=[1.1,.42,.15],Fm=.55,Ju=.85,th=4});var la={version:1,size:[270,560],scene:[270,560],start:[.78,.9],seed:1,tones:"local",source:{kind:"brief"},palette:{colors:[528166,1515322,2502735,3687009,4937331,269118,1520218,2902648,4678800,6454953,7563333,11707772,16115384,16775373,16775376,3935006,5906997,8010318,9852777,11695493,6115653,9536373,13154472,16773601,16774887,2036269,3417413,4864606,6377844,7891595,9775,1457994,3037798,5076353,7115421,4861709,7426349,10122830,12689016,15386788,1510955,2760769,4010840,5326956,6708865,2180448,4681615,7314624,10537966,13827071,6320248,10334393,14677247,15269119,15400191,2627849,4206365,5916210,7561036,9206375,197909,659234,1317424,2106939,2896711,7677440,11095808,14711327,16755811,16769181],ramps:{r1:[528166,1515322,2502735,3687009,4937331],r2:[269118,1520218,2902648,4678800,6454953],r3:[7563333,11707772,16115384,16775373,16775376],r4:[3935006,5906997,8010318,9852777,11695493],r5:[6115653,9536373,13154472,16773601,16774887],r6:[2036269,3417413,4864606,6377844,7891595],r7:[9775,1457994,3037798,5076353,7115421],r8:[4861709,7426349,10122830,12689016,15386788],r9:[1510955,2760769,4010840,5326956,6708865],r10:[2180448,4681615,7314624,10537966,13827071],r11:[6320248,10334393,14677247,15269119,15400191],r12:[2627849,4206365,5916210,7561036,9206375],r13:[197909,659234,1317424,2106939,2896711],r14:[7677440,11095808,14711327,16755811,16769181]}},planes:[{name:"fore",depth:-1,value:[14,30]},{name:"play",depth:0,value:[33,100]},{name:"mid",depth:.5,value:[27,67]},{name:"far",depth:1,value:[30,100]},{name:"sky",depth:1,value:[24,40]}],shapes:[{id:"night-wall",plane:"sky",role:"mass",shape:{box:[0,0,1,.8]},form:{kind:"flat"},material:{ramp:"r1",body:2,pattern:{cell:.07,kind:"panels"},cast:"none"},tone:2502735},{id:"window-glass",plane:"far",role:"mass",shape:{box:[.695,.05,.26,.25]},form:{kind:"flat"},material:{ramp:"r2",body:2,emis:16,cast:"none"},tone:2902648},{id:"moon",plane:"far",role:"accent",shape:{box:[.83,.075,.085,.048],kind:"ellipse"},form:{kind:"flat"},material:{ramp:"r3",body:2,emis:60,cast:"none"},tone:16115384},{id:"curtain-l",plane:"mid",role:"accent",shape:{box:[.675,.04,.045,.28],edge:{kind:"scallop",amp:.02,cell:.04}},form:{kind:"relief"},material:{ramp:"r4",body:2,pattern:{kind:"weave",cell:.03},cast:"none"},tone:8010318},{id:"curtain-r",plane:"mid",role:"accent",shape:{box:[.94,.04,.045,.28],edge:{kind:"scallop",amp:.02,cell:.04}},form:{kind:"relief"},material:{ramp:"r4",body:2,pattern:{kind:"weave",cell:.03},cast:"none"},tone:8010318},{id:"wall-clock",plane:"far",role:"accent",shape:{box:[.63,.06,.055,.032],kind:"ellipse"},form:{kind:"flat"},material:{ramp:"r5",body:2,cast:"none"},tone:13154472},{id:"far-cabinet",plane:"far",role:"mass",shape:{box:[.63,.345,.36,.085]},form:{kind:"relief"},material:{ramp:"r6",body:2,pattern:{kind:"panels",cell:.03},cast:"none"},tone:4864606},{id:"backsplash",plane:"mid",role:"mass",shape:{box:[.615,.435,.385,.165]},form:{kind:"flat"},material:{ramp:"r7",body:2,pattern:{cell:.035,kind:"courses"},cast:"none"},tone:3037798},{id:"counter-top",plane:"mid",role:"mass",shape:{box:[.6,.6,.4,.045]},form:{kind:"relief"},material:{ramp:"r8",body:2,pattern:{kind:"boards",cell:.03},cast:"none"},tone:10122830},{id:"counter-body",plane:"mid",role:"mass",shape:{box:[.625,.645,.375,.195]},form:{kind:"relief"},material:{ramp:"r9",body:2,pattern:{kind:"panels",cell:.03},cast:"none"},tone:4010840},{id:"fridge-frame",plane:"play",role:"mass",shape:{box:[.075,.125,.53,.715]},form:{kind:"relief"},material:{ramp:"r10",body:2,pattern:{kind:"panels",cell:.03},cast:"form"},tone:7314624},{id:"fridge-inside",plane:"play",role:"mass",shape:{box:[.105,.152,.465,.66]},form:{kind:"flat"},material:{ramp:"r11",body:2,pattern:{kind:"panels",cell:.03},emis:28,cast:"none"},tone:14677247},{id:"rug",plane:"play",role:"accent",shape:{box:[.2,.875,.6,.09]},form:{kind:"plane",pitch:58,horizon:.8},material:{ramp:"r4",body:2,pattern:{kind:"weave",cell:.03},cast:"none"},tone:8010318},{id:"floor",plane:"play",role:"mass",shape:{box:[0,.84,1,.16]},form:{kind:"plane",pitch:58,horizon:.84},material:{ramp:"r12",body:2,pattern:{cell:.055,kind:"courses"},light:{reflect:.45,gloss:.7},cast:"slab"},tone:5916210},{id:"fore-left",plane:"fore",role:"mass",shape:{box:[0,0,.05,1],edge:{kind:"scallop",amp:.03,cell:.05}},form:{kind:"relief"},material:{ramp:"r13",body:2,cast:"form"},tone:1317424},{id:"fore-right",plane:"fore",role:"mass",shape:{box:[.95,0,.05,1],edge:{kind:"scallop",amp:.03,cell:.05}},form:{kind:"relief"},material:{ramp:"r13",body:2,cast:"form"},tone:1317424},{id:"hero",plane:"play",role:"mass",shape:{box:[.68,.74,.2,.16]},form:{kind:"flat"},material:{ramp:"r14",body:2,cast:"none"},tone:14711327,figure:!0},{id:"fore-top",plane:"fore",role:"mass",shape:{box:[0,0,1,.03]},form:{kind:"relief"},material:{ramp:"r13",body:2,cast:"form"},tone:1317424}],light:{key:{azimuth:250,elevation:35,behind:!1,color:9419007,intensity:.55},fill:{near:.48,far:.5},haze:{color:1845064,from:.1,to:.6},lamps:[{plane:"play",color:12577535,radius:.85,x:.32,y:.46}],mirrors:[{axis:"y",line:.84,plane:"play"}]},motion:[],regions:[{name:"fridge-light-pool",box:[.05,.45,.55,.5],shape:"fridge-inside"},{name:"floor-cold-spill",box:[.1,.79,.6,.2],shape:"floor"},{name:"window-moon",box:[.68,.04,.3,.28],shape:"window-glass"}]};var Qr=.016666666666666666,n1=5;function Pc(t){let e=t.step??Qr,n=e*1e3,r=t.maxSteps??n1,a=t.update,i=t.render??(()=>{}),s=t.frozenUpdate??null,o=t.now??(()=>globalThis.performance.now()),l=globalThis,c=t.raf??(typeof l.requestAnimationFrame=="function"?x=>l.requestAnimationFrame(x):x=>setTimeout(()=>x(o()),16)),f=t.caf??(typeof l.cancelAnimationFrame=="function"?x=>l.cancelAnimationFrame(x):x=>clearTimeout(x)),u=0,h=0,m=!1,d=-1,g=null;function y(){if(z.tick++,z.hitstopLeft>0){z.hitstopLeft--,s&&s(e);return}a(e),z.frame++,z.time=z.frame*e,h>0&&--h===0&&(z.timeScale=1)}function M(x){if(!z.running)return;g=c(M);let p=d<0?n:x-d;d=x,z.advance(p)}let z={running:!1,paused:!1,frame:0,tick:0,time:0,alpha:0,timeScale:1,hitstopLeft:0,stats:{stepsLastFrame:0,droppedMs:0,frames:0},start(){z.running||(z.running=!0,d=-1,g=c(M))},stop(){z.running=!1,g!==null&&f(g),g=null},pause(x=!0){z.paused=x,x||(u=0)},resume(){z.pause(!1)},step(x=1){for(let p=0;p<x;p++)y();u=0,z.alpha=0,i(0)},hitstop(x){x>z.hitstopLeft&&(z.hitstopLeft=x|0)},slowMo(x,p){z.timeScale=x>0?x:1,h=Math.max(0,p|0),h===0&&(z.timeScale=1)},resetAccumulator(){u=0,d=-1,m=!0},advance(x){let p=0;if(!z.paused){let b=x<0?0:x>250?250:x;for(Math.abs(b-n)<1.5?b=n:Math.abs(b-n*.5)<1?b=n*.5:Math.abs(b-n*2)<2&&(b=n*2),u+=b*z.timeScale,m=!1;u>=n-1e-6&&p<r;){if(y(),p++,m){u=0;break}u-=n}m=!1,u<0&&(u=0),u>=n&&(z.stats.droppedMs+=u-u%n,u%=n),z.alpha=u/n}return z.stats.stepsLastFrame=p,z.stats.frames++,i(z.paused?0:z.alpha),p}};return z}fe();function Er(t){let e=t>>>0,n=()=>{e=e+1831565813>>>0;let r=e;return r=Math.imul(r^r>>>15,r|1),r^=r+Math.imul(r^r>>>7,r|61),((r^r>>>14)>>>0)/4294967296};return Object.assign(n,{range:(r,a)=>r+(a-r)*n(),int:(r,a)=>r+Math.floor(n()*(a-r+1)),chance:r=>n()<r,pick:r=>r[Math.floor(n()*r.length)],signed:()=>n()*2-1,fork:(r=0)=>Er(Math.imul(e^2654435769,2246822507)+r*3266489909>>>0)})}function de(t,e,n=0){let r=(Math.imul(t|0,668265261)^Math.imul(e|0,374761393)^Math.imul(n|0,2654435761))>>>0;return r=Math.imul(r^r>>>15,739982445)>>>0,r=Math.imul(r^r>>>12,695872825)>>>0,((r^r>>>15)>>>0)/4294967296}var cs=(t,e=0)=>de(t,20973,e);function ho(t){let e=2166136261;for(let n=0;n<t.length;n++)e^=t.charCodeAt(n),e=Math.imul(e,16777619);return e>>>0}function nn(t,e,n=0){let r=Math.floor(t),a=Math.floor(e),i=t-r,s=e-a;i=i*i*(3-2*i),s=s*s*(3-2*s);let o=Math.imul(n|0,2654435761),l=Math.imul(r|0,668265261),c=Math.imul(r+1|0,668265261),f=Math.imul(a|0,374761393),u=Math.imul(a+1|0,374761393),h=(l^f^o)>>>0;h=Math.imul(h^h>>>15,739982445)>>>0,h=Math.imul(h^h>>>12,695872825)>>>0;let m=((h^h>>>15)>>>0)/4294967296;h=(c^f^o)>>>0,h=Math.imul(h^h>>>15,739982445)>>>0,h=Math.imul(h^h>>>12,695872825)>>>0;let d=((h^h>>>15)>>>0)/4294967296;h=(l^u^o)>>>0,h=Math.imul(h^h>>>15,739982445)>>>0,h=Math.imul(h^h>>>12,695872825)>>>0;let g=((h^h>>>15)>>>0)/4294967296;h=(c^u^o)>>>0,h=Math.imul(h^h>>>15,739982445)>>>0,h=Math.imul(h^h>>>12,695872825)>>>0;let y=((h^h>>>15)>>>0)/4294967296;return m+(d-m)*i+(g-m)*s+(m-d-g+y)*i*s}var Uc=()=>({f1:9,f2:9,id:0,dx:0,dy:0});function Bc(t,e,n,r=0){let a=Math.floor(e),i=Math.floor(n),s=9,o=9,l=0,c=0,f=0;for(let u=-1;u<=1;u++)for(let h=-1;h<=1;h++){let m=a+h,d=i+u,g=m+de(m,d,r)-e,y=d+de(m,d,r+7919)-n,M=Math.sqrt(g*g+y*y);M<s?(o=s,s=M,l=de(m,d,r+104729),c=g,f=y):M<o&&(o=M)}return t.f1=s,t.f2=o,t.id=l,t.dx=c,t.dy=f,t}var mx=Math.PI*2;var xx=Math.PI*2,Ho=(t,e,n)=>t<e?e:t>n?n:t,jc=t=>t<0?0:t>1?1:t,Wo=(t,e,n)=>t+(e-t)*n;var Ha=(t,e,n)=>t<e?Math.min(t+n,e):Math.max(t-n,e);var Vo=(t,e)=>1-Math.exp(-t*e);var Dl=(t,e,n)=>(t&255)<<16|(e&255)<<8|n&255;var mo=t=>{let e=t/255;return e<=.04045?e/12.92:Math.pow((e+.055)/1.055,2.4)},po=t=>{let e=t<=.0031308?t*12.92:1.055*Math.pow(t,.4166666666666667)-.055;return Math.round(jc(e)*255)};function Xc(t,e,n){let r=mo(t),a=mo(e),i=mo(n),s=Math.cbrt(.4122214708*r+.5363325363*a+.0514459929*i),o=Math.cbrt(.2119034982*r+.6806995451*a+.1073969566*i),l=Math.cbrt(.0883024619*r+.2817188376*a+.6299787005*i);return[.2104542553*s+.793617785*o-.0040720468*l,1.9779984951*s-2.428592205*o+.4505937099*l,.0259040371*s+.7827717662*o-.808675766*l]}function qc(t,e,n){let r=Math.pow(t+.3963377774*e+.2158037573*n,3),a=Math.pow(t-.1055613458*e-.0638541728*n,3),i=Math.pow(t-.0894841775*e-1.291485548*n,3);return[po(4.0767416621*r-3.3077115913*a+.2309699292*i),po(-1.2684380046*r+2.6097574011*a-.3413193965*i),po(-.0041960863*r-.7034186147*a+1.707614701*i)]}var Jr=t=>Xc(t>>16&255,t>>8&255,t&255);function Yo(t,e,n){let r=qc(t,e,n);return Dl(r[0],r[1],r[2])}var ta=(t,e=1)=>[mo(t>>16&255)*e,mo(t>>8&255)*e,mo(t&255)*e],Pl=t=>Dl(po(t[0]),po(t[1]),po(t[2]));function Gc(){let t=new Map,e=[],n=new Map,r=0,a=0,i={history:[],on(s,o){let l=t.get(s);return t.set(s,l?[...l,o]:[o]),()=>i.off(s,o)},once(s,o){let l=(c,f)=>{i.off(s,l),o(c,f)};return i.on(s,l)},off(s,o){let l=t.get(s);if(!l)return;let c=l.indexOf(o);c<0||(l.length===1?t.delete(s):t.set(s,l.filter((f,u)=>u!==c)))},onAny(s){return e=[...e,s],()=>{e=e.filter(o=>o!==s)}},emit(s,o){a++,n.set(s,(n.get(s)||0)+1),r>0&&(i.history.push({type:s,payload:o,seq:a}),i.history.length>r&&i.history.splice(0,i.history.length-r));let l=t.get(s);if(l)for(let f=0;f<l.length;f++)l[f](o,s);let c=e;for(let f=0;f<c.length;f++)c[f](o,s)},record(s=256){r=s,s===0&&(i.history.length=0)},count(s){return n.get(s)||0},clear(){t.clear(),e=[],n.clear(),i.history.length=0}};return i}var Cl=Object.freeze(["left","right","up","down","confirm","cancel","pause"]),Ul={ArrowLeft:["left"],KeyA:["left"],ArrowRight:["right"],KeyD:["right"],ArrowUp:["up"],KeyW:["up"],ArrowDown:["down"],KeyS:["down"]},Bl={12:["up"],13:["down"],14:["left"],15:["right"]},us=Object.freeze({platformer:Object.freeze({actions:Object.freeze([...Cl,"jump","attack","dash","interact"]),keys:Object.freeze({...Ul,KeyZ:["jump","confirm"],Space:["jump","confirm"],KeyK:["jump","confirm"],KeyX:["attack","cancel"],KeyJ:["attack"],KeyC:["dash"],ShiftLeft:["dash"],KeyL:["dash"],KeyE:["interact"],Enter:["confirm","interact"],NumpadEnter:["confirm","interact"],Escape:["pause","cancel"],Backspace:["cancel"],KeyP:["pause"]}),padButtons:Object.freeze({...Bl,0:["jump","confirm"],1:["dash","cancel"],2:["attack"],3:["interact"],5:["dash"],9:["pause"]})}),menu:Object.freeze({actions:Cl,keys:Object.freeze({...Ul,Enter:["confirm"],NumpadEnter:["confirm"],Space:["confirm"],KeyZ:["confirm"],Escape:["cancel","pause"],Backspace:["cancel"],KeyX:["cancel"]}),padButtons:Object.freeze({...Bl,0:["confirm"],1:["cancel"],9:["pause"]})}),topdown:Object.freeze({actions:Object.freeze([...Cl,"primary","secondary","interact"]),keys:Object.freeze({...Ul,Space:["primary","confirm"],KeyZ:["primary","confirm"],KeyJ:["primary"],KeyX:["secondary","cancel"],KeyK:["secondary"],ShiftLeft:["secondary"],KeyE:["interact"],Enter:["confirm","interact"],NumpadEnter:["confirm","interact"],Escape:["pause","cancel"],Backspace:["cancel"]}),padButtons:Object.freeze({...Bl,0:["primary","confirm"],1:["cancel"],2:["secondary"],3:["interact"],9:["pause"]})})}),wx=us.platformer.actions,gx=us.platformer.keys,bx=us.platformer.padButtons,a1=.35,o1=.55,$c=60,fs=1e9;function Hc(t={}){let e=typeof t.preset=="object"?t.preset:us[t.preset??"platformer"];if(!e)throw new Error(`createInput: unknown preset ${String(t.preset)}`);let n=t.actions??e.actions,r=t.extraActions?[...n,...t.extraActions.filter(nt=>!n.includes(nt))]:n,a=r.length;if(a>31)throw new Error("createInput: at most 31 actions (they are bits of an int mask)");let i=t.deadzoneX??a1,s=t.deadzoneY??o1,o=Object.create(null);for(let nt=0;nt<a;nt++)o[r[nt]]=nt;let l=nt=>{let Pt=0;for(let N of nt)o[N]!==void 0&&(Pt|=1<<o[N]);return Pt},c=new Map;for(let[nt,Pt]of Object.entries({...t.keys??e.keys,...t.extraKeys??{}}))c.set(nt,l(Pt));let f=[];for(let[nt,Pt]of Object.entries(t.padButtons??e.padButtons))f.push([Number(nt),l(Pt)]);let u=nt=>o[nt]===void 0?0:1<<o[nt],h=u("left"),m=u("right"),d=u("up"),g=u("down"),y=globalThis,M=t.getGamepads??(y.navigator&&typeof y.navigator.getGamepads=="function"?()=>y.navigator.getGamepads():null),z=new Set,x=new Int16Array(a),p=0,b=0,w=new Int32Array(a),T=0,R=0,_=new Float64Array(a).fill(fs),G=null,I=0,B=!1,W=!1,Z=null,J=-1,V=-1,q=0,H=!1,v=0,A=!1,E="mouse",F=!1,X=0,j=0,P=!1,Y=0,k=!1,L=null,O=null,$=!1,at=0,Mt=0,St=[],Nt=0,It=0,At=nt=>{if(!O)return;let Pt=O(nt.clientX,nt.clientY);J=Pt.x,V=Pt.y,A=!0,nt.pointerType==="pen"||nt.pointerType==="touch"?E=nt.pointerType:E="mouse"},kt=[["pointermove",At],["pointerdown",nt=>{if(At(nt),(nt.button===0||nt.button===void 0)&&(q|=1,H=!0),nt.target&&typeof nt.target.setPointerCapture=="function"&&nt.pointerId!==void 0)try{nt.target.setPointerCapture(nt.pointerId)}catch{}}],["pointerup",nt=>{At(nt),(nt.button===0||nt.button===void 0)&&(q&=-2)}],["pointerleave",()=>{q&1||(A=!1)}],["pointercancel",()=>{q=0,A=!1}],["wheel",nt=>{v+=Number(nt.deltaY)||0}]];function $t(){let nt=wt.pointer,Pt,N,U;F?(Pt=X,N=j,Y>0?(U=!0,Y--):U=P,nt.inside=!0,nt.type="script",nt.wheel=0):(Pt=J,N=V,U=!wt.suspended&&((q&1)!==0||H),nt.inside=A,nt.type=E,nt.wheel=v),H=!1,v=0,nt.moved=Pt!==nt.x||N!==nt.y,nt.x=Pt,nt.y=N,nt.pressed=U&&!k,nt.released=!U&&k,nt.down=U,k=U}let xt=(nt,Pt)=>{if(nt!==void 0)if(typeof nt=="string")Pt(nt);else for(let N=0;N<nt.length;N++)Pt(nt[N])},Gt=nt=>nt.at!==void 0?Math.max(0,Math.round(nt.at)):Math.max(0,Math.round((nt.t??0)*$c));function K(nt){xt(nt.release,Pt=>wt.script.release(Pt)),xt(nt.hold,Pt=>wt.script.hold(Pt)),xt(nt.tap,Pt=>wt.script.tap(Pt,nt.ticks??1)),nt.pointer===null?F=!1:nt.pointer&&wt.script.pointerTo(nt.pointer[0],nt.pointer[1]),nt.down!==void 0&&wt.script.pointerButton(!!nt.down),nt.click&&wt.script.click(nt.click[0],nt.click[1],nt.ticks??2),nt.stick===null?wt.script.stick(null):nt.stick&&wt.script.stick(nt.stick[0],nt.stick[1])}function lt(){if(Nt>=St.length)return;let nt=wt.frame-It;for(;Nt<St.length&&Gt(St[Nt])<=nt;)K(St[Nt++]);wt.script.timelineDone=Nt>=St.length}let ht=nt=>{nt.ctrlKey||nt.metaKey||nt.altKey||wt.handleKey(nt.code,!0)&&nt.preventDefault&&nt.preventDefault()},ct=nt=>{wt.handleKey(nt.code,!1)},ot=()=>{z.clear(),x.fill(0),p=0};function ft(){if(!M)return 0;let nt=0,Pt=0,N=0,U=M();if(!U)return 0;for(let ut=0;ut<U.length;ut++){let Dt=U[ut];if(!Dt||Dt.connected===!1)continue;let Et=Dt.buttons;for(let Rt=0;Rt<f.length;Rt++){let Bt=Et[f[Rt][0]];Bt&&(Bt.pressed||Bt.value>.5)&&(nt|=f[Rt][1])}let _t=Dt.axes[0]||0,Ft=Dt.axes[1]||0;Math.abs(_t)>Math.abs(Pt)&&(Pt=_t),Math.abs(Ft)>Math.abs(N)&&(N=Ft)}return wt.stickX=Math.abs(Pt)<i?0:Math.sign(Pt)*(Math.abs(Pt)-i)/(1-i),wt.stickY=Math.abs(N)<s?0:Math.sign(N)*(Math.abs(N)-s)/(1-s),Pt<=-i&&(nt|=h),Pt>=i&&(nt|=m),N<=-s&&(nt|=d),N>=s&&(nt|=g),nt}let mt=nt=>{let Pt=o[nt];return Pt===void 0?0:1<<Pt},wt={actions:r,stickX:0,stickY:0,mask:0,frame:0,lastDevice:"keyboard",suspended:!1,update(){lt(),R=T;let nt=0;if(G)nt=G[I++]|0,I>=G.length&&(B?I=0:(G=null,wt.script.playing=!1));else{let N=0;if(!wt.suspended){let ut=p;for(let Et=0;Et<a;Et++)x[Et]>0&&(ut|=1<<Et);let Dt=ft();$&&(Dt&=~(h|m|d|g)),Dt&~R?wt.lastDevice="gamepad":ut&~R&&(wt.lastDevice="keyboard"),N=ut|Dt}let U=b;for(let ut=0;ut<a;ut++)w[ut]>0&&(U|=1<<ut,w[ut]--);$&&(wt.stickX=at,wt.stickY=Mt,at<=-i&&(U|=h),at>=i&&(U|=m),Mt<=-s&&(U|=d),Mt>=s&&(U|=g)),U&~R&&(wt.lastDevice="script"),nt=N|U}p=0,T=nt,wt.mask=T;let Pt=T&~R;for(let N=0;N<a;N++)Pt&1<<N?_[N]=0:_[N]<fs&&_[N]++;W&&wt.script.recording.push(T),$t(),wt.frame++},down(nt){return(T&mt(nt))!==0},pressed(nt){return(T&~R&mt(nt))!==0},released(nt){return(~T&R&mt(nt))!==0},buffered(nt,Pt){let N=o[nt];return N===void 0?!1:_[N]<Pt*$c-1e-6},consume(nt){let Pt=o[nt];Pt!==void 0&&(_[Pt]=fs)},has(nt){return o[nt]!==void 0},axisX(){return(T&m?1:0)-(T&h?1:0)},axisY(){return(T&g?1:0)-(T&d?1:0)},any(){return(T&~R)!==0},script:{recording:[],playing:!1,hold(nt){b|=mt(nt)},release(nt){b&=~mt(nt);let Pt=o[nt];Pt!==void 0&&(w[Pt]=0)},tap(nt,Pt=1){let N=o[nt];N!==void 0&&(w[N]=Math.max(1,Pt|0))},releaseAll(){b=0,w.fill(0),P=!1,Y=0},record(nt=!0){W=nt,nt&&(wt.script.recording=[])},play(nt,Pt=!1){G=nt.length?nt:null,I=0,B=Pt,wt.script.playing=!!G},timelineDone:!0,timeline(nt){let Pt=Array.from(nt||[]);for(let N of Pt)for(let U of["hold","release","tap"])xt(N[U],ut=>{if(o[ut]===void 0)throw new Error(`input timeline: unknown action "${ut}" (have: ${r.join(" ")})`)});St=Pt.map((N,U)=>({s:N,i:U,k:Gt(N)})).sort((N,U)=>N.k-U.k||N.i-U.i).map(N=>N.s),Nt=0,It=wt.frame,wt.script.timelineDone=St.length===0},pointerTo(nt,Pt){F=!0,X=+nt,j=+Pt},pointerButton(nt){F=!0,P=!!nt,nt||(Y=0)},click(nt,Pt,N=2){F=!0,X=+nt,j=+Pt,P=!1,Y=Math.max(1,N|0)},stick(nt,Pt=0){if(nt===null){$=!1,wt.stickX=0,wt.stickY=0;return}$=!0,at=Math.max(-1,Math.min(1,+nt||0)),Mt=Math.max(-1,Math.min(1,+Pt||0))},pointerOff(){F=!1,P=!1,Y=0}},pointer:{x:-1,y:-1,down:!1,pressed:!1,released:!1,moved:!1,inside:!1,wheel:0,type:"mouse",attach(nt,Pt){wt.pointer.detach(),L=nt,O=Pt;for(let[N,U]of kt)nt.addEventListener(N,U,N==="wheel"?{passive:!0}:void 0)},detach(){if(L){for(let[nt,Pt]of kt)L.removeEventListener(nt,Pt);L=null,O=null}},feed(nt,Pt,N){N&1&&!(q&1)&&(H=!0),J=nt,V=Pt,q=N|0,A=!0}},attach(nt){wt.detach(),Z=nt,nt.addEventListener("keydown",ht),nt.addEventListener("keyup",ct),nt.addEventListener("blur",ot)},detach(){Z&&(Z.removeEventListener("keydown",ht),Z.removeEventListener("keyup",ct),Z.removeEventListener("blur",ot),Z=null)},handleKey(nt,Pt){let N=c.get(nt);if(N===void 0)return!1;if(Pt){if(!z.has(nt)){z.add(nt);for(let U=0;U<a;U++)N&1<<U&&x[U]++;p|=N}}else if(z.delete(nt))for(let U=0;U<a;U++)N&1<<U&&x[U]>0&&x[U]--;return!0},reset(){ot(),b=0,w.fill(0),St=[],Nt=0,wt.script.timelineDone=!0,F=!1,P=!1,Y=0,$=!1,q=0,H=!1,v=0,k=!1,wt.pointer.down=wt.pointer.pressed=wt.pointer.released=!1,T=R=0,wt.mask=0,_.fill(fs),G=null,wt.script.playing=!1}},jt=t.source!==void 0?t.source:typeof y.window<"u"?y.window:null;return jt&&wt.attach(jt),wt}T0();fn();ko();qr();Yn();Zl();Vn();fe();Oa();fn();ua();fe();var Im=new Float32Array(256);for(let t=0;t<256;t++){let e=t/255;Im[t]=e<=.04045?e/12.92:Math.pow((e+.055)/1.055,2.4)}var EM=Math.PI*2;var LM=new Float32Array(128);Oa();e0();o0();f0();y0();g0();_0();A0();var Ue=Object.freeze({EMPTY:0,SOLID:1,ONEWAY:2,LADDER:3,SLOPE_R:4,SLOPE_L:5,HAZARD:6,WATER:7,WATER_SURFACE:8,CRUMBLE:9,BREAKABLE:10}),Om=Object.freeze({".":[Ue.EMPTY,0]," ":[Ue.EMPTY,0],"#":[Ue.SOLID,1],"-":[Ue.ONEWAY,1],H:[Ue.LADDER,0]});function S0(t,e,n={}){let r=t.length,a=0;for(let c of t)c.length>a&&(a=c.length);let i=n.useDefault===!1?{...e??{}}:{...Om,...e??{}},s=new Uint8Array(a*r),o=new Uint8Array(a*r),l=new Map;for(let c=0;c<r;c++){let f=t[c];for(let u=0;u<a;u++){let h=u<f.length?f[u]:".",m=i[h];if(m)s[c*a+u]=m[0],o[c*a+u]=m[1];else{let d=l.get(h);d||(d=[],l.set(h,d)),d.push({tx:u,ty:c,x:u*8+8/2,y:(c+1)*8})}}}return{w:a,h:r,pxW:a*8,pxH:r*8,tile:8,seed:(n.seed??1)>>>0,kinds:s,mats:o,marks:l,exits:n.exits??[],rows:[...t]}}var Gr=t=>t===Ue.SOLID||t===Ue.CRUMBLE||t===Ue.BREAKABLE;qr();fe();fn();var Nm=t=>t>=ha?255:dn(t),Dm=xn.behind,$r=()=>typeof performance<"u"?performance.now():Date.now();function Pm(t,e,n,r,a,i){return[Math.ceil(Math.max(0,t-a)*n)+a,Math.ceil(Math.max(0,e-i)*r)+i]}var rh=(t,e,n)=>e*t+n/2*(1-t);function*Cm(t){let e=$r(),n=Rn(),r=t.view??[n.w,n.h],a=t.grid??null,i=a?a.pxW:(t.size??r)[0],s=a?a.pxH:(t.size??r)[1],o=(t.seed??(a?a.seed:1))>>>0,l=Er(o),c=t.budgetMs??0,f=$r(),u=[],h=[],m=[],d=new Uint8Array(i*s),g={},y={};for(let H of t.layers){if(g[H.name])throw new Error(`bakeScene: duplicate layer "${H.name}"`);let v=Array.isArray(H.parallax)?H.parallax[0]:H.parallax,A=Array.isArray(H.parallax)?H.parallax[1]:H.parallax,[E,F]=H.size??(v===1&&A===1?[i,s]:Pm(i,s,v,A,r[0],r[1])),X=new wa(E,F);X.view=r;let j=H.brush??{};X.brush({z:j.z??H.z,occ:j.occ??(v===1&&H.z<=Dm?255:0),emis:j.emis??0,nx:j.nx??0,ny:j.ny??0}),g[H.name]=X,y[H.name]={...H,px:v,py:A,zb:Nm(H.z)},H.z>=ha&&H.z<1&&u.push(`layer "${H.name}" at z ${H.z} is SKY (z \u2265 ${ha} \u2192 byte 255: unlit, unfogged); a lit, fogged far layer needs z < ${ha}`)}for(let H=1;H<t.layers.length;H++)for(let v=0;v<H;v++)Math.abs(t.layers[H].z-t.layers[v].z)<.045&&u.push(`layers "${t.layers[v].name}" and "${t.layers[H].name}" have z closer than 0.045: the renderer may merge their scroll classes`);let M=H=>{let v=y[H];if(!v)throw new Error(`bakeScene: no layer "${H}"`);return v},z=new Set,x={seed:o,stage:"",rng:l,fork:H=>l.fork(typeof H=="string"?ho(H):H),view:r,width:i,height:s,grid:a,surface:null,layers:g,defs:y,toLayerX:(H,v)=>rh(M(H).px,v,r[0]),toLayerY:(H,v)=>rh(M(H).py,v,r[1]),toLayer:(H,v,A)=>[x.toLayerX(H,v),x.toLayerY(H,A)],fromLayer:(H,v,A)=>{let E=M(H);return[(v-r[0]/2*(1-E.px))/E.px,(A-r[1]/2*(1-E.py))/E.py]},keep:(H,v)=>{H|=0,v|=0,H>=0&&v>=0&&H<i&&v<s&&(d[v*i+H]=1)},addLight:H=>{h.push(H)},addDynamic:H=>{m.push(H)},due:()=>c>0&&$r()-f>=c,warn:H=>{z.has(H)||(z.add(H),u.push(H))},data:t.data??{}},p={};function*b(H,v){let A=$r(),E=0,F=v();if(F&&typeof F.next=="function")for(;;){let X=F.next();if(X.done){F=X.value;break}E+=$r()-A,(yield)!==!1&&(f=$r()),A=$r()}return E+=$r()-A,p[H]=(p[H]??0)+E,F}a&&(x.surface=yield*b("surface",()=>qm(a,x.due)));let w={},T=()=>{let H=0;for(let v in g)H+=g[v].rejected;return H};for(let H of t.stages){x.stage=H.name,x.rng=l.fork(ho(H.name));let v=x.rng;x.fork=F=>v.fork(typeof F=="string"?ho(F):F);let A=T();yield*b(H.name,()=>H.paint(x));let E=T()-A;E>0&&(w[H.name]=(w[H.name]??0)+E),yield H.name}x.stage="finish";let R=0,_=0,G=0,I=0,B=$r();for(let H of t.layers){if(!H.finish)continue;let v=H.finish===!0?{}:H.finish,A=g[H.name],E=A.w===i&&A.h===s,F=E?d:null;if(v.join!==!1&&(R+=ah(A,F),R+=ah(A,F)),v.despeckle&&a&&x.surface&&E){let X=typeof v.despeckle=="object"?v.despeckle:{};I+=Gm(A,x.surface.solid,F,X.zMin??1,X.zMax??255).orphans}v.normals!==!1&&(_+=$m(A,v.bevelRadius??2,v.bevelDepthGap??10,0,A.h,v.thinFlat!==!1)),v.normals!==!1&&v.joinNormals!==!1&&(G+=Hm(A)),x.due()&&(yield,f=$r())}p.finish=$r()-B;let W=[],Z={};for(let H of t.layers){let v=g[H.name],A=Wm(v);if(Z[H.name]={w:v.w,h:v.h,filled:A},A===0&&!t.keepEmpty)continue;let E=y[H.name];W.push(v.toLayer(H.name,H.z,[E.px,E.py]))}let J={};for(let H of t.layers){let v=y[H.name];if(v.px!==1||v.py!==1)continue;let A=Bm(g[H.name]);if(A>0&&(J[H.name]=A),A>=Um){let E=`layer "${H.name}": ${Math.round(A*100)} % of its px are back-wall depth (z \u2265 ${oh.toFixed(2)}) with occ 255 \u2014 an occluder the size of a wall. Lights in front of it show hard star-shaped cores and the wall stays dark. Back walls, panels and fixtures behind the actors take occ 0: brush({ z: Z.WALL, occ: 0 }) (a parallax-1 layer starts at occ 255).`;u.push(E),typeof console<"u"&&console.warn(`[bake] ${E}`)}}let V=0;for(let H in p)V+=p[H];p.total=V;let q=i*s/(r[0]*r[1]);return{layers:W,buffers:g,surface:x.surface,lights:h,dynamic:m,ctx:x,stats:{ms:p,screens:q,msPerScreen:V/Math.max(1e-6,q),joined:R,bevelPx:_,normalsJoined:G,orphans:I,layers:Z,warnings:u,hidden:w,wallOcc:J}}}var oh=xn.Z.WALL-.04,Um=.08;function Bm(t){let e=dn(oh),n=dn(xn.playMax+.02),r=t.albedo,a=t.aux,i=t.w*t.h,s=0;for(let o=0;o<i;o++){let l=a[o*4];l>=e&&l<=n&&r[o*4+3]>=128&&s++}return i>0?s/i:0}function ih(t){let e=Cm({...t,budgetMs:0});for(;;){let n=e.next();if(n.done)return n.value}}function sh(t,e,n={}){let r=n.play??"SURFACE",a=e??t.bands.filter(s=>s.parallax!==1&&s.z<.97||s.name===r).map(s=>s.name),i=[];for(let s of a){let o=t.bands.find(l=>l.name===s);if(!o)throw new Error(`layersFromDepth: no band ${s}`);i.push({name:s.toLowerCase(),z:o.z,parallax:o.parallax,finish:s===r})}return i.sort((s,o)=>o.z-s.z)}var jm=Object.freeze({top:!0,bottom:!0,left:!0,right:!0});function*Xm(t,e,n,r,a){let i=e*n,s=new Uint8Array(i),o=new Uint8Array(i);r()&&(yield);let l=new Uint8Array(i),c=new Uint8Array(i);r()&&(yield);let f=n>512?31:63;for(let M=0;M<e;M++){let z=a.top?200:0;for(let x=0,p=M;x<n;x++,p+=e)z=t[p]?z<255?z+1:255:0,s[p]=z;z=a.bottom?200:0;for(let x=n-1,p=(n-1)*e+M;x>=0;x--,p-=e)z=t[p]?z<255?z+1:255:0,o[p]=z;(M&f)===f&&r()&&(yield)}for(let M=0;M<n;M++){let z=a.left?200:0;for(let x=0,p=M*e;x<e;x++,p++)z=t[p]?z<255?z+1:255:0,l[p]=z;z=a.right?200:0;for(let x=e-1,p=M*e+e-1;x>=0;x--,p--)z=t[p]?z<255?z+1:255:0,c[p]=z;(M&31)===31&&r()&&(yield)}r()&&(yield);let u=e+2,h=n+2,m=new Uint16Array(u*h),d=function*(){for(let M=1;M<=n;M++){(M&31)===0&&r()&&(yield);for(let z=1,x=M*u+1;z<=e;z++,x++){let p=m[x];if(p===0)continue;let b=m[x-1]+3;b<p&&(p=b),b=m[x-u]+3,b<p&&(p=b),b=m[x-u-1]+4,b<p&&(p=b),b=m[x-u+1]+4,b<p&&(p=b),m[x]=p}}for(let M=n;M>=1;M--){(M&31)===0&&r()&&(yield);for(let z=e,x=M*u+e;z>=1;z--,x--){let p=m[x];if(p===0)continue;let b=m[x+1]+3;b<p&&(p=b),b=m[x+u]+3,b<p&&(p=b),b=m[x+u+1]+4,b<p&&(p=b),b=m[x+u-1]+4,b<p&&(p=b),m[x]=p}}},g=new Uint8Array(i),y=new Uint8Array(i);r()&&(yield),m.fill(6e4),a.top||m.fill(0,0,u),a.bottom||m.fill(0,(h-1)*u,h*u);for(let M=0;M<h;M++)a.left||(m[M*u]=0),a.right||(m[M*u+u-1]=0);for(let M=0;M<n;M++){for(let z=0,x=M*e,p=(M+1)*u+1;z<e;z++,x++,p++)m[p]=t[x]?6e4:0;(M&127)===127&&r()&&(yield)}r()&&(yield),yield*d(),r()&&(yield);for(let M=0;M<n;M++){for(let z=0,x=M*e,p=(M+1)*u+1;z<e;z++,x++,p++){let b=(m[p]+1)/3|0;g[x]=b>255?255:b}(M&127)===127&&r()&&(yield)}r()&&(yield),m.fill(6e4);for(let M=0;M<n;M++){for(let z=0,x=M*e,p=(M+1)*u+1;z<e;z++,x++,p++)m[p]=t[x]?0:6e4;(M&127)===127&&r()&&(yield)}r()&&(yield),yield*d(),r()&&(yield);for(let M=0;M<n;M++){for(let z=0,x=M*e,p=(M+1)*u+1;z<e;z++,x++,p++){let b=(m[p]+1)/3|0;y[x]=b>255?255:b}(M&127)===127&&r()&&(yield)}return r()&&(yield),{up:s,dn:o,lf:l,rt:c,dist:g,distOut:y}}function*qm(t,e){let n=8,r=t.w,a=t.h,i=t.pxW,s=t.pxH,o=i*s,l=t.kinds,c=t.mats,f=new Uint8Array(o),u=new Uint8Array(o),h=new Uint8Array(r*a);for(let v=0;v<r*a;v++)l[v]===Ue.EMPTY&&c[v]&&(h[v]=c[v]);let m=v=>v===Ue.BREAKABLE||v===Ue.CRUMBLE,d=v=>v===Ue.ONEWAY||v===Ue.LADDER||v===Ue.HAZARD||m(v);for(let v=0;v<a;v++)for(let A=0;A<r;A++){if(!d(l[v*r+A]))continue;let E=A-1,F=A+1;for(;E>=0&&d(l[v*r+E]);)E--;for(;F<r&&d(l[v*r+F]);)F++;let X=E>=0&&l[v*r+E]===Ue.EMPTY?c[v*r+E]:0,j=F<r&&l[v*r+F]===Ue.EMPTY?c[v*r+F]:0;if(X&&X===j){h[v*r+A]=X;continue}for(E=v-1,F=v+1;E>=0&&d(l[E*r+A]);)E--;for(;F<a&&d(l[F*r+A]);)F++;let P=E>=0&&l[E*r+A]===Ue.EMPTY?c[E*r+A]:0,Y=F<a&&l[F*r+A]===Ue.EMPTY?c[F*r+A]:0;P&&P===Y?h[v*r+A]=P:X&&P&&X===P||X&&Y&&X===Y?h[v*r+A]=X:j&&P&&j===P||j&&Y&&j===Y?h[v*r+A]=j:l[v*r+A]===Ue.BREAKABLE&&(h[v*r+A]=X||j||P||Y)}e()&&(yield);for(let v=0;v<a;v++){(v&7)===7&&e()&&(yield);for(let A=0;A<r;A++){let E=l[v*r+A],F=c[v*r+A],X=h[v*r+A];if(X)for(let P=0;P<n;P++)u.fill(X,(v*n+P)*i+A*n,(v*n+P)*i+A*n+n);if(E===Ue.EMPTY)continue;let j=F||1;if(Gr(E))for(let P=0;P<n;P++)f.fill(j,(v*n+P)*i+A*n,(v*n+P)*i+A*n+n);else if(E===Ue.SLOPE_R||E===Ue.SLOPE_L)for(let P=0;P<n;P++)for(let Y=0;Y<n;Y++){let k=E===Ue.SLOPE_R?Y:n-1-Y;P>=n-1-k&&(f[(v*n+P)*i+A*n+Y]=j)}}}e()&&(yield);let{up:g,dn:y,lf:M,rt:z,dist:x,distOut:p}=yield*Xm(f,i,s,e,jm),b=(v,A)=>v<0||A<0||v>=r||A>=a?Ue.SOLID:l[A*r+v],w=(v,A)=>v<0||A<0||v>=r||A>=a?0:c[A*r+v]||1,T=(v,A)=>Gr(b(v,A)),R=v=>v===Ue.SLOPE_R||v===Ue.SLOPE_L,_=new Float32Array(r*a),G=new Uint8Array(r*a),I=18;for(let v=0;v<a;v++){for(let A=0;A<r;A++){let E=0,F=0;for(let X=-1;X<=1;X++){let j=1;for(let P=1;;P++){let Y=v-P;if(Y<0)break;let k=A+Math.round(X*P*.5);if(k<0||k>=r){F++,P<=I&&(j=(P-1)/I);break}let L=l[Y*r+k];if(Gr(L)||R(L)){F++,P<=I&&(j=(P-1)/I);break}}E+=j}_[v*r+A]=E/3,G[v*r+A]=F}(v&7)===7&&e()&&(yield)}let B=(v,A)=>{for(v=v<0?0:v>=r?r-1:v,A=A<0?0:A>=a?a-1:A;A>0&&(Gr(l[A*r+v])||R(l[A*r+v]));)A--;return _[A*r+v]};e()&&(yield);let W=[],Z=[],J=[],V=[],q=[];for(let v=0;v<a;v++){let A=null,E=null;for(let F=0;F<=r;F++){let X=F<r?l[v*r+F]:-1,j=F<r?w(F,v):-1,P=b(F,v-1),Y=F<r&&(Gr(X)||X===Ue.ONEWAY)&&!Gr(P)&&!R(P);A&&(!Y||A.mat!==j||A.kind!==X)&&(A.sky/=A.len/n,W.push(A),A=null),Y&&(A||(A={tx:F,ty:v,x:F*n,y:v*n,len:0,mat:j,kind:X,sky:0}),A.len+=n,A.sky+=B(F,v-1));let k=F<r&&(Gr(X)||R(X))&&!T(F,v+1);E&&(!k||E.mat!==j)&&(Z.push(E),E=null),k&&(E||(E={tx:F,ty:v,x:F*n,y:(v+1)*n,len:0,mat:j,kind:X}),E.len+=n)}(v&31)===31&&e()&&(yield)}e()&&(yield);for(let v=0;v<r;v++){(v&31)===31&&e()&&(yield);for(let E of[-1,1]){let F=null;for(let X=0;X<=a;X++){let j=X<a?l[X*r+v]:-1,P=X<a?w(v,X):-1,Y=b(v+E,X),k=Gr(Y)||(E<0?Y===Ue.SLOPE_R:Y===Ue.SLOPE_L),L=X<a&&Gr(j)&&!k;F&&(!L||F.mat!==P)&&(J.push(F),F=null),L&&(F||(F={tx:v,ty:X,x:E<0?v*n:(v+1)*n,y:X*n,len:0,mat:P,kind:j,side:E}),F.len+=n)}}let A=null;for(let E=0;E<=a;E++){let F=E<a&&l[E*r+v]===Ue.LADDER;A&&!F&&(q.push(A),A=null),F&&(A||(A={tx:v,ty:E,x:v*n,y:E*n,len:0,mat:c[E*r+v],kind:Ue.LADDER}),A.len+=n)}}e()&&(yield);for(let v=0;v<a;v++)for(let A=0;A<r;A++){let E=l[v*r+A];if(!R(E))continue;let F=E===Ue.SLOPE_R?1:-1,X=w(A,v),j=A-F,P=v+1;if(j>=0&&j<r&&P<a&&l[P*r+j]===E&&w(j,P)===X)continue;let Y=0,k=0;for(;;){let L=A+F*Y,O=v-Y;if(L<0||L>=r||O<0||l[O*r+L]!==E||w(L,O)!==X)break;k+=B(L,O-1),Y++}V.push({tx:A,ty:v,x:F>0?A*n:(A+1)*n,y:(v+1)*n,len:Y*n,mat:X,kind:E,dir:F,sky:k/Y})}let H=[];e()&&(yield);for(let v=1;v<a;v++)for(let A=1;A<r;A++){let E=T(A-1,v-1),F=T(A,v-1),X=T(A-1,v),j=T(A,v),P=(E?1:0)+(F?1:0)+(X?1:0)+(j?1:0);if(P!==1&&P!==3)continue;let Y=P===1,k=(Y?E||X:!E||!X)?-1:1,L=(Y?E||F:!E||!F)?-1:1,O=Y?-k:k,$=Y?-L:L,at=Y?A+(k<0?-1:0):A+(k<0?0:-1),Mt=Y?v+(L<0?-1:0):v+(L<0?0:-1);H.push({x:A*n,y:v*n,convex:Y,sx:O,sy:$,mat:w(at,Mt)})}return{w:i,h:s,tw:r,th:a,solid:f,back:u,backTile:h,dist:x,distOut:p,up:g,dn:y,lf:M,rt:z,skyTile:_,roofTile:G,roofed:(v,A)=>{let E=v>>3,F=A>>3;return E<0||F<0||E>=r||F>=a?0:G[F*r+E]/3},tops:W,undersides:Z,walls:J,slopes:V,ladders:q,corners:H,sky:(v,A)=>B(v>>3,A>>3),solidAt:(v,A)=>v<0||A<0||v>=i||A>=s?255:f[A*i+v],distAt:(v,A)=>v<0||A<0||v>=i||A>=s?255:x[A*i+v]}}function Gm(t,e,n,r=1,a=255,i=1,s=t.h-1){let o=t.w,l=t.h,c=t.albedo,f=t.aux,u=o*4,h=0,m=0;i<1&&(i=1),s>l-1&&(s=l-1);for(let d=i;d<s;d++)for(let g=1,y=d*o+1;g<o-1;g++,y++){if(e&&!e[y]||n&&n[y])continue;let M=y*4,z=f[M];if(z===0||z<r||z>a||f[M+1]!==0)continue;let x=M-4,p=M+4,b=M-u,w=M+u;if(f[x]===0||f[p]===0||f[b]===0||f[w]===0||(f[x]===z?1:0)+(f[p]===z?1:0)+(f[b]===z?1:0)+(f[w]===z?1:0)<3)continue;m++;let T=c[M]<<16|c[M+1]<<8|c[M+2],R=c[x]<<16|c[x+1]<<8|c[x+2];if(R===T)continue;let _=c[p]<<16|c[p+1]<<8|c[p+2];if(_===T)continue;let G=c[b]<<16|c[b+1]<<8|c[b+2];if(G===T)continue;let I=c[w]<<16|c[w+1]<<8|c[w+2];if(I===T)continue;let B=b-4,W=b+4,Z=w-4,J=w+4;if((c[B]<<16|c[B+1]<<8|c[B+2])===T&&(c[J]<<16|c[J+1]<<8|c[J+2])===T||(c[W]<<16|c[W+1]<<8|c[W+2])===T&&(c[Z]<<16|c[Z+1]<<8|c[Z+2])===T)continue;h++;let V=R;R===_||R===G||R===I?V=R:_===G||_===I?V=_:G===I&&(V=G),c[M]=V>>16&255,c[M+1]=V>>8&255,c[M+2]=V&255}return{orphans:h,tested:m}}var E0=4,Ca=12;function ah(t,e,n=1,r=t.h-1){let a=t.w,i=t.h,s=t.albedo,o=t.aux,l=a*4,c=0;n<1&&(n=1),r>i-1&&(r=i-1);for(let f=n;f<r;f++)for(let u=1,h=f*a+1;u<a-1;u++,h++){let m=h*4,d=o[m];if(d===0||o[m+1]!==0||e&&e[h])continue;let g=s[m],y=s[m+1],M=s[m+2],z=m-4,x=m+4,p=m-l,b=m+l;if(o[z]!==0&&s[z]===g&&s[z+1]===y&&s[z+2]===M||o[x]!==0&&s[x]===g&&s[x+1]===y&&s[x+2]===M)continue;let w=o[p]!==0&&s[p]===g&&s[p+1]===y&&s[p+2]===M,T=o[b]!==0&&s[b]===g&&s[b+1]===y&&s[b+2]===M;if(w||T){let q=1;if(w)for(let H=p,v=f-1;q<E0&&v>=0&&o[H]!==0&&s[H]===g&&s[H+1]===y&&s[H+2]===M;H-=l,v--)q++;if(T)for(let H=b,v=f+1;q<E0&&v<i&&o[H]!==0&&s[H]===g&&s[H+1]===y&&s[H+2]===M;H+=l,v++)q++;if(q>=E0)continue}else{let q=p-4,H=p+4,v=b-4,A=b+4;if(o[q]!==0&&o[A]!==0&&s[q]===g&&s[q+1]===y&&s[q+2]===M&&s[A]===g&&s[A+1]===y&&s[A+2]===M||o[H]!==0&&o[v]!==0&&s[H]===g&&s[H+1]===y&&s[H+2]===M&&s[v]===g&&s[v+1]===y&&s[v+2]===M)continue}let R=o[z]!==0&&o[z+1]===0&&(o[z]>d?o[z]-d:d-o[z])<=Ca,_=o[x]!==0&&o[x+1]===0&&(o[x]>d?o[x]-d:d-o[x])<=Ca,G=!w&&o[p]!==0&&o[p+1]===0&&(o[p]>d?o[p]-d:d-o[p])<=Ca,I=!T&&o[b]!==0&&o[b+1]===0&&(o[b]>d?o[b]-d:d-o[b])<=Ca,B=R?s[z]<<16|s[z+1]<<8|s[z+2]:-1,W=_?s[x]<<16|s[x+1]<<8|s[x+2]:-2,Z=G?s[p]<<16|s[p+1]<<8|s[p+2]:-3,J=I?s[b]<<16|s[b+1]<<8|s[b+2]:-4,V=-1;R&&(B===W||B===Z||B===J)?V=z:_&&(W===Z||W===J)?V=x:G&&Z===J?V=p:R&&_?V=(u^f)&1?z:x:V=R?z:_?x:G?p:I?b:-1,!(V<0)&&(s[m]=s[V],s[m+1]=s[V+1],s[m+2]=s[V+2],o[m]=o[V],o[m+2]=o[V+2],o[m+3]=o[V+3],c++)}return c}function $m(t,e=2,n=10,r=0,a=t.h,i=!0){let s=t.w,o=t.h,l=t.aux,c=s*4,f=0;r<0&&(r=0),a>o&&(a=o);for(let u=r;u<a;u++){let h=u>=e&&u<o-e;for(let m=0,d=u*c;m<s;m++,d+=4){let g=l[d];if(g===0)continue;let y=g+n;if(h&&m>=e&&m<s-e){let p=l[d-4];if(p!==0&&p<=y&&(p=l[d+4],p!==0&&p<=y&&(p=l[d-c],p!==0&&p<=y&&(p=l[d+c],p!==0&&p<=y&&(p=l[d-e*4],p!==0&&p<=y&&(p=l[d+e*4],p!==0&&p<=y&&(p=l[d-e*c],p!==0&&p<=y&&(p=l[d+e*c],p!==0&&p<=y&&(p=l[d-c-4],p!==0&&p<=y&&(p=l[d-c+4],p!==0&&p<=y&&(p=l[d+c-4],p!==0&&p<=y&&(p=l[d+c+4],p!==0&&p<=y))))))))))))continue}if(i&&h&&m>=e&&m<s-e){let p=l[d-4],b=1;if(p!==0&&p<=y&&(b++,p=l[d-8],p!==0&&p<=y&&b++),p=l[d+4],p!==0&&p<=y&&(b++,p=l[d+8],p!==0&&p<=y&&b++),b<=2||(p=l[d-c],b=1,p!==0&&p<=y&&(b++,p=l[d-2*c],p!==0&&p<=y&&b++),p=l[d+c],p!==0&&p<=y&&(b++,p=l[d+2*c],p!==0&&p<=y&&b++),b<=2))continue}let M=0,z=0;for(let p=-e;p<=e;p++){let b=u+p;if(!(b<0||b>=o))for(let w=-e;w<=e;w++){if(w===0&&p===0)continue;let T=m+w;if(T<0||T>=s)continue;let R=l[(b*s+T)*4];if(R===0||R>y){let _=1/(w*w+p*p);M+=w*_,z+=p*_}}}let x=Math.sqrt(M*M+z*z);if(x>1e-4){let p=Math.min(1,x/e)/x;l[d+2]=Math.round(M*p*127+128),l[d+3]=Math.round(z*p*127+128),f++}}}return f}function Hm(t,e=1,n=t.h-1){let r=t.w,a=t.h,i=t.albedo,s=t.aux,o=r*4,l=0;e<1&&(e=1),n>a-1&&(n=a-1);for(let c=e;c<n;c++)for(let f=1,u=(c*r+1)*4;f<r-1;f++,u+=4){let h=s[u];if(h===0)continue;let m=i[u],d=i[u+1],g=i[u+2],y=s[u+2],M=s[u+3],z=u-4,x=u+4,p=u-o,b=u+o,w=s[z],T=w!==0&&i[z]===m&&i[z+1]===d&&i[z+2]===g&&(w>h?w-h:h-w)<=Ca;if(T&&s[z+2]===y&&s[z+3]===M)continue;w=s[x];let R=w!==0&&i[x]===m&&i[x+1]===d&&i[x+2]===g&&(w>h?w-h:h-w)<=Ca;if(R&&s[x+2]===y&&s[x+3]===M)continue;w=s[p];let _=w!==0&&i[p]===m&&i[p+1]===d&&i[p+2]===g&&(w>h?w-h:h-w)<=Ca;if(_&&s[p+2]===y&&s[p+3]===M)continue;w=s[b];let G=w!==0&&i[b]===m&&i[b+1]===d&&i[b+2]===g&&(w>h?w-h:h-w)<=Ca;if(G&&s[b+2]===y&&s[b+3]===M||!T&&!R&&!_&&!G)continue;let I=T?s[z+2]<<8|s[z+3]:-1,B=R?s[x+2]<<8|s[x+3]:-2,W=_?s[p+2]<<8|s[p+3]:-3,Z=G?s[b+2]<<8|s[b+3]:-4,J;T&&(I===B||I===W||I===Z)?J=z:R&&(B===W||B===Z)?J=x:_&&W===Z?J=p:T&&R?J=(f^c)&1?z:x:J=T?z:R?x:_?p:b,s[u+2]=s[J+2],s[u+3]=s[J+3],l++}return l}function Wm(t){let e=t.aux,n=0;for(let r=0;r<e.length;r+=4)e[r]!==0&&n++;return n}fe();var Cs=.001,Vm={FOCUS_OFFSET_Y:-18,LOOKAHEAD_X:40,LOOKAHEAD_SPEED:110,LOOKAHEAD_EASE_PX:10,LOOKAHEAD_FLIP_TIME:.3,DEADZONE_X:24,AIR_BAND_Y:56,FALL_TRACK_SPEED:220,FALL_LOOK_Y:32,K_X:24,K_Y:5,K_FALL:10,LOOK_HOLD_TIME:.6,LOOK_PAN_Y:64,LOOK_PAN_SPEED:160,ZONE_BLEND_TIME:.4,FRAME_BOTTOM:30,FRAME_TOP:28,FRAME_SIDE:28,ARRIVE_LOOK_Y:0,ARRIVE_HOLD:.5,ARRIVE_EASE:40,LOCK_BLEND_TIME:.6,LOCK_PAN_SPEED:200,SHAKE_MAX_X:6,SHAKE_MAX_Y:4,SHAKE_SPEED:25,SHAKE_RESTART:.1,TRAUMA_DECAY:2,KICK_DECAY:14},Ym=Object.freeze(["FOCUS_OFFSET_Y","LOOKAHEAD_X","LOOKAHEAD_SPEED","LOOKAHEAD_EASE_PX","DEADZONE_X","AIR_BAND_Y","FALL_TRACK_SPEED","FALL_LOOK_Y","LOOK_PAN_Y","LOOK_PAN_SPEED","FRAME_BOTTOM","FRAME_TOP","FRAME_SIDE","ARRIVE_LOOK_Y","ARRIVE_EASE","LOCK_PAN_SPEED","SHAKE_MAX_X","SHAKE_MAX_Y"]);function lh(t={}){let e=Rn(),n=t.viewW??e.w,r=t.viewH??e.h,a={...ca(Vm,Ym,t.unit??[n,r]),...t.tuning||{}},i=t.seed??11,s=0,o=0,l=0,c=0,f=0,u=0,h=0,m=NaN,d=0,g=0,y=0,M=0,z=0,x=0,p=0,b=0,w=0,T=0,R=0,_=!1,G=0,I=0,B=n,W=r,Z=[],J=null,V=1,q=a.ZONE_BLEND_TIME,H=0,v=0,A=!1,E=0,F=0,X=0,j=0,P=0,Y=0,k=!1,L=0,O=a.LOCK_BLEND_TIME,$=0,at=0,Mt=0,St=0,Nt=!1,It=!1,At=0,tt=0,zt=0,rt=0,dt=ot=>{let ft=X+a.FRAME_SIDE-n,mt=E-a.FRAME_SIDE;return ft>mt?(ft+mt)/2:ot<ft?ft:ot>mt?mt:ot},vt=ot=>{let ft=j+a.FRAME_BOTTOM-r,mt=F-a.FRAME_TOP;return ft>mt?(ft+mt)/2:ot<ft?ft:ot>mt?mt:ot},kt=(ot,ft,mt)=>mt<=n?ft+(mt-n)/2:Ho(ot,ft,ft+mt-n),$t=(ot,ft,mt)=>mt<=r?ft+(mt-r)/2:Ho(ot,ft,ft+mt-r);function xt(ot,ft){for(let mt=0;mt<Z.length;mt++){let wt=Z[mt].rect;if(ot>=wt[0]&&ot<wt[0]+wt[2]&&ft>=wt[1]&&ft<wt[1]+wt[3])return Z[mt]}return null}function Gt(ot,ft){let mt=Math.floor(ot),wt=ot-mt;wt=wt*wt*(3-2*wt);let jt=(mt&1?-1:1)*(mt===0?1:.6+.4*cs(mt,ft)),nt=(mt&1?1:-1)*(mt===-1?1:.6+.4*cs(mt+1,ft));return jt+(nt-jt)*wt}let K=0,lt=0;function ht(){let ot=s+l,ft=o+g+y+P;if(J){if(J.type==="camera-offset"&&J.offset)ot+=J.offset[0],ft+=J.offset[1];else if(J.type==="camera-vista"){let jt=J.rect;ot=J.target?J.target[0]:jt[0]+jt[2]/2,ft=J.target?J.target[1]:jt[1]+jt[3]/2}}let mt=dt(ot-n/2),wt=vt(ft-r/2);if(J&&J.type==="camera-lock"){let jt=J.bounds||J.rect;J.lockX!==!1&&(mt=kt(mt,jt[0],jt[2])),J.lockY!==!1&&(wt=$t(wt,jt[1],jt[3]))}if(At=mt,tt=wt,L>0){let jt=L*L*(3-2*L),nt=kt(mt,$,at-$);if(mt=k?zt+(nt-zt)*jt:mt+(nt-mt)*jt,Nt){let Pt=$t(wt,Mt,St-Mt);wt=k?rt+(Pt-rt)*jt:wt+(Pt-wt)*jt}}K=kt(mt,G,B),lt=$t(wt,I,W)}let ct={x:0,y:0,prevX:0,prevY:0,shakeX:0,shakeY:0,viewW:n,viewH:r,trauma:0,shakeEnabled:!0,tuning:a,get cx(){return ct.x+n/2},get cy(){return ct.y+r/2},get baseX(){return x},get baseY(){return p},get lookX(){return l},get lookSide(){return c},get zone(){return J},get locked(){return k},get lockWeight(){return L},get arriveLook(){return P},get window(){return[s-a.DEADZONE_X/2,o-a.AIR_BAND_Y,a.DEADZONE_X,a.AIR_BAND_Y*2]},setBounds(ot,ft,mt,wt){G=ot,I=ft,B=mt,W=wt},setZones(ot){Z=(ot||[]).filter(ft=>ft&&typeof ft.type=="string"&&ft.type.startsWith("camera-")&&ft.rect),J=null},setScene(ot){ct.setBounds(0,0,ot.pxW,ot.pxH),ct.setZones(ot.zones??(ot.def&&ot.def.zones)??null),k=!1,L=0,It=!1,P=0,Y=0},setRoom(ot){ct.setScene(ot)},setLock(ot,ft,mt){let wt=Math.min(ot,ft),jt=Math.max(ot,ft),nt=!!mt&&typeof mt.y0=="number"&&typeof mt.y1=="number",Pt=nt&&mt?Math.min(mt.y0,mt.y1):0,N=nt&&mt?Math.max(mt.y0,mt.y1):0;k&&wt===$&&jt===at&&nt===Nt&&(!nt||Pt===Mt&&N===St)||($=wt,at=jt,Nt=nt,Mt=Pt,St=N,O=mt&&typeof mt.blend=="number"?Math.max(0,mt.blend):a.LOCK_BLEND_TIME,It=!(mt&&typeof mt.blend=="number"),zt=x,rt=p,L=0,k=!0,(!A||O<=0)&&(L=1))},clearLock(ot){ot&&typeof ot.blend=="number"?(O=Math.max(0,ot.blend),It=!1):k&&(O=a.LOCK_BLEND_TIME,It=!0),k=!1,(!A||O<=0)&&(L=0)},addTrauma(ot){ot>0&&((ct.trauma<=0||ot>=a.SHAKE_RESTART)&&(b=0,w++),ct.trauma=Ho(ct.trauma+ot,0,1))},kick(ot,ft){T+=ot,R+=ft},snap(ot,ft){s=ot.x+ot.w/2,o=ot.y+ot.h/2+a.FOCUS_OFFSET_Y,E=ot.x,F=ot.y,X=ot.x+ot.w,j=ot.y+ot.h,l=0,g=0,y=0,M=0,z=0,c=0,f=0,u=0,h=0,m=s,d=0,P=0,Y=0;let mt=ft||ot.camArrive;mt&&((mt.dirX>0||mt.dirX<0)&&(c=mt.dirX>0?1:-1,l=c*(a.LOOKAHEAD_X+a.DEADZONE_X/2)),(mt.dirY>0||mt.dirY<0)&&(P=(mt.dirY>0?1:-1)*a.ARRIVE_LOOK_Y,Y=a.ARRIVE_HOLD),ot.camArrive===mt&&(ot.camArrive=null)),k&&(L=1),J=xt(s,o),V=1,ht(),x=H=K,p=v=lt,T=R=0,ct.x=ct.prevX=x,ct.y=ct.prevY=p,ct.shakeX=ct.shakeY=0,A=!0},place(ot,ft){return s=ot+n/2,o=ft+r/2,l=0,g=0,y=0,M=0,z=0,c=0,f=0,u=0,h=0,m=s,d=0,P=0,Y=0,J=null,V=1,x=H=K=kt(ot,G,B),p=v=lt=$t(ft,I,W),T=R=0,ct.x=ct.prevX=x,ct.y=ct.prevY=p,ct.shakeX=ct.shakeY=0,A=!0,ct},placeCentre(ot,ft){return ct.place(ot-n/2,ft-r/2)},update(ot,ft){A||ct.snap(ft),ct.prevX=ct.x,ct.prevY=ct.y;let mt=ft.vx||0,wt=ft.vy||0,jt=ft.x+ft.w/2,nt=ft.y+ft.h/2+a.FOCUS_OFFSET_Y;E=ft.x,F=ft.y,X=ft.x+ft.w,j=ft.y+ft.h;let Pt=a.DEADZONE_X/2;jt>s+Pt?s=jt-Pt:jt<s-Pt&&(s=jt+Pt);let N=jt-m;m=jt,(N!==N||Math.abs(N)>32||ft.camHoldLook)&&(N=0);let U=N>0?1:N<0?-1:0;if(U!==0&&(U!==f&&(f=U,u=0,h=0),u+=N*U,h+=ot,f!==c&&(u>=a.DEADZONE_X||h>=a.LOOKAHEAD_FLIP_TIME-1e-6)&&(c=f,d=0),U===c)){let Bt=Vo(a.K_X,ot);d=Math.max(d,Math.min(Math.abs(mt),200));let qt=d*ot*(1-Bt)/Bt,Qt=c*(a.LOOKAHEAD_X+Pt+qt),te=Math.abs(Qt-l),se=a.LOOKAHEAD_SPEED*ot,ne=te>=a.LOOKAHEAD_EASE_PX?se:Math.max(se*.12,se*te/a.LOOKAHEAD_EASE_PX);l=Ha(l,Qt,ne)}let ut=ft.camAnchored!==void 0?ft.camAnchored:!!ft.onGround;if(_=!ut&&wt>a.FALL_TRACK_SPEED&&nt>o,ut||_?o=nt:nt<o-a.AIR_BAND_Y?o=nt+a.AIR_BAND_Y:nt>o+a.AIR_BAND_Y&&(o=nt-a.AIR_BAND_Y),g=Ha(g,_?a.FALL_LOOK_Y:0,120*ot),P!==0&&(ut&&Y>0&&(Y-=ot),Y<=0&&(P=Ha(P,0,a.ARRIVE_EASE*ot))),It){It=!1,ht();let Bt=k?zt:At,qt=k?rt:tt,Qt=Math.abs(kt(At,$,at-$)-Bt);Nt&&(Qt=Math.max(Qt,Math.abs($t(tt,Mt,St-Mt)-qt))),a.LOCK_PAN_SPEED>0&&Qt/a.LOCK_PAN_SPEED>O&&(O=Qt/a.LOCK_PAN_SPEED)}(k?L<1:L>0)&&(L=O>0?Ha(L,k?1:0,ot/O):k?1:0);let Dt=ft.camLook||0;Dt!==0&&Dt===z?M+=ot:(M=0,z=Dt),y=Ha(y,M>=a.LOOK_HOLD_TIME?Dt*a.LOOK_PAN_Y:0,a.LOOK_PAN_SPEED*ot);let Et=xt(jt,nt);if(Et!==J){ht();let Bt=V*V*(3-2*V);H+=(K-H)*Bt,v+=(lt-v)*Bt,q=Et&&Et.blend!==void 0?Et.blend:J&&J.blend!==void 0?J.blend:a.ZONE_BLEND_TIME,J=Et,V=q>0?0:1}V<1&&(V=Math.min(1,V+ot/q)),ht();let _t=V*V*(3-2*V),Ft=H+(K-H)*_t,Rt=v+(lt-v)*_t;V<1&&L<=0&&!(J&&J.type==="camera-lock")&&(Ft=kt(dt(Ft),G,B),Rt=$t(vt(Rt),I,W)),x+=(Ft-x)*Vo(a.K_X,ot),p+=(Rt-p)*Vo(_?a.K_FALL:a.K_Y,ot),Ft-x<Cs&&x-Ft<Cs&&(x=Ft),Rt-p<Cs&&p-Rt<Cs&&(p=Rt),x=kt(x,G,B),p=$t(p,I,W),ct.shake(ot)},shake(ot){let ft=0,mt=0;if(ct.trauma>0){let jt=b*a.SHAKE_SPEED,nt=w&1?-1:1;ft=a.SHAKE_MAX_X*ct.trauma*nt*Gt(jt,i+w*7),mt=a.SHAKE_MAX_Y*ct.trauma*Gt(jt-.5,i+57+w*13),ct.trauma=Math.max(0,ct.trauma-a.TRAUMA_DECAY*ot)}b+=ot;let wt=Vo(a.KICK_DECAY,ot);T-=T*wt,R-=R*wt,Math.abs(T)<.05&&(T=0),Math.abs(R)<.05&&(R=0),ct.shakeEnabled?(ft+=T,mt+=R):ft=mt=0,ct.x=x,ct.y=p,ct.shakeX=ft,ct.shakeY=mt},interp(ot,ft){return ft.x=ct.prevX+(ct.x-ct.prevX)*ot,ft.y=ct.prevY+(ct.y-ct.prevY)*ot,ft},sees(ot,ft,mt,wt,jt=16){return ot+mt>ct.x-jt&&ot<ct.x+n+jt&&ft+wt>ct.y-jt&&ft<ct.y+r+jt}};return ct}function Km(t){let e=new Map;return{name:t,register(n,r){e.set(n,r)},get(n){return e.get(n)},has(n){return e.has(n)},types(){return[...e.keys()]},unregister(n){return e.delete(n)},clear(){e.clear()},create(n,...r){let a=e.get(n);if(a===void 0)throw new Error(`${t} registry: unknown type "${n}" (registered: ${[...e.keys()].join(", ")||"none"})`);if(typeof a=="function")return a(...r);if(a&&typeof a.create=="function")return a.create(...r);throw new Error(`${t} registry: "${n}" has no factory`)}}}var HM=Km("entity");fn();Ya();var Wr=(t,e)=>t[e<=0?0:e>=t.length-1?t.length-1:e|0];function z0(t,e,n){if(n<=0)return t;if(n>=1)return e;let r=t*4096+Math.round(n*4095),a=e,i=ch.get(a);i||(i=new Map,ch.set(a,i));let s=i.get(r);if(s===void 0){let o=Jr(t),l=Jr(e);s=Yo(Wo(o[0],l[0],n),Wo(o[1],l[1],n),Wo(o[2],l[2],n)),i.set(r,s)}return s}var ch=new Map;var bi=.05,js=7,_i=.64,Us=.94,fh=.03,vi=1e-9,Bs=["FRONT","HERO","ACTOR","SURFACE","PROP","WALL"],Zm=[{name:"fore",z:.14,parallax:1.1},{name:"near",z:.06,parallax:1.25}],Kn=t=>Math.round(t*1e4)/1e4,ki=t=>typeof t=="number"?ta(t).map(Kn):[Kn(t[0]),Kn(t[1]),Kn(t[2])],Ja=(t,e,n)=>[Kn(t[0]+(e[0]-t[0])*n),Kn(t[1]+(e[1]-t[1])*n),Kn(t[2]+(e[2]-t[2])*n)],to=t=>.2126*t[0]+.7152*t[1]+.0722*t[2],Qm=t=>t<=.04045?t/12.92:Math.pow((t+.055)/1.055,2.4),Jm=t=>t<=.0031308?t*12.92:1.055*Math.pow(t,1/2.4)-.055,Eo=Object.freeze({floor:Object.freeze({near:.1,far:.42}),hue:.5,form:.5,keepShade:.5}),uh=Object.freeze({near:.14,far:.5}),tp=.18,Ai=Object.freeze({sun:Object.freeze({shadowStrength:1,shadowLength:120,farShadowAir:.35,cast:Object.freeze({enabled:!0,dist:160}),cookie:Object.freeze({kind:"cloud",contrast:.34,scale:240,coverage:.6,softness:.5,speed:6,wind:Object.freeze([1,.2]),fps:6,far:0,aspect:1.5,farAspect:3})}),shafts:Object.freeze({enabled:!0,intensity:.6,levels:3,sky:.15,streak:Object.freeze({contrast:.3})})});function hh(t={}){let e=typeof t.planes=="number"||t.planes==null?Array.from({length:t.planes??3},()=>({})):t.planes,n=e.length;if(n<1||n>js)throw new Error(`layerStack: 1 to ${js} background planes (got ${n})`);let r=n<=5?.68:n===6?.66:_i,a=n<=6?.92:Us,i=[],s=new Map,o=e.map((k,L)=>{let O=Kn(typeof k.z=="number"?k.z:typeof k.depth=="number"?_i+(Us-_i)*k.depth:n===1?.8:r+(a-r)*L/(n-1)),$=String(k.name??`bg${L+1}`);if(!(O>=_i-vi&&O<=Us+vi))throw new Error(`layerStack: plane "${$}" z ${O} is outside ${_i} \u2026 ${Us}`);let at={name:$.toLowerCase(),band:$.toUpperCase(),z:O,parallax:k.parallax??NaN,haze:k.haze??NaN,color:k.color!=null?ki(k.color):[],hex:0,slot:"bg1",detail:k.detail??NaN,floor:0};return typeof k.floor=="number"&&s.set(at,k.floor),at}).sort((k,L)=>k.z-L.z);for(let k=0;k<n;k++){let L=o[k],O=o[k-1];if(O&&L.z-O.z<bi-vi)throw new Error(`layerStack: planes "${O.name}" (z ${O.z}) and "${L.name}" (z ${L.z}) are closer than ${bi}`);if(Number.isNaN(L.parallax)&&(L.parallax=Math.min(15,Math.max(1,Math.round((.75-(L.z-.68)*(.5/.24))*16)))/16,O&&L.parallax>=O.parallax&&(L.parallax=Math.max(1/32,O.parallax-1/16))),!(L.parallax>0&&L.parallax<1))throw new Error(`layerStack: plane "${L.name}" parallax must be in (0, 1)`);L.slot=k===0?"bg1":k===1?"bg2":"bg3",Number.isNaN(L.detail)&&(L.detail=Kn(1-.6*(n>1?k/(n-1):.5)))}let l=typeof t.near=="number"||t.near==null?Zm.slice(0,Math.max(0,Math.min(2,t.near??1))):t.near,c=String(t.play??"SURFACE").toUpperCase();if(!Bs.includes(c))throw new Error(`layerStack: play must be one of ${Bs.join(", ")}`);let f={};for(let k of Bs)f[k]=Zo[k];let u=(k,L,O)=>{let $=k.toUpperCase();if($ in f||$==="SKY")throw new Error(`layerStack: layer name "${k}" is taken`);return f[$]={z:L,parallax:O},$},h=[];for(let k of l){if(!(k.z>0&&k.z<Zo.FRONT.z-bi+vi&&k.parallax>1))throw new Error(`layerStack: near plane "${k.name}" needs z < 0.25 and parallax > 1`);h.push(u(k.name,k.z,k.parallax))}for(let k of o)h.push(u(k.name,k.z,k.parallax));h.push(c),f.SKY={z:1,parallax:typeof t.sky=="object"&&t.sky.parallax||Zo.SKY.parallax},t.sky&&h.push("SKY");let m=Qo(f),d=sh(m,h,{play:c});for(let k=1;k<d.length;k++)if(d[k-1].z-d[k].z<bi-vi)throw new Error(`layerStack: layers "${d[k-1].name}" and "${d[k].name}" are closer than ${bi} in z`);let g=d.length-1;1+g>qe&&i.push(`layerStack: ${g} parallax layers, the renderer scrolls ${qe-1} on their own (MAX_CLS ${qe}): the farthest will move with the play plane`);let y=typeof t.haze=="string"?{preset:t.haze}:t.haze||{};if(y.preset!=null&&y.preset!=="day")throw new Error(`layerStack: haze preset "${y.preset}" (known: 'day')`);let M=y.preset==="day";for(let k of["color","near"]){let L=y[k];typeof L=="number"&&!Number.isInteger(L)&&i.push(`layerStack: haze.${k} is a COLOUR (0xRRGGBB or linear [r, g, b]); ${L} reads as black. Shares are haze.from / haze.to`)}let z=ki(y.color??[.52,.52,.52]),x=y.near!=null?ki(y.near):Ja([0,0,0],z,.4),p=o[0].z,b=o[n-1].z,w=(k,L)=>{let O=.46;if(n>1&&k<L){let $=Math.sqrt(Math.log(1-k)/Math.log(1-L));O=Math.min(p-.02,Math.max(0,(p-$*b)/(1-$)))}return Kn(O)},T=(k,L)=>Math.min(1,Math.max(0,(k-L)/(1-L))),R=(k,L)=>Math.min(.97,Math.max(.005,Qm(Math.min(1,Math.max(0,k)))/Math.max(L,1e-4))),_=y.floor??(M?Eo.floor:null),G=_==null?null:typeof _=="number"?{near:_,far:_}:{near:_.near??Eo.floor.near,far:_.far??Eo.floor.far},I=Math.min(.97,Math.max(.01,y.to??.7)),B=Math.min(I,Math.max(.005,y.from??I*.34));if(G){let k=to(z),L=k;for(let O=0;O<4;O++){y.to==null&&(I=Math.max(.01,R(G.far,L))),y.from==null&&(B=Math.min(I,R(n>1?G.near:G.far,k)));let $=w(B,I);k=to(Ja(x,z,T(p,$))),L=to(Ja(x,z,T(b,$)))}}let W=w(B,I),Z=k=>T(k,W),J=Kn(-Math.log(1-I)/(2*Z(b)*Z(b))),V=(k,L)=>Kn(-Math.log(1-k)/(2*Z(L)*Z(L))),q={};for(let k=0;k<n;k++){let L=o[k],O=Z(L.z),$=k<2||n===3,at=s.get(L)??NaN;(!Number.isNaN(L.haze)||L.color.length>0||!Number.isNaN(at))&&!$&&(i.push(`layerStack: plane "${L.name}" shares the bg3 haze slot with the planes behind bg2: its own haze / color is ignored`),L.haze=NaN,L.color=[],at=NaN),L.color.length||(L.color=Ja(x,z,O)),L.haze=Kn(Number.isNaN(L.haze)?Number.isNaN(at)?1-Math.exp(-2*J*O*O):R(at,to(L.color)):Math.min(.97,Math.max(0,L.haze))),L.hex=Pl(L.color),L.floor=Kn(Jm(L.haze*to(L.color))),$&&(q[L.slot]={density:V(L.haze,L.z),color:L.color})}let H={},v=typeof y.keepShade=="number"?Math.min(1,Math.max(0,y.keepShade)):M?Eo.keepShade:null;if(t.fog!==!1&&(H.fog={...M?{hue:Eo.hue,form:Eo.form}:{},...v!=null?{keepShade:v}:{},...t.fog||{},density:J,start:W,near:x,far:z,layers:q}),t.ambient){let k=ki(t.ambient.from),L=ki(t.ambient.to),O=$=>n>1?$/(n-1):1;H.ambient={bg1:Ja(k,L,O(0))},n>1&&(H.ambient.bg2=Ja(k,L,O(1))),n>2&&(H.ambient.bg3=Ja(k,L,(O(2)+1)/2))}let A=k=>{let L=String(k).toUpperCase(),O=m.Z[L];if(typeof O!="number")throw new Error(`layerStack: no layer "${k}"`);return Bs.includes(L)?[m.playMin,m.behind]:[O-fh,Math.min(1,O+fh)]},E=(k,L)=>{let O=A(k),$=A(L),at=O[1]<=$[1]?O:$,Mt=at===O?$:O,St=(at[1]+Mt[0])/2,Nt=Mt[0]-at[1]>=.01;return{zNear:Kn(Nt?at[1]:St-.005),zFar:Kn(Nt?Mt[0]:St+.005)}},F=t.light??(M?"day":!1);if(typeof F=="string"&&F!=="day")throw new Error(`layerStack: light preset "${F}" (known: 'day')`);if(F){let k=typeof F=="object"?F:{},L={};if(k.shadows!==!1){let O={...Ai.sun,...k.shadows||{}};for(let $ in O)$!=="cookie"&&$!=="cast"&&(L[$]=O[$]);L.cast={...Ai.sun.cast,...k.shadows&&k.shadows.cast||{}}}if(k.cookie!==!1&&(L.cookie={...Ai.sun.cookie,...k.cookie||{}},L.cookie.wind=[L.cookie.wind[0],L.cookie.wind[1]],L.cookie.far>0&&L.cookie.kind!=="cloud"&&(i.push(`layerStack: light.cookie.far ${L.cookie.far} with a dapple cookie would boil over the planes behind the play plane (not rigid): held at 0. kind: 'cloud' lies in each plane's own px and may`),L.cookie.far=0)),Object.keys(L).length&&(H.sun=L),k.shafts!==!1){let O={...Ai.shafts,...k.shafts||{}};O.streak={...Ai.shafts.streak,...k.shafts&&k.shafts.streak||{}};let $=n>1?E(o[0].name,o[Math.min(2,n-1)].name):E(c,o[0].name);O.zNear==null&&(O.zNear=$.zNear),O.zFar==null&&(O.zFar=$.zFar),H.shafts=O}}let X=y.limit,j=X===!1?null:typeof X=="number"?{near:X,far:X}:{near:(X&&X.near)??uh.near,far:(X&&X.far)??uh.far},P=!1,Y=k=>{if(P||!j||t.fog===!1)return"";P=!0;let L=[];for(let $=0;$<n;$++){let at=o[$],Mt=n>1?j.near+(j.far-j.near)*$/(n-1):j.far;at.floor>Mt+.005&&L.push(`${at.name} ${at.floor.toFixed(2)} (limit ${Mt.toFixed(2)}, haze ${Math.round(at.haze*100)} %)`)}if(!L.length)return"";let O=`layerStack: ${k}: the haze lifts black to ${L.join(", ")} (sRGB 0..1). Nothing on those planes shows darker, so the picture loses its dark end and reads washed out. Fit the shares to a floor (haze: { preset: 'day', color } or haze.floor: { near, far }), lower haze.from / haze.to, give a plane its own floor, or darken haze.near; haze.limit / haze.daylight: false silence this`;return i.push(O),O};if((y.daylight===!0||M&&y.daylight!==!1)&&Y("daylight haze"),!t.quiet)for(let k of i)console.warn(k);return{layers:d,depth:m,env:H,planes:o,warnings:i,tone(k,L,O=.5){let $=o.find(at=>at.name===String(k).toLowerCase());return $?z0(L,$.hex,Math.min(1,$.haze*O)):(A(k),L)},between:E,apply(k){let L=k;H.fog&&(L.fog={...L.fog||{},...H.fog}),H.ambient&&(L.ambient={...L.ambient||{},...H.ambient});let O=[],$=St=>typeof St=="object"&&St!==null?JSON.stringify(St):String(St),at=(St,Nt,It,At=[])=>{let tt=Nt&&typeof Nt=="object"?Nt:{},zt={...St,...tt};for(let rt in St){if(At.includes(rt)){zt[rt]=St[rt]&&typeof St[rt]=="object"?at(St[rt],tt[rt],`${It}.${rt}`):tt[rt]??St[rt];continue}tt[rt]!==void 0&&$(tt[rt])!==$(St[rt])&&O.push(`${It}.${rt} ${$(tt[rt])} (stack: ${$(St[rt])})`)}return zt};if(H.sun&&(L.sun=at(H.sun,L.sun,"sun",["cookie","cast"])),H.shafts&&(L.shafts=at(H.shafts,L.shafts,"shafts",["streak"])),O.length){let St=`layerStack.apply: the env's own values are kept where it sets them: ${O.join(", ")}. The stack's light preset does not replace an explicit field; drop it from the env to take the stack's, or pass it to layerStack({ light }) to say it once`;i.includes(St)||(i.push(St),t.quiet||console.warn(St))}let Mt=L.sky;if(y.daylight!==!1&&Mt&&Mt.top&&Mt.bottom&&Mt.top.length>=3&&Mt.bottom.length>=3){let St=.5*(to(Mt.top)+to(Mt.bottom))*(typeof Mt.gain=="number"?Mt.gain:1);if(St>=tp){let Nt=Y(`a daylight env (sky luma ${St.toFixed(2)})`);Nt&&!t.quiet&&console.warn(Nt)}}return k}}}fn();var sw=Object.freeze([1,.75,.5]);var lw=new Float32Array(2);fe();Oa();ko();qr();var ep=256,yw=Object.freeze(["flat","plane","round","relief"]),Mw=Object.freeze(["sphere","dome","cylinder","cylinderX","cone"]),ww=Object.freeze(["courses","boards","panels","tiles","scales","weave","clumps","streaks","cells","grain","marks","none"]),gw=Object.freeze(["move","turn","warp","flow","cycle","flicker"]),bw=Object.freeze(["wind","wave","ripple","noise","pulse","disturb"]),_w=Object.freeze(["mass","opening","accent","light"]),vw=Object.freeze(["wobble","chip","scallop","step"]),dh=7,np=1.5,mh=.025,ph=.04,xh=12,yh=.7;var ur=t=>typeof t=="number"&&Number.isFinite(t),eo=t=>Array.isArray(t)&&t.length===2&&ur(t[0])&&ur(t[1]),Ua=t=>Number.isInteger(t)&&t>=0&&t<=16777215,Fo=t=>ur(t)&&t>=0&&t<=1;function Lr(t){if(!t||typeof t!="object")return null;if(Array.isArray(t.box)&&t.box.length===4&&t.box.every(ur))return t.box.slice();if(Array.isArray(t.outline)&&t.outline.length>=3&&t.outline.every(eo)){let e=1/0,n=1/0,r=-1/0,a=-1/0;for(let i of t.outline)i[0]<e&&(e=i[0]),i[1]<n&&(n=i[1]),i[0]>r&&(r=i[0]),i[1]>a&&(a=i[1]);return[e,n,r-e,a-n]}return null}function L0(t){let e=(t.planes||[]).filter(o=>o&&typeof o.name=="string"&&ur(o.depth)),n=e.find(o=>o.name==="sky")||null,r=e.filter(o=>o!==n),a=r.find(o=>o.depth===0)||null,i=r.filter(o=>o.depth>0).sort((o,l)=>o.depth-l.depth).slice(0,js),s=r.filter(o=>o.depth<0).sort((o,l)=>l.depth-o.depth).slice(0,2);return{sky:n,play:a,back:i,front:s}}function rp(t){let{sky:e,back:n,front:r}=L0(t),a=n.length?n:[{name:"bg1",depth:.5}],i=a.length,s=a.map((f,u)=>{let h={name:f.name,depth:i===1?.55:.12+.88*u/(i-1)};return ur(f.parallax)&&f.parallax>0&&f.parallax<1&&(h.parallax=f.parallax),h}),o=r.map((f,u)=>({name:f.name,z:u===0?.14:.06,parallax:ur(f.parallax)&&f.parallax>1?f.parallax:u===0?1.1:1.25})),l=t.light&&t.light.haze||{},c={};return Ua(l.color)&&(c.color=l.color),Fo(l.to)&&(c.to=Math.min(.97,Math.max(.01,l.to))),Fo(l.from)&&(c.from=Math.min(c.to??.7,Math.max(.005,l.from))),{planes:s,near:o,sky:!!e,haze:c,quiet:!0,...t.tones==="seen"?{fog:!1}:{}}}var Xs=t=>{let e=t/255;return e<=.04045?e/12.92:Math.pow((e+.055)/1.055,2.4)},zo=t=>[Xs(t>>16&255),Xs(t>>8&255),Xs(t&255)];function Lo(t,e){let n=t.material||{},r=Array.isArray(n.ramp)?n.ramp:e[n.ramp];return r&&r.length?r[Math.max(0,Math.min(r.length-1,Number.isInteger(n.body)?n.body:r.length>>1))]:Ua(t.tone)?t.tone:8421504}function ap(t,e,n,r){if(r[0]=0,r[1]=0,!!t){if(t.kind==="plane")r[1]=-Math.sin((t.pitch||0)*Math.PI/180)*.9,r[0]=-Math.sin((t.yaw||0)*Math.PI/180)*.9;else if(t.kind==="round"){let a=t.of||"sphere",i=t.bands>1?t.bands:5,s=o=>(Math.min(i-1,Math.floor(o*i))+.5)/i*2-1;a!=="cylinderX"&&(r[0]=s(e)*.9),a==="sphere"||a==="cylinderX"?r[1]=s(n)*.9:a==="dome"&&(r[1]=-(1-Math.min(1,Math.floor(n*i)/i))*.9)}}}function F0(t,e={}){if(!t||!eo(t.size))throw new Error("blockoutScene: the plan has no size (run validatePlan)");let n=e.view??[t.size[0],t.size[1]],r=Me(n),a=eo(t.scene)?t.scene:t.size,i=Math.max(n[0],Math.round(a[0]/t.size[0]*n[0])),s=Math.max(n[1],Math.round(a[1]/t.size[1]*n[1])),o=Math.min(n[0],n[1]),l=e.seed??t.seed??1,{sky:c,play:f,back:u,front:h}=L0(t);if(!f)throw new Error("blockoutScene: the plan has no play plane (a plane with depth 0)");let m=hh(rp(t)),d={[f.name]:m.layers.find(K=>K.finish)?.name??"surface"};for(let K of u)d[K.name]=K.name.toLowerCase();u.length||(d.bg1="bg1");for(let K of h)d[K.name]=K.name.toLowerCase();c&&(d.sky="sky");let g=t.palette&&t.palette.ramps||{},y=[...m.warnings],M=(t.shapes||[]).filter(K=>K&&d[K.plane]&&K.shape),z=e.figures===!1?M.filter(K=>K.figure!==!0):M,x=new Map;if(c&&t.tones!=="seen")for(let K of z)ip(K)&&x.set(K.id,sp(K,g));let p=t.light&&t.light.key&&ur(t.light.key.azimuth)?t.light.key.azimuth*Math.PI/180:null,b=p===null?void 0:[Math.cos(p),-Math.sin(p)],w=[0,0],T={};for(let K of u)T[K.name]=m.planes.find(lt=>lt.name===K.name.toLowerCase())?.detail??1;let R=(K,lt,ht,ct)=>{let ot=ct.shape,ft=Lr(ot);if(!ft)return;let mt=Bt=>Bt*lt.w,wt=Bt=>Bt*lt.h,jt=Math.round(mt(ft[0])),nt=Math.round(wt(ft[1])),Pt=Math.round(mt(ft[0]+ft[2])),N=Math.round(wt(ft[1]+ft[3])),U=Lo(ct,g),ut=ct.material||{},Dt=ct.form||null,Et=Math.max(1,Pt-jt),_t=Math.max(1,N-nt);lt.brush({emis:ut.emis?Math.round(ut.emis):0,nx:0,ny:0,mat:ut.light||0});let Rt=Dt&&(Dt.kind==="plane"||Dt.kind==="round")?fp(lt,jt,nt,Et,_t):null;if(Array.isArray(ot.outline)?lt.poly(ot.outline.map(Bt=>[mt(Bt[0]),wt(Bt[1])]),U):ot.kind==="ellipse"?lt.ellipse((jt+Pt)/2,(nt+N)/2,Et/2,_t/2,U):lt.rect(jt,nt,Et,_t,U),Rt)for(let Bt=Math.max(0,nt);Bt<Math.min(lt.h,N);Bt++)for(let qt=Math.max(0,jt);qt<Math.min(lt.w,Pt);qt++){let Qt=(Bt*lt.w+qt)*4,te=((Bt-nt)*Et+(qt-jt))*4;lt.aux[Qt]===0||(lt.albedo[Qt]<<16|lt.albedo[Qt+1]<<8|lt.albedo[Qt+2])!==U||Rt[te+3]!==0&&(Rt[te]<<16|Rt[te+1]<<8|Rt[te+2])===U||(ap(Dt,(qt-jt+.5)/Et,(Bt-nt+.5)/_t,w),lt.setNormal(qt,Bt,w[0],w[1]))}},_=[],G=[...c?[c]:[],...u.slice().reverse(),f,...h];for(let K of G){let lt=d[K.name],ht=z.filter(ct=>ct.plane===K.name);ht.length&&(ht.sort((ct,ot)=>{let ft=Lr(ct.shape),mt=Lr(ot.shape);return(mt?mt[2]*mt[3]:0)-(ft?ft[2]*ft[3]:0)}),_.push({name:`plan:${K.name}`,paint:ct=>{let ot=ct.layers[lt];if(!ot){ct.warn(`blockout: no layer "${lt}" for plane "${K.name}"`);return}let ft=ct.defs[lt],mt=K===f||h.includes(K),wt=[0,0,ot.w,ot.h];for(let jt of ht){let nt=jt.material||{},N=(jt.role==="light"||jt.role==="opening"||nt.emis>0||jt.figure===!0)&&nt.cast!=="none"?{...nt,cast:"none"}:nt;ot.brush({z:ft.z,occ:mt?N.cast==="slab"?255:N.cast==="form"?Xr:0:0,emis:0,nx:0,ny:0});let U=x.get(jt.id);if(U){lp(ot,Lr(jt.shape),U,o,l);continue}if(e.paint)try{let ut=e.paint,Dt={short:o,seed:l+_.length*131+ht.indexOf(jt)},Et=ut.shapeOf(jt.shape,wt,Dt),_t=ut.formOf(jt.form||{kind:"flat"},wt,{...Dt,shape:Et,light:b}),Ft=ut.materialOf(N.ramp!=null?N:{...N,ramp:[Lo(jt,g)]},g,{...Dt,detail:T[K.name]});ut.paintSurface(ot,Et,_t,Ft,{z:ft.z,ztest:!1});continue}catch(ut){ct.warn(`blockout: shape "${jt.id}" fell back to a flat fill (${ut.message})`)}R(ct,ot,lt,jt)}ot.brush({z:ft.z,occ:0,emis:0,nx:0,ny:0,mat:0})}}))}let I=t.light||{},B=I.key||null,W={};if(B&&ur(B.azimuth)){let K=ht=>Math.round(ht*1e4)/1e4,lt=s0({azimuth:B.azimuth,elevation:ur(B.elevation)?B.elevation:45,behind:!!B.behind,color:zo(Ua(B.color)?B.color:16777215).map(K),intensity:ur(B.intensity)?B.intensity:1,unit:r});W.sun=lt.sun,lt.rim&&(W.rim=lt.rim)}if(I.fill&&Fo(I.fill.near)&&Fo(I.fill.far)){let K=Ua(I.haze&&I.haze.color)?zo(I.haze.color):[1,1,1],lt=Math.max(K[0],K[1],K[2],.001),ht=ct=>K.map(ot=>Math.round(Xs(ct*255)*(.5+.5*(ot/lt))*1e4)/1e4);W.ambient={near:ht(I.fill.near),far:ht(I.fill.far)}}let Z=c?z.filter(K=>K.plane==="sky"):[];if(Z.length){let K=Z.slice().sort((ct,ot)=>(Lr(ct.shape)||[0,0])[1]-(Lr(ot.shape)||[0,0])[1]),lt=x.get(K[0].id),ht=x.get(K[K.length-1].id);W.sky={top:zo(lt?lt[0]:Lo(K[0],g)),bottom:zo(ht?ht[ht.length-1]:Lo(K[K.length-1],g))}}let J={};for(let K of m.layers){let lt=Array.isArray(K.parallax)?K.parallax:[K.parallax,K.parallax];J[K.name]=[Math.round(n[0]+(i-n[0])*lt[0]),Math.round(n[1]+(s-n[1])*lt[1])]}let V=K=>(J[K]||[i,s])[0],q=K=>(J[K]||[i,s])[1],H=(K,lt,ht,ct)=>{let ot=0,ft=1/0,mt=V(d[K.plane]),wt=q(d[K.plane]);for(let jt of z){let nt=jt.material&&jt.material.emis,Pt=jt.plane===K.plane&&nt>0?Lr(jt.shape):null;if(!Pt)continue;let N=Math.max(Pt[0]*mt-lt,0,lt-(Pt[0]+Pt[2])*mt),U=Math.max(Pt[1]*wt-ht,0,ht-(Pt[1]+Pt[3])*wt),ut=Math.hypot(N,U);ut<=ct&&ut<ft&&(ft=ut,ot=Math.round(nt))}return ot},v=(I.lamps||[]).filter(K=>d[K.plane]&&ur(K.x)&&ur(K.y)).map(K=>{let lt=Math.round(K.x*V(d[K.plane])),ht=Math.round(K.y*q(d[K.plane])),ct=Math.max(2,Math.round((K.radius||.15)*o)),ot=H(K,lt,ht,ct);return{x:lt,y:ht,layer:d[K.plane],color:Ua(K.color)?K.color:16777215,radius:ct,...ot?{emis:ot}:{}}}),A=(I.mirrors||[]).filter(K=>d[K.plane]&&ur(K.line)).map(K=>({axis:K.axis==="x"?"x":"y",line:Math.round(K.line*(K.axis==="x"?V(d[K.plane]):q(d[K.plane]))),layer:d[K.plane]})),E=(K,lt="")=>{let ht=lt?V(lt):i,ct=lt?q(lt):s;return[Math.round(K[0]*ht),Math.round(K[1]*ct),Math.max(1,Math.round(K[2]*ht)),Math.max(1,Math.round(K[3]*ct))]},F=new Map(z.map(K=>[K.id,K])),X=(t.motion||[]).filter(K=>F.has(K.shape)).map(K=>{let lt=F.get(K.shape);return{shape:K.shape,layer:d[lt.plane],op:K.op,field:K.field??null,amp:Math.max(1,Math.round((K.amp??.006)*o)),period:K.period??null,box:E(Lr(lt.shape)||[0,0,1,1],d[lt.plane])}}),j=(t.regions||[]).filter(K=>K&&Array.isArray(K.box)).map(K=>({name:K.name,shape:K.shape??null,box:E(K.box)})),P=M.filter(K=>K.figure===!0&&Lr(K.shape)).map(K=>({id:K.id,layer:d[K.plane],box:E(Lr(K.shape),d[K.plane])})),Y=new Set;for(let K of t.palette&&t.palette.colors||[])Ua(K)&&Y.add(K);for(let K of Object.values(g))if(Array.isArray(K))for(let lt of K)Ua(lt)&&Y.add(lt);for(let K of x.values())for(let lt of K)Y.add(lt);let k=ep-Math.max(0,e.spare??40),L=W.ambient||{near:[.1,.1,.1],far:[.1,.1,.1]},O=W.sun?W.sun.color.map(K=>K*(W.sun.intensity??1)*1.75):null,$=new Map(m.planes.map(K=>[K.name,K])),at=new Map,Mt=[],St=[],Nt=[],It=new Set,At=[0,0,0],tt=(K,lt,ht,ct,ot,ft)=>{let mt=`${lt}|${ht}|${ct}|${ot?ot.haze:0}|${ft}`;if(It.has(mt))return;It.add(mt);let wt=O?xh:1,jt=ct?xh:1;for(let nt of lt){let Pt=zo(nt);for(let N=0;N<wt;N++)for(let U=0;U<jt;U++){let ut=wt>1?(N/(wt-1))**3:0,Dt=jt>1?(U/(jt-1))**3:0,Et=0;for(let Rt=0;Rt<3;Rt++)At[Rt]=Pt[Rt]*(ht[Rt]+(O?O[Rt]*ut:0)+(ct?ct[Rt]*Dt:0)),At[Rt]>Et&&(Et=At[Rt]);if(Et>yh)for(let Rt=0;Rt<3;Rt++)At[Rt]*=yh/Et;if(ot)for(let Rt=0;Rt<3;Rt++)At[Rt]+=(ot.color[Rt]-At[Rt])*ot.haze;let _t=Kl(At),Ft=at.get(_t);Ft===void 0?(at.set(_t,Mt.length),Mt.push(_t),St.push(ft),Nt.push(K)):St[Ft]<ft&&(St[Ft]=ft,Nt[Ft]=K)}}};for(let K of z){let lt=K.material||{},ht=K.plane,ct=d[ht],ot=Lr(K.shape);if(ht==="sky"||!ot||lt.light&&lt.light.unlit||lt.emis>0||h.some(Ft=>Ft.name===ht))continue;let ft=Array.isArray(lt.ramp)?lt.ramp:g[lt.ramp],mt=ft?Math.max(0,Math.min(ft.length-1,Number.isInteger(lt.body)?lt.body:ft.length>>1)):0,wt=ft&&ft.length?ft.slice(Math.max(0,mt-2),mt+3).filter(Ua):[Lo(K,g)];if(!wt.length)continue;let jt=ht===f.name?null:$.get(ct),nt=jt&&t.tones!=="seen"&&jt.haze>0?jt:null,Pt=(ht===f.name?1:.7)*(ot[2]*ot[3]<.01?.8:1),N=ht===f.name?L.near:L.far,[U,ut,Dt,Et]=E(ot,ct),_t=!1;for(let Ft of v){if(Ft.layer!==ct)continue;let Rt=Math.max(U-Ft.x,0,Ft.x-(U+Dt)),Bt=Math.max(ut-Ft.y,0,Ft.y-(ut+Et));Rt*Rt+Bt*Bt>=Ft.radius*Ft.radius||(_t=!0,tt(K.id,wt,N,zo(Ft.color).map(qt=>qt*np),nt,Pt))}_t||tt(K.id,wt,N,null,nt,Pt)}let zt=Mt.length,rt=new Float64Array(zt),dt=new Float64Array(zt),vt=new Float64Array(zt),kt=new Float64Array(zt).fill(1/0);for(let K=0;K<zt;K++){let lt=Jr(Mt[K]);rt[K]=lt[0],dt[K]=lt[1],vt[K]=lt[2]}let $t=K=>{let lt=Jr(K);for(let ht=0;ht<zt;ht++){let ct=(rt[ht]-lt[0])**2+(dt[ht]-lt[1])**2+(vt[ht]-lt[2])**2;ct<kt[ht]&&(kt[ht]=ct)}};for(let K of Y)$t(K);for(;;){let K=-1,lt=mh*mh;for(let ht=0;ht<zt;ht++){let ct=kt[ht]*St[ht]*St[ht];ct>lt&&(lt=ct,K=ht)}if(K<0)break;if(Y.size>=k){let ht=0,ct=-1;for(let ot=0;ot<zt;ot++)kt[ot]>ht&&(ht=kt[ot],ct=ot);Math.sqrt(ht)>ph&&y.push(`blockout: the palette is full (${Y.size} of ${k} colours): a lit tone of shape "${Nt[ct]}" is left ${Math.sqrt(ht).toFixed(3)} (Oklab) from its nearest entry, far enough to snap to another hue (${ph} at most); merge ramps in the plan or lower \`spare\``);break}Y.add(Mt[K]),$t(Mt[K])}let{start:xt,first:Gt}=op(t,n);return{stack:m,stages:_,size:[i,s],view:n,seed:l,env:W,key:B,layerOf:d,layerBox:J,lamps:v,mirrors:A,motion:X,regions:j,figures:P,colors:[...Y],start:xt,first:Gt,warnings:y}}function op(t,e){let n=e??t.size,r=eo(t.scene)?t.scene:t.size,a=Math.max(n[0],Math.round(r[0]/t.size[0]*n[0])),i=Math.max(n[1],Math.round(r[1]/t.size[1]*n[1])),s=eo(t.start)&&Fo(t.start[0])&&Fo(t.start[1]),o=s?t.start:[0,1],l=Math.max(0,Math.min(a-n[0],Math.round(o[0]*a-n[0]/2))),c=Math.max(0,Math.min(i-n[1],Math.round(o[1]*i-n[1]/2)));return{size:[a,i],start:s?[Math.round(o[0]*a),Math.round(o[1]*i)]:[l+(n[0]>>1),c+(n[1]>>1)],first:[l,c,n[0],n[1]]}}function ip(t){let e=t.shape,n=t.material||{};return t.plane==="sky"&&e&&Array.isArray(e.box)&&e.kind!=="ellipse"&&!e.edge&&!(n.emis>0)&&(!t.form||t.form.kind==="flat")&&(!n.pattern||n.pattern.kind==="none")}function sp(t,e){let n=t.material||{},r=Array.isArray(n.ramp)?n.ramp:e[n.ramp],a=Lo(t,e);if(!r||r.length<2)return[a];let i=r.length,s=Math.max(0,Math.min(i-1,Number.isInteger(n.body)?n.body:i>>1)),o=Jr(a),l=Jr(r[Math.max(0,s-1)]),c=Jr(r[Math.min(i-1,s+1)]),f=[];for(let u=0;u<dh;u++){let h=u/(dh-1)*2-1,m=h<0?l:c,d=Math.abs(h)*.6,g=Yo(o[0]+(m[0]-o[0])*d,o[1]+(m[1]-o[1])*d,o[2]+(m[2]-o[2])*d);f[f.length-1]!==g&&f.push(g)}return f}function lp(t,e,n,r,a){let i=Math.max(0,Math.round(e[0]*t.w)),s=Math.min(t.w,Math.round((e[0]+e[2])*t.w)),o=Math.max(0,Math.round(e[1]*t.h)),l=Math.min(t.h,Math.round((e[1]+e[3])*t.h)),c=n.length;if(c<2||l-o<c*3){t.rect(i,o,s-i,l-o,n[c>>1]);return}let f=(l-o)/c,u=Math.min(f*.3,r*.02),h=2*Math.PI/(r*1.3),m=a%97*.37;for(let d=i;d<s;d++){let g=o;for(let y=0;y<c;y++){let M=Math.sin(d*h+y*1.7+m)+.5*Math.sin(d*h*2.3+y*2.9+m),z=y===c-1?l:Math.max(g,Math.min(l,Math.round(o+f*(y+1)+u*M)+(d+y&1)));z>g&&t.rect(d,g,1,z-g,n[y]),g=z}}}function Mh(t,e,n={}){if(!t||!eo(t.size))throw new Error("planGrid: the plan has no size (run validatePlan)");let r=e??t.size,a=eo(t.scene)?t.scene:t.size,i=Math.max(r[0],Math.round(a[0]/t.size[0]*r[0])),s=Math.max(r[1],Math.round(a[1]/t.size[1]*r[1])),o=Math.ceil(i/8),l=Math.ceil(s/8),{play:c}=L0(t),f=Array.from({length:l},()=>new Array(o).fill("."));for(let h of t.shapes||[]){let m=h&&h.material,d=h&&Lr(h.shape);if(!d||!c||h.plane!==c.name||!m||m.cast!=="slab"||h.role==="light"||h.role==="opening"||h.figure===!0)continue;let g=h.shape,y=Math.max(0,Math.round(d[0]*i/8)),M=Math.max(0,Math.round(d[1]*s/8)),z=Math.min(o,Math.max(y+1,Math.round((d[0]+d[2])*i/8))),x=Math.min(l,Math.max(M+1,Math.round((d[1]+d[3])*s/8)));for(let p=M;p<x;p++)for(let b=y;b<z;b++){let w=(b+.5)*8/i,T=(p+.5)*8/s;(Array.isArray(g.outline)?cp(g.outline,w,T):g.kind!=="ellipse"||((w-d[0]-d[2]/2)/(d[2]/2))**2+((T-d[1]-d[3]/2)/(d[3]/2))**2<=1)&&(f[p][b]="#")}}let u=Math.max(0,Math.min(o>>2,Math.round(n.ends??0)));for(let h=0;h<l;h++)for(let m=0;m<u;m++)f[h][m]="#",f[h][o-1-m]="#";if(n.slopes){let h=(m,d)=>m<0||m>=o||d<0||d>=l?"#":f[d][m];for(let m=1;m<l-1;m++)for(let d=1;d<o-1;d++)h(d,m)!=="."||h(d,m+1)!=="#"||h(d,m-1)!=="."||(h(d+1,m)==="#"&&h(d+1,m-1)==="."&&h(d-1,m)==="."?f[m][d]="/":h(d-1,m)==="#"&&h(d-1,m-1)==="."&&h(d+1,m)==="."&&(f[m][d]="\\"))}return S0(f.map(h=>h.join("")),{"/":[Ue.SLOPE_R,1],"\\":[Ue.SLOPE_L,1]},{seed:t.seed??1})}function cp(t,e,n){let r=!1;for(let a=0,i=t.length-1;a<t.length;i=a++){let s=t[a],o=t[i];s[1]>n!=o[1]>n&&e<(o[0]-s[0])*(n-s[1])/(o[1]-s[1])+s[0]&&(r=!r)}return r}function fp(t,e,n,r,a){let i=new Uint8Array(r*a*4);for(let s=0;s<a;s++)for(let o=0;o<r;o++){let l=e+o,c=n+s;if(l<0||c<0||l>=t.w||c>=t.h)continue;let f=(c*t.w+l)*4,u=(s*r+o)*4;i[u]=t.albedo[f],i[u+1]=t.albedo[f+1],i[u+2]=t.albedo[f+2],i[u+3]=t.aux[f]}return i}fe();fe();function wh(t,e,n,r){return n=Math.max(0,Math.round(n)),r=Math.max(0,Math.round(r)),{x:Math.round(t),y:Math.round(e),w:n,h:r,m:new Uint8Array(n*r),f:null}}function br(t,e,n,r){let a=wh(t,e,n,r);return a.m.fill(1),a}function qs(t,e,n,r,a){let i=wh(t,e,n,r);for(let s=0;s<i.h;s++)for(let o=0;o<i.w;o++){let l=a(i.x+o,i.y+s);i.m[s*i.w+o]=l>0?l>=255?255:l<1?1:l|0:0}return i}function gh(t,e,n,r=0,a=0){if(t.length<(e|0)*(n|0))throw new Error(`shapeMask: mask has ${t.length} px, needs ${(e|0)*(n|0)}`);return{x:Math.round(r),y:Math.round(a),w:e|0,h:n|0,m:t,f:null}}function bh(t,e,n){let r=e-t.x,a=n-t.y;return r>=0&&a>=0&&r<t.w&&a<t.h?t.m[a*t.w+r]:0}function _h(t){if(t.f)return t.f;let e=t.w,n=t.h,r=e*n,a=t.m,i=new Uint16Array(r),s=6e4;for(let d=0;d<r;d++)i[d]=a[d]?s:0;let o=(d,g)=>d<0||g<0||d>=e||g>=n?0:i[g*e+d];for(let d=0;d<n;d++)for(let g=0;g<e;g++){let y=d*e+g;if(!i[y])continue;let M=Math.min(o(g-1,d)+3,o(g,d-1)+3,o(g-1,d-1)+4,o(g+1,d-1)+4);M<i[y]&&(i[y]=M)}let l=0,c=new Uint8Array(r);for(let d=n-1;d>=0;d--)for(let g=e-1;g>=0;g--){let y=d*e+g;if(!i[y])continue;let M=Math.min(o(g+1,d)+3,o(g,d+1)+3,o(g+1,d+1)+4,o(g-1,d+1)+4);M<i[y]&&(i[y]=M);let z=Math.min(255,Math.max(1,Math.round(i[y]/3)));c[y]=z,z>l&&(l=z)}let f=new Uint8Array(r),u=new Uint8Array(r),h=new Uint8Array(r),m=new Uint8Array(r);for(let d=0;d<n;d++)for(let g=0;g<e;g++){let y=d*e+g;a[y]&&(f[y]=Math.min(255,(d>0?f[y-e]:0)+1),h[y]=Math.min(255,(g>0?h[y-1]:0)+1))}for(let d=n-1;d>=0;d--)for(let g=e-1;g>=0;g--){let y=d*e+g;a[y]&&(u[y]=Math.min(255,(d<n-1?u[y+e]:0)+1),m[y]=Math.min(255,(g<e-1?m[y+1]:0)+1))}return t.f={dist:c,raw:i,up:f,dn:u,lf:h,rt:m,max:l},t.f}function vh(t){let e=_h(t),n=t.w,r=t.h,a=n*r,i=new Uint8Array(a);for(let h=0;h<a;h++)i[h]=t.m[h];let s=new Uint16Array(a);for(let h=0;h<a;h++)s[h]=i[h]?0:6e4;let o=(h,m)=>h<0||m<0||h>=n||m>=r?6e4:s[m*n+h];for(let h=0;h<r;h++)for(let m=0;m<n;m++){let d=h*n+m;s[d]&&(s[d]=Math.min(s[d],o(m-1,h)+3,o(m,h-1)+3,o(m-1,h-1)+4,o(m+1,h-1)+4))}let l=new Uint8Array(a);for(let h=r-1;h>=0;h--)for(let m=n-1;m>=0;m--){let d=h*n+m;s[d]&&(s[d]=Math.min(s[d],o(m+1,h)+3,o(m,h+1)+3,o(m+1,h+1)+4,o(m-1,h+1)+4),l[d]=Math.min(255,Math.max(1,Math.round(s[d]/3))))}let c=Math.ceil(n/4),f=Math.ceil(r/4),u=new Uint8Array(c*f);return{w:n,h:r,tw:c,th:f,solid:i,back:new Uint8Array(a),backTile:u,dist:e.dist,distOut:l,up:e.up,dn:e.dn,lf:e.lf,rt:e.rt,skyTile:new Float32Array(c*f).fill(1),roofTile:u,roofed:()=>0,sky:()=>1,tops:[],undersides:[],walls:[],slopes:[],ladders:[],corners:[],solidAt:(h,m)=>h<0||m<0||h>=n||m>=r?0:i[m*n+h],distAt:(h,m)=>h<0||m<0||h>=n||m>=r?0:e.dist[m*n+h]}}fe();qr();fe();fe();qr();fe();var R0=()=>({joint:0,corner:0,id:0,lx:0,ly:0,w:0,h:0,cx:0,cy:0,row:0,tall:0});function I0(t={}){let e=Me(t.unit),n=t.courses&&t.courses.length?t.courses.slice():[8,7,9,8,7,9].map(V=>e.px(V,2)),r=n.length,a=new Int32Array(r+1);for(let V=0;V<r;V++)a[V+1]=a[V]+n[V];let i=a[r],s=Math.max(4,t.joint??e.px(18)),o=Math.max(0,Math.min(s/2-1,t.jitter??e.px(5))),l=t.tall??.27,c=t.seed??0,f=t.chamfer!==!1,u=Math.max(1,t.mortar??1),h=R0(),m=0,d=0,g=0,y=1,M=0,z=1,x=0,p=0,b=0,w=0,T=0,R=0,_=0,G=0,I=(V,q)=>V*s+Math.round((de(V,q,c+1)-.5)*2*o),B=V=>de(V,17,c)*s|0,W=(V,q)=>{let H=B(q),v=V+H,A=Math.floor(v/s),E=I(A,q),F=I(A+1,q);v<E?(A--,F=E,E=I(A,q)):v>=F&&(A++,E=F,F=I(A+1,q)),m=A,d=E-H,g=F-H},Z=(V,q)=>l>0&&de(V,q,c+3)<l;function J(V,q){if(V=Math.floor(V),q=Math.floor(q),V<y||V>=M||q<z||q>=x){let j=Math.floor(q/i),P=q-j*i,Y=r-1;for(;P<a[Y];)Y--;let k=j*r+Y,L=j*i+a[Y],O,$,at=L,Mt=n[Y],St,Nt=k,It=0;if((k&1)===0)W(V,k),O=d,$=g,St=m,Z(m,k)&&(It=1,Mt+=n[(Y+1)%r]);else{W(V,k-1);let At=m,tt=d,zt=g;if(Z(At,k-1)){It=1,O=tt,$=zt,St=At,Nt=k-1;let rt=n[(Y-1+r)%r];at=L-rt,Mt+=rt}else{W(V,k),O=d,$=g,St=m;let rt=B(k-1),dt=At,vt=tt;for(;vt>O;){if(dt--,Z(dt,k-1)){O=vt;break}vt=I(dt,k-1)-rt}for(dt=At,vt=zt;vt<$;){if(dt++,Z(dt,k-1)){$=vt;break}vt=I(dt+1,k-1)-rt}}}y=O,M=$,z=at,x=at+Mt,T=O,R=at,_=$-O,G=Mt,p=de(St,Nt,c+2),b=Nt,w=It}let H=V-T,v=q-R,A=_,E=G,F=H<u||v<u||A<4?1:0,X=0;return!F&&f&&A>=6&&(H===u||H===A-1)&&(v===u||v===E-1)&&(F=1,X=1),h.joint=F,h.corner=X,h.id=p,h.lx=H,h.ly=v,h.w=A,h.h=E,h.cx=T+A/2,h.cy=R+E/2,h.row=b,h.tall=w,h}return{at:J,cell:h,period:i}}function kh(t={}){let e=Me(t.unit),n=Math.max(2,t.width??e.px(5)),r=Math.max(6,t.length??e.px(34)),a=t.jitter??.45,i=t.gap??1,s=t.seed??0,o=t.nails!==!1,l={...R0(),nail:0},c=1e9,f=1,u=0,h=0,m=(g,y)=>Math.round(y*r+(de(y,g,s+5)-.5)*r*a)+(de(g,9,s)*r|0);function d(g,y){g=Math.floor(g),y=Math.floor(y);let M=Math.floor(y/n),z=y-M*n;if(M!==c||g<f||g>=u){let b=Math.floor((g-(de(M,9,s)*r|0))/r),w=m(M,b),T=m(M,b+1);for(;g<w;)b--,T=w,w=m(M,b);for(;g>=T;)b++,w=T,T=m(M,b+1);c=M,f=w,u=T,h=de(b,M,s+7)}let x=g-f,p=u-f;return l.joint=i>0&&z<i||x===0?1:0,l.corner=0,l.nail=o&&!l.joint&&n>=4&&(x===2||x===p-3)&&z===n+i>>1?1:0,l.nail&&de(c,f,s+8)<.4&&(l.nail=0),l.id=h,l.lx=x,l.ly=z,l.w=p,l.h=n,l.cx=f+p/2,l.cy=M*n+n/2,l.row=M,l.tall=0,l}return{at:d,cell:l}}function Ah(t={}){let e=Me(t.unit),n=Math.max(3,t.w??e.px(24)),r=Math.max(3,t.h??e.px(16)),a=t.offset??0,i=t.jitter??0,s=t.seam??1,o=t.bevel??0,l=t.rivet??0,c=t.seed??0,f={...R0(),edge:0,rivet:0},u=(m,d)=>m*n+Math.round((d&1)*a*n)+(i>0?Math.round((de(m,d,c+1)-.5)*i*n):0);function h(m,d){m=Math.floor(m),d=Math.floor(d);let g=Math.floor(d/r),y=d-g*r,M=Math.floor((m-Math.round((g&1)*a*n))/n),z=u(M,g),x=u(M+1,g);for(;m<z;)M--,x=z,z=u(M,g);for(;m>=x;)M++,z=x,x=u(M+1,g);let p=m-z,b=x-z;if(f.joint=p<s||y<s?1:0,f.corner=0,f.edge=0,!f.joint&&o>0&&(p<s+o||y<s+o?f.edge=1:(p>=b-o||y>=r-o)&&(f.edge=-1)),f.rivet=0,!f.joint&&l>0&&b>2*l+4&&r>2*l+2){let w=p===s+l||p===s+l+1||p===b-l-1||p===b-l-2,T=y===s+l||y===r-l-1;w&&T&&(f.rivet=1)}return f.id=de(M,g,c+2),f.lx=p,f.ly=y,f.w=b,f.h=r,f.cx=z+b/2,f.cy=g*r+r/2,f.row=g,f.tall=0,f}return{at:h,cell:f}}function Th(t,e,n,r={}){let a=r.freq??.022/Ve(),i=Math.max(.1,r.aspect??2.5),s=Math.sqrt(i),o=nn(t*a/s,e*a*s,n+61);return o>1-(r.up??.3)?1:o<(r.down??.1)?-1:0}var Ke={dz:0,nx:0,ny:0,emis:-1},hr=3,no=(t,e,n,r)=>n/t.du<hr||r/t.dv<hr||(e.detail??1)<.34,Ti=(t,e,n)=>t.du>e||t.dv>n,Fr=(t,e,n,r)=>n>1&&t+(e-Math.floor(e))+n>=r+1;function Si(t,e,n,r,a,i,s){let o=1;for(;n*o<2*hr*r&&o<1024;)o*=2;let l=n*o,c=(Math.floor(t/l)+.5)*l;return s?ba(e,c,a,i,.4,l):ba(c,e,a,i,2.5,l)}var Xn=Object.freeze({courses:Object.freeze([18,8]),boards:Object.freeze([34,5]),panels:Object.freeze([24,16]),tiles:Object.freeze([12,12]),scales:Object.freeze([10,8]),weave:Object.freeze([6,6]),clumps:Object.freeze([11,8]),streaks:Object.freeze([70,5]),cells:Object.freeze([17,28]),grain:Object.freeze([38,10])});function ga(t,e,n){if(typeof t=="number"){let r=Math.max(2,t),a=r/Math.min(e,n);return[Math.max(2,Math.round(e*a)),Math.max(2,Math.round(n*a))]}return t&&t.length>=2?[Math.max(2,t[0]),Math.max(2,t[1])]:[e,n]}var Ei={up:.3,down:.1,freq:.022,aspect:2.5},zi={cell:8,aspect:1.4,gap:.14,lightY:-1},Gs={fx:.014,fy:.2,amount:.3},$s={size:[17,28],shear:.35},Hs={big:1,bigFreq:.016,mid:1,cell:7,small:.035,course:10,run:38,align:"rows",grain:1},up={big:1,bigFreq:.016,mid:0,small:0,course:10,run:38,align:"rows",grain:1};function Ro(t,e={}){let n=Me(e.unit),r=e.seed??0,a=e.step??-1,i=e.relief??2,s=Math.max(1,e.joint??1),o=e.along==="v";switch(t){case"none":return hp;case"courses":{let[l,c]=ga(e.cell,n.px(Xn.courses[0]),n.px(Xn.courses[1])),f=Math.round(c),u={courses:f>=6?[f,f-1,f+1]:[f],joint:l,jitter:(e.jitter??.28)*l,tall:f>=4?e.tall??.2:0,mortar:s,seed:r},h=I0(u),m=[],d=g=>m[g]||(m[g]=I0({...u,joint:l*g,jitter:u.jitter*g,tall:0}));return(g,y)=>{let M=l/g.du,z=c/g.dv,x=z>hr?z:hr;if(M<x&&z>=hr&&(y.detail??1)>=.34){let w=2;for(;w<8&&M*w<x;)w*=2;let T=d(M*w<x?1024:w).at(Math.floor(g.u),Math.floor(g.v));return M*w<x?T.ly<s||Fr(T.ly,g.v,g.dv,T.h)?(Ke.dz=i,a):Si(g.u,T.cy,l,g.du,r,y):T.joint||Fr(T.lx,g.u,g.du,T.w)||Fr(T.ly,g.v,g.dv,T.h)?(Ke.dz=i,a):ba(T.cx,T.cy,r,y,2.5,l*w)}let p=h.at(Math.floor(g.u),Math.floor(g.v)),b=ba(p.cx,p.cy,r,y,2.5,l);return no(g,y,l,c)?Ti(g,l,c)?0:b:p.joint||Fr(p.lx,g.u,g.du,p.w)||Fr(p.ly,g.v,g.dv,p.h)?(Ke.dz=i,a):b}}case"boards":{let[l,c]=ga(e.cell,n.px(Xn.boards[0]),n.px(Xn.boards[1])),f=kh({width:Math.round(c),length:l,jitter:e.jitter??.45,gap:s,nails:!!e.nails,seed:r});return(u,h)=>{let m=o?u.v:u.u,d=o?u.u:u.v,g=o?u.dv:u.du,y=o?u.du:u.dv,M=f.at(Math.floor(m),Math.floor(d)),z=ba(o?M.cy:M.cx,o?M.cx:M.cy,r,h,o?.4:2.5,l);return l/g<hr&&c/y>=hr&&(h.detail??1)>=.34?s>0&&M.ly<s||Fr(M.ly,d,y,M.h)?(Ke.dz=i,a):Si(m,M.cy,l,g,r,h,o):l/g<hr||c/y<hr||(h.detail??1)<.34?g>l||y>c?0:z:M.joint||Fr(M.lx,m,g,M.w)||Fr(M.ly,d,y,M.h)?(Ke.dz=i,a):M.nail?-1:z}}case"tiles":case"panels":{let[l,c]=ga(e.cell,n.px(Xn[t][0]),n.px(Xn[t][1])),f=e.stagger??(t==="tiles"?.5:0),u=Ah({w:Math.round(l),h:Math.round(c),offset:f,jitter:e.jitter??0,seam:s,bevel:e.bevel??0,seed:r});return(h,m)=>{let d=u.at(Math.floor(h.u),Math.floor(h.v)),g=ba(d.cx,d.cy,r,m,1.6,l);if((m.detail??1)>=.34){let y=l/h.du<hr,M=c/h.dv<hr;if(y&&!M)return d.ly<s||Fr(d.ly,h.v,h.dv,d.h)?(Ke.dz=i,a):Si(h.u,d.cy,l,h.du,r,m);if(M&&!y&&f===0&&!(e.jitter>0))return d.lx<s||Fr(d.lx,h.u,h.du,d.w)?(Ke.dz=i,a):Si(h.v,d.cx,c,h.dv,r,m,!0)}return no(h,m,l,c)?Ti(h,l,c)?0:g:d.joint||Fr(d.lx,h.u,h.du,d.w)||Fr(d.ly,h.v,h.dv,d.h)?(Ke.dz=i,a):g+d.edge}}case"scales":{let[l,c]=ga(e.cell,n.px(Xn.scales[0]),n.px(Xn.scales[1]));return(f,u)=>{let h=Math.floor(f.v/c),m=h&1?l/2:0,d=Math.floor((f.u-m)/l),g=ba((d+.5)*l+m,(h+.5)*c,r,u,1.6,l);if(l/f.du<hr&&c/f.dv>=hr&&(u.detail??1)>=.34)return f.v-h*c>=c-f.dv?(Ke.dz=i,a):Si(f.u,(h+.5)*c,l,f.du,r,u);if(no(f,u,l,c))return Ti(f,l,c)?0:g;let y=(f.u-m-d*l-l/2)/(l/2),M=(f.v-h*c)/c;if(y*y+M*M>1)return Ke.dz=i,a;let z=M+f.dv/c,x=Math.abs(y)+f.du/(l/2);if(y*y+z*z>1||x*x+M*M>1)return Ke.dz=-1,g;Ke.nx=y>.5?.3:y<-.5?-.3:0,Ke.ny=M<.3?-.25:0;let p=de(d,h,r+571),b=u.vary??.3;return g+(p<b*.5?-1:p>1-b*.4?1:0)}}case"weave":{let[l,c]=ga(e.cell,n.px(Xn.weave[0]),n.px(Xn.weave[1]));return(f,u)=>{let h=Math.floor(f.u/l),m=Math.floor(f.v/c),d=ba((h+.5)*l,(m+.5)*c,r,u,1,l*3);if(no(f,u,l,c))return Ti(f,l,c)?0:d;let g=f.u-h*l,y=f.v-m*c;return(h+m&1)===0?y<f.dv*s||y>=c-f.dv*.999?a:(Ke.ny=y<c/2?-.3:.3,Ke.dz=-1,d):g<f.du*s||g>=l-f.du*.999?(Ke.dz=i,a):(Ke.nx=g<l/2?-.3:.3,Ke.dz=1,d-(g<f.du*(s+1)||g>=l-f.du*2?1:0))}}case"clumps":{let[l,c]=ga(e.cell,n.px(Xn.clumps[0]),n.px(Xn.clumps[1])),f=e.gap??.14,u=e.lightV??-1;return(h,m)=>{if(no(h,m,l,c))return ba(h.u,h.v,r,m,1.4,l*2);zi.cell=c,zi.aspect=l/c,zi.gap=f,zi.lightY=u;let d=Ws(h.u,h.v,r+573,zi);return d<0&&(Ke.dz=Math.min(i,1)),d}}case"streaks":{let[l,c]=ga(e.cell,n.px(Xn.streaks[0]),n.px(Xn.streaks[1])),f=e.amount??.3;return(u,h)=>{let m=o?u.v:u.u,d=o?u.u:u.v,g=o?u.du:u.dv;return c/g<2||(h.detail??1)<.34?0:(Gs.fx=1/l,Gs.fy=1/c,Gs.amount=f,Eh(m,d,r+575,Gs)?a:0)}}case"cells":{let[l,c]=ga(e.cell,n.px(Xn.cells[0]),n.px(Xn.cells[1])),f=e.cracks??.35,u=e.shear??.35;return(h,m)=>{$s.size[0]=l,$s.size[1]=c,$s.shear=u,Li(h.u,h.v,r+577,$s);let d=m.vary??.3,g=(ar.id>>>4)%100/100,y=g<d*.6?-1:g>1-d*.5?1:0;return no(h,m,l,c)?Ti(h,l,c)?0:y:ar.edge*Math.min(l,c)<Math.max(h.du,h.dv)*.9&&((ar.id^ar.nid)>>>3)%100<f*100?(Ke.dz=i,a):y}}case"grain":{let l=n.k,c=e.small??.035,f=e.align??"rows",[u,h]=ga(e.cell,n.px(Xn.grain[0]),n.px(Xn.grain[1])),m=Math.max(3,Math.round(h*.7));return(d,g)=>{let y=no(d,g,m*2,m)?up:Hs;return y.bigFreq=.016/l,y.course=h,y.run=u,y.align=f,y.big=(g.vary??.3)>0?1:0,y===Hs&&(Hs.cell=m,Hs.small=d.du>1.5||d.dv>1.5?0:c),zh(Math.floor(d.u),Math.floor(d.v),r+579,y)}}case"marks":{let l=e.amount??.05;return(c,f)=>{if((f.detail??1)<.67)return 0;let u=Math.max(c.du,c.dv),h=u>1.5;if(h&&!(c.x===c.x&&c.y===c.y))return 0;let m=Math.floor(h?c.x:c.u),d=Math.floor(h?c.y:c.v);return de(m>>1,d,r+581)<(h?l/u:l)*(.4+1.6*nn(m*.045,d*.045,r+582))?a:0}}default:throw new Error(`patternOf: unknown kind '${t}' (courses, boards, panels, tiles, scales, weave, clumps, streaks, cells, grain, marks, none)`)}}var hp=()=>0;function ba(t,e,n,r,a,i){let s=r.vary??.3;return s<=0?0:(Ei.up=s,Ei.down=s/3,Ei.aspect=a,Ei.freq=.4/Math.max(4,i),Th(t,e,n+583,Ei))}function Sh(t,e){let n=e.wear;if(!n)return 0;let r=Me(e.unit),a=typeof n=="number"?dp:n,i=typeof n=="number"?n:n.amount??.5;if(i<=0||(e.detail??1)<.67)return 0;let s=Math.max(3,a.run??r.px(5,3)),o=Math.max(s*2,a.cluster??r.px(26)),l=(e.seed??0)+587;if(o/Math.max(t.du,t.dv)<s)return 0;let c=nn(t.u/o,t.v/o,l);if(c<.56)return 0;let f=t.x,u=t.y;t.uy!==0&&(f=Math.floor(t.x*t.ux+t.y*t.uy),u=Math.floor(t.y*t.ux-t.x*t.uy));let h=u>>1,m=de(h>>1,3,l+1)*s,d=Math.floor(f+m),g=Math.floor(d/s),y=d-g*s;if(((h^g)&1)!==(de(g,h>>1,l+6)<.5?0:1)||de(g,h,l+2)>=i*Math.min(1,(c-.56)*5)*Math.min(1,t.k))return 0;let M=2+Math.floor(de(g,u,l+3)*(s-2)),z=Math.floor(de(g,u,l+4)*(s-M));return y<z||y>=z+M||(u&1)===1&&de(g,h,l+5)<.45?0:a.step??-1}var dp=Object.freeze({});fn();var Vs=6,ro={mat:0,ao:0};function qn(t,e,n,r,a={}){let i=r,s=i.ramp,o=i.body??s.length>>1,l=i.pattern??null,c=i.emis??0,f=a.clip??null,u=a.part??0,h=!!i.wear,m=t.zb,d=t.occ,g=t.emis,y=t.nx,M=t.ny,z=t.ztest,x=t.matId,p=t.ao,b=a.z!==void 0&&a.z>=ha,w=a.z!==void 0?b?255:dn(a.z):t.zb,T=!!(i.light&&i.light.unlit),R=T&&a.shade?a.shade:null,_=0,G=0,I=0;if(R){let v=R.light??mp,A=Math.hypot(v[0],v[1])||1;_=v[0]/A,G=v[1]/A,I=R.steps??1}ro.mat=i.light??0,ro.ao=0,t.brush(ro),t.occ=(i.occ??0)&255,a.ztest!==void 0&&(t.ztest=a.ztest);let B=Lh,W=e.w,Z=e.m,J=t.rejected,V=a.origin?Math.round(a.origin[0]):0,q=a.origin?Math.round(a.origin[1]):0;_r.x=V,_r.y=q;let H=0;for(let v=0;v<e.h;v++){let A=e.y+v;if(!(A<0||A>=t.h))for(let E=0;E<W;E++){let F=Z[v*W+E];if(!F||u&&F!==u)continue;let X=e.x+E;if(X<0||X>=t.w||f&&!bh(f,X,A)||!n.at(X,A,B))continue;B.x=X-V,B.y=A-q,Ke.dz=0,Ke.nx=0,Ke.ny=0,Ke.emis=-1;let j=o+(l?l(B,i):0);h&&(j+=Sh(B,i));let P=B.nx,Y=B.ny;if(Ke.nx!==0||Ke.ny!==0){P+=Ke.nx*B.ux+Ke.ny*B.vx,Y+=Ke.nx*B.uy+Ke.ny*B.vy;let O=Math.hypot(P,Y);O>1&&(P/=O,Y/=O)}R&&(j+=Math.round((P*_+Y*G)*I*1.4));let k=B.dz+Ke.dz;k=k<-Vs?-Vs:k>Vs?Vs:k;let L=b?255:w+k;t.zb=L<1?1:L>254&&!b?254:L,t.emis=(Ke.emis>=0?Ke.emis:c)&255,t.nx=Math.round(P*127+128),t.ny=Math.round(Y*127+128),t.put(X,A,Wr(s,j)),H++}}return _r.x=0,_r.y=0,H-=t.rejected-J,ro.mat=x,ro.ao=p,t.brush(ro),ro.mat=0,t.zb=m,t.occ=d,t.emis=g,t.nx=y,t.ny=M,t.ztest=z,H}var mp=Object.freeze([-.5,-1]);var N0=6,ra=16,Ww=new Int32Array(ra).fill(2147483647),Vw=new Int32Array(ra),Yw=new Int32Array(ra),Kw=new Float32Array(ra),Zw=new Uint8Array(ra),Qw=new Float32Array(ra),Jw=new Int8Array(ra),tg=new Float32Array(ra*N0),eg=new Float32Array(ra*N0),ng=new Float32Array(ra*N0);var O0=new Float32Array(0),Fh=new Float32Array(0),Rh=new Int16Array(0),Ih=new Int16Array(0),pp=Object.freeze([[.02,3.5],[.065,1.2]]);function Oh(t,e,n={}){let r=Me(n.unit??t).k,a=n.seed??0,i=Math.max(1,n.round??Math.max(1,Math.round(10*r))),s=n.bulge??i*.8,o=n.bumps??(r===1?pp:[[.02/r,3.5*r],[.065/r,1.2*r]]),l=n.grain??1,c=Math.max(3,n.facets??8),f=n.tilt??[.4,.75],u=n.strength??1,h=f.length,m=n.ox??0,d=n.oy??0,g=n.mat??0,y=n.zMin===void 0?1:Math.round(n.zMin*255),M=n.zMax===void 0?255:Math.round(n.zMax*255),z=Math.max(0,n.x0??0),x=Math.max(0,n.y0??0),p=Math.min(e.w-1,n.x1??e.w-1),b=Math.min(e.h-1,n.y1??e.h-1);if(p<z||b<x)return 0;let w=Math.max(0,z-1),T=Math.max(0,x-1),R=Math.min(e.w-1,p+1)-w+1,_=Math.min(e.h-1,b+1)-T+1,G=R*_;O0.length<G&&(O0=new Float32Array(G+(G>>2)),Fh=new Float32Array(G+(G>>2)),Rh=new Int16Array(G+(G>>2)),Ih=new Int16Array(G+(G>>2)));let I=O0,B=Rh,W=Ih,Z=t.aux,J=t.w,V=t.h,q=(F,X)=>{let j=e.solid[X*e.w+F];if(!j||g&&j!==g)return!1;let P=F+m,Y=X+d;if(P<0||Y<0||P>=J||Y>=V)return!1;let k=Z[(Y*J+P)*4];return k!==0&&k>=y&&k<=M};for(let F=0;F<_;F++)for(let X=0;X<R;X++){let j=w+X,P=T+F,Y=F*R+X;if(!q(j,P)){I[Y]=0;continue}let k=e.dist[P*e.w+j]/i,L=k>=1?0:1-k,O=s*Math.sqrt(1-L*L);for(let $=0;$<o.length;$++){let at=o[$][0];O+=o[$][1]*(nn(j*at/l,P*at,a+701+$*37)-.5)*2}I[Y]=O}for(let F=0;F<(n.smooth??1);F++){let X=Fh;for(let j=0;j<_;j++)for(let P=0;P<R;P++){let Y=j*R+P;X[Y]=(I[P>0?Y-1:Y]+I[Y]+I[P<R-1?Y+1:Y])/3}for(let j=0;j<_;j++)for(let P=0;P<R;P++){let Y=j*R+P;I[Y]=(X[j>0?Y-R:Y]+X[Y]+X[j<_-1?Y+R:Y])/3}}let H=Math.PI*2,v=H/c;for(let F=0;F<_;F++)for(let X=0;X<R;X++){let j=F*R+X,P=w+X,Y=T+F;if(P<z||Y<x||P>p||Y>b||!q(P,Y)){B[j]=-1;continue}let k=X>0?I[j-1]:I[j],L=X<R-1?I[j+1]:I[j],O=F>0?I[j-R]:I[j],$=F<_-1?I[j+R]:I[j],at=(L-k)*.5,Mt=($-O)*.5,St=1/Math.sqrt(1+at*at+Mt*Mt),Nt=-at*St,It=-Mt*St,At=Math.sqrt(Nt*Nt+It*It),tt=-1;for(let rt=0;rt<h;rt++)At>=f[rt]*(rt===0?.5:.5+.5*f[rt-1]/f[rt])&&(tt=rt);if(tt<0){B[j]=0;continue}let zt=Math.round(Math.atan2(It,Nt)/v);zt=(zt%c+c)%c,B[j]=1+tt*c+zt}let A=n.ledges;if(A){let F=Math.max(4,A.every??Math.round(14*r)),X=Math.max(1,A.lip??1),j=Math.max(0,A.shade??2),P=A.gaps??.35,Y=A.wobble??2,k=h-1,L=1+k*c+(Math.round(-Math.PI/2/v)%c+c)%c,O=1+k*c+(Math.round(Math.PI/2/v)%c+c)%c;for(let $=0;$<_;$++)for(let at=0;at<R;at++){let Mt=$*R+at;if(B[Mt]<0)continue;let St=w+at,Nt=T+$,It=Nt*e.w+St;if(e.up[It]<=X+1||e.dn[It]<=j+1||e.lf[It]<=1||e.rt[It]<=1)continue;let At=Nt+(A.phase??0)+Math.round(Y*(nn(St*.045/(l*r),.5,a+801)-.5)*2),tt=Math.floor(At/F),zt=At-tt*F;zt>=X+j||nn(St*.03/(l*r),tt*1.7+.3,a+803)<P||(B[Mt]=zt<X?L:O)}}for(let F=0;F<2;F++){W.set(B.subarray(0,G));for(let X=1;X<_-1;X++)for(let j=1;j<R-1;j++){let P=X*R+j,Y=W[P];if(Y<0)continue;let k=W[P-1],L=W[P+1],O=W[P-R],$=W[P+R];if(k===Y||L===Y||O===Y||$===Y)continue;let at=-1;k>=0&&(k===L||k===O||k===$)?at=k:L>=0&&(L===O||L===$)?at=L:O>=0&&O===$?at=O:at=k>=0?k:L>=0?L:O>=0?O:$,at>=0&&(B[P]=at)}}let E=0;for(let F=0;F<_;F++)for(let X=0;X<R;X++){let j=B[F*R+X];if(j<0)continue;let P=((T+F+d)*J+w+X+m)*4;if(j===0){Z[P+2]=128,Z[P+3]=128,E++;continue}let Y=(j-1)/c|0,k=(j-1)%c,L=Math.min(1,f[Y]*u),O=k*v;Z[P+2]=Math.round(128+127*L*Math.cos(O)),Z[P+3]=Math.round(128+127*L*Math.sin(O)),E++}return E}var rg=Object.freeze([.4,.75]),ag=Object.freeze([.35,.75]);var og=Object.freeze([Object.freeze([.75,.15,-.55]),Object.freeze([.8,.4,-.1,-.6]),Object.freeze([.8,.5,.2,-.25,-.65]),Object.freeze([.82,.58,.32,.08,-.3,-.68])]),ig=Object.freeze([Object.freeze([.3,.72]),Object.freeze([.2,.47,.76]),Object.freeze([.14,.34,.57,.8]),Object.freeze([.11,.27,.45,.64,.83])]);var sg=Object.freeze([-.5,-1]);var Lh={u:0,v:0,du:1,dv:1,nx:0,ny:0,dz:0,k:1,ux:1,uy:0,vx:0,vy:1,x:0,y:0},_r={x:0,y:0},Nh=Math.PI/180,D0=8,gg=Object.freeze([-.5,-1]);function Ph(t){t.ux=1,t.uy=0,t.vx=0,t.vy=1,t.k=1,t.dz=0}function Rr(t={}){let e=t.origin?t.origin[0]:0,n=t.origin?t.origin[1]:0,r=!t.origin;return{kind:"flat",free:r,at(a,i,s){return s.u=a-e,s.v=i-n,r&&(s.u-=_r.x,s.v-=_r.y),s.du=1,s.dv=1,s.nx=0,s.ny=0,Ph(s),!0},to(a,i,s){return s[0]=e+a+(r?_r.x:0),s[1]=n+i+(r?_r.y:0),s[2]=1,!0}}}function Fi(t={}){let e=Me(t.unit),n=t.origin?t.origin[0]:0,r=t.origin?t.origin[1]:0,a=t.horizon===void 0?null:t.horizon,i=t.vanish===void 0?null:t.vanish,s=a===null&&i!==null&&typeof i!="number",o=t.pitch??0;a!==null&&o===0&&(o=r>a?60:-60);let l=P=>Math.max(-83,Math.min(83,P))*Nh,c=l(o),f=l(t.yaw??0),u=(t.roll??0)*Nh,h=Math.cos(c),m=Math.sin(c),d=Math.cos(f),g=Math.sin(f),y=Math.cos(u),M=Math.sin(u),z=(t.tilt??.6)/Math.SQRT1_2,x=-g*z,p=-d*m*z;{let P=Math.hypot(x,p);P>1&&(x/=P,p/=P)}let b=t.depth??0,w=Math.max(1,t.span??e.px(64));if(a!==null||s){let P=s?i[0]:typeof i=="number"?i:n,Y=s?i[1]:a,k=s?n-P:r-Y;if(!k)throw new Error("formPlane: the origin lies on the horizon (or the vanishing point): no size there");let L=!s&&g!==0,O=L?d:1,$=L?g:0,at=1/(s?d:h),Mt=L?1:1/(s?h:d);L&&(x=0);let St=M!==0,Nt=!L&&!St,It=x*y-p*M,At=x*M+p*y,tt=D0*4;return{kind:"plane",at(zt,rt,dt){let vt=zt+.5,kt=rt+.5;if(St){let wt=vt-n,jt=kt-r;vt=n+wt*y+jt*M,kt=r-wt*M+jt*y}let $t=s?vt-P:kt-Y,xt=$t/k;if(!(xt>.02))return!1;let Gt=k*at*(1-1/xt),K=s?(kt-Y)/xt-(r-Y):(vt-P)/xt-(n-P),lt=at/(xt*xt),ht=Mt/xt;if(s)dt.u=Gt,dt.v=K*Mt,dt.du=Math.min(tt,lt),dt.dv=Math.min(tt,ht);else if(!L)dt.v=Gt,dt.u=K*Mt,dt.dv=Math.min(tt,lt),dt.du=Math.min(tt,ht);else{dt.u=K*O-Gt*$,dt.v=K*$+Gt*O;let wt=Math.abs(O),jt=Math.abs($);dt.du=Math.min(tt,wt*ht+jt*lt),dt.dv=Math.min(tt,jt*ht+wt*lt)}if(dt.k=xt,dt.dz=b?Math.round(Math.max(-1,Math.min(1,1-xt))*b):0,Nt)return dt.nx=x,dt.ny=p,dt.ux=1,dt.uy=0,dt.vx=0,dt.vy=1,!0;let ct=1,ot=0,ft=0,mt=1;if(L){let wt=(K+(n-P))*xt*xt/(k*at),jt=xt*xt/at,nt=xt;ct=O*nt-$*wt,ot=0-$*jt,ft=$*nt+O*wt,mt=O*jt;let Pt=Math.hypot(ct,ot)||1,N=Math.hypot(ft,mt)||1;ct/=Pt,ot/=Pt,ft/=N,mt/=N}return dt.ux=ct*y-ot*M,dt.uy=ct*M+ot*y,dt.vx=ft*y-mt*M,dt.vy=ft*M+mt*y,dt.nx=It||0,dt.ny=At||0,!0},to(zt,rt,dt){let vt=L?zt*O+rt*$:s?rt:zt,kt=L?rt*O-zt*$:s?zt:rt,$t=vt/Mt,xt=1-kt/(k*at);if(!(xt>0))return!1;let Gt=1/xt,K,lt;if(s?(K=P+k*Gt,lt=Y+($t+(r-Y))*Gt):(lt=Y+k*Gt,K=P+($t+(n-P))*Gt),St){let ht=K-n,ct=lt-r;K=n+ht*y-ct*M,lt=r+ht*M+ct*y}return dt[0]=K,dt[1]=lt,dt[2]=Gt,Gt>.02}}}let T=d,R=-g*m,_=0,G=h,I=t.axes??null,B=I?I[0]:T*y-R*M,W=I?I[1]:T*M+R*y,Z=I?I[2]:_*y-G*M,J=I?I[3]:_*M+G*y,V=B*J-W*Z||1e-6,q=Math.hypot(B,W)||1e-6,H=Math.hypot(Z,J)||1e-6,v=Math.min(D0,1/q),A=Math.min(D0,1/H),E=t.normal?t.normal[0]:x*y-p*M,F=t.normal?t.normal[1]:x*M+p*y,X=-g*h,j=-m;return{kind:"plane",at(P,Y,k){let L=P+.5-n,O=Y+.5-r;return k.u=(L*J-O*Z)/V,k.v=(O*B-L*W)/V,k.du=v,k.dv=A,k.nx=E||0,k.ny=F||0,k.ux=B/q,k.uy=W/q,k.vx=Z/H,k.vy=J/H,k.k=1,k.dz=b?Math.round(Math.max(-1,Math.min(1,(k.u*X+k.v*j)/w))*b):0,!0},to(P,Y,k){return k[0]=n+P*B+Y*Z,k[1]=r+P*W+Y*J,k[2]=1,!0}}}var bg=Object.freeze([.3,.72]),_g=Object.freeze([.2,.47,.76]),vg=Object.freeze([.14,.34,.57,.8]),kg=Object.freeze([.11,.27,.45,.64,.83]),P0=[];function yp(t,e,n,r,a,i,s){let o=0,l=0;for(let h=0;h<i;h++)!n[h]||r[h]<s||(o++,(a[h*2]!==0||a[h*2+1]!==0)&&l++);if(o<256||l*10>=o)return;let c=JSON.stringify(t);if(P0.indexOf(c)>=0||P0.length>=8)return;P0.push(c);let f=.5*(e&&e.length?e[0]:.4),u=t.reduce((h,m)=>Math.max(h,m[0]*m[1]),0);typeof console<"u"&&console.warn(`[formRelief] bumps ${c} turn ${Math.round(100*l/o)} % of the face (${o} px more than round ${s} px from the outline): they are under the facet cut-off (a px turns where the height changes by ${Math.round(f*100)/100} px per px; the steepest of these has height \xD7 frequency ${Math.round(u*1e3)/1e3}), so the face stays flat and takes one tone. Raise a bump's height \xD7 frequency to about 0.2 (at 640 \xD7 360 [[0.05, 4], [0.14, 1.4]] turns over half the face), add \`ledges\`, or lower tilt[0].`)}function Io(t){let e=Me(t.unit),n=e.k,r=t.shape??null,a=t.surface??(r?vh(r):null);if(!a)throw new Error("formRelief: needs a shape or a surface");let i=r?r.x:t.x??0,s=r?r.y:t.y??0,o=a.w,l=a.h,c=Math.max(1,t.round??e.px(10)),f=t.depth??3,u=t.bumps??[[.02/n,3.5*n],[.065/n,1.2*n]],h=new wa(o,l);for(let g=0;g<o*l;g++)a.solid[g]&&(h.aux[g*4]=128);Oh(h,a,{seed:t.seed??0,round:c,bulge:t.bulge,bumps:u,facets:t.facets,tilt:t.tilt,grain:t.grain,ledges:t.ledges});let m=new Int8Array(o*l*2),d=a.dist;for(let g=0;g<o*l;g++)m[g*2]=h.aux[g*4+2]-128,m[g*2+1]=h.aux[g*4+3]-128;return t.bumps&&!t.ledges&&yp(t.bumps,t.tilt,a.solid,d,m,o*l,c),{kind:"relief",free:!0,at(g,y,M){let z=g-i,x=y-s;if(z<0||x<0||z>=o||x>=l)return!1;let p=x*o+z;return a.solid[p]?(M.u=g-_r.x,M.v=y-_r.y,M.du=1,M.dv=1,M.nx=m[p*2]/127,M.ny=m[p*2+1]/127,Ph(M),M.dz=-Math.round(Math.min(1,d[p]/c)*f),!0):!1},to(g,y,M){return M[0]=g+_r.x,M[1]=y+_r.y,M[2]=1,!0}}}var Ag=Object.freeze([.4,.75]);var Tg=Object.freeze([-.55,-.6,0,-.8,.55,-.6,-.8,-.15,.8,-.15,0,0,-.45,-.2,.2,.4]);var ar={id:0,edge:0,cx:0,cy:0,nid:0},wp=Object.freeze([17,28]),gp=Object.freeze({});function Li(t,e,n,r=gp){let a=r.size??wp,i=r.size?1:Ve(),s=Math.max(3,a[0]*i),o=Math.max(3,a[1]*i),l=r.shear??.35,c=r.jitter??.8,f=t/s,u=e/o,h=Math.floor(f),m=Math.floor(u),d=1/0,g=1/0,y=0,M=0,z=0,x=0,p=0,b=0;for(let w=m-1;w<=m+1;w++)for(let T=h-2;T<=h+2;T++){let R=T+.5+(de(T,w,n+71)-.5)*c,_=w+.5+(de(T,w,n+72)-.5)*c,G=u-_,I=f-R+l*G,B=Math.abs(I)+Math.abs(G)*.85+Math.abs(I-G)*.3;B<d?(g=d,z=y,x=M,d=B,y=T,M=w,p=R,b=_):B<g&&(g=B,z=T,x=w)}return ar.id=de(y,M,n+73)*2147483647|0,ar.nid=de(z,x,n+73)*2147483647|0,ar.edge=Math.min(1,(g-d)*2),ar.cx=p*s,ar.cy=b*o,ar}var Dg=Object.freeze([-.55,-.6,0,-.8,.55,-.6,-.8,-.15,.8,-.15,0,0,-.45,-.2,.2,.4]);fe();var Ks=t=>t.unit===void 0||t.unit===null?Ve():typeof t.unit=="number"&&t.unit>0?t.unit:Me(t.unit).k;function Uh(t,e,n,r={}){let a=r.quiet??.62,i=r.fx===void 0||r.fy===void 0?Ks(r):1,s=nn(t*(r.fx??.028/i),e*(r.fy??.045/i),n+977);return s<=a?0:Math.min(1,(s-a)/Math.max(.05,(1-a)*.5))}var Ri=Uc();function Ws(t,e,n,r={}){let a=r.cell??Math.max(3,8*Ks(r)),i=r.aspect??1.4;Bc(Ri,t/(a*i),e/a,n);let s=r.gap??.14,o=r.lightY??-1;if(Ri.f2-Ri.f1<s)return-1;let l=-Ri.dy*o,c=Ri.id;return c>1-(r.paleShare??.3)?l>-.02?1:0:c<(r.darkShare??.22)?l>.14?0:-1:l>.2?1:l<-.24?-1:0}var jg=Object.freeze([4,10,19]);function Eh(t,e,n,r={}){let a=r.fx===void 0||r.fy===void 0?Ks(r):1;return nn(t*(r.fx??.014/a),e*(r.fy??Math.min(.5,.2/a)),n+313)>1-(r.amount??.3)}var Ch=Object.freeze({}),B0={quiet:.62,unit:1},Ys={cell:7,aspect:1.4,gap:.08};function zh(t,e,n,r=Ch){let a=r.grain??1,i=t/a,s=Ks(r),o=0,l=r.big??1;if(l){let f=r.bigFreq??.016/s,u=r.align??"rows",h=r.block,m=i,d=e,g=f,y=f;if(h)m=h.cx/a,d=h.cy,g=f*.7,y=f*1.6;else if(u==="facets")Li(t,e,n+1310,r.facet??Ch),m=ar.cx/a,d=ar.cy,g=f*1.3,y=f*1.3;else if(u!=="none"){let z=u==="cols",x=Math.max(2,r.course??Math.round(10*s)),p=Math.max(4,r.run??Math.round(38*s)),b=z?e:i,T=Math.floor((z?i:e)/x),R=de(T,7,n+1309)*p,G=(Math.floor((b+R)/p)+.5)*p-R,I=(T+.5)*x;z?(m=I,d=G,g=f*1.6,y=f*.7):(m=G,d=I,g=f*.7,y=f*1.6)}let M=nn(m*g,d*y,n+1301)*.75+nn(m*g*2.7,d*y*2.7,n+1302)*.25;o+=M>.63?l:M<.33?-l:0}(r.mid??1)&&(B0.quiet=r.quiet??.7,B0.unit=s,Uh(i,e,n+1303,B0)>.5&&(Ys.cell=r.cell??Math.max(3,Math.round(7*s)),Ys.aspect=(r.aspect??2.1)*a,Ys.gap=r.gap??.08,o+=Ws(t,e,n+1304,Ys)));let c=r.small??.035;return c>0&&(de(t>>1,e>>1,n+1305)<.3?de(t>>1,e>>1,n+1307):de(t>>1,e,n+1308))<c*(.4+1.6*nn(i*.045/s,e*.045/s,n+1306))&&(o-=1),o}fe();var Wg=new Float32Array(3);fe();var Zg=new Float64Array(256);var Qg=new Uint16Array(0),Jg=new Uint16Array(0),tb=new Int32Array(0),eb=new Float32Array(0);fe();var _p=Object.freeze([0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5]),ub=(()=>{let t=[0,2,3,1],e=new Float32Array(64);for(let n=0;n<8;n++)for(let r=0;r<8;r++)e[n*8+r]=(4*_p[(n&3)*4+(r&3)]+t[(n>>2)*2+(r>>2)]+.5)/64;return e})();qr();fn();fe();qr();var kb=Object.freeze({wide:[.84,1.2],tall:[.84,1.2],lean:[-1,1],sag:[0,1],wear:[0,1],tone:[-1,1,"int"]});var Ab=Object.freeze({wide:1,tall:1,lean:0,sag:0,wear:.5,tone:0});fe();qr();var Xb=Object.freeze([.5,1]),qb=Object.freeze([.6,-.3]);fe();Yn();fe();fe();fe();ua();var M_=Uint8Array.of(0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5);fe();var E_=Object.freeze([0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5]);fe();var I_=Object.freeze({unlit:!0});fe();var W_=Object.freeze([.45,.8]);var Z_=Object.freeze({NONE:0,BACK:1,FLOOR:2,CEIL:3,LEFT:4,RIGHT:5});fe();var uv=Object.freeze([0,0]),hv=Object.freeze([.35,.75]),dv=Object.freeze([.06,.11]),mv=Object.freeze([Object.freeze([.75,.1,-.6]),Object.freeze([.8,.4,-.1,-.6]),Object.freeze([.8,.5,.15,-.4,-.7]),Object.freeze([.82,.58,.3,.05,-.4,-.7])]);fe();var Nv=Object.freeze([.4,.75]),Dv=Object.freeze([.35,.75]);var Pv=Object.freeze([Object.freeze([.75,.25,-.55]),Object.freeze([.78,.42,.14,-.55]),Object.freeze([.8,.52,.26,-.22,-.62]),Object.freeze([.82,.58,.34,.12,-.28,-.66])]);var Cv=Object.freeze([Object.freeze([.75,0,-.6]),Object.freeze([.8,.4,0,-.62]),Object.freeze([.8,.46,0,-.44,-.72]),Object.freeze([.82,.56,.28,0,-.44,-.72])]);fe();var Xv=Object.freeze({unlit:!0});fe();var Hv=Int8Array.of(1,-1,0,0,1,1,-1,-1),Wv=Int8Array.of(0,0,1,-1,1,-1,1,-1);var{EMPTY:z5,SOLID:L5,ONEWAY:F5,LADDER:R5,SLOPE_R:I5,SLOPE_L:O5,HAZARD:N5,WATER:D5,WATER_SURFACE:P5,CRUMBLE:C5,BREAKABLE:U5}=Ue;fe();var Lp=Object.freeze({BODY_W:8,BODY_H:16,END_MARGIN:4,RUN_MAX:120,RUN_ACCEL:1200,RUN_DECEL:1400,RUN_TURN:1800,RUN_REDUCE:400,AIR_MULT:.65,GRAVITY:900,HALF_GRAV_THRESHOLD:40,MAX_FALL:300,FAST_FALL_MAX:400,JUMP_SPEED:285,JUMP_CUT_MULT:.45,COYOTE_TIME:.1,INPUT_BUFFER:.1,CORNER_CORRECTION:4,LEDGE_POP:4,ONEWAY_DROP_TIME:.15,LADDER_UP:60,LADDER_DOWN:90,LADDER_SNAP:120,HARD_LANDING_PX:48,STEP_UP:1,SLIDE_ANGLE:0,SLIDE_ACCEL:700,SLIDE_MAX:240,WALL_SLIDE_MAX:0,WALL_JUMP_X:0,WALL_JUMP_Y:270,WALL_JUMP_LOCK:.14,WALL_REACH:2,WALL_COYOTE:.08,SWIM:0,SWIM_DEPTH:8,SWIM_FLOAT:.75,SWIM_RUN_MAX:60,SWIM_DRAG:.5,SWIM_ACCEL:500,SWIM_RISE:50,SWIM_SINK:70,SWIM_STROKE:120,SWIM_JUMP:240}),Z5=Object.freeze(["BODY_W","BODY_H","END_MARGIN","RUN_MAX","RUN_ACCEL","RUN_DECEL","RUN_TURN","RUN_REDUCE","GRAVITY","HALF_GRAV_THRESHOLD","MAX_FALL","FAST_FALL_MAX","JUMP_SPEED","CORNER_CORRECTION","LEDGE_POP","LADDER_UP","LADDER_DOWN","LADDER_SNAP","HARD_LANDING_PX","SLIDE_ACCEL","SLIDE_MAX","WALL_SLIDE_MAX","WALL_JUMP_X","WALL_JUMP_Y","WALL_REACH","SWIM_DEPTH","SWIM_RUN_MAX","SWIM_ACCEL","SWIM_RISE","SWIM_SINK","SWIM_STROKE","SWIM_JUMP"]);fe();fe();var M3=Math.PI/180,w3=Object.freeze({}),j0=6,Fp=256,g3=new Float32Array(Fp*j0);var b3=new Float32Array(1);fe();fn();Yn();fe();var S3=Math.PI*2;var E3=new Float32Array(2),z3=Object.freeze(["wind","wave","ripple","noise","pulse","disturb"]);var U3=Math.PI*2,B3=new Float32Array(2);var j3=nr({});fe();var J3=Object.freeze({blend:"alpha",lit:!1,gain:1,z:0,air:!1,on:null,absorb:1});fe();Yn();fn();fe();var lk=Math.PI*2;Yn();fn();fe();fe();ko();var fk=Math.PI*2,uk=Object.freeze({squash:Object.freeze({f:7,z:.35}),lean:Object.freeze({f:5,z:.9}),look:Object.freeze({f:4,z:.8}),tip:Object.freeze({f:3,z:.3}),cloth:Object.freeze({f:4.5,z:.45}),pose:Object.freeze({f:6,z:1}),snap:Object.freeze({f:14,z:1}),whip:Object.freeze({f:11,z:.55}),drift:Object.freeze({f:1.2,z:1}),aim:Object.freeze({f:6,z:.5}),heavy:Object.freeze({f:2.5,z:.7})}),hk=new Float64Array(2);var Ii=()=>new Float64Array([1,0,0,0,-1,0]);function Zs(t,e){let n=(e.sx??1)*(e.turn??1),r=e.sy??1,a=e.shear??0,i=e.rot??0,s=Math.cos(i),o=Math.sin(i),l=n,c=n*a,f=0,u=-r;return t[0]=s*l-o*f,t[1]=s*c-o*u,t[2]=e.px,t[3]=o*l+s*f,t[4]=o*c+s*u,t[5]=e.py,t}function kr(t,e,n,r){return r[0]=t[0]*e+t[1]*n+t[2],r[1]=t[3]*e+t[4]*n+t[5],r}function Qs(t,e){let n=t[0]*t[4]-t[1]*t[3];if(Math.abs(n)<1e-9)return!1;let r=1/n;return e[0]=t[4]*r,e[1]=-t[1]*r,e[3]=-t[3]*r,e[4]=t[0]*r,e[2]=-(e[0]*t[2]+e[1]*t[5]),e[5]=-(e[3]*t[2]+e[4]*t[5]),!0}function Wh(t,e,n={}){let r=t*e,a=n.maxRects??256,i=new Uint8Array(r),s=new Uint8Array(r),o=new Int32Array([t,e,-1,-1]),l=new Float64Array(32),c={rx:new Int16Array(a),ry:new Int16Array(a),rw:new Int16Array(a),rh:new Int16Array(a),key:new Uint8Array(a),n:0,nSil:0,dropped:0},f=64,u=new Int16Array(f),h=new Int16Array(f),m=new Int16Array(f),d=new Int16Array(f),g=new Int16Array(f),y=new Uint8Array(f),M=n.ox??t>>1,z=n.oy??e-2;function x(T,R,_){T<1||R<1||T>=t-1||R>=e-1||(i[R*t+T]=_,T<o[0]&&(o[0]=T),T>o[2]&&(o[2]=T),R<o[1]&&(o[1]=R),R>o[3]&&(o[3]=R))}function p(T,R,_,G,I){let B=c.n;if(B>=a){c.dropped++;return}c.rx[B]=T-M,c.ry[B]=R-z,c.rw[B]=_,c.rh[B]=G,c.key[B]=I,c.n=B+1}function b(T,R,_,G){let I=0,B=o[0],W=o[2];for(let Z=o[1];Z<=o[3]+1;Z++){let J=0;if(Z<=o[3]){let q=Z*t,H=B;for(;H<=W;){let v=T[q+H];if(v<R||v>_){H++;continue}let A=H;for(H++;H<=W;){let E=T[q+H];if(E<R||E>_)break;H++}J<f&&(d[J]=A,g[J]=H,y[J]=0,J++)}}let V=0;for(let q=0;q<I;q++){let H=!1;for(let v=0;v<J;v++)if(!y[v]&&d[v]===u[q]&&g[v]===h[q]){y[v]=1,H=!0;break}H?(u[V]=u[q],h[V]=h[q],m[V]=m[q],V++):p(u[q],m[q],h[q]-u[q],Z-m[q],G)}I=V;for(let q=0;q<J;q++)!y[q]&&I<f&&(u[I]=d[q],h[I]=g[q],m[I]=Z,I++)}}let w={w:t,h:e,ox:M,oy:z,part:i,tone:s,bb:o,list:c,reduced:!1,clear(){if(o[2]>=o[0])for(let T=o[1];T<=o[3];T++){let R=T*t;i.fill(0,R+o[0],R+o[2]+1),s.fill(0,R+o[0],R+o[2]+1)}o[0]=t,o[1]=e,o[2]=-1,o[3]=-1,c.n=0,c.nSil=0,c.dropped=0},put:x,capsule(T,R,_,G,I,B,W){let Z=I>B?I:B,J=Math.floor((T<_?T:_)-Z),V=Math.ceil((T>_?T:_)+Z),q=Math.floor((R<G?R:G)-Z),H=Math.ceil((R>G?R:G)+Z),v=_-T,A=G-R,E=v*v+A*A;for(let F=q;F<=H;F++)for(let X=J;X<=V;X++){let j=X+.5-T,P=F+.5-R,Y=E>1e-6?(j*v+P*A)/E:0;Y=Y<0?0:Y>1?1:Y;let k=j-v*Y,L=P-A*Y,O=I+(B-I)*Y;k*k+L*L<=O*O&&x(X,F,W)}},polyFill(T,R,_,G){let I=1/0,B=-1/0;for(let J=0;J<_;J++)R[J]<I&&(I=R[J]),R[J]>B&&(B=R[J]);let W=Math.ceil(I-.5),Z=Math.ceil(B-.5)-1;W<1&&(W=1),Z>e-2&&(Z=e-2);for(let J=W;J<=Z;J++){let V=J+.5,q=0;for(let H=0,v=_-1;H<_;v=H++){let A=R[v],E=R[H];A<=V!=E<=V&&q<32&&(l[q++]=T[v]+(V-A)*(T[H]-T[v])/(E-A))}for(let H=1;H<q;H++){let v=l[H],A=H-1;for(;A>=0&&l[A]>v;)l[A+1]=l[A],A--;l[A+1]=v}for(let H=0;H+1<q;H+=2){let v=Math.ceil(l[H]-.5),A=Math.ceil(l[H+1]-.5)-1;for(let E=v;E<=A;E++)x(E,J,G)}}},line(T,R,_,G,I,B=!0){let W=Math.floor(T),Z=Math.floor(R),J=Math.floor(_),V=Math.floor(G),q=Math.abs(J-W),H=-Math.abs(V-Z),v=W<J?1:-1,A=Z<V?1:-1,E=q+H;for(let F=0;F<t+e&&((!B||W>0&&Z>0&&W<t-1&&Z<e-1&&i[Z*t+W]===0)&&x(W,Z,I),!(W===J&&Z===V));F++){let X=2*E;X>=H&&(E+=H,W+=v),X<=q&&(E+=q,Z+=A)}},classify(T){if(o[2]<o[0])return;let R=T.limbMax??0,_=T.outline,G=T.mid,I=T.rim??-1;for(let B=o[1];B<=o[3];B++){let W=B*t;for(let Z=o[0];Z<=o[2];Z++){let J=W+Z,V=i[J];if(V===0)continue;if(V<=R){s[J]=T.limbTone?T.limbTone(V):_;continue}if(i[J-1]<=R||i[J+1]<=R||i[J-t]<=R||i[J+t]<=R){s[J]=_;continue}let q=I>=0&&J-2*t>=0&&i[J-2*t]<=R,H=T.tone?T.tone(Z,B,V,q):-1;H<0&&(H=q?I:G),s[J]=H}}},emit(T,R){c.n=0,c.dropped=0,b(s,1,255,T),c.nSil=c.n;for(let _=0;_<R.length;_++)R[_]!==T&&b(s,R[_],R[_],R[_]);return c.n},emitBudget(T,R,_,G,I=8){if(w.reduced){let B=w.emit(T,R);if(B<=G-I)return w.reduced=!1,B}else{let B=w.emit(T,R);if(B<=G)return B;w.reduced=!0}return w.emit(T,_)}};return w}function Vh(t,e,n,r,a,i=0,s=e.n){for(let o=i;o<s;o++)t.rect(n+e.rx[o],r+e.ry[o],e.rw[o],e.rh[o],a[e.key[o]])}Yn();fn();var Rk=Object.freeze({steady:{base:1,breath:.006,breathS:5.2,share:0,wave:"none",hz:0,amp:0,reach:1,duty:1},flame:{base:1,breath:.006,breathS:5.2,share:.3,wave:"step",hz:6,amp:.1,reach:.45,duty:1},gutter:{base:.4,breath:0,breathS:5.2,share:.6,wave:"drop",hz:5,amp:.5,reach:.7,duty:.6},pulse:{base:.4,breath:0,breathS:5.2,share:.6,wave:"sine",hz:1/2.4,amp:0,reach:1,duty:1},neon:{base:.65,breath:0,breathS:5.2,share:.35,wave:"drop",hz:12,amp:.25,reach:1,duty:.94},strobe:{base:0,breath:0,breathS:5.2,share:1,wave:"square",hz:2,amp:0,reach:1,duty:.5}});var Ik=Object.freeze({intensity:.4,radius:.6,spill:.5,spillGain:.45,gi:.5,glass:.65,warm:.5,cap:.3}),Ok=Object.freeze({bracket:{w:5,h:7,arm:5,post:0},post:{w:5,h:7,arm:0,post:22},lantern:{w:6,h:8,arm:0,post:0}});var Nk=Math.PI*2;var Yk=Math.PI*2;Yn();fn();fe();var nA=Math.PI*2,Ln=t=>new Int8Array(t),G0=[-2,-1,4,0,-2,0,4,0,2,-1,1,0,3,-1,1,2,-3,0,1,0],$0=[-1,-1,2,0,-1,0,2,0],Oi=[-1,-1,3,0,-2,0,5,0,-1,1,3,0,1,-1,1,2],rA={birds:{rest:Ln([1,-6,2,0,1,-5,2,0,3,-5,1,2,0,-4,3,0,-1,-3,4,0,-1,-3,2,1,-2,-2,3,0,0,-1,1,1]),alt:Ln([-1,-4,3,0,-2,-3,5,0,-1,-2,2,0,2,-2,1,0,3,-1,1,2,0,-1,1,1]),fly:[Ln([...G0,-1,-3,2,1,-1,-2,2,1]),Ln([...G0,-3,-1,5,1]),Ln([...G0,-1,1,2,1,-1,2,2,1])]},bats:{rest:Ln([0,0,1,1,-1,1,3,1,-1,2,3,0,-1,3,3,0,0,4,1,0,-1,5,1,0,1,5,1,0]),alt:Ln([0,0,1,1,-2,1,5,1,-1,2,3,0,-1,3,3,0,0,4,1,0,-1,5,1,0,1,5,1,0]),fly:[Ln([...$0,-3,-2,2,1,1,-2,2,1,-4,-3,2,1,2,-3,2,1]),Ln([...$0,-5,-1,4,1,1,-1,4,1]),Ln([...$0,-3,1,2,1,1,1,2,1,-4,2,2,1,2,2,2,1])]},fish:{rest:Ln([...Oi,-4,-1,1,1,-3,0,1,1,-4,1,1,1]),alt:Ln([...Oi,-3,0,2,1]),fly:[Ln([...Oi,-4,-1,1,1,-3,0,1,1]),Ln([...Oi,-4,0,2,1]),Ln([...Oi,-3,0,1,1,-4,1,1,1])]},insects:{rest:Ln([0,0,1,0]),alt:Ln([0,0,1,0,-1,-1,1,1,1,-1,1,1]),fly:[Ln([0,0,1,0,-1,-1,1,1,1,-1,1,1]),Ln([0,0,1,0,-1,0,1,1,1,0,1,1]),Ln([0,0,1,0,0,-1,1,1])]}};fe();var cA=Math.PI*2;var fA=Object.freeze({blend:"add",lit:!1,gain:1,z:0,air:!0,on:null,absorb:1}),uA=Object.freeze({blend:"alpha",lit:!1,gain:1,z:0,air:!1,on:null,absorb:1});Yn();fn();fe();qr();fn();fe();var yA=Math.PI*2;var MA=Math.PI/180,wA=new Float32Array(2),gA={n:0,m:new Uint8Array(0),d:new Uint8Array(0),use:new Uint8Array(0),on:0,src:new Int32Array(0),u:new Float32Array(0),v:new Float32Array(0),om:new Uint8Array(0),od:new Uint8Array(0)};var zA=Math.PI*2;var LA=new Float64Array(8);fe();Yn();fn();fe();fe();Yn();fn();var H0=[16777215,14211288,10132122],Kh=[11579568,7368816],No=[15263976,12632256],jA=Math.PI*2,XA=Math.PI/180,Zh=Object.freeze({smoke:{rate:10,angle:-90,spread:25,speed:[14,30],life:[.8,1.6],gravity:-12,drag:.8,wind:2.5,size:[2,5],colors:[9211020,6974058],alpha:[0,.45,.25,0]},steam:{rate:8,angle:-90,spread:30,speed:[10,24],life:[.6,1.2],gravity:-18,drag:1.2,wind:2,size:[2,4],colors:No,alpha:[0,.35,.15,0]},fire:{rate:26,angle:-90,spread:30,speed:[16,40],life:[.25,.55],gravity:-40,drag:1.5,wind:.8,size:[2.4,1],colors:H0,alpha:[1,.9,0],emissive:[1,.5],blend:"add",area:[4,2]},embers:{rate:5,angle:-90,spread:50,speed:[10,34],life:[1,2.2],gravity:-14,drag:.6,wind:1.6,wander:26,size:[1.4,1],colors:H0,alpha:[1,.9,0],emissive:[1,.3],blend:"add",dieInWater:!0},sparks:{burst:6,angle:-90,spread:120,speed:[60,160],life:[.25,.6],gravity:420,drag:1,size:[1.4,1],colors:H0,alpha:[1,.9,.2],emissive:[1,.4],blend:"add",collide:"bounce",bounce:.45,friction:.3,dieInWater:!0,report:!0},rain:{rate:120,angle:98,spread:3,speed:[280,330],life:[1.2,1.5],size:[1,1],colors:[13158600],alpha:[.5,.5],collide:"die",dieInWater:!0,report:!0,area:[700,8]},snow:{rate:14,angle:90,spread:30,speed:[18,34],life:[9,13],wind:1.2,wander:18,size:[2,2],colors:No,alpha:[0,.9,.9,.9],collide:"die",dieInWater:!0,report:!0,area:[700,8]},leaves:{rate:2,angle:100,spread:50,speed:[14,30],life:[6,10],gravity:10,drag:.6,wind:2.2,wander:44,size:[2,2],colors:Kh,alpha:[1,1,1,0],collide:"stick",blend:"solid",area:[700,8]},petals:{rate:3,angle:100,spread:60,speed:[8,20],life:[7,11],gravity:6,drag:.8,wind:2.6,wander:36,size:[2,2],colors:No,alpha:[1,1,1,0],collide:"stick",blend:"solid",area:[700,8]},dust:{burst:8,angle:-90,spread:170,speed:[20,60],life:[.25,.5],gravity:80,drag:5,wind:1,size:[2.4,1],colors:Kh,alpha:[.85,0]},motes:{rate:6,spread:360,speed:[1,6],life:[3,7],wander:14,wind:.8,size:[1,1],colors:[14737632],alpha:[0,.8,.8,0],emissive:[.6,.6],blend:"add",area:[64,64]},spores:{rate:3,angle:-90,spread:80,speed:[3,10],life:[4,8],gravity:-3,wander:22,wind:1.2,size:[2,2],colors:No,alpha:[0,.7,.7,0],emissive:[.4,.4],blend:"add",area:[48,8]},drip:{rate:.7,angle:90,spread:0,speed:[4,10],life:[1.5,2.5],gravity:520,size:[2,2],colors:[13684944],alpha:[.9,.9],collide:"die",dieInWater:!0,report:!0},splash:{burst:3,angle:-90,spread:110,speed:[24,70],life:[.18,.4],gravity:380,drag:1,size:[1.6,1],colors:No,alpha:[.8,.6,0]},spray:{rate:30,burst:4,angle:-90,spread:70,speed:[30,90],life:[.3,.7],gravity:260,drag:1.2,wind:1,size:[2,1],colors:No,alpha:[.7,.4,0]},bubbles:{rate:4,angle:-90,spread:20,speed:[10,22],life:[1,2.4],gravity:-20,drag:1.5,wander:30,size:[1.6,2.6],colors:[15263976],alpha:[0,.6,.6,0]},ash:{rate:8,angle:95,spread:40,speed:[8,20],life:[5,9],gravity:4,drag:.5,wind:2,wander:20,size:[2,2],colors:[10132122,6974058],alpha:[0,.7,.7,0],collide:"die",area:[700,8]}});for(let t of Object.keys(Zh))Object.freeze(Zh[t]);var qA=Object.freeze(["speed","gravity","wander","area"]);var Pp=128,GA=new Float32Array(Pp*j0),$A=Object.freeze({blend:"alpha",lit:!1,gain:1,z:0,air:!1,on:null,absorb:1});var Cp={smoke:{life:3.2,len:54,sizes:[2,3,5,6],lean:22,wob:3,grow:.62,colors:[11579568,9211020,6974058]},steam:{life:1.6,len:34,sizes:[2,3,4],lean:14,wob:2,grow:.5,colors:[16777215,15263976,12632256]}},HA=Object.freeze(Object.keys(Cp));var e4=Math.PI*2;fe();fe();Yn();var w4=Object.freeze({crest:{len:[3,12],drift:.25,period:[2.4,5]},tuft:{len:[2,7],drift:.12,period:[3,6]},streak:{len:[5,34],drift:.5,period:[0,0]}}),g4=new Float32Array(2);var b4=Math.PI*2;fn();fe();var Up=Object.freeze({EMPTY:0,SOLID:1,SAND:2,WATER:3,SMOKE:4,FIRE:5});var{EMPTY:W0,SOLID:E4,SAND:z4,WATER:Bp,SMOKE:Qh,FIRE:L4}=Up;var F4=1<<W0|1<<Bp|1<<Qh,R4=1<<W0|1<<Qh,I4=1<<W0;function Jh(){return{jx:0,jy:0,ex:0,ey:0,a0:0,a1:0,stretch:0}}function V0(t,e,n,r,a,i,s,o=1,l=.999){let c=r-e,f=a-n,u=Math.sqrt(c*c+f*f),h=i+s;t.stretch=h>0?u/h:0,u<1e-6&&(c=0,f=1,u=1e-6);let m=Math.abs(i-s)+1e-4,d=h*l,g=u<m?m:u>d?d:u,y=c/u,M=f/u,z=(i*i-s*s+g*g)/(2*g),x=i*i-z*z,p=x>0?Math.sqrt(x):0,b=o>=0?1:-1;return t.jx=e+y*z+M*p*b,t.jy=n+M*z-y*p*b,t.ex=e+y*g,t.ey=n+M*g,t.a0=Math.atan2(t.jy-n,t.jx-e),t.a1=Math.atan2(t.ey-t.jy,t.ex-t.jx),t}fe();var P4=new Float32Array(2);fe();var Do=Object.freeze({biped:Object.freeze([0,.5]),hop:Object.freeze([0,0]),walk:Object.freeze([0,.5,.75,.25]),trot:Object.freeze([0,.5,.5,0]),gallop:Object.freeze([0,.1,.6,.5]),bound:Object.freeze([0,0,.5,.5]),tripod:Object.freeze([0,.5,.5,0,0,.5]),ripple:Object.freeze([0,.5,1/3,5/6,2/3,1/6]),tetrapod:Object.freeze([0,.5,.5,0,0,.5,.5,0])});function Ni(){return{x:0,y:0,planted:!0,swing:0,stanceT:0}}function Y0(t,e,n){let r=t+e[n%e.length];return r-Math.floor(r)}function Di(t,e,n,r,a,i=0){if(e-=Math.floor(e),e<n){let s=e/n;t.x=r*(1-2*s),t.y=0,t.planted=!0,t.swing=0,t.stanceT=s}else{let s=(e-n)/(1-n),o=s*s*(3-2*s);t.x=r*(2*o-1),t.y=-a*(Math.sin(Math.PI*s)+i*Math.sin(Math.PI*Math.min(1,s*1.6))*(1-s)),t.planted=!1,t.swing=s,t.stanceT=0}return t}function td(t,e,n=.08){return e*Math.cos(4*Math.PI*(t-n))}fe();var q4=Math.PI*2;var K0=48,G4=new Float64Array(K0+1),$4=new Float64Array(K0+1),H4=new Float64Array(K0+1);var Zn=32;function Z0(t){let[e,n]=t.size,r=Object.keys(t.parts);if(r.length<1||r.length>Zn-1)throw new Error(`createFigure: 1\u2013${Zn-1} parts`);let a=t.root?t.root[0]:e>>1,i=t.root?t.root[1]:n-4,s=Wh(e,n,{ox:a,oy:i,maxRects:t.maxRects??Math.max(512,e*n>>3)}),o=Ii(),l=Ii(),c=Ii(),f=Ii(),u=t.light?t.light[0]:-.6,h=t.light?t.light[1]:-.8;{let N=Math.hypot(u,h)||1;u/=N,h/=N}let m=!1,d=t.march??24,g=[0,t.outline],y=new Uint8Array(Zn),M=new Uint8Array(Zn),z=new Uint8Array(Zn),x=new Uint8Array(Zn),p=new Uint8Array(Zn),b=new Uint8Array(Zn),w=new Uint8Array(Zn),T=new Uint8Array(Zn),R=new Array(Zn).fill(null),_=Object.create(null);if(r.forEach((N,U)=>{let ut=U+1,Dt=t.parts[N],Et=Dt.ramp.length;if(Et<1||Et>12)throw new Error(`createFigure: part ${N} needs 1\u201312 ramp colours`);if(_[N]=ut,y[ut]=g.length,M[ut]=Et,z[ut]=Math.min(Et-1,Dt.base??(Et<=4?1:2)),x[ut]=Dt.dim??0,p[ut]=Dt.flat?1:0,b[ut]=Dt.seam===!1?0:1,T[ut]=Dt.finish==="metal"?1:Dt.finish==="gloss"?2:0,R[ut]=Dt.pattern??null,w[ut]=ut,Dt.join!==void 0){let _t=_[Dt.join];if(_t===void 0)throw new Error(`createFigure: part ${N} joins '${Dt.join}', which is not declared before it`);w[ut]=w[_t]}for(let _t=0;_t<Et;_t++)g.push(Dt.ramp[_t])}),g.length>255)throw new Error("createFigure: more than 254 colours");let G=new Uint8Array(g.length-1);for(let N=1;N<g.length;N++)G[N-1]=N;let I=new Float64Array(2),B=new Float64Array(2),W=new Float64Array(Zn),Z=new Float64Array(Zn),J=Jh(),V={ju:0,jv:0,eu:0,ev:0},q={px:a,py:i,sx:1,sy:1,shear:0,rot:0,turn:1},H=[-1,0,1,-1,1,-1,0,1],v=[-1,-1,-1,0,0,1,1,1],A=new Int8Array(d+1),E=new Int8Array(d+1),F=()=>{for(let N=0;N<=d;N++)A[N]=Math.round(u*N),E[N]=Math.round(h*N)};F();let X=new Float64Array(5),j=new Uint8Array(Zn),P=new Uint8Array(e*n),Y=new Uint8Array(e*n),k=(N,U)=>{if(X[$]>0||X[L]===0||U<4)return;(q.turn<0?-q.turn:q.turn)<.34&&(j[N]=1)},L=0,O=1,$=2,at=3,Mt=4,St=255,Nt=64,It=20,At=new Uint8Array(e*n),tt=new Float64Array(Nt*It),zt=new Uint8Array(Nt),rt=new Float64Array(3),dt=new Float64Array(6),vt=new Float64Array(6),kt=0;function $t(N){let U=rt[0];if(U===0)return 0;let ut=q.turn,Dt=ut<0?-ut:ut,Et=q.px;q.px=X[O]+U*X[Mt],Dt<Gt&&(q.turn=ut<0?-Gt:Gt),Zs(dt,q),Qs(dt,vt),q.turn=ut,q.px=Et;let _t=0;for(let Rt=kt;Rt>=1&&_t===0;Rt--){let Bt=Rt*It;zt[Rt]===N&&tt[Bt]===vt[0]&&tt[Bt+1]===vt[1]&&tt[Bt+2]===vt[2]&&tt[Bt+3]===vt[3]&&tt[Bt+4]===vt[4]&&tt[Bt+5]===vt[5]&&(_t=Rt)}if(_t===0){if(kt>=Nt-1)return 0;_t=++kt,zt[_t]=N;let Rt=_t*It;for(let qt=0;qt<6;qt++)tt[Rt+qt]=vt[qt];tt[Rt+8]=rt[1],tt[Rt+9]=rt[2],tt[Rt+10]=Dt,tt[Rt+11]=X[at],tt[Rt+12]=X[$],tt[Rt+13]=U;let Bt=Dt<Gt?Dt/Gt:1;return tt[Rt+14]=dt[2],tt[Rt+15]=dt[5],tt[Rt+16]=dt[0]*Bt,tt[Rt+17]=dt[3]*Bt,_t}let Ft=_t*It;return rt[1]<tt[Ft+8]&&(tt[Ft+8]=rt[1]),rt[2]>tt[Ft+9]&&(tt[Ft+9]=rt[2]),X[$]>tt[Ft+12]&&(tt[Ft+12]=X[$]),_t}function xt(N,U,ut,Dt,Et,_t){let Ft=N<1?1:N,Rt=ut>e-2?e-2:ut,Bt=U<1?1:U,qt=Dt>n-2?n-2:Dt,Qt=s.part;for(let te=Bt;te<=qt;te++){let se=te*e;for(let ne=Ft;ne<=Rt;ne++)Qt[se+ne]===St&&(Qt[se+ne]=Et,At[se+ne]=_t)}}X[O]=a+.5;let Gt=.02,K=()=>{if(X[$]<=0)return 1;let N=q.turn<0?-q.turn:q.turn,U=N>Gt?N:Gt;return Math.sqrt(N*N+X[$]*X[$]*X[at]*X[at])/U};function lt(){let N=q.turn,U=N<0?-N:N;X[Mt]=-(N<0?-1:1)*X[at],q.px=X[O]+X[L]*X[Mt],U<Gt&&(q.turn=N<0?-Gt:Gt),Zs(o,q),Qs(o,l),q.turn=N}let ht={part:Object.freeze(_),colors:g,G:s,M:o,Mi:l,facing:1,turn:1,rot:0,front:0,joint:V,info:{key0:y,steps:M,flat:p,dim:x,base:z},squeezed:j,rig:null,begin(N){q.sx=N?.sx??1,q.sy=N?.sy??1,q.shear=N?.shear??0,q.rot=N?.rot??0;let U=N?.yaw;if(U!==void 0&&U===U){let ut=Math.cos(U),Dt=Math.sin(U);q.turn=Math.abs(ut)<1e-9?0:ut,X[at]=Math.abs(Dt)<1e-9?0:Dt}else{q.turn=N?.turn??1;let ut=q.turn<0?-q.turn:q.turn;X[at]=ut<1?Math.sqrt(1-ut*ut):0}ht.facing=q.turn<0?-1:1,ht.turn=q.turn,ht.rot=q.rot,ht.front=X[at],q.px=a+.5+(N?.dx??0),q.py=i+1+(N?.dy??0),X[L]=0,X[O]=q.px,X[$]=0,lt(),s.clear(),j.fill(0),kt&&(At.fill(0),kt=0)},reframe(N){if(N.sx!==void 0&&(q.sx=N.sx),N.sy!==void 0&&(q.sy=N.sy),N.shear!==void 0&&(q.shear=N.shear),N.rot!==void 0&&(q.rot=N.rot),N.yaw!==void 0&&N.yaw===N.yaw){let U=Math.cos(N.yaw),ut=Math.sin(N.yaw);q.turn=Math.abs(U)<1e-9?0:U,X[at]=Math.abs(ut)<1e-9?0:ut}else if(N.turn!==void 0){q.turn=N.turn;let U=q.turn<0?-q.turn:q.turn,ut=U<1?Math.sqrt(1-U*U):0;X[at]=X[at]<0?-ut:ut}ht.turn=q.turn,ht.rot=q.rot,ht.front=X[at],lt()},z(N){X[L]=N,lt()},solid(N){X[$]=N<0?0:N>4?4:N},light(N,U){let ut=Math.sqrt(N*N+U*U);if(!(ut>1e-6))return;let Dt=N/ut,Et=U/ut;Dt===u&&Et===h||(u=Dt,h=Et,F())},depth(N,U){let ut=q.turn<0?-q.turn:q.turn;return N*X[at]+U*ut},bounds(N,U,ut){return wt[2]<wt[0]?(ut[0]=N,ut[1]=U,ut[2]=0,ut[3]=0,ut):(ut[0]=N+wt[0]-a,ut[1]=U+wt[1]-i,ut[2]=wt[2]-wt[0]+1,ut[3]=wt[3]-wt[1]+1,ut)},capsule(N,U,ut,Dt,Et,_t,Ft){if(kr(o,N,U,I),kr(o,ut,Dt,B),R[Ft]===null||X[L]===0&&kt===0){s.capsule(I[0],I[1],B[0],B[1],Et,_t,Ft);return}let Rt=Et>_t?Et:_t;rt[0]=X[L],rt[1]=(N<ut?N:ut)-Rt,rt[2]=(N>ut?N:ut)+Rt;let Bt=$t(Ft);s.capsule(I[0],I[1],B[0],B[1],Et,_t,St),xt(Math.floor((I[0]<B[0]?I[0]:B[0])-Rt),Math.floor((I[1]<B[1]?I[1]:B[1])-Rt),Math.ceil((I[0]>B[0]?I[0]:B[0])+Rt),Math.ceil((I[1]>B[1]?I[1]:B[1])+Rt),Ft,Bt)},ellipse(N,U,ut,Dt,Et,_t=0){let Ft=K(),Rt=1/Ft;k(Et,2*ut);let Bt=-1;R[Et]!==null&&(X[L]!==0||kt>0)&&(rt[0]=X[L],rt[1]=N-ut,rt[2]=N+ut,Bt=$t(Et));let qt=Math.cos(_t),Qt=Math.sin(_t),te=1/0,se=1/0,ne=-1/0,Vt=-1/0;for(let me=0;me<4;me++){let Ce=me<2?me?-ut:ut:0,Re=me<2?0:me===2?Dt:-Dt;kr(o,N+(Ce*qt-Re*Qt)*Ft,U+Ce*Qt+Re*qt,I);let Wt=Math.max(ut,Dt);I[0]-Wt<te&&(te=I[0]-Wt),I[0]+Wt>ne&&(ne=I[0]+Wt),I[1]-Wt<se&&(se=I[1]-Wt),I[1]+Wt>Vt&&(Vt=I[1]+Wt)}let we=Math.max(1,Math.floor(te)),be=Math.min(e-2,Math.ceil(ne)),ve=Math.max(1,Math.floor(se)),Ee=Math.min(n-2,Math.ceil(Vt)),Ge=1/Math.max(.25,ut),Ae=1/Math.max(.25,Dt);for(let me=ve;me<=Ee;me++)for(let Ce=we;Ce<=be;Ce++){kr(l,Ce+.5,me+.5,I);let Re=(I[0]-N)*Rt,Wt=I[1]-U,Fe=(Re*qt+Wt*Qt)*Ge,et=(-Re*Qt+Wt*qt)*Ae;Fe*Fe+et*et<=1&&(s.put(Ce,me,Et),Bt>=0&&(At[me*e+Ce]=Bt))}},poly(N,U,ut,Dt){let Et=ut<Zn?ut:Zn,_t=K(),Ft=0;if(_t!==1){for(let Vt=0;Vt<Et;Vt++)Ft+=N[Vt];Ft/=Et}else if(X[L]!==0&&X[$]<=0){let Vt=1/0,we=-1/0;for(let be=0;be<Et;be++)N[be]<Vt&&(Vt=N[be]),N[be]>we&&(we=N[be]);k(Dt,we-Vt)}for(let Vt=0;Vt<Et;Vt++)kr(o,Ft+(N[Vt]-Ft)*_t,U[Vt],I),W[Vt]=I[0],Z[Vt]=I[1];if(R[Dt]===null||X[L]===0&&kt===0){s.polyFill(W,Z,Et,Dt);return}let Rt=1/0,Bt=-1/0,qt=1/0,Qt=-1/0,te=1/0,se=-1/0;for(let Vt=0;Vt<Et;Vt++)N[Vt]<Rt&&(Rt=N[Vt]),N[Vt]>Bt&&(Bt=N[Vt]),W[Vt]<qt&&(qt=W[Vt]),W[Vt]>Qt&&(Qt=W[Vt]),Z[Vt]<te&&(te=Z[Vt]),Z[Vt]>se&&(se=Z[Vt]);rt[0]=X[L],rt[1]=Rt,rt[2]=Bt;let ne=$t(Dt);s.polyFill(W,Z,Et,St),xt(Math.floor(qt)-1,Math.floor(te)-1,Math.ceil(Qt)+1,Math.ceil(se)+1,Dt,ne)},line(N,U,ut,Dt,Et,_t=!1){if(kr(o,N,U,I),kr(o,ut,Dt,B),R[Et]===null||X[L]===0&&kt===0){s.line(I[0],I[1],B[0],B[1],Et,_t);return}rt[0]=X[L],rt[1]=N<ut?N:ut,rt[2]=N>ut?N:ut;let Ft=$t(Et);s.line(I[0],I[1],B[0],B[1],St,_t),xt(Math.floor(I[0]<B[0]?I[0]:B[0]),Math.floor(I[1]<B[1]?I[1]:B[1]),Math.floor(I[0]>B[0]?I[0]:B[0]),Math.floor(I[1]>B[1]?I[1]:B[1]),Et,Ft)},limb(N,U,ut,Dt,Et,_t,Ft,Rt,Bt,qt,Qt){V0(J,N,-U,ut,-Dt,Et,_t,Ft),V.ju=J.jx,V.jv=-J.jy,V.eu=J.ex,V.ev=-J.ey,ht.capsule(N,U,V.ju,V.jv,Rt,Bt,Qt),ht.capsule(V.ju,V.jv,V.eu,V.ev,Bt,qt,Qt)},capsuleZ(N,U,ut,Dt,Et,_t,Ft,Rt,Bt){kr(o,N,U,I),kr(o,Dt,Et,B);let qt=I[0]+(ut-X[L])*X[Mt],Qt=B[0]+(_t-X[L])*X[Mt],te=(ut+_t)*.5;if(R[Bt]===null||te===0&&kt===0){s.capsule(qt,I[1],Qt,B[1],Ft,Rt,Bt);return}let se=Ft>Rt?Ft:Rt;rt[0]=te,rt[1]=(N<Dt?N:Dt)-se,rt[2]=(N>Dt?N:Dt)+se;let ne=$t(Bt);s.capsule(qt,I[1],Qt,B[1],Ft,Rt,St),xt(Math.floor((qt<Qt?qt:Qt)-se),Math.floor((I[1]<B[1]?I[1]:B[1])-se),Math.ceil((qt>Qt?qt:Qt)+se),Math.ceil((I[1]>B[1]?I[1]:B[1])+se),Bt,ne)},limbZ(N,U,ut,Dt,Et,_t,Ft,Rt,Bt,qt,Qt,te,se){let ne=_t-ut,Vt=Ft+Rt,we=Math.sqrt(Math.max(.09,1-ne*ne/(Vt*Vt)));V0(J,N,-U,Dt,-Et,Ft*we,Rt*we,Bt),V.ju=J.jx,V.jv=-J.jy,V.eu=J.ex,V.ev=-J.ey;let be=ut+ne*.6;ht.capsuleZ(N,U,ut,V.ju,V.jv,be,qt,Qt,se),ht.capsuleZ(V.ju,V.jv,be,V.eu,V.ev,_t,Qt,te,se)},toRest(N,U,ut){return kr(l,N+a,U+i,ut)},at(N,U,ut){return kr(o,N,U,ut),ut[0]-=a,ut[1]-=i,ut},finish(){m=t.selout??(wt[2]>=wt[0]&&wt[3]-wt[1]+1>=32);let N=q.turn,U=N<0?-N:N,ut=q.px;q.turn=(N<0?-1:1)*(U>.7?U:.7),q.px=X[O],Zs(f,q),Qs(f,c),q.turn=N,q.px=ut;for(let Dt=1;Dt<=kt;Dt++){let Et=Dt*It,_t=tt[Et+10],Ft=tt[Et+11],Rt=tt[Et+12],Bt=Rt>0?Math.sqrt(_t*_t+Rt*Rt*Ft*Ft):_t,qt=Bt>.7?Bt:.7,Qt=tt[Et+13]<0&&_t<.7?2*_t/.7-1:1,te=(tt[Et+8]+tt[Et+9])*.5;tt[Et+6]=te,tt[Et+7]=(_t>Gt?_t:Gt)/qt*Qt,tt[Et+18]=tt[Et+14]+tt[Et+16]*te,tt[Et+19]=tt[Et+15]+tt[Et+17]*te}return Pt(),s.emit(1,G)},draw(N,U,ut){Vh(N,s.list,U,ut,g)},stats(N){let U=N??{w:0,h:0,colors:0,tones:0,rects:0,dropped:0};if(ct.fill(0),wt[2]>=wt[0])for(let _t=wt[1];_t<=wt[3];_t++)for(let Ft=wt[0];Ft<=wt[2];Ft++)ct[s.tone[_t*e+Ft]]=1;let ut=0,Dt=0;for(let _t=1;_t<g.length;_t++)ct[_t]&&(ot[ut++]=g[_t]);ot.subarray(0,ut).sort();let Et=ut?1:0;for(let _t=1;_t<ut;_t++)ot[_t]!==ot[_t-1]&&Et++;ut=Et;for(let _t=1;_t<=r.length;_t++){let Ft=0;for(let Rt=y[_t];Rt<y[_t]+M[_t];Rt++)Ft+=ct[Rt];Ft>Dt&&(Dt=Ft)}return U.w=wt[2]<wt[0]?0:wt[2]-wt[0]+1,U.h=wt[2]<wt[0]?0:wt[3]-wt[1]+1,U.colors=ut,U.tones=Dt,U.rects=s.list.n,U.dropped=s.list.dropped,U}},ct=new Uint8Array(256),ot=new Int32Array(256),ft=s.part,mt=s.tone,wt=s.bb,jt=new Int32Array([-1,1,-e,e]);function nt(N,U,ut,Dt){let Et=kt?At[U]:0;if(Et===0)return kr(c,ut+.5,Dt+.5,I),N(I[0],I[1]);let _t=Et*It,Ft=ut+.5-tt[_t+18],Rt=Dt+.5-tt[_t+19];return N(tt[_t+6]+(tt[_t]*Ft+tt[_t+1]*Rt)*tt[_t+7],tt[_t+3]*Ft+tt[_t+4]*Rt)}function Pt(){if(wt[2]<wt[0])return;let N=wt[0],U=wt[2],ut=wt[1],Dt=wt[3];for(let Et=ut;Et<=Dt;Et++){let _t=Et*e;for(let Ft=N;Ft<=U;Ft++){let Rt=_t+Ft,Bt=ft[Rt];if(Bt===0)continue;if(Y[Rt]=0,ft[Rt-1]===0||ft[Rt+1]===0||ft[Rt-e]===0||ft[Rt+e]===0){let se=1;if(m){let ne=0,Vt=0;for(let be=0;be<8;be++)ft[Rt+v[be]*e+H[be]]===0&&(ne+=H[be],Vt+=v[be]);let we=Math.hypot(ne,Vt);we>0&&(ne*u+Vt*h)/we>.45&&(se=y[Bt])}mt[Rt]=se;continue}let qt=M[Bt],Qt=w[Bt],te=z[Bt]-x[Bt];if(p[Bt]){let se=R[Bt];se&&(te+=nt(se,Rt,Ft,Et))}else{let se=!1;if(b[Bt]){let ne=ft[Rt-1],Vt=ft[Rt+1],we=ft[Rt-e],be=ft[Rt+e];se=ne>Bt&&w[ne]!==Qt||Vt>Bt&&w[Vt]!==Qt||we>Bt&&w[we]!==Qt||be>Bt&&w[be]!==Qt}if(se)te=0;else{let ne=d,Vt=d,we=0;for(let Ge=1;Ge<=d;Ge++){let Ae=Ft+A[Ge],me=Et+E[Ge],Ce=Ae<0||me<0||Ae>=e||me>=n?0:ft[me*e+Ae];if(Ce===0||w[Ce]!==Qt){ne=Ge,we=Ce;break}}for(let Ge=1;Ge<=d;Ge++){let Ae=Ft-A[Ge],me=Et-E[Ge],Ce=Ae<0||me<0||Ae>=e||me>=n?0:ft[me*e+Ae];if(Ce===0||w[Ce]!==Qt){Vt=Ge;break}}let be=ne+Vt-1,ve=(ne-.5)/be,Ee=0;T[Bt]===1?(be<=2?Ee=ve<.5?2:-1:Ee=ve<.14?2:ve<.3?1:ve<.46?-2:ve<.7?0:ve<.88?-1:1,ne===2&&we===0&&(Ee=2)):be<=2?Ee=ve<.5?1:0:be>=10?(Ee=ve<.1?2:ve<.3?1:ve>.86?-2:ve>.64?-1:0,ne===2&&we===0&&(Ee=2)):(ve<.26?Ee=1:ve>.7&&(Ee=-1),be>=7&&ve>.88&&(Ee=-2),ne===2&&we===0&&be>=4&&(Ee=2)),T[Bt]===2&&be>=4&&ve<.12&&(Ee=2),we>Bt&&ne<=2&&(Ee=Ee>0?0:Ee-1),te+=Ee}if(!se){let ne=R[Bt];if(ne){let Vt=nt(ne,Rt,Ft,Et);Vt!==0&&(te+=Vt,Y[Rt]=1)}}}mt[Rt]=y[Bt]+(te<0?0:te>qt-1?qt-1:te)}}for(let Et=0;Et<2;Et++){let _t=0;for(let Ft=ut;Ft<=Dt;Ft++){let Rt=Ft*e;for(let Bt=N;Bt<=U;Bt++){let qt=Rt+Bt,Qt=ft[qt];if(P[qt]=0,Qt===0||p[Qt]||ft[qt-1]===0||ft[qt+1]===0||ft[qt-e]===0||ft[qt+e]===0)continue;let te=g[mt[qt]],se=!1;for(let Ee=0;Ee<8;Ee++)if(g[mt[qt+v[Ee]*e+H[Ee]]]===te){se=!0;break}if(se)continue;let ne=y[Qt],Vt=ne+M[Qt],we=Y[qt],be=0,ve=0;for(let Ee=0;Ee<4;Ee++){let Ge=mt[qt+jt[Ee]];if(ft[qt+jt[Ee]]!==Qt||Ge<ne||Ge>=Vt||Y[qt+jt[Ee]]!==we)continue;let Ae=0;for(let me=0;me<4;me++)ft[qt+jt[me]]===Qt&&mt[qt+jt[me]]===Ge&&Y[qt+jt[me]]===we&&Ae++;(Ae>ve||Ae===ve&&Ge<be)&&(ve=Ae,be=Ge)}ve>0&&(P[qt]=be,_t++)}}if(!_t)break;for(let Ft=ut;Ft<=Dt;Ft++){let Rt=Ft*e;for(let Bt=N;Bt<=U;Bt++){let qt=Rt+Bt,Qt=P[qt];if(!(Qt===0||Qt<mt[qt]))for(let te=0;te<4;te++){let se=qt+jt[te];if(P[se]!==0&&mt[se]===Qt&&ft[se]===ft[qt]&&Y[se]===Y[qt]){P[qt]=0;break}}}}for(let Ft=ut;Ft<=Dt;Ft++){let Rt=Ft*e;for(let Bt=N;Bt<=U;Bt++)P[Rt+Bt]&&(mt[Rt+Bt]=P[Rt+Bt])}}}return ht}fe();var J4=Math.PI*2;function ed(t={}){let e=t.legs??2,n=t.table??(e===2?Do.biped:e===4?Do.walk:Do.tripod),r=t.unit??Ve(),a=t.halfStride??3*r,i=t.stance??.6;return{legs:e,table:n,halfStride:a,stance:i,lift:t.lift??Math.max(1,2*r),bob:t.bob??Math.max(1,r),kick:t.kick??0,u:new Float64Array(e),v:new Float64Array(e),planted:new Uint8Array(e),swing:new Float64Array(e),body:0,cycleLen:2*a/i}}var Pi=Ni();function nd(t,e){for(let n=0;n<t.legs;n++)Di(Pi,Y0(e,t.table,n),t.stance,t.halfStride,t.lift,t.kick),t.u[n]=Pi.x,t.v[n]=-Pi.y,t.planted[n]=Pi.planted?1:0,t.swing[n]=Pi.swing;return t.body=-td(e,t.bob*.5)-t.bob*.5,t}fe();var eT=Math.PI*2;var jp=()=>({x:0,y:0,tx:1,ty:0,curv:0});var rT=jp();var oT=new Float64Array(3);fe();var rd={blend:"alpha",lit:!1,gain:1,z:0};function Q0(t,e,n,r,a,i=0,s=.5,o=3,l=0,c=!1){let f=Math.max(0,1-i/Math.max(8,r*1.5));if(f<=.02||r<1)return 0;rd.z=a,t.style(rd);let u=r*.5*(.6+.4*f),h=Math.max(1,u*.22),m=Math.floor(n)+.5,d=Math.max(1,o|0),g=s*f/d,y=Math.floor(e),M=Math.floor(n);for(let z=0;z<d;z++){let x=1-.75*z/d,p=Math.max(.6,u*x),b=Math.max(.6,h*(1-.5*z/d));if(c||!t.rect){t.ellipse(y+.5,m,p,b,l,g);continue}for(let w=0;w<b;w++){let T=(w+.5)/b;if(T>=1)break;let R=Math.floor(p*Math.sqrt(1-T*T));t.rect(y-R,M+w,2*R+1,1,l,g)}}return d}var cT=Object.freeze({front:Math.PI/2,threeQuarter:Math.PI/4,side:0,threeQuarterBack:-Math.PI/4,back:-Math.PI/2,sideLeft:Math.PI,threeQuarterLeft:3*Math.PI/4,threeQuarterBackLeft:-3*Math.PI/4}),fT={1:[["side",0]],2:[["front",Math.PI/2],["side",0]],3:[["front",Math.PI/2],["side",0],["back",-Math.PI/2]],4:[["front",Math.PI/2],["3/4",Math.PI/4],["side",0],["back",-Math.PI/2]],5:[["front",Math.PI/2],["3/4",Math.PI/4],["side",0],["3/4 back",-Math.PI/4],["back",-Math.PI/2]],8:[["front",Math.PI/2],["3/4",Math.PI/4],["side",0],["3/4 back",-Math.PI/4],["back",-Math.PI/2],["3/4 back L",-3*Math.PI/4],["side L",Math.PI],["3/4 L",3*Math.PI/4]]};var Ui=[];function Xp(t,e,n,r,a,i=0){let s=null;for(let o=0;o<Ui.length;o++)if(Ui[o].name===t){s=Ui[o];break}return s||(s={name:t,x:0,y:0,w:0,h:0,t:0},Ui.push(s)),s.x=e,s.y=n,s.w=r,s.h=a,s.t=i,s}var Ci=new Float64Array(4),J0=new Map,tc=new Map;function qp(t,e){let n=e.G,r=n.w*n.h;(!t||t.fig!==e||t.G.part.length!==r)&&(t={fig:e,part:e.part,colors:e.colors,info:e.info,front:0,turn:1,squeezed:new Uint8Array(e.squeezed.length),rig:null,G:{w:n.w,h:n.h,ox:n.ox,oy:n.oy,bb:new Int32Array(4),part:new Uint8Array(r),tone:new Uint8Array(r)}}),t.G.part.set(n.part),t.G.tone.set(n.tone),t.G.bb.set(n.bb),t.front=e.front,t.turn=e.turn,t.squeezed.set(e.squeezed);let a=e.rig;if(!a)t.rig=null;else{let i=t.rig;(!i||i.legs!==a.legs)&&(i=t.rig={legs:a.legs,feet:a.feet,head:a.head,face:a.face,pairs:a.pairs,v:new Float64Array(a.v.length),eyes:a.eyes?{want:a.eyes.want,on:new Uint8Array(2),x:new Int32Array(2),y:new Int32Array(2),w:a.eyes.w,h:a.eyes.h}:null}),i.v.set(a.v),i.eyes&&a.eyes&&(i.eyes.on.set(a.eyes.on),i.eyes.x.set(a.eyes.x),i.eyes.y.set(a.eyes.y),i.eyes.want=a.eyes.want,i.eyes.w=a.eyes.w,i.eyes.h=a.eyes.h)}return t}function ec(t,e,n,r,a=0){e.bounds(n,r,Ci),J0.get(t)!==e&&J0.set(t,e);let i=tc.get(t),s=qp(i,e);return s!==i&&tc.set(t,s),Xp(t,Ci[0],Ci[1],Ci[2],Ci[3],a)}var Bi=t=>J0.get(t),ad=t=>tc.get(t),ji=()=>Ui;fe();fe();var od=Object.freeze({hero:24,actor:14,subject:40,crowd:10,tiny:6,closeup:80}),ld=24,Gp=Object.freeze(["face","snout","muzzle","beak","bill","nose","mouth","jaw","eye","eyes","brow"]),$p=-.2,Hp=40;function nc(t,e){let n=(t>>16&255)-(e>>16&255),r=(t>>8&255)-(e>>8&255),a=(t&255)-(e&255);return Math.sqrt(.3*n*n+.59*r*r+.11*a*a)/255}function Wp(t,e={}){let n=t.G,r=n.w,a=n.bb,i=t.rig,s=t.info,o=[],l=[];if(a[2]<a[0])return{problems:o,notes:l};let c=Object.keys(t.part),f=a[3]-a[1]+1,u=new Uint32Array(33);for(let w=a[1];w<=a[3];w++)for(let T=a[0];T<=a[2];T++)u[n.part[w*r+T]]++;for(let w of c)t.squeezed[t.part[w]]&&u[t.part[w]]&&l.push(`part '${w}' is placed with fig.z() and drawn without fig.solid(k): in this view it is 0\u20131 px wide (wrap its shapes in fig.solid(k), k = its width across / its depth along u)`);for(let[w,T]of e.pairs??(i?i.pairs:[])){let R=t.part[w],_=t.part[T];if(R===void 0||_===void 0||!u[R]||!u[_])continue;let G=s.steps[R],I=s.base[R]-s.dim[R],B=s.base[_]-s.dim[_],W=G===s.steps[_];for(let Z=0;W&&Z<G;Z++)W=t.colors[s.key0[R]+Z]===t.colors[s.key0[_]+Z];if(W){let Z=Math.abs(I-B);Z<2?o.push(`limb-split: '${w}' and its far twin '${T}' are ${Z} ramp step${Z===1?"":"s"} apart (far: { dim: 2 } or far: { ramp })`):I>B&&I<=0&&o.push(`limb-split: '${w}' has its mid tone on the ramp's darkest step, so its far twin '${T}' cannot go under it (base: 1 or more on the near limb, or far: { ramp })`)}else{let Z=(V,q)=>t.colors[s.key0[V]+Math.max(0,Math.min(s.steps[V]-1,q))],J=nc(Z(R,I),Z(_,B));J<.12&&o.push(`limb-split: '${w}' and its far twin '${T}' are ${J.toFixed(2)} apart in colour, 0.12 needed (a darker or another-hued far ramp)`)}}if(!i)return{problems:o,notes:l};i.v[1]>.05&&f<od.closeup&&o.push(`whole-px: the body sits ${i.v[1].toFixed(2)} px off the px grid, smooth on a ${f} px figure (leave smooth off under ${od.closeup} px)`);let h=t.front,m=h>=.85?"front":h<=-.85?"back":"";if(!m||f<Hp)return{problems:o,notes:l};let d=w=>w.map(T=>t.part[T]).filter(T=>T!==void 0),g=d(i.head),y=d(i.face),M=(w,T,R)=>{if(w<1||T<1||w>=r-1||T>=n.h-1)return!1;let _=T*r+w;return R.includes(n.part[_])&&n.part[_-1]!==0&&n.part[_+1]!==0&&n.part[_-r]!==0&&n.part[_+r]!==0},z=i.eyes;if(z&&z.want>0){let w=z.on[0]+z.on[1];if(m==="back")w&&o.push(`view-drawn: back view shows ${w===1?"an eye":"eyes"}`);else if(w<z.want)o.push(`view-drawn: front view shows ${w} of ${z.want} eye${z.want===1?"":"s"} (eyes.spread: about half the head's half width)`);else{let T=0;for(let R=0;R<2;R++)if(z.on[R]){let _=!0,G=0;for(let I=0;I<z.h;I++)for(let B=0;B<z.w;B++){let W=z.x[R]+B+n.ox,Z=z.y[R]+I+n.oy;M(W,Z,g)?y.includes(n.part[Z*r+W])&&G++:_=!1}(!_||G*2>z.w*z.h)&&T++}T&&o.push(`view-drawn: front view: ${T===1?"an eye is":"both eyes are"} off the head, on its outline or on the snout (spread + w / 2 inside the head's half width \u2212 1, clear of the snout)`)}}if(m==="back"){let w=c.filter(R=>i.face.includes(R)||R.replace(/([a-z0-9])([A-Z])/g,"$1 $2").toLowerCase().split(/[^a-z]+/).some(_=>Gp.includes(_))),T=d(w);for(let R of w){let _=t.part[R];if(_===void 0||!u[_])continue;let G=0;for(let I=a[1];I<=a[3];I++){let B=-1,W=-1;for(let Z=a[0];Z<=a[2];Z++)g.includes(n.part[I*r+Z])&&!T.includes(n.part[I*r+Z])&&(B<0&&(B=Z),W=Z);for(let Z=B+1;Z<W;Z++)n.part[I*r+Z]===_&&G++}G>=4&&o.push(`view-drawn: back view shows '${R}' on the back of the head, ${G} px (draw a face part before the head while fig.front < -0.2)`)}}let x=new Int8Array(33).fill(-1);i.legs.forEach((w,T)=>{let R=t.part[w];R!==void 0&&(x[R]=T)}),i.feet.forEach((w,T)=>{let R=t.part[w];R!==void 0&&x[R]<0&&(x[R]=T)});let p=1e9,b=-1;for(let w=a[1];w<=a[3];w++)for(let T=a[0];T<=a[2];T++)x[n.part[w*r+T]]>=0&&(w<p&&(p=w),w>b&&(b=w));if(i.v[0]>=2&&b>=p){let w=b-p+1,T=Math.max(3,Math.round(w*.2)),R=0,_=0,G=1e9,I=1e9,B=-1;for(let W=a[0];W<=a[2];W++)x[n.part[b*r+W]]>=0&&(W<I&&(I=W),B=W);for(let W=p;W<=a[3];W++){let Z=0,J=0,V=-1,q=0,H=0,v=!1,A=0;for(let E=a[0];E<=a[2]+1;E++){let F=E<=a[2]?n.part[W*r+E]:0,X=F?x[F]:-1;X!==V&&(V>=0&&(Z++,J>q&&(q=J)),J=0,V=X),J++,F?(H++,(X>=0||W>b&&E>=I&&E<=B)&&(v=!0)):(v&&H>A&&(A=H),H=0,v=!1)}if(W>b){A>_&&(_=A);continue}W>=p+(w>>1)&&Z>R&&(R=Z),W>b-T?A>_&&(_=A):W>b-2*T&&q>0&&q<G&&(G=q)}R<2?o.push(`view-drawn: ${m} view shows one leg (set the pair's roots apart across the body: the z of \`at\`)`):i.v[2]&&G<1e9&&_<=G&&o.push(`view-drawn: ${m} view: the feet are no wider than the legs, ${_} px on ${G} px (a plan limb's foot: [len, r, across])`)}return{problems:o,notes:l}}function Js(t,e){let n=t.G,r=n.bb,a=n.w;if(r[2]<r[0])return{w:0,h:0,bits:new Uint8Array(0)};let i=r[2]-r[0]+1,s=r[3]-r[1]+1,o=new Uint8Array(i*s),l=e?e.map(c=>t.part[c]).filter(c=>c!==void 0):null;for(let c=0;c<s;c++)for(let f=0;f<i;f++){let u=(c+r[1])*a+f+r[0],h=n.part[u];o[c*i+f]=h?l?l.includes(h)&&n.tone[u]!==1?1:0:1:0}return{w:i,h:s,bits:o}}var va=(t,e)=>(.2126*t.data[e]+.7152*t.data[e+1]+.0722*t.data[e+2])/255,Qn=(t,e)=>{if(!t.length)return NaN;let n=t.slice().sort((r,a)=>r-a);return n[Math.min(n.length-1,Math.max(0,Math.round(e*(n.length-1))))]};function id(t,e,n={}){let r=t.width,a=t.height,i=Me([r,a]),s=n.ring??i.px(4,3),o=Math.round(e.x),l=Math.round(e.y),c=Math.round(e.w),f=Math.round(e.h),u=(L,O)=>L>=0&&O>=0&&L<r&&O<a,h=[],m=[];for(let L=l-s;L<l+f+s;L++)for(let O=o-s;O<o+c+s;O++){if(O>=o&&O<o+c&&L>=l&&L<l+f||!u(O,L))continue;let $=(L*r+O)*4;h.push(va(t,$)),m.push(t.data[$]<<16|t.data[$+1]<<8|t.data[$+2])}let d=new Uint8Array(Math.max(0,c*f)),g=n.mask,y=[...new Set(m)],M=(L,O)=>{let $=((l+O)*r+o+L)*4,at=t.data[$],Mt=t.data[$+1],St=t.data[$+2],Nt=1e9;for(let It of y){let At=at-(It>>16),tt=Mt-(It>>8&255),zt=St-(It&255),rt=At*At+tt*tt+zt*zt;if(rt<Nt&&(Nt=rt),Nt<400)break}return Nt>=400},z=NaN;if(g&&g.w===c&&g.h===f){d.set(g.bits);let L=0,O=0;for(let $=0;$<f;$++)for(let at=0;at<c;at++)d[$*c+at]&&u(o+at,l+$)&&(L++,M(at,$)&&O++);z=L?O/L:0}else for(let L=0;L<f;L++)for(let O=0;O<c;O++)u(o+O,l+L)&&(d[L*c+O]=M(O,L)?1:0);let x=[],p=0,b=0,w=[-1,1,0,0],T=[0,0,-1,1];for(let L=0;L<f;L++)for(let O=0;O<c;O++){if(!d[L*c+O]||!u(o+O,l+L))continue;let $=va(t,((l+L)*r+o+O)*4);x.push($);let at=!1,Mt=0;for(let St=0;St<4;St++){let Nt=O+w[St],It=L+T[St];if(Nt>=0&&It>=0&&Nt<c&&It<f&&d[It*c+Nt]||!u(o+Nt,l+It))continue;at=!0;let tt=Math.abs($-va(t,((l+It)*r+o+Nt)*4));tt>Mt&&(Mt=tt)}at&&(p++,Mt>=.08&&b++)}let R=Qn(x,.5),_=Qn(h,.5),G=Math.abs(R-_),I=Qn(x,.9)-Qn(x,.1),B=p?b/p:0,W=NaN,Z=NaN,J=NaN,V=NaN,q=NaN,H=NaN,v=n.face;if(v&&v.w===c&&v.h===f){let L=[],O=[],$=[],at=1e9,Mt=1e9,St=-1,Nt=-1;for(let It=0;It<f;It++)for(let At=0;At<c;At++)if(v.bits[It*c+At]&&u(o+At,l+It)){let tt=va(t,((l+It)*r+o+At)*4);L.push(tt),v.bits[It*c+At]===1&&O.push(tt),At<at&&(at=At),At>St&&(St=At),It<Mt&&(Mt=It),It>Nt&&(Nt=It)}if(L.length>=6){let It=Qn(O.length>=6?O:L,.5);q=Qn(L,.5),J=It,W=0,H=O.length>=Kp?It:q;let At=q,tt=[0,0,0,0,0,0,0,0];for(let vt=Mt;vt<=Nt;vt++)for(let kt=at;kt<=St;kt++){if(!v.bits[vt*c+kt]||!u(o+kt,l+vt))continue;let $t=0;for(let K=-1;K<=1;K++)for(let lt=-1;lt<=1;lt++){let ht=kt+lt,ct=vt+K;(lt||K)&&(ht<0||ct<0||ht>=c||ct>=f||!v.bits[ct*c+ht]||!u(o+ht,l+ct)||(tt[$t++]=va(t,((l+ct)*r+o+ht)*4)))}if($t<5)continue;let xt=tt.slice(0,$t).sort((K,lt)=>K-lt),Gt=xt[$t>>1]-va(t,((l+vt)*r+o+kt)*4);Gt>W&&(W=Gt,At=xt[$t>>1])}V=0;for(let vt=0;vt<L.length;vt++)Math.abs(L[vt]-At)<=.12&&V++;let zt=n.over&&n.over.w===c&&n.over.h===f?n.over:null,rt=!!zt;if(zt){for(let vt=0;vt<zt.bits.length;vt++)if(zt.bits[vt]){rt=!1;break}}let dt=[];if(!rt)for(let vt=Mt-3;vt<=Nt+3;vt++)for(let kt=at-3;kt<=St+3;kt++){if(kt<0||vt<0||kt>=c||vt>=f||v.bits[vt*c+kt]||!d[vt*c+kt]||!u(o+kt,l+vt))continue;let $t=Math.abs(va(t,((l+vt)*r+o+kt)*4)-It);kt>0&&vt>0&&kt<c-1&&vt<f-1&&d[vt*c+kt-1]&&d[vt*c+kt+1]&&d[(vt-1)*c+kt]&&d[(vt+1)*c+kt]?$.push($t):dt.push($t)}if($.length<4)for(let vt=0;vt<dt.length;vt++)$.push(dt[vt]);$.length>=4&&(Z=Qn($,.5))}}let A=0,E=0,F=NaN,X=0;{let L=f,O=-1;for(let tt=0;tt<f;tt++)for(let zt=0;zt<c;zt++)d[tt*c+zt]&&(tt<L&&(L=tt),tt>O&&(O=tt));X=O>=L?O-L+1:0;let $=L+Math.ceil(X*(n.headShare??.34)),at=[],Mt=(tt,zt)=>va(t,((l+zt)*r+o+tt)*4),St=(tt,zt)=>tt>0&&zt>0&&tt<c-1&&zt<f-1&&u(o+tt,l+zt)&&d[zt*c+tt]&&d[zt*c+tt-1]&&d[zt*c+tt+1]&&d[(zt-1)*c+tt]&&d[(zt+1)*c+tt];for(let tt=L;tt<$&&tt<f;tt++)for(let zt=0;zt<c;zt++)St(zt,tt)&&at.push(Mt(zt,tt));let Nt=at.length>=4?(Qn(at,.1)+Qn(at,.9))/2:0,It=NaN,At=[0,0,0,0,0,0,0,0];for(let tt=L;tt<$&&tt<f;tt++)for(let zt=0;zt<c;zt++){if(!St(zt,tt))continue;let rt=Mt(zt,tt);if(rt>Nt)continue;let dt=0,vt=0;for(let Gt=-1;Gt<=1;Gt++)for(let K=-1;K<=1;K++){if(!(K||Gt))continue;let lt=zt+K,ht=tt+Gt;if(lt<0||ht<0||lt>=c||ht>=f||!d[ht*c+lt]||!u(o+lt,l+ht))continue;let ct=Mt(lt,ht);At[dt++]=ct,ct>Nt&&vt++}if(dt<7||vt<5)continue;let kt=At.slice(0,dt).sort((Gt,K)=>Gt-K),$t=kt[dt>>1],xt=$t-rt;xt>A&&(A=xt,It=$t)}if(at.length>=4&&(F=Qn(at,.9)-Qn(at,.1)),It===It)for(let tt=0;tt<at.length;tt++)Math.abs(at[tt]-It)<=.08&&E++}let j={},P=n.minPart??.12,Y=n.partRing??i.px(3,2);if(n.parts)for(let L of Object.keys(n.parts)){let O=n.parts[L];if(!O||O.w!==c||O.h!==f){j[L]={px:0,contrast:NaN,ok:!0,range:NaN};continue}let $=[],at=c+2*Y,Mt=new Uint8Array(at*(f+2*Y)),St=[[],[],[]],Nt=[[],[],[]];for(let tt=0;tt<f;tt++)for(let zt=0;zt<c;zt++){if(!O.bits[tt*c+zt]||!u(o+zt,l+tt))continue;let rt=((l+tt)*r+o+zt)*4;St[0].push(t.data[rt]),St[1].push(t.data[rt+1]),St[2].push(t.data[rt+2]),$.push(va(t,rt));for(let dt=-Y;dt<=Y;dt++)for(let vt=-Y;vt<=Y;vt++){let kt=zt+vt,$t=tt+dt,xt=($t+Y)*at+kt+Y;if(Mt[xt]||!u(o+kt,l+$t)||(Mt[xt]=1,kt>=0&&$t>=0&&kt<c&&$t<f&&d[$t*c+kt]))continue;let Gt=((l+$t)*r+o+kt)*4;Nt[0].push(t.data[Gt]),Nt[1].push(t.data[Gt+1]),Nt[2].push(t.data[Gt+2])}}let It=tt=>Math.round(Qn(tt[0],.5))<<16|Math.round(Qn(tt[1],.5))<<8|Math.round(Qn(tt[2],.5)),At=St[0].length>=2&&Nt[0].length>=4?nc(It(St),It(Nt)):NaN;j[L]={px:St[0].length,contrast:At,ok:!(At<P),range:$.length?Qn($,.9)-Qn($,.1):NaN}}let k=[];if(x.length<8)k.push(`only ${x.length} figure px found in the box: pass o.mask (figureMask) or check the box`);else{(n.features??n.role==="hero")&&X>=ld&&(A<(n.minMark??.25)?k.push(`face: no eye with skin round it in the head (the top ${Math.round((n.headShare??.34)*100)} % of the figure; strongest dark mark ${A.toFixed(2)} < ${n.minMark??.25}): it reads as a blob (an eye in the outline colour on a lighter face patch: createBiped face: true, head share \u2265 0.3)`):E<8&&k.push(`face: the tone round the eye covers only ${E} px: the face is too small to read (head share \u2265 0.3, a shorter hair cap, createBiped face: true)`),F===F&&F<.15&&k.push(`head: its inside spans only ${F.toFixed(2)} in luma: hair, skin and eye are one value under this light (hair 2+ steps off the skin, a lighter face patch)`));for(let L of Object.keys(j)){let O=j[L];O.ok||k.push(`part '${L}': only ${O.contrast.toFixed(2)} (colour distance) from what is behind it: it vanishes (contrastRamp(color, against), or a hue the background does not have)`)}B<.55&&k.push(`silhouette: only ${Math.round(B*100)} % of its edge stands \u2265 0.08 off what is beside it: it melts into the surroundings (darken the outline side away from the key, add a rim on the lit side, or move it off a same-value area)`),G<.05&&B<.75&&k.push(`value: the figure (${R.toFixed(2)}) sits on the same value as its surroundings (${_.toFixed(2)}): step its ramps apart or put it on a lighter / darker area`),I<.1&&k.push(`form: the inside spans only ${I.toFixed(2)} in luma under this light: the key flattens it (a ramp with more value range, a lit edge, less ambient on it)`),W===W&&W<Math.max(.15,.5*H)&&k.push(`face: the darkest marks sit only ${W.toFixed(2)} under the skin (${H.toFixed(2)}): the eye and brow do not read (an eye in the outline colour, a brow mark, form tones turned to the light, characters.md \xA70.6)`),Z===Z&&Z<.1&&k.push(`face: the skin (\xB1${Z.toFixed(2)}) is the same value as the hair and top round it under this light: the head reads as one blob (hair 2+ steps darker, a top off the key's hue, characters.md \xA70.6)`)}return{ok:k.length===0,problems:k,px:x.length,edge:B,figLuma:R,bgLuma:_,sep:G,range:I,faceLuma:J,faceMark:W,faceSep:Z,faceSkin:V,visible:z,headMark:A,skinPx:E,headRange:F,parts:j}}var sd=Object.freeze({head:Object.freeze(["head","face","hair","hat","hood","ear","ears","beak","snout","jaw","horn","horns","brow","eye","eyes"]),legs:Object.freeze(["leg","legs","shoe","shoes","foot","feet","boot","boots","thigh","shin","knee","paw","paws","hoof","hooves"])});function Vp(t){let e={},n=t.rig;for(let r of Object.keys(t.part)){let a=r.replace(/([a-z0-9])([A-Z])/g,"$1 $2").toLowerCase().split(/[^a-z]+/),i=n&&(n.head.includes(r)||n.face.includes(r))?"head":n&&(n.legs.includes(r)||n.feet.includes(r))?"legs":a.some(s=>sd.head.includes(s))?"head":a.some(s=>sd.legs.includes(s))?"legs":"body";(e[i]||(e[i]=[])).push(r)}return e}var cd=Object.freeze(["head","face"]),Yp=Object.freeze(["hair","hat","hood","cap","helm","helmet"]),Kp=12,Zp=new Uint8Array(0);function Qp(t){let e=t.rig,n=Object.keys(t.part),r=e&&Array.isArray(e.head)?n.filter(a=>e.head.includes(a)&&!cd.includes(a)):n.filter(a=>a.replace(/([a-z0-9])([A-Z])/g,"$1 $2").toLowerCase().split(/[^a-z]+/).some(i=>Yp.includes(i)));return r.length?Js(t,r):null}function Jp(t,e=cd){let n=e.filter(l=>t.part[l]!==void 0);if(!n.length)return null;let r=Js(t,n),a=t.G,i=a.bb,s=a.w,o=t.info;for(let l=0;l<r.h;l++)for(let c=0;c<r.w;c++){if(!r.bits[l*r.w+c])continue;let f=(l+i[1])*s+c+i[0],u=a.part[f];!o.flat[u]&&o.base[u]>o.dim[u]&&a.tone[f]===o.key0[u]&&(r.bits[l*r.w+c]=2)}return r}function fd(t,e={}){let n=[],r=Math.floor(e.camX??0),a=Math.floor(e.camY??0);for(let i of ji()){if(e.names&&!e.names.includes(i.name))continue;let s=Bi(i.name)?ad(i.name):void 0,o={x:i.x-r,y:i.y-a,w:i.w,h:i.h},l={};if(e.roles&&e.roles[i.name]&&(l.role=e.roles[i.name]),s){l.mask=Js(s);let u=s.front<=$p,h=u?null:Jp(s);h&&(l.face=h,l.over=Qp(s)??{w:l.mask.w,h:l.mask.h,bits:Zp}),u&&(l.features=!1)}let c=id(t,o,l),f=[];if(s){let u=Wp(s);f=u.notes;for(let h of u.problems)c.problems.push(h);u.problems.length&&(c.ok=!1)}if(s&&e.parts!==!1){let u=e.parts||Vp(s),h={};for(let m of Object.keys(u)){let d=u[m].filter(g=>s.part[g]!==void 0);d.length&&(h[m]=Js(s,d))}Object.keys(h).length&&(c.parts=id(t,o,{mask:l.mask,parts:h}).parts)}n.push({name:i.name,...c,notes:f})}return n}Yn();fn();var vT=Math.PI*2;function ud(t){let e=t.L??24,n=t.coat,r=t.belly??n,a=t.dark??n,i=(t.legs??.42)*e,s=(t.girth??.42)*e,o=(t.headSize??.17)*e,l=(t.neck??.18)*e,c=t.snout??.9,f=(t.earLen??.9)*o,u=t.ears??"up",h=(t.tailLen??.45)*e,m=Math.max(.8,(t.tailW??.05)*e),d=s/2,g=i+d*.75,y=Math.max(1,.055*e),M=Math.max(.9,.045*e),z=y*.8<3,x=z?2:1,p={},b=t.parts??{},w=xt=>{for(let Gt in b)(b[Gt].layer??"front")===xt&&(p[Gt]=b[Gt])};w("back"),p.earFar={ramp:n,dim:1},p.tail={ramp:n},p.legsFar={ramp:n,dim:x},p.pawsFar={ramp:a,dim:t.dark?x:x+1},z&&(p.legsMid={ramp:n,dim:1},p.pawsMid={ramp:a,dim:t.dark?1:2}),p.body={ramp:n},p.under={ramp:r,join:"body"},p.legsNear={ramp:n},p.pawsNear={ramp:a,dim:t.dark?0:2},w("body"),p.head={ramp:n},p.muzzle={ramp:r,join:"head"},p.earNear={ramp:n},w("head"),w("front");let T=Math.ceil(e*2.2)+14,R=Math.ceil(i+s+o*2+l+f)+14,_=Z0({size:[T,R],outline:t.outline,light:t.light??[-.6,-.8],parts:p,root:[T>>1,R-4]}),G=_.part,I=ed({legs:4,stance:.68,halfStride:e*.13,lift:Math.max(1,e*.07),bob:1}),B=t.z??zn.ACTOR,W=_o({z:B,occ:0,emis:0,emisGI:null,outline:null,shade:"flat"}),Z=_o({z:B-.004,occ:0,emis:0,emisGI:null,outline:null,shade:"flat"}),J=new Float64Array([B]),V=d*.6,q=o*.5,H={mode:"stand",stride:0,halfStride:e*.13,breath:0,ear:0,tail:0,head:0,look:0,blink:0,turn:1,dx:0,sy:1,yaw:NaN,feet:new Float64Array(8),pitch:0,lift:0},v={L:e,bodyU:0,bodyV:0,headU:0,headV:0,headR:o,tailU:0,tailV:0,backV:0},A={turn:1,dx:0,sy:1,yaw:NaN},E=new Float64Array(2),F=new Float64Array(4),X={x:0,y:0,h:1,on:!0},j={x:0,y:0,h:1,on:!1},P=new Float64Array(7),Y=Math.max(1,(g-d*.3-M-.2)*.54),k="stand",L=t.smooth===!0,O=Math.max(2*M,Math.min(2*M+3,2*V-1)),$={want:2,on:new Uint8Array(2),x:new Int32Array(2),y:new Int32Array(2),w:1,h:1},at=new Float64Array([4,0,1]);_.rig={legs:z?["legsNear","legsFar","legsMid"]:["legsNear","legsFar"],feet:z?["pawsNear","pawsFar","pawsMid"]:["pawsNear","pawsFar"],face:["muzzle"],pairs:z?[["legsNear","legsFar"]]:[],eyes:$,v:at,head:Object.keys(p).filter(xt=>xt==="head"||xt==="muzzle"||xt==="earNear"||xt==="earFar"||b[xt]&&b[xt].layer==="head")};let Mt=z?G.legsMid:G.legsFar,St=z?G.pawsMid:G.pawsFar;function Nt(){let xt=H;k=xt.mode,A.turn=xt.turn,A.dx=xt.dx,A.sy=xt.sy,A.yaw=xt.yaw,_.begin(A);let Gt=_.front<-.15;t.add&&t.add(_,v,"back");let K=L?0:Math.round(xt.breath*Math.max(1,s*.04)),lt=L?xt.breath*Math.max(.5,s*.04):K*.5,ht=0,ct=g,ot=0,ft=0,mt=0,wt=0;k==="walk"?(I.halfStride=xt.halfStride,nd(I,xt.stride),wt=I.body):k==="sit"?(ht=-.12*e,ct=i*.55+d,ot=.55):k==="lie"?ct=d*.95:k==="curl"?ct=d*1.05:k==="free"&&(wt=xt.lift,ot=xt.pitch);let jt=Math.round(wt);at[0]=k==="stand"||k==="walk"||k==="free"?4:0,at[1]=L?Math.abs(wt-jt):0,ct+=L?wt:jt;let nt=k==="curl"?e*.4:e*.5,Pt=(k==="curl"?d*1.15:d)+lt,N=ct+K*.5;v.bodyU=ht,v.bodyV=ct,v.backV=N+Pt;let U=L?xt.head*.22*e:Math.round(xt.head*.22*e);if(k==="curl")ft=ht+nt*.72,mt=o*.95;else if(k==="lie")ft=ht+e*.5,mt=ct+d*.6+l*.7+U*.5;else if(k==="sit")ft=ht+e*.42,mt=ct+d*1.6+l+U;else if(k==="free"){let Et=e*.55+l*.35;ft=ht+Et*Math.cos(ot),mt=ct+d*.55+l+U+Et*Math.sin(ot)}else ft=ht+e*.55+l*.35,mt=ct+d*.55+l+U;if(ft+=L?xt.look*.5:Math.round(xt.look*.5),v.headU=ft,v.headV=mt,_.z(-o*.6),P[0]=ht,P[1]=ct,P[2]=nt,P[3]=ft,P[4]=mt,P[5]=xt.ear,P[6]=ot,tt(-1,G.earFar),_.z(0),h>0){let Et=ht-nt*.92*Math.cos(ot),_t=ct+d*.25-nt*.92*Math.sin(ot)*.6;if(v.tailU=Et,v.tailV=_t,k==="curl")_.capsule(Et,d*.4,ht+nt*.1,m*.9,m,m*.9,G.tail),_.capsule(ht+nt*.1,m*.9,ht+nt*.55+xt.tail*.6,m*.9,m*.9,m*.7,G.tail);else{let Ft=(k==="sit"||k==="lie"?-.15:.55)+xt.tail*.35,Rt=Ft+.35+xt.tail*.3,Bt=Et-Math.cos(Ft)*h*.5,qt=_t+Math.sin(Ft)*h*.5;k==="sit"||k==="lie"?_.capsule(Et,_t,Et-h*.45,m+.3,m,m*.8,G.tail):(_.capsule(Et,_t,Bt,qt,m,m*.9,G.tail),_.capsule(Bt,qt,Bt-Math.cos(Rt)*h*.5,qt+Math.sin(Rt)*h*.5,m*.9,m*.6,G.tail))}}(_.turn<0?-_.turn:_.turn)>.34?zt(1,G.legsFar,G.pawsFar):zt(1,Mt,St),Gt&&At(k),_.z(0),_.solid(.95*d/nt),_.ellipse(ht,N,nt,Pt,G.body,ot),k!=="curl"&&_.ellipse(ht+nt*.15,ct-Pt*.55,nt*.6,Pt*.4,G.under,ot),(k==="sit"||k==="lie")&&_.ellipse(ht-nt*.6,Math.max(d*.8,ct-d*.4),d*.9,d*.85,G.body),_.solid(0),zt(0,G.legsNear,G.pawsNear),t.add&&t.add(_,v,"body"),Gt||At(k),t.add&&t.add(_,v,"head"),t.add&&t.add(_,v,"front"),_.finish();let ut=e>=28?2:1;_.z(q),_.at(ft+o*.45,mt+o*.12,E),X.x=Math.floor(E[0]),X.y=Math.floor(E[1]),X.h=ut,X.on=!Gt&&_.depth(o*.7,q)>.05*o,_.z(-q),_.at(ft+o*.45,mt+o*.12,E),j.x=Math.floor(E[0]),j.y=Math.floor(E[1]),j.h=ut,j.on=!Gt&&_.front>.2&&_.depth(o*.7,-q)>.05*o&&j.x!==X.x,$.on[0]=X.on?1:0,$.on[1]=j.on?1:0,$.x[0]=X.x,$.y[0]=X.y,$.x[1]=j.x,$.y[1]=j.y,$.h=ut,_.z(0);let Dt=o*c;_.at(ft+o*.4+Dt+o*.25,mt-o*.35,E),It.x=Math.floor(E[0]),It.y=Math.floor(E[1]),It.on=!Gt}let It={x:0,y:0,on:!0};function At(xt){let Gt=P[0],K=P[1],lt=P[2],ht=P[3],ct=P[4];_.z(0),xt!=="curl"&&_.capsule(Gt+lt*.7*(xt==="free"?Math.cos(P[6]):1),K+d*.25+(xt==="free"?Math.sin(P[6])*lt*.7:0),ht-o*.2,ct-o*.2,d*.62,o*.7,G.body);let ot=o*c,ft=_.front<-.2;ot>.3&&ft&&_.capsule(ht+o*.4,ct-o*.3,ht+o*.4+ot,ct-o*.45,o*.55,o*.42,G.muzzle),_.solid(.95),_.ellipse(ht,ct,o*1.05,o*(xt==="curl"?.85:1),G.head),_.solid(0),ot>.3&&!ft&&_.capsule(ht+o*.4,ct-o*.3,ht+o*.4+ot,ct-o*.45,o*.55,o*.42,G.muzzle),_.z(o*.6),tt(1,G.earNear),_.z(0)}function tt(xt,Gt){if(u==="none")return;let K=P[3],lt=P[4],ht=P[5],ct=K-o*(xt>0?.1:.35),ot=lt+o*.7,ft=ht*.6;u==="up"?_.capsule(ct,ot,ct-o*.25-ft*o*.4,ot+f,o*.32,o*.12,Gt):u==="round"?_.ellipse(ct-o*.1,ot+o*.25,o*.42,o*.38,Gt):_.capsule(ct,ot,ct-o*.35,ot-f*(.8-ft*.4),o*.32,o*.26,Gt)}function zt(xt,Gt,K){let lt=k,ht=P[0],ct=P[1],ot=P[2],ft=_.front<0?-_.front:_.front;if(lt==="curl"){_.z(xt?-V:V),_.capsule(ht+ot*.45,M+.2,ht+ot*.75,M+.2,M*1.1,M,K);return}for(let mt=0;mt<2;mt++){let wt=mt*2+xt,jt=mt===0,nt=(xt?-V:V)+(jt?.5:-.5);_.z(nt);let Pt=jt?ht+ot*.55:ht-ot*.55,N=ct-d*.3,U=Pt,ut=M+.2;if(lt==="free"){let Et=H.feet,_t=Math.cos(P[6]),Ft=Math.sin(P[6]),Rt=(jt?1:-1)*ot*.55;U+=Et[wt*2]+(xt?-.5:.5),ut+=Et[wt*2+1],Pt=ht+Rt*_t,N=ct-d*.3+Rt*Ft,_.limb(Pt,N,U,ut,Y,Y,jt?1:-1,y*(jt?1:1.25),y*.8,y*.7,Gt),rt(_.joint.eu,_.joint.ev,K,ft);continue}if(lt==="walk"?(U+=I.u[wt]+(xt?-.5:.5),ut+=I.v[wt]):lt==="stand"&&(U+=(xt?-.04:.04)*e*(jt?1:-1)),lt==="sit")if(jt)Pt=ht+ot*.35,N=ct,U=Pt+e*.06;else{_.capsule(ht-ot*.35,M+.2,ht-ot*.05,M+.2,M*1.1,M,K);continue}else if(lt==="lie"){jt&&(_.capsule(ht+ot*.5,y,ht+ot*1.05+(xt?-1:0),M,y,M,Gt),_.capsule(ht+ot*1+(xt?-1:0),M,ht+ot*1.15+(xt?-1:0),M,M,M,K));continue}let Dt=Math.max(1,(N-ut)*.54);_.limb(Pt,N,U,ut,Dt,Dt,jt?1:-1,y*(jt?1:1.25),y*.8,y*.7,Gt),rt(_.joint.eu,_.joint.ev,K,ft)}}function rt(xt,Gt,K,lt){_.capsule(xt,Gt,xt+M*.8,Gt-.2,M,M,K),lt>.75&&(_.solid(O/(2.8*M)),_.ellipse(xt+M*.4,Gt-.1,M*1.4,M,K),_.solid(0))}function dt(xt,Gt,K,lt){!H.blink&&k!=="curl"?xt.rect(Gt+lt.x,K+lt.y,1,lt.h,t.outline):xt.rect(Gt+lt.x-1,K+lt.y+lt.h-1,2,1,t.outline)}function vt(xt,Gt,K,lt,ht){let ct=Math.round(Gt),ot=Math.round(K),ft=xt.batch,mt=lt===void 0?B:lt;mt!==J[0]&&(J[0]=mt,W.z=mt,Z.z=mt-.004),ft.style(W),_.draw(ft,ct,ot),ft.style(Z),X.on&&dt(ft,ct,ot,X),j.on&&dt(ft,ct,ot,j),c*o>.3&&It.on&&ft.rect(ct+It.x,ot+It.y,1,1,t.outline),t.shadow!==!1&&xt.fx&&Q0(xt.fx,ct,ot,e*1.05,mt+.004,0,.5,3,0,t.shadow==="full");let wt=ht??t.name;wt&&ec(wt,_,ct,ot,xt.time??0)}return{pose:H,J:v,fig:_,part:G,build:Nt,draw:vt,at:(xt,Gt,K)=>_.at(xt,Gt,K),bounds:(xt,Gt)=>_.bounds(Math.round(xt),Math.round(Gt),F),eye:X,eyeFar:j,L:e,styles:{fig:W,eye:Z}}}Yn();fn();fe();var RT=Math.PI*2;var OT=new Float64Array(2);var DT=Math.PI*2,PT=Object.freeze({});var UT=Object.freeze({});fe();Yn();fn();var o6=Math.PI*2,i6=Object.freeze(["idle","run","anticipate","rise","apex","fall","land","climb"]);var s6=new Uint8Array([0,1,2,3,3,3,4,5]);var l6=Object.freeze(["idle","travel","air","land","slide","wall","climb","sit","swim"]),t2=Object.freeze({PHASE:0,CLIMB:1,AIRK:2,LANDK:3,SPEEDK:4,TIME:5,SWIM:9,K:10,STRIDE:11,TURN:12});fe();var m6=Math.PI*2,e2=8,n2=9,r2=10,a2=11,o2=12,i2=13,s2=14,p6=Object.freeze({FEET:0,PITCH:e2,LIFT:n2,SY:r2,TAIL:a2,HEAD:o2,EAR:i2,SIZE:s2});var b6=Math.PI*2,_6=Object.freeze(["sine","linear","hold","bounce","in","out"]);var l2=Object.freeze({left:"\u25C0",right:"\u25B6",up:"\u25B2",down:"\u25BC",arrowL:"\u2190",arrowR:"\u2192",arrowU:"\u2191",arrowD:"\u2193",heart:"\u2665",bolt:"\u26A1",diamond:"\u25C6",dot:"\u2022",ellipsis:"\u2026",times:"\xD7",check:"\u2713",cursor:"\uE002"});var c2={A:".###./#...#/#...#/#####/#...#/#...#/#...#",B:"####./#...#/#...#/####./#...#/#...#/####.",C:".####/#..../#..../#..../#..../#..../.####",D:"####./#...#/#...#/#...#/#...#/#...#/####.",E:"#####/#..../#..../####./#..../#..../#####",F:"#####/#..../#..../####./#..../#..../#....",G:".####/#..../#..../#.###/#...#/#...#/.####",H:"#...#/#...#/#...#/#####/#...#/#...#/#...#",I:"###/.#./.#./.#./.#./.#./###",J:"..###/...#./...#./...#./...#./#..#./.##..",K:"#...#/#..#./#.#../##.../#.#../#..#./#...#",L:"#..../#..../#..../#..../#..../#..../#####",M:"#...#/##.##/#.#.#/#.#.#/#...#/#...#/#...#",N:"#...#/##..#/##..#/#.#.#/#..##/#..##/#...#",O:".###./#...#/#...#/#...#/#...#/#...#/.###.",P:"####./#...#/#...#/####./#..../#..../#....",Q:".###./#...#/#...#/#...#/#.#.#/#..#./.##.#",R:"####./#...#/#...#/####./#.#../#..#./#...#",S:".####/#..../#..../.###./....#/....#/####.",T:"#####/..#../..#../..#../..#../..#../..#..",U:"#...#/#...#/#...#/#...#/#...#/#...#/.###.",V:"#...#/#...#/#...#/#...#/.#.#./.#.#./..#..",W:"#...#/#...#/#...#/#.#.#/#.#.#/#.#.#/.#.#.",X:"#...#/#...#/.#.#./..#../.#.#./#...#/#...#",Y:"#...#/#...#/.#.#./..#../..#../..#../..#..",Z:"#####/....#/...#./..#../.#.../#..../#####",0:".###./#...#/#..##/#.#.#/##..#/#...#/.###.",1:".#./##./.#./.#./.#./.#./###",2:".###./#...#/....#/...#./..#../.#.../#####",3:"####./....#/....#/.###./....#/....#/####.",4:"...#./..##./.#.#./#..#./#####/...#./...#.",5:"#####/#..../####./....#/....#/#...#/.###.",6:".###./#..../#..../####./#...#/#...#/.###.",7:"#####/....#/...#./...#./..#../..#../..#..",8:".###./#...#/#...#/.###./#...#/#...#/.###.",9:".###./#...#/#...#/.####/....#/....#/.###.",".":"./././././#/#",",":"./././././#/#/#",":":"./#/#/././#/#",";":"./#/#/././#/#/#","!":"#/#/#/#/#/./#","?":".###./#...#/....#/..##./..#../...../..#..","'":"#/#",'"':"#.#/#.#","-":"..../..../..../####","+":"...../..#../..#../#####/..#../..#..","/":"....#/....#/...#./..#../.#.../#..../#....","\\":"#..../#..../.#.../..#../...#./....#/....#","(":".#/#./#./#./#./#./.#",")":"#./.#/.#/.#/.#/.#/#.","[":"##/#./#./#./#./#./##","]":"##/.#/.#/.#/.#/.#/##","%":"##..#/##.#./...#./..#../.#.../.#.##/#..##","#":".#.#./.#.#./#####/.#.#./#####/.#.#./.#.#.","*":"...../#.#.#/.###./#####/.###./#.#.#","=":"..../..../####/..../####","<":"...#/..#./.#../#.../.#../..#./...#",">":"#.../.#../..#./...#/..#./.#../#...",_:"...../...../...../...../...../...../#####","`":"#./.#","{":".##/.#./.#./#../.#./.#./.##","}":"##./.#./.#./..#/.#./.#./##.","&":".##../#..#./#..#./.##../#.#.#/#..#./.##.#","@":".###./#...#/#.###/#.#.#/#.###/#..../.####",$:"..#../.####/#.#../.###./..#.#/####./..#..","~":"...../...../.#..#/#.##.","^":".#./#.#","|":"#/#/#/#/#/#/#","\u25C0":"...#/..##/.###/####/.###/..##/...#","\u25B6":"#.../##../###./####/###./##../#...","\u25B2":"......./...#.../..###../.#####./#######","\u25BC":"......./......./#######/.#####./..###../...#...","\u2190":"...../..#../.#.../#####/.#.../..#..","\u2192":"...../..#../...#./#####/...#./..#..","\u2191":"..#../.###./#.#.#/..#../..#../..#../..#..","\u2193":"..#../..#../..#../..#../#.#.#/.###./..#..","\u2665":"......./.##.##./#######/#######/.#####./..###../...#...","\u26A1":"...##/..##./.##../#####/..##./.##../##...","\uE002":"#..../##.../###../####./###../##.../#....","\u25C6":"...../..#../.###./#####/.###./..#..","\u2022":".../.../.#./###/.#.","\u2026":"...../...../...../...../...../...../#.#.#","\xD7":".../.../#.#/.#./#.#","\u2713":"...../....#/...#./#.#../.#...","\u2013":"...../...../...../#####","\u2014":"......./......./......./#######","\u2018":".#/##","\u2019":"##/#.","\u201C":".#.#/####","\u201D":"####/#.#.","\xB0":".#./#.#/.#.","\xB7":"./././#","\u2212":"..../..../..../####","\xF7":"...../..#../...../#####/...../..#..","\xB1":"...../..#../..#../#####/..#../..#../#####"},f2={a:".##./#..#/####/#..#/#..#",b:"###./#..#/###./#..#/###.",c:".###/#.../#.../#.../.###",d:"###./#..#/#..#/#..#/###.",e:"####/#.../###./#.../####",f:"####/#.../###./#.../#...",g:".###/#.../#.##/#..#/.###",h:"#..#/#..#/####/#..#/#..#",i:"#/#/#/#/#",j:"..#/..#/..#/#.#/.#.",k:"#..#/#.#./##../#.#./#..#",l:"#../#../#../#../###",m:"#...#/##.##/#.#.#/#...#/#...#",n:"#..#/##.#/#.##/#..#/#..#",o:".##./#..#/#..#/#..#/.##.",p:"###./#..#/###./#.../#...",q:".##./#..#/#..#/#.#./.#.#",r:"###./#..#/###./#.#./#..#",s:".###/#.../.##./...#/###.",t:"###/.#./.#./.#./.#.",u:"#..#/#..#/#..#/#..#/.##.",v:"#...#/#...#/.#.#./.#.#./..#..",w:"#...#/#...#/#.#.#/#.#.#/.#.#.",x:"#..#/#..#/.##./#..#/#..#",y:"#.#/#.#/.#./.#./.#.",z:"####/...#/.##./#.../####"},u2={M:"##...##/###.###/#######/##.#.##/##...##/##...##/##...##",N:"##..##/###.##/###.##/######/##.###/##.###/##..##",W:"##...##/##...##/##...##/##.#.##/##.#.##/#######/.##.##.",X:"##..##/##..##/.####./..##../.####./##..##/##..##",K:"##..##/##.##./####../###.../####../##.##./##..##",V:"##..##/##..##/##..##/##..##/.####./.####./..##..",Y:"##..##/##..##/.####./..##../..##../..##../..##..",Z:"######/...###/...##./..##../.##.../###.../######",0:".####./##..##/##.###/######/###.##/##..##/.####.",2:".####./##..##/....##/...##./..##../.##.../######",4:"...##./..###./.####./##.##./######/...##./...##.",7:"######/....##/...##./...##./..##../..##../..##..","%":"##..##/##.##./...##./..##../.##.../.##.##/##..##","#":".##.##./.##.##./#######/.##.##./#######/.##.##./.##.##.","*":"....../#.##.#/.####./######/.####./#.##.#","/":"....##/....##/...##./..##../.##.../##..../##....","?":".####./##..##/....##/...##./..##../....../..##..","&":".###../##.##./##.##./.###../##.###/##.##./.###.#","@":".####./##..##/##.###/##.#.#/##.###/##..../.#####","\u2665":"......./.##.##./#######/#######/.#####./..###../...#...","\u26A1":"...###/..###./.###../######/..###./.###../###...","\u25C0":"...#/..##/.###/####/.###/..##/...#","\u25B6":"#.../##../###./####/###./##../#...","\u25B2":"......./...#.../..###../.#####./#######","\u25BC":"......./......./#######/.#####./..###../...#...","\uE002":"#..../##.../###../####./###../##.../#....","\u25C6":"...../..#../.###./#####/.###./..#..","\u2713":"....../....##/...##./##.##./.###../..#...","\u2026":"......../......../......../......../......../##.##.##/##.##.##","\xB0":".##./#..#/#..#/.##."},h2={A:".#./#.#/###/#.#/#.#",B:"##./#.#/##./#.#/##.",C:".##/#../#../#../.##",D:"##./#.#/#.#/#.#/##.",E:"###/#../##./#../###",F:"###/#../##./#../#..",G:".##/#../#.#/#.#/.##",H:"#.#/#.#/###/#.#/#.#",I:"#/#/#/#/#",J:"..#/..#/..#/#.#/.#.",K:"#.#/#.#/##./#.#/#.#",L:"#../#../#../#../###",M:"#...#/##.##/#.#.#/#...#/#...#",N:"#..#/##.#/#.##/#..#/#..#",O:".#./#.#/#.#/#.#/.#.",P:"##./#.#/##./#../#..",Q:".#./#.#/#.#/#.#/.##",R:"##./#.#/##./#.#/#.#",S:".##/#../.#./..#/##.",T:"###/.#./.#./.#./.#.",U:"#.#/#.#/#.#/#.#/###",V:"#.#/#.#/#.#/#.#/.#.",W:"#...#/#...#/#.#.#/#.#.#/.#.#.",X:"#.#/#.#/.#./#.#/#.#",Y:"#.#/#.#/.#./.#./.#.",Z:"###/..#/.#./#../###",0:"###/#.#/#.#/#.#/###",1:".#/##/.#/.#/.#",2:"##./..#/.#./#../###",3:"##./..#/.#./..#/##.",4:"#.#/#.#/###/..#/..#",5:"###/#../##./..#/##.",6:".##/#../###/#.#/###",7:"###/..#/.#./.#./.#.",8:"###/#.#/###/#.#/###",9:"###/#.#/###/..#/##.",".":"./././#",",":"./././#/#",":":"./#/./#","!":"#/#/#/./#","?":"##./..#/.#./.../.#.","-":".../.../###","+":".../.#./###/.#.","/":"..#/..#/.#./#../#..","(":".#/#./#./#./.#",")":"#./.#/.#/.#/#.","'":"#/#","%":"#.#/..#/.#./#../#.#","=":".../###/.../###","<":"..#/.#./#../.#./..#",">":"#../.#./..#/.#./#..","[":"##/#./#./#./##","]":"##/.#/.#/.#/##",_:".../.../.../.../###","*":".../#.#/.#./#.#","\u25C0":"..#/.##/###/.##/..#","\u25B6":"#../##./###/##./#..","\u25B2":"...../..#../.###./#####","\u25BC":"...../#####/.###./..#..","\u2665":"#.#/###/###/.#.","\u26A1":"..#/.#./###/.#./#..","\u25C6":".../.#./###/.#.","\u2022":".../.../#","\xD7":".../#.#/.#./#.#","\u2713":".../..#/#.#/.#.","\uE002":"#../##./###/##./#..",'"':"#.#/#.#","#":"#.#/###/#.#/###/#.#",$:".##/##./.#./.##/##.","&":".#./#.#/.#./#.#/.##",";":"./#/./#/#","@":".##./#..#/#.##/#.../.###","\\":"#../#../.#./..#/..#","^":".#./#.#","`":"#./.#","{":".#/.#/#./.#/.#","|":"#/#/#/#/#","}":"#./#./.#/#./#.","~":"..../..../.#.#/#.#.","\u2190":"..#../.#.../#####/.#.../..#..","\u2192":"..#../...#./#####/...#./..#..","\u2191":"..#../.###./#.#.#/..#../..#..","\u2193":"..#../..#../#.#.#/.###./..#..","\u2026":"...../...../...../...../#.#.#","\u2013":"..../..../####","\u2014":"....../....../######","\u2018":".#/##","\u2019":"##/#.","\u201C":".#.#/####","\u201D":"####/#.#.","\xB0":".#./#.#/.#.","\xB7":"././#","\u2212":".../.../###","\xF7":".#./.../###/.../.#.","\xB1":".#./###/.#./.../###"},d2={"\u201A":",","\u201E":'"',"\u2032":"'","\u2033":'"',"\u2010":"-","\u2011":"-","\u2012":"-","\u2015":"\u2014","\u2039":"<","\u203A":">","\xAB":"<","\xBB":">","\u2715":"\xD7","\u2716":"\xD7","\u2219":"\xB7","\xB4":"'",\u02BC:"\u2019"};function ac(t,e){t.set(160,{bits:null,w:0,h:0,adv:e,yo:0});for(let[n,r]of Object.entries(d2)){let a=t.get(r.charCodeAt(0));a&&!t.has(n.charCodeAt(0))&&t.set(n.charCodeAt(0),a)}}function oo(t,e=0){let n=t.split("/"),r=0;for(let o of n)o.length>r&&(r=o.length);let a=0;for(;a<n.length-1&&!n[a].includes("#");)a++;let i=n.length-a,s=new Uint8Array(r*i);for(let o=0;o<i;o++){let l=n[a+o];for(let c=0;c<l.length;c++)l.charCodeAt(c)===35&&(s[o*r+c]=1)}return{bits:s,w:r,h:i,adv:r+1,yo:e+a}}function m2(t){let e=t.w+1,n=t.h,r=t.bits,a=new Uint8Array(e*n);for(let i=0;i<n;i++)for(let s=0;s<t.w;s++)r[i*t.w+s]&&(a[i*e+s]=1,a[i*e+s+1]=1);return{bits:a,w:e,h:n,adv:e+1,yo:t.yo}}function io(t,e,n){for(let r of t.split(" "))r.length===2&&n.set(r.charCodeAt(0)<<16|r.charCodeAt(1),e)}var rc="LT LV LY TA AT AV VA AY YA TJ FA PA FJ PJ VJ YJ WA AW T. T, Y. Y, V. V, P. P, F. F, W. W, 7. 7, L' A' 'A /A A\\ T- -T Y- -Y",p2="lt lv ly ta at av va ay ya tj fa pa fj pj Ta Tc Td Te Tg To Tq Ts Va Ya Fa Pa Ty Tu Tr Tm Tn t. t, y. y, v. v, p. p, f. f, r. r,";function x2(){let t=new Map;for(let[n,r]of Object.entries(c2))t.set(n.charCodeAt(0),oo(r));for(let[n,r]of Object.entries(f2))t.set(n.charCodeAt(0),oo(r,2));let e=new Map;return io(rc,-1,e),io(p2,-1,e),io("L'",-2,e),ac(t,4),{name:"ui",height:7,lineHeight:10,space:4,glyphs:t,kern:e,missing:oo("####/#..#/#..#/#..#/#..#/#..#/####"),scale:1}}function y2(t){let e=new Map;for(let[r,a]of t.glyphs)r>=97&&r<=122||e.set(r,m2(a));for(let[r,a]of Object.entries(u2))e.set(r.charCodeAt(0),oo(a));for(let r=97;r<=122;r++)e.set(r,e.get(r-32));let n=new Map;return io(rc,-1,n),io(rc.toLowerCase(),-1,n),ac(e,5),{name:"bold",height:7,lineHeight:11,space:5,glyphs:e,kern:n,missing:oo("#####/#...#/#...#/#...#/#...#/#...#/#####"),scale:1}}function M2(){let t=new Map;for(let[n,r]of Object.entries(h2))t.set(n.charCodeAt(0),oo(r));for(let n=97;n<=122;n++)t.set(n,t.get(n-32));let e=new Map;return io("LT LY LV TA AT TJ",-1,e),io("lt ly lv ta at tj",-1,e),ac(t,3),{name:"tiny",height:5,lineHeight:7,space:3,glyphs:t,kern:e,missing:oo("###/#.#/#.#/#.#/###"),scale:1}}var oc=x2(),hd=y2(oc),dd=M2();fe();function ic(t){return Math.max(1,Math.round(Me(t).k))}var md=new WeakMap;function pd(t,e=ic(t)){let n=Math.max(1,Math.round(e));if(n===1)return t;let r=md.get(t);r||md.set(t,r=new Map);let a=r.get(n);return a||(a={unit:n,base:t,get width(){return Math.floor((t.width??Rn().w)/n)},get height(){return Math.floor((t.height??Rn().h)/n)},rect:(i,s,o,l,c,f)=>t.rect(i*n,s*n,o*n,l*n,c,f),px:(i,s,o,l)=>t.rect(Math.round(i)*n,Math.round(s)*n,n,n,o,l),bitmap:(i,s,o,l,c,f,u,h=1)=>t.bitmap(i,s,o,Math.round(l)*n,Math.round(c)*n,f,u,h*n),clip:(i,s,o,l)=>t.clip(i*n,s*n,o*n,l*n),unclip:()=>t.unclip()},r.set(n,a)),a}var xd=Object.freeze({ink:789518,fill:1842208,fillAlpha:.94,cell:2500139,frame:9211028,frameLo:5921378,inner:1118484,text:14606050,textHi:16777215,textDim:10132130,textOff:6052964,accent:13684952,barFrom:6974066,barTo:11842748,ghost:15790320,keyCap:12895436,keyLip:8026754,keyLegend:1842208});function b2(t={}){let e={...xd,...t},n={window:{fill:e.fill,fillAlpha:e.fillAlpha,frame:e.frame,frameLo:e.frameLo,inner:e.inner,cut:1,ornament:!0,accent:e.accent},tag:{fill:e.fill,fillAlpha:e.fillAlpha,frame:e.frame,frameLo:e.frameLo,inner:null,cut:1},cell:{fill:e.cell,frame:e.frameLo,inner:null,cut:1},strip:{fill:e.fill,fillAlpha:Math.min(e.fillAlpha,.86),frame:e.frame,frameLo:e.frame,inner:null,cut:0},...t.panels??{}};return{...e,font:t.font??oc,fontBold:t.fontBold??hd,fontTiny:t.fontTiny??dd,shadow:t.shadow===void 0?e.ink:t.shadow,panels:n,keyLabels:{left:"\u2190",right:"\u2192",up:"\u2191",down:"\u2193",confirm:"Z",cancel:"X",pause:"ESC",...t.keyLabels??{}},actions:{up:"up",down:"down",left:"left",right:"right",confirm:"confirm",cancel:"cancel",...t.actions??{}},cursor:t.cursor??"\uE002"}}var tS=b2();function Xi(t,e={}){let n=t.split("/"),r=n.length,a=0;for(let o of n)o.length>a&&(a=o.length);let i=new Map;for(let o=0;o<r;o++){let l=n[o];for(let c=0;c<l.length;c++){let f=l[c];if(f==="."||f===" ")continue;let u=i.get(f);u||(u=new Uint8Array(a*r),i.set(f,u)),u[o*a+c]=1}}let s=[];for(let[o,l]of i){let c=e[o]!==void 0?e[o]:e["#"]!==void 0?e["#"]:xd.text;s.push({bits:l,color:c})}return{w:a,h:r,layers:s}}var eS=Object.freeze({heart:Xi(".##.##./#######/#######/.#####./..###../...#..."),diamond:Xi("..#../.###./#####/.###./..#.."),more:Xi("#####/.###./..#.."),cursor:Xi("#.../##../###./####/###./##../#..."),marker:Xi(".###./#####/##.##/#####/.###.")});fe();var sc=new WeakMap;function yd(t){return!!t&&typeof t.startRendering=="function"}function xe(t,e){let n=e.context;if(!yd(n)){t.connect(e);return}let r=sc.get(e);if(!r){sc.set(e,e),t.connect(e);return}let a=n.createGain();a.connect(r),t.connect(a),sc.set(e,a)}var Md=new WeakMap;function gd(t){let e=Md.get(t);if(e)return e;let n=Math.floor(t.sampleRate);e=t.createBuffer(1,n,t.sampleRate);let r=e.getChannelData(0),a=Er(24301);for(let i=0;i<n;i++)r[i]=a()*2-1;return Md.set(t,e),e}function on(t,e,n,r,a,i,s,o,l=.004){let c=t.createOscillator(),f=t.createGain();return c.type=n,c.frequency.setValueAtTime(Math.max(1,a),r),i!==a&&c.frequency.exponentialRampToValueAtTime(Math.max(1,i),r+s),f.gain.setValueAtTime(0,r),f.gain.linearRampToValueAtTime(o,r+l),f.gain.exponentialRampToValueAtTime(8e-4,r+s),xe(c,f),xe(f,e),c.start(r),c.stop(r+s+.02),c}function Dn(t,e,n,r,a,i,s,o,l,c=.003,f=0){let u=t.createBufferSource(),h=t.createBiquadFilter(),m=t.createGain();u.buffer=gd(t),u.loop=!0,h.type=n,h.Q.value=s,h.frequency.setValueAtTime(Math.max(10,a),r),i!==a&&h.frequency.exponentialRampToValueAtTime(Math.max(10,i),r+o),m.gain.setValueAtTime(0,r),m.gain.linearRampToValueAtTime(l,r+c),m.gain.exponentialRampToValueAtTime(8e-4,r+o),xe(u,h),xe(h,m),xe(m,e),u.start(r,f%.9),u.stop(r+o+.02)}var fc={jump(t,e,n,r,a){return on(t,e,"square",n,250*r,540*r,.1,.1*a),on(t,e,"triangle",n,500*r,1080*r,.08,.1*a),.12},land(t,e,n,r,a){return on(t,e,"sine",n,130*r,48*r,.14,.5*a,.002),Dn(t,e,"lowpass",n,900,220,.7,.07,.22*a),.16},land_hard(t,e,n,r,a){return on(t,e,"sine",n,110*r,36*r,.24,.7*a,.002),Dn(t,e,"lowpass",n,1600,180,.7,.16,.4*a),.26},whoosh(t,e,n,r,a){return Dn(t,e,"bandpass",n,700*r,3200*r,1.4,.17,.5*a,.03,.31),.19},hit(t,e,n,r,a){return Dn(t,e,"highpass",n,900,2400,.7,.07,.42*a,.001,.12),on(t,e,"square",n,210*r,80*r,.09,.22*a,.001),on(t,e,"sine",n,95*r,50*r,.12,.4*a,.001),.13},hurt(t,e,n,r,a){let i=on(t,e,"sawtooth",n,330*r,110*r,.28,.2*a,.004),s=t.createOscillator(),o=t.createGain();return s.frequency.value=28,o.gain.value=26,xe(s,o),o.connect(i.frequency),s.start(n),s.stop(n+.3),Dn(t,e,"bandpass",n,1200,400,1,.16,.22*a,.002,.5),.3},pickup(t,e,n,r,a){return on(t,e,"sine",n,1175*r,1175*r,.22,.2*a,.002),on(t,e,"sine",n+.06,1760*r,1760*r,.32,.2*a,.002),on(t,e,"triangle",n+.06,3520*r,3520*r,.14,.05*a,.002),.4},ignite(t,e,n,r,a){return Dn(t,e,"bandpass",n,240,2600,.9,.55,.45*a,.12,.2),on(t,e,"sine",n,196*r,392*r,.7,.22*a,.15),on(t,e,"sine",n+.22,784*r,784*r,.5,.12*a,.01),on(t,e,"sine",n+.3,1175*r,1175*r,.5,.1*a,.01),.85},ui_move(t,e,n,r,a){return on(t,e,"triangle",n,700*r,700*r,.045,.22*a,.002),.06},ui_select(t,e,n,r,a){return on(t,e,"triangle",n,660*r,660*r,.06,.22*a,.002),on(t,e,"triangle",n+.055,990*r,990*r,.12,.22*a,.002),.19},ui_back(t,e,n,r,a){return on(t,e,"triangle",n,560*r,560*r,.06,.2*a,.002),on(t,e,"triangle",n+.055,392*r,392*r,.12,.2*a,.002),.19},dash(t,e,n,r,a){return Dn(t,e,"bandpass",n,500,2600,.8,.2,.5*a,.012,.66),on(t,e,"sawtooth",n,420*r,140*r,.16,.08*a,.004),.22},step(t,e,n,r,a){return Dn(t,e,"lowpass",n,1400*r,500*r,.8,.045,.22*a,.001,.4),.05},blip(t,e,n,r,a){return on(t,e,"square",n,440*r,420*r,.04,.09*a,.002),.05},error(t,e,n,r,a){return on(t,e,"square",n,150*r,140*r,.07,.14*a,.002),on(t,e,"square",n+.1,120*r,110*r,.1,.14*a,.002),.22},death(t,e,n,r,a){return on(t,e,"sawtooth",n,420*r,55*r,.9,.2*a,.006),on(t,e,"sine",n,210*r,40*r,.9,.3*a,.006),Dn(t,e,"lowpass",n,3e3,200,.7,.7,.25*a,.01,.05),.95},splash(t,e,n,r,a){return Dn(t,e,"lowpass",n,3800*r,500*r,.6,.36,.45*a,.006,.77),on(t,e,"sine",n,300*r,90*r,.12,.2*a,.002),.4},growl(t,e,n,r,a){let i=on(t,e,"sawtooth",n,90*r,60*r,.6,.3*a,.05),s=t.createOscillator(),o=t.createGain();return s.frequency.value=17,o.gain.value=14,xe(s,o),o.connect(i.frequency),s.start(n),s.stop(n+.62),Dn(t,e,"lowpass",n,500,260,1,.5,.2*a,.05,.6),.62},explosion(t,e,n,r,a){return Dn(t,e,"lowpass",n,2400*r,120*r,.8,.9,.7*a,.004,.1),on(t,e,"sine",n,90*r,30*r,.7,.8*a,.003),Dn(t,e,"highpass",n,2500,1200,.7,.08,.3*a,.001,.45),.95},generic(t,e,n,r,a){return on(t,e,"sine",n,520*r,480*r,.08,.2*a,.003),.1}},lS=Object.freeze(Object.keys(fc)),wd={land_soft:["land",1],land_heavy:["land_hard",1],double_jump:["jump",1.5],wall_jump:["jump",1.18],swing:["whoosh",1],swish:["whoosh",1.2],throw:["whoosh",1.3],flap:["whoosh",.6],gust:["whoosh",.4],footstep:["step",1],footstep_stone:["step",1.2],footstep_metal:["step",1.6],footstep_wood:["step",1],footstep_soft:["step",.8],footstep_water:["splash",2.2],ladder_step:["step",1.4],break:["hit",.8],smash:["hit",.7],crumble:["hit",.6],coin:["pickup",1.2],save:["pickup",.75],power_on:["ignite",1],power_up:["ignite",1.3],ui_pause:["ui_select",.75],ui_open:["ui_select",1.25],ui_close:["ui_back",1],splash_in:["splash",1],splash_out:["splash",1.3],drip:["pickup",2.2],thunder:["explosion",.5],boom:["explosion",1],roar:["growl",.8],creak:["growl",1.8]};var _2=[[/step|foot/,"step",1],[/jump|bounce|boing|hop/,"jump",1],[/land|thud|drop/,"land",1],[/explo|boom|blast|thunder/,"explosion",1],[/swing|whip|swish|whoosh|throw|gust|flap|puff|vent|slash|swipe/,"whoosh",1],[/hit|smash|break|clank|fire|impact|punch|slam|knock/,"hit",1],[/hurt|pain|damage/,"hurt",1],[/pickup|chime|coin|gem|collect|get|recover|read/,"pickup",1],[/ignite|light|power|burn|activate/,"ignite",1],[/select|confirm|open/,"ui_select",1],[/back|cancel|close/,"ui_back",1],[/^ui|move|tick|hover/,"ui_move",1],[/dash|charge|rush/,"dash",1],[/die|death/,"death",1],[/splash|water|drip|swim/,"splash",1],[/blip|talk|voice/,"blip",1],[/fail|error|deny/,"error",1],[/roar|growl|rumble|creak/,"growl",1]],lc=new Map;function bd(t){let e=lc.get(t);if(e)return e;let n=t.replace(/-/g,"_");if(n!==t)return e=bd(n),lc.set(t,e),e;if(fc[t])e=[t,1];else if(wd[t])e=wd[t];else{for(let[r,a,i]of _2)if(r.test(t)){e=[a,i];break}if(!e){let r=0;for(let a=0;a<t.length;a++)r=r*31+t.charCodeAt(a)>>>0;e=["generic",.7+r%13/12]}}return lc.set(t,e),e}function tl(t,e,n,r){let[a,i]=bd(n),s=r&&r.gain!==void 0?r.gain:1;if(s<=0)return 0;let o=i*(r&&r.pitch!==void 0?r.pitch:1),l=Math.max(t.currentTime,r&&r.when!==void 0?r.when:0)+.001;return fc[a](t,e,l,o,s)}var qi={hum:["lowpass",260,1.2,.14,55,0,0],machine:["lowpass",320,1.5,.18,48,3.3,80],rain:["highpass",2400,.5,.12,0,0,0],wind:["bandpass",520,.8,.16,0,.13,320],water:["lowpass",900,.7,.12,0,.4,260],fire:["bandpass",1300,.6,.1,0,7,500],default:["lowpass",800,.6,.1,0,0,0]},v2=Object.freeze(Object.keys(qi).filter(t=>t!=="default"));function k2(t){if(qi[t])return qi[t];let e=t.replace(/-/g,"_");for(let n of v2)if(e.includes(n))return qi[n];return qi.default}function _d(t,e,n,r){let[a,i,s,o,l,c,f]=k2(n),u=(r&&r.gain!==void 0?r.gain:1)*o,h=t.currentTime+.001,m=t.createBufferSource(),d=t.createBiquadFilter(),g=t.createGain();m.buffer=gd(t),m.loop=!0,d.type=a,d.frequency.value=i,d.Q.value=s,g.gain.setValueAtTime(0,h),g.gain.linearRampToValueAtTime(u,h+.08),xe(m,d),xe(d,g),xe(g,e),m.start(h);let y=null;if(l>0){y=t.createOscillator();let x=t.createGain();y.type="triangle",y.frequency.value=l,x.gain.value=.5,xe(y,x),xe(x,g),y.start(h)}let M=null;if(c>0){M=t.createOscillator();let x=t.createGain();M.frequency.value=c,x.gain.value=f,xe(M,x),x.connect(d.frequency),M.start(h)}let z=!1;return{stop(x=.1){if(z)return;z=!0;let p=t.currentTime;g.gain.cancelScheduledValues(p),g.gain.setTargetAtTime(0,p,Math.max(.005,x/4)),m.stop(p+x+.05),y&&y.stop(p+x+.05),M&&M.stop(p+x+.05)}}}var A2={c:0,d:2,e:4,f:5,g:7,a:9,b:11};function vd(t){if(typeof t=="number")return t;let e=/^([A-Ga-g])([#b]?)(-?\d)$/.exec(String(t).trim());if(!e)throw new Error(`note "${t}" is not a note (C4, F#3, Bb2 or a MIDI number)`);let n=A2[e[1].toLowerCase()]+(e[2]==="#"?1:e[2]==="b"?-1:0);return(Number(e[3])+1)*12+n}var kd=t=>440*Math.pow(2,(vd(t)-69)/12);function ja(t,e,n,r,a,i){let s=t.createGain();return s.gain.setValueAtTime(0,e),s.gain.linearRampToValueAtTime(r,e+n),a>n&&s.gain.setValueAtTime(r,e+a),s.gain.setTargetAtTime(0,Math.max(e+n,e+a),i/4),s}function dr(t,e,n,r,a,i,s=0){let o=t.createOscillator();return o.type=n,o.frequency.setValueAtTime(Math.max(1,r),a),s&&o.detune.setValueAtTime(s,a),xe(o,e),o.start(a),o.stop(i),o}var cc={pluck:{len:.3,play(t,e,n,r,a,i){let o=n+a+.18,l=t.createBiquadFilter();l.type="lowpass",l.Q.value=2,l.frequency.setValueAtTime(Math.min(16e3,r*8),n),l.frequency.exponentialRampToValueAtTime(Math.max(80,r*1.5),n+a+.18);let c=ja(t,n,.004,.16*i,.02,a+.18);return xe(l,c),xe(c,e),dr(t,l,"sawtooth",r,n,o+.05),dr(t,l,"triangle",r*2,n,o+.05),a+.18}},bass:{len:.28,play(t,e,n,r,a,i){let o=n+a+.08,l=t.createBiquadFilter();l.type="lowpass",l.Q.value=4,l.frequency.setValueAtTime(Math.min(4e3,r*6),n),l.frequency.exponentialRampToValueAtTime(Math.max(60,r*2),n+Math.min(.2,a));let c=ja(t,n,.006,.22*i,a,.08);return xe(l,c),xe(c,e),dr(t,l,"sawtooth",r,n,o+.05),dr(t,c,"sine",r/2,n,o+.05),a+.08}},lead:{len:.25,play(t,e,n,r,a,i){let o=n+a+.06,l=ja(t,n,.01,.09*i,a,.06);xe(l,e);let c=dr(t,l,"square",r,n,o+.05),f=t.createOscillator(),u=t.createGain();return f.frequency.value=5.5,u.gain.setValueAtTime(0,n),u.gain.linearRampToValueAtTime(r*.012,n+Math.min(.3,a)),xe(f,u),u.connect(c.frequency),f.start(n),f.stop(o+.05),a+.06}},pad:{len:1.2,play(t,e,n,r,a,i){let o=n+a+.6,l=t.createBiquadFilter();l.type="lowpass",l.Q.value=.7,l.frequency.value=Math.min(6e3,r*3);let c=ja(t,n,Math.min(.35,a*.4),.07*i,a,.6);return xe(l,c),xe(c,e),dr(t,l,"sawtooth",r,n,o+.05,-7),dr(t,l,"sawtooth",r,n,o+.05,7),a+.6}},bell:{len:.1,play(t,e,n,r,a,i){let s=1.4+a,o=n+s,l=ja(t,n,.002,.14*i,.002,s);xe(l,e);let c=ja(t,n,.002,.06*i,.002,s*.4);return xe(c,e),dr(t,l,"sine",r,n,o+.05),dr(t,c,"sine",r*2.76,n,o+.05),s}},organ:{len:.4,play(t,e,n,r,a,i){let o=n+a+.05,l=ja(t,n,.01,.08*i,a,.05);return xe(l,e),dr(t,l,"sine",r,n,o+.05),dr(t,l,"sine",r*2,n,o+.05),dr(t,l,"triangle",r/2,n,o+.05),a+.05}},bowed:{len:.6,play(t,e,n,r,a,i){let o=n+a+.16,l=t.createBiquadFilter();l.type="lowpass",l.Q.value=1.2,l.frequency.value=Math.min(9e3,r*5);let c=t.createBiquadFilter();c.type="peaking",c.frequency.value=900,c.Q.value=1.4,c.gain.value=5;let f=ja(t,n,Math.min(.09,a*.3),.1*i,a,.16);xe(l,c),xe(c,f),xe(f,e);let u=dr(t,l,"sawtooth",r,n,o+.05),h=dr(t,l,"sawtooth",r,n,o+.05,4),m=t.createOscillator(),d=t.createGain();return m.frequency.value=5.2,d.gain.setValueAtTime(0,n),d.gain.setValueAtTime(0,n+Math.min(.15,a*.5)),d.gain.linearRampToValueAtTime(r*.009,n+Math.min(.4,a)),xe(m,d),d.connect(u.frequency),d.connect(h.frequency),m.start(n),m.stop(o+.05),Dn(t,f,"bandpass",n,r*3,r*3,1.5,a+.16*.5,.05,Math.min(.08,a*.3)),a+.16}},kick:{len:.25,play(t,e,n,r,a,i){let s=r>0?r:140;return on(t,e,"sine",n,s,s*.32,a,.75*i,.002),Dn(t,e,"lowpass",n,2400,300,.7,.03,.2*i,.001),a}},snare:{len:.16,play(t,e,n,r,a,i){return Dn(t,e,"bandpass",n,2600,1400,.8,a,.45*i,.001,.4),on(t,e,"triangle",n,r>0?r:200,(r>0?r:200)*.7,a*.6,.25*i,.001),a}},clap:{len:.14,play(t,e,n,r,a,i){let s=r>0?r:1500;for(let o=0;o<3;o++)Dn(t,e,"bandpass",n+o*.011,s,s,1.1,.02,.38*i,.001,.13*o);return Dn(t,e,"bandpass",n+.03,s,s*.7,.9,a,.2*i,.002,.5),a+.03}},hat:{len:.05,play(t,e,n,r,a,i){return Dn(t,e,"highpass",n,r>0?r:7e3,r>0?r:7e3,.9,a,.22*i,.001,.7),a}}},T2=Object.freeze(Object.keys(cc));function Ad(t,e,n,r,a={}){let i=cc[n]??cc.pluck,s=Math.max(t.currentTime,a.when??t.currentTime);return i.play(t,e,s,r,Math.max(.01,a.len??i.len),a.gain??1)}var el=Math.PI/2,S2=1.5;function Po(t,e,n,r,a){if(t.setValueAtTime(r,e),n<=0){t.setValueAtTime(a,e);return}let i=a>r;for(let s=1;s<=8;s++){let o=s/8,l=i?Math.sin(o*el):1-Math.cos(o*el);t.linearRampToValueAtTime(r+(a-r)*l,e+n*o)}}function uc(t,e){let n=e,r=e,a=0,i=0;t.value=e;let s={valueAt(o){if(i<=0||o>=a+i)return r;if(o<=a)return n;let l=(o-a)/i,c=r>n?Math.sin(l*el):1-Math.cos(l*el);return n+(r-n)*c},fade(o,l,c){let f=s.valueAt(l);t.cancelScheduledValues(l),Po(t,l,c,f,o),n=f,r=o,a=l,i=c},get target(){return r}};return s}function hc(t,e,n){let r=e&&n.loopEnd&&n.loopEnd>.1&&n.loopEnd<t?n.loopEnd:t,a=e&&n.loopStart&&n.loopStart>0&&n.loopStart<r-.2?n.loopStart:0,i=e?Math.max(0,Math.min(n.xfade||0,(r-a)/3)):0;return{S:a,E:r,X:i}}function nl(t,e,n,r){let a=t.createGain();xe(a,n);let i=uc(a.gain,0),s=r.rate&&r.rate>0?r.rate:1,o=!!r.loop,l=e.duration,c=r.duration&&r.duration>.05&&r.duration<l?r.duration:l,{S:f,E:u,X:h}=hc(c,o,r),m=(u-h)/s,d=(u-h-f)/s,g=h/s,y=[],M=0,z=!1,x=!1,p=0;function b(T,R,_,G){let I=t.createBufferSource(),B=t.createGain();I.buffer=e,I.playbackRate.value=s,xe(I,B),xe(B,a);let W=1/0;o&&h>0?(R?Po(B.gain,T,g,0,1):B.gain.setValueAtTime(1,T),Po(B.gain,T+G,g,1,0),W=T+G+g+.03,I.start(T,_),I.stop(W)):o?(I.loop=!0,I.loopStart=f,I.loopEnd=u,I.start(T,0)):(I.start(T,0),W=T+l/s+.03),y.push({src:I,g:B,end:W})}return{out:a,fader:i,loop:o,period:d,xfade:g,length:c,stream:!1,get stopped(){return x},done(T){return x?y.length===0||T>y[y.length-1].end:!o&&z&&T>y[0].end},start(T,R,_){z||(z=!0,p=T,i.fade(R,T,_),b(T,!1,0,m),M=T+m)},tick(T){if(!(!z||x)){if(o&&h>0)for(M<T&&(M=T+.02);M-T<S2;)b(M,!0,f,d),M+=d;for(;y.length>1&&y[0].end<T;)y.shift().g.disconnect()}},stop(T,R){if(x)return;x=!0,i.fade(0,T,R);let _=T+R+.05;for(let G of y){try{G.src.stop(_)}catch{}G.end=Math.min(G.end,_)}},dispose(){for(let T of y)T.g.disconnect();y.length=0,a.disconnect()},position(T){if(!z)return 0;let R=T-p;return R<m||d<=0?R*s:f+(R-m)%d*s},pause(){},resume(){}}}var rl=new WeakMap,dc=new WeakMap;function E2(t){let e=rl.get(t),n=e&&e.pop();if(!n){let r=new Audio;r.preload="auto";let a=t.createMediaElementSource(r),i=t.createGain();xe(a,i),n={el:r,src:a,g:i,until:0,resume:!1},dc.set(t,(dc.get(t)||0)+1)}return n.until=0,n.resume=!1,n.g.gain.cancelScheduledValues(t.currentTime),n.g.gain.value=0,n}function z2(t,e){e.el.pause(),e.el.removeAttribute("src");try{e.el.load()}catch{}e.g.disconnect();let n=rl.get(t);n||(n=[],rl.set(t,n)),n.push(e)}function Td(t){let e=rl.get(t);return{made:dc.get(t)||0,idle:e?e.length:0}}function mc(t,e,n,r){let a=t.createGain();xe(a,n);let i=uc(a.gain,0),s=!!r.loop,o=[],l=0,c=!1,f=!1,u=1/0,h=!1,m=!1,d=!1,g=!1,y=!1,M=null;function z(){let B=E2(t);return B.el.src=e,xe(B.g,a),o.push(B),B}function x(B,W){try{Math.abs(B.el.currentTime-W)>.01&&(B.el.currentTime=W)}catch{}let Z=B.el.play();Z&&typeof Z.catch=="function"&&Z.catch(J=>{J&&J.name==="NotAllowedError"&&!d&&!y&&(y=!0,r.onBlocked&&r.onBlocked())})}let p=z(),b=()=>{},w=new Promise(B=>{let W=!1,Z=H=>{W||(W=!0,clearTimeout(q),p.el.removeEventListener("canplay",J),p.el.removeEventListener("error",V),g=!H,B(H))};b=Z;let J=()=>Z(!0),V=()=>Z(!1);p.el.addEventListener("canplay",J),p.el.addEventListener("error",V);let q=setTimeout(()=>Z(!p.el.error),r.timeout||6e3);p.el.readyState>=3&&Z(!0)}),T=()=>r.duration&&r.duration>.05?r.duration:Number.isFinite(p.el.duration)?p.el.duration:0,R=null,_=()=>{if(R)return R;let B=T(),W=hc(B,s,r);return s&&W.X<.05&&(W.X=Math.min(.05,W.E/3)),B>0&&(R=W),W};function G(B){if(m=!1,f||h||d)return;let{S:W,X:Z}=_(),J=o[l],V=o[1-l]||z();V.until=0,x(V,W),V.g.gain.cancelScheduledValues(B),J.g.gain.cancelScheduledValues(B),Po(V.g.gain,B,Z,0,1),Po(J.g.gain,B,Z,1,0),J.until=B+Z+.15,l=o.indexOf(V),I.loops++}let I={out:a,fader:i,loop:s,stream:!0,ready:w,get failed(){return g},loops:0,get stopped(){return f},get elements(){return o.length},done(B){return f?B>u:!s&&c&&p.el.ended},start(B,W,Z){if(!(c||d)&&(c=!0,i.fade(W,B,Z),p.g.gain.setValueAtTime(1,t.currentTime),x(p,0),s)){let J=z(),{S:V}=_();if(V>0)try{J.el.currentTime=V}catch{}}},tick(B){if(!c||f||h||d)return;let W=_();for(let V=0;V<o.length;V++){let q=o[V];if(q.until&&B>q.until){q.until=0,q.el.pause();try{q.el.currentTime=W.S}catch{}}}if(!s||m||W.E<=0)return;let Z=o[l],J=W.E-W.X-Z.el.currentTime;Z.el.ended||J<=.02?G(B):J<.3&&(m=!0,M=setTimeout(()=>{M=null,G(t.currentTime)},J*1e3))},stop(B,W){f||(f=!0,M&&(clearTimeout(M),M=null),i.fade(0,B,W),u=B+W+.1)},dispose(){if(!d){d=!0,f=!0,M&&(clearTimeout(M),M=null),b(!1);for(let B of o)z2(t,B);o.length=0,a.disconnect()}},position(){return c&&o[l]?o[l].el.currentTime:0},pause(){if(!(h||d)){h=!0,M&&(clearTimeout(M),M=null,m=!1);for(let B of o)B.resume=!B.el.paused,B.resume&&B.el.pause()}},resume(){if(!(!h||d)){h=!1;for(let B of o){if(!B.resume)continue;B.resume=!1;let W=B.el.play();W&&typeof W.catch=="function"&&W.catch(()=>{})}}}};return I}var L2=new Set(["play","stinger","duck","stopv","note"]);async function al(t,e){let n=globalThis.OfflineAudioContext;if(typeof n!="function")throw new Error("renderAudioTrace: no OfflineAudioContext (browser only)");let r=e.sampleRate??44100,a=e.from??0,i=Math.max(.05,e.seconds),s=Math.ceil(i*r),o=new n(e.channels??2,s,r),l=sl({context:o,manifest:e.manifestUrl?void 0:e.manifest??{},manifestUrl:e.manifestUrl||void 0,storageKey:null,seed:e.seed,pauseWhenHidden:!1});if(e.volumes)for(let[x,p]of Object.entries(e.volumes))l.setVolume(x,p);await l.unlock(),await l.preloadAsync();let c=128/r,f=new Map;for(let x of t){let p=x.t-a;if(p<0){if(L2.has(x.op)&&p<-.25)continue;p=0}if(p>=i)continue;let b=Math.floor(p/c+1e-6),w=f.get(b);w||(w=[],f.set(b,w)),w.push(x)}let u=Math.max(c,e.tickEvery??.1);for(let x=u;x<i;x+=u){let p=Math.floor(x/c+1e-6);f.has(p)||f.set(p,[])}let h=new Map,m=new Map,d=x=>{let p=x.id;switch(x.op){case"play":{let b=l.play(p,x.o);b&&x.h!==void 0&&m.set(x.h,b);break}case"stopv":l.stop(m.get(x.h)??0,x.a);break;case"loop":h.set(x.h,l.loop(p,x.o));break;case"hstop":h.get(x.h)?.stop(x.a);break;case"hgain":h.get(x.h)?.setGain(x.a,x.b);break;case"hpos":h.get(x.h)?.setPosition(x.a,x.b);break;case"music":p===null?l.stopMusic(x.a):l.playMusic(p,{fade:x.a});break;case"amb":l.playAmbience(p,{fade:x.a});break;case"scene":l.setScene(p,{fade:x.a});break;case"stinger":l.stinger(p,x.o);break;case"note":l.note(p,x.a,x.o);break;case"duck":l.duck(x.a,x.b,x.c,x.d);break;case"lowpass":l.setLowpass(x.a,x.b);break;case"volume":l.setVolume(p,x.a);break;case"muted":l.setMuted(x.a);break;case"listener":l.setListener(x.a,x.b);break;default:break}},g=async()=>{for(let x=0;x<200&&l.stats().queued>0;x++)await new Promise(p=>setTimeout(p,10))},y=[...f.keys()].sort((x,p)=>x-p),M=f.get(0);if(M){for(let x of M)d(x);l.update(),await g()}for(let x of y){if(x===0)continue;let p=f.get(x);o.suspend(x*c).then(async()=>{for(let b of p)d(b);l.update(),await g(),o.resume()})}let z=await o.startRendering();return l.dispose(),z}async function pc(t,e){let n=e.sampleRate??44100,r=e.from??0,a=Math.max(.05,e.seconds),i=Math.max(0,e.pre??2),s=t.loop>0?a/t.loop:0,o=s>0&&Math.abs(s-Math.round(s))<1e-6,l=o?Math.min(e.xfade??.5,a/4):0,c=r-i,f=r+a+l,u=t.events(c,f,c),h=await al(u,{from:0,seconds:f-c,sampleRate:n,manifest:e.manifest,manifestUrl:e.manifestUrl,volumes:e.volumes,seed:e.seed}),m=Math.round(i*n),d=Math.round(a*n),g=Math.round(l*n),y=[];for(let z=0;z<h.numberOfChannels;z++){let x=h.getChannelData(z),p=new Float32Array(d);p.set(x.subarray(m,m+d));for(let b=0;b<g;b++){let w=b/g;p[b]=x[m+b]*w+x[m+d+b]*(1-w)}y.push(p)}return{buffer:{sampleRate:n,numberOfChannels:y.length,length:d,getChannelData:z=>y[z]},seamless:o,xfade:l,events:u.length}}function ol(t){let e=t.numberOfChannels,n=t.length,r=t.sampleRate,a=44+n*e*2,i=new Uint8Array(a),s=new DataView(i.buffer),o=(f,u)=>{for(let h=0;h<u.length;h++)i[f+h]=u.charCodeAt(h)};o(0,"RIFF"),s.setUint32(4,a-8,!0),o(8,"WAVE"),o(12,"fmt "),s.setUint32(16,16,!0),s.setUint16(20,1,!0),s.setUint16(22,e,!0),s.setUint32(24,r,!0),s.setUint32(28,r*e*2,!0),s.setUint16(32,e*2,!0),s.setUint16(34,16,!0),o(36,"data"),s.setUint32(40,n*e*2,!0);let l=[];for(let f=0;f<e;f++)l.push(t.getChannelData(f));let c=44;for(let f=0;f<n;f++)for(let u=0;u<e;u++){let h=Math.max(-1,Math.min(1,l[u][f]));s.setInt16(c,h<0?Math.round(h*32768):Math.round(h*32767),!0),c+=2}return i}function il(t){let e=0,n=0,r=0;for(let a=0;a<t.numberOfChannels;a++){let i=t.getChannelData(a);for(let s=0;s<i.length;s++){let o=Math.abs(i[s]);o>e&&(e=o),n+=o*o,r++}}return{peakDb:e>0?20*Math.log10(e):-1/0,rmsDb:n>0?10*Math.log10(n/r):-1/0}}var wS=1/60;var xc=Object.freeze(["master","music","ambience","sfx","ui"]),F2=Object.freeze({master:1,music:.8,ambience:.8,sfx:1,ui:.9}),ll=24,R2=6,cl=8,I2=12,O2=.5,N2=340,yc=150,Sd=780,Gi=Object.freeze({off:2e4,pause:900,underwater:520}),D2=Object.freeze({music:2,ambience:2}),P2=16,Ed=.15,C2=8,zd=2,U2=Object.freeze(["jump","land","land_*","step*","hit","hit_*","hurt","pickup","ui_*"]),B2=()=>({music:{},ambience:{},sfx:{},scenes:{}}),Ld=Object.freeze({id:"",playing:!1,pending:!1,stop(){},setPosition(){},setGain(){}}),Fd=32,j2=Object.freeze(["x","y","gain","pitch","pan","delay","bus","fadeIn","fade","duck","len"]);function sl(t={}){let e=typeof window<"u"?window:null,n=!!t.context,r=e?e.AudioContext||e.webkitAudioContext:void 0,a=e&&e.location?e.location.search:"",i=!n&&/[?&]mute=1(&|$)/.test(a)||t.muted===!0,s=(n||!!r)&&!i,o=s&&!n&&t.stream!==!1&&!/[?&]audiostream=0(&|$)/.test(a)&&!!e&&typeof e.Audio=="function"&&!!r&&typeof r.prototype.createMediaElementSource=="function",l=t.storageKey===void 0?"pixelcore.audio":t.storageKey,c=new Map,f=new Int16Array(cl+1);for(let[S,D]of Object.entries(t.voiceBudgets??{})){if(c.size>=cl)break;c.set(S,c.size+1),f[c.size]=Math.max(1,D|0)}let u=new Int16Array(cl+1),h=new Array(cl+1).fill(null),m=Er(t.seed===void 0?658704:t.seed),d=(t.sfxCapMB===void 0?P2:t.sfxCapMB)*1048576,g=Object.assign({},F2),y=!1;try{if(l&&e&&e.localStorage){let S=JSON.parse(e.localStorage.getItem(l)||"null");if(S&&typeof S=="object"){for(let D of xc)typeof S[D]=="number"&&(g[D]=Math.min(1,Math.max(0,S[D])));y=!!S.muted}}}catch{}let M=t.manifest?Id(t.manifest).manifest:B2(),z="",x=!!t.manifest,p=null,b,w={},T=null,R=null,_=1,G=null,I=!1,B=null,W=0,Z=0,J=0,V=t.trace===!0||/[?&]audiotrace=1(&|$)/.test(a),q=0,H=0,v=[],A=()=>p?p.currentTime:0;function E(S,D,it,yt,gt,Lt,ae,ie){let le={t:A(),op:S,id:D};if(it){let en={};for(let ln of j2)it[ln]!==void 0&&(en[ln]=it[ln]);le.o=en}yt!==void 0&&(le.h=yt),gt!==void 0&&(le.a=gt),Lt!==void 0&&(le.b=Lt),ae!==void 0&&(le.c=ae),ie!==void 0&&(le.d=ie),v.push(le)}function F(S,D){return{id:D,playing:!1,pending:!1,stop(it=.12){V&&!q&&E("hstop",null,null,S,it)},setPosition(it,yt){V&&!q&&E("hpos",null,null,S,it,yt)},setGain(it,yt=.05){V&&!q&&E("hgain",null,null,S,it,yt)}}}let X=new Map,j=[],P=0,Y=0,k=0,L=1,O=5,$=null,at=0,Mt=0,St=0,Nt=0,It=[],At=[],tt=[];function zt(S){return/^([a-z]+:)?\/\//i.test(S)||S.startsWith("/")||S.startsWith("data:")||S.startsWith("mem:")?S:z+S}function rt(S,D){let it=X.get(S);return it||(it={url:S,kind:D,data:null,buffer:null,fetching:null,decoding:null,failed:!1,used:0,pins:0,bytes:0,core:!1,set:0,hz:0},X.set(S,it)),it}function dt(S){if(S.data)return Promise.resolve(S.data);if(S.failed||typeof fetch!="function")return Promise.resolve(null);if(!S.fetching){let D=typeof performance<"u"?performance.now():0;S.fetching=fetch(S.url).then(it=>it.ok?it.arrayBuffer():null).then(it=>(S.fetching=null,!it||it.byteLength===0?(S.failed=!0,null):(D&&(O+=(performance.now()-D-O)*.25),S.data=it,it)),()=>(S.fetching=null,S.failed=!0,null))}return S.fetching}function vt(S=0){if(n)return p;if(b===void 0){b=null;try{let D=e?e.OfflineAudioContext||e.webkitOfflineAudioContext:void 0;D&&s&&(b=new D(1,1,44100))}catch{b=null}}if(S>0&&S!==44100&&b){let D=kt.get(S);if(D===void 0){D=null;try{D=new b.constructor(1,1,S)}catch{D=null}kt.set(S,D)}if(D)return D}return b||p}let kt=new Map;function $t(S){if(S.used=++J,S.buffer)return Promise.resolve(S.buffer);let D=vt(S.hz);return S.failed||!D?Promise.resolve(null):(S.decoding||(S.decoding=dt(S).then(it=>it?D.decodeAudioData(it.slice(0)).then(yt=>yt,()=>(S.failed=!0,null)):null).then(it=>(S.decoding=null,it&&(S.buffer=it,S.kind==="sfx"?(S.bytes=it.length*it.numberOfChannels*4,Y+=S.bytes,Gt(S)):xt(S.kind)),it))),S.decoding)}function xt(S){if(S==="sfx")return;let D=D2[S];for(;;){let it=0,yt=null;for(let gt of X.values())gt.kind!==S||!gt.buffer||(it++,gt.pins===0&&(!yt||gt.used<yt.used)&&(yt=gt));if(it<=D||!yt)return;yt.buffer=null}}function Gt(S){for(;Y>d;){let D=null,it=!0;for(let yt of X.values()){if(yt.kind!=="sfx"||!yt.buffer||yt.bytes===0||yt.pins>0||yt.core||yt===S)continue;let gt=yt.set===L;(!D||it&&!gt||gt===it&&yt.used<D.used)&&(D=yt,it=gt)}if(!D)return;D.buffer=null,Y-=D.bytes,D.bytes=0,k++}}function K(){for(;P<3&&j.length;){let S=j.shift(),D=X.get(S.url);if(!D||D.buffer||D.failed)continue;P++,(S.decode&&D.kind==="sfx"&&vt()?$t(D):dt(D)).then(()=>{P--,K()})}}function lt(S,D,it=!0){let yt=rt(S,D);if(yt.buffer||yt.failed||yt.data&&(D!=="sfx"||!it))return;let gt=j.find(Lt=>Lt.url===S);gt?gt.decode=gt.decode||it:j.push({url:S,decode:it}),K()}let ht=[],ct=[],ot=new Map,ft=0,mt=new Float64Array(Fd),wt=0,jt=0;function nt(S,D,it,yt){for(let gt=0;gt<it;gt++){let Lt=S.createGain(),ae=typeof S.createStereoPanner=="function"?S.createStereoPanner():null;ae?(xe(Lt,ae),xe(ae,D)):xe(Lt,D),yt.push({gain:Lt,pan:ae,src:null,id:"",start:0,end:0,gen:0,wait:-1,cat:0})}}function Pt(){let S=p,D=S.createDynamicsCompressor();D.threshold.value=-6,D.knee.value=6,D.ratio.value=12,D.attack.value=.003,D.release.value=.15,xe(D,S.destination);for(let it of xc)w[it]=S.createGain();xe(w.master,D),G=S.createBiquadFilter(),G.type="lowpass",G.frequency.value=Gi.off,G.Q.value=.7,xe(G,w.master),xe(w.music,G),xe(w.ambience,G),xe(w.sfx,w.master),xe(w.ui,w.master),T=S.createGain(),xe(T,w.music),R=S.createGain(),xe(R,w.ambience),nt(S,w.sfx,ll,ht),nt(S,w.ui,R2,ct),N(0)}function N(S){if(!p)return;let D=p.currentTime;for(let it of xc){let yt=it==="master"&&y?0:g[it];S<=0?w[it].gain.value=yt:w[it].gain.setTargetAtTime(yt,D,S)}}function U(){try{l&&e&&e.localStorage&&e.localStorage.setItem(l,JSON.stringify(Object.assign({muted:y},g)))}catch{}}function ut(){return p||!s||(p=t.context||new r({latencyHint:"interactive"}),Pt()),p}let Dt=()=>!!p&&(n||p.state==="running");function Et(S){let D=null,it=[],yt=null,gt=null,Lt=1.5,ae=0,ie=null,le=Kt=>M[S][Kt],en=()=>S==="music"?T:R,ln=Kt=>({loop:Kt.loop!==!1,xfade:Kt.loopXfade||0,duration:Kt.duration,loopStart:Kt.loopStart,loopEnd:Kt.loopEnd,onBlocked:Mn});function Mn(){o=!1,yt&&(yt.looper.dispose(),yt=null),D&&D.looper.stream&&(D.looper.dispose(),D=null),ie=null,He()}let Sa=(Kt,Ne)=>{let Ze=X.get(zt(Ne.file));return o&&!!p&&!(Ze&&Ze.buffer)&&Kt!==""};function He(){if(!Dt()||!x)return;let Kt=p;if(D&&D.id===gt)return;if(!gt){ir(Kt.currentTime,Lt);return}let Ne=gt,Ze=le(Ne);if(!Ze){ir(Kt.currentTime,Lt);return}if(ie===Ne)return;ie=Ne;let Ir=++ae,tr=Ze.gain===void 0?1:Ze.gain;if(Sa(Ne,Ze)){let We;yt&&yt.id===Ne?(We=yt.looper,yt=null):We=mc(Kt,zt(Ze.file),en(),ln(Ze)),We.ready.then(Tn=>{if(ie===Ne&&(ie=null),Ir!==ae||gt!==Ne||!p){We.dispose();return}let Hn=p.currentTime,Ar=!!D;if(ir(Hn,Lt),!Tn){We.dispose();return}We.start(Hn+.02,tr,Ar?Lt:Math.min(Lt,.8)),D={id:Ne,looper:We,entry:null}});return}let hn=rt(zt(Ze.file),S);hn.pins++,$t(hn).then(We=>{if(hn.pins--,ie===Ne&&(ie=null),Ir!==ae||gt!==Ne||!p)return;let Tn=p.currentTime,Hn=!!D;if(ir(Tn,Lt),!We)return;let Ar=nl(p,We,en(),ln(Ze));hn.pins++,Ar.start(Tn+.02,tr,Hn?Lt:Math.min(Lt,.8)),D={id:Ne,looper:Ar,entry:hn}})}function ir(Kt,Ne){D&&(D.looper.stop(Kt,Ne),it.push(D),D=null)}return{get id(){return D?D.id:null},get want(){return gt},get streamed(){return!!D&&D.looper.stream},get elements(){let Kt=yt?yt.looper.elements:0;D&&D.looper.stream&&(Kt+=D.looper.elements);for(let Ne of it)Ne.looper.stream&&(Kt+=Ne.looper.elements);return Kt},get loops(){return D&&D.looper.stream?D.looper.loops:0},set(Kt,Ne){gt=Kt,Lt=Ne,He()},apply:He,warm(Kt){if(!Kt||!Dt()||D&&D.id===Kt||ie===Kt||yt&&yt.id===Kt)return;let Ne=le(Kt);!Ne||!Sa(Kt,Ne)||(yt&&yt.looper.dispose(),yt={id:Kt,looper:mc(p,zt(Ne.file),en(),ln(Ne))})},tick(Kt){D&&D.looper.tick(Kt);for(let Ne=it.length-1;Ne>=0;Ne--){let Ze=it[Ne];Ze.looper.done(Kt)&&(Ze.looper.dispose(),Ze.entry&&Ze.entry.pins--,it.splice(Ne,1),xt(S))}},position(Kt){return D?D.looper.position(Kt):0},hold(Kt){D&&(Kt?D.looper.pause():D.looper.resume());for(let Ne of it)Kt?Ne.looper.pause():Ne.looper.resume()},dispose(){D&&D.looper.dispose();for(let Kt of it)Kt.looper.dispose();yt&&yt.looper.dispose(),D=null,yt=null,it.length=0}}}let _t=Et("music"),Ft=Et("ambience"),Rt=null,Bt=2;function qt(S){let D=ot.get(S);return D||(D={last:-1,variant:-1,urls:null,tokens:1e3,tAt:0,loud:0,loudAt:-1,calls:0,starts:0,limited:0},ot.set(S,D)),D}function Qt(S){let D=qt(S);if(D.urls)return D.urls;let it=M.sfx[S];if(!it||!it.files||!it.files.length)return null;if(D.urls=it.files.map(zt),it.hz)for(let yt of D.urls)rt(yt,"sfx").hz=it.hz;return D.urls}function te(S){if(M.sfx[S]||!M.aliases)return S;let D=M.aliases[S];return D===void 0?S:D}let se=null;function ne(S){if(!se){se=new Map;let it=M.sets;if(it)for(let yt of Object.keys(it)){if(yt==="core"||yt==="common")continue;let gt=Vt(it[yt]);for(let Lt of gt)se.has(Lt)||se.set(Lt,gt)}}let D=se.get(S);if(!(!D||t.preloadSfx===!1))for(let it=0;it<D.length;it++)he(D[it],!0,!0)}function Vt(S){let D=[];if(!S)return D;let it=Object.keys(M.sfx);for(let yt of S)if(yt.startsWith("set:")){let gt=M.sets&&M.sets[yt.slice(4)];if(gt&&yt!=="set:core"&&yt!=="set:common")for(let Lt of Vt(gt.filter(ae=>!ae.startsWith("set:"))))D.includes(Lt)||D.push(Lt)}else if(yt.startsWith("category:")){let gt=yt.slice(9);for(let Lt of it)M.sfx[Lt].category===gt&&!D.includes(Lt)&&D.push(Lt)}else if(yt.endsWith("*")){let gt=yt.slice(0,-1);for(let Lt of it)Lt.startsWith(gt)&&!D.includes(Lt)&&D.push(Lt)}else M.sfx[yt]&&!D.includes(yt)&&D.push(yt);return D}function we(){if(!(!s||t.preloadSfx===!1||!x))for(let S of Vt(M.sets&&M.sets.core||U2)){let D=Qt(S);if(D)for(let it of D)rt(it,"sfx").core=!0,lt(it,"sfx")}}function be(S,D){let it=b?44100:p?p.sampleRate:44100,yt=0;for(let gt of X.values())(gt.core||gt.pins>0)&&(yt+=gt.bytes);for(let gt of S){let Lt=Qt(gt),ae=M.sfx[gt];if(Lt){if(Ot(ae)){D&&he(gt,!0,!1);continue}for(let ie=0;ie<Lt.length;ie++){let le=rt(Lt[ie],"sfx");D&&(le.set=L),!le.core&&(yt+=le.bytes||(ae.durations&&ae.durations[ie]?ae.durations[ie]:1)*(ae.hz||it)*4,lt(Lt[ie],"sfx",D&&yt<=d))}}}}function ve(S){let D=M.scenes[S];return Vt(M.sets&&M.sets.common).concat(Vt(D&&D.sfx)).filter((it,yt,gt)=>gt.indexOf(it)===yt)}function Ee(S){if(!s||t.preloadSfx===!1||!x)return;L++,be(ve(S),!0);let D=M.sets;if(D)for(let it of Object.keys(D))it!=="core"&&it!=="common"&&be(Vt(D[it]),!1);Gt(null)}function Ge(S,D){let it=S-W,yt=D-Z;Ae=it/N2,Ae<-1?Ae=-1:Ae>1&&(Ae=1);let gt=Math.sqrt(it*it+yt*yt);if(gt<=yc)me=1;else if(gt>=Sd)me=0;else{let Lt=1-(gt-yc)/(Sd-yc);me=Lt*Lt}}let Ae=0,me=1;function Ce(S,D,it,yt,gt){let Lt=null,ae=null,ie=null,le=null,en=0;u.fill(0),h.fill(null);for(let ln=0;ln<S.length;ln++){let Mn=S[ln];if(Mn.end<=yt){Lt||(Lt=Mn);continue}(!ie||Mn.start<ie.start)&&(ie=Mn),Mn.id===D&&(en++,(!ae||Mn.start<ae.start)&&(ae=Mn)),Mn.cat>0&&Mn.id!==""&&(u[Mn.cat]++,(!h[Mn.cat]||Mn.start<h[Mn.cat].start)&&(h[Mn.cat]=Mn),(!le||Mn.start<le.start)&&(le=Mn))}if(en>=it&&ae&&(ae.cat>0&&(u[ae.cat]--,h[ae.cat]===ae&&(h[ae.cat]=null)),ae===le&&(le=null),Re(ae,yt)),gt>0&&u[gt]>=f[gt]&&h[gt]){let ln=h[gt];ln===le&&(le=null),Re(ln,yt)}if(!Lt&&ie){let ln=le||ie;if(Re(ln,yt),ln.src)try{ln.src.stop(yt)}catch{}Lt=ln}return Lt}function Re(S,D){if(S.gain.gain.cancelScheduledValues(D),S.gain.gain.setTargetAtTime(0,D,.006),S.src)try{S.src.stop(D+.04)}catch{}S.end=D+.04,S.wait=-1,S.id=""}function Wt(S,D,it,yt){let Lt=p.createBufferSource();Lt.buffer=D,Lt.playbackRate.value=yt,xe(Lt,S.gain),Lt.start(it),S.src=Lt,S.end=it+D.duration/yt+.02}let Fe=(S,D)=>{S.length<40&&!S.includes(D)&&S.push(D)},et=new Map,Ot=S=>!!S&&S.stream===!0&&o&&!!p;function Ht(S,D){let it=et.get(S);if(!it){let yt=p,gt=new Audio;gt.preload="auto",gt.preservesPitch=!1,gt.src=zt(D.files[0]);let Lt=yt.createMediaElementSource(gt),ae=yt.createGain(),ie=typeof yt.createStereoPanner=="function"?yt.createStereoPanner():null;xe(Lt,ae),ie?(xe(ae,ie),xe(ie,w.sfx)):xe(ae,w.sfx),it={el:gt,src:Lt,g:ae,pan:ie},et.set(S,it)}return it}function Zt(S,D,it,yt,gt,Lt){let ae=Ht(S,D);ae.g.gain.cancelScheduledValues(Lt),ae.g.gain.setValueAtTime(it,Lt),ae.pan&&ae.pan.pan.setValueAtTime(yt,Lt);try{ae.el.currentTime=0}catch{}ae.el.playbackRate=gt;let ie=ae.el.play();ie&&typeof ie.catch=="function"&&ie.catch(le=>{if(!le||le.name==="AbortError")return;D.stream=!1,Jt++;let en=ot.get(S);en&&(en.last=-1,en.tokens+=1),fl.gain=it/(D.gain!==void 0?D.gain:1),fl.pan=yt,fl.pitch=gt,ue(S,fl)})}let Jt=0;function he(S,D,it){let yt=M.sfx[S];if(Ot(yt)){D&&Dt()&&Ht(S,yt);return}let gt=Qt(S);if(gt)for(let Lt=0;Lt<gt.length;Lt++)it&&(rt(gt[Lt],"sfx").set=L),lt(gt[Lt],"sfx",D)}function ue(S,D){let it=++H;V&&!q&&E("play",S,D,it);let yt=Yt(S,D);return yt&&V&&ye.set(yt,it),yt}let ye=new Map;function Yt(S,D){if(!Dt())return 0;let it=p,yt=it.currentTime;M.sfx[S]===void 0&&(S=te(S));let gt=M.sfx[S],Lt=qt(S);Lt.calls++;let ae=gt&&gt.cooldown!==void 0?gt.cooldown:.02;if(yt-Lt.last<ae)return Lt.limited++,ft++,0;let ie=D&&D.pan!==void 0?D.pan:0,le=1;if(D&&D.x!==void 0&&D.y!==void 0&&(Ge(D.x,D.y),ie=Ae,le=me,le<=.002))return 0;let en=gt&&gt.rate!==void 0?gt.rate:I2;if(en>0){let hn=gt&&gt.burst!==void 0?gt.burst:en<6?2:3,We=Lt.tokens+(yt-Lt.tAt)*en;We>hn&&(We=hn);let Tn=(D&&D.gain!==void 0?D.gain:1)*le;if(yt-Lt.loudAt>.6&&(Lt.loud=0),Lt.tokens=We,Lt.tAt=yt,We<1||We<2&&Tn<Lt.loud*O2)return Lt.limited++,ft++,0;Lt.tokens=We-1,Tn>=Lt.loud&&(Lt.loud=Tn,Lt.loudAt=yt)}if(Ot(gt)){Lt.last=yt,Lt.starts++;let hn=(gt.gain!==void 0?gt.gain:1)*(D&&D.gain!==void 0?D.gain:1)*le,We=D&&D.pitch!==void 0?D.pitch:1;return gt.pitchVar&&(We*=1+(m()*2-1)*gt.pitchVar),hn*=1+(m()*2-1)*(gt.gainVar!==void 0?gt.gainVar:.05),Zt(S,gt,hn,ie,We,yt),0}let Mn=D&&D.bus==="ui"||gt&&gt.bus==="ui"||(!D||!D.bus)&&S.startsWith("ui_")?ct:ht,Sa=gt&&gt.category?c.get(gt.category)??0:0,He=Ce(Mn,S,gt&&gt.max!==void 0?gt.max:3,yt,Sa);if(!He)return 0;Lt.last=yt,Lt.starts++;let ir=yt+(D&&D.delay?D.delay:0),Kt=(gt&&gt.gain!==void 0?gt.gain:1)*(D&&D.gain!==void 0?D.gain:1)*le,Ne=D&&D.pitch!==void 0?D.pitch:1;gt&&gt.pitchVar&&(Ne*=1+(m()*2-1)*gt.pitchVar),Kt*=1+(m()*2-1)*(gt&&gt.gainVar!==void 0?gt.gainVar:.05);let Ze=null,Ir=null,tr=Qt(S);if(tr){let hn=tr.length===1?0:Math.floor(m()*tr.length);tr.length>1&&hn===Lt.variant&&(hn=(hn+1)%tr.length);let We=rt(tr[hn],"sfx");if(We.buffer)Ze=We.buffer,We.used=++J;else if(!We.failed){for(let Hn=0;Hn<tr.length&&!Ze;Hn++){let Ar=X.get(tr[Hn]);Ar&&Ar.buffer&&(Ze=Ar.buffer,Ar.used=++J,hn=Hn)}ne(S);let Tn=$t(We);!Ze&&!n&&(We.data||O<60)&&(Ir=Tn)}Lt.variant=hn,gt.gains&&gt.gains[hn]!==void 0&&(Kt*=gt.gains[hn])}else gt||Fe(It,S);if(He.gen++,He.id=S,He.start=yt,He.wait=-1,He.cat=Sa,He.gain.gain.cancelScheduledValues(yt),He.gain.gain.setValueAtTime(Kt,yt),He.pan&&He.pan.pan.setValueAtTime(ie,yt),Ze)Wt(He,Ze,ir,Ne);else if(Ir){let hn=He.gen;He.src=null,He.wait=hn,He.end=ir+Ed+.05,at++,Fe(At,S),Ir.then(We=>{if(!p||He.wait!==hn||He.gen!==hn)return;He.wait=-1;let Tn=p.currentTime,Hn=Tn-yt;We&&Hn<=Ed?(Wt(He,We,Math.max(ir,Tn),Ne),Hn*1e3>Mt&&(Mt=Hn*1e3)):We?(Nt++,He.end=Tn):(St++,Fe(tt,S),He.end=Tn+tl(p,He.gain,S,{pitch:Ne,when:Math.max(ir,Tn)})+.03)})}else He.src=null,St++,Fe(tt,S),He.end=ir+tl(it,He.gain,S,{pitch:Ne,when:ir})+.03;return((Mn===ct?ll:0)+Mn.indexOf(He)+1)*65536+(He.gen&65535)}function $e(S,D=.03){if(V&&!q&&S&&E("stopv",null,null,ye.get(S)??0,D),!p||!S)return;let it=Math.floor(S/65536)-1,yt=S&65535,gt=it<ll?ht[it]:ct[it-ll];if(!gt||(gt.gen&65535)!==yt)return;let Lt=p.currentTime;if(!(gt.end<=Lt)){if(gt.wait=-1,gt.gain.gain.cancelScheduledValues(Lt),gt.gain.gain.setTargetAtTime(0,Lt,Math.max(.004,D/4)),gt.src)try{gt.src.stop(Lt+D+.02)}catch{}gt.end=Lt+D+.02}}let ce=[];function mn(S){let D=0;for(let it=0;it<ce.length;it++)ce[it].id===S&&ce[it].playing&&D++;return D>zd?Math.sqrt(zd/D):1}function Be(S,D){if(!S._node||!p)return;let it=0,yt=1;S._pos&&(Ge(S._x,S._y),it=Ae,yt=me);let gt=p.currentTime;S._node.gain.setTargetAtTime(S._base*S._gain*yt*mn(S.id),gt,D),S._pan&&S._pan.pan.setTargetAtTime(it,gt,D)}function oe(S){for(let D=0;D<ce.length;D++)ce[D].id===S&&ce[D].playing&&Be(ce[D],.05)}function Ut(S,D){let it=++H;if(V&&!q&&E("loop",S,D,it),!s)return V?F(it,S):Ld;x&&M.sfx[S]===void 0&&(S=te(S));let yt=M.sfx[S],gt=0;for(let ae=0;ae<ce.length;ae++)ce[ae].id===S&&ce[ae].playing&&gt++;if(gt>=(yt&&yt.maxLoops!==void 0?yt.maxLoops:C2))return V?F(it,S):Ld;let Lt={id:S,playing:!0,pending:!0,_x:D&&D.x!==void 0?D.x:0,_y:D&&D.y!==void 0?D.y:0,_pos:!!(D&&D.x!==void 0&&D.y!==void 0),_gain:D&&D.gain!==void 0?D.gain:1,_base:1,_pitch:D&&D.pitch!==void 0?D.pitch:1,_fadeIn:D&&D.fadeIn!==void 0?D.fadeIn:.08,_node:null,_pan:null,_looper:null,_synth:null,_stopAt:1/0,_serial:it,stop(ae=.12){if(V&&!q&&E("hstop",null,null,it,ae),!Lt.playing)return;if(Lt.playing=!1,!p||!Lt._node){Lt._stopAt=-1;return}let ie=p.currentTime;Lt._looper&&Lt._looper.stop(ie,ae),Lt._synth&&Lt._synth.stop(ae),Lt._stopAt=ie+ae+.1,oe(Lt.id)},setPosition(ae,ie){V&&!q&&E("hpos",null,null,it,ae,ie),Lt._x=ae,Lt._y=ie,Lt._pos=!0,Be(Lt,.03)},setGain(ae,ie=.05){V&&!q&&E("hgain",null,null,it,ae,ie),Lt._gain=ae,Be(Lt,Math.max(.005,ie/3))}};return ce.push(Lt),Dt()&&Te(Lt),Lt}function Te(S){let D=p;M.sfx[S.id]===void 0&&(S.id=te(S.id));let it=S.id,yt=M.sfx[it];S.pending=!1,S._base=yt&&yt.gain!==void 0?yt.gain:1;let gt=D.createGain(),Lt=typeof D.createStereoPanner=="function"?D.createStereoPanner():null;Lt?(xe(gt,Lt),xe(Lt,w.sfx)):xe(gt,w.sfx),S._node=gt,S._pan=Lt,gt.gain.value=0,Be(S,.005),mn(it)<1&&oe(it);let ae=Qt(it),ie=le=>{if(!(!S.playing||!p||!S._node))if(le){let en=yt&&yt.loopXfade!==void 0?yt.loopXfade:0;S._looper=nl(p,le,S._node,{loop:!0,xfade:en,rate:S._pitch}),S._looper.start(p.currentTime+.01,1,S._fadeIn)}else yt||Fe(It,it),St++,Fe(tt,it),S._synth=_d(p,S._node,it,{gain:1})};if(ae){let le=rt(ae[0],"sfx");le.buffer?(le.used=++J,ie(le.buffer)):(ne(it),$t(le).then(ie))}else ie(null)}let re=new Map,sn=new Map;function An(S,D){let it=sn.get(S);if(!it){let yt=p,gt=new Audio;gt.preload="auto",gt.src=zt(D.file);let Lt=yt.createMediaElementSource(gt),ae=yt.createGain();xe(Lt,ae),xe(ae,w.music),it={el:gt,src:Lt,g:ae},sn.set(S,it)}return it}function Pn(){if(!(!o||!Dt()||!x))for(let S of Object.keys(M.music)){let D=M.music[S];D.loop===!1&&An(S,D)}}function Gn(){if(!p)return;let S=p.currentTime;_t.tick(S),Ft.tick(S);let D=_t.want,it=D?M.music[D]:void 0,yt=it&&it.duckAmbience!==void 0?it.duckAmbience:1;yt!==_&&R&&(R.gain.cancelScheduledValues(S),R.gain.setTargetAtTime(yt,S,yt<_?.2:.5),_=yt);for(let gt=ce.length-1;gt>=0;gt--){let Lt=ce[gt];Lt._looper&&Lt._looper.tick(S),S>Lt._stopAt&&(Lt._looper&&Lt._looper.dispose(),Lt._node&&Lt._node.disconnect(),Lt._pan&&Lt._pan.disconnect(),Lt._node=null,Lt._pan=null,Lt._looper=null,Lt._synth=null,ce.splice(gt,1))}for(let gt=yn.length-1;gt>=0;gt--)yn[gt].done(S)&&(yn[gt].dispose(),yn.splice(gt,1))}let yn=[];function _n(){if(!I){I=!0,Ie.unlocked=!0,$n(),!n&&!B&&(B=setInterval(Gn,120)),un(),we();for(let S=0;S<ce.length;S++)ce[S].pending&&ce[S].playing&&Te(ce[S])}}function un(){if(x){if(Rt!==null){let S=M.scenes[Rt];S&&(_t.set(S.music||null,Bt),Ft.set(S.ambience||null,Bt)),Rt=null,Pn()}_t.apply(),Ft.apply()}}function Jn(){let S=ut();if(!S)return Promise.resolve(!1);if(n)return _n(),Promise.resolve(!0);let D=S;return D.state==="running"?(_n(),Promise.resolve(!0)):D.resume().then(()=>(D.state==="running"&&_n(),D.state==="running"),()=>!1)}let Cn=["pointerdown","keydown","touchend"],Ga=()=>{Jn()},Ta=!1;function lo(){if(!(!e||!s||n||Ta)){Ta=!0;for(let S of Cn)e.addEventListener(S,Ga,{capture:!0,passive:!0})}}function $n(){if(!(!e||!Ta)){Ta=!1;for(let S of Cn)e.removeEventListener(S,Ga,{capture:!0})}}lo();let or=!1;e&&s&&!n&&t.pauseWhenHidden!==!1&&e.document&&e.document.addEventListener("visibilitychange",()=>{let S=p;!S||!I||(e.document.hidden?S.state==="running"&&(or=!0,_t.hold(!0),Ft.hold(!0),S.suspend()):or&&(or=!1,S.resume(),_t.hold(!1),Ft.hold(!1)))});function Xe(){x=!0,ot.clear(),se=null,we(),$!==null&&Ee($),I&&un()}let Se;if(t.manifest)z=t.manifestUrl?t.manifestUrl.replace(/[^/]*$/,""):"",Se=Promise.resolve();else if(!s||typeof fetch!="function"||!t.manifestUrl)x=!0,Se=Promise.resolve();else{let S=t.manifestUrl;z=S.replace(/[^/]*$/,""),Se=fetch(S).then(D=>D.ok?D.json():null).then(D=>{D&&typeof D=="object"&&(M=Id(D).manifest,Ie.manifest=M)},()=>{}).then(Xe)}let Ie={enabled:s,unlocked:!1,ready:Se,manifest:M,manifestUrl:t.manifestUrl??"",seed:t.seed===void 0?658704:t.seed,get context(){return p},unlock:Jn,trace(S=!0){V=!!S,S&&(v=[])},get tracing(){return V},traceEvents(){return v},setClock(S){A=S},async preloadAsync(S){if(!s)return;await Se;let D=S?Vt(S):Object.keys(M.sfx),it=[];for(let yt of D){let gt=Qt(yt);if(gt)for(let Lt of gt)it.push($t(rt(Lt,"sfx")))}await Promise.all(it)},update:Gn,setVolume(S,D){V&&!q&&E("volume",S,null,void 0,D),S in g&&(g[S]=Math.min(1,Math.max(0,D)),N(.02),U())},getVolume(S){return g[S]===void 0?0:g[S]},setMuted(S){V&&!q&&E("muted",null,null,void 0,!!S),y=!!S,N(.02),U()},get muted(){return y||!s},setListener(S,D){if(!(S===W&&D===Z)){V&&!q&&E("listener",null,null,void 0,S,D),W=S,Z=D;for(let it=0;it<ce.length;it++)ce[it]._pos&&ce[it].playing&&Be(ce[it],.04)}},play:ue,stop:$e,loop:Ut,sfxLoop(S){if(!S||typeof S.id!="string")return null;let D=S.key===void 0?S.id:String(S.key),it=re.get(D);if(S.on===!1)return it&&(it.stop(S.fade===void 0?.15:S.fade),re.delete(D)),null;if(it&&it.playing&&(it.id===S.id||it.id===te(S.id)))return S.x!==void 0&&S.y!==void 0&&it.setPosition(S.x,S.y),S.gain!==void 0&&it.setGain(S.gain),it;it&&(it.stop(.1),re.delete(D));let yt=Ut(S.id,S);return yt.playing&&re.set(D,yt),yt},sfxLoopOn(S){let D=re.get(String(S));return!!D&&D.playing},stopLoops(S=.1){for(let D of re.values())D.stop(S);re.clear()},ui(S,D=1){return Rd.gain=D,ue(S,Rd)},playMusic(S,D){let it=D&&D.fade!==void 0?D.fade:1.5;V&&!q&&E("music",S,null,void 0,it),_t.set(S,it)},stopMusic(S=1.5){V&&!q&&E("music",null,null,void 0,S),_t.set(null,S)},playAmbience(S,D){let it=D&&D.fade!==void 0?D.fade:2;V&&!q&&E("amb",S,null,void 0,it),Ft.set(S,it)},setScene(S,D){Bt=D&&D.fade!==void 0?D.fade:2,V&&!q&&E("scene",S,null,void 0,Bt),Rt=S,$!==S&&($=S,Ee(S)),Ie.preloadScene(S),Dt()&&un()},preloadScene(S){if(!s||!x)return;let D=M.scenes[S];D&&(o?(_t.warm(D.music),Ft.warm(D.ambience)):(D.music&&M.music[D.music]&&lt(zt(M.music[D.music].file),"music"),D.ambience&&M.ambience[D.ambience]&&lt(zt(M.ambience[D.ambience].file),"ambience")),S!==$&&t.preloadSfx!==!1&&be(ve(S),!1))},preload(S){if(!(!s||!x))for(let D of Vt(S))he(D,!0,!0)},stinger(S,D){if(V&&!q&&E("stinger",S,D),!!Dt()){q++;try{Ie._stinger(S,D)}finally{q--}}},_stinger(S,D){let it=p;!M.music[S]&&M.aliases&&M.aliases[S]&&(S=M.aliases[S]);let yt=M.music[S],gt=D&&D.duck!==void 0?D.duck:.3,Lt=(D&&D.gain!==void 0?D.gain:1)*(yt&&yt.gain!==void 0?yt.gain:1);if(!yt){Ie.duck(gt,.8),ue(S,X2);return}let ae=()=>{let le=rt(zt(yt.file),"sfx");$t(le).then(en=>{if(!p)return;if(!en){Ie.duck(gt,.8),tl(it,w.music,"pickup",{gain:Lt});return}let ln=nl(p,en,w.music,{loop:!1});ln.start(p.currentTime+.01,Lt,0),yn.push(ln),Ie.duck(gt,Math.max(.3,en.duration-.6))})},ie=X.get(zt(yt.file));if(o&&!(ie&&ie.buffer)){let le=An(S,yt);le.g.gain.cancelScheduledValues(it.currentTime),le.g.gain.setValueAtTime(Lt,it.currentTime);try{le.el.currentTime=0}catch{}let en=le.el.play();en&&typeof en.catch=="function"&&en.catch(ln=>{!ln||ln.name==="AbortError"||(ln.name==="NotAllowedError"&&(o=!1),ae())}),Ie.duck(gt,Math.max(.3,(yt.duration||3)-.6));return}ae()},duck(S=.35,D=1,it=.08,yt=.9){if(V&&!q&&E("duck",null,null,void 0,S,D,it,yt),!p||!T)return;let gt=p.currentTime,Lt=T.gain;Lt.cancelScheduledValues(gt),Lt.setTargetAtTime(S,gt,it/3),Lt.setTargetAtTime(1,gt+it+D,yt/3)},setLowpass(S,D=.25){if(V&&!q&&E("lowpass",null,null,void 0,S,D),!p||!G)return;let it=typeof S=="number"?S:S===!0?Gi.pause:S===!1?Gi.off:Gi[S]||Gi.off,yt=p.currentTime;G.frequency.cancelScheduledValues(yt),G.frequency.setTargetAtTime(it,yt,Math.max(.005,D/3)),G.Q.setTargetAtTime(S==="underwater"?1.6:.7,yt,.05)},registerBuffer(S,D,it="sfx"){let yt=rt(zt(S),it);yt.buffer=D,yt.failed=!1,yt.pins++},stats(){let S=0,D=0,it=0,yt=0,gt=0;for(let le of X.values())le.buffer&&(S++,it+=le.buffer.length*le.buffer.numberOfChannels*4,le.core&&(yt+=le.bytes)),le.data&&(gt+=le.data.byteLength),le.failed&&D++;let Lt=p?p.currentTime:0,ae=0;for(let le of ht)le.end>Lt&&ae++;for(let le of ct)le.end>Lt&&ae++;let ie=le=>Math.round(le/1048576*10)/10;return{enabled:s,unlocked:I,state:p?p.state:"none",time:Lt,music:_t.id,musicWanted:_t.want,ambience:Ft.id,ambienceWanted:Ft.want,musicPos:_t.position(Lt),voices:ae,loops:ce.length,files:X.size,decoded:S,failed:D,queued:j.length+P,decodedMB:ie(it),sfxIds:Object.keys(M.sfx).length,musicIds:Object.keys(M.music).length,sfxMB:ie(Y),capMB:ie(d),coreMB:ie(yt),compressedMB:ie(gt),evictions:k,streaming:o,musicStreamed:_t.streamed,ambienceStreamed:Ft.streamed,streams:_t.elements+Ft.elements+sn.size+et.size,musicLoops:_t.loops,sfxStreams:et.size,streamFallbacks:Jt,decks:p?Td(p).made:0,scene:$,ambienceDuck:_,deferred:at,lateMaxMs:Math.round(Mt*10)/10,lateIds:At.slice(),dropped:Nt,fallbacks:St,fallbackIds:tt.slice(),missing:It.slice(),limited:ft,notesPlayed:wt,notesDropped:jt}},note(S,D,it){if(V&&!q&&E("note",S,it,void 0,D),!Dt())return 0;let yt=p,gt=yt.currentTime+(it&&it.delay?Math.max(0,it.delay):0),Lt=-1;for(let ie=0;ie<Fd;ie++)if(mt[ie]<=gt){Lt=ie;break}if(Lt<0)return jt++,0;let ae=Ad(yt,T??w.music,S,D===0?0:kd(D),{len:it&&it.len,gain:it&&it.gain!==void 0?it.gain:1,when:gt});return mt[Lt]=gt+ae,wt++,ae},idStats(S){let D=ot.get(S);return D?{calls:D.calls,starts:D.starts,limited:D.limited}:{calls:0,starts:0,limited:0}},dispose(){B&&(clearInterval(B),B=null),$n(),_t.dispose(),Ft.dispose();for(let S of sn.values()){S.el.pause(),S.el.removeAttribute("src");try{S.el.load()}catch{}S.src.disconnect(),S.g.disconnect()}for(let S of et.values()){S.el.pause(),S.el.removeAttribute("src");try{S.el.load()}catch{}S.src.disconnect(),S.g.disconnect(),S.pan&&S.pan.disconnect()}if(sn.clear(),et.clear(),re.clear(),p&&!n){let S=p;S.state!=="closed"&&S.close()}p=null}};return t.manifest&&we(),Ie}var Rd={bus:"ui",gain:1},X2={gain:1},fl={gain:1,pan:0,pitch:1};function Id(t){let e=[],n=[],r={music:{},ambience:{},sfx:{},scenes:{}};if(!t||typeof t!="object")return e.push("manifest is not an object"),{manifest:r,errors:e,warnings:n};let a=o=>typeof o=="number"&&Number.isFinite(o);for(let o of["music","ambience"]){let l=t[o]||{};for(let c of Object.keys(l)){let f=l[c];if(!f||typeof f.file!="string"||!f.file){e.push(`${o}.${c}: needs a "file"`);continue}for(let u of["duration","loopXfade","loopStart","loopEnd","gain","duckAmbience"])f[u]!==void 0&&!a(f[u])&&e.push(`${o}.${c}.${u}: not a number`);a(f.loopStart)&&a(f.loopEnd)&&f.loopEnd<=f.loopStart&&e.push(`${o}.${c}: loopEnd <= loopStart`),r[o][c]={...f}}}let i=t.sfx||{};for(let o of Object.keys(i)){let l=i[o];if(!l||!Array.isArray(l.files)||!l.files.length||!l.files.every(c=>typeof c=="string"&&c)){e.push(`sfx.${o}: needs "files": [non-empty strings]`);continue}for(let c of["gain","pitchVar","gainVar","max","cooldown","rate","burst","maxLoops","loopXfade","hz"])l[c]!==void 0&&!a(l[c])&&e.push(`sfx.${o}.${c}: not a number`);l.gains!==void 0&&(!Array.isArray(l.gains)||l.gains.length!==l.files.length)&&n.push(`sfx.${o}.gains: length differs from files`),r.sfx[o]={...l}}if(t.sets&&typeof t.sets=="object"){let o={};for(let l of Object.keys(t.sets)){let c=t.sets[l];if(!Array.isArray(c)){e.push(`sets.${l}: not a list`);continue}o[l]=c.filter(f=>typeof f=="string");for(let f of o[l])Od(r,f,t.sets)||n.push(`sets.${l}: "${f}" matches no sfx`)}r.sets=o}let s=t.scenes||{};for(let o of Object.keys(s)){let l=s[o]||{};l.music&&!r.music[l.music]&&n.push(`scenes.${o}.music: no music "${l.music}"`),l.ambience&&!r.ambience[l.ambience]&&n.push(`scenes.${o}.ambience: no ambience "${l.ambience}"`);let c=Array.isArray(l.sfx)?l.sfx.filter(f=>typeof f=="string"):[];for(let f of c)Od(r,f,t.sets)||n.push(`scenes.${o}.sfx: "${f}" matches no sfx`);r.scenes[o]={music:l.music,ambience:l.ambience,sfx:c}}if(t.aliases&&typeof t.aliases=="object"){let o={};for(let l of Object.keys(t.aliases)){let c=t.aliases[l];if(typeof c!="string"||!r.sfx[c]){n.push(`aliases.${l}: no sfx "${c}"`);continue}o[l]=c}r.aliases=o}return t.meta&&typeof t.meta=="object"&&(r.meta={...t.meta}),{manifest:r,errors:e,warnings:n}}function Od(t,e,n){let r=Object.keys(t.sfx);if(e.startsWith("set:"))return!!(n&&n[e.slice(4)]);if(e.startsWith("category:")){let a=e.slice(9);return r.some(i=>t.sfx[i].category===a)}if(e.endsWith("*")){let a=e.slice(0,-1);return r.some(i=>i.startsWith(a))}return!!t.sfx[e]}fe();var ul=1<<20,Xa=t=>Math.round(t*10)/10;function $i(t,e=0,n=new Set){if(t===null||typeof t!="object")return typeof t=="function"?void 0:typeof t=="number"&&!Number.isFinite(t)?String(t):t;if(n.has(t)||e>6)return"[\u2026]";if(n.add(t),ArrayBuffer.isView(t))return Array.from(t).slice(0,256);if(Array.isArray(t))return t.slice(0,256).map(a=>$i(a,e+1,n));let r={};for(let a of Object.keys(t)){let i=$i(t[a],e+1,n);i!==void 0&&(r[a]=i)}return r}function Nd(t,e={}){let n=e.target??globalThis,r=e.name??"__px",a=null,i=()=>{let l=t.stack||[];for(let c=l.length-1;c>=0;c--)if(l[c].scene&&l[c].scene.score)return l[c].scene.score;return null},s=()=>({frame:t.loop.frame,tick:t.tick,sceneTick:t.sceneTick,scene:t.sceneName,fps:Math.round(t.fps*10)/10,paused:t.loop.paused}),o={get ready(){return!!t.ready},set ready(l){t.ready=l},stats(){return{...t.renderer&&t.renderer.stats?t.renderer.stats:{},...s(),enterMs:Xa(t.enterMs||0),bake:t.bake?{totalMs:Xa(t.bake.totalMs),msPerScreen:Xa(t.bake.msPerScreen)}:null}},state(){let l=t.scene,c=t.camera,f={...s(),time:t.renderer&&Number.isFinite(t.renderer.time)?t.renderer.time:t.tick/60,cam:c?{x:c.x,y:c.y}:null};return l&&typeof l.inspect=="function"&&Object.assign(f,$i(l.inspect(t))),f},boxes(){let l=t.scene,c=t.camera||{x:0,y:0};return!l||typeof l.boxes!="function"?[]:(l.boxes(t)||[]).map(f=>({name:String(f.name),x:+f.x,y:+f.y,w:+f.w,h:+f.h,vx:Math.round(+f.x-Math.floor(c.x)),vy:Math.round(+f.y-Math.floor(c.y)),...f.role?{role:String(f.role)}:null,...f.state?{state:String(f.state)}:null}))},figures(){let l=t.renderer;if(!l||typeof l.capture!="function")return null;let c=-1/0,f=[];for(let d of ji())Bi(d.name)&&d.t>c&&(c=d.t);for(let d of ji())Bi(d.name)&&d.t===c&&f.push(d.name);if(!f.length)return null;t.loop.step(0);let u=t.camera||{x:0,y:0},h=t.scene,m={};if(h&&typeof h.boxes=="function")for(let d of h.boxes(t)||[])d&&d.role&&(m[String(d.name)]=String(d.role));return $i(fd(l.capture("final"),{camX:u.x,camY:u.y,names:f,roles:m}))},bake(){return t.bake?{...t.bake,totalMs:Xa(t.bake.totalMs),msPerScreen:Xa(t.bake.msPerScreen),enterMs:Xa(t.enterMs||0),stages:t.bake.stages.map(l=>({name:l.name,ms:Xa(l.ms)}))}:t.enterMs?{scene:t.sceneName,enterMs:Xa(t.enterMs),stages:[],totalMs:0,msPerScreen:0,warnings:[]}:null},step(l=1){return t.loop.pause(!0),typeof t.releaseTime=="function"?t.releaseTime():t.timeOverride=null,t.loop.step(Math.max(0,l|0)),s()},pause(l=!0){return!l&&typeof t.releaseTime=="function"&&t.releaseTime(),t.loop.pause(!!l),t.loop.paused},async time(l){return await t.seek(Number(l)||0),s()},set(l){let c={};for(let u of Object.keys(l||{})){let h=l[u];u==="cam"?typeof t.setCam=="function"?t.setCam(h):t.camOverride=h&&Number.isFinite(h.x)&&Number.isFinite(h.y)?{x:+h.x,y:+h.y}:null:u==="hud"?t.hud=!!h:u==="view"&&t.renderer?t.renderer.debugView=String(h):u==="env"&&t.renderer&&t.renderer.patchEnvironment?t.renderer.patchEnvironment(h):c[u]=h}if(Object.keys(c).length){Object.assign(t.extras,c);let u=t.scene;u&&typeof u.set=="function"&&u.set(c,t)}t.loop.paused&&t.loop.step(0);let f=t.camOverride?{x:t.camOverride.x,y:t.camOverride.y}:t.camName&&t.camera?{x:t.camera.x,y:t.camera.y}:null;return t.camName?{...s(),cam:f,camName:t.camName}:{...s(),cam:f}},capture(l="final",c=1){let f=t.renderer;return!f||typeof f.captureDataURL!="function"?null:(t.loop.step(0),f.captureDataURL(l,c))},layers(){return t.layers.map(l=>({name:l.name,z:l.z,parallax:l.parallax}))},lights(){let l=t.renderer,c=l&&typeof l.frameLights=="function"?l.frameLights():null;return Array.isArray(c)?c:[]},env(){let l=t.renderer?t.renderer.environment:null;return!l||typeof l!="object"?null:$i({palette:typeof l.palette=="string"?l.palette:null,litClamp:l.litClamp,emissiveGain:l.emissiveGain,lights:l.lights,bloom:l.bloom,grade:l.grade})},get input(){return t.input.script},audio:{events(){let l=t.audio;return l&&typeof l.traceEvents=="function"?l.traceEvents().slice():[]},score(){let l=i();return l?{loop:l.loop,beds:(l.beds||[]).map(c=>c.id),hits:l.hits??0}:null},async render(l){let c=t.audio;if(!c||typeof c.traceEvents!="function")return null;let f={};for(let m of["master","music","ambience","sfx","ui"])f[m]=c.getVolume(m);if(l.score){let m=i();if(!m)return{error:"the scene has no score (give it score: createScore({ \u2026 }), sound.md \xA79)"};let d=await pc(m,{from:l.from??0,seconds:l.seconds,manifest:c.manifest,manifestUrl:c.manifestUrl,volumes:f,seed:c.seed});return a=ol(d.buffer),{bytes:a.length,chunks:Math.ceil(a.length/ul),sampleRate:d.buffer.sampleRate,channels:d.buffer.numberOfChannels,events:d.events,seamless:d.seamless,xfade:d.xfade,loop:m.loop,...il(d.buffer)}}let u=c.traceEvents(),h=await al(u,{from:l.from??0,seconds:l.seconds,manifest:c.manifest,manifestUrl:c.manifestUrl,volumes:f,seed:c.seed});return a=ol(h),{bytes:a.length,chunks:Math.ceil(a.length/ul),sampleRate:h.sampleRate,channels:h.numberOfChannels,events:u.length,...il(h)}},chunk(l){if(!a)return"";let c=a.subarray(l*ul,Math.min(a.length,(l+1)*ul)),f="";for(let u=0;u<c.length;u+=32768)f+=String.fromCharCode.apply(null,c.subarray(u,u+32768));return btoa(f)}},get renderer(){return t.renderer},get app(){return t}};try{n[r]=o}catch{}return o}var DS=new Float32Array(2);fe();function q2(){let t,e=function(){};return t=new Proxy(e,{get(n,r){if(r===Symbol.toPrimitive)return a=>a==="string"?"":0;if(r!=="then")return r==="length"?0:t},apply(){return t},set(){return!0}}),t}function Dd(t=Rn().w,e=Rn().h){let n=q2(),r=[],a={headless:!0,width:t,height:e,time:0,camera:{x:0,y:0},stats:{drawCalls:0,lights:0},lightPending:!1,skyPending:!1,layersPending:!1,contextLost:!1,debugView:"final",layers:[],env:null,batch:n,fx:n,ui:n,begin(i,s){a.camera.x=i?i.x:0,a.camera.y=i?i.y:0,s!==void 0&&(a.time=s),r.length=0},end(){},setLayers(i){a.layers=i},setEnvironment(i){a.env=i},get environment(){return a.env},preloadPalette(){},addLight(i){i&&r.length<64&&r.push(i)},frameLights(){return r.map(i=>({name:typeof i.name=="string"?i.name:"",x:i.x,y:i.y,radius:i.radius,kind:typeof i.kind=="string"?i.kind:"pool",intensity:i.intensity??1,color:i.color?[i.color[0],i.color[1],i.color[2]]:[1,1,1]}))},finishLight(){},finishSky(){},settle(){},capture(){return null},captureDataURL(){return null},setScreenShake(){},clientToView(i,s){return{x:i,y:s}},dispose(){}};return new Proxy(a,{get(i,s){return s in i?i[s]:n}})}function Mc(t=""){let e={},n=t.startsWith("?")?t.slice(1):t;for(let s of n.split("&")){if(!s)continue;let o=s.indexOf("="),l=decodeURIComponent(o<0?s:s.slice(0,o));e[l]=o<0?"1":decodeURIComponent(s.slice(o+1).replace(/\+/g," "))}let r={raw:e},a=s=>{let o=Number(e[s]);return e[s]!==void 0&&Number.isFinite(o)?o:void 0},i=s=>e[s]!==void 0&&e[s]!=="0"&&e[s]!=="false";if(a("seed")!==void 0&&(r.seed=a("seed")>>>0),e.paused!==void 0&&(r.paused=i("paused")),a("t")!==void 0&&(r.t=a("t")),e.cam){let[s,o]=e.cam.split(",").map(Number);e.cam.includes(",")&&Number.isFinite(s)&&Number.isFinite(o)?r.cam={x:s,y:o}:r.camName=e.cam}if(e.view&&(r.view=e.view),e.nohud!==void 0&&(r.nohud=i("nohud")),(e.q==="high"||e.q==="med"||e.q==="low"||e.q==="auto")&&(r.q=e.q),e.nopasses&&(r.nopasses=e.nopasses),(i("nofx")||e.nopasses!==void 0&&e.nopasses.split(",").map(s=>s.trim()).includes("fx"))&&(r.nofx=!0),i("noair")&&(r.noair=!0),i("baketime")&&(r.baketime=!0),e.mute!==void 0&&(r.mute=i("mute")),a("scale")!==void 0&&(r.scale=a("scale")),e.env)try{let s=JSON.parse(e.env);s&&typeof s=="object"&&!Array.isArray(s)?r.env=s:r.envError="not a JSON object"}catch(s){r.envError=String(s.message||s)}return r}function G2(t,e,n){let a=(typeof t=="string"?Mc(t).raw:t&&typeof t.raw=="object"&&t.raw!==null?t.raw:t||{})[e];if(a===void 0)return n;if(typeof n=="number"){let i=Number(a);return a.trim()!==""&&Number.isFinite(i)?i:n}return typeof n=="boolean"?!(a==="0"||a==="false"||a==="off"||a==="no"):a}function Pd(t,e){let n=e??(typeof location<"u"?location.search:""),r=Mc(n);return r.env?Hi(t,r.env):t}function Hi(t,e){if(!e)return t;let n={...t};for(let r of Object.keys(e)){let a=e[r],i=n[r];n[r]=a&&typeof a=="object"&&!Array.isArray(a)&&i&&typeof i=="object"&&!Array.isArray(i)?Hi(i,a):a}return n}async function Cd(t){let e=globalThis,n=typeof t.params=="object"?t.params:Mc(t.params??(e.location?String(e.location.search):"")),r=Cc(),a=t.renderer&&typeof t.renderer=="object"&&t.renderer.width>0&&t.renderer.height>0?t.renderer:null,i=t.width??(a?a.width:r.w),s=t.height??(a?a.height:r.h);ls(i,s,t.unit??(r.w===i&&r.h===s?r.k:void 0));let o=null;if(t.renderer&&typeof t.renderer=="object")o=t.renderer;else if(e.__PX_NODE_RUN__)o=Dd(i,s);else if(t.canvas||typeof t.renderer=="function"){let h={width:i,height:s,...t.rendererOptions??{}};n.q&&n.q!=="auto"&&(h.quality=n.q),n.nopasses&&(h.nopasses=n.nopasses),n.scale&&(h.scale=n.scale),o=(typeof t.renderer=="function"?t.renderer:(await Promise.resolve().then(()=>(T0(),nh))).createRenderer)(t.canvas,h),n.q==="auto"&&typeof o.setAutoQuality=="function"&&o.setAutoQuality(!0)}o&&n.view&&(o.debugView=n.view),o&&n.noair&&o.fx&&(o.fx.skipAir=!0);let l={base:null,patch:n.env??null};if(n.envError&&e.console&&e.console.error(`pixelcore: env= URL parameter ignored (${n.envError})`),o&&typeof o.setEnvironment=="function"){let h=o.setEnvironment.bind(o);o.setEnvironment=(m,...d)=>(l.base=m,h(Hi(m,l.patch),...d)),o.patchEnvironment=m=>(l.patch=m?Hi(l.patch??{},m):null,l.base&&h(Hi(l.base,l.patch)),l.patch)}let c=t.input&&typeof t.input.update=="function"?t.input:Hc(t.input??{}),f=null;t.audio&&typeof t.audio.play=="function"?f=t.audio:t.audio&&(f=sl({...t.audio,muted:n.mute===!0||t.audio.muted===!0}));let u=$2(t,n,o,c,f,i,s);return t.canvas&&o&&typeof o.clientToView=="function"&&c.pointer&&t.pointer!==!1&&c.pointer.attach(t.canvas,(h,m)=>o.clientToView(h,m)),f&&typeof f.setClock=="function"&&f.setClock(()=>u.tick*Qr),t.pageContract!==!1&&(typeof e.window<"u"||t.pageContract===!0)&&Nd(u),await u.enterInitial(),u}function $2(t,e,n,r,a,i,s){let o=globalThis,l=()=>typeof performance<"u"?performance.now():Date.now(),c=(e.seed??t.seed??1)>>>0,f=Gc(),u=[],h={x:0,y:0},m={x:0,y:0};function d(A){for(let E=u.length-1;E>=0;E--){let F=u[E].scene.cameras,X=F?F[A]:void 0;if(X!==void 0)return typeof X=="function"&&(X=X(v)),X?(Array.isArray(X)?(m.x=+X[0],m.y=+X[1]):Number.isFinite(X.cx)&&Number.isFinite(X.cy)?(m.x=X.cx-i/2,m.y=X.cy-s/2):(m.x=+X.x,m.y=+X.y),Number.isFinite(m.x)&&Number.isFinite(m.y)?m:null):null}return null}let g=0,y=0,M=0,z=0,x=null,p=0,b=0;function w(A,E){let F=t.scenes[A];if(!F)throw new Error(`app: no scene "${A}" (have: ${Object.keys(t.scenes).join(", ")})`);let X=typeof F=="function"?F(v,E):F;return X.name||(X.name=A),X}function T(){for(let A of r.actions)r.consume(A)}function R(A,E){let F=w(A,E);if(u.push({name:A,scene:F,data:E}),v.sceneTick=0,v.sceneRng=v.rng.fork(ho(A)),!F.enter)return;let X=l(),j=F.enter(v,E);return j&&typeof j.then=="function"?j.then(()=>{v.enterMs=l()-X,_(A)}):(v.enterMs=l()-X,_(A),j)}function _(A){if(!e.baketime||!o.console)return;let E=v.bake&&v.bake.scene===A?v.bake:null,F=`[bake] scene "${A}": enter ${v.enterMs.toFixed(1)} ms`;if(!E){o.console.info(`${F} (per-stage times: pass the whole bakeScene result to app.setLayers(baked))`);return}let X=E.stages.map(j=>`  ${j.name.padEnd(18)} ${j.ms.toFixed(1).padStart(8)} ms`).join(`
`);o.console.info(`${F}, bake ${E.totalMs.toFixed(1)} ms (${E.msPerScreen.toFixed(1)} ms per screen)
${X}${E.warnings.length?`
  warnings: ${E.warnings.join(" | ")}`:""}`)}function G(A){A.exit&&A.exit(v),A.score&&typeof A.score.stop=="function"&&A.score.stop()}function I(){for(;u.length;)G(u.pop().scene)}function B(){let A=u.length-1;for(;A>0&&u[A].scene.modal===!1;)A--;return A<0?0:A}function W(){let A=u.length-1;for(;A>0&&u[A].scene.transparent;)A--;return A<0?0:A}function Z(A){if(v.tick++,r.update(),x&&V(),!x||x.phase==="in"){let E=u.slice(B());for(let X=E.length-1;X>=0;X--){let j=E[X];u.includes(j)&&j.scene.update&&j.scene.update(A,v)}v.sceneTick++;let F=u[u.length-1];F&&F.scene.score&&a&&v.timeOverride===null&&F.scene.score.update(v.loop.frame*Qr+v.timeOffset,a)}v.feel&&typeof v.feel.tick=="function"&&v.feel.tick(A),t.onTick&&t.onTick(v)}function J(A){v.tick++,r.update();let E=u[u.length-1];E&&E.scene.frozenUpdate&&E.scene.frozenUpdate(A,v),v.feel&&typeof v.feel.tick=="function"&&v.feel.tick(A),t.onTick&&t.onTick(v)}function V(){if(!x)return;let A=x.o;if(x.t++,x.phase==="out"){if(p=A.out>0?Math.min(1,x.t/A.out):1,x.t>=A.out){x.phase="enter",x.t=0,p=1,I(),T();let E=R(x.name,x.data);if(E&&typeof E.then=="function"){let F=x;x.pending=E.then(()=>{F.done=!0},X=>{F.done=!0,v.error=X,console.error(X)})}else x.done=!0}}else if(x.phase==="enter")p=1,x.done&&(x.phase="hold",x.t=0,v.loop.resetAccumulator());else if(x.phase==="hold"){p=1;let E=n&&n.lightPending&&x.t<90;x.t>=A.hold&&!E&&(x.phase="in",x.t=0)}else if(p=A.in>0?Math.max(0,1-x.t/A.in):0,x.t>=A.in){p=0;let E=x.resolve;x=null,E()}}function q(A){let E=typeof performance<"u"?performance.now():Date.now();if(z&&(g+=E-z,y++,g>=500&&(M=y*1e3/g,g=0,y=0)),z=E,v.frames++,!n){x||(v.ready=!0);return}let F=W(),X=null;for(let Y=u.length-1;Y>=F;Y--)if(u[Y].scene.camera){X=u[Y].scene.camera;break}let j=v.camName&&!v.camOverride?d(v.camName):null;if(v.camOverride?(h.x=v.camOverride.x,h.y=v.camOverride.y):j?(h.x=j.x,h.y=j.y):X&&typeof X.interp=="function"?X.interp(A,h):X?(h.x=X.x,h.y=X.y):(h.x=0,h.y=0),typeof n.setScreenShake=="function"){let Y=X&&!v.camOverride&&!j&&!x;n.setScreenShake(Y&&X.shakeX||0,Y&&X.shakeY||0)}let P=v.timeOverride!==null?v.timeOverride:(v.loop.frame+A)*Qr+v.timeOffset;n.begin(h,P);for(let Y=F;Y<u.length;Y++){let k=u[Y].scene;k.render&&k.render(n,A,v)}if(!v.fx&&n.fx&&typeof n.fx.clear=="function"&&n.fx.clear(),v.hud&&n.ui){let Y=v.uiUnit>1?pd(n.ui,v.uiUnit):n.ui;for(let k=F;k<u.length;k++){let L=u[k].scene;L.drawUi&&L.drawUi(Y,v)}}p>0&&n.ui&&n.ui.rect(0,0,i,s,b,p),n.end(),a&&typeof a.setListener=="function"&&(a.setListener(h.x+i/2,h.y+s/2),a.update()),v.firstFrame?!v.ready&&!n.lightPending&&!x&&(v.ready=!0):(v.firstFrame=!0,n.lightPending||(v.ready=!0))}let H=Pc({update:Z,frozenUpdate:J,render:q,now:t.clock?.now,raf:t.clock?.raf,caf:t.clock?.caf}),v={opts:t,params:e,width:i,height:s,frame:Rn(),seed:c,renderer:n,input:r,audio:a,events:f,loop:H,rng:Er(c),sceneRng:Er(c),feel:null,tick:0,sceneTick:0,frames:0,hud:e.nohud!==!0,uiUnit:t.uiUnit==="frame"?ic(Rn()):Math.max(1,Math.round(t.uiUnit||1)),fx:e.nofx!==!0,camOverride:e.cam??null,camName:e.camName??"",setCam(A){if(v.camOverride=null,v.camName="",A==null||A==="")return null;if(typeof A=="string"){let j=A.split(",").map(Number);if(A.includes(",")&&Number.isFinite(j[0])&&Number.isFinite(j[1]))return v.camOverride={x:j[0],y:j[1]},v.camOverride;v.camName=A;let P=d(A);return P?{x:P.x,y:P.y}:A}let E=A,F=Array.isArray(E)||ArrayBuffer.isView(E)?+E[0]:+E.x,X=Array.isArray(E)||ArrayBuffer.isView(E)?+E[1]:+E.y;return Number.isFinite(F)&&Number.isFinite(X)&&(v.camOverride={x:F,y:X}),v.camOverride},timeOverride:null,timeOffset:0,ready:!1,firstFrame:!1,error:null,layers:[],extras:{},stack:u,get scene(){return u.length?u[u.length-1].scene:null},get sceneName(){return u.length?u[u.length-1].name:""},get transitioning(){return x!==null},get fade(){return p},get fps(){return M},get camera(){return h},enterMs:0,bake:null,param(A,E){return G2(e,A,E)},start(){H.start()},releaseTime(){v.timeOverride!==null&&(v.timeOffset=v.timeOverride-v.loop.frame*Qr,v.timeOverride=null)},stop(){H.stop()},setLayers(A,E){if(!Array.isArray(A)){let F=A&&A.stats;if(F&&F.ms){let X=Object.keys(F.ms).filter(j=>j!=="total").map(j=>({name:j,ms:+F.ms[j]||0}));v.bake={scene:v.sceneName,stages:X,totalMs:+F.ms.total||X.reduce((j,P)=>j+P.ms,0),msPerScreen:+F.msPerScreen||0,warnings:(F.warnings||[]).map(String)}}A=A.layers}if(!Array.isArray(A))throw new Error("app.setLayers: expected the layers array or a bakeScene result ({ layers, stats })");v.layers=A.map(F=>({name:F.name,z:F.z,parallax:F.parallax})),n&&typeof n.setLayers=="function"&&n.setLayers(A,E)},switchTo(A,E,F={}){let X=()=>{},j=new Promise(Y=>{X=Y}),P={out:F.out??11,hold:F.hold??2,in:F.in??14,color:F.color??0};return b=P.color,x={phase:"out",t:0,o:P,name:A,data:E,pending:null,done:!1,resolve:X},j},replace(A,E){return I(),T(),R(A,E)},push(A,E){return T(),R(A,E)},pop(){let A=u.pop();return A&&G(A.scene),T(),A?A.scene:null},async seek(A){H.pause(!0);let E=u[u.length-1];if(!E)return;if(E.scene.score&&E.scene.score.seek(A),E.scene.time){v.timeOverride=A,E.scene.time(A,v),H.step(0);return}v.timeOverride=null;let F=Math.max(0,Math.round(A/Qr));if(F<v.sceneTick){let{name:j,data:P}=E;u.pop(),G(E.scene),r.reset();let Y=R(j,P);Y&&typeof Y.then=="function"&&await Y}let X=F-v.sceneTick;H.step(X>0?X:0)},async enterInitial(){let A=R(t.initial,t.initialData);A&&typeof A.then=="function"&&await A,e.t!==void 0?await v.seek(e.t):H.step(0),n&&!v.ready&&typeof n.finishLight=="function"&&!x&&(n.finishLight(),H.step(0)),e.paused&&H.pause(!0)}};return v}fn();var[Yr,Kr]=la.size,Wi=ls(Yr,Kr),wc=Wi.px,H2=(la.planes.find(t=>t.depth===0&&t.name!=="sky")??{}).name,Gd=t=>t.plane===H2&&t.material?.cast==="slab"&&t.figure!==!0,aa=F0(la,{view:[Yr,Kr],figures:!1}),W2=F0({...la,shapes:la.shapes.filter(t=>!Gd(t))},{view:[Yr,Kr],figures:!1}),V2=Mh(la,[Yr,Kr],{slopes:!0}),vc=la.shapes.filter(Gd)[0],Yi=vc&&la.palette.ramps[vc.material.ramp]||[3023128,4863526,6966838,9071178,11045214],Ud=Math.min(Yi.length-2,Math.max(1,vc?.material.body??Yi.length>>1)),Ki=zr([5909520,11031576,14711327,16162876,16763274],6),so=zr([9075304,13351328,15984336,16775142],5),ka=zr([4868690,10133672,14212578,15858316],5),Aa=zr([3756142,7314624,11062248,14216442,16055295],6),Y2=ta(12577535).map(t=>t*3);mf("plan",wf({colors:aa.colors,ramps:[Ki,so,ka,Aa,zr([10336472,14412542,16317180],3),zr([10370396,15170203,16761553],3),...gf([Ki.slice(1,5),so.slice(1,4),Aa.slice(1,5),Yi.slice(1,4)],[Y2],{steps:5,from:0,to:1,fill:[.04,.05,.09],litClamp:.8})]}));var K2=Pd(aa.stack.apply({...aa.env,palette:"plan",areas:[],bloom:{halo:.35},lights:{dither:.02},sky:{top:[.03,.05,.12],bottom:[.07,.1,.22]},litClamp:.8})),Z2={name:"ground",paint(t){let e=t.layers.surface,n=t.surface,r=t.seed,a=gh(n.solid,n.w,n.h),i=qs(0,0,n.w,n.h,(s,o)=>n.solid[o*n.w+s]&&n.up[o*n.w+s]<=2?1:0);qn(e,a,Io({surface:n,round:wc(8),bumps:[[.02/Wi.k,Wi.len(9)],[.06/Wi.k,Wi.len(4)]],seed:r}),{ramp:Yi,body:Ud,pattern:Ro("courses",{cell:[wc(42),wc(7)],seed:r+1}),wear:.3,occ:255,seed:r+1,reflect:.45,gloss:.7},{z:zn.SURFACE}),qn(e,i,Fi({pitch:58}),{ramp:Yi,body:Ud+1,occ:255,reflect:.5,gloss:.75},{z:zn.SURFACE,ztest:!1})}};function $d(t){let e=t>>>0;return()=>(e=e*1664525+1013904223>>>0)/4294967296}var hl=[14964509,16765503,8111231,16739229,15984336,9357807].map(t=>zr([t,16777215],3)),gc=(t,e,n,r,a,i,s)=>{let o=br(e,n,r,a);qn(t,o,Io({shape:o,round:4}),i,{z:s,ztest:!1})},Q2={name:"detail",paint(t){let e=$d(20261219),n=t.layers.mid,r=t.layers.far,a=t.layers.surface;for(let i=0;i<4;i++){let s=163+i*79;qn(a,br(30,s,122,4),Rr(),{ramp:Aa,body:2,emis:30,occ:0},{z:.52,ztest:!1});for(let o=0;o<5;o++){let l=36+o*24+Math.floor(e()*6),c=16+Math.floor(e()*22),f=12+Math.floor(e()*8);gc(a,l,s-c,f,c,{ramp:hl[Math.floor(e()*hl.length)],body:1,emis:18,occ:0},.51)}}qn(a,br(78,91,30,6),Rr(),{ramp:zr([12577535,16777215],3),body:2,emis:125,occ:0},{z:.5,ztest:!1}),qn(r,br(220,28,4,140),Rr(),{ramp:Aa,body:0,occ:0},{z:.9,ztest:!1}),qn(r,br(188,96,70,4),Rr(),{ramp:Aa,body:0,occ:0},{z:.9,ztest:!1});for(let i=0;i<26;i++)qn(r,br(190+Math.floor(e()*64),33+Math.floor(e()*130),2,2),Rr(),{ramp:so,body:3,emis:26,occ:0},{z:.92,ztest:!1});for(let i=0;i<6;i++){let s=176+i*15,o=12+Math.floor(e()*8);gc(r,s,194-o,9,o,{ramp:hl[i%hl.length],body:1,emis:6,occ:0},.8)}gc(n,196,306,26,24,{ramp:ka,body:2,occ:0},.6),qn(n,br(204,294,10,10),Rr(),{ramp:ka,body:1,occ:0},{z:.6,ztest:!1}),qn(n,br(232,327,30,6),Rr(),{ramp:ka,body:0,occ:0},{z:.6,ztest:!1}),qn(n,br(238,271,18,18),Rr(),{ramp:ka,body:1,occ:0},{z:.62,ztest:!1}),qn(n,br(245,250,4,18),Rr(),{ramp:ka,body:0,occ:0},{z:.62,ztest:!1})}},J2=zr([10336472,14412542,16317180],3),tx=zr([10370396,15170203,16761553],3),ex={parts:{fogEye:{ramp:J2,layer:"head",flat:!0},white:{ramp:so,layer:"body",flat:!0},stripe:{ramp:Ki,dim:2,layer:"body",flat:!0},ear:{ramp:Ki,layer:"head",flat:!0},faceWhite:{ramp:so,layer:"head",flat:!0},pink:{ramp:tx,layer:"head",flat:!0}},add(t,e,n){if(n==="body"){t.ellipse(e.bodyU+e.L*.34,e.bodyV-e.L*.06,e.L*.17,e.L*.27,t.part.white,-.25);for(let s of[-.3,-.1,.1])t.capsule(e.bodyU+e.L*s,e.bodyV+e.L*.34,e.bodyU+e.L*(s+.06),e.bodyV+e.L*.13,Math.max(1.2,e.L*.035),Math.max(1.2,e.L*.035),t.part.stripe);return}if(n!=="head")return;let r=e.headU,a=e.headV,i=e.headR;t.poly([r-i*1,r-i*.28,r-i*.78],[a+i*.38,a+i*.72,a+i*1.38],3,t.part.ear),t.poly([r-i*.48,r+i*.3,r-i*.08],[a+i*.66,a+i*.82,a+i*1.52],3,t.part.ear),t.poly([r-i*.3,r+i*.12,r-i*.08],[a+i*.82,a+i*.9,a+i*1.3],3,t.part.pink),t.ellipse(r+i*.5,a-i*.44,i*.6,i*.42,t.part.faceWhite);for(let s of[-.28,-.02,.24])t.line(r+i*s,a+i*.78,r+i*(s+.05),a+i*.48,t.part.stripe);t.ellipse(r+i*.08,a+i*.1,i*.25,i*.34,t.part.fogEye),t.ellipse(r+i*.58,a+i*.16,i*.14,i*.21,t.part.fogEye),t.ellipse(r+i*.92,a-i*.3,i*.17,i*.12,t.part.pink),t.line(r+i*.72,a-i*.38,r+i*1.42,a-i*.24,t.part.faceWhite),t.line(r+i*.72,a-i*.5,r+i*1.38,a-i*.62,t.part.faceWhite)}},Co=ud({L:62,girth:.76,coat:Ki,belly:so,dark:so,outline:2757640,legs:.2,neck:.02,snout:.04,headSize:.42,tailW:.13,tailLen:.78,ears:"none",name:"jumi",...ex}),kn=t=>document.getElementById(t),bc=29,ml=11,dl=30,Bd=["\u55B5\uFF1F\uFF01\u9580\uFF01","\u51B7\u51B7\u51B7\u51B7\uFF01","\u6211\u7684\u88AB\u7AA9\uFF01","\u8AB0\u958B\u7684\uFF01\u55B5\uFF01","\u8033\u6735\u8981\u7D50\u51B0\u4E86\uFF01"],jd=["\u7830\u3002\u597D\u3002","\u95DC\u597D\u3002\u55B5\u3002","\u5B88\u4F4F\u4E86\uFF01","\u518D\u958B\u6211\u54AC\u4F60\u3002\u55B5\u3002"],qa=null,Vi=null;function Zi(){if(!qa)try{qa=new(window.AudioContext||window.webkitAudioContext)}catch{}return qa&&qa.state==="suspended"&&qa.resume(),qa}function nx(){let t=Zi();if(!t)return;let e=t.createOscillator(),n=t.createGain();e.type="sawtooth",e.frequency.setValueAtTime(1400,t.currentTime),e.frequency.exponentialRampToValueAtTime(2300,t.currentTime+.18),e.frequency.exponentialRampToValueAtTime(1100,t.currentTime+.34),n.gain.setValueAtTime(1e-4,t.currentTime),n.gain.exponentialRampToValueAtTime(.05,t.currentTime+.05),n.gain.exponentialRampToValueAtTime(1e-4,t.currentTime+.36),e.connect(n).connect(t.destination),e.start(),e.stop(t.currentTime+.4)}function rx(){let t=Zi();if(!t)return;let e=t.currentTime,n=t.createOscillator(),r=t.createGain();n.type="sine",n.frequency.setValueAtTime(160,e),n.frequency.exponentialRampToValueAtTime(45,e+.22),r.gain.setValueAtTime(.6,e),r.gain.exponentialRampToValueAtTime(1e-4,e+.28),n.connect(r).connect(t.destination),n.start(),n.stop(e+.3);let a=t.sampleRate*.12,i=t.createBuffer(1,a,t.sampleRate),s=i.getChannelData(0);for(let f=0;f<a;f++)s[f]=(Math.random()*2-1)*(1-f/a);let o=t.createBufferSource();o.buffer=i;let l=t.createBiquadFilter();l.type="lowpass",l.frequency.value=900;let c=t.createGain();c.gain.value=.5,o.connect(l).connect(c).connect(t.destination),o.start()}function Xd(t){let e=Zi();if(!e)return;let n=e.currentTime,r=e.createOscillator(),a=e.createGain(),i=e.createBiquadFilter();r.type="triangle",i.type="bandpass",i.frequency.value=1100,i.Q.value=1.2;let s=t?720:520;r.frequency.setValueAtTime(s,n),r.frequency.exponentialRampToValueAtTime(s*1.5,n+.12),r.frequency.exponentialRampToValueAtTime(s*.8,n+.34),a.gain.setValueAtTime(1e-4,n),a.gain.exponentialRampToValueAtTime(.22,n+.06),a.gain.exponentialRampToValueAtTime(1e-4,n+.38),r.connect(i).connect(a).connect(e.destination),r.start(),r.stop(n+.42)}function ax(){let t=Zi();if(!t||Vi)return;let e=t.sampleRate*2,n=t.createBuffer(1,e,t.sampleRate),r=n.getChannelData(0);for(let o=0;o<e;o++)r[o]=Math.random()*2-1;let a=t.createBufferSource();a.buffer=n,a.loop=!0;let i=t.createBiquadFilter();i.type="bandpass",i.frequency.value=600,i.Q.value=.6;let s=t.createGain();s.gain.setValueAtTime(1e-4,t.currentTime),s.gain.exponentialRampToValueAtTime(.16,t.currentTime+.15),a.connect(i).connect(s).connect(t.destination),a.start(),Vi={src:a,g:s}}function ox(){if(!Vi||!qa)return;let{src:t,g:e}=Vi;Vi=null,e.gain.exponentialRampToValueAtTime(1e-4,qa.currentTime+.12),setTimeout(()=>{try{t.stop()}catch{}},180)}function ix(t){let e=t.seed,n=$d(e^20907),r=lh({viewW:Yr,viewH:Kr,seed:e});r.setScene({pxW:Yr,pxH:Kr}),r.snap({x:Yr/2,y:Kr/2,w:1,h:1});let a={cam:r,state:"menu",door:"closed",openness:0,temp:bc,timeLeft:dl,elapsed:0,closes:0,cansGot:0,openTime:0,nextWarnAt:1.4,warnEndsAt:0,can:null,bubbleT:0,shake:0,lastWin:!1,difficulty(){return Math.min(1,a.elapsed/dl)},scheduleNext(){let i=a.difficulty();a.nextWarnAt=a.elapsed+(1.6-.8*i)+n()*(.6-.25*i)},say(i,s=1100){let o=kn("bubble");o&&(o.textContent=i,o.classList.add("show"),a.bubbleT=s/1e3)},setDoor(i){a.door=i;let s=kn("doorBanner");s&&(s.textContent=i==="warn"?"\u9580\u5728\u6296\uFF01\u5FEB\u6309\u4F4F\u5B83\uFF01":"\u9580\u958B\u4E86\uFF01\u9EDE\u756B\u9762\u95DC\u9580\uFF01",s.classList.toggle("show",i!=="closed"&&a.state==="play"),s.classList.toggle("open",i==="open")),i==="warn"&&nx(),i==="open"&&(ax(),a.say(Bd[Math.floor(n()*Bd.length)]),!a.can&&n()<.34&&a.spawnCan()),i==="closed"&&ox()},spawnCan(){a.can={x:60,y:457,vx:55+n()*50,vy:-30,rot:0,rest:0,got:0}},closeDoor(){if(a.state!=="play"||a.door==="closed")return;let i=a.door==="open";a.setDoor("closed"),a.closes++,rx(),a.shake=.22,i&&(a.temp=Math.min(bc,a.temp+.2),n()<.4&&a.say(jd[Math.floor(n()*jd.length)],800)),a.scheduleNext(),a.hud()},tap(i,s){if(a.state!=="play")return;let o=a.can;if(o&&!o.got&&Math.hypot(i-o.x,s-o.y)<26){o.got=.001,a.cansGot++,Xd(!0),a.say("\u7F50\u982D\uFF01\u55B5\u55B5\u55B5\uFF01",900),a.hud();return}a.closeDoor()},start(){Zi(),a.state="play",a.temp=bc,a.timeLeft=dl,a.elapsed=0,a.closes=0,a.cansGot=0,a.openTime=0,a.can=null,a.nextWarnAt=1.4,a.setDoor("closed"),kn("startOv")?.classList.add("hidden"),kn("endOv")?.classList.add("hidden"),a.say("\u5B88\u9580\u958B\u59CB\uFF01\u55B5\uFF01",1e3),a.hud()},end(i){a.state="end",a.lastWin=!i,a.setDoor("closed"),a.hud();try{window.JumiPlay?.complete()}catch{}let s=Math.max(ml,a.temp);if(kn("endTitle")){kn("endTitle").textContent=i?"\u51CD\u6210\u51B0\u68D2\u4E86\uFF01":"\u5B88\u4F4F\u4E86\uFF01",kn("finalTemp").innerHTML=s.toFixed(1)+"<small>\xB0C</small>";let o=i?"":s>=26?"\u51B0\u7BB1\u9580\uFF1F\u4E0D\u5B58\u5728\u7684\u3002\u88AB\u7AA9\u662F\u6696\u7684\uFF0C\u7F50\u982D\u662F\u6211\u7684\u3002\u55B5\uFF01":s>=21?"\u51B7\u98A8\u9032\u4F86\u4E00\u9EDE\u9EDE\uFF0C\u6211\u8E6D\u8E6D\u5C31\u6696\u4E86\u3002\u55B5\u3002":s>=16?"\u8033\u6735\u6DBC\u6DBC\u7684\u2026\u2026\u4F46\u9084\u6D3B\u8457\u3002\u55B5\u3002":"\u5DEE\u4E00\u9EDE\u5C31\u8B8A\u51B7\u51CD\u7117\u7C73\u3002\u55B5\u55DA\u3002";kn("endText").innerHTML=(i?`<b>\u6B7B\u56E0\uFF1A\u5BA4\u6EAB\u6389\u5230 11\xB0C</b>\u2014\u2014\u9580\u7D2F\u8A08\u958B\u4E86\u7D04 ${a.openTime.toFixed(1)} \u79D2\uFF0C\u51B7\u7A7A\u6C23\u628A\u5EDA\u623F\u704C\u6EFF\uFF0C\u7117\u7C73\u51CD\u6210\u51B0\u68D2\u3002<br>\u4E0B\u6B21\u9580\u4E00\u6296\u5C31\u5148\u95DC\uFF0C\u7F50\u982D\u7B49\u9580\u95DC\u597D\u518D\u64BF\u3002<br>`:o+"<br>")+`\u7830\u5730\u95DC\u9580 <b>${a.closes} \u6B21</b> \xB7 \u64BF\u5230\u7F50\u982D <b>${a.cansGot} \u9846</b> \xB7 \u9580\u7D2F\u8A08\u958B\u4E86 ${a.openTime.toFixed(1)} \u79D2`,kn("endOv").classList.remove("hidden")}Xd(!i)},hud(){if(!kn("tempPill"))return;kn("tempPill").innerHTML=a.temp.toFixed(1)+"<small>\xB0C</small>",kn("tempPill").classList.toggle("danger",a.temp<16),kn("tempPill").classList.toggle("cold",a.temp>=16&&a.temp<21),kn("tempLabel").textContent=a.door==="open"?"\u51B7\u7A7A\u6C23\u704C\u9032\u4F86\uFF01\u5BA4\u6EAB\u5728\u6389\uFF01":a.door==="warn"?"\u9580\u5728\u6296\u2026\u2026\u8981\u958B\u4E86\uFF01":"\u5BA4\u6EAB\u30FB\u5B88\u4F4F\u5B83\uFF01",kn("timer").textContent=Math.ceil(a.timeLeft)+" \u79D2",kn("cans").textContent="\u7F50\u982D \xD7 "+a.cansGot;let i=kn("coldVig");i&&(i.style.opacity=a.door==="open"?"1":"0")},step(i){let s=a.door==="open"?1:a.door==="warn"?.08+Math.abs(Math.sin(a.elapsed*40))*.05:0;a.openness+=(s-a.openness)*Math.min(1,i*(a.door==="closed"?18:10)),a.shake>0&&(a.shake-=i),a.bubbleT>0&&(a.bubbleT-=i,a.bubbleT<=0&&kn("bubble")?.classList.remove("show"));let o=a.can;o&&(o.got?(o.got+=i*2.6,o.x+=(212-o.x)*i*7,o.y+=(476-o.y)*i*7,o.rot+=i*9,o.got>1&&(a.can=null)):(o.vy+=320*i,o.x+=o.vx*i,o.y+=o.vy*i,o.rot+=o.vx*i*.06,o.y>511&&(o.y=511,o.vy*=-.35,o.vx*=.82,Math.abs(o.vy)<18&&(o.vy=0)),o.x>168&&(o.x=168,o.vx*=-.4),o.rest+=i,o.rest>4.2&&(a.can=null))),a.state==="play"&&(a.elapsed+=i,a.timeLeft=Math.max(0,dl-a.elapsed),a.door==="closed"&&a.elapsed>=a.nextWarnAt?(a.setDoor("warn"),a.warnEndsAt=a.elapsed+(.75-.3*a.difficulty())):a.door==="warn"&&a.elapsed>=a.warnEndsAt&&a.setDoor("open"),a.door==="open"&&(a.openTime+=i,a.temp-=i*(1.05+1*a.difficulty())),a.hud(),a.temp<=ml?(a.temp=ml,a.end(!0)):a.timeLeft<=0&&a.end(!1))}};return a.hud(),t.param("auto",!1)&&(a.state="play"),t.param("open",!1)&&(a.state="play",a.setDoor("open"),a.openness=1),a}var bn=null;function sx(t){let e=ih({grid:V2,layers:aa.stack.layers,stages:[Z2,...W2.stages,Q2],view:[Yr,Kr],size:aa.size,seed:aa.seed}),n=ix(t);bn=n;let r=nr({z:.3,emis:0,emisGI:0}),a=nr({z:.36,emis:22,emisGI:0}),i=nr({z:.34,emis:0,emisGI:0}),s=nr({z:.32,emis:34,emisGI:0});return{camera:n.cam,enter(){t.renderer.setEnvironment(K2),t.renderer.preloadPalette("plan"),t.setLayers(e),t.renderer.setAutoQuality?.(!0)},update(o){n.step(o)},time(o){n.start();for(let l=0,c=Math.round(o/Qr);l<c;l++)n.step(Qr)},render(o){let l=o.time,c=n.openness,f=n.shake>0?Math.round(Math.sin(l*90)*2*n.shake*4):0;o.batch.style(i),o.batch.ellipse(214+f,523,46,15,0,12734494),o.batch.ellipse(214+f,518,42,13,0,14964509),o.batch.ellipse(214+f,516,34,10,0,15889966);let u=24+f,h=72,m=136,d=396,g=Math.max(10,Math.round(m*(1-c*.88))),y=Math.round(c*14);o.batch.style(r),o.batch.quad(u,h+y,u+g,h,u+g,h+d,u,h+d-y,Aa[2]),o.batch.quad(u+4,h+y+4,u+g-3,h+4,u+g-3,h+d-4,u+4,h+d-y-4,Aa[3]);let M=h+Math.round(d*.34);if(o.batch.rect(u+3,M,Math.max(4,g-6),4,Aa[1]),g>26){o.batch.rect(u+g-12,h+175,6,107,Aa[0]),o.batch.rect(u+g-11,h+180,3,40,16765503);let T=[[.22,.52,16765503],[.4,.64,16739229],[.24,.78,8376575],[.55,.2,14964509]];for(let[R,_,G]of T)o.batch.ellipse(u+Math.round(g*R),h+Math.round(d*_),5,5,0,G)}o.batch.style(s);let z=2+Math.round(c*10);if(o.batch.rect(u+g,h+6,z,d-12,14677247),c>.25)for(let T=0;T<14;T++){let R=(l*.35+T*.173)%1,_=Math.round(u+g+14+R*120),G=Math.round(140+T*61%327+Math.sin(l*2+T)*4+R*46),I=3+Math.round(R*6);o.batch.ellipse(_,G,I,Math.max(2,I>>1),0,T%3?8366280:11062248)}let x=n.can;if(x){let T=x.got?Math.max(.3,1-x.got*.7):1,R=Math.round(15*T),_=Math.round(19*T);o.batch.style(a),o.batch.rect(Math.round(x.x-R/2),Math.round(x.y-_/2),R,_,ka[1]),o.batch.rect(Math.round(x.x-R/2),Math.round(x.y-_/2),Math.max(2,R>>2),_,ka[3]),o.batch.ellipse(Math.round(x.x),Math.round(x.y-_/2),R/2,3,0,ka[3]),o.batch.rect(Math.round(x.x-R/2),Math.round(x.y-3*T),R,Math.round(7*T),15228164)}let p=n.door==="open"?Math.round(Math.sin(l*55)*1.4):0;Co.pose.mode="sit",Co.pose.turn=-1,Co.pose.tail=Math.sin(l*2.4)*.7,Co.pose.head=n.door==="warn"?.5:n.door==="open"?-.3:.15+Math.sin(l*.9)*.1,Co.build(),Co.draw(o,192+p+f,521,zn.ACTOR,"jumi");let b=n.door==="warn"?.5+Math.abs(Math.sin(l*34))*.9:1,w=(.38+c*1.15)*b;o.addLight({x:96,y:270,color:ta(12577535),intensity:w,radius:165+c*125,kind:"point"}),o.addLight({x:222,y:98,color:ta(9419007),intensity:.45,radius:130,kind:"point"}),o.addLight({x:247,y:330,color:ta(16757611),intensity:.34,radius:115,kind:"point"})},inspect(){return{state:n.state,door:n.door,openness:+n.openness.toFixed(2),temp:+n.temp.toFixed(1),timeLeft:Math.ceil(n.timeLeft),closes:n.closes,cans:n.cansGot,openTime:+n.openTime.toFixed(1),can:!!n.can,warnings:[...aa.warnings],regions:aa.regions.length}},boxes(){return[{name:"jumi",role:"hero",x:184,y:450,w:64,h:72},{name:"fridge-door",x:24,y:72,w:136,h:396}]}}}var Uo=document.getElementById("view");function Hd(){let t=Uo.getBoundingClientRect();return Math.max(.1,Math.min(t.width/Yr,t.height/Kr))}var kc=await Cd({canvas:Uo,width:Yr,height:Kr,seed:aa.seed,scenes:{level:sx},initial:"level",input:{preset:"platformer"},rendererOptions:{depth:aa.stack.depth,quality:"low",letterbox:[.04,.06,.14],scale:Hd()},audio:{manifest:{},storageKey:"fridge-door.audio"}}),qd=globalThis.__px;qd&&(qd.lights=()=>[{name:"fridge-cold",x:96,y:270,emis:125}]);kc.start();Uo.focus();var pl=()=>kc.renderer.setScale(Hd());addEventListener("resize",pl);addEventListener("orientationchange",()=>setTimeout(pl,60));window.visualViewport?.addEventListener("resize",pl);pl();kn("stage").addEventListener("pointerdown",t=>{if(!bn||bn.state!=="play"||t.target.closest(".overlay"))return;let e=Uo.getBoundingClientRect();bn.tap((t.clientX-e.left)/e.width*Yr,(t.clientY-e.top)/e.height*Kr)});window.addEventListener("keydown",t=>{(t.code==="Space"||t.code==="Enter")&&(t.preventDefault(),bn?.state==="play"?bn.closeDoor():bn?.start())});kn("startBtn")?.addEventListener("click",()=>bn.start());kn("againBtn")?.addEventListener("click",()=>bn.start());kn("shareBtn")?.addEventListener("click",async()=>{let e=`\u51B0\u7BB1\u9580\u8981\u958B\u4E86\uFF01\u6211\u5E6B\u7117\u7C73\u5B88\u4F4F ${Math.max(ml,bn.temp).toFixed(1)}\xB0C\u3001\u7830\u5730\u95DC\u9580 ${bn.closes} \u6B21\u3001\u64BF\u5230 ${bn.cansGot} \u9846\u7F50\u982D${bn.lastWin?"":"\uFF0C\u6700\u5F8C\u51CD\u6210\u51B0\u68D2"}\u3002\u4F60\u5B88\u5F97\u4F4F\u55CE\uFF1F\u55B5\uFF01`,n="https://jumi-games.pages.dev/games/fridge-door/?utm_source=share&utm_medium=endcard&utm_campaign=fridge-door";try{if(window.JumiShare){let r=await JumiShare.share({text:e,medium:"endcard",campaign:"fridge-door"});_c(r==="cancelled"?"\u6C92\u5206\u4EAB\u4E5F\u6C92\u95DC\u4FC2":"\u6230\u5831\u9001\u51FA\u53BB\u4E86")}else navigator.share?await navigator.share({title:"\u51B0\u7BB1\u9580\u95DC\u597D\uFF01",text:e,url:n}):(await navigator.clipboard.writeText(e+" "+n),_c("\u6230\u5831\u8907\u88FD\u597D\u4E86"))}catch(r){r?.name!=="AbortError"&&_c("\u5206\u4EAB\u5931\u6557\uFF0C\u518D\u8A66\u4E00\u6B21")}});function _c(t){let e=kn("toast");e&&(e.textContent=t,e.classList.add("show"),setTimeout(()=>e.classList.remove("show"),1800))}window.__fridge={start:()=>bn.start(),tap:(t,e)=>bn.tap(t,e),state:()=>bn&&{state:bn.state,door:bn.door,openness:+bn.openness.toFixed(2),temp:+bn.temp.toFixed(1),closes:bn.closes,cans:bn.cansGot,timeLeft:Math.ceil(bn.timeLeft),openTime:+bn.openTime.toFixed(1),viewFill:Uo.getBoundingClientRect().width?+(kc.renderer.layout.w/Uo.getBoundingClientRect().width).toFixed(3):0,endText:document.getElementById("endText")?.textContent||""}};
