var s1=Object.defineProperty;var Je=(t,e,n)=>()=>{if(n)throw n[0];try{return t&&(e=t(t=0)),e}catch(a){throw n=[a],a}};var l1=(t,e)=>{for(var n in e)s1(t,n,{get:e[n],enumerable:!0})};function ss(t,e,n){t=Math.max(1,Math.round(+t||0)),e=Math.max(1,Math.round(+e||0));let a=n!==void 0&&n>0?+n:Math.min(t,e)/360,r=`${t}x${e}@${a}`,s=is.get(r);if(s)return s;let o=t*e/230400;return s=Object.freeze({w:t,h:e,k:a,area:o,px:(i,l=1)=>i===0?0:Math.sign(i)*Math.max(l,Math.round(Math.abs(i)*a)),len:i=>i*a,count:(i,l=1)=>Math.max(l,Math.round(i*o)),fx:i=>Math.round(i*t),fy:i=>Math.round(i*e)}),is.size>64&&is.clear(),is.set(r,s),s}function ls(t,e,n){let a=ss(t,e,n);if(!la[1]&&la[0]>0&&a.k!==1&&!la[2]){la[2]=1;let r=`setFrame(${a.w}, ${a.h}): the frame was asked ${la[0]} time(s) before it was set, and answered 640 \xD7 360 (unit 1): whatever was built then (kits, figures, feel tables at a module's top level) took its size DEFAULTS at that size and keeps them; this frame's unit is ${Math.round(a.k*1e3)/1e3}. Call setFrame(w, h) FIRST in the module (createApp calls it too, but only when it runs)`;u1.push(r),typeof console<"u"&&console.warn(`[pixelcore] ${r}`)}return la[1]=1,jn=a,jn}function Rn(){return la[1]||la[0]++,jn}function Bc(){return jn}function Me(t){if(t==null)return la[1]||la[0]++,jn;if(typeof t=="number")return t>0?ss(jn.w,jn.h,t):jn;if(Array.isArray(t)||ArrayBuffer.isView(t)){let e=t;return e.length>=2&&e[0]>0&&e[1]>0?Nl(e[0],e[1]):jn}if(typeof t!="object"&&typeof t!="function")return jn;if(typeof t.px=="function"&&typeof t.k=="number")return t;if(t.unit!==void 0&&t.unit!==null&&t.unit!==t&&typeof t.unit!="function"){let e=t.unit;if(typeof e!="number"||e>0)return Me(e)}return t.view&&t.view!==t&&typeof t.view=="object"&&t.view.length>=2?Me(t.view):t.viewW>0&&t.viewH>0?Nl(t.viewW,t.viewH):typeof t.width=="number"&&typeof t.height=="number"&&t.width>0&&t.height>0&&t.albedo===void 0?Nl(t.width,t.height):(la[1]||la[0]++,jn)}function Ve(t,e){return!(t>0)||!(e>0)?(la[1]||la[0]++,jn.k):t===jn.w&&e===jn.h?jn.k:Math.min(t,e)/360}function cr(t,e,n,a){let r=Me(n),s=r.k,o={...t};if(s===1)return o;for(let i of e){let l=o[i];typeof l=="number"?o[i]=l*s:Array.isArray(l)&&(o[i]=l.map(c=>typeof c=="number"?c*s:c))}if(a)for(let i of a){let l=o[i];typeof l=="number"?o[i]=r.px(l):Array.isArray(l)&&(o[i]=l.map(c=>typeof c=="number"?r.px(c):c))}return o}var is,jn,la,u1,Nl,fe=Je(()=>{is=new Map;jn=ss(640,360),la=new Int32Array(3),u1=[];Nl=(t,e)=>Math.round(t)===jn.w&&Math.round(e)===jn.h?jn:ss(t,e)});function Kc(t){let e=t.getContext("webgl2",{alpha:!1,antialias:!1,depth:!1,stencil:!1,premultipliedAlpha:!1,preserveDrawingBuffer:!1,powerPreference:"high-performance",desynchronized:!0});if(!e)throw new Error("WebGL2 is required but not available");let n=e.getExtension("EXT_color_buffer_float"),a=e.getExtension("EXT_color_buffer_half_float"),r=e.getExtension("OES_texture_float_linear"),s=e.getExtension("WEBGL_debug_renderer_info"),o={floatTargets:!!(n||a),floatLinear:!!r,maxTextureSize:e.getParameter(e.MAX_TEXTURE_SIZE),maxDrawBuffers:e.getParameter(e.MAX_DRAW_BUFFERS),renderer:String(s?e.getParameter(s.UNMASKED_RENDERER_WEBGL):e.getParameter(e.RENDERER)),software:!1,timerExt:e.getExtension("EXT_disjoint_timer_query_webgl2")};return o.software=/swiftshader|llvmpipe|softpipe|software|basic render/i.test(o.renderer),e.pixelStorei(e.UNPACK_ALIGNMENT,1),e.pixelStorei(e.PACK_ALIGNMENT,1),Zc(e),{gl:e,caps:o}}function Zc(t){let e=hs.get(t);if(e)return e.bytes=0,e.sizes=new WeakMap,e.kinds.clear(),e;let n=e={bytes:0,sizes:new WeakMap,kinds:new Map};hs.set(t,n);let a=r=>{let s=t[r].bind(t);try{t[r]=o=>{if(o){let i=n.sizes.get(o);if(i){n.bytes-=i.b,n.sizes.delete(o);let l=n.kinds.get(i.k);l&&(l.n--,l.bytes-=i.b,l.n<=0&&n.kinds.delete(i.k))}}s(o)}}catch{}};return a("deleteTexture"),a("deleteRenderbuffer"),n}function m1(t,e){switch(e){case t.RGBA16F:case t.RGBA16UI:case t.RGBA16I:return 8;case t.RGBA32F:return 16;case t.R8:return 1;case t.RG8:case t.R16F:return 2;case t.RGB8:return 3;default:return 4}}function Qc(t,e,n,a){let r=hs.get(t)||Zc(t);r.sizes.set(e,{b:n,k:a}),r.bytes+=n;let s=r.kinds.get(a);s?(s.n++,s.bytes+=n):r.kinds.set(a,{n:1,bytes:n})}function p1(t,e){switch(e){case t.RGBA8:return"RGBA8";case t.RGBA16F:return"RGBA16F";case t.RGBA16UI:return"RGBA16UI";case t.RG8:return"RG8";case t.R8:return"R8";case t.RG16F:return"RG16F";case t.R16F:return"R16F";case t.RGBA32F:return"RGBA32F";case t.R11F_G11F_B10F:return"R11F_G11F_B10F";case t.RGB8:return"RGB8";default:return"0x"+e.toString(16)}}function Jc(t){let e=hs.get(t);return e?e.bytes:0}function De(t,e,n,a="program"){let r=Yc(t,t.VERTEX_SHADER,e,a+".vs"),s=Yc(t,t.FRAGMENT_SHADER,n,a+".fs"),o=t.createProgram();if(t.attachShader(o,r),t.attachShader(o,s),t.linkProgram(o),!t.getProgramParameter(o,t.LINK_STATUS)){let h=t.getProgramInfoLog(o);throw t.deleteProgram(o),new Error(`[gl] link failed for ${a}: ${h}`)}t.deleteShader(r),t.deleteShader(s);let i={},l={},c=t.getProgramParameter(o,t.ACTIVE_UNIFORMS);for(let h=0;h<c;h++){let d=t.getActiveUniform(o,h);if(!d)continue;let m=d.name.replace(/\[0\]$/,""),w=t.getUniformLocation(o,d.name);i[m]=w,l[m]=x1(t,d.type,d.size,w)}let f={},u=t.getProgramParameter(o,t.ACTIVE_ATTRIBUTES);for(let h=0;h<u;h++){let d=t.getActiveAttrib(o,h);d&&(f[d.name]=t.getAttribLocation(o,d.name))}return{program:o,loc:i,attr:f,use(){t.useProgram(o)},set(h){for(let d in h){let m=l[d];m&&m(h[d])}}}}function ef(t,e){tf.set(t,e||"")}function Yc(t,e,n,a){let r=t.createShader(e),s=tf.get(t);if(s){let o=/^\s*#version[^\n]*\n/.exec(n);o&&(n=o[0]+s+(s.endsWith(`
`)?"":`
`)+n.slice(o[0].length))}if(t.shaderSource(r,n),t.compileShader(r),!t.getShaderParameter(r,t.COMPILE_STATUS)){let o=t.getShaderInfoLog(r)||"",i=n.split(`
`).map((l,c)=>String(c+1).padStart(4)+": "+l).join(`
`);throw t.deleteShader(r),new Error(`[gl] compile failed for ${a}:
${o}
${i}`)}return r}function x1(t,e,n,a){let r=n>1;switch(e){case t.FLOAT:return r?s=>t.uniform1fv(a,s):s=>t.uniform1f(a,s);case t.FLOAT_VEC2:return s=>t.uniform2fv(a,s);case t.FLOAT_VEC3:return s=>t.uniform3fv(a,s);case t.FLOAT_VEC4:return s=>t.uniform4fv(a,s);case t.INT:case t.BOOL:return r?s=>t.uniform1iv(a,s):s=>t.uniform1i(a,s);case t.INT_VEC2:case t.BOOL_VEC2:return s=>t.uniform2iv(a,s);case t.INT_VEC3:case t.BOOL_VEC3:return s=>t.uniform3iv(a,s);case t.INT_VEC4:case t.BOOL_VEC4:return s=>t.uniform4iv(a,s);case t.FLOAT_MAT2:return s=>t.uniformMatrix2fv(a,!1,s);case t.FLOAT_MAT3:return s=>t.uniformMatrix3fv(a,!1,s);case t.FLOAT_MAT4:return s=>t.uniformMatrix4fv(a,!1,s);case t.SAMPLER_2D:case t.SAMPLER_3D:case t.SAMPLER_2D_ARRAY:case t.INT_SAMPLER_2D:case t.UNSIGNED_INT_SAMPLER_2D:{let s=e===t.SAMPLER_3D?t.TEXTURE_3D:e===t.SAMPLER_2D_ARRAY?t.TEXTURE_2D_ARRAY:t.TEXTURE_2D;return o=>{if(typeof o=="number"){t.uniform1i(a,o);return}t.activeTexture(t.TEXTURE0+o.unit),t.bindTexture(o.target||s,o.tex),t.uniform1i(a,o.unit)}}default:return()=>{throw new Error("[gl] unsupported uniform type 0x"+e.toString(16))}}}function an(t,e){let n=t.createTexture(),a=e.depth?t.TEXTURE_3D:t.TEXTURE_2D,r=e.internalFormat??t.RGBA8,s=e.format??t.RGBA,o=e.type??t.UNSIGNED_BYTE,i=e.filter??t.NEAREST,l=e.wrap??t.CLAMP_TO_EDGE;return t.bindTexture(a,n),e.depth?(t.texImage3D(a,0,r,e.width,e.height,e.depth,0,s,o,e.data??null),t.texParameteri(a,t.TEXTURE_WRAP_R,l)):t.texImage2D(a,0,r,e.width,e.height,0,s,o,e.data??null),t.texParameteri(a,t.TEXTURE_MIN_FILTER,i),t.texParameteri(a,t.TEXTURE_MAG_FILTER,i),t.texParameteri(a,t.TEXTURE_WRAP_S,l),t.texParameteri(a,t.TEXTURE_WRAP_T,l),Qc(t,n,e.width*e.height*(e.depth||1)*m1(t,r),`${e.width}x${e.height}${e.depth?"x"+e.depth:""} ${p1(t,r)}`),n}function ke(t,e){let n=e.attachments??[{}],a=t.createFramebuffer();t.bindFramebuffer(t.FRAMEBUFFER,a);let r=n.map((l,c)=>{let f=an(t,{width:e.width,height:e.height,...l});return t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+c,t.TEXTURE_2D,f,0),f}),s=null;e.depth&&(s=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,s),t.renderbufferStorage(t.RENDERBUFFER,t.DEPTH_COMPONENT24,e.width,e.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.RENDERBUFFER,s),s&&Qc(t,s,e.width*e.height*4,`${e.width}x${e.height} depth`));let o=t.checkFramebufferStatus(t.FRAMEBUFFER);if(o!==t.FRAMEBUFFER_COMPLETE)throw new Error("[gl] framebuffer incomplete: 0x"+o.toString(16));t.bindFramebuffer(t.FRAMEBUFFER,null);let i=r.map((l,c)=>t.COLOR_ATTACHMENT0+c);return{fbo:a,tex:r,depth:s,width:e.width,height:e.height,bind(){t.bindFramebuffer(t.FRAMEBUFFER,a),t.viewport(0,0,e.width,e.height),t.drawBuffers(i)},dispose(){t.deleteFramebuffer(a),r.forEach(l=>t.deleteTexture(l)),s&&t.deleteRenderbuffer(s)}}}function je(t){t.bindVertexArray(null),t.drawArrays(t.TRIANGLES,0,3)}function Da(t,e){return e.floatTargets?{internalFormat:t.RGBA16F,format:t.RGBA,type:t.HALF_FLOAT}:{internalFormat:t.RGBA8,format:t.RGBA,type:t.UNSIGNED_BYTE}}function nf(t,e){let a=e.timerExt,r={},s=[],o=[],i=[],l=null;return{results:r,get pendingCount(){return o.length},get poolSize(){return s.length},begin(c){if(!a||l||o.length>=64)return;let f=s.length?s.pop():t.createQuery();if(!f)return;t.beginQuery(a.TIME_ELAPSED_EXT,f),l=f;let u=i.length?i.pop():{name:"",q:null};u.name=c,u.q=f,o.push(u)},end(){!a||!l||(t.endQuery(a.TIME_ELAPSED_EXT),l=null)},poll(){if(!a||o.length===0)return r;let c=t.getParameter(a.GPU_DISJOINT_EXT),f=0;for(let u=0;u<o.length;u++){let h=o[u],d=h.q;d!==l&&t.getQueryParameter(d,t.QUERY_RESULT_AVAILABLE)?(c||(r[h.name]=t.getQueryParameter(d,t.QUERY_RESULT)/1e6),s.push(d),h.q=null,i.push(h)):o[f++]=h}return o.length=f,r},dispose(){l&&(t.endQuery(a.TIME_ELAPSED_EXT),l=null);for(let c of o)c.q&&t.deleteQuery(c.q);for(let c of s)t.deleteQuery(c);o.length=0,s.length=0,i.length=0}}}var hs,Ye,tf,Yn=Je(()=>{hs=new WeakMap;Ye=`#version 300 es
precision highp float;
out vec2 v_uv;
void main() {
  vec2 p = vec2(float((gl_VertexID << 1) & 2), float(gl_VertexID & 2));
  v_uv = p;
  gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0);
}`;tf=new WeakMap});function Yr(t){if(typeof t=="number"){if(!(t>=0&&t<32))throw new RangeError(`materialId: id ${t} is outside 0..31`);return t|0}if(!t)return 0;let e=ds(t.receive,1,2),n=ds(t.gloss,0,1),a=ds(t.transl,0,1),r=ds(t.reflect,0,1),s=e+n*64+a*64*32+r*64*32*32+(t.unlit?2048*32*32:0),o=af.get(s);if(o!==void 0)return o;if(Ko>=32)throw new RangeError("materialId: more than 32 distinct materials (light props are held in 1/16 steps: merge the ones that differ by less)");let i=Ko++,l=i*8;return fr[l]=e/Vr,fr[l+1]=n/Vr,fr[l+2]=a/Vr,fr[l+3]=r/Vr,fr[l+4]=t.unlit?1:0,af.set(s,i),of++,i}function sf(){for(let t=1;t<Ko;t++)if(fr[t*8+4]>.5)return!0;return!1}function Xl(t=new Uint8Array(256)){for(let e=0;e<32;e++){let n=e*8,a=fr,r=e<Ko;t[e*4]=Math.round((r?a[n]:1)*112),t[e*4+1]=Math.round(a[n+1]*255),t[e*4+2]=Math.round(a[n+2]*255),t[e*4+3]=Math.round(a[n+3]*255);let s=(32+e)*4;t[s]=a[n+4]>.5?255:0,t[s+1]=0,t[s+2]=0,t[s+3]=0}return t}var rf,fr,Vr,af,Ko,of,ds,ms,jl,ur=Je(()=>{rf=2.2767857142857144,fr=new Float32Array(256);fr[0]=1;Vr=16,af=new Map([[Vr,0]]),Ko=1,of=1,ds=(t,e,n)=>{let a=t==null?e:+t;return Math.max(0,Math.min(n*Vr,Math.round((a===a?a:e)*Vr)))};ms=()=>Ko,jl=()=>of});function Qo(t=Zo,e={}){let n=[];for(let b of Object.keys(t)){let g=t[b];if(!g||typeof g.z!="number"||!(g.z>0&&g.z<=1))throw new Error(`depth band ${b}: z must be in (0, 1]`);n.push({name:b,z:g.z,parallax:typeof g.parallax=="number"?g.parallax:1})}for(let b of y1)if(!n.some(g=>g.name===b))throw new Error(`depth model needs a ${b} band`);n.sort((b,g)=>b.z-g.z);let a={},r={};for(let b of n)a[b.name]=b.z,r[b.name]=b.parallax;let s=a.WALL,o=a.FRONT,i=n.filter(b=>b.z>s&&b.parallax!==1&&b.z<.97),l=n.filter(b=>b.z>=.97),c=i.length?i[i.length-1].z:s,f=(b,g)=>(b+g)/2,u=e.bgStart??(i.length?f(s,i[0].z):f(s,1)),h=i.length>1?f(i[0].z,i[1].z):2,d=i.length>2?f(i[1].z,i[2].z):2,m=[];for(let b=0;b<n.length;b++){let g=n[b],T=n[b+1];if(!T){m.push([1/0,g.parallax]);break}T.parallax!==g.parallax&&m.push([f(g.z,T.z),g.parallax])}let w=b=>{for(let[g,T]of m)if(b<g)return T;return m[m.length-1][1]},y=En(m[m.length-1][1]);for(let b=m.length-2;b>=0;b--)y=`(z) < ${En(m[b][0])} ? ${En(m[b][1])} : ${y}`;let M={playMin:e.playMin??o-.05,playMax:e.playMax??s,behind:e.behind??s+.02,frameZ:e.frameZ??.18,fullFg:e.fullFg??o-.02,skyZ:e.skyZ??.97,airZ:e.airZ??.5,tol:e.tol??.045},z=Math.round(a.HERO*255),x=Math.round(a.ACTOR*255),p=[`#define Z_FRONT ${En(o)}`,`#define Z_WALL ${En(s)}`,`#define Z_FAR ${En(c)}`,`#define Z_SURFACE ${En(a.SURFACE)}`,`#define PLAY_Z_MIN ${En(M.playMin)}`,`#define PLAY_Z_MAX ${En(M.playMax)}`,`#define Z_BEHIND ${En(M.behind)}`,`#define Z_FRAME ${En(M.frameZ)}`,`#define Z_FULL_FG ${En(M.fullFg)}`,`#define Z_BG_START ${En(u)}`,`#define Z_BG_SPLIT1 ${En(h)}`,`#define Z_BG_SPLIT2 ${En(d)}`,`#define Z_AIR ${En(M.airZ)}`,`#define CLS_TOL ${En(M.tol)}`,`#define ZB_ACTOR_MIN ${En(z-1)}`,`#define ZB_ACTOR_MAX ${En(x+1)}`,`#define ZB_HERO_MAX ${En(z+1.5)}`,`#define PARALLAX_OF(z) (${y})`].join(`
`)+`
`;return Object.freeze({Z:Object.freeze(a),PARALLAX:Object.freeze(r),bands:Object.freeze(n),...M,bgStart:u,bgSplit1:h,bgSplit2:d,far:c,zToByte:dn,byteToZ:M1,parallaxOf:w,glsl:p,parallaxGlsl:y})}var Zo,y1,En,hr,dn,M1,xn,zn,Lx,Rx,Ix,fn=Je(()=>{Zo=Object.freeze({NEAR:{z:.06,parallax:1.25},FORE:{z:.14,parallax:1.1},FRONT:{z:.3},HERO:{z:.36},ACTOR:{z:.38},SURFACE:{z:.42},PROP:{z:.46},WALL:{z:.56},BG1:{z:.68,parallax:.75},BG2:{z:.8,parallax:.5},BG3:{z:.92,parallax:.25},SKY:{z:1,parallax:.05}}),y1=["FRONT","HERO","ACTOR","SURFACE","WALL"],En=t=>Number.isInteger(t)?t.toFixed(1):String(t),hr=.97,dn=t=>Math.max(1,Math.min(255,Math.round(t*255))),M1=t=>t/255;xn=Qo(),zn=xn.Z,Lx=xn.PARALLAX,Rx=xn.playMin,Ix=xn.playMax});var In,ps,Pa,Fr,xs,ys,dr,Ms,Ca=Je(()=>{In=`#version 300 es
precision highp float;
precision highp int;
precision highp sampler2D;
precision mediump sampler3D;
`,ps=`
// depth defines: see depth.js (Z_FRONT, Z_WALL, PLAY_Z_MIN, PLAY_Z_MAX, \u2026)
`,Pa=`
vec3 srgbToLinear(vec3 c) {
  return mix(c / 12.92, pow((c + 0.055) / 1.055, vec3(2.4)), step(vec3(0.04045), c));
}
vec3 linearToSrgb(vec3 c) {
  c = max(c, vec3(0.0));
  return mix(c * 12.92, 1.055 * pow(c, vec3(1.0 / 2.4)) - 0.055, step(vec3(0.0031308), c));
}
float luma(vec3 c) { return dot(c, vec3(0.2126, 0.7152, 0.0722)); }
`,Fr=`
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
`});var ql,lf,ws,gs,bs,cf,Gl,$l,ff,uf,hf,df=Je(()=>{Ca();ql=0,lf=1,ws=2,gs=3,bs=4,cf=5,Gl=6,$l=7,ff=`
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
`});function aa(t){let e={...t},n=0;t.z!==void 0&&(n|=wo,e._zb=dn(t.z)),t.occ!==void 0&&(n|=ai,e._occ=bo(t.occ)),t.emis!==void 0&&(n|=ri,e._emis=bo(t.emis)),t.shade!==void 0&&(n|=oi,e._shade=t.shade==="round"?1:t.shade==="bevel"?2:0),t.outline!==void 0&&(n|=ii,e._outline=t.outline===null||t.outline===!1||t.outline<0?-1:t.outline|0);let a=k1(t);return a!==-2&&(n|=si,e._egi=a),t.mat!==void 0&&(n|=li,e._mat=Yr(t.mat)),e._m=n,Object.freeze(e)}var w1,ks,Jo,xo,ti,g1,Wl,Lr,go,ca,bo,b1,_1,yo,ei,wa,ni,_s,mr,ga,pr,vs,xr,Mo,Rr,mf,v1,k1,wo,ai,ri,oi,ii,si,li,Hl,_o,As,Kn=Je(()=>{ur();Yn();fn();df();w1=dn(zn.ACTOR),ks=12,Jo=ks*4,xo=64<<16,ti=8388608,g1=16<<24,Wl=32<<24,Lr=.75,go=6,ca=(t,e)=>t>>16&255|t&65280|(t&255)<<16|e<<24,bo=t=>t===!0?255:t<0?0:t>255?255:t|0,b1=t=>{let e=t.z;return e!==void 0?dn(e):-1},_1=t=>{let e=t.emis;return e!==void 0?bo(e):-1},yo=new Float64Array(2),ei=0,wa=1,ni=2,_s=3,mr=4,ga=5,pr=6,vs=7,xr=8,Mo=9,Rr=10,mf=14,v1=t=>1+Math.round((t<0?0:t>255?255:t)*mf/255),k1=t=>t.emisGI!==void 0?t.emisGI===null||t.emisGI===!1||t.emisGI<0?-1:t.emisGI>255?255:t.emisGI|0:t.noGI!==void 0?t.noGI?0:-1:-2,wo=1,ai=2,ri=4,oi=8,ii=16,si=32,li=64;Hl=class{constructor(e){this._m=0,this._zb=0,this._occ=0,this._emis=0,this._shade=0,this._outline=-1,this._egi=-1,this._mat=0,this._v=new Float64Array(3),this._sh="flat",this._ol=null,this._eg=null,e&&(e.z!==void 0&&(this.z=e.z),e.occ!==void 0&&(this.occ=e.occ),e.emis!==void 0&&(this.emis=e.emis),e.shade!==void 0&&(this.shade=e.shade),e.outline!==void 0&&(this.outline=e.outline),e.mat!==void 0&&(this.mat=e.mat),e.emisGI!==void 0?this.emisGI=e.emisGI:e.noGI!==void 0&&(this.noGI=e.noGI))}get z(){return this._m&wo?this._v[0]:void 0}set z(e){if(e===void 0){this._m&=~wo;return}this._m|=wo,this._v[0]=e,this._zb=dn(e)}get zb(){return this._zb}set zb(e){this._m|=wo,this._zb=e|0,this._v[0]=(e|0)/255}get mat(){return this._m&li?this._mat:void 0}set mat(e){if(e===void 0){this._m&=~li;return}this._m|=li,this._mat=Yr(e)}get occ(){return this._m&ai?this._v[1]:void 0}set occ(e){if(e===void 0){this._m&=~ai;return}this._m|=ai,this._v[1]=e===!0?255:+e,this._occ=bo(e)}get emis(){return this._m&ri?this._v[2]:void 0}set emis(e){if(e===void 0){this._m&=~ri;return}this._m|=ri,this._v[2]=e===!0?255:+e,this._emis=bo(e)}get shade(){return this._m&oi?this._sh:void 0}set shade(e){if(e===void 0){this._m&=~oi;return}this._m|=oi,this._sh=e,this._shade=e==="round"?1:e==="bevel"?2:0}get outline(){return this._m&ii?this._ol:void 0}set outline(e){if(e===void 0){this._m&=~ii;return}this._m|=ii,this._ol=e,this._outline=e===null||e===!1||e<0?-1:e|0}get emisGI(){return this._m&si?this._eg:void 0}set emisGI(e){if(e===void 0){this._m&=~si;return}this._m|=si,this._eg=e,this._egi=e===null||e===!1||e<0?-1:e>255?255:e|0}get noGI(){}set noGI(e){e!==void 0&&(this.emisGI=e?0:null)}},_o=t=>new Hl(t),As=class{constructor(e=4096){this._cap=e,this._defZB=w1,this._buf=new ArrayBuffer(e*Jo),this._f=new Float32Array(this._buf),this._u=new Uint32Array(this._buf),this.count=0,this.lastCount=0,this._scratch=new Float32Array(256),this._sx=new Float32Array(128),this._sy=new Float32Array(128),this._sw=new Float64Array(128),this._lb=new Float64Array(go*64),this.hasEmissive=!1,this._uploaded=0,this._s=new Int32Array(12),this._s[mr]=-1,this._s[xr]=-1,this.resetStyle(),this._gl=null,this._prog=null,this._vao=null,this._vbo=null}get defaultZ(){return this._defZB/255}set defaultZ(e){this._defZB=dn(e)}resetStyle(){return this._s[ei]=this._defZB,this._s[vs]=0,this._s[ni]=0,this._s[_s]=0,this._s[mr]=-1,this._s[xr]=-1,this._s[Mo]=0,this._restyle(),this}style(e){let n=e._m;if(n!==void 0){let f=e;return n&wo&&(this._s[ei]=f._zb),n&ai&&(this._s[vs]=f._occ),n&ri&&(this._s[ni]=f._emis),n&oi&&(this._s[_s]=f._shade),n&ii&&(this._s[mr]=f._outline),n&si&&(this._s[xr]=f._egi),n&li&&(this._s[Mo]=f._mat),this._restyle(),this}let a=e,r=this._s,s=a.occ,o=a.shade,i=a.outline,l=a.emisGI;if("z"in a){let f=b1(a);f>=0&&(r[ei]=f)}if(s!==void 0&&(r[vs]=bo(s)),"emis"in a){let f=_1(a);f>=0&&(r[ni]=f)}if(o!==void 0&&(r[_s]=o==="round"?1:o==="bevel"?2:0),i!==void 0&&(r[mr]=i===null||i===!1||i<0?-1:i),l!==void 0)r[xr]=l===null||l===!1||l<0?-1:l>255?255:l|0;else{let f=a.noGI;f!==void 0&&(r[xr]=f?0:-1)}let c=a.mat;return c!==void 0&&(r[Mo]=Yr(c)),this._restyle(),this}styleZ(e,n){return this.style(e),this._s[ei]=n|0,this._restyle(),this}_restyle(){this._s[wa]=this._s[xr]>=0?v1(this._s[xr]):this._s[vs],this._s[ga]=(this._s[ei]|this._s[ni]<<8|this._s[_s]<<20|(this._s[mr]>=0?xo:0))>>>0,this._s[Rr]=this._s[Mo]<<24,this._s[pr]=this._s[mr]>=0?ca(this._s[mr],this._s[Mo]>0?this._s[Mo]:255):this._s[Rr]}_next(){return this.count===this._cap&&this._grow(),(this._s[xr]<0?this._s[ni]!==0:this._s[xr]>0)&&(this.hasEmissive=!0),this.count++*ks}_grow(){let e=this._cap*2,n=new ArrayBuffer(e*Jo);new Uint32Array(n).set(this._u),this._buf=n,this._f=new Float32Array(n),this._u=new Uint32Array(n),this._cap=e}hash(){let e=this._u,n=this.count*ks,a=2166136261^this.count,r=0;for(let s=0;s<n;s++){let o=e[s];a=Math.imul(a^o,16777619),r=r+Math.imul(o^s,2654435761)|0}return(a^r>>>7^Math.imul(r,2246822507))&1073741823}clear(){return this.count=0,this.hasEmissive=!1,this}rect(e,n,a,r,s,o=0){if(a<0&&(e+=a,a=-a),r<0&&(n+=r,r=-r),a===0||r===0)return this;let i=this._next(),l=this._f,c=this._u;return o===0?(l[i]=e,l[i+1]=n,l[i+2]=e+a,l[i+3]=n+r,l[i+4]=0,l[i+5]=0,l[i+6]=0,l[i+7]=0,c[i+9]=(this._s[ga]|ql<<16)>>>0):(l[i]=e+a*.5,l[i+1]=n+r*.5,l[i+2]=a*.5,l[i+3]=r*.5,l[i+4]=Math.cos(o),l[i+5]=Math.sin(o),l[i+6]=0,l[i+7]=0,c[i+9]=(this._s[ga]|lf<<16)>>>0),c[i+8]=ca(s,this._s[wa]),c[i+10]=this._s[pr],l[i+11]=(a<r?a:r)*.5,this}pixel(e,n,a){let r=this._next(),s=this._f,o=this._u;return e=Math.floor(e),n=Math.floor(n),s[r]=e,s[r+1]=n,s[r+2]=e+1,s[r+3]=n+1,s[r+4]=0,s[r+5]=0,s[r+6]=0,s[r+7]=0,o[r+8]=ca(a,this._s[wa]),o[r+9]=(this._s[ga]&~xo|ql<<16)>>>0,o[r+10]=this._s[Rr],s[r+11]=.5,this}line(e,n,a,r,s,o){if(!(s>=0&&s<=4096))throw new RangeError(`r.batch.line(x0, y0, x1, y1, width, color): width ${s} is not a px width (PixelBuf.line takes color, width; r.batch.line takes width, color)`);return s>=1.5?this.capsule(e,n,a,r,s*.5,s*.5,o):(this._thin(e,n,a,r,ca(o,this._s[wa]),this._s[ga]),this)}_thin(e,n,a,r,s,o){let i=a-e,l=r-n,c=0;if(Math.abs(i)>=Math.abs(l)?i<0:l<0){let d=e;e=a,a=d,d=n,n=r,r=d,c=Wl}let f=this._next(),u=this._f,h=this._u;u[f]=e,u[f+1]=n,u[f+2]=a,u[f+3]=r,u[f+4]=0,u[f+5]=0,u[f+6]=0,u[f+7]=0,h[f+8]=s,h[f+9]=(o&~(xo|ti)|ws<<16|c)>>>0,h[f+10]=this._s[Rr],u[f+11]=.5}capsule(e,n,a,r,s,o,i){return this._capsule(e,n,a,r,s,o,ca(i,this._s[wa]),this._s[ga],this._s[pr],0,!0),this}_capsule(e,n,a,r,s,o,i,l,c,f,u){s<0&&(s=0),o<0&&(o=0);let h=s>o?s:o;if(h<Lr){u&&this._thin(e,n,a,r,i,(l|f)>>>0);return}let d=a-e,m=r-n,w=s-o;if(d*d+m*m<=w*w+1e-6){s>=o?this._circle(e,n,s,i,l,c):this._circle(a,r,o,i,l,c);return}let y=this._next(),M=this._f,z=this._u;M[y]=e,M[y+1]=n,M[y+2]=a,M[y+3]=r,M[y+4]=s,M[y+5]=o,M[y+6]=0,M[y+7]=0,z[y+8]=i,z[y+9]=(l|gs<<16|f|(u&&(s<Lr||o<Lr)?ti:0))>>>0,z[y+10]=c,M[y+11]=h}circle(e,n,a,r){return a<Lr?this.pixel(e,n,r):(this._circle(e,n,a,ca(r,this._s[wa]),this._s[ga],this._s[pr]),this)}_circle(e,n,a,r,s,o){let i=this._next(),l=this._f,c=this._u;l[i]=e,l[i+1]=n,l[i+2]=a,l[i+3]=0,l[i+4]=0,l[i+5]=0,l[i+6]=0,l[i+7]=0,c[i+8]=r,c[i+9]=(s|bs<<16)>>>0,c[i+10]=o,l[i+11]=a}ellipse(e,n,a,r,s,o){a<.5&&(a=.5),r<.5&&(r=.5);let i=this._next(),l=this._f,c=this._u;return l[i]=e,l[i+1]=n,l[i+2]=a,l[i+3]=r,l[i+4]=s?Math.cos(s):1,l[i+5]=s?Math.sin(s):0,l[i+6]=0,l[i+7]=0,c[i+8]=ca(o,this._s[wa]),c[i+9]=(this._s[ga]|cf<<16)>>>0,c[i+10]=this._s[pr],l[i+11]=a<r?a:r,this}tri(e,n,a,r,s,o,i){let l=(a-e)*(o-n)-(s-e)*(r-n);if(l===0)return this;let c=a-e,f=r-n,u=s-a,h=o-r,d=e-s,m=n-o,w=Math.sqrt(c*c+f*f)+Math.sqrt(u*u+h*h)+Math.sqrt(d*d+m*m),y=ca(i,this._s[wa]);return yo[1]=Math.abs(l)/w,l>0?this._poly3(e,n,a,r,s,o,y,7):this._poly3(e,n,s,o,a,r,y,7),this}quad(e,n,a,r,s,o,i,l,c){let f=e*r-a*n+(a*o-s*r)+(s*l-i*o)+(i*n-e*l);if(f===0)return this;let u=a-e,h=r-n,d=s-a,m=o-r,w=i-s,y=l-o,M=e-i,z=n-l,x=Math.sqrt(u*u+h*h)+Math.sqrt(d*d+m*m)+Math.sqrt(w*w+y*y)+Math.sqrt(M*M+z*z),p=ca(c,this._s[wa]);return yo[1]=Math.abs(f)/x,f>0?this._poly4(e,n,a,r,s,o,i,l,p,15):this._poly4(e,n,i,l,s,o,a,r,p,15),this}_poly3(e,n,a,r,s,o,i,l){let c=this._next(),f=this._f,u=this._u;f[c]=e,f[c+1]=n,f[c+2]=a,f[c+3]=r,f[c+4]=s,f[c+5]=o,f[c+6]=s,f[c+7]=o,u[c+8]=i,u[c+9]=(this._s[ga]|$l<<16|l<<24)>>>0,u[c+10]=this._s[pr],f[c+11]=yo[1]}_poly4(e,n,a,r,s,o,i,l,c,f){let u=this._next(),h=this._f,d=this._u;h[u]=e,h[u+1]=n,h[u+2]=a,h[u+3]=r,h[u+4]=s,h[u+5]=o,h[u+6]=i,h[u+7]=l,d[u+8]=c,d[u+9]=(this._s[ga]|Gl<<16|f<<24)>>>0,d[u+10]=this._s[pr],h[u+11]=yo[1]}_load(e){let n=e.length;if(n===0)return 0;if(ArrayBuffer.isView(e))return this._scratch.length<n&&(this._scratch=new Float32Array(n*2)),this._scratch.set(e),n>>1;let a=e[0];if(typeof a=="number")return this._scratch.length<n&&(this._scratch=new Float32Array(n*2)),this._scratch.set(e),n>>1;let r=n;this._scratch.length<r*2&&(this._scratch=new Float32Array(r*4));let s=this._scratch;if(a.length!==void 0)for(let o=0;o<r;o++){let i=e[o];s[o*2]=i[0],s[o*2+1]=i[1]}else for(let o=0;o<r;o++){let i=e[o];s[o*2]=i.x,s[o*2+1]=i.y}return r}poly(e,n){let a=this._load(e);if(a<3)return this;let r=this._scratch,s=0,o=0;for(let h=0,d=a-1;h<a;d=h++){s+=r[d*2]*r[h*2+1]-r[h*2]*r[d*2+1];let m=r[h*2]-r[d*2],w=r[h*2+1]-r[d*2+1];o+=Math.sqrt(m*m+w*w)}if(s===0)return this;let i=ca(n,this._s[wa]),l=Math.abs(s)/o;if(s<0)for(let h=0,d=a-1;h<d;h++,d--){let m=r[h*2];r[h*2]=r[d*2],r[d*2]=m,m=r[h*2+1],r[h*2+1]=r[d*2+1],r[d*2+1]=m}let c=this._s[ga],f=this._s[pr],u=1;for(;u+2<a;){let h=6|(u===1?1:0)|(u+2===a-1?8:0),d=u*2,m=this._next(),w=this._f,y=this._u;w[m]=r[0],w[m+1]=r[1],w[m+2]=r[d],w[m+3]=r[d+1],w[m+4]=r[d+2],w[m+5]=r[d+3],w[m+6]=r[d+4],w[m+7]=r[d+5],y[m+8]=i,y[m+9]=(c|Gl<<16|h<<24)>>>0,y[m+10]=f,w[m+11]=l,u+=2}if(u+1<a){let h=u*2,d=this._next(),m=this._f,w=this._u;m[d]=r[0],m[d+1]=r[1],m[d+2]=r[h],m[d+3]=r[h+1],m[d+4]=r[h+2],m[d+5]=r[h+3],m[d+6]=r[h+2],m[d+7]=r[h+3],w[d+8]=i,w[d+9]=(c|$l<<16|(6|(u===1?1:0))<<24)>>>0,w[d+10]=f,m[d+11]=l}return this}strip(e,n,a){let r=this._load(e);if(r<2)return this;this._sx.length<r&&(this._sx=new Float32Array(r*2),this._sy=new Float32Array(r*2));let s=this._scratch,o=this._sx,i=this._sy;for(let f=0;f<r;f++)o[f]=s[f*2],i[f]=s[f*2+1];if(typeof n=="number")return this.polyline(o,i,r,n,a);let l=typeof n=="function"?r:n.length;this._sw.length<(l>r?l:r)&&(this._sw=new Float64Array((l>r?l:r)*2));let c=this._sw;if(typeof n=="function"){let f=1/(r-1);c[0]=n(0);for(let u=1;u<r;u++)c[u]=n(u*f)}else c.set(n);return this.polyline(o,i,r,c,a)}polyline(e,n,a,r,s,o=0){if(a<2)return this;if(!ArrayBuffer.isView(e)||!ArrayBuffer.isView(n)){let u=e.length>n.length?e.length:n.length;this._sx.length<u&&(this._sx=new Float32Array(u*2),this._sy=new Float32Array(u*2)),this._sx.set(e),this._sy.set(n),e=this._sx,n=this._sy}if(typeof r!="number"&&!ArrayBuffer.isView(r)){let u=r.length;this._sw.length<u&&(this._sw=new Float64Array(u*2)),this._sw.set(r),r=this._sw}let i=ca(s,this._s[wa]),l=(this._s[ga]&~xo)>>>0,c=a>2?g1:0,f=typeof r=="number"?null:r;return yo[0]=typeof r=="number"?r:0,this._s[mr]>=0?(this._chainXY(e,n,a,o,f,ca(this._s[mr],this._s[wa]),(l&-65281)>>>0,c,0,!0),this._chainXY(e,n,a,o,f,i,l,c,1,!1)):this._chainXY(e,n,a,o,f,i,l,c,0,!0),this}_chainXY(e,n,a,r,s,o,i,l,c,f){let u=((i|l)&~(xo|ti))>>>0,h=yo[0]*.5-c,d=Math.max(0,s!==null?s[r]*.5-c:h);for(let m=0;m+1<a;m++){let w=r+m,y=Math.max(0,s!==null?s[w+1]*.5-c:h),M=e[w],z=n[w],x=e[w+1],p=n[w+1],b=d>y?d:y,g=x-M,T=p-z,R=d-y;if(b<Lr){if(f){let _=0;if(Math.abs(g)>=Math.abs(T)?g<0:T<0){let H=M;M=x,x=H,H=z,z=p,p=H,_=Wl}let G=this._next(),I=this._f,B=this._u;I[G]=M,I[G+1]=z,I[G+2]=x,I[G+3]=p,I[G+4]=0,I[G+5]=0,I[G+6]=0,I[G+7]=0,B[G+8]=o,B[G+9]=(u|ws<<16|_)>>>0,B[G+10]=this._s[Rr],I[G+11]=.5}}else if(g*g+T*T<=R*R+1e-6){let _=this._next(),G=this._f,I=this._u;G[_]=d>=y?M:x,G[_+1]=d>=y?z:p,G[_+2]=b,G[_+3]=0,G[_+4]=0,G[_+5]=0,G[_+6]=0,G[_+7]=0,I[_+8]=o,I[_+9]=(i|bs<<16)>>>0,I[_+10]=this._s[Rr],G[_+11]=b}else{let _=this._next(),G=this._f,I=this._u;G[_]=M,G[_+1]=z,G[_+2]=x,G[_+3]=p,G[_+4]=d,G[_+5]=y,G[_+6]=0,G[_+7]=0,I[_+8]=o,I[_+9]=(i|gs<<16|l|(f&&(d<Lr||y<Lr)?ti:0))>>>0,I[_+10]=this._s[Rr],G[_+11]=b}d=y}}lines(e,n,a=-1,r=0){if(!ArrayBuffer.isView(e)){let u=e.length;this._lb.length<u&&(this._lb=new Float64Array(u*2)),this._lb.set(e),e=this._lb}let s=this._s[wa],o=this._s[ga],i=this._s[pr],l=(o&~(xo|ti))>>>0,c=a>=0,f=c?ca(a|0,s):0;for(let u=0;u<n;u++){let h=(r+u)*go,d=e[h],m=e[h+1],w=e[h+2],y=e[h+3],M=e[h+4]*.5,z=c?f:ca(e[h+5]|0,s),x=w-d,p=y-m;if(M<Lr){let b=0;if(Math.abs(x)>=Math.abs(p)?x<0:p<0){let _=d;d=w,w=_,_=m,m=y,y=_,b=Wl}let g=this._next(),T=this._f,R=this._u;T[g]=d,T[g+1]=m,T[g+2]=w,T[g+3]=y,T[g+4]=0,T[g+5]=0,T[g+6]=0,T[g+7]=0,R[g+8]=z,R[g+9]=(l|ws<<16|b)>>>0,R[g+10]=this._s[Rr],T[g+11]=.5}else if(x*x+p*p<=1e-6){let b=this._next(),g=this._f,T=this._u;g[b]=d,g[b+1]=m,g[b+2]=M,g[b+3]=0,g[b+4]=0,g[b+5]=0,g[b+6]=0,g[b+7]=0,T[b+8]=z,T[b+9]=(o|bs<<16)>>>0,T[b+10]=i,g[b+11]=M}else{let b=this._next(),g=this._f,T=this._u;g[b]=d,g[b+1]=m,g[b+2]=w,g[b+3]=y,g[b+4]=M,g[b+5]=M,g[b+6]=0,g[b+7]=0,T[b+8]=z,T[b+9]=(o|gs<<16)>>>0,T[b+10]=i,g[b+11]=M}}return this}init(e){this._gl=e,this._prog=De(e,uf,hf,"batch"),this._vao=e.createVertexArray(),this._vbo=e.createBuffer(),e.bindVertexArray(this._vao),e.bindBuffer(e.ARRAY_BUFFER,this._vbo);let n=(a,r,s,o,i,l=!1)=>{e.enableVertexAttribArray(a),l?e.vertexAttribIPointer(a,r,s,Jo,i):e.vertexAttribPointer(a,r,s,o,Jo,i),e.vertexAttribDivisor(a,1)};n(0,4,e.FLOAT,!1,0),n(1,4,e.FLOAT,!1,16),n(2,4,e.UNSIGNED_BYTE,!0,32),n(3,4,e.UNSIGNED_BYTE,!1,36,!0),n(4,4,e.UNSIGNED_BYTE,!0,40),n(5,1,e.FLOAT,!1,44),e.bindVertexArray(null),e.bindBuffer(e.ARRAY_BUFFER,null)}flush(e,n,a,r){let s=this._gl,o=this.count;return this.lastCount=o,!s||!this._prog||o===0?0:(s.bindVertexArray(this._vao),s.bindBuffer(s.ARRAY_BUFFER,this._vbo),s.bufferData(s.ARRAY_BUFFER,this._cap*Jo,s.STREAM_DRAW),s.bufferSubData(s.ARRAY_BUFFER,0,this._u,0,o*ks),s.useProgram(this._prog.program),s.uniform2f(this._prog.loc.u_origin,e,n),s.uniform2f(this._prog.loc.u_bufSize,a,r),s.drawArraysInstanced(s.TRIANGLE_STRIP,0,4,o),s.bindVertexArray(null),this._uploaded=o,o)}redraw(e,n,a,r){let s=this._gl,o=this._uploaded<this.count?this._uploaded:this.count;return!s||!this._prog||o===0?0:(s.bindVertexArray(this._vao),s.useProgram(this._prog.program),s.uniform2f(this._prog.loc.u_origin,e,n),s.uniform2f(this._prog.loc.u_bufSize,a,r),s.drawArraysInstanced(s.TRIANGLE_STRIP,0,4,o),s.bindVertexArray(null),o)}dispose(){let e=this._gl;e&&(this._prog&&e.deleteProgram(this._prog.program),this._vao&&e.deleteVertexArray(this._vao),this._vbo&&e.deleteBuffer(this._vbo),this._prog=null,this._vao=null,this._vbo=null,this._gl=null)}}});function xf(t,e){Vl.set(t,e),ci.delete(t),vo.delete(t)}function A1(t){return[yr(t>>16&255),yr(t>>8&255),yr(t&255)]}function yf(t,e,n){let a=Math.cbrt(.4122214708*t+.5363325363*e+.0514459929*n),r=Math.cbrt(.2119034982*t+.6806995451*e+.1073969566*n),s=Math.cbrt(.0883024619*t+.2817188376*e+.6299787005*n);Mr[0]=.2104542553*a+.793617785*r-.0040720468*s,Mr[1]=1.9779984951*a-2.428592205*r+.4505937099*s,Mr[2]=.0259040371*a+.7827717662*r-.808675766*s}function Mf(t,e={}){let n=typeof performance<"u"?()=>performance.now():()=>0,a=e.size??64,r=e.maxDitherDist??.25,s=e.deadZone??.08,o=e.chromaWeight??4,i=Math.min(256,t.length);if(i<1)throw new Error("[palette] empty palette");let l=n(),c=new Uint8Array(256*4),f=new Float64Array(i*3);for(let H=0;H<i;H++){let Z=t[H],J=Z>>16&255,V=Z>>8&255,q=Z&255;c[H*4]=J,c[H*4+1]=V,c[H*4+2]=q,c[H*4+3]=255,yf(yr(J),yr(V),yr(q)),f[H*3]=Mr[0],f[H*3+1]=Mr[1],f[H*3+2]=Mr[2]}let u=Array.from({length:i},(H,Z)=>Z).sort((H,Z)=>f[H*3]-f[Z*3]),h=new Float64Array(i),d=new Float64Array(i),m=new Float64Array(i),w=new Int32Array(i);for(let H=0;H<i;H++){let Z=u[H];h[H]=f[Z*3],d[H]=f[Z*3+1],m[H]=f[Z*3+2],w[H]=Z}let y=new Int32Array(i+1),M=[],z=[];for(let H=0;H<i;H++){y[H]=M.length;for(let Z=0;Z<i;Z++){if(Z===H)continue;let J=f[H*3]-f[Z*3],V=(f[H*3+1]-f[Z*3+1])*o,q=(f[H*3+2]-f[Z*3+2])*o,W=J*J+V*V+q*q;if(W>1e-10&&W<=r*r){let v=f[Z*3]-f[H*3],A=f[Z*3+1]-f[H*3+1],E=f[Z*3+2]-f[H*3+2];M.push(Z),z.push(v,A,E,v*v+A*A+E*E)}}}y[i]=M.length;let x=Int32Array.from(M),p=Float64Array.from(z),b=new Float64Array(a);for(let H=0;H<a;H++){let Z=(H+.5)/a;b[H]=Z<=.04045?Z/12.92:Math.pow((Z+.055)/1.055,2.4)}let g=new Uint8Array(a*a*a*4),T={size:a,data:g,palette:c,count:i,buildMs:0},R=0,_=!1,G=n()-l;function I(H){let Z=H*a*a*4,J=b[H];for(let V=0;V<a;V++){let q=b[V],W=-1;for(let v=0;v<a;v++,Z+=4){let A=b[v],E=Math.cbrt(.4122214708*A+.5363325363*q+.0514459929*J),L=Math.cbrt(.2119034982*A+.6806995451*q+.1073969566*J),X=Math.cbrt(.0883024619*A+.2817188376*q+.6299787005*J),j=.2104542553*E+.793617785*L-.0040720468*X,P=1.9779984951*E-2.428592205*L+.4505937099*X,Y=.0259040371*E+.7827717662*L-.808675766*X,k=0,F=i;for(;k<F;){let kt=k+F>>1;h[kt]<j?k=kt+1:F=kt}let O=k,$=k-1,rt=0,Mt=1/0;if(W>=0){let kt=f[W*3]-j,$t=P-f[W*3+1],xt=Y-f[W*3+2];Mt=(kt*kt+$t*$t+xt*xt)*(1+1e-12)+1e-300}for(;;){let kt=!1;if(O<i){let $t=h[O]-j;if($t*$t<Mt){let xt=P-d[O],Gt=Y-m[O],K=$t*$t+xt*xt+Gt*Gt;K<Mt&&(Mt=K,rt=w[O]),O++,kt=!0}else O=i}if($>=0){let $t=h[$]-j;if($t*$t<Mt){let xt=P-d[$],Gt=Y-m[$],K=$t*$t+xt*xt+Gt*Gt;K<Mt&&(Mt=K,rt=w[$]),$--,kt=!0}else $=-1}if(!kt)break}W=rt;let St=rt,Nt=0,It=Mt,At=f[rt*3],tt=f[rt*3+1],zt=f[rt*3+2],at=j-At,dt=P-tt,vt=Y-zt;for(let kt=y[rt],$t=y[rt+1];kt<$t;kt++){let xt=kt*4,Gt=p[xt],K=p[xt+1],lt=p[xt+2],ht=at*Gt+dt*K+vt*lt;if(ht<=0)continue;let ct=ht/p[xt+3];ct>.5&&(ct=.5);let ot=At+Gt*ct-j,ft=tt+K*ct-P,mt=zt+lt*ct-Y,wt=ot*ot+ft*ft+mt*mt;wt<It-1e-9&&(It=wt,St=x[kt],Nt=ct)}Nt<s&&(Nt=0),g[Z]=rt,g[Z+1]=St,g[Z+2]=Math.round(Nt*510),g[Z+3]=255}}}function B(){let H=Z=>Math.min(a-1,Z*a/255|0);for(let Z=0;Z<i;Z++){let J=H(c[Z*4]),V=H(c[Z*4+1]),q=H(c[Z*4+2]);for(let v=-1;v<=1;v++)for(let A=-1;A<=1;A++)for(let E=-1;E<=1;E++){let L=J+E,X=V+A,j=q+v;if(L<0||X<0||j<0||L>=a||X>=a||j>=a)continue;let P=(L+a*(X+a*j))*4;g[P]===Z&&(g[P+2]=0)}let W=(J+a*(V+a*q))*4;g[W]=Z,g[W+1]=Z,g[W+2]=0}}return{lut:T,get done(){return _},get progress(){return _?1:R/(a+1)},step(H=1/0){if(_)return!0;let Z=n();do I(R++);while(R<a&&n()-Z<H);return R>=a&&(B(),_=!0),G+=n()-Z,T.buildMs=G,_}}}function pf(t,e={}){let n=Mf(t,e);return n.step(1/0),n.lut}function wf(t,e={}){let n=typeof t=="string"?ci.get(t):Ts.get(t);if(n)return Promise.resolve(n);let a=vo.get(t);if(a)return a.promise;let r=typeof t=="string"?Vl.get(t):t;if(!r)return Promise.resolve(null);let s=Mf(r),o=e.sliceMs??4,i=(async()=>{for(;!s.done;){if(await T1(),vo.get(t)!==l)return typeof t=="string"?Yl(t):s.lut;s.step(o)}return gf(t,s.lut),s.lut})(),l={builder:s,promise:i};return vo.set(t,l),i}function gf(t,e){vo.delete(t),typeof t=="string"?ci.set(t,e):Ts.set(t,e)}function Yl(t){let e=vo.get(t);if(e)return e.builder.step(1/0),gf(t,e.builder.lut),e.builder.lut;if(typeof t=="string"){let a=ci.get(t);if(!a){let r=Vl.get(t);if(!r)return null;a=pf(r),ci.set(t,a)}return a}let n=Ts.get(t);return n||(n=pf(t),Ts.set(t,n)),n}function fi(t){return yf(yr(t>>16&255),yr(t>>8&255),yr(t&255)),[Mr[0],Mr[1],Mr[2]]}function Ss(t,e,n){let a=(t+.3963377774*e+.2158037573*n)**3,r=(t-.1055613458*e-.0638541728*n)**3,s=(t-.0894841775*e-1.291485548*n)**3,o=i=>{let l=i<=.0031308?i*12.92:1.055*Math.pow(Math.max(0,i),.4166666666666667)-.055;return Math.max(0,Math.min(255,Math.round(l*255)))};return o(4.0767416621*a-3.3077115913*r+.2309699292*s)<<16|o(-1.2684380046*a+2.6097574011*r-.3413193965*s)<<8|o(-.0041960863*a-.7034186147*r+1.707614701*s)}function Xn(t,e,n={}){if(!t||!t.length)throw new Error("rampFrom: at least one anchor");let a=Math.max(1,e|0),r=t.map(fi);if(r.length===1){let[i,l,c]=r[0],f=n.spread??.3,u=Math.max(.04,i-f),h=Math.min(.98,i+f),d=[];for(let m=0;m<a;m++){let w=a===1?.5:m/(a-1),y=u+(h-u)*w,M=1-Math.min(1,Math.abs(y-i)/Math.max(.001,f))*.6;d.push(Ss(y,l*M,c*M))}return d}let s=[],o=r.length-1;for(let i=0;i<a;i++){let l=a===1?0:i/(a-1)*o,c=Math.min(o-1,Math.floor(l)),f=l-c,u=r[c],h=r[c+1];s.push(Ss(u[0]+(h[0]-u[0])*f,u[1]+(h[1]-u[1])*f,u[2]+(h[2]-u[2])*f))}return s}function S1(t=16,e=.15,n=.96){let a=[];for(let r=0;r<t;r++)a.push(Ss(e+(n-e)*(t===1?0:r/(t-1)),0,0));return a}function bf(t){let e=E1(t);if(e.count>256)throw new Error(e.message);return e.colors}function E1(t,e={}){let n=[],a=new Set,r=[],s=y=>(y=y&16777215,a.has(y)?0:(a.add(y),n.push(y),1)),o=t&&t.names||[];(t&&t.ramps||[]).forEach((y,M)=>{let z=Array.isArray(y)?y:Xn(y.anchors,y.steps,{spread:y.spread}),x=0;for(let p of z)x+=s(p);r.push({name:o[M]??`ramp ${M}`,size:z.length,adds:x})});let i=0;for(let y of t&&t.colors||[])i+=s(y);if(i&&r.push({name:"colors",size:(t&&t.colors||[]).length,adds:i}),t&&t.grey){i=0;for(let y of S1(t.grey))i+=s(y);r.push({name:"grey",size:t.grey,adds:i})}let l=e.twin??.012,c=n.map(fi),f=0;for(let y=0;y<c.length;y++)for(let M=0;M<y;M++)if(Math.hypot(c[y][0]-c[M][0],c[y][1]-c[M][1],c[y][2]-c[M][2])<l){f++;break}let u=n.length,h=e.near??224,d=u<=256,m=[...r].sort((y,M)=>M.adds-y.adds).slice(0,5).map(y=>`${y.name} +${y.adds}`).join(", "),w=`palette: ${u} colours of 256 (${256-u} left)`;return u>h&&(w=(d?`palette: ${u} colours (near the cap: at most 256, ${256-u} left).`:`buildPalette: ${u} colours (at most 256: ${u-256} over).`)+` Biggest additions: ${m}. ${f} colours are near-twins of another (Oklab < ${l}). What to cut: fewer steps in mix / lit ramps (4\u20135 instead of 6\u20139); slice each ramp to the steps a plane really paints (body \xB1 2) before mixRamps / litRamp; mix ramps only for materials a light covers in BIG areas (props snap fine to their own ramps); one ramp per far plane, not per object; drop \`grey\` when the materials already hold neutrals.`),{count:u,left:256-u,colors:n,ramps:r,twins:f,ok:d,message:w}}function Kl(t,e={}){let n=e.exposure??1,a=e.tint??[1,1,1],r=e.shoulder??.6,s=e.contrast??1,o=e.saturation??1,i=[0,0,0];for(let f=0;f<3;f++){let u=Math.max(0,t[f]*n*a[f]);r<.999&&u>r&&(u=r+(1-r)*(1-Math.exp(-(u-r)/(1-r)))),u=Math.min(1,u),i[f]=u<=.0031308?u*12.92:1.055*Math.pow(u,1/2.4)-.055,i[f]=(i[f]-.5)*s+.5}let l=.2126*i[0]+.7152*i[1]+.0722*i[2],c=0;for(let f=0;f<3;f++)c=c<<8|Math.max(0,Math.min(255,Math.round((l+(i[f]-l)*o)*255)));return c}function z1(t,e,n={}){let a=n.fill??[.1,.1,.1],r=Math.max(2,n.steps??6),s=Math.max(2,n.levels??12),o=n.litClamp??.7,i=t.length,l=Math.round((n.from??.15)*(i-1)),c=Math.round((n.to??.85)*(i-1)),f=[];for(let m=Math.min(l,c);m<=Math.max(l,c);m++){let w=A1(t[m]);for(let y=0;y<s;y++){let M=y/(s-1),z=[0,0,0];for(let b=0;b<3;b++)z[b]=w[b]*(a[b]+e[b]*M);let x=Math.max(z[0],z[1],z[2]);if(x>o)for(let b=0;b<3;b++)z[b]*=o/x;if(n.fog&&n.fogAmount)for(let b=0;b<3;b++)z[b]+=(n.fog[b]-z[b])*n.fogAmount;let p=Kl(z,n.grade);f.push([fi(p)[0],p])}}f.sort((m,w)=>m[0]-w[0]);let u=f[0][0],h=f[f.length-1][0],d=[];for(let m=0;m<r;m++){let w=u+(h-u)*m/r,y=u+(h-u)*(m+1)/r,M=0,z=0,x=0,p=0;for(let[b,g]of f){if(b<w||(m<r-1?b>=y:b>h))continue;let T=fi(g);M+=T[0],z+=T[1],x+=T[2],p++}if(p){let b=Ss(M/p,z/p,x/p);d[d.length-1]!==b&&d.push(b)}}return d}function _f(t,e,n={}){let a=[];for(let r of t)for(let s of e)a.push(z1(r,s,n));return a}var yr,Vl,ci,Ts,Mr,vo,T1,ko=Je(()=>{yr=t=>{let e=t/255;return e<=.04045?e/12.92:Math.pow((e+.055)/1.055,2.4)},Vl=new Map,ci=new Map,Ts=new WeakMap;Mr=new Float64Array(3);vo=new Map,T1=()=>new Promise(t=>{if(typeof MessageChannel<"u"){let e=new MessageChannel;e.port1.onmessage=()=>{e.port1.close(),t(void 0)},e.port2.postMessage(0)}else setTimeout(t,0)})});function vf(t){let e={on:!1,floor:0,ceil:2,win:120,downWins:2,n:0,slow:0,fast:0,slowWins:0,backoff:1,hold:0,probing:!1,skip:!0,verify:!1,changes:0,last:"",from:0,everFast:!1},n=new Float64Array(12),a=0,r=1,s=2,o=3,i=4,l=5,c=6,f=7,u=8,h=9,d=10,m=11;n[s]=1/0,n[l]=18.5,n[o]=18.5,n[c]=2e4,n[u]=2e3;function w(){e.n=0,e.slow=0,e.fast=0,n[r]=0,n[f]=0}function y(p,b){p>e.hold&&(e.hold=p);let g=b+750*p/45;g>n[h]&&(n[h]=g)}function M(p,b,g){t.apply(Ua[p],b),e.hold=0,n[h]=0,y(45,g),w(),e.slowWins=0,e.everFast=!1,e.changes++,e.last=b}function z(p,b,g=!1){let T=Ua.indexOf(t.tier());T<=e.floor||(e.probing&&(e.probing=!1,e.backoff=Math.min(16,e.backoff*2)),M(g?e.floor:T-1,"slow",p),e.verify=!0,e.from=T,n[m]=b)}function x(p,b){if(!e.verify||(e.verify=!1,b<=.85*n[m]))return!0;let g=Ua.indexOf(t.tier());return b>250&&(b=250),b<n[s]&&(n[s]=b),n[o]=Math.max(n[l],n[s]*1.3),g<e.ceil&&M(Math.min(e.ceil,Math.max(g+1,e.from)),"same",p),!1}return{get on(){return e.on},set(p,b=0){if(!p){e.on=!1,e.probing=!1;return}let g=typeof p=="object"?p:{},T=Ua.indexOf(g.floor??"low"),R=Ua.indexOf(g.ceil??"high");e.floor=T<0?0:T,e.ceil=Math.max(e.floor,R<0?2:R),n[l]=typeof g.slowMs=="number"&&g.slowMs>0?g.slowMs:18.5,n[c]=typeof g.upAfterMs=="number"&&g.upAfterMs>=0?g.upAfterMs:2e4,n[u]=typeof g.windowMs=="number"&&g.windowMs>0?g.windowMs:2e3,e.win=Math.max(3,(typeof g.windowFrames=="number"?g.windowFrames:120)|0),e.downWins=Math.max(1,(typeof g.downWindows=="number"?g.downWindows:2)|0),e.on||(w(),e.slowWins=0,e.backoff=1,e.probing=!1,e.skip=!0,e.verify=!1,e.everFast=!1,n[i]=0,n[s]=1/0,n[o]=n[l],n[d]=0,e.hold=0,n[h]=0,y(30,b)),e.on=!0},get floorIndex(){return e.floor},get ceilIndex(){return e.ceil},frame(p){if(!e.on)return;let b=p-n[a];if(n[a]=p,e.skip){e.skip=!1;return}if(!(b>0)||b>2e4)return;if(e.hold>0){if(p<n[h]){e.hold--;return}e.hold=0}if(e.n++,n[f]+=b,n[r]+=b>250?250:b,b>n[o]&&e.slow++,b<(n[s]<1/0?Math.max(66,n[s]*1.3):66)&&(e.fast++,e.everFast=!0),e.fast===0&&(e.n>=3&&n[f]>=1e3||e.n>=2&&n[f]>=3e3||!e.everFast&&b>=2e3)){let G=n[f]/e.n;n[d]=G,n[i]=0,w(),e.slowWins=0,x(p,G)&&z(p,G,!0);return}if(e.n<3||e.n<e.win&&n[f]<n[u])return;let g=n[r]/e.n,T=e.slow>e.n*.1,R=n[f],_=R/e.n;if(n[d]=_,Ua.indexOf(t.tier())<=e.floor&&g<n[s]&&(n[s]=g),n[o]=n[s]<1/0?Math.max(n[l],n[s]*1.3):n[l],w(),!!x(p,_)){if(!T){e.slowWins=0,n[i]+=R,e.probing&&n[i]>8e3&&(e.probing=!1,e.backoff=1);return}n[i]=0,!(++e.slowWins<e.downWins)&&(e.slowWins=0,z(p,_))}},newScene(p){if(w(),e.slowWins=0,e.verify=!1,e.hold=0,n[h]=0,y(45,p),!e.on)return;let b=Ua.indexOf(t.tier());b<e.ceil&&n[i]>=n[c]*e.backoff&&(n[i]=0,e.probing=!0,M(b+1,"probe",p))},hold(p,b){e.on&&y(p,b)},hidden(){e.skip=!0},info(p){return{tier:p,floor:Ua[e.floor],ceil:Ua[e.ceil],slowWindows:e.slowWins,probing:e.probing,changes:e.changes,last:e.last,thresholdMs:n[o],goodMs:n[i],avgMs:n[d],windowFrames:e.n,held:e.hold}}}}var Ua,Zl=Je(()=>{Ua=["low","med","high"]});var kf,Af,Tf,Sf=Je(()=>{Ca();kf=`${In}
${Pa}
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
`});function Rf(t,e,n){let a=n.width,r=n.height,s=n.depth||xn,o=s.bgStart,i=Math.round(s.playMin*255),l={internalFormat:t.RG8,format:t.RG,type:t.UNSIGNED_BYTE},c=ke(t,{width:a,height:r,depth:!0,attachments:[{},{},l]}),f=an(t,{width:1,height:1,...l,data:new Uint8Array(2)}),u=De(t,Ye,kf,"sky"),h=De(t,Af,Tf,"layer");t.useProgram(h.program),t.uniform1i(h.loc.u_albedo,0),t.uniform1i(h.loc.u_aux,1),t.uniform1i(h.loc.u_mat,2),t.uniform1i(h.loc.u_hasMat,0),t.uniform2f(h.loc.u_bufSize,a,r);let d=[],m=null,w=null,y=0,M=!1,z=new Set,x={count:1,world:0,sky:-1,far:-1,farPar:new Float32Array(2),camRange:new Float32Array(2),scroll:new Int32Array(qe*2),par:new Float32Array(qe*2),z:new Float32Array(qe).fill(-10),frac:new Float64Array(qe*2),anchor:new Int32Array(qe*2),kind:new Uint8Array(qe),px:new Float64Array(qe),py:new Float64Array(qe),lx:new Float64Array(qe),ly:new Float64Array(qe)},p=!1,b=new Float32Array(3),g=new Float32Array(6),T={layers:0,chunks:0,bytes:0,fullBytes:0,reused:0,created:0,uploads:0,rectUploads:0};function R(){for(let j of d)for(let P of j.chunks)P.tex&&t.deleteTexture(P.tex),P.aux&&t.deleteTexture(P.aux),P.mat&&t.deleteTexture(P.mat);d=[]}function _(j){let P=[{kind:0,z:s.Z.SURFACE,px:1,py:1,lx:0,ly:0}],Y=!1,k=null;for(let F of j){let O=F.parallax?F.parallax[0]:1,$=F.parallax?F.parallax[1]:1;O===1&&$===1||(F.z>=s.skyZ&&(Y=!0),F.z>o&&(!k||F.z>k.z)&&(k=F),P.push({kind:1,z:F.z,px:O,py:$,lx:F.x||0,ly:F.y||0}))}if(!Y&&!k&&P.push({kind:2,z:1,px:0,py:0,lx:0,ly:0}),P.sort((F,O)=>F.z-O.z),P.length>qe)for(p||(p=!0,console.warn(`[gbuffer] more than ${qe-2} parallax layers: the farthest share the world scroll class`));P.length>qe;){let F=P.length-1;for(;F>=0&&P[F].kind!==1;)F--;P.splice(F,1)}x.count=P.length,x.sky=-1,x.far=-1,x.z.fill(-10);for(let F=0;F<P.length;F++){let O=P[F];x.kind[F]=O.kind,x.px[F]=O.px,x.py[F]=O.py,x.lx[F]=O.lx,x.ly[F]=O.ly,x.par[F*2]=O.px,x.par[F*2+1]=O.py,O.kind===0?x.world=F:O.kind===2&&(x.sky=F),O.kind===1&&(x.z[F]=O.z,k&&O.z===k.z&&(x.far=F))}x.far>=0&&!Y&&(x.sky=x.far),x.farPar[0]=x.far>=0?x.px[x.far]:1,x.farPar[1]=x.far>=0?x.py[x.far]:1,x.camRange[0]=k&&x.farPar[0]>0?Math.max(0,Math.round((k.width-(a-2*On))/x.farPar[0])):0,x.camRange[1]=k&&x.farPar[1]>0?Math.max(0,Math.round((k.height-(r-2*On))/x.farPar[1])):0}function G(j,P,Y,k,F,O){for(let $=k;$<O;$++){let rt=$*P;for(let Mt=Y;Mt<F;Mt++)if((j[rt+Mt]&255)!==0)return 1}return 0}function I(j,P,Y,k,F,O){for(let $=k;$<O;$++){let rt=$*P;for(let Mt=Y;Mt<F;Mt++){let St=j[rt+Mt];if((St&65280)!==0){let Nt=St&255;if(Nt>=i&&Nt<=R1)return!0}}}return!1}function B(j,P){return(j.byteOffset&3)===0?new Uint32Array(j.buffer,j.byteOffset,P):null}function H(j,P,Y,k){let F=[],O=new Map;for(let $=0;$<Y;$++){let rt=new Map,Mt=0;for(;Mt<P;){if(!(j[$*P+Mt]&1)){Mt++;continue}let St=Mt;for(;St<P&&j[$*P+St]&1&&St-Mt<k;)St++;let Nt=Mt*4096+St,It=O.get(Nt);if(It&&It[3]<k)It[3]++,rt.set(Nt,It);else{let At=[Mt,$,St-Mt,1];F.push(At),rt.set(Nt,At)}Mt=St}O=rt}return F}function Z(j,P,Y){let k=j.src;if(!k)return;t.pixelStorei(t.UNPACK_ROW_LENGTH,j.w),t.pixelStorei(t.UNPACK_SKIP_PIXELS,P.cx),t.pixelStorei(t.UNPACK_SKIP_ROWS,P.cy);let F=Y?Y.get(P.cw*8192+P.ch):null;if(F&&F.length){let $=F.pop();P.tex=$[0],P.aux=$[1],t.bindTexture(t.TEXTURE_2D,P.tex),t.texSubImage2D(t.TEXTURE_2D,0,0,0,P.cw,P.ch,t.RGBA,t.UNSIGNED_BYTE,k.albedo),t.bindTexture(t.TEXTURE_2D,P.aux),t.texSubImage2D(t.TEXTURE_2D,0,0,0,P.cw,P.ch,t.RGBA,t.UNSIGNED_BYTE,k.aux),T.reused++}else P.tex=an(t,{width:P.cw,height:P.ch,data:k.albedo}),P.aux=an(t,{width:P.cw,height:P.ch,data:k.aux}),T.created++;let O=k.mat;O&&O.length>=j.w*j.h*2&&(t.pixelStorei(t.UNPACK_ALIGNMENT,1),P.mat?(t.bindTexture(t.TEXTURE_2D,P.mat),t.texSubImage2D(t.TEXTURE_2D,0,0,0,P.cw,P.ch,t.RG,t.UNSIGNED_BYTE,O)):P.mat=an(t,{width:P.cw,height:P.ch,...l,data:O}),t.pixelStorei(t.UNPACK_ALIGNMENT,4),M=!0),t.pixelStorei(t.UNPACK_ROW_LENGTH,0),t.pixelStorei(t.UNPACK_SKIP_PIXELS,0),t.pixelStorei(t.UNPACK_SKIP_ROWS,0),T.uploads++}function J(j){if(!(!m||m.has(j.name)||!j.src)){for(let P of j.chunks)if(!P.tex)return;j.src=null}}function V(j,P){let Y=new Map;for(let O of d)for(let $ of O.chunks){if($.mat&&(t.deleteTexture($.mat),$.mat=null),!$.tex||!$.aux)continue;let rt=$.cw*8192+$.ch,Mt=Y.get(rt);Mt||Y.set(rt,Mt=[]),Mt.push([$.tex,$.aux])}d=[],M=!1,m=P&&P.keep?new Set(P.keep):null;let k=Math.min(e.maxTextureSize,4096),F=Math.max(1,Math.floor(k/tn));T.reused=0,T.created=0,T.uploads=0,T.bytes=0,T.fullBytes=0,T.chunks=0;for(let O of j||[]){let $=O&&O.width|0,rt=O&&O.height|0;if(!($>0&&rt>0)||!O.albedo||!O.aux||O.albedo.length<$*rt*4||O.aux.length<$*rt*4){P&&P.restore&&O&&O.albedo==null&&O.aux==null||console.warn(`[gbuffer] skipping malformed layer "${O&&O.name}"`);continue}let Mt=Math.ceil($/tn),St=Math.ceil(rt/tn),Nt=new Uint8Array(Mt*St),It=B(O.aux,$*rt),At=0;for(let at=0;at<St;at++)for(let dt=0;dt<Mt;dt++){let vt=It?G(It,$,dt*tn,at*tn,Math.min($,dt*tn+tn),Math.min(rt,at*tn+tn)):1;Nt[at*Mt+dt]=vt,vt&1&&At++}let tt=[];if(At>=L1*Mt*St){for(let at=0;at<rt;at+=k)for(let dt=0;dt<$;dt+=k)tt.push({tex:null,aux:null,cx:dt,cy:at,cw:Math.min(k,$-dt),ch:Math.min(k,rt-at)});for(let at=0;at<Nt.length;at++)Nt[at]|=4}else for(let[at,dt,vt,kt]of H(Nt,Mt,St,F)){let $t=at*tn,xt=dt*tn;tt.push({tex:null,aux:null,cx:$t,cy:xt,cw:Math.min($,$t+vt*tn)-$t,ch:Math.min(rt,xt+kt*tn)-xt});for(let Gt=dt;Gt<dt+kt;Gt++)for(let K=at;K<at+vt;K++)Nt[Gt*Mt+K]|=4}let zt={name:O.name,z:O.z,px:O.parallax?O.parallax[0]:1,py:O.parallax?O.parallax[1]:1,x:O.x||0,y:O.y||0,w:$,h:rt,chunks:tt,src:O,cols:Mt,rows:St,cells:Nt};for(let at of tt)T.bytes+=at.cw*at.ch*8,Z(zt,at,Y);T.fullBytes+=$*rt*8,T.chunks+=tt.length,d.push(zt)}for(let O of Y.values())for(let $ of O)t.deleteTexture($[0]),t.deleteTexture($[1]);for(let O of d)J(O);T.layers=d.length,d.sort((O,$)=>$.z-O.z),_(j||[]),t.bindTexture(t.TEXTURE_2D,null)}function q(j,P,Y,k,F){let O=null;for(let At=0;At<d.length;At++)if(d[At].name===j){O=d[At];break}if(!O)return!1;let $=O.src;if(!$)return z.has(j)||(z.add(j),console.warn(`[gbuffer] updateLayerRect("${j}"): the layer's CPU arrays were released (setLayers keep list)`)),!1;let rt=Math.max(0,Math.floor(P)),Mt=Math.max(0,Math.floor(Y)),St=Math.min(O.w,Math.ceil(P+k)),Nt=Math.min(O.h,Math.ceil(Y+F));if(St<=rt||Nt<=Mt)return!0;let It=B($.aux,O.w*O.h);for(let At=Math.floor(Mt/tn);At<=Math.floor((Nt-1)/tn);At++)for(let tt=Math.floor(rt/tn);tt<=Math.floor((St-1)/tn);tt++){let zt=At*O.cols+tt,at=O.cells[zt]&4,dt=tt*tn,vt=At*tn,kt=Math.min(O.w,dt+tn)-dt,$t=Math.min(O.h,vt+tn)-vt,xt=It?G(It,O.w,dt,vt,dt+kt,vt+$t):1;if(O.cells[zt]=xt|at,!at&&xt&1){let Gt={tex:null,aux:null,cx:dt,cy:vt,cw:kt,ch:$t};Z(O,Gt,null),O.chunks.push(Gt),O.cells[zt]|=4,T.chunks++,T.bytes+=kt*$t*8}}t.pixelStorei(t.UNPACK_ROW_LENGTH,O.w);for(let At=0;At<O.chunks.length;At++){let tt=O.chunks[At];if(!tt.tex||!tt.aux)continue;let zt=Math.max(rt,tt.cx),at=Math.max(Mt,tt.cy),dt=Math.min(St,tt.cx+tt.cw),vt=Math.min(Nt,tt.cy+tt.ch);if(dt<=zt||vt<=at)continue;t.pixelStorei(t.UNPACK_SKIP_PIXELS,zt),t.pixelStorei(t.UNPACK_SKIP_ROWS,at),t.bindTexture(t.TEXTURE_2D,tt.tex),t.texSubImage2D(t.TEXTURE_2D,0,zt-tt.cx,at-tt.cy,dt-zt,vt-at,t.RGBA,t.UNSIGNED_BYTE,$.albedo),t.bindTexture(t.TEXTURE_2D,tt.aux),t.texSubImage2D(t.TEXTURE_2D,0,zt-tt.cx,at-tt.cy,dt-zt,vt-at,t.RGBA,t.UNSIGNED_BYTE,$.aux);let kt=$.mat;kt&&kt.length>=O.w*O.h*2&&(t.pixelStorei(t.UNPACK_ALIGNMENT,1),tt.mat?(t.bindTexture(t.TEXTURE_2D,tt.mat),t.texSubImage2D(t.TEXTURE_2D,0,zt-tt.cx,at-tt.cy,dt-zt,vt-at,t.RG,t.UNSIGNED_BYTE,kt)):(t.pixelStorei(t.UNPACK_SKIP_PIXELS,tt.cx),t.pixelStorei(t.UNPACK_SKIP_ROWS,tt.cy),tt.mat=an(t,{width:tt.cw,height:tt.ch,...l,data:kt}),M=!0),t.pixelStorei(t.UNPACK_ALIGNMENT,4))}return t.pixelStorei(t.UNPACK_ROW_LENGTH,0),t.pixelStorei(t.UNPACK_SKIP_PIXELS,0),t.pixelStorei(t.UNPACK_SKIP_ROWS,0),t.bindTexture(t.TEXTURE_2D,null),T.rectUploads++,!0}function W(j,P=0){for(let Y=0;Y<d.length;Y++){let k=d[Y],F=k.x-Math.floor(j[0]*k.px)+On,O=k.y-Math.floor(j[1]*k.py)+On,$=Math.max(0,Math.floor((-P-F)/tn)),rt=Math.min(k.cols-1,Math.floor((a+P-1-F)/tn)),Mt=Math.max(0,Math.floor((-P-O)/tn)),St=Math.min(k.rows-1,Math.floor((r+P-1-O)/tn));for(let Nt=Mt;Nt<=St;Nt++)for(let It=$;It<=rt;It++){let At=Nt*k.cols+It,tt=k.cells[At];if(tt&1){if(!(tt&8)){let zt=k.src,at=zt?B(zt.aux,k.w*k.h):null,dt=at?I(at,k.w,It*tn,Nt*tn,Math.min(k.w,It*tn+tn),Math.min(k.h,Nt*tn+tn)):!0;tt=k.cells[At]=tt|8|(dt?2:0)}if(tt&2)return!0}}}return!1}function v(j){let P=2166136261;for(let Y=0;Y<d.length;Y++){let k=d[Y];P=Math.imul(P^Math.floor(j[0]*k.px),16777619),P=Math.imul(P^Math.floor(j[1]*k.py),16777619)}return P&1073741823}function A(j){let P=j[0],Y=j[1];for(let k=0;k<x.count;k++){if(x.kind[k]===2){x.frac[k*2]=0,x.frac[k*2+1]=0,x.anchor[k*2]=0,x.anchor[k*2+1]=0,x.scroll[k*2]=-On,x.scroll[k*2+1]=-On;continue}let O=P*x.px[k],$=Y*x.py[k],rt=Math.floor(O),Mt=Math.floor($);x.frac[k*2]=Math.round((O-rt)*4096)/4096,x.frac[k*2+1]=Math.round(($-Mt)*4096)/4096,x.scroll[k*2]=rt-x.lx[k]-On,x.scroll[k*2+1]=Mt-x.ly[k]-On,x.anchor[k*2]=Lf(x.scroll[k*2]),x.anchor[k*2+1]=Lf(x.scroll[k*2+1])}}function E(j,P,Y,k,F){if(!d.length)return 0;let O=0;t.useProgram(h.program),t.uniform2f(h.loc.u_bufSize,Y,k);for(let $=0;$<d.length;$++){let rt=d[$],Mt=rt.x-Math.floor(j*rt.px)+On+F,St=rt.y-Math.floor(P*rt.py)+On+F;for(let Nt=0;Nt<rt.chunks.length;Nt++){let It=rt.chunks[Nt];if(!It.tex)continue;let At=Mt+It.cx,tt=St+It.cy;At>=Y||tt>=k||At+It.cw<=0||tt+It.ch<=0||(t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,It.tex),t.activeTexture(t.TEXTURE1),t.bindTexture(t.TEXTURE_2D,It.aux),t.activeTexture(t.TEXTURE2),t.bindTexture(t.TEXTURE_2D,It.mat||f),t.uniform1i(h.loc.u_hasMat,It.mat?1:0),t.uniform4f(h.loc.u_rect,At,tt,At+It.cw,tt+It.ch),t.uniform2i(h.loc.u_off,At,tt),t.drawArrays(t.TRIANGLE_STRIP,0,4),O++)}}return O}function L(j,P){let Y=j.camF[0],k=j.camF[1],F=0;A(j.camF),c.bind(),t.disable(t.BLEND),t.enable(t.DEPTH_TEST),t.depthFunc(t.LEQUAL),t.depthMask(!0),t.clearBufferfv(t.COLOR,0,Ef),t.clearBufferfv(t.COLOR,1,zf),t.clearBufferfv(t.COLOR,2,F1),t.clearBufferfv(t.DEPTH,0,Ff),t.useProgram(u.program),t.uniform2f(u.loc.u_view,a-2*On,r-2*On),t.uniform3fv(u.loc.u_top,j.skyTop),t.uniform3fv(u.loc.u_bottom,j.skyBottom),t.uniform3fv(u.loc.u_glowColor,j.skyGlowColor),b[0]=j.skyGlow[0]*(a-2*On),b[1]=j.skyGlow[1]*(r-2*On),b[2]=j.skyGlow[2]*(r-2*On),t.uniform3fv(u.loc.u_glow,b);let O=x.sky>=0?x.sky:x.world;t.uniform2i(u.loc.u_scroll,x.scroll[O*2],x.scroll[O*2+1]);let $=x.kind[O]===2;return g[0]=$?1:x.px[O],g[1]=$?1:x.py[O],g[2]=$?0:x.camRange[0],g[3]=$?0:x.camRange[1],g[4]=j.skyGlowPar||0,g[5]=j.skyGlowParY||0,t.uniform2fv(u.loc.u_par,g,0,2),t.uniform2fv(u.loc.u_camRange,g,2,2),t.uniform2fv(u.loc.u_glowPar,g,4,2),t.bindVertexArray(null),t.drawArrays(t.TRIANGLES,0,3),F++,F+=E(Y,k,a,r,0),P&&P.flush(Math.floor(Y)-On,Math.floor(k)-On,a,r)>0&&F++,t.disable(t.DEPTH_TEST),t.depthMask(!1),F}function X(j,P,Y){(!w||y!==Y)&&(w&&w.dispose(),w=ke(t,{width:a+2*Y,height:r+2*Y,depth:!0,attachments:[{},{}]}),y=Y);let k=j.camF[0],F=j.camF[1],O=a+2*Y,$=r+2*Y;w.bind(),t.disable(t.BLEND),t.enable(t.DEPTH_TEST),t.depthFunc(t.LEQUAL),t.depthMask(!0),t.clearBufferfv(t.COLOR,0,Ef),t.clearBufferfv(t.COLOR,1,zf),t.clearBufferfv(t.DEPTH,0,Ff),t.bindVertexArray(null);let rt=E(k,F,O,$,Y);return P&&P.redraw(Math.floor(k)-On-Y,Math.floor(F)-On-Y,O,$)>0&&rt++,t.disable(t.DEPTH_TEST),t.depthMask(!1),rt}return{target:c,get albedo(){return c.tex[0]},get aux(){return c.tex[1]},get mat(){return c.tex[2]},get hasMat(){return M},get wideTarget(){return w},classes:x,setLayers:V,get pending(){return 0},updateLayerRect:q,emissiveInView:W,scrollHash:v,render:L,renderWide:X,freeWide(){w&&(w.dispose(),w=null,y=0)},stats:T,layerNames:()=>d.map(j=>j.name),scrollClasses(){let j=[];for(let P of d){let Y=P.px===1&&P.py===1,k=x.world;if(!Y){for(let F=0;F<x.count;F++)if(x.kind[F]===1&&x.z[F]===P.z&&x.px[F]===P.px&&x.py[F]===P.py){k=F;break}}j.push({name:P.name,z:P.z,px:P.px,py:P.py,x:P.x,y:P.y,w:P.w,h:P.h,cls:k,kind:Y?"world":"layer"})}return x.sky>=0&&j.push({name:"sky",z:1,px:x.kind[x.sky]===2?0:x.px[x.sky],py:x.kind[x.sky]===2?0:x.py[x.sky],x:0,y:0,w:0,h:0,cls:x.sky,kind:"sky"}),j},describe:()=>d.map(j=>({name:j.name,w:j.w,h:j.h,kept:!!j.src,chunks:j.chunks.map(P=>[P.cx,P.cy,P.cw,P.ch,P.tex?1:0])})),dispose(){R(),w&&w.dispose(),c.dispose(),t.deleteTexture(f),t.deleteProgram(u.program),t.deleteProgram(h.program)}}}var qe,tn,On,Ef,zf,Ff,F1,Lf,L1,R1,Kr=Je(()=>{Yn();Sf();fn();qe=8,tn=128,On=1,Ef=new Float32Array([0,0,0,0]),zf=new Float32Array([0,0,128/255,128/255]),Ff=new Float32Array([1]),F1=new Float32Array([0,0,0,0]),Lf=t=>(t%4+4)%4,L1=.8,R1=254});var If,Of,Nf,Df=Je(()=>{Ca();If=`${In}
${Pa}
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
`});function zs(t,e,n){let a=n.width,r=n.height,s=ke(t,{width:a,height:r,attachments:[{...Da(t,e),filter:t.NEAREST}]}),o=De(t,Ye,If,"extract");t.useProgram(o.program),t.uniform1i(o.loc.u_albedo,0),t.uniform1i(o.loc.u_aux,1);let i=De(t,Of,Nf,"extract.light");t.useProgram(i.program),t.uniform2f(i.loc.u_bufSize,a,r);let l=new Float32Array(Es*ui),c=[t.COLOR_ATTACHMENT0],f=0,u=t.createVertexArray(),h=t.createBuffer();return t.bindVertexArray(u),t.bindBuffer(t.ARRAY_BUFFER,h),t.bufferData(t.ARRAY_BUFFER,l.byteLength,t.STREAM_DRAW),t.enableVertexAttribArray(0),t.vertexAttribPointer(0,4,t.FLOAT,!1,ui*4,0),t.vertexAttribDivisor(0,1),t.enableVertexAttribArray(1),t.vertexAttribPointer(1,3,t.FLOAT,!1,ui*4,16),t.vertexAttribDivisor(1,1),t.bindVertexArray(null),t.bindBuffer(t.ARRAY_BUFFER,null),{target:s,get texture(){return s.tex[0]},render(d,m,w,y,M,z=0){if(f=0,s.bind(),t.disable(t.BLEND),t.useProgram(o.program),t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,d),t.activeTexture(t.TEXTURE1),t.bindTexture(t.TEXTURE_2D,m),t.uniform2fv(o.loc.u_gain,w.gain),t.bindVertexArray(null),t.drawArrays(t.TRIANGLES,0,3),M<=0)return 1;let x=0;for(let p=0;p<M&&x<Es;p++){let b=y[p];if(!(b.intensity>0)||!(b.radius>0))continue;let g=b.gi;if(g!==void 0&&!(g>0))continue;let T=!!b.soft,R=T?Math.min(32,Math.max(4,b.radius*.3)):Math.min(4,Math.max(1.5,b.radius*.04)),_=b.x+z,G=b.y+z,I=b.intensity*w.lightGain*b.radius/R*(g===void 0?1:g),B=Math.min(a-1-R,Math.max(R+1,_)),H=Math.min(r-1-R,Math.max(R+1,G));if(B!==_||H!==G){let J=1-Math.sqrt((B-_)*(B-_)+(H-G)*(H-G))/b.radius;if(J<=0)continue;I*=J*J,_=B,G=H}let Z=x*ui;l[Z]=_,l[Z+1]=G,l[Z+2]=R,l[Z+3]=T?1:0,l[Z+4]=b.color[0]*I,l[Z+5]=b.color[1]*I,l[Z+6]=b.color[2]*I,x++}return f=x,x===0?1:(t.enable(t.BLEND),t.blendFunc(t.ONE,t.ONE),t.colorMask(!0,!0,!0,!1),t.useProgram(i.program),t.bindVertexArray(u),t.bindBuffer(t.ARRAY_BUFFER,h),t.bufferSubData(t.ARRAY_BUFFER,0,l,0,x*ui),t.drawArraysInstanced(t.TRIANGLE_STRIP,0,4,x),t.bindVertexArray(null),t.colorMask(!0,!0,!0,!0),t.disable(t.BLEND),2)},get lightsDrawn(){return f},copyFrom(d,m){t.bindFramebuffer(t.READ_FRAMEBUFFER,d.fbo),t.readBuffer(t.COLOR_ATTACHMENT0),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,s.fbo),t.drawBuffers(c),t.blitFramebuffer(m,m,m+a,m+r,0,0,a,r,t.COLOR_BUFFER_BIT,t.NEAREST),t.bindFramebuffer(t.READ_FRAMEBUFFER,null),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,null)},dispose(){s.dispose(),t.deleteProgram(o.program),t.deleteProgram(i.program),t.deleteVertexArray(u),t.deleteBuffer(h)}}}var Es,ui,Pf=Je(()=>{Yn();Df();Es=256,ui=7});var ba,Ir,Cf,Ql=Je(()=>{Ca();ur();ba=16,Ir=8,Cf=`${In}
#define MAX_POINTS ${ba}
#define MAX_AREAS ${Ir}
#define PT_TAPS 72
${Pa}
${ps}
${Fr}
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
`});function Bf(t,e,n){let a=n.width,r=n.height,s={...Da(t,e),filter:t.NEAREST},o=ke(t,{width:a,height:r,attachments:[s]}),i=ke(t,{width:a,height:r,attachments:[s]}),l=De(t,Ye,Cf,"composite"),c=l.loc;t.useProgram(l.program),t.uniform1i(c.u_albedo,0),t.uniform1i(c.u_aux,1),t.uniform1i(c.u_sunTex,2),t.uniform1i(c.u_giTex,3),t.uniform1i(c.u_shaftsTex,4),t.uniform1i(c.u_giDir,5),t.uniform1i(c.u_scene,6),t.uniform1i(c.u_darkMap,7),t.uniform1i(c.u_mat,8),t.uniform1i(c.u_matTab,9);let f=new Uint8Array(256),u=new Float32Array(4),h=new Float32Array(4),d=an(t,{width:32,height:2,data:Xl(f)}),m=jl(),w=()=>{let N=jl();N!==m&&(m=N,t.bindTexture(t.TEXTURE_2D,d),t.texSubImage2D(t.TEXTURE_2D,0,0,0,32,2,t.RGBA,t.UNSIGNED_BYTE,Xl(f)))};t.uniform2f(c.u_invBuf,1/a,1/r);let y=new Float32Array(4),M=new Float32Array(4),z=new Float32Array(4),x=new Float32Array(ba*4),p=new Float32Array(ba*4),b=new Float32Array(ba*4),g=new Float32Array(ba),T=new Float32Array(Ba),R=new Float32Array(Ba),_=new Float32Array(Ba*4),G=new Float32Array(Ba*4),I=new Float32Array(Ba*4),B=new Float32Array(hi),H=new Float32Array(hi),Z=new Float32Array(hi),J=new Int32Array(hi).fill(-1e9),V=0,q=NaN,W=null,v=!0;function A(N,U,ut,Dt){let Et=-1,_t=0,Lt=-1,Rt=576;for(let qt=0;qt<hi;qt++){if(V-J[qt]>30){Et<0&&(Et=qt);continue}let Qt=B[qt]-N,te=H[qt]-U,se=Qt*Qt+te*te;if(se<4)return J[qt]!==V&&(Z[qt]=Math.min(1,Z[qt]+ut),J[qt]=V,B[qt]=N,H[qt]=U),Z[qt];J[qt]!==V&&se<Rt&&(Rt=se,Lt=qt),J[qt]<J[_t]&&(_t=qt)}if(Dt)return-1;if(Lt>=0)return Z[Lt]=Math.min(1,Z[Lt]+ut),J[Lt]=V,B[Lt]=N,H[Lt]=U,Z[Lt];if(Et<0&&J[_t]===V)return 1;let Bt=Et>=0?Et:_t;return B[Bt]=N,H[Bt]=U,Z[Bt]=v||ut>=1?1:Math.min(1,ut),J[Bt]=V,Z[Bt]}let E={candidates:0,used:0,budget:t0,slots:ba,dropped:0,droppedIdx:new Int16Array(Ba),overCap:0},L=new Int16Array(Ba),X=new Float32Array(Ba),j=new Set,P=new Float32Array(Ba),Y=0,k=N=>N.name||`${U1[N.kind]||"plain"} at view ${Math.round(N.x-1)},${Math.round(N.y-1)}`;function F(N,U,ut,Dt){if(j.size>96)return;let Et=[],_t=0;for(let Lt=0;Lt<2;Lt++)for(let Rt=0;Rt<U;Rt++){let Bt=N[E.droppedIdx[Rt]];if(!Bt.name!=(Lt===1))continue;let qt=k(Bt);j.has(qt)||(j.add(qt),_t++,Et.length<4&&Et.push(`"${qt}" ${Math.round(P[Rt]*100)} %`))}_t!==0&&console.warn(`[renderer] light budget: ${ut} analytic lights reach the view and ${Dt} are shown in full (env.lights.budget; important lights first, then nearest the view centre). Faded out: ${Et.join(", ")}${_t>Et.length?`, +${_t-Et.length} more`:""}. Mark the light that must stay { important: true }, merge small lights (a string of lamps = a few lights), drop fills, or raise env.lights.budget (max ${ba}). stats.lightBudget lists them.`)}let O=new Float32Array(3),$=new Float32Array(4),rt=new Int32Array(qe*2),Mt=new Float32Array(qe).fill(-10),St=new Float32Array(qe*2).fill(1),Nt=new Float32Array(2),It=new Float32Array([1,1]),At={internalFormat:t.R8,format:t.RED,type:t.UNSIGNED_BYTE,filter:t.LINEAR},tt=an(t,{width:1,height:1,data:new Uint8Array([255]),...At}),zt=null,at=0,dt=0,vt=-1,kt=new Float32Array(4),$t=new Float32Array(4),xt={tex:tt,u:kt,rect:$t};function Gt(N){let U=N.darkMap;return!U||!U.on||!U.data||!(U.cols>0&&U.rows>0)||U.data.length<U.cols*U.rows?!1:(U.version===vt&&zt||(t.activeTexture(t.TEXTURE7),t.pixelStorei(t.UNPACK_ALIGNMENT,1),!zt||U.cols!==at||U.rows!==dt?(zt&&t.deleteTexture(zt),zt=an(t,{width:U.cols,height:U.rows,data:U.data,...At}),at=U.cols,dt=U.rows):(t.bindTexture(t.TEXTURE_2D,zt),t.texSubImage2D(t.TEXTURE_2D,0,0,0,at,dt,t.RED,t.UNSIGNED_BYTE,U.data)),t.pixelStorei(t.UNPACK_ALIGNMENT,4),vt=U.version),!0)}let K=new Float32Array(4),lt=new Float32Array(4),ht=new Float32Array(4),ct=new Float32Array(4),ot=new Float32Array(4),ft=new Float32Array(12),mt=ft,wt=ft.subarray(0,4),jt=ft.subarray(4,8),nt=ft.subarray(8,12);function Pt(N){let U=N.ctx,ut=U&&U.lights,Dt=N.pt;if(!ut||!U.scene||Dt[0]<=0)return 0;let Et=Dt[1],_t=Dt[2],Lt=N.ptBreath[0],Rt=N.ptBreath[1],Bt=N.camI[0],qt=N.camI[1],Qt=N.pool,te=N.ptTint,se=Dt[3]>=1?Math.min(ba,Dt[3]):t0,ne=N.time[0],Vt=ne>q?(ne-q)*60:ne===q?0:1e6,we=N.ptArrive>=0?N.ptArrive:N1,be=we>0?Vt/we:1;U.env!==W&&(W=U.env,v=!0,J.fill(-1e9)),V++,q=ne;for(let Re=0;Re<ut.length;Re++){let Ht=ut[Re];Ht.kind===1&&Ht.intensity>0&&Ht.radius>0&&A(Ht.x+Bt,Ht.y+qt,be,!0)}U.pointRampFrame=U.frame;let ve=0,Ee=0;for(let Re=0;Re<ut.length;Re++){let Ht=ut[Re];if(!(Ht.intensity>0)||!(Ht.radius>0)||Ht.kind!==1&&Ht.kind!==2&&Ht.kind!==3&&!(Qt[0]>0&&Ht.intensity>=Qt[2]&&Ht.radius>=24))continue;let Le=Ht.intensity,et=Ht.radius,Ot=1;if(Ht.kind===1){let ce=A(Ht.x+Bt,Ht.y+qt,be,!1),mn=ce*ce*(3-2*ce);Ht.ramp=mn,Le*=mn,Lt>0&&(Le*=1+Lt*Math.sin(Rt+(Ht.x+Bt)*.731+(Ht.y+qt)*.377))}if(Ht.kind===2){let ce=N.spark;if(Le=ce[0]*Math.min(1.6,Math.max(Ht.intensity,ce[2]*Math.min(1,Ht.intensity*10))),!(Le>.004))continue;et=Ht.radius*ce[1],Ot=-1}else if(Ht.kind===3){if(Le=Ht.intensity*N.glowL[0],et=Ht.radius*N.glowL[1],Ot=.001,!(Le>.004))continue}else if(Ht.kind!==1&&(Le=Qt[0]*Math.min(1.5,Ht.intensity),et=Ht.radius*Qt[1],Ot=0,!(Le>.004)))continue;let Wt=et*_t;if(Ht.x<-Wt||Ht.y<-Wt||Ht.x>a+Wt||Ht.y>r+Wt)continue;if(ve>=Ba){Ee++;continue}let Zt=Ht.x-a*.5,Jt=Ht.y-r*.5;T[ve]=Math.sqrt(Zt*Zt+Jt*Jt)-et+(Ht.kind===2?-4096:Ht.kind===1?0:Ht.kind===3?2048:4096)+(Ht.important?B1:0),L[ve]=Re;let he=Math.min(Ht.x+Wt,a+Wt-Ht.x),ue=Math.min(Ht.y+Wt,r+Wt-Ht.y);X[ve]=Math.min(1,Math.min(he,ue)/Math.max(O1,Wt*.5)),R[ve]=X[ve]*(Ht.kind===1?Math.min(1,Ht.intensity*2):1);let ye=ve*4,Yt=N.ptColor[3]>.5&&(Ht.kind===1||Ht.kind===2||Ht.kind!==3&&!(Qt[3]>.5))?N.ptColor:Ht.color;_[ye]=Ht.x,_[ye+1]=Ht.y,_[ye+2]=Math.max(1,et*Et),_[ye+3]=Wt;let $e=Ht.aspect;I[ye]=$e>0?$e:1,I[ye+1]=Ht.soft?1:0,I[ye+2]=0,I[ye+3]=0,G[ye]=Yt[0]*Le*te[0],G[ye+1]=Yt[1]*Le*te[1],G[ye+2]=Yt[2]*Le*te[2],G[ye+3]=Ot,ve++}let Ge=ve>se,Ae=0,me=0;for(let Re=0;Re<ve;Re++){let Ht=1,Le=T[Re];if(Ge){let Zt=0;for(let Jt=0;Jt<ve;Jt++){if(Jt===Re)continue;let he=(Le-T[Jt])*(1/I1)+.5;he>0&&(Zt+=R[Jt]*(he<1?he:1))}if(Ht=se-Zt,Ht<Uf&&X[Re]>=1&&(P[me]=Math.max(0,Ht),E.droppedIdx[me++]=L[Re]),!(Ht>.004))continue;Ht>1&&(Ht=1)}let et=Ae<ba?Ae:ba-1;if(Ae>=ba&&Le>=g[et]){Ge&&Ht<Uf||(P[me]=0,E.droppedIdx[me++]=L[Re]);continue}for(;et>0&&g[et-1]>Le;){g[et]=g[et-1];for(let Zt=0;Zt<4;Zt++)x[et*4+Zt]=x[(et-1)*4+Zt],p[et*4+Zt]=p[(et-1)*4+Zt],b[et*4+Zt]=b[(et-1)*4+Zt];et--}g[et]=Le;let Ot=et*4,Wt=Re*4;x[Ot]=_[Wt],x[Ot+1]=_[Wt+1],x[Ot+2]=_[Wt+2],x[Ot+3]=_[Wt+3],p[Ot]=G[Wt]*Ht,p[Ot+1]=G[Wt+1]*Ht,p[Ot+2]=G[Wt+2]*Ht,p[Ot+3]=G[Wt+3],b[Ot]=I[Wt],b[Ot+1]=I[Wt+1],b[Ot+2]=I[Wt+2],b[Ot+3]=I[Wt+3],Ae<ba&&Ae++}v=!1,E.candidates=ve,E.used=Ae,E.dropped=me,E.overCap=Ee;let Ce=0;for(let Re=0;Re<me;Re++){let Ht=ut[E.droppedIdx[Re]];Ce=Math.imul(Ce^E.droppedIdx[Re]+1,16777619),Ce=Math.imul(Ce^Math.round(Ht.x),16777619),Ce=Math.imul(Ce^Math.round(Ht.y),16777619)}return me>0&&Ce!==Y&&F(ut,me,ve,se),Y=Ce,Ee>0&&!j.has("#over")&&(j.add("#over"),console.warn(`[renderer] light budget: more than ${Ba} analytic lights reach the view; ${Ee} were ignored this frame. Merge small lights (a string of lamps = a few lights, not one each).`)),Ae}return{target:o,scratch:i,pointStats:E,get texture(){return o.tex[0]},get dark(){return xt.tex=kt[3]>.5&&zt?zt:tt,xt},get materials(){return t.activeTexture(t.TEXTURE9),w(),t.activeTexture(t.TEXTURE0),d},render(N,U,ut=0,Dt=o){Dt.bind(),t.disable(t.BLEND),t.useProgram(l.program);let Et=Pt(U);t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,N.gAlbedo),t.activeTexture(t.TEXTURE1),t.bindTexture(t.TEXTURE_2D,N.gAux),t.activeTexture(t.TEXTURE2),t.bindTexture(t.TEXTURE_2D,N.sun),t.activeTexture(t.TEXTURE3),t.bindTexture(t.TEXTURE_2D,N.gi),t.activeTexture(t.TEXTURE4),t.bindTexture(t.TEXTURE_2D,N.shafts),t.activeTexture(t.TEXTURE5),t.bindTexture(t.TEXTURE_2D,N.giDir||N.gi),t.activeTexture(t.TEXTURE6),t.bindTexture(t.TEXTURE_2D,Et>0?U.ctx.scene:N.gAlbedo);let _t=U.darkU[3]>.5&&Gt(U);t.activeTexture(t.TEXTURE7),t.bindTexture(t.TEXTURE_2D,_t&&zt?zt:tt);let Lt=N.gMat;t.activeTexture(t.TEXTURE8),t.bindTexture(t.TEXTURE_2D,Lt||tt),t.activeTexture(t.TEXTURE9),w(),t.bindTexture(t.TEXTURE_2D,d);let Rt=U.matK;u[0]=Lt&&N.matOn?1:0,u[1]=Rt?Rt[1]:.6,u[2]=Rt?Rt[2]:.3,u[3]=Rt?Rt[3]:0,t.uniform4fv(c.u_matK,u);{let Vt=U.grade,we=U.tint,be=Math.max(.001,Vt[0]);h[0]=1/Math.max(.001,Vt[1]),h[1]=1/(be*Math.max(.001,we[0])),h[2]=1/(be*Math.max(.001,we[1])),h[3]=1/(be*Math.max(.001,we[2])),t.uniform4fv(c.u_unlit,h)}if(_t){let Vt=U.darkMap,we=Vt.tile>0?Vt.tile:8;kt[0]=U.darkU[0],kt[1]=U.darkU[1],kt[2]=U.darkU[2],kt[3]=1,$t[0]=Vt.x,$t[1]=Vt.y,$t[2]=1/(Vt.cols*we),$t[3]=1/(Vt.rows*we),t.uniform4fv(c.u_darkRect,$t),t.uniform3fv(c.u_giSky,U.giSkyL)}else kt[0]=0,kt[1]=0,kt[2]=1,kt[3]=0;t.uniform4fv(c.u_dark,kt),t.uniform4fv(c.u_ptDith,U.ptDith),t.uniform4fv(c.u_ptW,U.ptW),t.uniform4fv(c.u_poolQ,U.poolQ),t.uniform4fv(c.u_toe2,U.toe2),t.uniform4fv(c.u_ambL,U.ambL),t.uniform4fv(c.u_warm,U.warm);let Bt=U.skyLv;if(Bt[0]>.5){let Vt=a-2,we=r-2,be=(Bt[2]>0?Bt[2]:U.skyGlow[2])*we;K[0]=U.skyTop[0],K[1]=U.skyTop[1],K[2]=U.skyTop[2],K[3]=Bt[0],lt[0]=U.skyBottom[0],lt[1]=U.skyBottom[1],lt[2]=U.skyBottom[2],lt[3]=Bt[1],ht[0]=U.skyGlowColor[0],ht[1]=U.skyGlowColor[1],ht[2]=U.skyGlowColor[2],ht[3]=Bt[3],ct[0]=U.skyGlow[0]*Vt,ct[1]=U.skyGlow[1]*we,ct[2]=1/Math.max(1,U.skyGlow[2]*we),ct[3]=1/Math.max(1,be),ot[0]=U.skyGlowPar||0,ot[1]=U.skyGlowParY||0,ot[2]=we,ot[3]=0,t.uniform4fv(c.u_skyB,lt),t.uniform4fv(c.u_skyG,ht),t.uniform4fv(c.u_skyP,ct),t.uniform4fv(c.u_skyQ,ot),Bt[3]>.5&&t.uniform3fv(c.u_skyRamp,U.skyRamp)}else K[3]=0;t.uniform4fv(c.u_skyA,K),t.uniform2f(c.u_camera,U.camI[0],U.camI[1]);let qt=U.cls;qt?(t.uniform1fv(c.u_clsZ,qt.z),t.uniform1i(c.u_clsWorld,qt.world),t.uniform1i(c.u_clsSky,qt.sky),t.uniform1i(c.u_clsCount,qt.count),t.uniform2iv(c.u_clsScroll,qt.scroll),t.uniform2fv(c.u_clsPar,qt.par),t.uniform2fv(c.u_camRange,qt.camRange),t.uniform2fv(c.u_farPar,qt.farPar)):(t.uniform1fv(c.u_clsZ,Mt),t.uniform1i(c.u_clsWorld,0),t.uniform1i(c.u_clsSky,-1),t.uniform1i(c.u_clsCount,1),rt[0]=U.camI[0]-1,rt[1]=U.camI[1]-1,t.uniform2iv(c.u_clsScroll,rt),t.uniform2fv(c.u_clsPar,St),t.uniform2fv(c.u_camRange,Nt),t.uniform2fv(c.u_farPar,It));let Qt=!!N.frozen&&!!qt&&U.frz[2]>.5;$[0]=Qt?U.frz[0]:0,$[1]=Qt?U.frz[1]:0,$[2]=Qt?1:0,$[3]=0,t.uniform4fv(c.u_frz,$),Qt&&t.uniform4fv(c.u_frzBand,U.frzBand),t.uniform1i(c.u_frzCls,Qt&&U.frzOverlay&&qt.far>=0?qt.far:-1),t.uniform4fv(c.u_giFar,U.giFar),t.uniform3fv(c.u_ambNear,_t?U.ambNear0:U.ambNear),t.uniform3fv(c.u_ambFar,_t?U.ambFar0:U.ambFar),t.uniform3fv(c.u_sunColor,_t?U.sunColor0:U.sunColor),t.uniform3fv(c.u_ambNearF,U.farAmbNear),t.uniform3fv(c.u_ambFarF,U.farAmbFar),t.uniform3fv(c.u_sunColorF,U.farSun),t.uniform4fv(c.u_sun,U.sun),y[0]=U.gi[0],y[1]=U.gi[1],y[2]=U.gi[2],y[3]=N.giDir?U.gi[3]:0,t.uniform4fv(c.u_gi,y),t.uniform4fv(c.u_light,U.light),t.uniform3fv(c.u_fogNear,U.fogNear),t.uniform3fv(c.u_fogFar,U.fogFar),t.uniform4fv(c.u_fog,U.fog),M[0]=U.fog2[0]===U.fog2[0]?U.fog2[0]:U.camI[1]+(r-2),M[1]=U.fog2[1],M[2]=U.fog2[2],M[3]=U.fog2[3],t.uniform4fv(c.u_fog2,M),t.uniform3fv(c.u_shaft,U.shaft),t.uniform4fv(c.u_shaftCol,U.shaftCol),t.uniform4fv(c.u_shaftQ,U.shaftQ),t.uniform4fv(c.u_far,U.far),t.uniform4fv(c.u_far2,U.far2),t.uniform4fv(c.u_misc,U.misc);let te=Qt?U.frzBeam:U.ctx&&U.ctx.shaftBeam;te&&te[0]>.5?(mt[0]=te[1],mt[1]=te[2],mt[2]=te[3],mt[3]=te[4],mt[4]=te[5],mt[5]=te[6],mt[6]=te[7],mt[7]=te[8],mt[8]=te[9],mt[9]=te[10],mt[10]=te[11],mt[11]=te[12]):mt[0]=0,t.uniform4fv(c.u_beamA,wt),t.uniform4fv(c.u_beamB,jt),t.uniform4fv(c.u_beamC,nt);let se=U.frame;if(se[3]>0){let Vt=U.grade,we=U.tint,be=Math.max(.001,Vt[1]),ve=Math.max(.001,Vt[0]);for(let Ee=0;Ee<3;Ee++){let Ge=(P1(se[Ee])-.5)/be+.5;z[Ee]=D1(Math.min(1,Math.max(0,Ge)))/(ve*Math.max(.001,we[Ee]))}z[3]=se[3]}else z[3]=0;t.uniform4fv(c.u_frame,z),t.uniform1i(c.u_ptCount,Et),t.uniform4fv(c.u_actor,U.actor),t.uniform4fv(c.u_toe,U.toe);let ne=Math.min(Ir,U.areaCount|0);if(t.uniform1i(c.u_areaCount,ne),ne>0&&(t.uniform4fv(c.u_area,U.area),t.uniform4fv(c.u_areaCol,U.areaCol),t.uniform4fv(c.u_areaK,U.areaK),t.uniform3fv(c.u_areaLv,U.areaLv)),t.uniform4fv(c.u_rimCol,U.rimCol),U.rimCol[3]>.5){t.uniform4fv(c.u_rim,U.rim),t.uniform4fv(c.u_rimK,U.rimK),t.uniform4fv(c.u_rimP,U.rimP);let Vt=U.playExt;t.uniform4i(c.u_rimExt,Vt[0]-U.camI[0]+1,Vt[1]-U.camI[1]+1,Vt[2]-U.camI[0]+1,Vt[3]-U.camI[1]+1)}if(t.uniform4fv(c.u_fogL,U.fogL),t.uniform4fv(c.u_fogLK,U.fogLK),Et>0){t.uniform4fv(c.u_ptPos,x),t.uniform4fv(c.u_ptCol,p),t.uniform4fv(c.u_ptExt,b),t.uniform3fv(c.u_ptT,U.ptT);let Vt=U.ptV,we=U.pt[0];O[0]=Vt[0]*we,O[1]=Vt[1]*we,O[2]=Vt[2]*we,t.uniform3fv(c.u_ptV,O),t.uniform4fv(c.u_ptOpt,U.ptOpt),t.uniform4fv(c.u_ptQ,U.ptQ),t.uniform3fv(c.u_ptNear,U.ptNear),t.uniform2fv(c.u_ptN,U.ptN)}return t.uniform1f(c.u_giRange,N.giRange|0),t.uniform1i(c.u_mode,ut),t.bindVertexArray(null),t.drawArrays(t.TRIANGLES,0,3),t.activeTexture(t.TEXTURE8),t.bindTexture(t.TEXTURE_2D,null),t.activeTexture(t.TEXTURE7),t.bindTexture(t.TEXTURE_2D,null),t.activeTexture(t.TEXTURE6),t.bindTexture(t.TEXTURE_2D,null),t.activeTexture(t.TEXTURE0),Dt.tex[0]},dispose(){o.dispose(),i.dispose(),zt&&t.deleteTexture(zt),t.deleteTexture(tt),t.deleteTexture(d),t.deleteProgram(l.program)}}}var di,t0,I1,O1,Ba,N1,hi,D1,P1,C1,U1,Uf,B1,e0=Je(()=>{Yn();Ql();Kr();ur();di=Object.freeze({normal:0,fog:1,light:2,haze:3}),t0=12,I1=96,O1=48,Ba=64,N1=9,hi=48,D1=t=>t<=.04045?t/12.92:Math.pow((t+.055)/1.055,2.4),P1=t=>t<=0?0:t<=.0031308?t*12.92:1.055*Math.pow(t,1/2.4)-.055,C1=Object.freeze({plain:0,point:1,spark:2,glow:3}),U1=["plain","point","spark","glow"],Uf=.25,B1=-8192});var jf,Fs,n0,a0,mi,Xf,qf,Gf,r0,$f,Wf,Hf,Vf,Yf,Kf,Zf=Je(()=>{Ca();jf=0,Fs=1,n0=2,a0=3,mi=4,Xf=5,qf=6,Gf=7,r0=9,$f=8,Wf=10,Hf=11,Vf=12,Yf=`#version 300 es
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
${Pa}
${ys}
${Fr}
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
`});var Jf,pi,ja,Qf,xi,o0=Je(()=>{Yn();fn();Zf();Jf=6,pi=26,ja=pi*4,Qf=(t,e)=>{let n=e<=0?0:e>=1?255:e*255+.5|0;return(t>>16&255|t&65280|(t&255)<<16|n<<24)>>>0},xi=class{constructor(e=2048){this._cap=e,this._buf=new ArrayBuffer(e*ja),this._f=new Float32Array(this._buf),this._u=new Uint32Array(this._buf),this.count=0,this.lastCount=0,this._gain=1,this._flags=0,this._air=!1,this._on=0,this._clear=0,this.skipAir=!1,this._vs=new Float32Array(13),this._ss=new Float32Array(5),this._hs=new Float32Array(5),this._cs=new Float32Array(10),this._ms=new Float32Array(12),this._readsScene=!1,this._sceneCopy=null,this._dummy=null,this._resetVeil(),this._gl=null,this._prog=null,this._vao=null,this._vbo=null,this._bufW=0,this._bufH=0}resetStyle(){return this._gain=1,this._flags=0,this._air=!1,this._on=0,this._clear=0,this._resetVeil(),this}_resetVeil(){let e=this._vs;e[0]=24,e[1]=24,e[2]=3,e[3]=.6,e[4]=.5,e[5]=1,e[6]=0,e[7]=.25,e[8]=Math.atan2(-1,-1),e[9]=0,e[10]=0,e[11]=0,e[12]=0;let n=this._ss;n[0]=.6,n[1]=1,n[2]=.6,n[3]=1,n[4]=0;let a=this._hs;a[0]=1,a[1]=32,a[2]=.3,a[3]=1,a[4]=0;let r=this._cs;r[0]=22,r[1]=22,r[2]=1,r[3]=.3,r[4]=.25,r[5]=1,r[6]=1,r[7]=1,r[8]=0,r[9]=0;let s=this._ms;s[0]=1,s[1]=1,s[2]=.35,s[3]=1,s[4]=0,s[5]=0,s[6]=0,s[7]=0,s[8]=0,s[9]=0,s[10]=0,s[11]=0}mirrorStyle(e){let n=this._ms;if(e.row!==void 0&&(n[0]=Math.max(1,Math.round(e.row))),e.jitter!==void 0&&(n[1]=Math.max(0,e.jitter)),e.gap!==void 0&&(n[2]=Math.max(0,Math.min(1,e.gap))),e.stretch!==void 0&&(n[3]=Math.max(.05,e.stretch)),e.src!==void 0){let a=e.src;a&&a.length>=2?(n[4]=Math.max(1,dn(Math.min(a[0],a[1]))),n[5]=Math.max(1,dn(Math.max(a[0],a[1])))):(n[4]=0,n[5]=0)}return e.seed!==void 0&&(n[6]=e.seed|0),e.axis!==void 0&&(n[7]=e.axis==="x"?1:0),e.dx!==void 0&&(n[8]=Math.round(e.dx)),e.fade!==void 0&&(n[9]=Math.max(0,Math.min(1,e.fade))),e.smear!==void 0&&(n[10]=Math.max(0,Math.round(e.smear))),e.depth!==void 0&&(n[11]=Math.max(0,e.depth)),this}mirror(e,n,a,r,s,o=16777215,i=1,l=0){if(!(a>0)||!(r>0)||!(i>0))return this;let c=this._ms,f=this._put(Vf,e,n,e+a,n+r,s,o,i,Math.floor(l),c[6]);if(f<0)return this;let u=this._f;return u[f+10]=c[0],u[f+11]=c[1],u[f+12]=c[2],u[f+13]=c[3],u[f+14]=c[4],u[f+15]=c[5],u[f+16]=c[7],u[f+17]=c[8],u[f+18]=c[9],u[f+19]=c[10],u[f+20]=c[11],this._readsScene=!0,this}shimmerStyle(e){let n=this._hs;return e.row!==void 0&&(n[0]=Math.max(1,Math.round(e.row))),e.cell!==void 0&&(n[1]=Math.max(0,e.cell)),e.edge!==void 0&&(n[2]=Math.max(0,e.edge)),e.parallax!==void 0&&(n[3]=e.parallax),e.seed!==void 0&&(n[4]=e.seed|0),this}causticStyle(e){let n=this._cs;return e.cell!==void 0&&(typeof e.cell=="number"?(n[0]=e.cell,n[1]=e.cell):(n[0]=e.cell[0],n[1]=e.cell[1])),e.width!==void 0&&(n[2]=Math.max(.5,e.width)),e.grain!==void 0&&(n[3]=e.grain),e.edge!==void 0&&(n[4]=e.edge),e.fade!==void 0&&(n[5]=e.fade[0],n[6]=e.fade[1]),e.parallax!==void 0&&(n[7]=e.parallax),e.seed!==void 0&&(n[8]=e.seed|0),this}shimmer(e,n,a,r,s=1,o=0){if(!(a>0)||!(r>0)||!(s>=.5)||this.skipAir)return this;let i=this._put(Wf,e,n,e+a,n+r,s,0,1,o,this._hs[4]);if(i<0)return this;let l=this._f,c=this._hs;return l[i+10]=c[0],l[i+11]=c[1],l[i+12]=c[2],l[i+13]=c[3],this._readsScene=!0,this}caustic(e,n,a,r,s,o=1,i=0){if(!(a>0)||!(r>0)||!(o>0))return this;let l=this._cs,c=this._put(Hf,e,n,e+a,n+r,l[2],s,o,i,l[8]);if(c<0)return this;let f=this._f;return f[c+10]=l[0],f[c+11]=l[1],f[c+12]=l[3],f[c+13]=l[4],f[c+14]=l[5],f[c+15]=l[6],f[c+16]=l[7],this}veilStyle(e){let n=this._vs;return e.cell!==void 0&&(typeof e.cell=="number"?(n[0]=e.cell,n[1]=e.cell):(n[0]=e.cell[0],n[1]=e.cell[1])),e.levels!==void 0&&(n[2]=Math.max(1,Math.min(15,Math.round(e.levels)))),e.grain!==void 0&&(n[3]=e.grain),e.edge!==void 0&&(n[4]=e.edge),e.parallax!==void 0&&(n[5]=e.parallax),e.shade!==void 0&&(n[6]=e.shade),e.dither!==void 0&&(n[7]=e.dither),e.light!==void 0&&(n[8]=Math.atan2(e.light[1],e.light[0])),e.wrap!==void 0&&(n[9]=Math.max(0,Math.round(e.wrap))),e.seed!==void 0&&(n[10]=e.seed|0),e.core!==void 0&&(n[11]=Math.max(0,Math.min(1,e.core))),e.turn!==void 0&&(n[12]=e.turn==="axis"?NaN:+e.turn||0),this}streakStyle(e){let n=this._ss;return e.gap!==void 0&&(n[0]=e.gap),e.jitter!==void 0&&(n[1]=e.jitter),e.taper!==void 0&&(n[2]=e.taper),e.row!==void 0&&(n[3]=Math.max(1,Math.round(e.row))),e.dir!==void 0&&(n[4]=e.dir==="right"?1:e.dir==="up"?2:e.dir==="left"?3:0),this}style(e){if(e.air!==void 0&&(this._air=!!e.air),e.on!==void 0){let a=e.on;this._on=a&&a.length>=2?Math.max(1,dn(Math.min(a[0],a[1])))*256+Math.max(1,dn(Math.max(a[0],a[1]))):0}e.absorb!==void 0&&(this._clear=1-Math.max(0,Math.min(1,e.absorb)));let n=this._flags;return e.blend!==void 0&&(n=n&-65281|(e.blend==="add"?256:e.blend==="mix"?512:0)),e.lit!==void 0&&(n=n&-65537|(e.lit?65536:0)),e.onMat!==void 0&&(n=n&-131073|(e.onMat?131072:0)),e.z!==void 0&&(n=n&16777215|(e.z>0?dn(e.z):0)<<24),e.gain!==void 0&&(this._gain=e.gain),this._flags=n>>>0,this}clear(){return this.count=0,this._readsScene=!1,this}_next(){if(this.count===this._cap){let e=this._cap*2,n=new ArrayBuffer(e*ja);new Uint32Array(n).set(this._u),this._buf=n,this._f=new Float32Array(n),this._u=new Uint32Array(n),this._cap=e}return this.count++*pi}_put(e,n,a,r,s,o,i,l,c=0,f=0){if(this._air&&this.skipAir)return-1;let u=this._next(),h=this._f,d=this._u;h[u]=n,h[u+1]=a,h[u+2]=r,h[u+3]=s,h[u+4]=o,h[u+5]=this._gain,h[u+6]=c,h[u+7]=f,d[u+8]=Qf(i,l),d[u+9]=(this._flags|e)>>>0;for(let m=10;m<pi;m++)h[u+m]=0;return h[u+22]=this._on,h[u+24]=this._clear,(this._flags&65280)===512&&(this._readsScene=!0),u}veil(e,n,a,r,s,o=1,i=0,l=0){return this._veil(qf,e,n,a,r,s,o,i,l)}veilRect(e,n,a,r,s,o=1,i=0,l=0){return this._veil(Gf,e+a/2,n+r/2,a/2,r/2,s,o,i,l)}plume(e,n,a,r,s,o,i,l=1,c=0,f=0,u=0,h=0){if(!(l>0)||!(s>0||o>0))return this;let d=this._veilRec(r0,e,n,a,r,i,l,u,h);if(d>=0){let m=this._f;m[d+18]=s,m[d+19]=o,m[d+20]=c,m[d+21]=f,m[d+25]!==m[d+25]&&(m[d+25]=Math.atan2(a-e,r-n))}return this}_veilRec(e,n,a,r,s,o,i,l,c){let f=this._vs,u=this._put(e,n,a,r,s,f[8],o,i,l,c+f[10]*997);if(u<0)return u;let h=this._f;return h[u+10]=f[0],h[u+11]=f[1],h[u+12]=f[2]+16*f[9],h[u+13]=f[3],h[u+14]=f[4],h[u+15]=f[5],h[u+16]=f[6],h[u+17]=f[7],h[u+23]=f[11],h[u+25]=f[12]!==f[12]&&e!==r0?0:f[12],u}_veil(e,n,a,r,s,o,i,l,c){return!(i>0)||!(r>0)||!(s>0)?this:(this._veilRec(e,n,a,r,s,o,i,l,c),this)}streak(e,n,a,r,s,o=1,i=0,l=0){if(!(o>0)||!(a>0)||!(r>0))return this;let c=this._put($f,e,n,a,r,this._ss[4],s,o,i|0,Math.floor(l));if(c<0)return this;let f=this._f,u=this._ss;return f[c+10]=u[0],f[c+11]=u[1],f[c+12]=u[2],f[c+13]=u[3],this}tri(e,n,a,r,s,o,i,l=1){return l>0&&this._put(mi,e,n,a,r,0,i,l,s,o),this}quad(e,n,a,r,s,o,i,l,c,f=1){return f<=0?this:(this._put(mi,e,n,a,r,0,c,f,s,o),this._put(mi,e,n,s,o,0,c,f,i,l),this)}poly(e,n,a=1,r=e.length>>1){if(a<=0||r<3)return this;let s=e[0],o=e[1];for(let i=1;i+1<r;i++)this._put(mi,s,o,e[i*2],e[i*2+1],0,n,a,e[i*2+2],e[i*2+3]);return this}band(e,n,a,r,s,o,i,l=1){let c=a-e,f=r-n,u=Math.sqrt(c*c+f*f);if(l<=0||u<1e-6)return this;let h=-f/u,d=c/u,m=s*.5,w=o*.5;return this.quad(e+h*m,n+d*m,a+h*w,r+d*w,a-h*w,r-d*w,e-h*m,n-d*m,i,l)}ring(e,n,a,r,s,o=1,i=1){return o>0&&a>0&&r>0&&this._put(Xf,e,n,a,r,0,s,o,i>0?i:1,0),this}star(e,n,a,r,s=1,o=1){if(!(s>0))return this;let i=Math.floor(e),l=Math.floor(n),c=o>=2?2:1,f=Math.max(0,Math.round(a));if(this.rect(i,l,c,c,r,s),f<1)return this;let u=Math.ceil(f/2),h=f-u;if(this.rect(i-u,l,u,c,r,s).rect(i+c,l,u,c,r,s),this.rect(i,l-u,c,u,r,s).rect(i,l+c,c,u,r,s),h>0){let d=s*.5;this.rect(i-f,l,h,c,r,d).rect(i+c+u,l,h,c,r,d),this.rect(i,l-f,c,h,r,d).rect(i,l+c+u,c,h,r,d)}return this}ellipse(e,n,a,r,s,o=1){return a>0&&r>0?this.ring(e,n,a,a,s,o,r/a):this}glow(e,n,a,r,s=1,o=2){return a>0&&s>0&&this._put(jf,e,n,a,o,0,r,s),this}rect(e,n,a,r,s,o=1){return a<0&&(e+=a,a=-a),r<0&&(n+=r,r=-r),a>0&&r>0&&o>0&&this._put(Fs,e,n,e+a,n+r,0,s,o),this}line(e,n,a,r,s,o,i=1){if(i<=0)return this;if(s<1.5){let l=a-e,c=r-n;if(Math.abs(l)>=Math.abs(c)?l<0:c<0){let f=e;e=a,a=f,f=n,n=r,r=f}this._put(n0,e,n,a,r,0,o,i)}else this._put(n0,e,n,a,r,s*.5,o,i);return this}circle(e,n,a,r,s=1){return s<=0?this:a<.75?this.point(e,n,1,r,s):(this._put(a0,e,n,a,0,0,r,s),this)}point(e,n,a,r,s=1){if(s<=0)return this;let o=a<1?1:Math.round(a),i=Math.floor(e-(o-1)*.5),l=Math.floor(n-(o-1)*.5);return this._put(Fs,i,l,i+o,l+o,0,r,s),this}pixel(e,n,a,r=1){return this.point(e,n,1,a,r)}points(e,n){if(this._air&&this.skipAir)return this;let a=this._flags,r=this._gain;for(let s=0,o=0;s<n;s++,o+=Jf){let i=e[o+4];if(!(i>0))continue;let l=this._next(),c=this._f,f=this._u,u=e[o+2],h=Fs;if(e[o+5]>=.5&&u*.5>=.75)h=a0,c[l]=e[o],c[l+1]=e[o+1],c[l+2]=u*.5,c[l+3]=0;else{let d=e[o+5]>=.5||u<1?1:Math.round(u),m=(d-1)*.5,w=Math.floor(e[o]-m),y=Math.floor(e[o+1]-m);c[l]=w,c[l+1]=y,c[l+2]=w+d,c[l+3]=y+d}c[l+4]=0,c[l+5]=r,c[l+6]=0,c[l+7]=0,f[l+8]=Qf(e[o+3]|0,i),f[l+9]=(a|h)>>>0;for(let d=10;d<pi;d++)c[l+d]=0;c[l+22]=this._on,c[l+24]=this._clear,(a&65280)===512&&(this._readsScene=!0)}return this}init(e,n){this._gl=e,this._bufW=n.width,this._bufH=n.height;let a=this._prog=De(e,Yf,Kf,"fx");e.useProgram(a.program),e.uniform1i(a.loc.u_aux,0),e.uniform1i(a.loc.u_sun,1),e.uniform1i(a.loc.u_giTex,2),e.uniform1i(a.loc.u_darkMap,3),e.uniform1i(a.loc.u_scene,4),e.uniform1i(a.loc.u_mat,5),e.uniform1i(a.loc.u_matTab,6),this._dummy=an(e,{width:1,height:1,data:new Uint8Array(4)}),e.uniform2f(a.loc.u_bufSize,n.width,n.height),e.uniform2f(a.loc.u_invBuf,1/n.width,1/n.height),this._vao=e.createVertexArray(),this._vbo=e.createBuffer(),e.bindVertexArray(this._vao),e.bindBuffer(e.ARRAY_BUFFER,this._vbo),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,4,e.FLOAT,!1,ja,0),e.vertexAttribDivisor(0,1),e.enableVertexAttribArray(1),e.vertexAttribPointer(1,4,e.FLOAT,!1,ja,16),e.vertexAttribDivisor(1,1),e.enableVertexAttribArray(2),e.vertexAttribPointer(2,4,e.UNSIGNED_BYTE,!0,ja,32),e.vertexAttribDivisor(2,1),e.enableVertexAttribArray(3),e.vertexAttribIPointer(3,4,e.UNSIGNED_BYTE,ja,36),e.vertexAttribDivisor(3,1),e.enableVertexAttribArray(4),e.vertexAttribPointer(4,4,e.FLOAT,!1,ja,40),e.vertexAttribDivisor(4,1),e.enableVertexAttribArray(5),e.vertexAttribPointer(5,4,e.FLOAT,!1,ja,56),e.vertexAttribDivisor(5,1),e.enableVertexAttribArray(6),e.vertexAttribPointer(6,4,e.FLOAT,!1,ja,72),e.vertexAttribDivisor(6,1),e.enableVertexAttribArray(7),e.vertexAttribPointer(7,4,e.FLOAT,!1,ja,88),e.vertexAttribDivisor(7,1),e.bindVertexArray(null),e.bindBuffer(e.ARRAY_BUFFER,null)}flush(e,n,a){let r=this._gl,s=this.count,o=this._prog;if(this.lastCount=s,!r||!o||s===0)return 0;let i=this._readsScene?this._copyScene(r,e):null;e.bind(),r.enable(r.BLEND),r.blendFunc(r.ONE,r.ONE_MINUS_SRC_ALPHA),r.colorMask(!0,!0,!0,!1),r.useProgram(o.program),r.activeTexture(r.TEXTURE0),r.bindTexture(r.TEXTURE_2D,n.gAux),r.activeTexture(r.TEXTURE1),r.bindTexture(r.TEXTURE_2D,n.sun),r.activeTexture(r.TEXTURE2),r.bindTexture(r.TEXTURE_2D,n.gi),r.uniform2f(o.loc.u_origin,a.camI[0]-1,a.camI[1]-1),r.uniform2f(o.loc.u_camF,a.camF[0],a.camF[1]),r.uniform3fv(o.loc.u_ambient,a.ambNear),r.uniform3fv(o.loc.u_sunColor,a.sunColor),r.uniform4fv(o.loc.u_gi,a.gi),r.uniform1f(o.loc.u_giRange,n.giRange|0);let l=n.dark;return l&&l.tex?(r.activeTexture(r.TEXTURE3),r.bindTexture(r.TEXTURE_2D,l.tex),r.uniform4fv(o.loc.u_dark,l.u),r.uniform4fv(o.loc.u_darkRect,l.rect)):r.uniform4f(o.loc.u_dark,0,0,1,0),r.activeTexture(r.TEXTURE4),r.bindTexture(r.TEXTURE_2D,i||this._dummy),r.activeTexture(r.TEXTURE5),r.bindTexture(r.TEXTURE_2D,n.gMat||this._dummy),r.activeTexture(r.TEXTURE6),r.bindTexture(r.TEXTURE_2D,n.matTab||this._dummy),r.activeTexture(r.TEXTURE0),r.bindVertexArray(this._vao),r.bindBuffer(r.ARRAY_BUFFER,this._vbo),r.bufferData(r.ARRAY_BUFFER,this._cap*ja,r.STREAM_DRAW),r.bufferSubData(r.ARRAY_BUFFER,0,this._u,0,s*pi),r.drawArraysInstanced(r.TRIANGLE_STRIP,0,4,s),r.bindVertexArray(null),r.colorMask(!0,!0,!0,!0),r.disable(r.BLEND),s}_copyScene(e,n){let a=this._sceneCopy;if(!a||a.width!==n.width||a.height!==n.height){a&&a.dispose(),e.bindFramebuffer(e.FRAMEBUFFER,n.fbo);let r=e.getFramebufferAttachmentParameter(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.FRAMEBUFFER_ATTACHMENT_COMPONENT_TYPE),s=e.getFramebufferAttachmentParameter(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.FRAMEBUFFER_ATTACHMENT_RED_SIZE),o=r===e.FLOAT?s>16?{internalFormat:e.RGBA32F,format:e.RGBA,type:e.FLOAT}:{internalFormat:e.RGBA16F,format:e.RGBA,type:e.HALF_FLOAT}:{internalFormat:e.RGBA8,format:e.RGBA,type:e.UNSIGNED_BYTE};a=this._sceneCopy=ke(e,{width:n.width,height:n.height,attachments:[o]})}return e.bindFramebuffer(e.READ_FRAMEBUFFER,n.fbo),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,a.fbo),e.blitFramebuffer(0,0,n.width,n.height,0,0,n.width,n.height,e.COLOR_BUFFER_BIT,e.NEAREST),e.bindFramebuffer(e.FRAMEBUFFER,null),a.tex[0]}dispose(){let e=this._gl;e&&(this._sceneCopy&&(this._sceneCopy.dispose(),this._sceneCopy=null),this._dummy&&(e.deleteTexture(this._dummy),this._dummy=null),this._prog&&e.deleteProgram(this._prog.program),this._vao&&e.deleteVertexArray(this._vao),this._vbo&&e.deleteBuffer(this._vbo),this._prog=null,this._vao=null,this._vbo=null,this._gl=null)}}});var tu,i0,eu,nu,au,ru=Je(()=>{Ca();tu=`${In}
${Pa}
${Fr}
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
${Pa}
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
`});function ou(t,e,n){let a=n.width,r=n.height,s=ke(t,{width:a,height:r,attachments:[{filter:t.LINEAR}]}),o=ke(t,{width:a,height:r,attachments:[{filter:t.LINEAR}]}),i=De(t,Ye,tu,"grade"),l=i.loc;t.useProgram(i.program),t.uniform1i(l.u_hdr,0),t.uniform1i(l.u_bloom,1),t.uniform1i(l.u_aux,2),t.uniform1i(l.u_palA,3),t.uniform1i(l.u_palB,4),t.uniform1i(l.u_lutA,5),t.uniform1i(l.u_lutB,6),t.uniform1i(l.u_albedo,7),t.uniform2f(l.u_invBuf,1/a,1/r);let c=De(t,Ye,au,"debugview"),f=c.loc;t.useProgram(c.program),t.uniform1i(f.u_albedo,0),t.uniform1i(f.u_aux,1),t.uniform1i(f.u_tex,2),t.uniform2f(f.u_invBuf,1/a,1/r);let u=an(t,{width:1,height:1,depth:1,data:new Uint8Array([0,0,0,255])}),h=an(t,{width:1,height:1,data:new Uint8Array([0,0,0,255])}),d=new Float32Array(4),m=new Float32Array(1),w=new Float32Array(4),y=new Float32Array(4),M=new Float32Array(4),z=new Map,x=new Set;function p(g){if(g==null)return null;let T=z.get(g);if(T!==void 0)return T;let R=Yl(g);if(!R)return x.has(g)||(x.add(g),console.warn(`[lut] palette "${String(g)}" is not registered \u2014 passing colours through`)),null;let _=R.size,G={lut:an(t,{width:_,height:_,depth:_,data:R.data}),pal:an(t,{width:256,height:1,data:R.palette}),size:_,buildMs:R.buildMs};return z.set(g,G),t.bindTexture(t.TEXTURE_3D,null),t.bindTexture(t.TEXTURE_2D,null),G}function b(g,T){t.uniform1fv(g.u_clsZ,T.z),t.uniform1i(g.u_clsWorld,T.world),t.uniform1i(g.u_clsSky,T.sky),t.uniform1i(g.u_clsCount,T.count)}return{target:s,scratch:o,get texture(){return s.tex[0]},resolve:p,render(g,T,R,_,G,I,B=s,H=null){let Z=I?p(_.palette):null,J=Z&&_.opts[1]>0?p(_.paletteB):null;B.bind(),t.disable(t.BLEND),t.useProgram(i.program),t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,g),t.activeTexture(t.TEXTURE1),t.bindTexture(t.TEXTURE_2D,T),t.activeTexture(t.TEXTURE2),t.bindTexture(t.TEXTURE_2D,R),t.activeTexture(t.TEXTURE3),t.bindTexture(t.TEXTURE_2D,Z?Z.pal:h),t.activeTexture(t.TEXTURE4),t.bindTexture(t.TEXTURE_2D,J?J.pal:h),t.activeTexture(t.TEXTURE5),t.bindTexture(t.TEXTURE_3D,Z?Z.lut:u),t.activeTexture(t.TEXTURE6),t.bindTexture(t.TEXTURE_3D,J?J.lut:u),t.activeTexture(t.TEXTURE7),t.bindTexture(t.TEXTURE_2D,H||h),y[0]=H&&_.land?_.land[0]:0,y[1]=_.land?_.land[1]:0,y[2]=_.land?_.land[2]:0,t.uniform4fv(l.u_land,y),t.uniform4fv(l.u_grade,_.grade),t.uniform3fv(l.u_tint,_.tint),d[0]=_.opts[0],d[1]=_.opts[1],d[2]=Z?J?2:1:0,d[3]=_.opts[3],t.uniform4fv(l.u_opts,d);let V=_.post;return w[0]=V?V[0]:0,w[1]=V?V[1]:_.grade[3],w[2]=_.frame?_.frame[3]:0,_.ctx&&_.ctx.bloomQuantized&&(w[0]=0),w[3]=_.ptQ?1:0,t.uniform4fv(l.u_post,w),t.uniform2iv(l.u_clsAnchor,G.anchor),b(l,G),t.bindVertexArray(null),t.drawArrays(t.TRIANGLES,0,3),t.activeTexture(t.TEXTURE5),t.bindTexture(t.TEXTURE_3D,null),t.activeTexture(t.TEXTURE6),t.bindTexture(t.TEXTURE_3D,null),B.tex[0]},renderDebug(g,T,R,_,G,I=1,B=s){return B.bind(),t.disable(t.BLEND),t.useProgram(c.program),t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,T),t.activeTexture(t.TEXTURE1),t.bindTexture(t.TEXTURE_2D,R),t.activeTexture(t.TEXTURE2),t.bindTexture(t.TEXTURE_2D,_),t.uniform1i(f.u_view,i0[g]||i0.linear),m[0]=I,t.uniform1fv(f.u_gain,m),M[0]=1,M[1]=eu,M[2]=nu,t.uniform4fv(f.u_lview,M),b(f,G),t.bindVertexArray(null),t.drawArrays(t.TRIANGLES,0,3),B.tex[0]},dispose(){s.dispose(),o.dispose(),t.deleteProgram(i.program),t.deleteProgram(c.program),t.deleteTexture(u),t.deleteTexture(h);for(let g of z.values())g&&(t.deleteTexture(g.lut),t.deleteTexture(g.pal));z.clear()}}}var iu=Je(()=>{Yn();ru();ko()});function Ao(t,e){let n=t&&t.loop>0?+t.loop:0;return n>0&&e>0?n/Math.max(1,Math.round(n/e)):e}function s0(t={}){let e=Math.PI/180,n=Me(t.unit),a=(t.azimuth??110)*e,r=Math.min(90,Math.max(0,t.elevation??45)),s=r*e,o=!!t.behind,i=Math.sin(s),l=Math.cos(s),c=x=>Math.round(x*1e6)/1e6+0,f=[c(-Math.cos(a)),c(Math.sin(a))],u=t.color?[t.color[0],t.color[1],t.color[2]]:null,h=t.intensity??1,d=i>.001?Math.min(3,l/i):3,m=t.face!==void 0?Math.min(1,Math.max(0,t.face)):lu(r,o),w=o?.9:.6+.35*l,y=t.length??n.len(90)*d*(o?1.5:1),M=t.caster??Math.min(n.len(48),t.length!==void 0?t.length*48/90:n.len(48)*Math.max(.25,d)),z={sun:{enabled:!0,dir:f,face:c(m),wrap:c(w),shadowLength:c(y),cast:{dist:c(Math.min(2*n.len(160),(t.length??n.len(160))*Math.max(.25,d))),casterDist:c(Math.max(0,M)),casterThrow:c(Math.max(0,t.throw??Math.max(.25,d))),actorDist:c(t.actor??n.len(24)*Math.min(1,Math.max(.75,d)))}}};return u&&(z.sun.color=u),t.intensity!==void 0&&(z.sun.intensity=h),o&&(z.rim={plane:!0,dir:f,gain:c(1.2*h),width:2},u&&(z.rim.color=u)),z}function lu(t=45,e=!1){let n=Math.sin(Math.min(90,Math.max(0,t))*(Math.PI/180));return e?.3+.15*n:.35+.65*n}function l0(t){if(!t||!t.palette)return"";let e=t.lights?+t.lights.dither:NaN,n=t.grade?+t.grade.dither:NaN,a=[];return e>er.lights&&a.push(`lights.dither ${e} is over ${er.lights}`),n>er.grade&&a.push(`grade.dither ${n} is over ${er.grade}`),a.length?`dither: ${a.join(" and ")} with a palette set: the seam between two palette entries becomes a stipple of single px across every lit surface. Keep lights.dither \u2264 ${er.lights} and grade.dither \u2264 ${er.grade}; steps round a lamp are cured by ramps that hold the lamp-lit tones and by lights.wobble 0.1\u20130.4, not by a wider dither.`:""}var su,nr,er,Or=Je(()=>{fe();su=Object.freeze([["palette","null","registered palette name or a STABLE colour array; null = no snap","24\u201396 colours as hue ramps"],["paletteB / paletteMix","null / 0","second palette and cross-fade 0..1",""],["grade.exposure","1","multiplies the lit image before the shoulder","0.8\u20131.2"],["grade.contrast","1","contrast about 0.5 (sRGB)","0.9\u20131.1"],["grade.saturation","1","0 = grey","0.75\u20131.1"],["grade.tint","[1,1,1]","multiplies the image (keep ~neutral: tint shifts every material)",""],["grade.shoulder","0.6","identity below, soft roll-off to 1 above","0.5\u20130.8"],["grade.dither","0.03","width of the dithered seam between two palette entries (0 hard, 1 full ordered gradient); wide dither reads as a checker at 1\xD7. Past 0.06 with a palette set the renderer says so once (ditherNotice)","0\u20130.06"],["grade.ditherFar","0","the same behind the play plane [bg]","0"],["grade.bands","0","> 0: light quantised to that many perceptual bands before shading","0"],["sky.top / sky.bottom","[.03,.03,.03] / [.05,.05,.05]","sky gradient (unlit; \xD7 sky.gain) [bg]",""],["sky.gain","1","sky brightness [bg]","0.5\u20131.5"],["sky.glow {x,y,radius,color}",".5, .1, .6, black","glow blob (x, y view fractions; radius of the view height) [bg]","radius 0.45\u20130.6"],["sky.glow {levels,dither,radiusY,ramp}","3 when sky.glow is given, else 0; 0.2, = radius, \u2013","the glow as 1\u20134 FLAT levels, layer-anchored dither, ellipse, colour per level [bg]. levels > 0 REBUILDS the gradient px the sky pass wrote (z 1.0) from these numbers; a px whose albedo is not that gradient (a painted sky layer, a kit drawn on the sky plane) keeps it, so a sky you painted whole needs no sky.glow block (or levels 0)","levels 3, dither 0.2"],["well {x, y?, parallax}","\u2013, \u2013, 0.25","anchor the glow / shaft source in FAR-LAYER px (y for scenes that scroll vertically) [bg]",""],["ambient.near / ambient.far","[.3,.3,.3] / [.4,.4,.4]","fill at z = FRONT \u2192 at the last background band","near 0.05\u20130.3, far 0.1\u20130.45"],["ambient.bg1 / bg2 / bg3","\u2013","a background band's own constant ambient [bg]",""],["ambient.ceiling","\u2013 (silent)","true, or the share of the key the fill must stay under (0.5): ONE console line per scene when ambient.near is past it \u2014 the key = the sun + the strongest light of the frame; past half of it lit and shaded sides sit under a stop apart (flat light). stats.ambientCeiling holds fill / key for every env, asked or not","true while lighting a scene"],["ambient.form","0","the fill comes from the sky: a facet facing up gets (1 + form) of it, one facing down (1 \u2212 form). The form a mass keeps where no key reaches (in shade, and behind the play plane where the GI is one constant) [rigid]","0.4\u20130.7 with relief normals"],["fgLight","0.1","share of key / GI the framing foreground (z < frameZ) gets","0\u20130.2"],["sun.enabled","true","key light on",""],["sun.dir","[0.35, 0.94]","direction the light TRAVELS (x right, y down)","mostly down"],["sun.color / sun.intensity","white / 1 (0.6 without a sun block)","key light","intensity 0\u20131.6"],["sun.wrap","0.6","normal wrap of the key (face + wrap\xB7N\xB7L)","0.3\u20130.9; relief 0.9\u20131"],["sun.face","1","share of the key a CAMERA-FACING px gets (flat normal); a facet tilted away gets face \xD7 nz. < 1 = tops, ledges and lit flanks carry the key, faces sit in half light (high suns). FIGURES TAKE IT TOO: a flat-drawn mover is all camera-facing px, so every px of it gets exactly face \xD7 the key (one tone per colour, never a split) and it sits in the same half light as the walls round it. A figure whose ramp was picked for the full key reads a step dark under face < 1: lift it with env.actorLight, or pass keyLight({ face: 1 })","noon 0.35\u20130.5; 1 elsewhere"],["sun.shadowLength / softness / bias / slack / maxDist","90 / .5 / .012 / .75 / 48","depth-offset shadows (shadowLength and maxDist are px that scale with the frame)",""],["sun.casterMin / casterClamp / farFade / shadowStrength",".24 / Z.HERO / [WALL+.015, bgStart] / 1","who casts; receivers fade before the background",""],["sun.cast {dist, floor, floorFar, near, spread, soak, topDist}","160, .2, .55, [40,88], .06, [2.5,6], = dist","play-plane cast shadow (umbra floor, steps by distance; spread = the half-tone band at a shadow's edge, 2 \xD7 spread \xD7 distance px wide and drawn from where that is a whole px: within 0.5 / spread px of its caster a shadow is crisp, so a short one is all umbra; spread 0 = crisp at any distance)","floor 0.18\u20130.25, floorFar ~0.55"],["sun.cookie {scale, contrast, speed, coverage, softness, wind, fps, far}","140, 0 (off), 0, .55, .5, [1,.25], 12, 0","dappled light patches (contrast > 0 turns them on; speed > 0 makes the scene boil)","contrast \u2264 0.3, speed 0"],["sun.cookie {kind, aspect, farAspect}","'dapple', 1.5, 3","kind 'cloud' = CLOUD SHADOW, the key that is SEEN to move: a few large masses (scale px wide, scale / aspect tall) in two flat levels (umbra + a half-tone band `softness` wide) that TRANSLATE by whole px (wind \xD7 speed), so a shadow slides and nothing boils. Evaluated at the px's own layer position: with `far` > 0 the planes behind show it too (each at its own scale and speed \xD7 its parallax, squashed by farAspect: shadows lying on a sea, a plain), moving in time only, never with the camera [bg, rigid]. The dapple (default) is leaf light: it morphs, and at contrast < 0.3 its drift changes a few px in a hundred. stats.key.cloud says which","contrast 0.3\u20130.45, scale 200\u2013300, speed 4\u201310, far 0.5\u20130.8"],["sun.cast {casterDist, self}","48, true","FORM CASTERS: a play-plane solid painted with occ OCC_CAST (176; gfx/pixelbuf.js) keeps its own light \u2014 the key never shades it with its own body \u2014 and throws its shadow at most casterDist px: nothing more than casterDist px from a form caster is shaded by it, on the ground or on another form caster. casterDist is ONE length for every form caster of the frame, the CAP: under it each caster throws as far as its own body runs along the light (the casterThrow row), so a low prop's shadow is as long as the prop is tall and only a mass taller than the cap reaches it. keyLight() writes the cap from the elevation (48 up to 45\xB0, 28 at 60\xB0, 13 at 75\xB0, never under 12; its `caster` option sets it outright). A thing whose shadow must be longer than the cap, or lie apart from its body, leaves the per-frame cast: a thin thing held off the ground (a rail, a bar on posts) is painted occ 0 with contact shade (paint/rimbake.js bakeOcclusion), a standing mass gets its own baked cast (bakeCast with its `length` and `perByte`). For a mass with its own normals over what it shades (a hull, an envelope, a tank, a boulder); ground and ledges stay occ 255. self false = every solid is a form caster. A low sun with occ 255 masses otherwise puts each mass and everything `dist` px behind it in umbra","casterDist 12\u201364"],["sun.cast.casterThrow","1 (0 with a casterDist of your own)","px of shadow a FORM CASTER throws per px of its OWN BODY along the light, up to casterDist. The cast reads a silhouette, so the body behind the face that looks at a receiver stands for the caster's height: a bar 2 px thick throws 2 px \xD7 casterThrow, a prop 9 px tall 9 px \xD7 casterThrow, a tall mass the whole casterDist, and a rounded body a rounded shadow. An upright throws from its FOOT by the body straight above it: a pole 2 px thick under a side key throws a line as long as it is tall \xD7 casterThrow from its foot (beside its length only its thickness \xD7 casterThrow). keyLight() writes cot(elevation), 0.25 \u2026 3 (1.28 at 38\xB0, 1 at 45\xB0, 0.58 at 60\xB0; its `throw` option sets it outright). A COVER is exempt: an awning, a porch roof, a roof over an open side painted occ OCC_COVER (192; gfx/pixelbuf.js) shades everything within casterDist px down-light of it however thin it is. 0 = no such limit for any form caster, and that is what an env gets that sets casterDist itself and no casterThrow (the length it names is thrown by every form caster). Not applied with self false","0.25\u20133; 0 for the plain sweep"],["sun.cast.actorDist","\u2013 (no cap of its own)","px a MOVER throws its shadow: every px the frame drew that is not the play layer's own (a figure, a carried prop, a Batch platform). Caps the depth-offset shadow (a figure onto the wall behind it) and the cast march (a Batch solid) alike; the scene's own relief keeps shadowLength / maxDist / cast.dist. keyLight() sets it (24 px \xD7 the frame unit, less under a high key), so a low key that runs the scene's shadows long leaves a figure a short one. Needs the play layer's caster map (the renderer builds it for every scene)","12\u201332 \xD7 the frame unit"],["sun.farShadowAir","1","share of the shafts and area pools (env.areas) that still lands on a background px in FULL baked key shade (needs sun.farShadow). They are added after the key, so at 1 they lift a baked shade back to the plane's mid value [bg, rigid]","0.2\u20130.5"],["fog.keepShade","0","share of the haze taken off a background px in FULL baked key shade (needs sun.farShadow; mark door voids, deep undersides, the lee of a mass with paintKeyShade / castKeyShade): the darks of a far plane survive a daylight haze [bg, rigid]","0.4\u20130.7"],["rim {plane, minThick}","false, 10","the rim as a LIT PLANE (plane: true \u2014 ask for this one): an edge that faces the light along x is round(width \xD7 |dir.x|) px wide, one that faces it along y round(width \xD7 |dir.y|) (width default 2 here: 2 px where the edge faces the key squarely, 1 where it grazes it), and only a mass at least minThick px thick, into the mass and along the edge, takes it: posts, poles, crate lips, ropes, nets and grass keep their own colour. The foreground takes none unless fg is given (true / 'all'). solid defaults to 0.3; undithered and under the bloom threshold like the line. stats.key.rim = 3","width 2, minThick 8\u201314, gain 1\u20132.5"],["sun.farWell / farWellRange","0 / [.05,.35]","farWell > 0 WITH env.shafts: background layers get the key only where the frozen shaft haze amount passes farWellRange (the well). 0 = the key reaches every far layer. Without a shafts block the gate is off (a warning says so); a well with no visible haze = shafts.intensity 0 [bg]","0; 1 with a well"],["sun.farShadow","\u2013 (off)","key share left in a baked KEY SHADE behind the play plane: on background layers the occ byte becomes how deep a px sits in the key's shadow (paint/surface.js castKeyShade, paintKeyShade). The px keeps its relief and the fill, so the shaded part stays a form [bg, rigid]","0.1\u20130.25"],["litClamp","0.7","the brightest channel a non-emissive px reaches (the colour is scaled down whole, hue kept): keeps lit surfaces under the hot palette entries. White under a warm SUN needs 1\u20131.1, or it stops at a light grey and snaps to whatever pale entry is nearest; white under a warm LAMP is the lamp case (at 1\u20131.1 its pool sits near white and takes the ramp's own top steps)","0.42\u20130.7 lamps (on white 0.6\u20130.8); 1\u20131.1 sunlit white"],["warmCap {clamp, knee, ratio}","off (clamp .45, knee .6, ratio [1.15,1.6])","light whose r/g is in ratio stops at clamp through a shoulder",""],["emissiveGain","0.5","self-brightness of emissive pixels (albedo \xD7 emis \xD7 4 \xD7 gain)","0.25\u20131"],["gi.intensity","1","scale of the bounce / emitter light","0.6\u20131.4"],["gi.emissiveGain","1","how strongly emissive pixels light the scene","1\u20133 (small emitters need more)"],["gi.bgGain","0.3","emitters on background layers, relative",""],["gi.lightGain","0.35","addLight() disc gain",""],["gi.sky / gi.skyBelow","[0,0,0] / 1","skylight radiance and its share from below (world-space sky map)","outdoors 0.1\u20130.25; closed 0"],["gi.far","0.55","constant GI behind the play plane = sky \xD7 far [bg]",""],["gi.depthFalloff / normal / dirSign","2 / .7 / 1","GI behind the wall, normal response, direction sign",""],["gi.absorption / bounce / solidDepth / emitMin / opaqueAt / emitterOpacity / bgOpacity",".008 / 1 / 4 / .02 / .5 / .1 / 0","transport details (passes/gi.js)","solidDepth 6\u201312 in caves"],["gi.cadence / cadenceFrom / lowPool / edgeFade","2 / 0 / 1 / 0","perf knobs",""],["fog {near, far, density, start}","[.21]\xD73, [.52]\xD73, .825 (0 without a block), .46","depth fog behind the play plane only; the defaults give 24 / 48 / 70 % at z .68 / .80 / .92 [bg]","bg1 ~20\u201325 %, bg2 ~45 %, bg3 ~75 %"],["fog.hue","0","share of the material's own hue the fog colour takes on (its luma unchanged): a warm far mass in bright daylight stays warm and lighter instead of going to the fog's grey-blue [bg, rigid]","0.4\u20130.6 high-key daylight"],["fog.form","0","share of the key's MODELLING (lit facets brighter, shaded facets darker than a flat face) kept through the depth fog: the fog veils the body, the form stays [bg, rigid]","0.4\u20130.7 with relief normals behind"],["fog {heightFalloff, baseY, heightRange, mist, mistScale, mistSpeed, mistFps, emissiveCut}","0, view bottom, view height, 0, 90, 6, 10, 0","height fog, quantised mist (no drift when rigid), far emitters cut through [bg]","mist \u2264 0.05"],["shafts.enabled / mode / dir / origin","true when env.shafts is given, else off / auto / sun.dir / \u2013","god rays (parallel or radial); FROZEN per scene in scrolling scenes [bg]","parallel"],["shafts.color / intensity / gain","[1,1,1] / .75 / 1","haze colour and strength [bg]","intensity 0.3\u20131"],["shafts.sky","1","share of the haze added over SKY px (z 255). Over a painted sky the haze draws its own discs and arcs round the source: 0\u20130.2 keeps it on the far layers only [bg]","0\u20130.2 over a painted sky"],["shafts.decay / density / zNear / zFar / zFrame",".985 / 1.5 / .5 / .95 / .2","march reach and the volume's depth range [bg]","decay 0.96\u20130.99"],["shafts.occlusion / midOcclusion / softness / sourceDepth / farGain / glowWeight / skyLum",".4 / .15 / .4 / 20 / .9 / 1 / 0","volume definition [bg]",""],["shafts.source {x, y, radius, radiusY, power} / sources[\u22642]","sky.glow","bright source region; radiusY \u226B radius + power 2 = flat-topped column [bg]",""],["shafts.streak {scale|count, contrast, speed, parallax, sway, breathe}","{36, .26, 0, .1, 0, 0}","beam structure (frozen at t = 0 when rigid) [bg]","contrast \u2264 0.3"],["shafts.levels / levelTop","3 / .9","haze resolved to flat levels with binary beam edges at full res [bg]","levels 3"],["shafts.peak / peakNear / peakRange","1 / 1 / [.45,.95]","frozen-light resolve: mean vs brightest moment per layer pixel [bg]",""],["shafts.noise / motes / fps / anchor / overlay","0 / 0 / 12 / world / \u2013","dust variation along the beams, mote sparkle, beam animation steps per second (0 = continuous), what the half-res grid is locked to ('world' | 'screen'). overlay: 'far' breaks the rigid rule on purpose: only for seeing a rigid check fail [bg]",""],["bloom.enabled / threshold / knee / intensity","true / .95 / .5 / 1.6","glow source and strength","threshold 0.9\u20131.2, intensity 1\u20133"],["bloom.radius / halo / tight / emissive / sky / max / gain","10 / .1 / 1.4 / .8 / .1 / 6 / 1",'shape of the glow (a wide halo on small emitters draws a flat "soap bubble")',"radius 10, halo 0.1"],["bloom.quant / hyst / half / dither / ditherFar",".05 / .2 / 0 / 0 / 0","glow as flat levels with hysteresis (no flicker between palette steps)","quant 0.05"],["bloom.land / landGain / landMax",".85 / 4 / 1.5","share of the glow that lands on a surface as light on its material (\xD7 albedo \xD7 landGain, \u2264 landMax \xD7 the plain add): bricks round a lamp brighten in their own hue, joints stay dark. Sky, emitters: plain add. 0 = a flat veil (grey / violet discs over dark walls)","land .85; 0 only for a lens-glare look"],["bloom.glow {gain, radius, window, threshold, knee, points, step, stepDither}","{1.8, 8, 10, .02, .04, true, 0, 0}","a light's presence in the air: wide smooth halo round 'point' lights' emitters","gain \u2264 2, radius 6\u201310"],["lights.enabled / k","true / 3","analytic surface term of addLight kinds point / spark / glow / pools","k 2\u20134"],["lights.falloff / cutoff / steps",".55 / 2 / [[.635,1.1],[.32,.42],[.15,.15]]","u = e^(\u2212d / (falloff\xB7radius)) \u2192 value through steps; cut at cutoff\xB7radius",""],["lights.levels / fade","0 / .4","flat levels of the falloff (0 smooth, \u22121 three hard steps); fade end. Flat levels on a standing light = hard concentric discs","levels 0"],["lights.color / tint / tintNear","own / [1,1,1] / [1,1,1]","one colour for every point / spark light; multiplier; extra tint near the light",""],["lights.soak / shadow / free / normal / stride","28 / 6 / 3 / .3 / 2","occlusion march: soak = px a light fades over INSIDE the solid it touches; shadow = px over which it fades through OTHER solids (bigger = lighter shadows); free = px passed for free; normal = how much a surface facing the light gains (bumps, bevels, tilted blocks)","speckle: shadow 2, soak 40; figures by a lamp: shadow 12\u201316"],["lights.penumbra","0","soft occluder shadows: two more rays to the light's edges (\xB1 penumbra \xD7 distance) \u2014 the shadow of an occ 255 solid gets a half-tone band that widens away from it instead of a stepped hard wedge (3\xD7 the march cost of point / glow lights)","0.15\u20130.25 by shelves, beams, props"],["lights.shadowMin","0","least share of a point light that gets through other solids: the floor of every occluder shadow (an occ 255 figure by a lamp throws a readable shadow, not a black cone)","0.25\u20130.45"],["lights.dither / wobble / wobbleScale",".02 / .4 / 9","world-anchored dither seam and noise that bends the falloff contours (0 / 0 = the palette draws contour RINGS round every light). A dither past 0.02 stipples every lamp pool with single px: with a palette set the renderer says so once (ditherNotice); break rings with wobble and with ramps that hold the lamp-lit tones instead","dither \u2264 0.02, wobble 0.1\u20130.4"],["lights.breath / breathPeriod / arrive / budget",".02 / 4.2 / 9 / 12","slow swell of point lights; ticks to come on; lights shown in full (past it the furthest from the view centre fade: addLight({ important: true }) keeps one, the renderer names the faded ones once)","breath \u2264 0.03"],["loop","0 (off)","seamless-loop length in seconds: every time-driven period (lights.breathPeriod, shafts.streak.swayPeriod / breathePeriod) snaps to a divisor of it and every drift (fog.mistSpeed, sun.cookie.speed, shafts.streak.speed, shaft noise) stops. Time-driven fields otherwise: breath 4.2 s, sway 24 s, breathe 6.5 s","the clip length (films / GIF loops)"],["lights.spark {k, reach, lit, self, levels, dither, wobble}","{.5, 1.5, .12, .2, 3, .1, .35}","small carried light; weak on the HERO band (its carrier)","levels 3"],["lights.glow {k, reach}","{1, .6}","kind 'glow': own colour, lit scenes too",""],["lights.pool {enabled, k, reach, min, own, normal, levels, dither, wobble}","{true, 2.2, 1.8, .2, true, .55, 0, 0, = lights.wobble}","'plain' lights as pools of light in a dark scene","k 2\u20132.5"],["dark / darkGain","0 / 1","darkness of the play plane + foreground (\xD7 setDarkMap map)","0\u20130.95"],["darkAmbient","0.6","share of the fill that dims with darkness (rest = floor that keeps form)","0.6\u20130.85"],["darkFar / darkFarGain / darkFarRate","= dark / 1 / 3.5","constant darkness behind the play plane, eased per second [bg]",""],["toe","\u2013","[r,g,b] darkest lit tone (soft max) or [r,g,b,K] fading lift","K 5"],["toeAlbedo","\u2013","[gain, refLuma, low]: toe follows albedo (dark keeps form)","[0.3, 0.014, 0]"],["actorLight","\u2013","least light an actor-band pixel (HERO \u2026 ACTOR) receives","open-shade level"],["frame","\u2013","[r,g,b] or {color, z}: EVERY px nearer than z (default .18: NEAR and FORE) outputs this one flat colour \u2014 no light, bloom, dither or detail. A near layer that must show lit detail goes past z (or set z lower)","the palette's darkest ink; z .1\u2013.18"],["areas / areaGlow {color, gain, levels, spread, height}","\u2013 / {[.2,.2,.2], 1, [1,.55,.25], 1, 110}","columns of glow rising from world points, in each layer's own px [bg]",""],["areas[] {x, y, w, h, color, gain, shape, falloff, onMaterial, level}","\u2264 8; color / gain = areaGlow's, column, 1, 0, 1","one SPILL of light onto everything behind the play plane, placed in each layer's own px at the point's home camera (rigid: keep x, y fixed, e.g. a lamp's pivot, never its swinging bob). shape 'column' rises from (x, y); 'pool' is an ellipse w \xD7 h round it. gain multiplies areaGlow.gain; falloff = share kept per background band further back (wall 1, bg1 f, bg2 f\xB2, bg3 f\xB3, sky f\u2074); onMaterial = share that lands \xD7 the layer's albedo (sky px: plain); level 0..1 is held to 8 steps (a lamp that kindles) [bg]","pool w 80\u2013160; falloff 0.6\u20130.8; onMaterial 0.5\u20131"],["areaGlow.wobble","0.25","how far a layer-anchored noise bends the edge of a 'pool' spill (0 = clean ellipses) [bg, rigid]","0.15\u20130.3"],["rim {dir, width, color, gain, emissive, glow, fg}","\u2013 (off); sun.dir, 1, sun.color, 1, 0, 0, true","light from BEHIND on silhouette edges: a play-plane or foreground px whose neighbour toward the light (dir = the way the light TRAVELS, snapped to 8 ways; 1\u20134 px) is a background layer or the sky adds albedo \xD7 color \xD7 gain. emissive / glow: + that share of the neighbour's own emissive light / of the area glow there (light bleeding through). fg false = play plane only. With env.frame the flat band takes the rim too. Receivers are never behind the play plane","gain 0.4\u20131.5, width 1; glow \u2264 1"],["rim {line, solid, bloom}","false, 0.5, false","the rim as ONE UNBROKEN LINE (line: true; also on when solid or bloom is given; off by default: an env with only rim {width, color, gain} gets the plain albedo \xD7 color \xD7 gain rim): the share `solid` of it is the light's own colour whatever the albedo under it (an ink outline or a flat black frame px takes it too; albedo alone leaves a dotted edge), a rim px is never dithered by the grade, and it stops just under bloom.threshold, so gain is free of the bloom (bloom true = let it glow; a blooming rim slides its halo over the planes behind). Without line = albedo \xD7 color \xD7 gain only, dithered: a dotted edge wherever the edge px is dark. fg 'all' = a foreground px takes the rim against the play plane too (rope coils, caps of a fore frame in front of a lit deck), not only against the background. A rim for the planes BEHIND the play plane is baked: paint/rimbake.js bakeRim","solid 0.4\u20130.8; gain 1\u20133"],["fog.layers {bg1, bg2, bg3: {density, amount, color}}","\u2013 (the one fog curve)","a background band's own fog: density = fog.density for that band, or amount = its fog share 0..1 outright; color = one flat fog colour for it (else fog.near \u2192 fog.far). One haze step per plane [bg, rigid]","amount .2 / .45 / .7"],["occlusion {fill, key}","0.6, 0.3","how far a px's baked ao byte (paint/rimbake.js bakeOcclusion: contact and crevice darkening from the forms, on any plane) dims the fill and the key (and lamps). 0, 0 = the ao byte is ignored [rigid: a constant of the layer's own px]","fill 0.4\u20130.8, key 0.2\u20130.4"],["dof {focus, range, strength}","\u2013 (off); the middle of the play band, its half depth + .02, 0.6","depth of field on the play band and foreground ONLY: a px mixes toward the mean of its 3 \xD7 3 neighbours of the same scroll layer by strength \xD7 how far its z lies outside focus \xB1 range (full at 2 \xD7 range). Only out-of-focus px of the same layer are tapped: silhouettes stay crisp; background softness is baked into the layers, never blurred here","strength 0.4\u20130.8"]]);nr=(t,e)=>t&&t.loop>0?0:e;er=Object.freeze({lights:.02,grade:.06})});var cu,fu,uu=Je(()=>{Ca();cu=`#version 300 es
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
`});var c0,Zr,Nr,yi,f0=Je(()=>{Yn();uu();c0=13,Zr=c0*4,Nr=1024,yi=class{constructor(e,n,a=1024){this.width=e,this.height=n,this._cap=a,this._buf=new ArrayBuffer(a*Zr),this._f=new Float32Array(this._buf),this._u=new Uint32Array(this._buf),this.count=0,this.lastCount=0,this._cx0=0,this._cy0=0,this._cx1=e,this._cy1=n,this._atlasH=256,this._atlas=new Uint8Array(Nr*this._atlasH),this._entries=new WeakMap,this._shelfX=0,this._shelfY=0,this._shelfH=0,this._dirty=!0,this._warnedFull=!1,this._gl=null,this._prog=null,this._vao=null,this._vbo=null,this._tex=null,this._texH=0,this.target=null}clear(){return this.count=0,this.unclip(),this}_next(){if(this.count===this._cap){let e=this._cap*2,n=new ArrayBuffer(e*Zr);new Uint32Array(n).set(this._u),this._buf=n,this._f=new Float32Array(n),this._u=new Uint32Array(n),this._cap=e}return this.count++*c0}_put(e,n,a,r,s,o,i,l,c){let f=this._next(),u=this._f;u[f]=e,u[f+1]=n,u[f+2]=a,u[f+3]=r,u[f+4]=s,u[f+5]=o,u[f+6]=i,u[f+7]=0,u[f+8]=this._cx0,u[f+9]=this._cy0,u[f+10]=this._cx1,u[f+11]=this._cy1;let h=c<=0?0:c>=1?255:c*255+.5|0;this._u[f+12]=(l>>16&255|l&65280|(l&255)<<16|h<<24)>>>0}rect(e,n,a,r,s,o=1){a<0&&(e+=a,a=-a),r<0&&(n+=r,r=-r);let i=Math.round(e),l=Math.round(n),c=Math.round(e+a),f=Math.round(n+r);return c>i&&f>l&&o>0&&this._put(i,l,c-i,f-l,0,0,0,s,o),this}px(e,n,a,r=1){return r>0&&this._put(Math.round(e),Math.round(n),1,1,0,0,0,a,r),this}bitmap(e,n,a,r,s,o,i=1,l=1){if(!e||i<=0||n<=0||a<=0)return this;let c=this._entries.get(e);if((!c||c.w!==n||c.h!==a)&&(c=this._add(e,n,a),!c))return this;let f=l<1?1:Math.round(l);return this._put(Math.round(r),Math.round(s),n*f,a*f,c.x,c.y,f,o,i),this}clip(e,n,a,r){return this._cx0=Math.round(e),this._cy0=Math.round(n),this._cx1=Math.round(e+a),this._cy1=Math.round(n+r),this}unclip(){return this._cx0=0,this._cy0=0,this._cx1=this.width,this._cy1=this.height,this}invalidate(e){let n=this._entries.get(e);return n&&this._copy(e,n),this}_add(e,n,a){if(n>Nr||e.length<n*a)return console.warn("[ui] bitmap too large or shorter than w*h \u2014 skipped"),null;for(this._shelfX+n>Nr&&(this._shelfY+=this._shelfH,this._shelfX=0,this._shelfH=0);this._shelfY+a>this._atlasH;){if(this._atlasH>=4096)return this._warnedFull||(this._warnedFull=!0,console.warn("[ui] bitmap atlas is full")),null;let s=new Uint8Array(Nr*this._atlasH*2);s.set(this._atlas),this._atlas=s,this._atlasH*=2,this._dirty=!0}let r={x:this._shelfX,y:this._shelfY,w:n,h:a};return this._shelfX+=n,a>this._shelfH&&(this._shelfH=a),this._entries.set(e,r),this._copy(e,r),r}_copy(e,n){let a=this._atlas;for(let s=0;s<n.h;s++){let o=(n.y+s)*Nr+n.x;for(let i=0;i<n.w;i++)a[o+i]=e[s*n.w+i]?255:0}let r=this._gl;r&&this._tex&&!this._dirty&&(r.bindTexture(r.TEXTURE_2D,this._tex),r.pixelStorei(r.UNPACK_ROW_LENGTH,Nr),r.pixelStorei(r.UNPACK_SKIP_PIXELS,n.x),r.pixelStorei(r.UNPACK_SKIP_ROWS,n.y),r.texSubImage2D(r.TEXTURE_2D,0,n.x,n.y,n.w,n.h,r.RED,r.UNSIGNED_BYTE,a),r.pixelStorei(r.UNPACK_ROW_LENGTH,0),r.pixelStorei(r.UNPACK_SKIP_PIXELS,0),r.pixelStorei(r.UNPACK_SKIP_ROWS,0),r.bindTexture(r.TEXTURE_2D,null))}init(e){this._gl=e,this.target=ke(e,{width:this.width,height:this.height,attachments:[{filter:e.LINEAR}]});let n=this._prog=De(e,cu,fu,"ui");e.useProgram(n.program),e.uniform1i(n.loc.u_atlas,0),e.uniform2f(n.loc.u_viewSize,this.width,this.height),this._vao=e.createVertexArray(),this._vbo=e.createBuffer(),e.bindVertexArray(this._vao),e.bindBuffer(e.ARRAY_BUFFER,this._vbo),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,4,e.FLOAT,!1,Zr,0),e.vertexAttribDivisor(0,1),e.enableVertexAttribArray(1),e.vertexAttribPointer(1,4,e.FLOAT,!1,Zr,16),e.vertexAttribDivisor(1,1),e.enableVertexAttribArray(2),e.vertexAttribPointer(2,4,e.FLOAT,!1,Zr,32),e.vertexAttribDivisor(2,1),e.enableVertexAttribArray(3),e.vertexAttribPointer(3,4,e.UNSIGNED_BYTE,!0,Zr,48),e.vertexAttribDivisor(3,1),e.bindVertexArray(null),e.bindBuffer(e.ARRAY_BUFFER,null),this._tex=null,this._texH=0,this._dirty=!0}_uploadAtlas(){let e=this._gl;this._tex&&this._texH!==this._atlasH&&(e.deleteTexture(this._tex),this._tex=null),this._tex?(e.bindTexture(e.TEXTURE_2D,this._tex),e.texSubImage2D(e.TEXTURE_2D,0,0,0,Nr,this._atlasH,e.RED,e.UNSIGNED_BYTE,this._atlas)):(this._tex=an(e,{width:Nr,height:this._atlasH,internalFormat:e.R8,format:e.RED,data:this._atlas}),this._texH=this._atlasH),this._dirty=!1}flush(){let e=this._gl,n=this._prog,a=this.target,r=this.count;return this.lastCount=r,!e||!n||!a||(a.bind(),e.disable(e.BLEND),e.clearColor(0,0,0,0),e.clear(e.COLOR_BUFFER_BIT),r===0)?0:(this._dirty&&this._uploadAtlas(),e.enable(e.BLEND),e.blendFunc(e.ONE,e.ONE_MINUS_SRC_ALPHA),e.useProgram(n.program),e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,this._tex),e.bindVertexArray(this._vao),e.bindBuffer(e.ARRAY_BUFFER,this._vbo),e.bufferData(e.ARRAY_BUFFER,this._cap*Zr,e.STREAM_DRAW),e.bufferSubData(e.ARRAY_BUFFER,0,this._u,0,r*c0),e.drawArraysInstanced(e.TRIANGLE_STRIP,0,4,r),e.bindVertexArray(null),e.disable(e.BLEND),r)}dispose(){let e=this._gl;e&&(this.target&&this.target.dispose(),this._prog&&e.deleteProgram(this._prog.program),this._vao&&e.deleteVertexArray(this._vao),this._vbo&&e.deleteBuffer(this._vbo),this._tex&&e.deleteTexture(this._tex),this.target=null,this._prog=null,this._vao=null,this._vbo=null,this._tex=null,this._gl=null)}}});function hu(t,e,n){let a=De(t,Ye,j1,"present"),r=a.loc;t.useProgram(a.program),t.uniform1i(r.u_final,0),t.uniform1i(r.u_ui,1),t.uniform2f(r.u_bufSize,n.width,n.height),t.uniform2f(r.u_viewSize,e.width,e.height);let s=an(t,{width:1,height:1,data:new Uint8Array([0,0,0,0])}),o=new Float32Array(qe*2),i=new Float32Array(qe*2),l=new Float32Array(4),c=new Float32Array(2),f=new Float32Array([0,0,1]),u={scale:1,x:0,y:0,w:e.width,h:e.height,canvasW:0,canvasH:0,integer:!0};function h(d,m,w,y,M,z,x,p,b,g){t.disable(t.BLEND),t.useProgram(a.program),t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,d),t.activeTexture(t.TEXTURE1),t.bindTexture(t.TEXTURE_2D,m||s),l[0]=M,l[1]=z,l[2]=x,l[3]=p,t.uniform4fv(r.u_view,l),t.uniform2fv(r.u_frac,y),c[0]=b,c[1]=g,t.uniform2fv(r.u_shake,c),t.uniform3fv(r.u_zoom,f),t.uniform1i(r.u_clsCount,w.count),t.uniform1i(r.u_clsWorld,w.world),t.bindVertexArray(null),t.drawArrays(t.TRIANGLES,0,3)}return{layout:u,zoom:f,setZoom(d,m=e.width/2,w=e.height/2){let y=Math.min(8,Math.max(1,Math.round(+d||1))),M=e.width/y,z=e.height/y;f[2]=y,f[0]=y>1?Math.min(Math.floor(e.width-M),Math.max(0,Math.round(m-M/2))):0,f[1]=y>1?Math.min(Math.floor(e.height-z),Math.max(0,Math.round(w-z/2))):0},render(d,m,w,y,M,z,x,p,b){let g=z>0?z:Math.floor(Math.min(y/e.width,M/e.height));g<1&&(g=Math.min(y/e.width,M/e.height));let T=Number.isInteger(g),R=Math.round(e.width*g),_=Math.round(e.height*g),G=Math.floor((y-R)/2),I=Math.floor((M-_)/2);u.scale=g,u.x=G,u.y=I,u.w=R,u.h=_,u.canvasW=y,u.canvasH=M,u.integer=T;let B=g*f[2];for(let J=0;J<w.count*2;J++){let V=p?w.frac[J]:0;o[J]=T?Math.round(V*B)/B:V}t.bindFramebuffer(t.FRAMEBUFFER,null),t.viewport(0,0,y,M),t.disable(t.SCISSOR_TEST),t.clearBufferfv(t.COLOR,0,x),t.enable(t.SCISSOR_TEST),t.scissor(Math.max(0,G),Math.max(0,M-I-_),R,_);let H=b?b[0]:0,Z=b?b[1]:0;T&&(H=Math.round(H*g)/g,Z=Math.round(Z*g)/g),h(d,m,w,o,G,I,g,M,H,Z),t.disable(t.SCISSOR_TEST)},compose(d,m,w,y){y.bind(),h(d,m,w,i,0,0,1,0,0,0)},dispose(){t.deleteProgram(a.program),t.deleteTexture(s)}}}var j1,du=Je(()=>{Yn();Ca();Kr();j1=`${In}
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
`});var Xa,u0,wr,qa=Je(()=>{fn();ur();ur();Xa=176,u0=192,wr=class{constructor(e,n){this.w=e|0,this.h=n|0,this.albedo=new Uint8Array(this.w*this.h*4),this.aux=new Uint8Array(this.w*this.h*4),this.zb=dn(zn.SURFACE),this.occ=0,this.emis=0,this.nx=128,this.ny=128,this.ztest=!0,this.mat=null,this.matId=0,this.ao=0,this.rejected=0,this.view=null}brush(e){return e.z!==void 0&&(this.zb=e.z>=hr?255:dn(e.z)),e.occ!==void 0&&(this.occ=e.occ&255),e.emis!==void 0&&(this.emis=e.emis&255),e.nx!==void 0&&(this.nx=Math.round(e.nx*127+128)),e.ny!==void 0&&(this.ny=Math.round(e.ny*127+128)),e.ztest!==void 0&&(this.ztest=e.ztest),e.mat!==void 0&&(this.matId=Yr(e.mat)),e.ao!==void 0&&(this.ao=e.ao<0?0:e.ao>255?255:e.ao|0),(this.matId!==0||this.ao!==0)&&!this.mat&&(this.mat=new Uint8Array(this.w*this.h*2)),this}needMat(){return this.mat||(this.mat=new Uint8Array(this.w*this.h*2))}inside(e,n){return e>=0&&n>=0&&e<this.w&&n<this.h}has(e,n){return e>=0&&n>=0&&e<this.w&&n<this.h&&this.aux[(n*this.w+e)*4]!==0}zAt(e,n){return e>=0&&n>=0&&e<this.w&&n<this.h?this.aux[(n*this.w+e)*4]:0}colorAt(e,n){if(!this.inside(e,n))return 0;let a=(n*this.w+e)*4;return this.albedo[a]<<16|this.albedo[a+1]<<8|this.albedo[a+2]}isEdge(e,n,a,r){return this.has(e,n)&&!this.has(e+a,n+r)}matAt(e,n){return this.mat&&e>=0&&n>=0&&e<this.w&&n<this.h?this.mat[(n*this.w+e)*2]:0}aoAt(e,n){return this.mat&&e>=0&&n>=0&&e<this.w&&n<this.h?this.mat[(n*this.w+e)*2+1]:0}clearAbove(e,n,a=8){let r=0;for(;r<a&&!this.has(e,n-1-r);)r++;return r}put(e,n,a){if(e|=0,n|=0,e<0||n<0||e>=this.w||n>=this.h)return;let r=(n*this.w+e)*4,s=this.aux[r];if(this.ztest&&s!==0&&s<this.zb){this.rejected++;return}let o=this.albedo,i=this.aux;o[r]=a>>16&255,o[r+1]=a>>8&255,o[r+2]=a&255,o[r+3]=this.occ,i[r]=this.zb,i[r+1]=this.emis,i[r+2]=this.nx,i[r+3]=this.ny;let l=this.mat;l!==null&&(l[r>>1]=this.matId,l[(r>>1)+1]=this.ao)}tint(e,n,a){if(!this.has(e,n))return;let r=(n*this.w+e)*4;this.albedo[r]=a>>16&255,this.albedo[r+1]=a>>8&255,this.albedo[r+2]=a&255}setEmis(e,n,a){this.has(e,n)&&(this.aux[(n*this.w+e)*4+1]=a&255)}setNormal(e,n,a,r){if(!this.has(e,n))return;let s=(n*this.w+e)*4;this.aux[s+2]=Math.round(a*127+128),this.aux[s+3]=Math.round(r*127+128)}setMat(e,n,a){if(!this.has(e,n))return;let r=Yr(a);r===0&&!this.mat||(this.needMat()[(n*this.w+e)*2]=r)}setAo(e,n,a,r=!1){if(!this.has(e,n))return;let s=a<0?0:a>255?255:a|0;if(s===0&&!this.mat)return;let o=this.needMat(),i=(n*this.w+e)*2+1;o[i]=r&&o[i]>s?o[i]:s}erase(e,n){if(!this.inside(e,n))return;let a=(n*this.w+e)*4;this.albedo[a]=this.albedo[a+1]=this.albedo[a+2]=this.albedo[a+3]=0,this.aux[a]=this.aux[a+1]=0,this.aux[a+2]=this.aux[a+3]=128,this.mat&&(this.mat[a>>1]=0,this.mat[(a>>1)+1]=0)}clear(){return this.albedo.fill(0),this.aux.fill(0),this.mat&&this.mat.fill(0),this}rect(e,n,a,r,s){e|=0,n|=0,a|=0,r|=0;let o=Math.max(0,e),i=Math.max(0,n),l=Math.min(this.w,e+a),c=Math.min(this.h,n+r);for(let f=i;f<c;f++)for(let u=o;u<l;u++)this.put(u,f,s);return this}hline(e,n,a,r){if(n<e){let s=e;e=n,n=s}for(let s=e|0;s<=(n|0);s++)this.put(s,a,r);return this}vline(e,n,a,r){if(a<n){let s=n;n=a,a=s}for(let s=n|0;s<=(a|0);s++)this.put(e,s,r);return this}line(e,n,a,r,s,o=1){if(!(o>=0&&o<=1024))throw new RangeError(`PixelBuf.line(x0, y0, x1, y1, color, width): width ${o} is not a px width (r.batch.line takes width, color; PixelBuf.line takes color, width)`);if(!Number.isFinite(e+n+a+r))throw new RangeError(`PixelBuf.line: endpoint not a finite number (${e}, ${n}) \u2192 (${a}, ${r})`);if(o>1.5)return this.capsule(e,n,a,r,o/2,o/2,s);e=Math.round(e),n=Math.round(n),a=Math.round(a),r=Math.round(r);let i=Math.abs(a-e),l=-Math.abs(r-n),c=e<a?1:-1,f=n<r?1:-1,u=i+l;for(;this.put(e,n,s),!(e===a&&n===r);){let h=2*u;h>=l&&(u+=l,e+=c),h<=i&&(u+=i,n+=f)}return this}disc(e,n,a,r){return this.ellipse(e,n,a,a,r)}ellipse(e,n,a,r,s){if(a<=0||r<=0)return this;if(!(a<=4096&&r<=4096))throw new RangeError(`PixelBuf.ellipse: radius ${Math.max(a,r)} (a colour passed as a size?)`);let o=Math.max(0,Math.floor(e-a)),i=Math.min(this.w-1,Math.ceil(e+a)),l=Math.max(0,Math.floor(n-r)),c=Math.min(this.h-1,Math.ceil(n+r));for(let f=l;f<=c;f++)for(let u=o;u<=i;u++){let h=(u+.5-e)/a,d=(f+.5-n)/r;h*h+d*d<=1&&this.put(u,f,s)}return this}ellipseRot(e,n,a,r,s,o){if(a<=0||r<=0)return this;let i=Math.cos(s),l=Math.sin(s);if(!(a<=4096&&r<=4096))throw new RangeError(`PixelBuf.ellipseRot: radius ${Math.max(a,r)} (a colour passed as a size?)`);let c=Math.sqrt(a*a*i*i+r*r*l*l),f=Math.sqrt(a*a*l*l+r*r*i*i),u=Math.max(0,Math.floor(n-f)),h=Math.min(this.h-1,Math.ceil(n+f)),d=Math.max(0,Math.floor(e-c)),m=Math.min(this.w-1,Math.ceil(e+c));for(let w=u;w<=h;w++)for(let y=d;y<=m;y++){let M=y+.5-e,z=w+.5-n,x=(M*i+z*l)/a,p=(-M*l+z*i)/r;x*x+p*p<=1&&this.put(y,w,o)}return this}paintRotated(e,n,a,r,s,o){let i=Math.cos(a),l=Math.sin(a),c=Math.abs(r*i)+Math.abs(s*l),f=Math.abs(r*l)+Math.abs(s*i),u=Math.max(0,Math.floor(e-c)),h=Math.min(this.w-1,Math.ceil(e+c)),d=Math.max(0,Math.floor(n-f)),m=Math.min(this.h-1,Math.ceil(n+f));for(let w=d;w<=m;w++)for(let y=u;y<=h;y++){let M=y+.5-e,z=w+.5-n,x=M*i+z*l,p=-M*l+z*i;if(x<-r||x>r||p<-s||p>s)continue;let b=o(x,p,y,w);b>=0&&this.put(y,w,b)}return this}capsule(e,n,a,r,s,o,i){let l=Math.max(s,o);if(!(l<=4096))throw new RangeError(`PixelBuf.capsule: radius ${l} (a colour passed as a size?)`);let c=Math.max(0,Math.floor(Math.min(e,a)-l)),f=Math.min(this.w-1,Math.ceil(Math.max(e,a)+l)),u=Math.max(0,Math.floor(Math.min(n,r)-l)),h=Math.min(this.h-1,Math.ceil(Math.max(n,r)+l)),d=a-e,m=r-n,w=d*d+m*m||1e-6;for(let y=u;y<=h;y++)for(let M=c;M<=f;M++){let z=M+.5-e,x=y+.5-n,p=(z*d+x*m)/w;p=p<0?0:p>1?1:p;let b=z-d*p,g=x-m*p,T=s+(o-s)*p;b*b+g*g<=T*T&&this.put(M,y,i)}return this}poly(e,n){let a=e.length;if(a<3)return this;let r=1/0,s=-1/0;for(let c of e)c[1]<r&&(r=c[1]),c[1]>s&&(s=c[1]);let o=Math.max(0,Math.floor(r)),i=Math.min(this.h-1,Math.ceil(s)),l=[];for(let c=o;c<=i;c++){let f=c+.5;l.length=0;for(let u=0,h=a-1;u<a;h=u++){let d=e[u][1],m=e[h][1];(d<=f&&m>f||m<=f&&d>f)&&l.push(e[u][0]+(f-d)/(m-d)*(e[h][0]-e[u][0]))}l.sort((u,h)=>u-h);for(let u=0;u+1<l.length;u+=2){let h=Math.ceil(l[u]-.5),d=Math.floor(l[u+1]-.5);for(let m=h;m<=d;m++)this.put(m,c,n)}}return this}tri(e,n,a,r,s,o,i){return this.poly([[e,n],[a,r],[s,o]],i)}strip(e,n,a){let r=e.length;for(let s=0;s+1<r;s++){let o=s/(r-1),i=(s+1)/(r-1),l=typeof n=="function"?n(o):n,c=typeof n=="function"?n(i):n,f=typeof a=="function"?a(o,e[s][0],e[s][1]):a;l<=1.5&&c<=1.5?this.line(e[s][0],e[s][1],e[s+1][0],e[s+1][1],f,1):this.capsule(e[s][0],e[s][1],e[s+1][0],e[s+1][1],l/2,c/2,f)}return this}paintRect(e,n,a,r,s){let o=Math.max(0,e|0),i=Math.max(0,n|0),l=Math.min(this.w,e+a|0),c=Math.min(this.h,n+r|0);for(let f=i;f<c;f++)for(let u=o;u<l;u++){let h=s(u,f);h>=0&&this.put(u,f,h)}return this}recolorRect(e,n,a,r,s){let o=Math.max(0,e|0),i=Math.max(0,n|0),l=Math.min(this.w,e+a|0),c=Math.min(this.h,n+r|0),f=this.albedo,u=this.aux,h=this.w;for(let d=i;d<c;d++)for(let m=o;m<l;m++){let w=(d*h+m)*4;if(u[w]===0)continue;let y=s(m,d,f[w]<<16|f[w+1]<<8|f[w+2]);y>=0&&(f[w]=y>>16&255,f[w+1]=y>>8&255,f[w+2]=y&255)}return this}computeNormals(e,n,a,r,s=2,o=10){let i=Math.max(0,e|0),l=Math.max(0,n|0),c=Math.min(this.w,e+a|0),f=Math.min(this.h,n+r|0),u=this.aux,h=this.w,d=this.h;for(let m=l;m<f;m++)for(let w=i;w<c;w++){let y=(m*h+w)*4,M=u[y];if(M===0)continue;let z=0,x=0;for(let b=-s;b<=s;b++)for(let g=-s;g<=s;g++){if(g===0&&b===0)continue;let T=w+g,R=m+b,_=!0;if(T>=0&&R>=0&&T<h&&R<d){let G=u[(R*h+T)*4];_=G===0||G>M+o}if(_){let G=1/Math.hypot(g,b);z+=g*G*G,x+=b*G*G}}let p=Math.hypot(z,x);if(p>1e-4){let b=Math.min(1,p/s)/p;u[y+2]=Math.round(z*b*127+128),u[y+3]=Math.round(x*b*127+128)}}return this}blit(e,n,a,r={}){let s=!!r.flipX,o=r.zShift|0,i=e.mat,l=i?this.needMat():this.mat;for(let c=0;c<e.h;c++){let f=c+a;if(!(f<0||f>=this.h))for(let u=0;u<e.w;u++){let h=(s?e.w-1-u:u)+n;if(h<0||h>=this.w)continue;let d=(c*e.w+u)*4,m=e.aux[d];if(m===0)continue;let w=Math.max(1,Math.min(255,m+o)),y=(f*this.w+h)*4,M=this.aux[y];M!==0&&M<w||(this.albedo[y]=e.albedo[d],this.albedo[y+1]=e.albedo[d+1],this.albedo[y+2]=e.albedo[d+2],this.albedo[y+3]=e.albedo[d+3],this.aux[y]=w,this.aux[y+1]=e.aux[d+1],this.aux[y+2]=s?256-e.aux[d+2]:e.aux[d+2],this.aux[y+3]=e.aux[d+3],l&&(l[y>>1]=i?i[d>>1]:0,l[(y>>1)+1]=i?i[(d>>1)+1]:0))}}return this}toLayer(e,n,a=[1,1],r=0,s=0){let o={name:e,z:n,parallax:a,x:r,y:s,width:this.w,height:this.h,albedo:this.albedo,aux:this.aux};return this.mat&&(o.mat=this.mat),o}}});function xu(t,e,n,a,r,s,o,i,l,c){if(a=Math.max(0,a|0),r=Math.max(0,r|0),s=Math.min(e,s|0),o=Math.min(n,o|0),s<=a||o<=r)return 0;let f=Xa-24,u=Xa+24,h=0;for(let d=r;d<o;d++)for(let m=a,w=(d*e+a)*2+1;m<s;m++,w+=2)t[w]<128&&(t[w]=0);for(let d=0;d<2;d++){let m=d===0,w=m?r:a,y=m?o:s,M=Math.max(0,(m?a:r)-i-1),z=Math.min(m?e:n,(m?s:o)+i+1),x=m?a:r,p=m?s:o,b=m?2:2*e;for(let g=w;g<y;g++){let T=-1,R=0;for(let _=M,G=m?(g*e+M)*2:(M*e+g)*2;_<z;_++,G+=b){let I=t[G+1];if(I<128)continue;let B=t[G],H=I>=f&&I<=u&&B>=l&&B<=c;if(H&&T>=0&&_-T>1&&_-T-1<=i)for(let Z=Math.max(T+1,x),J=G-(_-Z)*b;Z<_&&Z<p;Z++,J+=b){let V=t[J];t[J+1]!==wi&&Math.abs(V-B)<=pu&&Math.abs(V-R)<=pu&&(t[J+1]=wi,h++)}H?(T=_,R=B):T=-1}}}return h}function wu(t){let e=Math.min(1,Math.max(0,t))*10,n=Math.min(9,Math.floor(e));return d0[n]+(d0[n+1]-d0[n])*(e-n)}function x0(t,e,n){let a=Ve(n.viewWidth||n.width-2,n.viewHeight||n.height-2),r=n.depth||xn,s=H1(r),o=Ls(r),i=yu(a),l=G1(a),c=Math.ceil((r.playMin-.004)*255),f=Math.floor((r.playMax+.02)*255),u=r.bgStart-.02,h=r.bgStart+.01,d=[r.Z.WALL+.015,r.bgStart],m=ke(t,{width:n.width,height:n.height,attachments:[{filter:t.NEAREST}]}),w=ke(t,{width:n.width,height:n.height,attachments:[{internalFormat:t.RG8,format:t.RG,type:t.UNSIGNED_BYTE,filter:t.NEAREST}]}),y=De(t,Ye,Y1(s,i),"sun.dilate"),M=De(t,Ye,V1(s,i),"sun.mapDilate"),z={},x="high",p={internalFormat:t.RG8,format:t.RG,type:t.UNSIGNED_BYTE,filter:t.NEAREST},b=Math.min(e&&e.maxTextureSize||4096,8192),g=null,T=null,R=0,_=0,G=0,I=0,B=!1,H=NaN,Z=NaN,J=16,V=new Int32Array(J*4),q=0,W=new Int32Array([0,0,-1,-1]),v=an(t,{width:1,height:1,data:new Uint8Array([0,0]),...p}),A={u_gAlbedo:{tex:null,unit:0},u_gAux:{tex:null,unit:1},u_mapOcc:{tex:v,unit:2},u_mapRect:W,u_toLight:new Float32Array(2)},E={u_map:{tex:null,unit:0},u_toLight:A.u_toLight},L={u_gAux:{tex:null,unit:0},u_occ:{tex:w.tex[0],unit:1},u_map:{tex:v,unit:2},u_mapOcc:{tex:v,unit:3},u_mapRect:W,u_camera:new Float32Array(2),u_toLight:A.u_toLight,u_shadow:new Float32Array(4),u_range:new Float32Array(4),u_strength:1,u_clampZ:r.Z.HERO,u_cookie:new Float32Array(4),u_drift:new Float32Array(4),u_cast:new Float32Array(4),u_soak:new Float32Array(2),u_castFar:new Float32Array(3),u_castTop:192,u_form:new Float32Array(2),u_formRun:mu,u_actor:1e4,u_cloud:new Float32Array(4),u_clsScroll:new Int32Array(qe*2),u_clsPar:new Float32Array(qe*2).fill(1),u_clsZ:new Float32Array(qe).fill(-10),u_clsWorld:0,u_clsSky:-1,u_clsCount:1},X=new Float32Array(qe).fill(-10),j=new Float32Array(qe*2).fill(1),P=new Int32Array(qe*2),Y=k=>{let F=k in h0?k:"high";return z[F]||(z[F]=De(t,Ye,K1(h0[F],F==="low"?1:2,r,i),"sun."+F))};return Y(x),{render(k){let F=k.env||{},O=F.sun||{},$=O.cookie||{},rt=O.cast||Z1;if(t.disable(t.BLEND),t.disable(t.DEPTH_TEST),t.disable(t.SCISSOR_TEST),t.disable(t.CULL_FACE),t.disable(t.STENCIL_TEST),t.colorMask(!0,!0,!0,!0),O.enabled===!1||!k.gAux)return m.bind(),t.clearColor(1,1,1,1),t.clear(t.COLOR_BUFFER_BIT),t.bindFramebuffer(t.FRAMEBUFFER,null),m.tex[0];let Mt=O.dir||tm,St=+Mt[0]||0,Nt=+Mt[1]||0,It=Math.hypot(St,Nt);It<1e-6?(St=0,Nt=1):(St/=It,Nt/=It),L.u_toLight[0]=-St,L.u_toLight[1]=-Nt;let At=k.camera;L.u_camera[0]=At?Math.floor(At.x):0,L.u_camera[1]=At?Math.floor(At.y):0;let tt=Qe(O.shadowLength,90*a),zt=O.farFade||d;L.u_shadow[0]=tt,L.u_shadow[1]=Qe(O.bias,.012),L.u_shadow[2]=Qe(O.slack,.75),L.u_shadow[3]=Math.max(0,Qe(O.softness,.5)),L.u_range[0]=Qe(O.maxDist,48*a),L.u_range[1]=Qe(O.casterMin,.24),L.u_range[2]=Math.min(Qe(zt[0],d[0]),u),L.u_range[3]=Math.min(Math.max(Qe(zt[1],d[1]),L.u_range[2]+.001),h),L.u_clampZ=Qe(O.casterClamp,r.Z.HERO),L.u_strength=tt>0?Math.min(1,Math.max(0,Qe(O.shadowStrength,1))):0;let at=rt.enabled!==!1&&!!k.gAlbedo,dt=rt.soak||Q1;L.u_cast[0]=at?Math.min(Mu*i,Math.max(0,Qe(rt.dist,160*a))):0,L.u_cast[1]=Math.min(1,Math.max(0,Qe(rt.floor,.2))),L.u_cast[2]=Math.max(0,Qe(rt.spread,.06)),L.u_cast[3]=Math.min(1,Math.max(0,Qe($.far,0))),L.u_soak[0]=Math.max(0,Qe(dt[0],2.5)),L.u_soak[1]=Math.max(L.u_soak[0],Qe(dt[1],6));let vt=rt.near||J1;L.u_castFar[0]=Math.min(1,Math.max(L.u_cast[1],Qe(rt.floorFar,.55))),L.u_castFar[1]=Math.max(0,Qe(vt[0],40*a)),L.u_castFar[2]=Math.max(L.u_castFar[1],Qe(vt[1],88*a)),L.u_castTop=Math.max(0,Math.min(L.u_cast[0],Qe(rt.topDist,L.u_cast[0]))),L.u_form[0]=Math.max(0,Math.min(L.u_cast[0],Qe(rt.casterDist,48*a))),L.u_form[1]=rt.self===!1?1:0,L.u_formRun=Math.max(0,Qe(rt.casterThrow,typeof rt.casterDist=="number"?0:mu)),L.u_actor=Math.max(0,Qe(rt.actorDist,1e4));let kt=Math.max(4,Qe($.scale,140*a)),$t=Math.min(.98,Math.max(.02,Qe($.coverage,.55))),xt=Qe($.fps,12),Gt=+k.time||0,K=xt>0?Math.floor(Gt*xt)/xt:Gt,lt=$.wind||em,ht=Math.hypot(lt[0],lt[1])||1,ct=nr(F,Qe($.speed,0))*K/kt;L.u_cookie[0]=1/kt,L.u_cookie[1]=Math.min(1,Math.max(0,Qe($.contrast,0))),L.u_cookie[2]=.5+(.5-$t)*.55,L.u_cookie[3]=.004+.03*Math.max(0,Qe($.softness,.5)),L.u_drift[0]=-(lt[0]/ht)*ct,L.u_drift[1]=-(lt[1]/ht)*ct,L.u_drift[2]=lt[1]/ht*ct*.6+11.3,L.u_drift[3]=-(lt[0]/ht)*ct*.45+4.7;let ot=$.kind==="cloud";if(L.u_cloud[0]=ot?1:0,ot){let jt=nr(F,Qe($.speed,0))*Gt;L.u_cookie[2]=wu($t),L.u_cloud[1]=Math.min(8,Math.max(.25,Qe($.aspect,1.5))),L.u_cloud[2]=Math.min(8,Math.max(.25,Qe($.farAspect,3))),L.u_cloud[3]=.03*Math.max(0,Qe($.softness,.5)),L.u_drift[0]=lt[0]/ht*jt,L.u_drift[1]=lt[1]/ht*jt;let nt=k.cls;nt?(L.u_clsScroll=nt.scroll,L.u_clsPar=nt.par,L.u_clsZ=nt.z,L.u_clsWorld=nt.world,L.u_clsSky=nt.sky,L.u_clsCount=nt.count):(P[0]=L.u_camera[0]-1,P[1]=L.u_camera[1]-1,L.u_clsScroll=P,L.u_clsPar=j,L.u_clsZ=X,L.u_clsWorld=0,L.u_clsSky=-1,L.u_clsCount=1)}let ft=!!g&&!!T;if(ft&&T&&(B||H!==L.u_toLight[0]||Z!==L.u_toLight[1]))B=!1,q=0,H=L.u_toLight[0],Z=L.u_toLight[1],E.u_map.tex=g,T.bind(),M.use(),M.set(E),je(t);else if(ft&&T&&q>0){E.u_map.tex=g,T.bind(),M.use(),M.set(E),t.enable(t.SCISSOR_TEST);for(let jt=0;jt<q;jt++){let nt=Math.max(0,V[jt*4]-i),Pt=Math.max(0,V[jt*4+1]-i),N=Math.min(R,V[jt*4]+V[jt*4+2]+i),U=Math.min(_,V[jt*4+1]+V[jt*4+3]+i);N<=nt||U<=Pt||(t.scissor(nt,Pt,N-nt,U-Pt),je(t))}t.disable(t.SCISSOR_TEST),q=0}W[0]=L.u_camera[0]-1-G,W[1]=L.u_camera[1]-1-I,W[2]=ft?R-1:-1,W[3]=ft?_-1:-1;let mt=ft&&T?T.tex[0]:v;L.u_cast[0]>.5&&(A.u_gAlbedo.tex=k.gAlbedo,A.u_gAux.tex=k.gAux,A.u_mapOcc.tex=mt,w.bind(),y.use(),y.set(A),je(t)),L.u_gAux.tex=k.gAux,L.u_map.tex=ft?g:v,L.u_mapOcc.tex=mt,m.bind();let wt=Y(k.quality||x);return wt.use(),wt.set(L),je(t),t.activeTexture(t.TEXTURE3),t.bindTexture(t.TEXTURE_2D,null),t.activeTexture(t.TEXTURE2),t.bindTexture(t.TEXTURE_2D,null),t.activeTexture(t.TEXTURE1),t.bindTexture(t.TEXTURE_2D,null),t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,null),t.bindFramebuffer(t.FRAMEBUFFER,null),m.tex[0]},setCasterMap(k,F=0,O=0,$=0,rt=0){return!k||!(F>0&&O>0)||F>b||O>b||k.length<F*O*2?(g&&t.deleteTexture(g),T&&T.dispose(),g=null,T=null,R=_=0,!1):(xu(k,F,O,0,0,F,O,l,c,f),t.pixelStorei(t.UNPACK_ALIGNMENT,1),!g||!T||F!==R||O!==_?(g&&t.deleteTexture(g),T&&T.dispose(),g=an(t,{width:F,height:O,data:k,...p}),T=ke(t,{width:F,height:O,attachments:[p]}),R=F,_=O):(t.bindTexture(t.TEXTURE_2D,g),t.texSubImage2D(t.TEXTURE_2D,0,0,0,F,O,t.RG,t.UNSIGNED_BYTE,k)),t.pixelStorei(t.UNPACK_ALIGNMENT,4),t.bindTexture(t.TEXTURE_2D,null),t.bindFramebuffer(t.FRAMEBUFFER,null),G=$|0,I=rt|0,B=!0,!0)},updateCasterMap(k,F,O,$,rt,Mt){if(!g||!T||F!==R||!k||k.length<R*_*2)return!1;if(Math.min(R,(O|0)+(rt|0))<=Math.max(0,O|0)||Math.min(_,($|0)+(Mt|0))<=Math.max(0,$|0))return!0;let St=Math.max(0,(O|0)-l),Nt=Math.max(0,($|0)-l),It=Math.min(R,(O|0)+(rt|0)+l),At=Math.min(_,($|0)+(Mt|0)+l);return xu(k,R,_,St,Nt,It,At,l,c,f),t.bindTexture(t.TEXTURE_2D,g),t.pixelStorei(t.UNPACK_ALIGNMENT,1),t.pixelStorei(t.UNPACK_ROW_LENGTH,R),t.pixelStorei(t.UNPACK_SKIP_PIXELS,St),t.pixelStorei(t.UNPACK_SKIP_ROWS,Nt),t.texSubImage2D(t.TEXTURE_2D,0,St,Nt,It-St,At-Nt,t.RG,t.UNSIGNED_BYTE,k),t.pixelStorei(t.UNPACK_ROW_LENGTH,0),t.pixelStorei(t.UNPACK_SKIP_PIXELS,0),t.pixelStorei(t.UNPACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_ALIGNMENT,4),t.bindTexture(t.TEXTURE_2D,null),q>=J?B=!0:(V[q*4]=St,V[q*4+1]=Nt,V[q*4+2]=It-St,V[q*4+3]=At-Nt,q++),!0},objZByte:o,get hasCasterMap(){return!!g},setQuality(k){x=k in h0?k:"high",Y(x)},get occluderTexture(){return w.tex[0]},dispose(){m.dispose(),w.dispose(),g&&t.deleteTexture(g),T&&T.dispose(),t.deleteTexture(v),t.deleteProgram(y.program),t.deleteProgram(M.program);for(let k in z)t.deleteProgram(z[k].program)}}}var h0,yu,Mu,Mi,mu,Ls,X1,fa,q1,p0,wi,pu,G1,$1,d0,m0,W1,H1,V1,Y1,K1,Z1,Q1,J1,tm,em,Qe,y0=Je(()=>{Yn();fn();Or();fe();qa();Ca();Kr();h0={high:16,med:12,low:8},yu=t=>Math.min(16,Math.max(4,Math.round(8*t))),Mu=24,Mi=16,mu=1,Ls=t=>Math.round(t.Z.SURFACE*255)+1,X1=Ls(xn),fa=t=>Number.isInteger(t)?t.toFixed(1):String(t),q1=(Xa-24)/255,p0=(Xa+24)/255,wi=64,pu=8,G1=t=>Math.min(48,Math.max(6,Math.round(24*t)));$1=(Xa+u0)/2/255,d0=[.95,.688,.627,.579,.537,.497,.458,.416,.369,.308,.06];m0=t=>`(${t} > ${fa((wi-24)/255)} && ${t} < ${fa((wi+24)/255)})`,W1=`
float parallaxOf(float z) { return PARALLAX_OF(z); }`,H1=t=>`z >= ${fa(t.playMin-.004)} && z <= ${fa(t.playMax+.02)}`,V1=(t,e)=>`#version 300 es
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
}`,Y1=(t,e)=>`#version 300 es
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
}`,K1=(t,e,n,a)=>`#version 300 es
precision highp float; precision highp int; precision highp sampler2D;
#define STEPS ${t}
#define NEAR ${t>=12?8:4}
uniform sampler2D u_gAux;     // r = z byte, g = emissive, ba = normal
uniform sampler2D u_occ;      // the FRAME's play-plane solids, dilated (r = within ${a} px toward the light, g = here)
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

${W1}
${dr}
uniform ivec2 u_clsScroll[MAX_CLS];   // per scroll class: layer px = buffer px + scroll
uniform vec2  u_clsPar[MAX_CLS];      // per scroll class: parallax
// a solid of the masks that keeps its own light (the OCC_CAST band of occluder opacity, or every solid)
bool isForm(float v) { return v > 0.5 && (u_form.y > 0.5 || (v > ${fa(q1)} && v < ${fa(p0)})); }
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

// Play-plane solids at buffer px q: x = any solid within ${a} px toward the light, y = solid here. The scene's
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

// The exact px from a march sample to the caster its dilated value saw (0 \u2026 ${a-1}; a solid, or a slot of a form
// caster): the march steps ${a} px at a time, so without it the distance to a caster would depend on where in a
// stride the receiver sits.
float aheadTo(ivec2 q, ivec2 hi) {
  for (int j = 0; j < ${a}; j++) { float v = occAt(q + ivec2(floor(u_toLight * float(j) + 0.5)), hi).y; if (v > 0.5 || ${m0("v")}) return float(j); }
  return float(${a-1});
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
  if (occAt(q + ivec2(floor(u_toLight * a + 0.5)), hi).y > ${fa($1)}) return true;   // a cover: the plain sweep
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
    float run = float(${Math.max(a,8)} + 1);                 // (soak is whole px at any frame size: at least 8 px looked at)
    for (int k = 1; k <= ${Math.max(a,8)}; k++) {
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
    float t = start + float(i * ${a});
    vec2 c = p0 + u_toLight * t;
    if (own) {
      if (isBody(occAt(ivec2(floor(c)), hi).y)) continue;  // its own body (a mark painted on it too): not its shadow
      own = false; base = t - 1.0;                         // left it here: the cast distance counts from this point
      // \u2026 at the exact px, not the sample: a form caster's reach is a hard length, and measured from a sample it
      // would end one stride sooner or later from column to column (a comb along the shadow's far end)
      for (int k = 1; k < ${a}; k++) {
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
    vec2 lat = fan ? perp * (spread * (t - base + float(${a/2}))) : vec2(0.0);
    // (a form caster shades no farther than u_form.x px and than its own body allows, a mover no farther than
    // u_actor px: all counted from the RECEIVER, t, not from where the ray left the receiver's own body, or one thin
    // caster above a tall form caster would shade the whole column of it; past that the ray goes on to the next caster)
    if (ta > 9.0e3) { ivec2 q = ivec2(floor(c + lat)); float o = casterAt(q, hi, t); if (o > 0.5 && (!isForm(o) || formHit(q, hi, t))) ta = t; }
${e>1?`    if (!fan) tb = ta;
    else {
      if (tb > 9.0e3) { ivec2 q = ivec2(floor(c - lat)); float o = casterAt(q, hi, t); if (o > 0.5 && (!isForm(o) || formHit(q, hi, t))) tb = t; }
      // a form caster thinner than the fan stands BETWEEN the two rays (a pole, a rail): a ray down the middle finds
      // it, within the reach of a form caster only. One ray of three: its shadow goes on as a half tone, in one piece
      if (min(ta, tb) > 9.0e3 && t <= u_form.x + float(${a})) { ivec2 q = ivec2(floor(c)); float o = casterAt(q, hi, t); if (isForm(o) && formHit(q, hi, t)) ta = t; }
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
}`;Z1=Object.freeze({}),Q1=[2.5,6],J1=[40,88],tm=[.35,.94],em=[1,.25],Qe=(t,e)=>typeof t=="number"&&Number.isFinite(t)?t:e});function gu(t){return`#version 300 es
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
`});function Is(t,e,n,a={}){let r=Math.max(16,n.width|0),s=Math.max(16,n.height|0),o=!!e.floatTargets,i={...Da(t,e),filter:t.LINEAR},l={internalFormat:t.RGBA8UI,format:t.RGBA_INTEGER,type:t.UNSIGNED_BYTE},c=gu(o),f=o?`#define DIR
`:"",u=a.cellPx===2?2:1,h=u===2?`#define COV
`:"",d=0,m=r,w=s,y=1,M={};function z(et,Ot,Wt="",Zt="scene"){let Jt=M[et];if(Jt)return Jt;Jt=De(t,Ye,c+Wt+Ot,"gi."+et),Jt.use();for(let he in rn)Jt.loc[he]!=null&&t.uniform1i(Jt.loc[he],rn[he]);return Jt.sizeInt=/uniform ivec2 u_size/.test(Ot),Jt.space=Zt,Jt.sizeEpoch=0,M[et]=Jt,Jt}function x(et){if(et.use(),et.sizeEpoch===y)return;et.sizeEpoch=y;let Ot=et.space==="buf"?r:m,Wt=et.space==="buf"?s:w;et.loc.u_size!=null&&(et.sizeInt?t.uniform2i(et.loc.u_size,Ot,Wt):t.uniform2f(et.loc.u_size,Ot,Wt)),et.loc.u_invSize!=null&&t.uniform2f(et.loc.u_invSize,1/Ot,1/Wt)}function p(et,Ot){t.activeTexture(t.TEXTURE0+et),t.bindTexture(t.TEXTURE_2D,Ot)}let b={internalFormat:t.RG16F,format:t.RG,type:t.HALF_FLOAT,filter:t.LINEAR},g=ke(t,{width:r,height:s,attachments:o?[i,b]:[i]}),T=an(t,{width:1,height:1,data:new Uint8Array([128,128,128,255])}),R=Math.ceil(r/2)+1,_=Math.ceil(s/2)+1,G=null,I=null,B=null,H=z("prep",_u,h),Z=z("seed",ku),J=z("jfa",zu),V=z("dist",Fu);function q(){return G||(G={prep:ke(t,{width:m,height:w,attachments:[i,i]}),vol2:null,jfa:[ke(t,{width:m,height:w,attachments:[l]}),ke(t,{width:m,height:w,attachments:[l]})],field:ke(t,{width:m,height:w,attachments:[{filter:t.LINEAR}]})},nt++,mt="",ne.live.includes("shared")||ne.live.push("shared"),G)}function W(){G&&(G.prep.dispose(),G.vol2&&G.vol2.dispose(),G.jfa[0].dispose(),G.jfa[1].dispose(),G.field.dispose(),G=null,mt="")}let v={},A={},E={};function L(et){return E[et]||(E[et]=A[et]||{...w0[et],...a.tiers&&a.tiers[et]})}function X(et){return v[et]||j(et)}function j(et){let Ot=L(et),Wt=oe=>Ot.sp&&Ot.sp[oe]>0?Ot.sp[oe]|0:Ot.s0*(1<<oe),Zt=Ot.altFrom!=null?Math.max(1,Ot.altFrom|0):99,Jt=String(Ot.fix),he=Jt==="bilinear"?0:/^bilinear:\d+$/.test(Jt)?+Jt.slice(9):99,ue=/^bilinear<\d+$/.test(Jt)?+Jt.slice(9):0,ye=oe=>oe>=he||oe<ue,Yt=oe=>Ot.L0*(Math.pow(4,oe+1)-1)/3,$e=oe=>Ot.overlap*Wt(oe+1),ce=[];for(let oe=0;oe<Ot.n;oe++){let Ut=Wt(oe),Te=1<<oe,ae=oe===Ot.n-1,sn=Ut===1?r:Math.ceil(r/Ut)+1,An=Ut===1?s:Math.ceil(s/Ut)+1,Pn=oe<=1&&o,$n=oe===0&&o&&Ot.n>1,yn=ye(oe)&&!ae,_n=oe>0&&ye(oe-1),un="casc"+(ae?"T":"")+(Pn?"D":"")+($n?"U":"")+(yn?"B":"");ce.push({c:oe,s:Ut,T:Te,nx:sn,ny:An,top:ae,tw:sn*Te,th:An*Te,shift:Ut===1?0:-.5,maxReloc:Ut===1?0:.75*Ut,t0:oe===0?0:Yt(oe-1),tB:Yt(oe),t1:ae?1e9:Yt(oe)+$e(oe),bfix:yn,winA:oe===0||_n?[-1e6,1]:[Yt(oe-1),1/$e(oe-1)],winB:ae||yn?[1e9,1]:[Yt(oe),1/$e(oe)],angStep:Math.PI*2/Math.pow(4,oe+1),rays:Math.pow(4,oe+1),minStep:Ot.minStep[Math.min(oe,Ot.minStep.length-1)],maxSteps:Ot.maxSteps[Math.min(oe,Ot.maxSteps.length-1)],prog:z(un+(oe===0?"0":""),Ru,(ae?`#define TOP
`:"")+(oe===0?`#define C0
`:"")+(Pn?`#define DIR
`:"")+($n?`#define UDIR
`:"")+(yn?`#define BFIX
`:"")),pad:oe===0?ra/Ut:0,target:ke(t,{width:sn*Te+(oe===0?ra/Ut:0),height:An*Te+(oe===0?ra/Ut:0),attachments:Pn?[i,oe===0?i:b]:[i]}),link:ae?null:ke(t,{width:sn,height:An,attachments:[{}]}),lx:0,ly:0,valid:!1,linkEpoch:0,per:Math.max(1,(Ot.per&&Ot.per[oe])|0||(oe>=Zt?2:1)),ph:Ot.ph&&Ot.ph[oe]!=null?Ot.ph[oe]|0:oe&1,perM:Ot.perMove?Math.max(1,Ot.perMove[oe]|0):0,phM:Ot.phMove&&Ot.phMove[oe]!=null?Ot.phMove[oe]|0:oe&1,U:null})}for(let oe=0;oe<Ot.n;oe++){let Ut=ce[oe],Te=oe+1<Ot.n?ce[oe+1]:null;Ut.U=new Float32Array([Ut.t0,Ut.t1,Ut.winA[0],Ut.winA[1],Ut.winB[0],Ut.winB[1],Ut.angStep,Ut.minStep,.5+.25*Ut.minStep,Ut.tB,Te?1/Te.tw:0,Te?1/Te.th:0,Ut.maxReloc,Ut.s])}for(let oe of ce[0].target.tex)t.bindTexture(t.TEXTURE_2D,oe),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR_MIPMAP_LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAX_LEVEL,Math.round(Math.log2(ra/ce[0].s))),t.generateMipmap(t.TEXTURE_2D);let mn=ce[0].s!==1,Be={name:et,def:Ot,casc:ce,altFrom:Zt,moveAt:Ot.perMove?Math.max(0,+Ot.moveAt||0):0,jfa:Ot.reach===31?om:Pu,reach:Ot.reach===31?31.75:63.75,visTest:Ot.visTest!=null?!!Ot.visTest:!0,pLink:z("link",Lu),pWide:Ot.wide?z("volwide",vu):null,pFinal:z("final"+(mn?"H":""),Iu,f+(mn?`#define HALF
`:"")),lastUsed:ht};return v[et]=Be,ne.live.includes(et)||ne.live.push(et),Be}function P(et){let Ot=v[et];if(Ot){for(let Wt of Ot.casc)Wt.target.dispose(),Wt.link&&Wt.link.dispose();delete v[et],mt===et&&(mt="")}}let Y=null,k=0;function F(){if(Y)return Y;let et=ke(t,{width:R,height:_,attachments:[{...Da(t,e),filter:t.NEAREST},{}]}),Ot=Is(t,e,{width:R,height:_},{cellPx:2,quality:"high",tiers:{high:L("med").sub||{}}});return z("halfDown",Tu,"","buf"),z("halfUp",Su,f,"buf"),Y={down:et,pass:Ot,ctx:{gl:t,caps:e,scene:null,gAlbedo:null,env:null,time:0,camera:{x:0,y:0},quality:"high",timer:null,lights:null,fieldStatic:!1,sceneStatic:!1,sceneEmpty:!1,giFull:!1,skyScale:1,guard:0,sceneWide:null,gAlbedoWide:null}},ne.live.includes("half")||ne.live.push("half"),Y}function O(){Y&&(Y.down.dispose(),Y.pass.dispose(),Y=null)}let $=et=>et==="med"&&L("med").half===!0;function rt(et,Ot,Wt,Zt,Jt,he){let ue=F();k=ht;let ye=ua(Zt,2),Yt=ua(Jt,2),$e=M.halfDown;ue.down.bind(),x($e),p(rn.u_scene,Ot),p(rn.u_albedo,et.gAlbedo||T),t.uniform2i($e.loc.u_par,ye,Yt),t.uniform1f($e.loc.u_sceneScale,Wt.sceneScale!=null?+Wt.sceneScale:1),t.uniform1f($e.loc.u_emitMin,Wt.emitMin!=null?+Wt.emitMin:.02),t.uniform1f($e.loc.u_opq,1/Math.max(.001,Wt.opaqueAt!=null?+Wt.opaqueAt:.5)),je(t);let ce=ue.ctx;ce.scene=ue.down.tex[0],ce.gAlbedo=ue.down.tex[1],ce.env=et.env,ce.time=et.time,ce.camera.x=Math.floor(Zt/2)+1,ce.camera.y=Math.floor(Jt/2)+1,ce.fieldStatic=et.fieldStatic===!0,ce.sceneStatic=et.sceneStatic===!0,ce.giFull=et.giFull===!0,ce.skyScale=typeof et.skyScale=="number"?et.skyScale:1;let mn=!he&&Mt(et);ce.skyOff=!!mn;let Be,oe;if(he){let ae=ue.pass.bakeSky(ce);Be=ae?ae.tex:null,oe=ae?ae.dir:null}else Be=ue.pass.render(ce),oe=ue.pass.directionTex;let Ut=M.halfUp;if(t.disable(t.BLEND),(he?B:g).bind(),x(Ut),p(rn.u_c0,Be),o&&p(rn.u_c0dir,oe),t.uniform2f(Ut.loc.u_par,ye,Yt),t.uniform2f(Ut.loc.u_c0Inv,1/R,1/_),Nt(Ut,mn,et,Wt,Zt,Jt),je(t),he)return;let Te=ue.pass.debug.stats;ne.traced=Te.traced,ne.fieldSkipped=Te.fieldSkipped,ne.jumped=Te.jumped,mt=""}function Mt(et){let Ot=et.skyMap;return o&&Ot&&Ot.tex&&Ot.w>0&&Ot.h>0?Ot:null}let St=new Float32Array(4);function Nt(et,Ot,Wt,Zt,Jt,he){if(et.loc.u_skyCol==null)return;let ue=Zt.sky,ye=typeof Wt.skyScale=="number"?Wt.skyScale:1;St[0]=Ot&&ue?(+ue[0]||0)*ye:0,St[1]=Ot&&ue?(+ue[1]||0)*ye:0,St[2]=Ot&&ue?(+ue[2]||0)*ye:0,St[3]=Ot?1:0,t.uniform4fv(et.loc.u_skyCol,St),p(rn.u_skyMap,Ot?Ot.tex:T),t.uniform2i(et.loc.u_skyOff,Ot?Jt-(Ot.x|0):0,Ot?he-(Ot.y|0):0)}function It(){if(I)return I;I={jfa:[ke(t,{width:R,height:_,attachments:[l]}),ke(t,{width:R,height:_,attachments:[l]})],field:ke(t,{width:R,height:_,attachments:[{filter:t.LINEAR}]}),light:ke(t,{width:R+ra/2,height:_+ra/2,attachments:o?[i,i]:[i]}),emit:ke(t,{width:R+ra/2,height:_+ra/2,attachments:[i]})};for(let et of[...I.light.tex,I.emit.tex[0]])t.bindTexture(t.TEXTURE_2D,et),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR_MIPMAP_LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAX_LEVEL,Math.round(Math.log2(ra/2))),t.generateMipmap(t.TEXTURE_2D);return z("lowSeed",Au,"","buf"),z("lowEmit",Eu,"","buf"),z("lowLight",Ou,f,"buf"),z("lowFinal",Nu,f,"buf"),ne.live.includes("low")||ne.live.push("low"),I}function At(){I&&(I.jfa[0].dispose(),I.jfa[1].dispose(),I.field.dispose(),I.light.dispose(),I.emit.dispose(),I=null)}let tt=a.quality==="med"||a.quality==="low"?a.quality:"high",zt=0,at=0,dt=0,vt=!1,kt=new Float64Array(3),$t=0,xt=1,Gt=2;kt[$t]=NaN,kt[xt]=NaN;let K=0,lt=!1,ht=0,ct=!1,ot=0,ft=0,mt="",wt=0,jt=0,nt=0,Pt=0,N="",U=0,ut=0,Dt=!1,Et=new Float32Array(2),_t=new Float32Array(4),Lt=new Float32Array(8),Rt=12,Bt=13,qt=new Float32Array(To*4),Qt=new Float32Array(To*3),te=new Float32Array(3),se=new Uint8Array(16),ne={fieldSkipped:!1,lights:0,jumped:!1,skipped:"none",traced:0,live:[],moving:!1,skyMap:!1},Vt={prep:!1,field:!1,link:!1,casc:!1,final:!1,mask:0};function we(et){let Ot=et.sky;kt[Gt]=(et.bounce!=null?+et.bounce:1)*1.37+(et.sceneScale!=null?+et.sceneScale:1)*2.11+(et.emitMin!=null?+et.emitMin:.02)*31.7+(et.opaqueAt!=null?+et.opaqueAt:.5)*5.3+(et.skyBelow!=null?+et.skyBelow:1)*7.9+(et.absorption!=null?+et.absorption:.008)*113.1+(et.solidDepth!=null?+et.solidDepth:4)*.61+(et.emitterOpacity!=null?+et.emitterOpacity:.1)*17.3+(et.bgOpacity!=null?+et.bgOpacity:0)*23.9+(et.lightGain!=null?+et.lightGain:.35)*3.3+(et.edgeFade!=null?+et.edgeFade*.0731:0)+(et.lowPool!=null?+et.lowPool*.0519:0)+(et.lowShadows===!1?.77:0)+(et.cadence!=null?+et.cadence:2)*.013+(et.cadenceFrom!=null?+et.cadenceFrom:0)*.0171+(Ot?(+Ot[0]||0)*41.3+(+Ot[1]||0)*57.1+(+Ot[2]||0)*71.9:0)}function be(){ne.live.length=0;for(let et in v)ne.live.push(et);Y&&ne.live.push("half"),I&&ne.live.push("low"),G&&ne.live.push("shared")}function ve(){for(let et in v)(et!==tt||$(tt))&&ht-v[et].lastUsed>Rs&&P(et);I&&tt!=="low"&&ht-U>Rs&&At(),Y&&!$(tt)&&ht-k>Rs&&O(),G&&(tt==="low"||$(tt))&&ht-ut>Rs&&W(),be()}function Ee(et){et!==d&&(d=et,m=r+2*et,w=s+2*et,y++,W(),Ge())}function Ge(){ct=!1,Pt=0,kt[xt]=NaN,mt="",at=0,dt=0,kt[$t]=NaN,K=0;for(let et in v)for(let Ot of v[et].casc)Ot.valid=!1;Y&&Y.pass.resetHistory()}function Ae(et,Ot,Wt,Zt){J.use(),t.uniform2i(J.loc.u_fsize,Ot,Wt);let Jt=0;for(let he=0;he<Zt.length;he++)et[1-Jt].bind(),p(rn.u_seeds,et[Jt].tex[0]),t.uniform1i(J.loc.u_step,Zt[he]),je(t),Jt=1-Jt;return et[Jt].tex[0]}function me(et,Ot,Wt,Zt){t.uniform2i(et.loc.u_N,Ot.nx,Ot.ny),t.uniform1fv(et.loc.u_s,Ot.U,Bt,1),Et[0]=Ot.shift-ua(Wt,Ot.s)+d,Et[1]=Ot.shift-ua(Zt,Ot.s)+d,t.uniform2fv(et.loc.u_poff,Et),t.uniform1fv(et.loc.u_maxReloc,Ot.U,Rt,1)}function Ce(et,Ot,Wt,Zt){t.uniform1fv(et.loc.u_sU,Ot.U,Bt,1),Et[0]=Ot.shift-ua(Wt,Ot.s)+d,Et[1]=Ot.shift-ua(Zt,Ot.s)+d,t.uniform2fv(et.loc.u_poffU,Et),t.uniform1fv(et.loc.u_maxRelocU,Ot.U,Rt,1)}function Re(et,Ot,Wt,Zt,Jt,he,ue,ye,Yt,$e){let ce=Zt.casc,mn=ce.length,Be=q();Zt.pWide&&!Be.vol2&&(Be.vol2=ke(t,{width:m,height:w,attachments:[i]}));let oe=ct&&!$e?Math.max(0,Wt.bounce!=null?+Wt.bounce:1):0,Ut=$e?null:Mt(et),Te=!$e&&(!!Ut||et.skyOff===!0);if(ne.skyMap=!!Ut,Zt.lastUsed=ht,ut=ht,Jt&&Jt.begin("gi.prep"),!Vt.prep){Be.prep.bind(),x(H),p(rn.u_scene,Ot);let Xe=d>0&&et.gAlbedoWide?et.gAlbedoWide:null;p(rn.u_albedo,Xe||et.gAlbedo||T),p(rn.u_prev,g.tex[0]),t.uniform2i(H.loc.u_prevShift,he-ot-d,ue-ft-d),t.uniform2i(H.loc.u_prevSize,r,s),t.uniform2i(H.loc.u_albOff,Xe?0:-d,Xe?0:-d);let Se=Zt.def.legacy?0:Math.min(d,Wt.edgeFade!=null?Math.max(0,+Wt.edgeFade):fm);Lt[0]=oe,Lt[1]=Wt.sceneScale!=null?+Wt.sceneScale:1,Lt[2]=Wt.emitMin!=null?+Wt.emitMin:.02,Lt[3]=1/Math.max(.001,Wt.opaqueAt!=null?+Wt.opaqueAt:.5),Lt[4]=Se>0?1/Se:0,t.uniform1fv(H.loc.u_bounce,Lt,0,1),t.uniform1fv(H.loc.u_sceneScale,Lt,1,1),t.uniform1fv(H.loc.u_emitMin,Lt,2,1),t.uniform1fv(H.loc.u_opq,Lt,3,1),t.uniform1fv(H.loc.u_edgeFade,Lt,4,1),je(t)}let ae=Be.prep.tex[1];p(rn.u_surf,Be.prep.tex[0]),p(rn.u_vol,ae),Zt.pWide&&(Vt.prep||(Be.vol2.bind(),x(Zt.pWide),je(t)),ae=Be.vol2.tex[0],p(rn.u_vol,ae)),Jt&&Jt.end();let sn=!$e&&(Yt||et.fieldStatic===!0)&&mt===Zt.name&&wt===he&&jt===ue;if(ne.fieldSkipped=sn,!sn&&!Vt.field){Jt&&Jt.begin("gi.field"),Be.jfa[0].bind(),Z.use(),je(t);let Xe=Ae(Be.jfa,m,w,Zt.jfa);Be.field.bind(),V.use(),p(rn.u_seeds,Xe),Lt[5]=Zt.reach,t.uniform1fv(V.loc.u_reach,Lt,5,1),je(t),Jt&&Jt.end(),mt=Zt.name,wt=he,jt=ue,nt++}p(rn.u_field,Be.field.tex[0]);let An=Wt.cadence!=null?Wt.cadence|0:2,Pn=Wt.cadenceFrom!=null?Math.max(1,Wt.cadenceFrom|0):-1,$n=Zt.def.legacy?zt:at+dt,yn=!$e&&(lt||K>0)&&Zt.moveAt>0;ne.moving=yn;let _n=0;for(let Xe=0;Xe<mn;Xe++){let Se=ce[Xe],Ie=Pn>=0?Xe>=Pn?2:1:yn&&Se.perM>0?Se.perM:Se.per,S=yn&&Se.perM>0?Se.phM:Se.ph;se[Xe]=$e||ye||An<2||!Se.valid||Ie<2||($n+S)%Ie===0?1:0,se[Xe]&&!(Vt.casc||Vt.mask&1<<Xe)&&(_n|=1<<Xe)}if($e||(ne.traced=_n),!Vt.link){Jt&&Jt.begin("gi.link");let Xe=Zt.pLink,Se=!1;for(let Ie=0;Ie<mn-1;Ie++){let S=ce[Ie],D=ce[Ie+1];!se[Ie]||S.linkEpoch===nt||(Se||(x(Xe),Se=!0),S.link.bind(),t.uniform1f(Xe.loc.u_visTest,Zt.visTest||!S.bfix?1:0),me(Xe,S,he,ue),t.uniform2i(Xe.loc.u_NUi,D.nx,D.ny),Ce(Xe,D,he,ue),je(t),S.linkEpoch=nt)}Jt&&Jt.end()}Jt&&Jt.begin("gi.casc");let un=Wt.sky,ta=typeof et.skyScale=="number"?et.skyScale:1;te[0]=un?(+un[0]||0)*ta:0,te[1]=un?(+un[1]||0)*ta:0,te[2]=un?(+un[2]||0)*ta:0,$e?(te[0]=1,te[1]=1,te[2]=1):Te&&(te[0]=0,te[1]=0,te[2]=0);let Cn=Wt.skyBelow!=null?+Wt.skyBelow:1,$r=(Wt.absorption!=null?Math.max(0,+Wt.absorption||0):.008)*u,Tr=Wt.emitterOpacity!=null?Math.min(1,Math.max(0,+Wt.emitterOpacity||0)):.1,lo=Wt.bgOpacity!=null?Math.min(1,Math.max(0,+Wt.bgOpacity||0)):0;_t[0]=Cn,_t[1]=$r,_t[2]=Tr,_t[3]=lo;for(let Xe=mn-1;Xe>=0;Xe--){if(!(_n&1<<Xe))continue;let Se=ce[Xe],Ie=Se.prog;if(Se.target.bind(),x(Ie),me(Ie,Se,he,ue),Xe===0){let S=ua(Math.floor(he/Se.s),Se.pad),D=ua(Math.floor(ue/Se.s),Se.pad);t.clearBufferfv(t.COLOR,0,Qr),o&&t.clearBufferfv(t.COLOR,1,Qr),t.viewport(S,D,Se.nx,Se.ny),t.uniform2i(Ie.loc.u_fcOff,S,D)}else t.uniform2i(Ie.loc.u_fcOff,0,0);if(t.uniform1i(Ie.loc.u_T,Se.T),t.uniform1fv(Ie.loc.u_t0,Se.U,0,1),t.uniform1fv(Ie.loc.u_t1,Se.U,1,1),t.uniform2fv(Ie.loc.u_winA,Se.U,2,2),t.uniform2fv(Ie.loc.u_winB,Se.U,4,2),t.uniform1fv(Ie.loc.u_angStep,Se.U,6,1),t.uniform1fv(Ie.loc.u_minStep,Se.U,7,1),t.uniform1fv(Ie.loc.u_hit,Se.U,8,1),t.uniform1i(Ie.loc.u_maxSteps,Se.maxSteps),t.uniform3fv(Ie.loc.u_sky,te),t.uniform1fv(Ie.loc.u_skyBelow,_t,0,1),t.uniform1fv(Ie.loc.u_sigma,_t,1,1),t.uniform2fv(Ie.loc.u_absorb,_t,2,2),!Se.top){let S=ce[Xe+1];p(rn.u_upper,S.target.tex[0]),Xe===0&&o&&p(rn.u_upperDir,S.target.tex[1]),p(rn.u_link,Se.link.tex[0]),t.uniform2f(Ie.loc.u_NU,S.nx,S.ny),t.uniform1i(Ie.loc.u_TU,S.T),t.uniform2fv(Ie.loc.u_invTexU,Se.U,10,2),Ce(Ie,S,he,ue),t.uniform1fv(Ie.loc.u_tB,Se.U,9,1),t.uniform2f(Ie.loc.u_upShift,S.valid?Math.floor(he/S.s)-S.lx:0,S.valid?Math.floor(ue/S.s)-S.ly:0)}je(t),Se.lx=Math.floor(he/Se.s),Se.ly=Math.floor(ue/Se.s),Se.valid=!0}Jt&&Jt.end(),Jt&&Jt.begin("gi.final");let Wn=ce[0],ia=Zt.pFinal;if(($e?B:g).bind(),x(ia),p(rn.u_c0,Wn.target.tex[0]),Vt.final||t.generateMipmap(t.TEXTURE_2D),o&&(p(rn.u_c0dir,Wn.target.tex[1]),Vt.final||t.generateMipmap(t.TEXTURE_2D)),me(ia,Wn,he,ue),t.uniform2i(ia.loc.u_c0Off,ua(Math.floor(he/Wn.s),Wn.pad),ua(Math.floor(ue/Wn.s),Wn.pad)),Et[0]=1/(Wn.nx+Wn.pad),Et[1]=1/(Wn.ny+Wn.pad),t.uniform2fv(ia.loc.u_c0Inv,Et),t.uniform2f(ia.loc.u_guard,d,d),Lt[6]=Math.max(.05,(Wt.solidDepth!=null?+Wt.solidDepth:4)/u),t.uniform1fv(ia.loc.u_solidDepth,Lt,6,1),Nt(ia,Ut,et,Wt,he,ue),Vt.final||je(t),Jt&&Jt.end(),$e){for(let Xe=0;Xe<mn;Xe++)ce[Xe].valid=!1;mt=""}}function Ht(et,Ot,Wt,Zt,Jt,he){let ue=It();U=ht;let ye=ua(Jt,2),Yt=ua(he,2);Zt&&Zt.begin("gi.field");let $e=M.lowSeed;ue.jfa[0].bind(),x($e),p(rn.u_scene,Ot),t.uniform2i($e.loc.u_par,ye,Yt),t.uniform2i($e.loc.u_guard,d,d),je(t);let ce=Ae(ue.jfa,R,_,im);ue.field.bind(),V.use(),p(rn.u_seeds,ce),t.uniform1f(V.loc.u_reach,15),je(t),Zt&&Zt.end(),Zt&&Zt.begin("gi.final");let mn=et.lights,Be=mn?Math.min(typeof et.lightCount=="number"?et.lightCount:mn.length,mn.length):0,oe=Wt.lightGain!=null?+Wt.lightGain:.35,Ut=0;for(let _n=0;_n<Be&&Ut<To;_n++){let un=mn[_n];if(!un||!(un.intensity>0)||!(un.radius>0))continue;let ta=un.gi??1;if(!(ta>0))continue;let Cn=un.color;qt[Ut*4]=un.x,qt[Ut*4+1]=un.y,qt[Ut*4+2]=un.radius,qt[Ut*4+3]=un.intensity*oe*ta,Qt[Ut*3]=Cn?Cn[0]:1,Qt[Ut*3+1]=Cn?Cn[1]:1,Qt[Ut*3+2]=Cn?Cn[2]:1,Ut++}ne.lights=Ut;let Te=M.lowLight,ae=ua(Math.floor(Jt/2),ra/2),sn=ua(Math.floor(he/2),ra/2),An=Wt.lowPool!=null?Math.max(0,+Wt.lowPool||0):Cu;if(An>0){let _n=M.lowEmit;ue.emit.bind(),t.clearBufferfv(t.COLOR,0,Qr),t.viewport(ae,sn,R,_),x(_n),p(rn.u_scene,Ot),t.uniform2i(_n.loc.u_par,ye,Yt),t.uniform2i(_n.loc.u_guard,d,d),t.uniform2f(_n.loc.u_fcOff,ae,sn),t.uniform1f(_n.loc.u_sceneScale,Wt.sceneScale!=null?+Wt.sceneScale:1),t.uniform1f(_n.loc.u_emitMin,Wt.emitMin!=null?+Wt.emitMin:.02),je(t),p(rn.u_emit,ue.emit.tex[0]),t.generateMipmap(t.TEXTURE_2D)}else p(rn.u_emit,ue.emit.tex[0]);ue.light.bind(),t.clearBufferfv(t.COLOR,0,Qr),o&&t.clearBufferfv(t.COLOR,1,Qr),t.viewport(ae,sn,R,_),x(Te),t.uniform2f(Te.loc.u_fcOff,ae,sn),p(rn.u_fieldL,ue.field.tex[0]),t.uniform2f(Te.loc.u_par,ye,Yt),t.uniform2f(Te.loc.u_invLow,1/R,1/_),t.uniform1i(Te.loc.u_n,Ut),t.uniform4fv(Te.loc.u_lpos,qt),t.uniform3fv(Te.loc.u_lcol,Qt);let Pn=Wt.sky,$n=typeof et.skyScale=="number"?et.skyScale:1;te[0]=Pn?(+Pn[0]||0)*$n:0,te[1]=Pn?(+Pn[1]||0)*$n:0,te[2]=Pn?(+Pn[2]||0)*$n:0,t.uniform3fv(Te.loc.u_sky,te),t.uniform1f(Te.loc.u_sigma,Wt.absorption!=null?Math.max(0,+Wt.absorption||0):.008),t.uniform1f(Te.loc.u_shadows,Wt.lowShadows===!1?0:1),t.uniform2f(Te.loc.u_emitInv,1/(R+ra/2),1/(_+ra/2)),t.uniform1f(Te.loc.u_pool,An),je(t);let yn=M.lowFinal;g.bind(),x(yn),p(rn.u_scene,Ot),p(rn.u_c0,ue.light.tex[0]),t.generateMipmap(t.TEXTURE_2D),o&&(p(rn.u_c0dir,ue.light.tex[1]),t.generateMipmap(t.TEXTURE_2D)),t.uniform2f(yn.loc.u_par,ye,Yt),t.uniform2f(yn.loc.u_c0Off,ae,sn),t.uniform2f(yn.loc.u_c0Inv,1/(R+ra/2),1/(_+ra/2)),t.uniform2i(yn.loc.u_guard,d,d),t.uniform1f(yn.loc.u_solidDepth,Math.max(.05,Wt.solidDepth!=null?+Wt.solidDepth:4)),je(t),Zt&&Zt.end(),mt="",ne.traced=0,ne.fieldSkipped=!1}let Le={directionTex:o?g.tex[1]:null,encoding:o?{type:"linear",range:1}:{type:"sqrt",range:16},profile:!1,render(et){if(!et||!et.scene)return g.tex[0];let Ot=et.quality;Ot!==tt&&(Ot==="high"||Ot==="med"||Ot==="low")&&(tt=Ot);let Wt=et.env&&et.env.gi||Uu,Zt=et.camera,Jt=(Zt?Math.floor(+Zt.x||0):0)-1,he=(Zt?Math.floor(+Zt.y||0):0)-1,ue=Le.profile&&et.timer?et.timer:null,ye=et.sceneWide&&et.guard>0&&Le.wantsGuard(tt)?et.guard|0:0;ye!==d&&Ee(ye),ht++,tt==="low"?U=ht:$(tt)?k=ht:(ut=ht,v[tt]&&(v[tt].lastUsed=ht)),(ht&63)===0&&ve();let Yt=ye>0?et.sceneWide:et.scene,$e=typeof et.skyScale=="number"?et.skyScale:1,ce=tt==="low"?null:Mt(et);we(Wt);let mn=kt[Gt]+$e*.917+(ce?.0613+(ce.rev|0)%4096*37e-5:0)+(et.skyOff===!0?.0291:0),Be=Wt.sky;if(et.sceneEmpty===!0&&!($e>0&&Be&&(Be[0]>0||Be[1]>0||Be[2]>0))){Dt||(g.bind(),t.colorMask(!0,!0,!0,!0),t.clearBufferfv(t.COLOR,0,Qr),o&&t.clearBufferfv(t.COLOR,1,Qr),Dt=!0);for(let sn in v)for(let An of v[sn].casc)An.valid=!1;return ct=!0,ot=Jt,ft=he,Pt=0,mt="",ne.skipped="empty",ne.traced=0,ne.fieldSkipped=!0,g.tex[0]}Dt=!1;let oe=typeof et.time=="number"?et.time:NaN,Ut=oe-kt[$t];if(vt=ct&&(Ut<0||Ut>lm),kt[$t]=oe,vt){ct=!1,at=0,dt=0;for(let sn in v)for(let An of v[sn].casc)An.valid=!1}let Te=et.sceneStatic===!0&&ct&&Jt===ot&&he===ft&&mn===kt[xt]&&tt===N;if(Te&&et.giFull!==!0){if(Pt>=sm)return ne.skipped="static",g.tex[0];Pt++}else Pt=0;kt[xt]=mn,N=tt,ne.skipped="none",vt||(Ut===0?dt++:(at++,dt=0));let ae=tt==="low"||$(tt)?0:X(tt).moveAt;if(ae>0&&ct&&!vt&&Math.max(Math.abs(Jt-ot),Math.abs(he-ft))>=ae?K=um:K>0&&K--,t.disable(t.BLEND),t.disable(t.DEPTH_TEST),t.disable(t.STENCIL_TEST),t.disable(t.SCISSOR_TEST),t.disable(t.CULL_FACE),t.disable(t.DITHER),t.colorMask(!0,!0,!0,!0),zt++,tt==="low")Ht(et,Yt,Wt,ue,Jt,he);else if($(tt))rt(et,Yt,Wt,Jt,he,!1);else{let sn=X(tt);if(Re(et,Yt,Wt,sn,ue,Jt,he,Te||et.giFull===!0||vt,!1,!1),vt&&!sn.def.legacy)for(let An=1;An<cm;An++)ct=!0,ot=Jt,ft=he,Re(et,Yt,Wt,sn,ue,Jt,he,!0,!0,!1)}return ne.jumped=vt,ct=!0,ot=Jt,ft=he,t.activeTexture(t.TEXTURE0),g.tex[0]},bakeSky(et){if(!et)return B&&(B.dispose(),B=null),Y&&Y.pass.bakeSky(null),null;let Ot=et.quality==="med"||et.quality==="low"||et.quality==="high"?et.quality:tt;if(!o||!et.scene||Ot==="low")return null;let Wt=et.env&&et.env.gi||Uu,Zt=et.camera,Jt=(Zt?Math.floor(+Zt.x||0):0)-1,he=(Zt?Math.floor(+Zt.y||0):0)-1,ue=et.sceneWide&&et.guard>0&&Le.wantsGuard(Ot)?et.guard|0:0;return ue!==d&&Ee(ue),B||(B=ke(t,{width:r,height:s,attachments:[i,b]})),t.disable(t.BLEND),t.disable(t.DEPTH_TEST),t.disable(t.STENCIL_TEST),t.disable(t.SCISSOR_TEST),t.disable(t.CULL_FACE),t.disable(t.DITHER),t.colorMask(!0,!0,!0,!0),$(Ot)?rt(et,ue>0?et.sceneWide:et.scene,Wt,Jt,he,!0):Re(et,ue>0?et.sceneWide:et.scene,Wt,X(Ot),null,Jt,he,!0,!1,!0),t.activeTexture(t.TEXTURE0),{tex:B.tex[0],dir:B.tex[1]}},lowPool(){return Cu>0},wantsGuard(et){return(et==="high"||et==="med")&&L(et).guard!==!1},setQuality(et){et!=="high"&&et!=="med"&&et!=="low"||(tt=et,et==="low"?(It(),U=ht):$(et)?(F(),k=ht):(X(et).lastUsed=ht,q(),ut=ht),be())},resetHistory:Ge,dispose(){for(let et in M)t.deleteProgram(M[et].program);for(let et in v)P(et);At(),O(),W(),g.dispose(),B&&(B.dispose(),B=null),t.deleteTexture(T)},debug:{width:r,height:s,isFloat:o,stats:ne,skip:Vt,get quality(){return tt},get guard(){return d},get frame(){return zt},get tier(){return tt==="low"?null:$(tt)?F().pass.debug.tier:X(tt)},get half(){return Y?Y.pass:null},get low(){return I},out:g,get targets(){let et=q();return{prep:et.prep,vol2:et.vol2,jfa:et.jfa,field:et.field,out:g}},freeIdle:ve,expire(){for(let et in v)v[et].lastUsed=-1e9;U=-1e9,ut=-1e9,k=-1e9,ve()},jfaSteps:Pu,useLegacy(et){lt!==!!et&&(lt=!!et,Ge())},get legacy(){return lt},get moveHold(){return K},defineTier(et,Ot){Ot?A[et]={...w0[et],...Ot}:delete A[et],delete E[et],P(et),et==="med"&&O(),Ge()},taps(){if($(tt))return Y?Y.pass.debug.taps():[];let et=tt==="low"?null:v[tt];if(!et||!o)return[];let Ot=t.createFramebuffer(),Wt=[];t.bindFramebuffer(t.FRAMEBUFFER,Ot);for(let Zt of et.casc){let Jt=Zt.target.width,he=Zt.target.height,ue=new Float32Array(Jt*he*4);t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,Zt.target.tex[Zt.c===0?1:0],0),t.readBuffer(t.COLOR_ATTACHMENT0),t.readPixels(0,0,Jt,he,t.RGBA,t.FLOAT,ue);let ye=0;for(let Yt=Zt.c===0?2:3;Yt<ue.length;Yt+=4)ye+=ue[Yt];Wt.push(Math.round(ye))}return t.bindFramebuffer(t.FRAMEBUFFER,null),t.deleteFramebuffer(Ot),Wt}}};return Le}var rn,w0,ra,Pu,om,im,sm,lm,cm,Cu,fm,um,Rs,Uu,Qr,ua,g0=Je(()=>{Yn();Du();rn={u_scene:0,u_albedo:1,u_prev:2,u_surf:3,u_vol:4,u_seeds:5,u_field:6,u_upper:7,u_link:8,u_c0:9,u_c0dir:10,u_fieldL:11,u_upperDir:12,u_emit:13,u_skyMap:14},w0={high:{s0:1,L0:1,n:5,wide:!1,fix:"bilinear",overlap:1.5,per:[1,1,2,4,4],ph:[0,0,1,0,2],perMove:[1,1,1,2,2],phMove:[0,0,0,0,1],moveAt:3,maxSteps:[5,10,16,20,28],minStep:[1,1,1.25,1.5,1.75]},med:{half:!0,guard:!1,sub:{s0:1,L0:1,n:5,wide:!1,fix:"bilinear",overlap:1.5,per:[1,1,2,4,4],ph:[0,0,1,0,2],perMove:[1,1,1,2,2],phMove:[0,0,0,0,1],moveAt:2,maxSteps:[5,10,16,20,28],minStep:[1,1,1.25,1.5,1.75]}}},ra=32,Pu=[1,32,16,8,4,2,1],om=[1,16,8,4,2,1],im=[1,8,4,2,1],sm=12,lm=.25,cm=3,Cu=1,fm=0,um=6,Rs=300,Uu=Object.freeze({}),Qr=new Float32Array(4),ua=(t,e)=>(t%e+e)%e});function ju(t,e,n,a={}){let r=a.pad??1,s=n.width-2*r,o=n.height-2*r,i=!!e.floatTargets,l=Math.min(e.maxTextureSize,8192),c=null,f=null,u=null,h=null,d=new Int32Array(4),m=new Float32Array(2),w=new Float32Array(4),y={tex:null,x:0,y:0,w:0,h:0,rev:0},M=!1;function z(){c||(c=De(t,Ye,hm,"sky.add"),c.use(),t.uniform1i(c.loc.u_tex,0),t.uniform1i(c.loc.u_dir,1),f=De(t,Ye,dm,"sky.resolve"),f.use(),t.uniform1i(f.loc.u_acc,0))}return{ok:i,get map(){return y.tex?y:null},get building(){return M},get bytes(){return(u?u.width*u.height*4:0)+(h?h.width*h.height*8:0)},begin(x,p,b,g,T,R){if(!i||!(b>0&&g>0)||b>l||g>l)return!1;z();let _=!!u&&u.width===b&&u.height===g&&y.x===x&&y.y===p;if(!(!!T&&_&&!!y.tex))u&&(u.width!==b||u.height!==g)&&(u.dispose(),u=null),u||(u=ke(t,{width:b,height:g,attachments:[{}]})),R&&_||(y.tex=null),y.x=x,y.y=p,y.w=b,y.h=g,d[0]=0,d[1]=0,d[2]=b,d[3]=g;else{let I=T,B=Math.max(0,Math.floor(I[0])),H=Math.max(0,Math.floor(I[1]));d[0]=B,d[1]=H,d[2]=Math.max(0,Math.min(b,Math.ceil(I[0]+I[2]))-B),d[3]=Math.max(0,Math.min(g,Math.ceil(I[1]+I[3]))-H)}return h&&(h.width!==b||h.height!==g)&&(h.dispose(),h=null),h||(h=ke(t,{width:b,height:g,attachments:[{internalFormat:t.RGBA16F,format:t.RGBA,type:t.HALF_FLOAT}]})),h.bind(),t.disable(t.BLEND),t.enable(t.SCISSOR_TEST),t.scissor(d[0],d[1],d[2],d[3]),t.clearBufferfv(t.COLOR,0,w),t.disable(t.SCISSOR_TEST),M=!0,!0},add(x,p,b,g,T,R){if(!M||!h||!c)return;let _=b-y.x,G=g-y.y,I=Math.max(d[0],_),B=Math.max(d[1],G),H=Math.min(d[0]+d[2],_+s),Z=Math.min(d[1]+d[3],G+o);H<=I||Z<=B||(h.bind(),t.enable(t.SCISSOR_TEST),t.scissor(I,B,H-I,Z-B),t.enable(t.BLEND),t.blendFunc(t.ONE,t.ONE),c.use(),t.activeTexture(t.TEXTURE1),t.bindTexture(t.TEXTURE_2D,p),t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,x),t.uniform2i(c.loc.u_org,_,G),m[0]=s,m[1]=o,t.uniform2fv(c.loc.u_view,m),m[0]=1/Math.max(1,T),m[1]=1/Math.max(1,R),t.uniform2fv(c.loc.u_ramp,m),t.uniform1i(c.loc.u_pad,r),je(t),t.disable(t.BLEND),t.disable(t.SCISSOR_TEST))},finish(){if(!M||!h||!u||!f){M=!1;return}u.bind(),t.disable(t.BLEND),t.enable(t.SCISSOR_TEST),t.scissor(d[0],d[1],d[2],d[3]),f.use(),t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,h.tex[0]),je(t),t.disable(t.SCISSOR_TEST),h.dispose(),h=null,M=!1,y.tex=u.tex[0],y.rev=y.rev+1|0},cancel(){h&&(h.dispose(),h=null),M=!1},release(){h&&(h.dispose(),h=null),u&&(u.dispose(),u=null),y.tex=null,y.w=0,y.h=0,M=!1},dispose(){h&&h.dispose(),u&&u.dispose(),h=null,u=null,y.tex=null,M=!1,c&&t.deleteProgram(c.program),f&&t.deleteProgram(f.program),c=null,f=null}}}var Bu,hm,dm,Xu=Je(()=>{Yn();Bu=`#version 300 es
precision highp float;
precision highp int;
precision highp sampler2D;
`,hm=`${Bu}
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
`,dm=`${Bu}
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
`});function b0(t,e,n){let a=n.width,r=n.height,s=Ve(n.viewWidth||n.width-2,n.viewHeight||n.height-2),o=Math.ceil(a/2),i=Math.ceil(r/2),l=o+1,c=i+1,f=Da(t,e),u={filter:t.LINEAR},h=ke(t,{width:l,height:c,attachments:[u]}),d=ke(t,{width:l,height:c,attachments:[{...f,...u}]}),m=ke(t,{width:l,height:c,attachments:[{...f,...u}]});for(let J of[d,m])t.bindTexture(t.TEXTURE_2D,J.tex[0]),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR_MIPMAP_LINEAR),t.generateMipmap(t.TEXTURE_2D);t.bindTexture(t.TEXTURE_2D,null);let w=ke(t,{width:o,height:i,attachments:[{...f,...u}]}),y=De(t,Ye,xm,"shafts.mask"),M={},z=J=>M[J]||(M[J]=[0,1,2].map(V=>De(t,Ye,ym(J,V),`shafts.march${V}.${J}`))),x="high",p=J=>Math.max(3,Math.min(12,Math.round(Math.cbrt(J))));z(p(So.high));let b={u_gAux:{tex:null,unit:0},u_gAlbedo:{tex:null,unit:1},u_anchor:new Int32Array(2),u_z:new Float32Array(4),u_glow:new Float32Array(4),u_k:new Float32Array(4),u_midOcc:.15,u_glowB:new Float32Array(4),u_glowC:new Float32Array(2),u_glowD:new Float32Array(4),u_glowE:new Float32Array(2),u_glowPow:1},g={u_src:{tex:null,unit:0},u_srcTexel:new Float32Array([1/l,1/c]),u_anchor:new Float32Array(2),u_fragOff:new Float32Array(2),u_light:new Float32Array(3),u_march:new Float32Array(4),u_soft:0,u_color:new Float32Array(3),u_streak:new Float32Array(4),u_phase:new Float32Array(4),u_ref:new Float32Array(4),u_camera:new Float32Array(2),u_breathe:new Float32Array(2)},T=new Float32Array(13),R=null,_=null,G=null,I=null,B=null,H=null,Z=[];return{render(J){let V=J.env||{},q=V.shafts||{},W=q.streak||{};t.disable(t.BLEND),t.disable(t.DEPTH_TEST),t.disable(t.SCISSOR_TEST),t.disable(t.CULL_FACE),t.disable(t.STENCIL_TEST),t.colorMask(!0,!0,!0,!0);let v=Fe(q.intensity,.75);if(q.enabled===!1||q.enabled===void 0&&!V.shafts||v<=0||!J.gAux)return T[0]=0,J.shaftBeam=T,w.bind(),t.clearColor(0,0,0,0),t.clear(t.COLOR_BUFFER_BIT),t.bindFramebuffer(t.FRAMEBUFFER,null),w.tex[0];let A=J.camera,E=A?Math.floor(A.x):0,L=A?Math.floor(A.y):0,X=q.anchor==="screen",j=X?0:E+1&1,P=X?0:L+1&1,Y=+J.time||0,k=Fe(q.fps,12),F=k>0?Math.floor(Y*k)/k:Y,O=Fe(q.zNear,.5),$=Math.max(Fe(q.zFar,.95),O+.01),rt=Math.min(1,Math.max(0,Fe(q.occlusion,.4))),Mt=rt*rt*Os,St=Math.min(Os,1/Math.max(1,Fe(q.sourceDepth,20*s))),Nt=q.source||V.sky&&V.sky.glow||null,It=V.well&&typeof V.well.x=="number"?V.well:null,At=It?Fe(It.parallax,.25):0,tt=J.cameraF?+J.cameraF.x||0:E,zt=It?Math.floor(tt*At):0,at=J.cameraF?+J.cameraF.y||0:L,dt=It&&typeof It.y=="number"?It.y-Math.floor(at*At)+1:0;b.u_gAux.tex=J.gAux,b.u_gAlbedo.tex=J.gAlbedo||J.gAux,b.u_anchor[0]=j,b.u_anchor[1]=P,b.u_z[0]=O,b.u_z[1]=$,b.u_z[2]=Fe(q.zFrame,.2),b.u_z[3]=Math.max(0,Fe(q.farGain,.9));let vt=Nt?Fe(Nt.radius,.6):.6;b.u_glow[0]=It?It.x-zt+1:(Nt?Fe(Nt.x,.5):.5)*a,b.u_glow[1]=dt+(Nt?Fe(Nt.y,0):0)*r,b.u_glow[2]=1/Math.max(1,vt*r),b.u_glow[3]=Nt||It?Math.min(1,Math.max(0,Fe(q.glowWeight,1))):0,b.u_glowB[0]=1/Math.max(1,(Nt?Fe(Nt.radiusY,vt):vt)*r),b.u_glowPow=Math.min(4,Math.max(.5,Nt?Fe(Nt.power,1):1));let kt=q.sources&&q.sources.length?q.sources[0]:null;if(kt&&b.u_glow[3]>0){let N=Fe(kt.radius,.3);b.u_glowB[1]=Math.max(0,Fe(kt.weight,.5)),b.u_glowB[2]=typeof kt.worldX=="number"?kt.worldX-Math.floor(tt*(At||.25))+1:Fe(kt.x,.5)*a,b.u_glowB[3]=typeof kt.worldY=="number"?kt.worldY-Math.floor(at*(At||.25))+1:Fe(kt.y,0)*r,b.u_glowC[0]=1/Math.max(1,N*r),b.u_glowC[1]=1/Math.max(1,Fe(kt.radiusY,N)*r)}else b.u_glowB[1]=0;let $t=q.sources&&q.sources.length>1?q.sources[1]:null;if($t&&b.u_glow[3]>0){let N=Fe($t.radius,.3);b.u_glowD[0]=Math.max(0,Fe($t.weight,.5)),b.u_glowD[1]=typeof $t.worldX=="number"?$t.worldX-Math.floor(tt*(At||.25))+1:Fe($t.x,.5)*a,b.u_glowD[2]=typeof $t.worldY=="number"?$t.worldY-Math.floor(at*(At||.25))+1:Fe($t.y,0)*r,b.u_glowE[0]=1/Math.max(1,N*r),b.u_glowE[1]=1/Math.max(1,Fe($t.radiusY,N)*r)}else b.u_glowD[0]=0;b.u_k[0]=Mt,b.u_k[1]=St,b.u_k[2]=J.gAlbedo?Math.max(0,Fe(q.skyLum,0)):0,b.u_k[3]=1/Os,b.u_midOcc=Math.max(0,Fe(q.midOcclusion,.15)),h.bind(),y.use(),y.set(b),je(t);let xt=p(Fe(q.samples,So[J.quality]||So[x]||So.high)),Gt=z(xt),lt=Math.max(8,Fe(q.density,1.5)*r)/(xt*xt*xt),ht=Math.log(Math.min(1,Math.max(.5,Fe(q.decay,.985))))*32/r,ct=q.mode?q.mode==="radial":!!q.origin;if(ct){let N=q.origin||_m;g.u_light[0]=Fe(N[0],.5)*a,g.u_light[1]=Fe(N[1],-.35)*r,g.u_light[2]=1}else{let N=q.dir||V.sun&&V.sun.dir||vm,U=+N[0]||0,ut=+N[1]||0,Dt=Math.hypot(U,ut);Dt<1e-6?(U=0,ut=1):(U/=Dt,ut/=Dt),g.u_light[0]=-U,g.u_light[1]=-ut,g.u_light[2]=0}g.u_anchor[0]=j,g.u_anchor[1]=P;let ot=q.color||km,ft=v*mm;g.u_color[0]=Fe(ot[0],1)*ft,g.u_color[1]=Fe(ot[1],1)*ft,g.u_color[2]=Fe(ot[2],1)*ft;let mt=Math.max(3,W.count>0?a/W.count:Fe(W.scale,36*s));g.u_streak[0]=1/mt,g.u_streak[1]=Math.min(1,Math.max(0,Fe(W.contrast,.26))),g.u_streak[2]=Math.max(0,Fe(q.noise,0)),g.u_streak[3]=Math.max(0,Fe(q.motes,0));let wt=nr(V,Fe(W.speed,0))*F/mt+(It?0:E*Fe(W.parallax,.1)/mt),jt=Fe(W.sway,0)>0?Fe(W.sway,0)*Math.sin(6.2831853*Y/Math.max(1,Ao(V,Fe(W.swayPeriod,24))))/mt:0;g.u_phase[0]=wt+jt+3.7,g.u_phase[1]=-wt*1.7+jt*2.37+31.7,g.u_phase[2]=wt*.45+jt*.41+7.3,g.u_phase[3]=nr(V,F*.06),g.u_ref[0]=ct?Math.max(60,Math.hypot(g.u_light[0]-a/2,g.u_light[1]-r/2)):1,g.u_ref[1]=It?b.u_glow[0]:a/2,g.u_ref[2]=r/2,g.u_ref[3]=Y,g.u_breathe[0]=Math.max(0,Fe(W.breathe,0)),g.u_breathe[1]=6.2831853*Y/Math.max(.5,Ao(V,Fe(W.breathePeriod,6.5))),T[0]=1,T[1]=g.u_streak[0],T[2]=g.u_phase[0],T[3]=g.u_phase[1],T[4]=g.u_phase[2],T[5]=g.u_light[0],T[6]=g.u_light[1],T[7]=g.u_ref[1],T[8]=g.u_ref[2],T[9]=g.u_light[2],T[10]=g.u_ref[0],T[11]=g.u_breathe[0],T[12]=g.u_breathe[1],J.shaftBeam=T,g.u_camera[0]=E,g.u_camera[1]=L;let nt=Math.max(0,Fe(q.softness,.4));g.u_soft=nt;let Pt=lt;for(let N=0;N<3;N++){let U=N===0?d:N===1?m:w;g.u_src.tex=N===0?h.tex[0]:N===1?d.tex[0]:m.tex[0],g.u_fragOff[0]=N===2?0:-j,g.u_fragOff[1]=N===2?0:-P,g.u_march[0]=Pt,g.u_march[1]=Math.exp(ht*Pt),g.u_march[2]=1-Math.exp(-St*lt),g.u_march[3]=Os,U.bind(),Gt[N].use(),Gt[N].set(g),je(t),N<2&&nt>0&&(t.bindTexture(t.TEXTURE_2D,U.tex[0]),t.generateMipmap(t.TEXTURE_2D)),Pt*=xt}return t.activeTexture(t.TEXTURE1),t.bindTexture(t.TEXTURE_2D,null),t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,null),t.bindFramebuffer(t.FRAMEBUFFER,null),w.tex[0]},outWidth:o,outHeight:i,canFreeze:!!e.floatTargets,freezeBegin(J){let V=1,q=0,W=[];for(let v of J)W.push(q),V=Math.max(V,v.w),q+=v.h+bm;return q=Math.max(1,q),(!R||R.width!==V||R.height!==q)&&(R&&R.dispose(),R=ke(t,{width:V,height:q,attachments:[{...f,...u}]})),(!_||_.width!==V||_.height!==q)&&(_&&_.dispose(),_=ke(t,{width:V,height:q,attachments:[{...f},{...f}]})),(!G||G.width!==V||G.height!==q)&&(G&&G.dispose(),G=ke(t,{width:V,height:q,attachments:[{...f}]})),B||(B=De(t,Ye,Mm,"shafts.freezeAdd"),I=De(t,Ye,wm,"shafts.freezeMax"),H=De(t,Ye,gm,"shafts.freezeEnd")),Z=J.map((v,A)=>({y:W[A],w:v.w,h:v.h})),t.disable(t.SCISSOR_TEST),t.disable(t.BLEND),t.clearColor(0,0,0,0),_.bind(),t.clear(t.COLOR_BUFFER_BIT),G.bind(),t.clear(t.COLOR_BUFFER_BIT),t.bindFramebuffer(t.FRAMEBUFFER,null),W},freezeAdd(J,V,q){let W=Z[J];!_||!B||!W||(_.bind(),t.enable(t.SCISSOR_TEST),t.scissor(0,W.y,W.w,W.h),t.enable(t.BLEND),t.blendFunc(t.ONE,t.ONE),t.useProgram(B.program),t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,w.tex[0]),t.uniform1i(B.loc.u_src,0),t.uniform2i(B.loc.u_off,V,W.y+q),je(t),G&&I&&(G.bind(),t.scissor(0,W.y,W.w,W.h),t.blendEquation(t.MAX),t.useProgram(I.program),t.uniform1i(I.loc.u_src,0),t.uniform2i(I.loc.u_off,V,W.y+q),je(t),t.blendEquation(t.FUNC_ADD)),t.disable(t.BLEND),t.disable(t.SCISSOR_TEST),t.bindTexture(t.TEXTURE_2D,null),t.bindFramebuffer(t.FRAMEBUFFER,null))},freezeEnd(J,V=.15,q=.6){if(!(!_||!R||!H||!G)){R.bind(),t.disable(t.BLEND),t.disable(t.SCISSOR_TEST),t.clearColor(0,0,0,0),t.clear(t.COLOR_BUFFER_BIT),t.useProgram(H.program),t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,_.tex[0]),t.activeTexture(t.TEXTURE1),t.bindTexture(t.TEXTURE_2D,_.tex[1]),t.activeTexture(t.TEXTURE2),t.bindTexture(t.TEXTURE_2D,G.tex[0]),t.uniform1i(H.loc.u_sum,0),t.uniform1i(H.loc.u_cnt,1),t.uniform1i(H.loc.u_max,2),t.uniform2f(H.loc.u_range,V,Math.max(q,V+.001)),t.enable(t.SCISSOR_TEST);for(let W=0;W<Z.length;W++){let v=Z[W];t.scissor(0,v.y,v.w,v.h),t.uniform1f(H.loc.u_peak,J?Math.min(1,Math.max(0,+J[W]||0)):0),je(t)}t.disable(t.SCISSOR_TEST),t.activeTexture(t.TEXTURE2),t.bindTexture(t.TEXTURE_2D,null),t.activeTexture(t.TEXTURE1),t.bindTexture(t.TEXTURE_2D,null),t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,null),t.bindFramebuffer(t.FRAMEBUFFER,null)}},freezeRelease(){_&&(_.dispose(),_=null),G&&(G.dispose(),G=null),Z=[]},get frozenTexture(){return R?R.tex[0]:null},get frozenWidth(){return R?R.width:0},get frozenHeight(){return R?R.height:0},setQuality(J){x=J in So?J:"high",z(p(So[x]))},get maskTexture(){return h.tex[0]},dispose(){h.dispose(),d.dispose(),m.dispose(),w.dispose(),R&&(R.dispose(),R=null),_&&(_.dispose(),_=null),G&&(G.dispose(),G=null),I&&t.deleteProgram(I.program),B&&t.deleteProgram(B.program),H&&t.deleteProgram(H.program),t.deleteProgram(y.program);for(let J in M)for(let V of M[J])t.deleteProgram(V.program)}}}var So,Os,mm,pm,xm,ym,Mm,wm,gm,bm,_m,vm,km,Fe,_0=Je(()=>{Yn();Or();fe();So={high:512,med:216,low:125},Os=1,mm=.4,pm=`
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
}`,xm=`#version 300 es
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
}`,ym=(t,e)=>`#version 300 es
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
${pm}`:""}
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
}`;Mm=`#version 300 es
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
}`,wm=`#version 300 es
precision highp float; precision highp int; precision highp sampler2D;
uniform sampler2D u_src;
uniform ivec2 u_off;
out vec4 o_color;
void main() {
  ivec2 t = ivec2(gl_FragCoord.xy) - u_off;
  ivec2 size = textureSize(u_src, 0);
  if (t.x < 0 || t.y < 0 || t.x >= size.x || t.y >= size.y) discard;
  o_color = texelFetch(u_src, t, 0);
}`,gm=`#version 300 es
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
}`,bm=2,_m=[.5,-.35],vm=[.35,.94],km=[1,1,1],Fe=(t,e)=>typeof t=="number"&&Number.isFinite(t)?t:e});function k0(t,e,n){let a=n.depth||xn,r=n.width,s=n.height,o=Ve(n.viewWidth||n.width-2,n.viewHeight||n.height-2),i=Math.min(1,o),l=Math.ceil((r+8)/8)*8,c=Math.ceil((s+8)/8)*8,f=[{...Da(t,e),filter:t.LINEAR}];if(e.floatTargets)try{let k=[{internalFormat:t.R11F_G11F_B10F,format:t.RGB,type:t.UNSIGNED_INT_10F_11F_11F_REV,filter:t.LINEAR}];ke(t,{width:4,height:4,attachments:k}).dispose(),f=k}catch{}let u=(k,F)=>ke(t,{width:k,height:F,attachments:f}),h=u(l/2,c/2),d=u(l/4,c/4),m=u(l/8,c/8),w=u(l/2,c/2),y=u(r,s),M=u(l/4,c/4),z=new Float32Array([2/l,2/c]),x=new Float32Array([4/l,4/c]),p=new Float32Array([8/l,8/c]),b=De(t,Ye,Am,"bloom.extract"),g=De(t,Ye,Tm,"bloom.down"),T=De(t,Ye,Sm,"bloom.downblur"),R=De(t,Ye,Em,"bloom.combine"),_=De(t,Ye,Fm,"bloom.resolve"),G=De(t,Ye,zm,"bloom.glow"),I=new Float32Array([1/l,1/c,0,0]),B=new Float32Array(2),H={u_src:{tex:null,unit:0},u_srcTexel:null,u_spread:1,u_thr:new Float32Array(2),u_vsize:new Float32Array([l,c,0,0]),u_winN:0,u_win:new Float32Array(v0*4)},Z=De(t,Ye,Lm,"bloom.quant"),J={internalFormat:t.R8,format:t.RED,type:t.UNSIGNED_BYTE,filter:t.NEAREST},V=null;try{V=[ke(t,{width:r,height:s,attachments:[f[0],J]}),ke(t,{width:r,height:s,attachments:[f[0],J]})]}catch{V=null}let q=0,W=NaN,v=NaN,A={u_src:{tex:y.tex[0],unit:0},u_prev:{tex:null,unit:1},u_shift:new Int32Array(2),u_q:new Float32Array(3),u_glow:{tex:M.tex[0],unit:2},u_glowP:I,u_glowAnchor:B,u_gAux:{tex:null,unit:3},u_dw:new Float32Array(4),u_gsd:0,u_clsAnchor:new Int32Array(qe*2),u_clsZ:new Float32Array(qe).fill(-10),u_clsWorld:0,u_clsSky:-1,u_clsCount:1},E=Math.round(a.behind*255)+.5,L={u_hdr:{tex:null,unit:0},u_gAux:{tex:null,unit:1},u_anchor:new Int32Array(2),u_p:new Float32Array(4),u_max:6},X={u_src:{tex:null,unit:0},u_srcTexel:z,u_spread:1,u_anchor:new Float32Array(2)},j={u_src:X.u_src,u_srcTexel:z,u_anchor:X.u_anchor,u_addGlow:0,u_glow:{tex:M.tex[0],unit:2},u_glowP:I,u_glowAnchor:B},P={u_l1:{tex:h.tex[0],unit:0},u_l2:{tex:d.tex[0],unit:1},u_l3:{tex:m.tex[0],unit:2},u_t1:z,u_t2:x,u_t3:p,u_w:new Float32Array(3)},Y=()=>(y.bind(),t.clearColor(0,0,0,0),t.clear(t.COLOR_BUFFER_BIT),t.bindFramebuffer(t.FRAMEBUFFER,null),y.tex[0]);return{render(k,F){let O=k.env||{},$=O.bloom||{};t.disable(t.BLEND),t.disable(t.DEPTH_TEST),t.disable(t.SCISSOR_TEST),t.disable(t.CULL_FACE),t.disable(t.STENCIL_TEST),t.colorMask(!0,!0,!0,!0);let rt=Sn($.intensity,1.6);if($.enabled===!1||rt<=0||!F||!k.gAux)return Y();let Mt=k.camera,St=Mt?Math.floor(Mt.x):0,Nt=Mt?Math.floor(Mt.y):0,It=((St-1)%8+8)%8,At=((Nt-1)%8+8)%8;L.u_hdr.tex=F,L.u_gAux.tex=k.gAux,L.u_anchor[0]=It,L.u_anchor[1]=At,L.u_p[0]=Sn($.threshold,.95),L.u_p[1]=1/Math.max(.001,Sn($.knee,.5)),L.u_p[2]=Math.max(0,Sn($.emissive,.8)),L.u_p[3]=Math.max(0,Sn($.sky,.1)),L.u_max=Math.max(.1,Sn($.max,6)),h.bind(),b.use(),b.set(L),je(t),t.activeTexture(t.TEXTURE1),t.bindTexture(t.TEXTURE_2D,null);let tt=Math.max(0,Sn($.halo,.1));X.u_src.tex=h.tex[0],X.u_srcTexel=z,d.bind(),g.use(),g.set(X),je(t),X.u_src.tex=d.tex[0],X.u_srcTexel=x,X.u_spread=Math.min(40,Math.max(8*i,Sn($.radius,10*o)))/22,m.bind(),T.use(),T.set(X),je(t);let zt=$.glow||Im,at=Math.max(0,Sn(zt.gain,1.8))*rt;if(I[2]=at,B[0]=It,B[1]=At,at>0){H.u_src.tex=d.tex[0],H.u_srcTexel=x,H.u_spread=Math.min(40,Math.max(6*i,Sn(zt.radius,8*o)))/11.2,H.u_thr[0]=Math.max(0,Sn(zt.threshold,.02)),H.u_thr[1]=1/Math.max(.001,Sn(zt.knee,.04)),H.u_vsize[2]=It,H.u_vsize[3]=At;let kt=0,$t=zt.points===!1?null:k.lights,xt=Math.max(4,Sn(zt.window,10*o)),Gt=k.pointRampFrame===k.frame;if($t)for(let K=0;K<$t.length&&kt<v0;K++){let lt=$t[K];if(lt.kind!==1||lt.soft||!(lt.intensity>0)||lt.x<-48||lt.y<-48||lt.x>r+48||lt.y>s+48)continue;let ht=kt*4,ct=Math.min(2.5,Math.max(.5,lt.radius/96));H.u_win[ht]=lt.x,H.u_win[ht+1]=lt.y,H.u_win[ht+2]=xt*ct,H.u_win[ht+3]=Math.min(1,lt.intensity)*(Gt&&typeof lt.ramp=="number"?lt.ramp:1),kt++}H.u_winN=kt,$t&&kt===0?I[2]=0:(M.bind(),G.use(),G.set(H),je(t))}let dt=Math.max(0,Sn($.tight,1.4));P.u_w[0]=rt*dt*.6,P.u_w[1]=rt*dt*.9,P.u_w[2]=rt*tt*Rm,w.bind(),R.use(),R.set(P),je(t),t.activeTexture(t.TEXTURE2),t.bindTexture(t.TEXTURE_2D,null),t.activeTexture(t.TEXTURE1),t.bindTexture(t.TEXTURE_2D,null);let vt=Math.max(0,Sn($.quant,.05));if(X.u_src.tex=w.tex[0],X.u_srcTexel=z,X.u_anchor[0]=It,X.u_anchor[1]=At,j.u_addGlow=vt>0&&V?0:1,y.bind(),_.use(),_.set(j),je(t),t.activeTexture(t.TEXTURE2),t.bindTexture(t.TEXTURE_2D,null),k.bloomQuantized=!1,vt>0&&V){let kt=V[q],$t=V[1-q],xt=St-W,Gt=Nt-v,K=!(Math.abs(xt)<=64&&Math.abs(Gt)<=64);A.u_prev.tex=$t.tex[1],A.u_shift[0]=K?1e4:xt,A.u_shift[1]=K?0:Gt,A.u_q[0]=vt,A.u_q[1]=Math.min(.45,Math.max(0,Sn($.hyst,.2))),A.u_q[2]=Sn($.half,0)>0?1:0;let lt=k.cls;return A.u_gAux.tex=k.gAux,A.u_dw[0]=lt?Math.min(1,Math.max(0,Sn($.ditherFar,0))):0,A.u_dw[1]=lt?Math.min(1,Math.max(0,Sn($.dither,0))):0,A.u_dw[2]=lt&&I[2]>0?Math.max(0,Sn(zt.step,0)):0,A.u_dw[3]=E,A.u_gsd=Math.min(1,Math.max(0,Sn(zt.stepDither,0))),lt&&(A.u_clsAnchor=lt.anchor,A.u_clsZ=lt.z,A.u_clsWorld=lt.world,A.u_clsSky=lt.sky,A.u_clsCount=lt.count),kt.bind(),Z.use(),Z.set(A),je(t),W=St,v=Nt,q=1-q,k.bloomQuantized=!0,t.activeTexture(t.TEXTURE3),t.bindTexture(t.TEXTURE_2D,null),t.activeTexture(t.TEXTURE2),t.bindTexture(t.TEXTURE_2D,null),t.activeTexture(t.TEXTURE1),t.bindTexture(t.TEXTURE_2D,null),t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,null),t.bindFramebuffer(t.FRAMEBUFFER,null),kt.tex[0]}return t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,null),t.bindFramebuffer(t.FRAMEBUFFER,null),y.tex[0]},resetHistory(){W=NaN,v=NaN},dispose(){for(let k of[h,d,m,M,w,y])k.dispose();if(V)for(let k of V)k.dispose();for(let k of[b,g,T,R,_,Z,G])t.deleteProgram(k.program)}}}var Jr,Am,Tm,Sm,Em,v0,zm,qu,Fm,Lm,Rm,Im,Sn,A0=Je(()=>{Yn();Ca();Kr();fn();fe();Jr=`#version 300 es
precision highp float; precision highp int; precision highp sampler2D;
`,Am=Jr+`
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
}`,Tm=Jr+`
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
}`,Sm=Jr+`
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
}`,Em=Jr+`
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
}`,v0=6,zm=Jr+`#define GLOW_LIGHTS ${v0}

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
}`,Fm=Jr+`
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
}`,Lm=Jr+`
${Fr}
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
}`,Rm=3.5;Im=Object.freeze({}),Sn=(t,e)=>typeof t=="number"&&Number.isFinite(t)?t:e});var rh={};l1(rh,{AMBIENT_CEILING:()=>Qu,BLOOM_LAND:()=>eh,BLOOM_LAND_GAIN:()=>nh,DEBUG_VIEW_NAMES:()=>Ku,DEFAULT_HEIGHT:()=>Vu,DEFAULT_WIDTH:()=>Hu,GI_GUARD_DEFAULT:()=>Yu,LIGHT_ENV_FIELDS:()=>su,LIGHT_PASS_SLOTS:()=>Zu,PAD:()=>Dr,RIM_PLANE:()=>Ns,RIM_SOLID:()=>Ju,captureToDataURL:()=>ah,createRenderer:()=>Bm,createResolvedEnv:()=>th,getLightPass:()=>Dm,registerLightPass:()=>Nm,resolveEnv:()=>Ds});function Nm(t,e){if(!(t in Ps))throw new Error(`registerLightPass: unknown slot "${t}" (${Zu.join(", ")})`);Ps[t]=e}function th(){let t=e=>new Float32Array(e);return{camF:new Float64Array(2),camI:new Int32Array(2),time:t(1),skyTop:t(3),skyBottom:t(3),skyGlowColor:t(3),skyGlow:t(3),ambNear:t(3),ambFar:t(3),sunColor:t(3),sun:t(4),gi:t(4),light:t(4),fogNear:t(3),fogFar:t(3),fog:t(4),fog2:t(4),shaft:t(3),gain:t(2),lightGain:.35,grade:t(8),tint:t(3),opts:t(4),palette:null,paletteB:null,dark:0,darkFar:0,darkNow:0,darkT:0,darkEnv:null,farAmbNear:t(3),farAmbFar:t(3),farSun:t(3),frame:t(4),shaftCol:t(4),shaftQ:t(4),far:t(4),far2:t(4),misc:t(4),matK:t(4),warm:t(4),pt:t(4),ptT:t(3),ptV:t(3),ptOpt:t(4),ptN:t(2),ptTint:t(3),ptColor:t(4),ptNear:t(3),ptQ:t(4),spark:t(4),pool:t(4),ptDith:t(4),ptBreath:t(2),glowL:t(2),ptW:t(4),poolQ:t(4),ptArrive:-1,actor:t(4),toe:t(4),area:t(4*Ir),areaCount:0,areaCol:t(4*Ir),areaK:t(4*Ir),areaLv:t(3),rim:t(4),rimCol:t(4),rimK:t(4),rimP:t(4),playExt:Int32Array.of(-Pr,-Pr,Pr,Pr),fogL:t(12),fogLK:t(12),post:t(4),land:t(4),cls:null,skyGlowPar:0,skyGlowParY:0,giFar:t(4),frz:t(4),frzBand:t(4*qe),frzOverlay:!1,frzBeam:t(13),frzTex:null,ctx:null,darkMap:{on:!1,cols:0,rows:0,data:null,x:0,y:0,tile:8,mean:1,version:0},darkU:t(4),giSkyL:t(3),ambNear0:t(3),ambFar0:t(3),sunColor0:t(3),skyLv:t(4),skyRamp:t(12),toe2:t(4),ambL:t(12)}}function Ds(t,e,n,a,r){let s=Ve(a,r),o=t.sky||ze,i=o.glow||ze;Nn(e.skyTop,o.top,.03,.03,.03),Nn(e.skyBottom,o.bottom,.05,.05,.05),Nn(e.skyGlowColor,i.color,0,0,0),e.skyGlow[0]=pt(i.x,.5),e.skyGlow[1]=pt(i.y,.1),e.skyGlow[2]=pt(i.radius,.6);let l=t.ambient||ze;Nn(e.ambNear,l.near,.3,.3,.3),Nn(e.ambFar,l.far,.4,.4,.4);let c=t.sun||ze,f=c.enabled===!1?0:pt(c.intensity,t.sun?1:.6);Nn(e.sunColor,c.color,1,1,1),e.sunColor[0]*=f,e.sunColor[1]*=f,e.sunColor[2]*=f;let u=.35,h=.94;c.dir&&c.dir.length>=2&&(u=+c.dir[0]||0,h=+c.dir[1]||0);let d=Math.sqrt(u*u+h*h);d<1e-6?(u=0,h=1):(u/=d,h/=d),e.sun[0]=-u,e.sun[1]=-h,e.sun[2]=pt(c.wrap,.6),e.sun[3]=Math.min(1,Math.max(0,pt(c.face,1)));let m=t.gi||ze;e.gi[0]=pt(m.intensity,1),e.gi[1]=pt(m.depthFalloff,2),e.gi[2]=pt(m.normal,.7),e.gi[3]=pt(m.dirSign,1),e.gain[0]=pt(m.emissiveGain,1),e.gain[1]=pt(m.bgGain,.3)*e.gain[0],e.lightGain=pt(m.lightGain,.35);let w=t.grade||ze;e.light[0]=pt(t.fgLight,.1),e.light[1]=pt(t.emissiveGain,.5),e.light[2]=pt(w.bands,0),e.light[3]=pt(o.gain,1);let y=t.fog||ze;Nn(e.fogNear,y.near,.21,.21,.21),Nn(e.fogFar,y.far,.52,.52,.52),e.fog[0]=t.fog?pt(y.density,.825):0,e.fog[1]=pt(y.start,.46),e.fog[2]=pt(y.heightFalloff,0),e.fog[3]=pt(y.mist,0),e.fog2[0]=pt(y.baseY,NaN),e.fog2[1]=1/Math.max(1,pt(y.heightRange,r)),e.fog2[2]=1/Math.max(4,pt(y.mistScale,90*s)),e.fog2[3]=nr(t,pt(y.mistSpeed,6*s));let M=t.shafts||ze;e.shaft[0]=pt(M.zNear,.5),e.shaft[1]=Math.max(pt(M.zFar,.95),e.shaft[0]+.01),e.shaft[2]=M.enabled===!1||M.enabled===void 0&&!t.shafts?0:pt(M.gain,1),e.frzOverlay=M.overlay==="far";let z=t.bloom||ze;e.grade[0]=pt(w.exposure,1),e.grade[1]=pt(w.contrast,1),e.grade[2]=pt(w.saturation,1),e.grade[3]=Math.min(1,Math.max(0,pt(w.dither,.03)));let x=t.dof;if(x&&typeof x=="object"&&x.enabled!==!1){let at=Math.max(.005,pt(x.range,(xn.playMax-xn.playMin)*.5+.02));e.grade[4]=pt(x.focus,(xn.playMin+xn.playMax)*.5),e.grade[5]=at,e.grade[6]=Math.min(1,Math.max(0,pt(x.strength,.6))),e.grade[7]=1/at}else e.grade[4]=0,e.grade[5]=0,e.grade[6]=0,e.grade[7]=0;Nn(e.tint,w.tint,1,1,1),e.palette=t.palette??null,e.paletteB=t.paletteB??null,e.opts[0]=Math.min(1,Math.max(0,pt(w.shoulder,.6))),e.opts[1]=e.paletteB!==null?Math.min(1,Math.max(0,pt(t.paletteMix,0))):0,e.opts[2]=0,e.opts[3]=z.enabled===!1?0:pt(z.gain,1),n&&(e.ctx=n,n.cls=e.cls);let p=t.well;if(e.skyGlowPar=0,e.skyGlowParY=0,p&&typeof p.x=="number"){let at=pt(p.parallax,.25);e.cls&&e.cls.far>=0?(e.skyGlow[0]=p.x/a,e.skyGlowPar=at,typeof p.y=="number"&&(e.skyGlow[1]+=p.y/r,e.skyGlowParY=at)):(e.skyGlow[0]=(p.x-Math.floor(e.camF[0]*at))/a,typeof p.y=="number"&&(e.skyGlow[1]=(p.y-Math.floor(e.camF[1]*at))/r))}let b=e.darkMap,g=!!(b&&b.on&&b.data),T=Math.min(1,Math.max(0,pt(t.dark,0)*Math.max(0,pt(t.darkGain,1)))),R=g?T*b.mean:T,_=1-R;e.dark=T;let G=T;if(typeof t.darkFar=="number"){let at=Math.min(1,Math.max(0,t.darkFar*Math.max(0,pt(t.darkFarGain,1)))),dt=e.time[0],vt=dt-e.darkT;e.darkEnv!==t||!(vt>=0)||vt>1?e.darkNow=at:vt>0&&(e.darkNow+=(at-e.darkNow)*(1-Math.exp(-vt*Math.max(0,pt(t.darkFarRate,3.5)))),Math.abs(at-e.darkNow)<.002&&(e.darkNow=at)),e.darkT=dt,e.darkEnv=t,G=Math.round(e.darkNow*500)/500}e.darkFar=G;let I=1-G,B=Math.min(1,Math.max(0,pt(t.darkAmbient,.6))),H=1-B*R;n&&(n.skyScale=_),e.darkU[0]=T,e.darkU[1]=B,e.darkU[2]=_,e.darkU[3]=g?1:0,Nn(e.giSkyL,m.sky,0,0,0),e.giSkyL[0]*=_,e.giSkyL[1]*=_,e.giSkyL[2]*=_;for(let at=0;at<3;at++)e.ambNear0[at]=e.ambNear[at],e.ambFar0[at]=e.ambFar[at],e.sunColor0[at]=e.sunColor[at],e.farAmbNear[at]=e.ambNear[at]*I,e.farAmbFar[at]=e.ambFar[at]*I,e.farSun[at]=e.sunColor[at]*I,e.ambNear[at]*=H,e.ambFar[at]*=H,e.sunColor[at]*=_,e.fogNear[at]*=I,e.fogFar[at]*=I;e.shaft[2]*=I,e.light[3]*=I;let Z=Math.max(0,pt(m.far,Um))*I*e.gi[0];Nn(e.giFar,m.sky,0,0,0),e.giFar[0]*=Z,e.giFar[1]*=Z,e.giFar[2]*=Z,e.giFar[3]=e.cls&&e.cls.far>=0?1:0;let J=t.frame&&(t.frame.length>=3?t.frame:t.frame.color);J&&J.length>=3?(Nn(e.frame,J,0,0,0),e.frame[3]=Math.min(.5,Math.max(.01,pt(t.frame.length>=3?void 0:t.frame.z,e.frameZ0??xn.frameZ)))):e.frame[3]=0;let V=M.streak||ze,q=pt(M.intensity,.75)*.4;Nn(e.shaftCol,M.color,1,1,1),e.shaftCol[0]*=q,e.shaftCol[1]*=q,e.shaftCol[2]*=q,e.shaftCol[3]=Math.min(1,Math.max(0,pt(V.contrast,.26)));let W=c.farWellRange||ze;e.shaftQ[0]=Math.max(0,Math.round(pt(M.levels,3))),e.shaftQ[1]=Math.max(.001,pt(M.levelTop,.9)),e.shaftQ[2]=pt(W[0],.05),e.shaftQ[3]=Math.max(pt(W[1],.35),e.shaftQ[2]+.001);let v=!!(t.shafts&&typeof t.shafts=="object"&&t.shafts.enabled!==!1);e.far[0]=v?Math.min(1,Math.max(0,pt(c.farWell,0))):0,!v&&pt(c.farWell,0)>0&&!Gu&&(Gu=!0,console.warn("[renderer] env.sun.farWell needs env.shafts (the well is the shaft haze): ignored, the far layers take the key everywhere. Light far planes without visible haze: shafts.intensity 0; shade part of a band: sun.farShadow + castKeyShade / paintKeyShade.")),e.far[1]=Math.max(.05,pt(t.litClamp,.7)),e.far[2]=Math.max(0,pt(y.mistFps,10)),e.far[3]=Math.min(1,Math.max(0,pt(y.form,0)));let A=c.farShadow;e.far2[0]=A==null||A===!1?0:1,e.far2[1]=Math.min(1,Math.max(0,typeof A=="number"?A:.15)),e.far2[2]=Math.min(1,Math.max(0,pt((t.ambient||ze).form,0))),e.far2[3]=Math.min(1,Math.max(0,pt(y.hue,0))),e.misc[0]=Math.max(0,pt(M.sky,1)),e.misc[1]=Math.min(.5,Math.max(0,pt((t.lights||ze).penumbra,0))),e.misc[2]=Math.min(1,Math.max(0,pt(c.farShadowAir,1))),e.misc[3]=Math.min(1,Math.max(0,pt(y.keepShade,0)));let E=t.occlusion||ze,L=t.bloom||ze;e.matK[1]=Math.min(1,Math.max(0,pt(E.fill,.6))),e.matK[2]=Math.min(1,Math.max(0,pt(E.key,.3))),e.matK[3]=L.enabled!==!1?Math.max(.05,pt(L.threshold,.95))*.98:0;let X=t.warmCap;if(X&&typeof X=="object"){let at=X.ratio||ze;e.warm[0]=Math.max(.05,pt(X.clamp,.45)),e.warm[1]=Math.min(1,Math.max(.1,pt(X.knee,.6))),e.warm[2]=pt(at[0],1.15),e.warm[3]=pt(at[1],1.6)}else e.warm[0]=1,e.warm[1]=1,e.warm[2]=0,e.warm[3]=0;let j=t.lights||ze,P=j.steps||ze;e.pt[0]=j.enabled===!1?0:Math.max(0,pt(j.k,3)),e.pt[1]=Math.max(.01,pt(j.falloff,.55)),e.pt[2]=Math.max(.1,pt(j.cutoff,2)),e.pt[3]=Math.min(16,Math.max(0,Math.round(pt(j.budget,0))));for(let at=0;at<3;at++){let dt=P[at];e.ptT[at]=dt?pt(dt[0],$u[at]):$u[at],e.ptV[at]=dt?pt(dt[1],Wu[at]):Wu[at]}e.ptOpt[0]=Math.min(1,Math.max(0,pt(j.shadowMin,0))),e.ptOpt[1]=Math.max(.5,pt(j.soak,28*s)),e.ptOpt[2]=Math.max(.25,pt(j.shadow,6*s)),e.ptOpt[3]=Math.max(0,pt(j.free,3*s)),e.ptN[0]=pt(j.normal,.3),e.ptN[1]=Math.max(1,pt(j.stride,2)),Nn(e.ptTint,j.tint,1,1,1),j.color&&j.color.length>=3?(Nn(e.ptColor,j.color,1,1,1),e.ptColor[3]=1):e.ptColor[3]=0,Nn(e.ptNear,j.tintNear,1,1,1);let Y=j.spark||ze;if(e.ptQ[0]=Math.round(pt(j.levels,0)),e.ptQ[1]=Math.min(.95,Math.max(.05,pt(j.fade,.4))),e.ptQ[2]=Math.min(1,Math.max(0,pt(Y.self,.2))),e.ptQ[3]=0,e.spark[0]=e.pt[0]>0&&Y.enabled!==!1?Math.max(0,pt(Y.k,.5)):0,e.spark[1]=Math.max(.2,pt(Y.reach,1.5)),e.spark[2]=Math.min(1,Math.max(0,pt(Y.lit,.12))),e.spark[3]=0,t.actorLight&&t.actorLight.length>=3?(Nn(e.actor,t.actorLight,0,0,0),e.actor[3]=1):e.actor[3]=0,t.toe&&t.toe.length>=3){let at=pt(t.toe[3],0);Nn(e.toe,t.toe,0,0,0),e.toe[3]=at>0?1+Math.max(1.5,at):1}else e.toe[3]=0;let k=j.pool||ze,F=Math.min(1,Math.max(0,(T-.05)/.25));e.pool[0]=e.pt[0]>0&&k.enabled!==!1?Math.max(0,pt(k.k,2.2))*(g?F>0?1:0:F*F*(3-2*F)):0,e.pool[1]=Math.max(.2,pt(k.reach,1.8)),e.pool[2]=Math.max(0,pt(k.min,.2)),e.pool[3]=k.own===!1?0:1,e.ptDith[0]=Math.min(1,Math.max(0,pt(j.dither,.02))),e.ptDith[1]=Math.max(0,Math.round(pt(Y.levels,3))),e.ptDith[2]=Math.min(1,Math.max(0,pt(Y.dither,.1))),e.ptDith[3]=0;let O=j.glow||ze;e.glowL[0]=e.pt[0]>0?Math.max(0,pt(O.k,1)):0,e.glowL[1]=Math.max(.1,pt(O.reach,.6)),e.ptW[0]=Math.min(1,Math.max(0,pt(j.wobble,.4))),e.ptW[1]=Math.min(1,Math.max(0,pt(Y.wobble,.35))),e.ptW[2]=Math.min(2,pt(k.normal,.55)),e.ptW[3]=1/Math.max(2,pt(j.wobbleScale,9*s)),e.poolQ[0]=Math.max(0,Math.round(pt(k.levels,0))),e.poolQ[1]=Math.min(1,Math.max(0,pt(k.dither,0))),e.poolQ[2]=Math.min(1,Math.max(0,pt(k.wobble,e.ptW[0]))),e.poolQ[3]=0,e.ptArrive=pt(j.arrive,-1),e.ptBreath[0]=Math.min(.1,Math.max(0,pt(j.breath,.02))),e.ptBreath[1]=e.ptBreath[0]>0?6.2831853*Math.floor(e.time[0]*10)/(10*Math.max(.5,Ao(t,pt(j.breathPeriod,4.2)))):0;let $=i.ramp;if(e.skyLv[0]=e.cls&&e.cls.far>=0?Math.min(4,Math.max(0,Math.round(pt(i.levels,o.glow?3:0)))):0,e.skyLv[1]=Math.min(1,Math.max(0,pt(i.dither,.2))),e.skyLv[2]=Math.max(0,pt(i.radiusY,0)),e.skyLv[3]=$&&$.length>=e.skyLv[0]&&e.skyLv[0]>0?1:0,e.skyLv[3]>0)for(let at=0;at<4&&at<$.length;at++){let dt=$[at]||ze;e.skyRamp[at*3]=pt(dt[0],0),e.skyRamp[at*3+1]=pt(dt[1],0),e.skyRamp[at*3+2]=pt(dt[2],0)}let rt=t.toeAlbedo;e.toe2[0]=rt&&rt.length>=2?Math.min(.9,Math.max(0,pt(rt[0],0))):0,e.toe2[1]=rt&&rt.length>=2?1/Math.max(1e-4,pt(rt[1],.05)):0,e.toe2[2]=Math.max(0,pt(y.emissiveCut,0)),e.toe2[3]=rt?Math.min(0,Math.max(-1,pt(rt[2],-1))):-1;for(let at=0;at<3;at++){let dt=at===0?l.bg1:at===1?l.bg2:l.bg3,vt=at*4;dt&&dt.length>=3?(e.ambL[vt]=pt(dt[0],0)*I,e.ambL[vt+1]=pt(dt[1],0)*I,e.ambL[vt+2]=pt(dt[2],0)*I,e.ambL[vt+3]=1):e.ambL[vt+3]=0}let Mt=t.areaGlow||ze,St=Mt.enabled===!1?null:t.areas,Nt=Math.max(0,pt(Mt.gain,1)),It=0;if(St&&St.length&&Nt>0){let at=Mt.color&&Mt.color.length>=3?Mt.color:Pm,dt=pt(Mt.spread,1),vt=Math.min(1,Math.max(0,pt(Mt.wobble,.25)));for(let $t=0;$t<St.length&&It<Ir;$t++){let xt=St[$t];if(!xt||typeof xt.x!="number"||typeof xt.y!="number")continue;let Gt=typeof xt.level=="number"?Math.round(Math.min(1,Math.max(0,xt.level))*8)/8:1;if(!(Gt>0))continue;let K=It*4,lt=(xt.shape??Mt.shape)==="pool";e.area[K]=xt.x,e.area[K+1]=xt.y,lt?(e.area[K+2]=Math.max(4,pt(xt.w,80*s)*.5*dt),e.area[K+3]=Math.max(4,pt(xt.h,pt(xt.w,80*s))*.5)):(e.area[K+2]=Math.max(4,pt(xt.w,40*s)*.5*dt),e.area[K+3]=Math.max(8,pt(xt.h,pt(Mt.height,110*s))));let ht=xt.color&&xt.color.length>=3?xt.color:at,ct=Nt*I*Math.max(0,pt(xt.gain,1))*Gt;e.areaCol[K]=ht[0],e.areaCol[K+1]=ht[1],e.areaCol[K+2]=ht[2],e.areaCol[K]*=ct,e.areaCol[K+1]*=ct,e.areaCol[K+2]*=ct,e.areaCol[K+3]=Math.min(1,Math.max(0,pt(xt.onMaterial,pt(Mt.onMaterial,0)))),e.areaK[K]=lt?1:0,e.areaK[K+1]=Math.min(1,Math.max(0,pt(xt.falloff,pt(Mt.falloff,1)))),e.areaK[K+2]=lt?vt:0,e.areaK[K+3]=s===1?0:1/(9*s),It++}let kt=Mt.levels||ze;e.areaLv[0]=pt(kt[0],1),e.areaLv[1]=pt(kt[1],.55),e.areaLv[2]=pt(kt[2],.25)}e.areaCount=It;let At=t.rim,tt=At&&typeof At=="object"&&At.enabled!==!1?Math.max(0,pt(At.gain,1)):0;if(tt>0||At&&(pt(At.emissive,0)>0||pt(At.glow,0)>0)&&At.enabled!==!1){let at=u,dt=h;At.dir&&At.dir.length>=2&&(+At.dir[0]||+At.dir[1])&&(at=+At.dir[0]||0,dt=+At.dir[1]||0);let vt=Math.max(Math.abs(at),Math.abs(dt),1e-6);e.rim[0]=0-Math.round(at/vt),e.rim[1]=0-Math.round(dt/vt),e.rim[2]=Math.min(4,Math.max(1,Math.round(pt(At.width,1)))),e.rim[3]=At.fg===!1?0:At.fg==="all"?2:1;let kt=At.plane===!0;if(kt){let Gt=Math.hypot(at,dt)||1,K=Math.min(4,Math.max(1,pt(At.width,Ns.width))),lt=Math.round(K*Math.abs(at)/Gt),ht=Math.round(K*Math.abs(dt)/Gt);e.rimP[0]=at>0?0-lt:lt,e.rimP[1]=dt>0?0-ht:ht,e.rimP[2]=Math.min(24,Math.max(1,Math.round(pt(At.minThick,Ns.minThick*s)))),e.rimP[3]=0,e.rim[3]=At.fg===!0?1:At.fg==="all"?2:0}else e.rimP[0]=0,e.rimP[1]=0,e.rimP[2]=0,e.rimP[3]=0;let $t=At.color&&At.color.length>=3?At.color:c.color&&c.color.length>=3?c.color:Cm;e.rimCol[0]=$t[0]*tt*I,e.rimCol[1]=$t[1]*tt*I,e.rimCol[2]=$t[2]*tt*I,e.rimCol[3]=1,e.rimK[0]=Math.max(0,pt(At.emissive,0)),e.rimK[1]=Math.max(0,pt(At.glow,0));let xt=kt||At.line===!0||At.line!==!1&&(At.solid!==void 0||At.bloom!==void 0);e.rimK[2]=xt?1+Math.min(1,Math.max(0,pt(At.solid,kt?Ns.solid:Ju))):0,e.rimK[3]=xt&&At.bloom!==!0&&z.enabled!==!1?Math.max(.05,pt(z.threshold,.95))*.98:0}else e.rimCol[0]=0,e.rimCol[1]=0,e.rimCol[2]=0,e.rimCol[3]=0,e.rimK[0]=0,e.rimK[1]=0,e.rimK[2]=0,e.rimK[3]=0,e.rimP[2]=0;let zt=y.layers||ze;for(let at=0;at<3;at++){let dt=at===0?zt.bg1:at===1?zt.bg2:zt.bg3,vt=at*4,kt=dt&&dt.color;kt&&kt.length>=3?(e.fogL[vt]=pt(kt[0],0)*I,e.fogL[vt+1]=pt(kt[1],0)*I,e.fogL[vt+2]=pt(kt[2],0)*I,e.fogL[vt+3]=1):e.fogL[vt+3]=0,dt&&typeof dt.amount=="number"?(e.fogLK[vt]=2,e.fogLK[vt+1]=Math.min(1,Math.max(0,dt.amount))):dt&&typeof dt.density=="number"?(e.fogLK[vt]=1,e.fogLK[vt+1]=Math.max(0,dt.density)):(e.fogLK[vt]=0,e.fogLK[vt+1]=0)}e.post[0]=Math.max(0,pt(z.quant,.05)),e.post[1]=Math.min(1,Math.max(0,pt(w.ditherFar,0))),e.land[0]=Math.min(1,Math.max(0,pt(z.land,eh))),e.land[1]=Math.max(0,pt(z.landGain,nh)),e.land[2]=Math.max(0,pt(z.landMax,1.5))}function Bm(t,e={}){let n=Math.max(16,Math.round(e.width??Hu)),a=Math.max(16,Math.round(e.height??Vu)),r=n+2*Dr,s=a+2*Dr,o=e.depth,i=o?typeof o.glsl=="string"&&o.Z?o:Qo(o):xn,l=Object.freeze({width:r,height:s,depth:i,viewWidth:n,viewHeight:a,pad:Dr}),c=C=>Number.isInteger(C)?C.toFixed(1):String(C),f=`${i.glsl}#define VIEW_W ${c(n)}
#define VIEW_H ${c(a)}
#define VIEW_HALF vec2(${c(n/2)}, ${c(a/2)})
`,u=e.letterbox??[.027,.031,.039],h=new Float32Array([u[0],u[1],u[2],1]),d=e.autoResize!==!1,m=e.subpixel!==!1,w=!!e.debugGL,y=e.nopasses,M=y===!0||y==="1"||y==="true"||y==="all",z=new Set(Array.isArray(y)?y.map(String):typeof y=="string"&&!M?y.split(",").map(C=>C.trim()):[]),x=C=>!(M||z.has(C)),p,b,g=new As;g.defaultZ=i.Z.ACTOR;let T=new xi,R=new yi(n,a),_,G,I,B,H,Z,J,V,q=null,W=e.passes||{},v=C=>({name:C,factory:W[C]===!1||W[C]===null?null:W[C]||Ps[C],pass:null,failed:!1,white:Om[C]}),A={sun:v("sun"),gi:v("gi"),shafts:v("shafts"),bloom:v("bloom")},E=th();E.frameZ0=i.frameZ;let L=ze,X=[],j=e.quality??"high",P=new Float64Array(4),Y=0,k=1,F=2,O=3,$=!1,rt=!1,Mt=!1,St=e.profile!==!1,Nt=performance.now(),It=e.scale??0,At=0,tt=0,zt=new Float32Array(2),at=Math.max(0,Math.min(128,(e.guard??Yu)|0)),dt=null,vt=new Set,kt,$t=[],xt=[],Gt=Math.round((i.playMax+.02)*255),K=new Set,lt={layer:null,zb:0};function ht(C,Q){let st=256,bt=-1;for(let Ct=0;Ct<xt.length;Ct++){let Xt=xt[Ct],pe=Math.floor(C-Xt.x),ee=Math.floor(Q-Xt.y);if(pe<0||ee<0||pe>=Xt.width||ee>=Xt.height)continue;let Tt=(ee*Xt.width+pe)*4,_e=Xt.aux[Tt];_e===0||_e>Gt||_e>=st||(st=_e,bt=Xt.albedo[Tt+3],lt.layer=Xt,lt.zb=_e)}return bt}let ct=0;function ot(){let C=0,Q=0,st=-1;if(xt.length===0){ae.lightsInSolid=0;return}for(let bt=0;bt<ye;bt++){let Ct=Jt[bt];!(Ct.intensity>0)||!(Ct.radius>0)||ht(Ct.x,Ct.y)<128||(C++,st<0&&(st=bt),Q=Math.imul(Q^bt+1,16777619),Q=Math.imul(Q^Math.round(Ct.x),16777619),Q=Math.imul(Q^Math.round(Ct.y),16777619))}ae.lightsInSolid=C,C>0&&Q!==ct&&K.size<64&&ft(st),ct=Q}function ft(C){let Q=[],st=0;for(let bt=C;bt<ye;bt++){let Ct=Jt[bt];if(!(Ct.intensity>0)||!(Ct.radius>0))continue;let Xt=ht(Ct.x,Ct.y);if(Xt<128)continue;let pe=Ct.name||`${Ct.kind}@${Math.round(Ct.x)},${Math.round(Ct.y)}`;K.has(pe)||(K.add(pe),st++,Q.length<4&&Q.push(`${Ct.name?`"${Ct.name}"`:`#${bt}`} (${["plain","point","spark","glow"][Ct.kind]||"plain"} at ${Math.round(Ct.x)},${Math.round(Ct.y)}: layer "${lt.layer.name}", occ ${Xt}, z ${(lt.zb/255).toFixed(2)})`))}st!==0&&console.warn(`[renderer] ${st} light(s) sit INSIDE a play-plane occluder: ${Q.join(", ")}${st>Q.length?`, +${st-Q.length} more`:""}. Blocked in every direction, such a light shows a hard star-shaped core and leaves the wall round it dark. Back walls, panels and fixtures behind the actors take occ 0 \u2014 brush({ z: Z.WALL, occ: 0 }) before painting them (a parallax-1 layer starts at occ 255) \u2014 or move the light out of the solid (stats.lightsInSolid counts them).`)}let mt=!1;function wt(){if(mt||!L.palette)return;let C=L.lights,Q=L.grade;if(!(C&&C.dither>er.lights||Q&&Q.dither>er.grade))return;mt=!0;let st=l0(L);st&&console.warn(`[renderer] ${st}`)}let jt=!1;function nt(){let C=L.ambient?L.ambient.ceiling:void 0,Q=typeof C=="number"&&C>0?C:Qu,st=0;for(let Xt=0;Xt<ye;Xt++){let pe=Jt[Xt];if(!(pe.intensity>0)||!(pe.radius>0))continue;let ee=gi(pe.color)*pe.intensity;ee>st&&(st=ee)}let bt=gi(E.ambNear),Ct=gi(E.sunColor)+st;if(!(Ct>1e-4)||!(bt>Q*Ct*1.02)){ae.ambientCeiling=0;return}ae.ambientCeiling=Math.round(bt/Ct*100)/100,!(jt||!C)&&(jt=!0,console.warn(`[renderer] ambient ceiling: env.ambient.near (luma ${bt.toFixed(3)}) is ${Math.round(100*bt/Ct)} % of the key (sun + the strongest light, luma ${Ct.toFixed(3)}); past ${Math.round(Q*100)} % the lit and the shaded side sit under one stop apart and the scene reads flat. Lower ambient.near (0.05\u20130.3 of the key) or raise the key; shade keeps its form through ambient.form and the toe, not through more fill (stats.ambientCeiling).`))}let Pt=1,N=1,U=new Float64Array(4),ut=new Uint32Array(U.buffer),Dt=-1,Et=-1,_t=!1,Lt=!1,Rt=new Uint8Array(4),Bt=e.shaftMarch===!0,qt=!0,Qt=null,te=-1,se=!1,ne=8,Vt=!1,we=null,be=e.skyMap!==!1,ve=-1,Ee="",Ge=NaN,Ae=0,me=0,Ce=!1,Re=!1,Ht=new Int32Array(10),Le=new Int32Array(5),et=0,Ot=new Int32Array(4),Wt=Ua,Zt=vf({tier:()=>j,apply:(C,Q)=>$r(C,Q)}),Jt=[],he=[],ue=[],ye=0,Yt={gAlbedo:null,gAux:null,gMat:null,matOn:!1,matTab:null,sun:null,gi:null,giDir:null,shafts:null,giRange:0},$e=null,ce=-1;function mn(C){if($e===C&&ce===ms()||($e=C,ce=ms(),!sf()))return;let Q=C&&C.grade||ze,st=[];pt(Q.saturation,1)!==1&&st.push(`grade.saturation ${Q.saturation} shifts it (set 1, or paint the tone you want after the desaturation)`),pt(Q.shoulder,.6)<.999&&pt(Q.exposure,1)>1.5&&st.push(`grade.exposure ${Q.exposure} pushes it into the shoulder`),b.floatTargets||st.push("no float render targets: bloom may still land on it"),C&&C.palette&&pt(Q.dither,.03)>.2&&st.push("a wide grade.dither does not touch it, but a tone that is not a palette entry snaps to the nearest one"),st.length&&console.warn(`[renderer] an unlit material's fixed tone is not exact under this env: ${st.join("; ")}.`)}let Be,oe,Ut={gl:null,caps:null,width:r,height:s,viewWidth:n,viewHeight:a,pad:Dr,gAlbedo:null,gAux:null,scene:null,env:ze,time:0,dt:0,frame:0,camera:{x:0,y:0},cameraF:{x:0,y:0},quality:j,timer:null,lights:ue,sunTex:null,giTex:null,shaftsTex:null,fieldStatic:!1,sceneStatic:!1,sceneEmpty:!1,giFull:!1,guard:0,sceneWide:null,gAlbedoWide:null,skyMap:null},Te={gbuffer:0,extract:0,sun:0,gi:0,shafts:0,composite:0,fx:0,bloom:0,lut:0,ui:0,present:0,total:0},ae={frame:0,drawCalls:0,instances:0,batchInstances:0,fxInstances:0,uiInstances:0,lights:0,submitMs:Te,passMs:Te,gpuMs:null,giSkipped:"none",calibration:null,glErrors:0,contextLost:!1,scale:1,lutBuildMs:0,lightFreezes:0,lightFreezeCams:0,lightFreezeMs:0,restoreMs:[0,0],skyMap:{bakes:0,partial:0,views:0,done:0,ready:!1,tier:"",bytes:0},autoTier:"",gpuBytes:0,passesOff:[],points:0,pointCandidates:0,lightBudget:null,lightsInSolid:0,ambientCeiling:0,key:{sun:0,shadows:0,cast:0,cookie:0,drift:0,shafts:0,rim:0,farShadow:0,cloud:0,cookieFar:0}};function sn(){let C=ae.key,Q=L.sun||ze,st=Q.cookie||ze,bt=Q.cast||ze,Ct=L.shafts,Xt=Q.enabled!==!1&&gi(E.sunColor)>1e-4;C.sun=Xt?Math.round(gi(E.sunColor)*1e3)/1e3:0,C.shadows=Xt&&pt(Q.shadowLength,90)>0?Math.min(1,Math.max(0,pt(Q.shadowStrength,1))):0,C.cast=Xt&&bt.enabled!==!1&&pt(bt.dist,160)>0?1:0,C.cookie=Xt?Math.min(1,Math.max(0,pt(st.contrast,0))):0,C.drift=C.cookie>0?Math.abs(nr(L,pt(st.speed,0))):0,C.cloud=C.cookie>0&&st.kind==="cloud"?1:0,C.cookieFar=C.cookie>0?Math.min(1,Math.max(0,pt(st.far,0))):0,C.shafts=Ct&&typeof Ct=="object"&&Ct.enabled!==!1?Math.max(0,pt(Ct.intensity,.75)):0,C.rim=E.rimCol[3]>.5?E.rimP[2]>.5?3:E.rimK[2]>.5?2:1:0,C.farShadow=E.far2[0]}let An=new Set,Pn=new Set;function $n(C,Q=!1){if(C.pass=null,C.failed=!1,!(!Q&&!x(C.name)||!C.factory)){try{if(C.pass=C.factory(p,b,l),!C.pass||typeof C.pass.render!="function")throw new Error("factory did not return a pass");typeof C.pass.setQuality=="function"&&C.pass.setQuality(j)}catch(st){C.pass=null,C.failed=!0,console.warn(`[renderer] ${C.name} pass could not be created \u2014 using a neutral texture.`,st)}ie()}}function yn(){ae.passesOff.length=0;for(let C of["sun","gi","shafts","bloom"])(!A[C].pass||A[C].failed||vt.has(C))&&ae.passesOff.push(C)}function _n(){let C=A.gi.pass;C&&!A.gi.failed&&typeof C.resetHistory=="function"&&C.resetHistory();let Q=A.bloom.pass;Q&&!A.bloom.failed&&typeof Q.resetHistory=="function"&&Q.resetHistory(),Dt=-1,Et=-1}function un(){p.bindFramebuffer(p.FRAMEBUFFER,null),p.readPixels(0,0,1,1,p.RGBA,p.UNSIGNED_BYTE,Rt)}function ta(C){wn._frame(),wn._frame(),un();let Q=performance.now();for(let bt=0;bt<C;bt++)wn._frame();un();let st=performance.now();return un(),(st-Q-(performance.now()-st))/C}function Cn(C){j=C,Ut.quality=C;for(let bt of["sun","gi","shafts","bloom"]){let Ct=A[bt];if(Ct.pass&&!Ct.failed&&typeof Ct.pass.setQuality=="function")try{Ct.pass.setQuality(C)}catch(Xt){console.warn(`[renderer] ${bt}.setQuality failed`,Xt)}}let Q=A.gi.pass;!(C!=="low"&&Q&&!A.gi.failed&&(typeof Q.wantsGuard!="function"||Q.wantsGuard(C)))&&!rt&&_&&(_.freeWide(),dt&&(dt.dispose(),dt=null)),Dt=-1,Et=-1,Vt=!1}function $r(C,Q){if(Cn(C),ae.autoTier=C,typeof wn.onAutoQuality=="function")try{wn.onAutoQuality(C,Q)}catch(st){console.warn("[renderer] onAutoQuality threw",st)}}function Tr(){!Zt.on||_t||Zt.frame(performance.now())}function lo(C){Zt.on&&Zt.hold(C,performance.now())}function Wn(){Zt.on&&Zt.newScene(performance.now())}function ia(){if(se)return!0;if(le!==-1&&L===Qt&&N===te&&(ae.frame&15)!==0)return!1;Qt=L,te=N;let C=Ne();return C===le?!1:(le=C,!0)}function Xe(){let C=St?performance.now():0,Q=e1(ne)===!0;if(se=Q,!Q){let st=A.shafts.pass;if(st&&!A.shafts.failed&&typeof st.freezeRelease=="function")try{st.freezeRelease()}catch{}}St&&(ae.lightFreezeMs=performance.now()-C),lo(8),Vt=!1}let Se=96,Ie=1,S=24,D=96;function it(){let C=null;for(let Q=0;Q<X.length;Q++){let st=X[Q],bt=st&&st.parallax;st&&(!bt||bt[0]===1&&bt[1]===1)&&(!C||st.name==="play")&&(C=st)}return C&&(C.width|0)>0&&(C.height|0)>0?C:null}function yt(){let C=L.gi||ze;return Math.round((pt(C.skyBelow,1)*7.9+pt(C.solidDepth,4)*.61+pt(C.sceneScale,1)*2.11+at*.0131)*1e3)|0}function gt(C,Q,st,bt){let Ct=Ht[2],Xt=Ht[3],pe=0,ee=0,Tt=Ct,_e=Xt;st>0&&bt>0&&(pe=Math.max(0,Math.floor(C)),ee=Math.max(0,Math.floor(Q)),Tt=Math.min(Ct,Math.ceil(C+st)),_e=Math.min(Xt,Math.ceil(Q+bt))),Le[4]&&(pe=Math.min(pe,Le[0]),ee=Math.min(ee,Le[1]),Tt=Math.max(Tt,Le[2]),_e=Math.max(_e,Le[3])),Le[0]=pe,Le[1]=ee,Le[2]=Tt,Le[3]=_e,Le[4]=1,et=ae.frame}function Ft(C,Q=!1){let st=A.gi.pass,bt=we,Ct=be&&!!bt&&bt.ok&&!!st&&!A.gi.failed&&!vt.has("gi")&&typeof st.bakeSky=="function";if(!Ct||j==="low"||_.pending>0){if(!Ct&&bt&&(bt.map||bt.building))bt.cancel(),bt.release(),ve=-1,me=0,Ae=0,Ce=!1;else if(bt&&bt.building&&j==="low"&&(bt.cancel(),ve=-1,Ae=me,Ce=!1,Re=!1,st&&typeof st.bakeSky=="function"))try{st.bakeSky(null)}catch{}Ut.skyMap=null,ae.skyMap.ready=!1;return}let Xt=bt,pe=(L.gi||ze).sky;if(!Xt.building&&!(pe&&(pe[0]>0||pe[1]>0||pe[2]>0))){Ut.skyMap=null,ae.skyMap.ready=!1;return}if(ve!==N||me>0&&Ae>=me&&(Ge!==yt()||Wt.indexOf(j)>Wt.indexOf(Ee))){let ee=ve!==N;ve=N,Le[4]=0;let Tt=it();if(Xt.cancel(),me=0,Ae=0,Ce=!1,Re=!1,!Tt||!Xt.begin(Tt.x|0,Tt.y|0,Tt.width|0,Tt.height|0,null,!ee))Xt.release();else{let _e=Tt.width|0,Pe=Tt.height|0,gn=Math.max(0,_e-n),Oe=Math.max(0,Pe-a),vn=gn>0?Math.ceil(gn/(n-Se))+1:1,ge=Oe>0?Math.ceil(Oe/(a-Se))+1:1;Ht[0]=Tt.x|0,Ht[1]=Tt.y|0,Ht[2]=_e,Ht[3]=Pe,Ht[4]=vn,Ht[5]=ge,Ht[6]=vn>1?Math.max(1,Math.round(n-gn/(vn-1))):1,Ht[7]=ge>1?Math.max(1,Math.round(a-Oe/(ge-1))):1,me=vn*ge,Ce=ee,Ee=j,Ge=yt(),ae.skyMap.bakes++,ae.skyMap.views=me,ae.skyMap.tier=j}}else Le[4]&&me>0&&Ae>=me&&(C||ae.frame-et>=S)&&(Le[4]=0,Xt.begin(Ht[0],Ht[1],Ht[2],Ht[3],null,!0)&&(Ae=0,Re=!1,Ee=j,ae.skyMap.partial++));if(Ae<me&&Xt.building&&(C||!Q)){let ee=Ht[4],Tt=Ht[5],_e=Math.max(0,Ht[2]-n),Pe=Math.max(0,Ht[3]-a),gn=typeof st.wantsGuard!="function"||st.wantsGuard(j)?at:0,Oe=E.camF[0],vn=E.camF[1],ge=E.camI[0],Un=E.camI[1],pn=E.gain[0],cn=E.gain[1];E.gain[0]=0,E.gain[1]=0;let Ln=C?me:Ie,pa=!0;try{for(;Ae<me&&Ln>0;){let $o=Ae%ee,Ol=Ae/ee|0,xa=Ht[0]+(ee>1?Math.round($o*_e/(ee-1)):0),or=Ht[1]+(Tt>1?Math.round(Ol*Pe/(Tt-1)):0);if(Ae++,Re){let ya=xa-Ht[0],Ma=or-Ht[1];if(ya>=Ot[0]+Ot[2]||ya+n<=Ot[0]||Ma>=Ot[1]+Ot[3]||Ma+a<=Ot[1])continue}if(Ln--,E.camF[0]=xa,E.camF[1]=or,E.camI[0]=xa,E.camI[1]=or,_.render(E,null),gn>0){_.renderWide(E,null,gn);let ya=_.wideTarget;(!dt||dt.target.width!==r+2*gn)&&(dt&&dt.dispose(),dt=zs(p,b,{width:r+2*gn,height:s+2*gn})),dt.render(ya.tex[0],ya.tex[1],E,he,0,gn),G.copyFrom(dt.target,gn),Ut.sceneWide=dt.texture,Ut.gAlbedoWide=ya.tex[0],Ut.guard=gn}else G.render(_.albedo,_.aux,E,he,0),Ut.sceneWide=null,Ut.gAlbedoWide=null,Ut.guard=0;Ut.gAlbedo=_.albedo,Ut.gAux=_.aux,Ut.scene=G.texture,Ut.env=L,Ut.camera.x=xa,Ut.camera.y=or,Ut.cameraF.x=xa,Ut.cameraF.y=or,Ut.quality=j;let Vn=st.bakeSky(Ut);if(!Vn){pa=!1;break}Xt.add(Vn.tex,Vn.dir,xa,or,Ht[6],Ht[7]),ae.skyMap.done=Ae}}catch($o){pa=!1,console.warn("[renderer] sky map bake failed \u2014 the GI pass traces the sky per frame.",$o)}if(E.gain[0]=pn,E.gain[1]=cn,E.camF[0]=Oe,E.camF[1]=vn,E.camI[0]=ge,E.camI[1]=Un,Ut.camera.x=ge,Ut.camera.y=Un,Ut.cameraF.x=Oe,Ut.cameraF.y=vn,ie(),!pa)Xt.cancel(),Ce&&Xt.release(),Ae=me,Ce=!1,Re=!1,be=!1;else if(Ae>=me){Xt.finish(),Ce=!1,Re=!1;try{st.bakeSky(null)}catch{}}Dt=-1,Et=-1,lo(4),Vt=!1}Ut.skyMap=Xt.map,ae.skyMap.ready=!!Ut.skyMap,ae.skyMap.bytes=Xt.bytes}function re(){let C=Kc(t);p=C.gl,b=C.caps,Ut.gl=p,Ut.caps=b,ef(p,f),J=an(p,{width:1,height:1,data:new Uint8Array([255,255,255,255])}),V=an(p,{width:1,height:1,data:new Uint8Array([0,0,0,255])}),_=Rf(p,b,l),G=zs(p,b,l),dt=null,we=null;try{we=ju(p,b,l,{pad:Dr})}catch(st){console.warn("[renderer] sky map unavailable \u2014 the GI pass traces the sky per frame.",st)}ve=-1,me=0,Ae=0,Ce=!1,Re=!1,Le[4]=0,Ut.skyMap=null,I=Bf(p,b,l),B=ou(p,b,l),H=hu(p,{width:n,height:a},l),Z=null,g.init(p),T.init(p,l),R.init(p),$n(A.sun),$n(A.gi),$n(A.shafts),$n(A.bloom),yn(),q=e.gpuTiming&&b.timerExt?nf(p,b):null,ae.gpuMs=q?q.results:null;let Q=typeof wn.onContextRestored=="function";_.setLayers(X,Q?{...kt||ze,restore:!0}:kt),E.cls=_.classes,le=-1,N++,E.frz[2]=0,E.frzTex=null,Pt++,Dt=-1,Et=-1,Yt.gAlbedo=_.albedo,Yt.gAux=_.aux,Yt.gMat=_.mat,Yt.sun=J,Yt.gi=V,Yt.giDir=null,Yt.shafts=V,Be=V,oe=I.texture,Mt=!1,ie()}function ie(){p.disable(p.BLEND),p.disable(p.DEPTH_TEST),p.disable(p.SCISSOR_TEST),p.disable(p.CULL_FACE),p.disable(p.STENCIL_TEST),p.depthMask(!1),p.colorMask(!0,!0,!0,!0),p.bindVertexArray(null),p.activeTexture(p.TEXTURE0)}let le=-1,en=96,ln=1,Mn=1,Sr=[.45,.95],We=new Float64Array(1),sa=new Uint32Array(We.buffer),Kt=(C,Q)=>(We[0]=typeof Q=="number"?Q:Q===!1?-1:Q==null?-2:1,Math.imul(Math.imul(C^sa[0],16777619)^sa[1],16777619));function Ne(){let C=L.shafts||ze,Q=C.source||L.sky&&L.sky.glow||ze,st=C.streak||ze,bt=L.well||ze,Ct=C.sources&&C.sources[0]||ze,Xt=C.dir||L.sun&&L.sun.dir||ze,pe=C.origin||ze,ee=C.color||ze,Tt=2166136261^N;Tt=Kt(Tt,C.enabled),Tt=Kt(Tt,C.intensity),Tt=Kt(Tt,C.decay),Tt=Kt(Tt,C.density),Tt=Kt(Tt,C.zNear),Tt=Kt(Tt,C.zFar),Tt=Kt(Tt,C.zFrame),Tt=Kt(Tt,C.occlusion),Tt=Kt(Tt,C.midOcclusion),Tt=Kt(Tt,C.softness),Tt=Kt(Tt,C.sourceDepth),Tt=Kt(Tt,C.farGain),Tt=Kt(Tt,C.glowWeight),Tt=Kt(Tt,C.skyLum),Tt=Kt(Tt,C.noise),Tt=Kt(Tt,C.mode==="radial"?1:0),Tt=Kt(Tt,Q.x),Tt=Kt(Tt,Q.y),Tt=Kt(Tt,Q.radius),Tt=Kt(Tt,Q.radiusY),Tt=Kt(Tt,Q.power),Tt=Kt(Tt,Ct.worldX),Tt=Kt(Tt,Ct.x),Tt=Kt(Tt,Ct.y),Tt=Kt(Tt,Ct.radius),Tt=Kt(Tt,Ct.radiusY),Tt=Kt(Tt,Ct.weight),Tt=Kt(Tt,bt.x),Tt=Kt(Tt,bt.y),Tt=Kt(Tt,bt.parallax),Tt=Kt(Tt,Ct.worldY),Tt=Kt(Tt,Xt[0]),Tt=Kt(Tt,Xt[1]),Tt=Kt(Tt,pe[0]),Tt=Kt(Tt,pe[1]),Tt=Kt(Tt,ee[0]),Tt=Kt(Tt,ee[1]),Tt=Kt(Tt,ee[2]),Tt=Kt(Tt,st.scale),Tt=Kt(Tt,st.count),Tt=Kt(Tt,st.contrast),Tt=Kt(Tt,C.peak),Tt=Kt(Tt,C.peakNear),Tt=Kt(Tt,(C.peakRange||ze)[0]),Tt=Kt(Tt,(C.peakRange||ze)[1]);let _e=C.sources&&C.sources[1]||ze;return Tt=Kt(Tt,_e.worldX),Tt=Kt(Tt,_e.worldY),Tt=Kt(Tt,_e.x),Tt=Kt(Tt,_e.y),Tt=Kt(Tt,_e.radius),Tt=Kt(Tt,_e.radiusY),Tt=Kt(Tt,_e.weight),Tt>>>0}let Ze=null,Ia=!1,ea=-1,hn=-1,He=-1,Tn=0,Hn=-1,Ta=(C,Q)=>{let st=[];for(let bt=0;bt<C;bt+=Q)st.push(bt);return st.push(C),st},co=(C,Q)=>Math.round(C*Q)>>1;function e1(C){let Q=_.classes,st=A.shafts,bt=st.pass,Ct=Tn>0&&Hn===N;if(Tn>0&&Tn--,Ia||(He=N),Ze&&(Ze.epoch!==N||Ze.pass!==bt)&&(Ze=null,le=Ne(),Qt=L,te=N),!bt||st.failed||vt.has("shafts")||Q.far<0||!bt.canFreeze||!(Q.farPar[0]>0)||!(Q.farPar[1]>0)){Ze=null,ea=N,E.frz[2]=0,E.frzTex=null,E.frzBand.fill(0);return}let Xt=Ze;if(!Xt){let Vn=Q.farPar[0],ya=Q.farPar[1],Ma=bt.outWidth,Bn=bt.outHeight,ir=Math.max(1,Math.round(2/Vn)),sr=Math.max(1,Math.round(2/ya)),rs=Math.floor(Q.camRange[0]/ir),os=Math.floor(Q.camRange[1]/sr),Pc=rs>0&&os>0,o1=Math.max(1,Math.ceil((rs+1)/(Pc?16:en))),i1=Math.max(1,Math.ceil((os+1)/(Pc?10:en))),Cc=[];for(let uo=0;uo<Q.count;uo++)(uo===Q.world||Q.kind[uo]===1&&Q.z[uo]>i.bgStart-.02)&&Cc.push(uo);Xt={epoch:N,pass:bt,ow:Ma,oh:Bn,bx:ir,by:sr,lx:Ta(rs,o1),ly:Ta(os,i1),ids:Cc,camX1:rs*ir,camY1:os*sr,ys:[],at:0,slices:0,tier:j},hn!==N&&(E.frz[2]=0,E.frzTex=null,E.frzBand.fill(0))}let{ow:pe,oh:ee,bx:Tt,by:_e,lx:Pe,ly:gn,ids:Oe,camX1:vn,camY1:ge}=Xt,Un=Pe.length*gn.length,cn=!(C>0)||Ia||Lt||_t||!Ct?Un:Math.min(Un,Xt.at+(C|0)),Ln=E.camF[0],pa=E.camF[1],$o=E.camI[0],Ol=E.camI[1],xa=!0,or=!1;try{for(Ze||(Xt.ys=bt.freezeBegin(Oe.map(Vn=>({w:pe+co(vn,Q.px[Vn]),h:ee+co(ge,Q.py[Vn])}))),Ze=Xt);Xt.at<cn&&xa;Xt.at++){let Vn=Xt.at%Pe.length,ya=Xt.at/Pe.length|0,Ma=Pe[Vn]*Tt,Bn=gn[ya]*_e;if(E.camF[0]=Ma,E.camF[1]=Bn,E.camI[0]=Ma,E.camI[1]=Bn,_.render(E,null),Ut.gAlbedo=_.albedo,Ut.gAux=_.aux,Ut.env=L,Ut.time=0,Ut.dt=0,Ut.camera.x=Ma,Ut.camera.y=Bn,Ut.cameraF.x=Ma,Ut.cameraF.y=Bn,Ut.quality=Xt.tier,!(bt.render(Ut)instanceof WebGLTexture)){xa=!1;break}for(let sr=0;sr<Oe.length;sr++)bt.freezeAdd(sr,co(Ma,Q.px[Oe[sr]]),co(Bn,Q.py[Oe[sr]]));Xt.at===0&&Ut.shaftBeam&&E.frzBeam.set(Ut.shaftBeam)}if(Xt.slices++,xa&&Xt.at>=Un){let Vn=L.shafts||ze,ya=[];for(let Bn=0;Bn<Oe.length;Bn++)ya.push(Oe[Bn]===Q.far?pt(Vn.peak,ln):pt(Vn.peakNear,Mn));let Ma=Vn.peakRange||ze;bt.freezeEnd(ya,pt(Ma[0],Sr[0]),pt(Ma[1],Sr[1])),E.frzBand.fill(0);for(let Bn=0;Bn<Oe.length;Bn++){let ir=Oe[Bn]*4;E.frzBand[ir]=Xt.ys[Bn],E.frzBand[ir+1]=pe+co(vn,Q.px[Oe[Bn]]),E.frzBand[ir+2]=ee+co(ge,Q.py[Oe[Bn]]),E.frzBand[ir+3]=1}or=!0}}catch(Vn){xa=!1,console.warn("[renderer] light freeze failed \u2014 the shafts pass runs per frame.",Vn)}if(E.camF[0]=Ln,E.camF[1]=pa,E.camI[0]=$o,E.camI[1]=Ol,Ut.quality=j,ie(),xa&&!or)return!0;if(Ze=null,ea=N,!xa||!bt.frozenTexture){E.frz[2]=0,E.frzTex=null,E.frzBand.fill(0);return}E.frzTex=bt.frozenTexture,E.frz[0]=1/bt.frozenWidth,E.frz[1]=1/bt.frozenHeight,E.frz[2]=1,hn=N,ae.lightFreezes++,ae.lightFreezeCams=Un}let xl=-1,Er=null,Qi=null,Wr=0,Ji=0,ts=0,es=0,Sc=-1,yl=0,ns=!1,Ml="",Ec=12,Bo=64,Sa=new Int32Array(Ec*4),Za=0,na=new Int32Array(Bo*4),fo=new Int32Array(Bo*4),jo=new Int32Array(Bo*4),zr=new Float32Array(Bo*4),wl=0;function zc(){Xo=wl;for(let C=0;C<Xo;C++){let Q=C*4,st=Math.floor(zr[Q]-ts),bt=Math.floor(zr[Q+1]-es);na[Q]=st,na[Q+1]=bt,na[Q+2]=Math.ceil(zr[Q]+zr[Q+2]-ts)-st,na[Q+3]=Math.ceil(zr[Q+1]+zr[Q+3]-es)-bt}}let Xo=0,gl=0;function n1(C,Q,st,bt,Ct){if(yl++,C!==Ml||Za<0)return;if(Za>=Ec){Za=-1;return}let Xt=Za*4;Sa[Xt]=Q|0,Sa[Xt+1]=st|0,Sa[Xt+2]=bt|0,Sa[Xt+3]=Ct|0,Za++}function Fc(C,Q,st,bt,Ct){let Xt=Er,pe=C.albedo,ee=C.aux,Tt=Math.max(0,Q),_e=Math.max(0,st),Pe=Math.min(Wr,Q+bt),gn=Math.min(Ji,st+Ct);for(let Oe=_e;Oe<gn;Oe++)for(let vn=Tt,ge=(Oe*Wr+Tt)*4,Un=(Oe*Wr+Tt)*2;vn<Pe;vn++,ge+=4,Un+=2)Xt[Un]=ee[ge],Xt[Un+1]=pe[ge+3]}function Lc(C){let Q=Er;for(let st=0;st<Xo;st++){let bt=st*4,Ct=Math.max(0,na[bt]),Xt=Math.max(0,na[bt+1]),pe=Math.min(Wr,na[bt]+na[bt+2]),ee=Math.min(Ji,na[bt+1]+na[bt+3]);for(let Tt=Xt;Tt<ee;Tt++)for(let _e=Ct,Pe=(Tt*Wr+Ct)*2;_e<pe;_e++,Pe+=2)Q[Pe]=C,Q[Pe+1]=255}fo.set(na),gl=Xo}function a1(){let C=A.sun,Q=C.pass;if(!Q||C.failed||typeof Q.setCasterMap!="function")return;let st=it(),bt=st&&st.albedo&&st.aux?st:null,Ct=bt?bt.width|0:0,Xt=bt?bt.height|0:0,pe=Pt-Sc,ee=yl,Tt=ns;if(Sc=Pt,yl=0,ns=!1,!bt||!(Ct>0&&Xt>0)||bt.albedo.length<Ct*Xt*4||bt.aux.length<Ct*Xt*4){Q.setCasterMap(null),Qi=null,Za=0,Ml="",gl=0;return}let _e=Ct*Xt,Pe=typeof Q.objZByte=="number"?Q.objZByte:108,gn=Qi===bt.albedo&&Wr===Ct&&Ji===Xt&&!!Er&&Za>=0&&pe===ee&&typeof Q.updateCasterMap=="function"&&Q.hasCasterMap;try{if(gn){let Oe=Er;for(let ge=0;ge<Za;ge++)Fc(bt,Sa[ge*4],Sa[ge*4+1],Sa[ge*4+2],Sa[ge*4+3]);let vn=Tt?gl:0;for(let ge=0;ge<vn;ge++)Fc(bt,fo[ge*4],fo[ge*4+1],fo[ge*4+2],fo[ge*4+3]);jo.set(fo),Tt&&zc(),Lc(Pe);for(let ge=0;ge<Za;ge++)Q.updateCasterMap(Oe,Ct,Sa[ge*4],Sa[ge*4+1],Sa[ge*4+2],Sa[ge*4+3]);for(let ge=0;ge<vn;ge++)Q.updateCasterMap(Oe,Ct,jo[ge*4],jo[ge*4+1],jo[ge*4+2],jo[ge*4+3]);if(Tt)for(let ge=0;ge<Xo;ge++)Q.updateCasterMap(Oe,Ct,na[ge*4],na[ge*4+1],na[ge*4+2],na[ge*4+3])}else{(!Er||Er.length<_e*2)&&(Er=new Uint8Array(_e*2)),Wr=Ct,Ji=Xt,ts=bt.x||0,es=bt.y||0,Qi=bt.albedo,Ml=bt.name||"";let Oe=bt.albedo,vn=bt.aux,ge=Er;for(let Un=0,pn=0,cn=0;Un<_e;Un++,pn+=4,cn+=2)ge[cn]=vn[pn],ge[cn+1]=Oe[pn+3];zc(),Lc(Pe),Q.setCasterMap(ge,Ct,Xt,ts,es)}}catch(Oe){console.warn("[renderer] world-space shadow mask failed \u2014 the sun pass marches the screen.",Oe);try{Q.setCasterMap(null)}catch{}Qi=null}Za=0,ie()}let bl=["gbuffer","extract","sun","gi","shafts","composite","fx","bloom","lut","ui","present"],_l=0,vl=1,kl=2,Al=3,Tl=4,Sl=5,El=6,zl=7,Fl=8,Ll=9,Rl=10,Ea=new Float64Array(bl.length),qo=!1,Il=16;function Oa(C){q&&q.begin(bl[C]),qo&&(P[F]=performance.now())}function Na(C){if(qo&&(Ea[C]=performance.now()-P[F]),q&&q.end(),w){let Q=p.getError();Q!==p.NO_ERROR&&Q!==p.CONTEXT_LOST_WEBGL&&(ae.glErrors++,An.has(C)||(An.add(C),console.error(`[renderer] GL error 0x${Q.toString(16)} after pass "${bl[C]}"`)))}}function as(C,Q){let st=C.white?J:V;if(!C.pass||C.failed||vt.has(C.name))return st;let bt=st;try{let Ct=Q?C.pass.render(Ut,Q):C.pass.render(Ut);if(!(Ct instanceof WebGLTexture))throw new Error("render() did not return a WebGLTexture");bt=Ct}catch(Ct){C.failed=!0,yn(),console.warn(`[renderer] ${C.name} pass failed \u2014 disabled, using a neutral texture.`,Ct)}return ie(),bt}let Go=null;if(d&&typeof ResizeObserver<"u"){Go=new ResizeObserver(C=>{let Q=C[C.length-1],st=Q.devicePixelContentBoxSize;if(st&&st[0])At=st[0].inlineSize,tt=st[0].blockSize;else{let bt=window.devicePixelRatio||1,Ct=Q.contentBoxSize&&Q.contentBoxSize[0];At=Math.round((Ct?Ct.inlineSize:Q.contentRect.width)*bt),tt=Math.round((Ct?Ct.blockSize:Q.contentRect.height)*bt)}});try{Go.observe(t,{box:"device-pixel-content-box"})}catch{Go.observe(t)}}function r1(){if(!d)return;let C=At,Q=tt;if(!(C>0&&Q>0)){let st=typeof window<"u"&&window.devicePixelRatio||1;C=Math.round((t.clientWidth||0)*st),Q=Math.round((t.clientHeight||0)*st)}C>0&&Q>0&&(t.width!==C||t.height!==Q)&&(t.width=C,t.height=Q)}let Rc=C=>{C.preventDefault(),rt=!0,ae.contextLost=!0,$=!1},Ic=()=>{try{let C=performance.now();re(),rt=!1,ae.contextLost=!1;let Q=performance.now();typeof wn.onContextRestored=="function"&&wn.onContextRestored(),ae.restoreMs[0]=Q-C,ae.restoreMs[1]=performance.now()-Q}catch(C){console.error("[renderer] could not rebuild GL resources after context restore",C)}};t.addEventListener("webglcontextlost",Rc),t.addEventListener("webglcontextrestored",Ic);function Oc(C,Q){let st=_.classes;switch(C){case"final":return B.render(oe,Be,Yt.gAux,E,st,!0,Q,Yt.gAlbedo);case"prelut":return B.render(oe,Be,Yt.gAux,E,st,!1,Q,Yt.gAlbedo);case"albedo":case"depth":case"normal":case"emissive":case"occluder":return B.renderDebug(C,Yt.gAlbedo,Yt.gAux,Yt.gAlbedo,st,1,Q);case"scene":return B.renderDebug("scene",Yt.gAlbedo,Yt.gAux,G.texture,st,1,Q);case"sun":return B.renderDebug("sun",Yt.gAlbedo,Yt.gAux,Yt.sun,st,1,Q);case"shadow":return B.renderDebug("shadow",Yt.gAlbedo,Yt.gAux,Yt.sun,st,1,Q);case"material":case"occlusion":return B.renderDebug(C,Yt.gAlbedo,Yt.gAux,Yt.gMat,st,1,Q);case"gi":return B.renderDebug("gi",Yt.gAlbedo,Yt.gAux,Yt.gi,st,2,Q);case"shafts":return B.renderDebug("shafts",Yt.gAlbedo,Yt.gAux,Yt.shafts,st,2,Q);case"bloom":return B.renderDebug("linear",Yt.gAlbedo,Yt.gAux,Be,st,1,Q);case"hdr":return B.renderDebug("linear",Yt.gAlbedo,Yt.gAux,oe,st,1,Q);case"fog":case"light":case"lightstops":case"haze":{let bt=I.render(Yt,E,C==="fog"?di.fog:C==="haze"?di.haze:di.light,I.scratch);return C==="light"?B.renderDebug("lightHatch",Yt.gAlbedo,Yt.gAux,bt,st,.5,Q):C==="lightstops"?B.renderDebug("lightStops",Yt.gAlbedo,Yt.gAux,bt,st,1,Q):B.renderDebug("linear",Yt.gAlbedo,Yt.gAux,bt,st,C==="haze"?2:1,Q)}default:return Pn.has(C)||(Pn.add(C),console.warn(`[renderer] unknown debugView "${C}" \u2014 showing final`)),B.render(oe,Be,Yt.gAux,E,st,!0,Q,Yt.gAlbedo)}}let Nc=C=>C==="final"||C==="prelut"||!Ku.includes(C),Dc=null,wn={canvas:t,get gl(){return p},get caps(){return b},width:n,height:a,bufWidth:r,bufHeight:s,depth:i,batch:g,fx:T,ui:R,debugView:"final",stats:ae,ctx:Ut,camera:{x:0,y:0},time:0,get quality(){return j},get layout(){return H.layout},setEnvironment(C){L=C||ze},get environment(){return L},frameLights(){let C=["pool","point","spark","glow"],Q=[];for(let st=0;st<ye;st++){let bt=Jt[st];Q.push({name:bt.name,x:bt.x,y:bt.y,radius:bt.radius,kind:C[bt.kind]||"pool",intensity:bt.intensity,color:[bt.color[0],bt.color[1],bt.color[2]]})}return Q},setLayers(C,Q){X=C||[],kt=Q,xt.length=0,K.clear(),ct=0,jt=!1;let st=E.playExt;st[0]=st[1]=Pr,st[2]=st[3]=-Pr;for(let Xt of X){let pe=Xt&&Xt.parallax,ee=Xt?Xt.width|0:0,Tt=Xt?Xt.height|0:0;if(!Xt||pe&&(pe[0]!==1||pe[1]!==1)||ee<=0||Tt<=0)continue;let _e=Xt.x|0,Pe=Xt.y|0;_e<st[0]&&(st[0]=_e),Pe<st[1]&&(st[1]=Pe),_e+ee-1>st[2]&&(st[2]=_e+ee-1),Pe+Tt-1>st[3]&&(st[3]=Pe+Tt-1)}st[2]<st[0]&&(st[0]=st[1]=-Pr,st[2]=st[3]=Pr);for(let Xt of X)!Xt||!Xt.aux||!Xt.albedo||!Xt.parallax||Xt.parallax[0]!==1||Xt.parallax[1]!==1||Q&&Q.keep&&Q.keep.indexOf(Xt.name)<0||xt.push(Xt);let bt=Q&&Q.keep?Q.keep:null,Ct=X.length!==$t.length;for(let Xt=0;Xt<X.length&&!Ct;Xt++){let pe=X[Xt],ee=$t[Xt];(!pe||pe!==ee&&pe.albedo!==ee)&&(Ct=!0)}$t.length=0;for(let Xt=0;Xt<X.length;Xt++){let pe=X[Xt];$t.push(pe?!bt||bt.indexOf(pe.name)>=0?pe.albedo:pe:null)}rt||_.setLayers(X,Q),Pt++,Ct&&(N++,E.darkEnv=null),Ct?(_n(),Wn()):gt(0,0,0,0),Vt=!1},get layersPending(){return rt?0:_.pending},get layerStats(){return _.stats},updateLayerRect(C,Q,st,bt,Ct){if(rt)return!1;n1(C,Q,st,bt,Ct);let Xt=it();return Xt&&Xt.name===C&&gt(Q,st,bt,Ct),Pt++,_.updateLayerRect(C,Q,st,bt,Ct)},setScreenShake(C,Q){zt[0]=+C||0,zt[1]=+Q||0},setZoom(C,Q,st){H.setZoom(C,Q,st)},get zoom(){return H.zoom},setDarkMap(C,Q,st,bt){let Ct=E.darkMap;if(C|=0,Q|=0,!st||!(C>0&&Q>0)||st.length<C*Q)return wn.clearDarkMap(),!1;let Xt=C*Q,pe=0;for(let ee=0;ee<Xt;ee++)pe+=st[ee];return Ct.cols=C,Ct.rows=Q,Ct.data=st,Ct.x=bt?pt(bt.x,0):0,Ct.y=bt?pt(bt.y,0):0,Ct.tile=bt?Math.max(1,pt(bt.tile,8)):8,Ct.mean=pe/(255*Xt),Ct.on=!0,Ct.version++,Vt=!1,!0},clearDarkMap(){let C=E.darkMap;!C.on&&!C.data||(C.on=!1,C.data=null,C.mean=1,C.version++,Vt=!1)},get darkMap(){return E.darkMap.on?E.darkMap:null},setCasterRects(C,Q){let st=C?Math.max(0,Math.min(Bo,Math.min(Q===void 0?1/0:Q|0,C.length/4|0))):0,bt=st===wl;for(let Ct=0;Ct<st*4&&bt;Ct++)zr[Ct]!==Math.fround(+C[Ct])&&(bt=!1);if(bt)return st;for(let Ct=0;Ct<st*4;Ct++)zr[Ct]=+C[Ct];return wl=st,ns=!0,Vt=!1,st},onContextRestored:null,begin(C,Q){E.camF[0]=+C.x||0,E.camF[1]=+C.y||0,E.camI[0]=Math.floor(E.camF[0]),E.camI[1]=Math.floor(E.camF[1]),P[k]=P[Y],P[Y]=Q!==void 0?Q:(performance.now()-Nt)/1e3,E.time[0]=P[Y],wn.camera.x=E.camF[0],wn.camera.y=E.camF[1],wn.time=P[Y],Ut.camera.x=E.camI[0],Ut.camera.y=E.camI[1],Ut.cameraF.x=E.camF[0],Ut.cameraF.y=E.camF[1],Ut.time=P[Y],Ut.dt=P[Y]-P[k],g.clear().resetStyle(),T.clear().resetStyle(),R.clear(),ye=0,$=!0},addLight(C){if(ye>=Es)return;let Q=Jt[ye];Q||(Q=Jt[ye]={x:0,y:0,color:new Float32Array(3),intensity:1,radius:64,kind:0,soft:!1,aspect:1,gi:1,important:!1,name:""},he[ye]={x:0,y:0,color:Q.color,intensity:1,radius:64,kind:0,soft:!1,aspect:1,gi:1,important:!1,name:""}),Q.important=!!C.important,Q.name=typeof C.name=="string"?C.name:"",Q.x=C.x,Q.y=C.y,Q.intensity=pt(C.intensity,1),Q.radius=pt(C.radius,64*Ve(n,a)),Q.soft=!!C.soft,Q.aspect=Math.min(8,Math.max(.125,pt(C.aspect,1))),Q.gi=Math.min(4,Math.max(0,pt(C.gi,1)));let st=C.kind;Q.kind=st==="point"||st===1?1:st==="spark"||st===2?2:st==="glow"||st===3?3:0,Nn(Q.color,C.color,1,1,1),ye++},end(){if(!$||rt||p.isContextLost()){$=!1;return}$=!1,Vt=!1,wn._frame(),Tr()},_frame(){qo=St&&(Il<=1||ae.frame%Il===0),qo&&(P[O]=performance.now());let C=E.camI[0],Q=E.camI[1];r1(),Ds(L,E,Ut,n,a),ie();let st=0,bt=!1;_.pending===0?(ia()&&(Xe(),bt=!0),xl!==Pt&&(bt=!0),(xl!==Pt||ns)&&(xl=Pt,a1())):(E.frz[2]=0,le=-1),Ft(Lt||_t,bt),Oa(_l),st+=_.render(E,g),Na(_l);for(let pn=0;pn<ye;pn++){let cn=Jt[pn],Ln=he[pn];Ln.x=cn.x-C+Dr,Ln.y=cn.y-Q+Dr,Ln.intensity=cn.intensity,Ln.radius=cn.radius,Ln.kind=cn.kind,Ln.soft=cn.soft,Ln.aspect=cn.aspect,Ln.gi=cn.gi,Ln.important=cn.important,Ln.name=cn.name}for(ot(),nt(),wt(),sn(),ue.length>ye&&(ue.length=ye);ue.length<ye;)ue.push(he[ue.length]);Oa(vl);let Ct=!!A.gi.pass&&!A.gi.failed&&!vt.has("gi"),Xt=Ct&&j!=="low"&&(typeof A.gi.pass.wantsGuard!="function"||A.gi.pass.wantsGuard(j))?at:0,pe=0;if(Xt>0){st+=_.renderWide(E,g,Xt);let pn=_.wideTarget;(!dt||dt.target.width!==r+2*Xt)&&(dt&&dt.dispose(),dt=zs(p,b,{width:r+2*Xt,height:s+2*Xt})),st+=dt.render(pn.tex[0],pn.tex[1],E,he,ye,Xt),G.copyFrom(dt.target,Xt),pe=dt.lightsDrawn,Ut.sceneWide=dt.texture,Ut.gAlbedoWide=pn.tex[0],Ut.guard=Xt}else{let pn=j==="low"&&Ct&&typeof A.gi.pass.lowPool=="function"&&A.gi.pass.lowPool();st+=G.render(Yt.gAlbedo,Yt.gAux,E,he,pn?0:ye),pe=pn?ye:G.lightsDrawn,Ut.sceneWide=null,Ut.gAlbedoWide=null,Ut.guard=0}Na(vl);let ee=2166136261,Tt=2166136261;ee=Math.imul(ee^C,16777619),ee=Math.imul(ee^Q,16777619),ee=Math.imul(ee^Pt,16777619),ee=Math.imul(ee^Xt,16777619),ee=Math.imul(ee^_.scrollHash(E.camF),16777619),ee=Math.imul(ee^g.hash(),16777619),U[0]=E.gain[0],U[1]=E.gain[1],U[2]=E.lightGain,U[3]=ye;for(let pn=0;pn<8;pn++)ee=Math.imul(ee^ut[pn],16777619);for(let pn=0;pn<ye;pn++){let cn=he[pn];U[0]=cn.x,U[1]=cn.y,U[2]=cn.radius,U[3]=cn.intensity>0?1:0;for(let pa=0;pa<8;pa++)ee=Math.imul(ee^ut[pa],16777619);let Ln=cn.intensity*(cn.gi??1)*(cn.soft?-1:1);U[0]=cn.color[0]*Ln,U[1]=cn.color[1]*Ln,U[2]=cn.color[2]*Ln;for(let pa=0;pa<6;pa++)Tt=Math.imul(Tt^ut[pa],16777619)}ee&=1073741823,Tt&=1073741823,Ut.fieldStatic=!_t&&ee===Dt,Ut.sceneStatic=Ut.fieldStatic&&Tt===Et,Dt=ee,Et=Tt,Ut.sceneEmpty=!_t&&pe===0&&!g.hasEmissive&&!_.emissiveInView(E.camF,Xt),Ut.giFull=Lt,Ut.gAlbedo=Yt.gAlbedo,Ut.gAux=Yt.gAux,Ut.scene=G.texture,Ut.env=L,Ut.time=P[Y],Ut.dt=P[Y]-P[k],Ut.frame=ae.frame,Ut.camera.x=C,Ut.camera.y=Q,Ut.cameraF.x=E.camF[0],Ut.cameraF.y=E.camF[1],Ut.quality=j,Oa(kl),Yt.sun=as(A.sun),Na(kl),Ut.sunTex=Yt.sun,Oa(Al),Yt.gi=as(A.gi),Na(Al),Ut.giTex=Yt.gi;let _e=A.gi.pass&&!A.gi.failed?A.gi.pass.directionTex:null;Yt.giDir=_e instanceof WebGLTexture?_e:null;let Pe=A.gi.pass&&!A.gi.failed&&Yt.gi!==V?A.gi.pass.encoding:null;Yt.giRange=Pe&&Pe.type==="sqrt"?Pe.range|0:0,Oa(Tl);let gn=E.frz[2]>.5&&!!E.frzTex&&!vt.has("shafts"),Oe=A.shafts.pass,vn=Bt||_.classes.far<0||!Oe||!Oe.canFreeze;Yt.shafts=gn?E.frzTex:vn?as(A.shafts):V,Yt.frozen=gn,Na(Tl),Ut.shaftsTex=Yt.shafts,Oa(Sl),Yt.matOn=_.hasMat||ms()>1,Yt.matOn&&mn(L),oe=I.render(Yt,E),st++,Na(Sl),Oa(El),Yt.dark=I.dark,Yt.matTab=Yt.matOn?I.materials:null,T.flush(I.target,Yt,E)>0&&st++,Na(El),Oa(zl),Be=j==="low"&&!qt?V:as(A.bloom,oe),Na(zl),Oa(Fl);let ge=Oc(wn.debugView,B.target);st++,Na(Fl),Oa(Ll),R.flush()>0&&st++,Na(Ll),Oa(Rl),H.render(ge,Nc(wn.debugView)?R.target.tex[0]:null,_.classes,p.drawingBufferWidth,p.drawingBufferHeight,It,h,m,zt),st++,Na(Rl);let Un=A.gi.pass;ae.giSkipped=Un&&!A.gi.failed&&!vt.has("gi")&&Un.debug?Un.debug.stats.skipped:"none",q&&q.poll(),Mt=!0,ae.frame++,ae.drawCalls=st,ae.batchInstances=g.lastCount,ae.fxInstances=T.lastCount,ae.uiInstances=R.lastCount,ae.instances=g.lastCount+T.lastCount+R.lastCount,ae.lights=ye,ae.points=I.pointStats.used,ae.pointCandidates=I.pointStats.candidates,ae.lightBudget=I.pointStats,ae.gpuBytes=Jc(p),ae.scale=H.layout.scale,qo&&(Te.gbuffer=Ea[_l],Te.extract=Ea[vl],Te.sun=Ea[kl],Te.gi=Ea[Al],Te.shafts=Ea[Tl],Te.composite=Ea[Sl],Te.fx=Ea[El],Te.bloom=Ea[zl],Te.lut=Ea[Fl],Te.ui=Ea[Ll],Te.present=Ea[Rl],Te.total=performance.now()-P[O])},capture(C){let Q=new Uint8Array(n*a*4);if(rt||!Mt)return{width:n,height:a,data:Q};let st=C??wn.debugView;ie();let bt=st===wn.debugView?B.texture:Oc(st,B.scratch);return Z||(Z=ke(p,{width:n,height:a,attachments:[{}]})),H.compose(bt,Nc(st)?R.target.tex[0]:null,_.classes,Z),p.readPixels(0,0,n,a,p.RGBA,p.UNSIGNED_BYTE,Q),p.bindFramebuffer(p.FRAMEBUFFER,null),{width:n,height:a,data:Q}},captureDataURL(C,Q=1){return wn.captureSettle&&!Vt&&!rt&&Mt&&!p.isContextLost()&&wn.settle(),ah(wn.capture(C),Q,Dc||(Dc=document.createElement("canvas")))},setQuality(C){Zt.set(!1),Cn(C)},setAutoQuality(C){if(!C){Zt.set(!1);return}Zt.set(C,performance.now());let Q=Wt.indexOf(j);b&&b.software&&Q>Zt.floorIndex?$r(Wt[Zt.floorIndex],"software"):Q<Zt.floorIndex?Cn(Wt[Zt.floorIndex]):Q>Zt.ceilIndex&&Cn(Wt[Zt.ceilIndex]),ae.autoTier=j},get autoQuality(){return Zt.on?Zt.info(j):null},noteHidden(){Zt.hidden()},onAutoQuality:null,captureSettle:!0,get shaftMarch(){return Bt},set shaftMarch(C){Bt=!!C,le=-1},get lowBloom(){return qt},set lowBloom(C){qt=!!C},get skyPending(){return Ce&&Ae<me},finishSky(){return rt||!_||p.isContextLost()||_.pending>0?!1:(Ds(L,E,Ut,n,a),Ft(!0),!!Ut.skyMap)},get skyMapEnabled(){return be},set skyMapEnabled(C){be=!!C,ve=-1,Dt=-1,Et=-1,Vt=!1},get scrollClasses(){return rt||!_?[]:_.scrollClasses()},get lightPending(){return Tn=3,Hn=N,se||!rt&&!!_&&(_.pending>0||ea!==N)},finishLight(){if(rt||!_||p.isContextLost()||_.pending>0||He!==N)return!1;if(Ds(L,E,Ut,n,a),ie(),se||ia()){Ia=!0;try{Xe()}finally{Ia=!1}ie()}return!se},get freezeQuality(){return j},setPassEnabled(C,Q){let st=A[C];if(!st)return!1;let bt=!!st.pass&&!st.failed&&!vt.has(C);return Q?(vt.delete(C),!st.pass&&!st.failed&&!rt&&$n(st,!0)):vt.add(C),(!!st.pass&&!st.failed&&!vt.has(C))===bt||(Dt=-1,Et=-1,Vt=!1,C==="shafts"&&(le=-1,E.frz[2]=0),C==="gi"&&(ve=-1),yn()),!0},passEnabled(C){let Q=A[C];return!!Q&&!!Q.pass&&!Q.failed&&!vt.has(C)},passObject(C){let Q=A[C];return Q&&Q.pass&&!Q.failed?Q.pass:null},bench(C){let Q=Math.max(2,(C&&C.frames||40)&-2),st=Math.max(1,C&&C.rounds||3),bt=["gi","sun","shafts","bloom"],Ct={frames:Q,rounds:st,quality:j,guard:at,total:0,base:0,gi:0,sun:0,shafts:0,bloom:0};if(rt||p.isContextLost())return Ct;let Xt=bt.map(_e=>vt.has(_e)),pe=()=>{bt.forEach((_e,Pe)=>{Xt[Pe]?vt.add(_e):vt.delete(_e)})},ee=new Float64Array(bt.length+2).fill(1/0);_t=!0;try{for(let _e=0;_e<st;_e++){pe(),ee[0]=Math.min(ee[0],ta(Q));for(let Pe=0;Pe<bt.length;Pe++)pe(),vt.add(bt[Pe]),ee[1+Pe]=Math.min(ee[1+Pe],ta(Q));for(let Pe of bt)vt.add(Pe);ee[bt.length+1]=Math.min(ee[bt.length+1],ta(Q))}}finally{pe(),_t=!1,Dt=-1,Et=-1}let Tt=_e=>Math.round(_e*1e3)/1e3;return Ct.total=Tt(ee[0]),Ct.base=Tt(ee[bt.length+1]),Ct.gi=Tt(ee[0]-ee[1]),Ct.sun=Tt(ee[0]-ee[2]),Ct.shafts=Tt(ee[0]-ee[3]),Ct.bloom=Tt(ee[0]-ee[4]),Ct},async calibrate(C){let Q=C&&C.budgetMs||8,st=Math.max(2,(C&&C.frames||24)&-2),bt=C&&C.gapMs!=null?Math.max(0,+C.gapMs||0):60,Ct=C&&C.tiers||["high","med","low"],Xt=j,pe={budgetMs:Q,pick:Xt};if(rt||p.isContextLost()||!Ct.length)return Xt;let ee=Ct[Ct.length-1],Tt=!!(b&&b.software)&&!(C&&C.measure===!0);Tt&&(pe.software=!0),_t=!0;try{for(let Pe of Tt?[]:Ct){Cn(Pe),wn._frame(),un();let gn=performance.now();wn._frame(),un();let Oe=performance.now()-gn;if(Oe<Q*6&&(Oe=ta(4)),Oe<Q*4){Oe=1/0;for(let vn=0;vn<3&&(Oe=Math.min(Oe,ta(st)),!(Oe<Q*.6||rt||p.isContextLost()));vn++)_t=!1,await new Promise(ge=>setTimeout(ge,bt)),_t=!0}if(pe[Pe]=Math.round(Oe*100)/100,Oe<Q){ee=Pe;break}if(rt||p.isContextLost())break}}finally{_t=!1,Dt=-1,Et=-1}pe.pick=ee,ae.calibration=pe;let _e=!(C&&C.apply===!1);return Cn(_e?ee:Xt),_e&&C&&C.auto?wn.setAutoQuality({floor:Ct[Ct.length-1],ceil:Ct[0]}):_e&&Zt.set(!1),ee},settle(C=8,Q=!0){if(rt||p.isContextLost())return 0;Q&&_n(),Lt=!0;try{for(let st=0;st<C;st++)wn._frame()}finally{Lt=!1}return Vt=C>=8&&Q,C},setGuardBand(C){at=Math.max(0,Math.min(128,C|0)),at===0&&!rt&&(_.freeWide(),dt&&(dt.dispose(),dt=null)),Dt=-1,Et=-1},get guardBand(){return at},setProfile(C,Q){St=!!C,Q!==void 0&&(Il=Math.max(1,Q|0))},setScale(C){It=C>0?C:0},preloadPalette(C,Q){let st=()=>{if(rt)return;let bt=B.resolve(C);bt&&(ae.lutBuildMs=bt.buildMs)};if(Q&&Q.async)return wf(C,Q).then(st);st()},clientToView(C,Q){let st=t.getBoundingClientRect(),bt=H.layout,Ct=st.width>0?t.width/st.width:1,Xt=st.height>0?t.height/st.height:1;return{x:((C-st.left)*Ct-bt.x)/bt.scale,y:((Q-st.top)*Xt-bt.y)/bt.scale}},get contextLost(){return rt},dispose(){if(t.removeEventListener("webglcontextlost",Rc),t.removeEventListener("webglcontextrestored",Ic),Go&&Go.disconnect(),!rt){for(let C of["sun","gi","shafts","bloom"]){let Q=A[C];if(Q.pass&&typeof Q.pass.dispose=="function")try{Q.pass.dispose()}catch{}}g.dispose(),T.dispose(),R.dispose(),_.dispose(),G.dispose(),I.dispose(),B.dispose(),H.dispose(),dt&&dt.dispose(),we&&(we.dispose(),we=null),q&&typeof q.dispose=="function"&&q.dispose(),Z&&Z.dispose(),p.deleteTexture(J),p.deleteTexture(V)}}};return re(),wn}function ah(t,e=1,n){let a=n||document.createElement("canvas"),r=Math.max(1,Math.round(e));if(a.width=t.width,a.height=t.height,a.getContext("2d").putImageData(new ImageData(new Uint8ClampedArray(t.data.buffer,t.data.byteOffset,t.data.length),t.width,t.height),0,0),r===1)return a.toDataURL("image/png");let o=document.createElement("canvas");o.width=t.width*r,o.height=t.height*r;let i=o.getContext("2d");return i.imageSmoothingEnabled=!1,i.drawImage(a,0,0,o.width,o.height),o.toDataURL("image/png")}var Dr,Pr,Hu,Vu,Yu,Ku,Zu,Ps,Om,Dm,pt,Nn,ze,Qu,Pm,Cm,Ju,Ns,gi,Gu,$u,Wu,Um,eh,nh,T0=Je(()=>{Yn();Kn();ko();Zl();fn();Kr();ur();Pf();e0();Ql();o0();iu();Or();fe();f0();du();y0();g0();Xu();_0();A0();Or();Dr=1,Pr=1<<29,Hu=640,Vu=360,Yu=48,Ku=Object.freeze(["final","prelut","albedo","depth","normal","emissive","occluder","scene","sun","gi","shafts","fog","light","lightstops","hdr","bloom","haze","material","occlusion","shadow"]),Zu=Object.freeze(["sun","gi","shafts","bloom"]),Ps={sun:x0,gi:Is,shafts:b0,bloom:k0},Om={sun:!0,gi:!1,shafts:!1,bloom:!1};Dm=t=>Ps[t]??null,pt=(t,e)=>typeof t=="number"&&t===t?t:e,Nn=(t,e,n,a,r)=>{e&&e.length>=3?(t[0]=e[0],t[1]=e[1],t[2]=e[2]):(t[0]=n,t[1]=a,t[2]=r)},ze=Object.freeze({}),Qu=.5,Pm=Object.freeze([.2,.2,.2]),Cm=Object.freeze([1,1,1]),Ju=.5,Ns=Object.freeze({width:2,minThick:10,solid:.3}),gi=t=>.2126*t[0]+.7152*t[1]+.0722*t[2],Gu=!1;$u=[.635,.32,.15],Wu=[1.1,.42,.15],Um=.55,eh=.85,nh=4});var lr={version:1,size:[270,560],scene:[270,560],start:[.78,.9],seed:1,tones:"local",source:{kind:"brief"},palette:{colors:[528166,1515322,2502735,3687009,4937331,269118,1520218,2902648,4678800,6454953,7563333,11707772,16115384,16775373,16775376,3935006,5906997,8010318,9852777,11695493,6115653,9536373,13154472,16773601,16774887,2036269,3417413,4864606,6377844,7891595,9775,1457994,3037798,5076353,7115421,4861709,7426349,10122830,12689016,15386788,1510955,2760769,4010840,5326956,6708865,2180448,4681615,7314624,10537966,13827071,6320248,10334393,14677247,15269119,15400191,2627849,4206365,5916210,7561036,9206375,197909,659234,1317424,2106939,2896711,7677440,11095808,14711327,16755811,16769181],ramps:{r1:[528166,1515322,2502735,3687009,4937331],r2:[269118,1520218,2902648,4678800,6454953],r3:[7563333,11707772,16115384,16775373,16775376],r4:[3935006,5906997,8010318,9852777,11695493],r5:[6115653,9536373,13154472,16773601,16774887],r6:[2036269,3417413,4864606,6377844,7891595],r7:[9775,1457994,3037798,5076353,7115421],r8:[4861709,7426349,10122830,12689016,15386788],r9:[1510955,2760769,4010840,5326956,6708865],r10:[2180448,4681615,7314624,10537966,13827071],r11:[6320248,10334393,14677247,15269119,15400191],r12:[2627849,4206365,5916210,7561036,9206375],r13:[197909,659234,1317424,2106939,2896711],r14:[7677440,11095808,14711327,16755811,16769181]}},planes:[{name:"fore",depth:-1,value:[14,30]},{name:"play",depth:0,value:[33,100]},{name:"mid",depth:.5,value:[27,67]},{name:"far",depth:1,value:[30,100]},{name:"sky",depth:1,value:[24,40]}],shapes:[{id:"night-wall",plane:"sky",role:"mass",shape:{box:[0,0,1,.8]},form:{kind:"flat"},material:{ramp:"r1",body:2,pattern:{cell:.07,kind:"panels"},cast:"none"},tone:2502735},{id:"window-glass",plane:"far",role:"mass",shape:{box:[.695,.05,.26,.25]},form:{kind:"flat"},material:{ramp:"r2",body:2,emis:16,cast:"none"},tone:2902648},{id:"moon",plane:"far",role:"accent",shape:{box:[.83,.075,.085,.048],kind:"ellipse"},form:{kind:"flat"},material:{ramp:"r3",body:2,emis:60,cast:"none"},tone:16115384},{id:"curtain-l",plane:"mid",role:"accent",shape:{box:[.675,.04,.045,.28],edge:{kind:"scallop",amp:.02,cell:.04}},form:{kind:"relief"},material:{ramp:"r4",body:2,pattern:{kind:"weave",cell:.03},cast:"none"},tone:8010318},{id:"curtain-r",plane:"mid",role:"accent",shape:{box:[.94,.04,.045,.28],edge:{kind:"scallop",amp:.02,cell:.04}},form:{kind:"relief"},material:{ramp:"r4",body:2,pattern:{kind:"weave",cell:.03},cast:"none"},tone:8010318},{id:"wall-clock",plane:"far",role:"accent",shape:{box:[.63,.06,.055,.032],kind:"ellipse"},form:{kind:"flat"},material:{ramp:"r5",body:2,cast:"none"},tone:13154472},{id:"far-cabinet",plane:"far",role:"mass",shape:{box:[.63,.345,.36,.085]},form:{kind:"relief"},material:{ramp:"r6",body:2,pattern:{kind:"panels",cell:.03},cast:"none"},tone:4864606},{id:"backsplash",plane:"mid",role:"mass",shape:{box:[.615,.435,.385,.165]},form:{kind:"flat"},material:{ramp:"r7",body:2,pattern:{cell:.035,kind:"courses"},cast:"none"},tone:3037798},{id:"counter-top",plane:"mid",role:"mass",shape:{box:[.6,.6,.4,.045]},form:{kind:"relief"},material:{ramp:"r8",body:2,pattern:{kind:"boards",cell:.03},cast:"none"},tone:10122830},{id:"counter-body",plane:"mid",role:"mass",shape:{box:[.625,.645,.375,.195]},form:{kind:"relief"},material:{ramp:"r9",body:2,pattern:{kind:"panels",cell:.03},cast:"none"},tone:4010840},{id:"fridge-frame",plane:"play",role:"mass",shape:{box:[.075,.125,.53,.715]},form:{kind:"relief"},material:{ramp:"r10",body:2,pattern:{kind:"panels",cell:.03},cast:"form"},tone:7314624},{id:"fridge-inside",plane:"play",role:"mass",shape:{box:[.105,.152,.465,.66]},form:{kind:"flat"},material:{ramp:"r11",body:2,pattern:{kind:"panels",cell:.03},emis:28,cast:"none"},tone:14677247},{id:"rug",plane:"play",role:"accent",shape:{box:[.2,.875,.6,.09]},form:{kind:"plane",pitch:58,horizon:.8},material:{ramp:"r4",body:2,pattern:{kind:"weave",cell:.03},cast:"none"},tone:8010318},{id:"floor",plane:"play",role:"mass",shape:{box:[0,.84,1,.16]},form:{kind:"plane",pitch:58,horizon:.84},material:{ramp:"r12",body:2,pattern:{cell:.055,kind:"courses"},light:{reflect:.45,gloss:.7},cast:"slab"},tone:5916210},{id:"fore-left",plane:"fore",role:"mass",shape:{box:[0,0,.05,1],edge:{kind:"scallop",amp:.03,cell:.05}},form:{kind:"relief"},material:{ramp:"r13",body:2,cast:"form"},tone:1317424},{id:"fore-right",plane:"fore",role:"mass",shape:{box:[.95,0,.05,1],edge:{kind:"scallop",amp:.03,cell:.05}},form:{kind:"relief"},material:{ramp:"r13",body:2,cast:"form"},tone:1317424},{id:"hero",plane:"play",role:"mass",shape:{box:[.68,.74,.2,.16]},form:{kind:"flat"},material:{ramp:"r14",body:2,cast:"none"},tone:14711327,figure:!0},{id:"fore-top",plane:"fore",role:"mass",shape:{box:[0,0,1,.03]},form:{kind:"relief"},material:{ramp:"r13",body:2,cast:"form"},tone:1317424}],light:{key:{azimuth:250,elevation:35,behind:!1,color:9419007,intensity:.55},fill:{near:.48,far:.5},haze:{color:1845064,from:.1,to:.6},lamps:[{plane:"play",color:12577535,radius:.85,x:.32,y:.46}],mirrors:[{axis:"y",line:.84,plane:"play"}]},motion:[],regions:[{name:"fridge-light-pool",box:[.05,.45,.55,.5],shape:"fridge-inside"},{name:"floor-cold-spill",box:[.1,.79,.6,.2],shape:"floor"},{name:"window-moon",box:[.68,.04,.3,.28],shape:"window-glass"}]};var Qa=.016666666666666666,f1=5;function Uc(t){let e=t.step??Qa,n=e*1e3,a=t.maxSteps??f1,r=t.update,s=t.render??(()=>{}),o=t.frozenUpdate??null,i=t.now??(()=>globalThis.performance.now()),l=globalThis,c=t.raf??(typeof l.requestAnimationFrame=="function"?x=>l.requestAnimationFrame(x):x=>setTimeout(()=>x(i()),16)),f=t.caf??(typeof l.cancelAnimationFrame=="function"?x=>l.cancelAnimationFrame(x):x=>clearTimeout(x)),u=0,h=0,d=!1,m=-1,w=null;function y(){if(z.tick++,z.hitstopLeft>0){z.hitstopLeft--,o&&o(e);return}r(e),z.frame++,z.time=z.frame*e,h>0&&--h===0&&(z.timeScale=1)}function M(x){if(!z.running)return;w=c(M);let p=m<0?n:x-m;m=x,z.advance(p)}let z={running:!1,paused:!1,frame:0,tick:0,time:0,alpha:0,timeScale:1,hitstopLeft:0,stats:{stepsLastFrame:0,droppedMs:0,frames:0},start(){z.running||(z.running=!0,m=-1,w=c(M))},stop(){z.running=!1,w!==null&&f(w),w=null},pause(x=!0){z.paused=x,x||(u=0)},resume(){z.pause(!1)},step(x=1){for(let p=0;p<x;p++)y();u=0,z.alpha=0,s(0)},hitstop(x){x>z.hitstopLeft&&(z.hitstopLeft=x|0)},slowMo(x,p){z.timeScale=x>0?x:1,h=Math.max(0,p|0),h===0&&(z.timeScale=1)},resetAccumulator(){u=0,m=-1,d=!0},advance(x){let p=0;if(!z.paused){let b=x<0?0:x>250?250:x;for(Math.abs(b-n)<1.5?b=n:Math.abs(b-n*.5)<1?b=n*.5:Math.abs(b-n*2)<2&&(b=n*2),u+=b*z.timeScale,d=!1;u>=n-1e-6&&p<a;){if(y(),p++,d){u=0;break}u-=n}d=!1,u<0&&(u=0),u>=n&&(z.stats.droppedMs+=u-u%n,u%=n),z.alpha=u/n}return z.stats.stepsLastFrame=p,z.stats.frames++,s(z.paused?0:z.alpha),p}};return z}fe();function za(t){let e=t>>>0,n=()=>{e=e+1831565813>>>0;let a=e;return a=Math.imul(a^a>>>15,a|1),a^=a+Math.imul(a^a>>>7,a|61),((a^a>>>14)>>>0)/4294967296};return Object.assign(n,{range:(a,r)=>a+(r-a)*n(),int:(a,r)=>a+Math.floor(n()*(r-a+1)),chance:a=>n()<a,pick:a=>a[Math.floor(n()*a.length)],signed:()=>n()*2-1,fork:(a=0)=>za(Math.imul(e^2654435769,2246822507)+a*3266489909>>>0)})}function de(t,e,n=0){let a=(Math.imul(t|0,668265261)^Math.imul(e|0,374761393)^Math.imul(n|0,2654435761))>>>0;return a=Math.imul(a^a>>>15,739982445)>>>0,a=Math.imul(a^a>>>12,695872825)>>>0,((a^a>>>15)>>>0)/4294967296}var cs=(t,e=0)=>de(t,20973,e);function ho(t){let e=2166136261;for(let n=0;n<t.length;n++)e^=t.charCodeAt(n),e=Math.imul(e,16777619);return e>>>0}function nn(t,e,n=0){let a=Math.floor(t),r=Math.floor(e),s=t-a,o=e-r;s=s*s*(3-2*s),o=o*o*(3-2*o);let i=Math.imul(n|0,2654435761),l=Math.imul(a|0,668265261),c=Math.imul(a+1|0,668265261),f=Math.imul(r|0,374761393),u=Math.imul(r+1|0,374761393),h=(l^f^i)>>>0;h=Math.imul(h^h>>>15,739982445)>>>0,h=Math.imul(h^h>>>12,695872825)>>>0;let d=((h^h>>>15)>>>0)/4294967296;h=(c^f^i)>>>0,h=Math.imul(h^h>>>15,739982445)>>>0,h=Math.imul(h^h>>>12,695872825)>>>0;let m=((h^h>>>15)>>>0)/4294967296;h=(l^u^i)>>>0,h=Math.imul(h^h>>>15,739982445)>>>0,h=Math.imul(h^h>>>12,695872825)>>>0;let w=((h^h>>>15)>>>0)/4294967296;h=(c^u^i)>>>0,h=Math.imul(h^h>>>15,739982445)>>>0,h=Math.imul(h^h>>>12,695872825)>>>0;let y=((h^h>>>15)>>>0)/4294967296;return d+(m-d)*s+(w-d)*o+(d-m-w+y)*s*o}var jc=()=>({f1:9,f2:9,id:0,dx:0,dy:0});function Xc(t,e,n,a=0){let r=Math.floor(e),s=Math.floor(n),o=9,i=9,l=0,c=0,f=0;for(let u=-1;u<=1;u++)for(let h=-1;h<=1;h++){let d=r+h,m=s+u,w=d+de(d,m,a)-e,y=m+de(d,m,a+7919)-n,M=Math.sqrt(w*w+y*y);M<o?(i=o,o=M,l=de(d,m,a+104729),c=w,f=y):M<i&&(i=M)}return t.f1=o,t.f2=i,t.id=l,t.dx=c,t.dy=f,t}var gx=Math.PI*2;var _x=Math.PI*2,Wo=(t,e,n)=>t<e?e:t>n?n:t,qc=t=>t<0?0:t>1?1:t,Ho=(t,e,n)=>t+(e-t)*n;var Hr=(t,e,n)=>t<e?Math.min(t+n,e):Math.max(t-n,e);var Vo=(t,e)=>1-Math.exp(-t*e);var Dl=(t,e,n)=>(t&255)<<16|(e&255)<<8|n&255;var mo=t=>{let e=t/255;return e<=.04045?e/12.92:Math.pow((e+.055)/1.055,2.4)},po=t=>{let e=t<=.0031308?t*12.92:1.055*Math.pow(t,.4166666666666667)-.055;return Math.round(qc(e)*255)};function Gc(t,e,n){let a=mo(t),r=mo(e),s=mo(n),o=Math.cbrt(.4122214708*a+.5363325363*r+.0514459929*s),i=Math.cbrt(.2119034982*a+.6806995451*r+.1073969566*s),l=Math.cbrt(.0883024619*a+.2817188376*r+.6299787005*s);return[.2104542553*o+.793617785*i-.0040720468*l,1.9779984951*o-2.428592205*i+.4505937099*l,.0259040371*o+.7827717662*i-.808675766*l]}function $c(t,e,n){let a=Math.pow(t+.3963377774*e+.2158037573*n,3),r=Math.pow(t-.1055613458*e-.0638541728*n,3),s=Math.pow(t-.0894841775*e-1.291485548*n,3);return[po(4.0767416621*a-3.3077115913*r+.2309699292*s),po(-1.2684380046*a+2.6097574011*r-.3413193965*s),po(-.0041960863*a-.7034186147*r+1.707614701*s)]}var Ja=t=>Gc(t>>16&255,t>>8&255,t&255);function Yo(t,e,n){let a=$c(t,e,n);return Dl(a[0],a[1],a[2])}var tr=(t,e=1)=>[mo(t>>16&255)*e,mo(t>>8&255)*e,mo(t&255)*e],Pl=t=>Dl(po(t[0]),po(t[1]),po(t[2]));function Wc(){let t=new Map,e=[],n=new Map,a=0,r=0,s={history:[],on(o,i){let l=t.get(o);return t.set(o,l?[...l,i]:[i]),()=>s.off(o,i)},once(o,i){let l=(c,f)=>{s.off(o,l),i(c,f)};return s.on(o,l)},off(o,i){let l=t.get(o);if(!l)return;let c=l.indexOf(i);c<0||(l.length===1?t.delete(o):t.set(o,l.filter((f,u)=>u!==c)))},onAny(o){return e=[...e,o],()=>{e=e.filter(i=>i!==o)}},emit(o,i){r++,n.set(o,(n.get(o)||0)+1),a>0&&(s.history.push({type:o,payload:i,seq:r}),s.history.length>a&&s.history.splice(0,s.history.length-a));let l=t.get(o);if(l)for(let f=0;f<l.length;f++)l[f](i,o);let c=e;for(let f=0;f<c.length;f++)c[f](i,o)},record(o=256){a=o,o===0&&(s.history.length=0)},count(o){return n.get(o)||0},clear(){t.clear(),e=[],n.clear(),s.history.length=0}};return s}var Cl=Object.freeze(["left","right","up","down","confirm","cancel","pause"]),Ul={ArrowLeft:["left"],KeyA:["left"],ArrowRight:["right"],KeyD:["right"],ArrowUp:["up"],KeyW:["up"],ArrowDown:["down"],KeyS:["down"]},Bl={12:["up"],13:["down"],14:["left"],15:["right"]},us=Object.freeze({platformer:Object.freeze({actions:Object.freeze([...Cl,"jump","attack","dash","interact"]),keys:Object.freeze({...Ul,KeyZ:["jump","confirm"],Space:["jump","confirm"],KeyK:["jump","confirm"],KeyX:["attack","cancel"],KeyJ:["attack"],KeyC:["dash"],ShiftLeft:["dash"],KeyL:["dash"],KeyE:["interact"],Enter:["confirm","interact"],NumpadEnter:["confirm","interact"],Escape:["pause","cancel"],Backspace:["cancel"],KeyP:["pause"]}),padButtons:Object.freeze({...Bl,0:["jump","confirm"],1:["dash","cancel"],2:["attack"],3:["interact"],5:["dash"],9:["pause"]})}),menu:Object.freeze({actions:Cl,keys:Object.freeze({...Ul,Enter:["confirm"],NumpadEnter:["confirm"],Space:["confirm"],KeyZ:["confirm"],Escape:["cancel","pause"],Backspace:["cancel"],KeyX:["cancel"]}),padButtons:Object.freeze({...Bl,0:["confirm"],1:["cancel"],9:["pause"]})}),topdown:Object.freeze({actions:Object.freeze([...Cl,"primary","secondary","interact"]),keys:Object.freeze({...Ul,Space:["primary","confirm"],KeyZ:["primary","confirm"],KeyJ:["primary"],KeyX:["secondary","cancel"],KeyK:["secondary"],ShiftLeft:["secondary"],KeyE:["interact"],Enter:["confirm","interact"],NumpadEnter:["confirm","interact"],Escape:["pause","cancel"],Backspace:["cancel"]}),padButtons:Object.freeze({...Bl,0:["primary","confirm"],1:["cancel"],2:["secondary"],3:["interact"],9:["pause"]})})}),Ax=us.platformer.actions,Tx=us.platformer.keys,Sx=us.platformer.padButtons,h1=.35,d1=.55,Hc=60,fs=1e9;function Vc(t={}){let e=typeof t.preset=="object"?t.preset:us[t.preset??"platformer"];if(!e)throw new Error(`createInput: unknown preset ${String(t.preset)}`);let n=t.actions??e.actions,a=t.extraActions?[...n,...t.extraActions.filter(nt=>!n.includes(nt))]:n,r=a.length;if(r>31)throw new Error("createInput: at most 31 actions (they are bits of an int mask)");let s=t.deadzoneX??h1,o=t.deadzoneY??d1,i=Object.create(null);for(let nt=0;nt<r;nt++)i[a[nt]]=nt;let l=nt=>{let Pt=0;for(let N of nt)i[N]!==void 0&&(Pt|=1<<i[N]);return Pt},c=new Map;for(let[nt,Pt]of Object.entries({...t.keys??e.keys,...t.extraKeys??{}}))c.set(nt,l(Pt));let f=[];for(let[nt,Pt]of Object.entries(t.padButtons??e.padButtons))f.push([Number(nt),l(Pt)]);let u=nt=>i[nt]===void 0?0:1<<i[nt],h=u("left"),d=u("right"),m=u("up"),w=u("down"),y=globalThis,M=t.getGamepads??(y.navigator&&typeof y.navigator.getGamepads=="function"?()=>y.navigator.getGamepads():null),z=new Set,x=new Int16Array(r),p=0,b=0,g=new Int32Array(r),T=0,R=0,_=new Float64Array(r).fill(fs),G=null,I=0,B=!1,H=!1,Z=null,J=-1,V=-1,q=0,W=!1,v=0,A=!1,E="mouse",L=!1,X=0,j=0,P=!1,Y=0,k=!1,F=null,O=null,$=!1,rt=0,Mt=0,St=[],Nt=0,It=0,At=nt=>{if(!O)return;let Pt=O(nt.clientX,nt.clientY);J=Pt.x,V=Pt.y,A=!0,nt.pointerType==="pen"||nt.pointerType==="touch"?E=nt.pointerType:E="mouse"},kt=[["pointermove",At],["pointerdown",nt=>{if(At(nt),(nt.button===0||nt.button===void 0)&&(q|=1,W=!0),nt.target&&typeof nt.target.setPointerCapture=="function"&&nt.pointerId!==void 0)try{nt.target.setPointerCapture(nt.pointerId)}catch{}}],["pointerup",nt=>{At(nt),(nt.button===0||nt.button===void 0)&&(q&=-2)}],["pointerleave",()=>{q&1||(A=!1)}],["pointercancel",()=>{q=0,A=!1}],["wheel",nt=>{v+=Number(nt.deltaY)||0}]];function $t(){let nt=wt.pointer,Pt,N,U;L?(Pt=X,N=j,Y>0?(U=!0,Y--):U=P,nt.inside=!0,nt.type="script",nt.wheel=0):(Pt=J,N=V,U=!wt.suspended&&((q&1)!==0||W),nt.inside=A,nt.type=E,nt.wheel=v),W=!1,v=0,nt.moved=Pt!==nt.x||N!==nt.y,nt.x=Pt,nt.y=N,nt.pressed=U&&!k,nt.released=!U&&k,nt.down=U,k=U}let xt=(nt,Pt)=>{if(nt!==void 0)if(typeof nt=="string")Pt(nt);else for(let N=0;N<nt.length;N++)Pt(nt[N])},Gt=nt=>nt.at!==void 0?Math.max(0,Math.round(nt.at)):Math.max(0,Math.round((nt.t??0)*Hc));function K(nt){xt(nt.release,Pt=>wt.script.release(Pt)),xt(nt.hold,Pt=>wt.script.hold(Pt)),xt(nt.tap,Pt=>wt.script.tap(Pt,nt.ticks??1)),nt.pointer===null?L=!1:nt.pointer&&wt.script.pointerTo(nt.pointer[0],nt.pointer[1]),nt.down!==void 0&&wt.script.pointerButton(!!nt.down),nt.click&&wt.script.click(nt.click[0],nt.click[1],nt.ticks??2),nt.stick===null?wt.script.stick(null):nt.stick&&wt.script.stick(nt.stick[0],nt.stick[1])}function lt(){if(Nt>=St.length)return;let nt=wt.frame-It;for(;Nt<St.length&&Gt(St[Nt])<=nt;)K(St[Nt++]);wt.script.timelineDone=Nt>=St.length}let ht=nt=>{nt.ctrlKey||nt.metaKey||nt.altKey||wt.handleKey(nt.code,!0)&&nt.preventDefault&&nt.preventDefault()},ct=nt=>{wt.handleKey(nt.code,!1)},ot=()=>{z.clear(),x.fill(0),p=0};function ft(){if(!M)return 0;let nt=0,Pt=0,N=0,U=M();if(!U)return 0;for(let ut=0;ut<U.length;ut++){let Dt=U[ut];if(!Dt||Dt.connected===!1)continue;let Et=Dt.buttons;for(let Rt=0;Rt<f.length;Rt++){let Bt=Et[f[Rt][0]];Bt&&(Bt.pressed||Bt.value>.5)&&(nt|=f[Rt][1])}let _t=Dt.axes[0]||0,Lt=Dt.axes[1]||0;Math.abs(_t)>Math.abs(Pt)&&(Pt=_t),Math.abs(Lt)>Math.abs(N)&&(N=Lt)}return wt.stickX=Math.abs(Pt)<s?0:Math.sign(Pt)*(Math.abs(Pt)-s)/(1-s),wt.stickY=Math.abs(N)<o?0:Math.sign(N)*(Math.abs(N)-o)/(1-o),Pt<=-s&&(nt|=h),Pt>=s&&(nt|=d),N<=-o&&(nt|=m),N>=o&&(nt|=w),nt}let mt=nt=>{let Pt=i[nt];return Pt===void 0?0:1<<Pt},wt={actions:a,stickX:0,stickY:0,mask:0,frame:0,lastDevice:"keyboard",suspended:!1,update(){lt(),R=T;let nt=0;if(G)nt=G[I++]|0,I>=G.length&&(B?I=0:(G=null,wt.script.playing=!1));else{let N=0;if(!wt.suspended){let ut=p;for(let Et=0;Et<r;Et++)x[Et]>0&&(ut|=1<<Et);let Dt=ft();$&&(Dt&=~(h|d|m|w)),Dt&~R?wt.lastDevice="gamepad":ut&~R&&(wt.lastDevice="keyboard"),N=ut|Dt}let U=b;for(let ut=0;ut<r;ut++)g[ut]>0&&(U|=1<<ut,g[ut]--);$&&(wt.stickX=rt,wt.stickY=Mt,rt<=-s&&(U|=h),rt>=s&&(U|=d),Mt<=-o&&(U|=m),Mt>=o&&(U|=w)),U&~R&&(wt.lastDevice="script"),nt=N|U}p=0,T=nt,wt.mask=T;let Pt=T&~R;for(let N=0;N<r;N++)Pt&1<<N?_[N]=0:_[N]<fs&&_[N]++;H&&wt.script.recording.push(T),$t(),wt.frame++},down(nt){return(T&mt(nt))!==0},pressed(nt){return(T&~R&mt(nt))!==0},released(nt){return(~T&R&mt(nt))!==0},buffered(nt,Pt){let N=i[nt];return N===void 0?!1:_[N]<Pt*Hc-1e-6},consume(nt){let Pt=i[nt];Pt!==void 0&&(_[Pt]=fs)},has(nt){return i[nt]!==void 0},axisX(){return(T&d?1:0)-(T&h?1:0)},axisY(){return(T&w?1:0)-(T&m?1:0)},any(){return(T&~R)!==0},script:{recording:[],playing:!1,hold(nt){b|=mt(nt)},release(nt){b&=~mt(nt);let Pt=i[nt];Pt!==void 0&&(g[Pt]=0)},tap(nt,Pt=1){let N=i[nt];N!==void 0&&(g[N]=Math.max(1,Pt|0))},releaseAll(){b=0,g.fill(0),P=!1,Y=0},record(nt=!0){H=nt,nt&&(wt.script.recording=[])},play(nt,Pt=!1){G=nt.length?nt:null,I=0,B=Pt,wt.script.playing=!!G},timelineDone:!0,timeline(nt){let Pt=Array.from(nt||[]);for(let N of Pt)for(let U of["hold","release","tap"])xt(N[U],ut=>{if(i[ut]===void 0)throw new Error(`input timeline: unknown action "${ut}" (have: ${a.join(" ")})`)});St=Pt.map((N,U)=>({s:N,i:U,k:Gt(N)})).sort((N,U)=>N.k-U.k||N.i-U.i).map(N=>N.s),Nt=0,It=wt.frame,wt.script.timelineDone=St.length===0},pointerTo(nt,Pt){L=!0,X=+nt,j=+Pt},pointerButton(nt){L=!0,P=!!nt,nt||(Y=0)},click(nt,Pt,N=2){L=!0,X=+nt,j=+Pt,P=!1,Y=Math.max(1,N|0)},stick(nt,Pt=0){if(nt===null){$=!1,wt.stickX=0,wt.stickY=0;return}$=!0,rt=Math.max(-1,Math.min(1,+nt||0)),Mt=Math.max(-1,Math.min(1,+Pt||0))},pointerOff(){L=!1,P=!1,Y=0}},pointer:{x:-1,y:-1,down:!1,pressed:!1,released:!1,moved:!1,inside:!1,wheel:0,type:"mouse",attach(nt,Pt){wt.pointer.detach(),F=nt,O=Pt;for(let[N,U]of kt)nt.addEventListener(N,U,N==="wheel"?{passive:!0}:void 0)},detach(){if(F){for(let[nt,Pt]of kt)F.removeEventListener(nt,Pt);F=null,O=null}},feed(nt,Pt,N){N&1&&!(q&1)&&(W=!0),J=nt,V=Pt,q=N|0,A=!0}},attach(nt){wt.detach(),Z=nt,nt.addEventListener("keydown",ht),nt.addEventListener("keyup",ct),nt.addEventListener("blur",ot)},detach(){Z&&(Z.removeEventListener("keydown",ht),Z.removeEventListener("keyup",ct),Z.removeEventListener("blur",ot),Z=null)},handleKey(nt,Pt){let N=c.get(nt);if(N===void 0)return!1;if(Pt){if(!z.has(nt)){z.add(nt);for(let U=0;U<r;U++)N&1<<U&&x[U]++;p|=N}}else if(z.delete(nt))for(let U=0;U<r;U++)N&1<<U&&x[U]>0&&x[U]--;return!0},reset(){ot(),b=0,g.fill(0),St=[],Nt=0,wt.script.timelineDone=!0,L=!1,P=!1,Y=0,$=!1,q=0,W=!1,v=0,k=!1,wt.pointer.down=wt.pointer.pressed=wt.pointer.released=!1,T=R=0,wt.mask=0,_.fill(fs),G=null,wt.script.playing=!1}},jt=t.source!==void 0?t.source:typeof y.window<"u"?y.window:null;return jt&&wt.attach(jt),wt}T0();fn();ko();qa();Kn();Zl();Yn();fe();Or();fn();ur();fe();var jm=new Float32Array(256);for(let t=0;t<256;t++){let e=t/255;jm[t]=e<=.04045?e/12.92:Math.pow((e+.055)/1.055,2.4)}var OM=Math.PI*2;var DM=new Float32Array(128);Or();e0();o0();f0();y0();g0();_0();A0();var Ue=Object.freeze({EMPTY:0,SOLID:1,ONEWAY:2,LADDER:3,SLOPE_R:4,SLOPE_L:5,HAZARD:6,WATER:7,WATER_SURFACE:8,CRUMBLE:9,BREAKABLE:10}),Xm=Object.freeze({".":[Ue.EMPTY,0]," ":[Ue.EMPTY,0],"#":[Ue.SOLID,1],"-":[Ue.ONEWAY,1],H:[Ue.LADDER,0]});function S0(t,e,n={}){let a=t.length,r=0;for(let c of t)c.length>r&&(r=c.length);let s=n.useDefault===!1?{...e??{}}:{...Xm,...e??{}},o=new Uint8Array(r*a),i=new Uint8Array(r*a),l=new Map;for(let c=0;c<a;c++){let f=t[c];for(let u=0;u<r;u++){let h=u<f.length?f[u]:".",d=s[h];if(d)o[c*r+u]=d[0],i[c*r+u]=d[1];else{let m=l.get(h);m||(m=[],l.set(h,m)),m.push({tx:u,ty:c,x:u*8+8/2,y:(c+1)*8})}}}return{w:r,h:a,pxW:r*8,pxH:a*8,tile:8,seed:(n.seed??1)>>>0,kinds:o,mats:i,marks:l,exits:n.exits??[],rows:[...t]}}var Ga=t=>t===Ue.SOLID||t===Ue.CRUMBLE||t===Ue.BREAKABLE;qa();fe();fn();var qm=t=>t>=hr?255:dn(t),Gm=xn.behind,$a=()=>typeof performance<"u"?performance.now():Date.now();function $m(t,e,n,a,r,s){return[Math.ceil(Math.max(0,t-r)*n)+r,Math.ceil(Math.max(0,e-s)*a)+s]}var oh=(t,e,n)=>e*t+n/2*(1-t);function*Wm(t){let e=$a(),n=Rn(),a=t.view??[n.w,n.h],r=t.grid??null,s=r?r.pxW:(t.size??a)[0],o=r?r.pxH:(t.size??a)[1],i=(t.seed??(r?r.seed:1))>>>0,l=za(i),c=t.budgetMs??0,f=$a(),u=[],h=[],d=[],m=new Uint8Array(s*o),w={},y={};for(let W of t.layers){if(w[W.name])throw new Error(`bakeScene: duplicate layer "${W.name}"`);let v=Array.isArray(W.parallax)?W.parallax[0]:W.parallax,A=Array.isArray(W.parallax)?W.parallax[1]:W.parallax,[E,L]=W.size??(v===1&&A===1?[s,o]:$m(s,o,v,A,a[0],a[1])),X=new wr(E,L);X.view=a;let j=W.brush??{};X.brush({z:j.z??W.z,occ:j.occ??(v===1&&W.z<=Gm?255:0),emis:j.emis??0,nx:j.nx??0,ny:j.ny??0}),w[W.name]=X,y[W.name]={...W,px:v,py:A,zb:qm(W.z)},W.z>=hr&&W.z<1&&u.push(`layer "${W.name}" at z ${W.z} is SKY (z \u2265 ${hr} \u2192 byte 255: unlit, unfogged); a lit, fogged far layer needs z < ${hr}`)}for(let W=1;W<t.layers.length;W++)for(let v=0;v<W;v++)Math.abs(t.layers[W].z-t.layers[v].z)<.045&&u.push(`layers "${t.layers[v].name}" and "${t.layers[W].name}" have z closer than 0.045: the renderer may merge their scroll classes`);let M=W=>{let v=y[W];if(!v)throw new Error(`bakeScene: no layer "${W}"`);return v},z=new Set,x={seed:i,stage:"",rng:l,fork:W=>l.fork(typeof W=="string"?ho(W):W),view:a,width:s,height:o,grid:r,surface:null,layers:w,defs:y,toLayerX:(W,v)=>oh(M(W).px,v,a[0]),toLayerY:(W,v)=>oh(M(W).py,v,a[1]),toLayer:(W,v,A)=>[x.toLayerX(W,v),x.toLayerY(W,A)],fromLayer:(W,v,A)=>{let E=M(W);return[(v-a[0]/2*(1-E.px))/E.px,(A-a[1]/2*(1-E.py))/E.py]},keep:(W,v)=>{W|=0,v|=0,W>=0&&v>=0&&W<s&&v<o&&(m[v*s+W]=1)},addLight:W=>{h.push(W)},addDynamic:W=>{d.push(W)},due:()=>c>0&&$a()-f>=c,warn:W=>{z.has(W)||(z.add(W),u.push(W))},data:t.data??{}},p={};function*b(W,v){let A=$a(),E=0,L=v();if(L&&typeof L.next=="function")for(;;){let X=L.next();if(X.done){L=X.value;break}E+=$a()-A,(yield)!==!1&&(f=$a()),A=$a()}return E+=$a()-A,p[W]=(p[W]??0)+E,L}r&&(x.surface=yield*b("surface",()=>Zm(r,x.due)));let g={},T=()=>{let W=0;for(let v in w)W+=w[v].rejected;return W};for(let W of t.stages){x.stage=W.name,x.rng=l.fork(ho(W.name));let v=x.rng;x.fork=L=>v.fork(typeof L=="string"?ho(L):L);let A=T();yield*b(W.name,()=>W.paint(x));let E=T()-A;E>0&&(g[W.name]=(g[W.name]??0)+E),yield W.name}x.stage="finish";let R=0,_=0,G=0,I=0,B=$a();for(let W of t.layers){if(!W.finish)continue;let v=W.finish===!0?{}:W.finish,A=w[W.name],E=A.w===s&&A.h===o,L=E?m:null;if(v.join!==!1&&(R+=ih(A,L),R+=ih(A,L)),v.despeckle&&r&&x.surface&&E){let X=typeof v.despeckle=="object"?v.despeckle:{};I+=Qm(A,x.surface.solid,L,X.zMin??1,X.zMax??255).orphans}v.normals!==!1&&(_+=Jm(A,v.bevelRadius??2,v.bevelDepthGap??10,0,A.h,v.thinFlat!==!1)),v.normals!==!1&&v.joinNormals!==!1&&(G+=tp(A)),x.due()&&(yield,f=$a())}p.finish=$a()-B;let H=[],Z={};for(let W of t.layers){let v=w[W.name],A=ep(v);if(Z[W.name]={w:v.w,h:v.h,filled:A},A===0&&!t.keepEmpty)continue;let E=y[W.name];H.push(v.toLayer(W.name,W.z,[E.px,E.py]))}let J={};for(let W of t.layers){let v=y[W.name];if(v.px!==1||v.py!==1)continue;let A=Vm(w[W.name]);if(A>0&&(J[W.name]=A),A>=Hm){let E=`layer "${W.name}": ${Math.round(A*100)} % of its px are back-wall depth (z \u2265 ${sh.toFixed(2)}) with occ 255 \u2014 an occluder the size of a wall. Lights in front of it show hard star-shaped cores and the wall stays dark. Back walls, panels and fixtures behind the actors take occ 0: brush({ z: Z.WALL, occ: 0 }) (a parallax-1 layer starts at occ 255).`;u.push(E),typeof console<"u"&&console.warn(`[bake] ${E}`)}}let V=0;for(let W in p)V+=p[W];p.total=V;let q=s*o/(a[0]*a[1]);return{layers:H,buffers:w,surface:x.surface,lights:h,dynamic:d,ctx:x,stats:{ms:p,screens:q,msPerScreen:V/Math.max(1e-6,q),joined:R,bevelPx:_,normalsJoined:G,orphans:I,layers:Z,warnings:u,hidden:g,wallOcc:J}}}var sh=xn.Z.WALL-.04,Hm=.08;function Vm(t){let e=dn(sh),n=dn(xn.playMax+.02),a=t.albedo,r=t.aux,s=t.w*t.h,o=0;for(let i=0;i<s;i++){let l=r[i*4];l>=e&&l<=n&&a[i*4+3]>=128&&o++}return s>0?o/s:0}function lh(t){let e=Wm({...t,budgetMs:0});for(;;){let n=e.next();if(n.done)return n.value}}function ch(t,e,n={}){let a=n.play??"SURFACE",r=e??t.bands.filter(o=>o.parallax!==1&&o.z<.97||o.name===a).map(o=>o.name),s=[];for(let o of r){let i=t.bands.find(l=>l.name===o);if(!i)throw new Error(`layersFromDepth: no band ${o}`);s.push({name:o.toLowerCase(),z:i.z,parallax:i.parallax,finish:o===a})}return s.sort((o,i)=>i.z-o.z)}var Ym=Object.freeze({top:!0,bottom:!0,left:!0,right:!0});function*Km(t,e,n,a,r){let s=e*n,o=new Uint8Array(s),i=new Uint8Array(s);a()&&(yield);let l=new Uint8Array(s),c=new Uint8Array(s);a()&&(yield);let f=n>512?31:63;for(let M=0;M<e;M++){let z=r.top?200:0;for(let x=0,p=M;x<n;x++,p+=e)z=t[p]?z<255?z+1:255:0,o[p]=z;z=r.bottom?200:0;for(let x=n-1,p=(n-1)*e+M;x>=0;x--,p-=e)z=t[p]?z<255?z+1:255:0,i[p]=z;(M&f)===f&&a()&&(yield)}for(let M=0;M<n;M++){let z=r.left?200:0;for(let x=0,p=M*e;x<e;x++,p++)z=t[p]?z<255?z+1:255:0,l[p]=z;z=r.right?200:0;for(let x=e-1,p=M*e+e-1;x>=0;x--,p--)z=t[p]?z<255?z+1:255:0,c[p]=z;(M&31)===31&&a()&&(yield)}a()&&(yield);let u=e+2,h=n+2,d=new Uint16Array(u*h),m=function*(){for(let M=1;M<=n;M++){(M&31)===0&&a()&&(yield);for(let z=1,x=M*u+1;z<=e;z++,x++){let p=d[x];if(p===0)continue;let b=d[x-1]+3;b<p&&(p=b),b=d[x-u]+3,b<p&&(p=b),b=d[x-u-1]+4,b<p&&(p=b),b=d[x-u+1]+4,b<p&&(p=b),d[x]=p}}for(let M=n;M>=1;M--){(M&31)===0&&a()&&(yield);for(let z=e,x=M*u+e;z>=1;z--,x--){let p=d[x];if(p===0)continue;let b=d[x+1]+3;b<p&&(p=b),b=d[x+u]+3,b<p&&(p=b),b=d[x+u+1]+4,b<p&&(p=b),b=d[x+u-1]+4,b<p&&(p=b),d[x]=p}}},w=new Uint8Array(s),y=new Uint8Array(s);a()&&(yield),d.fill(6e4),r.top||d.fill(0,0,u),r.bottom||d.fill(0,(h-1)*u,h*u);for(let M=0;M<h;M++)r.left||(d[M*u]=0),r.right||(d[M*u+u-1]=0);for(let M=0;M<n;M++){for(let z=0,x=M*e,p=(M+1)*u+1;z<e;z++,x++,p++)d[p]=t[x]?6e4:0;(M&127)===127&&a()&&(yield)}a()&&(yield),yield*m(),a()&&(yield);for(let M=0;M<n;M++){for(let z=0,x=M*e,p=(M+1)*u+1;z<e;z++,x++,p++){let b=(d[p]+1)/3|0;w[x]=b>255?255:b}(M&127)===127&&a()&&(yield)}a()&&(yield),d.fill(6e4);for(let M=0;M<n;M++){for(let z=0,x=M*e,p=(M+1)*u+1;z<e;z++,x++,p++)d[p]=t[x]?0:6e4;(M&127)===127&&a()&&(yield)}a()&&(yield),yield*m(),a()&&(yield);for(let M=0;M<n;M++){for(let z=0,x=M*e,p=(M+1)*u+1;z<e;z++,x++,p++){let b=(d[p]+1)/3|0;y[x]=b>255?255:b}(M&127)===127&&a()&&(yield)}return a()&&(yield),{up:o,dn:i,lf:l,rt:c,dist:w,distOut:y}}function*Zm(t,e){let n=8,a=t.w,r=t.h,s=t.pxW,o=t.pxH,i=s*o,l=t.kinds,c=t.mats,f=new Uint8Array(i),u=new Uint8Array(i),h=new Uint8Array(a*r);for(let v=0;v<a*r;v++)l[v]===Ue.EMPTY&&c[v]&&(h[v]=c[v]);let d=v=>v===Ue.BREAKABLE||v===Ue.CRUMBLE,m=v=>v===Ue.ONEWAY||v===Ue.LADDER||v===Ue.HAZARD||d(v);for(let v=0;v<r;v++)for(let A=0;A<a;A++){if(!m(l[v*a+A]))continue;let E=A-1,L=A+1;for(;E>=0&&m(l[v*a+E]);)E--;for(;L<a&&m(l[v*a+L]);)L++;let X=E>=0&&l[v*a+E]===Ue.EMPTY?c[v*a+E]:0,j=L<a&&l[v*a+L]===Ue.EMPTY?c[v*a+L]:0;if(X&&X===j){h[v*a+A]=X;continue}for(E=v-1,L=v+1;E>=0&&m(l[E*a+A]);)E--;for(;L<r&&m(l[L*a+A]);)L++;let P=E>=0&&l[E*a+A]===Ue.EMPTY?c[E*a+A]:0,Y=L<r&&l[L*a+A]===Ue.EMPTY?c[L*a+A]:0;P&&P===Y?h[v*a+A]=P:X&&P&&X===P||X&&Y&&X===Y?h[v*a+A]=X:j&&P&&j===P||j&&Y&&j===Y?h[v*a+A]=j:l[v*a+A]===Ue.BREAKABLE&&(h[v*a+A]=X||j||P||Y)}e()&&(yield);for(let v=0;v<r;v++){(v&7)===7&&e()&&(yield);for(let A=0;A<a;A++){let E=l[v*a+A],L=c[v*a+A],X=h[v*a+A];if(X)for(let P=0;P<n;P++)u.fill(X,(v*n+P)*s+A*n,(v*n+P)*s+A*n+n);if(E===Ue.EMPTY)continue;let j=L||1;if(Ga(E))for(let P=0;P<n;P++)f.fill(j,(v*n+P)*s+A*n,(v*n+P)*s+A*n+n);else if(E===Ue.SLOPE_R||E===Ue.SLOPE_L)for(let P=0;P<n;P++)for(let Y=0;Y<n;Y++){let k=E===Ue.SLOPE_R?Y:n-1-Y;P>=n-1-k&&(f[(v*n+P)*s+A*n+Y]=j)}}}e()&&(yield);let{up:w,dn:y,lf:M,rt:z,dist:x,distOut:p}=yield*Km(f,s,o,e,Ym),b=(v,A)=>v<0||A<0||v>=a||A>=r?Ue.SOLID:l[A*a+v],g=(v,A)=>v<0||A<0||v>=a||A>=r?0:c[A*a+v]||1,T=(v,A)=>Ga(b(v,A)),R=v=>v===Ue.SLOPE_R||v===Ue.SLOPE_L,_=new Float32Array(a*r),G=new Uint8Array(a*r),I=18;for(let v=0;v<r;v++){for(let A=0;A<a;A++){let E=0,L=0;for(let X=-1;X<=1;X++){let j=1;for(let P=1;;P++){let Y=v-P;if(Y<0)break;let k=A+Math.round(X*P*.5);if(k<0||k>=a){L++,P<=I&&(j=(P-1)/I);break}let F=l[Y*a+k];if(Ga(F)||R(F)){L++,P<=I&&(j=(P-1)/I);break}}E+=j}_[v*a+A]=E/3,G[v*a+A]=L}(v&7)===7&&e()&&(yield)}let B=(v,A)=>{for(v=v<0?0:v>=a?a-1:v,A=A<0?0:A>=r?r-1:A;A>0&&(Ga(l[A*a+v])||R(l[A*a+v]));)A--;return _[A*a+v]};e()&&(yield);let H=[],Z=[],J=[],V=[],q=[];for(let v=0;v<r;v++){let A=null,E=null;for(let L=0;L<=a;L++){let X=L<a?l[v*a+L]:-1,j=L<a?g(L,v):-1,P=b(L,v-1),Y=L<a&&(Ga(X)||X===Ue.ONEWAY)&&!Ga(P)&&!R(P);A&&(!Y||A.mat!==j||A.kind!==X)&&(A.sky/=A.len/n,H.push(A),A=null),Y&&(A||(A={tx:L,ty:v,x:L*n,y:v*n,len:0,mat:j,kind:X,sky:0}),A.len+=n,A.sky+=B(L,v-1));let k=L<a&&(Ga(X)||R(X))&&!T(L,v+1);E&&(!k||E.mat!==j)&&(Z.push(E),E=null),k&&(E||(E={tx:L,ty:v,x:L*n,y:(v+1)*n,len:0,mat:j,kind:X}),E.len+=n)}(v&31)===31&&e()&&(yield)}e()&&(yield);for(let v=0;v<a;v++){(v&31)===31&&e()&&(yield);for(let E of[-1,1]){let L=null;for(let X=0;X<=r;X++){let j=X<r?l[X*a+v]:-1,P=X<r?g(v,X):-1,Y=b(v+E,X),k=Ga(Y)||(E<0?Y===Ue.SLOPE_R:Y===Ue.SLOPE_L),F=X<r&&Ga(j)&&!k;L&&(!F||L.mat!==P)&&(J.push(L),L=null),F&&(L||(L={tx:v,ty:X,x:E<0?v*n:(v+1)*n,y:X*n,len:0,mat:P,kind:j,side:E}),L.len+=n)}}let A=null;for(let E=0;E<=r;E++){let L=E<r&&l[E*a+v]===Ue.LADDER;A&&!L&&(q.push(A),A=null),L&&(A||(A={tx:v,ty:E,x:v*n,y:E*n,len:0,mat:c[E*a+v],kind:Ue.LADDER}),A.len+=n)}}e()&&(yield);for(let v=0;v<r;v++)for(let A=0;A<a;A++){let E=l[v*a+A];if(!R(E))continue;let L=E===Ue.SLOPE_R?1:-1,X=g(A,v),j=A-L,P=v+1;if(j>=0&&j<a&&P<r&&l[P*a+j]===E&&g(j,P)===X)continue;let Y=0,k=0;for(;;){let F=A+L*Y,O=v-Y;if(F<0||F>=a||O<0||l[O*a+F]!==E||g(F,O)!==X)break;k+=B(F,O-1),Y++}V.push({tx:A,ty:v,x:L>0?A*n:(A+1)*n,y:(v+1)*n,len:Y*n,mat:X,kind:E,dir:L,sky:k/Y})}let W=[];e()&&(yield);for(let v=1;v<r;v++)for(let A=1;A<a;A++){let E=T(A-1,v-1),L=T(A,v-1),X=T(A-1,v),j=T(A,v),P=(E?1:0)+(L?1:0)+(X?1:0)+(j?1:0);if(P!==1&&P!==3)continue;let Y=P===1,k=(Y?E||X:!E||!X)?-1:1,F=(Y?E||L:!E||!L)?-1:1,O=Y?-k:k,$=Y?-F:F,rt=Y?A+(k<0?-1:0):A+(k<0?0:-1),Mt=Y?v+(F<0?-1:0):v+(F<0?0:-1);W.push({x:A*n,y:v*n,convex:Y,sx:O,sy:$,mat:g(rt,Mt)})}return{w:s,h:o,tw:a,th:r,solid:f,back:u,backTile:h,dist:x,distOut:p,up:w,dn:y,lf:M,rt:z,skyTile:_,roofTile:G,roofed:(v,A)=>{let E=v>>3,L=A>>3;return E<0||L<0||E>=a||L>=r?0:G[L*a+E]/3},tops:H,undersides:Z,walls:J,slopes:V,ladders:q,corners:W,sky:(v,A)=>B(v>>3,A>>3),solidAt:(v,A)=>v<0||A<0||v>=s||A>=o?255:f[A*s+v],distAt:(v,A)=>v<0||A<0||v>=s||A>=o?255:x[A*s+v]}}function Qm(t,e,n,a=1,r=255,s=1,o=t.h-1){let i=t.w,l=t.h,c=t.albedo,f=t.aux,u=i*4,h=0,d=0;s<1&&(s=1),o>l-1&&(o=l-1);for(let m=s;m<o;m++)for(let w=1,y=m*i+1;w<i-1;w++,y++){if(e&&!e[y]||n&&n[y])continue;let M=y*4,z=f[M];if(z===0||z<a||z>r||f[M+1]!==0)continue;let x=M-4,p=M+4,b=M-u,g=M+u;if(f[x]===0||f[p]===0||f[b]===0||f[g]===0||(f[x]===z?1:0)+(f[p]===z?1:0)+(f[b]===z?1:0)+(f[g]===z?1:0)<3)continue;d++;let T=c[M]<<16|c[M+1]<<8|c[M+2],R=c[x]<<16|c[x+1]<<8|c[x+2];if(R===T)continue;let _=c[p]<<16|c[p+1]<<8|c[p+2];if(_===T)continue;let G=c[b]<<16|c[b+1]<<8|c[b+2];if(G===T)continue;let I=c[g]<<16|c[g+1]<<8|c[g+2];if(I===T)continue;let B=b-4,H=b+4,Z=g-4,J=g+4;if((c[B]<<16|c[B+1]<<8|c[B+2])===T&&(c[J]<<16|c[J+1]<<8|c[J+2])===T||(c[H]<<16|c[H+1]<<8|c[H+2])===T&&(c[Z]<<16|c[Z+1]<<8|c[Z+2])===T)continue;h++;let V=R;R===_||R===G||R===I?V=R:_===G||_===I?V=_:G===I&&(V=G),c[M]=V>>16&255,c[M+1]=V>>8&255,c[M+2]=V&255}return{orphans:h,tested:d}}var E0=4,Cr=12;function ih(t,e,n=1,a=t.h-1){let r=t.w,s=t.h,o=t.albedo,i=t.aux,l=r*4,c=0;n<1&&(n=1),a>s-1&&(a=s-1);for(let f=n;f<a;f++)for(let u=1,h=f*r+1;u<r-1;u++,h++){let d=h*4,m=i[d];if(m===0||i[d+1]!==0||e&&e[h])continue;let w=o[d],y=o[d+1],M=o[d+2],z=d-4,x=d+4,p=d-l,b=d+l;if(i[z]!==0&&o[z]===w&&o[z+1]===y&&o[z+2]===M||i[x]!==0&&o[x]===w&&o[x+1]===y&&o[x+2]===M)continue;let g=i[p]!==0&&o[p]===w&&o[p+1]===y&&o[p+2]===M,T=i[b]!==0&&o[b]===w&&o[b+1]===y&&o[b+2]===M;if(g||T){let q=1;if(g)for(let W=p,v=f-1;q<E0&&v>=0&&i[W]!==0&&o[W]===w&&o[W+1]===y&&o[W+2]===M;W-=l,v--)q++;if(T)for(let W=b,v=f+1;q<E0&&v<s&&i[W]!==0&&o[W]===w&&o[W+1]===y&&o[W+2]===M;W+=l,v++)q++;if(q>=E0)continue}else{let q=p-4,W=p+4,v=b-4,A=b+4;if(i[q]!==0&&i[A]!==0&&o[q]===w&&o[q+1]===y&&o[q+2]===M&&o[A]===w&&o[A+1]===y&&o[A+2]===M||i[W]!==0&&i[v]!==0&&o[W]===w&&o[W+1]===y&&o[W+2]===M&&o[v]===w&&o[v+1]===y&&o[v+2]===M)continue}let R=i[z]!==0&&i[z+1]===0&&(i[z]>m?i[z]-m:m-i[z])<=Cr,_=i[x]!==0&&i[x+1]===0&&(i[x]>m?i[x]-m:m-i[x])<=Cr,G=!g&&i[p]!==0&&i[p+1]===0&&(i[p]>m?i[p]-m:m-i[p])<=Cr,I=!T&&i[b]!==0&&i[b+1]===0&&(i[b]>m?i[b]-m:m-i[b])<=Cr,B=R?o[z]<<16|o[z+1]<<8|o[z+2]:-1,H=_?o[x]<<16|o[x+1]<<8|o[x+2]:-2,Z=G?o[p]<<16|o[p+1]<<8|o[p+2]:-3,J=I?o[b]<<16|o[b+1]<<8|o[b+2]:-4,V=-1;R&&(B===H||B===Z||B===J)?V=z:_&&(H===Z||H===J)?V=x:G&&Z===J?V=p:R&&_?V=(u^f)&1?z:x:V=R?z:_?x:G?p:I?b:-1,!(V<0)&&(o[d]=o[V],o[d+1]=o[V+1],o[d+2]=o[V+2],i[d]=i[V],i[d+2]=i[V+2],i[d+3]=i[V+3],c++)}return c}function Jm(t,e=2,n=10,a=0,r=t.h,s=!0){let o=t.w,i=t.h,l=t.aux,c=o*4,f=0;a<0&&(a=0),r>i&&(r=i);for(let u=a;u<r;u++){let h=u>=e&&u<i-e;for(let d=0,m=u*c;d<o;d++,m+=4){let w=l[m];if(w===0)continue;let y=w+n;if(h&&d>=e&&d<o-e){let p=l[m-4];if(p!==0&&p<=y&&(p=l[m+4],p!==0&&p<=y&&(p=l[m-c],p!==0&&p<=y&&(p=l[m+c],p!==0&&p<=y&&(p=l[m-e*4],p!==0&&p<=y&&(p=l[m+e*4],p!==0&&p<=y&&(p=l[m-e*c],p!==0&&p<=y&&(p=l[m+e*c],p!==0&&p<=y&&(p=l[m-c-4],p!==0&&p<=y&&(p=l[m-c+4],p!==0&&p<=y&&(p=l[m+c-4],p!==0&&p<=y&&(p=l[m+c+4],p!==0&&p<=y))))))))))))continue}if(s&&h&&d>=e&&d<o-e){let p=l[m-4],b=1;if(p!==0&&p<=y&&(b++,p=l[m-8],p!==0&&p<=y&&b++),p=l[m+4],p!==0&&p<=y&&(b++,p=l[m+8],p!==0&&p<=y&&b++),b<=2||(p=l[m-c],b=1,p!==0&&p<=y&&(b++,p=l[m-2*c],p!==0&&p<=y&&b++),p=l[m+c],p!==0&&p<=y&&(b++,p=l[m+2*c],p!==0&&p<=y&&b++),b<=2))continue}let M=0,z=0;for(let p=-e;p<=e;p++){let b=u+p;if(!(b<0||b>=i))for(let g=-e;g<=e;g++){if(g===0&&p===0)continue;let T=d+g;if(T<0||T>=o)continue;let R=l[(b*o+T)*4];if(R===0||R>y){let _=1/(g*g+p*p);M+=g*_,z+=p*_}}}let x=Math.sqrt(M*M+z*z);if(x>1e-4){let p=Math.min(1,x/e)/x;l[m+2]=Math.round(M*p*127+128),l[m+3]=Math.round(z*p*127+128),f++}}}return f}function tp(t,e=1,n=t.h-1){let a=t.w,r=t.h,s=t.albedo,o=t.aux,i=a*4,l=0;e<1&&(e=1),n>r-1&&(n=r-1);for(let c=e;c<n;c++)for(let f=1,u=(c*a+1)*4;f<a-1;f++,u+=4){let h=o[u];if(h===0)continue;let d=s[u],m=s[u+1],w=s[u+2],y=o[u+2],M=o[u+3],z=u-4,x=u+4,p=u-i,b=u+i,g=o[z],T=g!==0&&s[z]===d&&s[z+1]===m&&s[z+2]===w&&(g>h?g-h:h-g)<=Cr;if(T&&o[z+2]===y&&o[z+3]===M)continue;g=o[x];let R=g!==0&&s[x]===d&&s[x+1]===m&&s[x+2]===w&&(g>h?g-h:h-g)<=Cr;if(R&&o[x+2]===y&&o[x+3]===M)continue;g=o[p];let _=g!==0&&s[p]===d&&s[p+1]===m&&s[p+2]===w&&(g>h?g-h:h-g)<=Cr;if(_&&o[p+2]===y&&o[p+3]===M)continue;g=o[b];let G=g!==0&&s[b]===d&&s[b+1]===m&&s[b+2]===w&&(g>h?g-h:h-g)<=Cr;if(G&&o[b+2]===y&&o[b+3]===M||!T&&!R&&!_&&!G)continue;let I=T?o[z+2]<<8|o[z+3]:-1,B=R?o[x+2]<<8|o[x+3]:-2,H=_?o[p+2]<<8|o[p+3]:-3,Z=G?o[b+2]<<8|o[b+3]:-4,J;T&&(I===B||I===H||I===Z)?J=z:R&&(B===H||B===Z)?J=x:_&&H===Z?J=p:T&&R?J=(f^c)&1?z:x:J=T?z:R?x:_?p:b,o[u+2]=o[J+2],o[u+3]=o[J+3],l++}return l}function ep(t){let e=t.aux,n=0;for(let a=0;a<e.length;a+=4)e[a]!==0&&n++;return n}fe();var Cs=.001,np={FOCUS_OFFSET_Y:-18,LOOKAHEAD_X:40,LOOKAHEAD_SPEED:110,LOOKAHEAD_EASE_PX:10,LOOKAHEAD_FLIP_TIME:.3,DEADZONE_X:24,AIR_BAND_Y:56,FALL_TRACK_SPEED:220,FALL_LOOK_Y:32,K_X:24,K_Y:5,K_FALL:10,LOOK_HOLD_TIME:.6,LOOK_PAN_Y:64,LOOK_PAN_SPEED:160,ZONE_BLEND_TIME:.4,FRAME_BOTTOM:30,FRAME_TOP:28,FRAME_SIDE:28,ARRIVE_LOOK_Y:0,ARRIVE_HOLD:.5,ARRIVE_EASE:40,LOCK_BLEND_TIME:.6,LOCK_PAN_SPEED:200,SHAKE_MAX_X:6,SHAKE_MAX_Y:4,SHAKE_SPEED:25,SHAKE_RESTART:.1,TRAUMA_DECAY:2,KICK_DECAY:14},ap=Object.freeze(["FOCUS_OFFSET_Y","LOOKAHEAD_X","LOOKAHEAD_SPEED","LOOKAHEAD_EASE_PX","DEADZONE_X","AIR_BAND_Y","FALL_TRACK_SPEED","FALL_LOOK_Y","LOOK_PAN_Y","LOOK_PAN_SPEED","FRAME_BOTTOM","FRAME_TOP","FRAME_SIDE","ARRIVE_LOOK_Y","ARRIVE_EASE","LOCK_PAN_SPEED","SHAKE_MAX_X","SHAKE_MAX_Y"]);function fh(t={}){let e=Rn(),n=t.viewW??e.w,a=t.viewH??e.h,r={...cr(np,ap,t.unit??[n,a]),...t.tuning||{}},s=t.seed??11,o=0,i=0,l=0,c=0,f=0,u=0,h=0,d=NaN,m=0,w=0,y=0,M=0,z=0,x=0,p=0,b=0,g=0,T=0,R=0,_=!1,G=0,I=0,B=n,H=a,Z=[],J=null,V=1,q=r.ZONE_BLEND_TIME,W=0,v=0,A=!1,E=0,L=0,X=0,j=0,P=0,Y=0,k=!1,F=0,O=r.LOCK_BLEND_TIME,$=0,rt=0,Mt=0,St=0,Nt=!1,It=!1,At=0,tt=0,zt=0,at=0,dt=ot=>{let ft=X+r.FRAME_SIDE-n,mt=E-r.FRAME_SIDE;return ft>mt?(ft+mt)/2:ot<ft?ft:ot>mt?mt:ot},vt=ot=>{let ft=j+r.FRAME_BOTTOM-a,mt=L-r.FRAME_TOP;return ft>mt?(ft+mt)/2:ot<ft?ft:ot>mt?mt:ot},kt=(ot,ft,mt)=>mt<=n?ft+(mt-n)/2:Wo(ot,ft,ft+mt-n),$t=(ot,ft,mt)=>mt<=a?ft+(mt-a)/2:Wo(ot,ft,ft+mt-a);function xt(ot,ft){for(let mt=0;mt<Z.length;mt++){let wt=Z[mt].rect;if(ot>=wt[0]&&ot<wt[0]+wt[2]&&ft>=wt[1]&&ft<wt[1]+wt[3])return Z[mt]}return null}function Gt(ot,ft){let mt=Math.floor(ot),wt=ot-mt;wt=wt*wt*(3-2*wt);let jt=(mt&1?-1:1)*(mt===0?1:.6+.4*cs(mt,ft)),nt=(mt&1?1:-1)*(mt===-1?1:.6+.4*cs(mt+1,ft));return jt+(nt-jt)*wt}let K=0,lt=0;function ht(){let ot=o+l,ft=i+w+y+P;if(J){if(J.type==="camera-offset"&&J.offset)ot+=J.offset[0],ft+=J.offset[1];else if(J.type==="camera-vista"){let jt=J.rect;ot=J.target?J.target[0]:jt[0]+jt[2]/2,ft=J.target?J.target[1]:jt[1]+jt[3]/2}}let mt=dt(ot-n/2),wt=vt(ft-a/2);if(J&&J.type==="camera-lock"){let jt=J.bounds||J.rect;J.lockX!==!1&&(mt=kt(mt,jt[0],jt[2])),J.lockY!==!1&&(wt=$t(wt,jt[1],jt[3]))}if(At=mt,tt=wt,F>0){let jt=F*F*(3-2*F),nt=kt(mt,$,rt-$);if(mt=k?zt+(nt-zt)*jt:mt+(nt-mt)*jt,Nt){let Pt=$t(wt,Mt,St-Mt);wt=k?at+(Pt-at)*jt:wt+(Pt-wt)*jt}}K=kt(mt,G,B),lt=$t(wt,I,H)}let ct={x:0,y:0,prevX:0,prevY:0,shakeX:0,shakeY:0,viewW:n,viewH:a,trauma:0,shakeEnabled:!0,tuning:r,get cx(){return ct.x+n/2},get cy(){return ct.y+a/2},get baseX(){return x},get baseY(){return p},get lookX(){return l},get lookSide(){return c},get zone(){return J},get locked(){return k},get lockWeight(){return F},get arriveLook(){return P},get window(){return[o-r.DEADZONE_X/2,i-r.AIR_BAND_Y,r.DEADZONE_X,r.AIR_BAND_Y*2]},setBounds(ot,ft,mt,wt){G=ot,I=ft,B=mt,H=wt},setZones(ot){Z=(ot||[]).filter(ft=>ft&&typeof ft.type=="string"&&ft.type.startsWith("camera-")&&ft.rect),J=null},setScene(ot){ct.setBounds(0,0,ot.pxW,ot.pxH),ct.setZones(ot.zones??(ot.def&&ot.def.zones)??null),k=!1,F=0,It=!1,P=0,Y=0},setRoom(ot){ct.setScene(ot)},setLock(ot,ft,mt){let wt=Math.min(ot,ft),jt=Math.max(ot,ft),nt=!!mt&&typeof mt.y0=="number"&&typeof mt.y1=="number",Pt=nt&&mt?Math.min(mt.y0,mt.y1):0,N=nt&&mt?Math.max(mt.y0,mt.y1):0;k&&wt===$&&jt===rt&&nt===Nt&&(!nt||Pt===Mt&&N===St)||($=wt,rt=jt,Nt=nt,Mt=Pt,St=N,O=mt&&typeof mt.blend=="number"?Math.max(0,mt.blend):r.LOCK_BLEND_TIME,It=!(mt&&typeof mt.blend=="number"),zt=x,at=p,F=0,k=!0,(!A||O<=0)&&(F=1))},clearLock(ot){ot&&typeof ot.blend=="number"?(O=Math.max(0,ot.blend),It=!1):k&&(O=r.LOCK_BLEND_TIME,It=!0),k=!1,(!A||O<=0)&&(F=0)},addTrauma(ot){ot>0&&((ct.trauma<=0||ot>=r.SHAKE_RESTART)&&(b=0,g++),ct.trauma=Wo(ct.trauma+ot,0,1))},kick(ot,ft){T+=ot,R+=ft},snap(ot,ft){o=ot.x+ot.w/2,i=ot.y+ot.h/2+r.FOCUS_OFFSET_Y,E=ot.x,L=ot.y,X=ot.x+ot.w,j=ot.y+ot.h,l=0,w=0,y=0,M=0,z=0,c=0,f=0,u=0,h=0,d=o,m=0,P=0,Y=0;let mt=ft||ot.camArrive;mt&&((mt.dirX>0||mt.dirX<0)&&(c=mt.dirX>0?1:-1,l=c*(r.LOOKAHEAD_X+r.DEADZONE_X/2)),(mt.dirY>0||mt.dirY<0)&&(P=(mt.dirY>0?1:-1)*r.ARRIVE_LOOK_Y,Y=r.ARRIVE_HOLD),ot.camArrive===mt&&(ot.camArrive=null)),k&&(F=1),J=xt(o,i),V=1,ht(),x=W=K,p=v=lt,T=R=0,ct.x=ct.prevX=x,ct.y=ct.prevY=p,ct.shakeX=ct.shakeY=0,A=!0},place(ot,ft){return o=ot+n/2,i=ft+a/2,l=0,w=0,y=0,M=0,z=0,c=0,f=0,u=0,h=0,d=o,m=0,P=0,Y=0,J=null,V=1,x=W=K=kt(ot,G,B),p=v=lt=$t(ft,I,H),T=R=0,ct.x=ct.prevX=x,ct.y=ct.prevY=p,ct.shakeX=ct.shakeY=0,A=!0,ct},placeCentre(ot,ft){return ct.place(ot-n/2,ft-a/2)},update(ot,ft){A||ct.snap(ft),ct.prevX=ct.x,ct.prevY=ct.y;let mt=ft.vx||0,wt=ft.vy||0,jt=ft.x+ft.w/2,nt=ft.y+ft.h/2+r.FOCUS_OFFSET_Y;E=ft.x,L=ft.y,X=ft.x+ft.w,j=ft.y+ft.h;let Pt=r.DEADZONE_X/2;jt>o+Pt?o=jt-Pt:jt<o-Pt&&(o=jt+Pt);let N=jt-d;d=jt,(N!==N||Math.abs(N)>32||ft.camHoldLook)&&(N=0);let U=N>0?1:N<0?-1:0;if(U!==0&&(U!==f&&(f=U,u=0,h=0),u+=N*U,h+=ot,f!==c&&(u>=r.DEADZONE_X||h>=r.LOOKAHEAD_FLIP_TIME-1e-6)&&(c=f,m=0),U===c)){let Bt=Vo(r.K_X,ot);m=Math.max(m,Math.min(Math.abs(mt),200));let qt=m*ot*(1-Bt)/Bt,Qt=c*(r.LOOKAHEAD_X+Pt+qt),te=Math.abs(Qt-l),se=r.LOOKAHEAD_SPEED*ot,ne=te>=r.LOOKAHEAD_EASE_PX?se:Math.max(se*.12,se*te/r.LOOKAHEAD_EASE_PX);l=Hr(l,Qt,ne)}let ut=ft.camAnchored!==void 0?ft.camAnchored:!!ft.onGround;if(_=!ut&&wt>r.FALL_TRACK_SPEED&&nt>i,ut||_?i=nt:nt<i-r.AIR_BAND_Y?i=nt+r.AIR_BAND_Y:nt>i+r.AIR_BAND_Y&&(i=nt-r.AIR_BAND_Y),w=Hr(w,_?r.FALL_LOOK_Y:0,120*ot),P!==0&&(ut&&Y>0&&(Y-=ot),Y<=0&&(P=Hr(P,0,r.ARRIVE_EASE*ot))),It){It=!1,ht();let Bt=k?zt:At,qt=k?at:tt,Qt=Math.abs(kt(At,$,rt-$)-Bt);Nt&&(Qt=Math.max(Qt,Math.abs($t(tt,Mt,St-Mt)-qt))),r.LOCK_PAN_SPEED>0&&Qt/r.LOCK_PAN_SPEED>O&&(O=Qt/r.LOCK_PAN_SPEED)}(k?F<1:F>0)&&(F=O>0?Hr(F,k?1:0,ot/O):k?1:0);let Dt=ft.camLook||0;Dt!==0&&Dt===z?M+=ot:(M=0,z=Dt),y=Hr(y,M>=r.LOOK_HOLD_TIME?Dt*r.LOOK_PAN_Y:0,r.LOOK_PAN_SPEED*ot);let Et=xt(jt,nt);if(Et!==J){ht();let Bt=V*V*(3-2*V);W+=(K-W)*Bt,v+=(lt-v)*Bt,q=Et&&Et.blend!==void 0?Et.blend:J&&J.blend!==void 0?J.blend:r.ZONE_BLEND_TIME,J=Et,V=q>0?0:1}V<1&&(V=Math.min(1,V+ot/q)),ht();let _t=V*V*(3-2*V),Lt=W+(K-W)*_t,Rt=v+(lt-v)*_t;V<1&&F<=0&&!(J&&J.type==="camera-lock")&&(Lt=kt(dt(Lt),G,B),Rt=$t(vt(Rt),I,H)),x+=(Lt-x)*Vo(r.K_X,ot),p+=(Rt-p)*Vo(_?r.K_FALL:r.K_Y,ot),Lt-x<Cs&&x-Lt<Cs&&(x=Lt),Rt-p<Cs&&p-Rt<Cs&&(p=Rt),x=kt(x,G,B),p=$t(p,I,H),ct.shake(ot)},shake(ot){let ft=0,mt=0;if(ct.trauma>0){let jt=b*r.SHAKE_SPEED,nt=g&1?-1:1;ft=r.SHAKE_MAX_X*ct.trauma*nt*Gt(jt,s+g*7),mt=r.SHAKE_MAX_Y*ct.trauma*Gt(jt-.5,s+57+g*13),ct.trauma=Math.max(0,ct.trauma-r.TRAUMA_DECAY*ot)}b+=ot;let wt=Vo(r.KICK_DECAY,ot);T-=T*wt,R-=R*wt,Math.abs(T)<.05&&(T=0),Math.abs(R)<.05&&(R=0),ct.shakeEnabled?(ft+=T,mt+=R):ft=mt=0,ct.x=x,ct.y=p,ct.shakeX=ft,ct.shakeY=mt},interp(ot,ft){return ft.x=ct.prevX+(ct.x-ct.prevX)*ot,ft.y=ct.prevY+(ct.y-ct.prevY)*ot,ft},sees(ot,ft,mt,wt,jt=16){return ot+mt>ct.x-jt&&ot<ct.x+n+jt&&ft+wt>ct.y-jt&&ft<ct.y+a+jt}};return ct}function rp(t){let e=new Map;return{name:t,register(n,a){e.set(n,a)},get(n){return e.get(n)},has(n){return e.has(n)},types(){return[...e.keys()]},unregister(n){return e.delete(n)},clear(){e.clear()},create(n,...a){let r=e.get(n);if(r===void 0)throw new Error(`${t} registry: unknown type "${n}" (registered: ${[...e.keys()].join(", ")||"none"})`);if(typeof r=="function")return r(...a);if(r&&typeof r.create=="function")return r.create(...a);throw new Error(`${t} registry: "${n}" has no factory`)}}}var QM=rp("entity");fn();Kr();var Ha=(t,e)=>t[e<=0?0:e>=t.length-1?t.length-1:e|0];function z0(t,e,n){if(n<=0)return t;if(n>=1)return e;let a=t*4096+Math.round(n*4095),r=e,s=uh.get(r);s||(s=new Map,uh.set(r,s));let o=s.get(a);if(o===void 0){let i=Ja(t),l=Ja(e);o=Yo(Ho(i[0],l[0],n),Ho(i[1],l[1],n),Ho(i[2],l[2],n)),s.set(a,o)}return o}var uh=new Map;var bi=.05,js=7,_i=.64,Us=.94,hh=.03,vi=1e-9,Bs=["FRONT","HERO","ACTOR","SURFACE","PROP","WALL"],op=[{name:"fore",z:.14,parallax:1.1},{name:"near",z:.06,parallax:1.25}],Zn=t=>Math.round(t*1e4)/1e4,ki=t=>typeof t=="number"?tr(t).map(Zn):[Zn(t[0]),Zn(t[1]),Zn(t[2])],to=(t,e,n)=>[Zn(t[0]+(e[0]-t[0])*n),Zn(t[1]+(e[1]-t[1])*n),Zn(t[2]+(e[2]-t[2])*n)],eo=t=>.2126*t[0]+.7152*t[1]+.0722*t[2],ip=t=>t<=.04045?t/12.92:Math.pow((t+.055)/1.055,2.4),sp=t=>t<=.0031308?t*12.92:1.055*Math.pow(t,1/2.4)-.055,Eo=Object.freeze({floor:Object.freeze({near:.1,far:.42}),hue:.5,form:.5,keepShade:.5}),dh=Object.freeze({near:.14,far:.5}),lp=.18,Ai=Object.freeze({sun:Object.freeze({shadowStrength:1,shadowLength:120,farShadowAir:.35,cast:Object.freeze({enabled:!0,dist:160}),cookie:Object.freeze({kind:"cloud",contrast:.34,scale:240,coverage:.6,softness:.5,speed:6,wind:Object.freeze([1,.2]),fps:6,far:0,aspect:1.5,farAspect:3})}),shafts:Object.freeze({enabled:!0,intensity:.6,levels:3,sky:.15,streak:Object.freeze({contrast:.3})})});function mh(t={}){let e=typeof t.planes=="number"||t.planes==null?Array.from({length:t.planes??3},()=>({})):t.planes,n=e.length;if(n<1||n>js)throw new Error(`layerStack: 1 to ${js} background planes (got ${n})`);let a=n<=5?.68:n===6?.66:_i,r=n<=6?.92:Us,s=[],o=new Map,i=e.map((k,F)=>{let O=Zn(typeof k.z=="number"?k.z:typeof k.depth=="number"?_i+(Us-_i)*k.depth:n===1?.8:a+(r-a)*F/(n-1)),$=String(k.name??`bg${F+1}`);if(!(O>=_i-vi&&O<=Us+vi))throw new Error(`layerStack: plane "${$}" z ${O} is outside ${_i} \u2026 ${Us}`);let rt={name:$.toLowerCase(),band:$.toUpperCase(),z:O,parallax:k.parallax??NaN,haze:k.haze??NaN,color:k.color!=null?ki(k.color):[],hex:0,slot:"bg1",detail:k.detail??NaN,floor:0};return typeof k.floor=="number"&&o.set(rt,k.floor),rt}).sort((k,F)=>k.z-F.z);for(let k=0;k<n;k++){let F=i[k],O=i[k-1];if(O&&F.z-O.z<bi-vi)throw new Error(`layerStack: planes "${O.name}" (z ${O.z}) and "${F.name}" (z ${F.z}) are closer than ${bi}`);if(Number.isNaN(F.parallax)&&(F.parallax=Math.min(15,Math.max(1,Math.round((.75-(F.z-.68)*(.5/.24))*16)))/16,O&&F.parallax>=O.parallax&&(F.parallax=Math.max(1/32,O.parallax-1/16))),!(F.parallax>0&&F.parallax<1))throw new Error(`layerStack: plane "${F.name}" parallax must be in (0, 1)`);F.slot=k===0?"bg1":k===1?"bg2":"bg3",Number.isNaN(F.detail)&&(F.detail=Zn(1-.6*(n>1?k/(n-1):.5)))}let l=typeof t.near=="number"||t.near==null?op.slice(0,Math.max(0,Math.min(2,t.near??1))):t.near,c=String(t.play??"SURFACE").toUpperCase();if(!Bs.includes(c))throw new Error(`layerStack: play must be one of ${Bs.join(", ")}`);let f={};for(let k of Bs)f[k]=Zo[k];let u=(k,F,O)=>{let $=k.toUpperCase();if($ in f||$==="SKY")throw new Error(`layerStack: layer name "${k}" is taken`);return f[$]={z:F,parallax:O},$},h=[];for(let k of l){if(!(k.z>0&&k.z<Zo.FRONT.z-bi+vi&&k.parallax>1))throw new Error(`layerStack: near plane "${k.name}" needs z < 0.25 and parallax > 1`);h.push(u(k.name,k.z,k.parallax))}for(let k of i)h.push(u(k.name,k.z,k.parallax));h.push(c),f.SKY={z:1,parallax:typeof t.sky=="object"&&t.sky.parallax||Zo.SKY.parallax},t.sky&&h.push("SKY");let d=Qo(f),m=ch(d,h,{play:c});for(let k=1;k<m.length;k++)if(m[k-1].z-m[k].z<bi-vi)throw new Error(`layerStack: layers "${m[k-1].name}" and "${m[k].name}" are closer than ${bi} in z`);let w=m.length-1;1+w>qe&&s.push(`layerStack: ${w} parallax layers, the renderer scrolls ${qe-1} on their own (MAX_CLS ${qe}): the farthest will move with the play plane`);let y=typeof t.haze=="string"?{preset:t.haze}:t.haze||{};if(y.preset!=null&&y.preset!=="day")throw new Error(`layerStack: haze preset "${y.preset}" (known: 'day')`);let M=y.preset==="day";for(let k of["color","near"]){let F=y[k];typeof F=="number"&&!Number.isInteger(F)&&s.push(`layerStack: haze.${k} is a COLOUR (0xRRGGBB or linear [r, g, b]); ${F} reads as black. Shares are haze.from / haze.to`)}let z=ki(y.color??[.52,.52,.52]),x=y.near!=null?ki(y.near):to([0,0,0],z,.4),p=i[0].z,b=i[n-1].z,g=(k,F)=>{let O=.46;if(n>1&&k<F){let $=Math.sqrt(Math.log(1-k)/Math.log(1-F));O=Math.min(p-.02,Math.max(0,(p-$*b)/(1-$)))}return Zn(O)},T=(k,F)=>Math.min(1,Math.max(0,(k-F)/(1-F))),R=(k,F)=>Math.min(.97,Math.max(.005,ip(Math.min(1,Math.max(0,k)))/Math.max(F,1e-4))),_=y.floor??(M?Eo.floor:null),G=_==null?null:typeof _=="number"?{near:_,far:_}:{near:_.near??Eo.floor.near,far:_.far??Eo.floor.far},I=Math.min(.97,Math.max(.01,y.to??.7)),B=Math.min(I,Math.max(.005,y.from??I*.34));if(G){let k=eo(z),F=k;for(let O=0;O<4;O++){y.to==null&&(I=Math.max(.01,R(G.far,F))),y.from==null&&(B=Math.min(I,R(n>1?G.near:G.far,k)));let $=g(B,I);k=eo(to(x,z,T(p,$))),F=eo(to(x,z,T(b,$)))}}let H=g(B,I),Z=k=>T(k,H),J=Zn(-Math.log(1-I)/(2*Z(b)*Z(b))),V=(k,F)=>Zn(-Math.log(1-k)/(2*Z(F)*Z(F))),q={};for(let k=0;k<n;k++){let F=i[k],O=Z(F.z),$=k<2||n===3,rt=o.get(F)??NaN;(!Number.isNaN(F.haze)||F.color.length>0||!Number.isNaN(rt))&&!$&&(s.push(`layerStack: plane "${F.name}" shares the bg3 haze slot with the planes behind bg2: its own haze / color is ignored`),F.haze=NaN,F.color=[],rt=NaN),F.color.length||(F.color=to(x,z,O)),F.haze=Zn(Number.isNaN(F.haze)?Number.isNaN(rt)?1-Math.exp(-2*J*O*O):R(rt,eo(F.color)):Math.min(.97,Math.max(0,F.haze))),F.hex=Pl(F.color),F.floor=Zn(sp(F.haze*eo(F.color))),$&&(q[F.slot]={density:V(F.haze,F.z),color:F.color})}let W={},v=typeof y.keepShade=="number"?Math.min(1,Math.max(0,y.keepShade)):M?Eo.keepShade:null;if(t.fog!==!1&&(W.fog={...M?{hue:Eo.hue,form:Eo.form}:{},...v!=null?{keepShade:v}:{},...t.fog||{},density:J,start:H,near:x,far:z,layers:q}),t.ambient){let k=ki(t.ambient.from),F=ki(t.ambient.to),O=$=>n>1?$/(n-1):1;W.ambient={bg1:to(k,F,O(0))},n>1&&(W.ambient.bg2=to(k,F,O(1))),n>2&&(W.ambient.bg3=to(k,F,(O(2)+1)/2))}let A=k=>{let F=String(k).toUpperCase(),O=d.Z[F];if(typeof O!="number")throw new Error(`layerStack: no layer "${k}"`);return Bs.includes(F)?[d.playMin,d.behind]:[O-hh,Math.min(1,O+hh)]},E=(k,F)=>{let O=A(k),$=A(F),rt=O[1]<=$[1]?O:$,Mt=rt===O?$:O,St=(rt[1]+Mt[0])/2,Nt=Mt[0]-rt[1]>=.01;return{zNear:Zn(Nt?rt[1]:St-.005),zFar:Zn(Nt?Mt[0]:St+.005)}},L=t.light??(M?"day":!1);if(typeof L=="string"&&L!=="day")throw new Error(`layerStack: light preset "${L}" (known: 'day')`);if(L){let k=typeof L=="object"?L:{},F={};if(k.shadows!==!1){let O={...Ai.sun,...k.shadows||{}};for(let $ in O)$!=="cookie"&&$!=="cast"&&(F[$]=O[$]);F.cast={...Ai.sun.cast,...k.shadows&&k.shadows.cast||{}}}if(k.cookie!==!1&&(F.cookie={...Ai.sun.cookie,...k.cookie||{}},F.cookie.wind=[F.cookie.wind[0],F.cookie.wind[1]],F.cookie.far>0&&F.cookie.kind!=="cloud"&&(s.push(`layerStack: light.cookie.far ${F.cookie.far} with a dapple cookie would boil over the planes behind the play plane (not rigid): held at 0. kind: 'cloud' lies in each plane's own px and may`),F.cookie.far=0)),Object.keys(F).length&&(W.sun=F),k.shafts!==!1){let O={...Ai.shafts,...k.shafts||{}};O.streak={...Ai.shafts.streak,...k.shafts&&k.shafts.streak||{}};let $=n>1?E(i[0].name,i[Math.min(2,n-1)].name):E(c,i[0].name);O.zNear==null&&(O.zNear=$.zNear),O.zFar==null&&(O.zFar=$.zFar),W.shafts=O}}let X=y.limit,j=X===!1?null:typeof X=="number"?{near:X,far:X}:{near:(X&&X.near)??dh.near,far:(X&&X.far)??dh.far},P=!1,Y=k=>{if(P||!j||t.fog===!1)return"";P=!0;let F=[];for(let $=0;$<n;$++){let rt=i[$],Mt=n>1?j.near+(j.far-j.near)*$/(n-1):j.far;rt.floor>Mt+.005&&F.push(`${rt.name} ${rt.floor.toFixed(2)} (limit ${Mt.toFixed(2)}, haze ${Math.round(rt.haze*100)} %)`)}if(!F.length)return"";let O=`layerStack: ${k}: the haze lifts black to ${F.join(", ")} (sRGB 0..1). Nothing on those planes shows darker, so the picture loses its dark end and reads washed out. Fit the shares to a floor (haze: { preset: 'day', color } or haze.floor: { near, far }), lower haze.from / haze.to, give a plane its own floor, or darken haze.near; haze.limit / haze.daylight: false silence this`;return s.push(O),O};if((y.daylight===!0||M&&y.daylight!==!1)&&Y("daylight haze"),!t.quiet)for(let k of s)console.warn(k);return{layers:m,depth:d,env:W,planes:i,warnings:s,tone(k,F,O=.5){let $=i.find(rt=>rt.name===String(k).toLowerCase());return $?z0(F,$.hex,Math.min(1,$.haze*O)):(A(k),F)},between:E,apply(k){let F=k;W.fog&&(F.fog={...F.fog||{},...W.fog}),W.ambient&&(F.ambient={...F.ambient||{},...W.ambient});let O=[],$=St=>typeof St=="object"&&St!==null?JSON.stringify(St):String(St),rt=(St,Nt,It,At=[])=>{let tt=Nt&&typeof Nt=="object"?Nt:{},zt={...St,...tt};for(let at in St){if(At.includes(at)){zt[at]=St[at]&&typeof St[at]=="object"?rt(St[at],tt[at],`${It}.${at}`):tt[at]??St[at];continue}tt[at]!==void 0&&$(tt[at])!==$(St[at])&&O.push(`${It}.${at} ${$(tt[at])} (stack: ${$(St[at])})`)}return zt};if(W.sun&&(F.sun=rt(W.sun,F.sun,"sun",["cookie","cast"])),W.shafts&&(F.shafts=rt(W.shafts,F.shafts,"shafts",["streak"])),O.length){let St=`layerStack.apply: the env's own values are kept where it sets them: ${O.join(", ")}. The stack's light preset does not replace an explicit field; drop it from the env to take the stack's, or pass it to layerStack({ light }) to say it once`;s.includes(St)||(s.push(St),t.quiet||console.warn(St))}let Mt=F.sky;if(y.daylight!==!1&&Mt&&Mt.top&&Mt.bottom&&Mt.top.length>=3&&Mt.bottom.length>=3){let St=.5*(eo(Mt.top)+eo(Mt.bottom))*(typeof Mt.gain=="number"?Mt.gain:1);if(St>=lp){let Nt=Y(`a daylight env (sky luma ${St.toFixed(2)})`);Nt&&!t.quiet&&console.warn(Nt)}}return k}}}fn();var dw=Object.freeze([1,.75,.5]);var mw=new Float32Array(2);fe();Or();ko();qa();var cp=256,vw=Object.freeze(["flat","plane","round","relief"]),kw=Object.freeze(["sphere","dome","cylinder","cylinderX","cone"]),Aw=Object.freeze(["courses","boards","panels","tiles","scales","weave","clumps","streaks","cells","grain","marks","none"]),Tw=Object.freeze(["move","turn","warp","flow","cycle","flicker"]),Sw=Object.freeze(["wind","wave","ripple","noise","pulse","disturb"]),Ew=Object.freeze(["mass","opening","accent","light"]),zw=Object.freeze(["wobble","chip","scallop","step"]),ph=7,fp=1.5,xh=.025,yh=.04,Mh=12,wh=.7;var ha=t=>typeof t=="number"&&Number.isFinite(t),no=t=>Array.isArray(t)&&t.length===2&&ha(t[0])&&ha(t[1]),Ur=t=>Number.isInteger(t)&&t>=0&&t<=16777215,Lo=t=>ha(t)&&t>=0&&t<=1;function Fa(t){if(!t||typeof t!="object")return null;if(Array.isArray(t.box)&&t.box.length===4&&t.box.every(ha))return t.box.slice();if(Array.isArray(t.outline)&&t.outline.length>=3&&t.outline.every(no)){let e=1/0,n=1/0,a=-1/0,r=-1/0;for(let s of t.outline)s[0]<e&&(e=s[0]),s[1]<n&&(n=s[1]),s[0]>a&&(a=s[0]),s[1]>r&&(r=s[1]);return[e,n,a-e,r-n]}return null}function F0(t){let e=(t.planes||[]).filter(i=>i&&typeof i.name=="string"&&ha(i.depth)),n=e.find(i=>i.name==="sky")||null,a=e.filter(i=>i!==n),r=a.find(i=>i.depth===0)||null,s=a.filter(i=>i.depth>0).sort((i,l)=>i.depth-l.depth).slice(0,js),o=a.filter(i=>i.depth<0).sort((i,l)=>l.depth-i.depth).slice(0,2);return{sky:n,play:r,back:s,front:o}}function up(t){let{sky:e,back:n,front:a}=F0(t),r=n.length?n:[{name:"bg1",depth:.5}],s=r.length,o=r.map((f,u)=>{let h={name:f.name,depth:s===1?.55:.12+.88*u/(s-1)};return ha(f.parallax)&&f.parallax>0&&f.parallax<1&&(h.parallax=f.parallax),h}),i=a.map((f,u)=>({name:f.name,z:u===0?.14:.06,parallax:ha(f.parallax)&&f.parallax>1?f.parallax:u===0?1.1:1.25})),l=t.light&&t.light.haze||{},c={};return Ur(l.color)&&(c.color=l.color),Lo(l.to)&&(c.to=Math.min(.97,Math.max(.01,l.to))),Lo(l.from)&&(c.from=Math.min(c.to??.7,Math.max(.005,l.from))),{planes:o,near:i,sky:!!e,haze:c,quiet:!0,...t.tones==="seen"?{fog:!1}:{}}}var Xs=t=>{let e=t/255;return e<=.04045?e/12.92:Math.pow((e+.055)/1.055,2.4)},zo=t=>[Xs(t>>16&255),Xs(t>>8&255),Xs(t&255)];function Fo(t,e){let n=t.material||{},a=Array.isArray(n.ramp)?n.ramp:e[n.ramp];return a&&a.length?a[Math.max(0,Math.min(a.length-1,Number.isInteger(n.body)?n.body:a.length>>1))]:Ur(t.tone)?t.tone:8421504}function hp(t,e,n,a){if(a[0]=0,a[1]=0,!!t){if(t.kind==="plane")a[1]=-Math.sin((t.pitch||0)*Math.PI/180)*.9,a[0]=-Math.sin((t.yaw||0)*Math.PI/180)*.9;else if(t.kind==="round"){let r=t.of||"sphere",s=t.bands>1?t.bands:5,o=i=>(Math.min(s-1,Math.floor(i*s))+.5)/s*2-1;r!=="cylinderX"&&(a[0]=o(e)*.9),r==="sphere"||r==="cylinderX"?a[1]=o(n)*.9:r==="dome"&&(a[1]=-(1-Math.min(1,Math.floor(n*s)/s))*.9)}}}function L0(t,e={}){if(!t||!no(t.size))throw new Error("blockoutScene: the plan has no size (run validatePlan)");let n=e.view??[t.size[0],t.size[1]],a=Me(n),r=no(t.scene)?t.scene:t.size,s=Math.max(n[0],Math.round(r[0]/t.size[0]*n[0])),o=Math.max(n[1],Math.round(r[1]/t.size[1]*n[1])),i=Math.min(n[0],n[1]),l=e.seed??t.seed??1,{sky:c,play:f,back:u,front:h}=F0(t);if(!f)throw new Error("blockoutScene: the plan has no play plane (a plane with depth 0)");let d=mh(up(t)),m={[f.name]:d.layers.find(K=>K.finish)?.name??"surface"};for(let K of u)m[K.name]=K.name.toLowerCase();u.length||(m.bg1="bg1");for(let K of h)m[K.name]=K.name.toLowerCase();c&&(m.sky="sky");let w=t.palette&&t.palette.ramps||{},y=[...d.warnings],M=(t.shapes||[]).filter(K=>K&&m[K.plane]&&K.shape),z=e.figures===!1?M.filter(K=>K.figure!==!0):M,x=new Map;if(c&&t.tones!=="seen")for(let K of z)mp(K)&&x.set(K.id,pp(K,w));let p=t.light&&t.light.key&&ha(t.light.key.azimuth)?t.light.key.azimuth*Math.PI/180:null,b=p===null?void 0:[Math.cos(p),-Math.sin(p)],g=[0,0],T={};for(let K of u)T[K.name]=d.planes.find(lt=>lt.name===K.name.toLowerCase())?.detail??1;let R=(K,lt,ht,ct)=>{let ot=ct.shape,ft=Fa(ot);if(!ft)return;let mt=Bt=>Bt*lt.w,wt=Bt=>Bt*lt.h,jt=Math.round(mt(ft[0])),nt=Math.round(wt(ft[1])),Pt=Math.round(mt(ft[0]+ft[2])),N=Math.round(wt(ft[1]+ft[3])),U=Fo(ct,w),ut=ct.material||{},Dt=ct.form||null,Et=Math.max(1,Pt-jt),_t=Math.max(1,N-nt);lt.brush({emis:ut.emis?Math.round(ut.emis):0,nx:0,ny:0,mat:ut.light||0});let Rt=Dt&&(Dt.kind==="plane"||Dt.kind==="round")?Mp(lt,jt,nt,Et,_t):null;if(Array.isArray(ot.outline)?lt.poly(ot.outline.map(Bt=>[mt(Bt[0]),wt(Bt[1])]),U):ot.kind==="ellipse"?lt.ellipse((jt+Pt)/2,(nt+N)/2,Et/2,_t/2,U):lt.rect(jt,nt,Et,_t,U),Rt)for(let Bt=Math.max(0,nt);Bt<Math.min(lt.h,N);Bt++)for(let qt=Math.max(0,jt);qt<Math.min(lt.w,Pt);qt++){let Qt=(Bt*lt.w+qt)*4,te=((Bt-nt)*Et+(qt-jt))*4;lt.aux[Qt]===0||(lt.albedo[Qt]<<16|lt.albedo[Qt+1]<<8|lt.albedo[Qt+2])!==U||Rt[te+3]!==0&&(Rt[te]<<16|Rt[te+1]<<8|Rt[te+2])===U||(hp(Dt,(qt-jt+.5)/Et,(Bt-nt+.5)/_t,g),lt.setNormal(qt,Bt,g[0],g[1]))}},_=[],G=[...c?[c]:[],...u.slice().reverse(),f,...h];for(let K of G){let lt=m[K.name],ht=z.filter(ct=>ct.plane===K.name);ht.length&&(ht.sort((ct,ot)=>{let ft=Fa(ct.shape),mt=Fa(ot.shape);return(mt?mt[2]*mt[3]:0)-(ft?ft[2]*ft[3]:0)}),_.push({name:`plan:${K.name}`,paint:ct=>{let ot=ct.layers[lt];if(!ot){ct.warn(`blockout: no layer "${lt}" for plane "${K.name}"`);return}let ft=ct.defs[lt],mt=K===f||h.includes(K),wt=[0,0,ot.w,ot.h];for(let jt of ht){let nt=jt.material||{},N=(jt.role==="light"||jt.role==="opening"||nt.emis>0||jt.figure===!0)&&nt.cast!=="none"?{...nt,cast:"none"}:nt;ot.brush({z:ft.z,occ:mt?N.cast==="slab"?255:N.cast==="form"?Xa:0:0,emis:0,nx:0,ny:0});let U=x.get(jt.id);if(U){xp(ot,Fa(jt.shape),U,i,l);continue}if(e.paint)try{let ut=e.paint,Dt={short:i,seed:l+_.length*131+ht.indexOf(jt)},Et=ut.shapeOf(jt.shape,wt,Dt),_t=ut.formOf(jt.form||{kind:"flat"},wt,{...Dt,shape:Et,light:b}),Lt=ut.materialOf(N.ramp!=null?N:{...N,ramp:[Fo(jt,w)]},w,{...Dt,detail:T[K.name]});ut.paintSurface(ot,Et,_t,Lt,{z:ft.z,ztest:!1});continue}catch(ut){ct.warn(`blockout: shape "${jt.id}" fell back to a flat fill (${ut.message})`)}R(ct,ot,lt,jt)}ot.brush({z:ft.z,occ:0,emis:0,nx:0,ny:0,mat:0})}}))}let I=t.light||{},B=I.key||null,H={};if(B&&ha(B.azimuth)){let K=ht=>Math.round(ht*1e4)/1e4,lt=s0({azimuth:B.azimuth,elevation:ha(B.elevation)?B.elevation:45,behind:!!B.behind,color:zo(Ur(B.color)?B.color:16777215).map(K),intensity:ha(B.intensity)?B.intensity:1,unit:a});H.sun=lt.sun,lt.rim&&(H.rim=lt.rim)}if(I.fill&&Lo(I.fill.near)&&Lo(I.fill.far)){let K=Ur(I.haze&&I.haze.color)?zo(I.haze.color):[1,1,1],lt=Math.max(K[0],K[1],K[2],.001),ht=ct=>K.map(ot=>Math.round(Xs(ct*255)*(.5+.5*(ot/lt))*1e4)/1e4);H.ambient={near:ht(I.fill.near),far:ht(I.fill.far)}}let Z=c?z.filter(K=>K.plane==="sky"):[];if(Z.length){let K=Z.slice().sort((ct,ot)=>(Fa(ct.shape)||[0,0])[1]-(Fa(ot.shape)||[0,0])[1]),lt=x.get(K[0].id),ht=x.get(K[K.length-1].id);H.sky={top:zo(lt?lt[0]:Fo(K[0],w)),bottom:zo(ht?ht[ht.length-1]:Fo(K[K.length-1],w))}}let J={};for(let K of d.layers){let lt=Array.isArray(K.parallax)?K.parallax:[K.parallax,K.parallax];J[K.name]=[Math.round(n[0]+(s-n[0])*lt[0]),Math.round(n[1]+(o-n[1])*lt[1])]}let V=K=>(J[K]||[s,o])[0],q=K=>(J[K]||[s,o])[1],W=(K,lt,ht,ct)=>{let ot=0,ft=1/0,mt=V(m[K.plane]),wt=q(m[K.plane]);for(let jt of z){let nt=jt.material&&jt.material.emis,Pt=jt.plane===K.plane&&nt>0?Fa(jt.shape):null;if(!Pt)continue;let N=Math.max(Pt[0]*mt-lt,0,lt-(Pt[0]+Pt[2])*mt),U=Math.max(Pt[1]*wt-ht,0,ht-(Pt[1]+Pt[3])*wt),ut=Math.hypot(N,U);ut<=ct&&ut<ft&&(ft=ut,ot=Math.round(nt))}return ot},v=(I.lamps||[]).filter(K=>m[K.plane]&&ha(K.x)&&ha(K.y)).map(K=>{let lt=Math.round(K.x*V(m[K.plane])),ht=Math.round(K.y*q(m[K.plane])),ct=Math.max(2,Math.round((K.radius||.15)*i)),ot=W(K,lt,ht,ct);return{x:lt,y:ht,layer:m[K.plane],color:Ur(K.color)?K.color:16777215,radius:ct,...ot?{emis:ot}:{}}}),A=(I.mirrors||[]).filter(K=>m[K.plane]&&ha(K.line)).map(K=>({axis:K.axis==="x"?"x":"y",line:Math.round(K.line*(K.axis==="x"?V(m[K.plane]):q(m[K.plane]))),layer:m[K.plane]})),E=(K,lt="")=>{let ht=lt?V(lt):s,ct=lt?q(lt):o;return[Math.round(K[0]*ht),Math.round(K[1]*ct),Math.max(1,Math.round(K[2]*ht)),Math.max(1,Math.round(K[3]*ct))]},L=new Map(z.map(K=>[K.id,K])),X=(t.motion||[]).filter(K=>L.has(K.shape)).map(K=>{let lt=L.get(K.shape);return{shape:K.shape,layer:m[lt.plane],op:K.op,field:K.field??null,amp:Math.max(1,Math.round((K.amp??.006)*i)),period:K.period??null,box:E(Fa(lt.shape)||[0,0,1,1],m[lt.plane])}}),j=(t.regions||[]).filter(K=>K&&Array.isArray(K.box)).map(K=>({name:K.name,shape:K.shape??null,box:E(K.box)})),P=M.filter(K=>K.figure===!0&&Fa(K.shape)).map(K=>({id:K.id,layer:m[K.plane],box:E(Fa(K.shape),m[K.plane])})),Y=new Set;for(let K of t.palette&&t.palette.colors||[])Ur(K)&&Y.add(K);for(let K of Object.values(w))if(Array.isArray(K))for(let lt of K)Ur(lt)&&Y.add(lt);for(let K of x.values())for(let lt of K)Y.add(lt);let k=cp-Math.max(0,e.spare??40),F=H.ambient||{near:[.1,.1,.1],far:[.1,.1,.1]},O=H.sun?H.sun.color.map(K=>K*(H.sun.intensity??1)*1.75):null,$=new Map(d.planes.map(K=>[K.name,K])),rt=new Map,Mt=[],St=[],Nt=[],It=new Set,At=[0,0,0],tt=(K,lt,ht,ct,ot,ft)=>{let mt=`${lt}|${ht}|${ct}|${ot?ot.haze:0}|${ft}`;if(It.has(mt))return;It.add(mt);let wt=O?Mh:1,jt=ct?Mh:1;for(let nt of lt){let Pt=zo(nt);for(let N=0;N<wt;N++)for(let U=0;U<jt;U++){let ut=wt>1?(N/(wt-1))**3:0,Dt=jt>1?(U/(jt-1))**3:0,Et=0;for(let Rt=0;Rt<3;Rt++)At[Rt]=Pt[Rt]*(ht[Rt]+(O?O[Rt]*ut:0)+(ct?ct[Rt]*Dt:0)),At[Rt]>Et&&(Et=At[Rt]);if(Et>wh)for(let Rt=0;Rt<3;Rt++)At[Rt]*=wh/Et;if(ot)for(let Rt=0;Rt<3;Rt++)At[Rt]+=(ot.color[Rt]-At[Rt])*ot.haze;let _t=Kl(At),Lt=rt.get(_t);Lt===void 0?(rt.set(_t,Mt.length),Mt.push(_t),St.push(ft),Nt.push(K)):St[Lt]<ft&&(St[Lt]=ft,Nt[Lt]=K)}}};for(let K of z){let lt=K.material||{},ht=K.plane,ct=m[ht],ot=Fa(K.shape);if(ht==="sky"||!ot||lt.light&&lt.light.unlit||lt.emis>0||h.some(Lt=>Lt.name===ht))continue;let ft=Array.isArray(lt.ramp)?lt.ramp:w[lt.ramp],mt=ft?Math.max(0,Math.min(ft.length-1,Number.isInteger(lt.body)?lt.body:ft.length>>1)):0,wt=ft&&ft.length?ft.slice(Math.max(0,mt-2),mt+3).filter(Ur):[Fo(K,w)];if(!wt.length)continue;let jt=ht===f.name?null:$.get(ct),nt=jt&&t.tones!=="seen"&&jt.haze>0?jt:null,Pt=(ht===f.name?1:.7)*(ot[2]*ot[3]<.01?.8:1),N=ht===f.name?F.near:F.far,[U,ut,Dt,Et]=E(ot,ct),_t=!1;for(let Lt of v){if(Lt.layer!==ct)continue;let Rt=Math.max(U-Lt.x,0,Lt.x-(U+Dt)),Bt=Math.max(ut-Lt.y,0,Lt.y-(ut+Et));Rt*Rt+Bt*Bt>=Lt.radius*Lt.radius||(_t=!0,tt(K.id,wt,N,zo(Lt.color).map(qt=>qt*fp),nt,Pt))}_t||tt(K.id,wt,N,null,nt,Pt)}let zt=Mt.length,at=new Float64Array(zt),dt=new Float64Array(zt),vt=new Float64Array(zt),kt=new Float64Array(zt).fill(1/0);for(let K=0;K<zt;K++){let lt=Ja(Mt[K]);at[K]=lt[0],dt[K]=lt[1],vt[K]=lt[2]}let $t=K=>{let lt=Ja(K);for(let ht=0;ht<zt;ht++){let ct=(at[ht]-lt[0])**2+(dt[ht]-lt[1])**2+(vt[ht]-lt[2])**2;ct<kt[ht]&&(kt[ht]=ct)}};for(let K of Y)$t(K);for(;;){let K=-1,lt=xh*xh;for(let ht=0;ht<zt;ht++){let ct=kt[ht]*St[ht]*St[ht];ct>lt&&(lt=ct,K=ht)}if(K<0)break;if(Y.size>=k){let ht=0,ct=-1;for(let ot=0;ot<zt;ot++)kt[ot]>ht&&(ht=kt[ot],ct=ot);Math.sqrt(ht)>yh&&y.push(`blockout: the palette is full (${Y.size} of ${k} colours): a lit tone of shape "${Nt[ct]}" is left ${Math.sqrt(ht).toFixed(3)} (Oklab) from its nearest entry, far enough to snap to another hue (${yh} at most); merge ramps in the plan or lower \`spare\``);break}Y.add(Mt[K]),$t(Mt[K])}let{start:xt,first:Gt}=dp(t,n);return{stack:d,stages:_,size:[s,o],view:n,seed:l,env:H,key:B,layerOf:m,layerBox:J,lamps:v,mirrors:A,motion:X,regions:j,figures:P,colors:[...Y],start:xt,first:Gt,warnings:y}}function dp(t,e){let n=e??t.size,a=no(t.scene)?t.scene:t.size,r=Math.max(n[0],Math.round(a[0]/t.size[0]*n[0])),s=Math.max(n[1],Math.round(a[1]/t.size[1]*n[1])),o=no(t.start)&&Lo(t.start[0])&&Lo(t.start[1]),i=o?t.start:[0,1],l=Math.max(0,Math.min(r-n[0],Math.round(i[0]*r-n[0]/2))),c=Math.max(0,Math.min(s-n[1],Math.round(i[1]*s-n[1]/2)));return{size:[r,s],start:o?[Math.round(i[0]*r),Math.round(i[1]*s)]:[l+(n[0]>>1),c+(n[1]>>1)],first:[l,c,n[0],n[1]]}}function mp(t){let e=t.shape,n=t.material||{};return t.plane==="sky"&&e&&Array.isArray(e.box)&&e.kind!=="ellipse"&&!e.edge&&!(n.emis>0)&&(!t.form||t.form.kind==="flat")&&(!n.pattern||n.pattern.kind==="none")}function pp(t,e){let n=t.material||{},a=Array.isArray(n.ramp)?n.ramp:e[n.ramp],r=Fo(t,e);if(!a||a.length<2)return[r];let s=a.length,o=Math.max(0,Math.min(s-1,Number.isInteger(n.body)?n.body:s>>1)),i=Ja(r),l=Ja(a[Math.max(0,o-1)]),c=Ja(a[Math.min(s-1,o+1)]),f=[];for(let u=0;u<ph;u++){let h=u/(ph-1)*2-1,d=h<0?l:c,m=Math.abs(h)*.6,w=Yo(i[0]+(d[0]-i[0])*m,i[1]+(d[1]-i[1])*m,i[2]+(d[2]-i[2])*m);f[f.length-1]!==w&&f.push(w)}return f}function xp(t,e,n,a,r){let s=Math.max(0,Math.round(e[0]*t.w)),o=Math.min(t.w,Math.round((e[0]+e[2])*t.w)),i=Math.max(0,Math.round(e[1]*t.h)),l=Math.min(t.h,Math.round((e[1]+e[3])*t.h)),c=n.length;if(c<2||l-i<c*3){t.rect(s,i,o-s,l-i,n[c>>1]);return}let f=(l-i)/c,u=Math.min(f*.3,a*.02),h=2*Math.PI/(a*1.3),d=r%97*.37;for(let m=s;m<o;m++){let w=i;for(let y=0;y<c;y++){let M=Math.sin(m*h+y*1.7+d)+.5*Math.sin(m*h*2.3+y*2.9+d),z=y===c-1?l:Math.max(w,Math.min(l,Math.round(i+f*(y+1)+u*M)+(m+y&1)));z>w&&t.rect(m,w,1,z-w,n[y]),w=z}}}function gh(t,e,n={}){if(!t||!no(t.size))throw new Error("planGrid: the plan has no size (run validatePlan)");let a=e??t.size,r=no(t.scene)?t.scene:t.size,s=Math.max(a[0],Math.round(r[0]/t.size[0]*a[0])),o=Math.max(a[1],Math.round(r[1]/t.size[1]*a[1])),i=Math.ceil(s/8),l=Math.ceil(o/8),{play:c}=F0(t),f=Array.from({length:l},()=>new Array(i).fill("."));for(let h of t.shapes||[]){let d=h&&h.material,m=h&&Fa(h.shape);if(!m||!c||h.plane!==c.name||!d||d.cast!=="slab"||h.role==="light"||h.role==="opening"||h.figure===!0)continue;let w=h.shape,y=Math.max(0,Math.round(m[0]*s/8)),M=Math.max(0,Math.round(m[1]*o/8)),z=Math.min(i,Math.max(y+1,Math.round((m[0]+m[2])*s/8))),x=Math.min(l,Math.max(M+1,Math.round((m[1]+m[3])*o/8)));for(let p=M;p<x;p++)for(let b=y;b<z;b++){let g=(b+.5)*8/s,T=(p+.5)*8/o;(Array.isArray(w.outline)?yp(w.outline,g,T):w.kind!=="ellipse"||((g-m[0]-m[2]/2)/(m[2]/2))**2+((T-m[1]-m[3]/2)/(m[3]/2))**2<=1)&&(f[p][b]="#")}}let u=Math.max(0,Math.min(i>>2,Math.round(n.ends??0)));for(let h=0;h<l;h++)for(let d=0;d<u;d++)f[h][d]="#",f[h][i-1-d]="#";if(n.slopes){let h=(d,m)=>d<0||d>=i||m<0||m>=l?"#":f[m][d];for(let d=1;d<l-1;d++)for(let m=1;m<i-1;m++)h(m,d)!=="."||h(m,d+1)!=="#"||h(m,d-1)!=="."||(h(m+1,d)==="#"&&h(m+1,d-1)==="."&&h(m-1,d)==="."?f[d][m]="/":h(m-1,d)==="#"&&h(m-1,d-1)==="."&&h(m+1,d)==="."&&(f[d][m]="\\"))}return S0(f.map(h=>h.join("")),{"/":[Ue.SLOPE_R,1],"\\":[Ue.SLOPE_L,1]},{seed:t.seed??1})}function yp(t,e,n){let a=!1;for(let r=0,s=t.length-1;r<t.length;s=r++){let o=t[r],i=t[s];o[1]>n!=i[1]>n&&e<(i[0]-o[0])*(n-o[1])/(i[1]-o[1])+o[0]&&(a=!a)}return a}function Mp(t,e,n,a,r){let s=new Uint8Array(a*r*4);for(let o=0;o<r;o++)for(let i=0;i<a;i++){let l=e+i,c=n+o;if(l<0||c<0||l>=t.w||c>=t.h)continue;let f=(c*t.w+l)*4,u=(o*a+i)*4;s[u]=t.albedo[f],s[u+1]=t.albedo[f+1],s[u+2]=t.albedo[f+2],s[u+3]=t.aux[f]}return s}fe();fe();function bh(t,e,n,a){return n=Math.max(0,Math.round(n)),a=Math.max(0,Math.round(a)),{x:Math.round(t),y:Math.round(e),w:n,h:a,m:new Uint8Array(n*a),f:null}}function _a(t,e,n,a){let r=bh(t,e,n,a);return r.m.fill(1),r}function qs(t,e,n,a,r){let s=bh(t,e,n,a);for(let o=0;o<s.h;o++)for(let i=0;i<s.w;i++){let l=r(s.x+i,s.y+o);s.m[o*s.w+i]=l>0?l>=255?255:l<1?1:l|0:0}return s}function _h(t,e,n,a=0,r=0){if(t.length<(e|0)*(n|0))throw new Error(`shapeMask: mask has ${t.length} px, needs ${(e|0)*(n|0)}`);return{x:Math.round(a),y:Math.round(r),w:e|0,h:n|0,m:t,f:null}}function vh(t,e,n){let a=e-t.x,r=n-t.y;return a>=0&&r>=0&&a<t.w&&r<t.h?t.m[r*t.w+a]:0}function kh(t){if(t.f)return t.f;let e=t.w,n=t.h,a=e*n,r=t.m,s=new Uint16Array(a),o=6e4;for(let m=0;m<a;m++)s[m]=r[m]?o:0;let i=(m,w)=>m<0||w<0||m>=e||w>=n?0:s[w*e+m];for(let m=0;m<n;m++)for(let w=0;w<e;w++){let y=m*e+w;if(!s[y])continue;let M=Math.min(i(w-1,m)+3,i(w,m-1)+3,i(w-1,m-1)+4,i(w+1,m-1)+4);M<s[y]&&(s[y]=M)}let l=0,c=new Uint8Array(a);for(let m=n-1;m>=0;m--)for(let w=e-1;w>=0;w--){let y=m*e+w;if(!s[y])continue;let M=Math.min(i(w+1,m)+3,i(w,m+1)+3,i(w+1,m+1)+4,i(w-1,m+1)+4);M<s[y]&&(s[y]=M);let z=Math.min(255,Math.max(1,Math.round(s[y]/3)));c[y]=z,z>l&&(l=z)}let f=new Uint8Array(a),u=new Uint8Array(a),h=new Uint8Array(a),d=new Uint8Array(a);for(let m=0;m<n;m++)for(let w=0;w<e;w++){let y=m*e+w;r[y]&&(f[y]=Math.min(255,(m>0?f[y-e]:0)+1),h[y]=Math.min(255,(w>0?h[y-1]:0)+1))}for(let m=n-1;m>=0;m--)for(let w=e-1;w>=0;w--){let y=m*e+w;r[y]&&(u[y]=Math.min(255,(m<n-1?u[y+e]:0)+1),d[y]=Math.min(255,(w<e-1?d[y+1]:0)+1))}return t.f={dist:c,raw:s,up:f,dn:u,lf:h,rt:d,max:l},t.f}function Ah(t){let e=kh(t),n=t.w,a=t.h,r=n*a,s=new Uint8Array(r);for(let h=0;h<r;h++)s[h]=t.m[h];let o=new Uint16Array(r);for(let h=0;h<r;h++)o[h]=s[h]?0:6e4;let i=(h,d)=>h<0||d<0||h>=n||d>=a?6e4:o[d*n+h];for(let h=0;h<a;h++)for(let d=0;d<n;d++){let m=h*n+d;o[m]&&(o[m]=Math.min(o[m],i(d-1,h)+3,i(d,h-1)+3,i(d-1,h-1)+4,i(d+1,h-1)+4))}let l=new Uint8Array(r);for(let h=a-1;h>=0;h--)for(let d=n-1;d>=0;d--){let m=h*n+d;o[m]&&(o[m]=Math.min(o[m],i(d+1,h)+3,i(d,h+1)+3,i(d+1,h+1)+4,i(d-1,h+1)+4),l[m]=Math.min(255,Math.max(1,Math.round(o[m]/3))))}let c=Math.ceil(n/4),f=Math.ceil(a/4),u=new Uint8Array(c*f);return{w:n,h:a,tw:c,th:f,solid:s,back:new Uint8Array(r),backTile:u,dist:e.dist,distOut:l,up:e.up,dn:e.dn,lf:e.lf,rt:e.rt,skyTile:new Float32Array(c*f).fill(1),roofTile:u,roofed:()=>0,sky:()=>1,tops:[],undersides:[],walls:[],slopes:[],ladders:[],corners:[],solidAt:(h,d)=>h<0||d<0||h>=n||d>=a?0:s[d*n+h],distAt:(h,d)=>h<0||d<0||h>=n||d>=a?0:e.dist[d*n+h]}}fe();qa();fe();fe();qa();fe();var R0=()=>({joint:0,corner:0,id:0,lx:0,ly:0,w:0,h:0,cx:0,cy:0,row:0,tall:0});function I0(t={}){let e=Me(t.unit),n=t.courses&&t.courses.length?t.courses.slice():[8,7,9,8,7,9].map(V=>e.px(V,2)),a=n.length,r=new Int32Array(a+1);for(let V=0;V<a;V++)r[V+1]=r[V]+n[V];let s=r[a],o=Math.max(4,t.joint??e.px(18)),i=Math.max(0,Math.min(o/2-1,t.jitter??e.px(5))),l=t.tall??.27,c=t.seed??0,f=t.chamfer!==!1,u=Math.max(1,t.mortar??1),h=R0(),d=0,m=0,w=0,y=1,M=0,z=1,x=0,p=0,b=0,g=0,T=0,R=0,_=0,G=0,I=(V,q)=>V*o+Math.round((de(V,q,c+1)-.5)*2*i),B=V=>de(V,17,c)*o|0,H=(V,q)=>{let W=B(q),v=V+W,A=Math.floor(v/o),E=I(A,q),L=I(A+1,q);v<E?(A--,L=E,E=I(A,q)):v>=L&&(A++,E=L,L=I(A+1,q)),d=A,m=E-W,w=L-W},Z=(V,q)=>l>0&&de(V,q,c+3)<l;function J(V,q){if(V=Math.floor(V),q=Math.floor(q),V<y||V>=M||q<z||q>=x){let j=Math.floor(q/s),P=q-j*s,Y=a-1;for(;P<r[Y];)Y--;let k=j*a+Y,F=j*s+r[Y],O,$,rt=F,Mt=n[Y],St,Nt=k,It=0;if((k&1)===0)H(V,k),O=m,$=w,St=d,Z(d,k)&&(It=1,Mt+=n[(Y+1)%a]);else{H(V,k-1);let At=d,tt=m,zt=w;if(Z(At,k-1)){It=1,O=tt,$=zt,St=At,Nt=k-1;let at=n[(Y-1+a)%a];rt=F-at,Mt+=at}else{H(V,k),O=m,$=w,St=d;let at=B(k-1),dt=At,vt=tt;for(;vt>O;){if(dt--,Z(dt,k-1)){O=vt;break}vt=I(dt,k-1)-at}for(dt=At,vt=zt;vt<$;){if(dt++,Z(dt,k-1)){$=vt;break}vt=I(dt+1,k-1)-at}}}y=O,M=$,z=rt,x=rt+Mt,T=O,R=rt,_=$-O,G=Mt,p=de(St,Nt,c+2),b=Nt,g=It}let W=V-T,v=q-R,A=_,E=G,L=W<u||v<u||A<4?1:0,X=0;return!L&&f&&A>=6&&(W===u||W===A-1)&&(v===u||v===E-1)&&(L=1,X=1),h.joint=L,h.corner=X,h.id=p,h.lx=W,h.ly=v,h.w=A,h.h=E,h.cx=T+A/2,h.cy=R+E/2,h.row=b,h.tall=g,h}return{at:J,cell:h,period:s}}function Th(t={}){let e=Me(t.unit),n=Math.max(2,t.width??e.px(5)),a=Math.max(6,t.length??e.px(34)),r=t.jitter??.45,s=t.gap??1,o=t.seed??0,i=t.nails!==!1,l={...R0(),nail:0},c=1e9,f=1,u=0,h=0,d=(w,y)=>Math.round(y*a+(de(y,w,o+5)-.5)*a*r)+(de(w,9,o)*a|0);function m(w,y){w=Math.floor(w),y=Math.floor(y);let M=Math.floor(y/n),z=y-M*n;if(M!==c||w<f||w>=u){let b=Math.floor((w-(de(M,9,o)*a|0))/a),g=d(M,b),T=d(M,b+1);for(;w<g;)b--,T=g,g=d(M,b);for(;w>=T;)b++,g=T,T=d(M,b+1);c=M,f=g,u=T,h=de(b,M,o+7)}let x=w-f,p=u-f;return l.joint=s>0&&z<s||x===0?1:0,l.corner=0,l.nail=i&&!l.joint&&n>=4&&(x===2||x===p-3)&&z===n+s>>1?1:0,l.nail&&de(c,f,o+8)<.4&&(l.nail=0),l.id=h,l.lx=x,l.ly=z,l.w=p,l.h=n,l.cx=f+p/2,l.cy=M*n+n/2,l.row=M,l.tall=0,l}return{at:m,cell:l}}function Sh(t={}){let e=Me(t.unit),n=Math.max(3,t.w??e.px(24)),a=Math.max(3,t.h??e.px(16)),r=t.offset??0,s=t.jitter??0,o=t.seam??1,i=t.bevel??0,l=t.rivet??0,c=t.seed??0,f={...R0(),edge:0,rivet:0},u=(d,m)=>d*n+Math.round((m&1)*r*n)+(s>0?Math.round((de(d,m,c+1)-.5)*s*n):0);function h(d,m){d=Math.floor(d),m=Math.floor(m);let w=Math.floor(m/a),y=m-w*a,M=Math.floor((d-Math.round((w&1)*r*n))/n),z=u(M,w),x=u(M+1,w);for(;d<z;)M--,x=z,z=u(M,w);for(;d>=x;)M++,z=x,x=u(M+1,w);let p=d-z,b=x-z;if(f.joint=p<o||y<o?1:0,f.corner=0,f.edge=0,!f.joint&&i>0&&(p<o+i||y<o+i?f.edge=1:(p>=b-i||y>=a-i)&&(f.edge=-1)),f.rivet=0,!f.joint&&l>0&&b>2*l+4&&a>2*l+2){let g=p===o+l||p===o+l+1||p===b-l-1||p===b-l-2,T=y===o+l||y===a-l-1;g&&T&&(f.rivet=1)}return f.id=de(M,w,c+2),f.lx=p,f.ly=y,f.w=b,f.h=a,f.cx=z+b/2,f.cy=w*a+a/2,f.row=w,f.tall=0,f}return{at:h,cell:f}}function Eh(t,e,n,a={}){let r=a.freq??.022/Ve(),s=Math.max(.1,a.aspect??2.5),o=Math.sqrt(s),i=nn(t*r/o,e*r*o,n+61);return i>1-(a.up??.3)?1:i<(a.down??.1)?-1:0}var Ke={dz:0,nx:0,ny:0,emis:-1},da=3,ao=(t,e,n,a)=>n/t.du<da||a/t.dv<da||(e.detail??1)<.34,Ti=(t,e,n)=>t.du>e||t.dv>n,La=(t,e,n,a)=>n>1&&t+(e-Math.floor(e))+n>=a+1;function Si(t,e,n,a,r,s,o){let i=1;for(;n*i<2*da*a&&i<1024;)i*=2;let l=n*i,c=(Math.floor(t/l)+.5)*l;return o?br(e,c,r,s,.4,l):br(c,e,r,s,2.5,l)}var qn=Object.freeze({courses:Object.freeze([18,8]),boards:Object.freeze([34,5]),panels:Object.freeze([24,16]),tiles:Object.freeze([12,12]),scales:Object.freeze([10,8]),weave:Object.freeze([6,6]),clumps:Object.freeze([11,8]),streaks:Object.freeze([70,5]),cells:Object.freeze([17,28]),grain:Object.freeze([38,10])});function gr(t,e,n){if(typeof t=="number"){let a=Math.max(2,t),r=a/Math.min(e,n);return[Math.max(2,Math.round(e*r)),Math.max(2,Math.round(n*r))]}return t&&t.length>=2?[Math.max(2,t[0]),Math.max(2,t[1])]:[e,n]}var Ei={up:.3,down:.1,freq:.022,aspect:2.5},zi={cell:8,aspect:1.4,gap:.14,lightY:-1},Gs={fx:.014,fy:.2,amount:.3},$s={size:[17,28],shear:.35},Ws={big:1,bigFreq:.016,mid:1,cell:7,small:.035,course:10,run:38,align:"rows",grain:1},wp={big:1,bigFreq:.016,mid:0,small:0,course:10,run:38,align:"rows",grain:1};function Ro(t,e={}){let n=Me(e.unit),a=e.seed??0,r=e.step??-1,s=e.relief??2,o=Math.max(1,e.joint??1),i=e.along==="v";switch(t){case"none":return gp;case"courses":{let[l,c]=gr(e.cell,n.px(qn.courses[0]),n.px(qn.courses[1])),f=Math.round(c),u={courses:f>=6?[f,f-1,f+1]:[f],joint:l,jitter:(e.jitter??.28)*l,tall:f>=4?e.tall??.2:0,mortar:o,seed:a},h=I0(u),d=[],m=w=>d[w]||(d[w]=I0({...u,joint:l*w,jitter:u.jitter*w,tall:0}));return(w,y)=>{let M=l/w.du,z=c/w.dv,x=z>da?z:da;if(M<x&&z>=da&&(y.detail??1)>=.34){let g=2;for(;g<8&&M*g<x;)g*=2;let T=m(M*g<x?1024:g).at(Math.floor(w.u),Math.floor(w.v));return M*g<x?T.ly<o||La(T.ly,w.v,w.dv,T.h)?(Ke.dz=s,r):Si(w.u,T.cy,l,w.du,a,y):T.joint||La(T.lx,w.u,w.du,T.w)||La(T.ly,w.v,w.dv,T.h)?(Ke.dz=s,r):br(T.cx,T.cy,a,y,2.5,l*g)}let p=h.at(Math.floor(w.u),Math.floor(w.v)),b=br(p.cx,p.cy,a,y,2.5,l);return ao(w,y,l,c)?Ti(w,l,c)?0:b:p.joint||La(p.lx,w.u,w.du,p.w)||La(p.ly,w.v,w.dv,p.h)?(Ke.dz=s,r):b}}case"boards":{let[l,c]=gr(e.cell,n.px(qn.boards[0]),n.px(qn.boards[1])),f=Th({width:Math.round(c),length:l,jitter:e.jitter??.45,gap:o,nails:!!e.nails,seed:a});return(u,h)=>{let d=i?u.v:u.u,m=i?u.u:u.v,w=i?u.dv:u.du,y=i?u.du:u.dv,M=f.at(Math.floor(d),Math.floor(m)),z=br(i?M.cy:M.cx,i?M.cx:M.cy,a,h,i?.4:2.5,l);return l/w<da&&c/y>=da&&(h.detail??1)>=.34?o>0&&M.ly<o||La(M.ly,m,y,M.h)?(Ke.dz=s,r):Si(d,M.cy,l,w,a,h,i):l/w<da||c/y<da||(h.detail??1)<.34?w>l||y>c?0:z:M.joint||La(M.lx,d,w,M.w)||La(M.ly,m,y,M.h)?(Ke.dz=s,r):M.nail?-1:z}}case"tiles":case"panels":{let[l,c]=gr(e.cell,n.px(qn[t][0]),n.px(qn[t][1])),f=e.stagger??(t==="tiles"?.5:0),u=Sh({w:Math.round(l),h:Math.round(c),offset:f,jitter:e.jitter??0,seam:o,bevel:e.bevel??0,seed:a});return(h,d)=>{let m=u.at(Math.floor(h.u),Math.floor(h.v)),w=br(m.cx,m.cy,a,d,1.6,l);if((d.detail??1)>=.34){let y=l/h.du<da,M=c/h.dv<da;if(y&&!M)return m.ly<o||La(m.ly,h.v,h.dv,m.h)?(Ke.dz=s,r):Si(h.u,m.cy,l,h.du,a,d);if(M&&!y&&f===0&&!(e.jitter>0))return m.lx<o||La(m.lx,h.u,h.du,m.w)?(Ke.dz=s,r):Si(h.v,m.cx,c,h.dv,a,d,!0)}return ao(h,d,l,c)?Ti(h,l,c)?0:w:m.joint||La(m.lx,h.u,h.du,m.w)||La(m.ly,h.v,h.dv,m.h)?(Ke.dz=s,r):w+m.edge}}case"scales":{let[l,c]=gr(e.cell,n.px(qn.scales[0]),n.px(qn.scales[1]));return(f,u)=>{let h=Math.floor(f.v/c),d=h&1?l/2:0,m=Math.floor((f.u-d)/l),w=br((m+.5)*l+d,(h+.5)*c,a,u,1.6,l);if(l/f.du<da&&c/f.dv>=da&&(u.detail??1)>=.34)return f.v-h*c>=c-f.dv?(Ke.dz=s,r):Si(f.u,(h+.5)*c,l,f.du,a,u);if(ao(f,u,l,c))return Ti(f,l,c)?0:w;let y=(f.u-d-m*l-l/2)/(l/2),M=(f.v-h*c)/c;if(y*y+M*M>1)return Ke.dz=s,r;let z=M+f.dv/c,x=Math.abs(y)+f.du/(l/2);if(y*y+z*z>1||x*x+M*M>1)return Ke.dz=-1,w;Ke.nx=y>.5?.3:y<-.5?-.3:0,Ke.ny=M<.3?-.25:0;let p=de(m,h,a+571),b=u.vary??.3;return w+(p<b*.5?-1:p>1-b*.4?1:0)}}case"weave":{let[l,c]=gr(e.cell,n.px(qn.weave[0]),n.px(qn.weave[1]));return(f,u)=>{let h=Math.floor(f.u/l),d=Math.floor(f.v/c),m=br((h+.5)*l,(d+.5)*c,a,u,1,l*3);if(ao(f,u,l,c))return Ti(f,l,c)?0:m;let w=f.u-h*l,y=f.v-d*c;return(h+d&1)===0?y<f.dv*o||y>=c-f.dv*.999?r:(Ke.ny=y<c/2?-.3:.3,Ke.dz=-1,m):w<f.du*o||w>=l-f.du*.999?(Ke.dz=s,r):(Ke.nx=w<l/2?-.3:.3,Ke.dz=1,m-(w<f.du*(o+1)||w>=l-f.du*2?1:0))}}case"clumps":{let[l,c]=gr(e.cell,n.px(qn.clumps[0]),n.px(qn.clumps[1])),f=e.gap??.14,u=e.lightV??-1;return(h,d)=>{if(ao(h,d,l,c))return br(h.u,h.v,a,d,1.4,l*2);zi.cell=c,zi.aspect=l/c,zi.gap=f,zi.lightY=u;let m=Hs(h.u,h.v,a+573,zi);return m<0&&(Ke.dz=Math.min(s,1)),m}}case"streaks":{let[l,c]=gr(e.cell,n.px(qn.streaks[0]),n.px(qn.streaks[1])),f=e.amount??.3;return(u,h)=>{let d=i?u.v:u.u,m=i?u.u:u.v,w=i?u.du:u.dv;return c/w<2||(h.detail??1)<.34?0:(Gs.fx=1/l,Gs.fy=1/c,Gs.amount=f,Fh(d,m,a+575,Gs)?r:0)}}case"cells":{let[l,c]=gr(e.cell,n.px(qn.cells[0]),n.px(qn.cells[1])),f=e.cracks??.35,u=e.shear??.35;return(h,d)=>{$s.size[0]=l,$s.size[1]=c,$s.shear=u,Fi(h.u,h.v,a+577,$s);let m=d.vary??.3,w=(oa.id>>>4)%100/100,y=w<m*.6?-1:w>1-m*.5?1:0;return ao(h,d,l,c)?Ti(h,l,c)?0:y:oa.edge*Math.min(l,c)<Math.max(h.du,h.dv)*.9&&((oa.id^oa.nid)>>>3)%100<f*100?(Ke.dz=s,r):y}}case"grain":{let l=n.k,c=e.small??.035,f=e.align??"rows",[u,h]=gr(e.cell,n.px(qn.grain[0]),n.px(qn.grain[1])),d=Math.max(3,Math.round(h*.7));return(m,w)=>{let y=ao(m,w,d*2,d)?wp:Ws;return y.bigFreq=.016/l,y.course=h,y.run=u,y.align=f,y.big=(w.vary??.3)>0?1:0,y===Ws&&(Ws.cell=d,Ws.small=m.du>1.5||m.dv>1.5?0:c),Lh(Math.floor(m.u),Math.floor(m.v),a+579,y)}}case"marks":{let l=e.amount??.05;return(c,f)=>{if((f.detail??1)<.67)return 0;let u=Math.max(c.du,c.dv),h=u>1.5;if(h&&!(c.x===c.x&&c.y===c.y))return 0;let d=Math.floor(h?c.x:c.u),m=Math.floor(h?c.y:c.v);return de(d>>1,m,a+581)<(h?l/u:l)*(.4+1.6*nn(d*.045,m*.045,a+582))?r:0}}default:throw new Error(`patternOf: unknown kind '${t}' (courses, boards, panels, tiles, scales, weave, clumps, streaks, cells, grain, marks, none)`)}}var gp=()=>0;function br(t,e,n,a,r,s){let o=a.vary??.3;return o<=0?0:(Ei.up=o,Ei.down=o/3,Ei.aspect=r,Ei.freq=.4/Math.max(4,s),Eh(t,e,n+583,Ei))}function zh(t,e){let n=e.wear;if(!n)return 0;let a=Me(e.unit),r=typeof n=="number"?bp:n,s=typeof n=="number"?n:n.amount??.5;if(s<=0||(e.detail??1)<.67)return 0;let o=Math.max(3,r.run??a.px(5,3)),i=Math.max(o*2,r.cluster??a.px(26)),l=(e.seed??0)+587;if(i/Math.max(t.du,t.dv)<o)return 0;let c=nn(t.u/i,t.v/i,l);if(c<.56)return 0;let f=t.x,u=t.y;t.uy!==0&&(f=Math.floor(t.x*t.ux+t.y*t.uy),u=Math.floor(t.y*t.ux-t.x*t.uy));let h=u>>1,d=de(h>>1,3,l+1)*o,m=Math.floor(f+d),w=Math.floor(m/o),y=m-w*o;if(((h^w)&1)!==(de(w,h>>1,l+6)<.5?0:1)||de(w,h,l+2)>=s*Math.min(1,(c-.56)*5)*Math.min(1,t.k))return 0;let M=2+Math.floor(de(w,u,l+3)*(o-2)),z=Math.floor(de(w,u,l+4)*(o-M));return y<z||y>=z+M||(u&1)===1&&de(w,h,l+5)<.45?0:r.step??-1}var bp=Object.freeze({});fn();var Vs=6,ro={mat:0,ao:0};function Gn(t,e,n,a,r={}){let s=a,o=s.ramp,i=s.body??o.length>>1,l=s.pattern??null,c=s.emis??0,f=r.clip??null,u=r.part??0,h=!!s.wear,d=t.zb,m=t.occ,w=t.emis,y=t.nx,M=t.ny,z=t.ztest,x=t.matId,p=t.ao,b=r.z!==void 0&&r.z>=hr,g=r.z!==void 0?b?255:dn(r.z):t.zb,T=!!(s.light&&s.light.unlit),R=T&&r.shade?r.shade:null,_=0,G=0,I=0;if(R){let v=R.light??_p,A=Math.hypot(v[0],v[1])||1;_=v[0]/A,G=v[1]/A,I=R.steps??1}ro.mat=s.light??0,ro.ao=0,t.brush(ro),t.occ=(s.occ??0)&255,r.ztest!==void 0&&(t.ztest=r.ztest);let B=Rh,H=e.w,Z=e.m,J=t.rejected,V=r.origin?Math.round(r.origin[0]):0,q=r.origin?Math.round(r.origin[1]):0;va.x=V,va.y=q;let W=0;for(let v=0;v<e.h;v++){let A=e.y+v;if(!(A<0||A>=t.h))for(let E=0;E<H;E++){let L=Z[v*H+E];if(!L||u&&L!==u)continue;let X=e.x+E;if(X<0||X>=t.w||f&&!vh(f,X,A)||!n.at(X,A,B))continue;B.x=X-V,B.y=A-q,Ke.dz=0,Ke.nx=0,Ke.ny=0,Ke.emis=-1;let j=i+(l?l(B,s):0);h&&(j+=zh(B,s));let P=B.nx,Y=B.ny;if(Ke.nx!==0||Ke.ny!==0){P+=Ke.nx*B.ux+Ke.ny*B.vx,Y+=Ke.nx*B.uy+Ke.ny*B.vy;let O=Math.hypot(P,Y);O>1&&(P/=O,Y/=O)}R&&(j+=Math.round((P*_+Y*G)*I*1.4));let k=B.dz+Ke.dz;k=k<-Vs?-Vs:k>Vs?Vs:k;let F=b?255:g+k;t.zb=F<1?1:F>254&&!b?254:F,t.emis=(Ke.emis>=0?Ke.emis:c)&255,t.nx=Math.round(P*127+128),t.ny=Math.round(Y*127+128),t.put(X,A,Ha(o,j)),W++}}return va.x=0,va.y=0,W-=t.rejected-J,ro.mat=x,ro.ao=p,t.brush(ro),ro.mat=0,t.zb=d,t.occ=m,t.emis=w,t.nx=y,t.ny=M,t.ztest=z,W}var _p=Object.freeze([-.5,-1]);var N0=6,ar=16,Jw=new Int32Array(ar).fill(2147483647),tg=new Int32Array(ar),eg=new Int32Array(ar),ng=new Float32Array(ar),ag=new Uint8Array(ar),rg=new Float32Array(ar),og=new Int8Array(ar),ig=new Float32Array(ar*N0),sg=new Float32Array(ar*N0),lg=new Float32Array(ar*N0);var O0=new Float32Array(0),Ih=new Float32Array(0),Oh=new Int16Array(0),Nh=new Int16Array(0),vp=Object.freeze([[.02,3.5],[.065,1.2]]);function Dh(t,e,n={}){let a=Me(n.unit??t).k,r=n.seed??0,s=Math.max(1,n.round??Math.max(1,Math.round(10*a))),o=n.bulge??s*.8,i=n.bumps??(a===1?vp:[[.02/a,3.5*a],[.065/a,1.2*a]]),l=n.grain??1,c=Math.max(3,n.facets??8),f=n.tilt??[.4,.75],u=n.strength??1,h=f.length,d=n.ox??0,m=n.oy??0,w=n.mat??0,y=n.zMin===void 0?1:Math.round(n.zMin*255),M=n.zMax===void 0?255:Math.round(n.zMax*255),z=Math.max(0,n.x0??0),x=Math.max(0,n.y0??0),p=Math.min(e.w-1,n.x1??e.w-1),b=Math.min(e.h-1,n.y1??e.h-1);if(p<z||b<x)return 0;let g=Math.max(0,z-1),T=Math.max(0,x-1),R=Math.min(e.w-1,p+1)-g+1,_=Math.min(e.h-1,b+1)-T+1,G=R*_;O0.length<G&&(O0=new Float32Array(G+(G>>2)),Ih=new Float32Array(G+(G>>2)),Oh=new Int16Array(G+(G>>2)),Nh=new Int16Array(G+(G>>2)));let I=O0,B=Oh,H=Nh,Z=t.aux,J=t.w,V=t.h,q=(L,X)=>{let j=e.solid[X*e.w+L];if(!j||w&&j!==w)return!1;let P=L+d,Y=X+m;if(P<0||Y<0||P>=J||Y>=V)return!1;let k=Z[(Y*J+P)*4];return k!==0&&k>=y&&k<=M};for(let L=0;L<_;L++)for(let X=0;X<R;X++){let j=g+X,P=T+L,Y=L*R+X;if(!q(j,P)){I[Y]=0;continue}let k=e.dist[P*e.w+j]/s,F=k>=1?0:1-k,O=o*Math.sqrt(1-F*F);for(let $=0;$<i.length;$++){let rt=i[$][0];O+=i[$][1]*(nn(j*rt/l,P*rt,r+701+$*37)-.5)*2}I[Y]=O}for(let L=0;L<(n.smooth??1);L++){let X=Ih;for(let j=0;j<_;j++)for(let P=0;P<R;P++){let Y=j*R+P;X[Y]=(I[P>0?Y-1:Y]+I[Y]+I[P<R-1?Y+1:Y])/3}for(let j=0;j<_;j++)for(let P=0;P<R;P++){let Y=j*R+P;I[Y]=(X[j>0?Y-R:Y]+X[Y]+X[j<_-1?Y+R:Y])/3}}let W=Math.PI*2,v=W/c;for(let L=0;L<_;L++)for(let X=0;X<R;X++){let j=L*R+X,P=g+X,Y=T+L;if(P<z||Y<x||P>p||Y>b||!q(P,Y)){B[j]=-1;continue}let k=X>0?I[j-1]:I[j],F=X<R-1?I[j+1]:I[j],O=L>0?I[j-R]:I[j],$=L<_-1?I[j+R]:I[j],rt=(F-k)*.5,Mt=($-O)*.5,St=1/Math.sqrt(1+rt*rt+Mt*Mt),Nt=-rt*St,It=-Mt*St,At=Math.sqrt(Nt*Nt+It*It),tt=-1;for(let at=0;at<h;at++)At>=f[at]*(at===0?.5:.5+.5*f[at-1]/f[at])&&(tt=at);if(tt<0){B[j]=0;continue}let zt=Math.round(Math.atan2(It,Nt)/v);zt=(zt%c+c)%c,B[j]=1+tt*c+zt}let A=n.ledges;if(A){let L=Math.max(4,A.every??Math.round(14*a)),X=Math.max(1,A.lip??1),j=Math.max(0,A.shade??2),P=A.gaps??.35,Y=A.wobble??2,k=h-1,F=1+k*c+(Math.round(-Math.PI/2/v)%c+c)%c,O=1+k*c+(Math.round(Math.PI/2/v)%c+c)%c;for(let $=0;$<_;$++)for(let rt=0;rt<R;rt++){let Mt=$*R+rt;if(B[Mt]<0)continue;let St=g+rt,Nt=T+$,It=Nt*e.w+St;if(e.up[It]<=X+1||e.dn[It]<=j+1||e.lf[It]<=1||e.rt[It]<=1)continue;let At=Nt+(A.phase??0)+Math.round(Y*(nn(St*.045/(l*a),.5,r+801)-.5)*2),tt=Math.floor(At/L),zt=At-tt*L;zt>=X+j||nn(St*.03/(l*a),tt*1.7+.3,r+803)<P||(B[Mt]=zt<X?F:O)}}for(let L=0;L<2;L++){H.set(B.subarray(0,G));for(let X=1;X<_-1;X++)for(let j=1;j<R-1;j++){let P=X*R+j,Y=H[P];if(Y<0)continue;let k=H[P-1],F=H[P+1],O=H[P-R],$=H[P+R];if(k===Y||F===Y||O===Y||$===Y)continue;let rt=-1;k>=0&&(k===F||k===O||k===$)?rt=k:F>=0&&(F===O||F===$)?rt=F:O>=0&&O===$?rt=O:rt=k>=0?k:F>=0?F:O>=0?O:$,rt>=0&&(B[P]=rt)}}let E=0;for(let L=0;L<_;L++)for(let X=0;X<R;X++){let j=B[L*R+X];if(j<0)continue;let P=((T+L+m)*J+g+X+d)*4;if(j===0){Z[P+2]=128,Z[P+3]=128,E++;continue}let Y=(j-1)/c|0,k=(j-1)%c,F=Math.min(1,f[Y]*u),O=k*v;Z[P+2]=Math.round(128+127*F*Math.cos(O)),Z[P+3]=Math.round(128+127*F*Math.sin(O)),E++}return E}var cg=Object.freeze([.4,.75]),fg=Object.freeze([.35,.75]);var ug=Object.freeze([Object.freeze([.75,.15,-.55]),Object.freeze([.8,.4,-.1,-.6]),Object.freeze([.8,.5,.2,-.25,-.65]),Object.freeze([.82,.58,.32,.08,-.3,-.68])]),hg=Object.freeze([Object.freeze([.3,.72]),Object.freeze([.2,.47,.76]),Object.freeze([.14,.34,.57,.8]),Object.freeze([.11,.27,.45,.64,.83])]);var dg=Object.freeze([-.5,-1]);var Rh={u:0,v:0,du:1,dv:1,nx:0,ny:0,dz:0,k:1,ux:1,uy:0,vx:0,vy:1,x:0,y:0},va={x:0,y:0},Ph=Math.PI/180,D0=8,Tg=Object.freeze([-.5,-1]);function Uh(t){t.ux=1,t.uy=0,t.vx=0,t.vy=1,t.k=1,t.dz=0}function Ra(t={}){let e=t.origin?t.origin[0]:0,n=t.origin?t.origin[1]:0,a=!t.origin;return{kind:"flat",free:a,at(r,s,o){return o.u=r-e,o.v=s-n,a&&(o.u-=va.x,o.v-=va.y),o.du=1,o.dv=1,o.nx=0,o.ny=0,Uh(o),!0},to(r,s,o){return o[0]=e+r+(a?va.x:0),o[1]=n+s+(a?va.y:0),o[2]=1,!0}}}function Li(t={}){let e=Me(t.unit),n=t.origin?t.origin[0]:0,a=t.origin?t.origin[1]:0,r=t.horizon===void 0?null:t.horizon,s=t.vanish===void 0?null:t.vanish,o=r===null&&s!==null&&typeof s!="number",i=t.pitch??0;r!==null&&i===0&&(i=a>r?60:-60);let l=P=>Math.max(-83,Math.min(83,P))*Ph,c=l(i),f=l(t.yaw??0),u=(t.roll??0)*Ph,h=Math.cos(c),d=Math.sin(c),m=Math.cos(f),w=Math.sin(f),y=Math.cos(u),M=Math.sin(u),z=(t.tilt??.6)/Math.SQRT1_2,x=-w*z,p=-m*d*z;{let P=Math.hypot(x,p);P>1&&(x/=P,p/=P)}let b=t.depth??0,g=Math.max(1,t.span??e.px(64));if(r!==null||o){let P=o?s[0]:typeof s=="number"?s:n,Y=o?s[1]:r,k=o?n-P:a-Y;if(!k)throw new Error("formPlane: the origin lies on the horizon (or the vanishing point): no size there");let F=!o&&w!==0,O=F?m:1,$=F?w:0,rt=1/(o?m:h),Mt=F?1:1/(o?h:m);F&&(x=0);let St=M!==0,Nt=!F&&!St,It=x*y-p*M,At=x*M+p*y,tt=D0*4;return{kind:"plane",at(zt,at,dt){let vt=zt+.5,kt=at+.5;if(St){let wt=vt-n,jt=kt-a;vt=n+wt*y+jt*M,kt=a-wt*M+jt*y}let $t=o?vt-P:kt-Y,xt=$t/k;if(!(xt>.02))return!1;let Gt=k*rt*(1-1/xt),K=o?(kt-Y)/xt-(a-Y):(vt-P)/xt-(n-P),lt=rt/(xt*xt),ht=Mt/xt;if(o)dt.u=Gt,dt.v=K*Mt,dt.du=Math.min(tt,lt),dt.dv=Math.min(tt,ht);else if(!F)dt.v=Gt,dt.u=K*Mt,dt.dv=Math.min(tt,lt),dt.du=Math.min(tt,ht);else{dt.u=K*O-Gt*$,dt.v=K*$+Gt*O;let wt=Math.abs(O),jt=Math.abs($);dt.du=Math.min(tt,wt*ht+jt*lt),dt.dv=Math.min(tt,jt*ht+wt*lt)}if(dt.k=xt,dt.dz=b?Math.round(Math.max(-1,Math.min(1,1-xt))*b):0,Nt)return dt.nx=x,dt.ny=p,dt.ux=1,dt.uy=0,dt.vx=0,dt.vy=1,!0;let ct=1,ot=0,ft=0,mt=1;if(F){let wt=(K+(n-P))*xt*xt/(k*rt),jt=xt*xt/rt,nt=xt;ct=O*nt-$*wt,ot=0-$*jt,ft=$*nt+O*wt,mt=O*jt;let Pt=Math.hypot(ct,ot)||1,N=Math.hypot(ft,mt)||1;ct/=Pt,ot/=Pt,ft/=N,mt/=N}return dt.ux=ct*y-ot*M,dt.uy=ct*M+ot*y,dt.vx=ft*y-mt*M,dt.vy=ft*M+mt*y,dt.nx=It||0,dt.ny=At||0,!0},to(zt,at,dt){let vt=F?zt*O+at*$:o?at:zt,kt=F?at*O-zt*$:o?zt:at,$t=vt/Mt,xt=1-kt/(k*rt);if(!(xt>0))return!1;let Gt=1/xt,K,lt;if(o?(K=P+k*Gt,lt=Y+($t+(a-Y))*Gt):(lt=Y+k*Gt,K=P+($t+(n-P))*Gt),St){let ht=K-n,ct=lt-a;K=n+ht*y-ct*M,lt=a+ht*M+ct*y}return dt[0]=K,dt[1]=lt,dt[2]=Gt,Gt>.02}}}let T=m,R=-w*d,_=0,G=h,I=t.axes??null,B=I?I[0]:T*y-R*M,H=I?I[1]:T*M+R*y,Z=I?I[2]:_*y-G*M,J=I?I[3]:_*M+G*y,V=B*J-H*Z||1e-6,q=Math.hypot(B,H)||1e-6,W=Math.hypot(Z,J)||1e-6,v=Math.min(D0,1/q),A=Math.min(D0,1/W),E=t.normal?t.normal[0]:x*y-p*M,L=t.normal?t.normal[1]:x*M+p*y,X=-w*h,j=-d;return{kind:"plane",at(P,Y,k){let F=P+.5-n,O=Y+.5-a;return k.u=(F*J-O*Z)/V,k.v=(O*B-F*H)/V,k.du=v,k.dv=A,k.nx=E||0,k.ny=L||0,k.ux=B/q,k.uy=H/q,k.vx=Z/W,k.vy=J/W,k.k=1,k.dz=b?Math.round(Math.max(-1,Math.min(1,(k.u*X+k.v*j)/g))*b):0,!0},to(P,Y,k){return k[0]=n+P*B+Y*Z,k[1]=a+P*H+Y*J,k[2]=1,!0}}}var Sg=Object.freeze([.3,.72]),Eg=Object.freeze([.2,.47,.76]),zg=Object.freeze([.14,.34,.57,.8]),Fg=Object.freeze([.11,.27,.45,.64,.83]),P0=[];function Ap(t,e,n,a,r,s,o){let i=0,l=0;for(let h=0;h<s;h++)!n[h]||a[h]<o||(i++,(r[h*2]!==0||r[h*2+1]!==0)&&l++);if(i<256||l*10>=i)return;let c=JSON.stringify(t);if(P0.indexOf(c)>=0||P0.length>=8)return;P0.push(c);let f=.5*(e&&e.length?e[0]:.4),u=t.reduce((h,d)=>Math.max(h,d[0]*d[1]),0);typeof console<"u"&&console.warn(`[formRelief] bumps ${c} turn ${Math.round(100*l/i)} % of the face (${i} px more than round ${o} px from the outline): they are under the facet cut-off (a px turns where the height changes by ${Math.round(f*100)/100} px per px; the steepest of these has height \xD7 frequency ${Math.round(u*1e3)/1e3}), so the face stays flat and takes one tone. Raise a bump's height \xD7 frequency to about 0.2 (at 640 \xD7 360 [[0.05, 4], [0.14, 1.4]] turns over half the face), add \`ledges\`, or lower tilt[0].`)}function Io(t){let e=Me(t.unit),n=e.k,a=t.shape??null,r=t.surface??(a?Ah(a):null);if(!r)throw new Error("formRelief: needs a shape or a surface");let s=a?a.x:t.x??0,o=a?a.y:t.y??0,i=r.w,l=r.h,c=Math.max(1,t.round??e.px(10)),f=t.depth??3,u=t.bumps??[[.02/n,3.5*n],[.065/n,1.2*n]],h=new wr(i,l);for(let w=0;w<i*l;w++)r.solid[w]&&(h.aux[w*4]=128);Dh(h,r,{seed:t.seed??0,round:c,bulge:t.bulge,bumps:u,facets:t.facets,tilt:t.tilt,grain:t.grain,ledges:t.ledges});let d=new Int8Array(i*l*2),m=r.dist;for(let w=0;w<i*l;w++)d[w*2]=h.aux[w*4+2]-128,d[w*2+1]=h.aux[w*4+3]-128;return t.bumps&&!t.ledges&&Ap(t.bumps,t.tilt,r.solid,m,d,i*l,c),{kind:"relief",free:!0,at(w,y,M){let z=w-s,x=y-o;if(z<0||x<0||z>=i||x>=l)return!1;let p=x*i+z;return r.solid[p]?(M.u=w-va.x,M.v=y-va.y,M.du=1,M.dv=1,M.nx=d[p*2]/127,M.ny=d[p*2+1]/127,Uh(M),M.dz=-Math.round(Math.min(1,m[p]/c)*f),!0):!1},to(w,y,M){return M[0]=w+va.x,M[1]=y+va.y,M[2]=1,!0}}}var Lg=Object.freeze([.4,.75]);var Rg=Object.freeze([-.55,-.6,0,-.8,.55,-.6,-.8,-.15,.8,-.15,0,0,-.45,-.2,.2,.4]);var oa={id:0,edge:0,cx:0,cy:0,nid:0},Sp=Object.freeze([17,28]),Ep=Object.freeze({});function Fi(t,e,n,a=Ep){let r=a.size??Sp,s=a.size?1:Ve(),o=Math.max(3,r[0]*s),i=Math.max(3,r[1]*s),l=a.shear??.35,c=a.jitter??.8,f=t/o,u=e/i,h=Math.floor(f),d=Math.floor(u),m=1/0,w=1/0,y=0,M=0,z=0,x=0,p=0,b=0;for(let g=d-1;g<=d+1;g++)for(let T=h-2;T<=h+2;T++){let R=T+.5+(de(T,g,n+71)-.5)*c,_=g+.5+(de(T,g,n+72)-.5)*c,G=u-_,I=f-R+l*G,B=Math.abs(I)+Math.abs(G)*.85+Math.abs(I-G)*.3;B<m?(w=m,z=y,x=M,m=B,y=T,M=g,p=R,b=_):B<w&&(w=B,z=T,x=g)}return oa.id=de(y,M,n+73)*2147483647|0,oa.nid=de(z,x,n+73)*2147483647|0,oa.edge=Math.min(1,(w-m)*2),oa.cx=p*o,oa.cy=b*i,oa}var Xg=Object.freeze([-.55,-.6,0,-.8,.55,-.6,-.8,-.15,.8,-.15,0,0,-.45,-.2,.2,.4]);fe();var Ks=t=>t.unit===void 0||t.unit===null?Ve():typeof t.unit=="number"&&t.unit>0?t.unit:Me(t.unit).k;function jh(t,e,n,a={}){let r=a.quiet??.62,s=a.fx===void 0||a.fy===void 0?Ks(a):1,o=nn(t*(a.fx??.028/s),e*(a.fy??.045/s),n+977);return o<=r?0:Math.min(1,(o-r)/Math.max(.05,(1-r)*.5))}var Ri=jc();function Hs(t,e,n,a={}){let r=a.cell??Math.max(3,8*Ks(a)),s=a.aspect??1.4;Xc(Ri,t/(r*s),e/r,n);let o=a.gap??.14,i=a.lightY??-1;if(Ri.f2-Ri.f1<o)return-1;let l=-Ri.dy*i,c=Ri.id;return c>1-(a.paleShare??.3)?l>-.02?1:0:c<(a.darkShare??.22)?l>.14?0:-1:l>.2?1:l<-.24?-1:0}var Hg=Object.freeze([4,10,19]);function Fh(t,e,n,a={}){let r=a.fx===void 0||a.fy===void 0?Ks(a):1;return nn(t*(a.fx??.014/r),e*(a.fy??Math.min(.5,.2/r)),n+313)>1-(a.amount??.3)}var Bh=Object.freeze({}),B0={quiet:.62,unit:1},Ys={cell:7,aspect:1.4,gap:.08};function Lh(t,e,n,a=Bh){let r=a.grain??1,s=t/r,o=Ks(a),i=0,l=a.big??1;if(l){let f=a.bigFreq??.016/o,u=a.align??"rows",h=a.block,d=s,m=e,w=f,y=f;if(h)d=h.cx/r,m=h.cy,w=f*.7,y=f*1.6;else if(u==="facets")Fi(t,e,n+1310,a.facet??Bh),d=oa.cx/r,m=oa.cy,w=f*1.3,y=f*1.3;else if(u!=="none"){let z=u==="cols",x=Math.max(2,a.course??Math.round(10*o)),p=Math.max(4,a.run??Math.round(38*o)),b=z?e:s,T=Math.floor((z?s:e)/x),R=de(T,7,n+1309)*p,G=(Math.floor((b+R)/p)+.5)*p-R,I=(T+.5)*x;z?(d=I,m=G,w=f*1.6,y=f*.7):(d=G,m=I,w=f*.7,y=f*1.6)}let M=nn(d*w,m*y,n+1301)*.75+nn(d*w*2.7,m*y*2.7,n+1302)*.25;i+=M>.63?l:M<.33?-l:0}(a.mid??1)&&(B0.quiet=a.quiet??.7,B0.unit=o,jh(s,e,n+1303,B0)>.5&&(Ys.cell=a.cell??Math.max(3,Math.round(7*o)),Ys.aspect=(a.aspect??2.1)*r,Ys.gap=a.gap??.08,i+=Hs(t,e,n+1304,Ys)));let c=a.small??.035;return c>0&&(de(t>>1,e>>1,n+1305)<.3?de(t>>1,e>>1,n+1307):de(t>>1,e,n+1308))<c*(.4+1.6*nn(s*.045/o,e*.045/o,n+1306))&&(i-=1),i}fe();var Jg=new Float32Array(3);fe();var ab=new Float64Array(256);var rb=new Uint16Array(0),ob=new Uint16Array(0),ib=new Int32Array(0),sb=new Float32Array(0);fe();var Fp=Object.freeze([0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5]),yb=(()=>{let t=[0,2,3,1],e=new Float32Array(64);for(let n=0;n<8;n++)for(let a=0;a<8;a++)e[n*8+a]=(4*Fp[(n&3)*4+(a&3)]+t[(n>>2)*2+(a>>2)]+.5)/64;return e})();qa();fn();fe();qa();var Fb=Object.freeze({wide:[.84,1.2],tall:[.84,1.2],lean:[-1,1],sag:[0,1],wear:[0,1],tone:[-1,1,"int"]});var Lb=Object.freeze({wide:1,tall:1,lean:0,sag:0,wear:.5,tone:0});fe();qa();var Vb=Object.freeze([.5,1]),Yb=Object.freeze([.6,-.3]);fe();Kn();fe();fe();fe();ur();var k_=Uint8Array.of(0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5);fe();var O_=Object.freeze([0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5]);fe();var U_=Object.freeze({unlit:!0});fe();var J_=Object.freeze([.45,.8]);var a5=Object.freeze({NONE:0,BACK:1,FLOOR:2,CEIL:3,LEFT:4,RIGHT:5});fe();var y5=Object.freeze([0,0]),M5=Object.freeze([.35,.75]),w5=Object.freeze([.06,.11]),g5=Object.freeze([Object.freeze([.75,.1,-.6]),Object.freeze([.8,.4,-.1,-.6]),Object.freeze([.8,.5,.15,-.4,-.7]),Object.freeze([.82,.58,.3,.05,-.4,-.7])]);fe();var j5=Object.freeze([.4,.75]),X5=Object.freeze([.35,.75]);var q5=Object.freeze([Object.freeze([.75,.25,-.55]),Object.freeze([.78,.42,.14,-.55]),Object.freeze([.8,.52,.26,-.22,-.62]),Object.freeze([.82,.58,.34,.12,-.28,-.66])]);var G5=Object.freeze([Object.freeze([.75,0,-.6]),Object.freeze([.8,.4,0,-.62]),Object.freeze([.8,.46,0,-.44,-.72]),Object.freeze([.82,.56,.28,0,-.44,-.72])]);fe();var V5=Object.freeze({unlit:!0});fe();var Q5=Int8Array.of(1,-1,0,0,1,1,-1,-1),J5=Int8Array.of(0,0,1,-1,1,-1,1,-1);var{EMPTY:Nv,SOLID:Dv,ONEWAY:Pv,LADDER:Cv,SLOPE_R:Uv,SLOPE_L:Bv,HAZARD:jv,WATER:Xv,WATER_SURFACE:qv,CRUMBLE:Gv,BREAKABLE:$v}=Ue;fe();var Cp=Object.freeze({BODY_W:8,BODY_H:16,END_MARGIN:4,RUN_MAX:120,RUN_ACCEL:1200,RUN_DECEL:1400,RUN_TURN:1800,RUN_REDUCE:400,AIR_MULT:.65,GRAVITY:900,HALF_GRAV_THRESHOLD:40,MAX_FALL:300,FAST_FALL_MAX:400,JUMP_SPEED:285,JUMP_CUT_MULT:.45,COYOTE_TIME:.1,INPUT_BUFFER:.1,CORNER_CORRECTION:4,LEDGE_POP:4,ONEWAY_DROP_TIME:.15,LADDER_UP:60,LADDER_DOWN:90,LADDER_SNAP:120,HARD_LANDING_PX:48,STEP_UP:1,SLIDE_ANGLE:0,SLIDE_ACCEL:700,SLIDE_MAX:240,WALL_SLIDE_MAX:0,WALL_JUMP_X:0,WALL_JUMP_Y:270,WALL_JUMP_LOCK:.14,WALL_REACH:2,WALL_COYOTE:.08,SWIM:0,SWIM_DEPTH:8,SWIM_FLOAT:.75,SWIM_RUN_MAX:60,SWIM_DRAG:.5,SWIM_ACCEL:500,SWIM_RISE:50,SWIM_SINK:70,SWIM_STROKE:120,SWIM_JUMP:240}),a3=Object.freeze(["BODY_W","BODY_H","END_MARGIN","RUN_MAX","RUN_ACCEL","RUN_DECEL","RUN_TURN","RUN_REDUCE","GRAVITY","HALF_GRAV_THRESHOLD","MAX_FALL","FAST_FALL_MAX","JUMP_SPEED","CORNER_CORRECTION","LEDGE_POP","LADDER_UP","LADDER_DOWN","LADDER_SNAP","HARD_LANDING_PX","SLIDE_ACCEL","SLIDE_MAX","WALL_SLIDE_MAX","WALL_JUMP_X","WALL_JUMP_Y","WALL_REACH","SWIM_DEPTH","SWIM_RUN_MAX","SWIM_ACCEL","SWIM_RISE","SWIM_SINK","SWIM_STROKE","SWIM_JUMP"]);fe();fe();var k3=Math.PI/180,A3=Object.freeze({}),j0=6,Up=256,T3=new Float32Array(Up*j0);var S3=new Float32Array(1);fe();fn();Kn();fe();var I3=Math.PI*2;var O3=new Float32Array(2),N3=Object.freeze(["wind","wave","ripple","noise","pulse","disturb"]);var $3=Math.PI*2,W3=new Float32Array(2);var H3=aa({});fe();var ok=Object.freeze({blend:"alpha",lit:!1,gain:1,z:0,air:!1,on:null,absorb:1});fe();Kn();fn();fe();var mk=Math.PI*2;Kn();fn();fe();fe();ko();var xk=Math.PI*2,yk=Object.freeze({squash:Object.freeze({f:7,z:.35}),lean:Object.freeze({f:5,z:.9}),look:Object.freeze({f:4,z:.8}),tip:Object.freeze({f:3,z:.3}),cloth:Object.freeze({f:4.5,z:.45}),pose:Object.freeze({f:6,z:1}),snap:Object.freeze({f:14,z:1}),whip:Object.freeze({f:11,z:.55}),drift:Object.freeze({f:1.2,z:1}),aim:Object.freeze({f:6,z:.5}),heavy:Object.freeze({f:2.5,z:.7})}),Mk=new Float64Array(2);var Ii=()=>new Float64Array([1,0,0,0,-1,0]);function Zs(t,e){let n=(e.sx??1)*(e.turn??1),a=e.sy??1,r=e.shear??0,s=e.rot??0,o=Math.cos(s),i=Math.sin(s),l=n,c=n*r,f=0,u=-a;return t[0]=o*l-i*f,t[1]=o*c-i*u,t[2]=e.px,t[3]=i*l+o*f,t[4]=i*c+o*u,t[5]=e.py,t}function Aa(t,e,n,a){return a[0]=t[0]*e+t[1]*n+t[2],a[1]=t[3]*e+t[4]*n+t[5],a}function Qs(t,e){let n=t[0]*t[4]-t[1]*t[3];if(Math.abs(n)<1e-9)return!1;let a=1/n;return e[0]=t[4]*a,e[1]=-t[1]*a,e[3]=-t[3]*a,e[4]=t[0]*a,e[2]=-(e[0]*t[2]+e[1]*t[5]),e[5]=-(e[3]*t[2]+e[4]*t[5]),!0}function Yh(t,e,n={}){let a=t*e,r=n.maxRects??256,s=new Uint8Array(a),o=new Uint8Array(a),i=new Int32Array([t,e,-1,-1]),l=new Float64Array(32),c={rx:new Int16Array(r),ry:new Int16Array(r),rw:new Int16Array(r),rh:new Int16Array(r),key:new Uint8Array(r),n:0,nSil:0,dropped:0},f=64,u=new Int16Array(f),h=new Int16Array(f),d=new Int16Array(f),m=new Int16Array(f),w=new Int16Array(f),y=new Uint8Array(f),M=n.ox??t>>1,z=n.oy??e-2;function x(T,R,_){T<1||R<1||T>=t-1||R>=e-1||(s[R*t+T]=_,T<i[0]&&(i[0]=T),T>i[2]&&(i[2]=T),R<i[1]&&(i[1]=R),R>i[3]&&(i[3]=R))}function p(T,R,_,G,I){let B=c.n;if(B>=r){c.dropped++;return}c.rx[B]=T-M,c.ry[B]=R-z,c.rw[B]=_,c.rh[B]=G,c.key[B]=I,c.n=B+1}function b(T,R,_,G){let I=0,B=i[0],H=i[2];for(let Z=i[1];Z<=i[3]+1;Z++){let J=0;if(Z<=i[3]){let q=Z*t,W=B;for(;W<=H;){let v=T[q+W];if(v<R||v>_){W++;continue}let A=W;for(W++;W<=H;){let E=T[q+W];if(E<R||E>_)break;W++}J<f&&(m[J]=A,w[J]=W,y[J]=0,J++)}}let V=0;for(let q=0;q<I;q++){let W=!1;for(let v=0;v<J;v++)if(!y[v]&&m[v]===u[q]&&w[v]===h[q]){y[v]=1,W=!0;break}W?(u[V]=u[q],h[V]=h[q],d[V]=d[q],V++):p(u[q],d[q],h[q]-u[q],Z-d[q],G)}I=V;for(let q=0;q<J;q++)!y[q]&&I<f&&(u[I]=m[q],h[I]=w[q],d[I]=Z,I++)}}let g={w:t,h:e,ox:M,oy:z,part:s,tone:o,bb:i,list:c,reduced:!1,clear(){if(i[2]>=i[0])for(let T=i[1];T<=i[3];T++){let R=T*t;s.fill(0,R+i[0],R+i[2]+1),o.fill(0,R+i[0],R+i[2]+1)}i[0]=t,i[1]=e,i[2]=-1,i[3]=-1,c.n=0,c.nSil=0,c.dropped=0},put:x,capsule(T,R,_,G,I,B,H){let Z=I>B?I:B,J=Math.floor((T<_?T:_)-Z),V=Math.ceil((T>_?T:_)+Z),q=Math.floor((R<G?R:G)-Z),W=Math.ceil((R>G?R:G)+Z),v=_-T,A=G-R,E=v*v+A*A;for(let L=q;L<=W;L++)for(let X=J;X<=V;X++){let j=X+.5-T,P=L+.5-R,Y=E>1e-6?(j*v+P*A)/E:0;Y=Y<0?0:Y>1?1:Y;let k=j-v*Y,F=P-A*Y,O=I+(B-I)*Y;k*k+F*F<=O*O&&x(X,L,H)}},polyFill(T,R,_,G){let I=1/0,B=-1/0;for(let J=0;J<_;J++)R[J]<I&&(I=R[J]),R[J]>B&&(B=R[J]);let H=Math.ceil(I-.5),Z=Math.ceil(B-.5)-1;H<1&&(H=1),Z>e-2&&(Z=e-2);for(let J=H;J<=Z;J++){let V=J+.5,q=0;for(let W=0,v=_-1;W<_;v=W++){let A=R[v],E=R[W];A<=V!=E<=V&&q<32&&(l[q++]=T[v]+(V-A)*(T[W]-T[v])/(E-A))}for(let W=1;W<q;W++){let v=l[W],A=W-1;for(;A>=0&&l[A]>v;)l[A+1]=l[A],A--;l[A+1]=v}for(let W=0;W+1<q;W+=2){let v=Math.ceil(l[W]-.5),A=Math.ceil(l[W+1]-.5)-1;for(let E=v;E<=A;E++)x(E,J,G)}}},line(T,R,_,G,I,B=!0){let H=Math.floor(T),Z=Math.floor(R),J=Math.floor(_),V=Math.floor(G),q=Math.abs(J-H),W=-Math.abs(V-Z),v=H<J?1:-1,A=Z<V?1:-1,E=q+W;for(let L=0;L<t+e&&((!B||H>0&&Z>0&&H<t-1&&Z<e-1&&s[Z*t+H]===0)&&x(H,Z,I),!(H===J&&Z===V));L++){let X=2*E;X>=W&&(E+=W,H+=v),X<=q&&(E+=q,Z+=A)}},classify(T){if(i[2]<i[0])return;let R=T.limbMax??0,_=T.outline,G=T.mid,I=T.rim??-1;for(let B=i[1];B<=i[3];B++){let H=B*t;for(let Z=i[0];Z<=i[2];Z++){let J=H+Z,V=s[J];if(V===0)continue;if(V<=R){o[J]=T.limbTone?T.limbTone(V):_;continue}if(s[J-1]<=R||s[J+1]<=R||s[J-t]<=R||s[J+t]<=R){o[J]=_;continue}let q=I>=0&&J-2*t>=0&&s[J-2*t]<=R,W=T.tone?T.tone(Z,B,V,q):-1;W<0&&(W=q?I:G),o[J]=W}}},emit(T,R){c.n=0,c.dropped=0,b(o,1,255,T),c.nSil=c.n;for(let _=0;_<R.length;_++)R[_]!==T&&b(o,R[_],R[_],R[_]);return c.n},emitBudget(T,R,_,G,I=8){if(g.reduced){let B=g.emit(T,R);if(B<=G-I)return g.reduced=!1,B}else{let B=g.emit(T,R);if(B<=G)return B;g.reduced=!0}return g.emit(T,_)}};return g}function Kh(t,e,n,a,r,s=0,o=e.n){for(let i=s;i<o;i++)t.rect(n+e.rx[i],a+e.ry[i],e.rw[i],e.rh[i],r[e.key[i]])}Kn();fn();var Ck=Object.freeze({steady:{base:1,breath:.006,breathS:5.2,share:0,wave:"none",hz:0,amp:0,reach:1,duty:1},flame:{base:1,breath:.006,breathS:5.2,share:.3,wave:"step",hz:6,amp:.1,reach:.45,duty:1},gutter:{base:.4,breath:0,breathS:5.2,share:.6,wave:"drop",hz:5,amp:.5,reach:.7,duty:.6},pulse:{base:.4,breath:0,breathS:5.2,share:.6,wave:"sine",hz:1/2.4,amp:0,reach:1,duty:1},neon:{base:.65,breath:0,breathS:5.2,share:.35,wave:"drop",hz:12,amp:.25,reach:1,duty:.94},strobe:{base:0,breath:0,breathS:5.2,share:1,wave:"square",hz:2,amp:0,reach:1,duty:.5}});var Uk=Object.freeze({intensity:.4,radius:.6,spill:.5,spillGain:.45,gi:.5,glass:.65,warm:.5,cap:.3}),Bk=Object.freeze({bracket:{w:5,h:7,arm:5,post:0},post:{w:5,h:7,arm:0,post:22},lantern:{w:6,h:8,arm:0,post:0}});var jk=Math.PI*2;var eA=Math.PI*2;Kn();fn();fe();var lA=Math.PI*2,Fn=t=>new Int8Array(t),G0=[-2,-1,4,0,-2,0,4,0,2,-1,1,0,3,-1,1,2,-3,0,1,0],$0=[-1,-1,2,0,-1,0,2,0],Oi=[-1,-1,3,0,-2,0,5,0,-1,1,3,0,1,-1,1,2],cA={birds:{rest:Fn([1,-6,2,0,1,-5,2,0,3,-5,1,2,0,-4,3,0,-1,-3,4,0,-1,-3,2,1,-2,-2,3,0,0,-1,1,1]),alt:Fn([-1,-4,3,0,-2,-3,5,0,-1,-2,2,0,2,-2,1,0,3,-1,1,2,0,-1,1,1]),fly:[Fn([...G0,-1,-3,2,1,-1,-2,2,1]),Fn([...G0,-3,-1,5,1]),Fn([...G0,-1,1,2,1,-1,2,2,1])]},bats:{rest:Fn([0,0,1,1,-1,1,3,1,-1,2,3,0,-1,3,3,0,0,4,1,0,-1,5,1,0,1,5,1,0]),alt:Fn([0,0,1,1,-2,1,5,1,-1,2,3,0,-1,3,3,0,0,4,1,0,-1,5,1,0,1,5,1,0]),fly:[Fn([...$0,-3,-2,2,1,1,-2,2,1,-4,-3,2,1,2,-3,2,1]),Fn([...$0,-5,-1,4,1,1,-1,4,1]),Fn([...$0,-3,1,2,1,1,1,2,1,-4,2,2,1,2,2,2,1])]},fish:{rest:Fn([...Oi,-4,-1,1,1,-3,0,1,1,-4,1,1,1]),alt:Fn([...Oi,-3,0,2,1]),fly:[Fn([...Oi,-4,-1,1,1,-3,0,1,1]),Fn([...Oi,-4,0,2,1]),Fn([...Oi,-3,0,1,1,-4,1,1,1])]},insects:{rest:Fn([0,0,1,0]),alt:Fn([0,0,1,0,-1,-1,1,1,1,-1,1,1]),fly:[Fn([0,0,1,0,-1,-1,1,1,1,-1,1,1]),Fn([0,0,1,0,-1,0,1,1,1,0,1,1]),Fn([0,0,1,0,0,-1,1,1])]}};fe();var pA=Math.PI*2;var xA=Object.freeze({blend:"add",lit:!1,gain:1,z:0,air:!0,on:null,absorb:1}),yA=Object.freeze({blend:"alpha",lit:!1,gain:1,z:0,air:!1,on:null,absorb:1});Kn();fn();fe();qa();fn();fe();var vA=Math.PI*2;var kA=Math.PI/180,AA=new Float32Array(2),TA={n:0,m:new Uint8Array(0),d:new Uint8Array(0),use:new Uint8Array(0),on:0,src:new Int32Array(0),u:new Float32Array(0),v:new Float32Array(0),om:new Uint8Array(0),od:new Uint8Array(0)};var NA=Math.PI*2;var DA=new Float64Array(8);fe();Kn();fn();fe();fe();Kn();fn();var W0=[16777215,14211288,10132122],Qh=[11579568,7368816],No=[15263976,12632256],HA=Math.PI*2,VA=Math.PI/180,Jh=Object.freeze({smoke:{rate:10,angle:-90,spread:25,speed:[14,30],life:[.8,1.6],gravity:-12,drag:.8,wind:2.5,size:[2,5],colors:[9211020,6974058],alpha:[0,.45,.25,0]},steam:{rate:8,angle:-90,spread:30,speed:[10,24],life:[.6,1.2],gravity:-18,drag:1.2,wind:2,size:[2,4],colors:No,alpha:[0,.35,.15,0]},fire:{rate:26,angle:-90,spread:30,speed:[16,40],life:[.25,.55],gravity:-40,drag:1.5,wind:.8,size:[2.4,1],colors:W0,alpha:[1,.9,0],emissive:[1,.5],blend:"add",area:[4,2]},embers:{rate:5,angle:-90,spread:50,speed:[10,34],life:[1,2.2],gravity:-14,drag:.6,wind:1.6,wander:26,size:[1.4,1],colors:W0,alpha:[1,.9,0],emissive:[1,.3],blend:"add",dieInWater:!0},sparks:{burst:6,angle:-90,spread:120,speed:[60,160],life:[.25,.6],gravity:420,drag:1,size:[1.4,1],colors:W0,alpha:[1,.9,.2],emissive:[1,.4],blend:"add",collide:"bounce",bounce:.45,friction:.3,dieInWater:!0,report:!0},rain:{rate:120,angle:98,spread:3,speed:[280,330],life:[1.2,1.5],size:[1,1],colors:[13158600],alpha:[.5,.5],collide:"die",dieInWater:!0,report:!0,area:[700,8]},snow:{rate:14,angle:90,spread:30,speed:[18,34],life:[9,13],wind:1.2,wander:18,size:[2,2],colors:No,alpha:[0,.9,.9,.9],collide:"die",dieInWater:!0,report:!0,area:[700,8]},leaves:{rate:2,angle:100,spread:50,speed:[14,30],life:[6,10],gravity:10,drag:.6,wind:2.2,wander:44,size:[2,2],colors:Qh,alpha:[1,1,1,0],collide:"stick",blend:"solid",area:[700,8]},petals:{rate:3,angle:100,spread:60,speed:[8,20],life:[7,11],gravity:6,drag:.8,wind:2.6,wander:36,size:[2,2],colors:No,alpha:[1,1,1,0],collide:"stick",blend:"solid",area:[700,8]},dust:{burst:8,angle:-90,spread:170,speed:[20,60],life:[.25,.5],gravity:80,drag:5,wind:1,size:[2.4,1],colors:Qh,alpha:[.85,0]},motes:{rate:6,spread:360,speed:[1,6],life:[3,7],wander:14,wind:.8,size:[1,1],colors:[14737632],alpha:[0,.8,.8,0],emissive:[.6,.6],blend:"add",area:[64,64]},spores:{rate:3,angle:-90,spread:80,speed:[3,10],life:[4,8],gravity:-3,wander:22,wind:1.2,size:[2,2],colors:No,alpha:[0,.7,.7,0],emissive:[.4,.4],blend:"add",area:[48,8]},drip:{rate:.7,angle:90,spread:0,speed:[4,10],life:[1.5,2.5],gravity:520,size:[2,2],colors:[13684944],alpha:[.9,.9],collide:"die",dieInWater:!0,report:!0},splash:{burst:3,angle:-90,spread:110,speed:[24,70],life:[.18,.4],gravity:380,drag:1,size:[1.6,1],colors:No,alpha:[.8,.6,0]},spray:{rate:30,burst:4,angle:-90,spread:70,speed:[30,90],life:[.3,.7],gravity:260,drag:1.2,wind:1,size:[2,1],colors:No,alpha:[.7,.4,0]},bubbles:{rate:4,angle:-90,spread:20,speed:[10,22],life:[1,2.4],gravity:-20,drag:1.5,wander:30,size:[1.6,2.6],colors:[15263976],alpha:[0,.6,.6,0]},ash:{rate:8,angle:95,spread:40,speed:[8,20],life:[5,9],gravity:4,drag:.5,wind:2,wander:20,size:[2,2],colors:[10132122,6974058],alpha:[0,.7,.7,0],collide:"die",area:[700,8]}});for(let t of Object.keys(Jh))Object.freeze(Jh[t]);var YA=Object.freeze(["speed","gravity","wander","area"]);var $p=128,KA=new Float32Array($p*j0),ZA=Object.freeze({blend:"alpha",lit:!1,gain:1,z:0,air:!1,on:null,absorb:1});var Wp={smoke:{life:3.2,len:54,sizes:[2,3,5,6],lean:22,wob:3,grow:.62,colors:[11579568,9211020,6974058]},steam:{life:1.6,len:34,sizes:[2,3,4],lean:14,wob:2,grow:.5,colors:[16777215,15263976,12632256]}},QA=Object.freeze(Object.keys(Wp));var s4=Math.PI*2;fe();fe();Kn();var A4=Object.freeze({crest:{len:[3,12],drift:.25,period:[2.4,5]},tuft:{len:[2,7],drift:.12,period:[3,6]},streak:{len:[5,34],drift:.5,period:[0,0]}}),T4=new Float32Array(2);var S4=Math.PI*2;fn();fe();var Hp=Object.freeze({EMPTY:0,SOLID:1,SAND:2,WATER:3,SMOKE:4,FIRE:5});var{EMPTY:H0,SOLID:O4,SAND:N4,WATER:Vp,SMOKE:td,FIRE:D4}=Hp;var P4=1<<H0|1<<Vp|1<<td,C4=1<<H0|1<<td,U4=1<<H0;function ed(){return{jx:0,jy:0,ex:0,ey:0,a0:0,a1:0,stretch:0}}function V0(t,e,n,a,r,s,o,i=1,l=.999){let c=a-e,f=r-n,u=Math.sqrt(c*c+f*f),h=s+o;t.stretch=h>0?u/h:0,u<1e-6&&(c=0,f=1,u=1e-6);let d=Math.abs(s-o)+1e-4,m=h*l,w=u<d?d:u>m?m:u,y=c/u,M=f/u,z=(s*s-o*o+w*w)/(2*w),x=s*s-z*z,p=x>0?Math.sqrt(x):0,b=i>=0?1:-1;return t.jx=e+y*z+M*p*b,t.jy=n+M*z-y*p*b,t.ex=e+y*w,t.ey=n+M*w,t.a0=Math.atan2(t.jy-n,t.jx-e),t.a1=Math.atan2(t.ey-t.jy,t.ex-t.jx),t}fe();var q4=new Float32Array(2);fe();var Do=Object.freeze({biped:Object.freeze([0,.5]),hop:Object.freeze([0,0]),walk:Object.freeze([0,.5,.75,.25]),trot:Object.freeze([0,.5,.5,0]),gallop:Object.freeze([0,.1,.6,.5]),bound:Object.freeze([0,0,.5,.5]),tripod:Object.freeze([0,.5,.5,0,0,.5]),ripple:Object.freeze([0,.5,1/3,5/6,2/3,1/6]),tetrapod:Object.freeze([0,.5,.5,0,0,.5,.5,0])});function Ni(){return{x:0,y:0,planted:!0,swing:0,stanceT:0}}function Y0(t,e,n){let a=t+e[n%e.length];return a-Math.floor(a)}function Di(t,e,n,a,r,s=0){if(e-=Math.floor(e),e<n){let o=e/n;t.x=a*(1-2*o),t.y=0,t.planted=!0,t.swing=0,t.stanceT=o}else{let o=(e-n)/(1-n),i=o*o*(3-2*o);t.x=a*(2*i-1),t.y=-r*(Math.sin(Math.PI*o)+s*Math.sin(Math.PI*Math.min(1,o*1.6))*(1-o)),t.planted=!1,t.swing=o,t.stanceT=0}return t}function nd(t,e,n=.08){return e*Math.cos(4*Math.PI*(t-n))}fe();var Y4=Math.PI*2;var K0=48,K4=new Float64Array(K0+1),Z4=new Float64Array(K0+1),Q4=new Float64Array(K0+1);var Qn=32;function Z0(t){let[e,n]=t.size,a=Object.keys(t.parts);if(a.length<1||a.length>Qn-1)throw new Error(`createFigure: 1\u2013${Qn-1} parts`);let r=t.root?t.root[0]:e>>1,s=t.root?t.root[1]:n-4,o=Yh(e,n,{ox:r,oy:s,maxRects:t.maxRects??Math.max(512,e*n>>3)}),i=Ii(),l=Ii(),c=Ii(),f=Ii(),u=t.light?t.light[0]:-.6,h=t.light?t.light[1]:-.8;{let N=Math.hypot(u,h)||1;u/=N,h/=N}let d=!1,m=t.march??24,w=[0,t.outline],y=new Uint8Array(Qn),M=new Uint8Array(Qn),z=new Uint8Array(Qn),x=new Uint8Array(Qn),p=new Uint8Array(Qn),b=new Uint8Array(Qn),g=new Uint8Array(Qn),T=new Uint8Array(Qn),R=new Array(Qn).fill(null),_=Object.create(null);if(a.forEach((N,U)=>{let ut=U+1,Dt=t.parts[N],Et=Dt.ramp.length;if(Et<1||Et>12)throw new Error(`createFigure: part ${N} needs 1\u201312 ramp colours`);if(_[N]=ut,y[ut]=w.length,M[ut]=Et,z[ut]=Math.min(Et-1,Dt.base??(Et<=4?1:2)),x[ut]=Dt.dim??0,p[ut]=Dt.flat?1:0,b[ut]=Dt.seam===!1?0:1,T[ut]=Dt.finish==="metal"?1:Dt.finish==="gloss"?2:0,R[ut]=Dt.pattern??null,g[ut]=ut,Dt.join!==void 0){let _t=_[Dt.join];if(_t===void 0)throw new Error(`createFigure: part ${N} joins '${Dt.join}', which is not declared before it`);g[ut]=g[_t]}for(let _t=0;_t<Et;_t++)w.push(Dt.ramp[_t])}),w.length>255)throw new Error("createFigure: more than 254 colours");let G=new Uint8Array(w.length-1);for(let N=1;N<w.length;N++)G[N-1]=N;let I=new Float64Array(2),B=new Float64Array(2),H=new Float64Array(Qn),Z=new Float64Array(Qn),J=ed(),V={ju:0,jv:0,eu:0,ev:0},q={px:r,py:s,sx:1,sy:1,shear:0,rot:0,turn:1},W=[-1,0,1,-1,1,-1,0,1],v=[-1,-1,-1,0,0,1,1,1],A=new Int8Array(m+1),E=new Int8Array(m+1),L=()=>{for(let N=0;N<=m;N++)A[N]=Math.round(u*N),E[N]=Math.round(h*N)};L();let X=new Float64Array(5),j=new Uint8Array(Qn),P=new Uint8Array(e*n),Y=new Uint8Array(e*n),k=(N,U)=>{if(X[$]>0||X[F]===0||U<4)return;(q.turn<0?-q.turn:q.turn)<.34&&(j[N]=1)},F=0,O=1,$=2,rt=3,Mt=4,St=255,Nt=64,It=20,At=new Uint8Array(e*n),tt=new Float64Array(Nt*It),zt=new Uint8Array(Nt),at=new Float64Array(3),dt=new Float64Array(6),vt=new Float64Array(6),kt=0;function $t(N){let U=at[0];if(U===0)return 0;let ut=q.turn,Dt=ut<0?-ut:ut,Et=q.px;q.px=X[O]+U*X[Mt],Dt<Gt&&(q.turn=ut<0?-Gt:Gt),Zs(dt,q),Qs(dt,vt),q.turn=ut,q.px=Et;let _t=0;for(let Rt=kt;Rt>=1&&_t===0;Rt--){let Bt=Rt*It;zt[Rt]===N&&tt[Bt]===vt[0]&&tt[Bt+1]===vt[1]&&tt[Bt+2]===vt[2]&&tt[Bt+3]===vt[3]&&tt[Bt+4]===vt[4]&&tt[Bt+5]===vt[5]&&(_t=Rt)}if(_t===0){if(kt>=Nt-1)return 0;_t=++kt,zt[_t]=N;let Rt=_t*It;for(let qt=0;qt<6;qt++)tt[Rt+qt]=vt[qt];tt[Rt+8]=at[1],tt[Rt+9]=at[2],tt[Rt+10]=Dt,tt[Rt+11]=X[rt],tt[Rt+12]=X[$],tt[Rt+13]=U;let Bt=Dt<Gt?Dt/Gt:1;return tt[Rt+14]=dt[2],tt[Rt+15]=dt[5],tt[Rt+16]=dt[0]*Bt,tt[Rt+17]=dt[3]*Bt,_t}let Lt=_t*It;return at[1]<tt[Lt+8]&&(tt[Lt+8]=at[1]),at[2]>tt[Lt+9]&&(tt[Lt+9]=at[2]),X[$]>tt[Lt+12]&&(tt[Lt+12]=X[$]),_t}function xt(N,U,ut,Dt,Et,_t){let Lt=N<1?1:N,Rt=ut>e-2?e-2:ut,Bt=U<1?1:U,qt=Dt>n-2?n-2:Dt,Qt=o.part;for(let te=Bt;te<=qt;te++){let se=te*e;for(let ne=Lt;ne<=Rt;ne++)Qt[se+ne]===St&&(Qt[se+ne]=Et,At[se+ne]=_t)}}X[O]=r+.5;let Gt=.02,K=()=>{if(X[$]<=0)return 1;let N=q.turn<0?-q.turn:q.turn,U=N>Gt?N:Gt;return Math.sqrt(N*N+X[$]*X[$]*X[rt]*X[rt])/U};function lt(){let N=q.turn,U=N<0?-N:N;X[Mt]=-(N<0?-1:1)*X[rt],q.px=X[O]+X[F]*X[Mt],U<Gt&&(q.turn=N<0?-Gt:Gt),Zs(i,q),Qs(i,l),q.turn=N}let ht={part:Object.freeze(_),colors:w,G:o,M:i,Mi:l,facing:1,turn:1,rot:0,front:0,joint:V,info:{key0:y,steps:M,flat:p,dim:x,base:z},squeezed:j,rig:null,begin(N){q.sx=N?.sx??1,q.sy=N?.sy??1,q.shear=N?.shear??0,q.rot=N?.rot??0;let U=N?.yaw;if(U!==void 0&&U===U){let ut=Math.cos(U),Dt=Math.sin(U);q.turn=Math.abs(ut)<1e-9?0:ut,X[rt]=Math.abs(Dt)<1e-9?0:Dt}else{q.turn=N?.turn??1;let ut=q.turn<0?-q.turn:q.turn;X[rt]=ut<1?Math.sqrt(1-ut*ut):0}ht.facing=q.turn<0?-1:1,ht.turn=q.turn,ht.rot=q.rot,ht.front=X[rt],q.px=r+.5+(N?.dx??0),q.py=s+1+(N?.dy??0),X[F]=0,X[O]=q.px,X[$]=0,lt(),o.clear(),j.fill(0),kt&&(At.fill(0),kt=0)},reframe(N){if(N.sx!==void 0&&(q.sx=N.sx),N.sy!==void 0&&(q.sy=N.sy),N.shear!==void 0&&(q.shear=N.shear),N.rot!==void 0&&(q.rot=N.rot),N.yaw!==void 0&&N.yaw===N.yaw){let U=Math.cos(N.yaw),ut=Math.sin(N.yaw);q.turn=Math.abs(U)<1e-9?0:U,X[rt]=Math.abs(ut)<1e-9?0:ut}else if(N.turn!==void 0){q.turn=N.turn;let U=q.turn<0?-q.turn:q.turn,ut=U<1?Math.sqrt(1-U*U):0;X[rt]=X[rt]<0?-ut:ut}ht.turn=q.turn,ht.rot=q.rot,ht.front=X[rt],lt()},z(N){X[F]=N,lt()},solid(N){X[$]=N<0?0:N>4?4:N},light(N,U){let ut=Math.sqrt(N*N+U*U);if(!(ut>1e-6))return;let Dt=N/ut,Et=U/ut;Dt===u&&Et===h||(u=Dt,h=Et,L())},depth(N,U){let ut=q.turn<0?-q.turn:q.turn;return N*X[rt]+U*ut},bounds(N,U,ut){return wt[2]<wt[0]?(ut[0]=N,ut[1]=U,ut[2]=0,ut[3]=0,ut):(ut[0]=N+wt[0]-r,ut[1]=U+wt[1]-s,ut[2]=wt[2]-wt[0]+1,ut[3]=wt[3]-wt[1]+1,ut)},capsule(N,U,ut,Dt,Et,_t,Lt){if(Aa(i,N,U,I),Aa(i,ut,Dt,B),R[Lt]===null||X[F]===0&&kt===0){o.capsule(I[0],I[1],B[0],B[1],Et,_t,Lt);return}let Rt=Et>_t?Et:_t;at[0]=X[F],at[1]=(N<ut?N:ut)-Rt,at[2]=(N>ut?N:ut)+Rt;let Bt=$t(Lt);o.capsule(I[0],I[1],B[0],B[1],Et,_t,St),xt(Math.floor((I[0]<B[0]?I[0]:B[0])-Rt),Math.floor((I[1]<B[1]?I[1]:B[1])-Rt),Math.ceil((I[0]>B[0]?I[0]:B[0])+Rt),Math.ceil((I[1]>B[1]?I[1]:B[1])+Rt),Lt,Bt)},ellipse(N,U,ut,Dt,Et,_t=0){let Lt=K(),Rt=1/Lt;k(Et,2*ut);let Bt=-1;R[Et]!==null&&(X[F]!==0||kt>0)&&(at[0]=X[F],at[1]=N-ut,at[2]=N+ut,Bt=$t(Et));let qt=Math.cos(_t),Qt=Math.sin(_t),te=1/0,se=1/0,ne=-1/0,Vt=-1/0;for(let me=0;me<4;me++){let Ce=me<2?me?-ut:ut:0,Re=me<2?0:me===2?Dt:-Dt;Aa(i,N+(Ce*qt-Re*Qt)*Lt,U+Ce*Qt+Re*qt,I);let Ht=Math.max(ut,Dt);I[0]-Ht<te&&(te=I[0]-Ht),I[0]+Ht>ne&&(ne=I[0]+Ht),I[1]-Ht<se&&(se=I[1]-Ht),I[1]+Ht>Vt&&(Vt=I[1]+Ht)}let we=Math.max(1,Math.floor(te)),be=Math.min(e-2,Math.ceil(ne)),ve=Math.max(1,Math.floor(se)),Ee=Math.min(n-2,Math.ceil(Vt)),Ge=1/Math.max(.25,ut),Ae=1/Math.max(.25,Dt);for(let me=ve;me<=Ee;me++)for(let Ce=we;Ce<=be;Ce++){Aa(l,Ce+.5,me+.5,I);let Re=(I[0]-N)*Rt,Ht=I[1]-U,Le=(Re*qt+Ht*Qt)*Ge,et=(-Re*Qt+Ht*qt)*Ae;Le*Le+et*et<=1&&(o.put(Ce,me,Et),Bt>=0&&(At[me*e+Ce]=Bt))}},poly(N,U,ut,Dt){let Et=ut<Qn?ut:Qn,_t=K(),Lt=0;if(_t!==1){for(let Vt=0;Vt<Et;Vt++)Lt+=N[Vt];Lt/=Et}else if(X[F]!==0&&X[$]<=0){let Vt=1/0,we=-1/0;for(let be=0;be<Et;be++)N[be]<Vt&&(Vt=N[be]),N[be]>we&&(we=N[be]);k(Dt,we-Vt)}for(let Vt=0;Vt<Et;Vt++)Aa(i,Lt+(N[Vt]-Lt)*_t,U[Vt],I),H[Vt]=I[0],Z[Vt]=I[1];if(R[Dt]===null||X[F]===0&&kt===0){o.polyFill(H,Z,Et,Dt);return}let Rt=1/0,Bt=-1/0,qt=1/0,Qt=-1/0,te=1/0,se=-1/0;for(let Vt=0;Vt<Et;Vt++)N[Vt]<Rt&&(Rt=N[Vt]),N[Vt]>Bt&&(Bt=N[Vt]),H[Vt]<qt&&(qt=H[Vt]),H[Vt]>Qt&&(Qt=H[Vt]),Z[Vt]<te&&(te=Z[Vt]),Z[Vt]>se&&(se=Z[Vt]);at[0]=X[F],at[1]=Rt,at[2]=Bt;let ne=$t(Dt);o.polyFill(H,Z,Et,St),xt(Math.floor(qt)-1,Math.floor(te)-1,Math.ceil(Qt)+1,Math.ceil(se)+1,Dt,ne)},line(N,U,ut,Dt,Et,_t=!1){if(Aa(i,N,U,I),Aa(i,ut,Dt,B),R[Et]===null||X[F]===0&&kt===0){o.line(I[0],I[1],B[0],B[1],Et,_t);return}at[0]=X[F],at[1]=N<ut?N:ut,at[2]=N>ut?N:ut;let Lt=$t(Et);o.line(I[0],I[1],B[0],B[1],St,_t),xt(Math.floor(I[0]<B[0]?I[0]:B[0]),Math.floor(I[1]<B[1]?I[1]:B[1]),Math.floor(I[0]>B[0]?I[0]:B[0]),Math.floor(I[1]>B[1]?I[1]:B[1]),Et,Lt)},limb(N,U,ut,Dt,Et,_t,Lt,Rt,Bt,qt,Qt){V0(J,N,-U,ut,-Dt,Et,_t,Lt),V.ju=J.jx,V.jv=-J.jy,V.eu=J.ex,V.ev=-J.ey,ht.capsule(N,U,V.ju,V.jv,Rt,Bt,Qt),ht.capsule(V.ju,V.jv,V.eu,V.ev,Bt,qt,Qt)},capsuleZ(N,U,ut,Dt,Et,_t,Lt,Rt,Bt){Aa(i,N,U,I),Aa(i,Dt,Et,B);let qt=I[0]+(ut-X[F])*X[Mt],Qt=B[0]+(_t-X[F])*X[Mt],te=(ut+_t)*.5;if(R[Bt]===null||te===0&&kt===0){o.capsule(qt,I[1],Qt,B[1],Lt,Rt,Bt);return}let se=Lt>Rt?Lt:Rt;at[0]=te,at[1]=(N<Dt?N:Dt)-se,at[2]=(N>Dt?N:Dt)+se;let ne=$t(Bt);o.capsule(qt,I[1],Qt,B[1],Lt,Rt,St),xt(Math.floor((qt<Qt?qt:Qt)-se),Math.floor((I[1]<B[1]?I[1]:B[1])-se),Math.ceil((qt>Qt?qt:Qt)+se),Math.ceil((I[1]>B[1]?I[1]:B[1])+se),Bt,ne)},limbZ(N,U,ut,Dt,Et,_t,Lt,Rt,Bt,qt,Qt,te,se){let ne=_t-ut,Vt=Lt+Rt,we=Math.sqrt(Math.max(.09,1-ne*ne/(Vt*Vt)));V0(J,N,-U,Dt,-Et,Lt*we,Rt*we,Bt),V.ju=J.jx,V.jv=-J.jy,V.eu=J.ex,V.ev=-J.ey;let be=ut+ne*.6;ht.capsuleZ(N,U,ut,V.ju,V.jv,be,qt,Qt,se),ht.capsuleZ(V.ju,V.jv,be,V.eu,V.ev,_t,Qt,te,se)},toRest(N,U,ut){return Aa(l,N+r,U+s,ut)},at(N,U,ut){return Aa(i,N,U,ut),ut[0]-=r,ut[1]-=s,ut},finish(){d=t.selout??(wt[2]>=wt[0]&&wt[3]-wt[1]+1>=32);let N=q.turn,U=N<0?-N:N,ut=q.px;q.turn=(N<0?-1:1)*(U>.7?U:.7),q.px=X[O],Zs(f,q),Qs(f,c),q.turn=N,q.px=ut;for(let Dt=1;Dt<=kt;Dt++){let Et=Dt*It,_t=tt[Et+10],Lt=tt[Et+11],Rt=tt[Et+12],Bt=Rt>0?Math.sqrt(_t*_t+Rt*Rt*Lt*Lt):_t,qt=Bt>.7?Bt:.7,Qt=tt[Et+13]<0&&_t<.7?2*_t/.7-1:1,te=(tt[Et+8]+tt[Et+9])*.5;tt[Et+6]=te,tt[Et+7]=(_t>Gt?_t:Gt)/qt*Qt,tt[Et+18]=tt[Et+14]+tt[Et+16]*te,tt[Et+19]=tt[Et+15]+tt[Et+17]*te}return Pt(),o.emit(1,G)},draw(N,U,ut){Kh(N,o.list,U,ut,w)},stats(N){let U=N??{w:0,h:0,colors:0,tones:0,rects:0,dropped:0};if(ct.fill(0),wt[2]>=wt[0])for(let _t=wt[1];_t<=wt[3];_t++)for(let Lt=wt[0];Lt<=wt[2];Lt++)ct[o.tone[_t*e+Lt]]=1;let ut=0,Dt=0;for(let _t=1;_t<w.length;_t++)ct[_t]&&(ot[ut++]=w[_t]);ot.subarray(0,ut).sort();let Et=ut?1:0;for(let _t=1;_t<ut;_t++)ot[_t]!==ot[_t-1]&&Et++;ut=Et;for(let _t=1;_t<=a.length;_t++){let Lt=0;for(let Rt=y[_t];Rt<y[_t]+M[_t];Rt++)Lt+=ct[Rt];Lt>Dt&&(Dt=Lt)}return U.w=wt[2]<wt[0]?0:wt[2]-wt[0]+1,U.h=wt[2]<wt[0]?0:wt[3]-wt[1]+1,U.colors=ut,U.tones=Dt,U.rects=o.list.n,U.dropped=o.list.dropped,U}},ct=new Uint8Array(256),ot=new Int32Array(256),ft=o.part,mt=o.tone,wt=o.bb,jt=new Int32Array([-1,1,-e,e]);function nt(N,U,ut,Dt){let Et=kt?At[U]:0;if(Et===0)return Aa(c,ut+.5,Dt+.5,I),N(I[0],I[1]);let _t=Et*It,Lt=ut+.5-tt[_t+18],Rt=Dt+.5-tt[_t+19];return N(tt[_t+6]+(tt[_t]*Lt+tt[_t+1]*Rt)*tt[_t+7],tt[_t+3]*Lt+tt[_t+4]*Rt)}function Pt(){if(wt[2]<wt[0])return;let N=wt[0],U=wt[2],ut=wt[1],Dt=wt[3];for(let Et=ut;Et<=Dt;Et++){let _t=Et*e;for(let Lt=N;Lt<=U;Lt++){let Rt=_t+Lt,Bt=ft[Rt];if(Bt===0)continue;if(Y[Rt]=0,ft[Rt-1]===0||ft[Rt+1]===0||ft[Rt-e]===0||ft[Rt+e]===0){let se=1;if(d){let ne=0,Vt=0;for(let be=0;be<8;be++)ft[Rt+v[be]*e+W[be]]===0&&(ne+=W[be],Vt+=v[be]);let we=Math.hypot(ne,Vt);we>0&&(ne*u+Vt*h)/we>.45&&(se=y[Bt])}mt[Rt]=se;continue}let qt=M[Bt],Qt=g[Bt],te=z[Bt]-x[Bt];if(p[Bt]){let se=R[Bt];se&&(te+=nt(se,Rt,Lt,Et))}else{let se=!1;if(b[Bt]){let ne=ft[Rt-1],Vt=ft[Rt+1],we=ft[Rt-e],be=ft[Rt+e];se=ne>Bt&&g[ne]!==Qt||Vt>Bt&&g[Vt]!==Qt||we>Bt&&g[we]!==Qt||be>Bt&&g[be]!==Qt}if(se)te=0;else{let ne=m,Vt=m,we=0;for(let Ge=1;Ge<=m;Ge++){let Ae=Lt+A[Ge],me=Et+E[Ge],Ce=Ae<0||me<0||Ae>=e||me>=n?0:ft[me*e+Ae];if(Ce===0||g[Ce]!==Qt){ne=Ge,we=Ce;break}}for(let Ge=1;Ge<=m;Ge++){let Ae=Lt-A[Ge],me=Et-E[Ge],Ce=Ae<0||me<0||Ae>=e||me>=n?0:ft[me*e+Ae];if(Ce===0||g[Ce]!==Qt){Vt=Ge;break}}let be=ne+Vt-1,ve=(ne-.5)/be,Ee=0;T[Bt]===1?(be<=2?Ee=ve<.5?2:-1:Ee=ve<.14?2:ve<.3?1:ve<.46?-2:ve<.7?0:ve<.88?-1:1,ne===2&&we===0&&(Ee=2)):be<=2?Ee=ve<.5?1:0:be>=10?(Ee=ve<.1?2:ve<.3?1:ve>.86?-2:ve>.64?-1:0,ne===2&&we===0&&(Ee=2)):(ve<.26?Ee=1:ve>.7&&(Ee=-1),be>=7&&ve>.88&&(Ee=-2),ne===2&&we===0&&be>=4&&(Ee=2)),T[Bt]===2&&be>=4&&ve<.12&&(Ee=2),we>Bt&&ne<=2&&(Ee=Ee>0?0:Ee-1),te+=Ee}if(!se){let ne=R[Bt];if(ne){let Vt=nt(ne,Rt,Lt,Et);Vt!==0&&(te+=Vt,Y[Rt]=1)}}}mt[Rt]=y[Bt]+(te<0?0:te>qt-1?qt-1:te)}}for(let Et=0;Et<2;Et++){let _t=0;for(let Lt=ut;Lt<=Dt;Lt++){let Rt=Lt*e;for(let Bt=N;Bt<=U;Bt++){let qt=Rt+Bt,Qt=ft[qt];if(P[qt]=0,Qt===0||p[Qt]||ft[qt-1]===0||ft[qt+1]===0||ft[qt-e]===0||ft[qt+e]===0)continue;let te=w[mt[qt]],se=!1;for(let Ee=0;Ee<8;Ee++)if(w[mt[qt+v[Ee]*e+W[Ee]]]===te){se=!0;break}if(se)continue;let ne=y[Qt],Vt=ne+M[Qt],we=Y[qt],be=0,ve=0;for(let Ee=0;Ee<4;Ee++){let Ge=mt[qt+jt[Ee]];if(ft[qt+jt[Ee]]!==Qt||Ge<ne||Ge>=Vt||Y[qt+jt[Ee]]!==we)continue;let Ae=0;for(let me=0;me<4;me++)ft[qt+jt[me]]===Qt&&mt[qt+jt[me]]===Ge&&Y[qt+jt[me]]===we&&Ae++;(Ae>ve||Ae===ve&&Ge<be)&&(ve=Ae,be=Ge)}ve>0&&(P[qt]=be,_t++)}}if(!_t)break;for(let Lt=ut;Lt<=Dt;Lt++){let Rt=Lt*e;for(let Bt=N;Bt<=U;Bt++){let qt=Rt+Bt,Qt=P[qt];if(!(Qt===0||Qt<mt[qt]))for(let te=0;te<4;te++){let se=qt+jt[te];if(P[se]!==0&&mt[se]===Qt&&ft[se]===ft[qt]&&Y[se]===Y[qt]){P[qt]=0;break}}}}for(let Lt=ut;Lt<=Dt;Lt++){let Rt=Lt*e;for(let Bt=N;Bt<=U;Bt++)P[Rt+Bt]&&(mt[Rt+Bt]=P[Rt+Bt])}}}return ht}fe();var oT=Math.PI*2;function ad(t={}){let e=t.legs??2,n=t.table??(e===2?Do.biped:e===4?Do.walk:Do.tripod),a=t.unit??Ve(),r=t.halfStride??3*a,s=t.stance??.6;return{legs:e,table:n,halfStride:r,stance:s,lift:t.lift??Math.max(1,2*a),bob:t.bob??Math.max(1,a),kick:t.kick??0,u:new Float64Array(e),v:new Float64Array(e),planted:new Uint8Array(e),swing:new Float64Array(e),body:0,cycleLen:2*r/s}}var Pi=Ni();function rd(t,e){for(let n=0;n<t.legs;n++)Di(Pi,Y0(e,t.table,n),t.stance,t.halfStride,t.lift,t.kick),t.u[n]=Pi.x,t.v[n]=-Pi.y,t.planted[n]=Pi.planted?1:0,t.swing[n]=Pi.swing;return t.body=-nd(e,t.bob*.5)-t.bob*.5,t}fe();var sT=Math.PI*2;var Yp=()=>({x:0,y:0,tx:1,ty:0,curv:0});var cT=Yp();var uT=new Float64Array(3);fe();var od={blend:"alpha",lit:!1,gain:1,z:0};function Q0(t,e,n,a,r,s=0,o=.5,i=3,l=0,c=!1){let f=Math.max(0,1-s/Math.max(8,a*1.5));if(f<=.02||a<1)return 0;od.z=r,t.style(od);let u=a*.5*(.6+.4*f),h=Math.max(1,u*.22),d=Math.floor(n)+.5,m=Math.max(1,i|0),w=o*f/m,y=Math.floor(e),M=Math.floor(n);for(let z=0;z<m;z++){let x=1-.75*z/m,p=Math.max(.6,u*x),b=Math.max(.6,h*(1-.5*z/m));if(c||!t.rect){t.ellipse(y+.5,d,p,b,l,w);continue}for(let g=0;g<b;g++){let T=(g+.5)/b;if(T>=1)break;let R=Math.floor(p*Math.sqrt(1-T*T));t.rect(y-R,M+g,2*R+1,1,l,w)}}return m}var pT=Object.freeze({front:Math.PI/2,threeQuarter:Math.PI/4,side:0,threeQuarterBack:-Math.PI/4,back:-Math.PI/2,sideLeft:Math.PI,threeQuarterLeft:3*Math.PI/4,threeQuarterBackLeft:-3*Math.PI/4}),xT={1:[["side",0]],2:[["front",Math.PI/2],["side",0]],3:[["front",Math.PI/2],["side",0],["back",-Math.PI/2]],4:[["front",Math.PI/2],["3/4",Math.PI/4],["side",0],["back",-Math.PI/2]],5:[["front",Math.PI/2],["3/4",Math.PI/4],["side",0],["3/4 back",-Math.PI/4],["back",-Math.PI/2]],8:[["front",Math.PI/2],["3/4",Math.PI/4],["side",0],["3/4 back",-Math.PI/4],["back",-Math.PI/2],["3/4 back L",-3*Math.PI/4],["side L",Math.PI],["3/4 L",3*Math.PI/4]]};var Ui=[];function Kp(t,e,n,a,r,s=0){let o=null;for(let i=0;i<Ui.length;i++)if(Ui[i].name===t){o=Ui[i];break}return o||(o={name:t,x:0,y:0,w:0,h:0,t:0},Ui.push(o)),o.x=e,o.y=n,o.w=a,o.h=r,o.t=s,o}var Ci=new Float64Array(4),J0=new Map,tc=new Map;function Zp(t,e){let n=e.G,a=n.w*n.h;(!t||t.fig!==e||t.G.part.length!==a)&&(t={fig:e,part:e.part,colors:e.colors,info:e.info,front:0,turn:1,squeezed:new Uint8Array(e.squeezed.length),rig:null,G:{w:n.w,h:n.h,ox:n.ox,oy:n.oy,bb:new Int32Array(4),part:new Uint8Array(a),tone:new Uint8Array(a)}}),t.G.part.set(n.part),t.G.tone.set(n.tone),t.G.bb.set(n.bb),t.front=e.front,t.turn=e.turn,t.squeezed.set(e.squeezed);let r=e.rig;if(!r)t.rig=null;else{let s=t.rig;(!s||s.legs!==r.legs)&&(s=t.rig={legs:r.legs,feet:r.feet,head:r.head,face:r.face,pairs:r.pairs,v:new Float64Array(r.v.length),eyes:r.eyes?{want:r.eyes.want,on:new Uint8Array(2),x:new Int32Array(2),y:new Int32Array(2),w:r.eyes.w,h:r.eyes.h}:null}),s.v.set(r.v),s.eyes&&r.eyes&&(s.eyes.on.set(r.eyes.on),s.eyes.x.set(r.eyes.x),s.eyes.y.set(r.eyes.y),s.eyes.want=r.eyes.want,s.eyes.w=r.eyes.w,s.eyes.h=r.eyes.h)}return t}function ec(t,e,n,a,r=0){e.bounds(n,a,Ci),J0.get(t)!==e&&J0.set(t,e);let s=tc.get(t),o=Zp(s,e);return o!==s&&tc.set(t,o),Kp(t,Ci[0],Ci[1],Ci[2],Ci[3],r)}var Bi=t=>J0.get(t),id=t=>tc.get(t),ji=()=>Ui;fe();fe();var sd=Object.freeze({hero:24,actor:14,subject:40,crowd:10,tiny:6,closeup:80}),fd=24,Qp=Object.freeze(["face","snout","muzzle","beak","bill","nose","mouth","jaw","eye","eyes","brow"]),Jp=-.2,t2=40;function nc(t,e){let n=(t>>16&255)-(e>>16&255),a=(t>>8&255)-(e>>8&255),r=(t&255)-(e&255);return Math.sqrt(.3*n*n+.59*a*a+.11*r*r)/255}function e2(t,e={}){let n=t.G,a=n.w,r=n.bb,s=t.rig,o=t.info,i=[],l=[];if(r[2]<r[0])return{problems:i,notes:l};let c=Object.keys(t.part),f=r[3]-r[1]+1,u=new Uint32Array(33);for(let g=r[1];g<=r[3];g++)for(let T=r[0];T<=r[2];T++)u[n.part[g*a+T]]++;for(let g of c)t.squeezed[t.part[g]]&&u[t.part[g]]&&l.push(`part '${g}' is placed with fig.z() and drawn without fig.solid(k): in this view it is 0\u20131 px wide (wrap its shapes in fig.solid(k), k = its width across / its depth along u)`);for(let[g,T]of e.pairs??(s?s.pairs:[])){let R=t.part[g],_=t.part[T];if(R===void 0||_===void 0||!u[R]||!u[_])continue;let G=o.steps[R],I=o.base[R]-o.dim[R],B=o.base[_]-o.dim[_],H=G===o.steps[_];for(let Z=0;H&&Z<G;Z++)H=t.colors[o.key0[R]+Z]===t.colors[o.key0[_]+Z];if(H){let Z=Math.abs(I-B);Z<2?i.push(`limb-split: '${g}' and its far twin '${T}' are ${Z} ramp step${Z===1?"":"s"} apart (far: { dim: 2 } or far: { ramp })`):I>B&&I<=0&&i.push(`limb-split: '${g}' has its mid tone on the ramp's darkest step, so its far twin '${T}' cannot go under it (base: 1 or more on the near limb, or far: { ramp })`)}else{let Z=(V,q)=>t.colors[o.key0[V]+Math.max(0,Math.min(o.steps[V]-1,q))],J=nc(Z(R,I),Z(_,B));J<.12&&i.push(`limb-split: '${g}' and its far twin '${T}' are ${J.toFixed(2)} apart in colour, 0.12 needed (a darker or another-hued far ramp)`)}}if(!s)return{problems:i,notes:l};s.v[1]>.05&&f<sd.closeup&&i.push(`whole-px: the body sits ${s.v[1].toFixed(2)} px off the px grid, smooth on a ${f} px figure (leave smooth off under ${sd.closeup} px)`);let h=t.front,d=h>=.85?"front":h<=-.85?"back":"";if(!d||f<t2)return{problems:i,notes:l};let m=g=>g.map(T=>t.part[T]).filter(T=>T!==void 0),w=m(s.head),y=m(s.face),M=(g,T,R)=>{if(g<1||T<1||g>=a-1||T>=n.h-1)return!1;let _=T*a+g;return R.includes(n.part[_])&&n.part[_-1]!==0&&n.part[_+1]!==0&&n.part[_-a]!==0&&n.part[_+a]!==0},z=s.eyes;if(z&&z.want>0){let g=z.on[0]+z.on[1];if(d==="back")g&&i.push(`view-drawn: back view shows ${g===1?"an eye":"eyes"}`);else if(g<z.want)i.push(`view-drawn: front view shows ${g} of ${z.want} eye${z.want===1?"":"s"} (eyes.spread: about half the head's half width)`);else{let T=0;for(let R=0;R<2;R++)if(z.on[R]){let _=!0,G=0;for(let I=0;I<z.h;I++)for(let B=0;B<z.w;B++){let H=z.x[R]+B+n.ox,Z=z.y[R]+I+n.oy;M(H,Z,w)?y.includes(n.part[Z*a+H])&&G++:_=!1}(!_||G*2>z.w*z.h)&&T++}T&&i.push(`view-drawn: front view: ${T===1?"an eye is":"both eyes are"} off the head, on its outline or on the snout (spread + w / 2 inside the head's half width \u2212 1, clear of the snout)`)}}if(d==="back"){let g=c.filter(R=>s.face.includes(R)||R.replace(/([a-z0-9])([A-Z])/g,"$1 $2").toLowerCase().split(/[^a-z]+/).some(_=>Qp.includes(_))),T=m(g);for(let R of g){let _=t.part[R];if(_===void 0||!u[_])continue;let G=0;for(let I=r[1];I<=r[3];I++){let B=-1,H=-1;for(let Z=r[0];Z<=r[2];Z++)w.includes(n.part[I*a+Z])&&!T.includes(n.part[I*a+Z])&&(B<0&&(B=Z),H=Z);for(let Z=B+1;Z<H;Z++)n.part[I*a+Z]===_&&G++}G>=4&&i.push(`view-drawn: back view shows '${R}' on the back of the head, ${G} px (draw a face part before the head while fig.front < -0.2)`)}}let x=new Int8Array(33).fill(-1);s.legs.forEach((g,T)=>{let R=t.part[g];R!==void 0&&(x[R]=T)}),s.feet.forEach((g,T)=>{let R=t.part[g];R!==void 0&&x[R]<0&&(x[R]=T)});let p=1e9,b=-1;for(let g=r[1];g<=r[3];g++)for(let T=r[0];T<=r[2];T++)x[n.part[g*a+T]]>=0&&(g<p&&(p=g),g>b&&(b=g));if(s.v[0]>=2&&b>=p){let g=b-p+1,T=Math.max(3,Math.round(g*.2)),R=0,_=0,G=1e9,I=1e9,B=-1;for(let H=r[0];H<=r[2];H++)x[n.part[b*a+H]]>=0&&(H<I&&(I=H),B=H);for(let H=p;H<=r[3];H++){let Z=0,J=0,V=-1,q=0,W=0,v=!1,A=0;for(let E=r[0];E<=r[2]+1;E++){let L=E<=r[2]?n.part[H*a+E]:0,X=L?x[L]:-1;X!==V&&(V>=0&&(Z++,J>q&&(q=J)),J=0,V=X),J++,L?(W++,(X>=0||H>b&&E>=I&&E<=B)&&(v=!0)):(v&&W>A&&(A=W),W=0,v=!1)}if(H>b){A>_&&(_=A);continue}H>=p+(g>>1)&&Z>R&&(R=Z),H>b-T?A>_&&(_=A):H>b-2*T&&q>0&&q<G&&(G=q)}R<2?i.push(`view-drawn: ${d} view shows one leg (set the pair's roots apart across the body: the z of \`at\`)`):s.v[2]&&G<1e9&&_<=G&&i.push(`view-drawn: ${d} view: the feet are no wider than the legs, ${_} px on ${G} px (a plan limb's foot: [len, r, across])`)}return{problems:i,notes:l}}function Js(t,e){let n=t.G,a=n.bb,r=n.w;if(a[2]<a[0])return{w:0,h:0,bits:new Uint8Array(0)};let s=a[2]-a[0]+1,o=a[3]-a[1]+1,i=new Uint8Array(s*o),l=e?e.map(c=>t.part[c]).filter(c=>c!==void 0):null;for(let c=0;c<o;c++)for(let f=0;f<s;f++){let u=(c+a[1])*r+f+a[0],h=n.part[u];i[c*s+f]=h?l?l.includes(h)&&n.tone[u]!==1?1:0:1:0}return{w:s,h:o,bits:i}}var vr=(t,e)=>(.2126*t.data[e]+.7152*t.data[e+1]+.0722*t.data[e+2])/255,Jn=(t,e)=>{if(!t.length)return NaN;let n=t.slice().sort((a,r)=>a-r);return n[Math.min(n.length-1,Math.max(0,Math.round(e*(n.length-1))))]};function ld(t,e,n={}){let a=t.width,r=t.height,s=Me([a,r]),o=n.ring??s.px(4,3),i=Math.round(e.x),l=Math.round(e.y),c=Math.round(e.w),f=Math.round(e.h),u=(F,O)=>F>=0&&O>=0&&F<a&&O<r,h=[],d=[];for(let F=l-o;F<l+f+o;F++)for(let O=i-o;O<i+c+o;O++){if(O>=i&&O<i+c&&F>=l&&F<l+f||!u(O,F))continue;let $=(F*a+O)*4;h.push(vr(t,$)),d.push(t.data[$]<<16|t.data[$+1]<<8|t.data[$+2])}let m=new Uint8Array(Math.max(0,c*f)),w=n.mask,y=[...new Set(d)],M=(F,O)=>{let $=((l+O)*a+i+F)*4,rt=t.data[$],Mt=t.data[$+1],St=t.data[$+2],Nt=1e9;for(let It of y){let At=rt-(It>>16),tt=Mt-(It>>8&255),zt=St-(It&255),at=At*At+tt*tt+zt*zt;if(at<Nt&&(Nt=at),Nt<400)break}return Nt>=400},z=NaN;if(w&&w.w===c&&w.h===f){m.set(w.bits);let F=0,O=0;for(let $=0;$<f;$++)for(let rt=0;rt<c;rt++)m[$*c+rt]&&u(i+rt,l+$)&&(F++,M(rt,$)&&O++);z=F?O/F:0}else for(let F=0;F<f;F++)for(let O=0;O<c;O++)u(i+O,l+F)&&(m[F*c+O]=M(O,F)?1:0);let x=[],p=0,b=0,g=[-1,1,0,0],T=[0,0,-1,1];for(let F=0;F<f;F++)for(let O=0;O<c;O++){if(!m[F*c+O]||!u(i+O,l+F))continue;let $=vr(t,((l+F)*a+i+O)*4);x.push($);let rt=!1,Mt=0;for(let St=0;St<4;St++){let Nt=O+g[St],It=F+T[St];if(Nt>=0&&It>=0&&Nt<c&&It<f&&m[It*c+Nt]||!u(i+Nt,l+It))continue;rt=!0;let tt=Math.abs($-vr(t,((l+It)*a+i+Nt)*4));tt>Mt&&(Mt=tt)}rt&&(p++,Mt>=.08&&b++)}let R=Jn(x,.5),_=Jn(h,.5),G=Math.abs(R-_),I=Jn(x,.9)-Jn(x,.1),B=p?b/p:0,H=NaN,Z=NaN,J=NaN,V=NaN,q=NaN,W=NaN,v=n.face;if(v&&v.w===c&&v.h===f){let F=[],O=[],$=[],rt=1e9,Mt=1e9,St=-1,Nt=-1;for(let It=0;It<f;It++)for(let At=0;At<c;At++)if(v.bits[It*c+At]&&u(i+At,l+It)){let tt=vr(t,((l+It)*a+i+At)*4);F.push(tt),v.bits[It*c+At]===1&&O.push(tt),At<rt&&(rt=At),At>St&&(St=At),It<Mt&&(Mt=It),It>Nt&&(Nt=It)}if(F.length>=6){let It=Jn(O.length>=6?O:F,.5);q=Jn(F,.5),J=It,H=0,W=O.length>=r2?It:q;let At=q,tt=[0,0,0,0,0,0,0,0];for(let vt=Mt;vt<=Nt;vt++)for(let kt=rt;kt<=St;kt++){if(!v.bits[vt*c+kt]||!u(i+kt,l+vt))continue;let $t=0;for(let K=-1;K<=1;K++)for(let lt=-1;lt<=1;lt++){let ht=kt+lt,ct=vt+K;(lt||K)&&(ht<0||ct<0||ht>=c||ct>=f||!v.bits[ct*c+ht]||!u(i+ht,l+ct)||(tt[$t++]=vr(t,((l+ct)*a+i+ht)*4)))}if($t<5)continue;let xt=tt.slice(0,$t).sort((K,lt)=>K-lt),Gt=xt[$t>>1]-vr(t,((l+vt)*a+i+kt)*4);Gt>H&&(H=Gt,At=xt[$t>>1])}V=0;for(let vt=0;vt<F.length;vt++)Math.abs(F[vt]-At)<=.12&&V++;let zt=n.over&&n.over.w===c&&n.over.h===f?n.over:null,at=!!zt;if(zt){for(let vt=0;vt<zt.bits.length;vt++)if(zt.bits[vt]){at=!1;break}}let dt=[];if(!at)for(let vt=Mt-3;vt<=Nt+3;vt++)for(let kt=rt-3;kt<=St+3;kt++){if(kt<0||vt<0||kt>=c||vt>=f||v.bits[vt*c+kt]||!m[vt*c+kt]||!u(i+kt,l+vt))continue;let $t=Math.abs(vr(t,((l+vt)*a+i+kt)*4)-It);kt>0&&vt>0&&kt<c-1&&vt<f-1&&m[vt*c+kt-1]&&m[vt*c+kt+1]&&m[(vt-1)*c+kt]&&m[(vt+1)*c+kt]?$.push($t):dt.push($t)}if($.length<4)for(let vt=0;vt<dt.length;vt++)$.push(dt[vt]);$.length>=4&&(Z=Jn($,.5))}}let A=0,E=0,L=NaN,X=0;{let F=f,O=-1;for(let tt=0;tt<f;tt++)for(let zt=0;zt<c;zt++)m[tt*c+zt]&&(tt<F&&(F=tt),tt>O&&(O=tt));X=O>=F?O-F+1:0;let $=F+Math.ceil(X*(n.headShare??.34)),rt=[],Mt=(tt,zt)=>vr(t,((l+zt)*a+i+tt)*4),St=(tt,zt)=>tt>0&&zt>0&&tt<c-1&&zt<f-1&&u(i+tt,l+zt)&&m[zt*c+tt]&&m[zt*c+tt-1]&&m[zt*c+tt+1]&&m[(zt-1)*c+tt]&&m[(zt+1)*c+tt];for(let tt=F;tt<$&&tt<f;tt++)for(let zt=0;zt<c;zt++)St(zt,tt)&&rt.push(Mt(zt,tt));let Nt=rt.length>=4?(Jn(rt,.1)+Jn(rt,.9))/2:0,It=NaN,At=[0,0,0,0,0,0,0,0];for(let tt=F;tt<$&&tt<f;tt++)for(let zt=0;zt<c;zt++){if(!St(zt,tt))continue;let at=Mt(zt,tt);if(at>Nt)continue;let dt=0,vt=0;for(let Gt=-1;Gt<=1;Gt++)for(let K=-1;K<=1;K++){if(!(K||Gt))continue;let lt=zt+K,ht=tt+Gt;if(lt<0||ht<0||lt>=c||ht>=f||!m[ht*c+lt]||!u(i+lt,l+ht))continue;let ct=Mt(lt,ht);At[dt++]=ct,ct>Nt&&vt++}if(dt<7||vt<5)continue;let kt=At.slice(0,dt).sort((Gt,K)=>Gt-K),$t=kt[dt>>1],xt=$t-at;xt>A&&(A=xt,It=$t)}if(rt.length>=4&&(L=Jn(rt,.9)-Jn(rt,.1)),It===It)for(let tt=0;tt<rt.length;tt++)Math.abs(rt[tt]-It)<=.08&&E++}let j={},P=n.minPart??.12,Y=n.partRing??s.px(3,2);if(n.parts)for(let F of Object.keys(n.parts)){let O=n.parts[F];if(!O||O.w!==c||O.h!==f){j[F]={px:0,contrast:NaN,ok:!0,range:NaN};continue}let $=[],rt=c+2*Y,Mt=new Uint8Array(rt*(f+2*Y)),St=[[],[],[]],Nt=[[],[],[]];for(let tt=0;tt<f;tt++)for(let zt=0;zt<c;zt++){if(!O.bits[tt*c+zt]||!u(i+zt,l+tt))continue;let at=((l+tt)*a+i+zt)*4;St[0].push(t.data[at]),St[1].push(t.data[at+1]),St[2].push(t.data[at+2]),$.push(vr(t,at));for(let dt=-Y;dt<=Y;dt++)for(let vt=-Y;vt<=Y;vt++){let kt=zt+vt,$t=tt+dt,xt=($t+Y)*rt+kt+Y;if(Mt[xt]||!u(i+kt,l+$t)||(Mt[xt]=1,kt>=0&&$t>=0&&kt<c&&$t<f&&m[$t*c+kt]))continue;let Gt=((l+$t)*a+i+kt)*4;Nt[0].push(t.data[Gt]),Nt[1].push(t.data[Gt+1]),Nt[2].push(t.data[Gt+2])}}let It=tt=>Math.round(Jn(tt[0],.5))<<16|Math.round(Jn(tt[1],.5))<<8|Math.round(Jn(tt[2],.5)),At=St[0].length>=2&&Nt[0].length>=4?nc(It(St),It(Nt)):NaN;j[F]={px:St[0].length,contrast:At,ok:!(At<P),range:$.length?Jn($,.9)-Jn($,.1):NaN}}let k=[];if(x.length<8)k.push(`only ${x.length} figure px found in the box: pass o.mask (figureMask) or check the box`);else{(n.features??n.role==="hero")&&X>=fd&&(A<(n.minMark??.25)?k.push(`face: no eye with skin round it in the head (the top ${Math.round((n.headShare??.34)*100)} % of the figure; strongest dark mark ${A.toFixed(2)} < ${n.minMark??.25}): it reads as a blob (an eye in the outline colour on a lighter face patch: createBiped face: true, head share \u2265 0.3)`):E<8&&k.push(`face: the tone round the eye covers only ${E} px: the face is too small to read (head share \u2265 0.3, a shorter hair cap, createBiped face: true)`),L===L&&L<.15&&k.push(`head: its inside spans only ${L.toFixed(2)} in luma: hair, skin and eye are one value under this light (hair 2+ steps off the skin, a lighter face patch)`));for(let F of Object.keys(j)){let O=j[F];O.ok||k.push(`part '${F}': only ${O.contrast.toFixed(2)} (colour distance) from what is behind it: it vanishes (contrastRamp(color, against), or a hue the background does not have)`)}B<.55&&k.push(`silhouette: only ${Math.round(B*100)} % of its edge stands \u2265 0.08 off what is beside it: it melts into the surroundings (darken the outline side away from the key, add a rim on the lit side, or move it off a same-value area)`),G<.05&&B<.75&&k.push(`value: the figure (${R.toFixed(2)}) sits on the same value as its surroundings (${_.toFixed(2)}): step its ramps apart or put it on a lighter / darker area`),I<.1&&k.push(`form: the inside spans only ${I.toFixed(2)} in luma under this light: the key flattens it (a ramp with more value range, a lit edge, less ambient on it)`),H===H&&H<Math.max(.15,.5*W)&&k.push(`face: the darkest marks sit only ${H.toFixed(2)} under the skin (${W.toFixed(2)}): the eye and brow do not read (an eye in the outline colour, a brow mark, form tones turned to the light, characters.md \xA70.6)`),Z===Z&&Z<.1&&k.push(`face: the skin (\xB1${Z.toFixed(2)}) is the same value as the hair and top round it under this light: the head reads as one blob (hair 2+ steps darker, a top off the key's hue, characters.md \xA70.6)`)}return{ok:k.length===0,problems:k,px:x.length,edge:B,figLuma:R,bgLuma:_,sep:G,range:I,faceLuma:J,faceMark:H,faceSep:Z,faceSkin:V,visible:z,headMark:A,skinPx:E,headRange:L,parts:j}}var cd=Object.freeze({head:Object.freeze(["head","face","hair","hat","hood","ear","ears","beak","snout","jaw","horn","horns","brow","eye","eyes"]),legs:Object.freeze(["leg","legs","shoe","shoes","foot","feet","boot","boots","thigh","shin","knee","paw","paws","hoof","hooves"])});function n2(t){let e={},n=t.rig;for(let a of Object.keys(t.part)){let r=a.replace(/([a-z0-9])([A-Z])/g,"$1 $2").toLowerCase().split(/[^a-z]+/),s=n&&(n.head.includes(a)||n.face.includes(a))?"head":n&&(n.legs.includes(a)||n.feet.includes(a))?"legs":r.some(o=>cd.head.includes(o))?"head":r.some(o=>cd.legs.includes(o))?"legs":"body";(e[s]||(e[s]=[])).push(a)}return e}var ud=Object.freeze(["head","face"]),a2=Object.freeze(["hair","hat","hood","cap","helm","helmet"]),r2=12,o2=new Uint8Array(0);function i2(t){let e=t.rig,n=Object.keys(t.part),a=e&&Array.isArray(e.head)?n.filter(r=>e.head.includes(r)&&!ud.includes(r)):n.filter(r=>r.replace(/([a-z0-9])([A-Z])/g,"$1 $2").toLowerCase().split(/[^a-z]+/).some(s=>a2.includes(s)));return a.length?Js(t,a):null}function s2(t,e=ud){let n=e.filter(l=>t.part[l]!==void 0);if(!n.length)return null;let a=Js(t,n),r=t.G,s=r.bb,o=r.w,i=t.info;for(let l=0;l<a.h;l++)for(let c=0;c<a.w;c++){if(!a.bits[l*a.w+c])continue;let f=(l+s[1])*o+c+s[0],u=r.part[f];!i.flat[u]&&i.base[u]>i.dim[u]&&r.tone[f]===i.key0[u]&&(a.bits[l*a.w+c]=2)}return a}function hd(t,e={}){let n=[],a=Math.floor(e.camX??0),r=Math.floor(e.camY??0);for(let s of ji()){if(e.names&&!e.names.includes(s.name))continue;let o=Bi(s.name)?id(s.name):void 0,i={x:s.x-a,y:s.y-r,w:s.w,h:s.h},l={};if(e.roles&&e.roles[s.name]&&(l.role=e.roles[s.name]),o){l.mask=Js(o);let u=o.front<=Jp,h=u?null:s2(o);h&&(l.face=h,l.over=i2(o)??{w:l.mask.w,h:l.mask.h,bits:o2}),u&&(l.features=!1)}let c=ld(t,i,l),f=[];if(o){let u=e2(o);f=u.notes;for(let h of u.problems)c.problems.push(h);u.problems.length&&(c.ok=!1)}if(o&&e.parts!==!1){let u=e.parts||n2(o),h={};for(let d of Object.keys(u)){let m=u[d].filter(w=>o.part[w]!==void 0);m.length&&(h[d]=Js(o,m))}Object.keys(h).length&&(c.parts=ld(t,i,{mask:l.mask,parts:h}).parts)}n.push({name:s.name,...c,notes:f})}return n}Kn();fn();var zT=Math.PI*2;function dd(t){let e=t.L??24,n=t.coat,a=t.belly??n,r=t.dark??n,s=(t.legs??.42)*e,o=(t.girth??.42)*e,i=(t.headSize??.17)*e,l=(t.neck??.18)*e,c=t.snout??.9,f=(t.earLen??.9)*i,u=t.ears??"up",h=(t.tailLen??.45)*e,d=Math.max(.8,(t.tailW??.05)*e),m=o/2,w=s+m*.75,y=Math.max(1,.055*e),M=Math.max(.9,.045*e),z=y*.8<3,x=z?2:1,p={},b=t.parts??{},g=xt=>{for(let Gt in b)(b[Gt].layer??"front")===xt&&(p[Gt]=b[Gt])};g("back"),p.earFar={ramp:n,dim:1},p.tail={ramp:n},p.legsFar={ramp:n,dim:x},p.pawsFar={ramp:r,dim:t.dark?x:x+1},z&&(p.legsMid={ramp:n,dim:1},p.pawsMid={ramp:r,dim:t.dark?1:2}),p.body={ramp:n},p.under={ramp:a,join:"body"},p.legsNear={ramp:n},p.pawsNear={ramp:r,dim:t.dark?0:2},g("body"),p.head={ramp:n},p.muzzle={ramp:a,join:"head"},p.earNear={ramp:n},g("head"),g("front");let T=Math.ceil(e*2.2)+14,R=Math.ceil(s+o+i*2+l+f)+14,_=Z0({size:[T,R],outline:t.outline,light:t.light??[-.6,-.8],parts:p,root:[T>>1,R-4]}),G=_.part,I=ad({legs:4,stance:.68,halfStride:e*.13,lift:Math.max(1,e*.07),bob:1}),B=t.z??zn.ACTOR,H=_o({z:B,occ:0,emis:0,emisGI:null,outline:null,shade:"flat"}),Z=_o({z:B-.004,occ:0,emis:0,emisGI:null,outline:null,shade:"flat"}),J=new Float64Array([B]),V=m*.6,q=i*.5,W={mode:"stand",stride:0,halfStride:e*.13,breath:0,ear:0,tail:0,head:0,look:0,blink:0,turn:1,dx:0,sy:1,yaw:NaN,feet:new Float64Array(8),pitch:0,lift:0},v={L:e,bodyU:0,bodyV:0,headU:0,headV:0,headR:i,tailU:0,tailV:0,backV:0},A={turn:1,dx:0,sy:1,yaw:NaN},E=new Float64Array(2),L=new Float64Array(4),X={x:0,y:0,h:1,on:!0},j={x:0,y:0,h:1,on:!1},P=new Float64Array(7),Y=Math.max(1,(w-m*.3-M-.2)*.54),k="stand",F=t.smooth===!0,O=Math.max(2*M,Math.min(2*M+3,2*V-1)),$={want:2,on:new Uint8Array(2),x:new Int32Array(2),y:new Int32Array(2),w:1,h:1},rt=new Float64Array([4,0,1]);_.rig={legs:z?["legsNear","legsFar","legsMid"]:["legsNear","legsFar"],feet:z?["pawsNear","pawsFar","pawsMid"]:["pawsNear","pawsFar"],face:["muzzle"],pairs:z?[["legsNear","legsFar"]]:[],eyes:$,v:rt,head:Object.keys(p).filter(xt=>xt==="head"||xt==="muzzle"||xt==="earNear"||xt==="earFar"||b[xt]&&b[xt].layer==="head")};let Mt=z?G.legsMid:G.legsFar,St=z?G.pawsMid:G.pawsFar;function Nt(){let xt=W;k=xt.mode,A.turn=xt.turn,A.dx=xt.dx,A.sy=xt.sy,A.yaw=xt.yaw,_.begin(A);let Gt=_.front<-.15;t.add&&t.add(_,v,"back");let K=F?0:Math.round(xt.breath*Math.max(1,o*.04)),lt=F?xt.breath*Math.max(.5,o*.04):K*.5,ht=0,ct=w,ot=0,ft=0,mt=0,wt=0;k==="walk"?(I.halfStride=xt.halfStride,rd(I,xt.stride),wt=I.body):k==="sit"?(ht=-.12*e,ct=s*.55+m,ot=.55):k==="lie"?ct=m*.95:k==="curl"?ct=m*1.05:k==="free"&&(wt=xt.lift,ot=xt.pitch);let jt=Math.round(wt);rt[0]=k==="stand"||k==="walk"||k==="free"?4:0,rt[1]=F?Math.abs(wt-jt):0,ct+=F?wt:jt;let nt=k==="curl"?e*.4:e*.5,Pt=(k==="curl"?m*1.15:m)+lt,N=ct+K*.5;v.bodyU=ht,v.bodyV=ct,v.backV=N+Pt;let U=F?xt.head*.22*e:Math.round(xt.head*.22*e);if(k==="curl")ft=ht+nt*.72,mt=i*.95;else if(k==="lie")ft=ht+e*.5,mt=ct+m*.6+l*.7+U*.5;else if(k==="sit")ft=ht+e*.42,mt=ct+m*1.6+l+U;else if(k==="free"){let Et=e*.55+l*.35;ft=ht+Et*Math.cos(ot),mt=ct+m*.55+l+U+Et*Math.sin(ot)}else ft=ht+e*.55+l*.35,mt=ct+m*.55+l+U;if(ft+=F?xt.look*.5:Math.round(xt.look*.5),v.headU=ft,v.headV=mt,_.z(-i*.6),P[0]=ht,P[1]=ct,P[2]=nt,P[3]=ft,P[4]=mt,P[5]=xt.ear,P[6]=ot,tt(-1,G.earFar),_.z(0),h>0){let Et=ht-nt*.92*Math.cos(ot),_t=ct+m*.25-nt*.92*Math.sin(ot)*.6;if(v.tailU=Et,v.tailV=_t,k==="curl")_.capsule(Et,m*.4,ht+nt*.1,d*.9,d,d*.9,G.tail),_.capsule(ht+nt*.1,d*.9,ht+nt*.55+xt.tail*.6,d*.9,d*.9,d*.7,G.tail);else{let Lt=(k==="sit"||k==="lie"?-.15:.55)+xt.tail*.35,Rt=Lt+.35+xt.tail*.3,Bt=Et-Math.cos(Lt)*h*.5,qt=_t+Math.sin(Lt)*h*.5;k==="sit"||k==="lie"?_.capsule(Et,_t,Et-h*.45,d+.3,d,d*.8,G.tail):(_.capsule(Et,_t,Bt,qt,d,d*.9,G.tail),_.capsule(Bt,qt,Bt-Math.cos(Rt)*h*.5,qt+Math.sin(Rt)*h*.5,d*.9,d*.6,G.tail))}}(_.turn<0?-_.turn:_.turn)>.34?zt(1,G.legsFar,G.pawsFar):zt(1,Mt,St),Gt&&At(k),_.z(0),_.solid(.95*m/nt),_.ellipse(ht,N,nt,Pt,G.body,ot),k!=="curl"&&_.ellipse(ht+nt*.15,ct-Pt*.55,nt*.6,Pt*.4,G.under,ot),(k==="sit"||k==="lie")&&_.ellipse(ht-nt*.6,Math.max(m*.8,ct-m*.4),m*.9,m*.85,G.body),_.solid(0),zt(0,G.legsNear,G.pawsNear),t.add&&t.add(_,v,"body"),Gt||At(k),t.add&&t.add(_,v,"head"),t.add&&t.add(_,v,"front"),_.finish();let ut=e>=28?2:1;_.z(q),_.at(ft+i*.45,mt+i*.12,E),X.x=Math.floor(E[0]),X.y=Math.floor(E[1]),X.h=ut,X.on=!Gt&&_.depth(i*.7,q)>.05*i,_.z(-q),_.at(ft+i*.45,mt+i*.12,E),j.x=Math.floor(E[0]),j.y=Math.floor(E[1]),j.h=ut,j.on=!Gt&&_.front>.2&&_.depth(i*.7,-q)>.05*i&&j.x!==X.x,$.on[0]=X.on?1:0,$.on[1]=j.on?1:0,$.x[0]=X.x,$.y[0]=X.y,$.x[1]=j.x,$.y[1]=j.y,$.h=ut,_.z(0);let Dt=i*c;_.at(ft+i*.4+Dt+i*.25,mt-i*.35,E),It.x=Math.floor(E[0]),It.y=Math.floor(E[1]),It.on=!Gt}let It={x:0,y:0,on:!0};function At(xt){let Gt=P[0],K=P[1],lt=P[2],ht=P[3],ct=P[4];_.z(0),xt!=="curl"&&_.capsule(Gt+lt*.7*(xt==="free"?Math.cos(P[6]):1),K+m*.25+(xt==="free"?Math.sin(P[6])*lt*.7:0),ht-i*.2,ct-i*.2,m*.62,i*.7,G.body);let ot=i*c,ft=_.front<-.2;ot>.3&&ft&&_.capsule(ht+i*.4,ct-i*.3,ht+i*.4+ot,ct-i*.45,i*.55,i*.42,G.muzzle),_.solid(.95),_.ellipse(ht,ct,i*1.05,i*(xt==="curl"?.85:1),G.head),_.solid(0),ot>.3&&!ft&&_.capsule(ht+i*.4,ct-i*.3,ht+i*.4+ot,ct-i*.45,i*.55,i*.42,G.muzzle),_.z(i*.6),tt(1,G.earNear),_.z(0)}function tt(xt,Gt){if(u==="none")return;let K=P[3],lt=P[4],ht=P[5],ct=K-i*(xt>0?.1:.35),ot=lt+i*.7,ft=ht*.6;u==="up"?_.capsule(ct,ot,ct-i*.25-ft*i*.4,ot+f,i*.32,i*.12,Gt):u==="round"?_.ellipse(ct-i*.1,ot+i*.25,i*.42,i*.38,Gt):_.capsule(ct,ot,ct-i*.35,ot-f*(.8-ft*.4),i*.32,i*.26,Gt)}function zt(xt,Gt,K){let lt=k,ht=P[0],ct=P[1],ot=P[2],ft=_.front<0?-_.front:_.front;if(lt==="curl"){_.z(xt?-V:V),_.capsule(ht+ot*.45,M+.2,ht+ot*.75,M+.2,M*1.1,M,K);return}for(let mt=0;mt<2;mt++){let wt=mt*2+xt,jt=mt===0,nt=(xt?-V:V)+(jt?.5:-.5);_.z(nt);let Pt=jt?ht+ot*.55:ht-ot*.55,N=ct-m*.3,U=Pt,ut=M+.2;if(lt==="free"){let Et=W.feet,_t=Math.cos(P[6]),Lt=Math.sin(P[6]),Rt=(jt?1:-1)*ot*.55;U+=Et[wt*2]+(xt?-.5:.5),ut+=Et[wt*2+1],Pt=ht+Rt*_t,N=ct-m*.3+Rt*Lt,_.limb(Pt,N,U,ut,Y,Y,jt?1:-1,y*(jt?1:1.25),y*.8,y*.7,Gt),at(_.joint.eu,_.joint.ev,K,ft);continue}if(lt==="walk"?(U+=I.u[wt]+(xt?-.5:.5),ut+=I.v[wt]):lt==="stand"&&(U+=(xt?-.04:.04)*e*(jt?1:-1)),lt==="sit")if(jt)Pt=ht+ot*.35,N=ct,U=Pt+e*.06;else{_.capsule(ht-ot*.35,M+.2,ht-ot*.05,M+.2,M*1.1,M,K);continue}else if(lt==="lie"){jt&&(_.capsule(ht+ot*.5,y,ht+ot*1.05+(xt?-1:0),M,y,M,Gt),_.capsule(ht+ot*1+(xt?-1:0),M,ht+ot*1.15+(xt?-1:0),M,M,M,K));continue}let Dt=Math.max(1,(N-ut)*.54);_.limb(Pt,N,U,ut,Dt,Dt,jt?1:-1,y*(jt?1:1.25),y*.8,y*.7,Gt),at(_.joint.eu,_.joint.ev,K,ft)}}function at(xt,Gt,K,lt){_.capsule(xt,Gt,xt+M*.8,Gt-.2,M,M,K),lt>.75&&(_.solid(O/(2.8*M)),_.ellipse(xt+M*.4,Gt-.1,M*1.4,M,K),_.solid(0))}function dt(xt,Gt,K,lt){!W.blink&&k!=="curl"?xt.rect(Gt+lt.x,K+lt.y,1,lt.h,t.outline):xt.rect(Gt+lt.x-1,K+lt.y+lt.h-1,2,1,t.outline)}function vt(xt,Gt,K,lt,ht){let ct=Math.round(Gt),ot=Math.round(K),ft=xt.batch,mt=lt===void 0?B:lt;mt!==J[0]&&(J[0]=mt,H.z=mt,Z.z=mt-.004),ft.style(H),_.draw(ft,ct,ot),ft.style(Z),X.on&&dt(ft,ct,ot,X),j.on&&dt(ft,ct,ot,j),c*i>.3&&It.on&&ft.rect(ct+It.x,ot+It.y,1,1,t.outline),t.shadow!==!1&&xt.fx&&Q0(xt.fx,ct,ot,e*1.05,mt+.004,0,.5,3,0,t.shadow==="full");let wt=ht??t.name;wt&&ec(wt,_,ct,ot,xt.time??0)}return{pose:W,J:v,fig:_,part:G,build:Nt,draw:vt,at:(xt,Gt,K)=>_.at(xt,Gt,K),bounds:(xt,Gt)=>_.bounds(Math.round(xt),Math.round(Gt),L),eye:X,eyeFar:j,L:e,styles:{fig:H,eye:Z}}}Kn();fn();fe();var CT=Math.PI*2;var BT=new Float64Array(2);var XT=Math.PI*2,qT=Object.freeze({});var $T=Object.freeze({});fe();Kn();fn();var u6=Math.PI*2,h6=Object.freeze(["idle","run","anticipate","rise","apex","fall","land","climb"]);var d6=new Uint8Array([0,1,2,3,3,3,4,5]);var m6=Object.freeze(["idle","travel","air","land","slide","wall","climb","sit","swim"]),l2=Object.freeze({PHASE:0,CLIMB:1,AIRK:2,LANDK:3,SPEEDK:4,TIME:5,SWIM:9,K:10,STRIDE:11,TURN:12});fe();var g6=Math.PI*2,c2=8,f2=9,u2=10,h2=11,d2=12,m2=13,p2=14,b6=Object.freeze({FEET:0,PITCH:c2,LIFT:f2,SY:u2,TAIL:h2,HEAD:d2,EAR:m2,SIZE:p2});var S6=Math.PI*2,E6=Object.freeze(["sine","linear","hold","bounce","in","out"]);var x2=Object.freeze({left:"\u25C0",right:"\u25B6",up:"\u25B2",down:"\u25BC",arrowL:"\u2190",arrowR:"\u2192",arrowU:"\u2191",arrowD:"\u2193",heart:"\u2665",bolt:"\u26A1",diamond:"\u25C6",dot:"\u2022",ellipsis:"\u2026",times:"\xD7",check:"\u2713",cursor:"\uE002"});var y2={A:".###./#...#/#...#/#####/#...#/#...#/#...#",B:"####./#...#/#...#/####./#...#/#...#/####.",C:".####/#..../#..../#..../#..../#..../.####",D:"####./#...#/#...#/#...#/#...#/#...#/####.",E:"#####/#..../#..../####./#..../#..../#####",F:"#####/#..../#..../####./#..../#..../#....",G:".####/#..../#..../#.###/#...#/#...#/.####",H:"#...#/#...#/#...#/#####/#...#/#...#/#...#",I:"###/.#./.#./.#./.#./.#./###",J:"..###/...#./...#./...#./...#./#..#./.##..",K:"#...#/#..#./#.#../##.../#.#../#..#./#...#",L:"#..../#..../#..../#..../#..../#..../#####",M:"#...#/##.##/#.#.#/#.#.#/#...#/#...#/#...#",N:"#...#/##..#/##..#/#.#.#/#..##/#..##/#...#",O:".###./#...#/#...#/#...#/#...#/#...#/.###.",P:"####./#...#/#...#/####./#..../#..../#....",Q:".###./#...#/#...#/#...#/#.#.#/#..#./.##.#",R:"####./#...#/#...#/####./#.#../#..#./#...#",S:".####/#..../#..../.###./....#/....#/####.",T:"#####/..#../..#../..#../..#../..#../..#..",U:"#...#/#...#/#...#/#...#/#...#/#...#/.###.",V:"#...#/#...#/#...#/#...#/.#.#./.#.#./..#..",W:"#...#/#...#/#...#/#.#.#/#.#.#/#.#.#/.#.#.",X:"#...#/#...#/.#.#./..#../.#.#./#...#/#...#",Y:"#...#/#...#/.#.#./..#../..#../..#../..#..",Z:"#####/....#/...#./..#../.#.../#..../#####",0:".###./#...#/#..##/#.#.#/##..#/#...#/.###.",1:".#./##./.#./.#./.#./.#./###",2:".###./#...#/....#/...#./..#../.#.../#####",3:"####./....#/....#/.###./....#/....#/####.",4:"...#./..##./.#.#./#..#./#####/...#./...#.",5:"#####/#..../####./....#/....#/#...#/.###.",6:".###./#..../#..../####./#...#/#...#/.###.",7:"#####/....#/...#./...#./..#../..#../..#..",8:".###./#...#/#...#/.###./#...#/#...#/.###.",9:".###./#...#/#...#/.####/....#/....#/.###.",".":"./././././#/#",",":"./././././#/#/#",":":"./#/#/././#/#",";":"./#/#/././#/#/#","!":"#/#/#/#/#/./#","?":".###./#...#/....#/..##./..#../...../..#..","'":"#/#",'"':"#.#/#.#","-":"..../..../..../####","+":"...../..#../..#../#####/..#../..#..","/":"....#/....#/...#./..#../.#.../#..../#....","\\":"#..../#..../.#.../..#../...#./....#/....#","(":".#/#./#./#./#./#./.#",")":"#./.#/.#/.#/.#/.#/#.","[":"##/#./#./#./#./#./##","]":"##/.#/.#/.#/.#/.#/##","%":"##..#/##.#./...#./..#../.#.../.#.##/#..##","#":".#.#./.#.#./#####/.#.#./#####/.#.#./.#.#.","*":"...../#.#.#/.###./#####/.###./#.#.#","=":"..../..../####/..../####","<":"...#/..#./.#../#.../.#../..#./...#",">":"#.../.#../..#./...#/..#./.#../#...",_:"...../...../...../...../...../...../#####","`":"#./.#","{":".##/.#./.#./#../.#./.#./.##","}":"##./.#./.#./..#/.#./.#./##.","&":".##../#..#./#..#./.##../#.#.#/#..#./.##.#","@":".###./#...#/#.###/#.#.#/#.###/#..../.####",$:"..#../.####/#.#../.###./..#.#/####./..#..","~":"...../...../.#..#/#.##.","^":".#./#.#","|":"#/#/#/#/#/#/#","\u25C0":"...#/..##/.###/####/.###/..##/...#","\u25B6":"#.../##../###./####/###./##../#...","\u25B2":"......./...#.../..###../.#####./#######","\u25BC":"......./......./#######/.#####./..###../...#...","\u2190":"...../..#../.#.../#####/.#.../..#..","\u2192":"...../..#../...#./#####/...#./..#..","\u2191":"..#../.###./#.#.#/..#../..#../..#../..#..","\u2193":"..#../..#../..#../..#../#.#.#/.###./..#..","\u2665":"......./.##.##./#######/#######/.#####./..###../...#...","\u26A1":"...##/..##./.##../#####/..##./.##../##...","\uE002":"#..../##.../###../####./###../##.../#....","\u25C6":"...../..#../.###./#####/.###./..#..","\u2022":".../.../.#./###/.#.","\u2026":"...../...../...../...../...../...../#.#.#","\xD7":".../.../#.#/.#./#.#","\u2713":"...../....#/...#./#.#../.#...","\u2013":"...../...../...../#####","\u2014":"......./......./......./#######","\u2018":".#/##","\u2019":"##/#.","\u201C":".#.#/####","\u201D":"####/#.#.","\xB0":".#./#.#/.#.","\xB7":"./././#","\u2212":"..../..../..../####","\xF7":"...../..#../...../#####/...../..#..","\xB1":"...../..#../..#../#####/..#../..#../#####"},M2={a:".##./#..#/####/#..#/#..#",b:"###./#..#/###./#..#/###.",c:".###/#.../#.../#.../.###",d:"###./#..#/#..#/#..#/###.",e:"####/#.../###./#.../####",f:"####/#.../###./#.../#...",g:".###/#.../#.##/#..#/.###",h:"#..#/#..#/####/#..#/#..#",i:"#/#/#/#/#",j:"..#/..#/..#/#.#/.#.",k:"#..#/#.#./##../#.#./#..#",l:"#../#../#../#../###",m:"#...#/##.##/#.#.#/#...#/#...#",n:"#..#/##.#/#.##/#..#/#..#",o:".##./#..#/#..#/#..#/.##.",p:"###./#..#/###./#.../#...",q:".##./#..#/#..#/#.#./.#.#",r:"###./#..#/###./#.#./#..#",s:".###/#.../.##./...#/###.",t:"###/.#./.#./.#./.#.",u:"#..#/#..#/#..#/#..#/.##.",v:"#...#/#...#/.#.#./.#.#./..#..",w:"#...#/#...#/#.#.#/#.#.#/.#.#.",x:"#..#/#..#/.##./#..#/#..#",y:"#.#/#.#/.#./.#./.#.",z:"####/...#/.##./#.../####"},w2={M:"##...##/###.###/#######/##.#.##/##...##/##...##/##...##",N:"##..##/###.##/###.##/######/##.###/##.###/##..##",W:"##...##/##...##/##...##/##.#.##/##.#.##/#######/.##.##.",X:"##..##/##..##/.####./..##../.####./##..##/##..##",K:"##..##/##.##./####../###.../####../##.##./##..##",V:"##..##/##..##/##..##/##..##/.####./.####./..##..",Y:"##..##/##..##/.####./..##../..##../..##../..##..",Z:"######/...###/...##./..##../.##.../###.../######",0:".####./##..##/##.###/######/###.##/##..##/.####.",2:".####./##..##/....##/...##./..##../.##.../######",4:"...##./..###./.####./##.##./######/...##./...##.",7:"######/....##/...##./...##./..##../..##../..##..","%":"##..##/##.##./...##./..##../.##.../.##.##/##..##","#":".##.##./.##.##./#######/.##.##./#######/.##.##./.##.##.","*":"....../#.##.#/.####./######/.####./#.##.#","/":"....##/....##/...##./..##../.##.../##..../##....","?":".####./##..##/....##/...##./..##../....../..##..","&":".###../##.##./##.##./.###../##.###/##.##./.###.#","@":".####./##..##/##.###/##.#.#/##.###/##..../.#####","\u2665":"......./.##.##./#######/#######/.#####./..###../...#...","\u26A1":"...###/..###./.###../######/..###./.###../###...","\u25C0":"...#/..##/.###/####/.###/..##/...#","\u25B6":"#.../##../###./####/###./##../#...","\u25B2":"......./...#.../..###../.#####./#######","\u25BC":"......./......./#######/.#####./..###../...#...","\uE002":"#..../##.../###../####./###../##.../#....","\u25C6":"...../..#../.###./#####/.###./..#..","\u2713":"....../....##/...##./##.##./.###../..#...","\u2026":"......../......../......../......../......../##.##.##/##.##.##","\xB0":".##./#..#/#..#/.##."},g2={A:".#./#.#/###/#.#/#.#",B:"##./#.#/##./#.#/##.",C:".##/#../#../#../.##",D:"##./#.#/#.#/#.#/##.",E:"###/#../##./#../###",F:"###/#../##./#../#..",G:".##/#../#.#/#.#/.##",H:"#.#/#.#/###/#.#/#.#",I:"#/#/#/#/#",J:"..#/..#/..#/#.#/.#.",K:"#.#/#.#/##./#.#/#.#",L:"#../#../#../#../###",M:"#...#/##.##/#.#.#/#...#/#...#",N:"#..#/##.#/#.##/#..#/#..#",O:".#./#.#/#.#/#.#/.#.",P:"##./#.#/##./#../#..",Q:".#./#.#/#.#/#.#/.##",R:"##./#.#/##./#.#/#.#",S:".##/#../.#./..#/##.",T:"###/.#./.#./.#./.#.",U:"#.#/#.#/#.#/#.#/###",V:"#.#/#.#/#.#/#.#/.#.",W:"#...#/#...#/#.#.#/#.#.#/.#.#.",X:"#.#/#.#/.#./#.#/#.#",Y:"#.#/#.#/.#./.#./.#.",Z:"###/..#/.#./#../###",0:"###/#.#/#.#/#.#/###",1:".#/##/.#/.#/.#",2:"##./..#/.#./#../###",3:"##./..#/.#./..#/##.",4:"#.#/#.#/###/..#/..#",5:"###/#../##./..#/##.",6:".##/#../###/#.#/###",7:"###/..#/.#./.#./.#.",8:"###/#.#/###/#.#/###",9:"###/#.#/###/..#/##.",".":"./././#",",":"./././#/#",":":"./#/./#","!":"#/#/#/./#","?":"##./..#/.#./.../.#.","-":".../.../###","+":".../.#./###/.#.","/":"..#/..#/.#./#../#..","(":".#/#./#./#./.#",")":"#./.#/.#/.#/#.","'":"#/#","%":"#.#/..#/.#./#../#.#","=":".../###/.../###","<":"..#/.#./#../.#./..#",">":"#../.#./..#/.#./#..","[":"##/#./#./#./##","]":"##/.#/.#/.#/##",_:".../.../.../.../###","*":".../#.#/.#./#.#","\u25C0":"..#/.##/###/.##/..#","\u25B6":"#../##./###/##./#..","\u25B2":"...../..#../.###./#####","\u25BC":"...../#####/.###./..#..","\u2665":"#.#/###/###/.#.","\u26A1":"..#/.#./###/.#./#..","\u25C6":".../.#./###/.#.","\u2022":".../.../#","\xD7":".../#.#/.#./#.#","\u2713":".../..#/#.#/.#.","\uE002":"#../##./###/##./#..",'"':"#.#/#.#","#":"#.#/###/#.#/###/#.#",$:".##/##./.#./.##/##.","&":".#./#.#/.#./#.#/.##",";":"./#/./#/#","@":".##./#..#/#.##/#.../.###","\\":"#../#../.#./..#/..#","^":".#./#.#","`":"#./.#","{":".#/.#/#./.#/.#","|":"#/#/#/#/#","}":"#./#./.#/#./#.","~":"..../..../.#.#/#.#.","\u2190":"..#../.#.../#####/.#.../..#..","\u2192":"..#../...#./#####/...#./..#..","\u2191":"..#../.###./#.#.#/..#../..#..","\u2193":"..#../..#../#.#.#/.###./..#..","\u2026":"...../...../...../...../#.#.#","\u2013":"..../..../####","\u2014":"....../....../######","\u2018":".#/##","\u2019":"##/#.","\u201C":".#.#/####","\u201D":"####/#.#.","\xB0":".#./#.#/.#.","\xB7":"././#","\u2212":".../.../###","\xF7":".#./.../###/.../.#.","\xB1":".#./###/.#./.../###"},b2={"\u201A":",","\u201E":'"',"\u2032":"'","\u2033":'"',"\u2010":"-","\u2011":"-","\u2012":"-","\u2015":"\u2014","\u2039":"<","\u203A":">","\xAB":"<","\xBB":">","\u2715":"\xD7","\u2716":"\xD7","\u2219":"\xB7","\xB4":"'",\u02BC:"\u2019"};function rc(t,e){t.set(160,{bits:null,w:0,h:0,adv:e,yo:0});for(let[n,a]of Object.entries(b2)){let r=t.get(a.charCodeAt(0));r&&!t.has(n.charCodeAt(0))&&t.set(n.charCodeAt(0),r)}}function io(t,e=0){let n=t.split("/"),a=0;for(let i of n)i.length>a&&(a=i.length);let r=0;for(;r<n.length-1&&!n[r].includes("#");)r++;let s=n.length-r,o=new Uint8Array(a*s);for(let i=0;i<s;i++){let l=n[r+i];for(let c=0;c<l.length;c++)l.charCodeAt(c)===35&&(o[i*a+c]=1)}return{bits:o,w:a,h:s,adv:a+1,yo:e+r}}function _2(t){let e=t.w+1,n=t.h,a=t.bits,r=new Uint8Array(e*n);for(let s=0;s<n;s++)for(let o=0;o<t.w;o++)a[s*t.w+o]&&(r[s*e+o]=1,r[s*e+o+1]=1);return{bits:r,w:e,h:n,adv:e+1,yo:t.yo}}function so(t,e,n){for(let a of t.split(" "))a.length===2&&n.set(a.charCodeAt(0)<<16|a.charCodeAt(1),e)}var ac="LT LV LY TA AT AV VA AY YA TJ FA PA FJ PJ VJ YJ WA AW T. T, Y. Y, V. V, P. P, F. F, W. W, 7. 7, L' A' 'A /A A\\ T- -T Y- -Y",v2="lt lv ly ta at av va ay ya tj fa pa fj pj Ta Tc Td Te Tg To Tq Ts Va Ya Fa Pa Ty Tu Tr Tm Tn t. t, y. y, v. v, p. p, f. f, r. r,";function k2(){let t=new Map;for(let[n,a]of Object.entries(y2))t.set(n.charCodeAt(0),io(a));for(let[n,a]of Object.entries(M2))t.set(n.charCodeAt(0),io(a,2));let e=new Map;return so(ac,-1,e),so(v2,-1,e),so("L'",-2,e),rc(t,4),{name:"ui",height:7,lineHeight:10,space:4,glyphs:t,kern:e,missing:io("####/#..#/#..#/#..#/#..#/#..#/####"),scale:1}}function A2(t){let e=new Map;for(let[a,r]of t.glyphs)a>=97&&a<=122||e.set(a,_2(r));for(let[a,r]of Object.entries(w2))e.set(a.charCodeAt(0),io(r));for(let a=97;a<=122;a++)e.set(a,e.get(a-32));let n=new Map;return so(ac,-1,n),so(ac.toLowerCase(),-1,n),rc(e,5),{name:"bold",height:7,lineHeight:11,space:5,glyphs:e,kern:n,missing:io("#####/#...#/#...#/#...#/#...#/#...#/#####"),scale:1}}function T2(){let t=new Map;for(let[n,a]of Object.entries(g2))t.set(n.charCodeAt(0),io(a));for(let n=97;n<=122;n++)t.set(n,t.get(n-32));let e=new Map;return so("LT LY LV TA AT TJ",-1,e),so("lt ly lv ta at tj",-1,e),rc(t,3),{name:"tiny",height:5,lineHeight:7,space:3,glyphs:t,kern:e,missing:io("###/#.#/#.#/#.#/###"),scale:1}}var oc=k2(),md=A2(oc),pd=T2();fe();function ic(t){return Math.max(1,Math.round(Me(t).k))}var xd=new WeakMap;function yd(t,e=ic(t)){let n=Math.max(1,Math.round(e));if(n===1)return t;let a=xd.get(t);a||xd.set(t,a=new Map);let r=a.get(n);return r||(r={unit:n,base:t,get width(){return Math.floor((t.width??Rn().w)/n)},get height(){return Math.floor((t.height??Rn().h)/n)},rect:(s,o,i,l,c,f)=>t.rect(s*n,o*n,i*n,l*n,c,f),px:(s,o,i,l)=>t.rect(Math.round(s)*n,Math.round(o)*n,n,n,i,l),bitmap:(s,o,i,l,c,f,u,h=1)=>t.bitmap(s,o,i,Math.round(l)*n,Math.round(c)*n,f,u,h*n),clip:(s,o,i,l)=>t.clip(s*n,o*n,i*n,l*n),unclip:()=>t.unclip()},a.set(n,r)),r}var Md=Object.freeze({ink:789518,fill:1842208,fillAlpha:.94,cell:2500139,frame:9211028,frameLo:5921378,inner:1118484,text:14606050,textHi:16777215,textDim:10132130,textOff:6052964,accent:13684952,barFrom:6974066,barTo:11842748,ghost:15790320,keyCap:12895436,keyLip:8026754,keyLegend:1842208});function z2(t={}){let e={...Md,...t},n={window:{fill:e.fill,fillAlpha:e.fillAlpha,frame:e.frame,frameLo:e.frameLo,inner:e.inner,cut:1,ornament:!0,accent:e.accent},tag:{fill:e.fill,fillAlpha:e.fillAlpha,frame:e.frame,frameLo:e.frameLo,inner:null,cut:1},cell:{fill:e.cell,frame:e.frameLo,inner:null,cut:1},strip:{fill:e.fill,fillAlpha:Math.min(e.fillAlpha,.86),frame:e.frame,frameLo:e.frame,inner:null,cut:0},...t.panels??{}};return{...e,font:t.font??oc,fontBold:t.fontBold??md,fontTiny:t.fontTiny??pd,shadow:t.shadow===void 0?e.ink:t.shadow,panels:n,keyLabels:{left:"\u2190",right:"\u2192",up:"\u2191",down:"\u2193",confirm:"Z",cancel:"X",pause:"ESC",...t.keyLabels??{}},actions:{up:"up",down:"down",left:"left",right:"right",confirm:"confirm",cancel:"cancel",...t.actions??{}},cursor:t.cursor??"\uE002"}}var iS=z2();function Xi(t,e={}){let n=t.split("/"),a=n.length,r=0;for(let i of n)i.length>r&&(r=i.length);let s=new Map;for(let i=0;i<a;i++){let l=n[i];for(let c=0;c<l.length;c++){let f=l[c];if(f==="."||f===" ")continue;let u=s.get(f);u||(u=new Uint8Array(r*a),s.set(f,u)),u[i*r+c]=1}}let o=[];for(let[i,l]of s){let c=e[i]!==void 0?e[i]:e["#"]!==void 0?e["#"]:Md.text;o.push({bits:l,color:c})}return{w:r,h:a,layers:o}}var sS=Object.freeze({heart:Xi(".##.##./#######/#######/.#####./..###../...#..."),diamond:Xi("..#../.###./#####/.###./..#.."),more:Xi("#####/.###./..#.."),cursor:Xi("#.../##../###./####/###./##../#..."),marker:Xi(".###./#####/##.##/#####/.###.")});fe();var sc=new WeakMap;function wd(t){return!!t&&typeof t.startRendering=="function"}function xe(t,e){let n=e.context;if(!wd(n)){t.connect(e);return}let a=sc.get(e);if(!a){sc.set(e,e),t.connect(e);return}let r=n.createGain();r.connect(a),t.connect(r),sc.set(e,r)}var gd=new WeakMap;function _d(t){let e=gd.get(t);if(e)return e;let n=Math.floor(t.sampleRate);e=t.createBuffer(1,n,t.sampleRate);let a=e.getChannelData(0),r=za(24301);for(let s=0;s<n;s++)a[s]=r()*2-1;return gd.set(t,e),e}function on(t,e,n,a,r,s,o,i,l=.004){let c=t.createOscillator(),f=t.createGain();return c.type=n,c.frequency.setValueAtTime(Math.max(1,r),a),s!==r&&c.frequency.exponentialRampToValueAtTime(Math.max(1,s),a+o),f.gain.setValueAtTime(0,a),f.gain.linearRampToValueAtTime(i,a+l),f.gain.exponentialRampToValueAtTime(8e-4,a+o),xe(c,f),xe(f,e),c.start(a),c.stop(a+o+.02),c}function Dn(t,e,n,a,r,s,o,i,l,c=.003,f=0){let u=t.createBufferSource(),h=t.createBiquadFilter(),d=t.createGain();u.buffer=_d(t),u.loop=!0,h.type=n,h.Q.value=o,h.frequency.setValueAtTime(Math.max(10,r),a),s!==r&&h.frequency.exponentialRampToValueAtTime(Math.max(10,s),a+i),d.gain.setValueAtTime(0,a),d.gain.linearRampToValueAtTime(l,a+c),d.gain.exponentialRampToValueAtTime(8e-4,a+i),xe(u,h),xe(h,d),xe(d,e),u.start(a,f%.9),u.stop(a+i+.02)}var fc={jump(t,e,n,a,r){return on(t,e,"square",n,250*a,540*a,.1,.1*r),on(t,e,"triangle",n,500*a,1080*a,.08,.1*r),.12},land(t,e,n,a,r){return on(t,e,"sine",n,130*a,48*a,.14,.5*r,.002),Dn(t,e,"lowpass",n,900,220,.7,.07,.22*r),.16},land_hard(t,e,n,a,r){return on(t,e,"sine",n,110*a,36*a,.24,.7*r,.002),Dn(t,e,"lowpass",n,1600,180,.7,.16,.4*r),.26},whoosh(t,e,n,a,r){return Dn(t,e,"bandpass",n,700*a,3200*a,1.4,.17,.5*r,.03,.31),.19},hit(t,e,n,a,r){return Dn(t,e,"highpass",n,900,2400,.7,.07,.42*r,.001,.12),on(t,e,"square",n,210*a,80*a,.09,.22*r,.001),on(t,e,"sine",n,95*a,50*a,.12,.4*r,.001),.13},hurt(t,e,n,a,r){let s=on(t,e,"sawtooth",n,330*a,110*a,.28,.2*r,.004),o=t.createOscillator(),i=t.createGain();return o.frequency.value=28,i.gain.value=26,xe(o,i),i.connect(s.frequency),o.start(n),o.stop(n+.3),Dn(t,e,"bandpass",n,1200,400,1,.16,.22*r,.002,.5),.3},pickup(t,e,n,a,r){return on(t,e,"sine",n,1175*a,1175*a,.22,.2*r,.002),on(t,e,"sine",n+.06,1760*a,1760*a,.32,.2*r,.002),on(t,e,"triangle",n+.06,3520*a,3520*a,.14,.05*r,.002),.4},ignite(t,e,n,a,r){return Dn(t,e,"bandpass",n,240,2600,.9,.55,.45*r,.12,.2),on(t,e,"sine",n,196*a,392*a,.7,.22*r,.15),on(t,e,"sine",n+.22,784*a,784*a,.5,.12*r,.01),on(t,e,"sine",n+.3,1175*a,1175*a,.5,.1*r,.01),.85},ui_move(t,e,n,a,r){return on(t,e,"triangle",n,700*a,700*a,.045,.22*r,.002),.06},ui_select(t,e,n,a,r){return on(t,e,"triangle",n,660*a,660*a,.06,.22*r,.002),on(t,e,"triangle",n+.055,990*a,990*a,.12,.22*r,.002),.19},ui_back(t,e,n,a,r){return on(t,e,"triangle",n,560*a,560*a,.06,.2*r,.002),on(t,e,"triangle",n+.055,392*a,392*a,.12,.2*r,.002),.19},dash(t,e,n,a,r){return Dn(t,e,"bandpass",n,500,2600,.8,.2,.5*r,.012,.66),on(t,e,"sawtooth",n,420*a,140*a,.16,.08*r,.004),.22},step(t,e,n,a,r){return Dn(t,e,"lowpass",n,1400*a,500*a,.8,.045,.22*r,.001,.4),.05},blip(t,e,n,a,r){return on(t,e,"square",n,440*a,420*a,.04,.09*r,.002),.05},error(t,e,n,a,r){return on(t,e,"square",n,150*a,140*a,.07,.14*r,.002),on(t,e,"square",n+.1,120*a,110*a,.1,.14*r,.002),.22},death(t,e,n,a,r){return on(t,e,"sawtooth",n,420*a,55*a,.9,.2*r,.006),on(t,e,"sine",n,210*a,40*a,.9,.3*r,.006),Dn(t,e,"lowpass",n,3e3,200,.7,.7,.25*r,.01,.05),.95},splash(t,e,n,a,r){return Dn(t,e,"lowpass",n,3800*a,500*a,.6,.36,.45*r,.006,.77),on(t,e,"sine",n,300*a,90*a,.12,.2*r,.002),.4},growl(t,e,n,a,r){let s=on(t,e,"sawtooth",n,90*a,60*a,.6,.3*r,.05),o=t.createOscillator(),i=t.createGain();return o.frequency.value=17,i.gain.value=14,xe(o,i),i.connect(s.frequency),o.start(n),o.stop(n+.62),Dn(t,e,"lowpass",n,500,260,1,.5,.2*r,.05,.6),.62},explosion(t,e,n,a,r){return Dn(t,e,"lowpass",n,2400*a,120*a,.8,.9,.7*r,.004,.1),on(t,e,"sine",n,90*a,30*a,.7,.8*r,.003),Dn(t,e,"highpass",n,2500,1200,.7,.08,.3*r,.001,.45),.95},generic(t,e,n,a,r){return on(t,e,"sine",n,520*a,480*a,.08,.2*r,.003),.1}},mS=Object.freeze(Object.keys(fc)),bd={land_soft:["land",1],land_heavy:["land_hard",1],double_jump:["jump",1.5],wall_jump:["jump",1.18],swing:["whoosh",1],swish:["whoosh",1.2],throw:["whoosh",1.3],flap:["whoosh",.6],gust:["whoosh",.4],footstep:["step",1],footstep_stone:["step",1.2],footstep_metal:["step",1.6],footstep_wood:["step",1],footstep_soft:["step",.8],footstep_water:["splash",2.2],ladder_step:["step",1.4],break:["hit",.8],smash:["hit",.7],crumble:["hit",.6],coin:["pickup",1.2],save:["pickup",.75],power_on:["ignite",1],power_up:["ignite",1.3],ui_pause:["ui_select",.75],ui_open:["ui_select",1.25],ui_close:["ui_back",1],splash_in:["splash",1],splash_out:["splash",1.3],drip:["pickup",2.2],thunder:["explosion",.5],boom:["explosion",1],roar:["growl",.8],creak:["growl",1.8]};var F2=[[/step|foot/,"step",1],[/jump|bounce|boing|hop/,"jump",1],[/land|thud|drop/,"land",1],[/explo|boom|blast|thunder/,"explosion",1],[/swing|whip|swish|whoosh|throw|gust|flap|puff|vent|slash|swipe/,"whoosh",1],[/hit|smash|break|clank|fire|impact|punch|slam|knock/,"hit",1],[/hurt|pain|damage/,"hurt",1],[/pickup|chime|coin|gem|collect|get|recover|read/,"pickup",1],[/ignite|light|power|burn|activate/,"ignite",1],[/select|confirm|open/,"ui_select",1],[/back|cancel|close/,"ui_back",1],[/^ui|move|tick|hover/,"ui_move",1],[/dash|charge|rush/,"dash",1],[/die|death/,"death",1],[/splash|water|drip|swim/,"splash",1],[/blip|talk|voice/,"blip",1],[/fail|error|deny/,"error",1],[/roar|growl|rumble|creak/,"growl",1]],lc=new Map;function vd(t){let e=lc.get(t);if(e)return e;let n=t.replace(/-/g,"_");if(n!==t)return e=vd(n),lc.set(t,e),e;if(fc[t])e=[t,1];else if(bd[t])e=bd[t];else{for(let[a,r,s]of F2)if(a.test(t)){e=[r,s];break}if(!e){let a=0;for(let r=0;r<t.length;r++)a=a*31+t.charCodeAt(r)>>>0;e=["generic",.7+a%13/12]}}return lc.set(t,e),e}function tl(t,e,n,a){let[r,s]=vd(n),o=a&&a.gain!==void 0?a.gain:1;if(o<=0)return 0;let i=s*(a&&a.pitch!==void 0?a.pitch:1),l=Math.max(t.currentTime,a&&a.when!==void 0?a.when:0)+.001;return fc[r](t,e,l,i,o)}var qi={hum:["lowpass",260,1.2,.14,55,0,0],machine:["lowpass",320,1.5,.18,48,3.3,80],rain:["highpass",2400,.5,.12,0,0,0],wind:["bandpass",520,.8,.16,0,.13,320],water:["lowpass",900,.7,.12,0,.4,260],fire:["bandpass",1300,.6,.1,0,7,500],default:["lowpass",800,.6,.1,0,0,0]},L2=Object.freeze(Object.keys(qi).filter(t=>t!=="default"));function R2(t){if(qi[t])return qi[t];let e=t.replace(/-/g,"_");for(let n of L2)if(e.includes(n))return qi[n];return qi.default}function kd(t,e,n,a){let[r,s,o,i,l,c,f]=R2(n),u=(a&&a.gain!==void 0?a.gain:1)*i,h=t.currentTime+.001,d=t.createBufferSource(),m=t.createBiquadFilter(),w=t.createGain();d.buffer=_d(t),d.loop=!0,m.type=r,m.frequency.value=s,m.Q.value=o,w.gain.setValueAtTime(0,h),w.gain.linearRampToValueAtTime(u,h+.08),xe(d,m),xe(m,w),xe(w,e),d.start(h);let y=null;if(l>0){y=t.createOscillator();let x=t.createGain();y.type="triangle",y.frequency.value=l,x.gain.value=.5,xe(y,x),xe(x,w),y.start(h)}let M=null;if(c>0){M=t.createOscillator();let x=t.createGain();M.frequency.value=c,x.gain.value=f,xe(M,x),x.connect(m.frequency),M.start(h)}let z=!1;return{stop(x=.1){if(z)return;z=!0;let p=t.currentTime;w.gain.cancelScheduledValues(p),w.gain.setTargetAtTime(0,p,Math.max(.005,x/4)),d.stop(p+x+.05),y&&y.stop(p+x+.05),M&&M.stop(p+x+.05)}}}var I2={c:0,d:2,e:4,f:5,g:7,a:9,b:11};function Ad(t){if(typeof t=="number")return t;let e=/^([A-Ga-g])([#b]?)(-?\d)$/.exec(String(t).trim());if(!e)throw new Error(`note "${t}" is not a note (C4, F#3, Bb2 or a MIDI number)`);let n=I2[e[1].toLowerCase()]+(e[2]==="#"?1:e[2]==="b"?-1:0);return(Number(e[3])+1)*12+n}var Td=t=>440*Math.pow(2,(Ad(t)-69)/12);function jr(t,e,n,a,r,s){let o=t.createGain();return o.gain.setValueAtTime(0,e),o.gain.linearRampToValueAtTime(a,e+n),r>n&&o.gain.setValueAtTime(a,e+r),o.gain.setTargetAtTime(0,Math.max(e+n,e+r),s/4),o}function ma(t,e,n,a,r,s,o=0){let i=t.createOscillator();return i.type=n,i.frequency.setValueAtTime(Math.max(1,a),r),o&&i.detune.setValueAtTime(o,r),xe(i,e),i.start(r),i.stop(s),i}var cc={pluck:{len:.3,play(t,e,n,a,r,s){let i=n+r+.18,l=t.createBiquadFilter();l.type="lowpass",l.Q.value=2,l.frequency.setValueAtTime(Math.min(16e3,a*8),n),l.frequency.exponentialRampToValueAtTime(Math.max(80,a*1.5),n+r+.18);let c=jr(t,n,.004,.16*s,.02,r+.18);return xe(l,c),xe(c,e),ma(t,l,"sawtooth",a,n,i+.05),ma(t,l,"triangle",a*2,n,i+.05),r+.18}},bass:{len:.28,play(t,e,n,a,r,s){let i=n+r+.08,l=t.createBiquadFilter();l.type="lowpass",l.Q.value=4,l.frequency.setValueAtTime(Math.min(4e3,a*6),n),l.frequency.exponentialRampToValueAtTime(Math.max(60,a*2),n+Math.min(.2,r));let c=jr(t,n,.006,.22*s,r,.08);return xe(l,c),xe(c,e),ma(t,l,"sawtooth",a,n,i+.05),ma(t,c,"sine",a/2,n,i+.05),r+.08}},lead:{len:.25,play(t,e,n,a,r,s){let i=n+r+.06,l=jr(t,n,.01,.09*s,r,.06);xe(l,e);let c=ma(t,l,"square",a,n,i+.05),f=t.createOscillator(),u=t.createGain();return f.frequency.value=5.5,u.gain.setValueAtTime(0,n),u.gain.linearRampToValueAtTime(a*.012,n+Math.min(.3,r)),xe(f,u),u.connect(c.frequency),f.start(n),f.stop(i+.05),r+.06}},pad:{len:1.2,play(t,e,n,a,r,s){let i=n+r+.6,l=t.createBiquadFilter();l.type="lowpass",l.Q.value=.7,l.frequency.value=Math.min(6e3,a*3);let c=jr(t,n,Math.min(.35,r*.4),.07*s,r,.6);return xe(l,c),xe(c,e),ma(t,l,"sawtooth",a,n,i+.05,-7),ma(t,l,"sawtooth",a,n,i+.05,7),r+.6}},bell:{len:.1,play(t,e,n,a,r,s){let o=1.4+r,i=n+o,l=jr(t,n,.002,.14*s,.002,o);xe(l,e);let c=jr(t,n,.002,.06*s,.002,o*.4);return xe(c,e),ma(t,l,"sine",a,n,i+.05),ma(t,c,"sine",a*2.76,n,i+.05),o}},organ:{len:.4,play(t,e,n,a,r,s){let i=n+r+.05,l=jr(t,n,.01,.08*s,r,.05);return xe(l,e),ma(t,l,"sine",a,n,i+.05),ma(t,l,"sine",a*2,n,i+.05),ma(t,l,"triangle",a/2,n,i+.05),r+.05}},bowed:{len:.6,play(t,e,n,a,r,s){let i=n+r+.16,l=t.createBiquadFilter();l.type="lowpass",l.Q.value=1.2,l.frequency.value=Math.min(9e3,a*5);let c=t.createBiquadFilter();c.type="peaking",c.frequency.value=900,c.Q.value=1.4,c.gain.value=5;let f=jr(t,n,Math.min(.09,r*.3),.1*s,r,.16);xe(l,c),xe(c,f),xe(f,e);let u=ma(t,l,"sawtooth",a,n,i+.05),h=ma(t,l,"sawtooth",a,n,i+.05,4),d=t.createOscillator(),m=t.createGain();return d.frequency.value=5.2,m.gain.setValueAtTime(0,n),m.gain.setValueAtTime(0,n+Math.min(.15,r*.5)),m.gain.linearRampToValueAtTime(a*.009,n+Math.min(.4,r)),xe(d,m),m.connect(u.frequency),m.connect(h.frequency),d.start(n),d.stop(i+.05),Dn(t,f,"bandpass",n,a*3,a*3,1.5,r+.16*.5,.05,Math.min(.08,r*.3)),r+.16}},kick:{len:.25,play(t,e,n,a,r,s){let o=a>0?a:140;return on(t,e,"sine",n,o,o*.32,r,.75*s,.002),Dn(t,e,"lowpass",n,2400,300,.7,.03,.2*s,.001),r}},snare:{len:.16,play(t,e,n,a,r,s){return Dn(t,e,"bandpass",n,2600,1400,.8,r,.45*s,.001,.4),on(t,e,"triangle",n,a>0?a:200,(a>0?a:200)*.7,r*.6,.25*s,.001),r}},clap:{len:.14,play(t,e,n,a,r,s){let o=a>0?a:1500;for(let i=0;i<3;i++)Dn(t,e,"bandpass",n+i*.011,o,o,1.1,.02,.38*s,.001,.13*i);return Dn(t,e,"bandpass",n+.03,o,o*.7,.9,r,.2*s,.002,.5),r+.03}},hat:{len:.05,play(t,e,n,a,r,s){return Dn(t,e,"highpass",n,a>0?a:7e3,a>0?a:7e3,.9,r,.22*s,.001,.7),r}}},O2=Object.freeze(Object.keys(cc));function Sd(t,e,n,a,r={}){let s=cc[n]??cc.pluck,o=Math.max(t.currentTime,r.when??t.currentTime);return s.play(t,e,o,a,Math.max(.01,r.len??s.len),r.gain??1)}var el=Math.PI/2,N2=1.5;function Po(t,e,n,a,r){if(t.setValueAtTime(a,e),n<=0){t.setValueAtTime(r,e);return}let s=r>a;for(let o=1;o<=8;o++){let i=o/8,l=s?Math.sin(i*el):1-Math.cos(i*el);t.linearRampToValueAtTime(a+(r-a)*l,e+n*i)}}function uc(t,e){let n=e,a=e,r=0,s=0;t.value=e;let o={valueAt(i){if(s<=0||i>=r+s)return a;if(i<=r)return n;let l=(i-r)/s,c=a>n?Math.sin(l*el):1-Math.cos(l*el);return n+(a-n)*c},fade(i,l,c){let f=o.valueAt(l);t.cancelScheduledValues(l),Po(t,l,c,f,i),n=f,a=i,r=l,s=c},get target(){return a}};return o}function hc(t,e,n){let a=e&&n.loopEnd&&n.loopEnd>.1&&n.loopEnd<t?n.loopEnd:t,r=e&&n.loopStart&&n.loopStart>0&&n.loopStart<a-.2?n.loopStart:0,s=e?Math.max(0,Math.min(n.xfade||0,(a-r)/3)):0;return{S:r,E:a,X:s}}function nl(t,e,n,a){let r=t.createGain();xe(r,n);let s=uc(r.gain,0),o=a.rate&&a.rate>0?a.rate:1,i=!!a.loop,l=e.duration,c=a.duration&&a.duration>.05&&a.duration<l?a.duration:l,{S:f,E:u,X:h}=hc(c,i,a),d=(u-h)/o,m=(u-h-f)/o,w=h/o,y=[],M=0,z=!1,x=!1,p=0;function b(T,R,_,G){let I=t.createBufferSource(),B=t.createGain();I.buffer=e,I.playbackRate.value=o,xe(I,B),xe(B,r);let H=1/0;i&&h>0?(R?Po(B.gain,T,w,0,1):B.gain.setValueAtTime(1,T),Po(B.gain,T+G,w,1,0),H=T+G+w+.03,I.start(T,_),I.stop(H)):i?(I.loop=!0,I.loopStart=f,I.loopEnd=u,I.start(T,0)):(I.start(T,0),H=T+l/o+.03),y.push({src:I,g:B,end:H})}return{out:r,fader:s,loop:i,period:m,xfade:w,length:c,stream:!1,get stopped(){return x},done(T){return x?y.length===0||T>y[y.length-1].end:!i&&z&&T>y[0].end},start(T,R,_){z||(z=!0,p=T,s.fade(R,T,_),b(T,!1,0,d),M=T+d)},tick(T){if(!(!z||x)){if(i&&h>0)for(M<T&&(M=T+.02);M-T<N2;)b(M,!0,f,m),M+=m;for(;y.length>1&&y[0].end<T;)y.shift().g.disconnect()}},stop(T,R){if(x)return;x=!0,s.fade(0,T,R);let _=T+R+.05;for(let G of y){try{G.src.stop(_)}catch{}G.end=Math.min(G.end,_)}},dispose(){for(let T of y)T.g.disconnect();y.length=0,r.disconnect()},position(T){if(!z)return 0;let R=T-p;return R<d||m<=0?R*o:f+(R-d)%m*o},pause(){},resume(){}}}var al=new WeakMap,dc=new WeakMap;function D2(t){let e=al.get(t),n=e&&e.pop();if(!n){let a=new Audio;a.preload="auto";let r=t.createMediaElementSource(a),s=t.createGain();xe(r,s),n={el:a,src:r,g:s,until:0,resume:!1},dc.set(t,(dc.get(t)||0)+1)}return n.until=0,n.resume=!1,n.g.gain.cancelScheduledValues(t.currentTime),n.g.gain.value=0,n}function P2(t,e){e.el.pause(),e.el.removeAttribute("src");try{e.el.load()}catch{}e.g.disconnect();let n=al.get(t);n||(n=[],al.set(t,n)),n.push(e)}function Ed(t){let e=al.get(t);return{made:dc.get(t)||0,idle:e?e.length:0}}function mc(t,e,n,a){let r=t.createGain();xe(r,n);let s=uc(r.gain,0),o=!!a.loop,i=[],l=0,c=!1,f=!1,u=1/0,h=!1,d=!1,m=!1,w=!1,y=!1,M=null;function z(){let B=D2(t);return B.el.src=e,xe(B.g,r),i.push(B),B}function x(B,H){try{Math.abs(B.el.currentTime-H)>.01&&(B.el.currentTime=H)}catch{}let Z=B.el.play();Z&&typeof Z.catch=="function"&&Z.catch(J=>{J&&J.name==="NotAllowedError"&&!m&&!y&&(y=!0,a.onBlocked&&a.onBlocked())})}let p=z(),b=()=>{},g=new Promise(B=>{let H=!1,Z=W=>{H||(H=!0,clearTimeout(q),p.el.removeEventListener("canplay",J),p.el.removeEventListener("error",V),w=!W,B(W))};b=Z;let J=()=>Z(!0),V=()=>Z(!1);p.el.addEventListener("canplay",J),p.el.addEventListener("error",V);let q=setTimeout(()=>Z(!p.el.error),a.timeout||6e3);p.el.readyState>=3&&Z(!0)}),T=()=>a.duration&&a.duration>.05?a.duration:Number.isFinite(p.el.duration)?p.el.duration:0,R=null,_=()=>{if(R)return R;let B=T(),H=hc(B,o,a);return o&&H.X<.05&&(H.X=Math.min(.05,H.E/3)),B>0&&(R=H),H};function G(B){if(d=!1,f||h||m)return;let{S:H,X:Z}=_(),J=i[l],V=i[1-l]||z();V.until=0,x(V,H),V.g.gain.cancelScheduledValues(B),J.g.gain.cancelScheduledValues(B),Po(V.g.gain,B,Z,0,1),Po(J.g.gain,B,Z,1,0),J.until=B+Z+.15,l=i.indexOf(V),I.loops++}let I={out:r,fader:s,loop:o,stream:!0,ready:g,get failed(){return w},loops:0,get stopped(){return f},get elements(){return i.length},done(B){return f?B>u:!o&&c&&p.el.ended},start(B,H,Z){if(!(c||m)&&(c=!0,s.fade(H,B,Z),p.g.gain.setValueAtTime(1,t.currentTime),x(p,0),o)){let J=z(),{S:V}=_();if(V>0)try{J.el.currentTime=V}catch{}}},tick(B){if(!c||f||h||m)return;let H=_();for(let V=0;V<i.length;V++){let q=i[V];if(q.until&&B>q.until){q.until=0,q.el.pause();try{q.el.currentTime=H.S}catch{}}}if(!o||d||H.E<=0)return;let Z=i[l],J=H.E-H.X-Z.el.currentTime;Z.el.ended||J<=.02?G(B):J<.3&&(d=!0,M=setTimeout(()=>{M=null,G(t.currentTime)},J*1e3))},stop(B,H){f||(f=!0,M&&(clearTimeout(M),M=null),s.fade(0,B,H),u=B+H+.1)},dispose(){if(!m){m=!0,f=!0,M&&(clearTimeout(M),M=null),b(!1);for(let B of i)P2(t,B);i.length=0,r.disconnect()}},position(){return c&&i[l]?i[l].el.currentTime:0},pause(){if(!(h||m)){h=!0,M&&(clearTimeout(M),M=null,d=!1);for(let B of i)B.resume=!B.el.paused,B.resume&&B.el.pause()}},resume(){if(!(!h||m)){h=!1;for(let B of i){if(!B.resume)continue;B.resume=!1;let H=B.el.play();H&&typeof H.catch=="function"&&H.catch(()=>{})}}}};return I}var C2=new Set(["play","stinger","duck","stopv","note"]);async function rl(t,e){let n=globalThis.OfflineAudioContext;if(typeof n!="function")throw new Error("renderAudioTrace: no OfflineAudioContext (browser only)");let a=e.sampleRate??44100,r=e.from??0,s=Math.max(.05,e.seconds),o=Math.ceil(s*a),i=new n(e.channels??2,o,a),l=sl({context:i,manifest:e.manifestUrl?void 0:e.manifest??{},manifestUrl:e.manifestUrl||void 0,storageKey:null,seed:e.seed,pauseWhenHidden:!1});if(e.volumes)for(let[x,p]of Object.entries(e.volumes))l.setVolume(x,p);await l.unlock(),await l.preloadAsync();let c=128/a,f=new Map;for(let x of t){let p=x.t-r;if(p<0){if(C2.has(x.op)&&p<-.25)continue;p=0}if(p>=s)continue;let b=Math.floor(p/c+1e-6),g=f.get(b);g||(g=[],f.set(b,g)),g.push(x)}let u=Math.max(c,e.tickEvery??.1);for(let x=u;x<s;x+=u){let p=Math.floor(x/c+1e-6);f.has(p)||f.set(p,[])}let h=new Map,d=new Map,m=x=>{let p=x.id;switch(x.op){case"play":{let b=l.play(p,x.o);b&&x.h!==void 0&&d.set(x.h,b);break}case"stopv":l.stop(d.get(x.h)??0,x.a);break;case"loop":h.set(x.h,l.loop(p,x.o));break;case"hstop":h.get(x.h)?.stop(x.a);break;case"hgain":h.get(x.h)?.setGain(x.a,x.b);break;case"hpos":h.get(x.h)?.setPosition(x.a,x.b);break;case"music":p===null?l.stopMusic(x.a):l.playMusic(p,{fade:x.a});break;case"amb":l.playAmbience(p,{fade:x.a});break;case"scene":l.setScene(p,{fade:x.a});break;case"stinger":l.stinger(p,x.o);break;case"note":l.note(p,x.a,x.o);break;case"duck":l.duck(x.a,x.b,x.c,x.d);break;case"lowpass":l.setLowpass(x.a,x.b);break;case"volume":l.setVolume(p,x.a);break;case"muted":l.setMuted(x.a);break;case"listener":l.setListener(x.a,x.b);break;default:break}},w=async()=>{for(let x=0;x<200&&l.stats().queued>0;x++)await new Promise(p=>setTimeout(p,10))},y=[...f.keys()].sort((x,p)=>x-p),M=f.get(0);if(M){for(let x of M)m(x);l.update(),await w()}for(let x of y){if(x===0)continue;let p=f.get(x);i.suspend(x*c).then(async()=>{for(let b of p)m(b);l.update(),await w(),i.resume()})}let z=await i.startRendering();return l.dispose(),z}async function pc(t,e){let n=e.sampleRate??44100,a=e.from??0,r=Math.max(.05,e.seconds),s=Math.max(0,e.pre??2),o=t.loop>0?r/t.loop:0,i=o>0&&Math.abs(o-Math.round(o))<1e-6,l=i?Math.min(e.xfade??.5,r/4):0,c=a-s,f=a+r+l,u=t.events(c,f,c),h=await rl(u,{from:0,seconds:f-c,sampleRate:n,manifest:e.manifest,manifestUrl:e.manifestUrl,volumes:e.volumes,seed:e.seed}),d=Math.round(s*n),m=Math.round(r*n),w=Math.round(l*n),y=[];for(let z=0;z<h.numberOfChannels;z++){let x=h.getChannelData(z),p=new Float32Array(m);p.set(x.subarray(d,d+m));for(let b=0;b<w;b++){let g=b/w;p[b]=x[d+b]*g+x[d+m+b]*(1-g)}y.push(p)}return{buffer:{sampleRate:n,numberOfChannels:y.length,length:m,getChannelData:z=>y[z]},seamless:i,xfade:l,events:u.length}}function ol(t){let e=t.numberOfChannels,n=t.length,a=t.sampleRate,r=44+n*e*2,s=new Uint8Array(r),o=new DataView(s.buffer),i=(f,u)=>{for(let h=0;h<u.length;h++)s[f+h]=u.charCodeAt(h)};i(0,"RIFF"),o.setUint32(4,r-8,!0),i(8,"WAVE"),i(12,"fmt "),o.setUint32(16,16,!0),o.setUint16(20,1,!0),o.setUint16(22,e,!0),o.setUint32(24,a,!0),o.setUint32(28,a*e*2,!0),o.setUint16(32,e*2,!0),o.setUint16(34,16,!0),i(36,"data"),o.setUint32(40,n*e*2,!0);let l=[];for(let f=0;f<e;f++)l.push(t.getChannelData(f));let c=44;for(let f=0;f<n;f++)for(let u=0;u<e;u++){let h=Math.max(-1,Math.min(1,l[u][f]));o.setInt16(c,h<0?Math.round(h*32768):Math.round(h*32767),!0),c+=2}return s}function il(t){let e=0,n=0,a=0;for(let r=0;r<t.numberOfChannels;r++){let s=t.getChannelData(r);for(let o=0;o<s.length;o++){let i=Math.abs(s[o]);i>e&&(e=i),n+=i*i,a++}}return{peakDb:e>0?20*Math.log10(e):-1/0,rmsDb:n>0?10*Math.log10(n/a):-1/0}}var AS=1/60;var xc=Object.freeze(["master","music","ambience","sfx","ui"]),U2=Object.freeze({master:1,music:.8,ambience:.8,sfx:1,ui:.9}),ll=24,B2=6,cl=8,j2=12,X2=.5,q2=340,yc=150,zd=780,Gi=Object.freeze({off:2e4,pause:900,underwater:520}),G2=Object.freeze({music:2,ambience:2}),$2=16,Fd=.15,W2=8,Ld=2,H2=Object.freeze(["jump","land","land_*","step*","hit","hit_*","hurt","pickup","ui_*"]),V2=()=>({music:{},ambience:{},sfx:{},scenes:{}}),Rd=Object.freeze({id:"",playing:!1,pending:!1,stop(){},setPosition(){},setGain(){}}),Id=32,Y2=Object.freeze(["x","y","gain","pitch","pan","delay","bus","fadeIn","fade","duck","len"]);function sl(t={}){let e=typeof window<"u"?window:null,n=!!t.context,a=e?e.AudioContext||e.webkitAudioContext:void 0,r=e&&e.location?e.location.search:"",s=!n&&/[?&]mute=1(&|$)/.test(r)||t.muted===!0,o=(n||!!a)&&!s,i=o&&!n&&t.stream!==!1&&!/[?&]audiostream=0(&|$)/.test(r)&&!!e&&typeof e.Audio=="function"&&!!a&&typeof a.prototype.createMediaElementSource=="function",l=t.storageKey===void 0?"pixelcore.audio":t.storageKey,c=new Map,f=new Int16Array(cl+1);for(let[S,D]of Object.entries(t.voiceBudgets??{})){if(c.size>=cl)break;c.set(S,c.size+1),f[c.size]=Math.max(1,D|0)}let u=new Int16Array(cl+1),h=new Array(cl+1).fill(null),d=za(t.seed===void 0?658704:t.seed),m=(t.sfxCapMB===void 0?$2:t.sfxCapMB)*1048576,w=Object.assign({},U2),y=!1;try{if(l&&e&&e.localStorage){let S=JSON.parse(e.localStorage.getItem(l)||"null");if(S&&typeof S=="object"){for(let D of xc)typeof S[D]=="number"&&(w[D]=Math.min(1,Math.max(0,S[D])));y=!!S.muted}}}catch{}let M=t.manifest?Nd(t.manifest).manifest:V2(),z="",x=!!t.manifest,p=null,b,g={},T=null,R=null,_=1,G=null,I=!1,B=null,H=0,Z=0,J=0,V=t.trace===!0||/[?&]audiotrace=1(&|$)/.test(r),q=0,W=0,v=[],A=()=>p?p.currentTime:0;function E(S,D,it,yt,gt,Ft,re,ie){let le={t:A(),op:S,id:D};if(it){let en={};for(let ln of Y2)it[ln]!==void 0&&(en[ln]=it[ln]);le.o=en}yt!==void 0&&(le.h=yt),gt!==void 0&&(le.a=gt),Ft!==void 0&&(le.b=Ft),re!==void 0&&(le.c=re),ie!==void 0&&(le.d=ie),v.push(le)}function L(S,D){return{id:D,playing:!1,pending:!1,stop(it=.12){V&&!q&&E("hstop",null,null,S,it)},setPosition(it,yt){V&&!q&&E("hpos",null,null,S,it,yt)},setGain(it,yt=.05){V&&!q&&E("hgain",null,null,S,it,yt)}}}let X=new Map,j=[],P=0,Y=0,k=0,F=1,O=5,$=null,rt=0,Mt=0,St=0,Nt=0,It=[],At=[],tt=[];function zt(S){return/^([a-z]+:)?\/\//i.test(S)||S.startsWith("/")||S.startsWith("data:")||S.startsWith("mem:")?S:z+S}function at(S,D){let it=X.get(S);return it||(it={url:S,kind:D,data:null,buffer:null,fetching:null,decoding:null,failed:!1,used:0,pins:0,bytes:0,core:!1,set:0,hz:0},X.set(S,it)),it}function dt(S){if(S.data)return Promise.resolve(S.data);if(S.failed||typeof fetch!="function")return Promise.resolve(null);if(!S.fetching){let D=typeof performance<"u"?performance.now():0;S.fetching=fetch(S.url).then(it=>it.ok?it.arrayBuffer():null).then(it=>(S.fetching=null,!it||it.byteLength===0?(S.failed=!0,null):(D&&(O+=(performance.now()-D-O)*.25),S.data=it,it)),()=>(S.fetching=null,S.failed=!0,null))}return S.fetching}function vt(S=0){if(n)return p;if(b===void 0){b=null;try{let D=e?e.OfflineAudioContext||e.webkitOfflineAudioContext:void 0;D&&o&&(b=new D(1,1,44100))}catch{b=null}}if(S>0&&S!==44100&&b){let D=kt.get(S);if(D===void 0){D=null;try{D=new b.constructor(1,1,S)}catch{D=null}kt.set(S,D)}if(D)return D}return b||p}let kt=new Map;function $t(S){if(S.used=++J,S.buffer)return Promise.resolve(S.buffer);let D=vt(S.hz);return S.failed||!D?Promise.resolve(null):(S.decoding||(S.decoding=dt(S).then(it=>it?D.decodeAudioData(it.slice(0)).then(yt=>yt,()=>(S.failed=!0,null)):null).then(it=>(S.decoding=null,it&&(S.buffer=it,S.kind==="sfx"?(S.bytes=it.length*it.numberOfChannels*4,Y+=S.bytes,Gt(S)):xt(S.kind)),it))),S.decoding)}function xt(S){if(S==="sfx")return;let D=G2[S];for(;;){let it=0,yt=null;for(let gt of X.values())gt.kind!==S||!gt.buffer||(it++,gt.pins===0&&(!yt||gt.used<yt.used)&&(yt=gt));if(it<=D||!yt)return;yt.buffer=null}}function Gt(S){for(;Y>m;){let D=null,it=!0;for(let yt of X.values()){if(yt.kind!=="sfx"||!yt.buffer||yt.bytes===0||yt.pins>0||yt.core||yt===S)continue;let gt=yt.set===F;(!D||it&&!gt||gt===it&&yt.used<D.used)&&(D=yt,it=gt)}if(!D)return;D.buffer=null,Y-=D.bytes,D.bytes=0,k++}}function K(){for(;P<3&&j.length;){let S=j.shift(),D=X.get(S.url);if(!D||D.buffer||D.failed)continue;P++,(S.decode&&D.kind==="sfx"&&vt()?$t(D):dt(D)).then(()=>{P--,K()})}}function lt(S,D,it=!0){let yt=at(S,D);if(yt.buffer||yt.failed||yt.data&&(D!=="sfx"||!it))return;let gt=j.find(Ft=>Ft.url===S);gt?gt.decode=gt.decode||it:j.push({url:S,decode:it}),K()}let ht=[],ct=[],ot=new Map,ft=0,mt=new Float64Array(Id),wt=0,jt=0;function nt(S,D,it,yt){for(let gt=0;gt<it;gt++){let Ft=S.createGain(),re=typeof S.createStereoPanner=="function"?S.createStereoPanner():null;re?(xe(Ft,re),xe(re,D)):xe(Ft,D),yt.push({gain:Ft,pan:re,src:null,id:"",start:0,end:0,gen:0,wait:-1,cat:0})}}function Pt(){let S=p,D=S.createDynamicsCompressor();D.threshold.value=-6,D.knee.value=6,D.ratio.value=12,D.attack.value=.003,D.release.value=.15,xe(D,S.destination);for(let it of xc)g[it]=S.createGain();xe(g.master,D),G=S.createBiquadFilter(),G.type="lowpass",G.frequency.value=Gi.off,G.Q.value=.7,xe(G,g.master),xe(g.music,G),xe(g.ambience,G),xe(g.sfx,g.master),xe(g.ui,g.master),T=S.createGain(),xe(T,g.music),R=S.createGain(),xe(R,g.ambience),nt(S,g.sfx,ll,ht),nt(S,g.ui,B2,ct),N(0)}function N(S){if(!p)return;let D=p.currentTime;for(let it of xc){let yt=it==="master"&&y?0:w[it];S<=0?g[it].gain.value=yt:g[it].gain.setTargetAtTime(yt,D,S)}}function U(){try{l&&e&&e.localStorage&&e.localStorage.setItem(l,JSON.stringify(Object.assign({muted:y},w)))}catch{}}function ut(){return p||!o||(p=t.context||new a({latencyHint:"interactive"}),Pt()),p}let Dt=()=>!!p&&(n||p.state==="running");function Et(S){let D=null,it=[],yt=null,gt=null,Ft=1.5,re=0,ie=null,le=Kt=>M[S][Kt],en=()=>S==="music"?T:R,ln=Kt=>({loop:Kt.loop!==!1,xfade:Kt.loopXfade||0,duration:Kt.duration,loopStart:Kt.loopStart,loopEnd:Kt.loopEnd,onBlocked:Mn});function Mn(){i=!1,yt&&(yt.looper.dispose(),yt=null),D&&D.looper.stream&&(D.looper.dispose(),D=null),ie=null,We()}let Sr=(Kt,Ne)=>{let Ze=X.get(zt(Ne.file));return i&&!!p&&!(Ze&&Ze.buffer)&&Kt!==""};function We(){if(!Dt()||!x)return;let Kt=p;if(D&&D.id===gt)return;if(!gt){sa(Kt.currentTime,Ft);return}let Ne=gt,Ze=le(Ne);if(!Ze){sa(Kt.currentTime,Ft);return}if(ie===Ne)return;ie=Ne;let Ia=++re,ea=Ze.gain===void 0?1:Ze.gain;if(Sr(Ne,Ze)){let He;yt&&yt.id===Ne?(He=yt.looper,yt=null):He=mc(Kt,zt(Ze.file),en(),ln(Ze)),He.ready.then(Tn=>{if(ie===Ne&&(ie=null),Ia!==re||gt!==Ne||!p){He.dispose();return}let Hn=p.currentTime,Ta=!!D;if(sa(Hn,Ft),!Tn){He.dispose();return}He.start(Hn+.02,ea,Ta?Ft:Math.min(Ft,.8)),D={id:Ne,looper:He,entry:null}});return}let hn=at(zt(Ze.file),S);hn.pins++,$t(hn).then(He=>{if(hn.pins--,ie===Ne&&(ie=null),Ia!==re||gt!==Ne||!p)return;let Tn=p.currentTime,Hn=!!D;if(sa(Tn,Ft),!He)return;let Ta=nl(p,He,en(),ln(Ze));hn.pins++,Ta.start(Tn+.02,ea,Hn?Ft:Math.min(Ft,.8)),D={id:Ne,looper:Ta,entry:hn}})}function sa(Kt,Ne){D&&(D.looper.stop(Kt,Ne),it.push(D),D=null)}return{get id(){return D?D.id:null},get want(){return gt},get streamed(){return!!D&&D.looper.stream},get elements(){let Kt=yt?yt.looper.elements:0;D&&D.looper.stream&&(Kt+=D.looper.elements);for(let Ne of it)Ne.looper.stream&&(Kt+=Ne.looper.elements);return Kt},get loops(){return D&&D.looper.stream?D.looper.loops:0},set(Kt,Ne){gt=Kt,Ft=Ne,We()},apply:We,warm(Kt){if(!Kt||!Dt()||D&&D.id===Kt||ie===Kt||yt&&yt.id===Kt)return;let Ne=le(Kt);!Ne||!Sr(Kt,Ne)||(yt&&yt.looper.dispose(),yt={id:Kt,looper:mc(p,zt(Ne.file),en(),ln(Ne))})},tick(Kt){D&&D.looper.tick(Kt);for(let Ne=it.length-1;Ne>=0;Ne--){let Ze=it[Ne];Ze.looper.done(Kt)&&(Ze.looper.dispose(),Ze.entry&&Ze.entry.pins--,it.splice(Ne,1),xt(S))}},position(Kt){return D?D.looper.position(Kt):0},hold(Kt){D&&(Kt?D.looper.pause():D.looper.resume());for(let Ne of it)Kt?Ne.looper.pause():Ne.looper.resume()},dispose(){D&&D.looper.dispose();for(let Kt of it)Kt.looper.dispose();yt&&yt.looper.dispose(),D=null,yt=null,it.length=0}}}let _t=Et("music"),Lt=Et("ambience"),Rt=null,Bt=2;function qt(S){let D=ot.get(S);return D||(D={last:-1,variant:-1,urls:null,tokens:1e3,tAt:0,loud:0,loudAt:-1,calls:0,starts:0,limited:0},ot.set(S,D)),D}function Qt(S){let D=qt(S);if(D.urls)return D.urls;let it=M.sfx[S];if(!it||!it.files||!it.files.length)return null;if(D.urls=it.files.map(zt),it.hz)for(let yt of D.urls)at(yt,"sfx").hz=it.hz;return D.urls}function te(S){if(M.sfx[S]||!M.aliases)return S;let D=M.aliases[S];return D===void 0?S:D}let se=null;function ne(S){if(!se){se=new Map;let it=M.sets;if(it)for(let yt of Object.keys(it)){if(yt==="core"||yt==="common")continue;let gt=Vt(it[yt]);for(let Ft of gt)se.has(Ft)||se.set(Ft,gt)}}let D=se.get(S);if(!(!D||t.preloadSfx===!1))for(let it=0;it<D.length;it++)he(D[it],!0,!0)}function Vt(S){let D=[];if(!S)return D;let it=Object.keys(M.sfx);for(let yt of S)if(yt.startsWith("set:")){let gt=M.sets&&M.sets[yt.slice(4)];if(gt&&yt!=="set:core"&&yt!=="set:common")for(let Ft of Vt(gt.filter(re=>!re.startsWith("set:"))))D.includes(Ft)||D.push(Ft)}else if(yt.startsWith("category:")){let gt=yt.slice(9);for(let Ft of it)M.sfx[Ft].category===gt&&!D.includes(Ft)&&D.push(Ft)}else if(yt.endsWith("*")){let gt=yt.slice(0,-1);for(let Ft of it)Ft.startsWith(gt)&&!D.includes(Ft)&&D.push(Ft)}else M.sfx[yt]&&!D.includes(yt)&&D.push(yt);return D}function we(){if(!(!o||t.preloadSfx===!1||!x))for(let S of Vt(M.sets&&M.sets.core||H2)){let D=Qt(S);if(D)for(let it of D)at(it,"sfx").core=!0,lt(it,"sfx")}}function be(S,D){let it=b?44100:p?p.sampleRate:44100,yt=0;for(let gt of X.values())(gt.core||gt.pins>0)&&(yt+=gt.bytes);for(let gt of S){let Ft=Qt(gt),re=M.sfx[gt];if(Ft){if(Ot(re)){D&&he(gt,!0,!1);continue}for(let ie=0;ie<Ft.length;ie++){let le=at(Ft[ie],"sfx");D&&(le.set=F),!le.core&&(yt+=le.bytes||(re.durations&&re.durations[ie]?re.durations[ie]:1)*(re.hz||it)*4,lt(Ft[ie],"sfx",D&&yt<=m))}}}}function ve(S){let D=M.scenes[S];return Vt(M.sets&&M.sets.common).concat(Vt(D&&D.sfx)).filter((it,yt,gt)=>gt.indexOf(it)===yt)}function Ee(S){if(!o||t.preloadSfx===!1||!x)return;F++,be(ve(S),!0);let D=M.sets;if(D)for(let it of Object.keys(D))it!=="core"&&it!=="common"&&be(Vt(D[it]),!1);Gt(null)}function Ge(S,D){let it=S-H,yt=D-Z;Ae=it/q2,Ae<-1?Ae=-1:Ae>1&&(Ae=1);let gt=Math.sqrt(it*it+yt*yt);if(gt<=yc)me=1;else if(gt>=zd)me=0;else{let Ft=1-(gt-yc)/(zd-yc);me=Ft*Ft}}let Ae=0,me=1;function Ce(S,D,it,yt,gt){let Ft=null,re=null,ie=null,le=null,en=0;u.fill(0),h.fill(null);for(let ln=0;ln<S.length;ln++){let Mn=S[ln];if(Mn.end<=yt){Ft||(Ft=Mn);continue}(!ie||Mn.start<ie.start)&&(ie=Mn),Mn.id===D&&(en++,(!re||Mn.start<re.start)&&(re=Mn)),Mn.cat>0&&Mn.id!==""&&(u[Mn.cat]++,(!h[Mn.cat]||Mn.start<h[Mn.cat].start)&&(h[Mn.cat]=Mn),(!le||Mn.start<le.start)&&(le=Mn))}if(en>=it&&re&&(re.cat>0&&(u[re.cat]--,h[re.cat]===re&&(h[re.cat]=null)),re===le&&(le=null),Re(re,yt)),gt>0&&u[gt]>=f[gt]&&h[gt]){let ln=h[gt];ln===le&&(le=null),Re(ln,yt)}if(!Ft&&ie){let ln=le||ie;if(Re(ln,yt),ln.src)try{ln.src.stop(yt)}catch{}Ft=ln}return Ft}function Re(S,D){if(S.gain.gain.cancelScheduledValues(D),S.gain.gain.setTargetAtTime(0,D,.006),S.src)try{S.src.stop(D+.04)}catch{}S.end=D+.04,S.wait=-1,S.id=""}function Ht(S,D,it,yt){let Ft=p.createBufferSource();Ft.buffer=D,Ft.playbackRate.value=yt,xe(Ft,S.gain),Ft.start(it),S.src=Ft,S.end=it+D.duration/yt+.02}let Le=(S,D)=>{S.length<40&&!S.includes(D)&&S.push(D)},et=new Map,Ot=S=>!!S&&S.stream===!0&&i&&!!p;function Wt(S,D){let it=et.get(S);if(!it){let yt=p,gt=new Audio;gt.preload="auto",gt.preservesPitch=!1,gt.src=zt(D.files[0]);let Ft=yt.createMediaElementSource(gt),re=yt.createGain(),ie=typeof yt.createStereoPanner=="function"?yt.createStereoPanner():null;xe(Ft,re),ie?(xe(re,ie),xe(ie,g.sfx)):xe(re,g.sfx),it={el:gt,src:Ft,g:re,pan:ie},et.set(S,it)}return it}function Zt(S,D,it,yt,gt,Ft){let re=Wt(S,D);re.g.gain.cancelScheduledValues(Ft),re.g.gain.setValueAtTime(it,Ft),re.pan&&re.pan.pan.setValueAtTime(yt,Ft);try{re.el.currentTime=0}catch{}re.el.playbackRate=gt;let ie=re.el.play();ie&&typeof ie.catch=="function"&&ie.catch(le=>{if(!le||le.name==="AbortError")return;D.stream=!1,Jt++;let en=ot.get(S);en&&(en.last=-1,en.tokens+=1),fl.gain=it/(D.gain!==void 0?D.gain:1),fl.pan=yt,fl.pitch=gt,ue(S,fl)})}let Jt=0;function he(S,D,it){let yt=M.sfx[S];if(Ot(yt)){D&&Dt()&&Wt(S,yt);return}let gt=Qt(S);if(gt)for(let Ft=0;Ft<gt.length;Ft++)it&&(at(gt[Ft],"sfx").set=F),lt(gt[Ft],"sfx",D)}function ue(S,D){let it=++W;V&&!q&&E("play",S,D,it);let yt=Yt(S,D);return yt&&V&&ye.set(yt,it),yt}let ye=new Map;function Yt(S,D){if(!Dt())return 0;let it=p,yt=it.currentTime;M.sfx[S]===void 0&&(S=te(S));let gt=M.sfx[S],Ft=qt(S);Ft.calls++;let re=gt&&gt.cooldown!==void 0?gt.cooldown:.02;if(yt-Ft.last<re)return Ft.limited++,ft++,0;let ie=D&&D.pan!==void 0?D.pan:0,le=1;if(D&&D.x!==void 0&&D.y!==void 0&&(Ge(D.x,D.y),ie=Ae,le=me,le<=.002))return 0;let en=gt&&gt.rate!==void 0?gt.rate:j2;if(en>0){let hn=gt&&gt.burst!==void 0?gt.burst:en<6?2:3,He=Ft.tokens+(yt-Ft.tAt)*en;He>hn&&(He=hn);let Tn=(D&&D.gain!==void 0?D.gain:1)*le;if(yt-Ft.loudAt>.6&&(Ft.loud=0),Ft.tokens=He,Ft.tAt=yt,He<1||He<2&&Tn<Ft.loud*X2)return Ft.limited++,ft++,0;Ft.tokens=He-1,Tn>=Ft.loud&&(Ft.loud=Tn,Ft.loudAt=yt)}if(Ot(gt)){Ft.last=yt,Ft.starts++;let hn=(gt.gain!==void 0?gt.gain:1)*(D&&D.gain!==void 0?D.gain:1)*le,He=D&&D.pitch!==void 0?D.pitch:1;return gt.pitchVar&&(He*=1+(d()*2-1)*gt.pitchVar),hn*=1+(d()*2-1)*(gt.gainVar!==void 0?gt.gainVar:.05),Zt(S,gt,hn,ie,He,yt),0}let Mn=D&&D.bus==="ui"||gt&&gt.bus==="ui"||(!D||!D.bus)&&S.startsWith("ui_")?ct:ht,Sr=gt&&gt.category?c.get(gt.category)??0:0,We=Ce(Mn,S,gt&&gt.max!==void 0?gt.max:3,yt,Sr);if(!We)return 0;Ft.last=yt,Ft.starts++;let sa=yt+(D&&D.delay?D.delay:0),Kt=(gt&&gt.gain!==void 0?gt.gain:1)*(D&&D.gain!==void 0?D.gain:1)*le,Ne=D&&D.pitch!==void 0?D.pitch:1;gt&&gt.pitchVar&&(Ne*=1+(d()*2-1)*gt.pitchVar),Kt*=1+(d()*2-1)*(gt&&gt.gainVar!==void 0?gt.gainVar:.05);let Ze=null,Ia=null,ea=Qt(S);if(ea){let hn=ea.length===1?0:Math.floor(d()*ea.length);ea.length>1&&hn===Ft.variant&&(hn=(hn+1)%ea.length);let He=at(ea[hn],"sfx");if(He.buffer)Ze=He.buffer,He.used=++J;else if(!He.failed){for(let Hn=0;Hn<ea.length&&!Ze;Hn++){let Ta=X.get(ea[Hn]);Ta&&Ta.buffer&&(Ze=Ta.buffer,Ta.used=++J,hn=Hn)}ne(S);let Tn=$t(He);!Ze&&!n&&(He.data||O<60)&&(Ia=Tn)}Ft.variant=hn,gt.gains&&gt.gains[hn]!==void 0&&(Kt*=gt.gains[hn])}else gt||Le(It,S);if(We.gen++,We.id=S,We.start=yt,We.wait=-1,We.cat=Sr,We.gain.gain.cancelScheduledValues(yt),We.gain.gain.setValueAtTime(Kt,yt),We.pan&&We.pan.pan.setValueAtTime(ie,yt),Ze)Ht(We,Ze,sa,Ne);else if(Ia){let hn=We.gen;We.src=null,We.wait=hn,We.end=sa+Fd+.05,rt++,Le(At,S),Ia.then(He=>{if(!p||We.wait!==hn||We.gen!==hn)return;We.wait=-1;let Tn=p.currentTime,Hn=Tn-yt;He&&Hn<=Fd?(Ht(We,He,Math.max(sa,Tn),Ne),Hn*1e3>Mt&&(Mt=Hn*1e3)):He?(Nt++,We.end=Tn):(St++,Le(tt,S),We.end=Tn+tl(p,We.gain,S,{pitch:Ne,when:Math.max(sa,Tn)})+.03)})}else We.src=null,St++,Le(tt,S),We.end=sa+tl(it,We.gain,S,{pitch:Ne,when:sa})+.03;return((Mn===ct?ll:0)+Mn.indexOf(We)+1)*65536+(We.gen&65535)}function $e(S,D=.03){if(V&&!q&&S&&E("stopv",null,null,ye.get(S)??0,D),!p||!S)return;let it=Math.floor(S/65536)-1,yt=S&65535,gt=it<ll?ht[it]:ct[it-ll];if(!gt||(gt.gen&65535)!==yt)return;let Ft=p.currentTime;if(!(gt.end<=Ft)){if(gt.wait=-1,gt.gain.gain.cancelScheduledValues(Ft),gt.gain.gain.setTargetAtTime(0,Ft,Math.max(.004,D/4)),gt.src)try{gt.src.stop(Ft+D+.02)}catch{}gt.end=Ft+D+.02}}let ce=[];function mn(S){let D=0;for(let it=0;it<ce.length;it++)ce[it].id===S&&ce[it].playing&&D++;return D>Ld?Math.sqrt(Ld/D):1}function Be(S,D){if(!S._node||!p)return;let it=0,yt=1;S._pos&&(Ge(S._x,S._y),it=Ae,yt=me);let gt=p.currentTime;S._node.gain.setTargetAtTime(S._base*S._gain*yt*mn(S.id),gt,D),S._pan&&S._pan.pan.setTargetAtTime(it,gt,D)}function oe(S){for(let D=0;D<ce.length;D++)ce[D].id===S&&ce[D].playing&&Be(ce[D],.05)}function Ut(S,D){let it=++W;if(V&&!q&&E("loop",S,D,it),!o)return V?L(it,S):Rd;x&&M.sfx[S]===void 0&&(S=te(S));let yt=M.sfx[S],gt=0;for(let re=0;re<ce.length;re++)ce[re].id===S&&ce[re].playing&&gt++;if(gt>=(yt&&yt.maxLoops!==void 0?yt.maxLoops:W2))return V?L(it,S):Rd;let Ft={id:S,playing:!0,pending:!0,_x:D&&D.x!==void 0?D.x:0,_y:D&&D.y!==void 0?D.y:0,_pos:!!(D&&D.x!==void 0&&D.y!==void 0),_gain:D&&D.gain!==void 0?D.gain:1,_base:1,_pitch:D&&D.pitch!==void 0?D.pitch:1,_fadeIn:D&&D.fadeIn!==void 0?D.fadeIn:.08,_node:null,_pan:null,_looper:null,_synth:null,_stopAt:1/0,_serial:it,stop(re=.12){if(V&&!q&&E("hstop",null,null,it,re),!Ft.playing)return;if(Ft.playing=!1,!p||!Ft._node){Ft._stopAt=-1;return}let ie=p.currentTime;Ft._looper&&Ft._looper.stop(ie,re),Ft._synth&&Ft._synth.stop(re),Ft._stopAt=ie+re+.1,oe(Ft.id)},setPosition(re,ie){V&&!q&&E("hpos",null,null,it,re,ie),Ft._x=re,Ft._y=ie,Ft._pos=!0,Be(Ft,.03)},setGain(re,ie=.05){V&&!q&&E("hgain",null,null,it,re,ie),Ft._gain=re,Be(Ft,Math.max(.005,ie/3))}};return ce.push(Ft),Dt()&&Te(Ft),Ft}function Te(S){let D=p;M.sfx[S.id]===void 0&&(S.id=te(S.id));let it=S.id,yt=M.sfx[it];S.pending=!1,S._base=yt&&yt.gain!==void 0?yt.gain:1;let gt=D.createGain(),Ft=typeof D.createStereoPanner=="function"?D.createStereoPanner():null;Ft?(xe(gt,Ft),xe(Ft,g.sfx)):xe(gt,g.sfx),S._node=gt,S._pan=Ft,gt.gain.value=0,Be(S,.005),mn(it)<1&&oe(it);let re=Qt(it),ie=le=>{if(!(!S.playing||!p||!S._node))if(le){let en=yt&&yt.loopXfade!==void 0?yt.loopXfade:0;S._looper=nl(p,le,S._node,{loop:!0,xfade:en,rate:S._pitch}),S._looper.start(p.currentTime+.01,1,S._fadeIn)}else yt||Le(It,it),St++,Le(tt,it),S._synth=kd(p,S._node,it,{gain:1})};if(re){let le=at(re[0],"sfx");le.buffer?(le.used=++J,ie(le.buffer)):(ne(it),$t(le).then(ie))}else ie(null)}let ae=new Map,sn=new Map;function An(S,D){let it=sn.get(S);if(!it){let yt=p,gt=new Audio;gt.preload="auto",gt.src=zt(D.file);let Ft=yt.createMediaElementSource(gt),re=yt.createGain();xe(Ft,re),xe(re,g.music),it={el:gt,src:Ft,g:re},sn.set(S,it)}return it}function Pn(){if(!(!i||!Dt()||!x))for(let S of Object.keys(M.music)){let D=M.music[S];D.loop===!1&&An(S,D)}}function $n(){if(!p)return;let S=p.currentTime;_t.tick(S),Lt.tick(S);let D=_t.want,it=D?M.music[D]:void 0,yt=it&&it.duckAmbience!==void 0?it.duckAmbience:1;yt!==_&&R&&(R.gain.cancelScheduledValues(S),R.gain.setTargetAtTime(yt,S,yt<_?.2:.5),_=yt);for(let gt=ce.length-1;gt>=0;gt--){let Ft=ce[gt];Ft._looper&&Ft._looper.tick(S),S>Ft._stopAt&&(Ft._looper&&Ft._looper.dispose(),Ft._node&&Ft._node.disconnect(),Ft._pan&&Ft._pan.disconnect(),Ft._node=null,Ft._pan=null,Ft._looper=null,Ft._synth=null,ce.splice(gt,1))}for(let gt=yn.length-1;gt>=0;gt--)yn[gt].done(S)&&(yn[gt].dispose(),yn.splice(gt,1))}let yn=[];function _n(){if(!I){I=!0,Ie.unlocked=!0,Wn(),!n&&!B&&(B=setInterval($n,120)),un(),we();for(let S=0;S<ce.length;S++)ce[S].pending&&ce[S].playing&&Te(ce[S])}}function un(){if(x){if(Rt!==null){let S=M.scenes[Rt];S&&(_t.set(S.music||null,Bt),Lt.set(S.ambience||null,Bt)),Rt=null,Pn()}_t.apply(),Lt.apply()}}function ta(){let S=ut();if(!S)return Promise.resolve(!1);if(n)return _n(),Promise.resolve(!0);let D=S;return D.state==="running"?(_n(),Promise.resolve(!0)):D.resume().then(()=>(D.state==="running"&&_n(),D.state==="running"),()=>!1)}let Cn=["pointerdown","keydown","touchend"],$r=()=>{ta()},Tr=!1;function lo(){if(!(!e||!o||n||Tr)){Tr=!0;for(let S of Cn)e.addEventListener(S,$r,{capture:!0,passive:!0})}}function Wn(){if(!(!e||!Tr)){Tr=!1;for(let S of Cn)e.removeEventListener(S,$r,{capture:!0})}}lo();let ia=!1;e&&o&&!n&&t.pauseWhenHidden!==!1&&e.document&&e.document.addEventListener("visibilitychange",()=>{let S=p;!S||!I||(e.document.hidden?S.state==="running"&&(ia=!0,_t.hold(!0),Lt.hold(!0),S.suspend()):ia&&(ia=!1,S.resume(),_t.hold(!1),Lt.hold(!1)))});function Xe(){x=!0,ot.clear(),se=null,we(),$!==null&&Ee($),I&&un()}let Se;if(t.manifest)z=t.manifestUrl?t.manifestUrl.replace(/[^/]*$/,""):"",Se=Promise.resolve();else if(!o||typeof fetch!="function"||!t.manifestUrl)x=!0,Se=Promise.resolve();else{let S=t.manifestUrl;z=S.replace(/[^/]*$/,""),Se=fetch(S).then(D=>D.ok?D.json():null).then(D=>{D&&typeof D=="object"&&(M=Nd(D).manifest,Ie.manifest=M)},()=>{}).then(Xe)}let Ie={enabled:o,unlocked:!1,ready:Se,manifest:M,manifestUrl:t.manifestUrl??"",seed:t.seed===void 0?658704:t.seed,get context(){return p},unlock:ta,trace(S=!0){V=!!S,S&&(v=[])},get tracing(){return V},traceEvents(){return v},setClock(S){A=S},async preloadAsync(S){if(!o)return;await Se;let D=S?Vt(S):Object.keys(M.sfx),it=[];for(let yt of D){let gt=Qt(yt);if(gt)for(let Ft of gt)it.push($t(at(Ft,"sfx")))}await Promise.all(it)},update:$n,setVolume(S,D){V&&!q&&E("volume",S,null,void 0,D),S in w&&(w[S]=Math.min(1,Math.max(0,D)),N(.02),U())},getVolume(S){return w[S]===void 0?0:w[S]},setMuted(S){V&&!q&&E("muted",null,null,void 0,!!S),y=!!S,N(.02),U()},get muted(){return y||!o},setListener(S,D){if(!(S===H&&D===Z)){V&&!q&&E("listener",null,null,void 0,S,D),H=S,Z=D;for(let it=0;it<ce.length;it++)ce[it]._pos&&ce[it].playing&&Be(ce[it],.04)}},play:ue,stop:$e,loop:Ut,sfxLoop(S){if(!S||typeof S.id!="string")return null;let D=S.key===void 0?S.id:String(S.key),it=ae.get(D);if(S.on===!1)return it&&(it.stop(S.fade===void 0?.15:S.fade),ae.delete(D)),null;if(it&&it.playing&&(it.id===S.id||it.id===te(S.id)))return S.x!==void 0&&S.y!==void 0&&it.setPosition(S.x,S.y),S.gain!==void 0&&it.setGain(S.gain),it;it&&(it.stop(.1),ae.delete(D));let yt=Ut(S.id,S);return yt.playing&&ae.set(D,yt),yt},sfxLoopOn(S){let D=ae.get(String(S));return!!D&&D.playing},stopLoops(S=.1){for(let D of ae.values())D.stop(S);ae.clear()},ui(S,D=1){return Od.gain=D,ue(S,Od)},playMusic(S,D){let it=D&&D.fade!==void 0?D.fade:1.5;V&&!q&&E("music",S,null,void 0,it),_t.set(S,it)},stopMusic(S=1.5){V&&!q&&E("music",null,null,void 0,S),_t.set(null,S)},playAmbience(S,D){let it=D&&D.fade!==void 0?D.fade:2;V&&!q&&E("amb",S,null,void 0,it),Lt.set(S,it)},setScene(S,D){Bt=D&&D.fade!==void 0?D.fade:2,V&&!q&&E("scene",S,null,void 0,Bt),Rt=S,$!==S&&($=S,Ee(S)),Ie.preloadScene(S),Dt()&&un()},preloadScene(S){if(!o||!x)return;let D=M.scenes[S];D&&(i?(_t.warm(D.music),Lt.warm(D.ambience)):(D.music&&M.music[D.music]&&lt(zt(M.music[D.music].file),"music"),D.ambience&&M.ambience[D.ambience]&&lt(zt(M.ambience[D.ambience].file),"ambience")),S!==$&&t.preloadSfx!==!1&&be(ve(S),!1))},preload(S){if(!(!o||!x))for(let D of Vt(S))he(D,!0,!0)},stinger(S,D){if(V&&!q&&E("stinger",S,D),!!Dt()){q++;try{Ie._stinger(S,D)}finally{q--}}},_stinger(S,D){let it=p;!M.music[S]&&M.aliases&&M.aliases[S]&&(S=M.aliases[S]);let yt=M.music[S],gt=D&&D.duck!==void 0?D.duck:.3,Ft=(D&&D.gain!==void 0?D.gain:1)*(yt&&yt.gain!==void 0?yt.gain:1);if(!yt){Ie.duck(gt,.8),ue(S,K2);return}let re=()=>{let le=at(zt(yt.file),"sfx");$t(le).then(en=>{if(!p)return;if(!en){Ie.duck(gt,.8),tl(it,g.music,"pickup",{gain:Ft});return}let ln=nl(p,en,g.music,{loop:!1});ln.start(p.currentTime+.01,Ft,0),yn.push(ln),Ie.duck(gt,Math.max(.3,en.duration-.6))})},ie=X.get(zt(yt.file));if(i&&!(ie&&ie.buffer)){let le=An(S,yt);le.g.gain.cancelScheduledValues(it.currentTime),le.g.gain.setValueAtTime(Ft,it.currentTime);try{le.el.currentTime=0}catch{}let en=le.el.play();en&&typeof en.catch=="function"&&en.catch(ln=>{!ln||ln.name==="AbortError"||(ln.name==="NotAllowedError"&&(i=!1),re())}),Ie.duck(gt,Math.max(.3,(yt.duration||3)-.6));return}re()},duck(S=.35,D=1,it=.08,yt=.9){if(V&&!q&&E("duck",null,null,void 0,S,D,it,yt),!p||!T)return;let gt=p.currentTime,Ft=T.gain;Ft.cancelScheduledValues(gt),Ft.setTargetAtTime(S,gt,it/3),Ft.setTargetAtTime(1,gt+it+D,yt/3)},setLowpass(S,D=.25){if(V&&!q&&E("lowpass",null,null,void 0,S,D),!p||!G)return;let it=typeof S=="number"?S:S===!0?Gi.pause:S===!1?Gi.off:Gi[S]||Gi.off,yt=p.currentTime;G.frequency.cancelScheduledValues(yt),G.frequency.setTargetAtTime(it,yt,Math.max(.005,D/3)),G.Q.setTargetAtTime(S==="underwater"?1.6:.7,yt,.05)},registerBuffer(S,D,it="sfx"){let yt=at(zt(S),it);yt.buffer=D,yt.failed=!1,yt.pins++},stats(){let S=0,D=0,it=0,yt=0,gt=0;for(let le of X.values())le.buffer&&(S++,it+=le.buffer.length*le.buffer.numberOfChannels*4,le.core&&(yt+=le.bytes)),le.data&&(gt+=le.data.byteLength),le.failed&&D++;let Ft=p?p.currentTime:0,re=0;for(let le of ht)le.end>Ft&&re++;for(let le of ct)le.end>Ft&&re++;let ie=le=>Math.round(le/1048576*10)/10;return{enabled:o,unlocked:I,state:p?p.state:"none",time:Ft,music:_t.id,musicWanted:_t.want,ambience:Lt.id,ambienceWanted:Lt.want,musicPos:_t.position(Ft),voices:re,loops:ce.length,files:X.size,decoded:S,failed:D,queued:j.length+P,decodedMB:ie(it),sfxIds:Object.keys(M.sfx).length,musicIds:Object.keys(M.music).length,sfxMB:ie(Y),capMB:ie(m),coreMB:ie(yt),compressedMB:ie(gt),evictions:k,streaming:i,musicStreamed:_t.streamed,ambienceStreamed:Lt.streamed,streams:_t.elements+Lt.elements+sn.size+et.size,musicLoops:_t.loops,sfxStreams:et.size,streamFallbacks:Jt,decks:p?Ed(p).made:0,scene:$,ambienceDuck:_,deferred:rt,lateMaxMs:Math.round(Mt*10)/10,lateIds:At.slice(),dropped:Nt,fallbacks:St,fallbackIds:tt.slice(),missing:It.slice(),limited:ft,notesPlayed:wt,notesDropped:jt}},note(S,D,it){if(V&&!q&&E("note",S,it,void 0,D),!Dt())return 0;let yt=p,gt=yt.currentTime+(it&&it.delay?Math.max(0,it.delay):0),Ft=-1;for(let ie=0;ie<Id;ie++)if(mt[ie]<=gt){Ft=ie;break}if(Ft<0)return jt++,0;let re=Sd(yt,T??g.music,S,D===0?0:Td(D),{len:it&&it.len,gain:it&&it.gain!==void 0?it.gain:1,when:gt});return mt[Ft]=gt+re,wt++,re},idStats(S){let D=ot.get(S);return D?{calls:D.calls,starts:D.starts,limited:D.limited}:{calls:0,starts:0,limited:0}},dispose(){B&&(clearInterval(B),B=null),Wn(),_t.dispose(),Lt.dispose();for(let S of sn.values()){S.el.pause(),S.el.removeAttribute("src");try{S.el.load()}catch{}S.src.disconnect(),S.g.disconnect()}for(let S of et.values()){S.el.pause(),S.el.removeAttribute("src");try{S.el.load()}catch{}S.src.disconnect(),S.g.disconnect(),S.pan&&S.pan.disconnect()}if(sn.clear(),et.clear(),ae.clear(),p&&!n){let S=p;S.state!=="closed"&&S.close()}p=null}};return t.manifest&&we(),Ie}var Od={bus:"ui",gain:1},K2={gain:1},fl={gain:1,pan:0,pitch:1};function Nd(t){let e=[],n=[],a={music:{},ambience:{},sfx:{},scenes:{}};if(!t||typeof t!="object")return e.push("manifest is not an object"),{manifest:a,errors:e,warnings:n};let r=i=>typeof i=="number"&&Number.isFinite(i);for(let i of["music","ambience"]){let l=t[i]||{};for(let c of Object.keys(l)){let f=l[c];if(!f||typeof f.file!="string"||!f.file){e.push(`${i}.${c}: needs a "file"`);continue}for(let u of["duration","loopXfade","loopStart","loopEnd","gain","duckAmbience"])f[u]!==void 0&&!r(f[u])&&e.push(`${i}.${c}.${u}: not a number`);r(f.loopStart)&&r(f.loopEnd)&&f.loopEnd<=f.loopStart&&e.push(`${i}.${c}: loopEnd <= loopStart`),a[i][c]={...f}}}let s=t.sfx||{};for(let i of Object.keys(s)){let l=s[i];if(!l||!Array.isArray(l.files)||!l.files.length||!l.files.every(c=>typeof c=="string"&&c)){e.push(`sfx.${i}: needs "files": [non-empty strings]`);continue}for(let c of["gain","pitchVar","gainVar","max","cooldown","rate","burst","maxLoops","loopXfade","hz"])l[c]!==void 0&&!r(l[c])&&e.push(`sfx.${i}.${c}: not a number`);l.gains!==void 0&&(!Array.isArray(l.gains)||l.gains.length!==l.files.length)&&n.push(`sfx.${i}.gains: length differs from files`),a.sfx[i]={...l}}if(t.sets&&typeof t.sets=="object"){let i={};for(let l of Object.keys(t.sets)){let c=t.sets[l];if(!Array.isArray(c)){e.push(`sets.${l}: not a list`);continue}i[l]=c.filter(f=>typeof f=="string");for(let f of i[l])Dd(a,f,t.sets)||n.push(`sets.${l}: "${f}" matches no sfx`)}a.sets=i}let o=t.scenes||{};for(let i of Object.keys(o)){let l=o[i]||{};l.music&&!a.music[l.music]&&n.push(`scenes.${i}.music: no music "${l.music}"`),l.ambience&&!a.ambience[l.ambience]&&n.push(`scenes.${i}.ambience: no ambience "${l.ambience}"`);let c=Array.isArray(l.sfx)?l.sfx.filter(f=>typeof f=="string"):[];for(let f of c)Dd(a,f,t.sets)||n.push(`scenes.${i}.sfx: "${f}" matches no sfx`);a.scenes[i]={music:l.music,ambience:l.ambience,sfx:c}}if(t.aliases&&typeof t.aliases=="object"){let i={};for(let l of Object.keys(t.aliases)){let c=t.aliases[l];if(typeof c!="string"||!a.sfx[c]){n.push(`aliases.${l}: no sfx "${c}"`);continue}i[l]=c}a.aliases=i}return t.meta&&typeof t.meta=="object"&&(a.meta={...t.meta}),{manifest:a,errors:e,warnings:n}}function Dd(t,e,n){let a=Object.keys(t.sfx);if(e.startsWith("set:"))return!!(n&&n[e.slice(4)]);if(e.startsWith("category:")){let r=e.slice(9);return a.some(s=>t.sfx[s].category===r)}if(e.endsWith("*")){let r=e.slice(0,-1);return a.some(s=>s.startsWith(r))}return!!t.sfx[e]}fe();var ul=1<<20,Xr=t=>Math.round(t*10)/10;function $i(t,e=0,n=new Set){if(t===null||typeof t!="object")return typeof t=="function"?void 0:typeof t=="number"&&!Number.isFinite(t)?String(t):t;if(n.has(t)||e>6)return"[\u2026]";if(n.add(t),ArrayBuffer.isView(t))return Array.from(t).slice(0,256);if(Array.isArray(t))return t.slice(0,256).map(r=>$i(r,e+1,n));let a={};for(let r of Object.keys(t)){let s=$i(t[r],e+1,n);s!==void 0&&(a[r]=s)}return a}function Pd(t,e={}){let n=e.target??globalThis,a=e.name??"__px",r=null,s=()=>{let l=t.stack||[];for(let c=l.length-1;c>=0;c--)if(l[c].scene&&l[c].scene.score)return l[c].scene.score;return null},o=()=>({frame:t.loop.frame,tick:t.tick,sceneTick:t.sceneTick,scene:t.sceneName,fps:Math.round(t.fps*10)/10,paused:t.loop.paused}),i={get ready(){return!!t.ready},set ready(l){t.ready=l},stats(){return{...t.renderer&&t.renderer.stats?t.renderer.stats:{},...o(),enterMs:Xr(t.enterMs||0),bake:t.bake?{totalMs:Xr(t.bake.totalMs),msPerScreen:Xr(t.bake.msPerScreen)}:null}},state(){let l=t.scene,c=t.camera,f={...o(),time:t.renderer&&Number.isFinite(t.renderer.time)?t.renderer.time:t.tick/60,cam:c?{x:c.x,y:c.y}:null};return l&&typeof l.inspect=="function"&&Object.assign(f,$i(l.inspect(t))),f},boxes(){let l=t.scene,c=t.camera||{x:0,y:0};return!l||typeof l.boxes!="function"?[]:(l.boxes(t)||[]).map(f=>({name:String(f.name),x:+f.x,y:+f.y,w:+f.w,h:+f.h,vx:Math.round(+f.x-Math.floor(c.x)),vy:Math.round(+f.y-Math.floor(c.y)),...f.role?{role:String(f.role)}:null,...f.state?{state:String(f.state)}:null}))},figures(){let l=t.renderer;if(!l||typeof l.capture!="function")return null;let c=-1/0,f=[];for(let m of ji())Bi(m.name)&&m.t>c&&(c=m.t);for(let m of ji())Bi(m.name)&&m.t===c&&f.push(m.name);if(!f.length)return null;t.loop.step(0);let u=t.camera||{x:0,y:0},h=t.scene,d={};if(h&&typeof h.boxes=="function")for(let m of h.boxes(t)||[])m&&m.role&&(d[String(m.name)]=String(m.role));return $i(hd(l.capture("final"),{camX:u.x,camY:u.y,names:f,roles:d}))},bake(){return t.bake?{...t.bake,totalMs:Xr(t.bake.totalMs),msPerScreen:Xr(t.bake.msPerScreen),enterMs:Xr(t.enterMs||0),stages:t.bake.stages.map(l=>({name:l.name,ms:Xr(l.ms)}))}:t.enterMs?{scene:t.sceneName,enterMs:Xr(t.enterMs),stages:[],totalMs:0,msPerScreen:0,warnings:[]}:null},step(l=1){return t.loop.pause(!0),typeof t.releaseTime=="function"?t.releaseTime():t.timeOverride=null,t.loop.step(Math.max(0,l|0)),o()},pause(l=!0){return!l&&typeof t.releaseTime=="function"&&t.releaseTime(),t.loop.pause(!!l),t.loop.paused},async time(l){return await t.seek(Number(l)||0),o()},set(l){let c={};for(let u of Object.keys(l||{})){let h=l[u];u==="cam"?typeof t.setCam=="function"?t.setCam(h):t.camOverride=h&&Number.isFinite(h.x)&&Number.isFinite(h.y)?{x:+h.x,y:+h.y}:null:u==="hud"?t.hud=!!h:u==="view"&&t.renderer?t.renderer.debugView=String(h):u==="env"&&t.renderer&&t.renderer.patchEnvironment?t.renderer.patchEnvironment(h):c[u]=h}if(Object.keys(c).length){Object.assign(t.extras,c);let u=t.scene;u&&typeof u.set=="function"&&u.set(c,t)}t.loop.paused&&t.loop.step(0);let f=t.camOverride?{x:t.camOverride.x,y:t.camOverride.y}:t.camName&&t.camera?{x:t.camera.x,y:t.camera.y}:null;return t.camName?{...o(),cam:f,camName:t.camName}:{...o(),cam:f}},capture(l="final",c=1){let f=t.renderer;return!f||typeof f.captureDataURL!="function"?null:(t.loop.step(0),f.captureDataURL(l,c))},layers(){return t.layers.map(l=>({name:l.name,z:l.z,parallax:l.parallax}))},lights(){let l=t.renderer,c=l&&typeof l.frameLights=="function"?l.frameLights():null;return Array.isArray(c)?c:[]},env(){let l=t.renderer?t.renderer.environment:null;return!l||typeof l!="object"?null:$i({palette:typeof l.palette=="string"?l.palette:null,litClamp:l.litClamp,emissiveGain:l.emissiveGain,lights:l.lights,bloom:l.bloom,grade:l.grade})},get input(){return t.input.script},audio:{events(){let l=t.audio;return l&&typeof l.traceEvents=="function"?l.traceEvents().slice():[]},score(){let l=s();return l?{loop:l.loop,beds:(l.beds||[]).map(c=>c.id),hits:l.hits??0}:null},async render(l){let c=t.audio;if(!c||typeof c.traceEvents!="function")return null;let f={};for(let d of["master","music","ambience","sfx","ui"])f[d]=c.getVolume(d);if(l.score){let d=s();if(!d)return{error:"the scene has no score (give it score: createScore({ \u2026 }), sound.md \xA79)"};let m=await pc(d,{from:l.from??0,seconds:l.seconds,manifest:c.manifest,manifestUrl:c.manifestUrl,volumes:f,seed:c.seed});return r=ol(m.buffer),{bytes:r.length,chunks:Math.ceil(r.length/ul),sampleRate:m.buffer.sampleRate,channels:m.buffer.numberOfChannels,events:m.events,seamless:m.seamless,xfade:m.xfade,loop:d.loop,...il(m.buffer)}}let u=c.traceEvents(),h=await rl(u,{from:l.from??0,seconds:l.seconds,manifest:c.manifest,manifestUrl:c.manifestUrl,volumes:f,seed:c.seed});return r=ol(h),{bytes:r.length,chunks:Math.ceil(r.length/ul),sampleRate:h.sampleRate,channels:h.numberOfChannels,events:u.length,...il(h)}},chunk(l){if(!r)return"";let c=r.subarray(l*ul,Math.min(r.length,(l+1)*ul)),f="";for(let u=0;u<c.length;u+=32768)f+=String.fromCharCode.apply(null,c.subarray(u,u+32768));return btoa(f)}},get renderer(){return t.renderer},get app(){return t}};try{n[a]=i}catch{}return i}var XS=new Float32Array(2);fe();function Z2(){let t,e=function(){};return t=new Proxy(e,{get(n,a){if(a===Symbol.toPrimitive)return r=>r==="string"?"":0;if(a!=="then")return a==="length"?0:t},apply(){return t},set(){return!0}}),t}function Cd(t=Rn().w,e=Rn().h){let n=Z2(),a=[],r={headless:!0,width:t,height:e,time:0,camera:{x:0,y:0},stats:{drawCalls:0,lights:0},lightPending:!1,skyPending:!1,layersPending:!1,contextLost:!1,debugView:"final",layers:[],env:null,batch:n,fx:n,ui:n,begin(s,o){r.camera.x=s?s.x:0,r.camera.y=s?s.y:0,o!==void 0&&(r.time=o),a.length=0},end(){},setLayers(s){r.layers=s},setEnvironment(s){r.env=s},get environment(){return r.env},preloadPalette(){},addLight(s){s&&a.length<64&&a.push(s)},frameLights(){return a.map(s=>({name:typeof s.name=="string"?s.name:"",x:s.x,y:s.y,radius:s.radius,kind:typeof s.kind=="string"?s.kind:"pool",intensity:s.intensity??1,color:s.color?[s.color[0],s.color[1],s.color[2]]:[1,1,1]}))},finishLight(){},finishSky(){},settle(){},capture(){return null},captureDataURL(){return null},setScreenShake(){},clientToView(s,o){return{x:s,y:o}},dispose(){}};return new Proxy(r,{get(s,o){return o in s?s[o]:n}})}function Mc(t=""){let e={},n=t.startsWith("?")?t.slice(1):t;for(let o of n.split("&")){if(!o)continue;let i=o.indexOf("="),l=decodeURIComponent(i<0?o:o.slice(0,i));e[l]=i<0?"1":decodeURIComponent(o.slice(i+1).replace(/\+/g," "))}let a={raw:e},r=o=>{let i=Number(e[o]);return e[o]!==void 0&&Number.isFinite(i)?i:void 0},s=o=>e[o]!==void 0&&e[o]!=="0"&&e[o]!=="false";if(r("seed")!==void 0&&(a.seed=r("seed")>>>0),e.paused!==void 0&&(a.paused=s("paused")),r("t")!==void 0&&(a.t=r("t")),e.cam){let[o,i]=e.cam.split(",").map(Number);e.cam.includes(",")&&Number.isFinite(o)&&Number.isFinite(i)?a.cam={x:o,y:i}:a.camName=e.cam}if(e.view&&(a.view=e.view),e.nohud!==void 0&&(a.nohud=s("nohud")),(e.q==="high"||e.q==="med"||e.q==="low"||e.q==="auto")&&(a.q=e.q),e.nopasses&&(a.nopasses=e.nopasses),(s("nofx")||e.nopasses!==void 0&&e.nopasses.split(",").map(o=>o.trim()).includes("fx"))&&(a.nofx=!0),s("noair")&&(a.noair=!0),s("baketime")&&(a.baketime=!0),e.mute!==void 0&&(a.mute=s("mute")),r("scale")!==void 0&&(a.scale=r("scale")),e.env)try{let o=JSON.parse(e.env);o&&typeof o=="object"&&!Array.isArray(o)?a.env=o:a.envError="not a JSON object"}catch(o){a.envError=String(o.message||o)}return a}function Q2(t,e,n){let r=(typeof t=="string"?Mc(t).raw:t&&typeof t.raw=="object"&&t.raw!==null?t.raw:t||{})[e];if(r===void 0)return n;if(typeof n=="number"){let s=Number(r);return r.trim()!==""&&Number.isFinite(s)?s:n}return typeof n=="boolean"?!(r==="0"||r==="false"||r==="off"||r==="no"):r}function Ud(t,e){let n=e??(typeof location<"u"?location.search:""),a=Mc(n);return a.env?Wi(t,a.env):t}function Wi(t,e){if(!e)return t;let n={...t};for(let a of Object.keys(e)){let r=e[a],s=n[a];n[a]=r&&typeof r=="object"&&!Array.isArray(r)&&s&&typeof s=="object"&&!Array.isArray(s)?Wi(s,r):r}return n}async function Bd(t){let e=globalThis,n=typeof t.params=="object"?t.params:Mc(t.params??(e.location?String(e.location.search):"")),a=Bc(),r=t.renderer&&typeof t.renderer=="object"&&t.renderer.width>0&&t.renderer.height>0?t.renderer:null,s=t.width??(r?r.width:a.w),o=t.height??(r?r.height:a.h);ls(s,o,t.unit??(a.w===s&&a.h===o?a.k:void 0));let i=null;if(t.renderer&&typeof t.renderer=="object")i=t.renderer;else if(e.__PX_NODE_RUN__)i=Cd(s,o);else if(t.canvas||typeof t.renderer=="function"){let h={width:s,height:o,...t.rendererOptions??{}};n.q&&n.q!=="auto"&&(h.quality=n.q),n.nopasses&&(h.nopasses=n.nopasses),n.scale&&(h.scale=n.scale),i=(typeof t.renderer=="function"?t.renderer:(await Promise.resolve().then(()=>(T0(),rh))).createRenderer)(t.canvas,h),n.q==="auto"&&typeof i.setAutoQuality=="function"&&i.setAutoQuality(!0)}i&&n.view&&(i.debugView=n.view),i&&n.noair&&i.fx&&(i.fx.skipAir=!0);let l={base:null,patch:n.env??null};if(n.envError&&e.console&&e.console.error(`pixelcore: env= URL parameter ignored (${n.envError})`),i&&typeof i.setEnvironment=="function"){let h=i.setEnvironment.bind(i);i.setEnvironment=(d,...m)=>(l.base=d,h(Wi(d,l.patch),...m)),i.patchEnvironment=d=>(l.patch=d?Wi(l.patch??{},d):null,l.base&&h(Wi(l.base,l.patch)),l.patch)}let c=t.input&&typeof t.input.update=="function"?t.input:Vc(t.input??{}),f=null;t.audio&&typeof t.audio.play=="function"?f=t.audio:t.audio&&(f=sl({...t.audio,muted:n.mute===!0||t.audio.muted===!0}));let u=J2(t,n,i,c,f,s,o);return t.canvas&&i&&typeof i.clientToView=="function"&&c.pointer&&t.pointer!==!1&&c.pointer.attach(t.canvas,(h,d)=>i.clientToView(h,d)),f&&typeof f.setClock=="function"&&f.setClock(()=>u.tick*Qa),t.pageContract!==!1&&(typeof e.window<"u"||t.pageContract===!0)&&Pd(u),await u.enterInitial(),u}function J2(t,e,n,a,r,s,o){let i=globalThis,l=()=>typeof performance<"u"?performance.now():Date.now(),c=(e.seed??t.seed??1)>>>0,f=Wc(),u=[],h={x:0,y:0},d={x:0,y:0};function m(A){for(let E=u.length-1;E>=0;E--){let L=u[E].scene.cameras,X=L?L[A]:void 0;if(X!==void 0)return typeof X=="function"&&(X=X(v)),X?(Array.isArray(X)?(d.x=+X[0],d.y=+X[1]):Number.isFinite(X.cx)&&Number.isFinite(X.cy)?(d.x=X.cx-s/2,d.y=X.cy-o/2):(d.x=+X.x,d.y=+X.y),Number.isFinite(d.x)&&Number.isFinite(d.y)?d:null):null}return null}let w=0,y=0,M=0,z=0,x=null,p=0,b=0;function g(A,E){let L=t.scenes[A];if(!L)throw new Error(`app: no scene "${A}" (have: ${Object.keys(t.scenes).join(", ")})`);let X=typeof L=="function"?L(v,E):L;return X.name||(X.name=A),X}function T(){for(let A of a.actions)a.consume(A)}function R(A,E){let L=g(A,E);if(u.push({name:A,scene:L,data:E}),v.sceneTick=0,v.sceneRng=v.rng.fork(ho(A)),!L.enter)return;let X=l(),j=L.enter(v,E);return j&&typeof j.then=="function"?j.then(()=>{v.enterMs=l()-X,_(A)}):(v.enterMs=l()-X,_(A),j)}function _(A){if(!e.baketime||!i.console)return;let E=v.bake&&v.bake.scene===A?v.bake:null,L=`[bake] scene "${A}": enter ${v.enterMs.toFixed(1)} ms`;if(!E){i.console.info(`${L} (per-stage times: pass the whole bakeScene result to app.setLayers(baked))`);return}let X=E.stages.map(j=>`  ${j.name.padEnd(18)} ${j.ms.toFixed(1).padStart(8)} ms`).join(`
`);i.console.info(`${L}, bake ${E.totalMs.toFixed(1)} ms (${E.msPerScreen.toFixed(1)} ms per screen)
${X}${E.warnings.length?`
  warnings: ${E.warnings.join(" | ")}`:""}`)}function G(A){A.exit&&A.exit(v),A.score&&typeof A.score.stop=="function"&&A.score.stop()}function I(){for(;u.length;)G(u.pop().scene)}function B(){let A=u.length-1;for(;A>0&&u[A].scene.modal===!1;)A--;return A<0?0:A}function H(){let A=u.length-1;for(;A>0&&u[A].scene.transparent;)A--;return A<0?0:A}function Z(A){if(v.tick++,a.update(),x&&V(),!x||x.phase==="in"){let E=u.slice(B());for(let X=E.length-1;X>=0;X--){let j=E[X];u.includes(j)&&j.scene.update&&j.scene.update(A,v)}v.sceneTick++;let L=u[u.length-1];L&&L.scene.score&&r&&v.timeOverride===null&&L.scene.score.update(v.loop.frame*Qa+v.timeOffset,r)}v.feel&&typeof v.feel.tick=="function"&&v.feel.tick(A),t.onTick&&t.onTick(v)}function J(A){v.tick++,a.update();let E=u[u.length-1];E&&E.scene.frozenUpdate&&E.scene.frozenUpdate(A,v),v.feel&&typeof v.feel.tick=="function"&&v.feel.tick(A),t.onTick&&t.onTick(v)}function V(){if(!x)return;let A=x.o;if(x.t++,x.phase==="out"){if(p=A.out>0?Math.min(1,x.t/A.out):1,x.t>=A.out){x.phase="enter",x.t=0,p=1,I(),T();let E=R(x.name,x.data);if(E&&typeof E.then=="function"){let L=x;x.pending=E.then(()=>{L.done=!0},X=>{L.done=!0,v.error=X,console.error(X)})}else x.done=!0}}else if(x.phase==="enter")p=1,x.done&&(x.phase="hold",x.t=0,v.loop.resetAccumulator());else if(x.phase==="hold"){p=1;let E=n&&n.lightPending&&x.t<90;x.t>=A.hold&&!E&&(x.phase="in",x.t=0)}else if(p=A.in>0?Math.max(0,1-x.t/A.in):0,x.t>=A.in){p=0;let E=x.resolve;x=null,E()}}function q(A){let E=typeof performance<"u"?performance.now():Date.now();if(z&&(w+=E-z,y++,w>=500&&(M=y*1e3/w,w=0,y=0)),z=E,v.frames++,!n){x||(v.ready=!0);return}let L=H(),X=null;for(let Y=u.length-1;Y>=L;Y--)if(u[Y].scene.camera){X=u[Y].scene.camera;break}let j=v.camName&&!v.camOverride?m(v.camName):null;if(v.camOverride?(h.x=v.camOverride.x,h.y=v.camOverride.y):j?(h.x=j.x,h.y=j.y):X&&typeof X.interp=="function"?X.interp(A,h):X?(h.x=X.x,h.y=X.y):(h.x=0,h.y=0),typeof n.setScreenShake=="function"){let Y=X&&!v.camOverride&&!j&&!x;n.setScreenShake(Y&&X.shakeX||0,Y&&X.shakeY||0)}let P=v.timeOverride!==null?v.timeOverride:(v.loop.frame+A)*Qa+v.timeOffset;n.begin(h,P);for(let Y=L;Y<u.length;Y++){let k=u[Y].scene;k.render&&k.render(n,A,v)}if(!v.fx&&n.fx&&typeof n.fx.clear=="function"&&n.fx.clear(),v.hud&&n.ui){let Y=v.uiUnit>1?yd(n.ui,v.uiUnit):n.ui;for(let k=L;k<u.length;k++){let F=u[k].scene;F.drawUi&&F.drawUi(Y,v)}}p>0&&n.ui&&n.ui.rect(0,0,s,o,b,p),n.end(),r&&typeof r.setListener=="function"&&(r.setListener(h.x+s/2,h.y+o/2),r.update()),v.firstFrame?!v.ready&&!n.lightPending&&!x&&(v.ready=!0):(v.firstFrame=!0,n.lightPending||(v.ready=!0))}let W=Uc({update:Z,frozenUpdate:J,render:q,now:t.clock?.now,raf:t.clock?.raf,caf:t.clock?.caf}),v={opts:t,params:e,width:s,height:o,frame:Rn(),seed:c,renderer:n,input:a,audio:r,events:f,loop:W,rng:za(c),sceneRng:za(c),feel:null,tick:0,sceneTick:0,frames:0,hud:e.nohud!==!0,uiUnit:t.uiUnit==="frame"?ic(Rn()):Math.max(1,Math.round(t.uiUnit||1)),fx:e.nofx!==!0,camOverride:e.cam??null,camName:e.camName??"",setCam(A){if(v.camOverride=null,v.camName="",A==null||A==="")return null;if(typeof A=="string"){let j=A.split(",").map(Number);if(A.includes(",")&&Number.isFinite(j[0])&&Number.isFinite(j[1]))return v.camOverride={x:j[0],y:j[1]},v.camOverride;v.camName=A;let P=m(A);return P?{x:P.x,y:P.y}:A}let E=A,L=Array.isArray(E)||ArrayBuffer.isView(E)?+E[0]:+E.x,X=Array.isArray(E)||ArrayBuffer.isView(E)?+E[1]:+E.y;return Number.isFinite(L)&&Number.isFinite(X)&&(v.camOverride={x:L,y:X}),v.camOverride},timeOverride:null,timeOffset:0,ready:!1,firstFrame:!1,error:null,layers:[],extras:{},stack:u,get scene(){return u.length?u[u.length-1].scene:null},get sceneName(){return u.length?u[u.length-1].name:""},get transitioning(){return x!==null},get fade(){return p},get fps(){return M},get camera(){return h},enterMs:0,bake:null,param(A,E){return Q2(e,A,E)},start(){W.start()},releaseTime(){v.timeOverride!==null&&(v.timeOffset=v.timeOverride-v.loop.frame*Qa,v.timeOverride=null)},stop(){W.stop()},setLayers(A,E){if(!Array.isArray(A)){let L=A&&A.stats;if(L&&L.ms){let X=Object.keys(L.ms).filter(j=>j!=="total").map(j=>({name:j,ms:+L.ms[j]||0}));v.bake={scene:v.sceneName,stages:X,totalMs:+L.ms.total||X.reduce((j,P)=>j+P.ms,0),msPerScreen:+L.msPerScreen||0,warnings:(L.warnings||[]).map(String)}}A=A.layers}if(!Array.isArray(A))throw new Error("app.setLayers: expected the layers array or a bakeScene result ({ layers, stats })");v.layers=A.map(L=>({name:L.name,z:L.z,parallax:L.parallax})),n&&typeof n.setLayers=="function"&&n.setLayers(A,E)},switchTo(A,E,L={}){let X=()=>{},j=new Promise(Y=>{X=Y}),P={out:L.out??11,hold:L.hold??2,in:L.in??14,color:L.color??0};return b=P.color,x={phase:"out",t:0,o:P,name:A,data:E,pending:null,done:!1,resolve:X},j},replace(A,E){return I(),T(),R(A,E)},push(A,E){return T(),R(A,E)},pop(){let A=u.pop();return A&&G(A.scene),T(),A?A.scene:null},async seek(A){W.pause(!0);let E=u[u.length-1];if(!E)return;if(E.scene.score&&E.scene.score.seek(A),E.scene.time){v.timeOverride=A,E.scene.time(A,v),W.step(0);return}v.timeOverride=null;let L=Math.max(0,Math.round(A/Qa));if(L<v.sceneTick){let{name:j,data:P}=E;u.pop(),G(E.scene),a.reset();let Y=R(j,P);Y&&typeof Y.then=="function"&&await Y}let X=L-v.sceneTick;W.step(X>0?X:0)},async enterInitial(){let A=R(t.initial,t.initialData);A&&typeof A.then=="function"&&await A,e.t!==void 0?await v.seek(e.t):W.step(0),n&&!v.ready&&typeof n.finishLight=="function"&&!x&&(n.finishLight(),W.step(0)),e.paused&&W.pause(!0)}};return v}fn();var qr=Xn([8011542,12151336,14715710,15772256,16237705],5),wc=Xn([11035692,13732418,15575396],3),Hi=Xn([10127990,14207150,16248024,16775920],4),jd=Xn([5530222,9150638,12899291,15660278],3),Xd=Xn([4007954,7228962,11045210,14272158],3),qd=Xn([10376544,14256786,16040644],3),Gd=[qr,Hi,jd,Xd,qd,wc],tx={parts:{fogNear:{ramp:jd,layer:"head",flat:!0},fogFar:{ramp:Xd,layer:"head",flat:!0},coatBody:{ramp:qr,layer:"body",flat:!0,seam:!1},white:{ramp:Hi,layer:"body",flat:!0,seam:!1},stripe:{ramp:wc,layer:"body",flat:!0,seam:!1},ear:{ramp:qr,layer:"head",flat:!0,seam:!1},earFar:{ramp:qr,dim:1,layer:"head",flat:!0},headCoat:{ramp:qr,layer:"head",flat:!0,seam:!1},headStripe:{ramp:wc,layer:"head",flat:!0,seam:!1},lid:{ramp:qr,dim:2,layer:"head",flat:!0},faceWhite:{ramp:Hi,layer:"head",flat:!0},pink:{ramp:qd,layer:"head",flat:!0},whiteFront:{ramp:Hi,layer:"front",flat:!0,seam:!1}},add(t,e,n){let a=e.L;if(n==="front"){if(t.front<=.55)return;t.z(0),t.solid(.65),t.ellipse(e.bodyU+a*.2,e.bodyV+a*.18,a*.16,a*.12,t.part.whiteFront),t.solid(.45),t.ellipse(e.bodyU+a*.2,e.bodyV-a*.02,a*.12,a*.18,t.part.whiteFront),t.solid(0),t.z(0);return}if(n==="body"){if(t.front>.55){for(let f of[-1,1])t.z(f*a*.13),t.solid(.6),t.ellipse(e.bodyU-a*.05,e.bodyV-a*.12,a*.16,a*.24,t.part.coatBody);t.solid(0),t.z(0);return}if(t.front<-.55)return;t.ellipse(e.bodyU+a*.47,e.bodyV-a*.02,a*(.015+.04*Math.max(0,1-Math.abs(t.front))),a*.19,t.part.white,-.15),t.ellipse(e.bodyU+a*.08,e.bodyV-a*.245,a*.24,a*.045,t.part.white);for(let[f,u]of[[-.36,.16],[-.22,.2],[-.08,.17],[.06,.19],[.2,.15],[.33,.12]])t.capsule(e.bodyU+a*f,e.bodyV+a*.22,e.bodyU+a*(f+.03),e.bodyV+a*(.22-u),Math.max(.8,a*.014),Math.max(.8,a*.014),t.part.stripe);return}if(n!=="head")return;let r=e.headU,s=e.headV,o=e.headR,i=t.front,l=r,c=s;if(i>.55){let f=(d,m)=>{t.z(d*o*.58),t.capsule(l,c+o*.5,l,c+o*1.28,o*.38,o*.08,m),t.z(0)};f(-1,t.part.earFar),f(1,t.part.ear),t.solid(1),t.ellipse(l,c+o*.08,o*.94,o*.86,t.part.headCoat),t.ellipse(l,c-o*.38,o*.86,o*.58,t.part.headCoat),t.solid(0);let u=d=>{t.z(d*o*.58),t.capsule(l,c+o*.78,l,c+o*1.12,o*.15,o*.04,t.part.pink),t.z(0)};u(-1),u(1);for(let d of[-.34,-.12,.12,.34])t.z(d*o),t.line(l,c+o*.9,l,c+o*.64,t.part.headStripe),t.z(0);t.solid(.5),t.ellipse(l,c+o*.02,o*.2,o*.62,t.part.faceWhite),t.solid(0),t.solid(.75),t.ellipse(l,c-o*.5,o*.44,o*.3,t.part.faceWhite),t.solid(0);let h=(d,m,w)=>{t.z(d*o*.44),t.solid(1),t.ellipse(l,c+o*.14,o*w,o*.27,t.part.lid),t.ellipse(l,c+o*.13,o*(w-.045),o*.23,m),t.solid(0),t.z(0)};h(-1,t.part.fogNear,.24),h(1,t.part.fogFar,.21),t.solid(1),t.ellipse(l,c-o*.42,o*.14,o*.09,t.part.pink),t.solid(0),t.line(l,c-o*.52,l,c-o*.64,t.part.lid);return}t.poly([l-o*.78,l-o*.16,l-o*.66],[c+o*.42,c+o*.68,c+o*1.45],3,t.part.earFar),t.poly([l-o*.5,l+o*.42,l-o*.06],[c+o*.6,c+o*.72,c+o*1.65],3,t.part.ear),t.ellipse(l-o*.08,c+o*.1,o*.88,o*.82,t.part.headCoat,-.06),t.ellipse(l-o*.2,c-o*.36,o*.72,o*.56,t.part.headCoat),t.poly([l+o*.12,l+o*.72,l+o*.86,l+o*.56,l+o*.02],[c+o*.64,c+o*.34,c-o*.24,c-o*.7,c-o*.52],5,t.part.headCoat),t.poly([l-o*.18,l+o*.16,l-o*.02],[c+o*.82,c+o*.88,c+o*1.42],3,t.part.pink);for(let f of[-.32,-.08,.16])t.line(l+o*f,c+o*.88,l+o*(f+.03),c+o*.62,t.part.headStripe);i<-.2||(t.poly([l+o*.44,l+o*.82,l+o*.58],[c+o*.52,c-o*.18,c-o*.4],3,t.part.faceWhite),t.ellipse(l+o*.6,c-o*.46,o*.26,o*.22,t.part.faceWhite),t.ellipse(l+o*.4,c-o*.74,o*.36,o*.18,t.part.faceWhite),t.ellipse(l+o*.22,c+o*.14,o*.23,o*.25,t.part.lid),t.ellipse(l+o*.22,c+o*.13,o*.19,o*.21,t.part.fogNear),t.ellipse(l+o*.3,c+o*.24,o*.06,o*.06,t.part.faceWhite),i>.25&&(t.ellipse(l+o*.56,c+o*.12,o*.13,o*.21,t.part.lid),t.ellipse(l+o*.56,c+o*.11,o*.09,o*.17,t.part.fogFar),t.ellipse(l+o*.59,c+o*.18,o*.05,o*.09,t.part.fogNear)),t.ellipse(l+o*.84,c-o*.28,o*.13,o*.09,t.part.pink),t.line(l+o*.76,c-o*.46,l+o*.62,c-o*.58,t.part.lid),t.line(l+o*.6,c-o*.4,l+o*1.28,c-o*.26,t.part.faceWhite),t.line(l+o*.6,c-o*.54,l+o*1.22,c-o*.7,t.part.faceWhite))}};function $d(t=54,e={}){return dd({L:t,girth:.58,coat:qr,belly:qr,dark:Hi,outline:3809552,legs:.44,neck:.1,snout:.22,headSize:.2,tailW:.04,tailLen:.9,ears:"none",name:"jumi",...tx,...e})}var[Ya,Ka]=lr.size,Vi=ls(Ya,Ka),gc=Vi.px,ex=(lr.planes.find(t=>t.depth===0&&t.name!=="sky")??{}).name,Qd=t=>t.plane===ex&&t.material?.cast==="slab"&&t.figure!==!0,rr=L0(lr,{view:[Ya,Ka],figures:!1}),nx=L0({...lr,shapes:lr.shapes.filter(t=>!Qd(t))},{view:[Ya,Ka],figures:!1}),ax=gh(lr,[Ya,Ka],{slopes:!0}),kc=lr.shapes.filter(Qd)[0],Ki=kc&&lr.palette.ramps[kc.material.ramp]||[3023128,4863526,6966838,9071178,11045214],Wd=Math.min(Ki.length-2,Math.max(1,kc?.material.body??Ki.length>>1)),Hd=Xn([5909520,11031576,14711327,16162876,16763274],6),Ac=Xn([9075304,13351328,15984336,16775142],5),kr=Xn([4868690,10133672,14212578,15858316],5),Ar=Xn([3756142,7314624,11062248,14216442,16055295],6),rx=tr(12577535).map(t=>t*3);xf("plan",bf({colors:rr.colors,ramps:[...Gd,Hd,Ac,kr,Ar,Xn([10336472,14412542,16317180],3),Xn([10370396,15170203,16761553],3),..._f([Hd.slice(1,5),Ac.slice(1,4),Ar.slice(1,5),Ki.slice(1,4)],[rx],{steps:5,from:0,to:1,fill:[.04,.05,.09],litClamp:.8})]}));var ox=Ud(rr.stack.apply({...rr.env,palette:"plan",areas:[],bloom:{halo:.35},lights:{dither:.02},sky:{top:[.03,.05,.12],bottom:[.07,.1,.22]},litClamp:.8})),ix={name:"ground",paint(t){let e=t.layers.surface,n=t.surface,a=t.seed,r=_h(n.solid,n.w,n.h),s=qs(0,0,n.w,n.h,(o,i)=>n.solid[i*n.w+o]&&n.up[i*n.w+o]<=2?1:0);Gn(e,r,Io({surface:n,round:gc(8),bumps:[[.02/Vi.k,Vi.len(9)],[.06/Vi.k,Vi.len(4)]],seed:a}),{ramp:Ki,body:Wd,pattern:Ro("courses",{cell:[gc(42),gc(7)],seed:a+1}),wear:.3,occ:255,seed:a+1,reflect:.45,gloss:.7},{z:zn.SURFACE}),Gn(e,s,Li({pitch:58}),{ramp:Ki,body:Wd+1,occ:255,reflect:.5,gloss:.75},{z:zn.SURFACE,ztest:!1})}};function Jd(t){let e=t>>>0;return()=>(e=e*1664525+1013904223>>>0)/4294967296}var hl=[14964509,16765503,8111231,16739229,15984336,9357807].map(t=>Xn([t,16777215],3)),bc=(t,e,n,a,r,s,o)=>{let i=_a(e,n,a,r);Gn(t,i,Io({shape:i,round:4}),s,{z:o,ztest:!1})},sx={name:"detail",paint(t){let e=Jd(20261219),n=t.layers.mid,a=t.layers.far,r=t.layers.surface;for(let s=0;s<4;s++){let o=163+s*79;Gn(r,_a(30,o,122,4),Ra(),{ramp:Ar,body:2,emis:30,occ:0},{z:.52,ztest:!1});for(let i=0;i<5;i++){let l=36+i*24+Math.floor(e()*6),c=16+Math.floor(e()*22),f=12+Math.floor(e()*8);bc(r,l,o-c,f,c,{ramp:hl[Math.floor(e()*hl.length)],body:1,emis:18,occ:0},.51)}}Gn(r,_a(78,91,30,6),Ra(),{ramp:Xn([12577535,16777215],3),body:2,emis:125,occ:0},{z:.5,ztest:!1}),Gn(a,_a(220,28,4,140),Ra(),{ramp:Ar,body:0,occ:0},{z:.9,ztest:!1}),Gn(a,_a(188,96,70,4),Ra(),{ramp:Ar,body:0,occ:0},{z:.9,ztest:!1});for(let s=0;s<26;s++)Gn(a,_a(190+Math.floor(e()*64),33+Math.floor(e()*130),2,2),Ra(),{ramp:Ac,body:3,emis:26,occ:0},{z:.92,ztest:!1});for(let s=0;s<6;s++){let o=176+s*15,i=12+Math.floor(e()*8);bc(a,o,194-i,9,i,{ramp:hl[s%hl.length],body:1,emis:6,occ:0},.8)}bc(n,196,306,26,24,{ramp:kr,body:2,occ:0},.6),Gn(n,_a(204,294,10,10),Ra(),{ramp:kr,body:1,occ:0},{z:.6,ztest:!1}),Gn(n,_a(232,327,30,6),Ra(),{ramp:kr,body:0,occ:0},{z:.6,ztest:!1}),Gn(n,_a(238,271,18,18),Ra(),{ramp:kr,body:1,occ:0},{z:.62,ztest:!1}),Gn(n,_a(245,250,4,18),Ra(),{ramp:kr,body:0,occ:0},{z:.62,ztest:!1})}},Ez=Xn([10336472,14412542,16317180],3),Co=$d(62),kn=t=>document.getElementById(t),_c=29,ml=11,dl=30,Vd=["\u55B5\uFF1F\uFF01\u9580\uFF01","\u51B7\u51B7\u51B7\u51B7\uFF01","\u6211\u7684\u88AB\u7AA9\uFF01","\u8AB0\u958B\u7684\uFF01\u55B5\uFF01","\u8033\u6735\u8981\u7D50\u51B0\u4E86\uFF01"],Yd=["\u7830\u3002\u597D\u3002","\u95DC\u597D\u3002\u55B5\u3002","\u5B88\u4F4F\u4E86\uFF01","\u518D\u958B\u6211\u54AC\u4F60\u3002\u55B5\u3002"],Gr=null,Yi=null;function Zi(){if(!Gr)try{Gr=new(window.AudioContext||window.webkitAudioContext)}catch{}return Gr&&Gr.state==="suspended"&&Gr.resume(),Gr}function lx(){let t=Zi();if(!t)return;let e=t.createOscillator(),n=t.createGain();e.type="sawtooth",e.frequency.setValueAtTime(1400,t.currentTime),e.frequency.exponentialRampToValueAtTime(2300,t.currentTime+.18),e.frequency.exponentialRampToValueAtTime(1100,t.currentTime+.34),n.gain.setValueAtTime(1e-4,t.currentTime),n.gain.exponentialRampToValueAtTime(.05,t.currentTime+.05),n.gain.exponentialRampToValueAtTime(1e-4,t.currentTime+.36),e.connect(n).connect(t.destination),e.start(),e.stop(t.currentTime+.4)}function cx(){let t=Zi();if(!t)return;let e=t.currentTime,n=t.createOscillator(),a=t.createGain();n.type="sine",n.frequency.setValueAtTime(160,e),n.frequency.exponentialRampToValueAtTime(45,e+.22),a.gain.setValueAtTime(.6,e),a.gain.exponentialRampToValueAtTime(1e-4,e+.28),n.connect(a).connect(t.destination),n.start(),n.stop(e+.3);let r=t.sampleRate*.12,s=t.createBuffer(1,r,t.sampleRate),o=s.getChannelData(0);for(let f=0;f<r;f++)o[f]=(Math.random()*2-1)*(1-f/r);let i=t.createBufferSource();i.buffer=s;let l=t.createBiquadFilter();l.type="lowpass",l.frequency.value=900;let c=t.createGain();c.gain.value=.5,i.connect(l).connect(c).connect(t.destination),i.start()}function Kd(t){let e=Zi();if(!e)return;let n=e.currentTime,a=e.createOscillator(),r=e.createGain(),s=e.createBiquadFilter();a.type="triangle",s.type="bandpass",s.frequency.value=1100,s.Q.value=1.2;let o=t?720:520;a.frequency.setValueAtTime(o,n),a.frequency.exponentialRampToValueAtTime(o*1.5,n+.12),a.frequency.exponentialRampToValueAtTime(o*.8,n+.34),r.gain.setValueAtTime(1e-4,n),r.gain.exponentialRampToValueAtTime(.22,n+.06),r.gain.exponentialRampToValueAtTime(1e-4,n+.38),a.connect(s).connect(r).connect(e.destination),a.start(),a.stop(n+.42)}function fx(){let t=Zi();if(!t||Yi)return;let e=t.sampleRate*2,n=t.createBuffer(1,e,t.sampleRate),a=n.getChannelData(0);for(let i=0;i<e;i++)a[i]=Math.random()*2-1;let r=t.createBufferSource();r.buffer=n,r.loop=!0;let s=t.createBiquadFilter();s.type="bandpass",s.frequency.value=600,s.Q.value=.6;let o=t.createGain();o.gain.setValueAtTime(1e-4,t.currentTime),o.gain.exponentialRampToValueAtTime(.16,t.currentTime+.15),r.connect(s).connect(o).connect(t.destination),r.start(),Yi={src:r,g:o}}function ux(){if(!Yi||!Gr)return;let{src:t,g:e}=Yi;Yi=null,e.gain.exponentialRampToValueAtTime(1e-4,Gr.currentTime+.12),setTimeout(()=>{try{t.stop()}catch{}},180)}function hx(t){let e=t.seed,n=Jd(e^20907),a=fh({viewW:Ya,viewH:Ka,seed:e});a.setScene({pxW:Ya,pxH:Ka}),a.snap({x:Ya/2,y:Ka/2,w:1,h:1});let r={cam:a,state:"menu",door:"closed",openness:0,temp:_c,timeLeft:dl,elapsed:0,closes:0,cansGot:0,openTime:0,nextWarnAt:1.4,warnEndsAt:0,can:null,bubbleT:0,shake:0,lastWin:!1,difficulty(){return Math.min(1,r.elapsed/dl)},scheduleNext(){let s=r.difficulty();r.nextWarnAt=r.elapsed+(1.6-.8*s)+n()*(.6-.25*s)},say(s,o=1100){let i=kn("bubble");i&&(i.textContent=s,i.classList.add("show"),r.bubbleT=o/1e3)},setDoor(s){r.door=s;let o=kn("doorBanner");o&&(o.textContent=s==="warn"?"\u9580\u5728\u6296\uFF01\u5FEB\u6309\u4F4F\u5B83\uFF01":"\u9580\u958B\u4E86\uFF01\u9EDE\u756B\u9762\u95DC\u9580\uFF01",o.classList.toggle("show",s!=="closed"&&r.state==="play"),o.classList.toggle("open",s==="open")),s==="warn"&&lx(),s==="open"&&(fx(),r.say(Vd[Math.floor(n()*Vd.length)]),!r.can&&n()<.34&&r.spawnCan()),s==="closed"&&ux()},spawnCan(){r.can={x:60,y:457,vx:55+n()*50,vy:-30,rot:0,rest:0,got:0}},closeDoor(){if(r.state!=="play"||r.door==="closed")return;let s=r.door==="open";r.setDoor("closed"),r.closes++,cx(),r.shake=.22,s&&(r.temp=Math.min(_c,r.temp+.2),n()<.4&&r.say(Yd[Math.floor(n()*Yd.length)],800)),r.scheduleNext(),r.hud()},tap(s,o){if(r.state!=="play")return;let i=r.can;if(i&&!i.got&&Math.hypot(s-i.x,o-i.y)<26){i.got=.001,r.cansGot++,Kd(!0),r.say("\u7F50\u982D\uFF01\u55B5\u55B5\u55B5\uFF01",900),r.hud();return}r.closeDoor()},start(){Zi(),r.state="play",r.temp=_c,r.timeLeft=dl,r.elapsed=0,r.closes=0,r.cansGot=0,r.openTime=0,r.can=null,r.nextWarnAt=1.4,r.setDoor("closed"),kn("startOv")?.classList.add("hidden"),kn("endOv")?.classList.add("hidden"),r.say("\u5B88\u9580\u958B\u59CB\uFF01\u55B5\uFF01",1e3),r.hud()},end(s){r.state="end",r.lastWin=!s,r.setDoor("closed"),r.hud();try{window.JumiPlay?.complete()}catch{}let o=Math.max(ml,r.temp);if(kn("endTitle")){kn("endTitle").textContent=s?"\u51CD\u6210\u51B0\u68D2\u4E86\uFF01":"\u5B88\u4F4F\u4E86\uFF01",kn("finalTemp").innerHTML=o.toFixed(1)+"<small>\xB0C</small>";let i=s?"":o>=26?"\u51B0\u7BB1\u9580\uFF1F\u4E0D\u5B58\u5728\u7684\u3002\u88AB\u7AA9\u662F\u6696\u7684\uFF0C\u7F50\u982D\u662F\u6211\u7684\u3002\u55B5\uFF01":o>=21?"\u51B7\u98A8\u9032\u4F86\u4E00\u9EDE\u9EDE\uFF0C\u6211\u8E6D\u8E6D\u5C31\u6696\u4E86\u3002\u55B5\u3002":o>=16?"\u8033\u6735\u6DBC\u6DBC\u7684\u2026\u2026\u4F46\u9084\u6D3B\u8457\u3002\u55B5\u3002":"\u5DEE\u4E00\u9EDE\u5C31\u8B8A\u51B7\u51CD\u7117\u7C73\u3002\u55B5\u55DA\u3002";kn("endText").innerHTML=(s?`<b>\u6B7B\u56E0\uFF1A\u5BA4\u6EAB\u6389\u5230 11\xB0C</b>\u2014\u2014\u9580\u7D2F\u8A08\u958B\u4E86\u7D04 ${r.openTime.toFixed(1)} \u79D2\uFF0C\u51B7\u7A7A\u6C23\u628A\u5EDA\u623F\u704C\u6EFF\uFF0C\u7117\u7C73\u51CD\u6210\u51B0\u68D2\u3002<br>\u4E0B\u6B21\u9580\u4E00\u6296\u5C31\u5148\u95DC\uFF0C\u7F50\u982D\u7B49\u9580\u95DC\u597D\u518D\u64BF\u3002<br>`:i+"<br>")+`\u7830\u5730\u95DC\u9580 <b>${r.closes} \u6B21</b> \xB7 \u64BF\u5230\u7F50\u982D <b>${r.cansGot} \u9846</b> \xB7 \u9580\u7D2F\u8A08\u958B\u4E86 ${r.openTime.toFixed(1)} \u79D2`,kn("endOv").classList.remove("hidden")}Kd(!s)},hud(){if(!kn("tempPill"))return;kn("tempPill").innerHTML=r.temp.toFixed(1)+"<small>\xB0C</small>",kn("tempPill").classList.toggle("danger",r.temp<16),kn("tempPill").classList.toggle("cold",r.temp>=16&&r.temp<21),kn("tempLabel").textContent=r.door==="open"?"\u51B7\u7A7A\u6C23\u704C\u9032\u4F86\uFF01\u5BA4\u6EAB\u5728\u6389\uFF01":r.door==="warn"?"\u9580\u5728\u6296\u2026\u2026\u8981\u958B\u4E86\uFF01":"\u5BA4\u6EAB\u30FB\u5B88\u4F4F\u5B83\uFF01",kn("timer").textContent=Math.ceil(r.timeLeft)+" \u79D2",kn("cans").textContent="\u7F50\u982D \xD7 "+r.cansGot;let s=kn("coldVig");s&&(s.style.opacity=r.door==="open"?"1":"0")},step(s){let o=r.door==="open"?1:r.door==="warn"?.08+Math.abs(Math.sin(r.elapsed*40))*.05:0;r.openness+=(o-r.openness)*Math.min(1,s*(r.door==="closed"?18:10)),r.shake>0&&(r.shake-=s),r.bubbleT>0&&(r.bubbleT-=s,r.bubbleT<=0&&kn("bubble")?.classList.remove("show"));let i=r.can;i&&(i.got?(i.got+=s*2.6,i.x+=(212-i.x)*s*7,i.y+=(476-i.y)*s*7,i.rot+=s*9,i.got>1&&(r.can=null)):(i.vy+=320*s,i.x+=i.vx*s,i.y+=i.vy*s,i.rot+=i.vx*s*.06,i.y>511&&(i.y=511,i.vy*=-.35,i.vx*=.82,Math.abs(i.vy)<18&&(i.vy=0)),i.x>168&&(i.x=168,i.vx*=-.4),i.rest+=s,i.rest>4.2&&(r.can=null))),r.state==="play"&&(r.elapsed+=s,r.timeLeft=Math.max(0,dl-r.elapsed),r.door==="closed"&&r.elapsed>=r.nextWarnAt?(r.setDoor("warn"),r.warnEndsAt=r.elapsed+(.75-.3*r.difficulty())):r.door==="warn"&&r.elapsed>=r.warnEndsAt&&r.setDoor("open"),r.door==="open"&&(r.openTime+=s,r.temp-=s*(1.05+1*r.difficulty())),r.hud(),r.temp<=ml?(r.temp=ml,r.end(!0)):r.timeLeft<=0&&r.end(!1))}};return r.hud(),t.param("auto",!1)&&(r.state="play"),t.param("open",!1)&&(r.state="play",r.setDoor("open"),r.openness=1),r}var bn=null;function dx(t){let e=lh({grid:ax,layers:rr.stack.layers,stages:[ix,...nx.stages,sx],view:[Ya,Ka],size:rr.size,seed:rr.seed}),n=hx(t);bn=n;let a=aa({z:.3,emis:0,emisGI:0}),r=aa({z:.36,emis:22,emisGI:0}),s=aa({z:.34,emis:0,emisGI:0}),o=aa({z:.32,emis:34,emisGI:0});return{camera:n.cam,enter(){t.renderer.setEnvironment(ox),t.renderer.preloadPalette("plan"),t.setLayers(e),t.renderer.setAutoQuality?.(!0)},update(i){n.step(i)},time(i){n.start();for(let l=0,c=Math.round(i/Qa);l<c;l++)n.step(Qa)},render(i){let l=i.time,c=n.openness,f=n.shake>0?Math.round(Math.sin(l*90)*2*n.shake*4):0;i.batch.style(s),i.batch.ellipse(214+f,523,46,15,0,12734494),i.batch.ellipse(214+f,518,42,13,0,14964509),i.batch.ellipse(214+f,516,34,10,0,15889966);let u=24+f,h=72,d=136,m=396,w=Math.max(10,Math.round(d*(1-c*.88))),y=Math.round(c*14);i.batch.style(a),i.batch.quad(u,h+y,u+w,h,u+w,h+m,u,h+m-y,Ar[2]),i.batch.quad(u+4,h+y+4,u+w-3,h+4,u+w-3,h+m-4,u+4,h+m-y-4,Ar[3]);let M=h+Math.round(m*.34);if(i.batch.rect(u+3,M,Math.max(4,w-6),4,Ar[1]),w>26){i.batch.rect(u+w-12,h+175,6,107,Ar[0]),i.batch.rect(u+w-11,h+180,3,40,16765503);let T=[[.22,.52,16765503],[.4,.64,16739229],[.24,.78,8376575],[.55,.2,14964509]];for(let[R,_,G]of T)i.batch.ellipse(u+Math.round(w*R),h+Math.round(m*_),5,5,0,G)}i.batch.style(o);let z=2+Math.round(c*10);if(i.batch.rect(u+w,h+6,z,m-12,14677247),c>.25)for(let T=0;T<14;T++){let R=(l*.35+T*.173)%1,_=Math.round(u+w+14+R*120),G=Math.round(140+T*61%327+Math.sin(l*2+T)*4+R*46),I=3+Math.round(R*6);i.batch.ellipse(_,G,I,Math.max(2,I>>1),0,T%3?8366280:11062248)}let x=n.can;if(x){let T=x.got?Math.max(.3,1-x.got*.7):1,R=Math.round(15*T),_=Math.round(19*T);i.batch.style(r),i.batch.rect(Math.round(x.x-R/2),Math.round(x.y-_/2),R,_,kr[1]),i.batch.rect(Math.round(x.x-R/2),Math.round(x.y-_/2),Math.max(2,R>>2),_,kr[3]),i.batch.ellipse(Math.round(x.x),Math.round(x.y-_/2),R/2,3,0,kr[3]),i.batch.rect(Math.round(x.x-R/2),Math.round(x.y-3*T),R,Math.round(7*T),15228164)}let p=n.door==="open"?Math.round(Math.sin(l*55)*1.4):0;Co.pose.mode="sit",Co.pose.turn=-1,Co.pose.tail=Math.sin(l*2.4)*.7,Co.pose.head=n.door==="warn"?.5:n.door==="open"?-.3:.15+Math.sin(l*.9)*.1,Co.build(),Co.draw(i,192+p+f,521,zn.ACTOR,"jumi");let b=n.door==="warn"?.5+Math.abs(Math.sin(l*34))*.9:1,g=(.38+c*1.15)*b;i.addLight({x:96,y:270,color:tr(12577535),intensity:g,radius:165+c*125,kind:"point"}),i.addLight({x:222,y:98,color:tr(9419007),intensity:.45,radius:130,kind:"point"}),i.addLight({x:247,y:330,color:tr(16757611),intensity:.34,radius:115,kind:"point"})},inspect(){return{state:n.state,door:n.door,openness:+n.openness.toFixed(2),temp:+n.temp.toFixed(1),timeLeft:Math.ceil(n.timeLeft),closes:n.closes,cans:n.cansGot,openTime:+n.openTime.toFixed(1),can:!!n.can,warnings:[...rr.warnings],regions:rr.regions.length}},boxes(){return[{name:"jumi",role:"hero",x:184,y:450,w:64,h:72},{name:"fridge-door",x:24,y:72,w:136,h:396}]}}}var Uo=document.getElementById("view");function t1(){let t=Uo.getBoundingClientRect();return Math.max(.1,Math.min(t.width/Ya,t.height/Ka))}var Tc=await Bd({canvas:Uo,width:Ya,height:Ka,seed:rr.seed,scenes:{level:dx},initial:"level",input:{preset:"platformer"},rendererOptions:{depth:rr.stack.depth,quality:"low",letterbox:[.04,.06,.14],scale:t1()},audio:{manifest:{},storageKey:"fridge-door.audio"}}),Zd=globalThis.__px;Zd&&(Zd.lights=()=>[{name:"fridge-cold",x:96,y:270,emis:125}]);Tc.start();Uo.focus();var pl=()=>Tc.renderer.setScale(t1());addEventListener("resize",pl);addEventListener("orientationchange",()=>setTimeout(pl,60));window.visualViewport?.addEventListener("resize",pl);pl();kn("stage").addEventListener("pointerdown",t=>{if(!bn||bn.state!=="play"||t.target.closest(".overlay"))return;let e=Uo.getBoundingClientRect();bn.tap((t.clientX-e.left)/e.width*Ya,(t.clientY-e.top)/e.height*Ka)});window.addEventListener("keydown",t=>{(t.code==="Space"||t.code==="Enter")&&(t.preventDefault(),bn?.state==="play"?bn.closeDoor():bn?.start())});kn("startBtn")?.addEventListener("click",()=>bn.start());kn("againBtn")?.addEventListener("click",()=>bn.start());kn("shareBtn")?.addEventListener("click",async()=>{let e=`\u51B0\u7BB1\u9580\u8981\u958B\u4E86\uFF01\u6211\u5E6B\u7117\u7C73\u5B88\u4F4F ${Math.max(ml,bn.temp).toFixed(1)}\xB0C\u3001\u7830\u5730\u95DC\u9580 ${bn.closes} \u6B21\u3001\u64BF\u5230 ${bn.cansGot} \u9846\u7F50\u982D${bn.lastWin?"":"\uFF0C\u6700\u5F8C\u51CD\u6210\u51B0\u68D2"}\u3002\u4F60\u5B88\u5F97\u4F4F\u55CE\uFF1F\u55B5\uFF01`,n="https://jumi-games.pages.dev/games/fridge-door/?utm_source=share&utm_medium=endcard&utm_campaign=fridge-door";try{if(window.JumiShare){let a=await JumiShare.share({text:e,medium:"endcard",campaign:"fridge-door"});vc(a==="cancelled"?"\u6C92\u5206\u4EAB\u4E5F\u6C92\u95DC\u4FC2":"\u6230\u5831\u9001\u51FA\u53BB\u4E86")}else navigator.share?await navigator.share({title:"\u51B0\u7BB1\u9580\u95DC\u597D\uFF01",text:e,url:n}):(await navigator.clipboard.writeText(e+" "+n),vc("\u6230\u5831\u8907\u88FD\u597D\u4E86"))}catch(a){a?.name!=="AbortError"&&vc("\u5206\u4EAB\u5931\u6557\uFF0C\u518D\u8A66\u4E00\u6B21")}});function vc(t){let e=kn("toast");e&&(e.textContent=t,e.classList.add("show"),setTimeout(()=>e.classList.remove("show"),1800))}window.__fridge={start:()=>bn.start(),tap:(t,e)=>bn.tap(t,e),state:()=>bn&&{state:bn.state,door:bn.door,openness:+bn.openness.toFixed(2),temp:+bn.temp.toFixed(1),closes:bn.closes,cans:bn.cansGot,timeLeft:Math.ceil(bn.timeLeft),openTime:+bn.openTime.toFixed(1),viewFill:Uo.getBoundingClientRect().width?+(Tc.renderer.layout.w/Uo.getBoundingClientRect().width).toFixed(3):0,endText:document.getElementById("endText")?.textContent||""}};
